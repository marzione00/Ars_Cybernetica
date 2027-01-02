---
sottotitolo: Chronicles of Themis · The line left blank
apertura: The steward Ilex opened the register of offices at the line of the governor, dipped his pen and realised that he did not know what to write. In a year he had found many things that governed themselves, and none of them was the one he was looking for.
copertina: registro
---

## A letter from Ternate {#ternate}

In February 1858 Alfred Russel Wallace was at Ternate, a small volcanic island of the Moluccas, writing an essay that he would send to Charles Darwin. He wished to explain why animals with a conspicuous defect and nothing to make up for it are never met with in nature. For his English readers he chose an object that all of them had seen. The action of the principle that he was proposing, he wrote, was exactly like that of the centrifugal governor of the steam engine, which corrects irregularities almost before they appear. No imbalance, in the animal kingdom, can reach a considerable size: it would make itself felt at the very first step, rendering existence difficult.

The essay was read in London on the first of July, together with some pages by Darwin. It is the first text in which natural selection is presented to the public, and it contains a comparison between a machine built by an engineer and a process that has had no builder. The comparison is a happy one, and it has a defect, which is the concern of this chapter. Two things that behave in the same way may exist for different reasons. The reasons decide what will happen when conditions change.

The preceding chapters have examined regulators of every kind, one at a time. They can now be set out on the same table.

## Three names for one line {#riga}

Within two days the ship of the inspector would arrive, to collect the registers of the islands of the archipelago. The steward Ilex sent for the mechanic Alnus, the doctor Silene and the clerk Cyperus, and showed them the line. As long as the register had stayed in the archive nobody had asked questions. This time it would be read, and an empty line would have called for an explanation.

Alnus proposed to write there the name of the workshop that had built the engine. The speed had stayed at sixteen turns because someone had calculated the weight of two balls, and whoever designs a machine governs it even from afar. Silene objected that no workshop had foreseen the cards of the boats. The Thymus discovered them because it possessed four hundred detectors taken at random, and because the useful ones were kept. She proposed to write that the island was governed by its own trials. Cyperus recalled the lamps. Nobody had designed them, nobody had tried them, and in four days they had stopped.

Ilex observed that each of them was right about a part of the island. He asked how one could know, in front of something that governs itself, to which of the three cases it belonged.

## Three identical lines {#tracciati}

The first answer is discouraging. As long as conditions remain ordinary the distinction is impossible.

```figura nome=tracciati
The deviation of three regulators under the same disturbance: a valve with a stop, a body that tires, a chemical reaction.
```

```banco nome=tre_regolatori titolo="The same disturbance for three regulators" vista=time
// A machine, an organism and a chemical reaction under the same steady disturbance.

// The disturbance. The ordinary one is 0.3.
param "disturbance" d = 0.3 in -2..3;
// The deviation of the machine.
state x = 0;
// The deviation of the organism.
state y = 0;
// The strength of the organism: one when it is rested.
state w = 1;
// The deviation of the chemical reaction.
state z = 0;
// The valve answers in proportion, as far as its stop.
x' = d - max(-1.5, min(1.5, x));
// The body answers according to its strength.
y' = d - w * y;
// Strength is restored slowly, and a large deviation consumes it quickly.
w' = 0.05 * (1 - w) - 0.004 * min(abs(y), 5) ^ 4 * w;
// The reaction grows faster and faster with the deviation, and cannot fall below zero.
z' = d - (exp(z) - 1);
// The time of the observation.
run 24;
// The deviations at the end.
show "deviation of the machine" x;
show "deviation of the organism" y;
show "deviation of the rocks" z;
```

With the ordinary disturbance the three deviations at the end are 0.30, 0.30 and 0.26. An observer with a thousand days of quiet measurements would have a thousand confirmations of the same thing. When the disturbance is raised to 2 the machine reaches its stop, and from that moment offers no further resistance. The organism holds for a time that depends on its reserves, then yields faster than the machine. The chemical reaction has no stop and contains the deviation. With a disturbance of −1.2 the parts are reversed, because a rock can consume less gas than usual, and cannot consume less than nothing.

