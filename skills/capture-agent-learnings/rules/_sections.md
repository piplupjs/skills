# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Qualify (qualify)

**Impact:** CRITICAL  
**Description:** Whether a candidate learning earns a line in AGENTS.md at all. The file is loaded into every future session, so a line that is task-specific, already enforced, or generic costs context forever and buries the rules that matter.

## 2. Route (route)

**Impact:** HIGH  
**Description:** Where a learning should live before it becomes a line of prose. A mistake a lint rule, hook, script, or check can catch is encoded there, because agents skip written rules and cannot skip a failing check. A lesson about a skill goes in the skill, and work that cannot be done now goes in the report as a follow-up.

## 3. Place (place)

**Impact:** HIGH  
**Description:** Which file and which section the rule goes in. A rule in a pointer file, the wrong package, or a dumping-ground section is not found by the agent that needs it.

## 4. Write (write)

**Impact:** HIGH  
**Description:** How the rule is worded: one imperative bullet with its reason, in the style of the rules around it, so it can be followed without the session that produced it.

## 5. Report (report)

**Impact:** MEDIUM  
**Description:** How the change is surfaced: the user sees every rule, tool, and follow-up that came out of the task, and is asked before a rule overturns an existing one or before the skill's own standing rule is added.
