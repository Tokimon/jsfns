import { isString } from '@jsfns/core/isString.js';
import type { Maybe, NotFirst } from '@jsfns/core/types.js';
import { findByClass } from './findByClass.js';
import { findById } from './findById.js';
import { findByQuery, findOneByQuery } from './findByQuery.js';
import { findByTagName } from './findByTagName.js';

type Args = [elm: Maybe<Document | HTMLElement>, selector: string];

function findBySpecializedMethod<T extends HTMLElement>(elm: Args[0], query: string) {
	if (/[ >+*~[,:]/.test(query)) return;

	const rest = query.substring(1);
	const hasClass = rest.includes('.');
	const hasId = rest.includes('#');

	if (query[0] === '#') {
		if (!hasClass) return elm === document ? findById<T>(rest) : findOneByQuery<T>(elm, query);
	} else if (query[0] === '.') {
		if (!hasId) return findByClass<T>(elm, rest.replaceAll('.', ' '));
	} else if (!hasId && !hasClass) {
		return findByTagName<T>(elm, query);
	}
}

/**
 * Find elements by a given selector. The selector will be lightly analyzed to determine
 * the appropriate `findByXX` function. This should be faster than just running querySelector(All)
 * to find elements.
 *
 * @summary Find elements by selector, using the fastest matching DOM method.
 *
 * @param selector - The selector to use
 * @typeParam T - The inferred HTMLElement type of the found element(s)
 * @returns List of found DOM elements
 *
 * @example
 *
 * ```ts
 * find('#my-id') // Uses getElementById()
 * find('.my-class') // Uses getElementsByClassName()
 * find('div') // Uses getElementsByTagName()
 * find('#my-id.my-class') // Uses querySelectorAll()
 * find('#my-id > .my-class + p') // Uses querySelectorAll()
 * ```
 */
function find<T extends HTMLElement>(selector: Args[1]): T | T[] | null;

/**
 * Find elements by a given selector from a given element. The selector will be lightly analyzed to determine
 * the appropriate `findByXX` function. This should be faster than just running querySelector(All)
 * to find elements.
 *
 * @summary Find elements by selector from a given element, using the fastest matching DOM method.
 *
 * @param elm - The DOM element to start the search from
 * @param selector - The selector to use
 * @typeParam T - The inferred HTMLElement type of the found element(s)
 * @returns List of found DOM elements
 *
 * @example
 *
 * ```ts
 * find(myElm, '#my-id') // Uses myElm.querySelectorAll()
 * find(myElm, '.my-class') // Uses myElm.getElementsByClassName()
 * find(myElm, 'div') // Uses myElm.getElementsByTagName()
 * find(myElm, '#my-id.my-class') // Uses myElm.querySelectorAll()
 * find(myElm, '#my-id > .my-class + p') // Uses myElm.querySelectorAll()
 * ```
 */
function find<T extends HTMLElement>(elm: Args[0], selector: Args[1]): T | T[] | null;

function find<T extends HTMLElement>(...args: Args | NotFirst<Args>): T | T[] | null {
	if (isString(args[0])) return find(document, args[0]);

	const [elm, query] = args as Args;

	const found = findBySpecializedMethod<T>(elm, query);
	return found === undefined ? findByQuery(elm, query) : found;
}

export { find };
export default find;
