---
sottotitolo: Chronicles of Themis · The silent kitchens
apertura: The false alarm had lasted one night, and eleven days later more machines were stopped than on the first morning. The steward Ilex wished to know how much it had cost, and whether a hostile card could have done better.
copertina: cucine
---

## The chilled blood {#freddo}

Some patients, at the beginning of the twentieth century, passed dark urine after being exposed to the cold. Many of them had contracted syphilis in the past. The attack began with shivering and fever, and the colour came from the haemoglobin that had left the red cells, which had dissolved in the circulation. In 1904, in Vienna, Julius Donath and Karl Landsteiner found the cause with an experiment that required only a test tube: they chilled the blood of a patient in ice and brought it back to the temperature of the body. The cells dissolved. The blood of a healthy person, treated in the same way, stayed intact.

```figura nome=freddo
The experiment of Donath and Landsteiner. The serum and the cells of the three tubes belong to the same person.
```

The serum therefore contained a substance that attacked the cells of the patient himself. A few years before, Paul Ehrlich had injected into some animals the blood of other species and the blood of their own; against the first antibodies were formed, against the second no harmful ones were. From this he had drawn a principle, to which he gave the name of *horror autotoxicus*. The organism has means that prevent it from turning its own weapons against itself. The case of Vienna was long considered an exception, and Ehrlich’s authority helped to make it seem one.

The principle held out until the middle of the century. In 1956 Noel Rose, who was working in Buffalo in the laboratory of Ernest Witebsky, immunised some rabbits with extracts of their own thyroid. The animals produced antibodies against their own gland, and the gland was damaged by them. Witebsky, who had studied with a pupil of Ehrlich’s, had the test repeated several times before admitting its result. Shortly afterwards the same antibodies were found in patients whose thyroid had been slowly destroyed.

The duration remained to be explained. A defence that commits an error should correct it when the error is over. The cold haemoglobinuria of children, which usually follows an infection of the airways, disappears in a few weeks and does not return; other diseases of the same kind accompany a person throughout life, although what provoked them vanished long before. The chapter looks in a mathematical model for the reason why the same mechanism can have two outcomes. It begins with computers, in which the errors of the defences are dated to the minute.

## 21 April 2010 {#aggiornamento}

The daily list of signatures was number 5958. The company McAfee distributed it to its customers on that Wednesday, at two in the afternoon British time, and one of the signatures, intended for a virus called Wecorl, also matched a legitimate component of Windows XP, the file svchost.exe, without which the system cannot work. The antivirus put it in quarantine. The computers lost their connection to the network, shut down and restarted without end. A third of the hospitals of Rhode Island postponed operations that were not urgent and accepted only traumas in their emergency rooms. The number of the machines struck was never ascertained, and the estimates ranged from thousands to hundreds of thousands.

The correction was ready within a few hours. It had however to be applied by hand, one machine at a time, since the error had broken the road by which it could have arrived.

On 19 July 2024 the story was repeated in another form. A configuration file distributed by the company CrowdStrike contained a rule that examined twenty-one values, while the surveillance program received twenty of them; reading the twenty-first caused the whole system to stop. The faulty file was distributed from 4:09 to 5:27, universal time, and in seventy-eight minutes it reached eight and a half million machines. In this case nothing had been mistaken for a virus. A defence had failed by itself, and had dragged down with it what it was watching over. Five days later 97% of the sensors were working again.

In August 2003 somebody had built an antibody able to reproduce. It was a program called Welchia, the oldest and strangest case, and it spread from one computer to another by exploiting the same fault that the worm Blaster had used a week before. Once inside it deleted Blaster, if it found it, and tried to install Microsoft’s correction. For three days its requests saturated the network of the United States Navy, used by about a hundred thousand people.

In the first two cases the defence had an advantage over any virus. A virus must spread one machine at a time, and meets protected machines along the road. A defence is already installed everywhere, has the broadest permissions and receives its orders at the same instant. When it is mistaken, no epidemic threshold holds it back. Welchia instead had to spread like the worm that it was pursuing, and the harm came from its very speed.

## Eleven days later {#mattina}

