---
sottotitolo: Chronicles of Themis · Bellis
apertura: The sun was ever stronger and Bellis, the second greenhouse, was ever cooler. The steward Ilex asked the mechanic Alnus whether the flowers knew it. Alnus replied that the flowers knew only how to grow.
copertina: margherite
---

## A parable {#parabola}

A being that spent energy on cooling the world would spend it also for the neighbours who do nothing, and would leave fewer descendants than they. The objection of the biologists was direct and seemed decisive. Selection rewards those who act to their own advantage, and for life to regulate the planet organisms would have to perform actions that are advantageous to all. There would be need of an agreement among millions of species, or else of an intelligence to command them.

James Lovelock understood that he would convince nobody with further examples taken from the Earth, where everything depends on too many other things. What he needed was a world so simple that it could be calculated, in which the organisms were as selfish and as dull as one pleased. He built it with Andrew Watson, a young physicist who had been his pupil. The article came out in 1983 in the journal *Tellus*. The title spoke of biological homeostasis of the global environment, and added that it was a parable.

It tells of a grey planet, without sea and without clouds, which revolves around a star similar to the Sun. Like the Sun, it becomes brighter as time goes by. On the planet nothing grows but daisies. Some are white, others dark.

## White flowers, dark flowers {#fiori}

On Themis Alnus had the same scene before him, under a dome of glass. He noted down its rules, which were four.

Every daisy grows well at about twenty-two and a half degrees, and does not grow at all below five and above forty. Every daisy dies after some time, and leaves its place free. White petals send back three quarters of the light that they receive, bare ground sends back half of it, dark petals a quarter. Where the light is sent back it is cooler: a patch of white flowers is always cooler than the average, one of dark flowers always warmer.

```figura nome=crescita
The growth of a daisy according to the temperature of the place where it stands. The two varieties have the same preferences.
```

```banco nome=margherite titolo="The ground of the second greenhouse" vista=time
// Two varieties of daisies under a star of constant light.

// The light of the star; one is that for which the greenhouse was built.
param "light of the star" L = 1 in 0.6..1.6;
// The part of the ground covered by the white ones, in hundredths.
state w = 1;
// The part covered by the dark ones.
state b = 1;
// The ground that is still free.
let x = 100 - w - b;
// The part of the light sent back by the whole greenhouse.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// The temperature at which the heat lost is equal to the light absorbed.
let T = (917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// The white patches are cooler than the average.
let W = T + 20 * (A - 0.75);
// The dark patches are warmer.
let B = T + 20 * (A - 0.25);
// The white ones are born on the free ground according to their own temperature, and die; a few seeds always arrive.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - W) ^ 2) - 0.3) + 0.001 * x;
// The dark ones follow the same law.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - B) ^ 2) - 0.3) + 0.001 * x;
// The time needed for the areas to stop changing.
run 100;
// The temperature of the greenhouse at the end.
show "temperature of the greenhouse" T;
// The one there would be without flowers.
show "temperature without flowers" (917 * L * 0.5 / 5.67e-8) ^ 0.25 - 273;
// The temperature of the white patches.
show "temperature of the white ones" W;
// The temperature of the dark patches.
show "temperature of the dark ones" B;
```

With the ordinary light the greenhouse settles at about twenty-two degrees, five less than it would have without flowers. The reader should move the slider. At 0.8 the dark ones prevail and the temperature is twenty-four and a half degrees, against the ten of a bare ground. At 1.2 the white ones prevail and the temperature is twenty degrees, against the forty-one of a bare ground. The star has become one and a half times brighter, and the greenhouse has cooled by four degrees.

The last two rows contain the explanation, for whoever observes them while the slider is moving. The temperature of the greenhouse changes. That of the white patches always remains close to 17.5 degrees, that of the dark ones to 27.5.

## The equilibrium of the temperature {#equilibrio}

Two varieties that contend for the same ground live together only if they grow equally fast. Otherwise the faster takes from the other the places that become free. Their preferences are the same, and to grow equally fast means to be at the same height on the arch of the preceding figure, one on one side of the summit and one on the other. The difference in temperature between the two is fixed by their colour. The possible positions are a single pair.

