---
sottotitolo: Chronicles of Themis · The green pond
apertura: Before the greenhouses were closed the clerk Cyperus read the register of the island’s cards again, from the first line to the sixtieth. At the forty-second he stopped. That card also appeared in the list of the banned ones, in a copy twelve years old.
copertina: cellula
---

## Fifteen refusals {#quindici}

In 1966 a biologist of twenty-eight, who then signed herself Lynn Sagan, sent a journal a long article on the origin of cells with a nucleus. It was returned to her. She sent it to another, and then to another again. She would later say that the refusals were about fifteen. Some editors judged it weak, others did not know whom to give it to, since it spoke of bacteria, of fossils, of genetics and of the air of the planet all at once. It came out in March 1967 in the “Journal of Theoretical Biology”. A few years later the author, who had married again, took the name by which she is known, Lynn Margulis.

The article maintained that every cell of our body is a small society. The mitochondria, the organs in which the cell burns its food with oxygen, would descend from bacteria that once lived free. Another organism had swallowed them without digesting them, and there they had stayed. The same had happened to the blue-green algae, which in the cells of plants became the chloroplasts and go on capturing light on behalf of their host.

```figura nome=albero
The history of the cell with a nucleus as a tree whose branches meet again. Time runs from the bottom to the top.
```

The idea had had some precursors. The Russian Konstantin Merezhkovsky had proposed it for the chloroplasts in 1905, the American Ivan Wallin for the mitochondria in the nineteen-twenties. They had been laughed at or forgotten, and Margulis did not know of the first when she wrote. Her merit was to restate the idea in the language of cell biology, so that one could establish whether it was false. If mitochondria are ancient bacteria they must have kept something of that condition, and the article said where to look for it.

For the part that has just ended the consequence is awkward. For five chapters self and nonself have been two separate sets, to be told apart with the greatest care. According to Margulis a part of the self is a stranger that never went away.

## The evidence required {#prove}

A bacterium that is swallowed enters wrapped in a piece of the membrane of whoever swallows it. Its descendant should therefore have two walls, and mitochondria and chloroplasts have them. A bacterium possesses genes. In those same years both organs were found to contain some, separate from those of the nucleus and arranged in a ring as in bacteria. A cell that loses them cannot make new ones, because every mitochondrion is born from the division of another.

```figura nome=prove
Three parts of the cell before the consequences of the hypothesis.
```

The decisive test required those genes to be compared with the genes of living bacteria. In 1975 Carl Woese and his colleagues examined a chloroplast, and found in it a molecule of the bacterial type, related to those of the blue-green algae. Ten years later the same laboratory identified the relatives of the mitochondria. They belong to a group of bacteria that even today live readily inside other cells or beside them, and that includes those responsible for epidemic typhus. Since then textbooks have presented the theory as an established result.

A third part of the hypothesis had a different fate. Margulis believed that the flagellum too, the whip with which many cells swim, descended from a bacterium. She maintained it until her death, in 2011. Neither genes of its own nor related bacteria have been found for the flagellum, and the proposal has convinced almost nobody. The method that had proved the author right in two cases proved her wrong in the third, and this is a good reason for trusting it.

There remains the question of who the other cell was, the one that played host. The hypothesis most widely followed today points to a group of microbes of the sea floor, the archaea called Asgard. In 2020 Hiroyuki Imachi and his colleagues reported that they had cultivated one, after more than ten years of attempts. It is very small, it grows extremely slowly and it lives only in the company of other microbes, to which it passes its own refuse.

The passage from tenant to organ can be caught in the act even today. A freshwater amoeba, *Paulinella*, took in a blue-green alga long after the ancestors of plants had done so, perhaps a hundred million years ago, and the alga has already lost a great part of its own genes there. In 2024 Tyler Coale and his colleagues described in a marine alga a bacterium that takes nitrogen from the air. It divides together with the cell, and receives from it a part of the proteins that it can no longer make. The authors by now consider it an organ and call it a nitroplast. The opposite journey happens too. Some cells that live without oxygen keep mitochondria reduced to a few functions, which no longer serve for breathing and which the cells cannot do without.

## The water of the pond {#stagno_verde}

On the window sill of the Thymus the doctor Silene kept a glass of water taken from the pond of the lower terrace. It was green. Through a lens she showed the steward Ilex that the colour was not suspended in the water. It lay inside certain animals of a single cell, which swam without rest, each with some hundreds of round algae in its body. The algae were alive. In the light they made sugar and oxygen, and yielded a part of both to whoever was carrying them about.

Animals of this kind exist, and the one that has been studied most is called *Paramecium bursaria*. It can be separated from its algae, so that those that have them can be compared with those that do not. In 2016 Christopher Lowe and his colleagues did so at different intensities of light. With much light the hosts of the algae grow better. In the dark they grow worse, because they must maintain the algae and receive nothing from them. In between the difference disappears. The algae, for their part, work less well inside than outside, and there was no condition in which both drew an advantage from being together. The host regulates their number according to the light, and keeps fewer of them when they yield less.

