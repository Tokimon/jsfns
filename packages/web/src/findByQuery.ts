import { isString } from '@jsfns/core/isString.js';
import type { Maybe, NotFirst } from '@jsfns/core/types.js';
import { uniqueNodeList } from './uniqueNodeList.js';

/** The possible arguments for the `findByQuery` function */
export type Args = [elm: Maybe<Document | HTMLElement>, queries: string | string[]];

/**
 * Find all elements matching a given CSS selector from a given element
 *
 * @summary Find elements by CSS selector from a given element.
 *
 * @param elm - The DOM element to start the search from
 * @param queries - CSS selector to find elements by
 * @typeParam T - The inferred HTMLElement type of the found element(s)
 * @returns List of found DOM elements
 *
 * @example
 *
 * ```ts
 * findByQuery(MyElm, 'span.my-class') // --> All "span.my-class" elements that are descendants of MyElm
 * ```
 */
function findByQuery<T extends HTMLElement>(elm: Args[0], queries: Args[1]): T[];

/**
 * Find all elements matching a given CSS selector
 *
 * @summary Find elements by CSS selector.
 *
 * @param queries - CSS selector to find elements by
 * @typeParam T - The inferred HTMLElement type of the found element(s)
 * @returns List of found DOM elements
 *
 * @example
 *
 * ```ts
 * findByQuery('span.my-class') // --> All "span.my-class" elements that are descendants of document
 * ```
 */
function findByQuery<T extends HTMLElement>(queries: Args[1]): T[];

function findByQuery<T extends HTMLElement>(...args: Args | NotFirst<Args>) {
	if (isString(args[0]) || Array.isArray(args[0])) return findByQuery(document, args[0]);

	let [elm, queries] = args as Args;
	if (!elm) return [];
	if (Array.isArray(queries)) queries = queries.join(',');

	return uniqueNodeList<T>(elm.querySelectorAll<T>(queries));
}

/** The possible arguments for the findOneByQuery method */
export type OneArgs = [elm: Args[0], query: string];

/**
 * Find the first element matching a given CSS selector from a given element
 *
 * @summary Find the first matching element by CSS selector from a given element.
 *
 * @param elm - The DOM element to start the search from
 * @param query - CSS selector to find the element by
 * @typeParam T - The inferred HTMLElement type of the found element
 * @returns The found DOM element, or `null` if none matched
 *
 * @example
 *
 * ```ts
 * findOneByQuery(MyElm, 'span.my-class') // --> First "span.my-class" element that is a descendant of MyElm
 * ```
 */
function findOneByQuery<T extends HTMLElement>(elm: OneArgs[0], query: string): T | null;

/**
 * Find the first element matching a given CSS selector
 *
 * @summary Find the first matching element by CSS selector.
 *
 * @param query - CSS selector to find the element by
 * @typeParam T - The inferred HTMLElement type of the found element
 * @returns The found DOM element, or `null` if none matched
 *
 * @example
 *
 * ```ts
 * findOneByQuery('span.my-class') // --> First "span.my-class" element that is a descendant of document
 * ```
 */
function findOneByQuery<T extends HTMLElement>(query: string): T | null;

function findOneByQuery<T extends HTMLElement>(...args: OneArgs | NotFirst<OneArgs>): T | null {
	if (isString(args[0])) return findOneByQuery(document, args[0]);

	const [elm, query] = args as OneArgs;

	return elm?.querySelector<T>(query) ?? null;
}

export { findByQuery, findOneByQuery };
export default findByQuery;
