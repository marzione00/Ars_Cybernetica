---
sottotitolo: Chronicles of Themis · The delivery register
apertura: The steward Ilex had asked how many cards can be made from a single card that escapes, before anybody notices. The clerk Cyperus found two in one week. From the first no copy had been made, from the second two hundred and eighty-four.
copertina: terrazze
---

## Six thousand machines {#verme}

On the evening of 2 November 1988 a program began to copy itself from one computer to another over the Internet. It exploited some flaws in the systems derived from Berkeley Unix, and once inside a machine it looked there for the addresses of others to reach. Before settling in, it checked whether a copy of itself was already present. One time in seven, however, it skipped the check. The copies then piled up in the same machine, which slowed down until it could do no other work.

In the following days the newspapers reported that six thousand computers had been hit. Mark Eichin and Jon Rochlis, of the Massachusetts Institute of Technology, who had taken part in the analysis of the program, reconstructed a few months later where the figure had come from. Two colleagues, interviewed for television, had recalled that the network had about sixty thousand nodes, and had put at ten per cent the share of infected machines among the two thousand of their own institute. The estimate, Eichin and Rochlis write, was a pure guess, which at the time seemed reasonable.

```figura nome=stima
How a datum is made. The share that was guessed for one institute was applied to the whole network.
```

Counting the machines that have been struck is difficult even when the episode is over. To predict their number while the program is spreading, one has to know in what way it grows, and how quickly the machines are cleaned. In those same years the question was being asked about the viruses carried by floppy disks, which were far slower, and for which an unlimited spread was often announced.

At the IBM laboratories in Yorktown Heights, Jeffrey Kephart and Steve White set out to check. Their first article, of 1991, adapts the mathematical theory of epidemics to computers. The second, of 1993, compares it with the reports collected in a large and stable population of personal computers. An account of 1995, written with David Chess, sums up the outcome after six years of observation of a few hundred thousand machines. Fewer than a tenth of the known viruses had ever appeared in a real incident, and in the last year ten alone had caused more than two thirds of the incidents. A well-prepared organisation recorded roughly one incident every three months for every thousand machines.

Almost all viruses, then, died out without anybody fighting them in particular, and a few spread. The difference did not depend on the damage that they were able to do. The chapter reconstructs the reasoning that explains it and, in its second part, the remedy that Kephart and White drew from it.

## Ilex’s question {#domanda}

Four hundred machines on Themis obeyed a card. Each of them exchanged cards with a few others, four on average, according to habits that nobody had established. A pump lent its card to the one beside it, an oven received it from the storeroom, the lower terrace sent a copy to the upper one. The inhabitants called that network the mycelium, because it had spread by itself, as a fungus does in the soil of a wood, and nobody possessed a plan of it. When a harmful card turned up among the others, the punch made copies of it as of any other, and the apprentices delivered them.

To answer Ilex the doctor Silene needed two numbers. The first was the time that passes before a machine that has been struck is found out. From the reports of the previous months it came to four days on average, with large differences from case to case. The second was the frequency of the deliveries. Along each link a copy passed about once every four days.

The two times were equal, and Cyperus deduced that a card had one chance in two of passing along a given link before it was removed. With four links, two cards would be made from it on average. Each of the two, being in the same condition as the first, would have produced two more.

```figura nome=discendenza
The descendants of a card. The strokes that reach no machine are links along which the copy did not pass in time.
```

```calcolo titolo="One chance in two"
The time that precedes the discovery and the one that precedes the passage of a copy are taken to have no memory. The first follows an exponential law with rate $\delta$, the second with rate $b$. The copy passes if the second is shorter than the first, that is, with probability

$$T = \int_0^\infty b \, e^{-b t} \, e^{-\delta t} \, dt = \frac{b}{b + \delta}$$

With $b = \delta = 0.25$ per day the result is $T = 1/2$. When each machine has on average $k$ links placed at random, the mean number of machines struck by each one is

$$R = k \, T$$

and it equals 2 when $k = 4$. The value refers to the early stages, when the machines at the other end of the links are almost all still untouched.
```

The mean number of machines struck by each machine that has been struck, as long as the others are untouched, is written $R$. With $R = 2$ the third generation has eight cards, and the tenth would have 1,024. The island has four hundred machines, and the calculation therefore ceases to hold before getting there. Silene drew one certain conclusion from it. If every card produced more than one other, the line of descent could grow. If it produced fewer than one, each generation would on average be smaller than the previous one, down to the last.

## Two rates {#ritmi}

