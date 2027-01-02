---
sottotitolo: Chronicles of Themis · The engine under the volcano
apertura: On the evening of the landing the engine’s counter read sixteen. Three days later it still read sixteen. The wind had changed twice, and nobody, when questioned by the steward Ilex, remembered having touched the steam valve.
copertina: macchina
---

## The mill at Blackfriars {#mulino}

Two weights hung from a rotating shaft kept the millstones of the Albion Mill, in London, at the right distance. Matthew Boulton saw them, and on 28 May 1788 wrote of them to his partner James Watt. When millstones turn faster they tend to move apart, and the flour comes out coarse. The contrivance exploited the very speed that created the fault: as it grew the weights spread outwards, and in spreading they brought the stones together again.

Watt had a similar difficulty at the time. His engines drove looms, hammers and rolling mills, and every time a workman engaged or released a tool the common shaft slowed down or sped up, while an attendant beside the steam valve had to correct it by eye. In November of the same year the firm drew a device in which the weights, by rising, closed the valve. At the beginning of 1789 it was at work. Four years later competitors were copying it.

```figura nome=sfere
Watt’s governor. The balls turn with the engine, and their height determines how much steam passes through the pipe.
```

The contrivance knows nothing of the engine. It contains no image of it, nor any forecast of what will happen, and it reacts to a difference that has already occurred. The valve changes the speed, the speed raises the balls, the balls move the valve: the reaction runs round a loop, and a variation that has gone the whole way round comes back to its starting point with the opposite sign. This is why the loop is called negative feedback. The adjective describes a sign, and says nothing of merit.

It is estimated that around 1868 some seventy-five thousand governors of this kind were at work in England. In that year James Clerk Maxwell published a memoir of fourteen pages, *On Governors*, in which for the first time a physicist asked on what conditions they kept what they promised. In the English word *governor* one recognises the Latin *gubernator*, which in turn translates the Greek *kybernetes*. It is the helmsman. In 1948 Norbert Wiener drew from that name the title of a book, *Cybernetics*, and pointed to Maxwell’s memoir as the first important work on the subject.

## An island without a governor {#themis}

In the register of offices of Themis, carefully compiled, a single line had been left blank. It was that of the governor. Ilex, who had landed three days before to take up the post of steward, had noticed it on the first evening; he had looked for the governor’s house, first on the square by the harbour and then on the maps of the island, and had not found it. Themis had nine hundred inhabitants, a volcano called Typhon and three greenhouses that fed it.

The island went on working all the same. Ilex decided to begin with a more modest fact, which could be measured. A steam engine, heated by the fumaroles of Typhon, raised the water of the spring to the terraces and the greenhouses; every hour an apprentice read its counter, and in seventy-two entries in a row the figure was sixteen turns a minute. And yet during the second night a dry wind had risen, which parched the terraces and obliged the engine to raise more water, and during the third it had dropped. Ilex sent for the mechanic Alnus and asked him who, in those hours, had governed the engine.

Alnus took him to the flywheel room and showed him a shaft with two brass balls. To keep the ordinary speed, he explained, a certain quantity of steam was needed, which for convenience he called a hundred; with the dry wind more would have been needed. A wind like that of the second night took three turns from the engine, and with the valve fixed the speed would have gone down to thirteen. The balls had sunk. By sinking, they had opened the valve.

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

The logbook recorded sixteen turns, Ilex observed, and fifteen point four is another figure. Alnus replied that to reach sixteen a second contrivance was needed. Before showing it to him, he added, it was better to understand why the first was not enough.

## The residual deviation {#scarto}

The balls take their orders from the error. The valve stays more open than usual only as long as the balls stay lower than usual, and the balls stay lower only as long as the engine is slower than it should be; if the speed came back to sixteen turns they would rise again, the added steam would fail and the engine would slow down once more. The deviation is what keeps the valve open. A contrivance of this type needs a part of the error in order to correct the rest.

