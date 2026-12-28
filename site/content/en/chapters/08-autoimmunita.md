---
sottotitolo: Chronicles of Themis · The silent kitchens
apertura: The false alarm had lasted one night, and eleven days later more machines were stopped than on the first morning. The steward Ilex wished to know how much it had cost, and whether a hostile card could have done better.
copertina: cucine
---

## The chilled blood {#freddo}

At the beginning of the twentieth century some patients passed dark urine after being exposed to the cold. Many of them had contracted syphilis in the past. The attack began with shivering and fever, and the colour came from the haemoglobin released by the red cells, which had dissolved in the circulation. In 1904, in Vienna, Julius Donath and Karl Landsteiner found its cause with an experiment that required only a test tube. They chilled the blood of a patient in ice and brought it back to the temperature of the body. The cells dissolved. The blood of a healthy person, treated in the same way, remained intact.

```figura nome=freddo
The experiment of Donath and Landsteiner. The serum and the cells of the three tubes belong to the same person.
```

The serum therefore contained a substance that attacked the patient’s own cells. A few years earlier Paul Ehrlich had injected some animals with the blood of other species and with the blood of their own. Against the first antibodies were formed, against the second no harmful ones were formed. He had drawn from this a principle, to which he gave the name of *horror autotoxicus*. The organism has means that prevent it from turning its own weapons against itself. The case of Vienna was long considered an exception, and Ehrlich’s authority helped to have it regarded as such.

The principle held out until the middle of the century. In 1956 Noel Rose, who worked in Buffalo in the laboratory of Ernest Witebsky, immunised some rabbits with extracts of their own thyroid. The animals produced antibodies against their own gland, and the gland was damaged by them. Witebsky, who had studied with a pupil of Ehrlich, had the test repeated several times before he accepted its result. Shortly afterwards the same antibodies were found in patients whose thyroid had been slowly destroyed.

The duration remained to be explained. A defence that makes a mistake should correct it when the mistake has ceased. The cold haemoglobinuria of children, which usually follows an infection of the respiratory tract, disappears in a few weeks and does not return. Other diseases of the same kind accompany a person for a whole life, although what provoked them vanished long ago. The chapter looks in a mathematical model for the reason why the same mechanism can have two outcomes, and begins with computers, in which the mistakes of the defences are dated to the minute.

## 21 April 2010 {#aggiornamento}

On that Wednesday, at two in the afternoon British time, the company McAfee distributed to its customers the daily list of signatures, number 5958. One of the signatures, meant for a virus called Wecorl, also matched a legitimate component of Windows XP, the file svchost.exe, without which the system cannot work. The antivirus put it in quarantine. The computers lost their connection to the network, shut down and restarted without end. A third of the hospitals of Rhode Island postponed the operations that were not urgent and accepted only trauma cases in the emergency rooms. The number of machines struck was never established, and the estimates went from thousands to hundreds of thousands.

The repair was ready within a few hours. It had to be applied by hand, however, one machine at a time, because the mistake had cut the road along which it could have arrived.

On 19 July 2024 the story was repeated in another form. A configuration file distributed by the company CrowdStrike contained a rule that examined twenty-one values, while the surveillance program received twenty of them. The reading of the twenty-first brought the whole system to a stop. The faulty file was distributed from 4:09 to 5:27, universal time, and in seventy-eight minutes it reached eight and a half million machines. In this case nothing had been taken for a virus. A defence had failed by itself, and had dragged down with it what it was watching over. Five days later 97% of the sensors were working again.

A third case, older and stranger, goes back to August 2003. A program called Welchia spread from one computer to another by exploiting the same flaw that the Blaster worm had used a week earlier. Once inside, it deleted Blaster, if it found it, and tried to install Microsoft’s patch. Somebody had built an antibody able to reproduce itself. Its requests saturated for three days the network of the United States Navy, used by about a hundred thousand people.

In the first two cases the defence had an advantage over any virus. A virus has to spread one machine at a time, and finds protected machines along the way. A defence is already installed everywhere, has the widest permissions and receives its orders at the same instant. When it is wrong, no epidemic threshold holds it back. Welchia had instead to spread like the worm that it was pursuing, and the damage came from its very speed.

## Eleven days later {#mattina}