Kephart and White started from an even simpler model, in which a machine that has been cleaned can be struck again. An infected disk forgotten in a drawer, or a colleague who has not been warned, is enough to bring the virus back to where it had been removed. At every moment the number of machines struck grows because of the contacts and falls because of the discoveries. The first rate depends on how many machines are struck and on how many are left to strike, the second only on how many are struck.

```figura nome=bilancio
The two rates as the share of machines struck increases. Where the lines meet, as many machines are struck in a day as are cleaned.
```

When a machine that has been struck strikes on average fewer than one other, the line of contagion stays entirely below that of discovery. The virus disappears, whatever the number of machines from which it started. When it strikes more than one, the two lines meet at a point other than zero, and the corresponding share is maintained over time. The value one separates the two behaviours and is called the epidemic threshold. In the account of 1995 two simulations illustrate it. In the first the rate of contagion is five times that of discovery, and the spread rises to a stable level. In the second it is ten per cent lower, and only small outbreaks that die out are observed.

```banco nome=bilancio titolo="The point where the two rates are equal" vista=phase
// A contagion that leaves no protection: a machine that has been cleaned can be struck again.

// How many machines each one strikes, when the others are untouched.
param "machines struck by each one" R = 2 in 0..6;
// The mean time that precedes the discovery.
param "days before the discovery" T = 4 in 1..20;
// The share of machines struck, two per cent at the beginning.
state x = 0.02;
// The contacts with untouched machines increase it, the discoveries reduce it.
x' = (R * x * (1 - x) - x) / T;
// Two months.
run 60;
// The share reached at the end.
show "share of machines struck" x;
```

The “Phases” view draws the difference between the two rates. With $R = 2$ it is zero at two points. The point at zero is unstable, because one machine that has been struck is enough to move away from it, and the one at fifty per cent is stable. As the slider is moved towards one, the second point slides towards the first and reaches it at the threshold. Below it only the point at zero remains, which has become stable. The slider of the days changes how quickly the point is reached, and leaves the point where it is.

```calcolo titolo="The equilibrium share"
Let $x$ be the share of machines struck, $\beta$ the number of contacts per day that can pass on the card, $\delta$ the rate of discovery. The model is

$$x' = \beta \, x (1 - x) - \delta \, x = \delta \, x \, (R - 1 - R \, x), \qquad R = \frac{\beta}{\delta}$$

The rate is zero for $x = 0$ and for $x = 1 - 1/R$. The second value is positive only if $R > 1$. With $R = 2$ it is $1/2$, with $R = 5$ it is $4/5$.

In this model every contact takes place with a machine chosen at random among all of them, and $\beta$ never decreases. In a network with four fixed links the same pair can exchange the same copy several times, and the repeated passages strike no new machine. For this reason the previous calculation counted the probability of a first passage.
```

One consequence of the threshold was stressed by Kephart and White from the article of 1991 onwards. An imperfect defence can be enough. To make a virus disappear it is unnecessary to discover it every time or to prevent every contact, and it is sufficient that the two things, taken together, bring $R$ below one. Most of the viruses that were observed were already in that condition. They did not spread because they were discovered too early, or copied too seldom.

## A contagion that runs out {#esaurimento}

On Themis things were different in one respect. When a machine was cleaned, the mechanic Alnus wrote on its box which card he had found there, and the apprentices no longer delivered it. A machine that had been found out was therefore out of the game, and the number of those left to strike could only decrease.

The case had been studied in 1927 by William Kermack, a chemist who had gone blind a few years earlier, and by Anderson McKendrick, an army doctor who had worked in India. The two had asked what brings an epidemic to an end. It was considered natural that it should stop for want of people to infect, or because the agent had lost its strength. Kermack and McKendrick proved that it can stop much earlier, when many vulnerable individuals remain and nothing has changed in the agent.

```figura nome=esaurimento
A contagion with $R = 2$ among machines that stay protected once they have been cleaned. The vertical line marks the day on which the machines struck begin to decrease.
```

```banco nome=passaggio titolo="The passage of a contagion" vista=time
// The contagion of Kermack and McKendrick: a machine that has been cleaned can no longer be struck.

// How many machines each one strikes, when the others are untouched.
param "machines struck by each one" R = 2 in 0..6;
// The share of vulnerable machines: at the beginning all but one.
state x = 399 / 400;
// The share of machines struck: at the beginning one in four hundred.
state y = 1 / 400;
// The vulnerable ones decrease at each contact with a machine that has been struck.
x' = -R * x * y / 4;
// Those struck increase for the same reason, and are found out after four days on average.
y' = R * x * y / 4 - y / 4;
// A hundred days.
run 100;
// The share that has never been struck.
show "never struck" x;
// The share of vulnerable machines below which the contagion withdraws.
show "threshold" 1 / R;
```

