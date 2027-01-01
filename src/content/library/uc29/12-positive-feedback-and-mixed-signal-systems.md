## 12.1 A decision that will not stay made

Suppose a sensor produces a slowly changing voltage, and a digital circuit downstream must know one thing about it: is the voltage above zero or below zero? An operational amplifier with no feedback is almost a perfect answer. Its gain $A$ is enormous, so as soon as the input crosses zero the output slams to one supply rail or the other, and a digital circuit can read that rail as a 1 or a 0.

The trouble starts when the sensor voltage is not clean. Real signals carry noise, and a slowly changing voltage that is drifting through zero will wobble back and forth across zero many times before it finally commits. Every wobble makes the output jump, and the digital circuit sees a burst of false ones and zeros instead of one clean transition. The remedy turns out to be something the previous two chapters taught you to avoid: feed part of the output back to the *positive* input.

Lecture 21 of 6.002 begins from the observation that, so far, op-amps have been used with negative feedback only: a portion of the output goes to the inverting input, which tames the huge gain. The lecture then asks what happens if we do the opposite. The answer has three parts, and they make up this chapter.

- Positive feedback makes the op-amp's linear region *unstable*: the output cannot sit between the rails, and it is driven to one of them. Section 12.2 shows this with the same first-order tools you used for RC circuits.
- Used deliberately, that instability gives circuits with *memory*: the Schmitt trigger of Section 12.4, whose switching point depends on where the output currently is, and the relaxation oscillator of Section 12.5, which makes a clock signal out of one op-amp, one resistor and one capacitor.
- A clock is what a digital system needs to count, store and replay data. Sections 12.6 to 12.9 follow the course's closing project, a digital audio playback system, and use it to study the boundary between the analog and digital worlds: sampling, quantization, the digital-to-analog converter, the low-pass filter and the volume control.

You need the ideal op-amp rules and the inverting amplifier from the previous chapters, the first-order RC step response, and the frequency-response ideas of the filter chapters. When a result from earlier is used, it is restated.

## 12.2 Positive feedback: a static answer and a dynamic answer

### The same circuit, wired two ways

The inverting amplifier of the previous chapters sends the input through $R_1$ into the inverting input, with $R_2$ from the output back to that input. Its output is $v_{OUT} = -(R_2/R_1)\,v_{IN}$. Now swap the two op-amp inputs, so that the resistor network connects to the *non-inverting* input $v^+$ and the inverting input $v^-$ is grounded. The resistors are unchanged. Only the sign of the feedback has changed.

Here is why that matters. Suppose the output rises slightly because of a speck of noise. With negative feedback, the larger output pulls the inverting input up, and the difference $v^+ - v^-$ falls, which pushes the output back down: the correction opposes the disturbance. With positive feedback, the larger output pulls the non-inverting input up, so $v^+ - v^-$ increases, which pushes the output up further. The correction *reinforces* the disturbance. A disturbance in the other direction is reinforced just as surely, downwards. Lecture 21 compares this to a child who is always encouraged in whatever it is already doing: you end up with a very good child or a very bad one, and nobody in the middle. The output of the op-amp ends up at the positive rail or the negative rail, not in between.

The analogy is useful for the direction of the effect and fails on the speed and the limit. A child changes over years and can reverse; the op-amp circuit changes in microseconds and then stops, because the output cannot go beyond the supply rails.

### What the static analysis says

Before looking for the instability, do the analysis you already know. Replace the op-amp by its model, a dependent source $A(v^+ - v^-)$, and ground $v^-$. The positive input sits at the junction of the divider formed by $R_1$ (to the source $v_{IN}$) and $R_2$ (to the output). Using $v^-=0$:

$$
v_{OUT} = A\,v^+ , \qquad v^+ = v_{IN} + R_1\,\frac{v_{OUT} - v_{IN}}{R_1 + R_2} .
$$

The second equation says: the current $(v_{OUT}-v_{IN})/(R_1+R_2)$ flows through the two resistors in series, and $v^+$ is $v_{IN}$ plus the drop across $R_1$. Substitute and collect the $v_{OUT}$ terms on the left:

$$
v_{OUT}\left(1 - \frac{A R_1}{R_1 + R_2}\right) = A\,v_{IN}\left(1 - \frac{R_1}{R_1 + R_2}\right) = A\,v_{IN}\,\frac{R_2}{R_1 + R_2} .
$$

Because $A$ is huge (about $10^5$ for a 741), the term $1$ is negligible next to $AR_1/(R_1+R_2)$. Divide both sides by it:

$$
v_{OUT} \approx \frac{A\,v_{IN}\,R_2/(R_1+R_2)}{-A R_1/(R_1+R_2)} = -\frac{R_2}{R_1}\,v_{IN}.
$$

This is the same gain as the negative-feedback inverting amplifier, and that is the puzzle. The lecture is explicit about it: the result is not wrong, but it is rarely what you see in the lab. A *static* analysis assumes the circuit has settled to a steady state and asks only what that state would be. It does not ask whether the state is *stable*, meaning that a small disturbance dies away rather than grows. The static equations are satisfied by a perfectly balanced output $-(R_2/R_1)v_{IN}$, but a pencil balanced on its tip also satisfies the static equations of mechanics.

Sanity check with numbers: take $R_1 = R_2$, $A = 10^5$ and $v_{IN} = 1$ V. The static formula demands $v_{OUT} = -1$ V. The exact expression before approximating gives $v_{OUT} = 0.5A\,v_{IN}/(1 - 0.5A) = 50000/(-49999) \approx -1.00002$ V. The algebra is right; the equilibrium it describes is just not one the circuit can hold.

### A dynamic model of the op-amp

To study stability we need a model in which the output *takes time* to respond. Lecture 21 inserts a resistor $R$ and a capacitor $C$ between the differential input and the dependent source. The difference $v^+ - v^-$ drives the RC network; the voltage across the capacitor is called $v^\ast$ (the star is just a name); and the output is $v_O = A\,v^\ast$. If $R = 0$ the capacitor voltage simply equals $v^+ - v^-$ and we recover $v_O = A(v^+ - v^-)$, which is the usual model, so the new model contains the old one as a limiting case. As the lecture says, it is good practice to ask what a model does when a component goes to an extreme value.

Now put the whole feedback network around it: positive feedback through a divider and negative feedback through another one. Write

$$
v^+ = \gamma^+ v_O , \qquad \gamma^+ = \frac{R_1}{R_1 + R_2} , \qquad\qquad v^- = \gamma^- v_O , \qquad \gamma^- = \frac{R_3}{R_3 + R_4} .
$$

The symbol $\gamma^+$ ("gamma plus") is the *fraction of the output fed back to the non-inverting input*; $\gamma^-$ is the fraction fed back to the inverting input. Both lie between 0 and 1. The lecture advises reading them as just $F_1$ and $F_2$. There is no external input in this analysis, since we want only the natural behaviour of the circuit.

The RC network obeys the usual first-order relation: the voltage across it is the capacitor voltage plus the drop across the resistor, $RC\,\dfrac{dv^\ast}{dt} + v^\ast = v^+ - v^-$. Replace $v^\ast$ by $v_O/A$ and $v^+ - v^-$ by $(\gamma^+ - \gamma^-)v_O$:

$$
\frac{RC}{A}\,\frac{dv_O}{dt} + \frac{v_O}{A} = (\gamma^+ - \gamma^-)\,v_O .
$$

Multiply through by $A/(RC)$ and bring everything to the left:

$$
\frac{dv_O}{dt} + \frac{1 + A(\gamma^- - \gamma^+)}{RC}\;v_O = 0 .
$$

This is a first-order equation with no source, and you can read it off at once. Define the **time constant** $T$ by

$$
\frac{1}{T} = \frac{1 + A(\gamma^- - \gamma^+)}{RC}, \qquad\text{so}\qquad \frac{dv_O}{dt} + \frac{v_O}{T} = 0 .
$$

If a disturbance leaves the output at the value $K$ at time zero, then $v_O(t) = K\,e^{-t/T}$. In the lecture $T$ is written with the $1/(RC)$ term dropped, because $A$ is huge: $T \approx RC/\bigl(A(\gamma^- - \gamma^+)\bigr)$. We keep the exact form because it also tells us what happens when $\gamma^- = \gamma^+$.

Everything depends on the sign of $T$, and the lecture draws the three cases.

- If $\gamma^- > \gamma^+$, then $T > 0$ and $v_O = Ke^{-t/T}$ decays to zero. More of the output goes to the inverting input than to the non-inverting one, so net feedback is negative. The circuit is **stable**, and a disturbance fades away. (Exactly, $T > 0$ whenever $\gamma^- - \gamma^+ > -1/A$; this also includes $\gamma^- = \gamma^+$, where $T = RC$, and the sliver $-1/A < \gamma^- - \gamma^+ < 0$, which is far too thin to matter for real resistors.)
- If $\gamma^+ > \gamma^-$ by more than $1/A$, then $T < 0$ and the exponent $-t/T$ is positive: $v_O = Ke^{t/|T|}$ grows without bound (until the rails stop it). Net feedback is positive. The circuit is **unstable**.
- If $\gamma^- - \gamma^+ = -1/A$ exactly, then $1/T = 0$ and the disturbance neither grows nor decays. The lecture draws $\gamma^- = \gamma^+$ as the **neutral** case, with $T \to \infty$.

The lecture's mechanical picture is a ball and a landscape: a ball in a well settles back (stable), a ball on a hilltop rolls off at the slightest push (unstable), a ball on a table stays where it is put (neutral). The picture is faithful to the three sign cases, but it hides one fact: the ball on the hill rolls off in one of *two* directions, and the op-amp likewise ends at +rail or −rail depending on the sign of the disturbance.

<!-- visual:f12-1 -->

The figure shows the three cases for a disturbance of the same size. Notice that the stable curve falls to zero, the unstable curve leaves zero faster the smaller $|T|$ is (the growth rate is $1/|T|$), and the neutral curve stays flat.

