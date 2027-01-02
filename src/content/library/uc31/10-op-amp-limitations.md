## 10.1 Three surprises on the bench

Build the simplest op-amp circuit of the course, the inverting amplifier of Lab 4 with an LM741, two 15 kΩ resistors and a 7.5 kΩ resistor from the non-inverting input to ground. Chapter 8's golden rules predict a gain of exactly $-1$ at every frequency and every amplitude, and an output of exactly 0 V when the input is grounded. Then switch on the supplies and look.

First, with the input grounded, the output is not zero. The lab sheet warns that it "will probably differ by some number of millivolts from zero". Second, when you raise the frequency of a small sine wave, the output eventually shrinks; and when you change the feedback resistor to 150 kΩ to get a gain of $-10$, the frequency at which it shrinks drops by a factor of about 5.5, not 10. Third, when you push a larger signal through at high frequency, the sine wave turns into a triangle, and no amount of careful resistor choice brings it back.

None of this means the golden rules are wrong. It means the op-amp is not the ideal device those rules describe. The course's handout "Ideal op-amp assumptions and reality" lists, for signals, infinite open-loop gain, infinite open-loop bandwidth, infinite input resistance, zero output resistance, infinite output current, infinite slew rate, infinite common-mode rejection, infinite power-supply rejection and an unlimited output range; and, for DC, zero input bias currents, zero offset current and zero offset voltage. Every item on both lists is false for a real part. This chapter takes them one at a time, following the course syllabus's list of op-amp limitations, and for each one answers four questions: what physical fact causes it, how to add it to the circuit model, how big its effect is in a real circuit, and what a designer does about it. The last section turns the answers into a procedure for choosing an op-amp.

One idea will organise almost everything. In Chapter 8 we called $\beta$ the fraction of the output fed back to the inverting input. Its reciprocal,

$$
G_n = \frac{1}{\beta},
$$

is called the **noise gain** of the circuit. For both the non-inverting and the inverting amplifier built from $R_{in}$ (or $R_1$) to ground and $R_f$ (or $R_2$) from the output,

$$
\beta = \frac{R_{in}}{R_{in} + R_f}, \qquad G_n = 1 + \frac{R_f}{R_{in}} .
$$

For the non-inverting amplifier $G_n$ is also the signal gain. For the inverting amplifier it is not: the signal gain is $-R_f/R_{in}$, but the noise gain is still $1 + R_f/R_{in}$. The name comes from the fact that any small unwanted voltage that appears *in series with the op-amp's input terminals* (an offset, a noise voltage, the error caused by finite gain) reaches the output multiplied by $G_n$, whatever the signal gain happens to be. Lab 4 says exactly this about the offset: it behaves like a source in series with the non-inverting input, and "the gain is two for a voltage applied to the non-inverting input" even though the signal gain is $-1$. Keep $G_n$ in mind; it answers the "why 5.5 and not 10?" puzzle twice in this chapter.

| Imperfection | Added to the model as | Where it bites |
|---|---|---|
| Finite, falling open-loop gain | $A(f)$ instead of $\infty$ | gain accuracy, bandwidth (10.2, 10.3) |
| Slew rate | a limit on $dv_{out}/dt$ | large, fast signals (10.4) |
| Bias and offset currents | current sources at each input | DC error with large resistors (10.5) |
| Offset voltage and drift | a voltage source in series with an input | DC error with high noise gain (10.6) |
| Common-mode and input limits | $A_{cm}$, input range, $r_{id}$ | followers, high source resistance (10.7) |
| Output limits | rails, current limit, $r_o$ | heavy loads, full swing (10.8) |
| Extra poles | $A(f)$ with two or more poles | oscillation, ringing; cured by compensation (10.9) |

## 10.2 Finite open-loop gain, and reading it from the data sheet

### The result we already have

Chapter 8 (Theorem 8.1) derived the closed-loop gain of the non-inverting amplifier from the three equations $v_{out} = A v_d$, $v_{fb} = \beta v_{out}$, $v_{in} = v_d + v_{fb}$:

$$
A_v = \frac{A}{1 + A\beta} = \frac{1}{\beta}\cdot\frac{1}{1 + \dfrac{1}{A\beta}} .
$$

The course handout "Non-inverting amplifier gain derivation with finite open-loop gain analysis" states the assumptions behind the ideal result $1 + R_2/R_1$ (infinite input impedance, zero voltage between the inputs) and adds that they "hold for $A \gg A_V$". The finite-gain formula makes that precise: the closed-loop gain falls short of $1/\beta$ by the fraction $1/(1 + A\beta)$, and $A\beta = A/G_n$ is the ratio of the open-loop gain to the noise gain.

The inverting amplifier obeys the same law with the same $\beta$. Chapter 8 showed that

$$
A_v = -\frac{R_f}{R_{in}}\cdot\frac{1}{1 + \dfrac{1}{A\beta}}, \qquad \beta = \frac{R_{in}}{R_{in} + R_f} .
$$

The correction factor $1/(1 + 1/(A\beta))$ is identical for the two configurations. That is the first appearance of the noise gain: what controls accuracy is $A$ compared with $1 + R_f/R_{in}$, not with the signal gain.

What Chapter 8 did not do is ask *which* $A$ to use. On a data sheet $A$ is a curve, not a number, and the curve falls steeply with frequency. This section learns to read the curve and then shows that the number you read is only half of the story.

### Reading gain in decibels

Manufacturers plot the open-loop gain in decibels against frequency on a logarithmic axis. The course's Quiz 2 reproduces such a plot for the LF356 and LF357, with the vertical axis labelled "AVOL, open-loop voltage (dB)" from $-10$ to 110 dB and frequency from 10 Hz to 10 MHz. The conversion between a voltage ratio $A$ and decibels is the one Chapter 1 introduced and the Quiz 2 review sheet repeats:

$$
A_{\text{dB}} = 20\log_{10} A, \qquad A = 10^{A_{\text{dB}}/20} .
$$

Every 20 dB is a factor of 10 in voltage; 6 dB is close to a factor of 2 (exactly $10^{6/20} = 1.995$); 3 dB is a factor of $\sqrt 2$ to within 0.2 per cent. So 100 dB is $10^{5}$, 60 dB is $10^{3}$, and 42 dB is $10^{42/20} = 10^{2.1} = 125.9$. To read a value, find the frequency on the horizontal axis (remembering that the divisions between 1 k and 10 k are 2 k, 3 k and so on, crowded towards the right), go up to the curve and across to the dB scale, then convert.

The course's handout "Non-inverting amplifier gain analysis using finite open-loop gain examples" does exactly this on the open-loop frequency-response curve of a 741 data sheet. It reads about 100 dB at 1 Hz, 60 dB at 1 kHz and 42 dB at 10 kHz, and evaluates a gain-100 amplifier ($R_2 = 100$ kΩ, $R_1 = 1$ kΩ, so strictly $G_n = 101$, and $\beta \approx 0.01$) at each frequency:

- At 1 Hz, $A = 10^{5}$: $A_v = 10^{5}/(1 + 10^{5}\times 0.01) = 10^{5}/1001 = 99.9$, essentially 40 dB.
- At 1 kHz, $A = 1000$: $A_v = 1000/(1 + 10) = 90.9$, or 39.2 dB.
- At 10 kHz, $A = 126$: $A_v = 126/2.26 = 55.8$, or 34.9 dB.

Each example ends with the bookkeeping rule of Chapter 8: loop gain in dB plus closed-loop gain in dB equals open-loop gain in dB (60 + 40 = 100 at 1 Hz; 20 + 40 = 60 at 1 kHz). At 10 kHz the handout writes 2 dB of loop gain plus 40 dB "closed-loop gain" equals 42 dB; notice that the rule holds there with the *ideal* gain of 40 dB, because the rule is exact for $20\log(A\beta) + 20\log(1/\beta) = 20\log A$, while the actual closed-loop gain has already fallen to 34.9 dB. When the loop gain is only 2 dB, the ideal gain is no longer a good description.

<!-- visual:f10-1 -->

Figure 10.1 draws the situation. The falling line is a single-pole model of the 741's open-loop gain (100 dB, pole at 10 Hz); the three dots are the handout's readings. The horizontal dashed line at 40 dB is the ideal closed-loop gain. At each frequency the vertical distance between the open-loop curve and the dashed line is the loop gain in dB. Where the two meet, near 10 kHz, the loop gain is gone, and the closed-loop curve (solid) bends down to follow the open-loop line.

### The number on the curve is a magnitude: phase matters

The handout's arithmetic treats $A$ as a real positive number. But the gain of an amplifier with a falling response is a *complex* number: it has a phase as well as a magnitude. For the single-pole model of Chapter 8,

$$
A(f) = \frac{A_0}{1 + jf/f_p},
$$

with $A_0$ the DC gain, $f_p$ the pole frequency and $j = \sqrt{-1}$. Far above the pole, $f \gg f_p$, the 1 in the denominator is negligible and

$$
A(f) \approx \frac{A_0}{jf/f_p} = -j\,\frac{A_0 f_p}{f} .
$$

Here we used $1/j = -j$. The factor $-j$ means a phase lag of 90 degrees: the op-amp's output lags its differential input by a quarter cycle over almost the whole frequency range where we use it. Now redo the 1 kHz example with $A = -1000j$ and $\beta = 0.01$:

$$
A_v = \frac{-1000j}{1 - 10j}, \qquad |A_v| = \frac{1000}{\sqrt{1^2 + 10^2}} = \frac{1000}{10.05} = 99.5 .
$$

The magnitude of $1 - 10j$ is $\sqrt{1 + 100}$ by Pythagoras, because its real and imaginary parts are at right angles. The handout's real-number version added them as if they were in line: $1 + 10 = 11$. With the phase included, the gain at 1 kHz is 99.5 (39.96 dB), not 90.9. At 10 kHz, with $|A| = 126$ at a phase of $-90$ degrees, $|1 + A\beta| = \sqrt{1 + 1.26^2} = 1.609$ and $|A_v| = 126/1.609 = 78.3$ (37.9 dB) instead of 55.8.

Which answer should you trust? The phase-aware one, provided the open-loop phase really is close to $-90$ degrees at that frequency, which is true for internally compensated op-amps such as the 741 between roughly ten times the first pole and a large fraction of the unity-gain frequency. But the handout's real arithmetic is not simply wrong: it is a guaranteed *lower bound*.

> **Theorem 10.1 (real arithmetic is pessimistic)**
>
> Let $A = |A|e^{j\phi}$ with any phase $\phi$, and let $\beta > 0$. Then $|1 + A\beta| \le 1 + |A|\beta$, so $|A_v| = \dfrac{|A|}{|1 + A\beta|} \ge \dfrac{|A|}{1 + |A|\beta}$.

**Proof.** The triangle inequality for complex numbers says $|z_1 + z_2| \le |z_1| + |z_2|$. With $z_1 = 1$ and $z_2 = A\beta$, $|1 + A\beta| \le 1 + |A|\beta$. Dividing the positive number $|A|$ by the smaller denominator gives a larger quotient. Equality holds only when $A\beta$ is real and positive, $\phi = 0$. ∎

So using magnitudes alone, as the handout does, always *under*estimates the closed-loop gain. For a worst-case check of whether an amplifier meets a gain specification, that is a safe direction to be wrong in. For predicting what you will measure, use the phase. (When the open-loop phase goes *beyond* $-90$ degrees, as it does near a second pole, the bound can be beaten by a wide margin: the closed-loop gain exceeds the ideal $1/\beta$ whenever $|A\beta| > |1 + A\beta|$, which happens exactly when $\operatorname{Re}(A\beta) < -\tfrac12$. That is the peaking of Section 10.9.)

> **Worked example 10.1: the same amplifier at three frequencies, with phase**
>
> An op-amp has $A_0 = 200{,}000$ (106 dB) and a single pole at $f_p = 20$ Hz. It is wired as a non-inverting amplifier with $R_1 = 1$ kΩ and $R_2 = 49$ kΩ, so $\beta = 1/50 = 0.02$ and the ideal gain is 50.
>
> *At DC:* $A\beta = 4000$ and $A_v = 200{,}000/4001 = 49.9875$, an error of $-0.025$ per cent.
>
> *At 10 kHz:* $f/f_p = 500$, so $A = 200{,}000/(1 + 500j)$ with $|A| = 200{,}000/\sqrt{1 + 250{,}000} = 400.0$ (52 dB) at a phase of $-\arctan 500 = -89.9$ degrees. Real arithmetic would give $400/(1 + 8) = 44.4$. With the phase, $A\beta \approx -8j$ and $|1 + A\beta| \approx \sqrt{1 + 64} = 8.06$, so $|A_v| \approx 400/8.06 = 49.6$. The exact complex computation gives $|A_v| = 49.60$ at a phase of $-7.1$ degrees.
>
> *At 100 kHz:* $|A| = 40.0$; real arithmetic gives $40/1.8 = 22.2$; the exact value is $|A_v| = 31.2$, at $-51.3$ degrees.
>
> Sanity check by the gain-bandwidth result of the next section: the closed-loop bandwidth is $f_p(1 + A_0\beta) = 20\times 4001 = 80{,}020$ Hz, and a single-pole response with DC gain 49.99 gives $49.99/\sqrt{1 + (100{,}000/80{,}020)^2} = 31.2$ at 100 kHz. The two methods agree.

