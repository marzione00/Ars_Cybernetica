// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.1.0';
const PREFIX = `cybernetica ${new URL(self.registration.scope).pathname} `;
const NAME = PREFIX + VERSION;
const SCOPE = self.registration.scope;

/** The name of a file in the table: without query and fragment, the folder standing for its page. */
function nameOf(address) {
  const url = new URL(address);
  return decodeURIComponent((url.origin + url.pathname).slice(SCOPE.length)).replace(
    /(^|\/)$/,
    '$1index.html',
  );
}
async function genuine(name, response) {
  const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
  return btoa(String.fromCharCode(...new Uint8Array(digest))) === SUMS[name];
}
async function keep(cache, name) {
  const address = new URL(name, SCOPE).href;
  const response = await fetch(address, { cache: 'reload' });
  if (!response.ok || !(await genuine(name, response))) throw Error('File inatteso: ' + name);
  await cache.put(address, response.clone());
  return response;
}
/** The copy of a file. One that has been changed, or removed by the browser, is downloaded again. */
async function copyOf(name) {
  const cache = await caches.open(NAME);
  const address = new URL(name, SCOPE).href;
  const stored = await cache.match(address);
  if (stored && (await genuine(name, stored))) return stored;
  return keep(cache, name);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(NAME).then(cache => Promise.all(Object.keys(SUMS).map(name => keep(cache, name)))),
  );
});
self.addEventListener('activate', event => {
  const old = key => key.startsWith(PREFIX) && key !== NAME;
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(old).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  const name = nameOf(request.url);
  if (!Object.hasOwn(SUMS, name)) return;
  event.respondWith(copyOf(name).catch(() => fetch(request)));
});

