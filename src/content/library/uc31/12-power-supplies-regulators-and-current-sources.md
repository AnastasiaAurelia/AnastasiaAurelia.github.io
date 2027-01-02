## 12.1 The supply that sags and ripples

A transformer, four diodes and a capacitor give you direct current. They do not give you a *good* direct current. Plug a load into the bridge supply of Chapter 3 and three things happen at once. The voltage carries a sawtooth ripple at twice the mains frequency. The average voltage falls as you draw more current, because the transformer winding and the diodes have resistance. And the whole output moves up and down when the wall voltage moves, because nothing in the circuit knows what the output is supposed to be.

A **regulated supply** adds a circuit that holds the output at a chosen value whatever the load current, the ripple, or the input voltage do, within stated limits. The idea used throughout 6.101 is the **series-pass regulator**. Put a transistor in series between the unregulated voltage and the load, and let it absorb the difference between the two. The transistor is the valve; some other part of the circuit watches the output and opens or closes the valve. Laboratory No. 6 (Experiment 2) builds the simplest version, a Zener diode and a transistor connected as an emitter follower, and its optional Experiment 3 replaces the Zener-driven base by an op-amp so that the output voltage becomes adjustable. Laboratory No. 6's Experiment 4 is a small application of the same ingredients, a low-battery indicator, and the voltage-controlled current source of Laboratory No. 5 uses the same transistor-plus-op-amp combination, but arranged to control current instead of voltage.

This chapter follows that path:

- how big the filter capacitor must be, because the regulator can only clean up ripple that is already small (Section 12.2);
- the Zener reference and the price of its bias resistor (Section 12.3);
- the analysis of the emitter-follower regulator: output voltage, output resistance and the smallest load resistance it can serve (Sections 12.4 to 12.6);
- the op-amp version and what a pass transistor costs in heat (Section 12.7);
- current limiting (Section 12.8);
- the low-battery indicator (Section 12.9);
- the voltage-controlled current source and the other ways a transistor can be made to behave like a current source (Section 12.10).

Everything uses ideas from earlier chapters: rectifiers and Zener diodes (Chapter 3), the emitter follower and the bias point (Chapters 4 and 5), the non-inverting amplifier and the golden rules (Chapter 8), op-amp output limits (Chapter 10) and comparators (Chapter 11). Where a result needs a fact from there it is quoted with a pointer, not re-derived.

> **Key idea: series-pass regulation**
>
> Place a transistor between the unregulated supply and the load. Give its base a stable reference. The transistor then drops exactly the difference between the unregulated voltage and the regulated one, whatever that difference happens to be. Everything else in this chapter is about choosing the reference, driving the base, and not burning the transistor.

## 12.2 How big must the filter capacitor be?

### The real problem

Chapter 3 derived the ripple of a rectifier with a reservoir capacitor (Section 3.9). Laboratory No. 2, Experiment 3 has you measure it, and the lab handout asks you to weigh ripple against capacitor cost: in the handout's price list a 1000 μF electrolytic costs about two and a half times as much as a 470 μF one, whereas a 1N4001 diode costs a few cents. A second handout, "Power supply ripple voltage calculation", gives the quick method an engineer uses on the back of an envelope. We restate it here because the regulators of this chapter take the output of that capacitor as their input, and the size of the ripple at that input decides whether the regulator can meet its specification.

### Intuition and derivation

Between two charging peaks the rectifier diodes are off, and the capacitor alone feeds the load. If the load draws a roughly constant current $I_L$, the capacitor discharges at a roughly constant rate, and its voltage falls in a straight line, a ramp. The capacitor's defining relation is

$$
i_C = C\,\frac{dv}{dt} .
$$

Here $i_C$ is the current leaving the capacitor, $C$ its capacitance and $v$ the voltage across it. For the whole discharge interval of length $\Delta t$, with the current constant and equal to the load current, the derivative becomes a ratio of changes, $i_C = I_L = C\,\Delta V/\Delta t$. Solve for the voltage change, which is the **ripple** $v_r$:

$$
v_r = \Delta V = \frac{I_L\,\Delta t}{C} .
$$

The interval $\Delta t$ is, to a good approximation, the time between two charging peaks. A half-wave rectifier charges once per mains cycle, so $\Delta t = 1/f$; a full-wave or bridge rectifier charges twice per cycle, so $\Delta t = 1/(2f)$. Write $f_r$ for the **ripple frequency** (60 Hz for half-wave, 120 Hz for full-wave or bridge, on a 60 Hz supply). Then

$$
v_r \approx \frac{I_L}{f_r\,C} .
$$

Two conditions make this legal. First, the load time constant $\tau = R_L C$ must be much larger than the interval $\Delta t$; otherwise the discharge is visibly an exponential curve, not a ramp. The handout checks exactly this: with $R_L \approx 160\ \Omega$ and $C = 1000\ \mu$F, $\tau = 160$ ms, far more than 8.3 ms. Second, the discharge interval is really slightly shorter than $\Delta t$, because the diodes start to conduct again a little before the next peak; so the formula slightly *overestimates* the ripple, which is the safe direction for a design.

The peak value is the peak of the transformer secondary minus the diode drops. For a sine wave of RMS value $V_{rms}$ the peak is $\sqrt{2}\,V_{rms} \approx 1.41\,V_{rms}$, and a bridge has two diodes in the conducting path, so

$$
V_{max} = \sqrt{2}\,V_{rms} - 2V_D, \qquad V_{min} = V_{max} - v_r, \qquad V_{avg} \approx V_{max} - \tfrac12 v_r .
$$

(The handout uses 1.4 as the factor and carries the 16.8 V peak through to 16.0 V minimum and a mean of 16.4 V. The printed average formula there shows a difference in brackets, but the number 16.4 V it gives is the mean of the maximum and minimum, which is what the last formula says.)

> **Worked example 12.1: sizing the reservoir capacitor**
>
> A bridge supply uses a transformer whose secondary is 9.0 V RMS at 60 Hz. The load takes $I_L = 200$ mA. The reservoir capacitor is 2200 μF. Find the ripple and the extremes of the output, and check the approximation.
>
> Peak of the secondary: $\sqrt{2}\times 9.0 = 12.73$ V. Two diode drops of 0.7 V each: $V_{max} = 12.73 - 1.4 = 11.33$ V.
>
> Ripple frequency 120 Hz, so $\Delta t = 1/120 = 8.33$ ms. Then $v_r = (0.200 \times 8.33\times 10^{-3})/(2200\times 10^{-6}) = 0.758$ V.
>
> So $V_{min} = 11.33 - 0.758 = 10.57$ V, and the mean is about $11.33 - 0.379 = 10.95$ V.
>
> Check of the ramp assumption: the equivalent load is $R_L = 11.33/0.200 = 56.6\ \Omega$, so $\tau = R_L C = 56.6\times 2200\times 10^{-6} = 125$ ms, about fifteen times $\Delta t$. The ramp is a fair approximation. If you instead let the capacitor decay exponentially for the full 8.33 ms, the drop is $V_{max}(1 - e^{-\Delta t/\tau}) = 0.734$ V, within 4 % of the ramp estimate and slightly smaller. That is a second reason, besides the early recharge, why the ramp errs on the safe side: with a resistive load the current falls a little as the voltage falls.

### What the formula says

The ripple is proportional to the load current and inversely proportional to both the capacitor and the ripple frequency. Doubling $C$ halves the ripple. A bridge or full-wave circuit has half the ripple of a half-wave circuit for the same capacitor, because the capacitor is topped up twice as often. This is the quantitative content of the handout's instruction to compare ripple against capacitor size and against the number of diodes. A centre-tapped full-wave circuit uses two diodes instead of four, but each diode sees only half of the secondary winding. That is the point of Question 3.2 in the lab handout: to give the same output as the half-wave or bridge circuit, the centre-tapped secondary must have twice the total voltage, so that each half matches the winding the other circuits use (less the small difference of one diode drop, since the bridge has two diodes in the path and the centre-tapped circuit one).

The figure below draws the result: the rectified waveform, the capacitor voltage as a ramp between $V_{max}$ and $V_{min}$, and the gap that is the ripple.

<!-- visual:f12-2 -->

Notice in the figure how the ramp is nearly straight and how the diodes conduct only in short pulses near the peaks. Those pulses are tall: the diodes must resupply the charge drawn over the whole period in a fraction of it, which is why rectifier diodes are rated for a peak current far above the load current.

## 12.3 A Zener reference, and the price of its bias resistor

### The real problem

A series-pass regulator needs a voltage that does not move. The most economical source of one is a Zener diode operated in reverse breakdown (Chapter 3, Section 3.10). The handout on simple power supplies notes that the Zener's nearly constant reverse voltage makes it useful both as a voltage regulator in simple supplies and as a voltage reference in more complex ones. The word *nearly* hides the details, and the details decide the design.

### The Zener as a source with a small resistance

In breakdown, the diode's voltage is well modelled by a constant voltage $V_Z$ in series with a small **dynamic resistance** $r_Z$ (the course writes $R_Z$), the slope $\Delta V/\Delta I$ of the reverse characteristic. The handout's numerical example uses $V_Z = 6.2$ V and $r_Z = 10\ \Omega$, and the lab diode is the 6.8 V 1N754A. A resistor $R_1$ from the unregulated supply $V_{CC}$ feeds the diode. Replace the Zener by its model and look at the node where the resistor meets the diode. There are two branches: $R_1$ to $V_{CC}$, and $r_Z$ in series with $V_Z$ to ground. Their **Thevenin equivalent**, the single source and resistor that would behave identically, is found by weighting each source by the conductance of its branch:

