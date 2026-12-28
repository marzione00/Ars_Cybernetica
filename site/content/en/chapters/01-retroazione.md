---
sottotitolo: Chronicles of Themis · The engine under the volcano
apertura: On the evening of the landing the engine’s counter read sixteen. It still read sixteen three days later, although the wind had changed twice and nobody, when questioned by the steward Ilex, remembered having touched the steam valve.
copertina: macchina
---

## The mill at Blackfriars {#mulino}

On 28 May 1788 Matthew Boulton wrote to his partner James Watt that he had seen in London, at the Albion Mill, a contrivance that kept the stones of a mill at the right distance. When the stones turn faster they tend to move apart, and the flour comes out coarse. The contrivance made use of the very speed that created the defect. Two weights hung from a rotating shaft spread out as the speed grew, and by spreading out they brought the stones together again.

Watt had a similar difficulty at the time. His engines drove looms, hammers and rolling mills, and whenever a workman engaged or released a tool the common shaft slowed down or ran faster. Somebody had to stand at the steam valve and correct it by eye. In November of the same year the firm drew a device in which the weights, as they rose, closed the valve. At the beginning of 1789 it was at work, and four years later competitors were copying it.

```figura nome=sfere
Watt’s governor. The balls turn with the engine, and their height determines how much steam passes through the pipe.
```

The contrivance contains neither an image of the engine nor a forecast of what will happen. It reacts to a difference that has already occurred. The reaction travels along a loop, since the valve alters the speed, the speed lifts the balls and the balls move the valve. A variation that completes the circuit returns to its starting point with the opposite sign. For this reason the loop is called negative feedback, where the adjective describes a sign and says nothing of merit.

It is estimated that around 1868 some seventy-five thousand governors of this kind were at work in England. In that year James Clerk Maxwell published a memoir of fourteen pages, *On Governors*, in which for the first time a physicist asked on what conditions they kept what they promised. The word *governor* comes from the Latin *gubernator*, which in its turn translates the Greek *kybernetes*, helmsman. In 1948 Norbert Wiener drew from that name the title of a book, *Cybernetics*, and recognised in Maxwell’s memoir the first important work on the subject.

## An island without a governor {#themis}

Ilex had landed on Themis three days before, to take up the post of steward. The island had nine hundred inhabitants, a volcano called Typhon, three greenhouses that fed it and a carefully compiled register of offices, in which a single line had been left blank. It was that of the governor. The new steward had noticed it on the first evening. He had looked for the governor’s house, first on the square by the harbour and then on the maps of the island, and had not found it.

The island went on working all the same. He decided to begin with a more modest fact, which could be measured. A steam engine, heated by the fumaroles of Typhon, raised the water of the spring to the terraces and the greenhouses. Every hour an apprentice read the counter, and in seventy-two entries in a row the figure was sixteen turns a minute. During the second night a dry wind had risen, which parched the terraces and obliged the engine to raise more water, during the third it had dropped. Ilex sent for the mechanic Alnus and asked him who, in those hours, had governed the engine.

Alnus took him to the flywheel room and showed him a shaft with two brass balls. He explained that a certain quantity of steam was needed to keep the ordinary speed, and that for convenience he called it a hundred. With the dry wind more would have been needed. A wind like that of the second night took three turns from the engine, and with the valve fixed the speed would have gone down to thirteen. The balls, by sinking, had opened the valve.

```banco nome=vento titolo="The wind of the second night" vista=time
// The speed of the engine when a dry wind rises, with a governor that is more or less strong.

// How many parts of steam the governor adds for each turn lost; zero is the same as a fixed valve.
param "strength of the governor" K = 25 in 0..200;
// How many turns the wind takes from the engine.
param "turns taken by the wind" h = 3 in 0..6;
// The speed of the engine, in turns.
state v = 16;
// The steam that passes through the valve, in parts: a hundred is the ordinary opening.
state s = 100;
// The engine follows the steam with a delay of five minutes; the wind rises at the tenth minute.
v' = (0.16 * s - v - h * (t >= 10)) / 5;
// The valve follows the governor with a delay of two minutes.
s' = (100 + K * (16 - v) - s) / 2;
// One hour.
run 60;
// The speed at which the engine settles.
show "final speed, in turns" v;
// How much is missing to be back at sixteen.
show "deviation that remains, in turns" 16 - v;
```

With the valve fixed, that is with a strength equal to zero, the engine loses the three turns entirely. With twenty-five parts of steam for each turn the speed goes down to a little more than fifteen, rises again and stops at 15.4. The governor has corrected four fifths of the loss. The remaining fifth does not disappear, however long one waits.