The limits tell the origin. The stop of the valve is where a builder judged that no storm would arrive. The reserves of a body are enough for the difficulties that its ancestors overcame most often. The limits of the reaction are where the laws of chemistry place them, and those laws were not written to protect anyone. To know a regulator one must question its failures, or its history.

## The cost of a regulator {#fatica}

History can be measured in attempts. Suppose that one has need of an apparatus like Ashby’s, formed of units connected to one another with strengths taken at random, and that it must be stable; chapter 2 had found that most of them are not. A designer who knows the theory builds it at the first attempt. Whoever does not know it has three other possibilities.

```figura nome=fatica
The attempts needed to obtain a stable apparatus, according to the number of units. The vertical axis proceeds by powers of ten.
```

The first is to try at random, and its cost grows faster and faster. The second is to try at random *starting from what has worked best*. Up to eight units the advantage does not exist, and copies even cost more. With eleven units the ratio is nineteen to one in favour of the copies, and with twelve it exceeds eighty. It is the difference between selection and luck, and it becomes visible only if the problem is difficult enough. The third possibility requires no search. If each unit is connected to few others stability is the ordinary case, and it is enough not to go out of one’s way to avoid it.

These are the three origins that were being discussed on the island. Design spends knowledge. Selection spends attempts, and spends few of them because it keeps the result of the earlier ones. Spontaneous order spends nothing, and nothing precise can be asked of it either.

## The three conditions {#condizioni}

Gerald Edelman had received the Nobel Prize in 1972 for the structure of antibodies, and devoted the following years to asking what the immune response, the evolution of species and, according to his hypothesis, the brain had in common. From this he drew the three conditions that chapter 5 has already recalled. There must be a source of variety that does not depend on what will be encountered. There must be a repeated encounter with an independent environment. There must finally be a way of multiplying, by preference, the variants that have done best in the encounter. The word selection is used broadly, and for the case of the biosphere precision is necessary.

One can take away one condition at a time and observe what remains.

```figura nome=condizioni
Four hundred detectors of sixteen positions in front of a card, which is replaced halfway through the experiment. Average of a hundred trials.
```

```banco nome=condizioni titolo="Taking away one condition at a time" vista=time
// How many detectors are suited to a card, when variety, encounter and copies are at work.

// The errors of copying: nearly all of them spoil, one in a hundred makes suitable a detector that was not.
param "variety" v = 0.01 in 0..0.1;
// How much the encounter with the card lengthens the life of the suitable detectors; zero means not at all.
param "effect of the encounter" c = 0.8 in 0..0.95;
// The part of the vacant places that goes to copies; the rest goes to new detectors, taken at random.
param "part of the copies" m = 1 in 0..1;
// The share of the suitable detectors, which are absent at the beginning.
state x = 0;
// The places that fall vacant at every round.
let F = 0.1 * (1 - c) * x + 0.1 * (1 - x);
// The part of these places that falls to suitable detectors.
let A = m * (x * (1 - v) + 0.01 * v * (1 - x)) + (1 - m) * 0.01;
// Those who arrive less those who leave.
x' = F * A - 0.1 * (1 - c) * x;
// Three hundred rounds.
run 300;
// The share at the end.
show "suitable detectors, in per cent" 100 * x;
```

In the program each of the three sliders can be brought to zero. Without variety a suitable detector would never appear. Without any effect of the encounter the share remains tiny. Without copies the share rises to about five per cent and stops, although the suitable detectors live five times longer than the others.

The last case is that of chapter 14. What lasts longer becomes more frequent, and when it disappears it takes with it what made it lasting. The next one begins again from the start. Duration selects, and does not accumulate.

