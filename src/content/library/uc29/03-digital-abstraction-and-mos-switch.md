## 3.1 Noise, and why a voltage is a poor place to keep a number

Chapters 1 and 2 taught you to analyse a circuit whose voltages can take any value. That freedom is also a weakness. Suppose a sensor circuit produces an output voltage that *means* something: 3.9 V for one situation and 3.8 V for a slightly different one. You want to read that voltage a metre away, at the far end of a wire.

A wire is an antenna. Motors, switching power supplies, radio transmitters and your own fingers add small, unpredictable voltages to whatever travels along it. Call the unwanted addition the **noise** voltage $v_n$. What arrives is not the voltage that was sent but

$$
v_{\text{received}} = v_{\text{sent}} + v_n .
$$

Let the noise be bounded: $|v_n| \le 0.1\ \text{V}$ (a total swing of 0.2 V peak to peak). A sender who wants to send 3.9 V may be received anywhere in $[3.8, 4.0]$ V. A sender who wants to send 3.8 V may be received anywhere in $[3.7, 3.9]$ V. The two intervals overlap on $[3.8, 3.9]$ V, so a received 3.85 V could equally have been either message. The receiver cannot recover the information, and there is no clever receiver that can: the information is already gone.

This is not a rare nuisance. In the lecture on the digital abstraction (6.002, Lecture 4) Anant Agarwal calls noise a fact of life and observes that large bodies of courses in electrical engineering are devoted to analysing signals in the presence of noise; his example is speech processing, which tries to recognise speech through noise. The approach of this chapter is the cheapest and most powerful one: **stop trying to distinguish 3.9 V from 3.8 V at all**. Decide in advance that only two messages exist, make them far apart, and then noise of moderate size cannot confuse them.

That idea has a name, the **digital abstraction**, and it is the second great abstraction of the course. The first, in Chapter 1, replaced Maxwell's equations by lumped elements by discretising *matter*. The second discretises *value*. The rest of this chapter makes it precise: what rule the voltages must obey (the *static discipline*), how much noise it tolerates (the *noise margin*), what a device must do to obey it (it must *amplify*), and how a transistor used as a switch, plus a resistor, becomes the building block of every logic gate.

## 3.2 Discretising value: two levels and a noise margin

Let us restrict the universe to two values, which we call **low** and **high**, or $0$ and $1$, or false and true. In our examples low is 0 V and high is 5 V. Whenever the receiver looks at the wire it must decide "low or high", the way you decide black or white. The reading $0.1$ or $3.99999$ is not a meaningful message any more; only the decision is.

The simplest agreement between a sender and a receiver is a single threshold at the midpoint, 2.5 V: the receiver calls anything above 2.5 V a 1 and anything below 2.5 V a 0. The sender sends 0 V for a 0 and 5 V for a 1.

> **Worked example 3.1: the same noise, two kinds of message**
>
> Send the sequence 0, 1, 0 as the voltages 0 V, 5 V, 0 V, and let the received voltage be $v_{\text{sent}} + v_n$ with $|v_n| \le 0.1$ V as in Section 3.1.
>
> The received 0s lie in $[-0.1, 0.1]$ V, below the 2.5 V threshold, so they are read as 0. The received 1 lies in $[4.9, 5.1]$ V, above 2.5 V, so it is read as 1. The sequence 0, 1, 0 is recovered exactly, whatever the noise did inside its bound.
>
> How much noise could this scheme survive? A sent 5 V survives a drop of any size below 2.5 V (it stays above the threshold), and a sent 0 V survives a rise of any size below 2.5 V. So the receiver is correct for every noise voltage with $|v_n| < 2.5$ V. We say the scheme has a **noise margin** of 2.5 V for a 1 and 2.5 V for a 0. Compare with the analog case of Section 3.1, which failed for noise of only $\pm 0.05$ V (half the 0.1 V gap).

The noise margin is, in the plain English of the lecture, the margin for noise: the largest disturbance that can be added without changing the receiver's decision.

An analogy: think of two cities 5 000 km apart, and a messenger who must say "north city" or "south city" while being buffeted by wind. A wind that moves him a few kilometres does not change which city he is closest to. The analogy fails in one respect that matters: here the "wind" is added to a *number*, and the two decisions are separated by a threshold, not by geography. What the analogy does capture is that distance between the two messages buys immunity to disturbance.

The scheme still has a hole. Suppose we allow the *sender* any value above 2.5 V for a 1. A sender who chooses 2.51 V is following the agreement, but a noise of $-0.02$ V takes it to 2.49 V, which the receiver reads as a 0. And what should a receiver do with a signal that lands at *exactly* 2.5 V? It cannot tell. The next section repairs both problems.

## 3.3 The forbidden region, and why the sender must be stricter than the receiver

The first repair is to carve a gap out of the middle of the voltage axis and promise that **receivers never see a voltage in it**. Let the receiver use two thresholds: it reads anything below a *low threshold* as a 0 and anything above a *high threshold* as a 1. In the lecture's example these are 2 V and 3 V on a 0 to 5 V axis. The interval between them, 2 V to 3 V, is the **forbidden region**. What a circuit does when a signal is inside it is *undefined*: Agarwal's phrase is that you can do whatever you like (including nothing sensible), because the designers have agreed never to put you there.

This is a *discipline*, a promise made by everyone who builds parts for the system, and like the lumped matter discipline of Chapter 1 it has no deeper justification than that it makes the engineering work. It also has a price: a signal that really does wander into the forbidden region, perhaps because of excessive noise, may produce arbitrary behaviour. Real designs must keep that from happening.

A second problem appears at once. Suppose senders may send any voltage in $[3, 5]$ V for a 1 and any in $[0, 2]$ V for a 0, exactly the ranges that receivers accept. A sender who sends 3.0 V for a 1 is within the rules, but even the faintest noise of $-0.001$ V moves it to 2.999 V, inside the forbidden region. The scheme tolerates **zero** noise. Allowing every valid value to be sent is the same as allowing the sender to send the worst possible value.

The fix is to hold the sender to a *tougher* standard than the receiver. Keep the receiver's thresholds at 2 V and 3 V, but require the sender to send 1s only in $[4, 5]$ V and 0s only in $[0, 1]$ V. Now a sent 1 is at least 4 V, and noise has to pull it down by at least 1 V before it even reaches the 3 V threshold; a sent 0 is at most 1 V, and noise has to push it up by at least 1 V before it reaches 2 V. Any noise smaller than 1 V in size is therefore harmless. The noise margins are 1 V each. The figure shows the three attempts side by side.

<!-- visual:f3-1 -->

Look first at the left panel: a single threshold and senders allowed anywhere on their side. The red marker at 2.5 V shows the worst-case sent 1; it touches the threshold, so there is no margin. In the middle panel the forbidden region is open, but the sender and receiver ranges are the same, and the worst-case sent values touch the edge of the forbidden region. In the right panel the sender's ranges are strictly inside the receiver's, and the gaps between them are the noise margins.

> **Key idea: stricter outputs, looser inputs**
>
> To get noise immunity, a sender must produce signals that are *better* than a receiver demands. Every digital device is both a receiver (of its inputs) and a sender (of its output), so every device must be built to be *more* demanding in what it sends than in what it accepts. The gap between the two standards is the noise margin.

Agarwal adds that the width of the forbidden region and of the margins is a design choice: consumer parts may use modest margins, whereas radiation-hardened parts for spacecraft or medical devices must tolerate far more noise and so use wider ones.

## 3.4 The static discipline: four thresholds

We now name the four numbers. They are defined on the voltage axis in increasing order:

$$
V_{OL} < V_{IL} < V_{IH} < V_{OH} .
$$

- $V_{OL}$ (output low): a device that sends a 0 must send a voltage **at most** $V_{OL}$.
- $V_{OH}$ (output high): a device that sends a 1 must send a voltage **at least** $V_{OH}$.
- $V_{IL}$ (input low): a device must read every voltage **below** $V_{IL}$ as a 0.
- $V_{IH}$ (input high): a device must read every voltage **above** $V_{IH}$ as a 1.

The first letter of the subscript is Output or Input, the second is Low or High. A voltage below $V_{IL}$ or above $V_{IH}$ is called a **valid input**. For a device whose inputs and outputs are all digital, the contract that makes the whole system work is the following.

> **Definition: the static discipline**
>
> A digital device obeys the static discipline for thresholds $V_{OL}, V_{IL}, V_{IH}, V_{OH}$ if, whenever **every input is valid** (each below $V_{IL}$ or above $V_{IH}$), its **output is valid in the output sense**: at most $V_{OL}$ if the logic function says 0, and at least $V_{OH}$ if the logic function says 1.

The word *static* means that we judge the device only when the inputs have settled, ignoring the time it takes the output to change. Timing comes later in the course.

The word *discipline* explains why this is a convention. Intel and Motorola, Agarwal says, can talk over the phone and agree on four voltages, and then parts from different companies will interoperate and keep their immunity to noise. Nothing in nature forces those four numbers; the agreement is what is valuable.

The figure below draws the four thresholds for the example that the lecture works with a 5 V supply: $V_{OL} = 0.5$ V, $V_{IL} = 0.9$ V, $V_{IH} = 4.1$ V, $V_{OH} = 4.5$ V.

