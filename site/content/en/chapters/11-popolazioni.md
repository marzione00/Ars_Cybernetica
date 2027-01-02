---
sottotitolo: Chronicles of Themis · The Nereids
apertura: On the day of the first ash the mail boat did not arrive. Laurus the cook worked out that the stores would last six weeks, looked towards the islets, where some goats could be seen grazing, and asked what harvest that pasture could sustain.
copertina: nereidi
---

## Friday 13 November {#venerdi}

Friday 13 November of the year 2026: a date was the title of the article, and the journal *Science* published it on 4 November 1960. The first author was Heinz von Foerster, a physicist from Vienna who had edited the proceedings of the conferences from which cybernetics was born and who directed a laboratory of biological computers in Illinois. With Patricia Mora and Lawrence Amiot he had collected the estimates of the inhabitants of the Earth over the last two millennia, and had drawn a curve through them. The curve became infinite on that day.

The date was partly a joke, because von Foerster’s birthday fell on 13 November, and the uncertainty declared exceeded five years. The calculation was serious. In a population that doubles at regular intervals every individual always contributes in the same way, whatever the number of the others. The inhabitants of the Earth had done more: every doubling had taken about half the time of the one before, as if being many had made each more able to survive. A quantity that grows the faster the larger it is possesses a positive feedback, and a positive feedback left to itself reaches infinity in a finite time.

```figura nome=venerdi
The inhabitants of the Earth and the formula of von Foerster, Mora and Amiot. The estimates before 1950 are the usual ones, the others are those of the United Nations.
```

For thirty years the formula was an excellent guide. For 1990 it gave 5.0 billion people, and 5.3 were counted. In the meantime something had happened that it could not contain. In 1963 the population was increasing by 2.3% a year, and since then the rate has decreased almost without interruption. In 2026 it had fallen below 1%, and 13 November went by with about 8.3 billion inhabitants. The United Nations foresee a maximum of a little more than ten billion in the last decades of the century.

Demographers attribute the slowing down to families, which have fewer children and have them later. Among animals and plants nobody decides to have fewer, and yet no species has ever covered the Earth. A bacterium that divided every twenty minutes, with unlimited food and room, would exceed its weight in less than two days. The ecology of populations studies what prevents it.

## The register of the goats {#registro}

Ten goats, thirty years before, had been left by a passing crew on Galatea, the largest of the Nereids, the fifty islets scattered around Themis. The clerk Cyperus had the count of them, because every four years somebody went to make it. They had become 45, then 154, then 303. From the twentieth year about four hundred had always been counted.

Laurus observed that ten goats had produced four hundred, and that four hundred would therefore produce sixteen thousand. The steward Ilex pointed out that in the last ten years they had produced none.

```banco nome=capre titolo="The goats of Galatea" vista=time
// The goats of an islet where the grass is enough for four hundred.

// How many more goats for each one, in a year, when grass is plentiful.
param "rate of growth" r = 0.4 in 0..1;
// The goats for which there is grass.
param "room on the islet" K = 400 in 50..800;
// The ten goats left by the crew.
state N = 10;
// The rate falls as the room is taken, and is zero when it is full.
N' = r * N * (1 - N / K);
// Thirty years.
run 30;
// The count at the end.
show "goats" N;
```

In the first years the curve is that of a growth without brakes. The goats increase by 40% a year, and the births grow in proportion to their number. Half way up the increase is greatest. Then every goat finds less grass, the kids that survive are few, and the curve bends. The “Phases” view shows the two points at which the speed vanishes: at zero goats the equilibrium is unstable, and a few animals are enough to move away from it; at four hundred it is stable. The number 400, which ecologists call the *carrying capacity*, is for the islet what the sixteen turns are for the engine of Themis.

## Verhulst’s calculation {#belgio}

The curve has a history of things forgotten. In 1838 Pierre-François Verhulst, a mathematician of Brussels, was looking for a way to correct Malthus, according to whom populations grow like a capital at compound interest until hunger stops them. Verhulst supposed that the obstacle acted from the very beginning, and with a force proportional to the number of the inhabitants. A few years later he gave the curve the name of *logistic*, and used it to calculate the greatest population of Belgium. He obtained first 6.6 million, then 9.4. Today the Belgians are more than eleven million. The work was forgotten for three quarters of a century.

In 1920 two statisticians of Baltimore, Raymond Pearl and Lowell Reed, found it again without knowing it. They fitted it to the thirteen censuses of the United States taken up to 1910, and drew from it a limit of 197 million people.

```figura nome=censimenti
The curve of Pearl and Reed and the censuses of the United States. The curve is that of the article of 1920, without any retouching.
```

For forty years the forecast was excellent. For 1950 it predicted 149 million inhabitants, and 151 were counted. In 1967 the limit was passed, and in 2020 the inhabitants were 331 million. To establish a limit the curve must suppose that the resources and the way of using them remain the same; the room available depends instead on farm machinery, on fertilisers, on trade and on those who arrive from other countries, and a census of 1910 contained no trace of these. A curve can describe the past well, and contain a hypothesis that the future will belie.

