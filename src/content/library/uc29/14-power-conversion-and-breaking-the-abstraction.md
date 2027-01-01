## 14.1 Two ways an abstraction ends

Every chapter of this book so far has lived inside a contract. Chapter 1 wrote its terms down: the lumped matter discipline, which says that no flux changes outside the elements, no charge piles up outside the elements, and signals move so much more slowly than light that a wire can be treated as a single node. Everything since, from the node method to op amps to CMOS, is a consequence of those terms. This last chapter does two things with the contract.

The first is to *use* it one more time on a device that is not linear and not symmetric: the diode. A diode lets current pass in one direction and blocks it in the other. That one-way behaviour is exactly what a power supply needs. A wall socket delivers an alternating voltage; a phone, a laptop and a microprocessor want a steady one, and often a different one. Lecture 24 of 6.002 builds two circuits for this job: a rectifier that turns alternating voltage into pulses of one sign and a capacitor that smooths the pulses, and a DC-to-DC "up converter" that produces an output voltage *higher* than its battery, which no arrangement of resistors can do.

The second is to *break* the contract on purpose. Lecture 25 opens with a request that is unusual for a lecture: forget everything in it for the final exam, because it shows circuits that "behave completely and spectacularly differently" from what the course predicts. A long cable makes a step input stutter. A thick power wire makes a quiet inverter output jump. Two neighbouring wires talk to each other. In each case the abstraction was not wrong; it was used outside its terms. The point of seeing this is not to abandon the abstraction but to learn which of its terms fails when, and by how much, so that the lumped model remains something you can trust rather than something you merely hope for.

The two halves are less separate than they look. A switching converter works because an inductor resists changes in current, so that a tiny inductor and an open switch can create a large voltage. The "double dip" in Lecture 25 is the same physics, an inductor resisting a change in current, appearing where nobody wanted it. And a single sentence from Lecture 1 covers both: the abstraction describes the wire as a node, and "there are limits".

The chapter proceeds as follows. Sections 14.2 to 14.4 treat the diode and the rectifier. Sections 14.5 to 14.7 treat the boost converter, with a derivation that is more careful than the lecture's energy sketch. Sections 14.8 to 14.11 treat the failures of the lumped abstraction: propagation delay and reflections, lead inductance and crosstalk. Section 14.12 steps back and looks at the chain of abstractions the whole course has built.

## 14.2 The diode: an exponential, and two straight-line stand-ins

### The device and its law

A **diode** is a two-terminal element with a current $i_D$ entering the terminal marked positive and a voltage $v_D$ measured across it in the same direction. Lecture 24 gives its characteristic as an exponential,

$$
i_D = I_S\left(e^{v_D/V_T} - 1\right),
$$

with $I_S = 10^{-12}\ \text{A}$ (the *saturation current*, a very small constant) and $V_T = 0.025\ \text{V}$ (the *thermal voltage*, $V_T = kT/q$, where $k$ is Boltzmann's constant, $T$ the absolute temperature in kelvins and $q$ the electron's charge; at room temperature it is about 25 mV). The lecture notes that the "fake expodweeb" device of Chapter 4 was modelled on this element, and Chapter 4 already gave the two facts that matter here: for $v_D$ a few tenths of a volt or more the $-1$ is negligible and the current multiplies by $e$ for every extra $V_T$, and the incremental resistance at a bias current $I_D$ is $r_d = V_T/I_D$.

> **Worked example 14.1: what the exponential law says**
>
> With $I_S = 10^{-12}$ A and $V_T = 0.025$ V:
>
> At $v_D = 0.6$ V: $i_D = 10^{-12}(e^{24} - 1) = 26.49$ mA.
>
> At $v_D = 0.5$ V: $i_D = 10^{-12}(e^{20} - 1) = 0.485$ mA. At $v_D = 0.4$ V: $i_D = 8.89\ \mu$A. Each 0.1 V multiplies the current by $e^{4} = 54.6$.
>
> To find the voltage at a given current, invert the law: $v_D = V_T \ln(1 + i_D/I_S)$. For $i_D = 1$ mA, $v_D = 0.025 \ln(10^9 + 1) = 0.5181$ V. Every tenfold change of current changes $v_D$ by $V_T\ln 10 = 57.6$ mV.
>
> The incremental resistance at 1 mA is $r_d = V_T/I_D = 25\ \Omega$.
>
> At $v_D = 0.7$ V the formula gives 1.446 A. No small silicon diode survives that; this is the first sign that the formula is a model with a range, not a law of nature. In reverse, $v_D \ll -V_T$ gives $i_D \to -I_S = -10^{-12}$ A, a trillionth of an ampere.

Look at the numbers. Between 0.4 V and 0.6 V the current changes by a factor of about 3000. On a graph with a current axis scaled for milliamperes, the characteristic looks like a flat line along the voltage axis until about half a volt, and then like a wall. That is why it can be replaced by straight lines.

### Piecewise-linear analysis

Chapter 4 introduced **piecewise-linear analysis**: replace the nonlinear characteristic with straight segments, solve a *linear* circuit within each segment, and check that the answer lies inside the segment you assumed. Lecture 24 applies it to the diode in two flavours.

The **ideal diode model** has two segments. If $v_D < 0$ then $i_D = 0$: the diode is *off* and acts as an open circuit. If $i_D \ge 0$ then $v_D = 0$: the diode is *on* and acts as a short circuit. The device is never in both at once, and the characteristic is the negative voltage axis joined to the positive current axis.

The **practical diode model**, "ideal with offset", puts a 0.6 V source in series with an ideal diode. Now the diode is off for $v_D < 0.6$ V (open circuit, $i_D = 0$) and on for $i_D \ge 0$ with $v_D = 0.6$ V (a 0.6 V source). The number 0.6 V is the knee of the exponential curve for currents around a milliampere, as Worked example 14.1 shows: 0.5181 V at 1 mA, 0.6 V at 26 mA. The demo for Lecture 24 displays this offset on the oscilloscope and calls it out explicitly ("show 0.6 V diode drop").

<!-- visual:f14-1 -->

The figure overlays the three models on one pair of axes. The horizontal axis is $v_D$ from $-1$ V to $1$ V, the vertical axis is current in milliamperes. The exponential rises through 1 mA near 0.52 V and 26 mA at 0.6 V, the offset model is a corner at 0.6 V with a vertical rise, and the ideal model is a corner at the origin. Notice that all three agree about the *structure*: nothing happens until a threshold, and then the voltage barely depends on the current. They disagree about where the threshold is, by about 0.6 V. Whether that matters depends on how big your signals are, as the next example shows.

> **Worked example 14.2: a diode, a resistor and a battery**
>
> A 5 V source, a 1 kΩ resistor and a diode are in series. Find the current.
>
> *Piecewise-linear (offset) model.* Guess "on". Then $v_D = 0.6$ V and KVL gives $i_D = (5 - 0.6)/1000 = 4.4$ mA. This is positive, so the guess was consistent.
>
> *Exponential model.* The diode current and the resistor current are the same, so $I_S(e^{v_D/V_T} - 1) = (5 - v_D)/1000$. This has no closed-form solution; solved numerically, $v_D = 0.5554$ V and $i_D = 4.445$ mA.
>
> The two answers for the current agree to about 1%. The diode voltage differs by 45 mV, but that is small beside the 5 V source.
>
> Now use a 1.5 V source with the same resistor. The offset model gives $(1.5 - 0.6)/1000 = 0.900$ mA. The exponential model gives $v_D = 0.5176$ V and $i_D = 0.982$ mA, which differs by 8%.

The lesson is the one Chapter 4 drew about every piecewise-linear model: it is as good as the voltages in the circuit are large compared with its error. The 0.6 V offset is a rough value for the knee; the exponential model says the real knee slides by about 58 mV for every tenfold change of current. For a 5 V circuit the offset model is plenty; for a circuit that handles a few hundred millivolts it is not.

> **Key idea: choose the segment, then check it**
>
> To analyse a circuit with diodes, assume each diode is on or off, replace it by the matching linear piece, solve, and test the assumption: an "on" diode must have $i_D \ge 0$; an "off" diode must have $v_D$ below its threshold. If a test fails, change the guess. With $n$ diodes there are at most $2^n$ guesses.

## 14.3 The half-wave rectifier

### The real problem

The wall supplies a sinusoid that swings both ways. A battery-like circuit needs a voltage that swings only one way. The simplest tool is a diode in series with a resistive load: the diode passes the positive half-cycles and blocks the negative ones.

### Analysis with the offset model

Let the source be $v_I(t) = A\sin\omega t$ and the load a resistor $R$, with an offset-model diode between them. Lecture 24 does exactly this with 0.6 V and splits the analysis by segment:

- *Short segment* (diode on): $v_I \ge 0.6$ V. The diode is a 0.6 V source, so $i_D = (v_I - 0.6)/R$ and $v_O = v_I - 0.6$.
- *Open segment* (diode off): $v_I < 0.6$ V. Then $i_D = 0$ and $v_O = 0$.

In one line, $v_O = \max(v_I - 0.6\ \text{V},\ 0)$. The output is the input with the bottom cut off and everything shifted down by 0.6 V.

> **Worked example 14.3: a 5 V peak sinusoid**
>
> Take $A = 5$ V. The diode turns on when $A\sin\omega t = 0.6$, that is at $\omega t = \theta_0$ with $\theta_0 = \arcsin(0.6/5) = 6.892^\circ$ (0.1203 rad). It turns off at $180^\circ - \theta_0$. So the diode conducts for $180^\circ - 2\theta_0 = 166.2^\circ$ of each $360^\circ$ cycle, a fraction 0.4617.
>
> The peak of $v_O$ is $5 - 0.6 = 4.4$ V.
>
> The average output is
>
> $\overline{v_O} = \frac{1}{2\pi}\int_{\theta_0}^{\pi-\theta_0}(A\sin\theta - 0.6)\,d\theta = \frac{2A\cos\theta_0 - 0.6\,(\pi - 2\theta_0)}{2\pi}$.
>
> With $\cos\theta_0 = \sqrt{1 - 0.12^2} = 0.99277$ this is $(9.9277 - 0.6\times 2.9010)/6.2832 = 1.303$ V. With an ideal diode ($0.6 \to 0$) it would be $A/\pi = 1.592$ V. The offset costs about 18% of the DC output in this example.

