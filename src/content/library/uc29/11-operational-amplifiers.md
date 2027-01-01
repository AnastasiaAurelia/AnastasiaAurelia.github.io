## 11.1 An amplifier you cannot trust, and a box you can

The MOSFET amplifier of Chapters 5 and 6 does the one job an amplifier must do: a small change at the input produces a large change at the output. It also has a defect that every transistor amplifier shares. Its gain depends on the transistor's transconductance, on the bias point, on the temperature and on the particular device that came out of the factory. If you build ten of them, you get ten different gains. If you warm one of them, its gain drifts. A circuit designer who wants an amplifier with a gain of exactly 10 cannot get it by trimming a transistor.

This chapter solves that problem in two moves, and both are worth more than the circuits they produce.

The first move is an **abstraction**, the same kind of move that gave us the lumped circuit abstraction in Chapter 1 and the digital abstraction in Chapter 3. We take an amplifier with a very large gain, put a box around it, hide everything inside, and keep only a few properties that we promise will hold. The box is the **operational amplifier**, or **op amp**. Lecture 19 compares it to a library routine: you call `printf` without reading its implementation, and you use an op amp without analysing the transistors in it.

The second move is **negative feedback**: we send a fraction of the output back to the input in a way that makes the circuit fight any change in the output. Feedback lets us build a circuit whose gain depends almost only on the values of two resistors, and almost not at all on the gain of the amplifier inside the box. A component with a skittish gain of about a million becomes a part of a circuit with a gain of exactly 10.

The plan of the chapter follows Lectures 19 and 20 of 6.002. We define the ideal op amp (Section 11.2) and test it in the simplest feedback circuit by brute force (11.3). We then see why feedback works (11.4) and turn the explanation into a fast analysis method (11.5). The method is used on the inverting amplifier (11.6), on circuits with several inputs (11.7), on an integrator and a differentiator (11.8 and 11.9), and on a current source and a logarithmic amplifier (11.10).

## 11.2 The ideal op amp

### From a three-port amplifier to a box

Look again at the MOSFET amplifier: a supply $V_S$, a resistor, a MOSFET, an input voltage $v_I$ and an output voltage $v_O$. Lecture 19 observes that the circuit has three ports. The **input port** (the control port) is where $v_I$ is applied. The **output port** is the drain terminal and ground. The **power port** is where the supply $V_S$ connects. We can draw a box around these six terminals, expose them, and describe the box by what happens at its ports, exactly as a software procedure is described by its declaration rather than its body. For many purposes we drop the power port from the drawing and keep only $v_I$ and $v_O$ against a shared ground.

The op amp follows the same pattern but has a **differential input**: two input terminals instead of one input and ground. The power port is connected to a positive supply $+V_S$ and a negative supply $-V_S$ of equal magnitude, and the ground node sits between them. In the circuit symbol, a triangle pointing towards the output, the supply connections are not drawn. Lecture 19 warns that this confused its lecturer at first: where does the output power come from? From the supplies that are always there, hidden under the abstraction.

<!-- visual:f11-1 -->

The figure shows the symbol on the left and its circuit model on the right. Notice the three terminals that matter for analysis (two inputs and one output, all measured against ground), and notice that the supply pins are absent from the symbol and from the model.

### Notation

- The two input terminals are the **non-inverting input**, whose voltage is written $v_+$ (read "v plus"), and the **inverting input**, whose voltage is $v_-$ ("v minus"). Both are node voltages measured against ground.
- The currents flowing *into* the two input terminals are $i_+$ and $i_-$.
- The **differential input voltage** is $v = v_+ - v_-$. This is the only quantity the op amp amplifies. The word "differential" means that a voltage common to both inputs, say 3 V on each, produces no output in the ideal model, because $v = 0$.
- The output voltage is $v_O$, measured from the output terminal to ground.
- $A$ is the voltage gain of the amplifier itself, with no feedback around it. It is called the **open-loop gain**.
- $\pm V_S$ are the supply voltages, for example $\pm 12$ V.

### Definition: the ideal op amp

The **ideal op amp** is a circuit element with three properties, together with the model of Figure f11-1:

$$
i_+ = 0, \qquad i_- = 0, \qquad v_O = A\,(v_+ - v_-), \qquad A \to \infty .
$$

In words, the input terminals draw no current (infinite input resistance), and the output behaves as a voltage-controlled voltage source of value $A v$ (zero output resistance, so that the output holds its voltage whatever load is connected). Typical real values of $A$ are $10^5$ to $10^6$; the lecture quotes "a hundred thousand or a million".

The model is exactly the dependent source of Chapter 5, now used as a building block rather than as a piece of a transistor model. Because the output has zero resistance, the output stage is a Thévenin source with no series resistance: no load can pull its voltage down. Because the inputs are open circuits, the op amp can be attached to a node without disturbing it, a point we shall use repeatedly.

> **Key idea: what the abstraction promises**
>
> Three promises: no current into either input, an output that behaves as a voltage source of value $A(v_+ - v_-)$, and an enormous $A$. Nothing else about the inside of the box is guaranteed, and nothing else is needed.

### The transfer characteristic and the rails

A source of voltage $A v$ cannot exceed the supplies that power it. The output stops at roughly $+V_S$ and $-V_S$, called the **rails**. The lecture demonstrates this on an oscilloscope: as $v$ is increased through a few tens of microvolts, the output rises almost vertically, then flattens at the supply voltage. The lecturer calls that flat part hitting the rails (the "thunk region", to avoid confusion with MOSFET saturation, which is a different thing). The output $v_O$ against $v$ therefore has three parts:

$$
v_O = \begin{cases} +V_S & \text{if } A v \ge V_S \quad\text{(positive saturation)},\\ A v & \text{if } |A v| < V_S \quad\text{(active region)},\\ -V_S & \text{if } A v \le -V_S \quad\text{(negative saturation)}.\end{cases}
$$

The active region is where the gain is seen, and it is the only region in which we want to operate the op amp in this chapter. Its width is tiny. The output reaches the rail when $|v| = V_S/A$.

> **Worked example 11.1: how narrow is the active region?**
>
> Take $A = 10^6$ and $V_S = 12$ V. The output reaches the rail when $|v| = 12/10^6 = 12\ \mu$V. So the active region is the interval $-12\ \mu\text{V} < v < 12\ \mu\text{V}$, about the size of the noise voltage on a poorly shielded wire.
>
> Sanity check inside the region: $v = 1\ \mu$V gives $v_O = 10^6 \times 10^{-6}$ V $= 1$ V, which matches the lecture's remark that one microvolt in gives one volt out. For $v = 50\ \mu$V the formula would give 50 V, which the 12 V supply cannot provide, so $v_O = 12$ V.
>
> Used with no feedback, the op amp is therefore a **comparator**: for almost every input it is at one rail or the other, depending on the sign of $v_+ - v_-$. That is the subject of Chapter 12. For amplification, the op amp must be wrapped in feedback, so that the circuit itself keeps $v$ inside the 24 microvolt window.

### Why the gain cannot be trusted

The lecture heats the op amp with a heat gun while the transfer curve is displayed. The curve changes: its slope $A$ changes and the curve no longer passes exactly through the origin, so that zero input does not quite give zero output. The lecturer's remarks are that $A$ is large but not reliable: it might be $10^6$ on one day, $2\times10^6$ on another and $0.5\times10^6$ on a third. The same holds from one individual device to the next. The figure below shows what this looks like: the open-loop transfer curve for three values of $A$, and (right) the closed-loop curve we are about to build.

<!-- visual:f11-2 -->

On the left, notice that a factor of four between the smallest and largest $A$ moves the steep line so that its edges sit at different microvolts, though all three reach the same rails. On the right, which shows the circuit of the next section drawn on an input scale of volts rather than microvolts, the three curves lie on top of each other. Why that happens is the subject of the next three sections.

> **Warning: what the model leaves out**
>
> The ideal op amp has no offset (the output is exactly zero when $v$ is zero), unlimited speed, no limit on output current and an exactly linear active region. The heat-gun demonstration shows the offset and the drifting gain. Chapter 12 introduces the finite speed of a real op amp through a dynamic model. In this chapter we keep the output current modest and keep the output away from the rails, so that these effects can be neglected, except where we say so.

## 11.3 The non-inverting amplifier, the hard way

### The circuit

Lecture 19 builds its "Hello World" circuit. Apply $v_{IN}$ to the $v_+$ terminal. Connect a resistive divider from the output to ground and send its midpoint to the $v_-$ terminal. We name the resistors so that the formula comes out in the standard form: **$R_2$ is the resistor between the output and $v_-$** (the feedback resistor), and **$R_1$ is the resistor between $v_-$ and ground**. The lecture draws the same circuit with the two names exchanged, so its formula $(R_1 + R_2)/R_2$ becomes our $(R_1 + R_2)/R_1 = 1 + R_2/R_1$. Check which resistor is which before using any formula.

<!-- visual:f11-3 -->

The figure shows the circuit with the op amp replaced by its model. There are two unknown node voltages, $v_-$ and $v_O$. Lecture 19 insists that you should not freeze when a new circuit appears. The node method of Chapter 2 works on any circuit containing a dependent source, so apply it.

### Analysis with the finite-gain model

The model gives one equation:

$$
v_O = A\,(v_+ - v_-) .
$$

The input $v_+$ is connected directly to the source, so $v_+ = v_{IN}$. Because $i_- = 0$, no current leaves the divider at the $v_-$ node, so the divider carries the same current in $R_2$ and $R_1$ and the voltage at $v_-$ is the divider voltage:

$$
v_- = v_O\,\frac{R_1}{R_1 + R_2} .
$$

Define the **feedback fraction** $\beta = R_1/(R_1 + R_2)$, the fraction of the output that is returned to the input; it lies between 0 and 1. Substitute $v_+ = v_{IN}$ and $v_- = \beta v_O$ into the model equation and solve for $v_O$:

$$
\begin{aligned}
v_O &= A\,(v_{IN} - \beta v_O)\\
v_O + A\beta\, v_O &= A\, v_{IN}\\
v_O\,(1 + A\beta) &= A\, v_{IN}\\
v_O &= \frac{A}{1 + A\beta}\; v_{IN} .
\end{aligned}
$$

This is exact for the finite-gain model. It is the "hard method" of the lecture, and it already contains the whole idea. If $A\beta$ is much larger than 1, the 1 in the denominator can be ignored and $A$ cancels:

$$
v_O \approx \frac{A}{A\beta}\, v_{IN} = \frac{1}{\beta}\, v_{IN} = \left(1 + \frac{R_2}{R_1}\right) v_{IN} .
$$

The last step uses $1/\beta = (R_1 + R_2)/R_1 = 1 + R_2/R_1$. Equivalently, the exact gain can be written as

$$
\frac{v_O}{v_{IN}} = \frac{1}{\beta}\cdot\frac{A\beta}{1 + A\beta} ,
$$

the ideal gain $1/\beta$ times a correction factor that approaches 1 as $A\beta \to \infty$. The quantity $A\beta$ is called the **loop gain**: go once around the loop (through the divider, which multiplies by $\beta$, then into the *inverting* input of the amplifier, which multiplies by $-A$) and a signal comes back multiplied by $-A\beta$. The minus sign is the "negative" of negative feedback; the loop gain is the size $A\beta$ of that factor.

> **Key idea: the non-inverting amplifier**
>
> For an ideal op amp with negative feedback through a divider, the non-inverting amplifier has gain
>
> $\frac{v_O}{v_{IN}} = 1 + \frac{R_2}{R_1}$
>
> which depends only on two resistors. "Non-inverting" means the sign is positive: $v_O$ has the same polarity as $v_{IN}$. The gain is never less than 1.

> **Worked example 11.2: the amplifier of gain 10, and the heat gun**
>
> Use the lecture's numbers: $A = 10^6$ and a divider with $R_2 = 9R_1$, so that $\beta = R_1/(10R_1) = 0.1$ and $A\beta = 10^5$. The exact gain is
>
> $\frac{10^6}{1 + 10^5} = 9.99990$
>
> and the approximation is 10: the error is about 10 parts per million. The loop gain 100 000 is large, as required.
>
> Now let the op amp be heated until $A$ is halved to $0.5\times10^6$, or doubled to $2\times10^6$. The gain becomes $5\times10^5/(1 + 5\times10^4) = 9.99980$ and $2\times10^6/(1 + 2\times10^5) = 9.99995$. A factor of four in $A$ has moved the closed-loop gain by 0.0015 percent. This is the behaviour seen on the oscilloscope: the slope-10 line did not move when the amplifier was heated.
>
> For $v_{IN} = 0.5$ V the output is $4.99995$ V, within 50 microvolts of the ideal 5 V.

We see two limits of the formula. As $R_2 \to 0$ (a wire) and $R_1 \to \infty$ (removed), $\beta \to 1$ and the gain tends to 1, giving the **voltage follower** of Section 11.5. And the gain can never be below 1: this circuit cannot attenuate, and it cannot invert. Section 11.6 builds an amplifier that does both.

## 11.4 Negative feedback: why the answer does not depend on A

The algebra shows that $A$ cancels. It does not tell you why. Lecture 19 calls the intuition "the third big aha moment" of the course, after small-signal analysis and the frequency domain, so we take it slowly.

### The tug of war

Use the lecture's numbers: $R_1 = R_2 = R$, so $\beta = 1/2$ and the ideal gain is 2. Let $v_{IN} = 5$ V. The ideal output is 10 V, the divider puts $v_- = 5$ V on the inverting input, and $v_+ - v_- = 0$.

Now suppose the amplifier, heated, "tries" to push the output up to 12 V. Then the divider sends $v_- = 6$ V to the inverting input, and the differential input is $5 - 6 = -1$ V. The op amp responds to a negative input difference by pulling its output *down*. Suppose it overshoots to 9 V. Then $v_- = 4.5$ V, the difference is $+0.5$ V, and the output is pushed up again. Each push is corrected by the circuit in the opposite direction, and the output is held at the one value where nothing is pushing: where $v_- = v_+$, that is, at 10 V. The lecturer compares the circuit to a nine-year-old who does the opposite of whatever he is told, a useful kind of behaviour in an amplifier.

The number sequence 12, 9, ... is a story, not a time-domain calculation. The ideal model has no time in it, and a real op amp moves at a finite speed, which is the content of Chapter 12. What the story captures is the *sign* of the correction. A static calculation of the same fact follows.

### The loop equation

Write the circuit as a loop. The amplifier computes $v_O = A\,(v_{IN} - v_-)$, and the divider computes $v_- = \beta v_O$. Suppose $v_O$ is too large by a small amount $\delta$ compared with the solution $v_O^\ast$ of the loop equation. Then $v_-$ is too large by $\beta\delta$, and the amplifier output should be too small by $A\beta\delta$ relative to the solution. A disturbance $\delta$ is therefore returned as the opposite disturbance $-A\beta\delta$: this is why the feedback is called **negative**, and why the solution is stable in the sense that deviations are opposed.

The same bookkeeping measures how far the output is from the ideal value $v_{IN}/\beta$. Write the output as $v_O = v_{IN}/\beta + e$, where $e$ is the error. The differential input is then $v_{IN} - \beta v_O = -\beta e$: only the error reaches the amplifier, and with the opposite sign. The amplifier equation $v_O = A(-\beta e)$ gives

$$
\frac{v_{IN}}{\beta} + e = -A\beta\, e
\qquad\Longrightarrow\qquad
e = -\frac{1}{1 + A\beta}\cdot\frac{v_{IN}}{\beta} .
$$

So the output is smaller in magnitude than the ideal value by the fraction $1/(1 + A\beta)$, which is about $10^{-5}$ when $A\beta = 10^5$. This agrees with the exact gain of Section 11.3. The loop gain does not make the error zero. It makes the error small, and the larger $A\beta$ is, the smaller the error.

> **Key idea: negative feedback**
>
> **Negative feedback** means returning a fraction of the output to the *inverting* input. Any change of the output is converted into a change of the differential input with the opposite sign, which the amplifier magnifies by $A$ and applies against the change. When the loop gain is huge, the output settles at the value for which the differential input is nearly zero, and that value is set by the feedback network, not by $A$.

### The brakes analogy and where it breaks

Lecture 19 relates this to an antilock braking system. A controller watches one bit of information: is the wheel turning? If yes, apply the brakes harder; if no, release them. The wheel is held near the edge of locking, even though the brakes themselves are extremely powerful and "high-strung". A wheel that stops is a deviation, and the controller reacts against it.

The analogy is good for the sign: an excess in one direction is answered by action in the other direction, with a powerful actuator. It fails in three ways. The brake controller responds to a yes/no signal in discrete steps, with an audible buzz, while the op amp responds to a continuous signal and settles smoothly. A braking system can be seriously late, and the delay is the whole difficulty; the ideal op amp has no delay at all. And the brake has no equivalent of the divider: an op amp circuit does not merely hold something steady, it holds the output at a *chosen multiple* of the input.

### Positive feedback is the opposite

If the divider were connected to $v_+$ instead, with $v_{IN}$ at $v_-$, a disturbance $\delta$ in $v_O$ would come back as $+A\beta\delta$: the same sign as the disturbance, and much larger. The output runs away until it hits a rail. The loop equation becomes $v_O = A(\beta v_O - v_{IN})$. Algebraically it still has a solution, $v_O = A v_{IN}/(A\beta - 1) \approx v_{IN}/\beta$, but the circuit cannot stay there: the slightest disturbance is amplified away from it. Such a balance point is called an **unstable equilibrium**, like a pencil standing on its tip. The static model cannot tell a stable equilibrium from an unstable one, because it has no time in it. The sign argument does tell them apart, and Chapter 12 makes it precise with a dynamic model. Positive feedback is useful too (it makes comparators with memory, and oscillators), but it is not an amplifier. It is the first topic of Chapter 12.

> **Warning: negative feedback is a property of the connection**
>
> Whether a circuit has negative feedback depends on which input receives the fraction of the output. The two terminals are not interchangeable. Draw $v_+$ above $v_-$ every time, and always check where the feedback resistor goes.

## 11.5 The shortcut: the virtual short method

### The real problem

The brute-force method of Section 11.3 requires drawing the model, writing two or three node equations, solving, then letting $A \to \infty$. It works every time, but the later circuits of this chapter have several resistors, and we would like to read the answer off the diagram. Lecture 20 gives a method that, in the lecturer's words, has no formal name; the course calls it the "$v_+$ more or less equal to $v_-$" method, and elsewhere it is called the **virtual short** or **virtual ground** method.