```calcolo titolo="The logistic curve"
On the islet there is room for 400 goats, and each of them, when grass is plentiful, adds 0.4 a year. Ten goats add almost four. Two hundred add forty. Three hundred and ninety, which are almost twice as many, again add almost four. Ten goats with all the room free and 390 with ten free places grow by the same quantity. In the first case the goats are wanting, in the second the places, and to the reckoning it does not matter which of the two is wanting.

Let $N$ be the number of the animals, $r$ the rate of growth when they are few, $K$ the room available. The three cases are contained in the equation

$$N' = r N \left(1 - \frac{N}{K}\right)$$

where the first factor counts the animals and the bracket the free part of the room. The velocity is greatest when the two balance, for $N = K/2$, and is $r K / 4$. With $r = 0.4$ and $K = 400$ these are the 40 goats a year already found. The solution is

$$N(t) = \frac{K}{1 + \left(\frac{K}{N_0} - 1\right) e^{-r t}}$$

Beginning from $N_0 = 10$ the first term of the denominator is 39, the number of free places for every goat present. After eight years one has $400 / (1 + 39 \, e^{-3.2}) \approx 154$.

The reader has already met the same equation. In chapter 6 the share $x$ of machines struck by a card follows $x' = \beta x (1 - x) - \delta x$, which can be written $r x (1 - x / K)$ with $r = \beta - \delta$ and $K = 1 - \delta / \beta$. To the goat there corresponds the machine struck, to the free place the one still untouched. A contagion and a herd grow in the same way, and stop for the same reason.
```

## Circular causes {#limite}

At the first of the New York conferences devoted to feedback, in March 1946, beside Norbert Wiener, Warren McCulloch and John von Neumann there sat an English ecologist who taught at Yale. In the autumn George Evelyn Hutchinson presented to a twin conference a paper entitled *Circular Causal Systems in Ecology*. In it he maintained that a group of organisms can last only if its actions on the environment come back to it and correct it. He distinguished two ways of studying such loops: one can follow a substance, such as carbon, in its passage through living things, air and rocks, or one can count the individuals. The first way is that of the fourth part of Ars Cybernetica, the second that of the pages that the reader has in front of him.

The loop of the goats is seen better by separating the births from the deaths.

```figura nome=affollamento
Births and deaths for each goat in a year, against the number of the goats. The crossing of the two lines is the number to which the herd returns.
```

When the goats are few the births prevail, when they are too many the deaths prevail. The number returns to the crossing from both sides, and for this reason ecologists say that the two lines *regulate* the population. A harder winter kills the same share of animals whatever the crowding. It helps to *determine* the number, because it moves the crossing, and by itself it could not maintain it: with two horizontal lines there would be no crossing, and the herd would grow or die out.

The distinction has occupied ecologists for decades, because in nature the two things present themselves together. To separate them an experiment is needed. On the small island of Mandarte, off the western coast of Canada, there lives a population of song sparrows whose individuals can all be recognised by a coloured ring. When the pairs are many a female rears a quarter of the young that she rears when they are few. In the spring of 1985 Peter Arcese and James Smith gave food to sixteen of the seventy-two pairs, and those that were fed reared many more than the others, which inhabited the same island in the same season. What held the population back was therefore the food that the sparrows took from one another.

## The sustainable harvest {#prelievo}

Laurus wanted a number. Cyperus gave it to him by means of the curve. The herd of Galatea grows by forty goats a year at most, and does so when it contains two hundred of them. A harvest of thirty-six, with a small margin, could have gone on indefinitely.

```figura nome=prelievo
The yearly gain of the herd against the number of the goats, and two rules for the harvest. Where the line of the harvest cuts the curve the number stays constant.
```

```banco nome=prelievo titolo="Fixed quota and proportional quota" vista=time
// Two equal herds, from which goats are taken by two rules, and a hard winter in the tenth year.

// How many goats are taken every year from the first herd, whatever their number.
param "fixed quota" q = 36 in 0..60;
// Which part of those present is taken every year from the second.
param "part taken" f = 0.2 in 0..0.6;
// Which part of the two herds dies in the hard winter.
param "deaths in the winter" w = 0.5 in 0..0.9;
// The first herd, at its equilibrium.
state A = 263;
// The second, at its own.
state B = 200;
// The winter lasts six months, and strikes the two herds in the same way.
let g = 2 * log(1 - w) * (t >= 10) * (t < 10.5);
// The quota is taken as long as a goat remains.
A' = 0.4 * A * (1 - A / 400) - q * (A > 1) + g * A;
// The part falls when the goats fall.
B' = 0.4 * B * (1 - B / 400) - f * B + g * B;
// Sixty years.
run 60;
// The goats left with the fixed quota.
show "goats with the fixed quota" A;
// Those left with the part.
show "goats with the part" B;
```

