## 5.1 Why a circuit must be able to amplify

Suppose a sensor produces a signal with a swing of 1 mV, and you must carry it down a long wire to a processor. Along the way the wire picks up noise, say 10 mV of it. At the far end the useful signal is ten times *smaller* than the junk riding on top of it, and no amount of cleverness at the receiver can reliably separate them. Now insert a box at the sending end that turns the 1 mV swing into a 100 mV swing, a factor of 100. The same 10 mV of noise is now a tenth of the signal, and the waveform is easy to recognise. Lecture 8 of 6.002 uses exactly this example to say why amplification matters: an amplified analog signal tolerates noise on its journey far better than a small one.

The same need appears at the other end of the signal's life. The antenna of a mobile phone delivers a very feeble signal, perhaps a few tens of microvolts, and the first circuit it meets is a low-noise amplifier, which raises it to a level that the later stages (ultimately an analog-to-digital converter) can work with. In the lecture's words, "an amplifier is very fundamental", and it is the thing this chapter learns to build.

The need is not confined to analog systems. Chapter 3 introduced the static discipline, with four thresholds $V_{OL} < V_{IL} < V_{IH} < V_{OH}$, and said that a digital gate must restore the quality of its signals. Here is the sense in which it must *amplify*.

> **Theorem 5.1 (a digital inverter needs gain)**
>
> Let an inverting gate satisfy the static discipline, so that every input at most $V_{IL}$ gives an output at least $V_{OH}$ and every input at least $V_{IH}$ gives an output at most $V_{OL}$. Suppose its transfer curve is continuous on $[V_{IL}, V_{IH}]$ and differentiable between those two inputs. Then somewhere between $V_{IL}$ and $V_{IH}$ the slope of the transfer curve has magnitude at least $(V_{OH} - V_{OL})/(V_{IH} - V_{IL})$, and this number is greater than 1.

**Proof.** The input moves from $V_{IL}$ to $V_{IH}$, a change of $V_{IH} - V_{IL} > 0$. Over that interval the output moves from a value of at least $V_{OH}$ to a value of at most $V_{OL}$, a change of magnitude at least $V_{OH} - V_{OL}$. By the mean value theorem of calculus there is an input at which the slope equals the average slope over the interval, and the average slope has magnitude at least $(V_{OH} - V_{OL})/(V_{IH} - V_{IL})$. The ratio exceeds 1 because $V_{OH} > V_{IH}$ and $V_{OL} < V_{IL}$, so $V_{OH} - V_{OL} > V_{IH} - V_{IL}$. ∎

This is Theorem 3.2 of Chapter 3 again, restated for the purposes of this chapter. Chapter 3's definition counts an input as valid only when it is strictly below $V_{IL}$ or strictly above $V_{IH}$; the hypothesis here includes the thresholds themselves, as the lecture does ("2 V and less" is a 0). The two versions agree, because a continuous transfer curve that obeys the discipline for inputs strictly below $V_{IL}$ also gives an output at least $V_{OH}$ at $V_{IL}$ itself, and likewise at $V_{IH}$.

With the numbers used in the lecture, $V_{OL} = 1$ V, $V_{IL} = 2$ V, $V_{IH} = 3$ V and $V_{OH} = 4$ V, the ratio is $(4 - 1)/(3 - 2) = 3$. A gate with those thresholds must, somewhere in its transition, change its output by at least 3 V for each volt of change at its input. So the digital abstraction rests on amplification: without gain, noise margins would eat the signal gate by gate and the abstraction would collapse. The question that follows is: *what is the simplest circuit element that makes a larger output change from a smaller input change?*

## 5.2 Dependent sources: the model of gain

### The problem with the elements we have

Resistors, independent voltage sources and independent current sources cannot amplify. A resistor's current is proportional to *its own* voltage. An independent source ignores everything else in the circuit. What we need is an element whose output is set by a signal that lives somewhere else in the circuit. We call it a **dependent source** (or controlled source).

### Definition and notation

A dependent source is a **two-port** device. A *port* is a pair of terminals, with a voltage across the pair and a current into one terminal and out of the other. The **control port** (the input) is where the controlling quantity lives. The **output port** is where the source acts, either as a current source or as a voltage source whose value is a function of the controlling quantity.

Write $v_C$ and $i_C$ for the voltage and current at the control port, and $v_O$ and $i_O$ for those at the output port. A **voltage-controlled current source** (VCCS) has $i_O = f(v_C)$: the output current is a function of the control voltage. The circle of an ordinary source is replaced by a diamond. The lecture shows four combinations in all, listed in the table below.

| Name | Abbreviation | Control quantity | Output quantity | Linear coefficient (unit) |
|---|---|---|---|---|
| Voltage-controlled voltage source | VCVS | voltage $v_C$ | voltage | $\mu$ (dimensionless) |
| Voltage-controlled current source | VCCS | voltage $v_C$ | current | $g$ (siemens, A/V) |
| Current-controlled voltage source | CCVS | current $i_C$ | voltage | $r$ (ohm, V/A) |
| Current-controlled current source | CCCS | current $i_C$ | current | $\beta$ (dimensionless) |

The last column belongs to the *linear* special case, $\text{output} = \text{coefficient} \times \text{control}$, which we meet in Section 5.4. The general definition allows any function $f$, including nonlinear ones such as $f(v_C) = K/v_C$ or $f(v_C) = \tfrac{K}{2}(v_C - V_T)^2$.

<!-- visual:f5-1 -->

The figure shows the four symbols side by side. In each, the left pair of terminals is the control port and the right pair the output port. Notice what the diamond means: the value of the quantity inside it is *not* a constant, it is read off from the control port.

Two practical habits from the lecture are worth adopting now. First, the control port often draws no current at all (its input resistance looks infinite). In that case it affects the circuit only through the value it passes to the output, and we do not draw it: we simply write the dependence on the diamond, for example $i = K/v_R$ next to a diamond whose control voltage is the voltage $v_R$ across a resistor. Second, a dependent source does not "turn on and off" like an independent one; Section 5.4 returns to why this matters.

### A dependent source needs the node method, and nothing else

The lecture's first example is a plain resistor $R$ fed by a dependent current source whose current is $f(v_R) = K/v_R$, where $v_R$ is the voltage across the resistor itself. Compare it with the same resistor fed by an independent source $I_0$, where $v_R = I_0 R$ is immediate. With the dependent source the unknown appears on both sides. Apply the node method (Chapter 2): the current flowing down through $R$ must equal the current the source supplies,

$$
\frac{v_R}{R} = f(v_R) = \frac{K}{v_R}
\quad\Longrightarrow\quad
v_R^2 = KR
\quad\Longrightarrow\quad
v_R = \sqrt{KR} .
$$

> **Worked example 5.1: a source that depends on the voltage across its own load**
>
> Take $K = 4\ \text{mA·V}$ and $R = 1\ \text{k}\Omega$. (The unit of $K$ is current times voltage, because $K/v_R$ must be a current.) Then $v_R^2 = (4\times 10^{-3})(10^{3}) = 4\ \text{V}^2$, so $v_R = 2$ V. The resistor current is $2\ \text{V}/1\ \text{k}\Omega = 2$ mA, and the source delivers $K/v_R = 4/2 = 2$ mA. ✓
>
> The equation $v_R^2 = 4$ also has the root $v_R = -2$ V. The source $K/v_R$ was designed for positive control voltage (it is infinite at $v_R = 0$ and its sign flips on the other side), so we keep the positive root, as the lecture does. Always check a root against the domain on which the element law was specified.
>
> Power: the resistor absorbs $v_R i = 2 \times 2 = 4$ mW. Where does it come from? The source delivers $v_R i = 4$ mW into the node. A dependent source is an *active* element; the energy it delivers is drawn from a power supply that we have not drawn. Section 5.5 returns to this.

The moral is the one the lecturer repeats: a dependent source is just one more element in the circuit. Replace it by the expression for its output in terms of the control variable, write the node equations, and solve them. Nothing else is new.

## 5.3 The first amplifier: a dependent current source and a resistor

### The circuit and its transfer function

The lecture's second example is the circuit that carries the rest of this chapter. A supply $V_S$ connects through a resistor $R_L$ (the *load* resistor, or pull-up) to an output node. From that node, a VCCS pulls a current $i_D$ to ground, controlled by the input voltage $v_I$. In the lecture's example the source is the square-law one,

$$
i_D = \begin{cases} \dfrac{K}{2}\,(v_I - 1)^2 & v_I \ge 1\ \text{V}\\[2mm] 0 & v_I < 1\ \text{V,}\end{cases}
$$

where $K$ is a constant with units of A/V² and the 1 V is a threshold we will generalise to $V_T$ in Section 5.6. The input $v_I$ is the voltage across the control port; the control port draws no current.

The only unknown is the output voltage $v_O$. KCL at the output node, or equivalently KVL around the loop through $V_S$ and $R_L$, gives $v_O = V_S - i_D R_L$. Substituting $i_D$:

$$
v_O = V_S - \frac{K}{2}\,R_L\,(v_I - 1)^2 \quad (v_I \ge 1), \qquad v_O = V_S \quad (v_I < 1).
$$

The lecturer puts a box around this, because he "will be referring to this more times in 6.002 for a variety of reasons than probably any other equation on Earth". It is a *transfer function*: the output as a function of the input. Read the second branch first: when $v_I < 1$ the source is off, no current flows through $R_L$, there is no voltage drop, and $v_O = V_S$. As $v_I$ rises beyond 1 V, current starts to flow, the drop across $R_L$ grows, and the output falls.

> **Worked example 5.2: a numerical transfer curve**
>
> Take $V_S = 12$ V, $K = 1\ \text{mA/V}^2$ and $R_L = 6\ \text{k}\Omega$. Then $\tfrac{K}{2}R_L = \tfrac{1}{2}(10^{-3})(6\times 10^{3}) = 3\ \text{V}^{-1}$, so $v_O = 12 - 3(v_I - 1)^2$ for $v_I \ge 1$.
>
> | $v_I$ (V) | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5 |
> |---|---|---|---|---|---|---|---|
> | $v_O$ (V) | 12 | 12 | 11.25 | 9 | 5.25 | 0 | −6.75 |
>
> Check one entry: at $v_I = 2.5$, $(2.5 - 1)^2 = 2.25$, $3 \times 2.25 = 6.75$, and $12 - 6.75 = 5.25$. ✓ At $v_I = 3$, $(3-1)^2 = 4$, $3 \times 4 = 12$, so $v_O = 0$.
>
> Now compare small changes. From $v_I = 2.0$ V to $2.1$ V, $v_O$ goes from 9 V to $12 - 3(1.1)^2 = 8.37$ V: an input change of $+0.1$ V gives an output change of $-0.63$ V, a ratio of $-6.3$. From $2.4$ V to $2.5$ V, the output goes from $12 - 3(1.4)^2 = 6.12$ V to $5.25$ V, a change of $-0.87$ V: a ratio of $-8.7$.