Twenty-four machines of the kitchens had been stopped during the night. The doctor Silene, woken at dawn, recognised the error, had the detector that had committed it removed from service and ordered that they be restarted. Every machine had to be checked before starting again, and the check took a day on average; by every forecast all of them would have been working within a few days. Eleven days later fifty-two were stopped. Few of them were those of the first day.

The clerk Cyperus reconstructed what had happened from the delivery sheets. A cold store that was stopped no longer received cards and delivered none. The machines that depended on it were being set with reserve cards, which had never passed before the detectors, and when two of these were met in one day the office gave the alarm and stopped another machine. There was no harmful card on the island. Each alarm was the correct consequence of a previous alarm.

Ilex asked for a comparison. According to the calculations of chapter 6 a hostile card, with the alarm in operation, struck thirteen machines on average, and each was discovered within about four days. The mean damage therefore amounted to some fifty machine-days, and probably to less. The error of the defence had so far cost 528. A hostile card, Silene had to admit, could not have done better.

## The cost of the error and that of the threat {#diffusione}

The disproportion has a first cause that does not concern duration. A harmful card discovered early is found in few machines. A card of the island mistaken for a harmful one is found in all those that use it, and the more useful it is the more widespread it is: the twenty-four machines of the kitchens had been stopped together because they obeyed the same card. For the same reason the error of 2010 was disastrous. The component put in quarantine was present in every installation of that system.

```calcolo titolo="Immediate stop or prior check"
Of a hundred alarms thirty-seven are well founded, sixty-three are not. Whoever stops at once every card reported makes sixty-three mistakes, and each costs what that card was doing. Whoever waits for the check avoids them all, and pays for thirty-seven delays, during which a harmful card has spread. The two conducts are equivalent when a delay costs 1.7 times a mistake. Neither is prudent by nature, because each protects from one damage and exposes to the other.

Let $p$ be the probability that an alarm is well founded. Stopping at once costs $C$ when the alarm is false, waiting costs $D$ when it is well founded. It is best to stop at once if

$$p \, D > (1 - p) \, C \qquad \text{that is} \qquad \frac{D}{C} > \frac{1 - p}{p}$$

The numbers of the beginning are those of the office of chapter 7, on an island that replaces one card in a hundred per day. There 0.213 foreign cards were discovered per day and 0.37 false alarms were given. It follows that $p = 0.213 / 0.583 \approx 0.37$, and the ratio on the right is 1.7.

The formula is the same for every card, and the cards are not alike. For one that is in a single machine the condition often holds. For one that governs twenty-four of them the cost $C$ is twenty-four times greater, and the condition fails. An office that applied the same rule to all would be wrong precisely with the most widespread.
```

One alarm in three, then, was well founded. In a network of computers the proportion is usually far worse. In 1999 Stefan Axelsson made the calculation for a small installation that recorded a hundred thousand events a day, two of which belonged to an intrusion. If the system recognises every intrusion and is mistaken once in every hundred thousand harmless events, the well-founded alarms are two out of three. If it is mistaken once in a thousand they are two in a hundred, and nobody, the author observes, will pay any more attention to them.

```figura nome=rarita
The share of well-founded alarms when the intrusions are two in a hundred thousand events and the system lets none of them escape.
```

## A crew and its limit {#squadra}

Alnus, the mechanic, had a crew that cleaned the machines that were struck. When they were few it found them and cleaned them in proportion to their number; when they were many every man was busy, and the work done in a day could not exceed a maximum. In this defence there were no errors. Silene started from here, from a simpler case, to understand how a system can remain in a state after its cause has disappeared.

Grégoire Nicolis and Ilya Prigogine present the same model for the immune response against the cells of a tumour, and the idea comes from a work of 1978 by Ricardo Garay and René Lefever. Cytotoxic cells bind to a target, destroy it and become free again. As long as targets are rare the cells wait, when they abound all of them are engaged and the destruction proceeds at a constant rate. The application to machines is a choice of these pages, and keeps the form of the equations.

```figura nome=squadra
The machines that are struck and those that are cleaned in a day. The circle that is lit marks the stable equilibrium, the other the threshold.
```