Without hard winters both herds last, and give 36 and 40 goats a year. With a winter that kills half of them the second returns in some fifteen years close to its previous value. The first falls to 132, below the point at which the quota exceeds the gain, and from then on the harvest exceeds the births every year. It dies out twenty-two years later, when the memory of the winter has been lost. With the quota brought to thirty-five it is saved.

A fixed quota acts without any measure of the state. In terms of regulation it is an open chain, which always imposes the same action on the herd while the herd changes. A proportional quota closes the loop, because the measure of the herd is contained in the harvest. Laurus, who was responsible for the kitchens, objected that in this way the meat available could not be known in advance. The observation was right. A regulator moves uncertainty from one quantity to another, and somebody must take it in.

```calcolo titolo="The safety margin"
With a quota of 35 goats a year the herd is maintained at 271. A winter kills half of it, and 135 are left. The quota that is taken corresponds to the growth of 129 goats, the herd has a few more, and slowly it rises again. Let the quota be raised to 36. The herd is maintained at 263, the winter leaves 132 of them, and the taking would require 137. The following year they have decreased further, and the same quota that for years had done no damage brings them to zero.

A fixed taking $q$ is in equilibrium where $r N (1 - N/K) = q$. The two solutions are

$$N_{\pm} = \frac{K}{2} \left(1 \pm \sqrt{1 - \frac{q}{q_{\max}}}\right), \qquad q_{\max} = \frac{r K}{4}$$

The smaller is a threshold, the greater a stable equilibrium. With $q = 36$ and $q_{\max} = 40$ they are precisely 137 and 263 goats. The herd withstands the sudden loss of a half if $N_{+} / 2 \geq N_{-}$, that is, if the root is at least $1/3$. It follows that

$$q \leq \frac{8}{9} \, q_{\max}$$

and for Galatea $q \leq 35.6$. Between a safe quota and a ruinous one there is less than one goat. The closer the quota is to the maximum, the closer the two solutions are to each other, and the slighter is the disturbance that is enough to cross the threshold. Whoever observes the herd in the mild years sees nothing of all this, because the threshold shows itself only when it has been crossed.
```

The Atlantic cod, off Newfoundland, was managed for years with a fixed quota. The 266,000 tonnes allowed every year between 1984 and 1988 derived from excessive estimates of the population; when the researchers noticed it they proposed halving them, and the government reduced them by little. The breeding fish, which in 1962 weighed 1.6 million tonnes in all, in 1992 weighed twenty-two thousand. The fishery was closed on 2 July of that year. The closure was to last two years, and was prolonged for decades. Chapter 17 tells the sequel.

## The delay of regulation {#ritardo}

In an Australian cage, in the 1950s, the entomologist Alexander Nicholson bred the fly that infests sheep. He gave the adults all the food they wanted, and the larvae fifty grams a day. The flies became thousands and laid an enormous quantity of eggs; the larvae contended for the food and almost all of them died; a couple of weeks later the adults were growing old, and nobody replaced them. The few that remained laid few eggs, the larvae had enough to eat, and the cage filled up again.

```banco nome=mosche titolo="Two forms of crowding" vista=time
// The flies of a cage, in thousands, when food is short for the larvae and when it is short for the adults too.

// How scarce the food of the adults becomes as their number grows: zero if they always have as much as they want.
param "scarcity of the adults’ food" m = 0 in 0..1;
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
// Down to the last.
d' = (c - d) * 4 / 14;
// The new adults, less those that die, fifteen in a hundred every day.
A' = d - 0.15 * A;
// More than a year.
run 400;
// The flies at the end.
show "thousands of flies" A;
```

On the bench the flies swing between 1.5 and 4 thousand, with a peak every five weeks, while nothing changes outside the cage. The correction has the right sign, and arrives when the adults that provoked it are already dead. Nicholson made the food of the adults scarce as well. A fly that eats little lays fewer eggs at once, and the correction comes before the larvae. The oscillations ceased. The slider does the same, and at 0.5 the number settles.

Hutchinson had foreseen the phenomenon in the paper of 1946. He took Verhulst’s equation and supposed that today’s growth answered to the number of some time before. Grass that has been eaten, for example, may take years to grow again, and a goat born this year finds the pasture left by the goats of that time.

```figura nome=altalena
The same islet with three different speeds of the grass. The room is always for 400 goats.
```

```banco nome=ritardo titolo="The pasture of some years before" vista=time
// Goats whose growth answers to the number that they were some years before.

// How many years the grass takes to grow again.
param "years of delay" d = 5 in 0..6;
// How many more goats for each one, in a year, when grass is plentiful.
param "rate of growth" r = 0.4 in 0..1;
// A herd that is still small.
state N = 40;
// The grass available depends on the goats of that time.
N' = r * N * (1 - past(N, d) / 400);
// More than a century.
run 120;
// The goats at the end.
show "goats" N;
```

With three years of delay the herd reaches 589 goats and settles at the limit after a few oscillations. With five years the oscillations go on, and take the herd from 1,160 goats to 27 every twenty-two years. Neither case requires a winter, a hunter or a disease. Whoever went to count the goats in any given year would find a number very far from four hundred, and might conclude that the islet has no limit at all.