```calcolo titolo="The size of the residual deviation"
The wind takes three turns from the engine. Every turn of deviation opens the valve by 25 parts of steam, and every part of steam is worth 0.16 turns: for one turn of deviation the governor gives back four. The value at which the deviation comes to rest can be looked for by trials. If it were one turn the correction would be four, more than the wind has taken, and the engine would run beyond sixteen. If it were half a turn the correction would be two, and of the three turns taken one would still be missing, twice what had been supposed. With 0.6 the correction is 2.4, there are 0.6 missing, and the count finds again the number from which it had started.

A deviation is maintained when it reproduces itself. To write this in general let $e = 16 - v$ be the deviation, $g$ the number of turns obtained from each part of steam and $K$ the strength of the governor. In steady conditions the steam is $s = 100 + K e$, and the speed is

$$v = g \, s - h$$

where $h$ is the number of turns taken by the wind. Without wind $g \cdot 100 = 16$. By substitution one obtains $16 - e = 16 + g K e - h$, that is $e = h - g K e$, which is the preceding sentence written with letters. It follows that

$$e = \frac{h}{1 + g K}$$

With $g = 0.16$, $K = 25$ and $h = 3$ the denominator is 5, and the deviation is 0.6 turns. The product $g K$ is called the gain of the loop, and it is the four turns given back for every turn of deviation.

The formula does not vanish for any finite gain, and the reason is seen with a last trial. A deviation of zero would leave the valve where it was, the correction would be zero, and the three turns taken by the wind would all be missing.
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

The curve falls rapidly at first and then almost levels out. From 25 to 50 the deviation decreases from 0.6 to 0.33 turns, from 100 to 200 it decreases from 0.18 to 0.09. Strengthening the governor also has a price, on which the calculation is silent and which the previous bench lets one see: with a strength of 100 a single movement is no longer enough for the speed to find its value again. It goes past it, comes back, goes past it again.

Maxwell separated the two cases with two words. He called *moderators* the devices like that of Watt, which reduce a deviation, and kept *governors* for those that cancel it whatever the load, within the limits of the engine. According to this distinction the most famous of governors is not a governor.

```avanzato titolo="Sensitivity and gain"
The boiler has become dirty, and every part of steam yields a tenth less: 0.144 turns in place of 0.16. Without a governor the engine loses a tenth of its speed and falls to 14.4 turns. With a strength of 25 it loses only 0.35, and turns at 15.65. Nobody has informed the balls that the boiler was dirty. They have seen the speed decrease, and have done what they would have done with the wind.

In general suppose that $g$ is not known exactly. In the absence of wind the speed is

$$v = \frac{g \, (100 + 16 K)}{1 + g K}$$

and its relative variation, divided by the relative variation of $g$, is

$$\frac{g}{v} \frac{\partial v}{\partial g} = \frac{1}{1 + g K}$$

It is the same denominator as in the preceding calculation. With $g K = 4$ an error about the boiler is found again in the speed reduced to about a fifth, as the wind was found there reduced to a fifth.

The coincidence has a reason. The wind acts on the engine, the dirt acts on a rule that describes the engine, and to whoever designs it they seem evils of a different nature. The loop knows only the difference between sixteen and the present speed. It protects from the wind, from wear and from the mistakes of whoever built the engine, and it cannot tell them apart.
```

## The second wheel {#memoria}

Almost hidden behind the boiler, smaller than the flywheel, there was a toothed wheel. It was the second contrivance, and Alnus called it the second wheel because the first, for him, was the one that carried the balls. It turned one way when the engine was too slow and the other way when it was too fast, the more quickly the greater the deviation, and by moving it opened or closed the same valve. When the speed was right it stood still, wherever it happened to be.

The last condition sets it apart from the balls. At sixteen turns the balls have a single possible height, and the valve a single opening; the wheel can stop in any position, and keep the valve as open as is necessary even if the deviation has disappeared. Its position is a memory. In it one finds the sum of all the past deviations, each multiplied by its duration.

```figura nome=ruota
Above, the deviation; below, the position of the second wheel. The wheel stops when the deviation is zero, and not before.
```

```calcolo titolo="The cancelling of the deviation"
Suppose that the engine, with the second wheel engaged, has settled at 15.9 turns. A tenth of a turn is missing. With a speed of 5 the wheel advances every minute by half a part of steam, which is worth 0.08 turns. After a minute the steam is no longer what it was, and the engine was not as steady as had been supposed. The same happens at 15.99 turns, with smaller steps, and at 16.01, with the wheel turning the other way. Only one speed passes the examination.

Let $w$ be the steam added by the second wheel, and $q$ its speed. The equation of the wheel is

$$w' = q \, (16 - v)$$

