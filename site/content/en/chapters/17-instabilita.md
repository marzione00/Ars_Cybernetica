---
sottotitolo: Chronicles of Themis · The frost on Bryum
apertura: The ice had climbed halfway up the panes. The stove was burning, the stones had ceased to consume its gas, and the thermostat was doing its duty with admirable precision. The greenhouse went on growing colder.
copertina: brina
---

## Stones fallen into a warm sea {#pietre}

No river carries a boulder out to sea. The only thing able to do so is a glacier, which gathers it on the land, drags it into the sea and lets it fall when it melts. In the rocks of Australia, of Namibia and of many other lands there is a layer that geologists were unable to explain: an extremely fine mud, laid down on the bottom of a calm sea, in which pebbles and boulders are embedded. The rocks are between six and seven hundred million years old. Their magnetism says that at the time of their deposition they were near the equator, and above the layer with the boulders there extends, almost everywhere, a limestone like those that form in warm seas.

In 1964 Brian Harland, who had found the same layers in the islands of Svalbard, maintained that the ice had reached the tropics. Few believed him. In those same years in Leningrad Mikhail Budyko was studying the balance of heat of the Earth, and wondered what would happen if the ice were to spread. In 1969 he published the result, and in the same year the American William Sellers arrived on his own account at a similar one. Beyond a certain extent the ice would no longer have stopped. It would have covered the whole planet, and the Earth would have remained so, white, under the same Sun that keeps it temperate today.

Budyko regarded the thing as a curiosity of the calculation. An Earth in that state had no way of leaving it. The Earth was plainly outside it, and could never have entered.

## The balance of heat {#calore}

The temperature increases when the Earth absorbs more heat than it emits. To this single line Budyko’s calculation can be reduced. The heat emitted grows regularly as the temperature grows, the heat absorbed depends on the colour. An Earth without ice sends back towards space three tenths of the light that it receives, a white Earth seven tenths, and between the two conditions the passage takes place within a few degrees.

```figura nome=calore
The heat absorbed and the heat emitted, according to the average temperature. Where the curves meet the temperature does not change.
```

```banco nome=bilancio titolo="The Earth in one equation" vista=phase
// The balance of heat of a planet that is covered with ice when it is cold.

// The light of the Sun; one is that of today.
param "light of the Sun" L = 1 in 0.8..1.3;
// The average temperature at the beginning, in degrees.
param "temperature at the beginning" a = 0 in -60..40;
// The temperature.
state T = a;
// The part of the light sent back: three tenths in the warmth, seven tenths under the ice.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// Heat absorbed minus heat emitted, divided by what is needed to warm the sea by one degree.
T' = (1361 / 4 * L * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// A century.
run 100;
// The temperature at the end.
show "temperature after a century" T;
```

With the present light there are three equilibria. At fifteen degrees lies the climate that we know, at forty below zero a frozen Earth. The third, at eight degrees below zero, is unstable, and the reader can make sure of this by starting from −7 and from −9. In both cases the temperature moves away from it, towards two different worlds. Grégoire Nicolis and Ilya Prigogine placed this equation beside the one that describes the immune response against a tumour, a few pages apart, and it was no accident. Chapter 8 used the other.

```calcolo titolo="The decisive coefficient"
Cool by one degree an Earth that is at fifteen. It emits about 3.3 watts less for every square metre, it receives as many as before, and it warms until it has returned to where it was. Cool by one degree an Earth that is at eight below zero. It emits 2.6 less, and this would warm it. The ice, however, has spread, and the light absorbed has decreased by 6.8. It loses 4.2 more than before, and cools further. The same disturbance is cancelled at one temperature and enlarged at another, and the laws are the same.

Near an equilibrium a deviation $u$ of the temperature changes with a speed proportional to itself,

$$C u' = \left( \frac{Q}{4} \, b - 4 \varepsilon \sigma T^3 \right) u$$

where $Q = 1361$ watts for each square metre is the light of the Sun, $b$ is the fraction of light absorbed in addition for every degree of warming and $\varepsilon \sigma T^4$ the heat emitted, with $\varepsilon = 0.61$ and the temperature in kelvins. The first term is the loop of the ice, the second that of the heat emitted. They have contrary signs, and the outcome is decided by the greater.

At fifteen degrees ice is scarce and $b$ is almost nil. The bracket is negative and the deviation decreases. At eight below zero $b$ reaches its maximum, $0.4/20 = 0.02$ for each degree. The first term is $340 \cdot 0.02 = 6.8$, the bracket is positive and the deviation grows. Between the two stable equilibria there must be one that repels, as between two valleys there must be a ridge.
```