The word symbiosis means living together, and contains no judgement. In everyday speech it has become a synonym of harmony, while the case of the pond resembles a farm. Margulis insisted on physical contact and on duration, and regarded benefit as a question to be examined case by case. In this chapter whoever is given shelter will be called a *lodger*, whatever it does in somebody else’s house.

## Jeon’s amoebae {#amebe}

That a stranger can become indispensable has been seen to happen once in a laboratory. In 1966 one of the cultures of amoebae kept by Kwang Jeon fell ill. Every amoeba contained tens of thousands of bacteria, which nobody had put there. The infection was harmful. Jeon kept the amoebae that resisted, and went on breeding them.

In time the harm disappeared. In 1972 Jeon reported a discovery that he had not expected. By transferring the nuclei from one strain to the other he noticed that the nucleus of the infected amoebae no longer worked in a cell without bacteria. When the bacteria were eliminated by heat the amoebae died. When he repeated the experiment by infecting healthy amoebae on purpose, the dependence formed in eighteen months, about two hundred generations. A reason for it was found later. In the inhabited amoebae a gene that no cell can do without is switched off, and its product is supplied, it seems, by the lodgers.

The story can be reconstructed with a single equation. An amoeba that receives a product ready made may lose the ability to manufacture it, and one that loses it saves something. Its advantage is small and nobody notices, until somebody removes the bacteria.

```banco nome=ameba titolo="An infection that becomes indispensable" vista=time
// Amoebae inhabited by bacteria: those that lose the superfluous gene grow a little better, and cannot go back.

// How much faster, at every generation, an amoeba grows that has lost the gene.
param "advantage of those without the gene" s = 0.06 in 0.01..0.15;
// After how many generations the bacteria are removed.
param "generation of the cure" T = 200 in 20..300;
// The share of those that have lost the gene.
state x = 0;
// The gene is lost once in a hundred thousand births; with the cure the story stops.
x' = (t < T) * (s * x * (1 - x) + 0.00001 * (1 - x));
// Three hundred generations.
run 300;
// Those that die when the bacteria are removed.
show "amoebae killed by the cure, per cent" 100 * x;
```

With the initial values the cure kills 96% of the amoebae. If it is brought forward to the eightieth generation it kills 2% of them, and the culture recovers. The advantage has been chosen so that the dependence is complete in the time observed by Jeon, and the model does not prove that things went in this way. It shows what is enough for it to happen. The lodger need not become useful, nor need the two come to an agreement. It is sufficient that it should stay long enough.

```figura nome=dipendenza
The same cure at two moments. The curve is that of the bench.
```

## The advantage of mildness {#mitezza}

A lodger can behave in many ways, and the doctor wished to know what this depended on. The harmful cards of chapter 6 blocked the machines without any regard. It does not pay the algae of the pond to kill whoever carries them. The difference lies in the road that they travel to reach a new house.

A lodger that passes to the children of its host needs the host to have children. One that is transmitted by contagion needs to multiply quickly, and what happens afterwards to the house that it leaves does not concern it. Many follow both roads. Let $v$ be the share of the new houses obtained by inheritance.

```banco nome=mitezza titolo="A mild lodger and an aggressive one" vista=time
// Two varieties of lodger contend for the same houses, and differ only in the pressure that they exert.

// The share of the new houses that a lodger receives by inheritance.
param "houses inherited" v = 0.8 in 0..1;
// How hard the mild one presses its host.
param "pressure of the mild one" a = 0.2 in 0.05..1;
// How hard the aggressive one presses.
param "pressure of the aggressive one" b = 0.8 in 0.05..1;
// The gain of the mild one: with inheritance the health of the house counts, with contagion its own multiplication.
let M = v * (0.5 - a) + (1 - v) * log(a);
// That of the aggressive one, by the same rule.
let G = v * (0.5 - b) + (1 - v) * log(b);
// The share of the mild ones.
state x = 0.5;
// Whichever gains more grows at the expense of the other.
x' = x * (1 - x) * (M - G);
// Sixty generations.
run 60;
// How many are mild at the end.
show "mild lodgers, per cent" 100 * x;
// What the host receives on average, less the harm.
show "gain of the host" 0.5 - a * x - b * (1 - x);
```

With eight houses in ten inherited the mild ones prevail, and the host gains 0.3. With six in ten the aggressive ones prevail, and the host loses as much. The passage takes place at about seven. In neither case has the lodger changed its character. Each variety always does the same thing, and the way of transmission decides which of the two remains.

```calcolo titolo="The threshold of alliance"
A lodger that presses with intensity $a$, between zero and one, gives its host a benefit $b$ and takes away $c a$. If it passes by inheritance it grows together with the house. If it passes by contagion the number of houses reached is proportional to $a$, and the growth to its logarithm. The gain is

$$g(a) = v \, (b - c a) + (1 - v) \ln a$$

The derivative vanishes when $v c = (1 - v)/a$, that is for

$$a^* = \frac{1 - v}{v c}$$

as long as the value does not exceed one. To the host there remains $b - c a^* = b - \frac{1 - v}{v}$, which is positive when

$$v > \frac{1}{1 + b}$$

With $b = 0.5$ the threshold is two thirds. The cost $c$ has disappeared from the condition. A lodger that is more troublesome at equal pressure presses less, and the total harm remains the same.
```

