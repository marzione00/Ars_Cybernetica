---
sottotitolo: Chronicles of Themis · The wood on the lava
apertura: Three lava flows came down to the edge of the pastures, side by side: lichens on the most recent, ferns on the second, on the oldest a wood. The steward Ilex asked who had planted the trees. The clerk Cyperus had the island’s registers with him, and answered that no one was recorded.
copertina: lava
---

## The recolonisation of Krakatoa {#krakatoa}

The first animal to return, as far as anyone knows, was a spider. The traveller Edmond Cotteau found it in May 1884, after a long search over what was left of Krakatoa: very small, and busy weaving its web. On 27 August 1883 two thirds of that volcanic island in the strait between Java and Sumatra had sunk into the sea, and tens of metres of scorching ash had covered the rest. In October the geologist Rogier Verbeek had landed there and found no living thing. Now the web was spread. Nothing that Cotteau had seen could fall into it.

In June 1886 came Melchior Treub, director of the botanical garden of Buitenzorg. A slippery film of green and blue microbes covered the ash; above the film grew eleven species of fern, and along the beaches a few flowering plants, sprung from seeds that the sea had carried. In those layers Treub saw an order, and he read it from the bottom. The microbes had made the ash habitable for the ferns, and the ferns would make it habitable for the other plants.

```figura nome=krakatoa
What remained of Krakatoa, in four visits. The red line follows the coast of the part that collapsed.
```

Eleven years after that visit the interior was a prairie of tall grasses, and by about 1930 a wood. One suspicion remained, and was long debated: that the eruption had not extinguished every form of life. In 1929 the botanist Cornelis Backer maintained that nobody had searched well enough, and that some seed or some root might have survived under the ash. The objection is well founded. The questions that the island raised survive it, and there are three of them: in what order the species appear, at what number they stop, whether a different beginning can give rise to a different community.

## The lava flows of Typhon {#colata}

The mechanic Alnus was carrying a spade. It was the morning after the reading of the list, and with him the doctor Silene, Ilex and Cyperus were climbing to the lava flows. According to the registers the lava had come down from Typhon thirty, ninety and two hundred years before, always on the same side. On the first flow the spade scraped the rock, under a crust of lichens and a dust four millimetres deep. On the second it sank three centimetres, among ferns that reached to the knee. In the wood it sank twelve.

```figura nome=colate
The cover of a lava flow of Themis according to its age, calculated with the rules of the next bench. The dashed lines mark the three flows that were visited.
```

None of them could have watched the same rock for two hundred years. What the three flows offered instead was three moments of a single story, provided that the one of thirty years was destined to become like the one of ninety. This is how Henry Cowles, in 1899, had read the dunes of Lake Michigan, which are older the farther they lie from the shore: he walked inland, and climbed back through the centuries. A series of places of different ages is called a *chronosequence*, and the succession of species in a place born without life is called *primary succession*. The rules that Cyperus wrote that evening contain Treub’s hypothesis: every plant forms soil, and each species needs a different amount of it.

```banco nome=colata titolo="A lava flow through the centuries" vista=time
// Lichens, ferns and trees on a lava flow, and the soil that forms there.

// The soil that the plants form in a year, with respect to that of Themis.
param "soil formed" k = 1 in 0..2;
// The surface occupied by the trees at the beginning, one thousandth.
param "trees at the beginning" a = 0.001 in 0.001..0.05;
// The share covered by the lichens.
state L = 0.001;
// The one covered by the ferns.
state F = 0.001;
// The one covered by the trees.
state A = a;
// The thickness of the soil, in decimetres.
state S = 0;
// The lichens spread on the free rock, and the ferns take the light from them.
L' = 0.3 * L * (1 - L - F - A) - 0.3 * L * F;
// Two centimetres of soil are enough for the ferns to grow at half of their greatest speed.
F' = 0.4 * F * S / (S + 0.2) * (1 - F - A) - 0.02 * F - 0.1 * F * A;
// The trees need five.
A' = 0.2 * A * S / (S + 0.5) * (1 - A) - 0.01 * A;
// Every plant forms soil, and the rain carries a part of it away.
S' = k * (0.005 * L + 0.01 * F + 0.015 * A) - 0.005 * S;
// The age of the oldest flow.
run 200;
// The surface covered by the trees.
show "trees" A;
// The soil, in decimetres.
show "soil" S;
```

For eighty years the lichens prevail, for another sixty the ferns. The trees cover half of the flow after 145 years, and 93% after two hundred; if the soil formed at half the speed they would cover 66% of it, and if it did not form at all the lichens would remain the only inhabitants of the rock. The beginning can be forced, by bringing in fifty times as many trees. The wood comes half a century earlier, and the lichens still arrive first, because each species creates the condition that the next one needs. Over the order the calendar of arrivals has no power.

