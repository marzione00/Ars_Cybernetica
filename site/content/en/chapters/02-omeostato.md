---
sottotitolo: Chronicles of Themis · The tanks of Hedera
apertura: Four tanks had been connected in one night by a workman who possessed no plan. Some of the pipes were certainly reversed, and a tank should have overflowed within a few hours. After five days none had overflowed.
copertina: vasche
---

## A machine without a purpose {#gloucester}

There were four metal boxes, made from bomb-release controls that the Royal Air Force no longer used, and above each a magnetic needle that could turn to the right and to the left. William Ross Ashby finished building this apparatus in March 1948, after two years of work, in the psychiatric hospital of Barnwood House, on the outskirts of Gloucester. When everything was in order the four needles stood at the centre. If someone moved one of them, they all stirred for a few moments and then returned to the centre.

A visitor would not have been much impressed, since a pair of scales returns to the centre too. Ashby would then invite him to exchange the wires between two boxes, to reverse a polarity, to tie two needles together with a rod. The needles ran towards the edge, a few clicks were heard, and after some oscillations they were at the centre again. The apparatus had adapted itself to a damage that its builder had not foreseen and that it was unable to describe.

Ashby called it the homeostat. The following year the magazine *Time* reported that he considered it the closest thing to an artificial brain so far designed by man; Alan Turing, who heard of the project while it was still on paper, had suggested that he spare himself the trouble and simulate it on a computer. The apparatus produced nothing. It answered no questions. All its interest lay in the way in which it found rest again.

## Four boxes and twenty-five contacts {#vasche}

On Themis the tanks of Hedera, the first greenhouse, poured water into one another. A pipe that left a tank that was too full could fill another or empty it, according to the way in which it had been fitted, and nobody knew which. The mechanic Alnus reasoned on the deviations from the ordinary level, measured in palms. Left to itself every tank returns to its own level in about an hour, thanks to an overflow, while the others push it one way or the other, each in proportion to its own deviation. The rim is a little more than a palm above the ordinary level, and the bottom a little more than a palm below.

Under each tank there was the box. Alnus opened it, and found in it a selector with twenty-five contacts arranged in a circle, to each of which there corresponded a different way of opening and closing the incoming pipes. The twenty-five ways followed no criterion. They seemed drawn by lot, and as he later learned they had been. Once an hour a clock examined the float, and if the tank was more than a palm away from the ordinary level the selector jumped to the next contact. Otherwise nothing happened.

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

Another sample corresponds to another workman. With a strength of 2 about one greenhouse in two finds rest after two changes or fewer, and almost all of them find it in the first hours. Sometimes the first connections are already suitable; sometimes ten or twenty jumps are needed, and the drawing shows levels that rise, strike the limit and set off again. Then the jumps cease. From that moment the disturbances that move the tanks once a day die away by themselves.

```figura nome=scatti
The first ten hours of a greenhouse. Each curve is the level of a tank, the circles above mark the jumps of the selectors.
```

The steward Ilex asked which of the twenty-five positions was the right one. Alnus replied that the question had no answer: a position is suitable only together with those chosen by the other three tanks, and the same combination would become disastrous if a pipe were moved. The possible combinations are twenty-five to the fourth power, that is 390,625. The apparatus had not examined them. It had stopped at the first that allowed it to stop.

## Two orders of feedback {#anelli}

A governor like that of the engine possesses a single loop, and the loop has the right sign because somebody has assembled it with care. In the greenhouse the loops were many, their signs unknown, and some of them were surely wrong. The remedy was a second loop, a slower one, which acted on the connections of the first.

```figura nome=due_anelli
The two loops of the homeostat. In mint the quick one, formed by the levels and the connections, in amber the slow one, which alters the connections.
```

