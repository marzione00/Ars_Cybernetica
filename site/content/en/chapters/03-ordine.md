---
sottotitolo: Chronicles of Themis · The lamps of the paths
apertura: A hundred apprentices each watched two lamps of others and set their own according to a whim of the first evening. The steward Ilex expected an endless flickering. He found the paths almost motionless, and nobody who was the cause of it.
copertina: sentieri
---

## A student of medicine and a box of cards {#schede}

A box of punched cards contained a network of imaginary genes. To each of them Stuart Kauffman, who was studying medicine in San Francisco, had assigned two other genes, drawn by lot, and any rule whatever for answering to their state. It was the middle of the 1960s, and biology had lately discovered that genes command one another: in Paris François Jacob and Jacques Monod had shown that in the bacterium of the intestine a gene can produce a substance that keeps another switched off, and that a sugar can remove it. A cell could thus be imagined as a multitude of switches, each on or off according to the state of some others. A human being possesses thousands of them, and nobody had any idea how they were connected.

How precise did those connections have to be for the cell to behave in an orderly way? His teachers judged the question a strange one. The ordinary answer was that they had to be very precise indeed, and that selection had perfected them one by one. Kauffman had connected them at random, and he entrusted the network to a computer.

One might have predicted complete disorder. Instead the network almost at once entered a short cycle, and repeated it without variation. He tried other networks, built with other draws, and the result was the same. In 1969 he published it in the *Journal of Theoretical Biology*, in an article of thirty pages on the stability of genetic nets built at random. He maintained that a part of the order of living things might not have been produced by selection, for the reason that it was already present when selection began.

## A hundred lamps {#sentieri}

Along the paths of Themis Ilex had one of Kauffman’s networks before his eyes. Every lamp was lit or out. Every apprentice watched two of them, chosen on the first evening, and possessed a rule that established what to do in each of the four possible cases; at every stroke of the bell, that is every half hour, all of them looked and all of them acted at the same instant. The rules had been invented without consultation, and never changed.

```banco nome=sentieri titolo="The lamps of the paths" vista=lamps
// A hundred lamps, each governed by an apprentice who watches some of the others.

// How many lamps each apprentice watches.
param "lamps watched" K = 2 in 0..6;
// For how many strokes the paths are followed.
param "strokes" r = 200 in 20..400;
// A random rule says “lit” once in two times.
let L = lamps(100, K, 0.5, r);
// The lamps that never change in the second half of the time.
show "lamps that stay still" still(L);
// After how many strokes the pattern repeats; zero if it has not repeated yet.
show "strokes before the pattern repeats" cycle(L);
// How many lamps would be different at the end, if one of them were inverted halfway through.
show "lamps altered by a single inversion" touched(L);
```

In the drawing every row is a stroke and every column a lamp. After about ten rows the greater part of the columns becomes uniform. On average three lamps out of four remain still, and the others repeat a pattern that in half of the cases does not exceed five strokes. Another sample corresponds to another crew, with other whims. The lamps that stop are different, their quantity is similar.

That the pattern should sooner or later repeat itself is not surprising. The rules are fixed, the state of all the lamps at one stroke determines the state at the next, and the possible states are finite in number. When one already seen comes back, everything that had followed it comes back too.

```figura nome=stati
The states of three lamps. Another choice of the rules would give other arrows, and always at least one ring.
```

The surprise concerns the length. A hundred lamps can be in $2^{100}$ states, a number of thirty-one digits. A network that ran through them at random would have to wait a very long time before meeting one already seen.