<!-- visual:f3-2 -->

In the left column of the figure, the *sender* column, the allowed region for a 0 is 0 to 0.5 V and for a 1 is 4.5 to 5 V. In the second column, the *receiver* column, a signal below 0.9 V is read as a 0 and a signal above 4.1 V is read as a 1; the forbidden region is the band between. The coloured intervals between the two columns, 0.5 to 0.9 V and 4.1 to 4.5 V, are the noise margins.

## 3.5 Noise margins, with a proof, and why gates must amplify

### Definition and theorem

The two margins are read straight off the figure:

$$
NM_H = V_{OH} - V_{IH}, \qquad NM_L = V_{IL} - V_{OL}.
$$

Here $NM_H$ is the margin for a high and $NM_L$ the margin for a low. For the lecture's thresholds,

$$
NM_H = 4.5 - 4.1 = 0.4\ \text{V}, \qquad NM_L = 0.9 - 0.5 = 0.4\ \text{V}.
$$

> **Theorem 3.1 (the noise margin guarantee)**
>
> Let a sender obey the output thresholds and a receiver the input thresholds. If the voltage added to a sent 1 is $v_n > -NM_H$ then the receiver sees a valid 1, and if the voltage added to a sent 0 is $v_n < NM_L$ then the receiver sees a valid 0. Neither statement can be improved without further information about the sender.

**Proof.** A valid 1 is sent at a voltage $v \ge V_{OH}$. The receiver sees $v + v_n$. With $v_n > -NM_H = -(V_{OH} - V_{IH})$ we get
$$
v + v_n > V_{OH} - (V_{OH} - V_{IH}) = V_{IH},
$$
and anything above $V_{IH}$ is a valid 1. For a 0 sent at $v \le V_{OL}$, if $v_n < NM_L = V_{IL} - V_{OL}$ then $v + v_n < V_{OL} + V_{IL} - V_{OL} = V_{IL}$, a valid 0.

To see that this cannot be improved, let the sender use the worst legal value, exactly $V_{OH}$, and let the noise be exactly $-NM_H$. The receiver sees exactly $V_{IH}$, which is *not above* $V_{IH}$ and therefore is not guaranteed to be read as a 1. The same holds for a 0. ∎

Check against the numbers: a sent 1 of 4.5 V with noise $-0.3$ V arrives at 4.2 V, above $V_{IH} = 4.1$ V, valid. With noise $-0.4$ V it arrives at 4.1 V, exactly at the threshold, not guaranteed. This is the definition of "margin 0.4 V".

> **Warning: the margin assumes the sender is no better than required.** A real gate usually sends a better signal than the minimum (an output of 4.9 V, say), so a real system often has more room than $NM_H$. The margin is the *guaranteed* room, the room you can count on when you know only that the thresholds are obeyed.

### Margins and the forbidden region

Write the output swing as $V_{OH} - V_{OL}$ and the width of the forbidden region as $V_{IH} - V_{IL}$. Adding and subtracting $V_{IH}$ and $V_{IL}$ gives

$$
\begin{aligned}
V_{OH} - V_{OL} &= (V_{OH} - V_{IH}) + (V_{IH} - V_{IL}) + (V_{IL} - V_{OL}) \\
&= NM_H + (V_{IH} - V_{IL}) + NM_L .
\end{aligned}
$$

So the output swing is the forbidden-region width *plus* the two margins. Numerically, $4.0 = 0.4 + 3.2 + 0.4$ for the lecture's thresholds. If both margins are positive, the output swing exceeds the forbidden-region width. The converse is false: the identity controls only the *sum* $NM_H + NM_L$, so a swing wider than the forbidden region can still hide one negative margin (for example $NM_H = 1$ V and $NM_L = -0.5$ V). Each margin must be checked separately.

### Why gates must amplify

An inverter takes an input voltage $v_{IN}$ and produces an output $v_{OUT}$. The curve of $v_{OUT}$ against $v_{IN}$ with the input held constant is called its **voltage transfer characteristic**. Let us ask what the static discipline demands of that curve.

Take a **smooth** curve $v_{OUT} = f(v_{IN})$ (no jumps, no corners between $V_{IL}$ and $V_{IH}$). By the static discipline, every input below $V_{IL}$ is a valid 0, so $f(v) \ge V_{OH}$ for every $v < V_{IL}$. The threshold $V_{IL}$ itself is not a valid input, but because $f$ has no jumps, letting $v$ rise towards $V_{IL}$ gives $f(V_{IL}) \ge V_{OH}$ as well. In the same way every input above $V_{IH}$ is a valid 1, so $f(v) \le V_{OL}$ for $v > V_{IH}$, and therefore $f(V_{IH}) \le V_{OL}$.

> **Theorem 3.2 (an inverter must have gain larger than 1 somewhere)**
>
> Let $f$ be continuous on the interval $V_{IL} \le v_{IN} \le V_{IH}$ and differentiable at every point strictly inside it. If the inverter obeys the static discipline with positive noise margins, then at some point strictly between $V_{IL}$ and $V_{IH}$ the slope satisfies $\left| dv_{OUT}/dv_{IN} \right| \ge (V_{OH} - V_{OL})/(V_{IH} - V_{IL}) > 1$.

**Proof.** The paragraph above gives $f(V_{IL}) \ge V_{OH}$ and $f(V_{IH}) \le V_{OL}$. The mean value theorem says that there is a point $v^\ast$ between $V_{IL}$ and $V_{IH}$ where the slope equals the average slope:
$$
f'(v^\ast) = \frac{f(V_{IH}) - f(V_{IL})}{V_{IH} - V_{IL}} .
$$
The numerator is at most $V_{OL} - V_{OH}$, a negative number of magnitude at least $V_{OH} - V_{OL}$. Taking magnitudes gives the first inequality. The second inequality follows from the previous identity, because $V_{OH} - V_{OL} = (V_{IH} - V_{IL}) + NM_H + NM_L$ and both margins are positive. ∎

For the lecture's thresholds the bound is $(4.5 - 0.5)/(4.1 - 0.9) = 4/3.2 = 1.25$. A gate with those thresholds must have a slope of magnitude at least 1.25 somewhere in its forbidden region. Outside the forbidden region the curve is typically flat: whatever a valid input is, the output sits near the supply or near ground, so noise on the input is *squashed* rather than passed on. This is why a digital gate restores a degraded signal while an analog amplifier chain only makes it larger.

**Why a resistor divider cannot be a gate.** A divider, the circuit of Chapter 1, produces $v_{OUT} = \frac{R_2}{R_1 + R_2}\, v_{IN}$ whose slope is a constant, less than 1 for any positive resistors. A divider does not invert, so compare it with a *non-inverting* gate (a buffer), which must turn a valid 0 into a valid 0 and a valid 1 into a valid 1. The same continuity argument gives $f(V_{IL}) \le V_{OL}$ and $f(V_{IH}) \ge V_{OH}$, and the same mean value argument then requires a slope of at least $(V_{OH} - V_{OL})/(V_{IH} - V_{IL})$ somewhere, which is larger than 1 whenever the margins are positive. A slope below 1 everywhere rules this out (Exercise 5(b) gives a direct argument). Gates therefore need an *active* element, one that delivers energy from the supply, which will be the MOSFET.

We shall see in Section 3.9 that an ideal switch used as an inverter has an infinite gain at its threshold: the output jumps. Strictly, Theorem 3.2 does not apply to a jump, because a step is not continuous; the step is the limiting case of an ever steeper curve, and the jump does the work that the steep slope does in the theorem.

## 3.6 Boolean logic, truth tables and combinational gates

Once every signal is a 0 or a 1 we need a mathematics for processing such signals. Agarwal points out that 0 and 1 map naturally onto the logic values *false* and *true*, so we can borrow Boolean logic. A statement such as "if $X$ is true and $Y$ is true then $Z$ is true, otherwise $Z$ is false" is written $Z = X \cdot Y$ (read "$Z$ is $X$ AND $Y$"). A circuit that realises it is an **AND gate**.

### Notation and the basic gates

We use a dot, or no symbol, for AND; a plus sign for OR; a bar over an expression for NOT (inversion). So $\overline{A}$ is "not $A$", $A \cdot B$ or $AB$ is "$A$ and $B$", and $A + B$ is "$A$ or $B$". Do not confuse this plus sign with arithmetic addition: in Boolean algebra $1 + 1 = 1$.

A **truth table** lists the output for every combination of inputs. With two inputs there are $2^2 = 4$ rows:

| A | B | AND | OR | NAND | NOR |
|---|---|-----|----|------|-----|
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

The NAND gate ("not AND") has a little bubble on its output in the circuit symbol: the bubble means inversion. In the lecture's words, the NAND output is high whenever at least one input is low. NOR ("not OR") is the OR gate followed by an inversion. The single-input gate that only inverts is called a **NOT gate** or **inverter**: its table is $\overline{0} = 1$, $\overline{1} = 0$.