<!-- visual:f14-2 -->

The figure draws two periods of the input sinusoid and the output waveform on the same time axis, with the dead band where the diode is off shaded. Look for two things: the output is zero over *more* than half the cycle (the offset adds the two $6.9^\circ$ slivers at each end of the positive half), and the output peaks 0.6 V below the input peak. The output is unidirectional but it is nothing like a steady DC value. It is a train of bumps. Turning bumps into DC is a job for a capacitor.

## 14.4 Smoothing: the capacitor and the ripple

### Intuition

A capacitor in parallel with the load is a small reservoir. The diode tops the reservoir up near the peak of each input cycle; between peaks, the load drains it. If the reservoir is large compared with what the load drains in one cycle, the level barely moves. Lecture 24's rectifier slide draws exactly this circuit: a diode with a 0.6 V offset, then the capacitor $C$ and the resistor $R$ in parallel, and labels the waveform "diode on" (during the short stretch where $v_I - 0.6$ exceeds the capacitor voltage) and "diode off" (the capacitor discharging into $R$).

### Derivation of the ripple

Let the output peak be $V_p$ (for the example above, $V_p = A - 0.6$). When the diode is off, the capacitor voltage obeys the first-order equation of Chapter 7 with time constant $RC$:

$$
v_O(t) = V_p\, e^{-t/RC}, \qquad t \text{ measured from the moment the diode turns off, just after the peak.}
$$

The diode is off for nearly the whole period $T = 1/f$ of the input. Define the **ripple** $\Delta V$ as the drop of $v_O$ between one peak and the moment the diode turns on again. If $RC \gg T$ then $t/RC$ is small over the discharge and $e^{-x} \approx 1 - x$, so

$$
\Delta V \approx V_p\,\frac{T}{RC} = \frac{V_p}{f\,RC}.
$$

The interpretation is a one-line charge balance. The load draws roughly $I = V_p/R$ from the capacitor for a time $T$, which removes a charge $Q = IT$, and a capacitor that loses $Q$ drops by $Q/C = V_pT/RC$. The same formula tells you what to do: more $C$, more $R$ (less load current), or a higher frequency each shrink the ripple.

How good is it? The formula is derived for $RC \gg T$ and uses the *full* period. In reality the diode conducts for part of the period, so the true discharge is slightly shorter, and the approximation slightly overestimates the ripple. It is therefore a safe design formula, but not an exact one.

> **Worked example 14.4: ripple at three capacitor values**
>
> Take $V_p = 4.4$ V from Worked example 14.3, a load $R = 10\ \text{k}\Omega$ (the value on the demo board) and a 100 Hz input, so $T = 10$ ms.
>
> $C = 10\ \mu$F: $RC = 0.1$ s, and the formula gives $\Delta V \approx 4.4 \times 0.01/0.1 = 0.44$ V. Solving the exact steady state (the discharge curve decaying from the peak until it meets the next rising input $A\cos\omega t - 0.6$) gives 0.393 V. The formula is 12% high.
>
> $C = 1000\ \mu$F: $RC = 10$ s and the formula gives 4.4 mV; the exact value is 4.37 mV, within 1%. The approximation improves as the ripple shrinks, as it should.
>
> *Design.* Suppose the ripple must stay below 100 mV. Then $C \ge V_p/(f R\,\Delta V) = 4.4/(100\times 10^4\times 0.1) = 44\ \mu$F. At exactly 44 $\mu$F the exact ripple is 95.8 mV, a little under the target, as expected from a conservative formula.

### Why the diode current comes in pulses

The charge the capacitor lost between peaks must be restored in the short time the diode conducts. At 44 $\mu$F the diode conducts for about 0.20 rad of the cycle, 11.4°, about 0.32 ms of every 10 ms. The load draws on average about 0.435 mA, so each cycle needs about $0.435\ \text{mA}\times 10\ \text{ms} = 4.35\ \mu$C, and delivering that in 0.32 ms takes an average of 13.7 mA, about thirty-one times the average load current. Enlarge $C$ to 1000 $\mu$F and the conduction window shrinks to 0.042 rad (2.4°, 67 $\mu$s) and the pulses become even more peaked.

This is what the "snipping" annotation on the lecture slide records. The demonstration with the building's AC line shows the supply voltage with its peaks flattened on both sides, because the many rectifier-capacitor loads on that line (the oscilloscope's caption blames the large number of computers) all draw their current at the same instant, the peaks, and the supply's own resistance and inductance pull the peaks down. A rectifier does not just *use* a source; it loads it in a pattern the simple resistor model never predicted.

<!-- visual:i14-1 -->

The interactive lets you move $C$, $R$, the input amplitude and the frequency, and watch three things at once: the output waveform with its saw-tooth ripple, the conduction window shaded, and the readouts for ripple (exact and from the formula) and for the average-to-peak diode current ratio. Set $C$ to 0.1 µF with the default $R = 10\ \text{k}\Omega$ and see $RC = 1$ ms, ten times shorter than the period: the output now falls almost to zero between peaks and the approximation formula returns a ripple larger than the peak, which the interactive reports as "formula invalid: RC is not much longer than T". In the demo's words, the filtered signal needs a capacitor that is large enough, and you can see why the lecture steps through three sizes.

> **Warning: what the offset model hides**
>
> The 0.6 V offset is only a stand-in. In a real rectifier the forward drop grows a little with the large pulse current, the diode has capacitance and takes time to turn off, and the capacitor has resistance and inductance of its own. For the circuits of this chapter, treat the offset model as accurate to a tenth of a volt or so and no better.

## 14.5 DC-to-DC conversion: why switches and inductors

### The real problem

Lecture 24 opens with a box labelled *power conversion circuit* and three ways to feed it. It can take the 110 V, 60 Hz line and produce 5 V DC (the rectifier is the first stage of that). It can take solar cells or a battery and produce 5 V. And it can take a 3 V battery and produce 5 V, a **DC-to-DC up converter**. The slide adds the engineering constraint that dominates everything: *the power efficiency of the converter matters*, so the box is built from MOSFET switches, clock circuits, inductors, capacitors, op amps and diodes, and, as the slide for the up converter warns, not from resistors.

### Why not a resistor?

A resistor cannot raise a voltage at all: the voltage across it is $iR \ge 0$ in the direction of the current, so a network made only of resistors and driven by a single 3 V source (no other sources inside it) can only give node voltages between 0 and 3 V. To lower a voltage with a series resistor is possible but wasteful.

> **Worked example 14.5: the price of a series resistor**
>
> A 5 V supply feeds a load that needs 3.3 V at 200 mA. A series resistor must drop 1.7 V at 200 mA, so $R = 1.7/0.2 = 8.5\ \Omega$. It dissipates $1.7 \times 0.2 = 0.34$ W. The load receives $3.3\times 0.2 = 0.66$ W, and the supply delivers $5\times 0.2 = 1.0$ W. The efficiency is $0.66/1.0 = 66\%$, in general $V_O/V_I$.
>
> Chapter 13 gave the reason: the energy that crosses a resistor is turned into heat. A converter that is meant to be efficient must therefore move energy using only elements that store it rather than burn it, that is, inductors and capacitors, and use switches (which dissipate almost nothing in either the fully on or the fully off state) to steer it.

The idea in one sentence: *charge an inductor from the source with a switch, then dump the stored energy into a capacitor at whatever voltage the capacitor happens to have*. The inductor current cannot jump (Chapter 8), so when the switch opens the current looks for another path, and the diode provides it. How high the capacitor voltage ends up depends on how much energy you have delivered, not on any ratio of resistors.

## 14.6 The boost converter, cycle by cycle

### The circuit and its three states

Lecture 24's up converter has a DC source $V_I$, an inductor $L$ in series with it, a switch $S$ from the far end of the inductor to ground, a diode from that same node to the output, and a capacitor $C$ from the output to ground; the load hangs across $C$. The switch is opened and closed periodically: closed for a time $T$ and then open until the period $T_P$ ends. The lecture sorts each cycle into three states. (In this section and the next, $T$ is the time the switch stays closed, not the period of an AC input as in Section 14.4; the repetition period is $T_P$.)

1. *State I: $S$ closed, diode off.* The inductor sits directly across the source, $V_I = L\,di/dt$, so the current is a ramp.
2. *State II: $S$ opens, diode on.* The inductor current has nowhere else to go, flows through the diode into the capacitor, and charges it.
3. *State III: $S$ open, diode off.* The inductor current has reached zero (a diode cannot carry negative current), and the capacitor holds its voltage while the load, if any, discharges it.

The demo for this lecture steps through the same story on a real board. Its first step shorts the diode and shows the series LC response to a square wave. The second pulses the switch with the diode still shorted. The third puts the diode in the circuit and shows the output rising. The component values printed on the demo board's schematic are an inductor of 100 mH, a capacitor of 0.47 $\mu$F, a 5 V supply and a pulse of 0.1 ms repeating every 20 ms. The board has other parts (a switching transistor and two extra diodes) that this chapter does not model. I use the first group of values as the numbers of the worked examples below.

### State I: ramp

With $S$ closed and an initial current $i(0) = 0$, $L\,di/dt = V_I$ integrates to $i(t) = V_It/L$. At the moment $S$ opens, $t = T$,

$$
I_T = \frac{V_I T}{L}, \qquad E_L = \tfrac12 L I_T^2 = \frac{V_I^2T^2}{2L}.
$$

*Numbers.* $V_I = 5$ V, $L = 100$ mH, $T = 0.1$ ms give $I_T = 5\ \text{V}\times 10^{-4}\ \text{s}/0.1\ \text{H} = 5$ mA and $E_L = \tfrac12(0.1)(0.005)^2 = 1.25\ \mu$J. This is the energy that each switch pulse puts into the magnetic field. It is also exactly the energy the source supplied during state I, since the source delivered $\int V_I i\,dt = V_I \cdot V_IT^2/2L$.

