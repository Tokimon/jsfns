import { getCurrentDocument } from './getCurrentDocument.js';
import { isWindow } from './isWindow.js';
import type { GeneralWindow } from './types.js';

/**
 * Determines the relevant owner `window` object from a given node
 *
 * @summary Get the owner window of a node, document, or window.
 *
 * @param node - The node to determine the window from
 * @returns The owner window (if it can be determined)
 *
 * @example
 *
 * ```ts
 * getCurrentWindow(document) // --> `window` the document belongs to
 * getCurrentWindow(window) // --> `window` directly
 * getCurrentWindow(myNode) // --> The `window` in which myNode resides
 * ```
 */
export function getCurrentWindow(
	node: Document | GeneralWindow | Node | null,
): GeneralWindow | null {
	if (isWindow(node)) return node;
	return getCurrentDocument(node)?.defaultView ?? null;
}

export default getCurrentWindow;