## The ball and the valley {#valle}

The mechanic Alnus found it easier to think of a ball on a piece of ground. The position of the ball is the temperature, the slope is the speed with which it changes. The stable climates are valleys.

```figura nome=valle
The ground on which the temperature moves, while the light of the Sun decreases.
```

As long as the temperate valley exists, a disturbance can drive the ball out of it if it is large enough. When the valley has disappeared the ball sets off by itself. It is a difference that words confuse. In the first case the climate changes through a cause, and the cause is proportionate to the effect, or nearly so; in the second the last decrease of the light may be as small as one pleases. Whoever looked for the cause of the disaster in what immediately preceded it would find nothing adequate.

```avanzato titolo="The height of the ground"
Whoever walks always downhill does not return to the point from which he set out, because that point is higher up. The observation is enough to exclude that the temperature of this chapter can oscillate, provided that one finds what has the place of the height.

The speed of the temperature can be written as the slope, with its sign changed, of a function $U$,

$$T' = -\frac{dU}{dT}, \qquad U(T) = -\frac{1}{C} \int \left[ \frac{Q}{4} (1 - \alpha(T)) - \varepsilon \sigma T^4 \right] dT$$

The temperature is the position along the path, $U$ the height, and the slope sets the speed. If the deviation $u$ from an equilibrium decreases according to $u' = -u/\tau$, the ground is the parabola $u^2 / 2\tau$, and the slower the return, the flatter the valley. Along the motion $U$ always decreases, because $\frac{dU}{dt} = -(T')^2$.

The comparison with the ball has a limit. A real ball would arrive at the bottom with a certain speed and would climb up the other side. The temperature has no momentum, and moves like a ball immersed in honey, which stops where the ground is level.

Every system with a single variable possesses a function of this kind, and for that reason it cannot oscillate. To oscillate it would have to pass through the same value once rising and once falling, whereas to every value a single speed is assigned. A second quantity is needed, which moves with a different rhythm and allows the two passages to be distinguished, as will be seen shortly.
```

## Out and back {#andata}

In the calculation of this chapter the temperate valley disappears when the light decreases by eleven per cent. The complete models of the climate, which take months of work on a large computer, give similar values for the Earth of today. To go back it is not enough to restore the light that has been lost.

```figura nome=andata
The temperature of the Earth while the light decreases and while it increases again.
```

```banco nome=andata titolo="A Sun that grows weaker" vista=phase
// The Earth while the light of the Sun passes slowly from one value to another.

// The light at the beginning.
param "light at the beginning" a = 1 in 0.8..1.35;
// The light at the end.
param "light at the end" z = 0.8 in 0.8..1.35;
// The temperature at the beginning, in degrees.
param "temperature at the beginning" c = 15 in -50..30;
// The light, which is drawn along the horizontal.
state L = a;
// The temperature, which is drawn along the vertical.
state T = c;
// The part of the light sent back.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// The Sun changes in a thousand years; the real one takes a million times longer.
L' = (z - a) / 1000;
// The balance of heat.
T' = (1361 / 4 * L * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// The whole change.
run 1000;
// The temperature at the end.
show "temperature at the end" T;
```

Starting from a light of 0.8 and from forty degrees below zero, and bringing it to 1.2, the Earth remains frozen. One has to go beyond 1.25. It is the hysteresis that the reader has already seen twice. Budyko was right about everything that the calculation contained: with the help of the Sun alone the frozen Earth cannot leave that state.

## The way out {#uscita}

Under the ice the rain ceases. The rocks are no longer wetted, and the thermostat of the preceding chapter stops consuming carbon dioxide. The volcanoes take no notice. The way out lay in what the calculation did not contain: Walker, Hays and Kasting had hinted at it in 1981, in the article on the thermostat of the rocks, and in 1992 Joseph Kirschvink made of it an explanation of the ancient glaciations. At the present rate the volcanoes would pour out in twenty million years as much gas as the whole of the air that we breathe. Without anything to remove it, the gas accumulates, and retains an ever greater part of the heat.

