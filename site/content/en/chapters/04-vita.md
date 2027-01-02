---
sottotitolo: Chronicles of Themis · The pavement
apertura: Beneath Typhon the lava has split into six-sided columns of basalt. At every return of the wave the apprentices laid some white stones on them and took others away, and no stone ever passed from one column to the next. Ilex, the steward, nevertheless saw a shape walk across the pavement.
copertina: selciato
---

## A solitaire without a player {#rubrica}

The player chooses only the starting position, then looks on. Such was the solitaire that the readers of *Scientific American* found in October 1970 in Martin Gardner’s column, and it had been invented by John Horton Conway, who taught mathematics at Cambridge. Some counters are laid out on a very large board, then a rule is applied, always the same, which decides which ones to take away and where to add more. Each arrangement is wholly determined by the one before. What is left to the player is the task of carrying out the rule and watching.

Conway called it *Life*, because the appearing and disappearing of the counters reminded him of a population. The rule considers the eight squares that surround a given one, by side and by corner. An occupied square stays occupied if it has two or three occupied neighbours, and otherwise empties, through isolation or through overcrowding; an empty square fills when exactly three of its neighbours are occupied. All the squares change at the same instant, and each change is called a generation.

```figura nome=conto
Conway’s rule on four squares, before and after one generation.
```

Conway had arrived at those numbers after many attempts. He was looking for a game whose outcome would be hard to foresee, and had set himself three conditions. For no pattern was it to be easy to prove that the counters would grow without limit. Some were to give the impression of doing so. Others, very simple ones, were to go on changing for a long time before stopping or vanishing.

The conditions are more severe than they seem. Fill a board of a hundred rows at random and change by one unit one of the three numbers of the rule. In five cases out of six everything stops within fifty generations; in the sixth, the one in which a square fills beside two neighbours, a uniform disorder occupies 35 per cent of the squares indefinitely. With Conway’s numbers more than a thousand generations are often needed.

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

In the first few dozen generations the greater part of the board empties. A few restless regions remain, which move about and collide, and behind them small patterns, still or pulsating. Sooner or later the restlessness ceases, and in half of the games this happens within about nine hundred generations. Anyone who compares two samples will find patterns differently arranged, and of the same species.

## White stones {#selciato}

The apprentices who finished their turn with the lamps did not go to sleep. They went down to the eastern shore, where a flow from Typhon had shrunk as it cooled, and the fractures had divided it into regular columns, almost all of them six-sided. Each watched over about ten and had his pockets full of white stones. The bell they had given up. They went by the wave.

At every return of the water each of them looked at the six columns round one of his own, and counted those that bore a stone. On an empty column he laid one if they were two; on an occupied column he left it if they were three or five, and otherwise took it away. Then all of them acted together, as on the paths, and waited for the next wave.

Conway had tried hexagons before choosing squares. A satisfactory rule for six-sided cells was described in 2005 by Carter Bays, and it is the one the apprentices follow. Bays asked for two things, that a game begun at random should end by calming down and that at least one shape should be capable of moving.

```figura nome=esagoni
Four shapes on hexagons, under Bays’s rule. Each step is a generation, that is, a wave.
```

Ilex sat down on a rock. Ten stones were arranged in a kind of net, near the water. After five waves the same shape lay one column further on, and after fifty it had travelled ten columns towards the volcano. Who was carrying it? He asked one of the apprentices. The boy answered that his stones had never left his columns, and that he knew nothing about shapes.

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

The pavement calms down much sooner than Conway’s board, usually within a hundred waves or so. Three quarters of the shapes that remain are pairs, that is, two neighbouring stones that turn crosswise at every wave. The clerk Cyperus, who liked lists, observed that there were no shapes that stood still, and he proposed to look for one by trying them all, first those of three stones, then those of four and of five.

The mechanic Alnus spared him the work. Whether it is three stones or a million, he said, the proof is the same.

```figura nome=fermo
The proof that on the pavement no shape can stand still. Empty columns are left uncoloured.
```

