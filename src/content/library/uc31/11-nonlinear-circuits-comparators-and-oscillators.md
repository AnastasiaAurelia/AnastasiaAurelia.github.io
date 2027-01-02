## 11.1 When the answer is a decision, a logarithm or a clock

Every op-amp circuit in Chapters 8 and 9 was *linear*: double the input and the output doubles. That was not an accident of the circuits; it was the design goal, and negative feedback with resistors and capacitors was the way to get it. Yet a great deal of useful electronics cannot be linear.

- A thermostat must answer a yes-or-no question: is the temperature above the set point? The answer is a voltage near one supply rail or the other, not a scaled copy of the input.
- A sound-level meter must span a million-fold range of signal amplitude on one dial. The only way is to compress the signal logarithmically, so that each factor of 10 in input moves the output by the same fixed amount.
- A digital system needs a clock: a voltage that switches between two levels, again and again, with nothing at the input but a power supply.
- A power supply or instrument wants an AC signal turned into DC. A diode can do it, but a diode wastes the first 0.6 V of the signal, and a 10 mV signal never gets through at all.

All four are solved by *nonlinear* op-amp circuits. In two of them a **diode** in the feedback path bends the transfer curve (the log amplifier and the precision rectifier, Sections 11.2 to 11.4); the op-amp works in its linear region whenever the diode conducts, although the rectifier's op-amp does saturate during the half-cycle in which its diode is off. In the others the op-amp is deliberately pushed out of its linear region and lives at its supply limits, using the switching between them (the comparator, the Schmitt trigger and the oscillators of Sections 11.5 to 11.10). The new idea in this chapter is that an op-amp without *negative* feedback is not useless: with no feedback it is a comparator; with *positive* feedback it is a memory; with a capacitor added to positive feedback it is a clock.

The chapter follows Laboratory No. 2 (the log amplifier), Laboratory No. 4 (precision rectifier, comparator, Schmitt trigger and relaxation oscillator) and Laboratory No. 5 (the 555 timer) of 6.101, together with the 555 state sheet and the Quiz 2 review sheet. Two conventions are used throughout.

1. The supplies are $\pm 15$ V. An op-amp output that is saturated sits a couple of volts inside the rail; as in Chapter 8 we use $V_{sat} = \pm 13$ V for the LM741 and write $V_{sat}$ for the magnitude.
2. The thermal voltage is $V_T = 26$ mV, as in Chapter 3, unless a temperature is given.

Several circuit diagrams in the laboratory handouts reached us as text-extracted drawings. Where a detail of a drawing is not legible, the chapter says so and describes the standard circuit instead; such parts are marked as author-built or supplementary.

## 11.2 The logarithmic amplifier

### The real problem

Suppose a sensor produces a voltage anywhere from 10 mV to 1 V. A linear amplifier with a gain of 10 would push the large signals into saturation before the small ones became readable. What is wanted is a circuit whose output changes by the *same amount* for each factor of 10 in the input. That is a logarithm, and the one component we have met that naturally produces a logarithm is the diode.

### Definition and derivation

Chapter 3 gave the forward diode law

$$
I_D = I_S\left(e^{V_D/V_T} - 1\right) \approx I_S\,e^{V_D/V_T},
$$

where $I_D$ is the diode current, $V_D$ the voltage across it, $I_S$ the saturation current (a device constant of order $10^{-14}$ to $10^{-9}$ A, depending on the diode and on temperature) and $V_T = kT/q$. The approximation drops the $-1$, which is legal when $V_D$ is more than a few $V_T$ above zero: at $V_D = 0.4$ V the exponential is $e^{15.4} \approx 5\times 10^{6}$, so the error from dropping 1 is about two parts in ten million.

Solving the approximate law for the voltage gives a logarithm:

$$
V_D = V_T \ln\frac{I_D}{I_S}.
$$

Now put the diode in the feedback path of an inverting amplifier, as in Figure 1 of Laboratory No. 2: the input $v_{in}$ feeds the inverting input through $R = 1.5\ \text{k}\Omega$, the $1\text{N}914$ diode connects the output back to the inverting input, and the non-inverting input is grounded.

The circuit obeys the same two rules as every other op-amp circuit in Chapter 8. Rule 1: with negative feedback the inverting input is at the same voltage as the non-inverting one, 0 V, so it is a *virtual ground*. Rule 2: the op-amp input draws no current. The handout reminds us of exactly this, and adds that the gain of the stage is $-R_{diode}/R$, where $R_{diode}$ is the incremental resistance of the diode; "express $R_{diode}$ in more useful terms" is the hint that leads below to the logarithm.

With the inverting input at 0 V the input current is $v_{in}/R$. It cannot enter the op-amp, so all of it flows through the diode, whose anode is at the virtual ground and whose cathode is at the output:

$$
I_D = \frac{v_{in}}{R}, \qquad v_{out} = 0 - V_D = -V_T\ln\frac{I_D}{I_S} .
$$

Substituting $I_D$:

$$
\boxed{\;v_{out} = -V_T\,\ln\frac{v_{in}}{R\,I_S}\;}\qquad (v_{in} > 0).
$$

Every symbol is now defined: $R I_S$ is a fixed voltage (it has the units of ohms times amperes), so the argument of the logarithm is a pure number, as it must be. Because $\ln x = \ln 10\cdot\log_{10}x$, the output moves by

$$
\Delta v_{out} = -V_T\ln 10 \approx -(26\ \text{mV})(2.3026) = -59.9\ \text{mV}
$$

for each factor of 10 in $v_{in}$, and by $-V_T\ln 2 = -18.0$ mV for each doubling. That answers Question 1.3 of the handout: a tenfold increase in diode current changes the diode voltage by $V_T\ln 10 = 59.9$ mV. It also explains why the handout asks you to plot the result on semi-log axes: the plot of $v_{out}$ against $\log v_{in}$ is a straight line of slope $-59.9$ mV per decade.

Here is a consistency check on the incremental-resistance hint. The diode's incremental resistance at current $I_D$ is $r_d = dV_D/dI_D = V_T/I_D$ (differentiate the logarithm). The small-signal gain of the stage is $-r_d/R = -V_T/(I_D R) = -V_T/v_{in}$. Differentiating the boxed result gives $dv_{out}/dv_{in} = -V_T/v_{in}$. The two agree, as they must.

> **Worked example 11.1: the log amplifier at three inputs**
>
> Take $R = 1.5\ \text{k}\Omega$ and an illustrative saturation current $I_S = 5\times 10^{-14}$ A (a value chosen so that the diode voltage is near the usual 0.5 to 0.6 V; a real 1N914 follows the ideal law only approximately, with an effective $I_S$ and an ideality factor, see the limitations below). Find $v_{out}$ for $v_{in} = 10$ mV, 100 mV and 1 V.
>
> For $v_{in} = 10$ mV the diode current is $I_D = 0.010/1500 = 6.667\ \mu\text{A}$. Then $I_D/I_S = 1.333\times 10^{8}$, $\ln(1.333\times 10^{8}) = 18.709$, and $v_{out} = -(0.026)(18.709) = -0.4864$ V.
>
> For $v_{in} = 100$ mV, $I_D = 66.67\ \mu\text{A}$, $\ln(1.333\times 10^{9}) = 21.011$, $v_{out} = -0.5463$ V.
>
> For $v_{in} = 1$ V, $I_D = 666.7\ \mu\text{A}$, $\ln(1.333\times 10^{10}) = 23.314$, $v_{out} = -0.6062$ V.
>
> Each step of a factor of 10 changes the output by 59.9 mV (0.4864 to 0.5463 to 0.6062). Two decades of input, a factor of 100, change the output by only 119.7 mV: the whole 100-to-1 signal range is compressed into about 0.12 V.

The next figure shows the transfer curve of this example for two different diodes.

<!-- visual:f11-1 -->

The figure plots $v_{out}$ against $v_{in}$ on a logarithmic horizontal axis. Notice that both diodes give straight lines of the *same* slope, and that the second line is simply shifted vertically. The slope is fixed by $V_T$; the offset is fixed by $I_S$.

### Extracting the saturation current

Question 1.4 of the handout asks for $I_S$ from the data. Solve the boxed result for $I_S$:

$$
I_S = \frac{v_{in}}{R}\,e^{-|v_{out}|/V_T}, \qquad\text{(since } v_{out} < 0\text{, use } |v_{out}| = -v_{out}\text{)}.
$$

> **Worked example 11.2: finding $I_S$ from two data points**
>
> A student measures, with $R = 1.5\ \text{k}\Omega$: $v_{in} = 0.100$ V gives $v_{out} = -0.559$ V, and $v_{in} = 1.000$ V gives $v_{out} = -0.619$ V.
>
> First check the slope: the two points are one decade apart and differ by $0.619 - 0.559 = 0.060$ V. The ideal value is $V_T\ln 10 = 0.0599$ V, so the diode follows the ideal law with an ideality factor of $0.060/0.0599 \approx 1.00$. The readings are consistent with the model.
>
> From the first point: $I_D = 0.100/1500 = 6.667\times 10^{-5}$ A and $e^{-0.559/0.026} = e^{-21.50} = 4.6\times 10^{-10}$, so $I_S = 3.07\times 10^{-14}$ A. From the second: $I_D = 6.667\times 10^{-4}$ A and $e^{-0.619/0.026} = e^{-23.81} = 4.6\times 10^{-11}$, so $I_S = 3.05\times 10^{-14}$ A. The two estimates agree to 1 per cent, and $I_S \approx 3.1\times 10^{-14}$ A.
>
> Notice how sensitive this is: an error of 1 mV in a voltage reading changes the exponent by $0.001/0.026 = 0.038$ and therefore $I_S$ by 4 per cent.

### Where the logarithmic law fails

The handout observes that "the logarithmic relationship between input and output disappears at low DC input voltages". The reason is that the derivation assumed that the *whole* input current flows through the diode. Two real effects break that assumption at low input.

1. The op-amp input terminal draws a small bias current $I_B$ (tens of picoamps or less for a JFET-input LF356; the handout stresses that it is "very very low", though at the smallest inputs it is no longer negligible).
2. The op-amp has an input offset voltage $V_{os}$, which shifts the virtual ground away from exactly 0 V and changes the current through $R$ to $(v_{in} + V_{os})/R$.

