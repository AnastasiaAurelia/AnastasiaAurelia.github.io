## 1.1 A bench is an instrument too

An analog circuit on paper is a set of ideal numbers. The same circuit on a breadboard is a set of parts that are off by a few per cent, a battery that is not quite a voltage source, a meter that disturbs what it measures, and a probe that adds capacitance to the node you touch. Nearly every "my circuit does not work" story in an analog laboratory comes from one of these gaps, and very few of them come from the algebra.

MIT's course 6.101, *Introductory Analog Electronics Laboratory* (Spring 2007), is built around that fact. Its overview describes it as a laboratory on the design, construction and debugging of analog circuits: diodes, transistors, JFETs and op-amps, applied to audio and radio-frequency work. The first half of the term is six laboratory experiments that start out as fairly simple "cook-book" exercises and become design problems. The second half is an individual design project. The stated aim is to minimise heavy mathematics and to build visual, intuitive understanding, which is a promise that only works if the numbers you measure can be trusted.

This chapter therefore collects the working habits and the small pieces of theory that every later chapter of the course assumes. They are:

- how a laboratory report and a checkoff work, and what a good measurement record looks like (Section 1.2),
- which resistor and capacitor values actually exist, and how to choose the closest one (Section 1.3),
- how to read the symbols on a schematic (Section 1.4),
- how to talk about gain in decibels (Section 1.5),
- how to write the impedance of resistors, capacitors and inductors with one complex number (Section 1.6),
- why a battery has an internal resistance, how to measure it, and why a load equal to that resistance receives the most power (Sections 1.7 and 1.8),
- how the oscilloscope probe, the function generator and the multimeter each change the circuit they measure (Section 1.9),
- what the lab kit and the curve tracer require of you (Section 1.10), and
- how tolerances and instrument errors combine, so that you know how many digits of an answer mean anything (Section 1.11).

The course outline lists the first topics as "resistors and capacitors standard values" and "component symbols", followed by frequency response and Bode plots. Frequency response is the subject of Chapter 2. Here we prepare the notation it needs.

> **Key idea: the whole chapter in one sentence**
>
> Every real measurement is a small circuit: your instrument and your source each have an impedance, and the number on the display is the answer to the *combined* circuit. Good laboratory practice is the habit of asking which circuit you actually built.

## 1.2 Laboratory method: notebook, report and checkoff

### What the course asks of you

The course's own laboratory guidelines open with a philosophy: most of the learning happens in the laboratory, through designing, building, analysing, debugging and testing circuits. Your job is both to learn analog design and to show the staff what you learned in a well-organised report, in regularly scheduled checkoffs, and in conversation. The staff encourage one-on-one teaching; the report is there to help *you* organise and evaluate what you learned, and to show the staff how deep your understanding is.

The guidelines give four rules for the written report. They are practical and worth restating in your own words.

1. **Explain, do not just answer.** A bare "yes" or "no" is never a complete answer. Add a short equation, a sketch or a back-of-the-envelope calculation that shows why.
2. **Draw pictures, but label them.** A sketch does not need presentation quality, but its axes must be labelled, and waveforms need their minimum and maximum values and breakpoints marked.
3. **Approximate, and justify the approximation.** The course emphasises intuition and modelling. It does not want answers to five decimal places. The handout even offers a joke-sized first-order rule that treats 10 (presumably the square root of 10, since the extracted text lost the root sign), $\pi$ and $e$ as all "about 3". Literally, $\sqrt{10} = 3.16$, $\pi = 3.14$ and $e = 2.72$, so the shorthand is within about 10 per cent (the worst case is $e$: 3 overstates it by 10.4 per cent), which is often as good as your components.
4. **Write for the right reader.** Explain so that another electrical engineer can follow you, even one who has not done this particular experiment.

The guidelines also describe *checkoffs*. In some laboratories you must sit a scheduled checkoff with the teaching staff, who examine your overall understanding of your circuit, both theory and practice, including its physical layout, and who may ask you to present measurements. The guidelines warn that the checkoff is not the time to debug. Students tend to leave final design and debugging to the last minute; the staff will check you off early if you are ready early, and a lab that requires a checkoff earns no credit for the checkoff part if you did not complete it. Reports are due at a stated hour and late reports are not accepted without a medical excuse or prior arrangement.

The syllabus adds the grading structure: the first half of the course is half of the grade (homework 10 per cent, two quizzes 15 per cent, laboratories 25 per cent), and the final project is the other half (presentation and operation 25 per cent, write-up 25 per cent). A laboratory notebook is collected with the project reports at the end of the term as the record of your work.

### A measurement record that can be trusted

The course does not prescribe a notebook template, so what follows is author-created advice (Beyond the course) that serves the same goals. Keep one line for each measurement with these six items:

- what was measured (node names that match the schematic you drew),
- the instrument and its range or volts-per-division setting,
- the reading *with units* and whether it is RMS, peak, or peak-to-peak,
- the conditions: supply voltages, frequency, load attached, probe type (1X or 10X),
- the expected value from your calculation, and
- the difference, and what you think caused it.

The last two items are the ones beginners skip, and they are the ones that find bugs. A measurement that differs from the prediction by more than your tolerance budget (Section 1.11) is information. A measurement that agrees is a weaker check if you never wrote the prediction down *before* measuring.

> **Worked example 1.1: turning a "yes or no" into a report answer**
>
> A laboratory question asks, "Is the gain of the inverting amplifier equal to 10?" The amplifier uses a 10 kΩ feedback resistor and a 1 kΩ input resistor, both 5 per cent parts, and the input is 0.200 V RMS.
>
> A weak answer: "Yes."
>
> A good answer: "The ideal inverting gain is $-R_f/R_{in} = -10\,\text{k}\Omega/1\,\text{k}\Omega = -10$. Worst-case tolerance: $R_f$ could be 10.5 kΩ and $R_{in}$ 0.95 kΩ, giving $-11.05$, or 9.5 kΩ and 1.05 kΩ, giving $-9.05$. So I expect a gain of magnitude between 9.05 and 11.05. Measured: $v_{out} = -2.02$ V RMS for $v_{in} = 0.200$ V RMS, so the gain is $-10.1$, inside the band."
>
> The good answer is four lines longer and contains a prediction, its tolerance band, a measurement, and a comparison. That is the whole discipline of this chapter in miniature.

The number 2.02 V in that example is illustrative of a plausible reading, not a result from the course handouts.

## 1.3 Standard component values

### The real problem

Suppose your calculation says you need a 410 Ω resistor. You open the parts drawer and there is no 410 Ω. There is no 411 Ω either. Manufacturers do not make every value; they make a *series* of preferred values whose spacing is matched to the part's tolerance. The course outline begins with "resistors and capacitors standard values", its laboratory handouts repeatedly tell you to "use standard 5% resistor values" or to "remember to use a standard value", and the parts drawers in the laboratory hold most 5 per cent resistor values and 20 per cent capacitor values.

### The E24 series

The standard series for 5 per cent resistors is known as **E24** (an IEC preferred-number series; the course handouts do not print the table, so the table below is background material, Beyond the course). It has 24 values in each decade, and the values in the other decades are found by multiplying by powers of ten:

$$
1.0,\ 1.1,\ 1.2,\ 1.3,\ 1.5,\ 1.6,\ 1.8,\ 2.0,\ 2.2,\ 2.4,\ 2.7,\ 3.0,\ 3.3,\ 3.6,\ 3.9,\ 4.3,\ 4.7,\ 5.1,\ 5.6,\ 6.2,\ 6.8,\ 7.5,\ 8.2,\ 9.1 .
$$

So 2.2 gives 2.2 Ω, 22 Ω, 220 Ω, 2.2 kΩ, 22 kΩ and so on. Two-digit marking is enough because the tolerance is 5 per cent.

Why these numbers? The idea is that each value is a constant *ratio* above the previous one, not a constant step above it. If there are $N$ values per decade and each is $r$ times the previous, then after $N$ steps you must reach 10 times the starting value:

$$
r^{N} = 10 \quad\Longrightarrow\quad r = 10^{1/N}.
$$

For $N = 24$, $r = 10^{1/24} = 1.1007$, about 10 per cent. The printed values are *close to* the exact powers $10^{k/24}$ ($k = 0, 1, \dots, 23$) rounded to two digits, but not equal to them: eight of the 24 are historical conventions that differ from the rounded power by 0.1. Rounding $10^{k/24}$ would give 2.6, 2.9, 3.2, 3.5, 3.8, 4.2, 4.6 and 8.3, where the series uses 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7 and 8.2. So the actual ratios between neighbours vary from 1.067 (1.5 to 1.6) to 1.154 (1.3 to 1.5). The word "about" matters here.

A ratio, rather than a fixed step, is the right spacing because a 5 per cent tolerance is a *relative* uncertainty. A 5 per cent band around 1.0 kΩ spans 0.95 to 1.05 kΩ, which is 100 Ω wide, but the same band around 100 kΩ is 10 kΩ wide. A fixed step of 100 Ω would be about right near 1 kΩ, but wastefully dense near 100 kΩ (a hundred values inside one ±5 per cent band) and far too sparse near 100 Ω (where a single step doubles the value).

The connection to tolerance is a design argument. Two neighbours $a < b$ have touching ±5 per cent bands when $1.05\,a = 0.95\,b$, that is, when $b/a = 1.05/0.95 = 1.105$. Setting $10^{1/N} = 1.05/0.95$ gives $N = 1/\log_{10}(1.05/0.95) = 23.0$, so about 24 values per decade is what a 5 per cent tolerance calls for. For example, a nominal 1.0 has a band reaching up to 1.05, and a nominal 1.1 has a band reaching down to 1.045, so these two overlap slightly. Almost any resistance you could want is within 5 per cent of *some* part you can buy.

The argument is approximate, because the real ratios scatter around 1.1007. Wherever the ratio of neighbours exceeds 1.105 the bands leave a small gap. This happens at seven places in each decade: 1.3 to 1.5 (gap from 1.365 to 1.425, the widest), 1.6 to 1.8, 1.8 to 2.0, 2.4 to 2.7, 2.7 to 3.0, 5.6 to 6.2 and 8.2 to 9.1. A value inside a gap, such as 1.40, is more than 5 per cent from every E24 value.