```figura nome=mitezza
The gain of a lodger according to the pressure that it exerts, for three values of the share inherited. The circle marks the pressure that pays best.
```

James Bull, Ian Molineux and William Rice put this to the test in 1991, with a virus of bacteria that can pass by both roads. When the cultures prevented any contagion the variants that slowed the growth of the bacteria least prevailed. When contagion was allowed the advantage of the mild variants vanished.

The threshold is a relative of the one in chapter 6, and acts on another quantity. There it decided whether an infection spreads, here it decides what it becomes. Mitochondria stand at the end of the scale. They pass from a cell to its daughter, and in almost all animals from a mother to her children. For them contagion no longer exists, and the interest of the cell and their own are almost the same thing.

```avanzato titolo="Almost the same thing"
The adverb is no mere caution. A mitochondrion that passes only through the mother gains nothing from males, and a variant that damaged them without harming females would meet no obstacle. In some plants there are variants of this kind, which make the pollen sterile, and the genes of the nucleus carry others that cancel their effect. The contest of chapter 9 thus goes on indoors, after more than a billion years of living together.

There is also a contest among lodgers of the same cell. A mitochondrion that copies itself faster than the others increases its own share, even if it produces less. What restrains it is the fact that a cell passes few mitochondria at a time to its children, so that the families with many defective ones show themselves and disappear. This is selection among groups, which requires precisely groups that are small, numerous and able to leave descendants. Chapter 14 will show why the Earth satisfies none of the three conditions.
```

## Before the cells {#ipercicli}

The cook Laurus never entrusted a long recipe to the apprentices. The recipes passed from hand to hand, each copied them from whoever had them, and the errors added up. One of twenty words stayed the same for years. One of three hundred, after a few passages, no longer gave bread. He had therefore divided the preparation into slips, and at the foot of each he had written how to check the next.

The same problem precedes life in common, and perhaps life. Before the cells there must have existed molecules able to have themselves copied, and the copying was inaccurate. In 1971 Manfred Eigen, a chemist of Göttingen who had received the Nobel Prize for the study of extremely fast reactions, calculated how long a message can be if selection is to preserve it. Without the help of an enzyme one reaches about a hundred letters. The recipe of an enzyme that corrects the errors requires many more. A long message would be needed to build what allows messages to be long.

```calcolo titolo="The length of a message"
Every letter is copied well with probability $q$, and a message of $L$ letters comes out without errors with probability $q^L$. The faulty copies multiply $\sigma$ times more slowly than the good one. The latter is preserved if its exact copies outnumber those of its competitors, that is if

$$\sigma \, q^L > 1$$

Since $\ln q \approx -(1 - q)$ when errors are rare, the greatest length is

$$L < \frac{\ln \sigma}{1 - q}$$

With one error every hundred letters and $\sigma = 3$ one obtains $100 \cdot 1.1 = 110$ letters. The advantage of the good copy counts for little, because it appears only through the logarithm. If it were a hundred times faster the letters would be 460. When the errors are halved the length doubles.
```

With Peter Schuster, in 1977, Eigen proposed a way out similar to the slips of Laurus. The information is divided among several short messages, each below the limit. Left to themselves they would eliminate one another, because they draw on the same substances and the fastest takes the place of the others. If, however, every message helps the copying of the next, and the last that of the first, none can be left alone. A message that has itself copied is already a cycle, and the two authors called *hypercycle* a ring of cycles.

```banco nome=iperciclo titolo="Three messages and a profiteer" vista=time
// Three short messages contend for the same room, and each can help the copying of the next.

// How much the help of a message to the next is worth.
param "help within the ring" k = 1 in 0..2;
// How much help a message that gives none to anybody receives from the first.
param "help to the parasite" h = 0 in 0..2;
// The share of the first, which by itself is the fastest.
state a = 0.33;
// The share of the second.
state b = 0.33;
// The share of the third.
state c = 0.33;
// The share of the parasite, which is rare at the beginning.
state p = 0.01;
// The mean speed, which each must exceed in order to grow.
let m = a * (1 + k * c) + b * (0.95 + k * a) + c * (0.9 + k * b) + p * (0.95 + h * a);
// The first is helped by the third.
a' = a * (1 + k * c - m);
// The second by the first.
b' = b * (0.95 + k * a - m);
// The third by the second.
c' = c * (0.9 + k * b - m);
// The parasite by the first, like the second.
p' = p * (0.95 + h * a - m);
// A hundred and twenty copies.
run 120;
// How many messages of the ring still occupy more than a hundredth of the room.
show "messages left" (a > 0.01) + (b > 0.01) + (c > 0.01);
// The part occupied by the parasite.
show "parasite, per cent" 100 * p;
```

With the help all three remain, although by themselves they have different speeds. When it is brought to zero one is left.

