## 6.1 An amplifier that does not load its source

Suppose a sensor produces a signal of a few millivolts behind a resistance of several hundred kilo-ohms: a crystal microphone, a capacitive pickup, a pH electrode. You want to amplify it. A bipolar transistor is a poor first stage for this job. Chapter 4 showed that a BJT needs a base current, so its input resistance is only $r_\pi$ in parallel with the bias network, a few kilo-ohms. Connect the sensor and most of its signal is lost across the sensor's own output resistance, exactly as in a voltage divider. What you want is a transistor whose input takes essentially *no* current.

The **junction field-effect transistor** (JFET) is such a device. Its control terminal, the *gate*, is a reverse-biased diode junction. Reverse-biased junctions carry almost no current, so the input resistance is enormous. The price is that the JFET is a less powerful amplifier per milliampere than a BJT, and that its characteristics differ much more from one individual device to the next. This chapter follows the 6.101 laboratory's treatment: how the device works (Section 6.2), how to measure it on the curve tracer (6.3), how to bias it so that the operating point does not depend on which device you happened to pick (6.4), the three small-signal amplifier configurations and their gains and impedances (6.5), the JFET as a current source (6.6), and finally the JFET used as a voltage-controlled switch, with its relatives the chopper and the analog multiplexer (6.7).

The lab experiment itself uses a 2N5459, an *n-channel, depletion-mode* JFET. In the course's words, it is controlled by a negative voltage between gate and source, with the drain-source current decreasing as the gate-source voltage becomes more negative until the transistor is cut off (6.101, Laboratory No. 3, Experiment 4). Both adjectives are explained below.

Throughout the chapter I use one example device, which I will call **device D**, with the parameters the course's source-follower handout uses: $I_{DSS} = 9\ \text{mA}$ and $V_{GS(\text{off})} = -5.8\ \text{V}$. To keep formulas short I write $V_{\text{off}}$ for $V_{GS(\text{off})}$. (The course's solution sets call the same quantity the *pinch-off voltage* $V_P$; in this treatment they are the same number.)

## 6.2 How a JFET works

### The channel and the gate

An n-channel JFET is a bar of n-type semiconductor, the **channel**, with a terminal at each end: the **source** S (where carriers enter) and the **drain** D (where they leave). Along the sides of the bar, p-type material forms the **gate** G, so that there is a pn junction between the gate and the channel. Electrons travel from source to drain through the channel, so the conventional drain current $I_D$ flows into the drain and out of the source.

<!-- visual:f6-1 -->

The figure shows what to notice. The channel is a resistor whose cross-section is controlled from the side. Around the pn junction there is a depletion region, a layer with no mobile carriers, and it is this layer that takes up room in the channel. The gate-source voltage $V_{GS}$ is applied so that the junction is *reverse biased*, which means that the gate is made negative relative to the channel. The more negative $V_{GS}$ is, the wider the depletion region grows, the narrower the conducting channel becomes, and the less current flows for a given drain voltage. This is the sense of the word **depletion mode**: the device conducts fully at $V_{GS} = 0$ and the gate voltage *depletes* the channel.

An analogy: the channel is a garden hose and the gate is a hand squeezing it from the sides. A harder squeeze gives less flow. Where the analogy fails: squeezing a hose takes effort and costs water pressure, while reverse-biasing the gate junction takes essentially no current. Also, the "squeeze" in a JFET is not uniform along the channel, and that non-uniformity is the whole story of the next paragraphs.

The gate current is the leakage of a reverse-biased diode, so the JFET's input resistance at low frequency is enormous. The course states the practical consequence in its laboratory text: FETs are almost always used for their low noise, high input resistance and low input current. It also warns against the one misuse that throws this away. The gate-source junction can be biased "on" at about 0.6 V, which makes the input look like a forward-biased diode, with low resistance and a non-linear voltage-current relationship, so biasing the gate-source junction on is not recommended. For an n-channel JFET, keep $V_{GS} \le 0$.

### Pinch-off and the three regions

Now hold $V_{GS}$ fixed and increase the drain-source voltage $V_{DS}$. The drain end of the channel is at a higher voltage than the source end, so the gate junction is more strongly reverse biased near the drain than near the source, and the depletion region is wider at the drain end. At low $V_{DS}$ the channel behaves as a resistor and $I_D$ rises in proportion to $V_{DS}$. As $V_{DS}$ grows, the drain end of the channel narrows towards zero width. This is **pinch-off**. Beyond it, extra drain voltage is dropped across the pinched-off sliver, and the current stops increasing: it is now set by the gate voltage, not the drain voltage. The device behaves as a *current source* controlled by $V_{GS}$.

The boundary occurs at the drain-source voltage where the *gate-to-drain* voltage reaches $V_{\text{off}}$. Since $V_{GD} = V_{GS} - V_{DS}$, the condition $V_{GD} = V_{\text{off}}$ gives

$$
V_{DS(\text{sat})} = V_{GS} - V_{\text{off}} .
$$

The device therefore has three regions, which mirror the BJT's:

| Region | Condition | What the device does |
|---|---|---|
| Cutoff | $V_{GS} \le V_{\text{off}}$ | $I_D \approx 0$ |
| Ohmic (triode) | $V_{GS} > V_{\text{off}}$ and $V_{DS} < V_{GS} - V_{\text{off}}$ | voltage-controlled resistor |
| Saturation (constant current) | $V_{GS} > V_{\text{off}}$ and $V_{DS} > V_{GS} - V_{\text{off}}$ | current source set by $V_{GS}$ |

Two numbers describe a particular device. **$V_{GS(\text{off})}$**, the gate-source cutoff voltage, is the gate-source voltage at which $I_D = 0$ (the device is "off"); it is negative for an n-channel device and, as the lab handout reminds you, it is different for every device. **$I_{DSS}$** is the drain current in saturation when $V_{GS} = 0$ (the subscript reads "drain to source, with the gate Shorted to the source"). Since a depletion-mode JFET conducts its maximum current at zero gate voltage, $I_{DSS}$ is the largest current you will normally use.

### The square-law transfer curve

In the saturation region the drain current depends on $V_{GS}$ alone, through the course's transfer relation

$$
I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_{\text{off}}}\right)^2 .
$$

Every symbol: $I_D$ is the drain current, $V_{GS}$ the gate-source voltage (zero or negative), $V_{\text{off}}$ the negative cutoff voltage, $I_{DSS}$ the current at $V_{GS} = 0$. Check the two anchors: at $V_{GS} = 0$ the bracket is 1 and $I_D = I_{DSS}$; at $V_{GS} = V_{\text{off}}$ the bracket is 0 and $I_D = 0$. The formula is valid only for $V_{\text{off}} \le V_{GS} \le 0$; for $V_{GS} < V_{\text{off}}$ the current is zero (the square of a number that has changed sign would wrongly suggest a current comes back).

It is worth seeing how the square fits together with the ohmic region, so that the formula is not a black box. The argument below starts from the simplified *square-law model* of the ohmic region, as used in introductory textbooks such as Neamen (supplementary; the course gives the transfer formula but not its derivation). Be clear about what this is: the ohmic-region formula is a model we adopt, chosen to have the right small-$V_{DS}$ slope and to join the square law; it is not derived here from the device physics (a full gradual-channel calculation gives a slightly different, more complicated ohmic expression). What the argument does show is that the ohmic and saturation descriptions are consistent with each other. In the ohmic region, with $u = V_{GS} - V_{\text{off}}$ denoting how far the gate is above cutoff, the model is

$$
I_D = \frac{2 I_{DSS}}{V_{\text{off}}^2}\left[u\,V_{DS} - \frac{V_{DS}^2}{2}\right] \qquad (0 \le V_{DS} \le u).
$$

For small $V_{DS}$ the quadratic term is negligible and $I_D \approx (2 I_{DSS}u / V_{\text{off}}^2)\, V_{DS}$, a straight line through the origin: a resistor. Its conductance is proportional to $u$, so the gate controls the resistance. The bracket as a function of $V_{DS}$ has its maximum where its derivative $u - V_{DS}$ vanishes, that is, at $V_{DS} = u = V_{DS(\text{sat})}$, and beyond that point the current is held at this maximum (pinch-off). Substituting $V_{DS} = u$:

$$
I_D = \frac{2 I_{DSS}}{V_{\text{off}}^2}\left[u^2 - \frac{u^2}{2}\right] = I_{DSS}\frac{u^2}{V_{\text{off}}^2} = I_{DSS}\left(\frac{V_{GS} - V_{\text{off}}}{V_{\text{off}}}\right)^2 = I_{DSS}\left(\frac{V_{GS}}{V_{\text{off}}} - 1\right)^2 ,
$$

which is the transfer formula, because a square does not care about the sign of what is inside it. (The step $(V_{GS}-V_{\text{off}})/V_{\text{off}} = V_{GS}/V_{\text{off}} - 1$ is just division term by term; the last equality flips the sign inside the bracket, which is allowed because $(-a)^2 = a^2$.)

> **Worked example 6.1: the characteristics of device D**
>
> Take $I_{DSS} = 9\ \text{mA}$ and $V_{\text{off}} = -5.8\ \text{V}$. Choose $V_{GS} = -2\ \text{V}$.
>
> Saturation current: $I_D = 9\ \text{mA}\,(1 - 2/5.8)^2 = 9\ \text{mA}\,(0.65517)^2 = 3.863\ \text{mA}$.
>
> Saturation boundary: $V_{DS(\text{sat})} = -2 - (-5.8) = 3.8\ \text{V}$. So the drain must be at least 3.8 V above the source for the formula to apply.
>
> Ohmic region at the same gate voltage: the constant in front of the bracket is $2 I_{DSS}/V_{\text{off}}^2 = 18\ \text{mA}/33.64\ \text{V}^2 = 0.5351\ \text{mA/V}^2$. At $V_{DS} = 1\ \text{V}$ (below 3.8 V): $I_D = 0.5351\,(3.8 \cdot 1 - 0.5) = 1.766\ \text{mA}$, much less than the saturated value of 3.863 mA. For very small $V_{DS}$ the slope is $0.5351 \times 3.8 = 2.033\ \text{mS}$, a channel resistance of $491.8\ \Omega$.
>
> Table of the transfer curve, in mA: $V_{GS} = 0, -1, -2, -3, -4, -5, -5.8\ \text{V}$ give $9.000,\ 6.164,\ 3.863,\ 2.098,\ 0.867,\ 0.171,\ 0$.