```calcolo titolo="The expected duration of disorder"
Take eight slips of paper, and write on each of them a number from one to eight. On the back write another, drawn by lot among the same eight, without excluding that the same one comes out again. The game has a single rule: one reads the back of a slip and passes to the slip that bears the number read. Sooner or later one returns to a slip already seen, and from then on the path repeats itself. It remains to be known after how many steps.

The first step leads to a new slip with probability $7/8$, the second with probability $6/8$, the third with probability $5/8$. The product is 0.41, and the repetition comes more often within the third step than after it. The same count explains why in a room with twenty-three people it is more likely to find two equal birthdays than to find none, although the days of the year are 365. The steps correspond to the people, the slips to the days. In both cases the repetition becomes likely when the steps are about as many as the square root of the possibilities.

The eight slips are the eight states of the preceding figure, which has three lamps. With $N$ lamps the slips are $2^N$, and the square root is $2^{N/2}$. The path usually comes back into itself at a point along the way, and the cycle comprises only the steps made from that point on. When this is taken into account, its median length is about

$$\frac{1}{2} \cdot 2^{N/2}$$

For $N = 100$ this gives $2^{49} \approx 5.6 \cdot 10^{14}$ strokes. At two strokes an hour this makes thirty-two billion years, more than twice the age of the universe.

The slips describe faithfully a network in which every apprentice watches all the lamps. Two states that differ by a single lamp present him with two different lines of his rule, and the back of one slip has no relation to the back of another. The analogy ceases when the lamps watched are two. The apprentice then answers in the same way to all the states in which those two are alike, similar slips bear similar numbers on the back, and the typical cycle is five strokes long.
```

## The origin of the frost {#gelo}

Cyperus, the clerk of the office of health, loved lists, and proposed writing out all the possible rules. Whoever watches two lamps can see them in four states, and to each he answers in two ways. The rules are sixteen.

```figura nome=regole
The sixteen rules for an apprentice who watches two lamps. The four squares are the answers to the four states.
```

The list contained the explanation. Two rules always answer in the same way, and one lamp in eight is therefore still from the first evening. In twelve rules one of the two states of a lamp that is watched decides the answer by itself: an apprentice who lights his own when at least one of the two is lit has no need to look at the second, if the first is lit. Kauffman calls rules of this type canalising. Only two in sixteen, that of lighting if the two lamps are alike and that of lighting if they are different, oblige one always to look at both.

The still lamps stop the others. An apprentice who watches a motionless one has in fact a single lamp to follow; if his rule is canalising, and the motionless state is the one that decides, he stops as well, and whoever watches him finds himself in the same condition.

```figura nome=gelo
A network of a hundred lamps. At every pass those stop that watch only lamps which are still, or one that is enough to decide.
```

The process leaves behind it a motionless region that crosses the whole island, and within it a few groups of lamps that are still free. These groups no longer communicate, because every road between one and another passes through lamps that do not change. Each repeats its own short cycle on its own account. The previous chapter had shown that a search succeeds only if the system is divided into independent parts. Here the division comes about by itself.

```avanzato titolo="The extent of the frost"
An apprentice watches two lamps, and lights his own when at least one of the two is lit. Suppose it is known that the first will never change. If it is still and lit, the second no longer counts: the answer is always the same, and this apprentice too is still. If it is still and out, he must go on watching the second, and he copies its state.

With other rules one reasons in the same way. When one of the two lamps is still, two boxes of the rule remain in use, one for each state of the other, and each contains “lit” or “out” with equal probability: the two answers coincide once in two times. When neither is still the boxes are four, and all of them coincide once in eight times. When both are still there is a single box, and the answer is decided. In general, if among the $K$ lamps watched there are $k$ that are still, there remain $2^{K-k}$ boxes, which contain the same answer with probability $2 \cdot 2^{-2^{K-k}}$.

So far only one apprentice has been spoken of. Let us now pass to the multitude, and let $f$ be the share of the lamps that are known to be still. In a very large network a watched lamp is still with probability $f$, and the share at the next pass is the mean of the preceding cases, each with its own weight:

$$f' = \sum_{k=0}^{K} \binom{K}{k} f^{k} (1 - f)^{K-k} \, 2^{\,1 - 2^{K-k}}$$

With $K = 2$ the weights are $(1-f)^2$, $2f(1-f)$ and $f^2$, the probabilities $\frac{1}{8}$, $\frac{1}{2}$ and $1$, and the sum is reduced to

$$f' = f + \frac{1}{8} (1-f)^2$$

At every pass the share gains an eighth of the square of what it lacks to reach one. Starting from zero it becomes 0.125, then 0.221, then 0.297. It rises ever more slowly, and no value less than one can bring it to a stop. With $K = 3$ the initial probability is $1/128$, and the sequence stops at 0.012. The frost starts from a few lamps and finds no others to bring to a stop.

The formula concerns the multitude, and of no single lamp does it say whether it will stop. In a network of a hundred lamps with $K = 2$ the passes stop on average 59. Others stop for a reason that the calculation does not contain, because the group to which they belong reaches a state that does not change.
```