```calcolo titolo="The temperature of two varieties that live together"
Come upon the greenhouse when the white ones are at 17.5 degrees and the dark ones at 27.5, and warm it by one. The white ones draw nearer to the preferred temperature and grow better, 0.95 in place of 0.92. The dark ones move away from it, and fall to 0.88. The ground passes from the dark to the white, the light sent back increases, the greenhouse cools. The exchange goes on until the two are again where they were. No flower has measured the temperature of the greenhouse, and each has felt only its own.

Let $T$ be the temperature of the greenhouse and $A$ the part of the light sent back. The two varieties are at

$$T_w = T + 20 (A - 0.75), \qquad T_b = T + 20 (A - 0.25)$$

and their difference is $T_b - T_w = 10$ degrees in every case. If they grow equally fast they are equally far from 22.5, and therefore

$$T_w = 17.5, \qquad T_b = 27.5$$

The growth is then $1 - 0.003265 \cdot 25 = 0.918$. A variety preserves its own area when births make up for deaths, that is when $0.918 \, x = 0.3$. The free ground is $x = 0.327$, about a third, whatever the light.

It remains to be known what the temperature of the greenhouse is, and it is obtained from the first formula,

$$T = 32.5 - 20 A$$

It varies only with the proportion of the colours, and this has two limits. If all the covered ground is dark, $A = 0.332$ and $T = 25.9$. If it is all white, $A = 0.668$ and $T = 19.1$. The balance of heat says at what light this happens, and it is 0.74 in the first case and 1.36 in the second. Beyond those values one of the two colours is exhausted, and there is nothing left to exchange.
```

Between the two extreme lights, one almost double the other, the temperature is confined within seven degrees. None of these figures appears among the rules. The value of 22.5 degrees is the preference of a flower, and the greenhouse reaches it only in passing. The formula also shows the reason for the cooling. A brighter star shifts the ground towards white, $A$ increases, and $T$ decreases together with it.

```figura nome=stella
The temperature of the greenhouse while the star grows warmer very slowly, with the daisies and without them.
```

```figura nome=suolo
The ground covered by the two varieties during the same history.
```

## Two half regulators {#segni}

Ilex wished to compare the flowers with the balls of the engine. In the governor of chapter 1 a single quantity, the height of the balls, corrects in both directions. Alnus looked for its counterpart in the greenhouse and found two correctors, each of which worked on one side only.

```figura nome=segni
The effect of each variety when the temperature moves away from the preferred one. “Bring back” indicates a loop that corrects, “push away” one that aggravates.
```

A greenhouse of dark flowers alone, under a weak star, is unstable. A cooling reduces them, the ground grows lighter and the cooling goes on. A greenhouse of white flowers alone is unstable under a strong star. The two varieties together restrain each other like the reins of a horse, each of which can only pull. When they live together the white ones are too cold and the dark ones too warm, which for both is the side of the arch on which their effect corrects.

The comparison reveals a difference. The flyball governor leaves a residual deviation: when the load increases the speed settles a little below the one desired, and the deviation has the same sign as the disturbance. The daisies correct *more* than is necessary. To a greater light there corresponds a lower temperature. No designer would have chosen this behaviour, and nobody has chosen it. It is what happens when the quantity that is regulated is other than the temperature of the greenhouse. The flowers maintain their own.

## The star that fades {#deserto}

No greenhouse can withstand any light whatever. Beyond a certain point even a ground that is entirely white absorbs too much heat, the white ones leave the arch on the warm side, their withdrawal aggravates the warming and the greenhouse becomes a desert in a short time.

```banco nome=stella titolo="A star that changes" vista=phase
// The greenhouse while the star passes slowly from one light to another.

// The light at the beginning.
param "light at the beginning" a = 0.6 in 0.5..1.8;
// The light at the end: if it is exchanged with the first the star fades instead of brightening.
param "light at the end" z = 1.7 in 0.5..1.8;
// The light, which is drawn along the horizontal.
state L = a;
// The temperature, which is drawn along the vertical.
state T = (917 * a * 0.5 / 5.67e-8) ^ 0.25 - 273;
// The white daisies, in hundredths of the ground.
state w = 0.3;
// The dark daisies.
state b = 0.3;
// The free ground.
let x = 100 - w - b;
// The part of the light sent back.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// The star takes a thousand units of time to change.
L' = (z - a) / 1000;
// The temperature promptly follows the balance of heat.
T' = 2 * ((917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273 - T);
// The white ones.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// The dark ones.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// The whole change of the star.
run 1000;
// The ground covered at the end.
show "ground covered at the end" w + b;
// The temperature at the end.
show "temperature at the end" T;
```

