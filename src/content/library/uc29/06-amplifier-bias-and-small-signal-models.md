## 6.1 An amplifier that amplifies, but bends the signal

Chapter 5 built an amplifier from one MOSFET, one resistor and one supply. Its gate is driven by the input voltage $v_I$; the drain is tied through a load resistor $R_L$ to a supply $V_S$; the output $v_O$ is taken from the drain. The large-signal analysis of that circuit, done under the saturation discipline, gave the input–output relation

$$
v_O = V_S - \frac{K R_L}{2}\,(v_I - V_T)^2 ,
$$

valid as long as the MOSFET stays in its saturation region. A small change of $v_I$ produces a larger change of $v_O$, so the circuit *does* amplify. But the relation is a parabola, not a straight line.

Professor Agarwal shows what that means at the start of Lecture 10. He feeds the amplifier a triangular wave and displays the output: it is bigger, but it is no longer a triangle. Its tips are flattened and its upward and downward halves have different shapes. The amplifier amplifies, but it distorts. Two weeks earlier the course had set itself the goal of building a *linear* amplifier, one whose output is a constant multiple of its input, so that a microphone signal, a sensor reading or a radio signal comes out bigger without being bent. A square-law curve does not do that.

This chapter is about the trick that rescues the situation, and about the toolkit that grows out of it.

- The trick is **biasing**: add a constant DC voltage to the input so that the circuit sits at a chosen *operating point* in the middle of its useful range, and superimpose a *small* signal on top of it.
- The analysis is **small-signal analysis**: around the operating point the curve is almost straight, so the response to the small signal is almost linear, with a gain equal to the slope of the curve there.
- The shortcut is the **small-signal circuit**: replace every element by a linear small-signal model (the MOSFET by a voltage-controlled current source, a DC supply by a short circuit, a resistor by itself) and analyse the resulting *linear* circuit with the tools of Chapter 2.

Chapter 4 introduced the same idea for two-terminal devices (the "boost and shrink" of the Expo Dweeb). Here it meets a three-terminal device and a real amplifier, and it becomes a design method: the choice of operating point sets the gain, the largest signal you can handle, and how much distortion you accept.

We will use one running example throughout, chosen so the numbers come out clean:

$$
V_S = 10\ \text{V}, \qquad R_L = 4\ \text{k}\Omega, \qquad K = 1\ \text{mA/V}^2, \qquad V_T = 1\ \text{V}.
$$

A useful habit with these units: a current in mA times a resistance in kΩ is a voltage in V, and $K R_L$ has units $(\text{mA/V}^2)(\text{k}\Omega) = 1/\text{V}$. For the running example $K R_L = 4\ \text{V}^{-1}$, so the transfer relation is simply $v_O = 10 - 2(v_I - 1)^2$ volts.

## 6.2 The large-signal picture again: three-terminal devices and the amplifier curve

Before we can linearise anything we need a precise picture of the curve we are linearising and of the region in which it is valid. The 6.002 schedule devotes a recitation to exactly this review ("3-terminal device representations, amplifier input-output curves"), and we follow its order: first the device, then the circuit.

### The MOSFET as a three-terminal device

A MOSFET has three terminals: the **gate** G, the **drain** D and the **source** S. It is natural to treat it as having two ports that share the source terminal:

- the **input** (or control) port between gate and source, with voltage $v_{GS}$ and gate current $i_G$;
- the **output** port between drain and source, with voltage $v_{DS}$ and drain current $i_{DS}$ (flowing into the drain and out of the source).

Chapters 3 and 5 built up a sequence of models for this device, each adequate for a different purpose:

| Model | Input port | Output port | Used for |
|---|---|---|---|
| S (switch) | open circuit, $i_G = 0$ | open for $v_{GS} < V_T$, short for $v_{GS} \ge V_T$ | logic, first pass |
| SR (switch–resistor) | open circuit | open, or a resistance $R_{ON}$ | logic levels, static power |
| SCS (switch–current source) | open circuit | open for $v_{GS} < V_T$; current source $\tfrac{K}{2}(v_{GS} - V_T)^2$ in saturation | amplifiers |

All three agree on one point that matters a great deal later: **the gate draws no current**, $i_G = 0$. The input port is an open circuit.

The SCS model splits the device's behaviour into regions:

- **Cutoff**, $v_{GS} < V_T$: $i_{DS} = 0$.
- **Saturation**, $v_{GS} \ge V_T$ and $v_{DS} \ge v_{GS} - V_T$: the drain current is set by the gate voltage alone, $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$, no matter what $v_{DS}$ is.
- **Triode**, $v_{GS} \ge V_T$ but $v_{DS} < v_{GS} - V_T$: the square law no longer holds and the current depends strongly on $v_{DS}$.

Here $V_T$ is the **threshold voltage** and $K$ (in mA/V²) is a constant set by the device's geometry and materials. In saturation the output port behaves as a **voltage-controlled current source**: a current source whose value is controlled by a voltage at a *different* port. That is what makes amplification possible, and it is exactly the kind of dependent source introduced in Chapter 5.

The **saturation discipline**, which Lecture 10 restates at the outset, is a promise we make as designers: we will use the MOSFET only in its saturation region. In exchange, every analysis can use the single square-law current-source model, and we never have to ask which region the device is in. Agarwal is blunt that this is a legitimate engineering choice, not a weakness: a discipline that simplifies our lives and still lets us build useful things is quite acceptable. The price is that we must work out, and respect, the boundaries of that region.

### The amplifier as a three-port box

Step back from the transistor to the whole circuit. Later in the course (Lecture 19, when the operational amplifier is introduced) Agarwal redraws this same MOSFET amplifier as a box with three ports: an **input port** (where $v_I$ is applied), an **output port** (drain to ground, where $v_O$ appears) and a **power port** (where $V_S$ is connected). The box can then be used as a building block if we know a few of its properties: that its input current is zero, what its gain is, and what Thévenin equivalent it presents at its output. This chapter computes all three for the MOSFET amplifier: the gain in Sections 6.4 and 6.7, and the input and output resistances in Section 6.8.

### The amplifier's input–output curve

With the source grounded, $v_{GS} = v_I$ and $v_{DS} = v_O$. KVL around the output loop gives $v_O = V_S - R_L i_{DS}$. In saturation $i_{DS} = \tfrac{K}{2}(v_I - V_T)^2$, so

$$
v_O = V_S - \frac{K R_L}{2}\,(v_I - V_T)^2 \qquad \text{(saturation)} .
$$

As $v_I$ rises from 0, three things happen in turn.

1. For $v_I < V_T$ the MOSFET is cut off, no current flows, there is no drop across $R_L$, and $v_O = V_S$. The curve is a flat line at height $V_S$.
2. At $v_I = V_T$ the device turns on and the parabola starts, with zero slope. As $v_I$ increases, $v_O$ falls ever more steeply.
3. The fall continues until the saturation condition $v_{DS} \ge v_{GS} - V_T$, that is $v_O \ge v_I - V_T$, fails. On the boundary $v_O = v_I - V_T$; beyond it the MOSFET is in triode and the parabola no longer describes the circuit.

The valid range of the input under the saturation discipline therefore runs from $V_T$ up to the input at which the parabola meets the line $v_O = v_I - V_T$. To find it, write $u = v_I - V_T$ (the amount by which the gate exceeds threshold, often called the **overdrive**). The boundary condition reads

$$
V_S - \frac{K R_L}{2}\,u^2 = u
\quad\Longleftrightarrow\quad
\frac{K R_L}{2}\,u^2 + u - V_S = 0 .
$$

This is a quadratic in $u$. Multiplying by $2/(K R_L)$ and using the quadratic formula, the positive root is

$$
u_{\max} = \frac{-1 + \sqrt{1 + 2 K R_L V_S}}{K R_L},
\qquad
v_{I,\max} = V_T + \frac{-1 + \sqrt{1 + 2 K R_L V_S}}{K R_L}.
$$

(The other root is negative and would correspond to $v_I < V_T$, where the device is off, so we discard it.) This is precisely the expression on the Lecture 11 load-line slide. At that input the output has fallen to $v_{O,\min} = u_{\max}$, because on the boundary $v_O = v_I - V_T = u$.

There is an equivalent way to state the saturation condition that will be handy on the load-line plot. Substituting $u \le v_O$ into $i_{DS} = \tfrac{K}{2}u^2$ gives $i_{DS} \le \tfrac{K}{2}v_O^2$: the operating point must lie below the parabola $i_{DS} = \tfrac{K}{2}v_{DS}^2$ in the $(v_{DS}, i_{DS})$ plane. The Lecture 10 slides note this equivalence.

> **Worked example 6.1: the running amplifier's valid ranges**
>
> With $V_S = 10$ V, $R_L = 4$ kΩ, $K = 1$ mA/V² and $V_T = 1$ V we have $K R_L = 4\ \text{V}^{-1}$ and $2 K R_L V_S = 2 \cdot 4 \cdot 10 = 80$.
>
> The boundary root is $u_{\max} = (-1 + \sqrt{81})/4 = (-1 + 9)/4 = 2$ V. So the input operating range is $1\ \text{V} \le v_I \le 3\ \text{V}$.
>
> At $v_I = 3$ V: $v_O = 10 - 2(2)^2 = 2$ V, and indeed $v_O = v_I - V_T = 2$ V, so the point sits exactly on the triode boundary. The drain current there is $i_{DS} = \tfrac12 \cdot 1 \cdot 2^2 = 2$ mA, and the KVL check $10 - 4 \cdot 2 = 2$ V agrees.
>
> The corresponding output range is $2\ \text{V} \le v_O \le 10\ \text{V}$. Notice that an input range only 2 V wide maps onto an output range 8 V wide: on average the curve has slope $-8/2 = -4$. That average is a first hint of amplification.

The figure below draws this curve. Look at three features: the flat cutoff segment at $V_S$, the parabola in the shaded saturation band between $v_I = 1$ V and $v_I = 3$ V, and the dashed boundary line $v_O = v_I - V_T$ that the parabola meets at (3 V, 2 V). The green tangent at the point (2 V, 8 V) previews the next two sections.

<!-- visual:f6-1 -->

The slide summarising Lecture 10's review calls the band between $V_T$ and $v_{I,\max}$ the "interesting" region for the input, and the matching band of outputs the interesting region for $v_O$. Everything else in this chapter happens inside that band.

## 6.3 Biasing: giving the signal a DC boost

### Why the raw signal does not work

Suppose the interesting signal is a small sinusoid centred on zero, say 0.1 V peak, coming from a sensor. Apply it directly to the gate. For the whole negative half of the cycle $v_I < 0 < V_T$, and even at its positive peak $v_I = 0.1$ V is below the 1 V threshold. The MOSFET never turns on; the output sits at $V_S$ and nothing is amplified. A signal centred on zero lands on the flat cutoff segment of the curve, where the slope is zero.

### The fix: an offset

Lecture 10 calls the remedy the "boost". Put a DC voltage source $V_I$ in series with the signal source, so that the gate sees

$$
v_I = V_I + v_i .
$$

The DC part lifts the signal up into the interesting band; the small part rides on top. On the slides this is the circuit with two stacked sources at the input, labelled "offset voltage or bias". As long as $v_i$ stays small, $v_I$ stays near $V_I$, and the circuit spends all its time on a short piece of the curve near the point $(V_I, V_O)$.

That point is the **operating point** (also called the **bias point** or quiescent point). It has three coordinates:

- the input bias $V_I$,
- the output bias $V_O = V_S - \tfrac{K R_L}{2}(V_I - V_T)^2$,
- the bias current $I_{DS} = \tfrac{K}{2}(V_I - V_T)^2$.

They are the values the circuit settles at when the signal is zero, so they satisfy every equation of the circuit with $v_i = 0$. Lecture 10 stresses this seemingly trivial fact ("stash it away"), because the whole derivation in the next section depends on it.

### The notation

The course uses a careful naming convention, the same one Chapter 4 introduced:

| Symbol | Name | Meaning |
|---|---|---|
| $v_I$ (lower-case $v$, upper-case subscript) | total variable | what a voltmeter would read at the input |
| $V_I$ (upper-case $V$, upper-case subscript) | operating-point (DC bias) value | the constant part |
| $v_i$ (lower-case $v$, lower-case subscript) | small-signal (incremental) variable | the part that varies |

and similarly $v_O = V_O + v_o$ at the output and $i_{DS} = I_{DS} + i_{ds}$ for the drain current. Agarwal remarks that he dislikes O as a subscript because a big O and a small O differ only in how large you write them; in handwriting it pays to make the difference obvious. The small-signal variable is the same thing as the $\Delta v_I$ of a calculus course, a perturbation or increment; "small-signal", "incremental" and "linearised" are used interchangeably.

### The graphical view: a new pair of axes

Here is the key observation, made on the Lecture 10 slide titled "Insight": although the transfer curve is a parabola, the small piece of it near any operating point looks almost straight. If we draw a new pair of axes with origin at $(V_I, V_O)$, measuring $v_i$ to the right and $v_o$ upwards, then small excursions along the curve trace out what is very nearly a line through the new origin. Its slope is the slope of the curve at the operating point. In those shifted coordinates the circuit behaves like a linear amplifier.

The lecturer demonstrates this. With a large triangular input the output is a distorted, rounded shape. He then keeps the DC boost fixed and shrinks the triangle; the output becomes a clean, inverted, amplified triangle. A student objects that the output is now only as big as the input used to be. The answer is that the experiment should be read the other way round: if the small triangle *is* the signal (as from a weak sensor), then the circuit amplifies it linearly. To make a large signal larger still, one uses a second amplifier stage designed for larger signals, which we will study in Section 6.6.

The left panel of the figure below shows the input as a function of time: a constant $V_I$ with a small sinusoid $v_i$ riding on it. The right panel shows the output: a constant $V_O$ with an inverted and larger sinusoid $v_o$. Both waveforms are total variables; the dashed horizontal lines mark their DC parts.

<!-- visual:f6-2 -->

> **Worked example 6.2: biasing the running amplifier**
>
> Choose the input bias in the middle of the valid input range found in Worked example 6.1: $V_I = (1 + 3)/2 = 2$ V. Then $V_I - V_T = 1$ V and
>
> $I_{DS} = \tfrac{K}{2}(V_I - V_T)^2 = \tfrac12 \cdot 1 \cdot 1^2 = 0.5$ mA, $\quad V_O = V_S - R_L I_{DS} = 10 - 4 \cdot 0.5 = 8$ V.
>
> Check the saturation discipline at the operating point: $V_O = 8 \ge V_I - V_T = 1$. It holds with a wide margin. If the input is $v_I(t) = 2 + 0.05\sin\omega t$ volts, then $V_I = 2$ V and $v_i(t) = 0.05\sin\omega t$ V.
>
> Notice that the operating point is the midpoint of the *input* range but not of the *output* range: the output range is 2 V to 10 V, whose midpoint is 6 V, yet $V_O = 8$ V. The parabola is shallow near $V_T$ and steep near $v_{I,\max}$, so equal steps of input do not produce equal steps of output. We will come back to this asymmetry when we discuss distortion.

## 6.4 The small-signal gain, derived

Lecture 10 promises to show the near-linearity three ways: graphically (done above), mathematically, and from a circuit viewpoint. Here is the mathematics. Chapter 4 used a Taylor series; for the square law, as Agarwal points out, we do not need one, because the expression can be expanded exactly.

### The full expansion

Start from the transfer relation, valid in saturation:

$$
v_O = V_S - \frac{K R_L}{2}\,(v_I - V_T)^2 .
$$

The operating point satisfies the same relation (this is the fact we stashed away):

$$
V_O = V_S - \frac{K R_L}{2}\,(V_I - V_T)^2 . \qquad (\star)
$$

Now substitute the total variables $v_I = V_I + v_i$ and $v_O = V_O + v_o$:

$$
V_O + v_o = V_S - \frac{K R_L}{2}\,\big((V_I + v_i) - V_T\big)^2 .
$$

Regroup the bracket so that the bias part stays together. Nothing has been approximated; we have only moved $V_T$:

$$
V_O + v_o = V_S - \frac{K R_L}{2}\,\big((V_I - V_T) + v_i\big)^2 .
$$

Expand the square, $(a + b)^2 = a^2 + 2ab + b^2$ with $a = V_I - V_T$ and $b = v_i$:

$$
V_O + v_o = V_S - \frac{K R_L}{2}\,(V_I - V_T)^2 - K R_L\,(V_I - V_T)\,v_i - \frac{K R_L}{2}\,v_i^2 .
$$

The first two terms on the right are exactly $V_O$, by $(\star)$. Cancel $V_O$ from both sides:

$$
v_o = -K R_L\,(V_I - V_T)\,v_i \;-\; \frac{K R_L}{2}\,v_i^2 . \qquad \text{(exact, in saturation)}
$$

This equation is still exact. It says the output perturbation has a part proportional to $v_i$ and a part proportional to $v_i^2$. Only now do we make the small-signal approximation. The ratio of the second term to the first is

$$
\frac{\tfrac{K R_L}{2}\,v_i^2}{K R_L (V_I - V_T)\,v_i} = \frac{v_i}{2(V_I - V_T)} ,
$$

so if $|v_i| \ll 2(V_I - V_T)$ the square term is negligible and

$$
v_o \approx -K R_L\,(V_I - V_T)\,v_i .
$$

This is the one place where something other than algebra was done, and Agarwal says so explicitly in the lecture: every other step was pure algebra. He illustrates the size of the neglected term with a bias of 5 V and a signal of 0.1 V, where the square of the signal is 0.01, some 500 times smaller than the bias. Our ratio makes the comparison precise: the relevant scale is not $V_I$ itself but twice the overdrive, $2(V_I - V_T)$, as the lecture also hints when it assumes $V_T$ is small enough that $V_I - V_T$ is still large compared with $v_i$.

### Transconductance and gain

The coefficient in front of $v_i$ depends only on the circuit parameters and the bias point, so for a fixed bias it is a constant. The course gives its pieces names:

$$
g_m = K\,(V_I - V_T), \qquad A = -\,g_m R_L, \qquad v_o = A\,v_i = -g_m R_L\,v_i .
$$

$g_m$ is the **transconductance** of the MOSFET at this operating point. Its unit is current per voltage (mA/V, also written mS, millisiemens): it converts a small change of gate voltage into a small change of drain current, across ports, which is why it is "trans"-conductance. Lecture 10 introduces the name "for reasons that will be obvious next lecture", and Section 6.7 supplies those reasons. $A$ is the **small-signal voltage gain**. The minus sign says the amplifier inverts: an upward wiggle at the input becomes a larger downward wiggle at the output.

The conclusion, in the words of the Lecture 10 slide: for small signals our circuit behaves like a linear amplifier.

### The shortcut: gain is the slope

The expansion has a simpler reading. Since $v_O = f(v_I)$, a small change of input produces a change of output equal to the slope of $f$ at the operating point times the change:

$$
v_o \approx \left.\frac{d f}{d v_I}\right|_{v_I = V_I} \cdot v_i .
$$

For our $f$,

$$
\frac{d}{d v_I}\Big[V_S - \frac{K R_L}{2}(v_I - V_T)^2\Big] = -\frac{K R_L}{2}\cdot 2\,(v_I - V_T) = -K R_L\,(v_I - V_T),
$$

and at $v_I = V_I$ this is $-K R_L (V_I - V_T) = -g_m R_L$, the same answer. The constant $V_S$ differentiates to zero; the factor 2 from the chain rule cancels the 2 in the denominator. Lecture 10 presents this as a handy shortcut, and Lecture 11 calls it gold-standard mathematics: find the slope at the operating point and multiply by the increment. The expansion is worth having seen once, because it shows exactly what is thrown away.

> **Worked example 6.3: gain of the running amplifier, and how good the approximation is**
>
> At the operating point of Worked example 6.2 ($V_I = 2$ V, $V_O = 8$ V): $g_m = K(V_I - V_T) = 1 \cdot 1 = 1$ mA/V, and $A = -g_m R_L = -1 \cdot 4 = -4$.
>
> Small-signal prediction for $v_i = +0.1$ V: $v_o = -4(0.1) = -0.4$ V. Exact: $v_O = 10 - 2(2.1 - 1)^2 = 10 - 2(1.21) = 7.58$ V, so $v_o = 7.58 - 8 = -0.42$ V. The difference, $-0.02$ V, is exactly the neglected term $-\tfrac{K R_L}{2}v_i^2 = -2(0.01)$.
>
> For $v_i = -0.1$ V: prediction $+0.4$ V; exact $v_O = 10 - 2(0.9)^2 = 8.38$ V, so $v_o = +0.38$ V. The relative error in both cases is $0.02/0.4 = 5\%$, matching the ratio $|v_i|/(2(V_I - V_T)) = 0.1/2 = 0.05$.
>
> For $v_i = \pm 0.5$ V the picture is very different: exact $v_o = -2.5$ V and $+1.5$ V against a prediction of $\mp 2$ V. The error is now 25%, and the output swings much further down than up. A sine wave of that size would come out visibly lopsided.

The figure below plots the exact $v_o$ against $v_i$ (the parabola, now in shifted coordinates) together with the small-signal line $v_o = -4v_i$. Notice how the two hug each other for $|v_i| \lesssim 0.1$ V and separate quadratically beyond that; the vertical gap is always $\tfrac{K R_L}{2}v_i^2 = 2v_i^2$, and the parabola lies below the line on both sides.

<!-- visual:f6-3 -->

> **Key idea: the small-signal gain**
>
> Bias the amplifier at $(V_I, V_O)$ inside its saturation range and apply $v_I = V_I + v_i$. For $|v_i| \ll 2(V_I - V_T)$, the output perturbation is $v_o = A v_i$ with $A = -g_m R_L$ and $g_m = K(V_I - V_T)$. The gain is the slope of the transfer curve at the operating point, so it depends on where you bias.

## 6.5 How small is small? Distortion and clipping

The small-signal model is an approximation, and an engineer must know when to trust it. There are two quite different ways for it to fail, and the 6.002 demonstrations show both.

### Gradual failure: distortion while still in saturation

As long as the MOSFET stays in saturation, the exact relation derived in Section 6.4,

$$
v_o = -g_m R_L\,v_i - \frac{K R_L}{2}\,v_i^2 ,
$$

holds with no further terms. The square term is the whole of the error. To see what it does to a sine wave, let $v_i = V_m \sin\omega t$ with amplitude $V_m$ and angular frequency $\omega$. Use the identity $\sin^2\theta = \tfrac12(1 - \cos 2\theta)$:

$$
v_o = -g_m R_L V_m \sin\omega t \;-\; \frac{K R_L V_m^2}{4} \;+\; \frac{K R_L V_m^2}{4}\cos 2\omega t .
$$

The output contains three things: the amplified, inverted fundamental (the part we want); a small DC shift $-K R_L V_m^2/4$ that moves the average output; and a component at twice the input frequency, the **second harmonic**. The ratio of the second-harmonic amplitude to the fundamental amplitude is a standard measure of distortion. Here it is

$$
\text{HD}_2 = \frac{K R_L V_m^2/4}{g_m R_L V_m} = \frac{K R_L V_m^2/4}{K (V_I - V_T) R_L V_m} = \frac{V_m}{4\,(V_I - V_T)} .
$$

*Beyond the course:* the harmonic decomposition is not in the 6.002 lecture, but it is a two-line consequence of the exact expansion the lecture derives, and it turns the vague "keep the signal small" into a number. Everything about $K$ and $R_L$ cancels: the distortion depends only on the ratio of the signal amplitude to the overdrive.

For the running example at $V_I = 2$ V and $V_m = 0.1$ V: $\text{HD}_2 = 0.1/(4 \cdot 1) = 2.5\%$, and the DC shift is $-4(0.01)/4 = -0.01$ V. The output peaks are $+0.38$ V and $-0.42$ V, as Worked example 6.3 found; their average, $-0.02$ V, is not the DC shift because the second harmonic also contributes at the peaks. Whether a 2.5% second harmonic is acceptable is a design decision that depends on the application.