The machines of the kitchens stopped during the night were twenty-four. The doctor Silene, woken at dawn, recognised the mistake, had the detector that had made it removed from duty and ordered the machines to be restarted. Each machine had to be checked before it started again, and the check took a day on average. By every forecast all of them would have been working within a few days. Eleven days later fifty-two were found stopped, and few of these had been stopped on the first day.

The clerk Cyperus reconstructed what had happened from the delivery sheets. A cold room that was stopped no longer received cards and delivered none. The machines that depended on it were set with spare cards, which had never passed in front of the detectors. When two of these were met on the same day, the office raised the alarm and stopped another machine. No harmful card was on the island, and each alarm was the correct consequence of an earlier alarm.

Ilex asked for a comparison. According to the calculations of chapter 6 a hostile card, with the alarm in operation, struck thirteen machines on average, and each of them was found out within about four days. The mean damage thus amounted to some fifty machine-days, and probably to fewer. The mistake of the defence had cost 528 of them so far. A hostile card, Silene had to admit, would not have been able to do better.

## Why the mistake costs more than the threat {#diffusione}

The disproportion has a first cause that does not concern the duration. A harmful card that is discovered early is in few machines. A card of the island that is taken for a harmful one is in all those that use it, and the more useful it is the more widespread it is. The twenty-four machines of the kitchens had been stopped together because they obeyed the same card. For the same reason the mistake of 2010 was disastrous. The component put in quarantine was present in every installation of that system.

```calcolo titolo="To stop at once or to check first"
Let $p$ be the probability that an alarm is well founded. Stopping at once costs $C$ when the alarm is false. Waiting for the check costs $D$ when it is well founded, because in the meantime the card spreads. It is best to stop at once if

$$p \, D > (1 - p) \, C \qquad \text{that is} \qquad \frac{D}{C} > \frac{1 - p}{p}$$

In the office of chapter 7, on an island that replaces one card in a hundred per day, 0.213 foreign cards were discovered per day and 0.37 false alarms were given. It follows that $p = 0.213 / 0.583 \approx 0.37$, and the ratio on the right is 1.7. An immediate stop is justified when the damage of a delay exceeds by 1.7 times that of a mistake. For a card that is in a single machine the condition often holds. For one that governs twenty-four of them the cost $C$ is twenty-four times greater, and the condition fails.
```

One alarm in three, then, was well founded. In a network of computers the proportion is usually much worse. In 1999 Stefan Axelsson did the reckoning for a small installation that recorded a hundred thousand events per day, two of which belonged to an intrusion. If the system recognises every intrusion and is wrong once in every hundred thousand harmless events, the well-founded alarms are two in three. If it is wrong once in a thousand they are two in a hundred, and nobody, the author observes, will pay attention to them any more.

```figura nome=rarita
The share of well-founded alarms when the intrusions are two in a hundred thousand events and the system lets none of them escape.
```

## A crew and its limit {#squadra}

To understand how a system can remain in a state after its cause has disappeared, Silene started from a simpler case, in which the defence makes no mistakes. The mechanic Alnus had a crew that cleaned the machines that were struck. When these were few the crew found and cleaned them in proportion to their number. When they were many every man was busy, and the work done in a day could not exceed a maximum.

Grégoire Nicolis and Ilya Prigogine present the same model for the immune response against the cells of a tumour. The idea comes from a work of 1978 by Ricardo Garay and René Lefever. The cytotoxic cells bind to a target, destroy it and become free again. As long as targets are rare the cells are left waiting, when they abound all the cells are engaged and the destruction proceeds at a constant rate. The application to machines is a choice made in these pages, and keeps the form of the equations.

```figura nome=squadra
The machines that are struck and those that are cleaned in a day. The circle that is lit marks the stable equilibrium, the other the threshold.
```

```banco nome=risposta titolo="The number from which one begins" vista=phase
// A card that spreads and a crew that can clean only a certain number of machines per day.

// The greatest work of the crew: half of this when forty machines are struck.
param "machines that the crew can clean in a day" p = 20 in 2..40;
// How many machines are struck when the observation begins.
param "machines struck at the beginning" n = 60 in 1..400;
// The machines that are struck.
state x = n;
// The spread slows down when few machines remain to be struck, the work of the crew when there are too many.
x' = 0.25 * x * (1 - x / 400) - p * x / (40 + x);
// Five months.
run 150;
// The number that is reached.
show "machines struck at the end" x;
```