If the two sliders are exchanged the star starts strong and grows weaker. The way back is different from the way out. The flowers that had disappeared at a light of about 1.55 reappear only when it has fallen to 1.2. The reader who remembers the figure of chapter 8 will recognise the same form. There they were two states of the island, free of the card or overrun by it, separated by two different thresholds. Here they are a garden and a desert.

```figura nome=deserto
Out and back. Between the two thresholds the same star can shine on a greenhouse in flower or on an empty one.
```

From this there follows a warning about the use of the word regulation. The greenhouse maintains its own temperature within a few degrees, and whoever observed it in the central stretch might believe that it always will. Near the limit nothing announces the end, apart from a slight increase in the temperature. A regulated system hides the effort that sustains it, and its collapse appears sudden to whoever watches only the quantity that is regulated. Anyone who had counted the dark flowers would have noticed that there were none left.

## The fan {#ventilatore}

An apprentice proposed an improvement. In the greenhouse there were a fan and a cord to work it from the outside. The corner of the dark flowers was sultry, the white patches were cold. It would have been enough to stir the air, and all the plants would have enjoyed the same temperature, the average one, which was almost perfect. Alnus took the cord out of his hand.

```figura nome=vicino
The temperature of the greenhouse in three worlds, which differ only in the effect of a flower on itself.
```

If every flower has the temperature of the greenhouse, the white ones and the dark ones always grow in the same measure. None prevails, the proportion between the colours remains the initial one, and the temperature follows the star. The regulation existed because a white flower cooled itself first of all. When it was too hot this gave it an advantage over its neighbours, and by spreading it also cooled the greenhouse. The common benefit was a by-product of the private benefit. If the second is removed, the first disappears.

```banco nome=vicino titolo="A flower’s own advantage" vista=time
// The same greenhouse, where the effect of a flower on its own temperature can be changed.

// By how many degrees the colour changes the temperature of the patch: zero when the air is stirred.
param "effect on its own place" q = 20 in -20..20;
// The light of the star.
param "light of the star" L = 1.1 in 0.7..1.3;
// The white daisies, in hundredths of the ground.
state w = 1;
// The dark daisies.
state b = 1;
// The free ground.
let x = 100 - w - b;
// The part of the light sent back.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// The temperature of the greenhouse.
let T = (917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// The white ones.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// The dark ones.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// A long time.
run 300;
// The temperature at the end.
show "temperature of the greenhouse" T;
// The ground covered.
show "ground covered" w + b;
```

A modest effect is sufficient. With five degrees instead of twenty the greenhouse is still regulated, and more exactly, in a narrower range of light. With an effect of contrary sign the opposite happens. If a white flower warmed its own place while cooling the greenhouse, too much heat would favour the dark ones, which warm the greenhouse still further. The same competition, with the same selfish flowers, would push the planet to the edge of the tolerable and keep it there.

The parable answers the objection of the biologists, and the answer has a condition. A planetary regulation can arise among organisms that care only for themselves, when what benefits the individual also benefits the whole, and in the same direction. Tyrrell has insisted on this point. For the colour of a plant the condition is reasonable, since a shadow and a reflection remain in the place where they are formed. For a gas it is not. The carbon dioxide that a tree removes from the air is mixed in a few weeks with that of an entire hemisphere, and the tree breathes the same air as its competitors. In the atmosphere the fan is always on.

## To adapt or to regulate {#adattarsi}

The doctor Silene raised another difficulty. The daisies of the article prefer twenty-two and a half degrees for all eternity. In the preceding chapter it had been seen that living beings adapt to the environment in which they find themselves, and that much of their good reception is due to this. She asked what would have happened to daisies able to do the same.

In 1998 David Robertson and Jennifer Robinson carried out the calculation. They let the preferred temperature move towards the present one. The regulation grew weaker, and with a rapid and unlimited adaptation it disappeared. A flower that does well in every case no longer has any reason to offer opposition.

```figura nome=cedere
The temperature of the planet with daisies that change their preference, at three different speeds.
```

```banco nome=adattarsi titolo="Flowers that adapt" vista=time
// Daisies whose preferred temperature moves towards the present one, under a star that grows warmer.

// How rapidly the preference moves; zero gives the daisies of 1983.
param "rapidity of adaptation" k = 0 in 0..0.1;
// The white daisies, in hundredths of the ground.
state w = 10;
// The dark daisies.
state b = 55;
// The preferred temperature.
state m = 22.5;
// The light passes from 0.8 to 1.2.
let L = 0.8 + 0.4 * t / 500;
// The free ground.
let x = 100 - w - b;
// The part of the light sent back.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// The temperature of the greenhouse.
let T = (917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// The white ones.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (m - T - 20 * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// The dark ones.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (m - T - 20 * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// The preference pursues the temperature.
m' = k * (T - m);
// The time in which the star grows warmer.
run 500;
// The temperature of the greenhouse at the end.
show "temperature of the greenhouse" T;
// The ground covered at the end.
show "ground covered" w + b;
```