## A lamp lit by mistake {#errore}

On the sixth evening an apprentice fell asleep, and his lamp stayed lit when it should have been out. How many others would be altered by it? Ilex wished to know, and the question resembles the one that the doctor Silene asked about diseases. It is treated in the same way. One imagines two identical islands, which differ by a single lamp, and at every stroke one counts how many are different.

In 1986 Bernard Derrida and Yves Pomeau found a simple calculation. They supposed that at every stroke the apprentices exchanged places and rules. No real network behaves like this; and yet in a very large network the hypothesis leads to the right result, because two distinct histories almost always meet different lamps.

```calcolo titolo="The difference after a stroke"
The two islands are alike in everything, except for one lamp. If every apprentice watches three of them, a hundred apprentices cast three hundred glances at a hundred lamps, and the wrong one receives three on average. Whoever watches it reads on the two islands two different lines of his own rule, and the two answers, drawn by lot, coincide once in two times. At the next stroke the lamps that differ are on average one and a half. With two glances for each apprentice they would be one, with a single glance half of one.

This is the coefficient $K/2$, and it is enough as long as the lamps that differ are few. When they are many the glances overlap: an apprentice who sees two different ones still consults two lines of the rule, and changes his answer once in two times, as if he had seen one. It is then convenient to count those who see none. If the share of the lamps that differ is $d$, a glance falls on a lamp that is alike with probability $1 - d$, and all the $K$ glances fall on such lamps with probability $(1 - d)^K$. The other apprentices answer differently once in two times, and at the next stroke

$$d' = \frac{1}{2} \left[ 1 - (1 - d)^K \right]$$

With $K = 1$ the difference is halved. With $K = 2$ one has $d' = d - d^2/2$: at every stroke the difference loses half of its own square, and decreases ever more slowly. With $K = 3$ at the beginning it grows by half at every stroke, then the overlapping glances hold it back, until $d'$ and $d$ are equal. When the cube is expanded and everything is divided by $d$ there remains

$$d^2 - 3d + 1 = 0$$

and the solution between zero and one is $d = (3 - \sqrt{5})/2 \approx 0.382$. Two islands without any relation would differ in half of the lamps. These resemble each other more, because an apprentice who sees the same lamps gives the same answer on both.

The count supposes that at every stroke the lamps that differ are scattered at random again, and this is what the exchange of places ensures. It says how many they will be, and is silent about which.
```

```figura nome=differenza
The share of lamps that differ after a stroke, against the share before it. Where the curve meets the diagonal the difference no longer changes.
```

The coefficient $K/2$ has a meaning that the reader will find again in chapter 6. It is the mean number of lamps that an altered lamp alters in its turn, and the threshold is one, as in a contagion. With two lamps watched the island lies exactly on the threshold. The mistake of an apprentice dies out eighty-eight times in a hundred, and in the remaining cases alters few lamps; with three watched it spreads in more than half of the cases, and when it spreads the paths of the two islands have almost nothing left in common.

```figura nome=diffusione
The lamps altered by the mistake of a single apprentice, in four hundred networks of four hundred lamps for every value of K.
```

The first slider of the previous bench allows one to verify it. With no lamp or one lamp watched the paths are almost dead, and no pattern appears on them. With three the share that is still falls to a few lamps, and the pattern does not repeat itself within the time of observation. With four the drawing looks like snow. Between rigidity and disorder there is a thin band, in which a network keeps a structure and still possesses something that changes.

```laboratorio nome=lamps
The wood with its lamps lit, to be touched one by one. For small networks the map of all the states can be seen, divided into its basins.
```

## The preference of the apprentices {#preferenza}

The apprentices of the upper terrace watched four lamps, the mechanic Alnus observed, and their paths were just as calm. On examining their rules he noticed that they were less varied. Those apprentices were sleepy, and in almost every case their answer was to leave the lamp out.

The frequency with which the rules give the most common answer is a second road towards order. If it is $p$, two answers taken at random from a rule differ with probability $2p(1-p)$ instead of one half. The mean number of lamps altered by a single one becomes $2p(1-p)K$, and there is order when it is less than one.

```figura nome=preferenze
The border between order and disorder, according to the number of lamps watched and the prevalence of one answer.
```