```figura nome=uscita
The temperature of a frozen Earth while the carbon dioxide accumulates.
```

In our calculation seven and a half doublings are needed, that is about a hundred and ninety times the quantity of today. Paul Hoffman and his colleagues, who in 1998 gathered the evidence in Namibia and made the hypothesis famous, estimated about three hundred and fifty. Other calculations require even more, and the point is debated. When the ice gives way, the gas is still all in the air. The temperature passes in a few centuries from twenty below zero to more than thirty degrees. A warm and acid rain falls on the rocks crushed by the glaciers, and the rivers pour into the sea an enormous quantity of calcium. The limestone that covers the boulders of the ancient glaciers would be what is left of it.

The thermostat that in a century can do nothing, and that for the ice was too slow, becomes the only force able to overcome it. It needed time. The ice, which had extinguished everything else, left it as much as it wanted.

## A thermostat that finds no rest {#ghiacci}

The combination of the two loops can produce a behaviour that neither of them possesses. Suppose that the volcanoes are not very active. The equilibrium of the rocks would lie at a low temperature, and at that temperature the ice does not allow anything to stay.

```figura nome=ghiacci
A hundred million years of an Earth with a Sun six per cent weaker, for two activities of the volcanoes.
```

```banco nome=ghiacci titolo="The frost and the rocks" vista=phase
// Two loops together: the quick one of the ice and the slow one of the rocks.

// The activity of the volcanoes; one is that of today.
param "activity of the volcanoes" V = 0.3 in 0.1..2;
// The light of the Sun.
param "light of the Sun" L = 0.94 in 0.85..1.1;
// The doublings of the carbon dioxide, along the horizontal.
state g = 0;
// The average temperature, along the vertical.
state T = 10;
// The part of the light sent back.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// The rocks free from ice consume the carbon dioxide, more of it when it is warm.
let W = (0.7 - A) / 0.4 * exp((T - 15) / 13.7);
// In this model, with the volcanoes of today and no rock, a doubling requires half a million years.
g' = (V - W) / 0.5;
// The temperature is much quicker than the rocks.
T' = 2 * (1361 / 4 * L * (1 - A) + 3.7 * g - 0.61 * 5.67e-8 * (T + 273) ^ 4);
// Eighty million years.
run 80;
// The temperature at the end.
show "temperature at the end" T;
// The doublings at the end.
show "doublings at the end" g;
```

The Earth freezes, accumulates gas, melts, consumes the gas and freezes again. The path in the plane is a closed round. The thermostat of the rocks is not out of order: it punctually brings the system back towards its own value, and its own value lies beyond the threshold. Chapter 1 had shown a governor that oscillates because of a delay. Here the oscillation arises from the fact that between the two states there is no intermediate one.

The rocks tell of two extreme glaciations, separated by some tens of millions of years, and of no other. It has been proposed that a mechanism of this type explains them. It may also be maintained, and geology allows it, that some strip of sea always remained open. The algae survived. Under an ice that was thick everywhere one does not understand how.

## The noise and the rhythm {#rumore}

The glaciations of the last few million years were much milder and much more numerous. In the last million they followed one another roughly every hundred thousand years, which is the rhythm with which the orbit of the Earth becomes more or less elongated. The variation of the light that results from it is extremely small. It seemed impossible that it should be enough.

On a night in February 1980 two physicists of Rome, Roberto Benzi and Angelo Vulpiani, tried out on the computer an idea that they were discussing with Giorgio Parisi and Alfonso Sutera. They took a climate with two states, applied to it the weak rhythm of the orbit and added to it the disorder of the weather. The rhythm, by itself, did nothing. Nor did the disorder. Together they led the climate from one state to the other with regularity. In the same months Catherine Nicolis was arriving in Brussels at the same idea, which is found in the book by Nicolis and Prigogine. In Rome they called it stochastic resonance.

```figura nome=coro
A climate with two states, subjected to the rhythm alone, to the disorder alone and to both.
```

