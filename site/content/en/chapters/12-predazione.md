---
sottotitolo: Chronicles of Themis · Dione
apertura: Cyperus the clerk opened the registers of two islets at the same page. For twelve years the goats of the one and of the other had been equal in number, then two dogs had landed on Dione. Ilex the steward asked what effect two dogs could have on three hundred goats.
copertina: dione
---

## The goats of Juan Fernández {#levrieri}

In 1786 there appeared in London, without the name of its author, *A Dissertation on the Poor Laws*. It had been written by Joseph Townsend, vicar of Pewsey in Wiltshire, who was also a physician and a geologist. It contained the story of an island in the Pacific. The navigator Juan Fernández had left a male and a female goat there, and their descendants had filled it. Since then the number of the goats had swung between plenty and famine, and had remained close to what the pasture could feed. When the Spaniards noticed that English privateers were taking on meat at the island, they put ashore a pair of greyhounds with the task of exterminating the goats.

The dogs multiplied in proportion to their food, and the goats decreased. Many withdrew to the steepest rocks, where the dogs could not follow them, and came down only for a hurried meal. The least careful were caught, and among the dogs only the strongest and the most watchful were fed. In this way, according to Townsend, a new kind of balance was established between the two species.

The story served a political thesis. Townsend was asking for the abolition of relief, and maintained that hunger would make the poor industrious as it had made the goats vigilant. For the goats he cited the voyages of William Dampier and for the dogs those of Antonio de Ulloa, and there is no sign that he had seen the island. Once the thesis is removed, which does not follow from the premises, three observations remain that ecology would take a century and a half to put into equations. The predator limits the prey, the prey limits the predator, and a refuge prevents the first from disappearing and dragging the second with it.

## The register of Dione {#registro}

Cyperus laid the two registers side by side. Galatea and Dione were equal in area and in grass, and ten goats had been left on each in the same year. Until the twelfth year the two columns gave the same numbers.

```figura nome=registri
The goats of Galatea and those of Dione, counted every four years. The lines are those of the equations described further on.
```

Laurus the cook proposed to take the dogs away, and to have back on Dione the four hundred goats that belonged there. Alnus the mechanic, who had visited both islands, was against it. On Galatea the goats had cropped the grass to the root, and the rain water ran off muddy. On Dione the grass reached the knee, shrubs were growing, and the stream was clear. That afternoon Posidonia the harbour pilot took Ilex and Cyperus there. They counted thirty-eight goats, almost all of them on the rocks, and two very thin dogs, descendants of the first.

Ilex asked Cyperus to write the simplest pair of rules that could produce a story of this kind. The goats, by themselves, increase by 40% a year. Each dog kills in a year a fixed part of those that are present, 5%. Ten goats killed support one more dog. The dogs, without goats, decrease rapidly.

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

The story has the shape that was sought. With many goats the dogs increase, and go on increasing for some time after the goats have begun to decrease. They then find an almost empty island, and starve. The few goats that are left multiply undisturbed, and the cycle begins again after about sixteen years. Neither species follows a calendar. The rhythm arises from the delay with which each one answers the other, as in the herd of chapter 11 it arose from the delay of the grass.

## The fisheries of the Adriatic {#adriatico}

The same equations had been written twice, a year apart, by people who did not know each other. In 1925 they were published by Alfred Lotka, a chemist who worked for an insurance company in New York, in a book on the physical foundations of biology. In the same year the zoologist Umberto D’Ancona showed Vito Volterra, one of the greatest Italian mathematicians and his future father-in-law, some statistics from the fish markets of Trieste, Fiume and Venice.

```figura nome=adriatico
The share of sharks and rays in the fish sold at the market of Fiume, according to the data of D’Ancona.
```

During the war fishing had almost stopped, and one might have expected all the fish to benefit. What had increased, in proportion, were the sharks and the rays, which feed on the others. When fishing resumed their share went back to what it had been. Volterra found the explanation in a property of his own equations.

```figura nome=orbite
Goats and dogs by the rules of the previous bench. Every point is a pair of numbers, and time runs along the curves anticlockwise.
```

The oscillations depend on the beginning, and the means do not. In a complete cycle the dogs return to the number from which they started, and this is possible only if on average the goats have been as many as are needed to maintain them. That number is set by the needs of the dogs. For the same reason the mean of the dogs is set by the growth of the goats. The conclusion runs against intuition. If the goats became more prolific the mean of the dogs would increase, and that of the goats would remain the same.