### The derivation

Suppose the op amp has negative feedback, and suppose it is in its active region ($|v_O| < V_S$). The model says $v_+ - v_- = v_O/A$. For a finite output, as $A \to \infty$ the difference tends to zero:

$$
v_+ - v_- = \frac{v_O}{A} \;\longrightarrow\; 0 , \qquad\text{so}\qquad v_+ \approx v_- .
$$

The lecture gives a numerical sanity check. If the output is 6 V and the gain is $10^6$, the differential input needed to sustain it is $6/10^6 = 6\ \mu$V, which is so small compared with the volts on the surrounding nodes that we can treat $v_+$ and $v_-$ as equal. The slides state the same result for the non-inverting amplifier: $v_+ - v_- = v_O/A \approx \left(\frac{R_1 + R_2}{R_1}\right)\frac{v_{IN}}{A}$ in our notation (using the ideal output), which tends to zero. The exact value, from Section 11.3, is $v_{IN}/(1 + A\beta)$.

The second property needed is $i_+ = i_- = 0$, which is already in the definition of the ideal op amp.

> **Key idea: the two rules for an op amp with negative feedback in its active region**
>
> 1. $v_+ \approx v_-$ (the "virtual short": the voltages are equal although no wire joins the terminals).
> 2. $i_+ = i_- = 0$ (no current enters either input).
>
> Rule 2 is part of the definition of the ideal op amp, so it holds always. Rule 1 holds only if the feedback is negative *and* the output is inside the rails. If either condition fails, rule 1 is false, and you must go back to the model $v_O = A(v_+ - v_-)$ with saturation.

### Why is it legal to assume the answer?

The method assumes the result of the analysis before starting it. Lecture 20 calls this "inverted logic": we know that negative feedback will force $v_-$ to follow $v_+$, so we begin by assuming it, and then use KCL and KVL, which "come straight from nature", to calculate everything else. The risk is that the assumption could be false, and a circuit analysed this way would give a number even when the op amp has actually hit a rail. So the procedure has a last step: check that the computed $v_O$ lies between $-V_S$ and $+V_S$. If it does not, the output is saturated at the rail, rule 1 does not hold, and the computed value is wrong.

### The procedure

1. Check that there is a path from the output to the inverting input (negative feedback), that there is no feedback path to the non-inverting input (in this chapter there never is, but Chapter 12 has circuits with both), and that nothing forces the output to a rail.
2. Write down $v_+$ from the circuit (a source, a divider, or ground). Set $v_- = v_+$.
3. Using $v_-$ and $i_- = 0$, find the currents in the resistors attached to the inverting node: they all pass through the node, and none enters the op amp.
4. Find $v_O$ from KVL along the feedback path, being careful with signs.
5. Check that $|v_O| < V_S$.

> **Worked example 11.3: the non-inverting amplifier by inspection**
>
> The circuit of Section 11.3. By rule 1, $v_- = v_+ = v_{IN}$. The resistor $R_1$ is connected from $v_-$ to ground, so its current is $v_{IN}/R_1$ (downwards). By rule 2, no current enters the op amp at $v_-$, so the same current flows in $R_2$, from the output down to $v_-$. The voltage across $R_2$ is $R_2 v_{IN}/R_1$, so
>
> $v_O = v_- + R_2 \frac{v_{IN}}{R_1} = v_{IN}\left(1 + \frac{R_2}{R_1}\right)$
>
> Three lines instead of a page, and the same answer as Section 11.3. With $R_1 = 1$ kΩ, $R_2 = 9$ kΩ and $v_{IN} = 0.5$ V: the current in $R_1$ is $0.5$ mA, the drop across $R_2$ is $4.5$ V, and $v_O = 0.5 + 4.5 = 5$ V. The check against the rails passes for $\pm 12$ V, since $5 < 12$. For $v_{IN} = 1.5$ V the same formula would give 15 V, which exceeds the supply, so the output sits at the rail at 12 V and rule 1 is false (rule 2 still holds): then $v_- = 12/10 = 1.2$ V while $v_+ = 1.5$ V, a difference of 0.3 V that no feedback is correcting.

### The voltage follower