The slow loop knows very little. It knows only whether a level has gone beyond the limit, and it possesses a single response, which is to change at random; it does not record which combinations it has already tried, and does not measure whether the new one is better than the last. Its effectiveness comes from an asymmetry. An unstable combination soon carries a level beyond the limit, and thereby eliminates itself, while a stable combination provokes no jump, and therefore lasts. What remains are the ones that give no reason to be changed.

Ashby called a system of this kind ultrastable. Ordinary stability consists in returning to a value after a disturbance, ultrastability in returning to a state in which ordinary stability is possible again. Alnus wished to put it to the test. One morning he reversed all the pipes that left the first tank.

```figura nome=rovescio
The same tanks between the ninetieth and the hundred and fortieth hour. At the hundredth the pipes that leave the first are reversed.
```

For seven hours nothing changed. The levels were close to the ordinary one, and a small deviation takes some time to become visible. Then two tanks drew away together, a level went beyond the limit and the selectors began to jump again. After seven changes the greenhouse was at rest. The pipes of the first tank were still reversed; some other connection, just as arbitrary, now made up for the reversal, and anyone who had opened the boxes to understand which would have found only numbers drawn by lot.

Alnus then put the pipes back in their original position, and discovered a limit that the previous test had hidden. The solution of the first hours was lost. The selectors keep no trace of the positions they have abandoned, and a greenhouse that returns to conditions already met may have to begin the search again as if it had never known them. An organism that alternated between two environments every day with this means alone would spend its life searching. Ashby recognised this, and devoted the following years to more complicated apparatuses, in which the solutions found could accumulate. The homeostat adapts and does not learn, and the difference between the two things will occupy the second part, where the office of health will have to decide which detectors to keep.

## The number of attempts {#tentativi}

The length of the search depends on a single quantity, the probability that a combination taken at random is stable. With two tanks it can be calculated in full. The calculation shows what makes unstable a set of parts each of which, by itself, would be at rest.

```calcolo titolo="Two tanks"
In the first tank the water is a finger higher than it should be. By itself it would return to its own level. It is connected however to a second, which feels it and rises by $b$ fingers, and the second gives back to the first $a$ times what it has received. Of the initial finger, when the circuit is completed, $ab$ fingers return. If the connections are 2 and 0.4 there return 0.8, and at every circuit the agitation is reduced. If they are 1.5 and 0.8 there return 1.2, and the agitation grows. One strong connection may be harmless, and two of medium strength may not be.

With the equations one arrives at the same border. Let $x$ and $y$ be the deviations:

$$x' = -x + a \, y, \qquad y' = -y + b \, x$$

By looking for solutions proportional to $e^{\lambda t}$ one obtains $(\lambda + 1)^2 = a b$, and hence $\lambda = -1 \pm \sqrt{a b}$. A deviation grows only if $a b > 1$. The two connections must have the same sign, and their product must exceed one. When the signs are opposite what returns pushes the other way, and the tanks oscillate and always come to rest.

Now let $a$ and $b$ be drawn at random between $-c$ and $c$, with $c > 1$. The signs are equal once in two times. The probability that the product of the absolute values exceeds one is the part of a square of side $c$ that lies above the curve $b = 1/a$,

$$\frac{1}{c^2} \int_{1/c}^{c} \left( c - \frac{1}{a} \right) da = \frac{c^2 - 1 - 2 \ln c}{c^2}$$

and the probability that the pair is stable is

$$p = 1 - \frac{c^2 - 1 - 2 \ln c}{2 c^2}$$

With $c = 2$ one has $p \approx 0.80$, with $c = 3$ one has $p \approx 0.68$. In all these cases each of the two tanks, separated from the other, would be quiet. The instability cannot be attributed to one of them, because it belongs to the circuit.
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

With three or more tanks the loops multiply, and a calculation by hand becomes laborious. One can proceed by samples, building many greenhouses at random and counting the stable ones. With four tanks and a strength of 2 forty in a hundred are stable. With six it is eleven, with eight a little more than one.

```figura nome=numero
The share of stable greenhouses among ten thousand built at random, according to the number of tanks and the strength of the connections.
```

```calcolo titolo="The mean waiting time"
Throw a die until a six comes up. In six hundred throws the sixes are about a hundred, one every six throws, and six is also the mean number of throws that separate them. The die does not remember its failures: after twenty throws without result there are needed, on average, six more.