```calcolo titolo="The means of a cycle"
Let $x$ be the prey and $y$ the predators, with

$$x' = x (r - a y), \qquad y' = y (b x - m)$$

The second equation can be written $(\log y)' = b x - m$. Integrating over a cycle of length $T$ the left-hand side vanishes, because $y$ returns to its initial value. It follows that

$$\frac{1}{T} \int_0^T x \, dt = \frac{m}{b}$$

and, by the same argument on the first equation, the mean of $y$ is $r / a$. With the values of the bench they are 120 goats and 8 dogs.

Fishing removes every year a part $f$ of both species. The growth rate of the prey becomes $r - f$, the loss of the predators $m + f$, and the means move to

$$\bar{x} = \frac{m + f}{b}, \qquad \bar{y} = \frac{r - f}{a}$$

With more fishing the prey are more numerous, and the predators fewer. The result, which Volterra called the law of the disturbance of the averages, holds as long as $f < r$. Beyond that point both disappear.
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

With half of the fish taken every year the predators are 12% of the catch, and with a tenth about 30%. The values of the bench were chosen so that the first number would agree with that of Fiume in 1914. The second is a consequence, and lies between the mean of the war years and the maximum of 1918. The agreement must be taken with caution. A market records the fish that are sold, and the war had also changed the boats, the waters that were fished and the prices.

The law has had harsher applications than the one for which it was born. In 1868 an Australian scale insect appeared in California, and in twenty years it reduced the citrus groves to such a state that many owners were burning their trees. In the winter between 1888 and 1889 a ladybird that feeds on it was introduced, and the insect ceased to be a problem. In the 1940s, in the San Joaquin Valley, DDT was used against other pests. The ladybird disappeared from the groves, and the scale insect returned. An insecticide that strikes the prey and the predator behaves like a fishing net, and raises the mean of the species that was meant to be eliminated.

## Satiety and pasture {#sazieta}

Alnus made a test that Cyperus had not thought of making. For an instant he took away half of the goats of the model, as a winter might have done, and the cycle that followed was different from the previous one and never went back to it. A system that keeps the trace of every shock has no cycle of its own, whereas the cycles observed in nature keep the same amplitude for a long time. The rules were too simple at two points. No limit had been set to the goats in the absence of the dogs, whereas on Galatea the limit existed and was four hundred. Each dog was given an appetite proportional to the goats present, as if with a thousand goats it could devour fifty in a year.

In 1963 Michael Rosenzweig and Robert MacArthur corrected both points, and studied the result with a drawing. In the plane of the goats and the dogs one draws the line along which the goats do not change, then the one along which the dogs do not change. The two lines, which are called *isoclines*, divide the plane into regions in which the direction of the movement is known.

```figura nome=isocline
The isoclines of goats and dogs with two amounts of grass. The top of the line of the goats moves to the right when the grass increases.
```

The line of the goats has the shape of a hump. To the right of the top the goats are held back above all by the grass, and every additional goat makes the herd less able to support dogs. To the left of the top the opposite happens. The dogs are sated, and each goat is protected by the number of the others. If the goats that the dogs need fall to the right of the top, every deviation is damped. If they fall to the left the deviation is amplified, until the course reaches a ring that does not depend on the beginning.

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

With grass for four hundred goats the model goes through the register of Dione. After the arrival of the dogs it gives 321 goats, then 231, 63 and 27, and in the thirtieth year 38, as many as had been counted that afternoon. The cycle repeats every twenty-seven years, and returns if it is disturbed. With grass for two hundred and fifty the oscillations die out, and 115 goats and fewer than six dogs remain.

```calcolo titolo="The top of the hump"
In a year a dog takes $c \, x / (x + h)$ goats, with $c = 8$ and $h = 100$. The goats do not change where

$$y = \frac{r}{c} \left(1 - \frac{x}{K}\right) (x + h)$$

which is a parabola with its top at $x = (K - h) / 2$. The dogs do not change when $e c x / (x + h) = m$, that is for

$$x^* = \frac{m h}{e c - m}$$

With $e = 0.14$ and $m = 0.6$ they are 115 goats, whatever the grass. The equilibrium is stable if $x^*$ is beyond the top, that is if

$$K < 2 x^* + h \approx 331$$

