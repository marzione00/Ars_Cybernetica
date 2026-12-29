## The forge

The volcano of Themis bears the name of Typhon, the son of Gaia whom Zeus crushed under Etna. In *Prometheus Bound* Hephaestus sits on the top of the same mountain and beats the glowing metal there. From that forge this page takes its name: here the systems of the chapters are built and modified.

The page has three parts: the examples with the exercises and this guide, the program, the system that it describes. On a narrow screen they are seen one at a time. The **Run** button takes the program to its end and shows its values. **Slow motion** and **Step** follow it one instruction at a time, and each time a sentence says what has been computed.

- **Strings**: the sets of strings, one row for each. After a comparison the strings that are recognised are marked, with the bits that decided the recognition.
- **Network**: the machines with their links, and the course of a card that passes from one to another. The slider of the day goes through it again.
- **Office**: the detectors place by place, on trial, on duty or kept as memory, with the alarms of the day and the count of each state.
- **Race**: the fitness of every species, generation by generation. A brighter column marks a species that has changed lately, the dashed line the value of a random combination.
- **Units**: the deviations of the units of a homeostat, with the limits and the moments at which one of them has changed its connections.
- **Lamps**: a row for every stroke and a column for every lamp of a random network, with the lamps that differ if one of them is inverted.
- **Board**: the places occupied in the game of life, on squares or on hexagons, and below them their share generation by generation. The dashed line marks the moment when some of the places are inverted.
- **Planets**: the temperature of each planet with random feedbacks, until it is lost or to the end.
- **Flocks**: the animals of each flock, year after year, until it has vanished or for a century.
- **Islets**: an archipelago seen from above, with the islets that are inhabited, empty and lost, and below the share that is inhabited. The places of a pursuit, with the prey and with the predators, are seen in the same way.
- **Communities**: on the left the links between the species of the first community, on the right the eigenvalues of all of them. A community is stable if none of its own passes the line of zero, and the dashed outline is the one that the theory predicts.
- **Species**: the species of an island that is being peopled, one line for each, in the years in which it is present, and below their number. If the islands are many and receive the same species in different orders there is one line for each island, and at the end those with the same community are grouped.
- **Time**: the course of the states.
- **Phases**: the rate as a function of the value, when there is a single state, with the stable and unstable equilibria. With two states, the trajectory, the field of directions and the lines along which one of the two does not change.
- **Loop**: the causal diagram worked out from the equations, with the sign of each link and of the loops that close.
- **Curve**: the values that are shown as a parameter changes.

A tab appears when the program has something to show in it. The parameters are set with the sliders above the drawing, without changing the text. When the program draws random numbers one can ask for another sample, or for the mean of thirty. The same seed always gives the same numbers.

The programs stay in the page and are not sent to any server. To keep one, download the text or copy a link that contains it.

## The language

Every instruction ends with a semicolon. The two signs `//` begin a comment.

| Form | Meaning |
|---|---|
| `param "threshold" r = 8 in 4..12;` | a parameter, with the name and the range of its slider |
| `let D = mature(400, S, 8);` | a value, a number, a set of strings, a network of machines, an office of detectors, a group of species or what happens there |
| `state x = 0.1;` | a quantity that changes in time, with its beginning |
| `x' = x * (1 - x);` | the rate at which it changes |
| `run 40;` | the duration |
| `seed 3;` | the beginning of the sequence of random numbers |
| `show "recognised" seen(D, X, 8);` | a value to be shown, with its description |

The operations are `+ - * / ^` and the comparisons `< <= > >= == !=`, which are 1 when true and 0 when false. Time is written `t`. The equations are integrated with the fourth-order Runge–Kutta method, at constant step.

The strings are abstract sequences of bits, from 2 to 32 long. The forge does not read files and does not execute the content of the strings.