```banco nome=coro titolo="Too weak a rhythm" vista=time
// A climate with two states, cold at minus one and warm at plus one.

// The strength of the rhythm of the orbit.
param "strength of the rhythm" s = 0.25 in 0..0.5;
// The strength of the disorder, which here is the sum of three waves unrelated to one another.
param "strength of the disorder" d = 0.3 in 0..1;
// The state of the climate.
state x = 1;
// The disorder.
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
// The two valleys, the rhythm of a hundred thousand years and the disorder.
x' = x - x ^ 3 + s * cos(2 * pi * t / 100) + d * n;
// Five hundred thousand years.
run 500;
// The state at the end.
show "state at the end" x;
```

```figura nome=accordo
The agreement between the climate and the rhythm, according to the intensity of a wholly random disorder. The measure is zero when the climate ignores the rhythm and a hundred per cent when it always follows it.
```

Disorder is usually what hides a signal. Here, in the right measure, it is what reveals it: with too little the rhythm leaves no trace, with too much it is lost. The phenomenon has been observed in electrical circuits, in lasers and in the sense organs of some animals, which perceive signals that are too weak thanks to the noise of the water in which they swim.

For the glaciations, out of which it was born, the explanation has not held. The measurements carried out later in the ice of Antarctica show that the cold accumulates slowly and ends suddenly, with a form that stochastic resonance does not reproduce. The idea was right elsewhere. The opposite case has already been met, a model that reproduced a number for the wrong reason. It is as well to keep both in mind.

## Before the leap {#segnale}

The doctor Silene wished to know whether a climate close to the threshold gave any sign of it. The temperature of the greenhouse, before the frost, had shown nothing unusual. Alnus replied that the temperature does not say much, and that one has to observe how it returns.

```figura nome=memoria_lunga
The time in which a disturbance is reduced to about a third, while the light approaches the threshold.
```

```banco nome=ritorno titolo="Two Earths and an unusual year" vista=time
// Two equal Earths, one of which has undergone an unusual year.

// The light of the Sun: the threshold is a little above 0.89.
param "light of the Sun" L = 1 in 0.892..1.1;
// The temperature of the first Earth, which at the beginning seeks its own equilibrium.
state T = 14.6;
// The deviation of the second Earth, which receives two degrees less after sixty years.
state u = 0;
// The part of the light sent back by the first.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// The part sent back by the second.
let B = 0.7 - 0.4 / (1 + exp(-(T + u + 8) / 5));
// The balance of the first.
T' = (1361 / 4 * L * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// The difference between the two balances, and the unusual year.
u' = (1361 / 4 * L * (A - B) - 0.61 * 5.67e-8 * ((T + u + 273) ^ 4 - (T + 273) ^ 4)) / 10 - 2 * (t > 60) * (t < 61);
// Eighty years.
run 80;
// How much of the deviation is left after twenty years.
show "deviation after twenty years, in degrees" u;
// The temperature of the first Earth.
show "temperature" T;
```

In a deep valley the ball returns quickly. In a valley that is flattening out it lingers. With the light of today, in this model, an unusual year is forgotten in a little more than three years. With the light reduced by ten per cent eight are needed, and near the threshold the time grows without limit. The average temperature, meanwhile, has decreased by ten degrees without any sign of plunging.

The slowing down can be measured in a series of observations, in which every year resembles the preceding one more and more. In 2008 Vasilis Dakos and Marten Scheffer, with other colleagues, examined eight abrupt changes of the climate of the past and found it before each of them. The signal has two limits. It appears only when the system slowly approaches a threshold, and is silent when it is a disturbance that hurls it over the ridge. And a valley may become less deep, then return to what it was. The slowing down indicates that a defence is weakening, and does not fix a date.

## The same figure three times {#famiglia}

```figura nome=famiglia
Three systems of a different nature. In each of them the way out does not coincide with the way back.
```

| Aspect | The cards on the island | The greenhouse of the daisies | The Earth and the ice |
| --- | --- | --- | --- |
| The two states | Clean island, invaded island | Garden, desert | Temperate climate, frost |
| The loop that aggravates | Every machine struck strikes others | Fewer flowers, less shade for the flowers | More ice, less heat |
| The loop that restrains | The work of the crew | The competition between the colours | The heat emitted |
| Cause of the shift of the threshold | The number of men in the crew | The light of the star | The light of the Sun, the gases of the air |
| The way back | A much larger crew | A much weaker star | Millions of years of volcanoes |