Dione, with $K = 400$, is a little beyond.
```

## The paradox of enrichment {#arricchimento}

In 1971 the drawing allowed Rosenzweig to derive a consequence that gave his article its title. If the pasture is fertilized the top moves to the right, and the equilibrium that was stable ceases to be so.

```figura nome=arricchimento
The fewest and the most goats in a cycle, against the amount of grass.
```

With twice the grass the herd of Dione would go from almost eight hundred goats to less than one, and abundance would make it disappear. The equations count the goats as if they were a liquid, and a minimum of half a goat means that the goats have died out. Chapter 11 has shown that with numbers as small as these chance decides.

The passage from rest to oscillation has been observed in the laboratory. In 2000 a group at Cornell University grew algae and rotifers, which feed on them, in vessels where the liquid was continuously renewed. With a slow renewal and with a fast one the two populations stood still, with an intermediate one they oscillated, as the model had indicated. In the open the confirmations are rare, and many lakes enriched by fertilizers do not oscillate at all. One of the explanations proposed is that algae thrive there that the animals cannot eat, and that these take the nourishment away from the others.

The most famous cycle in nature contains a warning. In the forests of northern Canada the hares become numerous about every ten years, and the lynxes follow them. For eight years Charles Krebs and his collaborators separated the two possible causes, food and predators, on plots of one square kilometre near Kluane Lake.

```figura nome=lepri
The density of the hares at Kluane, on average during the peak and the decline of the cycle.
```

Food and predators act together, and the joint effect is much larger than the product of the two. The hares declined all the same, with some delay, even on the land that was protected and fed. Birds of prey came in from above, and the hares could go out. A curve that resembles that of Volterra does not prove that the cause is that of Volterra.

## Refuges and pursuits {#rifugi}

In 1934 Georgii Gause, a biologist of twenty-three in Moscow, looked for the oscillations in a test tube. As prey he chose a paramecium, as predator another creature of a single cell, *Didinium*, which devours paramecia whole. He saw no oscillation. The predator found all the prey, ate them and starved. When there was a sediment at the bottom in which the paramecia could hide, only the predator disappeared. To obtain an oscillation Gause had to add one individual of each species every three days.

The solution came twenty-four years later from a tray of oranges. At the University of California Carl Huffaker reared a mite that feeds on the peel and another mite that hunts the first. With few oranges close together the predator exterminated the prey. Huffaker arranged a hundred and twenty of them, covered so that each one offered a twentieth of its surface, and separated them with strips of petroleum jelly that hindered the predators on their way. He added small posts from which the prey could let themselves be carried by the air, hanging from a thread of silk. On the single oranges the prey were exterminated as before. On the tray the two species went through three complete oscillations.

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

With ten oranges the predators last six weeks on average, with thirty twenty-one, with a hundred and twenty the two species are always present at the end of the two hundred. On no orange is there an equilibrium. Persistence is a property of the tray, as in chapter 11 it was a property of the archipelago. A predator that is too fast harms itself. When its speed is raised from three to eight the predators disappear after some twenty weeks, because they reach the prey before these have been able to reach other oranges.

On Dione the refuge existed. The goats that Ilex had seen on the rocks were those from which, every time, the herd began again.

## Competitive exclusion {#esclusione}

In the same years Gause studied competition in the test tube. Two species that eat the same thing do not kill each other, and each one harms the other by consuming the food of both. He reared two paramecia, first apart and then together, and counted them every day.

```figura nome=provette
The counts of Gause for *Paramecium aurelia* and *Paramecium caudatum*, and the curves of the equations of competition.
```

A logistic curve is enough for each species by itself. To describe them together one must know how much food an individual of the second takes from the first, measured in individuals of the first, and vice versa. From the counts one finds that a *caudatum*, which is larger, takes away as much as 2.2 *aurelia*, and that an *aurelia* takes away as much as 0.36 *caudatum*.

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

In the plane of the two species too the isoclines are straight, and there are four possible outcomes.

```figura nome=esiti
The four outcomes of the competition between two species, according to the position of the isoclines.
```

In the first and in the second case one species eliminates the other. In the third they coexist, and the fourth depends on which was more numerous at the beginning. The tubes of Gause belong to the first. When the weight of an *aurelia* is reduced to 0.2 one passes to the third, and both species remain.

```calcolo titolo="The condition of coexistence"
The two isoclines are $x + \alpha y = K_1$ and $y + \beta x = K_2$. A rare species can increase when the other is at its own limit if some food is left for it. For the first the condition is $\alpha K_2 < K_1$, for the second $\beta K_1 < K_2$. If both hold neither of the two can be eliminated, and the numbers tend to

$$x = \frac{K_1 - \alpha K_2}{1 - \alpha \beta}, \qquad y = \frac{K_2 - \beta K_1}{1 - \alpha \beta}$$