<!-- visual:f6-2 -->

The figure draws the two standard pictures of the same device side by side. Left is the **transfer characteristic**, $I_D$ against $V_{GS}$, a parabola that touches zero at $-5.8$ V and reaches 9 mA at zero. Right is the **output (drain) characteristic family**: $I_D$ against $V_{DS}$ for several fixed $V_{GS}$. Each curve rises steeply in the ohmic region, then flattens in saturation. The dashed parabola that joins the knees, $V_{DS} = V_{GS} - V_{\text{off}}$, marks the boundary. Notice that the curves are spaced unevenly: the gap between the $V_{GS} = 0$ and $-1$ V curves is much larger than the gap between the $-4$ and $-5$ V curves, which is the visual meaning of the square law.

#### Limitations

- The output curves are not perfectly flat in saturation: $I_D$ creeps upward with $V_{DS}$ (channel-length modulation, the JFET's equivalent of the Early effect). This is expressed as a finite **drain-source resistance** $r_{ds}$, usually tens of kilo-ohms or more. The amplifier formulas of Section 6.5 are quoted by the course under the condition $r_{ds} \gg R_L$, and the tables later in this chapter keep that assumption.
- The square law is a good model, not an exact one. Section 6.5 gives a case from the course's own handout where the current read from a measured characteristic is 1.2 mA while the square law with the same $I_{DSS}$ and $V_{\text{off}}$ gives 0.87 mA. Production tolerances, and the fact that $V_{\text{off}}$ is hard to read exactly (current tends to zero gradually), make the parameters uncertain by several per cent or more.
- Real datasheets give $I_{DSS}$ and $V_{\text{off}}$ as wide ranges for a given type. That is the reason the lab tells you to *measure* them for your own device and why Section 6.4 designs bias circuits that tolerate the spread.

<!-- visual:i6-1 -->

Use the first interactive to build a feeling for the parameters. Move $V_{GS}$ and watch the Q-point slide along the transfer parabola; move $V_{DS}$ below $V_{DS(\text{sat})}$ and watch the current fall off the constant-current plateau. Change $I_{DSS}$ and $V_{\text{off}}$ and notice that the whole parabola scales vertically with $I_{DSS}$ and horizontally with $V_{\text{off}}$, but its shape does not change.

## 6.3 Measuring a JFET on the curve tracer

### What to measure and why

A datasheet gives a range for $I_{DSS}$ and $V_{\text{off}}$; your particular 2N5459 has definite values. Experiment 4 of Laboratory No. 3 has you measure the drain-source characteristics on the Type 575 curve tracer (the manual page is cited as "Field Effect Transistors"), read off $V_{\text{off}}$ and $I_{DSS}$, and then use the curves to design the self-bias resistor of an amplifier.

The procedure, with the reasons for each step:

1. Set the maximum peak power to 0.15 W and the maximum peak voltage to 25 V. A small JFET dissipates little power, and the 0.15 W limit protects it from an accidental overload. A bipolar transistor in Chapter 4's experiment used a larger power setting.
2. Apply *negative* voltage steps to the gate. A BJT curve tracer applies positive base steps to an NPN; the JFET's gate must be driven below the source, so the polarity of the step generator is reversed.
3. **Zero the $V_{GS} = 0$ curve.** The 575 has a switch, at the bottom of the base-step-generator area, that shorts the gate to the source. Use it to see where the zero-step curve lies, and adjust the step-zero control until the first curve sits exactly at the $V_{GS} = 0$ position. If this is not done, every step voltage is in error by a constant offset, and the derived $V_{\text{off}}$ and gate voltages will be wrong by that offset. (Chapter 4 analysed the equivalent base-current offset for the BJT.)
4. The curve for $V_{GS} = 0$ is the top curve. In saturation its height is $I_{DSS}$. Read it on the current scale.
5. Step the gate more negative until the output curve collapses onto the axis. The gate-source voltage at which $I_D$ reaches zero is $V_{\text{off}}$. The Laboratory No. 3 text adds that the M3 tester can verify these two numbers.
6. For the amplifier you will build, work out where the current is about 1 mA, and arrange the vertical scale so that 1 mA is about halfway up the screen. You will need the value of $V_{GS}$ near $V_{DS} = 6$ to 8 V to calculate the self-bias resistor $R_S$, and readings near the middle of the display are the most accurate. Then plot the family on linear graph paper (or print it with the modified tracer).

<!-- visual:f6-3 -->

### Reading transconductance from the family

The **transconductance** $g_m$ is the slope of the transfer curve: how many milliamperes of drain current you gain for each additional volt on the gate,

$$
g_m = \frac{\partial I_D}{\partial V_{GS}} \quad (\text{at fixed } V_{DS}).
$$

Units: siemens (S, also called mho), so $1\ \text{mS} = 1\ \text{mA/V}$. On the tracer you can measure the *large-signal* version as $\Delta I_D / \Delta V_{GS}$ between two adjacent curves, at a chosen $V_{DS}$. The course's handout lists exactly this method (calculate $g_m$ from $\Delta I_D/\Delta V_{GS}$ on the drain characteristics from the curve tracer), or, as a fast estimate, using the median value from the specification sheet.

The course's curve-tracer appendix shows an example for an n-channel FET: with a gate step of 500 mV per step at a drain supply setting of 50 V, the current steps by 160 µA, and the text records $g_m = 160\ \mu\text{A}/500\ \text{mV} = 320\ \mu\text{mho}$, together with the remark that non-linearity is evident. The non-linearity is the square law at work: the slope depends on where on the curve you are.

> **Worked example 6.2: reading $g_m$ and $V_{\text{off}}$ from tracer data**
>
> The following numbers are what a tracer would show for device D in saturation (they are generated from the model with the parameters above, rounded to three decimals; they are an illustration, not a measurement). Drain current in mA for $V_{GS} = 0, -0.5, -1.0, \ldots$: $9.000,\ 7.515,\ 6.164,\ 4.947,\ 3.863,\ 2.913,\ 2.098,\ 1.415,\ 0.867,\ 0.452,\ 0.171$.
>
> Large-signal $g_m$ between the $-2.0$ and $-2.5$ V curves: $(3.863 - 2.913)\ \text{mA} / 0.5\ \text{V} = 1.90\ \text{mS}$.
>
> Compare with the analytic slope at the midpoint $V_{GS} = -2.25\ \text{V}$: $g_m = (2 I_{DSS}/|V_{\text{off}}|)(1 - |V_{GS}|/|V_{\text{off}}|) = 3.1034\ \text{mS} \times (1 - 2.25/5.8) = 1.8995\ \text{mS}$. They agree. This is not an accident: for a parabola the secant slope between two points equals the derivative at their midpoint exactly (Exercise 4 asks you to prove it). The practical rule is to assign a $\Delta I_D/\Delta V_{GS}$ reading to the *middle* of the step.
>
> Estimating $V_{\text{off}}$ from one point: because the current approaches zero gradually, the tracer screen does not show an obvious "end". A better way is to solve the transfer law for $V_{\text{off}}$ from a point where the current is easy to read. Inverting $\sqrt{I_D/I_{DSS}} = 1 - V_{GS}/V_{\text{off}}$ gives $V_{\text{off}} = V_{GS}/(1 - \sqrt{I_D / I_{DSS}})$.
>
> With the reading $(V_{GS}, I_D) = (-4\ \text{V}, 0.867\ \text{mA})$ and $I_{DSS} = 9\ \text{mA}$: $\sqrt{0.867/9} = 0.3104$, so $V_{\text{off}} = -4/0.6896 = -5.80\ \text{V}$. Using a point near 10 per cent of $I_{DSS}$ is a sensible compromise: the current is large enough to read well, and the denominator $1 - \sqrt{I_D/I_{DSS}}$ is not close to 0 (it is 0.69 here). A reading taken near $I_{DSS}$ would make that denominator tiny and magnify any reading error in $V_{GS}$ or $I_D$ into a large error in $V_{\text{off}}$.

#### Practical notes

- Measuring $I_{DSS}$ needs the gate at the source potential. Never take the gate positive to "get a bit more current": beyond about +0.6 V the gate junction conducts and the model breaks down.
- Use the same $V_{DS}$ for every reading. $I_{DSS}$ is quoted at a specified drain voltage, and the small slope of the saturated curves means a different $V_{DS}$ gives a slightly different value (one of the questions in the course's problem sets asks for $I_{DSS}$ "at $V_{DS} = 10$ volts" for exactly this reason).

## 6.4 Self-bias and the load line

### Why a JFET needs a bias circuit

An amplifier needs the transistor sitting at a steady, well-chosen operating point, the **Q-point** (quiescent point), so that the signal can swing up and down without entering cutoff or the ohmic region. A BJT needs a positive base-emitter voltage, which is awkward because it must be stabilised against $\beta$. A depletion-mode JFET needs a *negative* $V_{GS}$, and there is a neat way to get it from the single supply that also powers the drain.

Because the gate draws no current, a resistor $R_G$ from gate to ground carries no DC current, so the gate sits at 0 V. Put a resistor $R_S$ between the source and ground. The drain current flows through it and lifts the source to $V_S = I_D R_S$. Then the gate is *below* the source by exactly that amount:

$$
V_{GS} = 0 - I_D R_S = -I_D R_S .
$$

This is **self-bias**: the transistor generates its own negative gate voltage from its own current. It is also negative feedback. If $I_D$ tries to rise, $V_{GS}$ becomes more negative, which cuts the current back. The circuit of Laboratory No. 3 (Figure 2 there) uses this idea: a 1 M$\Omega$ gate resistor, a 0.1 µF input coupling capacitor, a drain resistor $R_D = 6.2\ \text{k}\Omega$, a source resistor $R_S$ bypassed by a 1 µF capacitor, and a +15 V supply.

### Solving the operating point algebraically

The Q-point is where two relations hold at once: the device's transfer law $I_D = I_{DSS}(1 - V_{GS}/V_{\text{off}})^2$, and the bias line $V_{GS} = -I_D R_S$. Write $x = I_D / I_{DSS}$ and $k = I_{DSS} R_S / |V_{\text{off}}|$, a dimensionless number that compares the bias resistor with the device's natural resistance scale $|V_{\text{off}}|/I_{DSS}$. Since $V_{\text{off}}$ is negative, $V_{GS}/V_{\text{off}} = I_D R_S / |V_{\text{off}}| = k x$. Then

$$
x = (1 - kx)^2 .
$$

Expanding: $x = 1 - 2kx + k^2 x^2$, that is,

$$
k^2 x^2 - (2k + 1)\,x + 1 = 0 .
$$

The quadratic formula gives $x = \dfrac{(2k+1) \pm \sqrt{4k+1}}{2k^2}$. Which root is physical? The transfer law holds only for $V_{GS} \ge V_{\text{off}}$, that is $kx \le 1$, so $1 - kx$ must be non-negative. For the root with the plus sign, $kx = \dfrac{(2k+1) + \sqrt{4k+1}}{2k}$ is larger than 1, so we reject it. The physical answer is

$$
x = \frac{(2k+1) - \sqrt{4k+1}}{2k^2}, \qquad I_D = x\, I_{DSS}, \qquad V_{GS} = -I_D R_S .
$$

A numerical check: for $k = 1$, $x = (3 - \sqrt 5)/2 = 0.38197$, and indeed $(1 - 0.38197)^2 = 0.38197$. Notice also that the answer depends on $R_S$ only through the single number $k$: the same bias *shape* serves every device once you scale by $I_{DSS}$ and $|V_{\text{off}}|$.

Of the two ways to solve the operating point, the algebraic one is the best for hand calculation and for checking; the graphical one, which the course emphasises, is best for seeing the swing limits.

### The course's graphical method 1: start from the load line

The course's handout describes two graphical procedures. Method 1 starts from the output characteristics:

1. Find $V_{GS(\text{off})}$ and $I_{DSS}$ for your device with the curve tracer.
2. Assume $R_S \ll R_L$ (so that the load line can first be drawn using $R_L$ alone).
3. Plot a load line on the output characteristics. Keep the $I_D$-axis intercept ($V_{DS} = 0$) on the graph page, that is, avoid nearly vertical load lines.
4. Calculate $R_L$ from the load-line intercepts and use the closest standard value.
5. Pick the Q-point value of $V_{GS}$ for maximum linear output swing.
6. Calculate $I_D$ from the transfer law (or read it from the characteristics).
7. Calculate $R_S = |V_{GS}|/I_D$ and use the closest standard value.
8. Compare $R_S$ with $R_L$. If $R_S$ is close to $R_L$, the assumption of step 2 was wrong; replot the load line including $R_S$.
9. Recalculate $R_S$ for the new $V_{GS}$ and repeat steps 7 and 8 as necessary.

Here $R_L$ means the total drain resistor $R_D$ in the handout's notation for the common-source stage. The idea of the iteration is simple. The DC load line has slope $-1/(R_D + R_S)$: the drain current flows through both resistors. Starting by ignoring $R_S$ gives a first guess; $R_S$ is then computed, and if it is not small compared with $R_D$ the guess must be corrected.

### The course's graphical method 2: a standard self-bias point

Method 2 removes the iteration by fixing $R_S$ from the device itself:

1. Find $V_{GS(\text{off})}$ and $I_{DSS}$ as before.
2. Choose $R_S = |V_{\text{off}}|/I_{DSS}$. Draw the straight line of slope $1/R_S$ through the origin of the transfer characteristic (with $V_{GS}$ reversed sign); the Q-point is where it crosses the transfer curve, and the handout states that this sets $I_{DQ}$ at about $0.4\,I_{DSS}$.
3. Extend a horizontal line from that $I_{DQ}$ across the drain characteristics.
4. The load line's voltage intercept is $V_{DD}$. Choose $V_{DSQ}$ so that the output swing about it is roughly symmetrical.
5. Draw a vertical line up from $V_{DSQ}$ to meet the horizontal line of step 3: that is the Q-point on the output characteristics.
6. Draw the load line from $V_{DD}$ through the Q-point to the current axis.
7. Divide $V_{DD}$ by the current-axis intercept: this is the *total* resistance $R_D + R_S$ in the drain-source loop.
8. Subtract $R_S$ (step 2) to get the drain resistor, and use the closest standard values for both.
9. Note that a more vertical load line means a smaller $R_D$, and a low $R_D$ means low gain, since $A_v = -g_m R_D$. Accepting a lower $V_{DQ}$, with its lopsided swing, allows a higher $R_D$; so does a higher supply voltage.

The "about $0.4\,I_{DSS}$" is a small theorem. With $R_S = |V_{\text{off}}|/I_{DSS}$ we have $k = 1$, and from the quadratic above $x = (3 - \sqrt 5)/2 = 0.382$: $I_{DQ} = 0.382\, I_{DSS}$, and $V_{GS} = -0.382\,|V_{\text{off}}|$. The course rounds this to 0.4.

> **Worked example 6.3: the laboratory amplifier for a 1 mA drain current**
>
> Design the bias of the circuit of Experiment 4 for device D ($I_{DSS} = 9\ \text{mA}$, $V_{\text{off}} = -5.8\ \text{V}$) with $V_{DD} = 15\ \text{V}$, $R_D = 6.2\ \text{k}\Omega$, $I_D = 1\ \text{mA}$.
>
> Step 1, the gate voltage. Invert the transfer law: $\sqrt{I_D / I_{DSS}} = \sqrt{1/9} = 1/3$, so $1 - V_{GS}/V_{\text{off}} = 1/3$ and $V_{GS} = -5.8 \times (1 - 1/3) = -3.867\ \text{V}$.
>
> Step 2, the source resistor: $R_S = |V_{GS}|/I_D = 3.867\ \text{V}/1\ \text{mA} = 3.867\ \text{k}\Omega$. The nearest standard value is 3.9 k$\Omega$.
>
> Step 3, effect of the standard value: $k = 9 \times 3.9/5.8 = 6.052$, so $x = (13.103 - 5.021)/73.24 = 0.1104$ and $I_D = 0.993\ \text{mA}$, $V_{GS} = -3.873\ \text{V}$. The current is within 1 per cent of the target.
>
> Step 4, drain-source voltage with $R_S = 3.9\ \text{k}\Omega$: $V_{DS} = 15 - 0.993\ \text{mA} \times (6.2 + 3.9)\ \text{k}\Omega = 4.97\ \text{V}$. Saturation requires $V_{DS} > V_{GS} - V_{\text{off}} = -3.873 + 5.8 = 1.93\ \text{V}$: satisfied, with 3.04 V of headroom to spare at the low end. (The lab handout suggests $V_{DS} \approx 6$ to 8 V for the particular 2N5459 of the experiment; device D has a different $V_{\text{off}}$, so its $V_{DS}$ is lower.)
>
> Step 5, the two load lines the lab asks you to draw. Ignoring $R_S$: current intercept $15\ \text{V}/6.2\ \text{k}\Omega = 2.419\ \text{mA}$. Including $R_S$: $15/10.1\ \text{k}\Omega = 1.485\ \text{mA}$. The Q-point lies on the second one; at $I_D = 0.993\ \text{mA}$ and $V_{DS} = 4.97\ \text{V}$, $15 - 0.993 \times 10.1 = 4.97$, as it must.

<!-- visual:i6-2 -->

The second interactive plots the transfer curve together with the bias line $V_{GS} = -I_D R_S$ and the output family with its DC load line. Drag $R_S$ and watch the Q-point slide along the transfer curve; drag $R_D$ or $V_{DD}$ and watch the load line pivot. Notice that a larger $R_S$ (a flatter bias line $I_D = -V_{GS}/R_S$ on the transfer plot) gives a lower and more stable $I_D$, and that the swing limit is the lower of the two distances to the boundary $V_{DS(\text{sat})}$ and to $V_{DD}$.

> **Worked example 6.4: method 2 for device D with a 15 V supply**
>
> $R_S = |V_{\text{off}}|/I_{DSS} = 5.8/9\ \text{mA} = 644\ \Omega$ (standard value 620 or 680 $\Omega$). The Q-point is $I_{DQ} = 0.382 \times 9 = 3.438\ \text{mA}$, $V_{GS} = -2.215\ \text{V}$ (check: $-3.438\ \text{mA} \times 644.4\ \Omega = -2.215\ \text{V}$).
>
> Choose $V_{DSQ} = 7\ \text{V}$. The drop across both resistors is $15 - 7 = 8\ \text{V}$, so $R_D + R_S = 8/3.438\ \text{mA} = 2.327\ \text{k}\Omega$ and $R_D = 2.327 - 0.644 = 1.683\ \text{k}\Omega$ (standard values 1.6 or 1.8 k$\Omega$). The load line meets the current axis at $15/2.327\ \text{k}\Omega = 6.45\ \text{mA}$.
>
> Check the swing limits. Saturation at the Q-point needs $V_{DS} > V_{GS} - V_{\text{off}} = 3.585\ \text{V}$, leaving 3.4 V below the Q-point; above it there are $15 - 7 = 8\ \text{V}$. The swing is not symmetrical: the output can fall about 3.4 V before the device nears the ohmic region (the boundary itself moves as the gate voltage moves) but can rise 8 V. The smaller side limits the undistorted swing to roughly 3.4 V. This is the compromise of the handout's step 10.
>
> The gain with $R_S$ bypassed will be $-g_m R_D$ with $g_m = (2 \times 9/5.8)(1 - 0.382) = 1.918\ \text{mS}$, that is $A_v = -3.23$: with this high-current bias the gain is small because the drain resistor has to be small. This is exactly the handout's point: a high $R_D$ needs a lower current or a higher supply.

### Divider bias and the spread of devices

A second method: hold the gate at a positive voltage with a divider $R_1$, $R_2$, so that $V_G = V_{DD} R_2/(R_1 + R_2)$, and use a larger $R_S$. Then $V_{GS} = V_G - I_D R_S$ and the bias line no longer goes through the origin. The larger the source resistor and gate voltage, the less the current depends on the device's parameters, because $I_D$ is pinned near $(V_G - V_{GS})/R_S$ and $V_{GS}$ is only a small part of that. Exercise 7 (adapted from the course's Problem Set 3, whose Problem 4 solves exactly such a circuit with a quadratic) carries out the algebra, and Exercise 9 shows the spread numerically. The price of a divider is a lower input resistance: the gate now sees $R_1 \parallel R_2$ at DC and at signal frequencies, so it must stay large (hundreds of kilo-ohms to megohms) to keep the JFET's high input impedance.

After solving any such circuit, *check the assumption*: the transfer law applies only if $V_{DS} > V_{GS} - V_{\text{off}}$. The course's solution to Problem 4 does exactly this: it compares the computed $V_{DS}$ with $V_{GS} - V_P$ and concludes that the transistor is saturated so the Q-point is valid.

## 6.5 The low-frequency incremental model and the three amplifier configurations

### Transconductance and the model

For small signals around the Q-point, the drain current changes by $i_d = g_m v_{gs}$ plus a small contribution from $V_{DS}$ through $r_{ds}$. Differentiating the transfer law:

$$
g_m = \frac{\partial I_D}{\partial V_{GS}} = \frac{-2 I_{DSS}}{V_{\text{off}}}\left(1 - \frac{V_{GS}}{V_{\text{off}}}\right) = \frac{2 I_{DSS}}{|V_{\text{off}}|}\sqrt{\frac{I_D}{I_{DSS}}} = \frac{2\sqrt{I_{DSS} I_D}}{|V_{\text{off}}|} .
$$

(The three forms are the same number. The first is in the handout as $g_m = (-2 I_{DSS}/V_{GS(\text{off})})(1 - V_{GS}/V_{GS(\text{off})})$ and the second as $-2 I_{DSS}/V_{GS(\text{off})} \times \sqrt{I_D/I_{DSS}}$, with $V_{GS}$ and $I_D$ at the operating point.) The handout stresses one sentence: the small-signal transconductance depends on the DC bias point, just as it does for the bipolar transistor. In a BJT $g_m = I_C/V_T$ grows linearly with current; in a JFET it grows only as the *square root* of current. A JFET therefore gives far less gain than a BJT at the same current. For device D at its maximum, $g_m(0) = 2 \times 9/5.8 = 3.10\ \text{mS}$; a BJT at 9 mA would have $g_m \approx 9\ \text{mA}/26\ \text{mV} = 346\ \text{mS}$.

**The incremental model.** Because the gate draws no current, the model is very simple: the gate terminal is an open circuit; the drain and source are joined by a current source $g_m v_{gs}$ controlled by the voltage $v_{gs}$ between gate and source (and, if needed, a resistor $r_{ds}$ in parallel with it). Compared with the BJT's hybrid-$\pi$ model there is no $r_\pi$: the input resistance is simply whatever resistor you connect from gate to ground, $R_G$.

<!-- visual:f6-4 -->

### Common source (with and without a bypassed source resistor)

Apply $v_{in}$ to the gate, take the output from the drain. The drain current $g_m v_{gs}$ flows through $R_L$ (the drain resistor), and, because the current arrow points from drain to source, it lowers the drain voltage:

$$
v_{out} = -g_m v_{gs} R_L .
$$

If the source is grounded for signals (bypass capacitor) then $v_{gs} = v_{in}$ and

$$
A_v = \frac{v_{out}}{v_{in}} = -g_m R_L .
$$

If there is an unbypassed resistor $R_S$, the same current also flows through $R_S$ and raises the source by $g_m v_{gs} R_S$, so $v_{in} = v_{gs} + g_m v_{gs} R_S = v_{gs}(1 + g_m R_S)$. Dividing,

$$
A_v = \frac{-g_m R_L}{1 + g_m R_S} .
$$

This is the course's result: $A_v = -g_m R_L v_{gs}/(v_{gs}[1 + g_m R_S])$. If $g_m R_S \gg 1$ the gain is about $-R_L/R_S$ and no longer depends on the transistor, the same kind of local feedback as the BJT's $-R_L/R_E$. The input impedance is $R_G$; the output impedance is $R_L$ if $r_{ds} \gg R_L$. The output is inverted.

> **Worked example 6.5: gain of the laboratory amplifier, with and without C2**
>
> From Worked example 6.3: $R_S = 3.9\ \text{k}\Omega$, $R_D = 6.2\ \text{k}\Omega$, $I_D = 0.993\ \text{mA}$, $V_{GS} = -3.873\ \text{V}$. The transconductance is $g_m = (2 \times 9/5.8)(1 - 3.873/5.8) = 3.1034 \times 0.33219 = 1.031\ \text{mS}$.
>
> With C2 (the 1 µF bypass) acting as a short: $A_v = -g_m R_D = -1.031\ \text{mS} \times 6.2\ \text{k}\Omega = -6.39$.
>
> With C2 removed: $g_m R_S = 1.031 \times 3.9 = 4.021$, so $A_v = -6.39/(1 + 4.021) = -1.27$. The lab's Q 4.1 asks you to explain the change in gain: the answer is that $C_2$ provides a signal path to ground around $R_S$, so the negative feedback that $R_S$ produces at signal frequencies disappears, while the DC bias, which $C_2$ does not pass, is unchanged.
>
> How good is "C2 is a short" at the lab's 1 kHz? With $C_2$ present, the source impedance is $Z_S = R_S/(1 + j\omega R_S C_2)$ and $A_v = -g_m R_D/(1 + g_m Z_S)$. This has a zero at $f = 1/(2\pi R_S C_2) = 41\ \text{Hz}$ and a pole at $f = (1 + g_m R_S)/(2\pi R_S C_2) = 1/(2\pi C_2 (R_S \parallel 1/g_m)) = 205\ \text{Hz}$ (since $R_S \parallel 1/g_m = 3.9\ \text{k}\Omega \parallel 970\ \Omega = 777\ \Omega$). At $1\ \text{kHz}$ the magnitude is $6.27$, which is 98 per cent of the ideal 6.39: a little below the bypassed gain, and a gain that rolls down toward $-1.27$ at low frequency.
>
> Input impedance (Q 4.2): with $R_G = 1\ \text{M}\Omega$ and a gate that draws no current, $R_{in} = 1\ \text{M}\Omega$, whereas the BJT stage of the previous experiment had $R_{in} = r_\pi \parallel R_B$, which is in the kilo-ohm range. The input coupling $C_1 = 0.1\ \mu\text{F}$ against 1 M$\Omega$ forms a high-pass with corner $1/(2\pi \times 10^6 \times 10^{-7}) = 1.59\ \text{Hz}$: far below 1 kHz, so it passes the signal.

### Common drain (source follower)

Apply the signal to the gate, take the output from the source across $R_S$ (the drain is tied to the supply, which is a signal ground). Now $v_{out} = g_m v_{gs} R_S$ and $v_{in} = v_{gs} + v_{out} = v_{gs}(1 + g_m R_S)$, so

$$
A_v = \frac{g_m R_S}{1 + g_m R_S} .
$$

This is always less than 1 but approaches 1 when $g_m R_S \gg 1$, and the output is in phase with the input. The input impedance is $R_G$ (very large), and the current gain (source current delivered to the load divided by the gate current drawn from the signal source, which is almost zero) is very large. The output impedance: imagine turning $v_{in}$ off (gate to ground) and driving the source node with a test voltage $v_t$ that draws a current $i_t$. Then $v_{gs} = -v_t$, and the transistor delivers the current $g_m v_{gs} = -g_m v_t$ into the source node, which means it draws $g_m v_t$ out of the test source, exactly as a resistor $1/g_m$ from the source to ground would. The resistor $R_S$ draws $v_t/R_S$ as well, so the two are in parallel:

$$
R_o = \frac{1}{g_m} \parallel R_S = \frac{R_S}{1 + g_m R_S} .
$$

Both of the handout's forms appear: $R_S/(g_m R_S + 1)$ and $(1/g_m)\parallel R_S$. The follower is the buffer that gives the sensor of Section 6.1 an input impedance of $R_G$ and the next stage an output impedance of hundreds of ohms.

> **Worked example 6.6: the handout's three source-follower designs**
>
> The handout works three source-follower examples with $V_P = V_{GS(\text{off})} = -5.8\ \text{V}$ and $I_{DSS} = 9\ \text{mA}$, choosing $V_{GS}$, reading $I_D$ from the drain characteristics, and computing $R_S = |V_{GS}|/I_D$ (standard values) and $g_m$ from the formula. Recomputing the small-signal results:
>
> | Example | $V_{GS}$ | $R_S$ | $g_m$ (formula) | $A_v$ | $R_o$ |
> |---|---|---|---|---|---|
> | 1 | $-4\ \text{V}$ | 3.3 k$\Omega$ | $3.1034(1 - 4/5.8) = 0.963\ \text{mS}$ | $0.963 \times 3.3 / (1 + 3.178) = 0.761$ | $1/0.963\ \text{mS} \parallel 3.3\ \text{k}\Omega = 790\ \Omega$ |
> | 2 | $-3\ \text{V}$ | 1.2 k$\Omega$ | $1.498\ \text{mS}$ | $0.643$ | $429\ \Omega$ |
> | 3 | $-2\ \text{V}$ | 470 $\Omega$ | $2.033\ \text{mS}$ | $0.489$ | $240\ \Omega$ |
>
> These agree with the handout's values (963, 1500 and 2030 µmho; 0.761, 0.643, 0.488; 790, 428, 240 $\Omega$), the last differences being roundings. Note the instructive inconsistency: the handout reads $I_D = 1.2\ \text{mA}$ for the first example from the measured characteristic, whereas the square law at $V_{GS} = -4\ \text{V}$ gives $0.867\ \text{mA}$. If $g_m$ had been computed from the *current* instead, $g_m = (2 \times 9/5.8)\sqrt{1.2/9} = 1.13\ \text{mS}$, not $0.963\ \text{mS}$. The lesson: the square law is a model; the measured characteristic of the actual device is the authority, and the formula-based $g_m$ is accurate only to the extent that the model is.

### Common gate

Here the gate is grounded and the signal enters at the *source* through the generator resistance $R_i$; the output is taken at the drain. Since $v_{gs} = -v_s$ with $v_s$ the source-node voltage, and the drain current $g_m v_{gs} = -g_m v_s$ enters the source node, Kirchhoff's current law at the source node is

$$
\frac{v_{in} - v_s}{R_i} - g_m v_s = \frac{v_s}{R_S} .
$$

Collecting terms: $v_{in}/R_i = v_s (1/R_i + g_m + 1/R_S)$, so $v_s = v_{in}/(1 + g_m R_i + R_i/R_S)$. The drain current flows from the supply down through $R_L$ into the drain, so the signal part of the drain voltage is $v_{out} = -g_m v_{gs} R_L = g_m v_s R_L$: the minus sign of the common-source stage is cancelled by the fact that $v_{gs} = -v_s$, so there is no inversion. Therefore

$$
A_v = \frac{g_m R_L}{1 + g_m R_i + R_i/R_S} .
$$

This matches the handout. If $R_i = 0$ then $A_v = g_m R_L$. The input impedance looking into the source is $(1/g_m) \parallel R_S$ (the same expression as the follower's output impedance) and the output impedance is $R_L$ if $r_{ds} \gg R_L$. The current gain is $g_m R_S/(1 + g_m R_S)$, less than 1. The common-gate stage has a low input impedance, so it wastes the JFET's best feature; it is used mainly for high-frequency work (standard practice, beyond the course). The course's handout gives this stage its own page and the chart entry used below.

### Summary chart

| Quantity | Common source | CS with unbypassed $R_S$ | Common drain | Common gate |
|---|---|---|---|---|
| Voltage gain ($r_{ds} \gg R_L$) | $-g_m R_L$ | $-g_m R_L/(1 + g_m R_S)$ | $g_m R_S/(1 + g_m R_S)$ | $g_m R_L/(1 + g_m R_i + R_i/R_S)$ |
| Input impedance | $R_G$ | $R_G$ | $R_G$ | $(1/g_m)\parallel R_S$ |
| Output impedance | $R_L$ | $R_L$ | $(1/g_m)\parallel R_S$ | $R_L$ |
| Phase reversal | yes | yes | no | no |

The input impedance $R_G$ is the *bias resistor*: the JFET's own gate is far larger still, but the amplifier's input is never larger than the resistor you connect.

> **Worked example 6.7: a common-gate amplifier**
>
> Device D biased at $I_D = 2\ \text{mA}$: $\sqrt{2/9} = 0.4714$, $V_{GS} = -5.8 \times (1 - 0.4714) = -3.066\ \text{V}$, $R_S = 3.066/2\ \text{mA} = 1.533\ \text{k}\Omega$, $g_m = 3.1034\ \text{mS} \times 0.4714 = 1.463\ \text{mS}$. Take $R_L = 4.7\ \text{k}\Omega$ and a generator resistance $R_i = 600\ \Omega$.
>
> Denominator: $1 + g_m R_i + R_i/R_S = 1 + 0.878 + 0.391 = 2.269$. Numerator: $g_m R_L = 6.876$. So $A_v = 3.03$. The input impedance is $(1/1.463\ \text{mS}) \parallel 1.533\ \text{k}\Omega = 683.5 \parallel 1533 = 473\ \Omega$, so the $600\ \Omega$ generator is divided down by $473/(600 + 473) = 0.44$ before amplification. For comparison, the common-source stage at the same bias would give $A_v = -g_m R_L = -6.88$ with a 1 M$\Omega$ input.

## 6.6 The JFET as a current source

The course's syllabus lists the JFET current source as the last topic of its JFET unit, with a textbook reading (Neamen 10.2.4), but the retained laboratory materials give no worked treatment. The following is therefore an author-built, standard derivation, labelled supplementary.

In saturation the drain current depends on $V_{GS}$ but hardly on $V_{DS}$, which is what a current source does. Connect the gate to ground and the source to ground through a resistor $R_S$. The circuit is the self-bias circuit of Section 6.4 with the drain used as the output terminal: $I_D$ is the value found from $x = (1 - kx)^2$, and it remains constant as the load at the drain changes, provided the drain stays high enough that $V_{DS} > V_{GS} - V_{\text{off}}$. That requirement is the **compliance** limit of the source.

*Output resistance.* Apply a test voltage $v_t$ to the drain and let $i_t$ be the current drawn. The source node sits at $v_s = i_t R_S$, so $v_{gs} = -i_t R_S$, and the drain current is the controlled current plus the current through $r_{ds}$:

$$
i_t = g_m v_{gs} + \frac{v_t - i_t R_S}{r_{ds}} = -g_m i_t R_S + \frac{v_t - i_t R_S}{r_{ds}} .
$$

Multiply by $r_{ds}$ and collect $i_t$: $i_t\,(r_{ds} + g_m R_S r_{ds} + R_S) = v_t$, so

$$
R_{out} = \frac{v_t}{i_t} = r_{ds}(1 + g_m R_S) + R_S .
$$

Source degeneration multiplies the output resistance by $(1 + g_m R_S)$. With $R_S = 0$ (gate tied to source) the source has $I_D = I_{DSS}$ and the output resistance is just $r_{ds}$.

> **Worked example 6.8: a 2 mA current source**
>
> From Worked example 6.7, device D at $I_D = 2\ \text{mA}$ needs $R_S = 1.533\ \text{k}\Omega$ and has $g_m = 1.463\ \text{mS}$, so $g_m R_S = 2.243$. Suppose (as an assumed, illustrative value) $r_{ds} = 50\ \text{k}\Omega$. Then $R_{out} = 50\ \text{k}\Omega \times 3.243 + 1.533\ \text{k}\Omega = 163.7\ \text{k}\Omega$. The compliance limit is $V_{DS(\text{sat})} = V_{GS} - V_{\text{off}} = -3.066 + 5.8 = 2.73\ \text{V}$ across drain-to-source, plus the 3.07 V across $R_S$, so the drain must stay above about 5.8 V.

## 6.7 The FET as a switch, a chopper and a multiplexer

### The JFET as a voltage-controlled resistor

So far the JFET has been used in saturation, as a current source. Its other useful region is the ohmic one, where the channel is a resistor controlled by the gate. In the triode model of Section 6.2, for small $V_{DS}$,

$$
I_D \approx \frac{2 I_{DSS}}{V_{\text{off}}^2}\,(V_{GS} - V_{\text{off}})\,V_{DS}, \qquad\text{so}\qquad r_{ds(\text{on})} = \frac{V_{\text{off}}^2}{2 I_{DSS}\,(V_{GS} - V_{\text{off}})} .
$$

At $V_{GS} = 0$ this is $r_{ds(\text{on})} = |V_{\text{off}}|/(2I_{DSS}) = 1/g_m(0)$. For device D that is $5.8/18\ \text{mA} = 322\ \Omega$. Make the gate more negative and the resistance rises: $389\ \Omega$ at $-1\ \text{V}$, $492\ \Omega$ at $-2\ \text{V}$, $1038\ \Omega$ at $-4\ \text{V}$; at $V_{GS} \le V_{\text{off}}$ it is effectively infinite. So a JFET is an *analog switch*: a gate voltage near the source voltage closes it (a few hundred ohms), and a gate voltage below $V_{\text{off}}$ opens it (leakage only). Because the signal passes through the channel in either direction, it is symmetrical in drain and source, unlike a transistor in an amplifier.

There is a catch that makes a JFET switch harder to use than its mechanical counterpart: the gate-source voltage that controls the switch includes the *signal*. If the source terminal carries a signal $v_s$ and the gate is driven by a control voltage $V_G$, then $V_{GS} = V_G - v_s$. Two requirements follow.

- **On:** the junction must never forward-bias, so $V_G$ must not exceed the lowest signal voltage by more than a few tenths of a volt (the junction conducts at about 0.6 V). The safest on-state is to set $V_G$ to the lowest signal level, $V_G = v_{s,\min}$. Then $V_{GS} \le 0$ for all signals, and $r_{ds(\text{on})}$ is smallest at $v_{s,\min}$ and largest at $v_{s,\max}$. The signal modulates the switch resistance, which creates distortion.
- **Off:** the switch must be below cutoff for every signal value, including the lowest, so $V_G \le v_{s,\min} + V_{\text{off}}$. This means the control voltage must swing below the negative signal peak by an amount equal to $|V_{\text{off}}|$.

> **Worked example 6.9: a switch for a $\pm 1$ V signal**
>
> Device D, signal between $-1\ \text{V}$ and $+1\ \text{V}$, load $R_L = 47\ \text{k}\Omega$.
>
> On-state gate level: $V_G = -1\ \text{V}$. At $v_s = -1\ \text{V}$, $V_{GS} = 0$ and $r_{ds(\text{on})} = 322\ \Omega$. At $v_s = +1\ \text{V}$, $V_{GS} = -2\ \text{V}$ and $r_{ds(\text{on})} = 492\ \Omega$.
>
> Off-state gate level: $V_G \le -1 + (-5.8) = -6.8\ \text{V}$.
>
> Signal transmission into the load: $R_L/(R_L + r_{ds(\text{on})})$ is $47/47.322 = 0.9932$ at the negative peak and $47/47.492 = 0.9896$ at the positive peak. The transmission varies by 0.36 per cent across the waveform: small distortion, because $R_L \gg r_{ds(\text{on})}$. With $R_L = 1\ \text{k}\Omega$ the same switch would vary from 0.756 to 0.670, which is no longer acceptable. Analog switches must drive loads much larger than their on-resistance.

<!-- visual:i6-3 -->

### A ready-made switch: the 4066

Discrete JFET switches need a control voltage that follows the signal, as just computed. Integrated analog switches contain both the switch and the level shifting. The course uses the 4066 quad analog switch in its control-amplifier experiment (Laboratory No. 6). The retained text is short but specific:

- The purpose: instead of mixing the three sources (CD, sound card, microphone) with an adder, an analog switch connects *one* source at a time to the following amplifier. Since no mixing is involved, the lossy potentiometer gain control is enough and individual input gain controls are not needed.
- The advantage over mechanical switches is that a DC voltage controls the switch, and the actual signal switching is done close to the gain stages, so the signal path need not be brought out to a front-panel switch. This reduces crosstalk between channels and hum and noise pickup.
- The supply: the 4066 operates with a maximum supply of 15 V in total. To pass signals centred on 0 V the chip must be powered from $\pm 7.5\ \text{V}$, which can be made from a 1N755 zener diode and a current-limiting resistor; since most of the gain comes after the switch chip, the reduced headroom should not be a problem, and any clipping should occur in the power amplifier.

Beyond the course (standard knowledge): the 4066 is a CMOS bilateral switch, in which the pass element is an n-channel and a p-channel MOSFET in parallel, so the conduction path is a resistor that is nearly independent of the signal level; the logic-level control input is converted to the gate drives internally. The practical rule is the same as for the JFET: the signal must stay between the supply rails, which is why the $\pm 7.5\ \text{V}$ supplies limit the signal to about 7.5 V peak. Always read the manufacturer's data sheet for the on-resistance, as the course instructs ("you should request a 4066 spec sheet from the instructor").

### The analog multiplexer

A **multiplexer** (MUX) selects one of several inputs and connects it to a common output. With analog switches it is just the arrangement of the control amplifier above: $N$ input lines each pass through their own switch, the switch outputs are tied together, and a control circuit closes exactly one switch at a time. Only one path is on, so the others see high resistance; their off-state leakage adds a small error current to the chosen signal, and the closed switch's $r_{ds(\text{on})}$ must be small compared with the load (as in Worked example 6.9). In the lab the control is a set of push-pads driving a latching circuit, or simply wires poked into the proto-board.

### The chopper

A **chopper** uses a switch to convert a slowly varying or DC signal into an AC one, so that it can be amplified by an AC-coupled amplifier that does not drift. (The course's syllabus lists "FET switch, chopper, MUX" as one topic; no retained handout describes the chopper circuit, so what follows is author-built: "Beyond the course".) A clock opens and closes a series switch at a frequency well above the signal's bandwidth. When it is closed the output equals the input (slightly attenuated), when open it is zero. The output is therefore a square wave whose height is proportional to the input:

$$
v_{out,\,\text{peak}} = v_{in}\,\frac{R_L}{R_L + r_{ds(\text{on})}} .
$$

A capacitor then removes the DC component, and an AC amplifier, whose own offset and drift do not matter any more, raises the level. A synchronous switch at the output can restore the DC.

<!-- visual:f6-5 -->

> **Worked example 6.10: a 5 mV DC signal chopped by device D**
>
> Input $v_{in} = 5\ \text{mV}$ DC, series switch with $r_{ds(\text{on})} = 322\ \Omega$ (gate held at the source level), load $R_L = 100\ \text{k}\Omega$, 50 per cent duty cycle.
>
> Transmission: $100/(100 + 0.322) = 0.99679$, so the high level is $4.984\ \text{mV}$. The low level is 0.
>
> The Fourier series of a 0-to-$H$ square wave of 50 per cent duty cycle is a DC term $H/2$ plus sine terms; the fundamental has peak amplitude $2H/\pi$. After the DC-blocking capacitor the fundamental has peak amplitude $2 \times 4.984/\pi = 3.173\ \text{mV}$. The AC amplifier's gain multiplies this, and a synchronous detector restores a DC level proportional to the 5 mV input.

### Limitations of the JFET switch

- The on-resistance depends on the signal (Worked example 6.9), so the switch is only linear for loads much larger than $r_{ds(\text{on})}$.
- A gate control signal couples through the gate capacitance as a spike on the output at each transition (charge injection); this shows up as noise in the chopper. The magnitude depends on the device and is not estimated here.
- The gate must never be driven positive relative to the source.

## 6.8 Exercises

1. **(Concept)** Explain, with reference to the pn junction, why the gate current of a JFET is very small. What changes if $V_{GS}$ is taken to $+0.6\ \text{V}$, and why does the course advise against this?
2. **(Computation)** A JFET has $I_{DSS} = 12\ \text{mA}$ and $V_{\text{off}} = -3\ \text{V}$. At $V_{GS} = -1\ \text{V}$ find $I_D$, $V_{DS(\text{sat})}$ and $g_m$ (saturation), and state the value of $g_m$ at $V_{GS} = 0$.
3. **(Computation)** A curve tracer shows $I_{DSS} = 8\ \text{mA}$ and a current of $0.5\ \text{mA}$ at $V_{GS} = -2.2\ \text{V}$. Estimate $V_{\text{off}}$.
4. **(Proof)** Show that, for $I_D = I_{DSS}(1 - V_{GS}/V_{\text{off}})^2$, the secant slope $\Delta I_D/\Delta V_{GS}$ between $V_{GS} = a$ and $V_{GS} = b$ equals the derivative $g_m$ evaluated at $(a + b)/2$. What does this say about reading $g_m$ from two adjacent tracer curves?
5. **(Computation)** A self-biased JFET with $I_{DSS} = 6\ \text{mA}$ and $V_{\text{off}} = -3\ \text{V}$ has $R_S = 1\ \text{k}\Omega$. Find $I_D$ and $V_{GS}$ with the closed formula and check by substitution. Then repeat for $R_S = 2\ \text{k}\Omega$ and comment on the trend.
6. **(Design)** Using the course's method 2, design a bias for the device of Exercise 5 with $V_{DD} = 12\ \text{V}$ and $V_{DSQ} = 5.5\ \text{V}$: find $R_S$, $I_{DQ}$, $V_{GS}$, $R_D$, and the bypassed gain.
7. **(Computation)** (Adapted from Problem Set 3, Problem 4.) A JFET with $I_{DSS} = 10\ \text{mA}$ and $V_{\text{off}} = -4\ \text{V}$ is biased from $V_{DD} = 18\ \text{V}$ by a divider $R_1 = 160\ \text{k}\Omega$, $R_2 = 40\ \text{k}\Omega$, with $R_S = 1.5\ \text{k}\Omega$ and $R_D = 2.2\ \text{k}\Omega$. Find $V_G$, $V_{GS}$, $I_D$ and $V_{DS}$, and check that the device is saturated.
8. **(Derivation)** Show that the source resistor needed for a target current $I_D = x I_{DSS}$ in self-bias is $R_S = (|V_{\text{off}}|/I_{DSS})\,(1 - \sqrt x)/x$. Evaluate the factor $(1-\sqrt x)/x$ for $x = 0.1,\ 0.25,\ 0.5$, and for device D give the three resistances.
9. **(Application)** Two devices of the same type have $(I_{DSS}, V_{\text{off}}) = (4\ \text{mA}, -2\ \text{V})$ and $(12\ \text{mA}, -6\ \text{V})$. Compare the drain currents with (a) self-bias with $R_S = 1.5\ \text{k}\Omega$, and (b) divider bias with $V_G = 6\ \text{V}$ and $R_S = 6\ \text{k}\Omega$.
10. **(Computation)** A common-source stage has $g_m = 3\ \text{mS}$, $R_D = 4.7\ \text{k}\Omega$, $R_S = 1\ \text{k}\Omega$. Find the gain (a) with $R_S$ bypassed and no load, (b) with $R_S$ unbypassed and no load, (c) bypassed, with a 10 k$\Omega$ load resistor connected through a large capacitor, (d) as in (c), with $r_{ds} = 40\ \text{k}\Omega$ included.
11. **(Derivation)** Derive the source follower's output resistance $R_S/(1 + g_m R_S)$ by applying a test current to the source node, and evaluate it for $g_m = 2\ \text{mS}$, $R_S = 2.2\ \text{k}\Omega$, together with the voltage gain.
12. **(Application)** The follower of Exercise 11 has $R_S$ replaced by 4.7 k$\Omega$ and is loaded by a 1 k$\Omega$ load (through a coupling capacitor). Find the voltage gain and compare with the unloaded value.
13. **(Application)** For the bypassed stage of Worked example 6.5 ($R_S = 3.9\ \text{k}\Omega$, $g_m = 1.031\ \text{mS}$), how large must $C_2$ be so that the pole is at 20 Hz? What is the corner of an input coupling capacitor of 0.1 µF with $R_G = 10\ \text{k}\Omega$?
14. **(Application)** Design a current source for 1 mA from device D, and find its output resistance if $r_{ds} = 80\ \text{k}\Omega$. How much does the current change if the load voltage changes by 5 V?
15. **(Application)** Device D is used as a series switch for a $\pm 1\ \text{V}$ signal into $R_L = 47\ \text{k}\Omega$ (Worked example 6.9). Find the on-state resistance at the two peaks and the off-state gate voltage; then find the smallest $R_L$ so that the transmission varies by less than 1 per cent between the peaks.
16. **(Application)** A chopper uses device D (322 $\Omega$ on-resistance) to chop a 5 mV DC input into 100 k$\Omega$ at 50 per cent duty cycle. Find the peak of the high level and the amplitude of the fundamental. What is the DC component?
17. **(Derivation)** Derive the common-gate voltage gain formula from the incremental model, and evaluate it for $g_m = 1.463\ \text{mS}$, $R_S = 1.533\ \text{k}\Omega$, $R_L = 4.7\ \text{k}\Omega$, $R_i = 600\ \Omega$.
18. **(Concept)** From the course's laboratory questions: give three reasons for preferring a JFET to a BJT, and one reason for preferring a BJT.

### Solutions

> **Solution 6.1**
>
> The gate is a p-type region against an n-type channel. With $V_{GS} \le 0$ the junction is reverse biased, so only the tiny reverse leakage current of a diode flows: there is no forward injection of carriers. With $V_{GS} = +0.6\ \text{V}$ the junction is a forward-biased diode, conducts, and the input looks like a diode with low resistance and a non-linear current-voltage relation. The amplifier then loses the low-current, high-impedance, low-noise properties for which a JFET was chosen, so the course advises against it.

> **Solution 6.2**
>
> $I_D = 12\ \text{mA}\,(1 - 1/3)^2 = 12\ \text{mA} \times 4/9 = 5.333\ \text{mA}$. $V_{DS(\text{sat})} = V_{GS} - V_{\text{off}} = -1 + 3 = 2\ \text{V}$. $g_m = (2 \times 12/3)(1 - 1/3) = 8\ \text{mS} \times 2/3 = 5.333\ \text{mS}$. At $V_{GS} = 0$: $g_m = 2 I_{DSS}/|V_{\text{off}}| = 8\ \text{mS}$.

> **Solution 6.3**
>
> $\sqrt{0.5/8} = \sqrt{0.0625} = 0.25$. Then $V_{\text{off}} = V_{GS}/(1 - 0.25) = -2.2/0.75 = -2.933\ \text{V}$. Check: $8(1 - 2.2/2.933)^2 = 8 \times 0.0625 = 0.5\ \text{mA}$.

> **Solution 6.4**
>
> Write $I_D = I_{DSS}(V_{GS} - V_{\text{off}})^2/V_{\text{off}}^2 = c\,(V - V_0)^2$ with $c = I_{DSS}/V_{\text{off}}^2$ and $V_0 = V_{\text{off}}$. Then the secant slope is $\dfrac{I_D(b) - I_D(a)}{b - a} = c\,\dfrac{(b - V_0)^2 - (a - V_0)^2}{b - a} = c\,[(b - V_0) + (a - V_0)] = 2c\left(\dfrac{a + b}{2} - V_0\right)$, using the difference of squares $p^2 - q^2 = (p - q)(p + q)$ with $p = b - V_0$ and $q = a - V_0$. The derivative is $dI_D/dV = 2c(V - V_0)$, so the secant slope equals the derivative at $V = (a+b)/2$. The consequence is that the $\Delta I_D/\Delta V_{GS}$ reading from adjacent tracer curves is exactly $g_m$ at the mid-step gate voltage, which is the bias to assign to it (if the device obeys the square law).

> **Solution 6.5**
>
> $R_S = 1\ \text{k}\Omega$: $k = I_{DSS}R_S/|V_{\text{off}}| = 6 \times 1/3 = 2$. Then $x = (5 - 3)/8 = 0.25$, $I_D = 1.5\ \text{mA}$, $V_{GS} = -1.5\ \text{V}$. Check: $6\,(1 - 1.5/3)^2 = 6 \times 0.25 = 1.5\ \text{mA}$.
>
> $R_S = 2\ \text{k}\Omega$: $k = 4$, $x = (9 - \sqrt{17})/32 = 0.1524$, $I_D = 0.914\ \text{mA}$, $V_{GS} = -1.829\ \text{V}$. Check: $6\,(1 - 1.829/3)^2 = 6 \times 0.1524 = 0.914\ \text{mA}$.
>
> Doubling $R_S$ lowers $I_D$ only from 1.5 to 0.91 mA (it does not halve it) because the larger resistor pulls $V_{GS}$ more negative and reduces the current that flows through it: the self-correcting action of negative feedback.

> **Solution 6.6**
>
> $R_S = |V_{\text{off}}|/I_{DSS} = 3/6\ \text{mA} = 500\ \Omega$. $I_{DQ} = 0.382 \times 6 = 2.292\ \text{mA}$, $V_{GS} = -2.292 \times 0.5 = -1.146\ \text{V}$. The total resistance is $(12 - 5.5)/2.292\ \text{mA} = 2.836\ \text{k}\Omega$, so $R_D = 2.836 - 0.5 = 2.336\ \text{k}\Omega$ (use 2.4 k$\Omega$ or 2.2 k$\Omega$). The transconductance is $g_m = (2 \times 6/3)(1 - 0.382) = 4 \times 0.618 = 2.472\ \text{mS}$, so the bypassed gain is $-g_m R_D = -5.77$. Saturation check: $V_{GS} - V_{\text{off}} = 1.854\ \text{V} < 5.5\ \text{V}$.

> **Solution 6.7**
>
> $V_G = 18 \times 40/200 = 3.6\ \text{V}$. Since $V_{GS} = V_G - I_D R_S$, $I_D R_S = 3.6 - V_{GS}$. In milliamperes and kilo-ohms, $10\,(1 + V_{GS}/4)^2 \times 1.5 = 3.6 - V_{GS}$, that is $15\,(1 + V_{GS}/2 + V_{GS}^2/16) = 3.6 - V_{GS}$, so $0.9375\,V_{GS}^2 + 8.5\,V_{GS} + 11.4 = 0$. The roots are $V_{GS} = (-8.5 \pm 5.431)/1.875$, that is $-1.637\ \text{V}$ or $-7.43\ \text{V}$. The second is below $V_{\text{off}}$ and is rejected. Then $I_D = 10\,(1 - 1.637/4)^2 = 3.491\ \text{mA}$. Check: $I_D R_S = 5.237\ \text{V} = 3.6 + 1.637$. $V_{DS} = 18 - 3.491 \times (2.2 + 1.5) = 5.08\ \text{V}$. Saturation needs $V_{DS} > V_{GS} - V_{\text{off}} = -1.637 + 4 = 2.363\ \text{V}$: satisfied.

> **Solution 6.8**
>
> With $I_D = x I_{DSS}$ the transfer law gives $\sqrt x = 1 - V_{GS}/V_{\text{off}} = 1 - |V_{GS}|/|V_{\text{off}}|$, so $|V_{GS}| = |V_{\text{off}}|(1 - \sqrt x)$. Then $R_S = |V_{GS}|/I_D = |V_{\text{off}}|(1 - \sqrt x)/(x I_{DSS})$.
>
> $x = 0.1$: $(1 - 0.3162)/0.1 = 6.838$. $x = 0.25$: $0.5/0.25 = 2$. $x = 0.5$: $(1 - 0.7071)/0.5 = 0.5858$. For device D the scale is $|V_{\text{off}}|/I_{DSS} = 644.4\ \Omega$, so $R_S = 4.407\ \text{k}\Omega$, $1.289\ \text{k}\Omega$ and $377.5\ \Omega$.
>
> Check with $x = 0.382$: $(1 - 0.618)/0.382 = 1.000$, the method-2 value $R_S = |V_{\text{off}}|/I_{DSS}$.

> **Solution 6.9**
>
> (a) Self-bias with $R_S = 1.5\ \text{k}\Omega$: device 1 has $k = 4 \times 1.5/2 = 3$; device 2 has $k = 12 \times 1.5/6 = 3$. The same $k$ gives the same $x = (7 - \sqrt{13})/18 = 0.1886$. So $I_D = 0.754\ \text{mA}$ and $2.263\ \text{mA}$: a ratio of 3, the same as the ratio of the $I_{DSS}$ values.
>
> (b) Divider bias with $V_G = 6\ \text{V}$, $R_S = 6\ \text{k}\Omega$: solve $I_{DSS}(1 - V_{GS}/V_{\text{off}})^2 R_S = 6 - V_{GS}$ for each device. Device 1 gives $V_{GS} = -0.926\ \text{V}$, $I_D = 1.154\ \text{mA}$; device 2 gives $V_{GS} = -3.788\ \text{V}$, $I_D = 1.631\ \text{mA}$: a ratio of 1.41. Check device 1: $(6 + 0.926)/6\ \text{k}\Omega = 1.154\ \text{mA}$.
>
> The large resistor and the positive $V_G$ reduce the spread of the drain current from a factor 3 to a factor 1.4, at the price of a higher supply voltage: the source of device 2 sits at $V_G - V_{GS} = 6 + 3.788 = 9.79\ \text{V}$, and keeping it saturated needs $V_{DS} > V_{GS} - V_{\text{off}} = 2.21\ \text{V}$ on top of that, so the drain must be at about 12 V or more.

> **Solution 6.10**
>
> (a) $-g_m R_D = -3 \times 4.7 = -14.1$. (b) $-14.1/(1 + 3 \times 1) = -3.525$. (c) The effective load is $4.7\ \text{k}\Omega \parallel 10\ \text{k}\Omega = 3.197\ \text{k}\Omega$, so $A_v = -3 \times 3.197 = -9.59$. (d) $3.197\ \text{k}\Omega \parallel 40\ \text{k}\Omega = 2.961\ \text{k}\Omega$ and $A_v = -8.88$. The load reduced the gain by 32 per cent, and $r_{ds}$ by a further 7 per cent.

> **Solution 6.11**
>
> Set $v_{in} = 0$ (gate at signal ground) and force a current $i_t$ into the source node. The node voltage is $v_t$, so $v_{gs} = -v_t$. KCL: the test current plus the transistor's current into the source node equals the current in $R_S$: $i_t + g_m v_{gs} = v_t/R_S$, so $i_t = v_t/R_S + g_m v_t$. Hence $R_o = v_t/i_t = 1/(g_m + 1/R_S) = R_S/(1 + g_m R_S)$.
>
> Numbers: $g_m R_S = 4.4$, $R_o = 2.2\ \text{k}\Omega/5.4 = 407.4\ \Omega$ (equal to $500\ \Omega \parallel 2200\ \Omega$). Gain $A_v = 4.4/5.4 = 0.8148$.

> **Solution 6.12**
>
> The effective $R_S$ is $4.7\ \text{k}\Omega \parallel 1\ \text{k}\Omega = 824.6\ \Omega$. $g_m R_S' = 2 \times 0.8246 = 1.649$, so $A_v = 1.649/2.649 = 0.6225$. Unloaded with 4.7 k$\Omega$, $g_m R_S = 9.4$ and $A_v = 9.4/10.4 = 0.904$. The load reduces the gain of the follower from 0.904 to 0.623: the follower's output resistance is about $1/g_m \parallel R_S = 500 \parallel 4700 = 452\ \Omega$, which is not small compared with 1 k$\Omega$.

> **Solution 6.13**
>
> The pole is at $1/(2\pi C_2 (R_S \parallel 1/g_m))$, with $R_S \parallel 1/g_m = 3.9\ \text{k}\Omega \parallel 970\ \Omega = 777\ \Omega$ (using $1/g_m = 1/1.031\ \text{mS} = 970\ \Omega$). For 20 Hz, $C_2 = 1/(2\pi \times 20 \times 777) = 10.2\ \mu\text{F}$. With a 1 µF capacitor the pole is at 205 Hz, as found before. For the input: $f = 1/(2\pi \times 10\ \text{k}\Omega \times 0.1\ \mu\text{F}) = 159\ \text{Hz}$, so with a low-resistance gate resistor the corner has risen 100-fold; the large resistor is the reason a JFET stage can use a small input capacitor.

> **Solution 6.14**
>
> For 1 mA, $R_S = 3.867\ \text{k}\Omega$ (Worked example 6.3). Then $g_m = 1.0345\ \text{mS}$ and $g_m R_S = 4.0$, so $R_{out} = 80\ \text{k}\Omega \times 5 + 3.867\ \text{k}\Omega = 403.9\ \text{k}\Omega$. A 5 V change in drain voltage changes the current by $5/403.9\ \text{k}\Omega = 12.4\ \mu\text{A}$, or 1.2 per cent of 1 mA.

> **Solution 6.15**
>
> At $v_s = -1\ \text{V}$ and $v_s = +1\ \text{V}$ with $V_G = -1\ \text{V}$: $V_{GS} = 0$ and $-2\ \text{V}$, so $r_{ds(\text{on})} = 322\ \Omega$ and $492\ \Omega$. Off-state gate voltage: $V_G \le -1 - 5.8 = -6.8\ \text{V}$. Transmission: $0.9932$ and $0.9896$.
>
> Requirement: the transmissions differ by less than 0.01 (one percentage point). The difference is $R_L/(R_L + 322) - R_L/(R_L + 492) = 170\,R_L/[(R_L + 322)(R_L + 492)]$. Setting it equal to 0.01 and multiplying out gives $R_L^2 - 16186\,R_L + 158424 = 0$, whose large root is $R_L = 16176\ \Omega$. For larger loads the difference is smaller (for example $20\ \text{k}\Omega$ gives 0.0082), so the smallest acceptable load is about 16.2 k$\Omega$.

> **Solution 6.16**
>
> High level: $5\ \text{mV} \times 100/(100.322) = 4.984\ \text{mV}$. Fundamental amplitude $(2/\pi) \times 4.984 = 3.173\ \text{mV}$. DC component $4.984/2 = 2.492\ \text{mV}$, which the coupling capacitor blocks.

> **Solution 6.17**
>
> The model of Section 6.5 applies. KCL at the source node gives $v_s = v_{in}/(1 + g_m R_i + R_i/R_S)$ and $v_{out} = g_m v_s R_L$, so $A_v = g_m R_L/(1 + g_m R_i + R_i/R_S)$. Numbers: $g_m R_L = 1.463 \times 4.7 = 6.876$; $g_m R_i = 0.878$; $R_i/R_S = 600/1533 = 0.391$; denominator $2.269$; $A_v = 3.03$.

> **Solution 6.18**
>
> Three reasons for a JFET, from the course's description of its use: low noise, high input resistance and low input current (at the gate). A reason for a BJT: much larger transconductance for the same current ($g_m = I_C/V_T$ against $g_m \propto \sqrt{I_D}$), so more voltage gain per stage. (A JFET's $I_{DSS}$ and $V_{\text{off}}$ also vary widely from device to device, which complicates its biasing, though a BJT's $\beta$ is no better.)

## 6.9 Summary

A JFET is a voltage-controlled current source whose gate is a reverse-biased junction. It has a cutoff voltage $V_{\text{off}}$ and a saturation current $I_{DSS}$, both device-specific. In saturation ($V_{DS} > V_{GS} - V_{\text{off}}$) the drain current is $I_D = I_{DSS}(1 - V_{GS}/V_{\text{off}})^2$, with transconductance $g_m = 2\sqrt{I_{DSS}I_D}/|V_{\text{off}}|$. Below that voltage the device is a voltage-controlled resistor.

- Measure $I_{DSS}$ and $V_{\text{off}}$ on the curve tracer with negative gate steps, a zeroed $V_{GS} = 0$ curve, and a 0.15 W, 25 V setting.
- Self-bias uses $V_{GS} = -I_D R_S$; the solution is $x = [(2k+1) - \sqrt{4k+1}]/(2k^2)$ with $x = I_D/I_{DSS}$, $k = I_{DSS}R_S/|V_{\text{off}}|$. Method 2 of the course sets $R_S = |V_{\text{off}}|/I_{DSS}$ and gives $I_D = 0.382\,I_{DSS}$.
- Gains: common source $-g_m R_L/(1 + g_m R_S)$, follower $g_m R_S/(1 + g_m R_S)$ with $R_o = (1/g_m)\parallel R_S$, common gate $g_m R_L/(1 + g_m R_i + R_i/R_S)$; the input impedance is $R_G$ for the first two.
- A source resistor raises a JFET current source's output resistance by $(1 + g_m R_S)$.
- As a switch the JFET needs a gate drive that follows the signal; chopper and MUX circuits are arrangements of such switches, and the 4066 is the integrated version.

## Sources

Course: MIT OpenCourseWare, [6.101 Introductory Analog Electronics Laboratory, Spring 2007](https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/), course materials by Ron Roscoe. Materials used:

- Laboratory No. 3, Experiment 4 ("Field-effect Transistors"): the 2N5459, curve-tracer measurement of the drain characteristics, $V_{GS(\text{off})}$ and $I_{DSS}$, the self-bias amplifier of Figure 2, load lines with and without $R_S$, the gain and input-impedance questions; with the attached curve-tracer appendix (the 575 set-up chart and the FET transconductance example).
- Handout "JFET Amplifier Configurations" by Ron Roscoe: the common-source, common-drain and common-gate amplifiers with hybrid-$\pi$ equivalent circuits and gain formulas, the low-frequency equation chart, graphical biasing methods 1 and 2, the small-signal $g_m$ calculation, and the three source-follower examples.
- Problem Set 3 and its solutions (Problem 4, the divider-biased JFET); Quiz 1 (the 2N5459 amplifier question set, including the question on reasons for preferring a JFET to a BJT).
- Laboratory No. 6, Experiment 1 (control amplifier): the 4066 analog switch and the supply note.
- The course syllabus and readings list: the JFET unit (operation, V-I characteristics, FET switch, chopper, MUX, incremental model, biasing, JFET current source), with readings from Neamen, *Microelectronic Circuit Analysis and Design*, 3rd ed. (McGraw-Hill, 2006), and Cathey.

Exercise 7 is adapted from Problem Set 3, Problem 4 (with our numbers); Exercises 1 to 6 and 8 to 17 are ours; Exercise 18 follows the question in the course's quiz. The device D numbers are those of the course's source-follower examples; the curve-tracer data of Worked example 6.2, the divider-bias examples and the current-source and switch examples use our own numbers or assumed values (for example $r_{ds} = 50\ \text{k}\Omega$).

Supplementary (beyond the course's retained materials, standard device theory): the square-law model of the ohmic-region current and its consistency with the saturation square law; the output resistance of a source-degenerated current source; the description of the 4066 as a CMOS bilateral switch; and the chopper analysis (the course lists the topic but gives no circuit).