Now take $R_2 = 0$ (a wire from the output to $v_-$) and leave out $R_1$. Rule 1 gives $v_O = v_- = v_+ = v_{IN}$. This is the **voltage follower** or **buffer** of the slides (their gain formula with $R_1 = 0$ and $R_2 = \infty$ in the lecture's labelling). It has voltage gain 1, input resistance infinity, output resistance zero, current gain infinity and power gain infinity. Why build an amplifier whose gain is 1? Because of loading.

> **Worked example 11.4: a buffer removes the loading problem**
>
> A sensor behaves as a 5 V Thévenin source with a 20 kΩ source resistance. It must drive a 5 kΩ load.
>
> Connected directly, the divider gives $v = 5 \times 5/(20 + 5) = 1$ V at the load, and the load receives $1^2/5000 = 0.2$ mW.
>
> Through a voltage follower, the op amp input draws no current, so there is no drop across the 20 kΩ, and $v_+ = 5$ V. The output is $5$ V whatever the load, and the load receives $5^2/5000 = 5$ mW. The 25-fold increase in power comes from the supplies, and so does the "power gain of infinity" of the slides: the signal source supplies zero power.
>
> The follower is the analog counterpart of the digital buffer of Chapter 3, and the same reasoning that makes the source follower of Chapter 5 useful applies: isolate the source from the load.

### Virtual ground

If the non-inverting input is connected to ground, the rules give $v_- \approx 0$ while no wire connects the inverting input to ground. A node held at zero volts by feedback is called a **virtual ground**. Lecture 20 returns to this idea for the integrator and differentiator. The important caution is this: the virtual ground has the voltage of ground but not its freedom to sink current. Current can flow into the inverting input node from the outside, but all of it must continue into the feedback path, because the op amp itself takes none.


## 11.6 The inverting amplifier

### A second pattern

Lecture 20 turns the circuit around. Ground the non-inverting input, send the input voltage $v_{IN}$ through a resistor $R_1$ to the inverting input, and connect a feedback resistor $R_2$ from the output to the inverting input. The lecture calls this an **inverting connection** (and the circuit of Section 11.3 a non-inverting connection) and tells you to "imprint" the pattern, since it saves minutes in every problem in which it appears.

<!-- visual:f11-4 -->

The figure shows the circuit with the voltages and currents of the analysis below. Follow the single current $i$ from the input source through $R_1$, through the inverting node, through $R_2$ to the output; notice that nothing branches off into the op amp.

### Analysis by the virtual short

By rule 1, $v_- = v_+ = 0$, since $v_+$ is grounded. So the node at the bottom of $R_1$ is a virtual ground, and the current in $R_1$ is determined by the input source alone:

$$
i = \frac{v_{IN} - 0}{R_1} = \frac{v_{IN}}{R_1} .
$$

By rule 2, none of this current enters the op amp. By KCL at the inverting node, all of it passes through $R_2$ from left to right and arrives at the output terminal. The voltage drop across $R_2$ in the direction of $i$ is $iR_2$, and the output is the voltage of the virtual ground minus that drop:

$$
v_O = 0 - iR_2 = -\frac{R_2}{R_1}\, v_{IN} .
$$

> **Key idea: the inverting amplifier**
>
> $\frac{v_O}{v_{IN}} = -\frac{R_2}{R_1}, \qquad R_{in} = R_1$
>
> The gain can be anything: greater than 1, less than 1, or exactly $-1$.

**The sign is the classic trap.** Lecture 20 repeats the warning several times: the output is related to the *negative* of the voltage across the feedback resistor, because the output sits at the far end of $R_2$ from a node at 0 V. The lecturer loses a minus sign on the blackboard in the integrator derivation and is promptly corrected by a student. When you compute $v_O = -iR_2$, remember that current flows through a resistor from the higher voltage to the lower one. For positive $v_{IN}$ the current $i$ flows through $R_2$ from the virtual ground towards the output, so the output must be *below* 0 V, by $iR_2$. For positive $v_{IN}$, the output is negative.

### The input resistance

The source $v_{IN}$ sees a resistor $R_1$ whose far end is at 0 V, so the current drawn from the source is $v_{IN}/R_1$ and the input resistance is $R_{in} = R_1$. This is a difference from the non-inverting amplifier, whose input resistance is infinite because $v_+$ is an op-amp input. The inverting amplifier loads its source: if the source has an internal (Thévenin) resistance $R_s$, then $R_s$ and $R_1$ are in series, and the gain from the source's open-circuit voltage $v_s$ becomes $-R_2/(R_1 + R_s)$.

> **Worked example 11.5: inverting amplifier driven by a real source**
>
> A microphone is modelled as a source of open-circuit voltage $v_s = 0.3$ V with $R_s = 1$ kΩ. The amplifier has $R_1 = 5$ kΩ and $R_2 = 40$ kΩ.
>
> With an ideal source the gain would be $-40/5 = -8$. With the source resistance in series, the total input resistor is $5 + 1 = 6$ kΩ, the current is $0.3/6000 = 50\ \mu$A, and $v_O = -50\ \mu\text{A} \times 40\ \text{k}\Omega = -2.0$ V. That is $-8 \times 0.3 \times 5/6 = -2.0$ V, as the divider formula says. The virtual ground is at 0 V, so the full 0.3 V is across the 6 kΩ.
>
> How large can the input go? $|v_O| < 12$ V requires $|v_s| < 12 \times 6/40 = 1.8$ V. Beyond that the output hits the rail and rule 1 stops applying.

### Finite gain: the exact result

For the finite-gain model, with $v_+ = 0$, $v_- = -v_O/A$. KCL at the inverting node (no current into the op amp) says the current in $R_1$ equals the current in $R_2$:

$$
\frac{v_{IN} - v_-}{R_1} = \frac{v_- - v_O}{R_2} .
$$

Substitute $v_- = -v_O/A$:

$$
\frac{v_{IN} + v_O/A}{R_1} = \frac{-v_O/A - v_O}{R_2} .
$$

Collect the $v_O$ terms on one side and multiply through by $R_2$:

$$
\frac{R_2}{R_1}\,v_{IN} = -v_O\left(1 + \frac{1}{A} + \frac{R_2}{A R_1}\right) .
$$

Therefore

$$
\frac{v_O}{v_{IN}} = -\frac{R_2}{R_1}\cdot\frac{1}{1 + \dfrac{1 + R_2/R_1}{A}} .
$$

The correction factor tends to 1 as $A \to \infty$, and note that the quantity $(1 + R_2/R_1)/A$ is $1/(A\beta)$ with the same $\beta = R_1/(R_1 + R_2)$ as before. Numerically, for $R_2/R_1 = 10$ and $A = 10^6$ the gain is $-10/(1 + 11\times10^{-6}) = -9.99989$. The feedback fraction is the same, and so is the loop gain: both amplifiers get their accuracy from the same large quantity $A\beta$.

### Explore: how much does the gain depend on A?

The interactive below uses the exact finite-gain formulas for both connections. Start with the defaults, then reduce $A$ by factors of ten and watch the output, the differential input $v_+ - v_-$ and the error relative to the ideal gain. With the defaults the error is $-10$ ppm, visible only in the fifth decimal of the gain. It grows tenfold for every tenfold fall in $A$, and $A$ must fall to about ten thousand before the error reaches 0.1 percent, and to about a thousand before it reaches 1 percent. Notice also that raising $R_2/R_1$ (and lowering $\beta$) makes the circuit more sensitive to $A$: the price of a larger gain is a smaller loop gain.

<!-- visual:i11-1 -->

## 11.7 Multiple inputs: superposition, the subtractor and the summer

### Superposition applies

An op amp in its active region is a linear circuit: the dependent source is linear, the resistors are linear, and the rules of Section 11.5 are linear. Lecture 20 reminds you what to do when you see a linear circuit and two or three sources: think superposition (Chapter 2). Turn on one source at a time, with the others set to zero (voltage sources become wires to ground), find the output for each, and add them.

### The subtractor

Lecture 20 analyses the following circuit twice. A voltage $v_1$ feeds the non-inverting input through a resistor $R_1$, with a resistor $R_2$ from that input to ground. A voltage $v_2$ feeds the inverting input through a second resistor $R_1$, and a second resistor $R_2$ connects the output to the inverting input. The four resistors match in pairs.

**By the virtual short.** The input to the non-inverting terminal is a divider (no current enters the terminal):

$$
v_+ = v_1\,\frac{R_2}{R_1 + R_2} , \qquad v_- = v_+ .
$$

The current from $v_2$ towards the inverting node is $i = (v_2 - v_-)/R_1$, and all of it goes through the feedback $R_2$ towards the output. The output is $v_-$ minus the drop $iR_2$:

$$
v_O = v_- - \frac{R_2}{R_1}\,(v_2 - v_-) = v_-\left(1 + \frac{R_2}{R_1}\right) - \frac{R_2}{R_1}\,v_2 .
$$

Insert $v_-$ and use $\left(1 + \frac{R_2}{R_1}\right) = \frac{R_1 + R_2}{R_1}$:

$$
v_O = v_1\,\frac{R_2}{R_1 + R_2}\cdot\frac{R_1 + R_2}{R_1} - \frac{R_2}{R_1}\,v_2 = \frac{R_2}{R_1}\,(v_1 - v_2) .
$$

**By superposition.** Set $v_1 = 0$: the non-inverting input is connected to ground through $R_1$ and through $R_2$, which carry no current because $i_+ = 0$, so $v_+ = 0$ and the circuit is the inverting amplifier of Section 11.6, with output $-\frac{R_2}{R_1}v_2$. Set $v_2 = 0$: the resistor $R_1$ at the inverting side now goes to ground, so the circuit is a non-inverting amplifier with input $v_+ = v_1 R_2/(R_1 + R_2)$ and gain $1 + R_2/R_1$. Its output is

$$
v_1\,\frac{R_2}{R_1 + R_2}\cdot\frac{R_1 + R_2}{R_1} = \frac{R_2}{R_1}\,v_1 .
$$

Adding the two gives $\frac{R_2}{R_1}(v_1 - v_2)$, the same result by a different route. Agreement between two methods is the best check available.

> **Key idea: the subtractor**
>
> With matched resistor pairs the output is $\frac{R_2}{R_1}(v_1 - v_2)$: the amplified *difference*, as the name "differential" suggests. A signal common to both inputs cancels.

> **Worked example 11.6: a subtractor with real numbers**
>
> Let $R_1 = 10$ kΩ, $R_2 = 100$ kΩ, $v_1 = 1.25$ V, $v_2 = 1.10$ V. Gain $R_2/R_1 = 10$ and $v_O = 10 \times 0.15 = 1.5$ V.
>
> Intermediate values, as a check: $v_+ = 1.25 \times 100/110 = 1.1364$ V, so $v_- = 1.1364$ V. The current from $v_2$ is $(1.10 - 1.1364)/10\ \text{k}\Omega = -3.636\ \mu$A (flowing back towards $v_2$). The drop across $R_2$ is $-0.3636$ V, and $v_O = 1.1364 + 0.3636 = 1.5$ V.
>
> If both inputs are raised by the same 3 V, so that $v_1 = 4.25$ V and $v_2 = 4.10$ V, the output is unchanged at 1.5 V. This is the property used to read a small signal riding on a large common voltage.

Lecture 20 asks you to remember the two patterns that came out of this analysis: the inverting connection gives $-\frac{R_2}{R_1}v_{in}$, and the non-inverting connection gives $\left(1 + \frac{R_2}{R_1}\right)v_{in}$. The subtractor is just their sum.

### The summing amplifier

The same idea with several inputs on the *inverting* side gives an adder. Connect inputs $v_1, v_2, \dots, v_n$ through resistors $R_1, \dots, R_n$ to the inverting node, ground the non-inverting input and put a feedback resistor $R_f$ from the output to the inverting node. The inverting node is a virtual ground, so each input drives its own current $v_k/R_k$ regardless of the others, and the currents add at the node. By rule 2 the sum flows through $R_f$:

$$
v_O = -R_f \sum_{k=1}^{n}\frac{v_k}{R_k} .
$$

A virtual ground is what makes the sources independent: each resistor sees a node at 0 V and cannot tell whether the other sources are connected. This is superposition in its simplest form, and the lecture's Demo 24 includes an inverting adder (the lecture notes say it was not shown in class). If all resistors are equal to $R$, then $v_O = -(v_1 + v_2 + \dots + v_n)$, an adder with a sign change.

> **Worked example 11.7: a binary-weighted converter**
>
> Lecture 20 mentions that Lab 4 builds a digital-to-analog converter around an op amp. The following is our own simple version of the idea (beyond the course, as to the exact values). Four bits $b_3, b_2, b_1, b_0$, each 0 or 1, are applied as logic voltages $5b_3, 5b_2, 5b_1, 5b_0$ volts (so each input is either 0 V or 5 V). The four inputs are connected through resistors 10 kΩ, 20 kΩ, 40 kΩ and 80 kΩ to a virtual ground, with $R_f = 10$ kΩ. Then
>
> $v_O = -10\,\text{k}\Omega\left(\frac{5 b_3}{10\,\text{k}\Omega} + \frac{5 b_2}{20\,\text{k}\Omega} + \frac{5 b_1}{40\,\text{k}\Omega} + \frac{5 b_0}{80\,\text{k}\Omega}\right) = -5\left(b_3 + \frac{b_2}{2} + \frac{b_1}{4} + \frac{b_0}{8}\right)$
>
> For the code $1011$, $v_O = -5(1 + 0 + 0.25 + 0.125) = -6.875$ V. The output is $-5/8 = -0.625$ V times the number that the four bits represent (11), and one step of the least significant bit is $0.625$ V. The weights are in the ratios 8:4:2:1 because the resistors are in the ratios 1:2:4:8. Chapter 12 returns to converters.

## 11.8 The integrator

### The problem

Chapters 7 and 8 showed that a capacitor integrates a current. We want a *voltage-in, voltage-out* circuit: a box that is given $v_I(t)$ and returns $v_O(t) \propto \int v_I\,dt$. The method taught in Lecture 20 is a design method, so we follow its steps, including a false start.

### The design, step by step

**Step 1: a capacitor integrates a current.** For a capacitor $C$ with current $i$ and voltage $v_C$ we have $i = C\,dv_C/dt$, so $v_C(t) = v_C(0) + \frac{1}{C}\int_0^t i\,dt'$. If we could produce a current proportional to $v_I$ and pump it through a capacitor, we would be done.

**Step 2: the false start.** A resistor in series with the input, followed by a capacitor to ground, gives a current $i = (v_I - v_C)/R$, not $v_I/R$: the current depends on the capacitor voltage as well. The equation of this RC circuit is $RC\,dv_C/dt + v_C = v_I$. If $v_C$ is negligible compared with $v_I$ then $RC\,dv_C/dt \approx v_I$, so $v_C \approx \frac{1}{RC}\int v_I\,dt$. This works only for a huge time constant, so that $v_C$ stays small, and then the output is tiny. Lecture 20 calls this a wild goose chase and abandons it.

**Step 3: the virtual ground.** The failure is that the lower end of the resistor is not held at 0 V. The inverting amplifier of Section 11.6 solves exactly that: its inverting node is a virtual ground, and the current in $R$ is $v_I/R$ regardless of anything downstream. That current passes to the output side. Replace the feedback resistor by a capacitor $C$.

<!-- visual:f11-5 -->

The current $i = v_I/R$ flows through the capacitor from the virtual ground to the output. The capacitor voltage, with the plus plate at the virtual ground, is $v_C = v_- - v_O = -v_O$. So the output is the negative of the capacitor voltage, and the sign must not be lost:

$$
v_O(t) = v_O(0) - \frac{1}{C}\int_0^t \frac{v_I(t')}{R}\,dt' = v_O(0) - \frac{1}{RC}\int_0^t v_I(t')\,dt' .
$$

> **Key idea: the integrator**
>
> $v_O(t) = v_O(0) - \frac{1}{RC}\int_0^t v_I(t')\,dt'$
>
> The product $RC$ has units of seconds. The output is the running integral of the input, scaled by $1/RC$ and inverted. The capacitor "does not know" whether its far end is at ground or at a virtual ground.

The lecture's demonstration feeds a square wave to the integrator, and the output is a triangular wave: a constant input gives a constant current, hence a linearly changing capacitor voltage.

> **Worked example 11.8: a square wave becomes a triangle**
>
> Take $R = 10$ kΩ and $C = 10$ nF, so $RC = 10^4 \times 10^{-8} = 10^{-4}$ s $= 100\ \mu$s. The input is a square wave of $\pm 1$ V at 1 kHz, so each half-period is 0.5 ms. During the half-period with $v_I = +1$ V,
>
> $\frac{dv_O}{dt} = -\frac{v_I}{RC} = -\frac{1}{10^{-4}} = -10^4\ \text{V/s} = -10\ \text{V/ms}$
>
> Over 0.5 ms the output falls by $5$ V, then rises by 5 V during the next half-period, and so on. The output is a triangle of 5 V peak-to-peak. If $v_O(0) = 0$ then it oscillates between 0 and $-5$ V. Both values are well inside the rails of $\pm12$ V.
>
> For a sinusoid $v_I = V\sin\omega t$ the integral is $\frac{V}{\omega}(1 - \cos\omega t)$ from zero, so the oscillating part of the output has amplitude $V/(\omega RC)$. At $f = 500$ Hz ($\omega = 1000\pi$ rad/s) with $RC = 1$ ms the amplitude gain is $1/\pi = 0.318$. The gain falls as $1/\omega$: an integrator attenuates fast signals and amplifies slow ones.

### Why a real integrator needs a resistor in parallel with the capacitor

The ideal integrator integrates *everything*, including a small constant voltage that the ideal model does not have but a real op amp does: the heat-gun demonstration showed an input offset. Demo 17 makes the point: without a resistor in parallel with the capacitor the integrator tends to one of the rails, "integrating even a small DC offset", and adding the shunt resistor makes it stable.

Model the offset as a small source $V_{os}$ in series with the non-inverting input, with $v_I = 0$. Then $v_- = V_{os}$. The current in $R$, towards the inverting node, is $i = (0 - V_{os})/R = -V_{os}/R$, and it all flows into the capacitor. Take the capacitor initially uncharged, $v_C(0) = 0$, so that the output starts at $v_O(0) = v_- - v_C(0) = V_{os}$. Then $v_C(t) = \frac{1}{C}\int_0^t i\,dt' = -\frac{V_{os}}{RC}\,t$ and

$$
v_O(t) = v_- - v_C(t) = V_{os} + \frac{V_{os}}{RC}\,t .
$$

The output ramps with slope $V_{os}/(RC)$ until it reaches a rail.

> **Worked example 11.9: drifting to the rail**
>
> Take $R = 10$ kΩ, $C = 10$ nF and an offset of 2 mV (the number is our own, chosen to be typical of a general-purpose op amp). The ramp rate is $V_{os}/(RC) = 2\times10^{-3}/10^{-4} = 20$ V/s. With the capacitor initially uncharged the output starts at $V_{os} = 2$ mV and reaches 12 V after $(12 - 0.002)/20 \approx 0.6$ s. A circuit that was supposed to give a clean triangle sits at the rail in less than a second.

Add a resistor $R_p$ in parallel with the capacitor. The current into the feedback network is now $v_I/R = -v_O/R_p - C\,dv_O/dt$ (with the virtual ground at 0 V), which rearranges to

$$
R_p C\,\frac{dv_O}{dt} + v_O = -\frac{R_p}{R}\,v_I .
$$

This is the first-order equation of Chapter 7, with time constant $R_pC$ and a DC gain of $-R_p/R$. For any input that changes appreciably within a time much shorter than $R_pC$ the term $R_pC\,dv_O/dt$ dominates and the circuit still integrates; for slow changes the output settles to $-(R_p/R)v_I$. The capacitor can no longer charge for ever. With the offset, the steady output is $V_{os}(1 + R_p/R)$ since the DC circuit is non-inverting for the offset: with $R_p = 1$ MΩ and $R = 10$ kΩ, that is $2\ \text{mV} \times 101 = 0.202$ V instead of a rail. The price: the circuit integrates only on time scales short compared with $R_pC = 10$ ms. This is also the simplest **op-amp filter**: a first-order low-pass filter with corner (angular) frequency $1/(R_pC)$ and DC gain $-R_p/R$. In the language of Chapter 10, the feedback resistor of the inverting amplifier is replaced by the impedance of $R_p$ in parallel with $C$, $Z_f = R_p/(1 + j\omega R_pC)$, and the gain $-Z_f/R$ becomes

$$
H(j\omega) = -\frac{R_p/R}{1 + j\omega R_p C} .
$$

At low frequency $|H| \to R_p/R$; well above the corner, $|H| \approx 1/(\omega RC)$, the integrator's gain. The course mentions op-amp filters only as the topic of a later lecture; second-order op-amp filters are not developed in this chapter.

## 11.9 The differentiator

### Swap the two components

For the differentiator the same two steps run in reverse, as Lecture 20 does: first find a current proportional to $dv_I/dt$, then convert the current into a voltage with a resistor. A voltage source $v_I$ across a capacitor $C$ produces $i = C\,dv_I/dt$, exactly the current we want. A resistor $R$ turns a current into a voltage by $v = iR$. The virtual ground makes both work together: put the capacitor at the input and the resistor in the feedback path.

By rule 1 the inverting node is at 0 V, so the capacitor voltage is $v_I - 0$ and the current through it is $i = C\,dv_I/dt$. By rule 2 that current goes through $R$ to the output, and the output is the virtual-ground voltage minus the drop:

$$
v_O = 0 - iR = -RC\,\frac{dv_I}{dt} .
$$

The lecturer's phrase for the capacitor in this circuit: it is "chugging along merrily thinking that it is connected to ground", while in fact it is connected to a virtual ground. The output is again the negative of a drop across the feedback element. Compare the two circuits: the integrator has $R$ at the input and $C$ in the feedback and gives $-\frac{1}{RC}\int v_I$; the differentiator swaps them and gives $-RC\,\frac{dv_I}{dt}$.

> **Key idea: the differentiator**
>
> $v_O(t) = -RC\,\frac{dv_I}{dt}$
>
> It is the integrator with $R$ and $C$ exchanged. A sinusoid of angular frequency $\omega$ is amplified by $\omega RC$: the higher the frequency, the larger the gain.

> **Worked example 11.10: ramps become steps**
>
> Let $R = 2$ kΩ, $C = 100$ nF, so $RC = 0.2$ ms. The input rises linearly from 0 to 3 V in 6 ms and then falls back to 0 in 2 ms.
>
> Rising: $dv_I/dt = 3/0.006 = 500$ V/s, so $v_O = -0.0002 \times 500 = -0.1$ V. Falling: $dv_I/dt = -3/0.002 = -1500$ V/s, so $v_O = +0.0002 \times 1500 = +0.3$ V. The output is a rectangular pulse train: $-0.1$ V for 6 ms, then $+0.3$ V for 2 ms. A triangle goes in, a square-ish wave comes out, which is the lecture's demonstration run in reverse.
>
> For a square-wave input the derivative is zero except at the edges, where the ideal differentiator would produce infinitely tall, infinitely narrow spikes; a real circuit produces finite spikes, negative on a rising edge and positive on a falling edge. This is the "huge negative spike and a positive spike" in the lecture.

### Limits of the differentiator

Because the gain $\omega RC$ grows without limit with frequency, any fast noise at the input is amplified more than the slow signal. A real op amp's finite speed (Chapter 12) limits the useful range. The demonstration notes say that the differentiator works over a large range of frequencies, and Demo 17A repeats the experiment with a plain RC network to show how much better the op-amp versions are: the passive RC circuit only integrates or differentiates approximately, as in step 2 above.

Now it is time to try the integrator and differentiator with different waveforms and with the real-world resistor.

<!-- visual:i11-2 -->

## 11.10 Two more circuits built from the same rules

### A voltage-controlled current source

The Fall 2000 final exam asks whether a circuit "very similar to the standard non-inverting op amp" acts as a current source for an external load $R_L$. As we read it, the load $R_L$ is connected between the output of the op amp and the inverting input node, and a resistor $R_2$ runs from that node to ground, so that the load is the feedback element. The non-inverting input is driven by $v_I$.

With the virtual-short rule, $v_- = v_I$. Since $v_-$ is the voltage across $R_2$, the current in $R_2$ is $v_I/R_2$. No current enters the op amp, so this is also the current $i_L$ in the load:

$$
i_L = \frac{v_I}{R_2} ,
$$

independent of $R_L$. The load current depends only on the input voltage and one resistor, however large or small the load, so long as the output stays inside the rails.

With the finite-gain model the same circuit gives $v_- = i_L R_2$, the output $v_O = A(v_I - i_L R_2)$, and KVL through the load and $R_2$: $v_O = i_L(R_L + R_2)$. Hence $i_L(R_L + R_2) = A v_I - A R_2 i_L$ and

$$
i_L = \frac{A\,v_I}{R_L + R_2 + A R_2} = \frac{v_I}{R_2}\cdot\frac{1}{1 + \dfrac{R_L + R_2}{A R_2}} .
$$

As $A \to \infty$ the dependence on $R_L$ disappears. For $v_I = 2$ V, $R_2 = 1$ kΩ and $A = 10^5$: for $R_L = 100\ \Omega$ the current is $1.99998$ mA, and for $R_L = 1$ kΩ it is $1.99996$ mA, against an ideal 2 mA. A tenfold change in the load changes the current by 0.0009 percent.

The second part of the exam question is to find the Thévenin resistance seen by the load. Set $v_I = 0$ and connect a test source across the load terminals, with current $i$ leaving the output terminal and returning through $R_2$. Then $v_- = iR_2$ and $v_O = -A i R_2$, and the test voltage is $v_{test} = v_O - v_- = -(A + 1) i R_2$. A Thévenin source with open-circuit voltage $V_{th}$ and resistance $R_{th}$ obeys $v_{test} = V_{th} - R_{th}\, i$, so $R_{th} = (A + 1)R_2$. With $A = 10^5$ and $R_2 = 1$ kΩ, $R_{th} \approx 100$ MΩ: an almost ideal current source, because its resistance is huge.

### A logarithmic amplifier (beyond the course, from an exam hint)

Fall 2000's final also puts nonlinear devices into op amp circuits, with ideal op amps in their active region and a device law $i_D = I e^{\alpha v_D}$. The idea is the same as in the integrator: replace the feedback element by one with a different current-voltage law. In the inverting connection, let the input resistor $R$ be fixed and replace the feedback resistor by the device, oriented so that the current $i = v_{IN}/R$ flows into it with $v_D = v_- - v_O = -v_O$. Then $v_{IN}/R = I e^{-\alpha v_O}$, and solving for $v_O$:

$$
v_O = -\frac{1}{\alpha}\,\ln\frac{v_{IN}}{R I} .
$$

The output is proportional to the logarithm of the input, valid for $v_{IN} > 0$ (the device law can only carry a positive current). For $\alpha = 40\ \text{V}^{-1}$, $I = 1$ nA and $R = 10$ kΩ: with $v_{IN} = 1$ V, $i = 100\ \mu$A and $v_O = -\ln(10^5)/40 = -0.2878$ V; with $v_{IN} = 0.1$ V, $v_O = -0.2303$ V. A tenfold change of the input changes the output by $\ln(10)/40 = 57.6$ mV. A circuit with such compressive behaviour is useful when a signal spans several decades.

### The family of circuits

These circuits share one structure: a pattern of two elements around a virtual ground. Put resistor $Z_1$ at the input and element $Z_2$ in the feedback and you get $v_O = -(Z_2/Z_1)\,v_{IN}$ for resistors; with $Z_1 = R$ and $Z_2$ a capacitor you get the integrator; swap them and you get the differentiator; put a nonlinear device in the feedback and you get a logarithm. The rules of Section 11.5 are used unchanged every time.

### Demonstrations

The three demonstrations in the course fit this chapter. Demo 24 shows an op amp with no feedback (the steep transfer curve with hysteresis, whose position changes with temperature when the amplifier is warmed or cooled), an inverting adder, and the non-inverting amplifier, which is "shown to have temperature immunity". Demo 17 shows the integrator and differentiator with a square wave and the shunt-resistor fix. Demo 17A repeats the experiment with a passive RC network to show what the op amp adds.

## 11.11 Exercises

1. **(Concept)** An op amp with $A = 2\times10^5$ runs from $\pm15$ V supplies, with no feedback. Find the range of $v = v_+ - v_-$ over which it is in its active region, and the output for $v = 40\ \mu$V, $v = 100\ \mu$V and $v = -100\ \mu$V.
2. **(Computation)** A non-inverting amplifier has $R_1 = 2$ kΩ (from $v_-$ to ground) and $R_2 = 18$ kΩ (from the output to $v_-$). For $v_{IN} = 0.4$ V find the gain, $v_O$, $v_-$, the current in $R_1$, and the largest $|v_{IN}|$ for which the supplies $\pm12$ V do not saturate the output.
3. **(Computation)** For the amplifier of Exercise 2, but with $A = 10^4$, compute the exact gain from the finite-gain formula and its relative error with respect to the ideal gain. What value of $A$ guarantees a relative error of at most $10^{-4}$?
4. **(Computation)** An inverting amplifier has $R_1 = 4$ kΩ and $R_2 = 24$ kΩ. (a) For $v_{IN} = -0.35$ V find $v_O$, the input resistance and the current drawn from the source. (b) The source in fact has a series resistance of 2 kΩ and open-circuit voltage $-0.35$ V; find the new $v_O$.
5. **(Derivation)** (a) For the voltage follower with the finite-gain model, show that $v_O = \dfrac{A}{1 + A}\,v_{IN}$ and evaluate the relative error for $A = 10^5$. (b) For the inverting amplifier with $R_2/R_1 = 20$ and $A = 10^5$, evaluate the exact gain from Section 11.6.
6. **(Application)** A source of 2 V with 10 kΩ internal resistance drives a 2.5 kΩ load. Find the load voltage and load power (a) directly and (b) through a voltage follower. How much power does the source deliver in each case?
7. **(Computation)** A summing amplifier has $R_f = 20$ kΩ and three inputs: $v_1 = 0.5$ V through 10 kΩ, $v_2 = -0.2$ V through 20 kΩ and $v_3 = 0.3$ V through 5 kΩ. Find $v_O$. What value of $v_3$ would make $v_O = 0$?
8. **(Computation)** A subtractor has $R_1 = 5$ kΩ and $R_2 = 20$ kΩ, $v_1 = 0.8$ V and $v_2 = 0.5$ V. Find $v_+$, $v_-$, the current in $R_1$ on the $v_2$ side, and $v_O$. Then raise both inputs by 2 V and find the new output.
9. **(Application)** A 3-bit binary-weighted converter has bits $b_2, b_1, b_0$, each 0 or 1, applied as voltages $5b_k$ (0 V or 5 V) and connected through 10 kΩ, 20 kΩ and 40 kΩ to the inverting node of an op amp whose non-inverting input is grounded, with $R_f = 5$ kΩ. Find $v_O$ as a formula in the bits, the output for $101$ and for $111$, and the step size of one least-significant bit.
10. **(Computation)** An integrator has $R = 20$ kΩ and $C = 50$ nF, with $v_O(0) = 0$. The input is $+2$ V for 3 ms, then $-1$ V for 4 ms, then 0 V for 5 ms. Find $v_O$ at the end of each interval. After how many milliseconds of a constant $+2$ V input would the output hit $-12$ V? For a sinusoidal input of amplitude 0.5 V at 500 Hz, what is the amplitude of the output?
11. **(Computation)** A differentiator has $R = 5$ kΩ and $C = 20$ nF. The input rises from 0 to 2 V in 4 ms, then falls from 2 V to $-1$ V in 1 ms. Find the output in each interval. Then find the output amplitude for a 1 V sinusoid at 2 kHz.
12. **(Application)** An integrator with $R = 100$ kΩ and $C = 1\ \mu$F has an input offset of 1 mV (modelled as in Section 11.8), with $v_I = 0$ and the capacitor initially uncharged. (a) How fast does the output drift, and how long to reach 10 V? (b) A resistor $R_p = 10$ MΩ is placed in parallel with the capacitor. Find the final output and the time constant.
13. **(Derivation)** Derive the differential equation of the integrator with a resistor $R_p$ in parallel with $C$. For $R = 10$ kΩ, $C = 10$ nF, $R_p = 1$ MΩ, $v_O(0) = 0$ and a step $v_I = 0.1$ V applied at $t = 0$, solve for $v_O(t)$ and compare with the ideal integrator at $t = 1$ ms and $t = 10$ ms.
14. **(Derivation)** In the current-source circuit of Section 11.10, with $v_I = 1.5$ V, $R_2 = 500\ \Omega$ and $A = 2\times10^5$: find $i_L$ for $R_L = 50\ \Omega$ and $R_L = 2$ kΩ from the finite-gain formula, the Thévenin resistance, and the largest $R_L$ for which an ideal op amp with $\pm12$ V supplies still behaves linearly.
15. **(Design)** Using ideal op amps and resistors, design a circuit with $v_O = 4v_1 + 2v_2$. Use no resistor larger than 20 kΩ. Check it for $v_1 = 0.5$ V, $v_2 = 1$ V, and explain why the two stages do not load each other.
16. **(Application)** For the logarithmic amplifier of Section 11.10 with $\alpha = 40\ \text{V}^{-1}$, $I = 2$ nA and $R = 20$ kΩ, find $v_O$ for $v_{IN} = 0.5$ V and $v_{IN} = 5$ V, and the $v_{IN}$ that produces $v_O = -0.30$ V.
17. **(Concept)** True or false, with a reason. (a) The rule $v_+ \approx v_-$ holds for an op amp used as a comparator. (b) A non-inverting amplifier with $R_2 = 4R_1$ and $\pm12$ V supplies, $v_{IN} = 3$ V: find $v_+ - v_-$ and say whether the rules hold. (c) If the feedback divider is moved from $v_-$ to $v_+$ and $v_{IN}$ is moved to $v_-$, the circuit is still an amplifier. (d) Both the inverting and the non-inverting amplifiers can have a gain of magnitude less than 1.

### Solutions

> **Solution 11.1**
>
> The output reaches a rail when $|v| = V_S/A = 15/(2\times10^5) = 75\ \mu$V, so the active region is $-75\ \mu\text{V} < v < 75\ \mu\text{V}$.
>
> For $v = 40\ \mu$V: $v_O = 2\times10^5 \times 40\times10^{-6} = 8$ V, inside the supplies. For $v = 100\ \mu$V the formula would give 20 V, beyond the supply, so $v_O = +15$ V. For $v = -100\ \mu$V, $v_O = -15$ V.

> **Solution 11.2**
>
> $\beta = 2/(2 + 18) = 0.1$, so the gain is $1 + 18/2 = 10$ and $v_O = 4$ V.
>
> By rule 1, $v_- = v_+ = 0.4$ V. The current in $R_1$ is $0.4/2000 = 0.2$ mA. This also flows in $R_2$, whose drop is $0.2\ \text{mA} \times 18\ \text{k}\Omega = 3.6$ V, so $v_O = 0.4 + 3.6 = 4$ V, which agrees.
>
> The output saturates when $10|v_{IN}| = 12$, so $|v_{IN}| < 1.2$ V.

> **Solution 11.3**
>
> The exact gain is $A/(1 + A\beta)$ with $A\beta = 10^4 \times 0.1 = 1000$: $10^4/1001 = 9.99001$. The relative error is $(10 - 9.99001)/10 = 9.99\times10^{-4}$, which equals $1/(1 + A\beta) = 1/1001$.
>
> For a relative error of at most $10^{-4}$ we need $1/(1 + A\beta) \le 10^{-4}$, that is $A\beta \ge 9999$, so $A \ge 9999/0.1 = 99\,990$. Thus $A \approx 10^5$ is enough.

> **Solution 11.4**
>
> (a) The gain is $-24/4 = -6$, so $v_O = -6 \times (-0.35) = +2.1$ V. The input resistance is $R_1 = 4$ kΩ, and the source current is $-0.35/4000 = -87.5\ \mu$A (it flows out of the op-amp side into the source, because the input is negative).
>
> (b) The total input resistance is $4 + 2 = 6$ kΩ, so the gain is $-24/6 = -4$ and $v_O = -4 \times (-0.35) = +1.4$ V. The source resistance, which is unimportant for a non-inverting amplifier, lowers the gain by a third here.

> **Solution 11.5**
>
> (a) With $v_- = v_O$ and $v_+ = v_{IN}$: $v_O = A(v_{IN} - v_O)$, so $v_O(1 + A) = A v_{IN}$ and $v_O = \frac{A}{1+A}v_{IN}$. The relative error is $1 - \frac{A}{1+A} = \frac{1}{1+A} = 1/100\,001 = 1.0\times10^{-5}$ for $A = 10^5$. (This is the general formula with $\beta = 1$.)
>
> (b) $-\dfrac{20}{1 + 21/10^5} = -\dfrac{20}{1.00021} = -19.9958$, about 0.02 percent below the ideal $-20$.

> **Solution 11.6**
>
> (a) Directly: the current is $2/(10 + 2.5)\ \text{k}\Omega = 0.16$ mA, the load voltage is $0.16\ \text{mA} \times 2.5\ \text{k}\Omega = 0.4$ V and the load power is $0.4^2/2500 = 64\ \mu$W. The source delivers $2 \times 0.16\ \text{mA} = 0.32$ mW.
>
> (b) Through a follower: no current is drawn from the source, so there is no drop in the 10 kΩ and $v_+ = 2$ V, $v_O = 2$ V. The load power is $2^2/2500 = 1.6$ mW, which is 25 times larger, and the source delivers zero power. The extra power comes from the op amp's supplies.

> **Solution 11.7**
>
> The currents into the virtual ground are $0.5/10\ \text{k}\Omega = 50\ \mu$A, $-0.2/20\ \text{k}\Omega = -10\ \mu$A and $0.3/5\ \text{k}\Omega = 60\ \mu$A. Their sum is $100\ \mu$A, so $v_O = -20\ \text{k}\Omega \times 100\ \mu\text{A} = -2.0$ V.
>
> For $v_O = 0$ the sum of the currents must be zero: $50 - 10 + v_3/5\ \text{k}\Omega = 0$ in microamperes, so $v_3/5\ \text{k}\Omega = -40\ \mu$A and $v_3 = -0.2$ V.

> **Solution 11.8**
>
> The gain is $R_2/R_1 = 4$, so $v_O = 4(0.8 - 0.5) = 1.2$ V.
>
> Intermediate values: $v_+ = 0.8 \times 20/25 = 0.64$ V and $v_- = 0.64$ V. The current from $v_2$ is $(0.5 - 0.64)/5\ \text{k}\Omega = -28\ \mu$A. The drop across $R_2$ is $-28\ \mu\text{A} \times 20\ \text{k}\Omega = -0.56$ V, so $v_O = 0.64 + 0.56 = 1.2$ V.
>
> Raising both inputs by 2 V leaves the difference at 0.3 V, so $v_O$ stays 1.2 V.

> **Solution 11.9**
>
> The inverting node is a virtual ground, so
>
> $v_O = -5\,\text{k}\Omega\left(\frac{5b_2}{10\,\text{k}\Omega} + \frac{5b_1}{20\,\text{k}\Omega} + \frac{5b_0}{40\,\text{k}\Omega}\right) = -2.5\left(b_2 + \frac{b_1}{2} + \frac{b_0}{4}\right)$
>
> with $b_k \in \{0, 1\}$. For $101$: $-2.5(1 + 0 + 0.25) = -3.125$ V. For $111$: $-2.5(1.75) = -4.375$ V. One step of the least-significant bit is $2.5/4 = 0.625$ V, and the codes 0 to 7 give $0$ to $-4.375$ V in steps of 0.625 V.

> **Solution 11.10**
>
> $RC = 20\ \text{k}\Omega \times 50\ \text{nF} = 1$ ms. The output changes by $-\frac{1}{RC}v_I\,\Delta t$ in each interval.
>
> $+2$ V for 3 ms: $\Delta v_O = -2 \times 3 = -6$ V, so $v_O = -6$ V. Then $-1$ V for 4 ms: $\Delta v_O = +1 \times 4 = +4$ V, so $v_O = -2$ V. Then 0 V for 5 ms: no change, so $v_O$ stays $-2$ V (the integrator "remembers" its state).
>
> At $+2$ V the output falls by 2 V per ms, so it reaches $-12$ V after 6 ms.
>
> For the sinusoid, the amplitude gain is $1/(\omega RC) = 1/(2\pi \times 500 \times 10^{-3}) = 0.318$, so the output amplitude is $0.5 \times 0.318 = 0.159$ V.

> **Solution 11.11**
>
> $RC = 5\ \text{k}\Omega \times 20\ \text{nF} = 0.1$ ms. The output is $-RC\,dv_I/dt$.
>
> Rising: $dv_I/dt = 2/0.004 = 500$ V/s, so $v_O = -10^{-4} \times 500 = -0.05$ V. Falling: $dv_I/dt = -3/0.001 = -3000$ V/s, so $v_O = +10^{-4} \times 3000 = +0.3$ V.
>
> Sinusoid: the gain is $\omega RC = 2\pi \times 2000 \times 10^{-4} = 1.257$, so the output amplitude is 1.257 V.

> **Solution 11.12**
>
> (a) The ramp rate is $V_{os}/(RC) = 10^{-3}/0.1 = 0.01$ V/s. The output starts at $V_{os} = 1$ mV and reaches 10 V after $(10 - 0.001)/0.01 \approx 1000$ s, about 17 minutes.
>
> (b) The circuit now has a DC output of $V_{os}(1 + R_p/R) = 1\ \text{mV} \times (1 + 100) = 0.101$ V, and its time constant is $R_pC = 10\ \text{MΩ} \times 1\ \mu\text{F} = 10$ s. The output settles near 0.1 V instead of drifting to a rail.

> **Solution 11.13**
>
> At the inverting node (a virtual ground at 0 V) the current from the input is $v_I/R$. The current leaves through the parallel combination: $-v_O/R_p$ through the resistor (the voltage across it is $0 - v_O$) and $-C\,dv_O/dt$ through the capacitor. KCL gives $v_I/R = -v_O/R_p - C\,dv_O/dt$. Multiplying by $-R_p$:
>
> $R_p C\,\frac{dv_O}{dt} + v_O = -\frac{R_p}{R}\,v_I$
>
> Numbers: $R_pC = 10^6 \times 10^{-8} = 10$ ms and $R_p/R = 100$, so for $v_I = 0.1$ V the final value is $-10$ V. With $v_O(0) = 0$, $v_O(t) = -10\left(1 - e^{-t/10\,\text{ms}}\right)$.
>
> At $t = 1$ ms: $-10(1 - e^{-0.1}) = -0.9516$ V, against the ideal integrator $-\frac{0.1}{10^{-4}} \times 10^{-3} = -1.0$ V: the lossy circuit is 4.8 percent below it. At $t = 10$ ms: $-10(1 - e^{-1}) = -6.321$ V against $-10$ V for the ideal integrator. The two agree early and part ways once $t$ is comparable to $R_pC$.

> **Solution 11.14**
>
> The ideal current is $v_I/R_2 = 1.5/500 = 3$ mA. From $i_L = A v_I/(R_L + R_2 + A R_2)$ with $A R_2 = 10^8\ \Omega$:
>
> $R_L = 50\ \Omega$: $i_L = 3\times10^5/(50 + 500 + 10^8) = 2.99998$ mA. $R_L = 2$ kΩ: $i_L = 3\times10^5/(2000 + 500 + 10^8) = 2.99993$ mA. A 40-fold change in the load changes the current by 0.002 percent.
>
> The Thévenin resistance is $(A + 1)R_2 = 200\,001 \times 500 \approx 100.0005$ MΩ.
>
> The output voltage is $v_O = i_L(R_L + R_2)$. It stays below 12 V while $3\ \text{mA} \times (R_L + 500) \le 12$ V, so $R_L \le 4000 - 500 = 3500\ \Omega$. Beyond that the output saturates and the source stops acting like a current source.

> **Solution 11.15**
>
> A single inverting summer gives a negative sign, so use two stages. Stage 1 is an inverting summer with $R_f = 20$ kΩ: with $R_a = 5$ kΩ for $v_1$ and $R_b = 10$ kΩ for $v_2$, its output is $-20(v_1/5 + v_2/10) = -(4v_1 + 2v_2)$. Stage 2 is an inverting amplifier with $R_1 = R_2 = 10$ kΩ (gain $-1$), which turns that into $v_O = 4v_1 + 2v_2$.
>
> Check for $v_1 = 0.5$ V and $v_2 = 1$ V: stage 1 gives $-(2 + 2) = -4$ V; stage 2 gives $+4$ V. And directly $4(0.5) + 2(1) = 4$ V.
>
> The stages do not load each other because the first stage's output is an ideal voltage source (zero output resistance): the 10 kΩ input resistance of the second stage cannot change its voltage. With passive RC sections (Chapter 7) each later section would change the response of the earlier one.

> **Solution 11.16**
>
> The current is $i = v_{IN}/R$, and the output is $v_O = -\frac{1}{\alpha}\ln\frac{i}{I}$.
>
> For $v_{IN} = 0.5$ V: $i = 25\ \mu$A, $i/I = 12\,500$, $\ln 12\,500 = 9.4335$, so $v_O = -9.4335/40 = -0.2358$ V. For $v_{IN} = 5$ V: $i = 250\ \mu$A, $i/I = 125\,000$, $\ln = 11.7361$, so $v_O = -0.2934$ V. A tenfold increase of the input changes the output by $\ln(10)/40 = 57.6$ mV, in agreement with $0.2934 - 0.2358 = 0.0576$.
>
> For $v_O = -0.30$ V: $\ln(i/I) = 12$, so $i = 2\ \text{nA} \times e^{12} = 325.5\ \mu$A and $v_{IN} = iR = 325.5\ \mu\text{A} \times 20\ \text{k}\Omega = 6.51$ V.

> **Solution 11.17**
>
> (a) False. A comparator has no feedback: the output sits at a rail unless $|v_+ - v_-|$ is below $V_S/A$, a few microvolts. The two terminals can differ by volts. The rule needs negative feedback and an active output.
>
> (b) The ideal output would be $5 \times 3 = 15$ V, beyond the supply, so the output is at $+12$ V. The divider gives $v_- = 12/5 = 2.4$ V while $v_+ = 3$ V, so $v_+ - v_- = 0.6$ V. That is not close to zero, so rule 1 does not hold (rule 2 does, which is why the divider formula for $v_-$ is still valid): the actual output is 12 V, not 15 V.
>
> (c) False. This is positive feedback. A rise of $v_O$ raises $v_+$, which raises $v_O$ further: a disturbance $\delta$ comes back around the loop as $+A\beta\delta$ rather than $-A\beta\delta$. The loop equation does have a solution inside the active region, $v_O = A v_{IN}/(A\beta - 1)$, but for $A\beta > 1$ it is an unstable equilibrium: any disturbance grows, and the output goes to a rail. It is a bistable circuit, not an amplifier (Chapter 12).
>
> (d) False for the non-inverting amplifier, whose gain is $1 + R_2/R_1 \ge 1$. True for the inverting amplifier, whose gain magnitude is $R_2/R_1$, below 1 when $R_2 < R_1$.

## 11.12 Summary

An op amp is an abstraction: a box with a differential input, a voltage-source output and a hidden power port, characterised by $i_+ = i_- = 0$, $v_O = A(v_+ - v_-)$ and a huge $A$. Its transfer curve is a nearly vertical line of width $2V_S/A$ between flat rails, and $A$ itself is large but unreliable. Used alone it is a comparator. Wrapped in negative feedback it becomes an amplifier whose gain is set by resistors, with loop gain $A\beta$ making the error about $1/(1 + A\beta)$.

What to remember:

- Ideal op amp: no input current, output $A(v_+ - v_-)$, supplies not drawn, output limited to $\pm V_S$.
- Negative feedback (output fraction to $v_-$) plus an active output give $v_+ \approx v_-$; $i_\pm = 0$ holds for the ideal op amp always.
- Non-inverting amplifier: $v_O = (1 + R_2/R_1)\,v_{IN}$, infinite input resistance; follower: gain 1.
- Inverting amplifier: $v_O = -(R_2/R_1)\,v_{IN}$, input resistance $R_1$, with the inverting node a virtual ground.
- Subtractor: $\frac{R_2}{R_1}(v_1 - v_2)$. Summer: $-R_f\sum v_k/R_k$.
- Integrator: $v_O = -\frac{1}{RC}\int v_I\,dt$ (with a shunt resistor to tame offsets); differentiator: $v_O = -RC\,dv_I/dt$.
- Always check $|v_O| < V_S$ at the end, and watch the minus sign.

The next chapter keeps the op amp and changes the sign of the feedback, which gives comparators, memory and oscillators, and then adds the finite speed that the ideal model ignores.

## Sources

- MIT OpenCourseWare, *6.002 Circuits and Electronics*, Spring 2007, Anant Agarwal and Jeffrey Lang: [course home page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 19 transcript and slides, "The Operational Amplifier Abstraction": the abstraction argument, the ideal model, the transfer curve and rails, the heat-gun demonstration, the non-inverting amplifier solved by the node method, the feedback intuition and the antilock-brake analogy, and the slides' follower and "more insights" pages.
- Lecture 20 transcript and slides, "Operational Amplifier Circuits": the virtual-short method, the subtractor by two methods, the inverting connection, and the integrator and differentiator designs.
- Demo 24 (op-amp characteristics, inverting adder, non-inverting amplifier), Demo 17 (op-amp integrator and differentiator, shunt resistor) and Demo 17A (RC network as an approximate integrator and differentiator).
- Fall 2000 Final Exam: Problem 1 (an op-amp current source and its Thévenin resistance; Exercise 11.14 is adapted from it) and Problem 3 (nonlinear devices and a multi-input circuit with ideal op amps; Exercise 11.16 and the logarithmic amplifier of Section 11.10 are our own variants). Spring 2007 Final Exam, Problem 12 (an op-amp filter with two capacitors) was consulted for context only.
- Beyond the course: the binary-weighted converter of Worked example 11.7 and Exercise 11.9 (Lecture 20 only mentions the Lab 4 converter), the offset model and its numbers in Section 11.8, and Exercises 11.6 and 11.15 are author-created.
