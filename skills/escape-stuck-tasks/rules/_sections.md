# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Bound (bound)

**Impact:** CRITICAL  
**Description:** What is decided before a call starts. An agent cannot interrupt its own tool call, so the only moment to prevent a hang is the moment the call is written: its kind, its deadline, whether it runs alone, and whether it runs in the background.

## 2. Detect (detect)

**Impact:** HIGH  
**Description:** How to tell slow from stuck when a call returns or a wait is in progress: a budget stated in advance, evidence of progress instead of elapsed time, and the waits that are not the agent's to end.

## 3. Escape (escape)

**Impact:** HIGH  
**Description:** The ladder out of a hang: read what it is waiting for, stop the whole process tree, name the cause, change the form, and close a route after two hangs of the same cause. Includes the processes that must not be killed.

## 4. Agents and tools (agent)

**Impact:** MEDIUM  
**Description:** Waits the shell rules do not cover: a subagent that never reports, and an MCP, browser, or fetch call the agent cannot give a deadline to.

## 5. Finish (finish)

**Impact:** MEDIUM  
**Description:** What a hang leaves behind: processes still holding ports and locks, and a check that never ran. Clean up the first and report the second.