With $R = 2$, 20% of the machines are never reached. Each machine that has been struck comes into contact with the same number of others from the first day to the last, but a growing part of these has already been cleaned and rejects the card. The number of new machines struck by each one is therefore $R$ multiplied by the share that is still vulnerable. When the share falls to $1/R$ the product is one, the machines struck stop increasing and from then on they decrease. The contagion uses up what it feeds on, and the “Loop” view shows this as a negative feedback between the two quantities.

```calcolo titolo="How many machines are reached"
Dividing the second equation by the first eliminates time,

$$\frac{dy}{dx} = -1 + \frac{1}{R \, x}$$

and integrating from the beginning, when $x \approx 1$ and $y \approx 0$, gives $x + y - \frac{1}{R} \ln x = 1$. At the end $y$ is zero again. Writing $z = 1 - x$ for the share struck in all, the equation that remains is

$$z = 1 - e^{-R z}$$

For $R \leq 1$ the only solution is zero. For $R = 2$ there is a second one, $z \approx 0.797$, which can be found in a few attempts. Starting from 0.8 one computes $1 - e^{-1.6} = 0.798$, and by repeating the step the value settles at the third digit.

The largest share struck at the same moment occurs for $x = 1/R$ and is $1 - \frac{1}{R} - \frac{\ln R}{R}$, that is, 15% with $R = 2$.
```

The article of 1927 states the result in terms of density, since in a denser population each sick person meets more people. There is a critical density, which depends on how easily the disease is passed on and on how quickly the sick recover or die. Below it an isolated case produces no epidemic. If the density is slightly above it, the epidemic brings it below the critical value, and by as much. The proposition is approximate and holds for small excesses.

```figura nome=grandezza
The share of machines struck in all as $R$ varies. The circles are means of simulations on random networks of four hundred machines.
```

The figure shows why the neighbourhood of the threshold is the place where it pays to act. Bringing $R$ from four to three spares four machines in a hundred. Bringing it from 1.5 to one spares fifty-eight. The same effort yields little against a fast contagion and a great deal against one that barely sustains itself.

```avanzato titolo="How many machines to protect in advance"
If a share $q$ of the machines is protected before the card arrives, chosen at random, each machine that has been struck finds only $1 - q$ of them vulnerable, and the contagion does not take hold when $R (1 - q) \leq 1$, that is, for

$$q \geq 1 - \frac{1}{R}$$

With $R = 2$ half of them is enough. The others are defended although nobody has touched them, because the card finds no way of getting there. The condition assumes contacts that are spread evenly. The next sections show two cases in which it is wrong, the first in favour of the defender, the second against.
```

## The second card {#caso}

The two cards that Cyperus had found were identical. They came from the same island, had arrived a few days apart and had met the same machines on Themis. The first had been removed from an oven before any copy was delivered. The second had generated 284, and it had taken thirty-eight days to trace them all. Ilex inferred that the surveillance had got worse in the meantime.

A calculation that deals only with averages could not prove him wrong. The value of $R$ says how many machines each one strikes on average, and an average of two is compatible with many machines that strike none. When the cards in circulation are hundreds the deviations compensate one another. When there is only one, chance decides, and the line of descent can break off at the first generation.

```banco nome=vicini titolo="Four hundred machines and one card" vista=map
// The course of a card in a network of machines, with times that depend on chance.

// The share of the links moved at random: one for a network without neighbourhoods, zero for machines that exchange with those beside them.
param "links moved at random" p = 1 in 0..1;
// The rate at which a copy passes along a link.
param "copies per day along a link" b = 0.25 in 0..1;
// The rate of discovery: 0.25 means four days on average.
param "discoveries per day" d = 0.25 in 0.05..1;
// Four hundred machines in rows, with the links moved to the extent indicated.
let G = rewire(grid(400), p);
// The card starts from a machine chosen at random.
let E = outbreak(G, 1, b, d);
// The share of machines struck in all.
show "machines struck" struck(E);
// The day on which the last one is cleaned.
show "days" lasts(E);
```

The first sample is that of the second card, which strikes 285 machines, 71% of the total. Pressing “Another sample” gives the first one, which stays in the machine where it entered. In eleven samples out of thirty the card does not go beyond the second machine. In the other nineteen it strikes between 285 and 323. No case falls between the two outcomes. If Ilex had seen only the first, he would have judged the card harmless, and with equally good reasons.