```figura nome=vento
The speed of the engine after the arrival of the wind, with three governors. The dashed line marks the speed that is wanted.
```

Ilex observed that the logbook recorded sixteen turns, and not fifteen point four. Alnus replied that a second contrivance was needed to reach sixteen, and that before showing it to him it was better to understand why the first was not enough.

## The residual deviation {#scarto}

The reason lies in the way in which the governor receives its orders. The valve stays more open than usual only as long as the balls stay lower than usual, and the balls stay lower only as long as the engine is slower than it should be. If the speed returned to sixteen turns the balls would rise again, the added steam would fail and the engine would slow down once more. The deviation is what keeps the valve open. A contrivance of this type needs a part of the error in order to correct the rest.

```calcolo titolo="The size of the residual deviation"
Let $e = 16 - v$ be the deviation, $g$ the number of turns obtained from each part of steam and $K$ the strength of the governor. In steady conditions the steam is $s = 100 + K e$, and the speed is

$$v = g \, s - h$$

where $h$ is the number of turns taken by the wind. Without wind $g \cdot 100 = 16$. By substitution one obtains $16 - e = 16 + g K e - h$, and therefore

$$e = \frac{h}{1 + g K}$$

With $g = 0.16$, $K = 25$ and $h = 3$ the denominator is 5, and the deviation is 0.6 turns. The product $g K$ is called the gain of the loop. It measures how much correction comes back, after a complete circuit, for each turn of deviation. The deviation would vanish only with an infinite gain.
```

```figura nome=scarto
The deviation that remains after the arrival of a wind of three turns, according to the strength of the governor.
```

```banco nome=forza titolo="The effects of a doubled strength" vista=curve
// The deviation that remains, calculated without following the engine in time.

// The parts of steam added for each turn lost.
param "strength of the governor" K = 25 in 0..200;
// The turns taken by the wind.
param "turns taken by the wind" h = 3 in 0..6;
// The gain of the loop: each part of steam is worth 0.16 turns.
let G = 0.16 * K;
// The deviation that remains.
show "deviation, in turns" h / (1 + G);
// The steam required.
show "steam" 100 + K * h / (1 + G);
```

The curve goes down rapidly at first and then almost lies flat. Passing from 25 to 50 the deviation decreases from 0.6 to 0.33 turns, passing from 100 to 200 it decreases from 0.18 to 0.09. Strengthening the governor also has a price, which the calculation does not show and the previous bench makes visible. With a strength of 100 the speed no longer approaches its value in a single movement. It goes beyond it, turns back, goes beyond it again.

Maxwell separated the two cases with two words. He called *moderators* the devices like that of Watt, which reduce a deviation, and reserved the name of *governors* for those that cancel it whatever the load, within the limits of the engine. According to this distinction the most famous of governors is not a governor.

```avanzato titolo="Sensitivity and gain"
The gain also reduces the effect of what is not known about the engine. Suppose that $g$ is not known exactly and that the speed, in the absence of wind, is

$$v = \frac{g \, (100 + 16 K)}{1 + g K}$$

The relative variation of $v$ due to a relative variation of $g$ is

$$\frac{g}{v} \frac{\partial v}{\partial g} = \frac{1}{1 + g K}$$

If the boiler loses a tenth of its effectiveness, the engine without a governor loses a tenth of its speed, that is 1.6 turns. With $g K = 4$ it loses about a fifth of that. The same loop protects from the wind, from wear and from the mistakes of whoever built the engine, without telling them apart.
```

## The second wheel {#memoria}

Alnus called the one that carried the balls the first wheel. The second contrivance was a toothed wheel, smaller than the flywheel and almost hidden behind the boiler. It turned one way when the engine was too slow and the other way when it was too fast, and the more quickly the greater the deviation. By moving it opened or closed the same valve. When the speed was right the wheel stood still, wherever it happened to be.

The last condition sets it apart from the balls. At sixteen turns the balls have a single possible height, and the valve a single opening. The wheel can stop in any position, and keep the valve as open as is necessary even if the deviation has disappeared. The position that it has reached is the sum of all the past deviations, each multiplied by its duration.

```figura nome=ruota
Above, the deviation; below, the position of the second wheel. The wheel stops when the deviation is zero, and not before.
```

```calcolo titolo="The cancelling of the deviation"
Let $w$ be the steam added by the second wheel, and $q$ its speed. The equation of the wheel is

$$w' = q \, (16 - v)$$

If the system reaches a state in which nothing changes any more, then $w' = 0$, and consequently $v = 16$. Neither the wind, nor the strength of the governor, nor the power of the boiler appears in the argument. The deviation vanishes whatever their value, provided that the steady state exists. The final position of the wheel follows from the first equation, $16 = 0.16 \, (100 + w) - h$, and is

$$w = \frac{h}{0.16}$$

With $h = 3$ it is 18.75 parts of steam. The wheel now contains a measure of the wind, which nobody has communicated to it.
```

