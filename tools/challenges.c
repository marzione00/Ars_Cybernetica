// Looks for the best answers to the challenges of Ludus Vitae. It reads them from tools/challenges.mjs, one after the other,
// and writes a line of JSON for each. Rows of a board are numbers of 128 bits, so that all the places of a row are followed
// at once. The rules are those of site/assets/system/life.mjs, and the goals those of site/assets/life/referee.mjs.
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIDE 128
#define MIDDLE 64
#define LOOKS 12       // turns and reflections of a form, at most
#define REMEMBERED 256 // states among which the return is looked for
#define HURRIED 600
#define PATIENT 3000
#define MOST_STONES 40
#define HELD 5         // what is said of a form in the hand
#define FEW 20000000L // sets of stones that are all tried; when there are more, a part of them
#define SEEDS 4       // answers already known, from which the search goes on too
#define DRIFTED 60    // answers that are moved about, when they must last long
#define POOL 400      // answers from which the search goes on, one stone at a time

typedef unsigned __int128 Row;
typedef uint64_t Key;
typedef struct { Row row[SIDE]; int low, high; } Board; // only the rows from low to high can be alive
typedef struct { int x, y; } Point;

static int hexagons, room;
static Row shore[SIDE]; // the places that can live

// ---- Boards
static int alive(const Board *b, int x, int y) { return (int)((b->row[y] >> x) & 1); }
static int empty(const Board *b) { return b->high < b->low; }
static void clear(Board *b) { memset(b->row, 0, sizeof b->row); b->low = SIDE; b->high = -1; }
static void put(Board *b, Point p) {
  int x = p.x + MIDDLE, y = p.y + MIDDLE;
  b->row[y] |= (Row)1 << x;
  if (y < b->low) b->low = y;
  if (y > b->high) b->high = y;
}
static int bits(Row r) { return __builtin_popcountll((Key)r) + __builtin_popcountll((Key)(r >> 64)); }
static int count(const Board *b) {
  int sum = 0;
  for (int y = b->low; y <= b->high; y++) sum += bits(b->row[y]);
  return sum;
}
static void merge(Board *a, const Board *b) {
  for (int y = b->low; y <= b->high; y++) a->row[y] |= b->row[y];
  if (b->low < a->low) a->low = b->low;
  if (b->high > a->high) a->high = b->high;
}
static int meet(const Board *a, const Board *b) {
  for (int y = b->low; y <= b->high; y++) if (a->row[y] & b->row[y]) return 1;
  return 0;
}
static int inside(const Board *b) {
  for (int y = b->low; y <= b->high; y++) if (b->row[y] & ~shore[y]) return 0;
  return 1;
}
/** The places of a board and those that touch them. */
static Board around(const Board *b) {
  Board g;
  clear(&g);
  if (empty(b)) return g;
  g.low = b->low - 1;
  g.high = b->high + 1;
  for (int y = g.low; y <= g.high; y++) {
    Row up = b->row[y - 1], own = b->row[y], down = b->row[y + 1];
    Row sides = hexagons ? (up >> 1) | (down << 1) : (up << 1) | (up >> 1) | (down << 1) | (down >> 1);
    g.row[y] = own | (own << 1) | (own >> 1) | up | down | sides;
  }
  return g;
}
static int far(int x, int y) {
  if (hexagons) return (abs(x) + abs(y) + abs(x + y)) / 2;
  return abs(x) > abs(y) ? abs(x) : abs(y);
}
static void open_shore(void) {
  for (int y = 0; y < SIDE; y++) {
    shore[y] = 0;
    for (int x = 0; x < SIDE; x++) if (far(x - MIDDLE, y - MIDDLE) <= room) shore[y] |= (Row)1 << x;
  }
}
/** One generation. The neighbours of all the places of a row are added together, one bit of the sum at a time. */
static void step(Board *b) {
  Board next;
  clear(&next);
  if (empty(b)) return;
  for (int y = b->low - 1; y <= b->high + 1; y++) {
    Row up = b->row[y - 1], own = b->row[y], down = b->row[y + 1], one = 0, two = 0, four = 0, eight = 0, living;
#define ADD(neighbours) do { \
    Row n = (neighbours), a = one & n, c = two & a; \
    one ^= n; two ^= a; eight |= four & c; four ^= c; \
  } while (0)
    ADD(own << 1); ADD(own >> 1); ADD(up); ADD(down);
    if (hexagons) { // born beside two, stays beside three or five
      ADD(up >> 1); ADD(down << 1);
      living = (~own & ~one & two & ~four) | (own & one & (two ^ four));
    } else { // born beside three, stays beside two or three
      ADD(up << 1); ADD(up >> 1); ADD(down << 1); ADD(down >> 1);
      living = two & ~four & ~eight & (one | own);
    }
#undef ADD
    living &= shore[y];
    next.row[y] = living;
    if (living) { if (y < next.low) next.low = y; next.high = y; }
  }
  *b = next;
}
static Key mix(Key h, Key v) { h = (h ^ v) * 1099511628211ull; return h ^ (h >> 29); }
/** A number that tells a state from the others; if it is loose, not where on the board it is. */
static Key key(const Board *b, int loose) {
  Row all = 0;
  int left = 0;
  Key h = 1469598103934665603ull;
  if (empty(b)) return h;
  if (loose) {
    for (int y = b->low; y <= b->high; y++) all |= b->row[y];
    while (!((all >> left) & 1)) left++;
  } else h = mix(h, (Key)b->low);
  for (int y = b->low; y <= b->high; y++) h = mix(mix(h, (Key)(b->row[y] >> left)), (Key)(b->row[y] >> left >> 64));
  return h;
}

