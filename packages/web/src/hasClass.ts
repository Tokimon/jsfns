/**
 * Do all (or any) of the listed class names exist in the DOM element's list of class names
 *
 * @summary Check whether an element has all or any of the given class names.
 *
 * @param elm - DOM element to test
 * @param classNames - Class names to test
 * @param any - Test if at least one class name exists
 * @returns All/any class names listed were found in the element's list of class names
 *
 * @example
 *
 * ```ts
 * hasClass(myElm, 'open') // --> true if myElm has the "open" class name
 * hasClass(myElm, ['open', 'shown']) // --> true if myElm has some or all given class names
 * hasClass(myElm, ['open', 'shown'], true) // --> true if myElm has all given class names
 * ```
 */
export function hasClass(
	elm: Element | null,
	classNames: string | string[],
	any?: boolean,
): boolean {
	if (!elm) return false;

	const checkFn = any ? 'some' : 'every';
	const cns = !Array.isArray(classNames) ? [classNames] : classNames;

	return cns[checkFn]((cn) => elm.classList.contains(cn));
}

export default hasClass;

/**
 * Do any of the listed class names exist in the DOM element's list of class names
 *
 * @summary Check whether an element has any of the given class names.
 *
 * @param elm - DOM element to test
 * @param classNames - Class names to test
 * @returns At least one of the class names listed were found in the element's list of class names
 *
 * @example
 *
 * ```ts
 * hasAnyClassName(myElm, 'open') // --> true if myElm has the "open" class name
 * hasAnyClassName(myElm, ['open', 'shown']) // --> true if myElm has at least one of the given class names
 * ```
 */
export function hasAnyClass(elm: Element, classNames: string | string[]): boolean {
	return hasClass(elm, classNames, true);
}

/**
 * Do all of the listed class names exist in the DOM element's list of class names
 *
 * @summary Check whether an element has all of the given class names.
 *
 * @param elm - DOM element to test
 * @param classNames - Class names to test
 * @returns All of the class names listed were found in the element's list of class names
 *
 * @example
 *
 * ```ts
 * hasAllClassNames(myElm, 'open') // --> true if myElm has the "open" class name
 * hasAllClassNames(myElm, ['open', 'shown']) // --> true if myElm has all given class names
 * ```
 */
export function hasAllClass(elm: Element, classNames: string | string[]): boolean {
	return hasClass(elm, classNames, false);
}