```calcolo titolo="The limit of a search without copies"
Begin from detectors of two positions only. Of four that arrive at random one has none correct, two have one, one has both, and the average is one correct position. Whoever has one lives 1.41 times as long as whoever has none, whoever has two lives twice as long. In the office, therefore, the best are found more often than they arrive, and the average of those present rises to 1.17. Then it rises no more. Every new detector is taken at random like the first, and knows nothing of the one whose place it takes.

In the figure the positions are sixteen, and a detector with $k$ correct positions lives on average for a time proportional to $2^{k/2}$. When the vacant places go to detectors taken at random, the share of those with $k$ correct positions is proportional to the frequency with which they arrive multiplied by the length of their life,

$$p_k \propto \binom{16}{k} \left( \sqrt{2} \right)^k$$

It is the distribution of sixteen loaded coins, each of which gives heads with probability $\frac{\sqrt{2}}{1 + \sqrt{2}} \approx 0.586$. The average is $16 \cdot 0.586 \approx 9.4$, the value at which the line stops. Chance alone would have given eight of them, and duration has added little more than one.

Prolonging the experiment is of no use, because the ceiling does not depend on time. With copies the ceiling does not exist. Whoever takes the vacant place begins from what another had reached, and the climb continues as long as the errors of copying allow it.
```

## The defences and the intruders {#difese}

With the three conditions one can read again the story that occupies the second part, that of the cards and of the health office. The table that follows sets it beside the regulators of the other parts.

```figura nome=griglia
Ten regulators and the three conditions. A yellow box indicates that the condition is satisfied because someone takes charge of it.
```

An analyst studies the captured virus, writes the stretch that recognises it and distributes it. The list of signatures is a design, and the only part that takes place by itself is the comparison with the files. The detectors taken at random possess variety and encounter, and when a useful one dies no trace of it remains. The office with memory keeps the detector that has succeeded and withdraws it from replacement, but it draws no descendants from it, and asks a person to confirm that the card discovered was really harmful. The lymphocytes multiply, and ask nothing of anyone. When programmers gave their own systems the name of immune systems, the name described an intention, which the table allows us to measure box by box. Filling them all would have a price. Chapter 8 showed what a defence can do when it multiplies its own responses by itself and mistakes its target.

The computer virus occupies a symmetrical row. It multiplies without help and meets an environment that eliminates it or spares it. It lacks variety. An ordinary program in which one instruction is changed at random almost always ceases to work, and as far as is known no virus has become something new thanks to its own errors of copying. The variants that pursue one another in chapter 9 were written by someone. The race between attack and defence is a coevolution in which, on both sides, one box is occupied by a person.

In 1990 it became known what happens when all three conditions are satisfied. Tom Ray, a biologist who had studied the forests of Costa Rica, wrote a program of eighty instructions able only to copy itself, and placed it in an imaginary computer, simulated inside a real one, whose language tolerated errors. He had chosen that enclosure on the advice of other scholars, who feared an escape. He let some copies turn out wrong. Within a few hours programs of forty-five instructions appeared, which did not know how to copy themselves and used for this purpose the instructions of their neighbours. They were parasites, and nobody had written them. Later there appeared programs that resisted the parasites. Ray called that world Tierra, which in Spanish means Earth, and the real Earth is the subject that remains.

## What nobody has sought {#ordine}

The lamps of chapter 3 stopped because of a property of networks with few connections. The cells of the pan were born of a flow of heat, and disappeared when the cook Laurus put out the fire. The stones of the pavement, in chapter 4, came back to the same number after every blow, and nobody knew it. The third origin is the hardest to see, because it leaves neither a drawing nor a genealogy. No interest contributes to the thermostat of the rocks in chapter 16. Calcium dissolves faster when it is warm, and the climate is held back as a result.

Stuart Kauffman has long maintained that order of this type is the raw material of selection, which works better on systems that are already ordered to begin with. Nicolis and Prigogine add an observation that closely concerns our subject. They describe complexity as a balance between what innovates and what holds back, and place on its two sides two ways of losing it. On one side there is a system in which each element acts on its own account, on the other a uniform state, which crushes every fluctuation, and which they compare to a fossil. They call it, in quotation marks, homeostatic.

The word is the same with which Lovelock described the health of the Earth. In the first case it indicates what is left when the life of a system is over, in the second what preserves it. The disagreement dissolves if one asks *what* is kept constant. An animal holds the temperature of its blood still in order to be able to move in every season. If it held every quantity still it would be a statue. Of a regulator it is worth knowing three things: which quantity it holds, which ones it lets vary in order to succeed, and to whose advantage.

## The biosphere before the three origins {#biosfera}

