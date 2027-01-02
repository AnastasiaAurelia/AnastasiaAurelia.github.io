## 5.1 A small signal riding on a bias point

Chapter 4 ended with a transistor sitting quietly at its operating point. In the circuit of Laboratory No. 3, Figure 1b, a 2N3904 carries $I_C = 1.0$ mA from a 15 V supply through a 6.8 kΩ collector resistor, with a 1 kΩ emitter resistor and a two-resistor divider holding the base. The collector sits near 8.2 V. Nothing moves. That is what a bias circuit is for.

Now connect a function generator to the base through a capacitor and set it to a 1 kHz sine wave of a few millivolts. The collector voltage starts to swing, and the swing is much bigger than the input. Laboratory No. 3 asks you to measure how much bigger, with the emitter resistor in place (Experiment 2) and with a large capacitor across it (Experiment 3). The course handout for Experiment 3 promises that the second arrangement "easily yields gains of –200 to –300". To predict numbers like that, and to say when they will fail, you need a new kind of model.

The transistor is a thoroughly nonlinear device. Its collector current depends exponentially on the base-emitter voltage (Section 4.3). Solving the exponential equations each time we want a gain would be miserable, and it would hide the structure of the answer. The way out is the idea behind every small-signal model in electronics: if the signal is small enough, the curved characteristic looks straight over the little range the signal explores, and a straight characteristic is a resistor or a controlled source. The whole chapter rests on that idea.

### Total, DC and signal quantities

To keep the bookkeeping honest we need three kinds of symbol for every voltage and current. The course and its textbook follow a standard convention, and so shall we:

- $v_{BE}$, $i_C$ (lower-case letter, upper-case subscript): the **total** instantaneous quantity, what an oscilloscope set to DC coupling shows.
- $V_{BE}$, $I_C$ (both upper case): the **DC** or quiescent value, the operating point found in Chapter 4.
- $v_{be}$, $i_c$ (both lower case): the **signal**, the small change on top of the DC value, what the oscilloscope shows on AC coupling.

They are related by simple addition: $v_{BE} = V_{BE} + v_{be}$ and $i_C = I_C + i_c$. For sinusoidal signals we shall also write phasor amplitudes with the same lower-case symbols; the context always makes clear which is meant.

### The small-signal procedure

With this notation, every amplifier problem in the chapter is solved by the same four steps.

1. **DC analysis.** Treat every capacitor as an open circuit (a capacitor passes no steady current) and find the Q-point $I_C$, $V_{CE}$ with the methods of Chapter 4.
2. **Small-signal parameters.** From $I_C$, compute the parameters of the linear transistor model: $g_m$, $r_\pi$ and $r_o$ (Section 5.2).
3. **Small-signal circuit.** Redraw the circuit for signals only. Every DC supply becomes a short circuit to ground (its voltage does not change, so it carries no signal voltage), and every large coupling or bypass capacitor becomes a short circuit (at signal frequencies its reactance is negligible). Replace the transistor by its model.
4. **Linear analysis.** Solve the resulting linear circuit for gain, input resistance and output resistance with Ohm's law and Kirchhoff's laws.

Step 3 deserves a word of justification, because "replace the supply by a short" surprises people. The principle is *superposition*: once the transistor has been replaced by a linear model, the circuit is linear, so the response to the DC sources plus the signal source is the sum of the responses to each separately. The DC part was found in step 1. For the signal part we switch off the DC sources, and a switched-off ideal voltage source is a short circuit. Superposition is legal only because the model is linear, which is why step 2 must come before step 3, and why the whole method fails when the signal is too big to be "small". Section 5.2 makes "small" precise.

The capacitor rule is an approximation that holds in the **mid-band** of frequencies. At low frequencies the coupling and bypass capacitors are no longer short circuits (Section 5.7), and at high frequencies the transistor's own internal capacitances, which the mid-band model ignores, take over (Section 5.9). Between the two, the gain is flat, and that flat gain is what Sections 5.4 to 5.6 compute.

## 5.2 The low-frequency hybrid-pi model

### The problem: a straight line through a curve

In the forward active region, the collector current depends on the base-emitter voltage as

$$
i_C = I_S\,e^{v_{BE}/V_T},
$$

where $I_S$ is the saturation current and $V_T = kT/q \approx 26$ mV is the thermal voltage (Section 4.3; Problem Set 3 tells you to assume $V_T = 26$ mV, and we do so throughout). Split the total voltage into its DC and signal parts, $v_{BE} = V_{BE} + v_{be}$. The exponential of a sum is a product of exponentials, so

$$
i_C = I_S\,e^{V_{BE}/V_T}\,e^{v_{be}/V_T} = I_C\,e^{v_{be}/V_T},
$$

because $I_S e^{V_{BE}/V_T}$ is exactly the quiescent current $I_C$. This is an exact consequence of the exponential law; nothing has been approximated yet. Now expand the exponential in its Taylor series, $e^x = 1 + x + x^2/2 + x^3/6 + \cdots$:

$$
i_C = I_C\left(1 + \frac{v_{be}}{V_T} + \frac{1}{2}\left(\frac{v_{be}}{V_T}\right)^2 + \cdots\right).
$$

If $|v_{be}| \ll V_T$, the squared and higher terms are negligible next to the linear one, and

$$
i_C \approx I_C + \frac{I_C}{V_T}\,v_{be}, \qquad\text{so}\qquad i_c = \frac{I_C}{V_T}\,v_{be} .
$$

The signal current is proportional to the signal voltage. The transistor, for small signals, has become a linear device.

<!-- visual:f5-1 -->

The left panel of Figure f5-1 shows what this means geometrically. The curve is the exponential $i_C(v_{BE})$; the Q-point sits on it; the straight line is the tangent at the Q-point. A small signal moves the operating point a little way along the curve, and over that short distance the curve and its tangent are indistinguishable. The slope of the tangent is the coefficient $I_C/V_T$ we just found. Notice also that the curve is steeper at higher currents, so the slope depends on where the Q-point is. The small-signal model is always a model *at a particular operating point*.

### How small is small?

The first neglected term tells us. Put a sinusoid on the base, $v_{be} = V_p\cos\omega t$. The squared term is

$$
\frac{I_C}{2}\left(\frac{V_p}{V_T}\right)^2\cos^2\omega t = \frac{I_C V_p^2}{4V_T^2}\big(1 + \cos 2\omega t\big),
$$

using $\cos^2\theta = (1 + \cos 2\theta)/2$. It adds a small DC shift and a component at *twice* the signal frequency, the **second harmonic**. The fundamental has amplitude $I_C V_p/V_T$. The ratio of second harmonic to fundamental, the second-harmonic distortion, is therefore

$$
\mathrm{HD}_2 = \frac{I_C V_p^2/(4V_T^2)}{I_C V_p/V_T} = \frac{V_p}{4V_T} .
$$

With $V_T = 26$ mV, a peak base-emitter signal of 5 mV gives $5/104 = 4.8$ per cent distortion, and 1 mV gives 0.96 per cent. For one per cent distortion the peak signal must stay below $0.01 \times 4 \times 26 = 1.04$ mV. "Small signal" for a bipolar transistor means a base-emitter signal of a few millivolts at most. That is a severe limit, and Section 5.8 shows how it constrains real amplifiers.

### Transconductance

The coefficient we found is the most important number in this chapter. It is called the **transconductance** and written $g_m$:

$$
g_m = \frac{\partial i_C}{\partial v_{BE}}\bigg|_{Q} = \frac{I_C}{V_T} .
$$