A **combinational gate** is a device that (1) obeys the static discipline of Section 3.4 and (2) has an output that depends only on its present inputs. It has no memory: the output is a function of the inputs at that instant and nothing else. The AND gate demonstration of Lecture 4 (Demo 5A) shows this and the noise margin together: two square waves feed an AND gate, noise from a noisy source (a hair dryer, then a chain saw) is added to one input, and the output stays clean until the noise becomes larger than the noise margin, at which point the output "goes berserk".

### How many Boolean functions are there?

A Boolean function of $n$ variables is a table that assigns a 0 or a 1 to each of the $2^n$ input rows. For one variable there are four possibilities, which Homework 3 of the course lists: the constant 0, the identity ($F = A$), the inversion ($F = \overline{A}$) and the constant 1.

> **Theorem 3.3 (counting Boolean functions)**
>
> The number of distinct Boolean functions of $n$ variables is $2^{(2^n)}$.

**Proof.** The truth table has $2^n$ rows, one for each assignment of 0 or 1 to the $n$ inputs (each input has two choices, and the choices are independent). A function is determined by its output column, and each of the $2^n$ entries can independently be 0 or 1. So there are $2 \cdot 2 \cdots 2 = 2^{(2^n)}$ possible output columns, each a different function. ∎

Values: $n = 1$ gives $2^2 = 4$; $n = 2$ gives $2^4 = 16$; $n = 3$ gives $2^8 = 256$; $n = 4$ gives $2^{16} = 65\,536$. The doubly exponential growth is why logic designers do not list truth tables for big circuits; they build large functions from small gates.

### Combining gates

> **Worked example 3.2: a three-gate circuit and its truth table**
>
> Take two NAND-type gates and an inverter connected as follows. Gate 1 is a NAND with inputs $A$ and $B$: its output is $X = \overline{A \cdot B}$. An inverter turns $C$ into $Y = \overline{C}$. Gate 3 is a NAND of $X$ and $Y$: its output is $D = \overline{X \cdot Y}$. (Lecture 5 demonstrates a circuit of this kind: two NANDs and an inverter. The connection used here is our own.)
>
> The output of a NAND is 0 only when both inputs are 1. So $D = 0$ exactly when $X = 1$ and $Y = 1$, that is when $A \cdot B = 0$ and $C = 0$. Hence $D = 1$ exactly when $A \cdot B = 1$ or $C = 1$, that is $D = A \cdot B + C$. Truth table, with rows in the order $(A, B, C) = 000, 001, \ldots, 111$: $D$ = 0, 1, 0, 1, 0, 1, 1, 1. Check row 110: $X = \overline{1 \cdot 1} = 0$ so $D = \overline{0 \cdot Y} = 1$. Check row 100: $X = 1$, $Y = \overline{0} = 1$, $D = \overline{1} = 0$. Both match $A \cdot B + C$ ($1 \cdot 1 + 0 = 1$ and $1 \cdot 0 + 0 = 0$).

The fact used in the algebra, that a NAND of two inverted quantities is an OR, is one of **De Morgan's laws**: $\overline{X \cdot Y} = \overline{X} + \overline{Y}$ and $\overline{X + Y} = \overline{X} \cdot \overline{Y}$. Exercise 3.10 asks you to prove them from a truth table.

## 3.7 From switches to gates

Agarwal builds intuition with plumbing before electronics. A cauldron of water feeds a pipe containing two taps $A$ and $B$ **in series**: water emerges only if $A$ *and* $B$ are open. With the taps **in parallel**, water emerges if $A$ *or* $B$ is open. The same idea in an electrical circuit puts two switches in series with a lamp: it lights only if both are on.

The analogy is useful for structure (series means AND, parallel means OR) but it fails in one way that is important here. Water flows when the path is open; the *voltage* of a node is not something the water analogy represents. In our circuits what matters is the voltage at a node, so we must keep track of what that voltage is when no current flows.

### The ideal switch

An ideal **switch** has two terminals and a control input $c$. If $c = 0$ the terminals are an **open circuit** (no current, any voltage across it). If $c = 1$ they are a **short circuit** (zero voltage across it, any current). Section 3.8 draws its current–voltage plane.

### The first gate: a switch and a resistor

Connect a resistor $R_L$ (the *load* or *pull-up* resistor) between a supply $V_S$ and an output node, and connect the switch between the output node and ground. Lecture 5 writes this supply connection as an arrow labelled $V_S$: it only means "this node is connected to the positive terminal of a source of voltage $V_S$, whose other terminal is ground." Call the output voltage $v_{OUT}$.

- Control $c = 0$: the switch is open. Nothing else is connected to the output node, so no current can flow in the output branch, and by Ohm's law there is no voltage across $R_L$ and $v_{OUT} = V_S$. This is a 1 if $V_S$ is high, for example 5 V. In the divider language of Chapter 1, $R_L$ and an open circuit (infinite resistance) divide $V_S$ so that all of it appears across the open circuit.
- Control $c = 1$: the switch is a short, so $v_{OUT} = 0$ V, a 0.

So $c = 0 \Rightarrow$ output 1 and $c = 1 \Rightarrow$ output 0: this is an **inverter**. A resistor and a switch have made a logic gate.

### Series, parallel and why gates invert

Replace the switch by two switches in series with controls $A$ and $B$. The output is pulled to ground only when *both* switches are on: the output is 0 exactly when $A = B = 1$, which is the NAND table. Replace it instead by two switches in parallel: a path to ground exists when *either* is on, so the output is 0 exactly when $A = 1$ or $B = 1$: the NOR table.

> **Key idea: pull-down networks**
>
> A network of switches between the output node and ground, with a pull-up resistor from the output to the supply, produces the output $Z = \overline{G(A, B, \ldots)}$, where $G$ is the "conducts" function of the network: AND for switches in series, OR for switches in parallel, combined according to how the network is wired. The inversion is built in: when the network does *not* conduct, the resistor pulls the output up.

That is why the natural primitive gates are NAND and NOR. Agarwal's remark is that we do not build AND and OR gates directly, because the basic pattern inverts; to make an AND gate you follow a NAND with an inverter. There is also a more general constraint hidden here. If all the inputs are 0, every switch is open, the network does not conduct and the output is 1. So a single switch network with one pull-up resistor can never produce a function that is 0 when all inputs are 0.

> **Worked example 3.3: reading a network**
>
> The output node is pulled up by $R_L$. Between the output and ground are two branches in parallel: one branch is switch $A$ in series with switch $B$; the other is switch $C$ alone. The network conducts when ($A$ and $B$) or $C$ is true, so the output is $Z = \overline{A \cdot B + C}$. Row $(A, B, C) = (1, 1, 0)$: $A \cdot B = 1$, the branch conducts, $Z = 0$. Row $(0, 1, 0)$: neither branch conducts, $Z = 1$. Row $(0, 0, 1)$: branch $C$ conducts, $Z = 0$. Compare with Worked example 3.2: this is exactly $\overline{D}$.

The whole of the lecture's "inside the digital gate" argument relies on abstraction. After this one construction we stop drawing the supply, the resistor and the ground, and draw a gate symbol; the power connections are implied and, in a chip, are common to every gate.

## 3.8 The MOSFET as a switch: the S model

Nobody sells you a switch that is controlled by a voltage and that you can pack by the billion. What serves is the **MOSFET**, the metal-oxide-semiconductor field-effect transistor. Its details of physical construction are outside this chapter (the course notes treat them in a later section); here we need only its terminal behaviour.

A MOSFET has three terminals: the **gate** G, the **drain** D and the **source** S. We use these variables:

- $v_{GS}$: voltage from the gate to the source. This is the control.
- $v_{DS}$: voltage from the drain to the source.
- $i_{DS}$: current entering the drain and leaving through the source.
- $i_G$: current entering the gate.

In the 6.002 abstraction, $i_G = 0$ always: the gate draws no current, so a gate's control input never loads the circuit that drives it. (In a real device there is a small leakage; we ignore it.) Because $i_G = 0$, the current in at D equals the current out at S, and we can speak of the single current $i_{DS}$.

The **switch model**, or **S model**, says: there is a **threshold voltage** $V_T$ such that

- if $v_{GS} \ge V_T$, the drain and source are connected by a short circuit;
- if $v_{GS} < V_T$, they are an open circuit and $i_{DS} = 0$.

Agarwal's mnemonic is pressure: if $v_{GS}$ is greater than $V_T$ there is a lot of pressure on the switch and it turns on. The current–voltage plane of the S model has $v_{DS}$ on the horizontal axis and $i_{DS}$ on the vertical axis. For $v_{GS} < V_T$ the curve is the horizontal axis: $i_{DS} = 0$ for every $v_{DS}$. For $v_{GS} \ge V_T$ it is the vertical axis: $v_{DS} = 0$ for every $i_{DS}$.

<!-- visual:f3-3 -->

Demo 6 in the course shows these curves on an oscilloscope: with the gate held well above threshold the drain-to-source curve is a vertical line, and with the gate below threshold it falls to a horizontal line (this demo is run with a gate voltage of about 5 V for the S model; the demo sheet warns not to exceed 5 V because it would damage the device). In Lab 1 you can measure $V_T$ of a real transistor (a 2N7000) by raising $v_{GS}$ from 0 V until the drain voltage in a pull-up circuit starts to fall.

