---
sottotitolo: Chronicles of Themis · The tanks of Hedera
apertura: Four tanks had been connected in one night by a workman who possessed no plan. Some of the pipes were certainly reversed, and a tank should have overflowed within a few hours. After five days none had overflowed.
copertina: vasche
---

## A machine of no use {#gloucester}

In March 1948, in the psychiatric hospital of Barnwood House, on the outskirts of Gloucester, William Ross Ashby finished building an apparatus on which he had been working for two years. It was made of four metal boxes, obtained from bomb-release controls that the Royal Air Force no longer used. On top of each a magnetic needle could turn to the right and to the left. When everything was in order the four needles stood in the centre. If somebody moved one of them, all of them stirred for a few moments and then returned to the centre.

A visitor would not have been greatly impressed, since a pair of scales returns to the centre as well. Ashby would then invite the visitor to exchange the wires between two boxes, to reverse a polarity, to tie two needles together with a rod. The needles ran towards the edge, some clicks were heard, and after a few oscillations they were in the centre again. The apparatus had adapted to an injury that its builder had not foreseen and that it was unable to describe.

Ashby called it the homeostat. The following year the magazine *Time* reported that he considered it the closest thing to an artificial brain so far designed by man. Alan Turing, informed of the project when it was still on paper, had suggested that he should spare himself the trouble and simulate it on a computer. The apparatus produced nothing and answered no questions. Its interest lay entirely in the way in which it found rest again.

## Four boxes and twenty-five contacts {#vasche}

On Themis the tanks of Hedera, the first greenhouse, poured water into one another. A pipe that left a tank which was too full might fill another or empty it, according to the way in which it had been fitted, and nobody knew which. The mechanic Alnus reasoned on the deviations from the ordinary level, measured in spans. Left to itself every tank recovers its own level in about an hour, thanks to an overflow. The others push it one way or the other, each in proportion to its own deviation. The rim is a little more than a span above the ordinary level, and the bottom a little more than a span below.

Under every tank he opened the box. He found there a selector with twenty-five contacts, arranged in a circle, and to every contact there corresponded a different way of opening and closing the incoming pipes. The twenty-five ways followed no criterion. They seemed to have been drawn by lot, and as he learned later they had been. Once an hour a clock examined the float. If the tank was more than a span away from its ordinary level the selector jumped to the next contact. Otherwise nothing happened.

```banco nome=vasche titolo="The tanks and their selectors" vista=needles
// Four tanks connected at random: each changes its own connections when its level goes beyond the limit.

// How strongly a tank can push another.
param "strength of the connections" c = 2 in 0.5..4;
// For how many hours the greenhouse is observed.
param "hours" h = 120 in 24..480;
// Four tanks, each connected to all the others.
let H = homeostat(4, c, 1, h);
// How many times a selector has jumped.
show "changes of the connections" jumps(H);
// It is 1 if in the last third of the time no selector has jumped.
show "greenhouses that have found rest" calm(H);
```

Another sample corresponds to another workman. With a strength of 2 about one greenhouse in two finds rest after two changes or fewer, and almost all find it in the first hours. Sometimes the first connections are already suitable. Sometimes ten or twenty jumps are needed, and the drawing shows levels that rise, strike the limit and start again. In every case the jumps cease, and from that moment the disturbances that move the tanks once a day die away by themselves.

```figura nome=scatti
The first ten hours of a greenhouse. Each curve is the level of a tank, the circles above mark the jumps of the selectors.
```

The steward Ilex asked which of the twenty-five positions was the right one. Alnus replied that the question had no answer. A position is suitable only together with those chosen by the other three tanks, and the same combination would become disastrous if a pipe were moved. The possible combinations are twenty-five to the fourth power, that is 390,625. The apparatus had not examined them, and had stopped at the first that allowed it to stop.

## A loop inside another {#anelli}

A governor like that of the engine possesses a single loop, and the loop has the right sign because somebody has fitted it with care. In the greenhouse the loops were many, their signs were unknown and some were surely wrong. What put things right was a second loop, slower, which acted on the connections of the first.

