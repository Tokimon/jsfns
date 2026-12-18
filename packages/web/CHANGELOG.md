# @jsfns/web

## 4.0.1

### Patch Changes

- 10345bc: - Fix the published `@jsfns/core` dependency (4.0.0 was published with `workspace:^`, which cannot be installed)

## 4.0.0

### Major Changes

- 29f3261: - **BREAKING:** `position` is replaced by `positionAbsolute` (relative to the document), `positionRelative` (relative to the offset parent) and the new `positionRelativeTo` (relative to another element). Each returns a plain `Position`, so the `PositionData` type and its `relative` property are gone
  - **BREAKING:** `elmIndex` is renamed to `nodeIndex`. It accepts any value (returns `-1` if it isn't a child node) and now counts all sibling nodes, including text and comment nodes, not only elements

### Minor Changes

- 29f3261: - Added `isEditableElement` — whether a user can edit an element's content or value directly (text inputs, textareas and `contenteditable`, unless read-only or disabled)
  - Added `isVoidElement` — whether an element can never have children (`<input>`, `<br>`, ...), and exported the list of `voidTags`
  - `parseSelector` is rewritten without regex and now supports Tailwind style class names and IDs (`md:hidden`, `-ml-2`, `w-1/2`, `p-0.5`, `bg-[#fff]`, `[&>div]:flex`) and CSS escaped names (`md\:hidden`)
  - `css` now accepts `null` as a value in an object of properties (it removes the property), applies falsy values like `0` and `''` instead of skipping them, and handles `!important` with any spacing or casing
  - Added the missing default export of `copyEvent`
  - Corrected the `isHTMLChildElement` docs: `document.body` is not a child element (its `offsetParent` is always `null`), and neither are children of void elements
- 29f3261: - `append`, `prepend`, `insertBefore`, `insertAfter` and `wrap` now infer the type of the created element from the leading tag of the given HTML or selector (`append('<input>')` is an `HTMLInputElement`, `append('.x')` an `HTMLDivElement`), and return the given node itself when one is passed. Pass a type argument to override the inferred type
  - `append` and `prepend` can now be called without a root element, and then insert into `document.body`
  - `insertBefore` and `insertAfter` now work on any element with a parent element, including ones in a detached tree (they used to need an element in the document)
  - Added the `InsertResult`, `ElementFromMarkup`, `TagFromMarkup`, `LeadingLetters` and `Letter` types

### Patch Changes

- Updated dependencies [096c205]
- Updated dependencies [29f3261]
- Updated dependencies [2aa3697]
- Updated dependencies [8f4d510]
- Updated dependencies [5d9a229]
- Updated dependencies [599e72a]
- Updated dependencies [ed88c38]
- Updated dependencies [9d59eaf]
- Updated dependencies [29f3261]
- Updated dependencies [29f3261]
  - @jsfns/core@4.0.0

## 3.0.0

### Major Changes

- 2321171: - **BREAKING:** `domReady` renamed to `onDomReady`; `docComplete` renamed to `isDocComplete`
  - `append`, `prepend` now validate input with `isDOMElement()` instead of a plain truthy check
  - `on`, `off`, `trigger` generic signatures reworked (`<T extends EventTarget>`) so the bound/returned element type matches the concrete element passed in, instead of a widened type
  - `wrap`'s JSDoc corrected — it always returned the wrapper element (or `null`), never the boolean previously (incorrectly) documented; return type now explicitly annotated as `Element | null`
  - Added missing `@typeParam` documentation and fixed inaccurate JSDoc examples (`attr`, `css`, `find`, `findByClass`, `findById`, `findByName`, `findByQuery`, `findByTagName`, `copyEvent`, `on`, `off`, `uniqueNodeList`, `ActualEvent`, `EventHandler`)

### Patch Changes

- Updated dependencies [fb01ed0]
- Updated dependencies [2321171]
  - @jsfns/core@3.0.0

## 2.1.0

### Minor Changes

- e43f74f: Cross-realm support for DOM guards:

  - Fix `on`/`off` failing on an iframe's `contentWindow` ([#24](https://github.com/Tokimon/jsfns/issues/24)): `isEventTarget` no longer relies on a realm-bound `instanceof`
  - `isBlob`, `isWindow`, and `isHTMLElement` now detect targets from another realm (e.g. iframes)
  - Add a `GlobalWindow` type

### Patch Changes

- Updated dependencies [b85fd0d]
  - @jsfns/core@2.1.0

## 2.0.1

### Patch Changes

- c485298: Update Methods listing table in README
- Updated dependencies [c485298]
  - @jsfns/core@2.0.1

## 2.0.0

### Major Changes

- a1b3155: - **BREAKING:** The general-purpose types `NotFirst`, `Maybe`, and `Dictionary` have moved to `@jsfns/core`. Import them from `@jsfns/core/types.js` instead of `@jsfns/web/types.js`. Web-specific types (`GeneralWindow`, `EventName`, `ActualEvent`, `EventHandler`, `Size`) remain in `@jsfns/web/types.js`.
- 61deebc: - Improved typescipt build and validation, using tsgo
  - Dropped support for .cjs files

### Minor Changes

- 92ae9de: - Migrated away from `jest` to `vitest`
  - Upgraded Typescript to TSGO
  - Added missing test in test that did not have 100% coverage. Now all tests have 100% coverage
  - Updated package dependencies

### Patch Changes

- 607aeb6: - Updated is\*\* methods (mostly signatures and not functionlity)
- Updated dependencies [92ae9de]
- Updated dependencies [61deebc]
- Updated dependencies [607aeb6]
- Updated dependencies [a1b3155]
  - @jsfns/core@2.0.0

## 1.1.3

### Patch Changes

- 7ac56c4: Added better documentation and type descriptions
- Updated dependencies [7ac56c4]
  - @jsfns/core@1.2.1

## 1.1.2

### Patch Changes

- Updates:
  - Switched to Biome for linting and formatting
  - `css` : Added support for CSS variables
  - Ensured that the `types.d.ts` file is included into the npm package
- Updated dependencies
  - @jsfns/core@1.2.0