If the system reaches a state in which nothing changes any more, then $w' = 0$, and consequently $v = 16$. Neither the wind, nor the strength of the governor, nor the power of the boiler appears in the argument. The deviation vanishes whatever their value.

The argument says where the engine comes to rest, if it comes to rest. That it does so is another question, and the next section will show a wheel that is too fast, and lets nothing settle.

The final position of the wheel follows from the first equation, $16 = 0.16 \, (100 + w) - h$, and is

$$w = \frac{h}{0.16}$$

With $h = 3$ it is 18.75 parts of steam. Anyone who entered the room with a constant wind and read the wheel could multiply that number by 0.16 and find the three turns again. The wheel now contains a measure of the wind, which nobody has communicated to it.
```

The proof contains an essential reservation. It establishes where the engine will stop, if it stops, and is silent about the possibility that it may never do so. A governor of this type, for clocks and telescopes, had been described by William Siemens in 1866, and there were others in the laboratories; they worked well in some conditions, and in others began to oscillate. Maxwell’s problem arose from there.

## Hunting {#caccia}

The engineers of the nineteenth century called *hunting* the motion of an engine that pursues its own speed without reaching it. The Astronomer Royal George Airy had met it in 1840 in an apparatus that was to make a telescope follow the movement of the stars, and had shown by calculation that the fault lay with the governor itself.

The cause is delay. When the second wheel opens the valve the engine does not run faster at once: two minutes are needed for the steam to increase and five for the speed to feel it, and in the meantime the deviation is still there, and the wheel goes on turning. When at last the right speed has been reached the valve is too far open. The engine goes beyond it, the wheel reverses its motion, and the story is repeated in the other direction.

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

With a speed of 5 the engine returns to sixteen turns in little more than half an hour, and the second figure shows the 18.75 parts of steam that were predicted; the last measures how far the engine has strayed in all from the speed wanted. With 15 it finds it again after long oscillations. With 25 the oscillations grow, and towards the end of the second hour the speed swings between less than eight turns and more than twenty-five. In the “Phases” view the same story is a spiral, which closes or opens.

Without the strength of the first wheel the limit becomes much lower: the second by itself tolerates a speed of barely 4.4. The two have different tasks. The second cancels the deviation and tends to make the engine oscillate, the first lets a deviation remain and damps the oscillations.

```calcolo titolo="The limit of the speed"
A signal that is halved every ten minutes is half of itself after ten minutes, a quarter after twenty. It possesses a quality that simplifies every calculation: the rate at which it changes is proportional to the value that it has at that moment. The same holds for a signal that is doubled, and with complex numbers for one that oscillates. They are all written $e^{\lambda t}$, and to calculate their variation is to multiply them by $\lambda$.

Write the departures from the final values in this form. The five-minute delay of the engine becomes the factor $5\lambda + 1$, the two-minute delay of the valve the factor $2\lambda + 1$, and the second wheel, which accumulates, the factor $\lambda$. The three equations are reduced to one:

$$(5 \lambda + 1)(2 \lambda + 1) \, \lambda + 0.16 K \lambda + 0.16 \, q = 0$$

that is

$$10 \lambda^3 + 7 \lambda^2 + (1 + 0.16 K) \, \lambda + 0.16 \, q = 0$$

A departure dies away if all the solutions have a negative real part. To ascertain this there is no need to solve the equation. If $a \lambda^3 + b \lambda^2 + c \lambda + d = 0$ has positive coefficients the condition is $b c > a d$, and here it becomes

$$7 \, (1 + 0.16 K) > 1.6 \, q$$

With $K = 25$ the first member is 35. For the three speeds tried on the bench, 5, 15 and 25, the second is 8, 24 and 40. The first engine is far from the limit and returns at once, the second is nearer to it and oscillates for a long time, the third has gone beyond it. The limit lies at $q = 35 / 1.6 \approx 21.9$. With $K = 0$ the first member is reduced to 7, and the limit to $7 / 1.6 \approx 4.4$.
```

```avanzato titolo="Derivation of the condition"
Between the oscillations that die away and those that grow there is one that repeats itself always alike. It is enough to look for this one. An oscillation that repeats itself corresponds to an imaginary solution, $\lambda = \pm i \omega$, and by substituting it in the equation $a \lambda^3 + b \lambda^2 + c \lambda + d = 0$ two conditions are obtained, one for the real part and one for the imaginary:

