#!/usr/bin/env node
/**
 * Lists the places in UI code worth checking, the rule text for each, and the words users see.
 *
 *   node scan-ui.mjs <file or folder>...
 *
 * Reads only; changes nothing and needs no packages. A match is a question, not a finding, and
 * no match is not a pass: the reviewer decides. Rule text comes from the UI skills installed
 * beside this one; a missing skill is named in the output.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const UI_FILE = /\.(tsx|jsx|vue|svelte|astro|html|css|scss)$/;
const CODE_FILE = /\.(tsx|jsx|vue|svelte|astro|html|css|scss|ts|js|mjs)$/;
const SKIP_FILE = /\.(test|spec|stories|d|gen)\.[a-z]+$/;
const SKIP_FOLDER = new Set(["node_modules", "dist", "build", "out", "coverage", "generated", "paraglide"]);

// An agent's shell cuts long output, so each part has its own budget.
const MAX_PLACES = 6;
const MAX_RULE_CHARS = 650;
const MAX_TEXT_CHARS = 8_000;
const MAX_SETS = 15;
const MAX_SHARED_DEPTH = 4;

const SKILLS = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

// ─── Files ───────────────────────────────────────────────────────────

function listFiles(path) {
  if (!statSync(path).isDirectory()) {
    return [path];
  }

  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".") || SKIP_FOLDER.has(entry.name)) {
      return [];
    }

    const child = join(path, entry.name);

    if (entry.isDirectory()) {
      return listFiles(child);
    }

    return CODE_FILE.test(entry.name) && !SKIP_FILE.test(entry.name) ? [child] : [];
  });
}

/** Blanks comments but keeps every line break and offset, so locations stay right. */
function withoutComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, (comment) => comment.replace(/[^\n]/g, " "))
    .replace(/(^|\s)\/\/[^\n]*/g, (comment) => comment.replace(/[^\n]/g, " "));
}

function load(path) {
  const text = withoutComments(readFileSync(path, "utf8").replaceAll("\r\n", "\n"));

  return { path, text, isUi: UI_FILE.test(path) };
}

const lineAt = (text, index) => text.slice(0, index).split("\n").length;

/** Reads an opening tag to its closing `>`, past any `>` inside braces or quotes. */
function readTag(text, start) {
  let depth = 0;
  let quote = null;

  for (let i = start; i < text.length; i += 1) {
    const char = text[i];

    if (quote) {
      quote = char === quote ? null : quote;
    } else if (char === '"' || char === "'" || char === "`") {
      quote = char;
    } else if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
    } else if (char === ">" && depth === 0) {
      return text.slice(start, i + 1);
    }
  }

  return text.slice(start, start + 200);
}

function tags(file, names) {
  return [...file.text.matchAll(new RegExp(`<(?:${names})(?=[\\s/>])`, "g"))].map((match) => ({
    index: match.index,
    name: match[0].slice(1),
    source: readTag(file.text, match.index),
  }));
}

// ─── Checks ──────────────────────────────────────────────────────────

/** Every match of a pattern, unless its line also matches `unless`. */
const find = (pattern, unless) => (file) =>
  [...file.text.matchAll(pattern)]
    .map((match) => match.index)
    .filter((index) => {
      const from = file.text.lastIndexOf("\n", index) + 1;
      const to = file.text.indexOf("\n", index);

      return !unless?.test(file.text.slice(from, to === -1 ? undefined : to));
    });

/** The first match of a pattern, only when the whole file lacks `missing`. */
const findWithout = (pattern, missing) => (file) => {
  const index = file.text.search(pattern);

  return index === -1 || missing.test(file.text) ? [] : [index];
};

const PALETTE = "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const RENDERS_ERROR = /<(FieldError|FormMessage|FormError|ErrorMessage)\b|\{\s*!?\w*[eE]rrors?(\.\w+)*\s*(&&|\?)/;