```banco nome=preferenza titolo="Sleepy apprentices" vista=lamps
// Apprentices who watch many lamps and prefer one of the two answers.

// How many lamps each apprentice watches.
param "lamps watched" K = 4 in 2..8;
// With what probability a rule answers “lit”.
param "frequency of the most common answer" p = 0.75 in 0.5..1;
// Two hundred lamps for two hundred strokes.
let L = lamps(200, K, p, 200);
// How many lamps a mistake alters on average at the next stroke.
show "lamps altered by a single one, on average" 2 * p * (1 - p) * K;
// The lamps that never change in the second half of the time.
show "lamps that stay still" still(L);
// How many are different at the end after a single inversion.
show "lamps altered at the end" touched(L);
```

With four lamps watched the threshold falls at $p = 0.85$, and the simulations confirm it: the still lamps are fifteen in a hundred when $p$ is 0.75, and almost ninety when it is 0.85. The passage is rapid. Whoever observed only the paths could not say whether the apprentices watch few lamps, or many with little interest.

Real genes are often commanded by more than two others, and behave like the sleepy apprentices. A collection of rules obtained from experiments on various organisms, published in 2002, contained only canalising ones. Kauffman and three colleagues used it the following year for the network of the genes of yeast, and in 2004 proved that networks governed by rules of that type, nested one inside the other, remain on the side of order whatever the number of commands. In that case stability derives from a property of the rules. Whether that property is in its turn a gift of chemistry or a result of selection is a question that the network cannot settle.

## The cook’s pan {#padella}

The cook Laurus, who had been listening for some time, declared that he produced order every day without asking anyone for it. He poured into a pan a thin layer of oil with a little powdered spice and set it on a low flame. For some time the oil stayed still. Then, almost suddenly, the powder arranged itself in a pattern of regular cells, all of the same size.

The study of this phenomenon began in Paris in 1900, with the experiments of Henri Bénard, and in 1916 Lord Rayleigh calculated its threshold. The liquid near the bottom is hotter, and therefore lighter, and tends to rise. Friction and the conduction of heat prevent it as long as the difference in temperature between bottom and top is small; beyond a precise value the thrust prevails, and the liquid that rises must come down again elsewhere. In a thin uncovered layer, like that of Bénard and of Laurus, another force plays the greater part. The hotter surface has a lower tension, and the liquid is dragged along it towards the cold points. This was understood only in the 1950s, and the form of the threshold is the same.

```figura nome=celle
A liquid between two plates, under the threshold and beyond it. Neighbouring cells turn in opposite directions.
```

Grégoire Nicolis and Ilya Prigogine placed this experiment at the beginning of their book on complexity, because it contains three remarkable facts in little space. A cell is about a millimetre wide and contains a number of molecules of the order of $10^{20}$, which move together although the forces between them act at distances ten million times smaller. The threshold is the same every time the test is repeated. The direction in which a given cell turns, instead, may be the one or the other, and no measurement made beforehand allows it to be predicted.

```banco nome=padella titolo="The threshold and the choice" vista=time
// The speed with which a cell of liquid heated from below turns.

// The heating, in proportion to that of the threshold.
param "heating" r = 1.6 in 0..3;
// The initial disturbance: the sign indicates the direction.
param "initial disturbance" a = 0.02 in -0.1..0.1;
// An asymmetry of the pan, which favours one direction.
param "asymmetry" h = 0 in -0.1..0.1;
// The speed of the liquid, with the sign of the direction.
state x = a;
// Heating beyond the threshold amplifies the motion, and the motion itself limits it.
x' = (r - 1) * x - x ^ 3 + h;
// Time is measured in units of about one minute.
run 30;
// A positive number and a negative one indicate opposite directions.
show "final speed" x;
```

```figura nome=rami
The possible states of the liquid as the heating grows. The dashed line is a state that the smallest disturbance abandons.
```

A disturbance of two hundredths, positive or negative, leads to two opposite final states. When an asymmetry is added the direction is decided in advance, and a greater disturbance is needed to change it. Chance chooses among alternatives that physics has prepared. The choice remains engraved in the system even when its cause has disappeared.

The pan and the paths differ in an essential point. The apprentices follow fixed rules and their order requires nothing else, while the cells last as long as the flame is lit. As soon as it is put out the heat spreads and the pattern vanishes. Prigogine called structures of this kind dissipative, which exist at the expense of a flow of energy. An organism belongs to the same family, and so does the atmosphere of a planet heated by a star.