The mean of the thirty samples is 48%, a share that none of them shows. The formula of Kermack and McKendrick predicted 80%, and it agrees with the mean of the cases in which the contagion took hold. It describes what happens when the machines struck are already many, and is silent on the probability of getting that far.

```avanzato titolo="The probability that the line of descent breaks off"
Let $q$ be the probability that the descendants of a machine that has been struck die out. A machine found out after the time $t$ has passed the card along each link with probability $u = 1 - e^{-b t}$, which is the same for all its links. If the number of these follows a Poisson law with mean $k$, the machines struck are $k u$ on average, and the line dies out with probability $e^{-k u (1 - q)}$. When $b = \delta$ the variable $u$ is uniformly distributed between zero and one, and

$$q = \int_0^1 e^{-k u (1 - q)} \, du = \frac{1 - e^{-k (1 - q)}}{k (1 - q)}$$

With $k = 4$ the solution smaller than one is $q \approx 0.36$. Eleven cases out of thirty are 37%.

If each machine struck a number of others with a Poisson law of mean two, the probability would be 0.20. The difference depends on the time of discovery, which the four links of a machine have in common. Some machines are found out at once and strike none, others stay hidden for a long time and strike all those around them. For the same mean, a greater inequality makes extinctions more frequent and leaves the size of the successful contagions unchanged.
```

The answer that Silene delivered to Ilex therefore contained two numbers. About one time in three, few cards or none would come from the one that had escaped. In the other cases more than three hundred would come from it on average, and the fact that things had gone well the previous time did not change the forecast.

## The neighbourhood {#vicinanza}

The slider of the links moved at random corrects an assumption that had remained hidden until now. It has been supposed that every machine exchanges cards with others chosen at random all over the island. On Themis a pump exchanged them rather with the one beside it. With the slider at zero the four hundred machines stand in rows, and each stays linked only to those next to it. The number of links and the two rates do not change.

```figura nome=vicinanza
The same card in two networks with as many links. For each network the first sample in which more than forty machines are struck is shown.
```

Among neighbouring machines the contagion advances like a stain. A machine inside it is surrounded by others that have already been struck, and the copies that it could deliver would go where the card has already passed. Only the edge produces new ones. On average, over six hundred samples, 65 machines are struck, against 192 in the random network, and the contagions that take hold last longer.

Kephart and White used this effect to explain a measurement that contradicted the most alarmed forecasts. The viruses in their archives spread with a slowness that no exponential growth can reproduce. They took months or years to become common. Floppy disks were exchanged within small circles of colleagues, and when sharing is local the increase can be reduced to an almost linear growth.

The protection offered by the neighbourhood is easily lost. If five links in a hundred are moved at random the mean rises from 65 to 138 machines, and thus covers more than half of the distance that separated it from the entirely random network. A few exchanges over a long distance carry the card into untouched regions, where it begins to advance again from a new edge. On the island the equivalent was the mail cableway, which every morning moved some cards from one terrace to another. The worm of 1988 had had no need of a cableway, because for a computer network every node is near all the others.

## The machines with most links {#depositi}

One last uniformity remains to be given up. While counting the deliveries, Cyperus noticed that the four links were an average of very different values. Most of the machines had two or three. The storerooms had dozens, because each new machine, when it was installed, was linked by preference to those that already served many others.

Networks that have grown in this way were described in 1999 by Albert-László Barabási and Réka Albert. Shortly afterwards Romualdo Pastor-Satorras and Alessandro Vespignani examined the reports of 814 viruses collected between 1996 and 2000, and noticed that many survived for months although they were very rare. In a uniform network such persistence would require each of them to be, by coincidence, just above the threshold. In a network with a few nodes that have a great many links the coincidence becomes superfluous, because the threshold falls, and tends to zero as the network grows.

```calcolo titolo="Whom one meets along a link"
A machine with $k$ links is reached in $k$ different ways. Going along a link chosen at random, one therefore arrives more easily at a machine that has many, and the mean number of other links that are found there is

$$\kappa = \frac{\langle k (k - 1) \rangle}{\langle k \rangle}$$

where the brackets indicate the mean over all the machines. The card spreads if $T \kappa > 1$. In the random network of the previous bench $\kappa$ is about 3.9, close to the mean number of links, and the threshold for $T$ is around a quarter. In the network with the storerooms, which has the same mean, $\kappa$ exceeds eight and the threshold falls below one eighth.

The rule assumes that the links of a machine lead in independent directions. In the network of neighbours $\kappa$ is 2.8, and with $T = 1/2$ one would expect a wide spread. The neighbours of a machine, however, are often neighbours of one another, the roads join again, and the contagion remains smaller.
```

