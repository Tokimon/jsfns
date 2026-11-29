import { clamp } from './clamp.js';
import { numberToHex } from './numberToHex.js';

/** Array representation of the RGB(A) color values */
export type RGBTuple = [red: number, green: number, blue: number, alpha?: number];

const hexStr = (color: number) => numberToHex(clamp(0, color, 255));

/**
 * Converts an Array of R G B (A) colors into a hex color.
 *
 * @summary Convert an RGB(A) color array to a hex string.
 *
 * @param rgb - The R G B (A) color represented as an array
 *
 * @returns A Hex representation of the given color
 *
 * @example
 * ```ts
 * RGBToHex([123, 123, 123]) // --> #7b7b7b
 *
 * // With alpha channel
 * RGBToHex([123, 123, 123, 0.5]) // --> #7b7b7b80
 * ```
 */
function RGBToHex(rgb: RGBTuple): string;

/**
 * Converts R G B (A) color arguments into a hex color.
 *
 * @summary Convert RGB(A) color arguments to a hex string.
 *
 * @param r - Red color
 * @param g - Green color
 * @param b - Blue color
 * @param a - Alpha channel
 *
 * @returns A Hex representation of the given colors
 *
 * @example
 * ```ts
 * // RGB as arguments
 * RGBToHex( 123, 123, 123 ) // --> #7b7b7b
 *
 * // With alpha channel
 * RGBToHex( 123, 123, 123, 0.5 ) // --> #7b7b7b80
 * ```
 */
function RGBToHex(r: number, g: number, b: number, a?: number): string;

function RGBToHex(r: number | RGBTuple, g?: number, b?: number, a?: number): string {
	if (Array.isArray(r)) return RGBToHex(...r);

	let hex = '#' + hexStr(r) + hexStr(g as number) + hexStr(b as number);
	if (a !== undefined) hex += hexStr(clamp(0, a, 1) * 255);

	return hex;
}

export { RGBToHex };
export default RGBToHex;
