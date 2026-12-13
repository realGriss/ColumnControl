export function createElement<T = HTMLElement>(
	type: string,
	classes: string[] | string = [],
	text: null | string = null,
	children = []
): T {
	let el = document.createElement(type);

	addClass(el, classes);

	if (text) {
		el.innerHTML = text;
	}

	children.forEach((child) => {
		el.appendChild(child);
	});

	return el as T;
}

export function addClass(el: HTMLElement, classes: string | string[]) {
	if (! classes) {
		return;
	}

	if (!Array.isArray(classes)) {
		classes = [classes];
	}

	classes.forEach((className) => {
		if (el && className) {
			el.classList.add(className);
		}
	});
}

/**
 * Get the element that has focus, looking into open shadow roots (where
 * `document.activeElement` would give the shadow host).
 *
 * @returns The focused element
 */
export function activeElement() {
	let active = document.activeElement;

	while (active && active.shadowRoot && active.shadowRoot.activeElement) {
		active = active.shadowRoot.activeElement;
	}

	return active;
}

/**
 * Get the element an event originated from. For listeners outside of a shadow
 * root, `e.target` is retargeted to the shadow host.
 *
 * @param e Event
 * @returns The originating node
 */
export function eventTarget(e: Event): Node {
	let path = e.composedPath ? e.composedPath() : [];

	return (path.length ? path[0] : e.target) as Node;
}

/**
 * Select elements in the document and, if the given node is inside a shadow
 * root, also in that shadow root (which document selectors can't see into).
 *
 * @param node Node to get the shadow root from
 * @param selector CSS selector
 * @returns Matching elements
 */
export function querySelectorAllWithRoot<T extends Element = HTMLElement>(
	node: Node | null,
	selector: string
): T[] {
	let result = Array.from(document.querySelectorAll<T>(selector));
	let root = node && node.getRootNode ? node.getRootNode() : document;

	if (root !== document && (root as ShadowRoot).querySelectorAll) {
		result = result.concat(
			Array.from((root as ShadowRoot).querySelectorAll<T>(selector))
		);
	}

	return result;
}
