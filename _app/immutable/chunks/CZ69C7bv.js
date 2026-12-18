var e=[{name:`camelCase`,functions:[{name:`camelCase`,params:[`input`,`settings`],summary:`<p>Convert a string to camelCase.</p>
`}]},{name:`capitalize`,functions:[{name:`capitalize`,params:[`str`],summary:`<p>Capitalize each word in a phrase.</p>
`}]},{name:`chunkString`,functions:[{name:`chunkString`,params:[`str`,`options`],summary:`<p>Split a string into smaller chunks of a given size.</p>
`}]},{name:`clamp`,functions:[{name:`clamp`,params:[`min`,`value`,`max`],summary:`<p>Clamp a number between a minimum and a maximum.</p>
`}]},{name:`debounce`,functions:[{name:`debounce`,params:[`callback`,`ms`],summary:`<p>Debounce a function so it only runs after calls stop for <code>ms</code> milliseconds.</p>
`}]},{name:`deleteProperty`,functions:[{name:`deleteProperty`,params:[`input`,`path`,`options`],summary:`<p>Remove a property from an object or array by path.</p>
`}]},{name:`formatCurrency`,functions:[{name:`formatCurrency`,params:[`thousandTemplate`],summary:`<p>Create a function that formats numbers as currency.</p>
`}]},{name:`formatNumber`,functions:[{name:`formatNumber`,params:[`num`,`settings`],summary:`<p>Format a number with custom thousand/decimal separators.</p>
`}]},{name:`fuzzySearch`,functions:[{name:`fuzzySearch`,params:[`input`,`searchWord`,`options`],summary:`<p>Check whether a search word&#39;s characters can be fuzzily matched in an input.</p>
`}]},{name:`getByPointer`,functions:[{name:`getByPointer`,params:[`input`,`pointer`],summary:`<p>Read a value from an object or array using a JSON Pointer</p>
`}]},{name:`getObjectName`,functions:[{name:`getObjectName`,params:[`obj`],summary:`<p>Get the internal type name of a value.</p>
`}]},{name:`getProperty`,functions:[{name:`getProperty`,params:[`input`,`path`],summary:`<p>Read a value from an object or array by path.</p>
`}]},{name:`hash`,functions:[{name:`hash`,params:[`parts`],summary:`<p>Generate a DJB2 hash string from a string.</p>
`},{name:`hashCode`,params:[`str`],summary:`<p>Generate a numeric DJB2 hash code from a string.</p>
`}]},{name:`hexToNumber`,functions:[{name:`hexToNumber`,params:[`hex`],summary:`<p>Convert a hexadecimal string to a number.</p>
`}]},{name:`hexToRGB`,functions:[{name:`hexToRGB`,params:[`hex`],summary:`<p>Convert a hexadecimal color to an RGB(A) array.</p>
`}]},{name:`isBoolean`,functions:[{name:`isBoolean`,params:[`x`],summary:`<p>Check whether a value is a boolean.</p>
`}]},{name:`isEmpty`,functions:[{name:`isEmpty`,params:[`x`],summary:`<p>Check whether a value is considered empty.</p>
`}]},{name:`isFunction`,functions:[{name:`isFunction`,params:[`x`],summary:`<p>Check whether a value is a function.</p>
`}]},{name:`isGenerator`,functions:[{name:`isGenerator`,params:[`x`],summary:`<p>Check whether a value is a Generator function.</p>
`},{name:`isGeneratorLike`,params:[`x`],summary:`<p>Check whether a value is a Generator-like object.</p>
`}]},{name:`isMap`,functions:[{name:`isMap`,params:[`x`],summary:`<p>Check whether a value is a Map.</p>
`}]},{name:`isNumber`,functions:[{name:`isNumber`,params:[`x`],summary:`<p>Check whether a value is a finite number.</p>
`}]},{name:`isNumeric`,functions:[{name:`isNumeric`,params:[`x`],summary:`<p>Check whether a value is numeric.</p>
`}]},{name:`isObject`,functions:[{name:`isObject`,params:[`x`],summary:`<p>Check whether a value is an object, excluding arrays and null.</p>
`}]},{name:`isObjectLike`,functions:[{name:`isObjectLike`,params:[`x`],summary:`<p>Check whether a value is an object (including arrays) and not null.</p>
`}]},{name:`isOwnKey`,functions:[{name:`isOwnKey`,params:[`object`,`key`],summary:`<p>Check whether a key is an own property of an object.</p>
`}]},{name:`isPlainObject`,functions:[{name:`isPlainObject`,params:[`x`],summary:`<p>Check whether a value is a plain object, as opposed to a class instance, array, or built-in like <code>Date</code>/<code>Map</code>.</p>
`}]},{name:`isPrimitiveValue`,functions:[{name:`isPrimitiveValue`,params:[`x`],summary:`<p>Is the given argument a primitive value</p>
`}]},{name:`isSet`,functions:[{name:`isSet`,params:[`x`],summary:`<p>Check whether a value is a Set.</p>
`}]},{name:`isString`,functions:[{name:`isString`,params:[`x`],summary:`<p>Check whether a value is a string.</p>
`}]},{name:`kebabCase`,functions:[{name:`kebabCase`,params:[`str`],summary:`<p>Convert a string to kebab-case.</p>
`}]},{name:`leadingZero`,functions:[{name:`leadingZero`,params:[`num`,`len`],summary:`<p>Pad a number with leading zeroes to a minimum length.</p>
`}]},{name:`limitDecimals`,functions:[{name:`limitDecimals`,params:[`num`,`decimalCount`],summary:`<p>Limit or pad a number&#39;s decimals to a specified length.</p>
`}]},{name:`microEvents`,functions:[{name:`microEvents`,params:[],summary:`<p>A simple, environment-agnostic, typed event bus.</p>
`}]},{name:`minDecimals`,functions:[{name:`minDecimals`,params:[`num`,`decimals`],summary:`<p>Pad a number&#39;s decimals to a minimum length without truncating existing ones.</p>
`}]},{name:`numberToHex`,functions:[{name:`numberToHex`,params:[`num`],summary:`<p>Convert a number to its hexadecimal string representation.</p>
`}]},{name:`pascalCase`,functions:[{name:`pascalCase`,params:[`input`,`settings`],summary:`<p>Convert a string to PascalCase.</p>
`}]},{name:`phrasify`,functions:[{name:`phrasify`,params:[`input`],summary:`<p>Convert a string into a space-separated phrase.</p>
`}]},{name:`popAtIndex`,functions:[{name:`popAtIndex`,params:[`list`,`index`],summary:`<p>Remove and return an entry from an array at a given index, mutating the array.</p>
`},{name:`popAtIndexPure`,params:[`list`,`index`],summary:`<p>Remove and return an entry from an array at a given index, without mutating the array.</p>
`}]},{name:`popItem`,functions:[{name:`popItem`,params:[`list`,`find`],summary:`<p>Find, remove, and return an entry from an array, mutating the array.</p>
`},{name:`popItemPure`,params:[`list`,`find`],summary:`<p>Find, remove, and return an entry from an array, without mutating the array.</p>
`}]},{name:`promisefy`,functions:[{name:`promisefy`,params:[`fn`],summary:`<p>Convert a callback-based function into one that returns a Promise.</p>
`}]},{name:`randomCryptoId`,functions:[{name:`randomCryptoId`,params:[`length`],summary:`<p>Generate a cryptographically secure random id of a given length.</p>
`}]},{name:`randomHexColor`,functions:[{name:`randomHexColor`,params:[],summary:`<p>Generate a random hex color.</p>
`}]},{name:`randomId`,functions:[{name:`randomId`,params:[`length`],summary:`<p>Generate a random id of a given length.</p>
`}]},{name:`randomInt`,functions:[{name:`randomInt`,params:[`min`,`max`],summary:`<p>Generate a random integer within a given range.</p>
`},{name:`randomInt`,params:[`max`],summary:`<p>Generate a random integer up to a given maximum.</p>
`}]},{name:`randomRGBColor`,functions:[{name:`randomRGBColor`,params:[],summary:`<p>Generate a random RGB color.</p>
`}]},{name:`RGBToHex`,functions:[{name:`RGBToHex`,params:[`rgb`],summary:`<p>Convert an RGB(A) color array to a hex string.</p>
`},{name:`RGBToHex`,params:[`r`,`g`,`b`,`a`],summary:`<p>Convert RGB(A) color arguments to a hex string.</p>
`}]},{name:`roundDecimals`,functions:[{name:`roundDecimals`,params:[`num`,`decimalCount`],summary:`<p>Round a number to at most a given number of decimals.</p>
`}]},{name:`safeDateChange`,functions:[{name:`safeDateChange`,params:[`from`,`to`],summary:`<p>Correct a date that rolled into the wrong month during a month change.</p>
`}]},{name:`safeToFixed`,functions:[{name:`safeToFixed`,params:[`num`,`decimals`],summary:`<p>Format a number to a fixed number of decimals without throwing.</p>
`}]},{name:`snakeCase`,functions:[{name:`snakeCase`,params:[`str`],summary:`<p>Convert a string to snake_case.</p>
`}]},{name:`throttle`,functions:[{name:`throttle`,params:[`callback`,`ms`],summary:`<p>Throttle a callback so it can only run once per interval.</p>
`}]},{name:`toCapitalizedPhrase`,functions:[{name:`toCapitalizedPhrase`,params:[`str`],summary:`<p>Transform a string into a phrase of capitalized words</p>
`}]},{name:`toSafeFractionDigits`,functions:[{name:`toSafeFractionDigits`,params:[`decimals`],summary:`<p>Clamp a fraction-digit count to the 0-100 range.</p>
`}]},{name:`toStrippedText`,functions:[{name:`toStrippedText`,params:[`text`],summary:`<p>Strip text down to a plain form with normalized characters</p>
`}]},{name:`toWords`,functions:[{name:`toWords`,params:[`str`],summary:`<p>Split a string into its component words.</p>
`}]},{name:`truncate`,functions:[{name:`truncate`,params:[`str`,`settings`],summary:`<p>Truncate a string to a maximum length.</p>
`}]},{name:`uniqueArray`,functions:[{name:`uniqueArray`,params:[`arr`],summary:`<p>Remove duplicate values from an array.</p>
`}]},{name:`validateProperty`,functions:[{name:`validateProperty`,params:[`input`,`pointer`,`validator`],summary:`<p>Finds and validates the value at the end of the given property path, to be of a certain type</p>
`},{name:`validateProperty`,params:[`input`,`pointer`,`validator`],summary:`<p>Finds and validates the value at the end of the given property path</p>
`}]}],t={modules:e};export{t as default,e as modules};