The reservation contained in the proof is essential. It establishes where the engine will stop, if it stops, and is silent about the possibility that it may never do so. In 1866 William Siemens had described a governor of this type for clocks and telescopes, and there were others in the laboratories. They worked well in some conditions and in others began to oscillate. Maxwell’s problem arose from there.

## Hunting {#caccia}

The engineers of the nineteenth century called *hunting* the motion of an engine that pursues its own speed without reaching it. The Astronomer Royal George Airy had met it in 1840 in an apparatus that was to make a telescope follow the movement of the stars, and had shown by calculation that the fault lay with the governor itself.

The cause is delay. When the second wheel opens the valve the engine does not run faster at once. Two minutes are needed for the steam to increase and five for the speed to feel it. In the meantime the deviation is still there, and the wheel goes on turning. When at last the right speed has been reached the valve is too far open. The engine goes beyond it, the wheel reverses its motion, and the story is repeated in the other direction.

```figura nome=caccia
The speed after the arrival of the wind, with a first wheel of strength 25 and three speeds of the second.
```

```banco nome=seconda_ruota titolo="The speed of the second wheel" vista=time
// The complete governor: the first wheel answers to the present deviation, the second adds up the past ones.

// The strength of the first wheel.
param "strength of the first wheel" K = 25 in 0..100;
// The speed of the second.
param "speed of the second wheel" q = 5 in 0..30;
// The speed of the engine.
state v = 16;
// The steam.
state s = 100;
// The steam requested by the second wheel.
state w = 0;
// How far the engine has strayed in all from the speed wanted.
state a = 0;
// A wind of three turns rises at the tenth minute.
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
// The valve receives the sum of the two requests.
s' = (100 + K * (16 - v) + w - s) / 2;
// The second wheel turns as long as there is a deviation.
w' = q * (16 - v);
// The absolute value of the deviation, added up minute by minute.
a' = abs(16 - v);
// Two hours.
run 120;
// The speed at the end.
show "final speed, in turns" v;
// The position of the second wheel.
show "steam added by the second wheel" w;
// How far the engine has strayed, in all.
show "accumulated deviation, in turns per minute" a;
```

With a speed of 5 the engine returns to sixteen turns in little more than half an hour, and the second figure shows the 18.75 parts of steam that were predicted. The last figure measures how far the engine has strayed in all from the speed wanted. With 15 it finds it again after long oscillations. With 25 the oscillations grow, and towards the end of the second hour the speed swings between less than eight turns and more than twenty-five. The “Phases” view shows the same story as a spiral that closes or opens.

When the strength of the first wheel is reduced to zero the limit becomes much lower. The second by itself tolerates a speed of barely 4.4. The two have different tasks. The second cancels the deviation and tends to make the engine oscillate, the first lets a deviation remain and damps the oscillations.

```calcolo titolo="The limit of the speed"
Write the departures from the final values as multiples of $e^{\lambda t}$. The three equations give

$$(5 \lambda + 1)(2 \lambda + 1) \, \lambda + 0.16 K \lambda + 0.16 \, q = 0$$

that is

$$10 \lambda^3 + 7 \lambda^2 + (1 + 0.16 K) \, \lambda + 0.16 \, q = 0$$

A departure dies away if all the solutions have a negative real part. For an equation of the third degree $a \lambda^3 + b \lambda^2 + c \lambda + d = 0$ with positive coefficients the condition is $b c > a d$. One obtains

$$7 \, (1 + 0.16 K) > 1.6 \, q$$

With $K = 25$ the limit is $q = 35 / 1.6 \approx 21.9$, with $K = 0$ it is $7 / 1.6 \approx 4.4$.
```

```avanzato titolo="Derivation of the condition"
On the border between the oscillations that die away and those that grow a pair of solutions is imaginary, $\lambda = \pm i \omega$. By substituting in the equation $a \lambda^3 + b \lambda^2 + c \lambda + d = 0$ and separating the real part from the imaginary one finds

$$-b \, \omega^2 + d = 0, \qquad -a \, \omega^3 + c \, \omega = 0$$

From the second $\omega^2 = c / a$, and the first becomes $b c = a d$. For small $d$ the solutions have a negative real part, and the sign can change only by passing through the border. The stable region is therefore $b c > a d$. The period of the oscillations on the border is $2 \pi / \omega$, which with $K = 25$ is about nine minutes.

Maxwell obtained the condition for the third degree and declared that he had not found it for the higher ones. Edward Routh, who had been his fellow student, found it for any degree and made of it a dissertation that won a prize in Cambridge in 1877. Adolf Hurwitz rediscovered it in 1895 for an engineer who worked on turbines.
```

