// The manuscript of a chapter: the heading, then the sections with their blocks. The format is described in
// docs/scrivere-un-capitolo.md. The pages of the book are written from it, and the workshop reads its exercises.
//
// A section is { id, title, blocks }. The blocks are:
//   { kind: 'text', text }
//   { kind: 'figure', name, text }             text: the caption
//   { kind: 'bench', name, title, view, text } text: the program
//   { kind: 'detail', depth, title, text }     depth: 2 for a calculation, 3 for a proof
//   { kind: 'exercise', id, title, text, hints, answer, start, solution, compare, wrong, rules }
const FENCE = /^```(\w+)(.*)$/;
const SECTION = /^## (.+?) \{#([a-z0-9_-]+)\}$/;
const EXERCISE = /^### (?:Esercizio|Exercise): (.+?) \{#([a-z0-9_]+)\}$/;
const DEPTHS = { calcolo: 2, avanzato: 3 };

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
function place(name, given, body, section, exercise) {
  const { blocks } = section;
  if (name === 'figura') blocks.push({ kind: 'figure', name: given.nome, text: body });
  else if (name === 'banco')
    blocks.push({
      kind: 'bench',
      name: given.nome,
      title: given.titolo,
      view: given.vista ?? null,
      text: body,
    });
  else if (DEPTHS[name])
    blocks.push({ kind: 'detail', depth: DEPTHS[name], title: given.titolo, text: body });
  else if (!exercise) throw Error(`Blocco sconosciuto: ${name}`);
  else if (name === 'suggerimento') exercise.hints.push(body);
  else if (name === 'risposta') exercise.answer = body;
  else if (name === 'inizio') exercise.start = body;
  else if (name === 'soluzione')
    Object.assign(exercise, { solution: body, compare: given.confronta ?? 'valori' });
  else if (name === 'sbagliata') exercise.wrong.push(body);
  else if (name === 'regola')
    exercise.rules.push({ refuse: given.vieta ?? null, demand: given.richiede ?? null, message: body });
  else throw Error(`Blocco sconosciuto: ${name}`);
}
/** Every block of a kind, in order. */
export const blocksOf = ({ sections }, kind) =>
  sections.flatMap(({ blocks }) => blocks.filter(block => block.kind === kind));