> **Worked example 12.1: how fast does positive feedback run away?**
>
> (Numbers are the author's illustration; the lecture gives the formula but no values.) Take $A = 10^5$ and $RC = 10$ ms in the dynamic model, and let half of the output go to the inverting input, $\gamma^- = 0.5$.
>
> Case 1: $\gamma^+ = 0.4$. Then $1 + A(\gamma^- - \gamma^+) = 1 + 10^5(0.1) = 10001$, and $T = 10\text{ ms}/10001 = 0.9999\ \mu\text{s}$. Positive and tiny: a disturbance decays in about a microsecond.
>
> Case 2: $\gamma^+ = 0.6$. Now $1 + 10^5(-0.1) = -9999$ and $T = -1.0001\ \mu\text{s}$. A 1 mV disturbance grows as $e^{t/|T|}$. The output reaches a 12 V rail when $e^{t/|T|} = 12/0.001 = 12\,000$, that is at $t = |T|\ln 12000 = 9.39\ \mu\text{s}$.
>
> The same disturbance that is crushed in a microsecond in Case 1 is amplified to full swing in under ten microseconds in Case 2. A change of $\gamma$ by 0.2 turned a stable circuit into a runaway one. Check against the ideal-op-amp picture: for $A \to \infty$ the circuit is stable if $\gamma^- > \gamma^+$ and unstable if $\gamma^- < \gamma^+$, with the sign alone deciding. The size of $T$ only tells you how fast.

### What the limits of the model are

The linear model is valid only while the output is between the rails. Once $v_O$ reaches $\pm V_S$ the output saturates, the dependent source can no longer follow, and the exponential growth stops. The linear analysis answers *why* the output leaves the middle; the saturation tells us *where it goes*. A real op-amp also has a maximum rate of change of output (its slew rate), which the Schmitt-trigger demonstration in lecture shows on the oscilloscope by switching an op-amp with no feedback. The runaway time of 9.4 μs in the example is therefore a lower bound for a 741. The single-pole RC model itself is a simplification, a one-time-constant description of a real device.

> **Warning: stability is about the feedback sign, not the supply**
>
> Positive feedback is not a fault condition. It is a design tool. But a circuit built with accidental net positive feedback, for example an amplifier whose resistors were connected to the wrong op-amp input, will not behave as a linear amplifier whatever the static equations say. The test is the sign of $\gamma^- - \gamma^+$ (for an ideal op-amp, comparing the feedback fractions at the two inputs). The spring 2007 final exam reflects a related caution: in an integrator problem it notes that a large resistor is included only "to insure that the op-amp is operating in a stable range" and then asks you to ignore it in the analysis.

> **Beyond the course: when negative feedback turns positive**
>
> The 6.002 lecture treats $\gamma^+$ and $\gamma^-$ as fixed numbers. In a real amplifier the op-amp has several internal delays, and at high frequency the delay can reach half a cycle, which converts nominally negative feedback into positive feedback. Then an amplifier can oscillate even though $\gamma^- > \gamma^+$ at low frequency. The analysis uses frequency response and is the subject of later courses; it is mentioned here only so that the phrase "negative feedback is stable" is read as "stable *in this model*".

## 12.3 The comparator: using the instability on purpose

If positive feedback pushes the output to a rail, we can ask for something simpler and more useful: let the *input* decide which rail. Take an op-amp with no feedback at all, powered between $+V_S$ and $-V_S$. Its output is $+V_S$ whenever $v^+ > v^-$ and $-V_S$ whenever $v^+ < v^-$, and in the extremely narrow band $|v^+ - v^-| < V_S/A$ it lies between. This is the **basic comparator**: it compares its two inputs and reports which is larger.

Ground the non-inverting input and apply the signal $v_{IN}$ to the inverting input, as in the lecture. Then

$$
v_O = \begin{cases} -V_S & v_{IN} > 0 \\ +V_S & v_{IN} < 0 .\end{cases}
$$

The transfer curve is a downward step at $v_{IN} = 0$, and the transition region is so narrow (it is $|v_{IN}| < V_S/A$, for example $|v_{IN}| < 12\text{ V}/10^5 = 0.12$ mV, a total width of 0.24 mV) that the curve is drawn as a vertical line. With a sinusoidal input, the output is a square wave that is high while the input is negative and low while it is positive. Using the comparator as an analog-to-digital interface, the lecture assigns a digital 0 to positive input and a digital 1 to negative input: a one-bit conversion.

<!-- visual:f12-2 -->

### Why a bare comparator is not enough

Now add a small amount of noise to the input. The lecture shows what happens near the crossing: the input goes negative and the output rises, the noise lifts the input just above zero again and the output falls, and so on. Every time the noisy input crosses zero, the output toggles.

> **Worked example 12.2: counting the glitches**
>
> (Author's numbers.) A slowly rising input $v_{IN}(t) = 100\,t$ volts (a ramp of 100 V/s, which is 0.1 V per millisecond) has a 5 kHz noise component of amplitude 0.05 V added: $v_{IN}(t) = 100\,t + 0.05\sin(2\pi \cdot 5000\,t)$.
>
> The ramp alone crosses zero once, at $t = 0$. The noise term can reverse the sign of the sum only while $|100t| < 0.05$, that is for $|t| < 0.5$ ms, a window of 1 ms. The noise has period 0.2 ms, so five noise cycles fit in the window. Each cycle can lift the sum back across zero, so we expect several crossings. Solving for the zeros numerically on a fine time grid gives exactly 9 sign changes of $v_{IN}$ between $-2$ ms and $+2$ ms, at $t = -373, -322, -188, -107, 0, 107, 188, 322$ and $373\ \mu\text{s}$ (rounded). The comparator output therefore toggles 9 times, producing four narrow spurious pulses before it settles, where a single clean transition was wanted.
>
> The cause is visible in the numbers. The noise has a peak slope of $0.05\cdot 2\pi \cdot 5000 = 1571$ V/s, nearly sixteen times the ramp's slope of 100 V/s. Near the crossing, the noise wins over the signal.

The comparator has a single switching threshold, and the noise only has to straddle it to cause chatter. The fix needs the circuit to have *two* thresholds, a high one for rising inputs and a low one for falling inputs, so that once the output has switched, the noise must travel a finite distance in the opposite direction before the output changes again. To make the threshold depend on the output state, feed the output back to the positive input.

## 12.4 The Schmitt trigger and hysteresis

### Circuit and thresholds

Keep the comparator, but instead of grounding the non-inverting input, connect it to the tap of a divider: $R_2$ from the output to $v^+$ and $R_1$ from $v^+$ to ground. The input $v_{IN}$ still goes to the inverting input. The feedback is positive because the output is returned to the non-inverting input. This circuit is the **Schmitt trigger**; the lecture demonstration is titled "Schmitt trigger".

The divider gives

$$
v^+ = \gamma\,v_O , \qquad \gamma = \frac{R_1}{R_1 + R_2} ,
$$

which is the fraction $\gamma^+$ of Section 12.2 (here there is no negative feedback, so $\gamma^- = 0$). Because the op-amp is saturated, $v_O$ has only two possible values, $+V_S$ and $-V_S$, so $v^+$ has only two possible values:

$$
V_{TH} = +\gamma V_S \quad(\text{when } v_O = +V_S), \qquad V_{TL} = -\gamma V_S \quad(\text{when } v_O = -V_S).
$$

The first is the **upper threshold** and the second the **lower threshold**. The output flips when the input $v_{IN}$, which is $v^-$, crosses whichever of the two is *currently* at the non-inverting input.

### Walking through one cycle

The lecture uses $V_S = 12$ V and $R_1 = R_2$, so $\gamma = 1/2$ and $v^+ = \pm 6$ V. Follow the circuit step by step. Start with $v_{IN} = 0$ and $v_O = +12$ V, so $v^+ = +6$ V.

1. The input rises from 0. Nothing happens, because $v^- < v^+ = 6$ V keeps the output at $+12$ V.
2. When $v_{IN}$ reaches $+6$ V, $v^-$ exceeds $v^+$ and the op-amp flips: $v_O$ goes to $-12$ V. Instantly $v^+$ drops to $-6$ V.
3. The input keeps rising to, say, 10 V. The output stays at $-12$ V, since $v^- > v^+$ is even more true.
4. The input now falls. At $v_{IN} = +6$ V *nothing happens*, because $v^+$ is now $-6$ V and $v^-$ is still far above it. The circuit remembers that it has already switched.
5. The input continues down and reaches $-6$ V. Now $v^- = v^+$. As soon as $v_{IN}$ goes below $-6$ V, $v^- < v^+$ and the output jumps to $+12$ V, which moves $v^+$ back to $+6$ V.
6. The input falls further to, for instance, $-10$ V. The output stays at $+12$ V.
7. The input rises again. Nothing happens at $-6$ V. It switches only on reaching $+6$ V, and the cycle repeats.

<!-- visual:f12-3 -->

The figure plots output against input and numbers these steps. The path is a rectangle with two flat tracks and two vertical jumps. The jump on the way up is at $+6$ V and the jump on the way down is at $-6$ V. For inputs between $-6$ V and $+6$ V the output can be either rail, depending on where the input has been. This dependence on history is called **hysteresis**. The word comes from magnetics, where a piece of metal exposed to a magnet keeps some residual magnetism, and in the circuit the "residual" is the state of the output. The width of the loop is

$$
\Delta V = V_{TH} - V_{TL} = 2\gamma V_S = \frac{2R_1}{R_1+R_2}\,V_S ,
$$

which is 12 V in the lecture example. A circuit with a state that persists in the absence of any input change has memory, and with two persistent states (output at $+V_S$ or at $-V_S$ for the same input) it is called **bistable**. The comparator of Section 12.3 is the special case $\gamma = 0$, where the loop width is zero.

The same figure and equations apply to the slides' version with $V_S = 15$ V, which has thresholds $\pm 7.5$ V.

### Why the two rail states are self-consistent

The dynamic analysis of Section 12.2 told us the linear region is unstable. We can now show that each rail state is a legitimate stable resting point, which is what makes the memory real.

> **Theorem 12.1 (the two states of the Schmitt trigger)**
>
> Let $0 < \gamma < 1$ and an ideal saturating op-amp with output limits $\pm V_S$. For a constant input $v_{IN}$: the state $v_O = +V_S$ is a self-consistent steady state if and only if $v_{IN} < \gamma V_S$, and the state $v_O = -V_S$ is self-consistent if and only if $v_{IN} > -\gamma V_S$. Hence for $-\gamma V_S < v_{IN} < \gamma V_S$ both states are self-consistent, and outside that interval exactly one is.

**Proof.** Suppose $v_O = +V_S$. Then $v^+ = \gamma V_S$. The op-amp holds its output at $+V_S$ only if it is asked to drive the output upward, that is if $v^+ > v^-$, or $\gamma V_S > v_{IN}$. If instead $v_{IN} > \gamma V_S$ the op-amp would drive its output to $-V_S$, so $+V_S$ is not consistent. The same argument with $v_O = -V_S$, $v^+ = -\gamma V_S$, requires $v^+ < v^-$, that is $-\gamma V_S < v_{IN}$. For $|v_{IN}| < \gamma V_S$ both inequalities hold. For $v_{IN} \ge \gamma V_S$ only the lower state is consistent, and for $v_{IN} \le -\gamma V_S$ only the upper state is. ∎

The theorem is about self-consistency; stability follows from the strict inequalities. If, say, $v_O = +V_S$ with $v_{IN} < \gamma V_S$, then $v^+ - v^- = \gamma V_S - v_{IN}$ is a fixed positive margin. A disturbance smaller than that margin cannot change the sign of $v^+ - v^-$, so the op-amp keeps driving the output back to $+V_S$. The same holds for the lower state, so each consistent rail state is a stable resting point.

The theorem is the algebraic version of the loop picture. In the overlap region the output state is not determined by the present input but by history, which is the whole content of hysteresis.

> **Worked example 12.3: designing the thresholds**
>
> (Author's numbers.) With $V_S = 12$ V we want thresholds at $\pm 2$ V.
>
> Since $V_{TH} = \gamma V_S$, we need $\gamma = 2/12 = 1/6$. With $\gamma = R_1/(R_1+R_2) = 1/6$ we get $6R_1 = R_1 + R_2$, so $R_2 = 5R_1$. Choose $R_1 = 2\ \text{k}\Omega$ and $R_2 = 10\ \text{k}\Omega$.
>
> Check: $v^+ = 12\cdot 2/(2+10) = 2$ V. The loop width is $4$ V. Test with the input sequence 0, 3, 1, $-1$, $-3$, $-1$, 1, 3 V and start with $v_O = +12$ V: at 3 V the input exceeds $+2$ V, so the output falls to $-12$ V; at 1 V and at $-1$ V it stays low (the threshold is now $-2$ V); at $-3$ V it jumps to $+12$ V; at $-1$ V and at 1 V it stays high; at 3 V it falls again. The outputs are $+12, -12, -12, -12, +12, +12, +12, -12$ V.

### How much noise does it reject?

Return to the noisy input of Section 12.3. Let the clean signal $x(t)$ rise steadily through the upper threshold, and let the noise have peak value $a$, so that $v_{IN} = x + n$ with $|n| \le a$. The output switches the first time $v_{IN}$ reaches $\gamma V_S$; at that moment $x \ge \gamma V_S - a$. For the output to switch back, $v_{IN}$ must fall to $-\gamma V_S$, which needs $x \le -\gamma V_S + a$. Since $x$ never decreases, this is impossible when $\gamma V_S - a > -\gamma V_S + a$. The design rule is therefore

$$
a < \gamma V_S ,
$$

which says that the noise peak must be smaller than half the loop width. If the signal itself moves back and forth, the rule only holds for movements smaller than the loop. In the noisy ramp of Worked example 12.2, where the noise amplitude is $a = 0.05$ V, any threshold above 0.05 V works. With thresholds $\pm 0.1$ V the same input gives one output transition instead of nine, which the numerical check confirms.

The slides conclude the discussion with two oscilloscope pictures, "Why is hysteresis useful?" and "Without hysteresis": a noisy analog-to-digital conversion with and without the loop. The lecture demonstration displays the loop directly by plotting output against input on the oscilloscope: the output switches at $+6$ V going up and at $-6$ V going down.

> **Key idea: hysteresis**
>
> A Schmitt trigger is a comparator whose reference is $\pm\gamma V_S$, chosen by the present output. Positive feedback makes the output states self-sustaining, and the two thresholds make a noisy input switch the output once rather than many times. The price is a threshold uncertainty equal to the loop width $2\gamma V_S$: the circuit no longer decides at exactly zero.

The interactive below lets you change the thresholds and the noise and count the output transitions.

<!-- visual:i12-1 -->

Set the noise amplitude to 0.05 V and the hysteresis fraction to zero: you recover the comparator's burst of transitions. Raise $\gamma V_S$ above the noise amplitude and watch the count fall to one. Then raise the noise above $\gamma V_S$ and see the chatter return. Notice in addition that a larger loop makes the output switch later in time on both a rising and a falling input, because the input must travel past $+\gamma V_S$ or $-\gamma V_S$ instead of just past zero. That delay is the cost of the noise immunity.

### Limitations

The model above assumes the op-amp output reaches exactly $\pm V_S$. A real 741 saturates somewhat inside its supply voltages, so the thresholds are a little smaller than $\gamma V_S$; measure the actual rails when matching a design. The switching is also not instantaneous: the lecture's demonstration starts with the slew rate of an op-amp without feedback, a reminder that the vertical edges of the loop are limited by how fast the output can move.


## 12.5 The relaxation oscillator

### Wiring a memory to a slow clock

A Schmitt trigger changes state only when its input crosses a threshold. If the input is itself produced by the output through an RC network, the circuit will keep changing state forever with no external input at all. That is the idea of the **relaxation oscillator**: the output charges a capacitor towards one rail, the capacitor reaches a threshold, the output flips to the other rail, the capacitor now charges the opposite way, and so on. The word *relaxation* refers to the capacitor slowly relaxing towards the rail that the output currently supplies, interrupted by abrupt jumps. The lecture summary describes the demo as using positive feedback to create an oscillator whose frequency depends on "the RC relaxation time of the feedback loop".

The circuit of the slides is the Schmitt trigger of Section 12.4 with its input connected not to a source but to a capacitor. A resistor $R$ runs from the output to the inverting input $v^-$. A capacitor $C$ runs from $v^-$ to ground, so its voltage is $v_C = v^-$. The non-inverting input is fed by the divider $R_1$ (to ground), $R_2$ (to the output), as before, $v^+ = \gamma v_O$ with $\gamma = R_1/(R_1+R_2)$. The slides take $R_1 = R_2$, so $\gamma = 1/2$.

There are now two feedback paths. The path through the divider is instantaneous and positive. The path through $R$ and $C$ is negative but delayed, because the capacitor voltage cannot jump. For a fast change the capacitor holds $v^-$ still and only the positive feedback acts; this is why the output flips abruptly. Over a longer time the capacitor follows the output: $v^-$ heads towards $v_O$, which lies beyond the threshold $\gamma v_O$ on exactly the side that flips the output. Neither rail is a resting state of the whole circuit, which is the reason for the continued oscillation.

### Tracing the cycle

Following the slides, assume $v_O = +V_S$ and $v_C = 0$ at $t = 0$.

1. While $v_O = +V_S$, the threshold is $v^+ = +\gamma V_S$ and the capacitor charges through $R$ towards $+V_S$ along $v_C = V_S(1 - e^{-t/RC})$. The output does not change until $v_C$ passes $\gamma V_S$.
2. At that moment $v^- > v^+$ and the output flips to $-V_S$. The threshold becomes $v^+ = -\gamma V_S$. The capacitor, now at $+\gamma V_S$, discharges and then charges negatively towards $-V_S$.
3. When $v_C$ falls to $-\gamma V_S$, $v^- < v^+$ and the output flips back to $+V_S$. The threshold returns to $+\gamma V_S$ and the capacitor charges upward from $-\gamma V_S$.

From then on, steps 2 and 3 repeat. The capacitor voltage oscillates between $-\gamma V_S$ and $+\gamma V_S$ and the output is a square wave between $-V_S$ and $+V_S$.

<!-- visual:f12-4 -->

The figure shows the capacitor voltage as a pattern of exponential arcs, each starting at one threshold and heading for a rail it never reaches, and the output as the square wave that records which rail the capacitor is heading for. Notice that the exponential arcs are cut off early, and that the square wave's edges coincide with the moments the capacitor voltage touches the dashed threshold lines.

### The period

Any first-order circuit that charges towards a final value $V_\infty$ from an initial value $V_0$ obeys $v_C(t) = V_\infty + (V_0 - V_\infty)e^{-t/RC}$. Setting $v_C = V_1$ and solving for the time gives

$$
t = RC\,\ln\frac{V_0 - V_\infty}{V_1 - V_\infty} .
$$

(To check: $V_1 - V_\infty = (V_0 - V_\infty)e^{-t/RC}$, so $e^{t/RC} = (V_0 - V_\infty)/(V_1 - V_\infty)$.) In the rising half-cycle the capacitor goes from $V_0 = -\gamma V_S$ to $V_1 = +\gamma V_S$ while heading for $V_\infty = +V_S$:

$$
t_{\text{up}} = RC\,\ln\frac{-\gamma V_S - V_S}{\gamma V_S - V_S} = RC\,\ln\frac{1+\gamma}{1-\gamma} .
$$

In the falling half-cycle the picture is mirrored, with $V_\infty = -V_S$, and the time is the same. The full period and frequency are therefore (in this section $T$ denotes the oscillation period, not the time constant of Section 12.2)

$$
T = 2RC\,\ln\frac{1+\gamma}{1-\gamma}, \qquad f = \frac{1}{T} = \frac{1}{2RC\ln\bigl((1+\gamma)/(1-\gamma)\bigr)} .
$$

Two features are worth noticing. The rail voltage $V_S$ cancelled: the frequency does not depend on the supply voltage, which is why this oscillator is a useful timing element. And the frequency is inversely proportional to $RC$: halving $R$ doubles $f$, which is what the demonstration does when it turns a potentiometer in the feedback loop to change the pitch of the tone played on a speaker. For $\gamma = 1/2$, $\ln\bigl((3/2)/(1/2)\bigr) = \ln 3$ and $T = 2RC\ln 3 \approx 2.197\,RC$.

> **Worked example 12.4: a 455 Hz oscillator**
>
> (Author's numbers.) Take $R_1 = R_2$ ($\gamma = 1/2$), $R = 10\ \text{k}\Omega$, $C = 0.1\ \mu\text{F}$ and $V_S = 12$ V. Then $RC = 1$ ms.
>
> Period: $T = 2(1\text{ ms})\ln 3 = 2.197$ ms. Frequency: $f = 1/T = 455.1$ Hz. The capacitor swings between $-6$ V and $+6$ V while the output swings between $-12$ V and $+12$ V.
>
> Start-up, as on the slide ($v_O = +V_S$, $v_C = 0$): the first rise from 0 to $+6$ V takes $RC\ln\bigl(12/(12-6)\bigr) = RC\ln 2 = 0.693$ ms, shorter than the later half-periods of $RC\ln 3 = 1.099$ ms because the capacitor did not have to start from $-6$ V. After that the oscillation is periodic.
>
> Check by direct evaluation: at $t = 1.099$ ms after the first flip the capacitor is at $-12 + 18e^{-1.099} = -12 + 18/3 = -6$ V. That matches the lower threshold.

The interactive below lets you change $R$, $C$ and $\gamma$ and see the waveforms.

<!-- visual:i12-2 -->

Try to predict, before you move a slider, what happens to $f$ when you double $C$, and then when you change $\gamma$ from $1/2$ to $0.2$. Notice that when $\gamma$ is small the capacitor swings over only a small part of its exponential, so its arcs look like straight lines and the capacitor voltage approximates a triangle wave (the extra demonstration in the course set, where feedback is placed around a Schmitt trigger and a capacitor added, produces both triangle and square waves). When $\gamma$ is close to 1, the capacitor must go nearly all the way to the rail, and the period becomes very long.

> **Key idea: relaxation oscillator**
>
> A Schmitt trigger whose input is the output filtered through an RC network oscillates with period $T = 2RC\ln\frac{1+\gamma}{1-\gamma}$, independent of the supply voltage. The output state sets the threshold; the capacitor measures the time to reach it.

### A clock with unipolar rails

The homework for this lecture builds its system clock the same way but with a single supply. A CMOS inverter whose input–output characteristic has hysteresis plays the role of the Schmitt trigger and the op-amp together. Its output is $V_S$ when the input is below a lower threshold $V_L$ and is $0$ when the input is above an upper threshold $V_H$; between $V_L$ and $V_H$ it keeps its previous value. (This is the characteristic defined in the homework figure.) A resistor $R$ from the output to the input and a capacitor $C$ from the input to ground complete the oscillator. A second inverter acts as a buffer. In the laboratory the same job is done by a 74HC14 inverter chip.

The capacitor voltage $v_{CAP}$ obeys the same law as before, with different start and end points.

- *Output at 0 V:* $v_{CAP}$ has just risen to $V_H$, so the output switched to 0 V. The capacitor now discharges towards 0 V and the output switches again when $v_{CAP}$ reaches $V_L$. Using $t = RC\ln\frac{V_0 - V_\infty}{V_1 - V_\infty}$ with $V_0 = V_H$, $V_1 = V_L$, $V_\infty = 0$: $t_{0} = RC\ln\dfrac{V_H}{V_L}$.
- *Output at $V_S$:* $v_{CAP}$ has just fallen to $V_L$, so the output went to $V_S$. The capacitor charges towards $V_S$ and the output switches when it reaches $V_H$: $t_{S} = RC\ln\dfrac{V_S - V_L}{V_S - V_H}$.

The frequency is

$$
f = \frac{1}{t_0 + t_S} = \frac{1}{RC\left[\ln\dfrac{V_H}{V_L} + \ln\dfrac{V_S - V_L}{V_S - V_H}\right]} .
$$

> **Worked example 12.5: the 8 kHz clock**
>
> The homework data are $V_L = 1.8$ V, $V_H = 3.0$ V and $V_S = 5.0$ V, with a target of 8 kHz. Then $\ln(3.0/1.8) = 0.5108$ and $\ln(3.2/2.0) = 0.4700$, so $t_0 + t_S = 0.9808\,RC$. For $f = 8$ kHz we need $RC = 1/(8000 \cdot 0.9808) = 127.4\ \mu\text{s}$.
>
> Only the product is fixed, so we choose one component. The values here are the author's choice and not necessarily those of the original kit. Take $C = 10$ nF. Then $R = 12.74\ \text{k}\Omega$; a 12 kΩ resistor in series with 680 Ω gives 12.68 kΩ and a frequency of $1/(0.9808 \cdot 12.68\text{ k}\Omega \cdot 10\text{ nF}) = 8.04$ kHz, about 0.5 % above the target.
>
> The waveforms: $v_{CAP}$ is a pattern of rising and falling exponential arcs between 1.8 V and 3.0 V, of nearly equal duration, so it looks roughly like a triangle wave; $v_{OSC}$ is a square wave between 0 V and 5 V that is high for $t_S = 0.470\,RC$ and low for $t_0 = 0.511\,RC$, a duty cycle of $0.470/0.981 = 47.9\ \%$ high; $v_{CLK}$ is the same square wave inverted by the buffer, so it is high for 52.1 % of the period.

### Why a digital system wants a clock

The lecture slides end this part with the reason a clock matters. A sender transmits a string of bits, for example 1, 1, 0, on a single wire. The receiver cannot tell where one bit ends and the next begins unless both agree on a common time base. A clock gives that agreement: the receiver looks at the signal only at particular instants, for instance whenever the clock is high. In the slides' words, this is a *discretization of time*: one bit of information is associated with an interval of time, a clock cycle. The audio playback system in the next section runs on exactly such a clock. Each clock tick advances a counter, which selects the next stored sample.

## 12.6 A mixed-signal system: the audio playback project

Real devices sit on the boundary between the physical world, which is analog, and computation, which is digital. Lecture 21 hands out an article on mixed-signal chips and announces that the last homework and Lab 4 involve designing and building such a circuit. A **mixed-signal** circuit contains both analog and digital parts. The design project is an audio playback system, which reads stored sound samples from memory and turns them into sound through a headphone or speaker.

### The signal path

Figure 1 of Homework 11 is the block diagram: *clock → counter → memory → D/A converter → low-pass filter → volume control → headphone*.

<!-- visual:f12-5 -->

Read it in two halves. The left half, clock, counter and memory, is digital: its signals take only two voltage values and are moved one step per clock pulse. The right half, converter, filter and volume control, is analog: its signals are continuous voltages that must be reproduced with accurate amplitude. The D/A converter is the boundary.

The numbers of the system are specified by the homework.

- Memory: 131 072 samples, with addresses 0 to 131 071. Since $131\,072 = 2^{17}$, the address needs 17 bits and the counter is a 17-bit counter.
- Sample rate: the audio was sampled at 8 kHz. The counter is advanced by an 8 kHz clock, so samples come out at the same rate they went in. The recording lasts $131\,072/8000 = 16.384$ s, and the counter then returns to 0 and the sound repeats.
- Sample size: each sample is an 8-bit number, a value between 0 and 255. In the homework's convention, 0 stands for the most positive signal voltage and 255 for the most negative one.

### Sampling and quantization

Recording turns a continuous signal into numbers in two separate steps. **Sampling** measures the voltage only at the instants $t = n/f_s$, where $f_s = 8$ kHz is the sample rate: everything between samples is discarded. **Quantization** rounds each measured voltage to the nearest of a finite set of levels: with 8 bits there are $2^8 = 256$ levels, numbered 0 to 255. Sampling is discretization in time and quantization is discretization in amplitude.

The output range of the converter is designed to be 2.5 V wide (Section 12.7), so with 255 steps between the 256 levels one step is

$$
\Delta = \frac{2.5\ \text{V}}{255} = 9.80\ \text{mV} .
$$

Rounding to the nearest level gives an error of at most $\Delta/2 = 4.9$ mV, which is small compared with the 2.5 V range, about 0.2 %. Quantization is a source of error that cannot be recovered. Lab exercise 4-11 invites you to disconnect the least significant data bits and listen: removing the $k$ lowest bits leaves $2^{8-k}$ levels and a step $2^k$ times larger. For $k = 4$ the step is $16 \times 9.80 = 157$ mV, and a quiet passage whose swing is smaller than that step is reduced to at most a single level change, so it is largely lost.

### Reconstruction and the need for a filter

The converter does not output a smooth curve through the samples. As the homework describes, it holds each value until the next one arrives, a *piecewise constant* reconstruction, which is a staircase. A staircase has sharp edges, and sharp edges contain high-frequency components that were not in the original sound. The homework explains that this is a consequence of sampling, quantization and reconstruction, with the detailed theory deferred to the next course, 6.003. The remedy is the low-pass filter after the converter: it passes the audio frequencies and attenuates the staircase's high-frequency content.

> **Beyond the course: how much does the hold itself change the sound?**
>
> Holding each sample for one sample period $T_s = 1/f_s$ is equivalent to a filter with gain $|\operatorname{sinc}(f/f_s)| = \bigl|\sin(\pi f/f_s)/(\pi f/f_s)\bigr|$. At $f = f_s/2 = 4$ kHz, the gain is $\sin(\pi/2)/(\pi/2) = 2/\pi = 0.637$, which is $-3.9$ dB. This is a result of later courses and is used here only to explain why high notes in a hold-based playback sound slightly dull, and why a low-pass filter with a corner near 4 kHz (half the sample rate) is a reasonable choice for the project.

The sections that follow design the converter, the filter and the volume control one by one, as the homework does. The clock was designed in Section 12.5.

## 12.7 The digital-to-analog converter

### The problem

The memory delivers each sample as eight voltages, one per bit, either about 0 V (logical low) or about 5 V (logical high). We must produce a single voltage proportional to the number the eight bits represent. If bit $i$ is $DB_i \in \{0, 1\}$, the number is

$$
N = \sum_{i=0}^{7} 2^i\,DB_i , \qquad 0 \le N \le 255 .
$$

The homework asks for

$$
v_{DAC} = -2.5\ \text{V}\cdot\frac{N}{255}
$$

when the offset voltage $v_{OFF} = 0$: each successive bit gets twice the weight of the previous one, and the output spans 0 V to $-2.5$ V in steps of $-2.5/255$ V. The reason for 2.5 V is the headphone rating of about $\pm 1.25$ V: the full output range of 2.5 V must be centred on zero with a peak of 1.25 V. The output is negative because the converter is built from an inverting amplifier.

### The circuit and an assumption about the figure

The converter is a ladder of resistors $R_1$ and $2R_1$ feeding the inverting input of an op-amp with feedback resistor $R_2$, with the offset source $v_{OFF}$ on the non-inverting input. The figure in the homework is not machine-readable in the course text I worked from, so I define the ladder explicitly and then check that it reproduces the requirements stated in the homework (the weights, the 2.5 V range, the centring). The ladder has nodes $n_0, n_1, \dots, n_7$. Bit $i$ drives node $n_i$ through a resistor $2R_1$. A resistor $R_1$ joins each node $n_i$ to the next node $n_{i+1}$. The lowest node $n_0$ also has an extra $2R_1$ to ground (the termination). The highest node $n_7$ is the inverting input of the op-amp; $R_2$ connects the output $v_{DAC}$ back to it.

> **Warning: a reconstruction, not a quotation**
>
> The ladder topology above is the author's reading of the converter in the homework, chosen because it is the standard $R$–$2R$ arrangement and because it reproduces every number the homework requires. If your copy of the figure differs, redo the analysis below with your topology; the method does not change.

### Analysis by superposition

By superposition we find the effect of each source separately with all other sources set to zero (bits grounded, offset zero). The inverting input is held at $v_{OFF}$ by the negative feedback (ideal op-amp), so we may regard node $n_7$ as a fixed voltage and compute the current that the ladder injects into it.

*Resistance looking left.* Let $\rho_k$ be the resistance to ground seen at node $n_k$, with its own leg grounded and everything on the left in place, but without the resistor to the right. At $n_0$ there are two $2R_1$ in parallel, so $\rho_0 = R_1$. For the next node, $\rho_1 = 2R_1 \parallel (R_1 + \rho_0) = 2R_1 \parallel 2R_1 = R_1$. In general, if $\rho_{k-1} = R_1$ then $R_1 + \rho_{k-1} = 2R_1$ and $\rho_k = 2R_1 \parallel 2R_1 = R_1$. By induction $\rho_k = R_1$ for every node. This self-repeating property is the point of the $R$–$2R$ ladder.

*One bit.* If only bit $i$ is non-zero, with voltage $v_i$, then at node $n_i$ the source $v_i$ sits behind $2R_1$ and the rest of the ladder to the left presents $2R_1$ to ground (for $i \ge 1$ this is $R_1 + \rho_{i-1}$; for $i = 0$ it is the termination). This is a divider with equal resistors: the Thevenin equivalent at $n_i$ is a voltage $v_i/2$ behind $2R_1 \parallel 2R_1 = R_1$. Moving one node to the right adds a series $R_1$, making $2R_1$, and at the next node $n_{i+1}$ it meets that node's own leg of $2R_1$ to ground: another equal divider, which halves the voltage again and returns the resistance to $R_1$. After reaching $n_7$, the open-circuit voltage from bit $i$ is $v_i/2$ halved $7 - i$ more times,

$$
V_i = \frac{v_i}{2}\cdot\frac{1}{2^{7-i}} = \frac{v_i}{2^{8-i}} ,
$$

behind a resistance $R_1$. By superposition the whole ladder, seen from $n_7$, is a Thevenin source

$$
V_T = \sum_{i=0}^{7}\frac{v_i}{2^{8-i}} = \frac{1}{256}\sum_{i=0}^{7} 2^i v_i , \qquad R_T = R_1 .
$$

*The op-amp stage.* The node $n_7$ is held at $v_{OFF}$, so the Thevenin source drives the current $(V_T - v_{OFF})/R_1$ into the node, and the feedback resistor must carry the same current away (an ideal op-amp draws none): $v_{DAC} = v_{OFF} - R_2\,(V_T - v_{OFF})/R_1$, or

$$
v_{DAC} = \Bigl(1 + \frac{R_2}{R_1}\Bigr) v_{OFF} - \frac{R_2}{R_1}\,V_T .
$$

For logic voltages of 5 V, $v_i = 5\,DB_i$ and $V_T = \dfrac{5}{256}N$, so

$$
v_{DAC} = \Bigl(1 + \frac{R_2}{R_1}\Bigr) v_{OFF} - \frac{5R_2}{256R_1}\,N .
$$

*Choosing $R_2$.* With $v_{OFF} = 0$ the required output is $-2.5N/255$. Matching the coefficients of $N$:

$$
\frac{5R_2}{256R_1} = \frac{2.5}{255} \quad\Longrightarrow\quad R_2 = \frac{128}{255}\,R_1 \approx 0.502\,R_1 .
$$

*Choosing $v_{OFF}$.* Centring requires $v_{DAC} = +1.25$ V for $N = 0$:

$$
\Bigl(1 + \frac{128}{255}\Bigr)v_{OFF} = 1.25 \quad\Longrightarrow\quad v_{OFF} = 1.25\cdot\frac{255}{383} = 0.832\ \text{V} .
$$

For $N = 255$ the output is then $1.25 - 2.5 = -1.25$ V, as required.

<!-- visual:f12-6 -->

The figure shows the staircase of all 256 output levels and the contribution of each bit. Notice that the highest bit alone moves the output by about half the full range ($128/255$ of it), and the lowest by $1/255$ of it; equal steps from the one-bit changes in the middle of the code are simply sums of these contributions.

> **Worked example 12.6: one converter, start to finish**
>
> Take $R_1 = 10\ \text{k}\Omega$ (the homework's value). Then $R_2 = 128/255 \times 10\ \text{k}\Omega = 5.020\ \text{k}\Omega$. Suppose the memory outputs the code 200, which is binary 11001000, so $DB_7 = DB_6 = DB_3 = 1$ and the rest are 0.
>
> The weights: $N = 128 + 64 + 8 = 200$. With $v_{OFF} = 0$: $v_{DAC} = -2.5 \cdot 200/255 = -1.961$ V. With the offset set to centre the output: $v_{DAC} = 0.832\cdot(383/255) - 1.961 = 1.25 - 1.961 = -0.711$ V.
>
> Resolution: one step of the code changes $v_{DAC}$ by $2.5/255 = 9.80$ mV, the quantization step of Section 12.6.
>
> A practical remark: a 5.02 kΩ resistor is not a standard value. With 5.1 kΩ, the full-scale output with $v_{OFF}=0$ is $5(255/256)(5.1/10) = 2.540$ V rather than 2.5 V, a 1.6 % error in volume; the Lab 4 text tells you to adjust $R_2$ until the filtered output peaks at about 2.5 V peak to peak.

### Loading and the check in the lab

The lab prepares a table of expected output when each bit alone is at 5 V (the others at 0 V), based on the actual resistor values. These are $-2.5\cdot 2^i/255$ V for $v_{OFF} = 0$, running from $-9.8$ mV for bit 0 up to $-1.255$ V for bit 7, and they double from one bit to the next. If one measured value breaks that doubling pattern, the fault is in the part of the ladder that bit drives.

## 12.8 The low-pass filter

### What it must do

After the converter, the signal is a staircase updated 8000 times a second. The ear should hear the smooth curve the staircase approximates. The filter must therefore pass the audio band almost unchanged and strongly attenuate everything well above it. The homework specifies a second-order active filter and asks for a corner near $\omega_{LPF} \approx 2\pi \times 4000$ rad/s, which is half the sample rate.

### The circuit (reading of the figure)

As with the converter, the figure is not machine-readable in the extracted text, so I state the circuit I analyse. Two resistors $R$ are in series between the input $v_{DAC}$ and the non-inverting input of an op-amp connected as a voltage follower, so that $v_{LPF}$ equals the voltage at the non-inverting input. Capacitor $C_2$ connects the non-inverting input to ground. Capacitor $C_1$ connects the junction of the two resistors to the output. This is a standard unity-gain second-order low-pass arrangement, and it matches the element list of the homework figure ($R$, $R$, $C_1$, $C_2$, one op-amp).

### The transfer function

Work in sinusoidal steady state with complex amplitudes $V_{dac}$, $V_{lpf}$, and let $V_a$ be the voltage at the junction of the two resistors. The ideal op-amp draws no input current and the follower has $V_{lpf}$ at its non-inverting input. A capacitor $C$ has current $j\omega C$ times the voltage across it.

*Node at the non-inverting input.* The only currents are through the second $R$ and through $C_2$:

$$
\frac{V_a - V_{lpf}}{R} = j\omega C_2\,V_{lpf} \quad\Longrightarrow\quad V_a = (1 + j\omega R C_2)\,V_{lpf} .
$$

*Node $a$.* Current arrives through the first $R$ and leaves through the second $R$ and through $C_1$ (whose far end is at $V_{lpf}$):

$$
\frac{V_{dac} - V_a}{R} = \frac{V_a - V_{lpf}}{R} + j\omega C_1\,(V_a - V_{lpf}) .
$$

Multiply by $R$ and rearrange: $V_{dac} = 2V_a - V_{lpf} + j\omega R C_1\,(V_a - V_{lpf})$. From the first equation, $V_a - V_{lpf} = j\omega R C_2\,V_{lpf}$. Substituting both,

$$
V_{dac} = V_{lpf}\bigl[\,2(1 + j\omega R C_2) - 1 + j\omega R C_1 \cdot j\omega R C_2\,\bigr] = V_{lpf}\bigl[\,1 - \omega^2 R^2 C_1 C_2 + 2j\omega R C_2\,\bigr].
$$

Therefore

$$
H_{LPF}(\omega) = \frac{V_{lpf}}{V_{dac}} = \frac{1}{1 - \omega^2R^2C_1C_2 + 2j\omega RC_2} .
$$

The magnitude comes from the square root of the sum of squares of the real and imaginary parts of the denominator:

$$
|H_{LPF}(\omega)| = \frac{1}{\sqrt{(1 - \omega^2R^2C_1C_2)^2 + 4\omega^2R^2C_2^2}}, \qquad \angle H_{LPF}(\omega) = -\operatorname{atan2}\!\bigl(2\omega RC_2,\; 1 - \omega^2R^2C_1C_2\bigr).
$$

Sanity checks: at $\omega = 0$ the denominator is 1, so the gain is 1 and the phase 0; as $\omega \to \infty$ the denominator grows like $\omega^2R^2C_1C_2$, so the gain falls like $1/\omega^2$, a slope of $-40$ dB per decade. A second-order filter should fall at that rate.

### Choosing the capacitors: the design condition

Many choices of $C_1$, $C_2$, $R$ give a low-pass filter. The homework picks one shape, a magnitude of the form

$$
|H_{LPF}(\omega)| = \frac{1}{1 + (\omega/\omega_{LPF})^2} .
$$

This is the magnitude of $1/(1 + j\omega/\omega_{LPF})^2$, a filter with two identical real poles. Expand the denominator of that expression: $(1 + j\omega\tau)^2 = 1 - \omega^2\tau^2 + 2j\omega\tau$, with $\tau = 1/\omega_{LPF}$. Comparing with our denominator, we need $\tau = RC_2$ from the imaginary part and $\tau^2 = R^2C_1C_2$ from the real part, which together give $R^2C_2^2 = R^2C_1C_2$, that is

$$
C_1 = C_2 = C, \qquad \omega_{LPF} = \frac{1}{RC} .
$$

The low-frequency asymptote of $|H|$ is 1 and the high-frequency asymptote is $(\omega_{LPF}/\omega)^2$. They are equal when $\omega = \omega_{LPF}$, so $\omega_{LPF}$ marks the end of the pass band, as the homework asks you to show. It is not the $-3$ dB frequency: at $\omega = \omega_{LPF}$ the gain is $1/(1+1) = 0.5$, which is $-6.02$ dB, and the $-3$ dB point is where $(\omega/\omega_{LPF})^2 = \sqrt2 - 1$, that is $\omega = 0.644\,\omega_{LPF}$.

> **Worked example 12.7: a filter near 4 kHz**
>
> We need $RC \approx 1/(2\pi\cdot 4000) = 39.8\ \mu\text{s}$. The following values are the author's choice. Take $C_1 = C_2 = 10$ nF; then $R = 3.98\ \text{k}\Omega$, and the nearest common value 3.9 kΩ gives $\omega_{LPF} = 1/(3.9\text{ k}\Omega\cdot 10\text{ nF}) = 25\,641$ rad/s, which is $f_{LPF} = 4081$ Hz.
>
> Expected behaviour for the 2 V peak-to-peak test inputs of the lab (a table the pre-lab asks for):
>
> | Frequency | $\lvert H\rvert$ | Output (V pp) | Phase |
> |---|---|---|---|
> | 4 kHz | 0.510 | 1.020 | $-88.9^\circ$ |
> | 8 kHz | 0.2065 | 0.413 | $-125.9^\circ$ |
> | 16 kHz | 0.0611 | 0.122 | $-151.4^\circ$ |
>
> For instance at 8 kHz, $f/f_{LPF} = 1.960$, so $|H| = 1/(1 + 3.843) = 0.2065$ and the phase is $-2\arctan(1.960) = -125.9^\circ$.

<!-- visual:f12-7 -->

The figure shows the magnitude (in dB) and phase of this filter and of the volume control of the next section on a logarithmic frequency axis. Look for the corner at $f_{LPF}$, the $-40$ dB per decade fall beyond it, and the phase approaching $-180^\circ$.

> **Beyond the course: a sharper shape**
>
> If you choose $C_1 = 2C_2$ instead, the denominator magnitude becomes $\sqrt{1 + (\omega R C_2\sqrt2)^4}$, so $|H| = 1/\sqrt{1 + (\omega/\omega_0)^4}$ with $\omega_0 = 1/(\sqrt2\,RC_2)$. This is the maximally flat (Butterworth) second-order response: it stays closer to 1 inside the pass band and the gain at $\omega_0$ is $0.707$ ($-3$ dB). The homework as extracted prints the double-pole magnitude with a square, so Worked example 12.7 follows that; Exercise 12 explores the other choice.

## 12.9 The volume control

### Circuit and transfer function

The last analog block is an inverting amplifier with two special features. The input signal $v_{LPF}$ reaches the inverting input through a capacitor $C$ in series with a resistor $R_1$, the feedback resistor $R_2$ is a potentiometer so that the gain can be adjusted, and the non-inverting input is grounded. The output drives the headphone.

For an ideal op-amp with the inverting input a virtual ground, the current into the input is $V_{lpf}/(R_1 + 1/(j\omega C))$ and it all flows through $R_2$, so $V_{out} = -R_2 I$:

$$
H_{AMP}(\omega) = \frac{V_{out}}{V_{lpf}} = -\frac{R_2}{R_1 + \dfrac{1}{j\omega C}} = -\frac{R_2}{R_1}\cdot\frac{j\omega R_1C}{1 + j\omega R_1C} .
$$

(Multiply the numerator and denominator by $j\omega C$ to get the second form.) Define $\omega_{AMP} = 1/(R_1C)$. The magnitude and phase are

$$
|H_{AMP}(\omega)| = \frac{R_2}{R_1}\cdot\frac{\omega/\omega_{AMP}}{\sqrt{1 + (\omega/\omega_{AMP})^2}} , \qquad \angle H_{AMP} = -90^\circ - \arctan\!\left(\frac{\omega}{\omega_{AMP}}\right).
$$

The phase is $-90^\circ$ at low frequency (the gain is that of a differentiator) and tends to $-180^\circ$ (an ordinary inversion) at high frequency.

### Corner and design

At low frequencies the magnitude behaves like $(R_2/R_1)(\omega/\omega_{AMP})$, rising with frequency; at high frequencies it levels at $R_2/R_1$. These two asymptotes intersect where $\omega/\omega_{AMP} = 1$, so $\omega_{AMP} = 1/(R_1C)$, as the homework asks.

The capacitor makes the stage a high-pass filter. Its purpose, stated in the homework, is to block any DC voltage that would reach the headphone, for example if the converter's offset were misadjusted. At $\omega = 0$ the capacitor carries no current and the gain is exactly zero, so a constant voltage at the input produces no output.

The design conditions are $\omega_{AMP} \le 2\pi \times 100$ rad/s (so that the whole audio band, above about 100 Hz, passes) and a maximum gain of 1, which means $R_2 = R_1$ when the potentiometer is at its top setting.

> **Worked example 12.8: choosing the volume control**
>
> (Author's choice of values.) Take $R_1 = 10\ \text{k}\Omega$ and a 10 kΩ potentiometer for $R_2$. We need $1/(2\pi R_1C) \le 100$ Hz, that is $C \ge 1/(2\pi\cdot 10^4\cdot 100) = 0.159\ \mu\text{F}$. The value $C = 0.22\ \mu\text{F}$ is a common one and gives $f_{AMP} = 1/(2\pi\cdot 10\text{ k}\Omega\cdot 0.22\ \mu\text{F}) = 72.3$ Hz.
>
> With $R_2 = R_1$ (full volume), the lab table values for a 2 V peak-to-peak input are:
>
> | Frequency | $\lvert H\rvert$ | Output (V pp) | Phase |
> |---|---|---|---|
> | 10 Hz | 0.1369 | 0.274 | $-97.9^\circ$ |
> | 100 Hz | 0.8102 | 1.620 | $-144.1^\circ$ |
> | 1 kHz | 0.9974 | 1.995 | $-175.9^\circ$ |
>
> For example at 100 Hz, $x = f/f_{AMP} = 1.382$, so $|H| = 1.382/\sqrt{1 + 1.382^2} = 0.8102$ and the phase is $-90^\circ - \arctan 1.382 = -144.1^\circ$. At 10 Hz, well below the corner, the volume stage attenuates strongly, which is the intended behaviour.

## 12.10 Putting the blocks together, and building it

### Why each block can be designed alone

In the full system the converter drives the filter, which drives the volume control. Each stage loads the one before it. Homework Problem 5 asks why the three blocks could nevertheless be analysed in isolation.

The answer is the output of each block. The converter and the filter both end in an op-amp. An ideal op-amp output is an ideal voltage source: its voltage is $v_{DAC}$, $v_{LPF}$ regardless of the current drawn. Whatever the next stage's input network does, it only changes the current taken from the source, not the voltage, so the transfer function of the stage that drives it is unchanged. In the same way each stage's own analysis assumed an ideal voltage source at its input, and that is what it is given.

The limits of this argument are the limits of the ideal op-amp. A real 741 has a small but non-zero output resistance and a maximum output current. The input resistance of a following stage, for example the volume control, is close to $R_1$ at frequencies well above its corner $f_{AMP}$ (there the capacitor is nearly a short; at 100 Hz its impedance is still about 7.2 kΩ), so the load is about $10\ \text{k}\Omega$; a source with 10 kΩ of its own output resistance would lose half of the signal, $20\log_{10}(1/2) = -6.02$ dB. That is why the design uses an op-amp on the output of each block and why you should not insert an unbuffered resistor network between stages.

### The laboratory sequence

Lab 4 builds the system one block at a time, and the order matters. First the clock is built from two inverters of a 74HC14 chip and checked on the oscilloscope: $v_{CLK}$ must stay between 0 V and 5 V, because the counter it will drive could be damaged by anything else, and its frequency must be near 8 kHz. Only then is the clock connected to the counter, and the data bits are checked for activity. The converter is tested with each input bit connected alone to 5 V, comparing with the pre-lab table. The converter is then connected to the memory output, where you see the audio staircase, and the offset is set to centre it around zero. Then the filter is tested alone with a function generator at several frequencies against the table, followed by the connection to the converter, where the output looks smoother. The volume control is tested alone, connected to the speaker, and finally the whole chain is assembled. The lab also requires turning the power off before changing any wiring.

The checks all follow the same pattern: predict the numbers in advance from the design (pre-lab), measure each block against the prediction, and connect it only when it agrees. The optional experiments are instructive. Removing the filter lets you hear the effect of the staircase; disconnecting the least significant bits, with and without the filter, shows how many bits are needed for the signal to remain intelligible.

### The whole system in numbers

| Block | Key relation | Value used in this chapter |
|---|---|---|
| Clock | $f = 1/\bigl(RC[\ln(V_H/V_L) + \ln((V_S-V_L)/(V_S-V_H))]\bigr)$ | 8.04 kHz ($R = 12.68$ kΩ, $C = 10$ nF) |
| Counter and memory | $2^{17}$ addresses at 8 kHz | 16.384 s of audio |
| D/A converter | $v_{DAC} = (1+R_2/R_1)v_{OFF} - 5R_2N/(256R_1)$ | $R_2 = 128R_1/255$, $v_{OFF} = 0.832$ V |
| Low-pass filter | $\lvert H\rvert = 1/(1+(\omega/\omega_{LPF})^2)$, $\omega_{LPF} = 1/RC$ | 4081 Hz ($R = 3.9$ kΩ, $C = 10$ nF) |
| Volume control | $H = -(R_2/R_1)\,j\omega/\omega_{AMP}/(1 + j\omega/\omega_{AMP})$ | 72.3 Hz corner, gain 0 to 1 |

The three analog blocks (converter, filter, volume control) all use the op-amp with *negative* feedback, so that the op-amp's huge gain is tamed into a precise amplifier. The one block that relies on positive feedback is the clock: whether it is built as the op-amp relaxation oscillator of Section 12.5 or, as in the lab, from a hysteretic (Schmitt-trigger) inverter, it uses that feedback to build the signal that paces the entire digital half. This division of labour is the main lesson of the chapter: negative feedback gives precision, positive feedback gives decisions and timing.

## 12.11 Exercises

1. **(Concept)** For the dynamic op-amp model of Section 12.2, classify each case as stable, unstable or (approximately) neutral and say why: (a) $\gamma^- = 0.5$, $\gamma^+ = 0.2$; (b) $\gamma^- = 0.1$, $\gamma^+ = 0.5$; (c) $\gamma^- = \gamma^+ = 0.3$ with $A = 10^5$ and $RC = 10$ ms. For (c) give $T$ and the exact value of $\gamma^- - \gamma^+$ that would make $T$ infinite.
2. **(Computation)** In the dynamic model take $A = 2\times 10^5$, $RC = 8$ ms, $\gamma^- = 0.45$ and $\gamma^+ = 0.55$. Find $T$. A 2 mV disturbance appears at the output. How long does it take to reach 10 V according to the linear model (ignoring slew-rate limits)?
3. **(Computation)** A comparator with $V_S = 10$ V has its non-inverting input grounded and the input $v_{IN}(t) = 1 + 4\sin\omega t$ volts on the inverting input. What fraction of each period is the output at $-V_S$? What is the average output voltage?
4. **(Computation)** A Schmitt trigger has $V_S = 12$ V, $R_1 = 3\ \text{k}\Omega$ and $R_2 = 9\ \text{k}\Omega$, with the input on the inverting terminal. Find the thresholds and the loop width. Starting with $v_O = +12$ V, give the output after each value of the input sequence 0, 5, 0, $-2$, $-4$, 0, 2, 4 volts applied one after the other.
5. **(Design)** With $V_S = 15$ V, design the divider of a Schmitt trigger so that the thresholds are $\pm 1.5$ V, using $R_1 = 1\ \text{k}\Omega$. What peak noise amplitude on a monotonically rising signal can it tolerate?
6. **(Derivation)** A relaxation oscillator (Section 12.5) has asymmetric rails, $+V_1$ and $-V_2$, and divider fraction $\gamma$. Show that the thresholds are $+\gamma V_1$ and $-\gamma V_2$, find the two half-periods, and evaluate the period for $V_1 = 10$ V, $V_2 = 5$ V, $\gamma = 1/2$ and $RC = 1$ ms.
7. **(Computation)** A relaxation oscillator has $R_1 = R_2$, $R = 22\ \text{k}\Omega$ and $C = 47$ nF. Find its period and frequency. What audio note is it near?
8. **(Computation)** Repeat for $R_1 = 1\ \text{k}\Omega$, $R_2 = 4\ \text{k}\Omega$, $R = 10\ \text{k}\Omega$, $C = 0.1\ \mu\text{F}$, and give the thresholds as fractions of $V_S$.
9. **(Design)** Design the unipolar clock of Section 12.5 for 10 kHz with $V_L = 1.5$ V, $V_H = 3.5$ V, $V_S = 5$ V and $C = 4.7$ nF. Give $R$ and the duty cycle of $v_{OSC}$.
10. **(Computation)** Redesign the converter of Section 12.7 for $R_1 = 20\ \text{k}\Omega$. Find $R_2$, $v_{OFF}$ and, for the memory code $178$ (binary 10110010), the output with and without the offset.
11. **(Proof)** Take a 3-bit version of the ladder of Section 12.7 (nodes $n_0, n_1, n_2$, legs $2R$ to the bit voltages $v_0, v_1, v_2$, a termination $2R$ at $n_0$, resistors $R$ between neighbouring nodes) with $n_2$ held at 0 V by the op-amp. By nodal analysis show that the current flowing into $n_2$ is $v_0/(8R) + v_1/(4R) + v_2/(2R)$.
12. **(Derivation)** (a) For the filter of Section 12.8 with $C_1 = 2C_2$, show that $|H_{LPF}| = 1/\sqrt{1 + (\omega/\omega_0)^4}$ and find $\omega_0$ in terms of $R$ and $C_2$. (b) For $R = 3.9\ \text{k}\Omega$, $C_2 = 10$ nF, $C_1 = 20$ nF, give $f_0 = \omega_0/2\pi$ and the gain at $f_0$.
13. **(Computation)** Design the double-pole filter of Section 12.8 for a corner $f_{LPF} \approx 3$ kHz with $C_1 = C_2 = 22$ nF. Compute $R$, choose the nearest value 2.4 kΩ, and give the gain (in dB) and phase at 8 kHz for that choice.
14. **(Computation)** A volume control has $R_1 = 4.7\ \text{k}\Omega$, $R_2 = 9.4\ \text{k}\Omega$ and $C = 0.47\ \mu\text{F}$. Find $f_{AMP}$, the high-frequency gain, and the gain and phase at 50 Hz.
15. **(Application)** A playback system has $2^{20}$ eight-bit samples. How long does it play at 8 kHz and at 16 kHz? How many address bits does the counter need? If the samples were reduced to 6 bits across the same 2.5 V range, what would the quantization step be?
16. **(Concept)** Explain why the blocks of the audio system can be designed independently. Then suppose the filter output were taken from an unbuffered resistor network with 10 kΩ output resistance and fed the volume control of Exercise 14 at a frequency far above its corner. By what factor and how many decibels is the signal reduced?
17. **(Concept)** The thresholds of a Schmitt trigger scale with $V_S$, yet the oscillation frequency of Section 12.5 does not depend on $V_S$. Explain why, and confirm it by computing the period for $V_S = 5$ V and $V_S = 12$ V with $\gamma = 1/2$ and $RC = 1$ ms.

### Solutions

> **Solution 12.1**
>
> The sign of $1 + A(\gamma^- - \gamma^+)$ decides. (a) $\gamma^- - \gamma^+ = 0.3 > 0$: stable; more of the output goes to the inverting input, so feedback is net negative. (b) $\gamma^- - \gamma^+ = -0.4$: unstable; net positive feedback, and the output runs to a rail. (c) $\gamma^- - \gamma^+ = 0$: $1/T = (1 + 0)/RC$, so $T = RC = 10$ ms, which is stable but with the slow time constant of the RC network alone, not a runaway.
>
> The lecture calls the equal case neutral because it neglects the "1" next to $A(\gamma^- - \gamma^+)$. Exactly, $T$ is infinite when $1 + A(\gamma^- - \gamma^+) = 0$, that is $\gamma^- - \gamma^+ = -1/A = -10^{-5}$. For $A = 10^5$ this is a $10^{-5}$ difference in fractions, far too small to build with real resistors, which is why in practice a circuit with nominally equal fractions is either slightly stable or slightly unstable.

> **Solution 12.2**
>
> $1 + A(\gamma^- - \gamma^+) = 1 + 2\times 10^5(-0.1) = -19\,999$. So $T = 0.008/(-19\,999) = -4.0002\times 10^{-7}$ s, about $-0.4\ \mu\text{s}$. The disturbance grows as $0.002\,e^{t/|T|}$. Setting this to 10 V: $e^{t/|T|} = 5000$, $t = |T|\ln 5000 = 4.0002\times 10^{-7}\times 8.517 = 3.41\ \mu\text{s}$.

> **Solution 12.3**
>
> The output is at $-V_S$ while $v^- > v^+ = 0$, that is while $1 + 4\sin\omega t > 0$, or $\sin\omega t > -1/4$. The angles $\theta$ with $\sin\theta < -1/4$ form one arc per period, symmetric about $3\pi/2$, with half-width $\pi/2 - \arcsin(1/4)$, so its length is $\pi - 2\arcsin(1/4)$. So the fraction of time at $+V_S$ is $(\pi - 2\arcsin 0.25)/2\pi = 0.5 - \arcsin(0.25)/\pi = 0.4196$, and the fraction at $-V_S$ is $1 - 0.4196 = 0.5804$.
>
> Average output: $-10(0.5804) + 10(0.4196) = -1.609$ V (more precisely $-1.6086$ V). Check: the DC offset of 1 V makes the input positive more often than negative, so the average output is negative, as found.

> **Solution 12.4**
>
> $\gamma = R_1/(R_1+R_2) = 3/12 = 0.25$, so the thresholds are $\pm 0.25\times 12 = \pm 3$ V and the loop width is 6 V. Starting at $+12$ V (threshold $+3$ V):
>
> - $0$ V: below $+3$, stays $+12$ V.
> - $5$ V: above $+3$, flips to $-12$ V (threshold now $-3$ V).
> - $0$ V: above $-3$, stays $-12$ V.
> - $-2$ V: above $-3$, stays $-12$ V.
> - $-4$ V: below $-3$, flips to $+12$ V (threshold $+3$ V).
> - $0$ V: stays $+12$ V.
> - $2$ V: below $+3$, stays $+12$ V.
> - $4$ V: above $+3$, flips to $-12$ V.
>
> The outputs are $+12, -12, -12, -12, +12, +12, +12, -12$ V. The input 0 V occurs three times and gives $+12$ V, then $-12$ V, then $+12$ V again: the same input produces different outputs depending on what came before, which is the hysteresis. Every input inside the loop ($0$ and $\pm 2$ V) leaves the output unchanged.

> **Solution 12.5**
>
> $\gamma V_S = 1.5$ gives $\gamma = 0.1$. Then $R_1/(R_1+R_2) = 0.1$ means $R_1 + R_2 = 10R_1$, so $R_2 = 9R_1 = 9\ \text{k}\Omega$. Check: $v^+ = 15\times 1/(1+9) = 1.5$ V. By the rule of Section 12.4, a noise peak $a < \gamma V_S = 1.5$ V is tolerated on a steadily rising signal. The loop width is 3 V.

> **Solution 12.6**
>
> With the output at $+V_1$ the divider gives $v^+ = \gamma V_1$; at $-V_2$ it gives $v^+ = -\gamma V_2$, since the divider is linear. The capacitor voltage is the inverting input, so the output flips when $v_C$ reaches the current threshold.
>
> *Rising half* (output $+V_1$): $v_C$ goes from $-\gamma V_2$ to $+\gamma V_1$, heading for $V_1$. Using $t = RC\ln\frac{V_0 - V_\infty}{V_1' - V_\infty}$ with $V_0 = -\gamma V_2$, $V_\infty = V_1$ and target $\gamma V_1$:
>
> $t_1 = RC\ln\frac{-\gamma V_2 - V_1}{\gamma V_1 - V_1} = RC\ln\frac{V_1 + \gamma V_2}{(1-\gamma)V_1}$.
>
> *Falling half* (output $-V_2$): $v_C$ goes from $\gamma V_1$ to $-\gamma V_2$, heading for $-V_2$:
>
> $t_2 = RC\ln\frac{\gamma V_1 + V_2}{-\gamma V_2 + V_2} = RC\ln\frac{V_2 + \gamma V_1}{(1-\gamma)V_2}$.
>
> Numbers: $V_1 = 10$, $V_2 = 5$, $\gamma = 0.5$: $t_1 = RC\ln\frac{12.5}{5} = RC\ln 2.5 = 0.916$ ms and $t_2 = RC\ln\frac{10}{2.5} = RC\ln 4 = 1.386$ ms. Period $= 2.303$ ms $= RC\ln 10$. Check with $V_1 = V_2$: both reduce to $RC\ln\frac{1+\gamma}{1-\gamma}$, the symmetric result.

> **Solution 12.7**
>
> $RC = 22\ \text{k}\Omega \times 47\ \text{nF} = 1.034$ ms. With $\gamma = 1/2$, $T = 2RC\ln 3 = 2\times 1.034\times 1.0986 = 2.272$ ms and $f = 1/T = 440.2$ Hz, which is the pitch of the musical note A above middle C (440 Hz), to within 0.04 %.

> **Solution 12.8**
>
> $\gamma = 1/(1+4) = 0.2$; the thresholds are $\pm 0.2\,V_S$. $RC = 1$ ms. $T = 2RC\ln\frac{1.2}{0.8} = 2\ln 1.5 = 0.8109$ ms and $f = 1233$ Hz. Compared with $\gamma = 1/2$ (455 Hz for the same $RC$), the capacitor swings over a smaller range and the oscillator runs faster.

> **Solution 12.9**
>
> $t_0 = RC\ln(3.5/1.5) = 0.8473\,RC$ and $t_S = RC\ln\frac{5-1.5}{5-3.5} = RC\ln\frac{3.5}{1.5} = 0.8473\,RC$. The total is $1.6946\,RC$. For 10 kHz, $RC = 1/(10^4\times 1.6946) = 59.01\ \mu\text{s}$. With $C = 4.7$ nF, $R = 59.01\ \mu\text{s}/4.7\text{ nF} = 12.56\ \text{k}\Omega$. The two parts of the cycle are equal, so the duty cycle of $v_{OSC}$ is 50 %.

> **Solution 12.10**
>
> $R_2 = (128/255)R_1 = 10.04\ \text{k}\Omega$. The offset is independent of $R_1$ because only the ratio $R_2/R_1$ enters: $v_{OFF} = 1.25\times 255/383 = 0.832$ V. For code 178: $v_{DAC}(v_{OFF} = 0) = -2.5\times 178/255 = -1.745$ V. With the offset, $1.25 - 1.745 = -0.495$ V.

> **Solution 12.11**
>
> Put $n_2$ at 0 V and write the node equations for $n_0$ and $n_1$ (voltages $a_0$, $a_1$).
>
> Node $n_0$: $\dfrac{v_0 - a_0}{2R} - \dfrac{a_0}{2R} - \dfrac{a_0 - a_1}{R} = 0$, which gives $v_0 = 4a_0 - 2a_1$ after multiplying by $2R$.
>
> Node $n_1$: $\dfrac{v_1 - a_1}{2R} + \dfrac{a_0 - a_1}{R} - \dfrac{a_1 - 0}{R} = 0$, which gives $v_1 + 2a_0 - 5a_1 = 0$.
>
> The current into $n_2$ is $I = \dfrac{a_1}{R} + \dfrac{v_2}{2R}$ (from the resistor $R$ coming from $n_1$ and the leg to $v_2$).
>
> Solve for $a_1$ ($v_2$ does not enter these two equations, because its leg ends at $n_2$, which is held at 0 V): from the first, $a_0 = (v_0 + 2a_1)/4$. Substituting into the second: $v_1 + (v_0 + 2a_1)/2 - 5a_1 = 0$, so $v_1 + v_0/2 - 4a_1 = 0$, $a_1 = v_0/8 + v_1/4$. Then $I = a_1/R + v_2/(2R) = v_0/(8R) + v_1/(4R) + v_2/(2R)$. ∎
>
> Check with $v_0 = 1$ V, $v_1 = v_2 = 0$: $a_1 = 0.125$ V, $a_0 = (1 + 0.25)/4 = 0.3125$ V; node $n_0$ equation: $(1 - 0.3125)/2 - 0.3125/2 - (0.3125 - 0.125) = 0.34375 - 0.15625 - 0.1875 = 0$. ✓ The weights 1/8, 1/4, 1/2 are the 3-bit version of $1/2^{8-i}$ of the chapter.

> **Solution 12.12**
>
> (a) With $C_1 = 2C_2$, the denominator is $1 - 2\omega^2R^2C_2^2 + 2j\omega RC_2$. Put $u = \omega RC_2$. Its squared magnitude is $(1 - 2u^2)^2 + 4u^2 = 1 - 4u^2 + 4u^4 + 4u^2 = 1 + 4u^4$. Hence $|H| = 1/\sqrt{1 + 4u^4} = 1/\sqrt{1 + (\omega/\omega_0)^4}$ with $(\omega/\omega_0)^4 = 4u^4$, so $\omega_0 = 1/(\sqrt2\,RC_2)$.
>
> (b) $f_0 = 1/(2\pi\sqrt2\times 3.9\text{ k}\Omega\times 10\text{ nF}) = 2886$ Hz. At $\omega = \omega_0$, $|H| = 1/\sqrt2 = 0.707$, i.e. $-3.01$ dB.

> **Solution 12.13**
>
> $R = 1/(2\pi f_{LPF}C) = 1/(2\pi\times 3000\times 22\text{ nF}) = 2411\ \Omega$. With 2.4 kΩ: $f_{LPF} = 1/(2\pi\times 2400\times 22\text{ nF}) = 3014$ Hz. At 8 kHz, $f/f_{LPF} = 2.654$, so $|H| = 1/(1 + 7.044) = 0.1243$, which is $20\log_{10}0.1243 = -18.1$ dB, and the phase is $-2\arctan 2.654 = -138.7^\circ$.

> **Solution 12.14**
>
> $f_{AMP} = 1/(2\pi\times 4.7\text{ k}\Omega\times 0.47\ \mu\text{F}) = 72.05$ Hz. The high-frequency gain is $R_2/R_1 = 2$ (with phase $-180^\circ$, an inversion). At 50 Hz, $x = 50/72.05 = 0.694$, so $|H| = 2\times 0.694/\sqrt{1 + 0.694^2} = 2\times 0.5700 = 1.140$, and the phase is $-90^\circ - \arctan 0.694 = -124.8^\circ$.

> **Solution 12.15**
>
> Duration: $2^{20}/8000 = 131.07$ s at 8 kHz and $2^{20}/16\,000 = 65.54$ s at 16 kHz. The counter needs 20 address bits since $2^{20}$ addresses must be distinguished. With 6 bits there are $2^6 = 64$ levels and 63 intervals, so the step is $2.5/63 = 39.7$ mV, four times the 8-bit step of 9.80 mV (roughly: $255/63 = 4.05$).

> **Solution 12.16**
>
> Each block ends in an op-amp output, which for an ideal op-amp is an ideal voltage source, so the next block's input network changes only the current drawn and not the voltage delivered; every block's transfer function is therefore the one computed in isolation.
>
> If the source has 10 kΩ of its own resistance, the volume stage presents $R_1 = 4.7\ \text{k}\Omega$ at high frequency (the capacitor is a short), forming a divider with ratio $R_1/(R_1 + R_s)$. With $R_s = 10$ kΩ: $4.7/14.7 = 0.320$, which is $20\log_{10}0.320 = -9.9$ dB. (For the 10 kΩ input of Section 12.10 the factor would have been 1/2, $-6.02$ dB.)

> **Solution 12.17**
>
> In the oscillator the capacitor charges towards the rail $\pm V_S$, and it flips at $\pm\gamma V_S$. Both the target and the threshold are proportional to $V_S$; the time to reach a threshold depends only on the *ratio* of the remaining distance to the initial distance, $\ln\frac{V_0 - V_\infty}{V_1 - V_\infty}$, and every voltage in that ratio carries one factor $V_S$, which cancels. For $\gamma = 1/2$: $T = 2RC\ln\frac{V_S(1 + 1/2)}{V_S(1 - 1/2)} = 2\,(1\text{ ms})\ln 3 = 2.197$ ms for both $V_S = 5$ V and $V_S = 12$ V.

## 12.12 Summary

Positive feedback turns the op-amp's linear region into an unstable equilibrium. Modelling the op-amp with an RC delay gives $dv_O/dt + v_O/T = 0$ with $1/T = [1 + A(\gamma^- - \gamma^+)]/RC$: when more of the output returns to the inverting input than to the non-inverting input, disturbances die away; when the reverse holds, they grow until the output saturates. A static analysis cannot see this, because it asks only what the equilibrium would be and not whether it is stable.

What to remember:

- The comparator drives its output to $\pm V_S$ according to the sign of $v^+ - v^-$; with noise it chatters near the threshold.
- The Schmitt trigger adds positive feedback through a divider, giving thresholds $\pm\gamma V_S$ with $\gamma = R_1/(R_1+R_2)$ and a loop of width $2\gamma V_S$. The output depends on history (hysteresis), so a noise peak smaller than $\gamma V_S$ cannot cause chatter on a steadily changing signal.
- The relaxation oscillator feeds the output through $RC$ to the Schmitt input: $T = 2RC\ln\frac{1+\gamma}{1-\gamma}$, independent of $V_S$. With a hysteretic inverter and a unipolar supply the frequency is $1/\bigl(RC[\ln(V_H/V_L) + \ln((V_S-V_L)/(V_S-V_H))]\bigr)$. A clock gives a digital system a common time base.
- A mixed-signal system samples in time, quantizes in amplitude, stores numbers, then reconstructs: counter, memory, D/A converter (weights $2^i$, $v_{DAC} = (1+R_2/R_1)v_{OFF} - 5R_2N/(256R_1)$), low-pass filter (to remove the staircase), volume control (high-pass at its input to block DC).
- The blocks may be designed separately because each ends in an op-amp output; the limits are the real op-amp's output resistance and current.

Open edges: the stability analysis here treats $\gamma^\pm$ as constants and the op-amp as one RC delay. Real amplifiers have more delays, and the reconstruction filter's effect on the audio spectrum is a topic for 6.003.

## Sources

- MIT OpenCourseWare, 6.002 Circuits and Electronics, Spring 2007 (Anant Agarwal and Jeffrey Lang), https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/ — Lecture 21 (transcript and slides, "Op Amps Positive Feedback"), used for the static and dynamic analysis, the comparator, the Schmitt trigger and hysteresis, and the relaxation oscillator and clocks.
- 6.002, Demo 21 (Schmitt trigger) and Demo 21RP (relaxation oscillator): the hysteresis loop, noise clean-up and frequency control by a feedback potentiometer.
- 6.002, Homework 11 (audio playback system), Problems 1 to 5: the clock (adapted into Worked example 12.5 and Exercise 9), the converter (Section 12.7 and Exercises 10 and 11), the low-pass filter (Section 12.8 and Exercises 12 and 13), the volume control (Section 12.9 and Exercise 14) and connecting the blocks (Section 12.10 and Exercise 16).
- 6.002, Lab 4: Audio playback system, pre-lab and in-lab exercises, used for the build-and-test sequence of Section 12.10.
- 6.002 Spring 2007 and Fall 2000 final examinations: consulted for related op-amp problems; only the note on a resistor included for stability in an integrator problem is used. All worked numbers, designs and exercises not stated as adapted are the author's own.
- Author-created extensions are marked "Beyond the course" in the text. The reconstructions of the converter and filter figures (Sections 12.7 and 12.8) are the author's reading of figures that were not machine-readable.