With a crew of twenty machines per day and sixty machines struck at the beginning the number rises to 308 and stays there. Starting from fifty it falls to zero. The card is the same, the crew is the same, and what decides is a difference of ten machines on the day on which somebody notices what has happened. The threshold is at 52. The “Phases” view shows it as the empty point between the two full ones.

```calcolo titolo="The two thresholds of the crew"
Let $x$ be the number of machines struck, $g$ the rate of growth, $N$ their total number, $p$ the greatest work of the crew, $K$ the number of machines struck that keeps half of it busy. The model is

$$x' = g \, x \left( 1 - \frac{x}{N} \right) - \frac{p \, x}{K + x}$$

Setting $u = x / K$, $\beta = p / (g K)$ and $\theta = K / N$ and measuring time in units of $1/g$ one obtains the form of Nicolis and Prigogine,

$$u' = u (1 - \theta u) - \frac{\beta \, u}{1 + u}$$

Zero is always an equilibrium. Near it $u' \approx (1 - \beta) u$, and it is therefore stable when $\beta > 1$. The other equilibria solve $(1 - \theta u)(1 + u) = \beta$, that is

$$\theta u^2 - (1 - \theta) u + (\beta - 1) = 0$$

The solutions are real as long as $\beta \leq \beta_c$, where

$$\beta_c = \frac{(1 + \theta)^2}{4 \theta}$$

When $\theta < 1$ and $1 < \beta < \beta_c$ both are positive. The smaller is the threshold, the larger is the state in which the card is maintained. With $g = 0.25$, $K = 40$ and $N = 400$ one has $\theta = 0.1$ and $\beta_c = 3.025$. In machines per day the two conditions become $p > 10$ and $p > 30.25$.
```

The two conditions answer different questions. A crew that can clean more than ten machines per day prevents an isolated card from spreading. To free the island when the card has already spread more than thirty are needed. Curing requires three times the work that would have been enough to prevent. The ratio depends only on $\theta$, and grows when the crew is saturated early in comparison with the size of the island.

```figura nome=valli
The model represented as a slope. The number of machines struck goes down towards the bottom of one of the two valleys, and the starting point decides which.
```

```avanzato titolo="Where the saturation comes from"
Let $E$ be the men who are free and $E_1$ those who are busy, with $E + E_1 = E_t$ constant. A free man finds a struck machine at the rate $k_1 x$ and cleans it at the rate $k_2$. The number of those who are busy follows the equation

$$E_1' = k_1 (E_t - E_1) \, x - k_2 E_1$$

If the search and the repair are much faster than the spread, $E_1$ adjusts at every instant to the value of $x$. Setting $E_1' = 0$ one finds

$$E_1 = \frac{E_t \, x}{K + x}, \qquad K = \frac{k_2}{k_1}$$

and the machines cleaned in a day are $k_2 E_1 = p \, x / (K + x)$, with $p = k_2 E_t$. This is the procedure with which Leonor Michaelis and Maud Menten described the action of enzymes in 1913. The approximation holds when $x$ changes slowly in comparison with the times of the crew.
```

## The way back {#ritorno}

A system with two stable states keeps a trace of its past. Suppose that the island is almost entirely struck and that the crew is reinforced a little at a time. The machines struck decrease, from 308 with twenty cleanings per day to 200 with thirty, and whoever observed only this stretch would conclude that every reinforcement brings a modest benefit. Just beyond thirty the number collapses to zero. If the crew is then reduced to twenty again the card does not come back, and the island stays clean with the same number of men that had not been enough before.

```figura nome=ritorno
The number of machines struck depends on the crew and on what has happened before. The way there and the way back follow different roads.
```

```banco nome=andata titolo="Reinforcing the crew and reducing it" vista=phase
// The crew grows for four hundred days and then decreases at the same rate.

// The harmful cards that come in every day with the boats: without them a clean island would stay clean for ever.
param "harmful cards arriving every day" u = 0.1 in 0.01..2;
// The greatest work of the crew, which at the beginning does not exist.
state p = 0;
// The machines that are struck.
state x = 300;
// The comparison is worth one before the four hundredth day and zero afterwards.
p' = 0.1 * (t < 400) - 0.1 * (t >= 400);
// The spread, the work of the crew and the arrivals.
x' = u + 0.25 * x * (1 - x / 400) - p * x / (40 + x);
// Four hundred days there and as many back.
run 800;
// The machines struck when the crew has been disbanded.
show "machines struck at the end" x;
```

