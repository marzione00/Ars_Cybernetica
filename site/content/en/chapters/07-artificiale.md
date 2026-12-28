---
sottotitolo: Chronicles of Themis · Four offices
apertura: The card of the third greenhouse had come back, and the detector that had once recognised it had been replaced. The steward Ilex asked whose task it was to remember in an office where every element can be changed.
copertina: uffici
---

## Sixty-five years {#isole}

In the spring of 1846 a cabinetmaker landed at Tórshavn, in the Faroe Islands, coming from Copenhagen, where he had been in the company of people ill with measles. He fell ill in the first days of April. The archipelago had 7,782 inhabitants, lived almost without contact with the outside and had not seen that disease since 1781. In about six months six thousand people were struck by it. The Danish government sent there Peter Ludwig Panum, a physician of twenty-six who had just completed his studies, and who travelled over the islands for almost five months, reconstructing village by village the course of the contagion.

One of Panum’s observations concerns the old. Several of them had had measles as children, in the epidemic of 1781. He saw ninety-eight in person, and as far as he could find out none of them fell ill a second time. Those of the same age who had escaped the disease at that time caught it instead like everybody else, as soon as they were exposed to it. What distinguished the two groups was an encounter that had taken place sixty-five years earlier.

```figura nome=isole
The two epidemics of the Faroe Islands. The eight lives are invented, and reproduce the cases described by Panum.
```

In sixty-five years an organism renews a large part of its cells. The memory of the disease had therefore to be in something that lasts while what surrounds it is being replaced. Measurements made later on other diseases have made the observation more precise. In 2003 Erika Hammarlund and her colleagues examined people who had been vaccinated against smallpox from one month to seventy-five years earlier. The antibodies had remained stable, while the response of the T lymphocytes declined slowly, halving every eight to fifteen years.

The same difficulty meets whoever builds an artificial defence. A system that renews its elements adapts to the changes in what it protects, and together with the elements it loses what they have learnt. A system that keeps all of them remembers, and stands still at the day on which it was built. In 2000 Steven Hofmeyr and Stephanie Forrest, of the University of New Mexico, published the design of a system that was to do both things, and put it to the test on the network of a department.

## The register of the cards that are found {#registro_trovate}

The clerk Cyperus’s answer to Ilex was the most natural one. It was enough to reopen the list of banned cards, which had stood at eleven lines for months, and to add to it every card that was discovered. The list could only grow longer, and would have forgotten nothing. If the sixth card had been entered in it the first time, it would not have got through.

The doctor Silene acknowledged the advantage and raised two objections. A line of the list recognises a single card. The detector that had discovered the first one recognised many others, all those that had eight contiguous positions in common with it, and among them a good part of the versions that could be obtained by changing a few holes. It was better to keep the detector. The second objection concerned the place. After the incident of the two hundred and eighty-four copies it was known that cards passed from one machine to another without going through the office, and a single office could not see them.

It was therefore decided to divide it into four, one for each terrace and one in the engine room. Each had a hundred places and the threshold of eight positions, to which the second terrace returned as well. Every morning the apprentices passed in front of the hundred detectors the copies that they were going to deliver that day in their part of the island, and if one was recognised the alarm, following the delivery sheets, held for the other three as well. It remained to be settled who was to occupy the hundred places, and for how long.

## Fifty computers {#lisys}

Hofmeyr and Forrest had tackled the problem for a network of fifty computers. What is watched there is the connections. Each is described by the addresses of the two machines that connect and by the service that is requested, and the whole is compressed into a string of 49 bits. The habitual connections make up the self. An intrusion usually shows itself through unusual connections, for instance through an unknown machine that queries one after the other all those of the network, in search of a faulty service.

Each computer hosts a hundred detectors, random strings of 49 bits that recognise a connection when they share twelve contiguous positions with it. Up to this point the method is that of chapter 5. The novelty lies in the fact that nobody possesses the list of the self. The habitual connections are learnt by observing them, and they change with time, because a machine is added, a user moves, a new service becomes customary. The detector therefore needs a life, with a beginning and an end. The authors called the general scheme ARTIS, and LISYS its application to networks.

```figura nome=ciclo
The life of a detector according to Hofmeyr and Forrest. Three of its stages can end in a replacement, and only one leads to memory.
```

There are four decisions in the figure, and to each corresponds a number to be chosen. One has to settle for how many days a detector stays on trial, for how many it remains on duty, how many times it must recognise something before raising the alarm, how many places are reserved for memory. Hofmeyr and Forrest chose four days of trial, a mean life of fourteen, ten recognitions, and a memory that could occupy at most a tenth of the places. The next sections examine the choices one at a time, in Themis’s office of a hundred places, with cards of sixteen positions and the threshold of eight contiguous positions.

## The days of trial {#prova}

