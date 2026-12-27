// The program outside the page: a file, a link that contains it.
import { $, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';

const MAX_LINK = 20000;
/** The program that the address carries after the #, or an empty text. */
export function sharedProgram() {
  if (location.hash.length > MAX_LINK) return '';
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return ''; // an address cut in half: the page opens without the program
  }
}
function download(text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  el('a', { href: url, download: it`sistema.txt` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function share(text, say) {
  const hash = encodeURIComponent(text);
  if (hash.length >= MAX_LINK) {
    say(it`Il programma è troppo lungo per un collegamento. Si può scaricare il file.`);
    return;
  }
  try {
    await navigator.clipboard.writeText(`${location.origin}${location.pathname}#${hash}`);
    say(it`Collegamento copiato: apre questo programma.`);
  } catch {
    location.hash = hash;
    say(it`Il collegamento è nella barra degli indirizzi.`);
  }
}
export function connect(text, say) {
  $('download').onclick = () => download(text());
  $('share').onclick = () => share(text(), say);
}
