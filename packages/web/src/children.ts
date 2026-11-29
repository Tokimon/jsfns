/**
 * Find the children of a given DOM element and return them as an Array
 *
 * @summary Get the children of a DOM element as an array.
 *
 * @param elm - DOM element to find children from
 * @returns List of found child DOM elements
 *
 * @example
 *
 * ```ts
 * children(someDiv);
 * ```
 */
export const children = (elm: ParentNode) => Array.from(elm.children);

export default children;
