## 4.1 Four transistors with the same name

Open a lab kit and take out four small black transistors, all stamped 2N3904. They come from the same manufacturer's line, they cost the same, and the datasheet treats them as interchangeable. Put each one on a curve tracer and measure how much collector current it passes for a given base current, and you will find that one transistor gives perhaps 1.5 or 2 times as much as another. Laboratory No. 3 of MIT 6.101 actually asks you to collect a set with a spread of 1.5:1 or 2:1 in this ratio, and to trade parts with a classmate if your four are too alike.

That spread is not a manufacturing scandal. It is a permanent fact about bipolar transistors, and it shapes nearly every transistor circuit you will ever see. A circuit whose behaviour depends directly on that ratio will behave differently every time a technician replaces the transistor, every time the temperature changes, and every time a new batch of parts arrives. An engineer's job is to design circuits that do not care.

This chapter follows the course's sequence. Section 4.2 says what a bipolar junction transistor is, how its three currents are related, and in which *regions* it can operate. Section 4.3 draws its current-voltage characteristics, including the slow rise of collector current with voltage (the Early effect) and the voltage limits at which it breaks down. Section 4.4 defines the two different "current gains" the course uses, the large-signal $\beta_F$ and the small-signal $\beta_o$, and shows how to read both off a curve tracer, as you do in Laboratory No. 2. Section 4.5 builds the large-signal model of the common-emitter transistor and uses it, together with the *load line*, to find the DC operating point. Sections 4.6 and 4.7 are the heart of the chapter: three ways to bias a transistor, and a quantitative account of why one of them holds its operating point almost still while the transistor's gain changes by a factor of four. Section 4.8 repeats the story for the PNP transistor.

Everything here is DC: steady currents and voltages. The *reason* for choosing a DC operating point carefully is that an amplifier (Chapter 5) processes small signals riding on top of it, and a badly placed operating point clips or distorts those signals. So think of this chapter as laying a foundation that the next chapter builds on.

## 4.2 What a bipolar transistor is

### The problem it solves

In Chapter 3 (Sections 3.2 to 3.5) you met the diode: a two-terminal device whose current depends exponentially on its voltage. A diode can rectify and regulate, but it cannot amplify. Amplification needs a device in which a *small* input controls a *large* output, with the power for the output supplied by a battery or power supply rather than by the input. The bipolar junction transistor (BJT) is such a device. A small current into one terminal, the **base**, controls a much larger current through the other two, the **collector** and the **emitter**.

### Structure

A BJT is a sandwich of three semiconductor regions. In an **NPN** transistor a thin P-type base lies between an N-type emitter and an N-type collector; in a **PNP** transistor the types are reversed. There are therefore two PN junctions: the **base-emitter junction** and the **base-collector junction**. You can picture an NPN transistor as two diodes back to back, anode to anode at the base, but this picture fails in exactly the way that matters: two separate diodes wired back to back cannot amplify. What makes the transistor special is that the base is *very thin* and the emitter is much more heavily doped than the base. Electrons injected from the emitter into the base, when the base-emitter junction is forward biased, mostly diffuse across the thin base before they can recombine, and are swept into the collector by the electric field of the reverse-biased base-collector junction. Only a small fraction recombine in the base, and that fraction (together with a smaller flow of holes injected backwards from the base into the emitter) is supplied by the base current.

<!-- visual:f4-1 -->

Figure f4-1 shows both types with their circuit symbols. The arrow on the emitter always points in the direction of conventional current flow through the base-emitter junction when it is forward biased: out of the emitter for an NPN ("Not Pointing iN"), into the emitter for a PNP. Notice the reference directions we shall use throughout. For an NPN transistor, $I_B$ flows into the base, $I_C$ flows into the collector, and $I_E$ flows out of the emitter. For a PNP, all three reverse: $I_B$ flows out of the base, $I_C$ out of the collector, $I_E$ into the emitter. With these directions every current in normal operation is a positive number.

### The three currents

Kirchhoff's current law applied to the whole transistor (a closed surface around it) says that what flows in flows out:

$$
I_E = I_C + I_B .
$$

