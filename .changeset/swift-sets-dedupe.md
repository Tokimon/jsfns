---
"@jsfns/core": patch
---

- `uniqueArray` no longer copies iterables (`Set`, `Map` keys, generators, ...) into an intermediate array before de-duplicating them; only plain array-likes are converted first
