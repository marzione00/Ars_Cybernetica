---
sottotitolo: Chronicles of Themis · Bryum
apertura: In Bryum, the third greenhouse, not a flower grew, and the temperature returned to its own value there like the water of a tank to its level. It took days. The mechanic Alnus had never seen so slow a device, nor one that nobody had an interest in building.
copertina: pietre
---

## An engineer’s account {#ebelmen}

In 1845 a French mining engineer, Jacques-Joseph Ebelmen, wished to know what happened to a rock left in the rain. He took some basalts, which are ancient lavas, and compared the composition of the sound core with that of the altered crust. In the crust a part of the calcium, of the magnesium and of the silica was missing. The rain had carried it away. Pure water does not dissolve a lava, and Ebelmen understood that what acted was the carbon dioxide contained in the water. He also understood what followed from this: the calcium that has reached the sea becomes limestone, the limestone retains the carbon dioxide that extracted it, and every rock that dissolves removes a little of that gas from the air.

The air contains so little of it that the rocks should have exhausted it long ago. Ebelmen looked for what restored it, and pointed to the volcanoes. If the two quantities were not equal, he added, the composition of the air must have changed in the course of the ages. The article appeared in the annals of the mines and was forgotten for more than a century. It was unknown to almost all the people who later rediscovered, one piece at a time, the same conclusions.

There remained a question that he did not ask. Why should the two quantities ever be equal?

## The carbon cycle {#giro}

The stove poured carbon dioxide into the enclosed air. The dark stones that had come down from Typhon were basalt, like that of Ebelmen, finely crushed, and the water that dripped from the panes kept them wet. The white crust was limestone. The third greenhouse of Themis contained what was needed to study the question.

```figura nome=giro
The journey of the carbon on the Earth. A complete cycle lasts hundreds of millions of years.
```

On the Earth the cycle comprises the volcanoes, the air, the rocks, the rivers and the bottom of the sea. It is linked with another circulation, much more rapid, in which the plants take carbon dioxide from the air and restore it when they die and decompose. It is enormous, and almost balanced. Every year there pass between the air and living beings quantities of carbon about a thousand times greater than those of the volcanoes. For a history of millions of years, however, only what enters and leaves the circuit counts, and what enters passes through the volcanoes, what leaves through the rocks.

The quantity of carbon contained in the air and in the sea is equal to about four hundred thousand years of emissions of the volcanoes. Chapter 14 had drawn from this a reason for disquiet. A reservoir that is renewed in so short a time can be exhausted in as much.

## A valve that nobody sets {#valvola}

When it is warmer rocks dissolve faster, as happens in almost all chemical reactions. An air richer in carbon dioxide retains more heat. From these two facts, in 1981, James Walker, Paul Hays and James Kasting drew the answer to the question that Ebelmen had not asked. If the gas accumulates the Earth grows warmer, the rocks consume more of it and the accumulation stops; if it is scarce the Earth grows cooler, the consumption slows down and the volcanoes replenish it. The three authors proposed that the temperature is where it is because at that temperature the rocks consume exactly what the volcanoes pour in.

```figura nome=incontro
The consumption of the rocks and the emissions of the volcanoes. The meeting point is a stable equilibrium.
```

```banco nome=rocce titolo="The thermostat of the rocks" vista=time
// The carbon dioxide between the volcanoes that pour it in and the rocks that consume it.

// The activity of the volcanoes; one is the present one.
param "activity of the volcanoes" V = 1 in 0.25..4;
// By how many degrees the Sun warms more or less, without counting the answer of the Earth.
param "effect of the Sun, in degrees" F = 0 in -20..20;
// The carbon dioxide at the beginning, compared with that before industry.
param "carbon dioxide at the beginning" c = 2 in 0.25..8;
// The carbon dioxide.
state P = c;
// Every doubling warms the Earth by three degrees.
let T = 15 + F + 3 * log(P) / log(2);
// The rocks consume more when it is warm, and a little more when the gas abounds.
let W = P ^ 0.3 * exp((T - 15) / 13.7);
// The reservoir is renewed in four hundred thousand years.
P' = (V - W) / 0.4;
// Five million years.
run 5;
// The temperature at the end, in degrees.
show "temperature" T;
// The carbon dioxide at the end.
show "carbon dioxide" P;
```