The three columns have in common a mathematical form and little else. The form makes it possible to transfer some predictions: that the way back will require more than the way out, for example, and that near the threshold the system will slow down. It does not make it possible to transfer the values, nor to conclude that the Earth is ill. An analogy of this kind suggests what to look for. The work of finding it remains wholly to be done.

An Earth that has frozen at least twice was not protected by a regulator worthy of trust. It returned by a way that depends on the volcanoes, which have no relation to life, and which life passed through in some corner that had remained liquid. Whoever maintains that the Earth is homeostatic must give the word a meaning that comprises this as well. It is the element that the chapter adds to the question of the fourth part, and it must be accompanied by a clarification. The thresholds that are discussed today, those of the ice sheets of Greenland and of Antarctica, of the tropical forests and of the currents of the Atlantic, are different from that of Budyko, concern a warming and are much closer. They have the figure in common with it.

## A sea floor of urchins {#ricci}

Along the cold coasts of the Pacific there grow seaweeds as tall as trees, and sea urchins eat them. Otters eat the urchins. When the fur hunters reduced the otters to about a thousand, along many stretches the urchins multiplied, and where there had been a submerged wood bare rocks remained. The figure does not belong only to the climate.

```figura nome=ricci
The seaweed of a sea floor while the urchins increase and while they decrease.
```

```banco nome=ricci titolo="The same number of urchins" vista=time
// The seaweed of a sea floor, which grows and is grazed.

// The urchins, in units of the model.
param "urchins" H = 2 in 1..3;
// The seaweed at the beginning, ten is the most that the floor sustains.
param "seaweed at the beginning" v = 9 in 0.2..10;
// The seaweed.
state V = v;
// It grows as long as there is room, and the urchins eat more of it where it abounds, until they are sated.
V' = V * (1 - V / 10) - H * V ^ 2 / (1 + V ^ 2);
// Long enough for it to stop.
run 60;
// The seaweed at the end.
show "seaweed" V;
```

With two units of urchins a thick meadow is preserved, and stops at 7.3. A sparse one, starting from 1.5, is eaten down to 0.7. The number of urchins is the same, and it is the past that decides. In 2015 Scott Ling and many colleagues gathered the measurements of thirteen sea floors in eleven regions of the world. The urchins needed to destroy a submerged wood turned out to be about ten times as many as those below which the wood returns.

Another marine population teaches caution. The fishery of the Newfoundland cod, described in chapter 11, was closed in 1992 when a small part of them was left. The fish did not return, and a textbook of 2011 still cites them as a population that has not recovered. In 2024 the fishery was reopened, and in 2026 the Canadian experts judged the population to be in good condition again. Thirty-two years of waiting can be explained by a different valley, out of which something in the end pushed the ball. They can also be explained by a very slow return in the same valley. To those who were watching, for thirty years, the two cases looked the same.

## From the island to the Earth {#terra}

The ash of Typhon stayed in the sky for ten days, and the frost of the panes did the rest. On the Earth too volcanoes darken the Sun, and they do so above all with the droplets that form from their sulphur. Those of Pinatubo, in 1991, cooled the planet by about half a degree for a couple of years, and the valley was deep enough to bring it back.

```figura nome=isola_17
The seventeenth loop of the island, the ash, and what answers to it on the Earth.
```

The volcano that cools in a year warms over millions of years, with the gas that the rocks covered by ice no longer consume. Bryum went through the whole story in forty days, and came out of it with a green patch as wide as a hand. From a similar patch, in some sea that had remained open, all animals and all plants descend. That the patch remained is a fact. That it had to remain is not written in any of the equations of this chapter.

Whoever wishes to repeat the story for six billion years can do so in the *Planetary laboratory*, which brings together the equations of the fourth part. With volcanoes and rocks, without any inhabitant, the planet remains habitable from beginning to end. When microbes that hasten the wearing of the stones are added it freezes many times, and the habitable time is reduced to less than half. When the volcanoes are doubled the same microbes leave almost no trace.

```laboratorio nome=planet
Volcanoes, rocks, ice, microbes and daisies. The story of a planet chosen by the reader, from the birth of the star to the present day and beyond.
```