## The limits of selection {#selezione}

Silene was not entirely convinced. She granted that the lamps stopped by themselves, but on the island many things had been improved with patience, one attempt after another. If selection is able to keep every improvement, she observed, it could clear away spontaneous order when it is useless and replace it with something better.

Kauffman examined the question with a second model, in which the fitness of an organism is the average of the contributions of $N$ traits, and the contribution of each depends on itself and on $K$ others. Chapter 9 will use it for two species that chase each other. Here the species is alone. It tries one modification at a time, keeps it if it is advantageous, and stops when no single modification improves it.

```banco nome=altezza titolo="A species alone" vista=curve
// A species climbs on a landscape that nobody else moves.

// On how many other traits each trait depends.
param "links between the traits" K = 4 in 0..23;
// The species that climbs, with twenty-four traits.
let A = species(1, 24, K);
// A second species, which does not concern it.
let B = species(1, 24, 0);
// The contacts between the two are zero.
let R = race(A, B, 0, 250);
// A combination taken at random is worth one half on average.
show "height reached" fitness(R, 1);
```

A combination taken at random is worth one half on average. Without links the species reaches 0.67, and with two or four links 0.71: a few links therefore create combinations better than those that independent traits can offer, and the climb finds them. When they are increased further the landscape becomes rugged. The summits are very many and almost all low, and the species stops on the first. With twenty-three links, the maximum for twenty-four traits, it stops at 0.62.

```figura nome=cime
The average height of the summits reached by a species, according to the links between its traits. One half is the value of a combination taken at random.
```

If every trait depends on all the others the situation worsens as their number grows. The height of the summits reached falls towards one half, and a very complicated species ends by finding itself, after the whole of its history, a little above a combination drawn by lot. Kauffman speaks of a complexity catastrophe. A second limit is added to it: every generation introduces copying errors, and beyond a certain quantity of information selection is no longer able to eliminate them as rapidly as they are produced. Manfred Eigen calculated it in 1971, and chapter 10 will show how some short messages can get round it by helping one another in a ring. In both cases the organism has the typical properties of the ensemble from which it comes, and selection is not enough to take it away from them.

Hence Kauffman’s conclusion, which is among his most debated theses. When an orderly trait is found in almost all living things there are two explanations: selection may have produced it, or it may not have been able to avoid it. To tell them apart one must know what order would be found in any case. And to know it one must build an ensemble of random systems, and measure it.

## The value of order for free {#limiti}

In his own network Kauffman had found a second gift. A network usually has several different cycles, and which one is reached depends on the initial state. He proposed that each cycle corresponded to a type of cell: a cell of the liver and one of the skin have the same genes and keep different ones switched on, like two cycles of the same network. In his simulations the number of cycles grew roughly as the square root of the number of genes. For man a hundred thousand genes were then estimated, whose root is 316, and about two hundred and fifty types of cell were counted. Yeast and bacteria seemed to fall on the same line.

The agreement has proved to be largely illusory. The human genes that produce proteins are about twenty thousand. In 2003 Björn Samuelsson and Carl Troein also proved that in networks with two connections the number of cycles grows more rapidly than any power of $N$; the simulations had found few of them because they started from few initial states, and the rare cycles escaped. The square root was a property of the sampling.

The story contains a warning that will return for the Earth. A simple model can reproduce an observed number for reasons that have nothing to do with the phenomenon. The rest of the building has remained standing: Derrida’s threshold has been verified, the motionless region exists, and the prevalence of canalising rules has been found in the data. What is obtained in exchange for nothing is a typical behaviour, and it must be calculated with the same care with which one would calculate an effect of selection.

## Four forms of order {#paragone}

| Aspect | The engine | The tanks | The paths | The pan |
| --- | --- | --- | --- | --- |
| Origin | A design | A search by trial | The typical properties of a network | A flow of heat beyond a threshold |
| Is there a value to be kept | Yes, the speed required | Yes, the limit of the level | No | No |
| Role of chance | It disturbs | It supplies the alternatives | It builds the network | It chooses the direction |
| Outcome of a small disturbance | It is corrected | It dies away, or causes a new jump | It almost always dies away | It dies away, after the choice |
| Cause of destruction | Too long a delay | Too many connections | Too many lamps watched | The interruption of the flow |

