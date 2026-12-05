# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Plan (plan)

**Impact:** CRITICAL  
**Description:** Deciding, before the change, what observable result proves it works and how to get it. A check chosen after the code is written tends to be the one that already passes.

## 2. Exercise (exercise)

**Impact:** CRITICAL  
**Description:** Running the behaviour that changed, in the case the user asked about, end to end. Compiling, type-checking, and linting show the code is well formed, not that it does the right thing.

## 3. Check (check)

**Impact:** HIGH  
**Description:** Reading the evidence honestly: the actual output, the neighbouring tests, the real diff of delegated work, and a fix at the root cause rather than a green run bought by hiding the failure.

## 4. Report (report)

**Impact:** HIGH  
**Description:** Telling the user what was verified, how, and what was not, so "done" means what it says and the gaps are visible instead of discovered later.
