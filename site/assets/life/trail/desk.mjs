// The panel of the challenges: what it offers when none is open, the chart of the regions, the challenge that is being played
// or composed. The page asks it alone.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { campaign, campaignAt, received, today, tried } from './challenges.mjs';
import { Chart } from './chart.mjs';
import { fromAddress } from './composed.mjs';
import { Composer } from './composer.mjs';
import { Trail } from './trail.mjs';

export class Desk {
  /**
   * What the page does: see Trail; and free(): it goes back to playing freely, with a board of its own; covered(): the parts that a sheet covers;
   * tell(text, done): offers a text to be copied, and says done when it has been.
   */
  constructor(page) {
    this.page = page;
    const own = { ...page, leave: () => this.list() };
    this.trail = new Trail(own);
    this.composer = new Composer({ ...own, try: task => this.try(task) });
    this.chart = new Chart({
      opens: task => this.begin(campaign(task)),
      today: () => this.today(),
      compose: () => this.compose(),
      free: () => this.free(),
      returns: () => this.home(),
    });
    this.node = el('div', { class: 'challenges' });
    this.rest();
  }
  /** Whether the board belongs to a challenge, played or composed. */
  get busy() {
    return Boolean(this.trail.task) || this.composer.open;
  }
  begin(open) {
    this.chart.leave();
    this.composer.close();
    this.node.replaceChildren(this.trail.node);
    this.trail.begin(open);
    this.write(open.address ?? '');
  }
  today() {
    this.begin(today(text => this.page.tell(text, it`Il risultato è stato copiato.`)));
  }
  compose() {
    this.trail.close();
    this.write('');
    this.node.replaceChildren(this.composer.node);
    this.composer.begin();
  }
  try(task) {
    const send = address => {
      this.write(address);
      this.page.tell(location.href, it`L’indirizzo della sfida è stato copiato.`);
    };
    this.begin(tried(task, send, () => this.compose()));
  }
  list() {
    this.write('#sfide');
    this.chart.open(this.page.covered());
  }
  free() {
    this.write('');
    if (this.busy) this.page.free();
  }
  /** The reader closes the chart: a challenge that was open is still there. */
  home() {
    if (this.busy) this.write(this.trail.open?.address ?? '');
    else this.write('');
  }
  /** The board is no longer that of a challenge. */
  rest() {
    this.trail.close();
    this.composer.close();
    this.node.replaceChildren(
      el(
        'p',
        { class: 'about' },
        it`Sessanta sfide in sei regioni, una sfida nuova ogni giorno, e un banco per comporne altre.`,
      ),
      el(
        'div',
        { class: 'tools' },
        button(it`Le regioni dell’isola`, () => this.list(), { class: 'primary' }),
        button(it`La sfida del giorno`, () => this.today()),
        button(it`Componi una sfida`, () => this.compose()),
      ),
    );
  }
  write(address) {
    history.replaceState(null, '', address || location.pathname + location.search);
  }
  /** Opens what an address asks; false if it is not an address of this kind. */
  arrived(hash) {
    if (hash === '#sfide') this.list();
    else if (hash === '#oggi') this.today();
    else {
      const sent = fromAddress(hash);
      const open = sent ? received(sent) : campaignAt(hash);
      if (!open) return false;
      this.begin({ ...open, address: hash });
    }
    return true;
  }
}
