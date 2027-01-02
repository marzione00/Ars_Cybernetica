---
sottotitolo: Chronicles of Themis · Dione
apertura: Cyperus the clerk opened the registers of two islets at the same page. For twelve years the goats of the one and of the other had been equal in number, then two dogs had landed on Dione. The steward Ilex asked what effect two dogs could have on three hundred goats.
copertina: dione
---

## The goats of Juan Fernández {#levrieri}

The navigator Juan Fernández had left a billy goat and a nanny goat on an island of the Pacific, and their descendants had filled it. Since then the number of the goats had oscillated between abundance and famine, and stayed close to what the pasture could feed. When the Spaniards noticed that the English privateers were supplying themselves with meat there, they put ashore a pair of greyhounds with the task of exterminating them. The story could be read in *A Dissertation on the Poor Laws*, which appeared in London in 1786 without the name of its author. It had been written by Joseph Townsend, rector of Pewsey in Wiltshire, who was also a physician and a geologist.

The dogs multiplied in proportion to the food, and the goats diminished. Many withdrew to the steepest rocks, where the dogs could not follow them, and came down from there only for a hurried meal. The least prudent were caught, and among the dogs only the strongest and the most watchful were fed. In this way, according to Townsend, a new kind of balance was established between the two species.

The tale served a political thesis. Townsend was asking for the abolition of poor relief, and maintained that hunger would make the poor industrious as it had made the goats vigilant. For the goats he cited the voyages of William Dampier and for the dogs those of Antonio de Ulloa, and there is no evidence that he had seen the island. Once the thesis is removed, which does not follow from the premises, there remain three observations that ecology would take a century and a half to put into equations: the predator limits the prey, the prey limits the predator, and a refuge prevents the first from vanishing and dragging the second along with it.

## The register of Dione {#registro}

Cyperus placed the two registers side by side. Galatea and Dione were equal in area and in grass, and in the same year ten goats had been left on each. Up to the twelfth year the two columns bore the same numbers.

```figura nome=registri
The goats of Galatea and those of Dione, counted every four years. The lines are those of the equations described further on.
```

The cook Laurus proposed taking the dogs away, and having on Dione once more the four hundred goats that were its due. The mechanic Alnus, who had visited both islands, was against it. On Galatea the goats had grazed the grass down to the root, and the rainwater came down muddy; on Dione the grass reached to the knee, shrubs grew there, and the stream was clear. That afternoon the pilot Posidonia took Ilex and Cyperus there. They counted thirty-eight goats, almost all of them on the rocks, and two very thin dogs, descendants of the first.

Ilex asked Cyperus to write the simplest pair of rules able to produce such a story. The goats, by themselves, increase by 40% a year. Every dog kills in a year a fixed part of those present, 5%. Ten goats killed sustain one more dog. The dogs, without goats, diminish rapidly.

```banco nome=cani titolo="The simplest rules" vista=time
// Goats and dogs that know no limit other than each other.

// The part of the goats present that a dog kills in a year.
param "hunting of one dog" p = 0.05 in 0.02..0.1;
// The goats of the twelfth year.
state C = 303;
// The two dogs that have just landed.
state D = 2;
// The goats grow by two fifths a year, and lose those that are killed.
C' = 0.4 * C - p * C * D;
// Ten goats killed give one dog, and without goats the dogs decrease.
D' = 0.1 * p * C * D - 0.6 * D;
// Sixty years.
run 60;
// The mean number of the goats.
show "goats, on average" mean(C, 60);
// The mean number of the dogs.
show "dogs, on average" mean(D, 60);
```

The story has the form that was wanted. With many goats the dogs increase, and go on increasing for some time after the goats have begun to diminish; then they find an island almost empty, and die of hunger. The few goats left multiply undisturbed, and the cycle begins again after about sixteen years. Neither species follows a calendar. The rhythm is born of the delay with which each answers the other, as in the herd of chapter 11 it was born of the delay of the grass.

## The fisheries of the Adriatic {#adriatico}

The same equations had been written twice, a year apart, by people who did not know each other. In 1925 they were published by Alfred Lotka, a chemist who worked for an insurance company in New York, in a book on the physical foundations of biology. In the same year the zoologist Umberto D’Ancona showed Vito Volterra, one of the greatest Italian mathematicians and his future father-in-law, some statistics of the fish markets of Trieste, Fiume and Venice.

```figura nome=adriatico
The share of sharks and rays in the fish sold at the market of Fiume, according to the data of D’Ancona.
```

During the war fishing had almost stopped, and one might have expected all the fish to draw advantage from it. What had increased instead, in proportion, were the sharks and the rays, which feed on the others. When fishing was resumed their share returned to its previous values. Volterra found the explanation in a property of his own equations.

```figura nome=orbite
Goats and dogs by the rules of the previous bench. Every point is a pair of numbers, and time runs along the curves anticlockwise.
```

The oscillations depend on the beginning, and the means do not. In a complete cycle the dogs return to the number from which they started, and this is possible only if on average the goats have been as many as are needed to maintain them. That number is fixed by the needs of the dogs. For the same reason the mean of the dogs is fixed by the growth of the goats. The conclusion goes against intuition: if the goats became more prolific the mean of the dogs would increase, and that of the goats would stay the same.