Multiplying the two conditions one finds $\alpha \beta < 1$. On average each species must harm itself more than it harms the other. With the values of Gause $\alpha K_2 = 284 < 433$, but $\beta K_1 = 156 > 129$, and *caudatum* is excluded.
```

The result is called the principle of competitive exclusion, and states that two species limited by the same resource cannot coexist stably. Gause also tried *caudatum* with a third species, *Paramecium bursaria*, and in that case both of them remained. The first fed on the bacteria suspended in the liquid, the second on the yeasts that settled at the bottom. The tube was the same, and the food was divided in two.

George Evelyn Hutchinson, whom the reader met in chapter 11, called *niche* the set of conditions and resources that allow a species to last, and in 1961 he pointed out that the principle clashed with a fact visible to anyone who collected a glass of sea water. Dozens of species of algae float in it that ask for the same light and for a few dissolved elements in an almost uniform environment. By the principle very few should be left. Hutchinson supposed that the water changed too often for exclusion to be completed. Later it was shown that with three resources or more competition can by itself produce endless oscillations, and leave room for many species. Chapter 16 will present two microbes of the sea whose coexistence keeps the composition of the water constant.

## The keystone species {#chiave}

In June 1963 Robert Paine began to prise starfish off the rocks of a bay in Washington State and to throw them back into the sea. He removed them from a stretch of coast eight metres long and two high, left another one nearby untouched, and went back for years. The starfish *Pisaster ochraceus* eats mussels, barnacles, limpets and snails. Without it the prey should have thriven.

```figura nome=scoglio
A model of the rock of Paine. Each cell is a place on the rock, and what settles there can occupy the places next to it.
```

On the stretch without starfish the species went from fifteen to eight. The mussels, which on the untouched rock stayed above a certain height, moved down towards the sea and covered the rock. Algae disappeared that no starfish had ever eaten. In 1969 Paine called *keystone species* the one that determines the structure of a community out of all proportion to its own number, after the stone at the top of an arch, which is one among many and holds it up.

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

Without starfish the mussels cover nine tenths of the rock, and the algae disappear. With a toll of 0.3 the two species share the space. Beyond 0.45 the mussels disappear. Coexistence requires a predator, and requires its toll to be moderate. The mechanism is that of the competition of the previous section. The starfish strikes the stronger species the more, the more abundant it is, and leaves room for the weaker.

Two warnings limit the scope of the result. Fifty years later some researchers also counted the species that live among the mussels, and found more than three hundred of them. On that rock the starfish increased the variety of what lives on the surface of the stone, and decreased the total. The second warning comes from Yellowstone park, where the wolves returned in 1995 after seventy years of absence. It was said that they had reduced the elk, made the willows grow again and even changed the course of the streams. An experiment that lasted twenty years, published in 2024, found a much weaker effect. Without wolves the elk had eliminated the willows, without willows the beavers had left, without the dams of the beavers the streams had cut down their own beds. The return of the wolves has not raised the water again. The ecosystem has a memory, and chapter 17 will study its shape.

```laboratorio nome=insula
The island of the laboratory makes it possible to take the starfish from the rocks, to bring the dogs among the goats and to spread an insecticide in an infested wood. A second island, spared by the intervention, serves as a comparison.
```

## The stability of food webs {#reti}

A pasture contains more than two species. In the 1950s Charles Elton and Robert MacArthur held that variety makes a community stable. Islands and cultivated fields, which are poor in species, suffer invasions and outbreaks that tropical forests seem to ignore. If a predator has many prey, the scarcity of one is made up for by the others.

Chapter 2 has already told how the question passed into the hands of the cyberneticians. In 1970 Gardner and Ashby connected the parts of a system at random, and saw stability fail as the connections increased. Robert May, an Australian physicist, read their article and in 1972 gave the proof. Let there be a set of species, each of which by itself returns to its own number after a disturbance. If any two species act on one another with a certain probability, and with a strength and a sign drawn at random, the whole is stable as long as the product of the number of species, the share of links and the square of their strength remains below a threshold.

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

With ten species almost all of the communities are stable, with twenty seven in ten, with forty two in a hundred. The argument of Elton, translated into equations, gives the opposite of the expected result. May drew from it a precise question. If real communities are large and last, their structure must have something that a web drawn at random does not have.

A part of the answer is visible in the bench. In the web of May half of the pairs harm or favour each other. If in every pair one species feeds on the other, what is an advantage for the first is a loss for the second, and every link contains a negative feedback. In 2012 Stefano Allesina and Si Tang derived the corresponding threshold. When the third slider is moved from zero to one, with forty species, the stable communities go from two in a hundred to all of them. Townsend had seen the point. Between the eater and the eaten a kind of balance is established that competition does not know.

```avanzato titolo="The disc and the ellipse"
Near the equilibrium the deviations of the $S$ species follow $u' = M u$, and the equilibrium is stable if all the eigenvalues of $M$ have a negative real part. On the diagonal of $M$ there is $-1$. Outside the diagonal an element is different from zero with probability $C$, and in that case it is drawn with zero mean and deviation $\sigma$. For large $S$ the eigenvalues fill a disc with centre $-1$ and radius $\sigma \sqrt{S C}$, and the condition of May is