Real transistors are not ideal switches: their drain-to-source relationship rolls over smoothly, and the S model cannot represent the saturation region that a more accurate model will capture later in the course. For the digital abstraction, however, an on/off model is enough.

## 3.9 The inverter with the S model: transfer curve and static discipline

Replace the ideal switch in the inverter of Section 3.7 with a MOSFET whose source is grounded, gate is the input $v_{IN}$, and drain is the output node. Then $v_{GS} = v_{IN}$ and $v_{DS} = v_{OUT}$. With the S model:

$$
v_{OUT} = \begin{cases} V_S & v_{IN} < V_T \\ 0 & v_{IN} \ge V_T \end{cases}
$$

For the lecture's numbers $V_S = 5$ V and $V_T = 1$ V this transfer curve is a step: 5 V up to 1 V, then 0 V. The step is the infinite gain of Theorem 3.2 concentrated at one input voltage. Demo 7 of the course shows the corresponding waveforms on a bench inverter: a 5 V square wave goes in and an inverted square wave comes out.

> **Result 3.4 (which thresholds suit an S-model inverter)**
>
> The S-model inverter with supply $V_S$ and threshold $V_T$ satisfies the static discipline for thresholds $V_{OL} < V_{IL} < V_{IH} < V_{OH}$ (ordered as in Section 3.4, with $V_{OH} > 0$) if and only if $V_{IL} \le V_T \le V_{IH}$, $V_{OL} \ge 0$ and $V_{OH} \le V_S$.

*Reason.* A valid 0 input is any $v_{IN} < V_{IL}$; the inverter must output a valid 1, which requires the MOSFET to be off for every such input (otherwise the output is 0 V, not at least $V_{OH}$): all $v_{IN} < V_{IL}$ must satisfy $v_{IN} < V_T$, so $V_{IL} \le V_T$. A valid 1 input is any $v_{IN} > V_{IH}$, and the MOSFET must be on: $v_{IN} \ge V_T$ for all those, which requires $V_{IH} \ge V_T$. The output is either $V_S$, which must be at least $V_{OH}$, or 0 V, which must be at most $V_{OL}$.

> **Worked example 3.4: the T1000 laptop**
>
> The inverter has $V_S = 5$ V and $V_T = 1$ V. The lecture asks whether it qualifies for a laptop that needs $V_{OL} = 0.5$, $V_{IL} = 0.9$, $V_{IH} = 4.1$, $V_{OH} = 4.5$ (volts). Test the three conditions: $0.9 \le 1 \le 4.1$ yes; $0.5 \ge 0$ yes; $4.5 \le 5$ yes. It qualifies, with margins $NM_L = 0.9 - 0.5 = 0.4$ V and $NM_H = 4.5 - 4.1 = 0.4$ V.
>
> The lecture's slide then tests two more threshold sets with the same inverter.
>
> Set A: $V_{OL} = 0.2$, $V_{IL} = 0.5$, $V_{IH} = 4.5$, $V_{OH} = 4.8$. Conditions: $0.5 \le 1 \le 4.5$ yes, $0.2 \ge 0$, $4.8 \le 5$: **satisfied**, with $NM_L = 0.3$ V and $NM_H = 0.3$ V.
>
> Set B: $V_{OL} = 0.5$, $V_{IL} = 1.5$, $V_{IH} = 3.5$, $V_{OH} = 4.5$. Here $V_{IL} = 1.5 > V_T = 1$, so **not satisfied**. A concrete failing input: $v_{IN} = 1.2$ V is below $V_{IL}$, so it is a valid 0, and the inverter should output a valid 1 (at least 4.5 V). But $1.2 \ge V_T$, the MOSFET is on, and the output is 0 V.

For the S-model inverter, Result 3.4 gives $NM_L = V_{IL} - V_{OL} \le V_T - 0 = V_T$ and $NM_H = V_{OH} - V_{IH} \le V_S - V_T$. So the sum of the two margins is less than $V_S$ (strictly less, because $V_{IL} < V_{IH}$ means the two bounds cannot both be reached). The two *upper bounds* $V_T$ and $V_S - V_T$ are equal only if $V_T = V_S/2$. That does not mean the margins themselves must be unequal otherwise: the T1000 thresholds above give equal margins of 0.4 V with $V_T = 1$ V. It means that the largest margin available on the low side, $V_T$, and on the high side, $V_S - V_T$, differ: with a threshold of 1 V on a 5 V supply the high-side margin can approach 4 V, four times the 1 V ceiling on the low side, so the best *equal* margins are limited by the low side. A real device's $V_T$ is a property of its construction, not a free parameter, so the designer works with the margins that $V_T$ and $V_S$ allow.

The next section makes the switch more realistic and shows that the *output low* voltage cannot be exactly 0.

<!-- visual:i3-1 -->

The interactive above lets you set the four thresholds, a noise amplitude and a bit pattern, and watch which bits survive. Try pushing the noise amplitude exactly to a margin, and notice that the guarantee of Theorem 3.1 stops there.

## 3.10 The switch-resistor (SR) model

A real MOSFET, even when fully on, does not behave as a perfect short circuit. It has a small resistance between the drain and the source. The **switch-resistor model**, or **SR model**, is the S model with that resistance included:

- if $v_{GS} < V_T$: an open circuit, $i_{DS} = 0$;
- if $v_{GS} \ge V_T$: a resistor $R_{ON}$ between the drain and the source, $v_{DS} = R_{ON}\, i_{DS}$.

On the $v_{DS}$–$i_{DS}$ plane the on-state curve is no longer the vertical axis but a straight line of slope $1/R_{ON}$ through the origin. The lecture slide gives $R_{ON} = 5\ \text{k}\Omega$ as a typical example, but the value depends on the device; Lab 1 asks you to measure $R_{DS(on)}$ of a 2N7000 with an ohmmeter at $v_{GS} = 5$ V. Demo 6 shows both: setting the gate voltage well above $V_T$ gives the short-circuit line, and a gate voltage only slightly above gives a sloped, resistor-like line.

<!-- visual:f3-4 -->

### The inverter with the SR model

Use the SR model in the pull-up inverter of Section 3.7.

- $v_{IN} < V_T$: the MOSFET is off. Because $i_G = 0$, nothing else is connected to the output node, no current flows in $R_L$, and $v_{OUT} = V_S$ exactly.
- $v_{IN} \ge V_T$: the MOSFET is the resistor $R_{ON}$. Now $R_L$ and $R_{ON}$ are in series across $V_S$, and the output is the voltage across $R_{ON}$, by the divider of Chapter 1:

$$
v_{OUT} = V_S\,\frac{R_{ON}}{R_L + R_{ON}} .
$$

The low output is no longer 0 V but a small positive voltage. The static discipline demands that it be at most $V_{OL}$:

$$
V_S\,\frac{R_{ON}}{R_L + R_{ON}} \le V_{OL}.
$$

Solve for $R_L$, step by step. Multiply both sides by the positive number $R_L + R_{ON}$:
$$
V_S R_{ON} \le V_{OL} R_L + V_{OL} R_{ON}.
$$
Move the $R_{ON}$ terms to one side and divide by $V_{OL} > 0$:
$$
R_L \ge R_{ON}\,\frac{V_S - V_{OL}}{V_{OL}} = R_{ON}\left(\frac{V_S}{V_{OL}} - 1\right).
$$

> **Key idea: logic levels from a resistor ratio**
>
> The output voltages of an SR gate are fixed by *ratios of resistances*. The high level is the supply, $V_{OH} \le V_S$. The low level is a divider ratio and it is made small by making the pull-up resistor $R_L$ much larger than $R_{ON}$. The input conditions of the S model still hold: $V_{IL} \le V_T \le V_{IH}$.

> **Worked example 3.5: sizing the pull-up resistor**
>
> A 5 V inverter has $R_{ON} = 1\ \text{k}\Omega$ and must obey $V_{OL} = 0.5$ V. The inequality gives $R_L \ge 1\ \text{k}\Omega \times (5/0.5 - 1) = 9\ \text{k}\Omega$. Choose $R_L = 10\ \text{k}\Omega$. The low output is $5 \times \dfrac{1}{11} = 0.4545$ V. Check by the other direction: with $R_L = 9$ k$\Omega$ it is $5 \times 1/10 = 0.5$ V exactly, the limit. With $R_L = 10$ k$\Omega$ the low output sits $0.5 - 0.4545 = 0.0455$ V under its limit.
>
> A hypothetical bench version: with Lab 1's 1 k$\Omega$ pull-up and an on-resistance of a few ohms (say $R_{ON} = 4\ \Omega$, our own illustrative figure), the low output is $5 \times 4/1004 = 0.0199$ V, about 20 mV, a very good 0.

## 3.11 Designing gates: inverter, NAND and NOR

The SR model lets us compute the output of a pull-down network for every input combination. Replace each conducting MOSFET by $R_{ON}$ and each off MOSFET by an open circuit; the output node then sees $R_L$ to $V_S$ and the equivalent resistance $R_{pd}$ of the conducting path(s) to ground:

$$
v_{OUT} = V_S\,\frac{R_{pd}}{R_L + R_{pd}} \quad\text{if a path conducts},\qquad v_{OUT} = V_S \quad\text{if none does}.
$$

Series resistors add, parallel ones combine as in Chapter 2. Here are the three gates for $V_S = 5$ V, $R_{ON} = 1$ k$\Omega$ and $R_L = 20$ k$\Omega$, the values drawn in Figure 3.4:

| Gate | Inputs ($A$, $B$) | Conducting path to ground | $R_{pd}$ | $v_{OUT}$ |
|------|-------------------|---------------------------|----------|-----------|
| Inverter | $A = 0$ | none | open | 5 V |
| Inverter | $A = 1$ | one MOSFET | $R_{ON}$ | $5 \cdot 1/21 = 0.2381$ V |
| NAND | any input 0 | broken series chain | open | 5 V |
| NAND | $A = B = 1$ | two MOSFETs in series | $2R_{ON}$ | $5 \cdot 2/22 = 0.4545$ V |
| NOR | $A = B = 0$ | none | open | 5 V |
| NOR | exactly one input 1 | one MOSFET | $R_{ON}$ | $5 \cdot 1/21 = 0.2381$ V |
| NOR | $A = B = 1$ | two in parallel | $R_{ON}/2$ | $5 \cdot 0.5/20.5 = 0.1220$ V |

The truth tables are NAND and NOR as expected, now with real voltages for the logical 0s and 1s.

### The worst case sets the design

The static discipline must hold for *every* valid input combination, so the relevant low output is the **largest** of the possible 0 voltages. That is the one with the largest $R_{pd}$ among conducting cases:

- Inverter: $R_{pd} = R_{ON}$, so $R_L \ge R_{ON}(V_S/V_{OL} - 1)$.
- $N$-input NAND: the only conducting case has $N$ MOSFETs in series, $R_{pd} = N R_{ON}$, so $R_L \ge N R_{ON}(V_S/V_{OL} - 1)$.
- $N$-input NOR: the worst case is exactly one input high, $R_{pd} = R_{ON}$; more inputs high only lowers $R_{pd}$. So $R_L \ge R_{ON}(V_S/V_{OL} - 1)$, as for the inverter.

A NAND with $N$ inputs therefore needs a pull-up $N$ times larger than a NOR or an inverter in the same family. Take the numbers of Worked example 3.5: the inverter needs $R_L \ge 9$ k$\Omega$, a two-input NAND $R_L \ge 18$ k$\Omega$, a two-input NOR $R_L \ge 9$ k$\Omega$. With the 10 k$\Omega$ resistor chosen for the inverter, the NAND would give a worst-case low output of $5 \times 2/12 = 0.8333$ V, which violates $V_{OL} = 0.5$ V.

### A complete procedure

> **Key idea: designing an SR logic gate**
>
> 1. Write the logic function and its pull-down network: series for AND, parallel for OR, and remember that the output is the inverse of the network function.
> 2. List every input combination for which the network conducts and find $R_{pd}$ for each. Take the largest.
> 3. Check the output conditions: $V_{OH} \le V_S$ and $V_S R_{pd}^{\max}/(R_L + R_{pd}^{\max}) \le V_{OL}$.
> 4. Check the input conditions: $V_{IL} \le V_T \le V_{IH}$.
> 5. Compute the margins $NM_L = V_{IL} - V_{OL}$ and $NM_H = V_{OH} - V_{IH}$.

> **Worked example 3.6: can the supply be lowered? (Spring 2007 Quiz 1)**
>
> A two-input NOR gate has $R_L = 10$ k$\Omega$ and MOSFETs with $R_{ON} = 2$ k$\Omega$ and $V_T = 2$ V. The static discipline has $V_{OL} = 1$ V, $V_{IL} = 1.9$ V, $V_{IH} = 3$ V, $V_{OH} = 4.5$ V. The designers consider lowering $V_S$ from 5 V to 4 V to save power. Is that allowed?
>
> *At 5 V.* Input conditions: $1.9 \le 2 \le 3$, satisfied. High output: $V_S = 5 \ge 4.5$, satisfied. Low output, worst case one input on: $5 \times 2/12 = 0.8333$ V $\le 1$ V, satisfied. The gate obeys the static discipline.
>
> *At 4 V.* The high output is $V_S = 4$ V, which is **below** $V_{OH} = 4.5$ V: the discipline is violated on the high side. (The low side is still fine: $4 \times 2/12 = 0.667$ V. The MOSFETs still turn on, because valid 1 inputs are at least $V_{IH} = 3$ V and $3 \ge V_T$.) The answer is "no, because the gate will not meet the $V_{OH}$ part".
>
> *The allowed supplies.* Put the two output inequalities together: $V_S \ge 4.5$ and $V_S \times 2/12 \le 1$, that is $V_S \le 6$. The supply may be anywhere in $[4.5, 6]$ V.

We have used the gate's static behaviour only. The lab of this unit builds the NOT, NAND and NOR gates with 1 k$\Omega$ pull-ups and a 5 V supply, measures $V_{OL}$ for every input combination, and wires the gates into a small combinational circuit to confirm its truth table.

## 3.12 Static power dissipation

Every pull-up gate conducts current from the supply to ground through $R_L$ whenever its output is low. This power is dissipated whatever the gate is doing, hence the name *static* power. The lecture on power calls it the "standby power", the static power consumed while the switch is on and current flows from the supply through $R_L$ to ground.

For the inverter with the SR model: while $v_{IN}$ is high the supply sees $R_L + R_{ON}$ in series, so the current and power are
$$
i = \frac{V_S}{R_L + R_{ON}}, \qquad P_{\text{low}} = V_S\, i = \frac{V_S^2}{R_L + R_{ON}} .
$$
While $v_{IN}$ is low, no current flows (since $i_G = 0$ and the MOSFET is off) and the power is zero. The energy dissipated in a time $t$ at constant power is $E = P\,t$. If the input is high for a fraction $D$ of the time, the average power is $D\,P_{\text{low}}$.

> **Worked example 3.7: power of an inverter**
>
> $V_S = 5$ V, $R_L = 10$ k$\Omega$, $R_{ON} = 1$ k$\Omega$. While the output is low, $P_{\text{low}} = 25/11\,000 = 2.2727$ mW. The resistor $R_L$ dissipates $i^2 R_L = (5/11\,000)^2 \times 10\,000 = 2.0661$ mW and the MOSFET $i^2 R_{ON} = 0.2066$ mW; the sum is 2.2727 mW, the power the supply delivers.
>
> If the input is high half the time, the average power is $0.5 \times 2.2727 = 1.1364$ mW, and in one hour the energy is $1.1364\ \text{mW} \times 3600\ \text{s} = 4.09$ J.
>
> For a two-input NAND with the same resistors, with both inputs high the path is $2R_{ON}$ and the power is $25/(10\,000 + 2000) = 2.083$ mW.

*Beyond the course.* A chip with a million such inverters, each low half the time, would draw $10^6 \times 1.1364\ \text{mW} \approx 1.1$ kW. This simple pull-up gate is far too hungry to scale to millions of gates. The remark is ours and is not a quotation from the lecture, but it motivates later gate designs in the course in which the resistor is replaced by a complementary device that conducts only when the other is off.

The lecture on power also adds a *dynamic* term, the energy needed to charge a capacitor that models the next gate's input and the wire, and it analyses it with switches and a capacitor. We do not need it in this chapter; the model here has no capacitance, so the only power is the static power computed above.

<!-- visual:i3-2 -->

The second interactive lets you pick a gate and its resistors, and shows the worst-case low output, whether each part of the static discipline is met, the minimum $R_L$, and the static power. Start from the default (an inverter with $R_L = 10$ k$\Omega$) and switch to a NAND: the discipline fails until you raise $R_L$.

## 3.13 Exercises