```figura nome=confine
The two settings as the coordinates of a plane. The straight line is the limit calculated in the box.
```

Maxwell listed four ways in which an engine can behave after a disturbance. The departure always grows, always decreases, oscillates with a growing amplitude, oscillates with a decreasing one. Only the second and the fourth suit a governor. The list contains an observation that will be of use in all the following chapters. A loop with the right sign can be unstable, if the delay is long and the correction is energetic. Knowing the sign of a feedback is not enough to know what it will do.

## The saturation of the valve {#burrasca}

On the fifth day a gale took five turns from the engine for a whole hour. Keeping sixteen would have taken more than a hundred and thirty parts of steam, and the boiler gave a hundred and twenty. The engine went on at a little more than fourteen turns, with the valve fully open. So far the logbook contained nothing strange. When the wind dropped the speed rose to nineteen, and for forty minutes it stayed above seventeen, while the inhabitants wondered what all that water was for.

```figura nome=burrasca
The speed during the gale and afterwards, with a second wheel that always turns and with one that stops when the valve cannot open any further.
```

The second wheel had done what it had been built for. The deviation had remained for an hour, and for an hour it had added it up. At the end it was asking for more than five hundred parts of steam beyond the ordinary, of which only twenty could be given. When the wind ceased it had to travel back the whole distance before the valve began to close. Alnus added a stop, which blocks the wheel when the valve is at the end of its run.

```banco nome=burrasca titolo="A request beyond the limit" vista=time
// A gale asks for more steam than the boiler can give.

// The steam that passes with the valve fully open.
param "greatest steam" M = 120 in 105..200;
// How much the stop holds the second wheel: zero if it always turns, one if it halts altogether.
param "stop of the second wheel" f = 0 in 0..1;
// The speed of the engine.
state v = 16;
// The steam.
state s = 100;
// The request of the second wheel.
state w = 0;
// The request as a whole, which the valve may be unable to meet.
let u = 100 + 25 * (16 - v) + w;
// Five turns less, from the tenth to the seventieth minute.
v' = (0.16 * s - v - 5 * (t >= 10) * (t < 70)) / 5;
// The valve opens as far as the greatest value and no further.
s' = (max(0, min(M, u)) - s) / 2;
// The stop acts when the request exceeds the greatest value and the deviation is still positive.
w' = 5 * (16 - v) * (1 - f * (u >= M) * (v < 16));
// Nearly three hours.
run 160;
// The request that has built up, at the end.
show "steam requested by the second wheel" w;
```

When the maximum steam is raised to 140 the gale can be countered, and the difference between the two wheels disappears. The defect therefore concerns the extreme cases. A governor that has worked for years may reveal it only once, on the day when it is asked for more than it can give.

## The lesson of the helmsmen {#timonieri}

Correcting the course of a ship poses the same problem as correcting a speed, and makes it harder. A ship has a great inertia, and when her bow comes back towards the direction wanted it goes past it. In 1922 Nicolas Minorsky, a Russian engineer who had emigrated to the United States, published the first theoretical analysis of the automatic steering of a ship. He observed that an expert helmsman does more than look at how far the bow is off course. He looks at the speed with which it returns, and straightens the helm in advance. He also takes account of a drift that persists, and makes up for it with a slight permanent inclination.

```figura nome=tempi
Three ways of reading the same deviation. The dashed line is what follows, which no governor knows.
```

The governor that Minorsky proposed adds together three actions, one proportional to the present deviation, one to the sum of the past ones and one to the rate at which the deviation is changing. With a few adjustments it is the one found today in most industrial plants. Ilex, to whom Alnus told the story, remarked that they had begun by studying a helmsman and ended by doing without him.

## A bacterium and a manager of copies {#altrove}

The bacterium *Escherichia coli* swims by alternating straight stretches with tumbles that turn it at random. When the food increases the tumbles become rarer, and the bacterium goes on in the favourable direction. The signal that governs them is the activity of certain receptors. If the food grows and then stays high, the activity goes down and in a few minutes returns to its previous value. The return is exact. Without it the bacterium, once it had reached a rich place, would have used up its ability to notice that another is richer still.

