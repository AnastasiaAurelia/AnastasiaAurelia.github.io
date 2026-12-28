## 5.1 A system with one number in it, and a signal pushed into it

A cup of coffee cools in a room whose temperature creeps up and down through the day. A tank of brine is flushed with water whose salt content changes. A capacitor is charged through a resistor from a voltage source that wobbles. A bay fills and empties through a narrow channel as the ocean tide rises and falls. These systems look unrelated, but each one is described by the same equation,

$$
x' + kx = q(t),
$$

where $x(t)$ is the quantity we care about, $k$ is a **constant** that belongs to the system (how fast it relaxes), and $q(t)$ is a signal pushed in from outside. The word *constant-coefficient* means exactly that $k$ does not change with time. Chapter 3 solved the general linear equation $x' + p(t)x = q(t)$ with an integrating factor; this chapter specialises to constant $p = k$ and asks a sharper question: **if I know what the signal looks like, can I write the answer down without doing an integral?**

The answer is yes for three families of signals that matter in practice:

- *Steps and boxes* (a switch is thrown, a heater is on for an hour). Here we solve one piece at a time and glue the pieces together.
- *Exponentials* $e^{at}$. Differentiating an exponential gives back the same exponential, so we can guess the answer and let algebra fix one unknown number. The course calls this the **method of optimism**.
- *Sinusoids* $\cos\omega t$ (a daily temperature cycle, a tide, an alternating voltage). Using Euler's formula from Chapter 4 we rewrite a cosine as the real part of $e^{i\omega t}$ and reuse the exponential answer with a complex rate. The resulting complex number tells us two physical facts at once: how much the system *shrinks* the oscillation (its **gain**) and how far it *lags behind* the input (its **phase lag**).

The last idea is the most important in the chapter, and it will return in every later system of the course: a stable linear, time-invariant system (one whose homogeneous solutions die away) driven by a sinusoid responds, after the start-up has died away, with a sinusoid of the *same frequency*, only scaled and shifted. Plotting that scale and shift against the input frequency gives the amplitude and phase response, drawn on logarithmic scales as a **Bode plot**.

This chapter follows Sessions 8 and 9 of MIT 18.03SC: the constant-coefficient equation and its models, the response to discontinuous input, then exponential input, sinusoidal input by complex replacement, and gain and phase lag with Bode plots.

## 5.2 Solving $x' + kx = q(t)$

### The problem

We want a formula for every solution of

$$
x' + kx = q(t), \qquad k \text{ a constant},
\tag{5.1}
$$

for an input $q(t)$ that is given.

### The integrating-factor solution

Chapter 3 introduced the integrating factor. For constant $k$ it is $u(t) = e^{\int k\,dt} = e^{kt}$. Let us redo the argument in this simplest case, with every step visible, because the same steps will reappear.

Multiply both sides of (5.1) by $e^{kt}$. By the product rule $\dfrac{d}{dt}\bigl(e^{kt}x\bigr) = e^{kt}x' + ke^{kt}x$, which is exactly the left-hand side:

$$
\frac{d}{dt}\bigl(e^{kt}x\bigr) = e^{kt}q(t).
$$

Integrate both sides in $t$ and divide by $e^{kt}$:

$$
x(t) = e^{-kt}\Bigl(\int e^{kt}q(t)\,dt + c\Bigr) = \underbrace{e^{-kt}\int e^{kt}q(t)\,dt}_{x_p(t)} + \underbrace{c\,e^{-kt}}_{c\,x_h(t)} .
\tag{5.2}
$$

Here $x_p$ is one **particular solution** (one solution of (5.1) with the actual input), $x_h(t) = e^{-kt}$ is the **homogeneous solution** (the system left alone, $q = 0$), and $c$ is an arbitrary constant. The general solution is $x = x_p + c\,x_h$. The decomposition is the one from Chapter 3, Section 3.7. In words: *the particular solution depends on the input and the homogeneous part depends only on the system.*

*Check with the simplest input.* If $q(t) = q_0$ is constant, then $\int e^{kt}q_0\,dt = (q_0/k)e^{kt}$, so $x = q_0/k + ce^{-kt}$. Substituting $x = q_0/k$ into (5.1) gives $0 + k\cdot q_0/k = q_0$. Correct.

### Transient and steady state when $k > 0$

If $k > 0$, the homogeneous term $ce^{-kt}$ decays to zero as $t \to \infty$. It is called the **transient**, and what remains, the particular solution, is called the **steady-state** (or long-term) solution. The constant $c$ is fixed by the initial value $x(0)$; it affects only the transient. Therefore:

> **Key idea: forgetting the past**
>
> If $k > 0$, every solution of $x' + kx = q(t)$ approaches the same long-term behaviour as $t \to \infty$, whatever the initial condition. The difference of any two solutions is a solution of the homogeneous equation, $ce^{-kt}$, and it shrinks to zero. The time scale of forgetting is $1/k$ (after time $1/k$ the difference has dropped to $1/e \approx 37\%$ of its starting size).

The course notes add a remark that is easy to miss. The steady-state solution is not unique: since all solutions approach each other, any one of them could be called "the" steady state. We just choose the simplest-looking one, for example $x_p$ with no added multiple of $e^{-kt}$.

### When $k \le 0$

If $k \le 0$, then $e^{-kt}$ does not tend to $0$ (for $k = 0$ it is the constant $1$; for $k < 0$ it grows). The homogeneous solution is not a transient, and the phrase "steady state" has no meaning in general. For example $x' - 2x = 0$ has solutions $ce^{2t}$ that blow up. Most of this chapter assumes $k > 0$, which is the case for cooling, decay, mixing and charging.

### A formula for the initial-value problem

Using the definite-integral form of Chapter 3, the solution of (5.1) with $x(t_0) = x_0$ is

$$
x(t) = x_0e^{-k(t - t_0)} + \int_{t_0}^{t} e^{-k(t - s)}q(s)\,ds .
\tag{5.3}
$$

Reading (5.3) carefully is instructive. The first term is the transient from the initial state. In the integral, the input at the earlier time $s$ is multiplied by $e^{-k(t-s)}$, which is small when $t - s$ is large: the system remembers recent input much better than old input. Section 5.4 uses this for discontinuous inputs.

## 5.3 Four models, one equation

Session 8 collects physical situations that all lead to (5.1). We recall them and give the dictionary between the physics and the symbols $k$, $q$.

#### Radioactive decay and its daughter

If radioactive matter has decay constant $k_1$, then its amount $A(t)$ satisfies $A' = -k_1A$, that is $A' + k_1A = 0$, so $A(t) = A_0e^{-k_1t}$. Suppose the decay product $B$ is itself radioactive with constant $k_2$. Then $B$ is created at rate $k_1A$ and decays at rate $k_2B$:

$$
B' = k_1A - k_2B \quad\Longleftrightarrow\quad B' + k_2B = k_1A_0e^{-k_1t}.
$$

This is (5.1) with $k = k_2$ and an *exponential input* $q(t) = k_1A_0e^{-k_1t}$, which is exactly the situation of Section 5.5.

#### Temperature: Newton's law of cooling

For a body at temperature $T(t)$ in surroundings at temperature $T_e(t)$, $T' + kT = kT_e(t)$. The input is the environment temperature $T_e$; the right-hand side is $kT_e$, which is not the same thing as the input (a distinction the course notes stress). A large $k$ means good thermal contact: the body follows the environment closely.

#### Mixing tank

A tank holds volume $V$ of salt solution. Solution with salt concentration $C_e(t)$ flows in at rate $r$ (litres per minute) and well-stirred solution flows out at the same rate $r$, so the volume stays $V$. Let $x(t)$ be the *amount* of salt. Then

$$
x' = \underbrace{rC_e(t)}_{\text{rate in}} - \underbrace{r\,\frac{x}{V}}_{\text{rate out}}
\quad\Longleftrightarrow\quad
x' + \frac{r}{V}\,x = rC_e(t).
$$

So $k = r/V$. The course notes advise taking the *amount* of salt, not the concentration, as the unknown, because amounts add while concentrations do not (2 g plus 3 g is 5 g, but mixing a 2 g/L solution with a 3 g/L solution gives something between 2 and 3 g/L). Dividing by $V$ turns the equation into one for the concentration $C = x/V$: $C' + kC = kC_e$, the same form as Newton's law of cooling. If inflow rate $r_1$ and outflow rate $r_2$ differ, the volume changes and the equation becomes $x' + (r_2/V)x = r_1C_e$ with $V$ then depending on time; the notes record this variant, but with unbalanced flows the coefficient is no longer constant. We stay with balanced flows.

#### RC circuit

A resistor $R$ and a capacitor $C$ in series with a voltage source $E(t)$ obey $R\,dI/dt + I/C = E'(t)$ for the current $I$. In terms of the charge $q$ on the capacitor ($I = dq/dt$) the equation is $R\,q' + q/C = E(t)$. Dividing by $R$: $q' + \dfrac{1}{RC}\,q = \dfrac{E(t)}{R}$, so $k = 1/(RC)$. The notes remark that in the current equation the right-hand side is $E'$ although the *input* is $E$; the input is the physical thing we control, the right-hand side is whatever the algebra produces.

> **Worked example 5.1: salting a tank**
>
> A tank holds $V = 200$ litres of pure water. Brine with concentration $0.5$ g/L flows in at $r = 10$ L/min and the stirred mixture flows out at the same rate. Find the salt amount $x(t)$ and the time at which the tank holds $90$ g.
>
> Here $k = r/V = 10/200 = 0.05$ per minute and the input is $rC_e = 10\cdot0.5 = 5$ g/min, so $x' + 0.05x = 5$, $x(0) = 0$. For a constant input $q_0 = 5$ the solution is $x = q_0/k + ce^{-kt} = 100 + ce^{-0.05t}$. From $x(0) = 0$ we get $c = -100$:
>
> $x(t) = 100\bigl(1 - e^{-0.05t}\bigr).$
>
> The steady state is $100$ g, which equals $VC_e = 200\cdot0.5$: in the long run the tank has the incoming concentration. The transient is $-100e^{-0.05t}$ and its time scale is $1/k = 20$ minutes. The tank holds $90$ g when $e^{-0.05t} = 0.1$, so $t = \ln 10/0.05 \approx 46.05$ minutes. Check at $t = 30$: $x(30) = 100(1 - e^{-1.5}) \approx 77.69$ g, which is below $90$, as it must be before $t = 46.05$.