```figura nome=due_anelli
The two loops of the homeostat. In mint the quick one, formed by the levels and the connections, in amber the slow one, which alters the connections.
```

The slow loop receives very little information. It knows only whether a level has gone beyond the limit, and possesses a single answer, which is to change at random. It does not record which combinations it has already tried, and does not measure whether the new one is better than the last. Its effectiveness comes from an asymmetry. An unstable combination soon carries a level beyond the limit, and thereby eliminates itself. A stable combination causes no jump, and for that reason it lasts. The combinations that remain are those that give no reason to be changed.

Ashby called a system of this kind ultrastable. Ordinary stability consists in returning to a value after a disturbance. Ultrastability consists in returning to a state in which ordinary stability is possible again. Alnus wished to put it to the test, and one morning he reversed all the pipes that left the first tank.

```figura nome=rovescio
The same tanks between the ninetieth and the hundred and fortieth hour. At the hundredth the pipes that leave the first are reversed.
```

For seven hours nothing changed. The levels were close to the ordinary, and a small deviation takes some time to become visible. Then two tanks moved away together, a level went beyond the limit and the selectors began to jump again. After seven changes the greenhouse was quiet. The pipes of the first tank were still reversed. Some other connection, equally arbitrary, now made up for the reversal, and anyone who opened the boxes to find out which would have found only numbers drawn by lot.

Alnus then put the pipes back in their original position, and discovered a limit that the previous test had concealed. The solution of the first hours was lost. The selectors keep no trace of the positions that they have left, and a greenhouse that returns to conditions already met may have to begin the search again as if it had never known them. An organism that alternated two environments every day by this means alone would spend its life searching. Ashby recognised this, and devoted the following years to more complicated apparatuses, in which the solutions that had been found could accumulate. The homeostat adapts and does not learn, and the difference between the two things will occupy the second part, where the health office will have to decide which detectors to keep.

## How many attempts {#tentativi}

The duration of the search depends on a single quantity, the probability that a combination taken at random is stable. With two tanks it can be calculated in full, and the calculation shows what makes unstable a set of parts each of which, by itself, would be quiet.

```calcolo titolo="Two tanks"
Let $x$ and $y$ be the deviations, $a$ and $b$ the two connections. The model is

$$x' = -x + a \, y, \qquad y' = -y + b \, x$$

By looking for solutions proportional to $e^{\lambda t}$ one obtains $(\lambda + 1)^2 = a b$, and hence $\lambda = -1 \pm \sqrt{a b}$. A deviation grows only if $a b > 1$. The two connections must have the same sign, and their product must exceed one. When the signs are opposite the tanks oscillate and always return to rest.

Now let $a$ and $b$ be drawn at random between $-c$ and $c$, with $c > 1$. The probability that the signs are equal is one half. The probability that the product of the absolute values exceeds one is

$$\frac{1}{c^2} \int_{1/c}^{c} \left( c - \frac{1}{a} \right) da = \frac{c^2 - 1 - 2 \ln c}{c^2}$$

The probability that the pair is stable is therefore

$$p = 1 - \frac{c^2 - 1 - 2 \ln c}{2 c^2}$$

With $c = 2$ one has $p \approx 0.80$, with $c = 3$ one has $p \approx 0.68$.
```

```banco nome=due_vasche titolo="Two tanks and the sign of a pipe" vista=phase
// Two tanks that push each other: their stability depends on the product of the two connections.

// How much the second tank pushes the first; a negative number stands for a pipe that empties it.
param "connection from the second to the first" a = 1.5 in -3..3;
// How much the first pushes the second.
param "connection from the first to the second" b = -1.5 in -3..3;
// The deviation of the first tank, in spans.
state x = 0.5;
// The deviation of the second.
state y = 0;
// Every tank returns to its own level in about an hour, if the other does not disturb it.
x' = -x + a * y;
// The same law for the second.
y' = -y + b * x;
// Four hours.
run 4;
// If the product exceeds one the greenhouse is unstable.
show "product of the connections" a * b;
// The deviation of the first tank at the end.
show "final deviation of the first" x;
```