In general let $p$ be the probability that an attempt succeeds. The probability that more than $k$ are needed is that of failing $k$ times in succession, $(1 - p)^k$, and the mean number of attempts is obtained by adding up,

$$\sum_{k=0}^{\infty} (1 - p)^k = \frac{1}{p}$$

For the die $p$ is a sixth. A greenhouse of four tanks is a more generous die, with $p = 0.404$ and a wait of 2.5 attempts. With eight tanks $p = 0.013$, and the wait is 77.

The mean is not to be taken for a deadline. Once in three times more than six throws are needed, and more than one greenhouse in three, among those with eight tanks, is still in agitation after seventy-seven attempts.

The comparison with the die has a limit. Whoever throws a die begins again every time from the start, and the estimate concerns a search in which every attempt replaces all the connections. In the greenhouse only the selectors of the tanks beyond the limit jump. It is like owning many dice and throwing some of them again: an attempt may keep a part of what was already suitable, or an error that has not yet shown itself. The number of jumps observed is different, and the trend as the tanks increase is the same.
```

```figura nome=tentativi
The probability of not having found stable connections yet, after a given number of attempts. The strength is 2.
```

## The price of connections {#otto}

The selectors of Bellis, the second greenhouse, were still jumping. Its pipes too had been refitted on that night, and it had eight tanks. By now the cause was clear to Alnus: a random search succeeds in a few hours with four tanks, with eight it may require weeks, with twenty it would never end. Ashby had taken the argument to the extreme. If a thousand parts must be in order at the same time, each with a probability of one half, the attempts needed are two to the thousandth power, a number of three hundred and two digits.

The same quantity of parts can be put in order much more rapidly if the parts are to a great extent independent. Whoever opens a combination lock by trying all the digits together takes an enormous time; if the lock gave an audible click for each right digit, they could be found one at a time. In a greenhouse the click corresponds to separation. A group of tanks that has reached rest keeps it while the other is still searching.

```figura nome=gruppi
Eight tanks, to be brought to rest together or in separate groups. Each bar is the mean number of attempts, on a logarithmic scale.
```

```avanzato titolo="Groups that search together"
Two sixes are wanted from two dice, and there are three ways to proceed. If they are thrown together, and the two sixes are required to come up in the same throw, thirty-six throws are needed on average. If the first is thrown until it succeeds, and then the second, twelve are needed. If they are thrown together, and the one that has already given its six is set aside, 8.7 are needed. The dice are the same. What changes is whether a partial success is kept.

Let $m$ be the groups of tanks and $p$ the probability that one of them succeeds in an attempt. If they search one after the other the attempts are on average $m / p$. If they search at the same time one waits for the slowest. After $k$ attempts a group has found with probability $1 - (1 - p)^k$, and all of them have found with that probability raised to $m$. The mean is

$$\sum_{k=0}^{\infty} \left[ 1 - \left( 1 - (1 - p)^k \right)^m \right]$$

With $p = 1/6$ and $m = 2$ one finds the 8.7 throws again. With two groups of four tanks, $p = 0.404$, one obtains 3.4. With four pairs, $p = 0.80$, one obtains 1.8.