| Question | The machine | The organism | The biosphere |
| --- | --- | --- | --- |
| Where the rule comes from | From a design | From a long selection | From many origins, one loop at a time |
| Seat | In a drawing | In the genes | Nowhere |
| Object of the regulation | A value chosen by others | What made it possible to leave descendants | Some quantities, none of which is a purpose |
| Which disturbances it knows | Those foreseen | Those met by the ancestors | Those slow enough |
| Consequence of a failure | A repair | A death, and others continue | Another arrangement, with other inhabitants |
| Path of improvement | When someone corrects the drawing | From generation to generation | It does not improve, and it may last |

The last column sums up the fourth part. The biosphere contains regulators produced by selection, such as the microbes that bring the nitrogen of the sea back into proportion with phosphorus, and each of them acts for itself. It contains regulators that nobody has selected, such as the rocks. It may have been favoured by duration, because the unstable arrangements have disappeared and no observer could have witnessed them. As a whole it has no descendants, and none of its properties can have been refined for the good of the whole.

The Earth is governed in many places and in many ways, and it is not governed as a single thing. In this way one can answer, for the Earth, the question that the blank line put to Ilex. The statement is weaker than Lovelock’s and stronger than the one according to which life is a passenger. It has the advantage that it can be refuted. It would be refuted by the discovery of a loop that runs through many species, that costs each of them something, that benefits the whole alone, and that has been maintained without any way of excluding those who do not contribute.

## The observable predictions {#eta}

A single planet does not allow luck to be told from stability. Chapter 14 showed it by beginning again a hundred times the history of each planet, and no astronomer can do that. If many planets of different ages could be observed, however, a measurement would be possible.

```figura nome=eta
The part of the planets still habitable that is lost in three hundred million years, according to age. A hundred thousand planets calculated for each hypothesis.
```

The two populations are chosen so that after three billion years the same part of them is left, seven in a hundred. If only luck counts, the risk of an elderly planet is equal to that of a young one. If some planets possess better loops than others the risk diminishes with age, because the worst have already disappeared. It is selection by duration alone made visible. Demographers know this effect, and know that it can deceive: the risk of each planet has remained what it was, and the list of those present has changed.

```banco nome=censimento titolo="The number of planets needed" vista=curve
// Two censuses of habitable planets, and how far their difference exceeds the error of sampling.

// The habitable planets observed at each age.
param "planets observed at each age" n = 100 in 20..1000;
// The part that remains habitable between the first and the second billion years.
param "survivors of the second billion years" p = 0.48 in 0.1..0.9;
// The part that remains habitable between the second and the third.
param "survivors of the third billion years" q = 0.61 in 0.1..0.9;
// The error of the difference between two shares.
let e = sqrt((p * (1 - p) + q * (1 - q)) / n);
// Above two errors chance becomes an unlikely explanation, above three a very unlikely one.
show "difference, measured in errors" (q - p) / e;
```

The values of the program are those of the second population. A hundred planets for each age are not sufficient, three hundred are. Today not even one is known for certain besides our own. Telescopes are only beginning to analyse the air of some planets of other stars, and the search for an improbable atmosphere, which Lovelock proposed in 1965, is part of their programmes. A measurement of the ages will require much more. If it succeeded, it would say that some planets are more stable than others. Whether the merit belongs to the rocks or to life would remain to be established, by comparing those that are inhabited with those that are not.

## The pilot {#pilota}

The ship of the inspector appeared two days after the opening of the greenhouses. Posidonia, the harbour pilot, went out to meet it in a boat, and Ilex accompanied her with the register under his arm. The inspector leafed through it, came to the empty line and asked who governed the island. Ilex told him the truth. The inspector reflected. The thing was unusual, he answered, and up to that point it did not seem to him worrying. Posidonia was looking ahead. The open sea forgives. The entrance of the harbour was forty metres wide, between two reefs, and none of the devices of Themis could have passed through it by itself. She had two tugs made fast.

```figura nome=pilota
The angle of the ship from the route, for three ways of giving orders to the tugs.
```

