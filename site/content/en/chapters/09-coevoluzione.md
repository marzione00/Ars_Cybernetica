---
sottotitolo: Chronicles of Themis · The rewritten card
apertura: The card of the third greenhouse had come back with two holes moved, and no memory had recognised it. The steward Ilex asked how many times this could be repeated, and which of the two sides would tire first.
copertina: corsa
---

## The queen and the mammals {#regina}

In the second book of Alice the Red Queen takes the child by the hand and drags her into a frantic run. When they stop Alice notices that they are still under the same tree. In that country, the Queen explains, “it takes all the running you can do, to keep in the same place”. Lewis Carroll published the scene in 1871. A century later a palaeontologist in Chicago, Leigh Van Valen, chose it to give a name to a result that had surprised him.

Van Valen had collected the dates of appearance and disappearance of more than twenty-five thousand groups of fossil organisms. For each group he had asked how many of its genera were still present one million years after their appearance, after two, after ten. A species that has existed for a long time has passed many tests, and one would expect its probability of extinction to decrease with age. The counts said otherwise. Of the 1,585 genera of mammals half were left after three million years, half of that half after six, and so on. Age brought no advantage.

```figura nome=sopravvivenza
How many genera of mammals survive to a given age. The vertical scale is logarithmic, and a constant probability of extinction appears on it as a straight line.
```

The article came out in 1973 in the first volume of a journal that Van Valen had founded himself. The explanation proposed there attributes the result to the other organisms. If a species improves, the environment of the species with which it interacts grows worse by as much. Each of them must change continually in order to keep the same chances of survival, and the time that has passed does not build up into any advantage.

The regularity of the line has been disputed. As early as 1975 John Sepkoski maintained that most of those curves bend. The explanation has had better fortune than the fact that it was meant to explain. The chapter examines its content by means of calculation, and tries to establish what it costs, to somebody who runs, that somebody else is running too.

## The mud of Heverlee {#stagno}

A race between organisms usually lasts too long to be observed, and those who took part in it long ago have disappeared. In a pond near Leuven, at Heverlee, things are different. It is inhabited by water fleas, crustaceans a few millimetres long, and by a bacterium, *Pasteuria ramosa*, that makes them sterile. Both the water fleas and the bacterium produce resting forms that fall to the bottom and stay alive there for decades. The mud settles one layer above another, and keeps the two populations in order.

Ellen Decaestecker and her colleagues extracted the mud in columns, cut them into layers of two centimetres, each corresponding to a period of two to four years, and woke what they contained. They could thus expose the water fleas of one layer to the bacteria of the same layer, to those of an earlier one and to those of a later one. Neither of these last two encounters had ever taken place in the pond.

```figura nome=stagno
The mean share of water fleas infected. The hosts come from one layer of mud, the parasites from the same layer or from the neighbouring ones.
```

The contemporary bacteria infected 65% of the hosts, those of the past 55%, those of the future 57%. A parasite is therefore adapted to the host of its own time, and loses effectiveness when the host changes. The comparison between the layers revealed a second fact as well. From the oldest to the most recent the ability to infect contemporaries had remained almost the same. The two adversaries had been transformed for decades without any shift in the outcome of their encounters.

In Australia the same story was brought about by men. In 1950 the myxoma virus was released in order to reduce the number of rabbits. The strain that was used killed nearly every animal infected, 99.8% in the experiments. Within a few years less lethal strains prevailed, which left the rabbit the time to pass them on, and later the rabbits became more resistant. Since then both the virus and the host have gone on changing.

The parasite of malaria defends itself by changing masks. It lives in the red cells of the blood, from whose surface one of its proteins protrudes, and the defences learn to recognise it. It has some sixty different recipes for the same protein and uses one at a time. When the antibodies against the first abound, the few parasites that have passed to another multiply. The influenza virus does more. Its message is divided into eight pieces, and if two different viruses enter the same cell there come out of it offspring with pieces of the one and of the other. Besides the small changes of every year, a form that nobody has ever encountered can thus appear all at once.

## The rewritten card {#versioni}

On Themis the doctor Silene began with that question of Ilex’s which could be calculated. A card has sixteen positions. The office keeps the memory of every harmful card that has been found, and a memory recognises any card that has eight positions in a row equal to its own. Whoever writes the card must therefore alter it so that it differs from all the versions already used in every group of eight positions. The question was how many times this can be done.