A slope read as a story can deceive. At Glacier Bay, in Alaska, the glaciers have been retreating since the end of the eighteenth century, and have uncovered ground whose age is known almost to the year; there one meets mosses, shrubs, then alders and finally spruces, and the place became every textbook’s example. In 1995 Christopher Fastie counted the rings of the oldest trees. On the ground uncovered first the spruces had arrived almost at once, without waiting for the long dominion of the alders that is observed on more recent ground. Each stretch of the valley had had a story of its own, which depended in part on the distance from the woods that supplied the seeds.

## Facilitation, tolerance, inhibition {#meccanismi}

In succession Frederic Clements saw the growth of an organism, passing from childhood to maturity through established ages. It led to a dispute with Henry Gleason over the nature of the whole, which chapter 14 will recount with regard to the Earth. The mechanism, for half a century, was almost always assumed to be Treub’s: each species prepares the place for the next, and in preparing it condemns itself to be replaced.

In 1977 Joseph Connell and Ralph Slatyer went back to the evidence, and found it scarce. The order that is observed can arise from three different relations between those that come before and those that come after.

```figura nome=meccanismi
The three possible relations between a species already present and one that arrives later. The curves are calculated with a simple model.
```

In *facilitation* the earlier species improve the conditions of the later ones. In *tolerance* they leave them as they are, and the species follow one another only because some grow quickly and live briefly, while others grow slowly and live long. In *inhibition* the first to arrive keep the others out, and the succession advances when they die. To anyone watching the order of the species the three cases are identical. To tell them apart one must remove the first and observe what happens to the second.

At Glacier Bay the experiment was carried out by Terry Chapin and his collaborators. The roots of the alder house microbes that take nitrogen from the air, and young spruces transplanted under the alders grew more rapidly than on bare ground; but spruce seeds scattered in the same place germinated with greater difficulty than where nothing grew, and in the mature wood competition from the roots held back the young. Facilitation and inhibition were acting together, on different ages of the same plant. In 1994 the authors concluded that no mechanism was sufficient by itself. The order depended in large measure on how long each species lives, how tall it grows and when it arrives.

## Convergence and apparent purpose {#horn}

Under the grey birches of a wood in Princeton forty-seven young trees out of a hundred were sassafras, and none was a birch. Under the beeches eighty were beeches. These are the results of an unusual census, carried out in those years over two hundred hectares by Henry Horn, of the university of the same town, who counted the young trees under each adult, species by species. A table of this kind already contains a future: if every tree, on dying, is replaced by one taken at random from those growing beneath it, the counts allow the wood of the next generation to be calculated, and from that one the wood that follows.

```figura nome=horn
The wood of Princeton according to the table of Horn, generation after generation, from two opposite beginnings. For simplicity all the species live equally long.
```

A wood born of birches alone and one born of beeches alone differ, after eight generations, by four trees in a hundred. Horn compared the final composition with that of the oldest corner of the wood, where the beeches were two and a half centuries old, and found a good agreement. He drew from it an observation best reported in his own words. The convergence, he wrote, is “a statistical property rather than a biological one”. It belongs to every table in which any species can be reached from any other in the same number of steps.

```banco nome=sostituzione titolo="Three generations of plants and the wind" vista=time
// The oldest flow, divided among ferns, shrubs and trees.

// The share of ferns at the beginning: the rest are trees.
param "ferns at the beginning" f = 1 in 0..1;
// The part of the surface that the wind frees in a year.
param "damage of the wind" d = 0.005 in 0..0.05;
// The ferns.
state F = f;
// The shrubs.
state B = 0;
// The trees.
state A = 1 - f;
// The ferns occupy every freed place, and after twenty-five years on average they give way to the shrubs.
F' = d * (B + A) - 0.04 * F;
// The shrubs give way to the trees after fifty.
B' = 0.04 * F - 0.02 * B - d * B;
// Only the wind takes the place from the trees.
A' = 0.02 * B - d * A;
// Four centuries.
run 400;
// The share of the ferns.
show "ferns" F;
// The share of the shrubs.
show "shrubs" B;
// The share of the trees.
show "trees" A;
```

If the wind clears five thousandths of the surface every year, the flow comes to hold 11% of ferns, 18% of shrubs and 71% of trees. The slider for the beginning moves the path and leaves the arrival unchanged. Without wind only trees remain. With damage four times as frequent the three groups divide the surface into equal parts. In a mature community the species of the first years survive thanks to what damages it, as the algae of chapter 12 survived thanks to the starfish.

```calcolo titolo="An arrival that does not depend on the departure"
Let two lava flows be observed, the first covered with ferns alone, the second with trees alone. They could not be more different. After fifty years the ferns occupy 20% of the one and 10% of the other. After a hundred years they occupy 12% and 11% of them. Whoever arrived at that time could no longer say which of the two had been a wood. Each has forgotten its own beginning, without the other having communicated anything to it.

Let $F$, $B$ and $A$ be the three shares, with sum one. Since $B + A = 1 - F$, the first two equations become

$$F' = d - (a + d) \, F, \qquad B' = a F - (b + d) \, B$$

with $a = 0.04$ and $b = 0.02$. The wind adds every year the same quantity of free ground, and what is lost is proportional to what there is. Where the ferns are many more of them disappear than appear, where they are few the opposite happens. The equilibrium can be read directly,

$$F^* = \frac{d}{a + d}, \qquad B^* = \frac{a \, F^*}{b + d}, \qquad A^* = 1 - F^* - B^*$$

Now subtract the equation of one flow from that of the other. The constant term $d$, common to both, disappears. The difference between two histories has only losses and no supply, and dies away with the rates $a + d$ and $b + d$. With $d = 0.005$ the slower is $0.025$ a year, and the difference is halved every $\log 2 / 0.025 \approx 28$ years.
```

