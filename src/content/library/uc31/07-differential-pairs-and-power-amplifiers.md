## 7.1 Two problems: amplify only the difference, and push real current into a real load

A microphone cable, a strain gauge or a sensor on a long lead delivers a few millivolts of wanted signal riding on top of volts of unwanted hum and ground shift. The unwanted part appears on both wires equally. The wanted part is the *difference* between the wires. An amplifier for this job has to respond strongly to the difference and hardly at all to what the two wires have in common. That is the first half of this chapter: the **emitter-coupled pair**, also called the **long-tailed pair** or **differential pair**. It is the input stage of almost every operational amplifier, so understanding it is the same as understanding why an op-amp can compare its two inputs at all.

The second half has the opposite character. An op-amp output can swing several volts but can only supply a few milliamperes. A loudspeaker of a few ohms needs hundreds of milliamperes. Something has to multiply the current without multiplying the error. Lab 5 of 6.101 builds exactly that: a small audio power amplifier with an op-amp in front and a complementary pair of emitter followers behind, with feedback wrapped around both. Its design problems are a nice tour of everything in Chapters 4 and 5: biasing, thermal stability, distortion, power dissipation and feedback.

The chapter follows the laboratory sequence. Sections 7.2 to 7.6 analyse the differential pair and its tail (a resistor, a current source, a current mirror) and compute the common-mode rejection ratio of the configurations that Experiment 2 of Lab 5 asks you to compare. Sections 7.7 to 7.10 analyse the complementary emitter follower, crossover distortion, the amplifier classes and the design of the amplifier of Experiment 1. Section 7.11 treats the optional output-stage upgrade of Lab 6, and Section 7.12 works through the power-amplifier questions of Quiz 2.

Notation used throughout, consistent with Chapter 4: $V_T = kT/q \approx 26$ mV is the thermal voltage, $g_m = I_C/V_T$ the transconductance, $r_e = V_T/I_E = 1/g_m$ (for $\alpha \approx 1$) the small-signal emitter resistance, $r_\pi = \beta/g_m$ the base input resistance, and $\beta$ the current gain. Lower-case $v$ means a small-signal quantity, upper-case $V$ a DC quantity.

## 7.2 The long-tailed pair and what "differential" means

### Two transistors sharing one tail

Figure 2 of the lab has two identical NPN transistors whose emitters are tied together (through optional 470 Ω resistors $R_E$) and connected to a "tail" element $R_x$ that pulls current down to the negative supply of −15 V. Each collector has its own 12 kΩ load $R_C$ to +15 V. A signal $v_{in+}$ drives the base of the left transistor and $v_{in-}$ the base of the right one, each through a 10 kΩ series resistor. The output is taken from one collector to ground (single-ended) or between the two collectors (differential).

<!-- visual:f7-1 -->

The figure shows the circuit on the left and, on the right, the collector currents of the two transistors as the input difference varies. Look at two things: the two curves always add up to the same total (the tail current), and the current merely *moves* from one side to the other as the inputs change.

### Two numbers describe every input pair

Any pair of input voltages can be rewritten as a difference and an average:

$$
v_d = v_{in+} - v_{in-}, \qquad v_{cm} = \frac{v_{in+} + v_{in-}}{2}.
$$

$v_d$ is the **differential-mode** input and $v_{cm}$ the **common-mode** input. The transformation can be undone: $v_{in+} = v_{cm} + v_d/2$ and $v_{in-} = v_{cm} - v_d/2$. So the pair $(v_{in+}, v_{in-})$ carries exactly the same information as the pair $(v_d, v_{cm})$, and for a circuit that is linear we can treat the two parts separately and add the answers (superposition).

For example $v_{in+} = 2.5$ mV and $v_{in-} = 0.5$ mV give $v_d = 2.0$ mV and $v_{cm} = 1.5$ mV. The circuit has a **differential gain** $A_d$ and a **common-mode gain** $A_{cm}$ and produces

$$
v_{out} = A_d\, v_d + A_{cm}\, v_{cm}.
$$

A good differential amplifier has $|A_d|$ large and $|A_{cm}|$ small. The lab formulas use exactly these definitions: $A_{cm}$ is the output divided by the average of the two inputs, measured with the same signal on both inputs. The lab also defines the figure of merit

$$
\text{CMRR} = \frac{A_d}{A_{cm}}, \qquad \text{CMRR}_{dB} = 20\log_{10}\left|\frac{A_d}{A_{cm}}\right|,
$$

the **common-mode rejection ratio**.

### The large-signal law: tail current is shared

Kirchhoff's voltage law around the loop that contains the two base-emitter junctions gives, with no emitter resistors, $v_{in+} - v_{be1} + v_{be2} - v_{in-} = 0$, so that

$$
v_{be1} - v_{be2} = v_{in+} - v_{in-} = v_d .
$$

(With base resistors the drop across them is neglected for now; it is zero if base currents are negligible.) The tail node forces the emitter currents to add up to the tail current: $I_{E1} + I_{E2} = I_X$, the equation written as "$I_X = I_{E1} + I_{E2}$" in the lab handout. Use the exponential law $I_C = I_S e^{V_{BE}/V_T}$ for both transistors. With identical transistors the ratio of the currents is

$$
\frac{I_{C1}}{I_{C2}} = e^{(v_{be1} - v_{be2})/V_T} = e^{v_d/V_T}.
$$

Write $I_{C1} + I_{C2} = \alpha I_X$ (with $\alpha = \beta/(\beta+1) \approx 1$) and solve the two equations:

$$
I_{C1} = \frac{\alpha I_X}{1 + e^{-v_d/V_T}}, \qquad I_{C2} = \frac{\alpha I_X}{1 + e^{+v_d/V_T}}.
$$

Check: the two fractions add to $\alpha I_X$ because $1/(1+e^{-x}) + 1/(1+e^{x}) = 1$. The *difference* of the collector currents is

$$
I_{C1} - I_{C2} = \alpha I_X \tanh\!\left(\frac{v_d}{2V_T}\right),
$$

because, multiplying top and bottom by $e^{x/2}$, $\dfrac{1}{1+e^{-x}} = \dfrac{e^{x/2}}{e^{x/2}+e^{-x/2}}$ and $\dfrac{1}{1+e^{x}} = \dfrac{e^{-x/2}}{e^{x/2}+e^{-x/2}}$, so the difference is $\dfrac{e^{x/2}-e^{-x/2}}{e^{x/2}+e^{-x/2}} = \tanh(x/2)$, with $x = v_d/V_T$.

> **Worked example 7.1: how much current moves?**
>
> Take the tail current $I_X = 0.94$ mA and $\alpha \approx 1$, $V_T = 26$ mV. For $v_d = 10$ mV: $\tanh(10/52) = \tanh(0.1923) = 0.190$, so the current difference is $0.179$ mA. For $v_d = 26$ mV: $\tanh(0.5) = 0.462$, difference $0.434$ mA. For $v_d = 100$ mV: $\tanh(1.92) = 0.958$: the difference is $0.90$ mA, i.e. the two collector currents already differ by 96 per cent of the tail current (one carries 98 per cent of it and the other 2 per cent), and a larger input changes almost nothing. The pair *saturates* in current at about four times $V_T$, roughly ±100 mV.

The curve $\tanh$ is nearly a straight line near the origin. Its series is $\tanh u = u - u^3/3 + \cdots$, so the relative error of the linear approximation $u$ is about $u^2/3$. For a 1 per cent error we need $u^2/3 = 0.01$, $u = 0.173$, hence $v_d = 2V_T u = 2(26)(0.173) = 9.0$ mV. **The bare pair is linear only for differential inputs of a few millivolts.** The lab note says you must "use a fairly large output swing" to see distortion in the circuit with emitter resistors; we will see why: the emitter resistors buy a far larger linear range.

### The small-signal slope

Near $v_d = 0$, $\tanh u \approx u$, so $I_{C1} - I_{C2} \approx \alpha I_X\, v_d/(2V_T)$. Each collector current therefore changes by half of this, $\Delta I_C = \pm\dfrac{\alpha I_X}{4V_T}v_d$. Since $I_C \approx I_X/2$ per side at balance, $g_m = I_C/V_T = I_X/(2V_T)$ and $\Delta I_C = \pm g_m v_d/2$: each transistor sees half of the differential input, with opposite signs. This half-and-half splitting is the key to the next section.

> **Key idea: differential pair**
>
> The tail supplies a nearly fixed current $I_X$. An input difference $v_d$ does not change the total; it steers a fraction of it from one collector to the other, following $I_{C1} - I_{C2} = \alpha I_X\tanh(v_d/2V_T)$. For $|v_d|$ below a few millivolts the steering is linear, and each transistor sees $\pm v_d/2$.

<!-- visual:i7-1 -->

The first interactive lets you vary the differential input and the emitter resistors. Watch how the operating point travels along the $\tanh$ curve, how the linear range widens when emitter resistors are added, and how the readouts $A_d$, $A_{cm}$ and CMRR respond to the choice of tail.

## 7.3 Differential and common-mode gain from half-circuits

### Why the half-circuit trick works

To compute $A_d$ and $A_{cm}$ we need not solve the whole two-transistor network. The circuit is symmetric, so the two kinds of input excite it in two *symmetric* ways.