```avanzato titolo="The tolerable delay"
A herd counts a hundred goats more than it should. Missing births and deaths take away forty a year, as long as to the grass there appear to be a hundred too many. If the news is one year old, when the first correction of it arrives the excess has fallen to sixty, and the action is relaxed in time. If it is five years old forty goats a year go on being taken away for five years. Two hundred have been taken away, and a hundred are missing. Two and a half years later a hundred and fifty are missing. The deviation has changed its sign and has grown.

In general let a population grow at the rate $r$, and feel its own number with a delay $\tau$. Near the equilibrium the deviation $n$ follows

$$n'(t) = -r \, n(t - \tau)$$

Looking for solutions $e^{\lambda t}$ one obtains $\lambda = -r e^{-\lambda \tau}$. The equation has real solutions only if $r \tau \leq 1/e \approx 0.37$, and in that case the number reaches its equilibrium without going beyond it. With $\lambda = i \omega$ one finds the border between the oscillations that die out and those that last, $\omega = r$ and $\omega \tau = \pi / 2$. The delay is tolerated as long as $r \tau < 1.57$.

It is the product that counts, and neither of the two factors by itself. A population that answers quickly can bear only short delays, and the condition recalls that of Maxwell. With $r = 0.4$ the two borders fall at a little less than a year and at 3.9 years, and the five years of the example are beyond both. The second border is found in a note to Hutchinson’s paper, which attributes the calculation to the chemist Lars Onsager.

The equation holds near the equilibrium, and does not know that the animals cannot be fewer than zero. In the complete model the oscillations beyond the border grow and then settle, because the herd cannot become negative.
```

In August 1944 the United States Coast Guard took twenty-nine reindeer to St Matthew Island, in the Bering Sea, uninhabited, without wolves and covered with lichens.

```figura nome=renne
The counts of the reindeer on St Matthew Island. Each mark of the scale is ten times the one before, and a growth at a constant rate appears as a straight line.
```

In 1963 David Klein counted about six thousand of them, and found the lichens consumed and the animals thin. Three years later forty-two were left. The story has been told for decades as the perfect example of a limit that was passed. In 2005 three researchers took up the data again, and showed that hunger alone is not enough to explain so rapid a fall: the winter between 1963 and 1964 had been among the snowiest and windiest ever recorded in that sea. The exhausted pasture made the reindeer unable to get through it, and the winter did the rest. Without the hunger few of them would have died, and without the winter the decrease would have lasted for years.

In many insects and in many annual plants the delay is unavoidable, because one generation dies before the next one hatches. This year’s number depends on last year’s, and the correction always arrives a year late. In 1974 Robert May, an Australian physicist who had gone over to ecology, studied what follows from this.

```figura nome=diramazioni
The values between which a population with one generation a year moves, after a long time has passed. The rule is the one that William Ricker proposed for salmon.
```

A rule of one line produces equilibrium, alternation or disorder according to a single number, the speed with which the animals multiply. Until then, faced with an irregular count, the ecologist looked for the cause in the weather. Since then he has had to consider also the possibility that the irregularity comes from the population itself.

```laboratorio nome=insula
In the laboratory one introduces goats on an island covered with grass, waits for the herd to come to a stop, then looks for the greatest harvest that it can bear. The experiment on the reindeer of St Matthew leads through the steps.
```

## Allee’s threshold {#berte}

Shearwaters nested on the fourth of the Nereids. Laurus proposed to collect their eggs, and to leave the goats in peace. Silene, the doctor, showed him the register of the fifth. Ninety pairs were counted there when Cyperus had begun to write, sixty some years later, then twenty, then none. Nobody had touched them.

In all the cases so far one animal less made life easier for the others. The zoologist Warder Clyde Allee devoted his career to the opposite case. In the 1930s he showed that goldfish put into water poisoned with colloidal silver survive longer in a group than alone, because the slime of all of them binds a larger part of the poison. A herd defends itself better than an individual, an isolated flower receives little pollen, and two animals alone in a forest may never meet. Below a certain number every loss makes the next one more likely. Ecologists speak of it as the *Allee effect*, and for a cyberneticist it is a positive feedback.

```figura nome=colonia
The pairs gained or lost in a year by a colony of shearwaters. Where the line is above the axis the colony increases, where it is below it decreases.
```

```banco nome=berte titolo="A colony and its gulls" vista=phase
// Shearwaters that nest on an islet, and gulls that take their chicks.

// How many pairs there are at the beginning.
param "pairs at the beginning" n = 100 in 10..1000;
// How many chicks the gulls can take, when nests are plentiful.
param "appetite of the gulls" g = 30 in 0..70;
// The pairs of the colony.
state N = n;
// The growth with a thousand places for the nests, less what is taken by the gulls, which are soon full.
N' = 0.2 * N * (1 - N / 1000) - g * N / (N + 50);
// Sixty years.
run 60;
// The change at the beginning: negative below the threshold.
show "change in the first year" 0.2 * n * (1 - n / 1000) - g * n / (n + 50);
// The pairs at the end.
show "pairs" N;
```