$$
V_{th} = \frac{V_{CC}/R_1 + V_Z/r_Z}{1/R_1 + 1/r_Z} = V_Z + (V_{CC} - V_Z)\,\frac{r_Z}{R_1 + r_Z}, \qquad R_{th} = R_1\,\|\,r_Z .
$$

Check with numbers: $V_{CC} = 12$ V, $V_Z = 6.2$ V, $R_1 = 1\ \text{k}\Omega$, $r_Z = 10\ \Omega$. Then $V_{th} = 6.2 + 5.8\times 10/1010 = 6.257$ V and $R_{th} = 9.90\ \Omega$.

The second term is the whole story of ripple and line sensitivity. A change $\Delta V_{CC}$ of the unregulated supply, including its ripple, appears at the reference scaled by

$$
k = \frac{r_Z}{R_1 + r_Z} .
$$

This is the **voltage-divider effect** that the lab handout refers to: the ripple source $\Delta V_{CC}$ drives $R_1$ and $r_Z$ as a divider, and only the part across $r_Z$ reaches the reference. With the numbers above $k = 10/1010 = 0.0099$, so one volt of ripple or line change becomes about 9.9 mV at the reference. A bigger $R_1$ makes $k$ smaller.

### The Zener's knee sets a limit on $R_1$

Why not make $R_1$ enormous? Because the Zener current is the only thing that keeps the diode in breakdown, and $r_Z$ is small only while the current is well above the knee of the characteristic. The handout warns in so many words that increasing $R_1$ beyond a certain value lets the Zener current fall until the operating point moves around the knee, and then the ac impedance rises dramatically. The ripple divider then stops working in your favour. In the other direction, $R_1$ cannot be too small, because the lab handout limits the Zener current to 55 mA. With the no-load input of about 16 V and $V_Z = 6.8$ V, the smallest resistor is

$$
R_{1,min} = \frac{16 - 6.8}{0.055} = 167\ \Omega .
$$

There is a second job for $R_1$ that the first-time designer forgets: in the regulator of the next section it also supplies the base current of the pass transistor. Section 12.5 turns that into a second, stricter limit.

