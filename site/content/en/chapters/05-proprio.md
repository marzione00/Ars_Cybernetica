---
sottotitolo: Chronicles of Themis · The Thymus
apertura: The pump of Bryum, the third greenhouse, was running at the wrong hours. Cyperus, the clerk of the health office, looked for the card responsible in the list of those that were banned, which was up to date as of the last mail boat. It was not there.
copertina: porto
---

## A thirty-minute experiment {#cohen}

Eight hours of work had been enough to write the program, and Fred Cohen had conceived it only a week before. On 10 November 1983, during a weekly seminar on computer security, he showed it. He had inserted it at the beginning of an application that drew the structure of the folders of a Unix system, and had then announced the application to the users of the machine, a VAX 11/750: whoever started it lent the hidden program his own permissions, and the program made use of them to copy itself into other programs. The experiment was repeated five times. In each of them Cohen obtained all the rights of the system in less than an hour, within thirty minutes on average, once within five.

A virus, in the paper that reports it, is a program able to infect others by modifying them so that they contain a copy of itself, possibly an evolved one. The name had been suggested to him by Leonard Adleman. The definition describes a behaviour, and leaves open the question of how the thing can be recognised before it shows itself. To this question a part of the same paper is devoted, which ends with a proof of impossibility.

```figura nome=contraddizione
Cohen’s argument. Whatever answer the verifier gives about program P, the behaviour of P contradicts it.
```

```avanzato titolo="The scope of the proof"
A soothsayer claims to know which hand will be raised by anyone who comes before him. He can be put to the test by asking him to pronounce the prediction aloud, and then raising the other hand. However skilful he may be with everybody else, with that guest he will always be wrong. The guest possesses no power. He merely listens and does the contrary.

In Cohen’s argument the soothsayer is a procedure $D$ that receives the text of a program, always terminates, and answers “virus” when the program spreads and “harmless” when it does not. The guest is a program $P$, which asks $D$ for a judgement on its own text and spreads only after the answer “harmless”. It follows that

$$P \text{ spreads} \iff D(P) = \text{harmless} \iff P \text{ does not spread}$$

and the assumption that $D$ exists falls. At one point the comparison is too generous. The soothsayer could save himself by keeping silent, and write the prediction on a sheet to be opened later. A procedure is a text that anyone can run, and it has no way of keeping silent with whoever questions it.

The scheme is the one with which Turing had treated the halting of a machine in 1936. The result concerns a procedure that never errs and that answers for every program. Procedures that sometimes err, in one direction or the other, are left standing, and the result invites us to measure how often they do so. The whole chapter takes place within this margin.
```

Whoever builds a defence must therefore give up one of the guarantees he would like to have. The commonest sacrifice, in the years that followed, was to be content with the viruses already caught: of each a short characteristic stretch was kept, the signature, and that stretch was looked for in every file. In the products described by Jeffrey Kephart in 1994 the signatures were from sixteen to twenty-four bytes long, chosen so that the probability of meeting them in an innocent program was negligible. Against a known virus the method is excellent. Against a new one it requires that somebody should already have fallen victim to it, and handed over a specimen.

An organism finds itself in the same condition, and gets free of it in another way. The immune system of a vertebrate reacts to molecules that none of its ancestors has ever met, including those made in the laboratory, and at the same time tolerates its own. Immunologists have explained this ability by an argument, and eleven years after Cohen’s seminar a group of computer scientists drew from it, by some calculations, a method for watching over files. The chapter follows both.

## The health office of Themis {#ufficio}

Beside the door of the health office, by the harbour, a plant of thyme had grown, and everybody called the office the Thymus. The machines of the island obeyed cardboard cards, each with sixteen positions that could be either punched or whole, and the arrangement of the holes set the timetable of a pump, the opening of a shutter or the temperature of a tank. The mail boat brought new ones from the other islands of the archipelago. On arrival they went through the Thymus, where Cyperus compared them with the list of banned cards, eleven lines long and handed on from island to island.

In the register of offices the line for the governor was still blank. In the archive nobody had found an appointment, a resignation or a portrait. The island went on working all the same, and the officials had fallen into the habit of not mentioning the matter in front of the inhabitants.

The card found in the pump of the third greenhouse did not match any of the eleven lines. Besides getting the timetable wrong, it operated the service punch in the engine room and produced copies of itself, which the apprentices, finding them in the tray of finished cards, distributed to the other pumps. The mechanic Alnus removed it. The doctor Silene, who ran the office, was asked to add a twelfth line and, if possible, to see to it that a thirteenth would never be needed.