As $m$ grows this sum increases only like the logarithm of $m$, and the reason too can be seen with the dice. Of sixty, after the first throw, about fifty are left in play, and every throw takes away another sixth. To double the dice costs what is needed to halve them, that is about four throws more. A system divided into independent parts can grow almost without slowing down its own search. One in which everything is connected to everything must obtain every six in the same throw, and comes to a halt beyond a modest size.
```

Between complete separation and complete connection there are many degrees. In 1970 Ashby and Mark Gardner studied how the probability of being stable changes as the share of connections present grows: with few parts stability decreases little by little, while with ten they observed something like a switch, a critical share below which almost every system is stable, and above which almost none is. Two years later Robert May gave a proof of it for very large systems, and put the question to the ecologists. It was then believed that an environment with many species and many relations must be the most stable. If the relations were distributed at random, the calculation predicted the opposite.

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

With all the pipes open eight tanks require hundreds of jumps, and after ten days more than half of the greenhouses are still producing them. When three pipes out of four are closed a few jumps are enough, and rest almost always comes. Alnus closed the pipes. He observed that in this way the tanks also helped one another less, and that a fault in one of them would no longer be made up for by the distant ones. Regulation by trial requires that the parts be connected enough to correct one another and little enough to be able to search.

Something was missing from May’s calculation, and ecologists took some decades to find it. The relations of a wood or of a pond are not distributed at random. Where they have been successfully measured, the species that influence one another strongly are few, and many others influence one another barely at all; in models built with these proportions the weak links damp the oscillations produced by the strong ones. A large number of parts can therefore hold together, on condition that the majority of the connections count for little. It is Ashby’s solution, the almost separate groups, reached by another road.

## The variety of the responses {#varieta}

The glass shutters of the greenhouse had few positions. One of the apprentices opened or closed them according to the weather, and the weather could present itself in many ways. The doctor Silene, who had come down to examine some plants, wished to know how far it was possible, with those positions, to keep a constant temperature, supposing that the apprentice were the most skilful in the world.

Ashby had treated the problem as a game in the book that he published in 1956. The disturbance chooses a row of a table, the regulator chooses a column after seeing the row, and the square shows the outcome. In each column the outcomes are all different, because the same position of the shutters gives different temperatures in sunshine and in fog.

```figura nome=gioco
Ashby’s game. The letters stand for temperatures. In amber the squares obtained by whoever governs the shutters.
```

```calcolo titolo="Requisite variety"
The weather may present itself in six ways, and the shutters have two positions. The apprentice decides beforehand which position corresponds to each way, and the choice does not matter: one of the two positions will have to serve for at least three. They are the six guests of an inn that has two rooms, in one of which there are at least three. In the column of that position the temperatures are all different, and whoever seeks constancy will obtain no fewer than three.

Let $D$ be the possible disturbances, $R$ the answers and $E$ the outcomes that are produced by following a certain strategy. At least one answer is used for no fewer than $D / R$ disturbances, and to those disturbances there correspond outcomes that are all different. It follows that

$$E \geq \frac{D}{R}$$

If variety is measured by the logarithm to base two, that is in bits, the inequality becomes

$$\log_2 E \geq \log_2 D - \log_2 R$$

The six ways of the weather are 2.58 bits, the two positions are one, and 1.58 remain, as many as are needed to distinguish three temperatures. The governor subtracts its own variety from that of the world, and cannot subtract more. To have a single outcome one needs $R \geq D$. The governor must have at least as many answers as there are disturbances.