```calcolo titolo="The means of a cycle"
In a year with 150 goats the dogs grow by about a sixth. In a year with 90 they decrease by a seventh, and return to the number that they had. Thirty goats more and thirty fewer, with respect to 120, cancel out exactly. A whole cycle is made up of many years, plentiful and lean, and brings the dogs back to the starting point: the excesses and the deficiencies, measured from 120, must therefore add up to zero. The mean of the goats is 120, and to know it there has been no need to know the form of the curve.

Let $x$ be the prey and $y$ the predators, with

$$x' = x (r - a y), \qquad y' = y (b x - m)$$

The second equation can be written $(\log y)' = b x - m$. Integrating over a cycle of length $T$ the left-hand side vanishes, because $y$ returns to its initial value. It follows that

$$\frac{1}{T} \int_0^T x \, dt = \frac{m}{b}$$

and, by the same argument on the first equation, the mean of $y$ is $r / a$. With the values of the bench they are 120 goats and 8 dogs. The mean of each species is written in the equation of the other.

Fishing removes every year a part $f$ of both species. The growth rate of the prey becomes $r - f$, the loss of the predators $m + f$, and the means move to

$$\bar{x} = \frac{m + f}{b}, \qquad \bar{y} = \frac{r - f}{a}$$

With more fishing the predators need more prey to maintain themselves, and so the prey are on average more numerous. The predators are fewer. The result, which Volterra called the law of the disturbance of the averages, holds as long as $f < r$. Beyond that point both disappear.
```

```figura nome=sforzo
The means of the prey and of the predators against the intensity of fishing, with the values of the next bench.
```

```banco nome=pesca titolo="The means of the Adriatic" vista=time
// Fish and sharks of a sea from which a part of both is taken every year.

// The part of the fish of each species that is caught in a year.
param "fishing" f = 0.5 in 0..0.9;
// The prey after some years without boats, in units of the model.
state N = 0.6;
// The predators, in the same unit.
state S = 0.25;
// The prey would double in a few months, and lose those that are eaten and those that are caught.
N' = N * (1 - 3.6 * S) - f * N;
// The predators live on the prey, and are caught in the same proportion.
S' = S * (N - 0.5) - f * S;
// Sixty years.
run 60;
// The share of the predators in the catch, on average.
show "share of sharks and rays" mean(S, 60) / (mean(S, 60) + mean(N, 60));
```

With half of the fish taken every year the predators are 12% of the catch, and with a tenth about 30%. The values of the bench were chosen so that the first number would coincide with that of Fiume in 1914. The second is a consequence, and lies between the mean of the war years and the maximum of 1918. The agreement must be taken with caution. A market records the fish that is sold, and the war had also changed the boats, the waters visited and the prices.

In 1868 there appeared in California an Australian scale insect, which in twenty years reduced the citrus groves to such a condition that many owners were burning the trees. In the winter between 1888 and 1889 a ladybird that feeds on it was introduced, and the insect ceased to be a problem. In the 1940s, in the San Joaquin valley, DDT was used against other pests. The ladybird disappeared from the orchards. The scale insect returned. Volterra’s law has known severer applications than the one for which it was born: an insecticide that strikes the prey and the predator behaves like a fishing net, and raises the mean of the species that was to be eliminated.

## Satiety and pasture {#sazieta}

Alnus carried out a test of which Cyperus had not thought. For an instant he took away half of the goats of the model, as a winter might have done, and the cycle that followed was different from the one before and never returned to it. A system that keeps the trace of every blow has no cycle of its own, while the cycles observed in nature keep the same amplitude for a long time. The rules were too simple in two points. No limit had been imposed on the goats in the absence of the dogs, while on Galatea the limit existed and was four hundred; every dog was given an appetite proportional to the goats present, as if with a thousand goats it could devour fifty a year.

In 1963 Michael Rosenzweig and Robert MacArthur corrected both points, and studied the result with a drawing. In the plane of the goats and the dogs one traces the line along which the goats do not vary, then the one along which the dogs do not vary. The two lines, which are called *isoclines*, divide the plane into regions in which the direction of the movement is known.

```figura nome=isocline
The isoclines of goats and dogs with two amounts of grass. The top of the line of the goats moves to the right when the grass increases.
```

The line of the goats has the shape of a hump. To the right of the top the goats are held back chiefly by the grass, and every additional goat makes the herd less able to sustain dogs. To the left the contrary happens: the dogs are sated, and every goat is protected by the number of the others. If the goats that the dogs need fall to the right of the top every deviation is damped. If they fall to the left the deviation is amplified, until the trajectory reaches a ring that does not depend on the beginning.

```banco nome=dione titolo="Goats, dogs and grass" vista=phase
// The island of Dione, where the grass is limited and a dog cannot eat more than eight goats a year.

// The goats for which there is grass.
param "grass, in goats" K = 400 in 100..800;
// The goats of the twelfth year.
state C = 303;
// The two dogs.
state D = 2;
// The goats that a dog takes in a year: eight at most, four when it finds a hundred.
let presa = 8 * C / (C + 100);
// The goats grow as long as there is grass, and lose those that are taken.
C' = 0.4 * C * (1 - C / K) - presa * D;
// Seven goats maintain a dog, and without goats the dogs decrease.
D' = 0.14 * presa * D - 0.6 * D;
// More than a century.
run 120;
// The mean number of the goats, once the course has settled.
show "goats, on average" mean(C, 80);
// The mean number of the dogs.
show "dogs, on average" mean(D, 80);
```