The second part of the request seemed to her the more reasonable of the two. All she knew of the list of banned cards was that it was incomplete, and that it would remain so. Of the cards in service, instead, she had an exact register, sixty lines in all, compiled by Alnus at the beginning of the season. If an instrument could be built that noticed whatever the register did not contain, the harmful cards of every future boat would be watched for, and nobody would ever have to describe them.

One could read the register again for every card that arrived. With sixty lines this was feasible, and for a few weeks the office did so; but the work grew with every boat, and it required the register to be present and intact wherever the check was carried out. It was enough to lose it, or to alter it, for the surveillance to cease or become an accomplice. Silene was looking for something that could be divided among the three terraces of the island, and part of which would go on being useful when another part was gone.

## Two explanations of the antibody {#stampo}

An animal comes into contact with a foreign substance, and its blood acquires proteins that bind to that very substance. At the beginning of the twentieth century this was already known, and it was the precedent that Silene had in mind. The variety of substances that provoke the response seemed unlimited. It was hard to believe that the organism kept a protein in store for each.

In 1940 Linus Pauling proposed a mechanism that avoided the difficulty. According to his hypothesis the chain of an antibody is made without a definite shape, and folds in contact with the antigen, which acts as its template. Every foreign substance would thus carry the instructions for making its own countermeasure. The organism would need only a sufficiently pliable material.

Niels Jerne, in 1955, reversed the order of events. Antibodies of every shape would already be present in small quantities, and the antigen would merely favour those that fit it. Two years later Frank Macfarlane Burnet carried the proposal over from molecules to cells: each of them, in his theory, bears antibodies of a single shape, fixed by chance before any encounter. When the antigen finds the right cell, the cell multiplies, and with it multiplies the shape that has succeeded.

```figura nome=stampo
Instruction and selection. On the left the shape of the antibody comes from the antigen, on the right it exists before the encounter and is multiplied.
```

The two hypotheses predict the same conclusion, blood rich in the required antibody, and part ways over how the information got there. In the first it passes from the antigen to the protein. In the second the antigen teaches nothing, and the information results from the comparison between a large number of attempts already made and a single occasion to put them to the test. It was the second that prevailed, and in 1960 Burnet shared with Peter Medawar the Nobel Prize for the discovery of acquired immunological tolerance.

Gerald Edelman, who had worked on the structure of antibodies before turning to the nervous system, gathered into three conditions what systems of this kind have in common. There must be a source of variety, which produces different forms without knowing which will be of use; the forms must meet an environment that does not depend on them; finally those that succeed must be multiplied more than the others. The evolution of species satisfies all three over millions of years, an immune response in a few days. In the last part the same conditions will serve to ask whether the biosphere, which has no other planets to be compared with, can be regulated by selection.

## A repertoire of shapes {#repertorio}

A system that chooses among shapes already prepared must possess enough of them never to be caught without one. To establish how many are needed Alan Perelson and George Oster introduced in 1979 a space in which every point represents a shape, and the distance between two points measures their difference. An antibody recognises the shape complementary to its own and those that resemble it closely enough, that is, all the points within a certain distance. The repertoire is complete when the regions recognised, taken together, cover the space.

```figura nome=forme
A space of shapes reduced to two dimensions. As the repertoire grows the uncovered part shrinks, and overlaps become the norm.
```

The figure shows two consequences that Silene wrote down. The first is that a repertoire of finite size can cover a much vaster space, provided that recognition is approximate; a detector that insisted on an exact match would watch over a single point. The second is that every shape ends by being recognised by several detectors, different from one another. Edelman calls this property degeneracy, and distinguishes it from redundancy, which is obtained by keeping several copies of the same piece. Where there is degeneracy the loss of an element is made up for by others that are not identical to it and that, in different circumstances, would have done different things.

The cards of Themis lent themselves well to an argument of this type. With sixteen positions there are $2^{16}$ possible arrangements, 65,536 in all, and a test card can be matched against an arriving card by laying one on the other. It remained to be decided when the match should count as a recognition.

```figura nome=confronto
Two matching rules applied to the same pair. One counts all the positions that agree, the other only those in a row.
```