// ---- Forms
typedef struct { char name[24]; Point at[64]; int many, late, period; } Form;
static Form forms[2][40];
static int known[2];
typedef struct { Key key; const char *name; } Look;
static Look looks[2][4000];
static int seen[2];

static Point turned(Point p) { return hexagons ? (Point){-p.y, p.x + p.y} : (Point){-p.y, p.x}; }
/** A form laid at a place, reflected first and turned then. */
static Board laid(const Form *f, int turns, int mirrored, int x, int y) {
  Board b;
  clear(&b);
  for (int i = 0; i < f->many; i++) {
    Point p = mirrored ? (Point){f->at[i].y, f->at[i].x} : f->at[i];
    for (int t = 0; t < turns; t++) p = turned(p);
    put(&b, (Point){p.x + x, p.y + y});
  }
  return b;
}
static const char *name_of(const Board *b) {
  Key k = key(b, 1);
  for (int i = 0; i < seen[hexagons]; i++) if (looks[hexagons][i].key == k) return looks[hexagons][i].name;
  return NULL;
}
/** Every look of the forms of a lattice, in every generation. */
static void learn(void) {
  int kept = room;
  if (seen[hexagons]) return;
  room = MIDDLE - 3;
  open_shore();
  for (int i = 0; i < known[hexagons]; i++) for (int m = 0; m < 2; m++) for (int t = 0; t < (hexagons ? 6 : 4); t++) {
    const Form *f = &forms[hexagons][i];
    Board b = laid(f, t, m, 0, 0);
    for (int g = 0; g < f->late; g++) step(&b);
    for (int g = 0; g < f->period; g++, step(&b))
      if (!name_of(&b)) looks[hexagons][seen[hexagons]++] = (Look){key(&b, 1), f->name};
  }
  room = kept;
  open_shore();
}
/** The group of a place: two places belong together if they touch, or if wide and they share a neighbour. */
static Board group(const Board *b, int x, int y, int wide) {
  Board g;
  clear(&g);
  put(&g, (Point){x - MIDDLE, y - MIDDLE});
  for (int before = 0, now = 1; now != before;) {
    Board near = around(&g), more;
    if (wide) near = around(&near);
    clear(&more);
    for (int j = near.low; j <= near.high; j++) {
      more.row[j] = near.row[j] & b->row[j];
      if (more.row[j]) { if (j < more.low) more.low = j; more.high = j; }
    }
    before = now;
    now = count(&more);
    g = more;
  }
  return g;
}
static int first_of(const Board *b, int *x, int *y) {
  for (*y = b->low; *y <= b->high; (*y)++) if (b->row[*y]) {
    for (*x = 0; !alive(b, *x, *y); (*x)++);
    return 1;
  }
  return 0;
}
static void remove_from(Board *b, const Board *g) { for (int y = g->low; y <= g->high; y++) b->row[y] &= ~g->row[y]; }
/** Whether only so many forms of a kind live on a board, as census.mjs would count them. */
static int only(const Board *b, const char *name, int many) {
  Board left = *b;
  int found = 0, x, y;
  while (first_of(&left, &x, &y)) {
    Board g = group(b, x, y, 1);
    const char *n = name_of(&g);
    remove_from(&left, &g);
    if (n) { if (strcmp(n, name)) return 0; found++; }
    else for (Board rest = g; first_of(&rest, &x, &y); found++) {
      Board part = group(&g, x, y, 0);
      n = name_of(&part);
      if (!n || strcmp(n, name)) return 0;
      remove_from(&rest, &part);
    }
    if (found > many) return 0;
  }
  return found == many;
}