<!-- visual:f1-1 -->

The figure above places the 24 values of one decade on a logarithmic axis. Look at how evenly they fall: on a log axis equal ratios are equal distances. Notice also the short ±5 per cent bar through each value, and where neighbouring bars overlap or just fail to.

Capacitors have wider tolerances, and the course says the lab drawers contain 20 per cent capacitor values. The matching preferred series is **E6**, with six values per decade:

$$
1.0,\ 1.5,\ 2.2,\ 3.3,\ 4.7,\ 6.8 \quad\text{(ratio } 10^{1/6} = 1.468\text{)},
$$

(again background, Beyond the course). The spacing is about 47 per cent, which is what a ±20 per cent tolerance needs. The pattern repeats: **coarser tolerance, fewer values per decade**.

### Choosing the closest standard value

"Closest" should be measured as a *ratio*, for the same reason the series is spaced in ratio. A value $x$ is nearer to $a$ than to $b$ if $|\ln(a/x)| < |\ln(b/x)|$.

> **Worked example 1.2: the values from a course solution**
>
> A design calculation for a diode-and-resistor circuit (adapted from a worked solution in the course's Problem Set 1 material) gave $R_1 = 410\ \Omega$ and $R_2 = 82.5\ \Omega$, and the solution replaced them by "standard values" 430 Ω and 82 Ω.
>
> The E24 values around 410 Ω are 390 Ω and 430 Ω. The ratios are $410/390 = 1.0513$ and $430/410 = 1.0488$, so 430 Ω is closer in ratio (by a hair; in absolute terms the distances are 20 Ω each, so it takes a ratio to break the tie). The error of 430 Ω is $430/410 - 1 = +4.9$ per cent.
>
> Around 82.5 Ω the neighbours are 82 Ω and 91 Ω. 82 Ω is obviously closest; the error is $82/82.5 - 1 = -0.6$ per cent.
>
> Both choices are inside the 5 per cent tolerance *of the design calculation*, but note what that means: the error of the part (up to 5 per cent) adds to the error you accepted when choosing the nearest value (up to 4.9 per cent here). A bad case is a 430 Ω part that is actually 5 per cent high, 451.5 Ω, which is 10.1 per cent above the 410 Ω you wanted.

That last sentence is the one to remember. Rounding to a standard value and the part's tolerance are two separate errors, and in the worst case they add.

### Making an odd value from standard parts

The lab handouts suggest a trick for values that are not in the drawers: put standard values in series or in parallel until you reach the value you need. Series resistances add, $R = R_a + R_b$; parallel resistances combine as $R = R_aR_b/(R_a + R_b)$.

> **Worked example 1.3: an odd value from two standard parts**
>
> You need 7.30 kΩ. The nearest E24 value, 7.5 kΩ, is 2.7 per cent high. Try two parts in series. 6.2 kΩ plus 1.1 kΩ gives exactly 7.30 kΩ (both values are in E24), so the nominal error is zero.
>
> For a value that needs a parallel pair, suppose you need 3.05 kΩ. The nearest single value is 3.0 kΩ (1.6 per cent low). A search over all E24 pairs in parallel finds 3.6 kΩ in parallel with 20 kΩ: $\dfrac{3.6 \times 20}{3.6 + 20} = \dfrac{72}{23.6} = 3.051$ kΩ, an error of +0.03 per cent.
>
> This only helps if the *tolerances* are better than the nominal match. Two 5 per cent parts do not make a 0.03 per cent resistor; the combined value still moves by up to about 5 per cent. The search buys a closer nominal value, not a smaller spread. A small trimmer potentiometer in series is the practical way to make a value accurate.

### Power rating is part of the value

A resistor's value is only half of its specification. The other half is how much power it can dissipate without damage. Power in a resistor is $P = V^2/R = I^2R = VI$. The kit warnings for the course give an example: the built-in 1 kΩ potentiometer is rated for 500 mW, but if you connect the full ±15 V supply, which is 30 V, across it, it dissipates

$$
P = \frac{V^2}{R} = \frac{(30\ \text{V})^2}{1000\ \Omega} = 0.90\ \text{W} = 900\ \text{mW},
$$

which is 1.8 times its rating. The kit handout lists this among its cautions. The lesson for choosing values is that a 10 kΩ pot at the same 30 V dissipates only 90 mW. Choose a *larger* resistance when you can, and always compute the power before connecting a supply.

## 1.4 Schematic symbols and conventions

### Why conventions matter

A schematic is a message to another engineer, and the message is only as clear as the conventions both of you share. The course's component-symbols handout collects a small set of schematics from the course's reference figures. Rather than list every symbol, the handout teaches by example, and four conventions stand out in it. We use them here as the chapter's notation.

1. **Supply rails are labelled and drawn as lines.** The positive supply is drawn at the top and labelled $+V_{CC}$ (or $+15$ for a 15 V rail), the negative supply at the bottom and labelled $-V_{CC}$ (or $-15$). Ground is a node that is not drawn as a supply at all; the signal source and the load return to it.
2. **Signal flows left to right.** The source $u_S$ with its series resistance $R_S$ is on the left, the load $R_L$ and the output voltage $u_L$ on the right.
3. **Voltage polarity is marked with plus and minus signs.** Quantities such as $u_{BE1}$ carry a plus sign at one terminal and a minus sign at the other, which tells you which way "positive" points. The subscript order matches: $u_{BE}$ is the base terminal relative to the emitter.
4. **Devices are identified by a reference name and a type.** The handout's figures label transistors as $Q_1$ and $Q_2$, and give the part type, such as 2N3904 (an NPN bipolar transistor), 2N3906 (its PNP complement) and LF356 (a JFET-input op-amp).

### The transistor and op-amp symbols in the handout

The handout shows the **complementary-symmetry pair**: an NPN transistor $Q_1$ between the $+V_{CC}$ rail and the output, and a PNP transistor $Q_2$ between the output and the $-V_{CC}$ rail, with their bases tied together at the input and their emitters tied together at the load. The two transistors are distinguished by the direction of the arrow on the emitter: outward for NPN, inward for PNP.

An op-amp is drawn as a triangle with two inputs on the left and one output on the right. The inverting input is marked with a minus sign and the non-inverting with a plus sign. In the pin-numbered drawings of the handout, pin 2 is the inverting input, pin 3 the non-inverting input, pin 6 the output, pin 7 the positive supply and pin 4 the negative supply (this is the standard 8-pin op-amp pinout: the LM741 in the decibel handout and the LF356 in the component-symbols handout use the same numbering). The dual-supply drawings place $+15$ on pin 7 and $-15$ on pin 4.

<!-- visual:f1-2 -->

The figure collects the symbols used in the rest of this course and marks, for each one, the feature that identifies it: the emitter arrow, the curved plate of a polarised capacitor, the bar of a diode, the triangle's sign markings. When you meet an unfamiliar schematic, identify the supply rails first, then the signal path from left to right, then the feedback path.

### A worked look at crossover distortion

The handout's second schematic is not only a symbol lesson; it shows why the complementary pair needs care. The NPN transistor conducts only when the input is about 0.6 V above the output, and the PNP only when it is about 0.6 V below. Between $-0.6$ V and $+0.6$ V of input, neither transistor conducts, and the output stays near zero. This is called **crossover distortion** (a later chapter of the course analyses it properly; here we only measure how large it is).

> **Worked example 1.4: how much of a sine wave is lost?**
>
> A sine wave $v_{in} = V_p \sin\theta$ with $V_p = 1$ V drives the pair. The dead zone is $|v_{in}| < 0.6$ V. The sine is inside this zone when $|\sin\theta| < 0.6$, that is, for $\theta$ within $\arcsin 0.6 = 36.87^\circ$ of each zero crossing.
>
> Each cycle has two zero crossings (rising and falling), and each is flanked by a dead zone of total width $2 \times 36.87^\circ$. So the dead angle in one cycle is $4 \times 36.87^\circ = 147.5^\circ$, which is $147.5/360 = 0.410$ of the cycle. The output is essentially flat for 41 per cent of every period.
>
> For $V_p = 3$ V the same calculation gives $4\arcsin(0.6/3)/360^\circ = 4 \times 11.54^\circ/360^\circ = 0.128$, or 12.8 per cent. The bigger the signal, the smaller the fraction of the cycle that is damaged, which is why crossover distortion is worst on quiet passages.

The handout also shows the two remedies: bias the bases apart with diodes so the dead zone closes, or wrap the pair in an op-amp feedback loop so the op-amp drives the error away. Those remedies belong to the power-amplifier chapter.

## 1.5 Decibels: gain on a logarithmic ruler

### The real problem

Gains in an amplifier chain span huge ranges. A microphone preamplifier may multiply voltage by 1000, a filter may cut a signal to one-thousandth of its size, and a radio receiver must handle signals that differ by a factor of a million. Multiplying these ratios together by hand is tedious and the numbers do not fit on a linear graph. A logarithm turns a product into a sum and squeezes a million-to-one range into a scale of about 120 units. The course's handout, *The Decibel Unit of Measurement*, introduces the unit for exactly this reason.

### Definition, and why 10 for power but 20 for voltage

The original unit was the **bel**, named after Alexander Graham Bell and used in telephone work to compare powers. One-tenth of a bel, a *decibel* (dB), is the more convenient size. Power gain is defined by

$$
G_P\,[\text{dB}] = 10\log_{10}\frac{P_{out}}{P_{in}}.
$$

Here $P_{in}$ and $P_{out}$ are the powers at the input and output of the system, and $\log_{10}$ is the common (base-10) logarithm. A gain of 100 in power is $10\log_{10}100 = 20$ dB. (So the "about 120 units" above refers to a million-to-one *voltage* ratio, $20\log_{10}10^6 = 120$ dB; a million-to-one *power* ratio is 60 dB, for the reason explained next.)

Voltages are more often measured than powers, so we need a formula in terms of voltage. A resistance $R$ carrying RMS voltage $V$ dissipates $P = V^2/R$. Let the input voltage $V_{in}$ appear across a resistance $R_{in}$ and the output voltage $V_{out}$ across $R_{out}$. Then

$$
\frac{P_{out}}{P_{in}} = \frac{V_{out}^2/R_{out}}{V_{in}^2/R_{in}} = \left(\frac{V_{out}}{V_{in}}\right)^{2}\frac{R_{in}}{R_{out}} .
$$

If the two resistances are equal, the resistance factor is 1 and

$$
G_P = 10\log_{10}\left(\frac{V_{out}}{V_{in}}\right)^{2} = 20\log_{10}\frac{V_{out}}{V_{in}} .
$$

The step uses the logarithm rule $\log(x^2) = 2\log x$. That is the whole reason that the factor is 20 instead of 10 for voltage (and for current, by the same argument with $P = I^2R$). The factor 20 does *not* mean that voltage is somehow twice as important as power. It is the square in $P = V^2/R$.

The handout's example is an inverting op-amp stage with a 1 kΩ input resistor, a 10 kΩ feedback resistor and a 1 kΩ load. With $v_{in} = 0.2$ V RMS, $v_{out} = -2.0$ V RMS. The input power is dissipated in the 1 kΩ input resistor (the inverting pin is a virtual ground), so $P_{in} = 0.2^2/1000 = 40\ \mu$W, and the output power in the 1 kΩ load is $P_{out} = 2.0^2/1000 = 4$ mW. Then

$$
10\log_{10}\frac{4\ \text{mW}}{40\ \mu\text{W}} = 10\log_{10}100 = 20\ \text{dB}, \qquad 20\log_{10}\frac{2.0}{0.2} = 20\log_{10}10 = 20\ \text{dB}.
$$

The two formulas agree because the two resistances are both 1 kΩ. The sign of the voltage (the inversion) does not matter for a magnitude gain.

### When the resistances differ

If the input and output impedances are not equal, the voltage formula still gives a number you can use, but it is no longer the power gain. The handout states that the voltage dB is perfectly acceptable as a way to express voltage ratios without regard to power, as long as you remember that you cannot compute power gain from it.

> **Worked example 1.5: an 8 Ω speaker**
>
> A power amplifier has a voltage gain of 10 from an input resistance of 1 kΩ to an 8 Ω speaker load.
>
> Voltage gain in dB: $20\log_{10}10 = 20$ dB.
>
> Power gain: the resistance factor is $R_{in}/R_{out} = 1000/8 = 125$, so $P_{out}/P_{in} = 10^2 \times 125 = 12\,500$, and $10\log_{10}12\,500 = 40.97$ dB.
>
> The amplifier delivers 41 dB of power gain but only 20 dB of voltage gain. Calling either one "the gain in dB" without saying which is a mistake you will see in real data sheets.

### Rules of thumb worth memorising

Because a decibel is a logarithm, a few values let you estimate most others in your head. The exact values come from $20\log_{10}$ for voltage or current ratios and $10\log_{10}$ for power ratios:

| Ratio | Voltage (dB) | Power (dB) |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 6.02 | 3.01 |
| 10 | 20 | 10 |
| 100 | 40 | 20 |
| 0.5 | -6.02 | -3.01 |
| 0.7071 | -3.01 | -1.51 |
| 0.1 | -20 | -10 |

The handout states the rules in words: doubling a voltage (with impedances held constant) is +6 dB, halving it is -6 dB, doubling power is +3 dB, and halving power is -3 dB. Its audio illustration is worth repeating. If you replace a 100 W per channel amplifier with a 200 W one, the louder amplifier can play only 3 dB louder; to gain 10 dB you would need 1000 W per channel. The handout adds that the average power in music is far below the amplifier's peak capability, so the extra watts mainly buy headroom against clipping on loud peaks.

### The −3 dB point

The most-used number in the course is the **−3 dB point**, where power has dropped to half of its mid-band value. In voltage terms that is

$$
20\log_{10} x = -3.01 \quad\Longrightarrow\quad x = 10^{-3.01/20} = 0.7071 = \frac{1}{\sqrt 2}.
$$

The handout gives the same number: at −3 dB the voltage is 0.707 of the reference. It also defines *power bandwidth* of an audio amplifier as the span of frequencies between the low and high frequencies where power falls to −3 dB of its mid-frequency (usually 1 kHz) value, at constant distortion. Section 1.6 shows where the $1/\sqrt2$ comes from in a circuit.

### Decibels add; ratios multiply

To find the total gain of a chain of stages, multiply the gain *ratios*, or equivalently *add* the decibel values. The equivalence is $\log(ab) = \log a + \log b$.

> **Worked example 1.6: a three-stage chain**
>
> A preamplifier has a voltage gain of +12 dB, a tone filter has −3.5 dB, and a power driver has +26 dB, all with equal impedances at each interface. The total is $12 - 3.5 + 26 = 34.5$ dB.
>
> As a ratio: $10^{34.5/20} = 53.09$. Check by multiplying the stage ratios separately: $10^{12/20} = 3.981$, $10^{-3.5/20} = 0.6683$, $10^{26/20} = 19.95$, and $3.981 \times 0.6683 \times 19.95 = 53.08$. The two routes agree to rounding.

### Referenced decibels

An ordinary dB is a *ratio* and has no absolute size. To describe an actual level, engineers give the denominator a fixed reference. The handout lists the main ones; the reference value replaces $V_{in}$ or $P_{in}$:

| Unit | Reference | Typical use |
|---|---|---|
| dBV | 1 V RMS | routine voltage measurements |
| dBm | 1 mW into 50 Ω (0.224 V) or into 600 Ω (0.775 V) | radio-frequency (50 Ω) or audio (600 Ω) power |
| dBmV | 1 mV RMS | signal levels in cable systems |
| dBW | 1 W | audio power-amplifier output (into 8, 4 or 2 Ω) |
| dBf | 1 femtowatt ($10^{-15}$ W) | receiver sensitivity |
| dB SPL | 20 μPa, the threshold of hearing | sound-pressure level |

The two voltages quoted for dBm are the RMS voltages that dissipate 1 mW in the stated resistance: $V = \sqrt{PR}$. For 600 Ω, $\sqrt{0.001 \times 600} = 0.7746$ V; for 50 Ω, $\sqrt{0.001 \times 50} = 0.2236$ V. The handout also notes that in England the unit dBu means the 0.775 V reference with no regard to impedance or power.

> **Worked example 1.7: a level in dBm**
>
> A function generator gives 0.50 V RMS across a 600 Ω load. The power is $P = 0.5^2/600 = 0.4167$ mW. Relative to 1 mW the level is $10\log_{10}(0.4167/1) = -3.80$ dBm.
>
> Going the other way, −10 dBm into 50 Ω is a power of 0.1 mW, so $V = \sqrt{PR} = \sqrt{10^{-4} \times 50} = 0.0707$ V RMS.

<!-- visual:f1-3 -->

The figure draws the decibel scale as a ladder. One side marks voltage ratios and the other power ratios, and a dotted line joins equal decibel values. Notice that voltage ratios and power ratios are squares of each other, so the same dB value sits at a ratio $r$ on the voltage side and at $r^2$ on the power side.

### Decibels on a frequency-response plot

Frequency response is plotted on a semi-log graph: the horizontal axis is $\log_{10} f$ and the vertical axis is the gain in dB. The slope of a first-order roll-off is stated in two equivalent ways in the course handouts: −20 dB per decade or −6 dB per octave (or +20 and +6 for a rising edge). They are the same statement, because an octave is a factor of 2 in frequency and a decade a factor of 10, and a first-order response has magnitude $\propto 1/f$ far above its corner: $20\log_{10}2 = 6.02$ dB per octave, $20\log_{10}10 = 20$ dB per decade.

<!-- visual:i1-2 -->

The calculator lets you enter a voltage ratio with the two resistances, and shows that the voltage dB and the power dB agree only when the resistances are equal. Its second panel adds the gains of up to three stages. Try setting the output resistance to 8 Ω and watch the power gain separate from the voltage gain.

## 1.6 Impedance and admittance notation

### The real problem

A resistor obeys Ohm's law, $V = IR$. A capacitor or an inductor does not give a voltage proportional to the *present* current: a capacitor responds to the rate of change of voltage, an inductor to the rate of change of current. For sine waves there is a shortcut that keeps Ohm's law alive. The course's one-page *Impedance/Admittance Notation* handout packs it into a few lines, and the rest of the course uses it constantly.

### Definitions

Describe a sinusoid of angular frequency $\omega = 2\pi f$ by a complex number (a phasor). Let $j$ be the imaginary unit with $j^2 = -1$ (electrical engineers use $j$ because $i$ is current). For sinusoids at frequency $\omega$ the three ideal elements behave as though they had the **impedances**

$$
Z_R = R, \qquad Z_L = j\omega L, \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}.
$$

