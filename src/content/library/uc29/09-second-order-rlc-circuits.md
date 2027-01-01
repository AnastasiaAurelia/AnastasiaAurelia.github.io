## 9.1 Ringing that dies away

Chapter 8 ended with an unsolved demonstration. One inverter drives another through a wire, and to make the first inverter faster we replace its 2 kΩ pull-up resistor with a much smaller one, around 50 Ω. The node between the gates now rises much faster, as hoped, but it does not stop at the supply value. It overshoots, swings back below, overshoots again, and only gradually settles. If one of the downward swings dips far enough, the next gate may see a false transition. Lecture 15 of 6.002 traces the cause to the inductance of the current loop, and Chapter 8 solved the idealised version with no resistance at all: an inductor and a capacitor driven by a step oscillate as $V_I(1 - \cos\omega_0t)$, forever.

Forever is wrong for every real circuit. The oscilloscope in the demonstration shows ringing that fades within a few cycles. Something removes energy, and the obvious candidate is the resistor that we set aside: the pull-up resistor of the first inverter, the resistance of the wire, the resistance inside the inductor's own winding. The lecture following the LC analysis (6.002, Lecture 15b) puts the resistor back, and the payoff is a complete account of what the demonstration shows.

The questions we want answered are practical ones, and a designer needs all of them:

- How fast does the oscillation fade, and what sets that rate?
- At what frequency does the circuit ring, and is it the same frequency as the lossless LC circuit?
- How far does the voltage overshoot its final value, and can we prevent overshoot altogether?
- How much resistance is enough to stop ringing, and is there a "best" amount?

All four have exact answers. The mathematics is a second-order linear differential equation, solved by the same method as every equation in this course: a particular solution, a homogeneous solution found from a characteristic equation, and constants fixed by the initial state. The lecturer warns that the middle of the calculation is heavy but that "the beginning and the end are connected very tightly": the answers end up depending on just two numbers read off the characteristic equation, a decay rate $\alpha$ and a natural frequency $\omega_0$. By the end of the chapter you should be able to look at an RLC circuit and sketch its response in under a minute, which is exactly the skill the course asks for.

## 9.2 The series RLC circuit and its equation

### The circuit

The circuit of the lecture is the LC circuit of Chapter 8 with a resistor added in series. A voltage source $v_I(t)$ drives an inductor $L$, the inductor connects to a resistor $R$, and the resistor connects to a capacitor $C$ whose other plate is ground. Call the node between the inductor and the resistor $v_A$, and the capacitor voltage $v$. Because the three elements are in series, one current $i(t)$ flows through all of them.

The element laws are the ones we already know:

- Inductor: $v_L = L\,di/dt$, or in integral form $i = \frac1L\int_{-\infty}^{t}v_L\,dt$.
- Capacitor: $i_C = C\,dv_C/dt$.
- Resistor: $v_R = iR$.
- Source: $v_I(t)$ is given.

### The node method, step by step

Unlike the LC circuit, which had one unknown node, this circuit has two: $v_A$ and $v$. Write KCL at each, with currents leaving the node on one side and entering on the other.

At node $v_A$, the current arriving through the inductor equals the current leaving through the resistor:

$$
\frac1L\int_{-\infty}^{t}\big(v_I - v_A\big)\,dt = \frac{v_A - v}{R}.
$$

At node $v$, the current arriving through the resistor equals the current into the capacitor:

$$
\frac{v_A - v}{R} = C\frac{dv}{dt}.
$$

These are two equations in two unknown functions, and we want a single equation in $v$ alone. The lecture eliminates $v_A$ in three moves.

**Move 1: replace the resistor current.** The right side of the first equation is the same quantity as the left side of the second, so the first equation can be written $\frac1L\int(v_I - v_A)\,dt = C\,dv/dt$.

**Move 2: differentiate to remove the integral.** Two functions of time that are equal at every instant have equal derivatives at every instant, so we may differentiate both sides. The derivative of $\int_{-\infty}^{t}f\,dt$ with respect to its upper limit is $f(t)$ itself:

$$
\frac1L\big(v_I - v_A\big) = C\frac{d^2v}{dt^2} .
$$

**Move 3: eliminate $v_A$.** The second node equation gives $v_A - v = RC\,dv/dt$, that is $v_A = RC\,dv/dt + v$. Substitute:

$$
\frac1L\Big(v_I - RC\frac{dv}{dt} - v\Big) = C\frac{d^2v}{dt^2} .
$$

Divide both sides by $C$ and move everything involving $v$ to the left:

$$
\boxed{\;\frac{d^2v}{dt^2} + \frac RL\frac{dv}{dt} + \frac{1}{LC}\,v = \frac{1}{LC}\,v_I(t).\;}
$$

This is the **equation of the series RLC circuit**. Compare it with the LC equation of Chapter 8, $d^2v/dt^2 + v/LC = v_I/LC$. The only new term is the middle one, $(R/L)\,dv/dt$, and the resistor is responsible for all of it.

Something was lost in Move 2. The integral form of the inductor law contains the inductor's entire history, including its current at $t = 0$; differentiating throws that information away. The differential equation alone therefore cannot determine $v$. It has to be completed by the state of the circuit at the starting instant, which is the subject of Section 9.4.

### A second derivation, and a sanity check

The same equation follows faster from KVL around the loop. The source voltage equals the sum of the three drops: $v_I = L\,di/dt + Ri + v$. Substitute $i = C\,dv/dt$ (the loop current is the capacitor current):

$$
v_I = LC\frac{d^2v}{dt^2} + RC\frac{dv}{dt} + v ,
$$

and dividing by $LC$ gives the boxed equation again. Two independent derivations agreeing is a good check.

The lecture recommends a further check, which it credits to Richard Feynman's habit in seminars: whenever someone presents a general result, keep a simple special case in mind and see whether the result reduces to it. Here the special case is $R = 0$. Setting $R = 0$ deletes the middle term and leaves exactly the LC equation of Chapter 8. The lecturer suggests following the $R$ through every later step "as though it were a dollar sign", so that you see precisely where the resistor changes the answer. We will do that.

A units check is also cheap. The ratio $L/R$ is the time constant of an RL circuit (Chapter 8), so $R/L$ has units of 1/s, and $(R/L)\,dv/dt$ has units of V/s², the same as $d^2v/dt^2$. Likewise $LC$ has units of s², so $v/LC$ is also in V/s². Every term matches.

### The order of the elements does not matter

Does it matter that the resistor sits between the inductor and the capacitor, rather than before the inductor? No. In a series loop the current is common, and the KVL derivation above never used the order of the drops, only their sum. Lab 3 of the course builds the loop in the order source, capacitor, inductor, resistor, and the opening of Lecture 16 makes the same point: whether the inductor or the capacitor is drawn first, the capacitor voltage of a series RLC circuit obeys the same equation.

### An equation for the current

Homework 10 asks for the equation governing the loop current instead. Differentiate the KVL equation $v_I = L\,di/dt + Ri + v$ once, and use $dv/dt = i/C$:

$$
L\frac{d^2i}{dt^2} + R\frac{di}{dt} + \frac1C\,i = \frac{dv_I}{dt}.
$$

Dividing by $L$ gives $d^2i/dt^2 + (R/L)\,di/dt + i/LC = (1/L)\,dv_I/dt$. The left side has exactly the same coefficients as the equation for $v$; only the right side differs. This is not a coincidence. The left side describes how the circuit behaves when left alone, and that belongs to the circuit, not to which variable we chose to watch. Every voltage and current in a series RLC circuit decays and rings in the same way.

### Two state variables

The circuit has two independent storage elements, so it has two state variables: the capacitor voltage $v$ and the inductor current $i$. The equation is second-order because there are two of them, and a second-order equation needs two pieces of initial information. The lecture marks $v$ and $i$ on the slide as "state variables", and that pairing, $v(0)$ and $i(0)$, is what will fix the two constants in every solution of this chapter.

## 9.3 The characteristic equation: α, ω0 and three kinds of root

### The method, once more

The lecture repeats the course's method "like a stuck record", and so will we:

1. Find a particular solution $v_P$: any one function that satisfies the equation with the actual input.
2. Find the homogeneous solution $v_H$: the general solution with the input set to zero. This takes four steps of its own.
3. The total solution is $v = v_P + v_H$; use the initial conditions to find the remaining constants.

Why is this legal? Suppose $v_P$ satisfies the equation with input $v_I$ and $v_H$ satisfies it with input zero. The left side of the equation is *linear* in $v$: it is a sum of constants times $v$ and its derivatives. So the left side evaluated at $v_P + v_H$ equals (left side at $v_P$) + (left side at $v_H$) $= v_I/LC + 0$. The sum is a solution. Conversely, if $v$ is any solution, then $v - v_P$ satisfies the equation with input zero, so it is one of the homogeneous solutions. Every solution therefore has the form $v_P + v_H$, and finding the general $v_H$ finds them all.

### Step 1: the particular solution

We start with the input the demonstration used: a step from 0 to $V_I$ at $t = 0$, so $v_I = V_I$ for $t > 0$. Try a constant, $v_P = V_I$. Its derivatives are zero, so the left side is $0 + 0 + V_I/LC$, which equals the right side $V_I/LC$. It works. The lecturer notes that this guess "has been working all along", and the reason is physical: after a long time with a constant input, the capacitor acts as an open circuit, no current flows, the resistor and inductor have no voltage across them, and the whole of $V_I$ sits on the capacitor.

### Step 2: the homogeneous solution in four steps

Set the drive to zero:

$$
\frac{d^2v_H}{dt^2} + \frac RL\frac{dv_H}{dt} + \frac1{LC}\,v_H = 0 .
$$

**(A) Assume a solution of the form** $v_H = Ae^{st}$, with $A$ and $s$ unknown constants. This is the same guess as for the RC and LC circuits, and it works for the same reason: differentiating $e^{st}$ only multiplies it by $s$, so every term of the equation stays proportional to $e^{st}$.

**(B) Form the characteristic equation.** Substitute. Since $dv_H/dt = sAe^{st}$ and $d^2v_H/dt^2 = s^2Ae^{st}$,

$$
As^2e^{st} + \frac RL\,Ase^{st} + \frac1{LC}\,Ae^{st} = 0 .
$$

We want a non-trivial solution, so $A \neq 0$, and $e^{st}$ is never zero. Dividing by $Ae^{st}$ leaves an equation for $s$ alone, the **characteristic equation**:

$$
s^2 + \frac RL\,s + \frac1{LC} = 0 .
$$

With $R = 0$ this is $s^2 + 1/LC = 0$, the LC characteristic equation of Chapter 8. The dollar sign has moved into the middle coefficient.

The lecture now rewrites this in a standard ("canonical") form that will serve every second-order circuit:

$$
\boxed{\;s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad \alpha = \frac{R}{2L}\quad\text{(series RLC)}.\;}
$$

Here $\omega_0$ is the same quantity as in Chapter 8, the angular frequency at which the lossless LC circuit oscillates, in rad/s. The new symbol $\alpha$ (alpha) is defined so that $2\alpha = R/L$; the factor 2 is chosen to make the roots look tidy. Its unit is 1/s, and Section 9.6 will show that it is the rate at which oscillations decay, which is why the course calls it the decay rate (it is also often called the damping coefficient or neper frequency). The lecture stresses that the circuit enters only through these two numbers: a parallel RLC circuit, for instance, has the same $\omega_0$ but a different formula for $\alpha$ (Section 9.10).

**(C) Find the roots.** The quadratic formula applied to $s^2 + 2\alpha s + \omega_0^2 = 0$ gives

$$
s = \frac{-2\alpha \pm \sqrt{4\alpha^2 - 4\omega_0^2}}{2} \quad\Longrightarrow\quad s_1 = -\alpha + \sqrt{\alpha^2 - \omega_0^2}, \qquad s_2 = -\alpha - \sqrt{\alpha^2 - \omega_0^2} .
$$

**(D) Write the general homogeneous solution.** Each root gives a solution $e^{st}$, and because the equation is linear any combination of solutions is a solution:

$$
v_H = A_1e^{s_1t} + A_2e^{s_2t} .
$$

(When $s_1 = s_2$ these two terms collapse into one, and a second solution must be found another way. Section 9.7 handles that case.)

Is this family really *all* the homogeneous solutions, or might some other function also satisfy the equation? A standard fact about linear differential equations with constant coefficients settles it: for each choice of the starting values $v_H(0)$ and $dv_H/dt(0)$ there is exactly one solution. The family $A_1e^{s_1t} + A_2e^{s_2t}$ can match any pair of starting values (Section 9.5 solves the two linear equations for $A_1$ and $A_2$ whenever $s_1 \neq s_2$), so no solution lies outside it. The same check is made for each of the other two cases in Sections 9.6 and 9.7.

### Step 3 in outline, and why we pause

The total solution is $v(t) = V_I + A_1e^{s_1t} + A_2e^{s_2t}$. With zero initial state, $v(0) = 0$ gives $0 = V_I + A_1 + A_2$, and $i(0) = C\,dv/dt(0) = 0$ gives $0 = A_1s_1 + A_2s_2$. Two linear equations, two unknowns: mathematically we are done. But the lecture points out that this form "doesn't give us a whole lot of insight", because the character of $s_1$ and $s_2$ depends entirely on the sign of the quantity under the square root. Before solving, we stare at it.

### Three kinds of root

Pull $e^{-\alpha t}$ out of both terms. The total solution is

$$
v(t) = V_I + e^{-\alpha t}\Big(A_1e^{\sqrt{\alpha^2 - \omega_0^2}\;t} + A_2e^{-\sqrt{\alpha^2 - \omega_0^2}\;t}\Big),
$$

and everything depends on how $\alpha$ compares with $\omega_0$:

| Case | Name | Roots | What $v_H$ looks like |
|---|---|---|---|
| $\alpha > \omega_0$ | overdamped | two different negative real numbers | sum of two decaying exponentials |
| $\alpha = \omega_0$ | critically damped | one repeated real root $-\alpha$ | $(B_1 + B_2t)e^{-\alpha t}$ |
| $\alpha < \omega_0$ | underdamped | complex pair $-\alpha \pm j\omega_d$ | decaying sinusoid at $\omega_d$ |