The mechanic Alnus supplied the missing piece of information. He had tried the card on an isolated machine, changing one hole at a time, and had found that the wrong hours depended on the positions from the fifth to the tenth. The other ten could be modified without putting an end to the damage. The six in the middle had to stay as they were, or the card would have become harmless.

```figura nome=riscritta
The versions of the card of the third greenhouse. The positions from the fifth to the tenth, in red, are those on which the damage depends.
```

The possible versions are four. The result seems incompatible with the ten free positions, which allow 1,024 different writings. What limits it is a single window of eight positions, the one that goes from the fifth to the twelfth. Six of its positions are obligatory, and the two that remain admit four combinations. At the fifth version one of them is repeated, and the corresponding memory recognises the card. This also explains why two holes had been enough the first time. One preceded the harmful part and one followed it, and every window of eight positions contained at least one of them.

```calcolo titolo="How many versions a card has"
Let $\ell$ be the number of positions, $r$ the threshold of recognition and $f_i$ the number of positions that can be changed in the window of $r$ positions that begins at the $i$-th. Two versions fail to recognise each other only if they differ in every window. In the window $i$ one can write $2^{f_i}$ different combinations, and each can be used once. The number $V$ of versions therefore satisfies

$$V \leq 2^{f}, \qquad f = \min_i f_i$$

When every position is free one has $f = r$, and the limit is reached. It is enough to write the card by repeating a group $w$ of $r$ positions. Every window then contains the positions of $w$, rotated, and two different groups give different windows everywhere. The versions are $2^r$, that is 256 with $r = 8$.

For the card of the third greenhouse the windows that begin at the positions 3, 4 and 5 contain the whole of the harmful part. One has $f = 8 - 6 = 2$, and $V \leq 4$.
```

```figura nome=finestre
Three cards. The cross marks a position on which the damage depends, the dot a position that can be changed. In amber the windows with the fewest free positions.
```

The figure shows what matters for the result. If the six necessary positions were scattered along the card the versions would rise to thirty-two, although the free positions are still ten. If the damage depended on no position in particular they would be 256. A defence that remembers finds an end to the race when it can observe the whole of what its adversary is unable to change.

```banco nome=versioni titolo="Rewriting a card as long as it is possible" vista=strings
// A card is rewritten until every other version would be recognised by the memories of the previous ones.

// The equal positions in a row that are enough for a memory to recognise a card.
param "threshold" r = 8 in 6..10;
// The positions that can be changed, marked with 1; the six with 0 do the damage.
let M = set("1111 0000 0011 1111");
// The versions, in the order in which they are written.
let V = versions(M, r);
// How many they are.
show "possible versions" size(V);
```

When the threshold is lowered to six the card has a single version, because a window can contain the harmful part and nothing else. At ten the versions become sixteen. A low threshold would thus seem preferable, and chapter 5 has already shown its price. With six positions in a row every memory would also recognise one card of the island in eleven, and there would be false alarms without end.

```avanzato titolo="Why the writer is never stuck before the time"
Suppose that every position is free and that $v < 2^r$ versions have already been written, chosen in any way provided that none recognises another. There is always a further one. Associate a node with every combination of $r - 1$ positions, and with every combination of $r$ an arc that leads from the node formed by the first $r - 1$ to the one formed by the last. In a card the successive windows form a path of $\ell - r + 1$ arcs, one for each window.

In the window $i$ the arcs already travelled are $v$, all different. Two arcs of the window $i$ enter every node and two arcs of the window $i + 1$ leave it, and the versions already written use as many on the way in as on the way out. If a free arc enters a node, a free arc leaves it. A free arc of the first window can therefore be extended to the last one, and the path that is obtained is a new version.

The versions are exactly $2^r$, whatever the order in which the writer chooses them. With some obligatory positions the argument fails, because a node can have two arcs on the way in and one on the way out, and a writer who chooses badly can stop before $2^f$.
```

The prediction was confirmed. The card of the third greenhouse appeared twice more on different boats, rewritten each time, and each time the office took a few days to find it. After the fourth version it did not come back. Silene reminded Ilex that the calculation held with a reservation. The office has ten places for memory, and four versions found room there. With a card of 256 versions the first ones would have been forgotten before the last were used, and the writer could have started again from the beginning.