Anyone who saw woods with different beginnings all reach the same composition would think of a goal. Ludwig von Bertalanffy called this property *equifinality*, and in 1950 pointed to it as the trait that makes living things seem guided by a purpose. Horn’s table possesses it, and one would search the table in vain for a measure of the error, a reference value, a comparison. The regulator of chapter 1 corrects an error. A wood of this kind forgets its own beginning. The visible effect is the same, and to tell the two cases apart one must know the links.

## The equilibrium of the species on an island {#numero}

Silene lacked a measure. By now she had an order, from the mosses to the trees; but a greenhouse can hold only a certain number of species, and the best guide for estimating it was another theory born on islands. In chapter 1 a lake keeps its own level without any device, because the higher the water stands the faster it flows out. In 1963 Robert MacArthur and Edward Wilson proposed looking in the same way at the number of species on an island: new ones arrive from the sea, ever fewer as the island fills, while those already present may disappear, and more of them disappear when they are many.

```figura nome=isolotti
The species of an islet. The number stops where those that arrive balance those that disappear. The values are those of the model.
```

In the language of chapter 11 the number of species is *regulated*, because what changes it acts with more force when it is far from its own value. The list of the species is not regulated at all.

```banco nome=isolotto titolo="An island in front of the coast" vista=roll
// An empty island, and a coast from which sixty species can arrive.

// The probability that an absent species arrives within the year: it falls with the distance.
param "arrivals" i = 0.03 in 0.005..0.1;
// The probability that a species that is present disappears within the year: it falls with the area.
param "disappearances" e = 0.05 in 0.01..0.2;
// A hundred years of the island.
let N = settling(60, i, e);
// The number of the species, on average over the last fifty years.
show "species on the island" richness(N);
// The share of the final species that were absent fifty years before.
show "new species in half a century" newcomers(N);
```

Each line of the drawing is a species, and the strokes mark the years in which it is present. The curve below them rises for about thirty years and then oscillates around 22, as expected, while the lines go on lighting up and going out as if nothing had been reached. In thirty repetitions the average is 22 species, and 63% of those present at the end were absent fifty years before. On a more distant island, where arrivals are a third as frequent, there are 10 species. On a smaller one, where disappearances are twice as frequent, there are 14.

```calcolo titolo="The number and the turnover"
With twenty species on the island forty are missing, and every year on average 1.2 arrive and one disappears. The number increases. With thirty 0.9 arrive and 1.5 disappear, and the number decreases. Between twenty and thirty there is a value at which arrivals and disappearances are equal.

On the coast let there be $P$ species. Each one, if it is absent, arrives with probability $i$ a year, and if it is present disappears with probability $e$. On average the number $S$ changes every year by $i (P - S) - e S$, and stops at

$$S^* = P \, \frac{i}{i + e}$$

With $P = 60$, $i = 0.03$ and $e = 0.05$ one obtains $22.5$. At equilibrium $e S^* \approx 1.1$ species disappear every year, and as many arrive.

Now look at one of them alone, a fern or a spider. When it is on the island it stays there twenty years on average, when it is absent it spends thirty-three on average before returning. It is therefore present for three eighths of the time, and three eighths of sixty make 22.5. The fern knows no equilibrium, because it is either present or absent. The equilibrium belongs to the number, which none of the sixty species could describe.

A deviation is reduced every year by the fraction $i + e$, and the return time is $1/(i + e) = 12.5$ years. The species are independent, and their number follows a binomial distribution with variance $P \, i e / (i + e)^2 \approx 14$, which corresponds to oscillations of about four species.
```

In the lagoons of Florida there are mangrove islets small enough to be enclosed under a tent. Daniel Simberloff and Wilson counted the insects and the spiders on them, then emptied them with an insecticide and waited. After 250 days the number of species was again close to what it had been, except on the islet farthest from the coast. The species were for the most part different.

Krakatoa gave a less clear answer. The land birds were 13 species in 1908, 31 around 1920 and 30 towards 1933, and MacArthur and Wilson recognised in them an equilibrium already reached. Those who went back half a century later found that the number had gone on growing, and that disappearances were about ten times rarer than the theory required. The island was still changing. Where the prairie had been there was now a wood, and together with the vegetation the level at which the number should have stopped was moving too.

## The relation between species and area {#area}

A larger island holds more species, because its populations are more numerous and disappear more rarely, and because it contains more varied environments. In many archipelagos the number grows as a power of the area, with an exponent close to three tenths. An area ten times as great then holds twice the species.