$$\sigma \sqrt{S C} < 1$$

If the two elements of a pair have opposite signs the product $M_{ij} M_{ji}$ has a negative mean. With a normal distribution the correlation is $\rho = -2/\pi$, and the disc becomes an ellipse with half-axes $\sigma \sqrt{S C} \, (1 + \rho)$ horizontally and $\sigma \sqrt{S C} \, (1 - \rho)$ vertically. The condition is relaxed almost threefold,

$$\sigma \sqrt{S C} < \frac{1}{1 - 2/\pi} \approx 2.75$$

If in all the pairs the signs are equal the correlation is positive, and the threshold falls to $1 / (1 + 2/\pi) \approx 0.61$. The calculation supposes that an equilibrium with all the species exists, and looks only at small disturbances. Allesina and Tang also found that a web with the structure of real food chains is less stable than one with the same links arranged at random.
```

The meaning of *stable* deserves to be made precise. In these pages it denotes a community that returns to the same equilibrium after a small disturbance. An ecologist may also mean a community that varies little, that resists the arrival of new species, that keeps its own. Dione has been oscillating for eighteen years and has lost none of its species. By the first definition it is unstable, by the last it is not, and a good part of the controversy between Elton and May depends on this word.

## Hunters of programs {#paragone}

Among machines too there has been a predator. In 1971 Bob Thomas, an engineer who worked on the ARPANET, wrote a program called Creeper that passed from one computer to another and left a message, daring whoever read it to catch it. Ray Tomlinson made a version of it that could copy itself, and then a second program, Reaper, which travelled over the same network and deleted Creeper wherever it found it. The machines that could be reached were twenty-eight at most. There were no oscillations, because Reaper drew no nourishment from its prey. Its copies did not increase where Creeper abounded, and survived its disappearance. The same can be said of Welchia, the hunter of worms of chapter 8.

Networks of programs do have their keystone species. On 22 March 2016 a programmer withdrew all his packages from a public archive, after a dispute over the name of one of them. Among the others there was one of eleven lines, which adds spaces at the beginning of a word. Thousands of projects depended on it, almost always through other packages and without knowing it, and within a few minutes it was no longer possible to build them. After about two hours the manager of the archive restored it on his own authority.

| Aspect | A pasture | A network of programs | The sea |
| --- | --- | --- | --- |
| Prey and predator | The goats and the dogs | Creeper and Reaper | The bacteria and their viruses |
| Nourishment of the predator | The prey | None | The infected cell |
| Effect of abundant prey | The predators increase | None | The viruses of that species increase |
| Refuge | The rocks | The isolated machines | Rarity |
| Keystone species | The starfish | A package of eleven lines | To be established |
| After the loss of a link | The community changes | The building stops | The community changes |

The last row contains the main difference. Once the starfish had been removed, the rock of Paine became another rock, with other proportions, and went on living. Once the package had been removed, the building of the programs stopped. The parts of a program have been written on the assumption that all the others are present, and none of them can multiply to take an empty place. In a community of living beings the disappearance of a species changes the proportions among those that remain.

## From the island to the Earth {#terra}

```figura nome=isola_12
The twelfth ring of the island, the pastures, and what corresponds to it on the Earth.
```

The most numerous predators on the planet are the viruses of the sea. In a litre of surface water there are thousands of millions of them, for the most part able to infect only bacteria or algae. In 2007 Curtis Suttle estimated that every day they kill about a fifth of the mass of the marine microbes. The estimate is uncertain. If it is right in its order of magnitude, the losses due to the viruses are comparable to those due to the animals that feed on microbes, and have opposite consequences for what happens afterwards.

```figura nome=deviazione
The two ways of the matter produced by the algae. Above, that of what is eaten; below, that of what a virus has dissolved.
```

What is eaten climbs towards the fish, and in part sinks to the bottom with their remains. What a virus has burst goes back into the water, where the bacteria absorb it and breathe it out. A part of the carbon is thus taken away from the food chains and given back to carbon dioxide, while nitrogen, phosphorus and iron stay where the algae can take them up again. Whether the viruses of the sea are on the whole an obstacle or a help to the transport of carbon into the depths is still a matter of research.

The virus of the sea also offers an answer to the paradox of Hutchinson, and the reader already has its elements. A virus spreads the more easily, the more numerous its hosts are, according to the threshold of chapter 6. The species that is about to prevail is therefore the first to be struck, and the rare ones are protected by their own rarity. Each virus acts on its host as the starfish of Paine acted on the mussels. The hypothesis, put forward by Frede Thingstad in the 1990s, is supported by models and by laboratory tests, and in the open sea it remains difficult to verify.

The first chapters presented the viruses as adversaries to be recognized. Seen on the scale of the planet they take part in a regulation that nobody exercises, and that does not have the well-being of the hosts among its effects. The theory of Gaia will have to explain how relations of this kind, in which every species acts for itself and often to the harm of another, can give rise to a lasting environment. The result of Allesina and Tang shows that mutual harm does not prevent it. The paradox of enrichment shows that it is not enough to guarantee it.

## The benches of Hedera {#decisione}

Laurus withdrew the proposal about the dogs. Next to the thirtieth year of Dione Cyperus wrote that the dogs were staying, that nobody was to open paths on the western rocks, and that no goats would be taken until there were again more than a hundred of them.

Silene the doctor had followed the discussion thinking of the greenhouses. If the Typhon went on, they would have to be closed, and what had gone in would stay in. On the leaves of Hedera there were already some scale insects, and in the same greenhouse lived the ladybirds that eat them. Someone had proposed to eliminate both with tobacco smoke. Alnus remarked that smoke was a fishing net, and that the scale insects would be the first to return.

They decided to shut the ladybirds in as well. Since a single greenhouse is a tray with few oranges, the plants of Hedera were arranged on thirty benches separated by small channels of water, and between one bench and the next the apprentices stretched some threads. A newborn scale insect lets itself be carried by the air, a ladybird has to find its way. Ilex asked whether thirty benches were enough. Cyperus answered that according to the program the ladybirds would remain there for some twenty weeks on average, and that in the worst repetitions they had disappeared after two.

There remained the list. That evening Silene read aloud the species that she would have liked to bring into the greenhouses, from the mosses to the ferns to the fruit trees, and stopped at the tenth. For each one she could say what it needed and by whom it would be eaten. She did not know which was to be brought in first. Alnus said that above the pastures, on the lava flow of two centuries before, there was a wood. Nobody had brought it there, and among those species one must have arrived first.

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
With the first insecticide the mean of the scale insects goes from $m / b$ to $(m + f) / b$, and doubles. That of the ladybirds goes from $r / a$ to $(r - f) / a$, and falls by a quarter. With the second the mean of the scale insects remains $m / b$, because nothing has happened to the ladybirds, and that of the ladybirds again falls by a quarter. Even a perfectly selective insecticide, on average, leaves the pest where it was and strikes its enemy. To gain an advantage the dose would have to exceed $r$, that is eliminate the prey, or else be applied at the right moments of the cycle. The equations ignore satiety and the limit of the pasture, and the results hold in so far as these matter little.
```

### Exercise: Mosses and ferns {#felci}

On a wall of Hedera a moss, by itself, would take 100 places, and a fern 80. A fern takes from the moss as much as 0.5 mosses, and a moss takes from the fern as much as 0.6 ferns. Establish the outcome, and calculate the final numbers. Repeat the calculation for a darker wall, where a moss takes from the fern as much as 0.9 ferns.

```suggerimento
Check whether each species can increase when it is rare and the other has reached its own limit.
```

```risposta
The rare moss can increase because $0.5 \cdot 80 = 40 < 100$, the fern because $0.6 \cdot 100 = 60 < 80$. The two species coexist, with $x = (100 - 40) / (1 - 0.3) \approx 86$ mosses and $y = (80 - 60) / 0.7 \approx 29$ ferns. Together they are 114, more than the wall would hold with a single species, because each one uses in part what the other leaves. On the dark wall $0.9 \cdot 100 = 90 > 80$, and the fern cannot increase when it is rare. The moss remains, with 100 places.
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