A very simple hypercycle is found in nature, in the viruses of bacteria whose message is written in RNA. A virus of this kind makes the invaded cell build a machine that copies that RNA and no other. The message procures the machine, the machine multiplies the message. In 1991 Eigen and three colleagues described in these terms the whole course of the infection.

The weakness of the ring was pointed out by John Maynard Smith in 1979. Whoever helps the next derives no advantage from it. A message that receives greater help and gives none to anybody multiplies at the expense of the others. In the bench it is enough to bring the help to the parasite to 1.5. The third message disappears, the second and the first are reduced to a few hundredths, and the recipe divided among them is lost.

```figura nome=iperciclo
The ring, alone and with the parasite. The values are those of the bench.
```

What becomes of a message freed from every duty had been seen in a test tube. In 1967 Sol Spiegelman and two collaborators supplied the RNA of a virus with a ready-made copier, and seventy-four times transferred a drop of it to a new tube. The RNA was copied faster and faster, and grew shorter. In the end it had lost 83% of its length. The recipe of the copier, which others were providing, was among the superfluous parts.

## Hypercycles in space {#spirali}

The reasoning of Maynard Smith supposes that every message meets everybody, as in a shaken test tube. In 1991 Maarten Boerlijst and Pauline Hogeweg repeated the calculation on a sheet, where every molecule helps only those beside it.

```figura nome=spirali
A hypercycle of six messages on a sheet of 9,600 places. The colours follow one another in the order of the ring.
```

The messages arrange themselves in waves that turn around a centre, from which all the rest of the spiral descends. A parasite settled among the waves is pushed outwards together with them. The figure shows a favourable case. On twenty sheets begun at random, six hundred moments after the arrival of the parasite the ring was still whole every time, and on thirteen the parasite no longer existed. On the other seven it survived, on some over a fifth of the sheet. When the sheet is stirred, on the other hand, the ring is always lost, even without parasites.

There is a more drastic solution, which consists in shutting the messages up in a room. A droplet in which the profiteer prevails is no longer able to divide, and its neighbours take its place. This is the result of the preceding section. When all the messages pass together to the new house the inherited part $v$ is one, and what suits the house suits each of them. The cell is the place where this happens. The mitochondria entered it much later, and found the rule already in force.

```avanzato titolo="Once and for all"
In a hypercycle growth depends on the encounters between two messages, and is proportional to the square of their quantity. Let $x$ and $y$ be two rings in competition, with strengths $k_1$ and $k_2$. The ratio between their relative growths is $k_1 x / k_2 y$, and the ring $y$ advances only if

$$\frac{y}{x} > \frac{k_1}{k_2}$$

A ring ten times better, appearing when the other is widespread, begins to prevail only if it already occupies an eleventh of the room. A rare novelty has no chance. Eigen and Schuster drew from this an explanation of the fact that all living beings use almost the same genetic code. If the explanation is right the uniqueness of the code says that somebody arrived first, and does not say that it was the best. The entire Earth, of which a single copy exists, invites the same prudence.
```

A hypercycle of free molecules has not yet been obtained in a laboratory. Something close to it has. In 2012 Nilesh Vaidya and his colleagues saw fragments of RNA arrange themselves in rings of mutual help, and outgrow those that helped only themselves. In 2022 Ryo Mizuuchi, Taro Furubayashi and Norikazu Ichihashi let a single RNA, which carried the recipe of its own copier, evolve for a long time. Out of it came five varieties, hosts and parasites, that sustained one another in different ways. The parasite, from which the calculation led one to fear ruin, had entered the network.

The circle appears among rivals too. On the shaded walls of the coral reefs of Jamaica sponges, bryozoans and encrusting algae contend for every inch, and grow over one another. In 1979 Leo Buss and Jeremy Jackson found that there was no winner. One species covered a second, the second a third, and the third the first. Whoever eliminates an enemy then sets free the enemy of that enemy, and nobody succeeds in remaining alone. The closed chain preserves its parts both when they help one another and when they fight.

## The conflict between host and tenant {#nemico}

If a part of the body descends from bacteria, why do the defences not attack it? The simplest answer is that they do not see it. Mitochondria stay indoors, and the sentinels of the blood do not enter healthy cells. But the origin has not been cancelled.

```figura nome=dentro
The consequences when the mitochondria leave the cell that housed them.
```

In 2010 Qin Zhang, Carl Hauser and their colleagues were looking for the reason of a fact known to surgeons. Whoever suffers a serious wound may fall ill as if from a widespread infection, without any bacteria being found in the blood. They discovered that the broken cells pour fragments of mitochondria into it, and that the sentinels recognise these with the same instruments that they use for bacteria. The article calls them *enemies within*. The negative selection of chapter 5 had taught the defences to tolerate what they meet continually. What they never meet remains foreign, even if it has been in the house since before there were animals.