where, in the underdamped case, the **damped frequency** is

$$
\omega_d = \sqrt{\omega_0^2 - \alpha^2} .
$$

The names describe what happens physically: an overdamped circuit has so much resistance that it creeps to its final value without oscillating, an underdamped circuit has little enough that it oscillates while it decays, and the critically damped circuit sits exactly on the boundary.

For the series circuit, $\alpha > \omega_0$ means $R/2L > 1/\sqrt{LC}$, which rearranges to

$$
R > 2\sqrt{\frac LC} .
$$

So a large series resistance overdamps the circuit and a small one underdamps it, and the boundary is at $R = 2\sqrt{L/C}$. The quantity $\sqrt{L/C}$ has the unit of ohms ($\sqrt{\text{H}/\text{F}} = \sqrt{\Omega\,\text{s}\,/\,(\text{s}/\Omega)} = \Omega$), and it appeared in Chapter 8 as the ratio of peak voltage to peak current in an LC oscillation.

A dimensionless way to say the same thing, standard in engineering although the lecture does not use it, is the **damping ratio**

$$
\zeta = \frac{\alpha}{\omega_0} .
$$

Overdamped is $\zeta > 1$, critically damped is $\zeta = 1$, underdamped is $\zeta < 1$, and the lossless LC circuit is $\zeta = 0$. Section 9.9 relates $\zeta$ to the course's quality factor $Q$.

> **Worked example 9.1: one inductor, one capacitor, three resistors**
>
> Take $L = 10$ mH and $C = 1$ μF, the values of Chapter 8. Then $LC = 10^{-8}$ s², so $\omega_0 = 10^4$ rad/s, and $\sqrt{L/C} = \sqrt{10^{-2}/10^{-6}} = 100\ \Omega$. The critical resistance is $2\sqrt{L/C} = 200\ \Omega$.
>
> With $R = 20\ \Omega$: $\alpha = R/2L = 20/0.02 = 1000$ s⁻¹ $< \omega_0$, underdamped. $\omega_d = \sqrt{10^8 - 10^6} = \sqrt{9.9\times10^7} = 9949.9$ rad/s, so the roots are $s = -1000 \pm j\,9949.9$ s⁻¹. The damping ratio is $\zeta = 0.1$.
>
> With $R = 200\ \Omega$: $\alpha = 200/0.02 = 10^4$ s⁻¹ $= \omega_0$, critically damped, a double root at $s = -10^4$ s⁻¹, and $\zeta = 1$.
>
> With $R = 250\ \Omega$: $\alpha = 12\,500$ s⁻¹ $> \omega_0$, overdamped. $\sqrt{\alpha^2 - \omega_0^2} = \sqrt{1.5625\times10^8 - 10^8} = \sqrt{5.625\times10^7} = 7500$, so $s_1 = -12\,500 + 7500 = -5000$ s⁻¹ and $s_2 = -12\,500 - 7500 = -20\,000$ s⁻¹, and $\zeta = 1.25$.
>
> Check with the facts that the product of the roots of $s^2 + 2\alpha s + \omega_0^2$ is $\omega_0^2$ and their sum is $-2\alpha$: for $R = 250$, $(-5000)(-20\,000) = 10^8$ ✓ and $-5000 - 20\,000 = -25\,000 = -2\alpha$ ✓. For $R = 20$, $(-1000)^2 + 9949.9^2 = 10^6 + 9.9\times10^7 = 10^8$ ✓.

### Where the roots live

The last check hides a beautiful fact. In the underdamped case the two roots are $-\alpha \pm j\omega_d$, and their distance from the origin of the complex plane is $\sqrt{\alpha^2 + \omega_d^2} = \sqrt{\alpha^2 + \omega_0^2 - \alpha^2} = \omega_0$. So as $R$ increases from zero, the two roots start at $\pm j\omega_0$ on the imaginary axis (the LC circuit) and move along a circle of radius $\omega_0$ into the left half of the plane. They meet on the negative real axis at $-\omega_0$ when $R$ reaches the critical value, and for larger $R$ they split apart along the real axis, one moving toward the origin and the other toward $-\infty$, always keeping the product $s_1s_2 = \omega_0^2$.

<!-- visual:f9-1 -->

The figure plots the roots for $L = 10$ mH and $C = 1$ μF as $R$ runs from 0 to 1000 Ω. Read it with the solution form $e^{st} = e^{(\text{Re}\,s)t}e^{j(\text{Im}\,s)t}$ in mind: the horizontal coordinate of a root is its decay rate (further left means faster decay), and the vertical coordinate is the frequency at which it oscillates. Notice two things. While the roots are on the circle, increasing $R$ moves them left (faster decay) and down (slightly slower oscillation). Once they reach the real axis, increasing $R$ further moves one root back toward the origin, so the slowest part of the response gets *slower*. Too much resistance is as bad for speed as too little. Section 9.8 makes that precise.

## 9.4 Two states, two constants

### What the initial state tells us

The homogeneous solution has two arbitrary constants, and the circuit has two state variables. They match: the constants are fixed by $v(0)$ and $i(0)$. The capacitor voltage gives $v(0)$ directly. The inductor current gives the *slope* of $v$, because in a series loop the inductor current is the capacitor current:

$$
\frac{dv}{dt}\Big|_{t=0} = \frac{i(0)}{C} .
$$

So the two initial conditions on the solution are always the value of $v$ at $t = 0$ and the value of its derivative at $t = 0$, and both come from the state.

### Continuity across a step

Which instant is "$t = 0$"? The step happens at $t = 0$, so we need the state just after it, at $t = 0^+$. As long as the input is finite, the capacitor voltage cannot jump (a jump would need an infinite current $C\,dv/dt$), and the inductor current cannot jump (a jump would need an infinite voltage $L\,di/dt$). So $v(0^+) = v(0^-)$ and $i(0^+) = i(0^-)$: the state just after the step is the state just before it. Everything else in the circuit, the resistor voltage, the inductor voltage, the rate $di/dt$, can jump, and we find their values just after the step from the state and the circuit laws.

> **Worked example 9.2: a snapshot just after the step**
>
> A series RLC circuit has $L = 10$ mH, $C = 1$ μF and $R = 20\ \Omega$. Before $t = 0$ the capacitor holds $v(0^-) = 2$ V and the loop current is $i(0^-) = -20$ mA (that is, 20 mA flowing *against* the reference direction, from the capacitor back toward the source). At $t = 0$ the source steps to $V_I = 5$ V. Find every voltage, and the rates of change of $v$ and $i$, at $t = 0^+$.
>
> State: $v(0^+) = 2$ V and $i(0^+) = -20$ mA, by continuity.
>
> Resistor: $v_R = Ri = 20 \times (-0.02) = -0.4$ V.
>
> Inductor, by KVL $v_I = v_L + v_R + v$: $v_L = 5 - (-0.4) - 2 = 3.4$ V. It jumped: just before the step it was $0 - (-0.4) - 2 = -1.6$ V.
>
> Rates: $di/dt = v_L/L = 3.4/0.01 = 340$ A/s, and $dv/dt = i/C = -0.02/10^{-6} = -2\times10^4$ V/s.
>
> So at the instant after the step the capacitor voltage is *falling* at 20 V per millisecond, even though the source has just jumped above it, while the current is growing toward positive values. The voltage will turn around only after the current has become positive. Section 9.11 uses exactly this reasoning to sketch the response without solving anything.

Homework 10 asks the zero-state version of this question: with $v(0^-) = 0$ and $i(0^-) = 0$ and a step to $V_o$, just after the step $v_C = 0$, $i = 0$, $v_R = 0$, the whole step $V_o$ appears across the inductor, and $di/dt = V_o/L$. At $t = \infty$ the capacitor is an open circuit for the constant input, so $i(\infty) = 0$, which is why the current in a step-driven series loop has no constant component.

### When the state does jump: impulses

There is one exception to continuity, and the course examines it on its final exam (Spring 2007, Problem 6). If the input contains an *impulse*, the state can change in an instant. An impulse $\Lambda\,\delta(t)$ is an infinitely tall, infinitely brief pulse of area $\Lambda$ (in V·s for a voltage). Suppose a voltage impulse $\Lambda\,\delta(t)$ appears across an inductor. Integrating $v_L = L\,di/dt$ from $0^-$ to $0^+$,

$$
i(0^+) - i(0^-) = \frac1L\int_{0^-}^{0^+}\Lambda\,\delta(t)\,dt = \frac{\Lambda}{L} .
$$

Similarly, a current impulse $q_0\,\delta(t)$ (area $q_0$, in coulombs) driven into a capacitor deposits charge $q_0$ instantly and raises its voltage by $q_0/C$. (We write $q_0$, not $Q$, to keep $Q$ free for the quality factor of Section 9.9.) Why does a series voltage impulse in an RLC loop appear entirely across the inductor? Suppose, and then check afterwards, that during the impulse the capacitor voltage and the current stay finite. Then the resistor and capacitor voltages are finite and contribute nothing to the integral over a vanishing interval, and KVL forces the whole impulse onto the inductor. The check is that the result is consistent: the current jumps by $\Lambda/L$, which is a finite jump, and $v$ is continuous because $dv/dt = i/C$ is finite. The practical lesson is that an impulse is just a quick way of *setting up an initial state*, after which the circuit responds with its homogeneous solution, as the lecture remarks when it introduces the zero-input equation.

### The recipe

For a step input $V_I$ and initial state $(v_0, i_0)$ just after the step:

1. Compute $\alpha$ and $\omega_0$ and decide the case.
2. Write $v(t) = V_I + v_H(t)$ with the $v_H$ of that case and two unknown constants.
3. Impose $v(0) = v_0$ and $dv/dt(0) = i_0/C$, two linear equations, and solve.
4. If the current is wanted, compute $i = C\,dv/dt$.

The next three sections carry out the recipe for the three cases, starting each with zero state as the lecture does and then generalising.

## 9.5 The overdamped response

### Two real exponentials

When $\alpha > \omega_0$, the square root $\sqrt{\alpha^2 - \omega_0^2}$ is a positive real number smaller than $\alpha$ (because $\alpha^2 - \omega_0^2 < \alpha^2$). So both roots are real and negative:

$$
s_1 = -\alpha + \sqrt{\alpha^2 - \omega_0^2} < 0, \qquad s_2 = -\alpha - \sqrt{\alpha^2 - \omega_0^2} < s_1 .
$$

The response to a step is a constant plus two decaying exponentials,

$$
v(t) = V_I + A_1e^{s_1t} + A_2e^{s_2t},
$$

which the lecture describes simply as "the sum of a couple of exponentials". It is convenient to write the two decay rates as positive numbers, $\alpha_1 = -s_1$ and $\alpha_2 = -s_2$, as the slide does: $v = V_I + A_1e^{-\alpha_1t} + A_2e^{-\alpha_2t}$.

### The constants

Let $d = v_0 - V_I$ be the initial distance from the final value. The two conditions of Section 9.4 are

$$
A_1 + A_2 = d, \qquad s_1A_1 + s_2A_2 = \frac{i_0}{C} .
$$

Multiply the first equation by $s_2$ and subtract it from the second: $(s_1 - s_2)A_1 = i_0/C - s_2d$. The roots are different, so we may divide by $s_1 - s_2$:

$$
A_1 = \frac{i_0/C - s_2\,d}{s_1 - s_2}, \qquad A_2 = d - A_1 = \frac{s_1\,d - i_0/C}{s_1 - s_2} .
$$

For the zero-state step response, $d = -V_I$ and $i_0 = 0$, so $A_1 = s_2V_I/(s_1 - s_2)$ and $A_2 = -s_1V_I/(s_1 - s_2)$.

> **Worked example 9.3: an overdamped step response**
>
> Use $L = 10$ mH, $C = 1$ μF, $R = 250\ \Omega$ and a step to $V_I = 5$ V from zero state. Worked example 9.1 found $s_1 = -5000$ s⁻¹ and $s_2 = -20\,000$ s⁻¹, so $s_1 - s_2 = 15\,000$ s⁻¹.
>
> Constants: $A_1 = (-20\,000)(5)/15\,000 = -20/3 = -6.667$ V and $A_2 = -(-5000)(5)/15\,000 = 5/3 = 1.667$ V. So
>
> $v(t) = 5 - \tfrac{20}{3}e^{-5000t} + \tfrac53e^{-20\,000t}$ V.
>
> Check $v(0) = 5 - 6.667 + 1.667 = 0$ ✓. The current is $i = C\,dv/dt = 10^{-6}\big(\tfrac{20}{3}\cdot5000\,e^{-5000t} - \tfrac53\cdot20\,000\,e^{-20\,000t}\big)$. Both coefficients equal $10^{-6}\times 33\,333 = 1/30$ A, so
>
> $i(t) = \tfrac{1}{30}\big(e^{-5000t} - e^{-20\,000t}\big)$ A $= 33.33\big(e^{-5000t} - e^{-20\,000t}\big)$ mA.
>
> Check $i(0) = 0$ ✓. The current peaks where $di/dt = 0$: $5000e^{-5000t} = 20\,000e^{-20\,000t}$, so $e^{15\,000t} = 4$ and $t = \ln4/15\,000 = 92.42$ μs. There $e^{-5000t} = 4^{-1/3} = 0.6300$ and $e^{-20\,000t} = 4^{-4/3} = 0.1575$, so $i_{\max} = 33.33\times0.4725 = 15.75$ mA, and the voltage is $v = 5 - 6.667(0.6300) + 1.667(0.1575) = 1.063$ V. This is where the voltage curve is steepest: its inflection point.
>
> The fast exponential has time constant $1/20\,000 = 50$ μs and is negligible after a couple of hundred microseconds; from then on $v \approx 5 - 6.667e^{-t/200\,\mu\text{s}}$, an ordinary first-order rise with time constant 200 μs. The voltage enters and stays within 2% of 5 V (that is, above 4.9 V) at about 840 μs.

### Why an overdamped step never overshoots

