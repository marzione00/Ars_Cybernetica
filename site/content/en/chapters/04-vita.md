---
sottotitolo: Chronicles of Themis · The pavement
apertura: Beneath Typhon the lava has split into six-sided columns of basalt. At every return of the wave the apprentices laid some white stones on them and took others away, and no stone ever passed from one column to the next. Ilex, the steward, nevertheless saw a shape walk across the pavement.
copertina: selciato
---

## A solitaire without a player {#rubrica}

In October 1970 the readers of *Scientific American* found in Martin Gardner’s column a solitaire in which the player chooses only the starting position. Its inventor was John Horton Conway, who taught mathematics at Cambridge. Some counters are laid on a very large chessboard, then a rule is applied, always the same one, which settles which to remove and where to add new ones. Each arrangement is wholly determined by the one before. Whoever plays has only to carry out the moves and watch.

Conway called it *Life*, because the appearing and vanishing of the counters reminded him of a population. The rule looks at the eight squares that surround a given one, by side and by corner. An occupied square stays occupied if two or three of its neighbours are, and otherwise empties, through isolation or through crowding. An empty square fills when exactly three of its neighbours are occupied. All the squares change at the same instant, and each change is called a generation.

```figura nome=conto
Conway’s rule on four squares, before and after one generation.
```

Conway had reached those numbers after many attempts. He was looking for a game whose outcome would be hard to foresee, and he had set himself three conditions. For no pattern should it be easy to prove that the counters would grow without limit. Some patterns should seem to do so. Others, very simple ones, should change for a long time before coming to rest or vanishing.

The conditions are stricter than they look. Fill a board of a hundred rows at random and change one of the three numbers of the rule by one unit. In five cases out of six everything stops within fifty generations. In the sixth, the one in which a square fills beside two neighbours, a uniform disorder occupies 35 per cent of the squares for ever. With Conway’s numbers it often takes more than a thousand generations.

```banco nome=partita titolo="A board filled at random" vista=garden
// A game on sixty-four rows; the board closes on itself.

// The share of squares occupied at the start.
param "squares occupied at the start" p = 0.4 in 0..1;
// For how many generations the game is followed.
param "generations" g = 2000 in 10..2500;
// The course of the game, without any disturbance.
let V = life(64, p, g, 0);
// The rule removes a great deal at the very first move.
show "squares occupied after one generation" alive(V, 1);
// What is left when the game has calmed down.
show "squares occupied at the end" alive(V, g);
// Zero if the pattern has not yet begun to repeat.
show "generation from which the pattern repeats" quiet(V);
```

In the first few dozen generations most of the board empties. Some restless areas remain, which move about and collide, and behind them small shapes that stand still or beat. Sooner or later the restlessness ends, and in half of the games it does so within about nine hundred generations. Comparing two samples, the reader will find shapes arranged differently, and of the same kinds.

## White stones {#selciato}

The apprentices who had finished their shift at the lamps did not go to bed. They went down to the eastern shore, where a flow from Typhon had shrunk as it cooled, and the cracks had divided it into regular columns, nearly all of them with six sides. Each apprentice watched over ten or so and had pockets full of white stones. They had given up the bell, and took their time from the waves.

At every return of the water each of them looked at the six columns around one of his own, and counted those that carried a stone. On an empty column he laid one if the count was two. On an occupied column he left it if the count was three or five, and otherwise took it away. Then they all acted together, as on the paths, and waited for the next wave.

Conway had tried hexagons before choosing squares. A satisfactory rule for six-sided cells was described in 2005 by Carter Bays, and it is the one the apprentices followed. Bays asked for two things, that a game begun at random should calm down in the end and that at least one shape should be able to travel.

```figura nome=esagoni
Four shapes on hexagons, under Bays’s rule. Each step is a generation, that is, a wave.
```

Ilex sat down on a rock. Ten stones were arranged in a sort of net, close to the water. After five waves the same shape stood one column further on, and after fifty it had covered ten columns towards the volcano. He asked one of the apprentices who was carrying it. The boy answered that his stones had never left his columns, and that he knew nothing about any shape.