## 5.4 Discontinuous input: steps and boxes

### The problem

Real inputs switch. A heater turns on; a valve opens at noon; the sun comes out and the air temperature jumps. An input with a jump is **discontinuous**, and (5.2) as a formula needs the integral of $e^{kt}q(t)$ over a function that is defined in pieces. The fix is natural: solve on each piece where $q$ is simple, and hand the final value of one piece to the next as its initial value. This works because the solution of a first-order linear equation is continuous even if the input has a jump (the integral in (5.3) of a bounded function is continuous). At a jump point itself the solution has a corner, and the equation holds everywhere except at the jump points; this is the meaning of "solution" for discontinuous input.

### The unit step and the unit box

For $a \ge 0$ the **unit step at $a$** is

$$
u_a(t) = \begin{cases} 0, & t < a,\\ 1, & t > a.\end{cases}
$$

(The value at $t = a$ is left undefined; books disagree on it, and the response does not care.) The **unit box on $[a, b]$**, with $0 \le a < b$, written $u_{ab}(t)$, equals $1$ for $a \le t \le b$ and $0$ otherwise. Evidently $u_{ab} = u_a - u_b$ except at the two jump points.

### Response to a step

The course's example is a root-beer cooler: $y' + ky = kf(t)$, where $y$ is the cooler's temperature and $f(t)$ the air temperature. The sun comes out at time $a$ and the air jumps from $0$ to $20$, so $f = 20u_a$; the cooler starts at $y(0) = 0$.

- For $t < a$ the input is $0$ and $y(0) = 0$, so $y = 0$ (the zero function solves the homogeneous equation with zero start).
- For $t \ge a$ the equation is $y' + ky = 20k$ with $y(a) = 0$. Its solutions are $y = 20 + ce^{-kt}$; the condition $y(a) = 0$ gives $c = -20e^{ka}$, hence $y = 20 - 20e^{-k(t-a)}$.

Assembled:

$$
y(t) = \begin{cases} 0, & 0 \le t < a,\\ 20 - 20e^{-k(t-a)}, & t \ge a.\end{cases}
\tag{5.4}
$$

The response is the response to a step at time $0$, namely $20(1 - e^{-kt})$, **translated $a$ units to the right**. This is time invariance, which Chapter 6 develops in general: since $k$ is constant, delaying the input delays the output by the same amount.

### Response to a box

Now let the air be hot only during $[a, b]$, so the air temperature is $f = 20u_{ab}$ and the equation is $y' + ky = 20k\,u_{ab}(t)$, $y(0) = 0$. The course lists three ways: (a) write $u_{ab} = u_a - u_b$ and use (5.4) with superposition; (b) put $u_{ab}$ in the definite-integral formula (5.3); (c) solve in two steps. We follow (c) and leave (a) to Exercise 6.

For $t \le b$ the input equals $20u_a$, so (5.4) holds up to $t = b$, and in particular $y(b) = 20 - 20e^{-k(b-a)}$. For $t > b$ the input is $0$, so the equation is the decay equation $y' + ky = 0$ and $y = ce^{-kt}$. Matching at $t = b$: $ce^{-kb} = 20 - 20e^{-k(b-a)}$, so $c = 20e^{kb} - 20e^{ka}$ and

$$
y(t) = 20\bigl(e^{kb} - e^{ka}\bigr)e^{-kt} = 20e^{-k(t-b)} - 20e^{-k(t-a)}, \qquad t \ge b.
\tag{5.5}
$$

> **Worked example 5.2: a heat pulse**
>
> Take $k = 0.5$ per hour, $a = 2$, $b = 5$ hours, input $20u_{ab}$, $y(0) = 0$. Then:
>
> - for $0 \le t < 2$: $y = 0$;
> - for $2 \le t \le 5$: $y = 20 - 20e^{-0.5(t-2)}$; for example at $t = 4$, $y = 20 - 20e^{-1} \approx 12.64$;
> - at $t = 5$: $y(5) = 20 - 20e^{-1.5} \approx 15.54$, the largest value reached;
> - for $t \ge 5$: $y = 20e^{-0.5(t-5)} - 20e^{-0.5(t-2)}$; at $t = 8$ this is $20e^{-1.5} - 20e^{-3} \approx 4.463 - 0.996 = 3.467$.
>
> Both pieces give $15.54$ at $t = 5$ (the second: $20 - 20e^{-1.5}$), so the response is continuous even though the input jumps.

<!-- visual:f5-2 -->

The figure shows the input (a box of height 20 on $[2, 5]$) and the response of Worked example 5.2. Notice three things: the response does not jump when the input does; it climbs like a saturating exponential while the box is on and decays like $e^{-kt}$ after the box ends; and it is still positive long after the input stopped, because the system remembers.

> **Warning: input, response and right-hand side**
>
> In $y' + ky = kq$ the signal $q$ is multiplied by $k$ on the right. The output tends toward $q$ itself (here $20$), because the steady state of $y' + ky = kq_0$ is $q_0$. If you instead write $y' + ky = q$, the steady state is $q/k$. Always say which function you call the input.

## 5.5 Exponential input: the method of optimism

### The problem

Sections 5.2 to 5.4 needed an integral or a piecewise argument. For an exponential input we can avoid integration entirely.

### Why guessing works

The derivative of $e^{rt}$ is $re^{rt}$: differentiation reproduces exponentials. If the right-hand side of $x' + kx = e^{at}$ is an exponential, then the left-hand side will also be an exponential *of the same rate* whenever $x$ is. The inspired guess (the course's "method of optimism") is therefore $x_p(t) = Ae^{at}$ with an unknown number $A$. Substituting:

$$
x_p' + kx_p = aAe^{at} + kAe^{at} = (a + k)Ae^{at}.
$$

This must equal $e^{at}$ for all $t$, so $(a + k)A = 1$. If $a + k \ne 0$,

$$
\boxed{\,x_p(t) = \frac{1}{a + k}\,e^{at}\,}
\qquad\text{solves}\qquad x' + kx = e^{at}.
\tag{5.6}
$$

For an input $Be^{at}$ multiply by $B$ (superposition): $x_p = \dfrac{B}{a + k}e^{at}$. The factor $1/(a + k)$ is the number by which the system scales an exponential of rate $a$.

> **Worked example 5.3: the course's first example, and an initial condition**
>
> Solve $x' + 2x = 4e^{3t}$. Try $x_p = Ae^{3t}$. Then $x_p' + 2x_p = 3Ae^{3t} + 2Ae^{3t} = 5Ae^{3t}$, which must equal $4e^{3t}$: $5A = 4$, $A = 4/5$. The homogeneous equation $x' + 2x = 0$ has solution $x_h = Ce^{-2t}$, so
>
> $x(t) = \tfrac45 e^{3t} + Ce^{-2t}.$
>
> For $x(0) = 1$: $1 = \tfrac45 + C$, so $C = \tfrac15$ and $x = \tfrac45e^{3t} + \tfrac15e^{-2t}$. Check: $x' = \tfrac{12}{5}e^{3t} - \tfrac25e^{-2t}$, $2x = \tfrac85e^{3t} + \tfrac25e^{-2t}$, sum $= 4e^{3t}$. And $x(0) = 4/5 + 1/5 = 1$.

Notice that the answer did not require any integration, and that the unwanted constant is handled by the same decomposition $x = x_p + x_h$: any single particular solution plus the full homogeneous family gives the whole solution set. The reason is the superposition principle of Chapter 3: the difference of two solutions of the inhomogeneous equation solves the homogeneous one.

### Negative rates and complex rates

Equation (5.6) was derived without assuming $a > 0$. For a decaying input, $x' + 3x = 6e^{-t}$ has $x_p = \dfrac{6}{-1 + 3}e^{-t} = 3e^{-t}$; check: $-3e^{-t} + 9e^{-t} = 6e^{-t}$. Remarkably, the derivation does not even need $a$ to be real. If $a = i\omega$ then $e^{at} = e^{i\omega t}$ is a complex-valued function (Chapter 4, Section 4.7), differentiation still gives $(i\omega)e^{i\omega t}$, and the same algebra gives $x_p = \dfrac{1}{k + i\omega}e^{i\omega t}$. This is the key to the sinusoidal case in Section 5.6.

The course's Problem Set 2 asks for exactly this: for $x' + 2x = e^{3it}$ the guess $Be^{3it}$ gives $B(3i + 2) = 1$, so $B = \dfrac{1}{2 + 3i} = \dfrac{2 - 3i}{13}$ (multiply numerator and denominator by the conjugate $2 - 3i$; the denominator becomes $2^2 + 3^2 = 13$).

> **Warning: the case $a + k = 0$ (resonance)**
>
> If $a = -k$ the equation $(a + k)A = 1$ reads $0 = 1$ and the guess fails. This happens when the input is itself a solution of the homogeneous equation, for example $x' + 2x = e^{-2t}$. The problem-solving video of Session 8 shows the same thing with the integrating factor: for $x' + kx = e^{-5t}$ the integral of $e^{kt}e^{-5t}$ is $e^{(k-5)t}/(k-5)$ unless $k = 5$, and then it is just $t$, giving the extra factor $t$ ("forcing on resonance"). The right guess is $x_p = Ate^{-kt}$: here $x_p' + kx_p = Ae^{-kt} - kAte^{-kt} + kAte^{-kt} = Ae^{-kt}$, so $A = 1$ and $x_p = te^{-kt}$ solves $x' + kx = e^{-kt}$. Exercise 8 asks you to confirm this. The general theory of this exceptional case belongs to later chapters; in this chapter we assume $a + k \ne 0$ whenever we use (5.6).

