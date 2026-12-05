# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Gather (gather)

**Impact:** CRITICAL  
**Description:** Finding the transcripts, turning them into readable text without leaking them, and knowing what is already captured. Transcripts hold secrets and personal data, and a pass that does not know the existing rules rediscovers them.

## 2. Filter (filter)

**Impact:** CRITICAL  
**Description:** Which findings earn a place in front of the user. Most of a session archive is noise; a finding is worth a rule only when it recurs or proves an existing rule wrong, and it is backed by the user's own words.

## 3. Extract (extract)

**Impact:** HIGH  
**Description:** How the reading is split across subagents: batch size, model tier, and what each worker looks for and returns, so the archive is read cheaply and the results merge cleanly.

## 4. Route (route)

**Impact:** HIGH  
**Description:** Where each approved finding goes and how it is proposed: a shared rule, a personal memory, a skill change, or a tool that enforces it, always shown to the user before anything is written.
