/**
 * Filter out duplicate values from an array
 *
 * @summary Remove duplicate values from an array.
 *
 * @param arr - ArrayLike or Iterable collection to convert
 * @typeParam T - The inferred type of the items in the given collection
 *
 * @returns A list with only unique items
 *
 * @example
 * ```ts
 * uniqueArray([1,2,3,1,4,5,3,7]); // --> [1,2,3,4,5,6,7]
 * uniqueArray(document.querySelectorAll('.my-elm, .selected')); // --> unique array of elements (so .my-elm.selected will only be present once)
 * ```
 */
export function uniqueArray<T>(arr: ArrayLike<T> | Iterable<T>): T[] {
	// Set accepts any iterable directly; only plain ArrayLikes ({ length, 0: … }) need converting first
	const items = Symbol.iterator in Object(arr) ? (arr as Iterable<T>) : Array.from(arr);
	return Array.from(new Set(items));
}

export default uniqueArray;
