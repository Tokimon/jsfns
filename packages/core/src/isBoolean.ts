/**
 * Is the given argument a boolean
 *
 * @summary Check whether a value is a boolean.
 *
 * @param x - Argument to test
 *
 * @returns Whether the argument is a Boolean or not
 *
 * @example
 * ```ts
 * isBoolean(false); // --> true
 * isBoolean('string'); // --> false
 * ```
 */
export function isBoolean(x: unknown): x is boolean {
	return x === true || x === false || x instanceof Boolean;
}

export default isBoolean;
