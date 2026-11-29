import { voidTags } from './isVoidElement.js';
import { parseSelector } from './parseSelector.js';

/**
 * Converts a given CSS selector into HTML
 * (No, this is not an Emmet substitute, so it is limited to only one element)
 *
 * @summary Convert a CSS selector into an HTML string.
 *
 * @param selector - The CSS selector to convert
 * @returns The parsed HTML
 *
 * @example
 *
 * ```ts
 * selectorToHTML('#id.class-name'); // --> '<div id="id" class="class-name" />'
 * ```
 */
export function selectorToHTML(selector: string): string {
	const { tagName, attributes, attributeList } = parseSelector(selector);

	const atts = attributeList
		.map((att) => ` ${att}${attributes[att] ? `="${attributes[att]}"` : ''}`)
		.join('');

	const end = voidTags.includes(tagName) ? ' /' : `></${tagName}`;

	return `<${tagName}${atts}${end}>`;
}

export default selectorToHTML;