1. **(Concept and computation)** Two analog readings, 3.9 V and 3.8 V, are sent over a wire that adds a noise voltage of at most $\pm 0.15$ V. (a) Find the interval of voltages the receiver may see for each, and the interval on which they overlap. (b) What is the smallest noise bound at which the two messages can first be confused? (c) The same wire carries a digital signal of 0 V and 5 V with a single 2.5 V threshold. Show that the same noise cannot cause an error. Show that every noise bound below 2.5 V is safe and that a bound of 2.5 V is not.
2. **(Computation)** A logic family has $V_{OL} = 0.4$ V, $V_{IL} = 1.1$ V, $V_{IH} = 3.6$ V, $V_{OH} = 4.4$ V. (a) Find $NM_L$, $NM_H$ and the width of the forbidden region, and verify that the output swing equals the sum of the three. (b) A 1 is sent at the worst legal level. What is the received voltage for noise $-0.7$ V and for noise $-0.8$ V, and what does Theorem 3.1 say about each? (c) What noise bound is guaranteed harmless for both kinds of signal?
3. **(Concept)** Three proposed thresholds are P: $(V_{OL}, V_{IL}, V_{IH}, V_{OH}) = (0.3, 0.8, 4.0, 4.6)$; Q: $(0.5, 0.5, 4.5, 4.5)$; R: $(0.8, 0.6, 3.9, 4.5)$, all in volts. For each compute $NM_L$ and $NM_H$ and say whether it is a usable static discipline.
4. **(Proof)** A sender is only known to obey $V_{OL}$ and $V_{OH}$ and a receiver only to obey $V_{IL}$ and $V_{IH}$. Prove that if a sent 0 has noise $v_n < NM_L$ added, the receiver sees a valid 0, and show with an example that a noise equal to $NM_L$ is not covered by the guarantee.
5. **(Proof and computation)** (a) For a smooth decreasing inverter curve obeying the static discipline of Exercise 2, find the lower bound on the largest slope magnitude given by Theorem 3.2. (b) Show that a passive circuit with $v_{OUT} = k\,v_{IN}$ and $0 < k \le 1$ cannot be a non-inverting buffer that obeys the static discipline with positive margins (a valid 1 in must give a valid 1 out). (c) Prove that if $V_{OH} - V_{OL} \le V_{IH} - V_{IL}$ then $NM_H + NM_L \le 0$.
6. **(Computation)** An S-model inverter has $V_S = 5$ V and $V_T = 1.4$ V. For each threshold set decide whether it obeys the static discipline; if not, give an input voltage that breaks it. Set a: $(0.3, 1.2, 3.8, 4.7)$; set b: $(0.5, 1.6, 3.5, 4.5)$; set c: $(0.2, 1.0, 1.3, 4.8)$ (order $V_{OL}, V_{IL}, V_{IH}, V_{OH}$). For set a, find $NM_L$ and $NM_H$.
7. **(Proof and counting)** (Adapted from Homework 3.) (a) How many Boolean functions of 3 variables are there, and of 4? (b) Of the 16 functions of two variables, how many depend on both inputs, meaning that changing $A$ alone changes the output for some $B$ and changing $B$ alone changes it for some $A$? (c) Prove your answer to (b).
8. **(Computation)** A NAND gate with inputs $A$, $B$ feeds one input of a NOR gate whose other input is $C$. Write the output $Z$ in terms of $A$, $B$, $C$, give its truth table, and simplify the expression.
9. **(Design)** (Adapted from the Spring 2007 final exam.) $A$ and $B$ are one-bit numbers. Design a circuit from inverters, NAND gates and NOR gates whose output $Z$ is the arithmetic sum of $A$ and $B$ *saturated at 1* (if the sum is 2, output 1). Give two designs and count their gates.
10. **(Proof)** (a) Prove De Morgan's laws by truth table. (b) Show that NOT, AND and OR can each be built using only NAND gates, and count the NAND gates for each.
11. **(Computation)** A pull-down network has two branches in parallel; each branch is two MOSFETs in series, with inputs $(A, B)$ and $(C, D)$. (a) Write the output function $Z$ and count the input combinations (out of 16) for which $Z = 1$. (b) With the SR model, $V_S = 5$ V, $R_{ON} = 2$ k$\Omega$ and $R_L = 12$ k$\Omega$, find the low output voltage when exactly one branch conducts and when both do. (c) Find the smallest $R_L$ that guarantees $V_{OL} = 0.5$ V.
12. **(Computation)** A family has $V_S = 3.3$ V and $R_{ON} = 500\ \Omega$, and must obey $V_{OL} = 0.4$ V. (a) What is the smallest $R_L$ for an inverter, for a 3-input NOR and for a 3-input NAND? (b) For an inverter with $R_L = 4.7$ k$\Omega$, what is the low output voltage and the static power while the output is low? (c) Verify that a 3-input NAND with its minimum $R_L$ gives exactly 0.4 V.
13. **(Application)** (Adapted from Spring 2007 Quiz 1, with new numbers.) A 2-input NOR gate has $R_L = 8$ k$\Omega$, $R_{ON} = 1.5$ k$\Omega$ and $V_T = 1.5$ V, and the static discipline has $V_{OL} = 0.8$ V, $V_{IL} = 1.4$ V, $V_{IH} = 2.6$ V, $V_{OH} = 4.0$ V. (a) Check the input conditions. (b) Find the range of supply voltages for which the gate obeys the static discipline. (c) Does a 3.3 V supply work? (d) If the same parts were wired as a 2-input NAND, would any supply voltage work? What $R_L$ would the NAND need at $V_S = 4.5$ V?
14. **(Application)** (The setup is that of Fall 2006 Quiz 1, Problem 3; the numbers and questions are new.) Extend the SR model, as that quiz does, so that a MOSFET also has a finite gate-source resistance $R_G$ between its gate and source. (This drops the assumption $i_G = 0$ of Section 3.8: the gate now draws a current $v_{GS}/R_G$.) An inverter with pull-up $R_{PU} = 10$ k$\Omega$, $R_{ON} = 1$ k$\Omega$, $V_S = 5$ V drives $N$ identical inverters whose gates each present $R_G = 1$ M$\Omega$ to ground. The discipline has $V_{OL} = 0.5$ V and $V_{OH} = 4.5$ V. (a) Write the high and low output voltages as functions of $N$. (b) Find the largest $N$ for which the first inverter still obeys the discipline.
15. **(Application)** (Beyond the course.) A pull-up inverter with $V_S = 3.3$ V, $R_L = 20$ k$\Omega$ and $R_{ON} = 1$ k$\Omega$ is low half the time. (a) What is its average static power? (b) How much power would $10^6$ such gates draw? (c) How many gates fit in a 1 W static-power budget?
16. **(Concept)** True or false, with a reason. (a) A receiver is allowed to treat a voltage in the forbidden region in any way it likes. (b) If an SR inverter obeys a static discipline at $V_S = 5$ V, it still obeys it at $V_S = 6$ V with the same resistors, where $R_L = 10$ k$\Omega$, $R_{ON} = 1$ k$\Omega$ and $V_{OL} = 0.5$ V. (c) A single pull-down network with one pull-up resistor can implement a 2-input AND gate. (d) A NAND gate's truth table has more 1s than an AND gate's.
17. **(Derivation)** (Based on Homework 3, Problem 3.2, with a new curve.) An inverter has the transfer curve $v_{OUT} = 4$ V for $0 \le v_{IN} \le 1$ V, then falls linearly to 0 V at $v_{IN} = 3$ V, and stays at 0 V for $v_{IN} \ge 3$ V. Choose $V_{OL}$, $V_{IL}$, $V_{IH}$, $V_{OH}$ so that $NM_H = NM_L$ is as large as possible, and find that margin. (Use the convention that a valid 0 is $v_{IN} \le V_{IL}$ and a valid 1 is $v_{IN} \ge V_{IH}$, and the outputs obey $\ge V_{OH}$ and $\le V_{OL}$.)

### Solutions

> **Solution 3.1**
>
> (a) Sent 3.9 V arrives in $[3.9 - 0.15,\ 3.9 + 0.15] = [3.75, 4.05]$ V. Sent 3.8 V arrives in $[3.65, 3.95]$ V. They overlap on $[3.75, 3.95]$ V, a width of 0.2 V. Any reading there could have been either message.
>
> (b) With a noise bound $\delta$ the two intervals are $[3.9 - \delta, 3.9 + \delta]$ and $[3.8 - \delta, 3.8 + \delta]$. They first touch when $3.9 - \delta = 3.8 + \delta$, i.e. $\delta = 0.05$ V (half the 0.1 V gap). For $\delta > 0.05$ V they overlap.
>
> (c) A sent 0 arrives in $[-0.15, 0.15]$ V, below 2.5 V; a sent 5 V arrives in $[4.85, 5.15]$ V, above 2.5 V. No error. For a bound $\delta < 2.5$ V a sent 0 arrives at most at $\delta < 2.5$ V and a sent 5 V at least at $5 - \delta > 2.5$ V, so every reading is on the correct side of the threshold. For $\delta = 2.5$ V a noise of $-2.5$ V on a sent 1 (or $+2.5$ V on a sent 0) lands exactly on the 2.5 V threshold, which the receiver cannot decide. So the safe bounds are exactly those below 2.5 V; there is no largest safe bound, but 2.5 V is the dividing line. That is 50 times the 0.05 V that began to confuse the analog readings.

> **Solution 3.2**
>
> (a) $NM_L = V_{IL} - V_{OL} = 1.1 - 0.4 = 0.7$ V and $NM_H = V_{OH} - V_{IH} = 4.4 - 3.6 = 0.8$ V. The forbidden region has width $V_{IH} - V_{IL} = 3.6 - 1.1 = 2.5$ V. Swing: $V_{OH} - V_{OL} = 4.0$ V, and $0.8 + 2.5 + 0.7 = 4.0$ V.
>
> (b) A worst-case 1 is 4.4 V. With noise $-0.7$ V it arrives at 3.7 V, above $V_{IH} = 3.6$ V: a valid 1. With noise $-0.8$ V it arrives at exactly 3.6 V; Theorem 3.1 requires $v_n > -NM_H = -0.8$ V, so this case is not covered (the receiver is not obliged to read 3.6 V as a 1).
>
> (c) The guarantee for 1s covers noise above $-0.8$ V and the guarantee for 0s covers noise below $+0.7$ V. A symmetric bound $|v_n| < 0.7$ V is therefore harmless for both: it is the smaller of the two margins.

