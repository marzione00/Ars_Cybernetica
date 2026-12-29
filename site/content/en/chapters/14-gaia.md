---
sottotitolo: Chronicles of Themis · The sealed greenhouses
apertura: According to the registers of the island the greenhouses had been sealed eleven times before then, and eleven times they had governed themselves. The steward Ilex was reassured by this, until he asked where the registers of the other times might be.
copertina: serre
---

## A planet seen from afar {#marte}

In 1965 an English chemist by the name of James Lovelock worked for some weeks of the year in the Californian laboratory from which NASA directed its probes. He was known for having invented a detector able to find minute quantities of foreign substances in the air. He had been asked for an opinion on the instruments that were to look for life on Mars. The biologists of the group were designing devices that would gather a little soil and observe whether anything grew in it. Lovelock objected that such an instrument would have found only a life like ours, and only at the point where the probe had come down.

He was asked what he proposed. He replied that he would look for an order which chemistry by itself is unable to maintain. A planet without life, left to itself for billions of years, arrives at a state in which the substances of the air have finished reacting. Organisms take from the air what they need and pour their waste into it, and a planet that harbours them must have an air in which something does not add up. To notice this a telescope is enough.

In September of the same year the measurements made by a French observatory in the Pyrenees reached the laboratory. The air of Mars was made almost entirely of carbon dioxide. It contained nothing that still had to react. Lovelock concluded that the planet was dead, which did not gladden those who had to justify the expedition. He then thought of the air of the Earth, and noticed that the question had been turned upside down. Its state was so improbable that something had to be maintaining it.

## The improbable air {#aria}

The air of Venus is almost nothing but carbon dioxide, like that of Mars. The Earth lies between the two planets and has an altogether different one. A fifth of it is oxygen, a gas that combines with the iron of the rocks, with the sulphur of the volcanoes and with all organic matter. Left to itself it would disappear. Methane is found there too, and in oxygen methane burns.

```figura nome=arie
The air of three neighbouring planets. For the Earth the carbon dioxide, four parts in ten thousand, is too thin to be drawn.
```

Methane offers the simplest case. There are about 1.9 parts per million of it in the air, and a molecule remains there some ten years before it is destroyed. The quantity present is preserved because every year as much again is poured in. A considerable part comes from microbes that live in marshes, in rice fields and in the gut of ruminants, and another from mines and wells. If all the sources ceased half of it would be left after seven years and almost nothing after a century.

```banco nome=metano titolo="A gas that somebody renews" vista=time
// The methane of the air, in parts per million, between those who produce it and what destroys it.

// The activity of the sources: one is the present one, zero is an extinguished planet.
param "activity of the sources" a = 0 in 0..2;
// For how many years a molecule remains in the air on average.
param "years of residence" T = 10 in 2..30;
// The present quantity.
state M = 1.9;
// The sources pour in 0.19 parts a year, and every year a fraction of it is destroyed.
M' = 0.19 * a - M / T;
// A century.
run 100;
// How much is left.
show "methane after a century" M;
// The level at which the quantity would cease to change.
show "level of equilibrium" 0.19 * a * T;
```

The ratio between the quantity contained in a reservoir and the quantity that passes through it in a year is called the residence time. In the air there are about $3.7 \cdot 10^{19}$ moles of oxygen, and every year respiration and the other oxidations consume $8.4 \cdot 10^{15}$ of them. The quotient is 4,400 years. In a history of billions of years it is an instant. The oxygen that we breathe has therefore been renewed innumerable times, and its quantity is the outcome of a balance, which in principle might have been upset.

```calcolo titolo="The lifetime of a reservoir"
Let $M$ be the quantity contained in a reservoir, $F$ the quantity that enters in a year and $k$ the fraction that leaves. One has

$$M' = F - kM$$

and the equilibrium is found at $M^* = F/k$. The residence time is $\tau = M^*/F = 1/k$. After the inflow has ceased the quantity decreases as $e^{-t/\tau}$, and is halved in a time $\tau \ln 2$. For methane $\tau = 10$ years and the halving requires 6.9 of them.

Oxygen calls for caution. Its main consumption is respiration, which would stop together with photosynthesis, since whoever breathes consumes what the plants have produced. On an extinguished planet the remainder would be eliminated by the rocks and by the gases of the volcanoes, which are much slower, and the oxygen would take some millions of years to disappear.
```