The rule that asks for a certain number of equal positions, at any point of the string, is the one that Edelman and George Reeke adopted in 1981 in a program christened Darwin I. A repertoire of ten thousand random strings of 32 bits is confronted with four hundred unknown stimuli, and recognition requires at least 27 equal positions. In Edelman’s table 44% of the stimuli find at least one recogniser. The bench below repeats the test with other strings: the first sample gives 41.8%, and thirty samples give 42.9% on average, with values between 36.8 and 49.3%.

```banco nome=darwin titolo="The repertoire of Darwin I" vista=strings
// A repertoire of random strings and the share of unknown strings that it recognises.

// How many recognisers the repertoire contains.
param "recognisers" n = 10000 in 100..10000;
// How many positions must be equal, out of the 32 available.
param "equal positions required" m = 27 in 22..32;
// The repertoire: n different strings, drawn at random.
let D = strings(n, 32);
// Four hundred strings that the repertoire has never met.
let X = strings(400, 32);
// The share of X that has at least one recogniser.
show "strings recognised" alike(D, X, m);
// The mean number of recognisers for each string.
show "recognisers per string" hits(D, X, m);
```

```calcolo titolo="The number of recognisers"
Two people toss a coin thirty-two times each, and compare the two rows of results. On average they agree sixteen times. That the agreement should reach at least 27 is rare: it happens to one pair in 17,700. This is the probability that two random strings of 32 bits have at least 27 equal positions,

$$p = \sum_{k=27}^{32} \binom{32}{k} 2^{-32} \approx 5.65 \cdot 10^{-5}$$

A string now presents itself to a whole repertoire, as if the same person compared his own row with those of ten thousand others. The recognisers that it finds are on average 0.57, the number reported by Edelman. It would be a mistake to read there that the strings recognised are 57 per cent. Some find two or three of them, and contribute to the mean more than once; many find none.

To count the latter it is convenient to start from the failures. A repertoire of $N$ independent elements lets a string through when each of them fails, and recognises it with probability

$$Q(N) = 1 - (1 - p)^N \approx 1 - e^{-pN}$$

With $N = 10,000$ we obtain $Q \approx 0.432$. With a hundred thousand elements $Q$ rises to 99.6%.

The threshold of 27 demands a great deal. If it is lowered to 26, that is if a single position is given up, ten thousand recognisers are enough to cover 93% of the strings. The price is a less precise recognition, because each element of the repertoire answers to a greater number of different strings.
```

The slider for the positions required has a much more abrupt effect than that for the recognisers. Adding elements to the repertoire leads slowly to complete coverage, while a single position fewer reaches it almost entirely. A low threshold then seems the best choice, and on the island it would have been adopted without further ado if the unknown cards had been the only ones to pass through the office. But the sixty of the register passed through it as well. An undemanding detector would have recognised those too.

## The education of the detectors {#selezione}

Some mice, before birth, had received cells from another strain. As adults they accepted skin grafts from that strain, which they would otherwise have rejected. With this experiment, in 1953, Rupert Billingham, Leslie Brent and Medawar showed that tolerance towards oneself is learnt, and that whatever is present early enough is taken as one’s own. Immunologists had met Silene’s difficulty in exactly the same form: if the shapes of antibodies are produced by chance, some of them will fit the molecules of the organism that hosts them.

The learning proceeds by elimination. In the thymus the developing lymphocytes are brought into contact with the molecules of the organism, and those that recognise them too strongly die. So do, for the opposite reason, those that recognise nothing at all. Dario Floreano and Claudio Mattiussi, in their textbook on bio-inspired artificial intelligence, report the estimate that more than 95% of lymphocytes are destroyed before entering service.

From this Stephanie Forrest, Alan Perelson, Lawrence Allen and Rajesh Cherukuri drew, in 1994, a procedure for watching over the data of a computer. The file to be protected is divided into strings of the same length, which make up the self. Strings are then generated at random, and those that recognise an element of self are eliminated; the survivors, called detectors, are kept and periodically compared with the file. When one of them finds a match, the file has changed. The matching rule chosen by the authors requires $r$ equal positions in a row.

```figura nome=selezione
Negative selection on the cards of Themis. The candidates and the outcomes are those computed in the bench below.
```

Silene had a stove. She had test cards punched at random and compared them with the sixty of the register, asking for eight equal positions in a row, and every card that shared eight with one of the register ended in the fire. By the four hundredth detector she had punched 1,218 cards, and the stove had received 818 of them. She distributed the four hundred survivors among the three terraces and asked Cyperus to try them on a thousand cards from the archive of the port, none of which was in service on the island. Of these, 979 were recognised. The sixty of the register, as was inevitable, all went through in silence.