### Where is the amplification?

Look at the table. Between 2.0 V and 2.1 V the output moves 6.3 times as far as the input; between 2.4 V and 2.5 V it moves 8.7 times as far. The negative sign says the output moves the *opposite* way: this is an **inverting** amplifier. Define the ratio of a small output change to the small input change that caused it,

$$
\text{gain} \approx \frac{\Delta v_O}{\Delta v_I} .
$$

If its magnitude exceeds 1 on some part of the transfer curve, the circuit amplifies a small signal there. The derivative of the transfer function gives the exact local value:

$$
\frac{dv_O}{dv_I} = -K R_L\,(v_I - 1) ,
$$

which for the numbers above is $-6(v_I - 1)$. It exceeds 1 in magnitude whenever $v_I - 1 > 1/6$ V, that is, for $v_I > 7/6 \approx 1.167$ V. At $v_I = 2$ V it is exactly $-6$; the measured ratio $-6.3$ is a little larger because the slope keeps growing across the 0.1 V step. (Check: the secant of a parabola over an interval symmetric about a point equals the slope at that point. Over $[1.95, 2.05]$ V the output goes from $12 - 3(0.95)^2 = 9.2925$ V to $12 - 3(1.05)^2 = 8.6925$ V, a ratio of $-0.6/0.1 = -6$. ✓)

The lecturer is careful about what has and has not been shown. The curve is a curve, not a straight line: this is an amplifier, but a *nonlinear* one. The gain depends on where on the curve we sit, and a large input waveform will be distorted on its way through. The lecture promises (and Chapter 6 delivers) the "small signal" cure. For now, the point is that gain is a property of a *region* of the transfer curve.

<!-- visual:f5-2 -->

The figure plots Worked example 5.2. The flat part at $v_O = V_S$ is the dependent source off. The steep part is where gain exceeds 1 in magnitude. Notice the point at $v_I = 3$ V, where the curve crosses zero. What happens to the right of it is the next topic.

### A nit that an engineer must not skip

The formula says that for $v_I > 3$ V the output voltage goes *negative*. Mathematicians would simply continue the parabola. An electrical engineer asks about power. With the output node at voltage $v_O$ and a current $i_D$ flowing down through the dependent source, the source absorbs $p = v_O\, i_D$. For $v_O > 0$ that is positive: the source behaves like a resistor, consuming power. For $v_O < 0$ the product is negative, so the source would be *delivering* power.

> **Worked example 5.3: the power sign at $v_I = 3.5$ V**
>
> In Worked example 5.2, $i_D = \tfrac{K}{2}(v_I - 1)^2 = \tfrac{1}{2}(2.5)^2 = 3.125$ mA and $v_O = -6.75$ V. Power absorbed by the source: $p = (-6.75)(3.125) = -21.09$ mW, negative, so it would be *supplying* 21.09 mW. Power absorbed by $R_L$: $i_D^2 R_L = (3.125\ \text{mA})^2(6\ \text{k}\Omega) = 58.59$ mW. Supply $V_S = 12$ V delivers $12 \times 3.125 = 37.5$ mW. Check: $37.5 = 58.59 - 21.09$. ✓
>
> If the dependent source is a *passive* device, as a real physical device built from a transistor is, it cannot supply power. Then the formula must stop being true at the latest when $v_O$ reaches zero: it cannot hold for any input that would make $v_O$ negative.

What really happens, the lecture explains, is that the model breaks down when $v_O$ becomes small: the device stops behaving like a current source and begins to behave like a resistor, and the output "hugs" zero instead of going negative. The next two sections identify precisely when that happens for the MOSFET. A variant of this idea appears in the course's Homework 5: if the real device saturates when $v_O \le 0$, its current is capped at $V_S/R_L$, so the output is held at 0 V instead of following the parabola down.

A warning about words. In this homework sense, and in the lecture's "saturates out", the device *saturates* when its current stops following the formula and hits a ceiling. That is **not** the MOSFET's "saturation region" of Section 5.6, which is precisely the region where the current-source formula *does* hold. In MOSFET language, the capped behaviour near $v_O = 0$ is the triode region. When this chapter says "the MOSFET is in saturation", it always means the Section 5.6 sense.

## 5.4 Thévenin and Norton equivalents with dependent sources

### Why the old recipe needs care

Chapter 2 proved (Theorem 2.2) that any port of a linear resistive network with *independent* sources, provided its node equations have a unique solution, has the terminal law $v = v_{TH} + R_{TH}\, i$, where $i$ is the current into the $+$ terminal, $v_{TH}$ is the open-circuit voltage and $R_{TH}$ is found by "setting all independent sources to zero". Lecture 9a flags the glitch that dependent sources introduce, in the context of superposition: when you switch sources off, do **not** switch off the dependent ones. The same rule governs $R_{TH}$. A dependent source is not an independent excitation; its value is dictated by the circuit, and removing it would change the circuit's equations, not just silence a source.

Specifically, restrict attention to **linear** dependent sources, those with $\text{output} = \text{constant} \times \text{control}$ (the last column of the table in Section 5.2). A dependent *current* source adds to the node equations $\mathbf{G}\mathbf{e} = \mathbf{s}$ a term proportional to its control quantity, and the control quantity (a node-voltage difference, or the current through a resistor, which is a node-voltage difference divided by a resistance) is itself linear in the node voltages. So the term changes the matrix $\mathbf{G}$, possibly making it unsymmetric or even singular, but keeps the system linear. (A dependent *voltage* source adds a linear constraint between node voltages, with the same effect.) So the argument of Theorem 2.2 still works, *under the same hypothesis*: if, with a test current $i$ injected at the port, the node equations have a unique solution, then the node voltages are affine functions of $i$ and the port voltage is $v = v_{TH} + R_{TH} i$. The ingredients become:

1. $v_{TH}$ is the open-circuit voltage, $i = 0$, with *every* source, dependent ones included, in place.
2. $R_{TH}$ is the ratio $v/i$ at the port when the independent sources are set to zero and the dependent sources are *left in*; to find it, apply a **test source** at the port and solve. Equivalently, when $i_{short} \ne 0$, $R_{TH} = v_{TH}/i_{short}$, where $i_{short}$ is the current that flows out of the $+$ terminal into a short circuit.
3. Series-parallel simplification of the resistors alone is *not* enough, and $R_{TH}$ may be negative or zero. The uniqueness hypothesis also matters more than before: a dependent source can make the equations with a test current singular, and then the port has no Thévenin equivalent (at best a Norton one, which behaves like "$R_{TH} = \infty$").

Nonlinear dependent sources (the square-law one of Section 5.3, for example) do not have a Thévenin equivalent for the same reason nonlinear resistors do not: the port law is not a straight line.

### A worked example with a current-controlled current source

> **Worked example 5.4: a dependent source inside a Thévenin equivalent**
>
> A source $V_s = 6$ V is connected through a resistor $R_1 = 2\ \text{k}\Omega$ to an output node $a$. Let $i_1$ be the current flowing through $R_1$ toward node $a$. A CCCS pulls the current $\beta\,i_1$ from node $a$ to ground, with $\beta = 0.5$. The port is node $a$ against ground, with test current $i$ flowing *into* node $a$ from outside.
>
> **Port law.** KCL at node $a$: current in $= i_1 + i$, current out $= \beta i_1$. Hence $i_1 + i = \beta i_1$, so $i_1 = -i/(1 - \beta)$. KVL: $v = V_s - i_1 R_1 = V_s + \dfrac{R_1}{1-\beta}\,i$.
>
> So $v_{TH} = V_s = 6$ V and $R_{TH} = R_1/(1 - \beta) = 2/0.5 = 4\ \text{k}\Omega$.
>
> **Check by the short-circuit method.** Short the port: $v = 0$, so $i_1 = V_s/R_1 = 3$ mA and the CCCS pulls $\beta i_1 = 1.5$ mA, leaving $i_{short} = (1 - \beta)\,i_1 = 1.5$ mA flowing out of node $a$ into the short. Then $R_{TH} = v_{TH}/i_{short} = 6\ \text{V}/1.5\ \text{mA} = 4\ \text{k}\Omega$. ✓
>
> **The tempting wrong answer.** If we "turned off" the CCCS as well as the 6 V source, only $R_1$ would remain and we would claim $R_{TH} = 2\ \text{k}\Omega$. This is wrong by a factor of 2. With a 4 k$\Omega$ load, the correct equivalent gives $v = 6\cdot 4/(4+4) = 3$ V, and direct analysis confirms it: the load current is $i_{load} = v/4\ \text{k}\Omega$ and equals $(1-\beta)(V_s - v)/R_1 = (6 - v)/4$ mA, so $v = 6 - v$, $v = 3$ V. ✓

### When the Thévenin resistance is negative

The formula $R_{TH} = R_1/(1 - \beta)$ allows $\beta > 1$, and then $R_{TH}$ is *negative*. That is not an arithmetic error: a negative resistance is a perfectly good description of an *active* element that raises the port voltage when more current is drawn from the load side.

> **Worked example 5.5: $\beta = 3$**
>
> Keep $V_s = 6$ V and $R_1 = 2\ \text{k}\Omega$ but let $\beta = 3$. Then $R_{TH} = 2/(1 - 3) = -1\ \text{k}\Omega$ and $v_{TH} = 6$ V. With a $3\ \text{k}\Omega$ load, the voltage divider formula still applies: $v = v_{TH}\cdot R/(R + R_{TH}) = 6 \times 3/(3 - 1) = 9$ V, above the source voltage! Direct check: $v/3 = (1 - 3)(6 - v)/2 = -(6 - v)$, so $v/3 - v = -6$, $-2v/3 = -6$, $v = 9$ V. ✓
>
> If the load is exactly 1 k$\Omega$, then $R + R_{TH} = 0$: the equation $v = -(6 - v)$ reads $0 = -6$ and has *no solution*. As the load approaches 1 k$\Omega$ the formula $6R/(R - 1)$ grows without bound, so the model is effectively predicting an infinite voltage. A real circuit never gets there because the real dependent source saturates, as in Section 5.3, and the linear model stops applying.