With three or more tanks the loops multiply, and a calculation by hand becomes laborious. One can proceed by samples, building many greenhouses at random and counting the stable ones. With four tanks and a strength of 2, forty in a hundred are stable. With six, eleven are, and with eight a little more than one.

```figura nome=numero
The share of stable greenhouses among ten thousand built at random, according to the number of tanks and the strength of the connections.
```

```calcolo titolo="The mean waiting time"
Let $p$ be the probability that an attempt succeeds. The probability that more than $k$ are needed is $(1 - p)^k$, and the mean number of attempts is obtained by adding up,

$$\sum_{k=0}^{\infty} (1 - p)^k = \frac{1}{p}$$

With four tanks $p = 0.404$ and the wait is 2.5 attempts, with eight $p = 0.013$ and the wait is 77.

The estimate concerns a search in which every attempt replaces all the connections. In the greenhouse only the selectors of the tanks beyond the limit jump, and an attempt may keep a part of what was already suitable, or an error that has not yet shown itself. The number of jumps observed is therefore different, while the trend as the tanks increase is the same.
```

```figura nome=tentativi
The probability of not having found stable connections yet, after a given number of attempts. The strength is 2.
```

## The price of connections {#otto}

In the same night the pipes of Bellis, the second greenhouse, had been refitted too, and Bellis had eight tanks. Alnus had noticed that its selectors were still jumping. The cause was by now clear. A search at random succeeds in a few hours with four tanks, and with eight it may take weeks. With twenty it would never end. Ashby had taken the argument to its extreme. If a thousand parts must be in order at the same time, each with a probability of one half, the attempts required are two to the thousandth power, a number of three hundred and two digits.

The same quantity of parts can be put in order much more quickly if the parts are to a great extent independent. Whoever opens a combination lock by trying all the figures together takes an enormous time. If the lock let one hear a click for every right figure, they could be found one at a time. In a greenhouse the click corresponds to separation. A group of tanks that has reached rest keeps it while the other is still searching.

```figura nome=gruppi
Eight tanks, to be brought to rest together or in separate groups. Each bar is the mean number of attempts, on a logarithmic scale.
```

```avanzato titolo="Groups that search together"
Let $m$ be the groups and $p$ the probability that one of them succeeds in an attempt. If they search one after the other the attempts are on average $m / p$. If they search at the same time one waits for the slowest. The probability that after $k$ attempts at least one group has not found is $1 - \left( 1 - (1 - p)^k \right)^m$, and the mean is

$$\sum_{k=0}^{\infty} \left[ 1 - \left( 1 - (1 - p)^k \right)^m \right]$$

With two groups of four tanks, $p = 0.404$, one obtains 3.4. With four pairs, $p = 0.80$, one obtains 1.8. As $m$ grows this sum increases only like the logarithm of $m$. A system divided into independent parts can therefore grow almost without slowing down its own search, and one in which everything is connected to everything comes to a halt beyond a modest size.
```

Between complete separation and complete connection there are many degrees. In 1970 Ashby and Mark Gardner studied how the probability of being stable changes as the share of connections present grows. With few parts stability decreases little by little. With ten they observed something like a switch, a critical share below which almost every system is stable, and above which almost none is. Two years later Robert May gave a proof of it for very large systems, and put the question to ecologists. It was then held that an environment with many species and many relations must be the most stable. If the relations were distributed at random, the calculation predicted the contrary.

```figura nome=connessi
The share of stable apparatuses when only a part of the possible connections is present. The strength is 2, and each point comes from four thousand apparatuses.
```

```banco nome=piu_vasche titolo="Eight tanks, with fewer pipes" vista=needles
// A larger greenhouse, in which a part of the pipes can be closed.

// The number of tanks.
param "tanks" n = 8 in 2..12;
// The probability that a tank is affected by another.
param "share of open pipes" g = 1 in 0..1;
// Ten days.
let H = homeostat(n, 2, g, 240);
// How many times the selectors have jumped.
show "changes of the connections" jumps(H);
// How many greenhouses, in the repetitions, have found rest.
show "greenhouses that have found rest" calm(H);
```