```banco nome=selezione titolo="Four hundred test cards" vista=strings
// Negative selection: the detectors are chosen against self, knowing nothing of what they will have to discover.

// The number of strings in the register.
param "cards in the register" s = 60 in 10..160;
// The number of detectors that are wanted.
param "detectors" n = 400 in 25..800;
// How many equal bits in a row it takes to recognise a string.
param "bits in a row required" r = 8 in 7..12;
// Self: s strings of 16 bits.
let S = strings(s, 16);
// The detectors: random candidates that recognise no string of S.
let D = mature(n, S, r);
// A thousand random strings, without those that belong to the register.
let X = without(strings(1000, 16), S);
// The share of foreign cards that at least one detector recognises.
show "foreign cards recognised" seen(D, X, r);
// The same share for the register: it is zero by construction.
show "cards of the register reported" seen(D, S, r);
// How many candidates had to be generated.
show "candidates generated" tries(D);
```

Opening the “Curve” view and choosing the threshold $r$, one sees that coverage reaches its maximum around eight and declines on both sides. With ten positions in a row each detector watches over too small a number of cards, and four hundred are no longer enough. With seven it watches over more of them, and yet coverage falls, although the detectors are just as many. The reason for this second fall will be made clear in the next section.

```calcolo titolo="Counting the candidates"
A candidate passes before the sixty cards of the register as before sixty guards in a row. Each of them stops two candidates in a hundred. It seems little, and after ten guards 82 in a hundred have still passed. After thirty-five half of them are left, and 31 arrive at the end of the row.

The two per cent is found by counting the ways in which two strings of sixteen bits can have eight equal positions in a row. The common stretch begins in the first position with probability $1/256$. If it begins in one of the eight positions that follow, in the one that precedes it the strings must be different, and the probability is half, $1/512$. The sum is $1/256 + 8/512 = 5/256$. In general, for $\ell$ bits and $r$ positions in a row, it is the estimate of Percus, Percus and Perelson, taken up by Forrest and her colleagues,

$$P_M \approx 2^{-r} \left( \frac{\ell - r}{2} + 1 \right)$$

which for $\ell = 16$ and $r = 8$ is exact and equals $5/256 \approx 0.0195$. A candidate survives when it recognises none of the $N_S$ strings of self, that is, with a probability close to $(1 - P_M)^{N_S}$. With sixty strings this is about 0.306, and to obtain $N_R$ detectors one must generate on average

$$N_{R_0} = \frac{N_R}{(1 - P_M)^{N_S}}$$

candidates. For four hundred detectors the result is 1,306. Thirty repetitions of the bench give a mean of 1,299, with values between 1,186 and 1,417. In the 1994 article the same formula, applied to a self of 128 strings of 32 bits, predicted about 35,000 candidates for 46 detectors, and the authors counted 33,561.
```

Three properties of the method, stated in the article, had attracted Silene’s attention. The number of detectors can be tuned to the reliability that is wanted, because the probability of letting an alteration through decreases exponentially with their number, and for a given reliability does not depend on the amount of data to be protected. The detectors can be distributed, because each works without knowing the others. Finally, they do not know what they are looking for: no part of the procedure requires anyone to have ever seen a virus.

The cost is concentrated in the preparation. The quantity of candidates grows exponentially with the size of self, as the figure shows, and the authors name this as the main limitation of the method.

```figura nome=costo
Candidates to be generated in order to obtain 46 detectors of 32 bits with $r = 8$, as self grows. The vertical scale is logarithmic.
```

## The holes {#lacune}

In Cyperus’s test 21 cards in a thousand had escaped. If the detectors were independent of one another and of the register, four hundred with a probability of recognition of 0.0195 would have let through fewer than one foreign card in two thousand. The difference called for an explanation, and Silene looked for it by examining the twenty-one.

Some of them proved to be very similar to those of the register, although they did not belong to it. To recognise one, a detector was needed that shared with it eight positions in a row, and the detectors able to do so often shared them with a card in service as well. The stove had burnt almost all of them. In certain cases it had burnt all of them, and for that card punching another ten thousand would not have been enough.