```banco nome=risposta titolo="The weight of the initial number" vista=phase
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

With a crew for twenty machines a day and sixty machines struck at the beginning the number rises to 308 and stays there. Starting from fifty it falls to zero. The card is the same, the crew is the same, and what decides is a difference of ten machines on the day on which the thing is noticed. The threshold is at 52. The “Phases” view shows it as the empty point between the two full ones.

```calcolo titolo="The two thresholds of the crew"
Keep the register of one day. With sixty machines struck the card conquers 12.75 and the crew cleans 12: the number grows. With forty the card conquers 9, the crew cleans 10, and the number decreases. Between the two, at 52, gains and losses are equal. They are equal again at 308, where the card finds few untouched machines and the crew is already working as much as it can. From one balance to the other the sign changes.

To find the balances by calculation let $x$ be the number of machines struck, $g$ the rate of growth, $N$ their total number, $p$ the greatest work of the crew, $K$ the number of machines struck that keeps half of it busy. The model is

$$x' = g \, x \left( 1 - \frac{x}{N} \right) - \frac{p \, x}{K + x}$$

The parameters are four, and those that count are two. It is convenient to count the machines in units of $K$ and time in units of $1/g$. Setting $u = x / K$, $\beta = p / (g K)$ and $\theta = K / N$ one obtains the form of Nicolis and Prigogine,

$$u' = u (1 - \theta u) - \frac{\beta \, u}{1 + u}$$

Zero is always an equilibrium. Near it $u' \approx (1 - \beta) u$, and it is therefore stable when $\beta > 1$. The other equilibria solve $(1 - \theta u)(1 + u) = \beta$, that is

$$\theta u^2 - (1 - \theta) u + (\beta - 1) = 0$$

The solutions are real as long as $\beta \leq \beta_c$, where

$$\beta_c = \frac{(1 + \theta)^2}{4 \theta}$$

When $\theta < 1$ and $1 < \beta < \beta_c$ both are positive. The smaller is the threshold, the larger is the state in which the card is maintained. With $g = 0.25$, $K = 40$ and $N = 400$ one has $\theta = 0.1$ and $\beta_c = 3.025$. In machines per day the two conditions become $p > 10$ and $p > 30.25$. With a crew of twenty $\beta = 2$, the solutions are 1.30 and 7.70, and multiplying them by forty one finds again the 52 and the 308 machines of the register.
```

The two conditions answer different questions. A crew that can clean more than ten machines a day prevents an isolated card from spreading; to free the island when the card has already spread more than thirty are needed. Curing takes three times the work that would have been enough to prevent. The ratio depends only on $\theta$, and grows when the crew is soon saturated with respect to the size of the island.

```figura nome=valli
The model represented as a slope. The number of machines struck goes down towards the bottom of one of the two valleys, and the starting point decides which.
```

```avanzato titolo="The origin of the saturation"
A man takes an hour to clean a machine. First he must find it, and when there is only one on the island four hours of search are needed: he cleans one every five hours. If the machines struck are four the search lasts an hour, and he cleans one every two hours. If they are forty the search lasts six minutes, and the rate is little short of one an hour. With four hundred almost nothing would change. Abundance shortens the search and does not shorten the repair, and beyond a certain number the man is busy from the beginning to the end of the day.

Let $E$ be the men who are free and $E_1$ those who are busy, with $E + E_1 = E_t$ constant. A free man finds a struck machine at the rate $k_1 x$ and cleans it at the rate $k_2$. The number of those who are busy follows the equation

$$E_1' = k_1 (E_t - E_1) \, x - k_2 E_1$$

If the search and the repair are much faster than the spread, $E_1$ adjusts at every instant to the value of $x$. Setting $E_1' = 0$ one finds

$$E_1 = \frac{E_t \, x}{K + x}, \qquad K = \frac{k_2}{k_1}$$

and the machines cleaned in a day are $k_2 E_1 = p \, x / (K + x)$, with $p = k_2 E_t$. In the example $K$ is four, the number of machines for which search and repair last the same time.