It is a *conductance* (current over voltage, measured in siemens, S, which the course's solutions write as "mho") that relates a current at one port to a voltage at another, hence "trans". Its value depends on nothing but the DC collector current and the temperature. Two transistors of the same type with wildly different betas have the same $g_m$ at the same collector current. The course's Experiment 3 handout puts it in words: the transconductance "equals $|I_C|/V_T$", and if the bias holds $I_C$ steady, so is $g_m$.

### The input resistance $r_\pi$

A signal voltage at the base also draws a signal current into the base. In the forward active region, a small change of base current produces a change of collector current $\beta_o$ times larger, where $\beta_o = \Delta I_C/\Delta I_B$ is the small-signal current gain of Section 4.4 (datasheets' $h_{fe}$). So $i_b = i_c/\beta_o = g_m v_{be}/\beta_o$, and the base-emitter junction looks, to the signal, like a resistance

$$
r_\pi = \frac{v_{be}}{i_b} = \frac{\beta_o}{g_m} = \frac{\beta_o V_T}{I_C} .
$$

Unlike $g_m$, $r_\pi$ carries the transistor-to-transistor spread of beta. It also falls as the current rises. The relation $\beta_o = g_m r_\pi$ appears on its own in the course's Experiment 3 handout, and it is the bridge between the two ways of drawing the model below.

A related quantity appears again and again: the resistance seen looking *into the emitter*, $r_e = r_\pi/(\beta_o + 1)$. Since $\beta_o + 1 \approx \beta_o$, $r_e \approx 1/g_m = V_T/I_C$, which is 26 Ω at 1 mA. The signal voltage from base to emitter divided by the emitter current is $r_e$, just as the same voltage divided by the base current is $r_\pi$.

### The output resistance $r_o$

Section 4.3 found that the Early effect tilts the output characteristics: at fixed $v_{BE}$, the collector current grows slowly with $v_{CE}$, with slope $I_C/V_A$. To a signal, that slope is a conductance from collector to emitter, the **output resistance**

$$
r_o = \frac{V_A}{I_C} .
$$

For a small-signal transistor with $V_A$ of about 100 V it is 100 kΩ at 1 mA. It is often much larger than the resistors connected to the collector, in which case the course's equation chart notes that it may be ignored: "[if $r_o \gg R_L$]".

### The model

Assemble the three pieces. Between base and emitter, a resistor $r_\pi$. From collector to emitter, a current source of value $g_m v_\pi$, where $v_\pi$ is the signal voltage across $r_\pi$ (equal to $v_{be}$ in this simple model), in parallel with $r_o$. This is the **low-frequency hybrid-pi model**, shown in the right panel of Figure f5-1. The name comes from the shape of the full high-frequency version, which looks like the Greek letter π (Section 5.9), and from the mixture ("hybrid") of resistances and conductances in it.

There is a second, equivalent way to draw the current source. Since $v_\pi = i_b r_\pi$,

$$
g_m v_\pi = g_m r_\pi\,i_b = \beta_o\,i_b .
$$

A current source controlled by the base voltage with strength $g_m$ and a current source controlled by the base current with strength $\beta_o$ are the *same* element in this circuit. Use whichever makes the algebra shorter: the $g_m v_\pi$ form when the emitter is grounded, the $\beta_o i_b$ form when there is something in the emitter lead. Problem Set 3, Problem 3 asks you to express the dependent source "in terms of $\beta$ and $i_b$" for exactly this reason.

> **Key idea: the hybrid-pi parameters**
>
> At a collector current $I_C$, with small-signal current gain $\beta_o$ and Early voltage $V_A$:
>
> $g_m = I_C/V_T$, $\quad r_\pi = \beta_o/g_m = \beta_o V_T/I_C$, $\quad r_o = V_A/I_C$, $\quad r_e = r_\pi/(\beta_o + 1) \approx 1/g_m$.
>
> The model is $r_\pi$ from base to emitter and a current source $g_m v_\pi = \beta_o i_b$ from collector to emitter, in parallel with $r_o$. All four numbers depend on the Q-point.

For a PNP transistor the same model applies unchanged, with $I_C$ replaced by $|I_C|$: the small-signal circuit contains only *changes*, and a linear model does not care which way the DC current flows.

> **Worked example 5.1: the Laboratory No. 3 transistor**
>
> The Figure 1b circuit of Laboratory No. 3 is biased at $I_C = 1.0$ mA. Take $\beta_o = 150$ and $V_A = 100$ V for the transistor.
>
> Transconductance: $g_m = 1.0\ \text{mA}/26\ \text{mV} = 0.03846$ S $= 38.46$ mS.
>
> Input resistance: $r_\pi = 150/0.03846\ \text{S} = 3900\ \Omega$. Check with the other form: $\beta_o V_T/I_C = 150 \times 0.026/0.001 = 3900\ \Omega$.
>
> Output resistance: $r_o = 100\ \text{V}/1.0\ \text{mA} = 100\ \text{k}\Omega$.
>
> Emitter resistance: $r_e = 3900/151 = 25.83\ \Omega$, close to $1/g_m = 26\ \Omega$.
>
> As a cross-check against the course's own numbers, the Problem Set 3 solutions evaluate a transistor with $\beta = 180$ at $I_{CQ} = 2.8$ mA and find $r_\pi = (180)(0.026\ \text{V})/2.8\ \text{mA} = 1.67\ \text{k}\Omega$ and $g_m = 108$ mS. The same formulas give $1671\ \Omega$ and $107.7$ mS.

### Assumptions and limits

The model is valid only when three conditions hold together. The transistor must be in the forward active region at every instant of the signal, not just at the Q-point. The base-emitter signal must be small compared with $V_T$, in the sense made precise by $\mathrm{HD}_2 = V_p/(4V_T)$. And the frequency must be low enough that the charge stored in the junctions does not matter, which Section 5.9 quantifies. A fourth, quieter assumption is that $\beta_o$ is a constant at the Q-point; Section 4.4 showed it varies with current, so $r_\pi$ computed from a curve-tracer $\beta_o$ measured at a different current is only approximate.

## 5.3 The h-parameter model

### Why a second model?

The hybrid-pi model is built from physics: an exponential junction and the Early effect. Before transistor physics was routine, and still on many datasheets, transistors were described instead by what you can *measure* at their terminals with simple instruments. The course's syllabus lists these **h-parameters** (hybrid parameters) as a separate topic after the hybrid-pi circuit, and you have already met one of them: the Tektronix 575 set-up chart in Laboratory No. 2 names the small-signal current gain $h_{fe}$ (and $h_{21e}$), and the large-signal gain $h_{FE}$ (Section 4.4). It is worth knowing the whole set, both to read datasheets and to see exactly what the hybrid-pi model leaves out.

### Definition

Treat the common-emitter transistor as a **two-port**: an input port (base to emitter) and an output port (collector to emitter). Of the four small-signal quantities $v_{be}$, $i_b$, $v_{ce}$, $i_c$, choose $i_b$ and $v_{ce}$ as the independent variables. Any linear two-port then obeys

$$
\begin{aligned}
v_{be} &= h_{ie}\,i_b + h_{re}\,v_{ce},\\
i_c &= h_{fe}\,i_b + h_{oe}\,v_{ce} .
\end{aligned}
$$

The subscripts are mnemonic: $i$ for input, $r$ for reverse, $f$ for forward, $o$ for output, and the second letter $e$ for the common-emitter connection. Each parameter is defined, and measured, by setting one independent variable to zero:

- $h_{ie} = v_{be}/i_b$ with $v_{ce} = 0$: the input resistance with the output short-circuited (to signals). Unit: ohms.
- $h_{fe} = i_c/i_b$ with $v_{ce} = 0$: the short-circuit forward current gain. Dimensionless.
- $h_{re} = v_{be}/v_{ce}$ with $i_b = 0$: the reverse voltage ratio with the input open-circuited. Dimensionless.
- $h_{oe} = i_c/v_{ce}$ with $i_b = 0$: the output conductance with the input open-circuited. Unit: siemens.

The mixture of units (an ohm, a siemens and two pure numbers) is why these are called *hybrid* parameters. The measurement conditions are why they became popular: at low frequency a short circuit on the collector is easy to make with a large capacitor, and an open circuit on the base is easy to make with a large resistor feeding the bias current.

### Relation to the hybrid-pi model

Apply the four definitions to the hybrid-pi model of Section 5.2.

- Short the output ($v_{ce} = 0$). The input sees only $r_\pi$, so $h_{ie} = r_\pi$. The collector current is $g_m v_\pi = \beta_o i_b$ (no current flows in $r_o$, which has zero voltage across it), so $h_{fe} = \beta_o$.
- Open the input ($i_b = 0$). Then $v_\pi = 0$, the controlled source is dead, and the collector sees only $r_o$: $h_{oe} = 1/r_o$. No signal reaches the input, so $h_{re} = 0$.

The hybrid-pi model is therefore an h-parameter model with $h_{re} = 0$. Real transistors have a small nonzero $h_{re}$, typically of order $10^{-4}$, because the collector voltage modulates the width of the base and so feeds a little back to the input. A more complete hybrid-pi model represents it with a large resistor $r_\mu$ from collector to base, and adds a small **base spreading resistance** $r_x$ in series with the base, so that strictly $h_{ie} = r_x + r_\pi$. (These two refinements are beyond the level of 6.101's equation chart; we mention them so that you can interpret datasheet numbers.)

### The loaded transistor, exactly

The h-parameter equations let us see precisely what $h_{re}$ and $h_{oe}$ do. Connect a load resistance $R_L'$ from collector to emitter (to signals). (Here $R_L'$ is the external collector load only; the transistor's own $1/h_{oe}$ is kept separate. In Section 5.4, where $r_o$ is folded into the load, the symbol will include it.) Ohm's law on the load, with $i_c$ flowing into the collector, gives $v_{ce} = -i_c R_L'$. Substitute in the second equation:

$$
i_c = h_{fe}\,i_b - h_{oe}R_L'\,i_c \quad\Longrightarrow\quad A_i = \frac{i_c}{i_b} = \frac{h_{fe}}{1 + h_{oe}R_L'} .
$$

The current gain is reduced because part of the controlled current is diverted into the output conductance. Now the first equation, with $v_{ce} = -R_L' A_i i_b$:

$$
v_{be} = h_{ie}\,i_b - h_{re}R_L'A_i\,i_b \quad\Longrightarrow\quad Z_{in} = \frac{v_{be}}{i_b} = h_{ie} - \frac{h_{re}h_{fe}R_L'}{1 + h_{oe}R_L'} .
$$

The voltage gain follows from $v_{ce} = -A_i R_L' i_b$ and $v_{be} = Z_{in} i_b$:

$$
A_v = \frac{v_{ce}}{v_{be}} = -\frac{A_i R_L'}{Z_{in}} = -\frac{h_{fe}R_L'}{h_{ie} + \Delta h\,R_L'}, \qquad \Delta h = h_{ie}h_{oe} - h_{re}h_{fe} .
$$

The last form comes from multiplying numerator and denominator by $1 + h_{oe}R_L'$: the denominator becomes $Z_{in}(1 + h_{oe}R_L') = h_{ie} + h_{ie}h_{oe}R_L' - h_{re}h_{fe}R_L'$. Check the limit: with $h_{re} = h_{oe} = 0$ it reduces to $A_v = -h_{fe}R_L'/h_{ie} = -\beta_o R_L'/r_\pi = -g_m R_L'$, the hybrid-pi result of Section 5.4.

One more exact result completes the set. Drive the input from a source with resistance $R_s$ (its voltage switched off) and look back into the collector. With $v_{be} = -i_b R_s$, the first equation gives $i_b = -h_{re}v_{ce}/(h_{ie} + R_s)$, and the second becomes

$$
Y_{out} = \frac{i_c}{v_{ce}} = h_{oe} - \frac{h_{fe}h_{re}}{h_{ie} + R_s} .
$$

The reverse transmission *lowers* the output conductance: a rising collector voltage pushes a little current out of the base, which turns the transistor slightly off.

> **Worked example 5.2: from a datasheet-style table to a gain**
>
> A transistor measured at $I_C = 1.0$ mA and 1 kHz has $h_{ie} = 4.2\ \text{k}\Omega$, $h_{fe} = 160$, $h_{re} = 2.0\times10^{-4}$ and $h_{oe} = 12\ \mu\text{S}$. (These are illustrative numbers of the size a small-signal datasheet lists; they are not from the course.)
>
> **Hybrid-pi equivalents.** $\beta_o = h_{fe} = 160$ and $r_o = 1/h_{oe} = 83.3\ \text{k}\Omega$. The transconductance implied by the table is $h_{fe}/h_{ie} = 160/4200 = 38.10$ mS, against $I_C/V_T = 38.46$ mS from physics. The one per cent discrepancy is a sign of base spreading resistance: if $h_{ie} = r_x + r_\pi$ with $r_\pi = \beta_o V_T/I_C = 4160\ \Omega$, then $r_x = 40\ \Omega$.
>
> **Loaded by $R_L' = 6.8\ \text{k}\Omega$.** $h_{oe}R_L' = 12\times10^{-6}\times 6800 = 0.0816$, so $A_i = 160/1.0816 = 147.9$.
>
> $Z_{in} = 4200 - (2.0\times10^{-4})(160)(6800)/1.0816 = 4200 - 201.2 = 3998.8\ \Omega$.
>
> $A_v = -147.9\times 6800/3998.8 = -251.6$. Check with the $\Delta h$ form: $\Delta h = 4200\times 12\times10^{-6} - 2.0\times10^{-4}\times 160 = 0.0504 - 0.0320 = 0.0184$, and $-160\times 6800/(4200 + 0.0184\times 6800) = -1\,088\,000/4325.1 = -251.6$.
>
> **What $h_{re}$ did.** Setting $h_{re} = 0$ gives $A_v = -147.9\times 6800/4200 = -239.5$, which is exactly the hybrid-pi formula $-(h_{fe}/h_{ie})(R_L'\parallel r_o)$ with $r_o = 1/h_{oe}$; using the physical $g_m = 38.46$ mS instead of $h_{fe}/h_{ie}$ gives $-241.8$. The reverse parameter changed the gain by 5 per cent at this large load. For most of the course's circuits, with smaller collector resistances or an emitter resistor, the effect is smaller still, which is why the equation chart works with the simple hybrid-pi model.

The lesson of the example is a general one. The h-parameters and the hybrid-pi model describe the same transistor; the h-parameters are what you can measure, the hybrid-pi parameters are what you can predict from the bias current. In design, predictability wins: $g_m$ is set by $I_C$, which you control, while a datasheet's $h_{fe}$ spans a range of 3 to 1 or more. We use the hybrid-pi model from here on.

## 5.4 The common-emitter amplifier

### The circuit and its small-signal version

The course's handout on transistor amplifier configurations draws three circuits side by side, all from a +15 V supply with a divider $R_1$, $R_2$ at the base: (a) the common-emitter amplifier, output at the collector; (b) the common-collector amplifier, output at the emitter; (c) the common-base amplifier. The name says which terminal is *common* to input and output, that is, connected to signal ground. In the common-emitter amplifier the signal goes in at the base and comes out at the collector, and the emitter is at signal ground, either directly or through a large bypass capacitor across $R_E$.

Start with the fully bypassed version, which is Laboratory No. 3, Experiment 3. Name the parts as follows (the Laboratory No. 3 values in brackets):

- $R_s$: the resistance of the signal source. [about 5 Ω: the handout suggests two 10 Ω resistors in parallel as the shunt leg of a divider at the generator's output, so the Thevenin resistance of the divider is a little under 5 Ω; we use 5 Ω, and the exact value changes no result here.]
- $R_B = R_1\parallel R_2$: the bias divider seen from the base. [$11\ \text{k}\Omega \parallel 82\ \text{k}\Omega = 9.699\ \text{k}\Omega$, the standard values chosen in Worked example 4.6.]
- $R_C$: the collector resistor. [6.8 kΩ. The course calls this $R_L$, the "load" resistor; see the warning below.]
- $R_L$: an external load connected to the collector through a coupling capacitor. [None in the lab.]
- $R_E$: the emitter resistor, bypassed by a large capacitor. [1 kΩ with 100 μF.]

Now apply step 3 of the procedure. The 15 V supply becomes ground, so the top of $R_2$ and the top of $R_C$ go to ground: $R_1$ and $R_2$ appear in parallel from base to ground, and $R_C$ appears from collector to ground. The bypass capacitor shorts the emitter to ground. The coupling capacitors become wires. The transistor becomes its hybrid-pi model.

> **Warning: which resistor is "$R_L$"?**
>
> In the Low Frequency Hybrid-π Equation Chart and in Laboratory No. 3, $R_L$ means the total resistance loading the collector, which in the lab is the collector resistor itself. In this chapter we keep the collector resistor $R_C$ and an external load $R_L$ separate, as the Problem Set 3 solutions do when they write $R_C\parallel R_L$, and we write $R_L' = R_C\parallel R_L\parallel r_o$ for the total small-signal load at the collector. Every chart formula in $R_L$ becomes ours with $R_L$ replaced by $R_L'$.

### Voltage gain

Work from input to output. The input current from the source flows into the parallel combination of $R_B$ and $r_\pi$, the **input resistance of the amplifier**

$$
R_{in} = R_B\parallel r_\pi .
$$

The source and $R_{in}$ form a voltage divider, so the signal across $r_\pi$ is

$$
v_\pi = v_s\,\frac{R_{in}}{R_s + R_{in}} .
$$

At the output, the controlled source pushes the current $g_m v_\pi$ from collector to emitter. By KCL at the collector node, that current must be supplied by the three resistors connected there ($r_o$, $R_C$ and $R_L$, all returning to ground), so it flows *up* through their parallel combination and makes the collector voltage negative:

$$
v_{out} = -g_m v_\pi\,(r_o\parallel R_C\parallel R_L) = -g_m R_L'\,v_\pi .
$$

Combining,

$$
A_v = \frac{v_{out}}{v_s} = -g_m R_L'\,\frac{R_{in}}{R_s + R_{in}} .
$$

The minus sign is the **phase reversal** the equation chart lists for the common-emitter stage: a rising base voltage increases the collector current, which increases the drop across $R_C$ and lowers the collector voltage. On a scope, the output sine wave is upside down relative to the input, a 180° phase shift.

When the source resistance is small ($R_s \ll R_{in}$) the divider factor is 1 and the gain is the transistor's own

$$
A_v \approx -g_m R_L' ,
$$

which is the chart's "$A_v = -g_m R_L$ [if $r_o \gg R_L$]". The Laboratory No. 3 handout arrives at the same formula by a different route. It writes the gain as $-\beta_o R_L/(R_S + r_\pi)$ (valid when $R_B$ is large compared with $R_S$ and $r_\pi$), drops $R_S$ when it is small compared with $r_\pi$, and uses $\beta_o = g_m r_\pi$:

$$
-\frac{\beta_o R_L}{r_\pi} = -\frac{g_m r_\pi R_L}{r_\pi} = -g_m R_L .
$$

Both routes agree, and ours shows what the handout's approximation "$R_B$ large" means: $R_B$ has been dropped from $R_{in}$.

### A remarkable consequence: the gain is set by the DC voltage across $R_C$

Write $g_m = I_C/V_T$ in $A_v = -g_m R_C$ (no external load, $r_o$ ignored):

$$
A_v = -\frac{I_C R_C}{V_T} = -\frac{V_{R_C}}{V_T} .
$$

The gain of a bypassed common-emitter stage is the DC voltage across its collector resistor divided by 26 mV. Nothing about the particular transistor appears. For the lab, $V_{R_C} = 6.8$ V and $|A_v| = 6.8/0.026 = 261.5$. To get more gain you need more DC volts across $R_C$, which means a bigger supply. This is why the handout can promise gains of 200 to 300 from a 15 V supply, and no more.

### Input and output resistance, current gain

The input resistance was found above: $R_{in} = R_B\parallel r_\pi$. The equation chart lists "$r_\pi\parallel R_B$".

The **output resistance** is the resistance the load sees looking back into the collector with the signal source switched off. Switch off $v_s$ (replace it by a short). Then nothing drives the base, $v_\pi = 0$, the controlled source carries no current, and all that remains at the collector is $r_o$ in parallel with $R_C$:

$$
R_{out} = R_C\parallel r_o \approx R_C .
$$

This is the chart's "$R_L$ [if $r_o \gg R_L$]". The argument "$v_\pi = 0$ so the source is dead" is legal because the controlled source depends only on $v_\pi$, and applying a test voltage at the collector cannot change $v_\pi$ in this model (there is no path from collector back to base). Section 5.9 adds such a path, the capacitance $C_\mu$, and the simple argument fails at high frequency.

The current gain listed in the chart is $\beta_o$: the ratio of collector signal current to base signal current, $g_m v_\pi/(v_\pi/r_\pi) = g_m r_\pi = \beta_o$. The current delivered to an external load is smaller, because $R_B$ diverts some input current and $R_C$ diverts some output current.

> **Worked example 5.3: the bypassed amplifier of Laboratory No. 3, Experiment 3**
>
> Use the parameters of Worked example 5.1 ($g_m = 38.46$ mS, $r_\pi = 3.9\ \text{k}\Omega$, $r_o = 100\ \text{k}\Omega$), $R_B = 9.699\ \text{k}\Omega$, $R_C = 6.8\ \text{k}\Omega$, emitter fully bypassed, and the handout's source of two 10 Ω resistors in parallel, $R_s = 5\ \Omega$.
>
> **Input.** $R_{in} = 9699\parallel 3900 = (9699\times 3900)/(13\,599) = 2781.5\ \Omega$. Divider factor $2781.5/2786.5 = 0.9982$.
>
> **Output.** $R_L' = 6800\parallel 100\,000 = 6367.0\ \Omega$.
>
> **Gain.** $A_v = -0.038462\times 6367.0\times 0.9982 = -244.4$. Without $r_o$ it would be $-261.5\times 0.9982 = -261.1$; the handout's $-g_m R_L = -261.5$. So a 100 V Early voltage costs about 6 per cent of the gain, well inside the spread you will see between transistors in the lab.
>
> **Input needed.** For the handout's "nice 2 V p-p output", the generator-side divider must deliver $2/244.4 = 8.18$ mV peak-to-peak. That is why the handout tells you to use a divider: a function generator cannot conveniently produce a clean 8 mV signal directly.
>
> **Distortion check.** The base-emitter signal is then $v_\pi = (1\ \text{V})/(g_mR_L') = 1/244.9 = 4.08$ mV peak. (Equivalently, the source peak is $1/244.4 = 4.09$ mV and the divider factor 0.9982 takes a tiny fraction of it off before it reaches $r_\pi$.) From Section 5.2, $\mathrm{HD}_2 = 4.08/104 = 3.9$ per cent. The output will look like a sine wave on the scope, but a spectrum analyser would see a clear second harmonic.
>
> **With a 10 kΩ external load.** $R_L' = 6.8\ \text{k}\Omega\parallel 10\ \text{k}\Omega\parallel 100\ \text{k}\Omega = 3890\ \Omega$ and $A_v = -0.038462\times 3890\times 0.9982 = -149.4$. A load comparable to $R_C$ takes a big bite out of the gain, because the output resistance is $R_C\parallel r_o = 6.37\ \text{k}\Omega$.

### Limitations

Three practical facts limit the bypassed stage, and each motivates a later section. Its gain depends on $r_o$ and on any external load, so it is not precisely predictable (Section 5.5 fixes that). Its input resistance $R_B\parallel r_\pi$ is only a few kilohms, so a source with appreciable resistance loses much of its signal in the divider (Section 5.6 fixes that with a buffer). And its large gain multiplies the transistor's collector-base capacitance, which limits its bandwidth (Section 5.9).

## 5.5 Emitter degeneration: trading gain for predictability

### The real problem

Experiment 2 of Laboratory No. 3 measures the same circuit without the bypass capacitor and asks you to compare four different 2N3904s. The handout explains why this is the arrangement worth having: its gain is "totally independent of transistor beta and transistor biasing", which it calls "a very good situation since 5% resistors are far more stable in value from part-to-part than are transistor parameters!" An unbypassed emitter resistor is called **emitter degeneration**, because it feeds back (degenerates) part of the output current as a voltage that opposes the input. To see how it works we need one general result first.

### The reflection theorem

> **Theorem 5.1 (impedance looking into the base)**
>
> In the low-frequency hybrid-pi model with $r_o$ neglected, if an impedance $Z_E$ connects the emitter to signal ground, the impedance seen looking into the base is $Z_{b} = r_\pi + (\beta_o + 1)\,Z_E$.

**Proof.** This is Problem Set 3, Problem 3, done in general. Apply a test voltage $v_t$ to the base and let $i_t$ be the current it supplies, so $i_b = i_t$. Use the $\beta_o i_b$ form of the controlled source. The current flowing down through $Z_E$ is, by KCL at the emitter, the base current plus the collector current: $i_e = i_b + \beta_o i_b = (\beta_o + 1)i_t$. Ohm's law gives the emitter voltage $v_e = (\beta_o + 1)i_t Z_E$. Around the loop from base to ground, the test voltage equals the drop across $r_\pi$ plus the emitter voltage:

$$
v_t = i_t r_\pi + (\beta_o + 1)\,i_t Z_E .
$$

Divide by $i_t$. ∎

The course's solution to Problem Set 3 performs exactly these steps for $Z_E = R_E$ and finds $r_t = r_\pi + (\beta + 1)R_E$.

Read the result as a rule: **an impedance in the emitter looks $(\beta_o + 1)$ times larger from the base.** The reason is that the base current is only $1/(\beta_o + 1)$ of the current flowing through $Z_E$, so a given emitter voltage is produced by a much smaller base current. The same reasoning run backwards gives the companion rule (Section 5.6): an impedance in the base lead looks $(\beta_o + 1)$ times *smaller* from the emitter. Figure f5-2 shows the two rules side by side.

<!-- visual:f5-2 -->

### Gain of the degenerated stage

Now put an unbypassed $R_E$ in the emitter. The source drives the base through $R_s$, with $R_B$ from base to ground. To keep the algebra clean, first replace $v_s$, $R_s$ and $R_B$ by their Thevenin equivalent as seen from the base:

$$
v_s' = v_s\,\frac{R_B}{R_s + R_B}, \qquad R_s' = R_s\parallel R_B .
$$

(Thevenin's theorem applies because this part of the circuit is linear and the base is a single terminal pair.) The base current is $v_s'$ divided by the total resistance in its loop, which by Theorem 5.1 is $R_s' + r_\pi + (\beta_o + 1)R_E$. The collector current $\beta_o i_b$ flows through $R_L' = R_C\parallel R_L$ (we neglect $r_o$, which is legitimate here because the emitter resistor raises the output resistance of the transistor far above $r_o$; this is beyond the chart's level, and the chart also writes its output resistance as $R_L$). So

$$
A_v = \frac{v_{out}}{v_s} = -\frac{R_B}{R_s + R_B}\cdot\frac{\beta_o R_L'}{R_s' + r_\pi + (\beta_o + 1)R_E} .
$$

When $R_B$ is large compared with $R_s$, the first factor is 1 and $R_s' = R_s$, and the result is precisely the formula in the Laboratory No. 3 handout:

$$
A_v \approx -\frac{\beta_o R_L'}{R_s + r_\pi + (\beta_o + 1)R_E} .
$$

### Why beta drops out

In the lab circuit, $(\beta_o + 1)R_E \approx 151\ \text{k}\Omega$ while $R_s + r_\pi \approx 5\ \text{k}\Omega$. When the third term of the denominator dominates, as the handout notes it usually does,

$$
A_v \approx -\frac{\beta_o R_L'}{(\beta_o + 1)R_E} \approx -\frac{R_L'}{R_E} .
$$

The gain is a ratio of two resistors. That is the chart's "$A_v \approx -R_L/R_E$" for the CE stage with $R_E$.

It is instructive to write the exact transistor gain (from base to collector) in terms of $g_m$. Divide the numerator and denominator of $-\beta_o R_L'/(r_\pi + (\beta_o + 1)R_E)$ by $r_\pi$, and use $\beta_o/r_\pi = g_m$:

$$
\frac{v_{out}}{v_b} = -\frac{g_m R_L'}{1 + g_m R_E\,(\beta_o + 1)/\beta_o} \approx -\frac{g_m R_L'}{1 + g_m R_E} .
$$

The stage behaves like a common-emitter stage with a reduced **effective transconductance** $g_m/(1 + g_m R_E)$. The quantity $g_m R_E$ is the *loop gain* of the feedback: for the lab, $g_m R_E = 38.46$, and the gain is reduced by the factor $1 + g_m R_E = 39.5$. When $g_m R_E \gg 1$, the effective transconductance tends to $1/R_E$, and everything about the transistor disappears. Notice that $1/g_m \approx r_e$: the exact gain is $-R_L'/(R_E + r_e)$ to the same approximation. The transistor's own emitter resistance simply adds to $R_E$.

The price is obvious: a gain of $-6.8$ instead of $-261$. The handout comments that with this method the gain "is pretty much limited to values of –10 or less, unless you can live with very small output voltage swings or you use much larger supply voltages". The reason is the DC budget: $R_E$ must carry the collector current, so $|A_v| \approx R_C/R_E = V_{R_C}/V_{R_E}$, and a large ratio means either a big $V_{R_C}$ (needing supply voltage) or a tiny $V_{R_E}$ (spoiling the DC stability of Section 4.7, which wants $V_E$ of a volt or more).

> **Worked example 5.4: the unbypassed amplifier of Laboratory No. 3, Experiment 2**
>
> Experiment 2 inserts a 1 kΩ resistor between the coupling capacitor and the base (so that the base current can be measured across it) and treats the generator's output as $v_{in}$. So $R_s = 1\ \text{k}\Omega$. Other values as before: $\beta_o = 150$, $r_\pi = 3.9\ \text{k}\Omega$, $R_B = 9.699\ \text{k}\Omega$, $R_C = 6.8\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$ unbypassed, no external load.
>
> **Input resistance of the transistor.** $R_{b} = 3900 + 151\times 1000 = 154.9\ \text{k}\Omega$. The handout's quick estimate $\beta_o R_E = 150\ \text{k}\Omega$ is low by about 3 per cent. This is Question 2.3 of the lab, and it justifies the handout's remark that the 1 kΩ resistor has "negligible effect".
>
> **Input resistance of the amplifier.** $R_{in} = 9699\parallel 154\,900 = 9127\ \Omega$. The handout points out the distinction: the *transistor* presents 155 kΩ, but the *amplifier* presents little more than $R_B$, "so with $R_B$ shunting the AC input resistance, the actual input resistance to the amplifier is just $R_B$".
>
> **Gain.** The divider at the input gives $v_b/v_s = 9127/(1000 + 9127) = 0.9013$. The transistor gain is $v_{out}/v_b = -150\times 6800/154\,900 = -6.585$. Overall, $A_v = 0.9013\times(-6.585) = -5.935$.
>
> The Thevenin route gives the same: $R_B/(R_s + R_B) = 9699/10\,699 = 0.9065$, $R_s' = 906.5\ \Omega$, and $-0.9065\times 150\times 6800/(906.5 + 3900 + 151\,000) = -5.935$.
>
> **Comparing approximations.** The handout's formula $-\beta_o R_L/(R_S + r_\pi + (\beta_o + 1)R_E) = -1\,020\,000/155\,900 = -6.543$; the resistor ratio $-R_C/R_E = -6.8$. The first ignores the loading of $R_B$; the second also ignores $r_\pi + R_s$. Expect your measured gains (Question 2.4) near $-6$, and all four transistors within a per cent or two of each other.
>
> **Signal level.** The lab sets 3 V rms at the collector, which needs $3/5.935 = 0.506$ V rms from the generator. The output peak is $3\sqrt2 = 4.24$ V, comfortably inside the swing limits found in Section 5.8.

### How well does degeneration remove beta?

Figure f5-3 answers the question with numbers. It plots the magnitude of the gain of the Laboratory No. 3 circuit against $\beta_o$, from 50 to 400, holding $I_C = 1.0$ mA (so $g_m$ is fixed and $r_\pi = \beta_o V_T/I_C$ changes). Three curves are drawn: the degenerated stage with $R_s = 1\ \text{k}\Omega$, the bypassed stage with $R_s = 5\ \Omega$, and the bypassed stage with $R_s = 1\ \text{k}\Omega$.

<!-- visual:f5-3 -->

Read the three curves carefully; each teaches something.

- **Degenerated, $R_s = 1\ \text{k}\Omega$:** $|A_v| = 5.899$, 5.935 and 5.971 at $\beta_o = 100$, 150 and 300. Tripling beta changes the gain by 1.2 per cent.
- **Bypassed, $R_s = 5\ \Omega$:** 260.90, 261.07 and 261.24 ($r_o$ omitted to isolate the effect of beta). Also nearly flat, because with a tiny source resistance the gain is $-g_m R_C$, and $g_m$ depends on $I_C$ only. This is the Experiment 3 handout's argument, and it is why the bypassed stage is "once again stable" *provided* the bias holds $I_C$ steady.
- **Bypassed, $R_s = 1\ \text{k}\Omega$:** 175.8, 192.4 and 212.4. A 21 per cent change. With a real source resistance the input divider $R_{in}/(R_s + R_{in})$ depends on $r_\pi$, hence on beta. The Experiment 3 handout's warning, that $-\beta_o R_L/(R_S + r_\pi)$ "shows a strong dependence on $\beta_o$", applies here.

So beta-independence has two different sources. In the degenerated stage it is feedback: the resistor ratio sets the gain. In the bypassed stage it is the bias circuit holding $I_C$ (and so $g_m$) fixed, plus a stiff source. If the bias circuit lets $I_C$ follow beta, as the single-resistor bias of Laboratory No. 3, Figure 1a does, the bypassed gain follows beta too (Exercise 8).

### Partial bypass: choosing any gain you like

There is a middle road, common in practice. Split the emitter resistor into two parts in series: $R_{E1}$ unbypassed and $R_{E2}$ bypassed by the big capacitor. For DC the capacitor is open, so the bias sees $R_{E1} + R_{E2}$ and keeps its stability. For signals only $R_{E1}$ remains, so

$$
A_v \approx -\frac{\beta_o R_L'}{R_s' + r_\pi + (\beta_o + 1)R_{E1}} \approx -\frac{R_L'}{R_{E1} + r_e} .
$$

You can set the gain anywhere between the degenerated and the bypassed values, and as long as $R_{E1} \gg r_e$ it stays predictable. Exercise 9 designs such a stage.

## 5.6 The common-collector amplifier (emitter follower)

### The problem it solves

A common-emitter stage has a modest input resistance and an output resistance of kilohms. Neither is good for connecting to the outside world: a high-resistance source loses its signal in the input divider, and a low-resistance load (a loudspeaker, a cable, the low input of another stage) collapses the gain. What we would like is a stage with a *high* input resistance and a *low* output resistance, even if it provides no voltage gain at all. That stage is the **common-collector amplifier**, better known as the **emitter follower**, circuit (b) of the configurations handout. The collector goes straight to the supply (signal ground), the input goes to the base, and the output is taken from the emitter across $R_E$.

Intuition first. The emitter sits one diode drop below the base. If the base moves up by a millivolt, the emitter follows it up by very nearly a millivolt: the output "follows" the input. But the current needed to move the base is only $1/(\beta_o + 1)$ of the current the emitter delivers to the load. The stage is a current amplifier and an impedance converter, not a voltage amplifier.

### Voltage gain

Let $R_E' = R_E\parallel R_L\parallel r_o$ be everything connected from the emitter to signal ground ($r_o$ appears here because the collector is at signal ground, so $r_o$ runs from emitter to ground too). By Theorem 5.1, the base sees $R_b = r_\pi + (\beta_o + 1)R_E'$, and the emitter voltage is $v_e = (\beta_o + 1)i_b R_E'$ while $v_b = i_b R_b$. So the gain from base to emitter is

$$
\frac{v_e}{v_b} = \frac{(\beta_o + 1)R_E'}{r_\pi + (\beta_o + 1)R_E'} ,
$$

which is always less than 1 and very close to it when $(\beta_o + 1)R_E' \gg r_\pi$. From the source, including the divider formed by $R_s$ and the amplifier's input resistance $R_{in} = R_B\parallel R_b$,

$$
A_v = \frac{v_e}{v_s} = \frac{R_{in}}{R_s + R_{in}}\cdot\frac{(\beta_o + 1)R_E'}{r_\pi + (\beta_o + 1)R_E'} .
$$

This is the expression in the Problem Set 3 solutions (Problem 2), which write $(1 + \beta)(R_L\parallel r_o)$ in place of our $(\beta_o + 1)R_E'$ and then multiply by the input divider. There is no minus sign: no phase reversal, as the chart records.

### Input resistance

From the base: $R_b = r_\pi + (\beta_o + 1)R_E'$, large. From the amplifier's input: $R_{in} = R_B\parallel\big(r_\pi + (\beta_o + 1)R_E'\big)$, the chart's "$[r_\pi + (\beta_o + 1)R_E]\parallel R_B$". Notice the load $R_L$ appears in $R_E'$: a heavy load reduces the follower's input resistance. The bias divider usually dominates, exactly as in the degenerated CE stage.

### Output resistance

Switch off the source and drive the emitter with a test voltage $v_t$; find the current $i_t$ it supplies. The base now connects to ground through the source-side resistance $R_s' = R_s\parallel R_B$. Consider first the transistor alone, without $R_E$ and $r_o$. The test voltage drives a current through $r_\pi$ and $R_s'$ in series, from emitter to ground, so the base current is $i_b = -v_t/(r_\pi + R_s')$ (negative: it flows *out* of the base). The emitter current flowing out of the emitter terminal is $(\beta_o + 1)i_b$, so the current the test source pushes *into* the emitter is

$$
i_t = -(\beta_o + 1)i_b = \frac{(\beta_o + 1)v_t}{r_\pi + R_s'} \quad\Longrightarrow\quad \frac{v_t}{i_t} = \frac{r_\pi + R_s'}{\beta_o + 1} .
$$

This is the companion of Theorem 5.1: **resistance in the base lead, including $r_\pi$, looks $(\beta_o + 1)$ times smaller from the emitter.** Adding back $R_E$ and $r_o$, which are in parallel with the transistor as seen from the test source,

$$
R_{out} = R_E\parallel r_o\parallel\frac{r_\pi + R_s\parallel R_B}{\beta_o + 1} ,
$$

the chart's "$\big[(r_\pi + R_s\parallel R_B)/(\beta_o + 1)\big]\parallel R_E$". For a stiff source it reduces to about $r_\pi/(\beta_o + 1) = r_e \approx 1/g_m$: a few ohms at milliampere currents.

> **Worked example 5.5: an emitter follower driving 600 Ω**
>
> An emitter follower runs at $I_C = 5$ mA with $\beta_o = 120$ and $V_A = 100$ V. It has $R_E = 1.2\ \text{k}\Omega$, a bias divider with $R_B = 22\ \text{k}\Omega$, a source with $R_s = 2\ \text{k}\Omega$, and drives a 600 Ω load through a coupling capacitor.
>
> **Parameters.** $g_m = 5/26 = 192.3$ mS, $r_\pi = 120/0.1923 = 624\ \Omega$, $r_o = 100/0.005 = 20\ \text{k}\Omega$.
>
> **Emitter load.** $R_E' = 1200\parallel 600\parallel 20\,000 = 392.2\ \Omega$ (the reciprocals add: $1/1200 + 1/600 + 1/20\,000 = 0.0025500$, whose reciprocal is $392.2$).
>
> **Input.** $R_b = 624 + 121\times 392.2 = 48\,075\ \Omega$, and $R_{in} = 22\,000\parallel 48\,075 = 15\,093\ \Omega$.
>
> **Gain.** $v_e/v_b = 121\times 392.2/48\,075 = 0.9870$. Input divider $15\,093/17\,093 = 0.8830$. So $A_v = 0.8715$.
>
> **Output resistance.** $R_s\parallel R_B = 2000\parallel 22\,000 = 1833\ \Omega$; $(624 + 1833)/121 = 20.31\ \Omega$; in parallel with $1200\ \Omega$ and $20\ \text{k}\Omega$ it becomes $R_{out} = 19.95\ \Omega$.
>
> **Check by Thevenin.** With the load removed, $R_E' = 1200\parallel 20\,000 = 1132\ \Omega$ and the same steps give an open-circuit gain of 0.9005. A Thevenin source of $0.9005\,v_s$ behind $19.95\ \Omega$ feeding 600 Ω gives $0.9005\times 600/619.95 = 0.8715$, the same as the direct calculation.
>
> **Current gain.** The source supplies $i_s = v_s/(R_s + R_{in}) = v_s/17\,093\ \Omega$, and the load receives $i_L = 0.8715\,v_s/600\ \Omega$. So $i_L/i_s = 0.8715\times 17\,093/600 = 24.8$. The follower has no voltage gain but substantial current gain, hence power gain: $24.5$ measured as load power over the power entering the amplifier's input.
>
> For comparison, the Problem Set 3 solutions find a voltage gain of 0.906 for their follower without source resistance, reduced to 0.728 when a 2 kΩ source drives an 8.02 kΩ input resistance. Same structure: nearly unity from the base, then the input divider.

### Applications

The emitter follower is everywhere the course needs a buffer. In the course's reading on a regulated DC power supply, a follower placed after a Zener diode gives the supply a Thevenin resistance of $R_Z/(\beta_F + 1)$ instead of $R_Z$, which is the output-resistance rule applied to a DC source. In the tuned amplifier of Laboratory No. 1 (Section 2.9), the first transistor is a follower: it gives the circuit a high input resistance and drives the low input resistance of the common-base transistor after it from a low resistance. And in Section 5.9 we shall see a follower rescue the bandwidth of a common-emitter stage driven from a high-resistance source.

### The common-base amplifier, briefly

The third circuit in the handout drives the emitter and takes the output from the collector, with the base held at signal ground by a capacitor. From the emitter side, the companion rule with nothing in the base lead ($R_s' = 0$) gives an input resistance of $r_\pi/(\beta_o + 1) = r_e$, about 26 Ω at 1 mA: the chart lists it as $r_\pi/(\beta_o + 1)$. The collector current is still $\beta_o i_b$ and the output resistance is again $R_C$ (chart: $R_L$). With a source of resistance $R_s$ driving the emitter, and $R_E \gg r_e$, the emitter current is $v_s/(R_s + r_e)$, the base current is $1/(\beta_o + 1)$ of it, and

$$
A_v = \frac{\beta_o R_L'}{r_\pi + (\beta_o + 1)R_s} ,
$$

positive (no phase reversal) and, with a stiff source, as large as the CE gain $g_m R_L'$. Its current gain is $\beta_o/(\beta_o + 1) \approx 1$. For the lab's $R_C = 6.8\ \text{k}\Omega$, 1 mA and a 50 Ω source, $A_v = 150\times 6800/(3900 + 151\times 50) = 89.1$: the 50 Ω source is already twice $r_e$. The common-base stage needs a low-resistance driver, which is why the Laboratory No. 1 cascode puts a follower in front of it, and its virtue, discussed in Section 5.9, is that it has no Miller multiplication.

## 5.7 Coupling and bypass capacitors: the low-frequency corners

### The real problem

Steps 4 and 5 of Laboratory No. 3, Experiment 2 ask you to lower the generator frequency until the output falls to 0.707 of its 1 kHz value, first with a 1 μF input coupling capacitor and then with a 0.1 μF one, and Question 2.7 asks why the two frequencies differ. Step 6 then asks what happens if you replace the coupling capacitor with a wire. Both questions are about the capacitors that the mid-band analysis of Sections 5.4 to 5.6 replaced by short circuits. This section puts them back.

There are two kinds. A **coupling capacitor** sits in series with the signal path, at the input or the output, and its job is to pass the signal while blocking DC, so that the bias of one circuit is not disturbed by whatever is connected to it. A **bypass capacitor** sits in parallel with a resistor (here $R_E$), and its job is to make that resistor disappear for signals while leaving it in place for DC. Both jobs succeed only when the capacitor's reactance $1/(\omega C)$ is small compared with the resistance around it. At low enough frequency that fails, and the gain falls.

### Why a coupling capacitor is needed at all: the jumper question

Start with step 6, because it explains why the capacitor is there. In Figure 1b of the lab the base is held at about 1.77 V by the divider: the Thevenin voltage is $15 \times 11/(82 + 11) = 1.774$ V behind $R_B = 9.699\ \text{k}\Omega$. The generator's output sits at 0 V DC behind its internal 50 Ω, and the experiment adds a 1 kΩ resistor in series. With the capacitor replaced by a wire, those 1050 Ω connect the base to a 0 V DC source. The divider now sees 1050 Ω in parallel with its lower leg, and the base voltage collapses to

$$
V_B = 1.774\ \text{V}\times\frac{1050}{1050 + 9699} = 0.173\ \text{V},
$$

far below the 0.6 V or so needed to turn the transistor on. The transistor cuts off, the collector rises to the 15 V supply, and the output signal disappears (Question 2.8; Exercise 11 asks you to finish the explanation of Question 2.9). The coupling capacitor prevents this by carrying no DC current, so the bias is set by the divider alone, whatever the generator's DC level and source resistance.

### The input coupling capacitor is a high-pass filter

Now let the capacitor $C_1$ be in series between the source and the amplifier input. The source $v_s$, its resistance $R_s$, the capacitor and the amplifier's input resistance $R_{in}$ are in series, so the voltage divider of Section 5.4 acquires an impedance $1/(sC_1)$ in its top leg, where $s = j\omega$:

$$
\frac{v_b}{v_s} = \frac{R_{in}}{R_s + R_{in} + 1/(sC_1)} .
$$

Multiply the numerator and the denominator by $sC_1$, then divide both by $R_s + R_{in}$:

$$
\frac{v_b}{v_s} = \frac{sC_1R_{in}}{1 + sC_1(R_s + R_{in})} = \frac{R_{in}}{R_s + R_{in}}\cdot\frac{s\tau_1}{1 + s\tau_1}, \qquad \tau_1 = C_1(R_s + R_{in}) .
$$

The first factor is the mid-band divider we already had. The second is exactly the first-order high-pass filter of Section 2.4: it tends to 1 when $\omega\tau_1 \gg 1$, and its magnitude $\omega\tau_1/\sqrt{1 + \omega^2\tau_1^2}$ equals $1/\sqrt2 = 0.707$ when $\omega\tau_1 = 1$. The corner frequency is

$$
f_1 = \frac{1}{2\pi C_1(R_s + R_{in})} .
$$

The rule to remember: *the capacitor sees the total resistance in series with it*, with every other capacitor treated as a short circuit and every source switched off. Here that resistance is $R_s + R_{in}$.

This answers Question 2.7 at once: $f_1$ is inversely proportional to $C_1$, so replacing 1 μF by 0.1 μF multiplies the corner frequency by ten.

> **Worked example 5.6: the low-frequency corners of Laboratory No. 3**
>
> **Experiment 2 (unbypassed, $R_s = 1\ \text{k}\Omega$).** From Worked example 5.4, $R_{in} = 9127\ \Omega$, so the capacitor sees $1000 + 9127 = 10\,127\ \Omega$. With 1 μF, $f_1 = 1/(2\pi\times 10^{-6}\times 10\,127) = 15.72$ Hz. With 0.1 μF, $f_1 = 157.2$ Hz. There is no other capacitor in the signal path of this circuit (the output is taken straight from the collector), so these are the frequencies you should measure in steps 4 and 5. A full numerical solution of the circuit gives the same 15.72 Hz, because the circuit really is a single high-pass section.
>
> **Experiment 3 (bypassed, $R_s = 5\ \Omega$, $C_1 = 1\ \mu\text{F}$, $C_E = 100\ \mu\text{F}$).** Now $R_{in} = R_B\parallel r_\pi = 2781.5\ \Omega$, so the input corner moves up to $f_1 = 1/(2\pi\times 10^{-6}\times 2786.5) = 57.12$ Hz. Bypassing lowered the input resistance from 9.13 kΩ to 2.78 kΩ, a factor of 3.3. The resistance the capacitor sees fell from 10.13 kΩ to 2.79 kΩ, a factor of 3.6, and the input corner rose by that factor. The bypass capacitor adds a second corner, computed next: $f_E = 63.13$ Hz. The two together put the lower cutoff near 110 Hz, far above either corner of Experiment 2. We now derive $f_E$ and the combined estimate.

### The emitter bypass capacitor

The bypass capacitor $C_E$ is in parallel with $R_E$, so the emitter sees the impedance $Z_E = R_E\parallel(1/sC_E) = R_E/(1 + sC_ER_E)$. Theorem 5.1 was proved for any impedance $Z_E$, so the gain formula of Section 5.5, in its Thevenin form, holds with $Z_E$ in place of $R_E$ (the coupling capacitor is treated as a short here):

$$
A_v = -\frac{R_B}{R_s + R_B}\cdot\frac{\beta_o R_L'}{R_s' + r_\pi + (\beta_o + 1)Z_E} .
$$

Substitute $Z_E$ and clear the fraction inside the denominator by multiplying the numerator and the denominator by $1 + sC_ER_E$:

$$
\frac{\beta_o R_L'}{R_s' + r_\pi + \dfrac{(\beta_o + 1)R_E}{1 + sC_ER_E}} = \frac{\beta_o R_L'\,(1 + sC_ER_E)}{\big(R_s' + r_\pi + (\beta_o + 1)R_E\big) + sC_ER_E\,(R_s' + r_\pi)} .
$$

Read off the two special frequencies. The numerator vanishes at $s = -1/(C_ER_E)$: a **zero** at

$$
f_z = \frac{1}{2\pi R_EC_E} .
$$

The denominator vanishes at a **pole** whose frequency is the constant term divided by the coefficient of $s$:

$$
\omega_E = \frac{R_s' + r_\pi + (\beta_o + 1)R_E}{C_ER_E\,(R_s' + r_\pi)} = \frac{1}{C_E\,R_{E,\text{seen}}}, \qquad R_{E,\text{seen}} = R_E\parallel\frac{r_\pi + R_s'}{\beta_o + 1} .
$$

To check the second form, write $X = (r_\pi + R_s')/(\beta_o + 1)$. Then $R_E\parallel X = R_EX/(R_E + X)$; multiply the top and bottom by $\beta_o + 1$ to get $R_E(r_\pi + R_s')/\big((\beta_o + 1)R_E + r_\pi + R_s'\big)$, and its reciprocal divided by $C_E$ is $\omega_E$.

The second form is the one to remember, and it is the rule "the capacitor sees the resistance across it" again. Looking from $C_E$, you see $R_E$ in parallel with the resistance looking *into the emitter*. By the companion rule of Section 5.6, that is the base-side resistance $r_\pi + R_s'$ divided by $\beta_o + 1$: a few tens of ohms. This is why bypass capacitors must be enormous. For the lab, $R_s' = 5\parallel 9699 = 4.997\ \Omega$, so $(3900 + 4.997)/151 = 25.86\ \Omega$, and $R_{E,\text{seen}} = 1000\parallel 25.86 = 25.21\ \Omega$. A 100 μF capacitor gives

$$
f_E = \frac{1}{2\pi\times 100\times10^{-6}\times 25.21} = 63.13\ \text{Hz},
$$

while the zero is at $f_z = 1/(2\pi\times 1000\times 100\times10^{-6}) = 1.59$ Hz.

The zero explains what happens at very low frequency. Below $f_z$ the capacitor is effectively open, $R_E$ is fully in the circuit, and the gain levels off at the *degenerated* value, about $-6.6$ here, instead of falling to zero. Between $f_z$ and $f_E$ the gain rises at 20 dB per decade from that shelf to the bypassed value. The ratio of the two frequencies is $f_E/f_z = \big(R_s' + r_\pi + (\beta_o + 1)R_E\big)/(R_s' + r_\pi) = 39.7$, exactly the ratio of the bypassed to the degenerated gain. That is no coincidence. Write the bracket as $K_0(1 + s/\omega_z)/(1 + s/\omega_E)$: its value at $s = 0$ is $K_0$ and its value for $s \to \infty$ is $K_0\omega_E/\omega_z$, so the pole-to-zero ratio is always the ratio of the high-frequency (bypassed) gain to the low-frequency (degenerated) gain, and between the two corners the gain climbs at 20 dB per decade.

### Several capacitors: the short-circuit time-constant estimate

With two or more low-frequency capacitors, the exact lower cutoff requires solving a higher-order transfer function. Designers use a quick and slightly pessimistic estimate instead: compute each capacitor's corner as if it were the only one (the others short-circuited), then add the corner frequencies:

$$
f_L \approx \sum_k \frac{1}{2\pi R_kC_k} ,
$$

where $R_k$ is the resistance seen by $C_k$ with all the other capacitors shorted and all the independent sources switched off. This is called the **short-circuit time-constant** method. For the lab's bypassed stage it gives $57.12 + 63.13 = 120.3$ Hz. The exact response, computed numerically from the full circuit with both capacitors (and, like everything in this section, with $r_o$ neglected), reaches 0.707 of the mid-band gain at 111.1 Hz. The estimate errs on the safe side by 8 per cent. (Keeping $r_o$ lowers the gain slightly and moves the exact figure to 107.4 Hz, the value the interactive of Section 5.9 reports.)

Why adding corner frequencies is a sensible estimate, and why it errs high, is easiest to see for two corners that do not interact, $|H| = \dfrac{\omega^2}{\sqrt{(\omega^2 + \omega_1^2)(\omega^2 + \omega_2^2)}}$. Exercise 13 proves that its $-3$ dB frequency lies between the larger corner and the sum of the two corners; for two equal corners it is $\sqrt{1 + \sqrt2} = 1.554$ times the single corner, not twice it. In the real circuit the two capacitors interact strongly, because each one changes the resistance the other sees. Solving the full transfer function shows a zero at 0 Hz, a zero at 1.59 Hz, and poles at 110.3 Hz and 10.0 Hz, not at 57.1 Hz and 63.1 Hz (a further pole and zero at 63.2 Hz cancel each other). The pole frequencies add up to 120.3 Hz, which is exactly the short-circuit time-constant sum: the method estimates the *sum of the poles*. The response is dominated by the 110 Hz pole, which is why the exact $-3$ dB frequency, 111.1 Hz, sits well above the 93.5 Hz of the idealised non-interacting pair. For the high-pass circuits of this chapter the $-3$ dB frequency never exceeds the sum of the poles (Exercise 13 proves it for two corners), so the estimate never promises a lower cutoff than the circuit delivers.

The method also shows where to spend capacitance. The dominant contribution comes from the capacitor that sees the smallest resistance, almost always the emitter bypass. To move the lab's bypass corner alone down to 20 Hz would need $C_E = 1/(2\pi\times 20\times 25.21) = 316\ \mu\text{F}$, while 1 μF at the input is already enough for 57 Hz. A common design recipe is therefore to choose $C_E$ for the required $f_L$ and then make every coupling capacitor large enough that its corner sits well below it.

<!-- visual:f5-4 -->

Figure f5-4 shows the low-frequency magnitude response of the lab's bypassed stage on a Bode plot. The solid curve is the exact response. The dashed curves are the two single-capacitor responses: the input high-pass with its corner at 57.1 Hz, and the bypass network with its zero at 1.59 Hz, its pole at 63.1 Hz, and its shelf at the degenerated gain. Notice that the exact curve crosses the $-3$ dB line near 111 Hz, between the larger single corner and the sum of the corners, and that at the far left it never reaches the bypass network's 16.4 dB shelf (a gain of 6.6). Once the emitter is effectively unbypassed, the input resistance rises to 9.13 kΩ and the input capacitor's corner moves down to about 17 Hz, so the exact gain keeps falling, by 20 dB per decade or faster, all the way down instead of levelling off.

> **Warning: the output coupling capacitor**
>
> If the output is taken through a coupling capacitor $C_2$ to a load $R_L$, it adds a third corner $1/\big(2\pi C_2(R_{out} + R_L)\big)$, where $R_{out}$ is the stage's output resistance ($R_C\parallel r_o$ for the CE stage). The same rule applies: the capacitor sees the resistance in series with it. For an emitter follower the output resistance is only ohms, so the load itself sets the corner, and a follower driving a low-resistance load needs a large output capacitor.

## 5.8 The AC load line and maximum undistorted swing

### The real problem

Experiment 2 of the lab tells you to set 3 V rms at the collector and, if you see clipping, to reduce the input. How large can the output be before it clips? Section 4.5 drew the DC load line, the straight line on the output characteristics along which the Q-point must lie. It is tempting to say the signal swings along the same line. It does not, because the signal does not see the same resistances as the DC current.

### The AC load line

Take the bypassed common-emitter stage with a load $R_L$ coupled to the collector. For DC, the capacitors are open: the collector current flows through $R_C$ and $R_E$, so the DC load line is

$$
V_{CE} = V_{CC} - I_C R_{DC}, \qquad R_{DC} = R_C + R_E ,
$$

(taking $I_E \approx I_C$, as in Section 4.5). For signals, the bypass capacitor holds the emitter at signal ground and the coupling capacitor connects $R_L$ in parallel with $R_C$. The collector sees

$$
R_{AC} = R_C\parallel R_L ,
$$

and, by Ohm's law with $i_c$ flowing into the collector, $v_{ce} = -i_c R_{AC}$. Write the signal quantities as differences from the Q-point, $i_c = i_C - I_{CQ}$ and $v_{ce} = v_{CE} - V_{CEQ}$:

$$
i_C - I_{CQ} = -\frac{v_{CE} - V_{CEQ}}{R_{AC}} .
$$

This is a straight line in the $(v_{CE}, i_C)$ plane through the Q-point with slope $-1/R_{AC}$: the **AC load line**. Since $R_{AC} < R_{DC}$, it is steeper than the DC load line. The instantaneous operating point moves along the AC load line, not the DC one.

Its two ends follow by setting one variable to zero. At $i_C = 0$ (cutoff),

$$
v_{CE,\max} = V_{CEQ} + I_{CQ}R_{AC} ,
$$

and at $v_{CE} = 0$ (which the transistor never actually reaches, since it saturates first),

$$
i_{C,\max} = I_{CQ} + \frac{V_{CEQ}}{R_{AC}} .
$$

### The two limits of the swing

The output can swing *down* from $V_{CEQ}$ until the transistor saturates at $V_{CE(\text{sat})} \approx 0.2$ V, and *up* until the current falls to zero. The available peak swings in the two directions are

$$
\hat v_{\text{sat}} = V_{CEQ} - V_{CE(\text{sat})}, \qquad \hat v_{\text{cut}} = I_{CQ}R_{AC} .
$$

The second is the AC load line's horizontal run from the Q-point to its cutoff end: the current can fall by at most $I_{CQ}$, and a current change of $I_{CQ}$ through $R_{AC}$ is a voltage change of $I_{CQ}R_{AC}$. For a sine wave, which swings equally both ways, the largest peak output without clipping is the *smaller* of the two:

$$
\hat v_{\max} = \min\big(V_{CEQ} - V_{CE(\text{sat})},\ I_{CQ}R_{AC}\big) .
$$

### The optimum Q-point

The swing is largest when the two limits are equal, because then neither side clips first. The Q-point lies on the DC load line, $V_{CEQ} = V_{CC} - I_{CQ}R_{DC}$, so setting the limits equal gives

$$
I_{CQ}R_{AC} = V_{CC} - I_{CQ}R_{DC} - V_{CE(\text{sat})} \quad\Longrightarrow\quad I_{CQ,\text{opt}} = \frac{V_{CC} - V_{CE(\text{sat})}}{R_{DC} + R_{AC}} .
$$

The resulting swing is $I_{CQ,\text{opt}}R_{AC}$ in each direction. When there is no external load and $R_E$ is small, $R_{AC} \approx R_{DC}$ and this reduces to the familiar rule from Chapter 4 of biasing the collector at about half the supply. With a load, the optimum moves to a *higher* current and a *lower* $V_{CEQ}$: the steeper AC line must be centred on a point further up the DC line.

> **Worked example 5.7: swing limits of the lab amplifier**
>
> The Laboratory No. 3 circuit has $V_{CC} = 15$ V, $R_C = 6.8\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$ and $I_{CQ} = 1.0$ mA, so $R_{DC} = 7.8\ \text{k}\Omega$ and $V_{CEQ} = 15 - 1.0\ \text{mA}\times 7.8\ \text{k}\Omega = 7.2$ V. Take $V_{CE(\text{sat})} = 0.2$ V.
>
> **Bypassed, no load.** $R_{AC} = 6.8\ \text{k}\Omega$. Cutoff limit $1.0\ \text{mA}\times 6.8\ \text{k}\Omega = 6.8$ V; saturation limit $7.2 - 0.2 = 7.0$ V. The maximum undistorted peak is 6.8 V (13.6 V peak-to-peak), limited by cutoff. The AC load line runs from $v_{CE} = 7.2 + 6.8 = 14.0$ V at $i_C = 0$ to $i_C = 1.0 + 7.2/6.8 = 2.059$ mA at $v_{CE} = 0$.
>
> **Bypassed, 4.7 kΩ load.** $R_{AC} = 6800\parallel 4700 = 2779\ \Omega$. Cutoff limit $1.0\ \text{mA}\times 2779\ \Omega = 2.779$ V; saturation limit still 7.0 V. The swing collapses to 2.78 V peak. The line now runs from 9.98 V to 3.59 mA. The lab's "3 V rms" (4.24 V peak) would clip on the positive half-cycles, the cutoff side.
>
> **Re-biased for the load.** $I_{CQ,\text{opt}} = (15 - 0.2)/(7800 + 2779) = 1.399$ mA, giving $V_{CEQ} = 15 - 1.399\ \text{mA}\times 7.8\ \text{k}\Omega = 4.088$ V and a symmetric swing of $1.399\ \text{mA}\times 2779\ \Omega = 3.888$ V peak. Check: $4.088 - 0.2 = 3.888$ V, so both limits agree. The higher current also raises $g_m$, to $1.399/26 = 53.81$ mS, and the bypassed gain into the load from $-38.46\ \text{mS}\times 2779\ \Omega = -106.9$ to $-53.81\ \text{mS}\times 2779\ \Omega = -149.5$ ($r_o$ neglected).
>
> **Unbypassed, no load (Experiment 2).** Now $R_E$ carries signal too, so the signal load on the transistor is $R_C + R_E = 7.8\ \text{k}\Omega = R_{DC}$: the AC and DC load lines coincide. The collector voltage is only the $R_C$ part of $v_{ce}$. Cutoff limits the collector swing to $1.0\ \text{mA}\times 6.8\ \text{k}\Omega = 6.8$ V; saturation limits $v_{CE}$ to a 7.0 V drop, of which the collector carries the fraction $6.8/7.8$, or 6.10 V. So the collector can swing 6.10 V peak, and the 4.24 V peak the experiment asks for is comfortably inside.

<!-- visual:i5-1 -->

The interactive above draws both load lines on the output plane of the lab transistor. Move the Q-point current with the slider and change the external load; the AC line pivots about the Q-point, the readouts show the two swing limits, and a sine wave of the largest undistorted amplitude is traced along the AC line. Notice how adding a load makes the cutoff limit the binding one, and how the optimum current moves up as the load gets heavier.

### The small-signal limit comes first

The load line gives a *large-signal* limit: clipping. For the bypassed stage there is a second, much tighter limit, and Section 5.2 has already supplied it. To drive the collector to 6.8 V peak through a gain of about 261 requires $6.8/261.5 = 26$ mV peak at the base, and then the formula gives $\mathrm{HD}_2 = V_p/(4V_T) = 26/104 = 25$ per cent. At $V_p = V_T$ the formula, which came from the first neglected Taylor term, is only an order-of-magnitude guide, but the message is unambiguous: the output would be a badly lopsided sine wave long before it clipped. In a bypassed stage, the distortion of the exponential sets the usable swing; the load line only sets the absolute ceiling.

In the degenerated stage the story reverses. Only the fraction $1/(1 + g_mR_E)$ of the base signal appears across the base-emitter junction, the rest appearing across $R_E$. For the lab, the 4.24 V peak output needs $4.24/6.585 = 0.644$ V peak at the base, but only $0.644/39.46 = 16.3$ mV of it across the junction. Taken alone, 16.3 mV would give $16.3/104 = 16$ per cent second harmonic, but the feedback through $R_E$ divides the second harmonic by a further factor $1 + g_mR_E$ (expanding the exponential and the emitter-resistor drop to second order shows that $\mathrm{HD}_2 \approx V_{p,\text{junction}}/\big(4V_T(1 + g_mR_E)\big)$), which leaves about 0.4 per cent; the verification script confirms this against the full exponential. Degeneration buys linearity as well as predictability, and the load line becomes the real limit. This is one more reason the lab measures 3 V rms outputs on the unbypassed circuit but only "a nice 2 V p-p" on the bypassed one.

## 5.9 High-frequency behaviour: capacitances and the Miller effect

### The real problem

The low-frequency model predicts a gain that stays flat forever as the frequency rises. Real amplifiers do not. Section 2.6 used the course's handout "High-Frequency Cutoff Calculations" to show how a source resistance and a shunt capacitance form a low-pass filter with corner $1/(2\pi R_sC)$. An amplifier input contains such a capacitance, and the transistor itself supplies it. Worse, as the Laboratory No. 1 handout warns when it introduces the cascode, the common-emitter stage suffers from "the unwanted multiplication of the transistor collector-base capacitance by the stage gain [the dreaded 'Miller effect']". This section builds the high-frequency model, derives the Miller effect, and estimates the upper cutoff of the lab amplifier.

### The high-frequency hybrid-pi model

A forward-biased junction stores charge. Two capacitances capture this to first order:

- $C_\pi$, from base to emitter, in parallel with $r_\pi$. It represents the minority-carrier charge stored in the base (which grows in proportion to $I_C$) plus the base-emitter depletion capacitance. It is typically tens of picofarads at a milliampere.
- $C_\mu$, from base to collector. It is the depletion capacitance of the reverse-biased collector-base junction, a few picofarads, and it decreases slowly as $V_{CB}$ increases. Datasheets list it as the output capacitance $C_{ob}$.

Adding them to the low-frequency model gives the circuit of Figure f5-5, left panel: $C_\pi$ across $r_\pi$, $C_\mu$ bridging base and collector, and the controlled source $g_mv_\pi$ with $r_o$ unchanged. Drawn with $C_\mu$ across the top, the model has the shape of the Greek letter π, which is where the name comes from. A base spreading resistance $r_x$ (Section 5.3) is often added in series with the base lead; we omit it, which is reasonable whenever the source resistance is large compared with $r_x$.

<!-- visual:f5-5 -->

### Beta falls with frequency

Short the collector to the emitter for signals and drive the base with a current $i_b$. Now $r_\pi$, $C_\pi$ and $C_\mu$ are all in parallel from base to emitter (the collector end of $C_\mu$ is grounded), so

$$
v_\pi = \frac{i_b}{1/r_\pi + s(C_\pi + C_\mu)} .
$$

The collector current is the controlled source minus the small current $sC_\mu v_\pi$ that $C_\mu$ carries from the base to the collector. That current is negligible below the very high frequency $g_m/(2\pi C_\mu)$, so $i_c \approx g_m v_\pi$ and

$$
\beta(j\omega) = \frac{i_c}{i_b} = \frac{g_m r_\pi}{1 + j\omega r_\pi(C_\pi + C_\mu)} = \frac{\beta_o}{1 + jf/f_\beta}, \qquad f_\beta = \frac{1}{2\pi r_\pi(C_\pi + C_\mu)} .
$$

The current gain is $\beta_o$ up to the **beta cutoff frequency** $f_\beta$, and above it falls as $1/f$. It reaches magnitude 1 at the **transition frequency** $f_T$. For $f \gg f_\beta$, $|\beta| \approx \beta_of_\beta/f$, so

$$
f_T = \beta_o f_\beta = \frac{g_m}{2\pi(C_\pi + C_\mu)} .
$$

The product $\beta_o f_\beta$ does not depend on $\beta_o$ at all, because $r_\pi = \beta_o/g_m$ cancels it. That is why datasheets quote $f_T$, measured as the frequency where $|\beta|$ extrapolates to 1, together with $C_{ob} = C_\mu$. From these two numbers and the bias current you recover the capacitances:

$$
C_\pi = \frac{g_m}{2\pi f_T} - C_\mu .
$$

> **Worked example 5.8, part 1: the capacitances of the lab transistor**
>
> Take $f_T = 250$ MHz and $C_\mu = 2.5$ pF at $I_C = 1.0$ mA. (Illustrative values of the size small-signal datasheets list; at 1 mA the transition frequency is usually lower than the figure quoted at 10 mA, because the depletion capacitance does not scale with current.)
>
> $C_\pi + C_\mu = 0.038462/(2\pi\times 250\times10^6) = 24.49$ pF, so $C_\pi = 24.49 - 2.5 = 21.99$ pF.
>
> $f_\beta = f_T/\beta_o = 250/150 = 1.667$ MHz. Check from the definition: $1/(2\pi\times 3900\times 24.49\times10^{-12}) = 1.667$ MHz.

### The Miller theorem

A capacitor from input to output of an inverting amplifier is far more damaging than the same capacitor from input to ground. The **Miller theorem** makes that precise.

> **Theorem 5.2 (Miller)**
>
> Let an impedance $Z$ connect node 1 to node 2 of a circuit, and suppose that $v_2 = Kv_1$. Then, as far as the currents drawn from nodes 1 and 2 are concerned, $Z$ may be replaced by an impedance $Z/(1 - K)$ from node 1 to ground and an impedance $Z/(1 - 1/K)$ from node 2 to ground.

**Proof.** The current flowing from node 1 into $Z$ is $i_1 = (v_1 - v_2)/Z = v_1(1 - K)/Z$. An impedance $Z_1$ from node 1 to ground would draw $v_1/Z_1$; the two agree when $Z_1 = Z/(1 - K)$. Likewise the current flowing from node 2 into $Z$ is $(v_2 - v_1)/Z = v_2(1 - 1/K)/Z$, which an impedance $Z/(1 - 1/K)$ to ground reproduces. ∎

For a capacitor, $Z = 1/(sC)$ and $Z/(1 - K) = 1/\big(sC(1 - K)\big)$: the capacitor seen from node 1 is multiplied by $1 - K$. For an inverting amplifier $K$ is large and negative, so $1 - K = 1 + |K|$. Intuitively, when the input rises by 1 mV the output falls by $|K|$ mV, so the voltage across the capacitor changes by $(1 + |K|)$ mV, and the input must supply $(1 + |K|)$ times the charge it would supply to a grounded capacitor.

The theorem is exact, but its usefulness depends on knowing $K$. In the amplifier, $K$ itself depends on frequency, and on $Z$. The standard approximation, used throughout this section, is to evaluate $K$ at mid-band. It is good as long as the current through $C_\mu$ is small compared with the controlled-source current, that is, below $g_m/(2\pi C_\mu)$, and as long as the output node has not yet begun to roll off.

### The upper cutoff of the common-emitter stage

In the bypassed CE stage, $C_\mu$ connects the base (node 1) to the collector (node 2), and the mid-band gain between them is $K = -g_mR_L'$. The Miller theorem replaces $C_\mu$ by

$$
C_M = C_\mu(1 - K) = C_\mu(1 + g_mR_L')
$$

from base to ground and by $C_\mu(1 - 1/K) \approx C_\mu$ from collector to ground. The total input capacitance is

$$
C_{in} = C_\pi + C_\mu(1 + g_mR_L') .
$$

The input is now exactly the situation of Section 2.6: the Thevenin resistance driving the base, $R_{th} = R_s\parallel R_B\parallel r_\pi$, in series, and $C_{in}$ in shunt. The input node is a first-order low-pass with corner

$$
f_{in} = \frac{1}{2\pi R_{th}C_{in}} .
$$

The output node has its own smaller time constant, $\tau_{out} = R_L'\,C_\mu(1 - 1/K)$. When one time constant dominates, the upper cutoff is set by it. When they are comparable, the **open-circuit time-constant** estimate, the high-frequency counterpart of the method of Section 5.7, adds the time constants:

$$
f_H \approx \frac{1}{2\pi(\tau_{in} + \tau_{out})}, \qquad \tau_{in} = R_{th}C_{in} .
$$

This also errs on the safe side: it never promises more bandwidth than the circuit has.

> **Worked example 5.8, part 2: the bandwidth of the bypassed lab stage**
>
> With $g_m = 38.46$ mS and $R_L' = 6800\parallel 100\,000 = 6367\ \Omega$, the mid-band base-to-collector gain is $K = -0.038462\times 6367 = -244.9$.
>
> **Miller capacitance.** $C_M = 2.5\ \text{pF}\times(1 + 244.9) = 614.7$ pF. The total input capacitance is $C_{in} = 21.99 + 614.7 = 636.7$ pF. A 2.5 pF capacitor has become, from the base, 28 times larger than $C_\pi$.
>
> **Driven through 1 kΩ.** $R_{th} = 1000\parallel 9699\parallel 3900 = 735.6\ \Omega$, so $\tau_{in} = 735.6\times 636.7\ \text{pF} = 468.3$ ns and $f_{in} = 339.8$ kHz. The output time constant is $\tau_{out} = 6367\times 2.5\ \text{pF}\times(1 + 1/244.9) = 15.98$ ns. Adding, $f_H \approx 1/\big(2\pi\times 484.3\ \text{ns}\big) = 328.6$ kHz. An exact numerical solution of the two-node circuit gives 329.0 kHz. The mid-band gain from the source is $-244.9\times 2781.5/3781.5 = -180.1$.
>
> **Driven from the lab's 5 Ω divider.** $R_{th} = 5\parallel 9699\parallel 3900 = 4.991\ \Omega$ and $\tau_{in} = 3.18$ ns: the input corner alone would be at 50.1 MHz. But the output time constant is still 15.98 ns, five times larger, and it now dominates. The sum gives $f_H \approx 1/\big(2\pi\times 19.16\ \text{ns}\big) = 8.31$ MHz; the exact answer is 8.37 MHz. Using the Miller input pole alone would have overestimated the bandwidth six-fold.

The example carries two lessons. First, the Miller effect is severe: a large gain and a moderate source resistance together produce a bandwidth of a few hundred kilohertz from a transistor whose $f_T$ is 250 MHz. Second, the Miller input pole is not the whole story. It dominates only when the source resistance is appreciable; with a stiff source the output node, with $R_L'$ charging $C_\mu$ and any load capacitance, sets the limit. (In a real circuit $r_x$, the wiring and the scope probe's capacitance at the collector would lower the 8 MHz figure further; the course's high-frequency cutoff handout shows how severely an uncompensated probe and the scope's input capacitance can load a node.)

### Degeneration widens the bandwidth

The emitter resistor helps at high frequency in two ways. The base-to-collector gain falls from $-244.9$ to $K_d = -\beta_oR_C/\big(r_\pi + (\beta_o + 1)R_E\big) = -6.585$, so the Miller multiplier falls from 245.9 to 7.585. And $C_\pi$ is *bootstrapped*: the emitter follows the base, so the voltage across $C_\pi$ is only about $v_b/(1 + g_mR_E)$, and the current it draws, hence its apparent capacitance from the base, is reduced by the same factor.

> **Worked example 5.8, part 3: the degenerated lab stage**
>
> For Experiment 2 ($R_s = 1\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$ unbypassed): $C_M = 2.5\times(1 + 6.585) = 18.96$ pF, and the bootstrapped $C_\pi$ is $21.99/39.46 = 0.557$ pF, so $C_{in} = 19.52$ pF. The base is driven from $R_{th} = 1000\parallel 9699\parallel 154\,900 = 901.3\ \Omega$, so $\tau_{in} = 17.59$ ns. The output time constant is $\tau_{out} = 6800\times 2.5\ \text{pF}\times(1 + 1/6.585) = 19.58$ ns. The estimate is $f_H \approx 1/\big(2\pi\times 37.17\ \text{ns}\big) = 4.28$ MHz, against 4.64 MHz exact.
>
> Compare with part 2 at the same 1 kΩ source: the mid-band gain fell from 180.1 to 5.92, a factor of 30.4, and the bandwidth rose from 0.329 MHz to 4.64 MHz, a factor of 14.1. Gain and bandwidth are traded, though not one-for-one, because the output time constant does not shrink with the gain.

### Cures for the Miller effect

Three remedies follow from the formulas. *Lower the source resistance*: drive the common-emitter stage from an emitter follower, whose output resistance is tens of ohms (Section 5.6). The Miller capacitance is still there, but it is charged through a small $R_{th}$, as the 5 Ω case of Worked example 5.8 showed (from 329 kHz to more than 8 MHz). *Lower the gain across $C_\mu$*: degeneration does this at the cost of gain. *Remove the inverting gain from across $C_\mu$ altogether*: the common-base stage has its base at signal ground, so $C_\mu$ runs from the collector to ground and is not multiplied at all, while its input at the emitter has the very low resistance $r_e$. The cascode of Laboratory No. 1 (Section 2.9), a follower driving a common-base stage, combines the first and third remedies, which is why the handout recommends it "especially at high frequencies".

<!-- visual:i5-2 -->

The interactive above puts the whole chapter's frequency behaviour on one Bode plot: the low-frequency corners of Section 5.7, the flat mid-band of Sections 5.4 and 5.5, and the high-frequency roll-off of this section, all computed exactly from the full small-signal circuit of the lab amplifier. Change the source resistance, the coupling and bypass capacitors, the unbypassed part of the emitter resistor, $C_\mu$ and $f_T$, and compare the exact $-3$ dB frequencies with the time-constant estimates in the readouts. Two experiments are worth doing: raise $R_s$ from 5 Ω to 1 kΩ with $R_{E1} = 0$ and watch the upper cutoff collapse; then raise $R_{E1}$ and watch gain turn into bandwidth.

## 5.10 Choosing a configuration

### The comparison chart

The Low Frequency Hybrid-π Equation Chart of the course gathers the results of Sections 5.4 to 5.6 in one table, which we reproduce in this chapter's notation ($R_L'$ is the total small-signal resistance at the collector, $R_E'$ the total at the emitter; the chart writes $R_L$ and $R_E$). The last column evaluates each entry for the lab transistor ($I_C = 1.0$ mA, $\beta_o = 150$, $r_\pi = 3.9\ \text{k}\Omega$, $R_B = 9.699\ \text{k}\Omega$, $R_C = 6.8\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$, $R_s = 5\ \Omega$, no load, $r_o$ neglected).

| Configuration | Voltage gain | Current gain | Input resistance | Output resistance | Phase reversal | Lab numbers |
|---|---|---|---|---|---|---|
| Common emitter (bypassed) | $-g_mR_L'$ | $\beta_o$ | $r_\pi\parallel R_B$ | $R_C$ | yes | $A_v = -261.5$, $R_{in} = 2.78\ \text{k}\Omega$ |
| CE with $R_E$ | $\approx -R_L'/R_E$ | $\beta_o$ | $[r_\pi + (\beta_o + 1)R_E]\parallel R_B$ | $R_C$ | yes | $A_v = -6.58$, $R_{in} = 9.13\ \text{k}\Omega$ |
| Common collector | $\approx 1$ | $\beta_o + 1$ | $[r_\pi + (\beta_o + 1)R_E']\parallel R_B$ | $[(r_\pi + R_s\parallel R_B)/(\beta_o + 1)]\parallel R_E$ | no | $A_v = 0.975$, $R_{out} = 25.2\ \Omega$ |
| Common base | $\beta_oR_L'/[r_\pi + (\beta_o + 1)R_s]$ | $\beta_o/(\beta_o + 1)$ | $r_\pi/(\beta_o + 1)$ | $R_C$ | no | $R_{in} = 25.8\ \Omega$, $A_v = 261.5$ for $R_s = 0$ |

(The CE-with-$R_E$ and follower gains in the last column are from base to output; the follower is the lab circuit with its output taken from the emitter across the 1 kΩ resistor. The chart's common-base gain also carries the effect of the emitter resistor; we give the form for $R_E \gg r_e$ derived in Section 5.6.)

Read the table by columns. Only the CE-type stages invert. The CE stage has the highest voltage gain, the degenerated CE the most predictable one. The follower has the highest input resistance (limited, in practice, by the bias divider) and by far the lowest output resistance. The common-base stage has the lowest input resistance, the same gain magnitude as the CE stage when driven from a stiff source, and, as Section 5.9 showed, no Miller multiplication. The table lists the chart's *current* gains from base to collector or emitter; the gain delivered to an external load is always smaller, because $R_B$ and $R_C$ divert current.

### Stages are combined

Real amplifiers string configurations together so that each covers another's weakness. The commonest pair is a gain stage followed by a buffer.

> **Worked example 5.9: rescuing a gain stage with a follower**
>
> The degenerated lab stage of Worked example 5.4 ($R_s = 1\ \text{k}\Omega$, $A_v = -5.93$ unloaded) must drive a 600 Ω load through a coupling capacitor.
>
> **Direct connection.** The collector load becomes $R_L' = 6800\parallel 600 = 551.4\ \Omega$. The transistor gain is $-150\times 551.4/154\,900 = -0.534$, and with the input divider 0.9013 the overall gain is $-0.481$. The "amplifier" now attenuates.
>
> **With the follower of Worked example 5.5 in between.** The follower's input resistance, 15.09 kΩ (computed with the 600 Ω load on its emitter), now loads the collector: $R_L' = 6800\parallel 15\,093 = 4688\ \Omega$. The first stage's gain is $0.9013\times(-150\times 4688/154\,900) = -4.091$. The follower passes 0.9870 of its base voltage to the load, independent of what drives its base, so the overall gain is $-4.091\times 0.9870 = -4.038$: 8.4 times the direct connection.
>
> **Output resistance.** The follower is now driven from the collector, a source resistance of $R_C = 6.8\ \text{k}\Omega$. Its output resistance becomes $\big(624 + 6800\parallel 22\,000\big)/121 = (624 + 5194)/121 = 48.09\ \Omega$ in parallel with $1.2\ \text{k}\Omega$ and $20\ \text{k}\Omega$, that is $46.1\ \Omega$: still small compared with 600 Ω, which is why the gain survived.

The same pairing in reverse, a follower in front of a common-emitter or common-base stage, gives a high input resistance and a low driving resistance for the stage that follows, which is exactly the role the follower plays in the Laboratory No. 1 cascode.

## 5.11 Exercises

Take $V_T = 26$ mV throughout, as Problem Set 3 instructs, and neglect $r_o$ unless a value is given.

1. **(Computation)** A transistor is biased at $I_C = 0.5$ mA and has $\beta_o = 200$ and $V_A = 80$ V. Find $g_m$, $r_\pi$, $r_o$ and $r_e$. If a second transistor of the same type has $\beta_o = 400$ and is biased at the same current, which of the four numbers change, and by how much?
2. **(Computation and concept)** (a) What is the largest peak base-emitter signal for which the second-harmonic distortion of a bipolar stage stays below 2 per cent? (b) In the bypassed lab amplifier of Worked example 5.3, the gain from the base-emitter junction to the collector is $g_mR_L' = 244.9$. What is the largest peak output for 2 per cent distortion, and how does it compare with the handout's "nice 2 V p-p"?
3. **(Derivation)** Add a resistor $r_\mu$ from base to collector to the low-frequency hybrid-pi model ($r_\pi$, $g_mv_\pi$, $r_o$). (a) Derive the four common-emitter h-parameters of this model from their definitions. (b) Evaluate them for $r_\pi = 3.9\ \text{k}\Omega$, $g_m = 38.46$ mS, $r_o = 100\ \text{k}\Omega$ and $r_\mu = 50\ \text{M}\Omega$, and explain why the measured $1/h_{oe}$ is smaller than $r_o$.
4. **(Computation)** (Adapted from Problem Set 3.) A bypassed common-emitter stage runs at $I_C = 2$ mA with $\beta_o = 120$. Its bias divider gives $R_B = 4.7\ \text{k}\Omega$, its collector resistor is $R_C = 2.2\ \text{k}\Omega$, it drives an external load $R_L = 3.3\ \text{k}\Omega$, and the source resistance is $R_s = 300\ \Omega$. (a) Find $g_m$, $r_\pi$, $R_{in}$ and the overall voltage gain $v_{out}/v_s$. (b) What would the gain be with the load removed?
5. **(Design)** Design a degenerated stage with a voltage gain of $-4$ (from base to collector), using $R_C = 4.7\ \text{k}\Omega$ at $I_C = 1.2$ mA with $\beta_o = 100$. Choose $R_E$ as the nearest 5 per cent standard value, then compute the actual gain exactly (with $r_\pi$) for $\beta_o = 100$ and for $\beta_o = 300$, and compare with $-R_C/(R_E + r_e)$.
6. **(Derivation)** With the base at signal ground and an unbypassed $R_E$ in the emitter, show that the resistance looking into the collector of the hybrid-pi model (with $r_o$) is $R_{out} = r_o + R_E'(1 + g_mr_o)$, where $R_E' = R_E\parallel r_\pi$. Evaluate it for the lab transistor ($g_m = 38.46$ mS, $r_\pi = 3.9\ \text{k}\Omega$, $r_o = 100\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$), and use the result to justify neglecting $r_o$ in the degenerated-stage analysis of Section 5.5.
7. **(Application)** (Adapted from Quiz 1.) An emitter follower runs from $V_{CC} = 18$ V with $I_C = 8$ mA, $\beta_F = 200$ and $\beta_o = 150$. Its bias divider presents $R_B = 20\ \text{k}\Omega$, and it is driven through a coupling capacitor $C$ from a source with $R_s = 600\ \Omega$. There is no external load. (a) Find the DC base current. (b) Choose $R_E$ (nearest 5 per cent value) so that $V_{RE} \approx V_{CE}$. (c) Find the input resistance looking into the base, and (d) the input resistance of the amplifier. (e) Choose $C$ for a $-3$ dB point at 10 Hz, round up to a standard value, and state the resulting corner. (f) Find the output resistance and (g) the voltage gain $v_e/v_s$.
8. **(Concept and computation)** A bypassed common-emitter stage uses single-resistor bias: $R_B = 2.2\ \text{M}\Omega$ from the 15 V supply to the base, $R_C = 6.8\ \text{k}\Omega$, emitter grounded, $V_{BE} = 0.7$ V, and $\beta_F = \beta_o$. Find $I_C$, $V_{CE}$ and the voltage gain $-g_mR_C$ for $\beta = 100$ and for $\beta = 300$. What does this show about the claim that the bypassed stage's gain is independent of beta, and what further problem appears at $\beta = 300$?
9. **(Design)** Modify the lab amplifier ($I_C = 1.0$ mA, $R_C = 6.8\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$ total, $R_B = 9.699\ \text{k}\Omega$, $R_s = 5\ \Omega$) for a gain of about $-20$ by splitting $R_E$ into an unbypassed $R_{E1}$ and a bypassed $R_{E2}$, using standard values and keeping the DC total close to 1 kΩ. Compute the gain for $\beta_o = 100$, 150 and 300.
10. **(Computation)** In the bypassed lab stage ($R_s = 5\ \Omega$), the input coupling capacitor is raised to 10 μF and the bypass capacitor to 470 μF. Estimate the lower cutoff with the short-circuit time-constant method. The exact value is 17.9 Hz; is the estimate on the safe side?
11. **(Concept)** Complete the answer to Questions 2.8 and 2.9 of Laboratory No. 3: what does the output look like when the input coupling capacitor is replaced by a wire, and why? Use the numbers of Section 5.7, and state what DC voltage you would read at the collector.
12. **(Computation)** A bypassed CE stage has $V_{CC} = 12$ V, $R_C = 3.3\ \text{k}\Omega$, $R_E = 1\ \text{k}\Omega$ (bypassed), $I_{CQ} = 1.5$ mA and a 3.3 kΩ load coupled to the collector; $V_{CE(\text{sat})} = 0.2$ V. (a) Find $V_{CEQ}$ and the ends of the AC load line. (b) Find the maximum undistorted peak output and say which limit binds. (c) Find the optimum $I_{CQ}$, the corresponding $V_{CEQ}$ and the swing.
13. **(Proof)** Let $|H(\omega)| = \omega^2/\sqrt{(\omega^2 + \omega_1^2)(\omega^2 + \omega_2^2)}$, two non-interacting high-pass corners. (a) Prove that the $-3$ dB frequency $\omega_L$ satisfies $\max(\omega_1, \omega_2) < \omega_L \le \omega_1 + \omega_2$. (b) Show that for $\omega_1 = \omega_2$ it equals $\sqrt{1 + \sqrt2}\,\omega_1$. (c) Evaluate it for the lab's single-capacitor corners 57.12 Hz and 63.13 Hz and compare with the exact 111.1 Hz and the estimate 120.3 Hz.
14. **(Computation)** A datasheet gives $f_T = 300$ MHz and $C_{ob} = 4$ pF at $I_C = 10$ mA for a transistor with $\beta_o = 100$. Find $g_m$, $C_\pi$, $r_\pi$, $f_\beta$, and the magnitude of the current gain at 30 MHz.
15. **(Computation)** A bypassed CE stage runs at $I_C = 2$ mA with $\beta_o = 100$, $f_T = 300$ MHz and $C_\mu = 3$ pF; $R_C = 3.3\ \text{k}\Omega$, $R_B = 10\ \text{k}\Omega$, no external load. (a) Find $C_\pi$, the mid-band gain $K$ from base to collector, the Miller capacitance and $C_{in}$. (b) For $R_s = 2\ \text{k}\Omega$, find the mid-band gain from the source, the input-pole estimate of $f_H$, and the open-circuit time-constant estimate (the exact value is 267.3 kHz). (c) Repeat (b) for $R_s = 30\ \Omega$ (exact value 4.82 MHz), and explain why the input pole alone is now a poor estimate.
16. **(Concept and application)** Using the comparison chart of Section 5.10, choose a single-transistor configuration for each task and justify the choice: (a) amplify the signal of a source with 100 kΩ internal resistance without losing most of it; (b) drive a 50 Ω cable from a stage whose output resistance is 5 kΩ; (c) a voltage gain of $-10$ that must not change when the transistor is replaced; (d) a wideband voltage gain of about 100 from a 50 Ω source with little Miller effect; (e) the largest possible voltage gain from one stage on a 15 V supply.
17. **(Concept)** True or false? Give a reason for each. (a) Two transistors with $\beta_o = 100$ and $\beta_o = 300$ biased at the same collector current have the same transconductance. (b) Because an emitter follower has a voltage gain below 1, it cannot have a power gain above 1. (c) Doubling every coupling and bypass capacitor halves the short-circuit time-constant estimate of $f_L$. (d) The Miller effect multiplies $C_\pi$ by the stage gain. (e) With an external load, the AC load line of a bypassed CE stage is less steep than its DC load line.

### Solutions

> **Solution 5.1**
>
> $g_m = I_C/V_T = 0.5\ \text{mA}/26\ \text{mV} = 19.23$ mS. $r_\pi = \beta_o/g_m = 200/0.019231 = 10.4\ \text{k}\Omega$ (check: $200\times 0.026/0.0005 = 10\,400\ \Omega$). $r_o = V_A/I_C = 80/0.0005 = 160\ \text{k}\Omega$. $r_e = r_\pi/(\beta_o + 1) = 10\,400/201 = 51.74\ \Omega$, close to $1/g_m = 52\ \Omega$.
>
> With $\beta_o = 400$ at the same current, $g_m$ and $r_o$ are unchanged (they depend only on $I_C$, $V_T$ and $V_A$). $r_\pi$ doubles to 20.8 kΩ. $r_e = 20\,800/401 = 51.87\ \Omega$ barely moves, because it is essentially $1/g_m$.

> **Solution 5.2**
>
> (a) From $\mathrm{HD}_2 = V_p/(4V_T) \le 0.02$: $V_p \le 0.02\times 4\times 26\ \text{mV} = 2.08$ mV.
>
> (b) The collector signal is $g_mR_L'$ times the base-emitter signal, so the largest output is $2.08\ \text{mV}\times 244.9 = 0.509$ V peak, about 1.02 V peak-to-peak. The handout's 2 V p-p is twice that and, as Worked example 5.3 found, carries about 3.9 per cent second harmonic. It looks clean on a scope because 4 per cent distortion is hard to see by eye.

> **Solution 5.3**
>
> (a) **Output shorted ($v_{ce} = 0$).** The collector is at signal ground, so $r_\mu$ runs from base to ground, in parallel with $r_\pi$. Hence $h_{ie} = r_\pi\parallel r_\mu$ and $v_\pi = i_b(r_\pi\parallel r_\mu)$. A current $v_\pi/r_\mu$ flows from the base through $r_\mu$ into the shorted collector node. It arrives there from inside the circuit, so it reduces the current that must enter through the external collector terminal to feed the controlled source: $i_c = g_mv_\pi - v_\pi/r_\mu$. So
>
> $h_{fe} = \dfrac{i_c}{i_b} = \Big(g_m - \dfrac{1}{r_\mu}\Big)\dfrac{r_\pi r_\mu}{r_\pi + r_\mu} = \dfrac{(g_mr_\mu - 1)\,r_\pi}{r_\pi + r_\mu}$.
>
> **Input open ($i_b = 0$).** A voltage $v_{ce}$ at the collector drives current through $r_\mu$ and $r_\pi$ in series to the emitter, so the base voltage is the divider output $v_{be} = v_{ce}\,r_\pi/(r_\pi + r_\mu)$: $h_{re} = r_\pi/(r_\pi + r_\mu)$. The collector current is the sum of three parts: $v_{ce}/r_o$ through $r_o$, $v_{ce}/(r_\pi + r_\mu)$ through the $r_\mu$–$r_\pi$ path, and $g_mv_{be} = g_mr_\pi v_{ce}/(r_\pi + r_\mu)$ from the controlled source. Hence
>
> $h_{oe} = \dfrac{1}{r_o} + \dfrac{1 + g_mr_\pi}{r_\pi + r_\mu} = \dfrac{1}{r_o} + \dfrac{\beta_o + 1}{r_\pi + r_\mu}$.
>
> Setting $r_\mu \to \infty$ recovers $h_{ie} = r_\pi$, $h_{fe} = g_mr_\pi = \beta_o$, $h_{re} = 0$, $h_{oe} = 1/r_o$, the results of Section 5.3.
>
> (b) $h_{ie} = 3900\parallel 5\times10^7 = 3899.7\ \Omega$. $h_{re} = 3900/50\,003\,900 = 7.80\times10^{-5}$. $h_{fe} = (0.038462\times 5\times10^7 - 1)\times 3900/50\,003\,900 = 149.99$. $h_{oe} = 10^{-5} + 151/50\,003\,900 = 10.00 + 3.02 = 13.02\ \mu\text{S}$, so $1/h_{oe} = 76.8\ \text{k}\Omega$. The measured output resistance is 23 per cent below $r_o$ because, with the base open, a rise in collector voltage pushes current through $r_\mu$ into $r_\pi$; that raises $v_\pi$ slightly, and the controlled source multiplies the effect by $\beta_o$. A tiny $h_{re}$ has a noticeable effect on $h_{oe}$.

> **Solution 5.4**
>
> (a) $g_m = 2/26 = 76.92$ mS and $r_\pi = 120/0.076923 = 1560\ \Omega$. $R_{in} = 4700\parallel 1560 = 1171.2\ \Omega$. Divider: $1171.2/(300 + 1171.2) = 0.7961$. Collector load $R_L' = 2200\parallel 3300 = 1320\ \Omega$. So $A_v = -0.076923\times 1320\times 0.7961 = -80.83$.
>
> (b) Without the load, $R_L' = 2200\ \Omega$ and $A_v = -0.076923\times 2200\times 0.7961 = -134.7$. The load removes 40 per cent of the gain because it is comparable with $R_{out} = R_C$. The structure is the same as the course's solution to Problem Set 3, Problem 1: the gain is $-g_m(R_C\parallel R_L)$ times the input divider formed by $R_s$ and $R_1\parallel R_2\parallel r_\pi$.

> **Solution 5.5**
>
> $r_e = V_T/I_C = 26/1.2 = 21.67\ \Omega$ and $r_\pi = 100\times 0.026/0.0012 = 2167\ \Omega$. For $|A_v| = R_C/(R_E + r_e) = 4$ we need $R_E + r_e = 4700/4 = 1175\ \Omega$, so $R_E = 1153\ \Omega$; the nearest 5 per cent value is 1.2 kΩ.
>
> Exact gain, base to collector: $A_v = -\beta_oR_C/\big(r_\pi + (\beta_o + 1)R_E\big)$. For $\beta_o = 100$: $-470\,000/(2167 + 121\,200) = -3.810$. For $\beta_o = 300$, $r_\pi = 6500\ \Omega$: $-1\,410\,000/(6500 + 361\,200) = -3.835$. The approximation gives $-4700/(1200 + 21.67) = -3.847$.
>
> Tripling beta changes the gain by 0.65 per cent. The 5 per cent resistor tolerance matters far more than the transistor.

> **Solution 5.6**
>
> Drive the collector with a test current $i_t$ and find the collector voltage $v_c$. The base is grounded, so $r_\pi$ runs from the emitter to ground, in parallel with $R_E$. Every bit of $i_t$ must leave through the emitter node into $R_E\parallel r_\pi = R_E'$, so $v_e = i_tR_E'$. Since the base is at 0 V, $v_\pi = v_b - v_e = -i_tR_E'$.
>
> At the collector node, $i_t$ splits between the controlled source ($g_mv_\pi$, collector to emitter) and $r_o$. The current in $r_o$ is therefore $i_t - g_mv_\pi = i_t(1 + g_mR_E')$. The voltage across $r_o$ is that current times $r_o$, and $v_c = v_e + i_t(1 + g_mR_E')r_o$. Dividing by $i_t$:
>
> $R_{out} = R_E' + r_o(1 + g_mR_E') = r_o + R_E'(1 + g_mr_o)$.
>
> For the lab: $R_E' = 1000\parallel 3900 = 795.9\ \Omega$, $g_mr_o = 3846$, so $R_{out} = 100\,000 + 795.9\times 3847 = 3.16\ \text{M}\Omega$. This is 465 times $R_C = 6.8\ \text{k}\Omega$, so in parallel with $R_C$ it changes the output resistance by about 0.2 per cent, and the current $\beta_oi_b$ flows essentially all through $R_C$. Neglecting $r_o$ in Section 5.5 was safe. (With the real 5 Ω source the answer changes by less than 0.1 per cent.)

> **Solution 5.7**
>
> (a) $I_B = I_C/\beta_F = 8\ \text{mA}/200 = 40\ \mu\text{A}$.
>
> (b) $I_E = I_C(\beta_F + 1)/\beta_F = 8.04$ mA. For $V_{RE} = V_{CE}$ each must be 9 V, so $R_E = 9/0.00804 = 1119\ \Omega$; the nearest 5 per cent value is 1.1 kΩ, giving $V_E = 8.844$ V and $V_{CE} = 9.156$ V.
>
> (c) $r_\pi = 150\times 0.026/0.008 = 487.5\ \Omega$. $R_b = r_\pi + (\beta_o + 1)R_E = 487.5 + 151\times 1100 = 166.6\ \text{k}\Omega$.
>
> (d) $R_{in} = 20\ \text{k}\Omega\parallel 166.6\ \text{k}\Omega = 17.86\ \text{k}\Omega$.
>
> (e) The capacitor sees $R_s + R_{in} = 18.46\ \text{k}\Omega$, so $C = 1/(2\pi\times 10\times 18\,456) = 0.862\ \mu\text{F}$. The next standard value up is 1 μF, which puts the corner at $1/(2\pi\times 10^{-6}\times 18\,456) = 8.62$ Hz. Rounding *up* keeps the corner below 10 Hz.
>
> (f) $R_s\parallel R_B = 600\parallel 20\,000 = 582.5\ \Omega$. $(487.5 + 582.5)/151 = 7.086\ \Omega$, and in parallel with 1.1 kΩ, $R_{out} = 7.04\ \Omega$.
>
> (g) $v_e/v_b = 151\times 1100/166\,588 = 0.9971$; input divider $17\,856/18\,456 = 0.9675$; $A_v = 0.9647$.

> **Solution 5.8**
>
> $I_B = (15 - 0.7)/2.2\ \text{M}\Omega = 6.5\ \mu\text{A}$ regardless of beta.
>
> $\beta = 100$: $I_C = 0.65$ mA, $V_{CE} = 15 - 0.65\times 6.8 = 10.58$ V, $A_v = -(0.65/26)\times 6800 = -170$.
>
> $\beta = 300$: $I_C = 1.95$ mA, $V_{CE} = 15 - 1.95\times 6.8 = 1.74$ V, $A_v = -(1.95/26)\times 6800 = -510$.
>
> The gain tripled. The bypassed stage's gain $-g_mR_C = -I_CR_C/V_T$ is independent of beta only if the bias circuit holds $I_C$ fixed; single-resistor bias fixes $I_B$ instead, so $I_C$, $g_m$ and the gain all follow beta. The further problem at $\beta = 300$: the Q-point is only 1.54 V above saturation, so the negative-going swing at the collector is limited to 1.54 V peak. The stabilised divider bias of Chapter 4 cures both.

> **Solution 5.9**
>
> With $R_{E1}$ unbypassed, $|A_v| \approx R_C/(R_{E1} + r_e)$. For 20: $R_{E1} + 26 = 6800/20 = 340$, so $R_{E1} = 314\ \Omega$; use 330 Ω. Then $R_{E2} = 1000 - 330 = 670\ \Omega$; use 680 Ω, so the DC total is 1010 Ω and the bias current falls by only about 1 per cent (we keep $I_C = 1.0$ mA).
>
> Exact (Thevenin form of Section 5.5, $R_s' = 5\parallel 9699 = 4.997\ \Omega$, factor $9699/9704 = 0.99948$): $A_v = -0.99948\times\beta_o\times 6800/\big(4.997 + r_\pi + (\beta_o + 1)\times 330\big)$.
>
> $\beta_o = 100$ ($r_\pi = 2600$): $-18.91$. $\beta_o = 150$ ($r_\pi = 3900$): $-18.97$. $\beta_o = 300$ ($r_\pi = 7800$): $-19.03$. The approximation gives $-6800/356 = -19.10$. The gain varies by 0.6 per cent over a 3 to 1 range of beta.

> **Solution 5.10**
>
> Input capacitor: $R_s + R_{in} = 2786.5\ \Omega$, so $f_1 = 1/(2\pi\times 10^{-5}\times 2786.5) = 5.71$ Hz. Bypass capacitor: it sees $R_{E,\text{seen}} = 25.21\ \Omega$ (Section 5.7), so $f_E = 1/(2\pi\times 470\times10^{-6}\times 25.21) = 13.43$ Hz. Estimate: $f_L \approx 5.71 + 13.43 = 19.14$ Hz. The exact value, 17.9 Hz, is lower, so the estimate is on the safe side by 7 per cent.

> **Solution 5.11**
>
> With the capacitor replaced by a wire, the generator (0 V DC behind 50 Ω) and the 1 kΩ series resistor connect 1050 Ω from the base to 0 V. The divider's Thevenin equivalent (1.774 V behind 9.699 kΩ) then drives the base through a 9.699 kΩ–1050 Ω divider: $V_B = 1.774\times 1050/10\,749 = 0.173$ V. That is far below the roughly 0.6 V needed for conduction, so $I_B \approx 0$, $I_C \approx 0$, there is no drop across $R_C$, and the collector sits at the 15 V supply. The output signal vanishes: the transistor has been cut off by the DC path through the source. In terms of the other circuit elements, the source resistance is small compared with $R_2 = 11\ \text{k}\Omega$ and shunts it, destroying the bias. The coupling capacitor exists precisely to block this DC path.

> **Solution 5.12**
>
> (a) $R_{DC} = 3.3 + 1 = 4.3\ \text{k}\Omega$, so $V_{CEQ} = 12 - 1.5\times 4.3 = 5.55$ V. $R_{AC} = 3300\parallel 3300 = 1650\ \Omega$. Ends: $v_{CE,\max} = 5.55 + 1.5\ \text{mA}\times 1650\ \Omega = 8.025$ V and $i_{C,\max} = 1.5 + 5.55/1.65 = 4.864$ mA.
>
> (b) Cutoff limit $1.5\ \text{mA}\times 1650\ \Omega = 2.475$ V; saturation limit $5.55 - 0.2 = 5.35$ V. The maximum undistorted peak is 2.475 V, limited by cutoff.
>
> (c) $I_{CQ,\text{opt}} = (12 - 0.2)/(4300 + 1650) = 1.983$ mA, $V_{CEQ} = 12 - 1.983\times 4.3 = 3.472$ V, and the swing is $1.983\ \text{mA}\times 1650\ \Omega = 3.272$ V peak. Check: $3.472 - 0.2 = 3.272$ V.

> **Solution 5.13**
>
> (a) Setting $|H|^2 = 1/2$: $2\omega^4 = (\omega^2 + \omega_1^2)(\omega^2 + \omega_2^2)$, that is $\omega^4 - S\omega^2 - P = 0$ with $S = \omega_1^2 + \omega_2^2$ and $P = \omega_1^2\omega_2^2$. This is a quadratic in $x = \omega^2$, whose positive root is $x = \big(S + \sqrt{S^2 + 4P}\big)/2$ (the other root is negative because the product of the roots, $-P$, is negative).
>
> Lower bound: $\sqrt{S^2 + 4P} > S$ because $P > 0$, so $x > S \ge \max(\omega_1, \omega_2)^2$.
>
> Upper bound: $(\omega_1 + \omega_2)^2 = S + 2\sqrt P$. We need $S + \sqrt{S^2 + 4P} \le 2S + 4\sqrt P$, that is $\sqrt{S^2 + 4P} \le S + 4\sqrt P$. Both sides are positive, so square: $S^2 + 4P \le S^2 + 8S\sqrt P + 16P$, which holds because every term added on the right is non-negative. Taking square roots of $x$ gives both bounds. ∎
>
> (b) With $\omega_1 = \omega_2$: $S = 2\omega_1^2$, $P = \omega_1^4$, so $x = \big(2 + \sqrt{8}\big)\omega_1^2/2 = (1 + \sqrt2)\omega_1^2$ and $\omega_L = \sqrt{1 + \sqrt2}\,\omega_1 = 1.554\,\omega_1$.
>
> (c) With $f_1 = 57.12$ and $f_2 = 63.13$ Hz: $S = 3262.7 + 3985.4 = 7248.1$, $P = 1.3003\times10^7$, $\sqrt{S^2 + 4P} = 10\,225$, so $f_L = \sqrt{(7248.1 + 10\,225)/2} = 93.5$ Hz. The bounds are 63.1 Hz and 120.3 Hz. The real circuit's 111.1 Hz is inside the bounds but above the idealised 93.5 Hz, because its two networks interact strongly: the exact poles are at 110.3 Hz and 10.0 Hz, not at the single-capacitor corners, though their sum is still 120.3 Hz. The simple sum lies above the true value, as the upper bound requires.

> **Solution 5.14**
>
> $g_m = 10/26 = 0.3846$ S. $C_\pi + C_\mu = g_m/(2\pi f_T) = 0.3846/(2\pi\times 3\times10^8) = 204.0$ pF, so $C_\pi = 204.0 - 4 = 200.0$ pF. $r_\pi = 100/0.3846 = 260\ \Omega$. $f_\beta = f_T/\beta_o = 3$ MHz (check: $1/(2\pi\times 260\times 204.0\ \text{pF}) = 3.00$ MHz). At 30 MHz, $|\beta| = 100/\sqrt{1 + (30/3)^2} = 100/\sqrt{101} = 9.95$, close to the asymptote $f_T/f = 10$.

> **Solution 5.15**
>
> (a) $g_m = 76.92$ mS, $r_\pi = 100/0.076923 = 1300\ \Omega$. $C_\pi + C_\mu = 0.076923/(2\pi\times 3\times10^8) = 40.81$ pF, so $C_\pi = 37.81$ pF. $K = -g_mR_C = -0.076923\times 3300 = -253.8$. $C_M = 3\ \text{pF}\times 254.8 = 764.5$ pF, so $C_{in} = 37.81 + 764.5 = 802.3$ pF. The output-side capacitance is $3\times(1 + 1/253.8) = 3.012$ pF, so $\tau_{out} = 3300\times 3.012\ \text{pF} = 9.94$ ns.
>
> (b) $R_{B}\parallel r_\pi = 10\,000\parallel 1300 = 1150.4\ \Omega$; mid-band gain $-253.8\times 1150.4/3150.4 = -92.70$. $R_{th} = 2000\parallel 10\,000\parallel 1300 = 730.3\ \Omega$, $\tau_{in} = 730.3\times 802.3\ \text{pF} = 586.0$ ns, input-pole estimate $f_H = 1/(2\pi\times 586.0\ \text{ns}) = 271.6$ kHz. Open-circuit time constants: $1/\big(2\pi\times 595.9\ \text{ns}\big) = 267.1$ kHz. Both are within 2 per cent of the exact 267.3 kHz, because $\tau_{in}$ dominates.
>
> (c) Mid-band gain $-253.8\times 1150.4/1180.4 = -247.4$. $R_{th} = 30\parallel 10\,000\parallel 1300 = 29.24\ \Omega$, $\tau_{in} = 23.46$ ns, input-pole estimate 6.78 MHz, 41 per cent above the exact 4.82 MHz. The time-constant sum $23.46 + 9.94 = 33.40$ ns gives 4.77 MHz, within about 1 per cent. With a stiff source the two time constants are comparable, so the output node cannot be ignored.

> **Solution 5.16**
>
> (a) A **common collector** (follower), which has no voltage gain but does not lose the signal; follow it with a CE stage if voltage gain is also needed (Worked example 5.9 shows the pairing). Its input resistance $[r_\pi + (\beta_o + 1)R_E']\parallel R_B$ can be hundreds of kilohms if the bias resistors are made large; a CE stage would present only $r_\pi\parallel R_B$, a few kilohms, and lose almost all of the signal in the divider.
>
> (b) A **common collector**: its output resistance is about $(r_\pi + R_s\parallel R_B)/(\beta_o + 1)$. With a 5 kΩ driving resistance and $\beta_o = 150$ that is of order 30 to 60 Ω, comparable with or below the cable's 50 Ω, where a CE stage would present kilohms.
>
> (c) A **CE stage with unbypassed $R_E$** and $R_C/R_E = 10$: the gain $\approx -R_L'/R_E$ depends on a resistor ratio, not on the transistor.
>
> (d) A **common base** stage: its input resistance $r_e$ is low, suiting a 50 Ω source; its gain $\beta_oR_L'/[r_\pi + (\beta_o + 1)R_s]$ can reach 100 with a large enough $R_C$; and its base is at signal ground, so $C_\mu$ is not Miller-multiplied. (A cascode is the two-transistor refinement.)
>
> (e) A **bypassed CE** stage: $|A_v| = V_{R_C}/V_T$, limited only by how many DC volts can sit across $R_C$, about 200 to 300 on a 15 V supply.

> **Solution 5.17**
>
> (a) True: $g_m = I_C/V_T$ contains no beta. Only $r_\pi = \beta_o/g_m$ differs.
>
> (b) False: it has current gain. Worked example 5.5 found a power gain of 24.5 with a voltage gain of 0.87.
>
> (c) True: every term $1/(2\pi R_kC_k)$ halves, so their sum halves. (The exact $f_L$ also halves, because scaling every capacitor by 2 is the same as scaling frequency by 1/2.)
>
> (d) False: the Miller effect multiplies $C_\mu$, the capacitor bridging the inverting gain. $C_\pi$ sits across the input and, with emitter degeneration, is actually *reduced* by bootstrapping, by the factor $1 + g_mR_E$.
>
> (e) False: $R_{AC} = R_C\parallel R_L$ is smaller than $R_{DC} = R_C + R_E$, so the AC load line, of slope $-1/R_{AC}$, is steeper.

## 5.12 Summary

A bipolar transistor is exponential, but a signal of a few millivolts sees only the tangent to the exponential at the Q-point, and the tangent is a linear circuit: the hybrid-pi model. Its central number, the transconductance $g_m = I_C/V_T$, is set entirely by the bias current, which is why good bias design (Chapter 4) is a precondition for predictable gain. The h-parameters describe the same two-port as measured at its terminals, and the hybrid-pi model is the h-parameter model with $h_{re} = 0$.

Every amplifier is analysed with the same four steps: DC bias, small-signal parameters, a small-signal circuit with supplies and large capacitors shorted, and linear analysis. Two reflection rules do most of the work: an impedance in the emitter looks $\beta_o + 1$ times larger from the base, and a resistance in the base lead looks $\beta_o + 1$ times smaller from the emitter. From them follow the common-emitter stage (large inverting gain $-g_mR_L'$, modest input resistance), the degenerated stage (gain $\approx -R_L'/R_E$, set by resistors), the emitter follower (gain near 1, high input and very low output resistance) and the common-base stage (low input resistance, no Miller effect).

The mid-band has two edges. Below it, coupling and bypass capacitors stop being short circuits; each one contributes a corner $1/(2\pi R_kC_k)$ set by the resistance it sees, and the emitter bypass, seeing only tens of ohms, usually dominates. Above it, $C_\pi$ and especially $C_\mu$, multiplied by the Miller effect, form a low-pass filter with the source resistance, while the collector node adds its own time constant. Between the edges, the AC load line and the distortion of the exponential limit how large the signal can be.

- $g_m = I_C/V_T$, $r_\pi = \beta_o/g_m$, $r_o = V_A/I_C$, $r_e \approx 1/g_m$; small signal means $\mathrm{HD}_2 = V_p/(4V_T)$ is small.
- CE: $A_v = -g_mR_L'\,R_{in}/(R_s + R_{in})$, $R_{in} = R_B\parallel r_\pi$, $R_{out} = R_C\parallel r_o$; with the emitter bypassed, $|A_v| = V_{R_C}/V_T$.
- Theorem 5.1: $Z_b = r_\pi + (\beta_o + 1)Z_E$; degenerated gain $-\beta_oR_L'/\big(R_s + r_\pi + (\beta_o + 1)R_E\big) \approx -R_L'/R_E$.
- Follower: $A_v \approx 1$, $R_{out} = R_E\parallel(r_\pi + R_s\parallel R_B)/(\beta_o + 1)$.
- Low-frequency corners: $1/(2\pi R_kC_k)$ with $R_k$ the resistance seen by $C_k$; bypass sees $R_E\parallel(r_\pi + R_s')/(\beta_o + 1)$; $f_L \approx$ sum of corners.
- AC load line slope $-1/R_{AC}$; maximum peak swing $\min(V_{CEQ} - V_{CE(\text{sat})}, I_{CQ}R_{AC})$; optimum $I_{CQ} = (V_{CC} - V_{CE(\text{sat})})/(R_{DC} + R_{AC})$.
- High frequency: $f_T = g_m/\big(2\pi(C_\pi + C_\mu)\big)$, $f_\beta = f_T/\beta_o$; Miller $C_M = C_\mu(1 + g_mR_L')$; $f_H \approx 1/\big(2\pi(R_{th}C_{in} + R_L'C_\mu)\big)$.

## Sources

Course materials, MIT 6.101 Introductory Analog Electronics Laboratory, Spring 2007, MIT OpenCourseWare, [course home page](https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/):

- Ron Roscoe, Low Frequency Hybrid-π Equation Chart: the formulas for gain, current gain, input and output impedance and phase reversal of the CE, CE-with-$R_E$, CC and CB stages (Sections 5.4 to 5.6 and the chart of Section 5.10).
- Transistor amplifier configurations handout: the common-emitter, common-collector and common-base circuits (Sections 5.4, 5.6 and 5.10).
- Laboratory No. 3, Experiments 2 and 3 (transistor AC measurements with unbypassed and bypassed emitter resistor): the circuit values, the gain formulas and the quoted remarks on beta-independence and gain limits, the low-frequency measurements with 1 μF and 0.1 μF coupling capacitors and the jumper question (Worked examples 5.1, 5.3, 5.4 and 5.6, Section 5.8, Exercise 11).
- Laboratory No. 1, Experiment 2: the cascode remark on the Miller effect and the role of the emitter follower and common-base stage (Sections 5.6 and 5.9).
- Problem Set 3 and its solutions: $V_T = 26$ mV, the hybrid-pi parameters, the common-emitter and emitter-follower gains, and the test-source derivation of the base input resistance (Theorem 5.1, Worked examples 5.1 and 5.5). Exercise 4 is adapted from Problem Set 3.
- Quiz 1, Problem 4 (emitter-follower bias, input impedance, coupling capacitor, output impedance, gain and load line): Exercise 7 is adapted from it.
- Ron Roscoe, High-Frequency Cutoff Calculations: the source-resistance and shunt-capacitance low-pass model used for the input node in Section 5.9, and the example of probe and oscilloscope input capacitance loading a node.
- Reading "A Regulated dc Power Supply" (emitter follower with Zener reference): the Thevenin resistance $R_Z/(\beta_F + 1)$ quoted in Section 5.6.
- Course syllabus: the topic sequence (hybrid-pi equivalent circuit, h-parameters, high-frequency behaviour, AC load line, common-collector amplifier).

Supplementary (not course material): the extensions of the hybrid-pi model ($r_x$, $r_\mu$), the Miller theorem in general form, and the short-circuit and open-circuit time-constant methods follow standard textbook treatments, for example A. S. Sedra and K. C. Smith, *Microelectronic Circuits* (Oxford University Press). The numerical values of $f_T$, $C_\mu$ and the h-parameter table in Worked examples 5.2 and 5.8 are illustrative, not measured course data. The Problem Set 3 handout itself refers students to D. Neamen, *Circuit Analysis and Design*, for supporting text.