Two meanings of the word success are thus set against each other. The daisies that adapt quickly cover as much ground as the others, and survive stars that would kill the others. Their planet reaches temperatures of sixty degrees and more, higher than those of a planet without life. Life prospers there and regulates nothing. Whoever judged the health of that world by the abundance of its flowers would find it excellent.

Lenton and Lovelock replied in 2000 that no organism can adapt without limits. Water freezes and boils, proteins come apart, and every shift of the preference has a cost. When these constraints are introduced the regulation returns. The dispute was transformed into a more precise and more useful question, which concerns speeds. Where adaptation is rapid compared with competition organisms follow the environment, where it is slow they restrain it. The bacteria of the hot springs suggest that over millions of years adaptation has few limits between zero and eighty degrees.

```avanzato titolo="Grey flowers, without effect"
A third objection concerns the opportunists. To produce a pigment costs something, and a flower of the same colour as the ground might save this expense and enjoy the temperature produced by the others. Let a grey variety be added, which sends back half of the light, and let the other two be made to pay a fraction $c$ of their growth.

Begin from $c = 0$, when the pigment is free. The grey ones have the temperature of the average patch. They live together with the white ones when the two temperatures are equally far from 22.5, and since the difference is now five degrees one has $T_w = 20$ and $T_g = 25$. The temperature of the greenhouse remains confined, within a still narrower range. With the light 1.2 the calculation gives 22.9 degrees.

Now let the pigment cost a tenth of the growth, $c = 0.1$. On equal terms the white ones would lose, and they can remain only where the grey ones grow less well by a tenth. This happens when they are at 23.1 degrees, almost at the preferred temperature, and the grey ones at 28.1. The greenhouse settles at 26.3. With $c = 0.2$ the two varieties are at 25.9 and at 30.9, and the greenhouse at 29.5. It is the heat itself that pays the white ones their cost, because it does more harm to those that do not defend themselves from it.

The regulation withstands the opportunists and becomes less exact, and suffers the more, the more it costs to contribute to it. The reason is once again that of the fan. The white flower receives a part of the benefit that the grey ones do not receive.
```

## The value of an invented world {#paragone}

| Aspect | The flyball governor | The homeostat | The greenhouse of the daisies |
| --- | --- | --- | --- |
| Place of the reference value | In the position of the balls | In the limit of the selector | In the temperature that every flower prefers |
| Measurement of the deviation | The balls | The float | Nobody, every flower grows according to its own warmth |
| Acting element | A valve | A change at random | The ground covered by each colour |
| What deviation remains | Of the same sign as the disturbance | None, once the search is over | Of the opposite sign to the disturbance |
| Cause of destruction | A delay | Too many connections | The stirring of the air, adaptation, too strong a star |

The first row is the one that matters for the Gaia hypothesis. A regulator needs a reference, and whoever asserts that the Earth regulates itself must say where it is written. In the parable it is written in the flowers, repeated millions of times, and the greenhouse contains no copy of it. A regulation without a regulator is possible, and violates no law of biology.

As for the Earth, the parable does not prove that this happens. Its author did not claim so. On the Earth the colour of vegetation has a measurable effect on climate, and one that is not always of the sign that one would wish. The dark forests of the north cover the bright snow and warm their own region. The temperature of the entire planet depends in greater measure on the gases of the air, for which the condition of the model is not satisfied. Whoever looks for a thermostat will have to study carbon dioxide, and to ask whether a loop can exist that nobody gains by closing.

## From the island to the Earth {#terra}

The daisies of Bellis have some relatives on the Earth, and none is as docile as they are. A forest of conifers is dark and warms the neighbourhood of the snow that it covers. A tropical forest sends much water up into the air, covers itself with clouds and in this way cools itself. A pale desert sends back the light, warms little the air that lies above it and is left without rain.

```figura nome=isola_15
The fifteenth loop of the island, Bellis, and what answers to it on the Earth.
```