The mechanic Alnus’s register counted sixty cards in service, and in chapter 5 the detectors had been compared with all of them. The four offices gave the register up. Alnus changed the cards without telling anybody, and an inexact list would have produced detectors that flag the cards of the island. A new detector was placed instead in a separate tray, in front of which the copies passed as they did in front of the others. If in those days it recognised one it ended up in the stove, and another took its place.

A card of the island passed on average once every two days. In a single day of trial a detector therefore meets fewer than half of them, and it can go on duty although it recognises one that it has not seen. It will flag it the first time that it meets it, and the alarm will be false.

```banco nome=ufficio titolo="An office in its steady state" vista=office
// A hundred detectors that go on trial, serve and are replaced.

// For how many days a new detector observes the cards without being listened to.
param "days of trial" T = 4 in 1..14;
// For how many days it stays on duty, on average.
param "days on duty" V = 14 in 2..60;
// The sixty cards of the island.
let S = strings(60, 16);
// A hundred places, and eight contiguous positions for a recognition.
let U = office(100, 8, T, V);
// Each card of the island passes in half a copy a day, on average.
let P = traffic(S, 0.5);
// Three hundred days of service.
let W = serve(U, P, 300);
// The measures refer to the second half, when the start is far away.
show "detectors on trial" trial(W);
// No foreign card is going round: every alarm is false.
show "false alarms per day" mistakes(W);
```

With four days of trial the first sample gives 0.71 false alarms per day. With a single day they become five on average, with ten there is about one every forty days. The advantage has a cost that can be read in the “Office” view, where the dashed squares are the detectors still on trial. As long as they are, they watch over nothing. With four days they are 36% of the total, with ten more than half.

```figura nome=prova
To each length of the trial corresponds a point. The line is the prediction of the calculation that follows, the circles are means of a hundred simulations.
```

The article of 2000 makes it possible to check the reckoning on a real case. A trial of four days followed by fourteen on duty takes up four days out of eighteen, 22% of the time. The share of immature detectors measured by Hofmeyr and Forrest was 23%, with an uncertainty of one point. On the island it is larger because the sixty cards rule out many candidates, and on average almost three candidates are needed for one to pass the trial.

```calcolo titolo="How many false alarms to expect"
Two random cards have eight equal contiguous positions with probability $P_M = 5/256$. A candidate therefore recognises on average $\lambda = 60 \, P_M \approx 1.17$ cards of the island. A card that passes in $a$ copies a day on average, with a Poisson law, does not appear at all in $T$ days with probability $e^{-a T}$. The candidate passes the trial if it meets none of them, that is, with probability

$$\pi(T) = e^{-\lambda (1 - e^{-a T})}$$

For $a = 1/2$ and $T = 4$ one has $\pi \approx 0.36$. A detector that has passed it still recognises, without anybody knowing, $\lambda \, e^{-a T} \approx 0.16$ cards of the island. In an office of a hundred places 5.2 go on duty every day, and 13% of them meet one of those cards before being replaced. The product is 0.69 false alarms per day. Three hundred simulations give 0.70 on average.

Every further day of trial reduces the unknown cards by a factor $e^{-a} \approx 0.61$. The false alarms therefore decrease exponentially, while the time taken away from duty grows only in proportion.
```

A longer trial then seems always advisable, provided that the office has enough places. Silene set it at four days, and postponed the final decision until she had understood what happens to foreign cards.

## Why replace what works {#ricambio}

A detector that has passed the trial and has given no false alarms shows no defect. Alnus, who would have kept a pump in that condition running until it wore out, asked for what reason it should be replaced after two weeks.

The reason concerns the cards that the office lets through. A hundred detectors with a threshold of eight positions recognise about two thirds of the foreign cards, and one third escapes. If the detectors stay the same, it is always the same ones that escape. A card that has got through once will get through every time, and whoever put it into circulation, having discovered this, can use it at will. With this argument Hofmeyr and Forrest justify the limited duration of their detectors. A defence that changes has as many holes as a fixed one, and nobody can know where they will be tomorrow.

```banco nome=ricambio titolo="Twenty cards that come back" vista=office
// Twenty foreign cards arrive several times in front of detectors that are replaced.

// With four hundred days the detectors remain almost always the same.
param "days on duty" V = 14 in 2..400;
// The cards of the island.
let S = strings(60, 16);
// Twenty foreign cards.
let X = without(strings(20, 16), S);
// The office, with four days of trial.
let U = office(100, 8, 4, V);
// Every day one of the twenty arrives on average, in about five copies.
let P = visits(traffic(S, 0.5), X, 1, 5);
// Three hundred days of service.
let W = serve(U, P, 300);
// How often, when a foreign card arrived, somebody recognised it.
show "arrivals discovered" found(W, X);
// How many of the twenty were recognised at least once.
show "cards discovered at least once" ever(W, X);
```

