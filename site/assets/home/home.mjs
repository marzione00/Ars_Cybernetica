// The first page: its header, the section of the island with its loops, and the way to the English edition for who does not
// read Italian.
import { $, still } from '../common/dom.mjs';
import { EN } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { offline } from '../common/offline.mjs';
import { move } from '../figures/place.mjs';

header();
if (!EN && !navigator.languages?.some(one => one.toLowerCase().startsWith('it'))) $('english').hidden = false;
offline();
// The loops begin to light up when the island is seen; the reader can stop them.
const isle = $('isle');
new IntersectionObserver(async ([{ isIntersecting }], observer) => {
  if (!isIntersecting) return;
  observer.disconnect();
  const player = await move(isle);
  if (!still()) player.play();
}).observe(isle);