// ---- A challenge
enum { CYCLE, LEFT, ALONE, LASTS, FADES, BLAZE, CROWD, EMPTY, CALM, REACH, SAFE, SPARE, GOALS };
static const char *NAMES[GOALS] = {"cycle", "left", "alone", "lasts", "fades", "blaze", "crowd", "empty", "calm", "reach", "safe", "spare"};
typedef struct { int kind, many; char form[24]; } Goal;
typedef struct { Board given, self, lit[4], gate; int lits; Goal goal[3]; int goals; } Run;
typedef struct { char id[24]; int stones; int form[4], hands; Run run[4]; int runs; int zone[3], apart[3]; Board seed[SEEDS]; int seeds; } Task;
typedef struct { int stones, time, space; } Marks;
static Task task;

/** Follows a run to its end: whether it succeeds, and in how much time and space. */
static int follow(const Run *r, Board b, Marks *marks) {
  Key states[PATIENT + 1];
  Board all = b;
  int touched = 0, most = count(&b), cycle = 0, settled = 0, patience = HURRIED;
  for (int i = 0; i < r->goals; i++) if (r->goal[i].kind == LASTS || r->goal[i].kind == FADES) patience = PATIENT;
  states[0] = key(&b, 0);
  for (int t = 1; t <= patience; t++) {
    int living, won = 1, waiting = 0;
    step(&b);
    merge(&all, &b);
    living = count(&b);
    if (living > most) most = living;
    states[t] = key(&b, 0);
    for (int k = t - 1; k >= 0 && k >= t - REMEMBERED; k--) if (states[k] == states[t]) { cycle = t - k; settled = k; break; }
    if (meet(&b, &r->gate)) return 0;
    for (int i = 0; i < r->lits; i++) if (meet(&b, &r->lit[i])) touched |= 1 << i;
    for (int i = 0; i < r->goals && won; i++) {
      const Goal *g = &r->goal[i];
      int open = !cycle, end = -1; // -1: nothing is decided yet
      switch (g->kind) {
        case CYCLE: if (cycle) end = living && cycle == g->many; break;
        case LEFT: if (cycle) end = only(&b, g->form, g->many); break;
        case ALONE: if (cycle) end = 0; else if (living <= 14 * g->many && only(&b, g->form, g->many)) end = 1; break;
        case LASTS: if (cycle) end = settled >= g->many; break;
        case FADES: end = living ? (open ? -1 : 0) : t >= g->many; break;
        case BLAZE: end = living ? (open ? -1 : 0) : most >= g->many; break;
        case CROWD: end = living >= g->many ? 1 : open ? -1 : 0; break;
        case EMPTY: end = !living ? 1 : open ? -1 : 0; break;
        case CALM: end = open ? -1 : 1; break;
        case REACH: end = g->many && t > g->many ? 0 : touched == (1 << r->lits) - 1 ? 1 : open ? -1 : 0; break;
        case SAFE: case SPARE:
          if (cycle) {
            end = g->kind == SAFE || living == count(&r->self);
            for (int y = r->self.low; y <= r->self.high; y++) if (r->self.row[y] & ~b.row[y]) end = 0;
          }
      }
      if (end == 0) won = 0;
      if (end < 0) waiting = 1;
    }
    if (!won) return 0;
    if (!waiting) {
      marks->time += r->goal[0].kind == LASTS ? settled : t;
      marks->space += count(&all);
      return 1;
    }
  }
  return 0;
}
static int judged(const Board *answer, Marks *marks) {
  marks->time = marks->space = 0;
  for (int i = 0; i < task.runs; i++) {
    Board b = *answer;
    merge(&b, &task.run[i].given);
    if (!follow(&task.run[i], b, marks)) return 0;
  }
  return 1;
}

