// Markdown, as markup that contains only the elements written here: links, images and HTML stay text.
// From Ars Programmandi, by the same author.
import { escapeHTML, mathMarkup } from './math.mjs';

// Inline markup: escapes, formulas, strong, code and emphasis. Links and images stay inert text.
const INLINE =
  /\\([\\`*_{}[\]()#+.!$|~-])|\$([^$\n]{1,1000})\$|\*\*([^*\n]{1,1000})\*\*|`([^`\n]{1,1000})`|(!?)\[([^\]\n]{0,500})\]\(([^()\s]{1,2000})(?:[ \t]+"[^"\n]{0,200}")?\)|<(https?:\/\/[^\s<>]{1,2000})>|\*([^\s*](?:[^*\n]{0,998}[^\s*])?)\*|(^|[^A-Za-z0-9_])_([^\s_](?:[^_\n]{0,998}[^\s_])?)_(?![A-Za-z0-9_])/g;
/** What each mark becomes; the names are those of the groups of INLINE, in their order. */
function markOf(
  [, escaped, tex, strong, code, image, label, address, bare, emphasis, before, underlined],
  depth,
) {
  const inside = text => inlineMarkup(text, depth + 1);
  if (escaped !== undefined) return escapeHTML(escaped);
  if (tex !== undefined) return mathMarkup(tex);
  if (strong !== undefined) return '<strong>' + inside(strong) + '</strong>';
  if (code !== undefined) return '<code>' + escapeHTML(code) + '</code>';
  if (address !== undefined) return escapeHTML(linkText(image, label, address));
  if (bare !== undefined) return escapeHTML(bare);
  if (emphasis !== undefined) return '<em>' + inside(emphasis) + '</em>';
  return escapeHTML(before) + '<em>' + inside(underlined) + '</em>';
}
/** A link is not opened: its text and its address are shown. */
function linkText(image, label, address) {
  if (image) return '[' + label + ']';
  return label && label !== address ? label + ' (' + address + ')' : address;
}
/** The bracket and the punctuation that touch a formula: a browser would leave them alone on another line. */
const neighbours = (line, from, start, end) => [
  start > from && line[start - 1] === '(' ? '(' : '',
  /^[,.;:)]+(?!_)/.exec(line.slice(end))?.[0] ?? '',
];
function inlineMarkup(line, depth = 0) {
  if (depth > 4) return escapeHTML(line);
  let out = '';
  let last = 0;
  for (const found of line.matchAll(INLINE)) {
    const end = found.index + found[0].length;
    const [before, after] = found[2] === undefined ? ['', ''] : neighbours(line, last, found.index, end);
    const mark = markOf(found, depth);
    out += escapeHTML(line.slice(last, found.index - before.length));
    out += before || after ? `<span class="unbroken">${before}${mark}${after}</span>` : mark;
    last = end + after.length;
  }
  return out + escapeHTML(line.slice(last));
}
const MD_FENCE = /^[ \t]*(`{3,}|~{3,})(.*)$/;
const MD_ITEM = /^( *)([-*+]|\d{1,9}[.)])[ \t]+(.*)$/;
const MD_QUOTE = /^ {0,3}>/;
const MD_HEAD = /^ {0,3}(#{1,6})[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/;
const MD_RULE = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const MD_DIVIDER = /^ {0,3}\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;
const MD_UNDERLINE = /^ {0,3}(?:=+|-+)[ \t]*$/;
const MD_HIDDEN = /^ {0,3}:{3,}|^\s*<!--.*-->\s*$/;
const MD_BREAK = /(?: {2,}|\\)$/;
// TeX delimiters can share a line with their formula or stand on their own.
// Bound the search and leave malformed source visible, including later headings.
function displayMath(rows, i) {
  const first = rows[i].trim();
  if (!first.startsWith('$$') && !first.startsWith('\\[')) return null;
  const close = first.startsWith('$$') ? '$$' : '\\]';
  let tex = first.slice(2);
  let j = i + 1;
  while (!tex.endsWith(close)) {
    if (
      j >= rows.length ||
      tex.length > 1000 ||
      !rows[j].trim() ||
      MD_FENCE.test(rows[j]) ||
      MD_HEAD.test(rows[j])
    )
      return null;
    tex += ' ' + rows[j++].trimEnd();
  }
  return { tex: tex.slice(0, -2).trim(), end: j };
}
function tableCells(row) {
  const cells = [];
  let cell = '';
  const text = row.trim().replace(/^\|/, '');
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\\' && text[i + 1] === '|') {
      cell += '|';
      i++;
    } else if (text[i] === '|') {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += text[i];
    }
  }
  if (cell.trim() !== '' || !cells.length) cells.push(cell.trim());
  return cells;
}
function listMarkup(items) {
  const base = items[0].indent;
  let out = '';
  let i = 0;
  while (i < items.length) {
    const ordered = items[i].ordered;
    out += ordered ? '<ol>' : '<ul>';
    while (i < items.length && items[i].ordered === ordered) {
      const item = items[i++];
      let j = i;
      while (j < items.length && items[j].indent > base + 1) j++;
      out +=
        '<li>' +
        item.text.map(line => inlineMarkup(line)).join('\n') +
        (j > i ? listMarkup(items.slice(i, j)) : '') +
        '</li>';
      i = j;
    }
    out += ordered ? '</ol>' : '</ul>';
  }
  return out;
}
function blockStart(row) {
  return (
    MD_FENCE.test(row) ||
    MD_ITEM.test(row) ||
    MD_QUOTE.test(row) ||
    MD_HEAD.test(row) ||
    MD_RULE.test(row) ||
    /^ {0,3}(?::{3,}|\$\$)/.test(row)
  );
}
// Each kind of block has a reader. It receives the rows, the place of the first and how many quotes enclose them, and
// returns { markup, end }, where end is the first row that follows, or null when the block is of another kind.
function fenced(rows, i) {
  const found = MD_FENCE.exec(rows[i]);
  if (!found || (found[1][0] === '`' && found[2].includes('`'))) return null;
  const close = new RegExp(`^[ \\t>]*${found[1][0]}{${found[1].length},}[ \\t]*$`);
  const [indent] = /^[ \t]*/.exec(rows[i]);
  let end = i + 1;
  while (end < rows.length && !close.test(rows[end])) end++;
  const inside = rows
    .slice(i + 1, end)
    .map(line => (line.startsWith(indent) ? line.slice(indent.length) : line));
  return { markup: '<pre><code>' + escapeHTML(inside.join('\n')) + '</code></pre>', end: end + 1 };
}
function formula(rows, i) {
  const found = displayMath(rows, i);
  return found && { markup: '<p class="formula">' + mathMarkup(found.tex) + '</p>', end: found.end };
}
function heading(rows, i) {
  const found = MD_HEAD.exec(rows[i]);
  if (!found) return null;
  const level = Math.min(found[1].length + 1, 6);
  return { markup: `<h${level}>${inlineMarkup(found[2])}</h${level}>`, end: i + 1 };
}
const rule = (rows, i) => (MD_RULE.test(rows[i]) ? { markup: '<hr/>', end: i + 1 } : null);
/** The marks of Quarto and the comments are not shown. */
const hidden = (rows, i) => (MD_HIDDEN.test(rows[i]) ? { markup: '', end: i + 1 } : null);
function quote(rows, i, depth) {
  if (!MD_QUOTE.test(rows[i]) || depth >= 6) return null;
  let end = i;
  while (end < rows.length && MD_QUOTE.test(rows[end])) end++;
  const inside = rows.slice(i, end).map(line => line.replace(/^ {0,3}> ?/, ''));
  return { markup: '<blockquote>' + blocksMarkup(inside, depth + 1) + '</blockquote>', end };
}
/** After an empty row a list goes on with another item, or with a row that stands under its text. */
function listGoesOn(rows, empty) {
  let next = empty + 1;
  while (next < rows.length && rows[next].trim() === '') next++;
  const row = rows[next];
  const more = row !== undefined && !MD_FENCE.test(row) && (MD_ITEM.test(row) || /^ {2,}\S/.test(row));
  return more ? next : null;
}
function list(rows, i) {
  if (!MD_ITEM.test(rows[i])) return null;
  const items = [];
  let end = i;
  while (end < rows.length) {
    const item = MD_ITEM.exec(rows[end]);
    if (item) items.push({ indent: item[1].length, ordered: /\d/.test(item[2]), text: [item[3]] });
    else if (rows[end].trim() === '') {
      const next = listGoesOn(rows, end);
      if (next === null) break;
      end = next;
      continue;
    } else if (blockStart(rows[end])) break;
    else items.at(-1).text.push(rows[end].trim());
    end++;
  }
  return { markup: listMarkup(items), end };
}
function table(rows, i) {
  const divider = rows[i + 1];
  if (!rows[i].includes('|') || !divider?.includes('-') || !MD_DIVIDER.test(divider)) return null;
  const head = tableCells(rows[i]);
  if (head.length !== tableCells(divider).length) return null;
  const body = [];
  let end = i + 2;
  while (end < rows.length && rows[end].trim() !== '' && rows[end].includes('|'))
    body.push(tableCells(rows[end++]));
  const row = (tag, cells) =>
    '<tr>' + head.map((_, k) => `<${tag}>${inlineMarkup(cells[k] ?? '')}</${tag}>`).join('') + '</tr>';
  const inside = body.map(cells => row('td', cells)).join('');
  return { markup: `<table><thead>${row('th', head)}</thead><tbody>${inside}</tbody></table>`, end };
}
const BLOCKS = [fenced, formula, heading, rule, hidden, quote, list, table]; // the first that answers is the right one
function readBlock(rows, i, depth) {
  for (const read of BLOCKS) {
    const block = read(rows, i, depth);
    if (block) return block;
  }
  return null;
}
function paragraph(lines) {
  const last = lines.length - 1;
  const text = lines.map(
    (line, k) => inlineMarkup(line.replace(MD_BREAK, '')) + (k < last && MD_BREAK.test(line) ? '<br/>' : ''),
  );
  return '<p>' + text.join('\n') + '</p>';
}
function blocksMarkup(rows, depth) {
  const out = [];
  let lines = []; // the paragraph that is being read
  const flush = () => {
    if (lines.length) out.push(paragraph(lines));
    lines = [];
  };
  let i = 0;
  while (i < rows.length) {
    const row = rows[i];
    if (row.trim() === '') {
      flush();
      i++;
    } else if (lines.length && MD_UNDERLINE.test(row)) {
      // A row of = or - under a paragraph makes a title of it.
      const level = row.includes('=') ? 2 : 3;
      out.push(`<h${level}>${lines.map(line => inlineMarkup(line)).join(' ')}</h${level}>`);
      lines = [];
      i++;
    } else {
      const block = readBlock(rows, i, depth);
      if (block) {
        flush();
        out.push(block.markup);
        i = block.end;
      } else lines.push(rows[i++]);
    }
  }
  flush();
  return out.join('');
}
/** The part of Markdown that the site uses: headings, paragraphs, lists, quotes, code, tables, rules and formulas. */
export function markdownMarkup(text) {
  return blocksMarkup(String(text).split('\n'), 0);
}
