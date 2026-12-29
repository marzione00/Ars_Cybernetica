"""Draws site/assets/images/symbols.svg: python3 tools/symbols.py

Every symbol is a small isometric scene in a square of 64: x goes down to the right, y down to the left, z up.
The shapes follow the symbols of SistemiLab and of Ars Programmandi, the colours are those of this site.
"""

import re
from math import cos, pi, sin, sqrt
from pathlib import Path

DARK, LOW, MID, HIGH, AMBER, LIT = '#101a14', '#17301f', '#235c3b', '#3f9a66', '#c9973f', '#7ff0ac'
C, S = sqrt(3) / 2, 0.5


class Scene:
    def __init__(self, scale=1.0, centre=(32, 34)):
        self.k, self.c, self.out = scale, centre, []

    def at(self, x, y, z=0):
        return (self.c[0] + (x - y) * C * self.k, self.c[1] + ((x + y) * S - z) * self.k)

    def path(self, points, close=True, fill='none', **more):
        d = (
            'M'
            + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in (self.at(*p) for p in points))
            + ('Z' if close else '')
        )
        extra = ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in more.items())
        self.out.append(f'<path d="{d}"' + (f' fill="{fill}"' if fill != 'none' else '') + extra + '/>')

    def line(self, *points, **more):
        self.path(points, close=False, **more)

    def box(self, x, y, z, w, d, h, top=MID, left=DARK, right=LOW):
        self.path([(x, y + d, z), (x + w, y + d, z), (x + w, y + d, z + h), (x, y + d, z + h)], fill=left)
        self.path([(x + w, y, z), (x + w, y + d, z), (x + w, y + d, z + h), (x + w, y, z + h)], fill=right)
        self.path([(x, y, z + h), (x + w, y, z + h), (x + w, y + d, z + h), (x, y + d, z + h)], fill=top)

    def ring(self, x, y, z, r, plane='xy', fill='none', turn=(0, 1), **more):
        pts = []
        for i in range(37):
            a = 2 * pi * (turn[0] + (turn[1] - turn[0]) * i / 36)
            u, v = r * cos(a), r * sin(a)
            pts.append({'xy': (x + u, y + v, z), 'xz': (x + u, y, z + v), 'yz': (x, y + u, z + v)}[plane])
        self.path(pts, close=turn == (0, 1), fill=fill, **more)

    def ball(self, x, y, z, r, fill=DARK, **more):
        a, b = self.at(x, y, z)
        extra = ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in more.items())
        self.out.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="{r * self.k:.1f}" fill="{fill}"{extra}/>')

    def arrow(self, a, b, size=3.4, **more):
        (x0, y0), (x1, y1) = self.at(*a), self.at(*b)
        n = sqrt((x1 - x0) ** 2 + (y1 - y0) ** 2)
        u, v = (x1 - x0) / n, (y1 - y0) / n
        bx, by = x1 - u * size, y1 - v * size
        extra = ''.join(f' {k.replace("_", "-")}="{w}"' for k, w in more.items())
        self.out.append(f'<path d="M{x0:.1f} {y0:.1f}L{bx:.1f} {by:.1f}" stroke-width="2"{extra}/>')
        self.out.append(
            f'<path d="M{x1:.1f} {y1:.1f}L{bx - v * size * 0.55:.1f} {by + u * size * 0.55:.1f}'
            f'L{bx + v * size * 0.55:.1f} {by - u * size * 0.55:.1f}Z" fill="{LIT}"/>'
        )


def frame(drawn):
    """The smallest square that holds the whole drawing, never smaller than 56."""
    xs, ys = [], []
    for piece in drawn:
        if piece.startswith('<circle'):
            x, y, r = (float(v) for v in re.search(r'cx="(\S+)" cy="(\S+)" r="(\S+)"', piece).groups())
            points = [(x - r, y - r), (x + r, y + r)]
        else:
            path = re.search(r' d="([^"]*)"', piece).group(1).split('A')[0]
            points = [(float(a), float(b)) for a, b in re.findall(r'(-?[\d.]+) (-?[\d.]+)', path)]
        xs += [x for x, _ in points]
        ys += [y for _, y in points]
    side = max(max(xs) - min(xs), max(ys) - min(ys), 50) + 6
    return f'{(min(xs) + max(xs) - side) / 2:.1f} {(min(ys) + max(ys) - side) / 2:.1f} {side:.1f} {side:.1f}'