> **Warning: the constant-voltage model of the Zener breaks at low current**
>
> The model "$V_Z$ in series with $r_Z$" is valid only while the diode is in breakdown, with a current of at least a few milliamperes. Below the knee, the voltage falls and $r_Z$ grows. Every formula in this chapter that contains $V_Z$ and $r_Z$ assumes that the Zener current stays positive and well above the knee. The lab also suggests bypassing the Zener with a small 10 nF or 100 nF capacitor: not to reduce ripple, but to reduce the broadband noise that a Zener generates (the handout's phrase is that Zeners make great noise generators).

## 12.4 The emitter-follower regulator

### Setting up the circuit

Figure f12-1 shows the circuit the lecture calls a variation of the emitter-follower theme. The unregulated supply $V_{CC}$ plays two roles: it is the collector supply of the transistor, and through $R_1$ it is the bias supply for the Zener and for the base. The load $R_L$ sits between the emitter and ground. The transistor is an NPN device connected as an emitter follower (Chapter 5, Section 5.6): its emitter voltage follows its base voltage, less the base-emitter drop $V_{BE} \approx 0.6$ V.

<!-- visual:f12-1 -->

The figure has three panels, like the lecture's Figure 10.11. The left panel is the circuit. The middle panel replaces the Zener by its model. The right panel replaces everything to the left of the load by a single source and resistor, the form in which the result is used. Read the three in order; each panel is the previous one after one simplification, and the text below justifies each.

### Step 1: the base-side source

From the Thevenin result of Section 12.3, the base is driven by a source $V_{th}$ with resistance $R_{th}$. When $R_1 \gg r_Z$, which is the normal design, $V_{th} \approx V_Z$ and $R_{th} \approx r_Z$. The middle panel of the figure shows precisely this approximation: the course's redrawn circuit ignores $R_1$ as a source of voltage and keeps $V_Z$ and $r_Z$.

### Step 2: the emitter follower

An emitter follower with base source $(V_B, R_B)$, forward-active and with a constant $V_{BE}$, drives a load $R_L$. Let $\beta_F$ be the transistor's current gain. The base current is $I_B$ and the emitter current is $(\beta_F + 1) I_B$. Write Kirchhoff's voltage law around the loop from the base source through the base-emitter junction to the load:

$$
V_B - I_B R_B - V_{BE} = (\beta_F + 1) I_B R_L .
$$

Collect the terms in $I_B$:

$$
I_B = \frac{V_B - V_{BE}}{R_B + (\beta_F + 1) R_L} .
$$

The load voltage is the emitter current times the load resistance:

$$
v_L = (\beta_F + 1) I_B R_L = \frac{(\beta_F + 1) R_L}{R_B + (\beta_F + 1) R_L}\,(V_B - V_{BE}) .
$$

Setting $V_B = V_Z$, $R_B = r_Z$ and $V_{BE} = 0.6$ V gives the lecture's equation for this regulator:

$$
v_L = \frac{(\beta_F + 1) R_L}{r_Z + (\beta_F + 1) R_L}\,(V_Z - 0.6) .
$$

The product $(\beta_F + 1) R_L$ is the resistance the base sees looking into the emitter circuit: the load, multiplied by $\beta_F + 1$. When it is much larger than $r_Z$, the fraction in front is very nearly 1, so $v_L \approx V_Z - 0.6$ V, independent of the load and, in this approximation, of $V_{CC}$. The emitter follower behaves as a dc voltage source of value $V_Z - 0.6$ V, and ripple on $V_{CC}$ is strongly attenuated (by the factor $k$ above). That is the lecture's conclusion: emitter followers used this way give well-filtered dc at modest cost.

### Step 3: the output resistance

The right panel of the figure says the regulator is equivalent to a source $V_Z - 0.6$ V in series with $r_Z/(\beta_F + 1)$. The derivation is left as an exercise in the lecture; here it is. Let $E = V_Z - 0.6$ and write the load current as $i_L = v_L/R_L$. Clear the denominator in the equation for $v_L$:

$$
v_L\,\bigl[r_Z + (\beta_F + 1) R_L\bigr] = (\beta_F + 1) R_L\,E .
$$

Divide both sides by $\beta_F + 1$:

$$
v_L\,\frac{r_Z}{\beta_F + 1} + v_L R_L = R_L E .
$$

Divide by $R_L$ and use $v_L/R_L = i_L$:

$$
i_L\,\frac{r_Z}{\beta_F + 1} + v_L = E \quad\Longrightarrow\quad v_L = E - i_L\,\frac{r_Z}{\beta_F + 1} .
$$

This is the terminal equation of a source $E$ with series resistance $R_{out} = r_Z/(\beta_F + 1)$, which is what the right panel shows. The transistor has divided the Zener's resistance by $\beta_F + 1$. A 10 Ω Zener impedance behaves, as seen from the load, like only 0.196 Ω with $\beta_F = 50$.

### Step 4: the smallest load resistance

As the load current rises the transistor must be fed more base current, and that current comes through $R_1$ from $V_{CC}$, *past* the Zener. The current in $R_1$ is $(V_{CC} - V_Z)/R_1$ (taking the base node at $V_Z$). The base current takes $I_B = i_L/(\beta_F + 1)$ of it and the Zener gets the rest:

$$
I_Z = \frac{V_{CC} - V_Z}{R_1} - \frac{i_L}{\beta_F + 1} .
$$

The Zener stays in breakdown as long as $I_Z \ge 0$. With $i_L = (V_Z - 0.6)/R_L$,

$$
\frac{V_{CC} - V_Z}{R_1} \ge \frac{V_Z - 0.6}{(\beta_F + 1) R_L} \quad\Longleftrightarrow\quad R_L \ge R_{L,min} = \frac{R_1 (V_Z - 0.6)}{(\beta_F + 1)(V_{CC} - V_Z)} .
$$

That is the lecture's condition for the regulator to work. Below $R_{L,min}$ the Zener has run out of current; the base node can no longer be held at $V_Z$ and the output drops.

Two cautions. First, this bound is where the Zener current reaches zero, and zero is not a usable operating point; a real design demands a few milliamperes of Zener current at the heaviest load (Exercise 17). Second, the $V_{CC}$ to put into the bound is the *minimum* unregulated voltage (the valley of the ripple at the bottom of the mains tolerance), not the nominal or the peak, because the Zener must stay in breakdown at every instant.

> **Worked example 12.2: the course's numerical case**
>
> Take $V_{CC} = 12$ V, $V_Z = 6.2$ V, $r_Z = 10\ \Omega$, $R_1 = 1\ \text{k}\Omega$ and $\beta_F = 50$.
>
> Approximate output voltage: $V_Z - 0.6 = 5.6$ V. With the load equation, at $R_L = 100\ \Omega$: $(51\times 100)/(10 + 5100) = 0.99804$, so $v_L = 0.99804\times 5.6 = 5.589$ V, which is 0.2 % below 5.6 V.
>
> Smallest load: $R_{L,min} = \dfrac{1000\times 5.6}{51\times 5.8} = 18.9\ \Omega$. The lecture quotes 20 Ω, rounded, and the maximum regulated load current as $5.6/20 = 280$ mA. Without rounding the limit is $5.6/18.93 = 296$ mA. Either figure says the same thing: this circuit regulates from no load up to roughly 0.3 A.
>
> At the lecture's rounded limit, $R_L = 20\ \Omega$: $v_L = (51\times 20/(10 + 1020))\times 5.6 = 5.546$ V, which shows how little the output has moved even at the edge of regulation.
>
> Check of the current split at $R_L = 100\ \Omega$: the load current is $5.589/100 = 55.9$ mA, the base current is $55.9/51 = 1.10$ mA, and the current in $R_1$ is $5.8/1000 = 5.8$ mA, leaving 4.7 mA for the Zener: comfortably in breakdown.

### Try it

The interactive below solves the model of this section for any combination of component values. Move the load resistance down toward $R_{L,min}$ and watch the Zener current in the readouts fall to zero; then watch what the output does when it does. Increase $R_1$ and watch $R_{L,min}$ grow and the ripple attenuation improve, the two sides of the trade-off that the laboratory table explores. The interactive uses the exact Thevenin source of Section 12.3 ($V_{th} = 6.257$ V, $R_{th} = 9.90\ \Omega$) rather than $V_Z$ and $r_Z$, so at the default settings it reads $v_L = 5.646$ V, not the 5.589 V of Worked example 12.2; the 57 mV difference is, to within a millivolt, the term $(V_{CC} - V_Z)\,r_Z/(R_1 + r_Z) = 57$ mV that the approximation $V_{th} \approx V_Z$ drops.

<!-- visual:i12-1 -->

## 12.5 Designing the laboratory regulator

Laboratory No. 6, Experiment 2 asks for a regulator of this type built around the 1N754A Zener, a 2N2219 pass transistor, the 12.6 V centre-tapped transformer (centre tap unconnected, so the bridge sees the whole 12.6 V winding), a bridge rectifier and a reservoir capacitor $C_1$. The specification: regulated output for loads of 100 Ω and greater, at most 5 mV peak-to-peak of load ripple at 100 Ω, the smallest possible $C_1$, and Zener current limited to 55 mA. The handout's own questions guide the design; we answer them in turn, with numbers of our own where the handout asks you to measure.

**Why is the output about 6 V?** The output is $V_Z - V_{BE} = 6.8 - 0.6 = 6.2$ V (Question 2.1). It is *less* than the Zener voltage by one base-emitter drop, because the emitter follower loses that drop.

**How much Zener current?** Question 2.2 asks whether you need to run the full 55 mA. You do not; 55 mA is a ceiling, not a target. The Zener needs enough current to stay above its knee, with margin for the base current. A lower current also wastes less power in $R_1$ and in the diode. The window is therefore $R_{1,min}$ (167 Ω, from the 55 mA ceiling) to a maximum set by base-current supply, found next.

**What limits $R_1$ from above?** Questions 2.3 and 2.4: $R_1$ supplies the base current. Rearranging the condition $R_L \ge R_{L,min}$ for $R_1$ gives

$$
R_1 \le \frac{(\beta_F + 1)\,R_L\,(V_{CC} - V_Z)}{V_Z - 0.6} .
$$

A larger $R_1$ starves the base; and the limit grows in proportion to $\beta_F + 1$, so a higher-gain pass transistor tolerates a larger $R_1$. As in Section 12.4, $V_{CC}$ here must be the valley of the unregulated voltage. For the final design of Worked example 12.3 the valley is about 16.1 V, so 16 V is a fair, slightly conservative value. With $\beta_F = 50$, $R_L = 100\ \Omega$, $V_{CC} = 16$ V and $V_Z = 6.8$ V:

$$
R_{1,max} = \frac{51\times 100\times 9.2}{6.2} = 7.57\ \text{k}\Omega .
$$

### What the laboratory table will show

The handout's table sweeps $R_1$ through 510 Ω, 1.0 kΩ, 3.0 kΩ, 5.1 kΩ, 7.5 kΩ and 10.0 kΩ with a 100 Ω load. The load current is $6.2/100 = 62$ mA and the base current is $62/51 = 1.2$ mA. The Zener current is $(16 - 6.8)/R_1 - 1.2$ mA:

| $R_1$ | Current in $R_1$ | Zener current | Ripple factor $k$ (with $r_Z = 10\ \Omega$) |
|---|---|---|---|
| 510 Ω | 18.0 mA | 16.8 mA | 0.0192 |
| 1.0 kΩ | 9.2 mA | 8.0 mA | 0.0099 |
| 3.0 kΩ | 3.07 mA | 1.85 mA | 0.0033 (too optimistic) |
| 5.1 kΩ | 1.80 mA | 0.59 mA | $r_Z$ is no longer 10 Ω |
| 7.5 kΩ | 1.23 mA | about 0.01 mA | far below the knee: effectively off |
| 10.0 kΩ | 0.92 mA | negative: impossible | out of regulation |

The first three rows follow the divider rule: bigger $R_1$, smaller ripple. The fourth row sits at the knee, where the handout says the impedance rises sharply. The 7.5 kΩ row lies just inside $R_{1,max} = 7.57$ kΩ, but its 0.01 mA is a hundred times too small to hold the diode in breakdown, so the Zener is off in practice. The 10 kΩ row is past $R_{1,max}$: the model would need a negative Zener current. For these two rows the table entries are limits of the model, not predictions.

The table is evaluated at 16 V, close to the peak of the unregulated supply. But the handout fills it in with $C_1 = 100\ \mu$F, and Section 12.2 then predicts an input ripple of about $0.062/(120\times 100\times 10^{-6}) = 5.2$ V from the load current alone. The formula overestimates a ripple this large, but the size is right: the valley of the unregulated voltage is near $16.4 - 5.2 \approx 11.2$ V, not 16 V. At the valley the current in $R_1$ is only $(11.2 - 6.8)/R_1$, and the cut-off falls to $R_{1,max} = 51\times 100\times 4.4/6.2 \approx 3.6$ kΩ. So with the handout's small $C_1$ the 3.0 kΩ row keeps only about 0.25 mA of Zener current at each valley, and from 5.1 kΩ upward the regulator drops out of regulation once per ripple cycle. Question 2.5 asks whether your data support the divider analysis. Expect the measured ripple to fall with $R_1$ up to a few kilohms and then rise again, the signature of the knee and of these valley dropouts.

<!-- visual:f12-3 -->

The figure plots the Zener current and the ripple factor against $R_1$ on the same axes, with the 55 mA ceiling and the base-current cut-off marked. The region in the middle, from about 0.17 kΩ to 3 kΩ for these values, is the useful window, and the 1 kΩ used in Worked example 12.3 sits comfortably inside it.

### Choosing $C_1$

The handout's design goal is the smallest $C_1$ that meets the ripple spec. Trace the ripple through the circuit. At the unregulated input the ripple is $v_r = I_L/(f_r C_1)$ (Section 12.2). It reaches the output scaled by two factors: the divider $k = r_Z/(R_1 + r_Z)$ at the base, and the follower factor $F = (\beta_F + 1)R_L/(R_{th} + (\beta_F + 1)R_L)$, which is nearly 1.

> **Worked example 12.3: the laboratory design**
>
> Use $R_1 = 1\ \text{k}\Omega$, $r_Z = 10\ \Omega$, $\beta_F = 50$, $R_L = 100\ \Omega$, full-wave ripple at 120 Hz. The load current is $I_L = 6.2/100 = 62$ mA.
>
> The divider factor is $k = 10/1010 = 0.00990$. The source resistance at the base is $R_{th} = 1000\,\|\,10 = 9.90\ \Omega$, so $F = 5100/(9.90 + 5100) = 0.9981$. Total ripple transfer $t = kF = 0.00988$.
>
> For 5 mV at the output, the input ripple may be $5\ \text{mV}/0.00988 = 0.506$ V. Then $C_1 \ge I_L/(f_r v_r) = 0.062/(120\times 0.506) = 1021\ \mu\text{F}$.
>
> The nearest standard value of 1000 μF falls just short: its input ripple is $0.062/(120\times 0.001) = 0.517$ V and the output ripple 5.1 mV. A 1500 μF capacitor gives $0.344$ V at the input and $0.344\times 0.00988 = 3.4$ mV at the output, within the specification.
>
> Check of the supply level: the bridge delivers $1.414\times 12.6 - 1.4 = 16.4$ V at its peak and $16.4 - 0.34 = 16.1$ V at the valley, both well above the 7 V or so the regulator needs at its base, so the pass transistor never runs out of headroom. Its dissipation at the valley is $(16.1 - 6.2)\times 0.062 = 0.61$ W, enough to make a TO-5 case warm, which is why the handout warns that the device may get hot and offers a clip-on heat sink.

### Two more practical points

**The output capacitor $C_2$.** The handout says a small output capacitor may be needed to stop high-frequency oscillation, and that you find its value empirically. An emitter follower driving a capacitive load, fed from a high-impedance base, can oscillate; a small capacitor from the output to ground, and the noise bypass across the Zener, are the usual cures.

**Where to put the extra capacitance.** The handout warns against bypassing the Zener with a large electrolytic to kill ripple, saying the money is better spent on $C_1$. Whether that is true depends on the numbers (Exercise 7 works them out): a capacitor $C_b$ across the Zener reduces the ripple by the factor $1/|1 + j\omega r_Z C_b|$ (strictly the resistance in this factor is $R_1\,\|\,r_Z$, which is practically $r_Z$ when $R_1 \gg r_Z$), while the same capacitance added to $C_1$ reduces it by the ratio $C_1/(C_1 + C_b)$. With $C_1 = 100\ \mu$F, as in the lab table, adding to $C_1$ can win; with $C_1 = 1000\ \mu$F the bypass can actually be the better investment, provided the electrolytic's own series resistance is small. The handout's advice should be read as a statement about its own starting point of a small $C_1$.

## 12.6 Line regulation, load regulation and output resistance

Two numbers describe how good a regulator is. **Line regulation** is how much the output changes when the unregulated input changes: $\Delta v_L/\Delta V_{CC}$. **Load regulation** is how much it changes when the load current changes, which is the output resistance $R_{out} = -\Delta v_L/\Delta i_L$. Ripple rejection is line regulation at the ripple frequency.

From the results above, with no approximation beyond $V_{BE}$ constant:

$$
\frac{\Delta v_L}{\Delta V_{CC}} = \frac{r_Z}{R_1 + r_Z}\cdot F \approx k, \qquad R_{out} = \frac{R_{th}}{\beta_F + 1} = \frac{R_1\,\|\,r_Z}{\beta_F + 1} .
$$

The first is the divider factor again: for the laboratory design 0.0099, so a 1 V change in the unregulated supply moves the output by 9.9 mV. For a load of 100 Ω the follower factor makes the figure 9.88 mV. The second is the Thevenin resistance of the right panel of Figure f12-1: 9.90/51 = 0.194 Ω.

### Beyond the course: the emitter resistance matters

The course's equations hold $V_{BE}$ constant at 0.6 V. In reality $V_{BE}$ depends on the emitter current (Chapter 3, the diode equation): the small-signal emitter resistance is $r_e = V_T/I_E$ with $V_T \approx 26$ mV. At the design current of 62 mA, $r_e = 26/62 = 0.42\ \Omega$, larger than the Zener's contribution. The honest output resistance of the laboratory regulator is therefore roughly

$$
R_{out} \approx \frac{R_{th}}{\beta_F + 1} + r_e = 0.194 + 0.419 = 0.61\ \Omega ,
$$

three times the 0.194 Ω of the constant-$V_{BE}$ model. This is a small-signal figure: it describes small changes of load current around 62 mA. For a large load step $r_e$ is not constant (it is 2.6 Ω at 10 mA), and the right tool is the diode equation itself, $\Delta V_{BE} = V_T \ln(I_2/I_1)$. A step from 10 mA to 62 mA raises $V_{BE}$ by $26\ \text{mV}\times\ln 6.2 = 47$ mV, so the output falls by $47 + 52\ \text{mA}\times 0.194\ \Omega = 57$ mV (0.9 %), nearly six times the 10 mV the constant-$V_{BE}$ model predicts. Both numbers are small beside the 6.2 V output, but if you measure load regulation on the bench expect to see the larger figure. The temperature drift of $V_{BE}$ and of the Zener voltage, about $-2$ mV per degree for $V_{BE}$, also moves the output slowly; a reference that is independent of the output transistor, as in the op-amp regulator below, removes the $V_{BE}$ terms.

## 12.7 The adjustable regulator with an op-amp error amplifier

### The real problem

The emitter-follower regulator has two defects that no choice of $R_1$ can cure. Its output is locked to $V_Z - 0.6$ V, so every different voltage needs a different Zener. And its output moves with $V_{BE}$, which depends on current and temperature. Both defects are defects of *open-loop* operation: the transistor is asked to copy the reference, and nobody checks the copy. Chapter 8's remedy is negative feedback.

### The circuit

Laboratory No. 6, Experiment 3 (optional, extra credit) describes it. Keep the transformer, the bridge, the reservoir capacitor and the resistor-and-Zener reference from Experiment 2. But do not connect the Zener node to the base. Instead connect it to the non-inverting input of an op-amp (the handout suggests a 741), let the op-amp's output drive the base of the pass transistor, and connect the inverting input to the transistor's emitter, the regulated output. The op-amp takes its positive supply from the collector side of the pass transistor, the unregulated supply, and its negative supply from ground.

<!-- visual:f12-4 -->

Apply the golden rules of Chapter 8 (the output does whatever is needed to make the inputs equal; the inputs draw no current). With the inverting input tied straight to the emitter, the rules give $V_{out} = V_{ref}$: the output equals the Zener voltage, 6.8 V, with no $V_{BE}$ subtracted, because the op-amp raises its own output by just the base-emitter drop needed. This is exactly the handout's remark that the feedback corrects for the base-emitter drop the way it does for the diode drop in the precision rectifier (Chapter 11).

To make the output adjustable, put a divider in the feedback path as in the non-inverting amplifier of Chapter 8: a resistor $R_g$ from the inverting input to ground and a variable resistor $R_f$ from the output to the inverting input. The golden rules give

$$
V_{out} = V_{ref}\left(1 + \frac{R_f}{R_g}\right) .
$$

The handout's design hint is to pick one resistor and one potentiometer for this gain and limit the maximum gain to a realistic value. With 6.8 V at the input and about 16 V unregulated at no load, the output under full load can reach about 14 V, so the largest gain needed is $14/6.8 \approx 2.1$.

> **Worked example 12.4: range and dissipation of the adjustable regulator**
>
> Choose $R_g = 10\ \text{k}\Omega$ and a 10 kΩ potentiometer as $R_f$. The gain runs from $1 + 0 = 1$ to $1 + 10/10 = 2$, so $V_{out}$ runs from 6.8 V to $2\times 6.8 = 13.6$ V, just under the 14 V limit. With the wiper at the middle, $R_f = 5\ \text{k}\Omega$ and $V_{out} = 6.8\times 1.5 = 10.2$ V.
>
> Heat. The pass transistor (the D44H8 or D44H11 of the handout) can pass about 8 A, but it is rated at 20 W only with its case held at 25 °C. It dissipates $P = (V_{in} - V_{out})\,I_L$. The worst case is the *lowest* output, where the drop is largest. With $V_{in} = 16$ V and $V_{out} = 6.8$ V the drop is 9.2 V, so a load current of 1.5 A dissipates $9.2\times 1.5 = 13.8$ W; the 20 W rating is reached at $20/9.2 = 2.17$ A, and in practice you must derate it long before that, because a real case is not at 25 °C.
>
> Drive current. The base current is $I_L/(\beta_F + 1)$. An op-amp able to supply about 25 mA (the output limit the course quotes for the LF356) can therefore drive an emitter current of up to $51\times 25 = 1.28$ A from a transistor with $\beta_F = 50$. Beyond that a Darlington pair is needed (Exercise 9). The value $\beta_F = 50$ is assumed here; the handout gives no gain for the D44H devices.

### What the feedback buys

Without feedback the output resistance was $R_{th}/(\beta_F + 1) + r_e$. With the loop closed, Chapter 8's result for a non-inverting stage applies: the output resistance is divided by the feedback factor $1 + A\beta_{fb}$, one plus the loop gain $A\beta_{fb}$, where $A$ is the op-amp's open-loop gain and $\beta_{fb} = R_g/(R_g + R_f)$ is the feedback fraction. At $R_f = 10\ \text{k}\Omega$, $\beta_{fb} = 1/2$ and $A = 10^5$ at dc the reduction is about 50 000 times; at 10 kHz, where a 1 MHz gain-bandwidth op-amp has $|A| \approx 100$ (Chapter 10), it is about 50 times. Exercise 10 computes the numbers for the open-loop resistance that the op-amp's own output adds. The ripple on the reference, Question 3.1 of the handout, is attenuated by the same divider factor $k = r_Z/(R_1 + r_Z)$ as before, and beyond that by the op-amp's power-supply rejection, a figure from the data sheet. Question 3.2, the Zener's internal impedance, you measure: change the Zener current by $\Delta I$ and divide the change in voltage by it, $r_Z = \Delta V/\Delta I$ (Exercise 11).

### Limits

Three things stop the loop being as good as the algebra suggests. First, the op-amp's output must reach $V_{out} + 0.6$ V, and a 741 cannot swing to within a volt or two of its positive supply, so the regulator's maximum output is a couple of volts below the valley of the unregulated voltage. The handout's estimate of about 14 V at full load, from a supply of about 16 V at no load, is a rough allowance for the sag of the unregulated supply under load; the op-amp's swing limit eats into the same margin. Second, the op-amp's inputs must sit within its common-mode range; with the reference at 6.8 V on a supply of 16 V this is satisfied. Third, a feedback loop with a transistor and possibly a capacitive load inside it can oscillate; a small output capacitor, the empirical $C_2$ of the last section, is again needed (Chapter 10 discusses frequency compensation).

## 12.8 Current limiting and protection

### The real problem

A series-pass regulator is a voltage source with nearly zero output resistance. That is a virtue until someone short-circuits it. With the output at ground the pass transistor must drop the whole unregulated voltage, and the current is limited only by whatever the op-amp can feed the base and the transformer can supply. In the laboratory design of Section 12.5 the only protection is the 55 mA limit the handout puts on the Zener, which is not a limit on the load at all.

What the course says about limiting is confined to the equipment around you. The op-amp you use is itself protected: the handout says the LF356 is short-circuit protected, limiting its output to about 25 mA. The lab's own supplies are protected: the handout on the output-stage upgrade describes a 1 A current limit in the ±12 V supplies of the kit and 500 mA in the adjustable ones, and it says that the power of the upgraded amplifier will mostly be limited by it. What the course materials do not show is how to build the limit into a regulator. The circuit below is the standard one, and it is the author's supplement to the course, not part of it.

### Beyond the course: the two-transistor limiter

Put a small sense resistor $R_S$ in series between the pass transistor's emitter and the load. Connect a second small NPN transistor $Q_2$ with its base to the emitter side of $R_S$ and its emitter to the load side, so that its base-emitter voltage equals the voltage across $R_S$. Connect its collector to the base of the pass transistor $Q_1$. Figure f12-4 includes this addition.

While the load current is small, $Q_2$ sees well under 0.6 V and carries nothing, so the regulator works as before. As the load current rises, the voltage across $R_S$ rises. At about $V_{BE} \approx 0.6$ V, $Q_2$ starts to conduct, and its collector current steals drive from the base of $Q_1$. Any further rise of the load current raises the voltage across $R_S$ a little, which makes $Q_2$ divert much more of the drive (its collector current grows exponentially with its $V_{BE}$), so the load current settles at about

$$
I_{lim} \approx \frac{V_{BE}}{R_S} .
$$

The feedback connection of the op-amp should be taken from the load side of $R_S$ so that the regulation includes the drop across it.

> **Worked example 12.5: a one-ampere limit**
>
> For a limit of 1 A, $R_S = 0.6/1 = 0.6\ \Omega$; use the standard value 0.62 Ω, for which $I_{lim} = 0.6/0.62 = 0.968$ A. At the limit the resistor dissipates $I^2 R_S = 0.968^2\times 0.62 = 0.58$ W, so it needs a 1 W part.
>
> Why the limit matters for the pass transistor: in a short circuit with $V_{in} = 16$ V it dissipates at most $16\times 0.968 = 15.5$ W (strictly $(16 - 0.6)\times 0.968 = 14.9$ W, since $R_S$ takes 0.6 V; the round figure is the safe one). That is within the 20 W rating at a 25 °C case, but not with a hot one; limiting protects the transistor only if its heat sink can take that power *continuously*. A true fold-back limiter reduces the current when the output voltage falls; the simple version here does not.
>
> Temperature. $V_{BE}$ of $Q_2$ falls about 2 mV per degree. If $Q_2$ is 50 °C hotter than when calibrated, $V_{BE}$ is about 0.5 V and the limit falls to $0.5/0.62 = 0.81$ A, a 17 % shift. Thermal drift is the price of using $V_{BE}$ as the threshold.

## 12.9 A low-battery indicator

### The specification

Laboratory No. 6, Experiment 4 (optional) asks for a voltage readout for the batteries of a portable spotlight, using only parts from the lab kit plus green, amber and red LEDs. It specifies: the circuit is powered only from the battery under test, which is 12 V when fully charged; all three LEDs light at 11 V or higher; below 11 V the green LED goes out; below 10 V the amber goes out too; the red stays on. A momentary push-button switch is enough to limit the drain. The handout gives no schematic, so what follows is the author's design, built from the ingredients of earlier chapters.

### The design

Each threshold is a comparator (Chapter 11) that compares a fraction of the battery voltage with a fixed reference. The battery itself cannot be the reference because it is the thing that varies, so the reference is a Zener fed through a resistor from the battery, exactly the $R_1$ and $V_Z$ pair of Section 12.3. The 6.8 V Zener in the kit will do: at 10 V the battery gives the reference a margin of 3.2 V.

A resistor string $R_a$, $R_b$, $R_c$ from the battery to ground has two taps. The upper tap (between $R_a$ and $R_b$) is at the fraction $(R_b + R_c)/R_t$ of the battery voltage and the lower tap (between $R_b$ and $R_c$) at $R_c/R_t$, where $R_t = R_a + R_b + R_c$. A comparator trips when its tap equals $V_{ref}$. The threshold battery voltage for a tap is therefore $V_{ref}$ divided by that tap's fraction. The lower tap has the smaller fraction and so the higher threshold: it serves the 11 V green LED, and the upper tap the 10 V amber LED. The fractions needed are

$$
\frac{R_c}{R_t} = \frac{6.8}{11} = 0.618, \qquad \frac{R_b + R_c}{R_t} = \frac{6.8}{10} = 0.680 .
$$

> **Worked example 12.6: the resistor values**
>
> Choose $R_t = 50\ \text{k}\Omega$ to keep the divider current at a quarter of a milliampere. Then $R_c = 0.618\times 50 = 30.9\ \text{k}\Omega$, $R_b = (0.680 - 0.618)\times 50 = 3.09\ \text{k}\Omega$ and $R_a = 0.320\times 50 = 16.0\ \text{k}\Omega$. Use the nearest values $R_a = 16\ \text{k}\Omega$, $R_b = 3.0\ \text{k}\Omega$, $R_c = 31\ \text{k}\Omega$. Then the fractions become $31/50 = 0.620$ and $34/50 = 0.680$, and the thresholds become $6.8/0.620 = 10.97$ V and $6.8/0.680 = 10.00$ V.
>
> The Zener bias resistor: with 680 Ω the Zener current is $(12 - 6.8)/0.68\ \text{k}\Omega = 7.6$ mA when the battery is full and $(10 - 6.8)/0.68 = 4.7$ mA at the lower threshold, safely in breakdown. A 1 V change of the battery moves the reference by about $1\times 10/690 = 14$ mV and therefore the 11 V threshold by $14/0.62 = 23$ mV, negligible.
>
> The LED branches: a resistor of 1 kΩ from the battery to each LED gives $(12 - 2)/1\ \text{k}\Omega = 10$ mA with a 2 V LED; with three LEDs, 30 mA plus about 8 mA in the Zener branch, which is why the handout asks for a momentary switch.

| Battery voltage | Green (11 V) | Amber (10 V) | Red |
|---|---|---|---|
| 11 V or more | on | on | on |
| between 10 V and 11 V | off | on | on |
| below 10 V | off | off | on |

### Tolerance and hysteresis

Two practical effects are worth a sentence each. The Zener's own tolerance moves both thresholds in proportion. A 5 % Zener (6.46 V to 7.14 V) moves the nominal 11 V threshold over the range 10.42 V to 11.52 V, more than half a volt, so a trimmer for one of the divider resistors is not a luxury (the VCCS handout makes the same remark about its potentiometer). And a battery sags when loaded: the moment an LED lights, the battery voltage drops slightly, which can push it back below the threshold, so the LED flickers near the threshold. The cure, positive feedback around each comparator, is the hysteresis of Chapter 11.

## 12.10 The voltage-controlled current source

### The real problem

A voltage source wants a fixed voltage whatever the current; a **current source** wants a fixed current whatever the voltage. Many circuits need the second: charging a capacitor linearly, biasing a differential pair, driving an LED or a coil, or setting a steady bias current for a Zener. A **voltage-controlled current source (VCCS)** is a current source whose value is set by a control voltage. Laboratory No. 5 uses one to drive the timing capacitor of a 555 oscillator so that the frequency follows a control voltage, and the course supplies a one-page handout on it.

### The circuit

Figure f12-5 shows the handout's circuit. A PNP transistor (a 2N3906) has its emitter connected through $R_E$ to the positive supply $V_{CC} = +15$ V. The collector drives the load $R_L$, whose other end goes to $-15$ V. An op-amp with supplies $\pm 15$ V drives the base. The non-inverting input receives the control voltage $V_{IN}$, and the inverting input is connected to the emitter node.

<!-- visual:f12-5 -->

### Analysis

The op-amp's feedback makes the two inputs equal (golden rules, Chapter 8): the emitter node sits at $V_{IN}$, because it is connected directly to the inverting input. The voltage across $R_E$, measured from $V_{CC}$ down to the emitter, is therefore $V_{CC} - V_{IN}$ and the emitter current is

$$
I_E = \frac{V_{CC} - V_{IN}}{R_E} .
$$

The output current is the collector current, and the collector current is smaller than the emitter current by the base current. With $I_C = \beta_F I_B$ and $I_E = I_C + I_B = (\beta_F + 1)I_B$,

$$
I_{out} = I_C = \frac{\beta_F}{\beta_F + 1}\,I_E = \alpha\,\frac{V_{CC} - V_{IN}}{R_E} , \qquad \alpha = \frac{\beta_F}{\beta_F + 1} .
$$

The load does not appear anywhere in this formula. Change $R_L$ and the current stays put; that is what makes it a current source. This is the handout's statement that feedback forces $V_{CC} - V_{IN}$ across $R_E$. And it identifies the only error: apart from the op-amp's offset, the entire inaccuracy is the fraction $1/(\beta_F + 1)$ of the emitter current lost in the base. The handout's remedy is to use a Darlington transistor or a JFET, whose gate draws almost no current, so the emitter and collector currents coincide.

> **Worked example 12.7: the handout's numbers and one more**
>
> With $R_E = 100\ \Omega$ and $\beta_F = 100$: for $V_{IN} = 5$ V the emitter current is $(15 - 5)/100 = 100$ mA and $I_C = 100\times 100/101 = 99.0$ mA. For $V_{IN} = 10$ V, $I_E = 50$ mA and $I_C = 49.5$ mA. For $V_{IN} = 14$ V, $I_E = 10$ mA and $I_C = 9.9$ mA. These are the handout's three cases; the error is $1/101 = 0.99$ % in each.
>
> The step from the emitter to the collector is where the current is corrupted, not the control law: so a Darlington with $\beta_F = 100\times 100 = 10^4$ would cut the error to $1/10001 = 0.01$ %.
>
> **Compliance (beyond the course).** The load can be anything as long as the PNP transistor stays active, that is, as long as its collector stays *below* its emitter by at least the saturation voltage, about 0.2 V. The collector voltage is $V_C = -15 + I_C R_L$ and the emitter is at $V_{IN}$, so $V_{IN} - V_C \ge 0.2$ V, giving $R_{L,max} = (V_{IN} + 15 - 0.2)/I_C$. For $V_{IN} = 5$ V and $I_C = 99.0$ mA this is $19.8/0.0990 = 200\ \Omega$; for $V_{IN} = 10$ V and 49.5 mA, 501 Ω; for $V_{IN} = 14$ V and 9.9 mA, 2.9 kΩ. A "current source" is an ideal current source only up to that **compliance** limit; past it the transistor saturates and the current drops.

### Using the control law

The control relation $I_{out} = \alpha(V_{CC} - V_{IN})/R_E$ has a slope of $-\alpha/R_E$: a larger $V_{IN}$ gives a *smaller* current, and the current is zero when $V_{IN} = V_{CC}$. The handout's third remark says that this version does not work if $V_{IN}$ is an external voltage not referenced to $V_{CC}$. The reason is that what matters is the *difference* $V_{CC} - V_{IN}$; if $V_{IN}$ comes from a generator referred to ground, any change in the supply changes the current too. The natural control source is therefore a potentiometer connected between $V_{CC}$ and ground (the handout's fifth remark): its wiper voltage below $V_{CC}$ is the voltage across $R_E$ directly, and the output current is $\alpha$ times that voltage divided by $R_E$. The supply dependence does not vanish, but it becomes proportional instead of magnified. If the wiper sits a fraction $x$ of the way up the potentiometer, $V_{IN} = xV_{CC}$ and $V_{CC} - V_{IN} = (1 - x)V_{CC}$, so a 1 % change of the supply changes the current by 1 %. With a ground-referred $V_{IN} = 14$ V, by contrast, a 0.1 V rise of the 15 V supply takes $V_{CC} - V_{IN}$ from 1.0 V to 1.1 V, a 10 % change in the current; with the potentiometer the same rise changes it by only $0.1/15 = 0.67$ %. To remove the supply dependence altogether, the control voltage must be a fixed drop below $V_{CC}$, for instance a Zener connected down from $V_{CC}$.