```banco nome=pilota titolo="Two tugs and a heavy ship" vista=time
// A pilot who makes the tugs pull according to the angle that he foresees.

// How many minutes ahead the pilot looks.
param "minutes ahead" a = 2 in 0..12;
// In how many minutes the ship obeys: a laden ship takes longer.
param "inertia of the ship, in minutes" M = 8 in 2..12;
// The angle from the route, in degrees.
state p = 20;
// How much the angle changes in a minute.
state r = 0;
// The pull of the tugs.
state f = 0;
// The angle follows the turning.
p' = r;
// The turning follows the pull with the delay of the ship.
r' = (f - r) / M;
// The pull follows the orders with a delay of three minutes.
f' = (-0.8 * (p + a * r) - f) / 3;
// Half an hour.
run 30;
// The angle and the turning at the entrance of the harbour.
show "angle at the entrance, in degrees" p;
show "turning, in degrees a minute" r;
```

A pilot who looks only at the angle makes the ship oscillate more and more. He is the regulator of chapter 1 with an excessive delay. Posidonia asked two questions, how much the ship weighed and how much coal was left to her. Then she gave orders that seemed wrong, making the tugs pull the opposite way while the bow was still far from the route.

```calcolo titolo="The origin of the eight minutes"
The bow is twenty degrees from the course, and the ship is approaching it by two degrees a minute. Let the tugs cease to pull. The ship does not stop: by its own inertia it goes on turning, more and more slowly, and covers in all as many degrees as it would in eight minutes at the initial rate, that is sixteen. It will stop at four degrees from the course. Posidonia does not look at the twenty degrees of the compass. She looks at those four, which no instrument shows, and gives her orders as if the ship were already there.

Let $p$ be the angle, $r$ the turning and $f$ the pull. The ship obeys according to $r' = (f - r)/M$. The pilot considers the foreseen angle $q = p + a r$, which changes with speed

$$q' = r + \frac{a}{M} (f - r)$$

When $a = M$ the two terms in $r$ cancel out, and $q' = f$ remains. The quantity that the pilot has in mind obeys the pull without any inertia. The weight of the ship has not disappeared. It has been placed in the head of the pilot, with the right value, and from that moment it no longer disturbs the regulation.

Let the ship be more laden than the pilot believes, and its inertia twelve minutes. The degrees covered will be twenty-four, and the bow, which in the mind of the pilot stops four degrees before the course, goes beyond it by four. The terms do not cancel out, and the oscillation reappears. The regulator is as good as the model that it contains.
```

Every good regulator of a system must be a model of that system. It was proved in 1970 by Roger Conant and W. Ross Ashby, the inventor of the homeostat, in a theorem whose title is its own conclusion. The hypotheses are more restrictive than the title suggests, since the proof concerns regulators that are at once the most effective and the simplest. The case of the pilot shows its meaning. The balls of the machine contain the model of their builder, the lymphocytes the one that their ancestors paid for with their lives. The biosphere contains no model of itself. It contains, for a short time now, beings able to make one.

The reader will already have drawn the consequence. Human beings are today modifying the climate much faster than the rocks can correct it, and none of the fast loops that we know was selected to do so in their place. The Earth has overcome worse. It did so with other inhabitants, and over times in which a civilisation finds no shelter. Whoever trusts that the planet will govern itself mistakes the duration of life for his own. The entrance of the harbour is narrow, and for that stretch someone is needed who knows the ship.

## Two proposals for governing {#proposte}

In 1979 somebody proposed to take the helm. It was Lovelock, and he wrote that, if an ice age were approaching, it would be enough to pour into the air the gases of spray cans, each molecule of which holds back heat thousands of times better than one of carbon dioxide. In the preface of 2000 he judged his own idea foolish. In the meantime it had become known that those gases destroy the ozone. Some ten years later the oceanographer John Martin, who had found in iron the substance missing from some seas, jokingly promised an ice age in exchange for half a tanker of iron. The trials made from 1993 onwards have confirmed that the plankton grows, and have shown that the iron sinks in a few days and that a great part of the carbon dioxide absorbed returns to the air.

In both cases the sign of the loop was right. What was missing was the model of all the rest, which in the first case included the ozone and in the second the fate of the dead plankton. This is precisely what the theorem of Conant and Ashby asks of a governor.