/** One entry per question: where it applies, what to ask, and the rules that answer it. */
const CHECKS = [
  {
    ask: "Clickable, but not a control: can the keyboard reach and press it?",
    rules: ["make-ui-accessible/semantic-native-first"],
    run: (file) =>
      tags(file, "div|span|li|p|tr|td|img|svg|section|article")
        .filter(({ source }) => /\s(onClick|@click|on:click|onclick)\b/.test(source))
        .filter(({ source }) => !/\srole=/.test(source) || !/tab[iI]ndex/.test(source))
        .map(({ index }) => index),
  },
  {
    ask: "Icon-only button: what name does a screen reader say?",
    rules: ["make-ui-accessible/semantic-accessible-names"],
    run: (file) =>
      tags(file, "button|Button|IconButton")
        .filter(({ index, name, source }) => {
          if (/aria-label|title=/.test(source) || source.endsWith("/>")) {
            return false;
          }

          const from = index + source.length;
          const to = file.text.indexOf(`</${name}>`, from);
          const inside = to === -1 ? "text" : file.text.slice(from, to);

          return /^\s*<[A-Za-z][^<]*\/>\s*$/.test(inside);
        })
        .map(({ index }) => index),
  },
  {
    ask: "Image without `alt`, or without a reserved size: is it named, and does the page jump?",
    rules: ["make-ui-accessible/semantic-accessible-names", "stress-test-ui/time-layout-shift"],
    run: (file) =>
      tags(file, "img")
        .filter(({ source }) => !/\balt\b/.test(source) || !/\b(width|height|aspect-|size-|h-)/.test(source))
        .map(({ index }) => index),
  },
  {
    ask: "Focus outline removed: what shows the focus instead?",
    rules: ["make-ui-accessible/keyboard-visible-focus"],
    run: find(/outline-none|outline-hidden|outline:\s*(none|0)\b/g, /focus-visible:(ring|outline|border|bg|shadow)|focus:(ring|border)/),
  },
  {
    ask: "Hand-made overlay: does focus go in, stay in, come back, and does Escape close it?",
    rules: ["make-ui-accessible/keyboard-dialog-focus"],
    run: findWithout(/fixed inset-0|role="dialog"|aria-modal/, /<dialog\b|(Dialog|Drawer|Sheet)Primitive|from ["'][^"']*(dialog|drawer|sheet|modal)["']/i),
  },
  {
    ask: "Field with no visible label: is the placeholder its only name?",
    rules: ["make-ui-accessible/form-labels-and-errors"],
    run: (file) =>
      tags(file, "input|textarea|select")
        .filter(({ source }) => !/\bid=|aria-label|type="(hidden|submit|button)"|\{\.\.\./.test(source))
        .map(({ index }) => index),
  },
  {
    ask: "Error text in a file that never sets `aria-describedby`, or never marks the control `aria-invalid`: who tells a screen reader which field failed?",
    rules: ["make-ui-accessible/form-labels-and-errors"],
    shared: true,
    run: (file) => {
      const index = file.text.search(RENDERS_ERROR);
      const described = /aria-describedby|ariaDescribedBy|aria-errormessage/.test(file.text);
      const marked = /aria-invalid|ariaInvalid/.test(file.text);

      return index === -1 || (described && marked) ? [] : [index];
    },
  },
  {
    ask: "Mid-tone or faded text: what is its contrast on the surface behind it?",
    rules: ["make-ui-accessible/perceive-contrast"],
    run: find(
      new RegExp(`(?<![\\w:-])text-(?:(?:${PALETTE})-[345]00|(?:gray|slate|zinc|neutral|stone)-[34]00|[a-z-]+/[1-6]\\d)\\b`, "g"),
    ),
  },
  {
    ask: "Colored dot or fill: is the same meaning also in words?",
    rules: ["make-ui-accessible/perceive-more-than-color"],
    run: find(new RegExp(`rounded-full[^\\n]*bg-(?:${PALETTE})-\\d00|\\?\\s*["']bg-(?:${PALETTE})-\\d00`, "g")),
  },
  {
    ask: "Fixed width: does it fit at 320 px and at 200% zoom?",
    rules: ["stress-test-ui/box-widths-and-zoom", "make-ui-accessible/perceive-zoom-and-targets"],
    run: (file) =>
      [...file.text.matchAll(/(?<![\w-])(?:min-)?w(?:idth)?(?:-\[|:\s*)(\d+)px/g)]
        .filter((match) => Number(match[1]) >= 300)
        .map((match) => match.index),
  },
  {
    ask: "Cut text: does it cut (a flex child needs `min-w-0` on every wrapper), and can the full value be read?",
    rules: ["stress-test-ui/box-wrap-truncate-or-clamp"],
    run: find(/(?<![\w-])(truncate|line-clamp-\d|text-ellipsis)(?![\w-])/g),
  },
  {
    ask: "Text someone typed: are its line breaks kept, and does a long one still fit?",
    rules: ["stress-test-ui/box-wrap-truncate-or-clamp"],
    run: (file) =>
      file.isUi
        ? find(/(?<!\b(?:value|values|form|state|props))\.\w*(?:[nN]ote|[cC]omment|[bB]io|[dD]escription)(?:To\w+)?\s*(?=\}|\)|,|\?\?)/g, /whitespace-pre|markdown/i)(file)
        : [],
  },
  {
    ask: "List: what shows for zero, one, many, and while loading? Is \"1 items\" possible?",
    rules: ["stress-test-ui/data-zero-one-many"],
    run: (file) => {
      const counted = find(/\{[\w.]+\.length\}\s+[a-z]+s\b/g)(file);

      return file.isUi ? [...counted, ...findWithout(/\{[\w.?]+\.map\(/, /\.length\b|[eE]mpty|fallback/)(file)] : counted;
    },
  },
  {
    ask: "Request: what shows when it is slow, fails, or is pressed twice? Is typed input kept?",
    rules: ["stress-test-ui/time-slow-failed-and-fast", "make-ui-accessible/form-submit-and-pending"],
    run: find(/(?<![\w.])fetch\(|\baxios\b[.(]|\.mutate(Async)?\(/g),
  },
  {
    ask: "Destructive action: is there a confirmation or an undo, and does it name what is lost?",
    rules: ["polish-ui/state-copy-says-what-happens"],
    run: find(/method:\s*["']DELETE["']|>\s*(Delete|Remove|Discard|Revoke)\b/g),
  },
  {
    ask: "Vague words: does the label name the action, and does the message say what to do next?",
    rules: ["polish-ui/state-copy-says-what-happens"],
    run: find(/>\s*(Submit|OK|Okay|Yes|No|Click here|Confirm|Error)\s*<|["'`>](Oops|Something went wrong|An error occurred|Error!?["'`<])/g),
  },
  {
    ask: "Everything animates: which properties are meant?",
    rules: ["animate-ui/build-compositor-properties"],
    run: find(/transition-all|transition:\s*all|transition-\[(width|height|top|left|margin)/g),
  },
  {
    ask: "Slow, ease-in, or from-nothing motion: does it delay the user?",
    rules: ["animate-ui/build-easing-and-duration", "animate-ui/build-origin-and-exit"],
    run: find(/scale\(0\)|(?<![\w-])scale-0(?!\w)|\bease-in(?!-)|\b[4-9]\d\dms|duration-(500|700|1000)/g),
  },
  {
    ask: "Movement in a file that never mentions reduced motion: is it handled anywhere?",
    rules: ["animate-ui/guard-reduced-motion"],
    run: findWithout(/@keyframes|animate-\[|animate-in\b|<motion\./, /reduced-motion|motion-reduce|motion-safe|useReducedMotion/),
  },
];

// ─── Shared components ───────────────────────────────────────────────

const EXTENSIONS = ["", ".tsx", ".ts", ".jsx", ".js", ".vue", ".svelte", "/index.tsx", "/index.ts"];

/** The file an import points at, for relative paths and the usual `@/` and `~/` aliases. */
function resolveImport(from, target, root) {
  const bases = /^[@~]\//.test(target)
    ? [join(root, "src", target.slice(2)), join(root, target.slice(2)), join(root, "app", target.slice(2))]
    : target.startsWith(".")
      ? [resolve(dirname(from), target)]
      : [];

  return bases
    .flatMap((base) => EXTENSIONS.map((extension) => base + extension))
    .find((path) => existsSync(path) && statSync(path).isFile());
}

/** The shared components the scanned files build on, since one gap there affects every screen. */
function sharedFiles(files, root) {
  const seen = new Set(files.map((file) => file.path));
  const shared = [];
  let current = files;

  for (let depth = 0; depth < MAX_SHARED_DEPTH; depth += 1) {
    const next = [];

    for (const file of current) {
      for (const [, target] of file.text.matchAll(/from\s+["']([^"']+)["']/g)) {
        const path = resolveImport(file.path, target, root);

        if (path && !seen.has(path) && /[\\/](components|ui)[\\/]/.test(path) && UI_FILE.test(path)) {
          seen.add(path);
          next.push(load(path));
        }
      }
    }

    shared.push(...next);
    current = next;
  }

  return shared;
}

// ─── Words on screen ─────────────────────────────────────────────────

const MESSAGE_FOLDERS = ["messages", "locales", "public/locales", "src/locales", "src/messages", "src/i18n", "lang"];

function flatten(value, prefix = "") {
  return Object.entries(value).flatMap(([key, child]) =>
    child !== null && typeof child === "object" ? flatten(child, `${prefix}${key}.`) : [[prefix + key, String(child)]],
  );
}

/** The project's messages in its base language: English when it has it, else the first found. */
function loadMessages(root) {
  for (const folder of MESSAGE_FOLDERS.map((name) => join(root, name)).filter(existsSync)) {
    const files = readdirSync(folder, { recursive: true })
      .map(String)
      .filter((name) => extname(name) === ".json");
    const language = (name) => name.split(/[\\/]/)[0].replace(/\.json$/, "");
    const base = files.map(language).find((name) => /^en\b/.test(name)) ?? (files[0] && language(files[0]));
    const messages = new Map();

    for (const name of files.filter((file) => language(file) === base)) {
      try {
        flatten(JSON.parse(readFileSync(join(folder, name), "utf8"))).forEach(([key, text]) => messages.set(key, text));
      } catch {
        console.log(`Could not read ${join(folder, name)}`);
      }
    }

    if (messages.size > 0) {
      return messages;
    }
  }

  return new Map();
}

/** The words each file shows: translated messages it uses, and text written straight in the markup. */
function wordsIn(file, messages) {
  const words = new Map();
  const keys = file.text.matchAll(/\bm\.([a-zA-Z_]\w*)|\bt\(\s*["'`]([\w.:-]+)["'`]/g);

  for (const match of keys) {
    const key = match[1] ?? match[2].split(":").pop();

    if (messages.has(key)) {
      words.set(key, messages.get(key));
    }
  }

  if (file.isUi && !/\.s?css$/.test(file.path)) {
    for (const match of file.text.matchAll(/(?<=[\w"'}/]>)\s*([A-Z][^<>{}=;]{2,}?)\s*(?=<|\{)/g)) {
      words.set(`line ${lineAt(file.text, match.index + match[0].search(/\S/))}`, match[1].replace(/\s+/g, " "));
    }
  }

  return words;
}

/** Words that name a fixed set ("both", "saving and sharing"), which go stale when a case is added. */
const NAMES_A_SET = /\b(both|either|neither)\b|\b\w+(ing|ed|s) (?:and|or) \w+\1\b/i;

// ─── Rules ───────────────────────────────────────────────────────────

/** A rule's guidance, without its frontmatter, heading, impact line, or examples. */
function ruleText(id) {
  const [skill, rule] = id.split("/");
  const path = join(SKILLS, skill, "rules", `${rule}.md`);

  if (!existsSync(path)) {
    return { path: null, text: `not installed: npx skills add piplupjs/skills --skill ${skill}` };
  }

  const guidance = readFileSync(path, "utf8")
    .replaceAll("\r\n", "\n")
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/```[\s\S]*?```/g, "")
    .split("\n")
    .filter((line) => line.trim() !== "" && !/^(#|\*\*(Impact|Incorrect|Correct))/.test(line))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    path,
    text: guidance.length > MAX_RULE_CHARS ? `${guidance.slice(0, MAX_RULE_CHARS).replace(/\s\S*$/, "")} …` : guidance,
  };
}

// ─── Report ──────────────────────────────────────────────────────────

function projectRoot(path) {
  let folder = statSync(path).isDirectory() ? path : dirname(path);

  while (!existsSync(join(folder, "package.json")) && dirname(folder) !== folder) {
    folder = dirname(folder);
  }

  return existsSync(join(folder, "package.json")) ? folder : process.cwd();
}

function main() {
  const targets = process.argv.slice(2).map((path) => resolve(path));
  const missing = targets.filter((path) => !existsSync(path));

  if (targets.length === 0 || missing.length > 0) {
    console.error(missing.length > 0 ? `Not found: ${missing.join(", ")}` : "Usage: node scan-ui.mjs <file or folder>...");
    process.exit(2);
  }

  const root = projectRoot(targets[0]);
  const files = [...new Set(targets.flatMap(listFiles))].map(load);

  if (files.length === 0) {
    console.error("No UI files found there.");
    process.exit(2);
  }

  const shared = sharedFiles(files, root);
  const where = (file, index) => `${relative(root, file.path).replaceAll("\\", "/")}:${lineAt(file.text, index)}`;
  const rules = new Set();

  console.log(`Scanned ${files.length} files, and the forms in ${shared.length} shared components they use.`);
  console.log("\n# 1. Places to check (questions, not findings; no match is not a pass)\n");

  let count = 0;

  for (const check of CHECKS) {
    const places = files.flatMap((file) => check.run(file).map((index) => where(file, index)));

    if (check.shared) {
      places.push(...shared.flatMap((file) => check.run(file).map((index) => `${where(file, index)} (shared)`)));
    }

    const unique = [...new Set(places)];

    if (unique.length === 0) {
      continue;
    }

    count += unique.length;
    check.rules.forEach((rule) => rules.add(rule));
    console.log(`- ${check.ask}`);
    console.log(`  ${unique.slice(0, MAX_PLACES).join(", ")}${unique.length > MAX_PLACES ? `, and ${unique.length - MAX_PLACES} more` : ""}`);
    console.log(`  Rules: ${check.rules.map((rule) => basename(rule)).join(", ")}`);
  }

  console.log(`\n${count} places in all. In the report, give each question above one line: finding (its number), fine (why), or not verified.`);
  console.log("A gap marked (shared) is a finding even when every screen has it: report it once, against the shared file.");
  console.log("\n# 2. The rules (shortened; open the file for the examples)\n");

  for (const rule of rules) {
    const { path, text } = ruleText(rule);

    console.log(`- ${basename(rule)}: ${text}${path ? `\n  ${path}` : ""}`);
  }

  const messages = loadMessages(root);
  const sets = new Map(
    files.flatMap((file) =>
      [...wordsIn(file, messages)]
        .filter(([, text]) => NAMES_A_SET.test(text))
        .map(([key, text]) => [text, `${relative(root, file.path).replaceAll("\\", "/")}, ${key}`]),
    ),
  );

  if (sets.size > 0) {
    console.log("\n# 3. Words that name a fixed set\n");
    console.log("Put this table in the report, filled in. Find the cases in the code (type, options, branches), not in the text.");
    console.log("A case the code has and the text lacks is a finding.\n");
    console.log("| Text | Where | Cases in the code | Cases in the text | Stale? |\n|---|---|---|---|---|");
    [...sets].slice(0, MAX_SETS).forEach(([text, place]) => console.log(`| ${text.replaceAll("|", "/")} | ${place} | ? | ? | ? |`));
    console.log(sets.size > MAX_SETS ? `\n${sets.size - MAX_SETS} more left out.` : "");
  }

  console.log("\n# 4. All words on screen (compare with what the code does)\n");

  const printed = new Set();
  let size = 0;
  let left = 0;

  for (const file of files) {
    const fresh = [...wordsIn(file, messages)].filter(([key]) => key.startsWith("line ") || !printed.has(key));

    if (fresh.length === 0) {
      continue;
    }

    const lines = [`${relative(root, file.path).replaceAll("\\", "/")}`, ...fresh.map(([key, text]) => `  ${key}: ${text}`)];

    for (const line of lines) {
      size += line.length + 1;

      if (size > MAX_TEXT_CHARS) {
        left += 1;
      } else {
        console.log(line);
      }
    }

    fresh.forEach(([key]) => printed.add(key));
  }

  if (left > 0) {
    console.log(`\n${left} more lines left out. Run again on a smaller folder to see them.`);
  }
}

main();
