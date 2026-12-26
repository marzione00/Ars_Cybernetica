// The page of the workshop: the parts are empty, lab/main.mjs fills them.
import { both } from '../../site/assets/common/i18n.mjs';
import { titleOf } from '../../site/assets/book/chapters.mjs';
import { NAME, byPart, escape, page, place } from './frame.mjs';

export function workshopPage() {
  const where = place('lab.html', 'lab.html');
  const [study, code, result] = both(['Studio', 'Programma', 'Sistema'], ['Study', 'Program', 'System']);
  const tab = (name, text, first) =>
    `          <button type="button" role="tab" id="tab-${name}" aria-controls="panel-${name}" aria-selected="${first}"${first ? '' : ' tabindex="-1"'}>${text}</button>`;
  const panel = (name, first) =>
    `      <div id="panel-${name}" class="panel" role="tabpanel" aria-labelledby="tab-${name}" tabindex="0"${first ? '' : ' hidden'}></div>`;
  // The chapters that are not ready are announced, and cannot be chosen.
  const option = one =>
    `            <option value="${one.number}"${one.ready ? '' : ' disabled'}>${one.number} · ${escape(titleOf(one))}</option>`;
  const choices = byPart((part, chapters) =>
    [
      `          <optgroup label="${escape(part.name)}">`,
      ...chapters.map(option),
      '          </optgroup>',
    ].join('\n'),
  );
  const main = `  <main id="lab" data-area="study">
    <h1 class="sr-only">${both('Officina', 'Workshop')}</h1>
    <section id="study" class="area" aria-label="${study}">
      <p class="which"><label for="chapter">${both('Capitolo', 'Chapter')}</label>
        <select id="chapter">
${choices}
        </select></p>
      <div class="tabs">
        <div role="tablist" id="study-tabs" aria-label="${study}">
${tab('examples', both('Esempi', 'Examples'), true)}
${tab('exercises', both('Esercizi', 'Exercises'), false)}
${tab('guide', both('Guida', 'Guide'), false)}
        </div>
      </div>
${panel('examples', true)}
${panel('exercises', false)}
${panel('guide', false)}
    </section>
    <section id="code" class="area" aria-label="${code}">
      <div class="tools run-tools">
        <button type="button" id="run" class="primary">${both('Esegui', 'Run')}</button>
        <button type="button" id="check" hidden>${both('Verifica esercizio', 'Check the exercise')}</button>
        <button type="button" id="share" class="quiet">${both('Copia collegamento', 'Copy link')}</button>
        <button type="button" id="download" class="quiet">${both('Scarica testo', 'Download text')}</button>
      </div>
      <div id="editor-host" class="editor"></div>
      <div class="status-line">
        <span id="editor-keys">${both('Ctrl/⌘ Invio: esegui', 'Ctrl/⌘ Enter: run')}</span>
        <span id="told" role="status"></span>
      </div>
    </section>
    <section id="result" class="area" aria-label="${result}">
      <div id="panel-machine" class="panel"></div>
    </section>
  </main>`;
  const bar = `  <nav class="areas-bar" aria-label="${both('Parti dell’officina', 'Parts of the workshop')}">
    <button type="button" data-area="study" aria-pressed="true">${study}</button>
    <button type="button" data-area="code" aria-pressed="false">${code}</button>
    <button type="button" data-area="result" aria-pressed="false">${result}</button>
  </nav>
`;
  return [
    where.file,
    page({
      where,
      title: `${both('Officina', 'Workshop')} · ${NAME}`,
      description: both(
        'Un editor per descrivere sistemi regolati e sistemi immunitari artificiali, ed eseguirli un’istruzione alla volta.',
        'An editor to describe regulated systems and artificial immune systems, and to run them one instruction at a time.',
      ),
      styles: ['book/prose', 'machine/machine', 'lab/lab'],
      script: 'lab/main',
      background: false,
      current: 'lab',
      main,
      bar,
    })
      .replace('href="#testo"', 'href="#editor"')
      .replace(both('Vai al testo', 'Skip to the text'), both('Vai all’editor', 'Skip to the editor'))
      .replace('<footer class="signature">', '<footer class="signature slim">'),
  ];
}