```banco nome=selciato titolo="The pavement" vista=garden
// The basalt columns, filled with stones at random, under the apprentices’ rule.

// The share of columns that carry a stone at the start.
param "columns occupied at the start" p = 0.4 in 0..1;
// For how many waves the pavement is followed.
param "waves" g = 300 in 10..1000;
// The course of the pavement, without any disturbance.
let V = hexlife(60, p, g, 0);
// What is left after the first wave.
show "columns occupied after one wave" alive(V, 1);
// What is left at the end.
show "columns occupied at the end" alive(V, g);
// Zero if the pattern has not yet begun to repeat.
show "wave from which the pattern repeats" quiet(V);
```

The pavement calms down much sooner than Conway’s board, usually within a hundred waves. Three quarters of the shapes that remain are pairs, two neighbouring stones that turn crosswise at every wave. Cyperus, the clerk, who was fond of lists, remarked that shapes standing still were missing. He proposed to look for one by trying them all, first those of three stones, then those of four and of five.

Alnus, the mechanic, spared him the labour. Whether there are three stones or a million, he said, the proof is the same.

```figura nome=fermo
The proof that on the pavement no shape can stand still. Empty columns are left uncoloured.
```

```calcolo titolo="The absence of still shapes"
Suppose that a shape made of a finite number of stones does not change. In its highest row take the leftmost stone. The two columns above it and the one on its left are empty. Only three possible neighbours are left to it, one on the right and two below.

To stay it needs three occupied neighbours, or five. It therefore has all three, and in particular it has a companion on its right.

Above the two stones lies an empty column that touches both. Of its other neighbours two are in its own row and two in the row above, and those rows hold no stones. Its occupied neighbours are exactly two, and at the next wave the column receives a stone. The shape has changed, against the hypothesis.
```

On squares the argument fails, and a block of four squares is enough to refute it. On the pavement a shape can last only by changing. This is the first remarkable fact about these games. From a rule two lines long one can prove properties that hold for infinitely many shapes, and none of them was written in the rule.

## A shape that walks {#aliante}

The shape of ten stones has a smaller relative on squares, which occupies five of them and is called a glider. After four generations it is itself again, one square lower and one square to the right. It turns up all the time, because it arises easily from the remains of other shapes.

```figura nome=fauna
Four shapes from Conway’s game. The first stands still, the second and third repeat, the fourth repeats somewhere else.
```

Posidonia, the harbour pilot, saw nothing strange in any of this. Every day she steered ships over water that rose and fell almost in the same place while the wave went by. A wave, she said, is a way of moving that water receives and hands on. The glider is a way of being arranged that squares receive and hand on. After twenty-four generations none of the starting squares belongs to it any longer, and whoever has followed it with the eye does not hesitate to call it the same.

```calcolo titolo="The greatest speed of a shape"
The state of a square depends on those that touch it. A piece of news therefore cannot travel by more than one square per generation, and this speed, which players write as $c$, is a limit for any shape. The glider advances by one square along the diagonal every four generations, and its speed is $c/4$. The shape of ten stones advances by one column every five waves, which gives $c/5$.
```

An organism is made in the same way. Nearly all the molecules of a human being are replaced in the course of a life, while the arrangement goes on. In the seventies Humberto Maturana and Francisco Varela proposed to make this the definition of the living. An organism is a network of processes that produce the components of which the network itself is made, and that mark it off from its surroundings. In 2004 Randall Beer chose the glider in order to test the definition on a case where nothing is hidden. Each square of the glider fills because the others are arranged in that way, and the overall effect is a glider.

The likeness has a boundary, and the boundary can be measured. Take a glider and invert a single square, among the five that it occupies and the seventeen that touch it. Then follow the next hundred and twenty generations.

```figura nome=ferita
A glider disturbed in each of the twenty-two squares that it occupies or that touch it, one at a time.
```

In nine cases out of twenty-two nothing is left. In the other thirteen different shapes remain. In three of them the disorder spreads, and new gliders come out of it, bound elsewhere. In none does the first one resume its journey. The homeostat of chapter 2 behaves in the opposite way. Cut one of its wires, and a relay looks for another connection until the needles return within their limits. The homeostat possesses a measure of its own state, and something that acts when the measure is wrong. The glider keeps its shape as long as nobody touches it. Lasting and regulating oneself are two distinct abilities, and an organism has both.

## A number that comes back {#ceneri}