**Differential input.** Apply $+v_d/2$ to the left base and $-v_d/2$ to the right one. By symmetry, the currents in the two emitter branches change by equal and opposite amounts. The tail current stays constant, so the voltage at the joined emitters (node X in the lab's figure) does not move: it behaves like a **virtual ground** for differential signals. Then each half of the circuit is a plain common-emitter stage with its emitter connected to ground through $R_E$, driven by $\pm v_d/2$.

**Common-mode input.** Apply the same voltage $v_{cm}$ to both bases. Now both emitter currents change in the same direction, by the same amount $i_e$, and the tail carries $2i_e$. The tail resistor $R_x$ sees the *sum* of the two currents, so the voltage at node X rises by $2 i_e R_x$. Seen from one transistor, the emitter returns to ground through $R_E$ in series with $2R_x$: it is as if each side had its own tail resistor of *double* the value. (If the tail is $2R_x$ per side, the two halves in parallel make $R_x$ again, which is the true tail.)

<!-- visual:f7-2 -->

The figure draws the two half-circuits next to each other: on the left the differential half, with the emitter at ground and only $R_E$ below it, and on the right the common-mode half with $R_E + 2R_x$ below it. The single difference between the two pictures is the tail resistor, and that is the entire reason why the tail matters for rejection.

### The two gains

A common-emitter stage with emitter resistance $r_e$ (the transistor's own) plus external $R_E$ below, and collector load $R_C$ above, has voltage gain $-R_C/(r_e + R_E)$ (Chapter 4; the 6.101 handout writes this for the high-$\beta$ case as $-R_L/R_E$ when $R_E \gg r_e$). Applying this to the half-circuits:

$$
A_d = \frac{v_{out}}{v_d} = \frac{1}{2}\cdot\frac{-R_C}{r_e + R_E}, \qquad
A_{cm} = \frac{v_{out}}{v_{cm}} = \frac{-R_C}{r_e + R_E + 2R_x}.
$$

(These are the single-ended gains, the output taken from one collector to ground.) The factor $\tfrac12$ in $A_d$ is the fact that each base sees only $v_d/2$. With $R_E = 0$ the first expression becomes $A_d = -g_m R_C/2$, which is the handout's "$-g_m R_L/2$"; the lab's $\beta_0 R_L/2r_\pi$ form is the same number because $g_m = \beta_0/r_\pi$. For the common-mode gain the handout's formula has extra factors of $(1 + 1/\beta_0)$ and $r_\pi$; these are the corrections for finite base current and are below one per cent when $\beta_0 \approx 200$ and $R_x$ is a few kilohms, so we drop them and keep the simple formula.

Dividing:

$$
\text{CMRR} = \left|\frac{A_d}{A_{cm}}\right| = \frac{r_e + R_E + 2R_x}{2(r_e + R_E)} = \frac{1}{2} + \frac{R_x}{r_e + R_E}.
$$

Two conclusions follow immediately. First, **the bigger the tail resistance, the better the rejection**; only $R_x$ appears in the numerator. Second, **the bigger the emitter resistance, the *worse* the rejection** for a fixed tail: $R_E$ lowers $A_d$ (it is in the denominator of $A_d$) but lowers $A_{cm}$ much less, because in $A_{cm}$ it is negligible next to $2R_x$. This is counter-intuitive — emitter resistors linearise and stabilise but cost rejection — and the lab table is built so you can see it.

### The bias point comes first

We need $r_e = V_T/I_E$, which requires the DC currents. Take the bases to be at about 0 V (each 10 kΩ resistor carries a base current of about $0.47\text{ mA}/200 = 2.3\ \mu$A and drops about 23 mV, which changes the tail current by only about 0.2 per cent, so we neglect it). With $R_x = 15$ kΩ, $R_E = 470$ Ω, and $V_{BE} = 0.7$ V, the tail node X is at $-0.7 - I_E R_E$ and the tail current is $I_X = 2I_E$. Since $I_X = (V_X + 15)/R_x$ and each emitter current flows through its own $R_E$ but the *sum* $2I_E$ flows through $R_x$:

$$
I_X R_x = 15 - 0.7 - I_E R_E = 14.3 - \frac{I_X}{2}R_E
\;\Longrightarrow\;
I_X = \frac{14.3}{R_x + R_E/2} = \frac{14.3}{15\,000 + 235} = 0.9386\ \text{mA}.
$$

So $I_E = 0.4693$ mA per side, $V_X = -0.70 - 0.4693\text{ mA}\times 470\ \Omega = -0.921$ V, and the collector sits at $15 - 12\,000 \times 0.4693\text{ mA} = 9.37$ V. The transistor has $V_{CE} = 9.37 + 0.92 = 10.3$ V, comfortably in the active region. Finally $r_e = 26\text{ mV}/0.4693\text{ mA} = 55.4\ \Omega$ and $g_m = 18.1$ mS.

> **Worked example 7.2: gains of the lab pair with a resistor tail**
>
> With $R_C = 12$ kΩ, $R_E = 470$ Ω, $R_x = 15$ kΩ and $r_e = 55.4$ Ω:
>
> $A_d = -\dfrac{12\,000}{2(55.4 + 470)} = -11.42$.
>
> $A_{cm} = -\dfrac{12\,000}{55.4 + 470 + 30\,000} = -0.3931$.
>
> $\text{CMRR} = 11.42/0.3931 = 29.05$, or $20\log_{10}(29.05) = 29.3$ dB.
>
> Now short out $R_E$. The tail current becomes $14.3/15\,000 = 0.9533$ mA, $I_E = 0.4767$ mA, $r_e = 54.5\ \Omega$, and
>
> $A_d = -\dfrac{12\,000}{2(54.5)} = -110.0$, $A_{cm} = -\dfrac{12\,000}{54.5 + 30\,000} = -0.3993$, so $\text{CMRR} = 275.5 = 48.8$ dB.
>
> Removing the emitter resistors raised the differential gain tenfold and the rejection by 19.5 dB. The price, which the lab asks you to look for on the scope, is linearity: without $R_E$ the pair is the bare $\tanh$ of Section 7.2, linear to about ±9 mV differential.

A sanity check on the common-mode figure: a 1 V common-mode signal drives the tail node up by nearly 1 V (the emitters follow the bases), the tail current changes by $1/15\,000 = 0.067$ mA in total, i.e. $0.033$ mA per side, and across 12 kΩ that is $0.4$ V: $|A_{cm}| \approx 0.4$. ✓.

### Single-ended versus true differential measurement

The lab's "single-ended" differential gain is measured by grounding $v_{in-}$ and applying $v$ to $v_{in+}$. That is not a true differential input: it has $v_d = v$ but also $v_{cm} = v/2$. The output is therefore $v_{out} = A_d v + A_{cm}v/2$, and the handout's adjustment follows directly:

$$
A_d = \frac{v_{out}}{v} - \frac{A_{cm}}{2}.
$$

For the circuit of Worked example 7.2 the measured ratio would be $-11.42 + (-0.3931/2) = -11.62$, and subtracting $A_{cm}/2 = -0.197$ recovers $-11.42$. The correction is small with a good CMRR and 1.7 per cent here; with a poor tail it would be significant.

If you take the output *between* the two collectors, the two sides give $\pm$ the same differential swing, so the differential output gain doubles to $R_C/(r_e + R_E)$, while the common-mode contributions on both collectors are equal and cancel in the subtraction. Ideally $A_{cm}$ of the differential output is zero; in practice it is limited by the *mismatch* of the two collector resistors and the two transistors. This is why the lab insists that the two 12 kΩ resistors be exactly equal when you measure offset between the collectors.

## 7.4 Tails: resistor, current source, current mirror

### The real problem

The CMRR formula says: make $R_x$ large. But a large resistor to the negative supply makes the tail current small unless the supply is enormous: $I_X \approx (V_{EE} - 0.7)/R_x$. For a tail of 1 MΩ at 1 mA we would need 1000 V. What we want is a circuit that carries a well-defined DC current but *resists changes of that current*, i.e. has a high **small-signal** resistance though only a moderate DC voltage across it. That is the definition of a **current source**. You met one in Chapter 6 as a JFET with a source resistor, and the collector of a transistor is another. Experiment 2, step 4 of the lab replaces $R_x$ with the current source of Figure 3.

### The transistor current source

Figure 3 holds the base of a 2N3904 at a fixed voltage with a divider $R_2$ over $R_1$ from ground to $-15$ V, with a 1 kΩ resistor in the emitter branch. The emitter sits one diode drop below the base, so the emitter resistor sets the current:

$$
I_E = \frac{V_B - 0.7 - (-15)}{R_{E}'}, \qquad V_B = -15 + 15\,\frac{R_1}{R_1 + R_2}.
$$

The lab tells you to design the source to give *exactly the same total current that flowed through $R_x$*, and to make the divider stiff ("the current through $R_1$ and $R_2$ very large compared to the transistor base current") so the transistor's $\beta$ cannot influence the result. Here is a design for the value $I_X \approx 0.94$ mA.

> **Worked example 7.3: designing the tail current source**
>
> Requirement: $I \approx 0.94$ mA with a 1 kΩ emitter resistor. Then $V_{RE} = 0.94$ V, $V_E = -14.06$ V, $V_B = -13.36$ V, which is $1.64$ V above $-15$ V. The divider ratio must be $R_1/(R_1+R_2) = 1.64/15 = 0.109$. Standard values $R_1 = 1.1$ kΩ and $R_2 = 9.1$ kΩ give $V_B = -15 + 15\times 1.1/10.2 = -13.38$ V and
>
> $I_E = \dfrac{-13.38 - 0.7 + 15}{1000} = 0.918$ mA,
>
> 2.4 per cent below the target. A small trimmer in series with $R_2$ would close the gap. Stiffness check: the divider carries $15/10.2\text{ k} = 1.47$ mA, and the base takes $I_B = 0.918\text{ mA}/200 = 4.6$ µA, 0.3 per cent of the divider current, so the divider is stiff.

### The output resistance of the transistor source

The quantity that matters for rejection is not the DC current but the small-signal resistance $r_{out}$ that the source presents at its collector. Two effects combine. Without the emitter resistor, the collector of a transistor has a finite output resistance $r_o = V_A/I_C$, where $V_A$ is the Early voltage (Chapter 4). With $V_A = 100$ V (an assumed typical value: use the datasheet for a real device) and $I_C = 0.918$ mA, $r_o = 109$ kΩ. The emitter resistor adds *local feedback*: a rise of the collector current raises the emitter voltage, lowers $v_{BE}$, and opposes the rise. A standard small-signal analysis, which you can check by solving the two node equations, gives

$$
r_{out} \approx r_o\left[1 + \frac{g_m R_E\, r_\pi}{R_E + R_B + r_\pi}\right],
\qquad R_B = R_1 \parallel R_2 .
$$

Here $R_B$ is the resistance that the bias divider presents to the base. With $g_m = 35.3$ mS, $r_\pi = \beta/g_m = 200/0.0353 = 5.67$ kΩ, $R_B = 1.1\text{k}\parallel 9.1\text{k} = 0.98$ kΩ and $R_E = 1$ kΩ:

$$
r_{out} = 109\text{ k}\left[1 + \frac{(0.0353)(1000)(5667)}{1000 + 981 + 5667}\right] = 109\text{ k}\,[1 + 26.2] = 2.96\ \text{M}\Omega .
$$

That is 197 times the 15 kΩ tail resistor, while the DC voltage across the source's emitter resistor is just 0.92 V. The source needs only about 1 V of "headroom" in the resistor plus $V_{CE}$ of the transistor to work; a resistor with the same small-signal resistance would need $0.94\text{ mA}\times 2.96\text{ M}\Omega = 2.8$ kV.

Using this $r_{out}$ as the tail resistance in the CMRR formula of Section 7.3 (the tail current is now $0.918$ mA, $r_e = 56.7\ \Omega$):

| Quantity | With $R_E = 470\ \Omega$ | With $R_E = 0$ |
|---|---|---|
| $A_d$ | $-11.39$ | $-105.9$ |
| $A_{cm}$ | $-0.00203$ | $-0.00203$ |
| CMRR | 5620 = 75.0 dB | 52 200 = 94.4 dB |

(The collector voltage shifts slightly, to 9.5 V, which is irrelevant at this level.) A real circuit will measure less than this, for two reasons the formula ignores: stray capacitance at node X lets the common-mode signal escape at 1 kHz and above, and the mismatch of the transistors converts a little common-mode signal into a differential one. The lab asks you to measure rather than trust the model, and that is the right instinct.

### The current mirror

A transistor current source needs a divider and an emitter resistor. An even cheaper way to set a current in an integrated circuit is the **current mirror**. Connect the collector of a transistor $Q_3$ to its own base (a "diode-connected" transistor) and feed it a reference current $I_{ref}$ through a resistor. The resulting $V_{BE}$ is the $V_{BE}$ that carries $I_{ref}$. Apply the *same* $V_{BE}$ to the base of a second, identical transistor $Q_4$; its collector current is then the same.

<!-- visual:f7-3 -->

The figure above shows the diode-connected reference on the left, the output transistor that serves as the tail on the right, and the three currents involved. Note the small base-current errors drawn as arrows going into the two bases.

Accounting for the base currents: $I_{ref} = I_{C3} + 2I_B = I_{C3}(1 + 2/\beta)$, because the reference transistor's collector current $I_{C3}$ equals the output current $I_{C4}$, and both bases draw $I_B = I_C/\beta$ from the reference branch. So

$$
I_{out} = \frac{I_{ref}}{1 + 2/\beta}.
$$

If the mirror replaces the 15 kΩ tail, a reference resistor to $-15$ V sets $I_{ref} = 14.3/R$. Choosing $R = 15$ kΩ gives $I_{ref} = 0.953$ mA and, for $\beta = 200$, $I_{out} = 0.953/1.01 = 0.944$ mA, within 0.6 per cent of what the resistor tail carried.

Two errors remain. The mirror is exactly correct only if the *collector* voltages of $Q_3$ and $Q_4$ are equal. In our circuit $Q_3$ has $V_{CE} = 0.7$ V but $Q_4$ sits at $V_{CE} \approx 14$ V. The Early effect increases the collector current of $Q_4$ by the factor $(1 + V_{CE4}/V_A)/(1 + V_{CE3}/V_A)$. With $V_A = 100$ V:

$$
\frac{1 + 14.08/100}{1 + 0.7/100} = 1.133 \;\Rightarrow\; I_{out} = 0.944 \times 1.133 = 1.069\ \text{mA},
$$

13 per cent above the base-current-corrected value of 0.944 mA (12 per cent above the reference current of 0.953 mA). The second error is that the mirror's output resistance is just $r_o = V_A/I_C = 100/1.069\text{ mA} = 93.5$ kΩ, far below the 2.96 MΩ of the degenerated source, so the rejection is correspondingly smaller. For the 470 Ω case, $A_{cm} = -12\,000/(48.6 + 470 + 187\,000) = -0.0640$ and $\text{CMRR} = 180.8 = 45.1$ dB; with $R_E = 0$, $\text{CMRR} = 1924 = 65.7$ dB.

> **Key idea: choosing the tail**
>
> A resistor tail gives 29 to 49 dB; a mirror gives 45 to 66 dB; a degenerated transistor source gives 75 to 94 dB in the model, with the same tail current of about 1 mA and a supply of ±15 V. The only thing that changes is the small-signal resistance at node X. The mirror's great virtues are that it needs no divider and no resistor to set its current relative to a neighbour (in an IC the two transistors are identical and at the same temperature), and that it can be improved with an emitter resistor on each transistor.

<!-- visual:f7-4 -->

The bar chart compares the CMRR, in dB, of all six combinations that we have computed: three tails by two choices of emitter resistor. Compare it with the measured rows that you will fill into the lab's table; measured values will be lower than the model for the best tails, for the reasons given above.

## 7.5 Offset, mismatch and the matched pair

### Why offsets appear

If the pair were perfectly symmetric and the inputs equal, each collector would sit at the same voltage. Real pairs are not perfect. The lab asks you to measure the **output offset voltage** between the collectors, with no signal, and to compare a discrete pair of 2N3904 transistors with an LM394 "supermatched pair", in which both transistors are on one piece of silicon. Two mismatches matter.

**Collector-resistor mismatch.** If $R_{C1} \neq R_{C2}$ by $\Delta R$, the same collector current $I_C$ gives a voltage difference $I_C\Delta R$. For the lab pair with $I_C = 0.4693$ mA, a mismatch of 120 Ω (1 per cent of 12 kΩ) gives $0.4693\text{ mA} \times 120\ \Omega = 56$ mV at the output. This is the cause of the lab's remark about equal 12 kΩ resistors: a one-per-cent resistor error produces a much larger offset than a typical transistor mismatch.

**Transistor mismatch.** If the saturation currents differ, $I_{S1} \neq I_{S2}$, then for *equal* collector currents the base-emitter voltages differ by $V_T\ln(I_{S2}/I_{S1})$. That difference behaves as an input offset voltage $V_{os}$: the pair is balanced only if a small input difference $V_{os}$ is applied. A 1 per cent mismatch of $I_S$ gives $V_{os} = 26\ln(1.01) = 0.26$ mV. The differential output that this produces is $V_{os}$ times the *differential-output* gain $R_C/(r_e + R_E)$:

$$
0.26\ \text{mV}\times\frac{12\,000}{55.4 + 470} = 0.26\ \text{mV}\times 22.8 = 5.9\ \text{mV}.
$$

Emitter resistors therefore reduce the offset at the output (they lower the gain), though they do not change the *input-referred* offset due to the $V_{BE}$ mismatch itself. They do, however, add their own resistor mismatch, which is typically small compared with that of $R_C$.

### Temperature and the matched pair

The base-emitter voltage falls by about 2 mV per kelvin at a fixed current. If the two transistors are at different temperatures, the offset changes. A 1 K difference between two discrete transistors 2 cm apart (for instance from a hot resistor nearby) gives a 2 mV offset: eight times the 0.26 mV of the mismatch example. Two transistors on the same chip, as in the LM394, differ in temperature far less, and the same process steps make their saturation currents agree much better. The real values of mismatch and drift are in the datasheet, which you should read before relying on any of the numbers here; what the model tells you is that *matching and thermal contact, not the circuit topology, set the offset* and that this is the entire case for a matched pair. The common-mode and differential gains of the lab table are about the same for the discrete pair and the matched pair in the model of Section 7.3; what differs is the offset column and, in a real circuit, the part of the CMRR that mismatch wrecks.

> **Warning: the model hides mismatch.**
>
> The formulas of Section 7.3 assume identical transistors and resistors. Mismatch adds a common-mode-to-differential conversion that puts a floor under the CMRR of the true differential output. Use the model to predict trends and orders of magnitude, and the measurement to know the actual value.

## 7.6 CMRR in context: the cross-check of the lab table

Experiment 2 closes with the question of which configurations and devices are best for CMRR, gain and low offset (Q 2.3 in the handout). We can now answer it from the model of the preceding sections, using the conditions of the lab (±15 V, $R_C = 12$ kΩ, 470 Ω or zero emitter resistors, tail current about 0.94 mA).

| Tail | $R_E$ | $A_d$ | $A_{cm}$ | CMRR (dB) |
|---|---|---|---|---|
| 15 kΩ resistor | 470 Ω | −11.42 | −0.3931 | 29.3 |
| 15 kΩ resistor | 0 | −110.0 | −0.3993 | 48.8 |
| Mirror, $V_A = 100$ V | 470 Ω | −11.57 | −0.0640 | 45.1 |
| Mirror, $V_A = 100$ V | 0 | −123.4 | −0.0641 | 65.7 |
| Current source, $R_E' = 1$ kΩ | 470 Ω | −11.39 | −0.00203 | 75.0 |
| Current source, $R_E' = 1$ kΩ | 0 | −105.9 | −0.00203 | 94.4 |

What to read from the table:

- Gain: removing the emitter resistors buys about a factor of ten in $A_d$.
- Rejection: the tail dominates. Going from the resistor to a well-built current source buys 46 dB, the same as a factor of 200.
- Linearity and offset: the emitter resistors give the most linear circuit and the smallest offset gain, at the price of gain.
- Devices: the LM394 does not change the first three columns in the model, but should improve the offset column.

The design rule that emerges is the one used in operational amplifiers: a high-gain input stage built from a matched pair with a current-source tail. The op-amp's open-loop gain and its common-mode rejection are then both large.


## 7.7 The complementary emitter follower: pushing and pulling current

### Why one transistor is not enough

An emitter follower (Chapter 4) has a voltage gain of about 1 and a low output resistance, which is exactly what a current booster needs. An NPN follower has one flaw for an audio output: it can only *source* current into the load. When the input falls, the NPN simply turns off, and the load current has to leak away through whatever resistor or current source hangs below the emitter. If that resistor is made small enough to pull the output down quickly into a loudspeaker, it wastes a large current all the time; if it is large, the negative half of the waveform is clipped or distorted.

The cure is to add a second follower that does the opposite job. A PNP follower mirrors the NPN: it can only *sink* current. Put the NPN on top (collector to $+V_{CC}$), the PNP below (collector to $-V_{EE}$), join the two bases and join the two emitters. The load hangs from the joined emitters to ground. This is the **complementary-symmetry** or **push-pull** stage of Figure 1 of Lab 5. Think of two people pulling a rope in alternate directions: one pushes the output up while the other rests, then they swap. (The analogy breaks at the swap: two people can hand over smoothly, whereas two transistors have a gap between them, which is the subject of Section 7.8.)

<!-- visual:f7-5 -->

The figure shows the circuit with the base of both transistors driven together and the load current path for each half-cycle. Look at which transistor carries current when the output is positive, and at the direction of the load current in each case.

### The transfer characteristic of the bare stage

Suppose a base voltage $v_{in}$ drives both bases, with no diodes. An NPN emitter follower needs $v_{BE} \approx +V_\gamma$ to conduct, where $V_\gamma \approx 0.65$ V is the typical turn-on voltage of a silicon junction (we use 0.65 V throughout, 0.6 to 0.7 V in practice). Reasoning one case at a time:

- If $v_{in} > +V_\gamma$, the NPN conducts, the PNP is reverse-biased, and $v_{out} = v_{in} - V_\gamma$.
- If $v_{in} < -V_\gamma$, the PNP conducts, the NPN is reverse-biased, and $v_{out} = v_{in} + V_\gamma$.
- If $|v_{in}| < V_\gamma$, neither conducts (the emitter-base junction of each is below turn-on), the load current is zero and $v_{out} = 0$.

Such an amplifier, with both transistors biased exactly at cut-off, is **Class B**: each transistor conducts for half of the cycle. The third case is a **dead zone** of width $2V_\gamma = 1.3$ V in which the output does not respond at all. The result is **crossover distortion**: the output waveform has a flat notch each time it crosses zero.

> **Worked example 7.4: how much of the cycle is lost?**
>
> Drive the bare Class B stage with $v_{in} = V_p\sin\theta$. The NPN turns on when $V_p\sin\theta = 0.65$ V, at $\theta_1 = \arcsin(0.65/V_p)$, and turns off at $\pi - \theta_1$. Around each zero crossing the output is flat for an angle $2\theta_1$, and there are two zero crossings per cycle, so the fraction of the cycle with no output is $4\theta_1/(2\pi) = (2/\pi)\arcsin(0.65/V_p)$.
>
> For $V_p = 1$ V: $\theta_1 = \arcsin 0.65 = 40.5^\circ$, so the dead fraction is $4(40.5^\circ)/360^\circ = 0.450$: **45 per cent** of the cycle is silent, and the output peak is only $1 - 0.65 = 0.35$ V. For $V_p = 5$ V: $\theta_1 = \arcsin 0.13 = 7.47^\circ$ and the dead fraction is $0.083$, about 8 per cent. Crossover distortion is a *fixed voltage* error of 0.65 V, so it matters least for loud signals and most for quiet ones. That is exactly what the lab note predicts when you listen to music through the unbiased stage: the distortion is strongest at low level and seems to disappear when the level is turned up.

The last sentence of the example has a useful consequence: making the signal bigger can never remove the distortion fully. To push the silent fraction below 1 per cent you would need $(2/\pi)\arcsin(0.65/V_p) = 0.01$, that is $V_p = 0.65/\sin(0.0157) = 41$ V, which exceeds the supply of any small amplifier. The fix has to be in the circuit: Section 7.8.

### Power in one transistor: the lab's 1 W rule

Experiment 1 asks you to keep the dissipation of each output transistor below 1.0 W, counting both the quiescent current and "one-half of the output sine wave" (question 1.2): what is the smallest load resistance that is safe? We derive the general formula. Let the supply be $\pm V_{CC}$, the load $R_L$, and the output $V_p\sin\theta$. Ignore the small emitter resistors for the moment.

The NPN conducts for $0 < \theta < \pi$ and carries $i = (V_p/R_L)\sin\theta$. The average power it takes from the supply is

$$
P_{supply} = \frac{1}{2\pi}\int_0^{\pi} V_{CC}\,\frac{V_p}{R_L}\sin\theta\,d\theta
= \frac{V_{CC}V_p}{2\pi R_L}\,[-\cos\theta]_0^{\pi} = \frac{V_{CC}V_p}{\pi R_L}.
$$

It delivers to the load half of the total average load power $V_p^2/(2R_L)$, that is $V_p^2/(4R_L)$. The rest is heat in the transistor:

$$
P_T = \frac{V_{CC}V_p}{\pi R_L} - \frac{V_p^2}{4R_L}.
$$

$P_T$ is a downward parabola in $V_p$. Setting $dP_T/dV_p = V_{CC}/(\pi R_L) - V_p/(2R_L) = 0$ gives the worst-case amplitude $V_p = 2V_{CC}/\pi \approx 0.64\,V_{CC}$, and substituting back,

$$
P_{T,\max} = \frac{V_{CC}^2}{\pi^2 R_L}.
$$

Two things are worth noticing. The worst dissipation occurs at a *moderate* output (64 per cent of the supply), not at full output, because at full output the transistor spends its time nearly saturated with little voltage across it. And the result scales as $1/R_L$: halving the load doubles the heating.

> **Worked example 7.5: the smallest safe load for the lab amplifier**
>
> The lab supply is $\pm 12$ V. Choose a quiescent current $I_q = 5$ mA (inside the 1 to 10 mA window of the specification). The quiescent dissipation is $V_{CC}I_q = 12\times 0.005 = 0.060$ W per transistor. Requiring $60\text{ mW} + V_{CC}^2/(\pi^2R_L) \le 1.0$ W, which gives $R_L \ge 144/(\pi^2(1 - 0.060)) = 14.59/0.940 = 15.5\ \Omega$.
>
> At this load the worst-case amplitude is $V_p = 2(12)/\pi = 7.64$ V, a peak current of $7.64/15.5 = 0.49$ A. With the lab's 100 Ω resistor the bound is $144/(\pi^2\times 100) = 0.146$ W, nearly seven times below the limit, so the 100 Ω load is safe at any amplitude. Under a direct short circuit there is no safe amplitude at all, which is why the text of the lab warns you to reduce the input when you test with a small resistor.

Adding the quiescent power to the signal-dependent power is a conservative simplification (the two do not peak at the same moment), which suits a safety limit. Because the emitter resistors also dissipate, and because a real 2N2219 is rated in terms of case temperature, 1 W is a conservative design number, not a datasheet maximum.

### Output resistance and why it is not 5.6 Ω

Each output transistor has a small emitter resistor $R_E = 5.6$ Ω (Figure 1 of the lab). Question 1.5 asks why the output impedance of the amplifier is *not* at least 5.6 Ω. The follower's open-loop output resistance is

$$
R_{out,ol} \approx R_E + r_e + \frac{R_s}{\beta+1},
$$

where $r_e = V_T/I_E$ is the transistor's own emitter resistance and $R_s$ the resistance of the driving source (the op-amp output, in series with the diodes). For $I_E = 90$ mA (the peak current into 100 Ω at 9 V), $r_e = 26\text{ mV}/90\text{ mA} = 0.29\ \Omega$; take $R_s = 100\ \Omega$ and $\beta = 100$, so $R_s/(\beta+1) = 0.99\ \Omega$. Then $R_{out,ol} = 5.6 + 0.29 + 0.99 = 6.9\ \Omega$.

But the feedback resistor is connected to the *output node*, after $R_E$. Negative feedback reduces the output resistance by the factor $1 + T$ where $T$ is the loop gain: $R_{out} = R_{out,ol}/(1+T)$. Above a few hertz a single-pole op-amp has open-loop gain $\text{GBW}/(jf)$, so the loop gain is $T = \text{GBW}/(jfG)$: its size is $|T| = \text{GBW}/(fG)$ and its phase is $-90^\circ$. Then $|1+T| = \sqrt{1+|T|^2}$, and the output impedance has magnitude $R_{out,ol}/\sqrt{1+|T|^2}$ (it is inductive, which is why it rises with frequency). With closed-loop gain $G = 10.1$ and an op-amp whose gain-bandwidth product is $5$ MHz (an assumed typical figure for a fast JFET-input op-amp; read the datasheet of the part you use): at 1 kHz $|T| = 495$ and $|R_{out}| = 6.9/495 = 0.014\ \Omega$. At 20 kHz $|T| = 24.8$ and $|R_{out}| = 6.9/24.8 = 0.28\ \Omega$. This is also why the lab says that the output impedance "rises at high frequencies as feedback falls off", and why you must use a very small load resistor to see any difference between open-circuit and loaded voltage: with a 8.2 Ω load the loaded voltage at 1 kHz falls by only $0.014/(8.2 + 0.014) = 0.17$ per cent, compared with 45.6 per cent for the same stage without feedback.

> **Key idea: the complementary follower**
>
> The NPN and PNP followers take turns: the NPN supplies current on positive half-cycles and the PNP sinks it on negative half-cycles. The stage multiplies the current capability of the op-amp by about $\beta$ without changing the voltage gain of 1, so the op-amp can still regulate the output through the feedback resistor. The price is a dead zone of $\pm V_\gamma$ at the crossover, which Section 7.8 removes by biasing.

### Two questions about where the feedback is taken

Question 1.9 of the lab asks you to move the feedback connection from the amplifier output to the op-amp output, and asks which property of the emitter follower allows it. The property is the voltage gain of about 1: an output stage that merely copies its input without gain keeps the closed-loop gain almost unchanged if it is left outside the loop. But everything the follower does wrong (the output resistance, the dead zone, the $V_{BE}$ shifts) is then no longer corrected by feedback. You will see the output resistance increase and the crossover distortion return; this is also the answer to Q 1.10.

Question 1.11 asks what happens if there is no output stage. Then the op-amp itself must supply 90 mA peak into 100 Ω; a general-purpose op-amp limits its output current to a few tens of milliamperes, so the output clips at a fraction of the required swing. The output stage therefore has two functions (Q 1.12, Q 1.13): it multiplies the available current by $\beta$ and it makes the output resistance at the load tiny.

## 7.8 Crossover distortion, diode biasing and Class AB

### The idea: pre-charge the junctions

The dead zone arises because each base-emitter junction must climb 0.65 V before it conducts. If the two bases were *already* separated by $2V_\gamma$ in the quiet state, each transistor would sit just at the edge of conduction and any small input would turn one of them on immediately. Lab 5 does this with two diodes and two resistors: $R_{B1}$ from $+12$ V down to the base of the NPN, the diodes $D_1$ and $D_2$ from the NPN base to the PNP base, and $R_{B2}$ from the PNP base down to $-12$ V. The resistors push a bias current $I_D$ through the diode string. The voltage across the two diodes is about $2V_D = 1.3$ V, just enough to set both base-emitter junctions near turn-on.

<!-- visual:f7-6 -->

The figure plots the transfer characteristic $v_{out}$ against $v_{in}$ for three cases: no bias (Class B, with the dead zone), bias that leaves a small quiescent current (Class AB), and bias so large that both transistors always conduct (Class A). The steep, straight line through the origin for the Class AB case is what the diodes buy. Note that this line lies somewhat below the ideal $v_{out} = v_{in}$ line: the conducting transistors' own emitter resistance $r_e$ and the emitter resistors act as a series resistance in front of the load, so the slope is slightly less than 1.

The op-amp is connected to the *bottom* of the diode string (the PNP base). The diodes have a small incremental resistance, so the AC signal passes through them to the NPN base almost unchanged: both bases move together, separated by a steady 1.3 V. This also answers Q 1.1 of the lab.

### How much bias current flows?

Call the diode current $I_D$, the quiescent current in each output transistor $I_q$, and the saturation-current ratio of the output transistor to the diode $k = I_{S,out}/I_{S,diode}$. A transistor larger than the diode has a larger $I_S$ and carries more current at the same junction voltage; $k$ is what makes the quiescent current a multiple of $I_D$. The bias voltage is shared by the two diodes on one side and by two base-emitter junctions and two emitter resistors on the other. By symmetry each half gives one equation (one diode drop against one base-emitter drop plus one $R_E$ drop):

$$
V_T\ln\frac{I_D}{I_{S,d}} = V_T\ln\frac{I_q}{I_{S,out}} + I_qR_E
\quad\Longrightarrow\quad
I_q = kI_D\,e^{-I_qR_E/V_T}.
$$

The first form comes from $v = V_T\ln(I/I_S)$ for each junction. With $R_E = 0$ the quiescent current is simply $kI_D$: a number that depends on an area ratio and on temperature. With $R_E \ne 0$ the equation is transcendental (the unknown $I_q$ is on both sides); it can be solved numerically by iteration, and it shows that $R_E$ *compresses* the dependence on $k$.

> **Worked example 7.6: quiescent current of the lab stage**
>
> With $R_{B1} = R_{B2} = 4.7$ kΩ, supplies $\pm 12$ V and two diode drops of 0.65 V: $I_D = (24 - 1.3)/(2\times 4700) = 2.415$ mA. With $R_E = 5.6\ \Omega$ and $V_T = 26$ mV, solve $I_q = k(2.415\text{ mA})\,e^{-I_q(5.6)/0.026}$ for several area ratios (the true $k$ is not given in the lab; it depends on the devices):
>
> | $k$ | 1 | 2 | 4 | 10 |
> |---|---|---|---|---|
> | $I_q$ (mA) | 1.68 | 2.70 | 4.04 | 6.26 |
>
> A factor of 10 in $k$ changes $I_q$ by only a factor of 3.7, and for all four cases the current lies in the 1 to 10 mA window of the specification. With $k = 4$ the drop across each $R_E$ is $4.04\text{ mA}\times 5.6\ \Omega = 22.6$ mV, which is also how the lab asks you to measure the bias current.
>
> Changing $R_{B1}$ and $R_{B2}$ to 10 kΩ lowers the diode current to $(22.7)/(20\text{ k}) = 1.135$ mA and, for $k = 4$, the quiescent current to 2.60 mA. This is the answer to Q 1.6: the resistors set $I_D$, and $I_q$ follows $I_D$ through the device ratio $k$, compressed by the emitter resistors.

The lab's instruction "increase both resistors to the next standard value until the bias current is below 10 mA" uses this monotonic dependence. It also gives a limit in the other direction: the diode current must stay larger than the peak base current that the resistors have to supply on large signals, otherwise one half-cycle clips. With a peak load current of 90 mA and $\beta = 100$ the base current is 0.9 mA, smaller than 2.4 mA but not by a wide margin at 10 kΩ (1.1 mA).

### Thermal stability: why the lab warns you about heat

The base-emitter voltage of a silicon transistor falls by about 2 mV per kelvin at fixed current. If the output transistors heat up (because they dissipate power) while the diodes stay cool, each $V_{BE}$ drops and the quiescent current rises. In the equation above a temperature rise $\Delta T$ of the output transistors changes it to

$$
I_q = kI_D\exp\!\left(\frac{(2\text{ mV/K})\,\Delta T - I_qR_E}{V_T}\right).
$$

Without $R_E$ the current grows by the factor $e^{2\Delta T/26}$ for $\Delta T$ in kelvin: a factor of 4.7 for 20 K. More heat means more current, more heat: this positive feedback is called **thermal runaway** and can destroy the transistors. Here is what happens in the lab circuit ($k = 4$, $R_B = 4.7$ kΩ):

| $\Delta T$ (K) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| $I_q$ with $R_E = 5.6\ \Omega$ (mA) | 4.0 | 5.9 | 8.0 | 10.4 |
| $I_q$ with $R_E = 0$ (mA) | 9.7 | 20.8 | 45.0 | 97.1 |

The emitter resistors are therefore the answer to Q 1.4: they introduce local negative feedback that turns an exponential dependence into a tame one. The lab also says that the bias current will be higher after the transistors have been heated by amplifying a signal, and that you must wait for them to cool before measuring the quiescent current. The table shows this quantitatively. The remaining fix, mechanical rather than electrical, is thermal contact: mounting the bias diodes (or a transistor that plays their role) on the same heat sink as the output transistors so that they heat up together. In the breadboarded lab circuit the diodes are not attached to the output devices, so the emitter resistors are the only protection, and the handout's advice (keep the bias low, let the devices cool, measure again) is the practical policy.

### What the feedback does for the crossover distortion

Even a well-biased stage has a slight kink near zero because the two junctions do not conduct the same current at the same voltage. The op-amp's feedback loop works against that kink: the loop gain, of size $|T| = \text{GBW}/(fG)$, divides any error by about $|1+T|$. If the dead-zone error referred to the drive is about 1.3 V (no diodes, Q 1.14), the error that survives at the output at 1 kHz is about $1.3/495 = 2.6$ mV, and at 20 kHz about $1.3/24.8 = 52$ mV (a rough order-of-magnitude estimate, since the error is not a sine wave at the signal frequency); the loop does the work only if it has gain left. This explains three of the lab observations together:

- With bias and feedback from the amplifier output, triangle waves at 1 kHz and 10 kHz look clean (Q 1.7): the bias removes the dead zone and the feedback squeezes the remainder.
- If the feedback is taken from the op-amp output instead, the output stage is outside the loop and its distortion is not corrected (Q 1.10).
- If the diodes are removed but the feedback is kept (step 4), the op-amp has to jump across a 1.3 V gap at every zero crossing, which takes time, because the op-amp slews at a finite rate. The result is a crossover glitch; the louder the music, the smaller the glitch relative to the signal (Q 1.14).

### Class AB and the swing question

Step 5 of the lab moves the op-amp output from the PNP base to the midpoint of the diodes. The question is why the swing changes (Q 1.15). Suppose the op-amp output can swing to $\pm V_{op}$. With the original connection the NPN base sits two diodes above the op-amp output, and its emitter is a further $V_\gamma$ lower. So on positive peaks $v_{out} = V_{op} + 0.65 - |I| R_E$: the NPN base is $2V_\gamma = 1.3$ V above the op-amp output and the emitter $V_\gamma$ below the base. On negative peaks the PNP base is at the op-amp output and the emitter one junction above it, so $|v_{out}| = V_{op} - 0.65 - |I|R_E$. The swing is therefore *asymmetric*: the positive peak reaches $2V_\gamma = 1.3$ V further than the negative one, and a clean symmetrical sine is limited by the smaller side.

With the op-amp at the diode midpoint each base is only one diode from the op-amp output, and the two junction drops cancel at both peaks: $|v_{out}| = V_{op} - |I|R_E$ on both sides. Using $V_{op} = 10.5$ V (an assumption: 1.5 V of headroom on $\pm 12$ V rails) and $R_E = 5.6\ \Omega$ with $R_L = 100\ \Omega$: the clean peak is $V_p = (10.5 - 0.65)/(1 + 5.6/100) = 9.33$ V in the original connection and $V_p = 10.5/1.056 = 9.94$ V with the midpoint connection. The clean peak-to-peak swing rises from 18.7 V to 19.9 V. The specification of 18 V peak-to-peak into 100 Ω is met in both cases, but with little margin in the first.

## 7.9 Amplifier classes and efficiency

### Conduction angle defines the class

The **class** of an amplifier tells how long each output device conducts during one cycle of a sine wave, expressed as the **conduction angle**:

| Class | Conduction angle | Quiescent current | Typical use |
|---|---|---|---|
| A | $360^\circ$ | large, more than the peak load current | low-distortion small signals |
| AB | between $180^\circ$ and $360^\circ$ | small (1 to 10 mA in the lab) | audio power stages |
| B | $180^\circ$ | zero | power stages where distortion is not critical |
| C | less than $180^\circ$ | none (biased below cut-off) | tuned radio-frequency amplifiers |

Class C distortion is so severe that the output is a burst of pulses; it only works when a tuned circuit at the output restores the sine wave, which is why it is used in radio transmitters. Beyond the course: Class D amplifiers switch the output devices fully on and off at a high rate and filter the pulses, reaching very high efficiency; they are not covered by the lab.

### Efficiency

**Efficiency** is the ratio of the average power delivered to the load to the average power taken from the supply: $\eta = P_{out}/P_{supply}$. The rest is turned into heat, so $\eta$ also tells how big the heat sink has to be.

**Class B.** For an output $V_p\sin\theta$ the load power is $P_{out} = V_p^2/(2R_L)$. Each of the two supplies delivers the half-sine current calculated in Section 7.7, so the total supply power is $P_{supply} = 2V_{CC}V_p/(\pi R_L)$. Dividing:

$$
\eta_B = \frac{V_p^2/(2R_L)}{2V_{CC}V_p/(\pi R_L)} = \frac{\pi}{4}\,\frac{V_p}{V_{CC}}.
$$

The efficiency grows linearly with the output amplitude and reaches its maximum $\pi/4 = 78.5$ per cent at $V_p = V_{CC}$ (the limit cannot be reached in practice, because the transistors need a volt or more across them).

**Class A.** Take the same follower biased by a current source that pulls a constant current $I_q$ from the output to the negative supply. To deliver a peak current $V_p/R_L$ without cutting off, $I_q \ge V_p/R_L$, and the supply delivers a constant current $I_q$ from a voltage $2V_{CC}$ whatever the signal: $P_{supply} = 2V_{CC}I_q \ge 2V_{CC}V_p/R_L$. Then

$$
\eta_A \le \frac{V_p^2/(2R_L)}{2V_{CC}V_p/R_L} = \frac{1}{4}\,\frac{V_p}{V_{CC}} \le 25\%.
$$

The Class A follower wastes at least three-quarters of the supply power, *even at full signal*, and all of it when there is no signal.

**Class AB.** With the bias of Section 7.8 the two collector currents obey $i_N - i_P = i_L$ (the load current) and, because the two base-emitter voltages add up to a constant, $i_Ni_P = I_q^2$ (the exponential law: $i_N = I_qe^{x/V_T}$ and $i_P = I_qe^{-x/V_T}$ for the same junction voltage offset $x$, ignoring the emitter resistors). Then $(i_N + i_P)^2 = (i_N - i_P)^2 + 4i_Ni_P = i_L^2 + 4I_q^2$, so the current taken from the two supplies is $\sqrt{i_L^2 + 4I_q^2}$ and $P_{supply} = V_{CC}\langle\sqrt{i_L^2 + 4I_q^2}\rangle$, the average over a cycle. For $I_q = 0$ this is $V_{CC}\langle|i_L|\rangle = 2V_{CC}V_p/(\pi R_L)$, the Class B result; for $I_q \gg V_p/R_L$ it is the constant $2V_{CC}I_q$ of Class A.

> **Worked example 7.7: the lab amplifier at full swing**
>
> Take $V_{CC} = 12$ V, $R_L = 100\ \Omega$ and $V_p = 9$ V (18 V peak to peak).
>
> - Load power: $P_{out} = 81/200 = 0.405$ W.
> - Class B supply power: $2(12)(9)/(\pi\cdot 100) = 0.6875$ W, so $\eta_B = 58.9$ per cent (which equals $(\pi/4)(9/12)$).
> - Class AB with $I_q = 5$ mA: at zero signal the stage draws $2(12)(0.005) = 0.12$ W. At full swing the extra is much smaller, because the conducting transistor carries the load current and the other is nearly off. The exact average $V_{CC}\langle\sqrt{i_L^2 + 4I_q^2}\rangle$ (derived above) is $P_{supply} = 0.705$ W, so $\eta = 57.5$ per cent and each transistor dissipates $(0.705 - 0.405)/2 = 0.150$ W.
> - Class A with $I_q = 90$ mA would draw $2(12)(0.09) = 2.16$ W: $\eta = 18.75$ per cent, and 1.76 W would be heat, with the output transistor dissipating 1.08 W at zero signal.
>
> For listening at a low level the comparison is far more striking: at $V_p = 0.9$ V the Class B supply power is 0.069 W but the Class A stage still draws 2.16 W.

<!-- visual:f7-7 -->

The figure draws the efficiency against $V_p/V_{CC}$: a straight line reaching 78.5 per cent for Class B, a line that reaches only 25 per cent for Class A, and the Class AB curve lying just below Class B with an offset at low amplitude due to the quiescent current. The plot of *heat per transistor* against amplitude shows the parabola of Section 7.7 with its maximum at $V_p = 0.64V_{CC}$.

The trade-off is among efficiency, distortion and complexity: Class A has the lowest distortion, Class B the best efficiency, and Class AB is the compromise in which the diodes of Section 7.8 remove the dead zone at the cost of a few milliamperes of standing current.

The next interactive lets you see the whole story on one screen.

<!-- visual:i7-2 -->

Move the quiescent-current slider from zero to large values and watch the waveform change from a Class B output with a notch at the zero crossings, through Class AB, to a Class A output that follows the sine exactly, while the efficiency readout falls. Then raise the loop gain to see the feedback hide the notch.

## 7.10 Designing and testing the audio power amplifier

### From specifications to component values

Experiment 1 of Lab 5 is a design exercise. You are given a circuit (Figure 1 of the lab: an op-amp followed by the biased complementary output stage of Section 7.8, with a feedback resistor from the amplifier output to the op-amp input) and a list of specifications. The task is to choose the rest. The specifications and what each one controls:

| Specification | Value | What it constrains |
|---|---|---|
| Low-frequency $-3$ dB point | 5 Hz or less | input coupling capacitor |
| Input impedance | 20 kΩ or more | input bias resistor |
| Output offset voltage | below 50 mV | op-amp type, input resistor, DC gain |
| High-frequency $-3$ dB point | 25 kHz or more | op-amp gain-bandwidth product |
| Mid-band gain at 1 kHz | +20 dB | feedback resistors |
| Quiescent current | 1 to 10 mA | $R_{B1}$, $R_{B2}$ (Section 7.8) |
| Swing | 18 V peak to peak into 100 Ω | supply, headroom, output stage |
| Slew rate | no visible slewing, 5 Hz to 20 kHz, full output | op-amp slew rate |

<!-- visual:f7-8 -->

The figure draws the amplifier as a block diagram with the value of each quantity marked next to the component that controls it, and the feedback path from the output node. Follow the signal from the input capacitor through the op-amp to the bases of the output transistors and back through the feedback resistor.

**Gain.** A non-inverting amplifier has gain $G = 1 + R_F/R_1$ (Chapter 8 treats the op-amp rules in detail; here we only need the result). For 20 dB we need $G = 10$. Choose $R_1 = 1.0$ kΩ and the 5 per cent value $R_F = 9.1$ kΩ: $G = 10.1$, which is $20\log_{10}(10.1) = 20.09$ dB.

**Input.** Let the non-inverting input be biased to ground through $R_{in} = 47$ kΩ, which also sets the input impedance seen by the preamplifier (the op-amp's own input resistance is far larger). A series capacitor $C_{in}$ forms a high-pass filter with corner $f_L = 1/(2\pi R_{in}C_{in})$. For $f_L \le 5$ Hz we need $C_{in} \ge 1/(2\pi\cdot 5\cdot 47\,000) = 0.677\ \mu$F. Choose $1\ \mu$F: $f_L = 3.39$ Hz.

**High-frequency limit.** The closed-loop bandwidth of a non-inverting amplifier is approximately GBW$/G$. For 25 kHz we need GBW $\ge 10.1\times 25$ kHz $= 253$ kHz. A JFET-input op-amp of the type used in the lab has a gain-bandwidth product of several megahertz; we assume 5 MHz, which gives a closed-loop bandwidth of $5\text{ MHz}/10.1 = 495$ kHz, twenty times the requirement. The extra bandwidth is not wasted: it is the loop gain that reduces distortion and output resistance in Sections 7.7 and 7.8.

**Slew rate.** A sine of amplitude $V_p$ and frequency $f$ changes at most at $2\pi fV_p$ volts per second. For $V_p = 9$ V at 20 kHz: $2\pi\times 20\,000\times 9 = 1.13\times 10^6$ V/s $= 1.13$ V/µs. The op-amp must slew faster than that; we assume 12 V/µs (typical of a fast JFET-input part; check the datasheet), ten times more than needed.

**Offset and input impedance: question 1.3.** The specification asks for an input impedance of at least 20 kΩ and for an output offset below 50 mV. The two conflict. A large $R_{in}$ gives a high input impedance, but the op-amp's input bias current $I_B$ flows through it and creates a DC voltage $I_BR_{in}$ at the non-inverting input; with no capacitor in series with $R_1$, the DC gain is $G = 10.1$, so the output offset is $G(V_{os} + I_BR_{in})$. Take two different op-amps:

- *Bipolar input*, assumed $I_B = 80$ nA and $V_{os} = 3$ mV: $10.1\times(3\text{ mV} + 80\text{ nA}\times 47\text{ k}\Omega) = 10.1\times 6.76\text{ mV} = 68$ mV. The specification fails.
- *JFET input*, assumed $I_B = 30$ pA and $V_{os} = 3$ mV: $10.1\times(3\text{ mV} + 1.4\ \mu\text{V}) = 30.3$ mV. The specification is met, and the offset is almost entirely the op-amp's own $V_{os}$.

(These input currents and offset voltages are typical orders of magnitude, not datasheet values.) A second remedy is to make the DC gain 1 by putting a capacitor $C_1$ in series with $R_1$; then the offset is just $V_{os} + I_BR_{in} = 6.8$ mV for the bipolar op-amp. The price is a second low-frequency corner at $1/(2\pi R_1C_1)$: for 5 Hz and $R_1 = 1$ kΩ, $C_1 = 32\ \mu$F. Question 2 of Quiz 2 (Section 7.12) uses exactly this trick.

**Output swing.** For $V_p = 9$ V into 100 Ω the peak current is 90 mA, and the drop across each $R_E = 5.6\ \Omega$ is $0.090\times 5.6 = 0.50$ V. With the op-amp on the PNP base, on the positive peak it must reach $9 + 0.50 + 0.65 - 1.3 = 8.85$ V, and on the negative peak $-(9 + 0.50 + 0.65) = -10.15$ V. So the negative peak needs 1.85 V of headroom from the $-12$ V supply: a bipolar op-amp that only reaches within 2 V of a rail would clip at the negative peak, and that is why the lab suggests choosing the op-amp carefully ("choose your components wisely").

**Base current.** The biggest base current in the output stage is the 90 mA peak divided by $\beta$; with $\beta = 100$ this is 0.9 mA. Section 7.8 showed that the diode current $I_D$ must remain comfortably above this, which bounds how large $R_{B1}$ and $R_{B2}$ may be made. At 4.7 kΩ, $I_D = 2.4$ mA; at 10 kΩ it is 1.1 mA.

> **Worked example 7.8: what the square waves say**
>
> *Low frequency.* A 10 Hz square wave has half-period 50 ms. The input high-pass filter has time constant $R_{in}C_{in} = 47\text{ k}\times 1\ \mu\text{F} = 47$ ms. An isolated step decays to $e^{-50/47} = 0.345$ of its initial height over a half-period: the flat top of the square wave becomes a steep droop. At 1 kHz the half-period is 0.5 ms and the decay is $e^{-0.5/47} = 0.989$, a droop of 1.1 per cent, invisible on most scopes. This is the answer to Q 1.8 for low frequencies: the waveform differs because the amplifier is AC-coupled at the input.
>
> *High frequency.* A 10 kHz square wave of 18 V peak to peak has edges of 18 V. At 12 V/µs the op-amp needs $18/12 = 1.5$ µs to traverse them, compared with a half-period of 50 µs. The bandwidth limit alone would give a rise time of $0.35/f_H = 0.35/495\text{ kHz} = 0.71\ \mu$s; since slewing takes longer, the output edges are straight-line ramps rather than exponentials. The rounding of the corners of a fast square wave is therefore a slew-rate effect at full output and a bandwidth effect at small output.

### Measuring the input and output resistance

The lab asks for measurements of input and output resistance at 1 kHz. For the input, place a variable resistor in series with the source and turn it up until the signal at the amplifier input falls to half (−6 dB); at that point the series resistance equals the input resistance (a voltage divider with equal resistors). With our design that is 47 kΩ. For the output, measure the unloaded output voltage and then the voltage with a small load, and use the divider $v_{loaded} = v_{open}R_L/(R_L + R_{out})$, so that $R_{out} = R_L(v_{open}/v_{loaded} - 1)$. From Section 7.7, $R_{out} = 0.014\ \Omega$ at 1 kHz, so with an 8.2 Ω load an open-circuit reading of 1.000 V falls only to $1.000\times 8.2/(8.2 + 0.014) = 0.9983$ V. A meter with four digits is needed to resolve this, which is why the handout recommends the DMM over the oscilloscope, and why the load has to be small.

### The handout's questions in one place

The handout's questions map to the preceding sections:

| Question | Where answered |
|---|---|
| 1.1 How do the diodes and resistors work | 7.8 |
| 1.2 Smallest load for 1 W | 7.7, Worked example 7.5 |
| 1.3 Input impedance against offset | 7.10 |
| 1.4 Function of $R_E$ | 7.8 (thermal stability) |
| 1.5 Why the output impedance is not 5.6 Ω | 7.7 |
| 1.6 How $R_B$ sets the bias | 7.8, Worked example 7.6 |
| 1.7 Low distortion of triangle waves | 7.8 |
| 1.8 Square-wave differences | 7.10, Worked example 7.8 |
| 1.9, 1.10 Feedback from the op-amp output | 7.7, 7.8 |
| 1.11 to 1.13 Role of the output stage | 7.7 |
| 1.14 Removing the diodes | 7.8 |
| 1.15 Op-amp at the diode midpoint | 7.8 |

## 7.11 Upgrading the output stage: compound pairs

### The problem with power devices

Lab 6, Experiment 5 (optional, for extra credit) asks for a better output stage that can drive an 8 Ω load. The load current doubles or triples and the small 2N2219 and 2N2905 can no longer carry it. The handout substitutes TO-220 power transistors, which can handle several amperes, but power transistors have low current gain. At a peak load current of 0.5 A a device with $\beta = 40$ (an assumed figure; it varies widely between parts) needs a peak base current of 0.5/40 = 12.5 mA, far more than an op-amp output or the $R_B$ resistors can supply. The remedy is to put a small driver transistor in front of the power transistor so that the two act as one transistor with a very high current gain: a **compound pair**.

### Two ways to connect them

In a **Darlington pair** both transistors are of the same polarity; the emitter of the driver is connected to the base of the output device. In a **complementary feedback pair** (Sziklai pair, after its inventor), the driver and the power device have opposite polarity: the driver's collector feeds the base of the power device, and the power device's collector returns to the driver's emitter. Lab 6 draws the second kind: an NPN driver (2N2219) with a PNP power device (D45H8) forms a composite that behaves as one NPN transistor on the top half, and a PNP driver (2N2905) with an NPN power device (D44H8) forms a composite PNP on the bottom half.

The figure shows both connections side by side, with the base-emitter path of each marked, so that you can count the junction drops for yourself.

<!-- visual:f7-9 -->

For either connection the current gain is large. Let the driver have gain $\beta_1$ and the power device $\beta_2$. A base current $I_B$ into the driver gives the driver a collector current $\beta_1I_B$ and an emitter current $(\beta_1+1)I_B$. In the Darlington pair the emitter current of the driver becomes the base current of the power device, which produces $\beta_2(\beta_1+1)I_B$. The total current is

$$
I_C = \beta_1I_B + \beta_2(\beta_1+1)I_B = (\beta_1 + \beta_2 + \beta_1\beta_2)\,I_B \approx \beta_1\beta_2I_B.
$$

The Sziklai pair has the same product, $\beta_{total} \approx \beta_1\beta_2$, by an analogous argument (the driver's collector current is the base current of the power device, and the power device's collector current is added to the driver's emitter current).

The two connections differ in the **base-emitter drop**. The Darlington needs two junction drops between the composite base and emitter ($\approx 1.3$ V). In the Sziklai pair the composite base-emitter voltage is that of the driver alone ($\approx 0.65$ V), because the power device's base-emitter junction is fed by the driver's collector current and is not in series with the input loop: the input sees only the driver's junction. This is why the push-pull circuit of Lab 6 can keep the same two diodes of Lab 5: with Sziklai halves each side needs one junction drop, as before. A Darlington output stage would need four diodes in the bias string.

> **Worked example 7.9: base current with and without a compound pair**
>
> Load current 0.5 A (the limit the handout mentions for the adjustable supplies). Assume $\beta_1 = 100$ for the driver and $\beta_2 = 40$ for the power device.
>
> - Single power device: $I_B = 0.5/40 = 12.5$ mA.
> - Compound pair: $\beta_{total} = 100 + 40 + 100\times 40 = 4140$, so $I_B = 0.5/4140 = 0.121$ mA.
>
> The base current required from the bias network and the op-amp has fallen by a factor of 103. This answers Q 5.1: $R_{B1}$ and $R_{B2}$ may be increased because each now has only about a hundredth of the current to deliver at the signal peaks. The quiescent diode current can therefore be smaller, with less waste.

### Power at 8 Ω

With $V_{CC} = 12$ V and $R_L = 8\ \Omega$, Section 7.7 gives a worst-case dissipation per power device of $V_{CC}^2/(\pi^2R_L) = 144/(\pi^2\cdot 8) = 1.82$ W, reached at $V_p = 7.64$ V and a peak current of 0.95 A. For a TO-220 in free air, with a typical thermal resistance of around 60 K/W (an assumed figure; read the datasheet), 1.82 W would raise the junction by about 110 K above ambient: too hot for safety. The handout itself tells you to "calculate the power handling capacity needed" for the resistor, and the devices need a heat sink too. The load resistor must dissipate $V_p^2/(2R_L) = 64/16 = 4$ W at $V_p = 8$ V.

### The bias rheostat

The handout adds a 1 kΩ potentiometer as a rheostat across the bias diodes. The rheostat carries part of the bias current and leaves the diodes with less, which lowers their forward voltage; the handout says the pot works by "stealing" current. Suppose the diodes carry 2.415 mA and the rheostat is set so that it takes 1.30 mA (1.3 V across 1 kΩ). The diode current falls to 1.115 mA, and each diode's voltage falls by $V_T\ln(2.415/1.115) = 20.1$ mV, a total of 40.2 mV. Since the bias voltage drives two junctions, the quiescent current changes by about $e^{-40.2/52} = 0.46$: a 1.3 mA setting of the rheostat cuts the quiescent current approximately in half (ignoring the emitter resistors, whose effect is a reduction of the sensitivity). A rheostat is therefore a fine trim for the bias, which is its purpose in the handout.

## 7.12 Quiz 2: a power amplifier on a shared supply bus

Problem 2 of Quiz 2 examines a power amplifier with a transistor preamplifier stage in front of it. The transistor has $I_C = 1$ mA, $\beta = 200$, $r_\pi = 5$ kΩ, $g_m = 40$ mS and $V_{BE} = 0.6$ V, and the circuit is described in the quiz by its schematic. The extracted schematic is partly ambiguous, so this is our reading of it, and the answers below depend on it. The transistor is a common-emitter stage with a 130 kΩ resistor from the supply point D to the base, a 13 kΩ resistor from the base to ground, a 7.5 kΩ collector load to D and a 750 Ω emitter resistor bypassed by a capacitor. The source, of resistance $R_s = 10$ kΩ, enters through a coupling capacitor. Node C, the collector, drives the non-inverting input of a power amplifier built like the one in Lab 5: an op-amp with a 100 kΩ feedback resistor and a 10 kΩ resistor to ground in series with a capacitor, followed by the class B stage and an output capacitor that couples to the load. The supply reaches the circuit through a 0.1 Ω resistance (a long wire) at point D. In the quiz the capacitors are labelled BFC1 to BFC5; BFC4 is the capacitor in series with the 10 kΩ resistor, and BFC5 the output coupling capacitor.

### The DC questions (2a to 2d)

*2a.* With $I_C = 1$ mA the collector voltage is $15 - 7.5\text{ k}\times 1\text{ mA} = 7.5$ V (the op-amp input draws no current). *2b.* At DC the capacitor in series with the 10 kΩ resistor is an open circuit, so the feedback network has no path to ground and the DC gain of the non-inverting amplifier is $1 + 100\text{ k}/\infty = 1$. The DC output is the same 7.5 V. *2c.* The DC gain is 1. *2d.* The terminal of the output capacitor on the amplifier side is at 7.5 V; the capacitor blocks this DC from the load. (As a consistency check, the bias divider gives a base voltage of $15\times 13/143 = 1.364$ V less the drop of 5 µA through the 11.8 kΩ Thevenin resistance, or 1.30 V, and an emitter current of $(1.30 - 0.6)/0.75\text{ k} = 0.94$ mA, within 6 per cent of the quiz's 1 mA; we use the quiz's figure.)

### The AC questions (2e to 2k)

*2e.* At mid-band the capacitor is a short and the gain is $1 + 100/10 = 11$. *2f.* The part responsible for the difference between the DC gain of 1 and the AC gain of 11 is BFC4, the capacitor in series with the 10 kΩ resistor. *2g.* A peak current of 1 A through 0.1 Ω drops 0.1 V. *2h.* A decoupling capacitor across the supply (a large electrolytic from D to ground, close to the preamplifier) holds D steady: the current pulses of the output stage then flow through the capacitor rather than through the wire resistance to the preamplifier.

*2i.* The feedback network's gain is $H(j\omega) = 1 + R_F/(R_1 + 1/j\omega C)$, which can be written

$$
H(j\omega) = \frac{1 + j\omega C(R_1 + R_F)}{1 + j\omega CR_1}.
$$

It has a pole at $f_p = 1/(2\pi R_1C)$ and a zero at $f_z = 1/(2\pi(R_1+R_F)C)$, eleven times lower. Between them the gain rises from 1 to 11. For a $-3$ dB point at 10 Hz the approximate answer is $C = 1/(2\pi\times 10\times 10\text{ k}\Omega) = 1.59\ \mu$F. The exact condition $|H| = 11/\sqrt{2}$ at 10 Hz gives $C = 1.578\ \mu$F: the approximation is within 1 per cent, because the zero is a decade below.

*2j.* Below the zero frequency the capacitor is an open circuit: the gain cannot fall below 1 because the op-amp then acts as a unity-gain follower. The zero is at $f_z = 1/(2\pi\times 110\text{ k}\times 1.59\ \mu\text{F}) = 0.91$ Hz. Below about 1 Hz the gain levels off at 1, or 0 dB, against 20.8 dB above 10 Hz. *2k.* With an 8 Ω load, the output capacitor and the load form a high-pass filter; $C = 1/(2\pi\times 10\times 8) = 1.99$ mF, in practice a 2200 µF capacitor, which gives a corner of 9.04 Hz.

### Coupled supply noise (2l)

Suppose the load current draws $i_L$ from the supply at D. Then D dips by $0.1\,i_L$: the voltage $v_n$ at D is a *copy of the output current with negative sign*. The quiz asks how much of $v_n$ reaches node C. Turn the source off (a short circuit), remove BFC2 (a short at 1 kHz), and ground the emitter (the bypass). The noise enters at two places, both at D: the top of the 130 kΩ and the top of the 7.5 kΩ.

*Through the base.* The base node sees 13 kΩ, the 10 kΩ source resistance and $r_\pi = 5$ kΩ all to ground: $r_b = 13\parallel 10\parallel 5 = 2.653$ kΩ. The noise at the base is $v_\pi = v_nr_b/(130\text{ k} + r_b) = 0.0200\,v_n$, and the collector current $g_mv_\pi = 0.04\times 0.0200\,v_n = 0.80$ mA per volt of $v_n$ flows down through the transistor, pulling the collector *down*.

*At the collector.* The 7.5 kΩ connects D directly to C, and the op-amp input draws nothing, so $(v_n - v_c)/7.5\text{ k}\Omega = g_mv_\pi$. Therefore

$$
v_c = v_n - 7.5\text{ k}\Omega\times g_mv_\pi = v_n\,(1 - 7500\times 0.04\times 0.0200) = v_n(1 - 6.00) = -5.0\,v_n.
$$

The direct path contributes $+1\,v_n$ and the amplified path $-6.0\,v_n$. The noise at node C is five times the noise at D and *inverted*. For a 1 A peak load current, $v_n = 0.1$ V and the noise at C is 0.5 V peak.

*Phase.* Relative to $v_n$ the noise at C is inverted. The supply dip is itself an inverted copy of the output current: on positive output half-cycles current flows out of the supply at D, so $v_n = -0.1\,i_L$, and $v_c = -5v_n = +0.5\,i_L$. This has the same sign as the output, and as the wanted signal at C, which is itself the inverted source signal. So the unwanted signal at the non-inverting input is in phase with the amplified signal already there (and therefore out of phase with the source voltage, exactly as the wanted signal at C is). The noise adds to the signal: **positive feedback**. Estimating the loop gain with the 8 Ω load of question 2k: the output $v_o$ gives $i_L = v_o/8$, so $v_n = -0.0125\,v_o$, so $v_c = +0.0625\,v_o$, so the op-amp (gain 11) multiplies it to $0.6875\,v_o$. The loop gain is 0.69: below 1, so the circuit does not oscillate, but it amplifies the signal by $1/(1 - 0.69) = 3.2$ at mid frequencies and becomes unstable if the loop gain reaches 1. (Beyond the course: this estimate assumes a full sine of current on the positive supply and ignores the other half of the class B stage; it shows the mechanism, not a precise prediction.)

The cure is the decoupling capacitor of question 2h, and separate supply and return wiring for the preamplifier and the output stage.

## 7.13 Exercises

1. **(Concept)** The inputs of a differential amplifier are $v_{in+} = 5.2$ mV and $v_{in-} = 5.0$ mV. (a) Find $v_d$ and $v_{cm}$. (b) The amplifier has $A_d = 40$ and CMRR = 60 dB. Find $A_{cm}$ and the output, and the fraction of the output that comes from the common-mode input.
2. **(Computation)** A long-tailed pair with $\alpha \approx 1$ has a tail current of 2 mA and $V_T = 26$ mV. (a) Find $I_{C1}$ and $I_{C2}$ for $v_d = 15$ mV. (b) What differential input makes the collector-current difference $I_{C1}-I_{C2}$ equal to 90 per cent of the tail current?
3. **(Computation)** A pair has $R_C = 10$ kΩ, $R_E = 220\ \Omega$, a 22 kΩ resistor as the tail and supplies of $\pm 12$ V. Find $I_X$, $I_E$, the collector voltage, $r_e$, $A_d$, $A_{cm}$ and the CMRR in dB (output from one collector).
4. **(Proof)** Derive $A_{cm} = -R_C/(r_e + R_E + 2R_x)$ using the half-circuit argument, and show that $\text{CMRR} = 1/2 + R_x/(r_e+R_E)$. Evaluate it for the circuit of Exercise 3 and compare with the value found there.
5. **(Computation)** A mirror has a reference current of 1 mA and $\beta = 100$. (a) Find the output current when $V_{CE}$ of both transistors is equal. (b) The output transistor has $V_{CE} = 9$ V, the reference $V_{CE} = 0.7$ V, and $V_A = 80$ V. Find the output current and $r_o$.
6. **(Computation)** A transistor current source has base divider 15 kΩ to $-12$ V and 75 kΩ to ground, an emitter resistor of 1.2 kΩ and $V_{BE} = 0.7$ V. (a) Find the current with an ideal (stiff) base. (b) Find it when $\beta = 150$, with the base driven through the Thevenin resistance of the divider. By what per cent has it changed?
7. **(Computation)** In the pair of Section 7.3 ($I_E = 0.4693$ mA, $r_e = 55.4\ \Omega$, $R_E = 470\ \Omega$, $R_C = 12$ kΩ) the saturation currents differ by 3 per cent. (a) Find the input offset voltage. (b) Find the offset at the differential output that it causes. (c) Compare it with the offset produced by a 0.5 per cent mismatch ($60\ \Omega$) of the collector resistors.
8. **(Computation)** A Class B stage without bias has turn-on voltage 0.6 V. (a) What fraction of the cycle is dead for $V_p = 5$ V? (b) What amplitude makes it 1 per cent?
9. **(Computation)** Using the model of Section 7.8 with $R_{B1} = R_{B2} = 8.2$ kΩ, supplies of $\pm 12$ V and $k = 2$, find $I_D$ and $I_q$.
10. **(Derivation)** For a supply of $\pm 15$ V, a load $R_L$ and quiescent current 4 mA, find the smallest load for which the worst-case dissipation of each transistor is 1 W. Give the amplitude at which it occurs.
11. **(Application)** A Class B amplifier with $V_{CC} = 15$ V drives an 8 Ω load with a 10 V peak sine. Find the output power, the supply power and the efficiency, and compare with a Class A follower biased to the minimum current that allows this output.
12. **(Application)** Design the input of a power amplifier for a low-frequency corner of 10 Hz or less with an input impedance of 33 kΩ, standard 5 per cent capacitors (0.47 µF, 0.56 µF, 0.68 µF), and find the slew rate needed for 15 V peak at 20 kHz. What GBW is needed for a gain of 21 and a bandwidth of 30 kHz?
13. **(Concept)** An output stage has open-loop output resistance 7 Ω and the op-amp has GBW = 4 MHz with closed-loop gain 10. Find the closed-loop output resistance at 1 kHz and 20 kHz and the damping factor $8/R_{out}$ at 1 kHz.
14. **(Computation)** Find BFC4 for a pole at 20 Hz with $R_1 = 4.7$ kΩ, and the output capacitor for a 20 Hz corner into 4 Ω.
15. **(Derivation)** Generalise the computation of question 2l: show that the noise gain from D to C is $1 - g_mR_C\,r_b/(R_B + r_b)$ with $R_B$ the top bias resistor and $r_b$ the parallel resistance at the base. Evaluate for the quiz values, and for a divider scaled by two ($R_B = 270$ kΩ, 27 kΩ below) with the same 7.5 kΩ load.
16. **(Concept)** (a) Find the base current needed for a 1 A load with a single device of $\beta = 40$ and with a compound pair of $\beta_1 = 100$, $\beta_2 = 40$. (b) How many diodes does a Darlington output stage need compared with a Sziklai stage, and why?
17. **(Application)** A power amplifier with the layout of Lab 5 runs from $\pm 15$ V into 16 Ω with $R_E = 2.2\ \Omega$. The op-amp swings $\pm 13.5$ V. Find the clean peak output for the connection to the PNP base and for the connection to the diode midpoint.

### Solutions

> **Solution 7.1**
>
> (a) $v_d = 5.2 - 5.0 = 0.2$ mV and $v_{cm} = (5.2 + 5.0)/2 = 5.1$ mV.
>
> (b) CMRR = 60 dB means $A_d/A_{cm} = 10^{3} = 1000$, so $A_{cm} = 40/1000 = 0.04$. Then $v_{out} = 40(0.2) + 0.04(5.1) = 8 + 0.204 = 8.204$ mV. The common-mode part is $0.204/8.204 = 2.5$ per cent of the output: a 5.1 mV common-mode signal, 25 times the wanted signal, still produces a measurable error.

> **Solution 7.2**
>
> (a) $I_{C1} = 2/(1 + e^{-15/26}) = 2/(1 + 0.5616) = 1.281$ mA and $I_{C2} = 2/(1 + e^{15/26}) = 2/(1 + 1.7807) = 0.719$ mA. They add to 2.000 mA. Their difference is $2\tanh(15/52) = 0.561$ mA.
>
> (b) $I_{C1}-I_{C2} = 0.9I_X$ requires $\tanh(v_d/2V_T) = 0.9$, so $v_d/(2V_T) = \operatorname{artanh}(0.9) = 1.472$, and $v_d = 2(26)(1.472) = 76.6$ mV.

> **Solution 7.3**
>
> $I_X = (12 - 0.7)/(22\,000 + 110) = 0.5111$ mA, $I_E = 0.2555$ mA, collector voltage $12 - 10\,000\times 0.2555\text{ mA} = 9.44$ V. $r_e = 26/0.2555 = 101.7\ \Omega$. Then $A_d = -10\,000/(2(101.7 + 220)) = -15.54$, $A_{cm} = -10\,000/(101.7 + 220 + 44\,000) = -0.2256$, CMRR $= 68.9 = 36.8$ dB.

> **Solution 7.4**
>
> *Derivation.* For a common-mode input $v_{cm}$ on both bases, the emitter currents change by the same $i_e$; the tail carries $2i_e$ and the tail node moves by $2i_eR_x$. Each transistor sees its emitter return through $R_E$ to a node that moves by $2i_eR_x$, which is the same as $R_E + 2R_x$ to ground for the current $i_e$. The half circuit is then a common-emitter stage with emitter resistance $r_e + R_E + 2R_x$: $A_{cm} = -R_C/(r_e + R_E + 2R_x)$. With a differential input each base has $\pm v_d/2$ and the tail node does not move, so $A_d = -\tfrac12R_C/(r_e+R_E)$. Dividing, $A_d/A_{cm} = (r_e + R_E + 2R_x)/(2(r_e+R_E)) = \tfrac12 + R_x/(r_e + R_E)$.
>
> *Numbers.* $\tfrac12 + 22\,000/(101.7 + 220) = 0.5 + 68.38 = 68.88$, equal to the 68.9 of Exercise 3.

> **Solution 7.5**
>
> (a) $I_{out} = I_{ref}/(1 + 2/\beta) = 1/(1.02) = 0.980$ mA.
>
> (b) The Early factor is $(1 + 9/80)/(1 + 0.7/80) = 1.1125/1.00875 = 1.1029$, so $I_{out} = 0.9804\times 1.1029 = 1.081$ mA, 8.1 per cent above the reference. Then $r_o = 80/1.081\text{ mA} = 74.0$ kΩ.

> **Solution 7.6**
>
> (a) $V_B = -12 + 12\times 15/90 = -10$ V. The emitter is at $-10.7$ V, so $I = (-10.7 + 12)/1200 = 1.083$ mA.
>
> (b) The Thevenin resistance is $15\parallel 75 = 12.5$ kΩ. KVL: $V_{TH} - I_BR_{TH} - 0.7 - I_ER_E = -12$ with $I_B = I_E/151$: $I_E = (-10 - 0.7 + 12)/(1200 + 12\,500/151) = 1.3/1282.8 = 1.013$ mA. The change is $-6.5$ per cent for a $\beta$ of 150 rather than infinity: the divider is not very stiff, and a lower divider resistance would fix it.

> **Solution 7.7**
>
> (a) $V_{os} = V_T\ln(1.03) = 26\times 0.02956 = 0.769$ mV.
>
> (b) The differential output gain is $R_C/(r_e + R_E) = 12\,000/525.4 = 22.84$, so the offset at the output is $0.769\times 22.84 = 17.6$ mV.
>
> (c) The collector resistor mismatch gives $0.4693\text{ mA}\times 60\ \Omega = 28.2$ mV: larger than the transistor mismatch here, and a reminder that 0.5 per cent resistors are not enough to beat a well-matched pair.

> **Solution 7.8**
>
> (a) The dead fraction is $(2/\pi)\arcsin(0.6/5) = (2/\pi)(0.1203) = 0.0766$, 7.7 per cent.
>
> (b) Solve $(2/\pi)\arcsin(0.6/V_p) = 0.01$: $\arcsin(0.6/V_p) = 0.0157$, so $V_p = 0.6/\sin 0.0157 = 38.2$ V: larger than any supply we use.

> **Solution 7.9**
>
> $I_D = (24 - 1.3)/(16\,400) = 1.384$ mA. Solve $I_q = 2(1.384\text{ mA})e^{-I_q(5.6)/0.026}$ numerically: trying 1.86 mA, $e^{-0.4006} = 0.670$ and $2.768\times 0.670 = 1.856$ mA; so $I_q = 1.86$ mA.

> **Solution 7.10**
>
> From $P_{T,\max} = V_{CC}^2/(\pi^2R_L)$ and the quiescent power $15\times 0.004 = 0.06$ W: $R_L \ge 225/(\pi^2\times 0.94) = 22.80/0.94 = 24.25\ \Omega$. The amplitude at which it occurs is $2(15)/\pi = 9.55$ V.

> **Solution 7.11**
>
> $P_{out} = 100/16 = 6.25$ W. $P_{supply} = 2(15)(10)/(\pi\times 8) = 11.94$ W, so $\eta = 52.4$ per cent. A Class A follower needs $I_q \ge 10/8 = 1.25$ A, so it takes $2(15)(1.25) = 37.5$ W and $\eta = 6.25/37.5 = 16.7$ per cent. Class B uses less than a third as much supply power for the same output.

> **Solution 7.12**
>
> $C_{in} \ge 1/(2\pi\times 10\times 33\,000) = 0.482\ \mu$F, so 0.47 µF is slightly too small (10.26 Hz) and 0.56 µF is the smallest standard value that works: $f_L = 1/(2\pi\times 33\,000\times 0.56\ \mu\text{F}) = 8.61$ Hz. Slew rate: $2\pi\times 20\,000\times 15 = 1.885$ V/µs. GBW: $21\times 30$ kHz $= 630$ kHz.

> **Solution 7.13**
>
> $|T| = \text{GBW}/(fG)$ and $|R_{out}| = 7/\sqrt{1+|T|^2}$: at 1 kHz $|T| = 4\times 10^6/(1000\times 10) = 400$ and $|R_{out}| = 7/400 = 0.0175\ \Omega$; at 20 kHz $|T| = 20$ and $|R_{out}| = 7/\sqrt{401} = 0.350\ \Omega$. The damping factor at 1 kHz is $8/0.0175 = 457$.

> **Solution 7.14**
>
> The pole is at $f_p = 1/(2\pi R_1C)$, so $C = 1/(2\pi\times 20\times 4700) = 1.69\ \mu$F. For the output capacitor with a 4 Ω load: $C = 1/(2\pi\times 20\times 4) = 1.99$ mF.

> **Solution 7.15**
>
> Base node: $v_\pi = v_nr_b/(R_B + r_b)$. Collector: KCL at C, $(v_n - v_c)/R_C = g_mv_\pi$, so $v_c/v_n = 1 - g_mR_Cr_b/(R_B + r_b)$. For the quiz values, $r_b = 2.653$ kΩ and $1 - (0.04)(7500)(0.0200) = -5.00$. With 270 kΩ and 27 kΩ, $r_b = 27\parallel 10\parallel 5 = 2.967$ kΩ, $v_\pi/v_n = 2.967/272.967 = 0.01087$, and the gain is $1 - 300\times 0.01087 = -2.26$: the noise at C is less than half as large. Scaling the divider up reduces the coupling, at the cost of more sensitivity to $\beta$ and to the base current.

> **Solution 7.16**
>
> (a) Single device: $1/40 = 25$ mA. Compound: $\beta_{total} = 100 + 40 + 4000 = 4140$, so $1/4140 = 0.242$ mA, about 103 times less.
>
> (b) A Darlington half needs two junction drops between base and emitter, so the push-pull pair has $2\times 2 = 4$ drops to bridge, four diodes; the Sziklai half has one drop (the driver alone), so the pair needs two diodes.

> **Solution 7.17**
>
> The peak satisfies $V_p = (V_{op} - \text{drop})/(1 + R_E/R_L)$ with $R_E/R_L = 2.2/16 = 0.1375$. PNP-base connection: drop 0.65 V: $V_p = (13.5 - 0.65)/1.1375 = 11.30$ V. Diode-midpoint connection: no junction drop: $V_p = 13.5/1.1375 = 11.87$ V. The midpoint connection gains 0.57 V of peak, 5 per cent, and symmetrises the swing.

## 7.14 Summary

The long-tailed pair amplifies the difference $v_d$ of its inputs and rejects the average $v_{cm}$. Its large-signal law is $I_{C1} - I_{C2} = \alpha I_X\tanh(v_d/2V_T)$, linear only for a few millivolts unless emitter resistors are added. Half-circuits give $A_d = -R_C/(2(r_e + R_E))$ and $A_{cm} = -R_C/(r_e + R_E + 2R_x)$, so the CMRR is $\tfrac12 + R_x/(r_e + R_E)$: rejection depends on the small-signal resistance of the tail. A resistor tail gives 29 to 49 dB, a mirror 45 to 66 dB, a degenerated transistor source 75 to 94 dB in the model of the lab conditions, and mismatch, not topology, sets the offset, which is why the matched pair exists.

The output half of the chapter is the complementary follower. Class B stages have a dead zone of $\pm 0.65$ V that produces crossover distortion, worst at low levels; two diodes between the bases and a few milliamperes of quiescent current give Class AB, with the emitter resistors keeping the bias stable against temperature, and feedback from the output node reducing both distortion and output resistance. The worst-case dissipation per transistor is $V_{CC}^2/(\pi^2R_L)$; Class B efficiency is $(\pi/4)V_p/V_{CC}$ against at most 25 per cent for Class A. The lab amplifier is designed from its specifications: gain from $R_F/R_1$, corner frequencies from $RC$, slew from $2\pi fV_p$, offset from bias current times resistance. For more current a compound pair raises the current gain to about $\beta_1\beta_2$, and Quiz 2 shows that a shared supply wire can turn the output current into positive feedback.

Remember:

- Differential gain is set by the half-circuit with the emitter at ground; common-mode gain by the half-circuit with $2R_x$ in the emitter.
- Emitter resistors lower gain and CMRR but improve linearity and stability; a better tail improves CMRR only.
- A dead zone is a fixed voltage error, so it hurts small signals most.
- Quiescent current depends exponentially on temperature; the emitter resistors tame it.
- Efficiency rises from about 25 per cent (Class A) to 78.5 per cent (Class B) at full swing.
- Do not use an op-amp's bias current, offset or slew figures from this chapter as datasheet values; they are labelled assumptions.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007 (https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/). Ron Roscoe, Laboratory No. 5 (Experiment 1, small power amplifier with local and overall feedback, and Experiment 2, the differential transistor pair), including the question numbers used in this chapter.
- Laboratory No. 6, Experiment 5 (optional power amplifier output stage upgrade).
- Quiz 2 (Spring 2007), Problem 2 (power amplifier and supply-bus coupling). The quiz gives no official solutions; the answers in Section 7.12 and all solutions in this chapter are the author's own.
- Reading assignment listed in Lab 5: Horowitz and Hill, The Art of Electronics, differential amplifiers and output stages; Neamen, Microelectronics (the pages listed in the handout). Supplementary; not reproduced here.
- Supplementary, author-derived (standard results): the dissipation and efficiency formulas of Sections 7.7 and 7.9, the bias-current equation of Section 7.8, the compound-pair current gain of Section 7.11, and the supply-coupling loop estimate of Section 7.12. Device parameters marked as assumed (early voltage, saturation-current ratio, op-amp GBW, slew rate, bias current and offset, thermal resistance, power-device $\beta$) are not taken from the course; use datasheets for real parts.
- Exercises 3 to 7 follow the Experiment 2 procedure of Lab 5 with new numbers; Exercises 11 and 14 are adapted from the design and quiz questions with new numbers; the others are original.