```calcolo titolo="The absence of still shapes"
Try with two stones side by side. Each has a single companion and goes away, while the two empty columns that touch both receive one: the pair has turned across. Try with three stones gathered in a triangle. Each has two companions, all three go away, and three others appear further out. Cyperus could have filled his register with failed trials, and none would have told him what happens with the stones that he had not yet laid. What is needed is a place that every shape possesses, whatever its size.

The place exists. Suppose that a shape made of a finite number of stones does not change, and in its highest row take the leftmost stone. The two columns above it and the one on its left are empty. Only three possible neighbours are left to it, one on the right and two below.

To stay it needs three occupied neighbours, or five. Since it can have three at most, it has all three, and in particular it has a companion on its right.

Above the two stones lies an empty column that touches both. Of its other neighbours two are in its own row and two in the row above, and those rows hold no stones. Its occupied neighbours are exactly two, and at the next wave the column receives a stone. The shape has changed, against the hypothesis.

The argument has never asked how many the stones were. It has asked only that they be finite in number, because a shape without end might not have a highest row.
```

On squares the argument fails, and a block of four squares is enough to refute it. On the pavement a shape can last only by changing. This is the first remarkable fact about these games: with a rule of two lines one can prove properties that hold for infinitely many shapes, and none of them was written in the rule.

## A shape that walks {#aliante}

On squares the shape of ten stones has a smaller relative, which occupies five squares and is called a glider. After four generations it finds itself identical, one square lower down and one further to the right. One meets it all the time, because it arises easily from the remains of other patterns.

```figura nome=fauna
Four shapes from Conway’s game. The first stands still, the second and third repeat, the fourth repeats somewhere else.
```

Posidonia, the harbour pilot, found nothing strange in all this. Every day she took ships over water that rose and fell almost in the same place, while the wave went by. A wave, she said, is a way of moving that the water receives and hands on. In the same way the glider is a way of being arranged that the squares receive and hand on: after twenty-four generations none of those it started from belongs to it any longer, and whoever has followed it with the eye does not hesitate to call it the same.

```calcolo titolo="The greatest speed of a shape"
Prepare two identical boards, and in the second change a single square. In the next generation that square and the eight that touch it may differ, because all the others have looked at the same neighbours. After ten generations the differences are still enclosed in a square of 21 squares a side, and anyone watching a square further off would not know that something has happened.

The state of a square depends on those that touch it, and a piece of news cannot travel by more than one square per generation. Players write this speed as $c$, the letter that physicists keep for light. In both cases it is a limit for any message, and it is the same for all. In the world of the physicists it had to be measured. Here it can be read in the rule.

A shape that moves is itself a piece of news that advances, and therefore cannot exceed $c$. The glider stays well below it: it goes forward by one square along the diagonal every four generations, and its speed is $c/4$. The shape of ten stones advances by one column every five waves, which gives $c/5$.
```

An organism too is made in this way. Almost all the molecules of a human being are replaced in the course of a life, while the arrangement goes on. In the 1970s Humberto Maturana and Francisco Varela proposed making this the definition of the living: an organism is a network of processes that produce the components of which the network itself is formed, and that separate it from the environment. In 2004 Randall Beer chose the glider to put the definition to the test on a case in which nothing stays hidden. Each square of the glider fills because the others are arranged in that way, and the overall effect is a glider.

The likeness has a boundary, which can be measured. Take a glider and invert a single square, among the five that it occupies and the seventeen that touch it. Then follow the next hundred and twenty generations.

```figura nome=ferita
A glider disturbed in each of the twenty-two squares that it occupies or that touch it, one at a time.
```

In nine cases out of twenty-two nothing remains. In the other thirteen different patterns remain, and in three of these the disorder spreads, and new gliders come out of it bound elsewhere. In none does the first resume its journey. The homeostat of chapter 2 behaves in the opposite way: a wire is cut, and a relay looks for another connection until the needles return within the limits. The homeostat possesses a measure of its own state and something that acts when the measure is wrong. The glider keeps its shape as long as nobody touches it. To last and to regulate oneself are two distinct abilities, and an organism has both.

## A number that comes back {#ceneri}

Cyperus counted the stones. He had ordered the apprentices to begin in a different way each time, with few stones, with many, with almost all the columns occupied, and at the end of every trial he found much the same number, fewer than two for every hundred columns. Conway’s players call ash what is left when a game has calmed down. For squares, too, the quantity of the ash is almost constant.

```figura nome=ceneri
The share of places occupied when the board has calmed down, against the share at the start. Means of twelve boards of 128 rows for squares, of twenty boards of 100 rows for hexagons.
```

On squares about three in a hundred stay occupied, provided that at the start a share between 15 and 70 per cent of them is. On hexagons 1.8 stay so, and the interval extends as far as 90 per cent. The games that begin within these limits have forgotten their own beginning.