// ---- The answers
typedef struct { Marks marks; Board board; int hand[4][HELD]; } Answer; // hand: for each form x, y, turns, mirrored, laid
static Answer best[3], pool[POOL]; // the best for stones, time and space; some of the others
static long won, tried;

static int longer(void) { return task.run[0].goal[0].kind == LASTS || task.run[0].goal[0].kind == FADES; }
/** Whether an answer is better than another by one measure and, if they are equal, by the others in order. */
static int better(const Marks *a, const Marks *b, int measure) {
  int s = longer() ? -1 : 1;
  int one[3] = {a->stones, s * a->time, a->space}, other[3] = {b->stones, s * b->time, b->space};
  for (int i = 0; i < 3; i++) {
    int k = i == 0 ? measure : i <= measure ? i - 1 : i;
    if (one[k] != other[k]) return one[k] < other[k];
  }
  return 0;
}
static int consider(const Board *answer, int stones, int (*hand)[HELD]) {
  Answer a = {{stones, 0, 0}, *answer, {{0}}};
  int first = won == 0;
  tried++;
  if (!judged(answer, &a.marks)) return 0;
  if (hand) memcpy(a.hand, hand, sizeof a.hand);
  if (won < POOL) pool[won] = a;
  else if (random() % won < POOL) pool[random() % POOL] = a;
  won++;
  for (int k = 0; k < 3; k++) if (first || better(&a.marks, &best[k].marks, k)) best[k] = a;
  return 1;
}