## An archipelago that changes its method {#inseguimento}

Two months later a new card arrived. It produced the same wrong hours with a different arrangement of holes, and the harmful part now occupied the last positions. No version of the previous card resembled it. Whoever was writing had given up the old card and composed another.

The clerk Cyperus questioned the offices of the other islands of the archipelago. There were two kinds of them. Some looked with greater attention at the left half of the cards, others at the right. On every island the writer observed which offices were more common and prepared the cards against those. The islands, in their turn, abandoned the method that brought them the greater damage.

Let $h$ be the share of the offices that look to the left, and $p$ that of the cards written against them. A card passes when it meets the office against which it was written. If the offices of the left prevail it pays to write against them, and $p$ increases. When $p$ exceeds one half looking to the left becomes a disadvantage, and $h$ decreases.

```figura nome=inseguimento
The two shares in the course of time. The blue circle marks the point at which both are equal to one half.
```

```banco nome=inseguimento titolo="Offices and cards chase each other" vista=phase
// The islands abandon the method that is struck the most, the writer turns against the most common one.

// How quickly the islands change their method.
param "speed of the offices" a = 0.1 in 0.02..0.3;
// How quickly the cards change.
param "speed of the cards" b = 0.1 in 0.02..0.3;
// The share of the offices that look to the left.
state h = 0.8;
// The share of the cards written against them.
state p = 0.5;
// The mean of the cards that pass, accumulated day by day.
state m = 0;
// A method spreads when the cards aimed at it are fewer than half.
h' = -a * h * (1 - h) * (2 * p - 1);
// A kind of card spreads when the offices that it can deceive are more than half.
p' = b * p * (1 - p) * (2 * h - 1);
// A card passes when it meets the office against which it was written.
m' = (h * p + (1 - h) * (1 - p)) / 700;
// Five turns with the initial values.
run 700;
// The mean of the whole period.
show "cards that pass, on average" m;
```

The two shares follow a closed orbit. With the initial values a turn lasts 140 days, and the share of the cards that pass oscillates between 40% and 60%. The mean of five turns is one half. When the speed at which the islands change their method is doubled the mean does not move. The same happens when that of the writer is doubled. An island that observed only its own progress would see periods of success and periods of difficulty, and might attribute the former to merit and the latter to bad luck.

```calcolo titolo="The mean that does not move"
The model is

$$h' = -a \, h (1 - h)(2 p - 1), \qquad p' = b \, p (1 - p)(2 h - 1)$$

From the first equation one obtains

$$\frac{d}{dt} \ln \frac{h}{1 - h} = \frac{h'}{h (1 - h)} = -a \, (2 p - 1)$$

After a complete turn $h$ returns to its initial value, and the integral of the left-hand side is zero. So is that of the right-hand side, and the mean of $p$ is $1/2$. For the same reason the mean of $h$ is $1/2$.

A card passes with probability

$$q = h p + (1 - h)(1 - p) = \frac{1}{2} + \frac{(2 h - 1)(2 p - 1)}{2}$$

From the second equation $2 h - 1$ is the derivative of $\frac{1}{b} \ln \frac{p}{1 - p}$. The product $(2 h - 1)(2 p - 1)$ is therefore the derivative of a function of $p$ alone, and its integral over a turn is zero. The mean of $q$ is $1/2$ whatever $a$, $b$ and the starting point may be.
```

The result is stronger than the metaphor of the Queen requires. Running faster brings no advantage on average, even to somebody who alone runs faster than the other. Stopping would on the contrary be harmful. If the islands kept the method of the left, with $h = 0.8$, all the cards would end up being written against it, and eight out of ten would pass.

```avanzato titolo="The adversaries of yesterday and of tomorrow"
The quantity $b \ln [h (1 - h)] + a \ln [p (1 - p)]$ stays constant along every orbit, as one verifies by differentiating it. The orbits are therefore closed and their size depends on the starting point. Near the centre the period is $4 \pi / \sqrt{a b}$, that is 126 days with $a = b = 0.1$. Farther away it is longer.

The experiment of Heverlee can be repeated on the model, by exposing the cards of one day to the offices of another. Near the centre $h$ varies as a cosine and $p$ as the corresponding sine, a quarter of a turn behind. The cards prove more effective against the offices of a quarter of a turn before, less effective against those of a quarter of a turn after, and against their contemporaries they have a mean success of $1/2$. In the pond the greatest success was observed against contemporaries. The model does not reproduce that result. If new variants appear continually the delay of the parasite becomes shorter, and when it is small in comparison with the duration of a layer of mud the maximum moves towards the present. Sylvain Gandon and others showed in 2008 how much caution the reading of experiments of this kind requires.
```

