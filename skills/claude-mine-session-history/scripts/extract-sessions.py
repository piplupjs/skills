#!/usr/bin/env python3
"""Turn Claude Code session transcripts into readable text and split them into batches.

Usage:
    python -I extract-sessions.py TRANSCRIPT_DIR OUT_DIR [--batches N] [--since YYYY-MM-DD]
                                  [--max-block CHARS] [--include-subagents]

TRANSCRIPT_DIR is ~/.claude/projects/<project-dir>/ (one <session-id>.jsonl per session).
Writes OUT_DIR/sessions/<session-id>.txt (user and assistant text only) and
OUT_DIR/batches/batch_<n>.txt (one session file path per line). Prints counts only.

Kept: user prompts typed by a person, assistant text blocks.
Dropped: tool calls and results, thinking, meta and injected turns, system reminders,
task notifications, every other line type, and blocks longer than --max-block.
Redacted: common secret formats, best effort; some secrets and all personal data remain.
Stdlib only. Unknown or malformed lines are skipped, never fatal.
"""

import argparse
import json
import os
import re
import sys
from datetime import datetime, timezone

TAG_BLOCK = re.compile(
    r"<(system-reminder|task-notification|local-command-stdout|local-command-stderr|"
    r"command-message|command-args|command-contents)>.*?</\1>",
    re.DOTALL,
)
COMMAND_NAME = re.compile(r"<command-name>(.*?)</command-name>", re.DOTALL)

