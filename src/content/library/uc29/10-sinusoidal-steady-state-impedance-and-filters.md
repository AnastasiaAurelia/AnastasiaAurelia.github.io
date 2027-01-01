## 10.1 The amplifier that forgets its gain

Take the MOSFET amplifier of Chapters 5 and 6, bias it in saturation, and feed it a small sinusoid through a source resistance. At a low frequency, say 2 kHz, the output is exactly what the small-signal model predicts: a larger, inverted copy of the input. Now turn the frequency knob up toward 20 kHz while holding the input amplitude fixed. Nothing in the small-signal model depends on frequency, so you would expect the output amplitude to stay put. It does not. It shrinks steadily as the frequency rises, and the output peak no longer sits exactly opposite the input peak: it slides a little later in time.

This is the demonstration that opens Lecture 16 of 6.002 (Demo 13 in the course's demonstration notes). The explanation is a capacitor we have so far ignored. The MOSFET gate has a capacitance $C_{GS}$ to the source, and together with the source resistance (100 kΩ in the demonstration) it forms an RC circuit at the gate. The gate voltage, not the input voltage, is what the transistor amplifies. As the frequency rises, the capacitor "acts more as a short", in the words of the demo notes, so the gate sees a smaller and delayed copy of the input. The transistor faithfully amplifies that smaller, delayed copy.

So we need a way to answer a new kind of question: **if a linear circuit is driven by a sinusoid of angular frequency $\omega$, what are the amplitude and the phase of the response, and how do they depend on $\omega$?** Chapters 7 to 9 analysed step responses as functions of time. This chapter changes the variable. We will wait until the transients are over and then describe the circuit by how it treats sinusoids of each frequency. That description is called the **frequency response**, and the lecturer describes the move to it as "a huge transition".

Why sinusoids, and not triangles or square waves? Lecture 16 gives the engineer's answer. Fourier series show that a periodic signal (a square wave, a train of pulses, a musical note) can be written as a sum of sinusoids. If the circuit is linear, superposition then says that the response to the sum is the sum of the responses to each sinusoid. Know how a linear circuit treats a single sinusoid of every frequency, and you know how it treats every periodic signal.

Why the steady state? Because in most circuits the transient dies out quickly, in a few time constants, while we listen to music or watch a radio signal for seconds or hours. What we experience is overwhelmingly the steady-state behaviour. The lecture's summary is blunt: for sinusoidal inputs, focus on the steady state and ignore the transient.

The chapter follows the course's three lectures on the subject. Lecture 16 solves the RC circuit with a sinusoidal input twice: first by the usual differential-equation method, which works but drowns in trigonometry, then by a "sneaky" detour through complex exponentials. Lecture 17 makes the detour shorter still with the **impedance model**, in which capacitors and inductors obey an Ohm's law with complex, frequency-dependent "resistances". Lecture 18 uses impedances to design **filters**, defines the **quality factor** $Q$ of a resonant circuit in the frequency domain, and builds an AM radio tuner.

## 10.2 The usual approach, and why it hurts

### The circuit and its equation

Here is the circuit of Lecture 16: a source $v_I$ drives a resistor $R$ in series with a capacitor $C$, and we want the capacitor voltage $v_C$. The input is switched on at $t = 0$:

$$
v_I(t) = V_i\cos\omega t \quad (t \ge 0), \qquad v_I(t) = 0 \quad (t < 0), \qquad v_C(0) = 0 .
$$

Here $V_i$ is a real, positive amplitude in volts and $\omega$ is the **angular frequency** in radians per second. The ordinary frequency in hertz (cycles per second) is $f = \omega/2\pi$, and one period lasts $T = 2\pi/\omega$ seconds.

Chapter 7 derived the equation of this circuit from KCL at the capacitor node. The resistor current $(v_I - v_C)/R$ equals the capacitor current $C\,dv_C/dt$, so

$$
RC\frac{dv_C}{dt} + v_C = V_i\cos\omega t .
$$

The method is the four-step "mantra" of Chapters 7 and 9: (1) set up the differential equation; (2) find a particular solution $v_P$; (3) find the homogeneous solution $v_H$; (4) add them and fix the unknown constant from the initial condition. Step 1 is done. Step 2 is where the trouble starts.

### Hunting for a particular solution

A particular solution is *any* function that satisfies the equation, with no concern yet for the initial condition. For a constant input, a constant worked. The lecture tries the obvious candidates in turn.

**First try: $v_P = A$, a constant.** Then $dv_P/dt = 0$ and the left side is $A$, a constant, which cannot equal $V_i\cos\omega t$ for all $t$. No.

**Second try: $v_P = A\cos\omega t$.** Then $RC\,dv_P/dt = -RCA\omega\sin\omega t$, and the left side is $A\cos\omega t - RCA\omega\sin\omega t$. The right side has no sine term, so we would need $RCA\omega = 0$, which forces $A = 0$ and then the cosine terms fail too. No.

The lesson of the second try is important: differentiating a cosine produces a sine. Whatever we guess must be able to absorb a sine term as well as a cosine term.

**Third try: $v_P = A\cos(\omega t + \phi)$**, a cosine with an unknown amplitude $A$ and an unknown **phase** $\phi$. This is the right form, and it matches the demonstration: the output differs from the input in amplitude and in phase. But look at what substitution produces:

$$
-RCA\omega\sin(\omega t + \phi) + A\cos(\omega t + \phi) = V_i\cos\omega t .
$$

To solve this we must expand both compound-angle terms with $\sin(x + y) = \sin x\cos y + \cos x\sin y$ and $\cos(x + y) = \cos x\cos y - \sin x\sin y$, collect the coefficients of $\cos\omega t$ and $\sin\omega t$, and solve two nonlinear equations for $A$ and $\phi$. The slides label this a "trig nightmare", and the lecturer abandons it halfway.

### Finishing the hard way, once

It is worth finishing it once, so that you know the answer the easy method must reproduce. A cleaner form of the same guess is $v_P = a\cos\omega t + b\sin\omega t$ with unknown real numbers $a$ and $b$. (Expanding $A\cos(\omega t + \phi)$ gives exactly this, with $a = A\cos\phi$ and $b = -A\sin\phi$.) Then $dv_P/dt = -a\omega\sin\omega t + b\omega\cos\omega t$, and the equation becomes

$$
(a + RC\omega\, b)\cos\omega t + (b - RC\omega\, a)\sin\omega t = V_i\cos\omega t .
$$

This must hold at every instant. At $t = 0$ the sine vanishes, so $a + RC\omega b = V_i$; at $\omega t = \pi/2$ the cosine vanishes, so $b - RC\omega a = 0$. The second equation gives $b = RC\omega\, a$, and substituting into the first gives $a(1 + \omega^2R^2C^2) = V_i$. Therefore

$$
a = \frac{V_i}{1 + \omega^2R^2C^2}, \qquad b = \frac{\omega RC\,V_i}{1 + \omega^2R^2C^2} .
$$

The amplitude of $a\cos\omega t + b\sin\omega t$ is $\sqrt{a^2 + b^2}$, and here $a^2 + b^2 = V_i^2(1 + \omega^2R^2C^2)/(1 + \omega^2R^2C^2)^2$. So

$$
v_P(t) = \frac{V_i}{\sqrt{1 + \omega^2R^2C^2}}\cos(\omega t + \phi), \qquad \tan\phi = -\omega RC .
$$

The phase follows from $a = A\cos\phi > 0$ and $b = -A\sin\phi$, so $\tan\phi = -b/a = -\omega RC$ with $\phi$ between $-\pi/2$ and 0. This took a page, for the simplest circuit with a capacitor. For the series RLC circuit of Chapter 9 the same method needs second derivatives and four unknowns' worth of bookkeeping. Section 9.12 did exactly that and you may remember how it felt.

### The homogeneous solution, and the meaning of "steady state"

Step 3 is familiar from Chapter 7. With the input set to zero, $RC\,dv_H/dt + v_H = 0$ has the solution $v_H = Ae^{-t/RC}$. Step 4 adds the two:

$$
v_C(t) = \frac{V_i}{\sqrt{1 + \omega^2R^2C^2}}\cos(\omega t + \phi) + Ae^{-t/RC} .
$$

At $t = 0$ we need $v_C = 0$, so $A = -V_i\cos\phi/\sqrt{1 + \omega^2R^2C^2}$, which is exactly $-a$.

Now notice what happens as time goes on. The exponential term decays to zero with time constant $RC$: after five time constants it is below 1% of its starting size. What survives is the particular solution alone, a cosine at the input frequency with a new amplitude and a shifted phase. This surviving part is called the **sinusoidal steady state**, abbreviated SSS in the course slides.

> **Definition: sinusoidal steady state**
>
> If a linear circuit whose homogeneous solutions all decay is driven by $V_i\cos\omega t$, every voltage and current approaches a sinusoid of the same angular frequency $\omega$. This limit, the particular solution of the form $V\cos(\omega t + \phi)$, is the sinusoidal steady state. It does not depend on the initial conditions.

Two hypotheses are hidden in that definition. The circuit must be *linear*, or the output would contain new frequencies (Chapter 4's nonlinear circuits create harmonics). And the homogeneous solutions must *decay*, which requires some resistance. The lossless LC circuit of Chapter 8 has a homogeneous solution that oscillates forever, so strictly it never reaches a steady state; Exercise 10.3 explores what happens if you drive it at its own natural frequency.

The slides draw the conclusion that sets up the rest of the chapter: for the steady state, steps 3 and 4 of the mantra are "a waste of time". Everything we want is in the particular solution. And the particular solution is fully described by two numbers, the amplitude ratio $1/\sqrt{1 + \omega^2R^2C^2}$ and the phase $\phi$. The remaining question is how to get those two numbers without the trigonometry.

## 10.3 Complex numbers, Euler's relation and phasors

The detour that avoids the trigonometry runs through complex numbers. The course relies on the complex-algebra appendix of its textbook; this section collects exactly what we need.

### Complex numbers

Electrical engineers write $j$ for the square root of $-1$, because $i$ is already taken by current. A **complex number** $z = x + jy$ has a **real part** $x = \operatorname{Re}z$ and an **imaginary part** $y = \operatorname{Im}z$, both real numbers. You can picture $z$ as the point $(x, y)$ in a plane, the **complex plane**, with the real part along the horizontal axis and the imaginary part along the vertical axis.

The same point can be described by its distance from the origin and its direction. The **magnitude** (or modulus) $|z|$ and the **angle** (or argument) $\angle z$ are

$$
|z| = \sqrt{x^2 + y^2}, \qquad \angle z = \theta \text{ with } \cos\theta = \frac{x}{|z|},\ \sin\theta = \frac{y}{|z|} .
$$

The angle is usually quoted between $-180°$ and $180°$. A common shortcut is $\theta = \tan^{-1}(y/x)$, but it is only correct when $x > 0$; for $x < 0$ add or subtract $180°$ to land in the correct quadrant. Engineers often write the polar form as $|z|\angle\theta$, for example $2\angle 60°$.

Arithmetic follows the usual rules of algebra plus $j^2 = -1$:

- Addition works component by component: $(x_1 + jy_1) + (x_2 + jy_2) = (x_1 + x_2) + j(y_1 + y_2)$.
- Multiplication expands the brackets: $(x_1 + jy_1)(x_2 + jy_2) = (x_1x_2 - y_1y_2) + j(x_1y_2 + x_2y_1)$.
- The **complex conjugate** of $z = x + jy$ is $\bar z = x - jy$, and $z\bar z = x^2 + y^2 = |z|^2$ is real.
- Division multiplies top and bottom by the conjugate of the denominator, which makes the denominator real: $\dfrac{1}{x + jy} = \dfrac{x - jy}{x^2 + y^2}$.

The last trick is the one the slides use to take apart $1/(1 + j\omega RC)$.

### Euler's relation

The bridge between complex numbers and sinusoids is **Euler's relation**: for any real $\theta$,

$$
e^{j\theta} = \cos\theta + j\sin\theta .
$$

One way to see why it is true: both sides equal 1 at $\theta = 0$, and both sides satisfy the same differential equation $df/d\theta = jf$. For the right side, $\frac{d}{d\theta}(\cos\theta + j\sin\theta) = -\sin\theta + j\cos\theta = j(\cos\theta + j\sin\theta)$, using $j\cdot j = -1$. A first-order linear equation with a given starting value has only one solution, so the two sides are the same function.

Euler's relation says that $e^{j\theta}$ is the point at distance 1 from the origin in the direction $\theta$. So every complex number can be written in **exponential polar form**

$$
z = |z|\,e^{j\angle z} .
$$

In this form multiplication and division become easy, because exponents add: if $z_1 = r_1e^{j\theta_1}$ and $z_2 = r_2e^{j\theta_2}$, then

$$
z_1z_2 = r_1r_2\,e^{j(\theta_1 + \theta_2)}, \qquad \frac{z_1}{z_2} = \frac{r_1}{r_2}\,e^{j(\theta_1 - \theta_2)} .
$$

Magnitudes multiply and angles add; for a quotient, magnitudes divide and angles subtract. In particular $|1/z| = 1/|z|$ and $\angle(1/z) = -\angle z$. This is why the amplitude ratio and phase of a circuit, which are a magnitude and an angle, will come out of complex division so cleanly.

> **Worked example 10.1: complex arithmetic in both forms**
>
> Let $z_1 = 3 + 4j$ and $z_2 = 1 - j$.
>
> Polar forms: $|z_1| = \sqrt{9 + 16} = 5$ and $\angle z_1 = \tan^{-1}(4/3) = 53.13°$ (real part positive, so the shortcut is valid). $|z_2| = \sqrt2 = 1.414$ and $\angle z_2 = -45°$.
>
> Product in rectangular form: $(3 + 4j)(1 - j) = 3 - 3j + 4j - 4j^2 = 3 + j + 4 = 7 + j$. In polar form: magnitude $5\sqrt2 = 7.071$, angle $53.13° - 45° = 8.13°$. Check: $\sqrt{49 + 1} = 7.071$ and $\tan^{-1}(1/7) = 8.13°$.
>
> Quotient: $\dfrac{3 + 4j}{1 - j} = \dfrac{(3 + 4j)(1 + j)}{(1 - j)(1 + j)} = \dfrac{3 + 3j + 4j - 4}{2} = -0.5 + 3.5j$. In polar form: magnitude $5/\sqrt2 = 3.536$, angle $53.13° + 45° = 98.13°$. The real part is negative, so the naive $\tan^{-1}(3.5/(-0.5)) = -81.87°$ is in the wrong quadrant; adding $180°$ gives the correct $98.13°$.
>
> A number we will meet repeatedly: $\dfrac{1}{1 + j} = \dfrac{1 - j}{2} = 0.5 - 0.5j$, magnitude $1/\sqrt2 = 0.7071$, angle $-45°$.

### Phasors: a rotating arrow and its shadow

Put $\theta = \omega t + \phi$ in Euler's relation and multiply by a real amplitude $A$:

$$
Ae^{j(\omega t + \phi)} = A\cos(\omega t + \phi) + jA\sin(\omega t + \phi) .
$$

As $t$ increases, the point $Ae^{j(\omega t + \phi)}$ moves around a circle of radius $A$ counterclockwise, completing one turn every $2\pi/\omega$ seconds. Its real part, the horizontal "shadow" of the rotating arrow, is the sinusoid $A\cos(\omega t + \phi)$. So **a sinusoid is the real part of a rotating complex number**:

$$
A\cos(\omega t + \phi) = \operatorname{Re}\big[Ae^{j\phi}\,e^{j\omega t}\big] .
$$

The factor $e^{j\omega t}$ is the rotation and is the same for every signal at frequency $\omega$. Everything specific to this particular sinusoid is in the fixed complex number $Ae^{j\phi}$, whose magnitude is the amplitude and whose angle is the phase. The course calls this number the **complex amplitude**; it is also widely called a **phasor**, and Lecture 17 uses that word for its polar picture. A complex amplitude is the arrow frozen at $t = 0$.

<!-- visual:f10-1 -->

The figure shows two such arrows for the circuit we will solve in the next section: the input $3\angle 0°$ and the capacitor voltage $1.342\angle{-63.43°}$. Both rotate together at the same rate, so the angle between them never changes. On the right, their shadows are drawn as functions of time. The output arrow lags the input by $63.43°$, so its cosine reaches each peak a fixed time later. Notice that the whole story of the two signals is captured by the two frozen arrows on the left; the time plots add nothing that the arrows do not already contain.

Two conversions come up constantly. A sine must first be rewritten as a cosine, using $\sin x = \cos(x - 90°)$: so $5\sin(\omega t + 20°) = 5\cos(\omega t - 70°)$ has complex amplitude $5\angle{-70°}$. And a phase can be read as a time shift: $\cos(\omega t + \phi) = \cos\omega(t + \phi/\omega)$, so a negative phase $\phi$ delays the signal by $-\phi/\omega$ seconds.

## 10.4 The sneaky path: complex exponential drive

### A different input altogether

Lecture 16 escapes the trigonometry with a trick it calls the **sneaky approach**. Instead of solving the equation for the input we care about, solve it for a different input, an exponential:

$$
RC\frac{dv_{PS}}{dt} + v_{PS} = V_ie^{st} .
$$

Here $s$ is a constant (possibly complex) and the subscript S stands for "sneaky". Why an exponential? Because the exponential is the one function that keeps its shape under differentiation: $\frac{d}{dt}e^{st} = se^{st}$. A cosine turns into a sine; an exponential turns into itself times a constant. The lecturer calls this the "remarkable beauty of exponentials".

So guess a particular solution of the same form, $v_{PS} = V_pe^{st}$, with an unknown constant $V_p$. Substitute:

$$
RC\,sV_pe^{st} + V_pe^{st} = V_ie^{st} .
$$

Every term carries the same factor $e^{st}$, which is never zero, so we can divide it out:

$$
(1 + sRC)V_p = V_i, \qquad V_p = \frac{V_i}{1 + sRC} .
$$

The differential equation has become one line of algebra. The guess works for every $s$ except $s = -1/RC$, where $1 + sRC = 0$. That value is the root of the characteristic equation of Chapter 7, the exponent of the homogeneous solution. We will come back to this coincidence in Section 10.12; it is not an accident.

### Setting $s = j\omega$

Now choose $s = j\omega$. Then $e^{st} = e^{j\omega t}$, the rotating unit arrow of Section 10.3, and the result reads: the particular solution for the input $V_ie^{j\omega t}$ is

$$
v_{PS}(t) = V_p\,e^{j\omega t}, \qquad V_p = \frac{V_i}{1 + j\omega RC} .
$$

$V_p$ is a complex number because of the $j$. It is the complex amplitude of the sneaky output. The course often writes $s$ as a shorthand for $j\omega$ and moves freely between $1/(1 + sRC)$ and $1/(1 + j\omega RC)$; Lecture 17 notes that $s$ has a deeper meaning that later courses develop, but in this chapter it is simply $j\omega$.

### Getting back to the real input

The input we actually care about is $V_i\cos\omega t$, and by Euler's relation

$$
V_i\cos\omega t = \operatorname{Re}\big[V_ie^{j\omega t}\big] .
$$

The slides put the two facts side by side. Fact 1: the response to $V_ie^{j\omega t}$ was easy to find. Fact 2: the real input is the real part of that sneaky input. The lecture then closes the gap with what it calls an **inverse superposition argument**: for a real, linear circuit, the response to the real part of an input is the real part of the response. Here is the argument in full.

> **Theorem 10.1 (real parts commute with real linear circuits)**
>
> Suppose a circuit is described by a linear differential equation $a_n\dfrac{d^nv}{dt^n} + \cdots + a_1\dfrac{dv}{dt} + a_0v = u(t)$ whose coefficients $a_0, \ldots, a_n$ are real. If the complex function $z(t)$ satisfies the equation with the complex input $u(t) = U(t)$, then the real function $\operatorname{Re}z(t)$ satisfies it with the real input $\operatorname{Re}U(t)$.

**Proof.** Write $z = x + jy$ with $x$ and $y$ real functions, and $U = u_r + ju_i$ with $u_r$ and $u_i$ real. Differentiation acts separately on real and imaginary parts: $d^kz/dt^k = d^kx/dt^k + j\,d^ky/dt^k$. Substituting into the equation and grouping terms,

$$
\Big(\sum_k a_k\frac{d^kx}{dt^k}\Big) + j\Big(\sum_k a_k\frac{d^ky}{dt^k}\Big) = u_r + ju_i .
$$

Because every $a_k$ is real, the first bracket is a real function and the second bracket is a real function. Two complex numbers are equal only if their real parts are equal and their imaginary parts are equal. So $\sum_k a_k\,d^kx/dt^k = u_r$: the real part $x$ solves the equation with input $u_r$. (As a bonus, $y$ solves it with input $u_i$.) ∎

The hypothesis "real coefficients" is exactly where the physics enters: resistances, capacitances and inductances are real numbers, so every circuit equation of this course has real coefficients. The word "superposition" fits because the complex input $u_r + ju_i$ is a weighted sum of two real inputs, with weights 1 and $j$; linearity separates their responses, and the real part picks out the one we want.

Applying the theorem to the RC circuit, the particular solution for $V_i\cos\omega t$ is

$$
v_P(t) = \operatorname{Re}\Big[\frac{V_i}{1 + j\omega RC}\,e^{j\omega t}\Big] .
$$

To evaluate it, put $V_p$ in polar form. Its magnitude and angle follow from the rules of Section 10.3 ($V_i$ is real and positive):

$$
|V_p| = \frac{V_i}{|1 + j\omega RC|} = \frac{V_i}{\sqrt{1 + \omega^2R^2C^2}}, \qquad \angle V_p = -\angle(1 + j\omega RC) = -\tan^{-1}(\omega RC) .
$$

Then $V_pe^{j\omega t} = |V_p|e^{j(\omega t + \angle V_p)}$, whose real part is

$$
v_P(t) = |V_p|\cos(\omega t + \angle V_p) = \frac{V_i}{\sqrt{1 + \omega^2R^2C^2}}\cos\big(\omega t - \tan^{-1}\omega RC\big) .
$$

This is exactly the result of the page of trigonometry in Section 10.2, obtained with one line of algebra and one polar conversion. (The slides reach the same place by multiplying $V_i/(1 + j\omega RC)$ above and below by the conjugate $1 - j\omega RC$; either route works.)

<!-- visual:i10-1 -->

The interactive figure solves this circuit for you. The top panel shows the input $v_I$ and the total response $v_C$, including the decaying transient, from the moment the source is switched on; the dashed curve is the steady-state cosine alone. Drag the frequency slider and watch two things: the steady-state amplitude falls as $\omega$ rises, and the output peaks slide later relative to the input peaks, approaching a quarter period. The readouts give $|V_p|/V_i$ and $\angle V_p$ from the formulas above. Also notice that the transient gap between the solid and dashed curves always closes in about $5RC$, whatever the frequency: the transient belongs to the circuit, the steady state to the drive.

> **Worked example 10.2: an RC circuit by the sneaky path, transient included**
>
> Let $R = 2$ kΩ, $C = 50$ nF, $v_I = 3\cos(2\times10^4\,t)$ V for $t \ge 0$, and $v_C(0) = 0$. Find $v_C(t)$.
>
> The time constant is $RC = 2000\times50\times10^{-9} = 10^{-4}$ s $= 100$ μs, so $\omega RC = 2\times10^4\times10^{-4} = 2$.
>
> Complex amplitude: $V_p = \dfrac{3}{1 + 2j} = \dfrac{3(1 - 2j)}{(1 + 2j)(1 - 2j)} = \dfrac{3 - 6j}{5} = 0.6 - 1.2j$ V.
>
> Polar form: $|V_p| = 3/\sqrt5 = 1.342$ V and $\angle V_p = -\tan^{-1}2 = -63.43°$ (or $-1.107$ rad). So the steady state is $v_P = 1.342\cos(2\times10^4t - 63.43°)$ V. Its peaks come $1.107/(2\times10^4) = 55.36$ μs after the input peaks.
>
> Transient: $v_C = v_P + Ae^{-t/RC}$, and $v_C(0) = 0$ requires $A = -v_P(0) = -\operatorname{Re}V_p = -0.6$ V. Hence $v_C(t) = 1.342\cos(2\times10^4t - 63.43°) - 0.6\,e^{-t/100\,\mu\text{s}}$ V.
>
> Sanity check, with the slides' formula: $A = -V_i\cos\phi/\sqrt{1 + \omega^2R^2C^2} = -3\times\cos(63.43°)/\sqrt5 = -3\times0.4472/2.236 = -0.6$ V. ✓ After $5RC = 500$ μs the transient is $-0.6e^{-5} = -0.004$ V, about 0.3% of the steady amplitude.

### The road map

The slides draw the whole process as a diagram with two routes from the input $V_i\cos\omega t$ to the particular solution $|V_p|\cos(\omega t + \angle V_p)$. The upper route sets up the differential equation and fights through the trigonometry. The lower, sneaky route replaces the input by $V_ie^{j\omega t}$, solves an algebraic equation in complex numbers to get $V_p$, and takes the real part. Both arrive at the same place. The lower route is shorter because exponentials survive differentiation unchanged.

## 10.5 Sinusoidal steady state and the complex amplitude

### All the information is in $V_p$

The slides make the point in one sentence: all information about the sinusoidal steady state is contained in $V_p$, the complex amplitude. Its magnitude is the amplitude of the output cosine; its angle is the phase. Once you have $V_p$ you can write the time function at once, without any further calculation:

$$
v_P(t) = |V_p|\cos(\omega t + \angle V_p) .
$$

For this reason we stop writing the factor $e^{j\omega t}$ altogether. Lecture 17 describes the convention vividly: inside the "playground" of sinusoidal steady state, $e^{j\omega t}$ is implicit everywhere and is never shown; to talk to the outside world, multiply by $e^{j\omega t}$ and take the real part.

The course also introduces a notation to keep the many kinds of voltage apart. A **capital letter with a lower-case subscript**, such as $V_c$, $V_l$ or $I_r$, denotes a complex amplitude. This completes the family of names used since Chapter 4:

| Symbol | Meaning | Example |
|---|---|---|
| $v_C$ | total instantaneous variable | the capacitor voltage at time $t$ |
| $V_C$ | operating-point (DC) value | the bias voltage of the capacitor |
| $v_c$ | small-signal (incremental) variable | the small change about $V_C$ |
| $V_c$ | complex amplitude in sinusoidal steady state | $v_C(t) = \operatorname{Re}[V_ce^{j\omega t}]$ |

The lecturer jokes that this exhausts the combinations of upper and lower case, so nobody should invent a new one. In this chapter the input complex amplitude is $V_i$; since we always choose the input phase as zero, $V_i$ is also the real input amplitude.

### Transfer function: the ratio that does not depend on the input

Divide the output complex amplitude by the input complex amplitude. For the RC circuit,

$$
\frac{V_p}{V_i} = \frac{1}{1 + j\omega RC} .
$$

The ratio depends only on the circuit and on $\omega$, not on the input amplitude. It plays the same role as the gain of an amplifier: multiply the input by it to get the output. The course names it the **transfer function** and writes it $H(j\omega)$. The difference from an ordinary gain is that $H$ is complex. Its magnitude $|H(j\omega)|$ is the amplitude ratio, and its angle $\angle H(j\omega)$ is the phase shift of the output relative to the input. Section 10.8 studies transfer functions systematically; for now notice that **in the steady state time has disappeared from the description**. The free variable is now the frequency. The lecturer stresses that this is a complementary view of circuits: the time-domain view asks how the circuit evolves after an event, the frequency-domain view asks how it treats sinusoids of differing frequencies.

> **Worked example 10.3: the RC circuit of the demonstration**
>
> The RC network used with the course's swept-sine demonstration (and played through a speaker) has $R = 1$ kΩ and $C = 0.01$ μF. Find the amplitude ratio and phase at 2 kHz, at 20 kHz, and the frequency at which the amplitude ratio is $1/\sqrt2$.
>
> $RC = 10^3\times10^{-8} = 10^{-5}$ s. At 2 kHz, $\omega = 2\pi\times2000 = 12\,566$ rad/s and $\omega RC = 0.1257$, so $|H| = 1/\sqrt{1 + 0.0158} = 0.9922$ and $\angle H = -\tan^{-1}(0.1257) = -7.16°$. The output is almost a faithful copy.
>
> At 20 kHz, $\omega RC = 2\pi\times2\times10^4\times10^{-5} = 1.257$, so $|H| = 1/\sqrt{1 + 1.579} = 0.6227$ and $\angle H = -51.49°$.
>
> The ratio is $1/\sqrt2$ when $\omega^2R^2C^2 = 1$, that is $\omega = 1/RC = 10^5$ rad/s, or $f = 10^5/2\pi = 15.92$ kHz. There $H = 1/(1 + j)$, so the phase is exactly $-45°$.
>
> Interpretation: across the audio band this little network passes low notes almost unchanged and noticeably attenuates the top octave. It is a low-pass filter (Section 10.9), and it is the same mechanism that made the amplifier of Section 10.1 lose gain.

### What the sneaky path assumed

It is worth listing the assumptions before we build on them, because each one can fail in practice.

- **Linearity.** Theorem 10.1 needs a linear equation. A MOSFET amplifier qualifies only in its small-signal model; driven hard, it clips and creates new frequencies that no complex amplitude can describe.
- **Real coefficients.** Always true for networks of real R, L, C and linear dependent sources.
- **A single frequency.** The complex amplitude describes one sinusoid. For inputs with several frequencies, Section 10.7 shows how to use superposition, one frequency at a time.
- **Decaying transients.** The complex amplitude is the *particular* solution. It is the observed behaviour only after the homogeneous part has died away, which needs loss in the circuit.
- **$s$ not a natural frequency.** The algebra divided by $1 + sRC$. If the drive were itself $e^{-t/RC}$, the guess $V_pe^{st}$ would fail (the denominator vanishes) and the particular solution would take a different form. For $s = j\omega$ with real $\omega$ this happens only if the circuit has a natural frequency exactly on the imaginary axis, which means a lossless resonance: the case of Exercise 10.3.

## 10.6 The impedance model

### A voltage divider in disguise

Lecture 17 asks whether there is an even simpler way to get $V_p$, and finds it by staring at the answer. Divide the top and bottom of $V_p = V_i/(1 + j\omega RC)$ by $j\omega C$:

$$
V_p = V_i\,\frac{\dfrac{1}{j\omega C}}{\dfrac{1}{j\omega C} + R} .
$$

This has the shape of the resistive voltage divider of Chapter 2, $V_{out} = V_{in}\,R_2/(R_1 + R_2)$, with the capacitor playing the role of a "resistor" of value $1/(j\omega C)$. If every element could be given such a value, we could write the steady-state answer for any circuit by the methods of Chapters 2 and 3, without writing a differential equation at all. The rest of this section shows that this is exactly right.

### The element laws under exponential drive

In sinusoidal steady state every voltage and current in a linear circuit is a sinusoid at the drive frequency, so (by the sneaky path) we may work with complex exponentials $v = Ve^{j\omega t}$ and $i = Ie^{j\omega t}$ and take real parts at the end. Substitute these into each element law in turn. This is the content of the slide titled "The Impedance Model".

**Resistor.** $v_R = Ri_R$ becomes $V_re^{j\omega t} = RI_re^{j\omega t}$. Divide by $e^{j\omega t}$: $V_r = RI_r$.

**Capacitor.** $i_C = C\,dv_C/dt$ becomes $I_ce^{j\omega t} = C\,\dfrac{d}{dt}\big(V_ce^{j\omega t}\big) = j\omega C\,V_ce^{j\omega t}$. Divide by $e^{j\omega t}$: $I_c = j\omega C\,V_c$, or

$$
V_c = \frac{1}{j\omega C}\,I_c .
$$

**Inductor.** $v_L = L\,di_L/dt$ becomes $V_le^{j\omega t} = L\,\dfrac{d}{dt}\big(I_le^{j\omega t}\big) = j\omega L\,I_le^{j\omega t}$, so

$$
V_l = j\omega L\,I_l .
$$

(Why is it legitimate to substitute complex exponentials into a circuit with many variables, when Theorem 10.1 was stated for one equation? There is a direct argument. If the real voltage is $v = \operatorname{Re}[Ve^{j\omega t}]$ and the real current is $i = \operatorname{Re}[Ie^{j\omega t}]$, then, because $C$ is a real number and differentiation commutes with taking the real part, $C\,dv/dt = \operatorname{Re}[j\omega C\,Ve^{j\omega t}]$. The law $i = C\,dv/dt$ therefore says $\operatorname{Re}[(I - j\omega CV)e^{j\omega t}] = 0$ at every instant, and the argument in the proof of Theorem 10.2 below shows that this forces $I = j\omega CV$. The resistor and inductor are identical in form.)

Each element now obeys a generalization of Ohm's law, $V = ZI$, between complex amplitudes. The proportionality constant $Z$ is called the element's **impedance**:

$$
Z_R = R, \qquad Z_C = \frac{1}{j\omega C} = \frac{1}{sC}, \qquad Z_L = j\omega L = sL .
$$

Impedance is measured in ohms, like resistance: $\omega L$ has units (1/s)(V·s/A) = V/A, and $1/\omega C$ has units 1/((1/s)(A·s/V)) = V/A. Derivatives have become multiplications by $j\omega$, and that is the whole trick. The lecturer calls this one of the biggest "hallelujah moments" of the course, comparable to the discovery in Chapter 4 that small signals about an operating point obey linear laws.

> **Key idea: the impedance model**
>
> For a drive $e^{j\omega t}$, the complex amplitudes of voltage and current of each element are related algebraically, $V = ZI$, with $Z_R = R$, $Z_L = j\omega L$ and $Z_C = 1/(j\omega C)$. Replace each element by a box labelled with its impedance, solve the resulting "resistive" circuit with complex numbers, and convert each complex amplitude $V$ to the time function $|V|\cos(\omega t + \angle V)$.

### What the angle of an impedance means

An impedance packs two facts into one complex number. Its magnitude is the ratio of voltage amplitude to current amplitude, and its angle is how far the voltage leads the current.

- For the resistor, $Z_R = R$ is real: voltage and current are in phase.
- For the inductor, $Z_L = j\omega L = \omega L\angle 90°$: the voltage amplitude is $\omega L$ times the current amplitude, and the voltage *leads* the current by $90°$. This is $v_L = L\,di_L/dt$ in disguise: the voltage peaks when the current is rising fastest, a quarter period before the current peaks.
- For the capacitor, $Z_C = 1/(j\omega C) = -j/(\omega C) = (1/\omega C)\angle{-90°}$: the voltage *lags* the current by $90°$. Equivalently the current $i_C = C\,dv_C/dt$ leads the voltage.

A general impedance is written $Z = R + jX$. Its real part $R$ is the **resistance** and its imaginary part $X$ is the **reactance**. An inductor has positive reactance $\omega L$, a capacitor negative reactance $-1/\omega C$.

### Admittance

Sometimes the inverse ratio is more convenient. The **admittance** of an element is $Y = 1/Z = I/V$, measured in siemens (S):

$$
Y_R = \frac1R = G, \qquad Y_C = j\omega C, \qquad Y_L = \frac{1}{j\omega L} .
$$

Admittances are to impedances what conductances were to resistances in the node method of Chapter 2: parallel admittances add. Writing $Y = G + jB$, the real part $G$ is the **conductance** and the imaginary part $B$ the **susceptance**. Note that $G$ is not in general $1/R$ for a combination: for $Z = 3 + 4j$ Ω, $Y = (3 - 4j)/25 = 0.12 - 0.16j$ S, and $0.12$ is not $1/3$.

### How impedances depend on frequency

The impedances of L and C depend on frequency, and their frequency dependence is the source of everything that follows. Lecture 18 asks you to picture their magnitudes as functions of $\omega$:

- $|Z_R| = R$, constant.
- $|Z_L| = \omega L$, zero at $\omega = 0$ and rising in proportion to $\omega$.
- $|Z_C| = 1/(\omega C)$, infinite at $\omega = 0$ and falling as $1/\omega$.

<!-- visual:f10-2 -->

The figure plots the three magnitudes on logarithmic axes for $R = 1$ kΩ, $L = 10$ mH and $C = 0.1$ μF. On log-log axes $\omega L$ is a straight line of slope $+1$ (a factor of 10 in $\omega$ gives a factor of 10 in $|Z|$), and $1/\omega C$ a straight line of slope $-1$. The inductor line crosses the resistor line at $\omega = R/L = 10^5$ rad/s, the capacitor line crosses it at $\omega = 1/RC = 10^4$ rad/s, and the inductor and capacitor lines cross each other at $\omega = 1/\sqrt{LC} = 31\,623$ rad/s. That last crossing will turn out to be the resonance of Section 10.10.

The two ends of the frequency axis give a rule you should memorize, because the lecture builds all its intuition about filters on it:

| | low frequency ($\omega \to 0$, DC) | high frequency ($\omega \to \infty$) |
|---|---|---|
| capacitor | open circuit ($\lvert Z_C\rvert \to \infty$) | short circuit ($\lvert Z_C\rvert \to 0$) |
| inductor | short circuit ($\lvert Z_L\rvert \to 0$) | open circuit ($\lvert Z_L\rvert \to \infty$) |
| resistor | $R$ | $R$ |

The DC column is familiar from Chapter 7 (a capacitor in steady DC carries no current) and Chapter 9 (an inductor in steady DC has no voltage). The high-frequency column is new. A capacitor cannot change its voltage quickly without a large current, so at high frequency it barely lets its voltage move: it behaves like a short. An inductor resists rapid changes of current, so at high frequency it barely lets current through: it behaves like an open circuit.

The analogy "impedance is a frequency-dependent resistance" is useful but breaks in two places. First, impedance is complex, so impedances in series do not add like positive numbers: an inductor of $+50j$ Ω in series with a capacitor of $-50j$ Ω has total impedance zero, which no two resistors could achieve. Second, an impedance describes only the sinusoidal steady state at one frequency. It says nothing about transients, energy stored at the switch-on instant, or signals that are not sinusoids.

### Why KVL and KCL still hold

The impedance model replaces each element law. The other half of circuit analysis, Kirchhoff's laws, must also hold for complex amplitudes, or nothing else would work. It does.

> **Theorem 10.2 (Kirchhoff's laws for complex amplitudes)**
>
> In sinusoidal steady state at frequency $\omega$, let branch voltages be $v_k(t) = \operatorname{Re}[V_ke^{j\omega t}]$. If the voltages around a loop satisfy KVL at every instant, then their complex amplitudes satisfy $\sum_k \pm V_k = 0$ with the same signs. The same holds for KCL and branch currents at a node.

**Proof.** Let $W = \sum_k \pm V_k$, a single complex number. KVL at every instant says $\operatorname{Re}[We^{j\omega t}] = 0$ for all $t$, because the real part of a sum is the sum of real parts. At $t = 0$ this gives $\operatorname{Re}W = 0$. At the instant $\omega t = \pi/2$, $e^{j\omega t} = j$, and $\operatorname{Re}[jW] = -\operatorname{Im}W = 0$. Both parts of $W$ vanish, so $W = 0$. The KCL argument is identical with currents. ∎

With both element laws and Kirchhoff's laws in the same algebraic form as for resistors, **every linear method of Chapters 2 and 3 carries over word for word**: series and parallel combination, voltage and current dividers, the node method, superposition, Thévenin and Norton equivalents. The lecture's summary is short: "All our old friends apply!" The only differences are that the arithmetic is complex and that the answer must be converted back to a time function.

> **Worked example 10.4: the RC circuit in thirty seconds**
>
> Lecture 17 redoes the circuit of Section 10.2 in the impedance model. Replace $R$ by $Z_R = R$ and $C$ by $Z_C = 1/(j\omega C)$. The capacitor voltage is a voltage divider:
>
> $V_c = \dfrac{Z_C}{Z_C + Z_R}V_i = \dfrac{1/(j\omega C)}{1/(j\omega C) + R}V_i = \dfrac{1}{1 + j\omega RC}V_i$,
>
> where the last step multiplied top and bottom by $j\omega C$. This is the result that took a lecture by the usual method and half a lecture by the sneaky path. With the numbers of Worked example 10.2, $Z_C = 1/(j\times2\times10^4\times50\times10^{-9}) = -1000j$ Ω and $Z_R = 2000$ Ω, so $V_c = 3\times(-1000j)/(2000 - 1000j)$. Multiplying top and bottom by $2000 + 1000j$: $V_c = 3\times(10^6 - 2\times10^6j)/(5\times10^6) = 0.6 - 1.2j$ V, as before.

## 10.7 Impedance methods: every resistive tool, reused

### Series and parallel combination

Impedances in series add, and impedances in parallel combine by the product-over-sum rule, for the same reasons as resistances: the series elements share one current and their voltages add by KVL; the parallel elements share one voltage and their currents add by KCL. Lecture 18 reviews three examples of increasing complexity: two resistors in series ($Z_{AB} = R_1 + R_2$), a resistor in series with an inductor ($Z_{AB} = R_1 + j\omega L$), and the network in the next worked example. We write $Z_1 \parallel Z_2 = Z_1Z_2/(Z_1 + Z_2)$.

> **Worked example 10.5: a network impedance**
>
> Between terminals A and B, a resistor $R_1$ is in series with the parallel pair ($C$ parallel with $R_2$), which is in series with an inductor $L$. Find $Z_{AB}$ in general, then for $R_1 = 100$ Ω, $R_2 = 200$ Ω, $C = 1$ μF, $L = 10$ mH at $\omega = 5000$ rad/s.
>
> In general: $Z_{AB} = R_1 + Z_C \parallel R_2 + Z_L = R_1 + \dfrac{Z_CR_2}{Z_C + R_2} + j\omega L$. Since $Z_C = 1/(j\omega C)$, multiply the middle fraction above and below by $j\omega C$: $\dfrac{Z_CR_2}{Z_C + R_2} = \dfrac{R_2}{1 + j\omega CR_2}$. So $Z_{AB} = R_1 + \dfrac{R_2}{1 + j\omega CR_2} + j\omega L$, the form on the slide.
>
> Numbers: $\omega CR_2 = 5000\times10^{-6}\times200 = 1$, so the middle term is $200/(1 + j) = 100 - 100j$ Ω. $Z_L = j\times5000\times0.01 = 50j$ Ω. Total: $Z_{AB} = 100 + (100 - 100j) + 50j = 200 - 50j$ Ω, or $206.2\angle{-14.04°}$ Ω.
>
> Meaning: a 1 V amplitude sinusoid at 5000 rad/s across A and B drives a current of amplitude $1/206.2 = 4.85$ mA that leads the voltage by $14.04°$ (the network is "capacitive" at this frequency, because its reactance is negative). At a different frequency the same network has a different impedance; Exercise 10.7 asks for another.

### Dividers

The voltage divider used above generalizes directly: for impedances $Z_1$ and $Z_2$ in series across $V_i$, the voltage across $Z_2$ is $V_iZ_2/(Z_1 + Z_2)$. The current divider does too: a current $I$ entering two parallel impedances splits so that the current through $Z_2$ is $IZ_1/(Z_1 + Z_2)$, or in admittances, $IY_2/(Y_1 + Y_2)$. These two formulas give most of the transfer functions in this chapter.

### The node method

The node method of Chapter 2 works with impedances in place of resistances: choose a ground, label the unknown node voltages (now complex amplitudes), write KCL at each node with branch currents $(V_a - V_b)/Z$, and solve the linear equations. The only new feature is that the coefficients are complex.

> **Worked example 10.6: two nodes, and a Thévenin check**
>
> A source $v_I = 10\cos(1000t)$ V connects through $R_1 = 1$ kΩ to node A. A capacitor $C = 1$ μF connects A to ground. A resistor $R_2 = 1$ kΩ connects A to node B, and an inductor $L = 1$ H connects B to ground. Find $v_B(t)$ in steady state.
>
> Impedances at $\omega = 1000$ rad/s: $Z_C = 1/(j\times1000\times10^{-6}) = -1000j$ Ω and $Z_L = j\times1000\times1 = 1000j$ Ω. Work in kΩ and mA to keep numbers small: $Z_C = -j$, $Z_L = j$, $R_1 = R_2 = 1$, $V_i = 10$.
>
> KCL at A (currents leaving): $(V_A - 10)/1 + V_A/(-j) + (V_A - V_B)/1 = 0$. Since $1/(-j) = j$, this is $(2 + j)V_A - V_B = 10$.
>
> KCL at B: $(V_B - V_A)/1 + V_B/j = 0$. Since $1/j = -j$: $-V_A + (1 - j)V_B = 0$, so $V_A = (1 - j)V_B$.
>
> Substitute: $(2 + j)(1 - j)V_B - V_B = 10$. Now $(2 + j)(1 - j) = 2 - 2j + j - j^2 = 3 - j$, so $(2 - j)V_B = 10$ and $V_B = \dfrac{10}{2 - j} = \dfrac{10(2 + j)}{5} = 4 + 2j$ V. Then $V_A = (1 - j)(4 + 2j) = 4 + 2j - 4j + 2 = 6 - 2j$ V.
>
> Time functions: $|V_B| = \sqrt{20} = 4.472$ V and $\angle V_B = \tan^{-1}(0.5) = 26.57°$, so $v_B(t) = 4.472\cos(1000t + 26.57°)$ V. Similarly $v_A(t) = 6.325\cos(1000t - 18.43°)$ V.
>
> Thévenin check. Seen from the R2–L branch, the source, $R_1$ and $C$ form a Thévenin equivalent with $V_{th} = 10\,Z_C/(R_1 + Z_C) = 10(-j)/(1 - j) = 5 - 5j$ V (multiply top and bottom by $1 + j$) and $Z_{th} = R_1 \parallel Z_C = (-j)/(1 - j) = 0.5 - 0.5j$ kΩ. The branch voltage divider gives $V_B = V_{th}\,Z_L/(Z_{th} + R_2 + Z_L) = (5 - 5j)\,j/(1.5 + 0.5j) = (5 + 5j)/(1.5 + 0.5j)$. Multiplying by $(1.5 - 0.5j)/(1.5 - 0.5j)$: $(7.5 - 2.5j + 7.5j + 2.5)/2.5 = (10 + 5j)/2.5 = 4 + 2j$ V. ✓

Notice a surprise: the output $v_B$ *leads* the input by $26.57°$. A circuit can advance the phase of a sinusoid. It does not predict the future; a phase lead in the steady state just means the output peaks a little before each input peak, a pattern that was set up during the transient long ago.

### Thévenin and Norton

Worked example 10.6 used a **Thévenin equivalent** with impedances: at one frequency, any linear network seen from two terminals behaves like a single source $V_{th}$ in series with a single impedance $Z_{th}$. The recipe of Chapter 3 is unchanged. $V_{th}$ is the open-circuit complex amplitude; $Z_{th}$ is the impedance seen with independent sources set to zero (voltage sources shorted, current sources opened). The **Norton equivalent** is a current source $I_N = V_{th}/Z_{th}$ in parallel with $Z_{th}$. Because $Z_{th}$ depends on $\omega$, the equivalent is valid only at the frequency at which it was computed. Section 10.11 uses a Thévenin model for a radio antenna.

### Superposition, one frequency at a time

Superposition works with impedances, but with one trap. The impedance model analyses one frequency at a time, because every $Z$ was computed for one value of $\omega$. If a circuit has inputs at two different frequencies, you must:

1. Analyse the circuit separately at each frequency, with its own impedances.
2. Convert each complex amplitude to a time function.
3. Add the *time functions*.

> **Warning: never add complex amplitudes of different frequencies**
>
> $V_1$ at $\omega_1$ and $V_2$ at $\omega_2$ multiply different rotating factors, $e^{j\omega_1t}$ and $e^{j\omega_2t}$. Their sum $V_1 + V_2$ is not the complex amplitude of anything. Superpose in the time domain, as in Worked example 10.7.

> **Worked example 10.7: a low-pass filter separates two tones**
>
> An RC circuit with $1/RC = 10^4$ rad/s is driven by $v_I = 2\cos(10^3t) + \cos(10^5t)$ V. Find the steady-state capacitor voltage.
>
> Treat each tone separately with $H(j\omega) = 1/(1 + j\omega RC)$.
>
> At $\omega = 10^3$: $\omega RC = 0.1$, $|H| = 1/\sqrt{1.01} = 0.9950$, $\angle H = -5.71°$. Output tone: $2\times0.9950 = 1.990$ V.
>
> At $\omega = 10^5$: $\omega RC = 10$, $|H| = 1/\sqrt{101} = 0.0995$, $\angle H = -84.29°$. Output tone: $0.0995$ V.
>
> Superpose: $v_C(t) = 1.990\cos(10^3t - 5.71°) + 0.0995\cos(10^5t - 84.29°)$ V.
>
> At the input the high tone was half as large as the low tone; at the output it is one twentieth as large. The circuit has passed the low frequency and suppressed the high one. That is what a filter does.

### The characteristic equation by inspection

The impedance method also gives the characteristic equation of Chapter 9 almost for free, a fact that delights the lecturer. Apply it to the series RLC circuit with the output across the resistor. The voltage divider gives

$$
\frac{V_r}{V_i} = \frac{Z_R}{Z_L + Z_C + Z_R} = \frac{R}{sL + \dfrac{1}{sC} + R} .
$$

Multiply top and bottom by $s/L$:

$$
\frac{V_r}{V_i} = \frac{(R/L)\,s}{s^2 + (R/L)\,s + 1/LC} .
$$

The denominator is the characteristic polynomial $s^2 + 2\alpha s + \omega_0^2$ of Section 9.3, with $2\alpha = R/L$ and $\omega_0^2 = 1/LC$. In one minute of algebra we have the steady-state response at every frequency (set $s = j\omega$) *and* the natural frequencies that govern the transient (the roots of the denominator), and from them $\alpha$, $\omega_0$, $\omega_d$ and $Q$. Lecture 17 ends on exactly this note: "No DEs, no trig". Section 10.12 explains why the denominator of a transfer function must be the characteristic polynomial.

## 10.8 Transfer functions and frequency response

### Definition

> **Definition: transfer function**
>
> For a linear circuit in sinusoidal steady state with input complex amplitude $V_i$ and output complex amplitude $V_o$, the transfer function is $H(j\omega) = V_o/V_i$. If $v_I = V_i\cos\omega t$ then $v_O = |H(j\omega)|\,V_i\cos(\omega t + \angle H(j\omega))$.

The output and input may be any pair of quantities: a voltage and a voltage (a dimensionless ratio), or a current input and a voltage output (an impedance, as in Exercise 10.5). The graph of $|H(j\omega)|$ against $\omega$ is the **magnitude plot**, and the graph of $\angle H(j\omega)$ against $\omega$ is the **phase plot**; together they are the **frequency response**. The course measures them in the lab with a dynamic signal analyser, which sweeps a sinusoid slowly through a range of frequencies and records the output's amplitude and phase relative to the input at each one.

### The RC low-pass, read three ways

For the RC circuit with the output across the capacitor,

$$
H(j\omega) = \frac{1}{1 + j\omega RC}, \qquad |H(j\omega)| = \frac{1}{\sqrt{1 + \omega^2R^2C^2}}, \qquad \angle H(j\omega) = -\tan^{-1}(\omega RC) .
$$

Lecture 17 recommends a sketching method that works for any transfer function: look first at very small $\omega$, then at very large $\omega$, then at the special frequency in between.

- **Low frequency**, $\omega RC \ll 1$: the $j\omega RC$ term is negligible, so $H \approx 1$. Magnitude 1, phase 0. The capacitor is nearly open, so no current flows and no voltage drops across $R$.
- **High frequency**, $\omega RC \gg 1$: the 1 is negligible, so $H \approx 1/(j\omega RC)$. Magnitude $1/(\omega RC)$, phase $-90°$. The capacitor is nearly a short, so almost all the input drops across $R$.
- **The break frequency** $\omega = 1/RC$: $H = 1/(1 + j)$, magnitude $1/\sqrt2 = 0.707$, phase $-45°$.

The frequency $\omega_b = 1/RC$ where the behaviour changes from one regime to the other is the **break frequency** (also called the corner or cutoff frequency). It is the reciprocal of the time constant of Chapter 7: a short time constant means a high break frequency.

### Log scales and asymptotes

The course plots magnitude on log-log axes, and the slides label such a plot a **Bode plot**. On log-log axes the two asymptotes are straight lines. The low-frequency asymptote $|H| = 1$ is horizontal. The high-frequency asymptote $|H| = 1/(\omega RC)$ has $\log|H| = -\log\omega - \log RC$, a straight line of slope $-1$: each factor of 10 in frequency (a **decade**) reduces $|H|$ by a factor of 10. The two lines meet exactly at $\omega = 1/RC$, which is why the break frequency is also the "corner" of the asymptotic sketch. The true curve passes below the corner by a factor $1/\sqrt2$.

Engineers often quote magnitudes in **decibels** (dB), defined as $20\log_{10}|H|$; the course's signal analyser is set to display "Mag (dB)". A ratio of 1 is 0 dB, a ratio of 0.1 is $-20$ dB, and $1/\sqrt2$ is $20\log_{10}(0.7071) = -3.01$ dB, which is why the break frequency is often called the **$-3$ dB frequency**. Since power is proportional to the square of amplitude, it is also the **half-power frequency**: $|H|^2 = 1/2$ there. A slope of $-1$ on log-log axes is $-20$ dB per decade.

The phase plot uses a logarithmic frequency axis and a linear angle axis. The phase goes from 0 at low frequency to $-90°$ at high frequency, passing $-45°$ at the break. It changes most rapidly within about a decade either side of the break: $\angle H = -5.71°$ at $\omega_b/10$ and $-84.29°$ at $10\omega_b$.

<!-- visual:f10-3 -->

The figure shows the magnitude and phase of the low-pass (blue) and of the high-pass circuit introduced next (orange), for $RC = 10^{-4}$ s. Read the low-pass magnitude from left to right: flat at 1, bending at $10^4$ rad/s, then falling one decade per decade. The dashed lines are the asymptotes. In the phase panel the two curves are mirror images shifted by $90°$: at every frequency the high-pass phase is the low-pass phase plus $90°$. Note also that at every frequency the two magnitudes satisfy $|H_{LP}|^2 + |H_{HP}|^2 = 1$; they cross at $0.707$ at the break frequency.

This also explains the demonstrations. The low-pass magnitude falling with frequency is the amplifier losing gain in Section 10.1, and the phase sliding toward $-90°$ is the output peak arriving later. When the lecture played the swept tone through a speaker, from 10 Hz to 20 kHz, the audience could hear the amplitude follow the magnitude plot (with the caveat, noted in the demo instructions, that the ear and the speaker have frequency responses of their own).

### The RC high-pass

Take the same series RC circuit but measure the voltage across the *resistor*. The voltage divider now has $Z_R$ on top:

$$
H(j\omega) = \frac{V_r}{V_i} = \frac{R}{R + \dfrac{1}{j\omega C}} = \frac{j\omega RC}{1 + j\omega RC} .
$$

At low frequency, $H \approx j\omega RC$: magnitude $\omega RC$, rising with slope $+1$, phase $+90°$. At high frequency, $H \approx 1$. At $\omega = 1/RC$, $H = j/(1 + j)$, magnitude $0.707$ and phase $+45°$. The circuit blocks low frequencies and passes high ones; it is a **high-pass filter**. Its physical reading matches the table of Section 10.6: at DC the capacitor is open, so no current flows and the resistor has no voltage; at high frequency the capacitor is a short and the whole input appears across $R$.

Since $V_c + V_r = V_i$ by KVL, the two transfer functions add to 1: $H_{LP} + H_{HP} = 1$. Neither magnitude can exceed 1, but their sum of magnitudes can: at the break frequency each is $0.707$. The amplitudes do not add because the two outputs are $90°$ out of phase.

### Sketching by inspection

Lecture 18 trains a habit that it calls the expert's approach (honouring a colleague, Steve Umans): before writing any algebra, look at the circuit at very low and very high frequency, replacing each capacitor and inductor by an open or a short according to the table of Section 10.6. For first-order circuits the interesting frequency in between is the reciprocal of the time constant, where the ratio is typically $1/\sqrt2$ of its limiting value. For example:

- **Series R, output across a shunt L.** At DC the inductor is a short, so the output is 0; at high frequency it is open, so the output is $V_i$. High-pass, with $H = j\omega L/(R + j\omega L)$ and break frequency $R/L$.
- **Series L, output across a shunt R.** At DC the inductor is a short, so the output is $V_i$; at high frequency it is open, so the output is 0. Low-pass, with $H = R/(R + j\omega L)$ and break frequency $R/L$.

Writing the formula afterwards then confirms the sketch and fills in the corner. The method is fast and catches algebra mistakes; its limitation is that it shows the ends of the plot but not what happens in between, which is exactly where second-order circuits do their most interesting work.

## 10.9 Filters

### What a filter is for

A **filter** is a circuit whose transfer function is deliberately shaped to pass some frequencies and suppress others. Lecture 18 introduces filters as "a very major application" of frequency-domain analysis, notes that the subject fills whole courses on its own, and lists where they appear: radio tuners, cell phones (which pick out one conversation by its frequency), wireless network access points, and in some form virtually every electronic device. Worked example 10.7 showed the basic effect: a tone inside the pass band comes through almost unchanged, a tone outside it is cut down.

Four shapes recur, named by the band of frequencies they pass:

| Name | Abbreviation | Passes | Suppresses |
|---|---|---|---|
| low-pass filter | LPF | frequencies below a cutoff | frequencies above it |
| high-pass filter | HPF | frequencies above a cutoff | frequencies below it |
| band-pass filter | BPF | a band around a centre frequency | frequencies far below and far above |
| band-stop filter | BSF | everything except a band | a band around a centre frequency |

An *ideal* filter would have $|H| = 1$ in its pass band and $|H| = 0$ outside, with a vertical edge between. No circuit of a few R, L and C elements can do that. Real filters have gradual edges, and the slope of the edge is governed by the order of the circuit: $\pm 20$ dB per decade for a first-order filter, up to $\pm 40$ dB per decade for a second-order one.

### First-order filters

A first-order filter has one energy-storing element. The slides show how to build both kinds from either a capacitor or an inductor, simply by choosing where the output is taken. With $R$ in series with $C$ or $L$ across a source:

| Circuit | Output across | $H(j\omega)$ | Type | Break frequency |
|---|---|---|---|---|
| R in series, then C | C | $\dfrac{1}{1 + j\omega RC}$ | low-pass | $1/RC$ |
| C in series, then R | R | $\dfrac{j\omega RC}{1 + j\omega RC}$ | high-pass | $1/RC$ |
| L in series, then R | R | $\dfrac{R}{R + j\omega L}$ | low-pass | $R/L$ |
| R in series, then L | L | $\dfrac{j\omega L}{R + j\omega L}$ | high-pass | $R/L$ |

Each row follows from the voltage divider and checks against the open/short table of Section 10.6. The two families are related by swapping the roles: an inductor's impedance grows with frequency where a capacitor's shrinks, so an RL circuit is low-pass when the output is across the resistor, while an RC circuit is low-pass when the output is across the capacitor.

### The series RLC circuit, four ways

Second-order filters come from combining an inductor and a capacitor. The series RLC circuit already gives four different filters from one loop, depending on which voltage we call the output. All four share the same denominator. Let $D(j\omega) = Z_L + Z_C + Z_R$ be the total loop impedance; multiplying each divider by $j\omega C$ gives the common denominator $1 - \omega^2LC + j\omega RC$.

**Output across R: band-pass.** This is the circuit of the slides:

$$
H_R(j\omega) = \frac{V_r}{V_i} = \frac{R}{j\omega L + \dfrac{1}{j\omega C} + R} = \frac{j\omega RC}{1 - \omega^2LC + j\omega RC} .
$$

The magnitude is the modulus of the numerator over the modulus of the denominator, and the modulus of the denominator is the square root of (real part)$^2$ + (imaginary part)$^2$:

$$
|H_R(j\omega)| = \frac{\omega RC}{\sqrt{(1 - \omega^2LC)^2 + (\omega RC)^2}} .
$$

Follow the lecture's sketching rule. At low frequency $\omega^2LC$ and $\omega RC$ are both small, the denominator is about 1, and $|H_R| \approx \omega RC$: the capacitor blocks low frequencies. At high frequency the $\omega^2LC$ term dominates the denominator, and $|H_R| \approx \omega RC/(\omega^2LC) = R/(\omega L)$: the inductor blocks high frequencies. And when $\omega^2LC = 1$, the real part of the denominator vanishes, leaving $|H_R| = \omega RC/(\omega RC) = 1$ exactly. The response rises, peaks at 1, and falls again: a band-pass filter.

**Output across C: low-pass.**

$$
H_C(j\omega) = \frac{Z_C}{D} = \frac{1}{1 - \omega^2LC + j\omega RC} .
$$

At DC it is 1 (the capacitor is open, so it takes the whole input); at high frequency it falls as $1/(\omega^2LC)$, a slope of $-2$ on log-log axes, twice as steep as a first-order filter.

**Output across L: high-pass.**

$$
H_L(j\omega) = \frac{Z_L}{D} = \frac{-\omega^2LC}{1 - \omega^2LC + j\omega RC} .
$$

At DC it is 0 (the inductor is a short), rising as $\omega^2LC$, slope $+2$; at high frequency it tends to 1 (the inductor is open and takes the whole input).

**Output across L and C together: band-stop.** The slides call this "what about" circuit a band-stop filter:

$$
H_{LC}(j\omega) = \frac{Z_L + Z_C}{D} = \frac{1 - \omega^2LC}{1 - \omega^2LC + j\omega RC} .
$$

At low frequency the capacitor is open, so the series LC pair is open and takes the whole input: $H_{LC} \to 1$. At high frequency the inductor is open and again $H_{LC} \to 1$. In between, at $\omega^2LC = 1$, the numerator is exactly zero: the pair is a short, and the output vanishes. This is a *notch* that removes one frequency, useful for example to remove mains hum at 50 or 60 Hz (an application beyond the lecture).

<!-- visual:f10-4 -->

The figure shows all four magnitudes for one loop, $L = 10$ mH, $C = 0.1$ μF and $R = 50$ Ω, against frequency on a log axis. Notice three things. First, everything interesting happens near $\omega_0 = 1/\sqrt{LC} = 31\,623$ rad/s, the frequency where the inductor and capacitor lines of Figure f10-2 crossed. Second, the band-pass (green) and band-stop (red) curves are mirror images: one peaks at 1 exactly where the other dips to 0. Exercise 10.17 shows that $|H_R|^2 + |H_{LC}|^2 = 1$ at every frequency. Third, the capacitor and inductor voltages (blue and orange) both rise *above* 1 near resonance, here to about 6.3. A passive circuit cannot amplify power, but it can make one element's voltage larger than the source's, as Section 10.10 explains.

> **Worked example 10.8: a band-pass filter at three frequencies**
>
> For the series loop with $L = 10$ mH, $C = 0.1$ μF and $R = 50$ Ω, output across $R$, find $|H_R|$ and $\angle H_R$ at $\omega_0$, at $\omega_0/2$ and at $2\omega_0$.
>
> $LC = 10^{-2}\times10^{-7} = 10^{-9}$ s², so $\omega_0 = 1/\sqrt{10^{-9}} = 31\,623$ rad/s, or $f_0 = 5033$ Hz. Also $RC = 50\times10^{-7} = 5\times10^{-6}$ s.
>
> At $\omega_0$: $1 - \omega_0^2LC = 0$, so $H_R = j\omega_0RC/(j\omega_0RC) = 1$. Magnitude 1, phase $0°$.
>
> At $\omega_0/2 = 15\,811$ rad/s: $\omega^2LC = 1/4$, so the real part of the denominator is $0.75$, and $\omega RC = 15\,811\times5\times10^{-6} = 0.0791$. Then $H_R = 0.0791j/(0.75 + 0.0791j)$. Magnitude: $0.0791/\sqrt{0.5625 + 0.00625} = 0.0791/0.7542 = 0.1048$. Phase: $90° - \tan^{-1}(0.0791/0.75) = 90° - 6.02° = 83.98°$.
>
> At $2\omega_0 = 63\,246$ rad/s: $\omega^2LC = 4$, real part $-3$, and $\omega RC = 0.3162$. Then $H_R = 0.3162j/(-3 + 0.3162j)$. Magnitude: $0.3162/\sqrt{9 + 0.1} = 0.3162/3.0166 = 0.1048$. Phase: $90° - (180° - 6.02°) = -83.98°$.
>
> The magnitude is the same an octave below and an octave above resonance. That is no coincidence: Section 10.10 shows that $|H_R|$ depends on $\omega$ only through $\omega/\omega_0 - \omega_0/\omega$, which changes sign but not size when $\omega/\omega_0$ is replaced by its reciprocal. On a log frequency axis the band-pass curve is symmetric about $\omega_0$.

### A parallel LC band-pass

The slides give one more band-pass circuit, the one that will become a radio tuner: a resistor $R$ in series with the source, and the output taken across an inductor and capacitor *in parallel*. By inspection: at low frequency the inductor shorts the output, at high frequency the capacitor shorts it, and somewhere between the output rises. Where exactly? The parallel LC impedance is

$$
Z_{LC} = Z_L \parallel Z_C = \frac{j\omega L\cdot\dfrac{1}{j\omega C}}{j\omega L + \dfrac{1}{j\omega C}} = \frac{L/C}{\dfrac{1 - \omega^2LC}{j\omega C}} = \frac{j\omega L}{1 - \omega^2LC} .
$$

At $\omega = \omega_0$ the denominator vanishes and $|Z_{LC}|$ is infinite: the parallel pair is an *open circuit* at resonance. The currents in the inductor and capacitor are equal and opposite, so they circulate between the two elements and none flows in from outside. The voltage divider then gives $V_o = V_iZ_{LC}/(R + Z_{LC}) = V_i$: the full input appears at the output. The series pair is a short at resonance, the parallel pair an open, and so the series RLC gives a band-pass across R while the parallel circuit gives a band-pass across LC.

### Filters in the lab

In Lab 3 of the course, students build a series RLC loop and play music through it into a speaker connected across the resistor, while turning a decade capacitor box. Chapter 9 worked out how the resonant frequency moves with the capacitance; in the language of this chapter the loop is a band-pass filter whose centre frequency $1/\sqrt{LC}$ slides as $C$ changes, so different parts of the music's spectrum come through. Lecture 18 also mentions playing music through the RC low-pass: the bass survives and the treble is attenuated.

## 10.10 Resonance, bandwidth and Q

### Resonance: the circuit looks like a resistor

At $\omega_0 = 1/\sqrt{LC}$ the impedances of the inductor and capacitor are equal in size and opposite in sign:

$$
Z_L + Z_C = j\omega_0L + \frac{1}{j\omega_0C} = j\Big(\omega_0L - \frac{1}{\omega_0C}\Big) = j\Big(\sqrt{\frac LC} - \sqrt{\frac LC}\Big) = 0 .
$$

So the source driving the series loop at $\omega_0$ sees only $R$; in the slides' phrase, "Vi sees only R". The lecturer pictures himself as the source, driving a black box at $\omega_0$, and asks what the box looks like: a resistor, even though it contains an L and a C. Driving a circuit at the frequency where its reactances cancel is called driving it at **resonance**, and $\omega_0$ is the **resonant frequency**. It is the same $\omega_0$ that set the oscillation frequency of the LC circuit in Chapter 8 and the natural frequency in Chapter 9.

### The selectivity question

A band-pass filter in a radio must pass one station and reject its neighbours, so how *narrow* the peak is matters as much as where it is. The slides call this property **selectivity** and measure it by the **bandwidth** $\Delta\omega$: the width of the band of frequencies over which $|H_R|$ is at least $1/\sqrt2$ of its peak value of 1. Equivalently, it is the band over which the power delivered to the resistor is at least half of its peak value, so the edges are the **half-power frequencies**. The **quality factor** is then defined as

$$
Q = \frac{\omega_0}{\Delta\omega} .
$$

A high $Q$ means a narrow peak relative to its centre frequency: a selective filter.

### A universal form for the band-pass

To find $\Delta\omega$, rewrite $H_R$ by dividing top and bottom of $R/(R + j\omega L + 1/(j\omega C))$ by $R$, and using $1/j = -j$:

$$
H_R(j\omega) = \frac{1}{1 + j\Big(\dfrac{\omega L}{R} - \dfrac{1}{\omega CR}\Big)} .
$$

This is the form on the slide. The bracket is the loop reactance divided by $R$. It is zero at $\omega_0$, negative below (capacitor dominates) and positive above (inductor dominates). Now introduce $Q_0 = \omega_0L/R$. Because $\omega_0L = 1/(\omega_0C)$ at resonance, also $Q_0 = 1/(\omega_0CR)$, and

$$
\frac{\omega L}{R} - \frac{1}{\omega CR} = \frac{\omega_0L}{R}\cdot\frac{\omega}{\omega_0} - \frac{1}{\omega_0CR}\cdot\frac{\omega_0}{\omega} = Q_0\Big(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\Big) .
$$

So

$$
H_R(j\omega) = \frac{1}{1 + jQ_0\Big(\dfrac{\omega}{\omega_0} - \dfrac{\omega_0}{\omega}\Big)} .
$$

This form explains the symmetry found in Worked example 10.8: replacing $\omega/\omega_0$ by $\omega_0/\omega$ flips the sign of the bracket and leaves the magnitude unchanged. We will see in a moment that $Q_0$ is the quality factor $Q$.

### The half-power frequencies

$|H_R| = 1/\sqrt2$ exactly when the denominator is $1 \pm j$, whose magnitude is $\sqrt2$. So the band edges satisfy

$$
\frac{\omega L}{R} - \frac{1}{\omega CR} = \pm 1 .
$$

Multiply by $\omega R/L$ (positive, so the equation is equivalent):

$$
\omega^2 \mp \frac{R}{L}\,\omega - \frac{1}{LC} = 0 .
$$

These are two quadratics, one for each sign. Each has one positive root, because the product of its roots is $-1/LC < 0$, so one root is positive and one negative, and only positive frequencies are physical. By the quadratic formula the positive roots are

$$
\omega_1 = \frac{R}{2L} + \sqrt{\frac{R^2}{4L^2} + \frac{1}{LC}}, \qquad \omega_2 = -\frac{R}{2L} + \sqrt{\frac{R^2}{4L^2} + \frac{1}{LC}} .
$$

The square roots are identical, so they cancel in the difference:

$$
\Delta\omega = \omega_1 - \omega_2 = \frac{R}{L} .
$$

And therefore

$$
Q = \frac{\omega_0}{\Delta\omega} = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac LC} .
$$

This is $Q_0$, as promised, and it is the same expression as the $Q = \omega_0/2\alpha$ of Chapter 9, since $2\alpha = R/L$ for the series circuit: **the half-power bandwidth of the series band-pass is exactly $2\alpha$**. The slides draw the practical conclusion: for the series circuit, the lower the $R$, the sharper the peak. Two further facts follow from the quadratics. The product $\omega_1\omega_2 = (R^2/4L^2 + 1/LC) - R^2/4L^2 = 1/LC = \omega_0^2$, so $\omega_0$ is the *geometric* mean of the band edges, the midpoint on a log axis, not the arithmetic midpoint. And at the band edges the phase of $H_R$ is $\mp 45°$, since $\angle(1/(1 \pm j)) = \mp 45°$.

Section 9.12 reached $\Delta\omega = 2\alpha$ through a page of sines and cosines. The impedance route took a few lines. That is the whole case for this chapter's method.

> **Worked example 10.9: bandwidth and Q of the band-pass**
>
> Continue with $L = 10$ mH, $C = 0.1$ μF, $R = 50$ Ω. Find $\Delta\omega$, $Q$, the half-power frequencies, and check the geometric mean.
>
> $\Delta\omega = R/L = 50/0.01 = 5000$ rad/s ($\Delta f = 795.8$ Hz). $Q = \omega_0/\Delta\omega = 31\,623/5000 = 6.325$; check: $(1/R)\sqrt{L/C} = (1/50)\sqrt{10^5} = 316.23/50 = 6.325$. ✓
>
> Half-power frequencies: $R/2L = 2500$ s⁻¹ and $\sqrt{2500^2 + 10^9} = \sqrt{1.00625\times10^9} = 31\,721.4$, so $\omega_1 = 34\,221$ rad/s ($f_1 = 5447$ Hz) and $\omega_2 = 29\,221$ rad/s ($f_2 = 4651$ Hz).
>
> Checks: $\omega_1 - \omega_2 = 5000$ ✓, and $\omega_1\omega_2 = 34\,221.4\times29\,221.4 = 1.000\times10^9 = \omega_0^2$ ✓. The arithmetic midpoint $31\,721$ is slightly above $\omega_0 = 31\,623$, as it must be for a band that is symmetric on a log axis.

### Three meanings of Q

The course gives three expressions for the same number, each with its own use.

**Selectivity:** $Q = \omega_0/\Delta\omega$. Read off a measured magnitude plot; Lab 3 asks for exactly this.

**Element values:** $Q = \omega_0L/R = (1/R)\sqrt{L/C}$ for the series circuit. Use it to design.

**Energy:** the last slide of Lecture 18 defines

$$
Q = 2\pi\,\frac{\text{energy stored}}{\text{energy lost per cycle}} .
$$

Here is why this agrees, for the series circuit driven at resonance. Let the loop current be $i = I_r\cos\omega_0t$, with real amplitude $I_r$ (at resonance the current is in phase with the source). The inductor stores $w_L = \tfrac12Li^2 = \tfrac12LI_r^2\cos^2\omega_0t$. The capacitor voltage is $V_c = I_r/(j\omega_0C)$, which lags the current by $90°$, so $v_C = (I_r/\omega_0C)\sin\omega_0t$, and the capacitor stores $w_C = \tfrac12Cv_C^2 = \tfrac12C\,I_r^2\sin^2\omega_0t/(\omega_0^2C^2)$. Since $\omega_0^2 = 1/LC$, the factor $1/(\omega_0^2C) = L$, so $w_C = \tfrac12LI_r^2\sin^2\omega_0t$. The total is

$$
w_L + w_C = \tfrac12LI_r^2(\cos^2\omega_0t + \sin^2\omega_0t) = \tfrac12LI_r^2 ,
$$

constant in time: at resonance energy sloshes between inductor and capacitor exactly as in the lossless LC circuit of Chapter 8, and the source only replaces what the resistor burns. The resistor dissipates average power $\tfrac12I_r^2R$, so in one period $2\pi/\omega_0$ it loses $\tfrac12I_r^2R\cdot2\pi/\omega_0$. Then

$$
2\pi\,\frac{\tfrac12LI_r^2}{\tfrac12I_r^2R\cdot2\pi/\omega_0} = \frac{\omega_0L}{R} = Q .
$$

A high-$Q$ circuit stores much more energy than it loses per cycle. That is why it rings for many cycles after a kick (Chapter 9) and why it responds strongly only to drives that arrive in step with its own oscillation.

### Voltage magnification at resonance

At $\omega_0$ the loop current is $I_r = V_i/R$. The capacitor voltage then has amplitude $|V_c| = I_r/(\omega_0C) = V_i/(\omega_0CR) = QV_i$, and the inductor voltage likewise $|V_l| = \omega_0LI_r = QV_i$. The two are equal and opposite, so they cancel in the KVL sum while each is $Q$ times the source amplitude. In Figure f10-4 this is the value $6.3$ of both curves at $\omega_0$. A 1 V source driving a $Q = 100$ circuit at resonance puts 100 V across the capacitor, which matters for component voltage ratings. (The peak of $|H_C|$ sits slightly below $\omega_0$ and is slightly larger than $Q$; for high $Q$ the difference is negligible.)

### Q of the parallel band-pass

For the parallel LC band-pass of Section 10.9, the same steps give a strikingly different dependence on $R$. With $Z_{LC} = j\omega L/(1 - \omega^2LC)$,

$$
H(j\omega) = \frac{Z_{LC}}{R + Z_{LC}} = \frac{1}{1 + R/Z_{LC}} = \frac{1}{1 + jR\Big(\omega C - \dfrac{1}{\omega L}\Big)} ,
$$

because $R/Z_{LC} = R(1 - \omega^2LC)/(j\omega L) = -jR\big(1/(\omega L) - \omega C\big)$. The half-power condition $R(\omega C - 1/\omega L) = \pm1$ has the same structure as before with $R/L$ replaced by $1/RC$, so

$$
\Delta\omega = \frac{1}{RC}, \qquad Q = \frac{\omega_0}{\Delta\omega} = \omega_0RC = R\sqrt{\frac CL} .
$$

And it too has the universal form $H = 1/(1 + jQ(\omega/\omega_0 - \omega_0/\omega))$ (Exercise 10.13). For the parallel circuit, a *larger* $R$ gives a sharper peak, the opposite of the series case. The physical reason: in the series loop, $R$ carries the circulating current and wastes energy, so small $R$ means little loss; in the parallel circuit, the LC tank circulates its current internally and $R$ only feeds it, so a large $R$ isolates the tank from the source and lets it ring undisturbed.

### Real components limit Q

Real inductors have winding resistance. Lab 3 models a real inductor as an ideal $L$ in series with a parasitic resistance $R_P$, measured with an impedance meter that reports the inductor's own $Q = \omega L/R_P$ at a test frequency. In a series loop $R_P$ simply adds to $R$, so the circuit $Q$ can never exceed the inductor's $Q$ at $\omega_0$. Capacitors have a leakage conductance $G_P$, reported by the meter as a dissipation factor $D = G_P/(\omega C)$, which matters most in parallel circuits. No real filter is lossless, and the measured $Q$ is usually below the ideal prediction, which is exactly the discrepancy Lab 3's post-lab exercises ask students to explain.

<!-- visual:i10-2 -->

The interactive figure lets you test everything in this section. Choose the series or the parallel topology, then move $R$, $L$ and $C$. The magnitude plot marks $\omega_0$ and the two half-power frequencies; the readouts show $\Delta\omega$ and $Q$ computed both from the element values and from the measured band edges, so you can see that they agree. The lower panel shows the step response of the same circuit: count the visible cycles of ringing and compare with $Q$. Try halving $R$ in the series circuit: the peak narrows by half and the ringing lasts twice as long. Then switch to parallel and halve $R$: the peak *widens*.

## 10.11 The tuned radio

### The problem

The lecture ends with a working radio. In the AM broadcast band, stations transmit between 540 kHz and 1600 kHz. Each station is assigned 10 kHz of spectrum, centred on a multiple of 10 kHz (1000, 1010, 1020 kHz and so on), and transmits its signal within $\pm 5$ kHz of its centre. The lecture's example is WBZ News Radio at 1030 kHz. The antenna picks up all of these stations at once. To listen to one, the receiver must pass a 10 kHz band around its frequency and reject the rest, and it must be possible to move that band across the whole AM range with a single knob.

### The front end

The slides draw the front end of an AM receiver as an antenna feeding a parallel LC circuit, followed by a demodulator and an amplifier. The capacitor is the tuning knob: it is variable. The antenna together with whatever lies between it and the tank can be replaced by its Thévenin equivalent (Section 10.7), a source $V_i$ in series with a resistance $R$. The front end is then precisely the parallel LC band-pass of Section 10.9: $V_i$, $R$, and $L$ parallel with $C$. Turning the capacitor moves $\omega_0 = 1/\sqrt{LC}$ onto the chosen station, and the bandwidth $1/RC$ decides how well the neighbours are rejected.

Demo 27 of the course does this with a crystal radio kit whose tuning capacitor is marked 365 pF, followed by a preamplifier. The demo notes record that the detector diode must have a very low threshold voltage, so ordinary silicon diodes will not do. (The demodulator, which extracts the audio from the modulated carrier, is beyond this course; Lecture 18 defers modulation to the next course, 6.003.)

> **Worked example 10.10: designing a one-knob tuner**
>
> A variable capacitor has a maximum of about 365 pF. Choose an inductor so that the tuner reaches the bottom of the AM band, find the capacitance range needed, and choose $R$ for a 10 kHz bandwidth at WBZ's 1030 kHz. How well does it reject the station at 1040 kHz?
>
> From $f_0 = 1/(2\pi\sqrt{LC})$, the capacitance for frequency $f$ is $C = 1/\big((2\pi f)^2L\big)$. Try $L = 240$ μH. At 540 kHz: $C = 1/\big((2\pi\times5.4\times10^5)^2\times2.4\times10^{-4}\big) = 361.9$ pF, just inside the 365 pF maximum. At 1600 kHz: $C = 41.2$ pF. At 1030 kHz: $C = 99.48$ pF.
>
> Bandwidth: $\Delta f = 10$ kHz at $f_0 = 1030$ kHz needs $Q = f_0/\Delta f = 103$. For the parallel band-pass, $Q = \omega_0RC$, so $R = Q/(\omega_0C) = 103/(2\pi\times1.03\times10^6\times99.48\times10^{-12}) = 103/(6.438\times10^{-4}) = 1.60\times10^5$ Ω, about 160 kΩ.
>
> Rejection at 1040 kHz, using the universal form: $Q(f/f_0 - f_0/f) = 103\times(1040/1030 - 1030/1040) = 103\times(1.009709 - 0.990385) = 1.990$. So $|H| = 1/\sqrt{1 + 1.990^2} = 0.449$, or $-6.96$ dB. The neighbouring station is cut to 45% of its amplitude, only about a fifth of its power. At 1050 kHz, two channels away, $|H| = 0.245$.

The numbers expose two honest limitations. First, a single tuned circuit with a 10 kHz bandwidth only *weakens* the adjacent channel; it does not remove it. Second, with $R$ fixed, the bandwidth $\Delta f = 1/(2\pi RC)$ depends on the capacitance, which changes as you tune: with the values above it is about 2.75 kHz at 540 kHz (too narrow, cutting off the station's own sidebands) and about 24 kHz at 1600 kHz (too wide). Beyond the course: practical receivers solve both problems with the superheterodyne principle, which shifts every station to one fixed intermediate frequency where a multi-stage filter of fixed bandwidth does the selecting.

<!-- visual:f10-5 -->

The figure shows the situation in the spectrum. Five stations are drawn as 10 kHz-wide blocks centred at 1010 to 1050 kHz. The tuner's magnitude response, centred at 1030 kHz with $Q = 103$, is drawn over them. The tuned station sits under the top of the curve; the adjacent stations at $\pm 10$ kHz sit at the 0.45 level, and those at $\pm 20$ kHz at about 0.25.

## 10.12 Time domain and frequency domain: two views of one circuit

### Why the denominator is the characteristic polynomial

Twice in this chapter the denominator of a transfer function turned out to be the characteristic polynomial: $1 + sRC$ for the RC circuit, $s^2 + (R/L)s + 1/LC$ for the series RLC. Lecture 17 points this out; here is why it must happen. Any linear circuit of lumped elements with one input and one output obeys a differential equation of the form

$$
a_n\frac{d^nv_o}{dt^n} + \cdots + a_1\frac{dv_o}{dt} + a_0v_o = b_m\frac{d^mv_i}{dt^m} + \cdots + b_0v_i .
$$

Drive it with $v_i = V_ie^{st}$ and try $v_o = V_oe^{st}$. Each derivative brings down a factor $s$, and after dividing by $e^{st}$,

$$
(a_ns^n + \cdots + a_1s + a_0)V_o = (b_ms^m + \cdots + b_0)V_i, \qquad H(s) = \frac{V_o}{V_i} = \frac{b_ms^m + \cdots + b_0}{a_ns^n + \cdots + a_0} .
$$

The denominator is the polynomial obtained by substituting $e^{st}$ into the *left side* of the equation. The homogeneous solutions of Chapter 9 were found by substituting $e^{st}$ into the same left side with zero input and setting it to zero. So the natural frequencies of the transient (the roots of the characteristic equation) are exactly the values of $s$ where the denominator of $H(s)$ vanishes and $|H|$ would become infinite. (One caveat: if the numerator and denominator happen to share a root, that factor cancels in $H(s)$, and a natural frequency can be invisible from this particular input to this particular output. For the circuits of this chapter nothing cancels.) One expression, written by inspection from impedances, describes both the steady state (put $s = j\omega$) and the transient (find the roots of the denominator).

### A dictionary between the two views

The time-domain numbers of Chapters 7 and 9 each have a frequency-domain partner.

| Time domain | Frequency domain |
|---|---|
| RC time constant $\tau = RC$ | break frequency $\omega_b = 1/RC$ |
| decay rate $\alpha$ of series RLC | half the bandwidth: $\Delta\omega = 2\alpha$ |
| natural frequency $\omega_0$ (ringing at about $\omega_0$) | resonant frequency, centre of the band-pass |
| $Q$ = about how many cycles it rings | $Q = \omega_0/\Delta\omega$, selectivity |
| fast settling (small $\tau$ or large $\alpha$) | wide pass band |

The last row is a principle worth stating plainly: **a circuit that forgets quickly passes a wide band of frequencies, and a circuit that passes only a narrow band remembers for a long time.** A narrow filter rings long; a long-ringing circuit is a narrow filter. A sharply tuned radio front end, kicked by a burst of noise, rings for about $Q$ cycles of its carrier. An amplifier that must reproduce fast edges needs a high break frequency. You cannot have a narrow band and a fast response at the same time.

> **Worked example 10.11: one circuit seen both ways**
>
> A bench version of the series loop, in the spirit of Lab 3, uses $L = 33$ mH, $C = 10$ nF and $R = 150$ Ω, driven by a generator with internal resistance $R_{IN} = 50$ Ω. The output is the voltage across $R$. Find the frequency response peak, the centre frequency, the bandwidth and $Q$; then predict the step response.
>
> Frequency domain. The loop resistance is $R + R_{IN} = 200$ Ω, and the output is taken across only the 150 Ω part. By the voltage divider, $H_S = R/(R + R_{IN} + j\omega L + 1/(j\omega C))$. At resonance the reactances cancel, so the peak is $H_{SP} = 150/200 = 0.75$, not 1. The centre is $\omega_0 = 1/\sqrt{3.3\times10^{-10}} = 55\,048$ rad/s ($f_0 = 8761$ Hz). The bandwidth is set by the whole loop resistance: $\Delta\omega = 200/0.033 = 6061$ rad/s ($\Delta f = 964.6$ Hz), so $Q = 55\,048/6061 = 9.08$.
>
> Time domain. $\alpha = (R + R_{IN})/2L = 3030$ s⁻¹, and $\omega_d = \sqrt{\omega_0^2 - \alpha^2} = 54\,965$ rad/s, barely below $\omega_0$. The step response therefore rings at about 8.75 kHz, its envelope falls by $1/e$ every $1/\alpha = 330$ μs, and the ringing lasts roughly $Q \approx 9$ cycles, about 1 ms.
>
> The lab measures $Q$ both ways: from the half-power frequencies of the sinusoidal response and from $\omega_d$ and $\alpha$ read off the step response. They agree when the circuit is linear and the model is right; a gap usually points to the inductor's winding resistance.

### What the frequency view leaves out

The impedance description is complete for linear circuits in steady state, and silent about everything else. It does not tell you the initial transient (for that, add the homogeneous solution and match initial conditions, as in Worked example 10.2), it does not apply to nonlinear circuits driven by large signals, and it describes one frequency at a time, so signals with many frequencies must be decomposed and superposed. Within its domain, though, it turns every linear circuit problem of the last four chapters into complex algebra.

## 10.13 Exercises

1. **(Computation)** Let $z = -1 + j\sqrt3$ and $w = -4j$. Write both in polar form, then compute $zw$, $z/w$, $1/z$ and $\bar z$ in polar and rectangular form. Check $1/z$ against the rule $1/z = \bar z/|z|^2$.
2. **(Computation)** (a) Find the complex amplitude of $v(t) = 5\sin(\omega t + 20°)$ V. (b) Write the time function whose complex amplitude is $I = 3 - 3j$ mA. (c) Use complex amplitudes to write $3\cos\omega t + 4\sin\omega t$ as a single cosine.
3. **(Concept)** (a) Explain in your own words why the guess $A\cos\omega t$ fails as a particular solution of $RC\,dv/dt + v = V_i\cos\omega t$, while the guess $V_pe^{st}$ succeeds for the input $V_ie^{st}$. (b) A lossless series LC loop is driven by $V\cos\omega_0t$ with $\omega_0 = 1/\sqrt{LC}$. Show that the capacitor voltage $v = (V\omega_0t/2)\sin\omega_0t$ is a particular solution of $LC\,v'' + v = V\cos\omega_0t$. What does this say about the sinusoidal steady state of this circuit, and how does the impedance method signal the problem?
4. **(Computation)** An RC low-pass has $R = 10$ kΩ and $C = 10$ nF and is driven by $v_I = 4\cos(2\pi\times3000\,t)$ V. Find the break frequency in hertz, the steady-state output amplitude and phase, and the time delay of the output peaks behind the input peaks.
5. **(Derivation)** (Adapted from Homework 10, Problem 10.2.) A current source $i_{IN} = I_{in}\cos\omega t$ drives a resistor $R$ in parallel with an inductor $L$; the output is the voltage $v_{OUT}$ across the pair. (a) Find a differential equation relating $v_{OUT}$ to $i_{IN}$ through the inductor current. (b) With $i_{IN} = \operatorname{Re}\{I_{in}e^{j\omega t}\}$, find the complex amplitude $\hat V_{out}$. (c) Find $|\hat V_{out}|$ and $\angle\hat V_{out}$, and hence $v_{OUT}(t)$. (d) Give the low- and high-frequency asymptotes of $|\hat V_{out}|/I_{in}$ and of the phase. (e) Evaluate for $R = 1$ kΩ, $L = 10$ mH, $I_{in} = 2$ mA at $\omega = 10^5$ rad/s.
6. **(Proof)** (a) Prove Theorem 10.1 for the first-order equation $\tau\,dv/dt + v = u$ directly, by writing $z = x + jy$. (b) Show that the theorem fails for the equation $dv/dt + jv = u$ (complex coefficient) by finding a constant complex solution for the constant input $U = 1$ and checking whether its real part solves the equation with input $\operatorname{Re}U$. (c) Adapt the proof of Theorem 10.2 to KCL.
7. **(Computation)** (a) Find the impedance $Z_{AB}$ of the network of Worked example 10.5 at $\omega = 10^4$ rad/s instead of $5000$ rad/s. Is it now inductive or capacitive? (b) A resistor $R = 100$ Ω is in series with an inductor $L = 2$ mH and a capacitor $C = 0.5$ μF that are in parallel with each other. Find the impedance and the admittance at $\omega = 10^4$ rad/s. At which frequency is the impedance infinite?
8. **(Computation)** A source $v_S = 6\cos(2000t)$ V connects through $R_1 = 1$ kΩ to node A. An inductor $L = 0.5$ H connects A to ground. A capacitor $C = 0.5$ μF connects A to node B, and $R_2 = 1$ kΩ connects B to ground. Use the node method to find $v_A(t)$ and $v_B(t)$.
9. **(Computation)** A source $10\cos(10^4t)$ V in series with $R = 100$ Ω feeds a capacitor $C = 1$ μF to ground. (a) Find the Thévenin and Norton equivalents seen across the capacitor. (b) An inductor $L = 5$ mH is connected across the capacitor. Find its voltage and current as time functions. (c) Repeat (b) for a 50 Ω resistor instead of the inductor.
10. **(Concept)** Classify each circuit as low-pass, high-pass, band-pass or band-stop by looking at very low and very high frequencies, and give the limiting values of $|H|$. (a) $R_1$ in series; output across $R_2$ in series with $C$ to ground. (b) $L$ in series; output across $R$ parallel with $C$. (c) $R$ in series; output across $L$ in series with $C$ to ground. (d) $L$ parallel with $C$ in series; output across $R$ to ground. For (c) and (d), at what frequency is the output zero?
11. **(Computation)** A signal $v_I = \cos(2\pi\times500\,t) + 0.2\cos(2\pi\times50\,000\,t)$ V (a tone plus high-frequency interference) passes through an RC low-pass with $R = 1$ kΩ and $C = 0.1$ μF. Find the steady-state output, and the ratio of interference amplitude to tone amplitude before and after the filter.
12. **(Computation)** Design a series RLC band-pass with the output across $R$, centre frequency $f_0 = 1$ kHz and half-power bandwidth $\Delta f = 100$ Hz, using $L = 100$ mH. Find $C$, $R$, $Q$ and the two half-power frequencies in hertz. What is the capacitor voltage amplitude at resonance for a 1 V input?
13. **(Derivation)** For the parallel band-pass ($R$ in series, output across $L$ parallel with $C$), show that $H = 1/(1 + jQ(\omega/\omega_0 - \omega_0/\omega))$ with $Q = \omega_0RC$, derive the half-power frequencies, and show that $\Delta\omega = 1/RC$ and $\omega_1\omega_2 = \omega_0^2$.
14. **(Proof)** For the parallel band-pass driven at resonance, compute the energy stored in the tank and use a Norton equivalent of the source and $R$ to show that $2\pi\times(\text{energy stored})/(\text{energy lost per cycle}) = \omega_0RC$. Explain why the energy lost must be computed in the Norton resistor rather than in the original series resistor.
15. **(Application)** A tuner uses $L = 200$ μH and a variable capacitor with a maximum of 365 pF. (a) What capacitance range would cover 540–1600 kHz? (b) What is the lowest frequency it can actually reach? (c) Tuned to 700 kHz with a Thévenin source resistance of 100 kΩ, what are $Q$ and the bandwidth in hertz? (d) By what factors are stations at 710 kHz and 720 kHz attenuated?
16. **(Application)** A series RLC band-pass (output across $R$) is tested with a step. The output rings with a period of 0.2 ms, and the envelope of the ringing falls by a factor $e$ in 1 ms. (a) Predict $\omega_0$, $f_0$, $Q$ and the half-power bandwidth in hertz of its frequency response. (b) If $L = 50$ mH, find $R$ and $C$. (c) About how many cycles of ringing are visible?
17. **(Proof)** For the series RLC loop let $H_R = V_r/V_i$ (band-pass) and $H_{LC} = (V_l + V_c)/V_i$ (band-stop). (a) Show that $H_R + H_{LC} = 1$ and $|H_R|^2 + |H_{LC}|^2 = 1$ at every frequency. (b) Conclude that the band-stop's $1/\sqrt2$ points are the band-pass's half-power frequencies, so its stop band has width $R/L$. (c) Evaluate both magnitudes for the loop of Worked example 10.8 at $\omega = 10^4$ rad/s and at $\omega_1 = 34\,221$ rad/s.

### Solutions

> **Solution 10.1**
>
> $|z| = \sqrt{1 + 3} = 2$. The real part is negative and the imaginary part positive, so $z$ is in the second quadrant: $\angle z = 180° - \tan^{-1}\sqrt3 = 180° - 60° = 120°$. So $z = 2\angle 120°$. For $w = -4j$: $|w| = 4$, $\angle w = -90°$.
>
> $zw$: magnitudes multiply, angles add: $8\angle 30° = 8(\cos30° + j\sin30°) = 6.928 + 4j$. Check by rectangular multiplication: $(-1 + j\sqrt3)(-4j) = 4j - 4\sqrt3j^2 = 4\sqrt3 + 4j = 6.928 + 4j$. ✓
>
> $z/w$: $(2/4)\angle(120° + 90°) = 0.5\angle 210° = 0.5\angle{-150°} = -0.433 - 0.25j$.
>
> $1/z = 0.5\angle{-120°} = -0.25 - 0.433j$, and $\bar z = -1 - j\sqrt3 = 2\angle{-120°}$.
>
> Check: $\bar z/|z|^2 = (-1 - j\sqrt3)/4 = -0.25 - 0.433j$. ✓

> **Solution 10.2**
>
> (a) Rewrite as a cosine: $\sin x = \cos(x - 90°)$, so $v = 5\cos(\omega t - 70°)$ and the complex amplitude is $5\angle{-70°}$ V $= 1.710 - 4.698j$ V.
>
> (b) $|I| = \sqrt{9 + 9} = 4.243$ mA and $\angle I = -45°$, so $i(t) = 4.243\cos(\omega t - 45°)$ mA.
>
> (c) $3\cos\omega t$ has complex amplitude 3; $4\sin\omega t = 4\cos(\omega t - 90°)$ has complex amplitude $4\angle{-90°} = -4j$. Both are at the same frequency, so the amplitudes may be added: $3 - 4j = 5\angle{-53.13°}$. Hence $3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - 53.13°)$. Check at $t = 0$: left side 3, right side $5\cos(53.13°) = 3$. ✓

> **Solution 10.3**
>
> (a) Differentiating a cosine produces a sine, so $A\cos\omega t$ leaves a term $-RCA\omega\sin\omega t$ that nothing on the right-hand side can balance; only $A = 0$ would remove it, and then the cosine terms fail. The exponential is the only function whose derivative is a constant multiple of itself, so every term of the equation is a multiple of $e^{st}$ and the equation reduces to the algebraic condition $(1 + sRC)V_p = V_i$.
>
> (b) Let $v = Bt\sin\omega_0t$ with $B = V\omega_0/2$. Then $v' = B\sin\omega_0t + B\omega_0t\cos\omega_0t$ and $v'' = 2B\omega_0\cos\omega_0t - B\omega_0^2t\sin\omega_0t$. With $LC\omega_0^2 = 1$: $LC\,v'' + v = 2B\omega_0LC\cos\omega_0t - Bt\sin\omega_0t + Bt\sin\omega_0t = (2B/\omega_0)\cos\omega_0t = V\cos\omega_0t$. ✓
>
> The response grows without bound in proportion to $t$, and the homogeneous solutions of a lossless LC circuit never decay. So there is no sinusoidal steady state at all: energy pumped in every cycle is never dissipated. The impedance method signals this by dividing by zero: $H_C = 1/(1 - \omega^2LC)$ is infinite at $\omega = \omega_0$. Any real circuit has some resistance, which caps the growth at $|V_c| = QV$.

> **Solution 10.4**
>
> $RC = 10^4\times10^{-8} = 10^{-4}$ s, so the break frequency is $1/RC = 10^4$ rad/s or $10^4/2\pi = 1592$ Hz.
>
> At 3 kHz, $\omega = 18\,850$ rad/s and $\omega RC = 1.885$. Then $|H| = 1/\sqrt{1 + 3.553} = 0.4686$ and the output amplitude is $4\times0.4686 = 1.875$ V. The phase is $-\tan^{-1}(1.885) = -62.05°$, so $v_O = 1.875\cos(2\pi\times3000\,t - 62.05°)$ V.
>
> Delay: $62.05°$ is $62.05/360 = 0.1724$ of a period, and the period is $1/3000$ s $= 333.3$ μs, so the delay is $57.46$ μs. (Equivalently $1.0830$ rad divided by $18\,850$ rad/s.)

> **Solution 10.5**
>
> (a) KCL at the top node: $i_{IN} = v_{OUT}/R + i_L$, and the inductor law gives $v_{OUT} = L\,di_L/dt$. Eliminating $v_{OUT}$: $(L/R)\,di_L/dt + i_L = i_{IN}$, a first-order equation for $i_L$ with time constant $L/R$; then $v_{OUT} = L\,di_L/dt$.
>
> (b) With impedances, the source drives $R \parallel Z_L$: $\hat V_{out} = I_{in}\dfrac{R\cdot j\omega L}{R + j\omega L}$. (The same result follows from (a): $I_l = I_{in}/(1 + j\omega L/R)$ and $\hat V_{out} = j\omega L\,I_l$.)
>
> (c) $|\hat V_{out}| = \dfrac{I_{in}\,\omega LR}{\sqrt{R^2 + \omega^2L^2}}$ and $\angle\hat V_{out} = 90° - \tan^{-1}(\omega L/R)$. So $v_{OUT}(t) = \dfrac{I_{in}\omega LR}{\sqrt{R^2 + \omega^2L^2}}\cos\big(\omega t + 90° - \tan^{-1}(\omega L/R)\big)$.
>
> (d) For $\omega \ll R/L$: $|\hat V_{out}|/I_{in} \approx \omega L$ (slope $+1$, the inductor shorts the resistor) and the phase is about $+90°$. For $\omega \gg R/L$: $|\hat V_{out}|/I_{in} \approx R$ (the inductor is open) and the phase tends to 0. The asymptotes meet at $\omega = R/L$, where the phase is $45°$.
>
> (e) $\omega L = 10^5\times0.01 = 1000$ Ω $= R$, so this is the corner: $|\hat V_{out}| = 2\times10^{-3}\times10^6/\sqrt{2\times10^6} = 1.414$ V, phase $45°$. So $v_{OUT} = 1.414\cos(10^5t + 45°)$ V. In complex form, $\hat V_{out} = 2\times10^{-3}\times1000j\times1000/(1000 + 1000j) = 2j/(1 + j) = 1 + j$ V. ✓

> **Solution 10.6**
>
> (a) Let $z = x + jy$ solve $\tau\,dz/dt + z = U$ with $U = u_r + ju_i$. Then $(\tau\,dx/dt + x) + j(\tau\,dy/dt + y) = u_r + ju_i$. Since $\tau$ is real, both brackets are real, so equating real parts gives $\tau\,dx/dt + x = u_r$: the real part solves the equation with the real part of the input.
>
> (b) For $U = 1$, try a constant $z$: $0 + jz = 1$ gives $z = 1/j = -j$. Its real part is $x = 0$. With the input $\operatorname{Re}U = 1$, the function $x = 0$ gives $dx/dt + jx = 0 \neq 1$. The theorem fails: the coefficient $j$ mixed real and imaginary parts, so they could not be separated. This is why the theorem needs real coefficients.
>
> (c) Let branch currents be $i_k = \operatorname{Re}[I_ke^{j\omega t}]$ and let $W = \sum_k \pm I_k$ for the currents at one node. KCL at every instant gives $\operatorname{Re}[We^{j\omega t}] = 0$ for all $t$. At $t = 0$, $\operatorname{Re}W = 0$; at $\omega t = \pi/2$, $\operatorname{Re}[jW] = -\operatorname{Im}W = 0$. So $W = 0$.

> **Solution 10.7**
>
> (a) At $\omega = 10^4$: $\omega CR_2 = 10^4\times10^{-6}\times200 = 2$, so the middle term is $200/(1 + 2j) = 200(1 - 2j)/5 = 40 - 80j$ Ω. $Z_L = j\times10^4\times0.01 = 100j$ Ω. Total: $Z_{AB} = 100 + 40 - 80j + 100j = 140 + 20j$ Ω $= 141.4\angle 8.13°$ Ω. The reactance is now positive, so the network is inductive: the inductor's impedance has doubled while the capacitor's has halved.
>
> (b) $Z_L = j\times10^4\times0.002 = 20j$ Ω and $Z_C = 1/(j\times10^4\times5\times10^{-7}) = -200j$ Ω. In parallel: $Z_L \parallel Z_C = (20j)(-200j)/(20j - 200j) = 4000/(-180j) = 22.22j$ Ω. So $Z = 100 + 22.22j$ Ω $= 102.4\angle 12.53°$ Ω, and $Y = 1/Z = (100 - 22.22j)/(100^2 + 22.22^2) = 9.529 - 2.118j$ mS.
>
> The parallel pair has $Z_{LC} = j\omega L/(1 - \omega^2LC)$, infinite at $\omega = 1/\sqrt{LC} = 1/\sqrt{10^{-9}} = 31\,623$ rad/s. There the pair is an open circuit, $Z$ is infinite and $Y = 0$: no current flows.

> **Solution 10.8**
>
> At $\omega = 2000$: $Z_L = 1000j$ Ω and $Z_C = 1/(j\times2000\times5\times10^{-7}) = -1000j$ Ω. In kΩ and mA: $Z_L = j$, $Z_C = -j$, $R_1 = R_2 = 1$, $V_S = 6$.
>
> KCL at A: $(V_A - 6) + V_A/j + (V_A - V_B)/(-j) = 0$. Using $1/j = -j$ and $1/(-j) = j$: $V_A - 6 - jV_A + jV_A - jV_B = 0$, so $V_A = 6 + jV_B$.
>
> KCL at B: $(V_B - V_A)/(-j) + V_B = 0$, i.e. $j(V_B - V_A) + V_B = 0$, so $V_B = jV_A/(1 + j)$.
>
> Substituting: $V_A = 6 + j^2V_A/(1 + j) = 6 - V_A/(1 + j)$, so $V_A(2 + j)/(1 + j) = 6$ and $V_A = 6(1 + j)/(2 + j) = 6(1 + j)(2 - j)/5 = 6(3 + j)/5 = 3.6 + 1.2j$ V. Then $V_B = j(3.6 + 1.2j)/(1 + j) = (-1.2 + 3.6j)(1 - j)/2 = 1.2 + 2.4j$ V.
>
> Time functions: $|V_A| = 3.795$ V at $18.43°$, $|V_B| = 2.683$ V at $63.43°$. So $v_A = 3.795\cos(2000t + 18.43°)$ V and $v_B = 2.683\cos(2000t + 63.43°)$ V.
>
> Check KCL at B with currents in mA: the capacitor current $(V_A - V_B)/(-j) = j(2.4 - 1.2j) = 1.2 + 2.4j$ equals the resistor current $V_B/1 = 1.2 + 2.4j$. ✓

> **Solution 10.9**
>
> (a) $Z_C = 1/(j\times10^4\times10^{-6}) = -100j$ Ω. Open-circuit voltage by the divider: $V_{th} = 10\times(-100j)/(100 - 100j) = -10j/(1 - j) = -10j(1 + j)/2 = 5 - 5j$ V $= 7.071\angle{-45°}$ V. With the source shorted, $Z_{th} = 100 \parallel (-100j) = -10^4j/(100 - 100j) = 50 - 50j$ Ω. Norton: $I_N = V_{th}/Z_{th} = 0.1$ A, which is also the short-circuit current $10/100$ (shorting the capacitor leaves only $R$). ✓
>
> (b) $Z_L = 50j$ Ω. $V_L = V_{th}Z_L/(Z_{th} + Z_L) = (5 - 5j)(50j)/50 = (5 - 5j)j = 5 + 5j$ V, and $I_L = V_{th}/(Z_{th} + Z_L) = (5 - 5j)/50 = 0.1 - 0.1j$ A. So $v_L = 7.071\cos(10^4t + 45°)$ V and $i_L = 0.1414\cos(10^4t - 45°)$ A. The inductor's $+50j$ cancels the $-50j$ of $Z_{th}$, so the total impedance is purely resistive (a resonance), and the current lags the voltage by exactly $90°$, as an inductor's must.
>
> (c) $V_R = (5 - 5j)\times50/(100 - 50j) = (5 - 5j)/(2 - j) = (5 - 5j)(2 + j)/5 = 3 - j$ V, so $v_R = 3.162\cos(10^4t - 18.43°)$ V.

> **Solution 10.10**
>
> (a) Low frequency: $C$ open, no current, no drop across $R_1$, output $\to V_i$, so $|H| \to 1$. High frequency: $C$ short, output is the divider $R_2/(R_1 + R_2)$. A low-pass that levels off at $R_2/(R_1 + R_2)$ instead of falling to zero (a "shelf"). Formula: $H = (1 + j\omega R_2C)/(1 + j\omega(R_1 + R_2)C)$.
>
> (b) Low frequency: $L$ short and $C$ open, so the output is $V_i$: $|H| \to 1$. High frequency: $L$ open and $C$ short: $|H| \to 0$. Low-pass (second order).
>
> (c) Low frequency: $C$ open, so the LC branch is open and the output is $V_i$. High frequency: $L$ open, again $V_i$. At $\omega_0 = 1/\sqrt{LC}$ the series pair is a short, so the output is 0. Band-stop with a notch at $\omega_0$.
>
> (d) Low frequency: $L$ shorts the parallel pair, output $V_i$. High frequency: $C$ shorts it, output $V_i$. At $\omega_0$ the parallel pair is an open circuit, so no current reaches $R$ and the output is 0. Band-stop with a notch at $\omega_0$.

> **Solution 10.11**
>
> $RC = 10^3\times10^{-7} = 10^{-4}$ s, break frequency $1/(2\pi RC) = 1592$ Hz.
>
> Tone, 500 Hz: $\omega RC = 2\pi\times500\times10^{-4} = 0.3142$, $|H| = 1/\sqrt{1.0987} = 0.9540$, phase $-17.44°$. Output: $0.954\cos(2\pi\times500\,t - 17.44°)$ V.
>
> Interference, 50 kHz: $\omega RC = 31.42$, $|H| = 1/\sqrt{988.0} = 0.03181$, phase $-88.18°$. Output amplitude $0.2\times0.03181 = 0.00636$ V: $0.00636\cos(2\pi\times50\,000\,t - 88.18°)$ V.
>
> The total output is the sum of the two time functions. The ratio of interference to tone was $0.2$ at the input and is $0.00636/0.954 = 0.00667$ at the output, an improvement by a factor of 30 (the ratio of the two values of $|H|$).

> **Solution 10.12**
>
> $C = 1/\big((2\pi f_0)^2L\big) = 1/\big((6283.2)^2\times0.1\big) = 253.3$ nF.
>
> $\Delta\omega = R/L$ and $\Delta\omega = 2\pi\Delta f = 628.3$ rad/s, so $R = 628.3\times0.1 = 62.83$ Ω. $Q = f_0/\Delta f = 10$; check $\omega_0L/R = 6283.2\times0.1/62.83 = 10$. ✓
>
> Half-power frequencies: dividing the formulas of Section 10.10 by $2\pi$, $f_{1,2} = \sqrt{(\Delta f/2)^2 + f_0^2} \pm \Delta f/2 = \sqrt{2500 + 10^6} \pm 50 = 1001.25 \pm 50$, so $f_1 = 1051.25$ Hz and $f_2 = 951.25$ Hz. Check: $f_1f_2 = 1.000\times10^6 = f_0^2$. ✓
>
> At resonance $|V_c| = QV_i = 10$ V for a 1 V input.

> **Solution 10.13**
>
> From Section 10.9, $Z_{LC} = j\omega L/(1 - \omega^2LC)$, so $H = Z_{LC}/(R + Z_{LC}) = 1/(1 + R/Z_{LC})$ and $R/Z_{LC} = R(1 - \omega^2LC)/(j\omega L) = jR(\omega C - 1/(\omega L))$.
>
> Write $\omega C = \omega_0C(\omega/\omega_0)$ and $1/(\omega L) = (1/\omega_0L)(\omega_0/\omega)$. At resonance $\omega_0C = 1/(\omega_0L)$, so with $Q = \omega_0RC = R/(\omega_0L)$, $R(\omega C - 1/\omega L) = Q(\omega/\omega_0 - \omega_0/\omega)$. Hence $H = 1/(1 + jQ(\omega/\omega_0 - \omega_0/\omega))$.
>
> Half power: $R(\omega C - 1/\omega L) = \pm 1$. Multiply by $\omega/(RC)$: $\omega^2 \mp \omega/(RC) - 1/(LC) = 0$. The positive roots are $\omega_{1,2} = \pm\dfrac{1}{2RC} + \sqrt{\dfrac{1}{4R^2C^2} + \dfrac{1}{LC}}$. Their difference is $\Delta\omega = 1/(RC)$, and their product is $\big(1/(4R^2C^2) + 1/LC\big) - 1/(4R^2C^2) = 1/LC = \omega_0^2$. Then $Q = \omega_0/\Delta\omega = \omega_0RC$, consistent with the universal form.

> **Solution 10.14**
>
> At resonance the tank is an open circuit, so the full input appears across it: $v = V_i\cos\omega_0t$. The capacitor stores $\tfrac12CV_i^2\cos^2\omega_0t$. The inductor current is $I_l = V_i/(j\omega_0L)$, so $i_L = (V_i/\omega_0L)\sin\omega_0t$ and the inductor stores $\tfrac12L(V_i/\omega_0L)^2\sin^2\omega_0t = \tfrac12CV_i^2\sin^2\omega_0t$, using $1/(\omega_0^2L) = C$. The total stored energy is constant, $\tfrac12CV_i^2$.
>
> Replace $V_i$ and the series $R$ by their Norton equivalent: a current source $V_i/R$ in parallel with $R$. The tank sees the same terminal behaviour, and its voltage $V_i\cos\omega_0t$ appears across the Norton resistor, which dissipates average power $V_i^2/(2R)$, or $V_i^2/(2R)\times2\pi/\omega_0$ per cycle. So $2\pi\times\tfrac12CV_i^2\big/\big(\pi V_i^2/(R\omega_0)\big) = \omega_0RC = Q$. ✓
>
> Why not the original $R$? At resonance no current flows into the tank, so the series resistor dissipates nothing, and an ideal voltage source supplies nothing: the formula would give an infinite $Q$. The Norton resistor represents the damping that the source network applies to the tank's own oscillation: if the tank rings freely with the source set to zero, it discharges through $R$ connected directly across it, which is exactly the Norton picture. Thévenin and Norton equivalents agree on terminal voltages and currents, not on power dissipated inside the source network.

> **Solution 10.15**
>
> (a) $C = 1/\big((2\pi f)^2L\big)$: at 540 kHz, $C = 434.3$ pF; at 1600 kHz, $C = 49.47$ pF. So the range would be about 49 to 434 pF.
>
> (b) The maximum 365 pF gives $f = 1/(2\pi\sqrt{2\times10^{-4}\times3.65\times10^{-10}}) = 1/(2\pi\times2.702\times10^{-7}) = 589.1$ kHz. Stations between 540 and 589 kHz cannot be reached: this inductor is too small for this capacitor (compare Worked example 10.10, where 240 μH just reaches 540 kHz).
>
> (c) At 700 kHz, $C = 258.5$ pF. $Q = \omega_0RC = 2\pi\times7\times10^5\times10^5\times2.585\times10^{-10} = 113.7$, and $\Delta f = 1/(2\pi RC) = 6.16$ kHz (check: $700/113.7 = 6.16$).
>
> (d) At 710 kHz: $Q(710/700 - 700/710) = 113.7\times0.028370 = 3.225$, so $|H| = 1/\sqrt{1 + 3.225^2} = 0.296$. At 720 kHz: $113.7\times0.05635 = 6.406$, so $|H| = 0.154$. The adjacent station is cut to about 30% in amplitude (9% in power).

> **Solution 10.16**
>
> (a) Ringing frequency $\omega_d = 2\pi/(0.2\times10^{-3}) = 31\,416$ rad/s; decay rate $\alpha = 1/(1\text{ ms}) = 1000$ s⁻¹. Since $\omega_d^2 = \omega_0^2 - \alpha^2$, $\omega_0 = \sqrt{31\,416^2 + 1000^2} = 31\,432$ rad/s and $f_0 = 5002.5$ Hz. $Q = \omega_0/2\alpha = 15.72$. The half-power bandwidth is $\Delta\omega = 2\alpha = 2000$ rad/s, so $\Delta f = 318.3$ Hz.
>
> (b) $R = 2\alpha L = 2\times1000\times0.05 = 100$ Ω, and $C = 1/(\omega_0^2L) = 1/(9.880\times10^8\times0.05) = 20.24$ nF.
>
> (c) The ringing lasts roughly $Q \approx 16$ cycles (about 3 ms). Check against the decay: in 3 ms the envelope falls by $e^{-3} = 0.05$, to 5% of its start.

> **Solution 10.17**
>
> (a) With $D = 1 - \omega^2LC + j\omega RC$, $H_R = j\omega RC/D$ and $H_{LC} = (1 - \omega^2LC)/D$. Their sum is $D/D = 1$ (this is KVL: $V_r + V_l + V_c = V_i$). Also $|H_R|^2 + |H_{LC}|^2 = \big((\omega RC)^2 + (1 - \omega^2LC)^2\big)/|D|^2 = 1$, because $|D|^2$ is exactly that sum of squares.
>
> (b) $|H_{LC}| = 1/\sqrt2$ exactly when $|H_R|^2 = 1 - 1/2$, i.e. $|H_R| = 1/\sqrt2$. So the band-stop edges are $\omega_1$ and $\omega_2$ of the band-pass, and the stop band has width $\omega_1 - \omega_2 = R/L$.
>
> (c) At $\omega = 10^4$: $\omega^2LC = 0.1$, $\omega RC = 0.05$, so $|D| = \sqrt{0.81 + 0.0025} = 0.9014$, $|H_R| = 0.05/0.9014 = 0.0555$ and $|H_{LC}| = 0.9/0.9014 = 0.9985$. Check: $0.0555^2 + 0.9985^2 = 1.000$. ✓ At $\omega_1 = 34\,221$ rad/s both magnitudes are $0.7071$. The stop band runs from 29 221 to 34 221 rad/s, width $5000 = R/L$.

## 10.14 Summary

The sinusoidal steady state is what a linear circuit with losses settles into when driven by a sinusoid: every voltage and current becomes a sinusoid at the drive frequency, differing from the input only in amplitude and phase. The usual differential-equation method finds it but needs a page of trigonometry. The course's sneaky path replaces the cosine drive by the complex exponential $V_ie^{j\omega t}$, which survives differentiation unchanged, solves for the complex amplitude $V_p$ by algebra, and takes the real part; Theorem 10.1 guarantees that this is legitimate for circuits with real coefficients. All the steady-state information is in $V_p$: its magnitude is the output amplitude and its angle the phase.

The impedance model goes one step further. Under exponential drive each element obeys a generalized Ohm's law $V = ZI$ with $Z_R = R$, $Z_L = j\omega L$ and $Z_C = 1/(j\omega C)$, and Kirchhoff's laws hold for complex amplitudes. So every resistive technique (dividers, series-parallel reduction, the node method, Thévenin and Norton, superposition one frequency at a time) works unchanged with complex arithmetic. The ratio $H(j\omega) = V_o/V_i$ is the transfer function, and its magnitude and phase plotted against $\omega$ are the frequency response. Capacitors are open at DC and short at high frequency, inductors the reverse, and that rule lets you sketch any filter by inspection.

Filters shape the frequency response: RC and RL circuits give first-order low-pass and high-pass filters with break frequency $1/RC$ or $R/L$; the series RLC loop gives a band-pass across $R$, a low-pass across $C$, a high-pass across $L$ and a band-stop across $L$ and $C$. At resonance, $\omega_0 = 1/\sqrt{LC}$, the reactances cancel. The bandwidth between half-power frequencies defines the quality factor $Q = \omega_0/\Delta\omega$, which equals $\omega_0L/R$ for the series circuit, $\omega_0RC$ for the parallel circuit, and $2\pi$ times stored energy over energy lost per cycle for both. A tuned radio front end is a parallel LC band-pass whose capacitor slides $\omega_0$ across the AM band. Finally, the denominator of the transfer function is the characteristic polynomial, so the frequency view and the time view are two readings of one expression: bandwidth $2\alpha$ goes with decay rate $\alpha$, and a sharp filter rings for about $Q$ cycles.

- $A\cos(\omega t + \phi) = \operatorname{Re}[Ae^{j\phi}e^{j\omega t}]$; the complex amplitude $Ae^{j\phi}$ carries amplitude and phase.
- Impedances: $Z_R = R$, $Z_L = j\omega L$, $Z_C = 1/(j\omega C)$; admittance $Y = 1/Z$.
- In steady state, $v_O = |H(j\omega)|V_i\cos(\omega t + \angle H(j\omega))$.
- RC low-pass $H = 1/(1 + j\omega RC)$: $|H| = 1/\sqrt2$ and phase $-45°$ at $\omega = 1/RC$; slope $-1$ (−20 dB per decade) above it.
- Superpose different frequencies in the time domain, never by adding their complex amplitudes.
- Series band-pass: $H_R = 1/(1 + jQ(\omega/\omega_0 - \omega_0/\omega))$, $\Delta\omega = R/L = 2\alpha$, $Q = \omega_0L/R$, $\omega_1\omega_2 = \omega_0^2$, $|V_c| = |V_l| = QV_i$ at resonance.
- Parallel band-pass: same form with $Q = \omega_0RC$; larger $R$ means sharper.
- The denominator of $H(s)$ is the characteristic polynomial: narrow bandwidth means long ringing.

## Sources

- Anant Agarwal and Jeffrey Lang, *6.002 Circuits and Electronics*, Spring 2007, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 16 transcript and slides, "Sinusoidal Steady State": the amplifier-with-gate-capacitance motivation, the Fourier and steady-state arguments, the four-step method and the failed trial solutions, the sneaky approach with exponential drive, $s = j\omega$, the real-part (inverse superposition) argument, the complex amplitude, the homogeneous solution and the magnitude and phase plots.
- Lecture 17 transcript and slides, "The Impedance Model": the review diagram of the usual and sneaky paths, the transfer function, break frequency and log-log plot, the voltage-divider observation, the impedances of R, L and C, the complex-amplitude notation, the RC and series RLC examples, the characteristic equation by inspection, and the band-pass sketch.
- Lecture 18 transcript and slides, "Filters": the applications of filters, impedance combination examples, the frequency dependence of impedances, low-pass, high-pass, band-pass and band-stop circuits, resonance, the AM receiver and station spacing, selectivity, the definition of $Q$, the half-power derivation and the energy definition of $Q$.
- Demo 13 (first-order sinusoidal steady state), Demo 20 (RC low-pass and high-pass transfer functions), Demo 22 (RLC band-pass transfer function) and Demo 27 (parallel LC radio): demonstration notes, including the RC values of Worked example 10.3 and the 365 pF tuning capacitor of Worked example 10.10.
- Homework 10 (Spring 2007), Problem 10.2 (a first-order network driven in steady state by a sinusoidal current): Exercise 5 is adapted from it, with an author-chosen network because the original figure is not reproduced.
- Lab 3, "Second-Order Networks": the sinusoidal-response measurements, the half-power measurement of $Q$, the generator resistance, the parasitic models of real inductors and capacitors, and the music experiment (Sections 10.9, 10.10 and Worked example 10.11).
- Chapters 2, 3, 7, 8 and 9 of this book: the node method, Thévenin and Norton equivalents, the RC circuit, the LC circuit, and the series RLC circuit with $\alpha$, $\omega_0$ and $Q$.
- Supplementary (beyond the course): the uniqueness argument for Euler's relation, the decibel conventions, the notch-filter and superheterodyne remarks, the analysis of tuning-range limitations in Worked example 10.10, the energy derivation of $Q$ for the parallel circuit in Exercise 14, and all numerical values not attributed to course materials are the author's.