To teach how an improbable state is recognised Lovelock made use of a beach. Whoever arrives there and finds it smooth learns nothing from it. Whoever finds it rippled knows that the wind and the water are at work. Whoever finds a castle there knows that somebody has passed, even without seeing him.

```figura nome=spiaggia
Four states of the same sand, from the most probable to the one that requires a builder.
```

The fourth state is the one that matters. A castle that withstands many tides says that the builder is still on the spot. If the reactions of the air of the Earth came to their end there would remain almost only carbon dioxide, a little nitrogen and no trace of oxygen. The castle has been standing for hundreds of millions of years.

That life has produced this air is nowadays beyond dispute. Lovelock’s assertion was wider. If the air has remained for hundreds of millions of years in a state so far from rest, and if that state is suited to the beings that produce it, perhaps these do more than produce it. They govern it. William Golding, the novelist, lived in the same English village. Lovelock explained the idea to him during a walk, and Golding said that a thing of that size needed a name, and proposed that of Gaia, the Greek goddess of the Earth.

## Five hypotheses with the same name {#cinque}

The name appeared in a short note of 1972. In 1974 Lovelock published with the microbiologist Lynn Margulis the articles that made a scientific hypothesis of it, and in 1979 a book for everybody. The public received it with enthusiasm and the biologists with irritation. A part of the dispute arose from the fact that it was not always clear what was to be discussed. In certain pages life *influences* the environment, in others it *stabilises* it, in others again it maintains it in *optimal* conditions.

In 1988, during the first large conference devoted to the hypothesis, the geophysicist James Kirchner put the matter in order. He distinguished five assertions that all bore the same name, and arranged them from the most modest to the boldest.

```figura nome=gradini
The five versions distinguished by Kirchner. As one climbs, the hypothesis says more and runs a greater risk.
```

The order has a consequence that concerns method. The first two versions are confirmed by a great number of observations, and nobody contests them. To maintain that life influences the environment amounts to remarking that the air contains oxygen. The last three affirm something new, and for each of them proofs of its own are needed. A line of reasoning that presents the proofs of the first and concludes in favour of the third has changed its subject along the way. The reader who meets the word Gaia will do well to ask, each time, on which step the person who uses it is standing.

Lovelock corrected himself on three points. In the reprint of 1987 he acknowledged that he had used the word *optimum* too freely, and spoke from then on of a comfortable state. He also rejected the idea that organisms pursue a purpose. Regulation, if it exists, must be automatic, like that of chapter 1. In the edition of 2000, finally, he declared wrong the hypothesis of the early years, according to which life regulates the planet on its own. What regulates itself would be the whole system, made of the living things, the air, the sea and the rocks. There remains the central version, called homeostatic. It is the one that these chapters take seriously, because it uses a term whose meaning the preceding ones have made precise.

## A voyage in search of sulfur {#viaggio}

A hypothesis is also worth what it leads one to look for. Sulfur is necessary to every living thing, and the rivers carry it continually from the land to the sea. If the land is not to be left without it something must bring it back through the air. The treatises pointed to hydrogen sulfide, the gas of rotten eggs. Lovelock doubted it, since sea water destroys it quickly and nobody smelt it on the open sea. He knew that certain algae produce dimethyl sulfide. In 1971 he embarked on the research ship *Shackleton*, which was going from Wales to Antarctica, with an instrument built at home, and found that gas in the water along the whole route.

The same instrument saw something else. Wherever the ship passed the air contained traces of the gases used in spray cans and refrigerators, which no living thing produces and which nothing seemed to destroy. In 1974 Mario Molina and Sherwood Rowland showed their destination. They rise for decades, and high up they consume the ozone.

The prediction about sulfur succeeded, and it is worth asking which rung it strengthened. That life closes the cycle of sulfur belongs to the second version, in which environment and living things modify each other. That the cycle keeps something at a value is a different statement, and chapter 16 will tell how it went when somebody tried to measure it.

## A dispute of sixty years before {#bosco}

