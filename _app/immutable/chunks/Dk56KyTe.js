var e=[{name:`addClass`,functions:[{name:`addClass`,params:[`elm`,`classNames`],summary:`<p>Adds one or multiple class names to a DOM element</p>
`}]},{name:`append`,functions:[{name:`append`,params:[`elm`,`insertElm`],summary:`<p>Append DOM element or plain HTML to the end of a given DOM element</p>
`}]},{name:`attr`,functions:[{name:`attr`,params:[`elm`,`attrName`,`value`],summary:`<p>Get/set the value of an attribute on a given DOM element</p>
`}]},{name:`boxModel`,functions:[{name:`boxModel`,params:[`elm`],summary:`<p>Parses the box model numbers of an given Element (margin, padding and border widths)</p>
`}]},{name:`children`,functions:[{name:`children`,params:[`elm`],summary:`<p>Find the children of a given DOM element and return it as an Array</p>
`}]},{name:`classNameString`,functions:[{name:`classNameString`,params:[`args`],summary:`<p>Create a string of names that will be used as class names for a given element.</p>
`}]},{name:`contentBoxSize`,functions:[{name:`contentBoxSize`,params:[`element`],summary:`<p>Find the size of a DOM element, document or window excluding borders, margins and padding<br>(Getting the size of the viewport if <code>document</code> or <code>window</code> is given)</p>
`}]},{name:`contentSize`,functions:[{name:`contentSize`,params:[`element`],summary:`<p>Find the size of the content (scrollable area minus padding) of a DOM element, document or window<br>(Getting the size of the viewport if <code>document</code> or <code>window</code> is given)</p>
`}]},{name:`copyEvent`,functions:[{name:`copyEvent`,params:[`event`,`currentTarget`],summary:`<p>Copies a given event and optionally changes the <code>currentTarget</code></p>
`}]},{name:`createElement`,functions:[{name:`createElement`,params:[`selector`],summary:`<p>Creates an element from a given CSS selector (restricted to only one element)</p>
`}]},{name:`css`,functions:[{name:`css`,params:[`elm`],summary:`<p>Get the computed styling of a DOM element.</p>
`},{name:`css`,params:[`elm`,`property`],summary:`<p>Gets a given inline style property on a DOM element.<br>Return values that are pure numbers or pixel values will be converted to pure number first</p>
`},{name:`css`,params:[`elm`,`styles`],summary:`<p>Set multiple inline styling properties on a DOM element.</p>
`},{name:`css`,params:[`elm`,`property`,`value`],summary:`<p>Set a given inline style property on a DOM element.</p>
`}]},{name:`elementData`,functions:[{name:`elementData`,params:[`elm`,`key`,`data`],summary:`<p>Inspired by jQuery&#39;s data method that stores data in memory associated with a given element.</p>
`},{name:`resetCache`,params:[],summary:`<p>Resets ALL local data cache</p>
`}]},{name:`elmIndex`,functions:[{name:`elmIndex`,params:[`elm`],summary:`<p>Find the index of a DOM element amongst its siblings</p>
`}]},{name:`ensureHTML`,functions:[{name:`ensureHTML`,params:[`htmlOrSelector`],summary:`<p>Parses a string to see if it is already HTML otherwise it assumes<br>is a selector and parses it to HTML</p>
`}]},{name:`find`,functions:[{name:`find`,params:[`selector`],summary:`<p>Find elements by a given selector. The selector will be lightly analyzed to determine<br>the appropriate <code>findByXX</code> function. This should be faster than just running querySelector(All)<br>to find elements.</p>
`},{name:`find`,params:[`elm`,`selector`],summary:`<p>Find elements by a given selector from a given element. The selector will be lightly analyzed to determine<br>the appropriate <code>findByXX</code> function. This should be faster than just running querySelector(All)<br>to find elements.</p>
`}]},{name:`findByClass`,functions:[{name:`findByClass`,params:[`classNames`],summary:`<p>Finds DOM elements with a given class name.<br>Separate multiple selectors by comma. Separate multiple class names by space.</p>
`},{name:`findByClass`,params:[`elm`,`classNames`],summary:`<p>Finds DOM elements with a given class name from a given element.<br>Separate multiple selectors by comma. Separate multiple class names by space.</p>
`}]},{name:`findById`,functions:[{name:`findById`,params:[`id`],summary:`<p>Find a DOM element with the given ID</p>
`},{name:`findById`,params:[`ids`],summary:`<p>Find a DOM elements from a list of IDs</p>
`}]},{name:`findByName`,functions:[{name:`findByName`,params:[`names`],summary:`<p>Find DOM elements with the given name</p>
`}]},{name:`findByQuery`,functions:[{name:`findByQuery`,params:[`elm`,`queries`],summary:`<p>Find all elements matching a given CSS selector from a given element</p>
`},{name:`findByQuery`,params:[`queries`],summary:`<p>Find all elements matching a given CSS selector</p>
`},{name:`findOneByQuery`,params:[`elm`,`query`],summary:`<p>Find first elements matching a given CSS selector from a given element</p>
`},{name:`findOneByQuery`,params:[`query`],summary:`<p>Find first elements matching a given CSS selector</p>
`}]},{name:`findByTagName`,functions:[{name:`findByTagName`,params:[`tagNames`],summary:`<p>Find elements by given tag name</p>
`},{name:`findByTagName`,params:[`elm`,`tagNames`],summary:`<p>Find elements by given tag name</p>
`}]},{name:`getCurrentDocument`,functions:[{name:`getCurrentDocument`,params:[`node`],summary:`<p>Determines the relevant owner <code>document</code> object from a give node</p>
`}]},{name:`getCurrentWindow`,functions:[{name:`getCurrentWindow`,params:[`node`],summary:`<p>Determines the relevant owner <code>window</code> object from a give node</p>
`}]},{name:`hasClass`,functions:[{name:`hasClass`,params:[`elm`,`classNames`,`any`],summary:`<p>Does all (or any) of the listed class names exist in the DOM elements list of class names</p>
`},{name:`hasAllClass`,params:[`elm`,`classNames`],summary:`<p>Does all of the listed class names exist in the DOM elements list of class names</p>
`},{name:`hasAnyClass`,params:[`elm`,`classNames`],summary:`<p>Does any of the listed class names exist in the DOM elements list of class names</p>
`}]},{name:`hidden`,functions:[{name:`hidden`,params:[`elm`],summary:`<p>Test if a given DOM element is technically hidden</p>
`}]},{name:`inDOM`,functions:[{name:`inDOM`,params:[`elm`],summary:`<p>Is the given DOM node inserted into the DOM</p>
`}]},{name:`innerSize`,functions:[{name:`innerSize`,params:[`element`],summary:`<p>Find the size of a DOM element, document or window excluding borders, margins and scrollbars.<br>Getting the size of the viewport if <code>document</code> or <code>window</code> is given.</p>
`}]},{name:`innerXML`,functions:[{name:`innerXML`,params:[`elm`],summary:`<p>Gets the inner XML structure as a string from a XML/HTML element<br>(like innerHTML but also for XML elements - eg. in SVG)</p>
`}]},{name:`insertAfter`,functions:[{name:`insertAfter`,params:[`elm`,`insertElm`],summary:`<p>Inserts DOM element or plain HTML after a given DOM element<br>(not possible for detached elements or the <html> element)</p>
`}]},{name:`insertBefore`,functions:[{name:`insertBefore`,params:[`elm`,`insertElm`],summary:`<p>Inserts DOM element or plain HTML before a given DOM element<br>(not possible for detached elements or the <html> element)</p>
`}]},{name:`inView`,functions:[{name:`inView`,params:[`elm`,`threshold`],summary:`<p>Determines whether the element is in the area of the viewport or not.</p>
`}]},{name:`invisible`,functions:[{name:`invisible`,params:[`elm`],summary:`<p>Test if a given DOM element is invisible.</p>
`}]},{name:`isBlob`,functions:[{name:`isBlob`,params:[`obj`],summary:`<p>Is the given object a Blob object</p>
`}]},{name:`isDocument`,functions:[{name:`isDocument`,params:[`obj`],summary:`<p>Is the given object a DOM document node</p>
`}]},{name:`isDOMChildNode`,functions:[{name:`isDOMChildNode`,params:[`obj`],summary:`<p>Is the given object a DOM node child of a DOM element</p>
`}]},{name:`isDOMContainer`,functions:[{name:`isDOMContainer`,params:[`obj`],summary:`<p>Is the given object a DOM node that can contain child DOM nodes</p>
`}]},{name:`isDOMElement`,functions:[{name:`isDOMElement`,params:[`obj`],summary:`<p>Is the given object a DOM element node and optionally of a given type</p>
`}]},{name:`isDOMFragment`,functions:[{name:`isDOMFragment`,params:[`obj`],summary:`<p>Is the given object a Document Fragment</p>
`}]},{name:`isDOMNode`,functions:[{name:`isDOMNode`,params:[`obj`],summary:`<p>Is the given object a DOM Node</p>
`}]},{name:`isDOMRoot`,functions:[{name:`isDOMRoot`,params:[`obj`],summary:`<p>Is the given object root node of the DOM (eg <code>&lt;html&gt;</code> for HTML documents og <code>&lt;svg&gt;</code> for SVG documents)</p>
`}]},{name:`isEventTarget`,functions:[{name:`isEventTarget`,params:[`obj`],summary:`<p>Is the given object a viable event target (implements the <code>addEventListener</code><br>and <code>removeEventListener</code> functions — the methods <code>on</code> and <code>off</code> rely on)</p>
`}]},{name:`isHTMLChildElement`,functions:[{name:`isHTMLChildElement`,params:[`obj`],summary:`<p>Is the given object a HTML element child of a DOM element</p>
`}]},{name:`isHTMLElement`,functions:[{name:`isHTMLElement`,params:[`obj`],summary:`<p>Is the given object a HTMLElement node</p>
`}]},{name:`isWindow`,functions:[{name:`isWindow`,params:[`obj`],summary:`<p>Is the given object a Window object (eg. window or IFrame.contentWindow)</p>
`}]},{name:`marginBoxSize`,functions:[{name:`marginBoxSize`,params:[`element`],summary:`<p>Find the size of a DOM element, document or window including margins and borders<br>(Getting the size of the viewport if <code>document</code> or <code>window</code> is given)</p>
`}]},{name:`nextSiblings`,functions:[{name:`nextSiblings`,params:[`elm`],summary:`<p>Get all sibling elements after a given DOM element in the structure</p>
`}]},{name:`off`,functions:[{name:`off`,params:[`elm`,`eventNames`,`handler`,`options`],summary:`<p>Remove an event handler for one or more event names from a given DOM element.</p>
`},{name:`off`,params:[`eventNames`,`handler`,`options`],summary:`<p>Remove an event handler for one or more event names from <code>document</code></p>
`}]},{name:`on`,functions:[{name:`on`,params:[`elm`,`eventNames`,`handler`,`options`],summary:`<p>Bind an event handler for one or more event names on a given DOM element.</p>
`},{name:`on`,params:[`eventNames`,`handler`,`options`],summary:`<p>Bind an event handler for one or more event names on <code>document</code>.</p>
`}]},{name:`onDomReady`,functions:[{name:`onDomReady`,params:[`handler`],summary:`<p>Execute a given function once the document has finished loading</p>
`},{name:`isDocComplete`,params:[],summary:`<p>Is the document ready state indicating that the document is ready to be manipulated</p>
`}]},{name:`outerSize`,functions:[{name:`outerSize`,params:[`element`],summary:`<p>Find the size of a DOM element, document or window including borders.<br>(Getting the size of the viewport if <code>document</code> is given)</p>
`}]},{name:`parseSelector`,functions:[{name:`parseSelector`,params:[`selector`],summary:`<p>Parses CSS a selector string into a structured object</p>
`}]},{name:`position`,functions:[{name:`position`,params:[`elm`],summary:`<p>Get the current absolute position of a DOM element and optionally also the relative position (position relative to offset parent)</p>
`}]},{name:`prepend`,functions:[{name:`prepend`,params:[`elm`,`insertElm`],summary:`<p>Append DOM element or plain HTML to the beginning of a given DOM element</p>
`}]},{name:`previousSiblings`,functions:[{name:`previousSiblings`,params:[`elm`],summary:`<p>Get all sibling elements before a given DOM element in the structure</p>
`}]},{name:`removeClass`,functions:[{name:`removeClass`,params:[`elm`,`classNames`],summary:`<p>Remove one or multiple class names from a DOM element</p>
`}]},{name:`replaceClass`,functions:[{name:`replaceClass`,params:[`elm`,`classNames`,`replacements`],summary:`<p>Replaces css class with another on a DOM element.</p>
`}]},{name:`replaceNode`,functions:[{name:`replaceNode`,params:[`elm`,`replacement`],summary:`<p>Replace a given DOM element with another DOM element or plain HTML string</p>
`}]},{name:`scrollInfo`,functions:[{name:`scrollInfo`,params:[`elm`],summary:`<p>Gather the current scroll position information of a DOM element or the window</p>
`}]},{name:`scrollParent`,functions:[{name:`scrollParent`,params:[`elm`],summary:`<p>Get the parent element that has scrolling</p>
`}]},{name:`selectorToHTML`,functions:[{name:`selectorToHTML`,params:[`selector`],summary:`<p>Converts a given CSS selector into HTML<br>(No this is not an Emmet substitute, so it is limited to only one element)</p>
`}]},{name:`siblings`,functions:[{name:`siblings`,params:[`elm`],summary:`<p>Get all sibling elements of a given DOM element</p>
`}]},{name:`toDOM`,functions:[{name:`toDOM`,params:[`html`],summary:`<p>Convert HTML into DOM node(s)</p>
`}]},{name:`toggleClass`,functions:[{name:`toggleClass`,params:[`elm`,`classNames`,`force`],summary:`<p>Toggles (add/remove) one or multiple class names on a DOM element</p>
`}]},{name:`trigger`,functions:[{name:`trigger`,params:[`elm`,`eventNames`,`data`],summary:`<p>Trigger one or more events on a given DOM element.</p>
`},{name:`trigger`,params:[`eventNames`,`data`],summary:`<p>Trigger one or more events on Document.</p>
`}]},{name:`uniqueNodeList`,functions:[{name:`uniqueNodeList`,params:[`args`],summary:`<p>Make a unique list of Elements from on or multiple Element collections<br>(usually as a result of some element selection method)</p>
`}]},{name:`vendorPrefixed`,functions:[{name:`vendorPrefixed`,params:[`str`],summary:`<p>Add vendor prefixes to a string</p>
`}]},{name:`viewport`,functions:[{name:`viewport`,params:[`elm`],summary:`<p>Get the current viewport element (scrolling element) of the current document, from a given element</p>
`}]},{name:`visible`,functions:[{name:`visible`,params:[`elm`],summary:`<p>Test if a given DOM element is visible.</p>
`}]},{name:`wrap`,functions:[{name:`wrap`,params:[`elm`,`wrapping`],summary:`<p>Wrap a given element in the given HTML, selector or element</p>
`}]}],t={modules:e};export{t as default,e as modules};