The two values shown move in opposite directions. Taking the mean life from fourteen to four hundred days, the arrivals discovered go from 61 to 74%, on average over three hundred samples, because fewer detectors are busy with the trial. The cards discovered at least once fall instead from 99 to 86%. The stable office works better day by day, and after three hundred days it still has almost three cards out of twenty that it has never recognised.

```figura nome=arrivi
The share of cards still unknown after one, two, three arrivals. At first the turnover is a disadvantage, from the second arrival on it prevails.
```

```avanzato titolo="Why the fall is not faster"
After the first arrival 35.5% of the cards remain unknown. If at each return the card found an entirely new office, and if all the cards were equally recognisable, after the second the square of it would remain, that is, 12.6%. What is observed is 23.8%.

Between one arrival and the next twenty days pass on average, and one detector in four is still in its place, since $e^{-20/14} \approx 0.24$. There is then a cause that time does not remove. A foreign card similar to many cards of the island can be recognised only by a few detectors, since almost all the suitable ones are discarded during the trial. The easy cards are discovered at the first or at the second arrival, and among those that remain the difficult ones are more and more numerous. At the limit stand the holes of chapter 5, which no admissible detector recognises.
```

The holes do not depend on the turnover, because they derive from the register. That of the island admits 258 of them, four for every thousand foreign cards, and admits them for all four offices. Hofmeyr and Forrest remedied this by having each computer read the connections in its own way, with the positions shuffled in a different order.

```avanzato titolo="Four offices, four ways of reading"
Suppose that each office reads the sixteen positions in an order fixed at random, the same for the cards and for the detectors. Eight positions that are contiguous for one office are scattered for another. The register is the same, and the blocks of eight positions that are obtained from it are different, so that each office has holes of its own.

When all the 65,536 strings are examined, the register of the island has 258 holes in the natural order. The cards that are holes for all four offices, in four orders chosen at random, are two. Repeating the calculation on thirty registers, the holes of one office are 253 on average, and those common to four offices are sixteen in all, one for every two registers. In the article of 2000 the diversity of the readings improves up to three times the recognition of the strings most similar to the self. In the study of 2005, on different data, the same device did not produce a measurable improvement.
```

## A card that passes every day {#abitudine}

Cyperus, who kept count of the arrivals, noticed an exception. A card of unknown origin passed almost every morning through the office of the lower terrace, and had never been flagged. It belonged to a fan brought by the last boat, and Alnus confirmed that he had never entered it in the register.

The turnover explains what had happened. A detector able to recognise it would have had to spend four days on trial without meeting it. A card that passes every day eliminates all the detectors that concern it before they go on duty, exactly as the cards of the island do. The trial cannot distinguish what belongs to the island from what is frequent.

```figura nome=abitudine
The discovery of a foreign card depends on how often it comes back. On the horizontal axis each mark is worth twice the one before.
```

A card that comes back every two months is discovered in 65% of its arrivals. If it comes back every two days the share falls to 22%, if it comes back every day to 5%. For a new fan this behaviour is desirable, since the office adjusts to a change that nobody has reported to it. For a harmful card it is a breach. Whoever wished to introduce one could let it go round for a long time before it begins to act, and the office would learn to tolerate it.

The organism faces the same ambiguity, and chapter 5 gave an example of it with the mice of Billingham, Brent and Medawar, which as adults accepted the tissue that they had met before birth. The upper curve of the figure shows what changes when the office keeps some of the detectors that have been successful. To understand it one must first settle what a success is.

## Three copies in one day {#pazienza}

So far a single recognition has been enough to raise the alarm. A harmful card and a card of the island that has escaped the trial differ, however, in one respect that is not written in their holes. The first arrives in many copies close together, because it reproduces itself. The second passes from time to time. LISYS makes use of this by giving each detector a counter, which grows with every recognition and is cleared as time passes, and by letting the alarm go off only beyond a certain value.

In the four offices the count began again every morning. A card of the island passes on average in half a copy a day, a foreign one in five.

```figura nome=pazienza
The number of copies that pass in one day. The dimmed bars stay below the threshold and produce no alarms.
```

```banco nome=soglia titolo="How many copies to wait for" vista=office
// A detector raises the alarm when it recognises enough copies on the same day.

// How many copies are needed for an alarm.
param "copies required" k = 3 in 1..8;
// In how many copies a foreign card arrives, on average.
param "copies of a foreign card" m = 5 in 1..20;
// The cards of the island.
let S = strings(60, 16);
// Three thousand foreign cards: it is rare for one to come back.
let X = without(strings(3000, 16), S);
// The usual office, which is asked to wait.
let U = patience(office(100, 8, 4, 14), k);
// One foreign card every two days, on average.
let P = visits(traffic(S, 0.5), X, 0.5, m);
// Three hundred days of service.
let W = serve(U, P, 300);
// The cost.
show "false alarms per day" mistakes(W);
// The benefit.
show "foreign cards discovered" found(W, X);
```