Then there are the lodgers that have never become part of us. It was long repeated that the bacteria of the body are ten times more numerous than human cells. Ron Sender, Shai Fuchs and Ron Milo did the count again in 2016, and found about thirty-eight trillion bacteria against thirty trillion human cells. The two numbers are of the same order. The immune system spends a large part of its time deciding which ones to tolerate.

At the end of chapter 7 it was said that the health office draws from habit a definition of the self. More can be said now. The self is a history of living together, and has a border that moves. Computing knows a similar situation, although nobody has selected it. A program of today is formed in large part of components written by strangers, which entered it because they saved work. Whoever wished to remove them could no longer make it run. And a defence that examines them from outside may take one of them for a threat, as happened in the events of chapter 8.

## The question about the gases {#gas}

At the beginning of the nineteen-seventies Margulis was studying bacteria and the gases that they emit, and put a question to her colleagues. Everybody acknowledged that the oxygen of the air is a product of life. Why was the same not said of methane and of nitrogen, which microbes produce and consume in enormous quantities? Nobody had an answer. Many advised her to talk to Lovelock.

They had met once in 1968, at a conference on the origin of life, without saying anything of importance to each other. They began to write to each other in the summer of 1970, and went on until 2007. Almost three hundred letters remain. Lovelock had an idea and the instruments of a chemist, and knew little of the organisms able to put it into effect. Margulis brought him the bacteria, which for about half of the history of life were its only representatives and which even today carry out almost all the chemical work of the planet. When in 1972 Lovelock used the name of Gaia in an article for the first time he proposed that she should sign it with him, and Margulis declined. The two essays that made the hypothesis known, in 1974, bear both names instead, and the letters show that it was chiefly she who wrote them.

They disagreed more than once. Lovelock liked to say that the Earth is alive. Margulis found the sentence misleading, and corrected it in public. No organism, she observed, eats its own waste. For her Gaia was an ecosystem, the largest of all, formed of innumerable others that exchange their waste. Nor did she care for mathematical models, and she received the daisies of chapter 15 coolly. To her son Dorion, with whom she wrote many books, and to her students she used to repeat a remark made by one of them, according to which Gaia is merely symbiosis seen from space.

## The refuse of others {#scarti}

The remark contains an argument that can be calculated. Close in a jar a little air, water and some plants. The plants take carbon from the air, grow and die. If nobody eats their remains the carbon stays there, and within a few days the air has none left. A few microbes that feed on the remains give it back by breathing.

```banco nome=vaso titolo="A sealed jar" vista=time
// The carbon of a closed jar passes from the air to the plants, to their remains and to those that eat them.

// How many consumers there are at the start, in proportion to all the carbon.
param "consumers at the start" m = 0.02 in 0..0.1;
// How quickly they eat the remains.
param "appetite" q = 1 in 0.2..2;
// The carbon of the plants.
state p = 0.02;
// That of the consumers.
state r = m;
// That of the remains.
state d = 0;
// That of the air.
state c = 1;
// How many times the carbon has been used.
state u = 0;
// The plants grow as long as they find carbon in the air.
p' = p * c - 0.1 * p;
// The consumers keep four tenths of what they eat.
r' = 0.4 * q * r * d - 0.1 * r;
// The remains come from both.
d' = 0.1 * p - q * r * d + 0.08 * r;
// The rest goes back to the air.
c' = 0.6 * q * r * d + 0.02 * r - p * c;
// Every atom taken by the plants counts once.
u' = p * c;
// A hundred and twenty days.
run 120;
// How many times on average each atom has passed through a plant.
show "times the carbon has been used" u;
// The plants alive at the end.
show "plants at the end" p;
```

With a few consumers the jar settles, and in four months every atom of carbon passes more than five times through a plant. If all of them are removed it passes only once, and at the end nothing is left alive.

```figura nome=scarti
The number of times that the carbon of the jar has been used, with the consumers and without.
```

The argument holds for the Earth. Volcanoes pour into the air about a tenth of a billion tonnes of carbon a year, and life takes about a hundred billion from it. Every atom that enters is therefore used about a thousand times before it leaves. A biosphere in which everyone did nothing but take would be a thousand times poorer than the one we know. What keeps it standing is the existence of many different trades, each of which feeds on the refuse of another.

None of these trades works for the whole. The microbe that decomposes a leaf is hungry. The loop closes because abundant refuse is an opportunity, and sooner or later somebody profits from it. This is an important result for the question of Gaia, and it is as well not to ask too much of it. Recycling keeps matter in motion, and does not decide at what temperature nor with what air. The same rules would hold a warm jar or a cold one. The following chapters will look for a loop that chooses.

The ring of trades recalls the hypercycle, and differs from it in one point. In a hypercycle whoever receives without returning anything breaks the circle. Here nobody can avoid giving, since to live means to produce refuse, and a profiteer is already the supplier of somebody else. The circle has not had to defend itself, and this perhaps explains why it is so ancient.

## Five metabolisms in a few millimetres {#tappeto}

The jar exists in nature, and is among the most ancient things known. Where the water is too salty or too hot for the animals that would eat them, microbes cover the bottom with a mat a few millimetres thick. Whoever cuts it with a blade sees stripes of different colours, and every stripe is a trade.