To geologists the discussion about Gaia seemed new. Ecologists had already had it about a wood, as chapter 13 has mentioned. In 1916 the American Frederic Clements maintained that a forest is an organism. It is born on bare ground, goes through ages that always follow in the same order, reaches an adult form, and if it is wounded it rebuilds itself. The following year Henry Gleason replied that these are plants that have come by chance to the same place. Each species grows where it finds the conditions that suit it, and is indifferent to the companions it meets.

```figura nome=bosco
Six species of tree along a slope. The curves are invented, and show what each of the two opinions would lead one to expect.
```

The question could be examined because woods are many. If Clements had been right, on climbing a slope one would have seen all the species change together, as when one passes from one body to another. Robert Whittaker counted them on the Great Smoky Mountains, and in 1956 showed that they almost always change each on its own account. The pollen preserved in lakes tells the same about time. When the ice withdrew every tree moved at its own pace, and for millennia species grew together that today do not meet anywhere. The textbooks now judge both positions extreme, because among the plants of a wood there are aids and hindrances that Gleason neglected. Nobody, however, speaks any longer of the wood as of a body.

The word that took its place was born of the same discussion. In 1935 the Englishman Arthur Tansley, impatient of a metaphor that some were beginning to take literally, proposed to call *ecosystem* the whole made of the organisms and of the physical conditions in which they live. The term keeps the relations that Clements had seen, and adds to them the air, the water and the soil. It drops the idea that the whole has a childhood, a health and a purpose.

Gaia repeats the dispute on a larger scale, with a disadvantage that the ecologists did not have. Woods are compared by the hundred. Of inhabited planets one is known.

## The value of three clues {#indizi}

Toby Tyrrell, an oceanographer of Southampton, has devoted a book to examining the clues that Lovelock had presented. He has reduced them to three. The environment is very well suited to those who live in it. The air and the sea are in large measure the work of life. Conditions have remained stable for billions of years.

The second clue holds, and has already been discussed. The first contains an inversion. In hot springs there live bacteria that grow well at seventy-eight degrees and die in tepid water. In the ice there live others that a spring afternoon would kill. Each of them may declare that its own environment fits it to perfection. The correspondence has been produced by selection, which has altered the organisms while the spring remained as it was.

```figura nome=adattamento
A bacterium and its spring. The curve shows at what temperatures it grows well, generation after generation.
```

A puddle that could reason would find it marvellous how exactly the hole contains it. The observation belongs to the writer Douglas Adams, and it holds for every environment inhabited by beings that adapt. The clue could carry weight only if the Earth offered better conditions than those to which selection has had to resign itself. Tyrrell finds the contrary. During the ice ages, which have occupied the greater part of the last few million years, vegetation was poorer. In much of the sea growth is limited by the lack of usable nitrogen, under an air that is four fifths nitrogen.

The third clue is true in one sense and false in another. The rocks show that for more than three billion years there has been liquid water somewhere on the surface, and in this sense the Earth has remained habitable. The same rocks show that at least twice the ice reached the neighbourhood of the equator, and that carbon dioxide has varied many times over. A distinction is needed between a constant temperature and a temperature that has never gone beyond the limits. The engine of chapter 1 supplies the first. The history of the Earth offers an example of the second, and the question becomes whether a regulator is necessary to obtain it.

## The register of the greenhouses {#registro}

On Themis the three greenhouses had been sealed for two days, and the ground trembled faintly. Ilex had asked the clerk Cyperus to look in the archive for what had happened in the earlier awakenings of the volcano. Cyperus found eleven registers. In each of them, at the reopening, the air was fit to breathe, the temperature moderate and the plants in good health. Eleven times in eleven the greenhouses had governed themselves. Ilex declared that the thing was proved.

The doctor Silene asked where the registers were kept during the closure. Cyperus replied that every register stayed in its own greenhouse, hanging beside the door, so that the conditions might be noted in it up to the last moment. At the reopening it was carried to the archive. She then asked what was done with a greenhouse in which everything had died. Cyperus consulted the regulations. In that case, to avoid contagion, the contents of the greenhouse were to be thrown into the sea. The list included the soil, the plants, the tools and the papers.