DASH = {'stroke_dasharray': '1.5 2'}


def regolatore():
    # The governor of Watt: a shaft, two arms, two balls that rise when it turns faster.
    s = Scene(centre=(32, 44))
    s.ring(0, 0, 0, 17, fill=DARK)
    s.box(-2.5, -2.5, 0, 5, 5, 38, top=HIGH, left=LOW, right=MID)
    for side in (-1, 1):
        s.line((0, 0, 36), (15 * side, -15 * side, 20))
        s.line((0, 0, 14), (7.5 * side, -7.5 * side, 28))
        s.ball(15 * side, -15 * side, 20, 5.4, fill=AMBER)
    s.ring(0, 0, 14, 6)
    return s


def omeostato():
    # The homeostat of Ashby: four boxes, each with its needle, all connected.
    s = Scene(centre=(32, 36))
    places = [(-20, -20), (6, -20), (-20, 6), (6, 6)]
    for x, y in ((-13, -13), (13, -13)):
        s.line((x, y, 0), (-x if x < 0 else -x, 13, 0), **DASH)
    for i, (x, y) in enumerate(places):
        s.box(x, y, 0, 14, 14, 9, top=AMBER if i == 3 else MID)
        s.line((x + 7, y + 7, 9), (x + 7 + (5 if i % 2 else -5), y + 7, 17))
    return s


def rete():
    # A Boolean network: nodes on or off, with the arcs that join them.
    s = Scene(centre=(32, 32))
    nodes = [(-20, -6), (-8, 18), (4, -20), (20, -6), (14, 16), (0, 0)]
    for a, b in ((0, 5), (1, 5), (2, 5), (3, 5), (4, 5), (0, 1), (2, 3), (3, 4)):
        s.line((*nodes[a], 0), (*nodes[b], 0))
    for i, (x, y) in enumerate(nodes):
        s.ball(x, y, 0, 5, fill=(LIT, DARK, MID, LIT, DARK, AMBER)[i])
    return s


def scudo():
    # A string of the register and a detector that agrees with part of it.
    s = Scene(centre=(32, 34))
    for i, (a, b) in enumerate(((1, 0), (0, 1), (1, 1), (0, 0), (1, 1), (1, 1), (0, 0), (1, 0))):
        hot = 2 <= i <= 6
        s.box(-28 + 7 * i, -12, 0, 6, 8, 12 if a else 3, top=AMBER if hot else MID)
        s.box(-28 + 7 * i, 6, 0, 6, 8, 12 if b else 3, top=AMBER if hot else MID)
    return s


def contagio():
    # Machines in a network; the infection starts from the one in the middle.
    s = Scene(centre=(32, 34))
    ring = [(22 * cos(2 * pi * i / 6), 22 * sin(2 * pi * i / 6)) for i in range(6)]
    for i, (x, y) in enumerate(ring):
        s.line((0, 0, 3), (x, y, 3))
        s.line((x, y, 3), (*ring[(i + 1) % 6], 3), **DASH)
    for i, (x, y) in enumerate(ring):
        s.box(x - 5, y - 5, 0, 10, 10, 6, top=AMBER if i in (0, 4) else MID)
    s.box(-6, -6, 0, 12, 12, 10, top=AMBER)
    return s


def rilevatore():
    # The life of a detector: it matures, it serves, it is replaced.
    s = Scene(centre=(32, 36))
    s.ring(0, 0, 0, 24, fill=DARK)
    s.ring(0, 0, 0, 24, turn=(0.05, 0.8), stroke=LIT, stroke_width=2)
    for i, (h, top) in enumerate(((4, MID), (10, HIGH), (17, AMBER), (3, LOW))):
        a = 2 * pi * (i + 0.5) / 4
        s.box(16 * cos(a) - 4, 16 * sin(a) - 4, 0, 8, 8, h, top=top)
    return s


