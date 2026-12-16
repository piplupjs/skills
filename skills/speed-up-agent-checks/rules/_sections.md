# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Measure (measure)

**Impact:** CRITICAL  
**Description:** Finding out where a slow check spends its time before changing anything. The tests themselves are usually a small part; a fix aimed at the wrong phase saves nothing.

## 2. Setup (setup)

**Impact:** CRITICAL  
**Description:** Removing the costs every check pays before the first test runs: installs, builds, type checks, app and database start, runner start. These do not shrink when the change does, which is why small changes are slow.

## 3. Select (select)

**Impact:** HIGH  
**Description:** Running the checks a change needs and no more, in tiers with time budgets, with evidence that the narrower tiers still catch real failures.

## 4. Record (record)

**Impact:** HIGH  
**Description:** Writing the fast commands where every session reads them, so agents use them by default instead of falling back to the full suite.

## 5. Design (design)

**Impact:** MEDIUM  
**Description:** Shaping code so a change can be checked by a small, fast test. This is the fix that keeps small changes cheap as the codebase grows.