// ---- The search, one stone at a time
static Point places[SIDE * SIDE];
static int many;
static Board taken; // what is given in any of the runs
static int allowed(int x, int y) {
  if (far(x, y) > room || far(x - task.zone[0], y - task.zone[1]) > task.zone[2]) return 0;
  return task.apart[2] == 0 || far(x - task.apart[0], y - task.apart[1]) >= task.apart[2];
}
/** The places where a stone may be laid, within so many steps of the middle of the zone. */
static void gather(int reach) {
  many = 0;
  for (int y = -room; y <= room; y++) for (int x = -room; x <= room; x++)
    if (allowed(x, y) && far(x - task.zone[0], y - task.zone[1]) <= reach && !alive(&taken, x + MIDDLE, y + MIDDLE))
      places[many++] = (Point){x, y};
}
static double ways(int n, int k) {
  double w = 1;
  for (int i = 0; i < k; i++) w = w * (n - i) / (i + 1);
  return w;
}
/** Every set of so many stones; or, if they are too many, a part of them drawn by chance. */
static void sets(int stones) {
  int at[MOST_STONES];
  double all = ways(many, stones);
  if (all > FEW) {
    for (long i = 0; i < FEW / 4; i++) {
      Board b;
      int laid = 0;
      clear(&b);
      while (laid < stones) {
        Point p = places[random() % many];
        if (!alive(&b, p.x + MIDDLE, p.y + MIDDLE)) { put(&b, p); laid++; }
      }
      consider(&b, stones, NULL);
    }
    return;
  }
  for (int i = 0; i < stones; i++) at[i] = i;
  for (;;) {
    Board b;
    int i = stones - 1;
    clear(&b);
    for (int k = 0; k < stones; k++) put(&b, places[at[k]]);
    consider(&b, stones, NULL);
    while (i >= 0 && at[i] == many - stones + i) i--;
    if (i < 0) return;
    at[i]++;
    for (int k = i + 1; k < stones; k++) at[k] = at[k - 1] + 1;
  }
}
/** Sets of stones with a symmetry: some places, and all their images. */
static void symmetric(int reach, int kind, int shift) {
  static struct { Point at[12]; int many; } orbit[4000];
  static char used[SIDE][SIDE];
  int orbits = 0;
  memset(used, 0, sizeof used);
  gather(reach);
  for (int i = 0; i < many; i++) {
    Point p = places[i];
    int n = 0;
    if (used[p.y + MIDDLE][p.x + MIDDLE]) continue;
    orbit[orbits].at[n++] = p;
    for (int k = 0; k < n && n < 9; k++) {
      Point q = orbit[orbits].at[k], images[2];
      int made = 1;
      if (hexagons) {
        images[0] = kind == 0 ? (Point){-q.x, -q.y} : kind == 1 ? (Point){-q.x - q.y, q.x} : kind == 2 ? turned(q) : (Point){q.y, q.x};
      } else {
        int sx = shift & 1, sy = shift >> 1;
        images[0] = kind == 0 ? (Point){-q.x - sx, -q.y - sy} : kind == 3 ? (Point){-q.y - sx, q.x} : (Point){-q.x - sx, q.y};
        if (kind == 2) images[made++] = (Point){q.x, -q.y - sy};
      }
      for (int j = 0; j < made; j++) {
        int old = 0;
        for (int m = 0; m < n; m++) old |= orbit[orbits].at[m].x == images[j].x && orbit[orbits].at[m].y == images[j].y;
        if (!old && n < 12) orbit[orbits].at[n++] = images[j];
      }
    }
    int fits = 1;
    for (int k = 0; k < n; k++) {
      Point q = orbit[orbits].at[k];
      used[q.y + MIDDLE][q.x + MIDDLE] = 1;
      fits &= allowed(q.x, q.y) && !alive(&taken, q.x + MIDDLE, q.y + MIDDLE);
    }
    orbit[orbits].many = n;
    orbits += fits;
  }
  for (int chosen = 1; chosen <= 4; chosen++) {
    int at[4];
    if (ways(orbits, chosen) > 400000) break;
    for (int i = 0; i < chosen; i++) at[i] = i;
    for (int more = orbits >= chosen; more;) {
      Board b;
      int stones = 0, i = chosen - 1;
      clear(&b);
      for (int k = 0; k < chosen; k++) for (int j = 0; j < orbit[at[k]].many; j++) { put(&b, orbit[at[k]].at[j]); stones++; }
      if (stones <= task.stones) consider(&b, stones, NULL);
      while (i >= 0 && at[i] == orbits - chosen + i) i--;
      if (i < 0) more = 0;
      else { at[i]++; for (int k = i + 1; k < chosen; k++) at[k] = at[k - 1] + 1; }
    }
  }
}
/** From an answer to a better one, by adding, taking away or moving a stone, as long as something is gained. */
static void climb(Answer from, int measure) {
  for (int gained = 1; gained;) {
    Point own[MOST_STONES];
    int n = 0;
    Answer start = from;
    gained = 0;
    for (int y = start.board.low; y <= start.board.high; y++) for (int x = 0; x < SIDE; x++)
      if (alive(&start.board, x, y)) own[n++] = (Point){x - MIDDLE, y - MIDDLE};
    for (int out = -1; out < n; out++) for (int in = -1; in < many; in++) {
      Board b;
      Answer a;
      int stones = n - (out >= 0) + (in >= 0);
      if ((out < 0 && in < 0) || stones < 1 || stones > task.stones) continue;
      if (in >= 0 && alive(&start.board, places[in].x + MIDDLE, places[in].y + MIDDLE)) continue;
      clear(&b);
      for (int k = 0; k < n; k++) if (k != out) put(&b, own[k]);
      if (in >= 0) put(&b, places[in]);
      a = (Answer){{stones, 0, 0}, b, {{0}}};
      tried++;
      if (!judged(&b, &a.marks) || !better(&a.marks, &from.marks, measure)) continue;
      from = a;
      gained = 1;
      for (int k = 0; k < 3; k++) if (better(&a.marks, &best[k].marks, k)) best[k] = a;
    }
  }
}
/** An answer moved about the clearing: where the shore is near, the same stones may have another fate. */
static void drift(const Answer *a) {
  for (int y = -room; y <= room; y++) for (int x = -room; x <= room; x++) {
    Board b;
    clear(&b);
    for (int j = a->board.low; j <= a->board.high; j++) for (int i = 0; i < SIDE; i++)
      if (alive(&a->board, i, j) && abs(i - MIDDLE + x) <= room && abs(j - MIDDLE + y) <= room) put(&b, (Point){i - MIDDLE + x, j - MIDDLE + y});
    if (count(&b) == a->marks.stones && inside(&b) && !meet(&b, &taken)) consider(&b, a->marks.stones, NULL);
  }
}
static void by_stones(void) {
  int reach = hexagons ? 3 : 2, least = 1;
  if (task.zone[2] < reach) reach = task.zone[2];
  gather(reach);
  for (int n = least; n <= task.stones && n <= 7; n++) sets(n);
  gather(task.zone[2] < room ? task.zone[2] : room);
  for (int n = 1; n <= task.stones && ways(many, n) <= FEW / 8; n++) sets(n);
  if (task.stones > 5) for (int kind = 0; kind < 4; kind++) for (int shift = 0; shift < (hexagons ? 1 : 4); shift++) symmetric(6, kind, shift);
  for (int i = 0; i < task.seeds; i++) consider(&task.seed[i], count(&task.seed[i]), NULL);
  if (!won) return;
  if (longer() && task.zone[2] >= room) for (int i = 0; i < DRIFTED; i++) { Answer a = pool[random() % (won < POOL ? won : POOL)]; drift(&a); }
  gather(reach + 3 < room ? reach + 3 : room);
  for (int k = 0; k < 3; k++) {
    climb(best[k], k);
    for (int i = 0; i < 24; i++) climb(pool[random() % (won < POOL ? won : POOL)], k);
  }
}