The archive could therefore not contain the register of a failure. The eleven greenhouses that had succeeded were perhaps eleven in eleven, perhaps eleven in a thousand. The defect was all the more serious because the archive bore no sign of being incomplete.

## Six coins {#monete}

In 1997 Robert Berner and Ken Caldeira, two students of the carbon cycle, proposed an argument in favour of a thermostat. The carbon contained in the air and in the sea is renewed in about four hundred thousand years. It would be enough for the outflow to exceed the inflow by a quarter for the reservoir to be exhausted in one million six hundred thousand years, and for the Earth to be covered with ice. Nothing of the sort has happened in the last five hundred million years. If each time it had been a matter of luck, the fact would be incredible.

```figura nome=monete
The probability of never having failed, if every 1.6 million years chance decides with even odds. Each vertical mark is worth a hundred thousand times.
```

```banco nome=fortuna titolo="The patience of fortune" vista=curve
// The probability of remaining habitable when each time it is chance that decides.

// How many times in a hundred the planet fails on each occasion.
param "failures in a hundred occasions" q = 50 in 0..100;
// For how many millions of years life has lasted.
param "millions of years" T = 10 in 1..200;
// One occasion every 1.6 million years.
let n = T / 1.6;
// The probability of coming through all of them.
let p = (1 - q / 100) ^ n;
// How many occasions there have been.
show "occasions" n;
// The probability of being still habitable.
show "probability of being still habitable" p;
```

In ten million years the occasions are six, and the probability of coming through them is one in sixty-four. In a hundred million it becomes one in six billion billion. Berner and Caldeira deduce from this that luck has had no part in it. A mechanism must have intervened every time that the carbon was decreasing too much.

The reasoning proves one thing with certainty. A planet governed by chance alone, with probabilities of that size, would not have lasted. It proves less than it seems to if it is used to establish the quality of the mechanism. Between a coin tossed each time and an infallible thermostat there are all the intermediate degrees, and the argument excludes only the first extreme. It overlooks, besides, who is carrying out the calculation.

## The effect of the observer {#osservatore}

To ask why a planet has remained habitable somebody is needed who can reason. On the Earth his appearance required more than three billion years of evolution without interruptions. A planet that became sterile after a billion years has nobody to ask the question. Every observer, wherever he may be, therefore discovers that his own planet has been habitable for a long time, whatever the probability that this should happen. Andrew Watson, whom we shall find again in the next chapter as a collaborator of Lovelock, was among the first to apply this consideration to Gaia. It bears the name of weak anthropic principle, and that of observer selection effect describes it better.

```figura nome=osservatori
Sixty planets whose temperature varies at random, without any mechanism. In mint those that have remained habitable to the end.
```

The effect is not confined to the fact that the planet has survived. It also alters what is read in its history. Take the planets of the figure, which by construction possess no feedback, and examine only those that are left. When their temperature was high it has almost always decreased, and when it was low it has almost always increased.

```figura nome=apparenza
A thermostat that does not exist. The changes are calculated on forty thousand planets without feedbacks, of which about three thousand have survived.
```

A geologist who dug on one of these planets would find for every warming the cooling that followed it, and would infer a regulator from this. His measurements would be exact. What would be missing from his sample are the planets on which one warming had been followed by another. A series of returns observed in the past of a survivor is not enough to prove that it possesses something that brings it back, and does not allow anyone to foresee that it will come back the next time.

## A hundred thousand planets {#pianeti}

It remained to be measured how much mechanism and luck were worth when they act together. In 2020 Tyrrell did so in the way that chapter 3 had suggested for Kauffman’s networks. He built a set of planets at random. He formed a hundred thousand of them. To each he assigned feedbacks drawn by lot, which at certain temperatures warmed it and at others cooled it. He then subjected them to accidents of every size for three billion years, and repeated the history of each a hundred times, with the same feedbacks and different accidents.

The following bench contains a reduced version of that experiment. Every planet has eight reference temperatures, and at each of them a random push. The history is gone through twice. The first is the one that is drawn. The second serves to answer a question that no inhabitant could put to his own history, namely what would have happened on beginning again.