### Superposition with dependent sources

Lecture 9a gives the matching rule for superposition. Turn on only the *independent* sources, one at a time, and leave every dependent source in the circuit. Then add the responses.

> **Worked example 5.6: superposition leaving the dependent source in**
>
> Same circuit as Worked example 5.4 ($\beta = 0.5$), but leave the port open and inject an extra independent current $I_0 = 1$ mA into node $a$ from an ideal current source. Find $v$.
>
> *Only $V_s$ on* ($I_0 = 0$): KCL gives $i_1 = \beta i_1$, so $i_1 = 0$ (since $\beta \ne 1$) and $v = V_s = 6$ V.
>
> *Only $I_0$ on* ($V_s = 0$): $i_1 + I_0 = \beta i_1$, so $i_1 = -I_0/(1 - \beta) = -2$ mA, and $v = 0 - i_1 R_1 = 4$ V.
>
> Sum: $v = 6 + 4 = 10$ V. Direct check using the Thévenin law with $i = I_0$: $v = 6 + (4\ \text{k}\Omega)(1\ \text{mA}) = 10$ V. ✓

## 5.5 The amplifier as an abstraction: ports, gain, power and loading

### Three ports

Having found a circuit that amplifies, the lecture steps back and defines what an amplifier *is*, independent of what is inside. An amplifier is a box with three **ports**. The **input port** receives the small signal, with voltage $v_I$ and current $i_I$. The **output port** delivers the larger signal, with $v_O$ and $i_O$. The **power port** connects to a supply, because, as the lecture puts it, we normally want not just voltage gain but a gain in *power*. By the common-ground discipline, all three ports share one reference node, "ground", and the power port is usually omitted from the drawing, exactly as we do not draw the control port of a dependent source that draws no current.

<!-- visual:f5-3 -->

### Why an amplifier needs a supply

Energy is conserved. The input port of our amplifier draws no current, so no power flows in through it, yet the output port delivers power to whatever is connected. The only place the energy can come from is the supply. A dependent source "creates" a larger signal from a smaller one only in the sense that the control port steers how much of the supply's power reaches the output. A device with only an input port and an output port, and no way to draw energy from elsewhere, can at best pass on the power it receives. The **power gain** is the ratio of the power delivered at the output port to the power absorbed at the input port. For our ideal amplifier the denominator is zero, so the power gain is unbounded; an amplifier whose input draws a small current has a large but finite power gain. Either way, the extra power comes from the supply.

To make the bookkeeping concrete, fix the circuit we will use as a running example from now on.

> **The running example.** A supply $V_S = 8$ V feeds a load resistor $R_L = 4\ \text{k}\Omega$ at the output node. A VCCS pulls $i_D = \tfrac{K}{2}(v_I - V_T)^2$ from the output node to ground for $v_I \ge V_T$, and $i_D = 0$ for $v_I < V_T$, with $K = 2\ \text{mA/V}^2$ and $V_T = 1$ V. The transfer function is $v_O = V_S - \tfrac{K}{2}R_L(v_I - V_T)^2 = 8 - 4(v_I - 1)^2$ for $v_I \ge 1$ V.

> **Worked example 5.7: where does the power go?**
>
> Take $v_I = 2$ V. Then $v_I - V_T = 1$ V, $i_D = \tfrac{2}{2}(1)^2 = 1$ mA, and $v_O = 8 - (1\ \text{mA})(4\ \text{k}\Omega) = 4$ V. The control port draws no current, so the input delivers no power. Powers: the supply delivers $V_S i_D = 8$ mW. The load resistor absorbs $i_D^2 R_L = 4$ mW. The dependent source absorbs $v_O\, i_D = 4$ mW. Sum of absorbed powers $= 4 + 4 = 8$ mW $=$ supply power. ✓ So all the energy comes from the supply. The input steers it, nothing more.

### Gain, input resistance and output resistance

Three numbers describe an amplifier from the outside.

- **Voltage gain.** For small changes, $\Delta v_O / \Delta v_I$, and exactly $dv_O/dv_I$ as the changes shrink. For our running example, $dv_O/dv_I = -K R_L (v_I - V_T) = -8(v_I - 1)$ with $v_I$ in volts (a dimensionless ratio, since $KR_L = 8\ \text{V}^{-1}$), so at $v_I = 2$ V the gain is $-8$.
- **Input resistance.** What the source driving $v_I$ sees looking into the input port. The gate of a MOSFET draws no current in this course ($i_G = 0$), so the input resistance is infinite and the driving source is not loaded at all.
- **Output resistance.** The Thévenin resistance of the output port, seen by whatever is connected to it.

Chapter 2's theorem gives the output resistance directly. Look into the output node, with $v_I$ held fixed. Two things connect there: the supply with its series resistor, and the dependent current source. While the source obeys $i_D = \tfrac{K}{2}(v_I - V_T)^2$, its current does *not* depend on $v_O$, so it is an ideal current source as far as the output port is concerned. Apply a test current $i$ into the output node from outside. KCL at the node: $(V_S - v_O)/R_L + i = i_D$, so $v_O = (V_S - i_D R_L) + R_L\, i$. The open-circuit voltage is the part without $i$, and the coefficient of $i$ is the Thévenin resistance. So

$$
v_{TH} = V_S - \frac{K}{2}(v_I - V_T)^2 R_L, \qquad R_{TH} = R_L .
$$

The first is the transfer function itself and the second says the amplifier's output resistance is $R_L$. This is a statement that holds only while the dependent source is a true current source; once the device leaves that region (Section 5.6), it fails.

> **Worked example 5.8: loading the output**
>
> Drive the running example at $v_I = 2$ V so that, unloaded, $v_O = 4$ V. Now attach a load resistor $R_X = 12\ \text{k}\Omega$ from the output node to ground. By the Thévenin result, $v_O = v_{TH} \cdot R_X/(R_X + R_{TH}) = 4 \times 12/(12 + 4) = 3$ V.
>
> Direct check by the node method: the node receives $(V_S - v_O)/R_L$ from the supply branch and sends $i_D + v_O/R_X$ away, so $(8 - v_O)/4 = 1 + v_O/12$ (all in mA). Multiply by 12: $3(8 - v_O) = 12 + v_O$, so $24 - 3v_O = 12 + v_O$, $v_O = 3$ V. ✓ The gain has fallen because the amplifier's output resistance forms a voltage divider with the load: repeating the node equation with $i_D = \tfrac{K}{2}(v_I - V_T)^2$ left general gives $v_O = \tfrac{R_X}{R_L + R_X}\big(V_S - \tfrac{K}{2}R_L(v_I - V_T)^2\big)$, so the slope is $-K(R_L \parallel R_X)(v_I - V_T) = -2 \times 3 \times 1 = -6$ instead of $-8$ (here $R_L \parallel R_X = 4 \cdot 12/16 = 3\ \text{k}\Omega$).
>
> Is the source still a current source? It needs $v_{DS} = v_O = 3 \ge v_I - V_T = 1$ (the saturation condition introduced in the next section), and $3 \ge 1$ holds. ✓

The lesson is the one the abstraction exists to teach: an amplifier is not described by its gain alone. A heavy load (small $R_X$) shrinks the output and costs gain; a driving source that is loaded by a small input resistance loses signal before the amplifier sees it.

## 5.6 The MOSFET as a voltage-controlled current source

### The problem: where do we get a dependent source?

So far the dependent source was an invented element. Lecture 9a announces that a MOSFET, operated under suitable conditions, *is* one. In Chapter 3 you used the MOSFET as a switch. Now we take off the restrictions the earlier chapters quietly imposed.

### The MOSFET as a two-port

A MOSFET has three terminals, gate (G), drain (D) and source (S). Pair them to make a two-port: the **input port** is the gate with the source, with voltage $v_{GS}$; the **output port** is the drain with the source, with voltage $v_{DS}$ and current $i_{DS}$ (flowing into the drain, out of the source). The source terminal is shared, which is the common-ground discipline in action. In this course the gate current is zero: $i_G = 0$. The gate is an open circuit looking in.

### What you already knew, and what the lecture had hidden

Chapter 3 described two models, valid for small $v_{DS}$:

- **S model.** For $v_{GS} < V_T$ the drain-source path is an open circuit (the transistor is **cut off**). For $v_{GS} \ge V_T$ it is a short circuit.
- **SR model.** For $v_{GS} \ge V_T$ the path is a resistor $R_{on}$ instead of a short circuit.

Both plot as straight lines on a graph of $i_{DS}$ against $v_{DS}$. The lecture then reveals that this was a trick of presentation: "I have been very carefully using a very small value of $v_{DS}$". When the oscilloscope sweeps $v_{DS}$ upward, the straight line bends over and flattens at a value of current that no longer grows. A flat line in the $i$–$v$ plane is the characteristic of a current source.

### The switch–current-source (SCS) model

The condition for the flat part, and the current it carries, are:

$$
\text{if } v_{GS} \ge V_T \text{ and } v_{DS} \ge v_{GS} - V_T: \qquad i_{DS} = \frac{K}{2}\,(v_{GS} - V_T)^2 .
$$

Here is every symbol. $V_T$ is the **threshold voltage** (volts), the gate-source voltage at which the channel begins to conduct. $K$ is a **device constant** set by the transistor's geometry and material, in A/V² (this course writes mA/V² in numerical examples). The inequality $v_{DS} \ge v_{GS} - V_T$ says the drain is pulled far enough above the source that the current has saturated. In this region the MOSFET is **in saturation**, the model is called the **switch–current-source (SCS) model**, and $i_{DS}$ depends on the *input* voltage $v_{GS}$ only, not on $v_{DS}$. That is precisely a voltage-controlled current source whose control law is the square law we have used since Section 5.3. The "switch" part of the name is the cut-off case: for $v_{GS} < V_T$, $i_{DS} = 0$.

### The regions of operation

All possible operating points fall into three regions.