One can try to predict the number with the same calculation of Derrida’s that in the previous chapter described the spreading of an error among the lamps. One supposes that the neighbours of every square are occupied at random.

```calcolo titolo="The value expected from chance"
Fill a large board by drawing by lot two squares out of five. A square has eight neighbours, and the probability that exactly three of them are occupied is 0.279, that two are occupied is 0.209. In the next generation there are born the empty squares that have three occupied neighbours, $0.6 \cdot 0.279 = 0.167$, and there stay the occupied ones that have two or three, $0.4 \cdot 0.488 = 0.195$. The sum is 0.362. The bench, after one generation, gives the same value.

With letters, let $p$ be the share of occupied squares. If the eight neighbours are independent, the probability that exactly $k$ of them are occupied is $\binom{8}{k} p^k (1-p)^{8-k}$, and adding the three cases

$$p' = 28 \, p^3 (1-p)^5 (3-p)$$

The share no longer changes when $28 \, p^2 (1-p)^5 (3-p) = 1$. The solutions between zero and one are two, and they differ in character. From 0.192 the smallest deviation leads away: starting from 0.15 the share decreases until it vanishes, starting from 0.25 it increases. Towards the second, 0.370, everything converges.

The count is exact for the first generation. For the second it supposes that the squares have been shuffled again, like the cards between one hand and the next, and on the board nobody shuffles them. Every square has left a trace in its own neighbours, and finds them again beside it.
```

```figura nome=incontri
The share occupied in the next generation, against the present one, if the neighbours were independent. Where the curve meets the diagonal the share does not change.
```

The calculation is exact for the first generation and is then wrong by a factor of twelve. It predicts 37 per cent, and 3 are observed. On the paths the same hypothesis led to the right result, because the lamps watched by two apprentices almost never had anything to do with one another; here the neighbours of a square are neighbours of each other, and after one move their states are no longer independent. If the squares were shuffled at every generation, the board really would keep to 37 per cent. The difference between the two numbers is the work of the arrangement.

Ilex wished to see what a disturbance would do. When the pavement had calmed down he had two columns in every hundred inverted, chosen at random, by laying a stone where there was none and taking it away where there was one.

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

On squares the share returns to its starting value, and on average three quarters of the squares that were occupied before the blow are no longer so at the end. On the pavement, where the shapes are small and far apart, the number comes back all the same and almost two thirds of the stones stay in their places. An observer who received only Cyperus’s count would see a disturbance and a correction. He would report that the island has a regulator of stones, and would look for its seat.

The seat does not exist. No square knows the share, and none acts to correct it. The number is a typical property of the rule, as the quantity of still lamps was of networks with two connections, and it comes back because every region thrown into confusion burns itself out and leaves the same ash as all the others. One sign makes the difference recognisable. If the rule is changed the number changes too, and nothing opposes the change, while the engine of chapter 1 maintains its speed when the dry wind makes it meet new conditions.

```avanzato titolo="Patterns without a past"
An empty board stays empty. One with a single occupied square, in the next generation, is empty too. Whoever finds the empty board cannot know which of the two came before it, and many different games end in the same ash. In 1962 Edward Moore drew an unexpected consequence from this, the same that can be observed in a hall with as many chairs as there are people: if two are sitting on the same one, a chair has been left empty. The people are the states of today, the chairs those of tomorrow. There must exist patterns that no other can precede, and that are found on the board only if somebody has put them there. They were named gardens of Eden.

The analogy has a weak point, and the proof must repair it. A square determines, in the next generation, only a smaller square, because at the border there intervene neighbours that are not known. The chairs are fewer than the people, and that two people are on the same one no longer proves anything. One must count.

Divide a square of side $5n$ into $n^2$ tiles of side 5. An empty tile and one with only its central square occupied produce the same next generation, whatever the rest is like. Of the $2^{25}$ states of a tile at most $2^{25} - 1$ lead to distinct outcomes, and the whole square has at most $(2^{25} - 1)^{n^2}$ outcomes. The inner square that results has side $5n - 2$, and can be in $2^{(5n-2)^2}$ states. If

$$(2^{25} - 1)^{n^2} < 2^{(5n-2)^2}$$

some of these states come from no other. What is lost at the border grows like the side, what is gained in the tiles grows like the surface, and the surface prevails in the end. The gain of each tile is minute, one state in thirty-three million, and the inequality holds only when $n$ is at least 465,163,192.

The argument proves that a pattern without a past exists and points to none in particular. The first was found by Roger Banks in 1971, and fits in a rectangle of 9 squares by 33.
```