def errore():
    # A shield that is broken from the inside.
    s = Scene(centre=(32, 40))
    s.box(-20, -4, 0, 16, 8, 30, top=MID)
    s.box(6, -4, 0, 16, 8, 30, top=MID)
    s.box(-4, 6, 0, 9, 9, 9, top=AMBER)
    s.arrow((0, 6, 14), (0, -22, 14))
    return s


def corsa():
    # Two curves of steps that rise together.
    s = Scene(centre=(32, 42))
    for i in range(5):
        s.box(-26 + 10 * i, -10, 0, 9, 8, 5 + 6 * i, top=MID)
        s.box(-26 + 10 * i, 4, 0, 9, 8, 2 + 6 * i, top=AMBER)
    return s


def cellula():
    # A cell seen from above, with its nucleus and two old guests.
    s = Scene(centre=(32, 34))
    s.ring(0, 0, 0, 27, fill=DARK)
    s.ring(0, 0, 2, 27)
    s.ring(-3, -4, 3, 10, fill=MID)
    s.ring(-3, -4, 6, 4, fill=HIGH)
    for x, y in ((14, 8), (-12, 15), (12, -16)):
        s.box(x - 5, y - 2.5, 1, 10, 5, 5, top=AMBER)
    return s


def isolotti():
    # Three islets in the sea, two of them inhabited.
    s = Scene(centre=(32, 36))
    s.ring(0, 0, -6, 29, stroke_dasharray='4 3')
    for x, y, r, z, live in ((-11, -11, 10, 9, True), (13, -4, 8, 5, False), (-3, 14, 9.5, 7, True)):
        rim = [(x + r * cos(pi * (2 * j + 1) / 6), y + r * sin(pi * (2 * j + 1) / 6)) for j in range(6)]
        for (a, b), fill in (((5, 0), LOW), ((0, 1), DARK), ((1, 2), DARK)):
            s.path([(*rim[a], z), (*rim[b], z), (*rim[b], -6), (*rim[a], -6)], fill=fill)
        s.path([(*p, z) for p in rim], fill=HIGH if live else LOW)
        for dx, dy in ((-3, -1), (3, 2)) if live else ():
            s.ball(x + dx, y + dy, z + 2, 2.6, fill=AMBER)
    return s


def inseguimento():
    # A prey and a predator on the same closed course, one behind the other.
    s = Scene(centre=(32, 34))
    s.ring(0, 0, -2, 28, fill=DARK)
    s.ring(0, 0, 0, 28)
    s.ring(0, 0, 0, 17, fill=MID, stroke_width=1.2)
    s.ring(0, 0, 0, 22.5, turn=(0.02, 0.6), stroke=LIT, stroke_width=2)
    s.ball(0, 0, 2, 2.4, fill=HIGH)
    s.ball(22.5 * cos(2 * pi * 0.62), 22.5 * sin(2 * pi * 0.62), 3, 4.2, fill=HIGH)
    s.ball(22.5, 0, 3, 5, fill=AMBER)
    return s


def successione():
    # Three steps of a slope: a bare one, one with a plant, one with a tree.
    s = Scene(centre=(32, 46))
    s.box(-26, -10, 0, 17, 22, 5, top=DARK)
    s.box(-9, -10, 0, 17, 22, 10, top=LOW)
    s.box(8, -10, 0, 17, 22, 15, top=MID)
    s.ball(-17, 1, 6, 2.2, fill=AMBER)
    for dx, dy in ((-4, 2), (4, -2), (0, -5)):
        s.line((0, 1, 10), (dx, 1 + dy, 18), stroke=LIT, stroke_width=1.6)
    s.line((17, 1, 15), (17, 1, 27))
    s.ball(17, 1, 32, 8, fill=HIGH)
    return s


def pianeta():
    s = Scene(centre=(32, 32))
    s.ball(0, 0, 0, 24.2, fill=LOW)
    for z in (-10, 0, 10):
        s.ring(0, 0, z, sqrt(400 - z * z) * 0.99, turn=(-0.125, 0.375))
    s.ring(0, 0, 0, 27, turn=(-0.2, 0.45), stroke=LIT, stroke_width=2)
    s.ball(27, 0, 0, 3.4, fill=AMBER)
    return s