### Abrupt failure: clipping when the device leaves saturation

If the signal is large enough to carry the input outside the valid range, the square-law model itself stops applying.

- If $v_I$ falls below $V_T$, the MOSFET is cut off and the output sticks at $V_S$. The *tops* of the output waveform are flattened (remember the amplifier inverts, so the low input becomes high output).
- If $v_I$ rises above $v_{I,\max}$, the MOSFET enters triode. The output falls only slowly with further increase of $v_I$, and the *bottoms* of the output waveform are flattened.

This flattening is called **clipping**. For the running amplifier biased at $V_I = 2$ V, the input may swing down by $V_I - V_T = 1$ V before cutoff and up by $v_{I,\max} - V_I = 1$ V before triode. So a sinusoid of amplitude up to 1 V keeps the device in saturation for the whole cycle. Long before that, however, the distortion of the previous subsection is severe: at $V_m = 1$ V the formula gives $\text{HD}_2 = 25\%$. The valid operating range is a limit on the *saturation discipline*; the small-signal model needs a much tighter limit on *linearity*. Lecture 11 is careful to separate these, renaming the bias-dependent quantity the "input swing range" and noting that it says nothing about linearity.

Demo 9GS in the 6.002 demonstration notes shows both effects with a biased sine wave on a MOSFET inverting amplifier. With an input amplitude of about 50 mV to 100 mV the output is an inverted, amplified, undistorted sine; raising the amplitude to 500 mV, or moving the bias, produces a distorted output, which the notes attribute to operation outside the saturation region. Lab 2 asks students to see the same thing themselves: with a 300 mV peak-to-peak input, raise the DC bias until the bottom of the output clips, lower it until the top clips, and note the two input excursion limits, which approximate the input operating range for linear operation.

The interactive below lets you reproduce these experiments. It draws the transfer curve with the operating point, the input waveform below it, and the exact output waveform beside the small-signal prediction. Try three things: (1) with the default bias, raise the amplitude from 0.05 V to 0.5 V and watch the green prediction and the blue exact output separate; (2) set the amplitude to 0.3 V and slide the bias down towards 1.3 V until the top of the output flattens at 10 V (cutoff); (3) slide the bias up towards 2.7 V until the bottom flattens (triode).

<!-- visual:i6-1 -->

> **Warning: the small-signal model does not know about the regions**
>
> The formula $v_o = -g_m R_L v_i$ will happily predict an output swing of 8 V for a 2 V input wiggle. It knows nothing about cutoff or triode. Always check two separate things: that the total input $V_I + v_i$ stays inside the saturation range for the whole waveform, and that $|v_i|$ is small compared with $2(V_I - V_T)$ for the linear approximation to be accurate.

## 6.6 Choosing the bias point

So far the bias was given. In design it is chosen, and Lecture 10 closes on exactly that question. The slides list three considerations: the gain depends on the bias; large signals distort, so bias carefully; and the valid input range, which suggests biasing at the midpoint of the input operating range for maximum swing. Let us make each quantitative.

### Gain grows with the bias

Since $A = -K R_L (V_I - V_T)$, the gain is proportional to the overdrive. Biased just above threshold, the amplifier hardly amplifies at all; biased near $v_{I,\max}$, it amplifies most. In Lecture 10 the students guess, correctly, that a higher bias gives more amplification. The largest gain available within the saturation discipline is at the boundary itself:

$$
|A|_{\max} = K R_L\,u_{\max} = \sqrt{1 + 2 K R_L V_S} - 1 .
$$

For the running example $|A|_{\max} = 9 - 1 = 8$. But a bias right at the boundary leaves no room for the signal to swing upwards, so this gain is not usable.

There are several equivalent ways to write $g_m$ and $A$, each useful in a different situation. Using $I_{DS} = \tfrac{K}{2}(V_I - V_T)^2$,

$$
g_m = K(V_I - V_T) = \sqrt{2 K I_{DS}} = \frac{2 I_{DS}}{V_I - V_T} .
$$

(For the second form: $2 K I_{DS} = K^2(V_I - V_T)^2$, take the square root. For the third: divide $2I_{DS} = K(V_I - V_T)^2$ by $V_I - V_T$.) Because $R_L I_{DS} = V_S - V_O$ is the DC drop across the load,

$$
|A| = g_m R_L = \frac{2(V_S - V_O)}{V_I - V_T} = \sqrt{2 K R_L (V_S - V_O)} .
$$

The middle form is a good design rule (an author's rearrangement of the course formula): the gain is twice the DC voltage across the load divided by the overdrive. To get a large gain you must either drop a large DC voltage across $R_L$ or bias with a small overdrive, and small overdrive is exactly what makes the distortion ratio $V_m/(4(V_I - V_T))$ large. The tension between gain and linearity is built into the square law.

### Swing is largest at the midpoint

Biased at $V_I$, a symmetric input swing of amplitude $V_m$ stays inside the saturation range only if $V_I - V_m \ge V_T$ and $V_I + V_m \le v_{I,\max}$. The largest symmetric amplitude is therefore

$$
V_{m,\text{sat}} = \min\big(V_I - V_T,\; v_{I,\max} - V_I\big),
$$

which is largest when the two arguments are equal, that is at the midpoint $V_I = (V_T + v_{I,\max})/2$. There it equals $u_{\max}/2$. Lecture 11 describes the same reasoning on the load line: bias near one end, and negative excursions quickly hit cutoff (or positive ones hit triode); bias carefully in the middle, and the input can vary over a much wider region while still swinging symmetrically.

At the midpoint the overdrive is $u_{\max}/2$, so the gain is exactly half the maximum gain, $|A| = \tfrac12\big(\sqrt{1 + 2 K R_L V_S} - 1\big)$. For the running example: half of 8 is 4, the value we found.

The figure below collects these trade-offs for the running amplifier as functions of the bias $V_I$ across the valid range: the gain magnitude rises linearly from 0 to 8; the largest symmetric saturation swing is a tent peaking at 1 V at $V_I = 2$ V; and the largest amplitude for which the linear prediction is within 5% (from $|v_i| \le 0.1(V_I - V_T)$) rises from 0 to 0.2 V. Read off any vertical line to see what a given bias buys you.

<!-- visual:f6-4 -->

> **Worked example 6.4: trading swing for gain**
>
> A designer wants the running amplifier to have a gain of $-6$. What bias is needed, and what does it cost?
>
> From $|A| = K R_L (V_I - V_T) = 4(V_I - V_T) = 6$: $V_I - V_T = 1.5$ V, so $V_I = 2.5$ V. Then $I_{DS} = \tfrac12(1.5)^2 = 1.125$ mA, $V_O = 10 - 4(1.125) = 5.5$ V and $g_m = 1.5$ mA/V. Check with the alternative form: $\sqrt{2 K R_L (V_S - V_O)} = \sqrt{8 \cdot 4.5} = \sqrt{36} = 6$.
>
> Swing: up to triode, $3 - 2.5 = 0.5$ V; down to cutoff, $2.5 - 1 = 1.5$ V. The largest symmetric input amplitude is 0.5 V, half of what the midpoint bias allowed. Linearity: the 5% rule gives $|v_i| \le 0.1 \cdot 1.5 = 0.15$ V, and $\text{HD}_2$ for a 0.15 V sine is $0.15/6 = 2.5\%$.
>
> So the higher bias buys 50% more gain and slightly better linearity per volt of input, at the cost of half the clipping-free swing. Neither bias is "right"; the choice depends on the signal the amplifier must handle.

### The load-line view

Lecture 11 offers yet another graphical view, based on the load line, and Demo 10 makes it visible. Draw the MOSFET's output characteristics in the $(v_{DS}, i_{DS})$ plane: one horizontal line $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$ for each gate voltage in saturation, bounded on the left by the parabola $i_{DS} = \tfrac{K}{2}v_{DS}^2$ where triode begins. On top, draw the **load line** of the external circuit, from KVL $v_O = V_S - R_L i_{DS}$:

$$
i_{DS} = \frac{V_S}{R_L} - \frac{v_O}{R_L} ,
$$

a straight line from $(0, V_S/R_L)$ to $(V_S, 0)$. The operating point is where the load line crosses the characteristic for $v_{GS} = V_I$.

For the running example the load line runs from (0, 2.5 mA) to (10 V, 0). The characteristics for $v_{GS} = 1.5, 2, 2.5, 3$ V lie at $i_{DS} = 0.125, 0.5, 1.125, 2$ mA, and they cross the load line at $v_O = 9.5, 8, 5.5, 2$ V. The load line meets the triode parabola at $(2\ \text{V}, 2\ \text{mA})$, which is exactly the $v_{I,\max}$ point of Worked example 6.1, and meets the axis at $(10\ \text{V}, 0)$, the cutoff end.

Now apply a small sinusoid. The operating point slides back and forth along the load line, tracing out a short segment of it. Demo 10 shows exactly this on the oscilloscope: with a DC input, a single dot; with a sinusoid added, a segment of the load line; with a larger sinusoid, a longer segment. When Agarwal raises the bias, the segment moves up the load line *and lengthens*, because the gain has increased; lowering the bias shrinks it. With music as the input and a speaker on the output, the class hears the volume rise with the bias, and hears distortion when the segment reaches the cutoff end or the triode parabola. (The demonstration notes add, with some amusement, that heavy metal suffers perceptually much less than classical music.)

The equal steps of gate voltage above produce unequally spaced crossings, 1.5 V apart near cutoff but 3.5 V apart near triode. That growing spacing is the square law seen on the load line, and it is the same nonlinearity that produced the second harmonic.

<!-- visual:i6-2 -->

### One stage or two?

A student in Lecture 10 asks how to amplify an input that is already large. The answer from the class, endorsed by the lecturer, is to use another amplifier: the second stage must be designed so that its own input signal is still small compared with *its* bias, which may require a larger supply and different resistors. Agarwal adds that it is usually much easier to obtain a large gain from two modest stages, whose gains multiply (his example: about 7 times 10, giving 70), than from one stage that must satisfy the saturation discipline and power limits all at once; he also notes that high-current amplifiers tend to be noisier, so a sensitive first stage is often a separate, gentler design.

He also flags a complication: when one stage drives the next directly, the output operating point of the first *is* the input operating point of the second, so the two biases are coupled and cannot be adjusted independently. A later part of the course introduces a trick that decouples the stages so each can be designed in isolation. Exercise 12 analyses a directly coupled two-stage amplifier in which the coupling is turned into an advantage.

## 6.7 The small-signal circuit view

### The problem with differentiating everything

The method of Section 6.4 works, but it needs the whole input–output relation first and then a derivative. For a circuit with more elements (a resistor in the source lead, a second transistor, a load) the large-signal relation becomes a tangle, and differentiating it is tedious and error-prone. Lecture 11 states the engineer's preference plainly: when the mathematics gets heavy, step back and find a simpler path that can be followed by inspection. The simpler path is to linearise each *element* once, rather than each *circuit* every time, and then to analyse a linear circuit.

The claim is bold. Take the circuit, keep every connection exactly as it is, and replace each element by its **small-signal model**, a linear element that relates the small-signal variables at its terminals. The resulting **small-signal circuit** is linear, so superposition, Thévenin and Norton equivalents and the node method all apply, and its node voltages and branch currents are the small-signal variables of the original circuit.

### Why the replacement is legal

> **Theorem 6.1 (the small-signal circuit)**
>
> Let a resistive circuit (no capacitors or inductors) operate at an operating point (a set of DC branch voltages and currents that satisfies all its KVL, KCL and element equations). Suppose every element law is differentiable at the operating point, and let the input sources be perturbed slightly about their DC values, the perturbed circuit having a solution close to the operating point. Then the perturbations of the branch variables satisfy, exactly, the KVL and KCL equations of the same circuit topology and, to first order in the perturbations, the linearised element laws. If in addition the circuit obtained by replacing every element with its small-signal model has a unique solution (the usual case), then that solution equals the perturbations of the original circuit to first order.

**Proof.** The argument follows the one Agarwal gives in Lecture 11 (and the course notes, Section 8.2.1), with each step spelled out.

*Step 1: the interconnection equations.* Every KVL equation says that a signed sum of branch voltages around a loop is zero, $\sum_k \pm v_k = 0$, and every KCL equation says that a signed sum of branch currents at a node is zero, $\sum_k \pm i_k = 0$. These equations encode the topology of the circuit, and they contain no element properties at all; sources enter only through their element laws. Write each total variable as operating point plus perturbation, $v_k = V_k + v_k'$ (we use a prime here to keep the general proof readable). A loop equation becomes $\sum_k \pm (V_k + v_k') = 0$. The operating-point values form a valid solution of the circuit, so $\sum_k \pm V_k = 0$ for the same loop. Subtracting, $\sum_k \pm v_k' = 0$: the perturbations satisfy *the same* KVL equation. The same subtraction works for every KCL equation. This step is exact, with no approximation.