> **Key idea: exponential response**
>
> For $x' + kx = Be^{at}$ with $a + k \ne 0$, one particular solution is $x_p = \dfrac{B}{a + k}e^{at}$, and the general solution adds $Ce^{-kt}$. No integral is needed. The number $1/(a + k)$ is $1/p(a)$ where $p(s) = s + k$ is the characteristic polynomial of $x' + kx = 0$; the same pattern, with a higher-degree polynomial, will solve higher-order equations in later chapters.

## 5.6 Sinusoidal input and complex replacement

### The problem

A cosine input $B\cos\omega t$ is not an exponential in the real sense, so (5.6) does not apply directly. The guess $A\cos\omega t$ fails at once: its derivative is a sine, which the right-hand side does not contain, and one would have to guess $A\cos\omega t + A_2\sin\omega t$ and solve two equations for two unknowns. There is a cleaner way, which is also the way that exposes gain and phase. Euler's formula (Chapter 4) says $e^{i\omega t} = \cos\omega t + i\sin\omega t$, so $\cos\omega t$ is the real part of an exponential, and exponentials are exactly what Section 5.5 can handle.

### Complex replacement

Consider the real equation $x' + kx = B\cos\omega t$ with real constants $k$, $B$, $\omega$. Introduce a companion unknown $y$ solving the same equation with the *sine* as input, $y' + ky = B\sin\omega t$, and combine them into the complex unknown $z = x + iy$. Adding the first equation to $i$ times the second:

$$
z' + kz = B\cos\omega t + iB\sin\omega t = Be^{i\omega t}.
\tag{5.7}
$$

> **Theorem 5.1 (complex replacement)**
>
> Let $k$, $B$, $\omega$ be real. If $z(t)$ is any complex-valued solution of $z' + kz = Be^{i\omega t}$, then $x = \operatorname{Re}z$ solves $x' + kx = B\cos\omega t$ and $y = \operatorname{Im}z$ solves $y' + ky = B\sin\omega t$.