In 2000 Tau-Mu Yi, John Doyle and their colleagues showed that an exact return, maintained although the quantities of the proteins vary a great deal from one cell to another, requires a second wheel. The bacterium has one. One enzyme adds small chemical groups to the receptors at a constant rate, another removes them only from the active receptors. The number of groups added grows as long as the activity is lower than the ordinary one, decreases when it is higher, and stays still when the two are equal.

```figura nome=batterio
The activity of the receptors of a bacterium and the number of methyl groups, when the food increases at the fifth minute. The times are those of the model.
```

```banco nome=batterio titolo="An exact return" vista=time
// The activity of the receptors of a bacterium when the food increases and stays high.

// By how much the new food reduces the activity.
param "increase in the food" L = 0.8 in 0..2;
// How quickly the enzyme that removes the groups acts on the active receptors.
param "speed of the enzyme that removes them" b = 0.4 in 0.1..1;
// How quickly the other enzyme adds them, whatever the activity.
param "speed of the enzyme that adds them" r = 0.4 in 0.1..1;
// The groups added to the receptors, from the value for which the activity is in equilibrium.
state m = r / b;
// The activity increases with the groups and decreases with the food, which grows at the fifth minute.
let a = m - L * (t >= 5);
// The groups added minus those removed.
m' = r - b * a;
// Half an hour.
run 30;
// The activity at the end, which does not depend on the food.
show "final activity" a;
// The groups added, which do depend on it.
show "groups added" m;
```

The final activity is always the ratio between the two speeds, and moving the first slider does not change it. The precision of the return comes from the structure of the loop. The numbers determine only its duration and its value.

The same scheme governs many services on the network. A distributed program is run in several copies, and a manager decides their number so that each works, for example, at half its capacity. That of the Kubernetes system makes the calculation every fifteen seconds. It multiplies the present number of copies by the ratio between the load measured and the load desired, and rounds up. Since it starts from the present number, the manager keeps the result of all the previous corrections, like the second wheel. It inherits its defect as well. A new copy takes some time to start, and in the meantime the load still appears excessive. The designers have remedied this with a tolerance of ten per cent, within which the manager does not act, and with a wait of five minutes before the copies are reduced.

## A lake without a keeper {#lago}

There are governors poorer still. A river enters a lake, and the water leaves it through a gap in the bank. After the rains the river swells, the level rises, and the water that passes through the gap is deeper and faster. During a drought the opposite happens. The level changes much less than the river does, although nobody has built anything. James Lovelock, whom the reader will meet shortly, gave it as an example of a constancy that requires neither purpose nor design.

```banco nome=lago titolo="A gap in the bank" vista=time
// The level of a lake when the river that fills it changes suddenly.

// How many times richer the river is than before, from the tenth day.
param "flow of the river" q = 5 in 0.2..10;
// How much the outflow grows with the level: 1.5 for a broad flat gap, 2.5 for one that widens upwards.
param "shape of the gap" n = 1.5 in 1..4;
// The level, one is the ordinary one.
state h = 1;
// What enters minus what leaves.
h' = (1 + (q - 1) * (t >= 10) - h ^ n) / 5;
// Two months.
run 60;
// The level after two months.
show "final level" h;
// The level at which what enters and what leaves are equal.
show "level of equilibrium" q ^ (1 / n);
```

With a broad flat gap a doubled river raises the level by 59%. If the gap widens upwards it raises it by 32%. A river ten times as rich takes the lake to 4.6 times the ordinary level in the first case, and to 2.5 in the second. The lake has the first wheel and lacks the second, and the deviation remains.

```calcolo titolo="The resistance of a lake"
Let $h$ be the level and $Q$ the water that enters, in proportion to the ordinary values. The water leaves as $h^n$, and the equilibrium is at $h^* = Q^{1/n}$. A small change in the river is found again in the level divided by $n$,

$$\frac{\delta h}{h} = \frac{1}{n} \, \frac{\delta Q}{Q}$$

The exponent takes the place of the strength $K$ in the first wheel. The steeper the response of the outflow, the less the level moves.
```

An islet can do the same with its inhabitants. In the 1960s Robert MacArthur and Edward Wilson proposed to consider the number of its species as the level of a lake. New species enter from the sea, and fewer and fewer of them arrive the more populated the islet is. Those present may disappear, and more of them disappear when they are many.

```figura nome=isolotti
The species of an islet. The number stops where those that arrive balance those that disappear. The values are those of the model.
```

Daniel Simberloff and Wilson put it to the test in the lagoons of Florida. They counted the insects and the spiders of some mangrove islets, closed them under a tent and emptied them with an insecticide. After a year the number of species was again close to the previous one, except on the islet farthest from the coast. The species were in good part others.