> **Worked example 11.3: offset voltage and bias current at the low end**
>
> With $R = 1.5\ \text{k}\Omega$, $I_S = 5\times 10^{-14}$ A, and *illustrative* values $V_{os} = 1$ mV and $I_B = 30$ pA (not data-sheet values; the handout gives none), the diode current is $I_D = (v_{in} + V_{os})/R - I_B$.
>
> At $v_{in} = 1$ mV the ideal current is $0.667\ \mu$A but the actual current is $2.000/1500 - 30\times 10^{-12} = 1.333\ \mu$A, twice as large. The output is $-0.4446$ V instead of the ideal $-0.4266$ V, an error of 18 mV, the same as the shift for a factor of 2 in input.
>
> At $v_{in} = 10$ mV the actual current is $7.333\ \mu$A against the ideal $6.667\ \mu$A, a factor of 1.10, and the output is $-0.4889$ V against $-0.4864$ V: an error of only 2.5 mV.
>
> The offset voltage, not the bias current, dominates here: $30$ pA is only $4.5\times 10^{-5}$ of $0.667\ \mu$A. Offset voltage is what sets the lower end of the range for this circuit. The bias current would only matter for inputs so small that $v_{in}/R$ approached the picoampere range.

At the *upper* end, the law fails when the diode current becomes large enough that the diode's own series resistance adds a noticeable voltage (an extra term $I_D r_s$) or when the op-amp output cannot supply the current. With $R = 1.5$ k$\Omega$ and $v_{in} = 1$ V, $I_D = 0.67$ mA, so the lab range of 10 mV to 1 V is chosen to stay between these limits: a span of two decades where the ideal law is very good.

### Temperature: why a raw log amplifier is not a product

Both $V_T$ and $I_S$ depend on temperature. Chapter 3 derived the result, $dV_D/dT \approx -1.99$ mV/K near 0.6 V and 300 K. Since $v_{out} = -V_D$, the output of the log amplifier *rises* by about 2 mV for each kelvin of warming at a fixed input. Question 1.5 asks you to estimate this by warming the diode between your fingers; Question 1.6 asks whether the amplifier is practical when the ambient temperature ranges from 40 °F to 150 °F, that is, 4.44 °C to 65.56 °C, a span of $110\times 5/9 = 61.1$ K.

Over that span the output moves by $1.99\times 61.1 = 121.6$ mV. That is larger than the *entire* output change (119.7 mV) produced by two decades of input. Expressed in the input: $e^{0.1216/0.026} = e^{4.68} \approx 108$, so a change in temperature alone is indistinguishable from a roughly 108-fold change in the input signal. There is also a second, smaller effect: the slope $V_T \ln 10$ is proportional to absolute temperature, so it grows by $65.56+273.15$ divided by $4.44+273.15$, a factor of 1.22, across the same range. The simple log amplifier is a fine teaching circuit and a poor instrument; commercial logarithmic amplifiers compensate with a second, matched junction on the same chip, for the reasons Chapter 3 gave in discussing matched diodes.

### Two diodes are never identical

Question 1.7 asks you to replace the 1N914 with another 1N914. Since $v_{out} = -V_T\ln(v_{in}/RI_S)$, two diodes with saturation currents $I_{S1}$ and $I_{S2}$ give outputs that differ by $V_T\ln(I_{S2}/I_{S1})$ at every input, a constant shift. For $I_{S2}/I_{S1} = 2$ that is 18.0 mV. On the semi-log plot this is exactly the parallel-lines pattern of Figure 11.1.

> **Warning: limitations of the ideal log law**
>
> The derivation assumed (a) forward bias with $V_D \gg V_T$, (b) the entire input current flowing through the diode, (c) an ideal op-amp, (d) constant temperature and (e) a negligible series resistance. Real diodes also have an ideality factor between 1 and 2 that multiplies $V_T$; the handout's data should be fitted with the slope as a free parameter, as Worked example 11.2 does. The circuit works only for $v_{in} > 0$ (with the diode orientation shown); for negative input the diode is reverse-biased and the op-amp saturates.

## 11.3 The antilog amplifier

The inverse operation is obtained by swapping the roles of resistor and diode. The course syllabus lists "log and antilog amps" in one topic; the retained laboratory handouts build only the log amplifier. What follows is the author's standard derivation of the antilog circuit, marked supplementary.

Connect the input through the diode to the inverting node and put the resistor $R_f$ in the feedback path. The inverting node is again a virtual ground, so the full input voltage $v_{in}$ appears across the diode and

$$
I_D = I_S\,e^{v_{in}/V_T}.
$$

All of this current passes through $R_f$ from the inverting node to the output, so $v_{out} = -I_D R_f$:

$$
\boxed{\;v_{out} = -R_f\,I_S\,e^{v_{in}/V_T}\;}
$$

An increase of $V_T\ln 10 = 59.9$ mV at the input multiplies the output by 10. The antilog amplifier therefore takes a *small* input range (tenths of a volt) and expands it into a very wide output range, the reverse of the log amplifier. It has the same temperature problem, and a worse one: $I_S$ appears as a multiplier, so a 2 mV/K drift of the diode voltage corresponds to an output change by $e^{0.002/0.026} = 1.08$, about 8 per cent per kelvin.

> **Worked example 11.4: an antilog amplifier**
>
> With $R_f = 10\ \text{k}\Omega$ and $I_S = 5\times 10^{-14}$ A, the product $R_fI_S = 5\times 10^{-10}$ V. For $v_{in} = 0.50$ V: $e^{0.50/0.026} = e^{19.23} = 2.248\times 10^{8}$, so $|v_{out}| = 5\times 10^{-10}\times 2.248\times 10^{8} = 0.1124$ V and $v_{out} = -0.112$ V. For $v_{in} = 0.56$ V: $e^{21.54} = 2.26\times 10^{9}$, so $v_{out} = -1.130$ V, a factor of 10.05 larger for a 60 mV input increase.
>
> The output saturates near $-13$ V, at $v_{in} = V_T\ln(13/R_fI_S) = 0.026\ln(2.6\times 10^{10}) = 0.6235$ V. The whole usable input range of this amplifier is therefore only a few tenths of a volt wide.

*Beyond the course:* feeding the output of a log amplifier into an antilog amplifier recovers the original signal, and adding two logarithms in between before antilogging gives a *multiplier*, because $e^{\ln a + \ln b} = ab$. This is how analog multipliers and dividers were built before digital signal processing became cheap. The temperature terms cancel when the log and antilog junctions are matched and at the same temperature, which is the reason such circuits are built on one silicon chip.

## 11.4 The precision half-wave rectifier

### The real problem

A diode conducts only when the voltage across it exceeds about 0.6 V. A simple rectifier made from a diode and a load therefore passes nothing at all from a 0.3 V signal, and shaves 0.6 V off the top of a larger one. For a power supply that hardly matters; for a measuring instrument it is disqualifying.

### The circuit and why it works

Figure 4a of Laboratory No. 4 puts a diode after the output of an op-amp that is wired as a *voltage follower*, with the inverting input connected to the diode's cathode (the output of the whole circuit) and a 10 k$\Omega$ load to ground. The handout's note gives the whole idea in one line: "The diode is enclosed in the feedback loop, and thus feedback corrects for the diode forward voltage drop error."

Follow what happens as $v_{in}$ rises through zero. While $v_{in}$ is positive, the op-amp raises its output until the voltage at its inverting input, which is $v_{out}$, equals $v_{in}$. The op-amp output must therefore sit one diode drop above $v_{in}$, about $v_{in} + 0.6$ V. It does so automatically, because it has a huge gain: what it needs is not 0.6 V from the input, but a tiny error voltage $e = v_+ - v_-$ times the gain $A$. The circuit begins to conduct when $A e$ reaches 0.6 V. With $A = 200{,}000$ the required $e$ is $0.6/200{,}000 = 3\ \mu$V. The effective forward drop has been reduced from 0.6 V to 3 $\mu$V, a factor of $A$.

When $v_{in}$ goes negative the diode would have to conduct backwards, so it turns off and the load resistor pulls $v_{out}$ to 0 V. Hence

$$
v_{out} = \begin{cases} v_{in}, & v_{in} > 0 \\ 0, & v_{in} \le 0 \end{cases}
$$

with no loss of 0.6 V. The Quiz 2 review sheet summarises it: a precision rectifier has "no recovery time or diode drop, rectifies to zero"; the no-recovery-time claim refers to the improved circuit below, not to Figure 4a.

> **Worked example 11.5: 5 V peak-to-peak at 60 Hz**
>
> The handout drives the circuit with a 5 V peak-to-peak sinusoid, so the peak is 2.5 V. A plain diode rectifier peaks at $2.5 - 0.6 = 1.9$ V and conducts only while $2.5\sin\theta > 0.6$, that is for $\theta$ between $\arcsin(0.6/2.5) = 13.9°$ and $180° - 13.9°$: it misses $2\times 13.9° = 27.8°$ of each 180° half-cycle. The precision rectifier peaks at the full 2.5 V and conducts over the whole half-cycle.

<!-- visual:f11-2 -->

The figure compares the three waveforms: the input, the output of a plain diode rectifier, and the output of the precision rectifier, for the parameters above. Notice the flat dead zones of the plain rectifier on either side of each half-cycle and that the precision rectifier's output touches the input from zero upwards.

### Recovery time and the improved circuit

The handout then tells you to raise the frequency "until the output voltage no longer looks like a nicely rectified sinusoid". The reason is visible at the op-amp output, pin 6. When $v_{in}$ is negative, the diode is off, so *the feedback loop is open*; the op-amp, now a comparator without feedback, drives its output all the way to negative saturation, about $-13$ V. When $v_{in}$ becomes positive again, the output must slew from $-13$ V up to $v_{in} + 0.6$ V before the diode conducts and the loop closes. That takes

$$
t_{rec} \approx \frac{13 + 0.6}{SR}.
$$

With an assumed slew rate of 10 V/$\mu$s this is 1.36 $\mu$s (the handout asks you to measure it; the value here is an illustration, not a data-sheet quotation). During the recovery the output is zero though the input is positive, so each positive half-cycle of period $T/2$ loses a fraction $t_{rec}/(T/2) = 2ft_{rec}$. At 60 Hz the loss is $2(60)(1.36\times 10^{-6}) = 0.016$ per cent, invisible. At 36.8 kHz it is 10 per cent. With a slow amplifier such as the LM741 (about 0.5 V/$\mu$s, a general data-sheet value) the recovery is 27.2 $\mu$s and 10 per cent loss occurs at only 1.84 kHz.

