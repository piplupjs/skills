# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Qualify (qualify)

**Impact:** CRITICAL  
**Description:** Whether a candidate learning earns a line in AGENTS.md at all. The file is loaded into every future session, so a line that is task-specific, already enforced, or generic costs context forever and buries the rules that matter.

## 2. Place (place)

**Impact:** HIGH  
**Description:** Which file and which section the rule goes in. A rule in a pointer file, the wrong package, or a dumping-ground section is not found by the agent that needs it.

## 3. Write (write)

**Impact:** HIGH  
**Description:** How the rule is worded: one imperative bullet with its reason, in the style of the rules around it, so it can be followed without the session that produced it.

## 4. Report (report)

**Impact:** MEDIUM  
**Description:** How the change is surfaced: the user sees every rule that was added, and is asked before a rule overturns an existing one or before the skill's own standing rule is added.