```figura nome=area
The number of species and the area, with the exponent for which ten times the surface corresponds to twice the species. The numbers are an example.
```

The relation can be travelled backwards, and it then becomes the story of the woods that roads and fields reduce to fragments. To keep a tenth of a wood means to keep about half of its species. The others do not disappear at once: the number falls towards the new level with the slowness of the return time, and for decades a fragment may shelter species already destined to be missing.

The level, too, can be moved by those that arrive. In November 1963 the island of Surtsey emerged from the sea south of Iceland, and since then researchers have recorded every plant on it.

```figura nome=surtsey
The species of plants of Surtsey according to the reports of the Icelandic researchers. Up to 1984 those established permanently are counted, then those present in the year.
```

For twenty years the lava and the sand, devoid of nitrogen, held about ten species. Then came the gulls. A colony began to nest there in 1985, and its guano brings to the ground about forty times the nitrogen that would reach it from the air; inside the colony plants cover 90% of the soil, outside it 7%. A single species has changed the island for almost all the others, as Paine’s starfish had done on the rock. The story has a sequel, which the theory allowed one to expect. The waves have halved Surtsey, the nests favour a few luxuriant grasses, and the researchers foresee that what will remain is a grassland poor in species, as on the neighbouring islands.

## The priority effect {#ordine}

There remained the third question of Krakatoa. One answer hung from a dock in North Carolina: some ceramic tiles that John Sutherland had left in the water to the animals that encrust piles and hulls, and on which he reported in 1974.

```figura nome=mattonelle
Two tiles hung from the same dock in different seasons. Each cell is a place, and the circles at the top are the larvae of the other species, which find nowhere to settle.
```

Those immersed in spring were covered by an ascidian, an animal shaped like a sac; those immersed at the end of summer by a bryozoan, which forms crusts. The larvae of both went on arriving on all of them, and neither community gave way to the other. Whoever had come first held the place. When the arrival of one species determines the fate of those that arrive later one speaks of a *priority effect*, and in 2015 Tadashi Fukami distinguished two ways in which it works: the first arrival can consume what the second needs, or alter the place to its own advantage.

Chapter 12 already contained an example. It was the fourth outcome of competition, in which each species harms the other more than it harms itself and the one that is more numerous at the beginning prevails. With many species the possible outcomes multiply. In 1991 James Drake poured the same species of algae and of minute animals into identical vessels, changing only the order, and obtained different communities.

```banco nome=precedenza titolo="Twenty-four equal islands" vista=roll
// The same species reach twenty-four equal islands, each island in a different order.

// The species of the coast.
param "species" n = 8 in 2..14;
// The average harm between two species, with respect to that which each does to itself.
param "competition" c = 1 in 0.1..1.5;
// Every species tries to settle three times.
let O = orders(n, c);
// The different communities found at the end.
show "final communities" outcomes(O);
// The species of an island, on average.
show "species per island" company(O);
```

When competition is weak the twenty-four islands become alike. With an average harm of two tenths all eight species are found there, in whatever order they came. When the average harm between two species equals the harm that each does to itself, four different communities form on average, with two or three species per island; none of them accepts new arrivals any longer, and none is better than the others. To anyone who saw only one of them, nothing would say that the others had been possible.

Clements and Gleason were both right, in part, and the share of each is assigned by the strength of the competition. With weak links the outcome is written in the conditions of the place. With strong links it depends on the story.

## Savanna and forest {#assetti}

In the tropical regions where between one and two and a half metres of rain fall in a year, savanna and forest are sometimes found side by side, and between the two a gradual passage is almost always missing: intermediate covers are rare. Two communities that exclude one another can also succeed one another in the same place, and the passage from one to the other may not be reversible. In 2011 Carla Staver, Sally Archibald and Simon Levin searched satellite images for what separates the two landscapes. Within that interval the rain and the soil of the one cannot be told from those of the other. The difference lies in fire.

The grass of the savanna dries out and burns, and the flames kill the young trees before they cast a shade. Where trees cover more than four tenths of the ground the grass becomes discontinuous, and the fire cannot cross it. Each of the two landscapes maintains the condition on which it depends.

```figura nome=savana
The cover of the trees while the rain increases and while it diminishes, according to the rules of the next bench.
```

```banco nome=incendi titolo="Fire and shade" vista=time
// The trees of a tropical region, which the fire of the grass can destroy.

// The rain, in metres a year.
param "rain" R = 1.5 in 0.5..3;
// The share of the ground covered by the trees at the beginning.
param "trees at the beginning" v = 0.2 in 0.05..0.95;
// The trees.
state A = v;
// The grass occupies the rest, and burns when it is continuous.
let E = (1 - A) ^ 6;
// The share of years with a fire: one half when the grass covers six tenths.
let f = E / (E + 0.6 ^ 6);
// The trees spread up to the limit of the rain, receive seeds, and lose those that are burnt.
A' = 0.1 * A * (1 - 0.4 / R - A) + 0.005 - 0.1 * A * f;
// Three centuries.
run 300;
// The share covered by the trees at the end.
show "trees" A;
```