### State II: the inductor and capacitor ring

With the diode on and the switch open, the source, the inductor and the capacitor form a series loop (ignore the diode's 0.6 V for now). Let $v_C = v_O$ be the capacitor voltage and define the deviation $u = v_O - V_I$. KVL around the loop gives $L\,di/dt = V_I - v_O = -u$, and the capacitor equation gives $C\,du/dt = i$. Eliminating $i$,

$$
LC\,\frac{d^2u}{dt^2} = -u, \qquad \omega_0 = \frac{1}{\sqrt{LC}},
$$

the same equation as Chapter 8's LC circuit, but with the *deviation from $V_I$* as the unknown rather than the voltage itself. The initial conditions at the start of state II are $u(0) = u_0$ (the deviation left by the previous cycle) and $u'(0) = i(0)/C = I_T/C$. Write the solution as

$$
u(t) = u_0\cos\omega_0 t + \frac{I_T}{C\omega_0}\sin\omega_0 t, \qquad i(t) = C\,u'(t) = I_T\cos\omega_0 t - C\omega_0 u_0\sin\omega_0 t .
$$

The diode turns off the first time $i$ reaches zero, call that time $T'-T$. At that instant $u$ is at the *maximum* of its sinusoid, because $i = Cu'$ is its derivative. A sinusoid $a\cos\omega_0t + b\sin\omega_0t$ has maximum value $\sqrt{a^2+b^2}$, so

$$
u_{\text{after}} = \sqrt{u_0^2 + \left(\frac{I_T}{C\omega_0}\right)^2}.
$$

Now simplify the second term. Because $\omega_0 = 1/\sqrt{LC}$, $1/(C\omega_0) = \sqrt{L/C}$, and with $I_T = V_IT/L$,

$$
\frac{I_T}{C\omega_0} = \frac{V_IT}{L}\sqrt{\frac{L}{C}} = \frac{V_IT}{\sqrt{LC}} = V_I\,\omega_0 T .
$$

So state II is the clean rule

$$
u_{\text{after}}^2 = u_0^2 + (V_I\omega_0T)^2 .
$$

### State III and the staircase

With no load, state III changes nothing: $i = 0$, the capacitor holds $v_O$, and the next pulse starts from the new value. Start the first cycle from $v_O = V_I$ (the capacitor charged through the inductor and diode before switching begins, so $u_0 = 0$). Then after $n$ cycles $u_n^2 = n(V_I\omega_0T)^2$ and

$$
v_O(n) = V_I\left(1 + \omega_0 T\sqrt{n}\right).
$$

Lecture 24 reaches $v_O(n) = V_IT\omega_0\sqrt{n}$ by an energy argument: each cycle deposits $\Delta E = \tfrac12 L I_T^2 = V_I^2T^2/2L$ in the capacitor, so after $n$ cycles $\tfrac12Cv_O^2 = nV_I^2T^2/2L$, giving $v_O^2 = nV_I^2T^2/(LC)$ and the $\sqrt n$ law. The two formulas differ by exactly $V_I$. The reason is that the lecture's argument counts only the energy that was in the inductor at the moment the switch opened. During state II the source keeps pushing charge $C\,\Delta v_O$ through the loop at the voltage $V_I$, and that is extra energy delivered to the capacitor. The energy-only version is correct when $v_O \gg V_I$, where the missing $V_I$ is negligible; the version above is exact for the ideal circuit and handles the first few cycles properly.

> **Worked example 14.6: the staircase with the demo-board numbers**
>
> $V_I = 5$ V, $L = 100$ mH, $C = 0.47\ \mu$F, $T = 0.1$ ms. Then $LC = 4.7\times 10^{-8}\ \text{s}^2$, $\omega_0 = 4612.7$ rad/s and $\omega_0T = 0.46127$. Each cycle adds $(V_I\omega_0T)^2 = 5.319\ \text{V}^2$ to $u^2$.
>
> After 1 cycle: $v_O = 5(1 + 0.46127) = 7.306$ V. After 4 cycles: $5(1+0.92253) = 9.613$ V. After 10 cycles: $5(1 + 1.45865) = 12.293$ V. After 50 cycles: $21.308$ V.
>
> The lecture's version gives 7.293 V at $n = 10$, 5 V less than the exact value, but at $n = 50$ the lecture's 16.308 V is only 23% low and the shape is the same: each pulse is worth less than the one before, because the capacitor voltage grows only as $\sqrt{n}$.
>
> *Does state II finish?* With $u_0 = 0$ the current is $i = I_T\cos\omega_0t$, which first reaches zero at $\omega_0t = \pi/2$, that is after $\pi/(2\omega_0) = 0.341$ ms. The period is 20 ms, so there is a great deal of time to spare. In general the current reaches zero when $\tan\omega_0t = V_I\omega_0T/u_0$, always within a quarter of the LC period, $\pi/(2\omega_0)$.

<!-- visual:f14-3 -->

The figure plots, against time for the first three cycles, the inductor current (ramp up, then a cosine down to zero, then flat) and the output voltage (flat, then a rising arc, then flat at a higher level than before). Notice that the two arcs of the output voltage get shorter as $n$ grows; and that the whole output waveform is made of the three states of the lecture slide, labelled I, II, III.

### What the simple model leaves out

The lecture sets the diode drop to zero. A real diode subtracts about 0.6 V from the capacitor voltage on each cycle's transfer, so the converter needs $v_O + 0.6\ \text{V}$ to be reached across the inductor-capacitor loop; for a 12 V output that is a loss of 5%, for a 3.3 V output it is 18%, and it is the reason low-voltage converters replace the diode with a transistor switch. Neither the series resistance of the inductor nor the on-resistance of the switch appears either. The model is a design sketch, and the tool for turning the sketch into a design is the feedback loop of the next section.

## 14.7 Holding the output at a chosen value

### Loaded steady state

An output that climbs forever is useless. When a load $R_L$ is connected, each cycle's energy is drawn out again, and the output settles. For a steady state we need the capacitor large enough that $v_O$ barely changes during one cycle; call that steady value $V_O$. Then state II is no longer a ring but a ramp: the inductor sees the constant voltage $V_I - V_O < 0$, so its current falls linearly from $I_T$ to zero in a time

$$
t_2 = \frac{L I_T}{V_O - V_I} = \frac{V_IT}{V_O - V_I}.
$$

Over a full cycle with frequency $f = 1/T_P$, the source supplies charge $Q_1 = \tfrac12 I_T T$ in state I and $Q_2 = \tfrac12 I_T t_2$ in state II (the source current is the inductor current throughout), each at the voltage $V_I$. The energy per cycle is $V_I(Q_1 + Q_2)$, and in steady state the average power it makes must equal the power in the load:

$$
f\,V_I\cdot\tfrac12 I_T\,(T + t_2) = \frac{V_O^2}{R_L}.
$$

Substitute $I_T = V_IT/L$ and $T + t_2 = TV_O/(V_O - V_I)$:

$$
\frac{V_I^2T^2 f}{2L}\cdot\frac{V_O}{V_O - V_I} = \frac{V_O^2}{R_L}
\quad\Longrightarrow\quad
V_O\,(V_O - V_I) = V_I^2K, \qquad K = \frac{T^2 f R_L}{2L}.
$$

This is a quadratic with the positive root $V_O = \tfrac12V_I\left(1 + \sqrt{1 + 4K}\right)$. When $K$ is large, $V_O \approx V_I\sqrt{K}$, which is the lecture's energy-balance result $V_O = V_IT\sqrt{fR_L/2L}$, since the lecture's argument deposits only $\tfrac12LI_T^2$ per cycle and sets the output power equal to $f\,\Delta E$.

This steady-state result assumes that the inductor current returns to zero before the next pulse ($T + t_2 < T_P$, "discontinuous conduction") and that $V_O > V_I$.

> **Worked example 14.7: designing a 5 V to 12 V converter**
>
> Required: $V_I = 5$ V, $V_O = 12$ V, load $R_L = 1\ \text{k}\Omega$, $f = 1$ kHz, $L = 1$ mH.
>
> From the quadratic, $K = V_O(V_O - V_I)/V_I^2 = 12\times 7/25 = 3.36$. Then $T^2 = 2LK/(fR_L) = 2\times 10^{-3}\times 3.36/10^{6} = 6.72\times 10^{-9}\ \text{s}^2$, so $T = 81.98\ \mu$s.
>
> Check: peak current $I_T = V_IT/L = 5\times 81.98\times 10^{-6}/10^{-3} = 0.410$ A. Fall time $t_2 = V_IT/(V_O - V_I) = 58.55\ \mu$s. Total active time $T + t_2 = 140.5\ \mu$s, well below the 1 ms period, so conduction is discontinuous as assumed.
>
> Energy check: $Q_1 = \tfrac12 I_TT = 16.80\ \mu$C, $Q_2 = \tfrac12I_Tt_2 = 12.00\ \mu$C; energy per cycle $= 5\times 28.80\ \mu\text{C} = 144\ \mu$J; times $f$ gives 144 mW. The load takes $12^2/1000 = 144$ mW. ✓.
>
> The lecture's simpler formula would have set $T = (V_O/V_I)\sqrt{2L/(fR_L)} = 2.4\times 44.7\ \mu\text{s} = 107.3\ \mu$s, 31% too long, because at a gain of only 2.4 the "$V_I$" it neglects is far from negligible.

### Feedback closes the loop

Equation $V_O(V_O - V_I) = V_I^2K$ shows what to adjust. It depends on the pulse width $T$, the repetition frequency, the load and the inductance. The load can change at any time, so the converter must change something else. The last slide of Lecture 24 draws the controller: a pulse-width-modulator (PWM) generates the switch signal, a comparator subtracts a reference voltage $v_{ref}$ from the output $v_O$, and the difference *changes the pulse width* $T$. The slide describes it as "another example of negative feedback": if $v_O - v_{ref}$ goes up, make $T$ smaller, because the energy per pulse $V_I^2T^2/2L$ falls with $T$ and the output therefore comes back down; if it goes down, make $T$ bigger.

It is the same logic as the op amp of Chapter 11, with the pulse width playing the role of the amplifier's gain, and it is as free of detail as the lecture: it does not analyse the loop's stability or settling.

> **Worked example 14.8: the load doubles**
>
> In the converter of Worked example 14.7 the load changes from 1 kΩ to 500 Ω. To hold $V_O = 12$ V we need $K$ unchanged, and $K \propto T^2 R_L$, so $T^2$ must double and $T$ grows by $\sqrt{2}$: $T = 81.98\ \mu\text{s}\times\sqrt2 = 115.9\ \mu$s. The controller does this on its own: a heavier load pulls $v_O$ below $v_{ref}$, the error widens the pulse. The peak current grows to 0.580 A and the output power doubles to 288 mW.

## 14.8 The first broken promise: signals take time

### The experiment

Lecture 25 starts with a circuit that Chapter 3 would have called trivial. A source steps from 0 to 5 V through a resistance $R$ (think of a Thevenin equivalent, as in Chapter 2) into a node $v_O$ that goes to the input of an inverter. A MOSFET gate draws no DC current, so as far as the lumped model is concerned, $v_O$ sees an open circuit and must simply follow the step: a single clean jump to 5 V.

Then the lecturer adds one thing: a long coaxial cable, a core wire inside a grounded metal shield, connected to the $v_O$ node and left open at the far end. Nothing in the lumped model has changed, because an open end carries no current. What the oscilloscope shows is a jump to about 2.5 V, a pause, and, after a delay of some hundreds of nanoseconds, a second jump to 5 V. The lecturer's name for this is the *double take*, and he is blunt that "nothing we've taught you in 6.002 prepares you for this".

Why is that a disaster, not just a curiosity? Remember the digital abstraction of Chapter 3: an input voltage in the forbidden region, between the low and high input thresholds, has no guaranteed meaning. A plateau at the midpoint of the swing lasts for as long as the cable takes to return the signal, and during that time the gate sees a voltage that no logic level can excuse. The lecture's remark that two students signalling each other with logic levels down a hallway would see this very effect makes the point: the failure appears when the wire is long, not when the logic is complicated.

### What the lumped wire hides

The first lecture of the course assumed that wires are ideal: small enough that the propagation time of a signal along them is inconsequential compared with the rise and fall times of the signals of interest. The lumped matter discipline of Chapter 1 had three tenets, and the third is the one at stake: the speeds of the signals must be much slower than the speed of light, so that what happens at one end of the wire is, for all practical purposes, happening at the other end too. The cable in the demonstration violates this on purpose.

To see what replaces the ideal wire, cut the cable into short sections, as the lecture does. Every small length of the core carries a small inductance (current in the wire creates magnetic flux), and the core and the surrounding shield form a small capacitance. Neglecting the resistance (the lecture does), the cable is a *ladder* of series inductors and shunt capacitors, an arrangement of the elements of Chapter 8. A step pushed into the left end first has to charge the first capacitor through the first inductor; that charges the second, and so on; the disturbance moves down the ladder as a wave front.

How does the source see the ladder at the instant the step arrives? It sees whatever the first few sections look like, before the far end can have any effect, and that is the input impedance of a ladder that goes on forever. Call it $Z$. Seen from the left, the first section is a series inductor $sL$ followed by the shunt capacitor $1/sC$ in parallel with the rest of the ladder, which is again $Z$:

$$
Z = sL + \frac{1}{sC}\parallel Z = sL + \frac{Z}{1 + sCZ}.
$$

Multiply through by $1 + sCZ$ and collect terms: $Z + sCZ^2 = sL + s^2LCZ + Z$, so $sCZ^2 = sL + s^2LCZ$, and dividing by $sC$,

$$
Z^2 - sLZ - \frac{L}{C} = 0 .
$$

Cut the cable into sections as short as you like: $L$ and $C$ per section then shrink, so $|s|\sqrt{LC} \ll 1$ holds for any signal of interest (it changes slowly compared with one section), and the middle term is negligible: $sLZ$ is smaller than $L/C$ by a factor of order $|s|\sqrt{LC}$. Then

$$
Z \approx Z_0 = \sqrt{\frac{L}{C}} .
$$

The **characteristic impedance** $Z_0$ is a real number with units of ohms (check: $\sqrt{\text{H/F}} = \sqrt{\text{(V}\cdot\text{s/A)/(A}\cdot\text{s/V)}} = \Omega$), even though the line is made only of inductors and capacitors, which do not dissipate anything. The ladder looks like a resistor to the first wave because the energy is not burned but carried away: it goes on to charge the next section. The lecture says this loosely and correctly: "the instant it comes here... this guy looks like a voltage divider", and the lecturer says the characteristic impedance of "many of these cables", including the coaxial cable used for Ethernet and such, is 50 $\Omega$.

A wave also takes time to move, because each section is a low-pass LC stage whose response time is of order $\sqrt{LC}$. If the cable has inductance $L'$ and capacitance $C'$ *per unit length*, the speed is $1/\sqrt{L'C'}$ and the delay down a cable of length $\ell$ is $T = \ell\sqrt{L'C'}$. So the ladder describes a cable by *two* numbers: its $Z_0$ and its delay $T$.

> **Worked example 14.9: a coaxial cable**
>
> Beyond the course: typical values for a common 50 Ω coaxial cable are $L' = 250$ nH/m and $C' = 100$ pF/m (the lecture states only that the impedance is about 50 Ω). Then $Z_0 = \sqrt{2.5\times 10^{-7}/10^{-10}} = \sqrt{2500} = 50\ \Omega$ ✓, and the speed is $1/\sqrt{2.5\times 10^{-17}} = 2.0\times 10^{8}$ m/s, two thirds of the speed of light in vacuum. A 100 m cable has delay $T = 100/(2.0\times 10^8) = 500$ ns.
>
> The lecture's own figures are rounder: a cable of roughly 500 feet and a delay in the hundreds of nanoseconds, from which it concludes that signals travel at "roughly a foot per nanosecond". Read carefully, the pause on the oscilloscope lasts $2T$, the round trip, so a 500 ns pause would mean a one-way delay of 250 ns; I would not read more than an order of magnitude into these round numbers. What the demo establishes is that the speed of a signal in a cable is finite and measurable, and of the order of a foot per nanosecond.

### Why 2.5 V, why a pause, why 5 V

Now the double take is easy to explain. At $t=0$ the source resistance $R$ is in series with a line that looks like $Z_0$. The lecturer chose $R = Z_0$, so the first wave sees a voltage divider and the node jumps to $5\cdot Z_0/(R + Z_0) = 2.5$ V. The wave front, 2.5 V high, travels to the open end, which takes a time $T$. At an open end no current can flow, so the energy cannot be absorbed, and the wave reverses direction. Section 14.9 shows that the returning wave has the same size and sign, 2.5 V; as it travels back past each point it raises the voltage by another 2.5 V, up to 5 V. It reaches the input node after a further $T$. For $0 < t < 2T$ the input node stays at 2.5 V and for $t > 2T$ it is at 5 V: the pause and the second jump. The lecturer's picture of the string is apt: flick one end of a long string that is free at the other end, and a pulse runs down and comes back with the same sign. Tie the far end down (a short circuit) and the pulse returns upside down.

### When is a wire "lumped"?

The trouble began when $2T$ became noticeable compared with the time over which the signal changes. A rule of thumb that captures this, an author's rule rather than one stated in the lectures, is that a wire can be treated as a node when its one-way delay $T$ is much smaller, say less than a tenth, of the signal's rise time $t_r$. With one foot per nanosecond a wire of length $\ell$ feet has delay $\ell$ ns, so the wire must be shorter than $t_r/10$ feet when $t_r$ is in nanoseconds: for edges of 1 ns, about 1.2 inches; for edges of 0.1 ns, about 0.12 inch. The lecture draws the consequence for fast chips: for 0.1 ns edges, a signal takes as long to cross a one-inch chip as the edge itself lasts, so the chip is no longer a node (by the tenth rule it is already marginal at 1 ns).

## 14.9 Reflections, termination and impedance matching

### The reflection coefficient

Suppose a wave of voltage $v_+$ arrives at the end of a line where a resistor $R_L$ sits across the end. Along the line, a forward-moving wave carries current $v_+/Z_0$ in the forward direction (the same $Z_0$ logic as above), and a reflected wave of voltage $v_-$ carries current $v_-/Z_0$ *backward*. At the end, the voltage across $R_L$ is $v_+ + v_-$ and the current through it is $(v_+ - v_-)/Z_0$. Ohm's law at the resistor gives

$$
v_+ + v_- = R_L\,\frac{v_+ - v_-}{Z_0}
\quad\Longrightarrow\quad
\Gamma \equiv \frac{v_-}{v_+} = \frac{R_L - Z_0}{R_L + Z_0}.
$$

The number $\Gamma$ is the **reflection coefficient**. Its three landmark values are easy to remember. For an open end, $R_L \to \infty$ and $\Gamma = +1$: the wave returns with the same sign, and the end voltage doubles. For a short, $R_L = 0$ and $\Gamma = -1$: the wave returns inverted, and the end voltage is zero, the "tied-down string". For $R_L = Z_0$, $\Gamma = 0$: nothing returns.

This last case is **impedance matching**. A load equal to $Z_0$ is a load that the wave cannot distinguish from more cable, so it is absorbed completely. In the lecture's demonstration, a 50 Ω resistor plugged in at the far end makes the second jump disappear: the node stays at 2.5 V, the lumped voltage-divider answer. Remove the resistor and the second jump returns.

<!-- visual:i14-2 -->

The interactive draws the input-node voltage and the far-end voltage of a line as functions of time (in units of the one-way delay $T$) for a step of 5 V. You choose $R_S$, $Z_0$ and $R_L$ (with "open" and "short" as buttons). Set $R_S = Z_0 = 50\ \Omega$ with the far end open to see the lecture's double take: the input node steps to 2.5 V and 5 V at $2T$, while the far-end voltage is 5 V from $T$ onward. Now click "terminate" and the second step disappears.

### The same idea at the source end

When $R_S \ne Z_0$ the wave that returns to the *source* end is reflected there too, with $\Gamma_S = (R_S - Z_0)/(R_S + Z_0)$ (the source is a short for the returning wave, since an ideal voltage source is a short for changes), and the bouncing continues until the amplitudes die away.

> **Worked example 14.10: a bouncing step**
>
> $V = 5$ V, $Z_0 = 50\ \Omega$, $R_S = 25\ \Omega$, far end open. Then $\Gamma_L = +1$ and $\Gamma_S = (25 - 50)/(25 + 50) = -1/3$.
>
> The first wave launched has amplitude $a_0 = 5\times 50/75 = 3.333$ V. At the far end at time $T$ it arrives and reflects with $\Gamma_L = +1$, so the end voltage is $2a_0 = 6.667$ V, *more than the supply*. The reflected wave reaches the source at $2T$ and reflects with $\Gamma_S = -1/3$ into a new wave $a_1 = -1.111$ V. At the far end at $3T$ the end voltage becomes $6.667 + 2a_1 = 4.444$ V. Then $a_2 = \Gamma_S a_1 = +0.370$ V and the end voltage at $5T$ is $4.444 + 2a_2 = 5.185$ V.
>
> The end voltage goes 6.667, 4.444, 5.185, 4.938, ... and converges to 5 V, the DC value the lumped model predicted. The lumped answer is right in the end; what it misses is that for a time the gate sees a voltage 33% above the supply, then 11% below the supply, then above again.

The sum of all the waves must settle to the lumped value because after many reflections nothing is changing; the voltage at the far end is then the resistive divider answer with the line as a plain wire. Check: with the far end open and no load, the DC answer is $5$ V, and the series $6.667 + 2(-1.111) + 2(0.370) + \ldots$ is a geometric series with sum $2a_0/(1 - \Gamma_S) = 6.667/1.3333 = 5$ V (Exercise 14.14 asks you to prove it in general).

### Three remedies for the double take

Lecture 25 lists several solutions; three of them match the slides' remedies for a long wire:

1. *Look only at the far end.* The far-end voltage in the case $R_S = Z_0$ goes straight to 5 V at $T$ and stays there. If the receiver gate sits at the end of the line (and nothing else listens in the middle), the pause is invisible. This is the "look only at $V_1$" remedy.
2. *Keep the wires short*, so $T$ is small compared with the edges and the pause is shrunk to a blip. The demo replaces the long cable with a much shorter one and the extra step becomes small; with shorter still the effect all but vanishes.
3. *Terminate the line.* The lecturer plugs a resistor equal to $Z_0$ across the far end (parallel termination: $R_L = Z_0$, so no reflection occurs at all). Beyond the course, the other classical choice is to make the *source* resistance equal to $Z_0$ (source termination: the reflection from the open far end is absorbed when it arrives back at the source). The demonstration of this section already has $R_S = Z_0$, which is why it ends cleanly at $2T$.

There is a price. Parallel termination across a 5 V swing with $R_S = Z_0 = 50\ \Omega$ puts a permanent 5 V across 100 Ω and draws 50 mA, 0.25 W, from the supply; Chapter 13 should make you hesitant. The far-end voltage also settles at $2.5$ V and not 5 V, which costs noise margin. Source termination takes no DC current when the far end is a gate, and the voltage reaches the full 5 V; its cost is that the far end sees the full voltage only after $T$ and the source end only after $2T$.

The lecture also lists non-circuit remedies: redefine the logic thresholds so that the 2.5 V plateau lies outside the forbidden region (if the high threshold lies below 2.5 V, nobody cares what happens after the wave arrives), or use a clock to sample only after the signal has settled. Every one of those uses an abstraction layer above the circuit, the digital abstraction of Chapter 3 and a clocked design style, to hide the problem. That is the other lesson: a broken abstraction can sometimes be repaired from below (shorter wires, matching) and sometimes from above (new rules about when to look).

## 14.10 Lead inductance: the double dip

### The experiment

Lecture 25's second case begins with a supply feeding two CMOS inverters through a *single* long, thick wire to the point where both inverters connect. The first inverter has a signal at its input and a load resistor of about 50 Ω on its output (the demo schematic shows 47 Ω). The second has a constant input, so its output should be a flat line, since the abstraction says that the output depends only on the input of that inverter. The lecturer first shows this working, and then adds the load resistor, and the second inverter's output grows downward dips and upward spikes. Swapping the supply for a much bigger one that "can supply 100 amps" changes nothing. Removing the load resistor makes the problem vanish.

### Explanation

The lecture first corrects a natural guess. The dips are not caused by resistance, since the wire is thick, and they are not independent of the spikes: *both* come from the wire's inductance. A long wire has an inductance (it carries a current, which creates a magnetic field, as in Chapter 8). When the first inverter's output pulls up its 50 Ω load, the PFET draws roughly $5\ \text{V}/50\ \Omega = 100$ mA through the shared wire; when it stops, the current drops back to zero. The voltage across an inductor is $v_L = L\,di/dt$, so each current step produces a voltage across the wire. Writing $v_{\text{chip}}$ for the supply voltage at the chip end of the wire,

$$
v_{\text{chip}}(t) = V_S - L\,\frac{di}{dt}.
$$

A rising current ($di/dt > 0$) drops the chip's supply below $V_S$, a dip; a falling current gives a spike above $V_S$. The big power supply is irrelevant, because $V_S$ was never the problem: the node where the two inverters tap in is on the far side of the inductor. The second inverter, driven by this wobbling supply, passes the wobbles to its output because a CMOS gate with a constant input connects its output to a supply rail through a transistor. Removing the load removes the large current steps, so $di/dt$ becomes small and the dips disappear.

The point about the digital abstraction is subtle. The lecturer notes that overshoots above the high threshold are tolerated by the static discipline; the *dips* are the damaging ones, because a dip deep enough takes a "1" into the forbidden region or turns it into a "0".

> **Worked example 14.11: how big is the dip?**
>
> Beyond the course: a rule of thumb for a straight wire is on the order of 1 nH of inductance per millimetre of length. A 20 cm lead then has $L \approx 200$ nH. The lecture gives no such number; the demo uses a long lead and a short lead without values.
>
> The load current step is $\Delta I = 5\ \text{V}/50\ \Omega = 100$ mA. If the edge takes $t_r = 10$ ns, $di/dt = 0.1\ \text{A}/10\ \text{ns} = 10^7$ A/s and the dip is $L\,di/dt = 200\ \text{nH}\times 10^7\ \text{A/s} = 2.0$ V, which is 40% of the supply.
>
> Make the edge ten times slower, $t_r = 100$ ns: the dip is 0.2 V. Or keep the 10 ns edge and shorten the lead to 2 cm (20 nH): again 0.2 V. In either case the dip scales as $L\,\Delta I/t_r$, and each of those three factors is a design choice.

<!-- visual:f14-4 -->

The figure shows, from top to bottom on a common time axis, the load current of the first inverter (a pulse), the voltage across the lead inductor (a negative rectangular pulse during the rising edge, a positive one during the falling edge) and the chip-end supply voltage. Notice the two properties the lecture stresses: the width of each spike is the *edge time*, not the pulse width, and its height is $L\,\Delta I/t_r$. Slow the edge, and the height falls in proportion.

### The lecture's cures

The slides list three: short wires, low-inductance wires, and avoid big current swings. The transcript adds more. Use a separate lead for each gate, so that one gate's switching does not travel through the wire the other uses (the lecturer's remark that a chip with ten million gates does not receive its supply through one pin and one wire, but through a *tree* that divides the chip into quadrants, each with its own wire close to the source of power). Smooth the edges ("waveform engineering" or "edge smoothing"), which lowers $di/dt$ at the cost of speed. And beware that "short" is relative: at a 0.1 ns cycle time even a small wire is a real problem, and distributing power across an inch of chip is, in the lecturer's words, "a really, really hard problem".