In each of these cases the colour or the breath of the plants alters the place in which they themselves live, and the first condition of the parable is respected. The second, that the advantage of the individual should go in the direction that is useful to the whole, must be checked case by case, and is often missing. On the Earth the regulation of the daisies is possible by regions, and has not been demonstrated for the entire planet.

The sign itself may depend on the place. Whoever fells a forest makes the ground lighter, so that it sends back more light, and takes from the air the water that the leaves poured into it. The first effect cools and the second warms. In the tropics the second prevails, and the drier climate may prevent the forest from growing again. In the north, where the trees would cover the snow, the first prevails. The same action, performed at two latitudes, pushes the temperature in two directions.

## The third greenhouse {#terza}

In Hedera, where a single variety of plants of a dark green grew, the leaves had fallen by the ninth day. In Bellis the white ones were still holding. Alnus believed that he had understood, and went down to verify Bryum, the third, expecting to find it in the condition of the first. There were no flowers of any kind. There were tanks of water, a heap of dark stones that had come down from Typhon, mosses and algae, and in a corner the stove, which burned slowly and which nobody could reach any longer.

The thermometer that hung behind the pane marked a few degrees more than usual. The next day it marked somewhat fewer, and the following day fewer again. The temperature was falling towards the ordinary one with extreme slowness, as if somebody were correcting it and had all the time he wanted. Alnus looked at the stones. Where the water wetted them they were covered with a white crust. At the time of the closing it had not been there.

## Exercises {#esercizi}

### Exercise: Colours with less contrast {#meno_contrasto}

In another greenhouse the white daisies send back 0.65 of the light and the dark ones 0.35. The other rules are unchanged. Calculate the temperatures of the two varieties when they live together, the part of the ground that is free and the extreme temperatures of the greenhouse. Compare the range obtained with that of the daisies of the text, and say whether the greenhouse is better regulated.

```suggerimento
The difference in temperature between the two varieties is $20 \cdot (0.65 - 0.35) = 6$ degrees, and the two are equally far from 22.5.
```

```suggerimento
The temperature of the greenhouse is $T = T_w - 20(A - 0.65)$, where $A$ is calculated with the covered ground all of one colour.
```

```risposta
The two varieties are $20 \cdot 0.3 = 6$ degrees apart, and are at 19.5 and at 25.5. Since both are nearer to the preferred temperature they grow better, $1 - 0.003265 \cdot 9 = 0.971$, and leave less free ground, $0.3 / 0.971 = 0.309$.

One again obtains $T = 32.5 - 20A$. With all the covered ground dark, $A = 0.691 \cdot 0.35 + 0.309 \cdot 0.5 = 0.396$ and $T = 24.6$. With all of it white, $A = 0.604$ and $T = 20.4$. The range is four degrees instead of seven, and the temperature is therefore more constant.

The corresponding lights are 0.80 and 1.16, against 0.74 and 1.36. The regulation is more exact and gives way sooner. Colours more alike produce smaller differences of temperature, and also offer fewer means of opposing the star. A regulator is judged by both things, by how close it comes to the value and by what disturbances it is able to bear.
```

### Exercise: A single colour {#un_colore}

A greenhouse harbours only dark daisies, and the star is weak, so much so that the temperature is lower than the preferred one. Follow the loop that goes from the temperature to the covered ground and returns to the temperature, indicating the sign of every passage, and say whether it corrects or aggravates. Repeat the reasoning when the temperature is higher than the preferred one. Finally explain why the greenhouse may be found in two different states under the same weak star.

```suggerimento
More ground covered with dark means less light sent back, and therefore a higher temperature. This sign never changes.
```

```suggerimento
What changes is the sign of the first passage. Below the preferred temperature an increase favours growth, above it hinders it.
```

```risposta
Enter the greenhouse when it is cold and there is a single flower. The flower absorbs light and warms its own patch, a seed near by manages to sprout, and the flowers that give warmth are two. Below the preferred temperature an increase in temperature increases the covered ground, and this increases the temperature. The signs are both positive, and the loop aggravates every variation.

As this goes on the greenhouse passes the preferred temperature, and the loop, which is the same one, changes its nature. An increase now reduces the covered ground, and this lowers the temperature. One sign is negative, and the loop corrects.

Under a weak star the greenhouse may be deserted and cold, and remain so because it is too cold for anything to be born. It may also be in flower and warm, since the flowers maintain the heat that they need. Between the two states the loop that aggravates makes every intermediate condition unstable. The second state exists as long as the effect of the flowers is enough to keep the temperature on the side where the loop corrects.
```

