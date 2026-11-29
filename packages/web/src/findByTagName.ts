import { isString } from '@jsfns/core/isString.js';
import type { Maybe, NotFirst } from '@jsfns/core/types.js';
import { uniqueNodeList } from './uniqueNodeList.js';

type Args = [elm: Maybe<Document | HTMLElement>, tagNames: string | string[]];

/**
 * Find elements by given tag name
 *
 * @summary Find elements by tag name.
 *
 * @param tagNames - Tag name to find the elements by
 * @typeParam T - The inferred HTMLElement type of the found element(s)
 * @returns List of found DOM elements
 *
 * @example
 *
 * ```ts
 * findByTagName('div') // --> All <div> elements
 * ```
 */
function findByTagName<T extends HTMLElement>(tagNames: Args[1]): T[];

/**
 * Find elements by given tag name
 *
 * @summary Find elements by tag name from a given element.
 *
 * @param elm - The DOM element to start the search from
 * @param tagNames - Tag name to find the elements by
 * @typeParam T - The inferred HTMLElement type of the found element(s)
 * @returns List of found DOM elements
 *
 * @example
 *
 * ```ts
 * findByTagName(MyElm, 'div') // --> All <div> elements that are descendants of MyElm
 * ```
 */
function findByTagName<T extends HTMLElement>(elm: Args[0], tagNames: Args[1]): T[];

function findByTagName<T extends HTMLElement>(...args: Args | NotFirst<Args>): T[] {
	if (isString(args[0]) || Array.isArray(args[0])) return findByTagName(document, args[0]);

	let [elm, tagNames] = args as Args;
	if (!elm) return [];
	if (!Array.isArray(tagNames)) tagNames = [tagNames];

	return uniqueNodeList<T>(
		...tagNames.map(
			(cn) => (elm as NonNullable<typeof elm>).getElementsByTagName(cn) as HTMLCollectionOf<T>,
		),
	);
}

export { findByTagName };
export default findByTagName;