The handout's Figure 4b, the "improved" rectifier, is a variant that cures this, and the text of the drawing was not reliably extracted. The standard circuit with this property, supplied here as supplementary material, is an inverting amplifier with a feedback resistor in series with one diode, and a second diode that connects the op-amp output to the inverting input. While the input is of the polarity that does not pass, the second diode closes the loop and holds the op-amp output one diode drop from the virtual ground at the inverting input, *about 0.6 V, not 13 V*. The amplifier never saturates and has almost no distance to slew when the signal reverses. This is the reason the handout and the review sheet can say that the improved circuit works at much higher frequency and has "no recovery time".

> **Key idea: a diode inside the feedback loop**
>
> Put a nonlinear element in the feedback path of an op-amp and the op-amp automatically applies the *inverse* nonlinearity: a diode with a log law in the feedback path makes a logarithmic amplifier; a diode in the loop of a follower hides its 0.6 V drop. Whenever the diode is off and the loop is open the op-amp goes to a supply rail, and the time taken to come back is the price.

## 11.5 The comparator

### The real problem

Many signals are meaningful only through a yes-or-no question: is the light level above the threshold, is the battery below the minimum, has the waveform crossed zero? We want a circuit that takes an analog input and a reference and produces one of two output voltages, depending on which is larger.

### An op-amp with no feedback

Go back to the general op-amp relation from the Quiz 2 review sheet, $v_{out} = A_v(v_+ - v_-)$, with $A_v$ the open-loop gain. In Chapters 8 and 9 negative feedback forced $v_+ - v_-$ to be almost exactly zero, which is what made the output a controlled, linear function of the input. Remove the feedback and the relation is just as true, but nothing now holds the difference near zero. With $A_v = 200{,}000$ and an output that cannot go beyond $\pm 13$ V, the output saturates as soon as

$$
|v_+ - v_-| > \frac{13\ \text{V}}{200{,}000} = 65\ \mu\text{V}.
$$

So for any difference larger than 65 $\mu$V the output is at $+V_{sat}$ (if $v_+ > v_-$) or $-V_{sat}$ (if $v_+ < v_-$). The op-amp has become a **comparator**: it compares $v_+$ with $v_-$ and outputs one bit. The Quiz 2 review sheet says it in words: set one input as a reference and move the other above and below it "to send the output to either rail".

### The reference threshold: Figure 2c of Laboratory No. 4

In the handout's circuit a resistor divider $R_1$, $R_2$ connected from $+15$ V to ground sets the reference at the inverting input, and the signal $v_{in}$ is applied to the non-inverting input. The divider gives

$$
V_{ref} = 15\ \text{V}\,\frac{R_2}{R_1 + R_2},
$$

and the output goes high when $v_{in} > V_{ref}$ and low when $v_{in} < V_{ref}$ (the comparator input currents are tiny, so the divider is not loaded by the comparator).

The handout asks for a comparator that switches at about $+5.0$ V using standard 5 per cent resistors. We need $V_{ref}/15 = 1/3 = R_2/(R_1 + R_2)$, that is $R_1 = 2R_2$. Choosing $R_2 = 10\ \text{k}\Omega$ and $R_1 = 20\ \text{k}\Omega$ (both are standard 5 per cent values) gives exactly $V_{ref} = 15\times 10/30 = 5.000$ V.

Real resistors are only good to 5 per cent, so the actual threshold is uncertain. The extreme cases are $R_1$ as large as possible and $R_2$ as small as possible, and the reverse:

$$
V_{ref,\,min} = 15\frac{9.5}{21 + 9.5} = 4.672\ \text{V}, \qquad V_{ref,\,max} = 15\frac{10.5}{19 + 10.5} = 5.339\ \text{V}.
$$

So "about 5.0 V" means 5.0 V with a worst-case range of 4.67 V to 5.34 V, roughly plus or minus 0.33 V or 7 per cent, before any tolerance of the supply itself.

### Op-amp versus dedicated comparator

The handout makes a practical point that is easy to miss. An ordinary op-amp such as the LM741 contains an internal compensation capacitor (Chapter 8) that keeps it stable *with negative feedback*, and it has an output stage not designed for saturation. Driving it into saturation, the handout says, "can require a long time for it to recover once the input stimulus changes", which makes the op-amp "a pretty bad choice for use as a comparator at higher frequencies".

For that reason there is a family of ICs designed to be comparators, and the laboratory uses one, the LT1011A. Its two differences from an op-amp are:

1. It is designed for *open-loop* operation, so it is fast at switching and recovers quickly from its extremes.
2. Its output stage is an **open collector**: a transistor that can pull the output toward ground but cannot pull it up. The circuit therefore needs an external **pull-up resistor** $R_{PU}$ from the output to the positive supply. When the transistor is off, $R_{PU}$ pulls the output up to $+15$ V; when it is on (saturated), the output falls to nearly ground and current flows from the supply through $R_{PU}$ into the transistor.

The handout calls the resistor $R_{PU}$ and suggests values between 1 k$\Omega$ and 10 k$\Omega$. The output of the circuit as drawn swings only between about 0 V and $+15$ V, even though the chip is also connected to $-15$ V.

> **Worked example 11.6: choosing the pull-up resistor**
>
> When the output transistor is on, the current through $R_{PU}$ is about $15/R_{PU}$. For $R_{PU} = 3\ \text{k}\Omega$ this is 5.0 mA, comfortably small; for $R_{PU} = 1\ \text{k}\Omega$ it is 15 mA, which loads the transistor more but switches faster because a smaller $R_{PU}$ charges stray capacitance more quickly.
>
> If the output drives a load $R_L = 10\ \text{k}\Omega$ to ground, the high level is not 15 V: $R_{PU}$ and $R_L$ form a divider, and with $R_{PU} = 2.2\ \text{k}\Omega$ the high level is $15\times 10/(2.2 + 10) = 12.3$ V. The pull-up must therefore be much smaller than any load it drives, or the logic-high level droops. This is the trade-off behind the handout's advice that "the size of the external resistor will depend on the amount of current needed to drive the load".

The handout also asks you to measure the time the comparator takes to switch between its two saturation levels, and notes that if the comparator oscillates at the transition point, the data sheet gives remedies. That oscillation has a simple cause. Near the threshold the input is very nearly equal to the reference, and even a few microvolts of noise in $v_{in} - V_{ref}$ makes the output flip back and forth. The next section turns this weakness into a design tool.

<!-- visual:f11-3 -->

## 11.6 The Schmitt trigger

### The real problem

Give a comparator a slowly varying input with a little noise on it. Near the threshold the noise carries the input back and forth across the reference many times, and the output chatters: a single crossing of the *signal* produces many transitions at the output. The handout puts it directly: the standard comparator "will change state easily [and often!] with a noisy input". Counting the edges of a noisy signal would fail badly.

The cure is a circuit whose threshold depends on its present output, so that after switching it takes a definite, larger change to switch it back. This gap between the two thresholds is called **hysteresis**, and a circuit that has it is a **Schmitt trigger**. The handout describes the mechanism: the op-amp is used as a comparator "along with positive feedback to create a hysteretic switch".

### Positive feedback as memory

