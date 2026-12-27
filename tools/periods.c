/* Looks for the figures of the pavement that come back equal to themselves, under the rule of the chapter: a stone is born
   beside two and stays beside three or five. It fills small regions at random, mostly with a symmetry, waits until the
   board repeats itself, separates the figures that remain and prints the smallest that it has found for each period.

     gcc -O3 -march=native -o /tmp/periods tools/periods.c
     /tmp/periods 1 3600 > /tmp/found-1.txt        a seed, and for how many seconds it searches
     node tools/periods.mjs /tmp/found-*.txt       checks what has been found and writes site/assets/life/periods.mjs

   Each line is: period, number of stones, and the places of the stones as q,r in the coordinates that turn. */
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#define SIDE 128      /* places in a row of the board, and rows */
#define MIDDLE 64     /* the place of the board where the coordinates are 0,0 */
#define BORDER 3      /* rows and columns that always stay empty */
#define CLEAR 8       /* a figure closer than this to the border may have been spoilt by it */
#define PATIENCE 4000 /* generations after which a board that does not repeat itself is abandoned */
#define LONGEST 3000  /* the longest cycle that is examined */

typedef unsigned __int128 Row; /* one bit for each place */
typedef Row Board[SIDE];
typedef struct {
    int x, y;
} Place;

/* ---- Chance: splitmix64 */
static uint64_t state;
static uint64_t drawn(void) {
    uint64_t z = (state += 0x9e3779b97f4a7c15ULL);
    z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
    z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
    return z ^ (z >> 31);
}
static double share(void) { return (double)(drawn() >> 11) * 0x1p-53; }

/* ---- The board. The neighbours of x,y are x-1,y  x+1,y  x,y-1  x,y+1  x+1,y-1  x-1,y+1 */
static int alive(const Board board, int x, int y) { return (int)((board[y] >> x) & 1); }

/* A generation. The six neighbours of a whole row are added together, as numbers of three binary digits. */
static void step(const Board board, Board next) {
    static const Row MARGIN = ((Row)7) | ((Row)7 << (SIDE - BORDER));
    for (int y = 0; y < SIDE; y++) {
        const int inside = y >= BORDER && y < SIDE - BORDER;
        if (!inside || !(board[y - 1] | board[y] | board[y + 1])) {
            next[y] = 0;
            continue;
        }
        const Row here = board[y], above = board[y - 1], below = board[y + 1];
        const Row a = here << 1, b = here >> 1, c = above, d = below, e = above >> 1, f = below << 1;
        const Row sum1 = a ^ b ^ c, carry1 = (a & b) | (c & (a ^ b));
        const Row sum2 = d ^ e ^ f, carry2 = (d & e) | (f & (d ^ e));
        const Row ones = sum1 ^ sum2, carry = sum1 & sum2;
        const Row twos = carry1 ^ carry2 ^ carry;
        const Row fours = (carry1 & carry2) | (carry & (carry1 ^ carry2));
        const Row two = ~ones & twos & ~fours, three = ones & twos & ~fours, five = ones & ~twos & fours;
        next[y] = ((~here & two) | (here & (three | five))) & ~MARGIN;
    }
}
static int empty(const Board board) {
    for (int y = 0; y < SIDE; y++)
        if (board[y]) return 0;
    return 1;
}

/* ---- The beginning: a region filled at random, with one of eight symmetries */
static void lay(Board board, int q, int r) { board[r + MIDDLE] |= (Row)1 << (q + MIDDLE); }
static void sow(Board board) {
    static const int TURNS[] = {1, 2, 3, 6}; /* equal looks in a whole turn */
    static const double THIN[] = {1, 0.4, 0.4, 0.3, 0.4, 0.4, 0.4, 0.2}; /* the more the looks, the fewer the stones */
    const int kind = (int)(drawn() % 8);
    const int radius = 3 + (int)(drawn() % 11);
    const double density = (0.12 + 0.5 * share()) * THIN[kind];
    const int turns = TURNS[kind % 4], mirrored = kind >= 4;
    memset(board, 0, sizeof(Board));
    for (int q = -radius; q <= radius; q++)
        for (int r = -radius; r <= radius; r++) {
            if (abs(q + r) > radius || share() >= density) continue;
            int x = q, y = r;
            for (int sixth = 0; sixth < 6; sixth++) {
                if (sixth % (6 / turns) == 0) {
                    lay(board, x, y);
                    if (mirrored) lay(board, y, x);
                }
                const int turned = x + y;
                x = -y;
                y = turned;
            }
        }
}
/* Follows a board until a state comes back, and gives the length of the cycle, or 0. Brent's method: the board is compared
   with a state that is kept for twice as long each time. */