Leave the first two sliders where they are and change the third. Whatever the initial quantity, after five million years the temperature is fifteen degrees. If the activity of the volcanoes is doubled one obtains almost twenty degrees. A Sun that warmed by ten degrees more leaves five of them. The thermostat reduces the disturbances and does not cancel them.

The reader has already met a residual deviation of this type, in the flyball governor of chapter 1. There a second element, a wheel that summed the deviations over time, eliminated it entirely. The Earth too possesses an element that sums, and it is the reservoir of carbon, which accumulates the difference between what enters and what leaves. The reason why a deviation remains is found in the fact that the rocks respond to two things together.

```calcolo titolo="The deviation that the thermostat leaves"
Let the Sun give ten degrees more. The rocks dissolve twice as fast, and the gas decreases. Suppose that it decreases until the temperature has returned to fifteen degrees. A tenth of it would be left in the air, and a water so little acid would dissolve half the rock of before. The volcanoes would pour in more than is withdrawn, and the gas would rise again. Fifteen degrees are therefore not an equilibrium.

The equilibrium is found at 19.9 degrees, with 31% of the gas. The heat multiplies the work of the rocks by 1.43, the scarcity of the gas multiplies it by 0.70, and the product of the two is one.

For the general case let $p = \ln P$ be the logarithm of the carbon dioxide compared with the reference value. The temperature is $T = 15 + F + 4.33 \, p$, since three degrees for every doubling are $3/\ln 2 = 4.33$ degrees for every unit of $p$. At equilibrium the rocks consume what the volcanoes pour in. Taking the logarithm, the two factors of the example become two addends,

$$0.3 \, p + \frac{T - 15}{13.7} = \ln V$$

One eliminates $p$ and obtains

$$T = 15 + 0.487 \, F + 7.03 \, \ln V$$

Of every degree added by the Sun a little less than half remains. If $V$ is doubled the temperature increases by $7.03 \ln 2 = 4.9$ degrees.
```

```avanzato titolo="A wheel that leaks"
Think of a wheel that at every turn advances by as much as the deviation is great, and whose position commands the correction. It stops only when the deviation is nil, wherever it may be. Suppose now that the wheel, by itself, loses at every turn a tenth of its own position. To hold it at fifty one must give it back five at every turn, and only a deviation of five can give them back. The wheel that leaks requires a permanent deviation, and the farther it must stay from zero, the more it requires.

In the thermostat of the rocks the quantity of gas corresponds to the position of the wheel. If the rocks depended on the temperature alone, the term $0.3 \, p$ would be absent and the equilibrium would give $T = 15 + 13.7 \ln V$, whatever $F$ might be. A change of the Sun would be cancelled exactly. It is the wheel that does not leak. The reservoir ceases to change only when the temperature has returned to the value that balances the volcanoes.

The direct dependence on the carbon dioxide is the leak. When the Sun is stronger the equilibrium is reached with less gas in the air, and a less acid water dissolves less rock even at the same temperature. The gas tends to return towards the reference value on its own account, as the wheel does towards zero. With an exponent $n$ in the place of 0.3 the residual deviation is the fraction

$$\frac{n}{n + 4.33/13.7} = \frac{n}{n + 0.316}$$

which is nil for $n = 0$ and is 0.487 for $n = 0.3$. With $n = 1$ three quarters of the disturbance would remain.
```

## A fainter Sun {#sole}

Four billion years ago the Earth received a quarter less light, because a star like the Sun becomes brighter as it ages. With the air of today much of the sea would have been frozen. The sediments of that age were laid down by liquid water, and the puzzle is known as the paradox of the faint young Sun.

```figura nome=sole
The temperature calculated for the last four billion years. The calculation takes account only of the light, of the carbon dioxide and of the rocks.
```

The thermostat of the rocks offers a solution. On a cold Earth the consumption slows down, the volcanoes go on with their work and the gas accumulates until the temperature rises again. As the Sun grows the gas decreases. It was one of the phenomena that Lovelock brought in support of Gaia, and in the calculation life does not appear. Other causes have certainly contributed. A gas like methane, produced by the first microbes, may have warmed the young Earth more than carbon dioxide did, and the question is open.