With grass for four hundred goats the model passes through the register of Dione. After the arrival of the dogs it gives 321 goats, then 231, 63 and 27, and in the thirtieth year 38, as many as had been counted that afternoon. The cycle is repeated every twenty-seven years, and if it is disturbed it returns to itself. With grass for two hundred and fifty the oscillations die away, and there remain 115 goats and fewer than six dogs.

```calcolo titolo="The top of the hump"
Let it be asked how many dogs a herd can feed without decreasing. With 50 goats the answer is 6.6 dogs, with 150 it is 7.8, with 250 it is again 6.6. Small herds grow little, large ones find little grass, and the maximum lies between.

On which side of the maximum one is decides everything. Take a few goats away from a herd of 250. The one that remains can feed more dogs than before, those present are too few to contain it, and the goats return. Take them away from a herd of 100. The one that remains can feed fewer, the dogs present are too many, and the goats decrease further. The same disturbance is corrected on the right of the top and enlarged on the left.

In a year a dog takes $c \, x / (x + h)$ goats, with $c = 8$ and $h = 100$. The goats do not change where

$$y = \frac{r}{c} \left(1 - \frac{x}{K}\right) (x + h)$$

which is a parabola with its top at $x = (K - h) / 2$, that is at 150 goats when $K = 400$. The dogs do not change when $e c x / (x + h) = m$, and so for

$$x^* = \frac{m h}{e c - m}$$

With $e = 0.14$ and $m = 0.6$ they are 115 goats, whatever the grass. As the grass increases the top moves to the right, and the point of equilibrium remains where it was. It is stable if $x^*$ is beyond the top, that is if

$$K < 2 x^* + h \approx 331$$

Dione, with $K = 400$, is a little beyond. The goats are on the left of the top, and the abundance of the grass is what has brought them there.
```

## The paradox of enrichment {#arricchimento}

If the pasture is fertilised the top moves to the right, and the equilibrium that was stable ceases to be so. Rosenzweig drew this consequence from his own drawing, and in 1971 made it the title of an article.

```figura nome=arricchimento
The fewest and the most goats in a cycle, against the amount of grass.
```

With twice the grass the herd of Dione would pass from almost eight hundred goats to fewer than one, and abundance would make it vanish. The equations count the goats as if they were a liquid, and a minimum of half a goat means that the goats have died out. Chapter 11 has shown that with such small numbers it is chance that decides.

The passage from rest to oscillation has been observed in the laboratory. In 2000 a group at Cornell University grew algae and rotifers, which feed on them, in vessels where the liquid was continually renewed. With a slow turnover and with a rapid one the two populations stayed still, with an intermediate one they oscillated, as the model had indicated. In the open the confirmations are rare, and many lakes enriched by fertilisers do not oscillate at all. One of the explanations proposed is that algae prosper there which the animals cannot eat, and which take the nourishment from the others.

In the forests of northern Canada the hares become numerous about every ten years, and the lynxes follow them. It is the most famous cycle in nature, and it contains a warning. For eight years Charles Krebs and his collaborators separated the two possible causes, food and predators, on plots of one square kilometre near Kluane Lake.

```figura nome=lepri
The density of the hares at Kluane, on average during the peak and the decline of the cycle.
```

Food and predators act together, and the joint effect far exceeds the product of the two. The hares diminished all the same, with some delay, even on the plot that was defended and fed. The birds of prey entered it from above, and the hares could go out of it. A curve that resembles Volterra’s does not prove that the cause is Volterra’s.

## Refuges and pursuits {#rifugi}

Georgij Gause, a biologist from Moscow twenty-three years old, looked in 1934 for the oscillations in a test tube. As prey he chose a paramecium, as predator another creature of a single cell, *Didinium*, which devours paramecia whole. He saw no oscillation. The predator found all the prey, ate them and died of hunger. When at the bottom there was a sediment in which the paramecia could hide, only the predator vanished. To obtain an oscillation Gause had to add one individual of each species every three days.

Twenty-four years later the solution came from a tray of oranges. At the University of California Carl Huffaker bred a mite that feeds on the peel and another mite that hunts the first. With a few oranges close together the predator exterminated the prey. Huffaker laid out a hundred and twenty of them, covered so that each offered a twentieth of its surface, separated them with strips of petroleum jelly that hindered the predators on their way, and added small sticks from which the prey could let themselves be carried off by the air hanging from a thread of silk. On the single oranges the prey were exterminated as before. On the tray the two species went through three complete oscillations.

```figura nome=vassoio
A hundred and twenty oranges followed for ninety weeks by the rules of the bench. The colour shows which mites are on each of them.
```

```banco nome=arance titolo="The pursuit on the tray" vista=archipelago
// Prey that look for an empty orange, and predators that look for the prey.

// The oranges on the tray.
param "oranges" n = 120 in 3..200;
// The rate at which the predators reach the oranges that have prey.
param "speed of the predators" h = 3 in 1..10;
// Two hundred weeks.
let V = pursuit(n, 2, h, 0.7);
// The weeks for which there have been predators somewhere.
show "weeks with the predators" lasting(V);
// The oranges with the prey in the last hundred weeks.
show "oranges with the prey" grazed(V);
```

