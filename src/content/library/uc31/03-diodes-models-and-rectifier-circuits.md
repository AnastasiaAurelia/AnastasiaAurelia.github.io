## 3.1 A one-way valve for electric current

Every piece of electronics you own runs on direct current (DC), a voltage that does not change sign. The wall socket delivers alternating current (AC): in North America a sine wave of 120 V RMS that reverses direction 120 times a second. Somewhere between the plug and the circuit board, something must let current flow one way and refuse to let it flow back. That something is the **diode**, and the circuits built around it, rectifiers, filters and regulators, are the first complete systems of analog electronics. In 6.101 Laboratory No. 2 students build three different unregulated power supplies from a transformer, diodes and capacitors, then add a Zener diode to steady the output. This chapter supplies the theory behind that lab.

The diode is also the first *nonlinear* device you meet. A resistor obeys Ohm's law: double the voltage and the current doubles. A diode does nothing of the kind. Below about half a volt of forward voltage a silicon diode conducts almost nothing; a tenth of a volt more and it conducts milliamperes; another tenth and it conducts tens of milliamperes. In reverse it conducts essentially nothing until, at a voltage that may be a few volts or a thousand, it suddenly breaks down. Nonlinearity means that the circuit-analysis tools of Chapters 1 and 2 (superposition, impedance, voltage dividers) no longer apply directly. We need new tools, and the course's syllabus lists them in the order this chapter follows:

- the diode equation, which describes the device exactly enough for almost every purpose (Sections 3.2 and 3.3),
- graphical load-line analysis, which solves a diode circuit by drawing (Section 3.4),
- simplified models (ideal, constant-drop, piecewise-linear) that turn the diode back into linear pieces, and the small-signal model, which linearises it for tiny signals (Sections 3.5 and 3.6),
- the family of special-purpose diodes and their limits, including how fast a diode can switch off (Section 3.7), and
- applications: rectifiers and their filter capacitors, Zener regulators, clippers, clamps and peak detectors (Sections 3.8 to 3.11).

An analogy will carry us a long way: a diode is a check valve in a water pipe, a flap that opens when pressure pushes it one way and closes when pressure reverses. Voltage plays the role of pressure and current the role of flow. The analogy breaks in three places, and each break is a section of this chapter. A real valve opens at one definite pressure; a diode "opens" gradually and exponentially (Section 3.2). A real valve can seal perfectly; a diode leaks a tiny reverse current and, pushed hard enough in reverse, breaks down, which the Zener diode turns into a virtue (Section 3.10). And a real flap closes instantly; a diode takes time to stop conducting after the voltage reverses (Section 3.7).

## 3.2 The diode equation

### The symbol and the sign conventions

A diode has two terminals. The **anode** is the terminal current enters when the diode conducts; the **cathode** is where it leaves. The schematic symbol is a triangle pointing from anode to cathode with a bar across its tip: the triangle is an arrow showing the direction of easy current flow, and the bar marks the cathode. On a real component the cathode is marked by a painted band.

We write $V_D$ for the voltage of the anode measured relative to the cathode, and $I_D$ for the current flowing into the anode (and out of the cathode). With these conventions, $V_D > 0$ is called **forward bias** and $V_D < 0$ **reverse bias**. The power absorbed by the diode is $P = I_DV_D$, which is positive in both regions, because the current has the sign of the voltage: a diode never supplies energy.

### The Shockley equation

The relationship between $I_D$ and $V_D$ for a silicon junction diode is given in the course's Laboratory No. 2 handout as

$$
I_D = I_S\left(e^{qV_D/kT} - 1\right) = I_S\left(e^{V_D/V_T} - 1\right).
$$

This is the **diode equation**, often called the Shockley equation after the physicist who derived it from the physics of the p-n junction. The symbols are:

- $q = 1.6022\times 10^{-19}$ C is the charge of an electron,
- $k = 1.3807\times 10^{-23}$ J/K is Boltzmann's constant,
- $T$ is the absolute temperature in kelvin,
- $V_T = kT/q$ is the **thermal voltage**, about 26 mV at room temperature, and
- $I_S$ is the **saturation current** (the handout calls it the reverse saturation current), a property of the particular diode that depends strongly on the junction area, the semiconductor doping and the temperature.

Let us check the value of the thermal voltage. At $T = 300$ K,

$$
V_T = \frac{kT}{q} = \frac{(1.3807\times 10^{-23})(300)}{1.6022\times 10^{-19}} = 25.85\ \text{mV}.
$$

At 25 °C ($T = 298.15$ K) it is 25.69 mV, and at body temperature (37 °C) it is 26.73 mV. The course uses $V_T = 26$ mV throughout, and so shall we, unless a problem specifies a temperature.

The saturation current is tiny. For a small-signal silicon diode $I_S$ is of the order of $10^{-15}$ to $10^{-12}$ A. That is why the exponential matters: $e^{V_D/V_T}$ must be enormous, around $10^{9}$ to $10^{12}$, before the current reaches a useful milliampere.

### The three regions

**Reverse bias.** When $V_D$ is negative by more than a few $V_T$, the exponential is negligible and $I_D \approx -I_S$. For example, at $V_D = -0.2$ V we have $e^{-0.2/0.026} = e^{-7.69} = 4.6\times 10^{-4}$, so the current is $-0.9995I_S$. The reverse current "saturates" at the constant value $-I_S$, which explains the name. Real diodes leak somewhat more than $I_S$ in reverse, because of surface leakage and generation of carriers in the junction, so data sheets quote a measured maximum reverse current $I_R$ instead; the course's diode table lists 5 µA at 75 V and 100 °C for the 1N914, for instance. Either way, the reverse current is negligible in almost every circuit in this course.

**Zero bias.** At $V_D = 0$ the equation gives $I_D = I_S(1 - 1) = 0$, as it must: an unpowered diode carries no current.

**Forward bias.** When $V_D$ exceeds about $4V_T \approx 0.1$ V, the exponential dwarfs the 1 (at $4V_T$ it is already $e^4 = 54.6$), so

$$
I_D \approx I_Se^{V_D/V_T}, \qquad V_D \approx V_T\ln\frac{I_D}{I_S}.
$$

The second form follows from the first by taking the natural logarithm of both sides: $\ln I_D = \ln I_S + V_D/V_T$. It says that the diode voltage grows only *logarithmically* with the current. That single fact explains why a forward-biased silicon diode sits near 0.6 to 0.7 V over a huge range of currents.

