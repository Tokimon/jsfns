import { isDOMNode } from './isDOMNode.js';

/**
 * Is the given object a DOM element node and optionally of a given type
 *
 * @summary Check whether a value is a DOM element.
 *
 * @param obj - The object to check
 * @returns Is it a DOM element node or not and optionally of the right type
 *
 * @example
 *
 * ```ts
 * isDOMElement(document.createElement('p')) // --> true
 * isDOMElement(document.documentElement) // --> true
 * isDOMElement(document.body) // --> true
 *
 * isDOMElement(window) // --> false
 * isDOMElement(document.createTextNode('')) // --> false
 * ```
 */
export function isDOMElement(obj: unknown): obj is Element {
	return isDOMNode(obj) && obj.nodeType === Node.ELEMENT_NODE;
}

export default isDOMElement;