def margherite():
    # A black daisy and a white one, on their ground.
    s = Scene(centre=(32, 44))
    s.box(-24, -14, -4, 48, 28, 4, top=MID)
    for x, fill in ((-12, DARK), (12, '#e4ebe6')):
        s.line((x, 0, 0), (x, 0, 18))
        for i in range(6):
            a = 2 * pi * i / 6
            s.ball(x + 6 * cos(a), 6 * sin(a), 20, 3.6, fill=fill)
        s.ball(x, 0, 20.5, 3.2, fill=AMBER)
    return s


def cicli():
    # Two reservoirs and the flows between them.
    s = Scene(centre=(32, 38))
    s.box(-24, -8, 0, 16, 16, 22, top=HIGH)
    s.box(10, -8, 0, 16, 16, 10, top=AMBER)
    s.arrow((-6, -12, 18), (18, -12, 18))
    s.arrow((8, 14, 2), (-16, 14, 2))
    return s


def soglia():
    # A ball between two valleys.
    s = Scene(centre=(32, 40))
    curve = [(-28 + 2 * i, 14 * (((-28 + 2 * i) / 20) ** 2 - 1) ** 2) for i in range(29)]
    s.path([(x, 6, z) for x, z in curve] + [(28, 6, -5), (-28, 6, -5)], fill=LOW)
    s.path([(x, 6, z) for x, z in curve] + [(x, -8, z) for x, z in reversed(curve)], fill=MID)
    s.ball(-19, -1, 5, 5, fill=AMBER)
    s.arrow((-12, -1, 14), (10, -1, 22))
    return s


def bilancia():
    s = Scene(centre=(32, 46))
    s.box(-7, -7, 0, 14, 14, 4, top=MID)
    s.box(-1.5, -1.5, 4, 3, 3, 32, top=HIGH, left=LOW, right=MID)
    s.line((-22, 0, 32), (22, 0, 38), stroke_width=2)
    for x, z, top in ((-22, 14, HIGH), (22, 20, AMBER)):
        s.line((x, 0, z + 18), (x - 7, 0, z))
        s.line((x, 0, z + 18), (x + 7, 0, z))
        s.ring(x, 0, z, 9, fill=DARK)
        s.box(x - 3.5, -3.5, z, 7, 7, 7, top=top)
    return s


def coabitanti():
    # Four hexagons that touch one another, each with somebody on it.
    s = Scene(centre=(32, 36))
    for (x, y), top, who in (
        ((-13, -13), MID, LIT),
        ((13, -13), LOW, AMBER),
        ((-13, 13), LOW, AMBER),
        ((13, 13), MID, LIT),
    ):
        s.path([(x + 12.4 * cos(pi * i / 3), y + 12.4 * sin(pi * i / 3), 0) for i in range(6)], fill=top)
        s.ball(x, y, 4, 4.6, fill=who)
    return s


def aliante():
    # The glider of the game of life: nine squares, five of them raised.
    s = Scene(centre=(32, 33))
    raised = {(1, 0), (2, 1), (0, 2), (1, 2), (2, 2)}
    for y in range(3):
        for x in range(3):
            high = (x, y) in raised
            s.box(
                -21 + 14.5 * x,
                -21 + 14.5 * y,
                0,
                12.5,
                12.5,
                8 if high else 2,
                top=HIGH if high else LOW,
            )
    return s


def selciato():
    # Columns of basalt with six sides, a white stone on three of them.
    s = Scene(centre=(32, 34))
    r = 9.4
    spots = [(0, -1), (1, -1), (-1, 0), (0, 0), (1, 0), (-1, 1), (0, 1)]
    for i, (q, k) in enumerate(spots):
        x, y, z = 1.05 * r * sqrt(3) * (q + k / 2), 1.05 * r * 1.5 * k, 4 + 3 * (i * 5 % 4)
        rim = [(x + r * cos(pi * (2 * j + 1) / 6), y + r * sin(pi * (2 * j + 1) / 6)) for j in range(6)]
        for (a, b), fill in (((5, 0), LOW), ((0, 1), DARK), ((1, 2), DARK)):
            s.path([(*rim[a], z), (*rim[b], z), (*rim[b], -6), (*rim[a], -6)], fill=fill)
        s.path([(*p, z) for p in rim], fill=MID if i % 3 else LOW)
        if i in (1, 3, 5):
            s.ball(x, y, z + 2, 3.8, fill=LIT)
    return s