When three copies are required instead of one the false alarms go from 0.69 to 0.14 per day, a fifth, and the cards discovered from 67 to 63%. The exchange is favourable because the two distributions of the figure overlap little in that region. Further on it becomes a bad one. With six copies the false alarms have disappeared, and the discoveries have been reduced to 29%. In the trials carried out with LISYS the threshold proved, of all the mechanisms, the most effective in holding down the false alarms.

The second slider shows to which adversary the defence remains exposed. A card that arrives in two copies a day is discovered in 22% of cases, one that arrives in a single copy almost never. Hofmeyr and Forrest say so openly. An attacker who is patient enough can spread his activity over time, and stay below any threshold that tolerates the noise of a normal network.

## The second signal {#conferma}

When a detector raised the alarm, Silene went to look. If the card belonged to the island the detector ended up in the stove, if it was foreign it was praised. The check cost time, and it had an effect that can be grasped by imagining it abolished. A detector that recognises a card of the island flags it on 39% of the days, and without the check it would do so for all the two weeks of its life, about five times. With the check it does so only once.

In 1970 Peter Bretscher and Melvin Cohn had attributed to the immune system a control of the same kind. A lymphocyte that recognises its antigen receives a first signal. If it also receives a second one, of a different origin, it is activated. If the first remains alone, the lymphocyte is put out of action. The dangerous lymphocytes that have escaped the thymus would thus eliminate themselves, at the first opportunity on which they recognise something that nobody else has found suspicious.

LISYS imitates the mechanism, and entrusts the second signal to a person. The operator is not asked to reply to the false alarms. If no confirmation comes within a day, the detector dies. In the measurements of 2000 the device divides the false alarms by three. It conceals an assumption that the calculations of this chapter share, namely that whoever checks is never wrong and is always there.

## The second time {#memoria}

A detector that has been confirmed has passed the most severe test among those available, and it is the only one of which it is known for certain that it is useful for something. ARTIS reserves a special treatment for it. Among all those that have recognised the same string the closest is chosen, declared memory and withdrawn from the turnover. From that moment a single recognition is enough for it to raise the alarm.

```figura nome=vite
Sixteen places of an office, followed for eighty days. The line that crosses the figure is the detector that has been kept.
```

The two privileges answer different defects. The long life ensures that the detector is still present when the card comes back. The lower threshold makes it possible to discover the card at the first copy, when the others are still to be made. Chapter 6 showed how much this last advantage is worth, since the number of machines struck depends on the time that precedes the discovery.

Hofmeyr and Forrest measured the overall effect with a thousand foreign connections generated at random. At the first passage 25% of them were recognised. Twenty days later, with a memory that could occupy at most a tenth of the detectors, the same connections were presented again, and 75% of them were recognised.

Ilex thus had the answer that he was waiting for. In each office a part of the hundred places would be due to the detectors that had discovered something. It remained to be decided how many places to grant, and Cyperus observed that every place given to memory was taken away from the search for new cards.

```banco nome=memoria titolo="The places of memory" vista=office
// Two foreign cards out of three have already arrived in the past. The detectors that discover them can be kept.

// How many places, out of a hundred, are due at most to memory.
param "places for memory" m = 20 in 0..50;
// Which share of the cards of the island is replaced every day.
param "cards of the island replaced per day" c = 0 in 0..0.05;
// The cards of the island.
let S = strings(60, 16);
// Ten foreign cards that come back.
let K = without(strings(10, 16), S);
// Three thousand that usually turn up only once.
let X = without(strings(3000, 16), S);
// The office, which waits for three copies and reserves some places for memory.
let U = memory(patience(office(100, 8, 4, 14), 3), m);
// One of the ten every five days, one of the others every ten.
let P = visits(visits(renew(traffic(S, 0.5), c), K, 0.2, 5), X, 0.1, 5);
// Three hundred days of service.
let W = serve(U, P, 300);
// The cards that come back.
show "returns discovered" found(W, K);
// The new cards.
show "new cards discovered" found(W, X);
// How many places are occupied by memories.
show "places occupied by memory" kept(W);
// The cost of the surveillance.
show "false alarms per day" mistakes(W);
```

The proportion between returns and novelties is the one suggested by the viruses of 1995, ten of which had caused more than two incidents out of three. Without memory 60% of the returns are discovered, with twenty places 91%. The first ten places give most of the gain, because ten are the cards to be remembered. Cyperus’s fear proves unfounded. The new cards discovered go from 63 to 70%. A detector that has been kept also recognises cards different from the one that earned it the place, and it is always on duty, while the others spend a third of their time on trial.