```banco nome=pianeti titolo="Planets drawn by lot" vista=worlds
// A hundred planets with feedbacks drawn by lot, followed for three billion years.

// How strong the feedbacks are, in degrees for every hundred million years.
param "strength of the feedbacks" q = 20 in 0..40;
// The size of the accidents, in the same unit.
param "size of the accidents" d = 15 in 0..30;
// No regulation common to all: the last quantity is zero.
let Z = worlds(100, q, d, 0);
// How many remain habitable to the end.
show "planets habitable to the end" lived(Z);
// Among these, how many would succeed again if the history began anew.
show "would succeed the second time too" again(Z);
```

The second value measures how much of the success belongs to the planet and how much to the history. If success depended on luck alone, whoever had succeeded once would have the second time the same probability as anybody else, and the two numbers would be equal. The reader can verify this by bringing the strength of the feedbacks to zero and the accidents to ten. If it depended on mechanism alone whoever had succeeded would always succeed, and the second number would be one.

With the initial values the planets that are habitable to the end are about seven in a hundred. Among these forty in a hundred would succeed again. The value is almost six times greater than that of any planet whatever, and far from certainty. The survivors generally have better feedbacks than the others, and they have also been lucky. Tyrrell found the same order of magnitude in his own model, which is much more detailed. Of a thousand planets followed twice, among those that succeeded the first time about four in ten succeeded the second time as well.

```figura nome=ripetizioni
Planets begun again a hundred times. In the three cases the overall share of successful histories is the same, seven in a hundred.
```

```avanzato titolo="From the repetition of success to the quality of the mechanism"
Every planet $i$ has a probability $p_i$ of its own of remaining habitable, determined by the feedbacks that have fallen to it. The share of successful histories is the mean $\bar{p}$ of these probabilities. A planet is met among the successful ones with a frequency proportional to $p_i$, and the share of those that succeed again is therefore

$$\frac{\sum p_i^2}{\sum p_i} = \bar{p} + \frac{\sigma^2}{\bar{p}}$$

where $\sigma^2$ is the variance of the $p_i$. If all the probabilities are equal the variance is nil, and one finds $\bar{p}$ again. If every $p_i$ is either zero or one, then $\sigma^2 = \bar{p} (1 - \bar{p})$, and the ratio is one. With $\bar{p} = 0.07$ and a repetition of 40% one obtains $\sigma^2 = 0.023$, that is about a third of the greatest possible value, $0.065$.

For the Earth $\bar{p}$ and $\sigma^2$ are unknown. A single planet, met because it has succeeded, allows us to say that its own $p$ is not nil.
```

Tyrrell found that almost nine planets in a hundred succeeded at least once, and that only one, among a hundred thousand, succeeded all hundred times. He concluded that the long habitability of the Earth was probably an outcome that might have been different. The model is no description of the Earth, whose feedbacks have not been drawn by lot and can be studied one by one. Chapter 16 will do so. Its usefulness lies in having replaced a choice between two words, luck and mechanism, with a measurement that admits intermediate values.

```banco nome=regolati titolo="The same experiment with a thermostat" vista=worlds
// Planets to which a regulation is added that calls them back towards twenty-five degrees.

// How many degrees are corrected in a hundred million years, for every degree of deviation.
param "strength of the regulation" r = 1 in 0..3;
// The strength of the random feedbacks, which may also oppose it.
param "strength of the feedbacks" q = 20 in 0..40;
// The accidents are those of the preceding bench.
let Z = worlds(100, q, 15, r);
// How many remain habitable to the end.
show "planets habitable to the end" lived(Z);
// Among these, how many would succeed again if the history began anew.
show "would succeed the second time too" again(Z);
```

## A selection without descendants {#selezione}

The most severe objection to Gaia came from the biologists. In 1981 W. Ford Doolittle, and shortly afterwards Richard Dawkins, observed that in the living world we know a single cause able to produce complex mechanisms directed to an advantage, and that it requires a population. Bodies regulate their own temperature because they descend from bodies that did so better than others. The Earth has neither parents nor children, and does not compete with other earths for room. Nothing can have selected it in that way.