REDACTED = "[redacted]"
SECRETS = [
    (re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----.*?(?:-----END [A-Z ]*PRIVATE KEY-----|\Z)", re.DOTALL), REDACTED),
    (re.compile(
        r"\b(?:sk-[\w-]{16,}|[srp]k_(?:live|test)_\w{8,}|gh[pousr]_\w{16,}|github_pat_\w{16,}|glpat-[\w-]{16,}|"
        r"npm_\w{16,}|whsec_[\w+/=-]{16,}|hf_\w{16,}|xox[a-z]-[\w-]{10,}|(?:AKIA|ASIA)[A-Z0-9]{16}|AIza[\w-]{30,}|"
        r"eyJ[\w-]{8,}\.[\w-]{8,}(?:\.[\w-]*)?)"
    ), REDACTED),
    (re.compile(r"\b(Bearer|Basic)\s+[\w.~+/=-]{16,}", re.IGNORECASE), r"\1 " + REDACTED),
    (re.compile(r"\b((?:set-)?cookie:\s*)[^\n\"']+", re.IGNORECASE), r"\1" + REDACTED),
    (re.compile(
        r"((?<![\w-])--?(?:[a-z]+-)*(?:password|passwd|pwd|secret|token|api-?key|access-?key|private-?key)\s+)"
        r"(?!-)(?:\"[^\"\n]*\"|'[^'\n]*'|[^\s\"'`]+)",
        re.IGNORECASE,
    ), r"\1" + REDACTED),
    (re.compile(r"(://[^\s:/@]*:)[^\s/@]+@"), r"\1" + REDACTED + "@"),
    (re.compile(
        r"((?:password|passwd|pwd|secret|token|api[_-]?key|access[_-]?key|private[_-]?key)(?:_\w+)?"
        r"[\"']?\s*[=:]\s*)(?:\"[^\"\n]*\"|'[^'\n]*'|[^\s\"'`]+)",
        re.IGNORECASE,
    ), r"\1" + REDACTED),
]


def parse_args():
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("transcript_dir")
    p.add_argument("out_dir")
    p.add_argument("--batches", type=int, default=0, help="batch count; default ~1 per 20 sessions, 2..10")
    p.add_argument("--since", help="only sessions whose first turn is on or after YYYY-MM-DD")
    p.add_argument("--max-block", type=int, default=3000, help="drop text blocks longer than this")
    p.add_argument("--include-subagents", action="store_true", help="also read <session>/subagents/*.jsonl")
    return p.parse_args()


def parse_time(value):
    if not isinstance(value, str):
        return None

    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None


def clean(text):
    text = TAG_BLOCK.sub("", text)
    text = COMMAND_NAME.sub(lambda m: "[ran " + m.group(1).strip() + "]", text)
    return text.strip()


def redact(text):
    for pattern, replacement in SECRETS:
        text = pattern.sub(replacement, text)

    return text


def text_blocks(content):
    if isinstance(content, str):
        return [content]

    if not isinstance(content, list):
        return []

    return [b.get("text", "") for b in content if isinstance(b, dict) and b.get("type") == "text"]


def turns_from_line(obj, max_block):
    kind = obj.get("type")

    if kind not in ("user", "assistant") or obj.get("isMeta"):
        return []

    message = obj.get("message")

    if not isinstance(message, dict):
        return []

    role = "USER" if kind == "user" else "ASSISTANT"
    out = []

    for raw in text_blocks(message.get("content")):
        text = clean(raw)

        if not text:
            continue

        if len(text) > max_block:
            text = "[long block dropped: %d chars]" % len(text)

        out.append((role, redact(text)))

    return out


def read_session(path, max_block):
    turns = []
    first = None

    with open(path, encoding="utf-8", errors="replace") as handle:
        for line in handle:
            try:
                obj = json.loads(line)
            except ValueError:
                continue

            if not isinstance(obj, dict):
                continue

            stamp = parse_time(obj.get("timestamp"))

            if stamp and first is None:
                first = stamp

            turns.extend(turns_from_line(obj, max_block))

    return first, turns


def session_files(root, include_subagents):
    for name in sorted(os.listdir(root)):
        path = os.path.join(root, name)

        if name.endswith(".jsonl") and os.path.isfile(path):
            yield name[:-6], [path]

    if not include_subagents:
        return

    for name in sorted(os.listdir(root)):
        sub = os.path.join(root, name, "subagents")

        if os.path.isdir(sub):
            files = [os.path.join(sub, f) for f in sorted(os.listdir(sub)) if f.endswith(".jsonl")]

            if files:
                yield name + "-subagents", files


def main():
    args = parse_args()
    since = None

    if args.since:
        since = datetime.strptime(args.since, "%Y-%m-%d").replace(tzinfo=timezone.utc)

    if not os.path.isdir(args.transcript_dir):
        sys.exit("not a directory: " + args.transcript_dir)

    sessions_dir = os.path.join(args.out_dir, "sessions")
    batches_dir = os.path.join(args.out_dir, "batches")
    os.makedirs(sessions_dir, exist_ok=True)
    os.makedirs(batches_dir, exist_ok=True)

    written = []
    skipped_old = skipped_empty = 0

    for session_id, paths in session_files(args.transcript_dir, args.include_subagents):
        first, turns = None, []

        for path in paths:
            start, more = read_session(path, args.max_block)
            first = first or start
            turns.extend(more)

        if since and first and first < since:
            skipped_old += 1
            continue

        if not any(role == "USER" for role, _ in turns):
            skipped_empty += 1
            continue

        day = first.strftime("%Y-%m-%d") if first else "unknown-date"
        out_path = os.path.join(sessions_dir, session_id + ".txt")

        with open(out_path, "w", encoding="utf-8") as out:
            out.write("# Session %s (%s)\n\n" % (session_id, day))

            for role, text in turns:
                out.write("### %s\n%s\n\n" % (role, text))

        written.append((first or datetime.min.replace(tzinfo=timezone.utc), out_path, len(turns)))

    written.sort()
    count = args.batches or min(10, max(2, round(len(written) / 20)))
    count = min(count, len(written))

    for n in range(count):
        chunk = written[n::count]

        with open(os.path.join(batches_dir, "batch_%d.txt" % (n + 1)), "w", encoding="utf-8") as out:
            out.write("\n".join(path for _, path, _ in chunk) + "\n")

    print("sessions written: %d" % len(written))
    print("turns written: %d" % sum(t for _, _, t in written))
    print("skipped before --since: %d" % skipped_old)
    print("skipped with no user text: %d" % skipped_empty)
    print("batches: %d -> %s" % (count, batches_dir))


if __name__ == "__main__":
    main()