Here $R$ is in ohms, $L$ in henries and $C$ in farads. The handout writes these as $X_L = j\omega L$ and $X_C = 1/(j\omega C)$, including the $j$. Many textbooks reserve $X_L$ and $X_C$ for the real magnitudes $\omega L$ and $1/(\omega C)$, called **reactances**, and put the $j$ in front: that is the convention we adopt below. The handout's combined formula is then the same as ours:

$$
Z = R + j\omega L + \frac{1}{j\omega C} = R + j\left(\omega L - \frac{1}{\omega C}\right) = R + j\,(X_L - X_C),
$$

with $X_L = \omega L$ and $X_C = 1/(\omega C)$. The second form follows from $1/j = -j$. The real part of $Z$ is the **resistance** and the imaginary part is the **reactance**. Ohm's law generalises to $V = IZ$, where $V$ and $I$ are phasors.

**Admittance** is the reciprocal, $Y = 1/Z$, in siemens. Its real part is the **conductance** $G$ and its imaginary part the **susceptance** $B$:

$$
Y = G + jB, \qquad Y_R = \frac{1}{R}, \qquad Y_L = \frac{1}{j\omega L} = -\frac{j}{\omega L}, \qquad Y_C = j\omega C .
$$

For a single resistor, or a resistor in *parallel* with reactive elements, the conductance is simply $G = 1/R$. Be careful: this is not true in general. For a series impedance $Z = R + jX$, multiplying top and bottom by the conjugate gives $Y = 1/(R + jX) = (R - jX)/(R^2 + X^2)$, so $G = R/(R^2 + X^2)$, which equals $1/R$ only when $X = 0$.

