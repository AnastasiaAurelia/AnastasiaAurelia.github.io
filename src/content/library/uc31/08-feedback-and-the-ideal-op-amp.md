## 8.1 An amplifier whose gain you can trust

Suppose you need an amplifier with a voltage gain of exactly 10: a sensor produces 0 to 0.5 V and an analog-to-digital converter wants 0 to 5 V. Chapters 5 and 6 showed how to build such a stage from one transistor, and they also showed the trouble. The gain of a common-emitter stage depends on the transistor's current gain, on its transconductance, and therefore on the bias current and the temperature. Two transistors with the same part number can differ in $\beta$ by a factor of three. A gain that changes by tens of per cent when the room warms up is not a gain you can write on a specification sheet.

The operational amplifier (op-amp) solves the problem in a way that looks, at first, like madness. Its designers build a differential amplifier (Chapter 7) with an enormous and poorly controlled gain: a hundred thousand, give or take a factor of a few, falling with frequency. Then we, the users, throw almost all of that gain away. We connect two resistors so that a fixed fraction of the output is fed back and *subtracted* from the input. The result is an amplifier whose gain depends almost only on the ratio of the two resistors, and resistors are cheap, stable and accurate.

That trade, precision bought with surplus gain, is **negative feedback**. This chapter develops it in the order the course does. We start from the op-amp as a block with a finite open-loop gain and derive the classic feedback equation from the course's feedback handout. Letting the open-loop gain grow without bound turns that equation into the two "golden rules" that the course, following Horowitz and Hill, uses for every op-amp circuit. With the rules we derive the non-inverting amplifier, the follower, the inverting amplifier and its virtual ground, the adder, the difference amplifier and the instrumentation amplifier. Then we return to finite gain to see what feedback does to input and output impedance, bandwidth and distortion, and what it costs.

## 8.2 The op-amp as a block

### Terminals and the open-loop gain

An op-amp has two inputs and one output. The input marked $+$ is the **non-inverting input**, with voltage $v_+$; the input marked $-$ is the **inverting input**, with voltage $v_-$. The output voltage $v_{out}$ is measured from the output pin to ground. The familiar 741 in the course's lab kit has the inverting input on pin 2, the non-inverting input on pin 3, the output on pin 6, and the supplies $+15$ V and $-15$ V on pins 7 and 4; the course's schematics are drawn with those pin numbers, and so are ours.

Inside, the op-amp is a differential pair followed by more gain and a push-pull output stage (the circuits of Chapter 7). From outside, as long as nothing saturates, it obeys one equation:

$$
v_{out} = A\,(v_+ - v_-) = A\,v_d ,
$$

where $v_d = v_+ - v_-$ is the **differential input voltage** and $A$ is the **open-loop voltage gain**, the gain with no feedback connected. The course writes it $A_{ol}$, $A_{VOL}$ or simply $A$; we use $A$. The course's handouts use $A = 100{,}000$ (100 dB) as the typical low-frequency value for the 741. The word "typical" matters: the guaranteed minimum on a data sheet is several times lower, and $A$ also depends on temperature, on the supply voltage and on the load.