The inequality sets a limit that skill does not pass, and is silent on how to reach it. A distracted apprentice, with six positions at his disposal, may still obtain six temperatures.
```

Only variety can destroy variety: in this sentence Ashby summed up the result, and he called it the law of requisite variety. It holds for any regulator, whatever its origin. Skill allows the limit to be reached, and no skill allows it to be passed.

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

The law explains a peculiarity of the homeostat. The twenty-five positions of each selector seemed a waste, given that only one was needed. Each is however a response to a different fault. A selector with two positions could have remedied few errors of assembly; the combinations of four selectors are hundreds of thousands, and their variety covers that of the faults that a tired workman can commit in one night. Chance produces the responses without knowing what questions they will serve, and the limit chooses among them.

From the law there also follows a condition that does not concern number. A regulator must receive information about the disturbance or its effects. With a thousand positions of the shutters, a blindfolded apprentice would obtain as many different temperatures as there are conditions of the weather.

## Thirty-seven degrees {#corpo}

In the desert and on the snow a person in good health keeps the blood at about thirty-seven degrees. It was a regulator older than the shutters, and Silene knew it. The physiologist Walter Cannon, who in 1929 described this ability and others of the same kind, had given it the name of *homeostasis*, from which Ashby drew that of his own machine.

The body has several responses, and uses them in order of cost. By widening or narrowing the vessels of the skin it lets more or less heat pass, and the operation costs almost nothing. If it is too cold it must produce more heat, by tensing the muscles and then by shivering. If it is too hot it must wet the skin, and spends water.

```figura nome=corpo
The heat that a naked body at rest must produce, or lose by sweating, to stay at thirty-seven degrees. The values are those of a simple model.
```

The interval in which the vessels are enough is called the thermoneutral zone, and every warm-blooded animal has one. In an arctic fox it extends to many degrees below zero, because the fur does a great part of the work. The bench allows one to take away a response and see what remains.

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

At zero degrees the blood stays a little under thirty-seven. Without shivering it falls to twenty-one in six hours. At forty degrees it is sweat that decides, and without it one comes almost to forty-three. On a mild day neither loss is noticed: a regulator that lacks a response seems whole until the disturbance arrives that calls for it.

The responses are four and the disturbances countless, and Ashby’s law seems to be violated. The account balances because each response can be measured out in doses, and a response in doses is worth many. The variety ends at the two extremes, where everything is already at its maximum and the blood begins to follow the air.

The value to be maintained can in its turn change. A dormouse in hibernation lets its own blood fall to a few degrees, and saves almost all its energy. If the air comes close to freezing it produces heat again, just enough not to freeze. The regulator has stayed on, and has another limit.

## Other random searches {#altrove}

The bacterium of the previous chapter swims straight ahead as long as conditions improve, and when they worsen it performs a tumble that turns it in any direction whatever. Which direction is the best it does not measure. It is the rule of Ashby’s slow loop, with the direction of motion in place of the connections: to change at random when conditions worsen, to keep one’s own course when they improve.

In the 1970s a similar rule allowed many computers to communicate on a single cable. In the Ethernet of Robert Metcalfe and David Boggs nobody assigns the turns. When two machines transmit together the signals overlap, both notice it and fall silent, and each waits for a time drawn at random before trying again; if they waited for the same time they would collide once more. After each collision the interval of the possible times doubles, from two values to four, to eight, up to 1,024, and after sixteen failed attempts the machine gives up. Widening the interval is a way of acquiring variety. The more machines contend for the cable, the more different times are needed so that no two of them choose the same one.

## Three searches {#paragone}

| Aspect | The greenhouse of Themis | The network on a single cable | The bacterium that swims |
| --- | --- | --- | --- |
| Signal of failure | A level beyond the limit | A collision | A worsening of the environment |
| Object of the random change | The connections of a tank | The waiting time | The direction |
| End of the search | The absence of further signals | A successful transmission | Nothing, the search starts again continually |
| Variety available | Twenty-five contacts for each tank | Up to 1,024 times | All directions |
| Origin of the limit | The builder of the box | Whoever wrote the protocol | Natural selection |

The last row prevents one from considering the homeostat a system that regulates itself in every sense. The connections it finds by trial. The limit, the clock, the selector and the rule according to which it jumps when the limit is passed were designed. Ashby was aware of this, and distinguished the essential variables of an organism, such as the temperature of the blood or the quantity of sugar, from all the others: an animal can change its behaviour at random when it is hungry, on condition that something has already established that hunger is to be avoided.

For the biosphere the search by trial appears at first sight a promising explanation. A planet that changed state every time conditions become extreme, and that kept the tolerable ones, would end by finding itself in a lasting state. The comparison requires however that the elements all be present: a limit, something that jumps when the limit is passed, a source of alternatives and, above all, the possibility of failing several times without disappearing. A greenhouse that overflows can be dried. Chapter 14 will ask which of these elements the Earth possesses.

## From the island to the Earth {#terra}

In the tanks of Hedera a selector jumps when the level goes beyond the limit, and by this road equilibrium is found. On the Earth something similar has happened more than once. New organisms have altered the air or the climate until they were unbearable for many, a part of the inhabitants has disappeared, and with the survivors a different arrangement has begun.

```figura nome=isola_2
The second loop of the island, the tanks of Hedera, and what answers to it on the Earth.
```

The likeness has a limit, which the calculations of this chapter allow one to measure. Ashby’s homeostat made a trial every few hours, and had as many at its disposal as it wanted. The great crises of the Earth have been very few. With so few attempts a random search succeeds only if stable arrangements are frequent, or if the problem is divided into almost independent parts, like the tanks separated into groups. Chapter 14 will take up the question again under the name of sequential selection.

## The lamps of the paths {#lampade}

Ilex now had two explanations. The speed was maintained because somebody had designed it, and the levels of the tanks because a contrivance had searched for them. There remained the lamps.

Along the paths of the wood, between the terraces and the spring, there were a hundred of them. They were glass globes filled with sea water, in which there lived algae that shine when they are stirred, and to light one it was enough to turn a small paddle. At the beginning of the season each was entrusted to an apprentice. No order of service established when they were to be lit: each apprentice watched two others, chosen according to his own whim, and at every stroke of the bell lit or put out his own according to a rule that he had invented on the first evening. Ilex had expected a disorderly flickering. On the fourth day, coming up from the engine room, he had noticed that almost all the lamps were still, and that the few remaining ones kept repeating the same short figure.

He asked Alnus where, in that case, the box with the contacts was. Alnus had looked, and there was none. No limit had been set, no apprentice had ever changed his own rule. The order was present, and nobody had searched for it.

## Exercises {#esercizi}

### Exercise: The interval between attempts {#ogni_quanto}

In a greenhouse the probability that a combination taken at random is stable is one fifth, and every attempt requires three hours. Calculate the mean wait before rest and the probability that after thirty hours it has not yet been found. A second greenhouse is formed by two independent sections, each of which succeeds with probability one fifth. Compare the mean number of attempts needed if the two sections are treated as a single whole and if they are brought to rest one after the other.

```suggerimento
The attempts are on average $1 / p$, and the probability of having failed $k$ in a row is $(1 - p)^k$.
```

```suggerimento
Two independent sections, tried together, succeed in the same attempt with probability $p^2$.
```

```risposta
Five attempts are needed on average, that is fifteen hours. In thirty hours ten are made, and the probability of having failed them all is $0.8^{10} \approx 0.11$. One greenhouse in nine is still in agitation after twice the mean time.

The two sections, treated as a single whole, must succeed in the same attempt. The probability is $1/5 \cdot 1/5 = 1/25$, and one waits twenty-five attempts. One after the other they require five and five, that is ten. The sections and the luck are the same in the two cases. In the first, when one section succeeds and the other fails, the success is thrown away together with the failure.

The difference increases rapidly with the number of sections. With three it would be 125 attempts against fifteen, because the first quantity grows as a power and the second in proportion.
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
Alnus has five remedies for thirty faults, and at least one of them must serve for six. Applied to six different faults it produces six different results. The results are at least $30 / 5 = 6$, however he distributes his remedies.

To reduce them to two one needs $30 / 2 = 15$ remedies, to reduce them to one thirty are needed. In bits there are missing $\log_2 30 - \log_2 5 = \log_2 6 \approx 2.58$.

The inequality contains two quantities, and Alnus can act on both. He can increase the number of his remedies, or reduce that of the possible faults, for example with a simpler pump. The two ways have the same effect on the result. The second is less evident, because it improves the governor without touching it.
```

### Exercise: An excess of pipes {#troppi_tubi}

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