The gulls of the islet are always the same, and they eat until they are full. Divided among eight hundred nests their hunger goes almost unnoticed, divided among a hundred it empties them. With 125 pairs the colony is saved and approaches 829. With 115 it vanishes in thirty-five years. With more gulls the threshold rises and the equilibrium falls. At 55 the two points are about to meet, and just beyond it no number of pairs is left that can last. Chapter 17 will find the same drawing again on a sea floor and in the climate.

A single colony of passenger pigeons, in 1871, held 136 million of them, according to the estimates. It was in Wisconsin. Trade killed them by the hundred million. Towards 1890 a few thousand were left, a number that would be plentiful for many species, and hunting no longer paid. They went on decreasing. The last one died in the Cincinnati zoo on 1 September 1914. It is the case most often quoted, and many ornithologists hold that the survivors were too few to nest, because the species defended itself from predators by glutting them; others observe that the hunters had destroyed almost all the broods of the last twenty years, and that the pigeons died out of old age. The test that would decide between the two explanations can no longer be made.

## Extinction by chance {#caso}

A herd of twenty goats is made of twenty goats. In one year only males may be born, and in another a landslide may fall on the group that was asleep. The curves drawn so far treat animals like a liquid.

The heath hen, a bird of the eastern coast of the United States, was once so common that servants, it is told, asked not to be given it for dinner more than a few times a week. At the end of the nineteenth century it survived only on the island of Martha’s Vineyard. In 1908, when there were fifty of them, a reserve was created, and hunting was forbidden.

```figura nome=tetraoni
The heath hens of Martha’s Vineyard. Each mark of the scale is ten times the one before.
```

A population of two thousand animals, protected and increasing, vanished in sixteen years through a series of events that taken one at a time would not have been of great importance: a fire, a winter, some passing birds of prey, a disease of poultry, an unfavourable number of males. Each arrived when the one before had reduced the number of the birds. The more the number was reduced, the more the next event counted.

```banco nome=branchi titolo="A hundred islets, one century" vista=flocks
// A hundred equal herds on a hundred distant islets, followed for a century with the births counted one by one.

// The goats for which there is grass on each islet, and those that are there at the beginning.
param "room on each islet" K = 20 in 5..100;
// How much the good and the bad years differ.
param "irregularity of the years" s = 0.3 in 0..1;
// The hundred herds.
let F = flocks(100, K, 0.4, K, s);
// The share of those that vanish.
show "herds that vanished" vanished(F);
// How many goats the others have on average.
show "goats in the herds left" heads(F);
```

On average every herd would have the resources to last indefinitely. With forty places one or two in a hundred vanish in a century, with twenty one in five, with ten three out of four. The difference is due to chance, and chance weighs the more the fewer the animals are. If the years were all alike, two in a hundred of the herds of twenty would vanish, and with very irregular years three out of four. A mean value, however accurate, does not contain this information. Laurus, having read the result, crossed off the list the seven islets that held fewer than forty goats.

## A population of populations {#arcipelago}

The butterflies of the Nereids lived on about two thirds of the islets, in colonies of a few dozen. Cyperus had the lists of many years. The number of the islets inhabited changed little, and the names changed all the time. If every small herd is destined to vanish, a species that lives only in small herds ought to vanish too. The butterflies proved the contrary.

```figura nome=farfalle
Twelve of the Nereids. The islets where the butterflies live are in light green, those covered by the ash in red.
```

In 1969 Richard Levins, who was concerned with insects harmful to crops, proposed counting the fields instead of the insects. A field may be infested or free. One that is infested becomes free at a certain rate, because the colony dies; one that is free is reached the more often the more infested fields there are from which the insects can arrive. The equation is still Verhulst’s, with colonies in place of animals, and it is identical to that of contagion. Levins called the whole of the fields a *metapopulation*. A species can last for centuries without any of its colonies having lasted more than a few years.

```banco nome=arcipelago titolo="The dynamics of an archipelago" vista=archipelago
// The butterflies of the Nereids: islets that are reached, islets that are emptied, islets that are lost.

// How often an empty islet would be reached in a year, if all the others were inhabited.
param "rate of the arrivals" c = 0.3 in 0..1;
// How often the colony of an islet vanishes in a year.
param "rate of the disappearances" e = 0.1 in 0..0.5;
// The part of the islets on which nobody can live any more.
param "islets lost" w = 0 in 0..0.9;
// Two centuries of the archipelago.
let I = islets(50, c, e, w);
// The share of the islets inhabited in the last fifty years.
show "islets inhabited" peopled(I);
```

With the values of the bench the islets inhabited are on average two out of three. When three in ten are lost the share falls to one third. When half of them are lost there remain twenty-five islets in perfect condition, and within two centuries the archipelago empties altogether in about four cases out of ten. Each of the twenty-five has stayed as it was. What has diminished is the number of those from which somebody could arrive.