With a metre and a half of rain, ground of which trees cover 20% remains a savanna, and settles at 16%. Ground half covered becomes a forest, and reaches 79%. It is the same hysteresis as in chapter 8. If the rain diminishes the forest resists down to one metre a year; once it has disappeared, almost three would be needed to have it back. The values of the equations were chosen so that the interval would coincide with the one observed, and confirmation of the mechanism can come only from observation.

In 1983 Connell and Wayne Sousa asked for stricter evidence from those who spoke of alternative states. The two communities must be in the same environment, and each must last longer than the life of its members. A wood of hundred-year-old trees that after eighty years has not yet been replaced shows only that trees are long-lived. Many famous cases do not pass the examination. To tell a state without return from a very slow return often takes more time than a researcher has.

```laboratorio nome=insula
An island of bare rock, populated by what arrives from the coast. On it one repeats the observations of Krakatoa and Surtsey, the experiment of Simberloff and Wilson and the passage between savanna and forest.
```

## The variety and the constancy of the whole {#varieta}

In 1987 and 1988 Minnesota was struck by its most severe drought in half a century. In one of its meadows David Tilman and John Downing had been following more than two hundred plots for years, and where the species were more numerous the harvest fell less and the recovery was more complete. Chapter 12 had left open the disagreement between Elton, for whom variety makes a community stable, and May, who had obtained the opposite result. Part of the solution lay in that meadow.

In 1996 Tilman separated two quantities that the discussion had confused. In the richer plots the total harvest varied less, while the number of each species varied as much or more.

```figura nome=portafoglio
The harvest of a meadow with one, four and sixteen species. In every case each species varies in the same way and on its own account.
```

```calcolo titolo="The variance of a sum"
A species gives every year either 50 or 150, according to the toss of a coin. On average it gives 100, and it never gives them: every year departs from the average by a half. Beside it let a second species be sown, which follows a coin of its own. In one year out of two the coins disagree, the harvest is 200, and it coincides with the average. Neither of the two plants has become more regular, nor has any means of knowing what the other does. The regularity has appeared in the meadow.

Let a meadow contain $n$ species, each with the same average harvest and with deviation $\sigma$. If the years of different species are independent, the deviation of the total harvest, with respect to the average, is $\sigma / \sqrt{n}$. With four species it is halved, with sixteen it is reduced to a quarter.

Let the two species follow instead the same coin. Together they will give either 100 or 300, and the meadow will be as inconstant as a single species. Between these two extremes are the real cases, in which one part of the lot belongs to each and one part is common. If between any two species the correlation is $\rho$ one has

$$\sigma \sqrt{\frac{1}{n} + \left(1 - \frac{1}{n}\right) \rho}$$

and for great $n$ the deviation does not fall below $\sigma \sqrt{\rho}$. Variety protects from the disturbances that strike the species in different ways, and not from those that strike them all.
```

The effect is in part arithmetic. In 1997 Michael Huston raised an objection: in that meadow the plots poor in species were those that had received more fertiliser, and two causes were mixed. A second experiment, in which the number of species had been assigned at random to 168 sown plots, confirmed the result. The whole can therefore be more constant than its own parts. May’s theorem concerns the single populations, Tilman’s experiment their sum, and the two results are compatible. In the meadow, as on the island of MacArthur and Wilson, what is conserved is a sum, and its addends change.

## Start-ups and contests among programs {#paragone}

Every computer repeats a succession when it is switched on. In its permanent memory there is a program of a few instructions, sufficient to look on the disk for a larger one; this loads another, which prepares the memory and the devices for the operating system; and the system, once the start-up is over, frees the space that its predecessors occupied. It is a perfect facilitation. Every stage exists for the next, and the order was established by a designer.

Among hostile programs one finds inhibition. In August 2016 Mirai infected almost 65,000 devices connected to the network in twenty hours, among them many cameras and many video recorders, by trying a short list of factory passwords. As soon as it had entered it eliminated the programs of the same kind that it found already settled, then closed the services through which it had passed. The place remained occupied. Mirai resided only in temporary memory, and restarting the device was enough to delete it; but the empty device belonged to the first program that reached it, and in the following months dozens of variants contended for the same machines by the same means.

Defences, too, keep the memory of whoever arrived first. In 1960 the physician Thomas Francis observed that among the antibodies against influenza those directed at the first virus met in childhood prevail for the whole of life, even when the present infection is due to another. The memory cells, on which the detectors kept as memory in chapter 7 are modelled, respond before the new ones and occupy their place. To name the phenomenon Francis turned to theology. He called it *original antigenic sin*. Two people exposed to the same viruses in a different order possess different defences.

| Aspect | A clean tooth | A computer being switched on | A lava flow |
| --- | --- | --- | --- |
| First arrivals | The streptococci of the saliva | A few permanent instructions | Cyanobacteria and lichens |
| Effect on the following ones | They offer a hold | They load them into memory | They form the soil |
| Fate of the first | They remain under the others | They are deleted | They lose the light |
| After a reset | The same order, in a few days | The same sequence, in a few seconds | A similar order, in decades or centuries |
| Absence of a stage | Another species takes its place | The start-up stops | Another species takes its place |
| Origin of the order | The relations among the species | The design | The relations among the species |

