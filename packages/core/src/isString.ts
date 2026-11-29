/**
 * Is the given argument of type String
 *
 * @summary Check whether a value is a string.
 *
 * @param x - Argument to test
 *
 * @returns Whether the argument is a string or not
 *
 * @example
 * ```ts
 * isString('string'); // --> true
 * isString(123); // --> false
 * ```
 */
export const isString = (x: unknown): x is string => typeof x === 'string';

export default isString;