Beyond twenty places nothing more happens. When the slider is taken to fifty the memory goes on occupying seventeen of them on average, since a new detector is kept only if the card was not already remembered. The memory grows as long as it has something to add, and the limit is needed for the cases in which the foreign cards are very many. When it is reached, ARTIS sacrifices the memory that has been idle longest.

## An island that changes {#cambiamento}

If this were how things stood it would be best to keep everything that has been successful, and the turnover would only have the task of filling the empty places. The second slider of the bench introduces the circumstance that prevents it. Alnus was constantly replacing some card, and a detector that had been kept had never seen the new ones. It had passed its trial with the cards of that time.

When the share of cards replaced every day is taken to one in a hundred, the returns discovered fall from 91 to 75%. With five in a hundred they are 62%, as in an office without memory. At the same time the places occupied are reduced to seven and then to two. Nobody has decided to empty them. A memory raises the alarm at the first copy, and it is enough for the island to adopt a card that resembles it for the alarm to be false, for the check to disprove it and for the detector to be lost.

```figura nome=ricordo
The value of memory as the island changes more or less quickly. The lower line is not affected, because ordinary detectors are replaced more quickly than the cards.
```

```calcolo titolo="How long a memory lasts"
Every day $c N_S$ new cards go into service, and each of them is recognised by a given memory with probability $P_M$. Since a single copy is enough, the memory is lost soon after the first recognition. Its mean duration is therefore

$$L \approx \frac{1}{c \, N_S \, P_M}$$

With $N_S = 60$, $P_M = 5/256$ and $c = 0.01$ the result is $L \approx 85$ days. With $c = 0.05$ it falls to 17.

The reckoning can be checked without following any detector. Every memory that is lost produces a false alarm, and with $M$ memories $M / L$ more of them are expected per day. In the simulations with $c = 0.01$ the memories are 7.3 on average and the false alarms go from 0.29 to 0.37 per day. This gives $L \approx 7.3 / 0.08 \approx 90$ days.
```

A rule follows from this. The ten cards of the example come back each every fifty days on average. A memory that lasts eighty-five days usually witnesses the return, one that lasts seventeen has usually already disappeared. To keep a detector is useful when the threat comes back before the island has changed enough to make the detector dangerous. The memory of a defensive system therefore has a suitable duration, and what sets it is the speed at which the thing that is protected changes.

## The archive of a bacterium {#archivio}

Bacteria have solved in their own way the problem of how much to remember. In 2007 Rodolphe Barrangou and his colleagues, who were studying the ferments of yoghurt, exposed some bacteria to a virus and cultivated the few survivors. In their DNA they found a fragment of the DNA of the virus, inserted in a stretch where other fragments followed one another, separated by one word that was always the same. By adding the fragment to a sensitive bacterium they made it resistant. When it was removed the resistance disappeared. The stretch, which biologists call CRISPR, is an archive of the enemies encountered.

The new entries are added at one end, and at the other the old ones are lost. Some proteins carry one copy each and travel through the cell. If they find a DNA that corresponds to it they cut it. The archive is written in the substance that the offspring inherit, and this distinguishes it from the memory of LISYS and from that of vertebrates. A bacterium born today knows an enemy that none of the living bacteria has encountered.

Most archives contain a few dozen entries. A bacterium could keep thousands of them at little expense, and the bench proposes a reason not to.

```banco nome=archivio titolo="How many entries to keep" vista=curve
// The share of enemies stopped by an archive of a certain length.

// The entries of the archive.
param "entries in the archive" L = 30 in 1..200;
// How many kinds of enemy are encountered.
param "different enemies" K = 40 in 5..200;
// The share of entries that become useless, because the enemy has changed, between one and the next.
param "entries that grow old" u = 0.04 in 0.005..0.2;
// The length at which half of the entries find a protein to carry them.
param "proteins available" N = 50 in 5..200;
// The entries that are still useful, counted from the most recent to the oldest.
let V = (1 - (1 - u) ^ L) / u;
// The probability that the enemy is in the archive.
let m = 1 - exp(-V / K);
// The probability that the right entry is ready in time.
let d = N / (N + L);
// Both things are needed.
show "enemies stopped" m * d;
// Recognition alone.
show "enemies recognised" m;
```

```figura nome=archivio
Three shares as the length of the archive varies, with the initial values of the bench.
```

With the initial values it is best to keep thirty-two entries. A longer archive recognises a few more enemies, and keeps the proteins busy with descriptions that have grown old while the right one waits. If the enemies change more quickly the maximum moves towards shorter archives. It is the rule of Silene’s office, and here nobody has stated it. The calculation reproduces the order of magnitude observed and does not prove that this is the cause, because other models arrive there by other roads.

The enemy meanwhile replies. Among the viruses that succeed in infecting an immunised bacterium are those in which a single letter of the archived stretch has changed. The archive loses an entry, the bacterium adds another, and the race begins of which chapter 9 will treat.