def lampade():
    # Five lamps in a ring, each one looking at the next; three of them are lit.
    s = Scene(centre=(32, 33))
    spots = [(20 * cos(2 * pi * i / 5 + 0.16), 20 * sin(2 * pi * i / 5 + 0.16)) for i in range(5)]
    for i, (x, y) in enumerate(spots):
        u, v = spots[(i + 1) % 5]
        s.arrow(
            (x + 0.24 * (u - x), y + 0.24 * (v - y), 0), (x + 0.74 * (u - x), y + 0.74 * (v - y), 0), size=3
        )
    for i, (x, y) in sorted(enumerate(spots), key=lambda one: sum(one[1])):
        s.line((x, y, 0), (x, y, 9))
        s.ball(x, y, 13, 4.6, fill=AMBER if i in (0, 2, 3) else DARK)
    return s


def insula():
    # A new island: a ring of sea, terraces of basalt, a tree and the first tuft of grass.
    s = Scene(centre=(32, 40))
    s.ring(0, 0, 0, 25, **DASH)
    s.ring(0, 0, 0, 19, fill=LOW)
    for x, y, size, high, top in ((-12, -10, 20, 8, MID), (-9, -9, 11, 15, HIGH)):
        s.box(x, y, 0, size, size, high, top=top)
    s.line((-3.5, -3.5, 15), (-3.5, -3.5, 24))
    s.ball(-3.5, -3.5, 28, 6.4, fill=HIGH)
    for x, y in ((3, 7), (6, 2)):
        s.line((x, y, 8), (x - 1.5, y + 1.5, 13))
        s.line((x, y, 8), (x + 1.5, y - 1.5, 13))
    s.ball(14, 6, 1, 2.2, fill=AMBER)
    return s


def lessico():
    # Three cards of an index, the last one raised and tied to the others.
    s = Scene(centre=(32, 38))
    for i, (top, z) in enumerate(((LOW, 0), (MID, 7), (HIGH, 14))):
        x, y = -15 + 5 * i, -11 + 3 * i
        s.box(x, y, z, 26, 18, 2.4, top=top)
        for k in (0, 1, 2):
            s.line(
                (x + 4, y + 4.5 + 4.5 * k, z + 2.4), (x + (15 if k == 2 else 22), y + 4.5 + 4.5 * k, z + 2.4)
            )
    s.ball(17, 9, 20, 3, fill=AMBER)
    return s


NAMES = [
    'regolatore',
    'omeostato',
    'rete',
    'scudo',
    'contagio',
    'rilevatore',
    'errore',
    'corsa',
    'cellula',
    'pianeta',
    'margherite',
    'cicli',
    'soglia',
    'bilancia',
    'coabitanti',
    'aliante',
    'selciato',
    'lampade',
    'isolotti',
    'inseguimento',
    'successione',
    'insula',
    'lessico',
]


def main():
    rows = [
        '<!-- Symbols of Ars Cybernetica, Marzio De Corato, 2026, CC BY-NC-SA 4.0. Written by tools/symbols.py. -->',
        '<svg xmlns="http://www.w3.org/2000/svg">',
    ]
    for name in NAMES:
        drawn = globals()[name]().out
        rows.append(
            f'<symbol id="{name}" viewBox="{frame(drawn)}"><g fill="none" stroke="currentColor" stroke-width="1.3" '
            f'stroke-linejoin="round" stroke-linecap="round">{"".join(drawn)}</g></symbol>'
        )
    rows.append('</svg>')
    target = Path(__file__).resolve().parents[1] / 'site/assets/images/symbols.svg'
    target.write_text('\n'.join(rows) + '\n', encoding='utf-8')
    return NAMES


if __name__ == '__main__':
    main()
