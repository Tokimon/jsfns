var e=[{name:`camelCase`,functions:[{name:`camelCase`,params:[`input`,`settings`],summary:`<p>Transform a string into a camelCased word (eg. &#39;camel case&#39; -&gt; &#39;camelCase&#39;)</p>
`}]},{name:`capitalize`,functions:[{name:`capitalize`,params:[`str`],summary:`<p>Capitalize each word in a phrase</p>
`}]},{name:`chunkString`,functions:[{name:`chunkString`,params:[`str`,`options`],summary:`<p>Split a String up into smaller strings of a give size (eg. &#39;ABCDEF&#39; -&gt; [AB,CD,EF])</p>
`}]},{name:`clamp`,functions:[{name:`clamp`,params:[`min`,`value`,`max`],summary:`<p>Clamp a number to a certain range defined by a minimum and a maximum</p>
`}]},{name:`debounce`,functions:[{name:`debounce`,params:[`callback`,`ms`],summary:`<p>Ensure that the givcen <code>callback</code> function will only be called <code>ms</code> milliseconds after the last call.<br>This ensures to not trigger too many consecutive calls, but only the last in the sequence.</p>
`}]},{name:`deleteProperty`,functions:[{name:`deleteProperty`,params:[`input`,`path`,`options`],summary:`<p>Remove a property from an object or array by following a path of keys.<br>The removal behavior is configurable via the given options.</p>
`}]},{name:`formatCurrency`,functions:[{name:`formatCurrency`,params:[`thousandTemplate`],summary:`<p>Creates a function that formats a number to a given currency format (eg. 1000 -&gt; 1.000,00 €)</p>
`}]},{name:`formatNumber`,functions:[{name:`formatNumber`,params:[`num`,`settings`],summary:`<p>Formats a number with defined thousand and decimal separator, and a decimal limit<br>(see <a href="./limitDecimals">limitDecimals</a> for details on <code>decimalCount</code>)</p>
`}]},{name:`fuzzySearch`,functions:[{name:`fuzzySearch`,params:[`input`,`searchWord`,`options`],summary:`<p>Match the given search word (collection of characters) could be found in in a given input (word or phrase)</p>
`}]},{name:`getObjectName`,functions:[{name:`getObjectName`,params:[`obj`],summary:`<p>Get the internal type name of a value via <code>Object.prototype.toString</code>.</p>
`}]},{name:`getProperty`,functions:[{name:`getProperty`,params:[`input`,`path`],summary:`<p>Read a value from an object or array by following a path of keys.</p>
`}]},{name:`hash`,functions:[{name:`hash`,params:[`str`],summary:`<p>Generates a unique hash (DJB2) string from a string</p>
`},{name:`hashCode`,params:[`str`],summary:`<p>Generates a unique numeric hash (DJB2) code from a string</p>
`}]},{name:`hexToNumber`,functions:[{name:`hexToNumber`,params:[`hex`],summary:`<p>Convert Hexadecimal into a number (eg. b4 =&gt; 180)</p>
`}]},{name:`hexToRGB`,functions:[{name:`hexToRGB`,params:[`hex`],summary:`<p>Converts a Hexadecimal color to a RGB(A) color array</p>
`}]},{name:`isBoolean`,functions:[{name:`isBoolean`,params:[`x`],summary:`<p>Is the given argument a boolean</p>
`}]},{name:`isEmpty`,functions:[{name:`isEmpty`,params:[`x`],summary:`<p>Is the given value considered empty.</p>
`}]},{name:`isFunction`,functions:[{name:`isFunction`,params:[`x`],summary:`<p>Is the given argument a Function</p>
`}]},{name:`isGenerator`,functions:[{name:`isGenerator`,params:[`x`],summary:`<p>Determine if the given argument is a Generator Function</p>
`},{name:`isGeneratorLike`,params:[`x`],summary:`<p>Determine if the given argument is a Generator object.<br>(A generator is the one created when calling a generator function)</p>
`}]},{name:`isMap`,functions:[{name:`isMap`,params:[`x`],summary:`<p>Is the given argument a Map</p>
`}]},{name:`isNumber`,functions:[{name:`isNumber`,params:[`x`],summary:`<p>Is the given argument is a finite Number</p>
`}]},{name:`isNumeric`,functions:[{name:`isNumeric`,params:[`x`],summary:`<p>Is the given argument is a finite numeric value (number as string or number directly) or not.</p>
`}]},{name:`isObject`,functions:[{name:`isObject`,params:[`x`],summary:`<p>Is the given argument a plain object (non-null, non-array) or not</p>
`}]},{name:`isObjectLike`,functions:[{name:`isObjectLike`,params:[`x`],summary:`<p>Is the given argument of type of <code>object</code> and not <code>null</code></p>
`}]},{name:`isPlainObject`,functions:[{name:`isPlainObject`,params:[`x`],summary:`<p>Is the given argument a plain object (created via <code>{}</code>, <code>new Object()</code>, or<br><code>Object.create(null)</code>) rather than a class instance, array, or built-in like<br><code>Date</code>/<code>Map</code>.</p>
`}]},{name:`isSet`,functions:[{name:`isSet`,params:[`x`],summary:`<p>Is the given argument a Set</p>
`}]},{name:`isString`,functions:[{name:`isString`,params:[`x`],summary:`<p>Is the given argument of type String</p>
`}]},{name:`kebabCase`,functions:[{name:`kebabCase`,params:[`str`],summary:`<p>Transform phrase into a dashed phrase<br>(eg. &#39;camelCase&#39; -&gt; &#39;camel-case&#39; or &#39;spaced phrase&#39; -&gt; &#39;spaced-phrase&#39;)</p>
`}]},{name:`leadingZero`,functions:[{name:`leadingZero`,params:[`num`,`len`],summary:`<p>Makes sure a given number is a certain length and fills excess space with zeroes (0)</p>
`}]},{name:`limitDecimals`,functions:[{name:`limitDecimals`,params:[`num`,`decimalCount`],summary:`<p>Limit decimals of a floating number to specified length. The length depends on <code>decimalCount</code><br>which can have the following settings (eg. 2 or &quot;&gt;3&quot; or &quot;&lt;5&quot;):</p>
`}]},{name:`MicroEvents`,functions:[{name:`new MicroEvents`,params:[],summary:`<p>A simple, environment-agnostic event bus. Instantiate once and use that single<br>instance to subscribe to and trigger typed events, without binding to any other source.</p>
`},{name:`subscribe`,params:[`eventName`,`handler`,`options`],summary:`<p>Subscribe a handler to the given event</p>
`},{name:`unsubscribe`,params:[`eventName`,`handler`],summary:`<p>Remove a specific handler previously subscribed to the given event</p>
`},{name:`unsubscribeAll`,params:[`eventName`],summary:`<p>Remove every handler subscribed to the given event</p>
`},{name:`trigger`,params:[`eventName`,`data`],summary:`<p>Call every handler subscribed to the given event with the given data</p>
`}]},{name:`minDecimals`,functions:[{name:`minDecimals`,params:[`num`,`decimals`],summary:`<p>Pads a number with trailing zeroes so it has at least a given number of<br>decimals, without truncating any decimals it already has beyond that.</p>
`}]},{name:`numberToHex`,functions:[{name:`numberToHex`,params:[`num`],summary:`<p>Convert a number to a Hexadecimal representation (eg. 180 =&gt; b4)</p>
`}]},{name:`pascalCase`,functions:[{name:`pascalCase`,params:[`input`,`settings`],summary:`<p>Transform a string into a PascalCased word (eg. &#39;pascal case&#39; -&gt; &#39;PascalCase&#39;)</p>
`}]},{name:`phrasify`,functions:[{name:`phrasify`,params:[`input`],summary:`<p>Transform a string into a space separated phrase</p>
`}]},{name:`popAtIndex`,functions:[{name:`popAtIndex`,params:[`list`,`index`],summary:`<p>Removes and returns an entry from a given array, at a designated index position.</p>
`},{name:`popAtIndexPure`,params:[`list`,`index`],summary:`<p>Removes and returns an entry from a given array, at a designated index position.</p>
`}]},{name:`popItem`,functions:[{name:`popItem`,params:[`list`,`find`],summary:`<p>Find, removes and returns an entry from a given array</p>
`},{name:`popItemPure`,params:[`list`,`find`],summary:`<p>Find, removes and returns an entry from a given array</p>
`}]},{name:`promisefy`,functions:[{name:`promisefy`,params:[`fn`],summary:`<p>Converts a callback based action into one returning a Promise instead.</p>
`}]},{name:`randomCryptoId`,functions:[{name:`randomCryptoId`,params:[`length`],summary:`<p>Generate a random id of designated length - using cryptographic secure random numbers,<br>so it is a bit slower than <code>randomId</code></p>
`}]},{name:`randomHexColor`,functions:[{name:`randomHexColor`,params:[],summary:`<p>Generate a random HEX color</p>
`}]},{name:`randomId`,functions:[{name:`randomId`,params:[`length`],summary:`<p>Generate a random id of designated length</p>
`}]},{name:`randomInt`,functions:[{name:`randomInt`,params:[`min`,`max`],summary:`<p>Returns a random integer from a base number or range of numbers</p>
`},{name:`randomInt`,params:[`max`],summary:`<p>Returns a random integer from a base number or range of numbers</p>
`}]},{name:`randomRGBColor`,functions:[{name:`randomRGBColor`,params:[],summary:`<p>Generate a random RGB color</p>
`}]},{name:`RGBToHex`,functions:[{name:`RGBToHex`,params:[`rgb`],summary:`<p>Converts an Array of R G B (A) colors into a hex color.</p>
`},{name:`RGBToHex`,params:[`r`,`g`,`b`,`a`],summary:`<p>Converts R G B (A) color arguments into a hex color.</p>
`}]},{name:`roundDecimals`,functions:[{name:`roundDecimals`,params:[`num`,`decimalCount`],summary:`<p>Rounds a number to at most a given number of decimals, without padding<br>shorter results with trailing zeroes.</p>
`}]},{name:`safeDateChange`,functions:[{name:`safeDateChange`,params:[`from`,`to`],summary:`<p>Verifies and corrects Dates where the month could accidentally have skipped into the<br>next month because the date is out of bounds by the month changed to.</p>
`}]},{name:`safeToFixed`,functions:[{name:`safeToFixed`,params:[`num`,`decimals`],summary:`<p>A <code>Number.prototype.toFixed</code> wrapper that never throws — the decimal count<br>is rounded and clamped to the 0-100 range <code>toFixed</code> accepts.</p>
`}]},{name:`snakeCase`,functions:[{name:`snakeCase`,params:[`str`],summary:`<p>Transform phrase into a snake_case phrase<br>(eg. &#39;camelCase&#39; -&gt; &#39;camel-case&#39; or &#39;spaced phrase&#39; -&gt; &#39;spaced-phrase&#39;)</p>
`}]},{name:`throttle`,functions:[{name:`throttle`,params:[`callback`,`ms`],summary:`<p>Ensure that the given <code>callback</code> function can only be called every <code>ms</code> milliseconds</p>
`}]},{name:`toSafeFractionDigits`,functions:[{name:`toSafeFractionDigits`,params:[`decimals`],summary:`<p>Rounds a number and clamps it to 0-100, the range <code>Number.prototype.toFixed</code><br>and <code>toExponential</code> accept as their fraction-digits argument.</p>
`}]},{name:`toWords`,functions:[{name:`toWords`,params:[`str`],summary:`<p>Find the words in a string delimeterd by any non letter/number characters.<br>Numbers will be a word in them selves, so something like <code>some99words</code> becomes <code>[some, 99, words]</code>.</p>
`}]},{name:`truncate`,functions:[{name:`truncate`,params:[`str`,`settings`],summary:`<p>Limits a string to a given number of characters and adds &#39;...&#39; in the end</p>
`}]},{name:`uniqueArray`,functions:[{name:`uniqueArray`,params:[`arr`],summary:`<p>Filter out duplicate values from an array</p>
`}]}],t={modules:e};export{t as default,e as modules};