From cases like these ecology has drawn a distinction that will serve until the last chapter. A frost can *determine* how many animals live in a place. Their number is *regulated* only by what acts with more force when they are many and with less when they are few. Whoever shows that living things influence the air has shown the first thing, and for the second needs another proof.

## A cage of flies {#mosche}

Living things too can hunt, in the sense of the engineers. In the 1950s the entomologist Alexander Nicholson bred in Australia the fly that infests sheep. He gave the adults all the food they wanted, and the larvae fifty grams a day. The flies became thousands and laid an enormous quantity of eggs. The larvae contended for the food and almost all of them died. A couple of weeks later the adults were growing old with nobody to replace them. Once they were few they laid few eggs, the larvae had enough to eat, and the cage filled again.

```banco nome=mosche titolo="Two forms of crowding" vista=time
// The flies of a cage, in thousands, when food is short for the larvae and when it is short for the adults as well.

// How scarce the food of the adults becomes as their number grows: zero if they always have plenty.
param "scarcity of the food of the adults" m = 0 in 0..1;
// The adult flies.
state A = 1;
// Four ages between the egg and the adult, which together last fourteen days.
state a = 0;
// The second age.
state b = 0;
// The third.
state c = 0;
// The fourth, from which the adults come out.
state d = 0;
// The eggs of a day: sixteen for each fly, fewer if the adults eat little.
let U = 16 * A / (1 + m * A);
// The larvae that find food: with too many eggs almost none is left.
a' = (U * exp(-U / 8) - a) * 4 / 14;
// Each age receives from the one before.
b' = (a - b) * 4 / 14;
// And passes on to the next.
c' = (b - c) * 4 / 14;
// Up to the last.
d' = (c - d) * 4 / 14;
// The new adults, minus those that die, fifteen in a hundred each day.
A' = d - 0.15 * A;
// More than a year.
run 400;
// The flies at the end.
show "thousands of flies" A;
```

On the bench the flies swing between 1.5 and 4 thousand, with a peak every five weeks, while nothing changes outside the cage. The correction has the right sign, and arrives when the adults that provoked it are already dead. Nicholson made the food of the adults scarce as well. Those who eat little lay fewer eggs at once, and the correction comes before the larvae. The oscillations ceased. The slider does the same, and at 0.5 the number stops.

```avanzato titolo="The tolerable delay"
Let a population grow at the rate $r$, and feel its own number with a delay $\tau$. Near the equilibrium the deviation $n$ follows

$$n'(t) = -r \, n(t - \tau)$$

Looking for solutions $e^{\lambda t}$ one obtains $\lambda = -r e^{-\lambda \tau}$. The equation has real solutions only if $r \tau \leq 1/e \approx 0.37$, and in that case the number reaches the equilibrium without overshooting it. With $\lambda = i \omega$ one finds the border between the oscillations that die out and those that grow, $\omega = r$ and $\omega \tau = \pi / 2$. The delay is tolerated as long as $r \tau < 1.57$. A population that responds quickly can bear only short delays, and the condition recalls that of Maxwell.
```

## Three governors {#paragone}

| Aspect | The speed of Themis | The manager of the copies | The bacterium |
| --- | --- | --- | --- |
| Quantity measured | The height of the balls | The mean load of the copies | The activity of the receptors |
| Quantity corrected | The opening of the valve | The number of copies | The groups added to the receptors |
| Place of the sum of the deviations | In the position of the second wheel | In the present number of copies | In the number of the groups |
| Origin of the oscillations | The delay of the steam and of the engine | The time a copy takes to start | The delay between activity and modification of the receptors |
| Origin of the value maintained | The builder of the engine | Whoever administers the service | Nobody, the value is the ratio between two speeds |

The last row contains the most important difference. The balls have a weight that somebody has chosen so that the equilibrium should fall at sixteen turns. The manager receives a number written in a file. The bacterium possesses an equilibrium value and no trace of a choice. Natural selection may have favoured the cells in which that ratio was suitable, and the ratio has been preserved together with the genes of the two proteins.

A caution follows for the biosphere. A quantity that returns to its value after a disturbance reveals a loop of negative sign. It does not reveal a purpose, nor does it show whether the value was chosen, selected or determined by the mere composition of the system. Whoever found in the history of the Earth a temperature that comes back would have found a feedback, and would still have to establish of what origin.

## From the island to the Earth {#terra}

Every chapter of Ars Cybernetica carries to the planet the result that it has just obtained. The reason is a hypothesis of 1972. The chemist James Lovelock maintained that the Earth and its inhabitants form a single system, able to keep conditions suited to life, and gave it the name of Gaia, the Greek goddess of the Earth. The hypothesis has been defended and rejected with equal energy. To judge it one must know what a regulator can do, and this is the purpose of the first ten chapters.

