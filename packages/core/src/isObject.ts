import { isObjectLike } from './isObjectLike.js';

/**
 * Is the given argument a plain object (non-null, non-array) or not
 *
 * @summary Check whether a value is an object, excluding arrays and null.
 *
 * @param x - Argument to test
 *
 * @returns Whether the argument is a plain object or not
 *
 * @example
 * ```ts
 * class Obj {}
 *
 * isObject({}); // --> true
 * isObject(new Obj()); // --> true
 * isObject('123'); // --> false
 * ```
 */
export function isObject(x: unknown): x is Record<string, unknown> {
	return isObjectLike(x) && !Array.isArray(x);
}

export default isObject;