The nodes with most links favour the contagion twice. They are reached before the others and, once reached, they pass it on to many. The same asymmetry can be turned to the advantage of whoever defends the network, provided that one knows which they are.

```banco nome=depositi titolo="Forty sealed boxes" vista=map
// The same network protected in two ways: machines chosen at random, or those with most links.

// The share of machines that can be protected.
param "share of machines protected" q = 0.1 in 0..0.5;
// A network that has grown one machine at a time, with a few storerooms that have many links.
let G = hubs(400, 2);
// The protection left to chance.
let A = protect(G, q);
// The protection kept for the machines with more links.
let B = protecthubs(G, q);
// The same card in the first network.
let E = outbreak(A, 1, 0.25, 0.25);
// The same card in the second.
let F = outbreak(B, 1, 0.25, 0.25);
// The share of machines struck in each.
show "struck, protection at random" struck(E);
show "struck, protection of the most linked" struck(F);
// How many other links a machine that is reached has, on average.
show "other links, protection at random" onward(A);
show "other links, protection of the most linked" onward(B);
```

Alnus had forty sealed boxes, into which a card enters only in his presence. Handing them out at random reduces the damage very little. On average, over a few thousand samples, 38% of the machines are still struck, against 51% on an island without boxes. If they are assigned to the forty machines with most links the share falls to one per cent. In the second case a machine that is reached has on average 1.5 others from which to go on, against 7.7 in the first, and with a probability of passage of one half the product falls below one.

```figura nome=depositi
The same network with forty machines protected, chosen at random on the left and among those with most links on the right. The size of a point grows with the number of its links.
```

The safety obtained in this way depends on a list. If the links change, or if the count of the deliveries is incomplete, the boxes end up on the wrong machines and the result becomes similar to the first again. Silene had the storerooms sealed, and began to look for something that would work without knowing the network in advance.

## The kill signal {#allarme}

Among the consequences of 2 November 1988 Eichin and Rochlis recall one that concerns the defences. Some sites, fearing that they would be hit, had disconnected from the network, and had switched off the systems that forwarded the mail. The program made no use of those messages to spread. They were used by the people who were studying it, and who sent the corrections by mail. Some messages arrived twenty hours late. Isolation had stopped the news far better than the contagion.

In the article of 1991 Kephart and White had proposed to follow the opposite path. When a machine discovers that it is infected, it warns those with which it is linked, and each of them checks itself. If it finds the virus it removes it and warns its own neighbours in turn. The authors called the warning a *kill signal*. Two years later they used it to account for an observed fact, the surprisingly small share of infected machines in the companies where every discovery was followed by a check of the machines around it.

```figura nome=segnale
The kill signal among eleven machines. The warning travels along the same links as the card, and dies out where the card is absent.
```

The signal is itself a contagion. It passes from one machine to another along the same network, and reproduces only in the machines that carry the card. Where the card is missing it goes out by itself, without anybody having to call it off. Its race against the card is helped by the fact that the road has already been traced.

```banco nome=allarme titolo="The alarm in pursuit" vista=map
// Each machine that has been cleaned has those linked with it checked, and the alarm goes on from where it finds the card.

// The rate at which a check reaches the machine beside; zero means no alarm.
param "checks per day along a link" s = 2 in 0..8;
// The rate at which a copy passes along a link.
param "copies per day along a link" b = 0.25 in 0..1;
// Four hundred machines with four links on average, placed at random.
let G = web(400, 4);
// The card starts from one machine, and is found out after four days on average.
let E = alarm(G, 1, b, 0.25, s);
// The share of machines struck.
show "machines struck" struck(E);
// The day on which the last one is cleaned.
show "days" lasts(E);
```

With the slider of the checks at zero the first sample strikes 330 machines. With two checks a day it strikes six. The mean of the thirty samples goes from 59 to 3%, which is thirteen machines, and in the worst case 59 are reached. The comparison with a more attentive surveillance is instructive. If every machine were found out in two days instead of four, with no alarm, the mean share would stay at 12%. A single check a day brings it to 7.5%.

The two measures act in different ways. A quicker discovery shortens the life of every card, one by one. The alarm makes the first discovery count for all the cards related to the one that has been found. The larger the group, the more likely it is that one of its members will be discovered early, and the others with it.