## Landscapes that move {#paesaggi}

The model of the archipelago contains only two methods and two kinds of card. A real card has sixteen positions, an office has a hundred detectors, and every modification acts on the other parts of whoever makes it. To deal with this case Silene turned to an image introduced by Sewall Wright and made calculable by Stuart Kauffman.

To every combination of traits there corresponds a fitness, that is, a measure of the success of whoever possesses it. Combinations that differ in a single trait are neighbours. The whole forms a landscape with peaks and valleys, on which a species climbs by trying one trait at a time and keeping the changes that are of advantage. When it reaches a peak it stops.

This holds as long as the landscape stays still. The fitness of a parasite also depends on the host, and that of a card on the detectors that examine it. Every step taken by one species on its own landscape deforms that of the other.

```figura nome=terreno
The landscape of a species with two traits, while the other species changes. The number gives the fitness at the point where the species stands.
```

In Kauffman’s model every species has $N$ traits, each with two values. The fitness is the mean of $N$ contributions, one for each trait. The contribution of a trait depends on its own value, on that of $K$ other traits of the same species and on that of $C$ traits of the other. To every combination of these values a number is assigned, drawn at random between zero and one, once and for all. Nothing is supposed about the meaning of the traits. Only two quantities are left, the number of internal links and that of the links with the adversary.

```figura nome=legami
The links between the traits of two species, with six traits, K equal to two and C equal to one.
```

In turn each species tries to change a trait, and keeps the change if its own fitness grows. That of the other may then increase or decrease. The race ends when neither of the two can improve with a single change. Kauffman compares this state to the Nash equilibrium of the theory of games, with the warning that the moves examined are only the neighbouring ones.

```banco nome=coppia titolo="Two species, and how much each weighs on the other" vista=race
// Two species with twenty-four traits adapt to each other for 250 generations.

// On how many other traits of the same species the effect of each trait depends.
param "internal links" K = 8 in 0..23;
// On how many traits of the other species it depends.
param "links with the other species" C = 8 in 0..24;
// The first species.
let A = species(1, 24, K);
// The second, of the same kind.
let B = species(1, 24, K);
// The race: in every generation one of the two tries a change.
let R = race(A, B, C, 250);
// The fitness of the first in the last third of the race.
show "fitness of the first" fitness(R, 1);
// That of the second.
show "fitness of the second" fitness(R, 2);
// It is 1 if neither of the two can improve any more.
show "races that have stopped" settled(R);
```

With the thirty repetitions the last value becomes the share of the races that have stopped. When $C$ is brought to one more than half of them stop, and the mean fitness comes close to 0.69. With $C = 8$ almost none stops and the mean is 0.60. With $C = 20$ it goes down to 0.54. A combination taken at random has 0.5 on average, and in this last case the fitness obtained by two hundred and fifty attempts is almost what one would have without any selection.

```figura nome=corse
Three races of two species, which differ only in the number of links between one and the other.
```

Every change that was kept was of advantage to whoever made it. The mean fitness stays low nevertheless, since the gain of one species alters the ground of the other, which stood high and is moved from there towards the average. The next section calculates the point at which the two effects balance.

## At what height one stops {#altezza}

The calculation requires two quantities, the gain from a change of one’s own and the loss due to a change of the other’s. The second is obtained in a few lines. A contribution that depends on the trait changed by the adversary is drawn again. Before, its mean value was the fitness of the species; afterwards, its mean value is one half. The better adapted a species is, the more it has to lose.