```figura nome=isola_1
The first loop of the island, the engine, and what answers to it on the Earth.
```

A regulator like that of Watt the Earth certainly possesses, and life has no part in it. A warmer body emits more heat. For every degree of warming the planet sends back to space about 3.3 more watts for each square metre. This is the strength $K$ of the regulator. A doubling of carbon dioxide retains about four watts for each square metre, which take the place of the wind. The deviation that remains would be $4/3.3 \approx 1.2$ degrees. Other loops, which the third part will deal with, bring it to about three.

The Earth thus has a first wheel. Whether it has a second one too, which sums the deviations over time and cancels them, is a question on the scale of a billion years, and the stones of chapter 13 will answer it.

## The pipes of the first greenhouse {#tubi}

Ilex was satisfied. The speed maintained itself because somebody, in a workshop on the mainland, had calculated the weight of two balls, the speed of a wheel and the position of a stop. He wrote in the logbook that the engine was governed by a design, and that the designer had never set foot on the island.

Alnus did not share his peace of mind. The first greenhouse, called Hedera after the ivy that covered its panes, had four tanks connected by pipes, and each poured water into the others according to its own level. The connections had been refitted in haste, on the night before Ilex landed, by a workman who possessed no plan. Some were probably reversed. In a reversed loop every deviation is added to the one before, and a tank should have overflowed within a few hours.

Five days had passed, and no tank had overflowed. Alnus had found, under each, a box with twenty-five contacts and a pointer that now and then jumped by itself. Ilex wished to know how an apparatus could correct a fault of which nobody, not even the man who had built it, knew the nature.

## Exercises {#esercizi}

### Exercise: A rolling mill {#laminatoio}

A steam engine turns at thirty revolutions per minute. When the rolling mill is put to work, with the valve fixed, the revolutions go down to twenty-four. Calculate the gain that a governor without a second wheel must have for the deviation not to exceed half a revolution. Then calculate at what speed the engine would turn with twice that gain, and what the deviation is if the mill is replaced by one that takes away twelve revolutions.

```suggerimento
The deviation that remains is the initial one divided by $1 + G$, where $G$ is the gain of the loop.
```

```suggerimento
Without a governor the deviation is six revolutions. One needs $6 / (1 + G) \leq 1/2$.
```

```risposta
One has $1 + G \geq 12$, and the gain must be at least 11. With $G = 22$ the deviation is $6 / 23 \approx 0.26$ revolutions, and the engine turns at about 29.74. A mill that takes away twelve revolutions doubles the deviation. With $G = 11$ it rises to one revolution, twice what had been allowed, because a governor of this type reduces every disturbance in the same proportion and lets more of it through when it is greater.
```

### Exercise: A heavier engine {#macchina_pesante}

An engine follows the steam with a delay of eight minutes, and its valve follows the governor with a delay of four. Each part of steam is worth 0.2 turns, and the first wheel has strength 20. Find the greatest speed of the second wheel for which the speed of the engine settles. Repeat the calculation with a valve twice as prompt, and say which of two modifications would be more effective, a prompter valve or a first wheel of twice the strength.

```suggerimento
With delays $T$ and $\tau$ the equation is $T \tau \lambda^3 + (T + \tau) \lambda^2 + (1 + g K) \lambda + g q = 0$.
```

```suggerimento
The condition becomes $(T + \tau)(1 + g K) > T \tau \, g \, q$.
```

```risposta
With $T = 8$, $\tau = 4$ and $g K = 4$ one has $12 \cdot 5 > 6.4 \, q$, and hence $q < 9.4$ approximately. With $\tau = 2$ the condition is $10 \cdot 5 > 3.2 \, q$, and the limit rises to 15.6. Doubling the strength of the first wheel, with $\tau = 4$, one has $12 \cdot 9 > 6.4 \, q$, and the limit is 16.9. The second modification allows a slightly greater speed. Reducing the delay of the valve also makes the oscillations shorter, and is worth while when both are possible.
```

### Exercise: A detached wheel {#ruota_staccata}

The second wheel of this governor turns, and nobody has connected it to the valve. Correct the program so that the engine returns to sixteen turns. The rest must stay the same.

```inizio
// A governor whose second wheel turns idly.

// The speed of the engine.
state v = 16;
// The steam.
state s = 100;
// The position of the second wheel.
state w = 0;
// A wind of three turns rises at the tenth minute.
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
// This line must be corrected: the valve ignores the second wheel.
s' = (100 + 25 * (16 - v) - s) / 2;
// The second wheel adds up the deviations.
w' = 4 * (16 - v);
// A hundred minutes.
run 100;
// The speed at the end.
show "final speed" v;
```