The argument is solid, and contains a premise that Doolittle himself, thirty years later, wished to examine again. He distinguished between reproducing and lasting. Among many things that do not reproduce, the more durable become with time the more frequent, because the others have disappeared. It is a poor selection, which builds nothing and confines itself to preserving. It can nevertheless act even on a single planet, on condition that this passes through many successive arrangements.

```figura nome=setaccio
A planet that changes arrangement. The duration of each is drawn by lot between one and a thousand, and none is favoured.
```

In 2018 Tim Lenton and five colleagues gave the name of sequential selection to a process of this type. When the activity of organisms makes the environment unstable an upheaval follows, many species become extinct and a different arrangement begins. When it makes it stable the arrangement lasts. An observer who arrives at random will almost certainly find a durable arrangement.

```calcolo titolo="The expectation of a random observer"
Let the duration $L$ of an arrangement be drawn in such a way that every power of ten between 1 and 1,000 is equally likely. The median duration is then the root of 1,000, about 32.

An instant taken at random falls in an arrangement with a probability proportional to its duration. The probability that the arrangement met lasts less than $x$ is

$$\frac{x - 1}{1000 - 1}$$

and the median becomes 500. Whoever observes meets arrangements that typically last sixteen times longer than the typical one. None of them has been improved. What has changed is the way in which they are counted.
```

The reader will recognise the homeostat. Chapter 2 had listed what is needed by a search by trial, that is a limit, something that jumps when it is exceeded, a source of alternatives and the possibility of failing several times. On the Earth the alternatives are supplied by evolution, which never ceases to introduce organisms with new effects. The jump is the extinction of a part of them. The last requirement is the most delicate. A failure must be serious enough to change the arrangement, and not so serious as to extinguish every form of life. The extreme glaciations seem to have had this measure, and nothing guaranteed that they would.

## Three hypotheses before the facts {#paragone}

| Observed fact | Life undergoes the environment | Life and environment alter each other | Life regulates the environment |
| --- | --- | --- | --- |
| The air is far from chemical equilibrium | Contrary | Expected | Expected |
| Organisms do well where they live | Expected | Expected | Expected |
| Some biological novelties have caused catastrophes | Contrary | Expected | To be explained |
| The climate has varied greatly | Expected | Expected | To be explained |
| The Earth has been habitable for more than three billion years | With much luck, or with a geological thermostat | With a share of luck | Expected |

The second row distinguishes nothing, although it is the one most often quoted. The first eliminates the hypothesis according to which life would be a passenger. The last favours the third hypothesis, and favours it less after the observer has been taken into account. Tyrrell draws from this a verdict contrary to Gaia in the homeostatic form, and favourable to a coevolution without a guaranteed outcome. Others, among them Lenton, hold that regulation is real in some cycles and that the problem is to explain its origin. The writer Ferris Jabr, who has gathered many examples of the action of life on the planet, prefers to speak of the Earth as a living being, and understands the word in a wider sense than that of the biologists.

These pages will not decide the question with a definition. Chapter 3 had shown that stability is a clue to regulation and does not constitute a proof of it. It is now possible to say precisely what is missing. A loop is needed of which the parts, the sign and the speed are known, and one must be able to say what would happen if it were interrupted. A proof of this kind does not depend on who observes, because the working of a loop can be studied even on a planet destined to fail.

Another measure comes from the textbooks. *Ecology* by Michael Cain, William Bowman and Sally Hacker and *Biology: How Life Works* by James Morris and colleagues, published in 2011 and in 2016, count together more than fifteen hundred pages. None contains the names of Lovelock and of Gaia. Both teach however, as something established, that the air is the work of living things, that forests modify the climate and that the cycles of the elements pass through microbes. The first two rungs of Kirchner have entered the textbooks without their name. The other three have stayed outside, and the two books do not explain why.

## From the island to the Earth {#terra}

From this chapter on the direction is reversed. The Earth is the subject, and the island serves to understand it. The three sealed greenhouses have over the Earth an advantage that no geologist possesses. They are three, they start from different conditions and they can be opened again.

```figura nome=isola_14
The fourteenth loop of the island, the sealed greenhouses, and what answers to it on the Earth.
```