This is the procedure with which Leonor Michaelis and Maud Menten described the action of enzymes in 1913. The enzyme has the place of the man, the substance to be transformed that of the machine struck, and the enzyme too, as long as it is transforming one molecule, cannot receive another. The approximation holds when $x$ changes slowly in comparison with the times of the crew.
```

## The way back {#ritorno}

A system with two stable states keeps a trace of its own past. Suppose that the island is almost entirely struck and that the crew is reinforced a little at a time. The machines struck decrease, from 308 with twenty cleanings a day to 200 with thirty, and whoever observed only this stretch would conclude that every reinforcement produces a modest benefit. Just beyond thirty the number collapses to zero. If the crew is then reduced to twenty again the card does not return, and the island stays clean with the same number of men that had not been enough before.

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

The trajectory encloses an area. When the crew can clean twenty machines a day those struck are 313 on the way there and fewer than one on the way back. The collapse occurs at thirty-seven and the relapse at six, a little beyond the thresholds calculated, since the crew is changing all the time and the number of machines takes some weeks to follow it. If the variation were slowed down the two jumps would come closer to thirty and to ten.

This dependence on the path is called hysteresis. It is observed in a magnetised metal and, as will be seen in chapter 17, in a planet covered with ice, whose energy balance has the same form. Its practical consequence concerns comparisons: two islands with identical crews may be in opposite conditions, and an examination of the crew would reveal no difference. A diagnosis requires knowing the history.

## A defence that feeds itself {#innesco}

A stopped machine makes others suspect. Silene rewrote the model of the crew with the parts exchanged, and the quantity that maintains itself became the number of stopped machines, which the alarms increase. The alarm requires two anomalies on the same day, so that with few stopped machines it is very rare, and it increases roughly with the square of their number.

When the stopped machines are many a limit intervenes, because the office can stop at most sixty a day. The checks act in the opposite direction. If each lasts on average $T$ days, the machines set going again in one day are the number of those stopped divided by $T$.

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

With the twenty-four machines of the kitchens the number rises to 52 in less than a week, and the machine-days lost in eleven days are 528. If the error had stopped seven of them everything would have come to an end by itself. The threshold is at 7.6. The detector responsible had been removed from service on the first morning, and the measure, however right, was by then without effect. The alarms had found their cause in themselves.

```calcolo titolo="The greatest duration of a check"
Ten machines are stopped, and a check lasts one day. By the evening they are all released. On the same day, however, their anomalies cause twelve others to be stopped, and the number rises. If the stopped machines are five the new stops are three or four, and the number falls. Repeat the first case with checks of half a day. The ten machines still provoke stops at the rate of twelve a day, and are released at the rate of twenty. The mistake that before was maintained now dies out, and the alarms are the same.

Let $y$ be the number of stopped machines, $A$ the greatest number of stops per day, $H$ the number of stopped machines that provokes half of them. The model is

$$y' = \frac{A \, y^2}{H^2 + y^2} - \frac{y}{T}$$

The equilibria other than zero solve $A T y = H^2 + y^2$, and are

$$y = \frac{A T \pm \sqrt{(A T)^2 - 4 H^2}}{2}$$

With $A = 60$, $H = 20$ and $T = 1$ the result is 7.6 and 52.4, and in fact five machines are on one side of the threshold and ten on the other. Zero is always stable, because for small $y$ the quadratic term is negligible.

The equilibria exist only if $A T \geq 2 H$. When they do not exist the number of stopped machines can only fall, whatever the value from which it starts. This happens for

$$T < \frac{2 H}{A} = \frac{40}{60} \text{ of a day}$$

that is, when a check lasts less than sixteen hours.
```

The slider of the check points to the remedy. When it is brought to half a day the fifty-two stopped machines go back to zero in less than five days, and there is no need to discover which alarm caused which other. In 2010 the length of a check had become enormous, since every computer had to be reached by a person. An error that damages the road of the correction acts on the very quantity on which recovery depends.

```figura nome=scintilla
The least duration of an error for the alarms to persist after its correction, with checks that take a day.
```

The figure considers an error that goes on stopping machines until it is corrected. An error of three machines a day can last four days without permanent consequences, one of twenty must be corrected in less than ten hours. Below 1.7 machines a day no duration is enough to set off the alarms.

```avanzato titolo="The need for two anomalies"
Suppose that a single anomaly were enough for an alarm. On the island of the example every stopped machine would cause three others to be stopped every day. With checks of one day, in place of each there would be left three, and a single mistake would end by stopping forty. With checks of six hours three quarters would be left, and any mistake would die out. The fate would be decided by the length of the check, and the size of the mistake would have no importance.