Those who administer forests and parks have adopted a more modest rule, called adaptive management. Every decision is treated as an experiment. One declares beforehand what one expects, measures what happens, and corrects both the action and the model that had suggested it. It is a feedback loop in which the model learns too. It requires however that one be able to make mistakes without losing everything, and for this reason it suits a wood better than a planet.

Lovelock added a warning that he has not had to withdraw. Whoever broke the loops that today work by themselves would have to replace them one by one, and take on, without term, the office of engineer of the planet. There are reserves of air and of water that nobody has ever had to keep in order. The first task of whoever wished to govern the Earth would be to know what already governs it, and not to touch it.

## Six egoists on an island {#coabitanti}

In the game *Cohabitants* six species contend for the thirty-six territories of an island, and the reasoning of the daisies is put to the test in a match. Each feeds on what another leaves in the air, and the temperature depends on all of them. The star grows at every turn, and the volcano emits gas or ash without warning. If the climate leaves its limits nobody wins. The reader can govern one species, or let all of them be governed by calculation and choose each time what will give them most colonies at the end of the turn.

```laboratorio nome=game
Twelve turns in relief on the territories of Themis, for one to four people, and an air that everybody breathes. A guided match explains its rules.
```

```figura nome=partite
The share of islands still habitable at the end, in five hundred matches for each case.
```

Six selfish species preserve the island in little more than half of the cases. The number conceals two different situations, which can be told apart by observing their tastes. When each is better off in the climate opposite to the one that it produces the islands saved are nearly three out of four. When each thrives in the climate that it produces twelve out of a hundred are left. The species are equally selfish in the two cases. In the first the excess of each returns to its own harm and slows it down, as happens to the daisies. Regulation can arise among players who think only of themselves, provided that the direction of the effects is favourable, and nothing obliges the direction to be so. The clouds of Nubilia, which repeat the hypothesis discussed in chapter 16, do not shift the result. Where they do not cool the air the islands saved are just as many.

A species can instead take account of the common temperature, and give up some colonies. If only Anhela does so, which by breathing warms the air, the islands saved become seventy-two out of a hundred. It gains by this too, because on an island that lasts more points are collected, and goes from 166 to 176 on average. The others however gain twice as much, and Anhela comes first more rarely. Whoever shows restraint bears alone the cost of a benefit that goes to all. Darwin would have recognised the difficulty. A prudent variety succumbs within its own island, and could spread only if islands had daughters. This is one of the reasons why living beings should not be expected to restrain themselves for the good of the planet. A species that did so after calculating the consequences would be a novelty.

## From the island to the Earth {#terra}

Eighteen loops, met one in each chapter, keep Themis at work. The map of the island is complete. Some were designed, others searched at random, others arranged themselves, one is an old enemy that has become indispensable. They touch one another at many points, because the water of the engine feeds the greenhouses and the volcano that heats the boiler darkens the Sun. Nobody has tuned them to one another.

```figura nome=isola_18
The eighteenth loop of the island, the whole island, and what answers to it on the Earth.
```

Lovelock saw a similar map in the Earth, and called it by a single name. It was a fruitful intuition, from which there was born a way of studying the air, the rocks and living beings together that nobody disputes today. The name also suggested a unity that the loops do not show. Margulis preferred to speak of many ecosystems that form a very large one, and the calculations of these pages prove her right.

Until yesterday the loops closed without anybody knowing it. It is an observation of 2018, by Tim Lenton and the philosopher Bruno Latour. Now one species knows them, alters some of them and could build new ones. They called Gaia 2.0 an Earth in which a part of the regulation were conscious. It would be the first time that the line of the governor is filled in, and the chapter suggests reflecting, before taking up the pen, on how narrow the entrance of the harbour is.

## The line {#fine}

The ship was moored at four in the afternoon. The nine hundred inhabitants had come down to the harbour for the mail, and knew nothing of the cards, of the frost and of the line. Some complained of the vegetables. The inspector returned the register of offices, and asked whether the line was to stay as it was.

Ilex had prepared his answer during the night. He wrote two words, which the inspector read aloud with some hesitation: *sine gubernatore*. In the column for remarks he added a reference to the other registers, one for the engine, one for the tanks, one for the lamps, one for the stones, four for the offices, one for the pond and three for the greenhouses. Below it he noted that over the last two kilometres the ship had had a pilot.