## The patience of the rocks {#pazienza}

The steward Ilex asked Alnus how much time was needed. In the greenhouse the stones had been reduced to minute fragments and the correction took days. The mountains of the Earth offer the rain a much smaller surface in proportion to the air.

```figura nome=lentezza
The temperature after a sudden doubling of the carbon dioxide, when nothing disturbs it any longer.
```

A thermostat of this slowness can do nothing against what happens in a century. Humanity today pours into the air about a hundred times more carbon dioxide than the volcanoes do, and the rocks will take hundreds of thousands of years to eliminate its last traces. The fact that the Earth regulates itself, in that sense, offers those who live on it the same consolation that a ship close to the rocks derives from the tides.

```figura nome=rapidita
The loops of the climate according to the time in which they act. Every mark on the axis is worth a hundred times the one before.
```

The quickest loops, and it is an unhappy circumstance, are for the most part those that aggravate the variations. Between them and the thermostat there is a long interval in which a disturbance can grow before anything stops it. Chapter 1 had established that a delay can transform a correction into an oscillation. Here the delay has another effect, and leaves the door open to changes that are completed before the correction begins.

## The benefit of the mosses {#muschi}

The doctor Silene lifted a moss with a pair of tongs, on the other side of the pane, and showed that the rock beneath it was more worn. Roots, fungi and lichens dissolve the stone with their own acids and keep it moist, to obtain potassium, phosphorus and iron from it. The climate has no part in the matter, and the moss that wears away the rock to feed itself cools the air of all in the same measure, which is negligible.

In 1989 David Schwartzman and Tyler Volk calculated how much the whole of them counted. If today the rocks were worn away ten times faster than on an Earth without life, the latter would be fifteen degrees warmer. With a factor of a hundred the difference would rise to thirty, with a thousand to forty-five. The exact factor is debated, and the estimates range from a few units to several hundred. The formula of the thermostat leads to similar values. With a factor of ten one obtains sixteen degrees, with a hundred thirty-two.

```figura nome=spostamento
The temperature of the Earth according to the effect of the Sun, for three intensities of the action of the living on the rocks.
```

```banco nome=muschi titolo="An Earth with fewer roots" vista=time
// The thermostat of the rocks when the living consume them more or less than today.

// The action of the living on the rocks; one is the present one.
param "action of the living" B = 0.1 in 0.05..3;
// The effect of the Sun, in degrees.
param "effect of the Sun, in degrees" F = 0 in -10..10;
// The carbon dioxide.
state P = 1;
// The temperature.
let T = 15 + F + 3 * log(P) / log(2);
// The rocks, with the help of roots, fungi and lichens.
let W = B * P ^ 0.3 * exp((T - 15) / 13.7);
// The activity of the volcanoes is that of today.
P' = (1 - W) / 0.4;
// A long time, because with little life the reservoir must grow a great deal.
run 200;
// The temperature at the end.
show "temperature" T;
// The carbon dioxide at the end.
show "carbon dioxide" P;
// How much life has cooled the Earth compared with one that has a tenth of its action.
show "difference from a life ten times weaker" 7.03 * log(10 * B);
```

In the formula the action of the living appears beside that of the volcanoes, inside the logarithm. It shifts the temperature and leaves the coefficient of the effect of the Sun untouched. The straight lines of the figure are parallel. Life has changed the *value* that the thermostat maintains, and has not changed the *precision* with which it maintains it. Whoever compared a living Earth with an extinguished one would find the first much cooler, and would find it equally sensitive to disturbances. Of the two meanings that the word regulation tends to confuse, only one is present.

About three hundred and eighty million years ago the first forests appeared, and their roots attacked the ground in depth. The carbon dioxide decreased, and in all probability this contributed to a long glacial age. The cooling was useful to some and harmful to others. The trees had gained potassium.

## The harm of excessive heat {#gobba}

The mosses are indifferent to the climate as to their purpose. Their vigour, on the contrary, depends on the temperature, and this introduces life into the loop in a different way.

```figura nome=gobba
The consumption of the rocks when the plants add their own action to it, which is greatest at about twenty-two degrees and ceases at forty.
```