## A point on a curve {#equilibrio}

Silene gathered the results in a single drawing, taking an island that replaces one card in a hundred every day. An office is represented there by a point, which indicates how many foreign cards it discovers and how often it is wrong. When the number of copies required is changed the point moves along a curve.

```figura nome=equilibrio
The discoveries and the false alarms as the copies required vary, from one to six, on average over three hundred simulations. Two foreign cards out of three are returns.
```

The curve is steep on the left and almost flat on the right. Starting from zero false alarms, the first ones that are accepted lead to the discovery of many cards, the last ones to that of none. The point to choose is the one where the curve bends, three copies, and it is reached without any need to give an exact price to the two quantities. Going further, more false alarms are paid every day for one more discovery, and only those who know the cost of both can establish when to stop.

The memory shifts the whole curve upwards, and its contribution consists in this. There is however an exception in the lower corner, where the two curves cross. A memory is content with one copy whatever threshold is imposed on the other detectors, and its false alarms cannot be eliminated by raising it. An office that could not bear more than one false alarm every two weeks would do better to give up remembering.

The word balance refers here to a situation different from that of the previous chapter. No force brings the office back to the point that has been chosen. Whoever designed it has placed it there, and if the island begins to change faster the point moves without any alarm to report it.

## LISYS put to the test {#verifica}

The trials of 2000 were carried out on the data of a subnetwork of fifty computers, recorded for fifty days and containing seven real incidents. LISYS detected them all, with fewer than two false alarms per day. When the trial period of the detectors was shortened the false alarms rose to fifteen.

Five years later Matthew Glickman, Justin Balthrop and Forrest repeated the examination on more recent data and with a more severe intention. They wanted to know which of the numerous mechanisms were really responsible for the result, and they took them away one at a time. They had to bring the trial to twenty days and the threshold to a hundred recognitions. They then inserted five attacks in the recording, carried out at a distance of one day from each other.

```figura nome=incursioni
The five attacks of the experiment of 2005. For each of them it is shown in how many trials out of a hundred and twenty the system flagged at least one packet.
```

Four attacks out of five were flagged in most of the trials. The fifth, which consisted of twelve packets in all, escaped in a hundred and nineteen cases out of a hundred and twenty. This is the behaviour predicted by the slider of the copies, since a threshold of a hundred leaves little hope of noticing so brief an activity. The system flagged in all 61% of the hostile packets, with about four false alarms per day. An elementary method, which remembers the packets already seen and flags all the others, caught 98% of them, and gave a hundred false alarms per day.

The memory, when suppressed, made no difference. The authors found the cause in the experiment. The attacks followed one another at a distance of one day, and the detectors activated by the first were still awake when the second arrived. A memory is useful when between two encounters there passes a time longer than the life of those who witnessed the first.

The most radical criticism struck the foundation of the method. In 2001 Jungwon Kim and Peter Bentley applied negative selection to longer strings, with which they described every connection in detail. To recognise 80% of the intrusions they would have needed more than six hundred million detectors, and their computer produced about one every seventy seconds. The making of them would have required 1,429 years. They concluded that negative selection should serve to discard harmful detectors, leaving to other procedures the task of finding the good ones. In 2005 Thomas Stibor, Jonathan Timmis and Claudia Eckert judged that the principle had been copied from the organism too naively, and that it did not suit networks at all.

The judgement should be set beside what the calculations have shown. LISYS works with strings of 49 bits, which describe little. When more is described, the space of the possible connections grows exponentially and the random detectors are lost in it. The trial, the threshold, the confirmation, the turnover and the memory do not depend instead on the way in which the detectors have been obtained, and can be applied to a repertoire built differently.

## An office, a network, an organism {#paragone}

| Function | The office of Themis | LISYS | Vertebrate |
| --- | --- | --- | --- |
| What is recognised | A card with sixteen holes | A connection, 49 bits | A fragment of a molecule |
| Where the trial takes place | In a tray, among the cards that pass | In the network, among ordinary traffic | In the thymus, before entering the circulation |
| Who confirms | Silene | The operator, within a day | A second signal from other cells |
| Life of an ordinary element | Two weeks | Two weeks | Variable, from days to years |
| Form of the memory | A detector that is kept | A detector that is kept, copied into the neighbouring nodes | A population of cells and antibodies that is renewed |

The last row contains the greatest difference. In the two artificial systems to remember means to withdraw a piece from replacement. In the Faroe Islands the memory of 1781 had passed through sixty-five years in a body that replaced its own elements, in all probability including those charged with remembering. A population can keep a character that none of its members keeps, provided that those that die are replaced by others that resemble them. LISYS has nothing of the kind, since its detectors do not reproduce. An objection of the same sort will arise for the biosphere, which for billions of years has maintained the conditions of life through species that are almost all extinct.