```calcolo titolo="The gain and the loss"
Let $F$ be the mean fitness of two species of the same kind that go on running, and $x = F - 1/2$. Every contribution of the first depends on $C$ of the $N$ traits of the second. When the latter changes one of them, the contributions that are drawn again are on average $N \cdot C / N = C$. Each goes down on average from $F$ to $1/2$, and the fitness, which is the mean of $N$ contributions, decreases by

$$\frac{C}{N} \, x$$

A change of one’s own draws again $n = K + 1$ contributions, that of the trait changed and those of the traits that depend on it. A number drawn between zero and one has variance $1/12$, and the difference between the new sum and the old one has variance $n / 6$. If $x$ is small its mean is about zero. The change is kept when the difference is positive, and the mean of the positive values alone of a normal variable with standard deviation $\sigma$ is $\sigma \sqrt{2 / \pi}$. The gain is therefore

$$\frac{1}{N} \sqrt{\frac{2}{\pi}} \sqrt{\frac{K + 1}{6}} \approx \frac{0.33 \, \sqrt{K + 1}}{N}$$

The two species are alike, and to every change of the one there corresponds on average one of the other. The height stays constant when gain and loss coincide, that is for

$$F \approx \frac{1}{2} + \frac{0.33 \, \sqrt{K + 1}}{C}$$

With $K = 2$ and $C = 20$ one obtains 0.528, and the simulation gives 0.522. With $K = 8$ and $C = 20$ the values are 0.549 and 0.539.
```

The number of traits has disappeared from the result. The fitness that two adversaries manage to maintain depends on how much each weighs on the other and, more weakly, on how closely its parts are linked together. The approximate formula exaggerates a little, because it neglects the fact that a species which is already high finds an improvement less easily. When this is taken into account one obtains the curves of the figure.

```figura nome=altezza
The mean fitness of two species that go on running. The lines come from the calculation in the advanced box, the circles from a thousand races for each point, the squares from Kauffman’s figure 6.4.
```

```avanzato titolo="The correction, and more than two species"
The difference between the new sum and the old one has mean $-n x$, because the old contributions were worth $1/2 + x$ on average. Setting $\sigma = \sqrt{n / 6}$ and $\alpha = n x / \sigma = x \sqrt{6 n}$, the mean of the positive values of a normal variable with mean $-n x$ and standard deviation $\sigma$ is

$$g(x) = \sigma \left( \frac{\varphi(\alpha)}{1 - \Phi(\alpha)} - \alpha \right)$$

where $\varphi$ and $\Phi$ are the normal density and distribution function. If the species are $S$, all linked to one another, between two changes of the same species there are on average $S - 1$ changes of the others. The height $x$ solves

$$(S - 1) \, C \, x = g(x)$$

With $K = 10$ and $C = 2$ the solution gives $F = 0.620$ for four species, 0.562 for eight and 0.532 for sixteen. The simulations give 0.62, 0.56 and 0.53. The calculation was made for these pages, and does not come from the text of Kauffman, who reports simulations alone. It supposes that the contributions of a running species are distributed almost uniformly and that the race does not stop. For $C$ small in comparison with $K$ the second hypothesis is false, and the formula ceases to hold.
```

Kauffman’s values, read in two hundred races for each case, exceed ours by about two hundredths. It has not been possible to establish the cause, because the text does not describe every detail of the procedure. The dependence on $K$ and on $C$ is the same.

## When the race ends {#arresto}

The height that has been calculated concerns those who run. Some races stop, and the fitness is then greater, because every species stands on a peak of its own landscape and nobody moves the ground of the other.

```figura nome=arresto
The share of pairs still running out of a thousand, for three values of K. The fitness of those that have stopped no longer changes.
```

Two circumstances favour the stop. The first is a weak link between the species. The second is a large number of internal links. A landscape with many links is rugged and has a great many peaks, all of them modest, and one soon comes to rest on one of them. Kauffman observes that for a pair the border between the short races and the extremely long ones lies roughly where $K$ is equal to $C$.

The internal links have thus an effect that is surprising at first sight. On a still landscape they are a disadvantage, because the peaks are low. Against an adversary that weighs a great deal they pay.

```banco nome=disuguali titolo="A species with many links and one with few" vista=race
// Two species that weigh a great deal on each other and differ in their internal links.

// The internal links of the first species.
param "links of the first" K = 2 in 0..23;
// The internal links of the second.
param "links of the second" H = 16 in 0..23;
// The first species.
let A = species(1, 24, K);
// The second.
let B = species(1, 24, H);
// Twenty traits of the one weigh on each trait of the other.
let R = race(A, B, 20, 250);
// The fitness of the first.
show "fitness of the first" fitness(R, 1);
// The fitness of the second.
show "fitness of the second" fitness(R, 2);
```

