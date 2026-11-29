import { selectorToHTML } from './selectorToHTML.js';

/**
 * Parses a string to see if it is already HTML otherwise it assumes
 * it is a selector and parses it to HTML
 *
 * @summary Ensure a string is HTML, converting it from a selector if needed.
 *
 * @param htmlOrSelector - The string to parse
 *
 * @returns The HTML string
 *
 * @example
 *
 * ```ts
 * // String is already HTML so it is returned as is
 * ensureHTML('<div />');
 *
 * // String is a selector, to is is parsed before it is returned
 * ensureHTML('.my-div'); // --> <div class="my-div" />
 * ```
 */
export function ensureHTML(htmlOrSelector: string): string {
	return htmlOrSelector.includes('<') ? htmlOrSelector : selectorToHTML(htmlOrSelector);
}

export default ensureHTML;