Cyperus blotted the ink and pointed something out. The registers of the whole year proved that Themis was still inhabited. From the islands of the archipelago that had been left deserted nobody had ever brought one.

Ilex asked him to write that down as well.

## Exercises {#esercizi}

### Exercise: A patient planet {#paziente}

A planet passes from one arrangement to another. One in fifty is lasting and remains for a billion years, all the others last a million years each. Calculate how many arrangements follow one another on average before a lasting one is found, what part of the time the planet spends in lasting arrangements, and what changes in the second cycle compared with the first. Say in what respect the process differs from the selection of the lymphocytes.

```suggerimento
If each arrangement is lasting with probability $p$, the first lasting one comes on average after $1/p$ attempts, including the last.
```

```suggerimento
In an average cycle there are forty-nine short arrangements and one lasting one.
```

```risposta
With a probability of one in fifty, fifty arrangements are needed on average, that is, forty-nine failures that occupy forty-nine million years. The failures are almost all of them, and the time that they occupy is little. The time spent in lasting arrangements is $1000/1049 \approx 95\%$.

In the second cycle nothing changes, and the probability of success is still one in fifty, since no copy of the lasting arrangement has remained. A lymphocyte that recognises an invader leaves instead many descendants, which start from what it had reached.

Whoever visited the planet at any instant would almost certainly find it in good condition, and might attribute an ability to it. The planet is almost always in good condition, and has never become more skilful at finding it.
```

### Exercise: Three censuses {#censimenti}

In two regions of the galaxy many planets have formed, a thousand for each age considered. In the first there are still habitable 475 of those one billion years old, 187 of those of two, 73 of those of three. In the second the numbers are 248, 120 and 73. Calculate for each region the part of the planets that outlives the second billion years and the part that outlives the third. Say in which region the planets differ in stability, and whether one can conclude from it that life regulates them.

```suggerimento
Divide each number by the preceding one.
```

```suggerimento
If all ran the same risk, the two ratios would be equal.
```

```risposta
In the first region the ratios are $187/475 \approx 0.39$ and $73/187 \approx 0.39$. The risk is constant, and luck is enough to explain it. In the second they are $120/248 \approx 0.48$ and $73/120 \approx 0.61$. Those that have grown old run a smaller risk.

The risk can decrease without any planet having changed. Take a hundred fragile ones, of which one in five remains at every billion years, and a hundred robust ones, of which three in five remain. The first billion years are passed by 40%, the second by 50% of those that are left, the third by 56%. Each group has kept its own risk, and among the old the fragile have almost disappeared. The numbers of the second region are therefore the sign that the planets were different from the outset.

One cannot conclude from it that life regulates them. The difference might depend on the rocks, on the size or on the star. One would have to compare, in the same region, inhabited planets and planets without life.
```

### Exercise: Vacant places {#posti}

In the program the places that fall vacant all go to new detectors, taken at random. Modify it so that they all go to copies of those present. The rest must remain unchanged.

```inizio
// An office in which the suitable detectors live long and leave no copies.

// The share of the suitable detectors.
state x = 0;
// The places that fall vacant at every round: those that are suitable live five times longer.
let F = 0.02 * x + 0.1 * (1 - x);
// This line is to be corrected: the number is the part of the places that goes to copies.
let m = 0;
// The part of the places that falls to suitable detectors.
let A = m * (0.99 * x + 0.0001 * (1 - x)) + (1 - m) * 0.01;
// Those who arrive less those who leave.
x' = F * A - 0.02 * x;
// Three hundred rounds.
run 300;
// The share at the end.
show "suitable detectors, in per cent" 100 * x;
```

```soluzione confronta=andamento
// An office in which the suitable detectors live long and leave copies.

// The share of the suitable detectors.
state x = 0;
// The places that fall vacant at every round: those that are suitable live five times longer.
let F = 0.02 * x + 0.1 * (1 - x);
// All the places go to copies.
let m = 1;
// The part of the places that falls to suitable detectors.
let A = m * (0.99 * x + 0.0001 * (1 - x)) + (1 - m) * 0.01;
// Those who arrive less those who leave.
x' = F * A - 0.02 * x;
// Three hundred rounds.
run 300;
// The share at the end.
show "suitable detectors, in per cent" 100 * x;
```