*Step 2: the element laws.* Each element relates its own variables. For a two-terminal element with law $v = f(i)$ (or $i = g(v)$), the total variables satisfy $V + v' = f(I + i')$ and the operating point satisfies $V = f(I)$. If $f$ is differentiable at $I$, then $f(I + i') = f(I) + f'(I)\,i' + o(i')$, where $o(i')$ denotes a remainder that becomes negligible compared with $i'$ as $i' \to 0$. Subtracting $V = f(I)$ leaves $v' = f'(I)\,i'$ to first order: a linear law with constant coefficient $f'(I)$. For a three-terminal element such as the MOSFET, whose output current depends on the controlling voltage, $i_{DS} = h(v_{GS})$, the same subtraction gives $i_{ds}' = h'(V_{GS})\,v_{gs}'$. If the current also depended on $v_{DS}$, the first-order expansion would contain one term for each controlling variable (partial derivatives), as in Section 6.8.

*Step 3: put them together.* The perturbations satisfy the original topology's KVL and KCL (Step 1) and linear element laws (Step 2). That is precisely the description of a circuit with the same topology whose elements are the linearised ones. The true perturbations satisfy these linear equations up to the small remainders $o(\cdot)$ of Step 2; when the linear circuit has a unique solution, small remainders can change that solution only by a correspondingly small amount, so the linear circuit's solution is the true perturbation to first order. ∎

Three hypotheses deserve emphasis. The linear circuit must have a unique solution; otherwise the replacement does not determine the perturbations. The operating point must be a genuine solution of the circuit; otherwise the cancellation in Step 1 and Step 2 fails. And the element laws must be smooth at the operating point; that is why we insist on staying inside one region (saturation) and away from region boundaries, where the MOSFET law has a corner.

### The procedure

Lecture 11 turns the theorem into three steps.

1. **Find the operating point** with the DC (bias) inputs, using the large-signal models. This must come first, because the small-signal models depend on the operating point: the gain of our amplifier depended on the bias.
2. **Develop small-signal models** for the elements, by linearising each element law about its operating point.
3. **Replace** each element by its small-signal model, keeping the connections, and analyse the resulting linear circuit.

### Small-signal models of the elements

**The MOSFET in saturation.** The large-signal law is $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$, with $i_G = 0$. Differentiate with respect to the controlling voltage and evaluate at the bias $V_{GS}$:

$$
i_{ds} = \left.\frac{\partial}{\partial v_{GS}}\Big[\frac{K}{2}(v_{GS} - V_T)^2\Big]\right|_{v_{GS} = V_{GS}} \cdot v_{gs} = K\,(V_{GS} - V_T)\,v_{gs} = g_m v_{gs} .
$$

The small-signal model is therefore a **linear voltage-controlled current source** from drain to source, of value $g_m v_{gs}$, with an open circuit between gate and source ($i_g = 0$, because the gate current is identically zero). This is the reason for the name transconductance promised in Lecture 10: $g_m$ is the conductance-like coefficient that converts a voltage at one port into a current at the other. Lecture 11 notes that the result is "not surprisingly" a dependent current source again, the large-signal model was one too, but now a *linear* one, whose coefficient $g_m$ is fixed by the bias.

**A DC voltage source.** Its law is $v_S = V_S$ whatever current flows. Ask intuitively, as the lecture does: if the current through it changes a little, by how much does its voltage change? Not at all. Formally, $v_s = \frac{\partial V_S}{\partial i_S}\big|_{I_S} \cdot i_s = 0$. A two-terminal element whose voltage is always zero, whatever its current, is a **short circuit**. Small signals pass straight through a DC supply.

**A resistor.** Its law is $v_R = R\,i_R$, and $v_r = \frac{\partial (R\,i_R)}{\partial i_R}\cdot i_r = R\,i_r$. The small-signal model of a resistor is **the same resistor**: a linear element is its own linearisation.

**A DC current source** (an extension of the same reasoning). Its law is $i = I_0$ whatever the voltage, so $i' = 0$ for any $v'$: an **open circuit**.

**The input source.** The total input $v_I = V_I + v_i$ is a DC source in series with the signal source. The DC part becomes a short; what remains is the signal source $v_i$ itself.

**A two-terminal nonlinear element** $i = g(v)$. Its model is a resistor of value $1/g'(V)$, the incremental resistance of Chapter 4. A MOSFET with its gate tied to its drain is an example (Exercise 8): $v_{GS} = v_{DS}$, and it behaves as a two-terminal element whose small-signal model is a resistor $1/g_m$.

The table summarises.

| Element | Large-signal law | Small-signal model |
|---|---|---|
| MOSFET, saturation | $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$, $i_G = 0$ | open gate; current source $g_m v_{gs}$ drain to source, $g_m = K(V_{GS} - V_T)$ |
| DC voltage source | $v = V_S$ | short circuit |
| DC current source | $i = I_0$ | open circuit |
| Resistor | $v = R\,i$ | the same resistor $R$ |
| Two-terminal $i = g(v)$ | nonlinear | resistor $1/g'(V)$ |
| Input $V_I + v_i$ | DC plus signal | signal source $v_i$ |

### The amplifier, the circuit way

Apply the three steps to the amplifier.

1. Operating point: from the large-signal analysis, $V_O = V_S - \tfrac{K R_L}{2}(V_I - V_T)^2$, with $V_{GS} = V_I$.
2. Models: MOSFET becomes $g_m v_{gs}$ with $g_m = K(V_I - V_T)$; $V_S$ becomes a short; $R_L$ stays; the input becomes $v_i$.
3. Replace and analyse. Because $V_S$ is now a short, the top of $R_L$ is connected to ground. The small-signal circuit is: the source $v_i$ from gate to ground (so $v_{gs} = v_i$); the resistor $R_L$ from the output node to ground; and the dependent current source $g_m v_{gs}$ drawing current from the output node to ground.

KCL at the output node, summing currents leaving it: through $R_L$ the current $v_o/R_L$, through the dependent source $g_m v_{gs}$. So

$$
\frac{v_o}{R_L} + g_m v_i = 0 \qquad\Longrightarrow\qquad v_o = -g_m R_L\,v_i ,
$$

the same answer as Section 6.4, in one line and without differentiating anything. Lecture 11 ends on exactly this: a linear circuit of small-signal elements, a single node equation, and the gain. The figure shows the large-signal circuit on the left, the element-by-element replacements in the middle, and the small-signal circuit on the right.

<!-- visual:f6-5 -->

> **Worked example 6.5: the running amplifier, by small-signal circuit**
>
> Step 1: at $V_I = 2$ V, $V_O = 8$ V and $I_{DS} = 0.5$ mA (Worked example 6.2). Step 2: $g_m = 1\cdot(2 - 1) = 1$ mA/V. Step 3: KCL at the output, $v_o/(4\ \text{k}\Omega) + (1\ \text{mA/V})\,v_i = 0$, so $v_o = -4 v_i$.
>
> Numerical sanity check against the large-signal curve: raise the bias by 10 mV to $V_I = 2.01$ V. Exact $V_O = 10 - 2(1.01)^2 = 10 - 2.0402 = 7.9598$ V, a change of $-0.0402$ V. The small-signal prediction is $-4(0.01) = -0.04$ V. They agree to 0.5%, as the error ratio $v_i/(2(V_I - V_T)) = 0.005$ predicts.

> **Key idea: three steps**
>
> Find the operating point with the large-signal models. Linearise each element about that point: MOSFET to $g_m v_{gs}$, DC voltage sources to shorts, DC current sources to opens, resistors to themselves. Analyse the linear circuit that results. All the linear tools now apply.

## 6.8 Using small-signal circuits: resistances, degeneration and output resistance

The pay-off of the circuit view is that new circuits cost almost nothing. This section analyses four variations that appear in the course's homework and quizzes.

### Input and output resistance

Return to the box picture of Section 6.2: to use the amplifier as a building block we want its gain, its input behaviour and the Thévenin equivalent at its output. All three are properties of the small-signal circuit.

The **input resistance** $r_{in}$ is the ratio $v_i/i_i$ of a small test voltage at the input to the small current it draws. The gate of the small-signal MOSFET is an open circuit, so $i_i = 0$ for any $v_i$, and $r_{in}$ is infinite. The amplifier does not load whatever drives it; this is the zero-input-current property Lecture 19 lists for the abstract amplifier.

The **output resistance** $r_{out}$ is the Thévenin resistance seen looking back into the output node of the small-signal circuit with the input signal set to zero. With $v_i = 0$ we have $v_{gs} = 0$, the dependent source carries $g_m \cdot 0 = 0$ and is therefore an open circuit, and the only element left between the output and ground is $R_L$. So $r_{out} = R_L$.

Combining, the output of the small-signal amplifier is a Thévenin source of open-circuit voltage $-g_m R_L v_i$ in series with $R_L$ (equivalently a Norton source $-g_m v_i$ in parallel with $R_L$). If a load resistance $R_X$ is attached at the output *without disturbing the operating point*, the voltage divider gives

$$
v_o = -g_m R_L v_i \cdot \frac{R_X}{R_L + R_X} = -g_m\,(R_L \parallel R_X)\,v_i ,
$$

where $R_L \parallel R_X = R_L R_X/(R_L + R_X)$. For the running amplifier with $R_X = 4$ kΩ the gain halves, from $-4$ to $-2$. The qualifier matters: a load connected directly to the drain also draws DC current and moves the operating point. Exercise 13 works out what happens then.

### A resistor in the source lead (source degeneration)

Quiz 2 of Spring 2004 and Quiz 2 of Fall 2004 both ask for the small-signal analysis of an amplifier with a resistor $R_S$ between the MOSFET's source and ground, and a drain resistor $R_D$ to the supply. Now $v_{GS} \ne v_{IN}$, because part of the input appears across $R_S$.

Small-signal circuit: the supply becomes a short, so $R_D$ runs from the output to ground; the MOSFET becomes an open gate and a current source $g_m v_{gs}$ from drain to source; $R_S$ stays between the source node and ground; the input is $v_i$ at the gate.

The dependent current $g_m v_{gs}$ flows down through the MOSFET and then through $R_S$ (the gate takes none), so the source node sits at $v_s = R_S\,g_m v_{gs}$. KVL around the input loop gives $v_{gs} = v_i - v_s = v_i - g_m R_S v_{gs}$. Solving,

$$
v_{gs} = \frac{v_i}{1 + g_m R_S} .
$$

At the output, KCL gives $v_o/R_D + g_m v_{gs} = 0$, so

$$
\frac{v_o}{v_i} = -\frac{g_m R_D}{1 + g_m R_S} .
$$

When $g_m R_S \gg 1$ this approaches $-R_D/R_S$, a ratio of two resistors that depends neither on $K$ nor on the bias. *Beyond the course:* this is a first glimpse of negative feedback, which the course develops later with the operational amplifier. The resistor $R_S$ trades gain for predictability: some of the input is "used up" across $R_S$, but what remains is set by components we can buy accurately.

> **Worked example 6.6: a degenerated amplifier**
>
> Take $V_S = 10$ V, $R_D = 4$ kΩ, $R_S = 1$ kΩ, $K = 1$ mA/V², $V_T = 1$ V and input bias $V_{IN} = 2.5$ V.
>
> Operating point. With $w = V_{GS} - V_T$ and $I_D = \tfrac{K}{2}w^2$, KVL in the input loop is $V_{IN} = V_{GS} + R_S I_D$, so $V_{IN} - V_T = w + \tfrac{K R_S}{2}w^2$, that is $1.5 = w + 0.5w^2$, or $w^2 + 2w - 3 = 0$. Its positive root is $w = 1$ V. So $V_{GS} = 2$ V, $I_D = 0.5$ mA, the source node is at $R_S I_D = 0.5$ V and $V_{OUT} = 10 - 4(0.5) = 8$ V. Saturation check: $v_{DS} = 8 - 0.5 = 7.5\ \text{V} \ge w = 1$ V.
>
> Small signal. $g_m = K w = 1$ mA/V, $g_m R_S = 1$, and the gain is $-(1 \cdot 4)/(1 + 1) = -2$.
>
> Check by the slope method. In general $w = \big(-1 + \sqrt{1 + 2 K R_S (v_{IN} - V_T)}\big)/(K R_S)$, and differentiating $v_{IN} - V_T = w + \tfrac{K R_S}{2}w^2$ gives $dw/dv_{IN} = 1/(1 + K R_S w) = 1/2$. Then $dv_{OUT}/dv_{IN} = -R_D K w \cdot dw/dv_{IN} = -4 \cdot 1 \cdot \tfrac12 = -2$. The two methods agree, and the circuit method needed no square roots at all.

### The source follower

Quiz 2 of Spring 2007 (Problem 1B) asks for the gain of the opposite arrangement: the drain tied straight to the supply $V_{DD}$, the load $R_L$ from the source to ground, and the output taken at the source. In the small-signal circuit the drain goes to ground through the shorted supply, and the current $g_m v_{gs}$ flows into $R_L$, so $v_o = g_m R_L v_{gs}$. The input loop gives $v_{gs} = v_i - v_o$. Substituting,

$$
v_o = g_m R_L (v_i - v_o) \quad\Longrightarrow\quad \frac{v_o}{v_i} = \frac{g_m R_L}{1 + g_m R_L} .
$$

The gain is positive and slightly less than 1: the source voltage "follows" the gate. Its value is not in the voltage gain but in the resistances: the input resistance is still infinite, while (Exercise 11) the output resistance is only $R_L \parallel (1/g_m)$, so the follower can drive loads that would cripple the common-source stage. That is why followers are used as buffers; the same quiz goes on, in Problem 2, to study a buffer built from a pair of MOSFETs.

The figure below draws the small-signal circuits for the three configurations of this section, side by side, with the node equations that produce each gain.

<!-- visual:f6-6 -->

### When the drain current depends on the drain voltage: the output resistance $r_o$

The SCS model says the saturation current ignores $v_{DS}$. Real MOSFETs are not quite so obliging: their saturation curves tilt slightly upwards. Homework 7 (Problem 7.3) introduces a fictitious device, the "NewFET", whose small-signal model in its active region contains a resistance $r_o$ alongside the controlled source, and asks for $g_m$ and $r_o$ in terms of the large-signal parameters and the bias. We do the same for a common textbook model of the tilt.

*Beyond the course:* suppose that in saturation

$$
i_{DS} = \frac{K}{2}(v_{GS} - V_T)^2\,(1 + \lambda v_{DS}),
$$

with a small constant $\lambda$ (units 1/V). The current now depends on two voltages, so its linearisation has two terms, one partial derivative for each (Step 2 of the proof of Theorem 6.1):

$$
i_{ds} = \frac{\partial i_{DS}}{\partial v_{GS}}\Big|_{\text{bias}} v_{gs} + \frac{\partial i_{DS}}{\partial v_{DS}}\Big|_{\text{bias}} v_{ds} = g_m v_{gs} + \frac{v_{ds}}{r_o},
$$

$$
g_m = K (V_{GS} - V_T)(1 + \lambda V_{DS}), \qquad \frac{1}{r_o} = \frac{\lambda K}{2}(V_{GS} - V_T)^2 .
$$

The term $v_{ds}/r_o$ is a current proportional to the voltage across the same two terminals, which is a resistor. So the small-signal MOSFET becomes the controlled source $g_m v_{gs}$ **in parallel with** a resistor $r_o$ from drain to source. In the common-source amplifier $r_o$ appears in parallel with $R_L$ (both run from the output to small-signal ground), and the node equation $v_o/R_L + v_o/r_o + g_m v_i = 0$ gives

$$
v_o = -g_m\,(R_L \parallel r_o)\,v_i .
$$

> **Worked example 6.7: gain with a finite output resistance**
>
> Give the running amplifier's MOSFET $\lambda = 0.05\ \text{V}^{-1}$, and bias at $V_I = 2$ V (overdrive 1 V).
>
> Operating point. $V_O = 10 - 4 \cdot \tfrac12 \cdot 1^2 (1 + 0.05 V_O) = 8 - 0.1V_O$, so $1.1 V_O = 8$ and $V_O = 7.2727$ V. Then $I_{DS} = 0.5(1 + 0.05 \cdot 7.2727) = 0.68182$ mA (check: $10 - 4 \cdot 0.68182 = 7.2727$).
>
> Parameters. $g_m = 1 \cdot 1 \cdot 1.36364 = 1.36364$ mA/V and $1/r_o = 0.05 \cdot \tfrac12 \cdot 1 = 0.025$ mA/V, so $r_o = 40$ kΩ.
>
> Gain. $R_L \parallel r_o = 4 \cdot 40/44 = 3.63636$ kΩ and $A = -1.36364 \cdot 3.63636 = -4.9587$.
>
> Check by exact differentiation. Solving the large-signal relation for $v_O$ with $a = K R_L/2 = 2$ and $u = v_I - V_T$ gives $v_O = (V_S - a u^2)/(1 + a\lambda u^2)$, whose derivative is $dv_O/du = -2au(1 + \lambda V_S)/(1 + a\lambda u^2)^2$. At $u = 1$: $-4 \cdot 1.5/1.21 = -4.9587$. The small-signal circuit with $r_o$ is exact to first order, as Theorem 6.1 promises.

## 6.9 Measuring small-signal gain in the lab

Lab 2 of the course puts all of this on a bench with a 2N7000 MOSFET, a 1 kΩ load and a 5 V supply. Its amplifier half runs as follows (we paraphrase the handout).

- **Pre-lab.** Write $v_{OUT}$ as a function of $v_{IN}$ with the SCS model for $0 \le v_{IN} \le v_{OUT} + V_{TM}$ (the handout writes $V_{TM}$ for the threshold of this particular MOSFET), sketch it, and write the small-signal gain assuming saturated operation.
- **Static curve.** Drive the gate with a 1 kHz sine of 3 V peak-to-peak and 1.5 V offset, so the input sweeps 0 V to 3 V, and display $v_{OUT}$ against $v_{IN}$ in the oscilloscope's X–Y mode. The transfer curve appears directly. Record the input at which the output just begins to fall (this measures $V_{TM}$), and the inputs that give outputs of 5, 4, 3, 2 and 1 V.
- **Small-signal gain.** Set the DC gate voltage with a potentiometer so that $v_{OUT} = 2$ V, add an unbiased 1 kHz sine of 100 mV peak-to-peak, and measure the amplitudes of the sinusoidal parts of input and output. Their ratio is the small-signal gain.
- **Limits.** Increase the input to 300 mV peak-to-peak and move the bias until the output clips at the bottom, then at the top, recording the input excursion limits; then repeat by ear with music.
- **Post-lab.** Determine $K$ from the input recorded at $v_{OUT} = 1$ V, compare the model curve with the data, and compute the gain at $v_{OUT} = 2$ V three ways: from the measured amplitudes, from the slope of the measured curve, and from the formula with the fitted parameters.

The three estimates of gain are the three views of this chapter: the direct small-signal measurement, the graphical slope, and the mathematical formula.

> **Worked example 6.8: analysing lab data (hypothetical numbers)**
>
> The following numbers are invented for illustration but are typical of a 2N7000. Suppose the output begins to fall at $v_{IN} = 2.0$ V, so $V_{TM} = 2.0$ V, and that $v_{OUT} = 1$ V was recorded at $v_{IN} = 2.9$ V.
>
> Fit $K$. From $v_{OUT} = V_S - \tfrac{K R}{2}(v_{IN} - V_{TM})^2$: $K = 2(V_S - v_{OUT})/\big(R(v_{IN} - V_{TM})^2\big) = 2 \cdot 4/(1 \cdot 0.81) = 9.877$ mA/V². Check that the fitting point really was in saturation: $v_{OUT} = 1 \ge v_{IN} - V_{TM} = 0.9$. (Had it been in triode, the square law would be the wrong model for the fit.)
>
> Bias for $v_{OUT} = 2$ V. The overdrive satisfies $\tfrac{K R}{2}u^2 = 3$, so $u = \sqrt{6/9.877} = 0.7794$ V and $V_{IN} = 2.779$ V.
>
> Formula. $A = -K R u = -9.877 \cdot 0.7794 = -7.698$. Equivalently $|A| = \sqrt{2 K R (V_S - V_O)} = \sqrt{2 \cdot 9.877 \cdot 3} = 7.698$. A 100 mV peak-to-peak input should therefore give about 770 mV peak-to-peak at the output.
>
> Slope of the curve. If the curve is read at outputs 2.5 V and 1.5 V (inputs $2.7115$ V and $2.8419$ V from the model), the secant slope is $-1/0.13036 = -7.671$, within 0.4% of the tangent. A secant over a wider interval would be less accurate, for the same reason that large signals distort.

## 6.10 Exercises

Unless stated otherwise, "the running amplifier" means the common-source amplifier with $V_S = 10$ V, $R_L = 4$ kΩ, $K = 1$ mA/V² and $V_T = 1$ V, and every MOSFET obeys $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$ in saturation with zero gate current.

1. **(Concept)** The input of the running amplifier is $v_I(t) = 1.8 + 0.02\sin(2\pi \cdot 1000\,t)$ V. (a) Identify $V_I$ and $v_i(t)$. (b) Find $V_O$, $g_m$ and $A$, and write the small-signal approximation of $v_O(t)$. (c) Explain why the signal $0.02\sin(2\pi \cdot 1000\,t)$ V applied without the 1.8 V offset produces no output signal at all.
2. **(Computation)** A common-source amplifier has $V_S = 5$ V, $R_L = 1$ kΩ, $K = 2$ mA/V² and $V_T = 1$ V. Find the valid input range and the corresponding output range under the saturation discipline. Bias it at the midpoint of the input range and find $V_I$, $I_{DS}$, $V_O$, $g_m$ and the small-signal gain.
3. **(Derivation)** For the basic common-source amplifier, prove that (a) the largest small-signal gain magnitude available within the saturation range is $\sqrt{1 + 2 K R_L V_S} - 1$; (b) at the midpoint of the input range the gain magnitude is exactly half of that. (c) Evaluate both for the running amplifier and for the amplifier of Exercise 2.
4. **(Derivation and computation)** (a) Starting from the transfer relation, derive the exact result $v_o = -g_m R_L v_i - \tfrac{K R_L}{2}v_i^2$ for operation inside the saturation range. (b) For the running amplifier at $V_I = 2$ V, find the largest $|v_i|$ for which the error of the small-signal prediction is at most 1% of the predicted value. (c) Repeat at $V_I = 2.5$ V.
5. **(Computation)** The running amplifier is biased at $V_I = 2$ V and driven by $v_i = 0.2\sin\omega t$ V. Find the amplitude of the fundamental in $v_o$, the DC shift of the output, the amplitude of the second harmonic and $\text{HD}_2$. Find the exact values of $v_o$ at the positive and negative input peaks.
6. **(Concept)** True or false? Give a reason or a counterexample. (a) In a small-signal circuit, a 9 V battery is replaced by a short circuit. (b) The small-signal gain of the common-source amplifier does not depend on the DC input. (c) Because the small-signal circuit is linear, its predictions are accurate for any signal amplitude for which the MOSFET stays in saturation. (d) With $V_I$ held fixed, increasing $R_L$ always increases the gain magnitude. (e) In the small-signal model of a MOSFET, the gate–source port is an open circuit. (f) An ideal DC current source becomes a short circuit in the small-signal circuit.
7. **(Derivation)** (a) Derive the small-signal models of an ideal DC current source and of a linear resistor directly from their element laws. (b) Show that a two-terminal element with law $v = f(i)$, biased at current $I$, has the small-signal model of a resistor $f'(I)$. (c) An element obeys $i = 0.5\,v^3$ (with $i$ in mA and $v$ in V). Find its small-signal resistance at $V = 2$ V.
8. **(Computation)** (Adapted from Homework 6, Exercise 6.2.) A MOSFET has its gate tied to its drain, making a two-terminal device with voltage $v_R$ (drain to source) and current $i_R$. (a) Write its $v_R$–$i_R$ relation for $v_R \ge V_T$ and explain why the saturation condition then holds automatically. (b) Develop its small-signal model about $v_R = V_R$. (c) For $K = 1$ mA/V², $V_T = 1$ V and $V_R = 3$ V, give $I_R$, the small-signal resistance and the static ratio $V_R/I_R$.
9. **(Computation)** (Adapted from Homework 6, Problem 6.3.) A common-source amplifier uses dual supplies: $R_L$ runs from $V_{S+} = +1.5$ V to the drain, the source is connected to $V_{S-} = -1.5$ V, and the input $v_{IN}$ and output $v_{OUT}$ are measured from ground. $K = 1$ mA/V², $V_T = 0.5$ V. (a) Find $R_L$ such that $v_{OUT} = 0$ when $v_{IN} = 0$. (b) Find the minimum $v_{OUT}$ consistent with the saturation discipline. (c) Find the small-signal gain at $v_{IN} = 0$. (d) Find the valid input range and comment on how well $v_{IN} = 0$ serves as a bias point for symmetric signals.
10. **(Computation)** (Adapted from Spring 2004 Quiz 2, Problem 2, and Fall 2004 Quiz 2, Problem 2.) A source-degenerated amplifier has $V_S = 12$ V, $R_D = 6$ kΩ, $R_S = 0.5$ kΩ, $K = 2$ mA/V², $V_T = 1$ V. (a) Express $v_{OUT}$ as a function of $v_{IN}$ in saturation. (b) At $V_{IN} = 2.5$ V find the operating point and verify saturation. (c) Draw the small-signal circuit and find the gain. (d) Confirm the gain by differentiating the result of (a).
11. **(Computation)** (Adapted from Spring 2007 Quiz 2, Problem 1B.) A source follower has its drain at $V_{DD} = 5$ V, $R_L = 1$ kΩ from source to ground and output at the source; $K = 2$ mA/V², $V_T = 1$ V, $V_I = 3$ V. (a) Find the operating point. (b) Find the small-signal gain. (c) Find the small-signal output resistance by applying a test source at the output with $v_i = 0$. (d) Confirm the gain from the large-signal relation.
12. **(Computation)** (Adapted from Homework 7, Problem 7.1.) Two identical common-source stages (each with supply $V_S$, resistor $R$ and a MOSFET with $K$, $V_T$) are cascaded: the drain of the first drives the gate of the second. The input bias is chosen so that $V_I = V_{MID} = V_O$, where $V_{MID}$ is the first stage's output. (a) Show that $V_I = V_T + \big(-1 + \sqrt{1 + 2KR(V_S - V_T)}\big)/(KR)$. (b) Evaluate it for $V_S = 7$ V, $R = 2$ kΩ, $K = 1$ mA/V², $V_T = 1$ V and check saturation. (c) Draw the small-signal circuit and find $G = v_o/v_i$ in terms of $K$, $V_T$, $V_I$ and $R$, then numerically. (d) Why is the overall amplifier non-inverting?
13. **(Application)** A 4 kΩ resistor $R_X$ is connected directly from the output of the running amplifier to ground. (a) Replace $V_S$, $R_L$ and $R_X$ by their Thévenin equivalent and write the new transfer relation. (b) With $V_I = 2$ V, find the new $V_O$ and the small-signal gain, and show that the gain equals $-g_m (R_L \parallel R_X)$. (c) Find the new valid input range. (d) If instead the load could be attached so that it carries no DC current but does carry the signal, what would $V_O$ and the gain be?
14. **(Computation)** A MOSFET with $K = 2$ mA/V², $V_T = 1$ V and $\lambda = 0.04\ \text{V}^{-1}$ obeys $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2(1 + \lambda v_{DS})$ in saturation. It is used in a common-source amplifier with $V_S = 8$ V and $R_L = 10$ kΩ, biased at $V_I = 1.5$ V. (a) Show that $V_O = 5$ V and $I_{DS} = 0.3$ mA. (b) Find $g_m$ and $r_o$. (c) Find the small-signal gain, and check it by differentiating the exact transfer relation. (d) What gain would you predict if you forgot $r_o$ but kept the correct $g_m$?
15. **(Application)** (Adapted from Lab 2, Post-Lab Exercises 2-1 and 2-2; hypothetical data.) In the lab amplifier ($V_S = 5$ V, $R = 1$ kΩ), the output begins to fall at $v_{IN} = 1.9$ V and $v_{OUT} = 1$ V is recorded at $v_{IN} = 2.7$ V. (a) Check that the second data point is in saturation. (b) Find $K$. (c) Find the bias $V_{IN}$ giving $v_{OUT} = 2$ V. (d) Predict the small-signal gain there two ways. (e) A 100 mV peak-to-peak input produces 830 mV peak-to-peak at the output. Compare and suggest one physical reason for the difference.
16. **(Proof)** An amplifier uses a MOSFET M1 ($K_1$) with grounded source and input at its gate, and as its load a second MOSFET M2 ($K_2$) with gate and drain both tied to $V_{DD}$ and source at the output node. Both have threshold $V_T$. (a) Show that while both MOSFETs are in saturation the transfer relation is exactly linear: $v_O = V_{DD} - V_T - \sqrt{K_1/K_2}\,(v_I - V_T)$. (b) Draw the small-signal circuit and show that $v_o/v_i = -g_{m1}/g_{m2}$. (c) Prove that $g_{m1}/g_{m2} = \sqrt{K_1/K_2}$ at every operating point, so (a) and (b) agree. (d) With $K_1 = 9$ mA/V², $K_2 = 1$ mA/V², $V_T = 1$ V, $V_{DD} = 5$ V, find the gain, the output at $V_I = 1.5$ V, and the valid input range.
17. **(Design)** Using $V_S = 10$ V and a MOSFET with $K = 1$ mA/V², $V_T = 1$ V, design a common-source amplifier with small-signal gain $-10$, biased with an overdrive of 1 V. (a) Find $R_L$, $V_I$, $I_{DS}$ and $V_O$. (b) Find the largest symmetric input amplitude that keeps the MOSFET in saturation. (c) Find the largest input amplitude for a linear-prediction error of at most 5%, the corresponding output amplitude and $\text{HD}_2$. (d) Explain why the gain $-10$ cannot be reached with $R_L = 4$ kΩ at any bias.

### Solutions

> **Solution 6.1**
>
> (a) The constant part is $V_I = 1.8$ V; the varying part is $v_i(t) = 0.02\sin(2\pi \cdot 1000\,t)$ V.
>
> (b) The overdrive is $V_I - V_T = 0.8$ V, inside the valid range $1 \le v_I \le 3$ V. $I_{DS} = \tfrac12(0.8)^2 = 0.32$ mA and $V_O = 10 - 4(0.32) = 8.72$ V. $g_m = 1 \cdot 0.8 = 0.8$ mA/V and $A = -0.8 \cdot 4 = -3.2$. So $v_O(t) \approx 8.72 - 0.064\sin(2\pi \cdot 1000\,t)$ V. The approximation is good: $|v_i|/(2(V_I - V_T)) = 0.02/1.6 = 1.25\%$.
>
> (c) Without the offset, $v_I$ never exceeds 0.02 V, far below $V_T = 1$ V. The MOSFET stays in cutoff, no drain current flows and $v_O = V_S = 10$ V constantly. On the cutoff segment the transfer curve is flat, so the slope, and hence the gain, is zero.

> **Solution 6.2**
>
> Here $K R_L = 2\ \text{V}^{-1}$ and $2 K R_L V_S = 20$, so $u_{\max} = (-1 + \sqrt{21})/2 = 1.7913$ V. The valid input range is $1 \le v_I \le 2.7913$ V. The output runs from $V_S = 5$ V (at $v_I = V_T$) down to $v_{O,\min} = u_{\max} = 1.7913$ V.
>
> Midpoint bias: $V_I = 1 + 1.7913/2 = 1.8956$ V, overdrive $u = 0.89564$ V. Then $I_{DS} = \tfrac{2}{2}(0.89564)^2 = 0.80218$ mA, $V_O = 5 - 1 \cdot 0.80218 = 4.1978$ V, $g_m = 2 \cdot 0.89564 = 1.7913$ mA/V and $A = -1.7913 \cdot 1 = -1.7913$.
>
> Check with the alternative form: $\sqrt{2 K R_L (V_S - V_O)} = \sqrt{4 \cdot 0.80218} = 1.7913$. This amplifier has a small gain because $K R_L$ and $V_S$ are small.

> **Solution 6.3**
>
> (a) In saturation $|A| = K R_L u$ with $u = V_I - V_T$, which increases with $u$. The largest allowed overdrive is $u_{\max} = \big(-1 + \sqrt{1 + 2 K R_L V_S}\big)/(K R_L)$ (Section 6.2). Hence $|A|_{\max} = K R_L u_{\max} = \sqrt{1 + 2 K R_L V_S} - 1$.
>
> (b) The input range is $[V_T, V_T + u_{\max}]$, so the midpoint has overdrive $u_{\max}/2$, and $|A| = K R_L u_{\max}/2 = |A|_{\max}/2$, because the gain is proportional to the overdrive.
>
> (c) Running amplifier: $\sqrt{81} - 1 = 8$ and 4. Exercise 2: $\sqrt{21} - 1 = 3.5826$ and $1.7913$.

> **Solution 6.4**
>
> (a) This is the expansion of Section 6.4: substitute $v_I = V_I + v_i$, $v_O = V_O + v_o$, expand $\big((V_I - V_T) + v_i\big)^2$, and cancel $V_O = V_S - \tfrac{K R_L}{2}(V_I - V_T)^2$ from both sides, leaving $v_o = -K R_L (V_I - V_T) v_i - \tfrac{K R_L}{2}v_i^2$. No approximation is involved while the device stays in saturation.
>
> (b) The error is the square term, and its size relative to the prediction is $\tfrac{K R_L}{2}v_i^2 / (K R_L (V_I - V_T)|v_i|) = |v_i|/(2(V_I - V_T))$. Setting this $\le 0.01$ with $V_I - V_T = 1$ V gives $|v_i| \le 0.02$ V. Check: at $v_i = 0.02$ V the prediction is $-0.08$ V and the exact value is $-0.08 - 2(0.02)^2 = -0.0808$ V, an error of exactly 1%.
>
> (c) At $V_I = 2.5$ V the overdrive is 1.5 V, so $|v_i| \le 0.02 \cdot 1.5 = 0.03$ V. A larger overdrive tolerates a larger signal for the same accuracy.

> **Solution 6.5**
>
> With $g_m R_L = 4$, $K R_L = 4\ \text{V}^{-1}$ and $V_m = 0.2$ V: fundamental amplitude $g_m R_L V_m = 0.8$ V; DC shift $-K R_L V_m^2/4 = -4(0.04)/4 = -0.04$ V; second-harmonic amplitude $K R_L V_m^2/4 = 0.04$ V; $\text{HD}_2 = 0.2/(4 \cdot 1) = 5\%$.
>
> Exact peaks. At $v_i = +0.2$ V: $v_O = 10 - 2(1.2)^2 = 7.12$ V, so $v_o = -0.88$ V. At $v_i = -0.2$ V: $v_O = 10 - 2(0.8)^2 = 8.72$ V, so $v_o = +0.72$ V. The input stays within $1.8 \le v_I \le 2.2$ V, inside the saturation range, so the square-law formula is exact. The output is lopsided: 0.88 V down, 0.72 V up.

> **Solution 6.6**
>
> (a) True. Its voltage does not change whatever small current flows, so $v_s = 0$: a short circuit.
>
> (b) False. $A = -K R_L (V_I - V_T)$ is proportional to the overdrive. In the running amplifier it is $-2$ at $V_I = 1.5$ V and $-4$ at $V_I = 2$ V.
>
> (c) False. Saturation guarantees only that the square law holds; the linear model still neglects $\tfrac{K R_L}{2}v_i^2$, whose relative size is $|v_i|/(2(V_I - V_T))$. At $V_I = 2$ V a 1 V swing stays in saturation but has a 50% error.
>
> (d) False as stated. The gain magnitude $K R_L (V_I - V_T)$ grows with $R_L$, but $V_O = V_S - R_L I_{DS}$ falls, and once $V_O < V_I - V_T$ the MOSFET is in triode and the formula no longer applies. For the running amplifier at $V_I = 2$ V ($I_{DS} = 0.5$ mA), saturation requires $10 - 0.5 R_L \ge 1$, that is $R_L \le 18$ kΩ.
>
> (e) True. The gate current is zero in every model, so the small-signal gate current is zero too.
>
> (f) False. Its current never changes, so $i' = 0$ for every $v'$: an open circuit.

> **Solution 6.7**
>
> (a) DC current source: $i = I_0$ for every voltage. Perturbing, $I_0 + i' = I_0$, so $i' = 0$ whatever $v'$ is: an open circuit. Resistor: $v = R i$; with $v = V + v'$, $i = I + i'$ and $V = R I$, subtraction gives $v' = R i'$ exactly, so the model is the same resistor $R$.
>
> (b) $V + v' = f(I + i') = f(I) + f'(I)\,i' + (\text{terms of second order})$. Since $V = f(I)$, to first order $v' = f'(I)\,i'$, the law of a resistor of value $f'(I)$.
>
> (c) Here the law is given as $i = g(v) = 0.5v^3$, so the small-signal conductance is $g'(V) = 1.5V^2 = 1.5 \cdot 4 = 6$ mA/V and the resistance is $1/6$ kΩ $\approx 166.7\ \Omega$. (Equivalently, $f = g^{-1}$ and $f'(I) = 1/g'(V)$.)

