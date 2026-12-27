// What a page remembers in the browser of the reader, and only there. The browser may refuse, and whoever reads a value
// must check it: nothing guarantees that it was written by this site as it is today.
const PREFIX = 'cybernetica-';

export function recall(name) {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + name));
  } catch {
    return null;
  }
}
export function remember(name, value) {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(value));
  } catch {
    /* it lasts until the page is closed */
  }
}