The path encloses an area. When the crew can clean twenty machines per day those struck are 313 on the way there and fewer than one on the way back. The collapse takes place at thirty-seven and the relapse at six, a little beyond the thresholds that were calculated, because the crew changes all the time and the number of machines takes a few weeks to follow it. If the change were slowed down the two jumps would come closer to thirty and to ten.

This dependence on the path is called hysteresis. It is observed in a magnetised metal and, as will be seen in chapter 14, in a planet covered with ice, whose energy balance has the same form. Its practical consequence concerns comparisons. Two islands with identical crews can be in opposite conditions, and an examination of the crew would reveal no difference. A diagnosis requires knowledge of the history.

## When the defence feeds on itself {#innesco}

The model of the crew explains for what reason a disease can persist. Silene rewrote it with the parts exchanged. The quantity that is maintained is now the number of stopped machines, and what makes it grow are the alarms.

A stopped machine makes others look suspect. The alarm requires two anomalies on the same day, so that with few stopped machines it is very rare, and it increases roughly with the square of their number. When the stopped machines are many a limit comes in, because the office can stop at most sixty of them per day. The checks act in the opposite direction. If each lasts $T$ days on average, the machines started again in a day are the number of those that are stopped divided by $T$.

```figura nome=innesco
The alarms and the restarts as the stopped machines increase. The slope of the straight line depends on the length of a check.
```

```banco nome=innesco titolo="Twenty-four stopped machines" vista=time
// A stopped machine makes others look suspect, and the alarms can go on when the mistake has already been corrected.

// How many machines the first false alarm stops.
param "machines stopped by the mistake" h = 24 in 0..60;
// How long the check of a machine lasts before it starts again.
param "days for a check" T = 1 in 0.2..2;
// The machines that are stopped.
state y = h;
// The machine-days that are lost, counted in tens.
state c = 0;
// The alarms grow with the square of the stopped machines and do not exceed sixty per day.
y' = 60 * y^2 / (400 + y^2) - y / T;
// Every stopped machine loses one day per day.
c' = y / 10;
// The eleven days that have passed.
run 11;
// The machines stopped at the end.
show "stopped machines" y;
// The total cost.
show "machine-days lost" 10 * c;
```

With the twenty-four machines of the kitchens the number rises to 52 in less than a week, and the days lost in eleven days are 528. If the mistake had stopped seven of them everything would have ended by itself. The threshold is at 7.6. The detector responsible had been removed from duty on the first morning, and the measure, right as it was, no longer had any effect. The alarms had found their own cause in themselves.

```calcolo titolo="The slowest check that can be tolerated"
Let $y$ be the number of stopped machines, $A$ the greatest number of stops per day, $H$ the number of stopped machines that provokes half of them. The model is

$$y' = \frac{A \, y^2}{H^2 + y^2} - \frac{y}{T}$$

The equilibria other than zero solve $A T y = H^2 + y^2$, and are

$$y = \frac{A T \pm \sqrt{(A T)^2 - 4 H^2}}{2}$$

They exist only if $A T \geq 2 H$. With $A = 60$, $H = 20$ and $T = 1$ the result is 7.6 and 52.4. Zero is always stable, because for small $y$ the quadratic term is negligible. The alarms always die out, whatever the number of stopped machines, when

$$T < \frac{2 H}{A} = \frac{40}{60} \text{ of a day}$$

that is, when a check lasts less than sixteen hours.
```

The slider of the check indicates the remedy. When it is taken to half a day the fifty-two stopped machines go back to zero in less than five days, without any need to find out which alarm caused which other. In 2010 the length of a check had become very great, since every computer had to be reached by a person. A mistake that damages the road by which the repair must arrive acts precisely on the quantity on which recovery depends.

```figura nome=scintilla
How long a mistake must last for the alarms to be maintained after it has been corrected, with checks of one day.
```

The figure considers a mistake that goes on stopping machines until it is corrected. A mistake of three machines per day can last four days without permanent consequences, one of twenty has to be corrected in less than ten hours. Below 1.7 machines per day no duration is enough to kindle the alarms.