> **Solution 3.3**
>
> P: $NM_L = 0.8 - 0.3 = 0.5$ V, $NM_H = 4.6 - 4.0 = 0.6$ V. Both positive, thresholds in increasing order: usable.
>
> Q: $NM_L = 0.5 - 0.5 = 0$ and $NM_H = 4.5 - 4.5 = 0$. There is no margin at all (and $V_{OL} = V_{IL}$ breaks the strict ordering): not usable, as in the zero-margin scheme of Section 3.3.
>
> R: $NM_L = 0.6 - 0.8 = -0.2$ V is negative: a gate sending a legal 0 of 0.8 V is sending a voltage above $V_{IL}$, which a receiver need not read as a 0. $NM_H = 4.5 - 3.9 = 0.6$ V is fine, but one negative margin is enough to make it unusable.

> **Solution 3.4**
>
> Let the sender send a 0 at $v \le V_{OL}$ and let $v_n < NM_L = V_{IL} - V_{OL}$. Then $v + v_n < V_{OL} + (V_{IL} - V_{OL}) = V_{IL}$. The received voltage is below $V_{IL}$, a valid 0. For the sharpness, take $V_{OL} = 0.4$, $V_{IL} = 1.1$ ($NM_L = 0.7$) and a sender that sends exactly 0.4 V. Noise $+0.7$ V gives 1.1 V, which is not below $V_{IL}$: the receiver is not required to read it as a 0. So the strict inequality cannot be relaxed.

> **Solution 3.5**
>
> (a) The bound is $(V_{OH} - V_{OL})/(V_{IH} - V_{IL}) = (4.4 - 0.4)/(3.6 - 1.1) = 4.0/2.5 = 1.6$.
>
> (b) Take a valid 1 input just above $V_{IH}$, say $v_{IN} = V_{IH} + \epsilon$ with a tiny $\epsilon > 0$. Because $k \le 1$ and the input is positive (all the thresholds lie on a 0 to 5 V axis, so $V_{IH} > 0$), the output is $k(V_{IH} + \epsilon) \le V_{IH} + \epsilon$. Since $NM_H = V_{OH} - V_{IH} > 0$, choosing $\epsilon < NM_H$ makes this output smaller than $V_{OH}$, so it is not a valid 1. Hence a divider (slope at most 1 everywhere) cannot meet the discipline; positive margins need a slope above 1 somewhere, as the buffer version of the Theorem 3.2 argument in Section 3.5 says.
>
> (c) Using $V_{OH} - V_{OL} = NM_H + (V_{IH} - V_{IL}) + NM_L$, the hypothesis $V_{OH} - V_{OL} \le V_{IH} - V_{IL}$ gives $NM_H + NM_L \le 0$ by subtracting $V_{IH} - V_{IL}$ from both sides.

> **Solution 3.6**
>
> Test $V_{IL} \le V_T \le V_{IH}$ with $V_T = 1.4$, and $V_{OL} \ge 0$, $V_{OH} \le 5$.
>
> Set a: $1.2 \le 1.4 \le 3.8$, $0.3 \ge 0$, $4.7 \le 5$: obeys. $NM_L = 1.2 - 0.3 = 0.9$ V and $NM_H = 4.7 - 3.8 = 0.9$ V.
>
> Set b: $V_{IL} = 1.6 > 1.4$: fails. Input $v_{IN} = 1.5$ V is a valid 0 (below 1.6) but is above $V_T$, so the MOSFET is on and the output is 0 V, not at least 4.5 V.
>
> Set c: $V_{IH} = 1.3 < 1.4$: fails. Input $v_{IN} = 1.35$ V is a valid 1 (above 1.3) but is below $V_T$, so the MOSFET is off and the output is 5 V, not at most $V_{OL} = 0.2$ V.

> **Solution 3.7**
>
> (a) By Theorem 3.3, $2^{(2^3)} = 2^8 = 256$ and $2^{(2^4)} = 2^{16} = 65\,536$.
>
> (b) Ten.
>
> (c) A function of $A$ and $B$ is independent of $B$ if $F(A, 0) = F(A, 1)$ for both $A$: then it is determined by two bits, $F(0, \cdot)$ and $F(1, \cdot)$, so there are $2^2 = 4$ such functions (0, 1, $A$, $\overline{A}$). Similarly 4 are independent of $A$. The functions independent of both are the two constants. By inclusion–exclusion, $4 + 4 - 2 = 6$ functions fail to depend on both inputs, so $16 - 6 = 10$ depend on both. They are AND, OR, NAND, NOR, XOR, XNOR, $A\overline{B}$, $\overline{A}B$, $A + \overline{B}$ and $\overline{A} + B$.

> **Solution 3.8**
>
> Let $X = \overline{A \cdot B}$. Then $Z = \overline{X + C}$. By De Morgan, $Z = \overline{X} \cdot \overline{C} = A \cdot B \cdot \overline{C}$.
>
> Truth table over $(A, B, C)$ = 000 to 111: $Z$ = 0, 0, 0, 0, 0, 0, 1, 0. Only row $(1, 1, 0)$ gives 1: $X = \overline{1} = 0$, $C = 0$, so $Z = \overline{0 + 0} = 1$. Check row $(1, 1, 1)$: $Z = \overline{0 + 1} = 0$. Check row $(0, 1, 0)$: $X = 1$, $Z = \overline{1 + 0} = 0$.

> **Solution 3.9**
>
> The table is $(A, B) \to Z$: $(0,0) \to 0$, $(0,1) \to 1$, $(1,0) \to 1$, $(1,1) \to 1$ (sum 2 saturated to 1). That is $Z = A + B$, the OR function.
>
> Design 1: a NOR gate followed by an inverter, $Z = \overline{\overline{A + B}} = A + B$. Two gates.
>
> Design 2: two inverters and a NAND, $Z = \overline{\overline{A} \cdot \overline{B}} = A + B$ by De Morgan. Three gates.
>
> Check Design 1 on $(1, 1)$: NOR gives 0, the inverter gives 1. Check on $(0, 0)$: NOR gives 1, the inverter gives 0.

> **Solution 3.10**
>
> (a) Truth table for $X, Y$ in 00, 01, 10, 11: $\overline{X \cdot Y}$ = 1, 1, 1, 0; $\overline{X} + \overline{Y}$ = 1, 1, 1, 0. Equal. And $\overline{X + Y}$ = 1, 0, 0, 0; $\overline{X} \cdot \overline{Y}$ = 1, 0, 0, 0. Equal.
>
> (b) NOT: tie both inputs of a NAND together, $\overline{A \cdot A} = \overline{A}$ (1 gate). AND: a NAND followed by that NOT, $\overline{\overline{A \cdot B}} = A \cdot B$ (2 gates). OR: $A + B = \overline{\overline{A} \cdot \overline{B}}$, a NAND of two NOT gates (3 gates).

> **Solution 3.11**
>
> (a) The network conducts when $AB + CD = 1$, so $Z = \overline{AB + CD}$. $Z = 1$ needs $AB = 0$ and $CD = 0$. Three of the four $(A, B)$ pairs give $AB = 0$, and likewise for $(C, D)$, so $3 \times 3 = 9$ of 16 combinations.
>
> (b) One branch conducting: $R_{pd} = 2R_{ON} = 4$ k$\Omega$, $v_{OUT} = 5 \times 4/16 = 1.25$ V. Both branches: two 4 k$\Omega$ in parallel $= 2$ k$\Omega$, $v_{OUT} = 5 \times 2/14 = 0.7143$ V.
>
> (c) The worst case is $R_{pd} = 4$ k$\Omega$. We need $R_L \ge R_{pd}(V_S/V_{OL} - 1) = 4 \times (10 - 1) = 36$ k$\Omega$. Check: $5 \times 4/40 = 0.5$ V.

> **Solution 3.12**
>
> (a) $V_S/V_{OL} - 1 = 3.3/0.4 - 1 = 7.25$. Inverter: $R_L \ge 500 \times 7.25 = 3625\ \Omega$. NOR (worst case one input on): the same, 3625 $\Omega$. 3-input NAND ($3R_{ON} = 1500\ \Omega$): $R_L \ge 1500 \times 7.25 = 10\,875\ \Omega$.
>
> (b) $v_{OUT} = 3.3 \times 500/(4700 + 500) = 1650/5200 = 0.3173$ V. Static power $= 3.3^2/5200 = 10.89/5200 = 2.094$ mW.
>
> (c) $v_{OUT} = 3.3 \times 1500/(10\,875 + 1500) = 4950/12\,375 = 0.4$ V.