With ten oranges the predators last six weeks on average, with thirty twenty-one, with a hundred and twenty the two species are always present at the end of the two hundred. On no orange is there an equilibrium. Persistence is a property of the tray, as in chapter 11 it was of the archipelago. A predator that is too fast harms itself: when its speed is brought from three to eight the predators vanish after about twenty weeks, because they reach the prey before these have been able to reach other oranges.

On Dione the refuge existed. The goats that Ilex had seen on the rocks were the ones from which, every time, the herd began again.

## Competitive exclusion {#esclusione}

Two species that eat the same thing do not kill one another. Each harms the other by consuming the food of both. In the same years Gause also studied competition in the test tube: he bred two paramecia, first separate and then together, and counted them every day.

```figura nome=provette
The counts of Gause for *Paramecium aurelia* and *Paramecium caudatum*, and the curves of the equations of competition.
```

A logistic curve is enough for each species by itself. To describe them together one must know how much food an individual of the second takes from the first, measured in individuals of the first, and vice versa. From the counts one finds that a *caudatum*, which is larger, takes as much of it as 2.2 *aurelia*, and that an *aurelia* takes as much as 0.36 *caudatum*.

```banco nome=provette titolo="Two species in the same tube" vista=phase
// Two species of paramecia that feed on the same bacteria.

// The food that a caudatum takes from the aurelia, counted in aurelia.
param "weight of a caudatum" a = 2.2 in 0.2..5;
// The food that an aurelia takes from the caudatum, counted in caudatum.
param "weight of an aurelia" b = 0.36 in 0.05..1;
// Two aurelia in half a cubic centimetre.
state A = 2;
// As many caudatum.
state C = 2;
// The aurelia by themselves would stop at 433.
A' = 1.2 * A * (1 - (A + a * C) / 433);
// The caudatum by themselves would stop at 129.
C' = 1.2 * C * (1 - (C + b * A) / 129);
// Two months.
run 60;
// The two species at the end.
show "aurelia" A;
// The second.
show "caudatum" C;
```

In the plane of the two species the isoclines are straight lines too, and the possible outcomes are four.

```figura nome=esiti
The four outcomes of the competition between two species, according to the position of the isoclines.
```

In the first and in the second case one species eliminates the other. In the third they live together, and the fourth depends on which was more numerous at the beginning. Gause’s tubes belong to the first. When the weight of an *aurelia* is reduced to 0.2 one passes to the third, and both species remain.

```calcolo titolo="The condition of coexistence"
Take a test tube occupied by 433 *aurelia*, and let a single *caudatum* fall into it. For the latter the 433 *aurelia* count as much as 156 of its own kind, and the tube can feed 129 of them. There is no room, and the newcomer decreases. Make the opposite trial. In a tube occupied by 129 *caudatum* an *aurelia* finds already consumed what would be enough for 284 of its own kind, and the tube can feed 433 of them. There is room, and the newcomer increases. A species is safe only if it can come back when it is rare and the other is complete.

The two isoclines are $x + \alpha y = K_1$ and $y + \beta x = K_2$. For the first species the condition of coming back is $\alpha K_2 < K_1$, for the second $\beta K_1 < K_2$. If both hold neither of the two can be eliminated, and the numbers tend to

$$x = \frac{K_1 - \alpha K_2}{1 - \alpha \beta}, \qquad y = \frac{K_2 - \beta K_1}{1 - \alpha \beta}$$

Multiplying the two conditions one finds $\alpha \beta < 1$. On average each species must harm itself more than it harms the other.

The rule of the product is necessary and is not sufficient. In the test tubes of Gause the product is 0.79, and coexistence does not occur. In fact $\alpha K_2 = 284 < 433$, but $\beta K_1 = 156 > 129$, and *caudatum* is excluded. The two conditions must hold each on its own account.
```

The result is called the principle of competitive exclusion, and states that two species limited by the same resource cannot live together stably. Gause also tried *caudatum* with a third species, *Paramecium bursaria*, and in that case both remained. The first fed on the bacteria suspended in the liquid, the second on the yeasts that settled at the bottom. The tube was the same. The food was divided in two.

In a glass of sea water there float dozens of species of algae, which ask for the same light and a few dissolved elements in an almost uniform environment. According to the principle very few of them should remain. This was pointed out in 1961 by George Evelyn Hutchinson, whom the reader met in chapter 11, and who called *niche* the whole of the conditions and resources that allow a species to last; he supposed that the water changed too often for exclusion to be completed. Later it was shown that with three resources or more competition can by itself produce oscillations without end, and leave room for many species. Chapter 16 will show two microbes of the sea whose life together keeps the composition of the water constant.

## The keystone species {#chiave}

In June 1963 Robert Paine began to pull starfish off the rocks of a bay in the state of Washington and to throw them back into the sea. He removed them from a stretch of coast eight metres long and two high, left another intact not far away, and went back there for years. The starfish *Pisaster ochraceus* eats mussels, barnacles, limpets and snails. Without it the prey should have prospered.

```figura nome=scoglio
A model of the rock of Paine. Each cell is a place on the rock, and what settles there can occupy the places next to it.
```

In the stretch without starfish the species went from fifteen to eight. The mussels, which on the intact rock stayed above a certain height, came down towards the sea and covered the rock. Algae disappeared that no starfish had ever eaten. In 1969 Paine called *keystone species* one that determines the structure of a community out of proportion to its own number, like the keystone, which is one stone among many and holds up the arch.

