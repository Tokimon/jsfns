import { isDOMElement } from './isDOMElement.js';
import { isDOMFragment } from './isDOMFragment.js';

/**
 * Is the given object a DOM node that can contain child DOM nodes
 *
 * @summary Check whether a value is a DOM node that can contain children.
 *
 * @param obj - The object to check
 * @returns Is it a DOM container or not
 *
 * @example
 *
 * ```ts
 * isDOMContainer(document.documentElement) // --> true
 * isDOMContainer(document.body) // --> true
 * isDOMContainer(document.getElementById('my-elm')) // --> true
 * isDOMContainer(document.createDocumentFragment()) // --> true
 *
 * isDOMContainer(document) // --> false
 * isDOMContainer(document.createTextNode('')) // --> false
 * ```
 */
export const isDOMContainer = (obj: unknown): boolean => isDOMElement(obj) || isDOMFragment(obj);

export default isDOMContainer;
