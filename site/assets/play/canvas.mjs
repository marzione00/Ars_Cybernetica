// The canvases of the laboratories: their size on a sharp screen, the colours of the theme, the point under a finger.

/** Gives a drawing its size, in pixels of the page; its pen counts in them, whatever the screen. */
export function sharpen(width, height, ...canvases) {
  const sharp = Math.min(2, devicePixelRatio || 1);
  for (const canvas of canvases) {
    canvas.width = Math.round(width * sharp);
    canvas.height = Math.round(height * sharp);
    canvas.getContext('2d').setTransform(sharp, 0, 0, sharp, 0, 0);
  }
}
/** The colours that the style sheets give to a canvas, by the name of their property. */
export function colours(canvas) {
  const style = getComputedStyle(canvas);
  return name => style.getPropertyValue(name).trim();
}
/** What a view has under the pointer: view.canvas, view.width in its own pixels, view.under(x, y). */
export function pointed({ canvas, width }, { clientX, clientY }) {
  const box = canvas.getBoundingClientRect();
  const scale = width / box.width;
  return [(clientX - box.left) * scale, (clientY - box.top) * scale];
}