In the example the current is a difference of two exponentials, $e^{s_1t} - e^{s_2t}$. Since $s_1 > s_2$, the first exponential is larger than the second for every $t > 0$, so the current is positive for all $t > 0$. A positive current means $dv/dt = i/C > 0$: the capacitor voltage rises monotonically from 0 toward $V_I$ and never passes it. The same argument works for any overdamped zero-state step response, since $A_1s_1 = -A_2s_2 = s_1s_2V_I/(s_1 - s_2) > 0$ makes $i = C(A_1s_1e^{s_1t} + A_2s_2e^{s_2t}) = C\frac{s_1s_2V_I}{s_1 - s_2}\big(e^{s_1t} - e^{s_2t}\big)$, positive for $t > 0$. With a non-zero initial state, an overdamped response *can* cross its final value once (Exercise 8 explores this); it cannot oscillate, because a sum of two exponentials has at most one zero.

### The heavily overdamped limit: the inductor fades away

What happens for very large $R$? Then $\alpha \gg \omega_0$, and we can approximate the square root with $\sqrt{1 - x} \approx 1 - x/2$ for small $x$:

$$
s_1 = -\alpha + \alpha\sqrt{1 - \frac{\omega_0^2}{\alpha^2}} \approx -\alpha + \alpha\Big(1 - \frac{\omega_0^2}{2\alpha^2}\Big) = -\frac{\omega_0^2}{2\alpha} = -\frac{1/LC}{R/L} = -\frac{1}{RC},
$$

and $s_2 = -2\alpha - s_1 \approx -2\alpha = -R/L$. The slow root is the RC circuit's $-1/RC$, and the fast root is the RL circuit's $-R/L$. Physically, a big resistor carries only a small current, so the voltage $L\,di/dt$ across the inductor is small and the circuit behaves almost like the RC circuit of Chapter 7, with a brief RL transient at the start. For $R = 1000\ \Omega$ with our $L$ and $C$: exactly $s_1 = -50\,000 + \sqrt{2.5\times10^9 - 10^8} = -1010.2$ s⁻¹, against the approximation $-1/RC = -1000$ s⁻¹, about 1% apart. This is also why Section 9.3's root plot showed the slow root crawling back toward the origin: more resistance makes the RC time constant longer.

## 9.6 The underdamped response

### Complex roots

When $\alpha < \omega_0$, the number under the square root is negative. The lecture pulls the minus sign out so that what remains under the root is positive:

$$
\sqrt{\alpha^2 - \omega_0^2} = \sqrt{-1}\,\sqrt{\omega_0^2 - \alpha^2} = j\,\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} .
$$

The roots are the complex pair $s_{1,2} = -\alpha \pm j\omega_d$, and the total solution reads

$$
v(t) = V_I + A_1e^{-\alpha t}e^{j\omega_dt} + A_2e^{-\alpha t}e^{-j\omega_dt} .
$$

### From complex exponentials to sines and cosines

Euler's relation, $e^{jx} = \cos x + j\sin x$ (Chapter 8), turns the complex exponentials into sinusoids:

$$
A_1e^{j\omega_dt} + A_2e^{-j\omega_dt} = (A_1 + A_2)\cos\omega_dt + j(A_1 - A_2)\sin\omega_dt .
$$

Name the two coefficients $K_1 = A_1 + A_2$ and $K_2 = j(A_1 - A_2)$. Then

$$
v(t) = V_I + K_1e^{-\alpha t}\cos\omega_dt + K_2e^{-\alpha t}\sin\omega_dt .
$$

Are $K_1$ and $K_2$ real? They must be, because $v$ is a real voltage for all $t$. Concretely, the solution is real for all $t$ exactly when $A_2$ is the complex conjugate of $A_1$: if $A_1 = a + jb$ and $A_2 = a - jb$, then $K_1 = 2a$ and $K_2 = j(2jb) = -2b$, both real. So from now on we treat $K_1$ and $K_2$ as two real unknowns and never mention $A_1$, $A_2$ again. (You can also check directly that $e^{-\alpha t}\cos\omega_dt$ and $e^{-\alpha t}\sin\omega_dt$ each satisfy the homogeneous equation; Exercise 6 asks you to.)

### The constants

Differentiate with the product rule:

$$
\frac{dv}{dt} = e^{-\alpha t}\Big[(-\alpha K_1 + \omega_dK_2)\cos\omega_dt + (-\alpha K_2 - \omega_dK_1)\sin\omega_dt\Big].
$$

At $t = 0$, where $\cos = 1$, $\sin = 0$ and $e^{0} = 1$:

$$
v(0) = V_I + K_1 = v_0, \qquad \frac{dv}{dt}(0) = -\alpha K_1 + \omega_dK_2 = \frac{i_0}{C} .
$$

So $K_1 = v_0 - V_I$ and $K_2 = \big(i_0/C + \alpha K_1\big)/\omega_d$. The general underdamped step response is

$$
v(t) = V_I + e^{-\alpha t}\Big[(v_0 - V_I)\cos\omega_dt + \frac{i_0/C + \alpha(v_0 - V_I)}{\omega_d}\sin\omega_dt\Big].
$$

### The zero-state step response

With $v_0 = 0$ and $i_0 = 0$, the lecture's case: $K_1 = -V_I$ and $K_2 = -\alpha V_I/\omega_d$. So

$$
v(t) = V_I - V_Ie^{-\alpha t}\cos\omega_dt - V_I\frac{\alpha}{\omega_d}e^{-\alpha t}\sin\omega_dt .
$$

The Feynman check: if $R \to 0$ then $\alpha \to 0$, the exponential becomes 1, the sine term vanishes, $\omega_d \to \omega_0$, and $v = V_I - V_I\cos\omega_0t$, the LC result of Chapter 8. ✓

### One cosine instead of two

The lecture now invokes a fact it calls incredible: a scaled sum of a sine and a cosine of the *same* frequency is again a single sinusoid of that frequency. Precisely, for real $a$, $b$ not both zero,

$$
a\cos x + b\sin x = \sqrt{a^2 + b^2}\;\cos(x - \varphi), \qquad \cos\varphi = \frac{a}{\sqrt{a^2 + b^2}},\quad \sin\varphi = \frac{b}{\sqrt{a^2 + b^2}} .
$$

**Proof.** Expand the right side with the angle-difference formula: $\sqrt{a^2 + b^2}\,(\cos x\cos\varphi + \sin x\sin\varphi) = a\cos x + b\sin x$ by the definitions of $\cos\varphi$ and $\sin\varphi$. Such a $\varphi$ exists because the point $(a, b)/\sqrt{a^2 + b^2}$ lies on the unit circle. ∎

Apply it with $a = 1$ and $b = \alpha/\omega_d$ (both positive, so $\varphi = \tan^{-1}(\alpha/\omega_d)$ lies between 0 and $\pi/2$). The amplitude is

$$
\sqrt{1 + \frac{\alpha^2}{\omega_d^2}} = \sqrt{\frac{\omega_d^2 + \alpha^2}{\omega_d^2}} = \frac{\omega_0}{\omega_d},
$$

using $\omega_d^2 + \alpha^2 = \omega_0^2$. Therefore

$$
\boxed{\;v(t) = V_I - V_I\,\frac{\omega_0}{\omega_d}\,e^{-\alpha t}\cos\!\Big(\omega_dt - \tan^{-1}\frac{\alpha}{\omega_d}\Big).\;}
$$

This is the result of Lecture 15b. "Look at what I have", says the lecturer: a constant, a decaying exponential and a cosine. The cosine is the LC oscillation of Chapter 8, slightly slowed from $\omega_0$ to $\omega_d$ and slightly shifted in phase; the factor $e^{-\alpha t}$ shrinks it until only $V_I$ remains. The lecture's summary of the roles: $\omega_d$ is the oscillation frequency, $\alpha$ governs the rate of decay, $V_I$ is the final value, and $v(0)$ is the initial value.

### The current

The loop current follows from $i = C\,dv/dt$. Put $K_1 = -V_I$, $K_2 = -\alpha V_I/\omega_d$ into the derivative formula above. The cosine coefficient is $-\alpha(-V_I) + \omega_d(-\alpha V_I/\omega_d) = \alpha V_I - \alpha V_I = 0$, and the sine coefficient is $-\alpha(-\alpha V_I/\omega_d) - \omega_d(-V_I) = V_I(\alpha^2 + \omega_d^2)/\omega_d = V_I\omega_0^2/\omega_d$. So $dv/dt = V_I(\omega_0^2/\omega_d)e^{-\alpha t}\sin\omega_dt$ and, since $C\omega_0^2 = C/LC = 1/L$,

$$
i(t) = \frac{V_I}{L\,\omega_d}\,e^{-\alpha t}\sin\omega_dt .
$$

Checks: $i(0) = 0$ ✓; for $R \to 0$, $V_I/(L\omega_0) = V_I\sqrt{LC}/L = V_I\sqrt{C/L}$, the LC current amplitude of Chapter 8 ✓. The current is a pure damped *sine*, with no phase shift. This is the form that Homework 10 asks for, $i = I\sin(\omega t + \phi)e^{-\alpha t}$, with $I = V_o/(L\omega_d)$, $\omega = \omega_d$, $\phi = 0$ and $\alpha = R/2L$.

### Peaks, troughs and overshoot

The voltage has a maximum or minimum wherever its slope, hence the current, is zero: $\sin\omega_dt = 0$, at $t_k = k\pi/\omega_d$ for $k = 1, 2, 3, \ldots$ At these instants the sine term of $v$ vanishes and $\cos\omega_dt_k = (-1)^k$, so

$$
v(t_k) = V_I\Big(1 - (-1)^k e^{-\alpha k\pi/\omega_d}\Big).
$$

The odd $k$ give peaks above $V_I$, the even $k$ give troughs below it. The first peak, at half a period of the damped oscillation, is the largest. Its excess over the final value, as a fraction of the step, is the **overshoot**:

$$
\text{overshoot} = \frac{v(t_1) - V_I}{V_I} = e^{-\alpha\pi/\omega_d} .
$$

Successive peaks shrink by the factor $e^{-2\pi\alpha/\omega_d}$ per period. Notice that the peaks lie on the curves $V_I \pm V_Ie^{-\alpha t}$, a little inside the true envelope $V_I \pm V_I(\omega_0/\omega_d)e^{-\alpha t}$; the two are indistinguishable when $\alpha \ll \omega_0$.

> **Worked example 9.4: an underdamped step response, with every number**
>
> Use $L = 10$ mH, $C = 1$ μF, $R = 20\ \Omega$ and a step to $V_I = 5$ V from zero state. From Worked example 9.1, $\alpha = 1000$ s⁻¹, $\omega_0 = 10^4$ rad/s and $\omega_d = 9949.9$ rad/s.
>
> Frequency and period: $f_d = \omega_d/2\pi = 1583.6$ Hz and $T_d = 2\pi/\omega_d = 631.5$ μs, compared with $T_0 = 628.3$ μs for the lossless circuit. The resistor lengthens the period by only 0.5%.
>
> Amplitude factor and phase: $\omega_0/\omega_d = 1.0050$ and $\tan^{-1}(\alpha/\omega_d) = \tan^{-1}(0.1005) = 0.1002$ rad $= 5.74°$. So $v(t) = 5 - 5.025\,e^{-1000t}\cos(9949.9t - 0.1002)$ V.
>
> Decay: the envelope has time constant $1/\alpha = 1$ ms, about 1.6 periods.
>
> First peak: at $t_1 = \pi/\omega_d = 315.7$ μs, $v = 5(1 + e^{-1000\pi/9949.9}) = 5(1 + e^{-0.3157}) = 5(1 + 0.7292) = 8.646$ V, an overshoot of 72.9%. The lossless circuit would reach 10 V.
>
> First trough: at $t_2 = 631.5$ μs, $v = 5(1 - e^{-0.6315}) = 5(1 - 0.5318) = 2.341$ V. Second peak: at $t_3 = 947.2$ μs, $v = 5(1 + e^{-0.9472}) = 6.939$ V. The deviation from 5 V shrinks by the factor 0.5318 every period: $3.646 \to 1.939$, and $1.939/3.646 = 0.5318$ ✓.
>
> Current: $i = \dfrac{5}{0.01\times9949.9}e^{-1000t}\sin9949.9t = 50.25\,e^{-1000t}\sin9949.9t$ mA. Its first maximum is where $di/dt = 0$, which gives $\tan\omega_dt = \omega_d/\alpha = 9.950$, so $\omega_dt = 1.4706$ rad and $t = 147.8$ μs; there $i = 50.25\,e^{-0.1478}\sin(1.4706) = 43.13$ mA, below the 50 mA of the lossless circuit.

<!-- visual:f9-2 -->

The figure plots this response for the first 4 ms. Look first at the dashed envelope curves: the oscillation fits between them, touching near each peak, and the gap between them closes with the 1 ms time constant $1/\alpha$. Then look at the spacing of the marked peaks: one damped period, 631.5 μs, apart, set by $\omega_d$ and hardly different from the LC period. The two features are controlled by two different numbers, $\alpha$ for the shrinking and $\omega_d$ for the timing, and both come straight out of the characteristic equation. This is the waveform of the gate-ringing demonstration, and with it the lecture "closes the loop" on that experiment.

## 9.7 The critically damped response

### A repeated root needs a second solution

When $\alpha = \omega_0$, the characteristic equation is $s^2 + 2\alpha s + \alpha^2 = (s + \alpha)^2 = 0$, with the single root $s = -\alpha$ counted twice. The trial $Ae^{st}$ now produces only one solution, $e^{-\alpha t}$, and one solution with one constant cannot satisfy two initial conditions. The lecture skips this case and refers to the course notes; we work it out.

**Claim.** When $\alpha = \omega_0$, the function $te^{-\alpha t}$ also solves the homogeneous equation $v'' + 2\alpha v' + \alpha^2v = 0$.

**Proof.** Let $y = te^{-\alpha t}$. By the product rule, $y' = e^{-\alpha t} - \alpha te^{-\alpha t} = e^{-\alpha t}(1 - \alpha t)$, and differentiating again, $y'' = -\alpha e^{-\alpha t}(1 - \alpha t) + e^{-\alpha t}(-\alpha) = e^{-\alpha t}(\alpha^2t - 2\alpha)$. Then

