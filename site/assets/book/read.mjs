// The manuscript of a chapter: the heading, then the sections with their blocks. The format is described in
// docs/scrivere-un-capitolo.md. The pages of the book are written from it, and the workshop reads its exercises.
//
// A section is { id, title, blocks }. The blocks are:
//   { kind: 'text', text }
//   { kind: 'figure', name, text }             text: the caption
//   { kind: 'bench', name, title, view, text } text: the program
//   { kind: 'lab', name, text }                name: a page of LABS in tools/book/frame.mjs; text: what one can do there
//   { kind: 'detail', depth, title, text }     depth: 2 for a calculation, 3 for a proof
//   { kind: 'exercise', id, title, text, hints, answer, start, solution, compare, wrong, rules }
const FENCE = /^```(\w+)(.*)$/;
const SECTION = /^## (.+?) \{#([a-z0-9_-]+)\}$/;
const EXERCISE = /^### (?:Esercizio|Exercise): (.+?) \{#([a-z0-9_]+)\}$/;

const attributes = text =>
  Object.fromEntries(
    [...text.matchAll(/([\w-]+)=(?:"([^"]*)"|(\S+))/g)].map(([, name, quoted, plain]) => [
      name,
      quoted ?? plain,
    ]),
  );
function heading(source) {
  const found = /^---\n([\s\S]*?)\n---\n/.exec(source);
  if (!found) throw Error('Manca l’intestazione');
  const lines = found[1].split('\n').map(line => /^(\w+): (.+)$/.exec(line).slice(1));
  return { values: Object.fromEntries(lines), length: found[0].length };
}
export function readChapter(source) {
  const { values, length } = heading(source);
  const sections = [];
  let [section, exercise, text] = [null, null, []];
  const flush = () => {
    const whole = text.join('\n').trim();
    text = [];
    if (!whole) return;
    if (exercise) exercise.text = [exercise.text, whole].filter(Boolean).join('\n\n');
    else section.blocks.push({ kind: 'text', text: whole });
  };
  const rows = source.slice(length).split('\n');
  for (let i = 0; i < rows.length; i++) {
    const [head, task, fence] = [SECTION, EXERCISE, FENCE].map(form => form.exec(rows[i]));
    if (head) {
      if (section) flush();
      exercise = null;
      section = { id: head[2], title: head[1], blocks: [] };
      sections.push(section);
    } else if (task) {
      flush();
      exercise = { kind: 'exercise', id: task[2], title: task[1], text: '', hints: [], wrong: [], rules: [] };
      section.blocks.push(exercise);
    } else if (fence) {
      const inside = [];
      while (++i < rows.length && rows[i] !== '```') inside.push(rows[i]);
      flush();
      place(fence[1], attributes(fence[2]), inside.join('\n'), section, exercise);
    } else text.push(rows[i]);
  }
  flush();
  return { ...values, sections };
}
/** The blocks that can stand in any section, by the word that opens them. */
const BLOCKS = {
  figura: (given, text) => ({ kind: 'figure', name: given.nome, text }),
  banco: (given, text) => ({
    kind: 'bench',
    name: given.nome,
    title: given.titolo,
    view: given.vista ?? null,
    text,
  }),
  laboratorio: (given, text) => ({ kind: 'lab', name: given.nome, text }),
  calcolo: (given, text) => ({ kind: 'detail', depth: 2, title: given.titolo, text }),
  avanzato: (given, text) => ({ kind: 'detail', depth: 3, title: given.titolo, text }),
};
/** Those that belong to an exercise. */
const PIECES = {
  suggerimento: (exercise, _, text) => exercise.hints.push(text),
  risposta: (exercise, _, text) => (exercise.answer = text),
  inizio: (exercise, _, text) => (exercise.start = text),
  soluzione: (exercise, given, text) =>
    Object.assign(exercise, { solution: text, compare: given.confronta ?? 'valori' }),
  sbagliata: (exercise, _, text) => exercise.wrong.push(text),
  regola: (exercise, given, text) =>
    exercise.rules.push({ refuse: given.vieta ?? null, demand: given.richiede ?? null, message: text }),
};
function place(name, given, body, section, exercise) {
  if (Object.hasOwn(BLOCKS, name)) section.blocks.push(BLOCKS[name](given, body));
  else if (exercise && Object.hasOwn(PIECES, name)) PIECES[name](exercise, given, body);
  else throw Error(`Blocco sconosciuto: ${name}`);
}
/** Every block of a kind, in order. */
export const blocksOf = ({ sections }, kind) =>
  sections.flatMap(({ blocks }) => blocks.filter(block => block.kind === kind));