**Proof.** Write $z = x + iy$ with $x$, $y$ real functions. Since $k$ is real, $z' + kz = (x' + kx) + i(y' + ky)$, with real part $x' + kx$ and imaginary part $y' + ky$. The right-hand side $B\cos\omega t + iB\sin\omega t$ has real part $B\cos\omega t$ and imaginary part $B\sin\omega t$. Two complex numbers are equal exactly when their real parts and imaginary parts agree; comparing parts gives both real equations. ∎

The proof never used the particular form of the right-hand side, only that $k$ is real. So the same argument gives a slightly more general statement, which we will need when the input has a complex amplitude: *if $k$ is real and $z' + kz = F(t)$ for some complex-valued input $F$, then $\operatorname{Re}z$ solves $x' + kx = \operatorname{Re}F(t)$ and $\operatorname{Im}z$ solves $y' + ky = \operatorname{Im}F(t)$.* For example, $F(t) = (B - iC)e^{i\omega t}$ with real $B$, $C$ has real part $B\cos\omega t + C\sin\omega t$ (Exercise 13).

The hypothesis that $k$ is *real* is essential. If $k$ were complex, $kz$ would mix real and imaginary parts and the separation in the proof would fail. Linearity is equally essential: the left-hand side $z' + kz$ splits into a real-part equation and an imaginary-part equation only because it is built from $z$ by differentiation and multiplication by a real number, both of which act separately on real and imaginary parts. A term such as $z^2$ would mix them. The practical rule is: **replace the cosine by $e^{i\omega t}$, solve, take the real part at the very end.** Taking the real part earlier (for example of $e^{i\omega t}$ alone while keeping a complex factor) gives wrong answers, because $\operatorname{Re}(uv) \ne \operatorname{Re}(u)\operatorname{Re}(v)$ in general.

### A fully worked example, both ways

> **Worked example 5.4: $x' + 2x = 2\cos 2t$**
>
> *Replace.* $\cos 2t = \operatorname{Re}e^{2it}$, so consider $z' + 2z = 2e^{2it}$ and later take $x = \operatorname{Re}z$.
>
> *Solve with exponential input.* Try $z_p = Ae^{2it}$. Then $z_p' + 2z_p = 2iAe^{2it} + 2Ae^{2it} = (2 + 2i)Ae^{2it}$, which must equal $2e^{2it}$. So $(2 + 2i)A = 2$ and $A = \dfrac{1}{1 + i}$, giving $z_p = \dfrac{e^{2it}}{1 + i}$.
>
> *Take the real part, polar method.* The number $1 + i$ has modulus $\sqrt2$ and argument $\pi/4$ (it lies in the first quadrant with equal real and imaginary parts), so $1 + i = \sqrt2\,e^{i\pi/4}$. Then
>
> $z_p = \frac{e^{2it}}{\sqrt2\,e^{i\pi/4}} = \frac{1}{\sqrt2}e^{i(2t - \pi/4)} = \frac{1}{\sqrt2}\bigl(\cos(2t - \tfrac\pi4) + i\sin(2t - \tfrac\pi4)\bigr),$
>
> so $x_p = \operatorname{Re}z_p = \dfrac{1}{\sqrt2}\cos\bigl(2t - \tfrac\pi4\bigr)$.
>
> *Take the real part, Cartesian method.* Remove the complex denominator with the conjugate:
>
> $z_p = \frac{e^{2it}}{1 + i}\cdot\frac{1 - i}{1 - i} = \frac{(\cos 2t + i\sin 2t)(1 - i)}{2} = \frac{\bigl(\cos 2t + \sin 2t\bigr) + i\bigl(\sin 2t - \cos 2t\bigr)}{2},$
>
> since $(\cos 2t + i\sin 2t)(1 - i) = \cos 2t - i\cos 2t + i\sin 2t + \sin 2t$ (using $-i\cdot i = +1$). The real part is $x_p = \tfrac12(\cos 2t + \sin 2t)$.
>
> *The two answers agree.* With $\cos(\theta - \pi/4) = \tfrac{\sqrt2}{2}(\cos\theta + \sin\theta)$ we get $\tfrac{1}{\sqrt2}\cos(2t - \pi/4) = \tfrac{1}{\sqrt2}\cdot\tfrac{\sqrt2}{2}(\cos2t + \sin2t) = \tfrac12(\cos2t + \sin2t)$. (This is the sinusoidal identity of Chapter 4, Theorem 4.2, with $a = b = 1/2$: amplitude $\sqrt{a^2 + b^2} = 1/\sqrt2$ and angle $\pi/4$.)
>
> *Direct check in the original equation.* $x_p' = -\sin2t + \cos2t$ and $2x_p = \cos2t + \sin2t$; their sum is $2\cos2t$. ✓.
>
> *General solution.* Add the homogeneous solution: $x(t) = \dfrac{1}{\sqrt2}\cos\bigl(2t - \tfrac\pi4\bigr) + Ce^{-2t}$. With $x(0) = 0$: $x_p(0) = \tfrac12$, so $C = -\tfrac12$. (As a by-product, the imaginary part $y_p = \tfrac12(\sin2t - \cos2t)$ solves $y' + 2y = 2\sin2t$.)

Both methods are correct. The Cartesian answer is a sum of a cosine and a sine and hides its amplitude and timing. The polar answer, $\tfrac{1}{\sqrt2}\cos(2t - \pi/4)$, displays them: the output oscillates with amplitude $1/\sqrt2 \approx 0.707$ and its peaks come $\pi/4$ radians after those of $\cos2t$. The course asks you to learn the polar method well precisely because it is "easier to interpret". We use it from now on, and fall back on the Cartesian form only when a cosine-plus-sine form is wanted.

<!-- visual:f5-1 -->

The figure draws the general solution of Worked example 5.4 for three initial values, together with the steady-state sinusoid. Notice that every curve starts at its own value, bends toward the thick steady-state curve within a couple of time units (the transient $Ce^{-2t}$ has time scale $1/k = 0.5$), and then lies on top of it. This is Section 5.2's "forgetting the past": no initial condition changes the long-term sinusoid.

## 5.7 The general case: complex gain, gain and phase lag

### The problem

Worked example 5.4 was one equation. Engineers need to know, for a *family* of systems (every $k$) and a *family* of inputs (every $\omega$), how large the output is and when it peaks. We now redo the computation with letters. The answer will be a pair of formulas that every later chapter reuses.

### Derivation

Solve $x' + kx = B\cos\omega t$ where $k$, $\omega$ and $B$ are positive. Replace: $z' + kz = Be^{i\omega t}$, $x = \operatorname{Re}z$. Try $z_p = Ae^{i\omega t}$:

$$
z_p' + kz_p = i\omega Ae^{i\omega t} + kAe^{i\omega t} = (k + i\omega)Ae^{i\omega t} \overset{!}{=} Be^{i\omega t},
$$

so $A = \dfrac{B}{k + i\omega}$ and $z_p = \dfrac{B}{k + i\omega}e^{i\omega t}$. (Note $k + i\omega \ne 0$ because $k > 0$: no resonance trouble.) The complex number $k + i\omega$ has real part $k > 0$ and imaginary part $\omega > 0$, so it lies in the first quadrant. In polar form

$$
k + i\omega = \sqrt{k^2 + \omega^2}\;e^{i\varphi}, \qquad \varphi = \tan^{-1}\!\frac{\omega}{k}\in\bigl(0, \tfrac\pi2\bigr).
\tag{5.8}
$$

The inverse tangent returns an angle in $(-\pi/2, \pi/2)$, and this is the correct angle only because the point is in the first quadrant (Chapter 4, Section 4.4: in general one must name the quadrant, or use $\operatorname{atan2}$). Then

$$
z_p = \frac{Be^{i\omega t}}{\sqrt{k^2 + \omega^2}\,e^{i\varphi}} = \frac{B}{\sqrt{k^2 + \omega^2}}\,e^{i(\omega t - \varphi)},
$$

and taking the real part,

$$
\boxed{\,x_p(t) = \frac{B}{\sqrt{k^2 + \omega^2}}\cos(\omega t - \varphi), \qquad \varphi = \tan^{-1}\frac{\omega}{k}.\,}
\tag{5.9}
$$

The general solution is $x = x_p + Ce^{-kt}$. In Cartesian form, using $\dfrac{1}{k + i\omega} = \dfrac{k - i\omega}{k^2 + \omega^2}$,

$$
x_p(t) = \frac{B\,\bigl(k\cos\omega t + \omega\sin\omega t\bigr)}{k^2 + \omega^2}.
\tag{5.10}
$$

(Multiply out $(k - i\omega)(\cos\omega t + i\sin\omega t)$: its real part is $k\cos\omega t + \omega\sin\omega t$.) The two forms agree by the sinusoidal identity: $a = Bk/(k^2 + \omega^2)$, $b = B\omega/(k^2 + \omega^2)$ give $A = \sqrt{a^2 + b^2} = B/\sqrt{k^2 + \omega^2}$, $\cos\varphi = k/\sqrt{k^2 + \omega^2}$, $\sin\varphi = \omega/\sqrt{k^2 + \omega^2}$, consistent with (5.8).

*Sanity check with Worked example 5.4.* There $k = 2$, $\omega = 2$ and the input was $2\cos2t$, so $B = 2$: amplitude $2/\sqrt{4 + 4} = 1/\sqrt2$ and $\varphi = \tan^{-1}(2/2) = \pi/4$. ✓. *Second check, by letting $\omega \to 0$:* a very slow input is nearly constant $B$, whose steady state is $B/k$; (5.9) gives amplitude $B/\sqrt{k^2} = B/k$ and phase lag $0$. ✓

### Complex gain

The number we divided by is worth naming. Take the unit complex input $e^{i\omega t}$, that is, $B = 1$. The exponential response is $z_p = H(\omega)e^{i\omega t}$ with

$$
H(\omega) = \frac{1}{k + i\omega}.
\tag{5.11}
$$

$H(\omega)$ is the **complex gain** of $x' + kx = (\text{input})$: the complex number by which the system multiplies the input $e^{i\omega t}$. Write it in polar form,

$$
H(\omega) = |H(\omega)|\,e^{i\arg H(\omega)}, \qquad |H| = \frac{1}{\sqrt{k^2 + \omega^2}},\quad \arg H = -\varphi .
$$

(The reciprocal of $\sqrt{k^2 + \omega^2}\,e^{i\varphi}$ is $\tfrac{1}{\sqrt{k^2+\omega^2}}\,e^{-i\varphi}$; this is the polar rule for reciprocals from Chapter 4.) Then for a general input $B\cos\omega t = \operatorname{Re}(Be^{i\omega t})$ the response is $\operatorname{Re}\bigl(BH e^{i\omega t}\bigr) = B|H|\cos(\omega t + \arg H)$. Comparing with (5.9):

> **Key idea: what the complex gain says**
>
> - The **modulus** $|H|$ is the factor by which the amplitude of the input is multiplied.
> - The **argument** $\arg H$ is the (negative of the) phase lag: $\varphi = -\arg H$, so the output peaks later than the input by $\varphi/\omega$ units of time.
>
> One complex number holds both facts. The factor $e^{i\omega t}$ is not in the gain; it just carries the oscillation along.

<!-- visual:f5-3 -->

The figure draws the complex plane. The point $k + i\omega$ and the right triangle with legs $k$ and $\omega$ make $\varphi$ visible as an angle, and the modulus $\sqrt{k^2 + \omega^2}$ as the hypotenuse. The reciprocal $H = 1/(k + i\omega)$ is the same direction reflected through the real axis and the length inverted. Look at what changes when $\omega$ grows: the point climbs vertically, the hypotenuse lengthens (so the gain shrinks) and the angle $\varphi$ grows toward $\pi/2$.

> **Worked example 5.5: reading gain and lag from numbers**
>
> Solve $x' + 3x = 10\cos4t$. Here $k = 3$, $\omega = 4$, $B = 10$. Then $k^2 + \omega^2 = 25$, so $\sqrt{k^2 + \omega^2} = 5$ and $k + 4i$ has modulus $5$ and angle $\varphi = \tan^{-1}(4/3) \approx 0.9273$ rad $\approx 53.13^\circ$ (the 3-4-5 triangle). By (5.9),
>
> $x_p(t) = \frac{10}{5}\cos(4t - 0.9273) = 2\cos(4t - 0.9273).$
>
> The output has amplitude $2$ against input amplitude $10$. Its peaks lag the input's by $\varphi/\omega = 0.9273/4 \approx 0.2318$ time units. In Cartesian form (5.10): $x_p = \tfrac{10}{25}(3\cos4t + 4\sin4t) = 1.2\cos4t + 1.6\sin4t$, and indeed $\sqrt{1.2^2 + 1.6^2} = \sqrt{4} = 2$ with $\tan^{-1}(1.6/1.2) = 0.9273$. Direct check of the ODE at $t = 0$: $x_p(0) = 1.2$, $x_p'(0) = 4\cdot1.6 = 6.4$ (since $x_p' = -4.8\sin4t + 6.4\cos4t$), so $x_p' + 3x_p = 6.4 + 3.6 = 10 = 10\cos0$. ✓

### Sine input and sums of inputs

By Theorem 5.1 the same complex solution also solves the sine problem through its imaginary part. For $x' + kx = B\sin\omega t$ the response is $\operatorname{Im}z_p = \dfrac{B}{\sqrt{k^2 + \omega^2}}\sin(\omega t - \varphi)$, with the same gain and the same phase lag, or in Cartesian form $\dfrac{B(k\sin\omega t - \omega\cos\omega t)}{k^2 + \omega^2}$. (Practice Problems 8 check this for $k = 2$, $\omega = 2$: the cosine problem gives $(\cos2t + \sin2t)/4$ and the sine problem gives $(\sin2t - \cos2t)/4$.) Since the equation is linear, any combination of a cosine and a sine of the same frequency can be handled by superposition. The problem-solving video of Session 9 does $x' + kx = \cos\omega t + 3\sin\omega t$ this way: the particular solution is the cosine response plus three times the sine response,

$$
x_p = \frac{(k\cos\omega t + \omega\sin\omega t) + 3(k\sin\omega t - \omega\cos\omega t)}{k^2 + \omega^2}
= \frac{(k - 3\omega)\cos\omega t + (\omega + 3k)\sin\omega t}{k^2 + \omega^2}.
$$

> **Worked example 5.6: cosine plus three sines**
>
> Take $k = 2$, $\omega = 1$. Then $k^2 + \omega^2 = 5$ and
>
> $x_p = \frac{(2 - 3)\cos t + (1 + 6)\sin t}{5} = \frac{-\cos t + 7\sin t}{5}.$
>
> The combined input $\cos t + 3\sin t$ has amplitude $\sqrt{1 + 9} = \sqrt{10}$, and the gain at $\omega = 1$ is $1/\sqrt5$, so the output amplitude should be $\sqrt{10}/\sqrt5 = \sqrt2$. Indeed $\sqrt{(1/5)^2 + (7/5)^2} = \sqrt{50}/5 = \sqrt2$. ✓ Check in the ODE at $t = 0$: $x_p(0) = -\tfrac15$, $x_p'(0) = \tfrac75$, and $x_p' + 2x_p = \tfrac75 - \tfrac25 = 1 = \cos0 + 3\sin0$. ✓

## 5.8 The language of gain and phase lag

### The problem

Section 5.7 produced the formulas. To use them across a whole course (and across physics and engineering) we need agreed names for the parts, and a clear sense of what is scaled and what is shifted.

### Terminology

Following the course notes, take the equation in the *normalised* form $x' + kx = kB\cos\omega t$, in which the signal enters multiplied by the same $k$. By (5.9) with $B$ replaced by $kB$ it has particular solution

$$
x(t) = \frac{kB}{\sqrt{k^2 + \omega^2}}\cos(\omega t - \varphi) = gB\cos(\omega t - \varphi), \qquad g = \frac{k}{\sqrt{k^2 + \omega^2}}.
\tag{5.12}
$$

The vocabulary:

- $B\cos\omega t$ is the **input** (input signal); $B$ is the **input amplitude**; $\omega$ is the input **circular frequency** (radians per unit time; the period is $2\pi/\omega$).
- $x(t)$, the particular solution, is the **output** or **response**.
- $g$ is the **gain** or **amplitude response**: output amplitude divided by input amplitude. The input amplitude is scaled by $g$ to give the output amplitude $gB$.
- $\varphi$ is the **phase lag**: the output $\cos(\omega t - \varphi)$ is the input shifted *later* in time by $\varphi/\omega$ (the **time lag**), because $\cos(\omega t - \varphi) = \cos\bigl(\omega(t - \varphi/\omega)\bigr)$ peaks when $t = \varphi/\omega$ rather than at $t = 0$.

Two cautions. First, the gain depends on how the equation is normalised. For the unnormalised equation $x' + kx = B\cos\omega t$ the output amplitude is $B/\sqrt{k^2 + \omega^2}$, so the ratio of output amplitude to input amplitude is $1/\sqrt{k^2 + \omega^2}$, which is the modulus of (5.11); it equals $g/k$. The normalised form is the natural one in the temperature and tide models (the system follows the input exactly, $g = 1$, when the input does not vary), while the unnormalised $|H|$ is the one that generalises to equations with a general left side. Always check which equation a gain refers to. Second, "lag" is a *positive* quantity here. In terms of the complex gain, $\varphi = -\arg H$.

### Limiting behaviour

Fix $k > 0$ and vary $\omega$, so the system is the same and only the input frequency changes; write $g(\omega)$ and $\varphi(\omega)$ to stress this. From $g = k/\sqrt{k^2 + \omega^2}$ and $\varphi = \tan^{-1}(\omega/k)$:

| Frequency | Gain $g(\omega)$ | Phase lag $\varphi(\omega)$ | Meaning |
|---|---|---|---|
| $\omega \to 0$ (very slow input) | $\to 1$ | $\to 0$ | The system follows the input exactly: it has time to catch up |
| $\omega = k$ | $1/\sqrt2 \approx 0.7071$ | $\pi/4$ ($45^\circ$) | The "corner": the input period is $2\pi/k$ |
| $\omega \to \infty$ (very fast input) | $\approx k/\omega \to 0$ | $\to \pi/2$ ($90^\circ$) | The system cannot keep up; the oscillation is averaged out |

The gain decreases steadily from $1$ toward $0$, and the phase lag increases steadily from $0$ toward a quarter of a period. In the tide story of the course's Mathlet, narrowing the channel (small $k$) makes the bay respond sluggishly to the ocean: lower gain, larger lag. The system is a **low-pass filter**: it passes slow oscillations and blocks fast ones. The language of "filter" is standard in engineering and is the author's gloss here, not the course's.

> **Worked example 5.7: a building follows the outside temperature**
>
> Beyond the course (an author-created application of the course's cooling model). A building's interior temperature $T$ (in degrees Celsius) obeys Newton's law $T' + kT = kT_e(t)$ with $k = 0.2$ per hour. The outside temperature is $T_e(t) = 15 + 6\cos(\omega t)$, where $\omega = 2\pi/24 = \pi/12 \approx 0.2618$ rad/h and $t$ is measured in hours from the daily outside maximum.
>
> By superposition treat the two parts of the input separately. The constant part $15$ gives the constant solution $T = 15$ (check: $0 + 0.2\cdot15 = 0.2\cdot15$). For the cosine part, in the normalised form (5.12), with input amplitude $B = 6$:
>
> $g = \frac{0.2}{\sqrt{0.2^2 + 0.2618^2}} = \frac{0.2}{0.3295} \approx 0.6071, \qquad \varphi = \tan^{-1}\!\frac{0.2618}{0.2} \approx 0.9184\ \text{rad}\ (52.6^\circ).$
>
> The interior swings $6g \approx 3.64$ degrees either side of $15$ and its daily maximum comes $\varphi/\omega \approx 3.51$ hours after the outside maximum:
>
> $T_p(t) = 15 + 3.642\cos\bigl(\omega t - 0.9184\bigr).$
>
> The transient has time scale $1/k = 5$ hours, so after a day or so the memory of the initial temperature is gone ($e^{-0.2\cdot24} \approx 0.008$). The building shrinks the daily swing from $\pm6$ to $\pm3.6$ and delays it by about three and a half hours. A bigger $k$ (a thinner wall) would give $g$ nearer $1$ and a shorter delay.

## 5.9 Amplitude and phase response curves, and Bode plots

### The problem

The pair $(g(\omega), \varphi(\omega))$ is a complete description of how the system responds to *every* sinusoid, after start-up. Two graphs hold the same information: **gain against $\omega$** (the amplitude response curve) and **phase lag against $\omega$** (the phase response curve). The course's notes plot $g(\omega)$ and $-\varphi(\omega)$ for $k = 0.25, 0.5, 0.75, 1, 1.25, 1.5$ over $0 \le \omega \le 3$. Our figure draws the same family.

<!-- visual:f5-4 -->

Look at how the curves fan out. For every $k$ the gain starts at $1$ at $\omega = 0$ and decreases toward $0$; a larger $k$ keeps the gain near $1$ over a wider range of frequencies, because a system with strong coupling can follow faster signals. The phase lag starts at $0$ and rises toward $\pi/2$, and a larger $k$ delays the rise. In each curve the "knee" sits at $\omega = k$, where the gain is $1/\sqrt2$ and the lag is $\pi/4$.

### One curve for all $k$

Divide numerator and denominator of $g$ by $k$:

$$
g(\omega) = \frac{1}{\sqrt{1 + (\omega/k)^2}}, \qquad \varphi(\omega) = \tan^{-1}\frac{\omega}{k}.
$$

Both depend on $\omega$ only through the ratio $\omega/k$. Changing $k$ therefore stretches the frequency axis and nothing else: all the curves of the figure are the same curve with the $\omega$-axis rescaled by $k$. Dimensionally this is natural: $k$ and $\omega$ both have units of 1/time, and the ratio is a pure number.

### Bode plots

A **Bode plot** displays the same two functions on logarithmic scales: $\log g(\omega)$ and $-\varphi(\omega)$ plotted against $\log\omega$. (The course says "technically" this is what Bode plots are; its own curves are the same data on linear axes.) Logarithms turn products into sums and let us see a huge range of frequencies in one picture. Their advantage is concrete here:

- For $\omega \ll k$: $g \approx 1$, so $\log g \approx 0$: a horizontal line.
- For $\omega \gg k$: $g \approx k/\omega$, so $\log g \approx \log k - \log\omega$, a straight line of slope $-1$ against $\log\omega$ (in decibels, $20\log_{10}g$ falls by about $20$ dB for each tenfold increase in frequency).
- The two lines cross at $\omega = k$, the **corner frequency**. The true curve passes there at $g = 1/\sqrt2$, about $3$ dB below the point where the two asymptotes meet (which is at $g = 1$, $0$ dB): $20\log_{10}(1/\sqrt2) \approx -3.01$ dB.

(Decibels are standard engineering vocabulary and are the author's addition; the course only says $\log g$.) The phase curve is also easy to remember: $\varphi$ is $\pi/4$ at $\omega = k$, about $5.7^\circ$ at $\omega = k/10$ and about $84.3^\circ$ at $\omega = 10k$ (because $\tan^{-1}0.1 = 5.71^\circ$ and $\tan^{-1}10 = 84.29^\circ$).

The course states plainly that it concentrates more on the amplitude response than the phase response: "the phase response is important, we just won't have time to explore it". For this first-order equation the amplitude response is simple: from $1$ down to $0$. For second-order systems later in the course the amplitude response can have a peak (resonance), and then its shape is the main object of study.

<!-- visual:i5-2 -->

Move the frequency marker along the Bode curves and read the gain in the two scalings. Notice the straight-line asymptotes: far above the corner, the exact curve hugs the slope $-1$ line. Change $k$ and notice that only the corner moves; the shape of the curve does not change, as the previous subsection predicted.

> **Worked example 5.8: a few points on the Bode plot for $k = 2$**
>
> Evaluate $g(\omega) = 2/\sqrt{4 + \omega^2}$ and $\varphi = \tan^{-1}(\omega/2)$:
>
> | $\omega$ | $g$ | $\varphi$ (rad) | $20\log_{10}g$ (dB) |
> |---|---|---|---|
> | $0.5$ | $0.9701$ | $0.2450$ | $-0.26$ |
> | $2$ (corner) | $0.7071$ | $0.7854$ | $-3.01$ |
> | $8$ | $0.2425$ | $1.3258$ | $-12.30$ |
>
> At $\omega = 8$ the asymptote $k/\omega = 0.25$ is within about $3\%$ of the true gain $0.2425$ (the two differ by $0.0075$). At $\omega = 0.5$, a quarter of the corner frequency, the system is almost transparent: gain $0.97$, lag $14^\circ$.

## 5.10 Exploring first-order response, and problems with sinusoidal input

### The Mathlet "Amplitude and Phase: First Order"

The course illustrates these formulas with an interactive Mathlet, whose demonstration video tells a story: the ocean (blue) is connected through a channel to a bay (yellow). The ocean level is the input, a sinusoid, the bay level is the response. A slider sets the coupling constant $k$, which "reflects the width of the channel": for small $k$ the ocean has little effect on the bay and for $k = 0$ none at all, while for larger $k$ the bay tracks the ocean closely. A second slider sets the circular frequency $\omega$ of the tide. The lecturer observes that the output signal is sinusoidal with the *same* frequency and that therefore only two numbers describe it: its amplitude and its phase lag behind the input. A check box opens the Bode plots, and another a plot of a complex number whose magnitude is the amplitude response and whose angle represents the phase lag. That complex number is the complex gain of Section 5.7. In the video the red line marks the time lag between the maximum of the input curve and the maximum of the output, and the readout shows the time lag as a number.

Our interactive reproduces these elements for the equation $x' + kx = k\cos\omega t$ (this is the Mathlet's kind of normalisation; the author specifies the interactive from the course's description and formulas, not from the applet's code).

<!-- visual:i5-1 -->

Try the following experiments, and predict before you move a slider.

- Set $k = 2$, $\omega = 2$. The readouts should show gain $0.7071$, phase lag $45^\circ$ and time lag $0.3927$: the same as Worked example 5.4.
- Make $\omega$ very small. The two curves nearly coincide (gain near $1$, lag near $0$). Does the time lag approach zero too? It does not: $\varphi/\omega \to 1/k$ (Exercise 14), which is $0.5$ for $k = 2$.
- Make $\omega$ large. The output becomes a small ripple, and its lag approaches a quarter of the *input's* period.
- Change the initial condition and watch the transient die in a time of order $1/k$, after which the output curve sits exactly on the steady-state sinusoid.

### Problems with sinusoidal input

Problem Set 2 of the course trains the same skills in three steps: (i) find a solution of $z' + kz = e^{i\omega t}$ of the form $we^{i\omega t}$ with a complex constant $w$; (ii) relate the real equation with a cosine input to the complex one; (iii) convert the answer to amplitude-phase form, and check it against the Cartesian form. The Unit 1 exam repeats this pattern: find a particular solution for exponential input, fit an initial condition, state the complex equation whose real part is the cosine equation, and solve it.

> **Worked example 5.9: the pattern with new numbers**
>
> (i) Find $w$ with $z_p = we^{3it}$ solving $z' + 4z = e^{3it}$. Substituting, $3iw + 4w = 1$ so $w = \dfrac{1}{4 + 3i} = \dfrac{4 - 3i}{25}$. The general complex solution is $z = \dfrac{4 - 3i}{25}e^{3it} + ce^{-4t}$.
>
> (ii) Since $\cos3t = \operatorname{Re}e^{3it}$ and the coefficients are real, $x' + 4x = \cos3t$ has the particular solution $x_p = \operatorname{Re}z_p$.
>
> (iii) Polar form: $4 + 3i = 5e^{i\varphi}$ with $\varphi = \tan^{-1}(3/4) \approx 0.6435$. Then $x_p = \dfrac15\cos(3t - 0.6435)$. Cartesian form: $\operatorname{Re}\bigl[(4 - 3i)(\cos3t + i\sin3t)\bigr]/25 = (4\cos3t + 3\sin3t)/25$. Check agreement: $\tfrac15\cos0.6435 = \tfrac15\cdot\tfrac45 = \tfrac{4}{25}$ and $\tfrac15\sin0.6435 = \tfrac15\cdot\tfrac35 = \tfrac{3}{25}$. ✓
>
> The general real solution is $x = \tfrac15\cos(3t - 0.6435) + Ce^{-4t}$. For $x(0) = 2$: $x_p(0) = 4/25 = 0.16$, so $C = 2 - 0.16 = 1.84 = 46/25$.

## 5.11 Exercises

1. **(Computation)** Solve $x' + 4x = 8$ with $x(0) = 5$. Name the transient and the steady-state solution, and find how long it takes for the transient to fall below $0.01$ in absolute value.
2. **(Concept)** For $x' - 2x = 6$ find the general solution. Explain why there is no steady state. Two solutions start at $x(0) = -3$ and $x(0) = -2.999$; find the time at which they first differ by $1$.
3. **(Application)** A $500$-litre tank holds brine with $50$ g of salt. Brine of concentration $0.3$ g/L flows in at $20$ L/min and the well-stirred mixture flows out at $20$ L/min. Find $x(t)$, the long-term amount, the time to reach $120$ g, and the concentration at $t = 30$ min.
4. **(Application)** A radioactive substance $A$ with $k_1 = 0.3$ per day starts at $A_0 = 100$ g and decays into $B$, which decays with $k_2 = 0.1$ per day. If $B(0) = 0$, find $B(t)$ using the method of optimism, and the time and value of the maximum of $B$.
5. **(Computation)** A system obeys $y' + 0.8y = 0.8\,q(t)$ with $q = 10u_3$ and $y(0) = 0$. Find $y(t)$ and the time at which $y$ reaches $9$.
6. **(Computation)** For $y' + y = q$ with $q = 20u_{14}$ (box on $[1, 4]$) and $y(0) = 0$: (a) find $y$ for $t \ge 4$ by the two-step method and evaluate $y(4)$ and $y(6)$; (b) obtain the same formula for $t \ge 4$ by writing $u_{14} = u_1 - u_4$ and using superposition. (Here the input equals the right-hand side.)
7. **(Computation)** (Adapted from the Unit 1 exam.) For $x' + 5x = 10e^{2t}$: (a) find a particular solution; (b) find the solution with $x(0) = 0$ and evaluate it at $t = 1$.
8. **(Derivation)** Show that $Ae^{-2t}$ is never a solution of $x' + 2x = e^{-2t}$. Find $A$ so that $Ate^{-2t}$ is a solution, write the general solution and find the solution with $x(0) = 3$.
9. **(Computation)** (Adapted from Problem Set 2, Part I.) Find a solution of $x' + 2x = e^{3it}$ of the form $Be^{3it}$. Then, by taking real and imaginary parts, give solutions of $x' + 2x = \cos3t$ and $x' + 2x = \sin3t$.
10. **(Computation)** (Adapted from Problem Set 2, Part II.) (a) Express $\operatorname{Re}\dfrac{e^{2it}}{1 + \sqrt3\,i}$ in the form $a\cos2t + b\sin2t$, then as $A\cos(2t - \varphi)$. (b) Find the same function by writing $1 + \sqrt3\,i$ in polar form and taking the real part last.
11. **(Computation)** (Adapted from the Unit 1 exam.) Solve $x' + 5x = \cos3t$ with $x(0) = 1$: state the complex equation whose real part is this one, find its particular solution, take the real part in both polar and Cartesian forms, and fit the initial condition.
12. **(Computation)** For $x' + 5x = 4\cos10t$ find the amplitude of the steady-state output, the phase lag in radians and the time lag.
13. **(Proof)** Prove that for real $k > 0$, $\omega$, $B$, $C$ a particular solution of $x' + kx = B\cos\omega t + C\sin\omega t$ is $x_p = \dfrac{(Bk - C\omega)\cos\omega t + (B\omega + Ck)\sin\omega t}{k^2 + \omega^2}$, and that its amplitude is $\sqrt{B^2 + C^2}/\sqrt{k^2 + \omega^2}$. Check numerically with $k = 1$, $\omega = 2$, $B = 3$, $C = -1$.
14. **(Proof)** For $k > 0$, $g(\omega) = k/\sqrt{k^2 + \omega^2}$ and $\varphi(\omega) = \tan^{-1}(\omega/k)$: (a) prove $g$ is strictly decreasing on $\omega > 0$ with $g \to 1$ as $\omega \to 0$ and $g \to 0$ as $\omega \to \infty$; (b) prove $\varphi$ is strictly increasing with limits $0$ and $\pi/2$; (c) show that the time lag $\varphi/\omega \to 1/k$ as $\omega \to 0$.
15. **(Application)** An RC low-pass filter has $R = 1000\ \Omega$ and $C = 1\ \mu\text{F}$ ($10^{-6}$ F). The capacitor voltage $v = q/C$ satisfies $RC\,v' + v = E(t)$. For the source $E(t) = 5\cos(1000t)$ volts find $k$, the steady-state voltage across the capacitor and its time lag in milliseconds.
16. **(Concept)** (a) For $x' + 0.5x = \cos(0.1t)$ compute the ratio of output amplitude to input amplitude, and compare with the normalised gain $g$ of $x' + 0.5x = 0.5\cos(0.1t)$. Can the first ratio exceed $1$? (b) True or false, with reasons: (i) the steady-state output of a first-order system driven by $\cos\omega t$ has frequency $\omega$; (ii) the phase lag can exceed $90^\circ$ when $k > 0$; (iii) doubling $k$ and $\omega$ together leaves $g$ unchanged.
17. **(Computation)** For $k = 2$ find the frequency $\omega$ at which the gain is $0.1$, and compare with the high-frequency asymptote $k/\omega$ evaluated there. At what frequency is the gain $0.5$?
18. **(Application, inverse problem)** A first-order system obeying $x' + kx = k\cos\omega t$ is driven at $\omega = 1$ and the measured gain is $0.6$. Find $k$, then predict the phase lag in degrees and the time lag. What would the gain be at $\omega = 2$?
19. **(Computation)** (Adapted from Practice Problems 8.) (a) Find a solution of $x' + 2x = e^t$ of the form $we^t$ and give the general solution. (b) Using complex replacement find solutions of $x' + 2x = \cos2t$ and of $x' + 2x = \sin2t$, in Cartesian form. (c) Convert both to the form $A\cos(2t - \varphi)$ or $A\sin(2t - \varphi)$ and say what the two have in common.

### Solutions

> **Solution 5.1**
>
> For constant input, $x = q_0/k + ce^{-kt}$ with $q_0 = 8$, $k = 4$: $x = 2 + ce^{-4t}$. From $x(0) = 5$, $c = 3$. So $x(t) = 2 + 3e^{-4t}$. The steady state is $2$; the transient is $3e^{-4t}$. The transient is below $0.01$ when $3e^{-4t} < 0.01$, that is $e^{-4t} < 1/300$, $t > \ln300/4 \approx 1.426$.

> **Solution 5.2**
>
> With $k = -2$ the integrating factor is $e^{-2t}$: $(e^{-2t}x)' = 6e^{-2t}$, so $e^{-2t}x = -3e^{-2t} + c$ and $x = -3 + ce^{2t}$. Since $e^{2t}$ grows, the homogeneous part is not a transient, so no solution is singled out as the long-term one: solutions move apart. For $x(0) = -3$, $c = 0$ and $x \equiv -3$; for $x(0) = -2.999$, $c = 0.001$. The difference is $0.001e^{2t}$, which equals $1$ at $e^{2t} = 1000$, $t = \tfrac12\ln1000 \approx 3.454$. A tiny difference at the start becomes of size $1$ in a few time units.

> **Solution 5.3**
>
> $k = r/V = 20/500 = 0.04$ per minute, input $rC_e = 20\cdot0.3 = 6$ g/min, so $x' + 0.04x = 6$, $x = 150 + ce^{-0.04t}$ and $x(0) = 50$ gives $c = -100$: $x(t) = 150 - 100e^{-0.04t}$. The long-term amount is $150$ g $= VC_e$. For $120$ g: $e^{-0.04t} = 0.3$, $t = \ln(10/3)/0.04 \approx 30.10$ min. At $t = 30$: $x = 150 - 100e^{-1.2} \approx 119.88$ g, so the concentration is $119.88/500 \approx 0.2398$ g/L.

> **Solution 5.4**
>
> $A = 100e^{-0.3t}$ and $B' + 0.1B = k_1A_0e^{-0.3t} = 30e^{-0.3t}$. Try $B_p = Pe^{-0.3t}$: $-0.3P + 0.1P = 30$, $P = -150$. General solution $B = -150e^{-0.3t} + Ce^{-0.1t}$; $B(0) = 0$ gives $C = 150$:
>
> $B(t) = 150\bigl(e^{-0.1t} - e^{-0.3t}\bigr).$
>
> $B' = -15e^{-0.1t} + 45e^{-0.3t} = 0$ gives $e^{-0.2t} = 1/3$, $t = \ln3/0.2 \approx 5.493$ days. There $e^{-0.1t} = 3^{-1/2}$ and $e^{-0.3t} = 3^{-3/2}$. Since $B' = 15e^{-0.3t}\bigl(3 - e^{0.2t}\bigr)$ is positive before this time and negative after it, this is the maximum, and its value is $B = 150\cdot3^{-1/2}(1 - 1/3) = 100/\sqrt3 \approx 57.74$ g. Check: $A + B$ at this time is $100\cdot3^{-3/2} + 57.74 = 19.25 + 57.74 = 76.98$ g, less than $100$ (some has decayed away), plausible.

> **Solution 5.5**
>
> For $t < 3$: $y = 0$. For $t \ge 3$ the equation is $y' + 0.8y = 8$ with $y(3) = 0$; solution $y = 10 + ce^{-0.8t}$ with $c = -10e^{2.4}$, so $y = 10 - 10e^{-0.8(t-3)}$. Setting $y = 9$: $e^{-0.8(t-3)} = 0.1$, $t = 3 + \ln10/0.8 \approx 5.878$.

> **Solution 5.6**
>
> (a) Up to $t = 4$ the response to $20u_1$ is $20 - 20e^{-(t-1)}$ (Equation 5.4 with $k = 1$, $a = 1$); at $t = 4$: $y(4) = 20 - 20e^{-3} \approx 19.004$. For $t > 4$, $y' + y = 0$, so $y = ce^{-t}$ with $ce^{-4} = 20 - 20e^{-3}$, giving $y = (20e^{4} - 20e)e^{-t} = 20e^{-(t-4)} - 20e^{-(t-1)}$. At $t = 6$: $20e^{-2} - 20e^{-5} \approx 2.7067 - 0.1348 = 2.572$.
>
> (b) By superposition (Chapter 3), the response to $20(u_1 - u_4)$ with this zero initial condition is the response to $20u_1$ minus the response to $20u_4$. For $t \ge 4$ that is $\bigl(20 - 20e^{-(t-1)}\bigr) - \bigl(20 - 20e^{-(t-4)}\bigr) = 20e^{-(t-4)} - 20e^{-(t-1)}$, the same as in (a). At $t = 6$ this is again $2.572$.

> **Solution 5.7**
>
> (a) Try $Ae^{2t}$: $2A + 5A = 10$, so $A = 10/7$ and $x_p = \tfrac{10}{7}e^{2t}$. (b) General solution $x = \tfrac{10}{7}e^{2t} + Ce^{-5t}$. With $x(0) = 0$: $C = -10/7$, so $x = \tfrac{10}{7}\bigl(e^{2t} - e^{-5t}\bigr)$. At $t = 1$: $\tfrac{10}{7}(7.38906 - 0.00674) \approx 10.546$. Check the ODE at $t = 0$: $x'(0) = \tfrac{10}{7}(2 + 5) = 10$ and $x'(0) + 5x(0) = 10$, equal to $10e^0$. ✓

> **Solution 5.8**
>
> Substituting $Ae^{-2t}$: $-2Ae^{-2t} + 2Ae^{-2t} = 0 \ne e^{-2t}$ for every $A$; the left side is zero because $e^{-2t}$ solves the homogeneous equation. Now $x = Ate^{-2t}$ has $x' = Ae^{-2t} - 2Ate^{-2t}$, so $x' + 2x = Ae^{-2t}$, which equals $e^{-2t}$ when $A = 1$. General solution $x = (t + c)e^{-2t}$. For $x(0) = 3$, $c = 3$: $x = (t + 3)e^{-2t}$.

> **Solution 5.9**
>
> Substituting $Be^{3it}$: $3iB + 2B = 1$, so $B = \dfrac{1}{2 + 3i} = \dfrac{2 - 3i}{13}$. Then $B e^{3it} = \dfrac{(2 - 3i)(\cos3t + i\sin3t)}{13}$. Multiplying out: $(2 - 3i)(\cos3t + i\sin3t) = 2\cos3t + 3\sin3t + i(2\sin3t - 3\cos3t)$, using $-3i\cdot i = 3$. Real part: $x' + 2x = \cos3t$ has solution $\dfrac{2\cos3t + 3\sin3t}{13}$. Imaginary part: $x' + 2x = \sin3t$ has solution $\dfrac{2\sin3t - 3\cos3t}{13}$. Check the first at $t = 0$: $x(0) = 2/13$, $x'(0) = 9/13$, and $9/13 + 4/13 = 1 = \cos0$. ✓

> **Solution 5.10**
>
> (a) Multiply by the conjugate: $\dfrac{1}{1 + \sqrt3 i} = \dfrac{1 - \sqrt3 i}{4}$. The real part of $\dfrac{(1 - \sqrt3 i)(\cos2t + i\sin2t)}{4}$ is $\dfrac{\cos2t + \sqrt3\sin2t}{4}$. So $a = \tfrac14$, $b = \tfrac{\sqrt3}{4}$, $A = \sqrt{a^2 + b^2} = \sqrt{\tfrac{1}{16} + \tfrac{3}{16}} = \tfrac12$, and $\cos\varphi = a/A = \tfrac12$, $\sin\varphi = b/A = \tfrac{\sqrt3}{2}$, so $\varphi = \pi/3$. Result: $\tfrac12\cos(2t - \pi/3)$.
>
> (b) $1 + \sqrt3 i = 2e^{i\pi/3}$ (modulus $\sqrt{1 + 3} = 2$, angle $\tan^{-1}\sqrt3 = \pi/3$). Then $\dfrac{e^{2it}}{2e^{i\pi/3}} = \tfrac12e^{i(2t - \pi/3)}$ with real part $\tfrac12\cos(2t - \pi/3)$, the same as (a). Check at $t = 0$: $\tfrac12\cos(\pi/3) = \tfrac14 = a$. ✓

> **Solution 5.11**
>
> Complex equation: $z' + 5z = e^{3it}$ (so that $\cos3t = \operatorname{Re}e^{3it}$ and $x = \operatorname{Re}z$). Try $Ae^{3it}$: $(5 + 3i)A = 1$, so $A = \dfrac{1}{5 + 3i} = \dfrac{5 - 3i}{34}$. Polar: $5 + 3i = \sqrt{34}\,e^{i\varphi}$ with $\varphi = \tan^{-1}(3/5) \approx 0.5404$. So $x_p = \dfrac{1}{\sqrt{34}}\cos(3t - 0.5404)$. Cartesian: the real part of $(5 - 3i)(\cos3t + i\sin3t)/34$ is $x_p = \dfrac{5\cos3t + 3\sin3t}{34}$. Check: $\tfrac{1}{\sqrt{34}}\cos0.5404 = \tfrac{1}{\sqrt{34}}\cdot\tfrac{5}{\sqrt{34}} = \tfrac{5}{34}$. ✓ General solution $x = x_p + Ce^{-5t}$; $x_p(0) = 5/34$, so $C = 1 - 5/34 = 29/34$.

> **Solution 5.12**
>
> $k = 5$, $\omega = 10$, $B = 4$: $\sqrt{k^2 + \omega^2} = \sqrt{125} = 5\sqrt5 \approx 11.180$. Amplitude $= 4/11.180 \approx 0.3578$. Phase lag $\varphi = \tan^{-1}(10/5) = \tan^{-1}2 \approx 1.1071$ rad ($63.43^\circ$), time lag $\varphi/\omega \approx 0.1107$.

> **Solution 5.13**
>
> Replace the input by $(B - iC)e^{i\omega t}$, whose real part is $\operatorname{Re}\bigl[(B - iC)(\cos\omega t + i\sin\omega t)\bigr] = B\cos\omega t + C\sin\omega t$ (since $-iC\cdot i\sin\omega t = C\sin\omega t$). By the general form of Theorem 5.1 stated after its proof (real $k$, complex input $F(t) = (B - iC)e^{i\omega t}$) and the exponential response (5.6) with the complex constant $B - iC$ in place of $B$, $z_p = \dfrac{(B - iC)e^{i\omega t}}{k + i\omega}$ and $x_p = \operatorname{Re}z_p$. Multiply by the conjugate: $\dfrac{B - iC}{k + i\omega} = \dfrac{(B - iC)(k - i\omega)}{k^2 + \omega^2}$, and $(B - iC)(k - i\omega) = Bk - C\omega - i(B\omega + Ck)$. The real part of $\bigl[(Bk - C\omega) - i(B\omega + Ck)\bigr](\cos\omega t + i\sin\omega t)$ is $(Bk - C\omega)\cos\omega t + (B\omega + Ck)\sin\omega t$. This proves the formula.
>
> For the amplitude, $\sqrt{(Bk - C\omega)^2 + (B\omega + Ck)^2} = \sqrt{(B^2 + C^2)(k^2 + \omega^2)}$, because the cross terms $\mp2BCk\omega$ cancel; dividing by $k^2 + \omega^2$ gives $\sqrt{B^2 + C^2}/\sqrt{k^2 + \omega^2}$. (This is the input amplitude times $|H|$, as the complex-gain picture predicts.)
>
> Numerical check, $k = 1$, $\omega = 2$, $B = 3$, $C = -1$: $Bk - C\omega = 3 + 2 = 5$, $B\omega + Ck = 6 - 1 = 5$, $k^2 + \omega^2 = 5$, so $x_p = \cos2t + \sin2t$ with amplitude $\sqrt2$. The formula gives $\sqrt{9 + 1}/\sqrt5 = \sqrt2$. ✓ Direct check at $t = 0$: $x_p(0) = 1$, $x_p'(0) = 2$, $x_p' + x_p = 3 = B\cos0$. ✓

> **Solution 5.14**
>
> (a) $g = k(k^2 + \omega^2)^{-1/2}$, so $g' = -k\omega(k^2 + \omega^2)^{-3/2} < 0$ for $\omega > 0$. $g(0) = 1$ and $g \le k/\omega \to 0$. (b) $\varphi' = \dfrac{1/k}{1 + (\omega/k)^2} > 0$; $\tan^{-1}0 = 0$ and $\tan^{-1}u \to \pi/2$ as $u \to \infty$. (c) $\dfrac{\varphi}{\omega} = \dfrac{\tan^{-1}(\omega/k)}{\omega} = \dfrac1k\cdot\dfrac{\tan^{-1}u}{u}$ with $u = \omega/k \to 0$, and $\tan^{-1}u/u \to 1$ (the derivative of $\tan^{-1}$ at $0$ is $1$). So the time lag tends to $1/k$. Numerical check, $k = 1$, $\omega = 0.01$: $\tan^{-1}(0.01)/0.01 = 0.99997$. ✓ Meaning: a very slow input is followed with a delay of approximately one time constant $1/k$, and exactly $1/k$ in the limit $\omega \to 0$.

> **Solution 5.15**
>
> $RC = 1000\cdot10^{-6} = 10^{-3}$ s, so $k = 1/(RC) = 1000$ per second, and the equation is $v' + 1000v = 1000E(t)$, normalised with $B = 5$. With $\omega = 1000$: $g = 1000/\sqrt{1000^2 + 1000^2} = 1/\sqrt2$ and $\varphi = \tan^{-1}1 = \pi/4$. So $v_p = \tfrac{5}{\sqrt2}\cos(1000t - \pi/4) \approx 3.536\cos(1000t - \pi/4)$ volts. The time lag is $\varphi/\omega = (\pi/4)/1000 \approx 7.854\times10^{-4}$ s $= 0.785$ ms. The source frequency equals the corner frequency, so the output is $3$ dB down.

> **Solution 5.16**
>
> (a) $k = 0.5$, $\omega = 0.1$, $B = 1$: ratio $= 1/\sqrt{0.25 + 0.01} = 1/\sqrt{0.26} \approx 1.961$, which exceeds $1$. The normalised gain is $0.5/\sqrt{0.26} \approx 0.9806$, never above $1$. The unnormalised ratio $1/\sqrt{k^2 + \omega^2}$ can exceed $1$ whenever $k^2 + \omega^2 < 1$ (here the output is $B/k$ in the slow limit, and $1/k = 2$); the normalised gain $g = k/\sqrt{k^2 + \omega^2}$ is at most $1$ for every $\omega$ because $k \le \sqrt{k^2 + \omega^2}$ (with equality only at $\omega = 0$).
>
> (b) (i) True: the steady-state output is $gB\cos(\omega t - \varphi)$, with the same $\omega$; only the transient has a different time dependence. (ii) False: $\varphi = \tan^{-1}(\omega/k) < \pi/2$ when $k > 0$ (Exercise 14). (iii) True: $g$ depends only on $\omega/k$, which is unchanged when both are doubled.

> **Solution 5.17**
>
> $g = 0.1$: $2/\sqrt{4 + \omega^2} = 0.1$ gives $\sqrt{4 + \omega^2} = 20$, $\omega^2 = 396$, $\omega = 2\sqrt{99} \approx 19.90$. The asymptote $k/\omega = 2/19.90 \approx 0.1005$, about $0.5\%$ above the gain $0.1$. For $g = 0.5$: $\sqrt{4 + \omega^2} = 4$, $\omega^2 = 12$, $\omega = 2\sqrt3 \approx 3.464$; here the asymptote gives $0.577$, which is $15\%$ high, a reminder that asymptotes are poor near the corner.

> **Solution 5.18**
>
> $g = k/\sqrt{k^2 + 1} = 0.6$ gives $k^2 = 0.36(k^2 + 1)$, so $0.64k^2 = 0.36$, $k^2 = 0.5625$ and $k = 0.75$ (positive). Then $\sqrt{k^2 + 1} = 1.25$, $\varphi = \tan^{-1}(1/0.75) = \tan^{-1}(4/3) \approx 0.9273$ rad $= 53.13^\circ$, and the time lag is $\varphi/\omega \approx 0.9273$. At $\omega = 2$: $g = 0.75/\sqrt{0.5625 + 4} = 0.75/2.136 \approx 0.3511$.

> **Solution 5.19**
>
> (a) Substituting $we^t$: $w + 2w = 1$, so $w = 1/3$ and $x_p = \tfrac13e^t$; the general solution is $x = \tfrac13e^t + ce^{-2t}$. (b) The complex equation $z' + 2z = e^{2it}$ has $z_p = \dfrac{e^{2it}}{2 + 2i} = \dfrac{(1 - i)(\cos2t + i\sin2t)}{4}$, whose real part is $\dfrac{\cos2t + \sin2t}{4}$ and imaginary part is $\dfrac{\sin2t - \cos2t}{4}$. These solve the cosine and sine problems respectively. Check, cosine, at $t = 0$: $x(0) = 1/4$, $x'(0) = 2/4$, $x' + 2x = 1$. ✓ (c) $2 + 2i = 2\sqrt2\,e^{i\pi/4}$, so $z_p = \tfrac{1}{2\sqrt2}e^{i(2t - \pi/4)}$: the cosine problem gives $\tfrac{1}{2\sqrt2}\cos(2t - \pi/4)$ and the sine problem gives $\tfrac{1}{2\sqrt2}\sin(2t - \pi/4)$. The same amplitude $1/(2\sqrt2) \approx 0.3536$ and the same phase lag $\pi/4$ appear: the system's gain and lag do not depend on whether the input is a cosine or a sine of the same frequency.

## 5.12 Summary

The equation $x' + kx = q(t)$ with constant $k$ is solved by the integrating factor $e^{kt}$, giving $x = x_p + ce^{-kt}$. When $k > 0$ the term $ce^{-kt}$ is a transient that disappears on a time scale $1/k$, and every solution approaches the same steady-state behaviour. For discontinuous input, solve piece by piece and match values at the jumps; the response is continuous and delaying the input delays the output. For exponential input $Be^{at}$ with $a + k \ne 0$, the method of optimism gives $x_p = \dfrac{B}{a + k}e^{at}$ without integration, and the exceptional case $a = -k$ needs a factor $t$. Sinusoids are handled by complex replacement: $\cos\omega t = \operatorname{Re}e^{i\omega t}$, solve with rate $i\omega$, take the real part last.

- For $k, \omega > 0$, $x' + kx = B\cos\omega t$ has steady-state solution $\dfrac{B}{\sqrt{k^2 + \omega^2}}\cos(\omega t - \varphi)$, $\varphi = \tan^{-1}(\omega/k)$, plus the transient $Ce^{-kt}$.
- The complex gain $H = 1/(k + i\omega)$ carries the gain $|H|$ and the phase lag $-\arg H = \varphi$; the time lag is $\varphi/\omega$.
- For the normalised equation $x' + kx = kB\cos\omega t$ the gain is $g = k/\sqrt{k^2 + \omega^2} = 1/\sqrt{1 + (\omega/k)^2}$; it falls from $1$ to $0$ as $\omega$ increases, and the phase lag rises from $0$ to $\pi/2$.
- The corner frequency is $\omega = k$, where $g = 1/\sqrt2$ and $\varphi = \pi/4$. Bode plots show $\log g$ and $-\varphi$ against $\log\omega$.
- Polar form is for reading amplitude and phase; Cartesian form is for a cosine-plus-sine answer; the two agree by the sinusoidal identity.

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ . Materials used, from Unit I, Sessions 8 and 9:

- Session 8: Examples of Constant Coefficient First Order Equations (radioactive decay, conduction-diffusion, mixing tanks, RC circuits); Solution to the Constant Coefficient First Order Equation (integrating factor, transient and steady state, the case $k \le 0$); Response to Discontinuous Input (unit step, unit box, root-beer cooler examples); the Session 8 problem-solving video on first-order constant-coefficient equations with integrating factors (the case $k = 5$ for input $e^{-5t}$).
- Session 9: Exponential Input; Gain and Phase Lag: Introduction; First Order Response to Exponential Input (Example $x' + 2x = 4e^{3t}$); First Order Response to Sinusoidal Input (Example $x' + 2x = 2\cos2t$, the Cartesian and polar methods, the general case); Amplitude, Phase, Gain and Bode Plots (terminology and response curves for $k = 0.25, \ldots, 1.5$); the Mathlet demonstration video "Amplitude and Phase: First Order"; the Session 9 problem-solving video on sinusoidal input.
- Problem Set 2, Parts I and II (problems and solutions), Practice Problems 8 (Exponential and Sinusoidal Input) and the Unit 1 Exam, Question 5 (solutions used to adapt Exercises 7, 9, 10, 11 and 19). Exercises 7, 9, 10, 11 and 19 are adapted from these sets with changed numbers; all solutions are the author's own.
- The lecture transcript of Session 8 (series labelled 2006 in the corpus) was located in the research packet but the sections used here were the course notes listed above.

Beyond the course (author-created, not from the course): the building-temperature application (Worked example 5.7), decibel scaling and the filter vocabulary in Section 5.9, the RC filter numbers of Exercise 15, the exercises not marked as adapted, and the interactives' specifications (which follow the course's formulas and the Mathlet's described behaviour, not its source code). Supplementary: the course web pages for the two sessions list the same readings.