When both have two internal links the fitness of each is 0.522. If the second has sixteen its own rises to 0.541, and that of the first grows too, to 0.530. The differences are small in comparison with the oscillations of a single race and can be seen only in the mean of many. Kauffman gives the explanation. A species with many links rarely finds a change of advantage, and by moving less it disturbs the other less.

With more than two species each undergoes the movements of all. The model predicts that an increase in their number is equivalent to an increase in $C$, and the simulation confirms it.

```banco nome=folla titolo="More species in the same race" vista=race
// Many species, each linked to all the others.

// How many species there are in each of the two groups.
param "species in each group" s = 4 in 1..8;
// The traits of each of the other species that weigh on every trait.
param "links with every other species" C = 2 in 0..4;
// The first group.
let A = species(s, 24, 10);
// The second, of the same kind.
let B = species(s, 24, 10);
// The race: in every generation a single species, in turn, tries a change.
let R = race(A, B, C, 1500);
// The mean of all the species in the last third of the race.
show "mean fitness" (fitness(R, 1) + fitness(R, 2)) / 2;
```

With four species in all the mean fitness is 0.62, with eight it is 0.56, with sixteen 0.53. The single columns of the drawing go down now and then far below one half. Kauffman supposes that a risk of extinction corresponds to these falls. A system with too many species linked to one another would lose some of them, and would thereby become more stable. The hypothesis connects the model to the curves of Van Valen, and it remains a hypothesis.

## The moves of computer viruses {#mosse}

The history of computer viruses offers a race in which the dates and the authors of the moves are known. In 1997 Carey Nachenberg, who worked at Symantec, described it in an article with an explicit title, *Computer Virus-Antivirus Coevolution*. Around 1990 the viruses for personal computers were a handful, and many held their existence to be a legend. In November 1996 more than ten thousand had been counted.

```figura nome=mosse
The moves described by Nachenberg, in the order in which they followed one another.
```

Every move of the writers increased the number of the forms, and left one element untouched. The first antivirus looked for a sequence of the virus. When the virus began to encrypt itself the part that decrypted it stayed in clear, and that was looked for. When this too became variable the search had to abandon the form of the program and turn to what it does. The suspect program is executed in a simulated computer, where it can do no harm, until its body appears in the memory. The body has its own work to do, and for this reason it cannot be changed at will.

Alnus had applied the same principle when he had tried the card on an isolated machine. A free position is useful to those who hide, an obligatory position is useful to those who search. The number of versions depends on the free positions in the poorest window, and the defence improves when it chooses to look at precisely that one.

There is a limit that chapter 5 has already met. To decide of any program whatever whether it is a virus is impossible in general, as Cohen showed, and the simulated computer too must at some point interrupt the test. A program can wait longer than whoever is observing it. The race then starts again on other ground.

The proportions have changed. The AV-TEST institute declares that it records every day more than 450,000 new programs that are harmful or unwanted. The figure counts files, and a single program can generate a great many of them. At that rate the ten thousand viruses of 1996 are reached in little more than half an hour. A defence that kept a memory for each form would be in the condition of the office with ten places and a card of 256 versions.

Biological evolution has produced solutions that have the same logic. The influenza viruses change from year to year the exposed parts of their proteins, and the composition of the vaccine is reviewed twice a year. There are parts that the virus rarely alters, since by altering them it would lose the ability to enter the cell, and many laboratories are looking for a vaccine directed against those. The host in its turn has a means that computers lack. Sexual reproduction shuffles the traits of the defence at every generation, and according to a hypothesis upheld by William Hamilton the pressure of parasites is one of the reasons why it is maintained.

## Three races compared {#paragone}

| Aspect | Themis and the writer of the cards | Antivirus and computer viruses | Host and parasite |
| --- | --- | --- | --- |
| What varies in the attack | The free positions of the card | The form of the program | The exposed molecules |
| What cannot vary | The six positions that do the damage | The work that the program must do | The parts needed to infect |
| How the defence varies | New memories, another method of examination | Updates prepared by people | Selection of lymphocytes, shuffling of the genes |
| Who makes the move | Somebody who observes and designs | Somebody who observes and designs | Nobody, the variation is random |
| How long a move lasts | A season | Hours or days | From days to many generations |