Patrik D’haeseleer, Forrest and Paul Helman studied the phenomenon in 1996 and called holes the foreign strings that no admissible detector can recognise. They arise from self itself. If two strings of the register coincide in $r - 1$ positions in a row, one can pass from one to the other at that point and obtain a new string, whose windows of $r$ bits all belong to the register.

```figura nome=lacuna
The formation of a hole. The third string takes the beginning of A and the end of B, and each of its windows is already present in the register.
```

```banco nome=lacune titolo="The unrecognisable cards"
// The holes of a register, counted by examining all the 65,536 strings of 16 bits.

// The number of strings in the register.
param "cards in the register" s = 60 in 10..160;
// How many equal bits in a row it takes to recognise a string.
param "bits in a row required" r = 8 in 6..12;
// Self.
let S = strings(s, 16);
// The foreign strings that no admissible detector recognises.
let H = holes(S, r);
// Their number.
show "holes" size(H);
// The share of foreign cards that nobody will ever be able to report.
show "share of the foreign cards" size(H) / (2^16 - s);
```

With the threshold at eight positions the holes of the island’s register are 258, four in every thousand foreign cards. At six positions they become 22,729, more than a third of the total. The fall observed earlier is thus understood: a low threshold makes every card of the register exclude a great number of detectors, and with them goes the possibility of watching over the neighbouring cards.

```avanzato titolo="The third string as a hole"
An inspector examines letters by reading a short stretch at a time, and compares every stretch with those of the authentic letters. Anyone who composed a false letter by cutting and pasting authentic ones, so that every stretch as long as the inspector’s gaze came from one of them, would not be discovered. With a gaze of two digits, and with 0011 and 1010 as authentic letters, the false 0010 has the stretches 00, 01 and 10. The first is taken from the one, the last from the other, the middle one belongs to both.

The gaze is the threshold $r$. Call window $i$ of a string the block of $r$ bits that begins in position $i$. A detector $d$ recognises $x$ when there is a position $i$ in which the windows of $d$ and of $x$ coincide. Suppose that for every $i$ window $i$ of $x$ is also window $i$ of some string of the register. Then a detector that recognises $x$ recognises, in the same position, that string of the register, and has been eliminated. The string $x$ is therefore a hole.

The condition is sufficient, and in general it is not necessary. A window of $x$ may be absent from the register and still be unusable, because every detector that contains it is forced to recognise a string of self in the positions nearby. It would be a stretch that no authentic letter contains, and that no inspector admitted to the service can have learnt.

The program of the bench takes this into account. For each position it builds the set of admissible windows, removes those that cannot be extended to both ends of the string and repeats the check in the two directions, following the method of templates of D’haeseleer, Forrest and Helman.
```

D’haeseleer and his colleagues show that changing the matching rule does not eliminate the holes and moves them elsewhere. They infer that it is best to assign different rules to different machines, so that the holes of one are watched over by the other. The suggestion finds an echo in biology, where the molecules that present the fragments to the lymphocytes vary from one individual to another: a population is thus protected from threats that a single organism would be unable to recognise. On Themis it was decided that the second terrace would use a threshold of nine positions. The number of holes common to the two terraces was not communicated to the inhabitants.

## A self that changes {#aggiornamento}

The bell of the office, in the following month, rang forty-five times in a single afternoon. Alnus had corrected the timetables of the pumps for the new season, moving one hole in each of the sixty cards. From his point of view the cards were the same. The detectors judged three out of four of them foreign, and they were right.

```banco nome=aggiornamento titolo="One hole moved" vista=strings
// The detectors were chosen against yesterday’s register, and they meet today’s.

// In how many positions each card has changed.
param "holes moved per card" k = 1 in 0..8;
// The register at the beginning of the season.
let S = strings(60, 16);
// The detectors chosen against it.
let D = mature(400, S, 8);
// The register after Alnus’s correction.
let N = flip(S, k);
// The share of legitimate cards that now raise an alarm.
show "false alarms" seen(D, N, 8);
```

Kephart, who was working at the IBM laboratories on an immune system for computers, points to this circumstance as the most important difference between the two cases. The molecules of an organism remain almost the same throughout life, and whoever learnt them when young can make use of them when old. The programs of a computer are instead replaced all the time, by the owner or by the manufacturer, and a change does not say of itself whether it is legitimate. For this reason the system that he designed uses the comparison with the previous state only as a first clue, followed by other checks before concluding that a virus is at work.