## The three doors {#porte}

On the thirty-eighth day the sky cleared. Bryum was white to the ridge, and the sun slid over it without entering. Alnus had stopped looking at the thermometer. He was watching the stove, whose gas had for a week found no stones left to consume it. On the thirty-ninth day, towards noon, a slab of ice came away from the pane, and an hour later there was none left. In the evening it was hotter inside the greenhouse than in the kitchens.

On the fortieth day the doors were opened. In Hedera everything was dead. In Bellis the daisies were alive, and almost all of them white. In Bryum the mosses were blackened, except for a green patch as wide as a hand, behind the stove. The clerk Cyperus took the three registers and asked which he was to carry to the archive. The steward Ilex replied that he would carry all three, and that from that day on it would always be done so.

Then he returned to his room. The engine had turned for forty days at its usual speed, the tanks were at their level, the lamps of the paths had stopped, the Thymus had discovered two cards. He took the register of offices and opened it at the line that had been left blank.

## Exercises {#esercizi}

### Exercise: The planet without ice {#senza_ghiaccio}

A planet receives the same light as the Earth and has neither ice nor clouds. It always sends back three tenths of the light and emits heat as $0.61 \, \sigma T^4$. Calculate the temperature of equilibrium, and calculate it again when the light decreases by eleven per cent. Compare the variation with that of the Earth of this chapter, which with the same decrease passes from fifteen to forty-six degrees below zero.

```suggerimento
At equilibrium $\frac{1361}{4} \cdot 0.7 = 0.61 \cdot 5.67 \cdot 10^{-8} \, T^4$, with the temperature in kelvins.
```

```suggerimento
The temperature is proportional to the fourth root of the light, and $0.89^{1/4} = 0.971$.
```

```risposta
The left-hand side is 238 watts for each square metre, and one obtains $T^4 = 6.89 \cdot 10^9$, that is $T = 288$ kelvins, fifteen degrees. It is the same temperature as that of the Earth, and by the thermometers the two planets would be indistinguishable.

With eleven per cent less light the temperature is $288 \cdot 0.971 = 279.8$ kelvins, that is a little less than seven degrees. The decrease is eight degrees, against the sixty-one of the Earth with the ice.

The first planet responds in proportion to the disturbance and returns when it ceases. In the second the greater part of the variation is produced by the loop of the ice, and remains even when the disturbance has ceased. The difference between the two was not in the temperature. It was in what each would have done if the temperature had changed.
```

### Exercise: Reading a return {#leggere}

An instrument measures the average temperature of two planets after a disturbance of two degrees. In the first the deviation after one year is 1.48 degrees, after two 1.10, after three 0.81. In the second it is 1.78, 1.58 and 1.41. Determine for each the time in which the deviation is reduced by a factor $e$. Say which of the two is closer to a threshold, and what cannot be concluded from these measurements.

```suggerimento
If the deviation decreases as $e^{-t/\tau}$, the ratio between two successive values is $e^{-1/\tau}$.
```

```suggerimento
For the first planet the ratio is 0.74, for the second 0.89.
```

```risposta
Of its own deviation the first planet keeps 74 hundredths every year, the second 89. From each of the two ratios a time is obtained, $\tau = -1/\ln 0.74 = 3.3$ years for the first and $\tau = -1/\ln 0.89 = 8.6$ years for the second.

If the two planets have the same capacity to retain heat, the second lies in a flatter valley, and in the model of the chapter this happens when the light is reduced by about ten per cent. It is therefore nearer to the threshold.

It cannot be concluded that it is about to change, since the measurements do not say whether the valley is still flattening out. Nor can it be excluded that the second planet merely has a deeper sea, which would make the return slow without any threshold. A time of return, by itself, describes the planet as it is. To distinguish the two cases one must see whether that time *changes*.
```

### Exercise: Seven hundredths and twelve hundredths {#dodici}

With seven per cent less light the Earth of the program grows cooler and remains temperate. Bring the decrease to twelve per cent. The rest must remain unchanged.

```inizio
// The Earth under a Sun seven per cent weaker.

// The temperature, which starts from that of today.
state T = 14.6;
// The part of the light sent back.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// This line must be corrected: the number after 1361 / 4 is the light of the Sun.
T' = (1361 / 4 * 0.93 * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// Two centuries.
run 200;
// The temperature at the end.
show "temperature" T;
```