The handout writes the parallel form as $Y = G + j[B_C - B_L]$. Its defining line sets $B_C = 1/X_C$ and $B_L = 1/X_L$ with its $j$-inclusive $X$'s; the formula is only consistent if you read $B_C = \omega C$ and $B_L = 1/(\omega L)$ as positive magnitudes, which is what we do. Why bother with a second notation? Because impedances add in *series* and admittances add in *parallel*. For two parallel elements $Y = Y_1 + Y_2$, which is much easier than $Z = Z_1Z_2/(Z_1+Z_2)$. The handout's parallel $RLC$ formula is exactly this:

$$
Y = \frac{1}{R} + \frac{1}{j\omega L} + j\omega C = G + j\left(\omega C - \frac{1}{\omega L}\right).
$$

### Magnitude and phase

A complex impedance $Z = R + jX$ has a magnitude and a phase angle:

$$
|Z| = \sqrt{R^2 + X^2}, \qquad \varphi = \arctan\frac{X}{R}.
$$

The arctangent formula is valid for $R > 0$, which covers every impedance in this chapter (a passive circuit never has negative resistance, and $R = 0$ gives $\varphi = \pm 90^\circ$). If $X > 0$ (inductive) the voltage leads the current by $\varphi$; if $X < 0$ (capacitive) it lags.

> **Worked example 1.8: a series RLC circuit at 1 kHz**
>
> Take $R = 100\ \Omega$, $L = 10$ mH and $C = 1\ \mu$F at $f = 1$ kHz, so $\omega = 2\pi \times 1000 = 6283.2$ rad/s.
>
> The inductive reactance is $X_L = \omega L = 6283.2 \times 0.010 = 62.83\ \Omega$.
>
> The capacitive reactance is $X_C = 1/(\omega C) = 1/(6283.2 \times 10^{-6}) = 159.15\ \Omega$.
>
> So $Z = 100 + j(62.83 - 159.15) = 100 - j96.32\ \Omega$.
>
> The magnitude is $|Z| = \sqrt{100^2 + 96.32^2} = 138.85\ \Omega$ and the phase is $\arctan(-96.32/100) = -43.9^\circ$. The circuit looks capacitive at 1 kHz: the current leads the voltage.
>
> Sanity check: at a very high frequency $X_L \gg X_C$ and the circuit turns inductive; at the frequency where $X_L = X_C$, which is $f_0 = 1/(2\pi\sqrt{LC}) = 1592$ Hz here, the reactances cancel and $Z = R$. Since 1 kHz is below 1592 Hz, the capacitive sign is right.

<!-- visual:f1-4 -->

The figure draws the impedance plane, with resistance on the horizontal axis and reactance on the vertical axis. Each element is a vector: $R$ lies on the positive real axis, $j\omega L$ on the positive imaginary axis, and $1/(j\omega C)$ on the negative imaginary axis. The drawing in the handout shows the case $Z = R + jR$, whose vector has length $\sqrt2\,R$ at 45°. Notice how adding a series inductor or capacitor moves the tip of the vector vertically (up or down), whereas changing $R$ moves it horizontally.

### Where $1/\sqrt2$ comes from

The handout asks, "Where does the $\sqrt 2$ or $1/\sqrt2$ come from in −3 dB point calculations?" Answer it with the notation above. Take the RC low-pass filter of Chapter 2: a resistor $R$ in series with the input and a capacitor $C$ to ground, output across the capacitor. The two impedances form a voltage divider:

$$
\frac{V_{out}}{V_{in}} = \frac{1/(j\omega C)}{R + 1/(j\omega C)} = \frac{1}{1 + j\omega RC}.
$$

(Multiply numerator and denominator by $j\omega C$.) The magnitude is $1/\sqrt{1 + (\omega RC)^2}$. At the corner $\omega_c = 1/(RC)$ the reactance of the capacitor equals $R$, the denominator is $1 + j$, and its magnitude is $\sqrt{1^2 + 1^2} = \sqrt2$. So the gain is $1/\sqrt2 = 0.7071$, which is −3.01 dB, and the phase is $-\arctan 1 = -45^\circ$. The $\sqrt 2$ is simply the length of the diagonal of a unit square, which is exactly what the 45° vector in the handout's drawing shows.

> **Worked example 1.9: corner frequency and roll-off**
>
> With $R = 10\ \text{k}\Omega$ and $C = 10$ nF, $RC = 10^{4} \times 10^{-8} = 10^{-4}$ s, so the corner is $f_c = 1/(2\pi RC) = 1591.5$ Hz.
>
> One decade above the corner, at 15.915 kHz, $\omega RC = 10$ and $|V_{out}/V_{in}| = 1/\sqrt{101} = 0.0995$, which is $-20.04$ dB. One decade costs about 20 dB, matching the slope of −20 dB per decade.

### A parallel example

> **Worked example 1.10: parallel RC, in admittance**
>
> $R = 1\ \text{k}\Omega$ and $C = 100$ nF in parallel at $f = 1591.55$ Hz, so $\omega C = 2\pi \times 1591.55 \times 10^{-7} = 1.0000 \times 10^{-3}$ S.
>
> $Y = G + jB = 10^{-3} + j\,10^{-3}$ S. The impedance is $Z = 1/Y = \dfrac{1}{10^{-3}(1 + j)} = 500(1 - j)\ \Omega$, with magnitude $707.1\ \Omega$ and phase $-45^\circ$.
>
> The parallel combination has a smaller impedance magnitude than the 1 kΩ resistor alone. For a resistor in parallel with a *single* reactance this must happen: $|Y| = \sqrt{G^2 + B^2} \ge G$, so $|Z| = 1/|Y| \le 1/G = R$. Do not generalise it to every parallel circuit, though. An inductor and a capacitor in parallel have admittances of opposite sign, $B = \omega C - 1/(\omega L)$, which cancel near resonance. There the ideal $LC$ pair has an impedance much *larger* than either element alone (at exact resonance $B = 0$ and the pair looks like an open circuit); the tuned circuits of Chapter 2 rely on this.

## 1.7 Source resistance: why a battery is not an ideal voltage source

### The real problem

Connect a fresh 9 V battery to a 1 kΩ load and the meter reads nearly 9 V. Connect an old battery, which still reads 9.6 V with nothing attached, to the same load and the voltage collapses to 2.4 V. The no-load voltage said nothing about how usable the battery was. The course's *Battery Source Resistance* handout makes the point with two real batteries, and the quantity that distinguishes them is the **source resistance** (or internal resistance).

### The model

Replace the battery by an ideal voltage source of $E$ volts in series with a resistance $R_s$. Connect a load $R_L$. The same current flows through both resistances, so by Ohm's law

$$
I = \frac{E}{R_s + R_L}, \qquad V_L = IR_L = E\,\frac{R_L}{R_s + R_L} .
$$

The source resistance and the load form a voltage divider. With no load ($R_L \to \infty$), $V_L \to E$: the **open-circuit voltage** is $E$. Shorting the terminals ($R_L = 0$) would give the **short-circuit current** $I_{sc} = E/R_s$, but you should not do this to a real supply (the next example shows why).

This series model is the *Thévenin equivalent* of a source (a standard circuit-analysis result, assumed here). It is a model, not a physical fact: the two batteries in Example 1.11 show that the internal resistance of a real battery changes enormously as it ages, and it also depends on load and temperature.

### Measuring $R_s$ with a load

You can find $R_s$ by measuring $V_{oc}$ (the open-circuit voltage, which equals $E$) and then the loaded voltage $V_L$ with a known $R_L$. Solve the divider for $R_s$:

$$
V_L = E\frac{R_L}{R_s + R_L} \ \Longrightarrow\ V_L R_s + V_L R_L = E R_L \ \Longrightarrow\ R_s = R_L\,\frac{E - V_L}{V_L} = R_L\left(\frac{E}{V_L} - 1\right).
$$

The middle step multiplies both sides by $R_s + R_L$; the last rearranges. The handout's second form is the same thing: the current is $I = V_L/R_L$, and $R_s = (E - V_L)/I$ is the lost voltage divided by the current that lost it.

> **Worked example 1.11: two 9 V batteries**
>
> The handout compares a failed battery and a fresh one, each measured with a 1 kΩ resistor.
>
> *Failed:* $E = 9.58$ V open-circuit, and $V_L = 2.4$ V with the load. The current is $2.4\ \text{V}/1\ \text{k}\Omega = 2.4$ mA. Then $R_s = 1000\,(9.58/2.4 - 1) = 2992\ \Omega \approx 3\ \text{k}\Omega$, and $I_{sc} = 9.58/2992 = 3.2$ mA.
>
> *Fresh:* $E = 9.28$ V, $V_L = 9.20$ V. The current is 9.2 mA, and $R_s = 1000\,(9.28/9.20 - 1) = 8.70\ \Omega$, so $I_{sc} = 9.28/8.70 = 1.07$ A.
>
> The two batteries read about the same open-circuit voltage; their source resistances differ by a factor of 340. The failed battery is a 9.6 V source behind 3 kΩ, which is a useless supply for anything drawing more than a few milliamps. The fresh battery could deliver about an amp into a short, which would heat the battery and the wires; never short-circuit a battery to measure it.

### Measurement uncertainty: why a big load is a poor probe

The fresh battery example hides a trap. The formula subtracts two nearly equal numbers, $E - V_L = 9.28 - 9.20 = 0.08$ V, and small errors in either reading are magnified. Suppose each voltage reading is uncertain by ±0.01 V (a modest 3½-digit meter error in the last digit). Then:

- worst-case high: $E = 9.29$, $V_L = 9.19$, difference 0.10 V, and $R_s = 1000 \times 0.10/9.19 = 10.9\ \Omega$;
- worst-case low: $E = 9.27$, $V_L = 9.21$, difference 0.06 V, and $R_s = 1000 \times 0.06/9.21 = 6.5\ \Omega$.

So $R_s$ could be anywhere between 6.5 and 10.9 Ω, a swing of about ±25 per cent around 8.7, from a 0.1 per cent reading error. The remedy is to choose a load comparable to $R_s$. With a 10 Ω load the loaded voltage is $9.28 \times 10/18.7 = 4.96$ V, a drop of 4.3 V, which is easily measured. The price is power: $4.96^2/10 = 2.46$ W in a resistor, so you need a power resistor rated for at least 5 W, and you should make the measurement quickly.

A different measurement caution is the meter itself. The multimeter is a load too; a meter with an input resistance of the order of 10 MΩ (check your meter's data sheet, since this number is typical rather than universal) disturbs a 3 kΩ source by only $3\ \text{k}\Omega/10\ \text{M}\Omega = 0.03$ per cent, but it disturbs a megohm source heavily (Section 1.9).

<!-- visual:i1-1 -->

The interactive draws the loaded source. You can choose $E$, $R_s$ and $R_L$, or press one of the two battery presets. It plots the load voltage against the load current (a straight line whose intercepts are $E$ and $I_{sc}$), marks the operating point, and shows the power delivered to the load. Drag $R_L$ toward zero and notice that the load voltage collapses while the load current saturates at $I_{sc}$.

## 1.8 Maximum power transfer

### The real problem

If you must deliver power from a given source to a load, which load resistance should you choose? A very small $R_L$ gives a large current but almost no voltage across the load, and a very large $R_L$ gives nearly full voltage but almost no current. Either way $P = VI$ is small. Somewhere in between there should be a best value. The course's handout *Maximum Power Transfer in a Circuit* (by Eric Hiob) shows that this value is $R_L = R_s$.

### Theorem

> **Theorem 1.1 (maximum power transfer)**
>
> A source of voltage $E$ with series resistance $R_s > 0$ delivers power to a load resistance $R_L > 0$. The load power is largest when $R_L = R_s$, and its maximum value is $P_{max} = E^2/(4R_s)$.

**Proof (by calculus, the handout's method).** The load current is $I = E/(R_s + R)$ (we write $R$ for the variable $R_L$), so the load power is

$$
P(R) = I^2R = \frac{E^2 R}{(R + R_s)^2}.
$$

As $R \to 0$, $P \to 0$. As $R \to \infty$, $P \approx E^2/R \to 0$. $P$ is positive for every $R > 0$, so we expect a maximum somewhere in between; the sign of the derivative will prove it and locate it. Differentiate with the quotient rule:

$$
\frac{dP}{dR} = E^2\,\frac{(R + R_s)^2 - R\cdot 2(R + R_s)}{(R + R_s)^4} = E^2\,\frac{(R + R_s) - 2R}{(R + R_s)^3} = E^2\,\frac{R_s - R}{(R + R_s)^3}.
$$

The denominator is positive. The numerator is positive for $R < R_s$, zero at $R = R_s$, and negative for $R > R_s$. So $P$ rises up to $R_s$ and falls afterwards, and the single stationary point $R = R_s$ is the maximum. There, $P_{max} = E^2R_s/(2R_s)^2 = E^2/(4R_s)$. ∎

**Proof without calculus.** Use the identity $(R + R_s)^2 = (R - R_s)^2 + 4RR_s$ (expand both sides). Then

$$
P = \frac{E^2R}{(R - R_s)^2 + 4RR_s} = \frac{E^2}{\dfrac{(R - R_s)^2}{R} + 4R_s}.
$$

The term $(R - R_s)^2/R$ is never negative and is zero only when $R = R_s$. So the denominator is at least $4R_s$, and $P \le E^2/(4R_s)$ with equality exactly when $R = R_s$. ∎

### How sharp is the maximum?

Write $R = kR_s$ with $k > 0$. Then $P/P_{max} = 4k/(1 + k)^2$. This ratio is the same for $k$ and $1/k$, so the curve is symmetric when plotted against $\ln R$. A mismatch by a factor of 2 (either $k = 2$ or $k = 1/2$) gives $8/9 = 0.889$, a loss of only 11 per cent. A mismatch by a factor of 10 gives $40/121 = 0.33$.

The efficiency, the fraction of the total power that reaches the load, is $\eta = R/(R + R_s)$, which is exactly 50 per cent at the match: half of the power is wasted in the source. Maximum *power* is not maximum *efficiency*.

> **Worked example 1.12: the fresh battery**
>
> Use $E = 9.28$ V and $R_s = 8.70\ \Omega$ from Example 1.11. Then $P_{max} = 9.28^2/(4 \times 8.70) = 86.12/34.8 = 2.475$ W, at $R_L = 8.70\ \Omega$, with half of it (2.475 W) heating the battery.
>
> At $R_L = 4.35\ \Omega$ ($k = 0.5$): $P = 86.12 \times 4.35/(13.05)^2 = 2.200$ W. At $R_L = 17.4\ \Omega$ ($k = 2$): $P = 86.12 \times 17.4/(26.1)^2 = 2.200$ W. Both are $8/9$ of $P_{max}$.
>
> With the handout's 1 kΩ load, $P = 9.2002^2/1000 = 84.6$ mW, a mere 3.4 per cent of the maximum, but with 99.1 per cent efficiency.

### When to match, and when not to

The handout lists applications of matching: sending telecommunications signals over long cables, where source-equals-load matching prevents standing waves and loss; the front end of a radio receiver, where matching the antenna and the first amplifier stage keeps the signal strong relative to noise; and extracting the most power from a photovoltaic array. It also mentions a figure (not reproduced in the OCW copy, for copyright reasons) from a reference book on impedance.

But matching is a design *choice*, not a law. An audio amplifier feeding a loudspeaker is deliberately made with an output resistance much *smaller* than the speaker's, so most of the voltage appears across the speaker and the amplifier stays efficient. A voltmeter is the opposite case: it should have a very high input resistance so that it takes almost no power from the circuit (Section 1.9). Use matching when the *power* is what you are trying to deliver, and low-source, high-load "bridging" when the *voltage* is what matters.

The theorem also assumes the linear model of Section 1.7, a fixed $E$ and $R_s$, and a purely resistive load. With reactive sources the matching condition becomes $Z_L = Z_s^{\ast}$ (the complex conjugate), which this course does not require you to prove.

## 1.9 The oscilloscope, function generator and multimeter

### The real problem

You meet three instruments on the first day: the oscilloscope (voltage against time), the function generator (a source of test waveforms) and the digital multimeter, DMM (a number). All three are circuits with their own resistances and capacitances. If you forget that, the display shows the behaviour of *circuit plus instrument*. The course's handouts include a one-page warning on scope probes, several notes on the function generator and the DMM, and a remark in the problem-set solutions about the scope's ground lead.

### The 10X probe as a compensated divider

The handout's figure shows a 10X probe: a 9 MΩ resistor in series with the probe tip, feeding the scope input, which is modelled as 1 MΩ in parallel with 20 pF. A 10 V peak-to-peak signal at the tip becomes 1 V peak-to-peak at the input. The probe also contains a small adjustable capacitor $C_x$ across the 9 MΩ resistor, and the handout shows it as "x pF".

The divider ratio at low frequency is

$$
\frac{1\ \text{M}\Omega}{9\ \text{M}\Omega + 1\ \text{M}\Omega} = \frac{1}{10}.
$$

At high frequency the capacitors matter. Call the upper arm $Z_1 = R_1 \parallel C_1$ (with $R_1 = 9$ MΩ and $C_1 = C_x$) and the lower arm $Z_2 = R_2 \parallel C_2$ (with $R_2 = 1$ MΩ and $C_2 = 20$ pF). Each arm is a resistor in parallel with a capacitor, so $Z = R/(1 + j\omega RC)$. The divider is

$$
\frac{V_{out}}{V_{in}} = \frac{Z_2}{Z_1 + Z_2} = \frac{R_2(1 + j\omega R_1C_1)}{R_1(1 + j\omega R_2C_2) + R_2(1 + j\omega R_1C_1)}.
$$

(Multiply top and bottom by $(1 + j\omega R_1C_1)(1 + j\omega R_2C_2)$ and cancel.) Now suppose the time constants match, $R_1C_1 = R_2C_2 = \tau$. The numerator is $R_2(1 + j\omega\tau)$ and the denominator is $R_1(1 + j\omega\tau) + R_2(1 + j\omega\tau) = (R_1 + R_2)(1 + j\omega\tau)$. The common factor cancels, and

$$
\frac{V_{out}}{V_{in}} = \frac{R_2}{R_1 + R_2} = 0.1 \quad\text{at every frequency.}
$$

So the condition for a flat 10X divider is

$$
R_1C_1 = R_2C_2 \quad\Longrightarrow\quad C_x = \frac{R_2C_2}{R_1} = \frac{1\ \text{M}\Omega \times 20\ \text{pF}}{9\ \text{M}\Omega} = 2.22\ \text{pF}.
$$

(The real probe also has cable capacitance, which the handout ignores; we follow the handout's simplified model.)

If $C_x$ is wrong, the divider ratio depends on frequency. At very low frequency the capacitors carry no current and the ratio is 0.1. At very high frequency the resistors are bypassed and the ratio is the capacitive divider $C_x/(C_x + C_2)$. For a sharp square-wave edge, the high-frequency ratio sets the height of the first jump and the low-frequency ratio sets the final level. Three cases:

| $C_x$ | Edge ratio $C_x/(C_x + 20\ \text{pF})$ | Final ratio | Display |
|---|---|---|---|
| 1 pF | 0.0476 | 0.1 | rounded, too slow (undercompensated) |
| 2.22 pF | 0.1000 | 0.1 | square (correct) |
| 4 pF | 0.1667 | 0.1 | overshoot, spiky (overcompensated) |

<!-- visual:f1-5 -->

The figure plots the three square-wave responses. The step is the same; only the trimmer $C_x$ changes. The handout's procedure follows from it. Touch the probe tip to the scope's own calibration terminal (a 5 V square wave, labelled "Probe Comp"), set the sweep so that two or three cycles show, and gently turn the adjustment screw on the probe (with a non-metallic or plastic-handled screwdriver) until the top and corners of the wave look square. The handout's warning is blunt: without compensation your scope voltages will not agree with the function generator's.

### Probe loading

A 10X probe also presents a better load than a bare cable. The series combination of $C_x$ and the scope's 20 pF is

$$
C_{in} = \frac{2.22 \times 20}{2.22 + 20} = 2.0\ \text{pF},
$$

and its resistance is 10 MΩ. The bare scope input is 1 MΩ and 20 pF. With a 10 kΩ source, the low-pass corner formed by the source resistance and the input capacitance is

$$
f_c = \frac{1}{2\pi RC} = \frac{1}{2\pi \times 10^{4} \times 20\times 10^{-12}} = 796\ \text{kHz}
$$

for the bare input, and with the 10X probe, $1/(2\pi \times 10^{4} \times 2.0\times 10^{-12}) = 7.96$ MHz. The 10X probe costs a factor of ten in signal amplitude but buys a factor of ten in bandwidth with a high-impedance source. (Cable capacitance is neglected here as it is in the handout, and real probes are slower than this simplified number.)

### The ground lead is a real wire

The Problem Set 1 solutions make a point that, they say, far too many students miss: the probe's ground clip is connected to *earth ground*. Any circuit point you clip it to is tied to earth. If that point is one terminal of a differentially driven speaker (neither terminal of which is at ground), the clip shorts it to ground and a large current flows through the output device; the solution warns that the FET will likely be destroyed again and again. Some function generators, some multimeters and many power supplies also have a grounded terminal, and they see the scope's ground lead as a short to it.

The solution's remedies: to see a floating (differential) voltage, measure with *two* probes and use the scope's subtract function, each probe's signal tip on one terminal and both ground clips on true circuit ground, or buy a differential probe, whose two inputs float.

### The function generator

The lab generator has a source resistance of 50 Ω (the Laboratory No. 1 handout states this in a note, where the 50 Ω source resistance and two 10 Ω resistors in parallel form a voltage divider). Its front-panel readout is calibrated for a particular load. The handout states that the generator is accurate only for a 50 Ω load when set to the "50 Ω" setting, and only for loads larger than 1 kΩ when set to "High Z". Why? A source of resistance $R_s$ driving a load $R_L$ gives $V_L = E R_L/(R_s + R_L)$ (Section 1.7).

> **Worked example 1.13: how wrong is the readout?**
>
> A generator in "High Z" mode shows 2.00 V peak-to-peak. That number assumes no load. If the real load is 50 Ω, the source resistance (50 Ω) and the load form a divider, so $V_L = 2.00 \times 50/(50 + 50) = 1.00$ V peak-to-peak.
>
> A 1 kΩ load gives $2.00 \times 1000/1050 = 1.905$ V, an error of 4.8 per cent; a 100 kΩ load gives an error of 0.05 per cent. That is why the handout's threshold of "loads larger than 1 kΩ" means *approximately* correct, not exact.
>
> The handout's advice for any circuit with a divider in front is to measure $V_{in}$ with the scope, not to trust the generator's display.

### Units that must be converted

The handout has a note you should copy into your notebook: the DMM reads AC voltage in *RMS* volts, while the scope reads *peak-to-peak* volts. To compare them, convert. For a sine wave, the peak amplitude is $V_p$, the peak-to-peak is $2V_p$ and the RMS is $V_p/\sqrt2$, so $V_{p-p} = 2\sqrt2\,V_{RMS} = 2.83\,V_{RMS}$. Thus 1.00 V RMS on the DMM is 2.83 V peak-to-peak on the scope. The generator can be set to display either. (The conversion is for sine waves only; a square or triangle wave has a different ratio, and many meters are calibrated for sine waves, so check your meter's data sheet.)

### The multimeter as a load

An ideal voltmeter has infinite input resistance. A real DMM has a finite input resistance; 10 MΩ is a common value, but that number is typical, not universal, so read your meter's specification.

> **Worked example 1.14: the meter changes the divider**
>
> A divider of two 1 MΩ resistors is driven by 10 V. The open-circuit midpoint is 5.00 V. Connect a meter with 10 MΩ input resistance across the lower resistor. The two resistances in parallel are $1 \times 10/(1 + 10) = 0.909$ MΩ, so the midpoint becomes $V = 10 \times 0.909/(1 + 0.909) = 4.76$ V, a 4.8 per cent error, about as large as a resistor tolerance. With 10 kΩ resistors the error would be about 100 times smaller (0.05 per cent).
>
> The general rule comes from the Thévenin view of Section 1.7. Seen from the meter, the node has an open-circuit voltage $V_{oc}$ and a source resistance $R_{th}$; for this divider $R_{th} = 1\ \text{M}\Omega \parallel 1\ \text{M}\Omega = 0.5$ MΩ. The meter $R_m$ and $R_{th}$ form a divider, so the reading is $V_{oc}R_m/(R_{th} + R_m)$ and the relative error is $R_{th}/(R_{th} + R_m)$. Here $0.5/(0.5 + 10) = 4.8$ per cent, as found. So the meter's resistance should be at least 100 times the *Thévenin resistance at the measurement point* (not the largest resistor nearby) if you want an error of about 1 per cent.

## 1.10 The curve tracer and the lab kit

### Tektronix 575 step-zero adjustment

The curve tracer draws the collector current of a transistor against its collector voltage for a family of steps of base current. Its accuracy depends on one control, the *step zero*, which sets where the "zero base current" trace appears. The handout explains how to adjust it. The steps, in summary (the handout has the exact knob names and the values for this example):

1. Zero the displays. With no device connected and the PEAK VOLTS control fully counter-clockwise, use the calibration switches to position the dot in the lower-left corner of the graticule for NPN devices (upper-right for PNP).
2. Insert an NPN device. Set the vertical gain to 0.5 mA/div, the horizontal to 2 V/div, the base-current step to 0.005 mA/step, the mode to "Repetitive", and the STEP ZERO control fully clockwise.
3. Set the steps-per-family control fully counter-clockwise for 4 steps per family. You see *five* traces: the $I_B = 0$ trace and the four at 0.005, 0.010, 0.015 and 0.020 mA.
4. Increase the step to 0.01 mA/step so that the upper traces leave the screen and the zero trace is easy to see.
5. Hold the ZERO CURRENT switch and note where the zero trace falls. Release it and turn STEP ZERO counter-clockwise until the zero trace *just* reaches the bottom line of the graticule, $I_C = 0$. The handout capitalises its warning: do not turn the knob any further. Beyond that point the zero trace stops at the bottom but the other traces keep moving down, and the calibration is lost.
6. The adjustment need not be repeated unless you change to a PNP device or someone else misadjusts it.
7. For a JFET, put a 1000 Ω resistor across the base-emitter terminals so that the base step current becomes a gate voltage step (1 mA through 1 kΩ is 1 V), and use the ZERO VOLTS switch for the calibration.

Why does this matter? The readings you take from the curves are of the form $\beta = \Delta I_C/\Delta I_B$ or $I_C$ at a stated step number $n$, where the tracer *assumes* that step $n$ has base current $nI_{step}$. With the suggested setting, a device with $\beta = 100$ gives a collector-current spacing of $100 \times 0.005\ \text{mA} = 0.5$ mA between traces, exactly one division at 0.5 mA/div. If the zero trace is not really at $I_B = 0$, every step is mis-labelled.

> **Worked example 1.15: a step-zero error (illustrative numbers)**
>
> Suppose the zero step is set wrongly so that each trace really carries 0.001 mA *less* base current than its label. Step 1 is labelled 0.005 mA but is really 0.004 mA. A device whose true gain is $\beta = 100$ gives $I_C = 0.40$ mA on that trace. A reader using the label computes $\beta_{dc} = 0.40/0.005 = 80$, a 20 per cent error; using the true base current gives $0.40/0.004 = 100$. Differences between neighbouring traces, $\Delta I_C/\Delta I_B$, are unaffected by the offset, but the absolute ratio is not, and the error is worst on the first steps.

### Lab-kit warnings

The kit handout is short, and every item is the consequence of a number.

| Caution | The physics behind it |
|---|---|
| Do not connect voltages to the function generator outputs or to the supply terminals | These outputs are low-resistance sources; an external voltage forces large currents through them |
| The variable ±15 V supply is limited to 500 mA; the fixed ±12 V supply gives 1 A before limiting | Maximum power per rail is the voltage times the limit: $15 \times 0.5 = 7.5$ W against $12 \times 1 = 12$ W. The lab-5 power amplifier needs the larger |
| Do not put the full ±15 V (30 V) across the built-in 1 kΩ potentiometer | $P = V^2/R = 900$ mW, but the pot is rated 500 mW (Section 1.3) |
| Do not overdrive the small speaker | The power amplifier can deliver far more power than a small speaker cone can dissipate |
| Use the benchtop function generator in the lab | The kit's generator is for use in your room |

The handout also tells you to keep the kit in your locker when not in use, not to remove the fastenings in the lid, and not to scratch the wooden case. It states that you are responsible for the kit and its contents, with liability up to its replacement cost. The handout quotes a figure of US$3500 for 2007; treat it as a historical record of what a kit costs, not a current figure.

> **Key idea: a rating is a number you must calculate**
>
> Before you connect a supply to anything in the kit, compute the worst-case power (voltage squared over resistance, or voltage times the current limit) and compare it with the rating of the part. The warnings are the same advice, applied to the kit.

## 1.11 Disciplined measurement and reporting

Three habits turn a good measurement into a good report.

### Predict with a tolerance band

Every calculated value has an uncertainty from the parts. For a divider with nominal 10 kΩ resistors, both 5 per cent, the worst case for the ratio $V_{out}/V_{in} = R_2/(R_1 + R_2)$ arises when $R_2$ is at its low limit and $R_1$ at its high limit, or the reverse:

$$
\frac{9.5}{9.5 + 10.5} = 0.475, \qquad \frac{10.5}{10.5 + 9.5} = 0.525 .
$$

So with a 10.0 V input the output lies between 4.75 V and 5.25 V, even though the nominal value is 5.00 V. Note that the band is ±5 per cent of the ratio, not ±10 per cent, because $R_2$ appears in both the numerator and the denominator, so part of its error cancels. This halving is special to a divider with equal resistors. For a 10:1 divider ($R_1 = 9$ kΩ, $R_2 = 1$ kΩ, ratio 0.1) the same worst case gives $1.05/(1.05 + 8.55) = 0.1094$ and $0.95/(0.95 + 9.45) = 0.0913$, a band of about ±9 per cent; when $R_1 \gg R_2$ the ratio is close to $R_2/R_1$ and the two tolerances nearly add. A reading of 5.10 V agrees with the prediction. A reading of 5.40 V does not, and suggests a wiring error, a wrong value, or a loading effect worth finding.

### Quote only meaningful digits

If the prediction is uncertain to ±5 per cent, a result written as "5.103 V" claims a precision of about 1 mV, some 250 times finer than the ±0.25 V band supports. The course guidelines say the same thing in their own way: they do not want answers to the fifth decimal place. Write two or three significant figures, and always write the unit and the reference (RMS, peak, or peak-to-peak; dBV or dBm).

### Write what the reader needs

The guidelines ask you to consider the audience, to label axes and waveform extremes, and to give a reason with every answer. Combine this with the record of Section 1.2: prediction with band, measurement with conditions, difference with cause. If the difference exceeds the band, say what you checked: the instrument loading (Section 1.9), the source resistance of the supply (Section 1.7), or whether the parts are within rating (Section 1.3).

## 1.12 Exercises

1. **(Concept)** The E24 series has 24 values per decade with nominal ratio $10^{1/24}$. (a) Compute the ratio and check that 24 steps of it make a factor of 10. (b) Explain why the series is spaced by ratio and not by a constant step. (c) A manufacturer wants a series with about ±20 per cent parts. How many values per decade would you expect, and why?
2. **(Computation)** Find the closest E24 value (by ratio) to each of 2.55 kΩ, 560 Ω and 13.7 kΩ, and the percentage error of each choice. For 2.55 kΩ, explain why the absolute distance cannot decide.
3. **(Computation)** Find an exact series combination of two E24 resistors that makes 1.90 kΩ, and a parallel pair of E24 values that comes within 0.1 per cent of 3.05 kΩ.
4. **(Computation)** (a) A voltage gain of 350 is how many dB? (b) A voltage ratio of −26 dB is what number? (c) An amplifier's output power rises from 40 mW to 5 W; what is the gain in dB? (d) A filter halves the voltage; what is its loss in dB?
5. **(Computation)** Three stages have voltage gains of 12 dB, −3.5 dB and 26 dB. Find the total gain in dB and as a ratio, and verify by multiplying the three ratios.
6. **(Concept)** An amplifier has a voltage gain of 20 (from an input resistance of 1 kΩ to an 8 Ω load). Compare the gain in dB computed from the voltage ratio with the power gain in dB. Which one tells you about the power supply requirements?
7. **(Computation)** (a) What is 1.20 V RMS into 600 Ω in dBm? (b) What RMS voltage is −10 dBm into 50 Ω?
8. **(Computation)** A series circuit has $R = 47\ \Omega$, $L = 4.7$ mH and $C = 2.2\ \mu$F at 2 kHz. Find $X_L$, $X_C$, $Z$, $|Z|$ and the phase, and the resonant frequency.
9. **(Computation)** A parallel circuit has $R = 2.2\ \text{k}\Omega$ and $C = 47$ nF at 1.5 kHz. Find $Y$, $|Y|$, $Z$ and its phase, and the frequency where the phase is exactly −45°.
10. **(Proof)** Show that for the RC low-pass filter, $|V_{out}/V_{in}| = 1/\sqrt{1 + (\omega RC)^2}$, and that the corner frequency where the gain is −3.01 dB is $f_c = 1/(2\pi RC)$. Compute $f_c$ for $R = 4.7$ kΩ and $C = 33$ nF.
11. **(Computation)** A bench supply reads 12.6 V with no load and 11.9 V with a 22 Ω load. Find its source resistance and its short-circuit current.
12. **(Application)** A 9.00 V battery is measured with a 510 Ω load and the meter reads 8.70 V (adapted from Problem Set 1). Find the source resistance. Then suppose each reading can be wrong by ±0.01 V. What range of source resistance is possible, and what does this tell you about the choice of load?
13. **(Proof)** Show that a source $E$, $R_s$ delivers $P/P_{max} = 4k/(1 + k)^2$ to a load $R = kR_s$, and show that the load power at $k$ and at $1/k$ are equal. Evaluate for $k = 3$.
14. **(Application)** A sensor is modelled by $E = 6.0$ V and $R_s = 50\ \Omega$. Find the maximum power that it can deliver, the power into a 500 Ω load, and the efficiency in each case.
15. **(Application)** A probe has a 9 MΩ resistor, and the scope input is 1 MΩ in parallel with 15 pF. Find the compensation capacitance. If the trimmer is set to 3 pF, what are the edge and final ratios, and is the probe under- or overcompensated?
16. **(Application)** The 1 kΩ pot has a rating of 500 mW. (a) What is the largest voltage that can be applied across it? (b) What is the smallest resistance that can take 30 V? (c) A 10 kΩ pot with the same rating at 30 V: is it safe?
17. **(Application)** A complementary output stage has a ±0.6 V dead zone. For a sine wave of 2.0 V peak, what fraction of each cycle is in the dead zone?
18. **(Concept)** A student reports: "The low-pass filter works, the output at the corner is about 70 per cent." Rewrite this as a report answer that follows the guidelines of Section 1.2, using $R = 4.7$ kΩ, $C = 33$ nF and a measured output of 0.69 of the input.

### Solutions

> **Solution 1.1**
>
> (a) $10^{1/24} = e^{\ln 10/24} = e^{0.09594} = 1.1007$. Then $(10^{1/24})^{24} = 10^{24/24} = 10$, as required by the definition $r^N = 10$.
>
> (b) Tolerance is relative: a 5 per cent band around $x$ is $0.05x$ wide, which grows with $x$. A constant step would have spacing that is a large fraction of a small value and a tiny fraction of a large value. Equal ratios mean the bands overlap by about the same fraction at every value.
>
> (c) Adjacent ±20 per cent bands just touch when $1.2\,a = 0.8\,b$, a neighbour ratio of $b/a = 1.2/0.8 = 1.5$. With $N$ values per decade, $10^{1/N} = 1.5$ gives $N = 1/\log_{10}1.5 = 5.7$, so about 6 values per decade: the E6 series (ratio $10^{1/6} = 1.468$, slightly below 1.5, so the bands just overlap).

> **Solution 1.2**
>
> 2.55 kΩ: neighbours are 2.4 kΩ and 2.7 kΩ. Each is 0.15 kΩ away, so the absolute distance is a tie. Ratios: $2.55/2.4 = 1.0625$ and $2.7/2.55 = 1.0588$. So 2.7 kΩ is closer, with error $2.7/2.55 - 1 = +5.9$ per cent.
>
> 560 Ω is itself an E24 value (5.6 × 100), so the error is 0.
>
> 13.7 kΩ: neighbours are 13 kΩ and 15 kΩ. $13.7/13 = 1.0538$ and $15/13.7 = 1.0949$. So 13 kΩ, with error $13/13.7 - 1 = -5.1$ per cent. Note that this already exceeds the 5 per cent tolerance, so a single E24 part is a poor choice here and a series or parallel combination would be better (Example 1.3).

> **Solution 1.3**
>
> Series: $1.9 = 1.8 + 0.1$, so 1.8 kΩ + 100 Ω = 1.90 kΩ exactly. Both are E24 values (1.8 and 1.0).
>
> Parallel: the pair 3.6 kΩ and 20 kΩ gives $\dfrac{3.6 \times 20}{23.6} = 3.0508$ kΩ, which is $+0.03$ per cent from 3.05 kΩ.
>
> Caution: the nominal match does not improve the tolerance of the parts (each is still ±5 per cent).

> **Solution 1.4**
>
> (a) $20\log_{10}350 = 20 \times 2.5441 = 50.88$ dB.
>
> (b) $10^{-26/20} = 10^{-1.3} = 0.0501$.
>
> (c) $10\log_{10}(5/0.040) = 10\log_{10}125 = 10 \times 2.0969 = 20.97$ dB.
>
> (d) $20\log_{10}0.5 = -6.02$ dB.

> **Solution 1.5**
>
> Total: $12 + (-3.5) + 26 = 34.5$ dB. Ratio: $10^{34.5/20} = 10^{1.725} = 53.09$.
>
> Stage ratios: $10^{0.6} = 3.981$, $10^{-0.175} = 0.6683$, $10^{1.3} = 19.95$. Product: $3.981 \times 0.6683 = 2.6605$, then $2.6605 \times 19.95 = 53.08$. This matches 53.09 to rounding.

> **Solution 1.6**
>
> Voltage gain: $20\log_{10}20 = 26.02$ dB. Power gain: $P_{out}/P_{in} = 20^2 \times (1000/8) = 400 \times 125 = 50\,000$, so $10\log_{10}50\,000 = 46.99$ dB. The power gain is 21 dB larger than the voltage gain because the output resistance is 125 times smaller than the input resistance ($10\log_{10}125 = 20.97$ dB). The power gain (together with the load power itself) tells you what the supply must deliver.

> **Solution 1.7**
>
> (a) $P = 1.2^2/600 = 2.4$ mW. $10\log_{10}(2.4) = 3.80$ dBm.
>
> (b) −10 dBm is $P = 10^{-1}\ \text{mW} = 10^{-4}$ W. $V = \sqrt{PR} = \sqrt{10^{-4} \times 50} = \sqrt{0.005} = 0.0707$ V RMS.

> **Solution 1.8**
>
> $\omega = 2\pi \times 2000 = 12\,566$ rad/s. $X_L = \omega L = 12\,566 \times 0.0047 = 59.06\ \Omega$. $X_C = 1/(\omega C) = 1/(12\,566 \times 2.2\times 10^{-6}) = 36.17\ \Omega$.
>
> $Z = 47 + j(59.06 - 36.17) = 47 + j22.89\ \Omega$. $|Z| = \sqrt{47^2 + 22.89^2} = 52.28\ \Omega$. Phase: $\arctan(22.89/47) = 25.97^\circ$ (inductive).
>
> Resonance: $f_0 = 1/(2\pi\sqrt{LC}) = 1/(2\pi\sqrt{4.7\times 10^{-3} \times 2.2\times 10^{-6}}) = 1565$ Hz. Check: 2 kHz is above $f_0$, so the circuit should be inductive, as found.

> **Solution 1.9**
>
> $\omega = 2\pi \times 1500 = 9425$ rad/s. $G = 1/2200 = 4.545\times 10^{-4}$ S. $B = \omega C = 9425 \times 47\times 10^{-9} = 4.430\times 10^{-4}$ S. So $Y = 4.545\times 10^{-4} + j\,4.430\times 10^{-4}$ S and $|Y| = 6.347\times 10^{-4}$ S.
>
> $Z = 1/Y = (G - jB)/(G^2 + B^2) = 1128.4 - j\,1099.6\ \Omega$, so $|Z| = 1/|Y| = 1575.6\ \Omega$ and the phase of $Z$ is minus the phase of $Y$: $-\arctan(4.430/4.545) = -44.26^\circ$.
>
> The phase is −45° when $B = G$, i.e. $\omega RC = 1$, $f = 1/(2\pi RC) = 1/(2\pi \times 2200 \times 47\times 10^{-9}) = 1539$ Hz. Consistent: 1500 Hz is slightly below, so the phase is slightly less than 45° in magnitude.

> **Solution 1.10**
>
> Voltage divider: $V_{out}/V_{in} = Z_C/(R + Z_C)$ with $Z_C = 1/(j\omega C)$. Multiply top and bottom by $j\omega C$: $1/(1 + j\omega RC)$. Its magnitude is $1/\sqrt{1^2 + (\omega RC)^2}$, since $|a + jb| = \sqrt{a^2 + b^2}$.
>
> −3.01 dB means magnitude $1/\sqrt2$, so $1 + (\omega RC)^2 = 2$, thus $\omega RC = 1$ and $f_c = \omega/(2\pi) = 1/(2\pi RC)$.
>
> For $R = 4700\ \Omega$, $C = 33\times 10^{-9}$ F: $RC = 1.551\times 10^{-4}$ s, so $f_c = 1/(2\pi \times 1.551\times 10^{-4}) = 1026$ Hz.

> **Solution 1.11**
>
> $R_s = R_L(E/V_L - 1) = 22\,(12.6/11.9 - 1) = 22 \times 0.05882 = 1.294\ \Omega$. Short-circuit current: $I_{sc} = E/R_s = 12.6/1.294 = 9.74$ A (more than most supplies can sustain; this is a number from the model, not something to test).

> **Solution 1.12**
>
> $I = 8.70/510 = 17.06$ mA. $R_s = (9.00 - 8.70)/0.017059 = 17.59\ \Omega$, and the formula gives the same, $510\,(9/8.7 - 1) = 17.59\ \Omega$.
>
> Worst case: $E = 9.01$, $V_L = 8.69$: $R_s = 510 \times 0.32/8.69 = 18.78\ \Omega$. Other extreme, $E = 8.99$, $V_L = 8.71$: $R_s = 510 \times 0.28/8.71 = 16.40\ \Omega$. So $R_s$ lies between 16.4 and 18.8 Ω, about ±7 per cent.
>
> A load closer to $R_s$ produces a larger difference $E - V_L$, so the same ±0.01 V errors are a smaller fraction of it. (Here the drop of 0.30 V is already larger than in the fresh-battery example, which is why the uncertainty is smaller.)

> **Solution 1.13**
>
> $P = E^2R/(R + R_s)^2$. Put $R = kR_s$: $P = E^2kR_s/(R_s^2(1 + k)^2) = \dfrac{E^2}{R_s}\dfrac{k}{(1 + k)^2}$. Divide by $P_{max} = E^2/(4R_s)$ to get $4k/(1 + k)^2$.
>
> Replace $k$ by $1/k$: $\dfrac{4/k}{(1 + 1/k)^2} = \dfrac{4/k}{(k + 1)^2/k^2} = \dfrac{4k}{(1 + k)^2}$. Same value.
>
> For $k = 3$: $12/16 = 0.75$; for $k = 1/3$ the same.

> **Solution 1.14**
>
> Maximum power at $R_L = 50\ \Omega$: $P_{max} = E^2/(4R_s) = 36/200 = 0.180$ W, efficiency $R/(R + R_s) = 50\%$.
>
> With 500 Ω: $P = 36 \times 500/550^2 = 18000/302500 = 59.5$ mW, efficiency $500/550 = 90.9\%$.
>
> The 500 Ω load gets one third of the maximum power (0.33), but with much higher efficiency. If the sensor signal is a voltage for an amplifier to process, the larger load is the better choice.

> **Solution 1.15**
>
> $C_x = R_2C_2/R_1 = 1 \times 15/9 = 1.667$ pF. With $C_x = 3$ pF: edge ratio $3/(3 + 15) = 0.1667$, final ratio 0.1. The edge is higher than the final level, so the probe is overcompensated (spiky top).

> **Solution 1.16**
>
> (a) $V = \sqrt{PR} = \sqrt{0.5 \times 1000} = 22.4$ V. (b) $R = V^2/P = 900/0.5 = 1800\ \Omega$. (c) $P = 900/10\,000 = 90$ mW, well under 500 mW, so it is safe as far as dissipation is concerned.

> **Solution 1.17**
>
> The dead zone is $|v| < 0.6$, and $\arcsin(0.6/2.0) = 17.46^\circ$. The dead angle per cycle is $4 \times 17.46^\circ = 69.8^\circ$, so the fraction is $69.8/360 = 0.194$, about 19 per cent.

> **Solution 1.18**
>
> Expected: $f_c = 1/(2\pi RC) = 1026$ Hz; at $f_c$, the gain is $1/\sqrt2 = 0.707$ (−3.01 dB).
>
> A good answer: "The low-pass corner is at $f_c = 1/(2\pi RC) = 1/(2\pi \times 4.7\ \text{k}\Omega \times 33\ \text{nF}) = 1026$ Hz. At that frequency I expect $|V_{out}/V_{in}| = 1/\sqrt2 = 0.707$ (−3.0 dB). With 5 per cent parts, $f_c$ could be about 10 per cent off, between about 930 and 1140 Hz, so at exactly 1026 Hz a gain between about 0.67 and 0.74 is consistent. I measured 0.69 at 1.03 kHz (generator set to High Z, input measured on the scope, 10X probe compensated), which lies inside the band."
>
> It contains a prediction, its tolerance, the measurement and the conditions.

## 1.13 Summary

A laboratory answer has three parts: a prediction with a tolerance, a measurement with its conditions, and an explanation of any difference. Everything else in this chapter supplies the numbers for those parts.

- Standard resistor values come in the E24 series (24 per decade, ratio about 1.1, for 5 per cent) and capacitors in E6 (6 per decade, for 20 per cent). Choose the closest value by ratio, and remember that rounding error and tolerance add.
- Power rating is part of a component's specification: $P = V^2/R$.
- A decibel is $10\log_{10}$ of a power ratio or $20\log_{10}$ of a voltage or current ratio with equal impedances. Gains in dB add. Doubling is 6 dB for voltage and 3 dB for power, and the half-power point is −3 dB, a voltage ratio of $1/\sqrt2$.
- $Z_R = R$, $Z_L = j\omega L$, $Z_C = 1/(j\omega C)$; admittance $Y = 1/Z = G + jB$ adds in parallel.
- A real source is an ideal source in series with $R_s$, and $R_s = R_L(E/V_L - 1)$. Choose a load comparable to $R_s$ for a measurement of useful precision.
- The load power is greatest when $R_L = R_s$, $P_{max} = E^2/(4R_s)$, at 50 per cent efficiency.
- Instruments are circuits: compensate the probe ($R_1C_1 = R_2C_2$), know the generator's 50 Ω source resistance, convert RMS to peak-to-peak, and account for the meter's input resistance.
- Respect ratings and the kit warnings, and adjust the curve-tracer step zero exactly as far as needed and no further.

## Sources

This chapter is based on the supplementary and core handouts of the MIT OpenCourseWare course 6.101 *Introductory Analog Electronics Laboratory* (Spring 2007, Ron Roscoe and staff), https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/. Specifically:

- Course syllabus: course overview, textbooks, grading and course outline.
- 6.101 Laboratory and Report Guidelines (Spring Term 2007).
- 6.101 Laboratory Kit Warnings (ST07).
- Component Symbols handout (figures of the complementary-symmetry pair, crossover distortion and op-amp feedback).
- The Decibel Unit of Measurement (Ron Roscoe, 1999).
- Impedance/Admittance Notation (Ron Roscoe).
- Maximum Power Transfer in a Circuit (Eric Hiob, 1997).
- Study-materials handouts on battery source resistance and scope-probe compensation.
- How to Adjust the Step-Zero on the 575 Curve Tracer.
- Problem Set 1 solutions (battery internal resistance, standard values and the scope ground lead); Exercise 12 is adapted from Problem Set 1.
- Laboratory No. 1 handout (function-generator loading and RMS versus peak-to-peak notes).

Background material marked "Beyond the course" (the E24 and E6 preferred-number series, the crossover-distortion fractions, tolerance stacking, meter loading and the complex-conjugate matching remark) is author-supplied. All numerical examples other than those quoted from the handouts are original.
