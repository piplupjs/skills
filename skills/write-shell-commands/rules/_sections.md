# Sections

This file defines all sections, their ordering, impact levels, and descriptions.
The section ID (in parentheses) is the filename prefix used to group rules.

---

## 1. Size (size)

**Impact:** CRITICAL  
**Description:** What belongs in a command and what belongs in a file. A command line has length limits and quoting rules that a file does not; content sent through it fails late, after the whole payload has been generated.

## 2. Detect (detect)

**Impact:** HIGH  
**Description:** Which shell will run the command, read from the environment before the first command instead of discovered through a failure, and one syntax per command.

## 3. Git Bash on Windows (gitbash)

**Impact:** HIGH  
**Description:** A POSIX shell on a Windows machine: Linux commands work, but paths, backslashes, and text encoding cross a boundary every time a native Windows program is started.

## 4. PowerShell (ps)

**Impact:** MEDIUM  
**Description:** Where PowerShell differs from a POSIX shell in ways that fail on the first attempt: missing Unix commands, quotes in arguments to native programs, and exit codes that do not mean failure.

## 5. Recover (recover)

**Impact:** MEDIUM  
**Description:** What to do after a command fails, so one failure does not become three: classify the cause, change the form, and stop using the form that failed.