## Fifty dollars {#cannone}

Fifty dollars, offered in Gardner’s column, awaited whoever proved or disproved by the end of 1970 a conjecture of Conway’s: he believed that no pattern could grow without limit, and could not manage to prove it. A group from the Massachusetts Institute of Technology, led by William Gosper, answered in November with a pattern of 36 squares.

```figura nome=cannone
Gosper’s gun. Every thirty generations it is the same again and has produced a glider.
```

The pattern oscillates with a period of thirty generations, and at every oscillation a glider comes out of it. The occupied squares are 41 after one turn, 46 after two, and $36 + 5g$ after $g$ turns; on a board without borders they grow without end. Conway paid the prize. He had obtained much more than an answer. A succession of gliders at regular distances is a signal, and a signal can carry a message.

```figura nome=porta
The meeting of two gliders, read as a calculation. The presence and the absence of a glider stand for one and zero.
```

With guns as sources and meetings as gates one can compose memories, counters, printers. In 1982 Elwyn Berlekamp, Conway and Richard Guy set out the way to make a complete computer of it. Any program therefore has a translation into squares, and the game that results from it carries it out.

```laboratorio nome=life
The island in relief, with the pavement and with Conway’s squares. Lay down the gliders and the gun, go back in time, follow sixty challenges up to a memory and to logic gates, explore all the rules.
```

The consequence is severe. Turing had proved in 1936 that no procedure can establish, for every program, whether it will sooner or later halt. Let the program be translated in such a way that the pattern dissolves when the calculation ends: a procedure able to say whether any given pattern will disappear would then be able to say whether any given program halts, and no such procedure exists. The rule is written in two lines, it contains nothing random, and the future of some patterns can be known only by running them. Alnus had proved in a few words a property of all still shapes. For the question “what will become of this one?” a general method is lacking, and the same difficulty will present itself to anyone who wants to recognise a virus from its text.

## The description read twice {#copia}

A lathe is more complicated than the pieces it turns out. The experience of workshops suggested that complication must diminish at every step, from the builder to the thing built; but organisms have been doing the contrary for billions of years. In September 1948, in Pasadena, John von Neumann gave a lecture on the theory of automata, and asked himself whether a machine could build one equal to itself. Conway had started from this problem, older than his game.

Von Neumann imagined a machine able to read a description and to make what it finds written there. It can be handed the description of itself. Out comes a copy that possesses every part except the description, and that therefore cannot go on; to include the description in the description would open an endless series. The solution consists in using the same tape in two ways, a first time as an order to be carried out and a second as an object to be copied without being understood.

```figura nome=descrizione
Von Neumann’s machine. The same description is first interpreted and then copied.
```

Five years later the structure of DNA became known, and little by little it was understood that the cell uses its own tape in that way. One part of its apparatus reads it, and makes proteins from it. Another doubles it without regard for the meaning. An error in the copying is passed on to the descendants, and an error in the carrying out is not. Von Neumann had arrived at the same division of tasks for a reason of logic, without knowing anything about the chemistry.

To make the reasoning exact an environment with simple laws was needed. Stanislaw Ulam suggested to him a board of squares, each with few states and attentive only to its neighbours. Von Neumann’s had 29 states and four neighbours, the machine occupied many thousands of them, and it was unfinished at his death, in 1957; Arthur Burks completed it and published it in 1966. Conway was looking for something equally rich with only two states, and he found it. In 2010 Andrew Wade built in the game of life a pattern of 846,278 squares, known as *Gemini*, which reads its own description, rebuilds itself further away and demolishes the original. Each copy takes 33,699,586 generations.

On the same board there are copies that need no tape. Let it be laid down that an empty square also fills beside six neighbours, the rest of the rule being unchanged: a pattern of twelve squares then produces another one equal to it in twelve generations. It does what a flame does when it passes from one branch to the next. It has no description, and a variation of the pattern destroys it instead of being passed on. Only copying that goes by way of a tape can accumulate differences, and so evolve.

The tape and the machine that reads it are also the two parts of a computer. A program is kept in the memory as a piece of data, and becomes an order when the machine carries it out; it can therefore be both carried out and copied, and a program can contain the order to copy itself. Nothing else was missing for von Neumann’s construction to leave the realm of theory. An organism uses its own machine in order to multiply. A program can make use of somebody else’s.