```avanzato titolo="An immediate signal removes the threshold"
Consider a population without limits in which every machine that has been struck strikes others at the rate $\beta$ and is found out at the rate $\delta$, and suppose that the first discovery has all the descendants cleaned at once. When the machines struck are $n$, the next event is either a new contagion, at the rate $n \beta$, or the first discovery, at the rate $n \delta$. The factor $n$ cancels out, and the probability that it is a contagion is always $\beta / (\beta + \delta)$. The number $N$ of machines struck before the discovery therefore follows a geometric law,

$$P(N = n) = \frac{\delta}{\beta + \delta} \left( \frac{\beta}{\beta + \delta} \right)^{n - 1}, \qquad \langle N \rangle = 1 + \frac{\beta}{\delta} = 1 + R$$

The mean is finite for every $R$. Without a signal the mean number of machines struck is the sum $1 + R + R^2 + \dots = 1 / (1 - R)$ for $R < 1$, and it diverges at the threshold. A signal with a finite speed lies between the two cases. In the network of the bench, with a hundred checks a day, an incident strikes on average between four and five machines.
```

```figura nome=incidente
The mean number of machines struck for each card that escapes, in a population without limits. With an immediate signal the growth is linear, and the threshold disappears.
```

A slow signal can nevertheless arrive late. If the rate of the deliveries is doubled, two checks a day let the mean share rise to 21%, and eight are needed to bring it back to 4%. The defence has to be faster than what it pursues. In 1997 Kephart, White and their colleagues described in “Scientific American” a system designed for this purpose. A suspect program is sent to a central machine, which derives a cure from it and sends it to the computer that has been hit and to those around it. The analysis took less than five minutes. Already in the account of 1995 it was expected that the defences of the future would have to act more quickly than a person can.

Plants, which have no cells in circulation, make use of a similar warning. In 1961 A. Frank Ross infected some leaves of tobacco with a virus. A few days later the other leaves of the same plant, which had met nothing, resisted it better. Since then it has been found that a part of the warning contains the description of the enemy. The plant cuts the message of the virus into fragments of some twenty letters, and the fragments that travel to the healthy leaves cause any message that contains them to be destroyed there. Kephart’s signal said to check oneself. This one also says what to look for.

## A network, a tissue, a population {#paragone}

The theory of epidemics was worked out for organisms and transferred to computers. The kill signal has in part made the opposite journey, since organisms had been using it for a long time. In 1957 Alick Isaacs and Jean Lindenmann found that cells exposed to an inactivated virus release a substance able to prevent the multiplication of other viruses in cells that have had no contact with the first one. They called it interferon.

| Function | Computer network | Tissue | Population |
| --- | --- | --- | --- |
| What is struck | A machine | A cell | An individual |
| How the contagion ends | Repair, with or without later protection | Death of the cell | Recovery with immunity, or death |
| Signal to the neighbours | Warning and check of the linked machines | Interferon released by the cells that are struck | Warning of the people one has met |
| Shape of the links | Set by whoever installs, can be changed in an instant | Contact between neighbouring cells and circulation of the blood | Habits, journeys |
| Speed of the defence | Limited by the time of analysis | Hours for interferon, days for antibodies | Weeks or months |

The most important difference is in the fourth row. A tissue cannot redraw its own connections when a virus enters it. A network can, and whoever administers it has in the shape of the links a defence that biology does not possess. The same freedom works in the opposite direction every time that, for convenience, a link over a long distance is added.

The theorem of Kermack and McKendrick also contains an indication that concerns all the chapters. A population whose density exceeds the critical value is brought back below it by the epidemic that the population itself makes possible. If it then grows again, the process is repeated. The density thus oscillates around a value that nobody has set, and an observer unaware of the disease could attribute it to a regulator. The critical value depends on the rates of contagion and of recovery. Nothing ensures that it suits the population that is regulated, which in fact undergoes it. When the biosphere is dealt with, two statements will have to be carefully distinguished, the first of which, that a quantity is maintained, is often taken as proof of the second.

Some contagions do more than copy themselves. A long thin worm grows inside crickets and needs water in order to reproduce. When it is mature the cricket, which usually avoids water, throws itself in. A fungus forces flies to climb before they die, and from there the spores fall farther away. The body has remained the same, and somebody else is at the helm. Networks know the same case. A hostile program may leave in place everything that the owner uses, and make use of the machine when it needs to. Whoever looked for the damage by checking whether the machine works would find nothing.

## From the island to the Earth {#terra}

