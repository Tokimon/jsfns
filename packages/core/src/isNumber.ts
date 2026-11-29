/**
 * Is the given argument a finite Number
 *
 * @summary Check whether a value is a finite number.
 *
 * @param x - Argument to test
 *
 * @returns Whether the argument is a finite number or not
 *
 * @example
 * ```ts
 * isNumber(123); // --> true
 * isNumber(Infinity); // --> false
 * isNumber('123'); // --> false
 * ```
 */
export function isNumber(x: unknown): x is number {
	return (typeof x === 'number' || x instanceof Number) && Number.isFinite(Number(x));
}

export default isNumber;
