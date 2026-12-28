// Formulas: from the notation of LaTeX, for the part used in the chapters, to MathML. The text is escaped before it becomes
// markup. From Ars Programmandi, with the matrices added.
export const escapeHTML = text =>
  String(text).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

const SYMBOLS = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  theta: 'θ',
  lambda: 'λ',
  mu: 'μ',
  sigma: 'σ',
  rho: 'ρ',
  pi: 'π',
  phi: 'φ',
  omega: 'ω',
  Delta: 'Δ',
  Sigma: 'Σ',
  sum: '∑',
  prod: '∏',
  bigotimes: '⨂',
  int: '∫',
  infty: '∞',
  times: '×',
  cdot: '·',
  pm: '±',
  leq: '≤',
  geq: '≥',
  neq: '≠',
  approx: '≈',
  bar: '¯',
  zeta: 'ζ',
  eta: 'η',
  iota: 'ι',
  kappa: 'κ',
  nu: 'ν',
  xi: 'ξ',
  tau: 'τ',
  upsilon: 'υ',
  chi: 'χ',
  psi: 'ψ',
  varepsilon: 'ε',
  vartheta: 'ϑ',
  varphi: 'ϕ',
  Gamma: 'Γ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',
  le: '≤',
  ge: '≥',
  ne: '≠',
  sim: '∼',
  equiv: '≡',
  propto: '∝',
  ll: '≪',
  gg: '≫',
  to: '→',
  rightarrow: '→',
  leftarrow: '←',
  Rightarrow: '⇒',
  Leftrightarrow: '⇔',
  mapsto: '↦',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  subseteq: '⊆',
  cup: '∪',
  cap: '∩',
  emptyset: '∅',
  forall: '∀',
  exists: '∃',
  mid: '∣',
  perp: '⊥',
  partial: '∂',
  nabla: '∇',
  mp: '∓',
  div: '÷',
  ast: '∗',
  circ: '∘',
  ldots: '…',
  dots: '…',
  cdots: '⋯',
  ell: 'ℓ',
  hbar: 'ℏ',
  prime: '′',
  lfloor: '⌊',
  rfloor: '⌋',
  lceil: '⌈',
  rceil: '⌉',
  langle: '⟨',
  rangle: '⟩',
  neg: '¬',
  wedge: '∧',
  vee: '∨',
  otimes: '⊗',
  oplus: '⊕',
  dagger: '†',
  iff: '⟺',
  Vert: '‖',
  vert: '|',
};
const LETTER = /^[\p{L}∞∅…⋯]$/u;
const BAR = '<mo stretchy="false" lspace="0" rspace="0">|</mo>';
const FENCES = new Set('langle rangle lfloor rfloor lceil rceil'.split(' '));
const RIGHT = /^\\right(?![A-Za-z])/;
/** The bold letter of the mathematical alphabet, for a vector. */
const bold = letter => String.fromCodePoint(0x1d41a + letter.charCodeAt(0) - 97);
const LIMITS = /^<mo[^>]*>(?:[∑∏⨂]|lim|max|min)</;
const ACCENTS = {
  bar: '¯',
  overline: '¯',
  hat: '^',
  widehat: '^',
  tilde: '~',
  vec: '→',
};
const PLAIN = 'mathcal mathbb mathit boldsymbol mathsf'.split(' '); // kinds of letter that are not distinguished
const DEEP = 14; // groups one inside the other
const LONG = 3000; // parts of a formula

/** What a command writes; those that take a group read it from the formula. */
const COMMANDS = {
  quad: () => '<mtext>\u2003</mtext>',
  qquad: () => '<mtext>\u2003\u2003</mtext>',
  bmod: () => '<mo lspace="0.35em" rspace="0.35em">mod</mo>',
  pmod: next => `<mrow><mtext>\u2003(mod </mtext>${next()}<mo stretchy="false">)</mo></mrow>`,
  mathbf: next => next().replace(/<mi>([a-z])<\/mi>/g, (_, letter) => `<mi>${bold(letter)}</mi>`),
  frac: next => `<mfrac>${next()}${next()}</mfrac>`,
  binom: next => `<mrow><mo>(</mo><mfrac linethickness="0">${next()}${next()}</mfrac><mo>)</mo></mrow>`,
  sqrt: next => `<msqrt>${next()}</msqrt>`,
  displaystyle: () => '<mspace width="0"/>',
  textstyle: () => '<mspace width="0"/>',
};
for (const [name, accent] of Object.entries(ACCENTS))
  COMMANDS[name] = next => `<mover>${next()}<mo>${accent}</mo></mover>`;
for (const name of PLAIN) COMMANDS[name] = next => next();
for (const name of 'log ln exp sin cos tan max min lim det Pr arg sup inf'.split(' '))
  COMMANDS[name] = () => `<mo lspace="0" rspace="0.16em">${name}</mo>`;