```soluzione confronta=andamento
// A governor that adds up the past deviations and makes use of them.

// The speed of the engine.
state v = 16;
// The steam.
state s = 100;
// The position of the second wheel.
state w = 0;
// A wind of three turns rises at the tenth minute.
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
// The valve receives the sum of the two requests.
s' = (100 + 25 * (16 - v) + w - s) / 2;
// The second wheel adds up the deviations.
w' = 4 * (16 - v);
// A hundred minutes.
run 100;
// The speed at the end.
show "final speed" v;
```

```suggerimento
The valve must receive `w` as well, besides the hundred ordinary parts and the request of the first wheel.
```

```sbagliata
state v = 16;
state s = 100;
state w = 0;
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
s' = (100 + 200 * (16 - v) - s) / 2;
w' = 4 * (16 - v);
run 100;
show "final speed" v;
```

### Exercise: A reversed connection {#invertito}

A workman has fitted the governor the wrong way round. When the engine slows down the valve closes. Correct the sign of the connection. The rest must stay the same.

```inizio
// A governor fitted the wrong way round.

// The speed of the engine.
state v = 16;
// The steam.
state s = 100;
// A wind of a tenth of a turn rises at the tenth minute.
v' = (0.16 * s - v - 0.1 * (t >= 10)) / 5;
// This line must be corrected: the steam decreases when the engine slows down.
s' = (100 - 25 * (16 - v) - s) / 2;
// Half an hour.
run 30;
// The speed at the end.
show "final speed" v;
```

```soluzione confronta=andamento
// A governor that opposes every variation.

// The speed of the engine.
state v = 16;
// The steam.
state s = 100;
// A wind of a tenth of a turn rises at the tenth minute.
v' = (0.16 * s - v - 0.1 * (t >= 10)) / 5;
// The steam increases when the engine slows down.
s' = (100 + 25 * (16 - v) - s) / 2;
// Half an hour.
run 30;
// The speed at the end.
show "final speed" v;
```

```suggerimento
In the “Loop” view the complete circuit must have a negative sign.
```

```sbagliata
state v = 16;
state s = 100;
v' = (0.16 * s - v - 0.1 * (t >= 10)) / 5;
s' = (100 - s) / 2;
run 30;
show "final speed" v;
```

## Further reading {#letture}

- J. C. Maxwell, *On Governors*, “Proceedings of the Royal Society of London” 16 (1868), pp. 270-283. The distinction between moderators and governors is in the first pages.
- S. Bennett, *A Brief History of Automatic Control*, “IEEE Control Systems Magazine” 16 (1996), no. 3, pp. 17-25. Boulton’s letter and the first governor.
- C. C. Bissell, *A History of Automatic Control*, in *Springer Handbook of Automation*, Springer, Berlin 2009. Airy, Routh, Hurwitz, Minorsky.
- N. Minorsky, *Directional Stability of Automatically Steered Bodies*, “Journal of the American Society for Naval Engineers” 34 (1922), pp. 280-309.
- N. Wiener, *Cybernetics, or Control and Communication in the Animal and the Machine*, Wiley, New York 1948.
- T.-M. Yi, Y. Huang, M. I. Simon, J. Doyle, *Robust Perfect Adaptation in Bacterial Chemotaxis through Integral Feedback Control*, “Proceedings of the National Academy of Sciences” 97 (2000), pp. 4649-4653.
- *Horizontal Pod Autoscaling*, documentation of Kubernetes, <https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/>.
- *Climate Change 2021. The Physical Science Basis*, contribution of Working Group I to the sixth report of the IPCC, Cambridge University Press, Cambridge 2021, chapter 7. The feedbacks of the climate.
- J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, new edition 2000, chapter 4. The lake and other governors without a design.
- R. H. MacArthur, E. O. Wilson, *The Theory of Island Biogeography*, Princeton University Press, Princeton 1967; D. S. Simberloff, E. O. Wilson, *Experimental Zoogeography of Islands. The Colonization of Empty Islands*, “Ecology” 50 (1969), pp. 278-296.
- A. J. Nicholson, *An Outline of the Dynamics of Animal Populations*, “Australian Journal of Zoology” 2 (1954), pp. 9-65; W. S. C. Gurney, S. P. Blythe, R. M. Nisbet, *Nicholson’s Blowflies Revisited*, “Nature” 287 (1980), pp. 17-21.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, chapters 9, 10 and 17. Determining and regulating, on pp. 212-213.