There is then the question of what is learnt. The office has never possessed a definition of a harmful card. From habit it has derived a definition of the self, and from Silene’s check the correction of its errors. All that it knows about harm comes to it from the latter.

## From the island to the Earth {#terra}

Carbon, nitrogen and sulphur go round the Earth because there are reactions that minerals by themselves hardly carry out. Microbes perform them with a few molecular machines, invented in very ancient times and left almost identical. Paul Falkowski, Tom Fenchel and Edward Delong observed in 2008 that the species become extinct and the machines remain, because the genes that describe them pass from one microbe to another.

```figura nome=isola_7
The seventh loop of the island, the memory, and what answers to it on the Earth.
```

It is a memory without an office. No detector is kept by anybody’s order, and the copies are scattered in innumerable stores, so that no catastrophe reaches them all. An Earth that lost the greater part of its species would keep the recipes for beginning again. The comparison with this chapter also shows what is missing. The doctor remembers the enemies in order to recognise them when they come back. The genes of the microbes keep what gave a living to those that carried them, and contain no instruction on how the planet should be.

## The check that did not take place {#notte}

The four offices worked for three months as expected. The sixth card turned up again twice and was removed at the first copy. Ilex read the reports with satisfaction, and asked for what reason Silene went on getting up at night.

The answer came in the autumn. Alnus had adapted the timetables of the common kitchens to the shorter days, and the new card had eight positions in common with that of the third greenhouse. The memory of the office of the lower terrace recognised it at the first copy. The alarm followed the delivery sheets, as had been established, and the machines that had received the card were stopped one after the other. They were the ovens, the cold rooms and the boilers that served nine hundred inhabitants. That night Silene was asleep.

There was no harmful card on the island. The damage, for the first time since the office had existed, had been produced entirely by the defence. The following morning Ilex asked how much it had cost, and whether a hostile card could have done better.

## Exercises {#esercizi}

### Exercise: Twenty days of trial {#venti_giorni}

In the study of 2005 the trial of the detectors of LISYS lasted twenty days, and the mean life on duty had remained fourteen. Leave out the detectors discarded during the trial. Calculate the share of detectors on trial, and compare it with that of 2000. Then determine which mean life would have brought the share back to its previous value, and what would have been lost by adopting it.

```suggerimento
Each place alternates a period of trial and one of duty. What counts is the share of time that it spends in the first.
```

```suggerimento
The share $T / (T + V)$ depends only on the ratio between $T$ and $V$.
```

```risposta
In 2005 the share is $20 / 34 \approx 59\%$, against $4 / 18 \approx 22\%$ in 2000. More than half of the detectors watch over nothing. To go back to 22% the ratio between duty and trial must again be $14/4 = 3.5$, that is, $V = 70$ days. The office would have more detectors on duty, and in each place it would replace one every ninety days instead of every thirty-four. A hole would stay open almost three times as long.
```

### Exercise: A useful memory {#ricordo_utile}

An island has 120 cards and replaces five in a thousand of them every day. Two random cards have eight equal contiguous positions with probability $5/256$. Calculate the mean duration of a memory. Suppose that the duration and the interval between two arrivals of the same foreign card follow an exponential law, and calculate with what probability the memory is still present at the return of a card that comes back every thirty days on average, and of one that comes back every three hundred.

```suggerimento
The mean duration is $L = 1 / (c \, N_S \, P_M)$.
```

```suggerimento
Of two events without memory, the first with rate $1/R$ and the second with rate $1/L$, the first precedes the other with probability $L / (L + R)$. It is the same calculation as that of the probability $T$ of chapter 6.
```

```risposta
One has $L = 1 / (0.005 \cdot 120 \cdot 5/256) \approx 85$ days, as in the example of the chapter, because twice as many cards change at half the rate. The memory is still present with probability $85 / 115 \approx 0.74$ in the first case and $85 / 385 \approx 0.22$ in the second. In the second case the place is occupied to no purpose almost four times out of five, and in exchange it sooner or later produces a false alarm.
```

### Exercise: Who remembers the sixth card {#sesta_scheda}

The office of the program discovers the cards that come back a little more than one time out of two. Change it so that the detectors that have discovered them are kept, up to a maximum of ten. The rest must remain unchanged.

```inizio
// An office that forgets.

// The cards of the island.
let S = strings(60, 16);
// Ten foreign cards that come back.
let K = without(strings(10, 16), S);
// This line has to be corrected.
let U = patience(office(100, 8, 4, 14), 3);
// One of them every five days, in five copies.
let P = visits(traffic(S, 0.5), K, 0.2, 5);
// Three hundred days of service.
let W = serve(U, P, 300);
// How many returns are discovered.
show "returns discovered" found(W, K);
```