// SHA-256 of every file of the site, written by tools/verify_release.py. The caches of the browser are shared by all the
// sites of the same origin: a copy is served only if it is still the file of this release.
// prettier-ignore
const SUMS = {
  'assets/book/book.css': 'ZLcpNak8rtUWEJFVG12cRFFjWy4WyuFySLlfmH1PIb4=',
  'assets/book/chapter.mjs': '8R1XaJ3cJJxFXGt2G2XQAYo3Hd35cHV3TRFMEaK0WSQ=',
  'assets/book/chapters.mjs': 'x+pgKk6tCrXM1uXPueJaw1P52wzv64QLddH8tm7QN1s=',
  'assets/book/check.mjs': 'wUCnON5TkE+mPFscn0ILn7Vi6uqSE7JqBXyjWdZLNNE=',
  'assets/book/colours.mjs': 'kR/omN9CombCrt1T929e5EkqbEjMZ4puIMdq2KY8Ia4=',
  'assets/book/notes.mjs': '9X8p7FTDtuPXTYGQ+SIIol1+zjRuNnh4eYlJ/J9l+aA=',
  'assets/book/program.mjs': '3gGo0FbXz9JfcibpUggF38L3YDnzSx3iWtWtX5YVZRg=',
  'assets/book/prose.css': 's41zyNCBfuY1g1CIFLXZw0RmWBcY1iUJRn3nUtWefp4=',
  'assets/book/read.mjs': 'EGMDsRx+8GC27STU97QGMYLFQpb/NtC5f9mwom9f2Ek=',
  'assets/common/background.js': '0obXNzb892LszIYmn2ChWVpzEtKiJCqS/grLXxyJFUI=',
  'assets/common/dom.mjs': 'xdvZO6a3AAOWNa37obEcJzc+TZGWP3IV3b61aiQpPE4=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': 'I+TWLY75n0GG/asEsXMNFefpHDfIDGwFgG/DY4LRkNU=',
  'assets/common/math.mjs': 'totVwuMTVX0qsrtRjJZ7YCEVy+uxB6wzp2J0LuTvU+g=',
  'assets/common/numbers.mjs': 'wgKP8ajtV5VAiGiDjQ5YQaS6q2/6/p4NmJ/Z7U2YaNo=',
  'assets/common/offline.mjs': 'HizXqCrLSobr7eWkJAS6lfRM1QoQGckIkEanoEvmN54=',
  'assets/common/signature.css': 'uzXp3vlD1K7xhIdoVG53FwPTgDZ+7+zzlaVkLKBLkbA=',
  'assets/common/texts-en.mjs': 'wqjO/aYDf1iokblBLX8MqdjmgNgSTTD/DP4RQeu6/EQ=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': '111gxDOyQ8d0t0FnMHY9pKVgAp8y1ZEwPDWDscqGUT0=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/engine/player.mjs': 'Q2VbnyuEfbMcM6nEZU0S89Yv3LvYASVYJJ/HFfpRqOQ=',
  'assets/figures/engine/scene.mjs': 'Yx4m+ZpCo9Tc/4keUthfdlwc+0e8zF6mWpaKD04jEg4=',
  'assets/figures/engine/sheet.mjs': '3rSpqvBZDJCqIlQXE6F6fDe+VS5W3xUsn/CPS1Z2Qsg=',
  'assets/figures/engine/space.mjs': 'C9BzvlBGWQDw0h74viAFM9KMXLe3PcxHzBKgk6C62ck=',
  'assets/figures/figures.css': 'wuw3raxnawVPOTNPNRGSvPWhLnDZzbUeFhIONd5puNU=',
  'assets/figures/immunity/contradiction.mjs': 'HK/EUztcDYpYNbU3gjTz823G2vH1IISZQ+iBUOnEPaw=',
  'assets/figures/immunity/cost.mjs': 'KmAFiGc/ZxBs98HGVtB8CWvGD70wuUN6aT39ePCNKew=',
  'assets/figures/immunity/danger.mjs': '0YJvZMvFVEE8anBeTBjLFW8ECyb6wNvHdvC3nIza79A=',
  'assets/figures/immunity/holes.mjs': 'hUDWMnp6cCaxWiODZ6g2Q3M4En0Z40i8+MvMUEXf6e4=',
  'assets/figures/immunity/matching.mjs': 'qRLqmvlRlx8AEjKtTRuhxcs2CJhTVefq4KTYjj8xGFo=',
  'assets/figures/immunity/maturation.mjs': 'rx8vW+YD93ys3E95vkTM2yBM0xurZHzAwxEeltyfajA=',
  'assets/figures/immunity/ship.mjs': 'Bc/IRKi8kEdrR4XpqnmsBI8LRsjdiUvTehqqnUIFU30=',
  'assets/figures/immunity/space.mjs': 'CODfckl/VQkRJiRz/IMiGmoO6nv65YZdXgb/ZhT+Vzo=',
  'assets/figures/immunity/template.mjs': 'TKZeOeM5HjH0QYLjPmRsWQqDcx04hs4eVbUJJ2UuXS4=',
  'assets/figures/immunity/window.mjs': 'tGD/0+fERWZjEOMyna66BPX4c8HKsC5y7xZ4+ircqxA=',
  'assets/figures/index.mjs': 'EtR3ZKqajGuqcc9Aqtd1m8GiyXeXpVFMtCl6/ybWW7g=',
  'assets/fonts/LICENZA-Chakra-Petch.txt': 'jzLJbqRlxZFkiYRTYSOLMbNlQUIovC5OReOumLodMRo=',
  'assets/fonts/LICENZA-IBM-Plex-Mono.txt': 'I7Cp0MbT8UCgt35IPFz6a7pXQyXvXLGJ7Z8v7EiEUz8=',
  'assets/fonts/LICENZA-IBM-Plex-Sans.txt': '0Cg2I+9X5yL9DraIqAQViWcMYIq3gM02EtBrpvFT0/0=',
  'assets/fonts/chakra-petch-600.woff2': 'pYiGlunrG0u77MjrOSK4Np9J1L3bciY+Azy9F/OZvnY=',
  'assets/fonts/chakra-petch-700.woff2': 'zlCV3ByyAKqpOeOAZ6BncBjRDp8m7DjNzxVXrFJPx3U=',
  'assets/fonts/ibm-plex-mono-400.woff2': 'CJSfco3FLVKOabFmfRXImlaGpO6aKW/5CYOYX5nDgPc=',
  'assets/fonts/ibm-plex-mono-500.woff2': 'AdKFRHQJyKWIaSFiQ5oDi4y9eHEwnuICZ7DS2RxujiI=',
  'assets/fonts/ibm-plex-mono-600.woff2': 'DR8LjQciIk4y6fKCYb3IbHkRW+c0RK5ezrc5dqG834M=',
  'assets/fonts/ibm-plex-sans-400.woff2': 'O2RpkdMAVak6TsxJlxPUNHlTp0qUfsq0NatyBwy9qw4=',
  'assets/fonts/ibm-plex-sans-600.woff2': 'iWCFHWkcBU7TjiWb3PGmGQ0Ve0ID7VuzLGMqhj+47C8=',
  'assets/home/home.css': 'Ew+laL92K+AsZQb2nZRrT94raK26GCLpJ6Cby2wULpk=',
  'assets/home/home.mjs': 'wbpk2fuFP+n7t5mbnftGBQ4USjbjLHt4M0VgWN21MAM=',
  'assets/images/icon-192.png': '4oOk4+UOPbfVwVKEhm24+XUOgot3k5ITiEeiiYq5mO0=',
  'assets/images/icon-512.png': 'bMhdBqoxIAlo4JXKs83GBAK4j4+SAQbxIQ2lb6ESivA=',
  'assets/images/mark.svg': '3Hua9XHYhheL7oh+BE74MhJbHjl9bvH4JDz2dobYUa4=',
  'assets/images/symbols.svg': 'oW8ayXl6qpMqrnagX+K/wA2nv6kG7031Ce+OX5ntAS4=',
  'assets/lab/editor.mjs': 'veBMcDDxP3j8sTy6Ck96FZ+DNRNPcjwplIqrWH6UC7E=',
  'assets/lab/guide.mjs': '3WHN+3ZDZLKYLPkKAhGbIq3B3bADECea5ED1GNG9Ls8=',
  'assets/lab/lab.css': 'Q775ltFiNAARdUAZy071wOgrdfLdCZTrcxMcw5uKpDI=',
  'assets/lab/main.mjs': 'QUERZTuV/tffy+3BCOiDUewUozXqMjWajtWccSjeURs=',
  'assets/lab/sharing.mjs': '63p+9YzrJ52/vfyl0M4ijwTnpCYO0yDqoFOIlm49Ryc=',
  'assets/lab/shelf.mjs': '2/08xti4vs1nnNng5a1DwGNG9sibdKyh1Ih9+jKwN4s=',
  'assets/machine/axes.mjs': '7ZMu9pUn+R9NEU8sekAFCQFOaxH6wgDIrMNcjHbtyfM=',
  'assets/machine/controls.mjs': 'XSjyuc8qbnSoBnQ8MK60YLm0A9GgjNkqXe5WWfq06Lw=',
  'assets/machine/curve.mjs': '/blhD1AZYuPX0U944zbqBH4n1DHWsuXVzGdFrYxdYnQ=',
  'assets/machine/machine.css': 'IJh7Y4qRq1p69ut21z5YRyveaqqUC7qTtuJO/yiKBxY=',
  'assets/machine/machine.mjs': 'CLlcw/MQFBf3M2RaqV8CK7PCqXSLAxYx5gbZevPMIw4=',
  'assets/machine/phase.mjs': 'fFK+K5UL1NXoWRVfOd7t5sUVjTnHVH03p+0Ka+3W1P8=',
  'assets/machine/repertoire.mjs': 'a9nBKtFo93j//6bevWqAdHaKRhHBJNLoGgJqRKWAyzs=',
  'assets/machine/results.mjs': '2U1KxXY2R/qdtdDjGXwxMLptmItN7woefke98SNePVE=',
  'assets/machine/ring.mjs': 'U/hCOUpojBPq1K70WtXkLhnE6Ow2m6JNGWkvKnpN9S4=',
  'assets/machine/steps.mjs': 'o662S4YVskOjD03DgByh6Xg5nO39E6XutvY8CQhjFyA=',
  'assets/machine/story.mjs': 'GDTiKUjCdnJt5FrqM28uh8gM/frbPdmvz+a6N8Uq8BA=',
  'assets/machine/strip.mjs': 'ba610PqdhU10NPt8hLEmtky2rsgvaRCI9SOzg9DUC4Y=',
  'assets/machine/time.mjs': 'mz9xFaY7DfJiumSY3s6ux0IFcoD9YD4DdNRVDpxT5D0=',
  'assets/system/compile.mjs': 'OO/J4Kbab9GWeoX9bg7xShlAraWdu4LfQQmVLNpX4ds=',
  'assets/system/functions.mjs': 'q6KwX0/NUsw80N5fzfGAJJyve6313vXok/un+KUm2Gw=',
  'assets/system/loop.mjs': 'c19XaE9VBlCaBj/U6LzUr/hmsF5WUGFVqs9LVULhDqo=',
  'assets/system/random.mjs': 'flqJ0deoTW85wcOy+6vi+/H+jaAzYzB5SVSidWg0RBA=',
  'assets/system/run.mjs': '0Cfkg8Qj5F3x9lI1At2GZguTPrTCIECsXx+Yid5dMlw=',
  'assets/system/strings.mjs': 'AxU38QnrXVZBMlAwB6H792J6QQcSyzjk0GM7wK7NSe0=',
  'assets/system/words.mjs': 'GSv1E+PdOHn+jfbJng8R+JEZr/Hhby3HNDBJ2PVJ2no=',
  'content/en/chapters/04-proprio.md': 'jjmLmIiZ38Aq5UryE3r/dhavdQEX9O6oda+hrXJXG9w=',
  'content/en/guida.md': 'BbimM+gW1iXssKkphGrJiLO3MNV71Bh8A4Fpak6A0a4=',
  'content/it/chapters/04-proprio.md': 'h15q5tlrkA3X60+cSYJbOMepSbLQe53g2cEeqCvGvC0=',
  'content/it/guida.md': 's5e2rXfbTajBqF0x5SHlGfgeyWCe+l/s+FDHZlLzwRQ=',
  'crediti.html': '2xjBXWqw+LgJZYvqOzH+cEBD5TC3fUolW85ko24K0KI=',
  'en/credits.html': 'T4rLgCd0lMw13H9s6OlxiB00yXmDNyYZnwawYj0sndg=',
  'en/index.html': '9ykgKCK3Pw5LeCk7ZzsRLhFjNni66pkOIovJnDrgGkw=',
  'en/lab.html': 'jVS114KBSKD0XKREezb0iWOj/+nlu7cn6NIhw13pn5c=',
  'en/manifest.webmanifest': '1slbvzgTc8frdPli2yNf0AdeNC6ZoezLt6E33tXGj6Q=',
  'en/proprio/index.html': '0NZx0AfYRltzJRO90fs6x31mRaEsE0+vU8x89GDraY4=',
  'index.html': 'b4iukBlOrFdEOdwoxq44WdyEMRk+wUuhsYHaTBZXNFw=',
  'lab.html': 'WLzqmC9ycgkBJmXIJFAK0vALtmf6+BZDjvP0xG1qD2E=',
  'manifest.webmanifest': 'g94ESvPiyCBBzlpBjMbBNVmNCWOOZ+aCgyC2OgfBFWc=',
  'proprio/index.html': 'RThP+o4qF+nsjvkBacIyDTyC3XSg+gD5BXxoA75qBUY=',
};