static int settle(Board board) {
    Board kept, next;
    memcpy(kept, board, sizeof(Board));
    int length = 0, wait = 1;
    for (int t = 0; t < PATIENCE; t++) {
        step(board, next);
        memcpy(board, next, sizeof(Board));
        length++;
        if (!memcmp(board, kept, sizeof(Board))) return length <= LONGEST ? length : 0;
        if (length == wait) {
            memcpy(kept, board, sizeof(Board));
            wait *= 2;
            length = 0;
        }
    }
    return 0;
}

/* ---- The figures of a cycle */
static Board cycle[LONGEST + 1];   /* the states, one after the other */
static Place figure[SIDE * SIDE];  /* the places that a figure ever occupies */
static unsigned char seen[SIDE][SIDE];

/* Gathers in figure what belongs together with a place: two places do, also when they only share a neighbour. It gives how
   many they are, or 0 if they come too close to the border. */
static int gather(const Board ever, Place first) {
    int many = 0, spoilt = 0;
    figure[many++] = first;
    seen[first.y][first.x] = 1;
    for (int i = 0; i < many; i++) {
        const Place one = figure[i];
        if (one.x < CLEAR || one.y < CLEAR || one.x >= SIDE - CLEAR || one.y >= SIDE - CLEAR) spoilt = 1;
        for (int dy = -2; dy <= 2; dy++)
            for (int dx = -2; dx <= 2; dx++) {
                const int x = one.x + dx, y = one.y + dy;
                if (abs(dx + dy) > 2 || x < 0 || y < 0 || x >= SIDE || y >= SIDE) continue;
                if (seen[y][x] || !alive(ever, x, y)) continue;
                seen[y][x] = 1;
                figure[many++] = (Place){x, y};
            }
    }
    return spoilt ? 0 : many;
}
/* The period of the figure itself, which divides that of the whole board. */
static int periodOf(int many, int length) {
    for (int period = 1; period < length; period++) {
        if (length % period) continue;
        int same = 1;
        for (int i = 0; i < many && same; i++)
            same = alive(cycle[0], figure[i].x, figure[i].y) == alive(cycle[period], figure[i].x, figure[i].y);
        if (same) return period;
    }
    return length;
}
static int stones(int many, int moment) {
    int count = 0;
    for (int i = 0; i < many; i++) count += alive(cycle[moment], figure[i].x, figure[i].y);
    return count;
}
static void print(int many, int period, int moment, int least) {
    printf("%d %d", period, least);
    for (int i = 0; i < many; i++)
        if (alive(cycle[moment], figure[i].x, figure[i].y))
            printf(" %d,%d", figure[i].x - MIDDLE, figure[i].y - MIDDLE);
    printf("\n");
    fflush(stdout);
}
/* Looks at each figure of a cycle, and prints it if it is the smallest known for its period. */
static void examine(const Board board, int length) {
    static int smallest[LONGEST + 1]; /* stones, for each period; 0: none found */
    Board ever = {0};
    memcpy(cycle[0], board, sizeof(Board));
    for (int t = 0; t < length; t++) {
        for (int y = 0; y < SIDE; y++) ever[y] |= cycle[t][y];
        step(cycle[t], cycle[t + 1]);
    }
    memset(seen, 0, sizeof seen);
    for (int y = 0; y < SIDE; y++)
        for (int x = 0; x < SIDE; x++) {
            if (seen[y][x] || !alive(ever, x, y)) continue;
            const int many = gather(ever, (Place){x, y});
            if (!many) continue;
            const int period = periodOf(many, length);
            int moment = 0;
            for (int t = 1; t < period; t++)
                if (stones(many, t) < stones(many, moment)) moment = t;
            const int least = stones(many, moment);
            if (smallest[period] && least >= smallest[period]) continue;
            smallest[period] = least;
            print(many, period, moment, least);
        }
}
int main(int argc, char **argv) {
    if (argc != 3) {
        fprintf(stderr, "usage: periods SEED SECONDS\n");
        return 1;
    }
    state = strtoull(argv[1], NULL, 10);
    const double lasts = atof(argv[2]);
    const time_t start = time(NULL);
    long boards = 0;
    for (; difftime(time(NULL), start) < lasts; boards++) {
        Board board;
        sow(board);
        const int length = settle(board);
        if (length && !empty(board)) examine(board, length);
    }
    fprintf(stderr, "%ld boards\n", boards);
    return 0;
}