Beyond the course, a very common cure puts a small capacitor right at the chip, between supply and ground. It supplies the fast current locally, so that the lead only has to supply the slow average. With the same 100 mA step lasting 10 ns the capacitor must give $\Delta Q = 100\ \text{mA}\times 10\ \text{ns} = 1$ nC; a 100 nF capacitor loses $1\ \text{nC}/100\ \text{nF} = 10$ mV doing so. The price is that the lead inductance and the capacitor now form an LC circuit: for 200 nH and 100 nF, $f_0 = 1/(2\pi\sqrt{LC}) = 1.125$ MHz, and the ringing of Chapter 8 can appear. Chapter 8's gate-ringing discussion gives the same warning.

## 14.11 Crosstalk: the unwanted capacitor

### The experiment and the model

Demo 19 puts two wires in proximity. One carries a sine wave; the other, a square wave. On the sine wave's output the oscilloscope shows spikes at each transition of the square wave. Switch the square wave to a triangle wave and the spikes vanish. The demo's note states the moral: the coupling can be modelled as a capacitor, "but the effect is due to physical implementation, not the design". Nobody drew a capacitor between the two wires, and yet two conductors separated by an insulator form one.

Model the situation as follows: let the *aggressor* voltage rise by $V$ in a time $t_r$, a ramp of slope $a = V/t_r$. A coupling capacitor $C_c$ connects it to the *victim* node, which has a resistance $R_v$ to ground and no other capacitance. KCL at the victim node: the current through the coupling capacitor, $C_c(\dot v_a - \dot v_v)$, equals the current in the resistor, $v_v/R_v$. With $\tau = R_vC_c$ and $\dot v_a = a$ during the ramp,

