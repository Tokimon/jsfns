var e=[{name:`addClass`,functions:[{name:`addClass`,params:[`elm`,`classNames`],summary:`<p>Add one or more class names to a DOM element.</p>
`}]},{name:`append`,functions:[{name:`append`,params:[`insertElm`],summary:`<p>Append a DOM node to <code>document.body</code></p>
`},{name:`append`,params:[`insertElm`],summary:`<p>Append an element created from a CSS selector to <code>document.body</code></p>
`},{name:`append`,params:[`root`,`insertElm`],summary:`<p>Append a DOM node to a given DOM element</p>
`},{name:`append`,params:[`root`,`insertElm`],summary:`<p>Append an element created from a CSS selector to a given DOM element</p>
`}]},{name:`attr`,functions:[{name:`attr`,params:[`elm`,`attrName`,`value`],summary:`<p>Get or set an attribute on a DOM element.</p>
`}]},{name:`boxModel`,functions:[{name:`boxModel`,params:[`elm`],summary:`<p>Parse the margin, padding, and border sizes of an element.</p>
`}]},{name:`children`,functions:[{name:`children`,params:[`elm`],summary:`<p>Get the children of a DOM element as an array.</p>
`}]},{name:`classNameString`,functions:[{name:`classNameString`,params:[`args`],summary:`<p>Build a class name string from various inputs.</p>
`}]},{name:`contentBoxSize`,functions:[{name:`contentBoxSize`,params:[`element`],summary:`<p>Get an element&#39;s content-box size, excluding borders, margins, and padding.</p>
`}]},{name:`contentSize`,functions:[{name:`contentSize`,params:[`element`],summary:`<p>Get an element&#39;s scrollable content size, excluding padding.</p>
`}]},{name:`copyEvent`,functions:[{name:`copyEvent`,params:[`event`,`currentTarget`],summary:`<p>Copy an event and optionally override its currentTarget.</p>
`}]},{name:`createElement`,functions:[{name:`createElement`,params:[`selector`],summary:`<p>Create a DOM element from a CSS selector.</p>
`}]},{name:`css`,functions:[{name:`css`,params:[`elm`],summary:`<p>Get all computed styles of an element.</p>
`},{name:`css`,params:[`elm`,`property`],summary:`<p>Get a single computed style property value of an element.</p>
`},{name:`css`,params:[`elm`,`styles`],summary:`<p>Set multiple inline style properties on an element.</p>
`},{name:`css`,params:[`elm`,`property`,`value`],summary:`<p>Set a single inline style property on an element.</p>
`}]},{name:`elementData`,functions:[{name:`elementData`,params:[`elm`,`key`,`data`],summary:`<p>Get, set, or remove data associated with an element.</p>
`},{name:`resetCache`,params:[],summary:`<p>Clear the entire element data cache.</p>
`}]},{name:`ensureHTML`,functions:[{name:`ensureHTML`,params:[`htmlOrSelector`],summary:`<p>Ensure a string is HTML, converting it from a selector if needed.</p>
`}]},{name:`find`,functions:[{name:`find`,params:[`selector`],summary:`<p>Find elements by selector, using the fastest matching DOM method.</p>
`},{name:`find`,params:[`elm`,`selector`],summary:`<p>Find elements by selector from a given element, using the fastest matching DOM method.</p>
`}]},{name:`findByClass`,functions:[{name:`findByClass`,params:[`classNames`],summary:`<p>Find elements by class name.</p>
`},{name:`findByClass`,params:[`elm`,`classNames`],summary:`<p>Find elements by class name from a given element.</p>
`}]},{name:`findById`,functions:[{name:`findById`,params:[`id`],summary:`<p>Find an element by its ID.</p>
`},{name:`findById`,params:[`ids`],summary:`<p>Find elements from a list of IDs.</p>
`}]},{name:`findByName`,functions:[{name:`findByName`,params:[`names`],summary:`<p>Find elements by their name attribute.</p>
`}]},{name:`findByQuery`,functions:[{name:`findByQuery`,params:[`elm`,`queries`],summary:`<p>Find elements by CSS selector from a given element.</p>
`},{name:`findByQuery`,params:[`queries`],summary:`<p>Find elements by CSS selector.</p>
`},{name:`findOneByQuery`,params:[`elm`,`query`],summary:`<p>Find the first matching element by CSS selector from a given element.</p>
`},{name:`findOneByQuery`,params:[`query`],summary:`<p>Find the first matching element by CSS selector.</p>
`}]},{name:`findByTagName`,functions:[{name:`findByTagName`,params:[`tagNames`],summary:`<p>Find elements by tag name.</p>
`},{name:`findByTagName`,params:[`elm`,`tagNames`],summary:`<p>Find elements by tag name from a given element.</p>
`}]},{name:`getCurrentDocument`,functions:[{name:`getCurrentDocument`,params:[`node`],summary:`<p>Get the owner document of a node, document, or window.</p>
`}]},{name:`getCurrentWindow`,functions:[{name:`getCurrentWindow`,params:[`node`],summary:`<p>Get the owner window of a node, document, or window.</p>
`}]},{name:`hasClass`,functions:[{name:`hasClass`,params:[`elm`,`classNames`,`any`],summary:`<p>Check whether an element has all or any of the given class names.</p>
`},{name:`hasAllClass`,params:[`elm`,`classNames`],summary:`<p>Check whether an element has all of the given class names.</p>
`},{name:`hasAnyClass`,params:[`elm`,`classNames`],summary:`<p>Check whether an element has any of the given class names.</p>
`}]},{name:`hidden`,functions:[{name:`hidden`,params:[`elm`],summary:`<p>Check whether an element is effectively hidden.</p>
`}]},{name:`inDOM`,functions:[{name:`inDOM`,params:[`elm`],summary:`<p>Check whether a node is attached to the DOM.</p>
`}]},{name:`innerSize`,functions:[{name:`innerSize`,params:[`element`],summary:`<p>Get the inner width and height of an element, document, or window.</p>
`}]},{name:`innerXML`,functions:[{name:`innerXML`,params:[`elm`],summary:`<p>Get the inner XML/HTML structure of an element as a string.</p>
`}]},{name:`insertAfter`,functions:[{name:`insertAfter`,params:[`elm`,`insertElm`],summary:`<p>Insert a DOM element after a given DOM element</p>
`},{name:`insertAfter`,params:[`elm`,`insertElm`],summary:`<p>Create an element from a CSS selector and insert it after a given DOM element,</p>
`}]},{name:`insertBefore`,functions:[{name:`insertBefore`,params:[`elm`,`insertElm`],summary:`<p>Insert a DOM element before a given DOM element</p>
`},{name:`insertBefore`,params:[`elm`,`insertElm`],summary:`<p>Create an element from a CSS selector and insert it before a given DOM element,</p>
`}]},{name:`inView`,functions:[{name:`inView`,params:[`elm`,`threshold`],summary:`<p>Check whether an element is within the viewport.</p>
`}]},{name:`invisible`,functions:[{name:`invisible`,params:[`elm`],summary:`<p>Check whether an element is invisible.</p>
`}]},{name:`isBlob`,functions:[{name:`isBlob`,params:[`obj`],summary:`<p>Check whether a value is a Blob object.</p>
`}]},{name:`isDocument`,functions:[{name:`isDocument`,params:[`obj`],summary:`<p>Check whether a value is a DOM document node.</p>
`}]},{name:`isDOMChildNode`,functions:[{name:`isDOMChildNode`,params:[`obj`],summary:`<p>Check whether a value is a DOM node with a parent element.</p>
`}]},{name:`isDOMContainer`,functions:[{name:`isDOMContainer`,params:[`obj`],summary:`<p>Check whether a value is a DOM node that can contain children.</p>
`}]},{name:`isDOMElement`,functions:[{name:`isDOMElement`,params:[`obj`],summary:`<p>Check whether a value is a DOM element.</p>
`}]},{name:`isDOMFragment`,functions:[{name:`isDOMFragment`,params:[`obj`],summary:`<p>Check whether a value is a Document Fragment.</p>
`}]},{name:`isDOMNode`,functions:[{name:`isDOMNode`,params:[`obj`],summary:`<p>Check whether a value is a DOM node.</p>
`}]},{name:`isDOMRoot`,functions:[{name:`isDOMRoot`,params:[`obj`],summary:`<p>Check whether a value is the root node of the DOM.</p>
`}]},{name:`isEditableElement`,functions:[{name:`isEditableElement`,params:[`obj`],summary:`<p>Is the given object an element with editable content</p>
`}]},{name:`isEventTarget`,functions:[{name:`isEventTarget`,params:[`obj`],summary:`<p>Check whether a value is a viable event target.</p>
`}]},{name:`isHTMLChildElement`,functions:[{name:`isHTMLChildElement`,params:[`obj`],summary:`<p>Check whether a value is an HTML element with a parent.</p>
`}]},{name:`isHTMLElement`,functions:[{name:`isHTMLElement`,params:[`obj`],summary:`<p>Check whether a value is an HTMLElement.</p>
`}]},{name:`isVoidElement`,functions:[{name:`isVoidElement`,params:[`obj`],summary:`<p>Is the given object a void element</p>
`}]},{name:`isWindow`,functions:[{name:`isWindow`,params:[`obj`],summary:`<p>Check whether a value is a Window object.</p>
`}]},{name:`marginBoxSize`,functions:[{name:`marginBoxSize`,params:[`element`],summary:`<p>Find the margin-box size of an element, document, or window.</p>
`}]},{name:`nextSiblings`,functions:[{name:`nextSiblings`,params:[`elm`],summary:`<p>Get all sibling elements after a given element.</p>
`}]},{name:`nodeIndex`,functions:[{name:`nodeIndex`,params:[`elm`],summary:`<p>Find the index of a DOM element</p>
`}]},{name:`off`,functions:[{name:`off`,params:[`elm`,`eventNames`,`handler`,`options`],summary:`<p>Remove an event handler from a given element.</p>
`},{name:`off`,params:[`eventNames`,`handler`,`options`],summary:`<p>Remove an event handler from <code>document</code>.</p>
`}]},{name:`on`,functions:[{name:`on`,params:[`elm`,`eventNames`,`handler`,`options`],summary:`<p>Bind an event handler to a given element.</p>
`},{name:`on`,params:[`eventNames`,`handler`,`options`],summary:`<p>Bind an event handler to <code>document</code>.</p>
`}]},{name:`onDomReady`,functions:[{name:`onDomReady`,params:[`handler`],summary:`<p>Run a function once the document has finished loading.</p>
`},{name:`isDocComplete`,params:[],summary:`<p>Check whether the document is ready to be manipulated.</p>
`}]},{name:`outerSize`,functions:[{name:`outerSize`,params:[`element`],summary:`<p>Find the outer size of an element, document, or window.</p>
`}]},{name:`parseSelector`,functions:[{name:`parseSelector`,params:[`selector`],summary:`<p>Parse a CSS selector into its tag, attributes and classes.</p>
`}]},{name:`position`,functions:[{name:`positionAbsolute`,params:[`elm`],summary:`<p>Get an element&#39;s absolute position.</p>
`},{name:`positionRelative`,params:[`elm`],summary:`<p>Get an element&#39;s relative position.</p>
`},{name:`positionRelativeTo`,params:[`elm`,`target`],summary:`<p>Get an element&#39;s position relative to another element.</p>
`}]},{name:`prepend`,functions:[{name:`prepend`,params:[`insertElm`],summary:`<p>Prepend a DOM node to <code>document.body</code>,</p>
`},{name:`prepend`,params:[`insertElm`],summary:`<p>Prepend an element created from a CSS selector to <code>document.body</code></p>
`},{name:`prepend`,params:[`root`,`insertElm`],summary:`<p>Prepend a DOM node to a given DOM element</p>
`},{name:`prepend`,params:[`root`,`insertElm`],summary:`<p>Prepend an element created from a CSS selector to a given DOM element</p>
`}]},{name:`previousSiblings`,functions:[{name:`previousSiblings`,params:[`elm`],summary:`<p>Get all preceding sibling elements of an element.</p>
`}]},{name:`removeClass`,functions:[{name:`removeClass`,params:[`elm`,`classNames`],summary:`<p>Remove one or more class names from an element.</p>
`}]},{name:`replaceClass`,functions:[{name:`replaceClass`,params:[`elm`,`classNames`,`replacements`],summary:`<p>Replace one or more class names with others on an element.</p>
`}]},{name:`replaceNode`,functions:[{name:`replaceNode`,params:[`elm`,`replacement`],summary:`<p>Replace an element with another element or HTML string.</p>
`}]},{name:`scrollInfo`,functions:[{name:`scrollInfo`,params:[`elm`],summary:`<p>Get the current scroll position info of an element or window.</p>
`}]},{name:`scrollParent`,functions:[{name:`scrollParent`,params:[`elm`],summary:`<p>Find the closest scrollable ancestor of an element.</p>
`}]},{name:`selectorToHTML`,functions:[{name:`selectorToHTML`,params:[`selector`],summary:`<p>Convert a CSS selector into an HTML string.</p>
`}]},{name:`siblings`,functions:[{name:`siblings`,params:[`elm`],summary:`<p>Get all sibling elements of an element.</p>
`}]},{name:`toDOM`,functions:[{name:`toDOM`,params:[`html`],summary:`<p>Convert an HTML string into DOM nodes.</p>
`}]},{name:`toggleClass`,functions:[{name:`toggleClass`,params:[`elm`,`classNames`,`force`],summary:`<p>Toggle one or more class names on an element.</p>
`}]},{name:`trigger`,functions:[{name:`trigger`,params:[`elm`,`eventNames`,`data`],summary:`<p>Trigger one or more events on an element.</p>
`},{name:`trigger`,params:[`eventNames`,`data`],summary:`<p>Trigger one or more events on the document.</p>
`}]},{name:`uniqueNodeList`,functions:[{name:`uniqueNodeList`,params:[`args`],summary:`<p>Merge element collections into a unique list.</p>
`}]},{name:`vendorPrefixed`,functions:[{name:`vendorPrefixed`,params:[`str`],summary:`<p>Generate all vendor-prefixed variants of a property name.</p>
`}]},{name:`viewport`,functions:[{name:`viewport`,params:[`elm`],summary:`<p>Get the current viewport (scrolling) element.</p>
`}]},{name:`visible`,functions:[{name:`visible`,params:[`elm`],summary:`<p>Test whether an element is visible.</p>
`}]},{name:`wrap`,functions:[{name:`wrap`,params:[`elm`,`wrapping`],summary:`<p>Wrap an element with another element</p>
`},{name:`wrap`,params:[`elm`,`wrapping`],summary:`<p>Wrap a given element with an element created from a CSS selector</p>
`}]}],t={modules:e};export{t as default,e as modules};