> **Solution 6.8**
>
> (a) With gate tied to drain, $v_{GS} = v_{DS} = v_R$. The saturation condition $v_{DS} \ge v_{GS} - V_T$ becomes $v_R \ge v_R - V_T$, which holds for any $V_T > 0$. So whenever the device is on ($v_R \ge V_T$) it is in saturation and $i_R = \tfrac{K}{2}(v_R - V_T)^2$; for $v_R < V_T$, $i_R = 0$.
>
> (b) $i_r = \frac{d i_R}{d v_R}\big|_{V_R} v_r = K(V_R - V_T)\,v_r$. The device behaves as a resistor of value $1/(K(V_R - V_T))$, which is $1/g_m$ for the MOSFET at that bias.
>
> (c) $I_R = \tfrac12(3 - 1)^2 = 2$ mA; small-signal resistance $1/(1 \cdot 2) = 0.5$ kΩ; static ratio $V_R/I_R = 3/2 = 1.5$ kΩ. The two differ by a factor of 3: the incremental resistance describes how the current *changes*, not the ratio of totals.

> **Solution 6.9**
>
> (a) At $v_{IN} = 0$ the gate–source voltage is $v_{GS} = 0 - (-1.5) = 1.5$ V, so the overdrive is $1.5 - 0.5 = 1$ V and $I_D = \tfrac12 \cdot 1 \cdot 1^2 = 0.5$ mA. For $v_{OUT} = 0$ the resistor must drop $1.5 - 0 = 1.5$ V, so $R_L = 1.5/0.5 = 3$ kΩ. Saturation check: $v_{DS} = 0 - (-1.5) = 1.5 \ge 1$.
>
> (b) Let $w = v_{GS} - V_T$. KVL gives $v_{OUT} = 1.5 - 3 \cdot \tfrac12 w^2 = 1.5 - 1.5w^2$, and the saturation boundary is $v_{DS} = w$, i.e. $v_{OUT} + 1.5 = w$. Substituting $v_{OUT} = w - 1.5$: $w - 1.5 = 1.5 - 1.5w^2$, so $1.5w^2 + w - 3 = 0$ and $w = (-1 + \sqrt{19})/3 = 1.1196$ V. The minimum output is $v_{OUT} = 1.1196 - 1.5 = -0.3804$ V.
>
> (c) $g_m = K(V_{GS} - V_T) = 1$ mA/V, and the small-signal circuit is the standard one (both supplies become shorts), so $A = -g_m R_L = -3$.
>
> (d) The lower limit is $v_{GS} = V_T$, i.e. $v_{IN} = -1.5 + 0.5 = -1.0$ V. The upper limit has $w = 1.1196$ V, i.e. $v_{IN} = -1.5 + 0.5 + 1.1196 = 0.1196$ V. So $-1.0 \le v_{IN} \le 0.1196$ V. The bias $v_{IN} = 0$ is convenient (zero DC at input and output) but sits only 0.12 V below the triode limit, so the largest symmetric input swing is about $\pm 0.12$ V, much less than the $\pm 0.56$ V that the midpoint of the range would allow.