The Earth is a greenhouse of which we possess a single register, written by those who still live in it. Two ways are left for judging it. One can build similar greenhouses on paper, as Tyrrell did with his hundred thousand planets. One can also look through the glass, search for the loops one by one and ask what each would do if the disturbance were greater. The two following chapters take the second way, the first with the flowers of Bellis and the second with the stones of Bryum.

## Two colours in Bellis {#fiori}

Ilex removed the eleven registers from the table. He asked the mechanic Alnus to forget the past awakenings and to tell him, for any greenhouse whatever, what loop might have restrained its temperature. Little could be seen through the panes. The wind was pushing the ash out to sea, and above the island the sky was clear. The sun was stronger than it had been in living memory, and in Hedera, the first greenhouse, the leaves were beginning to droop.

In Bellis, the second, the temperature was almost that of the day of the closing. Alnus watched for a long time. The ground was covered with daisies, and there were two varieties of them. The dark ones, which before the closing had been the more numerous, were reduced to a patch in the coolest corner. The white ones occupied all the rest. Nobody had sown anything, and the flowers could not have known that the greenhouse would grow warmer.

## Exercises {#esercizi}

### Exercise: An imperfect thermostat {#imperfetto}

A planet possesses a thermostat that works ninety-nine times in a hundred. An occasion for failure presents itself every 1.6 million years. Calculate the probability that the planet remains habitable for a hundred million years and for three billion. Then determine how many times in ten thousand the thermostat might fail for the probability of lasting three billion years to be one half.

```suggerimento
The occasions are 62.5 in a hundred million years and 1,875 in three billion.
```

```suggerimento
If the probability of failing on one occasion is $q$, one must have $(1 - q)^{1875} = 1/2$.
```

```risposta
For a hundred million years one obtains $0.99^{62.5} \approx 0.53$. For three billion $0.99^{1875} \approx 6.5 \cdot 10^{-9}$, that is less than one in a hundred million. For the probability to be one half one needs $q = 1 - 2^{-1/1875} \approx 3.7 \cdot 10^{-4}$, about four failures in every ten thousand occasions. A thermostat that would appear excellent to whoever observed it for a hundred million years would be wholly insufficient for the entire history of life. The calculation supposes that the occasions are independent and all alike, and that a failure is irreparable.
```

### Exercise: Four assertions {#quattro_affermazioni}

Place each of the following sentences on one of Kirchner’s five steps, and indicate what observation could refute it. The first says that the forests of the Amazon produce a part of the rain that falls on them. The second says that when the Earth grows warmer marine organisms remove more carbon dioxide, and cool it. The third says that plankton emits substances that form clouds for the purpose of protecting itself from the sun. The fourth says that no temperature would be better than the present one for the whole of living beings.

```suggerimento
Look in each sentence for the word that makes it stronger than the one before.
```

```suggerimento
A sentence that contains a purpose requires a proof about the purpose, different from the one about the effect.
```

```risposta
The first is influential. It would be refuted by a measurement of the vapour emitted by the trees that turned out to be negligible compared with that coming from the sea. The second is homeostatic, since it describes a loop that opposes the change. It would be refuted by a warm period in which the removal had decreased. The third is teleological. The emission and the clouds can be measured, and would prove only the effect. For the purpose one would have to show that the substance has been selected for that effect, and that the advantage returns to those who produce it more than to the neighbours who do not. The fourth is optimising, and it would be refuted by a warmer or a colder age in which life had been more abundant and more varied.
```

### Exercise: Trusting to chance {#alla_sorte}

The planets of the program possess random feedbacks. Change the program so that they have none, and so that success depends on the accidents alone. The rest must remain unchanged.

```inizio
// Two hundred planets with feedbacks drawn by lot.

// This line must be corrected: the second quantity is the strength of the feedbacks.
let Z = worlds(200, 20, 10, 0);
// How many remain habitable to the end.
show "planets habitable to the end" lived(Z);
// Among these, how many would succeed again if the history began anew.
show "would succeed the second time too" again(Z);
```

```soluzione
// Two hundred planets all alike, entrusted to the accidents.

// No feedback.
let Z = worlds(200, 0, 10, 0);
// How many remain habitable to the end.
show "planets habitable to the end" lived(Z);
// Among these, how many would succeed again if the history began anew.
show "would succeed the second time too" again(Z);
```

