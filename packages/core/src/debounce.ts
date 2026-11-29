/** The callback that needs to be debounced */
// biome-ignore lint/suspicious/noExplicitAny: parameters are contravariant, "unknown[]" rejects callbacks with typed params
export type DebounceCallback = (...args: any[]) => unknown;

/**
 * The function returned by the debounce method. Effectively the callback with debounce added
 *
 * @typeParam T - The inferred type of the given callback function that will be debounced
 */
export type DebouncedFunction<T extends DebounceCallback> = T & {
	/** Method to cancel the current debounce */
	cancelDebounce: () => void;
};

/**
 * Ensure that the given `callback` function will only be called `ms` milliseconds after the last call.
 * This ensures to not trigger too many consecutive calls, but only the last in the sequence.
 *
 * @summary Debounce a function so it only runs after calls stop for `ms` milliseconds.
 *
 * @param callback - The function to add debounce to
 * @param ms - Number of milliseconds without another call to trigger the last function
 * @typeParam T - The inferred type of the given callback function that needs to be debounced
 * @returns The debounce enabled function
 */
export function debounce<T extends DebounceCallback>(callback: T, ms = 200) {
	let id: ReturnType<typeof setTimeout>;
	const cancelDebounce = () => clearTimeout(id);

	const fn = ((...args: Parameters<T>) => {
		cancelDebounce();
		id = setTimeout(() => callback(...args), ms);
	}) as DebouncedFunction<T>;

	fn.cancelDebounce = cancelDebounce;

	return fn;
}

export default debounce;
