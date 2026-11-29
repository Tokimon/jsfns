import { getCurrentDocument } from './getCurrentDocument.js';
import { isDOMNode } from './isDOMNode.js';

/**
 * Is the given object the root node of the DOM (eg. `<html>` for HTML documents or `<svg>` for SVG documents)
 *
 * @summary Check whether a value is the root node of the DOM.
 *
 * @param obj - The object to check
 * @returns Is it the root node of the DOM or not
 *
 * @example
 *
 * ```ts
 * isDOMRoot(document.documentElement) // --> true
 *
 * isDOMRoot(document.body) // --> false
 * isDOMRoot(document) // --> false
 * isDOMRoot(window) // --> false
 * ```
 */
export function isDOMRoot(obj: unknown): obj is HTMLElement {
	if (!isDOMNode(obj)) return false;

	const doc = getCurrentDocument(obj);
	return !!doc && obj === doc.documentElement;
}

export default isDOMRoot;