The succession in the first column takes place every day in everyone’s mouth. In the four hours that follow the cleaning of a tooth, streptococci are from 60 to 90% of the bacteria that settle on it; others adhere to them, then comes a species with an elongated shape to which the last ones attach themselves, and at every brushing it all begins again. The last two rows contain the main difference. In a start-up the sequence is written, and if a link is missing everything stops. In a community it results from what each species does for itself, and if one is missing the order is recomposed, sometimes in another form.

## From the island to the Earth {#terra}

```figura nome=isola_13
The thirteenth loop of the island, the wood on the lava, and what corresponds to it on the Earth.
```

For the greater part of its history the Earth had continents similar to the first flow, with rock, sand and a film of microbes. Plants settled on them between five hundred and four hundred million years ago. The trace that remains, and that geologists know how to read, is mud: rare until then in the sediments of rivers, it becomes common in that period, and its share increases on average twenty-five times, because plants alter the rock into clay and hold it on the banks. The soil on which a wood grows is a product of the woods that preceded it.

Chapter 16 will show what consequences this altered rock has for the climate. Succession adds an observation on how long it lasts. In fresh lava there is phosphorus and no nitrogen, which microbes gather from the air little by little. In very old soils the opposite happens.

```figura nome=suoli
The nitrogen, the phosphorus and the wood of a soil that nothing renews, according to a simple model drawn from the scheme of Walker and Syers.
```

In 2004 David Wardle, Lawrence Walker and Richard Bardgett compared six series of soils in Australia, Sweden, Alaska, Hawaii and New Zealand, from the youngest to those of hundreds of thousands of years and more. In all of them the wood reached a maximum and then declined, while phosphorus became scarce. A community that no disturbance reaches ends by growing poorer. It is renewed by the events that destroy it, an eruption, a landslide, a glacier, because they bring intact rock back to the surface; and so the emerged lands depend in the last analysis on the internal heat of the planet, which raises the mountains and feeds the volcanoes.

To the question of Gaia these places leave two distinctions. The first separates what is conserved in the whole from what changes in the parts: a biosphere in which species have been replacing one another for billions of years can keep a sum constant, like Tilman’s meadow. The second separates an arrival common to all beginnings from an arrival that depends on the story. If the Earth belonged to the first kind its present state would be the expected one, if it belonged to the second it would be one among many possible. To decide, more than one story is needed. Silene had three lava flows, Sutherland dozens of tiles. Of the Earth there exists a single specimen.

## The closing of the greenhouses {#decisione}

That evening Silene wrote the list again in three columns, because in the greenhouses Alnus had recognised the three lava flows. In Bryum, where there were the basins of water and the stove, the mechanic had a cart of stones brought from the youngest slope, with the mosses and the lichens that grew on them. In Bellis the soil was that of a meadow, and there the daisies remained, white and dark, which sowed themselves. Hedera had the deepest soil.

For Hedera Silene would have wanted sixteen species, and Cyperus showed the reason: a harvest entrusted to a single species would have followed all its years, the bad ones included. Laurus, the cook, asked what could be harvested within forty days. The answer was one variety only, the one with leaves of a dark green that already covered the thirty benches; the others would have required a season. Ilex decided for the variety that was ready, and had it written in the register that the doctor was against it.

Cyperus added an observation that concerned all three. The rules of the island in front of the coast provided for arrivals and disappearances, and in a sealed greenhouse the arrivals would be zero: the number of species could only diminish. Alnus answered that for forty days nobody would notice. On the tenth day after the first ash the wind was still favourable, and the doors were closed one after the other with oakum and pitch.

Ilex then asked whether it had ever been done before. Cyperus believed so. The archive of the greenhouses occupied a whole shelf.

## Exercises {#esercizi}

### Exercise: The distance and the closure {#distanza}

In front of an island there is a coast with 80 species. Every year each absent species arrives with probability $0.04$, and each one that is present disappears with probability $0.06$. Calculate the number of species at equilibrium and how many of them change in a year. Repeat the calculation for an equal island, more distant, with half the arrivals. Establish finally what happens to the first island if every arrival is prevented, and after how long the species are reduced to half.

```suggerimento
At equilibrium $i (P - S) = e S$. The turnover of a year is $e S$.
```

```suggerimento
Without arrivals a fraction $1 - e$ of the species remains every year on average.
```

```risposta
Every species is present for a part of the time equal to $0.04 / 0.10$, and the equilibrium is $80 \cdot 0.04 / 0.10 = 32$ species. Every year on average $0.06 \cdot 32 \approx 1.9$ of them disappear, replaced by as many.

With half the arrivals the equilibrium is $80 \cdot 0.02 / 0.08 = 20$. Halving the arrivals does not halve the species, because on a less populated island the disappearances too are fewer.

Without arrivals on average $32 \cdot 0.94^t$ species remain, that is 17 after ten years, and half after $\log 0.5 / \log 0.94 \approx 11$ years. No species disappears faster than before. The constant term has disappeared from the equation, and with it every equilibrium value different from zero. It was the coast that kept the island populated.
```