| Region | Condition | Behaviour | Model |
|---|---|---|---|
| Cut-off | $v_{GS} < V_T$ | $i_{DS} = 0$ | open circuit |
| Triode | $v_{GS} \ge V_T$ and $v_{DS} < v_{GS} - V_T$ | resistive | SR model |
| Saturation | $v_{GS} \ge V_T$ and $v_{DS} \ge v_{GS} - V_T$ | current source | SCS model, $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$ |

(Chapter 3's S and SR models cover cut-off and triode. The equations of the triode region beyond the SR model are not needed in this course; see the remark at the end of the section.)

For a given $v_{GS}$, the curve of $i_{DS}$ against $v_{DS}$ rises through the origin as a resistor and bends over at the point $v_{DS} = v_{GS} - V_T$, after which it is flat. The knee of every curve lies on the parabola

$$
i_{DS} = \frac{K}{2}\,v_{DS}^{2},
$$

because at the knee $v_{GS} - V_T = v_{DS}$. Raising $v_{GS}$ raises the flat level quadratically: doubling $v_{GS} - V_T$ quadruples the saturation current. The lecture draws the curves for successive equal steps of $v_{GS}$ at increasing distances from one another to show this.

<!-- visual:f5-4 -->

> **Worked example 5.9: classifying operating points**
>
> A MOSFET has $K = 2\ \text{mA/V}^2$ and $V_T = 1$ V. Classify each point $(v_{GS}, v_{DS})$ and give $i_{DS}$ where the SCS model applies.
>
> - $(0.5, 5)$ V: $v_{GS} < V_T$, cut-off, $i_{DS} = 0$.
> - $(3, 1)$ V: $v_{GS} - V_T = 2$ V and $v_{DS} = 1 < 2$, so triode. The SCS formula does *not* apply. (If it were misapplied it would give $\tfrac{2}{2}(2)^2 = 4$ mA, an overestimate.)
> - $(3, 2)$ V: $v_{DS} = v_{GS} - V_T$ exactly: the boundary, counted as saturation, $i_{DS} = 1\cdot 2^2 = 4$ mA.
> - $(3, 6)$ V: saturation, $i_{DS} = 4$ mA. The current at $(3, 2)$ and at $(3, 6)$ is the same: it does not depend on $v_{DS}$.
> - $(2, 5)$ V: $v_{GS} - V_T = 1 < 5$, saturation, $i_{DS} = 1\cdot 1^2 = 1$ mA.

### The saturation discipline

When do we use which model? The lecture's answer is a choice we make for convenience, not a fact about the physics. For *digital* circuits (inverters, delay, power) we use the SR model, because there the transistor is either off or on with the output pulled close to ground, so $v_{DS}$ is small. For *analog* circuits (amplifiers) we promise to keep the MOSFET in saturation at all times:

$$
v_{GS} \ge V_T \quad\text{and}\quad v_{DS} \ge v_{GS} - V_T \qquad\text{(the saturation discipline)}.
$$

Problems in the course state "assume the MOSFET is in saturation", which means exactly this pair of inequalities may be assumed *and then must be checked afterwards*. A result obtained under the SCS model is trustworthy only if both inequalities hold at the answer.

> **Beyond the course: the triode equation.** For completeness, the standard long-channel square-law model gives, in the triode region, $i_{DS} = K\big[(v_{GS} - V_T)v_{DS} - \tfrac{1}{2}v_{DS}^2\big]$. At the knee $v_{DS} = v_{GS} - V_T$ this equals $\tfrac{K}{2}(v_{GS} - V_T)^2$, so the two regions join continuously, and its slope there is $K[(v_{GS}-V_T) - v_{DS}] = 0$, so they join smoothly. 6.002 does not use this formula; Chapter 3's SR model replaces it for small $v_{DS}$. Figure f5-4 uses it only to draw realistic curves.

## 5.7 The MOSFET amplifier, analysed

### The circuit

Put a MOSFET in place of the dependent current source in Section 5.3: gate to the input $v_I$, source to ground, drain to the output node and through $R_L$ to the supply $V_S$. This is the same circuit that was the inverter in Chapter 3. The difference is the model of the MOSFET we apply and the region we ask it to work in: as an inverter it swung rail to rail between the S-model extremes; as an amplifier we keep it inside saturation, where the output depends smoothly on the input.

Since the source terminal is grounded, $v_{GS} = v_I$ and $v_{DS} = v_O$. Under the saturation discipline the circuit is the running example of Section 5.5, with

$$
i_{DS} = \frac{K}{2}\,(v_I - V_T)^2 \quad\text{(A)},\qquad v_I \ge V_T,\ \ v_O \ge v_I - V_T .
$$

### The analytical method

The node at the drain has one unknown, $v_O$. KCL says the current through $R_L$ equals $i_{DS}$:

$$
i_{DS} = \frac{V_S - v_O}{R_L} \quad\text{(B)}.
$$

Multiply by $R_L$, substitute (A), and solve for $v_O$:

$$
v_O = V_S - \frac{K}{2}\,R_L\,(v_I - V_T)^2 ,
$$

valid under the saturation discipline. For $v_I < V_T$ the MOSFET is off, $i_{DS} = 0$ and $v_O = V_S$. The lecture stresses repeatedly that this formula carries its conditions with it, and forgetting them is the most common mistake.

### Re-expressing the constraint in terms of current

The condition $v_O \ge v_I - V_T$ can also be stated using $i_{DS}$. From (A), $v_I - V_T = \sqrt{2 i_{DS}/K}$, so $v_O \ge \sqrt{2 i_{DS}/K}$. For $v_O \ge 0$ both sides are non-negative, and squaring two non-negative numbers preserves an inequality in both directions, so the condition is equivalent to

$$
i_{DS} \le \frac{K}{2}\,v_O^{2} .
$$

This is the same parabola as the knee line of Section 5.6: a point with $v_O \ge 0$ and $i_{DS} \le \tfrac{K}{2}v_O^2$ lies on the saturated side of its curve. (The proviso $v_O \ge 0$ matters: $v_O = -3$ V would satisfy the squared inequality for small currents but never the original one.)

### The graphical method

Plot the device's $i_{DS}$–$v_{DS}$ curves (in saturation, the family of flat lines of equation (A)) and add the straight line (B), $i_{DS} = V_S/R_L - v_O/R_L$ with $v_O = v_{DS}$. It meets the current axis at $V_S/R_L$ (where $v_O = 0$) and the voltage axis at $V_S$ (where $i_{DS} = 0$). This is the **load line**, introduced in Chapter 4 for nonlinear resistors. The operating point for a given $v_{GS}$ is where the load line meets that $v_{GS}$ curve. Increasing $v_I$ selects higher curves and slides the operating point up and to the left along the line. If we do not have an equation for the device, as with a manufacturer's data sheet (the lab's 2N7000 comes with one), this graphical method is the only one available; that is why it is worth knowing even when a formula exists.

> **Worked example 5.10: the two methods agree**
>
> Running example, $v_I = 2$ V. Analytic: $v_O = 8 - 4(1)^2 = 4$ V, $i_{DS} = (8 - 4)/4 = 1$ mA. Graphical: the load line runs from $(0, 2\ \text{mA})$ to $(8\ \text{V}, 0)$; the curve for $v_{GS} = 2$ V is flat at $\tfrac{2}{2}(1)^2 = 1$ mA. Setting $(8 - v_O)/4 = 1$ gives $v_O = 4$ V, the same point. Constraints: $v_I = 2 \ge 1$ ✓ and $v_O = 4 \ge v_I - V_T = 1$ ✓. Current form: $i_{DS} = 1 \le \tfrac{2}{2}(4)^2 = 16$ ✓.
>
> Now try $v_I = 2.5$ V. The formula gives $v_O = 8 - 4(1.5)^2 = -1$ V, which cannot be right: a resistor-and-supply circuit cannot push the output below ground. The check fails, since $v_O = -1 < v_I - V_T = 1.5$. The formula was applied outside its region; the MOSFET is in the triode region at this input.

### Why the saturation discipline is needed: the SR model gives no gain

Replace the MOSFET by its SR model, a resistor $R_{on}$, when $v_I \ge V_T$. The output is then a voltage divider: $v_O = V_S R_{on}/(R_{on} + R_L)$, *independent of $v_I$*. For $R_{on} = 0.5\ \text{k}\Omega$ and the running example's $R_L = 4\ \text{k}\Omega$, this is $8 \times 0.5/4.5 = 0.889$ V for every $v_I \ge V_T$. A flat output has zero gain. Gain appears only because the saturated MOSFET responds to $v_I$ over a continuous range. This is the reason we treat analog and digital design with different models of the same device.

## 5.8 Large-signal analysis of the MOSFET amplifier

In 6.002 the phrase **large-signal analysis** means something specific: working out how a circuit behaves over its *whole* permitted range of inputs, not just near one point (that is small-signal analysis, Chapter 6). For an amplifier built from a MOSFET it has two steps, and Lecture 9b names them.

1. Write the **transfer function**: the output as a function of the input, here $v_O$ against $v_I$, under the saturation discipline.
2. Find the **valid input operating range**: the inputs for which the MOSFET really is in saturation, and the corresponding **valid output range**.

Step 1 is Section 5.7. Step 2 needs an idea, and a derivation that the lecture works first graphically.

### The idea: a line at 45 degrees

The saturation discipline gives two conditions on the input and output: $v_I \ge V_T$ and $v_O \ge v_I - V_T$. The first says the input is at or to the right of $V_T$ on the $v_I$ axis. The second involves both variables. Draw the line $v_O = v_I$ at 45 degrees. The line $v_O = v_I - V_T$ is the same line shifted $V_T$ to the right. Points on or above it satisfy $v_O \ge v_I - V_T$.

On the transfer curve, the output starts at $V_S$ when $v_I = V_T$ and falls as $v_I$ rises. The shifted line starts at height 0 at $v_I = V_T$ and rises. So the curve begins above the line and the line rises to meet it: at some point $X$ the curve crosses into the region below the line, where the MOSFET is in the triode region. The valid input range stretches from $V_T$ to the input at $X$.

<!-- visual:i5-1 -->

### Computing the point $X$

At $X$ both equations hold: $v_O = V_S - \tfrac{K}{2}R_L(v_I - V_T)^2$ and $v_O = v_I - V_T$. Substitute the second into the first, so that $v_I - V_T$ is replaced by $v_O$:

$$
v_O = V_S - \frac{K R_L}{2}\,v_O^{2}
\quad\Longrightarrow\quad
\frac{K R_L}{2}\,v_O^{2} + v_O - V_S = 0 .
$$

This is a quadratic $a x^2 + b x + c = 0$ with $a = KR_L/2$, $b = 1$, $c = -V_S$. The quadratic formula gives $x = \dfrac{-1 \pm \sqrt{1 + 2 K R_L V_S}}{K R_L}$. The product of the two roots is $c/a = -2V_S/(KR_L) < 0$, so one root is positive and one negative. At $X$ we have $v_O = v_I - V_T \ge 0$, because the device is on ($v_I \ge V_T$), so the negative root is excluded and we take the positive one. Call it $v_O^{\ast}$ ("v-O-star"):

$$
v_O^{\ast} = \frac{-1 + \sqrt{1 + 2 K R_L V_S}}{K R_L}, \qquad v_I^{\ast} = V_T + v_O^{\ast} .
$$

> **Theorem 5.2 (valid input and output ranges)**
>
> Consider the MOSFET amplifier with $V_S > 0$, $R_L > 0$, $K > 0$. The saturation discipline holds, and the transfer function $v_O = V_S - \tfrac{K}{2}R_L(v_I - V_T)^2$ is correct, exactly when $V_T \le v_I \le v_I^{\ast}$, where $v_I^{\ast} = V_T + \dfrac{-1 + \sqrt{1 + 2 K R_L V_S}}{K R_L}$. In that case the output lies between $v_O^{\ast}$ and $V_S$, with $i_{DS}$ rising from 0 to $(V_S - v_O^{\ast})/R_L$.

**Proof.** Let $u = v_I - V_T \ge 0$ and define $h(u) = v_O - (v_I - V_T) = V_S - \tfrac{KR_L}{2}u^2 - u$. The saturation condition is $h(u) \ge 0$. At $u = 0$, $h = V_S > 0$. The derivative $h'(u) = -KR_L u - 1 < 0$ for $u \ge 0$, so $h$ decreases strictly, and it has exactly one zero for $u \ge 0$, namely $u = v_O^{\ast}$ (the positive root above, because at $h = 0$ we have $u = v_O$). Hence $h \ge 0$ if and only if $0 \le u \le v_O^{\ast}$. The output $V_S - \tfrac{KR_L}{2}u^2$ is decreasing in $u$, from $V_S$ at $u = 0$ to $V_S - \tfrac{KR_L}{2}(v_O^\ast)^2 = v_O^{\ast}$ at $u = v_O^{\ast}$. The current $i_{DS} = (V_S - v_O)/R_L$ increases from 0 to $(V_S - v_O^{\ast})/R_L$. ∎

The lecturer adds a warning that deserves repeating: do not memorise the formula. The limits change for other circuits and other devices. What carries over is the *process*: find where the device leaves saturation by intersecting the transfer curve with the boundary of its region.

> **Worked example 5.11: the valid range of the running example**
>
> $V_S = 8$ V, $K = 2\ \text{mA/V}^2$, $R_L = 4\ \text{k}\Omega$, $V_T = 1$ V. Then $KR_L = 8\ \text{V}^{-1}$ and $2KR_LV_S = 128$, so $v_O^{\ast} = (-1 + \sqrt{129})/8 = (-1 + 11.3578)/8 = 1.2947$ V and $v_I^{\ast} = 1 + 1.2947 = 2.2947$ V.
>
> Check against both equations at $X$: $v_O = 8 - 4(1.2947)^2 = 8 - 6.7053 = 1.2947$ V ✓ and $v_I - V_T = 1.2947$ ✓. The current is $i_{DS}^{\ast} = (8 - 1.2947)/4 = 1.6763$ mA, and it satisfies the parabola condition with equality: $\tfrac{K}{2}(v_O^{\ast})^2 = 1.2947^2 = 1.6763$ mA. ✓
>
> So under the saturation discipline: $1\ \text{V} \le v_I \le 2.2947$ V and $1.2947\ \text{V} \le v_O \le 8$ V. A sample inside the range: $v_I = 2$ V gives $v_O = 4$ V, $i_{DS} = 1$ mA. A sample outside: $v_I = 2.5$ V is not valid, since $2.5 > 2.2947$ (the formula would give $-1$ V, as we saw).

### The same answer from the load line

Lecture 9b gives a second way to see the range, for those who prefer the picture of $i_{DS}$ against $v_{DS}$ (the lecturer says he is a "transfer function person" while others are "load line people"). The saturated region of the device curves is the region *below* the parabola $i_{DS} = \tfrac{K}{2}v_O^2$. The load line $i_{DS} = (V_S - v_O)/R_L$ is a straight line from $(0, V_S/R_L)$ to $(V_S, 0)$. The two end points of the valid operating range are:

- Where the load line meets the voltage axis: $v_O = V_S$, $i_{DS} = 0$, the point where $v_I = V_T$ and the device just turns on.
- Where the load line meets the parabola: the point beyond which the device leaves saturation.

The second intersection satisfies $\tfrac{K}{2}v_O^2 = (V_S - v_O)/R_L$, that is, $\tfrac{KR_L}{2}v_O^2 + v_O - V_S = 0$, *the same quadratic*. The two approaches are literally the same computation seen on different graphs.

<!-- visual:f5-5 -->

### How much gain is available?

Differentiating the transfer function gives, as in Section 5.3, the local gain

$$
\frac{dv_O}{dv_I} = -K R_L\,(v_I - V_T) .
$$

It is zero at $v_I = V_T$ (the device has only just turned on) and its magnitude grows linearly with $v_I$ up to the edge of saturation, where $v_I - V_T = v_O^{\ast}$:

$$
\left.\frac{dv_O}{dv_I}\right|_{v_I^\ast} = -K R_L\, v_O^{\ast} = -\left(\sqrt{1 + 2 K R_L V_S} - 1\right).
$$

So $|{\rm gain}| > 1$ somewhere in the valid range if and only if $\sqrt{1 + 2KR_LV_S} - 1 > 1$, that is, $K R_L V_S > 3/2$. Why? $\sqrt{1 + 2KR_LV_S} > 2$ means $1 + 2 K R_L V_S > 4$.

For the running example the gain is $-8(v_I - 1)$: it is $-4$ at $v_I = 1.5$ V, $-8$ at $2$ V, and $-8 \times 1.2947 = -10.36$ at the edge, $v_I^{\ast} = 2.2947$ V. Its magnitude exceeds 1 as soon as $v_I - 1 > 1/8$, that is, for $v_I > 1.125$ V.

There is a design lesson here. The largest gain sits at the very edge of the valid range, where the MOSFET is about to leave saturation. A designer who wants high gain is tempted to push the operating point there, and pays for it by leaving no room for the signal to swing. The next section turns this trade-off into a procedure.

## 5.9 The operating point: how to put the input in the valid range

The valid range is a *requirement on the input voltage*, but the signal we actually want to amplify, say a small sinusoid or triangle $v_a$ with zero average, does not live in that range by itself: it swings equally above and below zero, and the range starts at $V_T > 0$. Lecture 9b uses the technique from the nonlinear-analysis lectures: **boost** the signal by adding a constant, a **DC offset** or **bias**, $V_I$, so that

$$
v_I = V_I + v_a ,
$$

where $V_I$ is chosen so that every value of $v_I$ stays in $[V_T, v_I^{\ast}]$. The constant $V_I$ together with the resulting steady output $V_O = V_S - \tfrac{K}{2}R_L(V_I - V_T)^2$ and current $I_{DS}$ is the **operating point** (or *bias point*). Large letters stand for the steady values, small letters for the varying part, as in Chapter 4.

If the signal has peak amplitude $A$ (the triangle swings between $V_I - A$ and $V_I + A$), the requirement is

$$
V_T + A \;\le\; V_I \;\le\; v_I^{\ast} - A ,
$$

and such an offset exists only if $2A \le v_I^{\ast} - V_T = v_O^{\ast}$. The largest amplitude that can be handled without leaving saturation is $A_{\max} = v_O^{\ast}/2$, obtained with $V_I = V_T + v_O^{\ast}/2$, the midpoint of the range.

> **Worked example 5.12: choosing a bias for a triangle wave of 0.6 V peak to peak**
>
> Running example: valid range $[1, 2.2947]$ V. The triangle wave has peak amplitude $A = 0.3$ V (peak-to-peak 0.6 V). Constraints: $V_I \ge 1 + 0.3 = 1.3$ V and $V_I \le 2.2947 - 0.3 = 1.9947$ V. Pick $V_I = 1.65$ V, near the middle of the allowed interval.
>
> The input swings from 1.35 V to 1.95 V. Outputs: $v_O(1.35) = 8 - 4(0.35)^2 = 7.51$ V; $v_O(1.65) = 8 - 4(0.65)^2 = 6.31$ V; $v_O(1.95) = 8 - 4(0.95)^2 = 4.39$ V. The output peak-to-peak is $7.51 - 4.39 = 3.12$ V, so the average gain over this swing is $-3.12/0.6 = -5.2$, which equals the slope at the centre, $-8(0.65) = -5.2$. ✓ (For a parabola, the secant across a symmetric interval equals the slope at its midpoint.)
>
> Is the swing symmetric? Above the rest value $6.31$ V the output reaches $7.51$ V, $+1.20$ V; below it the output reaches $4.39$ V, $-1.92$ V. The excursions are unequal: the output is a *distorted* triangle, because the slope varies across the swing (it is $-8(0.35) = -2.8$ at the left end and $-8(0.95) = -7.6$ at the right end). This is the large-signal amplifier's flaw, and Chapter 6 shows how to reduce it with smaller signals.
>
> If the offset is too small, say $V_I = 0.5$ V with the same triangle, the input swings from 0.2 V to 0.8 V, always below $V_T = 1$ V. The device is off all the time and $v_O = 8$ V throughout: no output signal at all. If the offset is too large, say $V_I = 3$ V, the input is from 2.7 V to 3.3 V, entirely beyond $v_I^{\ast} = 2.2947$ V: the device is in triode, the output is squeezed into the narrow band near ground, and the gain is lost.

The lecture's demonstration runs exactly this experiment on a real MOSFET with a triangular input: with almost no offset the output is "a disaster", with too much offset the output shrinks into a small image, and with the right offset one sees an amplified (and inverted) version of the input. The laboratory demonstration of the transfer characteristic uses the same trick, a sinusoidal drive whose DC offset can be adjusted to hide or reveal the right-hand part of the characteristic. The offset is the knob that selects which part of the curve the signal explores.

<!-- visual:i5-2 -->

### What the large-signal analysis does and does not give

The large-signal analysis of this chapter answers three questions exactly: *what is the output for any DC input* (the transfer function), *for which inputs is that answer valid* (the valid range, Theorem 5.2), and *where should the operating point sit* (Section 5.9). What it cannot do cheaply is give a clean linear relationship between the *changes* in input and output, because the transfer curve bends. The tool for that is incremental, or small-signal, analysis, which Chapter 4 introduced for nonlinear resistors and Chapter 6 applies to this amplifier. Its raw material is already in hand: the operating point, and the slope $-KR_L(V_I - V_T)$ of the curve at that point.

## 5.10 Exercises

1. **(Concept)** Name the type of dependent source (VCVS, VCCS, CCVS or CCCS) in each relation and give the unit of its coefficient: (a) $i_O = (3\ \text{mS})\,v_C$; (b) $v_O = 20\,v_C$; (c) $v_O = (2\ \text{k}\Omega)\,i_C$; (d) $i_O = 0.8\,i_C$. Which of the four coefficients is dimensionless?
2. **(Computation)** A resistor $R$ is fed by a dependent current source $i = K/v_R$, with $v_R$ the voltage across $R$. Find $v_R$, the current and the power absorbed by $R$ for (a) $K = 9\ \text{mA·V}$, $R = 1\ \text{k}\Omega$ and (b) $K = 9\ \text{mA·V}$, $R = 4\ \text{k}\Omega$. Why does a larger $R$ give a larger voltage but a smaller current?
3. **(Computation)** The dependent-source amplifier has $V_S = 9$ V, $R_L = 3\ \text{k}\Omega$ and $i_D = \tfrac{K}{2}(v_I - 1)^2$ for $v_I \ge 1$ V, with $K = 2\ \text{mA/V}^2$. (a) Write $v_O$ as a function of $v_I$. (b) Tabulate $v_O$ at $v_I = 1, 1.5, 2, 2.5$ V. (c) Find the input at which $v_O = 0$. (d) Find the ratio $\Delta v_O/\Delta v_I$ from 2.0 V to 2.1 V and compare it with the slope at 2.0 V.
4. **(Application)** (Adapted from Homework 5, Problem 5.2.) For the amplifier of Exercise 3 with $v_I = 3.2$ V, find the current, the output voltage and the power absorbed by the dependent current source from the mathematical formula. What does the sign tell you? Now suppose the device saturates so that its current cannot exceed $V_S/R_L$: what are $v_O$ and the power then?
5. **(Computation)** A source $V_s = 10$ V is in series with $R_1 = 5\ \text{k}\Omega$, which feeds output node $a$. A CCCS pulls $\beta i_1$ from $a$ to ground, where $i_1$ is the current through $R_1$ toward $a$ and $\beta = 0.2$. Find $v_{TH}$, $R_{TH}$ and the Norton current, and the voltage across an $8\ \text{k}\Omega$ load. Check $R_{TH}$ by the short-circuit method, and say what answer you would get by wrongly zeroing the dependent source.
6. **(Proof)** Source $V_s$ is in series with $R$ and feeds node $a$; a VCCS pulls a current $g\,v$ from $a$ to ground, where $v$ is the voltage of node $a$ itself. Prove that the Thévenin parameters are $v_{TH} = V_s/(1 + gR)$ and $R_{TH} = R/(1 + gR)$ provided $1 + gR \ne 0$. Evaluate for $V_s = 10$ V, $R = 1\ \text{k}\Omega$ and $g = 1\ \text{mS}$.
7. **(Concept)** In Worked example 5.5 ($V_s = 6$ V, $R_1 = 2\ \text{k}\Omega$, $\beta = 3$) find the port voltage for loads of $6\ \text{k}\Omega$ and $0.5\ \text{k}\Omega$, and describe for which loads the voltage is positive, for which negative, and for which no solution exists.
8. **(Computation)** A MOSFET has $K = 0.5\ \text{mA/V}^2$ and $V_T = 0.8$ V. Classify each point $(v_{GS}, v_{DS})$ as cut-off, triode or saturation and give $i_{DS}$ where the SCS model applies: (a) $(0.6, 3)$; (b) $(2.0, 0.5)$; (c) $(2.0, 1.2)$; (d) $(2.8, 4)$; (e) $(1.8, 1.0)$.
9. **(Computation)** A MOSFET amplifier has $V_S = 5$ V, $R_L = 10\ \text{k}\Omega$, $K = 1\ \text{mA/V}^2$ and $V_T = 0.8$ V. Find the transfer function, the valid input range, the valid output range, the current at the top of the range and the gain at the top of the range. Check that the saturation conditions hold there.
10. **(Proof)** For the MOSFET amplifier, show that $v_O^{\ast} < \sqrt{2V_S/(KR_L)}$ for all positive parameters. Evaluate both sides for $V_S = 8$ V, $K = 2\ \text{mA/V}^2$ with (a) $R_L = 4\ \text{k}\Omega$ and (b) $R_L = 400\ \text{k}\Omega$. What does the result say about the trade-off between gain and the width of the valid range?
11. **(Concept)** (a) The circuit of Section 5.7 has $V_S = 5$ V, $R_L = 2\ \text{k}\Omega$, $K = 2\ \text{mA/V}^2$, $V_T = 1$ V, and the MOSFET has $R_{on} = 250\ \Omega$. Find $v_O$ for $v_I = 2$ V using the SCS model and check the saturation condition. (b) Find $v_O$ for $v_I = 3$ V and decide which model is consistent. (c) Explain in one sentence why the SR model alone can never produce amplification.
12. **(Computation)** The running example (Section 5.5) is driven with $v_I = 1.8$ V. (a) Find the unloaded output. (b) A resistor $R_X = 4\ \text{k}\Omega$ is connected from the output to ground; find $v_O$ by the Thévenin result and confirm it by KCL. (c) Find the smallest $R_X$ for which the MOSFET stays in saturation.
13. **(Application)** A MOSFET amplifier is to run from $V_S = 5$ V with $K = 2\ \text{mA/V}^2$ and $V_T = 1$ V. (a) Choose $R_L$ so that the valid input range ends at $v_I^{\ast} = 2$ V. (b) Bias the amplifier at the middle of the valid range and find $V_O$, $I_{DS}$ and the gain at that point. (c) Find the largest triangle-wave amplitude that can be applied, and the output peak-to-peak value. (d) Verify the power balance at the operating point.
14. **(Application)** In the running example a triangle wave of peak amplitude $0.5$ V is to be amplified. (a) Find the allowed range of DC offsets. (b) Find the output peak-to-peak at each end of the range. (c) Which end gives more gain, and why might you still not choose it?
15. **(Application)** (Adapted from Homework 5, Problem 5.2.) Two identical stages are cascaded: each has $V_S = 5$ V, $V_T = 1$ V and transfer function $v_O = 5 - 0.25(v_{in} - 1)^2$ in saturation (that is, $K = 1\ \text{mA/V}^2$, $R_L = 0.5\ \text{k}\Omega$), and the output of stage 1 drives the input of stage 2. (a) Find the final output for $v_I = 3.5$ V and the overall slope there. (b) Show that both stages are in saturation at that input. (c) Find the full range of $v_I$ for which both stages are in saturation. (d) Show that at $v_I = 2$ V the two-stage formula is not valid.
16. **(Concept)** True or false, with a reason: (a) In saturation, $i_{DS}$ depends on $v_{DS}$. (b) In this course the gate current of a MOSFET is zero. (c) A MOSFET with $v_{GS} = 3$ V, $V_T = 1$ V and $v_{DS} = 1.5$ V is in saturation. (d) To find $R_{TH}$ one sets every source, dependent sources included, to zero. (e) The transfer function $v_O = V_S - \tfrac{K}{2}R_L(v_I - V_T)^2$ holds for every $v_I \ge V_T$. (f) A Thévenin resistance can be negative. (g) The output resistance of the running example is $R_L$ while the MOSFET is in saturation.
17. **(Proof)** Prove that no inverter whose transfer function is $v_O = V_{DD} - v_I$ (slope $-1$) can satisfy the static discipline for any thresholds with $V_{OL} < V_{IL} < V_{IH} < V_{OH}$. Then check that $V_{IL} = 1.5$ V, $V_{IH} = 3.5$ V, $V_{OL} = 0.5$ V and $V_{OH} = 4.5$ V require a gain of magnitude at least 2 somewhere.

### Solutions

> **Solution 5.1**
>
> (a) VCCS (voltage in, current out): the coefficient is a transconductance $g = 3$ mS, unit siemens (A/V). (b) VCVS: coefficient $\mu = 20$, dimensionless. (c) CCVS: coefficient $r = 2\ \text{k}\Omega$, unit ohm (V/A). (d) CCCS: coefficient $\beta = 0.8$, dimensionless. The VCVS and CCCS coefficients are the dimensionless ones, since each relates two quantities of the same kind.

> **Solution 5.2**
>
> KCL: $v_R/R = K/v_R$, so $v_R^2 = KR$ and $v_R = \sqrt{KR}$ (positive root).
>
> (a) $v_R^2 = (9\times 10^{-3})(10^{3}) = 9$, $v_R = 3$ V, $i = 3$ mA, power $= v_R i = 9$ mW. Check: $K/v_R = 9/3 = 3$ mA ✓.
>
> (b) $v_R^2 = (9\times10^{-3})(4\times10^{3}) = 36$, $v_R = 6$ V, $i = 6/4 = 1.5$ mA, power $9$ mW. Check: $9/6 = 1.5$ mA ✓.
>
> The source's current $K/v_R$ falls as the voltage rises. A larger $R$ needs a larger voltage to reach the point where $v_R/R = K/v_R$, at which the current is smaller. The power is $v_R i = K$ in both cases, whatever $R$ is.

> **Solution 5.3**
>
> (a) $\tfrac{K}{2}R_L = \tfrac{2}{2}(10^{-3})(3\times10^{3}) = 3\ \text{V}^{-1}$, so $v_O = 9 - 3(v_I - 1)^2$ for $v_I \ge 1$, and $v_O = 9$ V for $v_I < 1$.
>
> (b) $v_I = 1$: $9$ V. $1.5$: $9 - 3(0.25) = 8.25$ V. $2$: $9 - 3 = 6$ V. $2.5$: $9 - 3(2.25) = 2.25$ V.
>
> (c) $9 - 3u^2 = 0$ gives $u^2 = 3$, $u = \sqrt3 = 1.732$, so $v_I = 2.732$ V.
>
> (d) $v_O(2.1) = 9 - 3(1.21) = 5.37$ V, so $\Delta v_O = 5.37 - 6 = -0.63$ V and the ratio is $-6.3$. The slope at 2.0 V is $-KR_L(v_I - 1) = -6(1) = -6$. The ratio $-6.3$ is the slope at the midpoint $2.05$ V, $-6(1.05) = -6.3$. ✓

> **Solution 5.4**
>
> $u = 2.2$ V, so $i_D = \tfrac{K}{2}u^2 = 1\cdot 4.84 = 4.84$ mA and $v_O = 9 - (4.84)(3) = -5.52$ V. The power absorbed by the dependent source is $v_O i_D = (-5.52)(4.84) = -26.72$ mW. The negative sign says the source would be *supplying* power. Check by balance: the supply gives $9 \times 4.84 = 43.56$ mW and $R_L$ absorbs $i_D^2 R_L = 70.28$ mW, so the source absorbs $43.56 - 70.28 = -26.72$ mW ✓. A passive device cannot do this, so the formula cannot hold there.
>
> If the current is capped at $V_S/R_L = 9/3 = 3$ mA, then $v_O = 9 - 3(3) = 0$ V and the power absorbed by the source is $0 \times 3 = 0$. The output stays at 0 V for all larger inputs.

> **Solution 5.5**
>
> KCL at $a$ with test current $i$ entering: $i_1 + i = \beta i_1$, so $i_1 = -i/(1-\beta)$, and $v = V_s - R_1 i_1 = V_s + R_1 i/(1 - \beta)$. So $v_{TH} = 10$ V and $R_{TH} = 5/0.8 = 6.25\ \text{k}\Omega$. Norton current $I_N = v_{TH}/R_{TH} = 10/6.25 = 1.6$ mA.
>
> Load $8\ \text{k}\Omega$: $v = 10 \times 8/(8 + 6.25) = 5.614$ V. Direct check: the load current $v/8$ equals $(1-\beta)(V_s - v)/R_1 = 0.8(10 - v)/5 = 0.16(10 - v)$, so $v = 1.28(10 - v)$, $2.28\,v = 12.8$, $v = 5.614$ V ✓.
>
> Short-circuit method: $v = 0$, so $i_1 = 10/5 = 2$ mA, $i_{short} = (1 - \beta)i_1 = 1.6$ mA, and $R_{TH} = 10/1.6 = 6.25\ \text{k}\Omega$ ✓ (and $I_N = i_{short}$).
>
> Wrongly zeroing the CCCS leaves only $R_1$, giving $R_{TH} = 5\ \text{k}\Omega$: wrong by 20%.

> **Solution 5.6**
>
> KCL at $a$, with test current $i$ entering from outside: current in is $(V_s - v)/R + i$, current out is $g v$. So $(V_s - v)/R + i = g v$. Multiply by $R$: $V_s - v + R i = gR v$, so $V_s + R i = (1 + gR)v$. Dividing by $1 + gR \ne 0$: $v = \dfrac{V_s}{1 + gR} + \dfrac{R}{1 + gR}\, i$. This has the form $v_{TH} + R_{TH}i$ with the claimed values. (If $1 + gR = 0$ the voltage cannot be determined from these equations: for $i \neq -V_s/R$ there is no solution, and the model breaks down.)
>
> Numbers: $gR = (10^{-3})(10^{3}) = 1$, so $v_{TH} = 10/2 = 5$ V and $R_{TH} = 1/2 = 0.5\ \text{k}\Omega$. Check by open circuit: $i = 0$, $(10 - v)/1 = 1\cdot v$ in mA with $g = 1$ mS gives $v = 5$ V ✓. Short circuit: $v = 0$, so $g v = 0$ and $i_{short} = V_s/R = 10$ mA out of the node, and $R_{TH} = 5/10 = 0.5\ \text{k}\Omega$ ✓.

> **Solution 5.7**
>
> With $R_{TH} = R_1/(1 - \beta) = 2/(1 - 3) = -1\ \text{k}\Omega$ and $v_{TH} = 6$ V, the load formula is $v = 6R/(R - 1)$ with $R$ in k$\Omega$.
>
> $R = 6$: $v = 36/5 = 7.2$ V. Check: $v/6 = -(6 - v)$ gives $v - 6v = -36$, $v = 7.2$ ✓.
>
> $R = 0.5$: $v = 3/(-0.5) = -6$ V. Check: $v/0.5 = 2v = -(6 - v) = v - 6$, so $v = -6$ ✓.
>
> For $R > 1\ \text{k}\Omega$ the voltage is positive (and above 6 V); for $R < 1\ \text{k}\Omega$ it is negative; for $R = 1\ \text{k}\Omega$, $R + R_{TH} = 0$ and the equation reads $0 = -6$: no solution. The model predicts an unbounded voltage, which signals the saturation of a real device.

> **Solution 5.8**
>
> $V_T = 0.8$ V and $K/2 = 0.25$ mA/V².
>
> (a) $v_{GS} = 0.6 < 0.8$: cut-off, $i_{DS} = 0$.
>
> (b) $v_{GS} - V_T = 1.2$ V, $v_{DS} = 0.5 < 1.2$: triode, the SCS formula does not apply.
>
> (c) $v_{DS} = 1.2 = v_{GS} - V_T$: boundary, counted as saturation, $i_{DS} = 0.25(1.2)^2 = 0.36$ mA.
>
> (d) $v_{GS} - V_T = 2.0$, $v_{DS} = 4 \ge 2$: saturation, $i_{DS} = 0.25(4) = 1$ mA.
>
> (e) $v_{GS} - V_T = 1.0$, $v_{DS} = 1.0$: boundary, saturation, $i_{DS} = 0.25$ mA.

> **Solution 5.9**
>
> $KR_L = 10\ \text{V}^{-1}$ and $\tfrac{K}{2}R_L = 5\ \text{V}^{-1}$, so $v_O = 5 - 5(v_I - 0.8)^2$ for $v_I \ge 0.8$ V and $v_O = 5$ V below. With $2KR_LV_S = 100$:
>
> $v_O^{\ast} = (-1 + \sqrt{101})/10 = (-1 + 10.0499)/10 = 0.90499$ V and $v_I^{\ast} = 0.8 + 0.90499 = 1.70499$ V.
>
> Valid input range $0.8\ \text{V} \le v_I \le 1.705$ V; valid output range $0.905\ \text{V} \le v_O \le 5$ V. At the top, $i_{DS} = (5 - 0.90499)/10 = 0.40950$ mA. Gain there: $-KR_Lv_O^{\ast} = -10(0.90499) = -9.05$ (which equals $-(\sqrt{101} - 1) = -9.0499$ ✓).
>
> Check of the conditions at the top: $v_I = 1.705 \ge 0.8$ ✓; $v_O = 0.905 \ge v_I - V_T = 0.905$ with equality ✓; $\tfrac{K}{2}v_O^2 = 0.5(0.8190) = 0.4095$ mA $= i_{DS}$ ✓.

> **Solution 5.10**
>
> From the quadratic of Section 5.8, $\tfrac{KR_L}{2}x^2 = V_S - x$ with $x = v_O^{\ast}$. Since $x > 0$, the right side is less than $V_S$, so $\tfrac{KR_L}{2}x^2 < V_S$, hence $x^2 < 2V_S/(KR_L)$ and $x < \sqrt{2V_S/(KR_L)}$ since $x > 0$. ∎
>
> (a) $KR_L = 8$: the bound is $\sqrt{16/8} = 1.4142$ V; exact $v_O^{\ast} = 1.2947$ V (8.5% below). (b) $KR_L = 800$: bound $\sqrt{16/800} = 0.14142$ V; exact $(-1 + \sqrt{1 + 12800})/800 = (-1 + 113.1415)/800 = 0.14018$ V (0.9% below).
>
> Interpretation: the valid input range is $v_I^{\ast} - V_T = v_O^{\ast}$ wide, and the gain at its top is $-K R_L v_O^{\ast} = -(\sqrt{1 + 2KR_LV_S} - 1)$: $-10.36$ in (a) and $-112.1$ in (b). Raising $R_L$ buys gain but shrinks the range of inputs over which the device amplifies in saturation: the width falls roughly like $1/\sqrt{R_L}$ while the gain grows like $\sqrt{R_L}$.

> **Solution 5.11**
>
> (a) $\tfrac{K}{2}R_L = 1\cdot 2 = 2\ \text{V}^{-1}$. With $v_I = 2$: $u = 1$, $v_O = 5 - 2 = 3$ V, $i_{DS} = (5 - 3)/2 = 1$ mA. Check: $v_I \ge 1$ ✓; $v_O = 3 \ge v_I - V_T = 1$ ✓.
>
> (b) At $v_I = 3$ V the SCS formula would give $5 - 2(4) = -3$ V; the saturation limit is $v_I^{\ast} = 1 + (-1 + \sqrt{41})/4 = 1 + 1.3508 = 2.3508$ V, so the SCS model is invalid. Use the SR model: $v_O = 5 \times 0.25/(0.25 + 2) = 0.5556$ V. Consistency: triode requires $v_{DS} < v_{GS} - V_T$, and $0.5556 < 2$ ✓. So the SR model is the consistent one.
>
> (c) With a fixed resistor $R_{on}$ in place of the device, the output is a fixed voltage divider whatever the input is, so a change of input changes nothing at the output: zero gain.

> **Solution 5.12**
>
> (a) $u = 0.8$ V, so $v_O = 8 - 4(0.64) = 5.44$ V (this is $v_{TH}$).
>
> (b) $v_O = 5.44 \times 4/(4 + 4) = 2.72$ V. KCL check, in mA: $(8 - v_O)/4 = \tfrac{K}{2}u^2 + v_O/4 = 0.64 + v_O/4$, so $8 - v_O = 2.56 + v_O$, $v_O = 2.72$ V ✓. Saturation: $2.72 \ge v_I - V_T = 0.8$ ✓.
>
> (c) Need $v_O \ge 0.8$: $5.44 R_X/(R_X + 4) \ge 0.8$, so $5.44R_X \ge 0.8R_X + 3.2$, $R_X \ge 3.2/4.64 = 0.6897\ \text{k}\Omega$. Check at that value: $5.44(0.6897)/(4.6897) = 0.8000$ ✓.

> **Solution 5.13**
>
> (a) We need $v_O^{\ast} = 2 - 1 = 1$ V, which satisfies $\tfrac{KR_L}{2}(1)^2 + 1 = 5$, so $\tfrac{KR_L}{2} = 4$, $KR_L = 8\ \text{V}^{-1}$, $R_L = 8/2 = 4\ \text{k}\Omega$.
>
> (b) The valid range is $[1, 2]$ V; its midpoint is $V_I = 1.5$ V. $V_O = 5 - 4(0.5)^2 = 4$ V, $I_{DS} = (5 - 4)/4 = 0.25$ mA (check: $\tfrac{K}{2}(0.5)^2 = 0.25$ ✓). Gain $-KR_L(V_I - V_T) = -8(0.5) = -4$.
>
> (c) $A_{\max} = v_O^{\ast}/2 = 0.5$ V. The input swings over $[1, 2]$ V; the output goes from $v_O(1) = 5$ V to $v_O(2) = 5 - 4 = 1$ V: peak-to-peak 4 V, ratio $4/1 = 4$, matching the gain at the midpoint.
>
> (d) Supply: $5 \times 0.25 = 1.25$ mW. $R_L$: $(0.25)^2 \cdot 4 = 0.25$ mW. MOSFET: $4 \times 0.25 = 1.0$ mW. $0.25 + 1.0 = 1.25$ ✓.

> **Solution 5.14**
>
> (a) Need $1 + 0.5 \le V_I \le 2.2947 - 0.5$, that is, $1.5\ \text{V} \le V_I \le 1.7947$ V. (This interval exists because $0.5 \le v_O^{\ast}/2 = 0.6474$.)
>
> (b) The output peak-to-peak equals the slope at the centre times the input peak-to-peak 1.0 V: $8(V_I - 1)\times 1.0$. At $V_I = 1.5$: $4.0$ V (direct: $v_O(1) = 8$, $v_O(2) = 4$ ✓). At $V_I = 1.7947$: $6.358$ V (direct: $v_O(1.2947) = 8 - 4(0.2947)^2 = 7.653$ and $v_O(2.2947) = 1.2947$, difference $6.358$ ✓).
>
> (c) The upper end gives more gain (6.36 against 4.0 volts out for 1 V in). But it leaves no margin: at that offset the input peaks exactly at the edge $v_I^{\ast}$, so any extra noise, a small error in the supply or a device whose $V_T$ differs slightly pushes the MOSFET into triode and the output peaks are flattened. The middle choices trade some gain for robustness.

> **Solution 5.15**
>
> (a) Stage 1: $u_1 = 2.5$, $v_1 = 5 - 0.25(6.25) = 3.4375$ V. Stage 2: $u_2 = v_1 - 1 = 2.4375$, $v_2 = 5 - 0.25(5.9414) = 3.5146$ V. Slopes: stage 1, $-KR_Lu_1 = -0.5(2.5) = -1.25$; stage 2, $-0.5(2.4375) = -1.21875$. The slope of the cascade is the product (chain rule): $(-1.25)(-1.21875) = +1.5234$: two inversions make a non-inverting amplifier.
>
> (b) Stage 1: $v_1 = 3.4375 \ge v_I - V_T = 2.5$ ✓. Stage 2: $v_2 = 3.5146 \ge v_1 - V_T = 2.4375$ ✓. Both inputs exceed $V_T$ ✓.
>
> (c) Each stage alone is valid for $u \le v_O^{\ast} = (-1 + \sqrt{1 + 2(0.5)(5)})/0.5 = 2(\sqrt6 - 1) = 2.899$ V. Stage 1: $v_I \le 1 + 2.899 = 3.899$ V. Stage 2 needs its input $v_1 \in [1, 3.899]$, and $v_1 = 5 - 0.25u_1^2$ falls as $u_1$ rises; $v_1 \le 3.899$ requires $0.25u_1^2 \ge 5 - 3.899 = 1.101$, i.e. $u_1^2 \ge 24 - 8\sqrt6 = 4.404$, $u_1 \ge 2.0986$, so $v_I \ge 3.0986$ V. Both stages are valid for $3.0986\ \text{V} \le v_I \le 3.899$ V. (At $v_1 \ge 1$ throughout: at $v_I = 3.899$, $v_1 = 5 - 0.25(8.4)= 2.899 \ge 1$ ✓.)
>
> (d) $v_I = 2$: $u_1 = 1$, $v_1 = 4.75$ V. Stage 2's formula would give $v_2 = 5 - 0.25(3.75)^2 = 1.484$ V, but saturation needs $v_2 \ge v_1 - V_T = 3.75$ V. It fails: stage 2 is in triode, and the formula is invalid. The unusual point is that stage 1, by itself, is fine at $v_I = 2$ V. Stage 2 does not load stage 1 (its gate draws no current, so stage 1's output is the same with or without it); what fails is that stage 1's output, $v_1 = 4.75$ V, lies outside stage 2's valid input range $[1, 3.899]$ V. In a chain, each stage's output must fall inside the next stage's valid input range, and that composition, not each stage's own check, sets the overall range.

> **Solution 5.16**
>
> (a) False in the SCS model: the current depends on $v_{GS}$ only, $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$. (The model is an idealisation of the flat part of the curves.) (b) True: $i_G = 0$. (c) False: saturation requires $v_{DS} \ge v_{GS} - V_T = 2$ V, and $1.5 < 2$, so triode. (d) False: dependent sources stay in; only independent sources are set to zero. (e) False: it holds only for $V_T \le v_I \le v_I^{\ast}$. (f) True: with linear dependent sources, $R_{TH} = R_1/(1-\beta)$ is negative for $\beta > 1$. (g) True: the test-source derivation gave $R_{TH} = R_L$ while the device acts as a current source.

> **Solution 5.17**
>
> Suppose $v_O = V_{DD} - v_I$ satisfies the discipline. Input $V_{IL}$ must give output at least $V_{OH}$: $V_{DD} - V_{IL} \ge V_{OH}$. Input $V_{IH}$ must give output at most $V_{OL}$: $V_{DD} - V_{IH} \le V_{OL}$. Subtract the second from the first: $V_{IH} - V_{IL} \ge V_{OH} - V_{OL}$. But $V_{OL} < V_{IL}$ and $V_{IH} < V_{OH}$ give $V_{OH} - V_{OL} > V_{IH} - V_{IL}$: contradiction. ∎ (The general principle is Theorem 5.1: a slope of magnitude 1 is not enough.)
>
> Numbers: $(4.5 - 0.5)/(3.5 - 1.5) = 4/2 = 2$. Some point of the transition must have a slope of magnitude at least 2, and the same holds for any gate with those thresholds.

## 5.11 Summary

The chapter's central object is the dependent source: an element whose output is set by a quantity measured elsewhere in the circuit. It is the circuit model of gain. Placed with a resistor between a supply and ground, a voltage-controlled current source produces a transfer curve whose slope can exceed 1 in magnitude over part of its range (for the square-law source with the saturation check, exactly when $KR_LV_S > 3/2$), and that is amplification. The MOSFET, operated in saturation, is a real device that implements such a source, with the square law $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$.

- Four dependent-source types exist (VCVS, VCCS, CCVS, CCCS); analyse circuits with them by the node method, substituting the control relation.
- For Thévenin equivalents and superposition, leave dependent sources in; find $R_{TH}$ with a test source; $R_{TH}$ may be negative.
- MOSFET regions: cut-off ($v_{GS} < V_T$), triode ($v_{GS} \ge V_T$ and $v_{DS} < v_{GS} - V_T$), saturation ($v_{GS} \ge V_T$ and $v_{DS} \ge v_{GS} - V_T$). Digital design uses the SR model, analog design the SCS model under the saturation discipline.
- The amplifier transfer function is $v_O = V_S - \tfrac{K}{2}R_L(v_I - V_T)^2$, valid for $V_T \le v_I \le v_I^{\ast}$ with $v_I^{\ast} = V_T + v_O^{\ast}$ and $v_O^{\ast} = (-1 + \sqrt{1 + 2KR_LV_S})/(KR_L)$.
- Local gain $-KR_L(v_I - V_T)$ grows in magnitude toward the edge of the valid range, where it equals $-(\sqrt{1 + 2KR_LV_S} - 1)$.
- A DC offset (bias) places the signal in the valid range; the operating point is the steady state with no signal. Large-signal analysis gives the operating point; Chapter 6 adds small-signal analysis for linear behaviour around it.
- The amplifier's output resistance is $R_L$ while the MOSFET is saturated, and the input resistance is infinite, so loading at the output reduces the gain.

## Sources

- Anant Agarwal and Jeffrey Lang, *6.002 Circuits and Electronics*, Spring 2007, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 8 transcript and slides, "Dependent sources and amplifiers": motivation for amplification (noise and the digital abstraction), the definition and four types of dependent source, the $K/v_R$ example, the dependent-source amplifier with its numerical table, the power nit and the saturation of the device.
- Lecture 9a transcript, "MOSFET SCS model and the MOSFET amplifier": the superposition rule with dependent sources, the full MOSFET characteristics, the SCS model, the saturation discipline, and the analytical and graphical analysis of the MOSFET amplifier.
- Lecture 9b transcript and slides, "Large signal analysis": the two-step large-signal analysis, the valid input and output ranges, the transfer-function and load-line views, and the use of a DC offset with the triangle-wave demonstration.
- Demo 8 (demonstration notes), "MOSFET inverting amplifier transfer characteristic, large signal": the oscilloscope demonstration of the transfer curve with adjustable offset.
- Homework 5 (Spring 2007): Problem 5.1 (Thévenin equivalent with a dependent source, the idea behind Exercises 5 to 7) and Problem 5.2 (single-stage and two-stage amplifiers built on a voltage-controlled current source, adapted in Exercises 4 and 15).
- Chapters 2, 3 and 4 of this book for Thévenin's theorem, the static discipline and the S and SR models, and the load line and incremental analysis.
- Supplementary (beyond the course): the triode-region equation of the long-channel square-law model, the large-$KR_L$ bounds of Exercise 10, and the output-resistance and loading derivations of Section 5.5 are standard electronics results added by the author and marked as such in the text.