```avanzato titolo="Why two anomalies and not one"
If a single anomaly were enough for an alarm, the stops would be $A y / (H + y)$, and near zero they would be $(A / H) \, y$. Zero would then be stable for $A T < H$ and unstable for $A T > H$. In the first case every mistake would die out, in the second every mistake, even of a single machine, would lead to the state with many stopped machines. A threshold on the initial number would not exist.

With two anomalies zero remains stable for every $T$. The demand for a confirmation, introduced in chapter 7 to reduce the false alarms, protects from small mistakes and creates the possibility of a state that stays lit, which only a large mistake can reach. In the model of the crew the two states arise instead from the saturation of what brings the system back towards zero. The two roads lead to the same structure.
```

The parallel with autoimmune diseases must be kept within its limits. A damaged tissue releases molecules that usually remain hidden, which can provoke new reactions against the same tissue. There is therefore a loop similar to that of the stopped machines. The model shows that a loop of this type is enough to produce an acute and a chronic outcome from the same mechanism. Whether this happens in a given disease, and with what values, only experience can establish.

## The brake {#freno}

It was not always possible to shorten the checks. Alnus proposed a rule that would act on the alarms. The office would keep count of the machines stopped in the previous days, and the higher the number, the stricter it would be in stopping others.

Biology knows a similar mechanism. In 1995 Shimon Sakaguchi described a class of T lymphocytes that calm the others. Mice whose thymus is removed three days after birth develop various autoimmune diseases, and Sakaguchi showed that they are protected from them when they receive the lymphocytes that they lack. In 2001 Mary Brunkow and Fred Ramsdell found the gene whose mutation makes gravely ill a strain of mice observed since the 1940s. The same gene, named FOXP3, is altered in a rare autoimmune disease of children, and it was then seen that it governs the development of the lymphocytes described by Sakaguchi. In 2025 the three received the Nobel Prize. The selection in the thymus, which chapter 5 had taken as its model, lets some dangerous lymphocytes escape, and other lymphocytes hold them in check for a whole life.

```figura nome=freno
The machines stopped after the same mistake, with three different rules. The brake follows the number of stopped machines with a delay of five days.
```

```banco nome=freno titolo="A rule that counts the stopped machines" vista=time
// A brake grows with the number of stopped machines and starts again those that have been stopped.

// The strength of the brake; zero means no brake.
param "strength of the brake" g = 0.04 in 0..0.1;
// The stops due to harmful cards, which have to be carried out.
param "stops needed every day" s = 0 in 0..40;
// The machines stopped after the mistake of the kitchens.
state y = 24;
// The brake, which follows the stopped machines with a delay of five days.
state z = 0;
// The effect of the brake is added to the alarms and to the checks.
y' = s + 60 * y^2 / (400 + y^2) - y - g * y * z;
// The delay.
z' = (y - z) / 5;
// Two months.
run 60;
// The machines stopped at the end.
show "stopped machines" y;
```

Without a brake the stopped machines remain 52. With a strength of 0.02 they settle at 24, a smaller number and yet a permanent one. With 0.04 they rise to 33 on the second day, then decrease and disappear within two weeks. The threshold is at 0.029.

The second slider shows the price. If a real epidemic requires forty stops per day, the office without a brake keeps 98 machines stopped, the one with the brake 35. The rule does not distinguish the stops that are needed from those that are superfluous, and attenuates both. Tumours take advantage of this blindness. Some of them attract regulatory lymphocytes in great numbers, and use them as a protection. The search for treatments therefore proceeds in two opposite directions, strengthening the brake in autoimmune diseases and weakening it around tumours.

```avanzato titolo="How strong the brake must be"
In a permanent state $z = y$. Without stops that are needed and with $T = 1$ an equilibrium other than zero satisfies

$$\frac{A \, y}{H^2 + y^2} = 1 + g \, y \qquad \text{that is} \qquad g = \frac{A}{H^2 + y^2} - \frac{1}{y}$$

The brake removes the state that stays lit when $g$ exceeds the maximum of the right-hand side. With $A = 60$ and $H = 20$ the maximum is at $y \approx 14.7$ and is $0.029$. The delay does not appear in the result, because it concerns only how quickly the state is reached. A delay that is long in comparison with the checks nevertheless lets the number of stopped machines grow further before the brake comes in.
```

## Giving out a little at a time {#scaglioni}

The brake comes in when the mistake has already been made. A second rule limits its size in advance. In the two updates described at the beginning the defence acted on all the machines at the same moment, and the damage was already complete when somebody noticed. If the same correction had been given out in groups, the mistake would have shown itself in the first ones, and the others would not have received it.