> **Solution 6.10**
>
> (a) With $w = v_{GS} - V_T$, KVL in the input loop is $v_{IN} = v_{GS} + R_S i_D$, so $v_{IN} - V_T = w + \tfrac{K R_S}{2}w^2 = w + 0.5w^2$. The positive root is $w = \big(-1 + \sqrt{1 + 2 K R_S (v_{IN} - V_T)}\big)/(K R_S) = -1 + \sqrt{2v_{IN} - 1}$, and $v_{OUT} = V_S - R_D \tfrac{K}{2}w^2 = 12 - 6w^2$, valid for $v_{IN} \ge V_T$ while $v_{DS} \ge w$.
>
> (b) At $V_{IN} = 2.5$ V: $w = -1 + \sqrt{4} = 1$ V, $I_D = \tfrac22 \cdot 1 = 1$ mA, $V_{GS} = 2$ V, source node at $0.5 \cdot 1 = 0.5$ V, $V_{OUT} = 12 - 6 = 6$ V. Saturation: $v_{DS} = 6 - 0.5 = 5.5 \ge 1$.
>
> (c) The small-signal circuit is that of Section 6.8: $v_i$ at the gate, current source $g_m v_{gs}$ from drain to source, $R_S$ from source to ground, $R_D$ from drain to ground. $g_m = 2 \cdot 1 = 2$ mA/V, $g_m R_S = 1$, so the gain is $-g_m R_D/(1 + g_m R_S) = -12/2 = -6$.
>
> (d) Differentiating $v_{IN} - V_T = w + 0.5w^2$ gives $dw/dv_{IN} = 1/(1 + w) = 1/2$ at $w = 1$. Then $dv_{OUT}/dv_{IN} = -12w \cdot dw/dv_{IN} = -12 \cdot \tfrac12 = -6$. Agreement.