```banco nome=stella titolo="The starfish and the mussels" vista=time
// Mussels and algae that compete for the rock, and a starfish that eats the mussels.

// The part of the mussels that the starfish eats in a year.
param "toll of the starfish" s = 0.3 in 0..0.6;
// The share of the rock covered by the mussels.
state M = 0.05;
// That covered by the algae.
state A = 0.05;
// The mussels spread slowly, over the algae too.
M' = 0.5 * M * (1 - M) - 0.05 * M - s * M;
// The algae spread rapidly, and only where the rock is bare.
A' = 1.5 * A * (1 - M - A) - 0.3 * A - 0.5 * M * A;
// A century.
run 100;
// The rock covered by the mussels.
show "mussels" M;
// That covered by the algae.
show "algae" A;
```

Without starfish the mussels cover nine tenths of the rock, and the algae vanish. With a toll of 0.3 the two species share the space. Beyond 0.45 the mussels vanish. Coexistence requires a predator, and requires that its toll be moderate. The mechanism is that of the competition of the previous section: the starfish strikes the stronger species the harder the more it abounds, and leaves room for the weaker.

Two cautions limit the scope of the result. Fifty years later some researchers also counted the species that live among the mussels, and found more than three hundred of them; on that rock the starfish increased the variety of those that inhabit the surface of the rock, and diminished the variety of the whole. The second caution comes from Yellowstone Park, where the wolves returned in 1995 after seventy years of absence. It was said that they had reduced the elk, made the willows grow again and even modified the course of the streams. An experiment that lasted twenty years, published in 2024, found a much weaker effect. Without wolves the elk had eliminated the willows, without willows the beavers had gone away, without the beavers’ dams the streams had dug out their beds. The return of the wolves has not brought the water up again. The ecosystem has a memory, and chapter 17 will study its form.

```laboratorio nome=insula
The island of the laboratory makes it possible to take the starfish from the rocks, to bring the dogs among the goats and to spread an insecticide in an infested wood. A second island, spared by the intervention, serves as a comparison.
```

## The stability of food webs {#reti}

Islands and cultivated fields, poor in species, suffer invasions and outbreaks that tropical forests seem not to know. In the 1950s Charles Elton and Robert MacArthur inferred from this that variety makes a community stable: if a predator has many prey, the scarcity of one is made up for by the others. A pasture, after all, contains more than two species.

Chapter 2 has already told how the question passed into the hands of the cyberneticists. In 1970 Gardner and Ashby connected the parts of a system at random, and saw stability fail as the connections increased. Robert May, an Australian physicist, read their article and in 1972 gave the proof. Let there be a set of species, each of which by itself returns to its own number after a disturbance. If any two species act on one another with a certain probability, and with strength and sign drawn by lot, the whole is stable as long as the product of the number of the species, of the share of the links and of the square of their strength stays below a threshold.

```figura nome=autovalori
The eigenvalues of forty communities made at random. Each point is a way in which a small deviation can evolve, and to the right of zero the deviation grows.
```

```banco nome=reti titolo="Communities made at random" vista=webs
// Forty communities with the same rules and different links.

// The species of each community.
param "species" n = 30 in 5..60;
// The probability that two species act on one another.
param "share of links" c = 0.3 in 0..1;
// The share of pairs in which one species feeds on the other.
param "pairs of prey and predator" q = 0 in 0..1;
// The strength of the links is four tenths of that with which each species returns to rest.
let W = webs(n, c, 0.4, q);
// The communities that after a disturbance go back to what they were.
show "stable communities" steady(W);
```

With ten species almost all the communities are stable, with twenty seven out of ten, with forty two in a hundred. Elton’s argument, translated into equations, gives the opposite of the result expected. May drew from it a precise question. If real communities are large and last, their structure must possess something that a network drawn by lot does not have.

A part of the answer can be seen in the bench. In May’s network half of the pairs harm or favour one another. If in every pair one species feeds on the other, what is an advantage for the first is a harm for the second, and every link contains a negative feedback. In 2012 Stefano Allesina and Si Tang obtained the corresponding threshold. When the third slider is moved from zero to one, with forty species, the stable communities go from two in a hundred to all of them. Townsend had grasped the point: between those that eat and those that are eaten there is established a kind of balance that competition does not know.

```avanzato titolo="The disc and the ellipse"
Consider two species only. Each, left to itself, corrects its own deviation, and loses every day a quantity of it equal to the deviation itself. The other gives back to it one and a half times its own. Let both be ten above the equilibrium. Each loses ten, receives fifteen, and moves farther away.

Change one sign, so that the first favours the second and the second harms the first, as happens between what is eaten and what eats. From the first fifteen are now taken away instead of added. It falls below the equilibrium, the second loses its support and follows it, the first rises again. The two deviations pursue each other as they turn, and at every turn they are smaller. The links have the same strength as before. The push that moved them away has been transformed into rotation.

With $S$ species the deviations follow $u' = M u$, and the equilibrium is stable if all the eigenvalues of $M$ have a negative real part. The real part measures the moving away, the imaginary part the rotation. On the diagonal of $M$ there is $-1$. Outside the diagonal an element is different from zero with probability $C$, and in that case it is drawn with zero mean and deviation $\sigma$. For large $S$ the eigenvalues fill a disc with centre $-1$ and radius $\sigma \sqrt{S C}$, and the condition of May is

$$\sigma \sqrt{S C} < 1$$

If the two elements of a pair have opposite signs the product $M_{ij} M_{ji}$ has a negative mean. With a normal distribution the correlation is $\rho = -2/\pi$, and the disc becomes an ellipse with half-axes $\sigma \sqrt{S C} \, (1 + \rho)$ horizontally and $\sigma \sqrt{S C} \, (1 - \rho)$ vertically. It has narrowed in the direction of moving away and lengthened in that of rotation, as in the case of the two species. The condition is relaxed almost threefold,

$$\sigma \sqrt{S C} < \frac{1}{1 - 2/\pi} \approx 2.75$$

If in all the pairs the signs are equal the correlation is positive, and the threshold falls to $1 / (1 + 2/\pi) \approx 0.61$.

The calculation supposes that an equilibrium with all the species exists, and looks only at small disturbances. Allesina and Tang also found that a web with the structure of real food chains is less stable than one with the same links arranged at random.
```