With all the pipes open eight tanks require hundreds of jumps, and after ten days more than half of the greenhouses are still producing them. When three pipes out of four are closed a few jumps are enough, and rest arrives almost always. Alnus closed the pipes. He observed that in this way the tanks also helped one another less, and that a fault in one of them would no longer be made up for by the distant ones. A regulation by trial requires that the parts should be connected enough to correct one another and little enough to be able to search.

Ecologists took some decades to find what was missing from the calculation. The relations of a wood or of a pond are not distributed at random. Where they have been measured, the species that influence one another strongly are few, and many others influence one another hardly at all. In models built with these proportions the weak links damp the oscillations produced by the strong ones. A great number of parts can therefore hold together, on condition that most of the connections count for little. It is Ashby’s solution, the groups almost separate, reached by another way.

## How many answers are needed {#varieta}

The doctor Silene, who had come down to the greenhouse to examine some plants, asked a different question. It concerned the glass shutters, which one of the apprentices opened or closed according to the weather. The weather could present itself in many ways, and the shutters had few positions. She wished to know how far it was possible, with those positions, to keep a constant temperature, supposing the apprentice to be the ablest in the world.

Ashby had treated the problem as a game in the book that he published in 1956. The disturbance chooses a row of a table, the governor chooses a column after having seen the row, and the square shows the outcome. In every column the outcomes are all different, because the same position of the shutters in sunshine and in fog gives different temperatures.

```figura nome=gioco
Ashby’s game. The letters stand for temperatures. In amber the squares obtained by whoever governs the shutters.
```

```calcolo titolo="Requisite variety"
Let $D$ be the possible disturbances, $R$ the answers and $E$ the outcomes that are produced by following a certain strategy. The strategy associates an answer with every disturbance. Since the disturbances are $D$ and the answers $R$, at least one answer is used for no fewer than $D / R$ disturbances. To those disturbances there correspond, in the same column, outcomes that are all different. It follows that

$$E \geq \frac{D}{R}$$

If variety is measured by the logarithm to base two, that is in bits, the inequality becomes

$$\log_2 E \geq \log_2 D - \log_2 R$$

To have a single outcome one needs $R \geq D$. The governor must have at least as many answers as there are disturbances.
```

Ashby summed up the result in a sentence, according to which only variety can destroy variety, and called it the law of requisite variety. It holds for any governor, whatever its origin. Ability allows one to reach the limit, and no ability allows one to go beyond it.

```figura nome=varieta
The least number of temperatures with twenty-four conditions of the weather, according to the number of positions of the shutters.
```

```banco nome=persiane titolo="The best of apprentices" vista=curve
// The least number of outcomes that a perfect governor can obtain.

// In how many ways the weather can present itself.
param "conditions of the weather" D = 24 in 2..64;
// How many positions the shutters have.
param "positions of the shutters" R = 4 in 1..64;
// The variety of the disturbance, in bits.
let d = log(D) / log(2);
// The variety of the answers, in bits.
let r = log(R) / log(2);
// The variety that remains cannot be negative.
let e = max(0, d - r);
// The number of different temperatures, at least.
show "different temperatures, at least" 2 ^ e;
// The same, in bits.
show "variety that remains, in bits" e;
```

The law explains a peculiarity of the homeostat. The twenty-five positions of every selector seemed a waste, since only one of them was needed. Each, however, is an answer to a different fault. A selector with two positions could have put right few mistakes of fitting. The combinations of four selectors are hundreds of thousands, and their variety covers that of the faults that a tired workman can commit in one night. Chance produces the answers without knowing which questions they will serve, and the limit selects among them.

From the law there also follows a condition that does not concern number. A governor must receive information about the disturbance or about its effects. With a thousand positions of the shutters, a blindfolded apprentice would obtain as many different temperatures as there are conditions of the weather.

## Thirty-seven degrees {#corpo}

Silene knew a governor of temperature older than the shutters. A healthy man keeps his blood at about thirty-seven degrees, in the desert and on the snow. The physiologist Walter Cannon, who in 1929 described this capacity and others of the same kind, had given it the name of *homeostasis*, from which Ashby took that of his own machine.

