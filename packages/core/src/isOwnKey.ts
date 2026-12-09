/**
 * Whether `key` is an own property of `object`, so an untrusted string can
 * index it safely: inherited keys like `toString` are rejected.
 *
 * @summary Check whether a key is an own property of an object.
 *
 * @remarks
 *
 * Uses `Object.hasOwn`, so it also works on objects without a prototype
 * (`Object.create(null)`) and on objects that shadow `hasOwnProperty`.
 *
 * @param object - The object to check
 * @param key - The key to look for
 *
 * @returns Whether `key` is an own property of `object` (narrowing `key` to `keyof T`)
 *
 * @example
 * ```ts
 * const colors = { red: '#f00', blue: '#00f' };
 *
 * isOwnKey(colors, 'red'); // --> true
 * isOwnKey(colors, 'green'); // --> false
 * isOwnKey(colors, 'toString'); // --> false (inherited)
 *
 * if (isOwnKey(colors, input)) colors[input]; // `input` is `'red' | 'blue'`
 * ```
 */
export function isOwnKey<T extends object>(object: T, key: PropertyKey): key is keyof T {
	return Object.hasOwn(object, key);
}

export default isOwnKey;