**Breakdown.** The Shockley equation says nothing about large reverse voltages. Every real diode has a reverse **breakdown voltage** beyond which the reverse current rises steeply. For a rectifier this voltage is a limit you must never reach (the data sheets call it the maximum repetitive peak reverse voltage, $V_{R(\max)}$: 75 V for the 1N914, 100 V for the 1N4002, 1000 V for the 1N4007 in the course's table). For a Zener diode, breakdown is the operating region (Section 3.10).

The figure below shows all three regions. Look at the two panels together: on linear axes (left) the forward characteristic looks like a sharp corner near 0.6 V, as if the diode "turned on" there; on a logarithmic current axis (right) the same data is a straight line, with no corner at all. The corner is an illusion of the linear scale.

<!-- visual:f3-1 -->

### Sixty millivolts per decade

How much must the voltage change to multiply the current by 10? Take two forward currents $I_{D1}$ and $I_{D2}$ at voltages $V_{D1}$ and $V_{D2}$. Dividing the two forward-bias equations cancels $I_S$:

$$
\frac{I_{D2}}{I_{D1}} = \frac{I_Se^{V_{D2}/V_T}}{I_Se^{V_{D1}/V_T}} = e^{(V_{D2} - V_{D1})/V_T}
\quad\Longrightarrow\quad
\Delta V_D = V_{D2} - V_{D1} = V_T\ln\frac{I_{D2}}{I_{D1}}.
$$

For a factor of 10 this gives $\Delta V_D = (26\ \text{mV})(\ln 10) = (26)(2.3026) = 59.9$ mV, the famous "60 mV per decade". For a factor of 100, twice as much: 119.7 mV. For a factor of 2, $26\ln 2 = 18.0$ mV. This is the answer to the Laboratory No. 2 question about a tenfold increase in forward current, and it is what Problem Set 1 asks in its second problem. Notice that the answer does not depend on $I_S$ at all, so it holds for every diode obeying the equation.

This rule lets you do mental arithmetic. If a diode drops 0.65 V at 1 mA, it drops about 0.71 V at 10 mA, 0.77 V at 100 mA, 0.59 V at 100 µA and 0.53 V at 10 µA. Across six decades of current (a million to one) the voltage changes by only 0.36 V.

> **Worked example 3.1: using the diode equation**
>
> A diode has $I_S = 2\times 10^{-14}$ A. Take $V_T = 26$ mV.
>
> (a) *Voltage at 1 mA.* Forward bias, so $V_D = V_T\ln(I_D/I_S) = 0.026\ln(10^{-3}/(2\times 10^{-14})) = 0.026\ln(5\times 10^{10})$. Now $\ln(5\times 10^{10}) = \ln 5 + 10\ln 10 = 1.609 + 23.026 = 24.635$, so $V_D = 0.026\times 24.635 = 0.6405$ V.
>
> (b) *Current at 0.70 V.* $I_D \approx I_Se^{0.70/0.026} = (2\times 10^{-14})e^{26.92} = (2\times 10^{-14})(4.93\times 10^{11}) = 9.85$ mA.
>
> (c) *Current at 0.60 V.* $I_D = (2\times 10^{-14})e^{23.08} = 0.210$ mA.
>
> (d) *Sanity check by the decade rule.* From 0.6405 V to 0.70 V is an increase of 59.5 mV, almost exactly one decade, and indeed the current went from 1 mA to 9.85 mA. From 0.60 V to 0.70 V is 100 mV, which is $100/59.9 = 1.67$ decades, a factor of $10^{1.670} = 46.8$; and $9.853/0.2105 = 46.8$. The numbers agree.
>
> (e) *Reverse bias at* $-5$ *V.* $I_D = -I_S = -2\times 10^{-14}$ A, twenty femtoamperes. No ordinary meter could even measure it.

### Measuring the equation: the log amplifier

Laboratory No. 2 opens with an experiment that turns the diode equation into a measuring instrument. An operational amplifier (the subject of Chapter 8 and later) is wired with a 1.5 kΩ input resistor and a 1N914 diode in its feedback path. All you need to know now is the result the handout states: the op amp's inverting input is held at 0 V (a "virtual ground"), so the input voltage drives a current $I_D = V_{IN}/(1.5\ \text{k}\Omega)$ through the diode, and the output voltage is the negative of the diode voltage:

$$
V_{OUT} = -V_D = -V_T\ln\frac{V_{IN}}{(1.5\ \text{k}\Omega)\,I_S}.
$$

The output is proportional to the *logarithm* of the input, hence the name. Plotting $V_{OUT}$ against $V_{IN}$ on semi-log axes (the handout asks for 10 mV to 1000 mV) gives a straight line whose slope per decade is $V_T\ln 10$ and whose position reveals $I_S$. The handout warns that the logarithmic law fails at low inputs, when the tiny current drawn by the op amp input becomes comparable to the diode current. Chapter 11 returns to the log amplifier as a nonlinear op-amp circuit; Exercise 5 extracts $I_S$ from two readings.

> **Warning: the ideality factor (beyond the course)**
>
> The course writes the diode equation with $V_T$ in the exponent. Many textbooks, including the course's reading list text by Neamen, write $I_D = I_S(e^{V_D/nV_T} - 1)$ with an **emission coefficient** or ideality factor $n$ between about 1 and 2. For integrated-circuit junctions $n$ is very close to 1; many discrete diodes show a larger value, so a measured slope of more than 60 mV per decade in the log-amplifier experiment does not mean you made a mistake. Every formula in this chapter holds with $V_T$ replaced by $nV_T$.

## 3.3 Temperature and the differences between diodes

### The temperature coefficient

Laboratory No. 2 asks for a rough measurement: hold the diode of the log amplifier between your fingers and watch the output drift. The output moves because both $V_T$ and $I_S$ change with temperature. $V_T = kT/q$ grows in proportion to $T$, which by itself would *raise* the diode voltage. But $I_S$ grows much faster, roughly doubling for every 5 °C rise, and the logarithm $\ln(I_D/I_S)$ shrinks. The net effect at constant current is that the forward voltage *falls* as the diode warms up, by about 2 mV per degree Celsius.

Where does the 2 mV per degree come from? *Beyond the course:* semiconductor physics gives the saturation current approximately as $I_S = CT^3e^{-V_G/V_T}$, where $C$ is a constant of the device and $V_G \approx 1.12$ V is the bandgap voltage of silicon. Substitute into $V_D = V_T\ln(I_D/I_S)$:

$$
V_D = V_T\ln I_D - V_T\ln C - 3V_T\ln T + V_G .
$$

The last term came from $-V_T\ln e^{-V_G/V_T} = -V_T(-V_G/V_T) = V_G$. Now differentiate with respect to $T$ at constant $I_D$, remembering that $V_T = kT/q$ so $dV_T/dT = V_T/T$:

$$
\frac{dV_D}{dT} = \frac{V_T}{T}\left(\ln I_D - \ln C - 3\ln T\right) - \frac{3V_T}{T}
= \frac{1}{T}\left(V_D - V_G\right) - \frac{3V_T}{T}
= \frac{V_D - V_G - 3V_T}{T}.
$$

The middle step used the expression for $V_D$ itself: $V_T(\ln I_D - \ln C - 3\ln T) = V_D - V_G$. For $V_D = 0.60$ V at $T = 300$ K (with $V_T = 25.85$ mV),

$$
\frac{dV_D}{dT} = \frac{0.60 - 1.12 - 0.0776}{300} = -1.99\ \text{mV/K}.
$$

At $V_D = 0.70$ V the same formula gives $-1.66$ mV/K. A kelvin and a degree Celsius are the same size, so the rule of thumb is $-2$ mV/°C, with the magnitude a little smaller at larger forward voltages. Warming a diode from 25 °C to 32 °C between your fingers lowers its forward voltage by about 14 mV at constant current, which is exactly the kind of drift the handout's experiment reveals.

This matters for the log amplifier. The handout's question asks whether such an amplifier is practical in commercial equipment exposed to temperatures from 40 °F to 150 °F (4.4 °C to 65.6 °C). Across that 61 °C span the output shifts by about 120 mV, the same as a factor of 100 in input. A log amplifier without temperature compensation is therefore useless over such a range; commercial designs compensate with a second, matched junction.

### No two diodes are alike

Laboratory No. 2 then asks you to swap the 1N914 for another 1N914 and replot. The two curves are parallel straight lines on semi-log axes, but they do not coincide. The slope $V_T\ln 10$ is set by physics and temperature; the intercept is set by $I_S$, which depends on the exact doping and junction area and varies from one unit to another, even in the same batch. If two diodes at the same current have saturation currents $I_{S1}$ and $I_{S2}$, their voltages differ by

$$
V_{D1} - V_{D2} = V_T\ln\frac{I_D}{I_{S1}} - V_T\ln\frac{I_D}{I_{S2}} = V_T\ln\frac{I_{S2}}{I_{S1}} .
$$

A factor of 2 in $I_S$ shifts the voltage by 18 mV. This is why circuits that depend on matched junctions (differential pairs and current mirrors, Chapter 7) are built on a single chip, where neighbouring devices share the same processing and the same temperature.

## 3.4 Load-line analysis

### The problem: two unknowns, one nonlinear equation

The simplest diode circuit is a DC source $V_S$ in series with a resistor $R$ and a forward-biased diode. What current flows? Kirchhoff's voltage law around the loop gives $V_S = I_DR + V_D$, so

$$
I_D = \frac{V_S - V_D}{R}.
$$

The diode adds its own equation, $I_D = I_S(e^{V_D/V_T} - 1)$. Two equations, two unknowns, but one equation is exponential, and substituting one into the other gives $V_S - V_D = RI_S(e^{V_D/V_T} - 1)$, which has no solution in terms of elementary functions. We can solve it in two ways: by drawing, and by a short iteration.

### The graphical solution

Draw both equations on the same $I_D$ versus $V_D$ axes. The diode equation is the familiar exponential curve. The circuit equation $I_D = (V_S - V_D)/R$ is a straight line called the **load line**. It is easy to draw from its two intercepts:

- when $V_D = 0$ (imagine the diode replaced by a short circuit), $I_D = V_S/R$, the intercept on the current axis;
- when $I_D = 0$ (the diode replaced by an open circuit), $V_D = V_S$, the intercept on the voltage axis.

Its slope is $-1/R$. The actual operating point must satisfy both equations at once, so it is the intersection of the curve and the line. This point is called the **quiescent point** or **Q-point** ("quiescent" means "at rest": it is the DC operating point with no signal applied). The same construction reappears for transistors in Chapters 4 and 6, where the device curve becomes a family of curves; the course's Quiz 1 asks for load lines on both BJT and JFET characteristics.

The load line shows at a glance how the circuit responds to changes. Raising $V_S$ slides the line to the right, parallel to itself. Raising $R$ keeps the voltage intercept fixed and lowers the current intercept, so the line swings to become flatter. In both cases the intersection moves a long way in current but only a little in voltage, because the diode curve is so steep: the diode voltage is nearly pinned.

<!-- visual:i3-1 -->

### The iterative solution

For numbers to more than two digits, iterate. Rearrange the circuit equation to give $V_D$ from a guess, using the diode equation solved for voltage:

$$
V_D^{(k+1)} = V_T\ln\frac{V_S - V_D^{(k)}}{RI_S}.
$$

Start with any reasonable guess, say $V_D^{(0)} = 0.7$ V, compute the current the resistor would pass, then ask what voltage the diode needs for that current. Repeat. The iteration converges fast because the logarithm is very insensitive: an error $\varepsilon$ in the guess changes the next value by only about $\varepsilon V_T/(V_S - V_D)$, a factor of about 170 smaller in the example below.

> **Worked example 3.2: a diode, a resistor and a 5 V source**
>
> Let $V_S = 5$ V, $R = 1$ kΩ, and take the diode of Worked example 3.1 ($I_S = 2\times 10^{-14}$ A, $V_T = 26$ mV).
>
> *Load line.* Current intercept $5\ \text{V}/1\ \text{k}\Omega = 5$ mA; voltage intercept 5 V. The diode curve crosses it just below 5 mA.
>
> *Iteration.* Start from $V_D^{(0)} = 0.7$ V.
>
> | $k$ | $V_D^{(k)}$ (V) | $I = (5 - V_D^{(k)})/1\ \text{k}\Omega$ (mA) | $V_D^{(k+1)} = 0.026\ln(I/I_S)$ (V) |
> |---|---|---|---|
> | 0 | 0.700000 | 4.300000 | 0.678442 |
> | 1 | 0.678442 | 4.321558 | 0.678572 |
> | 2 | 0.678572 | 4.321428 | 0.678571 |
>
> After two steps the voltage is stable to a microvolt: $V_D = 0.6786$ V and $I_D = 4.321$ mA.
>
> *Check.* $I_Se^{V_D/V_T} = (2\times 10^{-14})e^{0.678571/0.026} = (2\times 10^{-14})(2.161\times 10^{11}) = 4.321$ mA, and $(5 - 0.6786)/1000 = 4.321$ mA. Both equations are satisfied.
>
> *What the load line told us without any arithmetic.* The diode voltage (0.68 V) is within a few tens of millivolts of anyone's guess, so the current is essentially $(V_S - 0.68)/R$. That observation is the seed of the simplified models of the next section.

### Assumptions and limits of the method

The load line assumes the diode is described by a single curve. In reality the curve moves with temperature (Section 3.3): a diode that dissipates power heats itself, its voltage falls, and the Q-point slides. The graphical method also handles only one nonlinear element conveniently; with two or more diodes, it is usually easier to guess which diodes conduct, use a simple model, and check the guess (Section 3.5). Finally, the construction is a DC method. For signals, we will linearise around the Q-point (Section 3.6).

## 3.5 Diode models: ideal, constant-drop and piecewise-linear

### Why simplify

Iterating the exponential is fine for one diode. A bridge rectifier has four diodes, a regulator has a Zener and a transistor, and an amplifier has dozens of junctions. A designer needs to predict behaviour in seconds, on paper, to within a few per cent, and the component tolerances (5 % resistors, electrolytic capacitors that may be 20 % off, $I_S$ varying between units) make more precision pointless anyway. So we replace the exponential with straight-line pieces. The course's syllabus names the models: ideal, piecewise-linear, and AC (small-signal). The constant-drop model sits between the first two and is the one you will use most often.

### The ideal diode

The **ideal diode** is a perfect switch controlled by the direction of current:

- *on* (forward): $V_D = 0$ for any $I_D > 0$; the diode is a short circuit;
- *off* (reverse): $I_D = 0$ for any $V_D < 0$; the diode is an open circuit.

Its characteristic is two half-lines: the positive current axis and the negative voltage axis, meeting at a right angle at the origin. The ideal diode is the check valve of the analogy with no opening pressure at all. It is the right model when the voltages in the circuit are much larger than 0.7 V, for example in a 170 V peak mains rectifier, where a 0.7 V error is 0.4 %.

### The constant-drop model

The **constant-drop model** (Neamen calls the drop the cut-in voltage $V_\gamma$) says:

- *on*: $V_D = V_\gamma$ for any $I_D > 0$, where $V_\gamma \approx 0.7$ V for silicon (0.6 V is also common, and the course uses both);
- *off*: $I_D = 0$ for any $V_D < V_\gamma$.

In circuit terms, a conducting diode is replaced by a 0.7 V battery opposing the current, and a non-conducting diode by an open circuit. This is the model the course uses in almost every calculation: the Problem Set 1 solution designs a diode circuit with $V_D = 0.7$ V, the ripple handout and Quiz 1 treat rectifier diodes as having $V_F = 0.7$ V, and the diode clipper charts mark every output level as "input minus 0.7 V".

### The piecewise-linear model

The **piecewise-linear model** adds a slope to the "on" segment:

- *on*: $V_D = V_\gamma + I_Dr_f$ for $I_D > 0$, a battery $V_\gamma$ in series with a **forward resistance** $r_f$;
- *off*: $I_D = 0$ for $V_D < V_\gamma$.

The line should approximate the exponential over the range of currents the circuit actually uses. A clean way to choose it is to pass the line through two points of the true curve. For the diode of Worked example 3.1, the curve passes through (0.6405 V, 1 mA) and, one decade higher, (0.7004 V, 10 mA). The line through them has

$$
r_f = \frac{0.7004 - 0.6405}{10 - 1}\ \frac{\text{V}}{\text{mA}} = \frac{59.87\ \text{mV}}{9\ \text{mA}} = 6.65\ \Omega,
\qquad V_\gamma = 0.6405 - (1\ \text{mA})(6.65\ \Omega) = 0.6339\ \text{V}.
$$

The numerator is exactly one decade's worth of voltage, $V_T\ln 10$. Real diodes also have a genuine ohmic resistance in their semiconductor body and leads, and at large currents it dominates. The course's diode table shows this for the 1N914: 0.75 V at 10 mA but 1.1 V at 100 mA, a difference of 350 mV for one decade instead of 60 mV. The extra 290 mV is an ohmic drop in the bulk of the diode, of about $0.29\ \text{V}/0.09\ \text{A} \approx 3\ \Omega$, and no exponential model without a series resistance can reproduce it.

### Analysing a circuit with a model: assume, solve, check

With any of the switch models, circuit analysis becomes a three-step routine:

1. *Assume* a state (on or off) for each diode.
2. *Solve* the resulting linear circuit.
3. *Check* consistency: every diode assumed on must carry positive current, and every diode assumed off must have $V_D < V_\gamma$. If a check fails, change that assumption and repeat.

For circuits with one or two diodes the right assumption is usually obvious from the polarity of the sources.

> **Worked example 3.3: four models on one circuit**
>
> Return to the circuit of Worked example 3.2 ($R = 1$ kΩ, $I_S = 2\times 10^{-14}$ A) and compare the models at three source voltages. The exact answer comes from the iteration of Section 3.4. The piecewise-linear model uses $V_\gamma = 0.6339$ V and $r_f = 6.65$ Ω, so the current is $I_D = (V_S - V_\gamma)/(R + r_f)$.
>
> At $V_S = 5$ V: ideal $5/1000 = 5.000$ mA; constant drop $(5 - 0.7)/1000 = 4.300$ mA; piecewise-linear $(5 - 0.6339)/1006.65 = 4.337$ mA; exact 4.321 mA.
>
> | $V_S$ | ideal | constant drop (0.7 V) | piecewise-linear | exact |
> |---|---|---|---|---|
> | 1.5 V | 1.500 mA (+73.8 %) | 0.800 mA (−7.3 %) | 0.860 mA (−0.3 %) | 0.863 mA |
> | 5 V | 5.000 mA (+15.7 %) | 4.300 mA (−0.5 %) | 4.337 mA (+0.4 %) | 4.321 mA |
> | 10 V | 10.000 mA (+7.5 %) | 9.300 mA (−0.0 %) | 9.304 mA (+0.0 %) | 9.301 mA |
>
> *Reading the table.* The ideal model is poor unless $V_S$ is many times 0.7 V, and its error falls roughly as $0.7/V_S$. The constant-drop model is within 1 % once $V_S$ is several volts. The piecewise-linear model is best near the currents used to fit it (1 to 10 mA) and remains good just below. At $V_S = 1.5$ V the exact diode voltage is 0.637 V, so the "0.7 V" assumption is 63 mV off, which is 7 % of the 0.86 V across the resistor: small source voltages make constant-drop errors large.
>
> *Check of the 10 V row.* Exact: $V_D = 0.6985$ V and $I_D = (10 - 0.6985)/1000 = 9.301$ mA; the constant-drop estimate happens to be almost perfect because the true $V_D$ at 9.3 mA is within 2 mV of 0.7 V.

### Which model when

The choice is a judgement about the size of the error you can accept:

- Use the **ideal** model for large voltages and for a first qualitative picture (which diode conducts when).
- Use the **constant-drop** model for nearly all DC design: biasing, rectifier peak voltages, clipper levels.
- Use the **piecewise-linear** model when currents vary over a limited range and the diode's slope matters, for example a diode carrying large rectifier current pulses.
- Use the **exact equation** (by iteration or simulation) when millivolts matter: log amplifiers, temperature sensors, precision references.

> **Key idea: models are straight-line pieces of one curve**
>
> Ideal, constant-drop and piecewise-linear models all replace the exponential $I_D = I_Se^{V_D/V_T}$ by straight segments. Each is accurate where its segments lie close to the curve. Choose the simplest model whose error is small compared with the tolerances of the rest of the circuit, and always check that every diode assumed "on" carries forward current.

## 3.6 The small-signal model

### The problem: a small wiggle on a large bias

Many circuits put a small AC signal on top of a DC bias. The AM detector of Chapter 2 is one example; the amplifiers of Chapters 5 and 6 are built entirely on the idea; and Quiz 1 contains a diode circuit whose job is to act as a *voltage-controlled attenuator*, where a DC current sets how much of an AC signal gets through. For a signal of a few millivolts, the constant-drop model is useless: it says the diode voltage never changes, so it cannot tell how a tiny current change relates to a tiny voltage change. We need the *slope* of the curve at the Q-point.

### Derivation of the incremental resistance

Write the total diode voltage as the DC value plus a small signal, $v_D = V_D + v_d$, and the total current as $i_D = I_D + i_d$ (the course's convention: capital letter with capital subscript for DC, lower case with lower-case subscript for the signal, lower case with capital subscript for the total). In forward bias,

$$
i_D = I_Se^{(V_D + v_d)/V_T} = I_Se^{V_D/V_T}\,e^{v_d/V_T} = I_D\,e^{v_d/V_T}.
$$

Now expand the exponential in its Taylor series, $e^x = 1 + x + x^2/2 + \cdots$, and keep only the linear term, which is legitimate when $|x| = |v_d|/V_T$ is much less than 1:

$$
i_D \approx I_D\left(1 + \frac{v_d}{V_T}\right) = I_D + \frac{I_D}{V_T}v_d
\quad\Longrightarrow\quad
i_d = \frac{I_D}{V_T}v_d .
$$

For small signals, the diode behaves like a resistor of value

$$
r_d = \frac{v_d}{i_d} = \frac{V_T}{I_D}.
$$

This is the **small-signal** or **incremental resistance** (also called the dynamic resistance or AC resistance). It is the reciprocal of the slope $dI_D/dV_D$ of the characteristic at the Q-point. Differentiating the full equation gives the slope $I_Se^{V_D/V_T}/V_T = (I_D + I_S)/V_T$; the $I_S$ is utterly negligible in forward bias, confirming the result.

At room temperature, $r_d = 26\ \text{mV}/I_D$: 26 Ω at 1 mA, 2.6 Ω at 10 mA, 260 Ω at 100 µA. The result is remarkable: $r_d$ does not depend on $I_S$, on the size of the diode, or on anything except the DC current and the temperature. A tiny signal diode and a huge rectifier biased at the same current have the same small-signal resistance (until the ohmic bulk resistance of Section 3.5 adds to it at high currents).

The figure below shows the geometry. The tangent to the exponential at the Q-point has slope $1/r_d$. For a small voltage swing the curve and its tangent are indistinguishable; for a large swing the curve bends away, upward on the positive half and less steeply on the negative half, and the current waveform is distorted.

<!-- visual:f3-2 -->

### How small is small?

The linearisation dropped the term $x^2/2$ relative to $x$, a relative error of $x/2 = v_d/(2V_T)$. Let us be precise. At the positive peak of a sine of amplitude $V_m$, the exact current increment is $I_D(e^{V_m/V_T} - 1)$, while the linear model predicts $I_DV_m/V_T$. For a 10 % error we need $(e^x - 1)/x = 1.1$, which a numerical solution puts at $x = 0.188$, or $V_m = 0.188\times 26 = 4.9$ mV. At the negative peak, $(1 - e^{-x})/x = 0.9$ gives $x = 0.215$, $V_m = 5.6$ mV. So a diode is "linear to 10 %" only for swings up to about 5 mV. For a 1 % error the swing must stay below about 0.5 mV. This is why diode attenuators and detectors carry only small signals, and why transistor amplifiers, governed by the same exponential, distort unless the signal at the junction is kept to a few millivolts.

> **Worked example 3.4: ripple on the supply of a diode circuit**
>
> In the circuit of Worked example 3.2, the 5 V source has a 100 mV peak sine wave added to it. How large is the signal across the diode?
>
> *DC analysis first.* From Worked example 3.2, $I_D = 4.321$ mA, so $r_d = 26\ \text{mV}/4.321\ \text{mA} = 6.017$ Ω.
>
> *AC analysis.* Replace the DC source by a short, the diode by $r_d$. The signal divides between $R$ and $r_d$: the diode signal is $v_d = (100\ \text{mV})\times 6.017/(1000 + 6.017) = 0.598$ mV peak, and the current is $i_d = 100\ \text{mV}/1006.0\ \Omega = 99.4$ µA peak.
>
> *Exact check.* Solving the nonlinear circuit at $V_S = 5.1$ V and $4.9$ V gives diode voltage changes of $+0.591$ mV and $-0.605$ mV; their average magnitude is 0.598 mV, matching the model, and the slight asymmetry is the curvature of the exponential. The current changes are $\pm 99.4$ µA.
>
> *Interpretation.* The diode passes only 0.6 % of the ripple; the resistor takes the rest. A forward-biased diode is a crude voltage regulator: its voltage barely changes when the current changes by 2.3 %. Section 3.10 does much better with a Zener diode.

### The diode as a voltage-controlled resistor

Because $r_d$ is set by the DC current, a diode can serve as a resistor whose value is adjusted electrically. Quiz 1 builds an attenuator this way: a DC supply feeds a string of diodes through a large rheostat, an AC signal is coupled in through a capacitor and a series resistor, and the output is taken across the diode string. Changing the rheostat changes the DC current, hence $r_d$, hence the fraction of the signal that appears at the output.

> **Worked example 3.5: a diode attenuator**
>
> A +24 V supply drives three diodes in series through $R = 22$ kΩ. Each diode drops $V_F = 0.65$ V. A 1 kHz signal of 50 mV is applied through a 200 Ω resistor and a coupling capacitor; the output is taken across the diode string through a second capacitor. Both capacitors have negligible reactance at 1 kHz. Take $V_T = 26$ mV.
>
> *DC.* $I_D = (24 - 3\times 0.65)/22\ \text{k}\Omega = 22.05/22000 = 1.002$ mA.
>
> *Small-signal resistance.* Each diode: $r_d = 26\ \text{mV}/1.002\ \text{mA} = 25.94$ Ω. The string: $3r_d = 77.82$ Ω.
>
> *AC circuit.* For signals, the supply is a short to ground, so $R$ appears in parallel with the string: $77.82\parallel 22000 = 77.55$ Ω. The output is $v_{out} = (50\ \text{mV})\times 77.55/(200 + 77.55) = 13.97$ mV.
>
> (Ignoring $R$ gives 14.01 mV; the rheostat matters little because it is 280 times larger than the string.)
>
> *Design: reduce the output to 5 mV.* We need $50\,r/(200 + r) = 5$, so $45r = 1000$ and the string must be $r = 22.22$ Ω, or 7.407 Ω per diode. That requires $I_D = 26\ \text{mV}/7.407\ \Omega = 3.51$ mA, so $R = 22.05\ \text{V}/3.51\ \text{mA} = 6.28$ kΩ. Raising the current by a factor of 3.5 cut the output by a factor of 2.8.
>
> *Check the small-signal assumption.* With 14 mV across three diodes, each carries 4.7 mV, right at the 10 % limit found above. At 5 mV output each diode sees only 1.7 mV. The attenuator is most linear when it attenuates most.

## 3.7 Diode types, ratings and switching speed

### A family of devices

The course hands out a chart of diode types, and it is worth reading as a map of what the p-n junction (and its relatives) can be made to do. The table below condenses it.

| Diode | Used for | Special characteristic |
|---|---|---|
| Rectifier diode, fast-switching rectifier | converting AC to DC; linear and switching power supplies | very high current ratings available; too slow for high-frequency signals |
| Signal diode | high-frequency rectification, detection | small reverse recovery time, a few nanoseconds |
| Zener diode | voltage reference, regulation | used in reverse breakdown |
| Light-emitting diode (LED) | indication, 7-segment displays | forward voltage varies with colour |
| Photodiode | light detection; solar cell | reverse current increases with light; in forward direction it is a solar cell |
| Optocoupler | electrical isolation | LED and photodiode in one opaque package |
| Schottky diode | VHF rectification, detecting small signals | metal-semiconductor junction, no stored charge, above 300 MHz, about 0.25 V forward drop |
| Varactor diode | tuning radio and TV receivers | capacitance falls smoothly as the reverse voltage rises (the course chart calls it fairly linear; over a narrow range it is) |
| Varistor | AC line spike protection | behaves like two back-to-back Zeners |
| Current regulator | constant-current source | |
| Step-recovery diode | "snap" diode generating harmonics; frequency multipliers | exploits the reverse-current phenomenon |
| Back diode | very small signal rectification | reverse breakdown voltage smaller than the forward drop |
| Tunnel diode | high-frequency oscillators | part of the forward characteristic has negative resistance |
| Laser diode | reading and writing CDs and DVDs | |
| PIN diode | RF switching | |

Three of these connect directly to earlier or later chapters. The **varactor** is a voltage-controlled capacitor: the reverse-biased junction stores charge like a capacitor whose plates move apart as the reverse voltage grows. Placed in the tuned circuits of Chapter 2, it lets a DC voltage tune a receiver. The **Schottky diode** replaces the p-n junction with a metal-semiconductor contact. It stores almost no minority charge, so it switches fast, and its forward drop is roughly half that of silicon. The **Zener diode** is the subject of Section 3.10.

### Reading the ratings

The course also provides a table of representative diodes with their ratings. A few entries illustrate the trade-offs:

| Type | $V_{R(\max)}$ | $V_F$ at $I_F$ | reverse recovery | capacitance | class |
|---|---|---|---|---|---|
| 1N914 | 75 V | 0.75 V at 10 mA | 4 ns | 1.3 pF | general-purpose signal diode (same as 1N4148) |
| 1N4002 / 1N4007 | 100 V / 1000 V | 0.9 V at 1 A | several µs | 10–15 pF | 1 A rectifier family |
| 1N6263 | 60 V | 0.4 V at 1 mA | negligible | 1.0 pF | small Schottky |
| 1N5819 | 40 V | 0.4 V at 1 A | negligible | 50 pF | power Schottky |

The 1N4001 of the lab kit is the 50 V member of the seven-member 1N400x family; the members differ essentially in their reverse-voltage rating. Three ratings matter for every design:

- **Maximum reverse voltage** $V_{R(\max)}$ (the *peak inverse voltage*, PIV, in rectifier language): the largest reverse voltage the diode may see, repetitively. Section 3.8 computes what each rectifier demands.
- **Maximum forward current** (average and surge): a 1N400x is rated for 1 A average.
- **Reverse recovery time** $t_{rr}$: how long the diode takes to stop conducting.

Compare the forward drops: at 1 A the power Schottky drops 0.4 V and the silicon rectifier 0.9 V. In a 5 V, 1 A supply that is the difference between 0.4 W and 0.9 W of heat, and between 8 % and 18 % of the output voltage lost. The price is a lower reverse-voltage rating and a larger reverse leakage (the table lists 10 mA maximum at 100 °C for the 1N5819, against 50 µA for the 1N4002).

### Reverse recovery: why a diode cannot switch off instantly

Laboratory No. 2 demonstrates the third break in our check-valve analogy. Drive a 1N4001 half-wave rectifier (a diode feeding a 2 kΩ resistor) from the signal generator and raise the frequency from 100 Hz to 10 kHz. When the input swings negative, the diode does not switch off at once; it conducts *negative* current for a short time. At 100 kHz the effect is more pronounced.

The handout explains the physics. A forward-biased p-n junction is flooded with excess carriers (electrons that have crossed into the p side and holes into the n side). Before the junction can support a reverse voltage, those carriers must be removed, and while they are being swept out they form a reverse current. The time this takes is the **reverse recovery time** $t_{rr}$, which the handout defines as the time for the reverse current to fall to one tenth of the forward current that was flowing before the voltage switched polarity.

The effect matters only when $t_{rr}$ is a noticeable fraction of the half-period. A rectifier diode with $t_{rr}$ of a few microseconds (the course's table gives 3.5 µs for the 1N4002 and 5 µs for the 1N4007) is perfect at 60 Hz, where a half-period is 8.3 ms. If $t_{rr} = 3.5$ µs, the reverse conduction occupies $3.5\ \mu\text{s}/0.5\ \text{ms} = 0.7$ % of a half-period at 1 kHz, 7 % at 10 kHz and 70 % at 100 kHz, where the diode barely rectifies at all. The 1N914 signal diode, with $t_{rr} = 4$ ns, occupies 0.08 % of a half-period even at 100 kHz, which is why the handout warns that you may not be able to measure its recovery time at all. Schottky diodes have essentially no stored charge and hence no recovery problem, which is why they are preferred in high-frequency switching supplies and RF detectors.

## 3.8 Rectifiers: half-wave, full-wave and bridge

### From the wall to a transformer

A power supply starts with a **transformer**, which converts the 120 V RMS mains to a lower AC voltage and isolates the circuit from the mains wiring (Chapter 2 derived how a transformer scales voltage by its turns ratio). The lab kit's transformer has a 12.6 V RMS secondary with a **centre tap** (written "12.6 VCT"): a third connection at the midpoint of the winding, so that each half delivers 6.3 V RMS relative to the tap. The RMS value of a sine wave is its peak divided by $\sqrt{2}$, so the peak of the full secondary is $12.6\sqrt{2} = 17.82$ V and the peak of each half is 8.91 V.

In this section there is no filter capacitor: the output is the raw rectified waveform. Section 3.9 adds the capacitor. Throughout, the diodes use the constant-drop model with $V_F = 0.7$ V, and $V_p$ denotes the peak of whichever winding drives the rectifier.

### The half-wave rectifier

One diode in series with the load $R_L$ (Laboratory No. 2, Figure 3a, uses the whole secondary). During the positive half-cycle the diode conducts and $v_{out} = v_s - 0.7$; during the negative half-cycle it is off and $v_{out} = 0$. More precisely, the diode conducts only while $v_s = V_p\sin\omega t$ exceeds 0.7 V, that is between the angles $\theta_0 = \arcsin(0.7/V_p)$ and $\pi - \theta_0$. The output is a train of slightly truncated positive half-sines, one per cycle, with peak $V_p - 0.7$.

The **average** (DC) value is what a DC voltmeter reads. For a full half-sine of peak $V_m$ the average over one whole cycle is

$$
\frac{1}{2\pi}\int_0^{\pi} V_m\sin\theta\,d\theta = \frac{1}{2\pi}\Big[-V_m\cos\theta\Big]_0^{\pi} = \frac{2V_m}{2\pi} = \frac{V_m}{\pi}.
$$

This is the handout's rule: a DC meter on a half-wave rectifier should read about the peak divided by $\pi$. (The handout also passes on a manufacturer's note: the 34401A meter's auto-ranging misjudges this waveform, and you must select the range manually.) With $V_m = V_p - 0.7$ the rule slightly *over*-estimates, because it pretends the output is a full half-sine shifted down by 0.7 V when really it is zero for a little longer. The exact constant-drop average is

$$
V_{avg} = \frac{1}{2\pi}\int_{\theta_0}^{\pi - \theta_0}\left(V_p\sin\theta - V_F\right)d\theta = \frac{1}{2\pi}\Big[2V_p\cos\theta_0 - V_F(\pi - 2\theta_0)\Big].
$$

The integral of $V_p\sin\theta$ between the limits gives $V_p[\cos\theta_0 - \cos(\pi - \theta_0)] = 2V_p\cos\theta_0$, and the constant $V_F$ integrated over an interval of length $\pi - 2\theta_0$ gives the second term.

### The full-wave (centre-tapped) rectifier

Two diodes, one from each end of the winding, with the load returned to the centre tap (Figure 3b of the lab). On one half-cycle the top half of the winding drives current through the first diode; on the other half-cycle the bottom half drives current through the second diode, *in the same direction* through the load. The output is a half-sine on every half-cycle, so the ripple frequency doubles to 120 Hz and the average doubles:

$$
V_{avg} \approx \frac{2(V_p - 0.7)}{\pi},
$$

where now $V_p$ is the peak of *half* the winding. The cost is that each half of the winding works only half the time, so a full-wave centre-tapped rectifier has only about half the peak output of the other two circuits from the same transformer. Its average is nevertheless close to the half-wave circuit's (the doubled pulse rate makes up for the halved peak), and about half the bridge's.

### The bridge rectifier

Four diodes arranged in a diamond (Figure 3c of the lab), driven by the whole winding with no centre tap. On each half-cycle two diagonally opposite diodes conduct, steering current through the load in the same direction. Current passes through two diodes in series, so the peak output is $V_p - 1.4$ V, but the whole winding is used on both half-cycles:

$$
V_{avg} \approx \frac{2(V_p - 1.4)}{\pi}.
$$

The bridge is the usual choice today: four diodes cost less than a centre-tapped transformer with twice the winding (the lab handout prices a 1N4001 at about five cents). The centre-tapped circuit wins when the voltage is low, because it loses only one diode drop instead of two.

### Peak inverse voltage

Each diode must withstand the reverse voltage it sees while off. Without a filter capacitor:

- half-wave: the off diode sees the full negative peak, PIV $= V_p$;
- centre-tapped full-wave: while one diode conducts at its peak, the output is $V_p - 0.7$ and the anode of the off diode is at $-V_p$, so PIV $= 2V_p - 0.7$ (with $V_p$ the half-winding peak);
- bridge: the off diodes are in parallel with the winding through one conducting diode, so PIV $= V_p - 0.7$.

With a filter capacitor holding the output near its peak, the half-wave PIV grows to about $2V_p - 0.7$: on the negative peak the cathode is held at $+(V_p - 0.7)$ while the anode is at $-V_p$. The other two are essentially unchanged.

The figure below compares the three circuits driven from the same transformer. Notice three things: the ripple frequency (60 Hz for the half-wave, 120 Hz for the others), the peak output (largest for the half-wave, nearly as large for the bridge, half for the centre-tapped), and the average output marked by the dashed line.

<!-- visual:f3-3 -->

> **Worked example 3.6: three rectifiers from a 24 VCT transformer**
>
> A transformer has a 24 V RMS secondary with a centre tap; $f = 60$ Hz. Use $V_F = 0.7$ V per diode and no filter capacitor.
>
> *Peaks.* Whole winding: $24\sqrt{2} = 33.94$ V. Each half: 16.97 V.
>
> | Circuit | winding used | peak output | average, $V_m/\pi$ rule | average, exact | PIV | ripple freq. |
> |---|---|---|---|---|---|---|
> | half-wave | whole, 33.94 V | 33.24 V | 10.58 V | 10.46 V | 33.94 V | 60 Hz |
> | centre-tapped | half, 16.97 V | 16.27 V | 10.36 V | 10.11 V | 33.24 V | 120 Hz |
> | bridge | whole, 33.94 V | 32.54 V | 20.72 V | 20.23 V | 33.24 V | 120 Hz |
>
> *Sample calculations.* Half-wave: peak $33.94 - 0.7 = 33.24$ V; rule $33.24/\pi = 10.58$ V; exact, $\theta_0 = \arcsin(0.7/33.94) = 0.02063$ rad, so $V_{avg} = [2(33.94)\cos 0.02063 - 0.7(\pi - 0.04125)]/(2\pi) = (67.868 - 2.170)/6.2832 = 10.46$ V. Bridge: peak $33.94 - 1.4 = 32.54$ V; rule $2(32.54)/\pi = 20.72$ V.
>
> *Observations.* The bridge gives twice the average of either other circuit. The centre-tapped circuit's average is close to the half-wave's, but its ripple is at 120 Hz, which is much easier to filter, as the next section shows. All three ask for diodes rated well above 34 V; a 1N4002 (100 V) gives a comfortable margin.

## 3.9 The filter capacitor and ripple

### Smoothing with a reservoir

A rectified sine has the right sign but is far from constant. Put a large capacitor $C$ across the load. On each peak the diodes charge it to nearly $V_{pk}$ (the peak output: $V_p - 0.7$ or $V_p - 1.4$). As soon as the rectified input falls below the capacitor voltage, the diodes turn off (their anodes are now more negative than their cathodes), and the capacitor alone supplies the load, discharging slowly through $R_L$. At the next peak the diodes conduct briefly and top it up. The output is a DC level with a small sawtooth-like **ripple** on top. The capacitor acts as a reservoir, as a water tower smooths the flow from a pump that runs in pulses.

### The ripple formula

During the discharge the load current is nearly constant, $I_L \approx V_{pk}/R_L$, because the voltage changes only a little. A capacitor obeys $i_C = C\,dv/dt$. If the current is constant, the voltage changes linearly, and over a time $\Delta t$ it changes by

$$
\Delta V = \frac{I_L\,\Delta t}{C}.
$$

How long is $\Delta t$? The capacitor discharges from one peak almost until the next, so $\Delta t$ is slightly less than the time between peaks. Taking it equal to the full interval gives a simple, slightly pessimistic estimate of the peak-to-peak ripple $V_r$:

$$
V_r \approx \frac{I_L}{f_rC},
$$

where $f_r$ is the **ripple frequency**: 60 Hz for a half-wave rectifier on 60 Hz mains, 120 Hz for full-wave and bridge circuits. This is the calculation of the course's *Power Supply Ripple Voltage Calculation* handout.

The formula rests on one assumption the handout states explicitly: the time constant $\tau = R_LC$ must be much longer than the time between peaks. Here is why. The exact discharge is exponential, $v(t) = V_{pk}e^{-t/R_LC}$. For $t \ll R_LC$ the Taylor series gives $e^{-t/R_LC} \approx 1 - t/R_LC$, so the drop over one ripple period $T_r = 1/f_r$ is $V_{pk}T_r/(R_LC) = (V_{pk}/R_L)(T_r/C) = I_LT_r/C$, the same formula. When $R_LC$ is not much longer than $T_r$, the linear approximation fails and the ripple is no longer small.

With ripple $V_r$, the output swings between $V_{pk}$ and $V_{pk} - V_r$, and its average is approximately the midpoint,

$$
V_{DC} \approx V_{pk} - \frac{V_r}{2}.
$$

### The course's example

The handout works a supply with load current $I_L = 100$ mA ($R_L \approx 160$ Ω), $C = 1000$ µF and a 12 V RMS full-wave source. The time constant is $\tau = 160\times 1000\times 10^{-6} = 160$ ms, much longer than the 8.3 ms between peaks at 120 Hz. The ripple is

$$
V_r = \frac{(0.1\ \text{A})(8.3\ \text{ms})}{1000\ \mu\text{F}} = 0.83\ \text{V}.
$$

The handout then takes $V_{DC,\max} = 1.4\times 12 = 16.8$ V (using 1.4 for $\sqrt{2}$ and ignoring diode drops), $V_{DC,\min} = 16.8 - 0.83 = 16.0$ V, and an average of 16.4 V, the midpoint of the two. (The printed line writes the average as the *difference* divided by 2; the value 16.4 V shows that the *sum* divided by 2 is meant.) Including two bridge-diode drops would lower every voltage by 1.4 V without changing the ripple.

> **Worked example 3.7: a 12 V bridge supply**
>
> A bridge rectifier is driven by a 12 V RMS, 60 Hz secondary and feeds $C = 2200$ µF in parallel with $R_L = 100$ Ω. Use $V_F = 0.7$ V.
>
> *Peak.* $V_p = 12\sqrt{2} = 16.97$ V, so $V_{pk} = 16.97 - 1.4 = 15.57$ V.
>
> *Time constant check.* $R_LC = 100\times 2200\times 10^{-6} = 0.22$ s, which is 26 times the 8.33 ms between peaks. The linear approximation is justified.
>
> *Ripple.* $I_L \approx 15.57/100 = 0.1557$ A; $f_r = 120$ Hz; $V_r = 0.1557/(120\times 2200\times 10^{-6}) = 0.590$ V peak-to-peak.
>
> *DC output.* $V_{DC} \approx 15.57 - 0.590/2 = 15.28$ V. The ripple is 3.9 % of the output.
>
> *Exact check.* Solving numerically for the moment the exponential decay $15.57e^{-t/0.22\,\text{s}}$ meets the rising rectified sine gives a ripple of 0.533 V. The formula overestimates by about 10 %, because it assumes the discharge lasts a full 8.33 ms when it actually ends earlier, as the next peak arrives. For design, an overestimate is the safe side.
>
> *Ratings.* The capacitor charges to 15.57 V; with the usual allowance for mains voltage 10 % high (beyond the course) it could see about 17 V, so a 25 V capacitor is the sensible rating. The load resistor dissipates $15.28^2/100 = 2.33$ W, so it needs a 5 W rating. Each diode must withstand about $V_p - 0.7 = 16.3$ V in reverse; a 1N4001 (50 V) is ample.

### The price of smoothing: short, tall current pulses

*Beyond the course.* The diodes conduct only while the rectified input exceeds the capacitor voltage, a short interval near each peak. In that interval they must replace all the charge the load drew over the whole cycle. Recharging starts when the input, rising towards its peak, reaches $V_{pk} - V_r$. Measuring the phase angle $\phi$ back from the peak, $V_p\cos\phi - 1.4 = V_{pk} - V_r$, which gives $\cos\phi = 1 - V_r/V_p$. For Worked example 3.7, $\cos\phi = 1 - 0.590/16.97 = 0.9652$, so $\phi = 0.2644$ rad, a conduction time of about $\phi/\omega = 0.2644/377 = 0.70$ ms out of each 8.33 ms half-cycle (8.4 %). (The diodes actually stay on for a few hundredths of a millisecond past the peak; a numerical solution gives 0.73 ms in all, so this estimate is good to about 5 %.) The charge per half-cycle is $I_LT_r = 0.1557\times 8.33\ \text{ms} = 1.30$ mC, delivered in roughly 0.70 ms: an average diode current of about 1.85 A *during conduction*, twelve times the load current, with a peak higher still. This is why rectifier diodes have surge ratings, why transformers for capacitor-input supplies run warmer than the load current suggests, and why the piecewise-linear model, with its forward resistance, is useful for rectifiers: those pulses drop more than 0.7 V.

A bigger capacitor makes the ripple smaller but the pulses shorter and taller. The lab handout asks you to weigh exactly this trade-off, comparing low ripple against capacitor size and cost (it quotes \$0.84 for a 1000 µF, 25 V electrolytic and \$0.34 for 470 µF), and against the number of diodes.

Try it yourself. The interactive below simulates all three rectifiers with the exact exponential discharge and compares the measured ripple with the formula $I_L/(f_rC)$. Shrink the capacitor until $R_LC$ is only a few ripple periods and watch the formula break down; switch to the half-wave circuit and watch the ripple double.

<!-- visual:i3-2 -->

> **Warning: electrolytic capacitors are polarised**
>
> Filter capacitors of hundreds or thousands of microfarads are electrolytic, and they work only with the marked polarity. The lab handout warns that reversing one risks "a possible explosion". Also choose a voltage rating above the highest peak the supply can reach, with margin.

## 3.10 Zener diodes and the shunt regulator

### The problem: ripple and load changes

The filtered supply of Worked example 3.7 still has 0.59 V of ripple, and its output depends on the load: draw twice the current and the ripple doubles and the average falls. Many circuits need a voltage that stays put. The simplest cure, and the one Laboratory No. 2 and Quiz 1 explore, is the **Zener regulator**.

### Breakdown as a feature

Every diode breaks down at a large enough reverse voltage. A **Zener diode** is made so that breakdown occurs at a well-defined, fairly low voltage $V_Z$ (from about 2.4 V up to hundreds of volts), and so that it can operate there continuously without damage as long as its power rating is respected. The lab handout puts it in one phrase: the Zener's reverse characteristic has a "constant-voltage component". In the forward direction it behaves like an ordinary silicon diode.

The characteristic in breakdown is nearly vertical. We describe it by:

- $V_Z$, the Zener voltage, specified at a test current $I_{ZT}$ (the lab kit's 1N754 is a 6.8 V Zener; the course's regulator design lab uses a 1N754A);
- $I_{ZK}$ or $I_{Z,\min}$, the **knee current**, the smallest current for which the voltage is well regulated; below it the characteristic rounds off towards zero current;
- $I_{ZM}$ or $I_{Z,\max}$, the largest allowed current, set by the power rating: $I_{Z,\max} = P_{Z,\max}/V_Z$;
- $r_z$, the **dynamic resistance**: the inverse slope of the characteristic in breakdown, typically a few ohms to tens of ohms.

For circuit analysis we use a piecewise-linear model of breakdown: a battery $V_{Z0}$ in series with $r_z$, so that $V_Z = V_{Z0} + r_zI_Z$ for $I_Z$ above the knee. This is exactly what Quiz 1 asks students to draw: "a DC source in series with the Zener's 5 Ω dynamic impedance". In most calculations it is enough to say that the voltage is $V_Z$ at the operating current and changes by $r_z\,\Delta I_Z$ when the current changes.

The Zener is always connected so that it is *reverse* biased: cathode to the positive side. Note the sign convention: we measure $V_Z$ and $I_Z$ as positive quantities in the reverse direction.

### The shunt regulator

Connect an unregulated source $V_I$ through a series resistor $R_S$ to a node; from that node connect the Zener to ground and the load $R_L$ to ground, in parallel. If the Zener is in breakdown, the node voltage is $V_O \approx V_Z$. The current through $R_S$ is fixed by the voltage across it:

$$
I_I = \frac{V_I - V_Z}{R_S}.
$$

(We call this current $I_I$, not $I_S$, to keep it distinct from the diode saturation current.) Kirchhoff's current law at the node splits it between Zener and load:

$$
I_Z = I_I - I_L, \qquad I_L = \frac{V_Z}{R_L}.
$$

This is the key to the whole circuit: the series resistor sets a total current, and the Zener takes whatever the load does not. If the load draws more, the Zener draws less, and the output voltage barely changes. The Zener is a valve that dumps surplus current to ground. It works only as long as the Zener current stays between its limits:

- **Dropout.** If $I_L$ rises to $I_I$, the Zener current reaches zero and the diode leaves breakdown. The circuit becomes a plain voltage divider, $V_O = V_IR_L/(R_S + R_L)$, which is less than $V_Z$. This is the answer to the lab's question of why the Zener stops regulating for small $R$, and why the hint says to think "voltage divider". Setting $V_IR_L/(R_S + R_L) = V_Z$ gives the smallest load resistance that is still regulated (with the knee current neglected):

$$
R_{L,\min} = \frac{R_SV_Z}{V_I - V_Z}.
$$

- **Overload.** If the load is removed (or $V_I$ is high), all of $I_I$ flows in the Zener, which must then dissipate $P_Z = V_ZI_I$. This must not exceed the rating.

These two limits turn into a design procedure. With $V_I$ between $V_{I,\min}$ and $V_{I,\max}$ and $I_L$ between $I_{L,\min}$ and $I_{L,\max}$:

$$
R_S \le \frac{V_{I,\min} - V_Z}{I_{Z,\min} + I_{L,\max}}, \qquad
\frac{V_{I,\max} - V_Z}{R_S} - I_{L,\min} \le I_{Z,\max}.
$$

The first inequality keeps the Zener in breakdown in the worst case for dropout (lowest input, heaviest load). The second keeps it within its power rating in the worst case for overload (highest input, lightest load). Choose $R_S$ as large as the first allows (it wastes least current), then check the second.

<!-- visual:f3-4 -->

### How well does it regulate?

Replace the Zener by its model, $V_{Z0}$ in series with $r_z$, and ask how much the output changes when the input changes by $\Delta V_I$ (with a fixed load). The changes obey a linear circuit in which $V_{Z0}$ is a short for changes: $\Delta V_I$ drives $R_S$ in series with $r_z\parallel R_L$. So the **line regulation** is

$$
\frac{\Delta V_O}{\Delta V_I} = \frac{r_z\parallel R_L}{R_S + r_z\parallel R_L} \approx \frac{r_z}{R_S + r_z}\quad (R_L \gg r_z).
$$

The same ratio applies to ripple: a ripple of $V_r$ at the input appears at the output multiplied by this factor. This is the calculation Quiz 1 asks for.

For a change in load current with fixed input, the Thévenin resistance seen by the load (Chapter 1) is $V_{Z0}$ and $V_I$ shorted, leaving $R_S\parallel r_z$. The **load regulation** is

$$
\Delta V_O = -(R_S\parallel r_z)\,\Delta I_L \approx -r_z\,\Delta I_L .
$$

Both results say the same thing: the smaller $r_z$ is compared with $R_S$, the better the regulation.

> **Worked example 3.8: designing a 5.1 V Zener regulator**
>
> The unregulated input varies between 11 V and 13 V (nominal 12 V). The load draws between 0 and 40 mA. The Zener has $V_Z = 5.1$ V, $r_z = 7$ Ω, a knee current of 5 mA and a power rating of 0.5 W.
>
> *Zener current limit.* $I_{Z,\max} = 0.5/5.1 = 98.0$ mA.
>
> *Series resistor.* $R_S \le (11 - 5.1)/(0.005 + 0.040) = 5.9/0.045 = 131.1$ Ω. The nearest 5 % value below is 130 Ω, but that leaves no margin for resistor tolerance, so choose $R_S = 120$ Ω.
>
> *Check dropout (11 V, 40 mA).* $I_I = 5.9/120 = 49.2$ mA; $I_Z = 49.2 - 40 = 9.2$ mA, above the 5 mA knee.
>
> *Check overload (13 V, no load).* $I_I = (13 - 5.1)/120 = 65.8$ mA, all in the Zener: $P_Z = 5.1\times 0.0658 = 0.336$ W, below 0.5 W.
>
> *Series resistor power.* Worst case at 13 V: $(13 - 5.1)^2/120 = 0.520$ W, so use a 1 W resistor.
>
> *Regulation at full load.* $R_L = 5.1/0.040 = 127.5$ Ω, so $r_z\parallel R_L = 6.64$ Ω and the line regulation is $6.64/(120 + 6.64) = 0.0524$. The full 2 V input range moves the output by $2\times 0.0524 = 105$ mV. If the input is the bridge supply of Worked example 3.7 with 0.590 V of ripple, the output ripple is $0.590\times 0.0524 = 31$ mV, a reduction by a factor of 19.
>
> *Load regulation.* $R_S\parallel r_z = 120\parallel 7 = 6.61$ Ω, so going from no load to 40 mA lowers the output by $6.61\times 0.040 = 0.26$ V.
>
> *Dropout at nominal input.* $R_{L,\min} = 120\times 5.1/(12 - 5.1) = 88.7$ Ω, or a load current of 57.5 mA; beyond that the Zener drops out (with the 5 mA knee current taken into account, regulation degrades from about 52.5 mA).

### Limitations

The Zener regulator is simple and cheap, but it is inefficient: the series resistor and the Zener burn power even at no load, and the full current $I_I$ flows whatever the load takes. Its regulation is limited by $r_z$: in Worked example 3.8 a 40 mA load change moved the output by a quarter of a volt. And $V_Z$ itself drifts with temperature. Better regulators use the Zener only as a *reference* and let a transistor carry the load current: the emitter-follower regulator and the op-amp-driven regulator that the course builds in Laboratory No. 6. Chapter 12 treats them.

## 3.11 Clippers, clamps and peak detectors

### Clippers

A **clipper** (or limiter) removes the part of a waveform beyond some level. The course's diode chart shows two families.

**Series clippers** put the diode in series with the load. A *negative series clipper* passes the positive half-cycles (minus 0.7 V) and blocks the negative ones: it is the half-wave rectifier of Section 3.8 without a transformer. Reversing the diode gives a *positive series clipper*, which passes only the negative half-cycles. Adding a DC source in series with the diode (a *biased* series clipper) moves the level at which the diode turns on.

**Shunt clippers** put a series resistor $R_S$ in the signal path and the diode across the output. While the diode is off, the output is the divider $v_{in}R_L/(R_S + R_L)$. When the output tries to go beyond the diode's turn-on voltage, the diode conducts and holds it there. A *negative shunt clipper* (diode with anode to ground) limits the negative swing to $-0.7$ V; a *biased* shunt clipper with a DC source $V_{DC}$ in series with the diode limits at $V_{DC} + 0.7$ V. Replacing the diode by a Zener gives a *Zener shunt clipper*, which limits at $+V_Z$ in one direction and $-0.7$ V in the other; two Zeners back to back give a *symmetrical* clipper that limits at $\pm(V_Z + 0.7)$ V, because on each half-cycle one Zener is in breakdown and the other is forward biased. Shunt clippers protect inputs from overvoltage; the varistor of Section 3.7 is, in effect, a symmetrical Zener clipper for the mains.

### Clamps

A **clamper** shifts a waveform up or down without changing its shape: it restores a DC level. A capacitor is placed in series with the signal and a diode across the output. In a *negative clamper* the diode has its anode at the output and its cathode at ground, so it conducts whenever the output tries to exceed $+0.7$ V. The first positive peak drives the diode into conduction and charges the capacitor to $V_p - 0.7$, with the plate on the input side positive. After that, the capacitor acts as a battery in series with the input, so

$$
v_{out} = v_{in} - (V_p - 0.7).
$$

The output peaks at $+0.7$ V (when $v_{in} = +V_p$) and falls to $-2V_p + 0.7$ (when $v_{in} = -V_p$). The whole waveform has been pushed down so that its top sits at $+0.7$ V; the course's chart records the negative peak as approximately minus the input's peak-to-peak value. Reversing the diode gives a *positive clamper*, whose output bottoms at $-0.7$ V and rises to about $+V_{pp}$. For the clamp to hold, the capacitor must not discharge noticeably through $R_L$ between peaks: $R_LC$ must be much longer than the period.

### Peak detectors

A diode charging a capacitor with no load (or a very light one) holds the largest voltage it has seen: a **peak detector**, the "peak sampler" of the course's syllabus. It is the capacitor-input rectifier of Section 3.9 with $R_L$ so large that the ripple is negligible. The voltage held is $V_p - 0.7$, and it droops at the rate $I_L/C$ because of the load and the capacitor's own leakage. The AM detector of Chapter 2 is a peak detector whose time constant is chosen to *follow* a slowly varying envelope rather than hold a single peak. The 0.7 V error and its temperature drift (Section 3.3) can be removed by putting the diode inside an op-amp feedback loop: the *precision rectifier* that students build in Laboratory No. 4, once op amps have been introduced.

*Beyond the course:* a clamp followed by a peak detector makes a **voltage doubler**. The clamp shifts the waveform to swing between about 0 and $2V_p$; the peak detector then holds about $2V_p$, less two diode drops.

<!-- visual:f3-5 -->

> **Worked example 3.9: a clamp and a biased clipper**
>
> (a) A 1 kHz sine of peak 5 V drives a negative clamper with $C = 1$ µF and $R_L = 100$ kΩ, using a diode with $V_F = 0.7$ V. The capacitor charges to $5 - 0.7 = 4.3$ V, so $v_{out} = v_{in} - 4.3$ V: the output swings from $+0.7$ V to $-9.3$ V, with an average of $-4.3$ V. The time constant $R_LC = 0.1$ s is 100 periods, so between peaks the capacitor loses only about $4.3\times(1\ \text{ms}/0.1\ \text{s}) = 43$ mV, which the diode replaces at each positive peak.
>
> (b) The same sine drives a biased positive shunt clipper: $R_S = 1$ kΩ in series, then a diode in series with a 2 V source across the 10 kΩ load, so that the diode conducts when the output exceeds $2 + 0.7 = 2.7$ V. Positive half-cycles are flattened at 2.7 V. The diode never conducts on negative half-cycles, so the negative peak is the divider value $-5\times 10/(1 + 10) = -4.55$ V. The clipping begins when the divided input reaches 2.7 V, at $v_{in} = 2.7\times 11/10 = 2.97$ V, i.e. at $\arcsin(2.97/5) = 36.4°$ into each cycle.

## 3.12 Exercises

Unless stated otherwise, take $V_T = 26$ mV, use the constant-drop model with $V_F = 0.7$ V for rectifier calculations, and assume 60 Hz mains.

1. **(Concept)** (a) Compute the thermal voltage at 0 °C and at 100 °C. (b) Explain, using the diode equation, why an unbiased diode carries no current. (c) A diode has $I_S = 10^{-14}$ A. What current flows at $V_D = -1$ V, and at $V_D = -10$ V? Why does the equation fail to predict anything at $-100$ V? (d) On semi-log axes the forward characteristic is a straight line. Which quantity sets its slope and which sets its position?
2. **(Computation)** (Adapted from Problem Set 1.) A diode carries 200 µA. Find its voltage if (a) $I_S = 5\times 10^{-12}$ A, (b) $I_S = 5\times 10^{-14}$ A. Explain in one sentence why the smaller saturation current gives the larger voltage.
3. **(Computation)** (Adapted from Problem Set 1.) By how much must the forward voltage of a diode change to increase its current by a factor of (a) 5, (b) 50? (c) By what factor does the current change if the voltage rises by exactly 100 mV?
4. **(Derivation)** (Beyond the course.) Assume $I_S = CT^3e^{-V_G/V_T}$ with $V_G = 1.12$ V. (a) Derive $dV_D/dT = (V_D - V_G - 3V_T)/T$ at constant current. (b) Evaluate it for $V_D = 0.55$ V at 300 K. (c) Show that $d(\ln I_S)/dT = 3/T + V_G/(V_TT)$ and hence find the temperature rise that doubles $I_S$ at 300 K.
5. **(Computation)** (Adapted from Laboratory No. 2, Experiment 1.) A log amplifier with a 1.5 kΩ input resistor gives $V_{OUT} = -0.477$ V for $V_{IN} = 0.1$ V and $V_{OUT} = -0.585$ V for $V_{IN} = 1.0$ V. (a) Find the slope in mV per decade. (b) Assuming the model $I_D = I_Se^{V_D/nV_T}$, find $n$ and $I_S$. (c) What output do you predict for $V_{IN} = 10$ mV, and why might the measurement disagree?
6. **(Computation)** A 3 V source drives a diode with $I_S = 10^{-13}$ A through 470 Ω. (a) Write the load line and its intercepts. (b) Find the Q-point by iteration starting from 0.7 V. (c) Compare with the constant-drop model.
7. **(Design)** (Adapted from Problem Set 1.) A supply $V_{PS}$ that varies between 6 V and 12 V feeds resistor $R_1$ to a node; from the node, resistor $R_2$ and a diode are connected in parallel to ground. Treating the diode as a 0.7 V drop, choose $R_1$ and $R_2$ so that the diode current is at least 1 mA when $V_{PS} = 6$ V and the diode dissipates at most 8 mW when $V_{PS} = 12$ V. Then choose 5 % standard values that satisfy both conditions.
8. **(Computation)** For a diode with $I_S = 10^{-14}$ A, fit a piecewise-linear model through the points of the true curve at 0.5 mA and 5 mA. Use it to find the current when a 2 V source drives the diode through 200 Ω, and compare with the exact solution and with the constant-drop model.
9. **(Computation)** (Adapted from Quiz 1.) A +40 V supply feeds four diodes in series through a rheostat $R$. Each diode has $V_F = 0.65$ V. A 100 mV, 1 kHz signal is applied through 150 Ω and a coupling capacitor; the output is taken across the diode string through another capacitor. Both capacitors are short circuits at 1 kHz; the temperature is 25 °C. (a) With $R = 37.4$ kΩ, find the small-signal resistance of each diode. (b) Find the output voltage. (c) What value of $R$ reduces the output to 25 mV?
10. **(Derivation)** (a) Show that the relative error of the small-signal model at the positive peak of a swing $v_d$ is approximately $v_d/(2V_T)$ for small $v_d$. (b) Find numerically the largest swing for which the error is at most 1 %. (c) Explain why this limit is independent of the DC current.
11. **(Computation)** (Adapted from Laboratory No. 2, Experiment 2.) A 1N4001 feeds a 2.0 kΩ resistor from a 100 Hz sine. For input amplitudes of (a) 6 V peak-to-peak and (b) 20 V peak-to-peak, find the peak output, the peak current and the fraction of each cycle for which the output is zero. (c) At 10 kHz you observe reverse conduction lasting 2 µs after each positive half-cycle. What fraction of a half-period is that, and what would it be at 100 kHz?
12. **(Computation)** (Adapted from Laboratory No. 2, Experiment 3.) The lab transformer is 12.6 V RMS with a centre tap. (a) With no filter capacitor, predict the peak and average output of the half-wave (whole winding), full-wave centre-tapped, and bridge rectifiers. (b) What centre-tapped secondary voltage would make the full-wave circuit's peak output equal to the bridge's? To the half-wave's? (c) With a filter capacitor the bridge output is about its peak value. What power rating is needed for a 1000 Ω load, and for a 100 Ω load?
13. **(Computation)** (Adapted from Laboratory No. 2, Experiment 3.) Continue Exercise 12 with a 1000 µF filter capacitor and a 100 Ω load. (a) Predict the peak-to-peak ripple of each circuit from $V_r = I_L/(f_rC)$. (b) Compare $R_LC$ with the time between peaks. (c) How does the bridge ripple change with 1470 µF, and with a 1000 Ω load? (d) The exact exponential calculation gives 2.42 V, 0.58 V and 1.17 V for the three circuits with 1000 µF and 100 Ω. Explain the direction of the discrepancy.
14. **(Application)** (Adapted from Quiz 1.) A full-wave rectifier uses two diodes and a 24 V RMS centre-tapped transformer with zero source resistance, and a 2200 µF filter capacitor. (a) To what voltage does the capacitor charge with no load? (b) What load current gives 1.5 V peak-to-peak ripple? (c) What is the average output at that current? (d) What voltage rating should the capacitor have? (e) The load is replaced by a series resistor and a 9.1 V Zener with 6 Ω dynamic resistance. Choose the smallest standard 5 % resistor that limits the current to the value of (b), modelling the supply as its average DC value plus the ripple. (f) What ripple appears across the Zener?
15. **(Computation)** (Adapted from Problem Set 1.) A Zener regulator has $V_I = 9$ V, series resistance 24 Ω and a 6.2 V Zener whose current must stay between 5 mA and 110 mA. (a) Find the allowed range of load resistance. Is an open-circuit load allowed? (b) What power ratings do the Zener, the load and the series resistor need?
16. **(Computation)** (Adapted from Laboratory No. 2, Experiment 4.) A +15 V supply feeds a 1.0 kΩ resistor in series with a 6.8 V Zener (the 1N754); a load $R$ is connected across the Zener. (a) For $R = 10$ kΩ, 1.0 kΩ and 100 Ω, find the load current, the Zener current and the output voltage. (b) Find the value of $R$ below which regulation is lost, and explain why in terms of a voltage divider.
17. **(Computation and concept)** (a) Two 4.7 V Zeners connected back to back, with forward drops of 0.7 V, are placed across the output of a 1 kΩ series resistor driven by a 10 V peak sine (no other load). Sketch the output, give its limits, and find the fraction of each cycle during which it is clipped. (b) A ±3 V square wave drives a positive clamper. What are the output's maximum and minimum? (c) A peak detector holds the peak of a 5 V sine on 10 µF, loaded by 1 MΩ. How much does it droop in one 1 ms period?
18. **(Concept)** Choose a diode type from Section 3.7 for each job and give the deciding characteristic: (a) the rectifier in a 5 V, 100 kHz switching supply; (b) a 700 V peak rectifier on a 60 Hz supply; (c) electronic tuning of a radio's tuned circuit; (d) a 5.1 V reference; (e) passing a logic signal between two circuits with no electrical connection; (f) detecting a 100 MHz signal of a few millivolts.

### Solutions

> **Solution 3.1**
>
> (a) $V_T = kT/q$. At 0 °C, $T = 273.15$ K: $V_T = (1.3807\times 10^{-23})(273.15)/(1.6022\times 10^{-19}) = 23.54$ mV. At 100 °C, $T = 373.15$ K: $V_T = 32.16$ mV.
>
> (b) At $V_D = 0$, $e^0 = 1$ and $I_D = I_S(1 - 1) = 0$. Physically, with no applied voltage the junction is in equilibrium; the diffusion current exactly balances the opposite drift current, so there is no net flow. (A diode that delivered current with no voltage would be a perpetual energy source.)
>
> (c) At $-1$ V, $e^{-1/0.026} = e^{-38.5} \approx 2\times 10^{-17}$, so $I_D = -10^{-14}(1 - 2\times 10^{-17}) = -10^{-14}$ A. At $-10$ V the exponential is even smaller and $I_D = -10^{-14}$ A again: the reverse current has saturated. At $-100$ V the Shockley equation still predicts $-I_S$, but real diodes may break down, a mechanism the equation does not contain; the equation simply does not describe that region.
>
> (d) $\ln I_D = \ln I_S + V_D/V_T$, a straight line in $V_D$ on a logarithmic current axis. Its slope (one decade per $V_T\ln 10 = 60$ mV) is set by $V_T$, that is, by temperature (and by $n$ if the ideality factor is included); its position is set by $I_S$, which varies from device to device.

> **Solution 3.2**
>
> Forward bias with $I_D \gg I_S$, so $V_D = V_T\ln(I_D/I_S)$.
>
> (a) $I_D/I_S = 200\times 10^{-6}/(5\times 10^{-12}) = 4\times 10^7$; $\ln(4\times 10^7) = 17.504$; $V_D = 0.026\times 17.504 = 0.4551$ V.
>
> (b) $I_D/I_S = 4\times 10^9$; $\ln(4\times 10^9) = 22.110$; $V_D = 0.5748$ V.
>
> The ratio of saturation currents is 100, two decades, so the voltages differ by $2\times 59.9 = 119.7$ mV: $0.4551 + 0.1197 = 0.5748$. A smaller $I_S$ means a "harder" junction that needs a larger exponential factor, hence a larger voltage, for the same current.

> **Solution 3.3**
>
> From Section 3.2, $\Delta V_D = V_T\ln(I_{D2}/I_{D1})$.
>
> (a) $0.026\ln 5 = 0.026\times 1.6094 = 41.8$ mV.
>
> (b) $0.026\ln 50 = 0.026\times 3.9120 = 101.7$ mV.
>
> (c) $I_{D2}/I_{D1} = e^{0.100/0.026} = e^{3.846} = 46.8$.
>
> Check: (b) is (a) plus one decade, $41.8 + 59.9 = 101.7$ mV.

> **Solution 3.4**
>
> (a) Taking logarithms, $\ln I_S = \ln C + 3\ln T - V_G/V_T$, so $V_D = V_T\ln I_D - V_T\ln I_S = V_T\ln I_D - V_T\ln C - 3V_T\ln T + V_G$.
>
> Differentiate at constant $I_D$. Since $V_T = kT/q$, $dV_T/dT = V_T/T$. The first three terms each contain the factor $V_T$, which contributes $(1/T)$ times the term itself; the term $-3V_T\ln T$ contributes in addition $-3V_T\cdot(1/T)$ from differentiating $\ln T$. $V_G$ is constant. So $dV_D/dT = (1/T)(V_T\ln I_D - V_T\ln C - 3V_T\ln T) - 3V_T/T$. The bracket equals $V_D - V_G$, hence $dV_D/dT = (V_D - V_G - 3V_T)/T$.
>
> (b) With $V_T = 25.85$ mV: $(0.55 - 1.12 - 0.07756)/300 = -0.64756/300 = -2.16$ mV/K.
>
> (c) $\frac{d}{dT}\ln I_S = \frac{3}{T} - V_G\frac{d}{dT}\frac{q}{kT} = \frac{3}{T} + \frac{V_Gq}{kT^2} = \frac{3}{T} + \frac{V_G}{V_TT}$. At 300 K: $0.0100 + 1.12/(0.02585\times 300) = 0.0100 + 0.1444 = 0.1544$ per kelvin. $I_S$ doubles when $\ln I_S$ rises by $\ln 2 = 0.693$, which takes $0.693/0.1544 = 4.5$ K. This confirms the rule "doubles about every 5 °C" used in Section 3.3.

> **Solution 3.5**
>
> The diode currents are $I_1 = 0.1/1500 = 66.67$ µA and $I_2 = 1.0/1500 = 666.7$ µA, a factor of 10 apart. The diode voltages are the magnitudes of the outputs, 0.477 V and 0.585 V.
>
> (a) Slope: $0.585 - 0.477 = 0.108$ V per decade, 108 mV per decade.
>
> (b) With the ideality factor, one decade corresponds to $nV_T\ln 10$, so $n = 0.108/(0.026\times 2.3026) = 1.80$. Then $I_S = I_1e^{-V_{D1}/nV_T} = (66.67\times 10^{-6})e^{-0.477/(1.804\times 0.026)} = (66.67\times 10^{-6})e^{-10.17} = 2.55$ nA. Check with the second point: $(666.7\times 10^{-6})e^{-0.585/0.04690} = 2.55$ nA. (With $n$ forced to 1, no single $I_S$ could fit both points: that is the signature of $n \ne 1$.)
>
> (c) $V_{IN} = 10$ mV is one decade below 0.1 V, so the model predicts $V_{OUT} = -(0.477 - 0.108) = -0.369$ V. The measured value may differ (in a direction set by the sign of the op amp's input current) because the diode current is now only 6.7 µA, and the op amp's input current and the diode's own leakage become a larger fraction of it, the low-input failure the handout warns about.

> **Solution 3.6**
>
> (a) $I_D = (3 - V_D)/470$. Intercepts: $V_S/R = 3/470 = 6.383$ mA at $V_D = 0$; $V_D = 3$ V at $I_D = 0$.
>
> (b) $V_D^{(k+1)} = 0.026\ln\big((3 - V_D^{(k)})/(470\times 10^{-13})\big)$. From 0.7 V: $I = 4.894$ mA gives 0.63996 V; then $I = 5.0214$ mA gives 0.64063 V; then $I = 5.01994$ mA gives 0.64062 V. Q-point: $V_D = 0.6406$ V, $I_D = 5.020$ mA. Check: $10^{-13}e^{0.64062/0.026} = 10^{-13}\times 5.020\times 10^{10} = 5.020$ mA.
>
> (c) Constant drop: $(3 - 0.7)/470 = 4.894$ mA, 2.5 % low, because the true diode voltage is 59 mV below 0.7 V.

> **Solution 3.7**
>
> With the diode at 0.7 V, $R_2$ carries $0.7/R_2$ and $R_1$ carries $(V_{PS} - 0.7)/R_1$. KCL at the node: $(V_{PS} - 0.7)/R_1 = 0.7/R_2 + I_D$.
>
> Maximum diode current: $8\ \text{mW}/0.7\ \text{V} = 11.43$ mA.
>
> At 6 V: $5.3/R_1 = 0.7/R_2 + 1$ mA. At 12 V: $11.3/R_1 = 0.7/R_2 + 11.43$ mA. Subtract: $6/R_1 = 10.43$ mA, so $R_1 = 575.3$ Ω. Then $0.7/R_2 = 5.3/575.3 - 1\ \text{mA} = 9.212 - 1 = 8.212$ mA, so $R_2 = 85.2$ Ω.
>
> *Standard values.* The nearest values, 560 Ω and 82 Ω, fail: at 12 V, $I_D = 11.3/560 - 0.7/82 = 20.18 - 8.54 = 11.64$ mA, or 8.15 mW. Rounding $R_1$ up reduces the maximum current but also the minimum; compensate by raising $R_2$. With $R_1 = 680$ Ω and $R_2 = 120$ Ω: at 6 V, $I_D = 5.3/680 - 0.7/120 = 7.794 - 5.833 = 1.96$ mA; at 12 V, $I_D = 11.3/680 - 5.833 = 16.618 - 5.833 = 10.78$ mA, or $7.55$ mW. Both conditions hold with margin. (Other valid pairs exist, e.g. 620 Ω with 100 Ω.)

> **Solution 3.8**
>
> True curve: $V_a = 0.026\ln(0.5\times 10^{-3}/10^{-14}) = 0.6405$ V at 0.5 mA and $V_b = 0.026\ln(5\times 10^{-3}/10^{-14}) = 0.7004$ V at 5 mA. Then $r_f = (0.7004 - 0.6405)/(4.5\ \text{mA}) = 0.05987/0.0045 = 13.30$ Ω and $V_\gamma = 0.6405 - (0.5\ \text{mA})(13.30) = 0.6339$ V.
>
> Piecewise-linear: $I_D = (2 - 0.6339)/(200 + 13.30) = 1.3661/213.30 = 6.405$ mA.
>
> Exact (by iteration): $V_D = 0.7071$ V, $I_D = (2 - 0.7071)/200 = 6.465$ mA.
>
> Constant drop: $(2 - 0.7)/200 = 6.500$ mA.
>
> The current (6.5 mA) lies above the fitted range (0.5 to 5 mA), where the straight line falls below the curving exponential, so the piecewise-linear model underestimates by 0.9 %. The constant-drop model happens to be within 0.6 % because the true voltage is close to 0.7 V at this current.

> **Solution 3.9**
>
> (a) At 25 °C, $V_T = 25.69$ mV. DC current: $(40 - 4\times 0.65)/37.4\ \text{k}\Omega = 37.4/37400 = 1.000$ mA. So $r_d = 25.69\ \text{mV}/1\ \text{mA} = 25.69$ Ω per diode.
>
> (b) String: $4\times 25.69 = 102.8$ Ω. In parallel with $R$: $102.8\parallel 37400 = 102.5$ Ω. Output: $100\times 102.5/(150 + 102.5) = 40.6$ mV.
>
> (c) Neglecting $R$ (justified below), $100\,r/(150 + r) = 25$ gives $75r = 3750$, $r = 50$ Ω, so 12.5 Ω per diode and $I_D = 25.69/12.5 = 2.055$ mA. Then $R = 37.4\ \text{V}/2.055\ \text{mA} = 18.2$ kΩ. Check including $R$: the string is $4\times 12.5 = 50$ Ω, $50\parallel 18200 = 49.86$ Ω, and the output is $100\times 49.86/199.86 = 24.9$ mV, close enough.

> **Solution 3.10**
>
> (a) Exact increment at the peak: $I_D(e^x - 1)$ with $x = v_d/V_T$; linear: $I_Dx$. Relative error $(e^x - 1 - x)/x = (x^2/2 + x^3/6 + \cdots)/x = x/2 + x^2/6 + \cdots \approx x/2 = v_d/(2V_T)$.
>
> (b) Solve $(e^x - 1)/x = 1.01$. The first-order estimate is $x = 0.02$; a numerical solution gives $x = 0.01987$, so $v_d = 0.01987\times 26\ \text{mV} = 0.52$ mV.
>
> (c) The ratio $i_D/I_D = e^{v_d/V_T}$ depends only on $v_d/V_T$, not on $I_D$: every Q-point on an exponential looks the same after rescaling the current. So the voltage limit is the same at every bias; only the current swing scales with $I_D$.

> **Solution 3.11**
>
> (a) 6 V peak-to-peak is 3 V peak. Peak output $3 - 0.7 = 2.3$ V; peak current $2.3/2000 = 1.15$ mA. The diode conducts for $3\sin\theta > 0.7$, i.e. from $\theta_0 = \arcsin(0.2333) = 0.2355$ rad to $\pi - \theta_0$, a fraction $(\pi - 2\theta_0)/(2\pi) = 0.425$ of the cycle. The output is zero for $1 - 0.425 = 0.575$ of the cycle, noticeably more than half.
>
> (b) 10 V peak: output 9.3 V, current 4.65 mA, $\theta_0 = \arcsin(0.07) = 0.0701$ rad, conduction fraction 0.478, zero for 0.522 of the cycle. The larger the signal, the closer the fraction to one half, because the 0.7 V threshold becomes relatively smaller.
>
> (c) At 10 kHz a half-period is 50 µs, so 2 µs is 4 % of it. At 100 kHz (half-period 5 µs) the same recovery would be 40 %: the "rectifier" would conduct backwards for almost half of each negative half-cycle.

> **Solution 3.12**
>
> (a) Whole winding peak $12.6\sqrt{2} = 17.82$ V; each half 8.91 V.
>
> - Half-wave: peak $17.82 - 0.7 = 17.12$ V; average about $17.12/\pi = 5.45$ V.
> - Full-wave centre-tapped: peak $8.91 - 0.7 = 8.21$ V; average $2\times 8.21/\pi = 5.23$ V.
> - Bridge: peak $17.82 - 1.4 = 16.42$ V; average $2\times 16.42/\pi = 10.45$ V.
>
> (b) Bridge peak is 16.42 V, so each half-winding needs a peak of $16.42 + 0.7 = 17.12$ V, i.e. $17.12/\sqrt{2} = 12.11$ V RMS per half, a 24.2 VCT transformer. To match the half-wave's 17.12 V, each half needs $17.82$ V peak, 12.6 V RMS: a 25.2 VCT transformer, twice the original.
>
> (c) $16.42^2/1000 = 0.27$ W, so a 1/2 W resistor; $16.42^2/100 = 2.70$ W, hence the "special 5 watt resistor" the handout tells you to collect. (The half-wave circuit charges to 17.12 V and dissipates $2.93$ W in 100 Ω, still within 5 W.)

> **Solution 3.13**
>
> (a) $I_L \approx V_{pk}/100$.
>
> - Half-wave: $I_L = 0.1712$ A, $f_r = 60$ Hz: $V_r = 0.1712/(60\times 10^{-3}) = 2.85$ V.
> - Centre-tapped: $I_L = 0.0821$ A, $f_r = 120$ Hz: $V_r = 0.0821/0.12 = 0.684$ V.
> - Bridge: $I_L = 0.1642$ A, $f_r = 120$ Hz: $V_r = 0.1642/0.12 = 1.37$ V.
>
> (b) $R_LC = 100\times 10^{-3} = 0.1$ s, which is 6 times the 16.7 ms between half-wave peaks and 12 times the 8.33 ms between full-wave peaks. The approximation is fair, not excellent, especially for the half-wave.
>
> (c) With 1470 µF: $0.1642/(120\times 1.47\times 10^{-3}) = 0.931$ V. With a 1000 Ω load, $I_L$ falls tenfold and so does the ripple: 0.137 V.
>
> (d) The exact values are 15 % lower. The formula assumes the capacitor discharges for the full interval between peaks, but the diodes start conducting again before the peak, so the discharge is shorter; in addition the exponential decays slightly more slowly than its tangent line. Both effects make the true ripple smaller, and the error grows as $R_LC/T_r$ shrinks.

> **Solution 3.14**
>
> (a) Each half of the winding has a peak of $12\sqrt{2} = 16.97$ V; with one diode drop the capacitor charges to $16.27$ V.
>
> (b) $V_r = I_L/(f_rC)$ with $f_r = 120$ Hz: $I_L = V_rf_rC = 1.5\times 120\times 2200\times 10^{-6} = 0.396$ A.
>
> (c) $V_{DC} = 16.27 - 1.5/2 = 15.52$ V.
>
> (d) The capacitor sees at most 16.27 V (more if the mains is high); a 25 V rating is the next common value with margin.
>
> (e) Model the supply as 15.52 V DC plus 1.5 V peak-to-peak ripple. The resistor carries $(15.52 - 9.1)/R_S$, which must not exceed 0.396 A: $R_S \ge 6.42/0.396 = 16.2$ Ω. The smallest standard value above is 18 Ω, giving $6.42/18 = 0.357$ A.
>
> (f) For the ripple, the DC sources are shorts, and the ripple divides between $R_S$ and $r_z$: $1.5\times 6/(18 + 6) = 0.375$ V peak-to-peak (the load, much larger than 6 Ω, changes this only slightly). The Zener removes only 75 % of the ripple here, because $R_S$ is only three times $r_z$. A Zener regulator passing large currents through a small series resistor is a poor ripple filter; this is why Chapter 12 moves the load current into a transistor.

> **Solution 3.15**
>
> (a) Series current: $I_I = (9 - 6.2)/24 = 116.7$ mA. Heaviest load: $I_Z = 5$ mA, so $I_L = 111.7$ mA and $R_L = 6.2/0.1117 = 55.5$ Ω. Lightest load: $I_Z = 110$ mA, so $I_L = 6.67$ mA and $R_L = 6.2/0.00667 = 930$ Ω. The load must lie between 55.5 Ω and 930 Ω. An open circuit is *not* allowed: all 116.7 mA would flow in the Zener, above its 110 mA limit. (In the original problem set the series current happened to equal the Zener's maximum, so an open circuit was just permissible.)
>
> (b) Zener: $6.2\times 0.110 = 0.682$ W, so a 1 W part. Load at 55.5 Ω: $6.2\times 0.1117 = 0.692$ W, so a 1 W resistor. Series resistor: $2.8\times 0.1167 = 0.327$ W, so 1/2 W.

> **Solution 3.16**
>
> If the Zener regulates, the output is 6.8 V and the 1 kΩ resistor carries $(15 - 6.8)/1000 = 8.2$ mA.
>
> (a) $R = 10$ kΩ: $I_L = 0.68$ mA, $I_Z = 8.2 - 0.68 = 7.52$ mA, $V_O = 6.8$ V. $R = 1.0$ kΩ: $I_L = 6.8$ mA, $I_Z = 1.4$ mA, $V_O = 6.8$ V (only just: 1.4 mA is near the knee of a small Zener). $R = 100$ Ω: the formula gives $I_Z = 8.2 - 68 = -59.8$ mA, impossible, so the Zener is off. The circuit is a divider: $V_O = 15\times 100/1100 = 1.36$ V, $I_L = 13.6$ mA, $I_Z = 0$.
>
> (b) Regulation is lost when the divider voltage falls below $V_Z$: $R_{\min} = 1000\times 6.8/(15 - 6.8) = 829$ Ω. Below this value the load demands more than the 8.2 mA that the series resistor can supply at 6.8 V; the output sags, the Zener leaves breakdown, and the circuit reverts to a voltage divider.

> **Solution 3.17**
>
> (a) On the positive half-cycle the upper Zener (say) breaks down at 4.7 V and the other is forward biased at 0.7 V, so the output is held at $+5.4$ V; on the negative half-cycle the roles swap and it is held at $-5.4$ V. Between these levels both are off and $v_{out} = v_{in}$ (no load, no current in the 1 kΩ). Clipping occurs when $|v_{in}| > 5.4$ V: $10\sin\theta > 5.4$ from $\theta = \arcsin 0.54 = 32.7°$ to $147.3°$, a fraction $(180 - 65.4)/180 = 0.637$ of each half-cycle, hence of the whole cycle. The output is a nearly trapezoidal wave between $\pm 5.4$ V.
>
> (b) The positive clamper charges its capacitor on the negative peak to $3 - 0.7 = 2.3$ V and shifts the wave up by that amount: the output goes from $-3 + 2.3 = -0.7$ V to $3 + 2.3 = 5.3$ V.
>
> (c) The detector holds $5 - 0.7 = 4.3$ V. The load draws $4.3\ \text{V}/1\ \text{M}\Omega = 4.3$ µA, so in 1 ms the voltage falls by $I\Delta t/C = 4.3\times 10^{-6}\times 10^{-3}/10^{-5} = 0.43$ mV, which the next peak restores.

> **Solution 3.18**
>
> (a) Schottky: no stored charge, so no reverse-recovery loss at 100 kHz, and a low forward drop that matters at 5 V. (b) A 1 A silicon rectifier rated for 1000 V, such as the 1N4007: high reverse-voltage rating; speed is irrelevant at 60 Hz. (c) Varactor: its capacitance varies with reverse voltage. (d) Zener diode operated in breakdown. (e) Optocoupler: an LED and photodiode in one package give electrical isolation. (f) Schottky: it works above 300 MHz and its low turn-on voltage suits small signals (a back diode is an alternative for very small signals).

## 3.13 Summary

A diode conducts easily in one direction and hardly at all in the other, but the details of that one-way behaviour are what the designer works with. The diode equation $I_D = I_S(e^{V_D/V_T} - 1)$ describes the forward and reverse regions; its logarithmic inverse explains why a conducting silicon diode sits near 0.6 to 0.7 V over many decades of current, with 60 mV per decade and about $-2$ mV per degree Celsius. Load lines solve diode circuits graphically; simplified models make them linear; the small-signal resistance $r_d = V_T/I_D$ handles signals of a few millivolts. Rectifiers, filter capacitors and Zener regulators, built in Laboratory No. 2, turn these ideas into a power supply, and clippers, clamps and peak detectors reshape waveforms.

- Diode equation: $I_D = I_S(e^{V_D/V_T} - 1)$, $V_T = kT/q \approx 26$ mV; forward $V_D = V_T\ln(I_D/I_S)$; $\Delta V_D = V_T\ln(I_2/I_1)$, 60 mV per decade.
- Temperature: $dV_D/dT \approx -2$ mV/°C; $I_S$ varies between units, shifting $V_D$ by $V_T\ln(I_{S2}/I_{S1})$.
- Load line: $I_D = (V_S - V_D)/R$, intercepts $V_S/R$ and $V_S$; the Q-point is its intersection with the diode curve.
- Models: ideal (switch), constant-drop (0.7 V), piecewise-linear ($V_\gamma + I_Dr_f$); assume, solve, check.
- Small signal: $r_d = V_T/I_D$, valid for swings of a few millivolts (about 5 mV for 10 % error).
- Diode types: rectifier, signal, Zener, LED, photodiode, Schottky, varactor and more; ratings $V_{R(\max)}$, forward current and reverse recovery time $t_{rr}$.
- Rectifiers: half-wave (average $V_m/\pi$, ripple at $f$), centre-tapped full-wave (half the winding, one drop), bridge (whole winding, two drops), both full-wave at $2f$.
- Ripple: $V_r \approx I_L/(f_rC)$ when $R_LC \gg 1/f_r$; $V_{DC} \approx V_{pk} - V_r/2$.
- Zener regulator: $I_I = (V_I - V_Z)/R_S$, $I_Z = I_I - I_L$; keep $I_{Z,\min} \le I_Z \le I_{Z,\max}$; line regulation $r_z/(R_S + r_z)$, output resistance $R_S\parallel r_z$.
- Clippers limit, clamps shift ($v_{out} = v_{in} \mp (V_p - 0.7)$), peak detectors hold $V_p - 0.7$.

Every one of these results rests on a model with a stated range of validity: the constant drop needs volts, not millivolts; the small-signal model needs millivolts, not volts; the ripple formula needs $R_LC$ much longer than the ripple period; and the Zener regulator needs its current between the knee and the power limit. Knowing the range is as important as knowing the formula.

## Sources

Course: MIT OpenCourseWare, [6.101 Introductory Analog Electronics Laboratory, Spring 2007](https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/), course materials by Ron Roscoe. Materials used:

- Course syllabus and readings list, Part II (diodes, diode equation, graphical/load-line analysis, diode models, other diode types, Zener diodes, diode applications), which fixes the order of this chapter.
- Laboratory No. 2, Experiments 1 to 4: the simple logarithmic amplifier (diode equation, saturation current, temperature coefficient, device variation), rectifier diodes and reverse recovery, simple power supplies (half-wave, full-wave and bridge circuits with 470, 1000 and 1470 µF capacitors), and Zener diodes; including the appended note on reading a half-wave output with a DMM.
- Handout "Power Supply Ripple Voltage Calculation".
- Handouts "Types of Diodes" (diode types chart), the accompanying table of representative diodes, and the charts of diode series clippers, shunt clippers and clampers.
- Problem Set 1 and its solutions (diode equation problems, a diode biasing design, a Zener regulator, battery internal resistance; the last is treated in Chapter 1).
- Quiz 1, Problem 2 (full-wave rectifier, ripple and Zener regulator) and Problem 3 (diode attenuator using small-signal resistance).

Exercises 2, 3, 7 and 15 are adapted from Problem Set 1; Exercises 5, 11, 12, 13 and 16 from Laboratory No. 2; Exercises 9 and 14 from Quiz 1; all with our own numbers or extensions and our own solutions. The numbers in the worked examples are ours. Material marked "beyond the course" (the ideality factor, the $T^3e^{-V_G/V_T}$ model of the saturation current and the derivation of the temperature coefficient, the rectifier conduction angle and current pulses, the mains tolerance allowance, and the voltage doubler) is supplementary and not taken from the course.

Supplementary: the course's reading list cites D. Neamen, *Circuit Analysis and Design* (3rd edition), Chapters 1 and 2, for this material; it was not consulted for this chapter.