Two more limits of this specific circuit follow from the op-amp. The inverting input sits at $V_{IN}$, so $V_{IN}$ must be inside the common-mode range of the op-amp (Chapter 10); with a 741 on $\pm 15$ V supplies that excludes control voltages close to $+15$ V unless you choose a rail-to-rail part. And the op-amp's offset voltage adds directly to $V_{IN}$.

<!-- visual:i12-2 -->

The second interactive lets you move the control voltage and the load resistance. Watch the output current follow the control voltage while it ignores the load, until the load is large enough for the collector to run out of headroom, and then watch the compliance limit take over.

### Other transistor current sources in the course

The VCCS is not the only way. The same Laboratory No. 5 offers a **JFET current source** (Figure 5 of that handout): a 2N5459 with a resistor $R$ in series with it. As the handout says, the JFET's characteristics and the value of $R$ set the current, so making $R$ a rheostat makes the current adjustable. The course syllabus also lists, under transistor applications, the simple **bipolar current source**: a transistor with a fixed base voltage $V_B$ and an emitter resistor $R_E$ carries $I_E = (V_B - V_{BE})/R_E$ and $I_C \approx I_E$, independent of the collector voltage as long as the transistor is active (Chapter 4, Section 4.3). It is the VCCS without its op-amp; the op-amp's contribution is to remove the uncertain $V_{BE}$ from the formula.