```banco nome=piante titolo="A thermostat with two positions" vista=phase
// The thermostat when the action of the plants depends on the temperature.

// The activity of the volcanoes.
param "activity of the volcanoes" V = 6 in 0.5..8;
// The temperature at the beginning, in degrees.
param "temperature at the beginning" a = 38 in 0..60;
// The temperature, which here sums up the carbon dioxide as well.
state T = a;
// The carbon dioxide that corresponds to that temperature.
let P = 2 ^ ((T - 15) / 3);
// The plants work best at twenty-two degrees, and cease at four and at forty.
let H = (1 + 9 * max(0, 1 - ((T - 22) / 18) ^ 2)) / 8.64;
// The rocks, with the help of the plants.
let W = H * P ^ 0.3 * exp((T - 15) / 13.7);
// The temperature rises when the volcanoes pour in more than the rocks consume.
T' = V - W;
// The time needed to reach the equilibrium.
run 40;
// The temperature at the end.
show "temperature" T;
```

On the cold side the plants strengthen the thermostat. A warming favours them, they consume more rock and the correction is more energetic than the one that the rocks would carry out by themselves. On the warm side the effect is reversed, and a warming that harms them weakens the correction until it turns it into its contrary. With very active volcanoes the Earth may find itself in two states. In one it is green, at twenty-seven degrees. In the other it is almost bare, at forty-three. The figure of the bench marks with an empty circle the point that separates them.

It is the third time that two stable states and a threshold between them are met, after the island overrun by the card and the garden of the daisies. The next chapter will look for them in the climate of the Earth, where one of the two has already been visited.

## The clouds of the plankton {#nuvole}

The thermostat of the rocks has on its side a sure physics and an exasperating slowness. In 1987 Lovelock proposed with Robert Charlson, Meinrat Andreae and Stephen Warren a loop that would have been quick, and in which life would have had the principal part. The initials of the four surnames compose an English word. The hypothesis is known by that name, CLAW.

```figura nome=nuvole
The loop proposed in 1987. The signs say whether an increase in the first quantity raises or lowers the second.
```

Some algae of the plankton produce a substance containing sulphur that protects them from frost and from salt. When they die it gives rise to a gas, dimethyl sulphide, to which a part of the smell of the sea is due. In the air it forms minute grains, and around the grains the vapour condenses. With more grains the drops are more numerous and smaller, and the cloud is whiter. If the plankton prospered in the heat, a warmer sea would be covered with brighter clouds and would be cooled by them.

The hypothesis had a rare merit: all the links of the loop could be measured, one by one. More than twenty years of measurements have confirmed that the gas exists, that it is produced by the plankton and that it forms grains. They have also shown that in most seas the grains come above all from the salt spray and from other sources, and that the response of the plankton to heat often has the sign opposite to the one supposed. In 2011 Patricia Quinn and Timothy Bates concluded, in the same journal that had published it, that it was time to retire it.

A rule can be derived from this. The sign of a loop is the product of the signs of its links, and its strength the product of their strengths. A single weak link makes the whole loop weak, and a single wrong sign reverses it. A story that goes through five plausible passages can lead to a result that is not plausible.

## Nitrogen, or private benefit {#azoto}

Plankton needs nitrogen and phosphorus, roughly sixteen atoms of the first for each of the second. In 1934 Alfred Redfield observed that the deep waters of all the oceans contain them in almost that proportion. It is a cycle in which life certainly regulates, and nobody disputes it. The phosphorus comes from the rocks. The usable nitrogen is continually destroyed by microbes that make a gas of it, and to maintain the proportion somebody must replenish it in the right measure.

```figura nome=azoto
The nitrogen of the sea when its destruction increases, with the microbes able to take it from the air and without them.
```

