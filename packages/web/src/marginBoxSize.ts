import { boxModel } from './boxModel.js';
import { isDocument } from './isDocument.js';
import { isWindow } from './isWindow.js';
import type { GeneralWindow, Size } from './types.js';
import { viewport } from './viewport.js';

/**
 * Find the size of a DOM element, document or window including margins and borders
 * (Getting the size of the viewport if `document` or `window` is given)
 *
 * @summary Find the margin-box size of an element, document, or window.
 *
 * @param element - The DOM element (or window) to find the size of
 * @returns Object describing width and height of the element
 *
 * @example
 *
 * ```ts
 * // <div style="width: 200px; height: 300px; margin: 15px; padding: 10px; border-width: 2px;" />
 * marginBoxSize(div) // --> { width: 254, height: 354 }
 *
 * marginBoxSize(window) // --> [size of the viewport]
 * marginBoxSize(document) // --> [size of the viewport]
 * ```
 */
export function marginBoxSize(element: Document | GeneralWindow | HTMLElement): Size {
	const elm = isDocument(element) || isWindow(element) ? viewport(element) : element;

	const { margin } = boxModel(elm);

	return {
		width: elm.offsetWidth + margin.left + margin.right,
		height: elm.offsetHeight + margin.top + margin.bottom,
	};
}

export default marginBoxSize;