Cyperus counted the stones. He had ordered the apprentices to begin in a different way each time, with few stones, with many, with almost every column occupied. At the end of each trial he found roughly the same number, fewer than two for every hundred columns. Conway’s players call ash what is left when a game has calmed down, and on squares too the quantity of ash is almost constant.

```figura nome=ceneri
The share of places occupied when the board has calmed down, against the share at the start. Means of twelve boards of 128 rows for squares, of twenty boards of 100 rows for hexagons.
```

On squares about three in every hundred remain occupied, provided that the share at the start lies between 15 and 70 per cent. On hexagons 1.8 remain, and the interval reaches up to 90 per cent. Games that begin within these limits have forgotten their own beginning.

One can try to predict the number with the same calculation by Derrida that in the previous chapter described how an error spreads among the lamps. The assumption is that the neighbours of every square are occupied at random.

```calcolo titolo="The value expected from chance"
Let $p$ be the share of occupied squares. If the eight neighbours are independent, the probability that exactly $k$ of them are occupied is $\binom{8}{k} p^k (1-p)^{8-k}$. A square is occupied in the next generation if it was empty with three occupied neighbours, or occupied with two or three. Adding the three cases

$$p' = 28 \, p^3 (1-p)^5 (3-p)$$

For $p = 0.4$ this gives 0.362, and the bench gives the same value after one generation. The share no longer changes when $28 \, p^2 (1-p)^5 (3-p) = 1$. The solutions between zero and one are 0.192, from which the smallest deviation leads away, and 0.370, towards which everything converges.
```

```figura nome=incontri
The share occupied in the next generation, against the present one, if the neighbours were independent. Where the curve meets the diagonal the share does not change.
```

The calculation is exact for the first generation and is then wrong by a factor of twelve. It predicts 37 per cent, and 3 is what one observes. On the paths the same assumption led to the right result, because the lamps watched by two apprentices hardly ever had anything to do with one another. Here the neighbours of a square are neighbours of each other, and after one move their states are no longer independent. If the squares were shuffled at every generation, the board really would stay at 37 per cent. The difference between the two numbers is the work of the arrangement.

Ilex wished to see what a disturbance would do. When the pavement had calmed down he had two columns in every hundred inverted, chosen at random, by laying a stone where there was none and removing it where there was one.

```banco nome=colpo titolo="A perturbation half way through the game" vista=garden
// A game that is already calm is disturbed, and then left to itself.

// The share of squares inverted in a single instant.
param "squares inverted" w = 0.02 in 0..0.2;
// Fifteen hundred generations before the blow, as many after it.
let V = life(64, 0.4, 3000, w);
// The share shortly before the blow.
show "squares occupied before" alive(V, 1499);
// The share at the instant of the blow.
show "squares occupied just after" alive(V, 1500);
// The share at the end.
show "squares occupied at the end" alive(V, 3000);
// How many of the squares occupied before still are at the end.
show "squares still in their place" same(V);
```

```figura nome=colpo
A board of eighty rows, disturbed after fifteen hundred generations.
```

On squares the share returns to its earlier value, and on average three quarters of the squares occupied before the blow are no longer so at the end. On the pavement, where the shapes are small and far apart, the number returns just as well and almost two thirds of the stones keep their place. An observer who received only Cyperus’s count would see a disturbance and a correction. He would report that the island possesses a regulator of stones, and would look for its seat.

There is no such seat. No square knows the share, and none acts to correct it. The number is a typical property of the rule, as the quantity of motionless lamps was of networks with two connections. It comes back because every upset area burns itself out, leaving the same ash as all the others. One sign allows the difference to be recognised. If the rule is changed the number changes too, and nothing opposes the change. The engine of chapter 1, by contrast, keeps its speed when the dry wind places it in new conditions.