```figura nome=perduti
The share of the islets inhabited against that of the islets lost. The circles are means of six archipelagos of a hundred islets.
```

```calcolo titolo="The survival threshold"
A family of butterflies lasts on average ten years on an islet, and every year makes 0.3 attempts to found another. In the whole of its life it makes three. For the number of families to be maintained one of the three must succeed, and an attempt succeeds only if it reaches an empty islet. At equilibrium, therefore, one islet in three must be empty. Of a hundred there are 67 inhabited and 33 empty.

Somebody proposes to give over to another use the thirty-three empty ones, in which no butterfly is to be seen. The inhabited ones would remain untouched. None of the attempts, however, would succeed any more, until the disappearance of one family after another had freed thirty-three islets again. There would remain 34 inhabited. By taking away what was empty one has halved what was full.

Let $p$ be the share of islets that are inhabited and $w$ that of the lost ones. The empty ones that can be reached are $1 - w - p$, and

$$p' = c \, p \, (1 - w - p) - e \, p$$

The equilibrium is $p^* = 1 - w - e/c$. The empty ones are $e / c$, whatever the number of the lost. The species lasts as long as $1 - w > e/c$, that is, as long as the islets that remain are more than those that were empty when none had yet been lost. With $c = 0.3$ and $e = 0.1$ more than a third of them is needed.

The rule can be applied without knowing $c$ and $e$, because it is enough to count the empty islets. Places that are suitable and uninhabited seem superfluous. Their number measures the least that the species needs.
```

An orange butterfly lives in the Åland Islands, between Sweden and Finland, and it is the case best studied. Since 1991 Ilkka Hanski and his students have visited about four thousand dry meadows: in one year the butterfly occupies from six to eight hundred of them, abandons about a hundred and reaches as many. In 1988 Russell Lande applied a similar model to the spotted owl of the western forests of the United States, and calculated that the species would die out if the old forest fell below a fifth of the territory.

It is worth noting who makes use of the equation. Whoever defends a network of machines wants the share $p$ to vanish, and protects the machines so that they are lost to the card. Whoever defends a butterfly wants the contrary, and must prevent the meadows from being taken from it. The calculation is the same, and Levins had conceived it to exterminate insects.

## A road, a herd, a planet {#paragone}

In October 1986, between the university and the national laboratory of Berkeley, less than four hundred metres apart, transmission suddenly fell from 32,000 bits a second to 40. A network of computers too has a carrying capacity. Every program that transmits increases little by little the quantity of data that it sends, and all together they fill the cable; the messages that did not arrive were sent again, and the copies occupied the cable as much as the originals. The volume of the transmissions increased as that of the successful ones diminished. Van Jacobson corrected the programs so that each would halve its own speed at every message lost and afterwards raise it again slowly. Since then millions of machines have shared the cables of the world without any of them knowing the others, and without there being an authority charged with assigning the parts.

| Aspect | A herd | A network of computers | The inhabitants of a planet |
| --- | --- | --- | --- |
| Quantity that grows | The animals | The data on their way | All living matter |
| Limiting resource | The grass | The capacity of the cable | Light, water, the scarce elements |
| Signal of the excess | Hunger | The loss of a message | The scarcity of nourishment |
| Origin of the oscillations | The grass, which grows again slowly | The queues, which hide the delay | The substances that come back into circulation after centuries |
| Positive feedback | Below Allee’s threshold | In the repetition of the lost messages | To be established case by case |
| Origin of the rule | Natural selection | A design | No choice |

The most important difference concerns the signal. In the network the loss of a message was interpreted as a warning by somebody who wanted to share the cable. In the herd hunger warns of nothing, and acts by killing. The number of the goats is maintained thanks to those that do not survive, and a regulation can be excellent for the herd and dreadful for each of the goats.

A second limit concerns $K$. An engineer knows the capacity of the cable, and can read it on a label. The capacity of an islet is obtained only from the goats that have lived there, and it changes with the rains, with the other species and with the goats themselves. Pearl and Reed mistook a value drawn from the past for a property of the place.

## From the island to the Earth {#terra}

```figura nome=isola_11
The eleventh loop of the island, the Nereids, and what answers to it on the Earth.
```

The growth of every species ends against a limit, and from this elementary fact the theory of Gaia begins. A population that could grow without end would have no relation with the environment. One that stops has exhausted a resource, or has saturated the environment with its own waste. Living things are therefore always, and of necessity, so numerous as to modify the place in which they live. It remains to be established what the modification does to whoever produced it, and chapters 14 to 17 examine this for the air, the temperature and the rocks.

Hutchinson had carried the argument as far as the planet. In the same paper of 1946 he described the sea as an enormous buffer of carbon dioxide, and photosynthesis as a second loop that works beside the first. Some maintained that the coal burnt by the factories was accumulating in the air; he concluded that the regulating mechanisms of the carbon cycle were able to cope with it. At that time carbon dioxide was about 310 parts per million, and in 2024 it had passed 420. The loops that Hutchinson described exist, and have absorbed about half of what has been emitted. The other half has stayed in the air, because the rocks and the deep sea answer over centuries and millennia to a disturbance that has lasted for decades.

