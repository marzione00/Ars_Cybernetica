// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '0.5.1';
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
  'artificiale/index.html': 'gEuHTu62TGfeUi3CU28pG0pyjL3uw8oAVNfhZRSqc4k=',
  'assets/book/book.css': 'O9XaKKYAK3anHwt1ZtAlxzj7XEOtzynstbK4x2Ir2DE=',
  'assets/book/chapter.mjs': 'on/Pgu5CAlD1nqArz9bshTgEufx6vCJa8XD3cdgrifU=',
  'assets/book/chapters.mjs': 'SXNUPxBf7+F2jdrZcRHwbmj9QB6vCI/hjQ/Ks7EE+7M=',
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
  'assets/common/portal.mjs': 'IauB0DP8ViWzvf18y2DxCv7F4OrI9MQf/Bm+ntcNt18=',
  'assets/common/signature.css': 'AEwQjfhFJ/tBF+a8NRW7t/Uq9myzUy4HYalInXIOW2k=',
  'assets/common/texts-en.mjs': 'g7p4Ones/cS0RYPwVzUWz24fm+qbZan0YvoV3n/1qDw=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'mqafy5XVuYh1OxKvo/MkhnkEL7N+SVL9vVfAlgrUvtk=',
  'assets/common/theme.css': 'UvzYE0cgc51qZW1OxfEXnni3gx8v3/I7PiYhauDjqEw=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/chase/ground.mjs': 'Q4Qx/8KU+LFFQI78pkJW/3CMrnzyzrgdeDBoXrxH8og=',
  'assets/figures/chase/halt.mjs': 'UzBBFtGORniuHjFRjO+w9MnT82m6jSXZD/17ok29NNA=',
  'assets/figures/chase/heights.mjs': 'knGSfRxx8uRfhO9nP7MCZyn2KeifwtLUMeSchx6Zj9w=',
  'assets/figures/chase/links.mjs': 't9aJ2f5VxANUeMlnFvASNLhbTB7MMnJdXfS+qapHEJ4=',
  'assets/figures/chase/measured.mjs': 'wba//CTJjKKLdMqliDwT60l4FbdUOBWscvkhZ5YFY2s=',
  'assets/figures/chase/model.mjs': 'M8lz0LsWCWIjQxjPHA11Sty44eaI53T9xKGltx44GE0=',
  'assets/figures/chase/moves.mjs': '8mkWC1IZx1QjeDZ/0giJgISbXLiNob5CZ7N5apYY6yc=',
  'assets/figures/chase/orbit.mjs': 'T5f2t43+lImal7Gi8bZm0mVezUY+s589agtu7xvr19Y=',
  'assets/figures/chase/pair.mjs': 'GCkrOc0L4qwnuYDM0tr+GGUDiKKi2izA5TICxPZ6z5s=',
  'assets/figures/chase/pond.mjs': '1lw5E+zzvcN90W4lECcjTJL/Y1q7p1G9RCJZFdlJSus=',
  'assets/figures/chase/rewritten.mjs': '/wYjuMC0SxRCzbake23ZJX7pTMvhHav88V3Qutr55Ww=',
  'assets/figures/chase/runs.mjs': '0Ci2RNMk3GPvpXXlDD7gIBBZZDrc/Bvq+J1dmcSE0y0=',
  'assets/figures/chase/survival.mjs': 'QZ0cDNJUJAeQZnfJkmDiMfLuz5ae9yb+dhrZrLRpOio=',
  'assets/figures/chase/terrain.mjs': 'D5TkBslpm6T1cHhV3ZHY7See/gF0FO2opjP/A5yBM7Q=',
  'assets/figures/chase/windows.mjs': 'koiGibdmU9suCNEefY6lgwygTw6o5ag65Y21rXFe+Io=',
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
  'assets/figures/excess/brake.mjs': '1T3cFGrUBplULJ98viZQ2vT5M6r8k7c76SkCxyfmR60=',
  'assets/figures/excess/cold.mjs': 'eHEyGSPlyNxOQ4ijW9DBogidPB/LnRPvpJbEQiFu/AI=',
  'assets/figures/excess/hands.mjs': 'dgsLgxvElykbXE0px7Bj9+EtTczqhS0dEhVMjqKnJXM=',
  'assets/figures/excess/kindling.mjs': 'W7FLyHtAliRWlr4lvm9oy5mXUgjJqfUJWktRAghS8e4=',
  'assets/figures/excess/kitchens.mjs': '1+pRVUZI2EzbZxm3emiDGsOCIyVbbwHL6drUuXpmL5E=',
  'assets/figures/excess/loop.mjs': 'g2sJ/5sGVSlxGivg47Odl51R+JwMcXGkg42qUFdN9tI=',
  'assets/figures/excess/minutes.mjs': 'DBUdcVRYw1Aw+AlWESYD4p+5CNsJhLCXHI2/xyLbNBI=',
  'assets/figures/excess/model.mjs': 'B72VkHlk9nKU167ag2CQc4pnbzePbnGuykMBtmPggaE=',
  'assets/figures/excess/rarity.mjs': 'Wp+3mw9kPGg1emJWXKODhTfGP2t3Mbkk8zu0yvZFhZY=',
  'assets/figures/excess/spark.mjs': 'vqyqI4W4h12p4/W7aW2UIht8jI9uAfDI/Zkj7DMZ2ss=',
  'assets/figures/excess/valleys.mjs': 'J0hmAQUUMBXuurkkX+wGRtmNg2FQBGNlwWTmxg/1Nko=',
  'assets/figures/excess/waves.mjs': 'nWNSOfbbxveDp1kP6Tqjn3IdlSi8+ch9BE4DZj9vEpI=',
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
  'assets/figures/index.mjs': '+sb/fhBwUf2iqvLc8GtBBM52BPLWWjE30ib8M+TtjrU=',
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
  'assets/lab/main.mjs': 'fvZFljqYpnKi3vqRTsou+mJUlZexm6on/IO6WyHaJOk=',
  'assets/lab/sharing.mjs': '63p+9YzrJ52/vfyl0M4ijwTnpCYO0yDqoFOIlm49Ryc=',
  'assets/lab/shelf.mjs': 'OfXaIuhBchybSOo+lNhTWl+g/0ZVCYJ+0pZ57MNUPCc=',
  'assets/machine/axes.mjs': 'MDBoAZ/wXs291fYkYk7YzD0YHAJAcI7CCNdNmN/wZow=',
  'assets/machine/controls.mjs': 'ypS2v231HVcD6nrJzXQpW/DbkbAPCvfVJtIj/C8tjnc=',
  'assets/machine/curve.mjs': 'GNmqUxoVRcf449E+cIlpCaEbzOMbIV0Ie/pT6vCKR5A=',
  'assets/machine/film.mjs': 'XZK1szAXOpD6BXEwP4Tt+N6vRqNO/1pVkWiNvfXjFLE=',
  'assets/machine/machine.css': 'Uy14iL2lEgQSFmfh7SIYASi5eSBSUpp2tjIggQy0c6U=',
  'assets/machine/machine.mjs': 'GWSVZCn6KYGzikgt9QIFNLwuq8/y4OnYWSwusVbrs2k=',
  'assets/machine/map.mjs': 'BCbju+Pi+dzlrKs53V727e/2iLfVpWTfqkTvvZU98Fo=',
  'assets/machine/office.mjs': '5PHfa8nb/CLVhLLptzsPOr7Q91SUzh4YjaN35Mfnsp4=',
  'assets/machine/phase.mjs': 'E/tKg4H2d/n+F6M8vQ0TXJVnh06YB3qx0jtOdopsBSU=',
  'assets/machine/race.mjs': '7pnVl/abeQeSpXLh1IoP3gT7m7cb3fqnyY7tRdOz2+c=',
  'assets/machine/repertoire.mjs': '3z6Ceek4TT5RKxNaqobRBTDn8mSM0c7tX97vUbb64/E=',
  'assets/machine/results.mjs': '2U1KxXY2R/qdtdDjGXwxMLptmItN7woefke98SNePVE=',
  'assets/machine/ring.mjs': 'FQdxBnZnMGgm9JJW3EPdkiKxnGDypWji1OWxizlpbEw=',
  'assets/machine/steps.mjs': 'o662S4YVskOjD03DgByh6Xg5nO39E6XutvY8CQhjFyA=',
  'assets/machine/story.mjs': '50yBIQKdnD8eUnonAtJXChRZIcycp6HXRhVgivvUe1I=',
  'assets/machine/strip.mjs': 'ba610PqdhU10NPt8hLEmtky2rsgvaRCI9SOzg9DUC4Y=',
  'assets/machine/time.mjs': 'mz9xFaY7DfJiumSY3s6ux0IFcoD9YD4DdNRVDpxT5D0=',
  'assets/system/budget.mjs': 'ekAbthdwr2uEbJvEuaeVGIUb7t8teC26MADVnzRnTi0=',
  'assets/system/compile.mjs': 'r/wYX/fCTRbuLGsjNXV/4zGwWmZWw8iLEN2+6eS0JGs=',
  'assets/system/demands.mjs': 'w1mLJjvY891NcjDpOD7U+KHOi7w/WcCgUVhphsoB3PY=',
  'assets/system/expressions.mjs': 'AchOITCdXMt+EHaeNvB8DdMRu/RXjvgEt0ZAqF6II08=',
  'assets/system/functions.mjs': 'Dc12iqXdVQCV6NTXS8EB/x0x2y3fGoKfYJVJB1JO9JQ=',
  'assets/system/loop.mjs': 'IOaggF+HDePrkHNsRnb85jM/nl99J+aHiInK+R44m8A=',
  'assets/system/network-functions.mjs': 'X74p6K8w9k+kzBC54YQs3Fcf2Pw4DNO6NTqnTUN+uDM=',
  'assets/system/network.mjs': 'ZNnfsRtnNrIsTRN1XZ4APFaGccaGM+KOqR/RHvQImv4=',
  'assets/system/office-functions.mjs': 'PfvAphqLoUqiygZgj+TJa1WFY9wFeauc3SJoy0BOULU=',
  'assets/system/office.mjs': 'VkyJtdGPYSe7LhRoCWyyt1fPrF5wszulKa0XLwGh62c=',
  'assets/system/outbreak.mjs': 'BnF6R1oV6qlzYtVbWWDzWBvv6JDuIUanvX6AwhdLYAw=',
  'assets/system/race-functions.mjs': 'XEiChDVH/XEFCoi0FazslTNOz1fuOkp36tg30LY+TkU=',
  'assets/system/race.mjs': '451mh4UMaal0EL+GLlQZzLAn43JtLLJk8/Av03xjAzY=',
  'assets/system/random.mjs': 'OUxkq3eZkyFal6/h7DGWqJ7OIc/Fm10vCn3SMlnLB2Y=',
  'assets/system/run.mjs': 'jjNvskA0r5OgcLbvu6FZ5mX2W7DaT5VBLB1LxSjx/HQ=',
  'assets/system/string-functions.mjs': '6NDsw2O5mpBefd5m/vtPBR5onyXz47wGki9zz41zoaQ=',
  'assets/system/strings.mjs': '9MfaL7q6w76+L1ElPixOwv93Dk4YKvW5pXeX49Xfr6I=',
  'assets/system/values.mjs': 'fLLkUd+zm0I4WSaLZF/64VAL0izEiLZB8Mhu9WVUYfI=',
  'assets/system/versions.mjs': 'vaEVX62XjHf2U191GU3Dwa7Ru8mxJae7k7Y0EyEnsEQ=',
  'assets/system/words.mjs': 'keyLps+sMXAmlaLtYhNODtzkGH8Yk3X94XyG7Q/b830=',
  'autoimmunita/index.html': 'W7nRx21wHb8ip0uRa5sM/pQ1qAs6/PMfga6QzHJuYZM=',
  'coevoluzione/index.html': 'eLFlr7+8tb5kDFsY9Pekq+WrqCk1v7enaueMkbBvrWk=',
  'contagio/index.html': 'IdPocGFmagW761UOQuuIx7VEtA5gaHaKALf5FPoJJhQ=',
  'content/en/chapters/04-proprio.md': 'jjmLmIiZ38Aq5UryE3r/dhavdQEX9O6oda+hrXJXG9w=',
  'content/en/chapters/05-contagio.md': '+xirbrsIkEEDhieEDzisuW9wpVMM46sXQ3TibTJipu0=',
  'content/en/chapters/06-artificiale.md': 'jUPe4B5qlSA11nDb42rDmTULqsk9GgVRhI52/h7MQgc=',
  'content/en/chapters/07-autoimmunita.md': 'ZoOAG5jcoL1MF8p6QScXV5U/cvYYLIzz29gkra8wJl4=',
  'content/en/chapters/08-coevoluzione.md': '9Pdj+9OwERP2RHfM7IOaifFlnD/T64BcpeqF5EjUb/g=',
  'content/en/guida.md': 'OyOQcRvDVaiWN30XNv7N7nVmudU+SbPakjTKt7H4ySI=',
  'content/it/chapters/04-proprio.md': 'h15q5tlrkA3X60+cSYJbOMepSbLQe53g2cEeqCvGvC0=',
  'content/it/chapters/05-contagio.md': 'u2ENKtTqccOvLUqJ4SmGgvpvX74pq42ADdQF1GWSSf8=',
  'content/it/chapters/06-artificiale.md': 'iRRL75XO3U6YxpddChK1Icurh+RPIX9cSN6kWCH9Xkg=',
  'content/it/chapters/07-autoimmunita.md': 'lerZOLnyDcLwoOSd12jD5OBfrY33eBtftAS50Nwbzqw=',
  'content/it/chapters/08-coevoluzione.md': 'PLNDWplgiuwYDM5kscvoQU4dZ1SrnGGIH5hfotzM9zE=',
  'content/it/guida.md': 'X18PW22PTqu0TIE0IcSNghJxww6uVXh1exTGBgRtZ7o=',
  'crediti.html': '1SE/hdUD3zIwep3grL4+fQZKB1izAwNFWfIGGvsIRTw=',
  'en/artificiale/index.html': 'LBEYrWxi1Lt0ci+Kgwxa4NSycHX1mEWHrWm20XkZ0B4=',
  'en/autoimmunita/index.html': 'Ci94VhXWU+9ODV1Wii+/pKHPICsmBYRzhdtLx9SnsdU=',
  'en/coevoluzione/index.html': 'nnjWqwvf1M/KitOXfUYJXCf3L7A8HxsTlIdEN9jdIEg=',
  'en/contagio/index.html': 'lF/YpgN5hqlqJjc06SzPW9n/KF/PXDlK9oxhbcynWao=',
  'en/credits.html': 'tLsao9qUOgu656dhlyvXntDFtUoTCE+gUAjzfVT6IEQ=',
  'en/index.html': 'gRqjjrR6QUG5XOiFc3+hlAlKIkDGNQknFwy8EpaABlw=',
  'en/lab.html': 'nh5m1h0CQHRqkOiu1IOxoW0IZl9csAYmILE3fopVqJA=',
  'en/manifest.webmanifest': '1slbvzgTc8frdPli2yNf0AdeNC6ZoezLt6E33tXGj6Q=',
  'en/proprio/index.html': 'az7QL2mF8Dfr5YH70gfJS8TJYoKEj4lBl/mL3xmbOu0=',
  'index.html': 'Ly95nMWoCIq0xGdjC/m/krcP1fX7CkaIXZ5LoXk523Q=',
  'lab.html': 'qVNnmxvhVTCz2+68SAuD2q3Q8gc4WwDo+5pBDtGF6hY=',
  'manifest.webmanifest': 'g94ESvPiyCBBzlpBjMbBNVmNCWOOZ+aCgyC2OgfBFWc=',
  'proprio/index.html': 'PGZEmm6BgHEBfnc6/mOBnt8a93bEU7gTIuRg+ejA84I=',
};
