const random = (num: number): number => Math.round(Math.random() * num);

const range = (num: number, num2: number): number => {
	const [n, n2] = num2 < num ? [num2, num] : [num, num2];
	return random(n2 - n) + n;
};

/**
 * Returns a random integer from a base number or range of numbers
 *
 * @summary Generate a random integer within a given range.
 *
 * @param min - The minimum number to generate
 * @param max - The maximum number to generate
 *
 * @returns A random number between the given min and max
 *
 * @example
 * ```ts
 * randomInt(100, 200); // --> a number between 100 and 200
 * ```
 */
function randomInt(min: number, max: number): number;

/**
 * Returns a random integer from a base number or range of numbers
 *
 * @summary Generate a random integer up to a given maximum.
 *
 * @param max - The maximum number to generate
 *
 * @returns A random number between 0 and the given max
 *
 * @example
 * ```ts
 * // Any random number
 * randomInt(); // --> a number between 0 and Number.MAX_SAFE_INTEGER
 *
 * // With max number
 * randomInt(100); // --> a number between 0 and 100
 * ```
 */
function randomInt(max?: number): number;

function randomInt(num = Number.MAX_SAFE_INTEGER, num2?: number): number {
	return num2 === undefined ? random(num) : range(num, num2);
}

export { randomInt };
export default randomInt;
