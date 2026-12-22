---
title: Remove Motion Without Leaving Debris
impact: HIGH
impactDescription: deleting only the animation can leave an element invisible or a callback that never fires
tags: gate, removal, cleanup
---

## Remove Motion Without Leaving Debris

**Impact: HIGH (deleting only the animation can leave an element invisible or a callback that never fires)**

Cutting an animation is a normal fix, but other code may depend on it. Check each before deleting:

| Left behind | What breaks | Do |
|-------------|-------------|----|
| `opacity: 0` start state, `initial={{ opacity: 0 }}` | Element never appears | Delete the start state too |
| `onAnimationEnd`, `transitionend`, `onExitComplete` | Cleanup or focus never runs | Run that code at the state change |
| `setTimeout(close, 300)` sized to the animation | UI waits for nothing | Delete the wait |
| Layout animation hiding a jump | The jump shows | Fix the shift (`stress-test-ui`) first |

Then delete orphaned `@keyframes`, empty `AnimatePresence` wrappers, and unused imports. Ask before uninstalling a motion library.