> **Solution 6.11**
>
> (a) Let $w = v_{GS} - V_T$. The output is $v_O = R_L \tfrac{K}{2}w^2 = w^2$ (since $K R_L/2 = 1\ \text{V}^{-1}$), and $v_{GS} = v_I - v_O$, so $v_I - V_T = w + w^2$. At $V_I = 3$ V: $w^2 + w - 2 = 0$, $w = 1$ V. Hence $V_O = 1$ V, $I_D = 1$ mA, $V_{GS} = 2$ V. Saturation: $v_{DS} = 5 - 1 = 4 \ge 1$.
>
> (b) $g_m = 2 \cdot 1 = 2$ mA/V, $g_m R_L = 2$, gain $= 2/(1 + 2) = 2/3 \approx 0.667$.
>
> (c) Set $v_i = 0$ (gate at small-signal ground) and apply a test voltage $v_t$ at the output, drawing current $i_t$ into the output node. Then $v_{gs} = 0 - v_t = -v_t$. The dependent source delivers $g_m v_{gs}$ into the output node (it flows from drain to source), and $R_L$ takes $v_t/R_L$ out of it. KCL: $i_t + g_m v_{gs} = v_t/R_L$, so $i_t = v_t/R_L + g_m v_t$ and $r_{out} = 1/(1/R_L + g_m) = R_L \parallel (1/g_m) = 1 \parallel 0.5 = 1/3$ kΩ $\approx 333\ \Omega$.
>
> (d) From $v_I - V_T = w + w^2$, $dw/dv_I = 1/(1 + 2w) = 1/3$. Since $v_O = v_I - V_T - w$, $dv_O/dv_I = 1 - 1/3 = 2/3$. Agreement.

> **Solution 6.12**
>
> (a) The first stage's output bias is $V_{MID} = V_S - \tfrac{KR}{2}(V_I - V_T)^2$. Requiring $V_{MID} = V_I$ and writing $u = V_I - V_T$: $V_S - V_T - u = \tfrac{KR}{2}u^2$, i.e. $\tfrac{KR}{2}u^2 + u - (V_S - V_T) = 0$, whose positive root is $u = \big(-1 + \sqrt{1 + 2KR(V_S - V_T)}\big)/(KR)$. The second stage then has input bias $V_{MID} = V_I$, identical to the first, so its output bias is also $V_I$: $V_O = V_{MID} = V_I$.
>
> (b) $KR = 2\ \text{V}^{-1}$, $1 + 2 \cdot 2 \cdot 6 = 25$, $u = (-1 + 5)/2 = 2$ V, so $V_I = 3$ V. Check: $V_{MID} = 7 - 1 \cdot 2^2 = 3$ V. Each MOSFET has $v_{DS} = 3 \ge v_{GS} - V_T = 2$, so both are saturated.
>
> (c) Small-signal circuit: two copies of the basic small-signal amplifier, the output node of the first connected to the gate of the second. The second gate draws no current, so it does not load the first stage: $v_{mid} = -g_m R v_i$ and $v_o = -g_m R v_{mid}$. Hence $G = (g_m R)^2 = \big(K (V_I - V_T) R\big)^2$. Numerically $g_m = 1 \cdot 2 = 2$ mA/V, $g_m R = 4$, $G = 16$.
>
> (d) Each stage inverts; two inversions cancel, so $G > 0$. The direct coupling is also what made the biases interlock: the choice $V_I = V_{MID}$ forces both stages to share one operating point, and hence the same $g_m$.

> **Solution 6.13**
>
> (a) Looking from the drain, $V_S$ with $R_L$ and $R_X$ forms a divider. Its Thévenin equivalent is $V_{Th} = V_S R_X/(R_L + R_X) = 5$ V and $R_{Th} = R_L \parallel R_X = 2$ kΩ. The transfer relation becomes $v_O = 5 - \tfrac{1 \cdot 2}{2}(v_I - 1)^2 = 5 - (v_I - 1)^2$.
>
> (b) At $V_I = 2$ V: $V_O = 5 - 1 = 4$ V. The drain current is still $0.5$ mA (it depends only on $v_{GS}$), so $g_m = 1$ mA/V. The slope is $-2(V_I - 1) = -2$, and $-g_m(R_L \parallel R_X) = -1 \cdot 2 = -2$. Consistency check of currents: $R_L$ carries $(10 - 4)/4 = 1.5$ mA, $R_X$ carries $4/4 = 1$ mA, and the MOSFET carries the difference, 0.5 mA.
>
> (c) The boundary $5 - u^2 = u$ gives $u = (-1 + \sqrt{21})/2 = 1.7913$ V, so the valid range shrinks to $1 \le v_I \le 2.7913$ V.
>
> (d) If the load carried no DC current, the operating point would be unchanged ($V_O = 8$ V, $g_m = 1$ mA/V, range 1 V to 3 V), but in the small-signal circuit $R_X$ would still appear in parallel with $R_L$, so the gain would still be $-2$. Only the bias, and the swing it permits, would be preserved. Chapters on capacitors show how such coupling is achieved.