Now let two anomalies be required in the same place. A stopped machine by itself provokes one stop every six or seven days, because it is rare for two independent causes to meet when both are rare. Ten stopped machines, which are ten times as many, provoke eighty times as many stops. The size of the mistake has acquired a weight.

With the formulas, in the first case the stops would be $A y / (H + y)$, and near zero they would be $(A / H) \, y$. Zero would be stable for $A T < H$ and unstable for $A T > H$, and a threshold on the initial number would not exist. With two anomalies zero remains stable for every $T$.

The demand for a confirmation, introduced in chapter 7 to reduce the false alarms, protects from small mistakes and creates the possibility of a state that stays lit, which only a large mistake can reach. In the model of the crew the two states arise instead from the saturation of what brings the system back towards zero. The two roads lead to the same structure, and anyone who saw only its form could not say which had been followed.
```

The parallel with autoimmune diseases must be kept within its limits. A damaged tissue releases molecules that usually stay hidden, which can provoke new reactions against the same tissue, and there is thus a loop similar to that of the stopped machines. The model shows that a loop of this type is enough to produce an acute outcome and a chronic one starting from the same mechanism. Whether this happens in a given disease, and with what values, only experience can establish.

## The brake {#freno}

To shorten the checks was not always possible. Alnus proposed a rule that would act on the alarms. The office would keep count of the machines stopped in the previous days, and the higher the number, the stricter it would be in stopping others.

Biology knows a similar mechanism. In 1995 Shimon Sakaguchi described a class of T lymphocytes that calm the others. Mice whose thymus is removed three days after birth develop various autoimmune diseases, and Sakaguchi showed that they are protected from them if they receive the lymphocytes that they lack. In 2001 Mary Brunkow and Fred Ramsdell found the gene whose mutation makes gravely ill a strain of mice observed since the 1940s; the same gene, named FOXP3, is altered in a rare autoimmune disease of children, and it was then seen that it governs the development of the lymphocytes described by Sakaguchi. In 2025 the three received the Nobel Prize. Selection in the thymus, which chapter 5 had taken as its model, lets some dangerous lymphocytes escape. Other lymphocytes hold them in check for the whole of life.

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

The second slider shows the price. If a real epidemic requires forty stops a day, the office without a brake keeps 98 machines stopped, the one with the brake 35. The rule does not distinguish the necessary stops from the superfluous ones, and attenuates both. Tumours take advantage of this blindness: some attract regulatory lymphocytes in great numbers, and make use of them as a protection. The search for therapies therefore proceeds in two opposite directions, strengthening the brake in autoimmune diseases and weakening it around tumours.

```avanzato titolo="The least strength of the brake"
The brake must put out the alarms whatever the number of stopped machines, and every number requires a different brake. With ten machines stopped a strength of 0.020 is enough. With twenty 0.025 is needed, with thirty 0.013. Whoever set it by observing only the case of thirty machines would believe that he had provided for it, and the number, as it fell, would come to a stop halfway, where the brake is too weak. The most exacting case must be satisfied.

In a permanent state the brake has had time to adjust itself, and $z = y$. Without stops that are needed and with $T = 1$ an equilibrium other than zero satisfies

$$\frac{A \, y}{H^2 + y^2} = 1 + g \, y \qquad \text{that is} \qquad g = \frac{A}{H^2 + y^2} - \frac{1}{y}$$

The right-hand side is the list of the brakes required, one for every value of $y$. The state that stays lit vanishes when $g$ exceeds its maximum. With $A = 60$ and $H = 20$ the maximum is at $y \approx 14.7$ and is $0.029$.