The error contains almost the whole chapter. To find a negative feedback does not exempt one from asking with what delay it acts, within what limits, and what happens below the threshold. A planet provided with regulators can behave for some centuries as if it had none.

## Three lines for the cook {#decisione}

In the evening Cyperus handed Laurus a sheet with three lines. From Galatea one could take one goat in five of those present, counting them every time. From the islets with fewer than forty goats none was to be taken. The eggs of the shearwaters stayed where they were.

Laurus said that it was the most complicated sheet he had ever received for a dish of meat, and asked why a number was not enough. Ilex answered that a number would have been right in the year in which it was written.

Before putting the register away Cyperus turned one more page. On the second island, Dione, there was grass for as many goats, and the same hand had left ten there in the same year. For twelve years the counts of the two islands had been equal, 10, 45, 154, 303. On Dione there had followed 321, 231, 63 and 27. The grass of Dione, according to Alnus, was very beautiful. Silene asked what else there was on the island. Beside the twelfth year, in a different ink, somebody had noted the arrival of two dogs.

## Exercises {#esercizi}

### Exercise: A margin for the winter {#margine}

An islet has room for 250 goats, which grow at the rate $r = 0.48$ when they are few. Work out the greatest fixed yearly harvest. Then work out the quota that allows the herd to survive a winter that kills a third of it.

```suggerimento
The maximum is $r K / 4$. The two equilibria with a quota $q$ are $\frac{K}{2}(1 \pm s)$, where $s = \sqrt{1 - q / q_{\max}}$.
```

```suggerimento
After the winter two thirds of the greater equilibrium remain, and they must be at least as many as the smaller one.
```

```risposta
The maximum is $0.48 \cdot 250 / 4 = 30$ goats a year. After the winter $\frac{2}{3} \cdot \frac{K}{2}(1 + s)$ goats are left, and the condition $\frac{2}{3}(1 + s) \geq 1 - s$ gives $s \geq 1/5$. It follows that $1 - q / 30 \geq 1/25$, that is, $q \leq 28.8$. The limiting case can be verified: the herd is maintained at 150, the winter leaves 100 of them, and 100 is exactly the threshold.

Against a winter that kills a third of the herd a margin of 4% is enough, against one that kills half of it 11% is needed. The loss is one and a half times the preceding one, the margin almost three times.

The calculation supposes that the herd is at its equilibrium when the winter comes. Two winters in a row require a much greater margin, because the second finds a herd that has not yet recovered.
```

### Exercise: The tolerable loss {#bastano}

A butterfly inhabits on average 45 islets out of 60. Determine, according to Levins’s model, the greatest loss compatible with the survival of the species in the archipelago. Then work out the number of the inhabited islets after the loss of 30.

```suggerimento
The share of empty islets, when none is lost, is $e / c$.
```

```risposta
There are 15 empty ones out of 60, and so $e / c = 1/4$. Every family makes on average four attempts, and only one must succeed. The species lasts as long as the share of the islets that remain is greater than $1/4$, that is, as long as more than 15 remain. At most 44 can be lost.

With 30 lost one has $p^* = 1 - 1/2 - 1/4 = 1/4$, and 15 are still inhabited. The loss of half of the archipelago has reduced the inhabited islets to a third. The empty ones that could be inhabited are still 15, as they were before the loss, and all the damage has fallen on the others.

The model deals with shares and means, and neglects chance. With few islets the disappearance comes earlier than it predicts.
```

### Exercise: A conditional quota {#fermarsi}

The program describes the herd of Galatea with a fixed quota of 36 goats a year and a hard winter in the tenth year. Change it so that the taking is suspended when the goats are two hundred or fewer. The rest must remain the same.

```inizio
// A fixed quota, whatever happens.

// The herd at its own equilibrium.
state A = 263;
// The hard winter, which kills half of the goats.
let g = 2 * log(0.5) * (t >= 10) * (t < 10.5);
// This line must be corrected: the quota is taken as long as a goat remains.
A' = 0.4 * A * (1 - A / 400) - 36 * (A > 1) + g * A;
// Sixty years.
run 60;
// The goats at the end.
show "goats" A;
```

```soluzione confronta=andamento
// A quota that is suspended when the goats are few.

// The herd at its own equilibrium.
state A = 263;
// The hard winter, which kills half of the goats.
let g = 2 * log(0.5) * (t >= 10) * (t < 10.5);
// The quota is taken only if the goats are more than two hundred.
A' = 0.4 * A * (1 - A / 400) - 36 * (A > 200) + g * A;
// Sixty years.
run 60;
// The goats at the end.
show "goats" A;
```

```suggerimento
A comparison is one when it is true and zero when it is false. There is already one in the line.
```

```sbagliata
state A = 263;
let g = 2 * log(0.5) * (t >= 10) * (t < 10.5);
A' = 0.4 * A * (1 - A / 400) - 30 * (A > 1) + g * A;
run 60;
show "goats" A;
```