In normal amplifying operation, the collector current is very nearly proportional to the base current. The constant of proportionality is the **large-signal common-emitter current gain**, written $\beta_F$ (the course's notation; the subscript F stands for "forward", and datasheets call the same number $h_{FE}$, the "DC current gain"):

$$
I_C = \beta_F I_B .
$$

It is often convenient to compare the collector current with the emitter current instead. The ratio is the **common-base current gain** $\alpha_F$:

$$
I_C = \alpha_F I_E .
$$

The two gains are tied together by the current law. Substitute $I_B = I_C/\beta_F$ into $I_E = I_C + I_B$:

$$
I_E = I_C + \frac{I_C}{\beta_F} = I_C\,\frac{\beta_F + 1}{\beta_F},
\qquad\text{so}\qquad
\alpha_F = \frac{I_C}{I_E} = \frac{\beta_F}{\beta_F + 1} .
$$

Solving the last equation for $\beta_F$: $\alpha_F(\beta_F + 1) = \beta_F$, so $\alpha_F = \beta_F(1 - \alpha_F)$, and

$$
\beta_F = \frac{\alpha_F}{1 - \alpha_F} .
$$

Two useful consequences follow. First, $I_E = (\beta_F + 1)I_B$: the emitter carries the base current plus $\beta_F$ times it. Second, because $\beta_F$ is typically 100 to 300 for a small-signal transistor, $\alpha_F$ is between 0.990 and 0.997, so $I_C \approx I_E$ to within one per cent. The course's handout on bias stability writes exactly these relations, $I_C = \beta_F I_B$, $I_E = (\beta_F + 1)I_B$ and $I_E \approx I_C$, at the head of its analysis, and we shall lean on the approximation often. But look at the last formula again: $\beta_F$ is $\alpha_F$ divided by the small number $1 - \alpha_F$. A tiny change in $\alpha_F$, say from 0.990 to 0.995, doubles $\beta_F$ from 99 to 199. This is the physical root of the spread you saw in Section 4.1: $\beta_F$ measures how *few* carriers are lost to recombination in the base (and to back-injection into the emitter), and small differences in base width and doping change that small number by large factors.

> **Worked example 4.1: the three currents**
>
> A transistor on the bench carries $I_B = 12\ \mu\text{A}$ and $I_C = 1.8\ \text{mA}$.
>
> The large-signal gain is $\beta_F = I_C/I_B = 1.8\times10^{-3}/12\times10^{-6} = 150$.
>
> The emitter current is $I_E = I_C + I_B = 1.800 + 0.012 = 1.812\ \text{mA}$. Check: $(\beta_F + 1)I_B = 151 \times 12\ \mu\text{A} = 1.812\ \text{mA}$.
>
> The common-base gain is $\alpha_F = I_C/I_E = 1.800/1.812 = 0.99338$, and indeed $\beta_F/(\beta_F + 1) = 150/151 = 0.99338$. Treating $I_C \approx I_E$ here is an error of 0.66 per cent.

### An analogy, and where it breaks

A common picture is a water tap: a small effort on the handle (the base current) controls a large flow (the collector current), and the energy in the flow comes from the water pressure (the power supply), not from your hand. This is a fair picture of *control* and of *where the power comes from*.

It breaks in two instructive ways. First, the flow through a tap depends strongly on the pressure across it, whereas the collector current of a transistor in its normal region hardly depends on the collector voltage at all: once the collector is a few tenths of a volt above the emitter, the transistor behaves like a *current source* set by the base. Section 4.3 makes this precise. Second, the base current is not really the physical cause of the collector current. What the physics actually sets is the base-emitter voltage: the collector current depends exponentially on $V_{BE}$, just like a diode current (Section 4.3), and the base current is a by-product, a small fraction $1/\beta_F$ of it. Describing the transistor as a current-controlled device is an extremely useful *model*, and it is the one the course uses for DC analysis, but the model's parameter $\beta_F$ is the least reliable number in the whole device.

### Regions of operation

Each of the two junctions can be forward biased or reverse biased, so there are four combinations. Three of them matter for this course.

| Region | Base-emitter junction | Base-collector junction | What the NPN transistor does |
|---|---|---|---|
| Cutoff | reverse (or below about 0.5 V forward) | reverse | all currents essentially zero; an open switch |
| Forward active | forward, $V_{BE} \approx 0.7$ V | reverse | $I_C = \beta_F I_B$; a current source controlled by the base; used for amplifiers |
| Saturation | forward | forward | $V_{CE}$ small, about 0.2 V; $I_C < \beta_F I_B$; a closed switch |
| Reverse active | reverse | forward | emitter and collector roles swapped, with a very small gain; rarely used |

For an NPN transistor, "base-collector reverse biased" means $V_C > V_B$, that is $V_{CB} > 0$. Since $V_{CE} = V_{CB} + V_{BE}$, and $V_{BE} \approx 0.7$ V in the active region, the active region is roughly $V_{CE} > 0.7$ V. In practice the collector keeps collecting efficiently until the base-collector junction is forward biased by about 0.5 V, so the course uses the working boundary

$$
\text{forward active} \iff V_{CE} > V_{CE(\text{sat})} \approx 0.2\ \text{V}
$$

(Problem Set 2 solutions: "the forward active region, $V_{CE} > 0.2$ V"). In saturation the collector current is limited by the external circuit, not by the transistor, and the ratio $I_C/I_B$, sometimes called the *forced beta*, is smaller than $\beta_F$.

How do you know which region a transistor is in? You usually don't in advance. The standard method, used in the Problem Set 2 solutions, is to **assume a region, solve, and check**:

1. Assume forward active: $V_{BE} = 0.7$ V and $I_C = \beta_F I_B$ (or $I_C \approx I_E$).
2. Solve the circuit for the currents and voltages.
3. Check that $V_{CE} > 0.2$ V (and that $I_B > 0$). If so, the assumption was consistent and you are done.
4. If $V_{CE}$ came out below 0.2 V, or even negative, the transistor is saturated. Redo the analysis with $V_{CE} = 0.2$ V in place of $I_C = \beta_F I_B$, and check that $I_C < \beta_F I_B$.

> **Worked example 4.2: which region?**
>
> An NPN transistor has its collector connected through $R_C = 6.8\ \text{k}\Omega$ to $V_{CC} = 10$ V and its emitter through $R_E = 1.5\ \text{k}\Omega$ to ground. An ideal voltage source sets the base voltage $V_B$. Take $V_{BE} = 0.7$ V, $V_{CE(\text{sat})} = 0.2$ V, and $I_C \approx I_E$ (large $\beta_F$). Find the region and the collector voltage for $V_B = 0$, 1.5 V and 3.0 V.
>
> **$V_B = 0$.** The base-emitter junction cannot be forward biased by 0.7 V (the emitter cannot go below ground through a resistor carrying no current), so $I_B = I_C = I_E = 0$: cutoff. No current flows through $R_C$, so $V_C = 10$ V.
>
> **$V_B = 1.5$ V.** Assume active. The emitter sits one junction drop below the base: $V_E = 1.5 - 0.7 = 0.8$ V. Ohm's law on $R_E$ gives $I_E = 0.8/1500 = 0.5333$ mA, and $I_C \approx 0.5333$ mA. Then $V_C = 10 - 6800 \times 0.5333\times10^{-3} = 10 - 3.627 = 6.373$ V, and $V_{CE} = 6.373 - 0.8 = 5.573$ V $> 0.2$ V. Consistent: forward active.
>
> **$V_B = 3.0$ V.** Assume active: $V_E = 2.3$ V, $I_E = 2.3/1500 = 1.5333$ mA, $V_C = 10 - 6800 \times 1.5333\times10^{-3} = -0.427$ V. The collector cannot be below the emitter (2.3 V), let alone below ground, with only a positive supply. The assumption failed: the transistor is **saturated**.
>
> Redo with $V_{CE} = 0.2$ V. The base-emitter junction is still forward biased, so $V_E = 2.3$ V and $I_E = 1.5333$ mA as before. Now $V_C = V_E + 0.2 = 2.5$ V, so $I_C = (10 - 2.5)/6800 = 1.1029$ mA. The current law gives $I_B = I_E - I_C = 1.5333 - 1.1029 = 0.4304$ mA. The forced beta is $I_C/I_B = 2.56$, far below any real $\beta_F$. That confirms saturation: the base is supplying far more current than the transistor needs to carry the collector current the circuit allows.

This example is the DC analysis of Problem Set 2, Problem 1, with our own numbers. Notice how the three base voltages walk the transistor through all three regions: off, amplifying, and switched hard on.

### PNP in one paragraph

Everything above holds for a PNP transistor with every voltage and current direction reversed. The emitter is the most positive terminal; the base-emitter junction is forward biased when $V_{EB} = V_E - V_B \approx 0.7$ V; the active region is $V_{EC} = V_E - V_C > 0.2$ V; and $I_C = \beta_F I_B$ with the PNP reference directions of Figure f4-1. Section 4.8 works a full PNP bias problem.

## 4.3 Current-voltage characteristics

A two-terminal device has one characteristic curve. A three-terminal device needs a family of curves, because it has two independent voltages (say $V_{BE}$ and $V_{CE}$) and two independent currents ($I_B$ and $I_C$; the third follows from the current law). The common-emitter connection, with the emitter as the shared reference, gives two standard families.

### The input characteristic

The **input characteristic** plots $I_B$ against $V_{BE}$. It looks exactly like a diode curve, because the base-emitter junction *is* a diode. In the active region the collector current obeys the same exponential law as a diode current,

$$
I_C = I_S\, e^{V_{BE}/V_T},
$$

where $I_S$ is a tiny scale current (of the order of $10^{-14}$ A for a small-signal transistor) and $V_T = kT/q$ is the thermal voltage, about 26 mV at room temperature (the value Problem Set 2 tells you to assume). Dividing by $\beta_F$ gives the input characteristic, $I_B = (I_S/\beta_F)e^{V_{BE}/V_T}$.

Two numerical facts follow. How much must $V_{BE}$ increase to multiply the current by 10? Take the ratio of the law at two voltages: $I_2/I_1 = e^{(V_2 - V_1)/V_T}$. Setting the ratio to 10 gives $V_2 - V_1 = V_T\ln 10 = 0.026 \times 2.3026 = 59.9$ mV. So **each decade of current costs only about 60 mV of base-emitter voltage.** Over the whole useful range of a small transistor, from 10 μA to 10 mA (three decades), $V_{BE}$ changes by only about 0.18 V. That is why the constant $V_{BE} \approx 0.7$ V (or 0.6 V, as Problem Set 2 sometimes assumes) is such a good DC approximation: the exact value hardly matters, provided the circuit does not depend on it delicately. Section 4.6 shows how to design circuits with that property.

### The output characteristics

The **output characteristics** plot $I_C$ against $V_{CE}$, with one curve for each fixed value of $I_B$. This is the family a curve tracer draws: it sweeps $V_{CE}$ repeatedly from zero to a peak value while a step generator holds the base current at $0, \Delta I_B, 2\Delta I_B, \ldots$ in turn. In Laboratory No. 2 you set the tracer to 10 steps of 5 μA each, so the family has curves for $I_B = 0$ to 50 μA.

<!-- visual:f4-2 -->

Figure f4-2 shows both characteristics for a model transistor. On the right, read each curve from left to right.

- **Saturation region** ($V_{CE}$ below a few tenths of a volt): every curve rises steeply from the origin. Here the collector voltage is too low to keep the base-collector junction reverse biased, and the current depends strongly on $V_{CE}$.
- **Forward active region** (the long, nearly flat part): the curve for base current $I_B$ sits at height close to $\beta_F I_B$, and hardly moves as $V_{CE}$ increases. The evenly spaced flat lines are the picture of $I_C = \beta_F I_B$: equal steps of base current produce (nearly) equal steps of collector current.
- **Cutoff** (the $I_B = 0$ curve along the axis): with no base current there is essentially no collector current, only a tiny leakage.
- **Breakdown** (far right, beyond the plotted region in normal use): above a critical voltage the current shoots up. We discuss this below.

### The Early effect: why the flat lines are not quite flat

Look closely at a real curve tracer display and the "flat" lines slope gently upward. Raising $V_{CE}$ widens the depletion region of the reverse-biased base-collector junction, which eats into the thin base and makes the effective base narrower. A narrower base means fewer electrons recombine on the way across, so a larger fraction of the emitter current reaches the collector. This is called **base-width modulation**, or the **Early effect** after J. M. Early, who explained it.

A remarkable empirical fact makes it easy to model: if you extend the straight active-region parts of all the curves backwards, they meet (approximately) at one point on the negative $V_{CE}$ axis, at $V_{CE} = -V_A$. The positive number $V_A$ is the **Early voltage**, typically 50 to 200 V for a small-signal transistor. In this paragraph $\beta_F$ denotes the value extrapolated to $V_{CE} = 0$; the apparent gain $I_C/I_B$ measured at a particular $V_{CE}$ is larger, $\beta_F(1 + V_{CE}/V_A)$, and it is that apparent value which the curve tracer reads in Section 4.4. Since each line passes through $(-V_A, 0)$ and has height $\beta_F I_B$ at $V_{CE} = 0$, its equation is

$$
I_C = \beta_F I_B\left(1 + \frac{V_{CE}}{V_A}\right) .
$$

The slope of the line is $\partial I_C/\partial V_{CE} = \beta_F I_B/V_A$. The reciprocal of the slope is a resistance, the **output resistance** of the transistor:

$$
r_o = \left(\frac{\partial I_C}{\partial V_{CE}}\right)^{-1} = \frac{V_A}{\beta_F I_B} = \frac{V_A + V_{CE}}{I_C} \approx \frac{V_A}{I_C} ,
$$

where the last step uses $V_{CE} \ll V_A$ (so $I_C \approx \beta_F I_B$). A transistor in the active region is therefore an almost ideal current source with a large parallel resistance $r_o$; Chapter 5 puts $r_o$ into the small-signal model.

> **Worked example 4.3: the Early effect on a measurement**
>
> A transistor has $\beta_F = 150$ (extrapolated to $V_{CE} = 0$) and $V_A = 100$ V, and it is driven with $I_B = 20\ \mu\text{A}$. Find $I_C$ at $V_{CE} = 5$ V and 10 V, the apparent gain $I_C/I_B$ at each voltage, and $r_o$.
>
> At $V_{CE} = 0$ (extrapolated) the collector current would be $150 \times 20\ \mu\text{A} = 3.0$ mA.
>
> At 5 V: $I_C = 3.0(1 + 5/100) = 3.0 \times 1.05 = 3.15$ mA, so $I_C/I_B = 3.15/0.020 = 157.5$.
>
> At 10 V: $I_C = 3.0(1 + 10/100) = 3.30$ mA, so $I_C/I_B = 165.0$.
>
> The output resistance is $r_o = V_A/(\beta_F I_B) = 100/3.0\times10^{-3} = 33.3\ \text{k}\Omega$ (equivalently $(V_A + V_{CE})/I_C = 105/3.15\ \text{mA}$ at 5 V, the same number). Check: the change from 5 V to 10 V is $\Delta I_C = 0.15$ mA for $\Delta V_{CE} = 5$ V, and $5/0.15\times10^{-3} = 33.3\ \text{k}\Omega$.
>
> The lesson for the laboratory: $\beta_F$ is not a single number even for one transistor. It depends on where you measure it. That is why Laboratory No. 2 asks for $\beta_F$ at *two* collector voltages, 5 V and 10 V, and why the later comparison between transistors fixes both $V_{CE} = 5$ V and $I_C = 1$ mA.

### Breakdown and the safe operating region

The reading list for this part of 6.101 pairs "V-I characteristics" with "breakdown". A transistor has three voltage limits, each set by avalanche breakdown of a reverse-biased junction, and datasheets give them as:

- $BV_{CBO}$: collector-base breakdown voltage with the emitter open. This is the breakdown of the base-collector junction alone.
- $BV_{CEO}$: collector-emitter breakdown voltage with the base open. This is *lower* than $BV_{CBO}$, because any avalanche current generated in the collector junction flows into the base region and is multiplied by the transistor's own gain, which drives the avalanche harder.
- $BV_{EBO}$: emitter-base breakdown voltage with the collector open. This is small, typically 5 to 7 V, because the emitter is heavily doped.

For the 2N3904 the usual datasheet values are $BV_{CEO} = 40$ V, $BV_{CBO} = 60$ V and $BV_{EBO} = 6$ V, with a maximum power dissipation of 625 mW at 25 °C (supplementary; check the manufacturer's sheet for the part you use). The last number explains a detail of the laboratory: Laboratory No. 2 tells you to set the MAX PEAK POWER control of the 577-177 curve tracer to 0.6 W, just under the transistor's rating. On the output characteristics the power limit is a hyperbola $I_C V_{CE} = P_{\max}$, and the region below it, left of $BV_{CEO}$ and below the maximum collector current, is the transistor's **safe operating area**.

Two practical consequences of the small $BV_{EBO}$ deserve a warning. A base-emitter junction can be driven into reverse breakdown by as little as 6 V, which happens easily when a large AC signal swings the base negative. It is not always immediately destructive, but it degrades $\beta_F$ over time. And in the PNP case the polarities are reversed, so the same limits apply to $V_{EC}$, $V_{BC}$ and $V_{BE}$.

> **Warning: characteristics are temperature-dependent**
>
> Everything in this section is for a fixed temperature. At constant collector current $V_{BE}$ falls by roughly 2 mV per degree Celsius, and $\beta_F$ rises with temperature (beyond the course: typical figures, not from the 6.101 handouts). A transistor that heats itself pushes its own current up, which can heat it further. The divider bias circuit of Section 4.6 helps against both drifts, for the same reason: it makes $I_C \approx (V_{TH} - V_{BE})/R_E$, so a drift of $V_{BE}$ moves the current only by $\Delta V_{BE}/R_E$ (quantified in Section 4.7), and $\beta_F$ hardly enters at all.

## 4.4 Two kinds of beta, and how to measure them

### Why one number is not enough

So far $\beta_F$ has been "the" current gain. Section 4.3 already showed that it changes with $V_{CE}$. It also changes with collector current: it is low at very small currents, rises to a broad maximum, and falls again at large currents. If $\beta_F$ is not constant, the ratio $I_C/I_B$ at a point and the *rate of change* of $I_C$ with $I_B$ near that point are different numbers, and the course gives them different names.

- The **large-signal beta** (DC current gain) is the ratio of the total currents at the operating point: $\beta_F = I_C/I_B$. Datasheets write $h_{FE}$. This is the number that sets the DC bias.
- The **small-signal beta** (AC current gain) is the ratio of small *changes*: $\beta_o = \Delta I_C/\Delta I_B$, with $V_{CE}$ held constant. Datasheets write $h_{fe}$. This is the number that sets how a small signal current into the base is amplified, and it enters the amplifier models of Chapter 5.

Laboratory No. 2, Experiment 5, asks you for both, computed from the same curve-tracer display: $\beta_F = I_C/I_B$ "for each value of base current" and $\beta_o = \Delta I_C/\Delta I_B$ "as a function of base current", each at collector-emitter voltages of 5 and 10 V. The Tektronix 575 set-up chart attached to the laboratory handout illustrates the calculation as $\Delta I_C/\Delta I_B = 800\ \mu\text{A}/10\ \mu\text{A} = 80$ at $V_C = 5$ V, and lists the names $h_{fe}$, $h_{FE}$, $h_{21e}$ side by side. Be careful: the chart is illustrating the reading of the screen, and it lumps the symbols together. In this course, and in this book, capital subscripts mean large-signal (DC) and lower-case subscripts mean small-signal (AC).

### How the two betas are related

Picture the curve of $I_C$ against $I_B$ at fixed $V_{CE}$. The large-signal beta is the slope of the straight line from the origin to the operating point. The small-signal beta is the slope of the *tangent* to the curve at the operating point. They are equal only if the curve is a straight line through the origin, which is the same as saying $\beta_F$ is constant.

To make this exact, treat $\beta_F$ as a function of the base current at fixed $V_{CE}$, so $I_C = \beta_F(I_B)\,I_B$. Differentiate with the product rule:

$$
\beta_o = \frac{dI_C}{dI_B} = \beta_F + I_B\,\frac{d\beta_F}{dI_B} .
$$

Read the formula: where $\beta_F$ is still rising with current ($d\beta_F/dI_B > 0$), the small-signal beta is *larger* than the large-signal beta; at the peak of $\beta_F$ they are equal; and past the peak, where $\beta_F$ falls, $\beta_o < \beta_F$. Exercise 6 derives a closed form for a simple model.

### Reading a curve tracer

The curve tracer draws the output family of Section 4.3. Each trace is one step of base current; the vertical position of a trace at a chosen $V_{CE}$ is the collector current. To compute $\beta_F$ at a step, read $I_C$ off the trace at the chosen voltage and divide by that step's base current. To compute $\beta_o$ between two adjacent steps, read the *vertical gap* between the traces at the chosen voltage and divide by the base-current step.

<!-- visual:i4-1 -->

The interactive curve tracer above lets you do this on a model transistor. Choose the step size and number of steps, move the voltage cursor, and read $\beta_F$ and $\beta_o$ at the highlighted step. Then try the two things a real curve tracer does to you: give the transistor an Early voltage (the traces tilt, and both betas grow with $V_{CE}$) and mis-set the step-zero control (every trace shifts). Watch which readout is corrupted by the step-zero error and which is not.

> **Worked example 4.4: beta from a curve-tracer display**
>
> A 2N3904 is traced with 10 steps of 5 μA, as in Laboratory No. 2. Reading the traces at $V_{CE} = 5$ V and $V_{CE} = 10$ V gives the following collector currents. (These readings are invented for the example, but they have the shape of a real 2N3904 family.)
>
> | $I_B$ (μA) | $I_C$ at 5 V (mA) | $\beta_F$ at 5 V | $\beta_o$ at 5 V | $I_C$ at 10 V (mA) | $\beta_F$ at 10 V | $\beta_o$ at 10 V |
> |---|---|---|---|---|---|---|
> | 5 | 0.80 | 160.0 | | 0.84 | 168.0 | |
> | 10 | 1.66 | 166.0 | 172 | 1.74 | 174.0 | 180 |
> | 15 | 2.55 | 170.0 | 178 | 2.67 | 178.0 | 186 |
> | 20 | 3.44 | 172.0 | 178 | 3.60 | 180.0 | 186 |
> | 25 | 4.32 | 172.8 | 176 | 4.53 | 181.2 | 186 |
> | 30 | 5.18 | 172.7 | 172 | 5.43 | 181.0 | 180 |
> | 35 | 6.02 | 172.0 | 168 | 6.31 | 180.3 | 176 |
> | 40 | 6.84 | 171.0 | 164 | 7.17 | 179.2 | 172 |
> | 45 | 7.63 | 169.6 | 158 | 7.99 | 177.6 | 164 |
> | 50 | 8.40 | 168.0 | 154 | 8.80 | 176.0 | 162 |
>
> **Large-signal beta.** Each entry is $I_C/I_B$. At 20 μA and 5 V, $\beta_F = 3.44\ \text{mA}/20\ \mu\text{A} = 172.0$. At 50 μA and 10 V, $\beta_F = 8.80/0.050 = 176.0$.
>
> **Small-signal beta.** Each entry is the difference between this row and the previous one, divided by 5 μA. Between 15 and 20 μA at 5 V, $\beta_o = (3.44 - 2.55)\ \text{mA}/5\ \mu\text{A} = 0.89/0.005 = 178$. Between 45 and 50 μA, $\beta_o = (8.40 - 7.63)/0.005 = 154$. Strictly, a difference quotient between two steps estimates $\beta_o$ at the midpoint, 17.5 μA or 47.5 μA; we list it against the upper step.
>
> **What the table shows.** (1) $\beta_F$ rises from 160 to a maximum of about 172.8 near 25 to 30 μA, then falls. (2) Below the peak, $\beta_o > \beta_F$ (178 against 170 to 172 around 15 to 20 μA); near the peak they agree (172 against 172.7 at 30 μA); above it, $\beta_o < \beta_F$ (154 against 168 at 50 μA), exactly as $\beta_o = \beta_F + I_B\,d\beta_F/dI_B$ predicts. (3) Every number is about 5 per cent higher at 10 V than at 5 V. That is the Early effect: $1.10/1.05 = 1.048$, consistent with $V_A = 100$ V in the formula of Section 4.3.

### The step-zero trap

Chapter 1 (Section 1.10) described the step-zero adjustment of the Tektronix 575 curve tracer: the control that puts the "zero base current" trace exactly on the zero-current line. The course's handout on it warns that turning the knob too far leaves the zero trace on the bottom line but drags all the other traces down with it, spoiling the calibration. What does a step-zero error do to your betas?

Suppose the step generator delivers $I_B + \delta$ on every step instead of the labelled $I_B$, with the same offset $\delta$ on every step. Then the true collector current on the trace labelled $I_B$ is $\beta_F(I_B + \delta)$, and the ratio you compute is

$$
\beta_{F,\text{computed}} = \frac{\beta_F(I_B + \delta)}{I_B} = \beta_F\left(1 + \frac{\delta}{I_B}\right),
$$

which is wrong by the fraction $\delta/I_B$, worst on the lowest steps. (In the over-turned-knob case the handout describes, the zero trace is stuck on the bottom line while the other traces move, so the offset sits on the non-zero steps only. The argument below then applies to differences between two non-zero traces; a difference taken against the zero trace would not cancel the offset.) But the difference between two adjacent traces is $\beta_o\big((I_B + \Delta I_B + \delta) - (I_B + \delta)\big) = \beta_o\,\Delta I_B$: **the offset cancels, and the small-signal beta is unaffected.** This is why Laboratory No. 3 remarks, when it asks you to compare in-circuit DC gains with curve-tracer values, that the agreement "depends heavily" on how carefully you set the step zero. Exercise 5 puts numbers on it.

The same laboratory mentions a second instrument, the M3 semiconductor analyser, and notes that it measures beta at only the collector current it displays. Given what the table above shows, that is a real limitation: a beta quoted without its $I_C$ and $V_{CE}$ is only half a measurement.

### Why the lab compares transistors at one operating point

Step 4 of Experiment 5 asks you to measure $\beta_F$ of your other three 2N3904s at $V_{CE} = 5$ V and $I_C = 1$ mA only. Now you can see why both conditions are fixed: $\beta_F$ depends on $V_{CE}$ (Early effect) and on $I_C$ (the table), and the point of the comparison is to see the *transistor-to-transistor* spread, not the variation within one transistor. You then use the highest- and lowest-beta devices in the next part of the experiment, which is the subject of the next section.

## 4.5 The large-signal model and the load line

### The problem

To design a transistor circuit you need to predict its DC currents and voltages with pencil and paper. The exponential law of Section 4.3 is exact but awkward: it couples $I_C$ and $V_{BE}$ nonlinearly. The **large-signal model** replaces the transistor by a few ideal elements, one set per region, which turn every DC problem into ordinary linear circuit analysis.

### The model in each region

<!-- visual:f4-3 -->

Figure f4-3 shows the common-emitter large-signal model of an NPN transistor in its three regions.

- **Forward active.** Between base and emitter: a constant voltage source $V_{BE} = 0.7$ V (strictly an ideal diode in series with 0.7 V, so that base current can only flow one way). Between collector and emitter: a current source of value $\beta_F I_B$, controlled by the base current. The collector voltage is whatever the external circuit makes it, as long as it stays above $V_{CE(\text{sat})}$.
- **Saturation.** Base to emitter: the same 0.7 V source. Collector to emitter: a constant voltage source $V_{CE(\text{sat})} = 0.2$ V. The collector current is now whatever the external circuit delivers, and it must satisfy $I_C < \beta_F I_B$.
- **Cutoff.** All three terminals open circuit: $I_B = I_C = I_E = 0$.

Why is it legal to replace the exponential junction by a constant 0.7 V? Because, as Section 4.3 showed, a factor of 10 in current changes $V_{BE}$ by only 60 mV. As long as the rest of the base circuit drops several volts, an error of 0.1 V in $V_{BE}$ moves the currents by only a few per cent. Where that is not true (for example a base driven directly from a 1 V source), the model's error is large, and the bias circuits of Section 4.6 are designed precisely to avoid relying on it.

Why is it legal to ignore the Early effect? Because in most bias circuits the collector current is fixed by resistors, not by the slope of the transistor's curves; the few per cent the Early effect contributes are smaller than the spread of $\beta_F$. When it matters (for example in current sources), we put $r_o$ back.

### The DC load line

Consider the simplest common-emitter circuit: collector resistor $R_C$ to the supply $V_{CC}$, emitter resistor $R_E$ to ground (possibly $R_E = 0$). Apply Kirchhoff's voltage law around the loop from $V_{CC}$ through $R_C$, the transistor's collector-emitter path and $R_E$ to ground:

$$
V_{CC} = I_C R_C + V_{CE} + I_E R_E .
$$

Using $I_E = I_C/\alpha_F \approx I_C$,

$$
V_{CE} = V_{CC} - I_C\,(R_C + R_E) .
$$

This is the equation of a straight line in the $(V_{CE}, I_C)$ plane, the plane of the output characteristics. It is called the **DC load line**. It expresses only what the *external circuit* allows: whatever the transistor does, its operating point must lie on this line. The transistor, for its part, insists that the point lie on the output curve for whatever base current it receives. The operating point, called the **quiescent point** or **Q-point**, is where the two meet: the intersection of the load line with the output curve for the actual base current $I_{BQ}$.

The two ends of the load line have simple meanings, which the Problem Set 2 solutions spell out:

- The **$V_{CE}$-axis intercept** ($I_C = 0$) is $V_{CE} = V_{CC}$: the open-circuit voltage between collector and emitter when the transistor is removed, or equivalently is cut off.
- The **$I_C$-axis intercept** ($V_{CE} = 0$) is $I_C = V_{CC}/(R_C + R_E)$: the short-circuit current that would flow if you placed a wire from collector to emitter, or equivalently the current of a transistor in hard saturation (less the 0.2 V).

The slope of the line is $-1/(R_C + R_E)$. Changing $V_{CC}$ slides it parallel to itself; changing the resistors rotates it about the $V_{CE}$ intercept.

### Choosing the Q-point

The load line shows the whole range of states the circuit can reach. When an amplifier processes a signal, its operating point moves up and down along the load line around the Q-point. It can move up until the transistor saturates (at $V_{CE} \approx 0.2$ V) and down until it cuts off ($I_C = 0$, $V_{CE} = V_{CC}$, in the simple circuit without a separate AC load). The Problem Set 2 solutions list the criteria: choose a Q-point that allows enough output swing, reasonable current levels, and keeps the amplifier in the desired region, usually the forward active region. For the largest symmetric swing in the simple circuit, the Q-point goes near the middle of the active part of the load line. (When capacitors connect a separate load, the signal follows a different, steeper *AC load line* through the same Q-point; that belongs to Chapter 5.)

> **Worked example 4.5: fixed-bias design, and what one resistor cannot do**
>
> A transistor has its collector connected through $R_C = 2.2\ \text{k}\Omega$ to $V_{CC} = 12$ V, its emitter grounded ($R_E = 0$), and its base fed from $V_{CC}$ through a single resistor $R_B$: the **fixed-bias** circuit. This is the circuit of Figure 5 in Laboratory No. 2, with our own values. The transistor you measured has $\beta_F = 150$. Choose $R_B$ for $V_{CE} = 6$ V, then find the Q-point if the transistor is replaced by one with $\beta_F = 100$, 250 or 300.
>
> **Design.** $V_{CE} = 6$ V means 6 V across $R_C$, so $I_C = 6/2200 = 2.727$ mA. The base current needed is $I_B = I_C/\beta_F = 2.727/150 = 18.18\ \mu\text{A}$. The base loop is $V_{CC} = I_B R_B + V_{BE}$, so
>
> $R_B = (V_{CC} - V_{BE})/I_B = (12 - 0.7)/18.18\ \mu\text{A} = 621.5\ \text{k}\Omega$. The nearest 5 per cent standard value is $620\ \text{k}\Omega$.
>
> **Check with the standard value.** $I_B = 11.3/620\ \text{k}\Omega = 18.23\ \mu\text{A}$, $I_C = 150 \times 18.23\ \mu\text{A} = 2.734$ mA, $V_{CE} = 12 - 2.2 \times 2.734 = 5.985$ V. Close enough.
>
> **The load line.** Intercepts at $V_{CE} = 12$ V and $I_C = 12/2.2\ \text{k}\Omega = 5.455$ mA.
>
> **Now change the transistor.** The base current does not depend on the transistor at all (only on $V_{CC}$, $V_{BE}$ and $R_B$), so it stays at 18.23 μA, and the collector current is simply proportional to $\beta_F$:
>
> | $\beta_F$ | $I_C$ (mA) | $V_{CE}$ (V) | Region |
> |---|---|---|---|
> | 100 | 1.823 | 7.990 | active |
> | 150 | 2.734 | 5.985 | active |
> | 250 | 4.556 | 1.976 | active, near saturation |
> | 300 | 5.468 predicted | $-0.03$ predicted | saturated: actually $V_{CE} = 0.2$ V, $I_C = 11.8/2.2\ \text{k}\Omega = 5.364$ mA |
>
> The boundary is where $\beta_F \times 18.23\ \mu\text{A}$ equals the saturation current $(12 - 0.2)/2.2\ \text{k}\Omega = 5.364$ mA, that is $\beta_F = 294.3$. A 2N3904 with a beta near the top of its normal range would sit in saturation and amplify nothing.

<!-- visual:f4-4 -->

Figure f4-4 draws this example. The load line is fixed by $V_{CC}$ and $R_C$; the base current is fixed by $R_B$; but the output curve that corresponds to 18.23 μA depends on which transistor is in the socket. As $\beta_F$ goes from 100 to 250, the Q-point slides along the load line from 8 V almost down to the saturation knee. With $\beta_F = 150$ the available swing is from $V_{CE} = 5.985$ V down to 0.2 V (5.785 V) or up to 12 V (6.015 V), so the largest symmetric swing is 5.785 V peak; with $\beta_F = 250$ it is only $1.976 - 0.2 = 1.776$ V.

This is exactly what Laboratory No. 2 has you discover with real parts: choose $R_B$ for $V_{\text{out}} \approx 7$ V using your highest-beta 2N3904, then plug in the lowest-beta one and measure again. The lab's question 5.1, about which factors limit how closely you can hit the desired output voltage, has several answers you can now name: the 5 per cent standard-value steps and tolerances of $R_B$ and $R_L$, the uncertainty of $V_{BE}$, the accuracy of your $\beta_F$ reading (including the step-zero setting), and the fact that $\beta_F$ itself depends on the $V_{CE}$ and $I_C$ at which it was measured. The dominant one, by far, is the $\beta_F$ uncertainty itself: in the fixed-bias circuit, $I_C$ is directly proportional to $\beta_F$, so every uncertainty in $\beta_F$ passes straight into the Q-point.

## 4.6 Bias circuits

### The problem

*Biasing* a transistor means choosing the DC currents and voltages at which it sits, its Q-point, and building a resistor network that puts it there. Worked example 4.5 showed that the obvious network, a single resistor from the supply to the base, sets the base current, and therefore sets $I_C = \beta_F I_B$ in direct proportion to the least reliable number in the transistor. We want a network that sets the *collector* current instead, so that any transistor of the right type gives nearly the same Q-point. The course's handout "Transistor Bias Stability as a Function of $\beta_F$ Variations" and Experiment 1 of Laboratory No. 3 compare three networks. We take them in order of increasing stability.

<!-- visual:f4-5 -->

Figure f4-5 shows the three circuits side by side, and the Thevenin reduction that lets us analyse all three with one formula.

### Scheme 1: fixed base bias

One resistor $R_B$ from $V_{CC}$ to the base, emitter grounded. The base loop gives $V_{CC} = I_B R_B + V_{BE}$, so

$$
I_B = \frac{V_{CC} - V_{BE}}{R_B}, \qquad I_C = \beta_F\,\frac{V_{CC} - V_{BE}}{R_B} .
$$

The collector current is proportional to $\beta_F$. Doubling $\beta_F$ doubles $I_C$. We have already seen the consequence.

### Scheme 2: single base resistor with an emitter resistor

Keep the single base resistor but put a resistor $R_E$ between the emitter and ground. This is Figure 1 of the bias-stability handout and Figure 1a of Laboratory No. 3. Apply Kirchhoff's voltage law around the base loop, from $V_{CC}$ through $R_B$, across the base-emitter junction, and through $R_E$ to ground:

$$
V_{CC} = I_B R_B + V_{BE} + I_E R_E .
$$

The unknowns are $I_B$ and $I_E$, but they are tied by $I_E = (\beta_F + 1)I_B$. Substitute:

$$
V_{CC} = I_B R_B + V_{BE} + (\beta_F + 1) I_B R_E = V_{BE} + I_B\big(R_B + (\beta_F + 1)R_E\big) .
$$

Solve for $I_B$ and multiply by $\beta_F$:

$$
I_B = \frac{V_{CC} - V_{BE}}{R_B + (\beta_F + 1)R_E}, \qquad
I_C = \frac{\beta_F\,(V_{CC} - V_{BE})}{R_B + (\beta_F + 1)R_E} .
$$

The handout writes the same result with $\beta_F R_E$ in place of $(\beta_F + 1)R_E$, because it uses $I_E \approx I_C$ in the loop equation. For $\beta_F \approx 100$ the two differ by one per cent; we keep the exact form.

Look at the denominator. The term $(\beta_F + 1)R_E$ is the emitter resistor *as seen from the base*: a current $I_B$ into the base produces $(\beta_F + 1)I_B$ through $R_E$, so the voltage across $R_E$ is what $I_B$ would produce in a resistor $(\beta_F + 1)$ times larger. (This "resistance multiplied by beta plus one" reappears in Chapter 5 as the input resistance of an amplifier with an emitter resistor.) Now $\beta_F$ appears in both the numerator and the denominator. If the denominator were *only* $(\beta_F + 1)R_E$, the betas would nearly cancel and $I_C \approx (V_{CC} - V_{BE})/R_E$, independent of the transistor. The base resistor spoils the cancellation. And in this circuit $R_B$ cannot be small: it alone must drop $V_{CC} - V_{BE} - V_E$ while carrying only the small base current, so it comes out huge.

The handout's example shows the size of the problem. With $V_{CC} = 15$ V, $R_E = 2.2\ \text{k}\Omega$ and a design for $I_C = 4$ mA at $\beta_F = 100$, it finds $R_B = 138\ \text{k}\Omega$, which is not at all small compared with $\beta_F R_E = 220\ \text{k}\Omega$, so the cancellation is poor. Its table then shows $I_C$ ranging from about 2.9 mA at $\beta_F = 50$ to 5.4 mA at $\beta_F = 300$, a change of 2.5 mA. Better than proportional, but still poor.

### Scheme 3: the voltage-divider (two-resistor) bias

The cure is to feed the base from a *voltage divider* that is stiff enough that the small base current barely loads it. Resistor $R_2$ runs from $V_{CC}$ to the base and $R_1$ from the base to ground; $R_E$ stays in the emitter. This is Figure 2a of the handout and Figure 1b of Laboratory No. 3, and we follow their labels ($R_1$ is the lower resistor).

**Thevenin reduction.** The divider and supply, seen from the base terminal, form a linear two-terminal network, so by Thevenin's theorem they can be replaced by one source in series with one resistor. The Thevenin voltage is the open-circuit voltage at the base node (transistor removed), which is the unloaded divider output:

$$
V_{TH} = V_{CC}\,\frac{R_1}{R_1 + R_2} .
$$

The Thevenin resistance is the resistance seen looking back into the base node with the supply replaced by a short circuit. Both resistors then run from the base node to ground, so they are in parallel:

$$
R_{TH} = R_1 \parallel R_2 = \frac{R_1 R_2}{R_1 + R_2} .
$$

(The handout calls these $V_B$ and $R_B$; we keep the subscript TH so that $V_B$ can keep meaning the actual base voltage.) After the reduction, the circuit looks exactly like Scheme 2 with $V_{CC}$ replaced by $V_{TH}$ and $R_B$ by $R_{TH}$ (Figure f4-5, last panel). The same loop equation therefore gives the central result of the chapter:

$$
\boxed{\;I_C = \frac{\beta_F\,(V_{TH} - V_{BE})}{R_{TH} + (\beta_F + 1)R_E}\;}
$$

All three schemes are special cases. Scheme 2 is $V_{TH} = V_{CC}$, $R_{TH} = R_B$. Scheme 1 is that with $R_E = 0$, when the formula collapses to $\beta_F(V_{CC} - V_{BE})/R_B$.

**Why the divider wins.** The difference is that $V_{TH}$ and $R_{TH}$ are now two independent design numbers: two resistors give two degrees of freedom, whereas in Scheme 2 the single resistor $R_B$ was forced to a huge value by the need to drop $V_{CC} - V_{BE} - V_E$ at a tiny base current. In the divider we first pick $V_{TH}$ to give the emitter voltage we want, and then pick $R_{TH}$ as small as we like (at the price of more divider current from the supply), in particular much smaller than $(\beta_F + 1)R_E$. When $R_{TH} \ll (\beta_F + 1)R_E$, the denominator is dominated by the beta term and

$$
I_C \approx \frac{\beta_F}{\beta_F + 1}\cdot\frac{V_{TH} - V_{BE}}{R_E} \approx \frac{V_{TH} - V_{BE}}{R_E} ,
$$

which contains no transistor parameter except the well-behaved $V_{BE}$. The handout puts the same idea physically: the aim is to hold the voltage across the emitter resistor constant. The base-emitter drop is essentially constant, so if the drop $I_B R_{TH}$ is kept small, the emitter voltage is fixed at about $V_{TH} - V_{BE}$, and the emitter current is that voltage divided by $R_E$, whatever the transistor's beta.

You can also see it as **negative feedback**. Suppose a higher-beta transistor tries to pass more collector current. The emitter current rises, so the emitter voltage rises. The base voltage is pinned by the stiff divider, so $V_{BE}$ would have to fall, and because $I_C$ depends exponentially on $V_{BE}$, even a small fall throttles the current back. The emitter resistor senses the output current and subtracts it from the input: the definition of negative feedback that Chapter 8 develops in general.

### A design procedure

The handout's method, in general form:

1. Choose the Q-point current $I_C$ and the emitter resistor $R_E$ (this fixes the emitter voltage $V_E \approx I_C R_E$), and the collector resistor for the desired $V_{CE}$.
2. Choose $R_{TH}$ small compared with $\beta_F R_E$. The handout's rule of thumb is $R_{TH} \le 10 R_E$, which "will give good bias stability over a wide range of $\beta_F$ values".
3. Solve the boxed formula for the Thevenin voltage: $V_{TH} = V_{BE} + I_C\big(R_{TH} + (\beta_F + 1)R_E\big)/\beta_F$, using a nominal (or the lowest expected) $\beta_F$.
4. Convert $V_{TH}$ and $R_{TH}$ into the two divider resistors.

For step 4 there is a neat closed form. Since $R_1/(R_1 + R_2) = V_{TH}/V_{CC}$, the Thevenin resistance is $R_{TH} = R_2\cdot R_1/(R_1 + R_2) = R_2 V_{TH}/V_{CC}$; and since $R_2/(R_1 + R_2) = 1 - V_{TH}/V_{CC}$, it is also $R_{TH} = R_1(1 - V_{TH}/V_{CC})$. Therefore

$$
R_2 = R_{TH}\,\frac{V_{CC}}{V_{TH}}, \qquad R_1 = R_{TH}\,\frac{V_{CC}}{V_{CC} - V_{TH}} .
$$

Check: their parallel combination is $R_{TH}V_{CC}\big/\big(V_{TH} + (V_{CC} - V_{TH})\big) = R_{TH}$, and their divider ratio is $R_1/(R_1 + R_2) = \frac{1}{V_{CC} - V_{TH}}\big/\big(\frac{1}{V_{CC} - V_{TH}} + \frac{1}{V_{TH}}\big) = V_{TH}/V_{CC}$. Finally, round to standard values and recompute $I_C$ with the values you actually used.

Why not make $R_{TH}$ as small as possible, even zero? The handout gives the reason: the base is where an AC input signal is connected (through a coupling capacitor), and a very small $R_{TH}$ would short that signal to ground, just as a base tied straight to a battery would. A small $R_{TH}$ also means a large divider current wasted from the supply. The rule $R_{TH} \approx 10 R_E$ is a compromise between DC stability and AC input resistance; Chapter 5 quantifies the AC side.

The handout's own example continues its Scheme 2 design ($V_{CC} = 15$ V, $R_E = 2.2\ \text{k}\Omega$, $I_C = 4$ mA) with $R_{TH} = 22\ \text{k}\Omega$. It finds $V_{TH} = 10.4$ V and standard values $R_1 = 68\ \text{k}\Omega$, $R_2 = 33\ \text{k}\Omega$ (our closed form gives 71.7 kΩ and 31.7 kΩ before rounding), and then shows $I_C$ moving only from about 3.7 mA to 4.3 mA as $\beta_F$ goes from 50 to 300, a change of 0.6 mA instead of 2.5 mA.

> **Worked example 4.6: the Laboratory No. 3 comparison**
>
> Experiment 1 of Laboratory No. 3 uses $V_{CC} = 15$ V, $R_E = 1.0\ \text{k}\Omega$, $R_L = 6.8\ \text{k}\Omega$ (the collector resistor) and a target $I_C = 1.0$ mA, which puts 6.8 V across $R_L$, about 1 V across $R_E$, about 7.2 V across the transistor, and therefore $V_{CG} \approx 8.2$ V from collector to ground. You design each circuit for your lowest-beta transistor and then swap in the others. Suppose your four 2N3904s measured $\beta_F = 120$, 150, 185 and 230 (a spread of 1.92:1, inside the lab's requested 1.5:1 to 2:1). Take $V_{BE} = 0.7$ V.
>
> **Circuit 1a (single resistor $R_2$ plus $R_E$).** Design for $\beta_F = 120$: $I_B = 1.0/120 = 8.333\ \mu\text{A}$, $I_E = 121\times 8.333\ \mu\text{A} = 1.00833$ mA, $V_E = 1.00833$ V, $V_B = 1.70833$ V. The resistor drops $15 - 1.70833 = 13.2917$ V at 8.333 μA, so $R_2 = 13.2917/8.333\times10^{-6} = 1595\ \text{k}\Omega$. (The lab asks you to build this odd value from standard parts to the nearest whole kilohm.)
>
> For each transistor, $I_C = \beta_F(15 - 0.7)/\big(1595\ \text{k}\Omega + (\beta_F + 1)\times 1\ \text{k}\Omega\big)$ and $V_{CG} = 15 - 6.8\ \text{k}\Omega \times I_C$.
>
> **Circuit 1b (divider, $R_{TH} = 10\ \text{k}\Omega$ as the lab specifies).** Step 3 of the procedure: $V_{TH} = 0.7 + 1.0\ \text{mA}\times(10\ \text{k}\Omega + 121\times1\ \text{k}\Omega)/120 = 0.7 + 0.0833 + 1.00833 = 1.7917$ V. Step 4: $R_2 = 10\ \text{k}\Omega \times 15/1.7917 = 83.72\ \text{k}\Omega$, use 82 kΩ; $R_1 = 10\ \text{k}\Omega \times 15/(15 - 1.7917) = 11.36\ \text{k}\Omega$, use 11 kΩ (the lab requires the closest 5 per cent values). With these, $V_{TH} = 15\times 11/93 = 1.7742$ V and $R_{TH} = 82\times11/93 = 9.699\ \text{k}\Omega$.
>
> | $\beta_F$ | 1a: $I_C$ (mA) | 1a: $V_{CG}$ (V) | 1b: $I_C$ (mA) | 1b: $V_{CG}$ (V) |
> |---|---|---|---|---|
> | 120 | 1.000 | 8.20 | 0.986 | 8.29 |
> | 150 | 1.229 | 6.65 | 1.003 | 8.18 |
> | 185 | 1.485 | 4.90 | 1.015 | 8.09 |
> | 230 | 1.801 | 2.75 | 1.026 | 8.02 |
>
> Sample calculation for 1b at $\beta_F = 230$: $I_C = 230\times(1.7742 - 0.7)/(9699 + 231\times1000) = 247.07/240{,}699\ \text{A} = 1.026$ mA, and $V_{CG} = 15 - 6.8\times1.026 = 8.02$ V.
>
> Across the same four transistors, the single-resistor circuit's collector voltage wanders over 5.45 V (and at $\beta_F = 230$ leaves only $V_{CE} = 2.75 - 1.81 = 0.94$ V, close to saturation), while the divider circuit's stays within 0.27 V. This is the answer to the laboratory's questions 1.3 and 1.4: in 1a the huge $R_2$ makes the base current nearly independent of the transistor, so $I_C$ follows $\beta_F$; in 1b the stiff divider fixes the base *voltage*, the emitter follows it, and $R_E$ fixes the current.

## 4.7 Stability against beta, quantified

### A sensitivity number

"More stable" should be a number. Define the **beta sensitivity** of the collector current as the fractional change in $I_C$ per fractional change in $\beta_F$:

$$
S = \frac{\beta_F}{I_C}\,\frac{\partial I_C}{\partial \beta_F} .
$$

$S = 1$ means that a 10 per cent rise in beta raises the current by 10 per cent; $S = 0.05$ means it raises the current by only 0.5 per cent.

**Derivation.** Write the boxed formula as $I_C = \beta_F K/D$, with $K = V_{TH} - V_{BE}$ (independent of $\beta_F$) and $D = R_{TH} + (\beta_F + 1)R_E$, so $\partial D/\partial\beta_F = R_E$. By the quotient rule,

$$
\frac{\partial I_C}{\partial \beta_F} = K\,\frac{D - \beta_F R_E}{D^2} = K\,\frac{R_{TH} + R_E}{D^2} .
$$

(The numerator simplified because $D - \beta_F R_E = R_{TH} + R_E$.) Multiply by $\beta_F/I_C = D/K$:

$$
\boxed{\;S = \frac{R_{TH} + R_E}{R_{TH} + (\beta_F + 1)R_E}\;}
$$

Check the limits. With $R_E = 0$ (fixed bias), $S = R_{TH}/R_{TH} = 1$: the current is proportional to beta, as we knew. With $R_{TH} = 0$, $S = R_E/\big((\beta_F + 1)R_E\big) = 1/(\beta_F + 1)$, tiny. With the handout's rule $R_{TH} = 10R_E$ and $\beta_F = 100$, $S = 11R_E/111R_E = 0.099$: about a tenth of the fixed-bias sensitivity.

For the Laboratory No. 3 circuits at $\beta_F = 150$: circuit 1a has $S = (1595 + 1)/(1595 + 151) = 0.914$, barely better than fixed bias; circuit 1b has $S = (9.699 + 1)/(9.699 + 151) = 0.0666$, nearly fourteen times better.

### Large changes

Beta does not change by small amounts; it changes by factors of 2 or more. For a finite change from $\beta_1$ to $\beta_2$, divide the boxed formula at the two values (everything except $\beta_F$ cancels):

$$
\frac{I_C(\beta_2)}{I_C(\beta_1)} = \frac{\beta_2}{\beta_1}\cdot\frac{R_{TH} + (\beta_1 + 1)R_E}{R_{TH} + (\beta_2 + 1)R_E} .
$$

The first factor is the fixed-bias change; the second factor is the correction the emitter resistor provides, and it is always less than 1 when $\beta_2 > \beta_1$. For the divider in Worked example 4.6, with $\beta_1 = 120$ and $\beta_2 = 230$: $(230/120)\times(9.699 + 121)/(9.699 + 231) = 1.9167\times 0.5430 = 1.0408$, a 4.1 per cent rise, matching $1.026/0.986$ from the table.

This formula also answers the design question in reverse. Suppose beta may lie anywhere between $\beta_{\min}$ and $\beta_{\max}$ and you can tolerate a current ratio of at most $r$ (for example $r = 1.05$ for 5 per cent). The condition $I_C(\beta_{\max}) \le r\,I_C(\beta_{\min})$ reads $\beta_{\max}\big(R_{TH} + (\beta_{\min} + 1)R_E\big) \le r\,\beta_{\min}\big(R_{TH} + (\beta_{\max} + 1)R_E\big)$. Collect the $R_{TH}$ terms on the left; if $\beta_{\max} > r\beta_{\min}$ (the usual case), dividing by the positive number $\beta_{\max} - r\beta_{\min}$ keeps the inequality's direction:

$$
R_{TH} \le R_E\,\frac{r\,\beta_{\min}(\beta_{\max} + 1) - \beta_{\max}(\beta_{\min} + 1)}{\beta_{\max} - r\,\beta_{\min}} .
$$

If the numerator is negative, no divider can meet the specification with that $R_E$; you would need feedback of another kind. Exercise 13 applies this bound.

### The cost of finite beta, and the other error sources

Even with $R_{TH} = 0$ the current is not exactly $(V_{TH} - V_{BE})/R_E$. Divide numerator and denominator of the boxed formula by $\beta_F$:

$$
I_C = \frac{V_{TH} - V_{BE}}{R_E}\cdot\frac{1}{1 + \dfrac{1 + R_{TH}/R_E}{\beta_F}} .
$$

So the current falls short of the ideal value by roughly the fraction $(1 + R_{TH}/R_E)/\beta_F$ when that fraction is small: that fraction is 0.11 for $R_{TH} = 10R_E$ and $\beta_F = 100$, and the exact shortfall is $1 - 1/1.11 = 9.9$ per cent. That is why step 3 of the design procedure uses the real $\beta_F$, not infinity.

The other uncertain quantity is $V_{BE}$. Differentiating the boxed formula with respect to $V_{BE}$ gives $\partial I_C/\partial V_{BE} = -\beta_F/\big(R_{TH} + (\beta_F + 1)R_E\big) \approx -1/R_E$. An error of $\Delta V_{BE}$ therefore changes the current by about $\Delta V_{BE}/R_E$, which is the fraction $\Delta V_{BE}/V_E$ of the current. With the Laboratory No. 3 choice $V_E \approx 1$ V, a 0.1 V uncertainty in $V_{BE}$ is a 10 per cent uncertainty in $I_C$; with the handout's $V_E = 8.8$ V it is about 1 per cent. A large emitter voltage buys stability against $V_{BE}$ (and, beyond the course, against its drift of about $-2$ mV/°C), but it spends supply voltage that the collector can no longer swing through. Good bias design balances the two.

### What about the gain the emitter resistor costs?

An emitter resistor stabilises DC by feedback, and the same feedback reduces the AC gain of a common-emitter amplifier drastically: Laboratory No. 3 derives the gain $-R_L/R_E$ for an unbypassed emitter, which is only $-6.8$ for its values. Problem Set 2, Problem 5 asks how to have both, and its solution is a large capacitor (which the solutions call a "Big Fat Capacitor") in parallel with $R_E$. At DC a capacitor is an open circuit, so the bias analysis of this section is untouched; at signal frequencies it shorts $R_E$ and restores the gain. Chapter 5 analyses this.

### Watch the Q-point move

<!-- visual:i4-2 -->

The interactive above puts the three schemes side by side. Pick a scheme, set the resistors (the defaults are the Laboratory No. 3 circuits of Worked example 4.6), and drag the beta slider from 50 to 400. Two plots update: the load line on the output characteristics with the Q-point, and the curve of $I_C$ against $\beta_F$ with your current beta marked. Notice that for the fixed and single-resistor schemes the Q-point slides along the load line and runs into saturation, while for the divider it barely moves; then shrink $R_E$ in the divider scheme, or raise $R_{TH}$, and watch the divider's curve tilt towards the others.

> **The poor transistor with beta equal to 10**
>
> Problem Set 2, Problem 3 pushes the idea to an extreme: a divider with a 1 kΩ lower resistor and a 100 Ω emitter resistor is designed for $I_C = 4$ mA assuming beta is large, and then fitted with "a really bad transistor" with $\beta = 10$. The course's solution finds $I_C \approx 1.9$ mA. The circuit still works as an amplifier, at about half the current, with a transistor ten times worse than any real 2N3904. Exercise 9 repeats the analysis with our own numbers.

## 4.8 The PNP transistor

### Characterising a PNP on the curve tracer

Step 7 of Laboratory No. 2, Experiment 5, repeats the measurement on a 2N3906, the PNP complement of the 2N3904: 10 steps of 5 μA, with $\beta_F$ computed at collector-emitter voltages of $-5$ and $-10$ V. Everything is mirrored. The collector is negative with respect to the emitter, the base current flows *out* of the base, and the collector current flows *out* of the collector, so with NPN-style reference directions all three quantities are negative. The curve tracer has polarity switches for the collector sweep and the base steps, and the course's step-zero handout tells you to park the zero-signal dot in the *upper right* corner of the screen for a PNP device, instead of the lower left for an NPN, so the family is drawn in the third quadrant hanging down from the top. The same handout notes that you will need to redo the step-zero calibration after measuring a PNP.

The numbers you compute are still positive: $\beta_F = I_C/I_B$ is a ratio of two currents of the same sign, and the same is true of $\beta_o$. A PNP's characteristics are the NPN's reflected through the origin, with $V_{EC}$ replacing $V_{CE}$ and $V_{EB}$ replacing $V_{BE}$.

### Biasing a PNP

The natural PNP circuit hangs upside down: emitter resistor $R_E$ from $V_{CC}$ down to the emitter, collector resistor $R_C$ from the collector down to ground, and the divider $R_2$ (top) and $R_1$ (bottom) at the base as before. The Thevenin reduction is identical: $V_{TH} = V_{CC}R_1/(R_1 + R_2)$ and $R_{TH} = R_1 \parallel R_2$. The base loop now runs from $V_{CC}$ down through $R_E$, across the emitter-base junction (emitter 0.7 V *above* base), and through $R_{TH}$ to the Thevenin source (base current flowing *out* of the base into $R_{TH}$):

$$
V_{CC} = I_E R_E + V_{EB} + I_B R_{TH} + V_{TH} .
$$

With $I_B = I_E/(\beta_F + 1)$,

$$
I_E = \frac{V_{CC} - V_{EB} - V_{TH}}{R_E + R_{TH}/(\beta_F + 1)} .
$$

This is the form used in the Problem Set 2 solution to Problem 4 (a PNP divider problem from the assigned textbook). It is the NPN result in disguise: the quantity $V_{CC} - V_{TH}$ is the Thevenin voltage measured *downwards from the supply*, which is what the emitter of a PNP cares about, and $R_{TH}/(\beta_F + 1)$ is the base resistance as seen from the emitter.

> **Worked example 4.7: a PNP divider bias**
>
> $V_{CC} = 12$ V; $R_2 = 15\ \text{k}\Omega$ from $V_{CC}$ to the base; $R_1 = 33\ \text{k}\Omega$ from the base to ground; $R_E = 1.5\ \text{k}\Omega$ from $V_{CC}$ to the emitter; $R_C = 3.3\ \text{k}\Omega$ from the collector to ground; $\beta_F = 100$, $V_{EB} = 0.7$ V. Find the Q-point.
>
> **Thevenin.** $V_{TH} = 12\times 33/48 = 8.25$ V and $R_{TH} = 15\times33/48 = 10.3125\ \text{k}\Omega$.
>
> **Emitter current.** $I_E = (12 - 0.7 - 8.25)/(1500 + 10312.5/101) = 3.05/(1500 + 102.1) = 3.05/1602.1 = 1.9037$ mA.
>
> **Collector current and voltages.** $I_C = \alpha_F I_E = (100/101)\times1.9037 = 1.8849$ mA. The emitter sits at $V_E = 12 - 1.5\times1.9037 = 9.144$ V; the base at $V_E - 0.7 = 8.444$ V (check: $V_{TH} + I_B R_{TH} = 8.25 + 0.018849\times10.3125 = 8.444$ V); the collector at $V_C = I_C R_C = 1.8849\times3.3 = 6.220$ V.
>
> **Region check.** $V_{EC} = 9.144 - 6.220 = 2.924$ V $> 0.2$ V: forward active. The PNP load line is $V_{EC} = V_{CC} - I_C R_C - I_E R_E \approx 12 - I_C\times 4.8\ \text{k}\Omega$, and the Q-point $(2.92\ \text{V}, 1.885\ \text{mA})$ lies on it: $12 - 1.8849\times3.3 - 1.9037\times1.5 = 2.924$ V.
>
> **Stability.** By the formula of Section 4.7, $S = (10.3125 + 1.5)/(10.3125 + 101\times1.5) = 11.8125/161.81 = 0.073$. Here $R_{TH} \approx 6.9R_E$, inside the handout's rule.

Why use PNP transistors at all? Because they let a current flow *from* the positive supply *into* a load that is referenced to ground, and because an NPN and a PNP together make push-pull output stages and level shifters that neither can make alone. Chapter 7 (differential pairs and power amplifiers) uses both.

## 4.9 Exercises

Unless stated otherwise, take $V_{BE} = 0.7$ V (or $V_{EB} = 0.7$ V for a PNP), $V_{CE(\text{sat})} = 0.2$ V and $V_T = 26$ mV, and use 5 per cent standard resistor values where a design is asked for.

1. **(Concept)** Name the region of operation of each transistor and justify it from the two junction biases. (a) NPN with $V_B = 0.7$ V, $V_E = 0$, $V_C = 5$ V. (b) NPN with $V_B = 2.7$ V, $V_E = 2.0$ V, $V_C = 2.2$ V. (c) NPN with $V_B = 0.3$ V, $V_E = 0$, $V_C = 6$ V. (d) PNP with $V_E = 5$ V, $V_B = 4.3$ V, $V_C = 1$ V.
2. **(Computation)** A transistor carries $I_E = 2.02$ mA and $I_C = 2.00$ mA. Find $I_B$, $\beta_F$ and $\alpha_F$. A second transistor has $\alpha_F = 0.995$; find its $\beta_F$, and explain in one sentence why a half-per-cent change in $\alpha_F$ matters so much.
3. **(Computation)** At a fixed base current a curve tracer shows $I_C = 3.00$ mA at $V_{CE} = 4$ V and $I_C = 3.12$ mA at $V_{CE} = 10$ V. Assuming straight-line Early behaviour, find the output resistance $r_o$, the Early voltage $V_A$, and the collector current at $V_{CE} = 20$ V.
4. **(Computation)** (Adapted from Laboratory No. 2, Experiment 5.) At $V_{CE} = 5$ V the traces for $I_B = 20$, 25 and 30 μA sit at $I_C = 3.40$, 4.30 and 5.15 mA. Compute $\beta_F$ at each step and $\beta_o$ for each interval. Is $\beta_F$ rising or falling with current in this range? Use the relation between $\beta_o$ and $\beta_F$ to justify your answer.
5. **(Concept and computation)** (Adapted from the course's step-zero handout.) The step-zero control is mis-set so that every step delivers 1 μA more than its label. The trace labelled 20 μA reads 3.57 mA and the trace labelled 25 μA reads 4.42 mA. The transistor's true $\beta_F = \beta_o = 170$ in this range. What values of $\beta_F$ would a student compute at the two traces, and what $\beta_o$? Which measurement is trustworthy, and why?
6. **(Proof)** Suppose that at fixed $V_{CE}$ the large-signal beta depends linearly on collector current, $\beta_F = a + b\,I_C$, with constants $a > 0$ and $b \ge 0$. (a) Show that $I_C = aI_B/(1 - bI_B)$ for $bI_B < 1$. (b) Prove that $\beta_o = \beta_F^2/a$, and hence that $\beta_o \ge \beta_F$. (c) Check (b) against the general formula $\beta_o = \beta_F + I_B\,d\beta_F/dI_B$. (d) Evaluate $I_C$, $\beta_F$ and $\beta_o$ for $a = 150$, $b = 10$ per mA and $I_B = 10\ \mu\text{A}$.
7. **(Computation)** A fixed-bias stage has $V_{CC} = 9$ V, $R_C = 1.8\ \text{k}\Omega$, $R_B = 390\ \text{k}\Omega$ from $V_{CC}$ to the base, emitter grounded, and $\beta_F = 120$. Find $I_B$, $I_C$, $V_{CE}$, the two load-line intercepts and the largest symmetric output swing (peak) about the Q-point. Above what value of $\beta_F$ would the transistor saturate?
8. **(Computation)** (Adapted from Problem Set 2, Problem 1.) An NPN transistor has $R_C = 5.6\ \text{k}\Omega$ to $V_{CC} = 9$ V and $R_E = 1.2\ \text{k}\Omega$ to ground, and its base is driven by an ideal voltage source $V_B$. Taking $I_C \approx I_E$, find the region, $I_C$ and $V_C$ for $V_B = 0$, 1.2 V and 2.7 V. In the saturated case find $I_B$ and the forced beta. Then find the base voltage at which the transistor just reaches the edge of saturation.
9. **(Design)** (Adapted from Problem Set 2, Problem 3.) A stage runs from $V_{CC} = 12$ V with a divider whose lower resistor is 1 kΩ and whose upper resistor is $R$, and an emitter resistor of 150 Ω. Take $V_{BE} = 0.6$ V. (a) Choose $R$ (standard value) for $I_C = 3$ mA assuming beta is very large. (b) With your standard value, what $I_C$ does a very-large-beta transistor actually give? (c) A really bad transistor with $\beta_F = 10$ is fitted. Find $I_C$ and the base voltage.
10. **(Design)** Bias a transistor with a single base resistor and an emitter resistor (Scheme 2): $V_{CC} = 12$ V, $R_E = 1\ \text{k}\Omega$, $I_C = 2$ mA at $\beta_F = 150$. Find $R_B$, choose a standard value, and tabulate $I_C$ for $\beta_F = 75$, 150 and 300.
11. **(Design)** Redo Exercise 10 with a voltage divider (Scheme 3), using the handout's rule $R_{TH} = 10R_E$. Find $V_{TH}$, $R_1$ and $R_2$, choose standard values, recompute $V_{TH}$ and $R_{TH}$, and tabulate $I_C$ for $\beta_F = 75$, 150 and 300. Compare the ratio $I_C(300)/I_C(75)$ with that of Exercise 10.
12. **(Proof)** Starting from $I_C = \beta_F(V_{TH} - V_{BE})/\big(R_{TH} + (\beta_F + 1)R_E\big)$, derive the beta sensitivity $S = (R_{TH} + R_E)/\big(R_{TH} + (\beta_F + 1)R_E\big)$. Prove that $0 < S \le 1$ for non-negative resistances (not both zero) and $\beta_F > 0$, with $S = 1$ exactly when $R_E = 0$. Evaluate $S$ at $\beta_F = 150$ for your designs of Exercises 10 and 11.
13. **(Design)** Beta may lie anywhere from 100 to 300 and the collector current must not vary by more than 5 per cent over that range. With $R_E = 1\ \text{k}\Omega$, what is the largest allowed $R_{TH}$? What variation does the rule of thumb $R_{TH} = 10R_E$ give instead?
14. **(Application)** (In the style of Problem Set 2, Problem 4.) A PNP stage has $V_{CC} = 15$ V, $R_2 = 27\ \text{k}\Omega$ from $V_{CC}$ to the base, $R_1 = 47\ \text{k}\Omega$ from the base to ground, $R_E = 2.2\ \text{k}\Omega$ from $V_{CC}$ to the emitter, $R_C = 3.3\ \text{k}\Omega$ from the collector to ground, and $\beta_F = 120$. Find $I_E$, $I_C$, $V_E$, $V_C$ and $V_{EC}$, confirm the region, and compute $S$.
15. **(Application)** (Adapted from Quiz 1, Problem 4.) An emitter follower has its collector tied directly to $V_{CC} = 18$ V, a divider $R_2$ (top) and $R_1$ (bottom) at the base, and $R_E$ from the emitter to ground. The design calls for $I_E = 6$ mA with $\beta_F = 180$. (a) Find $I_B$. (b) Choose $R_E$ so that the voltage across $R_E$ equals $V_{CE}$. (c) If the current through $R_2$ is to be 300 μA, find $R_1$ and $R_2$ and choose standard values. (d) Give the load-line intercepts and the Q-point. (e) Recompute $I_E$ with your standard values.
16. **(Concept)** (Adapted from Laboratory No. 3, Experiment 1, and Problem Set 2, Problem 5.) (a) In the divider circuit of Worked example 4.6 a student measures "collector to emitter" by clipping the oscilloscope probe tip to the collector and its ground clip to the emitter. The oscilloscope's ground is connected, through the mains earth, to the circuit's ground. What happens to the bias, and what will the student see? Why is the same measurement harmless with a battery-powered DMM? (b) A large capacitor is placed across $R_E$. Does it change any number in the DC analysis? (c) In one sentence each, explain why $V_{CG}$ varies so much more in circuit 1a than in circuit 1b.
17. **(Proof and application)** A transistor with $R_E = 0$ has collector resistor $R_C$ to $V_{CC}$. (a) Prove that, along the DC load line, the transistor dissipation $P = V_{CE}I_C$ is greatest at $V_{CE} = V_{CC}/2$ and equals $V_{CC}^2/(4R_C)$ there. (b) For a 2N3904 (take $BV_{CEO} = 40$ V and a 625 mW dissipation rating) with $R_C = 1\ \text{k}\Omega$, is $V_{CC} = 30$ V safe whatever the base drive? (c) Is $V_{CC} = 48$ V safe? Consider both the dissipation and the cutoff state.

### Solutions

> **Solution 4.1**
>
> (a) $V_{BE} = 0.7$ V: base-emitter forward biased. $V_{BC} = 0.7 - 5 = -4.3$ V: base-collector reverse biased. **Forward active** ($V_{CE} = 5$ V $> 0.2$ V).
>
> (b) $V_{BE} = 2.7 - 2.0 = 0.7$ V: forward. $V_{BC} = 2.7 - 2.2 = 0.5$ V: the base-collector junction is forward biased too. **Saturation**, with $V_{CE} = 0.2$ V exactly the saturation value.
>
> (c) $V_{BE} = 0.3$ V is far below the roughly 0.5 to 0.6 V at which a silicon junction conducts appreciably (each 60 mV less is ten times less current, so 0.4 V below 0.7 V is nearly seven decades less). **Cutoff**.
>
> (d) PNP: $V_{EB} = 5 - 4.3 = 0.7$ V, forward; $V_{CB} = 1 - 4.3 = -3.3$ V, so the collector is below the base and the base-collector junction of a PNP is reverse biased. **Forward active**, with $V_{EC} = 4$ V.

> **Solution 4.2**
>
> $I_B = I_E - I_C = 2.02 - 2.00 = 0.02$ mA $= 20\ \mu\text{A}$. $\beta_F = I_C/I_B = 2.00/0.02 = 100$. $\alpha_F = I_C/I_E = 2.00/2.02 = 0.990099$; check, $\beta_F/(\beta_F + 1) = 100/101 = 0.990099$.
>
> For $\alpha_F = 0.995$: $\beta_F = \alpha_F/(1 - \alpha_F) = 0.995/0.005 = 199$.
>
> A half-per-cent change in $\alpha_F$ halves the small fraction $1 - \alpha_F$ of emitter current lost to the base, and $\beta_F$ is the reciprocal of (nearly) that fraction, so it doubles.

> **Solution 4.3**
>
> The slope is $\Delta I_C/\Delta V_{CE} = (3.12 - 3.00)\ \text{mA}/(10 - 4)\ \text{V} = 0.02$ mA/V, so $r_o = 6\ \text{V}/0.12\ \text{mA} = 50\ \text{k}\Omega$.
>
> The straight line through $(4\ \text{V}, 3.00\ \text{mA})$ with slope 0.02 mA/V reaches $I_C = 0$ when $V_{CE}$ has decreased by $3.00/0.02 = 150$ V, at $V_{CE} = 4 - 150 = -146$ V. So $V_A = 146$ V.
>
> At 20 V: $I_C = 3.00 + 0.02\times(20 - 4) = 3.32$ mA. Check with the Early form: the extrapolated current at $V_{CE} = 0$ is $3.00 - 0.08 = 2.92$ mA, and $2.92(1 + 20/146) = 3.32$ mA.

> **Solution 4.4**
>
> $\beta_F$: $3.40/0.020 = 170.0$; $4.30/0.025 = 172.0$; $5.15/0.030 = 171.7$.
>
> $\beta_o$: $(4.30 - 3.40)/0.005 = 180$ for the interval 20 to 25 μA; $(5.15 - 4.30)/0.005 = 170$ for 25 to 30 μA.
>
> Since $\beta_o = \beta_F + I_B\,d\beta_F/dI_B$, the sign of $\beta_o - \beta_F$ is the sign of $d\beta_F/dI_B$. In the lower interval $\beta_o = 180$ exceeds $\beta_F \approx 171$, so $\beta_F$ is still rising (indeed 170 to 172). In the upper interval $\beta_o = 170$ is below $\beta_F \approx 172$, so $\beta_F$ has started to fall (172 to 171.7). The peak of $\beta_F$ is near 25 μA, about 4.3 mA.

> **Solution 4.5**
>
> The true base currents are 21 μA and 26 μA, so the true collector currents are $170\times21\ \mu\text{A} = 3.57$ mA and $170\times26\ \mu\text{A} = 4.42$ mA, as read.
>
> The student computes $\beta_F = 3.57/0.020 = 178.5$ and $4.42/0.025 = 176.8$: errors of $+5.0$ per cent and $+4.0$ per cent, equal to $\delta/I_B = 1/20$ and $1/25$.
>
> The student computes $\beta_o = (4.42 - 3.57)/0.005 = 170$: correct. The offset is common to both traces and cancels in the difference, so the small-signal beta is trustworthy and the large-signal beta is not. The error in $\beta_F$ is worst on the lowest steps, where $\delta/I_B$ is largest.

> **Solution 4.6**
>
> (a) Substitute $\beta_F = a + bI_C$ into $I_C = \beta_F I_B$: $I_C = aI_B + bI_CI_B$, so $I_C(1 - bI_B) = aI_B$ and, for $bI_B < 1$, $I_C = aI_B/(1 - bI_B)$.
>
> (b) Differentiate with the quotient rule: $\beta_o = dI_C/dI_B = \big(a(1 - bI_B) + abI_B\big)/(1 - bI_B)^2 = a/(1 - bI_B)^2$. From (a), $\beta_F = I_C/I_B = a/(1 - bI_B)$, so $1/(1 - bI_B) = \beta_F/a$ and $\beta_o = a(\beta_F/a)^2 = \beta_F^2/a$. Since $\beta_F = a + bI_C \ge a$, we get $\beta_o = \beta_F\cdot(\beta_F/a) \ge \beta_F$, with equality only if $b = 0$ (constant beta).
>
> (c) $\beta_F = a/(1 - bI_B)$ gives $d\beta_F/dI_B = ab/(1 - bI_B)^2$, so $\beta_F + I_B\,d\beta_F/dI_B = a/(1 - bI_B) + abI_B/(1 - bI_B)^2 = a\big((1 - bI_B) + bI_B\big)/(1 - bI_B)^2 = a/(1 - bI_B)^2$, the same as (b).
>
> (d) $bI_B = 10\ \text{mA}^{-1}\times0.010\ \text{mA} = 0.1$. $I_C = 150\times0.010/0.9 = 1.6667$ mA. $\beta_F = 1.6667/0.010 = 166.67$; check, $150 + 10\times1.6667 = 166.67$. $\beta_o = 166.67^2/150 = 185.19$.

> **Solution 4.7**
>
> $I_B = (9 - 0.7)/390\ \text{k}\Omega = 21.28\ \mu\text{A}$. $I_C = 120\times21.28\ \mu\text{A} = 2.554$ mA. $V_{CE} = 9 - 1.8\times2.554 = 4.403$ V, which is above 0.2 V, so the transistor is active.
>
> Load line $V_{CE} = 9 - 1.8\ \text{k}\Omega\times I_C$: intercepts $V_{CE} = 9$ V and $I_C = 9/1.8 = 5.0$ mA.
>
> Swing: downwards to saturation, $4.403 - 0.2 = 4.203$ V; upwards to cutoff, $9 - 4.403 = 4.597$ V. The largest symmetric swing is the smaller, 4.203 V peak.
>
> Saturation begins when $\beta_F I_B$ reaches $(9 - 0.2)/1.8\ \text{k}\Omega = 4.889$ mA, that is at $\beta_F = 4.889/0.02128 = 229.7$.

> **Solution 4.8**
>
> $V_B = 0$: cutoff; $I_C = 0$, $V_C = 9$ V.
>
> $V_B = 1.2$ V: assume active. $V_E = 0.5$ V, $I_E = 0.5/1.2 = 0.4167$ mA $\approx I_C$. $V_C = 9 - 5.6\times0.4167 = 6.667$ V; $V_{CE} = 6.167$ V $> 0.2$ V. Active.
>
> $V_B = 2.7$ V: assume active. $V_E = 2.0$ V, $I_E = 1.6667$ mA, $V_C = 9 - 5.6\times1.6667 = -0.333$ V: impossible, so saturated. With $V_{CE} = 0.2$ V: $V_C = 2.2$ V, $I_C = (9 - 2.2)/5.6 = 1.2143$ mA, $I_B = I_E - I_C = 1.6667 - 1.2143 = 0.4524$ mA, forced beta $= 1.2143/0.4524 = 2.68$.
>
> Edge of saturation: active-region equations with $V_C - V_E = 0.2$ V. With $I_E = (V_B - 0.7)/1.2\ \text{k}\Omega$ and $V_C = 9 - 5.6\ \text{k}\Omega\times I_E$: $9 - (5.6/1.2)(V_B - 0.7) = (V_B - 0.7) + 0.2$. Let $x = V_B - 0.7$: $9 - 4.6667x = x + 0.2$, so $x = 8.8/5.6667 = 1.5529$ V and $V_B = 2.2529$ V. (Check: $I_E = 1.2941$ mA, $V_C = 9 - 7.247 = 1.753$ V, $V_E = 1.553$ V, difference 0.200 V.)

> **Solution 4.9**
>
> (a) Very large beta: $I_E = I_C = 3$ mA and $I_B \approx 0$, so the divider is unloaded. $V_E = 3\ \text{mA}\times150\ \Omega = 0.45$ V and $V_B = 0.45 + 0.6 = 1.05$ V. The divider must give $12\times1\ \text{k}\Omega/(1\ \text{k}\Omega + R) = 1.05$ V, so $R = 1\ \text{k}\Omega\times(12 - 1.05)/1.05 = 10.43\ \text{k}\Omega$. The nearest standard value is 10 kΩ.
>
> (b) With $R = 10$ kΩ: $V_{TH} = 12/11 = 1.0909$ V and $R_{TH} = 1\ \text{k}\Omega \parallel 10\ \text{k}\Omega = 909.1\ \Omega$. For very large beta, $I_C = (1.0909 - 0.6)/150 = 3.273$ mA, 9 per cent above target because of rounding $R$ down.
>
> (c) $\beta_F = 10$: $I_C = 10\times(1.0909 - 0.6)/(909.1 + 11\times150) = 4.909/2559.1\ \text{A} = 1.918$ mA, or 58.6 per cent of the large-beta value. The base current is $I_C/10 = 0.1918$ mA, and it drops $0.1918\ \text{mA}\times909.1\ \Omega = 0.174$ V in $R_{TH}$, so $V_B = 1.0909 - 0.174 = 0.916$ V. (Check: $V_E = 0.316$ V, and $I_E = 0.316/150 = 2.11$ mA $= 11\times0.1918$ mA.)

> **Solution 4.10**
>
> From $I_C = \beta_F(V_{CC} - V_{BE})/\big(R_B + (\beta_F + 1)R_E\big)$: $R_B = \beta_F(V_{CC} - V_{BE})/I_C - (\beta_F + 1)R_E = 150\times11.3/0.002 - 151\times1000 = 847.5 - 151 = 696.5\ \text{k}\Omega$. Use 680 kΩ.
>
> $\beta_F = 75$: $I_C = 75\times11.3/(680 + 76)\ \text{k}\Omega = 847.5/756{,}000 = 1.121$ mA.
>
> $\beta_F = 150$: $I_C = 1695/831{,}000 = 2.040$ mA.
>
> $\beta_F = 300$: $I_C = 3390/981{,}000 = 3.456$ mA.
>
> A fourfold change in beta changes the current by the factor $3.456/1.121 = 3.08$.

> **Solution 4.11**
>
> $R_{TH} = 10\ \text{k}\Omega$. $V_{TH} = 0.7 + 2\ \text{mA}\times(10 + 151)\ \text{k}\Omega/150 = 0.7 + 0.1333 + 2.0133 = 2.8467$ V.
>
> $R_2 = 10\ \text{k}\Omega\times12/2.8467 = 42.15\ \text{k}\Omega$, use 43 kΩ. $R_1 = 10\ \text{k}\Omega\times12/(12 - 2.8467) = 13.11\ \text{k}\Omega$, use 13 kΩ.
>
> Actual values: $V_{TH} = 12\times13/56 = 2.7857$ V, $R_{TH} = 13\times43/56 = 9.982\ \text{k}\Omega$.
>
> $\beta_F = 75$: $I_C = 75\times2.0857/(9982 + 76{,}000) = 1.819$ mA. $\beta_F = 150$: $I_C = 312.86/160{,}982 = 1.943$ mA. $\beta_F = 300$: $I_C = 625.71/310{,}982 = 2.012$ mA.
>
> The ratio $I_C(300)/I_C(75) = 2.012/1.819 = 1.106$, against 3.08 for Exercise 10. (The design current 2 mA is missed by about 3 per cent at $\beta_F = 150$ because of standard-value rounding; choosing $R_1 = 12\ \text{k}\Omega$ and $R_2 = 39\ \text{k}\Omega$ instead gives 1.989 mA.)

> **Solution 4.12**
>
> Let $K = V_{TH} - V_{BE}$ and $D = R_{TH} + (\beta_F + 1)R_E$, so $I_C = \beta_F K/D$ and $\partial D/\partial\beta_F = R_E$. Quotient rule: $\partial I_C/\partial\beta_F = K(D - \beta_F R_E)/D^2 = K(R_{TH} + R_E)/D^2$. Multiply by $\beta_F/I_C = D/K$: $S = (R_{TH} + R_E)/D = (R_{TH} + R_E)/\big(R_{TH} + (\beta_F + 1)R_E\big)$.
>
> Bounds: numerator and denominator are positive, so $S > 0$. The denominator minus the numerator is $\beta_F R_E \ge 0$, so $S \le 1$, with equality exactly when $\beta_F R_E = 0$, that is $R_E = 0$.
>
> Exercise 10 ($R_{TH} = R_B = 680$ kΩ): $S = 681/831 = 0.8195$. Exercise 11 ($R_{TH} = 9.982$ kΩ): $S = 10.982/160.982 = 0.0682$, twelve times smaller.

> **Solution 4.13**
>
> Apply the bound of Section 4.7 with $\beta_{\min} = 100$, $\beta_{\max} = 300$, $r = 1.05$, $R_E = 1$ kΩ. Numerator: $1.05\times100\times301 - 300\times101 = 31{,}605 - 30{,}300 = 1305$. Denominator: $300 - 105 = 195$. So $R_{TH} \le 1305/195\ \text{k}\Omega = 6.692\ \text{k}\Omega$.
>
> With $R_{TH} = 10$ kΩ instead: $I_C(300)/I_C(100) = 300(10 + 101)/\big(100(10 + 301)\big) = 33{,}300/31{,}100 = 1.0707$, a 7.1 per cent variation. The rule of thumb is a reasonable starting point but does not by itself guarantee a 5 per cent specification over a 3:1 beta range.

> **Solution 4.14**
>
> $V_{TH} = 15\times47/74 = 9.527$ V; $R_{TH} = 27\times47/74 = 17.149\ \text{k}\Omega$.
>
> $I_E = (15 - 0.7 - 9.527)/(2200 + 17{,}149/121) = 4.773/(2200 + 141.7) = 2.038$ mA. $I_C = (120/121)\times2.038 = 2.021$ mA.
>
> $V_E = 15 - 2.2\times2.038 = 10.516$ V; $V_C = 3.3\times2.021 = 6.671$ V; $V_{EC} = 10.516 - 6.671 = 3.845$ V $> 0.2$ V: forward active.
>
> $S = (17.149 + 2.2)/(17.149 + 121\times2.2) = 19.349/283.349 = 0.0683$.

> **Solution 4.15**
>
> (a) $I_B = I_E/(\beta_F + 1) = 6/181$ mA $= 33.15\ \mu\text{A}$.
>
> (b) With the collector at 18 V, $V_{CE} + V_{RE} = 18$ V, so equal shares mean $V_E = 9$ V and $R_E = 9/6\ \text{mA} = 1.5\ \text{k}\Omega$ (a standard value).
>
> (c) $V_B = 9 + 0.7 = 9.7$ V. $R_2$ carries 300 μA and drops $18 - 9.7 = 8.3$ V: $R_2 = 8.3/0.3\ \text{mA} = 27.67\ \text{k}\Omega$, use 27 kΩ. Of the 300 μA, 33.15 μA goes into the base, so $R_1$ carries 266.85 μA at 9.7 V: $R_1 = 9.7/0.26685 = 36.35\ \text{k}\Omega$, use 36 kΩ.
>
> (d) Load line $V_{CE} = 18 - I_E\times1.5\ \text{k}\Omega$ (with $I_C \approx I_E$): intercepts 18 V and $18/1.5 = 12$ mA. Q-point $(9\ \text{V}, 6\ \text{mA})$, halfway along, on the base-current curve $I_B \approx 33\ \mu\text{A}$.
>
> (e) $V_{TH} = 18\times36/63 = 10.286$ V, $R_{TH} = 27\times36/63 = 15.43\ \text{k}\Omega$. $I_E = (10.286 - 0.7)/(1500 + 15{,}429/181) = 9.586/1585.2 = 6.047$ mA, within 1 per cent of the design.

> **Solution 4.16**
>
> (a) The ground clip connects the emitter to the oscilloscope ground, which is already connected to circuit ground through the mains earth. That short-circuits $R_E$. Now nothing limits the current except the transistor: the active-region formula would demand $I_C = 150\times(1.7742 - 0.7)/9699 = 16.6$ mA, far more than the collector circuit can deliver, $(15 - 0.2)/6.8\ \text{k}\Omega = 2.18$ mA. The transistor saturates, and the student sees about 0.2 V instead of about 7.2 V. A battery-powered DMM floats, with no connection to ground, so it measures the difference without changing the circuit. (This is the laboratory's questions 1.1 and 1.2.)
>
> (b) No. At DC a capacitor carries no current, so it is an open circuit and every DC equation is unchanged. It changes only the AC behaviour (Chapter 5).
>
> (c) In 1a the base resistor is so large (1595 kΩ against $\beta_F R_E = 150$ kΩ) that the base *current* is almost fixed, so $I_C$ follows $\beta_F$. In 1b the divider is stiff ($R_{TH} \approx 10$ kΩ, small against $\beta_F R_E$), so the base *voltage* is almost fixed, the emitter voltage follows it, and $R_E$ fixes the current.

> **Solution 4.17**
>
> (a) On the load line $I_C = (V_{CC} - V_{CE})/R_C$, so $P(V_{CE}) = V_{CE}(V_{CC} - V_{CE})/R_C$. This is a downward parabola in $V_{CE}$ with zeros at $0$ and $V_{CC}$. Its derivative $(V_{CC} - 2V_{CE})/R_C$ vanishes at $V_{CE} = V_{CC}/2$, and the second derivative $-2/R_C$ is negative, so that is the maximum: $P_{\max} = (V_{CC}/2)(V_{CC}/2)/R_C = V_{CC}^2/(4R_C)$.
>
> (b) $P_{\max} = 30^2/4000 = 0.225$ W $= 225$ mW, well under 625 mW; in cutoff $V_{CE} = 30$ V $< 40$ V. Safe for any base drive (at 25 °C).
>
> (c) $P_{\max} = 48^2/4000 = 0.576$ W, only 8 per cent under the rating with no allowance for temperature, and in cutoff the full 48 V appears across the transistor, exceeding $BV_{CEO} = 40$ V. Not safe: if the base is left open the transistor is exposed to its breakdown voltage.

## 4.10 Summary

A bipolar transistor is a current amplifier built from two junctions: a forward-biased base-emitter junction injects carriers, a thin base lets most of them through, and a reverse-biased collector junction collects them. Its currents obey $I_E = I_C + I_B$, $I_C = \beta_F I_B$ and $I_C = \alpha_F I_E$, and because $\beta_F = \alpha_F/(1 - \alpha_F)$ is the ratio of a large number to a small one, it varies widely from part to part. The whole craft of DC biasing is to build circuits whose operating point does not depend on it.

- The regions are cutoff (both junctions off), forward active (base-emitter on, $V_{CE} > 0.2$ V, $I_C = \beta_F I_B$) and saturation (both junctions on, $V_{CE} \approx 0.2$ V, $I_C < \beta_F I_B$). Assume a region, solve, and check.
- The input characteristic is a diode curve: 60 mV per decade of current, so $V_{BE} \approx 0.7$ V is a good constant. The output characteristics are nearly flat lines at $\beta_F I_B$, tilted by the Early effect, $I_C = \beta_F I_B(1 + V_{CE}/V_A)$, with output resistance $r_o \approx V_A/I_C$; they end at the breakdown voltages ($BV_{CEO} < BV_{CBO}$) and are bounded by the power hyperbola.
- The large-signal beta $\beta_F = I_C/I_B$ and the small-signal beta $\beta_o = \Delta I_C/\Delta I_B$ differ whenever $\beta_F$ depends on current: $\beta_o = \beta_F + I_B\,d\beta_F/dI_B$. A step-zero error corrupts $\beta_F$ but not $\beta_o$. Always quote the $I_C$ and $V_{CE}$ of a beta measurement.
- The large-signal model is a 0.7 V source at the base and a $\beta_F I_B$ source (active) or 0.2 V source (saturation) at the collector. The DC load line $V_{CE} = V_{CC} - I_C(R_C + R_E)$ runs from the open-circuit voltage $V_{CC}$ to the short-circuit current $V_{CC}/(R_C + R_E)$; the Q-point is where it meets the curve for the actual base current.
- Every bias scheme reduces to $I_C = \beta_F(V_{TH} - V_{BE})/\big(R_{TH} + (\beta_F + 1)R_E\big)$, with beta sensitivity $S = (R_{TH} + R_E)/\big(R_{TH} + (\beta_F + 1)R_E\big)$. Fixed bias has $S = 1$; a single base resistor with an emitter resistor is little better because $R_B$ is huge; a voltage divider with $R_{TH} \lesssim 10R_E$ makes $I_C \approx (V_{TH} - V_{BE})/R_E$ and $S$ of order 0.1 or less.
- PNP circuits are the mirror image, with $V_{EB}$, $V_{EC}$ and $I_E = (V_{CC} - V_{EB} - V_{TH})/\big(R_E + R_{TH}/(\beta_F + 1)\big)$.

The idea to carry forward is that good circuits are made from resistors, which are accurate, and use the transistor only for what it does reliably: produce a current that depends steeply on $V_{BE}$. The same idea, in the form $A_v \approx -R_L/R_E$, makes the amplifier gain of the next chapter nearly independent of beta too.

## Sources

Course: MIT OpenCourseWare, [6.101 Introductory Analog Electronics Laboratory, Spring 2007](https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/), course materials by Ron Roscoe. Materials used:

- Laboratory No. 2, Experiment 5 ("Bipolar transistors"): curve-tracer measurement of 2N3904 and 2N3906 characteristics, large-signal and small-signal beta at 5 V and 10 V, the Figure 5 fixed-bias circuit and question 5.1; with the attached notes "How to adjust the step-zero on the 575 curve tracer" and the Type 575 test set-up chart (collector family and beta example).
- Handout "Transistor Bias Stability as a Function of $\beta_F$ Variations" by Ron Roscoe: single-resistor and two-resistor bias circuits, Thevenin reduction, the rule of thumb $R_B \le 10R_E$, and its tables of collector current against beta.
- Problem Set 2 and Problem Set 2 Solutions: Problems 1 (regions and saturation), 3 (divider bias, the transistor with beta of 10), 4 (PNP divider bias) and 5 (emitter bypass capacitor, Q-point and load-line intercepts).
- Laboratory No. 3, Experiment 1 ("Transistor Biasing Schemes") and the introduction to Experiment 2 (the gain formula $-R_L/R_E$, and the comparison of in-circuit and curve-tracer beta).
- Quiz 1, Problem 4 (emitter-follower bias and load line).
- The course readings list, which assigns Neamen, *Microelectronic Circuit Analysis and Design*, 3rd ed. (McGraw-Hill, 2006), Chapter 5, for BJT definitions, V-I characteristics and breakdown, the common-emitter large-signal model and biasing (supplementary; the Early-effect and breakdown material of Section 4.3 follows the standard textbook treatment rather than a 6.101 handout).

Exercises 4 and 5 are adapted from Laboratory No. 2 and the step-zero notes; 8, 9 and 14 from Problem Set 2 (Problems 1, 3 and 4); 15 from Quiz 1, Problem 4; 16 from Laboratory No. 3 and Problem Set 2, Problem 5; 10 and 11 follow the design method of the bias-stability handout. All numbers in the worked examples and exercises are ours except where the text quotes the course's own results (the handout's current tables and the Problem Set 2 result of about 1.9 mA). The curve-tracer readings of Worked example 4.4 and the beta values of Worked example 4.6 are invented for illustration.

Supplementary: J. M. Early, "Effects of space-charge layer widening in junction transistors", *Proceedings of the IRE* 40 (1952), 1401–1406, the origin of the Early effect. The 2N3904 ratings quoted ($BV_{CEO} = 40$ V, $BV_{CBO} = 60$ V, $BV_{EBO} = 6$ V, 625 mW) are typical manufacturer datasheet values. The temperature coefficient of about $-2$ mV/°C for $V_{BE}$ and the rise of beta with temperature are standard device facts beyond the course.
