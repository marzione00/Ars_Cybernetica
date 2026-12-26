// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.3.0';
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
  'artificiale/index.html': 'OMc44J4ADD983PMFHH5RejT5Eq//yrUbBUwOcMhhQ9A=',
  'assets/book/book.css': 'O9XaKKYAK3anHwt1ZtAlxzj7XEOtzynstbK4x2Ir2DE=',
  'assets/book/chapter.mjs': 'on/Pgu5CAlD1nqArz9bshTgEufx6vCJa8XD3cdgrifU=',
  'assets/book/chapters.mjs': 'rT8LOmzv1TrwuzlHQn6DLgQE0w5iorFDq/fuERCFFis=',
  'assets/book/check.mjs': 'w9+t+MyK2Fwxb6tqoiuQmTB71OsTYq4yxnvDauPD5rg=',
  'assets/book/colours.mjs': 'lWlC81rPuPhu97L0vZUbzYK4lIgYUQPHYTUKS7OgO5M=',
  'assets/book/notes.mjs': '9X8p7FTDtuPXTYGQ+SIIol1+zjRuNnh4eYlJ/J9l+aA=',
  'assets/book/program.mjs': '3gGo0FbXz9JfcibpUggF38L3YDnzSx3iWtWtX5YVZRg=',
  'assets/book/prose.css': 's41zyNCBfuY1g1CIFLXZw0RmWBcY1iUJRn3nUtWefp4=',
  'assets/book/read.mjs': 'EGMDsRx+8GC27STU97QGMYLFQpb/NtC5f9mwom9f2Ek=',
  'assets/common/background.js': '0obXNzb892LszIYmn2ChWVpzEtKiJCqS/grLXxyJFUI=',
  'assets/common/dom.mjs': 'xdvZO6a3AAOWNa37obEcJzc+TZGWP3IV3b61aiQpPE4=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/header.mjs': 'CQtuwQ7YP3bofXUqaTWmGmkoTox02MeY/zAoEC1dVLQ=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': 'QBR8KO/bxJ1kPCnKydrCfVXcY37Fslbq0hc4nGgWtsc=',
  'assets/common/math.mjs': 'ZxWIaTUhvyztVYSWOgER32N/lvZFTJiZJYXr/9Wu3r0=',
  'assets/common/numbers.mjs': 'wgKP8ajtV5VAiGiDjQ5YQaS6q2/6/p4NmJ/Z7U2YaNo=',
  'assets/common/offline.mjs': 'HizXqCrLSobr7eWkJAS6lfRM1QoQGckIkEanoEvmN54=',
  'assets/common/signature.css': 'AEwQjfhFJ/tBF+a8NRW7t/Uq9myzUy4HYalInXIOW2k=',
  'assets/common/texts-en.mjs': 'cYqglvIAEnq0U2QGj8e/ozyKXbE0lD65Pz+bY1MS1zQ=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'mqafy5XVuYh1OxKvo/MkhnkEL7N+SVL9vVfAlgrUvtk=',
  'assets/common/theme.css': 'UvzYE0cgc51qZW1OxfEXnni3gx8v3/I7PiYhauDjqEw=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/contagion/balance.mjs': 'BJyvKAFfoTfpYmmFEExZ0GfMpQUQ++8+krdN85/obc0=',
  'assets/figures/contagion/depots.mjs': 'P96i2d7Qs9Vu4tQwYaq7K/feqQus5dCjNNTz9j+5Wqg=',
  'assets/figures/contagion/descent.mjs': '+67zhVGz9lPpt1jmu0rBruusngQLSbPjmm8YJ/NxvYs=',
  'assets/figures/contagion/estimate.mjs': 'GHFY1EhYU3BIBKlgEII3gVdSw+II9Fgu9fQHkaSI/W8=',
  'assets/figures/contagion/exhaustion.mjs': '5XxbCurGaEUQoAzIyi48ykeTmM6ZS5uEeVISMjAK7QY=',
  'assets/figures/contagion/incident.mjs': 'eBdZqZLlMeKQFY205WgoMEB2GqFg0lk/4fj0KHNnIto=',
  'assets/figures/contagion/nearness.mjs': 'lBLUqu8CvWIWZzDJaPpl6wzP13xsxQH2nIkIDSSyf3A=',
  'assets/figures/contagion/pair.mjs': 'KM84LptVZdXfQ/5komETMCxyBVemF4CfcQbZkRcB6RQ=',
  'assets/figures/contagion/plot.mjs': 'XdCWe+enw0BkHgqJ2BHcyjTGaYfUDnm49I8ECMkwCUk=',
  'assets/figures/contagion/ship.mjs': 'fHKyXIzOWgvvCyaglFaSu8bsLYf8qydUrVqQ4Kmi5mM=',
  'assets/figures/contagion/signal.mjs': 'NSHy0IZmSDlsbbBP9c0M0cUZBWqFDNWQTX63Jj7PHw8=',
  'assets/figures/contagion/size.mjs': 'VC0Pyx4s1aBpU9O9NI0iV7MRPgD3MLzGjW5NvQ/Q6bc=',
  'assets/figures/engine/net.mjs': 'ortmldbSbJfOdt0neOWclLozrewTGFjRpJ5Ts1ggKrs=',
  'assets/figures/engine/player.mjs': 'Q2VbnyuEfbMcM6nEZU0S89Yv3LvYASVYJJ/HFfpRqOQ=',
  'assets/figures/engine/scene.mjs': 'aDgfqgBHZFU0KFnKwu6uko+JBeIDzMdIzZqmOexGDWk=',
  'assets/figures/engine/sheet.mjs': '3rSpqvBZDJCqIlQXE6F6fDe+VS5W3xUsn/CPS1Z2Qsg=',
  'assets/figures/engine/space.mjs': 'C9BzvlBGWQDw0h74viAFM9KMXLe3PcxHzBKgk6C62ck=',
  'assets/figures/figures.css': 'HcRp0kvpLoSIa2Y9yUTTp+PBrxBiCG+UF4LvIL3EPDs=',
  'assets/figures/hull.mjs': 'OlJKWgCpZYatQDqSNiv/S/apTXPJ6PhGj14xq2i6F0w=',
  'assets/figures/immunity/contradiction.mjs': 'HK/EUztcDYpYNbU3gjTz823G2vH1IISZQ+iBUOnEPaw=',
  'assets/figures/immunity/cost.mjs': 'KmAFiGc/ZxBs98HGVtB8CWvGD70wuUN6aT39ePCNKew=',
  'assets/figures/immunity/danger.mjs': '0YJvZMvFVEE8anBeTBjLFW8ECyb6wNvHdvC3nIza79A=',
  'assets/figures/immunity/holes.mjs': 'hUDWMnp6cCaxWiODZ6g2Q3M4En0Z40i8+MvMUEXf6e4=',
  'assets/figures/immunity/matching.mjs': 'qRLqmvlRlx8AEjKtTRuhxcs2CJhTVefq4KTYjj8xGFo=',
  'assets/figures/immunity/maturation.mjs': 'rx8vW+YD93ys3E95vkTM2yBM0xurZHzAwxEeltyfajA=',
  'assets/figures/immunity/ship.mjs': 'aSiNfgCCjfXzTsQKEo84c9MIfhMStkF++0u9mjt9O2o=',
  'assets/figures/immunity/space.mjs': 'CODfckl/VQkRJiRz/IMiGmoO6nv65YZdXgb/ZhT+Vzo=',
  'assets/figures/immunity/template.mjs': 'TKZeOeM5HjH0QYLjPmRsWQqDcx04hs4eVbUJJ2UuXS4=',
  'assets/figures/immunity/window.mjs': 'tGD/0+fERWZjEOMyna66BPX4c8HKsC5y7xZ4+ircqxA=',
  'assets/figures/index.mjs': 'WNqr+1SiQlvt14BeSMzdkB5oi8KgXe7DC2fveQC5U6c=',
  'assets/figures/memory/balance.mjs': 'tQLHqyaIdHqIZJWWm3VtMNZcd+N0244l2GG6quOs3WM=',
  'assets/figures/memory/cycle.mjs': 'EC7fIdHnae0ZSz40wPzfNY61PDV4jkGe/O7xBka5UjE=',
  'assets/figures/memory/frontier.mjs': 'xWOC2N0DQP62wsovCNBo3+cRLRambNw44yVs+tYjODM=',
  'assets/figures/memory/gaps.mjs': 'oZ0fSxOFHHhDO4jk8WB928L4KPHgc4kxjWXOUwx/vm0=',
  'assets/figures/memory/habit.mjs': 'fwU7+AiAAZ4Z395N/W5EGapUI7eEokCpDXGZSekFq80=',
  'assets/figures/memory/incidents.mjs': 'eE8xKyb9n9JMADT/p1eaXSJ+VRrjU+az5bIr9J56hwc=',
  'assets/figures/memory/islands.mjs': 'OPgqB6hkVkHUufCXBztjhK2hOAaVUX44ifX1OVBFKB4=',
  'assets/figures/memory/lives.mjs': 'NRBL1BsLL8FTAQV1ZQejCd+KVyx6sj+mccD1UvKpD2M=',
  'assets/figures/memory/measured.mjs': 'lsq1m4ELym/VqK9H6I0iSdLG2hRD7Lon3XNLC7m2t/4=',
  'assets/figures/memory/offices.mjs': 'e2ctjCENYp5aAcT8lQ1z6clDla/dlc8HNfU8hJNuUwg=',
  'assets/figures/memory/patience.mjs': 'P2DCku54V6ObAmmOrCKDUn1pim7KWUYqUSQ8/inFjMg=',
  'assets/figures/memory/recall.mjs': '6MS+to4QjUdiscy4+4LxWDaoWIYXvctpn5W5cqPl/gQ=',
  'assets/figures/memory/trial.mjs': 'SlUJjEtBCu7YKaPsjgQdMJvTCdQKxj8S2ScnimoWr0c=',
  'assets/figures/memory/watch.mjs': '7Yv4o+FFtM6uy3xxxCRMQN5/G+h2PIYZOaBbN971HV8=',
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
  'assets/home/home.mjs': 'E+zsV7IQOZaJ8g7zQ8YpAlnRN4InaOzDJLKtHtPgAGo=',
  'assets/images/icon-192.png': '4oOk4+UOPbfVwVKEhm24+XUOgot3k5ITiEeiiYq5mO0=',
  'assets/images/icon-512.png': 'bMhdBqoxIAlo4JXKs83GBAK4j4+SAQbxIQ2lb6ESivA=',
  'assets/images/mark.svg': '3Hua9XHYhheL7oh+BE74MhJbHjl9bvH4JDz2dobYUa4=',
  'assets/images/symbols.svg': 'oW8ayXl6qpMqrnagX+K/wA2nv6kG7031Ce+OX5ntAS4=',
  'assets/lab/editor.mjs': 'veBMcDDxP3j8sTy6Ck96FZ+DNRNPcjwplIqrWH6UC7E=',
  'assets/lab/guide.mjs': '3WHN+3ZDZLKYLPkKAhGbIq3B3bADECea5ED1GNG9Ls8=',
  'assets/lab/lab.css': 'vekoyDI/hyIZr7HPKL69H5P3btNHf30p0cGNZeddZfM=',
  'assets/lab/main.mjs': 'K7G6xfn3Ncfvy91uF4es1Tbds3wqLwxnMFitD2YTxGs=',
  'assets/lab/sharing.mjs': '63p+9YzrJ52/vfyl0M4ijwTnpCYO0yDqoFOIlm49Ryc=',
  'assets/lab/shelf.mjs': 'OfXaIuhBchybSOo+lNhTWl+g/0ZVCYJ+0pZ57MNUPCc=',
  'assets/machine/axes.mjs': '1Y0NBrTsazvcC9+tttU1D2QbymNDXcxXX41Hfa8LSis=',
  'assets/machine/controls.mjs': 'ypS2v231HVcD6nrJzXQpW/DbkbAPCvfVJtIj/C8tjnc=',
  'assets/machine/curve.mjs': 'GNmqUxoVRcf449E+cIlpCaEbzOMbIV0Ie/pT6vCKR5A=',
  'assets/machine/film.mjs': '/005xEIYPKb/6mL4Yq7WGWDGSGQVS6L/kbJW2CK9fYY=',
  'assets/machine/machine.css': 'Yxk97gWBw751goghmy5A3iiiq4PnYNa0J2a7XkVzcMc=',
  'assets/machine/machine.mjs': 'Vh8BNx+7rtpmN4Hsr9TAUM4tPDK0/HdgMcLe6Mq34fs=',
  'assets/machine/map.mjs': 'BCbju+Pi+dzlrKs53V727e/2iLfVpWTfqkTvvZU98Fo=',
  'assets/machine/office.mjs': '5PHfa8nb/CLVhLLptzsPOr7Q91SUzh4YjaN35Mfnsp4=',
  'assets/machine/phase.mjs': 'E/tKg4H2d/n+F6M8vQ0TXJVnh06YB3qx0jtOdopsBSU=',
  'assets/machine/repertoire.mjs': 'AOtP0r8XzLppHf9dGV7E5q+uNgjUoP6p6SzO09Dfjxo=',
  'assets/machine/results.mjs': '2U1KxXY2R/qdtdDjGXwxMLptmItN7woefke98SNePVE=',
  'assets/machine/ring.mjs': 'FQdxBnZnMGgm9JJW3EPdkiKxnGDypWji1OWxizlpbEw=',
  'assets/machine/steps.mjs': 'o662S4YVskOjD03DgByh6Xg5nO39E6XutvY8CQhjFyA=',
  'assets/machine/story.mjs': 'Rkan8SpKgaJNUbddPmj8D9gXNc3OxDuhBJZUB8IwuKA=',
  'assets/machine/strip.mjs': 'ba610PqdhU10NPt8hLEmtky2rsgvaRCI9SOzg9DUC4Y=',
  'assets/machine/time.mjs': 'mz9xFaY7DfJiumSY3s6ux0IFcoD9YD4DdNRVDpxT5D0=',
  'assets/system/budget.mjs': 'dvqb1GvO03QHGm/bRfS99jI6Mwn2BDdbDiepLwaZbUs=',
  'assets/system/compile.mjs': 'r/wYX/fCTRbuLGsjNXV/4zGwWmZWw8iLEN2+6eS0JGs=',
  'assets/system/demands.mjs': 'w1mLJjvY891NcjDpOD7U+KHOi7w/WcCgUVhphsoB3PY=',
  'assets/system/expressions.mjs': 'AchOITCdXMt+EHaeNvB8DdMRu/RXjvgEt0ZAqF6II08=',
  'assets/system/functions.mjs': 'NdJ/sBI/Hla7YmovEbKusCa/uz9zv2hLdR+erlx/36U=',
  'assets/system/loop.mjs': 'IOaggF+HDePrkHNsRnb85jM/nl99J+aHiInK+R44m8A=',
  'assets/system/network-functions.mjs': 'X74p6K8w9k+kzBC54YQs3Fcf2Pw4DNO6NTqnTUN+uDM=',
  'assets/system/network.mjs': 'ZNnfsRtnNrIsTRN1XZ4APFaGccaGM+KOqR/RHvQImv4=',
  'assets/system/office-functions.mjs': 'PfvAphqLoUqiygZgj+TJa1WFY9wFeauc3SJoy0BOULU=',
  'assets/system/office.mjs': 'VkyJtdGPYSe7LhRoCWyyt1fPrF5wszulKa0XLwGh62c=',
  'assets/system/outbreak.mjs': 'BnF6R1oV6qlzYtVbWWDzWBvv6JDuIUanvX6AwhdLYAw=',
  'assets/system/random.mjs': 'OUxkq3eZkyFal6/h7DGWqJ7OIc/Fm10vCn3SMlnLB2Y=',
  'assets/system/run.mjs': 'jjNvskA0r5OgcLbvu6FZ5mX2W7DaT5VBLB1LxSjx/HQ=',
  'assets/system/string-functions.mjs': 'eWW/5iW7muaKf3aGnOr9z9xo8pidWA+Cla5eAPTqB6k=',
  'assets/system/strings.mjs': '9MfaL7q6w76+L1ElPixOwv93Dk4YKvW5pXeX49Xfr6I=',
  'assets/system/values.mjs': 'OIOJLWKzbQm6xiTmZZV6o+QjLDIaFZimPt+OCQvKMnE=',
  'assets/system/words.mjs': 'keyLps+sMXAmlaLtYhNODtzkGH8Yk3X94XyG7Q/b830=',
  'contagio/index.html': 'tXzAQimrLXp0b4ZOYu3aKVm7Ddl/wHPAqvtMG4SPxwI=',
  'content/en/chapters/04-proprio.md': 'jjmLmIiZ38Aq5UryE3r/dhavdQEX9O6oda+hrXJXG9w=',
  'content/en/chapters/05-contagio.md': '+xirbrsIkEEDhieEDzisuW9wpVMM46sXQ3TibTJipu0=',
  'content/en/chapters/06-artificiale.md': 'jUPe4B5qlSA11nDb42rDmTULqsk9GgVRhI52/h7MQgc=',
  'content/en/guida.md': 'Kk4FjJeBB3jzoI10UK7agSZfH9/4XV+bmJAIdCBYyt0=',
  'content/it/chapters/04-proprio.md': 'h15q5tlrkA3X60+cSYJbOMepSbLQe53g2cEeqCvGvC0=',
  'content/it/chapters/05-contagio.md': 'u2ENKtTqccOvLUqJ4SmGgvpvX74pq42ADdQF1GWSSf8=',
  'content/it/chapters/06-artificiale.md': 'iRRL75XO3U6YxpddChK1Icurh+RPIX9cSN6kWCH9Xkg=',
  'content/it/guida.md': 'xu1JCKzTXhsII5QgJykl92LTLQC9i7GudblrqZaxQqE=',
  'crediti.html': 'C5+vQc9TQCLz049UFt7qo9MHPZd0YmeUhO2XvcnRaw0=',
  'en/artificiale/index.html': 'n2uQLh9H2dNaAJcGStg3LfhkPZSKEgIdThzqQ93fRo4=',
  'en/contagio/index.html': 'Pc5qT2bktPab1GGjfhNyG/2d7dwxCl/BXY3vHnh136E=',
  'en/credits.html': '85bhs9rPp4GqcICul6+QOss5vJZKtlpLdetE8bXPqnM=',
  'en/index.html': 'ntyRmSNaRZfBCwLV1KRyZiK/Z3Ri6Utz1SzEGzMPXL4=',
  'en/lab.html': 'jMDtv5zUlelAvfbghck0f93cE7vJz3p6oxsYCc6Cfg4=',
  'en/manifest.webmanifest': '1slbvzgTc8frdPli2yNf0AdeNC6ZoezLt6E33tXGj6Q=',
  'en/proprio/index.html': 'j4teODRXR7lddZZSq7P+a7wIqrggYANb/PYqXXhc8P0=',
  'index.html': 'F0BVYUxGLlAChdHfYUhtXzUDRCWO3igvtaDd6ouj8C8=',
  'lab.html': 'RyQPmeC5r3beBx1btWO12bH0LvkzTQgHrUbWFPMzHvA=',
  'manifest.webmanifest': 'g94ESvPiyCBBzlpBjMbBNVmNCWOOZ+aCgyC2OgfBFWc=',
  'proprio/index.html': '0agexoA4WkFSrz/1FI+/oqTrx5aDfGDMNUUMczwkd3w=',
};
