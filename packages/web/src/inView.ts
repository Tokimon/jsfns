import { hidden } from './hidden.js';
import { isDOMChildNode } from './isDOMChildNode.js';

/** The indication object of the element's position compared to the viewport area */
export type PositionIndicator = {
	/** Inside the viewport area? */
	inside: boolean;
	/** Above the viewport area? */
	above: boolean;
	/** Below the viewport area? */
	below: boolean;
	/** To the left of the viewport area? */
	left: boolean;
	/** To the right of the viewport area? */
	right: boolean;
};

/**
 * Determines whether the element is in the area of the viewport or not.
 *
 * @summary Check whether an element is within the viewport.
 *
 * @param elm - DOM element to test
 * @param threshold - The distance to the edge of the viewport before
 *                    the element is no longer inside the viewport area,
 *                    in pixels
 *
 * @returns An object with indications of where the element is compared to the viewport area
 *
 * @example
 *
 * ```ts
 * // Element inside viewport
 * const { inside } = inView(myElement); // --> inside === true
 *
 * // Element outside viewport
 * const { inside, below } = inView(myElement); // --> inside === false; below === true
 *
 * // With a threshold
 * const { inside } = inView(myElement, 30); // --> inside === true
 * ```
 */
export function inView(elm: HTMLElement, threshold = 0): PositionIndicator {
	if (!isDOMChildNode(elm) || hidden(elm)) {
		return {
			above: false,
			below: false,
			left: false,
			right: false,
			inside: false,
		};
	}

	const rect = elm.getBoundingClientRect();
	const vpWidth = window.innerWidth;
	const vpHeight = window.innerHeight;

	const above = rect.bottom - threshold <= 0;
	const below = rect.top - vpHeight + threshold >= 0;
	const left = rect.right - threshold <= 0;
	const right = rect.left - vpWidth + threshold >= 0;
	const inside = !above && !below && !left && !right;

	return { above, below, left, right, inside };
}

export default inView;