The second row separates the first two cases from the others. The lamps return to their own pattern after almost every mistake, and one might say that they maintain it. And yet nobody measures how far they have strayed from it, and no action is directed at reducing the distance. An observer who knew only the behaviour might attribute to the paths a regulator that they do not have. Stability is a clue to regulation, and does not constitute a proof of it.

For the biosphere the consequence is precise. A planet with many organisms, many substances and many relations has a typical behaviour, which may include a considerable stability, and before concluding that life regulates the Earth one must know what a similar planet would do, with relations assigned at random. Chapter 14 will build many of these planets and count how many remain habitable. One must also remember that the real relations were not drawn by lot. A random ensemble is a term of comparison, and nothing more.

## From the island to the Earth {#terra}

Laurus’s pan is also found in the sky. The air heated at the equator rises, moves towards the poles, cools and comes down again at about thirty degrees of latitude, where many deserts are found. The mantle, beneath the continents, does the same in hundreds of millions of years. The rains and the drift of the continents derive from cells that no living thing has produced.

```figura nome=isola_3
The third loop of the island, the lamps, and what answers to it on the Earth.
```

Whoever wished to attribute the order of the Earth to Gaia should first subtract this part. A planet without inhabitants would equally have regular winds, currents, seasons and clouds arranged in bands; it would also have motionless regions and regions that change, like the paths of the wood. The contribution of life begins with what remains when spontaneous order has been taken out of the account. How great it is cannot be guessed. One must calculate what the Earth would do without its inhabitants.

## The apprentices’ pockets {#tasche}

Ilex wrote three lines in the register, one for the engine, one for the tanks and one for the lamps, and beside each he noted the cause: a design, a search, the ordinary behaviour of a multitude. The next line he left blank, like that of the governor.

The following morning he met the apprentices who had finished their shift. Instead of going to sleep they were going down towards the eastern shore, on the side of the volcano, and they walked with difficulty because their pockets were full of white pebbles. He asked what they did with them. One of them answered that the pebbles stayed where they were, and that it was the patterns that walked. Ilex followed them.

## Exercises {#esercizi}

### Exercise: Four lamps to watch {#quattro}

The apprentices of one terrace watch four lamps each. Calculate what frequency the most common answer of their rules must have for the mistake of one of them not to spread. Then say what happens if the most common answer is “out” instead of “lit”.

```suggerimento
The average number of lamps altered by a single one is $2p(1-p)K$, and it must be less than one.
```

```suggerimento
One obtains the quadratic equation $8p^2 - 8p + 1 = 0$.
```

```risposta
The symmetry can be seen before the calculation. Imagine that one evening all the apprentices decide to call “lit” the lamp that is out, and “out” the one that is lit. No flame has changed, and a mistake spreads as much as before. In the rules, however, the frequency $p$ has become $1 - p$. The calculation must therefore treat the two numbers in the same way, and in fact they appear in it only in the product $p(1-p)$.

On the border $8p(1-p) = 1$, that is $p = \left( 1 \pm \sqrt{1/2} \right)/2$. The solutions are 0.854 and 0.146, and their sum is one: they describe the same border with the names exchanged. Rules that answer “lit” in 14.6 per cent of the cases answer “out” in 85.4 per cent. The most common answer must have a frequency greater than 0.854, and to order it is indifferent which one it is.
```

### Exercise: Three lamps and three destinies {#tre_lampade}

Three lamps A, B and C follow these rules. A takes the state that B had, B the one that A had, and C is lit if at least one of A and B was lit. Write down where each of the eight states leads, and count the cycles. Then say what happens if, in a dark path, C is lit by mistake, and what happens if A is lit.

```suggerimento
If the states are written in the order A, B, C, from 100 one passes to 011.
```

```suggerimento
A state that leads to itself is a cycle of length one.
```

