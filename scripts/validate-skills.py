#!/usr/bin/env python3
"""Check every skill in skills/ against the conventions in AGENTS.md.

Usage: python scripts/validate-skills.py
Exits 1 and lists each problem when any check fails. Standard library only.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
README = (ROOT / "README.md").read_text(encoding="utf-8")
AGENTS = (ROOT / "AGENTS.md").read_text(encoding="utf-8")

MAX_DESCRIPTION = 1024
MAX_BODY = 5000
RULE_KEYS = ("title", "impact", "impactDescription", "tags")
IMPACTS = {"CRITICAL", "HIGH", "MEDIUM-HIGH", "MEDIUM", "LOW-MEDIUM", "LOW"}

errors = []


def fail(skill, message):
    errors.append(f"{skill}: {message}")


def split_frontmatter(text):
    """Return (frontmatter, body), or (None, text) when the delimiters are wrong."""
    if not text.startswith("---\n"):
        return None, text

    end = text.find("\n---\n", 4)

    if end == -1:
        return None, text

    return text[4:end], text[end + 5:]


def top_level_value(frontmatter, key):
    """Read a top-level YAML scalar or block scalar without a YAML library."""
    lines = frontmatter.split("\n")

    for i, line in enumerate(lines):
        if not line.startswith(f"{key}:"):
            continue

        value = line[len(key) + 1:].strip()

        if value not in ("|", ">", ">-", "|-"):
            return value.strip("\"'")

        block = []

        for following in lines[i + 1:]:
            if following and not following.startswith(" "):
                break

            block.append(following.strip())

        return "\n".join(block).strip()

    return None


def check_skill(folder):
    name = folder.name
    skill_file = folder / "SKILL.md"

    if not skill_file.is_file():
        fail(name, "missing SKILL.md")
        return

    frontmatter, body = split_frontmatter(skill_file.read_text(encoding="utf-8"))

    if frontmatter is None:
        fail(name, "frontmatter must start and end with a '---' line")
        return

    declared = top_level_value(frontmatter, "name")
    description = top_level_value(frontmatter, "description") or ""
    when_to_use = top_level_value(frontmatter, "when_to_use") or ""

    if declared != name:
        fail(name, f"name '{declared}' does not match the folder")

    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name):
        fail(name, "folder name is not kebab-case")

    if not description:
        fail(name, "missing description")
    elif len(description) > MAX_DESCRIPTION:
        fail(name, f"description is {len(description)} chars (max {MAX_DESCRIPTION})")

    if "Use when" not in description:
        fail(name, "description has no 'Use when...' sentence")

    if "Do NOT use for" not in when_to_use:
        fail(name, "when_to_use has no 'Do NOT use for:' bullet")

    if top_level_value(frontmatter, "license") != "MIT":
        fail(name, "license is not MIT")

    if "author: piplupjs" not in frontmatter or not re.search(r'version: "\d+\.\d+\.\d+"', frontmatter):
        fail(name, "metadata needs author: piplupjs and a quoted semver version")

    if len(body) >= MAX_BODY:
        fail(name, f"body is {len(body)} chars (max {MAX_BODY - 1})")

    check_anchor(name, body)
    check_registered(name)
    check_rules(name, folder, body)
    check_scripts(name, folder)


def check_anchor(name, body):
    anchor_at = body.find("\n## Anchor")
    how_at = body.find("\n## How to Use")

    if anchor_at == -1:
        fail(name, "no '## Anchor' section")
        return

    if how_at != -1 and how_at < anchor_at:
        fail(name, "'## Anchor' must come before '## How to Use'")

    block = re.search(r"```markdown\n(.+?)\n```", body[anchor_at:], re.S)

    if not block:
        fail(name, "Anchor section has no ```markdown block with the line")
        return

    line = block.group(1).strip()

    if f"`{name}`" not in line:
        fail(name, "anchor line does not name the skill")

    if line not in README:
        fail(name, "anchor line is not in README.md word for word")


def check_registered(name):
    if f"npx skills add piplupjs/skills --skill {name}\n" not in README:
        fail(name, "README.md Install section has no install line")

    if f"### `{name}`" not in README:
        fail(name, "README.md has no '### `name`' section")

    if f"`{name}`" not in AGENTS:
        fail(name, "AGENTS.md skills list does not mention it")


def check_rules(name, folder, body):
    rules_dir = folder / "rules"

    if not rules_dir.is_dir():
        return

    files = {p.stem for p in rules_dir.glob("*.md") if not p.name.startswith("_")}
    listed = set(re.findall(r"^- `([a-z0-9-]+)`:", body, re.M))

    for missing in sorted(listed - files):
        fail(name, f"Quick Reference lists '{missing}' but rules/{missing}.md does not exist")

    for unlisted in sorted(files - listed):
        fail(name, f"rules/{unlisted}.md is not in the Quick Reference")

    for stem in sorted(files):
        frontmatter, _ = split_frontmatter((rules_dir / f"{stem}.md").read_text(encoding="utf-8"))

        if frontmatter is None:
            fail(name, f"rules/{stem}.md has no frontmatter")
            continue

        for key in RULE_KEYS:
            if not top_level_value(frontmatter, key):
                fail(name, f"rules/{stem}.md frontmatter is missing '{key}'")

        if top_level_value(frontmatter, "impact") not in IMPACTS:
            fail(name, f"rules/{stem}.md impact is not one of {sorted(IMPACTS)}")


def check_scripts(name, folder):
    """A bundled script nobody is told to run is dead; a named one that is missing breaks the skill."""
    text = "\n".join(p.read_text(encoding="utf-8") for p in folder.rglob("*.md"))
    files = {p.name for p in (folder / "scripts").glob("*") if p.is_file()}
    named = set(re.findall(r"\bscripts/([\w-]+\.(?:mjs|js|py|sh))", (folder / "SKILL.md").read_text(encoding="utf-8")))

    for unused in sorted(f for f in files if f not in text):
        fail(name, f"scripts/{unused} is not mentioned in the skill")

    if files:
        for missing in sorted(named - files):
            fail(name, f"SKILL.md names scripts/{missing}, which does not exist")


def check_plugin():
    """The marketplace must offer the plugin, and the README must say how to install it."""
    manifests = {}

    for name in ("plugin", "marketplace"):
        path = ROOT / ".claude-plugin" / f"{name}.json"

        try:
            manifests[name] = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError) as error:
            errors.append(f".claude-plugin/{name}.json: {error}")
            return

    plugin, marketplace = manifests["plugin"], manifests["marketplace"]

    if plugin.get("name") not in [p.get("name") for p in marketplace.get("plugins", [])]:
        errors.append(".claude-plugin/marketplace.json: does not list the plugin in plugin.json")

    if "version" in plugin:
        errors.append(".claude-plugin/plugin.json: remove 'version' so every commit is an update")

    if f"/plugin install {plugin.get('name')}@{marketplace.get('name')}\n" not in README:
        errors.append("README.md: no '/plugin install' line that matches the manifests")


def main():
    folders = sorted(p for p in SKILLS.iterdir() if p.is_dir())

    for folder in folders:
        check_skill(folder)

    check_plugin()

    if "--list" not in README:
        errors.append("README.md: Install section has no '--list' hint")

    if errors:
        print("\n".join(errors))
        print(f"\n{len(errors)} problem(s) in {len(folders)} skill(s)")
        return 1

    print(f"OK: {len(folders)} skills pass")
    return 0


if __name__ == "__main__":
    sys.exit(main())
