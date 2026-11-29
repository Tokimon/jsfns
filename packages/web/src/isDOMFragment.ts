import { isDOMNode } from './isDOMNode.js';

/**
 * Is the given object a Document Fragment
 *
 * @summary Check whether a value is a Document Fragment.
 *
 * @param obj - The object to check
 * @returns Is it a Document Fragment or not
 *
 * @example
 *
 * ```ts
 * isDOMFragment(document.createDocumentFragment()) // --> true
 *
 * isDOMFragment(document.createElement('p')) // --> false
 * isDOMFragment(document) // --> false
 * isDOMFragment(window) // --> false
 * ```
 */
export function isDOMFragment(obj: unknown): obj is DocumentFragment {
	return isDOMNode(obj) && obj.nodeType === Node.DOCUMENT_FRAGMENT_NODE;
}

export default isDOMFragment;