```risposta
Take the state 100, in which only A is lit. At the next stroke A takes the state that B had, and goes out. B takes the one that A had, and is lit. C finds A lit, and is lit. One arrives at 011.

If the reasoning is repeated for every state one has 000 → 000, 001 → 000, 010 → 101, 011 → 101, 100 → 011, 101 → 011, 110 → 111, 111 → 111. There are three cycles. Two have length one, 000 and 111, and the third alternates 101 and 011.

The two mistakes have opposite outcomes. If C is lit in the dark path one obtains 001, which at the next stroke returns to 000, and the mistake has been absorbed. If A is lit one obtains 100, which leads to the alternating cycle, and the path will never be dark again.

The same network corrects one disturbance and preserves another as a memory. None of the three lamps remembers the mistake, since each answers only to the last state of those that it watches. The memory lies at another level, in the cycle that the whole path runs through. It is the difference that Kauffman had in mind when he compared the cycles to the types of cell.
```

### Exercise: Paths too attentive {#troppo_attenti}

The apprentices watch four lamps each and the paths find no peace. Change the program so that they watch two of them. The rest must remain unchanged.

```inizio
// Paths in which a single mistake spreads everywhere.

// This line must be corrected: the second quantity is the number of lamps watched.
let L = lamps(100, 4, 0.5, 200);
// The lamps that never change in the second half of the time.
show "lamps that stay still" still(L);
```

```soluzione
// Paths that stop almost entirely.

// Every apprentice watches two lamps.
let L = lamps(100, 2, 0.5, 200);
// The lamps that never change in the second half of the time.
show "lamps that stay still" still(L);
```

```suggerimento
The third quantity of `lamps` is the probability of answering “lit”, and must not be touched.
```

```sbagliata
let L = lamps(100, 3, 0.5, 200);
show "lamps that stay still" still(L);
```

### Exercise: Too low a flame {#fuoco}

The heating of the pan is half that of the threshold, and every movement dies away. Bring the heating to one and a half times the threshold. The rest must remain unchanged.

```inizio
// A liquid heated only a little, which returns to rest.

// A small disturbance.
state x = 0.1;
// This line must be corrected: the first number in brackets is the heating.
x' = (0.5 - 1) * x - x ^ 3;
// The time needed for the motion to become established.
run 20;
// The speed reached.
show "final speed" x;
```

```soluzione confronta=andamento
// A liquid heated beyond the threshold, in which a cell begins to move.

// A small disturbance.
state x = 0.1;
// The heating exceeds the threshold by a half.
x' = (1.5 - 1) * x - x ^ 3;
// The time needed for the motion to become established.
run 20;
// The speed reached.
show "final speed" x;
```

```suggerimento
The final speed is the square root of the amount by which the heating exceeds the threshold, about 0.71.
```

```sbagliata
state x = 0.1;
x' = (1 - 1) * x - x ^ 3;
run 20;
show "final speed" x;
```

## Further reading {#letture}

- S. A. Kauffman, *Metabolic Stability and Epigenesis in Randomly Constructed Genetic Nets*, “Journal of Theoretical Biology” 22 (1969), pp. 437-467.
- S. A. Kauffman, *The Origins of Order. Self-Organization and Selection in Evolution*, Oxford University Press, New York 1993, chapter 2 for the limits of selection and chapter 5 for the networks.
- B. Derrida, Y. Pomeau, *Random Networks of Automata: A Simple Annealed Approximation*, “Europhysics Letters” 1 (1986), pp. 45-49.
- B. Samuelsson, C. Troein, *Superpolynomial Growth in the Number of Attractors in Kauffman Networks*, “Physical Review Letters” 90 (2003), 098701.
- S. E. Harris, B. K. Sawhill, A. Wuensche, S. Kauffman, *A Model of Transcriptional Regulatory Networks Based on Biases in the Observed Regulation Rules*, “Complexity” 7 (2002), pp. 23-40.
- S. Kauffman, C. Peterson, B. Samuelsson, C. Troein, *Random Boolean Network Models and the Yeast Transcriptional Network*, “Proceedings of the National Academy of Sciences” 100 (2003), pp. 14796-14799, and *Genetic Networks with Canalyzing Boolean Rules Are Always Stable*, ibid. 101 (2004), pp. 17102-17107.
- G. Nicolis, I. Prigogine, *Exploring Complexity. An Introduction*, W. H. Freeman, New York 1989, chapter 1. Bénard cells and dissipative structures.
- M. J. Block, *Surface Tension as the Cause of Bénard Cells and Surface Deformation in a Liquid Film*, “Nature” 178 (1956), pp. 650-651.