A substance too can have a threshold. The blue-green algae produced oxygen for a long time before the air was filled with it. In rocks 2,500 million years old there is barely a passing trace of it. A couple of hundred million years later the signs are everywhere.

```figura nome=isola_6
The sixth loop of the island, the mycelium, and what answers to it on the Earth.
```

A possible explanation has the form of this chapter. Every molecule of oxygen soon met something to react with, the iron dissolved in the sea or the gases of the volcanoes, like a card that is found before it is copied. As long as what consumed it was more abundant than the production every accumulation died out. The two rates changed slowly, and it was enough for the first to fall below the second for the outcome to be reversed. The air of the Earth told nothing of what was about to happen, just as the number of cards in circulation does not reveal whether $R$ is 0.9 or 1.1. The passage is called the Great Oxidation, and chapter 8 will examine its consequences.

## The delivery register {#registro}

Ilex approved the alarm and asked who was to give it. Silene answered that for the time being nobody was able to. When Cyperus found a card in a machine, he did not know where it had come from or where its copies had been taken. The apprentices knew it on the same day, and forgot it on the next.

It was decided that every delivery would be written on a sheet hung on the machine, with the machine it came from and the one it was going to. The sheet was of no use as long as all went well. When a card was discovered, whoever removed it read the sheet, went to the machines indicated and, if a copy was found there, read their sheets too. Nobody possessed the map of the mycelium, and the map was put together again in stretches, along the road that the card had taken.

In the following three months five more cards escaped. The luckiest of them reached eleven machines. Silene concluded that the office could afford imperfect detectors, provided that each discovery was put to use before the news grew old.

The sixth card was a different case. Cyperus had the impression that he had seen it before, and he was right, because it was the one from the third greenhouse. The detector that had once recognised it had been replaced by another during one of the updates, and none of the four hundred in service remembered it. Ilex then asked whose task it was to remember, in an office where every element can be replaced. The next chapter begins with a computer system built to answer him.

## Exercises {#esercizi}

### Exercise: Three sliders, one threshold {#tre_cursori}

In a random network each machine has on average $k = 6$ links. A copy passes along each of them at the rate $b = 0.1$ per day, and a machine that has been struck is found out after ten days on average. Compute $R$. Then determine, changing only one value at a time, to how many days the discovery must be brought and what share of machines chosen at random must be protected so that the card does not spread.

```suggerimento
A discovery in ten days corresponds to $\delta = 0.1$. The probability that the copy passes along a link is $b / (b + \delta)$.
```

```suggerimento
The condition $6 b / (b + \delta) = 1$ gives $\delta$. For the protection use $q = 1 - 1/R$.
```

```risposta
With $b = \delta$ we have $T = 1/2$ and $R = 3$. For $R$ to fall to one, $T = 1/6$ is needed, that is, $\delta = 5 b = 0.5$ per day. The discovery should take place after two days on average, a fifth of the initial time. The share to be protected is $1 - 1/3$, two machines out of three. Reducing to a third the number of machines struck by each one thus requires a discovery five times as fast, because $T$ approaches $b/\delta$ only when the discovery is already much faster than the contagion.
```

### Exercise: The first discovery {#prima_scoperta}

In a population without limits every machine that has been struck strikes three others a day, and is found out after two days on average. The first discovery has all the machines struck cleaned at once. Compute how many are struck on average in each incident, and with what probability the incident stays limited to a single machine.

```suggerimento
Here $\beta = 3$ and $\delta = 0.5$. All that matters is which of the two events comes first.
```

```risposta
A new contagion precedes the first discovery with probability $3 / 3.5 = 6/7$, whatever the number of machines already struck. The incident stays limited to one machine if the discovery takes place at once, with probability $1/7$. The mean number of machines struck is $1 + \beta / \delta = 7$. Without a signal $R$ would be 6, and the contagion would almost always take hold.
```

### Exercise: Once cleaned, no return {#non_torna}

The program describes machines that become vulnerable again once they have been cleaned. Change it so that they stay protected, as on Themis. The rest must remain as it is.

```inizio
// A machine that has been cleaned goes back among the vulnerable ones.

// The vulnerable machines.
state x = 0.99;
// The machines struck.
state y = 0.01;
// This line has to be corrected: the second term brings the cleaned machines back among the vulnerable ones.
x' = -0.5 * x * y + 0.25 * y;
// Those struck increase with the contacts and decrease with the discoveries.
y' = 0.5 * x * y - 0.25 * y;
// Two months.
run 60;
// The share of vulnerable machines that is left.
show "vulnerable at the end" x;
```