```figura nome=minuti
The file of 19 July 2024 was handed out for seventy-eight minutes. The bars show the share of machines that it would have reached with a slower, uniform distribution.
```

Slowness has a cost in its turn. While the machines wait they remain exposed to the threat against which the update had been prepared. Silene did the reckoning for the new detectors, which were distributed every month to the four hundred machines. One group in fifty contained a defect, and the defect was recognised six hours after the first installation. A machine that had not been updated had four chances in ten thousand per day of being struck.

```banco nome=scaglioni titolo="The time of a distribution" vista=curve
// The loss expected from an update, according to the time over which it is given out to the four hundred machines.

// The days that pass between the first machine and the last.
param "days of distribution" W = 5 in 0.25..20;
// The probability that the update is faulty.
param "probability of a defect" q = 0.02 in 0..0.1;
// How many machines not yet updated are struck every day, in ten thousand.
param "machines struck every day, in ten thousand" i = 4 in 0..100;
// The defect is recognised in six hours, and reaches the machines updated up to that moment.
let a = 400 * q * min(1, 0.25 / W);
// A machine waits on average for half of the time of distribution.
let b = 400 * i / 10000 * W / 2;
// The two losses and their sum.
show "through the defect" a;
show "through the waiting" b;
show "in all" a + b;
```

When everything is given out in one day the mean loss is 2.1 machines per update, almost all of it due to the risk of a defect. In twenty days it is 1.7, almost all of it due to the waiting. The minimum is at five days, with 0.8 machines.

```figura nome=scaglioni
The two losses and their sum. The minimum is where they are equal.
```

```calcolo titolo="The most suitable distribution"
Let $W$ be the length of the distribution, $q$ the probability of a defect, $T_d$ the time needed to recognise it, $i$ the daily probability that a machine not yet updated is struck. If the distribution is uniform and $W > T_d$, the mean loss per machine is

$$\ell(W) = q \, \frac{T_d}{W} + \frac{i \, W}{2}$$

The derivative is zero when the two terms are equal, that is, for

$$W^* = \sqrt{\frac{2 \, q \, T_d}{i}}$$

With $q = 0.02$, $T_d = 1/4$ and $i = 0.0004$ one has $W^* = \sqrt{25} = 5$ days. The reckoning assigns the same damage to a machine that breaks down and to one that is struck. If the first costs $r$ times the second, $W^*$ grows by $\sqrt{r}$.
```

The square root makes the choice less delicate than it seems. A threat four times as frequent halves the suitable time, and whoever got the length wrong by a factor of two would increase the loss by only a quarter. During an epidemic the situation changes. If the exposed machines are struck a hundred times as often, the time is reduced to half a day, and haste becomes reasonable. The fault of an immediate distribution lies in treating every ordinary day as an emergency.

## Three ways of wounding oneself {#paragone}

| Aspect | The office of Themis | Computer network | Vertebrate |
| --- | --- | --- | --- |
| What is taken for a threat | The card of the kitchens | A component of the system | A molecule of its own tissues |
| How widespread it is | In twenty-four machines | In every installation | In one organ, or in the whole body |
| What prolongs the reaction | The stopped machines make the others look suspect | The correction does not reach the machines that are off | The damage exposes new molecules |
| What holds it back | The count of the stopped machines | Halting the distribution, going back to the previous version | Regulatory lymphocytes |
| What prevents it | Distribution in groups | Distribution in groups, lists of files not to be touched | Selection in the thymus, acquired tolerance |

The last row but one points to an important difference. Whoever administers a network can cancel an order and bring the machines back to the state of the day before. An organism has no previous version. It can only hold back, and wait for the tissues to repair themselves.

For the biosphere the chapter leaves two warnings. The first concerns stability. The fifty-two stopped machines formed a stable state, which resisted disturbances and went back to its own value when some of them were restarted. An observer who judged a system by its ability to maintain itself would have found it well regulated. The stability of a state says nothing about its value for those who live in it. The second concerns feedback loops. The one that puts out an epidemic and the one that keeps a defence alight are built with the same pieces, and what separates them is the value of a parameter.

## From the island to the Earth {#terra}