```suggerimento
If the correction is right the two values become almost equal.
```

```sbagliata
let Z = worlds(200, 10, 10, 0);
show "planets habitable to the end" lived(Z);
show "would succeed the second time too" again(Z);
```

### Exercise: An air that is preserved {#aria_conservata}

The methane of a planet is destroyed and nobody produces it. Add a source that pours in 0.19 parts per million a year, and observe that the quantity is maintained. The rest must remain unchanged.

```inizio
// A gas that nobody renews.

// The initial quantity, in parts per million.
state M = 1.9;
// This line must be corrected: the source is missing.
M' = 0 - M / 10;
// A century.
run 100;
// How much is left.
show "methane after a century" M;
```

```soluzione confronta=andamento
// A gas that is renewed in the measure in which it is destroyed.

// The initial quantity, in parts per million.
state M = 1.9;
// The source makes up for the destruction.
M' = 0.19 - M / 10;
// A century.
run 100;
// How much is left.
show "methane after a century" M;
```

```suggerimento
The quantity does not change when what enters is equal to what leaves.
```

```sbagliata
state M = 1.9;
M' = 0.1 - M / 10;
run 100;
show "methane after a century" M;
```

## Further reading {#letture}

- J. E. Lovelock, *A Physical Basis for Life Detection Experiments*, “Nature” 207 (1965), pp. 568-570.
- J. E. Lovelock, *Gaia as Seen through the Atmosphere*, “Atmospheric Environment” 6 (1972), pp. 579-580; J. E. Lovelock, L. Margulis, *Atmospheric Homeostasis by and for the Biosphere: The Gaia Hypothesis*, “Tellus” 26 (1974), pp. 2-10.
- J. W. Kirchner, *The Gaia Hypothesis: Can It Be Tested?*, “Reviews of Geophysics” 27 (1989), pp. 223-235.
- R. A. Berner, K. Caldeira, *The Need for Mass Balance and Feedback in the Geochemical Carbon Cycle*, “Geology” 25 (1997), pp. 955-956.
- T. Tyrrell, *On Gaia. A Critical Investigation of the Relationship between Life and Earth*, Princeton University Press, Princeton 2013, chapters 1, 9 and 10.
- T. Tyrrell, *Chance Played a Role in Determining Whether Earth Stayed Habitable*, “Communications Earth & Environment” 1 (2020), 61.
- W. F. Doolittle, *Natural Selection through Survival Alone, and the Possibility of Gaia*, “Biology & Philosophy” 29 (2014), pp. 415-423.
- T. M. Lenton and others, *Selection for Gaia across Multiple Scales*, “Trends in Ecology & Evolution” 33 (2018), pp. 633-645.
- F. Jabr, *Becoming Earth. How Our Planet Came to Life*, Random House, New York 2024, introduction and author’s note.
- J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, new edition 2000. The beach is on pp. 30-36, the voyage on pp. 94-98, the corrections in the preface of 2000 and in the glossary.
- J. E. Lovelock, R. J. Maggs, R. A. Rasmussen, *Atmospheric Dimethyl Sulphide and the Natural Sulphur Cycle*, “Nature” 237 (1972), pp. 452-453; M. J. Molina, F. S. Rowland, *Stratospheric Sink for Chlorofluoromethanes*, “Nature” 249 (1974), pp. 810-812.
- F. E. Clements, *Plant Succession*, Carnegie Institution, Washington 1916; H. A. Gleason, *The Structure and Development of the Plant Association*, “Bulletin of the Torrey Botanical Club” 44 (1917), pp. 463-481; A. G. Tansley, *The Use and Abuse of Vegetational Concepts and Terms*, “Ecology” 16 (1935), pp. 284-307.
- R. H. Whittaker, *Vegetation of the Great Smoky Mountains*, “Ecological Monographs” 26 (1956), pp. 1-80; J. T. Overpeck, R. S. Webb, T. Webb, *Mapping Eastern North American Vegetation Change of the Past 18 ka: No-Analogs and the Future*, “Geology” 20 (1992), pp. 1071-1074.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, pp. 8-14, 348-349 and 536; J. Morris and others, *Biology: How Life Works*, second edition, Freeman, New York 2016.