$$
\tau\,\dot v_v + v_v = \tau a \quad\Longrightarrow\quad v_v(t) = a\tau\left(1 - e^{-t/\tau}\right), \qquad 0 \le t \le t_r .
$$

This is the first-order step response of Chapter 7 with a final value of $a\tau$. The peak of the spike occurs at the end of the ramp:

$$
v_{\text{peak}} = \frac{V\tau}{t_r}\left(1 - e^{-t_r/\tau}\right) \approx \frac{V R_v C_c}{t_r}\quad\text{when } t_r \gg \tau .
$$

This matches the slide's statement that the crosstalk is proportional to $C\,dV/dt$: the injected current is $C_c\,dv_a/dt$, and the victim's resistance turns it into a voltage.

> **Worked example 14.12: crosstalk and the edge time**
>
> $V = 5$ V, $C_c = 1$ pF, $R_v = 1\ \text{k}\Omega$, so $\tau = 1$ ns. (These numbers are chosen for illustration; the demo gives no component values.)
>
> With $t_r = 10$ ns: $v_{\text{peak}} = (5/10)(1)(1 - e^{-10}) = 0.49998$ V, the approximation $VR_vC_c/t_r = 0.5$ V being accurate to four digits.
>
> With $t_r = 100$ ns: $v_{\text{peak}} = 0.05$ V. A tenfold slower edge cuts the spike tenfold.
>
> With $t_r = 0.5$ ns: now $t_r < \tau$ and the approximation fails; the exact formula gives $(5/0.5)(1)(1 - e^{-0.5}) = 3.935$ V, nearly the full swing of the aggressor. The victim has no time to discharge the coupling capacitor through its resistor, so it simply follows the aggressor.
>
> A triangle wave with the same 5 V swing over 50 $\mu$s has slope $10^5$ V/s, and the victim offset is $a\tau = 10^5\times 10^{-9} = 0.1$ mV, 5000 times smaller than the 0.5 V spike of the 10 ns edge. That is what the demo shows when it replaces the square wave by a triangle.

