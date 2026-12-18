# @jsfns/core

## 4.0.0

### Major Changes

- 2aa3697: - **BREAKING:** the `MicroEvents` class is replaced by the `microEvents()` factory function (now in `microEvents.ts`), for consistency with the rest of the package. Replace `new MicroEvents<T>()` with `microEvents<T>()`. The `MicroEvents<T>` type is still exported
- ed88c38: - **BREAKING:** `fuzzySearch` is now a typo tolerant search at the start of the input instead of an in-order character match (`'src'` no longer matches `'search me'`). The search may deviate (insert, delete, substitute or swap two neighbouring characters) by up to `floor(searchWord.length * maxDeviation)` edits (default `0.2`), the first `exactPrefixLength` characters (default `2`) and the last `exactSuffixLength` (default `0`) must match exactly, and the rest of the input is ignored
  - `caseSensitive` in the `fuzzySearch` options is now optional

### Minor Changes

- 29f3261: - Added `validateProperty` — checks the value at a JSON Pointer (via `getByPointer`) against a validator; a missing path is `false` and never reaches the validator. With a type guard it also narrows `input` to include the validated path (e.g. `'/user/name'` narrows `data` to have `user.name`)
- 8f4d510: - Added `toStrippedText` — strips text down to a plain form for accent insensitive matching (e.g. before `fuzzySearch`): removes accents, replaces compatibility forms (`ﬁ` → `fi`), turns whitespace into spaces and typographic quotes into plain ones. Case is kept and the length may change
- 5d9a229: - Added `getByPointer` — read a value from an object or array using a JSON Pointer (RFC 6901, e.g. `'/a/b/0'`); returns `{ success, value }` like `getProperty`. A pointer that doesn't start with `/` (including the empty string) fails
- 599e72a: - Added `isOwnKey`, a type guard that checks whether a key is an own property of an object (rejecting inherited keys like `toString`) and narrows the key to `keyof` the object
- 29f3261: - Added `toCapitalizedPhrase` — turns a string into capitalized words separated by spaces (`'camelCase'` → `'Camel Case'`)
  - Added `isPrimitiveValue` — guard for a string, a finite number or a boolean
  - `hash` now accepts multiple strings and/or arrays of strings, which are hashed together

### Patch Changes

- 096c205: - `getProperty` (and `deleteProperty`, which uses it) now only reads own properties — inherited keys like `constructor` and `__proto__` no longer resolve
  - `getProperty` now returns a discriminated union (`{ success: true, value: T } | { success: false, value: null }`), so `value` narrows to `T` once `success` is checked
  - Added the `SuccessfulPathResolution<T>` and `FailedPathResolution` types (the result types of `getProperty` and `getByPointer`)
- 9d59eaf: - `uniqueArray` no longer copies iterables (`Set`, `Map` keys, generators, ...) into an intermediate array before de-duplicating them; only plain array-likes are converted first
- 29f3261: - `toWords` and `capitalize` now support letters and digits from any language (`'ÉcoleÜber-straße'` → `['École', 'Über', 'straße']`) instead of only ASCII
  - `DebounceCallback` now accepts callbacks with typed parameters and any return value (it used to be `(...args: unknown[]) => void`)
  - Added the missing default export of `isEmpty`

## 3.0.0

### Major Changes

- 2321171: - **BREAKING:** `hexToNumber` now returns `NaN` for unparseable input instead of `0`
  - **BREAKING:** `hexToRGB` now returns `RGBTuple | null` (was `number[]`); malformed hex (e.g. `''`, `'#ab'`) returns `null` instead of `[0, 0, 0]`
  - **BREAKING:** `popAtIndexPure`'s generic `T` now represents the item type rather than the array/tuple type: `popAtIndexPure<T>(list: T[], index): [T | undefined, T[]]`
  - Added `popItem`/`popItemPure` to find, remove, and return an array entry by predicate
  - Added `roundDecimals`, `minDecimals`, `safeToFixed`, and `toSafeFractionDigits` for safer decimal handling
  - `limitDecimals` rebuilt on the new decimal helpers; invalid or out-of-range decimal counts (negative, >100, non-numeric) are now handled safely instead of producing `NaN` or unexpected output
  - `getProperty` now accepts an optional `<T>` type parameter to assert the found value's type
  - `chunkString` reimplemented without regex; `size <= 0` now explicitly returns `['']`
  - Fixed a possible crash in `randomCryptoId` for large `length` values
  - Added missing `@typeParam` documentation and fixed minor JSDoc issues (`isGenerator`, `getProperty`, `popAtIndex`, `uniqueArray`, `Maybe`, `Dictionary`)

### Minor Changes

- fb01ed0: - Added `MicroEvents`, a simple, environment-agnostic typed event bus (`subscribe`, `unsubscribe`, `unsubscribeAll`, `trigger`), with `once` and `when` subscription options

## 2.1.0

### Minor Changes

- b85fd0d: Cross-realm support for value guards:

  - Add `isMap`, `isSet`, and `isPlainObject` guards that work across realms (e.g. iframes)
  - Add a `getObjectName` helper
  - `isEmpty` now correctly recognises `Map`s, `Set`s, and plain objects from another realm

## 2.0.1

### Patch Changes

- c485298: Update Methods listing table in README

## 2.0.0

### Major Changes

- 92ae9de: - Added `toWords`
  - Refactored casing methods to use `toWords` instead of `phrasify`
  - `phrasify` now also uses `toWords`
  - Migrated away from `jest` to `vitest`
  - Upgraded Typescript to TSGO
  - Added missing test in test that did not have 100% coverage. Now all tests have 100% coverage
  - Updated package dependencies
- 61deebc: - Renamed `minMax` to `clamp` (and restructured arguments a bit)
  - Improved typescipt build and validation, using tsgo
  - Dropped support for .cjs files
- a1b3155: - Added `getProperty` — read a value from an object or array by following a dot-separated or array path; returns `{ success, value }` to distinguish a missing path from a stored `null`/`undefined`
  - Added `deleteProperty` — remove a property by path, with `cleanup`, `immutable`, and `safe` options
  - Added `isEmpty`
  - Added `isObjectLike`
  - Refactored `isObject` to build on `isObjectLike`
  - Simplified `popAtIndex`
  - Moved general-purpose types `NotFirst`, `Maybe`, and `Dictionary` here from `@jsfns/web` (import them from `@jsfns/core/types.js`)
  - Bumped TypeScript target to ES2023

### Patch Changes

- 607aeb6: - Updated is\*\* method signatures (but not functionality)

## 1.2.1

### Patch Changes

- 7ac56c4: Added better documentation and type descriptions

## 1.2.0

### Minor Changes

- Updates:
  - Switched to Biome for linting and formatting
  - Added `throttle` and `debounce` methods