A related objection was raised against the biological theory. During pregnancy, with age or after a meal, an organism hosts molecules that it did not have in the first days of life, and as a rule it tolerates them. Polly Matzinger concluded from this, in the 1990s, that the immune system reacts to danger rather than to foreignness: the recognition of an unknown shape would be the first of two conditions, and the second a signal sent out by damaged tissues. The danger theory is still debated among immunologists. As a design criterion it can be stated in one line.

```figura nome=pericolo
The two signals. A detector that reacts in the absence of damage is withdrawn, and the bell stays silent.
```

Silene adopted it. Every detector that had reacted to a new card would remain under observation for a week; if in the meantime Alnus had complained of no faults, it would be withdrawn, and replaced by another chosen against the updated register. In the presence of a fault, the card reported would be the first to be removed from the machine. The office ceased to ask whether a card had been on the island from the beginning, and began to ask whether the island had been worse off since the card was in use. The new question has a cost. A harm, to serve as a signal, must already have begun.

## The self of a process {#processi}

A running program addresses the operating system with a succession of requests, the system calls. In 1996 Forrest, Steven Hofmeyr, Anil Somayaji and Thomas Longstaff observed that in ordinary operation the short successions repeat themselves with great regularity. When the data to be protected change too often one can therefore look elsewhere for something stable, and define the self of a program through what it does, leaving aside the bytes of which it is made.

```figura nome=finestra
The system calls of the 1996 article. Self is the set of pairs observed at a distance of one, two or three steps.
```

For the mail program sendmail the authors recorded 112 messages, for a total of more than a million and a half calls, and with a window of six steps normal use could be described by about fifteen hundred entries. The known intrusions and an error in the forwarding of messages produced a share of unknown pairs lying, according to the case, between 0.3 and 5.3%. Programs of another kind, compared with the normal use of sendmail, departed from it much further, 8.9% for the command that lists files and 31.5% for the one that transfers them. Self defined in this way therefore distinguishes one program from another. The documents may change every day without affecting it, provided that the way of handling them stays the same.

There remain the limits stated in the article. An intrusion that makes use only of habitual successions goes unnoticed, and the parameters of the calls are ignored. Every definition of self decides what will be observed, and at the same time what will remain invisible.

## The limits of the comparison {#paragone}

Organism and computer can now be set side by side entry by entry, keeping apart what has been transferred from one to the other from what has stayed on one side only.

| Function | Organism | Computer |
| --- | --- | --- |
| Response to common threats | Innate immunity, the same in all individuals | Signatures and generic checks |
| Variety of the recognisers | Random recombination of genes | Generator of random strings |
| Tolerance | Elimination in the thymus | Negative selection against self |
| Stability of self | Almost constant during life | Changed by every update |
| Cost of a false alarm | Inflammation, autoimmune disease | Lost work, blocked programs |
| Remedy | Destruction of the infected cell | Repair of the file, when possible |

The last row points to a difference that Kephart stresses. An organism has billions of interchangeable cells, and can afford to sacrifice some of them together with the virus that occupies them. The owner of a document wants it instead to be given back to him. Kephart also points out the opposite case, of an expedient available only in computers: one can leave decoy programs lying about, which nobody has any reason to modify, and regard any alteration of them as suspect.

The comparison is fruitful where the two defences face the same logical difficulty, which consists in recognising an unlimited set of objects while knowing only its complement. It becomes misleading when guarantees are drawn from it. Vertebrates survive, and this does not ensure the survival of a computer system built in their likeness, if only because the vertebrates of today descend from those for whom things went well.

The very name of this defence is recent. Physicians had been speaking of immunity for centuries, and only at the end of the 1960s did they begin to speak of an immune *system*, when it was clear that organs, cells and molecules were working at a single task. Other defences lie outside bodies. Leafcutter ants cultivate a fungus on which they feed, and a second fungus, which infests the crops, can destroy them; but the ants carry on their bodies colonies of bacteria, which produce substances able to stop the second without harming the first. The distinction between what is to be protected and what is to be eliminated is entrusted to a third living thing, which carries it out with its own chemistry.

## From the island to the Earth {#terra}

Behind the breastbone there is an organ that bears the same name as the office. In the thymus the lymphocytes are tried against self, and perhaps the ancient physicians christened it so because its shape reminded them of the plant. The coincidence is a fortunate one.

```figura nome=isola_5
The fifth loop of the island, the Thymus, and what answers to it on the Earth.
```