/** The indices of a part, above and below, or beside it. */
function withIndices(part, sub, sup) {
  if (sub && LIMITS.test(part))
    return sup ? `<munderover>${part}${sub}${sup}</munderover>` : `<munder>${part}${sub}</munder>`;
  if (sub && sup) return `<msubsup>${part}${sub}${sup}</msubsup>`;
  if (sub) return `<msub>${part}${sub}</msub>`;
  return sup ? `<msup>${part}${sup}</msup>` : part;
}
/** Reads a formula from its beginning. What is malformed or without measure throws, and is shown as it is written. */
class Formula {
  constructor(tex) {
    this.tex = tex;
    this.at = 0;
    this.parts = 0;
  }
  get rest() {
    return this.tex.slice(this.at);
  }
  measure(depth) {
    if (depth > DEEP || ++this.parts > LONG) throw Error('formula too complex');
  }
  /** What stands between braces, or a single part. */
  group(depth) {
    this.measure(depth);
    if (this.tex[this.at] !== '{') return this.part(depth + 1);
    this.at++;
    const inside = this.sequence('}', depth + 1);
    if (this.tex[this.at] !== '}') throw Error('open group');
    this.at++;
    return `<mrow>${inside}</mrow>`;
  }
  part(depth) {
    this.measure(depth);
    const sign = this.tex[this.at];
    if (sign === undefined) throw Error('open formula');
    if (sign === '{') return this.group(depth + 1);
    this.at++;
    if (sign === '\\') return this.command(depth);
    if (/\d/.test(sign)) return this.number(sign);
    if (/[A-Za-z]/.test(sign)) return `<mi>${sign}</mi>`;
    if (/\s/.test(sign)) return '';
    if (sign === '-' || sign === '+') return this.sum(sign);
    if (sign === '/') return '<mo lspace="0" rspace="0">/</mo>';
    if (sign === '|') return BAR;
    if ('()[]'.includes(sign)) return `<mo stretchy="false">${sign}</mo>`;
    return `<mo>${escapeHTML(sign)}</mo>`;
  }
  /** The decimal comma is written {,} as in LaTeX; 10,000 and 10.000 are one number. */
  number(first) {
    const [more] = /^\d*(?:(?:\.|\{,\})\d+|,\d{3}(?!\d))*/.exec(this.rest);
    this.at += more.length;
    return `<mn>${first}${more.replaceAll('{,}', ',')}</mn>`;
  }
  /** A minus or a plus is a sign when nothing precedes it, an operation otherwise. */
  sum(sign) {
    const before = this.tex
      .slice(0, this.at - 1)
      .trimEnd()
      .at(-1);
    const alone = !before || '([{=,<>+-&'.includes(before);
    return `<mo${alone ? ' form="prefix" lspace="0" rspace="0"' : ''}>${sign === '-' ? '−' : '+'}</mo>`;
  }
  command(depth) {
    const [name] = /^[A-Za-z]*/.exec(this.rest);
    if (!name) {
      const sign = this.tex[this.at++] ?? '';
      return ' ,;:!'.includes(sign) ? '<mspace width="0.2em"/>' : `<mo>${escapeHTML(sign)}</mo>`;
    }
    this.at += name.length;
    if (name === 'text' || name === 'mathrm') return this.words(name);
    if (name === 'pmatrix') return this.matrix();
    if (name === 'left') return this.tall(depth);
    if (Object.hasOwn(COMMANDS, name)) return COMMANDS[name](() => this.group(depth + 1));
    if (Object.hasOwn(SYMBOLS, name)) return symbol(name);
    return unknown(name);
  }
  words(name) {
    const label = /^\s*\{([^{}]*)\}/.exec(this.rest);
    if (!label) return unknown(name);
    this.at += label[0].length;
    // MathML drops the spaces at the two ends.
    return `<mtext>${escapeHTML(label[1].replace(/^ | $/g, '\u00a0'))}</mtext>`;
  }
  /** Between \left and \right the brackets are as tall as what they enclose. */
  tall(depth) {
    const bracket = () => this.part(depth + 1).replace(' stretchy="false"', '');
    const open = bracket();
    const inside = this.sequence(RIGHT, depth + 1);
    if (!RIGHT.test(this.rest)) throw Error('open bracket');
    this.at += '\\right'.length;
    return `<mrow>${open}${inside}${bracket()}</mrow>`;
  }
  /** \pmatrix{a & b \\ c & d}: the cells are separate formulas. */
  matrix() {
    const from = this.at + 1;
    let level = 0;
    do {
      if (this.tex[this.at] === '{') level++;
      if (this.tex[this.at] === '}') level--;
      if (++this.at > this.tex.length) throw Error('open matrix');
    } while (level);
    const cell = text => `<mtd>${mathMarkup(text.trim()).replace(/^<math[^>]*>|<\/math>$/g, '')}</mtd>`;
    const rows = this.tex.slice(from, this.at - 1).split('\\\\');
    const inside = rows.map(row => `<mtr>${row.split('&').map(cell).join('')}</mtr>`).join('');
    return `<mrow><mo>(</mo><mtable>${inside}</mtable><mo>)</mo></mrow>`;
  }
  sequence(stop, depth) {
    let out = '';
    const ends = () => (stop === RIGHT ? RIGHT.test(this.rest) : this.tex[this.at] === stop);
    while (this.at < this.tex.length && !ends()) {
      const part = this.part(depth);
      const index = { _: null, '^': null };
      while (this.tex[this.at] === '_' || this.tex[this.at] === '^') {
        const place = this.tex[this.at++];
        index[place] = this.group(depth + 1);
      }
      out += withIndices(part, index._, index['^']);
    }
    return out;
  }
}
const unknown = name => `<mtext>\\${name}</mtext>`;
function symbol(name) {
  const tag = LETTER.test(SYMBOLS[name]) ? 'mi' : 'mo';
  return `<${tag}${FENCES.has(name) ? ' stretchy="false"' : ''}>${SYMBOLS[name]}</${tag}>`;
}
export function mathMarkup(tex) {
  const asWritten = '<code>' + escapeHTML(tex) + '</code>';
  if (typeof tex !== 'string' || tex.length > 1000) return asWritten;
  try {
    const inside = new Formula(tex).sequence(null, 0);
    return `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${inside}</mrow></math>`;
  } catch {
    return asWritten;
  }
}