Dione has been oscillating for eighteen years and has lost none of its species. Is it stable? In these pages *stable* means a community that after a small disturbance returns to the same equilibrium. An ecologist may also mean a community that varies little, that resists the arrival of new species, that keeps its own. According to the first definition Dione is unstable, according to the last it is not, and a good part of the controversy between Elton and May depends on this word.

## Hunters of programs {#paragone}

In machines too there has been a predator. In 1971 Bob Thomas, an engineer who worked on the ARPANET network, wrote a program called Creeper that passed from one computer to another and left a message, challenging whoever read it to catch it. Ray Tomlinson made a version of it able to copy itself, and then a second program, Reaper, which travelled over the same network and deleted Creeper wherever it found it. The machines that could be reached were twenty-eight at most. There were no oscillations, because Reaper drew no nourishment from its prey: its copies did not increase where Creeper abounded, and outlived its disappearance. The same can be said of Welchia, the hunter of worms of chapter 8.

Eleven lines added spaces at the beginning of a word, and they were a keystone species. On 22 March 2016 a programmer withdrew all his packages from a public archive, after a controversy over the name of one of them, and that one was among them. Thousands of projects depended on it, almost always through other packages and without knowing it, and within a few minutes it was no longer possible to build them. After about two hours the manager of the archive restored it on its own authority.

| Aspect | A pasture | A network of programs | The sea |
| --- | --- | --- | --- |
| Prey and predator | The goats and the dogs | Creeper and Reaper | The bacteria and their viruses |
| Nourishment of the predator | The prey | None | The infected cell |
| Effect of abundant prey | The predators increase | None | The viruses of that species increase |
| Refuge | The rocks | The isolated machines | Rarity |
| Keystone species | The starfish | A package of eleven lines | To be established |
| After the loss of a link | The community changes | The building stops | The community changes |

The last row contains the main difference. When the starfish was removed, Paine’s rock became another rock, with other proportions, and went on living. When the package was removed, the building of the programs stopped. The parts of a program have been written on the supposition that all the others are present, and none can multiply to occupy an empty place. In a community of living things the disappearance of a species modifies the proportions among those that remain.

## From the island to the Earth {#terra}

```figura nome=isola_12
The twelfth ring of the island, the pastures, and what corresponds to it on the Earth.
```

The most numerous predators of the planet are the viruses of the sea. In a litre of surface water there are billions of them, for the most part able to infect only bacteria or algae. Curtis Suttle estimated in 2007 that every day they kill about a fifth of the mass of the marine microbes. The estimate is uncertain. If it is correct in order of magnitude, the losses due to viruses are comparable to those due to the animals that feed on microbes, and have opposite consequences for what happens afterwards.

```figura nome=deviazione
The two ways of the matter produced by the algae. Above, that of what is eaten; below, that of what a virus has dissolved.
```

What is eaten rises towards the fish, and in part goes down to the bottom with their remains. What a virus has broken returns to the water, where the bacteria absorb it and breathe it out. A part of the carbon is thus taken from the food chains and given back to carbon dioxide, while nitrogen, phosphorus and iron stay where the algae can take them up again. Whether the viruses of the sea are on the whole a hindrance or a help to the transport of carbon into the depths is still a matter of research.

The virus of the sea also offers an answer to Hutchinson’s paradox, and the reader already has its elements. A virus spreads the more easily the more numerous its hosts are, according to the threshold of chapter 6. The species that is about to prevail is therefore the first to be struck, and the rare ones are protected by their own rarity; every virus acts on its own host as Paine’s starfish acted on the mussels. The hypothesis, put forward by Frede Thingstad in the 1990s, is supported by models and by laboratory tests, and in the open sea it remains hard to verify.

The first chapters presented viruses as adversaries to be recognised. Seen on the scale of the planet they take part in a regulation that nobody exercises, and that does not have the welfare of the hosts among its effects. The theory of Gaia will have to explain how from relations of this kind, in which every species acts for itself and often to the harm of another, a lasting environment can be born. The result of Allesina and Tang shows that mutual harm does not prevent it. The paradox of enrichment shows that it is not enough to guarantee it.

## The benches of Hedera {#decisione}

Laurus withdrew the proposal about the dogs. Beside the thirtieth year of Dione Cyperus wrote that the dogs were to stay, that on the western rocks nobody was to open paths, and that no goats would be taken until there were once more over a hundred of them.