```avanzato titolo="Patterns without a past"
Many different games end in the same ash, and the past cannot be reconstructed. In 1962 Edward Moore drew an unexpected consequence from this. There are patterns that no other pattern can precede, and that are found on the board only if somebody has put them there. They were named gardens of Eden.

Divide a square of side $5n$ into $n^2$ tiles of side 5. An empty tile and one with only its central square occupied produce the same next generation, whatever the rest is like. Among the $2^{25}$ states of a tile at most $2^{25} - 1$ therefore lead to distinct outcomes, and the whole square has at most $(2^{25} - 1)^{n^2}$ outcomes. The square determines, in the next generation, an inner square of side $5n - 2$, which can be in $2^{(5n-2)^2}$ states. If

$$(2^{25} - 1)^{n^2} < 2^{(5n-2)^2}$$

some of these states come from no other. The inequality holds when $n$ is at least 465,163,192. The argument proves that a pattern without a past exists and points to none in particular. The first was found by Roger Banks in 1971, and fits in a rectangle of 9 squares by 33.
```

## Fifty dollars {#cannone}

Conway believed that no pattern could grow without limit, and was unable to prove it. In Gardner’s column he offered fifty dollars to whoever proved or refuted the conjecture before the end of 1970. A group at the Massachusetts Institute of Technology, led by William Gosper, replied in November with a pattern of 36 squares.

```figura nome=cannone
Gosper’s gun. Every thirty generations it is the same again and has produced a glider.
```

The pattern swings with a period of thirty generations, and at each swing a glider comes out. The occupied squares are 41 after one round, 46 after two, and $36 + 5g$ after $g$ rounds. On a board without edges they grow for ever. Conway paid the prize. He had obtained much more than an answer. A train of gliders at regular distances is a signal, and a signal can carry a message.

```figura nome=porta
The meeting of two gliders, read as a calculation. The presence and the absence of a glider stand for one and zero.
```

With guns as sources and meetings as gates one can assemble memories, counters, printers. In 1982 Elwyn Berlekamp, Conway and Richard Guy set out how to make a complete computer of it. Any program therefore has a translation into squares, and the game that follows carries it out.

```laboratorio nome=life
The island in relief, with the pavement and with Conway’s squares. Lay down the gliders and the gun, go back in time, follow sixty challenges up to a memory and to logic gates, explore all the rules.
```

The consequence is severe. Turing had proved in 1936 that no procedure can establish, for every program, whether it will ever stop. Let the program be translated so that the pattern dissolves when the calculation ends. A procedure able to say whether any given pattern will disappear would then be able to say whether any given program stops, and there is no such procedure. The rule is written in two lines, it contains nothing random, and the future of some patterns can be known only by running them. Alnus had proved in a few words a property of all motionless shapes. For the question “what will become of this one?” a general method is lacking, and the same difficulty will meet whoever wants to recognise a virus from its text.

## The description read twice {#copia}

Conway had started from an older problem. In September 1948, in Pasadena, John von Neumann had given a lecture on the theory of automata, and had asked whether a machine could build another equal to itself. Experience in workshops suggested that it could not. A lathe is more complicated than the parts it turns out, and it seemed that complication had to decrease at every step, from the builder to the thing built. Organisms have been doing the opposite for billions of years.

Von Neumann imagined a machine able to read a description and to make whatever it finds written there. It can be handed the description of itself. Out comes a copy that has every part except the description, and that therefore cannot go on. To include the description in the description would open an endless series. The solution consists in using the same tape in two ways, once as an order to be carried out and once as an object to be copied without being understood.

```figura nome=descrizione
Von Neumann’s machine. The same description is first interpreted and then copied.
```

Five years later the structure of DNA became known, and little by little it was understood that the cell uses its own tape in that way. Some of its machinery reads the tape, and makes proteins from it. Another part doubles it without regard to the meaning. An error in copying is handed down to the descendants, and an error in carrying out is not. Von Neumann had reached the same division of tasks for a reason of logic, knowing nothing of the chemistry.

To make the argument exact an environment with simple laws was needed. Stanislaw Ulam suggested to him a lattice of cells, each with a few states and attentive only to its neighbours. Von Neumann’s had 29 states and four neighbours, and the machine occupied many thousands of cells. It was unfinished at his death, in 1957. Arthur Burks completed it and published it in 1966. Conway was looking for something equally rich with only two states, and he found it. In 2010 Andrew Wade built in the game of life a pattern of 846,278 cells, called *Gemini*, which reads its own description, rebuilds itself further away and demolishes the original. Each copy takes 33,699,586 generations.