### How much open-loop gain is enough?

Turn the formula around. If the closed-loop gain must be within a fraction $\varepsilon$ of $1/\beta$ at frequency $f$, then we need $1/(1 + A\beta) \le \varepsilon$ in the real (pessimistic) arithmetic, that is

$$
|A(f)| \ge \frac{1 - \varepsilon}{\varepsilon}\,G_n \approx \frac{G_n}{\varepsilon} .
$$

For 1 per cent accuracy you need an open-loop gain about 100 times the noise gain, 40 dB of loop gain, at the highest frequency of interest. With a $-90$ degree open-loop phase the requirement for *magnitude* accuracy is much milder. Write $x = |A|\beta$; then $|1 + A\beta| = \sqrt{1 + x^2}$ and the ratio of actual to ideal gain is $x/\sqrt{1 + x^2} = 1/\sqrt{1 + 1/x^2}$. Requiring this to be at least $1 - \varepsilon$ and solving for $x$ gives $x \ge 1/\sqrt{1/(1 - \varepsilon)^2 - 1}$, which is about $1/\sqrt{2\varepsilon}$ for small $\varepsilon$: $|A|\beta \ge 7.0$ for 1 per cent. But the phase of the closed-loop gain then errs by $\arctan(1/(|A|\beta))$, about 8 degrees, which matters in filters and in anything that subtracts two signals. A loop gain of 40 dB is a sound rule of thumb for "the ideal formula is accurate here".

## 10.3 Gain-bandwidth product

### The single-pole op-amp

Why does the open-loop gain fall at all? Chapter 8 gave the short answer: internally compensated op-amps such as the 741 are deliberately built to behave like a single-pole low-pass system. The Quiz 2 review sheet describes the op-amp as "a one pole system with high DC gain, a long time constant producing a low frequency dominant pole which results in a high unity gain frequency". Section 10.9 explains why manufacturers do this on purpose; here we use its consequences.

In the model $A(f) = A_0/(1 + jf/f_p)$, the magnitude is

$$
|A(f)| = \frac{A_0}{\sqrt{1 + (f/f_p)^2}} .
$$

Below $f_p$ it is flat at $A_0$. Far above, $|A| \approx A_0 f_p/f$: doubling the frequency halves the gain, which is $-6$ dB per octave or $-20$ dB per decade. The product of gain and frequency on that slope is the constant

$$
f_T = A_0 f_p ,
$$

called the **gain-bandwidth product** (GBW) or the **unity-gain frequency**, because it is the frequency at which $|A| = 1$ (to within a fraction $f_p/f_T$, which is negligible). For the 741 model, $A_0 = 10^{5}$ and $f_p = 10$ Hz give $f_T = 1$ MHz. The handout's readings fit this to within reading accuracy: at 1 kHz the model gives $10^{6}/10^{3} = 1000$ (60 dB, exactly the reading) and at 10 kHz it gives 100 (40 dB) against the 42 dB read from the real curve, whose slope is not perfectly uniform.

### Closed-loop bandwidth equals GBW divided by the noise gain

Chapter 8 substituted the single-pole $A$ into the non-inverting formula and found a closed-loop pole at $f_p(1 + A_0\beta)$. Let us redo the derivation in the form that applies to both configurations. Write the common correction factor with $A = A_0/(1 + jf/f_p)$:

$$
\frac{1}{1 + \dfrac{1}{A\beta}} = \frac{1}{1 + \dfrac{1 + jf/f_p}{A_0\beta}} = \frac{A_0\beta}{A_0\beta + 1 + jf/f_p} .
$$

Divide top and bottom by $A_0\beta + 1$:

$$
\frac{1}{1 + \dfrac{1}{A\beta}} = \frac{A_0\beta}{1 + A_0\beta}\cdot\frac{1}{1 + \dfrac{jf}{f_p(1 + A_0\beta)}} .
$$

The first fraction is the DC accuracy factor, essentially 1. The second is a single pole at

$$
f_H = f_p(1 + A_0\beta) \approx A_0\beta f_p = \beta f_T = \frac{f_T}{G_n} ,
$$

where the approximation drops the 1 beside $A_0\beta \gg 1$. Both the non-inverting gain $(1/\beta)\times$(factor) and the inverting gain $-(R_f/R_{in})\times$(factor) therefore roll off at the same frequency $f_H = f_T/G_n$.

> **Theorem 10.2 (gain-bandwidth for single-pole op-amps)**
>
> If the op-amp is single-pole with unity-gain frequency $f_T$, and $A_0\beta \gg 1$, both the inverting and the non-inverting amplifier have a single-pole closed-loop response with $-3$ dB bandwidth $f_H \approx f_T/G_n$, where $G_n = 1 + R_f/R_{in}$ is the noise gain. For the non-inverting amplifier, (signal gain) times (bandwidth) $= f_T$; for the inverting amplifier, (1 + |signal gain|) times (bandwidth) $= f_T$.

The last sentence is word for word the rule Lab 4 asks you to discover: "the product of (one plus the gain) times the bandwidth is a constant". It also solves the first puzzle of Section 10.1. Going from an inverting gain of $-1$ ($G_n = 2$) to $-10$ ($G_n = 11$) multiplies the noise gain by $11/2 = 5.5$, so the bandwidth falls by 5.5, not by 10. The lab sheet states exactly this observation: the gain grew tenfold while the bandwidth fell by about 5.5.

> **Worked example 10.2: predicting the Lab 4 measurements**
>
> Model the LM741 as single-pole with $f_T = 1$ MHz and take the Lab 4 circuit: $R_1 = 15$ kΩ, $R_2 = 15$ kΩ, then $R_2 = 150$ kΩ, with a 0.2 V peak-to-peak input (0.1 V peak).
>
> *Gain $-1$:* $G_n = 1 + 15/15 = 2$, so $f_H = 1\ \text{MHz}/2 = 500$ kHz.
>
> *Gain $-10$:* $G_n = 1 + 150/15 = 11$, so $f_H = 1\ \text{MHz}/11 = 90.9$ kHz. The ratio of the two bandwidths is $500/90.9 = 5.5$.
>
> *Phase at the band edge:* a single pole contributes $-45$ degrees at its $-3$ dB frequency, so at 90.9 kHz the output is not exactly inverted: it lags the ideal inverted waveform by 45 degrees. Lab 4 step 4 asks you to measure that phase shift.
>
> *Is the measurement a small-signal one?* At 90.9 kHz the gain-10 output is $10\times 0.1\times 0.707 = 0.707$ V peak. Its maximum rate of change, $2\pi f V_p$ (Section 10.4), is $2\pi\times 90{,}909\times 0.707 = 0.404$ V/µs. A typical 741 slews at about 0.5 V/µs, so this is below the slew limit, but not by much: the lab's next step raises the amplitude at this frequency until the output turns into a triangle.

### What the bandwidth limit costs in practice

Three practical lessons follow.

**High gain and wide bandwidth do not come from one stage.** The course's feedback handout calls a gain-1000 amplifier from a single 741 "a foolish endeavor": its bandwidth is $10^{6}/1000 = 1$ kHz. Two stages of gain 31.6 each have $G_n = 31.6$ and $f_H = 31.6$ kHz each; cascaded, the two identical poles give an overall $-3$ dB frequency of $31.6\times\sqrt{\sqrt 2 - 1} = 20.35$ kHz (Chapter 8, Exercise 17, derives the factor $\sqrt{2^{1/n} - 1}$). Twenty times the bandwidth for the price of one more op-amp.

**Active filters and integrators need $f_T$ far above their working frequencies.** Chapter 9's circuits assumed an ideal op-amp; each of them fails when its required gain approaches $|A(f)|$. The same loop-gain rule applies: keep 20 to 40 dB of loop gain at the highest frequency you care about.

**A step input rises exponentially.** A single-pole closed-loop amplifier with bandwidth $f_H$ responds to a small step with time constant $\tau = 1/(2\pi f_H)$ and a 10 to 90 per cent rise time

$$
t_r = \tau\ln 9 = \frac{\ln 9}{2\pi f_H} \approx \frac{0.35}{f_H} .
$$

For the gain-10 Lab 4 amplifier, $t_r = 0.35/90.9\ \text{kHz} = 3.85$ µs. For a *large* step, the output instead ramps at a constant rate, which is the subject of the next section.

The interactive below puts all of this in one place. You choose the op-amp ($A_0$ in dB and $f_T$), an optional second pole (leave it at its maximum for a single-pole op-amp until Section 10.9), the noise gain and a test frequency. The plot shows the open-loop magnitude, the ideal closed-loop gain and the exact closed-loop response; the readouts compare the handout's real arithmetic with the phase-aware result at the test frequency.

<!-- visual:i10-1 -->

Try this: set $G_n = 101$ and move the test frequency to 1 kHz and then 10 kHz to reproduce the handout's examples and their phase-aware corrections. Then drop $G_n$ to 2 and watch the bandwidth rise to $f_T/2$.

## 10.4 Slew rate

### The problem: a limit that depends on amplitude

The bandwidth of Section 10.3 is a *linear* limit. It does not care how big the signal is: a 10 mV sine and a 1 V sine at the same frequency are attenuated by the same factor and keep their shape. Lab 4's third surprise is different. At a fixed frequency, a small sine passes cleanly, but a larger one comes out as a triangle. No linear system can do that, because a linear system never changes the shape of a sine wave. Something inside the op-amp has a speed limit.

### Where the limit comes from

The lab sheet explains the mechanism. The input differential stage of the op-amp is biased by a current source, and that current source limits how much current the first stage can deliver. The first stage's output current charges an internal capacitance, and a capacitor charged by at most $I_{max}$ can change its voltage at most at the rate $I_{max}/C$, because $i = C\,dv/dt$. In the lab's words, the limit "manifests itself as a maximum value of $dv_{out}/dt$".

Intuition: think of filling a bucket from a tap that opens only so far. For small, slow demands the water level follows what you ask for; ask for a sudden large change and the level can only rise at the tap's maximum flow rate, in a straight line, however hard you turn the handle. (Where the analogy breaks: the op-amp's "tap" is also the path that sets its small-signal gain, so the speed limit and the bandwidth are linked; Section 10.4 ends by making that link precise.)

> **Definition (slew rate)**
>
> The slew rate $SR$ of an op-amp is the maximum magnitude of the rate of change of its output voltage, $SR = \max|dv_{out}/dt|$. Data sheets quote it in volts per microsecond (V/µs); $1\ \text{V/µs} = 10^{6}$ V/s.

While the op-amp is slewing, its output is a straight ramp of slope $\pm SR$ and it is *not* following the feedback: the differential input $v_d$ is large (volts, not microvolts) and the golden rule $v_+ = v_-$ fails. Chapter 8 listed slew-rate limiting among the cases in which the golden rules do not apply.

### Slewing of a sine wave and the full-power bandwidth

Suppose the circuit asks the output to be $v_{out}(t) = V_p\sin(2\pi f t)$. Differentiate:

$$
\frac{dv_{out}}{dt} = 2\pi f V_p\cos(2\pi f t) .
$$

The cosine swings between $-1$ and $+1$, so the largest slope the sine demands is

$$
\left|\frac{dv_{out}}{dt}\right|_{max} = 2\pi f V_p ,
$$

and it is demanded at the zero crossings, where the cosine is $\pm 1$. The output follows the sine without distortion only if

$$
2\pi f V_p \le SR .
$$

When the condition fails, the steep middle part of each half cycle is replaced by a ramp of slope $SR$. The ramp falls behind the intended sine, and by the time it catches up the sine is already heading back, so the peaks are cut short too. At large overdrive the output becomes a triangle wave whose slopes are $\pm SR$ and whose amplitude shrinks as the frequency rises: a triangle of peak $V$ needs a time $2V/SR$ for each half period $1/(2f)$, so $V = SR/(4f)$. That is the "triangle wave" Lab 4 describes.