Lovelock called *geophysiology* the study of the Earth as a living system, and in 1991 gave a book a title that spoke of planetary medicine. If the image is accepted, the planet too must have its autoimmune diseases.

```figura nome=isola_8
The eighth loop of the island, the kitchens, and what answers to it on the Earth.
```

The most serious began when oxygen crossed the threshold. It was a poison for most of the microbes of the time, which even today survive only where the air does not reach. Perhaps it did more. The Earth was warmed by methane, produced by other microbes, and oxygen destroys it. Robert Kopp and his colleagues have calculated that the loss of that shelter may have been enough to cover the planet with ice within a million years. Life had struck life, and the reaction had fed itself like that of the kitchens.

Peter Ward collected episodes of this kind in a book of 2009, and proposed to replace Gaia with another name, that of Medea, who in the tragedy kills her own children. His list corrects those who see harmony everywhere. It is open, however, to the same objection. Medea chooses, as a benevolent Gaia would choose, and none of the microbes of the time was choosing anything. The chapter has shown that no intention is needed for a system to wound itself. What is needed is a loop that feeds itself, and a brake that comes late.

## The return of the card {#variante}

Silene adopted three measures. The check of a stopped machine would have precedence over all other work, and would last half a day at the most. A second person would take her place during the night. The new detectors would be given out in five days, one terrace at a time. At the end of the week no machine was stopped any longer, and the kitchens had gone back to serving the nine hundred inhabitants.

Ilex read the report to the end, and observed that for the first time it spoke of the defences more than of the cards. He asked whether these, in the meantime, had stood still.

Cyperus handed him a card that had arrived that morning. It was the one from the third greenhouse, and no memory had recognised it. Two holes had been moved by one position, and the timetables were as wrong as before. Somebody, on another island, had found out which part of the card the detectors looked at, and had rewritten it. Ilex asked how many times this could be repeated, and which of the two sides would tire first.

## Exercises {#esercizi}

### Exercise: Another island {#altra_isola}

An island has three hundred machines. A card grows there at the rate $g = 0.2$ per day, and the crew reaches half of its greatest work when thirty machines are struck. Calculate how many machines per day the crew must be able to clean to prevent an isolated card from spreading, and how many to free the island when the card has already spread. With a crew of twelve machines per day find the threshold and the state in which the card is maintained.

```suggerimento
Calculate $\theta = K / N$ and the quantity $g K$, which corresponds to $\beta = 1$.
```

```suggerimento
For the second part $\beta = 2$, and one has to solve $\theta u^2 - (1 - \theta) u + 1 = 0$. The result is to be multiplied by $K$.
```

```risposta
One has $\theta = 30 / 300 = 0.1$ and $g K = 6$. To prevent, more than 6 machines per day are enough; to cure, more than $3.025 \cdot 6 \approx 18.2$ are needed. The ratio is the same as on Themis, because $\theta$ is the same. With twelve machines per day $\beta = 2$ and the equation has the solutions $u = (0.9 \pm \sqrt{0.41}) / 0.2$, that is, 1.30 and 7.70. The threshold is at 39 machines, the permanent state at 231.
```

### Exercise: How long a check can last {#durata_verifica}

In an office the alarms can stop at most 48 machines per day, and they stop half as many when the stopped machines are twelve. Find the greatest length of a check with which every mistake dies out by itself. Then calculate, for checks of one day, the number of stopped machines beyond which the alarms are maintained and the one at which they settle.

```suggerimento
The condition for equilibria other than zero to exist is $A T \geq 2 H$.
```

```suggerimento
With $T = 1$ the equilibria solve $y^2 - 48 y + 144 = 0$.
```

```risposta
The greatest length is $2 H / A = 24 / 48$ of a day, that is, twelve hours. With checks of one day one has $y = 24 \pm \sqrt{576 - 144} = 24 \pm 20.8$. A mistake that stops four machines kindles the alarms, one that stops three of them dies out, and the permanent state counts almost 45 machines. The threshold is lower than that of Themis because twelve stopped machines, instead of twenty, are enough to provoke half of the possible alarms.
```

### Exercise: A crew without limits {#senza_limiti}

In the program the crew cleans every day a fixed share of the machines that are struck, however many they are. Change it so that it cleans at most twenty per day, and ten when forty machines are struck. The rest must remain unchanged.