> **Solution 3.13**
>
> (a) $V_{IL} = 1.4 \le V_T = 1.5 \le V_{IH} = 2.6$: satisfied.
>
> (b) High output: $V_S \ge V_{OH} = 4.0$ V. Low output, worst case one input on: $V_S \times 1.5/9.5 \le 0.8$, so $V_S \le 0.8 \times 9.5/1.5 = 5.0667$ V. The range is $4.0 \le V_S \le 5.0667$ V. (Check at 4.5 V: $4.5 \times 1.5/9.5 = 0.7105$ V $\le 0.8$.)
>
> (c) At 3.3 V the high output is 3.3 V, below 4.0 V: no.
>
> (d) A NAND has worst-case $R_{pd} = 2R_{ON} = 3$ k$\Omega$ and needs $V_S \times 3/11 \le 0.8$, so $V_S \le 2.933$ V, while the high output needs $V_S \ge 4.0$ V. The two conditions contradict each other: no supply works. At $V_S = 4.5$ V the NAND needs $R_L \ge 3 \times (4.5/0.8 - 1) = 3 \times 4.625 = 13.875$ k$\Omega$.

> **Solution 3.14**
>
> (a) Each load presents $R_G$ to ground, and $N$ in parallel give $R_G/N$ to ground. Output high (first MOSFET off): $v_{OUT} = V_S \dfrac{R_G/N}{R_{PU} + R_G/N}$. Output low: the load $R_G/N$ is in parallel with $R_{ON}$, giving $R_{eq} = \dfrac{R_{ON} R_G/N}{R_{ON} + R_G/N}$ and $v_{OUT} = V_S \dfrac{R_{eq}}{R_{PU} + R_{eq}}$.
>
> (b) High side: write $x = R_G/N$. The condition $5x/(10\,000 + x) \ge 4.5$ is $5x \ge 4.5(10\,000 + x)$, which gives $0.5x \ge 45\,000$, so $x \ge 90\,000\ \Omega$, so $N \le 10^6/90\,000 = 11.1$, giving $N \le 11$. Low side: with $N = 11$, $x = 90\,909\ \Omega$, $R_{eq} = 1000 \times 90\,909/91\,909 = 989.1\ \Omega$ and $v_{OUT} = 5 \times 989.1/10\,989.1 = 0.450$ V, below 0.5 V. Hence the largest allowed fan-out is $N = 11$, limited by the high output. (At $N = 0$ the low output is $5/11 = 0.4545$ V; loads only help the low level.)

> **Solution 3.15**
>
> (a) While low: $3.3^2/21\,000 = 10.89/21\,000 = 0.5186$ mW. Half the time: 0.2593 mW.
>
> (b) $10^6 \times 0.2593$ mW $= 259.3$ W.
>
> (c) $1\ \text{W}/0.2593\ \text{mW} = 3856.7$, so 3856 gates fit. This is a small fraction of a modern chip, which is why this resistor-load design is not what a processor uses.

> **Solution 3.16**
>
> (a) True. The static discipline constrains valid inputs only. Nothing is promised about the forbidden region, so any response is allowed (though a good design makes it harmless).
>
> (b) False. At 5 V the low output is $5/11 = 0.4545$ V, within 0.5 V. At 6 V it is $6/11 = 0.5455$ V, above $V_{OL}$. The thresholds would have to be changed or $R_L$ increased.
>
> (c) False. With all inputs 0 every switch is off, the network does not conduct, and the pull-up makes the output 1. AND of $(0, 0)$ is 0. More generally, a single pull-down network can only realise functions equal to 1 at the all-zero input.
>
> (d) True. NAND has three 1s in its four rows; AND has one.

> **Solution 3.17**
>
> On $1 \le v_{IN} \le 3$ the curve is $v_{OUT} = 4 - 2(v_{IN} - 1) = 6 - 2v_{IN}$. Let $p = V_{IL}$ and $q = V_{IH}$. Since every $v_{IN} \le p$ must give an output at least $V_{OH}$, and the curve is decreasing, the best choice is $V_{OH} = v_{OUT}(p)$. Likewise the best choice is $V_{OL} = v_{OUT}(q)$. So $NM_H = v_{OUT}(p) - q$ and $NM_L = p - v_{OUT}(q)$.
>
> Case $1 \le p$ and $q \le 3$: $NM_H = 6 - 2p - q$ and $NM_L = p - (6 - 2q) = p + 2q - 6$. Equal margins require $6 - 2p - q = p + 2q - 6$, i.e. $p + q = 4$, and then $NM = 6 - 2p - (4 - p) = 2 - p$, largest at the smallest allowed $p$, namely $p = 1$, giving $q = 3$ and $NM = 1$ V.
>
> No other choice does better, wherever $p$ and $q$ lie. Write $d = q - p > 0$ for the width of the forbidden region. Whatever $V_{OH}$ and $V_{OL}$ are chosen, $NM_H \le v_{OUT}(p) - q$ and $NM_L \le p - v_{OUT}(q)$, so adding gives $NM_H + NM_L \le \bigl(v_{OUT}(p) - v_{OUT}(q)\bigr) - d$. The curve never falls faster than 2 V per volt (its slope is 0 or $-2$), so over an interval of width $d$ it drops by at most $2d$; and it stays between 0 and 4 V, so it drops by at most 4 V. Hence $NM_H + NM_L \le \min(2d, 4) - d$. For $d \le 2$ the right side is $d \le 2$; for $d \ge 2$ it is $4 - d \le 2$. So $NM_H + NM_L \le 2$ V, and if the two margins are equal each is at most 1 V.
>
> The maximum equal margin is 1 V, with $V_{OL} = 0$, $V_{IL} = 1$, $V_{IH} = 3$, $V_{OH} = 4$. Check: $NM_H = 4 - 3 = 1$ and $NM_L = 1 - 0 = 1$. The slope in the transition is $-2$, and the lower bound of Theorem 3.2 is $(4 - 0)/(3 - 1) = 2$, achieved exactly.

## 3.14 Summary

Noise adds an unpredictable voltage to every wire, and an analog signal cannot be recovered from it. The **digital abstraction** discretises voltage into two values, 0 and 1, and gains noise immunity: a sender and receiver agree on a **static discipline** with four thresholds $V_{OL} < V_{IL} < V_{IH} < V_{OH}$. Receivers accept more than senders send, and the gaps $NM_H = V_{OH} - V_{IH}$ and $NM_L = V_{IL} - V_{OL}$ are the **noise margins**. To deliver positive margins a gate must have a slope larger than 1 somewhere in its forbidden region, so it restores signals rather than passively attenuating them.

Boolean logic processes the 0s and 1s; there are $2^{(2^n)}$ Boolean functions of $n$ variables, and we build them from AND, OR, NAND and NOR gates. A MOSFET is a three-terminal switch controlled by $v_{GS}$ against a threshold $V_T$, with $i_G = 0$. The **S model** is an open or short circuit; the **SR model** adds $R_{ON}$. A pull-up resistor and a pull-down network of MOSFETs gives an inverting gate: switches in series are NAND, in parallel are NOR. The SR model gives the logic levels as resistor ratios: the low output voltage is $V_S R_{pd}/(R_L + R_{pd})$ and the high output is $V_S$. A gate satisfies the discipline if $V_{IL} \le V_T \le V_{IH}$, $V_{OH} \le V_S$ and the worst-case low output satisfies $V_S R_{pd}^{\max}/(R_L + R_{pd}^{\max}) \le V_{OL}$.

- Noise margins: $NM_H = V_{OH} - V_{IH}$ and $NM_L = V_{IL} - V_{OL}$.
- The static discipline: valid inputs imply valid outputs.
- A gate needs gain above 1: the slope magnitude is at least $(V_{OH} - V_{OL})/(V_{IH} - V_{IL})$ somewhere.
- Number of Boolean functions: $2^{(2^n)}$.
- SR inverter: $R_L \ge R_{ON}(V_S/V_{OL} - 1)$; an $N$-input NAND needs $N$ times that.
- Static power while the output is low: $V_S^2/(R_L + R_{pd})$.

## Sources

This chapter follows the MIT OpenCourseWare course 6.002 Circuits and Electronics, Spring 2007 (Anant Agarwal and Jeffrey Lang), https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/.

- Lecture 4 transcript and slides, "The Digital Abstraction": noise, value discretisation, the forbidden region, the static discipline and noise margins, Boolean logic, truth tables and the AND-gate noise demonstration.
- Lecture 5 transcript and slides, "Inside the Digital Gate": NAND and NOR gates, the switch-and-resistor inverter, the MOSFET, the S model, the SR model and the check of an inverter against a static discipline.
- Lecture on power (transcript): the standby and active power of the pull-up inverter, used for Section 3.12.
- Demo 5A (AND gate output and noise), Demo 6 (S, SR and SCS models), Demo 7 (MOS inverter).
- Homework 3: Boolean-function counting (Exercise 7 adapted) and the inverter noise-margin problem (Exercise 17 adapted with a new curve).
- Lab 1: Thévenin and Norton equivalents and logic gates.
- Spring 2007 Quiz 1, Problem 24 (Worked example 3.6 and Exercise 13 adapted); Fall 2006 Quiz 1, Problem 3 (the setup of Exercise 14); Spring 2007 final exam, Problem 2 (Exercise 9 adapted).

Worked examples and exercises other than those marked adapted, the proofs of Theorems 3.1 and 3.2, and the remarks marked "Beyond the course" are the author's own. The textbook for the course, Agarwal and Lang, *Foundations of Analog and Digital Electronic Circuits* (Chapters 5 and 6), is the course's reading and is supplementary here.