### Exercise: A meadow of sixteen species {#prato}

The harvest of each species of a meadow varies from one year to the next with a deviation of 40% with respect to the average. Calculate the deviation of the total harvest of sixteen species, first supposing that the years are independent, then with a correlation of $0.25$ between any two species, due to the rain that falls on them all. Compare the second result with that of a meadow with an unlimited number of species.

```suggerimento
Use the formula of the variance of a sum, with $\rho = 0$ and then with $\rho = 0.25$.
```

```risposta
With independent years the deviation is $0.4 / \sqrt{16} = 0.10$, that is 10%. With the correlation it is $0.4 \sqrt{1/16 + (15/16) \cdot 0.25} \approx 0.22$. With infinite species it would not fall below $0.4 \sqrt{0.25} = 0.20$.

From one species to sixteen the deviation falls from 40 to 22 hundredths, and from sixteen to infinitely many it loses two more. The first species that are added reduce the variation a great deal, and beyond about fifteen the advantage is almost exhausted, because there remains the part due to the rain, which is a single coin for all.

A varied meadow is a good defence against an insect that attacks one species, and a modest defence against a drought.
```

### Exercise: The island consumed by the sea {#erosione}

An island loses two hundredths of its own surface every year. The program ignores the loss when it calculates the disappearances. Correct it, so that the probability of disappearing increases in inverse proportion to the area that is left.

```inizio
// The species of an island that the sea consumes.

// The area that is left, with respect to the initial one.
state Q = 1;
// The species at equilibrium with the initial area.
state S = 36;
// The waves take two hundredths of it a year.
Q' = -0.02 * Q;
// This line must be corrected: the disappearances depend on the area.
S' = 0.04 * (60 - S) - 0.03 * S;
// A century.
run 100;
// The area at the end.
show "area" Q;
// The species at the end.
show "species" S;
```

```soluzione confronta=andamento
// The species of an island that the sea consumes.

// The area that is left, with respect to the initial one.
state Q = 1;
// The species at equilibrium with the initial area.
state S = 36;
// The waves take two hundredths of it a year.
Q' = -0.02 * Q;
// On an island reduced to half each species disappears with a double probability.
S' = 0.04 * (60 - S) - 0.03 / Q * S;
// A century.
run 100;
// The area at the end.
show "area" Q;
// The species at the end.
show "species" S;
```

```suggerimento
With half of the area the rate $0.03$ must become $0.06$, with a quarter $0.12$.
```

```sbagliata
state Q = 1;
state S = 36;
Q' = -0.02 * Q;
S' = 0.04 * (60 - S) - 0.03 * Q * S;
run 100;
show "area" Q;
show "species" S;
```

### Exercise: The fire under the trees {#ombra}

A forest covers seven tenths of a region in which one and a half metres of rain fall. The program supposes that the grass always covers nine tenths of the ground, and the forest is destroyed. Correct the line of the grass, taking the shade into account.

```inizio
// A forest, and the grass that can burn.

// The share covered by the trees.
state A = 0.7;
// This line must be corrected: the grass grows where there are no trees.
let E = 0.9;
// The share of years with a fire.
let f = E ^ 6 / (E ^ 6 + 0.6 ^ 6);
// The trees spread up to the limit of the rain, and lose those that are burnt.
A' = 0.1 * A * (1 - 0.4 / 1.5 - A) + 0.005 - 0.1 * A * f;
// Three centuries.
run 300;
// The trees at the end.
show "trees" A;
```

```soluzione confronta=andamento
// A forest, and the grass that can burn.

// The share covered by the trees.
state A = 0.7;
// The grass occupies the ground that the trees leave in the sun.
let E = 1 - A;
// The share of years with a fire.
let f = E ^ 6 / (E ^ 6 + 0.6 ^ 6);
// The trees spread up to the limit of the rain, and lose those that are burnt.
A' = 0.1 * A * (1 - 0.4 / 1.5 - A) + 0.005 - 0.1 * A * f;
// Three centuries.
run 300;
// The trees at the end.
show "trees" A;
```

```suggerimento
The trees and the grass together cover the whole ground. If the trees cover seven tenths of it, three are left for the grass.
```

```sbagliata
state A = 0.7;
let E = A;
let f = E ^ 6 / (E ^ 6 + 0.6 ^ 6);
A' = 0.1 * A * (1 - 0.4 / 1.5 - A) + 0.005 - 0.1 * A * f;
run 300;
show "trees" A;
```

## Further reading {#letture}

