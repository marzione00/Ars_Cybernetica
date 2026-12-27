// The lamps among the trees, drawn on a canvas: globes of sea water, lit or not, and the glances that join them. When a
// lamp changes, a spark runs towards those that watch it.

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const SQUASH = 0.62; // the ground is seen from the side
const SPARKS = 260; // no more than these at once

export class Wood {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.chosen = null;
  }
  /** Prepares the drawing of a network in so many pixels of width. */
  fit({ watched }, width) {
    const n = watched.length;
    const height = Math.round(width * (width < 520 ? 0.92 : 0.66));
    const sharp = Math.min(2, devicePixelRatio || 1);
    this.canvas.width = Math.round(width * sharp);
    this.canvas.height = Math.round(height * sharp);
    this.pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    Object.assign(this, { width, height, n, watched });
    const flat = height / width / SQUASH; // how far the ground reaches in depth, against its width
    this.size = Math.min(17, Math.max(5.5, width / (3.4 * Math.sqrt(n) + 6)));
    this.spots = Array.from({ length: n }, (_, i) => {
      const far = Math.sqrt((i + 0.6) / n) * (width / 2 - this.size * 2.4);
      const angle = i * GOLDEN + 0.6;
      return [
        width / 2 + far * Math.cos(angle),
        height * 0.53 + far * Math.sin(angle) * SQUASH * Math.min(1.25, flat),
      ];
    });
    this.behind = this.spots.map((_, i) => i).sort((a, b) => this.spots[a][1] - this.spots[b][1]);
    this.dress();
  }
  dress() {
    const style = getComputedStyle(this.canvas);
    const colour = name => style.getPropertyValue(name).trim();
    for (const name of ['glow', 'glass', 'rim', 'post', 'glance', 'wrong', 'calm', 'mark', 'ink'])
      this[name] = colour(`--${name}-of-lamp`);
  }
  /** The lamp under a point, or null. */
  under(x, y) {
    let [best, least] = [null, Math.max(20, this.size * 1.7)];
    this.spots.forEach(([a, b], i) => {
      const far = Math.hypot(a - x, b - this.size * 1.5 - y);
      if (far < least) [best, least] = [i, far];
    });
    return best;
  }
  globe(i) {
    const [x, y] = this.spots[i];
    return [x, y - this.size * 1.6];
  }
  /** The way of a glance, from the lamp that is watched to the one that watches: a point on it, for a share of the way. */
  along(from, to, share) {
    const [[a, b], [c, d]] = [this.globe(from), this.globe(to)];
    const [mx, my] = [(a + c) / 2 + (d - b) * 0.16, (b + d) / 2 - (c - a) * 0.16];
    const [p, q] = [1 - share, share];
    return [p * p * a + 2 * p * q * mx + q * q * c, p * p * b + 2 * p * q * my + q * q * d, mx, my];
  }
  /** scene: before and now, the states; twin, what they would have been; calm: which lamps no longer change. */
  draw(scene, progress = 1) {
    const { pen, width, height } = this;
    pen.clearRect(0, 0, width, height);
    this.glances();
    if (progress < 1) this.sparks(scene, progress);
    for (const i of this.behind) this.lamp(i, scene, progress);
  }
  glances() {
    const { pen, watched, chosen } = this;
    const line = (from, to) => {
      const [x, y] = this.globe(from);
      const [, , mx, my] = this.along(from, to, 0);
      pen.moveTo(x, y);
      pen.quadraticCurveTo(mx, my, ...this.globe(to));
    };
    const all = watched.reduce((sum, list) => sum + list.length, 0);
    pen.strokeStyle = this.glance;
    pen.lineWidth = 1;
    pen.globalAlpha = Math.max(0.1, Math.min(0.5, 30 / all));
    pen.beginPath();
    watched.forEach((list, to) => list.forEach(from => line(from, to)));
    pen.stroke();
    pen.globalAlpha = 1;
    if (chosen === null) return;
    // Those that the chosen lamp watches, whole; those that watch it, dashed.
    for (const [dash, pairs] of [
      [[], watched[chosen].map(from => [from, chosen])],
      [[4, 5], watched.flatMap((list, to) => (list.includes(chosen) ? [[chosen, to]] : []))],
    ]) {
      pen.setLineDash(dash);
      pen.strokeStyle = this.mark;
      pen.lineWidth = 1.8;
      pen.beginPath();
      for (const pair of pairs) line(...pair);
      pen.stroke();
    }
    pen.setLineDash([]);
  }
  sparks({ before, now }, progress) {
    const { pen, watched } = this;
    pen.fillStyle = this.glow;
    pen.beginPath();
    let left = SPARKS;
    watched.forEach((list, to) =>
      list.forEach(from => {
        if (before[from] === now[from] || left-- <= 0) return;
        const [x, y] = this.along(from, to, progress);
        pen.moveTo(x + 2, y);
        pen.arc(x, y, 2, 0, 7);
      }),
    );
    pen.fill();
  }
  lamp(i, { before, now, twin, calm }, progress) {
    const { pen, size } = this;
    const [x, y] = this.spots[i];
    const [, top] = this.globe(i);
    const light = before[i] + (now[i] - before[i]) * Math.min(1, progress * 1.6);
    const wrong = twin && twin[i] !== now[i];
    pen.strokeStyle = this.post;
    pen.lineWidth = Math.max(1.4, size * 0.2);
    pen.beginPath();
    pen.moveTo(x, y);
    pen.lineTo(x, top + size * 0.8);
    pen.stroke();
    pen.beginPath();
    pen.ellipse(x, y, size * 0.8, size * 0.32, 0, 0, 7);
    pen.fillStyle = calm?.[i] ? this.calm : this.post;
    pen.fill();
    if (light > 0.02) {
      const halo = pen.createRadialGradient(x, top, size * 0.2, x, top, size * 2.7);
      const colour = wrong ? this.wrong : this.glow; // #rrggbb: the same colour, without any strength, at the edge
      halo.addColorStop(0, colour);
      halo.addColorStop(1, colour + '00');
      pen.globalAlpha = 0.55 * light;
      pen.fillStyle = halo;
      pen.beginPath();
      pen.arc(x, top, size * 2.7, 0, 7);
      pen.fill();
      pen.globalAlpha = 1;
    }
    const body = () => {
      pen.beginPath();
      pen.arc(x, top, size, 0, 7);
    };
    body();
    pen.fillStyle = this.glass;
    pen.fill();
    pen.globalAlpha = light;
    pen.fillStyle = wrong ? this.wrong : this.glow;
    body();
    pen.fill();
    pen.globalAlpha = 0.35 + 0.5 * light;
    pen.fillStyle = '#ffffff';
    pen.beginPath();
    pen.ellipse(x - size * 0.34, top - size * 0.4, size * 0.26, size * 0.17, -0.6, 0, 7);
    pen.fill();
    pen.globalAlpha = 1;
    pen.lineWidth = wrong || i === this.chosen ? 2.6 : 1.2;
    pen.strokeStyle = i === this.chosen ? this.mark : wrong ? this.wrong : this.rim;
    body();
    pen.stroke();
    if (this.n <= 30) this.name(i, x, y);
  }
  name(i, x, y) {
    const { pen, size } = this;
    pen.fillStyle = this.ink;
    pen.font = `${Math.max(10, size * 0.72)}px "IBM Plex Mono", monospace`;
    pen.textAlign = 'center';
    pen.fillText(String(i + 1), x, y + size * 1.15);
  }
}