```suggerimento
The share must remain almost nil for about a hundred rounds, and then exceed ninety per cent.
```

```sbagliata
state x = 0;
let F = 0.02 * x + 0.1 * (1 - x);
let m = 0.5;
let A = m * (0.99 * x + 0.0001 * (1 - x)) + (1 - m) * 0.01;
x' = F * A - 0.02 * x;
run 300;
show "suitable detectors, in per cent" 100 * x;
```

### Exercise: A ship heavier than expected {#carica}

The pilot has prepared his orders for a light ship, which obeys in two minutes. This one takes eight. Correct how far ahead he looks at the angle, so that the ship does not oscillate. The rest must remain unchanged.

```inizio
// A pilot who believes the ship lighter than she is.

// The angle from the route, in degrees.
state p = 20;
// How much the angle changes in a minute.
state r = 0;
// The pull of the tugs.
state f = 0;
// The angle follows the turning.
p' = r;
// The ship obeys in eight minutes.
r' = (f - r) / 8;
// This line is to be corrected: the number in front of r is how far ahead he looks, in minutes.
f' = (-0.8 * (p + 2 * r) - f) / 3;
// Half an hour.
run 30;
// The angle at the entrance of the harbour.
show "angle at the entrance, in degrees" p;
```

```soluzione confronta=andamento
// A pilot who knows the inertia of the ship.

// The angle from the route, in degrees.
state p = 20;
// How much the angle changes in a minute.
state r = 0;
// The pull of the tugs.
state f = 0;
// The angle follows the turning.
p' = r;
// The ship obeys in eight minutes.
r' = (f - r) / 8;
// He looks ahead by as much as the inertia of the ship.
f' = (-0.8 * (p + 8 * r) - f) / 3;
// Half an hour.
run 30;
// The angle at the entrance of the harbour.
show "angle at the entrance, in degrees" p;
```

```suggerimento
The calculation in the chapter gives the value for which the inertia disappears from the forecast.
```

```sbagliata
state p = 20;
state r = 0;
state f = 0;
p' = r;
r' = (f - r) / 8;
f' = (-0.8 * (p + 4 * r) - f) / 3;
run 30;
show "angle at the entrance, in degrees" p;
```

## Further reading {#letture}

- A. R. Wallace, *On the Tendency of Varieties to Depart Indefinitely from the Original Type*, “Journal of the Proceedings of the Linnean Society. Zoology” 3 (1858), pp. 53-62.
- G. M. Edelman, *Neural Darwinism. The Theory of Neuronal Group Selection*, Basic Books, New York 1987, chapter 1. The three conditions of selective systems.
- R. C. Conant, W. R. Ashby, *Every Good Regulator of a System Must Be a Model of that System*, “International Journal of Systems Science” 1 (1970), pp. 89-97.
- T. S. Ray, *An Approach to the Synthesis of Life*, in *Artificial Life II*, edited by C. G. Langton and others, Addison-Wesley, Redwood City 1991, pp. 371-408.
- S. A. Kauffman, *The Origins of Order. Self-Organization and Selection in Evolution*, Oxford University Press, New York 1993.
- G. Nicolis, I. Prigogine, *Exploring Complexity. An Introduction*, W. H. Freeman, New York 1989, chapter 4.
- T. M. Lenton and others, *Selection for Gaia across Multiple Scales*, “Trends in Ecology & Evolution” 33 (2018), pp. 633-645.
- T. Tyrrell, *Chance Played a Role in Determining Whether Earth Stayed Habitable*, “Communications Earth & Environment” 1 (2020), 61.
- T. M. Lenton, B. Latour, *Gaia 2.0*, “Science” 361 (2018), pp. 1066-1068.
- J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, new edition 2000, pp. ix, 123-124 and 139-140. The proposal, the withdrawal and the warning.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, pp. 422-423 for the trials with iron and 518-520 for adaptive management.