```figura nome=tappeto
A microbial mat cut through. For each layer it is shown what it takes and what it leaves.
```

The order of the stripes has not been decided by anybody. Each finds itself where the refuse of the others arrives and their poisons do not. Light comes down from above, reduced sulfur rises from below, and those who need both live in the thin band in which they meet. Even the light is shared out. The cyanobacteria take some of its colours and let the others through, and lower down there are those who have specialised in these.

The mat receives light and little else, and closes on its own almost all the cycles of chapter 16. The most ancient forms left by living things in the rocks, about three and a half billion years old, are mats like this one, turned to stone layer upon layer. On dry land they still exist. In the deserts of America a crust of cyanobacteria binds the sand and supplies it with nitrogen. Where cattle had trodden it, thirty years after they had gone the soil still contained from 60 to 70% less carbon and nitrogen.

Whoever looked on the Earth for an organism composed of many species would do well to begin here. He would find an objection. Every microbe of the mat leaves descendants on its own account, and the whole mat leaves none. The order is there, and the selection that produced it has acted on the parts.

## The balance of a hypothesis {#eredita}

Few scientists have been right on so important a point, and wrong so obstinately on others. Margulis thought that the fusion of different organisms was the main source of new species, and that mutations counted for little. Evolutionary biologists, whom she treated harshly, did not accept this. Outside the world of microbes the documented cases are rare. In her last years she cast doubt on the fact that the HIV virus causes AIDS, against evidence that was by then overwhelming. This is an error, and a dangerous one.

| Statement | Present state |
| --- | --- |
| Mitochondria and chloroplasts descend from bacteria | Accepted, with genetic evidence |
| The flagellum descends from a bacterium | Without evidence |
| New species arise chiefly by fusion | Rejected as a rule, documented in some cases |
| Microbes regulate the composition of the air | Accepted for the cycles, disputed as regulation |
| The HIV virus does not cause AIDS | False |

The same temperament produced the first line and the last. Whoever has withstood fifteen refusals learns to give no weight to the opinion of others, and the habit does not distinguish between cases. The table suggests judging a statement by the evidence that it has on its side, whoever may have uttered it.

Some of her critics, among them George Williams, reproached her with seeing collaboration where there is competition. The calculations of this chapter allow us to answer that the two do not exclude each other. The mild lodger prevails over the aggressive one in a race, and the race is the more severe the more transmission is by inheritance. Cooperation may be what competition produces when interests have taken the same direction. It remains to be known when they take it, and on this the question that Margulis asked was the right one.

## From the island to the Earth {#terra}

The first revolution of the air was brought about by the future lodgers of the plants. The blue-green algae split water to obtain hydrogen from it, and discarded the oxygen. To those who lived at the time it was a poison. To the bacteria that learned to breathe it, on the other hand, it offered a far richer source of energy, and it was these that became mitochondria. The cell with a nucleus unites in itself the producer of the refuse and the one that profited from it.

```figura nome=isola_10
The tenth loop of the island, the pond, and what answers to it on the Earth.
```

Those who uphold Gaia find here an example of how a catastrophe turned into a resource. Those who criticise it observe that nobody had foreseen the transformation, and that the advantages went to others, a long time afterwards. Both observations are exact. Symbiosis explains how matter can circulate, and how two organisms can become one. To pass from two organisms to a planet something is still missing, and the next chapter begins with what is missing.

## The forty-second card {#carta}

Cyperus took the two lists to Silene. Card forty-two controlled the vent of the pipes of Hedera. Twelve years before it had arrived with a boat, had copied itself from one machine to another and had been banned in the whole archipelago. The mechanics of the time had removed it many times, and many times it had come back. Then they had stopped. Somebody had entered it in the register, so as not to find it reported every morning.

The mechanic Alnus proposed to remove it, and tried that evening on an isolated machine. The pressure rose within a few minutes. Three other cards, written in the following years by people who did not know the story, relied on the vent opening at that hour. Without its old enemy the greenhouse would have been flooded.

Ilex asked whether it was to be considered self or foreign. Silene answered that twelve years before the question had had one answer, and that now it had another. She added that the same was true of a good part of the inhabitants of Themis. The card stayed in its place. The next morning Typhon sent out its first ash, and the mail boat did not arrive.

## Exercises {#esercizi}

### Exercise: A thousand rounds {#mille_giri}

Volcanoes pour into the air 0.1 billion tonnes of carbon a year, and the rocks take away as much. Life takes 100 billion and gives back almost as much. The air contains about 870 billion. Calculate how many times on average an atom is used before it is taken away by the rocks, and what share of the carbon that is taken is given back. Say in how much time the air would be left without carbon if the decomposers disappeared and the plants went on at the same rate, and why the result cannot be taken literally.

```suggerimento
In a steady state what enters is equal to what leaves, and the number of rounds is the ratio between the internal flow and the external one.
```

```suggerimento
Divide the quantity contained in the air by the one that is taken in a year.
```

