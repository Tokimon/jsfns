import { isNumber } from './isNumber.js';
import { isString } from './isString.js';

/**
 * Is the given argument a finite numeric value (number as string or number directly) or not.
 *
 * @summary Check whether a value is numeric.
 *
 * @param x - Argument to test
 *
 * @returns Whether the given argument is a numeric value
 *
 * @example
 * ```ts
 * isNumeric(123); // --> true
 * isNumeric('123'); // --> true
 * isNumeric(Infinity); // --> false
 * ```
 */
export function isNumeric(x: unknown): boolean {
	const num = isString(x) && x ? Number(x) : x;
	return isNumber(num) && !Number.isNaN(num);
}

export default isNumeric;
