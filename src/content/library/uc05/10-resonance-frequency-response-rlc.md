## 10.1 The right push at the right time

A child on a swing does not need a strong shove. A small push, repeated once per swing and timed to the motion, soon sends the swing very high. The same small push repeated at some other rhythm does almost nothing: it fights the motion half the time and the swing barely moves. Bridges, buildings, guitar bodies, radio tuners and the suspension of a car all share this behaviour. A system has a rhythm of its own, and a driver whose rhythm matches it gets a response far out of proportion to its size.

Engineers need the exact version of that statement. How large does the response get, and does it grow forever or settle at a finite size? Which driving frequency gives the largest response, and is it exactly the system's own frequency or only close to it? If the damper is made stronger, does the peak shrink, shift or disappear? And does the answer depend on *how* the system is pushed: by a force on the mass, by moving the far end of the spring, by moving the far end of the damper?

This chapter answers those questions with tools you already own. Chapter 8 gave us the exponential response formula (ERF), complex replacement and the gain and phase lag of a sinusoidally driven second-order system. Chapter 7 gave us the damped oscillator and its natural frequency. We now use them to study *resonance* (Sessions 18 and 19 of 18.03SC) and then to show, in Session 20, that electrical circuits are the same mathematics with different names.

The plan:

- Section 10.2 treats pure resonance: the ERF fails because the input is a mode of the system, and the resonant response formula takes over.
- Section 10.3 studies the undamped amplitude response and how a nearly resonant push produces beats.
- Section 10.4 adds damping and finds the *practical resonance* frequency exactly.
- Section 10.5 asks how to choose the spring constant to get the largest response.
- Sections 10.6 and 10.7 study two different ways of driving the same machine: through the spring and through the dashpot. The answers are strikingly different.
- Sections 10.8 to 10.10 move to RLC circuits, complex impedance and phasors.
- Section 10.11 introduces the damping ratio and uses it for design questions such as radio tuning.

> **Key idea: what the whole chapter rests on**
>
> For $p(D)x = B\cos\omega t$ with $p(s) = ms^2 + bs + k$, the response is controlled by one complex number, $p(i\omega) = (k - m\omega^2) + ib\omega$. Resonance is what happens when that number is zero (pure resonance) or as small as it can get (practical resonance). Everything else in this chapter is a way of asking where $|p(i\omega)|$ is smallest.

## 10.2 Pure resonance and the resonant response formula

### The problem

Chapter 8 proved the ERF: a solution of $p(D)x = Be^{at}$ is $x_p = Be^{at}/p(a)$ *provided* $p(a) \neq 0$. When $p(a) = 0$ the exponential $e^{at}$ is a solution of the homogeneous equation $p(D)x = 0$, so it cannot also produce a nonzero right-hand side. For a sinusoidal input $B\cos\omega t$ we use $a = i\omega$, and the bad case $p(i\omega) = 0$ means that $i\omega$ is a root of the characteristic polynomial. Sinusoids that fit the system perfectly are exactly the case we most need to understand.

### The resonant response formula

Chapter 8 (Theorem 8.8) proved the general statement. We use the first nontrivial case, which the course calls the **Resonant Response Formula** (RRF).