> **Solution 6.14**
>
> (a) With $a = K R_L/2 = 10\ \text{V}^{-1}$ and $u = V_I - V_T = 0.5$ V, KVL is $V_O = V_S - a u^2 (1 + \lambda V_O)$, so $V_O(1 + a\lambda u^2) = V_S - a u^2$ and $V_O = (8 - 2.5)/(1 + 0.1) = 5$ V. Then $I_{DS} = (8 - 5)/10 = 0.3$ mA; check: $\tfrac22(0.5)^2(1 + 0.04 \cdot 5) = 0.25 \cdot 1.2 = 0.3$ mA. Saturation: $5 \ge 0.5$.
>
> (b) $g_m = K u (1 + \lambda V_{DS}) = 2 \cdot 0.5 \cdot 1.2 = 1.2$ mA/V; $1/r_o = \lambda \tfrac{K}{2}u^2 = 0.04 \cdot 0.25 = 0.01$ mA/V, so $r_o = 100$ kΩ.
>
> (c) $R_L \parallel r_o = 10 \cdot 100/110 = 9.0909$ kΩ and $A = -1.2 \cdot 9.0909 = -10.909$. Exact: $v_O = (V_S - a u^2)/(1 + a\lambda u^2)$ has $dv_O/du = -2au(1 + \lambda V_S)/(1 + a\lambda u^2)^2 = -2 \cdot 10 \cdot 0.5 \cdot 1.32/1.21 = -10.909$. Agreement.
>
> (d) $-g_m R_L = -12$, an overestimate by 10%. Forgetting $r_o$ means forgetting that the drain current itself falls a little as the output voltage falls.

> **Solution 6.15**
>
> (a) The overdrive at the data point is $2.7 - 1.9 = 0.8$ V and $v_{OUT} = 1 \ge 0.8$, so the point is (just) in saturation.
>
> (b) $K = 2(V_S - v_{OUT})/(R u^2) = 2 \cdot 4/(1 \cdot 0.64) = 12.5$ mA/V².
>
> (c) $\tfrac{K R}{2}u^2 = 5 - 2 = 3$ gives $u^2 = 6/12.5 = 0.48$, $u = 0.6928$ V, so $V_{IN} = 1.9 + 0.6928 = 2.5928$ V.
>
> (d) Formula: $A = -K R u = -12.5 \cdot 0.6928 = -8.660$. Alternative: $|A| = \sqrt{2 K R (V_S - V_O)} = \sqrt{2 \cdot 12.5 \cdot 3} = \sqrt{75} = 8.660$.
>
> (e) Measured: $|A| = 830/100 = 8.3$, about 4.2% below the prediction. Plausible reasons: the real MOSFET has a finite output resistance, which appears in parallel with $R$ (as a rough estimate that ignores the accompanying shift of the operating point, an $r_o$ of about 23 kΩ would account for the whole difference, since $1 \parallel 23.04 = 0.9584$ kΩ and $8.660 \cdot 0.9584 = 8.30$); $K$ was fitted from a single point and the threshold read from a gradual knee, so both carry error; and the square law is only a model of the 2N7000.

> **Solution 6.16**
>
> (a) M1 has $i_1 = \tfrac{K_1}{2}(v_I - V_T)^2$. M2 has $v_{GS2} = V_{DD} - v_O$ and, since its drain is also at $V_{DD}$, $v_{DS2} = v_{GS2}$: like the device of Exercise 8 it is saturated whenever it is on, with $i_2 = \tfrac{K_2}{2}(V_{DD} - v_O - V_T)^2$. The output node has no other connection, so $i_1 = i_2$. Both brackets are nonnegative when the devices are on, so taking square roots, $V_{DD} - v_O - V_T = \sqrt{K_1/K_2}\,(v_I - V_T)$, which rearranges to the stated straight line.
>
> (b) Small-signal circuit: $V_{DD}$ becomes ground. M1 becomes a current source $g_{m1}v_i$ from the output node to ground. M2 has gate and drain at small-signal ground and source at the output, so $v_{gs2} = -v_o$, and its source $g_{m2}v_{gs2}$ flows from drain (ground) into the output node. KCL at the output (currents leaving): $g_{m1}v_i - g_{m2}v_{gs2} = g_{m1}v_i + g_{m2}v_o = 0$, so $v_o/v_i = -g_{m1}/g_{m2}$. (Equivalently: M2 is a diode-connected device, a resistor $1/g_{m2}$, and the gain is $-g_{m1} \cdot (1/g_{m2})$.)
>
> (c) Equal currents give $K_1 V_{ov1}^2 = K_2 V_{ov2}^2$, so $V_{ov2} = \sqrt{K_1/K_2}\,V_{ov1}$. Then $g_{m1}/g_{m2} = K_1 V_{ov1}/(K_2 V_{ov2}) = K_1/(K_2\sqrt{K_1/K_2}) = \sqrt{K_1/K_2}$, independent of the bias, which is the slope in (a). ∎
>
> (d) $\sqrt{9/1} = 3$, so the gain is $-3$ at every bias in range. At $V_I = 1.5$ V: $v_O = 5 - 1 - 3(0.5) = 2.5$ V. M1 turns on at $v_I = 1$ V (then $v_O = 4$ V); M1 stays saturated while $v_O \ge v_I - V_T$, i.e. $4 - 3u \ge u$, $u \le 1$, so the valid input range is $1 \le v_I \le 2$ V. *Beyond the course:* this "active load" shows that a nonlinear load can cancel the nonlinearity of the driver. It is a common idea in integrated circuits, where resistors are expensive and transistors cheap.

> **Solution 6.17**
>
> (a) Overdrive 1 V gives $g_m = 1$ mA/V, so $g_m R_L = 10$ requires $R_L = 10$ kΩ. $V_I = 2$ V, $I_{DS} = 0.5$ mA, $V_O = 10 - 10 \cdot 0.5 = 5$ V; saturation $5 \ge 1$ holds.
>
> (b) With $K R_L = 10\ \text{V}^{-1}$, the boundary is $5u^2 + u - 10 = 0$, so $u_{\max} = (-1 + \sqrt{201})/10 = 1.3178$ V and $v_{I,\max} = 2.3178$ V. The input can rise 0.3178 V and fall 1 V; the largest symmetric amplitude is 0.3178 V.
>
> (c) The 5% rule $|v_i| \le 0.1(V_I - V_T)$ gives 0.1 V, and the output amplitude is then about $10 \cdot 0.1 = 1$ V with $\text{HD}_2 = 0.1/(4 \cdot 1) = 2.5\%$.
>
> (d) With $R_L = 4$ kΩ the largest gain within saturation is $\sqrt{1 + 2 \cdot 4 \cdot 10} - 1 = 8 < 10$ (Exercise 3). No bias can deliver $-10$; the load resistor (or the supply) must grow.

## 6.11 Summary

An amplifier built from a MOSFET in saturation has a square-law transfer curve: it amplifies, but it distorts. The cure is to bias it, adding a DC offset that places the circuit at an operating point $(V_I, V_O, I_{DS})$ inside its saturation range, and to keep the signal small. Around the operating point the curve is nearly straight, and the output perturbation is proportional to the input perturbation. The proportionality constant, the small-signal gain, is the slope of the transfer curve at the operating point, $A = -g_m R_L$ with transconductance $g_m = K(V_I - V_T)$. For the square law this can be derived by exact expansion, and the neglected term is $-\tfrac{K R_L}{2}v_i^2$, so the approximation is good when $|v_i| \ll 2(V_I - V_T)$.

The choice of bias is a design decision with three competing goals: gain grows with the overdrive; the symmetric swing within saturation is largest at the midpoint of the input range; and distortion falls as the overdrive grows relative to the signal. Clipping (cutoff or triode) is an abrupt failure; second-harmonic distortion is a gradual one.

The small-signal circuit turns all of this into routine linear circuit analysis. Because the operating point satisfies KVL and KCL, the perturbations satisfy them too, so each element can be replaced by its linearisation in the same topology. Find the operating point, replace the elements, solve the linear circuit.

- Notation: total $v_A$ = operating point $V_A$ + small signal $v_a$.
- Common-source gain $A = -g_m R_L$, $g_m = K(V_{GS} - V_T) = \sqrt{2 K I_{DS}} = 2I_{DS}/(V_{GS} - V_T)$.
- Saturation range: $V_T \le v_I \le V_T + \big(-1 + \sqrt{1 + 2 K R_L V_S}\big)/(K R_L)$; best symmetric swing at its midpoint, where the gain is half its maximum.
- Small-signal models: MOSFET → open gate and $g_m v_{gs}$ (plus $r_o$ if the current depends on $v_{DS}$); DC voltage source → short; DC current source → open; resistor → itself.
- Common-source stage: $r_{in} = \infty$, $r_{out} = R_L$; with source resistor, $A = -g_m R_D/(1 + g_m R_S)$; follower, $A = g_m R_L/(1 + g_m R_L)$.
- Check twice: the total signal stays in saturation, and the signal is small compared with twice the overdrive.

## Sources

- Anant Agarwal and Jeffrey Lang, *6.002 Circuits and Electronics*, Spring 2007, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 10 transcript and slides, "Amplifiers: Small Signal Model": review of the large-signal results and the saturation discipline, the distorted triangular-wave demonstration, the DC "boost" and the notation for total, bias and small-signal variables, the exact expansion and the slope shortcut, the definitions of $g_m$ and $A$, the discussion of cascading stages, and the three considerations for choosing the bias point.
- Lecture 11 transcript and slides, "Small Signal Circuits": review of gain and bias choice on the load line, the input swing range, the music demonstration of distortion, the informal proof that small-signal variables satisfy KVL and KCL, the three-step small-signal circuit method, the small-signal models of the MOSFET, the DC supply and the resistor, and the circuit derivation of the amplifier gain.
- Lecture 19 transcript (preview): the MOSFET amplifier viewed as a box with input, output and power ports, and the properties (zero input current, gain, Thévenin output) needed to use it as a building block.
- Demo 9GS, "MOSFET inverting amplifier, small signal", and Demo 10, "iDS vs vDS load line" (demonstration notes).
- Homework 6 (Spring 2007): Exercise 6.2 (MOSFET with gate tied to drain; Exercise 8 is adapted from it) and Problem 6.3 (dual-supply amplifier; Exercise 9 is adapted from it).
- Homework 7 (Spring 2007): Problem 7.1 (two-stage amplifier; Exercise 12 is adapted from it) and Problem 7.3 (a device whose small-signal model contains $g_m$ and $r_o$, which motivates the $r_o$ discussion of Section 6.8).
- Lab 2, "MOSFET Inverting Amplifiers and First-Order Circuits": the static input–output measurement, the small-signal gain measurement, the clipping and music experiments, and the post-lab comparison of three gain estimates (Worked example 6.8 and Exercise 15 are adapted from it, with hypothetical data).
- Quiz 2, Spring 2004, Problem 2, and Quiz 2, Fall 2004, Problem 2 (amplifier with a source resistor; Exercise 10 and Worked example 6.6 are adapted from them); Quiz 2, Spring 2007, Problem 1B (source follower; Exercise 11 is adapted from it) and Problem 2 (a MOSFET buffer, mentioned in Section 6.8).
- Chapters 2, 4 and 5 of this book for linear circuit methods, incremental analysis of two-terminal devices, and the SCS model and large-signal analysis of the MOSFET amplifier.
- Supplementary (beyond the course): the harmonic-distortion decomposition, the channel-length-modulation model with parameter $\lambda$, the active-load amplifier and the remark on negative feedback are standard results of electronics, added by the author and marked as such in the text.
