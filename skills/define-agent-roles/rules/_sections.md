# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Decide (decide)

**Impact:** CRITICAL  
**Description:** Whether a separate role is needed at all. A role that changes only the agent's title or tone adds a handoff, tokens, and a routing choice, and returns what the main agent would have produced anyway.

## 2. Contract (contract)

**Impact:** CRITICAL  
**Description:** What the role file says: the input it receives, the tools it may use, the shortcuts it must not take, the skills it follows, the output it returns, and the description that decides when it is picked. This is where the role's value comes from.

## 3. Wire (wire)

**Impact:** HIGH  
**Description:** How roles connect: who gives the final verdict, who may take irreversible actions, and how work passes from one role to the next without losing detail.

## 4. Maintain (maintain)

**Impact:** MEDIUM  
**Description:** Keeping a role honest over time: testing it on a known fault before relying on it, fixing misses with specific lines, and retiring roles that never change an outcome.