```soluzione confronta=andamento
// The Earth under a Sun twelve per cent weaker, which leads it to the frost.

// The temperature, which starts from that of today.
state T = 14.6;
// The part of the light sent back.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// The light is eighty-eight per cent of the present one.
T' = (1361 / 4 * 0.88 * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// Two centuries.
run 200;
// The temperature at the end.
show "temperature" T;
```

```suggerimento
The temperature must fall below forty degrees below zero, after having lingered for some decades.
```

```sbagliata
state T = 14.6;
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
T' = (1361 / 4 * 0.9 * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
run 200;
show "temperature" T;
```

### Exercise: The disorder that is needed {#disordine}

In the program the climate receives only the rhythm of the orbit, and stays warm. Add the disorder with a strength of 0.3. The rest must remain unchanged.

```inizio
// A climate with two states, subjected to the rhythm alone.

// The state of the climate.
state x = 1;
// The disorder, sum of three waves.
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
// This line must be corrected: the number that multiplies n is the strength of the disorder.
x' = x - x ^ 3 + 0.25 * cos(2 * pi * t / 100) + 0 * n;
// Two hundred and fifty thousand years.
run 250;
// The state at the end.
show "state at the end" x;
```

```soluzione confronta=andamento
// A climate with two states, which the disorder makes sensitive to the rhythm.

// The state of the climate.
state x = 1;
// The disorder, sum of three waves.
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
// The rhythm and the disorder together.
x' = x - x ^ 3 + 0.25 * cos(2 * pi * t / 100) + 0.3 * n;
// Two hundred and fifty thousand years.
run 250;
// The state at the end.
show "state at the end" x;
```

```suggerimento
The climate must pass from one state to the other at every half period, that is every fifty thousand years or so.
```

```sbagliata
state x = 1;
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
x' = x - x ^ 3 + 0.25 * cos(2 * pi * t / 100) + 0.1 * n;
run 250;
show "state at the end" x;
```

## Further reading {#letture}

- M. I. Budyko, *The Effect of Solar Radiation Variations on the Climate of the Earth*, “Tellus” 21 (1969), pp. 611-619; W. D. Sellers, *A Global Climatic Model Based on the Energy Balance of the Earth-Atmosphere System*, “Journal of Applied Meteorology” 8 (1969), pp. 392-400.
- G. Nicolis, I. Prigogine, *Exploring Complexity. An Introduction*, W. H. Freeman, New York 1989, chapter 6. The equation of the balance and the effect of the fluctuations.
- P. F. Hoffman, A. J. Kaufman, G. P. Halverson, D. P. Schrag, *A Neoproterozoic Snowball Earth*, “Science” 281 (1998), pp. 1342-1346.
- R. T. Pierrehumbert, *Climate Dynamics of a Hard Snowball Earth*, “Journal of Geophysical Research” 110 (2005), D01111.
- R. Benzi, G. Parisi, A. Sutera, A. Vulpiani, *Stochastic Resonance in Climatic Change*, “Tellus” 34 (1982), pp. 10-16; C. Nicolis, *Stochastic Aspects of Climatic Transitions. Response to a Periodic Forcing*, ibid., pp. 1-9.
- V. Dakos and others, *Slowing Down as an Early Warning Signal for Abrupt Climate Change*, “Proceedings of the National Academy of Sciences” 105 (2008), pp. 14308-14312.
- T. Tyrrell, *On Gaia*, Princeton University Press, Princeton 2013, chapter 8.
- S. D. Ling and others, *Global Regime Shift Dynamics of Catastrophic Sea Urchin Overgrazing*, “Philosophical Transactions of the Royal Society B” 370 (2015), 20130269.
- R. M. May, *Thresholds and Breakpoints in Ecosystems with a Multiplicity of Stable States*, “Nature” 269 (1977), pp. 471-477. The grazing model.
- *Assessment of the Northern Cod (Gadus morhua) Stock in NAFO Divisions 2J3KL in 2025*, Fisheries and Oceans Canada, research document 2026/026. The textbook of 2011 is M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland, p. 487.