### Exercise: Damping the oscillations {#calmare}

With five years of delay the herd of the program swings between a few dozen goats and more than a thousand. Add a taking of 15% of the goats present, every year, and observe what happens to the oscillations.

```inizio
// A herd that answers to the grass of five years before.

// A herd that is still small.
state N = 40;
// This line must be completed: the taking is missing.
N' = 0.4 * N * (1 - past(N, 5) / 400);
// More than a century.
run 120;
// The goats at the end.
show "goats" N;
```

```soluzione confronta=andamento
// A herd that answers to the grass of five years before, and a taking that calms its oscillations.

// A herd that is still small.
state N = 40;
// The taking is a part of today’s goats, and acts without delay.
N' = 0.4 * N * (1 - past(N, 5) / 400) - 0.15 * N;
// More than a century.
run 120;
// The goats at the end.
show "goats" N;
```

```suggerimento
The taking depends on the goats present, and not on those of five years before. For the purposes of the calculation the rate $r$ becomes $0.4 - 0.15$, and its product with the delay falls from 2 to 1.25.
```

```sbagliata
state N = 40;
N' = 0.4 * N * (1 - past(N, 5) / 400) - 0.15 * past(N, 5);
run 120;
show "goats" N;
```

## Further reading {#letture}

- H. von Foerster, P. M. Mora, L. W. Amiot, *Doomsday: Friday, 13 November, A.D. 2026*, “Science” 132 (1960), pp. 1291-1295.
- United Nations, Department of Economic and Social Affairs, Population Division, *World Population Prospects 2024*. The data since 1950 and the projections.
- P.-F. Verhulst, *Notice sur la loi que la population suit dans son accroissement*, “Correspondance mathématique et physique” 10 (1838), pp. 113-121.
- R. Pearl, L. J. Reed, *On the Rate of Growth of the Population of the United States since 1790 and Its Mathematical Representation*, “Proceedings of the National Academy of Sciences” 6 (1920), pp. 275-288. The curve of the figure.
- G. E. Hutchinson, *Circular Causal Systems in Ecology*, “Annals of the New York Academy of Sciences” 50 (1948), pp. 221-246. Circular causes, the delay and carbon dioxide.
- P. Arcese, J. N. M. Smith, *Effects of Population Density and Supplemental Food on Reproduction in Song Sparrows*, “Journal of Animal Ecology” 57 (1988), pp. 119-136.
- R. A. Myers, N. G. Cadigan, *Was an Increase in Natural Mortality Responsible for the Collapse of Northern Cod?*, NAFO Scientific Council Research Document 94/52, 1994. The estimates of the spawning fish from 1962 to 1992.
- A. J. Nicholson, *An Outline of the Dynamics of Animal Populations*, “Australian Journal of Zoology” 2 (1954), pp. 9-65. The flies in the cage.
- D. R. Klein, *The Introduction, Increase, and Crash of Reindeer on St. Matthew Island*, “Journal of Wildlife Management” 32 (1968), pp. 350-367.
- F. L. Miller, S. J. Barry, W. A. Calvert, *St. Matthew Island Reindeer Crash Revisited*, “Rangifer” 25 (2005), pp. 185-197.
- R. M. May, *Biological Populations with Nonoverlapping Generations: Stable Points, Stable Cycles, and Chaos*, “Science” 186 (1974), pp. 645-647.
- W. E. Ricker, *Stock and Recruitment*, “Journal of the Fisheries Research Board of Canada” 11 (1954), pp. 559-623.
- W. C. Allee, E. S. Bowen, *Studies in Animal Aggregations: Mass Protection against Colloidal Silver among Goldfishes*, “Journal of Experimental Zoology” 61 (1932), pp. 185-207.
- D. E. Blockstein, H. B. Tordoff, *Gone Forever: A Contemporary Look at the Extinction of the Passenger Pigeon*, “American Birds” 39 (1985), pp. 845-851. The broods that were destroyed.
- E. H. Bucher, *The Causes of Extinction of the Passenger Pigeon*, “Current Ornithology” 9 (1992), pp. 1-36.
- R. Levins, *Some Demographic and Genetic Consequences of Environmental Heterogeneity for Biological Control*, “Bulletin of the Entomological Society of America” 15 (1969), pp. 237-240.
- R. Lande, *Demographic Models of the Northern Spotted Owl (Strix occidentalis caurina)*, “Oecologia” 75 (1988), pp. 601-607.
- S. P. Ojanen, M. Nieminen, E. Meyke, J. Pöyry, I. Hanski, *Long-Term Metapopulation Study of the Glanville Fritillary Butterfly (Melitaea cinxia)*, “Ecology and Evolution” 3 (2013), pp. 3713-3737.
- V. Jacobson, *Congestion Avoidance and Control*, Proceedings of SIGCOMM ’88, pp. 314-329. The collapse of 1986 and the correction of the programs.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, chapters 9 and 10. The growth of populations, extinction by chance, metapopulations.