## The permanence of form {#paragone}

| Aspect | The engine | The paths | The glider | The ash |
| --- | --- | --- | --- | --- |
| Constant elements | The speed | Nearly all the lamps | The shape | The number |
| Variable elements | The steam consumed | A few lamps, in a cycle | All the squares | The shapes and their places |
| Is there a measure of what stays the same | Yes, the balls | No | No | No |
| Effect of a small disturbance | It is corrected | It nearly always dies out | It destroys the shape | The number returns, the shapes do not |
| Effect of a change in the conditions | The speed changes little | Other lamps stop | The shape no longer exists | The number is a different one |

The last row gathers up the result of the chapter. For the engine the conditions are the wind and the load, for the other columns they are the rule itself. The four columns describe four things that last, and whoever observed them for a short time, without touching them, could not tell them apart. What tells them apart is a test. One must change what lies around them, and see what offers opposition.

## From the island to the Earth {#terra}

A cyclone crosses an ocean, and the air it contains on arrival has little in common with that of its departure. It is a glider kept alive by the heat of the sea. A wood is made in the same way, on a longer scale of time, and so is an organism. On the Earth the shapes that pass are very many, and each borrows its matter from the others.

```figura nome=isola_4
The fourth loop of the island, the pavement, and what answers to it on the Earth.
```

The air also possesses a number that comes back. A molecule of oxygen stays in it for some thousands of years on average, then someone breathes it and a leaf sets another free; the species that produce it and those that consume it have changed many times, while its share has stayed close to a fifth for very long periods. Whoever sees in this constancy the work of a regulator may be right. He may also be in the position of the observer of the stones, and be calling regulation the ordinary behaviour of a rule that nobody has changed.

For the planet the test of the table has been carried out. The Sun has become about a third brighter, the volcanoes have changed their rhythm, the continents have moved. The rule of the game has changed, and it remains to be established which numbers have given way and which have resisted. The chapters of the fourth part will do so for the temperature and for the gases, one at a time.

## A timetable in the third greenhouse {#pompa}

Ilex added a fourth line to the register. After the engine, the tanks and the lamps he wrote the stones, and as their cause he noted a rule that was the same for all. It seemed to him that with these four one could explain everything on the island that maintained itself.

The following night the pump of the third greenhouse, Bryum, poured water for two hours. It did so again the night after, at the same hour. A fault was out of the question, because the pump was working perfectly well: someone, or something, had given it a different timetable. Alnus pointed out that the cards of the island were orders for the machines, and at the same time pieces of cardboard that a punch could copy.

Ilex read the four lines again and found no explanation. A new order had appeared, it served whoever had brought it, and the island would have to recognise it before it could correct it. The office of health had a list of forbidden cards. That card was not on it.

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
Write in every square the number of its occupied neighbours. Along the row one reads 1, 2, 2, 1: the two squares at the ends empty, the two in the middle stay. Above and below each of the middle ones an empty square has three neighbours, and fills. The result is a rectangle of two columns and three rows.

Count the neighbours again. The two squares halfway up have five of them and empty, the four corners have three and stay, and to the right and to the left of the middle row one square fills. Six squares arranged in a ring remain, a shape known as a beehive. Every occupied square has two neighbours, no empty one has three, and nothing changes any more.

Three squares in a row become three in a column, then three in a row again, and never stop. The rule is the same, and acts on every square without knowing how many there are in all. One more square decides between rest and oscillation, and no examination of the rule would have announced it without carrying it out.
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
The six columns that surround one can be occupied in 64 ways, all equally probable. In 15 the stones are two, in 20 they are three, in 6 they are five. An empty column receives one in 15 cases out of 64, an occupied one keeps its own in $20 + 6 = 26$ cases out of 64. Half the columns are empty and half occupied, and the share is

$$\frac{1}{2} \cdot \frac{15}{64} + \frac{1}{2} \cdot \frac{26}{64} = \frac{41}{128} \approx 0.32$$

The bench of the pavement, with a share of one half at the start, gives the same value.

To repeat the count with 0.32 would be to suppose that the columns have been filled at random again. Two adjacent columns, however, have neighbours in common, and after the first wave their states depend on the same stones. Some arrangements have become rarer, others more frequent, and the calculation would go on giving them all the same weight. Chance was in the hands of whoever laid the stones. After the first wave it is the rule that arranges them.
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