$$-b \, \omega^2 + d = 0, \qquad -a \, \omega^3 + c \, \omega = 0$$

From the second $\omega^2 = c / a$, and the first becomes $b c = a d$. This is the border. The period of the oscillation that lies on it is $2 \pi / \omega$: with $K = 25$ one has $\omega^2 = 5/10$, and a period of about nine minutes.

It remains to be known which of the two sides of the border is the stable one, and for this purpose it is enough to examine one point. If $d$ is zero the equation is divided in two, $\lambda = 0$ and $a \lambda^2 + b \lambda + c = 0$. The solutions of the second have sum $-b/a$ and product $c/a$, and with positive coefficients their real part is negative. As soon as $d$ increases, the solution that was zero becomes about $-d/c$, which is negative too. For small $d$ everything dies away. When $d$ is increased continuously a real part can change sign only by passing through zero, that is through the border, and the stable region is $b c > a d$.

Maxwell obtained the condition for the third degree and declared that he had not found it for the higher ones. Edward Routh, who had been his fellow student, found it for any degree and made of it a dissertation that won a prize in Cambridge in 1877. Adolf Hurwitz rediscovered it in 1895 for an engineer who worked on turbines.
```

```figura nome=confine
The two settings as the coordinates of a plane. The straight line is the limit calculated in the box.
```

There are four ways, in Maxwell’s list, in which an engine can behave after a disturbance. The departure always grows, always decreases, oscillates with a growing amplitude, oscillates with a decreasing one; only the second and the fourth suit a governor. The list holds an observation that will be of use in all the following chapters. A loop with the right sign can be unstable, if the delay is long and the correction is energetic. Knowing the sign of a feedback is not enough to know what it will do.

## The saturation of the valve {#burrasca}

On the fifth day a gale took five turns from the engine for a whole hour. Keeping sixteen would have taken more than a hundred and thirty parts of steam, and the boiler gave a hundred and twenty; the engine went on at a little more than fourteen turns, with the valve fully open. So far the logbook contained nothing strange. Then the wind dropped. The speed rose to nineteen, and for forty minutes it stayed above seventeen, while the inhabitants wondered what all that water was for.

```figura nome=burrasca
The speed during the gale and afterwards, with a second wheel that always turns and with one that stops when the valve cannot open any further.
```

The second wheel had done what it had been built for. The deviation had remained for an hour, and for an hour it had added it up: at the end it was asking for more than five hundred parts of steam beyond the ordinary, of which only twenty could be given, and when the wind ceased it had to travel back the whole distance before the valve began to close. Alnus added a stop, which blocks the wheel when the valve is at the end of its run.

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

With a maximum steam of 140 the gale can be countered, and the difference between the two wheels disappears. The defect therefore concerns the extreme cases. A governor that has worked for years may reveal it only once, on the day when it is asked for more than it can give.

## The lesson of the helmsmen {#timonieri}

An expert helmsman straightens the helm in advance. It was observed by Nicolas Minorsky, a Russian engineer who had emigrated to the United States, and who in 1922 published the first theoretical analysis of the automatic steering of a ship. To correct a course is harder than to correct a speed, because a ship has a great inertia, and when her bow comes back towards the direction wanted it goes past it; the man at the helm looks at how far the bow is off course, and at the same time at the speed with which it returns. He also takes account of a drift that persists, and makes up for it with a slight permanent inclination.

```figura nome=tempi
Three ways of reading the same deviation. The dashed line is what follows, which no governor knows.
```

The governor that Minorsky proposed adds together three actions, proportional to the present deviation, to the sum of the past ones and to the rate at which the deviation is changing. With a few adjustments it is the one found today in most industrial plants. Alnus told the story to Ilex, who remarked that they had begun by studying a helmsman and ended by doing without him.

## A bacterium and a manager of copies {#altrove}

The bacterium *Escherichia coli* swims in a straight line, then performs a tumble that turns it at random, and starts swimming again. When the food increases the tumbles become rarer, and the bacterium goes on in the favourable direction. The signal that governs them is the activity of certain receptors: if the food grows and then stays high, the activity goes down and in a few minutes returns to its previous value. The return is exact. Without it the bacterium, once it had reached a rich place, would have used up its ability to notice that another is richer still.

In 2000 Tau-Mu Yi, John Doyle and their colleagues showed that an exact return, maintained although the quantities of the proteins vary a great deal from one cell to another, requires a second wheel. The bacterium has one. One enzyme adds small chemical groups to the receptors at a constant rate, another removes them only from the active receptors; the number of groups added grows as long as the activity is lower than the ordinary one, decreases when it is higher, and stays still when the two are equal.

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

Many services on the network are governed by the same scheme. A distributed program is run in several copies, and a manager decides their number so that each works, for example, at half its capacity. That of the Kubernetes system makes the calculation every fifteen seconds: it multiplies the present number of copies by the ratio between the load measured and the load desired, and rounds up. By starting from the present number it keeps the result of all the previous corrections, like the second wheel. It inherits its defect as well. A new copy takes some time to start, and in the meantime the load still appears excessive; the designers have remedied this with a tolerance of ten per cent, within which the manager does not act, and with a wait of five minutes before the copies are reduced.

## A lake without a keeper {#lago}

There are governors poorer still. A river enters a lake, and the water leaves it through a gap in the bank. After the rains the river swells, the level rises, and the water that passes through the gap is deeper and faster; during a drought the opposite happens. The level changes much less than the river does, and nobody has built anything. James Lovelock, whom the reader will meet shortly, gave it as an example of a constancy that requires neither purpose nor design.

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

With a broad flat gap a doubled river raises the level by 59%, and if the gap widens upwards it raises it by 32%. A river ten times as rich takes the lake to 4.6 times the ordinary level in the first case, and to 2.5 in the second. The lake has the first wheel. It lacks the second, and the deviation remains.

```calcolo titolo="The resistance of a lake"
By how much the river must grow for the level to rise by a tenth depends on the gap. If the outflow is proportional to the level a tenth is enough. If it is proportional to its square 21% is needed, because $1.1^2 = 1.21$. If it is proportional to the cube 33% is needed. With a steeper gap the same effect on the lake requires a much rainier season.