$$
y'' + 2\alpha y' + \alpha^2y = e^{-\alpha t}\Big[(\alpha^2t - 2\alpha) + 2\alpha(1 - \alpha t) + \alpha^2t\Big] = e^{-\alpha t}\Big[\alpha^2t - 2\alpha + 2\alpha - 2\alpha^2t + \alpha^2t\Big] = 0 . \;∎
$$

Where does $te^{-\alpha t}$ come from? From the underdamped solution, by letting $\omega_d$ shrink to zero. The sine term there is $\big(i_0/C + \alpha K_1\big)\,e^{-\alpha t}\,\dfrac{\sin\omega_dt}{\omega_d}$, and as $\omega_d \to 0$ the ratio $\sin(\omega_dt)/\omega_d$ tends to $t$ (because $\sin x \approx x$ for small $x$). The oscillation's period becomes infinite, and what is left of the sine is a straight-line factor $t$. So the critically damped response is not a separate species; it is the common boundary of the other two, and the formulas join continuously.

### The constants and the zero-state response

The general solution is $v(t) = V_I + (B_1 + B_2t)e^{-\alpha t}$. At $t = 0$, $v(0) = V_I + B_1 = v_0$, and $dv/dt = \big(B_2 - \alpha B_1 - \alpha B_2t\big)e^{-\alpha t}$ gives $dv/dt(0) = B_2 - \alpha B_1 = i_0/C$. Hence

$$
B_1 = v_0 - V_I, \qquad B_2 = \frac{i_0}{C} + \alpha(v_0 - V_I).
$$

For the zero-state step, $B_1 = -V_I$ and $B_2 = -\alpha V_I$:

$$
v(t) = V_I - V_I(1 + \alpha t)e^{-\alpha t}, \qquad i(t) = C\frac{dv}{dt} = C V_I\alpha^2te^{-\alpha t} = \frac{V_I}{L}\,te^{-\alpha t},
$$

where the last step uses $C\alpha^2 = C\omega_0^2 = 1/L$. The current is never negative, so the voltage rises monotonically to $V_I$ without overshoot. The current peaks at $t = 1/\alpha$ (set $d(te^{-\alpha t})/dt = e^{-\alpha t}(1 - \alpha t) = 0$), with value $V_I/(L\alpha e)$.