The fourth row separates the last column from the other two. The writer of a computer virus studies the antivirus before acting, and can make a change that no succession of small improvements would have produced. The model of the landscapes describes blind moves, tried one at a time. Applied to computers it is of use as a term of comparison, and its conclusion about the mean height cannot be carried over to them without evidence.

For the biosphere the chapter supplies a result to be remembered. In a system of parts that adapt to one another every part acts to its own advantage, every change that is kept is an improvement for whoever makes it, and the mean fitness can stay close to that of a random combination. The selection that works on the parts does not guarantee the good working of the whole. Whoever wished to maintain that organisms taken together improve the conditions of the Earth will have to show in what way this comes about.

## From the island to the Earth {#terra}

Life also runs against something that is not alive. When a species alters the air or the soil, all the others find themselves on different ground, like Kauffman’s species when the adversary changes a trait. The ground, however, does not answer to its own advantage, and the race is lame.

```figura nome=isola_9
The ninth loop of the island, the boats, and what answers to it on the Earth.
```

Even the rocks have a history that depends on this race. Robert Hazen and his colleagues counted the species of minerals according to the age in which they became possible. A planet without life would perhaps have fifteen hundred. The Earth had, at the time of their work, about 4,300, and most of them exist, directly or indirectly, through the work of living beings, above all of oxygen. Minerals do not reproduce and do not compete. They are the trace left on the ground by those who were running.

From this one obtains a clarification that is useful for the third part. To say that life and the Earth have modified each other is exact, and can be documented with a geologist’s hammer. To say that the Earth has come out of it improved requires one to specify for whom.

## The smoke of Typhon {#tifone}

Ilex received two answers. The card of the third greenhouse could be rewritten three times after the first, and the test had been passed. To the second question Silene replied that neither of the two sides would tire. As long as there was somebody to write cards the office would have to change together with him, and on average it would gain no ground. She proposed that from then on it should be judged by what would have been lost without it.

Ilex wrote the sentence down and passed to another matter. For some days Typhon had been smoking again. When the ash began the boats would no longer land, and the three greenhouses would be sealed for forty days, panes, ducts and doors. No card would come in and nobody would be able to regulate the air from outside. Inside there would remain the plants, the soil, the water and whatever lived there.

Alnus objected that in those conditions each thing would modify the conditions of all the others, like Silene’s species, with no office to watch over them. Ilex asked him whether a closed greenhouse would govern itself. He added that somebody had claimed as much for a far larger greenhouse.

## Exercises {#esercizi}

### Exercise: A longer card {#scheda_lunga}

In another archipelago the cards have twenty positions. In a harmful card the damage depends on the positions from the eighth to the eleventh, and the others can be changed. Calculate how many versions of it there are when a memory recognises six equal positions in a row, and how many when it requires ten. Find the threshold with which the card has a single version, and explain why it would not be convenient to adopt it.

```suggerimento
Look for the window that contains the greatest number of obligatory positions, and count the free positions in it.
```

```suggerimento
A card has a single version when a window can be occupied entirely by the harmful part.
```

```risposta
With $r = 6$ the windows that begin at the sixth, seventh and eighth position contain the four obligatory positions, and have two free ones. The versions are at most $2^2 = 4$. With $r = 10$ the windows that contain the harmful part have six free positions, and the versions are at most $2^6 = 64$. With $r = 4$ one window coincides with the harmful part and there is a single version. Any two cards of twenty positions, however, have four equal positions in a row almost one time in two, and a memory with that threshold would recognise about half of the harmless cards.
```

### Exercise: Two adversaries and then three {#tre_avversari}

Two species have 24 traits, five internal links for each trait and twelve links with the other. With the approximate formula of the chapter calculate the mean fitness that they manage to maintain, and how much of it each loses on average when the other makes a change. Repeat the first calculation for three species, each of which has twelve links with each of the other two.

```suggerimento
One has $\sqrt{K + 1} = \sqrt{6} \approx 2.45$.
```

```suggerimento
With three species, between two changes of one there are on average two of the others, and the loss is doubled.
```

```risposta
The height above one half is $0.33 \cdot 2.45 / 12 \approx 0.067$, and the mean fitness is about 0.567. A change of the other species takes away on average $(C / N) \, x = 0.5 \cdot 0.067 \approx 0.034$, that is half of what the species had obtained in comparison with chance. With three species the height is halved, and the mean fitness goes down to about 0.534.
```