Let $h$ be the level and $Q$ the water that enters, in proportion to the ordinary values. The water leaves as $h^n$, and the equilibrium is at $h^* = Q^{1/n}$. A small change in the river is found again in the level divided by $n$,

$$\frac{\delta h}{h} = \frac{1}{n} \, \frac{\delta Q}{Q}$$

In the engine of Alnus the turns taken by the wind were found again in the speed divided by $1 + gK$. The exponent takes the place of the strength $K$: the steeper the response of the outflow, the less the level moves. The wind corresponds to the rain, the valve to the gap, the residual deviation to the level that stays a little higher.

The correspondence ceases for large changes. A river that is doubled, with $n = 1.5$, would raise the level by 67% according to the formula, and in fact raises it by 59%. The outflow becomes steeper as the water rises, and the lake withstands floods better than ordinary rains.
```

An island can do the same with its inhabitants. In the 1960s Robert MacArthur and Edward Wilson saw in the number of its species the level of a lake, which new species enter from the sea and which those that disappear leave. Chapter 13 will follow the consequences.

From cases like these ecology has drawn a distinction that will serve until the last chapter. A frost can *determine* how many animals live in a place. Their number is *regulated* only by what acts with more force when they are many and with less when they are few. Whoever shows that living things influence the air has shown the first thing, and for the second needs another proof.

Living things too can hunt, in the sense of the engineers. A population that feels its own crowding with some years of delay swings like the engine of Themis when its second wheel is too quick, and the condition that separates harmless oscillations from those that grow has the same form. Chapter 11 obtains it for the flies of a cage and for the goats of an islet.

## Three governors {#paragone}

| Aspect | The speed of Themis | The manager of the copies | The bacterium |
| --- | --- | --- | --- |
| Quantity measured | The height of the balls | The mean load of the copies | The activity of the receptors |
| Quantity corrected | The opening of the valve | The number of copies | The groups added to the receptors |
| Place of the sum of the deviations | In the position of the second wheel | In the present number of copies | In the number of the groups |
| Origin of the oscillations | The delay of the steam and of the engine | The time a copy takes to start | The delay between activity and modification of the receptors |
| Origin of the value maintained | The builder of the engine | Whoever administers the service | Nobody, the value is the ratio between two speeds |

The last row contains the most important difference. The balls have a weight that somebody has chosen so that the equilibrium should fall at sixteen turns. The manager receives a number written in a file. The bacterium possesses an equilibrium value and no trace of a choice: natural selection may have favoured the cells in which that ratio was suitable, and the ratio has been preserved together with the genes of the two proteins.

A caution follows for the biosphere. A quantity that returns to its value after a disturbance reveals a loop of negative sign. On purpose it is silent, and it is silent also on the origin of the value, which may have been chosen, selected or determined by the mere composition of the system. Whoever found in the history of the Earth a temperature that comes back would have found a feedback, and would still have to establish of what origin.

## From the island to the Earth {#terra}

In 1972 the chemist James Lovelock maintained that the Earth and its inhabitants form a single system, able to keep conditions suited to life, and gave it the name of Gaia, the Greek goddess of the Earth. The hypothesis has been defended and rejected with equal energy. To judge it one must know what a regulator can do, and this is the purpose of the first thirteen chapters. Every chapter of Ars Cybernetica therefore carries to the planet the result that it has just obtained.

```figura nome=isola_1
The first loop of the island, the engine, and what answers to it on the Earth.
```

A regulator like that of Watt the Earth certainly possesses, and life has no part in it. A warmer body emits more heat. For every degree of warming the planet sends back to space about 3.3 more watts for each square metre, and this is the strength $K$ of its regulator; a doubling of carbon dioxide retains about four watts for each square metre, which take the place of the wind. The deviation that remains would be $4/3.3 \approx 1.2$ degrees. Other loops, which the fourth part will deal with, bring it to about three.

The Earth thus has a first wheel. Whether it has a second one too, which sums the deviations over time and cancels them, is a question on the scale of a billion years. The stones of chapter 16 will answer it.

## The pipes of the first greenhouse {#tubi}

Ilex was satisfied. The speed maintained itself because somebody, in a workshop on the mainland, had calculated the weight of two balls, the speed of a wheel and the position of a stop. He wrote in the logbook that the engine was governed by a design, and that the designer had never set foot on the island.

Alnus did not share his peace of mind. The first greenhouse, called Hedera after the ivy that covered its panes, had four tanks connected by pipes, and each poured water into the others according to its own level. The connections had been refitted hurriedly, on the night before Ilex landed, by a workman who possessed no plan, and some were probably reversed. In a reversed loop every deviation is added to the one before. A tank should have overflowed within a few hours.

Five days had passed, and no tank had overflowed. Under each of them Alnus had found a box with twenty-five contacts and a pointer that now and then jumped by itself. Ilex wished to know how an apparatus could correct a fault of which nobody, not even the man who had built it, knew the nature.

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
The mill takes away six revolutions, and only half of one may be missing. The other five and a half must be given back by the governor, which has half a revolution of deviation with which to do it. It gives back eleven times as much: the gain must be at least 11. The formula says the same, since $6 / (1 + G) \leq 1/2$ requires $1 + G \geq 12$.

With $G = 22$ the deviation is $6 / 23 \approx 0.26$ revolutions, and the engine turns at about 29.74. The gain has been doubled and the deviation has been almost halved. Almost, because in the denominator $G$ has increased and the unit that stands beside it has not.

A mill that takes away twelve revolutions doubles the deviation. With $G = 11$ it rises to one revolution, twice what had been allowed. A governor of this type reduces every disturbance in the same proportion, and lets more of it through when it is greater. Whoever chooses it must know the greatest disturbance that the engine will meet.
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
With $T = 8$, $\tau = 4$ and $g K = 4$ one has $12 \cdot 5 > 6.4 \, q$, and hence $q < 9.4$ approximately.

The readier valve changes both members together. With $\tau = 2$ the one on the right is halved, from $6.4 \, q$ to $3.2 \, q$, and the sum of the delays on the left falls from 12 to 10. The condition is $10 \cdot 5 > 3.2 \, q$, and the limit rises to 15.6. The first wheel of double strength acts only on the left, where the factor 5 becomes 9. One has $12 \cdot 9 > 6.4 \, q$, and the limit is 16.9.

The second modification allows a slightly greater speed. The comparison however measures only the limit, and an engine is also judged by the way in which it approaches it. Reducing the delay of the valve makes the oscillations shorter, and is worth while when both modifications are possible.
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
- R. H. MacArthur, E. O. Wilson, *The Theory of Island Biogeography*, Princeton University Press, Princeton 1967.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, chapters 9, 10 and 17. Determining and regulating, on pp. 212-213.