```inizio
// A crew that never tires.

// The machines that are struck.
state x = 100;
// This line has to be corrected: the work of the crew grows without limit.
x' = 0.25 * x * (1 - x / 400) - 0.5 * x;
// A hundred days.
run 100;
// The machines struck at the end.
show "machines struck" x;
```

```soluzione confronta=andamento
// A crew that can clean at most twenty machines per day.

// The machines that are struck.
state x = 100;
// The work of the crew is saturated: half of it is done when forty machines are struck.
x' = 0.25 * x * (1 - x / 400) - 20 * x / (40 + x);
// A hundred days.
run 100;
// The machines struck at the end.
show "machines struck" x;
```

```suggerimento
The term $p \, x / (K + x)$ tends to $p$ when $x$ is large, and is $p / 2$ for $x = K$.
```

```sbagliata
state x = 100;
x' = 0.25 * x * (1 - x / 400) - 20;
run 100;
show "machines struck" x;
```

### Exercise: The count that nobody reads {#conto_ignorato}

The office of the program already keeps count of the machines stopped in the previous days, `z`, and makes no use of it. Change it so that the machines start again at an additional rate equal to `0.05 * y * z`. The rest must remain unchanged.

```inizio
// An office that counts the stopped machines and takes no account of them.

// The machines that are stopped.
state y = 24;
// Their number in the previous days.
state z = 0;
// This line has to be corrected: the brake is missing.
y' = 60 * y^2 / (400 + y^2) - y;
// The count follows the stopped machines with a delay of five days.
z' = (y - z) / 5;
// Forty days.
run 40;
// The machines stopped at the end.
show "stopped machines" y;
```

```soluzione confronta=andamento
// An office that becomes more cautious when many machines are stopped.

// The machines that are stopped.
state y = 24;
// Their number in the previous days.
state z = 0;
// The brake grows with the count and acts on the stopped machines.
y' = 60 * y^2 / (400 + y^2) - y - 0.05 * y * z;
// The count follows the stopped machines with a delay of five days.
z' = (y - z) / 5;
// Forty days.
run 40;
// The machines stopped at the end.
show "stopped machines" y;
```

```suggerimento
The new term reduces the stopped machines, and is to be written with a minus sign in the rate of `y`.
```

```sbagliata
state y = 24;
state z = 0;
y' = 60 * y^2 / (400 + y^2) - y - 0.05 * z;
z' = (y - z) / 5;
run 40;
show "stopped machines" y;
```

## Further reading {#letture}

- G. Nicolis, I. Prigogine, *Exploring Complexity. An Introduction*, Freeman, New York 1989. The model of the immune response, equations 6.3-6.6, is quoted from the Italian edition of 1991 (Einaudi), pp. 258-261.
- R. P. Garay, R. Lefever, *A Kinetic Approach to the Immunology of Cancer: Stationary States Properties of Effector-Target Cell Reactions*, “Journal of Theoretical Biology” 73 (1978), pp. 417-438.
- J. Donath, K. Landsteiner, *Über paroxysmale Hämoglobinurie*, “Münchener Medizinische Wochenschrift” 51 (1904), pp. 1590-1593.
- E. Witebsky, N. R. Rose, *Studies on Organ Specificity. IV. Production of Rabbit Thyroid Antibodies in the Rabbit*, “Journal of Immunology” 76 (1956), pp. 408-416.
- S. Axelsson, *The Base-Rate Fallacy and the Difficulty of Intrusion Detection*, “ACM Transactions on Information and System Security” 3 (2000), pp. 186-205.
- S. Sakaguchi and others, *Immunologic Self-Tolerance Maintained by Activated T Cells Expressing IL-2 Receptor Alpha-Chains (CD25)*, “Journal of Immunology” 155 (1995), pp. 1151-1164.
- CrowdStrike, *External Technical Root Cause Analysis: Channel File 291*, 6 August 2024.
- G. Bruneau, *McAfee DAT 5958 Update Issues*, SANS Internet Storm Center, 21 April 2010. The symptoms and the need to act on every machine.
- R. E. Kopp and others, *The Paleoproterozoic Snowball Earth. A Climate Disaster Triggered by the Evolution of Oxygenic Photosynthesis*, “Proceedings of the National Academy of Sciences” 102 (2005), pp. 11131-11136.
- P. Ward, *The Medea Hypothesis. Is Life on Earth Ultimately Self-Destructive?*, Princeton University Press, Princeton 2009.