The delay does not appear in the result. The calculation asks whether a state can last, and to this question the speed with which it is reached is indifferent. For those who are on the island it is not: a delay that is long in comparison with the checks lets the number of stopped machines grow further before the brake comes in.
```

## Gradual distribution {#scaglioni}

The brake intervenes when the error has already taken place. A second rule limits its extent in advance. In the two updates described at the beginning the defence acted on all the machines at the same moment, and the harm was already complete when somebody noticed it; if the same correction had been distributed in groups, the error would have shown itself in the first, and the others would not have received it.

```figura nome=minuti
The file of 19 July 2024 was handed out for seventy-eight minutes. The bars show the share of machines that it would have reached with a slower, uniform distribution.
```

Slowness has in its turn a cost. While the machines wait they remain exposed to the threat against which the update had been prepared. Silene made the calculation for the new detectors, which were distributed every month to the four hundred machines. One group in fifty contained a defect, and the defect was recognised six hours after the first installation. A machine that had not been updated had four chances in ten thousand a day of being struck.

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

If everything is distributed in one day the mean loss is 2.1 machines per update, almost all of it due to the risk of a defect. In twenty days it is 1.7, almost all of it due to the waiting. The minimum is at five days, with 0.8 machines.

```figura nome=scaglioni
The two losses and their sum. The minimum is where they are equal.
```

```calcolo titolo="The most suitable distribution"
One update in fifty is defective. If it is distributed in a single day, the defect reaches a quarter of the machines before being recognised. Of four hundred a hundred are lost, once in fifty times, and two on average. Take ten days in place of one. The loss due to the defect is reduced to a tenth, and the one due to the waiting becomes ten times as great. Every lengthening takes away on one side and adds on the other, and the product of the two losses never changes.

Among all the rectangles of a given area the square has the smallest perimeter. The two losses are the sides of a rectangle of fixed area, and their sum is least when they are equal.

Let $W$ be the length of the distribution, $q$ the probability of a defect, $T_d$ the time needed to recognise it, $i$ the daily probability that a machine not yet updated is struck. If the distribution is uniform and $W > T_d$, the mean loss per machine is

$$\ell(W) = q \, \frac{T_d}{W} + \frac{i \, W}{2}$$

The derivative is zero when the two terms are equal, that is, for

$$W^* = \sqrt{\frac{2 \, q \, T_d}{i}}$$