> **Worked example 9.5: the critically damped circuit**
>
> With $L = 10$ mH and $C = 1$ μF, critical damping needs $R = 2\sqrt{L/C} = 200\ \Omega$, giving $\alpha = \omega_0 = 10^4$ s⁻¹. For a 5 V step from zero state,
>
> $v(t) = 5 - 5\big(1 + 10^4t\big)e^{-10^4t}$ V, $\quad i(t) = \dfrac{5}{0.01}\,te^{-10^4t} = 500\,te^{-10^4t}$ A.
>
> At $t = 100$ μs ($\alpha t = 1$): $v = 5 - 5(2)e^{-1} = 5 - 3.679 = 1.321$ V, and the current is at its peak, $500\times10^{-4}\times e^{-1} = 18.39$ mA. At $t = 200$ μs ($\alpha t = 2$): $v = 5 - 5(3)e^{-2} = 2.970$ V.
>
> When is $v$ within 2% of its final value? We need $5(1 + x)e^{-x} = 0.1$, that is $(1 + x)e^{-x} = 0.02$ with $x = \alpha t$. This has no closed-form solution; a few steps of trial and error (or Newton's method) give $x = 5.834$, so $t = 583.4$ μs. Compare 840 μs for the overdamped $R = 250\ \Omega$ and 3.84 ms for the underdamped $R = 20\ \Omega$.

### In what sense is critical damping "fastest"?

The lecture describes the critically damped curve as one that "goes up and kind of settles down almost immediately". We can make that precise, and the precise statement has a qualification worth knowing.

**Statement.** Among series RLC circuits with given $L$ and $C$, the zero-state step response does not overshoot if and only if $\zeta \ge 1$, and among those, critical damping ($\zeta = 1$) has the fastest final decay.

**Reasoning.** If $\zeta < 1$ the circuit is underdamped and the first peak overshoots by $e^{-\alpha\pi/\omega_d} > 0$. If $\zeta > 1$ the current $\propto e^{s_1t} - e^{s_2t}$ is positive (Section 9.5), and if $\zeta = 1$ it is $\propto te^{-\alpha t} \ge 0$, so in both cases the voltage rises monotonically and never exceeds $V_I$. For $\zeta \ge 1$ the response eventually decays like its slowest exponential, the root closest to zero. With $\alpha = \zeta\omega_0$ that root is $s_1 = -\omega_0\big(\zeta - \sqrt{\zeta^2 - 1}\big)$. The bracket equals 1 at $\zeta = 1$ and decreases as $\zeta$ grows (its derivative, $1 - \zeta/\sqrt{\zeta^2 - 1}$, is negative for $\zeta > 1$). So the slowest decay rate is largest, equal to $\omega_0$, exactly at $\zeta = 1$. ∎

**The qualification.** "Fastest" here means the fastest response *that never overshoots*, judged by its eventual decay. If a small overshoot is acceptable, a slightly underdamped circuit gets inside a tolerance band sooner. For our $L$ and $C$ with $R = 150\ \Omega$ ($\zeta = 0.75$) the overshoot is only 2.8%, and the response stays within 2% of 5 V from 574 μs onward, slightly sooner than the 583 μs of critical damping. Designers of fast logic and of measuring instruments often aim a little below $\zeta = 1$ for this reason.

## 9.8 Comparing the three responses

The table collects the zero-state step responses of our running circuit ($L = 10$ mH, $C = 1$ μF, $V_I = 5$ V) for a range of resistors. The settling time is the time after which $v$ stays within 2% of 5 V. The overshoot of the underdamped rows is $e^{-\pi\zeta/\sqrt{1 - \zeta^2}}$, which is the same as $e^{-\alpha\pi/\omega_d}$ written in terms of $\zeta$ (since $\alpha/\omega_d = \zeta\omega_0/(\omega_0\sqrt{1 - \zeta^2})$).

| $R$ (Ω) | $\alpha$ (s⁻¹) | $\zeta$ | case | overshoot | 2% settling time |
|---|---|---|---|---|---|
| 20 | 1000 | 0.1 | underdamped | 72.9% | 3.84 ms |
| 100 | 5000 | 0.5 | underdamped | 16.3% | 808 μs |
| 150 | 7500 | 0.75 | underdamped | 2.8% | 574 μs |
| 200 | 10 000 | 1 | critically damped | 0 | 583 μs |
| 250 | 12 500 | 1.25 | overdamped | 0 | 840 μs |
| 500 | 25 000 | 2.5 | overdamped | 0 | 1.90 ms |
| 1000 | 50 000 | 5 | overdamped | 0 | 3.88 ms |

Read the last column from top to bottom. The settling time falls as $R$ rises toward the critical value, reaches its minimum near $\zeta \approx 0.75$ to 1, and then grows again, roughly in proportion to $R$ once the circuit is heavily overdamped (the slow root $\approx -1/RC$). Too little resistance leaves the circuit ringing; too much makes it sluggish. Notice also that the 20 Ω and 1000 Ω circuits take almost the same time to settle, for completely different reasons.

<!-- visual:f9-3 -->

The figure overlays four step responses: the lossless LC circuit ($R = 0$), the underdamped 20 Ω circuit, the critically damped 200 Ω circuit and the overdamped 1000 Ω circuit. It reproduces the slide on which the lecture sets the three cases side by side, with numbers attached. Notice where the curves agree: all four start at 0 with zero slope (zero initial current means zero initial $dv/dt$), and all except the lossless one end at $V_I$. Everything between the two ends is decided by $\zeta$.

<!-- visual:i9-1 -->

The interactive lets you build the circuit yourself. Choose series or parallel, set $R$, $L$, $C$, the step $V_I$ and the initial state $v(0)$, $i(0)$, and watch the capacitor voltage, the current, the roots in the complex plane and the readouts of $\alpha$, $\omega_0$, $\omega_d$, $\zeta$ and $Q$. Three experiments are worth doing. First, with the series circuit and zero state, sweep $R$ slowly from 0 to 1000 Ω and watch the roots travel round the circle of Section 9.3 while the waveform changes character at 200 Ω. Second, at $R = 20\ \Omega$, double $L$: the ringing gets slower *and* lasts longer, because $\alpha = R/2L$ halves while $\omega_0$ falls only by $\sqrt2$. Third, set $v(0) = 2$ V and $i(0) = -20$ mA and confirm the downward start of Worked example 9.2.

## 9.9 Q, the damping ratio and the decay envelope

### The quality factor

The lecture introduces one more number, defined from the same two coefficients:

$$
Q = \frac{\omega_0}{2\alpha} .
$$

It is called the **quality factor**, and the lecturer describes it as "an indication of how ringy the circuit is": a high-$Q$ circuit rings for a long time, a low-$Q$ circuit for a short time. For the series RLC circuit,

$$
Q = \frac{1/\sqrt{LC}}{R/L} = \frac{1}{R}\sqrt{\frac LC} = \frac{\omega_0L}{R} .
$$

Since $\zeta = \alpha/\omega_0$, the damping ratio and the quality factor carry the same information: $\zeta = 1/(2Q)$. The three cases become: underdamped when $Q > 1/2$, critically damped when $Q = 1/2$, overdamped when $Q < 1/2$. Opening Lecture 16, the lecturer summarises $Q$ as the frequency of oscillation divided by the rate of damping, "a fight between the frequency of oscillation and how heavily I damp".

### Why Q counts the cycles of ringing

The lecture states that $Q$ is approximately the number of cycles the circuit rings before the ringing stops. Here is why, and what "stops" means. One damped period lasts $T_d = 2\pi/\omega_d$. During that time the envelope $e^{-\alpha t}$ shrinks by the factor $e^{-2\pi\alpha/\omega_d}$. After $N$ periods it has shrunk by $e^{-2\pi N\alpha/\omega_d}$. Put $N = Q = \omega_0/2\alpha$:

$$
e^{-2\pi Q\alpha/\omega_d} = e^{-\pi\,\omega_0/\omega_d} \approx e^{-\pi} = 0.043 \qquad (\text{when } \omega_d \approx \omega_0).
$$

So after $Q$ cycles the oscillation is down to about 4% of its starting size, small enough that on an oscilloscope it looks finished. For the 20 Ω circuit, $Q = 5$ and the exact factor after 5 periods is $e^{-\pi\times1.005} = 0.0425$. The rule is a convenient approximation, not a law: the ringing never strictly stops, and "about $Q$ cycles" means "until it is a few percent of its initial size".

Other quantities are just as easy to express through $Q$:

- Damped frequency: $\omega_d = \omega_0\sqrt{1 - \zeta^2} = \omega_0\sqrt{1 - 1/(4Q^2)}$. For $Q = 5$ this is $0.995\,\omega_0$; for $Q > 3$ the two differ by less than 1.5%.
- Amplitude ratio of successive peaks: $e^{-2\pi\alpha/\omega_d} = e^{-2\pi/\sqrt{4Q^2 - 1}} \approx e^{-\pi/Q}$.
- Overshoot of the zero-state step response: $e^{-\pi/\sqrt{4Q^2 - 1}}$. For $Q = 5$, $e^{-\pi/\sqrt{99}} = e^{-0.3157} = 0.729$ ✓.

(To pass between the forms, use $\alpha/\omega_d = \zeta/\sqrt{1 - \zeta^2}$ with $\zeta = 1/2Q$, which gives $\alpha/\omega_d = 1/\sqrt{4Q^2 - 1}$.)

### Measuring α from an oscilloscope trace

The envelope $e^{-\alpha t}$ has a time constant $1/\alpha$: after $1/\alpha$ seconds the size of the ringing has fallen to $1/e = 36.8\%$ of its starting value. Lab 3 of the course uses exactly this to measure the decay rate: measure the time $\tau_T$ over which the oscillation's peaks fall by $1/e$, then $\alpha_T = 1/\tau_T$. The oscillation frequency comes from the spacing of zero crossings or peaks, $\omega_d = 2\pi/T_d$. Two readings off a screen give $\alpha$ and $\omega_d$, and from them $\omega_0 = \sqrt{\omega_d^2 + \alpha^2}$ and $Q$.

### Q and energy (beyond the lecture)

The lecture postpones a deeper look at $Q$. A standard interpretation, not given in this lecture, uses energy. Let $u = v - V_I$ be the capacitor voltage measured from its final value, and define the stored "deviation energy" $\mathcal E = \tfrac12Cu^2 + \tfrac12Li^2$, as in Chapter 8. With a constant input, KVL gives $L\,di/dt = V_I - Ri - v = -u - Ri$, and $C\,du/dt = i$. Therefore

$$
\frac{d\mathcal E}{dt} = Cu\frac{du}{dt} + Li\frac{di}{dt} = u\,i + i(-u - Ri) = -Ri^2 .
$$

The stored energy decreases at exactly the rate at which the resistor turns it into heat, and it can never increase. That is the physics behind the damping: with $R = 0$ the right side is zero and the LC oscillation keeps its energy forever (Chapter 8).

At the peaks and troughs of $v$ the current is zero, so all the energy is in the capacitor: $\mathcal E_k = \tfrac12C\big(v(t_k) - V_I\big)^2 = \tfrac12CV_I^2e^{-2\alpha k\pi/\omega_d}$. One full cycle later ($k \to k + 2$), the energy has fallen by the factor $e^{-4\pi\alpha/\omega_d}$. The fraction lost per cycle is therefore $1 - e^{-4\pi\alpha/\omega_d}$, and when $Q$ is large ($\alpha \ll \omega_0$) this is approximately $4\pi\alpha/\omega_0 = 2\pi/Q$, using $1 - e^{-x} \approx x$ for small $x$. In words:

$$
Q \approx 2\pi\,\frac{\text{energy stored}}{\text{energy lost per cycle}} \qquad (Q \gg 1).
$$

The approximation needs a genuinely high $Q$. For $Q = 50$ the exact fraction lost per cycle is 11.8% against $2\pi/50 = 12.6\%$. For $Q = 5$ it is 71.7%, nowhere near $2\pi/5$; low-$Q$ circuits lose most of their energy in a single cycle.

The formula $Q = \omega_0L/R$ also explains the reading on the impedance meter used in Lab 3. The meter reports a "$Q$" for an inductor at its test frequency, defined as $Q = \omega L/R_P$ with $R_P$ the resistance of the winding. That is the quality factor that a series RLC circuit would have if the winding resistance were its only resistor and it resonated at the test frequency.

## 9.10 The parallel RLC circuit

### The circuit and its equation

The lecture notes that a parallel RLC circuit leads to the same characteristic equation with a different formula for $\alpha$. We derive it. Connect a current source $I(t)$, a resistor $R$, an inductor $L$ and a capacitor $C$ all in parallel between one node, of voltage $v$, and ground. The state variables are again the capacitor voltage $v$ and the inductor current $i_L$, taken as flowing from the node down through the inductor. KCL at the node: the source current equals the sum of the three branch currents,

$$
C\frac{dv}{dt} + \frac vR + i_L = I(t), \qquad\text{with}\quad v = L\frac{di_L}{dt}.
$$

To get one equation for $i_L$, substitute $v = L\,di_L/dt$ (so $dv/dt = L\,d^2i_L/dt^2$):

$$
LC\frac{d^2i_L}{dt^2} + \frac LR\frac{di_L}{dt} + i_L = I(t) \quad\Longrightarrow\quad \frac{d^2i_L}{dt^2} + \frac{1}{RC}\frac{di_L}{dt} + \frac1{LC}\,i_L = \frac{I(t)}{LC}.
$$

The characteristic equation is $s^2 + s/RC + 1/LC = 0$, which is the canonical form $s^2 + 2\alpha s + \omega_0^2 = 0$ with

$$
\boxed{\;\omega_0 = \frac1{\sqrt{LC}}, \qquad \alpha = \frac{1}{2RC}, \qquad Q = \frac{\omega_0}{2\alpha} = R\sqrt{\frac CL} = \frac{R}{\omega_0L}\quad\text{(parallel RLC)}.\;}
$$

Differentiating the KCL equation instead gives $C\,d^2v/dt^2 + (1/R)\,dv/dt + v/L = dI/dt$, with the same characteristic equation, as Section 9.2 taught us to expect.

### The resistor works the other way round

In the series circuit a *small* resistor means little damping; in the parallel circuit a *large* one does. The reason is that the two circuits waste energy in opposite ways. A series resistor dissipates $Ri^2$ from the current that the oscillation must push through it, so the ideal series resistor is a short circuit ($R = 0$). A parallel resistor dissipates $v^2/R$ from the voltage that the oscillation puts across it, so the ideal parallel resistor is an open circuit ($R = \infty$). The critical value for the parallel circuit is $R = \tfrac12\sqrt{L/C}$; larger $R$ gives an underdamped circuit.

| | series RLC | parallel RLC |
|---|---|---|
| natural frequency $\omega_0$ | $1/\sqrt{LC}$ | $1/\sqrt{LC}$ |
| decay rate $\alpha$ | $R/2L$ | $1/2RC$ |
| quality factor $Q$ | $\frac1R\sqrt{L/C}$ | $R\sqrt{C/L}$ |
| lossless limit | $R \to 0$ | $R \to \infty$ |
| underdamped when | $R < 2\sqrt{L/C}$ | $R > \tfrac12\sqrt{L/C}$ |

The two columns are related by a systematic exchange (duality): voltage with current, series with parallel, $L$ with $C$, and resistance $R$ with conductance $1/R$. Swapping in the series formula $\alpha = R/2L$ gives $(1/R)/2C = 1/2RC$, the parallel formula.

> **Worked example 9.6: releasing a charged parallel RLC circuit**
>
> A parallel circuit with $R = 1$ kΩ, $L = 10$ mH and $C = 1$ μF has no source ($I = 0$). At $t = 0$ the capacitor holds $v(0) = 10$ V and the inductor carries no current. Find $v(t)$ and $i_L(t)$.
>
> Parameters: $\omega_0 = 10^4$ rad/s as before, $\alpha = 1/(2\times1000\times10^{-6}) = 500$ s⁻¹, $Q = 10^4/1000 = 10$, $\zeta = 0.05$: lightly damped. $\omega_d = \sqrt{10^8 - 2.5\times10^5} = 9987.5$ rad/s. (The same three parts in *series* would have $\alpha = 1000/0.02 = 50\,000$ s⁻¹ and be heavily overdamped.)
>
> There is no source, so the final value is 0 and $v = e^{-\alpha t}(K_1\cos\omega_dt + K_2\sin\omega_dt)$. Initial value: $K_1 = 10$ V. Initial slope from KCL: $C\,dv/dt = -v/R - i_L$, so $dv/dt(0) = (-10/1000 - 0)/10^{-6} = -10^4$ V/s. Then $-\alpha K_1 + \omega_dK_2 = -10^4$ gives $K_2 = (-10^4 + 5000)/9987.5 = -0.5006$ V. So
>
> $v(t) = e^{-500t}\big(10\cos9987.5t - 0.5006\sin9987.5t\big)$ V $= 10\,e^{-\alpha t}\big(\cos\omega_dt - \tfrac{\alpha}{\omega_d}\sin\omega_dt\big)$.
>
> Inductor current: it obeys the same characteristic equation, with $i_L(0) = 0$ and $di_L/dt(0) = v(0)/L = 10/0.01 = 1000$ A/s. So $i_L = (1000/\omega_d)\,e^{-\alpha t}\sin\omega_dt = 100.1\,e^{-500t}\sin9987.5t$ mA.
>
> After one period, $T_d = 2\pi/\omega_d = 629.1$ μs, the oscillation is back in phase with its start (the cosine is 1 and the sine is 0), and the voltage is $10\,e^{-500\times629.1\times10^{-6}} = 10\,e^{-0.3146} = 7.30$ V, just past the true peak, which falls a little earlier. With $Q = 10$ the circuit rings for about ten cycles, roughly 6.3 ms.
>
> Compare the series formula for the same initial state: there the capacitor voltage started with zero slope, because the loop current was zero. Here the voltage starts falling at once, because the parallel resistor begins draining the capacitor immediately.

## 9.11 Sketching a second-order response by inspection

### The expert's shortcut

The lecture closes with a method for which it coins a playful name: experts, it says, "don't go around writing 15 pages of differential equations"; they look at the circuit and the sketch "pops out". The procedure parallels the initial-value, final-value, time-constant method for first-order circuits (Chapter 7), with two extra ingredients. For the capacitor voltage of a step-driven series RLC circuit:

1. **Initial value.** $v(0^+) = v(0^-)$, from the given state; the capacitor holds its voltage.
2. **Final value.** For a constant input the capacitor is eventually an open circuit and the inductor a short, so $v(\infty) = V_I$. "You have nailed the two ends", the lecturer says, "and you cannot go wrong with the stuff in the middle."
3. **Character of the middle.** Write the characteristic equation, read off $\alpha$ and $\omega_0$, and decide the case. If underdamped, compute $\omega_d$ (the ringing period is $2\pi/\omega_d$) and $Q$ (the ringing lasts about $Q$ cycles).
4. **Initial direction.** The lecture leaves this as a puzzle at the end of Lecture 15b and answers it at the start of Lecture 16. The inductor is as "stubborn" about its current as the capacitor is about its voltage. If $i(0)$ is negative, the inductor is pulling charge *out* of the capacitor, so the capacitor voltage must begin by falling, whatever the source is doing. In symbols, $dv/dt(0^+) = i(0)/C$.

The method gives the shape, the timing and the endpoints. The lecture says plainly what it does not give cheaply: the maximum amplitude of the swings. For that, solve the equation.

> **Worked example 9.7: sketch first, then check**
>
> Take the circuit and state of Worked example 9.2: $L = 10$ mH, $C = 1$ μF, $R = 20\ \Omega$, $v(0) = 2$ V, $i(0) = -20$ mA, step to $V_I = 5$ V.
>
> Sketch. Start at 2 V. End at 5 V. $\alpha = 1000$ s⁻¹ $< \omega_0 = 10^4$ rad/s, so underdamped with $Q = 5$: ringing with period $631.5$ μs, lasting about 5 cycles, roughly 3 ms. Initial current negative, so the curve starts *downward*, at $i(0)/C = -2\times10^4$ V/s. Worked example 9.2 found $di/dt(0^+) = 340$ A/s, so the current climbs back through zero after roughly $0.02/340 \approx 59$ μs, and that is where the voltage should bottom out.
>
> Check by solving. $K_1 = v_0 - V_I = -3$ V and $K_2 = \big(i_0/C + \alpha K_1\big)/\omega_d = (-20\,000 - 3000)/9949.9 = -2.312$ V, so
>
> $v(t) = 5 - e^{-1000t}\big(3\cos9949.9t + 2.312\sin9949.9t\big)$ V.
>
> The oscillating part has initial amplitude $\sqrt{3^2 + 2.312^2} = 3.787$ V. Evaluating, the minimum is 1.437 V at $t = 55.9$ μs (close to the 59 μs estimate, which assumed a constant $di/dt$), and the largest value is 7.599 V at $t = 371.7$ μs. Both the sketch and the solution agree: a brief dip, then a large overshoot, then about five cycles of decaying ringing around 5 V.

<!-- visual:f9-4 -->

The figure shows the sketching procedure in four layers for this example: the two endpoint markers, the ringing period and the "about $Q$ cycles" window, the initial tangent line of slope $-2\times10^4$ V/s, and finally the exact curve drawn over the sketch. Notice how much of the curve the first three layers pin down before any differential equation is solved, and notice what they do not pin down: the height of the first overshoot, 7.60 V, comes only from the full solution.

### Limits of the method

The shortcut assumes a constant input after $t = 0$ and a circuit that reduces to a series (or parallel) RLC. For other inputs, or networks with several resistors, the initial and final values still come from the open-capacitor and shorted-inductor pictures, but $\alpha$ and $\omega_0$ must be read from that circuit's own characteristic equation. Lecture 17 of the course shows how to write that equation directly from the circuit using impedances (Chapter 10).

## 9.12 Resonance, and second-order networks in the lab

### Driving at the natural frequency

The frequency $\omega_0$ is called the circuit's **natural** or **resonant** frequency, and the word "resonant" refers to what happens when we drive the circuit with a sinusoid instead of a step. Chapter 10 develops the general method (complex exponentials and impedances). Here we can already get the key fact for the series circuit with the tools of this chapter, which makes the meaning of $Q$ in the frequency domain clear.

Drive the series RLC loop with $v_I = V\cos\omega t$. By Section 9.2 the loop current satisfies $L\,i'' + R\,i' + i/C = dv_I/dt = -V\omega\sin\omega t$. The homogeneous part of the solution decays like $e^{-\alpha t}$, so after a few multiples of $1/\alpha$ only a particular solution survives; this is the *sinusoidal steady state*. Take $R > 0$ and try $i = a\cos\omega t + b\sin\omega t$. Then $i' = \omega(-a\sin\omega t + b\cos\omega t)$ and $i'' = -\omega^2(a\cos\omega t + b\sin\omega t)$. Substituting and collecting the cosine and sine terms:

$$
\cos\omega t:\;\; a\Big(\frac1C - L\omega^2\Big) + R\omega b = 0, \qquad \sin\omega t:\;\; b\Big(\frac1C - L\omega^2\Big) - R\omega a = -V\omega .
$$

Divide both by $\omega$ and write $X = \omega L - 1/(\omega C)$, so that $(1/C - L\omega^2)/\omega = -X$. The equations become $-Xa + Rb = 0$ and $-Xb - Ra = -V$. The first gives $b = Xa/R$; the second then gives $a(R + X^2/R) = V$. Hence

$$
a = \frac{VR}{R^2 + X^2}, \qquad b = \frac{VX}{R^2 + X^2}, \qquad \text{current amplitude } \sqrt{a^2 + b^2} = \frac{V}{\sqrt{R^2 + X^2}} .
$$

The resistor voltage $Ri$ therefore has amplitude ratio

$$
H(\omega) = \frac{R}{\sqrt{R^2 + \big(\omega L - 1/\omega C\big)^2}} .
$$

$H$ is largest, equal to 1, when $\omega L = 1/\omega C$, that is at $\omega = 1/\sqrt{LC} = \omega_0$: at resonance the inductor and capacitor voltages cancel and the source sees only the resistor. Away from $\omega_0$ the response falls off. It has fallen by a factor $\sqrt2$ (half power, since power goes as the square) when $|X| = R$. Solving $\omega L - 1/\omega C = \pm R$, multiplied by $\omega/L$, gives $\omega^2 \mp 2\alpha\omega - \omega_0^2 = 0$, whose positive roots are

$$
\omega_{\pm} = \sqrt{\alpha^2 + \omega_0^2} \pm \alpha, \qquad \omega_+ - \omega_- = 2\alpha, \qquad \omega_+\omega_- = \omega_0^2 .
$$

The half-power bandwidth is exactly $2\alpha$, and so

$$
Q = \frac{\omega_0}{2\alpha} = \frac{\omega_0}{\omega_+ - \omega_-} .
$$

The same number that counts the cycles of ringing in the step response also measures how sharply the circuit selects frequencies near $\omega_0$. A circuit that rings for a long time is a narrow filter, and a narrow filter rings for a long time. This is precisely the relation that Lab 3 asks students to use: the response falls by $\sqrt2$ at $\omega \approx \omega_{SP} \pm \alpha_T$, and $Q = \omega_{SP}/2\alpha_T$. Our exact result shows that the bandwidth is exactly $2\alpha$ and that the "$\pm\alpha$" is accurate when $\alpha \ll \omega_0$.

For the 20 Ω circuit ($\alpha = 1000$ s⁻¹, $\omega_0 = 10^4$ rad/s), $\sqrt{\alpha^2 + \omega_0^2} = 10\,049.9$, so $\omega_- = 9049.9$ rad/s and $\omega_+ = 11\,049.9$ rad/s. Their difference is 2000 = $2\alpha$ ✓, their product is $10^8 = \omega_0^2$ ✓, and $Q = 10^4/2000 = 5$, the same $Q$ that gave five cycles of ringing. One more striking fact (beyond the lecture): at resonance the current amplitude is $V/R$, so the capacitor voltage amplitude is $(V/R)/(\omega_0C) = QV$. A 1 V drive at 10⁴ rad/s puts 5 V across the capacitor.

<!-- visual:f9-5 -->

The figure plots $H(\omega)$ for the 20 Ω circuit ($Q = 5$) and the 100 Ω circuit ($Q = 1$) on a logarithmic frequency axis. Both peak at exactly $\omega_0$; the high-$Q$ curve is much narrower, and the marked half-power points sit $2\alpha$ apart. On the logarithmic axis each curve is symmetric about $\omega_0$, which is the statement $\omega_+\omega_- = \omega_0^2$.

### Lab 3: the network on the bench

Lab 3 of 6.002, "Second-Order Networks", builds a series loop from a signal generator, a capacitor, an inductor and a resistor, and measures the voltage across the resistor, $v_{OUT} = Ri$. Two details of the real setup matter.

First, the generator is not an ideal source: it has an internal resistance $R_{IN} = 50\ \Omega$ in series. The loop resistance is $R + R_{IN}$, so $\alpha = (R + R_{IN})/2L$. (The lab's script even defines Reff = R + RIN.)

Second, real elements are not ideal. The lab models a real inductor as an ideal one in series with a parasitic resistance $R_P$, the resistance of its winding, and a real capacitor as an ideal one in parallel with a leakage conductance $G_P$. At the lab's frequencies the leakage can be ignored, but $R_P$ adds to the loop resistance and increases $\alpha$. The post-lab exercises ask students to recompute $\alpha$, $\omega_d$ and $Q$ with the measured $R_P$ and see whether this explains the gap between prediction and measurement.

For a step input from rest, the loop current is the zero-state current of Section 9.6 with the total loop resistance, so

$$
v_{OUT}(t) = \frac{R\,V_{TI}}{L\,\omega_d}\,e^{-\alpha t}\sin\omega_dt ,
$$

where $R$ is the resistor across which $v_{OUT}$ is measured (the generator's $R_{IN}$ carries the same current but is not part of the measurement), while $\alpha$ and $\omega_d$ use the total loop resistance. This has the lab's form $V_{TO}e^{-\alpha_Tt}\sin(\omega_Tt + \phi_T)$ with $\phi_T = 0$ for this zero-state case. Its peaks occur where $dv_{OUT}/dt = 0$, which gives $\tan\omega_dt = \omega_d/\alpha$, the relation the lab asks students to verify.

> **Worked example 9.8: a lab-style step response**
>
> A loop like the lab's uses $L = 40$ mH, $C = 10$ nF, $R = 150\ \Omega$ and a generator with $R_{IN} = 50\ \Omega$ stepping from 0 to $V_{TI} = 10$ V. Find $\alpha$, $\omega_0$, $\omega_d$, $Q$ and the first peak of $v_{OUT}$.
>
> Loop resistance $200\ \Omega$, so $\alpha = 200/(2\times0.04) = 2500$ s⁻¹. $LC = 4\times10^{-10}$ s², so $\omega_0 = 5\times10^4$ rad/s ($f_0 = 7958$ Hz). $Q = 50\,000/5000 = 10$ and $\omega_d = \sqrt{2.5\times10^9 - 6.25\times10^6} = 49\,937$ rad/s.
>
> Amplitude factor: $R\,V_{TI}/(L\omega_d) = 1500/(0.04\times49\,937) = 0.7509$ V. First peak: $\tan\omega_dt = \omega_d/\alpha = 19.97$, so $\omega_dt = 1.5208$ rad and $t = 30.45$ μs. There $v_{OUT} = 0.7509\,e^{-2500\times30.45\times10^{-6}}\sin(1.5208) = 0.7509\times0.9268\times0.9987 = 0.6950$ V.
>
> The 1/e decay time of the ringing is $1/\alpha = 400$ μs, and the ringing lasts roughly $Q = 10$ cycles, about 1.26 ms. A 50 Hz square wave (as in the lab) has 10 ms between edges, so each edge meets a circuit that has fully settled: each edge is effectively a fresh step from rest.
>
> Suppose the inductor's winding resistance is $R_P = 31.4\ \Omega$ (an impedance meter reading $Q = 8$ at 1 kHz would mean $R_P = 2\pi\times1000\times0.04/8 = 31.4\ \Omega$). The loop resistance becomes $231.4\ \Omega$, so $\alpha = 2893$ s⁻¹ and $Q$ drops from 10 to 8.64. The measured ringing would die about 16% faster than the ideal prediction, which is the kind of discrepancy the post-lab exercises ask students to explain.

### The music experiment

The last in-lab exercise replaces the small capacitor with a decade box of 0.1 to 1.1 μF, connects a speaker across the resistor, and plays music through the network while the capacitance is varied. The resonance analysis predicts what is heard. The resistor voltage is largest near $\omega_0 = 1/\sqrt{LC}$, so the network passes a band of frequencies around $f_0$ and suppresses the rest. With the lab's 47 mH inductor, $f_0 = 1/(2\pi\sqrt{LC})$ runs from about 2.32 kHz at 0.1 μF down to about 700 Hz at 1.1 μF: turning the knob slides the pass band from the treble range toward the lower midrange, and the music's tone changes accordingly. This is the same principle as the tuned radio circuit in Chapter 10.

## 9.13 Exercises

1. **(Concept)** (a) A series RLC circuit rings too much. A technician adds a second resistor in series with the first. Does the ringing get better or worse? What if the circuit were a parallel RLC and the technician added the second resistor in parallel with the first? (b) Does changing $R$ change $\omega_0$? Does it change the frequency at which the circuit actually rings? (c) True or false, with a reason: "critical damping always gives the shortest 2% settling time." (d) With $L = 10$ mH and $C = 1$ μF, for which values of $R$ are *both* the series and the parallel circuit built from these three parts underdamped?
2. **(Computation)** A series RLC circuit has $L = 5$ mH and $C = 2$ μF. Find $\omega_0$, $\sqrt{L/C}$ and the critical resistance. For $R = 10\ \Omega$ and for $R = 200\ \Omega$, find $\alpha$, $\zeta$, $Q$, the case, and the roots of the characteristic equation; check the roots with their sum and product.
3. **(Computation)** (Adapted from Homework 10, Problem 10.1, parts (a) to (d).) A series RLC circuit with $L = 20$ mH, $C = 0.5$ μF and $R = 60\ \Omega$ is at rest. At $t = 0$ the source steps from 0 to $V_o = 10$ V. (a) Find $v_C$, $v_L$, $v_R$, $i$ and $di/dt$ just after the step. (b) Explain why $i(\infty) = 0$. (c) Write the differential equation for $i(t)$ for $t > 0$. (d) The current has the form $i = I\sin(\omega t + \phi)e^{-\alpha t}$. Find $I$, $\omega$, $\phi$ and $\alpha$, and check $di/dt(0^+)$ against part (a).
4. **(Computation)** Sketch first, then check. A series RLC circuit with $L = 10$ mH, $C = 1$ μF and $R = 100\ \Omega$ has $v(0) = 6$ V and $i(0) = +30$ mA when the source steps to $V_I = 2$ V. (a) Without solving the equation, give the initial value, the final value, the initial slope of $v$, the case, the ringing period and roughly how many cycles of ringing to expect. (b) Solve for $v(t)$ and find the first maximum and the first minimum.
5. **(Computation)** For the circuit of Exercise 3, find the capacitor voltage $v(t)$ for the 10 V step, then $Q$, $\zeta$, the damped period, the time and value of the first peak, the overshoot, the first trough, the envelope time constant and roughly how long the ringing lasts. Check the overshoot with the formula in terms of $Q$ from Section 9.9.
6. **(Proof)** Show by direct substitution that $y_c = e^{-\alpha t}\cos\omega_dt$ and $y_s = e^{-\alpha t}\sin\omega_dt$, with $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$, both satisfy $y'' + 2\alpha y' + \omega_0^2y = 0$.
7. **(Proof)** (a) For the source-free parallel RLC circuit of Section 9.10, define $\mathcal E = \tfrac12Cv^2 + \tfrac12Li_L^2$. Prove that $d\mathcal E/dt = -v^2/R$. (b) Use this to explain why the lossless limit of the parallel circuit is $R \to \infty$. (c) For Worked example 9.6 find the initial stored energy, the rate at which it is being lost at $t = 0^+$, and the total heat produced in the resistor from $t = 0$ to $\infty$.
8. **(Computation)** A series RLC circuit has $L = 0.25$ H, $C = 1$ μF, $R = 1250\ \Omega$ and is driven by a step to $V_I = 10$ V. (a) Find the roots and the zero-state response $v(t)$ and $i(t)$; find the peak current and when it occurs. (b) Now suppose $v(0) = 0$ but the inductor already carries $i(0) = +100$ mA. Find $v(t)$, the instant at which $v$ crosses 10 V, and the maximum value of $v$. (c) For $v(0) = 0$, how large must $i(0)$ be for the response to cross 10 V at all? (d) Prove that an overdamped response can cross its final value at most once.
9. **(Computation)** A lightly damped resonator has $Q = 20$. (a) By what fraction is $\omega_d$ below $\omega_0$? (b) By what factor do successive peaks shrink, approximately and exactly? (c) How large is the ringing after $Q$ cycles? (d) What fraction of the stored energy is lost per cycle? Compare the exact value with the estimate $2\pi/Q$.
10. **(Computation)** A source-free parallel RLC circuit has $R = 2.5$ kΩ, $L = 25$ mH and $C = 0.1$ μF. At $t = 0$ the capacitor is uncharged and the inductor carries $i_L(0) = 10$ mA, flowing from the top node down through the inductor. Find $\alpha$, $\omega_0$, $\omega_d$ and $Q$; find $v(t)$ and $i_L(t)$; find the time and value of the first extreme of $v$.
11. **(Application)** Gate ringing. Model the demonstration of Section 9.1 as a series loop: a pull-up resistance $R$, a loop inductance $L = 10$ nH and a gate capacitance $C = 1$ pF, driven by a 5 V step. (a) With $R = 50\ \Omega$, find $\omega_0$, $f_0$, $\zeta$, $Q$, the overshoot and the peak voltage. (b) What pull-up resistance limits the overshoot to 5%? (c) What resistance removes overshoot entirely? (d) With the original 2 kΩ pull-up, estimate the time constant of the rise and explain the designer's trade-off.
12. **(Application)** (Adapted from the Fall 2000 final exam, Problem 4.) A sealed box contains a series loop of one resistor, one inductor and one capacitor. Only the capacitor's label is readable: 0.47 μF. A square wave is applied, and the capacitor voltage rings at each edge with a period of 0.5 ms; the ringing is visible for about 8 cycles. (a) Estimate $L$ and $R$. (b) A more careful measurement shows the peaks of the ringing fall to $1/e$ of their size in 1.27 ms. What value of $R$ does that give? (c) How much error did the approximation $\omega_d \approx \omega_0$ introduce?
13. **(Application)** (Adapted from the Spring 2007 final exam, Problem 19.) The vertical motion of a car body relative to its axle obeys $M\,du/dt + Bu + K\int_{-\infty}^tu\,dt = -M\,dV/dt$, where $u$ is the body's velocity relative to the axle, $M$ the mass, $K$ the spring constant, $B$ the shock-absorber damping coefficient, and $V$ the axle's vertical velocity. (a) Show that this is the KCL equation of a parallel RLC circuit with node voltage $u$, and give $C$, $R$, $L$ and the source current. (b) For $M = 1000$ kg, $K = 4\times10^4$ N/m and $B = 4000$ N·s/m, find the frequency of oscillation and the time for the oscillation to decay to $1/e$. (c) What is the smallest $B$ (equivalently, the largest $R$) for which the transient does not oscillate?
14. **(Proof)** (Adapted from Homework 10, Problem 10.1, parts (e) and (f), and the Spring 2007 final exam, Problem 6.) A series RLC circuit with $L = 10$ mH, $C = 1$ μF and $R = 20\ \Omega$ is at rest. (a) The source delivers a voltage impulse of area $\Lambda = 0.1$ mV·s at $t = 0$. Find $i(0^+)$, $v(0^+)$ and $v(t)$ for $t > 0$. (b) Show that this impulse response equals $\Lambda$ times the time derivative of the response to a 1 V step, and explain why that must be so. (c) Suppose that at the same instant a current source connected across the capacitor delivers an impulse of charge 2 μC. Find the new $v(0^+)$, $i(0^+)$ and $v(t)$, and the frequency at which the circuit oscillates.
15. **(Proof)** For the series RLC circuit driven by $V\cos\omega t$ (Section 9.12): (a) prove that $H(\omega_0^2/\omega) = H(\omega)$ for every $\omega > 0$, so that the resonance curve is symmetric on a logarithmic frequency axis. (b) For $L = 10$ mH, $C = 1$ μF and $R = 100\ \Omega$, find $Q$ and the half-power frequencies $\omega_\pm$ (in rad/s and Hz), and check $\omega_+ - \omega_- = 2\alpha$ and $\omega_+\omega_- = \omega_0^2$. (c) Evaluate $H$ at $2\omega_0$ and at $\omega_0/2$. (d) At resonance, what is the amplitude of the capacitor voltage for $V = 1$ V?

### Solutions

> **Solution 9.1**
>
> (a) In the series circuit the resistances add, so $\alpha = R/2L$ grows and $Q = \omega_0L/R$ falls: the ringing dies faster. In the parallel circuit two resistors in parallel have a *smaller* resistance, so $\alpha = 1/2RC$ also grows and the ringing also dies faster. In both cases the added part dissipates more power: more current-squared loss in series, more voltage-squared loss in parallel (Section 9.10).
>
> (b) No: $\omega_0 = 1/\sqrt{LC}$ contains no $R$. But the ringing frequency $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$ does fall slightly as $\alpha$ grows, and it reaches zero at critical damping.
>
> (c) False. Critical damping is the fastest response *without overshoot*, judged by its eventual decay rate. A slightly underdamped circuit can enter a tolerance band sooner: Section 9.7 found 574 μs at $\zeta = 0.75$ against 583 μs at $\zeta = 1$ for a 2% band.
>
> (d) Here $\sqrt{L/C} = 100\ \Omega$. The series circuit is underdamped for $R < 2\sqrt{L/C} = 200\ \Omega$, the parallel circuit for $R > \tfrac12\sqrt{L/C} = 50\ \Omega$. Both are underdamped for $50\ \Omega < R < 200\ \Omega$.

> **Solution 9.2**
>
> $LC = 5\times10^{-3}\times2\times10^{-6} = 10^{-8}$ s², so $\omega_0 = 10^4$ rad/s. $\sqrt{L/C} = \sqrt{2500} = 50\ \Omega$, and the critical resistance is $100\ \Omega$.
>
> $R = 10\ \Omega$: $\alpha = 10/(2\times0.005) = 1000$ s⁻¹, $\zeta = 0.1$, $Q = 10^4/2000 = 5$; underdamped, $\omega_d = \sqrt{10^8 - 10^6} = 9949.9$ rad/s, roots $-1000 \pm j\,9949.9$ s⁻¹. Check: sum $-2000 = -2\alpha$ ✓, product $10^6 + 9.9\times10^7 = 10^8$ ✓. These are exactly the $\alpha$ and $\omega_0$ of the 20 Ω circuit of Worked example 9.1, so this different circuit has an identical response shape.
>
> $R = 200\ \Omega$: $\alpha = 200/0.01 = 2\times10^4$ s⁻¹, $\zeta = 2$, $Q = 0.25$; overdamped. $\sqrt{\alpha^2 - \omega_0^2} = \sqrt{4\times10^8 - 10^8} = \sqrt{3}\times10^4 = 17\,320.5$, so $s_1 = -2679.5$ s⁻¹ and $s_2 = -37\,320.5$ s⁻¹. Check: sum $-40\,000 = -2\alpha$ ✓, product $2679.5\times37\,320.5 = 1.0000\times10^8$ ✓.

> **Solution 9.3**
>
> (a) The state cannot jump, so $v_C(0^+) = 0$ and $i(0^+) = 0$. Then $v_R = Ri = 0$, and KVL $V_o = v_L + v_R + v_C$ puts the whole step on the inductor: $v_L(0^+) = 10$ V. Hence $di/dt(0^+) = v_L/L = 10/0.02 = 500$ A/s.
>
> (b) For $t \to \infty$ with a constant source, everything stops changing, so $dv_C/dt \to 0$ and the capacitor current $i = C\,dv_C/dt \to 0$. In a series loop that is the only current, so $i(\infty) = 0$ and $i(t)$ has no constant part.
>
> (c) Differentiate KVL $v_I = L\,di/dt + Ri + v_C$ and use $dv_C/dt = i/C$: $L\,d^2i/dt^2 + R\,di/dt + i/C = dv_I/dt$, and $dv_I/dt = 0$ for $t > 0$. So $d^2i/dt^2 + 3000\,di/dt + 10^8\,i = 0$, since $R/L = 3000$ s⁻¹ and $1/LC = 10^8$ s⁻².
>
> (d) $\alpha = R/2L = 1500$ s⁻¹ and $\omega_0 = 10^4$ rad/s, so $\omega = \omega_d = \sqrt{10^8 - 2.25\times10^6} = 9886.9$ rad/s. Section 9.6 gives $i = \dfrac{V_o}{L\omega_d}e^{-\alpha t}\sin\omega_dt$, so $\phi = 0$ and $I = 10/(0.02\times9886.9) = 50.57$ mA. Check: $di/dt(0^+) = I\omega_d = V_o/L = 500$ A/s, matching (a) ✓.

> **Solution 9.4**
>
> (a) Initial value 6 V; final value 2 V; initial slope $i(0)/C = 0.03/10^{-6} = 3\times10^4$ V/s, so the curve starts *upward* even though it must end lower. $\alpha = 100/0.02 = 5000$ s⁻¹ $< \omega_0 = 10^4$ rad/s, so underdamped, with $\zeta = 0.5$ and $Q = 1$. $\omega_d = \sqrt{10^8 - 2.5\times10^7} = 8660.3$ rad/s, period $725.5$ μs, and with $Q = 1$ expect only about one visible swing.
>
> (b) $K_1 = v_0 - V_I = 4$ V and $K_2 = (i_0/C + \alpha K_1)/\omega_d = (30\,000 + 20\,000)/8660.3 = 5.774$ V, so
>
> $v(t) = 2 + e^{-5000t}\big(4\cos8660.3t + 5.774\sin8660.3t\big)$ V.
>
> From Section 9.6, $dv/dt = e^{-\alpha t}[(-\alpha K_1 + \omega_dK_2)\cos\omega_dt + (-\alpha K_2 - \omega_dK_1)\sin\omega_dt] = e^{-\alpha t}[30\,000\cos\omega_dt - 63\,508.5\sin\omega_dt]$. (The cosine coefficient equals $i_0/C$, as it must.) It vanishes where $\tan\omega_dt = 30\,000/63\,508.5 = 0.4724$, so $\omega_dt = 0.4413$ rad, $t = 50.96$ μs, and there $v = 6.715$ V: a short rise of 0.7 V. The next zero of the slope is half a period later, at $(0.4413 + \pi)/8660.3 = 413.7$ μs, where $v = 1.231$ V, an undershoot of 0.77 V below the final value. After that the ringing is small (the envelope has fallen by $e^{-5000\times725.5\times10^{-6}} = 0.027$ per period).

> **Solution 9.5**
>
> With zero state, $K_1 = -10$ V and $K_2 = -\alpha V_I/\omega_d = -1500\times10/9886.9 = -1.517$ V, so $v(t) = 10 - e^{-1500t}(10\cos9886.9t + 1.517\sin9886.9t)$ V.
>
> $Q = \omega_0/2\alpha = 10^4/3000 = 3.333$ and $\zeta = 0.15$. Damped period $T_d = 2\pi/\omega_d = 635.5$ μs. First peak at $t_1 = \pi/\omega_d = 317.8$ μs, with $v(t_1) = 10(1 + e^{-1500\pi/9886.9}) = 10(1 + e^{-0.4766}) = 10(1.6209) = 16.21$ V, an overshoot of 62.1%. First trough at $t_2 = 635.5$ μs: $v = 10(1 - e^{-0.9532}) = 6.145$ V. Envelope time constant $1/\alpha = 666.7$ μs. The ringing lasts roughly $Q = 3.3$ cycles, about $3.333\times635.5$ μs $= 2.12$ ms.
>
> Check with Section 9.9: $\sqrt{4Q^2 - 1} = \sqrt{43.44} = 6.591$ and $e^{-\pi/6.591} = e^{-0.4766} = 0.621$ ✓.

> **Solution 9.6**
>
> For $y_c$: by the product rule, $y_c' = e^{-\alpha t}(-\alpha\cos\omega_dt - \omega_d\sin\omega_dt)$. Differentiating again,
>
> $y_c'' = e^{-\alpha t}\big[(\alpha^2 - \omega_d^2)\cos\omega_dt + 2\alpha\omega_d\sin\omega_dt\big]$.
>
> Add up, collecting cosine and sine terms (each multiplied by $e^{-\alpha t}$). Cosine: $(\alpha^2 - \omega_d^2) - 2\alpha^2 + \omega_0^2 = \omega_0^2 - \alpha^2 - \omega_d^2 = 0$, by the definition of $\omega_d$. Sine: $2\alpha\omega_d - 2\alpha\omega_d = 0$. So $y_c'' + 2\alpha y_c' + \omega_0^2y_c = 0$.
>
> For $y_s$: $y_s' = e^{-\alpha t}(-\alpha\sin\omega_dt + \omega_d\cos\omega_dt)$ and $y_s'' = e^{-\alpha t}\big[(\alpha^2 - \omega_d^2)\sin\omega_dt - 2\alpha\omega_d\cos\omega_dt\big]$. Sine terms: $(\alpha^2 - \omega_d^2) - 2\alpha^2 + \omega_0^2 = 0$; cosine terms: $-2\alpha\omega_d + 2\alpha\omega_d = 0$. ∎
>
> The only property of $\omega_d$ used is $\omega_d^2 = \omega_0^2 - \alpha^2$, which is why the damped frequency must be exactly that number.

> **Solution 9.7**
>
> (a) Differentiate, using $C\,dv/dt = -v/R - i_L$ (KCL with no source) and $L\,di_L/dt = v$:
>
> $d\mathcal E/dt = Cv\,dv/dt + Li_L\,di_L/dt = v(-v/R - i_L) + i_Lv = -v^2/R$.
>
> (b) The loss rate $v^2/R$ is zero for every $v$ only if $1/R = 0$, that is $R \to \infty$: an open circuit takes no power from the oscillation. Any finite $R$ drains energy whenever the voltage is non-zero.
>
> (c) $\mathcal E(0) = \tfrac12\times10^{-6}\times10^2 = 50$ μJ (the inductor holds nothing). At $t = 0^+$ the loss rate is $v^2/R = 100/1000 = 0.1$ W. Since $\alpha > 0$ everything decays to zero, so all 50 μJ end up as heat in the resistor.

> **Solution 9.8**
>
> (a) $\alpha = 1250/0.5 = 2500$ s⁻¹ and $\omega_0 = 1/\sqrt{0.25\times10^{-6}} = 2000$ rad/s, so overdamped ($\zeta = 1.25$). $\sqrt{\alpha^2 - \omega_0^2} = \sqrt{6.25\times10^6 - 4\times10^6} = 1500$, so $s_1 = -1000$ s⁻¹ and $s_2 = -4000$ s⁻¹. Zero state: $A_1 = s_2V_I/(s_1 - s_2) = -40\,000/3000 = -13.33$ V and $A_2 = -s_1V_I/(s_1 - s_2) = 3.333$ V, so $v = 10 - 13.33e^{-1000t} + 3.333e^{-4000t}$ V. The current is $i = C\,dv/dt = 10^{-6}(13\,333e^{-1000t} - 13\,333e^{-4000t}) = 13.33(e^{-1000t} - e^{-4000t})$ mA. It peaks where $1000e^{-1000t} = 4000e^{-4000t}$, i.e. $e^{3000t} = 4$, $t = \ln4/3000 = 462.1$ μs, where $i = 13.33(4^{-1/3} - 4^{-4/3}) = 13.33(0.6300 - 0.1575) = 6.30$ mA.
>
> (b) Now $d = -10$ V and $i_0/C = 10^5$ V/s. Section 9.5: $A_1 = (i_0/C - s_2d)/(s_1 - s_2) = (10^5 - 4\times10^4)/3000 = 20$ V and $A_2 = d - A_1 = -30$ V. So $v = 10 + 20e^{-1000t} - 30e^{-4000t}$ V. It crosses 10 V when $20e^{-1000t} = 30e^{-4000t}$, i.e. $e^{3000t} = 1.5$, at $t = \ln1.5/3000 = 135.2$ μs. Its maximum is where $dv/dt = -20\,000e^{-1000t} + 120\,000e^{-4000t} = 0$, i.e. $e^{3000t} = 6$, at $t = \ln6/3000 = 597.3$ μs, where $v = 10 + 20(6^{-1/3}) - 30(6^{-4/3}) = 10 + 11.006 - 2.752 = 18.25$ V. A strong initial current carries the capacitor far past its final value before the circuit pulls it back, without any oscillation.
>
> (c) Late in time $v - V_I \approx A_1e^{s_1t}$, so the curve ends *above* 10 V (having crossed) exactly when $A_1 > 0$, i.e. $i_0/C > s_2d = 4\times10^4$ V/s, i.e. $i(0) > 40$ mA. At exactly 40 mA, $A_1 = 0$ and $v = 10 - 10e^{-4000t}$ approaches from below without crossing.
>
> (d) $v - V_I = e^{s_2t}\big(A_1e^{(s_1 - s_2)t} + A_2\big)$. The factor $e^{s_2t}$ is never zero. The bracket is a strictly monotone function of $t$ when $A_1 \neq 0$ (since $s_1 - s_2 > 0$), and is a non-zero constant when $A_1 = 0$ (unless $v \equiv V_I$). A strictly monotone function has at most one zero. ∎

> **Solution 9.9**
>
> (a) $\omega_d/\omega_0 = \sqrt{1 - 1/(4Q^2)} = \sqrt{1 - 1/1600} = 0.99969$: only 0.031% below.
>
> (b) Approximately $e^{-\pi/Q} = e^{-0.15708} = 0.8546$; exactly $e^{-2\pi/\sqrt{4Q^2 - 1}} = e^{-2\pi/39.987} = 0.8546$ (they differ only in the fifth digit).
>
> (c) After $Q = 20$ cycles, about $e^{-\pi} = 0.043$ of the starting amplitude, about 4%.
>
> (d) Energy goes as amplitude squared, so the exact fraction lost per cycle is $1 - e^{-4\pi/\sqrt{4Q^2 - 1}} = 1 - 0.7303 = 0.270$, that is 27.0%. The estimate $2\pi/Q = 0.314$ is 16% too high. It is the first-order term of $1 - e^{-2\pi/Q} = 0.270$, and $2\pi/Q$ is not small enough here for the first-order term to suffice. The rule "$Q \approx 2\pi\times$ stored over lost per cycle" is sharp only for $Q$ in the hundreds.

> **Solution 9.10**
>
> $\alpha = 1/(2\times2500\times10^{-7}) = 2000$ s⁻¹; $\omega_0 = 1/\sqrt{25\times10^{-3}\times10^{-7}} = 1/\sqrt{2.5\times10^{-9}} = 20\,000$ rad/s; $Q = 20\,000/4000 = 5$; $\omega_d = \sqrt{4\times10^8 - 4\times10^6} = 19\,899.7$ rad/s.
>
> No source, so $v = e^{-\alpha t}(K_1\cos\omega_dt + K_2\sin\omega_dt)$. $v(0) = 0$ gives $K_1 = 0$. KCL: $C\,dv/dt = -v/R - i_L$, so $dv/dt(0) = -0.01/10^{-7} = -10^5$ V/s $= \omega_dK_2$, and $K_2 = -10^5/19\,899.7 = -5.025$ V. So $v(t) = -5.025\,e^{-2000t}\sin19\,899.7t$ V.
>
> The inductor current has $i_L(0) = 0.01$ A and $di_L/dt(0) = v(0)/L = 0$, so $K_1 = 10$ mA and $K_2 = \alpha K_1/\omega_d = 1.005$ mA: $i_L = e^{-2000t}(10\cos19\,899.7t + 1.005\sin19\,899.7t)$ mA.
>
> First extreme of $v$: $dv/dt \propto e^{-\alpha t}(\omega_d\cos\omega_dt - \alpha\sin\omega_dt) = 0$ gives $\tan\omega_dt = \omega_d/\alpha = 9.950$, so $\omega_dt = 1.4706$ rad, $t = 73.90$ μs, and $v = -5.025\,e^{-0.1478}\sin(1.4706) = -4.313$ V. The inductor's current, refusing to stop, has driven the node negative. The ringing period is $315.7$ μs and lasts about 5 cycles.

> **Solution 9.11**
>
> (a) $\omega_0 = 1/\sqrt{10^{-8}\times10^{-12}} = 10^{10}$ rad/s, so $f_0 = 1.59$ GHz. $\sqrt{L/C} = \sqrt{10^4} = 100\ \Omega$. $\alpha = 50/(2\times10^{-8}) = 2.5\times10^9$ s⁻¹, so $\zeta = 0.25$ and $Q = 2$. Overshoot $e^{-\pi\zeta/\sqrt{1 - \zeta^2}} = e^{-0.8112} = 0.444$, and the peak is $5\times1.444 = 7.22$ V on a 5 V logic level.
>
> (b) Solve $e^{-\pi\zeta/\sqrt{1 - \zeta^2}} = 0.05$. Take logs: $\pi\zeta/\sqrt{1 - \zeta^2} = -\ln0.05 = 2.996$. Square: $\pi^2\zeta^2 = 8.974(1 - \zeta^2)$, so $\zeta = 2.996/\sqrt{\pi^2 + 2.996^2} = 0.690$. Then $R = 2\zeta\sqrt{L/C} = 138\ \Omega$.
>
> (c) $\zeta \ge 1$: $R \ge 2\sqrt{L/C} = 200\ \Omega$.
>
> (d) With 2 kΩ, $\zeta = 10$, heavily overdamped. The slow root is $s_1 = -10^{11} + \sqrt{10^{22} - 10^{20}} = -5.013\times10^8$ s⁻¹, a time constant of 1.995 ns, essentially $RC = 2$ ns. At $R = 200\ \Omega$ the slowest decay is $e^{-\omega_0t}$ with time constant 0.1 ns. Small $R$ is fast but rings; large $R$ is clean but slow; the designer picks $\zeta$ near 0.7 to 1, giving up a little overshoot for speed.

> **Solution 9.12**
>
> (a) With 8 visible cycles, $Q \approx 8 \gg \tfrac12$, so $\omega_d \approx \omega_0 = 2\pi/(0.5\times10^{-3}) = 12\,566$ rad/s. Then $L = 1/(\omega_0^2C) = 1/(1.5791\times10^8\times0.47\times10^{-6}) = 13.47$ mH. From $Q = \omega_0L/R$: $R \approx 12\,566\times0.01347/8 = 21.2\ \Omega$. Treat this as a rough estimate: "visible for about 8 cycles" depends on the screen and on the eye.
>
> (b) $\alpha = 1/(1.27\times10^{-3}) = 787$ s⁻¹ and $R = 2L\alpha = 2\times0.01347\times787 = 21.2\ \Omega$. (A 1/e time of 1.273 ms corresponds exactly to $R = 21.16\ \Omega$; the measurement confirms the estimate.)
>
> (c) $\omega_d/\omega_0 = \sqrt{1 - 1/(4Q^2)} = \sqrt{1 - 1/256} = 0.998$: a 0.2% error in $\omega_0$, so 0.4% in $L$. Negligible beside the uncertainty of counting cycles.

> **Solution 9.13**
>
> (a) The parallel RLC equation with a current source is $C\,dv/dt + v/R + \frac1L\int_{-\infty}^tv\,dt = I(t)$ (Section 9.10, with $i_L = \frac1L\int v\,dt$). Matching term by term with $u$ in the place of $v$: $C = M$, $1/R = B$ so $R = 1/B$, $1/L = K$ so $L = 1/K$, and the source current $I = -M\,dV/dt$. The mass stores kinetic energy like the capacitor, the spring stores potential energy like the inductor, and the shock absorber dissipates like the resistor.
>
> (b) $\alpha = 1/(2RC) = B/(2M) = 4000/2000 = 2$ s⁻¹ and $\omega_0 = 1/\sqrt{LC} = \sqrt{K/M} = \sqrt{40} = 6.325$ rad/s. Oscillatory, since $\alpha < \omega_0$: $\omega_{osc} = \omega_d = \sqrt{40 - 4} = 6$ rad/s, a period of 1.047 s. The amplitude falls to $1/e$ after $1/\alpha = 0.5$ s. ($Q = 1.58$: one or two bounces.)
>
> (c) No oscillation requires $\alpha \ge \omega_0$: $B/2M \ge \sqrt{K/M}$, i.e. $B \ge 2\sqrt{KM} = 2\sqrt{4\times10^7} = 12\,649$ N·s/m. In circuit terms, $R \le \tfrac12\sqrt{L/C} = 1/(2\sqrt{KM})$, the parallel critical value of Section 9.10: the "maximum value of $R$" in the exam's language.

> **Solution 9.14**
>
> (a) During the impulse the capacitor voltage and the current stay finite, so (Section 9.4) the whole impulse appears across the inductor: $i(0^+) = \Lambda/L = 10^{-4}/10^{-2} = 10$ mA and $v(0^+) = 0$. For $t > 0$ the source is zero, so $v = e^{-\alpha t}(K_1\cos\omega_dt + K_2\sin\omega_dt)$ with $\alpha = 1000$ s⁻¹ and $\omega_d = 9949.9$ rad/s. $K_1 = 0$ and $\omega_dK_2 = i(0^+)/C = 10^4$ V/s, so $K_2 = 1.005$ V and $v(t) = 1.005\,e^{-1000t}\sin9949.9t$ V.
>
> (b) Section 9.6 found, for a step $V_I$, $dv/dt = V_I(\omega_0^2/\omega_d)e^{-\alpha t}\sin\omega_dt$. For a 1 V step and multiplied by $\Lambda$: $\Lambda\omega_0^2/\omega_d = 10^{-4}\times10^8/9949.9 = 1.005$ V, the same function ✓. The reason: the impulse $\Lambda\delta(t)$ is the time derivative of the step $\Lambda u(t)$; the circuit is linear and time-invariant, so differentiating the input differentiates the output (differentiate the circuit equation; the zero initial states match).
>
> (c) The charge impulse puts $q_0/C = 2\times10^{-6}/10^{-6} = 2$ V on the capacitor at once, and $i(0^+) = 10$ mA as before (the voltage impulse still falls on the inductor). Now $K_1 = 2$ V and $K_2 = (i_0/C + \alpha K_1)/\omega_d = (10\,000 + 2000)/9949.9 = 1.206$ V: $v(t) = e^{-1000t}(2\cos9949.9t + 1.206\sin9949.9t)$ V, with initial amplitude $\sqrt{4 + 1.455} = 2.335$ V. The circuit oscillates at $\omega_d = 9949.9$ rad/s, as close to $\omega_0 = 1/\sqrt{LC}$ as the light damping allows; in the exam's lossless LC version the answer is $\omega_0$ exactly.

> **Solution 9.15**
>
> (a) Let $X(\omega) = \omega L - 1/(\omega C)$. Then, using $\omega_0^2 = 1/LC$,
>
> $X(\omega_0^2/\omega) = \dfrac{L}{LC\,\omega} - \dfrac{\omega LC}{C} = \dfrac1{\omega C} - \omega L = -X(\omega)$.
>
> $H$ depends on $X$ only through $X^2$, so $H(\omega_0^2/\omega) = H(\omega)$. On a logarithmic axis, $\omega$ and $\omega_0^2/\omega$ sit at equal distances on either side of $\omega_0$ (since $\log\omega_0 - \log\omega = \log(\omega_0^2/\omega) - \log\omega_0$), so the curve is mirror-symmetric about $\omega_0$. ∎
>
> (b) $\alpha = 100/0.02 = 5000$ s⁻¹, $\omega_0 = 10^4$ rad/s, $Q = 1$. $\sqrt{\alpha^2 + \omega_0^2} = \sqrt{1.25\times10^8} = 11\,180.3$, so $\omega_- = 6180.3$ rad/s (983.6 Hz) and $\omega_+ = 16\,180.3$ rad/s (2575.2 Hz). $\omega_+ - \omega_- = 10\,000 = 2\alpha$ ✓ and $\omega_+\omega_- = 6180.3\times16\,180.3 = 1.0000\times10^8 = \omega_0^2$ ✓. (In units of $\omega_0$ these are $0.618$ and $1.618$, the golden ratio and its reciprocal.) At both, $|X| = R$ and $H = 1/\sqrt2 = 0.7071$.
>
> (c) $\omega_0L = 100\ \Omega$ and $1/(\omega_0C) = 100\ \Omega$. At $2\omega_0$: $X = 200 - 50 = 150\ \Omega$ and $H = 100/\sqrt{100^2 + 150^2} = 0.5547$. At $\omega_0/2$: $X = 50 - 200 = -150\ \Omega$, the same $H = 0.5547$, as (a) promised.
>
> (d) At resonance the current amplitude is $V/R = 10$ mA and the capacitor voltage amplitude is $(V/R)/(\omega_0C) = 0.01\times100 = 1$ V $= QV$. With $Q = 1$ there is no voltage magnification; with the 20 Ω resistor ($Q = 5$) it would be 5 V.

## 9.14 Summary

Adding a resistor to the LC circuit turns endless oscillation into ringing that dies away, and the whole story is told by the characteristic equation $s^2 + 2\alpha s + \omega_0^2 = 0$. The natural frequency $\omega_0 = 1/\sqrt{LC}$ is the frequency the lossless circuit would ring at; the decay rate $\alpha$ ($R/2L$ in series, $1/2RC$ in parallel) is how fast the resistor drains energy. Comparing the two numbers decides everything: two real decaying exponentials when $\alpha > \omega_0$, a repeated root with a $te^{-\alpha t}$ term when $\alpha = \omega_0$, and a decaying sinusoid at $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$ when $\alpha < \omega_0$. The two constants of every solution come from the two state variables, the capacitor voltage and the inductor current, which cannot jump unless an impulse arrives.

What to remember:

- Series RLC: $v'' + (R/L)v' + v/LC = v_I/LC$; the same left side governs every voltage and current in the circuit.
- Canonical form $s^2 + 2\alpha s + \omega_0^2 = 0$; roots $-\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$; underdamped roots lie on a circle of radius $\omega_0$.
- Overdamped ($\zeta > 1$): $V_I + A_1e^{s_1t} + A_2e^{s_2t}$; a zero-state step never overshoots; for large series $R$ the slow root approaches $-1/RC$.
- Critically damped ($\zeta = 1$): $V_I + (B_1 + B_2t)e^{-\alpha t}$; the fastest response without overshoot, though not the fastest into a tolerance band.
- Underdamped ($\zeta < 1$): zero-state step $V_I - V_I(\omega_0/\omega_d)e^{-\alpha t}\cos(\omega_dt - \tan^{-1}(\alpha/\omega_d))$, current $(V_I/L\omega_d)e^{-\alpha t}\sin\omega_dt$, overshoot $e^{-\alpha\pi/\omega_d}$.
- Constants from $v(0^+)$ and $dv/dt(0^+) = i(0^+)/C$ (series); an impulse sets up a new state instantly.
- $Q = \omega_0/2\alpha = 1/(2\zeta)$: about $Q$ cycles of visible ringing, and the half-power bandwidth of the resonance is exactly $2\alpha = \omega_0/Q$.
- Sketch by inspection: initial value, final value, initial slope from the inductor current, then $\alpha$, $\omega_d$ and $Q$ for the middle.
- In the lab, include the generator's 50 Ω and the inductor's winding resistance in the loop resistance.

Chapter 10 replaces the step by a sinusoid and develops the impedance method, which turns the resonance calculation of Section 9.12 into a few lines of algebra.

## Sources

- Anant Agarwal and Jeffrey Lang, *6.002 Circuits and Electronics*, Spring 2007, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/). License: Creative Commons BY-NC-SA.
- Lecture 15b transcript, damped second-order systems: the series RLC circuit and its node-method derivation, the Feynman special-case check, the characteristic equation in the form with $\alpha$ and $\omega_0$, the three cases, the underdamped step response and its single-cosine form, the definition of $Q$ as a measure of ringing, the closing of the gate-ringing demonstration, and the intuitive sketching method.
- Lecture slides, "Damped Second-Order Systems" (6.002): the circuit, the method, the three cases with their solution forms, the overdamped, underdamped and critically damped sketches, and the intuitive method.
- Opening of the Lecture 16 transcript: the answer to the initial-direction puzzle, and $Q$ as frequency of oscillation against rate of damping.
- Lab 3, "Second-Order Networks": the series loop with the generator's internal resistance, the parasitic models of real inductors and capacitors, measurement of decay rate and frequency from the step response, the half-power relation for $Q$, and the music experiment with a decade capacitor box.
- Homework 10 (Spring 2007), Problem 10.1 (step-driven and impulse-driven series RLC circuit): Exercises 3 and 14 are adapted from it.
- Final exam, Spring 2007: Problem 6 (impulses into an LC circuit; Exercise 14 is adapted from it) and Problem 19 (car suspension modelled as a circuit; Exercise 13 is adapted from it, using the parallel RLC form of Section 9.10).
- Final exam, Fall 2000, Problem 4 (identifying a sealed RLC network from its ringing): Exercise 12 is adapted from it, with the network simplified to a series loop.
- Chapters 7 and 8 of this book: the first-order RC and RL circuits, the LC circuit, state, and impulses.
- Supplementary (beyond the course): the damping ratio $\zeta$, the energy interpretation of $Q$, the root-locus picture, the settling-time comparison of Section 9.8, the treatment of the critically damped case, the exact half-power derivation, the duality table, and the numbers of all worked examples and exercises are the author's.
