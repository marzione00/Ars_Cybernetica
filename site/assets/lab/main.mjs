// The forge: the programs of the chapters, the editor, the machine that runs them. The address may ask for a chapter
// (capitolo or chapter), for one of its exercises (esercizio or exercise), or carry a program after the #.
import { $, tabs } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { offline } from '../common/offline.mjs';
import { admitted } from '../common/portal.mjs';
import { CHAPTERS } from '../chapters/chapters.mjs';
import { Machine } from '../machine/machine.mjs';
import { Editor } from './editor.mjs';
import { showGuide } from './guide.mjs';
import { connect as connectSharing, sharedProgram } from './sharing.mjs';
import { shelf } from './shelf.mjs';

const PANELS = ['examples', 'exercises', 'guide'];
const query = new URLSearchParams(location.search);
const asked = (italian, english) => query.get(italian) ?? query.get(english);
/** A chapter by its path, which never changes, or by its number. */
const chapterOf = name => CHAPTERS.find(one => one.path === name || String(one.number) === name);
let chapter = chapterOf(asked('capitolo', 'chapter')) ?? CHAPTERS[0];

const machine = new Machine({ line: line => editor.show(line) });
const editor = new Editor($('editor-host'), { change: edited, run });
$('panel-machine').append(machine.node);

/** On a narrow screen one part at a time: study, code or result. */
function area(name) {
  $('lab').dataset.area = name;
  for (const one of document.querySelectorAll('.areas-bar button'))
    one.setAttribute('aria-pressed', String(one.dataset.area === name));
}
const choosePanel = tabs($('study-tabs'), id => {
  for (const name of PANELS) $('panel-' + name).hidden = 'tab-' + name !== id;
});
const say = text => {
  $('told').textContent = text;
};
let waiting = 0;
/** Reads the program of the editor. An error is explained and, if asked, marked on its line. */
function read({ mark = true, view = machine.view } = {}) {
  clearTimeout(waiting);
  try {
    machine.load(editor.text, view);
    return true;
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    machine.fail(error);
    if (mark) editor.show(error.line, 'error');
    return false;
  }
}
function run() {
  say('');
  area(read() ? 'result' : 'code');
}
function open(text, { view = null, watch = false, focus = false } = {}) {
  editor.text = text;
  if (!read({ view })) return;
  if (watch) machine.play();
  area(focus ? 'code' : 'result');
  if (focus) editor.typed.focus({ preventScroll: true });
}
/** After a change of the text the machine follows it, without stealing the attention from the editor. */
function edited() {
  clearTimeout(waiting);
  waiting = setTimeout(() => read({ mark: false }), 350);
}
let verify = null; // checks the exercise that has been begun
/** Fills the panels of the examples and of the exercises with those of a chapter. */
const study = chapter =>
  shelf(chapter, {
    examples: $('panel-examples'),
    exercises: $('panel-exercises'),
    open,
    text: () => editor.text,
    exercise: check => {
      verify = check;
      $('check').hidden = false;
    },
  });
/** The other language opens at the same chapter. */
function sameChapter(query) {
  $('tongue').href = $('tongue').href.split('?')[0] + query;
}
/** Another chapter: its examples and its exercises arrive, and the program in the editor stays. */
async function change(next) {
  const choice = $('chapter');
  choice.disabled = true; // one change at a time
  try {
    await study(next);
    chapter = next;
    verify = null;
    $('check').hidden = true;
    const query = `?${it`capitolo`}=${chapter.path}`;
    history.replaceState(null, '', location.pathname + query);
    sameChapter(query);
  } catch {
    say(it`Il testo non è disponibile.`);
    choice.value = chapter.path;
  }
  choice.disabled = false;
  choice.focus();
}
async function start() {
  header();
  for (const one of document.querySelectorAll('.areas-bar button'))
    one.onclick = () => area(one.dataset.area);
  $('run').onclick = run;
  connectSharing(() => editor.text, say);
  $('check').onclick = () => {
    verify();
    area('study');
  };
  $('chapter').value = chapter.path;
  $('chapter').onchange = ({ target }) => change(chapterOf(target.value));
  sameChapter(location.search);
  const [{ begin, first }] = await Promise.all([
    study(chapter),
    showGuide($('panel-guide'), text => {
      editor.insert(text);
      area('code');
    }),
  ]);
  const wanted = first.find(one => one.name === asked('banco', 'bench')) ?? first[0];
  const shared = sharedProgram();
  editor.text = shared || wanted.text;
  if (shared) {
    // What comes from outside is read by the person before it is run.
    machine.wait(it`Il programma non è ancora stato eseguito.`);
    say(it`Questo programma proviene da un collegamento. Conviene leggerlo prima di premere Esegui.`);
    area('code');
  } else read({ view: wanted.view });
  const exercise = asked('esercizio', 'exercise');
  choosePanel(exercise ? 'tab-exercises' : 'tab-examples');
  if (exercise) begin(exercise);
  document.documentElement.dataset.ready = 'true';
  await offline();
}

if (!(await admitted())) {
  document.body.replaceChildren(it`Apri la fucina in una scheda propria.`);
  throw Error(it`La fucina non si apre dentro un’altra pagina.`);
}
await start();
