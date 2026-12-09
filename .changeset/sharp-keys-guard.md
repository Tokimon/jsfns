---
"@jsfns/core": minor
---

- Added `isOwnKey`, a type guard that checks whether a key is an own property of an object (rejecting inherited keys like `toString`) and narrows the key to `keyof` the object