```banco nome=mare titolo="Two species of plankton" vista=time
// Microbes that take nitrogen from the air, ordinary plankton and dissolved nitrogen.

// What part of the nitrogen is destroyed in every unit of time.
param "destruction of the nitrogen" d = 0.1 in 0.02..0.5;
// How much it costs to take nitrogen from the air, in proportion to growth.
param "cost of taking it from the air" c = 0.2 in 0..0.6;
// The microbes that take it from the air.
state x = 0.1;
// The ordinary plankton, which must find it in the water.
state y = 0.3;
// The atoms of nitrogen for every atom of phosphorus.
state R = 15;
// The light and the phosphorus still available.
let f = 1 - x - y;
// The microbes grow in any case, a little less than the others.
x' = x * (f * (1 - c) - 0.2) + 0.0005 * f;
// The ordinary plankton slows down when the nitrogen is less than sixteen atoms for one of phosphorus.
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
// The nitrogen is replenished by the microbes that die, and is destroyed by others.
R' = 10 * x - d * R;
// A long time.
run 400;
// The proportion at the end.
show "atoms of nitrogen for each atom of phosphorus" R;
// The share of the microbes that take nitrogen from the air.
show "microbes that take nitrogen from the air" x;
```

To take nitrogen from the air costs much energy, and those who do so grow more slowly than the others. If dissolved nitrogen abounds these microbes lose the race; if it is scarce the ordinary plankton slows down, they prevail, and in dying they leave in the water what they have gathered. Multiply the destruction by ten. The proportion changes by a few tenths, and the microbes become ten times more numerous.

It is the mechanism of the daisies. Two species live together only when they grow equally fast, and this fixes the proportion, at a little less than sixteen. The part that is missing is the cost. Chapter 15 had shown that a loop of this type requires a condition, that the common benefit be a by-product of the private benefit. Here the condition is satisfied. Whoever takes nitrogen from the air keeps it for himself as long as he lives, and competition rewards him precisely when the others are short of it.

Phosphorus and iron do not offer the same possibility, because in the air there is no reserve from which to take them. Hawaii gives a proof of it arranged by age. In the forests grown on lavas three hundred years old nitrogen is lacking, which the microbes have not yet gathered. In those of four million years phosphorus is lacking, which the rains have carried away or which has been locked into insoluble minerals. It will return there when the bottom of the sea is raised. In a part of the oceans iron is lacking. In 1993 an expedition dissolved 445 kilograms of it in 64 square kilometres of the Pacific, and in a few days the plankton began to grow four times as fast. A well arranged competition regulates what somebody knows how to produce, and can do nothing against what does not arrive.

## The salinity of the sea {#sale}

In 1715 the astronomer Edmond Halley proposed to measure the age of the world with salt. The rivers carry a little of it to the sea every year, the water evaporates and the salt remains. In 1899 the geologist John Joly carried out the calculation, and found about ninety million years. The Earth is fifty times older. Joly had carefully measured a different quantity, the residence time. The salt must have a way out.

```figura nome=sale
The salt of the sea with three hypotheses about the way out. The dashed line is the limit that almost no living thing crosses.
```

Lovelock made of it a question for Gaia. In water that contains more than six per cent of salt cells fall apart, and only a few microbes have found a remedy. The sea contains 3.4 per cent, and life has stayed in it for billions of years. He suggested that life itself saw to it, by building with the coral reefs the lagoons in which the salt is deposited. He presented this as a conjecture, and so far it has not been confirmed.

The main way out is known. An arm of the sea remains isolated in a dry climate, the water evaporates, and the salt stays on the bottom in layers that may exceed a kilometre. It happened to the Mediterranean between 5.97 and 5.33 million years ago, and all the oceans lost between seven and ten per cent of theirs. The gulfs are closed by the continents, which move for reasons of their own.

```banco nome=sale titolo="A way out that seldom opens" vista=time
// The salt of the sea, one is that of today, with gulfs that dry up at regular intervals.

// Every how many million years a gulf closes.
param "million years between two gulfs" g = 20 in 8..80;
// One if the gulfs close, zero if they never do.
param "gulfs" b = 1 in 0..1;
// The salt.
state S = 1;
// Each gulf stays closed for a seventh of the interval.
let G = sin(2 * pi * t / g) > 0.9;
// The rivers renew the salt in eighty million years, the gulfs take away a fraction of it.
S' = 1 / 80 - 0.087 * b * G * S;
// Six hundred million years.
run 600;
// The salt at the end.
show "salt" S;
```