The output cannot exceed the supplies. A real output saturates a volt or two inside the rails; with $\pm 15$ V supplies, something like $\pm 13$ V is a fair working figure for a 741 (the course's Lab 4 has you measure it, with and without a 510 Ω load).

> **Worked example 8.1: how small is the linear region?**
>
> Take $A = 200{,}000$ and a saturation level of $\pm 13$ V. The output is linear only while $|A v_d| \le 13$ V, that is, while
>
> $|v_d| \le 13/200{,}000 = 6.5\times 10^{-5}$ V $= 65$ µV.
>
> Now suppose the op-amp has an input offset of 1 mV (a small mismatch in its input pair, Chapter 7). Even with both inputs grounded, the output "wants" to be $200{,}000 \times 1$ mV $= 200$ V. It cannot, so it sits at one rail. Used open loop, the op-amp is not an amplifier at all: it is a switch that tells you which input is higher. (That is exactly how the comparator of Lab 4 uses it; Chapter 11 returns to comparators.)

Figure 8.1 draws the model and its transfer characteristic. Notice the horizontal scale: the whole linear region is a sliver of about a hundred microvolts around zero, and outside it the output is pinned to a rail.

<!-- visual:f8-1 -->

### The ideal op-amp

The course gives two lists of assumptions in its handout "Ideal op-amp assumptions and reality". For AC (signal) behaviour the ideal op-amp has: infinite open-loop voltage gain, so $v_+ - v_- = 0$; infinite open-loop bandwidth; infinite input resistance at either input, so $i_+ = i_- = 0$; zero output resistance; infinite output current capability; infinite slew rate; infinite common-mode rejection; infinite power-supply rejection; and an output voltage range not limited by the supplies. For DC behaviour it adds: zero input bias currents, zero input offset current and zero input offset voltage.

Every item on that list is false for a real part, and Chapter 10 measures how false. The point of the list is different: it tells you which imperfections the analysis of this chapter ignores, so that you know what to check afterwards. Two of the items, infinite gain and infinite input resistance, do almost all the work, and the next two sections show why they can be trusted *when negative feedback is present*.

## 8.3 Negative feedback with a finite open-loop gain

### The loop

Figure 8.2 shows the circuit from the course's feedback handout: a non-inverting amplifier. The input $v_{in}$ drives the $+$ input. A divider made of $R_2$ (from the output to the $-$ input) and $R_1$ (from the $-$ input to ground) feeds a fraction of the output back to the $-$ input. Because the op-amp's input draws (almost) no current, the divider is unloaded and delivers

$$
v_{fb} = \frac{R_1}{R_1 + R_2}\,v_{out} = \beta\,v_{out}, \qquad \beta = \frac{R_1}{R_1 + R_2}.
$$

The number $\beta$ is the **feedback fraction** (the course calls it the feedback factor in one handout and the "feedback transfer function" in another: "the fraction of the output voltage that is fed back from the output to the input"). For a resistor divider, $0 < \beta \le 1$.

The block diagram on the right of Figure 8.2 is the same circuit drawn as a loop. The summing junction subtracts $v_{fb}$ from $v_{in}$; the op-amp amplifies the difference by $A$; the divider samples the output and closes the loop. The minus sign at the summing junction is what makes the feedback *negative*: if the output rises, $v_{fb}$ rises, the difference falls, and the output is pushed back down.

<!-- visual:f8-2 -->

### The closed-loop gain

The handout derives the gain from three equations. Read each one carefully; each is a physical statement about the circuit.

$$
\begin{aligned}
v_{out} &= A\,v_d && \text{(the op-amp amplifies its differential input)}\\
v_{fb} &= \beta\,v_{out} && \text{(the divider feeds back a fraction of the output)}\\
v_{in} &= v_d + v_{fb} && \text{(Kirchhoff's voltage law around the input loop)}
\end{aligned}
$$

The third equation is KVL: going from ground up through the source to the $+$ input, across the op-amp's input terminals to the $-$ input, and down through $R_1$ to ground, the voltages add up. (We assume the source resistance $R_s = 0$, as the handout does.)

> **Theorem 8.1 (closed-loop gain of a negative-feedback amplifier)**
>
> If the amplifier has open-loop gain $A$, the feedback network returns $\beta v_{out}$, and the fed-back voltage is subtracted from the input, then the closed-loop gain is
>
> $A_v = \dfrac{v_{out}}{v_{in}} = \dfrac{A}{1 + A\beta}$, provided $1 + A\beta \ne 0$.

**Proof.** From the first equation $v_d = v_{out}/A$. Substitute this and the second equation into the third:

$$
v_{in} = \frac{v_{out}}{A} + \beta\,v_{out} = v_{out}\left(\frac{1}{A} + \beta\right) = v_{out}\,\frac{1 + A\beta}{A}.
$$

The bracket was put over the common denominator $A$. Multiplying both sides by $A/(1 + A\beta)$, which is legal because $1 + A\beta \ne 0$, gives $v_{out} = \dfrac{A}{1 + A\beta}\,v_{in}$. Dividing by $v_{in}$ (for any nonzero input) gives $v_{out}/v_{in} = A/(1 + A\beta)$. ∎

Two names appear constantly. The product $A\beta$ is the **loop gain**: break the loop at the output, inject a signal, and $A\beta$ is how much of it comes back around (with the subtraction's minus sign set aside). The quantity $1 + A\beta$ is the **feedback factor** (the course's "feedback factor $[1 + \beta A_{ol}]$"). Every benefit of negative feedback in this chapter turns out to be a factor of $1 + A\beta$.

Now divide the top and bottom of the gain by $A\beta$:

$$
A_v = \frac{A}{1 + A\beta} = \frac{1}{\beta}\cdot\frac{A\beta}{1 + A\beta} = \frac{1}{\beta}\cdot\frac{1}{1 + \dfrac{1}{A\beta}} .
$$

If the loop gain is large, $A\beta \gg 1$, the last fraction is almost 1 and

$$
A_v \approx \frac{1}{\beta} = \frac{R_1 + R_2}{R_1} = 1 + \frac{R_2}{R_1}.
$$

This is the handout's conclusion, and it is the whole point: the gain no longer contains $A$. The fractional error is also easy to read off. Dividing $A_v - 1/\beta$ by $1/\beta$ is the same as multiplying by $\beta$:

$$
\frac{A_v - 1/\beta}{1/\beta} = \beta A_v - 1 = \frac{A\beta}{1 + A\beta} - \frac{1 + A\beta}{1 + A\beta} = -\frac{1}{1 + A\beta} \approx -\frac{1}{A\beta}.
$$

The last step drops the 1 next to a large $A\beta$. So the closed-loop gain falls short of the ideal $1/\beta$ by the fraction $1/(1 + A\beta)$: a loop gain of 1000 means a 0.1 per cent error.

> **Key idea: the loop gain is the currency**
>
> With loop gain $A\beta$, the closed-loop gain is $1/\beta$ to within a fraction $1/(1 + A\beta)$. You can spend open-loop gain to buy accuracy. The more you ask for in closed-loop gain (the smaller $\beta$), the less loop gain is left over to buy it with.

### A decibel rule from the course

The course's finite-gain examples add a memorable bookkeeping rule. When $A\beta \gg 1$, $A_v \approx 1/\beta$, so $A\beta \approx A/A_v$, and in decibels

$$
20\log_{10}(A\beta) + 20\log_{10}A_v \approx 20\log_{10}A .
$$

Loop gain in dB plus closed-loop gain in dB equals open-loop gain in dB. The course's example: a gain-100 (40 dB) amplifier built on an op-amp with 100 dB of open-loop gain has 60 dB of loop gain. As the open-loop gain falls with frequency, the closed-loop gain stays put and the loop gain, your margin of accuracy, is what shrinks.

### Gain sensitivity

The first benefit on the course's "Benefits of feedback" list is "stabilize gain against device variations, temperature, aging". Here is the precise statement.

> **Theorem 8.2 (desensitivity)**
>
> Let $A_v = A/(1 + A\beta)$ with $\beta$ fixed. (a) For a small change of $A$, $\dfrac{dA_v}{A_v} = \dfrac{1}{1 + A\beta}\,\dfrac{dA}{A}$. (b) For any change from $A_1$ to $A_2$ (with $1 + A_1\beta$ and $1 + A_2\beta$ nonzero), the exact relative change is $\dfrac{A_{v2} - A_{v1}}{A_{v1}} = \dfrac{A_2 - A_1}{A_1}\cdot\dfrac{1}{1 + A_2\beta}$.

**Proof.** (a) Differentiate with the quotient rule:

$$
\frac{dA_v}{dA} = \frac{(1 + A\beta)\cdot 1 - A\cdot\beta}{(1 + A\beta)^2} = \frac{1}{(1 + A\beta)^2}.
$$

Multiply by $A/A_v = A(1 + A\beta)/A = 1 + A\beta$ to turn the derivative into relative changes: $\frac{dA_v/A_v}{dA/A} = \frac{A}{A_v}\frac{dA_v}{dA} = \frac{1 + A\beta}{(1 + A\beta)^2} = \frac{1}{1 + A\beta}$.

(b) Form the ratio and subtract 1:

$$
\frac{A_{v2}}{A_{v1}} - 1 = \frac{A_2(1 + A_1\beta)}{A_1(1 + A_2\beta)} - 1 = \frac{A_2 + A_1A_2\beta - A_1 - A_1A_2\beta}{A_1(1 + A_2\beta)} = \frac{A_2 - A_1}{A_1(1 + A_2\beta)} .
$$

The $A_1A_2\beta$ terms cancel, which is the whole proof. ∎

Part (b) is worth having because the open-loop gain does not drift by small amounts: it can halve with temperature, or differ by a factor of four between two parts. Notice that the exact formula uses the loop gain at the *new* value $A_2$.

> **Worked example 8.2: a gain of 50 on two different op-amps**
>
> Build a non-inverting amplifier with $R_1 = 1.0$ kΩ and $R_2 = 49$ kΩ, so $\beta = 1/50 = 0.02$ and the ideal gain is $1/\beta = 50$. Use two op-amps, one with $A_1 = 200{,}000$ and one with $A_2 = 50{,}000$.
>
> First op-amp: loop gain $A_1\beta = 4000$, feedback factor 4001, gain $A_{v1} = 200{,}000/4001 = 49.9875$, which is 0.025 per cent below 50.
>
> Second op-amp: loop gain $A_2\beta = 1000$, feedback factor 1001, gain $A_{v2} = 50{,}000/1001 = 49.950$, which is 0.10 per cent below 50.
>
> The open-loop gain fell by 75 per cent. Theorem 8.2(b) predicts a closed-loop change of $(-0.75)/(1 + 1000) = -0.0749$ per cent, and indeed $(49.950 - 49.9875)/49.9875 = -0.0749$ per cent. The roughly 1000-fold reduction in sensitivity (from $-75$ per cent to $-0.0749$ per cent) is exactly the feedback factor at the new gain, 1001.
>
> Decibel check with the first op-amp: loop gain $20\log_{10}4000 = 72.04$ dB, closed-loop gain $20\log_{10}49.9875 = 33.98$ dB; the sum 106.02 dB equals $20\log_{10}200{,}000 = 106.02$ dB.

### The course's table of feedback factors

The feedback handout tabulates the feedback factor for a 741 with $A = 100{,}000$ at several closed-loop gains. With $A_v \approx 1/\beta$: at 60 dB ($A_v = 1000$, $\beta = 0.001$) the feedback factor is $1 + 100 = 101$; at 40 dB ($\beta = 0.01$) it is 1001; at 20 dB ($\beta = 0.1$) it is 10,001; at 10 dB ($A_v = 3.16$, $\beta \approx 0.316$) it is about 31,600; at 0 dB ($\beta = 1$, the follower) it is 100,001. The less closed-loop gain you ask for, the more feedback you have, and every benefit below grows with it. The same handout notes the flip side: at a frequency where the 741's open-loop gain has fallen to 10,000, a design meant for a gain of 1000 has a feedback factor of only 11 and delivers $10{,}000/11 = 909$ (59.2 dB instead of 60 dB).

The interactive below lets you feel these numbers. Set the open-loop gain and the two resistors; the readouts show the loop gain, the feedback factor, the actual and ideal closed-loop gains, the error, and the tiny differential input needed for 1 V of output. Try sliding $A$ down by a factor of 10 with a small closed-loop gain, then with a large one, and compare how much the closed-loop gain moves.

<!-- visual:i8-1 -->

## 8.4 The golden rules

### From finite gain to the rules

Look again at the first loop equation, $v_d = v_{out}/A$. The output is bounded by the supplies, say $|v_{out}| \le 13$ V. Therefore

$$
|v_+ - v_-| = \frac{|v_{out}|}{A} \le \frac{13\ \text{V}}{A},
$$

which is 130 µV for $A = 10^5$ and shrinks to zero as $A \to \infty$. In the same limit the closed-loop gain becomes exactly $1/\beta$. The course's handout, quoting Horowitz and Hill (page 177), turns this into two rules.

> **The golden rules of op-amps (Horowitz and Hill, as stated in the course handout)**
>
> Rule 1. "The output attempts to do whatever is necessary to make the voltage difference between the inputs zero."
>
> Rule 2. "The inputs draw no current."

The handout adds a careful note to rule 1 that is easy to misread. The op-amp does not reach into its inputs and change their voltage. It "looks" at its input terminals and swings its output so that the *external feedback network* brings the input difference to zero. In the non-inverting amplifier, the input voltage $v_+$ is set by the source; the output moves until the divider makes $v_-$ equal to it.

Rule 2 comes from the input resistance: real op-amp inputs draw nanoamperes (bipolar inputs such as the 741) down to picoamperes (FET inputs such as the LF356). Compared with the microamperes to milliamperes in the surrounding resistors, that is zero. The handout attaches a corollary that causes real lab failures: the inputs must draw *some* DC bias current or the internal transistors cannot be biased, so **you must always provide a DC current path to both inputs**. An input connected only through a capacitor has no such path; Section 8.10 shows the fix.

The Quiz 2 review sheet states the rules in their working form: the output tries to make the input difference zero "(at least with negative feedback)", the inputs draw no current, and $v_+ = v_-$.

### Why "with negative feedback" is not optional

The limit argument above assumed the circuit sits somewhere in its linear region. Why should it? Give the op-amp a little dynamics: its output cannot jump, it moves towards the value $A v_d$ with some time constant $\tau$,

$$
\tau\,\frac{dv_{out}}{dt} = A\,v_d - v_{out}.
$$

(This is the simplest model of the op-amp's internal frequency compensation; Chapter 10 makes it precise.) With negative feedback, $v_d = v_{in} - \beta v_{out}$, and

$$
\tau\,\frac{dv_{out}}{dt} = A\,v_{in} - (1 + A\beta)\,v_{out}.
$$

This is a first-order linear equation whose coefficient of $v_{out}$ on the right, $-(1 + A\beta)$, is negative. Its solution decays exponentially, with time constant $\tau/(1 + A\beta)$, to the equilibrium $v_{out} = A v_{in}/(1 + A\beta)$: every disturbance dies out. Now swap the op-amp's inputs so that the divider feeds the $+$ input instead (positive feedback): $v_d = \beta v_{out} - v_{in}$, and

$$
\tau\,\frac{dv_{out}}{dt} = -A\,v_{in} + (A\beta - 1)\,v_{out}.
$$

For any realistic loop gain ($A\beta > 1$) the coefficient $A\beta - 1$ is now positive. The equilibrium still exists on paper, but any deviation from it *grows* exponentially until the output hits a rail. The golden rules give the same equilibrium in both cases, but only in the first is it a place the circuit can actually stay.

> **Warning: when the golden rules do not apply**
>
> Rule 1 holds only while negative feedback is active and the output is inside its linear range. It fails (a) with no feedback (the comparator), (b) with positive feedback (the Schmitt trigger of Lab 4), (c) when the required output would exceed the supply rails (saturation), and (d) when the output cannot move fast enough (slew-rate limiting, Chapter 10). In every one of those cases $v_+ \ne v_-$. Rule 2 holds regardless of feedback, to within the bias current. Check the answer: if your golden-rule analysis predicts an output beyond the rails, the prediction is wrong.

### The method

Every derivation in the next four sections uses the same three steps.

1. Use the circuit connected to the $+$ input to find $v_+$ (rule 2: no current flows into the pin, so treat it as an open circuit).
2. Set $v_- = v_+$ (rule 1).
3. Write Kirchhoff's current law at the $-$ node, with zero current into the op-amp (rule 2), and solve for $v_{out}$.

Then check that $v_{out}$ lies inside the rails and that the feedback is negative (the output connects, through the network, to the $-$ input).

## 8.5 The non-inverting amplifier and the voltage follower

### The gain in three lines

The course's handout "Non-inverting amplifier gain derivation" applies the rules to the circuit of Figure 8.2. Follow the method of Section 8.4.

Step 1: the source (with $R_s = 0$) connects straight to the $+$ input, so $v_+ = v_{in}$.

Step 2: rule 1 gives $v_- = v_+ = v_{in}$.

Step 3: rule 2 says no current enters the $-$ pin, so $R_2$ and $R_1$ carry the same current and form an unloaded divider: $v_- = \dfrac{R_1}{R_1 + R_2}\,v_{out}$. Setting this equal to $v_{in}$,

$$
v_{in} = \frac{R_1}{R_1 + R_2}\,v_{out}
\quad\Longrightarrow\quad
A_v = \frac{v_{out}}{v_{in}} = \frac{R_1 + R_2}{R_1} = 1 + \frac{R_2}{R_1}.
$$

This is exactly the $1/\beta$ of Section 8.3, reached without ever mentioning $A$. The handout states the condition under which the shortcut is trustworthy: the assumptions hold for $A \gg A_v = 1 + R_2/R_1$, which is the statement $A\beta \gg 1$ in other words.

Three features are worth noticing. The gain is positive: the output is in phase with the input. The gain can never be less than 1, since $R_2/R_1 \ge 0$. And the input current is zero (rule 2), so the source sees an open circuit: the ideal non-inverting amplifier has infinite input resistance. Section 8.9 computes how close a real one comes.

Sanity check with numbers: $R_1 = 2$ kΩ, $R_2 = 18$ kΩ and $v_{in} = 0.3$ V. The rules predict $v_{out} = 10 \times 0.3 = 3$ V. Then $v_- = 3 \times 2/20 = 0.3$ V $= v_+$, and the current through the divider is $3\ \text{V}/20\ \text{kΩ} = 150$ µA, the same in both resistors. Everything is consistent.

> **Worked example 8.3: a gain of 25, and the price in microvolts**
>
> Design a non-inverting amplifier with a gain of 25 from standard 5 per cent resistor values, and find the output for a 0.2 V peak sine wave input.
>
> We need $R_2/R_1 = 24$. Both 1.0 kΩ and 24 kΩ are standard 5 per cent values, so $R_1 = 1.0$ kΩ and $R_2 = 24$ kΩ give $A_v = 25$ exactly (to the resistor tolerance). The output is a $25 \times 0.2 = 5$ V peak sine wave, in phase with the input, well inside $\pm 13$ V.
>
> How good is the golden-rule answer if $A = 100{,}000$? Here $\beta = 1/25 = 0.04$ and $A\beta = 4000$, so $A_v = 25/(1 + 1/4000) = 24.994$, an error of 0.025 per cent, far below the 5 per cent resistor tolerance. At the output peak of 5 V, the differential input is $v_d = 5/100{,}000 = 50$ µV. Rule 1 says "zero"; the truth is 50 µV, which no one will miss next to a 200 mV input.
>
> A resistor choice matters too: $R_1 = 10$ Ω and $R_2 = 240$ Ω give the same ratio but force the op-amp to drive 5 V into 250 Ω, that is 20 mA, uncomfortably close to the 741's output current limit (of the order of 25 mA; check the data sheet), with no margin for a load. $R_1 = 1$ MΩ and $R_2 = 24$ MΩ make the circuit sensitive to bias current and stray capacitance. Values between about 1 kΩ and a few hundred kilohms are the practical range; the course's Lab 4 makes the same point about large resistors.

### The voltage follower

Let $R_2 \to 0$ (a wire from the output to the $-$ input) and $R_1 \to \infty$ (remove it). Then $\beta = 1$ and $A_v = 1$: the output follows the input. This is the **voltage follower** or unity-gain buffer of Lab 4, Experiment 3. With $\beta = 1$ it has the largest possible loop gain, $A\beta = A$, which is the last line of the course's table: a feedback factor of 100,001 for a 741.

Why build an amplifier with a gain of 1? Because gain is not the only thing an amplifier supplies. The follower's input draws essentially no current, and its output can deliver milliamperes with almost no change in voltage. It copies a voltage from a node that cannot supply current to a node that needs it, the op-amp version of the emitter follower of Chapter 5, without that circuit's 0.65 V shift and with a gain much closer to 1.

The lab asks two questions about the follower that test the golden-rule corollary and rule 2.

First, Lab 4 tells you to omit the resistor to ground and drive the follower directly, with no coupling capacitor, and asks why the circuit works. The answer is the DC-path corollary: the $+$ input needs a DC path for its bias current, and the function generator's output (a low-resistance source connected straight to the pin) provides it. Insert a series capacitor and the path disappears; the bias current would then charge the capacitor until the output drifts to a rail.

Second, the lab puts a 10 MΩ resistor in series with the input to imitate a high-impedance source. At low frequencies nothing changes, as rule 2 predicts: no current, no drop across 10 MΩ. But the gain falls off at a surprisingly low frequency. The 10 MΩ resistor and a few picofarads of stray capacitance from the $+$ input to ground form an RC low-pass filter (Chapter 2), whose corner frequency is $f_{3dB} = 1/(2\pi R C)$. Measuring $f_{3dB}$ measures $C$.

> **Worked example 8.4: weighing a stray capacitance**
>
> With a 10 MΩ source resistor, suppose the follower's gain falls to $1/\sqrt{2}$ of its low-frequency value at 3.4 kHz. Then
>
> $C = \dfrac{1}{2\pi R f_{3dB}} = \dfrac{1}{2\pi \times 10^7\ \Omega \times 3400\ \text{Hz}} = 4.7\times 10^{-12}$ F $\approx 4.7$ pF.
>
> A few picofarads is what a breadboard row, the op-amp pin and nearby wiring typically contribute. The lesson is the lab's own: stray capacitance, together with bias current, limits how large a resistance you can usefully put in an op-amp circuit.
>
> The lab's follow-up question asks what the 10 MΩ scope probe does if you measure at the op-amp's input. It connects 10 MΩ from the $+$ input to ground, forming a 2 to 1 divider with the 10 MΩ source resistor: the voltage at the pin, and therefore at the output, halves. The probe's own capacitance (typically around 10 pF or more) adds to $C$ and lowers the corner frequency further. The measurement changes the thing measured.

## 8.6 The inverting amplifier and the virtual ground

### The derivation

The course's handout "Inverting amplifier gain derivation: virtual ground concept" uses the circuit of Figure 8.3. The source drives a resistor $R_{in}$ into the $-$ input; a feedback resistor $R_f$ runs from the output back to the $-$ input; the $+$ input is grounded. Apply the method.

Step 1: $v_+ = 0$, since the pin is grounded.

Step 2: $v_- = v_+ = 0$. The handout's wording: $v_- = 0$ because $v_+$ is grounded.

Step 3: KCL at the $-$ node. Call $i_{in}$ the current flowing from the source through $R_{in}$ into the node and $i_f$ the current flowing out of the node through $R_f$ towards the output. No current enters the op-amp (rule 2), so $i_{in} - i_f = 0$. By Ohm's law, with $v_- = 0$,

$$
i_{in} = \frac{v_{in} - 0}{R_{in}}, \qquad i_f = \frac{0 - v_{out}}{R_f},
$$

and so

$$
\frac{v_{in}}{R_{in}} - \frac{-v_{out}}{R_f} = 0
\quad\Longrightarrow\quad
\frac{v_{out}}{R_f} = -\frac{v_{in}}{R_{in}}
\quad\Longrightarrow\quad
A_v = \frac{v_{out}}{v_{in}} = -\frac{R_f}{R_{in}} .
$$

The minus sign means the output is inverted: a positive input gives a negative output (a 180 degree phase shift for a sine wave). Unlike the non-inverting amplifier, the magnitude of the gain can be anything, including less than 1: $R_f = R_{in}/2$ gives a gain of $-0.5$. The handout again states when to trust this: $A \gg |A_v| = R_f/R_{in}$.

### What "virtual ground" means

The $-$ node sits at 0 V, yet it is not connected to ground, and no current flows from it to ground. That combination is a **virtual ground**. The current $v_{in}/R_{in}$ arrives at the node and, having nowhere else to go, all of it continues through $R_f$. The output moves to exactly the voltage that pulls that current away: $v_{out} = -R_f\,i_{in}$.

An analogy helps. Picture $R_{in}$ and $R_f$ as one long lever, with lengths proportional to their resistances, pivoting on a fulcrum at the virtual ground. Because the same current flows through both resistors, the voltage falls linearly with resistance along the chain, so the voltage at each point is its height on the lever. Push the input end up by $v_{in}$ and the output end goes down by $v_{in}\,R_f/R_{in}$: the longer arm moves further. Figure 8.3 plots exactly this: node voltage against the "distance" along the resistor chain, measured in kilohms.

<!-- visual:f8-3 -->

The analogy breaks in one important way. A real fulcrum is fixed; this one is held at 0 V only by the op-amp's effort. If the output saturates, the op-amp can no longer move its end of the lever, and the "fulcrum" moves off 0 V: with the output stuck at $V_{sat}$, the two resistors form an ordinary divider and the node sits at $(R_f v_{in} + R_{in}V_{sat})/(R_{in} + R_f)$, and none of the inverting-amplifier formulas apply.

A second consequence of the virtual ground: the source sees $R_{in}$ connected to 0 V. So the input resistance of the inverting amplifier is simply $R_{in}$. If you want a high input resistance, you need a large $R_{in}$, and for a gain of magnitude above 1, an even larger $R_f$. That is the inverting amplifier's main weakness compared with the non-inverting one.

### The same result with a finite gain

How close is $v_-$ to 0 really? With $v_+ = 0$, the op-amp equation $v_{out} = A(0 - v_-)$ gives $v_- = -v_{out}/A$. The KCL equation, now without setting $v_- = 0$, is

$$
\frac{v_{in} - v_-}{R_{in}} = \frac{v_- - v_{out}}{R_f}.
$$

Multiply both sides by $R_{in}R_f$ and collect the $v_-$ terms:

$$
R_f v_{in} - R_f v_- = R_{in}v_- - R_{in}v_{out}
\quad\Longrightarrow\quad
R_f v_{in} = (R_{in} + R_f)\,v_- - R_{in}v_{out}.
$$

Substitute $v_- = -v_{out}/A$:

$$
R_f v_{in} = -\frac{R_{in} + R_f}{A}\,v_{out} - R_{in}v_{out}
= -v_{out}\left(R_{in} + \frac{R_{in} + R_f}{A}\right).
$$

Divide by $R_{in}$ and solve:

$$
A_v = \frac{v_{out}}{v_{in}} = -\frac{R_f/R_{in}}{1 + \dfrac{1 + R_f/R_{in}}{A}} .
$$

As $A \to \infty$ the fraction in the denominator vanishes and the ideal result returns. To compare with Section 8.3, define $\beta = R_{in}/(R_{in} + R_f)$, the fraction of $v_{out}$ that the divider $R_f$, $R_{in}$ would deliver to the $-$ node with the source shorted. Then $1 + R_f/R_{in} = 1/\beta$ and

$$
A_v = -\frac{R_f}{R_{in}}\cdot\frac{1}{1 + \dfrac{1}{A\beta}} .
$$

The error factor is *identical* to the non-inverting amplifier's with the same resistor ratio. The loop does not care where the signal enters; only the fraction $\beta$ fed back around the loop sets the loop gain. An inverting amplifier with gain $-10$ has $\beta = 1/11$, the same loop gain as a non-inverting amplifier with gain $+11$.

> **Worked example 8.5: an inverting amplifier, ideal and real**
>
> $R_{in} = 10$ kΩ, $R_f = 68$ kΩ, $v_{in} = +1.5$ V (DC), $\pm 15$ V supplies.
>
> Ideal: $A_v = -68/10 = -6.8$ and $v_{out} = -6.8 \times 1.5 = -10.2$ V, inside the rails. The input current is $1.5\ \text{V}/10\ \text{kΩ} = 150$ µA; all of it flows through $R_f$, dropping $150\ \text{µA} \times 68\ \text{kΩ} = 10.2$ V, from 0 V at the virtual ground down to $-10.2$ V at the output. The input resistance is 10 kΩ.
>
> With $A = 100{,}000$: $\beta = 10/78 = 0.1282$, $A\beta = 12{,}821$, and $A_v = -6.8/(1 + 7.8/100{,}000) = -6.7995$. The virtual ground sits at $v_- = -v_{out}/A = 10.2/100{,}000 = 102$ µV. Positive, note: slightly above ground, as it must be for the op-amp to drive its output negative.
>
> Source resistance: the handout says to let $R_s = 0$ or include it as part of $R_{in}$. If the 1.5 V source has $R_s = 2$ kΩ, the gain becomes $-68/(10 + 2) = -5.667$, a loss of 16.7 per cent. An inverting amplifier's gain depends on its source; Section 8.9 returns to this.

### Thevenin reduction of the input network

Including $R_s$ in $R_{in}$ is a special case of a general trick used in Problem Set 4. Any linear network of sources and resistors driving the $R_{in}$ terminal can be replaced by its Thevenin equivalent $V_{Th}$ in series with $R_{Th}$. Since the network's far end connects to the virtual ground, a node at 0 V, it delivers exactly its short-circuit (Norton) current $V_{Th}/R_{Th}$, and

$$
v_{out} = -R_f\,\frac{V_{Th}}{R_{Th}} .
$$

The official solution of Problem Set 4, Problem 1 does exactly this: it reduces a divider-plus-series-resistor input to $V_{Th}$ and $R_{Th}$, then multiplies $V_{Th}$ by $-R_f/R_{Th}$. Exercise 6 applies the method to a new network, and it also shows what happens when the answer exceeds the rails.

### High gain without huge resistors: the T network

Suppose you want an inverting gain of $-100$ with an input resistance of 100 kΩ. The simple circuit needs $R_f = 10$ MΩ, just the kind of resistor Lab 4 warns about. A **T network** in the feedback path gets the same gain from ordinary values. Replace $R_f$ by three resistors: $R_A$ from the $-$ node to a new node $x$, $R_B$ from $x$ to the output, and $R_C$ from $x$ to ground.

The golden rules still apply at the $-$ node: $v_- = 0$, and all of $i_{in} = v_{in}/R_{in}$ flows through $R_A$ to node $x$. Ohm's law across $R_A$ gives the voltage at $x$:

$$
v_x = 0 - R_A\,i_{in} = -R_A\,i_{in}.
$$

KCL at node $x$: the current $i_{in}$ arriving through $R_A$ leaves either to ground through $R_C$ (current $v_x/R_C$) or through $R_B$ towards the output (current $(v_x - v_{out})/R_B$):

$$
i_{in} = \frac{v_x}{R_C} + \frac{v_x - v_{out}}{R_B}
\quad\Longrightarrow\quad
v_{out} = v_x + R_B\frac{v_x}{R_C} - R_B\,i_{in}.
$$

Substituting $v_x = -R_A i_{in}$:

$$
v_{out} = -R_A i_{in} - \frac{R_AR_B}{R_C}\,i_{in} - R_B i_{in}
= -i_{in}\left(R_A + R_B + \frac{R_AR_B}{R_C}\right),
$$

$$
A_v = -\frac{R_A + R_B + R_AR_B/R_C}{R_{in}} .
$$

The third term is the multiplier: a small $R_C$ steals most of the current at node $x$, so the output must swing much further to push the required current through $R_B$. Sanity check: if $R_C \to \infty$ (remove it), the gain becomes $-(R_A + R_B)/R_{in}$, the plain inverting amplifier with $R_f = R_A + R_B$, as it should.

> **Worked example 8.6: gain $-100$ with nothing larger than 100 kΩ**
>
> Take $R_{in} = R_A = R_B = 100$ kΩ. We need $R_A + R_B + R_AR_B/R_C = 100 \times 100$ kΩ $= 10$ MΩ, so $R_AR_B/R_C = 10\ \text{MΩ} - 200\ \text{kΩ} = 9.8$ MΩ and $R_C = (10^5)^2/(9.8\times 10^6) = 1020$ Ω.
>
> With the standard value $R_C = 1.0$ kΩ: $A_v = -(100\text{k} + 100\text{k} + 10\ \text{MΩ})/100\text{k} = -(0.2 + 10)/0.1 = -102$, within 2 per cent of the target. The input resistance is still $R_{in} = 100$ kΩ.
>
> The price is loop gain. An error voltage $e$ at the op-amp's $+$ input (an offset, say) appears at the output multiplied by the *noise gain*, the gain from $+$ input to output. Repeating the T analysis with $v_- = e$ and the source shorted gives a noise gain of $1 + |A_v| + R_B/R_C = 1 + 102 + 100 = 203$, against 101 for a plain $-100$ stage with a 10 MΩ feedback resistor. The T network doubles the output offset and halves the loop gain ($\beta = 1/203$). Problem Set 4, Problem 4 uses a T network in a non-inverting amplifier; Exercise 9 is that problem.

## 8.7 Adders: summing at the virtual ground

### The problem

Lab 6 of the course asks for an audio mixer: three input amplifiers (CD, sound card, microphone) that "should feed into a summing amplifier". Adding voltages sounds trivial, but a passive network does it badly. Connect two sources through equal resistors to a common node and the node voltage is their average, but each source now drives current into the other, the output depends on the load, and changing one resistor changes both weights. We want each input to contribute independently, with its own weight, and we want a low-impedance output.

### The inverting adder

Figure 8.4 (left) shows Lab 4's inverting adder: inputs $v_1, v_2, \ldots$ through resistors $R_1, R_2, \ldots$ into the $-$ node, one feedback resistor $R_f$, and the $+$ input returned to ground through a resistor $R_4$. Rule 2 says no current flows in $R_4$, so $v_+ = 0$, and rule 1 makes the $-$ node a virtual ground. KCL at the $-$ node: the input currents $v_k/R_k$ all arrive and together leave through $R_f$:

$$
\frac{v_1}{R_1} + \frac{v_2}{R_2} + \cdots = \frac{0 - v_{out}}{R_f}
\quad\Longrightarrow\quad
v_{out} = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \cdots\right).
$$

Each input has its own weight $R_f/R_k$, and the output is minus the weighted sum.

The review sheet for Quiz 2 describes the same result differently: "use superposition to combine contribution from each source". Superposition is legal because the circuit (with ideal op-amp) is linear. Turn off every source except $v_1$, replacing the others by shorts to ground. Each of $R_2, R_3, \ldots$ now connects the virtual ground to real ground, with 0 V across it, so it carries no current and might as well not be there. What remains is a plain inverting amplifier with gain $-R_f/R_1$. Do the same for each input and add. The virtual ground is what makes the inputs independent: no input can push current into another, because the node they share never moves.

<!-- visual:f8-4 -->

> **Worked example 8.7: a weighted adder with standard resistors**
>
> Design $v_{out} = -(2v_1 + 0.5v_2)$ and evaluate it for $v_1 = 1.2$ V, $v_2 = -3$ V.
>
> Choose $R_f = 20$ kΩ. Then $R_1 = R_f/2 = 10$ kΩ, and $R_2 = R_f/0.5 = 40$ kΩ, which is not a 5 per cent value; the nearest is 39 kΩ, giving a weight $20/39 = 0.513$, 2.6 per cent high. (Two 20 kΩ resistors in series would give exactly 40 kΩ.) With 39 kΩ:
>
> $v_{out} = -(2 \times 1.2 + 0.513 \times (-3)) = -(2.4 - 1.538) = -0.862$ V, against the specified $-0.9$ V.
>
> Currents: $i_1 = 1.2/10\text{k} = 120$ µA into the node, $i_2 = -3/39\text{k} = -76.9$ µA (flowing out of the node, towards the negative source), so $R_f$ carries $120 - 76.9 = 43.1$ µA and $v_{out} = -20\text{k} \times 43.1\ \text{µA} = -0.862$ V. The two routes agree.
>
> The resistor $R_4$: Lab 4 asks you to choose it "to minimize the effects of input bias current". The rule, derived in the course handout on inverting-amplifier offset and in Chapter 10, is to make the DC resistance seen by the $+$ input equal to that seen by the $-$ input. With all sources grounded, the $-$ input sees $R_f$, $R_1$ and $R_2$ in parallel: $R_4 = 20\text{k} \parallel 10\text{k} \parallel 39\text{k} = 5.69$ kΩ, so use 5.6 kΩ. It carries no signal current and does not change the gain.

Useful variants follow from the formula. With $n$ equal input resistors $R$ and $R_f = R/n$, the output is minus the average. Adding a constant input (a DC reference through its own resistor) shifts the output by a fixed offset. Reversing the sign of a sum needs either a second inverting stage with gain $-1$ or, to subtract one signal from another in a single stage, the difference amplifier of the next section.

## 8.8 Subtracting: the difference amplifier and the instrumentation amplifier

### The difference amplifier

Many measurements are differences. A strain-gauge bridge, a current-sense resistor in a supply line, or a thermocouple gives a small voltage between two wires that both sit at some larger, uninteresting voltage. Chapter 7 built a transistor differential pair for this job; the op-amp version is the **difference amplifier** in Figure 8.4 (centre). Input $v_1$ drives the $-$ input through $R_1$, with $R_f$ from the output to the $-$ input; input $v_2$ drives the $+$ input through a divider $R_2$ (series) and $R_3$ (to ground). These are the labels of the course's Quiz 2 review sheet.

The circuit is linear, so use superposition.

With $v_2 = 0$: no current flows into the $+$ pin, so $R_2$ and $R_3$ carry no current and $v_+ = 0$. What remains is an inverting amplifier: $v_{out} = -(R_f/R_1)\,v_1$.

With $v_1 = 0$: the $+$ input sits at the divider voltage $v_+ = v_2 R_3/(R_2 + R_3)$, and seen from the $+$ input the rest is a non-inverting amplifier with $R_1$ to ground and $R_f$ as feedback, gain $1 + R_f/R_1$. So $v_{out} = (1 + R_f/R_1)\,\dfrac{R_3}{R_2 + R_3}\,v_2$.

Adding the two contributions:

$$
v_{out} = \left(1 + \frac{R_f}{R_1}\right)\frac{R_3}{R_2 + R_3}\,v_2 - \frac{R_f}{R_1}\,v_1 .
$$

The review sheet writes the divider as $\dfrac{R_3/R_2}{1 + R_3/R_2}$, the same thing divided top and bottom by $R_2$. Now choose the ratios equal, $R_3/R_2 = R_f/R_1 = k$. Then $R_3/(R_2 + R_3) = k/(1 + k)$, the factor $(1 + k)$ cancels, and

$$
v_{out} = (1 + k)\,\frac{k}{1 + k}\,v_2 - k\,v_1 = k\,(v_2 - v_1) = \frac{R_f}{R_1}(v_2 - v_1),
$$

the review sheet's result. Only the difference is amplified.

### Common-mode rejection depends on resistor matching

Write the general result as $v_{out} = a_2v_2 - a_1v_1$ with $a_2 = (1 + R_f/R_1)R_3/(R_2 + R_3)$ and $a_1 = R_f/R_1$. As in Chapter 7, split the inputs into a differential part $v_d = v_2 - v_1$ and a common-mode part $v_{cm} = (v_1 + v_2)/2$, so that $v_1 = v_{cm} - v_d/2$ and $v_2 = v_{cm} + v_d/2$. Substituting,

$$
v_{out} = a_2\left(v_{cm} + \frac{v_d}{2}\right) - a_1\left(v_{cm} - \frac{v_d}{2}\right) = (a_2 - a_1)\,v_{cm} + \frac{a_1 + a_2}{2}\,v_d .
$$

So the differential gain is $A_d = (a_1 + a_2)/2$, the common-mode gain is $A_{cm} = a_2 - a_1$, and the common-mode rejection ratio is $\text{CMRR} = A_d/|A_{cm}|$. With perfectly matched ratios $a_1 = a_2$ and $A_{cm} = 0$. With real resistors it is not.

> **Worked example 8.8: one resistor 1 per cent off**
>
> $R_1 = R_2 = 10$ kΩ and $R_f = R_3 = 100$ kΩ give $k = 10$. With $v_1 = 2.000$ V and $v_2 = 2.010$ V, the ideal output is $10 \times 0.010 = 0.100$ V, although both inputs sit near 2 V.
>
> Now let $R_3 = 101$ kΩ (1 per cent high), the others exact. Then $a_1 = 10$ and
>
> $a_2 = 11 \times \dfrac{101}{10 + 101} = 11 \times 0.90991 = 10.0090$.
>
> So $A_{cm} = 0.00901$, $A_d = (10 + 10.0090)/2 = 10.0045$ and $\text{CMRR} = 10.0045/0.00901 = 1110$, or $20\log_{10}1110 = 60.9$ dB. The 2.005 V common-mode level now contributes $0.00901 \times 2.005 = 18$ mV to the output, an 18 per cent error on the 100 mV we wanted. The op-amp may have a CMRR of 90 dB; the resistors set this circuit's rejection.

The difference amplifier has a second weakness: its input resistances are finite and unequal. Source $v_2$ sees $R_2 + R_3 = 110$ kΩ. Source $v_1$ drives $R_1$ into a node held at $v_+$, not at ground, so the current it supplies, $(v_1 - v_+)/R_1$, depends on $v_2$ as well. Any source resistance adds to $R_1$ or $R_2$ and spoils the ratio match of the previous paragraph.

### The instrumentation amplifier

The cure, listed in the course syllabus next to the difference amplifier, is the **instrumentation amplifier** of Figure 8.4 (right). Two non-inverting stages, op-amps $U_1$ and $U_2$, receive $v_1$ and $v_2$ at their $+$ inputs. Their $-$ inputs are joined by a single gain resistor $R_G$, and each has a feedback resistor $R$ from its output to its own $-$ input. A difference amplifier ($U_3$, with resistors $R_3$ and $R_4$ in the ratio $R_4/R_3$) subtracts the two outputs.

Apply the golden rules to the input pair. Rule 1 puts $U_1$'s $-$ input at $v_1$ and $U_2$'s at $v_2$, so $R_G$ carries the current $i = (v_2 - v_1)/R_G$, flowing from $U_2$'s side to $U_1$'s side. Rule 2 says this current cannot enter either op-amp, so it also flows through both resistors $R$: it comes from $U_2$'s output through the upper $R$ and continues out through the lower $R$ into $U_1$'s output. Ohm's law along that path gives

$$
v_{o2} = v_2 + R\,i, \qquad v_{o1} = v_1 - R\,i,
$$

and subtracting,

$$
v_{o2} - v_{o1} = (v_2 - v_1) + 2R\,i = (v_2 - v_1)\left(1 + \frac{2R}{R_G}\right).
$$

If the inputs are equal, $i = 0$ and both outputs simply copy their inputs: the first stage has a common-mode gain of 1 and a differential gain of $1 + 2R/R_G$. The difference amplifier then multiplies by $R_4/R_3$, giving

$$
v_{out} = \left(1 + \frac{2R}{R_G}\right)\frac{R_4}{R_3}\,(v_2 - v_1).
$$

Three things have improved. Both signal inputs are non-inverting inputs, so both input resistances are enormous and equal (Section 8.9). The gain is set by one resistor, $R_G$, with no matching required. And because the first stage amplifies the difference by $1 + 2R/R_G$ but the common mode only by 1, the overall CMRR improves by that factor before the resistor mismatch of the second stage can spoil it. Exercise 12 designs one. (The derivation is the standard one; the course lists the circuit in its syllabus and readings but gives no handout for it.)

## 8.9 Input impedance, output impedance and cascading

### The ideal values

The golden rules give the input and output resistances of every circuit so far without further work.

| Circuit | Input resistance (ideal) | Output resistance (ideal) |
|---|---|---|
| Non-inverting amplifier, follower | infinite (rule 2) | 0 |
| Inverting amplifier | $R_{in}$ (source sees $R_{in}$ to virtual ground) | 0 |
| Inverting adder, input $k$ | $R_k$ | 0 |
| Difference amplifier | $R_2 + R_3$ at $v_2$; depends on $v_2$ at $v_1$ | 0 |
| Instrumentation amplifier | infinite at both inputs | 0 |

Zero output resistance follows because the output voltage is fixed by the golden-rule equations, which do not contain the load: whatever current the load draws, the op-amp supplies it (up to its current limit, the fifth item on the course's list of ideal assumptions).

### Finite gain: the feedback factor again

The course's feedback handout states the real behaviour in one sentence: the series connection raises amplifier characteristics by the feedback factor, and the shunt connection lowers them by the feedback factor. "Series" and "shunt" describe how the feedback network connects. At the input of the non-inverting amplifier the fed-back voltage is in *series* with the source (the input loop contains $v_d$ and $v_{fb}$ in series); at the output the divider is in *shunt* with the load, sampling the output voltage. So input resistance goes up and output resistance goes down. The handout calls this arrangement, in which feedback "always stabilizes voltage gain, raises input impedance and lowers output impedance, all by $[1 + \beta A_{ol}]$", an ideal voltage amplifier.

Model the op-amp by a resistance $r_{id}$ between its inputs and, at the output, a voltage source $A v_d$ behind a resistance $r_o$.

> **Theorem 8.3 (impedances of the non-inverting amplifier)**
>
> Assume $r_o$ is small compared with the load and with $R_1 + R_2$, and $r_{id}$ is large compared with $R_1 \parallel R_2$. Then the non-inverting amplifier with feedback fraction $\beta$ has input resistance $R_{in,cl} = r_{id}(1 + A\beta)$ and output resistance $R_{out,cl} = r_o/(1 + A\beta)$.

**Proof.** *Input.* The source current flows through $r_{id}$, so $i_{in} = v_d/r_{id}$. With $r_o$ negligible, $v_{out} = Av_d$, and the input loop gives $v_{in} = v_d + \beta v_{out} = v_d(1 + A\beta)$. (The current $i_{in}$ also flows into the divider, but with $r_{id} \gg R_1 \parallel R_2$ it changes $v_{fb}$ negligibly.) Therefore $R_{in,cl} = v_{in}/i_{in} = v_d(1 + A\beta)/(v_d/r_{id}) = r_{id}(1 + A\beta)$.

*Output.* Set the source to zero ($v_{in} = 0$, the $+$ input grounded) and apply a test voltage $v_t$ to the output; find the current $i_t$ it must supply. The divider puts $v_- = \beta v_t$, so $v_d = 0 - \beta v_t$ and the internal source produces $Av_d = -A\beta v_t$. The test source sees $r_o$ connected to that internal source, so

$$
i_t = \frac{v_t - (-A\beta v_t)}{r_o} = \frac{(1 + A\beta)\,v_t}{r_o}, \qquad R_{out,cl} = \frac{v_t}{i_t} = \frac{r_o}{1 + A\beta}.
$$

The divider also draws $v_t/(R_1 + R_2)$, which puts $R_1 + R_2$ in parallel with this result; since $R_1 + R_2 \gg r_o/(1 + A\beta)$, it changes nothing. ∎

The intuition for the output: push on the output with a test voltage and the feedback notices, drives the internal source the opposite way, and pulls back $1 + A\beta$ times harder than a passive $r_o$ would. The output looks stiff.

> **Worked example 8.9: how ideal is "ideal"?**
>
> Take an op-amp with $r_{id} = 2$ MΩ, $r_o = 75$ Ω and $A = 200{,}000$, in a non-inverting amplifier with gain 10 ($\beta = 0.1$). The feedback factor is $1 + 20{,}000 = 20{,}001$.
>
> Input: $R_{in,cl} = 2\ \text{MΩ} \times 20{,}001 = 4.0\times 10^{10}$ Ω $= 40$ GΩ. Output: $R_{out,cl} = 75/20{,}001 = 3.75$ mΩ.
>
> Both numbers are absurdly good, and neither survives contact with reality. Long before 40 GΩ, the input's common-mode resistance, its bias current and a few picofarads of capacitance dominate (recall Worked example 8.4). The output figure holds only at low frequencies and below the current limit. And both improvements shrink as $A$ falls with frequency: the handout's example at a frequency where $1 + A\beta = 11$ has the input resistance only 11 times $r_{id}$ and the output resistance only 11 times lower than $r_o$.

For the inverting amplifier the feedback is *shunt* at the input: the fed-back current and the input current meet at the $-$ node. The resistance looking into that node (not into $R_{in}$) is lowered to roughly $R_f/(1 + A)$, a few milliohms to ohms: that is the quantitative meaning of "virtual ground". The source still sees $R_{in}$ plus this tiny value. At the output the sampling is still shunt, so $R_{out,cl} = r_o/(1 + A\beta)$ with $\beta = R_{in}/(R_{in} + R_f)$.

The handout's fourth page shows the opposite arrangement at the output: *series-series* feedback. The load $R_L$ is placed between the op-amp output and the $-$ input, and a resistor $R_F$ runs from the $-$ input to ground, so the load current $i_o$ itself develops the fed-back voltage $i_oR_F$. The input $v_{in}$ drives the $+$ input. The golden rules give $i_oR_F = v_- = v_{in}$, so $i_o = v_{in}/R_F$ whatever $R_L$ is (until the output saturates). The handout's finite-gain version is $i_o/v_{in} = A_y/(1 + A_yR_F) \approx 1/R_F$, where $A_y$ is the op-amp's gain expressed as output current per input volt. Sampling the current in series *raises* the output resistance: this is a current source, a voltage-to-current converter that Chapter 9 develops.

### Cascading stages

Because an ideal op-amp stage has zero output resistance, the next stage cannot load it: the voltage is the same with or without the load. So the gain of a chain of op-amp stages is simply the product of the stage gains, and in decibels the sum. (The course's syllabus lists "cascading; ideal impedances" together for exactly this reason.) The exception is the first stage: what it presents to the *source* matters, because a real source is not ideal.

> **Worked example 8.10: a sensor with 50 kΩ of source resistance**
>
> A sensor behaves as a voltage source with 50 kΩ in series. You want a gain of magnitude 10.
>
> Inverting amplifier, $R_{in} = 10$ kΩ, $R_f = 100$ kΩ: the source resistance adds to $R_{in}$ and the gain is $-100/(50 + 10) = -1.67$, not $-10$. Worse, the sensor's source resistance changes with temperature, so the gain does too.
>
> Follower, then the same inverting stage: the follower draws no current, so the full sensor voltage appears at its output, which has (essentially) zero output resistance. The inverting stage now sees a source with zero resistance, and the overall gain is $1 \times (-10) = -10$.
>
> Non-inverting amplifier with $R_1 = 10$ kΩ and $R_2 = 90$ kΩ (91 kΩ standard): gain $+10$ (or 10.1) in one stage, independent of the 50 kΩ, because no current flows through it. Choose this unless you need the inversion.

## 8.10 AC-coupled amplifiers and single-supply biasing

### Why couple with capacitors

Audio signals, vibration sensors and many other sources carry information only in their changes; their DC level is irrelevant or, worse, an unknown offset that would be amplified along with the signal. A series **coupling capacitor** passes the signal and blocks the DC. The course's syllabus item "AC amplifiers, inverting and non-inverting" and the Quiz 2 review sheet's "single supply bias circuits" are about doing this without breaking the golden-rule corollary: every op-amp input still needs a DC path.

### The AC-coupled inverting amplifier

Put a capacitor $C_{in}$ in series with $R_{in}$. Its right-hand end still meets the virtual ground, so the source sees $C_{in}$ in series with $R_{in}$ to 0 V, and the gain becomes

$$
A_v(f) = -\frac{R_f}{R_{in} + \dfrac{1}{j2\pi f C_{in}}} = -\frac{R_f}{R_{in}}\cdot\frac{j f/f_L}{1 + j f/f_L},
\qquad f_L = \frac{1}{2\pi R_{in}C_{in}} .
$$

(Multiply top and bottom by $j2\pi fC_{in}$ and divide by $R_{in}$ to get the second form.) This is a first-order high-pass response with corner $f_L$, exactly the RC high-pass of Chapter 2, multiplied by the midband gain $-R_f/R_{in}$. Far above $f_L$ the capacitor is a short and the ordinary inverting amplifier remains.

At DC the capacitor is open. The $-$ input is then connected only to the output through $R_f$: the circuit is a follower as far as DC is concerned, and its DC output equals the $+$ input's voltage plus the op-amp's offset, amplified by 1 rather than by $1 + R_f/R_{in}$. This is a second benefit of AC coupling. The Quiz 2 review sheet adds the matching rule for bias-current compensation: when the input capacitor removes the DC path through $R_{in}$, the DC resistance seen by the $-$ input is $R_f$ alone, so the compensating resistor on the $+$ input is simply $R_3 = R_f$ instead of $R_f \parallel R_{in}$.

### The AC-coupled non-inverting amplifier

Here the capacitor must drive the $+$ input, and a bare capacitor leaves that input with no DC path at all: the bias current charges the capacitor until the output saturates. The fix is a resistor $R_3$ from the $+$ input to ground (or to a bias voltage). It supplies the bias current and, with $C_{in}$, forms the input high-pass filter with corner $1/(2\pi R_3C_{in})$. It also sets the input resistance: at midband the source sees $R_3$, not the gigaohms of Theorem 8.3. Choose $R_3$ as large as bias-current errors allow.

A second capacitor $C_1$ in series with $R_1$ makes the DC gain 1: at DC, $C_1$ is open, no current flows in $R_2$, and $v_{out} = v_-= v_+$. At signal frequencies $C_1$ is a short and the gain is $1 + R_2/R_1$. The feedback-network gain is $1 + R_2/(R_1 + 1/(j2\pi fC_1))$, which rises from 1 to $1 + R_2/R_1$ between its zero at $f = 1/(2\pi (R_1 + R_2)C_1)$ and its pole at $f = 1/(2\pi R_1C_1)$; above the pole it is flat at $1 + R_2/R_1$. Exercise 15 designs this circuit.

### Running from one supply

Battery equipment often has only one supply, $V_{CC}$ and ground. An op-amp's output cannot go below its negative supply, here ground, so a signal centred on 0 V would have its negative half-cycles clipped. The review sheet's recipe: bias the $+$ input at a DC value, usually $V_{CC}/2$, with a resistor divider (and a capacitor from that node to ground to keep supply noise off it). With AC coupling the DC gain is 1, so the output rests at $V_{CC}/2$ and the signal swings around that level. An output coupling capacitor removes the $V_{CC}/2$ before the load.

<!-- visual:f8-5 -->

Figure 8.5 shows the single-supply inverting amplifier of the next example, with the DC level of every node marked, and its frequency response: two high-pass corners, one from the input capacitor and one from the output capacitor with the load, then the flat midband gain.

> **Worked example 8.11: a single-supply inverting amplifier**
>
> Supply 12 V. Required: gain $-10$, a 10 kΩ load, low-frequency corner near 20 Hz or below.
>
> Gain: $R_{in} = 10$ kΩ, $R_f = 100$ kΩ.
>
> Input capacitor: $C_{in} = 1/(2\pi \times 10\ \text{kΩ} \times 20\ \text{Hz}) = 0.80$ µF. Use the next larger standard value, 1 µF, giving $f_L = 1/(2\pi \times 10^4 \times 10^{-6}) = 15.9$ Hz.
>
> Bias: two equal resistors (100 kΩ each) from 12 V to ground set the $+$ input at 6 V (with a capacitor from that node to ground to keep supply noise off it). Since $C_{in}$ blocks DC, the $-$ input also rests at 6 V (rule 1) and no DC current flows in $R_f$, so the output rests at 6 V.
>
> Output capacitor: the load forms a high-pass with it; to keep its corner well below 15.9 Hz, say at 5 Hz, $C_{out} = 1/(2\pi \times 10^4 \times 5) = 3.2$ µF, so use 4.7 µF: corner $1/(2\pi \times 10^4 \times 4.7\times 10^{-6}) = 3.39$ Hz. The two corners together put the overall $-3$ dB point at 16.6 Hz (found by solving $|H_1(f)H_2(f)| = 1/\sqrt{2}$ for the product of the two high-pass responses), comfortably below 20 Hz.
>
> Swing: if the output can get within about 2 V of each rail (an assumption for a non-rail-to-rail part like the 741; check the data sheet), it swings from 2 V to 10 V, that is $\pm 4$ V about 6 V, so the largest undistorted input is $4/10 = 0.4$ V peak.

## 8.11 What feedback buys, and what it costs

The course lists the benefits and disadvantages of feedback on one page of its handout and again on the Quiz 2 review sheet. We have derived two of the benefits already: gain stabilized against device variations by the factor $1 + A\beta$ (Theorem 8.2), and input and output impedances manipulated by the same factor (Theorem 8.3). Two remain: bandwidth and distortion. Then the costs.

### Bandwidth

An op-amp's open-loop gain is large only at low frequencies. Internally compensated op-amps such as the 741 are designed to behave like a single-pole low-pass system, which the review sheet describes as "a one pole system with high DC gain, a long time constant producing a low frequency dominant pole":

$$
A(f) = \frac{A_0}{1 + jf/f_p},
$$

with DC gain $A_0$ and pole frequency $f_p$ (about 10 Hz for the 741 in the course's handout). Put this into the closed-loop formula and simplify, multiplying top and bottom by $1 + jf/f_p$:

$$
A_v(f) = \frac{A(f)}{1 + A(f)\beta} = \frac{A_0}{1 + jf/f_p + A_0\beta}
= \frac{A_0}{1 + A_0\beta}\cdot\frac{1}{1 + \dfrac{jf}{f_p(1 + A_0\beta)}} .
$$

The closed-loop amplifier is again single-pole. Its DC gain is $A_0/(1 + A_0\beta)$, smaller than $A_0$ by the feedback factor, and its pole is at $f_p(1 + A_0\beta)$, higher than $f_p$ by the same factor. The product of DC gain and bandwidth is unchanged:

$$
\frac{A_0}{1 + A_0\beta}\times f_p(1 + A_0\beta) = A_0 f_p .
$$

This is the review sheet's "gain bandwidth product is constant. If you increase the gain in a negative feedback situation you decrease the bandwidth." Chapter 10 builds on it. The handout's example is sobering: a gain of 1000 from a 741 with $A_0 = 10^5$ and $f_p = 10$ Hz has a feedback factor of 101 and a bandwidth of only about 1 kHz, and the handout calls such a design "a foolish endeavor".

> **Worked example 8.12: bandwidth for gains of 100 and 10**
>
> Let $A_0 = 200{,}000$ and $f_p = 5$ Hz (gain-bandwidth product 1 MHz).
>
> Gain 100 ($\beta = 0.01$): feedback factor $1 + 2000 = 2001$; DC gain $200{,}000/2001 = 99.95$; bandwidth $5 \times 2001 = 10{,}005$ Hz $\approx 10$ kHz.
>
> Gain 10 ($\beta = 0.1$): feedback factor 20,001; DC gain 9.9995; bandwidth $5 \times 20{,}001 \approx 100$ kHz.
>
> At 50 kHz the gain-100 amplifier is well past its corner: $|A_v| = 200{,}000/\sqrt{2001^2 + (50{,}000/5)^2} = 200{,}000/10{,}198 = 19.6$. Meanwhile the gain-10 amplifier at 50 kHz is still within 11 per cent of 10. Figure 8.6 shows all three curves.

<!-- visual:f8-6 -->

In Figure 8.6 the open-loop gain falls at 20 dB per decade from its pole at 5 Hz. Each closed-loop curve runs flat at $1/\beta$ until it meets the open-loop line, then follows it down. The vertical gap between the open-loop line and a flat closed-loop line is the loop gain in dB, the decibel rule of Section 8.3 drawn as a picture; where the gap closes, the benefits of feedback are gone.

### Distortion and disturbances

Suppose the amplifier inside the loop is imperfect: at some output level it adds an unwanted voltage $D$ (harmonics from a curved transfer characteristic, crossover distortion from a Class B output stage, or hum). Model it as $v_{out} = Av_d + D$. With $v_d = v_{in} - \beta v_{out}$,

$$
v_{out} = A v_{in} - A\beta v_{out} + D
\quad\Longrightarrow\quad
v_{out} = \frac{A}{1 + A\beta}\,v_{in} + \frac{D}{1 + A\beta}.
$$

The signal is amplified by the closed-loop gain, and the disturbance is divided by the feedback factor. Because the distortion depends on the output level, the fair comparison is at the same output amplitude: the feedback amplifier reaches it with a larger input, and carries $1/(1 + A\beta)$ of the open-loop distortion. This is the course's "reduce distortion by the feedback factor" and the review sheet's "rejects disturbances". Chapter 7 used it: feedback around a Class B power stage shrinks its crossover distortion.

> **Worked example 8.13: cleaning up a discrete amplifier**
>
> A discrete amplifier has open-loop gain $A = 1000$ and, at 10 V peak output, 5 per cent distortion, so $D = 0.5$ V. Close a loop with $\beta = 0.09$. The feedback factor is $1 + 90 = 91$ and the closed-loop gain $1000/91 = 10.99$.
>
> At the same 10 V output, the distortion is $0.5/91 = 5.5$ mV, or 0.055 per cent. The input needed rose from 10 mV to about 0.91 V, which is the price: 91 times less gain in exchange for 91 times less distortion.

The model treats $D$ as independent of $v_d$, which is exact for an additive disturbance such as hum and accurate to first order for mild distortion. To see the full nonlinear picture, the interactive below uses a smooth saturating amplifier $v_{out} = V_s\tanh(A_0v_d/V_s)$ and plots its open-loop and closed-loop transfer curves. The readouts compare the *incremental* gain (the slope) at a chosen output level with the small-signal gain. Watch the open-loop slope collapse as the output approaches $V_s$, while the closed-loop slope barely moves until the open-loop slope itself becomes comparable to $1/\beta$.

<!-- visual:i8-2 -->

### The costs

The handout lists two disadvantages: "loss of gain; need more stages" and "greater tendency to oscillate". The review sheet says the same: feedback "can lead to oscillations and loss of stability, and reduces stage gain".

Loss of gain is the price we have been paying all chapter: the closed-loop gain is smaller than $A$ by the factor $1 + A\beta$. When you need a high gain with a wide bandwidth, the constant gain-bandwidth product forces you to split it across several stages (Exercise 17 quantifies this).

The tendency to oscillate is subtler. The single-pole model is never exact: a real op-amp, and any circuit built around it, has further poles at higher frequencies. Each pole delays the signal, contributing up to 90 degrees of phase lag. If at some frequency the total lag around the loop reaches 180 degrees, the subtraction at the summing junction becomes an addition: negative feedback has turned into positive feedback. If the loop gain magnitude $|A\beta|$ is still 1 or more at that frequency, a signal can circulate and grow, and the amplifier oscillates. The worst case is the largest $\beta$, the follower. That is why the course's Lab 6 warns that a feedback volume control works "only using op-amps that are compensated for gains down to one": the LF357 is compensated only for gains of 5 and above, and it "will oscillate as soon as the gain is turned down below 5". Chapter 10 treats compensation; Chapter 11 turns the same instability into a deliberate oscillator; and Chapter 7's supply-bus problem showed positive feedback arriving by an unintended path.

> **Key idea: the feedback ledger**
>
> Benefits, each by the feedback factor $1 + A\beta$: gain made insensitive to $A$; distortion and internal disturbances divided; input resistance multiplied (series input) or divided (shunt input); output resistance divided (voltage sampling); bandwidth multiplied. Costs: gain divided by the same factor, so more stages; and the risk of oscillation when phase lag turns the loop positive.

## 8.12 Exercises

Unless stated otherwise, the supplies are $\pm 15$ V and the output saturates at $\pm 13$ V; "5 per cent values" means the standard E24 series (10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91 times a power of ten).

1. **(Concept)** For each case, say whether $v_+ = v_-$ may be used, and why. (a) An inverting amplifier, $R_{in} = 10$ kΩ, $R_f = 100$ kΩ, $v_{in} = 0.5$ V. (b) The same amplifier with $v_{in} = 3$ V; find $v_-$. (c) An op-amp with a resistor from its output to its $+$ input, a resistor from the $+$ input to ground, and the signal on the $-$ input. (d) An op-amp with no feedback at all. (e) A non-inverting amplifier whose $+$ input is driven through a series capacitor with nothing else connected to that pin: does rule 2 still hold, and does the circuit work?
2. **(Computation)** An op-amp has $A = 150{,}000$ and saturates at $\pm 13.5$ V. (a) Over what range of $v_d$ is the output linear? (b) With a 0.8 mV input offset and both inputs grounded, what would the open-loop output be? (c) What output offset does the same 0.8 mV produce in a follower, and in a non-inverting amplifier with gain 101?
3. **(Computation)** A non-inverting amplifier has $R_1 = 1.0$ kΩ and $R_2 = 20$ kΩ. (a) Find its ideal gain. (b) Find the actual gain and the percentage error for $A = 20{,}000$, $100{,}000$ and $200{,}000$. (c) If $A$ halves from 200,000 to 100,000 with temperature, by what percentage does the closed-loop gain change? Check your answer against Theorem 8.2(b).
4. **(Computation)** The course's table of feedback factors. (a) For a 741 with $A = 100{,}000$, compute $1 + A\beta$ and the exact closed-loop gain for $\beta = 0.001, 0.01, 0.1, 1/\sqrt{10}, 1$. (b) At a frequency where $A$ has fallen to 10,000, what gain does the $\beta = 0.001$ design deliver, in decibels? (c) Check the decibel rule of Section 8.3 for $\beta = 0.01$. (d) An amplifier with $A = 2000$ has 4 per cent distortion at 8 V output. Feedback is added to make the closed-loop gain exactly 20. Find $\beta$, the feedback factor and the distortion at 8 V output.
5. **(Proof)** For an inverting adder with inputs $v_1, \ldots, v_n$ through $R_1, \ldots, R_n$, feedback resistor $R_f$, grounded $+$ input and finite open-loop gain $A$, prove that $v_{out} = -\dfrac{\sum_k (R_f/R_k)v_k}{1 + \left(1 + \sum_k R_f/R_k\right)/A}$. Evaluate for $R_f = R_1 = R_2 = 10$ kΩ, $v_1 = 1$ V, $v_2 = 0.5$ V, $A = 1000$, and find the voltage of the "virtual ground". Why does adding inputs reduce the loop gain?
6. **(Computation)** (Adapted from Problem Set 4.) A 12 V source drives node P through 3 kΩ; node P has 6 kΩ to ground and connects through 2.2 kΩ to the $-$ input of an inverting amplifier with $R_f = 10$ kΩ. (a) Reduce the input network to its Thevenin equivalent and find the golden-rule output. (b) What does the circuit actually output, and what is $v_-$ then? (c) Choose a 5 per cent $R_f$ for an output close to $-10$ V.
7. **(Design)** (Adapted from Lab 4, Experiment 3.) Design an inverting adder with $v_{out} = -(1.5v_1 + 3v_2)$ using 5 per cent values and $R_f = 30$ kΩ, and choose $R_4$ to minimize bias-current effects. Find $v_{out}$ for $v_1 = 5$ V, $v_2 = 1$ V, and for $v_1 = -2$ V, $v_2 = 0.5$ V. With $v_1 = 5$ V, how large may $v_2$ be before the output saturates?
8. **(Application)** (Adapted from Lab 4, Experiment 3.) A follower is driven through a 10 MΩ resistor and its gain is 3 dB down at 2.9 kHz. (a) Estimate the stray capacitance at the $+$ input. (b) A 10 MΩ, 12 pF scope probe is now attached to the $+$ input. Find the new low-frequency gain and $-3$ dB frequency. (c) Without the 10 MΩ resistor and with no coupling capacitor the follower works properly; why?
9. **(Proof)** (Adapted from Problem Set 4.) A non-inverting amplifier has a T network: $R_a$ from the $-$ input to ground, $R_b$ from the $-$ input to node $x$, $R_c$ from $x$ to ground, and $R_d$ from $x$ to the output. Prove that $v_{out}/v_{in} = (1 + R_b/R_a)(1 + R_d/R_c) + R_d/R_a$. Evaluate it when all four resistors equal $R$ (the problem-set case) and for $R_a = 10$ kΩ, $R_b = R_d = 100$ kΩ, $R_c = 1$ kΩ.
10. **(Concept)** (Adapted from Lab 6.) A "feedback gain control" replaces the feedback resistor of an amplifier by a potentiometer wired as a variable resistor $R_p$ from 0 upwards. (a) Why is this suitable as a volume control in an inverting amplifier but not in a non-inverting one? (b) At $R_p = 0$, what is the loop's feedback fraction in the inverting amplifier, and why must the op-amp then be "compensated for gains down to one"? (c) Why can turning the control change the output's DC level?
11. **(Computation)** A difference amplifier is meant to have $R_1 = R_2 = 20$ kΩ and $R_f = R_3 = 200$ kΩ, but the 1 per cent resistors come out at the worst combination $R_1 = 20.2$ kΩ, $R_2 = 19.8$ kΩ, $R_f = 198$ kΩ, $R_3 = 202$ kΩ. (a) Find $A_d$, $A_{cm}$ and the CMRR in dB. (b) Show that to first order in the tolerance $t$, $\text{CMRR} \approx (1 + k)/(4t)$ with $k = R_f/R_1$, and compare. (c) What output does a 5 V common-mode input alone produce?
12. **(Design)** Design a three-op-amp instrumentation amplifier with an overall gain of 100, using $R = 20$ kΩ, $R_3 = 10$ kΩ and $R_4 = 20$ kΩ. Find the exact $R_G$, the gain with the nearest 5 per cent value, and all three op-amp outputs for $v_1 = 2.000$ V, $v_2 = 2.010$ V.
13. **(Computation)** An op-amp with $r_{id} = 500$ kΩ, $r_o = 100$ Ω and $A = 50{,}000$ is used (a) as a non-inverting amplifier with gain 5 and (b) as a follower. Find the closed-loop input and output resistances in each case. (c) In case (a), by how much does the output voltage change when a 1 kΩ load is connected at 5 V output?
14. **(Application)** A transducer has a 20 kΩ source resistance. (a) What gain does an inverting amplifier with $R_{in} = 10$ kΩ, $R_f = 100$ kΩ give? (b) Someone "fixes" it by raising $R_f$ to 300 kΩ. What is the gain, and what happens if the source resistance drifts to 25 kΩ? (c) Propose a better single-op-amp circuit with gain 10 and give its gain with 5 per cent values.
15. **(Design)** Design a single-supply (9 V) AC-coupled non-inverting amplifier with midband gain 11 and an overall $-3$ dB frequency no higher than 20 Hz. Use $R_1 = 1$ kΩ, $R_2 = 10$ kΩ, $C_1$ in series with $R_1$, a 4.5 V reference node, a 100 kΩ bias resistor from that node to the $+$ input, and an input capacitor. State the DC output voltage and, assuming the output can come within 1.5 V of each rail, the largest undistorted input.
16. **(Application)** (Adapted from Problem Set 4.) A 12 V source drives node P through $R_s = 2$ kΩ. A 5.1 V Zener diode connects P to ground (cathode at P). Node P drives an inverting amplifier through $R_1$, with $R_2 = 2.2$ kΩ. Find $v_{out}$ and the Zener current for (a) $R_1 = 10$ kΩ and (b) $R_1 = 1$ kΩ. In each case state and check your assumption about the Zener.
17. **(Application)** An op-amp has $A_0 = 200{,}000$ and a single pole at 5 Hz. (a) Find the bandwidth of a single-stage amplifier with gain 1000. (b) Instead, cascade two identical non-inverting stages, each with ideal gain $\sqrt{1000}$. Find each stage's bandwidth, the overall gain and the overall $-3$ dB bandwidth. (c) Which of the course's "disadvantages of feedback" does this illustrate?

### Solutions

> **Solution 8.1**
>
> (a) Yes. The golden-rule output is $-10 \times 0.5 = -5$ V, inside the rails, and the feedback from output to $-$ input is negative, so the circuit settles in its linear region (Section 8.4).
>
> (b) No. The rules would demand $-30$ V, beyond the rails; the output saturates near $-13$ V. With the output stuck, $R_{in}$ and $R_f$ form a divider between 3 V and $-13$ V: $v_- = (100 \times 3 + 10 \times (-13))/110 = 170/110 = 1.55$ V, far from 0.
>
> (c) No. This is positive feedback: the stability argument of Section 8.4 shows any deviation from equilibrium grows, and the output runs to a rail (the Schmitt trigger of Lab 4).
>
> (d) No. Without feedback nothing forces $v_d$ towards zero; the output is at one rail or the other unless $|v_d|$ happens to be below $13\ \text{V}/A$ (Worked example 8.1). This is a comparator.
>
> (e) Rule 2 still holds to within the bias current, but that tiny current has nowhere to come from except the capacitor, which it charges steadily; $v_+$ drifts until the output hits a rail. The circuit violates the handout's corollary: always provide a DC path to both inputs.

> **Solution 8.2**
>
> (a) $|v_d| \le 13.5/150{,}000 = 9.0\times 10^{-5}$ V $= 90$ µV.
>
> (b) $150{,}000 \times 0.8$ mV $= 120$ V in principle; in practice the output sits at a rail.
>
> (c) An input offset acts like a small source in series with the $+$ input, so it is amplified by the non-inverting gain $1/\beta$. In a follower: $1 \times 0.8$ mV $= 0.8$ mV at the output. With gain 101: $101 \times 0.8$ mV $= 80.8$ mV. Feedback turns a hopeless open-loop offset into a small, predictable one.

> **Solution 8.3**
>
> (a) $1 + 20/1 = 21$, so $\beta = 1/21$.
>
> (b) $A_v = A/(1 + A/21)$. For $A = 20{,}000$: $A\beta = 952.4$, $A_v = 20{,}000/953.4 = 20.978$, error $-0.105$ per cent. For $A = 100{,}000$: $A\beta = 4762$, $A_v = 20.9956$, error $-0.021$ per cent. For $A = 200{,}000$: $A\beta = 9524$, $A_v = 20.9978$, error $-0.0105$ per cent. In each case the error is $-1/(1 + A\beta)$.
>
> (c) From (b), $(20.99559 - 20.99780)/20.99780 = -1.05\times 10^{-4}$, that is $-0.0105$ per cent. Theorem 8.2(b): $\dfrac{A_2 - A_1}{A_1}\cdot\dfrac{1}{1 + A_2\beta} = (-0.5)/(1 + 4762) = -1.05\times 10^{-4}$. They agree. A 50 per cent drop in $A$ moves the gain by about one part in ten thousand.

> **Solution 8.4**
>
> (a) With $A = 10^5$: $\beta = 0.001$ gives $1 + A\beta = 101$ and $A_v = 10^5/101 = 990.1$; $\beta = 0.01$ gives 1001 and 99.90; $\beta = 0.1$ gives 10,001 and 9.9990; $\beta = 1/\sqrt{10} = 0.3162$ gives $1 + 31{,}623 = 31{,}624$ and 3.1622; $\beta = 1$ gives 100,001 and 0.99999. These match the handout's table (which rounds 31,623 to 31,622).
>
> (b) $A_v = 10^4/(1 + 10^{-3}\times 10^4) = 10^4/11 = 909.1$, and $20\log_{10}909.1 = 59.2$ dB instead of 60 dB.
>
> (c) Loop gain $A\beta = 1000$ is 60 dB; the closed-loop gain 99.90 is 39.99 dB; the sum is 99.99 dB, against $20\log_{10}10^5 = 100$ dB. The rule is exact only in the limit $A\beta \gg 1$, and here it is good to 0.01 dB.
>
> (d) The closed-loop gain must be $A/(1 + A\beta) = 20$, so $1 + A\beta = A/20 = 100$, giving $A\beta = 99$ and $\beta = 99/2000 = 0.0495$. (Equivalently $\beta = 1/20 - 1/2000$.) The feedback factor is 100. At the same 8 V output the distortion falls by 100, from 4 per cent to 0.04 per cent. Note the identity $1 + A\beta = A/A_v$: the feedback factor is simply the gain you gave up.

> **Solution 8.5**
>
> The $+$ input is grounded, so $v_{out} = A(0 - v_-)$ and $v_- = -v_{out}/A$. Rule 2 still holds (no current into the pin), so KCL at the $-$ node reads
>
> $\sum_k \dfrac{v_k - v_-}{R_k} = \dfrac{v_- - v_{out}}{R_f}$.
>
> Multiply by $R_f$ and collect the $v_-$ terms: $\sum_k \dfrac{R_f}{R_k}v_k = v_-\left(1 + \sum_k\dfrac{R_f}{R_k}\right) - v_{out}$. Substitute $v_- = -v_{out}/A$:
>
> $\sum_k \dfrac{R_f}{R_k}v_k = -v_{out}\left(1 + \dfrac{1 + \sum_k R_f/R_k}{A}\right)$,
>
> which rearranges to the stated result. As $A \to \infty$ it becomes the ideal adder.
>
> Numbers: $\sum (R_f/R_k)v_k = 1 + 0.5 = 1.5$ V and $1 + \sum R_f/R_k = 3$, so $v_{out} = -1.5/(1 + 3/1000) = -1.4955$ V. The virtual ground sits at $v_- = -v_{out}/A = 1.4955/1000 = 1.50$ mV.
>
> The feedback fraction is the divider from the output to the $-$ node with all sources grounded: $R_f$ against $R_1 \parallel R_2 \parallel \cdots$, giving $\beta = 1/(1 + \sum R_f/R_k)$. Every extra input resistor shunts more of the fed-back signal to ground, so $\beta$ and the loop gain $A\beta$ fall. Here $\beta = 1/3$ although each individual input has a gain of only 1.

> **Solution 8.6**
>
> (a) Seen from the 2.2 kΩ resistor's far end, node P is a divider: $V_{Th} = 12 \times 6/(3 + 6) = 8$ V, and the resistance at P with the source shorted is $3\ \text{kΩ} \parallel 6\ \text{kΩ} = 2$ kΩ, so including the series 2.2 kΩ, $R_{Th} = 4.2$ kΩ. The golden rules give $v_{out} = -R_f V_{Th}/R_{Th} = -10 \times 8/4.2 = -19.05$ V.
>
> (b) That is beyond $-13$ V, so the op-amp saturates: $v_{out} \approx -13$ V. Rule 1 fails. The Thevenin source (8 V behind 4.2 kΩ) and $R_f$ (to $-13$ V) form a divider: $v_- = (8 \times 10 + (-13) \times 4.2)/(4.2 + 10) = 25.4/14.2 = 1.79$ V.
>
> (c) For $-10$ V: $R_f = 10 \times 4.2/8 = 5.25$ kΩ. The nearest 5 per cent value is 5.1 kΩ, giving $-5.1 \times 8/4.2 = -9.71$ V. (The official Problem Set 4 solution follows the same Thevenin route for its own network.)

> **Solution 8.7**
>
> Weights $R_f/R_1 = 1.5$ and $R_f/R_2 = 3$ with $R_f = 30$ kΩ give $R_1 = 20$ kΩ and $R_2 = 10$ kΩ, both standard values.
>
> $R_4 = R_f \parallel R_1 \parallel R_2 = 1/(1/30 + 1/20 + 1/10)$ kΩ $= 1/(0.18333)$ kΩ $= 5.45$ kΩ; use 5.6 kΩ (or 5.1 kΩ).
>
> $v_1 = 5$, $v_2 = 1$: $v_{out} = -(7.5 + 3) = -10.5$ V, inside the rails.
>
> $v_1 = -2$, $v_2 = 0.5$: $v_{out} = -(-3 + 1.5) = +1.5$ V.
>
> Saturation: $|{-(7.5 + 3v_2)}| \le 13$ requires $v_2 \le (13 - 7.5)/3 = 1.83$ V. Lab 4's advice not to drive the output into saturation "with large input voltages" is exactly this check.

> **Solution 8.8**
>
> (a) $C = 1/(2\pi \times 10^7 \times 2900) = 5.5\times 10^{-12}$ F $= 5.5$ pF.
>
> (b) At low frequency the probe's 10 MΩ and the 10 MΩ source form a divider, so the gain becomes 0.5. For the corner, replace the source and divider by their Thevenin equivalent: resistance $10\ \text{MΩ} \parallel 10\ \text{MΩ} = 5$ MΩ, driving the total capacitance $5.5 + 12 = 17.5$ pF. The corner is $1/(2\pi \times 5\times 10^6 \times 17.5\times 10^{-12}) = 1.82$ kHz. The probe halves the signal and lowers the bandwidth.
>
> (c) The function generator's output is a low-resistance DC path from the $+$ input to ground, so the input bias current has somewhere to flow. A coupling capacitor would break that path (Solution 8.1(e)).

> **Solution 8.9**
>
> Rules: $v_- = v_{in}$ and no current enters the $-$ pin. The current in $R_a$ (from the $-$ node to ground) is $v_{in}/R_a$, and it must arrive through $R_b$, so $v_x = v_{in} + R_b\,(v_{in}/R_a) = v_{in}(1 + R_b/R_a)$.
>
> KCL at $x$: the current arriving through $R_d$ from the output equals the current leaving through $R_b$ (towards the $-$ node) plus that through $R_c$ (to ground): $i_d = v_{in}/R_a + v_x/R_c$. Then $v_{out} = v_x + R_d\,i_d$:
>
> $v_{out} = v_{in}(1 + R_b/R_a) + R_d\left(\dfrac{v_{in}}{R_a} + \dfrac{v_{in}(1 + R_b/R_a)}{R_c}\right) = v_{in}\left[(1 + R_b/R_a)(1 + R_d/R_c) + R_d/R_a\right]$.
>
> All equal to $R$: $(2)(2) + 1 = 5$, the value in the official solution (which finds $v_x = 2v_i$, currents $v_i/R$ and $2v_i/R$, and $v_o = 5v_i$).
>
> $R_a = 10$k, $R_b = R_d = 100$k, $R_c = 1$k: $(1 + 10)(1 + 100) + 10 = 1111 + 10 = 1121$. A gain over 1000 with nothing larger than 100 kΩ.

> **Solution 8.10**
>
> (a) Inverting: $A_v = -R_p/R_{in}$, which runs from 0 (silence) upwards as $R_p$ increases. Non-inverting: $A_v = 1 + R_p/R_1 \ge 1$; at the bottom of the control the signal still passes at full input level, so you cannot turn it down.
>
> (b) With $R_p = 0$ the feedback fraction is $\beta = R_{in}/(R_{in} + 0) = 1$, the same as a follower: the largest possible loop gain, and the case most prone to oscillation (Section 8.11). Only an op-amp compensated to be stable at $\beta = 1$ ("gains down to one") is safe; the lab's LF357, compensated only for gains of 5 and above, oscillates.
>
> (c) The op-amp's offset voltage reaches the output multiplied by the noise gain $1 + R_p/R_{in}$ (Solution 8.2(c)), and bias current through $R_p$ adds $I_BR_p$. Both change as $R_p$ changes, so the DC output level shifts with the control setting (Lab 6's Question 1.2).

> **Solution 8.11**
>
> (a) $a_1 = R_f/R_1 = 198/20.2 = 9.8020$. $a_2 = (1 + 9.8020)\times 202/(19.8 + 202) = 10.8020 \times 0.91073 = 9.8377$. So $A_{cm} = a_2 - a_1 = 0.03571$, $A_d = (a_1 + a_2)/2 = 9.8198$ and $\text{CMRR} = 9.8198/0.03571 = 275$, that is $20\log_{10}275 = 48.8$ dB.
>
> (b) Let each resistor be off by $\pm t$ in the worst direction. Then $a_1 = k(1 - t)/(1 + t) \approx k(1 - 2t)$. The $+$ side ratio is $R_3/R_2 = k(1 + t)/(1 - t) \approx k(1 + 2t)$, so $R_3/(R_2 + R_3) \approx \dfrac{k(1 + 2t)}{1 + k + 2kt} \approx \dfrac{k}{1 + k} + \dfrac{2kt}{(1 + k)^2}$ (first-order Taylor expansion). Multiplying by $1 + a_1 \approx (1 + k) - 2kt$ and keeping first-order terms:
>
> $a_2 \approx k + \dfrac{2kt}{1 + k} - \dfrac{2k^2t}{1 + k}$.
>
> Then $A_{cm} = a_2 - a_1 \approx \dfrac{2kt + 2kt(1 + k) - 2k^2t}{1 + k} = \dfrac{4kt}{1 + k}$, and with $A_d \approx k$, $\text{CMRR} \approx (1 + k)/(4t)$. For $k = 10$, $t = 0.01$: $11/0.04 = 275$, matching (a); $A_{cm} \approx 0.0364$ against the exact 0.0357.
>
> (c) $0.03571 \times 5 = 0.179$ V, which would swamp a small differential signal.

> **Solution 8.12**
>
> The second stage gives $R_4/R_3 = 2$, so the first stage must give 50: $1 + 2R/R_G = 50$, $R_G = 2 \times 20\ \text{kΩ}/49 = 816$ Ω. With 820 Ω: $1 + 40{,}000/820 = 49.78$, overall $2 \times 49.78 = 99.56$, 0.44 per cent low.
>
> Outputs: $i = (2.010 - 2.000)/820 = 12.2$ µA, $Ri = 0.2439$ V. So $v_{o1} = 2.000 - 0.2439 = 1.756$ V, $v_{o2} = 2.010 + 0.2439 = 2.254$ V, and $v_{out} = 2 \times (2.254 - 1.756) = 0.996$ V. The 2 V common-mode level passes through the first stage at unity gain and is then rejected by the difference stage.

> **Solution 8.13**
>
> (a) $\beta = 1/5$, $1 + A\beta = 1 + 10{,}000 = 10{,}001$. $R_{in,cl} = 500\ \text{kΩ} \times 10{,}001 = 5.0$ GΩ; $R_{out,cl} = 100/10{,}001 = 0.0100$ Ω $= 10$ mΩ. (The gain itself is $5/(1 + 5/50{,}000) = 4.9995$.)
>
> (b) $\beta = 1$, $1 + A = 50{,}001$: $R_{in,cl} = 25$ GΩ, $R_{out,cl} = 100/50{,}001 = 2.0$ mΩ.
>
> (c) At 5 V the load draws 5 mA; the output falls by $0.0100\ \Omega \times 5\ \text{mA} = 50$ µV, one part in $10^5$. Without feedback the drop across $r_o = 100$ Ω would be 0.5 V per 5 mA (in fact the op-amp open loop would not be linear at all).

> **Solution 8.14**
>
> (a) $-100/(20 + 10) = -3.33$.
>
> (b) $-300/(20 + 10) = -10$ exactly, but only for 20 kΩ: at 25 kΩ it becomes $-300/35 = -8.57$, 14 per cent low. The gain now depends on the source, which is what feedback was meant to prevent.
>
> (c) A non-inverting amplifier draws no current from the transducer, so its 20 kΩ drops nothing: $R_1 = 10$ kΩ, $R_2 = 91$ kΩ (5 per cent) give $1 + 9.1 = 10.1$, independent of the source resistance.

> **Solution 8.15**
>
> Gain: $1 + 10/1 = 11$ at midband.
>
> Feedback capacitor: $C_1$ in series with $R_1$ makes the DC gain 1. The network gain $(1 + j2\pi f(R_1 + R_2)C_1)/(1 + j2\pi fR_1C_1)$ has its pole at $1/(2\pi R_1C_1)$; with $C_1 = 10$ µF that is $1/(2\pi \times 10^3 \times 10^{-5}) = 15.9$ Hz (its zero is at $1/(2\pi \times 11\ \text{kΩ} \times 10\ \text{µF}) = 1.45$ Hz).
>
> Bias: a divider of two equal resistors (10 kΩ each, say) from 9 V with a 10 µF capacitor to ground makes a quiet 4.5 V node; 100 kΩ from it to the $+$ input supplies the bias current and sets the midband input resistance, 100 kΩ.
>
> Input capacitor: with 100 kΩ, $C_{in} = 0.22$ µF gives $1/(2\pi \times 10^5 \times 0.22\times 10^{-6}) = 7.23$ Hz.
>
> Overall corner: solving $|H(f)| = 1/\sqrt{2}$ for the product of the input high-pass and the feedback network (normalized to 11) gives 18.4 Hz, below 20 Hz. (The two corners, 7.23 Hz and 15.9 Hz, combine to a point above either, which is why the input corner was placed well below 20 Hz.)
>
> DC output: 4.5 V (DC gain 1 times the 4.5 V at the $+$ input). Swing: 1.5 V to 7.5 V, that is $\pm 3$ V, so the largest input is $3/11 = 0.27$ V peak.

> **Solution 8.16**
>
> The $-$ input is a virtual ground, so $R_1$ acts as a resistor from P to ground and $v_{out} = -R_2\,(v_P/R_1)$.
>
> (a) Assume breakdown: $v_P = 5.1$ V. Then $i_1 = 5.1/10\text{k} = 0.51$ mA, the source current is $(12 - 5.1)/2\text{k} = 3.45$ mA, and the Zener takes $3.45 - 0.51 = 2.94$ mA. Positive, so the assumption holds. $v_{out} = -2.2 \times 5.1/10 = -1.122$ V.
>
> (b) Assume breakdown: $i_1 = 5.1/1\text{k} = 5.1$ mA but only 3.45 mA is available, so $i_Z = -1.65$ mA. In breakdown the Zener current can only flow from cathode to anode (positive in our convention), so the assumption is false (the same conclusion the official solution reaches for its own numbers). With the Zener off: $i = 12/(2\text{k} + 1\text{k}) = 4$ mA, $v_P = 4$ V, below 5.1 V, consistent, and $v_{out} = -2.2\ \text{kΩ} \times 4\ \text{mA} = -8.8$ V, inside the rails. $i_Z = 0$.

> **Solution 8.17**
>
> (a) $1 + A_0\beta = 1 + 200{,}000/1000 = 201$; bandwidth $5 \times 201 = 1005$ Hz.
>
> (b) Each stage: $\beta = 1/31.62$, $1 + A_0\beta = 1 + 6324.6 = 6325.6$, bandwidth $5 \times 6325.6 = 31.6$ kHz, DC gain $200{,}000/6325.6 = 31.618$; overall gain $31.618^2 = 999.7$. Two identical single-pole stages give $|H| = 1/(1 + (f/f_1)^2)$; setting this to $1/\sqrt{2}$ gives $1 + (f/f_1)^2 = \sqrt{2}$, so $f = f_1\sqrt{\sqrt{2} - 1} = 0.6436 \times 31.63$ kHz $= 20.4$ kHz, twenty times the single-stage bandwidth.
>
> (c) "Loss of gain; need more stages": the gain-bandwidth product is fixed per op-amp, so wide bandwidth at high gain costs extra stages.

## 8.13 Summary

An op-amp is a differential amplifier with a huge, unreliable open-loop gain $A$. Used alone it saturates at the slightest input; wrapped in negative feedback that returns a fraction $\beta$ of the output to the inverting input, it becomes an amplifier with gain $A/(1 + A\beta)$, which for large loop gain $A\beta$ is $1/\beta$, fixed by resistors. Letting $A \to \infty$ gives the golden rules: with negative feedback the output makes $v_+ = v_-$, and the inputs draw no current (but must have a DC path). The rules give the non-inverting gain $1 + R_2/R_1$ and the follower, the inverting gain $-R_f/R_{in}$ about a virtual ground, the adder $-\sum (R_f/R_k)v_k$ by superposition, the difference amplifier $(R_f/R_1)(v_2 - v_1)$ for matched ratios, and the instrumentation amplifier. Finite gain brings back the feedback factor $1 + A\beta$, which multiplies every benefit: gain stability, reduced distortion, raised input or lowered output impedance, and wider bandwidth, at the cost of gain and the risk of oscillation.

Remember:

- Closed-loop gain $A/(1 + A\beta)$; error about $1/(A\beta)$; sensitivity to $A$ divided by $1 + A\beta$.
- Golden rules: $v_+ = v_-$ only with negative feedback and an unsaturated output; no input current, but always a DC path to both inputs.
- Non-inverting $1 + R_2/R_1$ (at least 1, input resistance huge); inverting $-R_f/R_{in}$ (input resistance $R_{in}$); source resistance adds to $R_{in}$.
- Inverting and non-inverting amplifiers with the same $\beta$ have the same loop gain.
- The difference amplifier's CMRR is set by resistor matching; the instrumentation amplifier fixes its input resistance and gain-setting problems.
- Series feedback raises, shunt feedback lowers the impedance it connects to, by $1 + A\beta$.
- Gain times bandwidth is constant for a single-pole op-amp; check every answer against the rails.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007 (https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/). All handouts by Ron Roscoe.
- Handout "Feedback: the golden rules of op-amps" (one page: the golden rules after Horowitz and Hill, benefits and disadvantages of feedback, table of feedback factors for a 741).
- Handout "Feedback" (five pages: series-shunt non-inverting amplifier with finite open-loop gain, the feedback factor, the effect of feedback on impedances and bandwidth with the 741 example, series-series feedback).
- Handouts "Inverting amplifier gain derivation: virtual ground concept", "Non-inverting amplifier gain derivation with finite open-loop gain analysis", "Non-inverting amplifier gain analysis using finite open-loop gain examples", "Ideal op-amp assumptions and reality", and "Inverting amplifier offset due to bias current".
- Laboratory No. 4, Experiment 3 (inverting adder, voltage follower, Questions 3.1 and 3.2, stray-capacitance measurement); Laboratory No. 6 (feedback gain control and summing amplifier in the audio mixer).
- Problem Set 4 (problems from Johnson and Jayakumar, Operational Amplifier Circuits: Design and Application, and from Neamen, Microelectronic Circuit Analysis and Design, 3rd ed., Chapter 9) and its official solutions. Exercises 6, 9 and 16 are adapted from Problems 1, 4 and 5 with new numbers or generalized networks; the solutions here are the author's own.
- Quiz 2 review sheet (ideal op-amp assumptions, configurations, difference amplifier, single-supply biasing, offset resistors, adder, benefits of feedback). Syllabus topics VII.A, VII.B and VII.E and the readings list (Neamen Chapter 9 and Sections 12.1 to 12.7; Johnson and Jayakumar), supplementary and not reproduced.
- Horowitz and Hill, The Art of Electronics, page 177, as quoted in the course handouts (the golden rules).
- Supplementary, author-derived (standard results, not in the course materials as derivations): the stability argument of Section 8.4, the inverting finite-gain derivation and T-network analysis of Section 8.6, the instrumentation amplifier of Section 8.8, the proof of Theorem 8.3, the single-pole bandwidth derivation and the additive distortion model of Section 8.11, and the cascade bandwidth of Exercise 17. Device parameters used in examples ($r_{id}$, $r_o$, pole frequencies, saturation levels) are assumptions for illustration, not data-sheet values.
- Exercises 7, 8 and 10 follow Lab 4 and Lab 6 procedures and questions with new numbers where applicable; the others are original.