```risposta
Every atom is used $100/0.1 = 1000$ times. At every round one in a thousand is lost, and the share given back is 99.9%. Without decomposers the air would be left without carbon in $870/100 \approx 9$ years. The result shows how rapid the cycle is, and does not describe what would happen. The plants would grow more and more slowly as the carbon dioxide decreased, the sea would yield a part of its own, and fires would give back part of the remains.
```

### Exercise: Slips and notebooks {#foglietti}

A copier gets one letter wrong in fifty, and a faulty copy multiplies four times more slowly than a good one. Calculate the greatest length of a message. Then say into how many messages, at least, a recipe of 300 letters must be divided, and by how much the errors would have to decrease for a single message to be enough.

```suggerimento
The greatest length is $\ln \sigma / (1 - q)$, with $1 - q = 0.02$.
```

```suggerimento
The length is inversely proportional to the frequency of errors.
```

```risposta
One has $\ln 4 / 0.02 = 1.386 / 0.02 \approx 69$ letters. A recipe of 300 requires $300/69 \approx 4.3$ of them, and therefore five messages. To preserve it in a single one the errors would have to fall below $1.386/300 = 0.0046$, about one every 216 letters, that is decrease more than four times. The five messages live together only if they help one another in a ring, and a ring of five is defended from parasites when neighbours remain neighbours or when a wall encloses them.
```

### Exercise: A jar that goes out {#vaso_spento}

In the jar of the program there is no consumer, and the plants die out. Introduce 0.05 of them, taking them from nowhere. The rest must remain unchanged.

```inizio
// A sealed jar in which nobody eats the remains.

// The carbon of the plants.
state p = 0.02;
// This line must be corrected: the consumers.
state r = 0;
// That of the remains.
state d = 0;
// That of the air.
state c = 1;
// The plants grow as long as they find carbon.
p' = p * c - 0.1 * p;
// The consumers keep four tenths of what they eat.
r' = 0.4 * r * d - 0.1 * r;
// The remains come from both.
d' = 0.1 * p - r * d + 0.08 * r;
// The rest goes back to the air.
c' = 0.6 * r * d + 0.02 * r - p * c;
// A hundred and twenty days.
run 120;
// The plants alive at the end.
show "plants at the end" p;
```

```soluzione confronta=andamento
// A sealed jar in which somebody eats the remains.

// The carbon of the plants.
state p = 0.02;
// The consumers.
state r = 0.05;
// That of the remains.
state d = 0;
// That of the air.
state c = 1;
// The plants grow as long as they find carbon.
p' = p * c - 0.1 * p;
// The consumers keep four tenths of what they eat.
r' = 0.4 * r * d - 0.1 * r;
// The remains come from both.
d' = 0.1 * p - r * d + 0.08 * r;
// The rest goes back to the air.
c' = 0.6 * r * d + 0.02 * r - p * c;
// A hundred and twenty days.
run 120;
// The plants alive at the end.
show "plants at the end" p;
```

```suggerimento
At the end the plants must contain more than four tenths of the carbon.
```

```sbagliata
state p = 0.05;
state r = 0;
state d = 0;
state c = 1;
p' = p * c - 0.1 * p;
r' = 0.4 * r * d - 0.1 * r;
d' = 0.1 * p - r * d + 0.08 * r;
c' = 0.6 * r * d + 0.02 * r - p * c;
run 120;
show "plants at the end" p;
```

### Exercise: Forbidding contagion {#vietare}

In the program half of the new houses are obtained by contagion, and the aggressive lodgers prevail. Change the way of transmission, as Bull and his colleagues did, so that every new house is inherited. The rest must remain unchanged.

```inizio
// Two varieties of lodger, while contagion is allowed.

// This line must be corrected: the share of the houses that are inherited.
let v = 0.5;
// The gain of the mild one.
let M = v * (0.5 - 0.2) + (1 - v) * log(0.2);
// That of the aggressive one.
let G = v * (0.5 - 0.8) + (1 - v) * log(0.8);
// The share of the mild ones.
state x = 0.5;
// Whichever gains more grows at the expense of the other.
x' = x * (1 - x) * (M - G);
// Twenty generations.
run 20;
// How many are mild at the end.
show "mild lodgers, per cent" 100 * x;
```

```soluzione confronta=andamento
// Two varieties of lodger, when contagion is prevented.

// All the houses are inherited.
let v = 1;
// The gain of the mild one.
let M = v * (0.5 - 0.2) + (1 - v) * log(0.2);
// That of the aggressive one.
let G = v * (0.5 - 0.8) + (1 - v) * log(0.8);
// The share of the mild ones.
state x = 0.5;
// Whichever gains more grows at the expense of the other.
x' = x * (1 - x) * (M - G);
// Twenty generations.
run 20;
// How many are mild at the end.
show "mild lodgers, per cent" 100 * x;
```

```suggerimento
The number to write is a share, between zero and one.
```

```sbagliata
let v = 0.8;
let M = v * (0.5 - 0.2) + (1 - v) * log(0.2);
let G = v * (0.5 - 0.8) + (1 - v) * log(0.8);
state x = 0.5;
x' = x * (1 - x) * (M - G);
run 20;
show "mild lodgers, per cent" 100 * x;
```

