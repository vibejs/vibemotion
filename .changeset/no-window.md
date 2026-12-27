---
'@usevibejs/motion': patch
---

Fix a server render that failed with `NodeList is not defined`. Without a `window`, the composables and `usePresenceList().bind` leave their elements alone and start nothing.