The body has several responses, and uses them in order of cost. By widening or narrowing the vessels of the skin it lets more or less heat through, and the operation costs almost nothing. If it is too cold it must produce more heat, tensing the muscles and then shivering. If it is too hot it must wet the skin, and it spends water.

```figura nome=corpo
The heat that a naked body at rest must produce, or lose by sweating, to stay at thirty-seven degrees. The values are those of a simple model.
```

The interval in which the vessels are enough is called the thermoneutral zone, and every warm-blooded animal has one. In an Arctic fox it reaches many degrees below zero, because the fur does most of the work. The bench allows one to take away a response and to see what is left.

```banco nome=corpo titolo="One response fewer" vista=time
// The temperature of the blood of a naked man who keeps still, for six hours.

// The temperature of the air.
param "temperature of the air" F = 0 in -30..60;
// One if the man can shiver, zero if he cannot.
param "shivering" b = 1 in 0..1;
// One if he can sweat, zero if he cannot.
param "sweat" s = 1 in 0..1;
// The blood, in degrees.
state T = 37;
// How much heat the skin lets through: ten watts for each degree with the vessels closed, thirty with the vessels open.
let K = 20 + 10 * max(-1, min(1, 10 * (T - 37)));
// The heat of shivering, three hundred watts at most.
let B = b * max(0, min(300, 600 * (36.8 - T)));
// The heat that sweat carries away, six hundred watts at most.
let S = s * max(0, min(600, 1200 * (T - 37.2)));
// A hundred watts produced at rest, and a body of seventy kilograms to be warmed.
T' = 3600 * (100 + B - S - K * (T - F)) / 245000;
// Six hours.
run 6;
// The blood at the end.
show "temperature of the blood" T;
```

At zero degrees the blood stays a little below thirty-seven. Without shivering it goes down in six hours to twenty-one. At forty degrees it is sweat that decides, and without it the blood almost reaches forty-three. Neither loss is noticed on a mild day. A governor that lacks a response seems whole until the disturbance arrives that requires it.

The responses are four and the disturbances innumerable, and Ashby’s law seems to be broken. The account balances because each response can be measured out, and a response that can be measured out is worth many. The variety ends at the two extremes, where everything is already at its maximum and the blood begins to follow the air.

The value to be maintained can itself change. A hibernating dormouse lets its blood go down to a few degrees, and saves almost all its energy. If the air comes near to freezing it produces heat again, enough not to freeze. The governor has stayed on, and has another limit.

## Others who search at random {#altrove}

The bacterium of the previous chapter swims straight on as long as conditions improve, and when they grow worse it makes a tumble that turns it in any direction whatever. It does not measure which direction is the best. It changes at random when things go badly and keeps what it has when they go well. It is the rule of Ashby’s slow loop, with the direction of the motion in place of the connections.

A similar rule made it possible, in the nineteen-seventies, for many computers to communicate on a single cable. In the Ethernet of Robert Metcalfe and David Boggs nobody assigns turns. When two machines transmit together their signals overlap, both notice it and fall silent, and each waits for a time drawn at random before trying again. If they waited for the same time they would collide again. After every collision the range of possible times doubles, from two values to four, to eight, up to 1,024, and after sixteen failed attempts the machine gives up. The widening of the range is a way of acquiring variety. The more machines contend for the cable, the more different times are needed for two of them not to choose the same.

## Three searches {#paragone}

| Aspect | The greenhouse of Themis | The network on a single cable | The bacterium that swims |
| --- | --- | --- | --- |
| What signals failure | A level beyond the limit | A collision | A worsening of the environment |
| What is changed at random | The connections of a tank | The waiting time | The direction |
| What puts an end to the search | The absence of further signals | A successful transmission | Nothing, the search starts again continually |
| How much variety is available | Twenty-five contacts for each tank | Up to 1,024 times | All directions |
| Who has set the limit | The builder of the box | Whoever wrote the protocol | Natural selection |