## Further reading {#letture}

- L. Sagan, *On the Origin of Mitosing Cells*, “Journal of Theoretical Biology” 14 (1967), pp. 225-274.
- L. Margulis, *Symbiotic Planet. A New Look at Evolution*, Basic Books, New York 1998. The author’s own account, with the chapter on Gaia.
- *Writing Gaia. The Scientific Correspondence of James Lovelock and Lynn Margulis*, edited by B. Clarke and S. Dutreuil, Cambridge University Press, Cambridge 2022.
- A. H. Knoll, *Lynn Margulis, 1938-2011*, “Proceedings of the National Academy of Sciences” 109 (2012), p. 1022. A balanced assessment.
- J. Brockman, *The Third Culture*, Simon & Schuster, New York 1995, chapter 7. The interview with Margulis, with the comments of Williams, Dennett, Dawkins and others.
- L. B. Zablen and others, *Phylogenetic Origin of the Chloroplast and Prokaryotic Nature of its Ribosomal RNA*, “Proceedings of the National Academy of Sciences” 72 (1975), pp. 2418-2422.
- D. Yang and others, *Mitochondrial Origins*, “Proceedings of the National Academy of Sciences” 82 (1985), pp. 4443-4447.
- H. Imachi and others, *Isolation of an Archaeon at the Prokaryote-Eukaryote Interface*, “Nature” 577 (2020), pp. 519-525.
- K. W. Jeon, *Development of Cellular Dependence on Infective Organisms. Micrurgical Studies in Amoebas*, “Science” 176 (1972), pp. 1122-1123; K. W. Jeon, T. I. Ahn, *Temperature Sensitivity. A Cell Character Determined by Obligate Endosymbionts in Amoebas*, “Science” 202 (1978), pp. 635-637.
- C. D. Lowe and others, *Shining a Light on Exploitative Host Control in a Photosynthetic Endosymbiosis*, “Current Biology” 26 (2016), pp. 207-211.
- J. J. Bull, I. J. Molineux, W. R. Rice, *Selection of Benevolence in a Host-Parasite System*, “Evolution” 45 (1991), pp. 875-882.
- M. Eigen, *Selforganization of Matter and the Evolution of Biological Macromolecules*, “Die Naturwissenschaften” 58 (1971), pp. 465-523; M. Eigen, P. Schuster, *The Hypercycle. A Principle of Natural Self-Organization. Part A. Emergence of the Hypercycle*, ibid. 64 (1977), pp. 541-565.
- J. Maynard Smith, *Hypercycles and the Origin of Life*, “Nature” 280 (1979), pp. 445-446.
- M. C. Boerlijst, P. Hogeweg, *Spiral Wave Structure in Pre-Biotic Evolution. Hypercycles Stable against Parasites*, “Physica D” 48 (1991), pp. 17-28.
- D. R. Mills, R. L. Peterson, S. Spiegelman, *An Extracellular Darwinian Experiment with a Self-Duplicating Nucleic Acid Molecule*, “Proceedings of the National Academy of Sciences” 58 (1967), pp. 217-224.
- M. Eigen, C. K. Biebricher, M. Gebinoga, W. C. Gardiner, *The Hypercycle. Coupling of RNA and Protein Biosynthesis in the Infection Cycle of an RNA Bacteriophage*, “Biochemistry” 30 (1991), pp. 11005-11018.
- N. Vaidya and others, *Spontaneous Network Formation among Cooperative RNA Replicators*, “Nature” 491 (2012), pp. 72-77; R. Mizuuchi, T. Furubayashi, N. Ichihashi, *Evolutionary Transition from a Single RNA Replicator to a Multiple Replicator Network*, “Nature Communications” 13 (2022), 1460.
- Q. Zhang and others, *Circulating Mitochondrial DAMPs Cause Inflammatory Responses to Injury*, “Nature” 464 (2010), pp. 104-107.
- R. Sender, S. Fuchs, R. Milo, *Revised Estimates for the Number of Human and Bacteria Cells in the Body*, “PLoS Biology” 14 (2016), e1002533.
- T. H. Coale and others, *Nitrogen-Fixing Organelle in a Marine Alga*, “Science” 384 (2024), pp. 217-222.
- L. W. Buss, J. B. C. Jackson, *Competitive Networks. Nontransitive Competitive Relationships in Cryptic Coral Reef Environments*, “The American Naturalist” 113 (1979), pp. 223-234.
- J. Morris and others, *Biology: How Life Works*, second edition, Freeman, New York 2016, chapters 26 and 27. The microbial mat, *Paulinella*, the reduced mitochondria.
- J. C. Neff, R. L. Reynolds, J. Belnap, P. Lamothe, *Multi-Decadal Impacts of Grazing on Soil Physical and Biogeochemical Properties in Southeast Utah*, “Ecological Applications” 15 (2005), pp. 87-95. The crusts of the desert.