> **Application: a linear ramp**
>
> Charge a capacitor with a constant current $I$ and the voltage rises linearly, $dv/dt = I/C$. Laboratory No. 5 (Experiment 3 of that lab) uses this to make a 10 kHz sawtooth with a 555: the current source charges the timing capacitor, the 555's discharge transistor resets it, and the reset must take less than 1 % of the period. For a period of 100 μs the ramp lasts 99 μs. To swing 5 V on a 10 nF capacitor in 99 μs needs $I = 10\ \text{nF}\times 5\ \text{V}/99\ \mu\text{s} = 0.505$ mA. Replace the resistor in a 555 astable by such a source, and a control voltage changes the current, and with it the frequency, which gives a voltage-controlled oscillator. Exercise 14 designs the VCCS for this current.

Other applications worth remembering: a current source instead of $R_1$ feeding the Zener of Section 12.3 holds the Zener current constant however the unregulated voltage ripples, and so improves the ripple rejection far beyond the divider factor $k$ (the source's own output conductance is then the only path).

## 12.11 Exercises

Unless stated otherwise use $V_{BE} = 0.6$ V for the pass transistor and a ripple frequency of 120 Hz.

1. **(Concept)** In the emitter-follower regulator of Figure f12-1, say in words why the output voltage is nearly independent of the unregulated voltage $V_{CC}$ and of the load, and name the two circuit features that would make it depend on each if they were removed or degraded.
2. **(Computation)** A bridge supply feeds a load of 250 mA. (a) Find the ripple with a 4700 μF reservoir capacitor. (b) Find it if a half-wave rectifier is used with the same capacitor and load on a 60 Hz supply. (c) What capacitor keeps the bridge ripple at or below 1 V, and which standard value of 1000, 1500, 2200, 3300, 4700 μF would you use?
3. **(Computation)** A regulator of the type of Figure f12-1 has $V_{CC} = 20$ V (minimum), $V_Z = 9.1$ V, $r_Z = 15\ \Omega$, $R_1 = 1.5\ \text{k}\Omega$ and $\beta_F = 80$. Find the output voltage at $R_L = 50\ \Omega$, the output resistance, the smallest load resistance $R_{L,min}$ and the largest regulated load current.
4. **(Derivation)** Starting only from the equation for $v_L$ in Section 12.4, show that the regulator is equivalent to a source $V_Z - 0.6$ in series with $r_Z/(\beta_F + 1)$. Check the result numerically for $r_Z = 10\ \Omega$, $\beta_F = 50$ and $R_L = 100\ \Omega$, $V_Z = 6.2$ V.
5. **(Computation)** A regulator uses $V_Z = 6.8$ V, $\beta_F = 80$, a load of 47 Ω, and an unregulated input of 15 V. Find the load current, the base current, and the Zener current for $R_1 = 470\ \Omega$, 1 kΩ, 2.2 kΩ, 4.7 kΩ. Find the largest permitted $R_1$, and say what happens for $R_1 = 10\ \text{k}\Omega$.
6. **(Application)** For the laboratory design of Worked example 12.3, the specification is tightened to 2 mV peak-to-peak at the output. Find the smallest $C_1$ and choose a standard value from 1000, 1500, 2200, 3300, 4700 μF. What ripple does it give?
7. **(Concept and computation)** Compare two uses of an extra electrolytic capacitor of 230 μF: connected across the Zener, or added to $C_1$. Take $r_Z = 10\ \Omega$ and 120 Hz ripple, and treat the capacitor as ideal. Find the factor by which the ripple is reduced in each case when $C_1 = 100\ \mu$F and when $C_1 = 1000\ \mu$F. Comment on the handout's advice.
8. **(Computation)** An adjustable regulator of the form of Figure f12-4 has a 6.8 V reference and a 10 kΩ potentiometer as $R_f$. Find $R_g$ (to the nearest 5 % value, 13 kΩ) so that the maximum output is about 12 V, then the output range, the mid-range output, and the dissipation of the pass transistor at the top and bottom of the range for $V_{in} = 16$ V and $I_L = 1$ A.
9. **(Application)** The op-amp of Exercise 8 can supply 25 mA. The pass transistor has $\beta_F = 50$. What load current can it drive? What base current does a 3 A load need, and how much does it need if a Darlington pair of two such transistors ($\beta_F \approx 2500$) is used?
10. **(Computation)** The open-loop output resistance of the regulator of Exercise 8 is $R_{o}/(\beta_F + 1) + r_e$, where $R_o = 75\ \Omega$ is the op-amp's own output resistance, $\beta_F = 50$ and $r_e$ is the emitter resistance at 0.5 A. With the potentiometer at its maximum, the loop gain is $A\beta_{fb}$ with $\beta_{fb} = R_g/(R_g + R_f)$. Using the divide-by-$(1 + A\beta_{fb})$ rule, find the closed-loop output resistance at dc ($A = 10^5$) and at 10 kHz ($|A| = 100$, ignore phase). Take $R_g = 13\ \text{k}\Omega$, $R_f = 10\ \text{k}\Omega$ and $V_T = 26$ mV.
11. **(Computation and concept)** To answer the handout's question about the Zener's internal impedance, you measure the diode at four currents and read 6.40 V at 1 mA, 6.74 V at 5 mA, 6.80 V at 10 mA and 6.88 V at 20 mA. Estimate $r_Z$ between each pair of neighbouring points and explain the trend. Which bias current would you choose for a reference?
12. **(Computation)** A VCCS as in Figure f12-5 uses $R_E = 47\ \Omega$, $V_{CC} = 15$ V and $\beta_F = 150$. For $V_{IN} = 6$, 11 and 14 V find $I_E$, $I_{out}$, and the largest load resistance for which the transistor stays active ($V_{EC} \ge 0.2$ V, load returned to $-15$ V).
13. **(Proof)** (a) Prove $I_{out} = \beta_F I_E/(\beta_F + 1)$ and that the relative error of taking $I_{out} = I_E$ is $1/(\beta_F + 1)$. (b) A Darlington connection of two transistors with current gains $\beta_1$ and $\beta_2$ has an effective gain of $(\beta_1 + 1)(\beta_2 + 1) - 1$. Find the error for $\beta_1 = \beta_2 = 100$. (c) Why is the error of a JFET version almost zero?
14. **(Application)** Design the VCCS of Section 12.10 to give the 0.505 mA ramp current of the sawtooth example, with $V_{IN} = 10$ V from the wiper of a potentiometer between $+15$ V and ground, $V_{CC} = 15$ V and $\beta_F = 100$. Find $R_E$, and the ramp time if $R_E = 9.76\ \text{k}\Omega$ (a 1 % value) is used instead, for a 5 V ramp on 10 nF.
15. **(Application)** Redesign the battery indicator with a 5.6 V Zener, a divider string of total resistance 40 kΩ and thresholds of 11 V and 10 V. Find the three resistors, then the threshold range if the Zener has 5 % tolerance.
16. **(Concept)** True or false, with a reason: (a) the pass transistor of a 6.2 V regulator fed with 16 V dissipates $6.2\times I_L$; (b) increasing $R_1$ always improves ripple rejection; (c) the VCCS of Figure f12-5 supplies the same current into any load; (d) the regulated output of the op-amp regulator depends on the $V_{BE}$ of the pass transistor.
17. **(Derivation)** Require the Zener current to stay at or above a minimum $I_{Z,min}$ at full load. Show that $R_L \ge R_1(V_Z - 0.6)/\bigl[(\beta_F + 1)(V_{CC} - V_Z - I_{Z,min}R_1)\bigr]$. Evaluate it for Worked example 12.2 with $I_{Z,min} = 2$ mA and compare the maximum load current with the 296 mA of the zero-current limit.
18. **(Application)** Design the current limit of Section 12.8 for 0.8 A with a 0.75 Ω sense resistor. Find the limit, the power in the sense resistor at the limit, the pass-transistor dissipation in a short circuit from 16 V, and the limit when $Q_2$ is 50 °C hotter (using $-2$ mV per degree).

### Solutions

> **Solution 12.1**
>
> The output is $V_Z - 0.6$ V times a factor very close to 1, so it is set by the Zener voltage and the base-emitter drop, and $V_{CC}$ enters only through the small divider factor $r_Z/(R_1 + r_Z)$ at the base. The load enters through $(\beta_F + 1)R_L/(r_Z + (\beta_F + 1)R_L)$, which is near 1 only if $r_Z$ is small beside $(\beta_F + 1)R_L$. So it depends on $V_{CC}$ if the Zener has a large impedance, or if $R_1$ is small, making the divider factor large; and it depends on the load if the transistor gain $\beta_F$ is low or the load resistance is low, making $(\beta_F + 1)R_L$ comparable with $r_Z$. It also fails altogether if the Zener current reaches zero.

> **Solution 12.2**
>
> (a) $v_r = I_L/(f_r C) = 0.250/(120\times 4.7\times 10^{-3}) = 0.443$ V.
>
> (b) Half-wave at 60 Hz: $0.250/(60\times 4.7\times 10^{-3}) = 0.887$ V, twice as much.
>
> (c) $C \ge 0.250/(120\times 1) = 2.083\times 10^{-3}$ F $= 2083\ \mu$F. Use 2200 μF, the next standard value up; with it the ripple is $0.250/(120\times 2.2\times 10^{-3}) = 0.947$ V.

> **Solution 12.3**
>
> $E = V_Z - 0.6 = 8.5$ V. At $R_L = 50\ \Omega$: $(\beta_F + 1)R_L = 81\times 50 = 4050\ \Omega$ and $v_L = 4050/(15 + 4050)\times 8.5 = 0.99631\times 8.5 = 8.469$ V. The output resistance is $r_Z/(\beta_F + 1) = 15/81 = 0.185\ \Omega$. The limit:
>
> $R_{L,min} = 1500\times 8.5/(81\times (20 - 9.1)) = 12750/882.9 = 14.44\ \Omega$.
>
> The largest current is $8.5/14.44 = 0.589$ A. Check: the current in $R_1$ is $10.9/1500 = 7.27$ mA and the base current at the limit is $589/81 = 7.27$ mA, so the Zener gets nothing, as it should at the limit.

> **Solution 12.4**
>
> Let $E = V_Z - 0.6$ and $n = \beta_F + 1$. From $v_L = nR_L E/(r_Z + nR_L)$, multiply out: $v_L(r_Z + nR_L) = nR_LE$. Divide by $n$: $v_L r_Z/n + v_L R_L = R_L E$. Divide by $R_L$ and write $i_L = v_L/R_L$: $i_L r_Z/n + v_L = E$, so $v_L = E - i_L\,r_Z/n$: a source $E$ with series resistance $r_Z/n$.
>
> Numerical check: $E = 5.6$ V, $r_Z/n = 10/51 = 0.1961\ \Omega$. From the original formula $v_L = 5100/5110\times 5.6 = 5.5890$ V, so $i_L = 55.89$ mA. From the equivalent circuit: $5.6 - 0.05589\times 0.1961 = 5.6 - 0.01096 = 5.5890$ V. They agree.

> **Solution 12.5**
>
> $I_L = 6.2/47 = 0.1319$ A (taking $V_L = V_Z - 0.6$), $I_B = 131.9/81 = 1.63$ mA. The current in $R_1$ is $(15 - 6.8)/R_1 = 8.2/R_1$, so $I_Z = 8.2/R_1 - 1.63$ mA:
>
> - 470 Ω: 17.45 - 1.63 = 15.82 mA.
> - 1 kΩ: 8.20 - 1.63 = 6.57 mA.
> - 2.2 kΩ: 3.73 - 1.63 = 2.10 mA.
> - 4.7 kΩ: 1.74 - 1.63 = 0.12 mA, barely alive, below the knee in practice.
>
> The limit is $R_{1,max} = 81\times 47\times 8.2/6.2 = 5035\ \Omega$. For 10 kΩ the current in $R_1$ is 0.82 mA, less than the 1.63 mA the base demands: the Zener cannot be in breakdown, the base node sinks below $V_Z$, and the output falls below 6.2 V.

> **Solution 12.6**
>
> The transfer factor is $t = 0.009882$ (Worked example 12.3). The input ripple may be $0.002/0.009882 = 0.2024$ V, so $C_1 \ge 0.062/(120\times 0.2024) = 2553\ \mu$F. The next standard value is 3300 μF: the input ripple is $0.062/(120\times 3.3\times 10^{-3}) = 0.1566$ V and the output ripple is $0.1566\times 0.009882 = 1.55$ mV, within the 2 mV limit. The cost of the tighter specification is a capacitor 2.2 times larger than the 1500 μF of the 5 mV design.

> **Solution 12.7**
>
> Bypass across the Zener: the factor is $1/|1 + j\omega r_Z C_b|$ with $\omega = 2\pi\times 120 = 754$ rad/s, $\omega r_Z C_b = 754\times 10\times 230\times 10^{-6} = 1.734$, so $|1 + j1.734| = 2.00$: the ripple is halved, factor 0.50. Adding to $C_1$: the ratio is $C_1/(C_1 + C_b)$. For $C_1 = 100\ \mu$F: $100/330 = 0.30$. For $C_1 = 1000\ \mu$F: $1000/1230 = 0.81$.
>
> So with a small reservoir capacitor, adding to $C_1$ wins (0.30 against 0.50), as the handout says. With a large one it loses (0.81 against 0.50). The handout's rule is right for the small $C_1$ at which its table is taken, and it is not a general law. In practice an electrolytic's series resistance, often an ohm or more, also weakens the bypass once it approaches $r_Z$.

> **Solution 12.8**
>
> $V_{max}/V_{ref} = 12/6.8 = 1.765$, so $R_f/R_g = 0.765$ and $R_g = 10/0.765 = 13.07\ \text{k}\Omega$; use 13 kΩ. The gain runs from 1 to $1 + 10/13 = 1.769$, so $V_{out}$ runs from 6.8 V to $6.8\times 1.769 = 12.03$ V. At mid-range, $R_f = 5\ \text{k}\Omega$: $6.8\times (1 + 5/13) = 9.42$ V.
>
> Dissipation at $V_{in} = 16$ V, $I_L = 1$ A: at the bottom, $(16 - 6.8)\times 1 = 9.2$ W; at the top, $(16 - 12.03)\times 1 = 3.97$ W. The lowest output is the hard case.

> **Solution 12.9**
>
> The emitter current is $(\beta_F + 1)$ times the base current: $51\times 25\ \text{mA} = 1.275$ A. A 3 A load needs $I_B = 3/51 = 58.8$ mA, more than the op-amp can give. With a Darlington of gain about 2500: $I_B = 3/2501 = 1.2$ mA, easily supplied.

> **Solution 12.10**
>
> $r_e = 0.026/0.5 = 0.052\ \Omega$, so the open-loop resistance is $75/51 + 0.052 = 1.4706 + 0.052 = 1.523\ \Omega$. The feedback fraction is $\beta_{fb} = 13/(13 + 10) = 0.565$. At dc, the loop gain is $10^5\times 0.565 = 5.65\times 10^4$ and $R_{out} = 1.523/(1 + 5.65\times 10^4) = 2.7\times 10^{-5}\ \Omega$. At 10 kHz, $A\beta_{fb} = 100\times 0.565 = 56.5$ and $R_{out} = 1.523/57.5 = 0.0265\ \Omega$. Feedback reduces the output resistance by the loop gain, so the benefit shrinks with frequency as $|A|$ falls.

> **Solution 12.11**
>
> The slope $\Delta V/\Delta I$ between neighbouring points: from 1 to 5 mA, $0.34\ \text{V}/4\ \text{mA} = 85\ \Omega$; from 5 to 10 mA, $0.06/5 = 12\ \Omega$; from 10 to 20 mA, $0.08/10 = 8\ \Omega$. The impedance falls steeply as the current rises past the knee. Choose a current well above the knee, 10 mA or so here, where $r_Z$ is about 10 Ω, subject to the power rating and the ceiling of 55 mA, and not more than needed.

> **Solution 12.12**
>
> $I_E = (15 - V_{IN})/47$ and $I_{out} = 150/151\times I_E$.
>
> - $V_{IN} = 6$ V: $I_E = 191.5$ mA, $I_{out} = 190.2$ mA, $R_{L,max} = (6 + 15 - 0.2)/0.1902 = 109\ \Omega$.
> - $V_{IN} = 11$ V: $I_E = 85.1$ mA, $I_{out} = 84.5$ mA, $R_{L,max} = (11 + 15 - 0.2)/0.0845 = 305\ \Omega$.
> - $V_{IN} = 14$ V: $I_E = 21.3$ mA, $I_{out} = 21.1$ mA, $R_{L,max} = (14 + 15 - 0.2)/0.02114 = 1363\ \Omega$.

> **Solution 12.13**
>
> (a) $I_E = I_C + I_B$ and $I_C = \beta_F I_B$, so $I_E = (\beta_F + 1)I_B$ and $I_C = \beta_F I_E/(\beta_F + 1)$. The current lost between emitter and collector is $I_B$, so the shortfall of $I_C$ below $I_E$, as a fraction of $I_E$, is $I_B/I_E = 1/(\beta_F + 1)$. This is the error quoted in the text (measured against $I_C$ instead it would be $1/\beta_F$, practically the same). (b) The effective gain is $101\times 101 - 1 = 10200$, so the error is $1/10201 = 9.8\times 10^{-5}$. (c) A JFET's gate takes essentially no current, so the source current equals the drain current.

> **Solution 12.14**
>
> The collector current must be 0.505 mA, so $I_E = 0.505\times 101/100 = 0.5101$ mA. With $V_{IN} = 10$ V the drop across $R_E$ is $15 - 10 = 5$ V: $R_E = 5/0.5101\ \text{mA} = 9.80\ \text{k}\Omega$. The wiper must be 5 V below the positive rail. With the 1 % value 9.76 kΩ: $I_E = 5/9760 = 0.5123$ mA, $I_{out} = 0.5123\times 100/101 = 0.5072$ mA, and the ramp time is $C\Delta V/I = 10\ \text{nF}\times 5/0.5072\ \text{mA} = 98.6\ \mu$s, 0.4 % less than the 99 μs design value, so the sawtooth frequency is correspondingly off.

> **Solution 12.15**
>
> Fractions: $R_c/R_t = 5.6/11 = 0.5091$ and $(R_b + R_c)/R_t = 5.6/10 = 0.56$. With $R_t = 40\ \text{k}\Omega$: $R_c = 20.36\ \text{k}\Omega$, $R_b = (0.56 - 0.5091)\times 40 = 2.04\ \text{k}\Omega$, $R_a = 0.44\times 40 = 17.6\ \text{k}\Omega$. The Zener tolerance of 5 % gives a reference of 5.32 V to 5.88 V, and so thresholds scale by the same 5 %: 11 V becomes 10.45 V to 11.55 V, and 10 V becomes 9.5 V to 10.5 V. The thresholds are only as good as the reference; a trimmer is advisable.

> **Solution 12.16**
>
> (a) False: the transistor dissipates the *difference*, $(16 - 6.2)\,I_L = 9.8\,I_L$, more than the load itself does. (b) False: a larger $R_1$ improves the divider factor $k$ only while the Zener stays above its knee; beyond that $r_Z$ rises and the base current can no longer be supplied. (c) False: only within the compliance limit, $R_L \le (V_{IN} + 15 - 0.2)/I_C$; past it the transistor saturates and the current falls. (Only an *ideal* current source, a mathematical model, delivers its current into every load.) (d) False: the feedback adjusts the base voltage to make the emitter equal the reference, so $V_{BE}$ cancels (to the extent that the loop gain is large).

> **Solution 12.17**
>
> The Zener current is $I_Z = (V_{CC} - V_Z)/R_1 - i_L/(\beta_F + 1)$ with $i_L = (V_Z - 0.6)/R_L$. Requiring $I_Z \ge I_{Z,min}$ gives $(V_Z - 0.6)/[(\beta_F + 1)R_L] \le (V_{CC} - V_Z)/R_1 - I_{Z,min}$. The right-hand side equals $(V_{CC} - V_Z - I_{Z,min}R_1)/R_1$, which must be positive, otherwise $R_1$ cannot deliver $I_{Z,min}$ even with no load and no $R_L$ works. Given that, take reciprocals of the positive quantities (which reverses the inequality) and rearrange: $R_L \ge R_1(V_Z - 0.6)/[(\beta_F + 1)(V_{CC} - V_Z - I_{Z,min}R_1)]$. Numbers: $V_{CC} - V_Z - I_{Z,min}R_1 = 5.8 - 2 = 3.8$ V, so $R_L \ge 1000\times 5.6/(51\times 3.8) = 28.9\ \Omega$ and the maximum current is $5.6/28.9 = 194$ mA, about a third less than the 296 mA of the zero-current limit.

> **Solution 12.18**
>
> $I_{lim} = 0.6/0.75 = 0.80$ A. The power in the sense resistor at the limit is $0.8^2\times 0.75 = 0.48$ W. In a short circuit from 16 V the pass transistor dissipates at most $16\times 0.8 = 12.8$ W (strictly $(16 - 0.6)\times 0.8 = 12.3$ W). If $Q_2$ is 50 °C hotter, $V_{BE}$ falls by $0.002\times 50 = 0.1$ V to 0.5 V and the limit becomes $0.5/0.75 = 0.667$ A, a fall of 17 %.

## 12.12 Summary

A regulated supply is an unregulated rectifier and a reservoir capacitor followed by a circuit that holds the output still. The capacitor sets the ripple that reaches the regulator, $v_r \approx I_L/(f_rC)$, valid while $R_LC$ is much larger than the ripple period. The Zener diode makes a reference with small impedance $r_Z$; with its bias resistor $R_1$ it forms a divider that passes a fraction $r_Z/(R_1 + r_Z)$ of the input ripple and line changes to the output. The emitter-follower regulator delivers $V_Z - 0.6$ V with an output resistance $r_Z/(\beta_F + 1)$, and regulates only while the Zener current is positive, that is for $R_L \ge R_1(V_Z - 0.6)/[(\beta_F + 1)(V_{CC} - V_Z)]$. An op-amp in the loop removes the $V_{BE}$ error, makes the output adjustable through $V_{out} = V_{ref}(1 + R_f/R_g)$ and reduces the output resistance by the loop gain, and the pass transistor, which dissipates $(V_{in} - V_{out})I_L$, sets the thermal limit. A sense resistor and a small transistor limit the current to about $0.6/R_S$. A low-battery indicator is two comparators against a Zener reference. The VCCS uses an op-amp and a PNP transistor to force $V_{CC} - V_{IN}$ across $R_E$, giving $I_{out} = \beta_F(V_{CC} - V_{IN})/[(\beta_F + 1)R_E]$ up to a compliance limit.

- Ripple: $v_r \approx I_L/(f_rC)$; bridge ripple frequency 120 Hz.
- Zener divider: $k = r_Z/(R_1 + r_Z)$; keep $I_Z$ above the knee.
- Emitter-follower regulator: $V_L \approx V_Z - 0.6$, $R_{out} = r_Z/(\beta_F + 1)$, $R_{L,min} = R_1(V_Z - 0.6)/[(\beta_F + 1)(V_{CC} - V_Z)]$.
- Op-amp regulator: $V_{out} = V_{ref}(1 + R_f/R_g)$; power in the pass device is $(V_{in} - V_{out})I_L$.
- Current limit: $I_{lim} \approx V_{BE}/R_S$, temperature-dependent.
- VCCS: $I_{out} = \alpha(V_{CC} - V_{IN})/R_E$; error $1/(\beta_F + 1)$; compliance limited.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007 (https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/). Handouts by Ron Roscoe.
- Laboratory No. 2, Experiment 3 (simple power supplies: half-wave, full-wave and bridge rectifiers with filter capacitors; ripple against capacitor size and number of diodes).
- Handout "Power supply ripple voltage calculation" (the constant-current discharge approximation and its use). Worked example 12.1 uses its method with new numbers.
- Lecture handout "A regulated dc power supply" (Section 10.2.3: the emitter-follower regulator with a Zener, its output equation, Thevenin resistance and minimum load resistance). The derivations left as exercises there are carried out in Sections 12.4 and 12.5 and in Exercise 4.
- Laboratory No. 6, Experiments 2 to 4 (the series-pass regulator and its questions, the adjustable op-amp regulator, the low-battery indicator). Experiment 5's remarks on the supplies' current limits are used in Section 12.8.
- Laboratory No. 5 (the JFET current source, the 555 sawtooth generator) and the handout "Voltage-controlled current source (VCCS)". Exercises 12 to 14 follow the handout's analysis with new numbers.
- Laboratory No. 4 (the LF356's output current limit of about 25 mA), used in Sections 12.7 and 12.8.
- Supplementary, author-derived (standard results not worked in the course materials): the exact Thevenin form of the reference, the output-resistance estimate including the emitter resistance, the two-transistor current limiter and its temperature shift, the comparator-and-divider design of the low-battery indicator, the VCCS compliance limit, and the Zener-bypass comparison. Device figures such as Zener impedances, transistor gains, the saturation voltage and the op-amp output resistance are representative assumptions labelled as such in the text, not data-sheet guarantees; use the manufacturer's data sheet for design.
