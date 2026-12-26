// The workshop: the programs of the chapters, the editor, the machine that runs them. The address may ask for a chapter
// (capitolo or chapter), for one of its exercises (esercizio or exercise), or carry a program after the #.
import { $, tabs } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';
import { CHAPTERS } from '../book/chapters.mjs';
import { Machine } from '../machine/machine.mjs';
import { Editor } from './editor.mjs';
import { showGuide } from './guide.mjs';
import { connect as connectSharing, sharedProgram } from './sharing.mjs';
import { shelf } from './shelf.mjs';

const PANELS = ['examples', 'exercises', 'guide'];
const query = new URLSearchParams(location.search);
const asked = (italian, english) => query.get(italian) ?? query.get(english);
const ready = CHAPTERS.filter(one => one.ready);
const chapter = ready.find(one => one.number === Number(asked('capitolo', 'chapter'))) ?? ready[0];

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
async function start() {
  themeButton($('theme'));
  $('tongue').href = $('tongue').href.split('?')[0] + location.search;
  for (const one of document.querySelectorAll('.areas-bar button'))
    one.onclick = () => area(one.dataset.area);
  $('run').onclick = run;
  connectSharing(() => editor.text, say);
  let verify = null;
  $('check').onclick = () => {
    verify();
    area('study');
  };
  const [{ begin, first }] = await Promise.all([
    shelf(chapter, {
      examples: $('panel-examples'),
      exercises: $('panel-exercises'),
      open,
      text: () => editor.text,
      exercise: check => {
        verify = check;
        $('check').hidden = false;
      },
    }),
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
    say(it`Questo programma proviene da un collegamento. Leggilo, poi premi Esegui.`);
    area('code');
  } else read({ view: wanted.view });
  const exercise = asked('esercizio', 'exercise');
  choosePanel(exercise ? 'tab-exercises' : 'tab-examples');
  if (exercise) begin(exercise);
  document.documentElement.dataset.ready = 'true';
  await offline();
}

if (window.top !== window.self) {
  document.body.replaceChildren(it`Apri l’officina in una scheda propria.`);
  throw Error(it`L’officina non si apre dentro un’altra pagina.`);
}
await start();
