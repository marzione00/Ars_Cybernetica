// The little of a document that the drawings need, so that the pages of the chapters are written once, by Node.js, with
// their figures already in place. There is no parsing here: a node is a name, its attributes and its children.
const VOID = new Set(['br', 'hr', 'img', 'input', 'link', 'meta', 'col']);
const escape = text =>
  String(text).replace(/[&<>"]/g, one => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[one]);

class Node {
  constructor(name) {
    this.name = name;
    this.attributes = new Map();
    this.childNodes = [];
    this.style = {};
    this.dataset = {};
  }
  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }
  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }
  removeAttribute(name) {
    this.attributes.delete(name);
  }
  addEventListener() {}
  append(...list) {
    this.childNodes.push(...list);
  }
  replaceChildren(...list) {
    this.childNodes = list;
  }
  set textContent(text) {
    this.childNodes = [text];
  }
  /** Only by the name of the element, which is all that the scenes ask. */
  querySelector(name) {
    for (const child of this.childNodes) {
      if (!(child instanceof Node)) continue;
      const found = child.name === name ? child : child.querySelector(name);
      if (found) return found;
    }
    return null;
  }
  toString() {
    const { opacity, visibility, display } = this.style;
    const more = [
      // The policy of the pages refuses the attribute «style»: the drawings use the attributes of SVG.
      ...(opacity !== undefined && Number(opacity) !== 1
        ? [['opacity', Math.round(opacity * 1000) / 1000]]
        : []),
      ...(visibility ? [['visibility', visibility]] : []),
      ...(display ? [['display', display]] : []),
      ...Object.entries(this.dataset).map(([key, value]) => [
        'data-' + key.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase()),
        value,
      ]),
    ];
    const attributes = [...this.attributes, ...more]
      .map(([key, value]) => ` ${key}="${escape(value)}"`)
      .join('');
    if (VOID.has(this.name)) return `<${this.name}${attributes}>`;
    return `<${this.name}${attributes}>${this.childNodes.map(inside).join('')}</${this.name}>`;
  }
}
const inside = child => (child instanceof Node || child instanceof Raw ? child.toString() : escape(child));
/** Markup that is already written. */
export class Raw {
  constructor(text) {
    this.text = text;
  }
  toString() {
    return this.text;
  }
}
/** Prepares the document of a language: it must come before every module of the site. */
export function prepare(lang) {
  globalThis.document = {
    documentElement: { lang, dataset: {} },
    createElement: name => new Node(name),
    createElementNS: (_, name) => new Node(name),
  };
  globalThis.matchMedia = () => ({ matches: true });
}