The doctor Silene had followed the discussion with her mind on the greenhouses. If Typhon had gone on, they would have to be closed, and whatever had gone into them would stay there. On the leaves of Hedera there were already some scale insects, and in the same greenhouse lived the ladybirds that eat them. Somebody had proposed eliminating both with tobacco smoke. Alnus observed that the smoke was a fishing net, and that the scale insects would return first.

They decided to shut in the ladybirds as well. A single greenhouse is a tray with few oranges: the plants of Hedera were therefore arranged on thirty benches separated by channels of water, and between one bench and the next the apprentices stretched some threads. A newborn scale insect lets itself be carried by the air, a ladybird must find the way. Ilex asked whether thirty benches were enough. Cyperus answered that according to the program the ladybirds would remain there for about twenty weeks on average, and that in the worst repetitions they had vanished after two.

There remained the list. That evening Silene read aloud the species that she would have liked to take into the greenhouses, from the mosses to the ferns to the fruit trees, and stopped at the tenth. For each she could say what it needed and by whom it would be eaten. Which was to be taken in first she did not know. Alnus said that above the pastures, on the lava flow of two centuries before, there was a wood. Nobody had taken it there, and among those species one must have arrived first.

## Exercises {#esercizi}

### Exercise: Two insecticides {#insetticidi}

A scale insect, by itself, would grow at the rate $r = 2$ a year. The ladybird that hunts it has to make up for a loss $m = 0.5$. A first insecticide kills every year a part $f = 0.5$ of both species. A second, more selective, kills the same part of the scale insects alone. Calculate how the means of the two species change in the two cases, according to the equations of Volterra.

```suggerimento
The mean of the prey depends only on what happens to the predators, and that of the predators on what happens to the prey.
```

```suggerimento
The means are $\bar{x} = m / b$ and $\bar{y} = r / a$. It is enough to replace $m$ and $r$ with the values changed by the insecticide.
```

```risposta
The ladybirds maintain themselves when they find as many scale insects as are enough to make up for their losses. The first insecticide doubles those losses, from 0.5 to 1, and twice as many are needed: the mean of the scale insects goes from $m / b$ to $(m + f) / b$, and doubles. That of the ladybirds goes from $r / a$ to $(r - f) / a$, and falls by a quarter.

With the second the mean of the scale insects remains $m / b$, because nothing has happened to the ladybirds. That of the ladybirds again falls by a quarter. Even a perfectly selective insecticide, on average, leaves the pest where it was and strikes its enemy, although it has not touched it.

To gain an advantage the dose would have to exceed $r$, that is eliminate the prey, or else be applied at the right moments of the cycle. The equations ignore satiety and the limit of the pasture, and the results hold in so far as these matter little.
```

### Exercise: Mosses and ferns {#felci}

On a wall of Hedera a moss, by itself, would take 100 places, and a fern 80. A fern takes from the moss as much as 0.5 mosses, and a moss takes from the fern as much as 0.6 ferns. Establish the outcome, and calculate the final numbers. Repeat the calculation for a darker wall, where a moss takes from the fern as much as 0.9 ferns.

```suggerimento
Check whether each species can increase when it is rare and the other has reached its own limit.
```

```risposta
Imagine the wall entirely covered with moss, and place a fern on it. The 100 mosses count for it as much as 60 ferns, because $0.6 \cdot 100 = 60 < 80$, and twenty places are left for it. On a wall covered with ferns the moss finds $0.5 \cdot 80 = 40 < 100$ places occupied, and has sixty. Each of the two species can come back, and so they coexist, with $x = (100 - 40) / (1 - 0.3) \approx 86$ mosses and $y = (80 - 60) / 0.7 \approx 29$ ferns. Together they are 114, more than the wall would hold with a single species, because each one uses in part what the other leaves.

On the dark wall $0.9 \cdot 100 = 90 > 80$, and the fern cannot increase when it is rare. The moss remains, with 100 places. The product of the two coefficients is 0.45, still much less than one, and by itself it would have made one hope for the contrary.
```

### Exercise: The western rocks {#rocce}

The program describes Dione as if the dogs could reach all the goats. Change it so that forty goats are always safe on the rocks, and the dogs hunt only the others.

```inizio
// Dione without refuges.

// The goats of the twelfth year.
state C = 303;
// The two dogs.
state D = 2;
// This line must be corrected: the goats that the dogs can reach.
let P = C;
// The goats grow as long as there is grass, and lose those that are taken.
C' = 0.4 * C * (1 - C / 400) - 8 * P / (P + 100) * D;
// Seven goats maintain a dog.
D' = 0.14 * 8 * P / (P + 100) * D - 0.6 * D;
// More than a century.
run 120;
// The goats at the end.
show "goats" C;
// The dogs at the end.
show "dogs" D;
```

```soluzione confronta=andamento
// Dione with forty goats safe on the rocks.

// The goats of the twelfth year.
state C = 303;
// The two dogs.
state D = 2;
// When the goats are forty or fewer the dogs find none.
let P = max(C - 40, 0);
// The goats grow as long as there is grass, and lose those that are taken.
C' = 0.4 * C * (1 - C / 400) - 8 * P / (P + 100) * D;
// Seven goats maintain a dog.
D' = 0.14 * 8 * P / (P + 100) * D - 0.6 * D;
// More than a century.
run 120;
// The goats at the end.
show "goats" C;
// The dogs at the end.
show "dogs" D;
```