In the circuit of Figure 2d, the input $v_{in}$ goes to the *inverting* input. The *non-inverting* input is driven from the output through a divider: $R_1$ from the output to the non-inverting input, and $R_2$ from that input to ground. (The handout's text-extracted drawing does not make every connection legible; this is the arrangement consistent with its description that the input has to rise to "some fraction of the output voltage" to switch, and then to "the same level of negative input" to switch back.) Define the **feedback fraction**

$$
\beta = \frac{R_2}{R_1 + R_2}.
$$

The voltage at the non-inverting input is $v_+ = \beta\,v_{out}$, because the op-amp input draws no current, so the two resistors form an unloaded divider. The output is either $+V_{sat}$ or $-V_{sat}$, so $v_+$ takes one of only two values, $+\beta V_{sat}$ or $-\beta V_{sat}$; and these are the two thresholds that $v_{in}$ is compared with.

Follow a full cycle. Start with $v_{in}$ very negative. Then $v_{in} < v_+$ for either value of $v_+$, so the output is high, $v_{out} = +V_{sat}$, and $v_+ = +\beta V_{sat}$. Raise $v_{in}$. Nothing happens until $v_{in}$ reaches $+\beta V_{sat}$; at that moment $v_- > v_+$ and the output falls to $-V_{sat}$. Now the positive feedback acts: $v_+$ *itself* drops to $-\beta V_{sat}$, which moves the threshold away from the input, making the switch complete and fast. Raise $v_{in}$ further: still low. Now lower $v_{in}$. The output stays low until $v_{in}$ falls to $-\beta V_{sat}$, where it goes high again, and $v_+$ jumps back to $+\beta V_{sat}$.

So there are two thresholds,

$$
\boxed{\;V_{TH} = +\beta V_{sat}\ \text{(rising input)}, \qquad V_{TL} = -\beta V_{sat}\ \text{(falling input)}\;}
$$

and the hysteresis width is

$$
V_H = V_{TH} - V_{TL} = 2\beta V_{sat} = 2V_{sat}\frac{R_2}{R_1 + R_2}.
$$

Here is why this is called *memory*. For an input voltage between $-\beta V_{sat}$ and $+\beta V_{sat}$ the output can be either high or low, and which one it is depends on the *past*: the circuit remembers which threshold it crossed last. This is a one-bit memory built from a single op-amp, and it is the same mechanism as the flip-flop inside the 555 timer (Section 11.8).

The feedback is positive because after a change at the output the voltage at the non-inverting input moves in the *same* direction as the change, reinforcing it. Compare Chapter 8: there the feedback went to the inverting input, so a rise at the output *reduced* the difference, stabilising the circuit. The loop gain here is $\beta A_v$, far above 1, so the positive feedback does not converge to a steady value between the rails; it runs away to one rail or the other.

> **Worked example 11.7: the handout's one-third design**
>
> The handout asks for a Schmitt trigger whose threshold is about one third of the supply voltage. Take "one third" as the feedback fraction, $\beta = 1/3$. Then $R_2/(R_1 + R_2) = 1/3$, so $R_1 = 2R_2$: $R_2 = 10$ k$\Omega$ and $R_1 = 20$ k$\Omega$, both standard 5 per cent values.
>
> With $V_{sat} = 13$ V, the thresholds are $\pm 13/3 = \pm 4.333$ V and the hysteresis width is 8.667 V. Had the output swung the full 15 V, the thresholds would be exactly $\pm 5$ V.
>
> If instead you want the thresholds to be *exactly* 5.00 V at $V_{sat} = 13$ V, you need $\beta = 5/13 = 0.3846$, so $R_1/R_2 = 13/5 - 1 = 1.6$. The values $R_2 = 10$ k$\Omega$ and $R_1 = 16$ k$\Omega$ (16 k$\Omega$ is a standard 5 per cent value) give $\beta = 10/26 = 0.3846$ and thresholds of $\pm 5.000$ V.
>
> Now the noise test. Suppose the input is a slow ramp with 1 V peak-to-peak noise riding on it. A comparator at 0 V would chatter for as long as the noise was big enough to carry the input across zero. The Schmitt trigger switches only when $v_{in}$ reaches $+4.333$ V, and to switch back the input must fall by 8.667 V to $-4.333$ V, which noise of 1 V peak-to-peak cannot do. The output makes exactly one clean transition per crossing.

The interactive below lets you compare the two circuits with a controllable noise amplitude.

<!-- visual:i11-1 -->

### Limits of hysteresis

Hysteresis buys noise immunity at a price: the signal must now be *larger* than the threshold $\beta V_{sat}$ in both directions, or the Schmitt trigger never switches at all. The design rule is that the hysteresis width must be larger than the peak-to-peak noise but smaller than the peak-to-peak signal. Also, the handout warns that an op-amp Schmitt trigger is "good for low frequencies only!", for the same slow-saturation-recovery reason as in Section 11.5.

### A second arrangement, and a shifted window

*Beyond the course.* The same positive-feedback idea appears with the input applied to the *non-inverting* side. The signal goes through $R_1$ to the non-inverting input, $R_2$ connects the output back to the same input, and the inverting input is grounded. At the moment of switching the inverting input is at 0 V, so the non-inverting input must also be at 0 V. The current through $R_1$ from the input equals the current through $R_2$ into the output: $(v_{in} - 0)/R_1 = (0 - v_{out})/R_2$, so

$$
v_{in} = -\frac{R_1}{R_2}\,v_{out}.
$$

With $v_{out} = \mp V_{sat}$ just before the switch the thresholds are $\pm (R_1/R_2)V_{sat}$. Unlike the first arrangement, this version is *non-inverting* (a rising input makes the output go high), and its threshold is set by a resistor ratio that can be less than 1 (Exercise 11). If the grounded end of $R_2$ in the first circuit is connected to a reference voltage $V_R$ instead, both thresholds shift by $(1 - \beta)V_R$ and the hysteresis width is unchanged at $2\beta V_{sat}$.

## 11.7 The relaxation oscillator (astable multivibrator)

### The real problem

The Schmitt trigger is a circuit that changes state when its input crosses a threshold. If you could arrange for the circuit's own output to move its own input across the thresholds, the output would flip back and forth forever, with no input signal at all. That is an oscillator. The needed extra element is *time*: something that moves the input slowly from one threshold toward the other. A capacitor charging through a resistor is exactly such a thing.

### The circuit

Figure 2e of Laboratory No. 4 adds a resistor $R_3$ and a capacitor $C$ to the Schmitt trigger of Figure 2d. In the standard form, $R_3$ connects the op-amp output to the *inverting* input, and $C$ connects that input to ground. The divider $R_1$, $R_2$ is unchanged, so the non-inverting input is at $\pm\beta V_{sat}$ as before. The inverting input is now the capacitor voltage $v_C$, which is the "input" of the Schmitt trigger. The Quiz 2 review sheet describes the result: the astable oscillator "uses a Schmitt trigger approach. Charge and discharge capacitor with output voltage to bounce between reference levels".

### Derivation of the period

Suppose the output has just switched to $+V_{sat}$, so $v_+ = +\beta V_{sat}$. The capacitor, which was at the lower threshold $-\beta V_{sat}$, begins to charge through $R_3$ toward the output voltage $+V_{sat}$, with time constant $\tau = R_3C$. The general charging law for a capacitor that starts at $v_0$ and is driven toward a final value $v_\infty$ through a resistor is

$$
v_C(t) = v_\infty + (v_0 - v_\infty)e^{-t/\tau}.
$$

Here $v_\infty = V_{sat}$ and $v_0 = -\beta V_{sat}$:

$$
v_C(t) = V_{sat} - (1 + \beta)V_{sat}\,e^{-t/\tau}.
$$

The output stays high until $v_C$ reaches the upper threshold $+\beta V_{sat}$. Setting $v_C(t_1) = \beta V_{sat}$ and dividing by $V_{sat}$:

$$
\beta = 1 - (1 + \beta)e^{-t_1/\tau}
\quad\Longrightarrow\quad
e^{t_1/\tau} = \frac{1 + \beta}{1 - \beta}
\quad\Longrightarrow\quad
t_1 = \tau\ln\frac{1 + \beta}{1 - \beta}.
$$

At that moment the output switches to $-V_{sat}$, the threshold switches to $-\beta V_{sat}$, and the capacitor discharges toward $-V_{sat}$ from $+\beta V_{sat}$. By the symmetry of the circuit (the starting point, the target and the end point are the mirror images of the first half) this takes the same time $t_1$. The full period is $T = 2t_1$:

$$
\boxed{\;T = 2R_3C\,\ln\frac{1 + \beta}{1 - \beta}, \qquad f = \frac{1}{T},\qquad \beta = \frac{R_2}{R_1 + R_2}\;}
$$

Two remarks. First, $V_{sat}$ has cancelled: every voltage in the problem is proportional to $V_{sat}$, so the *times* do not depend on it. The frequency depends on resistors and a capacitor only, not on the supply voltage (as long as the two saturation levels are symmetric). Second, for $\beta = 1/3$, $(1 + \beta)/(1 - \beta) = (4/3)/(2/3) = 2$, so $T = 2R_3C\ln 2 = 1.386\,R_3C$.

*Sanity check.* If $\beta$ is small (the thresholds are close to zero), the capacitor has almost no distance to travel, so the period should be short; and when $\beta \to 1$ the upper threshold approaches $V_{sat}$, which the capacitor only approaches asymptotically, so the period should grow without bound. The formula does both: for $\beta = 0.05$, $\ln(1.05/0.95) = 0.1001$, close to $2\beta = 0.1$, so $T \approx 4\beta R_3C$; as $\beta \to 1$, $\ln[(1+\beta)/(1-\beta)] \to \infty$.

This answers Question 3.3 of the handout. A *larger* hysteresis threshold makes the frequency *lower*, because the capacitor has farther to travel between thresholds; a smaller threshold makes it higher.

<!-- visual:f11-4 -->

The figure shows the capacitor voltage (an exponential ramp that switches direction at each threshold) together with the square-wave output, for $\beta = 1/3$. Notice that the capacitor waveform never reaches $\pm V_{sat}$; it is turned around at $\pm\beta V_{sat}$, which is why the part of the exponential that is used is nearly straight when $\beta$ is small.

> **Worked example 11.8: the handout's 1000 Hz oscillator**
>
> The handout asks for values of $R_3$ and $C$ for about 1000 Hz, with the Schmitt trigger of Example 11.7 ($\beta = 1/3$). Then $T = 1\ \text{ms} = 2R_3C\ln 2$, so $R_3C = 1\ \text{ms}/(2\ln 2) = 721.3\ \mu$s.
>
> Choose $C = 0.1\ \mu$F: $R_3 = 721.3\ \mu\text{s}/0.1\ \mu\text{F} = 7.213\ \text{k}\Omega$. The nearest standard 5 per cent value is 7.5 k$\Omega$, giving $f = 1/(2\times 7500\times 10^{-7}\times 0.6931) = 961.8$ Hz. The 5 per cent tolerance of $R_3$ alone gives a frequency range of 916 Hz to 1012 Hz; the frequency also depends on $R_1$, $R_2$ and $C$, each with its own tolerance.
>
> A practical correction. An LM741 has a slew rate of about 0.5 V/$\mu$s (a general data-sheet value; the handout remarks that the op-amp is "good for low frequencies only"). Swinging the output 26 V from $-13$ V to $+13$ V takes at least 52 $\mu$s, which is 10 per cent of the 520 $\mu$s half-period. The real frequency of the 741 circuit will therefore be noticeably lower than the formula predicts, and the flaw gets worse as the frequency rises. With a comparator such as the LT1011A in place of the op-amp the same design can run much faster.

### Assumptions and limitations

The derivation assumed equal positive and negative saturation voltages (if they differ, the two half-periods differ and the waveform is not a square wave), an op-amp that switches instantly, negligible input current, and a capacitor that is not loaded by anything except $R_3$. The oscillator also needs no input and no initial condition: any tiny offset or noise is amplified by the positive feedback until the output is at one of the rails, after which the RC network starts the cycle. The state $v_{out} = 0$ is an equilibrium (mathematically) but an unstable one.

## 11.8 The 555 timer: two comparators and a flip-flop

### The real problem

The op-amp oscillator of Section 11.7 works but has two weaknesses. Its frequency is affected by the slow saturation recovery of the op-amp, and it needs both positive and negative supplies. Designers wanted a single, cheap, standard chip that does the same job from one supply, with the thresholds built in so that the frequency depends on the outside resistor and capacitor alone. The 555 is that chip; the handout remarks that it is in "your laboratory kit" and the whole of Laboratory No. 5, Experiment 3 is devoted to it.

### What is inside

The one-page "555 States" sheet of the course shows the internal structure, which has four parts.

1. A **voltage divider** of three equal 5 k$\Omega$ resistors between $V_{CC}$ (pin 8) and ground (pin 1). Its two taps sit at $\tfrac{2}{3}V_{CC}$ and $\tfrac{1}{3}V_{CC}$. The 5 k$\Omega$ resistors are the origin of the name "555".
2. **Comparator A**, whose inputs are the *threshold* pin 6 and the upper tap at $\tfrac{2}{3}V_{CC}$. Its output is high when the voltage on pin 6 exceeds $\tfrac{2}{3}V_{CC}$. The same upper tap is brought out on pin 5, the *control voltage* pin.
3. **Comparator B**, whose inputs are the *trigger* pin 2 and the lower tap at $\tfrac{1}{3}V_{CC}$. Its output is high when the voltage on pin 2 is *below* $\tfrac{1}{3}V_{CC}$.
4. An **SR flip-flop** (a one-bit memory like the Schmitt trigger of Section 11.6) whose two inputs are the comparator outputs, a *discharge transistor* at pin 7 that the flip-flop turns on or off, the *output* pin 3, and a *reset* pin 4 that forces the output low when grounded.

In the laboratory all the timing is done by connecting an outside capacitor to pins 6 and 2 (joined together) and watching the capacitor voltage $v_C$ move between the two taps.

### The state table

The state sheet is written for a $V_{CC} = 15$ V supply, so that the tap voltages are 5 V and 10 V, and it uses the following convention: the flip-flop's inputs are called $S$ and $R$ (set and reset), each HI or LO; $S$ is HI when comparator B is active, that is when $v_C < 5$ V; $R$ is HI when comparator A is active, that is when $v_C > 10$ V; and the flip-flop's output $Q$ is defined so that $Q$ HI turns on the discharge transistor. The sheet's rule is that "$R$ HI, $S$ LO gives $Q$ HI; $R$ LO, $S$ HI gives $Q$ LO; $R$ LO, $S$ LO gives $Q$ previous". The one combination not listed, both HI, cannot happen when pins 6 and 2 are joined because $v_C$ cannot be both below 5 V and above 10 V.

| Capacitor voltage $v_C$ | $S$ | $R$ | $Q$ | Discharge transistor | Output pin 3 |
|---|---|---|---|---|---|
| 0 V (before power-up) | HI | LO | LO | off | high |
| rising, above 5 V but below 10 V | LO | LO | previous (LO) | off | high |
| rising, above 10 V | LO | HI | HI | on | low |
| falling, below 10 V but above 5 V | LO | LO | previous (HI) | on | low |
| falling, below 5 V | HI | LO | LO | off | high |

The rows marked "previous" are the memory: at the same voltage $v_C = 7$ V the chip is in one state while charging and in the other while discharging. It is exactly the hysteresis of the Schmitt trigger, with the two thresholds at $\tfrac{1}{3}V_{CC}$ and $\tfrac{2}{3}V_{CC}$.

One point is left out of the sheet and is needed to read the last column. On the sheet $Q$ is the internal flip-flop output that drives the discharge transistor; the output at pin 3 is its inverse. This is consistent with the handout's astable circuit, where the output is high while the capacitor charges and low while it discharges, and with the standard data sheet for the device (which the handout refers to but which is not reproduced in the retained course materials).

> **Worked example 11.9: thresholds at other supply voltages**
>
> The dividers are ratiometric, so the thresholds scale with the supply. For $V_{CC} = 15$ V they are 5 V and 10 V (as on the sheet). For $V_{CC} = 5$ V they are 1.667 V and 3.333 V, and for $V_{CC} = 12$ V they are 4 V and 8 V. The divider current is $V_{CC}/15\ \text{k}\Omega$, about 1 mA at 15 V. If an outside voltage $V_c$ is forced on the control pin 5, the upper threshold becomes $V_c$ and the lower one becomes $V_c/2$, because the lower comparator's reference is taken from the same divider (this gives the chip an extra input that the voltage-controlled oscillator idea of Section 11.10 can use).

<!-- visual:f11-5 -->

The figure shows the block diagram on the left and, on the right, the capacitor voltage of a real cycle with the flip-flop state shaded beneath it, so that you can follow the sequence of the table above in time.

## 11.9 The 555 as an astable oscillator

### The circuit

Figure 4 of Laboratory No. 5 (labelled "MC1455", a 555 variant) connects the chip as follows. Resistor $R_A$ runs from $V_{CC}$ to the discharge pin 7. Resistor $R_B$ runs from pin 7 to the joined pins 6 and 2. The timing capacitor $C$ runs from those joined pins to ground. The load $R_L$ is connected to the output, pin 3. The reset (pin 4) goes to $V_{CC}$, and pin 5 is usually bypassed with a small capacitor.

### How it oscillates

Suppose power has just been applied and $v_C = 0$. Comparator B is active, so the output is high and the discharge transistor is off. The capacitor now charges through $R_A + R_B$ toward $V_{CC}$. It passes $\tfrac{1}{3}V_{CC}$ (nothing happens, the flip-flop remembers) and keeps rising until it reaches $\tfrac{2}{3}V_{CC}$. Then comparator A resets the flip-flop: the output goes low and the discharge transistor turns on, connecting pin 7 to ground. The capacitor now discharges through $R_B$ alone (pin 7 is grounded, so $R_A$ carries current from the supply to ground but not through the capacitor). The discharge continues until $v_C = \tfrac{1}{3}V_{CC}$, whereupon comparator B sets the flip-flop; the output goes high again, the discharge transistor turns off, and the next charge begins. After the first cycle, $v_C$ oscillates between the two taps forever.

### Derivation of the times

*High time $t_H$.* The capacitor charges from $v_0 = \tfrac{1}{3}V_{CC}$ toward $v_\infty = V_{CC}$ through $R_A + R_B$, so with the general law of Section 11.7

$$
v_C(t) = V_{CC} - \tfrac{2}{3}V_{CC}\,e^{-t/\tau_1},\qquad \tau_1 = (R_A + R_B)C.
$$

Setting $v_C(t_H) = \tfrac{2}{3}V_{CC}$: $\tfrac{2}{3} = 1 - \tfrac{2}{3}e^{-t_H/\tau_1}$, so $e^{-t_H/\tau_1} = \tfrac{1/3}{2/3} = \tfrac{1}{2}$ and

$$
t_H = \tau_1\ln 2 = 0.693\,(R_A + R_B)\,C.
$$

*Low time $t_L$.* The capacitor discharges from $\tfrac{2}{3}V_{CC}$ toward 0 through $R_B$ (time constant $\tau_2 = R_BC$): $v_C(t) = \tfrac{2}{3}V_{CC}e^{-t/\tau_2}$. It reaches $\tfrac{1}{3}V_{CC}$ when $e^{-t_L/\tau_2} = \tfrac{1}{2}$, so

$$
t_L = \tau_2\ln 2 = 0.693\,R_B\,C.
$$

*Period, frequency and duty cycle.* Adding the two times,

$$
\boxed{\;T = t_H + t_L = 0.693\,(R_A + 2R_B)\,C,\qquad f = \frac{1.443}{(R_A + 2R_B)\,C},\qquad D = \frac{t_H}{T} = \frac{R_A + R_B}{R_A + 2R_B}\;}
$$

The duty cycle is the fraction of the period during which the output is high. Because $R_A + R_B > R_B$, $D$ is always *greater* than $\tfrac{1}{2}$ for this circuit, approaching $\tfrac{1}{2}$ from above as $R_A \to 0$. (The handout's minimum-resistor rule, at least 1 k$\Omega$ in the timing portion, keeps the discharge current of pin 7 small enough not to harm the chip; with $R_A$ also at least 1 k$\Omega$, $D$ cannot quite reach $\tfrac{1}{2}$.) The handout asks for a duty cycle above 0.1, which this circuit satisfies automatically. A duty cycle *below* one half needs a diode placed across $R_B$ so that the charge bypasses it; that variant is a standard extension, not part of the laboratory. Then $t_H = 0.693\,R_AC$ (ignoring the diode drop) and $t_L = 0.693\,R_BC$, so $D = R_A/(R_A + R_B)$.

### Why the frequency hardly depends on the supply voltage

Question 3.1 asks why the frequency and duty cycle change so little when the supply is changed from 15 V to 5 V. Look at the derivation. Both thresholds are fixed fractions of $V_{CC}$, *and* the capacitor charges toward $V_{CC}$ itself. If $V_{CC}$ is scaled by a factor $k$, every voltage in the problem (starting point, target, and threshold) is scaled by $k$, and the exponentials $e^{-t/\tau}$ reach their thresholds at exactly the same times. Algebraically, $V_{CC}$ cancelled in the equation for $t_H$ and again for $t_L$. The frequency depends only on $R_A$, $R_B$ and $C$.

The same argument is the reason why the op-amp oscillator of Section 11.7 does not depend on $V_{sat}$, and it is worth noticing as a general principle: a timing circuit whose thresholds and charging target come from the *same* supply is insensitive to that supply. The small residual variation that the laboratory shows comes from the non-ideal features the derivation leaves out: the discharge transistor has a small saturation resistance in series with $R_B$, the comparator thresholds are not perfectly ratiometric and the output itself does not quite reach the rails.

> **Worked example 11.10: a 10 kHz astable**
>
> The handout asks for a 10 kHz output from a 15 V supply with duty cycle above 0.1, with no timing resistor below 1 k$\Omega$. The period is $T = 100\ \mu$s, so $(R_A + 2R_B)C = 100\ \mu\text{s}/0.6931 = 144.3\ \mu$s.
>
> Choose $C = 10$ nF. Then $R_A + 2R_B = 144.3\ \mu\text{s}/10\ \text{nF} = 14.43\ \text{k}\Omega$. Pick $R_B = 4.7$ k$\Omega$, which leaves $R_A = 14.43 - 9.4 = 5.03$ k$\Omega$; the nearest standard 5 per cent value is 5.1 k$\Omega$.
>
> With $R_A = 5.1$ k$\Omega$, $R_B = 4.7$ k$\Omega$ and $C = 10$ nF:
>
> - $t_H = 0.6931\times(5.1 + 4.7)\times 10^{3}\times 10^{-8} = 67.9\ \mu$s,
> - $t_L = 0.6931\times 4.7\times 10^{3}\times 10^{-8} = 32.6\ \mu$s,
> - $T = 100.5\ \mu$s, so $f = 9.95$ kHz,
> - $D = 9.8/14.5 = 0.676$.
>
> The same components at $V_{CC} = 5$ V give the same ideal values. In the laboratory the small differences you measure tell you how far the real chip is from the model.

The interactive lets you change $R_A$, $R_B$, $C$ and the supply and watch the capacitor waveform and the output.

<!-- visual:i11-2 -->

### The supply-current glitch

Step 1 of the handout carries a practical warning: the 555 "generates a very big [about 150 mA] supply-current glitch during each output transition", and it recommends a bypass capacitor of 100 $\mu$F from $V_{CC}$ to ground, close to the chip. Why is the glitch a danger? The supply leads have inductance $L$, and an inductor produces a voltage $L\,di/dt$. For an assumed 1 $\mu$H of lead inductance (a metre or so of hookup wire) and a current step of 0.15 A in 50 ns, $L\,di/dt = (10^{-6})(0.15)/(50\times 10^{-9}) = 3$ V of supply dip, far larger than the noise the comparators can tolerate, and a cause of the "double output transitions" the handout mentions. The bypass capacitor sits beside the chip and supplies the glitch current locally: a glitch lasting 1 $\mu$s takes only $\Delta V = I\,\Delta t/C = (0.15)(10^{-6})/(10^{-4}) = 1.5$ mV out of 100 $\mu$F. The handout adds that most CMOS versions of the 555 have neither problem, draw much less current, swing rail to rail and work from 1 or 2 V.

## 11.10 From square wave to sawtooth, and the voltage-controlled oscillator

### Charging a capacitor with a constant current

The astable circuit's capacitor voltage is an exponential, not a straight line, because the charging current falls as the capacitor charges. The handout's third task is to make a *sawtooth* instead: a voltage that rises linearly and then drops quickly. The key is that a capacitor driven by a *constant* current $I$ has a linear voltage, since $I = C\,dv/dt$ gives $v(t) = v_0 + (I/C)\,t$.

The handout supplies the current source (a JFET with a source resistor $R$, Figure 5, which is the self-biased current source of Chapter 6) and keeps the 555 for the part it does well: detecting the top of the ramp and discharging the capacitor. Connect the capacitor to both pins 6 and 2 and to the current source, and connect the discharge pin 7 to the capacitor through a small resistor $R_d$ (this replaces $R_B$, and $R_A$ is not used). The cycle is now:

1. The capacitor charges linearly from $\tfrac{1}{3}V_{CC}$ to $\tfrac{2}{3}V_{CC}$, a rise of $\Delta V = V_{CC}/3$, in the time $t_{ramp} = C\,\Delta V/I = C\,V_{CC}/(3I)$.
2. At $\tfrac{2}{3}V_{CC}$ comparator A turns the discharge transistor on. The capacitor discharges through $R_d$ with time constant $R_dC$; it takes about $t_{reset} = R_dC\ln 2$ to fall from $\tfrac{2}{3}V_{CC}$ to $\tfrac{1}{3}V_{CC}$ (the small current from the source can be ignored during the reset).
3. At $\tfrac{1}{3}V_{CC}$ the transistor turns off and the ramp restarts.

So $T = t_{ramp} + t_{reset}$. The handout requires a reset time under 1 per cent of the period and warns that the minimum 1 k$\Omega$ series resistor must be placed in the discharge path *only*, not in the charging path, or it would distort the sawtooth (relocated "in series with pin 7, but not in the charging path"). The requirement $R_dC\ln 2 < 0.01\,T$ with $R_d \ge 1\ \text{k}\Omega$ forces $C$ to be small.

> **Worked example 11.11: a 10 kHz sawtooth**
>
> Take $V_{CC} = 15$ V, so $\Delta V = 5$ V, $T = 100\ \mu$s and $R_d = 1\ \text{k}\Omega$. The reset time is $R_dC\ln 2$, which must be under $1\ \mu$s: $C < 1\ \mu\text{s}/(1000\times 0.6931) = 1.44$ nF. Choose $C = 1$ nF, so $t_{reset} = 0.693\ \mu$s (0.69 per cent of the period).
>
> The ramp must then last $100 - 0.693 = 99.307\ \mu$s, so the current is $I = C\,\Delta V/t_{ramp} = (10^{-9})(5)/(99.307\times 10^{-6}) = 50.35\ \mu$A. The JFET's source resistor is then adjusted (the handout shows it as a rheostat) until this current, and therefore 10 kHz, is obtained; the correct setting depends on the particular 2N5459, whose characteristics the handout says you must use, and is not computed here.
>
> *A striking consequence.* In this circuit $f \approx 3I/(CV_{CC})$, so $f$ is *inversely proportional to the supply voltage*. The current source fixes the charging current, but the threshold voltages still scale with $V_{CC}$. Lowering the supply from 15 V to 12 V shortens the ramp and raises the frequency by a factor of 1.25. The astable of Section 11.9 was insensitive to the supply because its charging *target* scaled along with the thresholds; a constant-current source breaks that cancellation.

<!-- visual:f11-6 -->

### Making the frequency follow a voltage

Step 4 of the handout asks for a voltage-controlled sawtooth oscillator whose frequency varies from about 100 Hz to 10 kHz as an input voltage varies from about 0 to 15 V. Since $f \approx 3I/(CV_{CC})$ in the sawtooth circuit, the frequency is proportional to the charging current. So if the current is made proportional to a control voltage, the frequency will be too: the circuit needed is a *voltage-controlled current source* (VCCS). The handout suggests the op-amp and transistor VCCS (treated in Chapter 9, Section 9.9) and says that its output transistor "connects in place of resistor $R_A$".

In that circuit an op-amp, whose non-inverting input is set by $V_{IN}$, drives a 2N3906 PNP transistor whose emitter connects to the $+15$ V rail through $R_E$. Feedback forces the emitter to equal $V_{IN}$, so $R_E$ carries $(15 - V_{IN})/R_E$, and the collector current is

$$
I_C = \frac{\beta_F}{\beta_F + 1}\cdot\frac{15 - V_{IN}}{R_E}.
$$

The handout's numerical example confirms the pattern: $R_E = 100\ \Omega$, $\beta_F = 100$, $V_{IN} = 5$, 10 and 14 V give 100 mA, 50 mA and 10 mA in the emitter and 99, 49.5 and 9.9 mA in the collector. Two points follow from the formula. First, the control voltage must be referred to the $+15$ V rail, so larger $V_{IN}$ gives *less* current, and the handout notes that this version of the VCCS "does not work if $V_{IN}$ is an external voltage not referenced to $V_{CC}$". Second, the current falls to zero as $V_{IN} \to 15$ V.

The handout suggests connecting *only the 555* between ground (its $V_{CC}$ pin) and $-15$ V (its ground pin). The reason can be seen from the voltages. The capacitor now swings between $-10$ V and $-5$ V, well below the emitter voltage $V_{IN}$, which is at least 0 V. The PNP transistor therefore always has several volts between emitter and collector and stays in its active region as a current source. If the 555 ran between 0 V and $+15$ V the capacitor would swing as high as $+10$ V and a PNP emitter at 2 V, for example, could not supply current into it. This explanation is the author's reading of the handout's hint; it is not a quotation of the course.

> **Worked example 11.12: a design for 100 Hz to 10 kHz**
>
> Let the 555 swing 5 V ($\Delta V = 5$ V) and use $C = 1$ nF, $R_d = 1\ \text{k}\Omega$ and a transistor with $\beta_F = 100$. The highest frequency occurs at $V_{IN} = 0$, where the emitter current is $15/R_E$. The top of the range is $f_{max} \approx I_C/(C\,\Delta V) = I_C/(5\ \text{nF V})$. For $f_{max} \approx 10$ kHz, $I_C \approx 50\ \mu$A, so $R_E = (100/101)(15)/(50\ \mu\text{A}) \approx 297$ k$\Omega$. The nearest standard 5 per cent value is 300 k$\Omega$.
>
> The frequency is, including the reset time, $f = 1/(C\,\Delta V/I_C + R_dC\ln 2)$ with $I_C = \tfrac{100}{101}(15 - V_{IN})/(300\ \text{k}\Omega)$. At $V_{IN} = 0$: $I_C = 49.5\ \mu$A, $f = 1/(101.0\ \mu\text{s} + 0.69\ \mu\text{s}) = 9.83$ kHz. At 5 V: $I_C = 33.0\ \mu$A, $f = 6.57$ kHz. At 10 V: $f = 3.29$ kHz. At 14.85 V: $I_C = 0.495\ \mu$A and $f = 99.0$ Hz.
>
> So the range 100 Hz to 10 kHz is covered as $V_{IN}$ goes from about 0 to 14.85 V, and the design is linear in $(15 - V_{IN})$ to within the reset-time correction (0.7 per cent at the top).
>
> *The difficulty at the low end:* the lowest current, 0.5 $\mu$A, is comparable to the input currents of the bipolar 555's comparator inputs, which would steal charge from the timing capacitor. The handout's remark that CMOS versions of the 555 draw far less current is directly relevant: this design is a strong candidate for one. Only a better chip or a buffer between the capacitor and the comparator inputs fixes the low end, which is why the handout asks you to list the lowest and highest frequencies that you obtained.

<!-- visual:f11-7 -->

## 11.11 Exercises

Use $V_T = 26$ mV, $V_{sat} = 13$ V, supplies of $\pm 15$ V and standard 5 per cent resistor values (the E24 series: 10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91 and their decade multiples) unless a problem says otherwise.

1. **(Concept)** In the log amplifier of Section 11.2 the input changes from 20 mV to 2 V. By how much does the output change? What change in input ratio corresponds to an output change of 300 mV? Why does the logarithmic law not extend to arbitrarily large inputs?
2. **(Computation)** For the log amplifier with $R = 1.5\ \text{k}\Omega$ and $I_S = 5\times 10^{-14}$ A, find $v_{out}$ for $v_{in} = 0.25$ V, and find the input voltage that produces $v_{out} = -0.50$ V.
3. **(Computation)** A student records, with $R = 1.5\ \text{k}\Omega$: $v_{in} = 0.200$ V gives $v_{out} = -0.552$ V, and $v_{in} = 0.020$ V gives $v_{out} = -0.492$ V. Estimate $I_S$ from each reading and check that the slope agrees with $V_T\ln 10$.
4. **(Application)** The log amplifier of Exercise 2 (the diode at 0.6 V has $dV_D/dT \approx -2.00$ mV/K near 298 K) warms from 25 °C to 45 °C at a fixed input. By how much does the output shift? What factor of input change would produce the same shift at constant temperature? By what percentage does the slope in mV per decade change?
5. **(Computation)** An antilog amplifier has $R_f = 10\ \text{k}\Omega$ and $I_S = 5\times 10^{-14}$ A. Find $v_{out}$ for $v_{in} = 0.52$ V, and the $v_{in}$ for which $v_{out} = -5.00$ V.
6. **(Concept)** In the precision half-wave rectifier of Figure 4a, the op-amp has $A = 200{,}000$. (a) At what input voltage does the rectifier begin to conduct? (b) What is the op-amp output voltage while the input is negative, and why? (c) Why does the output of a plain diode and resistor not behave like this?
7. **(Computation)** For the rectifier of Exercise 6 with an LM741 (slew rate 0.5 V/$\mu$s) find the recovery time when the output must rise from $-13$ V to $+0.6$ V, and the frequency at which each positive half-cycle loses 10 per cent of its duration. Compare with an amplifier whose slew rate is 10 V/$\mu$s.
8. **(Computation)** Design a comparator as in Figure 2c, with the supply $+15$ V, that switches at about 3.3 V, using standard 5 per cent resistors with $R_2 = 10\ \text{k}\Omega$. Find the actual threshold and its worst-case range.
9. **(Computation)** A Schmitt trigger has $R_1 = 47\ \text{k}\Omega$ and $R_2 = 10\ \text{k}\Omega$ with $V_{sat} = 13$ V. Find $\beta$, both thresholds and the hysteresis width. Would a sinusoid of amplitude 2 V cause the output to switch?
10. **(Design)** Choose standard resistors so that a Schmitt trigger (same arrangement as Exercise 9, $R_2 = 10\ \text{k}\Omega$) has thresholds of approximately $\pm 2.5$ V with $V_{sat} = 13$ V. Give the actual thresholds.
11. **(Proof)** Derive the thresholds of the non-inverting Schmitt trigger of Section 11.6 (input through $R_1$ to the non-inverting input, $R_2$ from the output to the same input, inverting input grounded). For $R_1 = 10\ \text{k}\Omega$ and $R_2 = 47\ \text{k}\Omega$ evaluate them, and the hysteresis width.
12. **(Proof)** (a) For the relaxation oscillator of Section 11.7, derive the discharge half of the period and show that it equals the charge half. (b) Show that for small $\beta$ the period is approximately $4\beta R_3C$, and find the percentage error of this approximation at $\beta = 0.05$.
13. **(Design)** Design the relaxation oscillator for about 2 kHz with $R_1 = 39\ \text{k}\Omega$, $R_2 = 10\ \text{k}\Omega$ and $C = 10$ nF. Choose $R_3$ from the standard series and compute the actual frequency and its percentage error.
14. **(Computation)** A 555 runs from $V_{CC} = 12$ V with the timing capacitor joined to pins 6 and 2. List the thresholds and then give $S$, $R$, $Q$, the discharge transistor state and the output level (pin 3) for the capacitor voltages 0 V, 3 V rising, 6 V rising, 8.5 V rising, 7 V falling, 5 V falling and 3.5 V falling.
15. **(Computation)** A 555 astable has $R_A = 1\ \text{k}\Omega$, $R_B = 10\ \text{k}\Omega$ and $C = 22$ nF. Find $t_H$, $t_L$, the frequency and the duty cycle. What changes if $V_{CC}$ is lowered from 15 V to 5 V (ideal model), and why? Why can the duty cycle of this circuit never be below 0.5?
16. **(Application)** Design a sawtooth generator for 2 kHz from a 15 V supply, with the reset time below 1 per cent of the period and a 1 k$\Omega$ resistor in the discharge path. Choose $C$ and find the charging current. What happens to the frequency if the supply is lowered to 12 V with the same current? What would be wrong with $C = 10$ nF?
17. **(Application)** Using the voltage-controlled sawtooth of Worked example 11.12 ($R_E = 300\ \text{k}\Omega$, $\beta_F = 100$, $C = 1$ nF, $R_d = 1\ \text{k}\Omega$, 555 swing 5 V), find the frequency at $V_{IN} = 7.5$ V and the control voltage that gives 1 kHz. Explain in one sentence why the frequency falls as $V_{IN}$ rises.

### Solutions

> **Solution 11.1**
>
> The output change for a given input ratio is $-V_T\ln(\text{ratio})$. The ratio is $2/0.02 = 100$, so $\Delta v_{out} = -0.026\ln 100 = -0.026(4.6052) = -0.1197$ V, that is $-119.7$ mV (two decades at 59.9 mV each).
>
> For 300 mV: $\ln(\text{ratio}) = 0.300/0.026 = 11.54$, so the ratio is $e^{11.54} = 1.03\times 10^{5}$, about five decades ($0.300/0.05987 = 5.01$ decades).
>
> The law fails at large input because the diode current becomes large enough that the diode's series resistance adds an ohmic voltage $I_Dr_s$ to $V_T\ln(I_D/I_S)$, and because the op-amp output can supply only a limited current. At the lower end it fails because of offset voltage and bias current (Worked example 11.3).

> **Solution 11.2**
>
> $I_D = 0.25/1500 = 166.67\ \mu$A. Then $I_D/I_S = 3.333\times 10^{9}$, $\ln(3.333\times 10^{9}) = 21.92$ and $v_{out} = -0.026(21.92) = -0.5701$ V.
>
> For $v_{out} = -0.50$ V: $\ln(I_D/I_S) = 0.50/0.026 = 19.23$, so $I_D = 5\times 10^{-14}e^{19.23} = 5\times 10^{-14}(2.248\times 10^{8}) = 11.24\ \mu$A, and $v_{in} = RI_D = 1500(11.24\ \mu\text{A}) = 16.9$ mV.
>
> Check: this lies between the 10 mV result ($-0.486$ V) and the 100 mV result ($-0.546$ V) of Worked example 11.1.

> **Solution 11.3**
>
> First reading: $I_D = 0.200/1500 = 1.3333\times 10^{-4}$ A and $e^{-0.552/0.026} = e^{-21.231} = 6.02\times 10^{-10}$, so $I_S = 8.03\times 10^{-14}$ A.
>
> Second reading: $I_D = 0.020/1500 = 1.3333\times 10^{-5}$ A and $e^{-0.492/0.026} = e^{-18.923} = 6.05\times 10^{-9}$, so $I_S = 8.07\times 10^{-14}$ A.
>
> The two values agree to 0.5 per cent; $I_S \approx 8.05\times 10^{-14}$ A. The readings are one decade apart and differ by $0.552 - 0.492 = 0.060$ V, against the ideal $0.0599$ V, so the ideality factor is $1.00$ and the ideal law is adequate for this diode.

> **Solution 11.4**
>
> The output rises by $2.003\ \text{mV/K}\times 20\ \text{K} = 40.1$ mV (using $dV_D/dT = (0.60 - 1.12 - 3\times 0.02569)/298.15 = -2.003$ mV/K). The output is $-V_D$, so it moves upward, toward 0 V.
>
> The equivalent input factor is $e^{0.0401/0.026} = e^{1.542} = 4.67$: the drift imitates a 4.7-fold change in input.
>
> The slope $V_T\ln 10$ is proportional to $T$: $59.16$ mV/decade at 298.15 K and $63.13$ mV/decade at 318.15 K, an increase of $318.15/298.15 - 1 = 6.7$ per cent. A raw log amplifier therefore has errors in both offset and scale factor.

> **Solution 11.5**
>
> $R_fI_S = 10^{4}\times 5\times 10^{-14} = 5\times 10^{-10}$ V. For $v_{in} = 0.52$ V: $e^{0.52/0.026} = e^{20} = 4.852\times 10^{8}$, so $v_{out} = -5\times 10^{-10}\times 4.852\times 10^{8} = -0.2426$ V.
>
> For $v_{out} = -5.00$ V: $e^{v_{in}/V_T} = 5/(5\times 10^{-10}) = 10^{10}$, so $v_{in} = 0.026\ln 10^{10} = 0.026(23.026) = 0.5987$ V.
>
> Check: going from 0.52 V to 0.5987 V is an increase of 0.0787 V, which is $0.0787/0.05987 = 1.3145$ decades; and $0.2426\times 10^{1.3145} = 5.00$ V.

> **Solution 11.6**
>
> (a) The diode conducts when the op-amp output, $A(v_+ - v_-)$, reaches about 0.6 V. With $v_-$ equal to the circuit output (which is about $v_{in}$ once it conducts) the required difference is $0.6/200{,}000 = 3\ \mu$V. So the rectifier starts to conduct when $v_{in}$ is a few microvolts above zero, not 0.6 V above.
>
> (b) While $v_{in}$ is negative the diode is reverse biased, so no current passes through the diode and the feedback path is open. The op-amp is a comparator with $v_+ < v_-$ (the output is pulled to 0 V by the load), so its output goes to negative saturation, about $-13$ V.
>
> (c) A plain diode has no gain in front of it: the whole 0.6 V must be supplied by the input signal, so nothing passes until the signal exceeds 0.6 V and the output peak is 0.6 V lower than the input. In the precision circuit the op-amp supplies those 0.6 V from its supply, at the cost of the error voltage divided by the open-loop gain.

> **Solution 11.7**
>
> The swing is $13 + 0.6 = 13.6$ V. At 0.5 V/$\mu$s: $t_{rec} = 13.6/0.5 = 27.2\ \mu$s. The fraction of a half-cycle lost is $t_{rec}/(T/2) = 2ft_{rec}$. Setting this to 0.10 gives $f = 0.10/(2\times 27.2\times 10^{-6}) = 1838$ Hz.
>
> For 10 V/$\mu$s: $t_{rec} = 1.36\ \mu$s and $f = 0.10/(2\times 1.36\times 10^{-6}) = 36.8$ kHz, 20 times higher, in proportion to the slew rate. So the 741 version is unusable much above a couple of kilohertz; a fast amplifier, or the improved circuit that never saturates, is needed at higher frequencies.

> **Solution 11.8**
>
> $V_{ref}/15 = 3.3/15 = 0.22 = R_2/(R_1 + R_2)$, so $R_1 = R_2(1/0.22 - 1) = 10\ \text{k}\Omega\times 3.545 = 35.45\ \text{k}\Omega$. The nearest standard value is 36 k$\Omega$, giving $V_{ref} = 15\times 10/46 = 3.261$ V (1.2 per cent low).
>
> Worst case: $R_1$ high at $36\times 1.05 = 37.8$ k$\Omega$ and $R_2$ low at 9.5 k$\Omega$ gives $15\times 9.5/47.3 = 3.013$ V. $R_1$ low at 34.2 k$\Omega$ and $R_2$ high at 10.5 k$\Omega$ gives $15\times 10.5/44.7 = 3.523$ V. So the threshold is between 3.01 V and 3.52 V.

> **Solution 11.9**
>
> $\beta = 10/(47 + 10) = 0.1754$. The thresholds are $\pm\beta V_{sat} = \pm 0.1754\times 13 = \pm 2.281$ V, and the hysteresis width is $2\times 2.281 = 4.561$ V.
>
> A sinusoid of amplitude 2 V never reaches $+2.281$ V, so the output never switches: the signal is below the threshold. (Had the amplitude been 2.5 V, it would switch once on the way up through $+2.281$ V and once on the way down through $-2.281$ V, twice per cycle.)

> **Solution 11.10**
>
> The required $\beta = 2.5/13 = 0.1923$, so $R_1/R_2 = 1/\beta - 1 = 4.2$, $R_1 = 42\ \text{k}\Omega$. The nearest standard value is 43 k$\Omega$: $\beta = 10/53 = 0.1887$ and the thresholds are $\pm 0.1887\times 13 = \pm 2.453$ V, within 2 per cent of the target.

> **Solution 11.11**
>
> The inverting input is grounded. The circuit switches when the non-inverting input crosses 0 V. The current into that node through $R_1$ is $(v_{in} - 0)/R_1$; the current out through $R_2$ toward the output is $(0 - v_{out})/R_2$; the op-amp input draws none. So $(v_{in})/R_1 = (0 - v_{out})/R_2$, that is $v_{in} = -(R_1/R_2)v_{out}$.
>
> If $v_{out} = -V_{sat}$, the output switches high when $v_{in}$ rises to $+(R_1/R_2)V_{sat}$. If $v_{out} = +V_{sat}$, it switches low when $v_{in}$ falls to $-(R_1/R_2)V_{sat}$. Thresholds: $\pm(R_1/R_2)V_{sat}$.
>
> With $R_1 = 10$ k$\Omega$ and $R_2 = 47$ k$\Omega$: $(10/47)(13) = \pm 2.766$ V, hysteresis width $5.532$ V. Check at the upper threshold: with $v_{in} = 2.766$ V and $v_{out} = -13$ V, the node voltage is $v_{in} + (v_{out} - v_{in})R_1/(R_1 + R_2) = 2.766 - 15.766(10/57) = 2.766 - 2.766 = 0$. Correct.

> **Solution 11.12**
>
> (a) After the switch to $-V_{sat}$, the capacitor starts at $v_0 = +\beta V_{sat}$ and heads toward $v_\infty = -V_{sat}$: $v_C(t) = -V_{sat} + (1 + \beta)V_{sat}e^{-t/\tau}$. It reaches $-\beta V_{sat}$ when $-\beta = -1 + (1 + \beta)e^{-t/\tau}$, so $e^{t/\tau} = (1 + \beta)/(1 - \beta)$ and $t_2 = \tau\ln[(1 + \beta)/(1 - \beta)] = t_1$. The period is $T = t_1 + t_2 = 2\tau\ln[(1+\beta)/(1-\beta)]$.
>
> (b) The Taylor series of $\ln(1 + x)$ gives $\ln[(1 + \beta)/(1 - \beta)] = \ln(1 + \beta) - \ln(1 - \beta) = 2\beta + \tfrac{2}{3}\beta^{3} + \ldots$, so $T \approx 4\beta\tau$. At $\beta = 0.05$: exact $\ln(1.05/0.95) = 0.100083$, approximate $0.1$; the approximation is low by 0.083 per cent.

> **Solution 11.13**
>
> $\beta = 10/49 = 0.2041$. $\ln[(1 + \beta)/(1 - \beta)] = \ln(1.2041/0.7959) = 0.41398$. For $f = 2000$ Hz, $T = 500\ \mu$s $= 2R_3C(0.41398)$, so $R_3C = 604\ \mu$s and $R_3 = 604\ \mu\text{s}/10\ \text{nF} = 60.4$ k$\Omega$. The nearest standard value is 62 k$\Omega$.
>
> With 62 k$\Omega$: $f = 1/(2\times 62\times 10^{3}\times 10^{-8}\times 0.41398) = 1948$ Hz, which is 2.6 per cent low. (The 741 slew rate would lower this further, as in Worked example 11.8.)

> **Solution 11.14**
>
> The thresholds are $\tfrac{1}{3}(12) = 4$ V and $\tfrac{2}{3}(12) = 8$ V.
>
> | $v_C$ | $S$ | $R$ | $Q$ | Discharge | Pin 3 |
> |---|---|---|---|---|---|
> | 0 V | HI | LO | LO | off | high |
> | 3 V rising | HI | LO | LO | off | high |
> | 6 V rising | LO | LO | previous (LO) | off | high |
> | 8.5 V rising | LO | HI | HI | on | low |
> | 7 V falling | LO | LO | previous (HI) | on | low |
> | 5 V falling | LO | LO | previous (HI) | on | low |
> | 3.5 V falling | HI | LO | LO | off | high |
>
> The voltages 6 V rising and 7 V falling lie between the thresholds; the output is high on the way up and low on the way down, which is the memory.

> **Solution 11.15**
>
> $t_H = 0.6931(1 + 10)\times 10^{3}\times 22\times 10^{-9} = 167.7\ \mu$s. $t_L = 0.6931\times 10^{4}\times 22\times 10^{-9} = 152.5\ \mu$s. $T = 320.2\ \mu$s, so $f = 3.123$ kHz, and $D = 167.7/320.2 = 0.524$ (equal to $11/21$).
>
> Lowering $V_{CC}$ to 5 V changes nothing in the ideal model: the thresholds and the charging target both scale by 5/15, so the times to reach the thresholds are unchanged (Section 11.9).
>
> The duty cycle is $(R_A + R_B)/(R_A + 2R_B)$. The numerator exceeds half the denominator whenever $R_A > 0$, since $2(R_A + R_B) = 2R_A + 2R_B > R_A + 2R_B$. So $D > 0.5$ always: the capacitor charges through $R_A + R_B$ but discharges through $R_B$ alone, and a larger resistance is slower.

> **Solution 11.16**
>
> $T = 500\ \mu$s and $\Delta V = 5$ V. The reset must be under 5 $\mu$s: $R_dC\ln 2 < 5\ \mu$s gives $C < 7.2$ nF, so we pick $C = 4.7$ nF (a standard value). Then $t_{reset} = 1000\times 4.7\times 10^{-9}\times 0.6931 = 3.26\ \mu$s (0.65 per cent of the period), $t_{ramp} = 500 - 3.26 = 496.74\ \mu$s and $I = C\Delta V/t_{ramp} = 4.7\times 10^{-9}\times 5/496.74\times 10^{-6} = 47.3\ \mu$A.
>
> At $V_{CC} = 12$ V, $\Delta V = 4$ V: $t_{ramp} = 4.7\times 10^{-9}\times 4/47.3\times 10^{-6} = 397.4\ \mu$s; with the reset, $T = 400.7\ \mu$s and $f = 2496$ Hz, a factor of 1.248 higher, nearly $15/12 = 1.25$.
>
> With $C = 10$ nF the reset is $1000\times 10^{-8}\times 0.6931 = 6.93\ \mu$s, which is 1.39 per cent of the period and fails the 1 per cent requirement.

> **Solution 11.17**
>
> At $V_{IN} = 7.5$ V: $I_C = (100/101)(7.5)/(300\times 10^{3}) = 24.75\ \mu$A. The ramp time is $C\Delta V/I_C = 10^{-9}\times 5/24.75\times 10^{-6} = 202.0\ \mu$s; with the reset time of 0.693 $\mu$s the period is 202.7 $\mu$s and $f = 4.93$ kHz.
>
> For 1 kHz the period is 1 ms, the ramp time is $1000 - 0.693 = 999.3\ \mu$s and $I_C = 5\times 10^{-9}/999.3\times 10^{-6} = 5.003\ \mu$A. Then $15 - V_{IN} = I_CR_E(101/100) = 5.003\times 10^{-6}\times 300\times 10^{3}\times 1.01 = 1.516$ V, so $V_{IN} = 13.48$ V.
>
> The frequency falls as $V_{IN}$ rises because the VCCS sets the current by the voltage across $R_E$, which is $15 - V_{IN}$ (measured from the positive rail), and the frequency is proportional to that current.

## 11.12 Summary

Nonlinear op-amp circuits use the op-amp outside the comfortable linear regime. With a diode in the feedback path, the op-amp applies the inverse of the diode's curve: a logarithm, an antilog or an ideal rectifier. With no feedback it is a comparator; with positive feedback it is a Schmitt trigger with memory; with an RC network added to that positive feedback it is an oscillator. The 555 timer is the same oscillator built from two comparators with fixed thresholds at one third and two thirds of the supply and an SR flip-flop, and its timing is independent of the supply because the thresholds and the charging target scale together. A constant-current source replaces the exponential with a ramp, and a voltage-controlled current source makes the frequency follow a control voltage.

- Log amplifier: $v_{out} = -V_T\ln(v_{in}/RI_S)$; 59.9 mV per decade; it drifts about 2 mV/K and fails at very low input because of offset voltage.
- Antilog amplifier: $v_{out} = -R_fI_Se^{v_{in}/V_T}$; the inverse function, with the same temperature problem.
- Precision rectifier: the diode sits inside the loop, so the drop is divided by the open-loop gain; when the diode is off the op-amp saturates, and the recovery time limits the frequency.
- Comparator: no feedback, $v_{out} = \pm V_{sat}$ according to the sign of $v_+ - v_-$; a dedicated comparator such as the LT1011A recovers quickly and has an open-collector output that needs a pull-up resistor.
- Schmitt trigger: thresholds $\pm\beta V_{sat}$ with $\beta = R_2/(R_1 + R_2)$; hysteresis width $2\beta V_{sat}$; noise smaller than the hysteresis is ignored.
- Relaxation oscillator: $T = 2R_3C\ln[(1 + \beta)/(1 - \beta)]$, equal to $1.386\,R_3C$ for $\beta = 1/3$; a larger hysteresis gives a lower frequency.
- 555 astable: $t_H = 0.693(R_A + R_B)C$, $t_L = 0.693R_BC$, $f = 1.443/[(R_A + 2R_B)C]$, duty cycle above 0.5 and nearly independent of $V_{CC}$.
- Sawtooth and VCO: a constant current gives a linear ramp with $f \approx 3I/(CV_{CC})$; a voltage-controlled current source makes $f$ proportional to $15 - V_{IN}$ in the handout's circuit.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007, https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/ (instructor Ron Roscoe; course materials).
- Laboratory No. 2, Experiment 1: Diode Fundamentals: Building a Simple Log Amplifier (Sections 11.2 and Exercises 1 to 4 are based on it).
- Laboratory No. 4, Experiment 3: Common amplifier configurations (comparator, Schmitt trigger, astable oscillator) and Experiment 5: A few other op-amp applications (precision rectifier).
- Laboratory No. 5, Experiment 3: 555 Timer Chip, including the voltage-controlled current source handout page; and the 555 States sheet.
- Quiz 2 review sheet (comparator, Schmitt trigger, astable oscillator and precision rectifier summaries). Quiz 2 itself was read but concerns frequency response and the class B power amplifier, not the circuits of this chapter.
- The syllabus and readings pages list the textbook readings for this unit (Neamen and a second text cited only as J&J), which were not retained in the course material and were not used.
- Supplementary, not from the course: the antilog amplifier (Section 11.3), the improved precision rectifier topology, the non-inverting Schmitt trigger and the reference-shifted window (Section 11.6, Exercise 11), the diode-across-$R_B$ duty cycle variant, the explanation of the negative-rail 555 connection, the lead-inductance estimate of the supply glitch and all the numerical illustrations with assumed device values (saturation current, offset voltage, bias current, slew rates). Exercises 1 to 17 are original; Exercises 3, 8, 10, 13, 15 and 16 follow the tasks of the laboratory handouts with new numbers.