// ---- The search, one form at a time
/** The turns and the reflections of a form that look different. */
static int different(const Form *f, int (*list)[2]) {
  Key old[LOOKS];
  int n = 0;
  for (int m = 0; m < 2; m++) for (int t = 0; t < (hexagons ? 6 : 4); t++) {
    Board b = laid(f, t, m, 0, 0);
    Key k = key(&b, 1);
    int same = 0;
    for (int i = 0; i < n; i++) same |= old[i] == k;
    if (same) continue;
    old[n] = k;
    list[n][0] = t;
    list[n++][1] = m;
  }
  return n;
}
/** Lays the forms from the k-th on, or leaves some of them in the hand. None may touch what is already there. */
static void by_forms(int k, const Board *answer, const Board *near, int stones, int (*hand)[HELD]) {
  int looks_of[LOOKS][2];
  const Form *f = &forms[hexagons][task.form[k]];
  int kinds = different(f, looks_of), twin = k && task.form[k] == task.form[k - 1];
  if (twin && !hand[k - 1][4]) return;
  hand[k][4] = 0;
  if (k < task.hands - 1) by_forms(k + 1, answer, near, stones, hand);
  else if (stones) consider(answer, stones, hand);
  for (int i = 0; i < many; i++) for (int j = 0; j < kinds; j++) {
    Point p = places[i];
    Board one = laid(f, looks_of[j][0], looks_of[j][1], p.x, p.y), all = *answer, close, shut = *near;
    if (twin && (p.y < hand[k - 1][1] || (p.y == hand[k - 1][1] && p.x <= hand[k - 1][0]))) continue;
    if (!inside(&one) || meet(near, &one)) continue;
    merge(&all, &one);
    memcpy(hand[k], (int[HELD]){p.x, p.y, looks_of[j][0], looks_of[j][1], 1}, sizeof hand[k]);
    if (k == task.hands - 1) { consider(&all, stones + f->many, hand); continue; }
    close = around(&one);
    merge(&shut, &close);
    by_forms(k + 1, &all, &shut, stones + f->many, hand);
  }
}

