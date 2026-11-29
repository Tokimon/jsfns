import { isDocument } from './isDocument.js';
import { isWindow } from './isWindow.js';
import type { GeneralWindow } from './types.js';

/**
 * Determines the relevant owner `document` object from a given node
 *
 * @summary Get the owner document of a node, document, or window.
 *
 * @param node - The node to determine the document from
 * @returns The owner document (if it can be determined)
 *
 * @example
 *
 * ```ts
 * getCurrentDocument(document) // --> `document` directly
 * getCurrentDocument(window) // --> `window.document`
 * getCurrentDocument(myNode) // --> The `document` in which myNode resides
 * ```
 */
export function getCurrentDocument(node: Document | GeneralWindow | Node | null): Document | null {
	if (!node) return null;
	if (isDocument(node)) return node;
	if (isWindow(node)) return node.document;

	return node.ownerDocument;
}

export default getCurrentDocument;