```suggerimento
The function `max` returns the greater of two numbers, and prevents the goats that can be reached from becoming fewer than zero.
```

```sbagliata
state C = 303;
state D = 2;
let P = max(C - 10, 0);
C' = 0.4 * C * (1 - C / 400) - 8 * P / (P + 100) * D;
D' = 0.14 * 8 * P / (P + 100) * D - 0.6 * D;
run 120;
show "goats" C;
show "dogs" D;
```

### Exercise: One predator for two competitors {#concorrenti}

In the tube of Gause *aurelia* eliminates *caudatum*. Add a predator that every day eats three tenths of the *aurelia* present and ignores the other species, and observe the outcome.

```inizio
// Two species in the same tube.

// Two aurelia.
state A = 2;
// Two caudatum.
state C = 2;
// This line must be completed: the predator is missing.
A' = 1.2 * A * (1 - (A + 2.2 * C) / 433);
// The caudatum are not eaten.
C' = 1.2 * C * (1 - (C + 0.36 * A) / 129);
// Two months.
run 60;
// The two species at the end.
show "aurelia" A;
// The second.
show "caudatum" C;
```

```soluzione confronta=andamento
// Two species in the same tube, and a predator of the stronger one.

// Two aurelia.
state A = 2;
// Two caudatum.
state C = 2;
// Every day the predator takes three tenths of the aurelia present.
A' = 1.2 * A * (1 - (A + 2.2 * C) / 433) - 0.3 * A;
// The caudatum are not eaten.
C' = 1.2 * C * (1 - (C + 0.36 * A) / 129);
// Two months.
run 60;
// The two species at the end.
show "aurelia" A;
// The second.
show "caudatum" C;
```

```suggerimento
With a predator that takes a part $h$ of them, the *aurelia* by themselves would stop at $433 \, (1 - h / 1.2)$. The two species coexist if this number lies between 284 and 358, that is for $h$ between 0.21 and 0.41.
```

```sbagliata
state A = 2;
state C = 2;
A' = 1.2 * A * (1 - (A + 2.2 * C) / 433) - 0.3 * C;
C' = 1.2 * C * (1 - (C + 0.36 * A) / 129);
run 60;
show "aurelia" A;
show "caudatum" C;
```

## Further reading {#letture}

- [J. Townsend], *A Dissertation on the Poor Laws, by a Well-Wisher to Mankind*, London 1786. The goats and the greyhounds.
- A. J. Lotka, *Elements of Physical Biology*, Baltimore 1925.
- V. Volterra, *Fluctuations in the Abundance of a Species Considered Mathematically*, “Nature” 118 (1926), pp. 558-560. A summary of the memoir published in the same year by the Lincei Academy in Rome.
- U. D’Ancona, *The Struggle for Existence*, Brill, Leiden 1954. The data of the markets, first published in 1926.
- G. F. Gause, *The Struggle for Existence*, Baltimore 1934. The tubes, *Didinium* and the counts of the figures.
- C. B. Huffaker, *Experimental Studies on Predation: Dispersion Factors and Predator-Prey Oscillations*, “Hilgardia” 27 (1958), pp. 343-383.
- M. L. Rosenzweig, R. H. MacArthur, *Graphical Representation and Stability Conditions of Predator-Prey Interactions*, “The American Naturalist” 97 (1963), pp. 209-223.
- M. L. Rosenzweig, *Paradox of Enrichment*, “Science” 171 (1971), pp. 385-387.
- G. F. Fussmann, S. P. Ellner, K. W. Shertzer, N. G. Hairston, *Crossing the Hopf Bifurcation in a Live Predator-Prey System*, “Science” 290 (2000), pp. 1358-1360. The algae and the rotifers.
- C. J. Krebs and others, *Impact of Food and Predation on the Snowshoe Hare Cycle*, “Science” 269 (1995), pp. 1112-1115.
- G. E. Hutchinson, *The Paradox of the Plankton*, “The American Naturalist” 95 (1961), pp. 137-145.
- J. Huisman, F. J. Weissing, *Biodiversity of Plankton by Species Oscillations and Chaos*, “Nature” 402 (1999), pp. 407-410.
- R. T. Paine, *Food Web Complexity and Species Diversity*, “The American Naturalist” 100 (1966), pp. 65-75.
- K. D. Lafferty, T. H. Suchanek, *Revisiting Paine’s 1966 Sea Star Removal Experiment, the Most-Cited Empirical Article in the American Naturalist*, “The American Naturalist” 188 (2016), pp. 365-378.
- N. T. Hobbs and others, *Does Restoring Apex Predators to Food Webs Restore Ecosystems? Large Carnivores in Yellowstone as a Model System*, “Ecological Monographs” 94 (2024), e1598.
- R. M. May, *Will a Large Complex System Be Stable?*, “Nature” 238 (1972), pp. 413-414.
- S. Allesina, S. Tang, *Stability Criteria for Complex Ecosystems*, “Nature” 483 (2012), pp. 205-208.
- C. A. Suttle, *Marine Viruses. Major Players in the Global Ecosystem*, “Nature Reviews Microbiology” 5 (2007), pp. 801-812.
- S. W. Wilhelm, C. A. Suttle, *Viruses and Nutrient Cycles in the Sea*, “BioScience” 49 (1999), pp. 781-788.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, chapters 11, 12, 15 and 20. Competition, predation, communities, food webs.