// ---- Reading and writing
static int points(const char *text, Point *list) {
  int n = 0, used;
  while (sscanf(text, "%d,%d%n", &list[n].x, &list[n].y, &used) == 2) { text += used; n++; }
  return n;
}
static void read_board(const char *text, Board *b) {
  static Point list[SIDE * SIDE];
  int n = points(text, list);
  for (int i = 0; i < n; i++) put(b, list[i]);
}
static void solve(void) {
  static const char *measures[3] = {"stones", "time", "space"};
  won = tried = 0;
  clear(&taken);
  for (int i = 0; i < task.runs; i++) merge(&taken, &task.run[i].given);
  if (task.hands) {
    Board nothing, near = around(&taken);
    int hand[4][HELD] = {{0}};
    clear(&nothing);
    gather(SIDE);
    // A form is laid by its middle, which may well be over a place that is taken.
    many = 0;
    for (int y = -room; y <= room; y++) for (int x = -room; x <= room; x++) if (allowed(x, y)) places[many++] = (Point){x, y};
    by_forms(0, &nothing, &near, 0, hand);
  } else by_stones();
  printf("{\"id\":\"%s\",\"tried\":%ld,\"won\":%ld", task.id, tried, won);
  for (int k = 0; won && k < 3; k++) {
    const Answer *a = &best[k];
    printf(",\"%s\":{\"marks\":[%d,%d,%d],", measures[k], a->marks.stones, a->marks.time, a->marks.space);
    if (task.hands) {
      printf("\"laid\":[");
      const char *between = "";
      for (int i = 0; i < task.hands; i++) if (a->hand[i][4]) {
        const int *h = a->hand[i];
        printf("%s[\"%s\",%d,%d,%d,%d]", between, forms[hexagons][task.form[i]].name, h[0], h[1], h[2], h[3]);
        between = ",";
      }
      printf("]}");
    } else {
      const char *between = "";
      printf("\"stones\":\"");
      for (int y = a->board.low; y <= a->board.high; y++) for (int x = 0; x < SIDE; x++)
        if (alive(&a->board, x, y)) { printf("%s%d,%d", between, x - MIDDLE, y - MIDDLE); between = " "; }
      printf("\"}");
    }
  }
  puts("}");
  fflush(stdout);
}
int main(void) {
  static char line[200000];
  while (fgets(line, sizeof line, stdin)) {
    char word[24], text[24];
    int used, a, b, c;
    Run *run = &task.run[task.runs ? task.runs - 1 : 0];
    if (sscanf(line, "%23s%n", word, &used) != 1) continue;
    const char *rest = line + used;
    if (!strcmp(word, "form")) { // lattice name late period places
      sscanf(rest, "%d %23s %d %d%n", &a, text, &b, &c, &used);
      Form *f = &forms[a][known[a]++];
      strcpy(f->name, text);
      f->late = b;
      f->period = c;
      f->many = points(rest + used, f->at);
    } else if (!strcmp(word, "task")) {
      memset(&task, 0, sizeof task);
      sscanf(rest, "%23s %d %d", task.id, &hexagons, &room);
      task.zone[2] = SIDE;
      learn();
      open_shore();
    } else if (!strcmp(word, "seed") && task.seeds < SEEDS) {
      clear(&task.seed[task.seeds]);
      read_board(rest, &task.seed[task.seeds++]);
    } else if (!strcmp(word, "stones")) task.stones = atoi(rest);
    else if (!strcmp(word, "hand")) {
      sscanf(rest, "%23s", text);
      for (int i = 0; i < known[hexagons]; i++) if (!strcmp(forms[hexagons][i].name, text)) task.form[task.hands] = i;
      task.hands++;
    } else if (!strcmp(word, "zone")) sscanf(rest, "%d %d %d", &task.zone[0], &task.zone[1], &task.zone[2]);
    else if (!strcmp(word, "apart")) sscanf(rest, "%d %d %d", &task.apart[0], &task.apart[1], &task.apart[2]);
    else if (!strcmp(word, "run")) {
      run = &task.run[task.runs++];
      clear(&run->given);
      clear(&run->self);
      clear(&run->gate);
    } else if (!strcmp(word, "given")) read_board(rest, &run->given);
    else if (!strcmp(word, "self")) read_board(rest, &run->self);
    else if (!strcmp(word, "gate")) read_board(rest, &run->gate);
    else if (!strcmp(word, "lit")) { clear(&run->lit[run->lits]); read_board(rest, &run->lit[run->lits++]); }
    else if (!strcmp(word, "goal")) {
      Goal *g = &run->goal[run->goals++];
      sscanf(rest, "%23s %d %23s", text, &g->many, g->form);
      for (g->kind = 0; strcmp(NAMES[g->kind], text); g->kind++);
    } else if (!strcmp(word, "solve")) solve();
  }
  return 0;
}