- M. Treub, *Notice sur la nouvelle flore de Krakatau*, “Annales du Jardin botanique de Buitenzorg” 7 (1888), pp. 213-223.
- C. A. Backer, *The Problem of Krakatao as Seen by a Botanist*, Weltevreden 1929. The doubts on the sterilisation of the island.
- R. J. Whittaker, M. B. Bush, K. Richards, *Plant Recolonization and Vegetation Succession on the Krakatau Islands, Indonesia*, “Ecological Monographs” 59 (1989), pp. 59-123.
- H. C. Cowles, *The Ecological Relations of the Vegetation on the Sand Dunes of Lake Michigan*, “Botanical Gazette” 27 (1899), pp. 95-117, 167-202, 281-308, 361-391.
- C. L. Fastie, *Causes and Ecosystem Consequences of Multiple Pathways of Primary Succession at Glacier Bay, Alaska*, “Ecology” 76 (1995), pp. 1899-1916.
- E. A. Johnson, K. Miyanishi, *Testing the Assumptions of Chronosequences in Succession*, “Ecology Letters” 11 (2008), pp. 419-431.
- J. H. Connell, R. O. Slatyer, *Mechanisms of Succession in Natural Communities and Their Role in Community Stability and Organization*, “The American Naturalist” 111 (1977), pp. 1119-1144.
- F. S. Chapin and others, *Mechanisms of Primary Succession Following Deglaciation at Glacier Bay, Alaska*, “Ecological Monographs” 64 (1994), pp. 149-175.
- H. S. Horn, *Forest Succession*, “Scientific American” 232 (1975), 5, pp. 90-98. The table of the young trees.
- L. von Bertalanffy, *The Theory of Open Systems in Physics and Biology*, “Science” 111 (1950), pp. 23-29. Equifinality.
- R. H. MacArthur, E. O. Wilson, *An Equilibrium Theory of Insular Zoogeography*, “Evolution” 17 (1963), pp. 373-387; *The Theory of Island Biogeography*, Princeton 1967.
- D. S. Simberloff, E. O. Wilson, *Experimental Zoogeography of Islands. The Colonization of Empty Islands*, “Ecology” 50 (1969), pp. 278-296.
- I. W. B. Thornton and others, *Colonization of the Krakatau Islands by Vertebrates. Equilibrium, Succession, and Possible Delayed Extinction*, “Proceedings of the National Academy of Sciences” 85 (1988), pp. 515-518.
- B. Magnússon and others, *Plant Colonization, Succession and Ecosystem Development on Surtsey with Reference to Neighbouring Islands*, “Biogeosciences” 11 (2014), pp. 5521-5537.
- J. P. Sutherland, *Multiple Stable Points in Natural Communities*, “The American Naturalist” 108 (1974), pp. 859-873.
- J. A. Drake, *Community-Assembly Mechanics and the Structure of an Experimental Species Ensemble*, “The American Naturalist” 137 (1991), pp. 1-26.
- T. Fukami, *Historical Contingency in Community Assembly. Integrating Niches, Species Pools, and Priority Effects*, “Annual Review of Ecology, Evolution, and Systematics” 46 (2015), pp. 1-23.
- J. H. Connell, W. P. Sousa, *On the Evidence Needed to Judge Ecological Stability or Persistence*, “The American Naturalist” 121 (1983), pp. 789-824.
- A. C. Staver, S. Archibald, S. A. Levin, *The Global Extent and Determinants of Savanna and Forest as Alternative Biome States*, “Science” 334 (2011), pp. 230-232.
- D. Tilman, J. A. Downing, *Biodiversity and Stability in Grasslands*, “Nature” 367 (1994), pp. 363-365.
- D. Tilman, *Biodiversity. Population Versus Ecosystem Stability*, “Ecology” 77 (1996), pp. 350-363.
- M. A. Huston, *Hidden Treatments in Ecological Experiments*, “Oecologia” 110 (1997), pp. 449-460.
- D. Tilman, P. B. Reich, J. M. H. Knops, *Biodiversity and Ecosystem Stability in a Decade-Long Grassland Experiment*, “Nature” 441 (2006), pp. 629-632.
- M. Antonakakis and others, *Understanding the Mirai Botnet*, “Proceedings of the 26th USENIX Security Symposium” (2017), pp. 1093-1110.
- T. Francis, *On the Doctrine of Original Antigenic Sin*, “Proceedings of the American Philosophical Society” 104 (1960), pp. 572-578.
- P. E. Kolenbrander and others, *Communication among Oral Bacteria*, “Microbiology and Molecular Biology Reviews” 66 (2002), pp. 486-505.
- T. W. Walker, J. K. Syers, *The Fate of Phosphorus during Pedogenesis*, “Geoderma” 15 (1976), pp. 1-19.
- W. J. McMahon, N. S. Davies, *Evolution of Alluvial Mudrock Forced by Early Land Plants*, “Science” 359 (2018), pp. 1022-1024.
- D. A. Wardle, L. R. Walker, R. D. Bardgett, *Ecosystem Properties and Forest Decline in Contrasting Long-Term Chronosequences*, “Science” 305 (2004), pp. 509-513.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, chapters 15, 16, 17 and 18. Communities, succession, biogeography, diversity.