### Exercise: Turning on the fan {#accendere}

Change the program so that the air of the greenhouse is stirred, and so that every flower has the average temperature. The rest must remain unchanged.

```inizio
// A greenhouse regulated by daisies that cool or warm their own place.

// This line must be corrected: it is the effect of a flower on its own place, in degrees.
let q = 20;
// The white daisies, in hundredths of the ground.
state w = 1;
// The dark daisies.
state b = 1;
// The free ground.
let x = 100 - w - b;
// The part of the light sent back.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// The temperature of the greenhouse, with a star stronger than the ordinary one.
let T = (917 * 1.1 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// The white ones.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// The dark ones.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// A long time.
run 200;
// The temperature at the end.
show "temperature of the greenhouse" T;
```

```soluzione confronta=andamento
// The same greenhouse with the air stirred, in which no colour prevails.

// No effect on its own place.
let q = 0;
// The white daisies, in hundredths of the ground.
state w = 1;
// The dark daisies.
state b = 1;
// The free ground.
let x = 100 - w - b;
// The part of the light sent back.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// The temperature of the greenhouse, with a star stronger than the ordinary one.
let T = (917 * 1.1 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// The white ones.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// The dark ones.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// A long time.
run 200;
// The temperature at the end.
show "temperature of the greenhouse" T;
```

```suggerimento
The temperature must rise to about 34 degrees, that of a greenhouse without flowers.
```

```sbagliata
let q = 10;
state w = 1;
state b = 1;
let x = 100 - w - b;
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
let T = (917 * 1.1 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
run 200;
show "temperature of the greenhouse" T;
```

### Exercise: A greenhouse of dark flowers alone {#soli_scuri}

The white daisies are missing from the program, and the greenhouse grows too warm. Correct the speed of the dark ones so that they die twice as fast, with a loss of 0.6 instead of 0.3. The rest must remain unchanged. Then observe that the temperature decreases, and that no flower is regulating it.

```inizio
// A greenhouse with a single variety, dark, under an ordinary star.

// The dark daisies, in hundredths of the ground.
state b = 30;
// The free ground.
let x = 100 - b;
// The part of the light sent back.
let A = (0.5 * x + 0.25 * b) / 100;
// The temperature of the greenhouse.
let T = (917 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// This line must be corrected: the last number in the brackets is the loss.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// A sufficient time.
run 60;
// The temperature at the end.
show "temperature of the greenhouse" T;
```

```soluzione confronta=andamento
// The same greenhouse, with flowers that die twice as fast.

// The dark daisies, in hundredths of the ground.
state b = 30;
// The free ground.
let x = 100 - b;
// The part of the light sent back.
let A = (0.5 * x + 0.25 * b) / 100;
// The temperature of the greenhouse.
let T = (917 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// The loss has been doubled.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.6) + 0.001 * x;
// A sufficient time.
run 60;
// The temperature at the end.
show "temperature of the greenhouse" T;
```

```suggerimento
The growth and the loss are the two quantities subtracted inside the largest brackets.
```

```sbagliata
state b = 30;
let x = 100 - b;
let A = (0.5 * x + 0.25 * b) / 100;
let T = (917 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.45) + 0.001 * x;
run 60;
show "temperature of the greenhouse" T;
```

## Further reading {#letture}

- A. J. Watson, J. E. Lovelock, *Biological Homeostasis of the Global Environment: The Parable of Daisyworld*, “Tellus” 35B (1983), pp. 284-289.
- D. Robertson, J. Robinson, *Darwinian Daisyworld*, “Journal of Theoretical Biology” 195 (1998), pp. 129-134.
- T. M. Lenton, J. E. Lovelock, *Daisyworld Is Darwinian: Constraints on Adaptation Are Important for Planetary Self-Regulation*, “Journal of Theoretical Biology” 206 (2000), pp. 109-114.
- A. J. Wood, G. J. Ackland, J. G. Dyke, H. T. P. Williams, T. M. Lenton, *Daisyworld: A Review*, “Reviews of Geophysics” 46 (2008), RG1001.
- T. Tyrrell, *On Gaia*, Princeton University Press, Princeton 2013, chapter 2, on the limits of the model.
- J. A. Foley and others, *Green Surprise? How Terrestrial Ecosystems Could Affect Earth’s Climate*, “Frontiers in Ecology and the Environment” 1 (2003), pp. 38-44.