### Exercise: Where the damage is {#posizioni_danno}

The program supposes that the whole card can be changed. Correct it for a card in which the damage depends on the positions from the third to the sixth. The rest must stay the same.

```inizio
// How many times a card can be rewritten.

// This line must be corrected: it marks every position as free.
let M = set("1111 1111 1111 1111");
// The versions that the memories do not recognise.
let V = versions(M, 8);
// How many they are.
show "possible versions" size(V);
```

```soluzione
// How many times a card with an obligatory part can be rewritten.

// The zero marks the positions on which the damage depends.
let M = set("1100 0011 1111 1111");
// The versions that the memories do not recognise.
let V = versions(M, 8);
// How many they are.
show "possible versions" size(V);
```

```suggerimento
In the string `M` the digit 1 marks a free position, the digit 0 an obligatory one.
```

```sbagliata
let M = set("0011 1100 0000 0000");
let V = versions(M, 8);
show "possible versions" size(V);
```

### Exercise: A different adversary {#avversario}

In the program both species have two internal links. Modify it so that the second has sixteen, and observe which of the two gains from it. The rest must stay the same.

```inizio
// Two species that adapt to each other.

// The first has two internal links for each trait.
let A = species(1, 24, 2);
// This line must be corrected: the second is the same as the first.
let B = species(1, 24, 2);
// Eight traits of the one weigh on each trait of the other.
let R = race(A, B, 8, 2000);
// The fitness of the first.
show "fitness of the first" fitness(R, 1);
// The fitness of the second.
show "fitness of the second" fitness(R, 2);
```

```soluzione
// Two different species that adapt to each other.

// The first has two internal links for each trait.
let A = species(1, 24, 2);
// The second has sixteen of them.
let B = species(1, 24, 16);
// Eight traits of the one weigh on each trait of the other.
let R = race(A, B, 8, 2000);
// The fitness of the first.
show "fitness of the first" fitness(R, 1);
// The fitness of the second.
show "fitness of the second" fitness(R, 2);
```

```suggerimento
The third value of `species` is the number of internal links of each trait.
```

```sbagliata
let A = species(1, 24, 2);
let B = species(1, 24, 2);
let R = race(A, B, 16, 2000);
show "fitness of the first" fitness(R, 1);
show "fitness of the second" fitness(R, 2);
```

## Further reading {#letture}

- S. A. Kauffman, *The Origins of Order. Self-Organization and Selection in Evolution*, Oxford University Press, New York 1993, ch. 6, pp. 237-281. The model is on pp. 242-254, the simulations on two hundred pairs in figure 6.4.
- S. A. Kauffman, S. Johnsen, *Coevolution to the Edge of Chaos: Coupled Fitness Landscapes, Poised States, and Coevolutionary Avalanches*, “Journal of Theoretical Biology” 149 (1991), pp. 467-505.
- P. Bak, H. Flyvbjerg, B. Lautrup, *Coevolution in a Rugged Fitness Landscape*, “Physical Review A” 46 (1992), pp. 6724-6730. A variant of the model that can be solved analytically.
- L. Van Valen, *A New Evolutionary Law*, “Evolutionary Theory” 1 (1973), pp. 1-30.
- M. E. J. Newman, R. G. Palmer, *Models of Extinction: A Review*, arXiv:adap-org/9908002 (1999). The curve of the mammals and its approximation.
- E. Decaestecker and others, *Host-Parasite ‘Red Queen’ Dynamics Archived in Pond Sediment*, “Nature” 450 (2007), pp. 870-873.
- S. Gandon and others, *Host-Parasite Coevolution and Patterns of Adaptation across Time and Space*, “Journal of Evolutionary Biology” 21 (2008), pp. 1861-1866.
- C. Nachenberg, *Computer Virus-Antivirus Coevolution*, “Communications of the ACM” 40 (1997), no. 1, pp. 46-51.
- R. M. Hazen and others, *Mineral Evolution*, “American Mineralogist” 93 (2008), pp. 1693-1720.
- J. Morris and others, *Biology: How Life Works*, second edition, Freeman, New York 2016, pp. 936-939. The masks of malaria and the pieces of influenza.