```calcolo titolo="The size of the oscillations"
Let a gulf close every twenty million years, and let it take each time from the sea a quarter of the salt that it contains. In the same time the rivers bring back a quarter of the level of today. If the gulfs were punctual the level would rise each time to one and go down again to 0.75, without other variations. The gulfs are not punctual. One interval in twenty lasts more than sixty million years, and in that time the level rises from 0.75 to 1.5. Three closures near to one another reduce it from one to 0.42. The size of the oscillations is the work of chance, because all the rest is regular.

Let the rivers bring in a time $T$ all the salt contained in the sea, and let the gulfs close at random, on average every $g$. If the mean level is to stay equal to one each must take away the fraction $f = g/T$. The mean square $m$ of the salt follows

$$m' = \frac{2}{T} - \frac{1}{g} \left[ 1 - (1 - f)^2 \right] m$$

and stops at $m = 1/(1 - f/2)$. The typical deviation around the mean is the root of $m - 1$, that is

$$\sigma = \sqrt{\frac{g}{2T - g}}$$

With $T = 80$ and a gulf every twenty million years it comes to 0.38. The limit of six per cent lies 0.76 above the level of today, twice as much. Gulfs more frequent and smaller would give the same mean and lesser oscillations.
```

Salt could have been the ideal case for Gaia, a vital quantity held within narrow margins. The examination shows a lake with a gap that seldom opens. If the gulfs are frequent the level swings little, and nobody is needed to watch over it. The reconstructions indicate that it has changed: at the beginning of the age of animals the sea was saltier than today, perhaps close to five per cent. The limit was not reached, and the distance that remained was not chosen by anybody.

## Three loops {#paragone}

| Aspect | The rocks and the volcanoes | The clouds of the plankton | The nitrogen of the sea |
| --- | --- | --- | --- |
| Quantity regulated | The temperature, through carbon dioxide | The temperature, through the clouds | Nitrogen in relation to phosphorus |
| Element that closes the loop | The chemistry of the rock, which life accelerates | The algae | Microbes in competition |
| Beneficiary of the action | Nobody | Nobody, the clouds form elsewhere | Whoever acts |
| Time required | Hundreds of thousands of years | Days or weeks | Thousands of years |
| Outcome of the measurements | The mechanism exists, its strength is debated | Two links have not held | Accepted, with imperfect exactness |

The third row answers the question with which the preceding chapter closed. A loop that nobody gains by closing can exist. The thermostat of the rocks proves it, and needs no advantage because it needs no living being. If the loop passes through the behaviour of organisms, the one that stands the test is the one in which each acts for himself.

The Earth is regulated in part, and in different ways. Some proportions of the sea are governed by life. The temperature is restrained, over extremely long times, by a chemical reaction that life has made faster without making it more precise. Over the times in which the history of living beings unfolds, which are much shorter, no recognised thermostat protects the climate. Whoever used a single word for the three cases would say something true of one, something doubtful of another and something false of the third.

## From the island to the Earth {#terra}

Bryum is an Earth in miniature, and differs from the original above all in its clock. The stove takes the place of the volcanoes, the stones that of the continents, the white crust that of the limestone that gathers in the seas. The stones of the greenhouse have been crushed, and offer the water an enormous surface compared with the air that they have to clean. What on the Earth requires hundreds of thousands of years is accomplished there in a few days.

```figura nome=isola_16
The sixteenth loop of the island, Bryum, and what answers to it on the Earth.
```

On one point those who defend Gaia and those who criticise it can agree, and the miniature makes it visible. The loop of the rocks would work in a greenhouse without mosses, and with the mosses it works at a lower temperature. Life has entered it like a workman who speeds up a machine already in motion. In the loop of nitrogen, on the other hand, it occupies every place, and if it were removed nothing would be left to regulate.

## The ice on the panes {#ghiaccio}

On the twenty-eighth day the wind went round. The ash of Typhon, which until then had been pushed out to sea, covered the sky, and the sun became a pale disc. In the third greenhouse the temperature began to fall. Alnus calculated that the stones would slow down and that the stove, in a week, would bring the warmth back to its value. The forecast was correct.

On the thirtieth day frost appeared on the panes. It was a white strip, along the lower edge, and the little light that reached it was sent back towards the sea. The next day the strip was wider. The greenhouse was cooling because it was white, and was becoming whiter because it was cooling. Alnus did his calculation again and realised that he had forgotten something. The stove needed a week, and the ice needed half of one.