With $q = 0.02$, $T_d = 1/4$ and $i = 0.0004$ one has $W^* = \sqrt{25} = 5$ days. The reckoning assigns the same damage to a machine that breaks down and to one that is struck. If the first costs $r$ times the second, $W^*$ grows by $\sqrt{r}$: a breakdown four times as costly doubles the suitable length.
```

The square root makes the choice less delicate than it seems. A threat four times as frequent halves the suitable time, and whoever mistook the duration by a factor of two would increase the loss by only a quarter. During an epidemic the situation changes. If the exposed machines are struck a hundred times as often, the time is reduced to half a day, and haste becomes reasonable. The fault of an immediate distribution lies in treating every ordinary day as an emergency.

## Three kinds of harm done by a defence {#paragone}

| Aspect | The office of Themis | Computer network | Vertebrate |
| --- | --- | --- | --- |
| False threat | The card of the kitchens | A component of the system | A molecule of its own tissues |
| Extent | In twenty-four machines | In every installation | In one organ, or in the whole body |
| Cause of the prolongation | The stopped machines make the others look suspect | The correction does not reach the machines that are off | The damage exposes new molecules |
| Brake | The count of the stopped machines | Halting the distribution, going back to the previous version | Regulatory lymphocytes |
| Prevention | Distribution in groups | Distribution in groups, lists of files not to be touched | Selection in the thymus, acquired tolerance |

The last row but one points to an important difference. Whoever administers a network can cancel an order and take the machines back to the state of the day before. An organism has no previous version. It can only brake, and wait for the tissues to repair themselves.

The fifty-two stopped machines formed a stable state, which resisted disturbances and returned to its own value when some of them were restarted. An observer who judged a system by its ability to maintain itself would have found it well regulated. It is the first warning for the biosphere: the stability of a state says nothing about its value for whoever lives in it. The second concerns feedback loops. The one that puts out an epidemic and the one that keeps a defence alight are built with the same pieces, and what separates them is the value of a parameter.

## From the island to the Earth {#terra}

Lovelock called the study of the Earth as a living system *geophysiology*, and in 1991 he named a book after planetary medicine. If the image is accepted, the planet too must have its autoimmune diseases.

```figura nome=isola_8
The eighth loop of the island, the kitchens, and what answers to it on the Earth.
```

The gravest began when oxygen passed the threshold. It was a poison for most of the microbes of that time, which even today survive only where the air does not arrive. Perhaps it did more. The Earth was warmed by methane, produced by other microbes, and oxygen destroys it; Robert Kopp and his colleagues have calculated that the loss of that shelter may have been enough to cover the planet with ice in a million years. Life had struck life, and the reaction had fed itself like that of the kitchens.

Medea, in the tragedy, kills her own children. Peter Ward, who collected episodes of this kind in a book of 2009, proposed putting her name in the place of Gaia’s. His list corrects whoever sees harmony everywhere. It lays itself open, however, to the same objection: Medea chooses, as a benevolent Gaia would choose, and none of the microbes of that time was choosing anything. The chapter has shown that no intention is needed in order to wound oneself. What is needed is a loop that feeds itself, and a brake that arrives late.

## The return of the card {#variante}

Silene adopted three measures. The check of a stopped machine would have precedence over any other work, and would last half a day at most. A second person would take her place during the night. The new detectors would be distributed over five days, one terrace at a time. At the end of the week no machine was stopped any longer, and the kitchens had begun again to serve the nine hundred inhabitants.

Ilex read the report to the end, and observed that for the first time it spoke of the defences more than of the cards. He asked whether the latter, in the meantime, had stood still.

Cyperus handed him a card that had arrived that morning. It was that of the third greenhouse, and no memory had recognised it. Two holes had been moved by one position, and the timetables were wrong as before. Somebody, on another island, had discovered which part of the card the detectors looked at, and had rewritten it. Ilex asked how many times this could be repeated, and which of the two sides would tire first.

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
The quantities of the island count through their ratios. One has $\theta = 30 / 300 = 0.1$, as on Themis, and $g K = 6$ machines per day. To prevent, more than 6 machines per day are enough; to cure, more than $3.025 \cdot 6 \approx 18.2$ are needed. The ratio between the two numbers is that of Themis, because it depends on $\theta$ alone.

With twelve machines per day $\beta = 2$, and the equation has the solutions $u = (0.9 \pm \sqrt{0.41}) / 0.2$, that is, 1.30 and 7.70. They are the same that the chapter had found for a crew of twenty on an island of four hundred machines. Multiplying them by thirty the threshold is at 39 machines, the permanent state at 231.

The two islands differ in size, in card and in crew. Measured in units of $K$ they are the same island.
```

### Exercise: The time available for a check {#durata_verifica}

In an office the alarms can stop at most 48 machines per day, and they stop half as many when the stopped machines are twelve. Find the greatest length of a check with which every mistake dies out by itself. Then calculate, for checks of one day, the number of stopped machines beyond which the alarms are maintained and the one at which they settle.

```suggerimento
The condition for equilibria other than zero to exist is $A T \geq 2 H$.
```

```suggerimento
With $T = 1$ the equilibria solve $y^2 - 48 y + 144 = 0$.
```

```risposta
With twelve machines stopped the alarms stop 24 a day. It is the point most favourable to the alarms, and to put them out even there the twelve machines must be released in half a day. The formula confirms it: the greatest length is $2 H / A = 24 / 48$ of a day, that is, twelve hours.

With checks of one day one has $y = 24 \pm \sqrt{576 - 144} = 24 \pm 20.8$. A mistake that stops four machines kindles the alarms, one that stops three of them dies out, and the permanent state counts almost 45 machines.

The threshold is lower than that of Themis, although the possible alarms are less numerous. Twelve stopped machines, instead of twenty, are enough to provoke half of them, and for a small mistake the readiness of the alarms counts for more than their number.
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

### Exercise: A count that is ignored {#conto_ignorato}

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