```soluzione confronta=andamento
// A machine that has been cleaned stays protected.

// The vulnerable machines.
state x = 0.99;
// The machines struck.
state y = 0.01;
// The vulnerable ones can only decrease.
x' = -0.5 * x * y;
// Those struck increase with the contacts and decrease with the discoveries.
y' = 0.5 * x * y - 0.25 * y;
// Two months.
run 60;
// The share of vulnerable machines that is left.
show "vulnerable at the end" x;
```

```suggerimento
In the first version the sum of `x` and `y` stays equal to one. In the second it decreases, because the protected machines no longer belong to either of the two groups.
```

```sbagliata
state x = 0.99;
state y = 0.01;
x' = -0.5 * x * y;
y' = 0.5 * x * y;
run 60;
show "vulnerable at the end" x;
```

### Exercise: Twenty boxes {#venti_cassette}

Twenty sealed boxes are left for four hundred machines. The program assigns them at random. Change it so that they serve a purpose.

```inizio
// Twenty boxes assigned at random.

// A network with a few storerooms that have many links.
let G = hubs(400, 2);
// This line has to be corrected.
let P = protect(G, 0.05);
// How many other links a machine that is reached offers, on average.
show "other links" onward(P);
// The share of machines struck by one card.
show "machines struck" struck(outbreak(P, 1, 0.25, 0.25));
```

```soluzione
// Twenty boxes assigned to the machines with most links.

// A network with a few storerooms that have many links.
let G = hubs(400, 2);
// The protection begins with the machines that have more links.
let P = protecthubs(G, 0.05);
// How many other links a machine that is reached offers, on average.
show "other links" onward(P);
// The share of machines struck by one card.
show "machines struck" struck(outbreak(P, 1, 0.25, 0.25));
```

```suggerimento
The function `protecthubs` takes the same arguments as `protect`.
```

```sbagliata
let G = hubs(400, 2);
let P = protect(G, 0.2);
show "other links" onward(P);
show "machines struck" struck(outbreak(P, 1, 0.25, 0.25));
```

## Further reading {#letture}

- M. W. Eichin, J. A. Rochlis, *With Microscope and Tweezers: An Analysis of the Internet Virus of November 1988*, Proceedings of the 1989 IEEE Symposium on Research in Security and Privacy, pp. 326-343. The chronology, the check skipped one time in seven and the origin of the figure of six thousand machines.
- E. H. Spafford, *The Internet Worm Program: An Analysis*, Purdue Technical Report CSD-TR-823, 1988.
- W. O. Kermack, A. G. McKendrick, *A Contribution to the Mathematical Theory of Epidemics*, “Proceedings of the Royal Society of London A” 115 (1927), pp. 700-721.
- J. O. Kephart, S. R. White, *Directed-Graph Epidemiological Models of Computer Viruses*, Proceedings of the 1991 IEEE Computer Society Symposium on Research in Security and Privacy, pp. 343-359. The threshold and the first proposal of the kill signal.
- J. O. Kephart, S. R. White, *Measuring and Modeling Computer Virus Prevalence*, Proceedings of the 1993 IEEE Computer Society Symposium on Research in Security and Privacy, pp. 2-15.
- S. R. White, J. O. Kephart, D. M. Chess, *Computer Viruses: A Global Perspective*, Proceedings of the 5th Virus Bulletin International Conference, Boston 1995, pp. 165-181. The measurements quoted in the first section and the two simulations.
- J. O. Kephart, G. B. Sorkin, D. M. Chess, S. R. White, *Fighting Computer Viruses*, “Scientific American” 277 (1997), no. 5, pp. 88-93.
- A.-L. Barabási, R. Albert, *Emergence of Scaling in Random Networks*, “Science” 286 (1999), pp. 509-512.
- R. Pastor-Satorras, A. Vespignani, *Epidemic Spreading in Scale-Free Networks*, “Physical Review Letters” 86 (2001), pp. 3200-3203.
- A. Isaacs, J. Lindenmann, *Virus Interference. I. The Interferon*, “Proceedings of the Royal Society of London B” 147 (1957), pp. 258-267.
- T. W. Lyons, C. T. Reinhard, N. J. Planavsky, *The Rise of Oxygen in Earth’s Early Ocean and Atmosphere*, “Nature” 506 (2014), pp. 307-315.
- A. F. Ross, *Systemic Acquired Resistance Induced by Localized Virus Infections in Plants*, “Virology” 14 (1961), pp. 340-358.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, second edition, Sinauer, Sunderland 2011, chapter 13. The parasites that steer their host.