## Exercises {#esercizi}

### Exercise: Less active volcanoes {#vulcani_stanchi}

The activity of the volcanoes is reduced to a half. Calculate the temperature at which the thermostat of the rocks settles. Then calculate the temperature if, with the volcanoes of today, the Sun warmed the Earth by ten degrees more. Finally determine what activity of the volcanoes would exactly compensate that increase.

```suggerimento
Use $T = 15 + 0.487 \, F + 7.03 \, \ln V$, with $\ln 0.5 = -0.693$.
```

```suggerimento
The compensation requires $0.487 \cdot 10 + 7.03 \, \ln V = 0$.
```

```risposta
With $V = 0.5$ one obtains $T = 15 - 7.03 \cdot 0.693 = 10.1$ degrees. With $F = 10$ the temperature is 19.9 degrees. The two shifts are equal and contrary, 4.9 degrees less and 4.9 more.

The compensation requires $\ln V = -4.87/7.03 = -0.693$, that is $V = 0.5$. Ten degrees supplied by the Sun are equivalent to a doubling of the volcanoes, and a halving cancels them. The coincidence depends on the values chosen for the three constants.

The general result is that the thermostat does not distinguish the origin of a disturbance. Whoever read only the thermometer would find fifteen degrees, and would conclude that nothing has happened. Two opposite disturbances can compensate each other without anything having brought them to agree.
```

### Exercise: The price of nitrogen {#prezzo}

The microbes that take nitrogen from the air grow by a fraction $c$ more slowly than well-fed ordinary plankton. Find the proportion between nitrogen and phosphorus at which the two species live together, as a function of $c$, and calculate it for $c = 0$, $0.2$ and $0.4$. Explain why the proportion does not depend on how much nitrogen is destroyed, and what does depend on the destruction. Indicate when the regulation ceases to work.

```suggerimento
The two species live together when they grow equally fast, that is when $1 - c = R/16$.
```

```suggerimento
To maintain $R$ the supply must balance the destruction, and the supply is proportional to the number of the microbes.
```

```risposta
Imagine that nitrogen is scarce. The ordinary plankton slows down, and the microbes, which take it from the air, grow more than it does. When they die they leave nitrogen in the water, and the ordinary plankton quickens. The exchange comes to a stop when the two species grow equally fast, that is when $1 - c = R/16$. One obtains $R = 16 (1 - c)$, that is 16, 12.8 and 9.6. The more it costs to take nitrogen from the air, the scarcer it must be for doing so to be worth while.

The proportion is fixed by competition, and the destruction does not appear in it. A doubled destruction requires a doubled supply, and therefore twice as many microbes. The quantity of nitrogen is regulated and the composition of the plankton is what is sacrificed to regulate it, like the colour of the ground in the greenhouse of the daisies.

The regulation ceases when the necessary supply would require more microbes than the sea can harbour. At that point the ordinary plankton disappears and the proportion begins to decrease.
```

### Exercise: More active volcanoes {#vulcani_attivi}

Change the program so that the volcanoes pour in twice what they pour in today. The rest must remain unchanged.

```inizio
// The thermostat of the rocks with the volcanoes of today.

// The carbon dioxide.
state P = 1;
// The temperature.
let T = 15 + 3 * log(P) / log(2);
// The consumption of the rocks.
let W = P ^ 0.3 * exp((T - 15) / 13.7);
// This line must be corrected: the first number in brackets is the activity of the volcanoes.
P' = (1 - W) / 0.4;
// Five million years.
run 5;
// The temperature at the end.
show "temperature" T;
```

```soluzione confronta=andamento
// The thermostat of the rocks with volcanoes twice as active.

// The carbon dioxide.
state P = 1;
// The temperature.
let T = 15 + 3 * log(P) / log(2);
// The consumption of the rocks.
let W = P ^ 0.3 * exp((T - 15) / 13.7);
// The activity of the volcanoes has been doubled.
P' = (2 - W) / 0.4;
// Five million years.
run 5;
// The temperature at the end.
show "temperature" T;
```

```suggerimento
The temperature must approach 19.9 degrees.
```