```soluzione
// An office that remembers.

// The cards of the island.
let S = strings(60, 16);
// Ten foreign cards that come back.
let K = without(strings(10, 16), S);
// Ten places are due to the detectors that have discovered a foreign card.
let U = memory(patience(office(100, 8, 4, 14), 3), 10);
// One of them every five days, in five copies.
let P = visits(traffic(S, 0.5), K, 0.2, 5);
// Three hundred days of service.
let W = serve(U, P, 300);
// How many returns are discovered.
show "returns discovered" found(W, K);
```

```suggerimento
The function `memory` receives an office and the number of places, and gives back an office.
```

```sbagliata
let S = strings(60, 16);
let K = without(strings(10, 16), S);
let U = patience(office(100, 8, 4, 400), 3);
let P = visits(traffic(S, 0.5), K, 0.2, 5);
let W = serve(U, P, 300);
show "returns discovered" found(W, K);
```

### Exercise: Too many alarms {#troppi_allarmi}

The office of the program keeps the detectors on trial for one day, and gives about five false alarms per day. Without touching the length of the trial or that of the duty, change it so that the alarm requires four copies on the same day.

```inizio
// A hasty office.

// The cards of the island.
let S = strings(60, 16);
// This line has to be corrected: one copy is enough to raise the alarm.
let U = office(100, 8, 1, 14);
// Each card passes in half a copy a day, on average.
let P = traffic(S, 0.5);
// Two hundred days of service.
let W = serve(U, P, 200);
// How many detectors are on trial.
show "detectors on trial" trial(W);
// How many alarms are false.
show "false alarms per day" mistakes(W);
```

```soluzione
// An office that waits for four copies.

// The cards of the island.
let S = strings(60, 16);
// The trial stays short, and the alarm requires four copies.
let U = patience(office(100, 8, 1, 14), 4);
// Each card passes in half a copy a day, on average.
let P = traffic(S, 0.5);
// Two hundred days of service.
let W = serve(U, P, 200);
// How many detectors are on trial.
show "detectors on trial" trial(W);
// How many alarms are false.
show "false alarms per day" mistakes(W);
```

```suggerimento
The function `patience` receives an office and the number of copies required.
```

```sbagliata
let S = strings(60, 16);
let U = office(100, 8, 6, 14);
let P = traffic(S, 0.5);
let W = serve(U, P, 200);
show "detectors on trial" trial(W);
show "false alarms per day" mistakes(W);
```

## Further reading {#letture}

- P. L. Panum, *Observations Made During the Epidemic of Measles on the Faroe Islands in the Year 1846*, English translation, Delta Omega Society, New York 1940. The Danish original is of 1847.
- E. Hammarlund and others, *Duration of Antiviral Immunity after Smallpox Vaccination*, “Nature Medicine” 9 (2003), pp. 1131-1137.
- S. A. Hofmeyr, S. Forrest, *Architecture for an Artificial Immune System*, “Evolutionary Computation” 8 (2000), pp. 443-473. The life cycle of the detectors, the parameters and the measurements quoted.
- M. Glickman, J. Balthrop, S. Forrest, *A Machine Learning Evaluation of an Artificial Immune System*, “Evolutionary Computation” 13 (2005), pp. 179-212. The five attacks and the examination of the single mechanisms.
- P. Bretscher, M. Cohn, *A Theory of Self-Nonself Discrimination*, “Science” 169 (1970), pp. 1042-1049. The two signals.
- J. Kim, P. J. Bentley, *An Evaluation of Negative Selection in an Artificial Immune System for Network Intrusion Detection*, Proceedings of the Genetic and Evolutionary Computation Conference, 2001.
- T. Stibor, J. Timmis, C. Eckert, *On the Appropriateness of Negative Selection Defined over Hamming Shape-Space as a Network Intrusion Detection System*, Proceedings of the 2005 IEEE Congress on Evolutionary Computation, pp. 995-1002.
- D. Floreano, C. Mattiussi, *Bio-Inspired Artificial Intelligence*, MIT Press, Cambridge (Mass.) 2008, §§ 5.7 and 5.8.
- P. G. Falkowski, T. Fenchel, E. F. Delong, *The Microbial Engines That Drive Earth’s Biogeochemical Cycles*, “Science” 320 (2008), pp. 1034-1039.
- R. Barrangou and others, *CRISPR Provides Acquired Resistance against Viruses in Prokaryotes*, “Science” 315 (2007), pp. 1709-1712; H. Deveau and others, *Phage Response to CRISPR-Encoded Resistance in Streptococcus thermophilus*, “Journal of Bacteriology” 190 (2008), pp. 1390-1400.
- S. Bradde, A. Nourmohammad, S. Goyal, V. Balasubramanian, *The Size of the Immune Repertoire of Bacteria*, “Proceedings of the National Academy of Sciences” 117 (2020), pp. 5144-5151. The compromise between recognising and responding in time.