Two special cases of $2\pi f V_p = SR$ are used constantly.

- For a given frequency, the largest undistorted peak amplitude is $V_p = SR/(2\pi f)$.
- For the largest output the op-amp can deliver, $V_{p,max}$ (set by the rails, Section 10.8), the highest frequency at which that full swing is undistorted is the **full-power bandwidth** $f_{FP} = SR/(2\pi V_{p,max})$.

> **Worked example 10.3: full-power bandwidth of two op-amps**
>
> Take representative data-sheet slew rates (see Section 10.10): 0.5 V/µs for an LM741 and 12 V/µs for an LF356, and a maximum undistorted swing of 13 V peak on $\pm 15$ V supplies.
>
> *LM741:* $f_{FP} = \dfrac{0.5\times 10^{6}}{2\pi\times 13} = 6.12$ kHz.
>
> *LF356:* $f_{FP} = \dfrac{12\times 10^{6}}{2\pi\times 13} = 147$ kHz.
>
> So a 741 cannot deliver a full-swing sine over the audio band: at 20 kHz its largest clean sine is $0.5\times 10^{6}/(2\pi\times 20{,}000) = 3.98$ V peak. Compare the small-signal bandwidth: a 741 follower has $f_H \approx 1$ MHz, over 160 times higher than $f_{FP}$. For large signals, the slew rate, not the gain-bandwidth product, is the binding limit. This is why the course's Lab 5 power-amplifier specification, "no visible slewing allowable within the frequency range of 5 Hz to 20 kHz at full output", is a specification on the op-amp as much as on the output stage (Chapter 7 computed the required 1.13 V/µs).

### Measuring the slew rate on the bench

Lab 4 measures the slew rate twice, and the reasoning behind each method is worth making explicit.

*Method 1: the onset of distortion with a sine.* Set the frequency, raise the amplitude until the sine just begins to look triangular, and compute $SR = 2\pi f V_p$ at that point (steps 6 and 7). If the slope is really a property of the op-amp, then reducing the frequency by a factor of 5 must raise the onset amplitude by the same factor 5, leaving $2\pi f V_p$ unchanged. That is the purpose of step 7. The method is imprecise because "just begins to distort" is a judgement by eye.

*Method 2: a square wave.* Drive the amplifier with a square wave large enough that the output cannot follow the edges. The output becomes a trapezoid or a triangle whose sloping sides are straight lines of slope $\pm SR$ (Q 1.8 asks why the output is not square: it is slewing). Measure the voltage change $\Delta V$ and time $\Delta t$ along a side with the scope cursors; $SR = \Delta V/\Delta t$. The lab calls this "a much easier and more accurate way", because a straight line has a slope you can measure directly.

> **Worked example 10.4: reading a slew rate two ways**
>
> *Sine method.* In the gain $-10$ circuit of Worked example 10.2 at its bandwidth, 90.9 kHz, the output is seen to begin distorting at 1.70 V peak-to-peak, that is $V_p = 0.85$ V. Then $SR \approx 2\pi\times 90{,}909\times 0.85 = 0.486\times 10^{6}$ V/s $= 0.486$ V/µs. Reducing the frequency by 5 to 18.18 kHz, distortion should begin near $0.486\times 10^{6}/(2\pi\times 18{,}182) = 4.25$ V peak, or 8.5 V peak-to-peak.
>
> *Square-wave method.* With a square-wave input, the output is a trapezoid whose rising edge goes from $-4.0$ V to $+4.0$ V in 16.5 µs. Then $SR = 8.0/16.5 = 0.485$ V/µs.
>
> Both agree with a typical 741 data-sheet value of 0.5 V/µs to within the 3 per cent accuracy of the readings.

<!-- visual:f10-2 -->

Figure 10.2 shows both experiments. On the left, the demanded sine (dashed) and the slew-limited output (solid) for a 741 at 20 kHz and 6 V peak: the ramps replace the steep parts of the sine near the zero crossings, and the output lags and falls short of the peaks. On the right, a square-wave input and the trapezoidal output whose sides have slope exactly $\pm 0.5$ V/µs.

### Slewing versus bandwidth for a step

For a step input, both limits are visible at once, and there is a clean rule for which one wins. A single-pole closed-loop amplifier with bandwidth $f_H$ answers a step of output size $V$ with

$$
v_{out}(t) = V\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{1}{2\pi f_H} .
$$

Its slope, $dv_{out}/dt = (V/\tau)e^{-t/\tau}$, is greatest at $t = 0$, where it equals $V/\tau = 2\pi f_H V$. The linear response is possible only if this does not exceed $SR$:

$$
V \le \frac{SR}{2\pi f_H} .
$$

Larger steps begin with a straight ramp at slope $SR$ and finish with an exponential tail once the remaining distance is small enough. For a 741 follower ($f_H \approx 1$ MHz, $SR = 0.5$ V/µs) the threshold is $0.5\times 10^{6}/(2\pi\times 10^{6}) = 79.6$ mV. Any step larger than about 80 mV makes a 741 follower slew. In practice, almost every large-signal transient you see on a scope is slew-limited.

### Why slew rate and bandwidth are linked (beyond the course)

The lab's explanation can be turned into a two-line model that is worth knowing. *Beyond the course:* in a classic two-stage op-amp such as the 741, the input differential pair (tail current $I_T$, transconductance $g_{m1}$) drives a high-gain second stage with a compensation capacitor $C_c$ connected around it, so that the second stage acts as an integrator: $dv_{out}/dt = i_1/C_c$, where $i_1$ is the first stage's output current.

- For small inputs, $i_1 = g_{m1}v_d$, so $v_{out} = g_{m1}v_d/(j2\pi f C_c)$ and the open-loop gain has magnitude $g_{m1}/(2\pi f C_c)$. It reaches 1 at $f_T = g_{m1}/(2\pi C_c)$.
- For large inputs, the pair steers its whole tail current one way, $|i_1| \le I_T$, so $SR = I_T/C_c$.

Divide: $SR = 2\pi f_T\,(I_T/g_{m1})$. For a bipolar pair with a current-mirror load, each transistor carries $I_T/2$ and the effective transconductance is $g_{m1} = (I_T/2)/V_T$, so $I_T/g_{m1} = 2V_T \approx 50$ mV and

$$
SR \approx 4\pi V_T f_T = 4\pi\times 0.025\times 10^{6} = 0.31\ \text{V/µs}
$$

for $f_T = 1$ MHz, the same order as the 741's 0.5 V/µs. (The real 741's input stage differs in detail.) The formula says that for a given $f_T$ you can raise the slew rate only by raising $I_T/g_{m1}$, that is by using an input stage with less transconductance per unit current. JFETs have exactly that property, which is one reason the JFET-input LF356 slews much faster than the 741 while having only a few times its bandwidth. The threshold step of the previous subsection, $SR/(2\pi f_T)$, equals $I_T/g_{m1}$: a follower slews as soon as its input step exceeds a few tens of millivolts, the input-voltage range over which the pair still responds in proportion (beyond roughly $\pm 2V_T$ it is steering most of the tail current to one side).

### Slewing in the course's circuits

Slew rate appears throughout Lab 4, not only in the experiment named after it. In the differentiator (Chapter 9), the lab notes that at higher frequencies "the slew-rate limit of the amplifier dominates the circuit performance as the input amplitude is increased". In the simple precision rectifier of Experiment 5, the diode switches off on negative half cycles, the op-amp loses its feedback and its output runs to negative saturation; when the input turns positive again, the lab explains, it takes a time "determined by the amplifier slew rate" for the output to climb back. With an LF356 swinging from about $-13.5$ V to the diode's forward voltage of about $+0.6$ V, that is $14.1/12 = 1.18$ µs at 12 V/µs; a 741 would need $14.1/0.5 = 28.2$ µs. A 1.18 µs glitch is negligible at 60 Hz but is a large fraction of a cycle at 100 kHz, which is why the rectifier stops working well as the frequency rises.

The interactive below lets you provoke slewing. It simulates an op-amp output that follows the demanded sine or square wave through a single-pole response, but whose slope is clipped at $\pm SR$.

<!-- visual:i10-2 -->

Try this: with the default LM741 settings, raise the sine amplitude at 20 kHz and watch the readout $2\pi f V_p$ cross the slew rate at 3.98 V; then switch to the LF356 preset and see how much further you can go.

## 10.5 Input bias current and offset current

### The problem

Ground the input of an inverting amplifier with a 1 MΩ feedback resistor built on a 741, and the output may sit tens of millivolts away from zero even after you have accounted for the offset voltage of Section 10.6. The culprit is the current that the op-amp's inputs draw.

### Where the currents come from

The input terminals of a bipolar op-amp such as the 741 are the bases of the input differential pair (Chapter 7). A bipolar transistor conducts only if its base draws current, $I_B = I_C/\beta_F$, so each input must draw a small DC current, typically tens of nanoamperes for a 741. This is the golden-rule corollary of Chapter 8: every input needs a DC path for its bias current. The inputs of a JFET-input op-amp such as the LF356 are the gates of JFETs, reverse-biased junctions that draw only leakage current, typically tens of picoamperes at room temperature, about a thousand times less. The course's Lab 4 introduces the LF356 precisely as a "precision JFET-input op-amp with very low input bias current".

> **Definition (bias and offset current)**
>
> Let $I_{B+}$ and $I_{B-}$ be the DC currents flowing into the non-inverting and inverting inputs. The **input bias current** is their average, $I_B = (I_{B+} + I_{B-})/2$. The **input offset current** is the magnitude of their difference, $I_{OS} = |I_{B+} - I_{B-}|$.

Because the two input transistors are matched, $I_{OS}$ is usually several times smaller than $I_B$; for a 741 a typical data sheet gives $I_B \approx 80$ nA and $I_{OS} \approx 20$ nA. The model of the DC-imperfect op-amp is the ideal op-amp plus two current sources, $I_{B+}$ and $I_{B-}$, drawing current out of the circuit at the two input nodes.

<!-- visual:f10-3 -->

Figure 10.3 shows this model in the inverting amplifier, together with the offset-voltage source of the next section and the offset-null potentiometer of the 741. Notice that the signal source is grounded: we are computing the output error with no signal present.

### The output error of the inverting amplifier

The course handout "Inverting amplifier offset due to bias current" analyses exactly this circuit. We use the names of Lab 4 and Chapter 9: $R_{in}$ from the input to the inverting node, $R_f$ from the inverting node to the output, and $R_3$ from the non-inverting input to ground. (The handout calls them $R_{IN}$, $R_F$ and $R_1$.) Set $v_{in} = 0$ and ignore the offset voltage for now.

*The non-inverting input.* The current $I_{B+}$ flows from ground up through $R_3$ into the input, so the input sits below ground by the drop across $R_3$:

$$
v_+ = -I_{B+}R_3 .
$$

*The golden rule still holds.* The op-amp still has negative feedback and enormous gain, so $v_- = v_+$; the bias currents are just extra currents in the circuit.

*KCL at the inverting node.* Three currents leave that node: through $R_{in}$ to ground, $v_-/R_{in}$; through $R_f$ to the output, $(v_- - v_{out})/R_f$; and into the op-amp, $I_{B-}$. They sum to zero:

$$
\frac{v_-}{R_{in}} + \frac{v_- - v_{out}}{R_f} + I_{B-} = 0 .
$$

Multiply by $R_f$ and solve for $v_{out}$:

$$
v_{out} = v_-\left(1 + \frac{R_f}{R_{in}}\right) + I_{B-}R_f = -I_{B+}R_3\,G_n + I_{B-}R_f ,
$$

where in the last step we substituted $v_- = v_+ = -I_{B+}R_3$ and $G_n = 1 + R_f/R_{in}$.

Read the two terms. The bias current of the inverting input must flow somewhere; since the virtual ground holds the inverting node fixed, it is supplied through $R_f$ by the output, producing $I_{B-}R_f$. The drop $I_{B+}R_3$ at the non-inverting input is a small voltage in series with that input, so it reaches the output multiplied by the noise gain. The two terms have opposite signs, so they can cancel.

> **Theorem 10.3 (bias-current compensation)**
>
> In the inverting amplifier with a resistor $R_3$ from the non-inverting input to ground, the output error due to bias currents is $v_{out} = I_{B-}R_f - I_{B+}R_3\left(1 + R_f/R_{in}\right)$. If $R_3 = R_{in}\parallel R_f$, this becomes $v_{out} = R_f\,(I_{B-} - I_{B+})$, whose magnitude is $I_{OS}R_f$.