```sbagliata
state P = 1;
let T = 15 + 3 * log(P) / log(2);
let W = P ^ 0.3 * exp((T - 15) / 13.7);
P' = (1.5 - W) / 0.4;
run 5;
show "temperature" T;
```

### Exercise: A sea without supplies {#mare_povero}

In the program the microbes able to take nitrogen from the air do not grow, and the sea is impoverished. Restore to them a growth equal to eight tenths of that of well-fed plankton. The rest must remain unchanged.

```inizio
// A sea in which nobody replenishes the nitrogen that is destroyed.

// The microbes that would take it from the air.
state x = 0.1;
// The ordinary plankton.
state y = 0.3;
// The atoms of nitrogen for every atom of phosphorus.
state R = 15;
// The light and the phosphorus still available.
let f = 1 - x - y;
// This line must be corrected: the number that multiplies f is the growth of the microbes.
x' = x * (f * 0 - 0.2);
// The ordinary plankton.
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
// The nitrogen is replenished by the microbes, and is destroyed by others.
R' = 10 * x - 0.1 * R;
// A sufficient time.
run 120;
// The proportion at the end.
show "atoms of nitrogen for each atom of phosphorus" R;
```

```soluzione confronta=andamento
// A sea in which competition replenishes the nitrogen that is destroyed.

// The microbes that take it from the air.
state x = 0.1;
// The ordinary plankton.
state y = 0.3;
// The atoms of nitrogen for every atom of phosphorus.
state R = 15;
// The light and the phosphorus still available.
let f = 1 - x - y;
// The microbes grow at eight tenths of the well-fed plankton.
x' = x * (f * 0.8 - 0.2);
// The ordinary plankton.
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
// The nitrogen is replenished by the microbes, and is destroyed by others.
R' = 10 * x - 0.1 * R;
// A sufficient time.
run 120;
// The proportion at the end.
show "atoms of nitrogen for each atom of phosphorus" R;
```

```suggerimento
The proportion must tend to eight tenths of sixteen.
```

```sbagliata
state x = 0.1;
state y = 0.3;
state R = 15;
let f = 1 - x - y;
x' = x * (f * 0.4 - 0.2);
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
R' = 10 * x - 0.1 * R;
run 120;
show "atoms of nitrogen for each atom of phosphorus" R;
```

## Further reading {#letture}

- J.-J. Ebelmen, *Sur les produits de la décomposition des espèces minérales de la famille des silicates*, “Annales des Mines” 7 (1845), pp. 3-66.
- J. C. G. Walker, P. B. Hays, J. F. Kasting, *A Negative Feedback Mechanism for the Long-Term Stabilization of Earth’s Surface Temperature*, “Journal of Geophysical Research” 86 (1981), pp. 9776-9782.
- D. W. Schwartzman, T. Volk, *Biotic Enhancement of Weathering and the Habitability of Earth*, “Nature” 340 (1989), pp. 457-460.
- R. J. Charlson, J. E. Lovelock, M. O. Andreae, S. G. Warren, *Oceanic Phytoplankton, Atmospheric Sulphur, Cloud Albedo and Climate*, “Nature” 326 (1987), pp. 655-661.
- P. K. Quinn, T. S. Bates, *The Case Against Climate Regulation via Oceanic Phytoplankton Sulphur Emissions*, “Nature” 480 (2011), pp. 51-56.
- T. Tyrrell, *On Gaia*, Princeton University Press, Princeton 2013, chapter 6 for nitrogen, chapter 7 for the forests, chapter 9 for the rocks.
- F. Jabr, *Becoming Earth. How Our Planet Came to Life*, Random House, New York 2024, chapters 4 and 8.
- W. W. Hay and others, *Evaporites and the Salinity of the Ocean during the Phanerozoic*, “Palaeogeography, Palaeoclimatology, Palaeoecology” 240 (2006), pp. 3-46; J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, new edition 2000, chapter 6.
- J. H. Martin and others, *Testing the Iron Hypothesis in Ecosystems of the Equatorial Pacific Ocean*, “Nature” 371 (1994), pp. 123-129.
- P. M. Vitousek, H. Farrington, *Nutrient Limitation and Soil Development. Experimental Test of a Biogeochemical Theory*, “Biogeochemistry” 37 (1997), pp. 63-75; M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, pp. 422-423 and 466.