The last row prevents one from considering the homeostat a system that regulates itself in every sense. It finds the connections by trial. The limit, the clock, the selector and the rule by which one jumps when the limit is exceeded were designed. Ashby was aware of this, and distinguished the essential variables of an organism, such as the temperature of the blood or the quantity of sugar, from all the others. An animal can change its behaviour at random when it is hungry, on condition that something has already established that hunger is to be avoided.

For the biosphere the search by trial seems at first sight a promising explanation. A planet that changed its state whenever conditions became extreme, and that kept the tolerable ones, would end up in a lasting state. The comparison requires however that the elements should all be present. One needs a limit, something that jumps when the limit is exceeded, a source of alternatives and, above all, the possibility of failing several times without disappearing. A greenhouse that overflows can be dried. Chapter 11 will ask which of these elements the Earth possesses.

## From the island to the Earth {#terra}

The tanks of Hedera find their equilibrium because a selector jumps when the level exceeds the limit. On the Earth something similar has happened more than once. New organisms altered the air or the climate until they became unbearable for many, a part of the inhabitants disappeared, and with the survivors a different arrangement began.

```figura nome=isola_2
The second loop of the island, the tanks of Hedera, and what answers to it on the Earth.
```

The resemblance has a limit, which the calculations of this chapter allow us to measure. Ashby’s homeostat made an attempt every few hours, and had as many of them at its disposal as it wished. The great crises of the Earth can be counted on one’s fingers. With so few attempts a search at random succeeds only if stable arrangements are frequent, or if the problem is divided into almost independent parts, like the tanks separated into groups. Chapter 11 will take up the question again under the name of sequential selection.

## The lamps of the paths {#lampade}

Ilex now had two explanations. The speed was maintained because somebody had designed it so, and the levels of the tanks because a contrivance had searched for them. The lamps remained.

Along the paths of the wood, between the terraces and the spring, there were a hundred. They were glass globes full of sea water, in which there lived algae that glow when they are stirred, and to light one it was enough to turn a small paddle. At the beginning of the season each was entrusted to an apprentice. No standing order laid down when they were to be lit. Every apprentice watched two others, chosen according to his own fancy, and at every stroke of the bell he lit or put out his own according to a rule that he had invented on the first evening. Ilex had expected a flickering without rhyme or reason. On the fourth day, coming up from the engine room, he had noticed that almost all the lamps were still, and that the few remaining ones kept repeating the same short figure.

He asked Alnus where, in that case, the box with the contacts was. Alnus had looked, and there was none. No limit had been set, no apprentice had ever changed his rule. The order was there and nobody had searched for it.

## Exercises {#esercizi}

### Exercise: How often one tries again {#ogni_quanto}

In a greenhouse the probability that a combination taken at random is stable is one fifth, and every attempt requires three hours. Calculate the mean wait before rest and the probability that after thirty hours it has not yet been found. A second greenhouse is formed by two independent sections, each of which succeeds with probability one fifth. Compare the mean number of attempts needed if the two sections are treated as a single whole and if they are brought to rest one after the other.

```suggerimento
The attempts are on average $1 / p$, and the probability of having failed $k$ in a row is $(1 - p)^k$.
```

```suggerimento
Two independent sections, tried together, succeed in the same attempt with probability $p^2$.
```

```risposta
Five attempts are needed on average, that is fifteen hours. In thirty hours ten are made, and the probability of having failed them all is $0.8^{10} \approx 0.11$. If the two sections are treated as a single whole the probability of success is $1/25$, and one waits twenty-five attempts. One after the other they require ten. The difference increases rapidly with the number of sections, because the first quantity grows as a power and the second in proportion.
```

### Exercise: Thirty failures and five keys {#avarie}

A pump can break down in thirty ways. Alnus has five remedies, and the same remedy applied to different faults produces different results. Calculate the least number of results that he can obtain, and how many remedies he would need to reduce them to two. Say finally how many bits of variety are lacking, in the initial situation, to obtain always the same result.

```suggerimento
The variety of the outcomes cannot be less than $D / R$.
```

```suggerimento
In bits the variety that is lacking is $\log_2 30 - \log_2 5$.
```