**Proof.** With $R_3 = R_{in}R_f/(R_{in} + R_f)$,

$$
R_3\left(1 + \frac{R_f}{R_{in}}\right) = \frac{R_{in}R_f}{R_{in} + R_f}\cdot\frac{R_{in} + R_f}{R_{in}} = R_f ,
$$

so $v_{out} = I_{B-}R_f - I_{B+}R_f = R_f(I_{B-} - I_{B+})$, and $|I_{B-} - I_{B+}| = I_{OS}$ by definition. ∎

The handout reaches the same condition as $1/R_{IN} + 1/R_F = 1/R_1$ and adds an illuminating second picture: seen from the op-amp's inputs, the inverting input looks back into $R_F\parallel R_{IN}$ (the Thevenin resistance of the network with both the source and the output treated as zero-impedance), the non-inverting input looks into $R_1$, and identical currents through identical resistances produce identical voltages, so the *difference* between the inputs is zero. Equal bias currents through equal resistances cancel. What remains is the mismatch, $I_{OS}$.

The rule generalises: **make the DC resistance seen by the non-inverting input equal to the DC resistance seen by the inverting input.** Chapter 9 applied it to the integrator and differentiator; the Quiz 2 review sheet states it for the inverting amplifier ($R_3 = R_f\parallel R_{in}$) and adds that if an input coupling capacitor removes the DC path through $R_{in}$, "the offset resistor is simply the feedback resistor".

> **Worked example 10.5: a gain of $-100$ with a 1 MΩ feedback resistor**
>
> Build an inverting amplifier with $R_{in} = 10$ kΩ, $R_f = 1$ MΩ ($G_n = 101$). Use a 741 with $I_B = 80$ nA, $I_{OS} = 20$ nA.
>
> *No compensating resistor* ($R_3 = 0$): $v_{out} = I_{B-}R_f = 80\ \text{nA}\times 1\ \text{MΩ} = 80$ mV.
>
> *With $R_3 = R_{in}\parallel R_f$*: $R_3 = (10\ \text{k}\times 1000\ \text{k})/(1010\ \text{k}) = 9.90$ kΩ; use 10 kΩ. The worst-case error becomes $I_{OS}R_f = 20$ mV, a fourfold improvement. (With exactly 10 kΩ instead of 9.90 kΩ, and equal bias currents of 80 nA, the residue is $80\ \text{nA}\times(1\ \text{MΩ} - 10\ \text{kΩ}\times 101) = -0.8$ mV, negligible.)
>
> *With an LF356* ($I_B \approx 30$ pA): even without $R_3$ the error is $30\ \text{pA}\times 1\ \text{MΩ} = 30$ µV. The compensating resistor is pointless; the op-amp choice solved the problem.

### Applying the rule in the course's circuits

- *Lab 4, Figure 1.* With $R_1 = R_2 = 15$ kΩ the lab specifies $R_3 = 7.5$ kΩ $= 15\ \text{k}\parallel 15\ \text{k}$. When $R_2$ becomes 150 kΩ, the lab asks you to "calculate a new value for $R_3$" (and Q 1.4 and Q 1.5 ask why and what the ideal value is): $15\ \text{k}\parallel 150\ \text{k} = 13.6$ kΩ, for which the nearest 5 per cent value is 13 kΩ.
- *Lab 4, the inverting adder.* The resistor on the non-inverting input is chosen "to minimize the effects of input bias current": it equals the parallel combination of all the resistors at the inverting node (Chapter 8 worked it out).
- *The non-inverting amplifier.* The inverting input sees $R_1\parallel R_2$; the non-inverting input sees the source's DC resistance. If the source is a low-resistance DC-coupled source, a series resistor of about $R_1\parallel R_2$ in the non-inverting lead balances the two. If the source is capacitor-coupled, a resistor to ground from the non-inverting input is mandatory anyway (the DC path), and choosing it equal to $R_1\parallel R_2$ kills two birds with one stone.

### Why bias current limits resistor values

Lab 4 Experiment 3 concludes that stray capacitance "along with issues such as input bias current" limits the resistances you can use in practical op-amp circuits. The bias-current part of that is now quantitative: every resistance $R$ in the DC path of an input turns $I_B$ into a voltage $I_B R$. With a 741, 1 MΩ costs 80 mV before compensation and 20 mV after; 10 MΩ costs 0.8 V. With an LF356 the same 10 MΩ costs 0.3 mV. High-resistance circuits are JFET or CMOS territory.

## 10.6 Input offset voltage and drift

### The problem and the model

Even with zero bias current, an op-amp with both inputs grounded would not give zero output. The two transistors of the input pair are never perfectly matched; Chapter 7 showed that a mismatch in their saturation currents shifts the $V_{BE}$ needed for balance by millivolts. The op-amp behaves as if a small voltage source sat in series with one input.

> **Definition (input offset voltage)**
>
> The **input offset voltage** $V_{OS}$ is the DC voltage that must be applied between the inputs to bring the output to zero. In the model, a source $V_{OS}$ (of unknown sign, and with the polarity chosen so that the output is $G_nV_{OS}$ below) is placed in series with the non-inverting input of an otherwise ideal op-amp; the nulling voltage just described is its negative.

Lab 4 uses exactly this model: the millivolts at the output of the grounded-input amplifier are "caused by the input offset voltage that can be modeled as a dc voltage source in series with the non-inverting input".

### The output offset is the noise gain times $V_{OS}$

Ground the signal input of either the inverting or the non-inverting amplifier and ignore bias currents. The non-inverting input of the *ideal* op-amp inside the model sits at $V_{OS}$, so by the golden rule the inverting input does too. The current $V_{OS}/R_{in}$ flows through $R_{in}$ to ground, and since the op-amp input draws nothing, the same current flows through $R_f$ from the output. Therefore

$$
v_{out} = V_{OS} + \frac{V_{OS}}{R_{in}}R_f = V_{OS}\left(1 + \frac{R_f}{R_{in}}\right) = G_n V_{OS} .
$$

The offset sees the non-inverting gain, the noise gain, whatever the signal gain is. That is Lab 4's remark that "the gain is two for a voltage applied to the non-inverting input" of the unity-gain inverter, and it is the answer to Q 1.3: changing $R_2$ from 15 kΩ to 150 kΩ raises $G_n$ from 2 to 11, so the output offset grows by $11/2 = 5.5$, the factor the lab says you will notice.

> **Worked example 10.6: from the measured output offset to $V_{OS}$**
>
> In the Lab 4 circuit ($R_1 = R_2 = 15$ kΩ, $R_3 = 7.5$ kΩ), with the input grounded and no null potentiometer, the output reads $+2.6$ mV.
>
> *Offset voltage.* $G_n = 2$, so $V_{OS} = 2.6/2 = 1.3$ mV, inside a typical 741 data-sheet range (1 mV typical, 5 mV maximum at 25 °C). The bias-current contribution is negligible here: at most $I_{OS}R_f = 20\ \text{nA}\times 15\ \text{kΩ} = 0.3$ mV, because $R_3$ is balanced.
>
> *After changing $R_2$ to 150 kΩ:* $G_n = 11$ and the predicted output offset is $11\times 1.3 = 14.3$ mV, 5.5 times the original reading. This assumes $R_3$ is changed too (to about 13 kΩ, Section 10.5). If $R_3$ stayed at 7.5 kΩ, the bias currents would add $I_B(R_2 - G_nR_3) = 80\ \text{nA}\times(150 - 82.5)\ \text{kΩ} = 5.4$ mV of their own (equal $I_B$ assumed), and the output would no longer be 5.5 times the old reading. Because the 2.6 mV reading also contains up to 0.3 mV of bias-current error, $V_{OS}$ is known only to about $\pm 0.15$ mV.

### Total DC error

By superposition the offset voltage and the bias currents add. With a balanced $R_3$ the worst case, taking both signs against you, is

$$
|v_{out}| \le G_n V_{OS} + R_f I_{OS} .
$$

For the gain $-100$ amplifier of Worked example 10.5 with a 741 ($V_{OS} = 1$ mV, $I_{OS} = 20$ nA): $101\times 1\ \text{mV} + 1\ \text{MΩ}\times 20\ \text{nA} = 101 + 20 = 121$ mV. The offset voltage dominates. An LF356 has a *larger* typical offset voltage (about 3 mV) but negligible bias current, so it would give about 303 mV. Neither is a precision DC amplifier without trimming; the next subsection is the fix.

### Offset nulling

The 741 and the LF356 bring out two extra pins, 1 and 5, connected inside to the input stage's load circuit. A potentiometer between them, with its wiper returned to a supply, unbalances the input stage on purpose by a small adjustable amount, which can be set equal and opposite to the built-in mismatch. Lab 4 uses a 10 kΩ potentiometer on the 741 (wiper to the negative supply, as drawn in the Quiz 2 review sheet's "offset nulling" circuit) and notes that the LF356 data sheet instead shows a 25 kΩ potentiometer with its wiper to the positive supply. The procedure is simple: ground the input and turn the pot until the output reads zero. Q 1.1 asks what range of output offset the pot can produce; a 741 data sheet typically quotes an adjustment range of about $\pm 15$ mV referred to the input, which at $G_n = 2$ is about $\pm 30$ mV at the output.

Three limitations, each of which has caught out real designs:

- Nulling cancels the *total* output error at the moment you adjust it, bias-current terms included, but only for that circuit. Change $R_f$ and both $G_nV_{OS}$ and $I_BR_f$ change. Lab 6 warns about exactly this: a feedback gain control (a potentiometer as $R_f$) generates "DC offset voltages as you change the value of the feedback resistor pot, at least with bipolar input op-amps".
- Nulling is done at one temperature. The offset drifts as the chip warms.
- Nulling cannot fix circuits that integrate their offset (Chapter 9's ideal integrator ramps until it saturates from any residue at all).

### Drift

> **Definition (offset drift)**
>
> The **temperature coefficient of offset voltage**, or offset drift, is $TCV_{OS} = dV_{OS}/dT$, quoted in µV/°C. A change $\Delta T$ in temperature changes the offset by about $TCV_{OS}\,\Delta T$ at the input, and by $G_n\,TCV_{OS}\,\Delta T$ at the output.

Bias currents drift too. In a bipolar input stage $I_B$ falls as temperature rises, because the transistors' $\beta_F$ rises. In a JFET input stage the gate current is junction leakage, which roughly doubles for every 10 °C rise (beyond the course: a standard rule for silicon junction leakage).

> **Worked example 10.7: drift after nulling**
>
> An LF356 with a typical drift of 5 µV/°C is used in the gain $-10$ amplifier of Lab 4 ($G_n = 11$, $R_f = 150$ kΩ) and nulled at 25 °C. Inside a closed equipment box it later runs at 55 °C.
>
> *Offset voltage drift at the output:* $11\times 5\ \text{µV/°C}\times 30\ \text{°C} = 1.65$ mV.
>
> *Bias current:* 30 pA at 25 °C doubles three times over 30 °C, to $30\times 2^{3} = 240$ pA. Even if all of it appeared as error through $R_f$, that is $240\ \text{pA}\times 150\ \text{kΩ} = 36$ µV.
>
> The nulled amplifier drifts by under 2 mV: small for an audio stage, far too large for, say, a microvolt-level sensor amplifier, which needs a precision op-amp with drift below about 1 µV/°C.

### Keeping DC gain low: the capacitor in the feedback leg

When only AC signals matter, the cleanest cure for DC errors is to make the noise gain at DC equal to 1. Put a capacitor in series with $R_1$ in a non-inverting amplifier. At signal frequencies the capacitor is a short and the gain is $1 + R_2/R_1$; at DC it is an open circuit, no current flows in $R_1$, and the circuit is a follower with $G_n = 1$. The offset then appears at the output only once. The power amplifier of the course's Quiz 2 is built this way, with a 100 kΩ feedback resistor and a 10 kΩ resistor returned to ground through a capacitor, and the quiz asks for both its DC and its AC voltage gain and for the part responsible for the difference. The Lab 5 power amplifier specification, "output stage offset voltage < 50 mV" to keep DC out of the loudspeaker, is the kind of requirement this trick meets easily (Exercise 11).

## 10.7 The input side: common-mode limits, CMRR and input resistance

### Common-mode and differential voltages

Any pair of input voltages $v_+$ and $v_-$ can be split into a difference and an average:

$$
v_d = v_+ - v_-, \qquad v_{cm} = \frac{v_+ + v_-}{2} .
$$

You can check that $v_+ = v_{cm} + v_d/2$ and $v_- = v_{cm} - v_d/2$ recover the originals. The **common-mode voltage** $v_{cm}$ is the level at which both inputs sit together; the differential voltage is what the op-amp is supposed to amplify. With negative feedback $v_d$ is microvolts, so $v_{cm}$ is simply the voltage of both inputs. In an inverting amplifier with the non-inverting input grounded, $v_{cm} \approx 0$ always. In a follower, $v_{cm} = v_{in}$: the inputs go wherever the signal goes. The follower and the non-inverting amplifier are the circuits where common-mode limits matter.

### The common-mode input range

The input transistors need a little headroom from each supply to stay in their active region: the tail current source below the differential pair needs some voltage across it, and so do the load devices above it. The **common-mode input range** is the range of $v_{cm}$ over which the op-amp works to specification. For a 741 on $\pm 15$ V supplies a data sheet typically gives about $\pm 12$ to $\pm 13$ V; a JFET-input LF356 typically goes up to the positive supply but only to within about 3 V of the negative one. *Rail-to-rail input* op-amps, such as the LT1632 of Lab 4, use two input pairs of opposite polarity so that one of them always works, and accept inputs all the way from one supply to the other.

What happens outside the range depends on the part, and it is never good: the gain collapses, and some op-amps even show *phase reversal* (beyond the course), in which an input driven beyond the range makes the output jump to the opposite rail. For single-supply circuits the common-mode range is often the first thing to check: Chapter 8's single-supply biasing puts the inputs at half the supply precisely to keep them inside it.

The **differential input limit** is separate. The syllabus lists "differential and common mode input voltage limits" together. In linear operation $v_d$ is tiny, so the limit matters only when the feedback fails: in a comparator, a saturated amplifier, or a circuit whose input jumps faster than the output can slew. A 741 tolerates a differential input of $\pm 30$ V; many fast or rail-to-rail op-amps have protective diodes across the inputs and must not be used as comparators with large differential inputs (check the absolute-maximum table on the data sheet).

### Common-mode rejection ratio

An ideal op-amp responds only to $v_d$. A real one also responds slightly to $v_{cm}$:

$$
v_{out} = A_d\,v_d + A_{cm}\,v_{cm} ,
$$

where $A_d$ is the differential gain (what we have called $A$) and $A_{cm}$ the small common-mode gain. The **common-mode rejection ratio** is

$$
CMRR = \left|\frac{A_d}{A_{cm}}\right|, \qquad CMRR_{\text{dB}} = 20\log_{10} CMRR .
$$

Factor out $A_d$: $v_{out} = A_d\left(v_d + v_{cm}A_{cm}/A_d\right)$. So the common-mode response is equivalent to an extra differential input of size $v_{cm}/CMRR$ (up to sign), which is an error voltage in series with the input, just like $V_{OS}$. It reaches the output multiplied by the noise gain.

> **Worked example 10.8: a follower's common-mode error**
>
> A 741 with a CMRR of 90 dB (a typical data-sheet value; the guaranteed minimum is about 70 dB) is used as a follower with a DC input that moves from 0 V to 10 V.
>
> $CMRR = 10^{90/20} = 31{,}623$. The change in input-referred error is $10\ \text{V}/31{,}623 = 316$ µV, and since $G_n = 1$ the output error changes by 316 µV: a gain error of $3.2\times 10^{-5}$, or 0.003 per cent. At the 70 dB minimum, $10^{70/20} = 3162$ and the error is 3.16 mV, or 0.03 per cent.

An op-amp's own CMRR is usually not the weak point. Chapter 8 showed that in a difference amplifier the circuit's CMRR is set by *resistor matching*: 1 per cent resistors limit a unity-gain difference amplifier to about $1/(4\times 0.01) = 25$, or 28 dB, in the worst case (typical builds reach a few tens of dB), far worse than the op-amp's 90 dB. CMRR also falls with frequency, because the internal circuits that produce it have their own bandwidth.

The ideal-op-amp list also includes infinite **power-supply rejection**. Changes on the supply lines leak into the output in the same way, described by a power-supply rejection ratio. The course's answer is bypass capacitors: every schematic in Lab 4 shows 0.1 µF from each supply pin to ground, and Quiz 2 analyses how a shared supply wire injects a signal into an amplifier. (Chapter 7 discussed that quiz problem.)

### Finite input resistance and source loading

The ideal op-amp draws no input current. A real op-amp presents a **differential input resistance** $r_{id}$ between its inputs (about 2 MΩ is a typical 741 figure; JFET inputs are of order $10^{12}$ Ω) and larger common-mode resistances from each input to ground. Chapter 8 showed that in a non-inverting amplifier series feedback multiplies the effective input resistance by the feedback factor: $R_{in,cl} \approx r_{id}(1 + A\beta)$, gigohms for a 741 at DC. The inverting amplifier's input resistance is simply $R_{in}$, because the source sees $R_{in}$ to a virtual ground.

But "gigohms at DC" is not the whole story. Lab 4 Experiment 3 puts a 10 MΩ resistor in series with the input of a follower "to simulate a voltage source with a high source impedance" and asks what happens. Three separate effects appear, and none of them is the finite $r_{id}$.

*Frequency: stray capacitance.* The lab explains that the source resistance, with a small capacitance between the op-amp input and ground, forms an RC low-pass filter; you measure its $-3$ dB frequency and infer the capacitance from $f = 1/(2\pi RC)$. A measured corner of 3.2 kHz with $R = 10$ MΩ gives $C = 1/(2\pi\times 10^{7}\times 3200) = 4.97$ pF, a very ordinary amount of breadboard and pin capacitance.

*DC: bias current.* The bias current flows through the source resistance. With a 741 ($I_B \approx 80$ nA) the input, and hence the output, shifts by $80\ \text{nA}\times 10\ \text{MΩ} = 0.8$ V. With an LF356 ($I_B \approx 30$ pA) the shift is 0.3 mV.

*Measurement: the probe.* Q 3.2 asks what a 10 MΩ scope probe does if you clip it onto the op-amp input side of that resistor: it forms a divider with the 10 MΩ source resistance and halves the voltage you are trying to measure (and its capacitance lowers the corner frequency further). Chapter 1 discussed probe loading.

> **Key idea: high source resistance**
>
> With a high-resistance source, the op-amp's input resistance is rarely the limit. Stray capacitance sets the bandwidth, bias current sets the DC error, and instruments load the node. Use a JFET- or CMOS-input op-amp, keep the input node physically small, and measure at the op-amp's low-impedance output instead.

## 10.8 The output side: swing, current limit and output resistance

### Output voltage swing and saturation

The output stage of an op-amp is a push-pull pair (Chapter 7) whose transistors need some voltage across them to conduct, and whose drive circuits need more. So the output cannot reach the supply rails: a 741 typically saturates about 1 to 2 V inside each rail with a light load, so roughly $\pm 13$ to $\pm 14$ V on $\pm 15$ V supplies. Lab 4 step 8 has you measure both saturation voltages, with no load and with 510 Ω, and then repeat with the LT1632C, a *rail-to-rail* op-amp whose output transistors are connected so that they can pull the output to within a small fraction of a volt of either supply (Q 1.9 asks how the two differ).

Saturation is not gentle. When the output hits a rail, the feedback loop is broken, $v_+ \ne v_-$, and internal nodes go to extreme voltages. Recovering takes time. Lab 4 makes the point about comparators: because of the internal compensation capacitor and the nature of the output stage, "driving such an amplifier into saturation can require a long time for it to recover", which makes an op-amp "a pretty bad choice" for a comparator at high frequencies. Dedicated comparators such as the LT1011A run without compensation and have open-collector outputs that need a pull-up resistor.

### Output current limit

The op-amp's output transistors are small, and their current is limited on purpose so that a short circuit does not destroy the chip. Lab 4 states that the LF356 can supply about 25 mA and "is short-circuit protected to limit its output current to a value that will not destroy the device". The same order of magnitude holds for the 741.

The current limit becomes a voltage limit as soon as the load is small. With a load $R_L$ and current limit $I_{lim}$, the largest output magnitude is

$$
|v_{out}|_{max} = \min\left(V_{sat},\; I_{lim}R_L\right) .
$$

The crossover load, below which current is the binding limit, is $R_L = V_{sat}/I_{lim}$. For $V_{sat} = 13$ V and $I_{lim} = 25$ mA it is 520 Ω. Lab 4's 510 Ω test load sits almost exactly there: $25\ \text{mA}\times 510\ \Omega = 12.75$ V, so the loaded swing is slightly reduced, and the output stage's internal resistance (below) reduces it further. Q 1.7 asks you to observe the difference.

<!-- visual:f10-4 -->

Figure 10.4 plots the largest output amplitude against load resistance for two output stages: a conventional one that saturates 2 V inside the rails and a rail-to-rail one that saturates 0.1 V inside, both with a 25 mA current limit. Above the crossover load the curves are flat at the saturation voltage; below it they fall on the same straight line $I_{lim}R_L$, on which no choice of op-amp helps. The only cure for a heavy load is more current.

That is what Lab 4 Experiment 5 builds: a push-pull booster of a 2N3904 and a 2N3906 (each good for 200 mA and 350 mW) after the LF356. Without feedback around the booster (Figure 5a of the lab) the output suffers crossover distortion, because the transistors' base-emitter drops create a dead band. With the feedback resistor taken from the booster's output (Figure 5b) the op-amp's loop gain divides that distortion by the feedback factor, as Chapter 8 showed, and the op-amp's output visibly jumps across the dead band at every zero crossing. How fast it can jump is, once more, the slew rate.

### Non-zero output resistance

Model the op-amp's output as the ideal source $A v_d$ behind an **open-loop output resistance** $r_o$, typically tens of ohms (75 Ω is a common 741 figure). Chapter 8 showed that voltage-sampling feedback divides it by the feedback factor:

$$
R_{out,cl} = \frac{r_o}{1 + A\beta} .
$$

At DC, with $A\beta = 200{,}000\times 0.1 = 20{,}000$, a gain-10 amplifier has $75/20{,}001 = 3.75$ mΩ of output resistance. But $A$ falls with frequency, and so does the improvement. With the single-pole model at a frequency where $|A| = 100$ (100 kHz for $f_T = 10$ MHz, or 10 kHz for $f_T = 1$ MHz), $A\beta \approx -10j$ and

$$
|R_{out,cl}| = \frac{75}{|1 - 10j|} = \frac{75}{\sqrt{101}} = 7.46\ \Omega .
$$

So the closed-loop output resistance rises in proportion to frequency, which is the behaviour of an inductance (beyond the course: this is why some op-amps ring or oscillate when they drive a capacitive load; the rising output impedance and the load capacitance add a pole inside the loop). At audio frequencies and moderate loads the effect is small, but it is not zero, and it grows with gain because $\beta$ shrinks.

## 10.9 Frequency compensation

### The problem: every op-amp has more than one pole

An op-amp is several amplifier stages in cascade, and each stage has capacitances at its nodes, so each contributes a pole. A typical uncompensated op-amp might have an open-loop gain of $10^{5}$ with poles at, say, 100 kHz, 2 MHz and 10 MHz. Each pole adds up to 90 degrees of phase lag. By the third pole the lag has passed 180 degrees, and Chapter 8 explained what that means: the subtraction at the summing junction turns into an addition, negative feedback becomes positive feedback, and if the loop gain $|A\beta|$ is still 1 or more at that frequency, the circuit oscillates.

The stability rule you can use, stated informally, is: **at the frequency $f_c$ where $|A\beta| = 1$ (the loop-gain crossover), the total phase lag of $A\beta$ must be comfortably less than 180 degrees.** The amount by which it falls short is the **phase margin**,

$$
PM = 180^{\circ} - \left|\angle A\beta(f_c)\right| .
$$

A phase margin near zero means oscillation; around 45 degrees, a response with a noticeable overshoot; 60 degrees or more, a well-behaved response. (Beyond the course: the rigorous statement is the Nyquist criterion, which applies to the loop gain of any linear feedback system.)

Since $|A\beta| = |A|\beta$ and $\beta \le 1$, the largest loop gain, and the highest crossover frequency, occurs for $\beta = 1$: the follower. For an op-amp whose phase lag keeps increasing with frequency (the usual case), a circuit that is stable as a follower is stable at every higher noise gain with a resistive feedback network, because its crossover sits at a lower frequency where the lag is smaller. This is why the follower is the stability worst case, and why Lab 4 insists that the unused half of a dual op-amp be connected as a follower with its input grounded: left floating, it may oscillate and disturb the other half through the shared supply pins.

### Dominant-pole compensation

**Compensation** is the deliberate shaping of $A(f)$ so that the loop is stable. The standard method, used in the 741 and the LF356, is **dominant-pole compensation**: an internal capacitor (about 30 pF in the 741, placed around the second gain stage) creates a pole at a very low frequency, a few hertz, so that $|A|$ falls at 20 dB per decade with a steady 90 degree lag and reaches 1 *before* the next pole can add much more phase.

Let us quantify it with two poles: the dominant pole $f_1$ and the next pole $f_2 \gg f_1$,

$$
A(f) = \frac{A_0}{\left(1 + jf/f_1\right)\left(1 + jf/f_2\right)} .
$$

For frequencies between the poles, $|A| \approx f_T/f$ with $f_T = A_0 f_1$, so the loop gain crosses 1 near $f_c \approx \beta f_T = f_T/G_n$, provided that is below $f_2$. The phase of $A$ at $f_c$ is $-\arctan(f_c/f_1) - \arctan(f_c/f_2) \approx -90^{\circ} - \arctan(f_c/f_2)$, so

$$
PM \approx 90^{\circ} - \arctan\frac{\beta f_T}{f_2} .
$$

The closed-loop response tells the same story in the time domain. Put the two-pole $A$ into $A/(1 + A\beta)$ and multiply top and bottom by the two pole factors. Writing $s = j2\pi f$ and $\omega_1 = 2\pi f_1$, $\omega_2 = 2\pi f_2$, the denominator becomes

$$
\left(1 + \frac{s}{\omega_1}\right)\left(1 + \frac{s}{\omega_2}\right) + A_0\beta = \frac{s^2 + (\omega_1 + \omega_2)s + \omega_1\omega_2(1 + A_0\beta)}{\omega_1\omega_2} .
$$

The numerator of that last fraction is the standard second-order form $s^2 + (\omega_n/Q)s + \omega_n^2$, so

$$
\omega_n = \sqrt{\omega_1\omega_2(1 + A_0\beta)}, \qquad Q = \frac{\omega_n}{\omega_1 + \omega_2} .
$$

With $A_0\beta \gg 1$ and $\omega_1 \ll \omega_2$ we may replace $1 + A_0\beta$ by $A_0\beta$ and $\omega_1 + \omega_2$ by $\omega_2$, so $Q \approx \sqrt{\omega_1\omega_2 A_0\beta}/\omega_2$. Since $\omega_1\omega_2 A_0\beta = \omega_2\,\beta\,(A_0\omega_1) = \omega_2\,\beta\,\omega_T$, we get

$$
Q \approx \sqrt{\frac{\beta f_T}{f_2}} .
$$

This one formula is the whole design rule. A standard result for second-order systems (beyond the course) is that $Q = 1/\sqrt 2 = 0.707$ gives the maximally flat (Butterworth) frequency response, with no peaking and a step overshoot of $e^{-\pi\zeta/\sqrt{1 - \zeta^2}} = 4.3$ per cent, where $\zeta = 1/(2Q)$ is the damping ratio; larger $Q$ means peaking in frequency and ringing in time. So a well-behaved follower ($\beta = 1$) needs $f_T \le f_2/2$: the dominant pole must be placed low enough that the unity-gain frequency sits an octave below the second pole. That is the price of unconditional stability: the gain-bandwidth product is fixed by the second pole, not by how fast the transistors could go.

> **Worked example 10.9: unity-gain stable and decompensated op-amps**
>
> *A unity-gain stable part.* Model an op-amp with $A_0 = 200{,}000$, $f_1 = 5$ Hz ($f_T = 1$ MHz) and $f_2 = 2$ MHz. As a follower, $Q \approx \sqrt{1\times 1/2} = 0.707$: maximally flat. Solving $|A\beta| = 1$ numerically gives $f_c = 910$ kHz and a phase margin of $180 - \arctan(910{,}000/5) - \arctan(910/2000) = 65.5$ degrees.
>
> *A decompensated part.* Keep the same second pole scaled up, $f_2 = 8$ MHz, but use a smaller compensation capacitor so that $f_1 = 200$ Hz and $A_0 = 10^{5}$: $f_T = 20$ MHz, twenty times more. As a follower, $Q \approx \sqrt{20/8} = 1.58$. The step overshoot is $e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$ with damping ratio $\zeta = 1/(2Q) = 0.316$, which is 35 per cent, and the frequency response peaks by 4.4 dB; the phase margin is only 35 degrees. Real op-amps have further poles beyond $f_2$, which eat the remaining margin, so in practice such a part may oscillate as a follower. At a noise gain of 5 ($\beta = 0.2$), $Q \approx \sqrt{0.2\times 20/8} = 0.707$ and the phase margin is back to 65.5 degrees.
>
> The second case is the situation of the LF357, which is the LF356 with less internal compensation: data sheets quote about 20 MHz of gain-bandwidth product for the LF357 against about 5 MHz for the LF356, and require a closed-loop gain of at least 5. The course's Lab 6 warns that the LF357 "will oscillate as soon as the gain is turned down below 5", which is why it cannot be used with a feedback volume control that can turn the gain down towards 1. (The model numbers here are illustrative; only the gain-of-5 minimum is from the course.)

<!-- visual:f10-5 -->

Figure 10.5 shows both op-amps of the worked example. The top panel is the Bode magnitude plot of $|A|$ with the two poles marked, together with the horizontal lines $1/\beta$ for noise gains 1 and 5; each crossover is where a line meets the curve. The bottom panel shows the step responses of the decompensated part at noise gain 1 (35 per cent overshoot) and noise gain 5 (4.3 per cent).

### What compensation costs, and the alternatives

Dominant-pole compensation buys stability at a high price. The open-loop gain at audio frequencies is tiny compared with $A_0$ (a 741 has only 40 dB at 10 kHz), the gain-bandwidth product is limited by $f_2$, and the slew rate is limited by the compensation capacitor ($SR = I_T/C_c$, Section 10.4). Designers therefore have several choices:

- **Internally compensated, unity-gain stable** parts (741, LF356, most general-purpose op-amps): safe in any resistive feedback circuit; slowest for a given technology.
- **Decompensated** parts (LF357): several times more bandwidth and slew rate, stable only above a stated minimum noise gain. Use them in high-gain stages.
- **Externally compensated** parts: a pin for a user-chosen capacitor, so that the compensation can be matched to the circuit's actual noise gain (beyond the course).
- **Comparators**: no compensation at all, because they are never used with negative feedback.

Two practical cautions complete the picture. Capacitance on the inverting input (from long wires or a breadboard) adds a pole inside the loop and lowers the phase margin; a small capacitor across $R_f$ restores it (Chapter 9's lossy integrator is that circuit taken to the extreme). And supply bypassing is part of compensation: Lab 4's Experiment 5 hints that 10 nF or 100 nF bypass capacitors may be needed "to keep your circuit from oscillating" when the booster draws large currents, because supply-line impedance closes an unintended feedback path.

> **Warning: compensation is about the noise gain**
>
> An inverting amplifier with signal gain $-1$ has noise gain 2, so a part stable at noise gains of 2 or more can be used there; a follower needs true unity-gain stability. A feedback volume control that can reach $R_f = 0$ takes the noise gain to 1. Always check the minimum noise gain a circuit can reach, not its nominal signal gain.

## 10.10 Choosing an op-amp

### The three op-amps of the course

Lab 4 introduces four integrated circuits with one sentence each: the LM741, "one of the earliest of popular operational amplifiers"; the LF356, "a precision JFET-input op-amp with very low input bias current, wider open-loop bandwidth, higher slew rate"; the LT1632C, "a dual rail-to-rail op-amp"; and the LT1011A comparator. The table collects the properties this chapter has discussed, with representative typical data-sheet figures at 25 °C and $\pm 15$ V. They are for orientation only: always take real design numbers, and especially guaranteed worst-case limits, from the current data sheet of the exact part.

| Property | LM741 | LF356 | LT1632C |
|---|---|---|---|
| Input stage | bipolar | JFET | bipolar, rail-to-rail |
| Input bias current $I_B$ | about 80 nA | about 30 pA | hundreds of nA |
| Offset voltage $V_{OS}$ | about 1 mV | about 3 mV | under 1 mV |
| Gain-bandwidth product | about 1 MHz | about 5 MHz | tens of MHz |
| Slew rate | about 0.5 V/µs | about 12 V/µs | tens of V/µs |
| Output swing ($\pm 15$ V) | about 1 to 2 V from rails | about 1 to 2 V from rails | near the rails |
| Output current (short-circuit) | about 25 mA | about 25 mA (course) | tens of mA |
| Stable at unity gain | yes | yes | yes |

(The LF357, the decompensated sibling of the LF356, has about 20 MHz of GBW but needs a noise gain of at least 5.) The two trade-offs the table makes visible are: JFET inputs cost you offset *voltage* but save you three orders of magnitude of bias *current*; and the 741 loses to the LF356 on bandwidth and slew rate by large factors, which Lab 4 Experiment 2 has you measure directly (Q 2.1 and Q 2.2).

### A selection procedure

Good op-amp selection is a checklist, worked from the specification of the circuit to the data sheet, one limitation at a time. For each item, compute what the circuit *needs*, then compare with the data sheet *with margin*.

1. **Supplies and signal range.** What are the supply voltages? Must the output swing close to the rails, or the inputs accept signals near a rail (single-supply circuits)? If so, you need rail-to-rail output or input.
2. **Bandwidth.** From the largest noise gain $G_n$ and the highest frequency at which the gain must be accurate, require $f_T \ge G_n f_H$, and more if the response must be flat to within a fraction of a dB (Section 10.3).
3. **Slew rate.** From the largest output amplitude at the highest frequency, require $SR \ge 2\pi f V_p$, with a safety factor (Section 10.4).
4. **DC accuracy.** Estimate $G_nV_{OS} + R_fI_{OS}$ (or $I_BR$ without compensation) and its drift over temperature. If the signal is AC, consider a DC noise gain of 1 instead (Section 10.6).
5. **Source resistance.** High source resistances call for JFET or CMOS inputs (Sections 10.5 and 10.7).
6. **Load.** Compute the peak load current; if it exceeds the output current limit, add a booster stage (Section 10.8).
7. **Stability.** Check the minimum noise gain the circuit can reach against the part's compensation (Section 10.9), and any capacitive load.

Cost, supply current, noise, package and availability come after these, but they often decide between parts that pass every technical test.

> **Worked example 10.10: choosing between the 741 and the LF356**
>
> A non-inverting preamplifier must have a gain of 21, a response no more than 0.5 dB down at 50 kHz, a 5 V peak output at 50 kHz without slewing, and a DC-coupled 100 kΩ source.
>
> *Bandwidth.* A single-pole response is 0.5 dB down where $1/\sqrt{1 + (f/f_H)^2} = 10^{-0.5/20}$. Square, invert and solve: $(f/f_H)^2 = 10^{0.05} - 1 = 0.1220$, so $f_H = 50\ \text{kHz}/\sqrt{0.1220} = 143.1$ kHz. With $G_n = 21$, $f_T \ge 21\times 143.1\ \text{kHz} = 3.01$ MHz.
>
> *Slew rate.* $SR \ge 2\pi\times 50{,}000\times 5 = 1.57\times 10^{6}$ V/s $= 1.57$ V/µs; with a factor-of-2 margin, about 3.1 V/µs.
>
> *Bias current.* The 100 kΩ source carries the non-inverting input's bias current. With a 741, $80\ \text{nA}\times 100\ \text{kΩ} = 8$ mV at the input, 168 mV at the output after a gain of 21. With an LF356, $30\ \text{pA}\times 100\ \text{kΩ} = 3$ µV, negligible.
>
> (The $I_{B-}R_2$ term of Exercise 9 would cancel much of this only if $R_1\parallel R_2$ were near 100 kΩ, which for a gain of 21 needs feedback resistors of megohms; so most of the 168 mV stands.)
>
> *Verdict.* The 741 fails the bandwidth and slew tests outright (1 MHz against 3.01 MHz, 0.5 V/µs against 1.57 V/µs) and gives a large DC error (168 mV). The LF356 passes all three with margin: about 5 MHz, about 12 V/µs and microvolts of bias error. Its larger $V_{OS}$, about 3 mV, gives $21\times 3 = 63$ mV of output offset; if that matters, add the null potentiometer or block DC in the feedback leg (Section 10.6).

## 10.11 Exercises

Unless stated otherwise, use the single-pole model $A(f) = A_0/(1 + jf/f_p)$ and the representative op-amp figures of Section 10.10.

1. **(Concept)** Resistors $R_{in} = 10$ kΩ and $R_f = 40$ kΩ are used once as an inverting amplifier and once as a non-inverting amplifier (with $R_{in}$ to ground), both on an op-amp with $f_T = 1$ MHz and $V_{OS} = 1$ mV. Give the signal gain, noise gain, bandwidth and output offset of each. Which differ and which are the same, and why?
2. **(Computation)** (a) Convert 86 dB and 34 dB to voltage ratios. (b) For a 741 modelled with $A_0 = 10^{5}$ and $f_p = 10$ Hz, find $|A|$ at 100 Hz and express it in dB. (c) At what frequency is $|A| = 0$ dB?
3. **(Computation)** A non-inverting amplifier with $R_2 = 19$ kΩ and $R_1 = 1$ kΩ uses the op-amp of Exercise 2. At 20 kHz, find $|A|$, then the closed-loop gain by the handout's real arithmetic and by the exact complex formula. Check the exact value against the closed-loop single-pole response.
4. **(Derivation)** For the inverting amplifier, derive the closed-loop gain with a finite gain $A$ from KCL and the relation $v_{out} = -Av_-$, and show that with a single-pole $A$ its bandwidth is $f_p(1 + A_0\beta)$ with $\beta = R_{in}/(R_{in} + R_f)$.
5. **(Computation)** (Lab 4, Q 2.1.) Repeat Worked example 10.2 for an LF356 with $f_T = 5$ MHz. By what factor does the gain $-10$ bandwidth exceed that of the 741?
6. **(Computation)** An LF356 slews at 12 V/µs. (a) What is the highest frequency at which it can deliver an undistorted 10 V peak sine? (b) What is the largest undistorted sine amplitude at 500 kHz? (c) If it is heavily overdriven at 500 kHz, what is the peak of the triangle wave at its output?
7. **(Computation)** (a) On a scope, the sloping side of a trapezoidal output goes from $-3.2$ V to $+3.2$ V in 0.52 µs. What is the slew rate? (b) A 741 (0.5 V/µs) is driven with a square wave so large that its output would be a $\pm 5$ V square wave if it could. Above what frequency does the output never reach $\pm 5$ V, becoming a pure triangle?
8. **(Computation)** For an LF356 follower with $f_T = 5$ MHz and $SR = 12$ V/µs: (a) find the largest input step for which the output is a pure exponential; (b) for a 2 V step, how long does the slewing ramp last before the exponential tail takes over?
9. **(Proof)** A non-inverting amplifier has $R_1$ from the inverting input to ground, $R_2$ from the output to the inverting input, and a resistor $R_s$ between a grounded source and the non-inverting input. Show that the output error due to bias currents is $v_{out} = I_{B-}R_2 - I_{B+}R_s(1 + R_2/R_1)$, and that it reduces to $R_2(I_{B-} - I_{B+})$ when $R_s = R_1\parallel R_2$. Evaluate for $R_1 = 10$ kΩ, $R_2 = 90$ kΩ, $I_B = 80$ nA, $I_{OS} = 20$ nA, with and without $R_s$.
10. **(Computation)** An inverting amplifier has $R_{in} = 20$ kΩ and $R_f = 200$ kΩ on an op-amp with $V_{OS} = 2$ mV, $I_B = 80$ nA and $I_{OS} = 30$ nA. (a) Find the ideal $R_3$ and the nearest 5 per cent value. (b) Find the worst-case output error with the ideal $R_3$. (c) With the standard value and equal bias currents, how large is the residue due to the imperfect balance?
11. **(Application)** (Adapted from Quiz 2 and the Lab 5 specifications.) A power amplifier's input op-amp is a non-inverting stage with $R_2 = 100$ kΩ and $R_1 = 10$ kΩ. The op-amp's offset voltage is guaranteed below 10 mV, and the loudspeaker specification requires an output offset below 50 mV. (a) Does the DC-coupled stage meet the specification in the worst case? (b) A capacitor $C$ is put in series with $R_1$. What is the DC gain now, and does the stage pass? (c) Find the $C$ that places the low-frequency $-3$ dB point at 10 Hz, exactly and in the usual approximation $1/(2\pi R_1C)$.
12. **(Computation)** A sensor amplifier has noise gain 1000 and is nulled at 25 °C. Over an operating range of 0 to 70 °C its output may not drift by more than 10 mV because of offset voltage. What is the largest allowable offset drift in µV/°C? Could a part with the LF356's typical 5 µV/°C be used?
13. **(Application)** (Lab 4, Experiment 3.) A follower is fed through a 10 MΩ series resistor. (a) Its gain falls to $1/\sqrt 2$ at 2.0 kHz. Estimate the stray capacitance. (b) Estimate the DC output shift with a 741 and with an LF356. (c) Q 3.2: what does a 10 MΩ scope probe do to a low-frequency measurement at the op-amp input?
14. **(Computation)** A 741 saturates at $\pm 13.5$ V with light loads and limits its output current at 25 mA. (a) What is the largest peak output into 330 Ω? (b) Below what load resistance does the current limit set the swing? (c) With $r_o = 75$ Ω, $A_0 = 10^{5}$, $f_p = 10$ Hz and $\beta = 0.5$, find the magnitude of the closed-loop output resistance at 100 kHz.
15. **(Computation and concept)** An op-amp has $f_T = 30$ MHz and a second pole at $f_2 = 10$ MHz. (a) Find $Q$ and the step overshoot as a follower. (b) What minimum noise gain gives $Q \le 0.707$, and what is the approximate phase margin there? (c) Can it be used as an inverting amplifier of gain $-5$? Of gain $-4$?
16. **(Application)** (Adapted from Quiz 2, question 1l.) In an inverting amplifier, $R_1 = 10$ kΩ is in series with an input coupling capacitor $C_1$, and $R_2 = 100$ kΩ is paralleled by $C_2$; the non-inverting input is grounded. The LF357 is replaced by a 741 that draws $I_B = 1$ µA (assume $I_{OS} = 0.2$ µA). What is the DC output error, what change should be made to the circuit, and what error remains?
17. **(Application)** (Lab 4, Experiment 5, Q 5.6 and Q 5.7.) A push-pull booster runs from $\pm 15$ V, and each transistor should dissipate no more than 200 mW. Using the Class B worst-case dissipation per transistor, $V_{CC}^2/(\pi^2R_L)$, from Chapter 7, find the smallest load and the nearest standard value above it. Check the transistors' 200 mA rating. Then compare with the LF356 driving that load alone.

### Solutions

> **Solution 10.1**
>
> Both circuits have $\beta = 10/(10 + 40) = 0.2$, so noise gain $G_n = 5$. The inverting signal gain is $-40/10 = -4$; the non-inverting signal gain is $1 + 4 = 5$.
>
> Bandwidth: $f_T/G_n = 1\ \text{MHz}/5 = 200$ kHz for both (Theorem 10.2). Output offset: $G_nV_{OS} = 5$ mV for both (Section 10.6).
>
> Only the signal gain differs. Bandwidth and offset are properties of the feedback loop, which is the same network ($\beta$) in both; the input signal merely enters the loop at a different point.

> **Solution 10.2**
>
> (a) $10^{86/20} = 10^{4.3} = 19{,}953$; $10^{34/20} = 10^{1.7} = 50.1$.
>
> (b) $|A| = 10^{5}/\sqrt{1 + (100/10)^2} = 10^{5}/\sqrt{101} = 9950$, and $20\log_{10}9950 = 79.96$ dB, essentially 80 dB, as the $-20$ dB per decade slope from 100 dB at 10 Hz predicts.
>
> (c) $|A| = 1$ at $f \approx A_0f_p = 1$ MHz, the unity-gain frequency.

> **Solution 10.3**
>
> $\beta = 1/(1 + 19) = 0.05$ and the ideal gain is 20. At 20 kHz, $f/f_p = 2000$, so $|A| = 10^{5}/\sqrt{1 + 2000^2} = 50.0$ (34 dB).
>
> Real arithmetic: $50/(1 + 50\times 0.05) = 50/3.5 = 14.3$.
>
> Exact: $A \approx -50j$, so $A\beta \approx -2.5j$ and $|1 + A\beta| = \sqrt{1 + 6.25} = 2.693$, giving $|A_v| = 50/2.693 = 18.57$ (the full complex computation gives 18.57 at a phase of $-21.8$ degrees).
>
> Check: the closed-loop DC gain is $10^{5}/5001 = 19.996$ and the bandwidth $10\times 5001 = 50{,}010$ Hz, so at 20 kHz the single-pole response is $19.996/\sqrt{1 + (20{,}000/50{,}010)^2} = 18.57$. The two agree; the real arithmetic underestimates by 23 per cent, as Theorem 10.1 guarantees it must (in the safe direction).

> **Solution 10.4**
>
> With $v_{in}$ applied through $R_{in}$ and the non-inverting input grounded, the op-amp draws no current, so the inverting node voltage is the divider between $v_{in}$ and $v_{out}$ (superposition):
>
> $v_- = \dfrac{R_f}{R_{in} + R_f}v_{in} + \dfrac{R_{in}}{R_{in} + R_f}v_{out} = (1 - \beta)v_{in} + \beta v_{out}$.
>
> The op-amp gives $v_{out} = A(0 - v_-) = -A(1 - \beta)v_{in} - A\beta v_{out}$. Collect $v_{out}$: $v_{out}(1 + A\beta) = -A(1 - \beta)v_{in}$, so
>
> $A_v = -\dfrac{A(1 - \beta)}{1 + A\beta} = -\dfrac{1 - \beta}{\beta}\cdot\dfrac{A\beta}{1 + A\beta} = -\dfrac{R_f}{R_{in}}\cdot\dfrac{1}{1 + 1/(A\beta)}$,
>
> using $(1 - \beta)/\beta = R_f/R_{in}$. Substituting $A = A_0/(1 + jf/f_p)$ into the correction factor, exactly as in Section 10.3, gives $\dfrac{A_0\beta}{1 + A_0\beta}\cdot\dfrac{1}{1 + jf/(f_p(1 + A_0\beta))}$: a single pole at $f_p(1 + A_0\beta)$.

> **Solution 10.5**
>
> Gain $-1$: $G_n = 2$, $f_H = 5\ \text{MHz}/2 = 2.5$ MHz. Gain $-10$: $G_n = 11$, $f_H = 5\ \text{MHz}/11 = 455$ kHz. The ratio to the 741's 90.9 kHz is $455/90.9 = 5.0$, the ratio of the two gain-bandwidth products. (At 2.5 MHz other effects, such as the second pole, stray capacitance and the scope probe, will begin to matter, so expect the measured gain $-1$ figure to differ more from the prediction.)

> **Solution 10.6**
>
> (a) $f = SR/(2\pi V_p) = 12\times 10^{6}/(2\pi\times 10) = 191$ kHz.
>
> (b) $V_p = 12\times 10^{6}/(2\pi\times 5\times 10^{5}) = 3.82$ V.
>
> (c) Each half period, $1/(2f) = 1$ µs, the output ramps at 12 V/µs through $2V$: $2V = 12$ V, so $V = SR/(4f) = 6.0$ V. Notice that this exceeds the 3.82 V undistorted limit: the triangle is what the output does when it is asked for more, and it is a distorted signal.

> **Solution 10.7**
>
> (a) $SR = \Delta V/\Delta t = 6.4\ \text{V}/0.52\ \text{µs} = 12.3$ V/µs.
>
> (b) Each transition from $-5$ V to $+5$ V takes $10\ \text{V}/(0.5\ \text{V/µs}) = 20$ µs. If the half period is shorter than that, the output reverses before reaching the target, so it is a triangle. The half period $1/(2f) = 20$ µs at $f = 25$ kHz; above 25 kHz the output never reaches $\pm 5$ V.

> **Solution 10.8**
>
> (a) The exponential's initial slope, $2\pi f_HV$, must not exceed $SR$; for a follower $f_H = f_T$. So $V \le 12\times 10^{6}/(2\pi\times 5\times 10^{6}) = 0.382$ V.
>
> (b) The output ramps at the slew rate until the remaining distance is 0.382 V (from there on the exponential's slope is below $SR$). The ramp covers $2 - 0.382 = 1.618$ V in $1.618/12 = 0.135$ µs.

> **Solution 10.9**
>
> The non-inverting input draws $I_{B+}$ from ground through $R_s$: $v_+ = -I_{B+}R_s$. With feedback, $v_- = v_+$. KCL at the inverting node: $v_-/R_1 + (v_- - v_{out})/R_2 + I_{B-} = 0$. Multiply by $R_2$: $v_{out} = v_-(1 + R_2/R_1) + I_{B-}R_2 = I_{B-}R_2 - I_{B+}R_s(1 + R_2/R_1)$.
>
> With $R_s = R_1R_2/(R_1 + R_2)$, $R_s(1 + R_2/R_1) = R_2$ (the same algebra as in Theorem 10.3), so $v_{out} = R_2(I_{B-} - I_{B+})$, of magnitude $I_{OS}R_2$.
>
> Numbers: without $R_s$, $v_{out} = 80\ \text{nA}\times 90\ \text{kΩ} = 7.2$ mV. With $R_s = 10\ \text{k}\parallel 90\ \text{k} = 9.0$ kΩ, the worst case is $20\ \text{nA}\times 90\ \text{kΩ} = 1.8$ mV.

> **Solution 10.10**
>
> (a) $R_3 = 20\ \text{k}\parallel 200\ \text{k} = 4000/220\ \text{kΩ} = 18.18$ kΩ; use 18 kΩ.
>
> (b) $G_n = 1 + 200/20 = 11$. Worst case: $G_nV_{OS} + R_fI_{OS} = 11\times 2\ \text{mV} + 200\ \text{kΩ}\times 30\ \text{nA} = 22 + 6 = 28$ mV.
>
> (c) With $I_{B+} = I_{B-} = 80$ nA, Theorem 10.3's general expression gives $80\ \text{nA}\times(200\ \text{kΩ} - 18\ \text{kΩ}\times 11) = 80\ \text{nA}\times 2\ \text{kΩ} = 0.16$ mV, negligible beside the 28 mV.

> **Solution 10.11**
>
> (a) DC-coupled, $G_n = 1 + 100/10 = 11$, so the worst-case output offset is $11\times 10 = 110$ mV, which fails the 50 mV limit.
>
> (b) With $C$ in series with $R_1$, no DC current flows in $R_1$, so at DC the stage is a follower, $G_n = 1$: the offset is at most 10 mV (plus the negligible $I_BR_2$ term for a JFET op-amp, $30\ \text{pA}\times 100\ \text{kΩ} = 3$ µV). It passes.
>
> (c) The gain is $1 + R_2/(R_1 + 1/(j\omega C)) = \dfrac{1 + j\omega C(R_1 + R_2)}{1 + j\omega CR_1}$. Put $x = \omega CR_1$: $|A_v|^2 = (1 + 121x^2)/(1 + x^2)$. Setting it equal to $11^2/2 = 60.5$: $1 + 121x^2 = 60.5 + 60.5x^2$, so $x^2 = 59.5/60.5$ and $x = 0.9917$. Then $C = 0.9917/(2\pi\times 10\ \text{Hz}\times 10\ \text{kΩ}) = 1.578$ µF. The approximation $C = 1/(2\pi\times 10\times 10^{4}) = 1.592$ µF is within 1 per cent, because the zero at $1/(2\pi C(R_1 + R_2))$ lies a factor of 11 lower.

> **Solution 10.12**
>
> The worst temperature excursion from 25 °C is 45 °C (up to 70 °C). We need $1000\times TCV_{OS}\times 45\ \text{°C} \le 10$ mV, so $TCV_{OS} \le 10\ \text{mV}/45{,}000 = 0.222$ µV/°C. A part with 5 µV/°C would drift by $1000\times 5\times 45 = 225$ mV: more than twenty times too much. This application needs a precision (or chopper-stabilised) op-amp.

> **Solution 10.13**
>
> (a) $C = 1/(2\pi Rf) = 1/(2\pi\times 10^{7}\times 2000) = 7.96$ pF.
>
> (b) 741: $80\ \text{nA}\times 10\ \text{MΩ} = 0.8$ V. LF356: $30\ \text{pA}\times 10\ \text{MΩ} = 0.3$ mV.
>
> (c) The probe's 10 MΩ to ground forms a divider with the 10 MΩ source resistor, so it halves the voltage at that node (and changes the circuit while you measure it). Its capacitance also adds to the stray capacitance and lowers the corner frequency. Measure at the follower's output instead.

> **Solution 10.14**
>
> (a) $I_{lim}R_L = 25\ \text{mA}\times 330\ \Omega = 8.25$ V, less than 13.5 V, so 8.25 V peak.
>
> (b) $R_L = V_{sat}/I_{lim} = 13.5/0.025 = 540$ Ω.
>
> (c) At 100 kHz, $A = 10^{5}/(1 + 10^{4}j) \approx -10j$, so $A\beta \approx -5j$ and $|R_{out,cl}| = 75/\sqrt{1 + 25} = 14.7$ Ω.

> **Solution 10.15**
>
> (a) $Q \approx \sqrt{\beta f_T/f_2} = \sqrt{30/10} = 1.732$. Then $\zeta = 1/(2Q) = 0.289$ and the overshoot is $e^{-\pi\times 0.289/\sqrt{1 - 0.0833}} = 0.388$, or 38.8 per cent. (Further poles in a real part would make this worse, possibly oscillation.)
>
> (b) $Q \le 0.707$ needs $\beta f_T/f_2 \le 1/2$, so $\beta \le 10/(2\times 30) = 1/6$: $G_n \ge 6$. Then $\beta f_T = 5$ MHz and $PM \approx 90 - \arctan(5/10) = 63.4$ degrees.
>
> (c) Gain $-5$ has $G_n = 6$: acceptable. Gain $-4$ has $G_n = 5$, $Q = \sqrt{0.6} = 0.775$ and about 7.0 per cent overshoot: usable if slight peaking is tolerable, but below the maximally flat criterion.

> **Solution 10.16**
>
> At DC, $C_1$ is open and $C_2$ is open, so the inverting node sees only $R_2 = 100$ kΩ to the output. The bias current of the inverting input flows through $R_2$: $v_{out} = I_{B-}R_2 = 1\ \text{µA}\times 100\ \text{kΩ} = 0.1$ V of DC error.
>
> Change: put a resistor equal to the DC resistance seen by the inverting input, $R_3 = R_2 = 100$ kΩ, from the non-inverting input to ground (the Quiz 2 review sheet's rule that with a coupling capacitor the offset resistor is "simply the feedback resistor"). Then $v_+ = -I_{B+}R_3$, the DC noise gain is 1, and $v_{out} = I_{B-}R_2 - I_{B+}R_3 = R_2(I_{B-} - I_{B+})$, at most $0.2\ \text{µA}\times 100\ \text{kΩ} = 20$ mV.

> **Solution 10.17**
>
> $R_L \ge V_{CC}^2/(\pi^2P) = 15^2/(\pi^2\times 0.2) = 225/1.974 = 114$ Ω; the next standard value is 120 Ω. The peak current at full swing is at most $15/120 = 0.125$ A $= 125$ mA, within the 200 mA rating.
>
> The LF356 alone, limited to about 25 mA, can drive 120 Ω only to $25\ \text{mA}\times 120\ \Omega = 3.0$ V peak (Section 10.8), a fifth of the booster's swing. Q 5.7 asks you to find this limit on the bench and on the data sheet.

## 10.12 Summary

A real op-amp departs from the ideal in a handful of ways, and each has a simple model. The open-loop gain is finite and, for an internally compensated part, falls at 20 dB per decade from a low dominant pole; read it from the data-sheet curve in decibels, remember that it carries a phase of about $-90$ degrees, and the closed-loop gain is $1/\beta$ to within $1/(1 + A\beta)$. Gain times bandwidth is constant: the closed-loop bandwidth is $f_T/G_n$, where the noise gain $G_n = 1 + R_f/R_{in}$ applies to inverting and non-inverting circuits alike. Large signals meet a different limit, the slew rate, a maximum $dv_{out}/dt$ set by the current available to charge the compensation capacitor; a sine of peak $V_p$ at frequency $f$ needs $2\pi fV_p \le SR$. DC accuracy is spoiled by bias currents, which turn every input-path resistance into an error voltage and are balanced by equal DC resistances at the two inputs, and by the offset voltage, which reaches the output multiplied by the noise gain, can be nulled, and drifts with temperature. The input and output have ranges, a common-mode rejection, a finite input resistance, a current limit and an output resistance that rises with frequency. Internal compensation buys stability by making the op-amp single-pole up to its unity-gain frequency; decompensated parts are faster but need a minimum noise gain. Choosing an op-amp is a checklist that compares each of these limits with what the circuit needs.

- Noise gain $G_n = 1/\beta = 1 + R_f/R_{in}$ controls accuracy, bandwidth ($f_T/G_n$), output offset ($G_nV_{OS}$) and stability, whatever the signal gain.
- Real arithmetic with $|A|$ underestimates the closed-loop gain; include the $-90$ degree phase for a prediction.
- Slewing: $SR \ge 2\pi fV_p$; full-power bandwidth $SR/(2\pi V_{p,max})$; measure $SR$ from the sides of a square-wave response.
- Bias current: make the DC resistances at the two inputs equal ($R_3 = R_{in}\parallel R_f$), leaving $I_{OS}R_f$.
- Offset: $G_nV_{OS}$ at the output; null it, or make the DC noise gain 1 with a capacitor; budget for drift.
- Output: $\min(V_{sat}, I_{lim}R_L)$; boost the current for heavy loads; rail-to-rail parts for swing near the supplies.
- Stability: $Q \approx \sqrt{\beta f_T/f_2}$; the follower is the worst case; check the minimum noise gain a circuit can reach.

## Sources

- MIT OpenCourseWare, 6.101 Introductory Analog Electronics Laboratory, Spring 2007 (https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/). All handouts by Ron Roscoe.
- Handout "Non-inverting amplifier gain analysis using finite open-loop gain examples" (741 open-loop curve read at 1 Hz, 1 kHz and 10 kHz; closed-loop gains and the loop-gain decibel rule). Worked example 10.1 and Exercise 3 reuse its method with new numbers.
- Handout "Non-inverting amplifier gain derivation with finite open-loop gain analysis" (assumptions, the feedback transfer function $\beta$, $A/(1 + A\beta)$, and the fall of the closed-loop gain where $A$ approaches the closed-loop gain).
- Handout "Feedback" (finite-gain example and the bandwidth of a gain-1000 741 amplifier) and handout "Ideal op-amp assumptions and reality" (the AC and DC ideal assumptions listed in Section 10.1).
- Handout "Inverting amplifier offset due to bias current" (the KCL analysis and the condition for zero output offset), the basis of Theorem 10.3.
- Laboratory No. 4: Experiment 1 (offset, offset-null potentiometer, bandwidth, the factor 5.5, slew-rate mechanism and measurements, saturation with and without load, LT1632C), Experiment 2 (LF356 against LM741), Experiment 3 (10 MΩ source resistance, stray capacitance, comparator recovery), Experiment 4 (differentiator slewing) and Experiment 5 (precision-rectifier recovery, LF356 output current limit, push-pull booster). Worked examples 10.2, 10.4 and 10.6 and Exercises 5, 7, 13 and 17 follow its procedures with illustrative readings; the numbers are the author's, not recorded measurements.
- Laboratory No. 5 specifications (offset, slew rate) and Laboratory No. 6 (feedback gain control; the LF357's minimum gain of 5).
- Quiz 2 (open-loop frequency response of the LF356 and LF357, question 1l on replacing the LF357 with a 741, and the power amplifier with a capacitor in its feedback leg). Exercises 11 and 16 are adapted from it; the solutions are the author's own.
- Quiz 2 review sheet (single-pole model, gain-bandwidth product, offset nulling and offset resistors, benefits and costs of feedback). Syllabus section VIII.A (the list of op-amp limitations followed here) and the readings list (Neamen, Microelectronic Circuit Analysis and Design, Chapter 14; Johnson and Jayakumar, Operational Amplifier Circuits), supplementary and not reproduced.
- Supplementary, author-derived (standard results, not derived in the course materials): Theorem 10.1, the phase-aware evaluation of the handout's examples, Theorem 10.2 for the inverting configuration, the step-response and slew threshold of Section 10.4, the slew-rate and bandwidth link, the CMRR error model, the two-pole compensation analysis ($Q$ and phase margin), the output-resistance frequency dependence, and the selection checklist. Device figures (741, LF356, LF357, LT1632C bias currents, offsets, drift, gain-bandwidth products, slew rates, CMRR, input resistance and output resistance) are representative typical data-sheet values used for illustration; only the LF356's 25 mA output limit and the LF357's minimum gain of 5 are stated in the course materials. Always use the current manufacturer data sheet for design.