<!-- visual:f14-5 -->

The figure plots the peak crosstalk against the aggressor's rise time on logarithmic axes, for the numbers above. Look at the two regimes: for slow edges the peak falls as $1/t_r$ (a straight line of slope $-1$ on the log-log plot), and for edges faster than $\tau$ the curve flattens at the full 5 V. Fast edges are nasty, as the lecture closes.

### A related trap: "slower may be faster"

The slides add a third case, which the transcript does not discuss, so I give only what the slides show. A chip works but is too slow, so someone swaps in stronger output drivers and the waveforms become a "disaster", since the same coupling that was tolerable at the old edge rates (the diagram shows resistances and a coupling capacitance, with the victim's disturbance proportional to $dV/dt$) now produces larger spikes. The listed cures are to load the outputs, jitter the edges, or slew the edges, all of which *slow down* $dV/dt$. A faster output can mean a slower, or non-functioning, system. A fourth case on the slides ("the double jump") is billed as a *careful abstraction violation for the better*: the slide notes that the pull-up has stronger drive as the output rises and sketches an output that overshoots the expected waveform, with the figures "5 V + 3 V". The slides show only sketches, and I cannot explain the mechanism from the retained material.

## 14.12 Looking back: a chain of abstractions and its hypotheses

Lecture 1 described the course as a stack. At the bottom is physics, Maxwell's equations. The lumped matter discipline lets us replace them by Kirchhoff's laws and elements with $v$-$i$ relationships. On top of the lumped circuit abstraction sit amplifiers; on those, the digital abstraction with inverters and gates; then combinational logic; then the clocked digital abstraction, with time introduced through a clock; then instruction sets, languages and operating systems. The lecture says that 6.002 "takes me from the world of physics all the way to the world of interesting analog and digital systems", and the next course takes up computation from there.

Each layer is a contract: the layer below promises that, inside stated limits, a simple description is true; the layer above promises to stay inside the limits. This chapter was a tour of the limits.

| Layer | What it promises | What breaks it in this chapter |
|---|---|---|
| Lumped matter discipline | Wires are nodes; no flux or charge outside elements | Wire delay comparable to edge time (14.8); stray inductance and capacitance (14.10, 14.11) |
| Ideal element | Two-terminal law holds at all $v$, $i$ | Real diode curve, power limits (14.2; the lecture's resistor and pickle) |
| Digital abstraction | Outputs always valid, inputs tolerate noise | Reflections, dips and spikes that cross the forbidden region |
| Power supply as ideal source | $V_S$ is the same everywhere | Voltage across lead inductance |

Notice that each fix in the chapter is one of two kinds. *Return inside the contract*: shorten the wire, slow the edge, match the line, add a local capacitor, divide the supply into several wires. Or *change the contract*: model the cable as a ladder (the lumped abstraction replaced by a distributed one, which the lecture says courses such as 6.014 take as the starting point), or move to a clock so that you look at the signal only when it has settled. Neither of these is a defeat for the abstraction: the first uses it more carefully, the second uses a different one.

And the rest of the chapter shows the pay-off. The same inductor that wrecks a power wire is, inside a boost converter, the reason a 5 V supply can charge a capacitor to 12 V. Understanding an abstraction well enough to know when it fails is also what lets you take advantage of the physics it normally hides.

## 14.13 Exercises

Use $I_S = 10^{-12}$ A and $V_T = 0.025$ V for exponential diodes, and an offset of 0.6 V for the practical model, unless a problem says otherwise.

1. **(Computation)** A 4 V source, a diode and a 2 kΩ resistor are in series, with the source driving current in the diode's forward direction. Using the offset model, find the diode state, $i_D$ and $v_D$. Then reverse the source to $-4$ V and repeat.
2. **(Computation)** For the exponential diode, find (a) $i_D$ at $v_D = 0.55$ V, (b) $v_D$ at $i_D = 10$ mA, and (c) the factor by which the current changes when $v_D$ rises by 60 mV.
3. **(Computation)** A 3 V source, a diode and a 2 kΩ resistor are in series. Find the current by the offset model and by solving the exponential model (numerically is fine; for the check, verify that your $v_D$ satisfies both the diode law and KVL). By what percentage do the currents differ?
4. **(Computation)** A half-wave rectifier (offset diode, resistor load) is driven by $v_I = 10\sin\omega t$ V. Find the turn-on angle, the fraction of the cycle for which the diode conducts, the peak output and the average output. Compare the average with the ideal-diode value $A/\pi$.
5. **(Application)** The rectifier of Exercise 4 gets a smoothing capacitor across a $2\ \text{k}\Omega$ load, at 60 Hz. The output peak is 9.4 V. (a) Use the ripple formula to find the smallest $C$ that keeps the ripple at or below 0.5 V. (b) The exact ripple for this $C$ is 0.464 V; explain why it is smaller than 0.5 V. (c) By what factor does the formula change the ripple if $C$ is doubled?
6. **(Concept)** In Worked example 14.4 the capacitor is raised from 44 $\mu$F to 1000 $\mu$F with $R = 10\ \text{k}\Omega$ and 100 Hz. The exact conduction angle for 1000 $\mu$F is 0.0419 rad. Find how long the diode conducts each cycle, what fraction of the period that is, and what that implies for the peak diode current compared with its average. Why does this explain the "snipping" of the AC line voltage seen in the demo?
7. **(Computation)** A boost converter has $V_I = 3$ V, $L = 2$ mH and a switch-closed time $T = 20\ \mu$s. Find the inductor current and the stored energy when the switch opens.
8. **(Proof)** Prove that after one pulse of the unloaded boost converter, the deviation $u = v_O - V_I$ satisfies $u_{\text{after}}^2 = u_0^2 + (V_I\omega_0T)^2$, starting from the differential equation of state II. Then, for $L = 2$ mH, $C = 1\ \mu$F, $V_I = 3$ V, $T = 20\ \mu$s and a start from $v_O = V_I$, find $v_O$ after 1, 4 and 9 pulses.
9. **(Application)** Design a boost converter that makes $V_O = 5$ V from $V_I = 3.3$ V into a load $R_L = 500\ \Omega$ at a switching frequency of 2 kHz with $L = 470\ \mu$H. Find $T$, the peak current, $t_2$ and the output power, and check that the conduction is discontinuous. How far off would the lecture's simplified formula be?
10. **(Application)** The load of Exercise 9 doubles in current demand (its resistance halves to 250 Ω). What pulse width keeps $V_O = 5$ V, and what is the new peak current and output power? In which direction does the feedback loop of Lecture 24 move $T$ when the output drops below $v_{ref}$?
11. **(Concept)** A 12 V supply must feed a 5 V load at 0.5 A. (a) Find the series resistor and its power loss, and the efficiency. (b) Explain why *no* resistor network can produce 12 V from a 5 V supply, and what the boost converter does instead.
12. **(Computation)** Using one foot per nanosecond and the rule that a wire is lumped when its one-way delay is below a tenth of the rise time, find the longest lumped wire for edges with $t_r = 2$ ns. How long does a signal take to cross a one-inch chip, and how does that compare with a 0.1 ns edge?
13. **(Computation)** A 50 Ω line is terminated in (a) 150 Ω, (b) 25 Ω, (c) a short, (d) an open circuit. Find $\Gamma$ in each case. For (a), with a 5 V step from a source with $R_S = 50\ \Omega$, find the far-end and input voltages at $T$ and $2T$, and show that the input voltage at $2T$ matches the DC divider.
14. **(Proof)** Prove that for a line with an open far end, driven by a step $V$ through $R_S$ with $\Gamma_S = (R_S - Z_0)/(R_S + Z_0)$ and $|\Gamma_S| < 1$, the far-end voltage after $2k+1$ delays is $V_{\text{far}} = 2a_0(1 - \Gamma_S^{k+1})/(1 - \Gamma_S)$ and converges to $V$. Then compute the first four far-end voltages for $V = 5$ V, $Z_0 = 50\ \Omega$ and $R_S = 10\ \Omega$, and say whether the far-end gate sees a value above the supply.
15. **(Application)** A chip's supply lead has 100 nH of inductance and its output pulls a 50 mA current step. (a) How slow must the edge be to keep the dip below 0.1 V? (b) If a stronger driver doubles the current step with the same edge time, what happens to the dip?
16. **(Application)** Two wires have a coupling capacitance of 0.5 pF; the victim has $R_v = 2\ \text{k}\Omega$ to ground. A 3.3 V edge with $t_r = 2$ ns hits the aggressor. (a) Find the peak victim voltage with the exact formula. (b) Find it for $t_r = 20$ ns. (c) What edge time keeps the spike below 0.2 V?
17. **(Derivation)** Starting from the infinite-ladder equation $Z = sL + Z/(1 + sCZ)$, derive $Z^2 - sLZ - L/C = 0$ and the limit $Z_0 = \sqrt{L/C}$. For a cable with $L' = 250$ nH/m and $C' = 100$ pF/m, find $Z_0$, the speed, and the length of the pause on the oscilloscope for a 100 m cable that is open at the far end and driven through $R_S = Z_0$.
18. **(Concept)** A designer brings one thin power wire into a chip and connects every gate to it. Explain, using $v = L\,di/dt$, why switching in one corner of the chip can corrupt a quiet gate in another. Name two fixes from the lecture and say what each trades away.

### Solutions

> **Solution 14.1**
>
> Guess "on": $v_D = 0.6$ V and $i_D = (4 - 0.6)/2000 = 1.7$ mA. This is positive, so the guess holds: the diode is on, $v_D = 0.6$ V, $i_D = 1.7$ mA.
>
> With the source reversed, guess "on": $i_D = (-4 - 0.6)/2000 < 0$, impossible. So the diode is off, $i_D = 0$, no voltage appears across the resistor, and the whole $-4$ V sits across the diode: $v_D = -4$ V, which is below the threshold, consistent with "off".

> **Solution 14.2**
>
> (a) $i_D = 10^{-12}(e^{22} - 1)$ A. Since $e^{22} = 3.585\times 10^9$, $i_D = 3.585$ mA.
>
> (b) $v_D = V_T\ln(1 + i_D/I_S) = 0.025\ln(1 + 10^{10}) = 0.025\times 23.026 = 0.5756$ V.
>
> (c) For $v_D \gg V_T$, $i_D \propto e^{v_D/V_T}$, so a rise of 60 mV multiplies the current by $e^{0.06/0.025} = e^{2.4} = 11.02$. This is consistent with 57.6 mV per decade.

> **Solution 14.3**
>
> Offset model: $i_D = (3 - 0.6)/2000 = 1.200$ mA.
>
> Exponential model: we solve $I_S(e^{v_D/V_T} - 1) = (3 - v_D)/2000$. Numerically, $v_D = 0.5234$ V and $i_D = (3 - 0.5234)/2000 = 1.238$ mA. Check the diode law: $0.025\ln(1 + 1.238\times 10^{-3}/10^{-12}) = 0.025\ln(1.238\times 10^9) = 0.025\times 20.937 = 0.5234$ V ✓.
>
> The currents differ by $(1.238 - 1.200)/1.238 = 3.1\%$.

> **Solution 14.4**
>
> The diode turns on when $10\sin\theta = 0.6$, so $\theta_0 = \arcsin 0.06 = 3.440^\circ$ (0.0600 rad). It conducts from $\theta_0$ to $180^\circ - \theta_0$, a width of $173.12^\circ$, a fraction $173.12/360 = 0.4809$ of the cycle. The peak output is $10 - 0.6 = 9.4$ V.
>
> Average: $\overline{v_O} = [2A\cos\theta_0 - 0.6(\pi - 2\theta_0)]/(2\pi)$. With $\cos\theta_0 = 0.998200$: $2A\cos\theta_0 = 19.964$ and $0.6(\pi - 0.12007) = 0.6\times 3.02152 = 1.8129$, so the average is $(19.964 - 1.8129)/6.2832 = 2.889$ V. The ideal diode gives $10/\pi = 3.183$ V. The offset costs 9% here, half the 18% of the 5 V example, because the offset is a smaller part of the signal.

> **Solution 14.5**
>
> (a) $C \ge V_p/(f R\,\Delta V) = 9.4/(60\times 2000\times 0.5) = 156.7\ \mu$F.
>
> (b) The formula assumes the capacitor discharges for the whole period $T$. In fact the diode conducts for the last part of each cycle, shortening the discharge, so the true ripple is smaller than the formula (0.464 V instead of 0.5 V). The formula errs on the safe side.
>
> (c) $\Delta V \propto 1/C$, so doubling $C$ halves the formula's ripple, to 0.25 V (the exact value is 0.238 V).

> **Solution 14.6**
>
> The conduction time is $0.0419/\omega = 0.0419/(2\pi\cdot 100) = 66.8\ \mu$s, which is $66.8\ \mu\text{s}/10\ \text{ms} = 0.67\%$ of the period. All of the charge drawn by the load in a whole cycle must be replaced in that window, so the average current in the diode during conduction is the cycle-average load current times $T/\Delta t = 149.8$. The peak of the diode current pulse is at least this large. A diode that conducts 0.7% of the time must therefore carry currents of at least about 150 times the average load current.
>
> On the AC line this means that every rectifier-capacitor load draws current only near the voltage peaks. With many such loads connected, the line's own impedance drops the peaks, and the sinusoid is "snipped" or flattened exactly where it is highest.

> **Solution 14.7**
>
> $I_T = V_IT/L = 3\times 20\times 10^{-6}/(2\times 10^{-3}) = 30$ mA. The energy is $\tfrac12LI_T^2 = \tfrac12(2\times 10^{-3})(0.03)^2 = 0.9\ \mu$J. Check with the other form: $V_I^2T^2/(2L) = 9\times 4\times 10^{-10}/(4\times 10^{-3}) = 0.9\ \mu$J ✓.

> **Solution 14.8**
>
> *Proof.* In state II, $L\,di/dt = V_I - v_O = -u$ and $C\,du/dt = i$ (since $V_I$ is constant, $du/dt = dv_O/dt$). Differentiating the second, $C\,d^2u/dt^2 = di/dt = -u/L$, so $LC\,u'' = -u$ and $u = u_0\cos\omega_0t + B\sin\omega_0t$ with $\omega_0 = 1/\sqrt{LC}$. At $t = 0$, $u' = i(0)/C = I_T/C$, and $u'(0) = B\omega_0$, so $B = I_T/(C\omega_0)$. Then $i = Cu'$ is zero exactly where $u$ is at a maximum; the first such point is the diode turn-off (the current cannot reverse). The maximum of $u_0\cos\omega_0t + B\sin\omega_0t$ is $\sqrt{u_0^2 + B^2}$ (it equals $A\cos(\omega_0t - \phi)$ with $A = \sqrt{u_0^2+B^2}$). With $I_T = V_IT/L$ and $1/(C\omega_0) = \sqrt{L/C}$,
>
> $B = \frac{V_IT}{L}\sqrt{\frac{L}{C}} = \frac{V_IT}{\sqrt{LC}} = V_I\omega_0T$,
>
> which gives the stated relation. ∎
>
> *Numbers.* $LC = 2\times 10^{-3}\times 10^{-6} = 2\times 10^{-9}$, $\omega_0 = 22\,360.7$ rad/s, $\omega_0T = 0.44721$. Starting from $u_0 = 0$, $u_n = V_I\omega_0T\sqrt n$, so $v_O = 3(1 + 0.44721\sqrt n)$. After 1 pulse, 4.342 V; after 4 pulses, $3(1 + 0.89443) = 5.683$ V; after 9 pulses, $3(1 + 1.34164) = 7.025$ V.

> **Solution 14.9**
>
> $K = V_O(V_O - V_I)/V_I^2 = 5\times 1.7/3.3^2 = 8.5/10.89 = 0.7805$. $T^2 = 2LK/(fR_L) = 2\times 470\times 10^{-6}\times 0.7805/(2000\times 500) = 7.337\times 10^{-10}$, so $T = 27.09\ \mu$s.
>
> Peak current: $I_T = V_IT/L = 3.3\times 27.09\times 10^{-6}/(470\times 10^{-6}) = 0.190$ A. Fall time: $t_2 = V_IT/(V_O - V_I) = 3.3\times 27.09\ \mu\text{s}/1.7 = 52.58\ \mu$s. Active time $T + t_2 = 79.67\ \mu$s against a period of 500 $\mu$s: the current returns to zero before the next pulse, so conduction is discontinuous as assumed. Output power: $5^2/500 = 50$ mW.
>
> The lecture's formula gives $T = (V_O/V_I)\sqrt{2L/(fR_L)} = 1.5152\times 30.66\ \mu\text{s} = 46.45\ \mu$s, 71% too long (the gain is only 1.5, so neglecting $V_I$ matters a great deal).

> **Solution 14.10**
>
> With 250 Ω, $K\propto T^2R_L$ must stay fixed, so $T$ rises by $\sqrt2$: $T = 27.09\times 1.4142 = 38.31\ \mu$s. The peak current becomes $3.3\times 38.31\ \mu\text{s}/470\ \mu\text{H} = 0.269$ A and $t_2 = 74.36\ \mu$s (still far below the period). Output power is $5^2/250 = 100$ mW, twice the old value.
>
> When $v_O$ falls below $v_{ref}$, the difference signal tells the PWM to lengthen $T$: more energy per pulse, since $\Delta E = V_I^2T^2/2L$, so the output rises again. That is negative feedback.

> **Solution 14.11**
>
> (a) The resistor drops $12 - 5 = 7$ V at 0.5 A, so $R = 14\ \Omega$ and it dissipates $7\times 0.5 = 3.5$ W. The load gets $5\times 0.5 = 2.5$ W out of $12\times 0.5 = 6$ W: the efficiency is $2.5/6 = 41.7\%$ (equal to $V_O/V_I$).
>
> (b) In a resistor network driven by a source of voltage $V$, every node voltage lies between 0 and $V$ (this holds when the network contains only resistors and that one source: at every node other than the source terminal, KCL makes the node voltage a weighted average of its neighbours' voltages, so it cannot exceed the largest or fall below the smallest voltage in the network). So 12 V cannot appear. A boost converter stores energy in an inductor, then transfers it to a capacitor through the diode, building up a voltage above the input while dissipating, ideally, no power. This is an application of the energy argument of Chapter 13: the inductor and capacitor store energy and return it, the resistor burns it.

> **Solution 14.12**
>
> The longest lumped wire has one-way delay $T < t_r/10 = 0.2$ ns, so at one foot per nanosecond its length is below 0.2 ft = 2.4 inches. A signal crossing a one-inch chip takes $1/12\ \text{ft}\times 1\ \text{ns/ft} = 0.083$ ns = 83 ps, which is 83% of a 0.1 ns edge, far from the one-tenth criterion. The one-inch chip cannot be treated as a single node for such edges, which is the lecture's point about gigahertz chips.

> **Solution 14.13**
>
> $\Gamma = (R_L - Z_0)/(R_L + Z_0)$. (a) $(150 - 50)/200 = +0.5$. (b) $(25 - 50)/75 = -1/3$. (c) $-1$. (d) $+1$.
>
> For (a): the launched wave is $5\times 50/100 = 2.5$ V. At $T$ it reaches the far end, where $\Gamma = 0.5$ reflects 1.25 V; the far-end voltage is $2.5 + 1.25 = 3.75$ V. At $2T$ the 1.25 V reflected wave reaches the input, which becomes $2.5 + 1.25 = 3.75$ V (the source end has $R_S = Z_0$, so $\Gamma_S = 0$ and no further reflection). The DC divider gives $5\times 150/(50 + 150) = 3.75$ V ✓.

> **Solution 14.14**
>
> *Proof.* The wave launched is $a_0 = VZ_0/(R_S + Z_0)$. At the open end it reflects with $\Gamma_L = +1$, so each arrival adds twice its amplitude to the far-end voltage. The first arrival has amplitude $a_0$. The reflected wave travels back, reflects at the source with $\Gamma_S$, and returns as $a_1 = \Gamma_Sa_0$, arriving after two more delays; each further round trip multiplies the amplitude by $\Gamma_S\Gamma_L = \Gamma_S$. So the $k$th arrival ($k = 0, 1, \ldots$) is $a_k = \Gamma_S^ka_0$ and after $k + 1$ arrivals, at time $(2k + 1)T$,
>
> $V_{\text{far}} = 2a_0\sum_{j=0}^{k}\Gamma_S^j = 2a_0\,\frac{1 - \Gamma_S^{k+1}}{1 - \Gamma_S}$.
>
> For $|\Gamma_S| < 1$ the term $\Gamma_S^{k+1}$ vanishes as $k \to \infty$, leaving $2a_0/(1 - \Gamma_S)$. Since $1 - \Gamma_S = 2Z_0/(R_S + Z_0)$ and $2a_0 = 2VZ_0/(R_S + Z_0)$, the limit is exactly $V$. ∎
>
> *Numbers.* $a_0 = 5\times 50/60 = 4.1667$ V, $\Gamma_S = (10 - 50)/60 = -2/3$. The far-end voltages at $T, 3T, 5T, 7T$ are $8.333$, $2.778$, $6.481$ and $4.012$ V. Yes: at the first arrival the gate sees 8.33 V, 67% above the 5 V supply; at the second it sees 2.78 V, in a region where the gate's input is likely to be invalid.

> **Solution 14.15**
>
> (a) The dip is $L\,\Delta I/t_r$; setting it to 0.1 V gives $t_r = L\,\Delta I/0.1 = 100\ \text{nH}\times 0.05\ \text{A}/0.1\ \text{V} = 50$ ns.
>
> (b) Doubling $\Delta I$ at the same edge time doubles $di/dt$ and so doubles the dip: $0.1\to 0.2$ V (for a 50 ns edge). The stronger driver, which was meant to speed the chip up, makes the supply noise worse in proportion. This is the lecture's "slower may be faster".

> **Solution 14.16**
>
> $\tau = R_vC_c = 2000\times 0.5\times 10^{-12} = 1$ ns.
>
> (a) $v_{\text{peak}} = (V\tau/t_r)(1 - e^{-t_r/\tau}) = (3.3/2)(1 - e^{-2}) = 1.65\times 0.8647 = 1.427$ V.
>
> (b) $t_r = 20$ ns: $(3.3/20)(1 - e^{-20}) = 0.165$ V.
>
> (c) For $t_r \gg \tau$ the peak is $V\tau/t_r$, so the requirement $V\tau/t_r \le 0.2$ gives $t_r \ge 3.3\times 1\ \text{ns}/0.2 = 16.5$ ns. At exactly 16.5 ns the exact formula gives $0.2\,(1 - e^{-16.5}) = 0.2000$ V ✓ (the exponential is negligible).

> **Solution 14.17**
>
> From $Z = sL + Z/(1 + sCZ)$, multiply by $(1 + sCZ)$: $Z + sCZ^2 = sL + s^2LCZ + Z$. The $Z$ terms cancel, leaving $sCZ^2 = sL + s^2LCZ$. Divide by $sC$: $Z^2 = L/C + sLZ$, that is $Z^2 - sLZ - L/C = 0$. For $|s|\sqrt{LC} \ll 1$, $|sLZ|$ is much smaller than $L/C$ (using $|Z|\approx\sqrt{L/C}$, $|sLZ| \approx |s|\sqrt{LC}\cdot L/C$), so $Z \approx \sqrt{L/C}$.
>
> Numbers: $Z_0 = \sqrt{2.5\times 10^{-7}/10^{-10}} = 50\ \Omega$. Speed $= 1/\sqrt{L'C'} = 1/\sqrt{2.5\times 10^{-17}} = 2.0\times 10^8$ m/s. For 100 m, $T = 500$ ns. With $R_S = Z_0$ and an open far end, the input node sits at 2.5 V for $2T = 1\ \mu$s and then goes to 5 V.

> **Solution 14.18**
>
> Current drawn by gates in one corner passes through the same thin wire as the current of a gate elsewhere. The wire has inductance $L$, so the voltage at the shared tap is $V_S - L\,di/dt$. When the corner's gates switch, $di/dt$ is large, the shared voltage dips or spikes, and the quiet gate (whose own input is constant) sees its supply move, which appears at its output since a CMOS output is connected to a supply rail through a transistor. The abstraction says that gate's output depends only on its input; the shared inductance is a connection the abstraction does not show.
>
> Two fixes: (1) give each section of the chip its own power wire from a common point (a power tree), which trades the single pin for several wires and more routing; (2) smooth the edges so that $di/dt$ is smaller, which trades away speed. Short wires and low-inductance wires are further fixes that cost layout area and package complexity.

## 14.14 Summary

The diode's exponential law $i_D = I_S(e^{v_D/V_T} - 1)$ is replaced, for analysis, by either of two piecewise-linear models: the ideal diode (off for $v_D < 0$, a short for $i_D \ge 0$) or the practical diode (the same with a 0.6 V offset). Analysing a circuit means choosing a segment per diode and checking the choice. A diode in series with a resistor and a sinusoidal source is a half-wave rectifier, $v_O = \max(v_I - 0.6, 0)$, and a parallel capacitor smooths its output with a ripple of about $V_p/(fRC)$, at the price of diode current that arrives in short, tall pulses.

A boost converter raises a DC voltage without dissipating power: a switch charges an inductor to $I_T = V_IT/L$, then the diode steers its energy into a capacitor. Without a load the output climbs as $V_I(1 + \omega_0T\sqrt{n})$; with a load it settles at $V_O(V_O - V_I) = V_I^2T^2fR_L/2L$, and negative feedback on the pulse width holds it there.

The lumped abstraction has hypotheses, and fast signals violate them. A cable is a ladder of inductors and capacitors with a characteristic impedance $Z_0 = \sqrt{L/C}$ and a finite delay. A wave reflects at a termination with coefficient $\Gamma = (R_L - Z_0)/(R_L + Z_0)$; matching removes the reflection. A shared lead behaves as an inductor and produces supply dips $L\,di/dt$; two nearby wires act as a coupling capacitor and produce spikes of about $VR_vC_c/t_r$. All three effects grow as edges get faster.

> **Key ideas to remember**
>
> - Diode models: ideal (open or short), offset (open or 0.6 V source); assume, solve, check.
> - Rectifier ripple $\Delta V \approx V_p/(fRC)$; diode current pulses are short and tall.
> - Boost converter: energy per pulse $V_I^2T^2/2L$; unloaded $v_O = V_I(1 + \omega_0T\sqrt n)$; loaded $V_O(V_O - V_I) = V_I^2K$ with $K = T^2fR_L/2L$.
> - A line of impedance $Z_0$ looks like a resistor $Z_0$ to the first wave; reflections follow $\Gamma = (R_L - Z_0)/(R_L + Z_0)$.
> - Supply dips: $v = L\,di/dt$. Crosstalk: spike $\approx VR_vC_c/t_r$. Both scale with the edge rate.
> - Fixes either respect the abstraction more carefully (short wires, matching, slower edges, separate supply leads) or change the abstraction used (distributed models, clocking).

## Sources

- MIT OpenCourseWare, 6.002 Circuits and Electronics (Spring 2007), Anant Agarwal and Jeffrey Lang: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/
- Lecture 24, "Power Conversion Circuits and Diodes" (slides, Fall 2000 version in the retained materials): the diode law, piecewise-linear diode models, the rectifier and smoothing capacitor, the DC-to-DC up converter, its three states, the energy argument and the pulse-width feedback loop. Demo 25 (diode circuits and characteristic) and Demo 28 (boost converter), from the same lecture.
- Lecture 25, "Violating the Abstraction Barrier" (Spring 2007 transcript and Fall 2000 slides): the double take, double dip, double team and double jump cases. Demos 19 (crosstalk), 19A (lead inductance) and 19B (impedance matching).
- Lecture 1 (Spring 2007 transcript): the chain of abstractions and the limits of the lumped abstraction.
- The worked examples and exercises are original; their numbers are the author's, except that the boost-converter examples use the component values printed on the demo board. Statements marked "Beyond the course" (the cable's per-metre inductance and capacitance, wire inductance per millimetre, source termination, the local decoupling capacitor, the exact loaded boost equation and the exact unloaded staircase) are the author's own extensions of the lecture material, derived in the text. The Spring 2007 final exam contains an ideal-diode problem whose figure is not available in the retained text, so no exercise is adapted from it.