```risposta
The results are at least $30 / 5 = 6$. To reduce them to two one needs $30 / 2 = 15$ remedies, to reduce them to one thirty are needed. In bits one has $\log_2 30 - \log_2 5 = \log_2 6 \approx 2.58$. Alnus can choose between increasing the number of his remedies and reducing that of the possible faults, for example with a simpler pump. The two ways have the same effect on the result.
```

### Exercise: Too many pipes {#troppi_tubi}

A greenhouse has ten tanks, each connected to all the others, and the selectors never stop jumping. Modify the program so that every connection is present with probability two tenths. The rest must stay the same.

```inizio
// A greenhouse in which everything is connected to everything.

// This line must be corrected: the third quantity is the share of open pipes.
let H = homeostat(10, 2, 1, 240);
// How many times the selectors have jumped.
show "changes of the connections" jumps(H);
```

```soluzione
// A greenhouse in which every tank is affected only by a few others.

// Two pipes in ten are open.
let H = homeostat(10, 2, 0.2, 240);
// How many times the selectors have jumped.
show "changes of the connections" jumps(H);
```

```suggerimento
The third quantity of `homeostat` goes from zero to one.
```

```sbagliata
let H = homeostat(10, 2, 0.8, 240);
show "changes of the connections" jumps(H);
```

### Exercise: A pipe to be reversed {#tubo_invertito}

Two tanks push each other the same way, and the deviations grow. Reverse the connection that goes from the first to the second. The rest must stay the same.

```inizio
// Two tanks that move away together from the ordinary level.

// The first tank.
state x = 0.5;
// The second.
state y = 0;
// The second pushes the first.
x' = -x + 2 * y;
// This line must be corrected: the first pushes the second the same way.
y' = -y + 2 * x;
// Four hours.
run 4;
// The deviation of the first tank at the end.
show "final deviation" x;
```

```soluzione confronta=andamento
// Two tanks that oscillate and return to the ordinary level.

// The first tank.
state x = 0.5;
// The second.
state y = 0;
// The second pushes the first.
x' = -x + 2 * y;
// The first empties the second.
y' = -y - 2 * x;
// Four hours.
run 4;
// The deviation of the first tank at the end.
show "final deviation" x;
```

```suggerimento
With opposite signs the product of the two connections is negative, and the system is always stable.
```

```sbagliata
state x = 0.5;
state y = 0;
x' = -x - 2 * y;
y' = -y - 2 * x;
run 4;
show "final deviation" x;
```

## Further reading {#letture}

- W. R. Ashby, *Design for a Brain. The Origin of Adaptive Behaviour*, Chapman & Hall, London 1952; second edition 1960. The homeostat in chapter 8, fully connected systems and divided ones in chapters 11 and 12.
- W. R. Ashby, *An Introduction to Cybernetics*, Chapman & Hall, London 1956, chapter 11. Requisite variety.
- *The Thinking Machine*, “Time”, 24 January 1949.
- M. R. Gardner, W. R. Ashby, *Connectance of Large Dynamic (Cybernetic) Systems: Critical Values for Stability*, “Nature” 228 (1970), p. 784.
- R. M. May, *Will a Large Complex System Be Stable?*, “Nature” 238 (1972), pp. 413-414.
- R. M. Metcalfe, D. R. Boggs, *Ethernet: Distributed Packet Switching for Local Computer Networks*, “Communications of the ACM” 19 (1976), pp. 395-404.
- S. A. Kauffman, *The Origins of Order*, Oxford University Press, New York 1993, pp. 209-211. The homeostat as a walk among the values of the parameters.
- D. Floreano, C. Mattiussi, *Bio-Inspired Artificial Intelligence*, MIT Press, Cambridge (Massachusetts) 2008, section 3.13.
- W. B. Cannon, *Organization for Physiological Homeostasis*, “Physiological Reviews” 9 (1929), pp. 399-431; M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, pp. 88-94, for the thermoneutral zone and hibernation.
- K. S. McCann, A. Hastings, G. R. Huxel, *Weak Trophic Interactions and the Balance of Nature*, “Nature” 395 (1998), pp. 794-798. The weak links.