On the same board there are copies that need no tape. Let an empty square fill beside six neighbours as well, with the rest of the rule unchanged. A shape of twelve squares then produces another equal to itself in twelve generations. It does what a flame does when it passes from one branch to the next. It has no description, and a variation of the shape destroys it instead of being handed down. Only a copy that goes through a tape can accumulate differences, and therefore evolve.

The tape and the machine that reads it are also the two parts of a computer. A program is kept in memory as a piece of data, and becomes an order when the machine carries it out. It can therefore be both carried out and copied, and a program may contain the order to copy itself. Von Neumann’s construction needed nothing else in order to leave the realm of theory. An organism uses its own machine to multiply. A program can make use of somebody else’s.

## The permanence of form {#paragone}

| Aspect | The engine | The paths | The glider | The ash |
| --- | --- | --- | --- | --- |
| Constant elements | The speed | Nearly all the lamps | The shape | The number |
| Variable elements | The steam consumed | A few lamps, in a cycle | All the squares | The shapes and their places |
| Is there a measure of what stays the same | Yes, the balls | No | No | No |
| Effect of a small disturbance | It is corrected | It nearly always dies out | It destroys the shape | The number returns, the shapes do not |
| Effect of a change in the conditions | The speed changes little | Other lamps stop | The shape no longer exists | The number is a different one |

The last row sums up the result of the chapter. For the engine the conditions are the wind and the load, for the other columns they are the rule itself. The four columns describe four things that last, and whoever watched them for a short time, without touching them, could not tell them apart. A test tells them apart. One must change what lies around them, and see what resists.

## From the island to the Earth {#terra}

A cyclone crosses an ocean, and the air it holds on arrival has little in common with the air of its departure. It is a glider kept alive by the heat of the sea. A forest is made in the same way, on longer times, and so is an organism. On the Earth the shapes that pass are countless, and each borrows its matter from the others.

```figura nome=isola_4
The fourth loop of the island, the pavement, and what answers to it on the Earth.
```

The air also has a number that comes back. A molecule of oxygen stays in it for a few thousand years on average, then somebody breathes it and a leaf releases another. The species that produce it and those that consume it have changed many times, while the share has remained close to one fifth for a very long time. Whoever sees the work of a regulator in this constancy may be right. He may also be in the position of the observer of the stones, and call regulation the ordinary behaviour of a rule that nobody has changed.

For the planet the test in the table has been carried out. The Sun has grown brighter by about a third, the volcanoes have changed their pace, the continents have shifted. The rule of the game has changed, and it remains to be established which numbers gave way and which resisted. The chapters of the fourth part will do so for the temperature and for the gases, one at a time.

## A timetable in the third greenhouse {#pompa}

Ilex added a fourth line to the logbook. After the engine, the tanks and the lamps he wrote the stones, and as the cause he noted a rule equal for all. It seemed to him that with these four one could explain everything on the island that maintained itself.

The following night the pump of the third greenhouse, Bryum, poured water for two hours. It did so the night after too, at the same hour. It was no breakdown, since the pump worked perfectly. Somebody, or something, had given it a different timetable. Alnus pointed out that the cards of the island were orders for the machines, and at the same time pieces of cardboard that a punch could copy.

Ilex read the four lines again and found no explanation. A new order had appeared, it served whoever had brought it, and the island would have to recognise it before being able to correct it. The health office possessed a list of banned cards, and that card did not appear on it.

## Exercises {#esercizi}

### Exercise: Four squares in a row {#fila}

On an empty square board four consecutive squares of the same row are occupied. Draw the following generations under Conway’s rule, until the pattern no longer changes. Then say what happens when starting from three squares in a row.

```suggerimento
It helps to write in each square the number of its occupied neighbours, in the empty squares above and below the row as well.
```

```suggerimento
After one generation the occupied squares are six, in two columns of three.
```

```risposta
The two squares at the ends have only one neighbour and empty. The two in the middle have two and stay. Above and below each of the middle ones an empty square has three neighbours, and fills. The result is a rectangle of two columns and three rows. In the next generation the two squares halfway up, which have five neighbours, empty, the four corners have three and stay, and to the right and to the left of the middle row one square fills. Six squares arranged in a ring remain, a shape known as a beehive. Every occupied square has two neighbours, no empty one has three, and nothing changes any more. Three squares in a row become three in a column, then three in a row again, and never stop. One more square decides between rest and oscillation.
```