Applied to the planet the question of the chapter becomes difficult. A Gaia that defended itself would have to distinguish what belongs to it, and it is hard to see who would keep the register. Every species appeared one day as a novelty, foreign to all the others. Oxygen was a waste and a poison, and today we live on it. Not even for an organism is the boundary written once and for all: our cells contain the descendants of bacteria that were once foreign, and chapter 10, devoted to Lynn Margulis, will tell how they came in. Self is the result of a history, in the body and perhaps also on the Earth. In the body, however, there is a place in which it is taught.

## The balance of the office {#bilancio}

At the end of the season Silene handed in a report of one page. The office had four hundred test cards, distributed over three terraces and chosen without knowing what they would meet. They recognised about 98 foreign cards in a hundred. For a small number of cards, which could be calculated in advance, recognition was impossible. The bell now rang seldom, and after every update of the registers a part of the work had to be done again. Nobody gave orders to the test cards, and the surveillance of the island did not reside in any particular place.

The steward Ilex read the report twice. He asked what would happen if one of the two cards in a hundred had reached the punch. Silene answered that it depended on how many other cards had been made from it before anyone noticed, and that this was a different calculation. The next chapter starts from that question, and considers the whole island in place of the single card.

## Exercises {#esercizi}

### Exercise: The register of two hundred cards {#duecento}

On a larger island the register contains 200 cards of sixteen bits. Work out how many cards must be punched, on average, to obtain 400 detectors with $r = 8$, and what share of them ends up in the stove.

```suggerimento
The probability $P_M$ does not depend on the register and is still $5/256$.
```

```suggerimento
A candidate survives with probability $(1 - 5/256)^{200}$.
```

```risposta
Every thirty-five cards of the register the candidates still in play are halved, and two hundred cards halve them almost six times. The probability of survival is $(251/256)^{200} \approx 0.0193$. It takes $400 / 0.0193 \approx 20,700$ cards, and 98% of them are burnt.

The register is a little more than three times that of the chapter, and the cards to be punched are sixteen times as many. Moving the slider of the register to 160 shows the number of candidates growing rapidly.

Twenty repetitions with 200 cards give 21,800 on average. The gap has a cause that the formula ignores. It treats every encounter as a new draw, while the register is a single one for all the candidates, and some draws produce registers that are particularly cumbersome.
```

### Exercise: A hole by hand {#a_mano}

The register contains the two strings 011010 and 101001, and the threshold is three positions in a row. Find two holes.

```suggerimento
Look for a stretch of two positions in which the two strings agree.
```

```risposta
Write the two strings one below the other. They agree in the third and fourth positions, where both have 10, and whoever copies one of them can pass to the other at that point without any window noticing. Taking the first four digits from the first and the last two from the second gives 011001. Exchanging the roles gives 101010.

It remains to check. The windows of 011001 are 011 and 110, present in the first string, and 100 and 001, present in the second. The same check succeeds for 101010.

The common stretch must be at least two digits long, one less than the threshold. With a single digit in common, at the point of passage there would be formed a window that belongs to neither of the two.
```

### Exercise: The impatient detectors {#impazienti}

The program puts four hundred random strings into service without any selection. Change it so that no card of the register is reported, keeping the same number of detectors.

```inizio
// Four hundred detectors taken just as they come.

// The register.
let S = strings(60, 16);
// This line has to be corrected.
let D = strings(400, 16);
// The share of the register that is reported by mistake.
show "false alarms" seen(D, S, 8);
// The share of foreign cards that are recognised.
show "foreign cards recognised" seen(D, without(strings(1000, 16), S), 8);
```

```soluzione
// Four hundred detectors chosen against the register.

// The register.
let S = strings(60, 16);
// The candidates that recognise a string of S are eliminated.
let D = mature(400, S, 8);
// No card of the register is reported.
show "false alarms" seen(D, S, 8);
// Coverage falls slightly.
show "foreign cards recognised" seen(D, without(strings(1000, 16), S), 8);
```

```suggerimento
The function `mature` receives the number of detectors, self and the threshold.
```

```sbagliata
let S = strings(60, 16);
let D = mature(40, S, 8);
show "false alarms" seen(D, S, 8);
show "foreign cards recognised" seen(D, without(strings(1000, 16), S), 8);
```

### Exercise: Before the new season {#stagione}

Alnus announces the corrected cards `N` in advance. Change the preparation of the detectors so that they react neither to the old cards nor to the new ones, and observe how much it costs.

