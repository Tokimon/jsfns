import { css } from './css.js';
import { inDOM } from './inDOM.js';

/**
 * Test if a given DOM element is technically hidden
 *
 * - Not in DOM
 * - Collapsed (no width and height)
 * - display: none
 * - visibility: hidden.
 *
 * @summary Check whether an element is effectively hidden.
 *
 * @param elm - DOM element to test
 * @returns Is the element technically hidden or not
 *
 * @example
 *
 * ```ts
 * hidden(myNormalElement) // --> false
 * hidden(myZeroWidthAndHeightElement) // --> true
 * hidden(myNoDisplayElement) // --> true
 * hidden(myNoVisibilityElement) // --> true
 * ```
 */
export function hidden(elm: HTMLElement): boolean {
	return (
		!inDOM(elm) || (!elm.offsetHeight && !elm.offsetWidth) || css(elm, 'visibility') === 'hidden'
	);
}

export default hidden;