### Exercise: The first wave {#prima_onda}

Half the columns of the pavement carry a stone, at random. Calculate what share will carry one after the first wave. Then say why the same calculation, applied again, would give a wrong value for the second.

```suggerimento
With six neighbours, each occupied with probability one half, the possible arrangements are $2^6 = 64$ and all have the same probability.
```

```suggerimento
There are 15 arrangements with two occupied neighbours, 20 with three, 6 with five.
```

```risposta
An empty column receives a stone in 15 cases out of 64, an occupied one keeps it in 26 cases out of 64. Half the columns are empty and half occupied, and the share is $\frac{1}{2} \cdot \frac{15}{64} + \frac{1}{2} \cdot \frac{26}{64} = \frac{41}{128} \approx 0.32$. The bench of the pavement, with a share of one half at the start, gives the same value. For the second wave the neighbours would have to be still independent. Two adjacent columns, however, have neighbours in common, and after the first wave their states depend on the same stones. The calculation treats as random some arrangements that the rule has made rarer or more frequent.
```

### Exercise: An overcrowded board {#affollato}

The program fills 85 per cent of the squares, and almost nothing is left of the game. Correct the share at the start, so that 30 per cent is occupied. The rest must stay unchanged.

```inizio
// A game that dies of crowding.

// This line needs correcting: the second quantity is the share at the start.
let V = life(40, 0.85, 600, 0);
// What is left after six hundred generations.
show "squares occupied at the end" alive(V, 600);
```

```soluzione
// A game that leaves the usual ash.

// At the start thirty per cent of the squares are occupied.
let V = life(40, 0.3, 600, 0);
// What is left after six hundred generations.
show "squares occupied at the end" alive(V, 600);
```

```suggerimento
The first quantity of `life` is the number of rows, the third the number of generations.
```

```sbagliata
let V = life(40, 0.8, 600, 0);
show "squares occupied at the end" alive(V, 600);
```

### Exercise: The mark of a blow {#segno}

The program follows the pavement for four hundred waves, and nobody disturbs it. Have 5 per cent of the columns inverted halfway through, and see how many stones are still in their place. The rest must stay unchanged.

```inizio
// A pavement that nobody touches.

// This line needs correcting: the last quantity is the share of columns inverted.
let V = hexlife(40, 0.4, 400, 0);
// The share of stones still in their place.
show "stones in their place" same(V);
// The share of stones at the end.
show "columns occupied at the end" alive(V, 400);
```

```soluzione
// A pavement struck halfway through.

// Five columns in every hundred are inverted at the two hundredth wave.
let V = hexlife(40, 0.4, 400, 0.05);
// The share of stones still in their place.
show "stones in their place" same(V);
// The share of stones at the end.
show "columns occupied at the end" alive(V, 400);
```

```suggerimento
Five per cent is written 0.05.
```

```sbagliata
let V = hexlife(40, 0.05, 400, 0);
show "stones in their place" same(V);
show "columns occupied at the end" alive(V, 400);
```

## Further reading {#letture}

- M. Gardner, *Mathematical Games. The Fantastic Combinations of John Conway’s New Solitaire Game “Life”*, “Scientific American” 223 (1970), no. 4, pp. 120-123.
- E. R. Berlekamp, J. H. Conway, R. K. Guy, *Winning Ways for Your Mathematical Plays*, Academic Press, London 1982, volume 2, chapter 25.
- J. von Neumann, *Theory of Self-Reproducing Automata*, edited by A. W. Burks, University of Illinois Press, Urbana 1966.
- N. Brown and others, *Conway’s Game of Life is Omniperiodic*, arXiv:2312.02799 (2023).
- C. Bays, *A Note on the Game of Life in Hexagonal and Pentagonal Tessellations*, “Complex Systems” 15 (2005), pp. 245-252.
- R. D. Beer, *Autopoiesis and Cognition in the Game of Life*, “Artificial Life” 10 (2004), pp. 309-326.
- E. F. Moore, *Machine Models of Self-Reproduction*, “Proceedings of Symposia in Applied Mathematics” 14 (1962), pp. 17-33.
- H. R. Maturana, F. J. Varela, *Autopoiesis and Cognition. The Realization of the Living*, Reidel, Dordrecht 1980.