> **Theorem 10.1 (resonant response formula).** Let $p(s)$ be the characteristic polynomial of $p(D)x = Be^{at}$. If $p(a) = 0$ and $p'(a) \neq 0$, then a particular solution is
>
> $x_p = \dfrac{B\,t\,e^{at}}{p'(a)}$ .

Here $p'(s)$ is the derivative of the *polynomial* with respect to $s$, evaluated at $s = a$; it is a number, not a function of time. The condition $p'(a) \neq 0$ says that $a$ is a *simple* root of $p$.

The proof is the identity $p(D)\bigl(te^{at}\bigr) = p'(a)e^{at}$, valid whenever $p(a) = 0$ (Chapter 8, Section 8.9, obtained by differentiating $p(D)e^{st} = p(s)e^{st}$ with respect to $s$). Divide by $p'(a)$ and multiply by $B$.

A quick check of the identity for $p(s) = s^2 + 4$ and $a = 2i$: $p'(2i) = 4i$. Compute $D^2(te^{2it}) + 4te^{2it}$: the first derivative is $e^{2it} + 2ite^{2it}$ and the second is $2ie^{2it} + 2ie^{2it} - 4te^{2it} = 4ie^{2it} - 4te^{2it}$. Adding $4te^{2it}$ leaves $4ie^{2it} = p'(2i)e^{2it}$ ✓.

### The standard procedure for a resonant sinusoid

The method is the one of Chapter 8 with one change: replace $p(a)$ by $p'(a)$ and multiply by $t$.

1. Replace the real input by a complex one: $B\cos\omega t = \operatorname{Re}\bigl(Be^{i\omega t}\bigr)$.
2. Find $p(s)$ and test $p(i\omega)$. If it is nonzero, use the ERF. If it is zero, compute $p'(i\omega)$.
3. If $p'(i\omega) \neq 0$ use the RRF: $z_p = Bte^{i\omega t}/p'(i\omega)$.
4. Take the real part to get $x_p = \operatorname{Re}z_p$.

> **Worked example 10.1: the course's model case**
>
> Find a particular solution of $x'' + 4x = 2\cos 2t$.
>
> Complex replacement: $z'' + 4z = 2e^{2it}$ with $x = \operatorname{Re}z$. Here $p(s) = s^2 + 4$ and $a = 2i$, so $p(2i) = -4 + 4 = 0$ and the ERF fails. But $p'(s) = 2s$ gives $p'(2i) = 4i \neq 0$, so the RRF gives
>
> $z_p = \dfrac{2te^{2it}}{4i} = \dfrac{t}{2i}(\cos 2t + i\sin 2t) = -\dfrac{it}{2}\cos 2t + \dfrac{t}{2}\sin 2t$,
>
> using $1/i = -i$. The real part is $x_p = \tfrac12 t\sin 2t$.
>
> Check by differentiating: $x_p' = \tfrac12\sin 2t + t\cos 2t$ and $x_p'' = \cos 2t + \cos 2t - 2t\sin 2t = 2\cos 2t - 2t\sin 2t$. Then $x_p'' + 4x_p = 2\cos 2t - 2t\sin 2t + 2t\sin 2t = 2\cos 2t$ ✓.

> **Worked example 10.2: a third-order equation**
>
> Find a particular solution of $x''' + x' = 2\cos t$ (the course's extra problem for this session).
>
> The complex equation is $z''' + z' = 2e^{it}$ with $p(s) = s^3 + s$. Then $p(i) = i^3 + i = -i + i = 0$, so we are resonant. Next $p'(s) = 3s^2 + 1$ and $p'(i) = -3 + 1 = -2 \neq 0$. The RRF gives $z_p = \dfrac{2te^{it}}{-2} = -te^{it}$, so $x_p = \operatorname{Re}z_p = -t\cos t$.
>
> Check: $x_p' = -\cos t + t\sin t$, $x_p'' = \sin t + \sin t + t\cos t = 2\sin t + t\cos t$, $x_p''' = 2\cos t + \cos t - t\sin t = 3\cos t - t\sin t$. So $x_p''' + x_p' = 3\cos t - t\sin t - \cos t + t\sin t = 2\cos t$ ✓.
>
> Resonance is not special to second-order equations. Any $p(D)$ with a root $\pm i\omega$ is resonant for a sinusoid of that frequency.

### Reading the answer: what the factor $t$ does

In the two examples the solution is a sinusoid multiplied by $t$. It oscillates at the driving frequency but its amplitude grows linearly forever. It is *not periodic*. Compare with the non-resonant case of Chapter 8, where the particular solution is a sinusoid of constant amplitude. The phase of the output is set by the complex number $p'(a)$ that the RRF divides by. In Worked example 10.1, $p'(2i) = 4i$ is purely imaginary, and dividing by $i$ shifts the phase by a quarter cycle: the cosine input became a sine output. In Worked example 10.2, $p'(i) = -2$ is real and negative, so the output $-t\cos t$ is a cosine again, shifted by half a cycle. Pure resonance does not always turn a cosine into a sine.

### Undamped forced oscillator at its natural frequency

The most important resonant equation is the frictionless spring-mass system pushed at its natural frequency $\omega_0 = \sqrt{k/m}$. In the course's notation, divide the equation by $m$ and write $F_0 = B/m$:

$$
x'' + \omega_0^2 x = F_0\cos\omega t .
$$

The steps are the same each time: complex replacement $z'' + \omega_0^2 z = F_0e^{i\omega t}$; characteristic polynomial $p(s) = s^2 + \omega_0^2$, so $p(i\omega) = \omega_0^2 - \omega^2$ and $p'(s) = 2s$. Then

$$
x_p = \begin{cases}
\dfrac{F_0}{\omega_0^2 - \omega^2}\cos\omega t & \text{if } \omega \neq \omega_0 ,\\[2ex]
\dfrac{F_0}{2\omega_0}\,t\sin\omega_0 t & \text{if } \omega = \omega_0 \ \text{(pure resonance)} .
\end{cases} \tag{10.1}
$$

In the second case $p'(i\omega_0) = 2i\omega_0$ and $z_p = F_0te^{i\omega_0t}/(2i\omega_0)$, whose real part is $\dfrac{F_0}{2\omega_0}t\sin\omega_0t$. Chapter 8 verified this by direct differentiation. The course calls the case $\omega = \omega_0$ **pure resonance** "like a swing", and calls $\omega_0$ the *natural* or *resonant* frequency of the system.

Two general solutions of $x'' + \omega_0^2x = F_0\cos\omega_0 t$ are worth seeing side by side. With arbitrary constants $x = \dfrac{F_0}{2\omega_0}t\sin\omega_0t + c_1\cos\omega_0t + c_2\sin\omega_0t$; for a system released from rest ($x(0) = 0$, $x'(0) = 0$) we get $c_1 = c_2 = 0$ because $x_p(0) = 0$ and $x_p'(0) = \dfrac{F_0}{2\omega_0}\bigl(\sin 0 + 0\bigr) = 0$. Therefore the rest-start solution is *exactly* $x_p$.

> **Worked example 10.3: reading $m$, $b$ and $k$ from a resonant response (Unit 2 Exam, Question 5)**
>
> Suppose $\tfrac12t\sin 2t$ is a solution of $mx'' + bx' + kx = 4\cos 2t$. (a) Write down a solution of $mx'' + bx' + kx = 4\cos(2t - 1)$. (b) Write down a solution of $mx'' + bx' + kx = 8\cos 2t$. (c) Determine $m$, $b$ and $k$.
>
> (a) The new input is the old one delayed: $4\cos(2t - 1) = 4\cos\bigl(2(t - \tfrac12)\bigr) = q(t - \tfrac12)$ where $q(t) = 4\cos 2t$. The equation has constant coefficients, so delaying the input delays the solution by the same time (time invariance): $x = \tfrac12\bigl(t - \tfrac12\bigr)\sin\bigl(2t - 1\bigr)$.
>
> (b) The input has doubled. By linearity the solution doubles: $x = t\sin 2t$.
>
> (c) A solution that grows like $t\sin 2t$ means the system is resonant at $\omega = 2$, so $\pm 2i$ are roots of $p(s) = ms^2 + bs + k$. Hence $p(s) = m(s - 2i)(s + 2i) = m(s^2 + 4)$, giving $b = 0$ and $k = 4m$. Now use the RRF: $p'(s) = 2ms$, $p'(2i) = 4mi$, so $z_p = \dfrac{4te^{2it}}{4mi} = \dfrac{t}{mi}e^{2it}$ and $x_p = \dfrac{t}{m}\sin 2t$. This must equal $\tfrac12t\sin 2t$, so $m = 2$, $b = 0$, $k = 8$. (Check with the formula (10.1): $F_0 = 4/2 = 2$ and $\omega_0 = 2$, so $x_p = \dfrac{2}{4}t\sin 2t$ ✓.)
>
> If the first step ("grows like $t\sin 2t$, so $\pm 2i$ are roots") feels like a leap, substitute directly instead. With $x = \tfrac12t\sin 2t$ we have $x' = \tfrac12\sin 2t + t\cos 2t$ and $x'' = 2\cos 2t - 2t\sin 2t$, so
>
> $mx'' + bx' + kx = 2m\cos 2t + \tfrac b2\sin 2t + bt\cos 2t + \bigl(\tfrac k2 - 2m\bigr)t\sin 2t$.
>
> For this to equal $4\cos 2t$ for every $t$, the coefficients of $\cos 2t$, $\sin 2t$, $t\cos 2t$ and $t\sin 2t$ must match: $2m = 4$, $b = 0$ and $k = 4m$. So again $m = 2$, $b = 0$, $k = 8$.
>
> The other answers in (a) and (b) are not unique, because any homogeneous solution $c_1\cos 2t + c_2\sin 2t$ can be added, but they are the natural ones.

### Why a damped system never resonates with a sinusoid

Suppose $p(s) = ms^2 + bs + k$ with $b > 0$. Then $p(i\omega) = (k - m\omega^2) + ib\omega$ has imaginary part $b\omega \neq 0$ for $\omega \neq 0$, so $p(i\omega)$ is never zero. In words: a sinusoid $e^{i\omega t}$ is never a mode of a damped system, because every mode decays. Sinusoidal *pure* resonance needs $b = 0$ exactly. This is why the course calls the undamped system "an idealized case which can be considered as the limit of very light damping": in the lightly damped case the amplitude is finite but can be large, and the biggest possible amplitude is called *practical resonance* (Section 10.4).

> **Warning: the model has a limit**
>
> Linear growth $t\sin\omega_0t$ never stops in the mathematics. A real spring stiffens or breaks, a real bridge deck cracks, a real swing hits the ceiling. The equation $mx'' + kx = F_0\cos\omega_0t$ is an excellent model for the *early* growth and a poor one for large amplitudes. Friction, which the model leaves out, is what saves many real structures.

## 10.3 Undamped amplitude response and beats

### The amplitude as a function of the driving frequency

In (10.1) the non-resonant response is $A\cos\omega t$ with a signed coefficient. Its *size* is

$$
A(\omega) = \frac{F_0}{|\omega_0^2 - \omega^2|} . \tag{10.2}
$$

The course plots this beside the time response and warns about the difference between the two plots: the left plot of a resonance is output against *time* for one fixed input frequency, while the right plot is output *amplitude* against *input frequency*. Units differ and meanings differ. For (10.2) the graph is like the damped amplitude response of the next sections, "except the peak is infinitely high". As $\omega$ approaches $\omega_0$ from either side the amplitude increases without bound.

For $\omega = 0$ (a constant push) the amplitude is $F_0/\omega_0^2 = F_0m/k = B/k$, the static deflection. The amplitude starts at $B/k$ at $\omega = 0$, increases without bound as $\omega \to \omega_0$, and then decreases towards 0 as $\omega \to \infty$: a very fast push averages out.

### Reconciling the two cases: the response starting from rest

The solution (10.1) seems to be two unrelated formulas: a constant-amplitude cosine for $\omega \neq \omega_0$ and a growing $t\sin\omega_0t$ for $\omega = \omega_0$. Chapter 8 explained that they are connected through a limit, and we use that connection now to see what a *nearly* resonant push does.

Release the oscillator from rest: $x(0) = 0$, $x'(0) = 0$. For $\omega \neq \omega_0$ the general solution is $x = c_1\cos\omega_0t + c_2\sin\omega_0t + \dfrac{F_0}{\omega_0^2 - \omega^2}\cos\omega t$. The condition $x(0) = 0$ gives $c_1 = -\dfrac{F_0}{\omega_0^2 - \omega^2}$, and $x'(0) = 0$ gives $c_2\omega_0 = 0$, so $c_2 = 0$. Therefore

$$
x(t) = \frac{F_0}{\omega_0^2 - \omega^2}\bigl(\cos\omega t - \cos\omega_0t\bigr) . \tag{10.3}
$$

Use the identity $\cos u - \cos v = -2\sin\dfrac{u + v}{2}\sin\dfrac{u - v}{2}$ with $u = \omega t$ and $v = \omega_0 t$:

$$
x(t) = \frac{2F_0}{\omega_0^2 - \omega^2}\,\sin\!\Bigl(\frac{\omega_0 - \omega}{2}\,t\Bigr)\,\sin\!\Bigl(\frac{\omega_0 + \omega}{2}\,t\Bigr) . \tag{10.4}
$$

(The sign is positive because $-\sin\frac{\omega - \omega_0}{2}t = \sin\frac{\omega_0 - \omega}{2}t$.) The second sine oscillates quickly, at the *average* frequency $(\omega_0 + \omega)/2$. The first sine oscillates slowly, at half the *difference* frequency, and acts as a slowly varying amplitude: the *envelope* $\dfrac{2F_0}{\omega_0^2 - \omega^2}\sin\dfrac{\omega_0 - \omega}{2}t$. This pattern of swelling and fading is called **beats**. Musicians hear it when two strings are almost, but not exactly, in tune.

> **Worked example 10.4: beats near resonance**
>
> Take $\omega_0 = 2$, $F_0 = 1$ and $\omega = 1.8$. Then $\omega_0^2 - \omega^2 = 4 - 3.24 = 0.76$, so the envelope amplitude is $2/0.76 = 2.6316$. The fast oscillation has frequency $(2 + 1.8)/2 = 1.9$ and the envelope has angular frequency $(2 - 1.8)/2 = 0.1$, so it first reaches its maximum when $0.1t = \pi/2$, that is at $t = 15.708$, and drops back to zero at $t = 10\pi = 31.416$. The beat period of the envelope is $2\pi/0.1 = 62.83$ for a full sine, but the *amplitude pattern* repeats every $\pi/0.1 = 31.42$ time units.
>
> Compare with exact resonance, $x = \tfrac14t\sin 2t$, whose envelope is $\tfrac14t$. For small $t$ the beat envelope is $2.6316\sin 0.1t \approx 0.2632t$, close to $0.25t$: *at first, a nearly resonant push behaves like an exactly resonant one*. At $t = 15.708$ the resonant envelope has reached $3.93$ and keeps growing, while the nearly resonant response has peaked at $2.63$ and begins to shrink. The reason is that the driver and the oscillator slowly drift out of step. Once they are half a beat apart the driver starts taking back the energy it supplied.
>
> Limit: let $\omega \to \omega_0$ in (10.3). The numerator $\cos\omega t - \cos\omega_0 t$ and the denominator $\omega_0^2 - \omega^2$ both tend to zero; by L'Hôpital's rule in $\omega$ the quotient tends to $\dfrac{-t\sin\omega_0t}{-2\omega_0}$, giving $\dfrac{F_0}{2\omega_0}t\sin\omega_0t$, the pure-resonance solution. The beat period grows without bound as $\omega \to \omega_0$, and in the limit there is only one "beat" that never ends.

*Beyond the course:* the course reconciles the resonant and non-resonant solutions in a lecture clip; the product-to-sum form (10.4) and the numbers of Worked example 10.4 are the author's illustration.

<!-- visual:f10-1 -->

The figure shows the rest-start response for $\omega_0 = 2$ over the time range $0 \le t \le 32$. The thick curve is the beat response for $\omega = 1.8$: it swells to about 2.63, fades to zero near $t = 31.4$, and so on. The straight dashed lines $\pm t/4$ are the envelope of exact resonance. Look at the early part of the plot: the two envelopes are nearly the same. Notice where the beat curve turns away from the resonant line, and notice that the beat curve never exceeds its own envelope $2.63$.

## 10.4 Frequency response of a damped system and practical resonance

### The problem

With damping, a sinusoidal push gives a *finite* steady-state response. We want to know which driving frequency makes it largest. Chapter 8 already gave the steady-state solution of

$$
mx'' + bx' + kx = B\cos\omega t \tag{10.5}
$$

as $x_p = gB\cos(\omega t - \varphi)$, with

$$
g(\omega) = \frac{1}{\sqrt{(k - m\omega^2)^2 + b^2\omega^2}} , \qquad \varphi(\omega) = \operatorname{Arg}p(i\omega) = \tan^{-1}\frac{b\omega}{k - m\omega^2} . \tag{10.6}
$$

The **gain** $g$ (also called the amplitude response) is the ratio of response amplitude to $B$, and the **phase lag** $\varphi$ says how far behind the push the response is. The angle must be taken in the quadrant of the point $(k - m\omega^2,\ b\omega)$. Together, $g(\omega)$ and $\varphi(\omega)$ are the **frequency response** of the system: *the whole story of the steady-state response to sinusoidal inputs is encoded in these two functions of $\omega$*. The time lag is $\varphi/\omega$.

If $g$ has a peak at some frequency $\omega_r > 0$, we call $\omega_r$ the **practical resonance frequency** (or resonant frequency for short). For an undamped system the peak is infinite and the course calls it pure resonance; for a damped system the peak is finite.

### Finding the peak

The gain is largest where the expression under the square root is smallest. So we minimise

$$
f(\omega) = (k - m\omega^2)^2 + b^2\omega^2 = |p(i\omega)|^2 .
$$

The course sets $f'(\omega) = 0$:

$$
f'(\omega) = -4m\omega(k - m\omega^2) + 2b^2\omega = 2\omega\bigl(-2mk + 2m^2\omega^2 + b^2\bigr) .
$$

So either $\omega = 0$ or $m^2\omega^2 = mk - b^2/2$. If $mk - b^2/2 > 0$ there is a positive solution

$$
\omega_r = \sqrt{\frac{k}{m} - \frac{b^2}{2m^2}} . \tag{10.7}
$$

If $mk - b^2/2 \le 0$ the only critical point is $\omega = 0$ and there is no practical resonance.

The calculus above finds critical points but does not by itself say which is a minimum. A cleaner argument uses the substitution $u = \omega^2 \ge 0$. Expand:

$$
f = m^2u^2 + (b^2 - 2mk)u + k^2 .
$$

This is an ordinary upward-opening parabola in $u$ with vertex at $u^\ast = \dfrac{2mk - b^2}{2m^2}$. If $u^\ast > 0$ (that is, $b^2 < 2mk$), the minimum over $u \ge 0$ is at the vertex, which is $\omega_r^2 = u^\ast = \dfrac{k}{m} - \dfrac{b^2}{2m^2}$ ✓. If $u^\ast \le 0$ (that is, $b^2 \ge 2mk$), then $f$ is increasing for all $u \ge 0$, so the gain is largest at $\omega = 0$ and decreases for ever: *no peak*.

> **Theorem 10.2 (practical resonance for a force-driven oscillator).** For $mx'' + bx' + kx = B\cos\omega t$ with $m, b, k > 0$:
>
> (a) If $b^2 < 2mk$, the gain has a unique peak at $\omega_r = \sqrt{k/m - b^2/(2m^2)}$, with maximum value $g_{\max} = \dfrac{1}{b\sqrt{k/m - b^2/(4m^2)}}$, and $\omega_r < \omega_0 = \sqrt{k/m}$.
>
> (b) If $b^2 \ge 2mk$, the gain decreases for all $\omega \ge 0$ and there is no practical resonance.

*Proof of the maximum value.* At $\omega_r$, $k - m\omega_r^2 = k - k + \dfrac{b^2}{2m} = \dfrac{b^2}{2m}$. Hence $f(\omega_r) = \dfrac{b^4}{4m^2} + b^2\Bigl(\dfrac{k}{m} - \dfrac{b^2}{2m^2}\Bigr) = b^2\Bigl(\dfrac{k}{m} - \dfrac{b^2}{4m^2}\Bigr)$, and $g_{\max} = 1/\sqrt{f(\omega_r)}$. ∎

Three facts to remember from (a). The practical resonance frequency is *below* the natural frequency $\omega_0 = \sqrt{k/m}$ and moves up towards $\omega_0$ as $b \to 0$. The peak height is about $1/(b\omega_0)$ for small $b$, so halving the damping roughly doubles the peak. And when the damping is strong enough ($b^2 \ge 2mk$) the peak vanishes altogether (the course's Figure 1b, "large $b$, no resonance").

A note on thresholds. The *critical damping* of Chapter 7 is $b_c = 2\sqrt{mk}$, where the free motion stops oscillating. The practical-resonance threshold $b = \sqrt{2mk}$ is smaller than $b_c$: $\sqrt{2mk} = b_c/\sqrt2 \approx 0.707\,b_c$. So there is a window $0.707\,b_c \le b < b_c$ of damping where the free motion still oscillates (underdamped) but the forced gain has no peak. The two phenomena are different, and the threshold for the peak is $\sqrt{2mk}$, not $\sqrt{4mk}$.

> **Worked example 10.5: three dampings (the course's problem-solving video)**
>
> Take $x'' + bx' + 4x = F_0\cos\omega t$ ($m = 1$, $k = 4$, $\omega_0 = 2$) with $b = 0$, $b = 1$ and $b = 6$.
>
> $b = 0$: $g = 1/|4 - \omega^2|$, infinite at $\omega = 2$; value $1/4$ at $\omega = 0$.
>
> $b = 1$: $b^2 = 1 < 2mk = 8$, so there is a peak at $\omega_r = \sqrt{4 - 1/2} = \sqrt{7/2} = 1.8708$, just below 2. At the peak $g_{\max} = \dfrac{1}{1\cdot\sqrt{4 - 1/4}} = \dfrac{1}{\sqrt{3.75}} = 0.5164$. At the natural frequency itself $g(2) = 1/|p(2i)| = 1/(1\cdot 2) = 0.5$, slightly lower. At $\omega = 0$, $g = 0.25$.
>
> $b = 6$: $b^2 = 36 > 8$, so no peak. $g(\omega) = 1/\sqrt{(4 - \omega^2)^2 + 36\omega^2}$ starts at $0.25$ and decreases to $0$.
>
> Adding damping removed the infinite spike, kept a finite peak (still about double the static value), and finally removed the peak entirely.

> **Worked example 10.6: a design problem with numbers (adapted from Problem Set 4, Part I)**
>
> A driven spring-mass-dashpot system has $m = 1$, $b = 6$, $k = 45$ and force amplitude $F_0 = 50$, so $x'' + 6x' + 45x = 50\cos\omega t$. The amplitude of the steady response is
>
> $A(\omega) = \dfrac{50}{\sqrt{(45 - \omega^2)^2 + 36\omega^2}}$ .
>
> The threshold is $\sqrt{2mk} = \sqrt{90} = 9.487$ and $b = 6$ is below it, so practical resonance exists, at $\omega_r = \sqrt{45 - 36/2} = \sqrt{27} = 5.196$ rad/s. At the peak, $k - m\omega_r^2 = 18$ and $|p| = \sqrt{18^2 + 36\cdot 27} = \sqrt{324 + 972} = 36$, so $A_{\max} = 50/36 = 1.3889$. Compare with the static deflection $50/45 = 1.1111$ and with the value at the natural frequency $\omega_0 = \sqrt{45} = 6.708$: there $|p| = 6\cdot 6.708 = 40.25$, so $A(\omega_0) = 1.2423$. The peak is 25% above the static value and noticeably above the natural-frequency value.
>
> *A caution about the source.* The course's version of this problem writes $c$ for the damping constant (our $b$). In its printed solution the existence condition appears as $c < \sqrt{4km}$. That number, $6\sqrt5 = 13.4$, is the critical damping value. The derivation above gives the condition for a *peak*, $c < \sqrt{2km} = 9.49$. For $c = 6$ both conditions hold, so the answer $\omega_r = \sqrt{27}$ is unaffected. The course's Amplitude and Phase: Second Order I applet instructions state the correct condition (with $m = 1$, practical resonance when $b < \sqrt{2k}$).

### Phase lag at practical resonance

At $\omega_r$ the real part of $p(i\omega)$ is $k - m\omega_r^2 = b^2/(2m)$ and the imaginary part is $b\omega_r$, so

$$
\tan\varphi(\omega_r) = \frac{b\omega_r}{b^2/(2m)} = \frac{2m\omega_r}{b} .
$$

Both parts are positive, so the angle lies strictly between $0$ and $\pi/2$. For light damping it is close to $\pi/2$ and it approaches $\pi/2$ as $b \to 0$. Near the threshold $b^2 = 2mk$ it is small, because $\omega_r \to 0$ there and so $\tan\varphi(\omega_r) \to 0$. Exactly one quarter cycle of lag occurs at the natural frequency $\omega_0$, where the real part $k - m\omega^2$ vanishes.

> **Worked example 10.7: where is the phase lag exactly a quarter cycle? (Practice Problems 14)**
>
> Take $m = 1$, $b = \tfrac14$, $k = 2$ and input amplitude $B = 1$, so $x'' + \tfrac14x' + 2x = \cos\omega t$ and the complex gain is $H(\omega) = \dfrac{1}{(2 - \omega^2) + \tfrac{i}{4}\omega}$.
>
> At $\omega = 1$: $p(i) = 1 + \tfrac i4$, so $g(1) = 1/\sqrt{1 + 1/16} = 0.9701$.
>
> Resonant frequency: $\omega_r = \sqrt{2 - \tfrac{1}{32}} = 1.4031$ and $g_{\max} = \dfrac{1}{\tfrac14\sqrt{2 - \tfrac1{64}}} = 2.8395$.
>
> Phase lag: $\varphi = \pi/2$ requires $2 - \omega^2 = 0$, so $\omega = \sqrt2 = 1.4142$, a little *above* $\omega_r = 1.4031$. On the mathlet the lag at resonance looks like "almost, but not quite" $\pi/2$ and now we see why: the two frequencies differ by 0.011.
>
> For $\varphi = \pi/4$ we need real part equal imaginary part: $2 - \omega^2 = \omega/4$, so $\omega^2 + \omega/4 - 2 = 0$ and $\omega = \dfrac{-1/4 + \sqrt{1/16 + 8}}{2} = 1.2947$. For $\varphi = 3\pi/4$ we need $2 - \omega^2 = -\omega/4$, so $\omega = \dfrac{1/4 + \sqrt{1/16 + 8}}{2} = 1.5447$.

<!-- visual:f10-2 -->

The figure draws the gain $g(\omega)$ for $m = 1$, $k = 4$ and five dampings. The dots mark the peaks at $\omega_r = \sqrt{4 - b^2/2}$ and a dashed curve passes through them. Notice three things: the peak moves left and shrinks as $b$ increases; at $b = \sqrt8 = 2.83$ the peak has slid all the way to $\omega = 0$; and for $b = 4$ the curve is monotone decreasing, with no peak at all.

<!-- visual:i10-1 -->

The interactive lets you change $m$, $b$, $k$ and the driving frequency, and choose *how* the system is driven. For now keep the mode on "force on the mass" and watch the readout of the practical resonance frequency as you increase $b$ past the threshold $\sqrt{2mk}$. We return to the other modes in Sections 10.6 and 10.7.

## 10.5 Maximising the response by tuning the spring

### The problem

So far the driving frequency varied and the system was fixed. A designer often has the opposite problem: the driving frequency $\omega$ is fixed by the environment (a motor at 3 rad/s, wind gusts, a radio station) and the system parameters can be changed. Which spring constant gives the biggest steady response? The course sets this question in Unit 2 Exam, Question 3(a): for $x'' + bx' + kx = \cos\omega t$, vary $k$ with $b$ fixed, and find the $k$ for which the amplitude of the sinusoidal solution is maximal.

### The solution

The amplitude is $1/|p(i\omega)|$ with $p(i\omega) = (k - \omega^2) + ib\omega$ (here $m = 1$). The imaginary part $b\omega$ does not depend on $k$. The real part $k - \omega^2$ is the only thing $k$ changes. Therefore $|p(i\omega)|^2 = (k - \omega^2)^2 + b^2\omega^2$ is smallest when the square is zero:

$$
k = \omega^2 . \tag{10.8}
$$

In words: *tune the spring so that the natural frequency $\sqrt k$ equals the driving frequency*. The result is independent of $b$. The maximal amplitude is then $1/(b\omega)$, and the phase lag is $\pi/2$.

The geometric picture: as $k$ varies, $p(i\omega)$ moves along a *horizontal line* in the complex plane at height $b\omega$, and the point of that line closest to the origin is the one directly above it, $ib\omega$.

> **Worked example 10.8: tuning a spring**
>
> The equation is $x'' + \tfrac12x' + kx = \cos 3t$ ($b = 0.5$, $\omega = 3$).
>
> For $k = 9$: $p(3i) = (9 - 9) + 1.5i = 1.5i$, so the amplitude is $1/1.5 = 0.6667$.
>
> For $k = 4$: $p(3i) = -5 + 1.5i$, $|p| = \sqrt{25 + 2.25} = 5.2202$, amplitude $0.1916$.
>
> For $k = 16$: $p(3i) = 7 + 1.5i$, $|p| = \sqrt{49 + 2.25} = 7.1589$, amplitude $0.1397$.
>
> The tuned spring gives more than three times the amplitude of either neighbour. (Note that $k = 4$ and $k = 16$ are on opposite sides of 9 but are *not* symmetric in amplitude.)

This is a different statement from Theorem 10.2. There we fixed $k$ and varied $\omega$, and the best frequency, $\omega_r$, depends on $b$ and sits slightly below $\sqrt{k/m}$. Here we fix $\omega$ and vary $k$, and the best $k$ is exactly $\omega^2$. The reason for the difference is that, when $\omega$ varies, the imaginary part $b\omega$ varies too and drags the optimum slightly down; when $k$ varies, only the real part moves.

## 10.6 Driving through the spring

### The model

Chapter 8 introduced the model briefly. Here we use it in full. A mass hangs from a spring whose top end is attached to a plunger that moves according to $y(t)$; a dashpot connects the mass to a fixed support. Let $x(t)$ be the mass position, measured so that $x = y$ when the spring is unstretched. The spring exerts the force $k(y - x)$ (its stretch times $k$) and the dashpot exerts $-bx'$ against the motion. Newton's law $mx'' = k(y - x) - bx'$ rearranges to

$$
mx'' + bx' + kx = ky . \tag{10.9}
$$

The *input signal* is $y$, the position of the plunger, not the right-hand side $q = ky$, because that is what the experimenter controls. The *system response* is the mass position $x$. Take $y = B_1\cos\omega t$ and look for $x_p = A\cos(\omega t - \varphi)$.

### Gain and phase lag

By definition the gain is $g = A/B_1$. The right-hand side of (10.9) is $kB_1\cos\omega t$, so the force-driven result (10.6) holds with $B = kB_1$:

$$
g(\omega) = \frac{k}{|p(i\omega)|} = \frac{k}{\sqrt{(k - m\omega^2)^2 + b^2\omega^2}} , \qquad \varphi(\omega) = \tan^{-1}\frac{b\omega}{k - m\omega^2} . \tag{10.10}
$$

Two consequences. First, the extra factor $k$ multiplies the gain and does not change the phase lag, and does not change *where* the gain is largest. So the practical resonance frequency is again $\omega_r = \sqrt{k/m - b^2/(2m^2)}$ whenever $b^2 < 2mk$. Second, the peak gain $k/(b\sqrt{k/m - b^2/(4m^2)})$ can be arbitrarily large when $b$ is small, so the mass can swing far more than the plunger moves. And at $\omega = 0$ the gain is $k/k = 1$: a very slow movement of the plunger drags the mass along one for one.

> **Worked example 10.9: the Mathlet system $b = 0.5$, $k = 4$, $m = 1$ (Problem Set 4, Part II)**
>
> The equation is $x'' + \tfrac12x' + 4x = 4\cos\omega t$, with the complex gain $H(\omega) = \dfrac{4}{4 - \omega^2 + \tfrac12i\omega}$.
>
> At $\omega = 2$: $p(2i) = (4 - 4) + i = i$, so $z_p = \dfrac{4e^{2it}}{i} = -4ie^{2it}$ and $x_p = \operatorname{Re}z_p = 4\sin 2t$. The gain is 4 and the phase lag is $\varphi = \operatorname{Arg}(i) = \pi/2$. The time lag is $\varphi/\omega = \pi/4 = 0.7854$.
>
> At the practical resonance frequency $\omega_r = \sqrt{4 - 1/8} = 1.9685$ (a little below 2): $|p|^2 = (1/8)^2 + \tfrac14\cdot 3.875 = 0.015625 + 0.96875 = 0.984375$, so $g(\omega_r) = 4/\sqrt{0.984375} = 4.0316$, slightly above the value 4 at $\omega = 2$. The phase lag there is $\tan\varphi = \dfrac{0.5\cdot 1.9685}{0.125} = 7.874$, so $\varphi = 1.4445$ rad $= 82.8°$, just short of $\pi/2$.
>
> A lag of exactly $45°$ needs $4 - \omega^2 = \omega/2$, so $\omega^2 + \omega/2 - 4 = 0$ and $\omega = \dfrac{-1/2 + \sqrt{1/4 + 16}}{2} = \dfrac{\sqrt{65} - 1}{4} = 1.7656$. The course's printed solution reports a mathlet trial "$\omega = 1.70$, giving a phase lag of $43°$". Those two numbers do not agree with each other: by the formula, the lag at $\omega = 1.70$ is $\tan^{-1}(0.85/1.11) = 37.4°$. A lag of $43°$ occurs near $\omega = 1.75$, which is close to the exact value $1.7656$. Treat slider readings as rough. The formula is the reliable answer.
>
> The phase lag equals $\pi/2$ at $\omega = \sqrt{k/m} = 2$ for *every* $b$, because then the real part vanishes: $p(i\sqrt{k/m}) = ib\sqrt{k/m}$. This is why the Mathlet shows the quarter-cycle lag at the same frequency regardless of $b$.

In the complex plane the gain $H(\omega) = k/p(i\omega)$ traces a curve as $\omega$ runs from 0 to $\infty$ (the course's *Nyquist plot*). The length of the arrow from the origin to $H$ is the gain and its angle is *minus* the phase lag. For (10.10) the curve starts at 1 (at $\omega = 0$), swings down and crosses the negative imaginary axis exactly at the natural frequency (where $H = -ik/(b\omega_0)$), and returns to the origin from the third quadrant, tangent to the negative real axis.

## 10.7 Driving through the dashpot

### The model

Now fix the top of the spring and drive the bottom of the *dashpot*. Let $y(t)$ be the position of the dashpot's moving end, with $x = 0$ when the spring is relaxed. The dashpot force is proportional to the *relative velocity* of its ends, $b(y' - x')$, so

$$
mx'' = -kx + b(y' - x') \qquad\Longrightarrow\qquad mx'' + bx' + kx = by' . \tag{10.11}
$$

The input signal is $y$ and the derivative $y'$ appears on the right. With $y = B_1\cos\omega t$ we have $y' = -\omega B_1\sin\omega t$, so (10.11) reads $mx'' + bx' + kx = -b\omega B_1\sin\omega t$. The size of the right-hand side now depends on both $b$ and $\omega$. That one change drives everything in this section.

### The complex gain

We want the response in the form $x_p = A\cos(\omega t - \varphi)$ and the gain $g = A/B_1$. Rather than treat $-b\omega B_1\sin\omega t$ as the imaginary part of something, the course complexifies *before* differentiating. Replace $y = B_1\cos\omega t$ by $\tilde y = B_1e^{i\omega t}$, so $y = \operatorname{Re}\tilde y$. The complex equation is

$$
mz'' + bz' + kz = b\tilde y' = i\omega bB_1e^{i\omega t} ,
$$

and $x = \operatorname{Re}z$. The ERF gives $z_p = \dfrac{i\omega bB_1}{p(i\omega)}e^{i\omega t} = B_1\tilde g(\omega)e^{i\omega t}$ with the **complex gain**

$$
\tilde g(\omega) = \frac{i\omega b}{p(i\omega)} = \frac{i\omega b}{(k - m\omega^2) + ib\omega} . \tag{10.12}
$$

Write $\tilde g = |\tilde g|e^{-i\varphi}$, that is, $\varphi = -\operatorname{Arg}\tilde g$ (the minus sign makes $\varphi$ a lag). Then $z_p = B_1|\tilde g|e^{i(\omega t - \varphi)}$ and $x_p = B_1|\tilde g|\cos(\omega t - \varphi)$. So

$$
g(\omega) = |\tilde g| = \frac{b\omega}{\sqrt{(k - m\omega^2)^2 + b^2\omega^2}} , \qquad \varphi(\omega) = -\operatorname{Arg}\tilde g = \tan^{-1}\!\Bigl(-\frac{k - m\omega^2}{b\omega}\Bigr) . \tag{10.13}
$$

The phase formula takes care of the factor $i$ in the numerator: the argument of $i\omega b$ is $\pi/2$, so $\operatorname{Arg}\tilde g = \pi/2 - \operatorname{Arg}p(i\omega)$.

### Resonance without calculus

The course finds the best frequency without differentiating. Divide the numerator and denominator of (10.12) by $ib\omega$:

$$
\tilde g = \frac{1}{1 + \dfrac{k - m\omega^2}{i\omega b}} = \frac{1}{1 - i\,\dfrac{k - m\omega^2}{\omega b}} ,
$$

so that

$$
g = \frac{1}{\sqrt{1 + \dfrac{(k - m\omega^2)^2}{(\omega b)^2}}} .
$$

A square is never negative, so $g \le 1$, and $g = 1$ exactly when $k - m\omega^2 = 0$, that is at $\omega = \omega_0 = \sqrt{k/m}$. At that frequency $\tilde g(\omega_0) = 1$, so the phase lag is 0.

> **Theorem 10.3 (practical resonance when driving through the dashpot).** For $mx'' + bx' + kx = by'$ with input $y = B_1\cos\omega t$ and any $b > 0$: the gain satisfies $g(\omega) \le 1$ with equality only at $\omega = \omega_0 = \sqrt{k/m}$; at that frequency the phase lag is $0$ and the response is exactly in step with the input. The resonant frequency is the natural frequency, independent of the damping, and there is a peak for *every* positive $b$.

Compare with the system driven through the spring (Theorem 10.2). There the peak sits below $\omega_0$, depends on $b$, has height $k/(b\sqrt{k/m - b^2/(4m^2)})$ that can be huge, and *vanishes* if $b^2 \ge 2mk$. Here the peak sits at $\omega_0$, is always exactly 1, and never vanishes. The course draws the moral that the *choice of input signal* matters: in both cases the right-hand side is a sinusoid of the form $B\cos\omega t$ or $B\sin\omega t$ and the formulas look alike, but in (10.9) the constant $B = kB_1$ does not depend on $\omega$, while in (10.11) it is $B = b\omega B_1$ and depends on both $b$ and $\omega$. It is the dependence on $\omega$ that moves the peak.

> **Worked example 10.10: numbers for the dashpot-driven system**
>
> Take $m = 1$, $b = 1$, $k = 4$ and $y = \cos\omega t$ ($B_1 = 1$).
>
> $\omega = 2$ (the natural frequency): $p(2i) = 2i$, $\tilde g = \dfrac{2i}{2i} = 1$, gain 1, phase lag 0 ✓.
>
> $\omega = 1$: $p(i) = 3 + i$, $\tilde g = \dfrac{i}{3 + i} = \dfrac{i(3 - i)}{10} = \dfrac{1 + 3i}{10}$. The gain is $\sqrt{10}/10 = 0.3162$ ($= \omega b/|p| = 1/\sqrt{10}$ ✓). $\operatorname{Arg}\tilde g = \tan^{-1}3 = 1.2490$ so $\varphi = -1.2490$: the response *leads* the input by about $71.6°$.
>
> $\omega = 3$: $p(3i) = -5 + 3i$, $\tilde g = \dfrac{3i}{-5 + 3i} = \dfrac{3i(-5 - 3i)}{34} = \dfrac{9 - 15i}{34}$. The gain is $\sqrt{81 + 225}/34 = 0.5145$ ($= 3/\sqrt{34}$ ✓), $\operatorname{Arg}\tilde g = -1.0304$, so $\varphi = +1.0304$: the response lags by $59.0°$.
>
> So the phase lag runs from $-\pi/2$ (at $\omega \to 0$, where $\tilde g \approx i\omega b/k$) through 0 at $\omega_0$ to $+\pi/2$ (as $\omega \to \infty$, where $\tilde g \approx -ib/(m\omega)$). Unlike the spring-driven system, the phase lag here is *negative* below resonance: the mass moves ahead of the dashpot end because the dashpot responds to velocity.

<!-- visual:f10-3 -->

The figure puts the two gains on one axis for the same machine ($m = 1$, $k = 4$). For light damping, $b = 0.5$, the spring-driven curve has a tall peak near 2 (height $4.03$) and the dashpot-driven curve is a modest hill of height exactly 1, centred at 2. For heavy damping, $b = 3$, the spring-driven curve has no peak: it falls from 1 and never rises, while the dashpot-driven curve still peaks at exactly $\omega = 2$ with height 1. Notice that the heavy damping only makes the dashpot-driven hill wider.

> **Key idea: ask how the system is pushed**
>
> Same machine, same $m$, $b$, $k$. Driven through the spring: gain $k/|p(i\omega)|$, peak below $\omega_0$, can be large, disappears when $b^2 \ge 2mk$. Driven through the dashpot: gain $b\omega/|p(i\omega)|$, peak at exactly $\omega_0$, never exceeds 1, exists for all $b > 0$. A force applied directly to the mass has gain $1/|p(i\omega)|$, the same shape as the spring-driven case.

### Driving through both: a car suspension

The course's third amplitude-and-phase applet shows the system driven through the spring *and* the dashpot, "a standard model of an automobile suspension", where again the gain can be well above 1 and depends strongly on the parameters. The combined model is $mx'' + bx' + kx = ky + by'$, obtained by adding the two forces. *Beyond the course:* with $y = B_1e^{i\omega t}$ the ERF gives the complex gain $\tilde g = \dfrac{k + i\omega b}{p(i\omega)}$, the sum of the two gains (10.10) and (10.12). For $m = 1$, $b = 0.5$, $k = 4$ and $\omega = 2$ this is $\dfrac{4 + i}{i} = 1 - 4i$, gain $\sqrt{17} = 4.1231$. Exercise 13 asks for more.

## 10.8 RLC circuits: the same equation in electrical dress

### The physics we need

Session 20 of 18.03SC applies everything above to electrical circuits. Take a series circuit: a voltage source $V_{\text{in}}$, an inductor, a resistor and a capacitor, all in one loop. The quantities and units are:

- $I(t)$, the current, in amperes (A);
- $Q(t)$, the charge on the capacitor, in coulombs, with $I = Q'$;
- $L$, the inductance, in henries (H);
- $R$, the resistance, in ohms ($\Omega$);
- $C$, the capacitance, in farads (F);
- $V_{\text{in}}$, the input voltage, in volts (V).

The physicists supply three facts, which the course asks us to accept: the voltage drops across the three elements are

$$
V_L = LI' = LQ'' , \qquad V_R = RI = RQ' , \qquad V_C = \frac{Q}{C} .
$$

The fourth fact is Kirchhoff's voltage law (KVL): *the net voltage drop around any closed loop is zero*. The course stresses that "this and KVL is all the physics we need"; the rest is linear constant-coefficient differential equations and complex arithmetic.

### The differential equations

Go once round the loop, taking the source as a voltage *gain*:

$$
LI' + RI + \frac{1}{C}Q - V_{\text{in}} = 0 . \tag{10.14}
$$

Replace $I$ by $Q'$ and you get equation (1) below. Differentiate (10.14) and replace $Q'$ by $I$ to get (2). Multiply (1) by $1/C$ to get (3), and multiply (2) by $R$ to get (4). These four equations are physically equivalent; each has a different unknown:

$$
\begin{aligned}
LQ'' + RQ' + \tfrac1C Q &= V_{\text{in}} &&\text{(1)}\\
LI'' + RI' + \tfrac1C I &= V_{\text{in}}' &&\text{(2)}\\
LV_C'' + RV_C' + \tfrac1C V_C &= \tfrac1C V_{\text{in}} &&\text{(3)}\\
LV_R'' + RV_R' + \tfrac1C V_R &= RV_{\text{in}}' &&\text{(4)}
\end{aligned}
$$

Check (3): since $V_C = Q/C$ we have $Q = CV_C$, and multiplying (1) by $1/C$ turns $LQ''/C$ into $LV_C''$, $RQ'/C$ into $RV_C'$ and $Q/C^2$ into $V_C/C$ ✓. Check (4): $V_R = RI$, so multiplying (2) by $R$ gives $LV_R'' + RV_R' + V_R/C = RV_{\text{in}}'$ ✓.

### The electro-mechanical analogy

Compare (3) with the spring-driven system (10.9) and (4) with the dashpot-driven system (10.11):

| Mechanical | Electrical |
|---|---|
| mass $m$ | inductance $L$ |
| damping constant $b$ | resistance $R$ |
| spring constant $k$ | reciprocal capacitance $1/C$ |
| position $x$ | capacitor voltage $V_C$ (in (3)) or resistor voltage $V_R$ (in (4)) |
| input position $y$ | input voltage $V_{\text{in}}$ |
| force $B\cos\omega t$ | source voltage (in (1), $x \leftrightarrow Q$) |

Substitute $m \to L$, $b \to R$, $k \to 1/C$, $x \to V_C$ and $y \to V_{\text{in}}$ in $mx'' + bx' + kx = ky$ and you obtain (3) exactly. Substitute $x \to V_R$ in $mx'' + bx' + kx = by'$ and you obtain (4). Ignoring the interpretation (voltage instead of position), $V_C$ behaves exactly like the position of the mass driven through the spring, and $V_R$ like the position of the mass driven through the dashpot. The analogy is exact in the mathematics. It does not extend to the physics: corresponding quantities are different physical things, measured in different units.

All results of Sections 10.4 to 10.7 translate at once:

- The *natural frequency* of the circuit is $\omega_0 = \sqrt{k/m} \to 1/\sqrt{LC}$.
- The capacitor voltage $V_C$ has practical resonance at $\omega_r = \sqrt{\dfrac{1}{LC} - \dfrac{R^2}{2L^2}}$, existing only if $R^2 < 2L/C$ (since $b^2 < 2mk$ becomes $R^2 < 2L/C$). Its gain relative to $V_{\text{in}}$ is $\dfrac{1/C}{|P(i\omega)|}$ with $P(s) = Ls^2 + Rs + 1/C$.
- The resistor voltage $V_R$ has practical resonance at $\omega_0 = 1/\sqrt{LC}$ for *every* $R > 0$, with maximum gain 1 (that is, the amplitude of $V_R$ equals the amplitude of $V_{\text{in}}$ at that frequency).
- The current $I = V_R/R$ therefore also peaks at $\omega_0$. The course states the result: "in equations (2) and (4) the practical resonance is always at the natural frequency $\omega_0 = 1/\sqrt{LC}$."

> **Worked example 10.11: current in phase with the voltage (Problem Set 5, Part II)**
>
> The source is $V_{\text{in}} = V_0\sin\omega t$. When can the current be exactly in phase with it? Equation (2) reads $LI'' + RI' + I/C = V_0\omega\cos\omega t$. Complex replacement: $Lz'' + Rz' + z/C = V_0\omega e^{i\omega t}$ with $I = \operatorname{Re}z$ (the right-hand side's real part is $V_0\omega\cos\omega t$). The ERF gives $z_p = \dfrac{V_0\omega e^{i\omega t}}{P(i\omega)}$ with $P(i\omega) = (1/C - L\omega^2) + iR\omega$.
>
> Being in phase with $\sin\omega t$ means $I = (\text{positive})\sin\omega t$. Now $z_p = V_0\omega e^{i\omega t}/P$ has real part a positive multiple of $\sin\omega t$ exactly when $1/P$ is a positive multiple of $-i$, i.e. $P$ is a positive multiple of $i$: real part of $P$ equal to $0$ and imaginary part $R\omega > 0$. So the condition is
>
> $\dfrac{1}{C} = L\omega^2 . \tag{10.15}$
>
> It involves neither $R$ nor $V_0$. For $L = 0.5$ H and $\omega = 200$ rad/s: $C = \dfrac{1}{L\omega^2} = \dfrac{1}{0.5\cdot 40000} = 5\times 10^{-5}$ F $= 50\ \mu$F. This is the value the mathlet experiment suggests.
>
> Now take $R = 100\ \Omega$, $L = 1$ H, $C = 100\ \mu\text{F} = 10^{-4}$ F, $V_0 = 500$ V. The current amplitude is $\dfrac{V_0\omega}{|P(i\omega)|}$; equivalently, divide the numerator and denominator by $\omega$: $\dfrac{V_0}{\bigl|R + i(L\omega - 1/(C\omega))\bigr|}$. The imaginary part vanishes at $\omega = \dfrac{1}{\sqrt{LC}} = 100$ rad/s, where the amplitude is $V_0/R = 500/100 = 5$ A, with zero phase lag. The course's mathlet shows the same: maximum current about 5 A at 100 rad/s.
>
> A short argument that this really is a maximum: the point $\dfrac{1}{C\omega} - L\omega + iR$, as $\omega$ varies, moves along the horizontal line of height $R$. The point of that line closest to the origin is $iR$.

The result $I_{\max} = V_0/R$ depends only on the source and the resistor, not on $L$ or $C$. At resonance the inductor and capacitor voltages cancel each other, as the next two sections explain.

## 10.9 Complex impedance

### The idea

For a resistor, Ohm's law says $V = RI$: the voltage is the current times a number. The question that Session 20 asks is whether a whole $LRC$ circuit, with its inductors and capacitors, obeys a law of the same form. It does, provided numbers are replaced by complex numbers and we work with sinusoids.

### Derivation

Drive the circuit with $V_{\text{in}} = V_0\sin\omega t$ and use equation (2). Complexify the input *before* taking its derivative: $\tilde V_{\text{in}} = V_0e^{i\omega t}$, so $\tilde V_{\text{in}}' = i\omega V_0e^{i\omega t}$, and $I = \operatorname{Im}\tilde I$ because the input is a sine. The complex equation is $L\tilde I'' + R\tilde I' + \tilde I/C = i\omega V_0e^{i\omega t}$, and the ERF gives

$$
\tilde I = \frac{i\omega V_0}{P(i\omega)}e^{i\omega t} , \qquad P(i\omega) = -L\omega^2 + iR\omega + \frac1C . \tag{10.16}
$$

Divide numerator and denominator by $i\omega$. Because $-L\omega^2/(i\omega) = -L\omega/i = iL\omega$, the denominator becomes $P(i\omega)/(i\omega) = iL\omega + R + \dfrac{1}{iC\omega}$. Therefore

$$
\tilde I = \frac{1}{\tilde Z}\,\tilde V_{\text{in}} , \qquad \tilde Z = iL\omega + R + \frac{1}{iC\omega} . \tag{10.17}
$$

The complex number $\tilde Z(\omega)$ is the **complex impedance** of the circuit, and (10.17) is the **complex Ohm's law**, $\tilde V_{\text{in}} = \tilde Z\tilde I$. Notice that $\tilde Z$ depends on the frequency $\omega$. The formulas hold under the crucial assumption that the complex input is $V_0e^{i\omega t}$.

Look at the three terms of $\tilde Z$. They are the impedances of the individual elements:

$$
\tilde Z_L = iL\omega , \qquad \tilde Z_R = R , \qquad \tilde Z_C = \frac{1}{iC\omega} . \tag{10.18}
$$

And each element obeys its own complex Ohm's law with the *same* complex current $\tilde I$:

$$
\tilde V_L = L\tilde I' = iL\omega\tilde I = \tilde Z_L\tilde I , \qquad \tilde V_R = R\tilde I = \tilde Z_R\tilde I , \qquad \tilde V_C = \frac{1}{C}\tilde Q = \frac{1}{iC\omega}\tilde I = \tilde Z_C\tilde I .
$$

(For $\tilde V_C$ we use $\tilde Q' = \tilde I$ and $\tilde I = i\omega\tilde Q$ for an $e^{i\omega t}$ solution.) Adding the three and comparing with (10.17): for elements wired **in series**, the total complex impedance is just the sum of the individual ones, exactly as resistances add in series.

> **Key idea: impedance**
>
> $\tilde Z_R = R$, $\tilde Z_L = iL\omega$, $\tilde Z_C = 1/(iC\omega)$. Series: $\tilde Z = \tilde Z_1 + \tilde Z_2 + \cdots$. Complex Ohm's law: $\tilde V = \tilde Z\tilde I$ for each element and for the whole circuit, whenever the complex voltage is a multiple of $e^{i\omega t}$.

### Impedances in parallel

For two elements in parallel, the voltage across both is the same, $\tilde V$, and the currents add (Kirchhoff's current law, KCL): $\tilde I = \tilde I_1 + \tilde I_2$. Each element obeys $\tilde V = \tilde Z_j\tilde I_j$, so $\tilde I_j = \tilde V/\tilde Z_j$ and

$$
\tilde I = \tilde V\Bigl(\frac{1}{\tilde Z_1} + \frac{1}{\tilde Z_2}\Bigr) \qquad\Longrightarrow\qquad \frac{1}{\tilde Z} = \frac{1}{\tilde Z_1} + \frac{1}{\tilde Z_2} . \tag{10.19}
$$

Parallel impedances combine like parallel resistors.

> **Worked example 10.12: a parallel pair**
>
> A resistor $R = 100\ \Omega$ and an inductor $L = 0.1$ H are in parallel and driven at $\omega = 1000$ rad/s. Then $\tilde Z_R = 100$ and $\tilde Z_L = iL\omega = 100i$. By (10.19),
>
> $\dfrac{1}{\tilde Z} = \dfrac{1}{100} + \dfrac{1}{100i} = \dfrac{1 - i}{100}$, so $\tilde Z = \dfrac{100}{1 - i} = \dfrac{100(1 + i)}{2} = 50 + 50i$.
>
> The magnitude is $|\tilde Z| = 50\sqrt2 = 70.71\ \Omega$, smaller than either element alone, and the argument is $\pi/4$. For a source of amplitude $V_0 = 10$ V the total current has amplitude $10/70.71 = 0.1414$ A. The branch currents are $10/100 = 0.1$ A in the resistor and $10/100 = 0.1$ A in the inductor; they are a quarter-cycle apart, so the amplitudes combine as $\sqrt{0.1^2 + 0.1^2} = 0.1414$ ✓.

## 10.10 Phasors, real impedance and resonance of the circuit

### Amplitude-phase form

Write the complex impedance by collecting the imaginary parts:

$$
\tilde Z = R + i\Bigl(L\omega - \frac{1}{C\omega}\Bigr) = R + iS , \qquad S = L\omega - \frac{1}{C\omega} . \tag{10.20}
$$

The number $S$ is the **reactance**. The **real impedance** is the modulus $|\tilde Z| = \sqrt{R^2 + S^2}$, and the argument is $\varphi = \operatorname{Arg}\tilde Z = \tan^{-1}(S/R)$, which lies between $-\pi/2$ and $\pi/2$ because $R > 0$. Its sign is the sign of $S$. Then (10.17) gives $\tilde I = \dfrac{V_0}{|\tilde Z|}e^{i(\omega t - \varphi)}$, and taking imaginary parts

$$
I(t) = \frac{V_0}{|\tilde Z|}\sin(\omega t - \varphi) = \frac{V_0}{\sqrt{R^2 + \bigl(L\omega - 1/(C\omega)\bigr)^2}}\sin(\omega t - \varphi) . \tag{10.21}
$$

This is Ohm's law with a phase shift: current amplitude equals voltage amplitude divided by real impedance. If $S > 0$ (the inductor dominates) the current *lags* the input by $\varphi > 0$; if $S < 0$ (the capacitor dominates) the current *leads*.

### Phasors

The course calls $e^{i\omega t}$ a **phasor** (a rotating complex number). Each complex voltage is a constant complex factor times $\tilde I$, which is itself a constant times $e^{i\omega t}$. Plot the complex voltages in the plane: as $t$ increases the whole picture rotates rigidly at angular frequency $\omega$. Because $\tilde V_L = i\cdot L\omega\tilde I$ and $\tilde V_C = \dfrac{1}{i}\cdot\dfrac{\tilde I}{C\omega}$, and multiplication by $i$ rotates by $\pi/2$ while division by $i$ rotates by $-\pi/2$:

- $\tilde V_R$ points in the same direction as $\tilde I$.
- $\tilde V_L$ is $\pi/2$ *ahead of* $\tilde V_R$ (leads the current).
- $\tilde V_C$ is $\pi/2$ *behind* $\tilde V_R$ (lags the current).
- $\tilde V_L$ and $\tilde V_C$ therefore point in exactly opposite directions: $180°$ out of phase.
- $\tilde V_R$ is $\varphi$ behind $\tilde V_{\text{in}}$; if $\varphi$ is negative, $\tilde V_R$ is ahead of it.

The input voltage is the vector sum $\tilde V_{\text{in}} = \tilde V_R + \tilde V_L + \tilde V_C$. Measure directions relative to the current $\tilde I$, which turns with the picture. The component along $\tilde I$ is $|\tilde I|R$, from $\tilde V_R$. The component a quarter turn ahead of $\tilde I$ is $|\tilde V_L| - |\tilde V_C| = |\tilde I|\,S$, from $\tilde V_L$ and $\tilde V_C$; it is negative when the capacitor dominates. These two components are the legs of a right triangle whose hypotenuse is $|\tilde I||\tilde Z| = V_0$.

<!-- visual:i10-2 -->

The interactive draws exactly this: the four rotating vectors in the complex plane, the voltage curves and the current as functions of time, and the readouts of $|\tilde Z|$, $\varphi$ and the amplitudes. The course's own Series RLC Circuit applet exercise asks for $L = 500$ mH, $C = 100\ \mu$F and $R = 250\ \Omega$; try it: $\omega_0 = 1/\sqrt{0.5\times 10^{-4}} = 141.4$ rad/s. Move $\omega$ to this value and watch the phasors line up.

### Practical resonance of the circuit

The current amplitude $V_0/\sqrt{R^2 + S^2}$ is largest when $S = 0$, that is when $L\omega = 1/(C\omega)$, so

$$
\omega_0 = \frac{1}{\sqrt{LC}} . \tag{10.22}
$$

At this frequency $\tilde Z_L + \tilde Z_C = iL\omega_0 - i/(C\omega_0) = 0$, so the total impedance is $\tilde Z = R$ and the current is $\tilde I = (V_0/R)e^{i\omega_0t}$. In the phasor diagram $\tilde V_{\text{in}}$, $\tilde I$ and $\tilde V_R$ all line up, the lag is $0$, and $V_R = V_{\text{in}}$. The sinusoidal graphs are unusually neat: $V_R$ is exactly in phase with $V_{\text{in}}$; $V_L$ and $V_C$ have the same magnitude and are $180°$ out of phase, so they cancel; and increasing $R$ leaves $V_R$ unchanged but *decreases* the amplitude of $V_L$ and $V_C$ (because the current $V_0/R$ falls).

The resonant frequency is independent of $R$ ("easy to see in (10.21), since $|\tilde Z|$ is clearly minimised when $(L\omega - 1/(C\omega))^2 = 0$"). Practical and natural frequency coincide for the *current*, in contrast with the capacitor voltage, whose peak (Section 10.8) lies below $\omega_0$.

> **Worked example 10.13: off resonance, on resonance and voltage magnification**
>
> Use $R = 100\ \Omega$, $L = 1$ H, $C = 10^{-4}$ F, $V_0 = 500$ V, so $\omega_0 = 100$ rad/s.
>
> At $\omega = 50$: $S = 50 - \dfrac{1}{10^{-4}\cdot 50} = 50 - 200 = -150\ \Omega$, so $\tilde Z = 100 - 150i$, $|\tilde Z| = \sqrt{10000 + 22500} = 180.28\ \Omega$ and $\varphi = \tan^{-1}(-1.5) = -0.9828$ rad ($-56.3°$): the current *leads* the voltage. The current amplitude is $500/180.28 = 2.7735$ A. The element voltage amplitudes are $|V_R| = RI = 277.35$ V, $|V_L| = L\omega I = 50\cdot 2.7735 = 138.68$ V and $|V_C| = I/(C\omega) = 2.7735/(0.005) = 554.70$ V. The capacitor voltage exceeds the source voltage $500$ V.
>
> At $\omega = 100$: $S = 0$, $I = 5$ A, and $|V_R| = |V_L| = |V_C| = 500$ V.
>
> Now lower the resistance to $R = 10\ \Omega$ and stay at $\omega_0 = 100$: the current becomes $500/10 = 50$ A and $|V_L| = |V_C| = L\omega_0I = 100\cdot 50 = 5000$ V. The inductor and capacitor see ten times the source voltage, although the two voltages cancel in the loop sum (KVL still holds). This *voltage magnification* is the electrical counterpart of a lightly damped mass swinging much farther than the driver moves.

*Beyond the course:* the ratio $Q_{\mathrm f} = L\omega_0/R = \frac1R\sqrt{L/C}$ is called the *quality factor*. For $R = 10\ \Omega$ it is $Q_{\mathrm f} = 10$, and for $R = 100\ \Omega$ it is $1$. It is the standard measure of how sharp the circuit's resonance is, and at $\omega_0$ it equals the voltage magnification $|V_L|/V_0 = |V_C|/V_0$. Engineers usually write it as plain $Q$. We add the subscript so it is not confused with the charge $Q$. The course does not name it.

<!-- visual:f10-4 -->

The static figure shows the current amplitude $V_0/|\tilde Z|$ against $\omega$ for three resistances, $R = 25$, $100$ and $400\ \Omega$, with $L = 1$ H, $C = 10^{-4}$ F and $V_0 = 500$ V. All three peak at $\omega = 100$ rad/s; the heights are $V_0/R = 20$, $5$ and $1.25$ A. Notice that the *position* of the peak never moves, only its height and its width.

## 10.11 Damping ratio, tuning and filtering

### The damping ratio

The designer's question "is this damper large or small?" has no answer without a scale. The scale is the critical damping of Chapter 7, $b_c = 2\sqrt{mk}$, at which the free motion stops oscillating. The **damping ratio** is the damping measured in units of that scale:

$$
\zeta = \frac{b}{b_c} = \frac{b}{2\sqrt{mk}} . \tag{10.23}
$$

For the series circuit use $m \to L$, $b \to R$, $k \to 1/C$, so $\zeta = \dfrac{R}{2\sqrt{L/C}} = \dfrac R2\sqrt{\dfrac CL}$. The symbol $\zeta$ is the Greek letter zeta. By definition $\zeta < 1$ is underdamped (Chapter 7), $\zeta = 1$ critically damped and $\zeta > 1$ overdamped.

*Beyond the course:* the course's session on LRC applications is titled with the damping ratio, but the course notes used for this chapter do not define the symbol $\zeta$; the definition (10.23) and what follows are the author's reformulation of Theorem 10.2 in this dimensionless language.

Substitute $b = 2\zeta\sqrt{mk} = 2\zeta m\omega_0$ into Theorem 10.2. The threshold $b^2 < 2mk$ becomes $4\zeta^2m^2\omega_0^2 < 2mk = 2m^2\omega_0^2$, that is $\zeta < 1/\sqrt2$. The peak frequency becomes $\omega_r^2 = \omega_0^2 - \dfrac{b^2}{2m^2} = \omega_0^2(1 - 2\zeta^2)$ and the peak gain, multiplied by $k$ to make it dimensionless, is $kg_{\max} = \dfrac{k}{b\sqrt{k/m - b^2/(4m^2)}} = \dfrac{k}{2\zeta m\omega_0\cdot\omega_0\sqrt{1 - \zeta^2}} = \dfrac{1}{2\zeta\sqrt{1 - \zeta^2}}$, using $k = m\omega_0^2$.

> **Proposition 10.4 (practical resonance in terms of the damping ratio).** For $mx'' + bx' + kx = B\cos\omega t$ with $m, b, k > 0$, $\omega_0 = \sqrt{k/m}$ and $\zeta = b/(2\sqrt{mk})$:
>
> (a) A peak at a positive frequency exists exactly when $\zeta < 1/\sqrt2 \approx 0.707$.
>
> When $\zeta < 1/\sqrt2$:
>
> (b) The peak is at $\omega_r = \omega_0\sqrt{1 - 2\zeta^2}$.
>
> (c) The peak value of $k\,g(\omega)$ (the gain relative to the static value 1) is $\dfrac{1}{2\zeta\sqrt{1 - \zeta^2}}$.

> **Worked example 10.14: three damping ratios**
>
> | $\zeta$ | $\omega_r/\omega_0 = \sqrt{1 - 2\zeta^2}$ | peak of $k\,g$ |
> |---|---|---|
> | 0.1 | 0.9899 | 5.0252 |
> | 0.5 | 0.7071 | 1.1547 |
> | $1/\sqrt2$ | 0 | 1 |
>
> The last row is a limit, not a peak. At $\zeta = 1/\sqrt2$ the peak has slid down to $\omega = 0$ and merged with the static value 1, so by Proposition 10.4(a) there is no peak at a positive frequency.
>
> For $m = 1$, $b = 0.5$, $k = 4$ (the Mathlet system of Worked example 10.9) $\zeta = 0.5/(2\cdot 2) = 0.125$, so $\omega_r = 2\sqrt{1 - 2\cdot 0.015625} = 2\sqrt{0.96875} = 1.9685$ ✓ and the peak of $k\,g$ is $\dfrac{1}{0.25\sqrt{1 - 0.015625}} = 4.0316$ ✓ (the same as before, because the gain there already includes the factor $k$). For the circuit of Worked example 10.13, $\zeta = \dfrac{100}{2}\sqrt{\dfrac{10^{-4}}{1}} = 50\cdot 0.01 = 0.5$. Then the capacitor voltage has a peak at $\omega_r = 100\cdot 0.7071 = 70.71$ rad/s with magnitude $1.1547\cdot V_0 = 577.4$ V, while the *current* peaks at the natural frequency $\omega_0 = 100$ rad/s.

Notice that the peak of the *resistor* voltage (Section 10.8) is at $\omega_0$ for every $\zeta$, so the damping ratio affects its width but not its position. For the radio applications below, this is the important case.

### An AM radio tuner

An antenna picks up voltages at all frequencies. A tuner circuit must respond strongly at the station's carrier frequency and weakly elsewhere. Use the voltage across the resistor, $V_R = RI$. Equation (4) with $E = E_0\cos\omega t$ as the input gives $LV_R'' + RV_R' + V_R/C = RE'$. Complexify the input before differentiating ($\tilde E = E_0e^{i\omega t}$, $\tilde E' = i\omega E_0e^{i\omega t}$), with $P(i\omega) = \dfrac1C - L\omega^2 + iR\omega$. The ERF gives $\tilde V_R = \dfrac{iR\omega E_0}{P(i\omega)}e^{i\omega t}$ and the amplitude is

$$
A(\omega) = \Bigl|\frac{iR\omega E_0}{P(i\omega)}\Bigr| = \frac{RC\omega E_0}{\sqrt{(1 - LC\omega^2)^2 + (RC\omega)^2}} = \frac{E_0}{\sqrt{1 + \Bigl(\dfrac{1 - LC\omega^2}{RC\omega}\Bigr)^2}} . \tag{10.24}
$$

(The last form comes from dividing numerator and denominator by $RC\omega$.) The phase lag is $\varphi = -\operatorname{Arg}\bigl(iR\omega/P(i\omega)\bigr)$. Since $(1 - LC\omega^2)^2 \ge 0$, the amplitude is largest, $A = E_0$, exactly when $LC\omega^2 = 1$: the practical resonance is always at $\omega_0 = 1/\sqrt{LC}$, with no calculus needed, as in the dashpot-driven case. (This is the course's Problem Set 5, Part II, Problem 2, and the same formula as in Section 10.7 with $m \to L$, $b \to R$, $k \to 1/C$.)

Changing $C$ changes $\omega_0$: this is how a *variable capacitor* tunes a radio. Changing $R$ changes only the sharpness: smaller $R$ gives a narrower, spikier peak, meaning a narrower pass-band.

> **Worked example 10.15: the course's tuner ranges**
>
> The course gives $L \approx 0.5\ \mu$H and $C$ between $0.02$ and $0.2\ \mu$F. Then $LC$ runs from $0.5\times 10^{-6}\cdot 0.02\times 10^{-6} = 10^{-14}$ to $0.5\times 10^{-6}\cdot 0.2\times 10^{-6} = 10^{-13}$ s$^2$. So $\omega_0 = 1/\sqrt{LC}$ runs from $1/\sqrt{10^{-13}} = 3.162\times 10^6$ rad/s up to $1/\sqrt{10^{-14}} = 10^7$ rad/s. In ordinary frequency $f = \omega_0/(2\pi)$ this is from $503.3$ kHz to $1591.5$ kHz. Rotating the capacitor from its largest to its smallest value sweeps the resonant frequency across very nearly the whole AM band, the "530 to 1600 kHz" quoted in the course. The top end, $1591.5$ kHz, falls just short of $1600$ kHz. (The course loosely writes "$\omega$ between 530 and 1600 kHz"; the angular frequency is $2\pi$ times the number in hertz.)
>
> To tune a station at $1000$ kHz we need $\omega_0 = 2\pi\cdot 10^6 = 6.2832\times 10^6$ rad/s, so $C = \dfrac{1}{L\omega_0^2} = \dfrac{1}{0.5\times 10^{-6}\cdot 3.9478\times 10^{13}} = 5.066\times 10^{-8}$ F $= 0.0507\ \mu$F, inside the available range.
>
> How well is a station at $1100$ kHz rejected when the tuner is on $1000$ kHz and $R = 0.2\ \Omega$? Here $LC\omega^2 = (1.1)^2 = 1.21$ and $RC\omega = 0.2\cdot 5.066\times 10^{-8}\cdot 2\pi\cdot 1.1\times 10^6 = 0.07003$. By (10.24) the ratio is $\dfrac{1 - 1.21}{0.07003} = -2.9988$ and $A/E_0 = 1/\sqrt{1 + 8.993} = 0.3163$. The neighbouring station is reduced to about 32% of its strength, the wanted one is at 100%.

> **Worked example 10.16: picking out one frequency with a band-pass filter (Problem Set 5 filter applet)**
>
> The course's LRC Filter applet takes two frequencies $\omega_1 = 1$ and $\omega_2 = 4$ in the input and asks for $L$, $R$, $C$ so that the output looks like a sinusoid of frequency $\omega_1$. Choose $L = C = 1$ so that $\omega_0 = 1$, and try $R = 0.4$. By (10.24): at $\omega = 1$ the ratio is $0$ and $A = E_0$. At $\omega = 4$ the ratio is $\dfrac{1 - 16}{0.4\cdot 4} = -9.375$ and $A = E_0/\sqrt{1 + 87.89} = 0.1061E_0$, so the $\omega_2$ component is reduced to about 11%. Making $R$ smaller improves the rejection: with $R = 0.1$ the ratio at $\omega = 4$ is $-37.5$ and $A = 0.0267E_0$. The price: at $\omega = 1.1$, close to the wanted frequency, $R = 0.4$ gives a ratio of $\dfrac{1 - 1.21}{0.44} = -0.4773$ and $A = 0.9025E_0$ while $R = 0.1$ gives $-1.909$ and $A = 0.4640E_0$. A smaller resistor narrows the pass-band: good for rejecting neighbours, but a signal slightly off $\omega_1$ is cut too. The $V_R$ output is a *band-pass* filter, not a low-pass one. By (10.24) its amplitude also tends to $0$ as $\omega \to 0$, so it would reject a frequency well below $\omega_1$ as well.

These small experiments show why the same $\omega_0$ with smaller $R$ is both a better selector and a more fragile one. The mechanical equivalent is a lightly damped system that responds enormously, but only in a narrow band of frequencies.

## 10.12 Exercises

1. **(Computation)** Find a particular solution of $x'' + 9x = 6\cos 3t$ with the resonant response formula, verify it by differentiating, and give the solution that starts from rest. How large is the envelope of the response at $t = 10$?
2. **(Computation)** Find a particular solution of $x'' + 16x = 8\sin 4t$. (Use the imaginary part.) Verify it.
3. **(Computation)** (Adapted from Unit 2 Exam, Question 5.) Suppose $\tfrac12t\sin 3t$ is a solution of $mx'' + bx' + kx = 6\cos 3t$. (a) Write down a solution of $mx'' + bx' + kx = 6\cos(3t - 2)$. (b) Write down a solution of $mx'' + bx' + kx = 12\cos 3t$. (c) Determine $m$, $b$ and $k$.
4. **(Computation)** The oscillator $x'' + 25x = \cos 4.8t$ starts from rest. Write the solution as a product of two sines, find the largest amplitude of the slow envelope and the first time $t > 0$ at which the oscillator is back at rest with envelope zero, and compare the envelope at its maximum with the resonant envelope $t/10$ of $x'' + 25x = \cos 5t$ at the same time.
5. **(Concept)** (a) Explain why $x'' + bx' + kx = \cos\omega t$ with $b > 0$ never has a resonant case for the ERF. (b) Nevertheless, find a particular solution of $x'' + 3x' + 2x = 4e^{-t}$ and say why the resonant response formula applies.
6. **(Computation)** A system $x'' + 2x' + 26x = 10\cos\omega t$ is driven by a force. Does it have practical resonance? Find $\omega_r$, the maximum amplitude, the static deflection ($\omega = 0$) and the amplitude at $\omega = \omega_0 = \sqrt{26}$.
7. **(Computation)** For $x'' + bx' + 4x = \cos\omega t$ take $b = 2.8$. Does a practical resonance exist? Find $\omega_r$ and the peak gain, and compare with the static gain $1/4$. What happens at $b = \sqrt8$ and at $b = 3$?
8. **(Proof)** Prove Theorem 10.2(b): if $b^2 \ge 2mk$ then the gain $g(\omega)$ of $mx'' + bx' + kx = B\cos\omega t$ is strictly decreasing for $\omega > 0$. Prove also that when $b^2 < 2mk$ the practical resonance frequency satisfies $\omega_r < \omega_0$.
9. **(Computation)** (Adapted from Unit 2 Exam, Question 3(a).) For $x'' + 2x' + kx = \cos 3t$ vary only $k$. Find the $k$ that maximises the amplitude of the sinusoidal solution, that amplitude, and the phase lag. Compare with $k = 4$ and $k = 16$.
10. **(Computation)** (Adapted from Practice Problems 14.) Consider $x'' + \tfrac12x' + 3x = \cos\omega t$. Find (a) the gain at $\omega = 1$; (b) the practical resonance frequency and the maximum gain; (c) the frequency at which the phase lag is exactly $\pi/2$ and why it differs from (b); (d) the frequencies at which the phase lag is $\pi/4$ and $3\pi/4$.
11. **(Computation)** (Adapted from Problem Set 4, Part II.) A mass is driven through the spring: $x'' + x' + 9x = 9y$ with $y = \cos\omega t$. Find $\omega_r$, the peak gain, the gain at $\omega = 0$, the gain and phase lag at $\omega = 3$, and the frequency at which the phase lag is $45°$.
12. **(Proof)** For the dashpot-driven system $mx'' + bx' + kx = by'$ with $y = B_1\cos\omega t$: (a) prove that the gain satisfies $g \le 1$ with equality exactly at $\omega_0 = \sqrt{k/m}$; (b) find the phase lag there; (c) for $m = 2$, $b = 3$, $k = 8$ compute gain and phase lag at $\omega = 1$, $2$ and $4$; (d) prove that $g(\omega_0^2/\omega) = g(\omega)$ and $\varphi(\omega_0^2/\omega) = -\varphi(\omega)$.
13. **(Application)** A simple car suspension is modelled by $x'' + \tfrac12x' + 4x = 4y + \tfrac12y'$ (spring and dashpot both attached to the road surface $y$). Take $y = \cos\omega t$. (a) Find the complex gain, the gain and the phase lag at $\omega = 2$. (b) Compare with the spring-only gain at $\omega = 2$ and explain the difference. (c) What are the gains as $\omega \to 0$ and $\omega \to \infty$?
14. **(Application)** A series circuit has $L = 0.5$ H, $R = 20\ \Omega$ and $C = 2\times 10^{-4}$ F, driven by $V_{\text{in}} = V_0\sin\omega t$. (a) At what frequency does the current amplitude peak, and what is it? (b) Does the capacitor voltage $V_C$ have a practical resonance? Find it and its gain $|V_C|/V_0$. (c) For what resistances does $V_C$ have a peak?
15. **(Computation)** A series circuit has $R = 40\ \Omega$, $L = 0.8$ H, $C = 20\ \mu$F and a source $V_0\sin\omega t$ with $V_0 = 120$ V. Find the resonant frequency, the current amplitude and the amplitudes of $V_R$, $V_L$ and $V_C$ there. Then find $\tilde Z$, $|\tilde Z|$, $\varphi$ and the current amplitude at $\omega = 200$ rad/s and say whether the current leads or lags.
16. **(Concept)** A mass $m = 2$ kg, damper $b = 3$ kg/s and spring $k = 50$ N/m are modelled electrically as a series circuit. (a) Give $L$, $R$, $C$. (b) If the mechanical system is driven through the dashpot, which circuit voltage corresponds to $x$ and where is its resonance? (c) If it is driven through the spring, which voltage corresponds, and what are $\omega_r$ and the peak gain?
17. **(Computation)** A resistor $R = 60\ \Omega$ and a capacitor $C = 12.5\ \mu$F are in parallel, driven at $\omega = 1000$ rad/s. Find the total impedance, its magnitude, and the total and branch current amplitudes when $V_0 = 24$ V. What would the impedance be if they were in series?
18. **(Proof)** For the series circuit with $S(\omega) = L\omega - 1/(C\omega)$, prove that $S$ is strictly increasing and vanishes only at $\omega_0 = 1/\sqrt{LC}$; deduce that the current amplitude increases for $\omega < \omega_0$ and decreases for $\omega > \omega_0$, and that the current leads the voltage below $\omega_0$ and lags it above.
19. **(Computation)** A system with $m = 1$ and $k = 100$ has damping ratio $\zeta = 0.1$, then $0.5$, then $0.8$. For each find $b$ and decide whether a practical resonance exists. When it does, give $\omega_r$ and the peak of $k\,g$ and of $g$.
20. **(Application)** Using $L = 0.5\ \mu$H, find the capacitance that tunes the circuit of Section 10.11 to a station at $700$ kHz. If $R = 0.1\ \Omega$, what fraction of its input amplitude does the output $V_R$ retain for a station at $800$ kHz?
21. **(Concept)** True or false? Give a reason. (a) For every damped force-driven oscillator the amplitude peaks at $\omega = \sqrt{k/m}$. (b) For a dashpot-driven system the gain can exceed 1. (c) In a series RLC circuit the current amplitude at $\omega_0$ depends on $L$ and $C$. (d) If $b^2 \ge 2mk$ then the free motion $mx'' + bx' + kx = 0$ does not oscillate.

### Solutions

> **Solution 10.1**
>
> $p(s) = s^2 + 9$, $a = 3i$, $p(3i) = 0$, $p'(s) = 2s$, $p'(3i) = 6i$. So $z_p = \dfrac{6te^{3it}}{6i} = -it(\cos 3t + i\sin 3t) = t\sin 3t - it\cos 3t$ and $x_p = t\sin 3t$.
>
> Check: $x_p' = \sin 3t + 3t\cos 3t$, $x_p'' = 3\cos 3t + 3\cos 3t - 9t\sin 3t = 6\cos 3t - 9t\sin 3t$, so $x_p'' + 9x_p = 6\cos 3t$ ✓.
>
> The general solution is $x_p + c_1\cos 3t + c_2\sin 3t$. Since $x_p(0) = 0$ and $x_p'(0) = 0$, rest initial conditions give $c_1 = c_2 = 0$, so $x = t\sin 3t$. The envelope is $\pm t$, which is $10$ at $t = 10$.

> **Solution 10.2**
>
> Use $8\sin 4t = \operatorname{Im}(8e^{4it})$. Complex equation $z'' + 16z = 8e^{4it}$, $p(4i) = 0$, $p'(4i) = 8i$, $z_p = \dfrac{8te^{4it}}{8i} = -it(\cos 4t + i\sin 4t) = t\sin 4t - it\cos 4t$. The imaginary part is $x_p = -t\cos 4t$.
>
> Check: $x_p' = -\cos 4t + 4t\sin 4t$, $x_p'' = 4\sin 4t + 4\sin 4t + 16t\cos 4t = 8\sin 4t + 16t\cos 4t$, so $x_p'' + 16x_p = 8\sin 4t$ ✓.

> **Solution 10.3**
>
> (a) $6\cos(3t - 2) = 6\cos\bigl(3(t - \tfrac23)\bigr)$, the original input delayed by $\tfrac23$. By time invariance the solution is delayed by $\tfrac23$: $x = \tfrac12\bigl(t - \tfrac23\bigr)\sin(3t - 2)$.
>
> (b) The input doubled, so by linearity $x = t\sin 3t$.
>
> (c) Growth like $t\sin 3t$ means $\pm 3i$ are roots, so $p(s) = m(s^2 + 9)$, $b = 0$, $k = 9m$. The RRF: $p'(3i) = 6mi$, $z_p = \dfrac{6te^{3it}}{6mi} = \dfrac{t}{mi}e^{3it}$, $x_p = \dfrac{t}{m}\sin 3t$. Setting this equal to $\tfrac12t\sin 3t$ gives $m = 2$, so $b = 0$, $k = 18$.

> **Solution 10.4**
>
> Here $\omega_0 = 5$, $F_0 = 1$, $\omega = 4.8$, $\omega_0^2 - \omega^2 = 25 - 23.04 = 1.96$. By (10.4),
>
> $x(t) = \dfrac{2}{1.96}\sin(0.1t)\sin(4.9t) = 1.0204\sin(0.1t)\sin(4.9t)$.
>
> The slow envelope $1.0204\sin 0.1t$ has maximum $1.0204$ at $0.1t = \pi/2$, $t = 15.708$. The oscillator returns to rest with zero envelope when $0.1t = \pi$, at $t = 10\pi = 31.416$. At $t = 15.708$ the resonant envelope $t/10$ equals $1.5708$, which is about 1.5 times the beat maximum. For small $t$, $1.0204\sin 0.1t \approx 0.10204t$, almost the same as $t/10$.

> **Solution 10.5**
>
> (a) $p(i\omega) = (k - \omega^2) + ib\omega$ has imaginary part $b\omega \neq 0$ for $\omega \neq 0$ when $b > 0$. So $p(i\omega) \neq 0$ and the ERF applies. (Equivalently, the characteristic roots of a damped system have negative real part, so no root is of the form $i\omega$.)
>
> (b) $p(s) = s^2 + 3s + 2 = (s + 1)(s + 2)$, $a = -1$, $p(-1) = 0$, $p'(s) = 2s + 3$, $p'(-1) = 1$. So $x_p = \dfrac{4te^{-t}}{1} = 4te^{-t}$. Check: $x_p' = 4e^{-t} - 4te^{-t}$, $x_p'' = -8e^{-t} + 4te^{-t}$. Then $x_p'' + 3x_p' + 2x_p = (-8 + 12)e^{-t} + (4 - 12 + 8)te^{-t} = 4e^{-t}$ ✓. The resonant formula applies because $a = -1$ is a simple root of $p$; the input $e^{-t}$ is itself a (decaying) mode. A decaying exponential *can* be resonant with a damped system; a sinusoid of constant amplitude cannot.

> **Solution 10.6**
>
> $m = 1$, $b = 2$, $k = 26$, $2mk = 52$, $b^2 = 4 < 52$, so a peak exists. $\omega_r = \sqrt{26 - 2^2/2} = \sqrt{24} = 4.899$ rad/s. At $\omega_r$, $k - m\omega_r^2 = 2$ and $|p|^2 = 4 + 4\cdot 24 = 100$, so $|p| = 10$ and the maximum amplitude is $10/10 = 1$. (Check with $F_0/(b\sqrt{k/m - b^2/4}) = 10/(2\cdot 5) = 1$ ✓.) Static deflection $10/26 = 0.3846$. At $\omega_0 = \sqrt{26} = 5.099$: $|p| = b\omega_0 = 10.198$, amplitude $0.9806$, slightly less than the maximum.

> **Solution 10.7**
>
> $2mk = 8$ and $b^2 = 7.84 < 8$, so a peak exists. $\omega_r = \sqrt{4 - 2.8^2/2} = \sqrt{4 - 3.92} = \sqrt{0.08} = 0.2828$. $g_{\max} = \dfrac{1}{2.8\sqrt{4 - 1.96}} = \dfrac{1}{2.8\cdot 1.4283} = 0.25005$, compared with $1/4 = 0.25$ at $\omega = 0$. The peak is real but only $0.02\%$ above the static value: practically no resonance. At $b = \sqrt8$ the vertex of the parabola $f(u)$ is at $u = 0$ so the maximum is at $\omega = 0$: no peak at positive frequency. At $b = 3$, $b^2 = 9 > 8$ and the gain decreases from $0.25$.

> **Solution 10.8**
>
> With $u = \omega^2$, $f = |p(i\omega)|^2 = m^2u^2 + (b^2 - 2mk)u + k^2$ (expand $(k - mu)^2 + b^2u$). Then $df/du = 2m^2u + (b^2 - 2mk)$. If $b^2 \ge 2mk$ this is positive for all $u > 0$, so $f$ is strictly increasing in $u$, hence in $\omega > 0$, and $g = 1/\sqrt f$ is strictly decreasing.
>
> If $b^2 < 2mk$, $\omega_r^2 = \dfrac{k}{m} - \dfrac{b^2}{2m^2} < \dfrac km = \omega_0^2$ because $b^2/(2m^2) > 0$.

> **Solution 10.9**
>
> The amplitude is $1/|p(3i)|$ with $p(3i) = (k - 9) + 6i$. It is largest when $k - 9 = 0$: $k = 9$, with amplitude $1/6 = 0.1667$ and phase lag $\operatorname{Arg}(6i) = \pi/2$. For $k = 4$: $|{-5} + 6i| = \sqrt{61} = 7.8102$, amplitude $0.1280$. For $k = 16$: $|7 + 6i| = \sqrt{85} = 9.2195$, amplitude $0.1085$.

> **Solution 10.10**
>
> $m = 1$, $b = \tfrac12$, $k = 3$, $p(i\omega) = (3 - \omega^2) + \tfrac i2\omega$.
>
> (a) $p(i) = 2 + \tfrac i2$, $|p| = \sqrt{4.25}$, $g(1) = 0.4851$.
>
> (b) $b^2 = 0.25 < 2mk = 6$. $\omega_r = \sqrt{3 - 1/8} = \sqrt{2.875} = 1.6956$. $g_{\max} = \dfrac{1}{0.5\sqrt{3 - 1/16}} = \dfrac{1}{0.5\cdot 1.7139} = 1.1669$.
>
> (c) Lag $\pi/2$ needs real part zero: $3 - \omega^2 = 0$, $\omega = \sqrt3 = 1.7321$. It is above $\omega_r$ because at $\omega_r$ the real part is $b^2/(2m) = 0.125 > 0$; the real part vanishes only at $\omega_0$.
>
> (d) $\pi/4$: $3 - \omega^2 = \omega/2$, so $\omega^2 + \omega/2 - 3 = 0$, $\omega = \dfrac{-0.5 + \sqrt{0.25 + 12}}{2} = \dfrac{-0.5 + 3.5}{2} = 1.5$. $3\pi/4$: $3 - \omega^2 = -\omega/2$, so $\omega = \dfrac{0.5 + 3.5}{2} = 2$. Check: $p(1.5i) = 0.75 + 0.75i$ (45°) and $p(2i) = -1 + i$ (135°) ✓.

> **Solution 10.11**
>
> $m = 1$, $b = 1$, $k = 9$, $p(i\omega) = (9 - \omega^2) + i\omega$, gain $g = 9/|p|$. $2mk = 18 > b^2 = 1$, so a peak exists: $\omega_r = \sqrt{9 - 1/2} = \sqrt{8.5} = 2.9155$; $g_{\max} = \dfrac{9}{1\cdot\sqrt{9 - 1/4}} = \dfrac{9}{2.9580} = 3.0426$. At $\omega = 0$: $g = 9/9 = 1$. At $\omega = 3$: $p(3i) = 3i$, $g = 9/3 = 3$, $\varphi = \pi/2$. For $45°$: $9 - \omega^2 = \omega$, $\omega^2 + \omega - 9 = 0$, $\omega = \dfrac{-1 + \sqrt{37}}{2} = 2.5414$.

> **Solution 10.12**
>
> (a) Divide numerator and denominator of $\tilde g = \dfrac{i\omega b}{(k - m\omega^2) + i\omega b}$ by $i\omega b$ to get $\tilde g = \dfrac{1}{1 - iX}$ with $X = \dfrac{k - m\omega^2}{\omega b}$ real. So $g = |\tilde g| = 1/\sqrt{1 + X^2} \le 1$, with equality iff $X = 0$, i.e. $\omega = \sqrt{k/m}$.
>
> (b) At $X = 0$, $\tilde g = 1$ so $\operatorname{Arg}\tilde g = 0$ and $\varphi = 0$.
>
> (c) $m = 2$, $b = 3$, $k = 8$, $\omega_0 = 2$. $\omega = 1$: $p(i) = 6 + 3i$, $\tilde g = \dfrac{3i}{6 + 3i} = \dfrac{3i(6 - 3i)}{45} = \dfrac{1 + 2i}{5}$, $g = \sqrt5/5 = 0.4472$, $\varphi = -\tan^{-1}2 = -1.1071$ (response leads). $\omega = 2$: $p = 6i$, $\tilde g = 6i/6i = 1$, $g = 1$, $\varphi = 0$. $\omega = 4$: $p(4i) = -24 + 12i$, $\tilde g = \dfrac{12i}{-24 + 12i} = \dfrac{12i(-24 - 12i)}{720} = 0.2 - 0.4i$, $g = 0.4472$, $\varphi = +1.1071$.
>
> (d) $X(\omega) = \dfrac{m}{b}\cdot\dfrac{\omega_0^2 - \omega^2}{\omega}$. For $\omega' = \omega_0^2/\omega$, $\omega_0^2 - \omega'^2 = \dfrac{\omega_0^2(\omega^2 - \omega_0^2)}{\omega^2}$ and dividing by $\omega' = \omega_0^2/\omega$ gives $\dfrac{\omega^2 - \omega_0^2}{\omega} = -\dfrac{\omega_0^2 - \omega^2}{\omega}$. So $X(\omega') = -X(\omega)$. Then $\tilde g(\omega') = \dfrac{1}{1 + iX} = \overline{\tilde g(\omega)}$, which has the same modulus and the opposite argument. The check in (c): $4 = \omega_0^2/1$ ✓.

> **Solution 10.13**
>
> (a) Complexify: $z'' + \tfrac12z' + 4z = 4\tilde y + \tfrac12\tilde y'$ with $\tilde y = e^{i\omega t}$. The right side is $(4 + \tfrac12i\omega)e^{i\omega t}$, so the complex gain is $\tilde g = \dfrac{4 + \tfrac12i\omega}{p(i\omega)}$. At $\omega = 2$: $p(2i) = (4 - 4) + i = i$, numerator $4 + i$, so $\tilde g = \dfrac{4 + i}{i} = (4 + i)(-i) = 1 - 4i$. The gain is $\sqrt{17} = 4.1231$ and the phase lag is $-\operatorname{Arg}(1 - 4i) = \tan^{-1}4 = 1.3258$ rad $= 76.0°$.
>
> (b) Spring only: $4/i = -4i$, gain 4. The dashpot term adds $\tfrac12i\omega/p = i/i = 1$ to the complex gain. The two contributions are a quarter-cycle apart ($-4i$ and $+1$ are perpendicular), so their magnitudes combine as $\sqrt{16 + 1}$, not $4 + 1$.
>
> (c) $\omega \to 0$: $\tilde g \to 4/4 = 1$, gain 1. $\omega \to \infty$: the numerator grows like $\tfrac12\omega$ and the denominator like $\omega^2$, so $\tilde g \sim -\dfrac{i}{2\omega} \to 0$.

> **Solution 10.14**
>
> (a) $\omega_0 = 1/\sqrt{LC} = 1/\sqrt{0.5\cdot 2\times 10^{-4}} = 1/\sqrt{10^{-4}} = 100$ rad/s; the current amplitude there is $V_0/R = V_0/20$.
>
> (b) By the analogy $V_C$ behaves like a spring-driven mass, so a peak exists iff $R^2 < 2L/C = 2\cdot 0.5/(2\times 10^{-4}) = 5000$; $R^2 = 400$ ✓. $\omega_r = \sqrt{\dfrac{1}{LC} - \dfrac{R^2}{2L^2}} = \sqrt{10^4 - \dfrac{400}{0.5}} = \sqrt{9200} = 95.92$ rad/s. The peak gain is $\dfrac{1/C}{R\sqrt{1/(LC) - R^2/(4L^2)}} = \dfrac{5000}{20\sqrt{10^4 - 400}} = \dfrac{5000}{20\cdot 97.98} = 2.5516$.
>
> (c) $R < \sqrt{2L/C} = \sqrt{5000} = 70.71\ \Omega$.

> **Solution 10.15**
>
> $\omega_0 = 1/\sqrt{0.8\cdot 2\times 10^{-5}} = 1/\sqrt{1.6\times 10^{-5}} = 250$ rad/s. There $\tilde Z = R = 40$, $I = 120/40 = 3$ A, $|V_R| = 120$ V, $|V_L| = L\omega_0 I = 0.8\cdot 250\cdot 3 = 600$ V, $|V_C| = I/(C\omega_0) = 3/(2\times 10^{-5}\cdot 250) = 600$ V. The voltage magnification is $600/120 = 5$, which equals the quality factor $Q_{\mathrm f} = L\omega_0/R = 200/40 = 5$.
>
> At $\omega = 200$: $L\omega = 160$, $1/(C\omega) = 1/(2\times 10^{-5}\cdot 200) = 250$, so $S = -90$ and $\tilde Z = 40 - 90i$. $|\tilde Z| = \sqrt{1600 + 8100} = \sqrt{9700} = 98.49\ \Omega$, $\varphi = \tan^{-1}(-90/40) = -1.1526$ rad. The current amplitude is $120/98.49 = 1.2184$ A. $\varphi < 0$, so the current *leads* the source (the capacitor dominates below $\omega_0$).

> **Solution 10.16**
>
> (a) $m \to L$, $b \to R$, $k \to 1/C$: $L = 2$ H, $R = 3\ \Omega$, $1/C = 50$ so $C = 0.02$ F.
>
> (b) Driving through the dashpot corresponds to equation (4) and $V_R$. The resonance is at $\omega_0 = \sqrt{k/m} = 1/\sqrt{LC} = \sqrt{25} = 5$ rad/s with maximum gain exactly $1$, for every $R$.
>
> (c) Driving through the spring corresponds to (3) and $V_C$. $b^2 = 9 < 2mk = 200$, so a peak exists: $\omega_r = \sqrt{25 - 9/8} = \sqrt{23.875} = 4.886$ rad/s. The peak gain is $\dfrac{k}{b\sqrt{k/m - b^2/(4m^2)}} = \dfrac{50}{3\sqrt{25 - 9/16}} = \dfrac{50}{3\cdot 4.9434} = 3.3715$.

> **Solution 10.17**
>
> $\tilde Z_R = 60$ and $\tilde Z_C = \dfrac{1}{iC\omega} = \dfrac{1}{i\cdot 12.5\times 10^{-6}\cdot 1000} = \dfrac{1}{0.0125i} = -80i$. Parallel: $\dfrac{1}{\tilde Z} = \dfrac{1}{60} + \dfrac{1}{-80i} = \dfrac{1}{60} + \dfrac{i}{80} = \dfrac{4 + 3i}{240}$, so $\tilde Z = \dfrac{240}{4 + 3i} = \dfrac{240(4 - 3i)}{25} = 38.4 - 28.8i$ and $|\tilde Z| = \sqrt{38.4^2 + 28.8^2} = 48\ \Omega$.
>
> Currents for $V_0 = 24$ V: total $24/48 = 0.5$ A, resistor $24/60 = 0.4$ A, capacitor $24/80 = 0.3$ A. The branch currents are a quarter-cycle apart, so the total amplitude is $\sqrt{0.4^2 + 0.3^2} = 0.5$ ✓.
>
> In series: $\tilde Z = 60 - 80i$, $|\tilde Z| = \sqrt{3600 + 6400} = 100\ \Omega$.

> **Solution 10.18**
>
> $S'(\omega) = L + \dfrac{1}{C\omega^2} > 0$ for all $\omega > 0$, so $S$ is strictly increasing. As $\omega \to 0^+$, $S \to -\infty$; as $\omega \to \infty$, $S \to +\infty$. So $S$ takes the value zero exactly once, where $L\omega = 1/(C\omega)$, i.e. $\omega_0 = 1/\sqrt{LC}$. Hence $S < 0$ for $\omega < \omega_0$ and $S > 0$ for $\omega > \omega_0$.
>
> The current amplitude is $V_0/\sqrt{R^2 + S^2}$, increasing exactly when $|S|$ decreases. For $\omega < \omega_0$, $S$ is negative and increasing, so $|S|$ decreases and the amplitude increases; for $\omega > \omega_0$, $S$ is positive and increasing, so $|S|$ increases and the amplitude decreases. The phase is $\varphi = \tan^{-1}(S/R)$ with $\tan^{-1}$ increasing, so $\varphi < 0$ below $\omega_0$ (the current $\sin(\omega t - \varphi)$ leads) and $\varphi > 0$ above (the current lags).

> **Solution 10.19**
>
> $b = 2\zeta\sqrt{mk} = 20\zeta$, $\omega_0 = 10$, $2mk = 200$.
>
> $\zeta = 0.1$: $b = 2$, $b^2 = 4 < 200$, so a peak exists. $\omega_r = 10\sqrt{1 - 2\cdot 0.01} = 10\sqrt{0.98} = 9.8995$; the peak of $k\,g$ is $\dfrac{1}{2\cdot 0.1\sqrt{0.99}} = 5.0252$, so $g_{\max} = 5.0252/100 = 0.050252$.
>
> $\zeta = 0.5$: $b = 10$, $b^2 = 100 < 200$. $\omega_r = 10\sqrt{0.5} = 7.0711$, $k\,g_{\max} = \dfrac{1}{\sqrt{0.75}} = 1.1547$, $g_{\max} = 0.011547$.
>
> $\zeta = 0.8$: $b = 16$, $b^2 = 256 > 200$ (equivalently $\zeta > 0.7071$), no peak; the gain decreases from $1/k = 0.01$.

> **Solution 10.20**
>
> $\omega_0 = 2\pi\cdot 7\times 10^5 = 4.3982\times 10^6$ rad/s, $C = \dfrac{1}{L\omega_0^2} = \dfrac{1}{0.5\times 10^{-6}\cdot 1.9344\times 10^{13}} = 1.0339\times 10^{-7}$ F $= 0.1034\ \mu$F, in the range $0.02$ to $0.2\ \mu$F. For the station at $800$ kHz, $\omega/\omega_0 = 8/7$, so $LC\omega^2 = (8/7)^2 = 1.3061$. Also $RC\omega = 0.1\cdot 1.0339\times 10^{-7}\cdot 2\pi\cdot 8\times 10^5 = 0.05197$. By (10.24) the ratio is $\dfrac{1 - 1.3061}{0.05197} = -5.890$ and $A/E_0 = \dfrac{1}{\sqrt{1 + 34.70}} = 0.1674$: the neighbouring station keeps about 17% of its amplitude.

> **Solution 10.21**
>
> (a) False. With force driving the peak is at $\sqrt{k/m - b^2/(2m^2)} < \sqrt{k/m}$ (and only exists if $b^2 < 2mk$).
>
> (b) False. $g = 1/\sqrt{1 + X^2} \le 1$ always (Exercise 12).
>
> (c) False. At $\omega_0$ the impedance is $R$ and the current amplitude is $V_0/R$, independent of $L$ and $C$; they set $\omega_0$ only.
>
> (d) False. The free motion oscillates iff $b < 2\sqrt{mk}$ (Chapter 7). For $\sqrt{2mk} \le b < 2\sqrt{mk}$ the free motion still oscillates (underdamped) but the forced gain has no peak. Example: $m = 1$, $k = 4$, $b = 3$: $b^2 = 9 > 8$ but $b^2 < 16$.

## 10.13 Summary

Resonance is the study of where $|p(i\omega)|$ is small. For an undamped oscillator driven exactly at its natural frequency, $p(i\omega_0) = 0$ and the response grows like $t\sin\omega_0t$, found with the resonant response formula $x_p = Bte^{at}/p'(a)$. A nearly resonant push gives beats instead. Damping makes the sinusoidal response finite, and the frequency response, gain and phase lag together describe it completely. How the response depends on the frequency depends on how the system is driven.

- RRF: if $p(a) = 0$ and $p'(a) \neq 0$ then $x_p = Bte^{at}/p'(a)$; for $x'' + \omega_0^2x = F_0\cos\omega_0t$ it gives $\dfrac{F_0}{2\omega_0}t\sin\omega_0t$.
- Undamped response: amplitude $F_0/|\omega_0^2 - \omega^2|$; rest start is $\dfrac{F_0}{\omega_0^2 - \omega^2}(\cos\omega t - \cos\omega_0t)$, a beat pattern.
- Force on the mass or driving through the spring: peak at $\omega_r = \sqrt{k/m - b^2/(2m^2)}$ iff $b^2 < 2mk$; peak gain $1/(b\sqrt{k/m - b^2/(4m^2)})$ (times $k$ for the spring).
- Varying $k$ at fixed $\omega$ gives the largest amplitude at $k = m\omega^2$.
- Driving through the dashpot: $g = b\omega/|p(i\omega)| \le 1$, peak exactly at $\omega_0$ for every $b$, in phase there.
- RLC: $LQ'' + RQ' + Q/C = V_{\text{in}}$; $V_C$ is the spring-driven analogue, $V_R$ the dashpot-driven analogue.
- Impedance: $\tilde Z_R = R$, $\tilde Z_L = iL\omega$, $\tilde Z_C = 1/(iC\omega)$; series add, parallel add reciprocals; $\tilde V = \tilde Z\tilde I$.
- Circuit resonance: current peak at $\omega_0 = 1/\sqrt{LC}$ for every $R$, amplitude $V_0/R$, zero lag.
- Damping ratio $\zeta = b/(2\sqrt{mk})$: peak iff $\zeta < 1/\sqrt2$, $\omega_r = \omega_0\sqrt{1 - 2\zeta^2}$.

## Sources

Primary source: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011, Arthur Mattuck, Haynes Miller and the 18.03SC Fall 2011 team, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ (license: Creative Commons BY-NC-SA).

- Session 18 (Pure Resonance): Introduction; The Exponential Response Formula: Resonant Case; Undamped Forced Systems; Part I extra problem on a third-order resonant equation; problem-solving video on pure resonance.
- Session 19 (Frequency Response): Introduction; Sinusoidally Driven Systems: Second Order LTI DE's; Frequency Response and Practical Resonance; Mechanical Vibration System: Driving Through the Spring; Mechanical Vibration System: Driving Through the Dashpot; Amplitude and Phase: Second Order I, II and III applet notes; problem-solving video on frequency response; Practice Problems 14; Problem Set 4, Part I (Problem 1, adapted in Worked example 10.6) and Part II (Problems 1 and 2, adapted in Worked example 10.9 and Exercises 10 and 11).
- Session 20 (Applications: LRC Circuits): Introduction; RLC Circuits; Impedance; Series RLC Circuit applet exercise; Problem Set 5, Part II (Problems 1 and 2, adapted in Worked examples 10.11, 10.15 and 10.16 and Exercises 14, 15 and 20).
- Unit 2 Exam, Questions 3(a) and 5, and solutions (adapted in Worked examples 10.3 and 10.8 and Exercises 3 and 9).
- OCW course pages for the pure resonance, frequency response and LRC circuits sessions (used for the session overviews and applet descriptions).

Author-created material beyond the course (marked in the text): the product-to-sum beat analysis and numbers of Worked example 10.4; the quadratic-in-$\omega^2$ proof of Theorem 10.2; the damping-ratio reformulation of Section 10.11 (the notes read for this chapter do not define $\zeta$); the combined spring-and-dashpot suspension gain; the quality factor remark; and the voltage-magnification numbers in Worked example 10.13. Supplementary: the correction of the existence condition $c < \sqrt{2km}$ noted in Worked example 10.6 is the author's derivation, confirmed by the applet instructions of Session 19. Worked example 10.9 also notes that the course's mathlet reading ($\omega = 1.70$, lag $43°$; Problem Set 4, Part II solution (b)) is internally inconsistent; the recomputed lag at $1.70$ is $37.4°$.
