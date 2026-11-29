import { getCurrentDocument } from './getCurrentDocument.js';
import type { GeneralWindow } from './types.js';

/**
 * Get the current viewport element (scrolling element) of the current document, from a given element
 *
 * @summary Get the current viewport (scrolling) element.
 *
 * @param elm - Element to find the viewport element from
 * @returns The viewport element
 *
 * @example
 *
 * ```ts
 * // Get the viewport of the current document
 * viewport();
 *
 * // Get the viewport of the current window
 * viewport(window);
 *
 * // Get the viewport of a given element
 * viewport(someElementInSomeDocument);
 * ```
 */
export function viewport(elm?: Element | Document | GeneralWindow) {
	const doc = (elm && getCurrentDocument(elm)) ?? document;
	return (doc.scrollingElement ?? doc.documentElement) as HTMLElement;
}

export default viewport;