```inizio
// The register changes, and the detectors know only the old one.

// Today’s register.
let S = strings(60, 16);
// The one that will come into force tomorrow.
let N = flip(S, 1);
// This line has to be corrected.
let D = mature(400, S, 8);
// The alarms raised by each of the two registers.
show "alarms on today’s register" seen(D, S, 8);
show "alarms on tomorrow’s register" seen(D, N, 8);
// How many candidates were needed.
show "candidates generated" tries(D);
```

```soluzione
// The detectors are chosen against the two registers together.

// Today’s register.
let S = strings(60, 16);
// The one that will come into force tomorrow.
let N = flip(S, 1);
// Self is the union of the two.
let D = mature(400, join(S, N), 8);
// Both registers go through in silence.
show "alarms on today’s register" seen(D, S, 8);
show "alarms on tomorrow’s register" seen(D, N, 8);
// The price is a larger number of candidates.
show "candidates generated" tries(D);
```

```suggerimento
The function `join` unites two sets of strings.
```

```sbagliata
let S = strings(60, 16);
let N = flip(S, 1);
let D = mature(400, N, 8);
show "alarms on today’s register" seen(D, S, 8);
show "alarms on tomorrow’s register" seen(D, N, 8);
show "candidates generated" tries(D);
```

## Further reading {#letture}

- F. Cohen, *Computer Viruses: Theory and Experiments*, 1984, later in “Computers & Security” 6 (1987), pp. 22-35. The experiments of 1983, the definition of a virus and the undecidability argument.
- L. Pauling, *A Theory of the Structure and Process of Formation of Antibodies*, “Journal of the American Chemical Society” 62 (1940), pp. 2643-2657.
- N. K. Jerne, *The Natural-Selection Theory of Antibody Formation*, “PNAS” 41 (1955), pp. 849-857.
- F. M. Burnet, *A Modification of Jerne’s Theory of Antibody Production Using the Concept of Clonal Selection*, “Australian Journal of Science” 20 (1957), pp. 67-69.
- R. E. Billingham, L. Brent, P. B. Medawar, *Actively Acquired Tolerance of Foreign Cells*, “Nature” 172 (1953), pp. 603-606.
- G. M. Edelman, *Neural Darwinism. The Theory of Neuronal Group Selection*, Basic Books, 1987. Chapter 1 deals with the three conditions, chapter 3 with degeneracy and Darwin I. The preface by Giulio Tononi to the Italian edition (Einaudi, 1995) deals with Pauling and Burnet.
- A. S. Perelson, G. F. Oster, *Theoretical Studies of Clonal Selection*, “Journal of Theoretical Biology” 81 (1979), pp. 645-670. The shape space. It is also discussed in S. Kauffman, *The Origins of Order*, Oxford University Press, 1993, ch. 4.
- S. Forrest, A. S. Perelson, L. Allen, R. Cherukuri, *Self-Nonself Discrimination in a Computer*, Proceedings of the 1994 IEEE Symposium on Research in Security and Privacy, pp. 202-212.
- P. D’haeseleer, S. Forrest, P. Helman, *An Immunological Approach to Change Detection: Algorithms, Analysis and Implications*, Proceedings of the 1996 IEEE Symposium on Security and Privacy, pp. 110-119.
- S. Forrest, S. A. Hofmeyr, A. Somayaji, T. A. Longstaff, *A Sense of Self for Unix Processes*, ibid., pp. 120-128.
- J. O. Kephart, *A Biologically Inspired Immune System for Computers*, in *Artificial Life IV*, MIT Press, 1994, pp. 130-139.
- P. Matzinger, *Tolerance, Danger, and the Extended Family*, “Annual Review of Immunology” 12 (1994), pp. 991-1045.
- D. Floreano, C. Mattiussi, *Bio-Inspired Artificial Intelligence*, MIT Press, 2008, ch. 5. The kinds of immunity, holes (§ 5.5), negative selection (§ 5.6) and the systems ARTIS and LISYS (§ 5.8).
- C. R. Currie, J. A. Scott, R. C. Summerbell, D. Malloch, *Fungus-Growing Ants Use Antibiotic-Producing Bacteria to Control Garden Parasites*, “Nature” 398 (1999), pp. 701-704.
- J. Morris and others, *Biology: How Life Works*, second edition, Freeman, New York 2016, chapter 43. The name of the immune system is on p. 922.
