// The copy of the site that works without a network: sw.js looks after it.
const ROOT = new URL('../../', import.meta.url).href;
export async function offline() {
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;
  try {
    await navigator.serviceWorker.register(ROOT + 'sw.js', { scope: ROOT });
  } catch {
    /* private browsing, or storage refused: the site goes on with the network */
  }
}
