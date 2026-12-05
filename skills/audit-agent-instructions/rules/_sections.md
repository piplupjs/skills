# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Judge (judge)

**Impact:** CRITICAL  
**Description:** Whether each existing entry still earns its place. Instruction files are loaded into every session, so a stale, duplicated, or low-value line costs context forever and teaches the agent that the file can be skimmed.

## 2. Fix (fix)

**Impact:** HIGH  
**Description:** What to do with a flagged entry: replace it with a tool that enforces it, condense it where it stands, or merge it into the broader rule it is a case of. The goal is fewer, truer lines, not a rewrite.

## 3. Gather (gather)

**Impact:** HIGH  
**Description:** Which files the audit covers and how they are read. An audit that skips memory or skills misses the duplicates and contradictions between them; one that reads file by file spends its budget on reading instead of verifying.

## 4. Report (report)

**Impact:** MEDIUM  
**Description:** How findings are surfaced and applied: one report the user can approve item by item, a question before any deletion that cannot be undone, and a one-time offer to anchor the habit in AGENTS.md.
