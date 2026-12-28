## 7.1 A mass on a spring, with friction

Pull a door open and let go. A good door closer swings it shut smoothly and stops it at the frame; a worn one lets it bounce against the frame two or three times; a badly adjusted one leaves it creeping for half a minute. The same door, the same spring, and three behaviours. The car in your street does the same thing over a pothole: the body of the car, the springs under it and the shock absorbers form a system that can bounce on forever, settle in one smooth motion, or oscillate a few times and die away. Engineers choose the shock absorbers to land in a particular place among these behaviours, and the choice is a matter of one number, the damping.

This chapter explains where that number matters and why. Chapters 1 to 3, 5 and 6 gave you equations of first order, whose unknown function can only grow, decay or approach a level. A first-order equation cannot oscillate by itself. The equations in this chapter involve the second derivative, and a second derivative is a force divided by a mass, so they are the equations of Newton's law. They can oscillate, and we will see that oscillation comes from complex numbers (Chapter 4) in exactly one way: *complex roots of a quadratic polynomial*.

The plan is:

- build the model of a mass, a spring and a dashpot from three physical assumptions;
- see what "solving" a second-order linear equation means and why two constants appear;
- find the solutions by guessing an exponential, which turns the differential equation into a polynomial equation;
- read the three possible kinds of root (real and different, complex, repeated) as three kinds of behaviour: overdamped, underdamped, critically damped;
- measure the oscillations that survive damping: the pseudo-frequency and the exponential envelope.

### The model

A cart of mass $m$ can roll along a straight horizontal track. Let $x(t)$ be the position of the cart along the track at time $t$, measured from the point $x = 0$ where the spring attached to the wall is relaxed (neither stretched nor compressed). This point is the **equilibrium position**. A spring joins the cart to the wall. A **dashpot**, a cylinder of oil or air through which a piston moves, also joins the cart to the wall. It is the device inside a door closer or a shock absorber. Someone or something may also push the cart with an external force $F_{\text{ext}}(t)$.

<!-- visual:f7-1 -->

Newton's law says that mass times acceleration equals the total force. The acceleration is $x''$, the second derivative of position (a prime means $d/dt$). We need a model for each force.

**The spring.** A spring pulls the cart back toward $x = 0$. If $x > 0$ the spring is stretched and its force $F_{\text{spr}}$ points toward the wall, so $F_{\text{spr}}(x) < 0$. If $x < 0$ the spring is squeezed and pushes, so $F_{\text{spr}}(x) > 0$. At $x = 0$ the force is zero. The simplest function with these three properties is a straight line through the origin with negative slope:

$$
F_{\text{spr}}(x) = -kx , \qquad k > 0 .
$$

This is **Hooke's law** and $k$ is the **spring constant**, measured in newtons per metre. It is only a model. Any smooth force that vanishes at $x = 0$ is approximately a multiple of $x$ for small $x$ (the tangent line approximation of calculus), so Hooke's law is the right model for small displacements, and it is why the springs of real vehicles are chosen so that they are never stretched very far.

**The dashpot.** Friction resists motion, so it depends on the velocity $x'$ and not on the position. A dashpot pushes against the velocity: if $x' > 0$ its force is negative, if $x' < 0$ it is positive, and when the cart is at rest it exerts nothing. The same tangent-line argument gives the simplest model, **linear damping**:

$$
F_{\text{dash}}(x') = -bx' , \qquad b > 0 ,
$$

with $b$ the **damping constant**, in newton-seconds per metre (equivalently kilograms per second). The word "linear" means that doubling the velocity doubles the resisting force. That holds for a viscous fluid at modest speeds; it is not true of all friction (the friction of a sliding crate is nearly independent of speed, and air drag at high speed grows with the square of speed).

**Putting it together.** Newton's law $mx'' = F_{\text{spr}} + F_{\text{dash}} + F_{\text{ext}}$ becomes

$$
mx'' + bx' + kx = F_{\text{ext}}(t) .
$$

This is the **spring-mass-dashpot equation**, the most important single model of the course. In this chapter we set the external force to zero, $F_{\text{ext}} = 0$, and study

$$
mx'' + bx' + kx = 0 . \tag{7.1}
$$

The motion that follows from releasing the cart with some initial position and velocity is the **free response** or *unforced* response of the system.

One more remark, from the course notes on the damped harmonic oscillator, because it explains why the topic is worth a chapter. Equation (7.1) does not care what $x$ measures. In an electric circuit made from a resistor, an inductor and a capacitor, the same equation describes the current or the charge, with the mass playing the role of the inductance, the damping that of the resistance and the spring constant that of the reciprocal of the capacitance. Any system modelled by (7.1) behaves like the spring-mass-dashpot; everything we learn here about "damped oscillators" applies to all of them.

### Linear, order, homogeneous, constant coefficients

Four words describe equation (7.1). Say them carefully, because each one determines which methods work.

- The **order** of a differential equation is the order of the highest derivative of the unknown that appears. Equation (7.1) has order 2.
- It is **linear** if the unknown $x$ and its derivatives appear only to the first power, are not multiplied together, and are multiplied only by functions of $t$. A general linear equation of order $n$ has the form $a_n(t)x^{(n)} + \cdots + a_1(t)x' + a_0(t)x = q(t)$. (The equation $x'' + \sin(x) = 0$ is not linear because of $\sin x$; the equation $x'' + t x = 0$ is linear.)
- It has **constant coefficients** if the numbers $a_n, \ldots, a_0$ do not depend on $t$. In (7.1), $m$, $b$ and $k$ are constants.
- It is **homogeneous** if the right-hand side $q(t)$ is zero, and **inhomogeneous** otherwise. In this chapter $F_{\text{ext}} = 0$, so the equation is homogeneous. (Here "homogeneous" means only "no input term"; other branches of mathematics use the word for different properties.)

Physical models require $m > 0$, $b \ge 0$ and $k > 0$. The algebra of the chapter works for any $m \ne 0$, $b$ and $k$, and some of the examples below use other signs deliberately.

### The standard form $x'' + 2px' + \omega_0^2 x = 0$

Divide (7.1) by $m$ and define two new constants:

$$
p = \frac{b}{2m} , \qquad \omega_0 = \sqrt{\frac{k}{m}} .
$$

Then (7.1) becomes $x'' + 2px' + \omega_0^2x = 0$. The factor 2 is there on purpose: the quadratic formula will produce $-p$ with no clutter. The number $\omega_0$ is the angular frequency of the undamped system (Section 7.3), and $p$, in units of 1 per second, is the decay rate of the amplitude of an underdamped system (Section 7.9). The standard form has two parameters instead of three, which is a first sign that the solutions depend only on the ratios $b/m$ and $k/m$, not on the three constants separately (and Section 7.9 shows that the *kind* of behaviour depends only on the single ratio $p/\omega_0 = b/(2\sqrt{mk})$).

> **Worked example 7.1: converting a cart to standard form**
>
> A cart has $m = 2$ kg, a spring with $k = 50$ N/m and a dashpot with $b = 8$ kg/s. Equation (7.1) reads $2x'' + 8x' + 50x = 0$. Dividing by 2 gives $x'' + 4x' + 25x = 0$. So $2p = 4$, $p = b/2m = 8/4 = 2$ per second, and $\omega_0^2 = 25$, $\omega_0 = \sqrt{50/2} = 5$ rad/s. Note that dividing by $m$ changed none of the solutions: the new equation has exactly the same solutions as the old one.

## 7.2 Linearity: why two solutions are enough

Before solving anything we need to understand what the solution of a second-order linear homogeneous equation will look like. The lecture on linear equations (18.03, Lecture 11) makes this the central theoretical point, and says that some of its ideas "are the most important in the course". There are two questions. Why is a combination $c_1y_1 + c_2y_2$ of two solutions again a solution? And why does the family $c_1y_1 + c_2y_2$ contain *every* solution? The first has a short, complete proof. The second depends on one theorem that, like the course, we state without proof.

### Linear operators

Think of the left side of (7.1) as a machine. A function $x$ goes in; another function $L[x] = mx'' + bx' + kx$ comes out. Solving $L[x] = 0$ means finding the inputs for which the machine's output is the zero function. The machine $L$ is called a **linear operator** because it obeys two laws, for any twice-differentiable functions $u$, $v$ and any constant $c$:

$$
L[u + v] = L[u] + L[v] , \qquad L[cu] = c\,L[u] .
$$

Both laws follow at once from the facts that differentiation respects sums and constants, $(u + v)' = u' + v'$ and $(cu)' = cu'$, repeated for $u''$, and from the distributive law. Indeed

$$
\begin{aligned}
L[u + v] &= m(u + v)'' + b(u + v)' + k(u + v) \\
&= (mu'' + bu' + ku) + (mv'' + bv' + kv) = L[u] + L[v] .
\end{aligned}
$$

The second law is the same calculation with $cu$ in place of $u + v$.

> **Theorem 7.1 (superposition principle).** If $y_1$ and $y_2$ are solutions of $mx'' + bx' + kx = 0$, then so is $c_1y_1 + c_2y_2$ for all constants $c_1$ and $c_2$.

**Proof.** By the two linearity laws, $L[c_1y_1 + c_2y_2] = c_1L[y_1] + c_2L[y_2] = c_1 \cdot 0 + c_2 \cdot 0 = 0$. ∎

The same proof works for any linear homogeneous equation of any order, and even if the coefficients depend on $t$. It fails as soon as the equation is nonlinear, or inhomogeneous: if $L[y] = q \ne 0$ then $L[2y] = 2q \ne q$.

### Two solutions, independent

Superposition gives a two-constant family from two solutions. The family is worth having only if the two solutions are really different. If $y_2 = 3y_1$, then $c_1y_1 + c_2y_2 = (c_1 + 3c_2)y_1$ is a one-constant family dressed up as two. Two functions $y_1$ and $y_2$ are called **linearly independent** (the course says simply *independent*) if neither is a constant multiple of the other. Careful with zero: $y_1 = 0$ and $y_2 = e^t$ have $y_1 = 0 \cdot y_2$, so they are *not* independent, even though $y_2$ is not a multiple of $y_1$. This is why one states "neither is a constant multiple of the other", with both directions.

### Initial conditions fix the constants

A first-order equation needs one initial condition, the starting value $x(0)$. A second-order equation needs two, the starting position $x(0) = x_0$ and the starting velocity $x'(0) = v_0$. The count agrees with the physics: a cart released at the same place can be at rest, pushed left or pushed right, and these are different motions. It agrees with the maths too, since solving for a function whose second derivative is known requires integrating twice, giving two constants.

The course states the fundamental fact in the following form, for $mx'' + bx' + kx = 0$ and, more generally, for linear equations whose coefficients are continuous and whose leading coefficient is never zero.

> **Theorem 7.2 (existence and uniqueness for the initial value problem).** Let $m \ne 0$. For every pair of numbers $x_0$, $v_0$ and every starting time $t_0$, there is exactly one function $x(t)$ satisfying $mx'' + bx' + kx = 0$ together with $x(t_0) = x_0$ and $x'(t_0) = v_0$.

We do not prove this theorem (the course says that it is proved at the end of a course in analysis). We use it in two ways. First, it says that to describe a motion completely you need *both* numbers. Practice Problems 9 (Question 3) in the course asks which of the functions $A\cos(\omega t - \varphi)$ have $x(0) = 0$: up to sign they are $A\sin\omega t$ (take $\varphi = \pi/2$), infinitely many solutions of $x'' + \omega^2x = 0$ with the same starting value. The course's answer observes that the uniqueness theorem stated until then was for first-order equations. Theorem 7.2 is the second-order version, and it explains why there is no contradiction: uniqueness for a second-order equation concerns the pair $(x(0), x'(0))$, and these functions differ in $x'(0) = A\omega$.

Second, it gives the following consequence, which is the reason for everything in the next sections.

> **Theorem 7.3 (the general solution).** Let $y_1$ and $y_2$ be independent solutions of $mx'' + bx' + kx = 0$. Then every solution has the form $c_1y_1 + c_2y_2$ for some constants $c_1$ and $c_2$, and the constants are determined by the initial conditions.

**Proof.** Take any solution $u$, and let $u_0 = u(0)$ and $w_0 = u'(0)$. We look for constants such that $c_1y_1 + c_2y_2$ has the same initial values. That is the linear system

$$
\begin{aligned}
c_1y_1(0) + c_2y_2(0) &= u_0 \\
c_1y_1'(0) + c_2y_2'(0) &= w_0 .
\end{aligned}
$$

It has a solution for every $u_0$, $w_0$ exactly when the determinant $W(0) = y_1(0)y_2'(0) - y_2(0)y_1'(0)$ is not zero. (This determinant at time $t$ is called the **Wronskian** of the pair; it appears again in the course for systems.) We show that independence forces $W(0) \ne 0$. Suppose $W(0) = 0$. Then the homogeneous system with right-hand sides $0$, $0$ has a solution $(c_1, c_2) \ne (0, 0)$. The function $z = c_1y_1 + c_2y_2$ is a solution (Theorem 7.1) with $z(0) = 0$ and $z'(0) = 0$. The zero function has the same initial values and is also a solution, so by uniqueness (Theorem 7.2) $z = 0$ for all $t$. Then $c_1y_1 = -c_2y_2$ with $c_1$, $c_2$ not both zero, so one of the functions is a constant multiple of the other, contradicting independence. Hence $W(0) \ne 0$, constants $c_1$, $c_2$ exist with $z = c_1y_1 + c_2y_2$ having the same initial values as $u$, and by uniqueness $u = z$. ∎

This is the "all the solutions" half of the lecture's argument (the course proves it with a pair of *normalized* solutions $Y_1$, $Y_2$ with $Y_1(0) = 1$, $Y_1'(0) = 0$ and $Y_2(0) = 0$, $Y_2'(0) = 1$; then $x_0Y_1 + v_0Y_2$ solves the initial value problem at once, with no system to solve, and we meet such pairs in Section 7.5 and Exercise 19.)

> **Key idea: solving a second-order linear homogeneous equation**
>
> Find two independent solutions $y_1$, $y_2$. The general solution is $c_1y_1 + c_2y_2$. Fix $c_1$ and $c_2$ from $x(0)$ and $x'(0)$. All the work of this chapter is finding $y_1$ and $y_2$.

## 7.3 The simple harmonic oscillator

The easiest case is no damping at all, $b = 0$. Then (7.1) reads $mx'' + kx = 0$, or $x'' + \omega_0^2x = 0$ with $\omega_0 = \sqrt{k/m}$. Here we can find two solutions by recognising them. Differentiate $\cos(\omega_0t)$ twice: $(\cos\omega_0 t)'' = -\omega_0^2\cos\omega_0t$, so $x'' + \omega_0^2 x = 0$. Likewise $(\sin\omega_0t)'' = -\omega_0^2\sin\omega_0t$. These two functions are independent (neither is a constant multiple of the other, since $\sin$ vanishes at $t = 0$ where $\cos$ does not, and $\cos$ vanishes at $t = \pi/(2\omega_0)$ where $\sin$ does not). By Theorem 7.3:

$$
x(t) = c_1\cos(\omega_0t) + c_2\sin(\omega_0t) = A\cos(\omega_0t - \varphi) ,
$$

where the second form is the sinusoidal identity of Chapter 4 (Section 4.11): $A = \sqrt{c_1^2 + c_2^2}$ is the **amplitude**, $\varphi$ is the **phase lag**, with $\cos\varphi = c_1/A$ and $\sin\varphi = c_2/A$. A system whose free response is always a sinusoid is called a **simple harmonic oscillator**. Its motion repeats exactly every $P = 2\pi/\omega_0$ seconds: that is the **period**, and $\omega_0$ is the **natural angular frequency**.

Initial conditions fix the constants: $x(0) = c_1$ and $x'(0) = c_2\omega_0$, so

$$
x(t) = x_0\cos(\omega_0t) + \frac{v_0}{\omega_0}\sin(\omega_0t) .
$$

(As a check, differentiate: $x'(0) = (v_0/\omega_0) \cdot \omega_0 = v_0$. ✓) Note the unit check as well: $v_0/\omega_0$ is a velocity divided by a rate, so a length, like $x_0$.

> **Worked example 7.2: a cart on a stiff spring**
>
> A cart of mass $m = 0.5$ kg is attached to a spring with $k = 32$ N/m, no damping. Then $\omega_0 = \sqrt{32/0.5} = 8$ rad/s and the period is $P = 2\pi/8 = \pi/4 \approx 0.7854$ s. Release the cart from $x_0 = 0.10$ m with velocity $v_0 = 0.40$ m/s. The motion is $x(t) = 0.10\cos 8t + 0.05\sin 8t$. Its amplitude is $A = \sqrt{0.10^2 + 0.05^2} = \sqrt{0.0125} \approx 0.1118$ m and its phase lag is $\varphi = \tan^{-1}(0.05/0.10) \approx 0.4636$ rad (the point $(c_1, c_2) = (0.10, 0.05)$ is in the first quadrant). So $x(t) = 0.1118\cos(8t - 0.4636)$. Check at $t = 0$: $0.1118\cos(-0.4636) = 0.1118 \cdot 0.8944 = 0.1000$ ✓.

Three things to notice. First, the period depends on $m$ and $k$ and *not on the amplitude*. Doubling both initial values doubles $A$ but leaves $\omega_0$ and $P$ untouched. This is a consequence of linearity (Theorem 7.1: $2x$ is a solution if $x$ is), and it is what makes pendulum clocks and quartz oscillators useful. Second, a stiffer spring (larger $k$) or a lighter mass raises the frequency, as you would expect. Quadrupling the mass halves the frequency. Third, the course's quiz asks for the period of a nonzero solution of $x'' + 4x = 0$. Here $\omega_0 = \sqrt{4} = 2$ (the equation has $m = 1$ and $k = 4$), so $P = 2\pi/2 = \pi$; the answer does not depend on which solution you take, only that it is not the zero function.

The simple harmonic oscillator never stops. In real life friction takes energy out of the motion, and the model with $b > 0$ must show that. That is the rest of the chapter. But we need a method that does not depend on guessing solutions.

## 7.4 Try an exponential: the characteristic polynomial and modes

### The real problem

For $b > 0$ we have no obvious solutions. Look instead at the first-order equation $x' + kx = 0$ of Chapter 5, whose solution is $x = e^{-kt}$. Exponentials are the functions that differentiate to a multiple of themselves, which is exactly what a constant-coefficient equation needs: if $x$, $x'$ and $x''$ are all multiples of the same function, then $mx'' + bx' + kx$ is a multiple of that function too, and there is a chance that the multiple is zero. The lecture's method is just this: be optimistic, and try $x(t) = e^{rt}$ with a constant $r$ (maybe complex) to be found.

### The derivation

For $x = e^{rt}$ we have $x' = re^{rt}$ and $x'' = r^2e^{rt}$. Multiply $x$ by $k$, $x'$ by $b$ and $x''$ by $m$, and add:

$$
mx'' + bx' + kx = (mr^2 + br + k)e^{rt} .
$$

An exponential is never zero, so the left side is zero for all $t$ if and only if $mr^2 + br + k = 0$. We have proved:

> **Theorem 7.4 (modes of a second-order equation).** The function $e^{rt}$ is a solution of $mx'' + bx' + kx = 0$ if and only if $r$ is a root of the **characteristic polynomial**
>
> $p(s) = ms^2 + bs + k .$

The equation $p(r) = 0$ is the **characteristic equation**, and its roots are the **characteristic roots**. Any solution of the form $ce^{rt}$ is a **modal solution** and $e^{rt}$ is a **mode** of the system. (The letter $s$ is used for the variable of the polynomial and $r$ for a root of it, following the course; they are interchangeable.) The idea is the same as in Chapter 5, and it is worth writing down the translation: *the differential equation $x'' \to r^2$, $x' \to r$, $x \to 1$ becomes an algebraic equation.* Roots of a polynomial are something we know how to find (factoring, completing the square, the quadratic formula).

> **Worked example 7.3: from the equation to its modes**
>
> Solve $x'' - 5x' + 6x = 0$. The characteristic polynomial is $p(s) = s^2 - 5s + 6 = (s - 2)(s - 3)$, with roots $2$ and $3$. The modes are $e^{2t}$ and $e^{3t}$. Check the first directly: $x = e^{2t}$ gives $x' = 2e^{2t}$, $x'' = 4e^{2t}$, and $4 - 10 + 6 = 0$ ✓. The two modes are independent (their ratio $e^{3t}/e^{2t} = e^t$ is not constant), so by Theorem 7.3 the general solution is $x = c_1e^{2t} + c_2e^{3t}$.

### The general order-$n$ statement

Nothing in the derivation used the number 2. For $a_nx^{(n)} + \cdots + a_1x' + a_0x = 0$, the substitution $x = e^{rt}$ gives $p(r)e^{rt}$ with $p(s) = a_ns^n + \cdots + a_1s + a_0$, so $e^{rt}$ is a solution exactly when $p(r) = 0$. By superposition any linear combination of such exponentials is a solution. The first-order case $x' + kx = 0$ has $p(s) = s + k$ and one root $-k$, giving $e^{-kt}$ as we expected. How many roots a polynomial has, and what to do about complex or repeated ones, is the subject of the next four sections.

> **Warning: the method has limits**
>
> The trial solution $e^{rt}$ works only for **homogeneous constant-coefficient linear** equations. It fails for variable coefficients: for $x'' + tx = 0$ it would require $(r^2 + t)e^{rt} = 0$ for all $t$, which is impossible. It fails for inhomogeneous equations: for $x'' + x = t$ it would require $(r^2 + 1)e^{rt} = t$ for all $t$; at $t = 0$ this forces $r^2 + 1 = 0$, and then the left side is the zero function, not $t$. (For a constant input such as $x'' + x = 1$ the choice $r = 0$ happens to work, because $e^{0t} = 1$ is a constant; that is a coincidence of the input, not a method, and the roots $\pm i$ of the characteristic polynomial never produce it.) And it says nothing about nonlinear equations, where superposition fails anyway.

## 7.5 Two different real roots

Solving $ms^2 + bs + k = 0$ by the quadratic formula gives $s = \dfrac{-b \pm \sqrt{b^2 - 4mk}}{2m}$. The quantity $b^2 - 4mk$ under the square root, the **discriminant**, decides everything. If it is positive the two roots are real and different; if it is negative they are complex; if it is zero there is one root counted twice. We take the cases in the order the course does: real and different first, because the mathematics is easiest.

If the roots $r_1 \ne r_2$ are real, the modes $e^{r_1t}$ and $e^{r_2t}$ are independent: their ratio $e^{(r_1 - r_2)t}$ is not constant because $r_1 - r_2 \ne 0$. By Theorem 7.3 the general solution is

$$
x(t) = c_1e^{r_1t} + c_2e^{r_2t} .
$$

### Fitting the initial conditions

With $x(0) = x_0$ and $x'(0) = v_0$, and $x'(t) = c_1r_1e^{r_1t} + c_2r_2e^{r_2t}$, we need

$$
\begin{aligned}
c_1 + c_2 &= x_0 \\
r_1c_1 + r_2c_2 &= v_0 .
\end{aligned}
$$

Multiply the first equation by $r_2$ and subtract it from the second: $(r_1 - r_2)c_1 = v_0 - r_2x_0$. Multiply the first by $r_1$ and subtract the second from it: $(r_1 - r_2)c_2 = r_1x_0 - v_0$. Since $r_1 \ne r_2$ we can divide:

$$
c_1 = \frac{v_0 - r_2x_0}{r_1 - r_2} , \qquad c_2 = \frac{r_1x_0 - v_0}{r_1 - r_2} . \tag{7.2}
$$

Check: adding them gives $\dfrac{v_0 - r_2x_0 + r_1x_0 - v_0}{r_1 - r_2} = x_0$ ✓. These formulas will be used again in Sections 7.9, 7.11 and 7.12. Notice that the denominator is the reason for the hypothesis $r_1 \ne r_2$: it is the system of Theorem 7.3 with determinant $W(0) = r_2 - r_1$.

> **Worked example 7.4: an overdamped cart**
>
> Solve $x'' + 7x' + 12x = 0$ with $x(0) = 2$, $x'(0) = -5$. The characteristic polynomial is $s^2 + 7s + 12 = (s + 3)(s + 4)$, so $r_1 = -3$, $r_2 = -4$ and the general solution is $x = c_1e^{-3t} + c_2e^{-4t}$. Using (7.2) with $r_1 - r_2 = 1$: $c_1 = -5 - (-4)(2) = 3$ and $c_2 = (-3)(2) - (-5) = -1$. So
>
> $x(t) = 3e^{-3t} - e^{-4t} .$
>
> Check the initial conditions: $x(0) = 3 - 1 = 2$ ✓; $x'(t) = -9e^{-3t} + 4e^{-4t}$, so $x'(0) = -9 + 4 = -5$ ✓. Check the equation at $t = 0$: $x''(0) = 27 - 16 = 11$ and $11 + 7(-5) + 12(2) = 11 - 35 + 24 = 0$ ✓. Both exponents are negative, so $x(t) \to 0$ as $t \to \infty$ for every choice of the constants: the cart returns to rest.

### Sign of the roots

The sign of a real root tells you what its mode does. A negative root gives a decaying exponential, a positive root a growing one, and the root $0$ gives the constant $e^{0t} = 1$. If both roots are negative, every solution tends to $0$, and the larger the size of the root the faster the mode dies. If one root is positive, the corresponding mode eventually dominates, and the solution blows up unless its coefficient is exactly zero.

> **Worked example 7.5: a knife edge**
>
> The equation $x'' + x' - 6x = 0$ has $p(s) = s^2 + s - 6 = (s - 2)(s + 3)$, roots $r_1 = 2$ and $r_2 = -3$. The general solution $c_1e^{2t} + c_2e^{-3t}$ tends to $0$ only if $c_1 = 0$. By (7.2), $c_1 = (v_0 + 3x_0)/5$, so the solution decays exactly for the initial conditions on the line $v_0 = -3x_0$. For $x_0 = 1$ and $v_0 = -3$ we get $x = e^{-3t}$. For $x_0 = 1$ and $v_0 = -2.9$ we get $c_1 = 0.1/5 = 0.02$, so $x = 0.02e^{2t} + 0.98e^{-3t}$, which starts out by decaying, bottoms out near $t \approx 0.86$, and then grows without bound once $0.02e^{2t}$ wins (the two terms are equal at $t = \tfrac15\ln 49 \approx 0.78$). It would be wrong to say of such a system that "most solutions decay": almost every solution blows up, and the decaying ones are a razor-thin set.

### The undamped relative: $x'' - a^2x = 0$

The equation $x'' - a^2x = 0$ with $a > 0$ (a "repelling spring", $k < 0$) has $p(s) = s^2 - a^2$ and roots $\pm a$, so $x = c_1e^{at} + c_2e^{-at}$. The two special solutions that the course calls a *normalized pair* are

$$
X_1(t) = \cosh(at) = \frac{e^{at} + e^{-at}}{2} , \qquad X_2(t) = \frac{\sinh(at)}{a} = \frac{e^{at} - e^{-at}}{2a} ,
$$

which satisfy $X_1(0) = 1$, $X_1'(0) = 0$ and $X_2(0) = 0$, $X_2'(0) = 1$. By linearity the solution with initial values $x_0$, $v_0$ is $x_0X_1 + v_0X_2$ with no equations to solve. For $a = 2$: $X_1 = \cosh 2t$ and $X_2 = \tfrac12\sinh 2t$, and $X_2'(0) = \cosh 0 = 1$ ✓. The hyperbolic functions here play the role that cosine and sine play for $x'' + \omega^2x = 0$.

## 7.6 Complex roots: oscillation

### The real problem

Take $x'' + 4x' + 13x = 0$. Its characteristic polynomial $s^2 + 4s + 13$ has discriminant $16 - 52 = -36 < 0$. By the quadratic formula the roots are

$$
s = \frac{-4 \pm \sqrt{-36}}{2} = -2 \pm 3i .
$$

The modes $e^{(-2+3i)t}$ and $e^{(-2-3i)t}$ are *complex-valued* functions. The equation has real coefficients and describes a real cart, and you were expecting real answers. What do we do with complex exponentials?

### Complex solutions give real solutions

Recall from Chapter 4 that $e^{(a+ib)t} = e^{at}(\cos bt + i\sin bt)$ (Euler's formula) and that the derivative of a complex-valued function $u + iv$ of the real variable $t$ is $u' + iv'$. So $e^{(a+ib)t}$ has real part $e^{at}\cos bt$ and imaginary part $e^{at}\sin bt$.

> **Theorem 7.5 (real solution theorem).** Let $m$, $b$, $k$ be real. If $z(t) = u(t) + iv(t)$ (with $u$, $v$ real-valued) is a complex-valued solution of $mz'' + bz' + kz = 0$, then its real part $u$ and its imaginary part $v$ are both real solutions.

**Proof.** Because differentiation acts separately on the real and imaginary parts, $z' = u' + iv'$ and $z'' = u'' + iv''$. Substituting,

$$
0 = mz'' + bz' + kz = (mu'' + bu' + ku) + i\,(mv'' + bv' + kv) .
$$

Both brackets are real numbers at each $t$ because $m$, $b$, $k$ and the functions $u$, $v$ are real. A complex number is zero only when its real and imaginary parts are both zero, so $mu'' + bu' + ku = 0$ and $mv'' + bv' + kv = 0$ for every $t$. ∎

The hypothesis that the coefficients are real is essential: it is what makes the two brackets real. With a complex coefficient the two brackets would be complex and could cancel each other, so the argument would fail.

Apply the theorem to $z_1(t) = e^{(-2+3i)t} = e^{-2t}\cos 3t + ie^{-2t}\sin 3t$. Two real solutions are $e^{-2t}\cos 3t$ and $e^{-2t}\sin 3t$. Check the first by hand. Let $x = e^{-2t}\cos 3t$. Then $x' = e^{-2t}(-2\cos 3t - 3\sin 3t)$ and $x'' = e^{-2t}\bigl(4\cos 3t + 6\sin 3t + 6\sin 3t - 9\cos 3t\bigr) = e^{-2t}(-5\cos 3t + 12\sin 3t)$. So

$$
x'' + 4x' + 13x = e^{-2t}\bigl[(-5 - 8 + 13)\cos 3t + (12 - 12)\sin 3t\bigr] = 0 \qquad \checkmark
$$

These two solutions are independent: $\tan 3t$ is not constant, so neither is a constant multiple of the other. Therefore the general real solution of $x'' + 4x' + 13x = 0$ is

$$
x(t) = e^{-2t}\bigl(c_1\cos 3t + c_2\sin 3t\bigr) = Ae^{-2t}\cos(3t - \varphi) .
$$

### What about the other root?

The second root $-2 - 3i$ is the complex conjugate of the first, and $e^{(-2-3i)t} = e^{-2t}(\cos 3t - i\sin 3t)$ has real part $e^{-2t}\cos 3t$ and imaginary part $-e^{-2t}\sin 3t$. Up to a sign these are the same two real solutions, so nothing new appears. This is general. A polynomial with real coefficients has non-real roots in conjugate pairs, and each pair contributes exactly two real solutions, found from either root. (If you prefer: $\operatorname{Re}z = (z + \bar z)/2$ and $\operatorname{Im}z = (z - \bar z)/(2i)$ are combinations of the two complex modes, so they are solutions whenever the modes are.)

### The pattern

The same steps for roots $a \pm ib$ with $b \ne 0$ (here $a$ and $b$ are just the real and imaginary parts of the roots, not the damping constant) give:

> **Key idea: complex roots $a \pm ib$**
>
> Basic real solutions $e^{at}\cos(bt)$ and $e^{at}\sin(bt)$; general real solution
>
> $x(t) = e^{at}\bigl(c_1\cos bt + c_2\sin bt\bigr) = Ae^{at}\cos(bt - \varphi) .$
>
> The real part $a$ of the root is the exponent in the envelope $e^{at}$; the imaginary part $b$ is the angular frequency of the oscillation.

In words: the real part of the root says whether the oscillation grows ($a > 0$), stays at constant size ($a = 0$) or decays ($a < 0$); the imaginary part says how fast it oscillates. When $a = 0$ we recover the simple harmonic oscillator: $x'' + 4x = 0$ has roots $\pm 2i$ and solutions $\cos 2t$, $\sin 2t$, as it must. For the oscillator $x'' + \omega_0^2x = 0$ the roots are $\pm i\omega_0$.

> **Worked example 7.6: from complex roots to a particular solution**
>
> Solve $x'' + 4x' + 13x = 0$ with $x(0) = 2$ and $x'(0) = 0$. We have $x = e^{-2t}(c_1\cos 3t + c_2\sin 3t)$, so $x(0) = c_1 = 2$. Differentiating by the product rule, $x' = e^{-2t}\bigl[-2(c_1\cos 3t + c_2\sin 3t) + (-3c_1\sin 3t + 3c_2\cos 3t)\bigr]$, so $x'(0) = -2c_1 + 3c_2 = 0$ and $c_2 = 4/3$. Therefore
>
> $x(t) = e^{-2t}\Bigl(2\cos 3t + \tfrac43\sin 3t\Bigr) = \tfrac{2\sqrt{13}}{3}\,e^{-2t}\cos(3t - \varphi) ,$
>
> with $A = \sqrt{2^2 + (4/3)^2} = \sqrt{52/9} = \tfrac{2\sqrt{13}}{3} \approx 2.4037$ and $\varphi = \tan^{-1}\bigl(\tfrac{4/3}{2}\bigr) = \tan^{-1}\tfrac23 \approx 0.5880$ rad. Check: $A\cos\varphi = 2.4037 \cdot 0.8321 = 2.000$ ✓.

### The trajectory in the complex plane

Chapter 4 showed that $e^{wt}$ with $w = a + ib$ traces a *spiral* in the complex plane: it turns at rate $b$ and its distance from the origin is $e^{at}$. For $w = -2 + 3i$ it spirals counter-clockwise into the origin. The real solution is that spiral projected onto the real axis. Take the point on the spiral at time $t$ and keep only its horizontal coordinate: you get a cosine wave squeezed by the shrinking radius. This is the practice-problem picture of "a damped oscillation as the shadow of a spiral".

## 7.7 A repeated root: critical damping

### The real problem

If the discriminant is zero, $b^2 = 4mk$, then $p(s) = m(s - r)^2$ with the single root $r = -b/2m$ counted twice. We get one mode $e^{rt}$ and need a second independent solution. Without one, Theorem 7.3 does not apply and we cannot even satisfy two initial conditions.

### Finding the second solution by reduction of order

Divide by $m$ so the equation is $x'' + 2ax' + a^2x = 0$ with $a = b/2m$ and $r = -a$. We know $e^{-at}$ is a solution. The lecture's idea, which it calls a way to get a second solution when you know one, is to look for a solution of the form $x = e^{-at}u(t)$ where $u(t)$ is an unknown function. (Any function $x$ can be written this way, with $u = e^{at}x$, so no solution is lost.) Differentiate with the product rule:

$$
\begin{aligned}
x' &= e^{-at}(u' - au) , \\
x'' &= e^{-at}(u'' - 2au' + a^2u) .
\end{aligned}
$$

Now form the combination $x'' + 2ax' + a^2x$, multiplying the line for $x'$ by $2a$ and $x = e^{-at}u$ by $a^2$:

$$
x'' + 2ax' + a^2x = e^{-at}\bigl[(u'' - 2au' + a^2u) + (2au' - 2a^2u) + a^2u\bigr] = e^{-at}u'' .
$$

The terms in $u'$ cancel ($-2a + 2a = 0$) and the terms in $u$ cancel ($a^2 - 2a^2 + a^2 = 0$). So $x$ solves the equation exactly when $e^{-at}u'' = 0$, that is, when $u'' = 0$, that is, when $u = c_1 + c_2t$. Hence every solution has the form $e^{-at}(c_1 + c_2t)$, and this derivation, unlike the other cases, does not even use Theorem 7.2: it finds all solutions directly.

> **Key idea: repeated root $r$**
>
> If $r$ is a root of multiplicity two, the basic solutions are $e^{rt}$ and $te^{rt}$ and the general solution is
>
> $x(t) = (c_1 + c_2t)e^{rt} .$

The extra factor $t$ is "the price" of the repeated root. The two solutions are independent because $te^{rt}/e^{rt} = t$ is not constant. Checking directly, with $x = te^{rt}$ and $p(s) = m(s - r)^2$, so that $b = -2mr$ and $k = mr^2$: $x' = (1 + rt)e^{rt}$, $x'' = (2r + r^2t)e^{rt}$, and

$$
mx'' + bx' + kx = m\bigl[(2r + r^2t) - 2r(1 + rt) + r^2t\bigr]e^{rt} = m\bigl[2r - 2r + (r^2 - 2r^2 + r^2)t\bigr]e^{rt} = 0 \qquad \checkmark
$$

> **Worked example 7.7: the critically damped case**
>
> Solve $x'' + 6x' + 9x = 0$, $x(0) = 1$, $x'(0) = 2$. Here $p(s) = (s + 3)^2$, so $r = -3$ (repeated) and $x = (c_1 + c_2t)e^{-3t}$. Then $x(0) = c_1 = 1$. Since $x' = c_2e^{-3t} - 3(c_1 + c_2t)e^{-3t}$, $x'(0) = c_2 - 3c_1 = 2$, so $c_2 = 5$:
>
> $x(t) = (1 + 5t)e^{-3t} .$
>
> Check: $x'(t) = (5 - 3 - 15t)e^{-3t} = (2 - 15t)e^{-3t}$, and $x'(0) = 2$ ✓. This solution has an interesting shape. It starts moving up (velocity $+2$), reaches a maximum where $x' = 0$, that is $t = 2/15$, with value $x(2/15) = (1 + 2/3)e^{-0.4} \approx 1.1172$, and then decays towards $0$ without ever crossing it: $x > 0$ for all $t > 0$ because $1 + 5t > 0$.

## 7.8 It is all about the roots: higher order and the full dictionary

Three cases for a quadratic, but one principle for every degree.

> **Key idea: the dictionary**
>
> For a homogeneous constant-coefficient linear equation with characteristic polynomial $p(s)$ and *real* coefficients:
>
> - a real root $r$ of multiplicity $j$ contributes $e^{rt}, te^{rt}, \ldots, t^{j-1}e^{rt}$;
> - a conjugate pair of roots $a \pm ib$, each of multiplicity $j$, contributes $e^{at}\cos bt, e^{at}\sin bt, te^{at}\cos bt, te^{at}\sin bt, \ldots, t^{j-1}e^{at}\cos bt, t^{j-1}e^{at}\sin bt$;
> - the number of basic solutions equals the degree of $p$, which equals the order of the equation, and the general solution is their linear combination with arbitrary constants.

We proved the rule for $j \le 2$ and for order 2. For higher multiplicities and orders the course states the rule and uses it ("it's all about the roots"); we state it in the same way and do not prove it in general here. Exercise 9 shows where the factors $t$ and $t^2$ come from (it proves that $te^{rt}$ and $t^2e^{rt}$ are solutions when $r$ is a root of multiplicity 2 and 3) and indicates how the argument continues; the independence of all the basic solutions is not proved. The number of constants equals the order, so an $n$th-order equation needs $n$ initial conditions: $x(0)$, $x'(0)$, $\ldots$, $x^{(n-1)}(0)$.

> **Worked example 7.8: reading a solution from the roots**
>
> Suppose a real equation has characteristic roots, with multiplicity, $2, 2, -1, 3i, 3i, -3i, -3i$. That is seven roots, so the equation has order 7. The root $2$ has multiplicity 2: $e^{2t}$, $te^{2t}$. The root $-1$ has multiplicity 1: $e^{-t}$. The pair $\pm 3i$ (here $a = 0$, $b = 3$) has multiplicity 2: $\cos 3t$, $\sin 3t$, $t\cos 3t$, $t\sin 3t$. The general solution is
>
> $x = (c_1 + c_2t)e^{2t} + c_3e^{-t} + (c_4 + c_5t)\cos 3t + (c_6 + c_7t)\sin 3t ,$
>
> seven constants for seven roots. The terms $t\cos 3t$ and $t\sin 3t$ oscillate with an amplitude that grows in proportion to $t$; they are present only because the pair $\pm 3i$ is repeated.

> **Worked example 7.9: a third-order equation with initial conditions**
>
> Solve $x''' - 4x' = 0$ with $x(0) = 0$, $x'(0) = 0$, $x''(0) = 4$. The characteristic polynomial is $s^3 - 4s = s(s - 2)(s + 2)$, with roots $0$, $2$, $-2$. The modes are $e^{0t} = 1$, $e^{2t}$, $e^{-2t}$, so $x = c_1 + c_2e^{2t} + c_3e^{-2t}$. Differentiating, $x' = 2c_2e^{2t} - 2c_3e^{-2t}$ and $x'' = 4c_2e^{2t} + 4c_3e^{-2t}$. The initial conditions give $c_1 + c_2 + c_3 = 0$, $2c_2 - 2c_3 = 0$ and $4c_2 + 4c_3 = 4$. The second says $c_2 = c_3$ and the third then gives $c_2 = c_3 = 1/2$, and the first gives $c_1 = -1$. Therefore $x(t) = -1 + \tfrac12e^{2t} + \tfrac12e^{-2t} = \cosh 2t - 1$. Check: $x''' = 8\sinh 2t$ and $4x' = 8\sinh 2t$ ✓.

### Building an equation from its roots

The dictionary also runs backwards. Suppose you are told that the solutions of a certain real second-order equation $mx'' + bx' + kx = 0$ include $e^{-t/2}\cos 3t$. Write $w = -\tfrac12 + 3i$, so that $e^{-t/2}\cos 3t = \operatorname{Re}e^{wt}$. Because the coefficients are real, the operator $L$ acts separately on real and imaginary parts (the computation in the proof of Theorem 7.5), so $L[\operatorname{Re}e^{wt}] = \operatorname{Re}L[e^{wt}] = \operatorname{Re}\bigl(p(w)e^{wt}\bigr)$. Writing $p(w) = \alpha + i\beta$, this is $e^{-t/2}(\alpha\cos 3t - \beta\sin 3t)$, which is the zero function only if $\alpha = \beta = 0$ (put $t = 0$, then $t = \pi/6$). So $p(w) = 0$: $w$ is a root, and so is its conjugate. The characteristic polynomial is $m\bigl(s + \tfrac12 - 3i\bigr)\bigl(s + \tfrac12 + 3i\bigr) = m\bigl[(s + \tfrac12)^2 + 9\bigr] = m\bigl(s^2 + s + \tfrac{37}{4}\bigr)$. So $m$ is any nonzero number, $b = m$ and $k = \tfrac{37}{4}m$. This is the course's Practice Problem 10 type of question, and it is much quicker than substituting the function into the equation and matching coefficients. The same idea gives, for example, the equation $y'' + 5y' = 0$ from the solution family $y = c_1 + c_2e^{-5x}$: the roots are $0$ and $-5$, so $p(r) = r(r + 5) = r^2 + 5r$.

## 7.9 Under-, over- and critical damping

We now have the complete solution method, and it can be applied to the original physical question: what does the motion of $mx'' + bx' + kx = 0$ look like as the damping constant $b$ changes? The characteristic roots are

$$
s = \frac{-b \pm \sqrt{b^2 - 4mk}}{2m} \tag{7.3}
$$

and the sign of the discriminant $b^2 - 4mk$ chooses the case. We assume the physical conditions $m > 0$, $b \ge 0$, $k > 0$. In the standard variables $p = b/2m$ and $\omega_0 = \sqrt{k/m}$, the roots are $-p \pm \sqrt{p^2 - \omega_0^2}$ (the lecture's form; the 2 in $2p$ is there to cancel the 2 in the denominator of the quadratic formula), and the three cases are $p < \omega_0$, $p > \omega_0$, $p = \omega_0$.

| Case | Condition | Roots | Basic solutions | Behaviour |
|---|---|---|---|---|
| Underdamped | $b^2 < 4mk$, that is $p < \omega_0$ | $-p \pm i\omega_d$, non-real | $e^{-pt}\cos\omega_dt$, $e^{-pt}\sin\omega_dt$ | decaying oscillation |
| Critically damped | $b^2 = 4mk$, that is $p = \omega_0$ | $-p$, repeated | $e^{-pt}$, $te^{-pt}$ | no oscillation, fastest return |
| Overdamped | $b^2 > 4mk$, that is $p > \omega_0$ | $r_1, r_2$ real, both negative | $e^{r_1t}$, $e^{r_2t}$ | no oscillation, slow return |

Here $\omega_d = \dfrac{\sqrt{4mk - b^2}}{2m} = \sqrt{\omega_0^2 - p^2}$ (these are equal because $\omega_0^2 - p^2 = \dfrac{k}{m} - \dfrac{b^2}{4m^2} = \dfrac{4mk - b^2}{4m^2}$). The undamped case $b = 0$ also satisfies $b^2 < 4mk$, but then $p = 0$, $\omega_d = \omega_0$ and nothing decays: it is the simple harmonic oscillator of Section 7.3. When we say *underdamped* we mean $0 < b < 2\sqrt{mk}$, and "decaying oscillation" in the table refers to that range.

<!-- visual:f7-2 -->

The figure puts the three cases next to each other, with the roots in the complex plane on the left and the corresponding solutions on the right. Notice that the roots of a real polynomial are always symmetric about the horizontal axis, that all roots in the figure are in the left half plane (negative real part), and that as the damping increases the two complex roots move toward each other along a circle of radius $\omega_0$ around the origin, meet on the real axis at $-\omega_0$ in the critical case, and then separate along the axis, one heading toward $0$ and the other toward $-\infty$. Section 7.12 uses exactly this picture.

### Underdamping: complex roots

If $b^2 < 4mk$ the number under the root is negative, and the roots are $-p \pm i\omega_d$. By Section 7.6 (with $a = -p$ and the frequency $\omega_d$) the general real solution is

$$
x(t) = e^{-pt}\bigl(c_1\cos\omega_dt + c_2\sin\omega_dt\bigr) = Ae^{-pt}\cos(\omega_dt - \varphi) .
$$

This is the physical expectation. With no damping the response is a sinusoid. Friction turns the energy of motion into heat, so with a little damping the cart should still oscillate, but with decreasing amplitude, and eventually it should come to rest at equilibrium. The factor $\cos(\omega_dt - \varphi)$ shows the oscillation and the factor $e^{-pt}$ is the decaying amplitude, which tends to $0$ as $t \to \infty$. Notice that the oscillation is slower than the undamped one: $\omega_d < \omega_0$. Notice also the amplitude decay rate $p = b/2m$ depends on the damping and the mass but *not* on the spring constant.

> **Worked example 7.10: an underdamped system**
>
> Take $x'' + 2x' + 10x = 0$ with $x(0) = 1$, $x'(0) = 0$. Here $m = 1$, $b = 2$, $k = 10$, so $b^2 - 4mk = 4 - 40 = -36 < 0$: underdamped. The roots are $(-2 \pm \sqrt{-36})/2 = -1 \pm 3i$, so $p = 1$ and $\omega_d = 3$. Then $x = e^{-t}(c_1\cos 3t + c_2\sin 3t)$ with $c_1 = x(0) = 1$, and $x'(0) = -c_1 + 3c_2 = 0$ gives $c_2 = 1/3$:
>
> $x(t) = e^{-t}\Bigl(\cos 3t + \tfrac13\sin 3t\Bigr) = \tfrac{\sqrt{10}}{3}\,e^{-t}\cos(3t - \varphi) ,$
>
> with $A = \sqrt{1 + 1/9} = \sqrt{10}/3 \approx 1.0541$ and $\varphi = \tan^{-1}(1/3) \approx 0.3218$ rad. The next section reads this solution in detail.

### Overdamping: two real roots

If $b^2 > 4mk$ the roots (7.3) are real and different. The crucial fact is that *both are negative*. The root with the minus sign, $r_2 = (-b - \sqrt{b^2 - 4mk})/2m$, is clearly negative. For the other, $r_1 = (-b + \sqrt{b^2 - 4mk})/2m$, note that $b^2 - 4mk < b^2$ because $mk > 0$, so $\sqrt{b^2 - 4mk} < b$ and the numerator $-b + \sqrt{b^2 - 4mk}$ is negative. So $r_2 < r_1 < 0$ and the general solution $c_1e^{r_1t} + c_2e^{r_2t}$ tends to $0$ for every choice of constants, with no oscillation in the sense that the formula contains no sines or cosines (Section 7.11 shows that this means at most one crossing of equilibrium).

Physically, when the damping is large the friction is so great that the system cannot oscillate: it creeps back. The course gives the door closer as an example: a strongly damped spring settles the door back to the closed position without bouncing, which is often what one wants.

> **Worked example 7.11: an overdamped system and the slow root**
>
> Take $x'' + 6x' + 5x = 0$ with $x(0) = 1$, $x'(0) = 0$. Here $b^2 - 4mk = 36 - 20 = 16 > 0$. The roots are $(-6 \pm 4)/2$, that is $r_1 = -1$ and $r_2 = -5$ (also $s^2 + 6s + 5 = (s + 1)(s + 5)$). By (7.2), with $r_1 - r_2 = 4$: $c_1 = (0 - (-5)(1))/4 = 5/4$ and $c_2 = (-1 \cdot 1 - 0)/4 = -1/4$, so
>
> $x(t) = \tfrac54e^{-t} - \tfrac14e^{-5t} .$
>
> Check: $x(0) = 1$ ✓ and $x'(0) = -\tfrac54 + \tfrac54 = 0$ ✓. Which root controls how fast the cart returns to rest? At $t = 3$ the slow term is $\tfrac54e^{-3} \approx 0.0622$ while the fast term is $\tfrac14e^{-15} \approx 7.6 \times 10^{-8}$. After a short time the fast mode has vanished and $x \approx \tfrac54e^{-t}$: the term that decays slowest controls the long-term rate. (This is the course's remark for its overdamped example.)

### Critical damping: the repeated root

If $b^2 = 4mk$ then $p = \omega_0$ and the repeated root is $-p = -b/2m = -\sqrt{k/m}$. By Section 7.7 the general solution is $x = e^{-pt}(c_1 + c_2t)$. As in the overdamped case there is no oscillation and everything tends to $0$ (because $te^{-pt} \to 0$: the exponential beats the polynomial). The critically damped system is the boundary between the two other behaviours, the "just right" of the lecture's Goldilocks remark: a little less damping and it oscillates, a little more and it creeps.

> **Worked example 7.12: critical damping from a design condition**
>
> A door closer is modelled as $mx'' + bx' + kx = 0$ with $m = 2$ kg and $k = 8$ N/m. Find the critical damping constant, and classify $b = 4$, $b = 8$ and $b = 10$ kg/s. The critical value solves $b^2 = 4mk = 64$, so $b_c = 8$ kg/s. For $b = 4$: $16 < 64$, underdamped, roots $(-4 \pm \sqrt{16 - 64})/4 = -1 \pm i\sqrt3$. For $b = 8$: critically damped, double root $-8/4 = -2$. For $b = 10$: $100 > 64$, overdamped, roots $(-10 \pm 6)/4 = -1$ and $-4$.

## 7.10 Pseudo-frequency, zeros and the exponential envelope

The underdamped solution $x(t) = Ae^{-pt}\cos(\omega_dt - \varphi)$ is not periodic: its amplitude decreases, so it never repeats. The course therefore calls $\omega_d$ the *damped angular frequency* or **pseudo-frequency**, and $T_d = 2\pi/\omega_d$ the **pseudo-period**, "pseudo" because only periodic functions have a frequency. The function is still doing something regular. Three facts make this precise.

<!-- visual:f7-3 -->

**The envelope.** Because $|\cos| \le 1$, the graph stays between the curves $y = Ae^{-pt}$ and $y = -Ae^{-pt}$, called the **envelope**. The solution touches the envelope when $\cos(\omega_dt - \varphi) = \pm 1$.

**Zeros are evenly spaced.** $x(t) = 0$ exactly when $\cos(\omega_dt - \varphi) = 0$, that is $\omega_dt - \varphi = \tfrac\pi2 + j\pi$ for an integer $j$. Consecutive zeros are therefore *exactly* $\pi/\omega_d = T_d/2$ apart, whatever the initial conditions and however the amplitude shrinks. So the pseudo-period can be measured from a graph as twice the distance between successive zeros. The oscillation does not speed up or slow down as it dies away.

**Extrema are evenly spaced, but not at the touching points.** Differentiating,

$$
x'(t) = Ae^{-pt}\bigl[-p\cos(\omega_dt - \varphi) - \omega_d\sin(\omega_dt - \varphi)\bigr] ,
$$

which is zero when $\tan(\omega_dt - \varphi) = -p/\omega_d$. The tangent has period $\pi$ in its argument, so consecutive extrema (alternately maxima and minima) are $\pi/\omega_d$ apart, and consecutive maxima are $2\pi/\omega_d = T_d$ apart. But since $-p/\omega_d \ne 0$ the extrema are not where $\cos(\omega_dt - \varphi) = \pm1$: the curve reaches its highest points a little before it touches the envelope. This is easy to see in the figure, where the dots on the envelope and the maxima are slightly displaced.

**Successive maxima shrink by a fixed factor.** At two consecutive maxima $t_0$ and $t_1 = t_0 + T_d$ the cosines are equal, because $\omega_dT_d = 2\pi$. So

$$
\frac{x(t_1)}{x(t_0)} = e^{-p(t_1 - t_0)} = e^{-pT_d} .
$$

The number $\delta = pT_d = 2\pi p/\omega_d$ is called the **logarithmic decrement**. It gives a way to measure the damping from a graph: $p = \dfrac{\ln x(t_0) - \ln x(t_1)}{t_1 - t_0}$ (the course's Practice Problem 10).

Return to Worked example 7.10, $x = \tfrac{\sqrt{10}}{3}e^{-t}\cos(3t - 0.3218)$. The pseudo-period is $T_d = 2\pi/3 \approx 2.0944$. The first positive zero is where $3t - 0.3218 = \pi/2$, so $t = (1.5708 + 0.3218)/3 \approx 0.6308$, and later zeros follow every $\pi/3 \approx 1.0472$. Since $x'(0) = 0$ and $x(0) = 1$, the first maximum is at $t = 0$ (check with $\tan(\omega_dt - \varphi) = -p/\omega_d$: $\tan(-0.3218) = -1/3$ ✓), and the next one is at $t = 2\pi/3$, with value $x(2\pi/3) = e^{-2\pi/3}(\cos 2\pi + \tfrac13\sin 2\pi) = e^{-2\pi/3} \approx 0.1231$. Each maximum is only 12.3 per cent of the previous one: even moderate damping makes the oscillation die in a couple of swings.

> **Worked example 7.13: reading $k$ from the zeros of the solution**
>
> A cart satisfies $x'' + 2x' + kx = 0$ with $k$ unknown. A solution vanishes at $t = 1$ and next at $t = 3.5$, and nowhere in between. Find $k$. Two zeros means the solution oscillates, so the system is underdamped (a nonzero overdamped or critically damped solution has at most one zero: Section 7.11 and Exercise 20(b)), and consecutive zeros are $\pi/\omega_d$ apart: $\pi/\omega_d = 2.5$, so $\omega_d = \pi/2.5 = 2\pi/5$. The characteristic polynomial $s^2 + 2s + k = (s + 1)^2 + (k - 1)$ has roots $-1 \pm i\sqrt{k - 1}$, so $\omega_d^2 = k - 1$ and $k = 1 + 4\pi^2/25 \approx 2.579$. (The unit-2 exam of the course asks the same question for $x'' + x' + kx = 0$ with zeros at $t = 1$ and $t = 2$, and the same method gives $k = \pi^2 + \tfrac14$.)

> **Warning: pseudo-frequency is not the natural frequency.** The undamped frequency is $\omega_0 = \sqrt{k/m}$ and the damped one is $\omega_d = \sqrt{\omega_0^2 - p^2}$, always smaller when $b > 0$. A shock absorber made stiffer lowers the oscillation frequency of the car, though it also kills the oscillation faster. For lightly damped systems ($p \ll \omega_0$) the difference is negligible, which is why the undamped formula is a good approximation.

## 7.11 Overdamped solutions cross equilibrium at most once

An overdamped system does not oscillate in the sense of having a sine in its solution, but it might still swing through the equilibrium before coming back from the other side, like a saloon door that you shove hard enough. How many times can it cross $x = 0$? The course's recitation shows that the answer is at most once, and gives a criterion for when it happens.

> **Theorem 7.6.** Let $r_2 < r_1 < 0$ be the roots of an overdamped equation and $x = c_1e^{r_1t} + c_2e^{r_2t}$ any nonzero solution. Then $x$ has at most one zero. If $c_1$ and $c_2$ are both nonzero, the zero exists exactly when $-c_2/c_1 > 0$, and it is at $t_\ast = \dfrac{1}{r_1 - r_2}\ln\Bigl(-\dfrac{c_2}{c_1}\Bigr)$. The zero lies in $t > 0$ exactly when $-c_2/c_1 > 1$.

**Proof.** If $c_1 = 0$ or $c_2 = 0$ then $x$ is a nonzero multiple of an exponential and is never zero. Otherwise $x(t) = 0$ is equivalent to $c_1e^{r_1t} = -c_2e^{r_2t}$, that is to $e^{(r_1 - r_2)t} = -c_2/c_1$. Since $r_1 - r_2 > 0$ the left side is strictly increasing in $t$, with range all of $(0, \infty)$. So the equation has exactly one solution if $-c_2/c_1 > 0$, namely the stated $t_\ast$, and none otherwise. Since $e^{(r_1 - r_2)t} > 1$ exactly when $t > 0$, the solution is positive exactly when $-c_2/c_1 > 1$. ∎

Combine this with formula (7.2) to ask a physical question: given the initial position $x_0 > 0$, how fast must you push the cart toward the equilibrium for it to overshoot? By (7.2), $-c_2/c_1 = \dfrac{v_0 - r_1x_0}{v_0 - r_2x_0}$. Take $x_0 > 0$ and write $D = v_0 - r_2x_0$, so that the numerator is $D - (r_1 - r_2)x_0$, which is smaller than $D$. If $D = 0$ then $c_1 = 0$ and there is no zero at all. If $D > 0$ the quotient is less than $1$ (no crossing for $t > 0$). If $D < 0$, dividing by the negative number $D$ reverses the inequality and the quotient exceeds $1$ (a crossing). So: *for $x_0 > 0$ the solution crosses zero for some $t > 0$ if and only if $v_0 < r_2x_0$*, that is, if the initial velocity toward the equilibrium is larger than $|r_2|x_0$, where $r_2$ is the *faster* decaying root. In particular, starting from rest ($v_0 = 0$) the cart never crosses, because $0 < r_2x_0$ is false when $r_2 < 0$ and $x_0 > 0$. This is the first claim of the course's recitation (Exercise 14 asks for another case).

> **Worked example 7.14: the saloon door**
>
> A door of the saloon has $m = 0.5$, $b = 1.5$, $k = 0.625$, so $p(s) = \tfrac12s^2 + \tfrac32s + \tfrac58 = \tfrac12\bigl[(s + \tfrac32)^2 - 1\bigr]$ with roots $-\tfrac32 \pm 1$, that is $r_1 = -\tfrac12$ and $r_2 = -\tfrac52$ (overdamped: $b^2 - 4mk = 2.25 - 1.25 = 1 > 0$). Start with the door displaced $x_0 = 0.25$ from closed. By (7.2): $c_1 = (v_0 + 2.5 \cdot 0.25)/2 = (5x_0 + 2v_0)/4$ and $c_2 = (-0.5 \cdot 0.25 - v_0)/2 = -(x_0 + 2v_0)/4$. The door can swing through the closed position exactly when $v_0 < r_2x_0 = -2.5 \cdot 0.25 = -0.625$. Test $v_0 = -2$: $c_1 = (1.25 - 4)/4 = -0.6875$ and $c_2 = -(0.25 - 4)/4 = 0.9375$, so $-c_2/c_1 = 1.3636 > 1$ and the door crosses at $t_\ast = \tfrac12\ln(1.3636) \approx 0.1551$, then creeps back from the other side. Test $v_0 = 1$: $c_1 = 0.8125$ and $c_2 = -0.5625$ give $-c_2/c_1 = 0.6923 < 1$, so the formal zero is at negative time: the door swings further open and then returns to rest without crossing. Test $v_0 = -0.5 > -0.625$: no crossing either.

<!-- visual:f7-4 -->

A last remark ties the cases together. Even in the overdamped regime a *single* overshoot is possible; what is impossible is a second swing. This is the sense in which an overdamped system "does not oscillate", and why a pair of independent exponentials, which can have at most one zero, can never imitate a sinusoid, which has infinitely many.

## 7.12 Which damping returns fastest?

Fix the mass and the spring and vary only $b$. As the damping increases from zero, what happens to the *rate* at which the solution dies away? The course remarks that the critical value gives the fastest return ("In engineering design this is often a desirable property"), and does not prove it. We can prove the statement about the rate of decay.

The long-time size of a solution is controlled by the real part of the root closest to the imaginary axis (the one that decays most slowly): the solution is of size about $e^{-\lambda t}$ with the **decay rate** $\lambda = -\max\operatorname{Re}(\text{roots})$. For fixed $m$ and $k$, as a function of $b$:

- underdamped ($b < b_c = 2\sqrt{mk}$): both roots have real part $-b/2m$, so $\lambda(b) = b/2m$, which increases with $b$;
- critical ($b = b_c$): $\lambda = b_c/2m = \sqrt{k/m} = \omega_0$;
- overdamped ($b > b_c$): the slow root is $r_1 = \dfrac{-b + \sqrt{b^2 - 4mk}}{2m}$, so $\lambda(b) = \dfrac{b - \sqrt{b^2 - 4mk}}{2m}$. Multiplying top and bottom by $b + \sqrt{b^2 - 4mk}$ and using $(b - \sqrt{D})(b + \sqrt{D}) = 4mk$ gives $\lambda(b) = \dfrac{2k}{b + \sqrt{b^2 - 4mk}}$, whose denominator *increases* with $b$, so $\lambda$ *decreases*.

So $\lambda$ rises until $b = b_c$ and falls afterwards: **the decay rate is largest at critical damping**, where it equals $\omega_0$. More damping is worse because the slow root creeps toward $0$: for large $b$ the equation behaves like $bx' + kx \approx 0$, whose rate is $k/b$. Less damping is worse because the damping itself is what removes the energy.

> **Worked example 7.15: the family $x'' + bx' + 4x = 0$**
>
> Take $m = 1$ and $k = 4$, so $b_c = 2\sqrt4 = 4$, and start from $x(0) = 1$, $x'(0) = 0$. Three cases (the same picture the course shows for $x'' + bx' + x = 0$ with $b = 1, 2, 3$):
>
> - $b = 2$ (under): roots $-1 \pm i\sqrt3$, $\lambda = 1$, $x = e^{-t}\bigl(\cos\sqrt3t + \tfrac1{\sqrt3}\sin\sqrt3t\bigr)$;
> - $b = 4$ (critical): double root $-2$, $\lambda = 2$, $x = (1 + 2t)e^{-2t}$ (since $c_1 = 1$ and $-2c_1 + c_2 = 0$);
> - $b = 6$ (over): roots $-3 \pm \sqrt5 = -0.764, -5.236$, $\lambda = 0.764$, $x = 1.1708e^{-0.764t} - 0.1708e^{-5.236t}$.
>
> At $t = 1, 2, 3, 4$ the three solutions are $0.1506, -0.1531, -0.0023, 0.0210$ (under); $0.4060, 0.0916, 0.0174, 0.0030$ (critical); and $0.5445, 0.2541, 0.1184, 0.0551$ (over). The underdamped solution reaches zero first but swings through it, and its value at $t = 3$ is small only because it happens to be passing through zero there: its envelope is $\tfrac{2}{\sqrt3}e^{-t}$, which decays more slowly than $(1 + 2t)e^{-2t}$. By $t = 4$ the critical solution ($0.0030$) is again much smaller than the underdamped one ($0.0210$). The underdamped curve keeps passing through zero, so at those instants it is momentarily the smaller of the two; what is true for good is that from $t \approx 0.85$ on the critical solution lies below the underdamped *envelope*, because $(1 + 2t)e^{-2t} < \tfrac{2}{\sqrt3}e^{-t}$ for all $t > 0.85$. The overdamped solution lags behind throughout.

<!-- visual:f7-5 -->

Two cautions. First, "fastest" refers to the exponential rate $\lambda$. For a particular initial condition and a particular tolerance the solution of an underdamped system with $b$ just below $b_c$ may reach the tolerance *earlier*, because it is allowed to cross zero, as the underdamped curve above does near $t = 3$; and the critical solution carries a factor $(1 + 2t)$ in front of its exponential that delays the asymptotic regime. Second, the statement is about the unforced system. With a driving force the best choice of damping depends on the driving frequency, a question for later chapters.

## 7.13 Exploring: the damped-vibrations workbench

The MIT *Damped Vibrations* applet shows the equation $mx'' + bx' + kx = 0$ with sliders for $m$, $b$, $k$, an initial-condition pad for the pair $(x(0), x'(0))$, the solution curve, the path $(x, x')$ in the phase plane, and a button that displays the roots of the characteristic polynomial. In its demonstration the lecturer notes that a small $b$ gives a solution that does not damp out as quickly, a large $b$ one that damps more quickly, and that "these things become much clearer" in terms of the roots. The first interactive below follows the same design. Use it to confirm the statements of the chapter with your own eyes.

<!-- visual:i7-1 -->

Things to try, in order:

1. Leave $m = 0.5$, $k = 0.625$ and $x(0) = 1$, $x'(0) = 0$ (the course's saloon-door values) and slide $b$ up from $0$. At $b = 0$ the roots are on the imaginary axis at $\pm i\omega_0$ with $\omega_0 = \sqrt{1.25} \approx 1.118$ and the solution is a pure sinusoid. At $b = 0.25$ you should see roots $-0.25 \pm 1.0897i$. At $b = b_c = 2\sqrt{mk} = \sqrt5/2 \approx 1.118$ the roots collide on the real axis at $-b_c/2m = -1.118$.
2. In the overdamped regime choose $b = 1.5$ and move the initial-condition point. For $x(0) = 0.25$ the solution crosses zero only if $x'(0) < -0.625$; verify it, and verify it never crosses twice.
3. Count zeros of the underdamped solution and check that they are equally spaced, by $\pi/\omega_d$.

The second interactive isolates the question of Section 7.12: fix $m = 1$ and $k = 4$ and sweep $b$, watching the pair of roots move through the complex plane and the decay rate $\lambda(b)$ climb to $2$ at $b = 4$ and fall again.

<!-- visual:i7-2 -->

## 7.14 Exercises

1. **(Concept)** For each equation state the order, whether it is linear, whether it is homogeneous, and whether its coefficients are constant. Then say for which of them the trial solution $e^{rt}$ leads to a characteristic polynomial. (a) $2x'' + 5x' + x = 0$. (b) $x'' + tx = 0$. (c) $x'' + xx' = 0$. (d) $x''' - x' = e^t$. (e) $x' + 4x = 0$.
2. **(Computation)** Solve $x'' - x' - 6x = 0$ with $x(0) = 3$ and $x'(0) = 1$. Does the solution tend to $0$ as $t \to \infty$?
3. **(Computation)** Solve $x'' + 2x' + 5x = 0$ with $x(0) = 1$ and $x'(0) = 1$. Write the answer in the form $Ae^{-t}\cos(\omega t - \varphi)$.
4. **(Computation)** Solve $9x'' + 12x' + 4x = 0$ with $x(0) = 0$ and $x'(0) = 1$. Find the time and the value of the maximum of $x$.
5. **(Concept)** (a) What is the period of every nonzero solution of $x'' + 9x = 0$? (b) A cart of mass $2$ kg is attached to a spring with $k = 50$ N/m; there is no damping. What are $\omega_0$ and the period? What happens to the period if the mass is quadrupled, and if the starting displacement is doubled? (c) Why does the answer to (a) not depend on which solution is chosen?
6. **(Computation)** A real homogeneous constant-coefficient equation has characteristic roots $-2, -2, 1 + 2i, 1 - 2i$. State its order, write the general real solution, and expand the characteristic polynomial.
7. **(Computation)** Suppose $e^{-3t}\cos 4t$ is a solution of $mx'' + bx' + kx = 0$ with $m$, $b$, $k$ real. Find all possible $b$ and $k$ in terms of $m$, give the other basic solution and the general solution, and write the equation when $m = 2$.
8. **(Proof)** Let $L[x] = mx'' + bx' + kx$ and let $q(t)$ be a given function. (a) If $L[x_p] = q$ and $L[x_h] = 0$, show that $L[x_p + x_h] = q$. (b) If $L[u] = q$ and $L[v] = q$, show that $u - v$ solves the homogeneous equation. (c) Use this to solve $x'' + x = 1$ with $x(0) = 3$, $x'(0) = -1$, starting from the obvious solution $x_p = 1$.
9. **(Proof)** (a) Differentiate the identity $L[e^{st}] = p(s)e^{st}$ with respect to the parameter $s$ (assuming derivatives in $s$ and $t$ can be exchanged) to show $L[te^{st}] = \bigl(p'(s) + tp(s)\bigr)e^{st}$. Verify this by direct substitution for $p(s) = ms^2 + bs + k$. (b) Conclude that $te^{rt}$ is a solution if and only if $p(r) = p'(r) = 0$, that is, if and only if $r$ is a double root. (c) Differentiating once more gives $L[t^2e^{st}] = \bigl(p''(s) + 2tp'(s) + t^2p(s)\bigr)e^{st}$. Use it to show that $t^2e^{2t}$ solves $x''' - 6x'' + 12x' - 8x = 0$.
10. **(Computation)** A system has $m = 4$ kg and $k = 9$ N/m. Find the critical damping constant, and for $b = 6$, $b = 12$ and $b = 15$ classify the damping, give the roots and the type of general solution.
11. **(Application)** (Adapted from the Unit 2 exam.) (a) For which $k$ is $x'' + 3x' + kx = 0$ critically damped? (b) For $k$ larger than that value, is it over- or underdamped? (c) A solution vanishes at $t = 0.5$ and then again at $t = 2$ but not between. Find $k$.
12. **(Computation)** (Adapted from Problem Set 3, Part II.) The system $\tfrac12x'' + \tfrac14x' + \tfrac58x = 0$ is underdamped. Find its roots, the pseudo-period, the spacing of successive zeros, and the ratio of successive maxima.
13. **(Application)** A mass of $0.2$ kg on a spring is released and its successive peak displacements are measured: $8.0$ mm, then $5.0$ mm exactly $0.50$ s later. Assume $mx'' + bx' + kx = 0$. Find $p$, $\omega_d$, $\omega_0$, and then $b$ and $k$.
14. **(Proof)** (Adapted from the recitation on overdamping.) Consider $x'' + 5x' + 6x = 0$ with $x(0) = 1$. (a) Show that the system is overdamped and find the initial velocities $v_0$ for which the solution crosses $x = 0$ at some $t > 0$. (b) For $v_0 = -4$ find the crossing time. (c) Prove that no nonzero solution of $x'' + 5x' + 6x = 0$, whatever its initial conditions, has two zeros.
15. **(Computation)** For $m = 1$ and $k = 4$, compute the decay rate $\lambda(b)$ for $b = 2, 3, 4, 5, 6, 8$. Explain why $b = 2$ and $b = 5$ give the same rate and why neither is as good as $b = 4$.
16. **(Computation)** Solve $x'''' - 5x'' + 4x = 0$ with $x(0) = x'(0) = x''(0) = 0$ and $x'''(0) = 6$.
17. **(Application)** (Adapted from Problem Set 3, Part I.) For $y'' + 4y' + cy = 0$ with $c$ a real constant, find which values of $c$ give two different real roots, a repeated root and complex roots; for two real roots, which values give two negative roots or roots of opposite sign; and for which $c$ every solution tends to $0$.
18. **(Application)** *Beyond the course.* One wheel of a car is modelled as a mass $m = 250$ kg on a spring of stiffness $k = 16\,000$ N/m with a shock absorber of damping $b$. (a) Find $\omega_0$ and the critical $b$. (b) For $b = 1600$ kg/s, find $p$, $\omega_d$ and the ratio of successive peaks. (c) What $b$ makes each peak exactly one tenth of the previous one?
19. **(Computation)** (Adapted from Practice Problems 10.) (a) For $x'' + 4x' + 4x = 0$, find the *normalized pair* $X_1$, $X_2$ with $X_1(0) = 1$, $X_1'(0) = 0$ and $X_2(0) = 0$, $X_2'(0) = 1$. (b) Use it to write down, with no equations to solve, the solution with $x(0) = -1$ and $x'(0) = 4$.
20. **(Concept)** True or false, with a reason or counterexample. (a) Every solution of an underdamped oscillator is a periodic function. (b) A critically damped solution can cross $x = 0$ at most once. (c) Increasing $b$ always makes every solution settle sooner. (d) If $b > 0$ the pseudo-frequency $\omega_d$ is smaller than the natural frequency $\omega_0$. (e) If the characteristic roots of a real equation are $-1, -1, -1$, then $t^2e^{-t}$ is a solution.

### Solutions

> **Solution 7.1**
>
> (a) Order 2, linear, homogeneous, constant coefficients. (b) Order 2, linear, homogeneous, but the coefficient of $x$ is $t$, so the coefficients are not constant. (c) Order 2, not linear: the term $xx'$ multiplies the unknown by its derivative (there is no input term, but "linear homogeneous" does not apply). (d) Order 3, linear, inhomogeneous (the right side is $e^t$), constant coefficients. (e) Order 1, linear, homogeneous, constant coefficients. The characteristic polynomial method applies to the homogeneous, constant-coefficient, linear equations (a) and (e): $2s^2 + 5s + 1$ and $s + 4$. It does not apply to (b), (c) or (d) as they stand (for (d) the method applies to the homogeneous part $x''' - x' = 0$, but not to the equation with $e^t$ on the right).

> **Solution 7.2**
>
> $p(s) = s^2 - s - 6 = (s - 3)(s + 2)$, so $r_1 = 3$ and $r_2 = -2$, and $x = c_1e^{3t} + c_2e^{-2t}$. From (7.2) with $r_1 - r_2 = 5$: $c_1 = (1 - (-2)(3))/5 = 7/5$ and $c_2 = (3 \cdot 3 - 1)/5 = 8/5$. So $x(t) = \tfrac15\bigl(7e^{3t} + 8e^{-2t}\bigr)$. Check: $x(0) = 15/5 = 3$ ✓ and $x'(0) = (21 - 16)/5 = 1$ ✓. The solution does not tend to $0$: the coefficient $7/5$ of $e^{3t}$ is nonzero, so $x \to +\infty$.

> **Solution 7.3**
>
> $p(s) = s^2 + 2s + 5$ has roots $(-2 \pm \sqrt{4 - 20})/2 = -1 \pm 2i$. So $x = e^{-t}(c_1\cos 2t + c_2\sin 2t)$. $x(0) = c_1 = 1$. $x' = e^{-t}\bigl[-(c_1\cos 2t + c_2\sin 2t) + (-2c_1\sin 2t + 2c_2\cos 2t)\bigr]$, so $x'(0) = -c_1 + 2c_2 = 1$ gives $c_2 = 1$. Therefore $x = e^{-t}(\cos 2t + \sin 2t)$. The point $(c_1, c_2) = (1, 1)$ has $A = \sqrt2$ and $\varphi = \pi/4$, so $x = \sqrt2\,e^{-t}\cos(2t - \pi/4)$. Check at $t = 0$: $\sqrt2\cos(-\pi/4) = \sqrt2 \cdot \tfrac{\sqrt2}{2} = 1$ ✓.

> **Solution 7.4**
>
> Divide by 9: $x'' + \tfrac43x' + \tfrac49x = 0$, or factor $p(s) = 9s^2 + 12s + 4 = (3s + 2)^2$. The root is $r = -2/3$ (double). So $x = (c_1 + c_2t)e^{-2t/3}$ with $c_1 = x(0) = 0$. Then $x = c_2te^{-2t/3}$ and $x'(0) = c_2 = 1$, so $x = te^{-2t/3}$. Its derivative is $x' = \bigl(1 - \tfrac23t\bigr)e^{-2t/3}$, zero at $t = 3/2$. There $x = \tfrac32e^{-1} \approx 0.5518$. For $t < 3/2$, $x' > 0$ and for $t > 3/2$, $x' < 0$, so this is the maximum.

> **Solution 7.5**
>
> (a) Here $m = 1$ and $k = 9$, so $\omega_0 = 3$, and every nonzero solution $c_1\cos 3t + c_2\sin 3t = A\cos(3t - \varphi)$ has period $2\pi/3 \approx 2.094$. (b) $\omega_0 = \sqrt{50/2} = 5$ rad/s and the period is $2\pi/5 \approx 1.2566$ s. With $m = 8$ kg, $\omega_0 = \sqrt{50/8} = 2.5$ and the period is $2\pi/2.5 \approx 2.513$ s, twice as long, because $\omega_0$ is proportional to $1/\sqrt m$. Doubling the starting displacement doubles the amplitude $A$ but leaves $\omega_0$ and the period unchanged. (c) The solutions all have the form $A\cos(\omega_0t - \varphi)$ with the same $\omega_0$, which is determined by the equation alone: the constants $c_1$ and $c_2$, i.e. $A$ and $\varphi$, change the size and the shift but not the frequency. The zero solution is excluded because it has no period in the useful sense (every number is a period).

> **Solution 7.6**
>
> There are four roots, so the order is 4. The root $-2$ has multiplicity 2: $e^{-2t}$, $te^{-2t}$. The pair $1 \pm 2i$ ($a = 1$, $b = 2$) gives $e^t\cos 2t$, $e^t\sin 2t$. So $x = (c_1 + c_2t)e^{-2t} + e^t(c_3\cos 2t + c_4\sin 2t)$. The characteristic polynomial is $(s + 2)^2\bigl[(s - 1)^2 + 4\bigr] = (s^2 + 4s + 4)(s^2 - 2s + 5)$. Multiplying: $s^4 - 2s^3 + 5s^2 + 4s^3 - 8s^2 + 20s + 4s^2 - 8s + 20 = s^4 + 2s^3 + s^2 + 12s + 20$. So the equation is $x'''' + 2x''' + x'' + 12x' + 20x = 0$ (up to a nonzero constant factor).

> **Solution 7.7**
>
> $e^{-3t}\cos 4t = \operatorname{Re}e^{(-3 + 4i)t}$. By the argument of Section 7.8 ("Building an equation from its roots"), the real coefficients force $p(-3 + 4i) = 0$, so the roots of $p(s) = ms^2 + bs + k$ include $-3 + 4i$ and its conjugate $-3 - 4i$. (Directly: substituting $x = e^{-3t}\cos 4t$ gives $e^{-3t}\bigl[(-7m - 3b + k)\cos 4t + (24m - 4b)\sin 4t\bigr]$, using the derivatives computed below, and this vanishes for all $t$ only if $b = 6m$ and $k = 7m + 3b = 25m$.) A quadratic has no other roots, so $p(s) = m\bigl[(s + 3)^2 + 16\bigr] = m(s^2 + 6s + 25)$. Hence $b = 6m$ and $k = 25m$, for any $m \ne 0$. The other basic solution is $e^{-3t}\sin 4t$ and the general solution is $e^{-3t}(c_1\cos 4t + c_2\sin 4t)$. For $m = 2$: $2x'' + 12x' + 50x = 0$. Check by substituting $x = e^{-3t}\cos 4t$ into $x'' + 6x' + 25x$: $x' = e^{-3t}(-3\cos 4t - 4\sin 4t)$ and $x'' = e^{-3t}(9\cos 4t + 12\sin 4t + 12\sin 4t - 16\cos 4t) = e^{-3t}(-7\cos 4t + 24\sin 4t)$, so the combination is $e^{-3t}\bigl[(-7 - 18 + 25)\cos 4t + (24 - 24)\sin 4t\bigr] = 0$ ✓.

> **Solution 7.8**
>
> (a) $L[x_p + x_h] = L[x_p] + L[x_h] = q + 0 = q$, by linearity. (b) $L[u - v] = L[u] - L[v] = q - q = 0$. (c) $x_p = 1$ solves $x'' + x = 1$ (since $0 + 1 = 1$). By (b), any other solution $u$ satisfies $u - 1$ solving $x'' + x = 0$, whose general solution is $c_1\cos t + c_2\sin t$ (roots $\pm i$). So $u = 1 + c_1\cos t + c_2\sin t$. Then $u(0) = 1 + c_1 = 3$ gives $c_1 = 2$, and $u'(0) = c_2 = -1$. So $x = 1 + 2\cos t - \sin t$. Check: $x'' + x = (-2\cos t + \sin t) + 1 + 2\cos t - \sin t = 1$ ✓. Note that the characteristic-polynomial method does not find $x_p$: the roots $\pm i$ give only homogeneous solutions, and $x_p = 1$ was found by inspection (see the Warning in Section 7.4); the structure (particular solution plus homogeneous solution) comes from linearity alone.

> **Solution 7.9**
>
> (a) $L[e^{st}] = (ms^2 + bs + k)e^{st} = p(s)e^{st}$. Differentiate both sides with respect to $s$. On the left, interchanging derivatives, $\partial_sL[e^{st}] = L[\partial_se^{st}] = L[te^{st}]$. On the right, the product rule gives $p'(s)e^{st} + p(s)te^{st}$. So $L[te^{st}] = (p'(s) + tp(s))e^{st}$. Direct check: $x = te^{st}$ has $x' = (1 + st)e^{st}$ and $x'' = (2s + s^2t)e^{st}$, so $L[x] = \bigl[m(2s + s^2t) + b(1 + st) + kt\bigr]e^{st} = \bigl[(ms^2 + bs + k)t + (2ms + b)\bigr]e^{st}$, and $p'(s) = 2ms + b$ ✓. (b) At $s = r$ we get $L[te^{rt}] = \bigl(p'(r) + tp(r)\bigr)e^{rt}$, which is zero for all $t$ iff $p'(r) = 0$ and $p(r) = 0$ (look at $t = 0$ to get $p'(r) = 0$, then at $t = 1$ to get $p(r) = 0$). A polynomial has $p(r) = p'(r) = 0$ exactly when $r$ is a repeated root. (c) With $p(s) = (s - 2)^3 = s^3 - 6s^2 + 12s - 8$ we have $p(2) = 0$, $p'(s) = 3(s - 2)^2$ so $p'(2) = 0$, and $p''(s) = 6(s - 2)$ so $p''(2) = 0$. Then $L[t^2e^{2t}] = \bigl(0 + 2t \cdot 0 + t^2 \cdot 0\bigr)e^{2t} = 0$ ✓. The same argument shows that a root of multiplicity $j$ gives the solutions $e^{rt}, te^{rt}, \ldots, t^{j-1}e^{rt}$. (This identity is not in the course; it is an alternative to the course's reduction of order.)

> **Solution 7.10**
>
> $b_c^2 = 4mk = 4 \cdot 4 \cdot 9 = 144$, so $b_c = 12$ kg/s. For $b = 6$: $36 < 144$, underdamped; $\sqrt{b^2 - 4mk} = \sqrt{-108} = i\,6\sqrt3$, roots $(-6 \pm 6\sqrt3\,i)/8 = -\tfrac34 \pm \tfrac{3\sqrt3}{4}i \approx -0.75 \pm 1.299i$, and $x = e^{-3t/4}(c_1\cos 1.299t + c_2\sin 1.299t)$. For $b = 12$: critical, double root $-12/8 = -1.5$, $x = (c_1 + c_2t)e^{-1.5t}$. For $b = 15$: $225 > 144$, overdamped, roots $(-15 \pm 9)/8 = -0.75$ and $-3$, and $x = c_1e^{-0.75t} + c_2e^{-3t}$.

> **Solution 7.11**
>
> (a) $p(s) = s^2 + 3s + k = (s + \tfrac32)^2 + k - \tfrac94$, which has a repeated root exactly when $k = 9/4$. (b) For $k > 9/4$, $k - \tfrac94 > 0$ and the roots $-\tfrac32 \pm i\sqrt{k - 9/4}$ are not real: underdamped. (This uses only the sign, not part (a).) (c) Two zeros with none between them: oscillation, so underdamped, and consecutive zeros are $\pi/\omega_d$ apart. So $\pi/\omega_d = 2 - 0.5 = 1.5$ and $\omega_d = 2\pi/3$. Since $\omega_d^2 = k - 9/4$: $k = \tfrac94 + \tfrac{4\pi^2}{9} \approx 2.25 + 4.3865 = 6.6365$.

> **Solution 7.12**
>
> Multiply by 2: $x'' + \tfrac12x' + \tfrac54x = 0$. Roots: $\dfrac{-\tfrac12 \pm \sqrt{\tfrac14 - 5}}{2} = -\tfrac14 \pm \tfrac{i}{2}\sqrt{\tfrac{19}{4}} = -\tfrac14 \pm \tfrac{\sqrt{19}}{4}i \approx -0.25 \pm 1.0897i$. So $p = 1/4$ and $\omega_d = \sqrt{19}/4$. The pseudo-period is $T_d = 2\pi/\omega_d = 8\pi/\sqrt{19} \approx 5.7658$. Successive zeros are $T_d/2 = 4\pi/\sqrt{19} \approx 2.8829$ apart. The ratio of successive maxima is $e^{-pT_d} = e^{-1.4415} \approx 0.2366$. (The course's problem reports measured zero spacings $2.93$ and $2.83$ read off the applet cross-hairs, consistent with $2.883$.)

> **Solution 7.13**
>
> Successive peaks are one pseudo-period apart, so $T_d = 0.50$ s and $\omega_d = 2\pi/0.5 = 4\pi \approx 12.566$ rad/s. The peak ratio $5.0/8.0 = e^{-pT_d}$ gives $p = \ln(8/5)/0.5 = 2\ln 1.6 \approx 0.9400$ s$^{-1}$. Then $\omega_0^2 = \omega_d^2 + p^2 = 157.91 + 0.88 = 158.80$, so $\omega_0 \approx 12.601$ rad/s. With $m = 0.2$ kg: $b = 2mp = 0.4 \cdot 0.9400 \approx 0.376$ kg/s and $k = m\omega_0^2 \approx 31.76$ N/m. Check: $b^2 - 4mk = 0.1414 - 25.4 < 0$, underdamped as assumed. The damped frequency is $99.7$ per cent of the natural one, so the damping barely changes the frequency, only the amplitude.

> **Solution 7.14**
>
> (a) $b^2 - 4mk = 25 - 24 = 1 > 0$: overdamped, with roots $(-5 \pm 1)/2$, that is $r_1 = -2$, $r_2 = -3$. By Section 7.11, for $x_0 = 1 > 0$ there is a crossing at some $t > 0$ iff $v_0 < r_2x_0 = -3$. (Direct check: $c_1 = (v_0 + 3)/1 = v_0 + 3$ and $c_2 = (-2 - v_0)$, so $-c_2/c_1 = (v_0 + 2)/(v_0 + 3)$; this exceeds $1$ iff $v_0 + 3 < 0$.) (b) $v_0 = -4$: $c_1 = -1$, $c_2 = 2$, $x = -e^{-2t} + 2e^{-3t}$. It vanishes where $e^{t} = -c_2/c_1 = 2$, so $t = \ln 2 \approx 0.6931$. Check: $-e^{-2\ln 2} + 2e^{-3\ln 2} = -\tfrac14 + \tfrac28 = 0$ ✓. (c) A nonzero solution $c_1e^{-2t} + c_2e^{-3t}$ is zero iff $e^{t} = -c_2/c_1$ (when $c_1c_2 \ne 0$); the left side is strictly increasing in $t$, so there is at most one solution $t$ (if one of $c_1$, $c_2$ is zero there is no zero at all). So no solution of this equation has two zeros.

> **Solution 7.15**
>
> $m = 1$, $k = 4$, $b_c = 4$. $b = 2$: roots $-1 \pm i\sqrt3$, $\lambda = 1$. $b = 3$: $9 < 16$, roots $-1.5 \pm i\sqrt{7}/2$, $\lambda = 1.5$. $b = 4$: root $-2$, $\lambda = 2$. $b = 5$: $25 > 16$, roots $(-5 \pm 3)/2 = -1, -4$, so the slow root is $-1$ and $\lambda = 1$. $b = 6$: roots $-3 \pm \sqrt5$, $\lambda = 3 - \sqrt5 \approx 0.764$. $b = 8$: roots $-4 \pm \sqrt{12}$, $\lambda = 4 - 2\sqrt3 \approx 0.536$. For $b = 2$ the rate is limited because too little energy is removed per cycle (the real part $-b/2$ is small); for $b = 5$ it is limited because the friction is so heavy that the slow root, $-1$, creeps toward $0$. Both give $\lambda = 1$, but at $b = 4$ the two roots come together at $-2$ and the rate is $2$, the maximum. The formula $\lambda = 2k/(b + \sqrt{b^2 - 4mk})$ gives $8/(5 + 3) = 1$ for $b = 5$ ✓.

> **Solution 7.16**
>
> $p(s) = s^4 - 5s^2 + 4 = (s^2 - 1)(s^2 - 4)$, roots $\pm1$, $\pm2$. So $x = c_1e^{t} + c_2e^{-t} + c_3e^{2t} + c_4e^{-2t}$. The derivatives at $0$ give $c_1 + c_2 + c_3 + c_4 = 0$, $c_1 - c_2 + 2c_3 - 2c_4 = 0$, $c_1 + c_2 + 4c_3 + 4c_4 = 0$, $c_1 - c_2 + 8c_3 - 8c_4 = 6$. Subtracting the first from the third: $3(c_3 + c_4) = 0$, so $c_4 = -c_3$ and then $c_2 = -c_1$. The second becomes $2c_1 + 4c_3 = 0$, $c_1 = -2c_3$, and the fourth becomes $2c_1 + 16c_3 = 6$, so $12c_3 = 6$: $c_3 = \tfrac12$, $c_1 = -1$, $c_2 = 1$, $c_4 = -\tfrac12$. So $x = -e^t + e^{-t} + \tfrac12e^{2t} - \tfrac12e^{-2t} = \sinh 2t - 2\sinh t$. Check: $x''' = 8\cosh 2t - 2\cosh t$, so $x'''(0) = 6$ ✓ and $x(0) = x'(0) = x''(0) = 0$ ✓ ($x(0) = 0$; $x'(0) = 2 - 2 = 0$; $x''(0) = 4\sinh 0 - 2\sinh 0 = 0$).

> **Solution 7.17**
>
> $r^2 + 4r + c = 0$ has roots $-2 \pm \sqrt{4 - c}$. Two different real roots when $c < 4$; a repeated root $-2$ when $c = 4$; complex roots $-2 \pm i\sqrt{c - 4}$ when $c > 4$. For $c < 4$ the roots are $-2 \pm \sqrt{4 - c}$: the larger one is negative iff $\sqrt{4 - c} < 2$, i.e. $4 - c < 4$, i.e. $c > 0$. So for $0 < c < 4$ both roots are negative; for $c < 0$ the roots have opposite signs (one is positive); at $c = 0$ the roots are $0$ and $-4$. Every solution tends to $0$ exactly when all roots have negative real part, which holds for $c > 0$ (negative real roots for $0 < c < 4$, root $-2$ for $c = 4$, real part $-2$ for $c > 4$). At $c = 0$ the solution $c_1 + c_2e^{-4t}$ stays bounded but does not tend to $0$ unless $c_1 = 0$. For $c < 0$ most solutions blow up. The $c$-axis: opposite signs on $(-\infty, 0)$; roots $0$ and $-4$ at $0$; two negative real roots on $(0, 4)$; repeated root $-2$ at $4$; complex roots with real part $-2$ on $(4, \infty)$.

> **Solution 7.18**
>
> (a) $\omega_0 = \sqrt{16000/250} = \sqrt{64} = 8$ rad/s, and $b_c = 2\sqrt{mk} = 2\sqrt{250 \cdot 16000} = 2 \cdot 2000 = 4000$ kg/s. (b) $p = b/2m = 1600/500 = 3.2$ s$^{-1}$; $\omega_d = \sqrt{64 - 10.24} = \sqrt{53.76} \approx 7.332$ rad/s; the peak ratio is $e^{-2\pi p/\omega_d} = e^{-2\pi \cdot 3.2/7.332} = e^{-2.742} \approx 0.0644$: each peak is about $6.4$ per cent of the last. (c) Set $e^{-2\pi p/\omega_d} = 0.1$, so $p/\omega_d = \ln 10/(2\pi) \approx 0.3665$. With $\omega_0^2 = \omega_d^2 + p^2 = \omega_d^2(1 + 0.3665^2)$ we find $\omega_d = 8/\sqrt{1.1343} \approx 7.511$, $p \approx 2.753$, $b = 2mp \approx 1376$ kg/s. All numbers illustrative.

> **Solution 7.19**
>
> (a) The characteristic polynomial is $(s + 2)^2$, so $a = 2$ and the general solution is $(c_1 + c_2t)e^{-2t}$. For $X_1$: $c_1 = 1$ and $x'(0) = -2c_1 + c_2 = 0$ gives $c_2 = 2$, $X_1 = (1 + 2t)e^{-2t}$. For $X_2$: $c_1 = 0$ and $c_2 = 1$, $X_2 = te^{-2t}$. Check: $X_1' = 2e^{-2t} - 2(1 + 2t)e^{-2t} = -4te^{-2t}$, so $X_1'(0) = 0$ ✓; $X_2' = (1 - 2t)e^{-2t}$, so $X_2'(0) = 1$ ✓. (b) The solution with $x(0) = x_0$ and $x'(0) = v_0$ is $x_0X_1 + v_0X_2$, because it satisfies the equation (superposition) and has $x(0) = x_0 \cdot 1 + v_0 \cdot 0$ and $x'(0) = x_0 \cdot 0 + v_0 \cdot 1$, and the solution is unique. With $x_0 = -1$, $v_0 = 4$: $x = -(1 + 2t)e^{-2t} + 4te^{-2t} = (-1 + 2t)e^{-2t}$. Check: $x(0) = -1$ ✓, $x' = 2e^{-2t} - 2(-1 + 2t)e^{-2t}$, so $x'(0) = 2 + 2 = 4$ ✓.

> **Solution 7.20**
>
> (a) False. An underdamped oscillator has $b > 0$, so $p > 0$, and a nonzero solution $Ae^{-pt}\cos(\omega_dt - \varphi)$ has strictly decreasing amplitude, so it does not repeat; the only periodic solution is the zero solution. (If $b = 0$ were admitted, every solution would be periodic; that is why the undamped case is excluded from "underdamped". The nearly periodic behaviour is why one says pseudo-period.) (b) True: $(c_1 + c_2t)e^{-pt}$ vanishes only where $c_1 + c_2t = 0$, which has at most one solution $t = -c_1/c_2$ (unless $c_1 = c_2 = 0$). (c) False. For fixed $m$ and $k$ the decay rate $\lambda(b)$ is maximal at $b = b_c$ and decreases for $b > b_c$ (Section 7.12): $b = 8$ is much slower than $b = 4$ in Exercise 15. (d) True: $\omega_d = \sqrt{\omega_0^2 - p^2}$ with $p = b/2m > 0$. (e) True. A triple root $r$ gives $e^{rt}$, $te^{rt}$, $t^2e^{rt}$ (Section 7.8; Exercise 9 for the proof).

## 7.15 Summary

The damped oscillator $mx'' + bx' + kx = 0$ comes from Newton's law with a Hooke spring force $-kx$ and a linear dashpot force $-bx'$. Because it is linear and homogeneous, superposition holds, and because it is of second order, two independent solutions make up the general solution, with the two constants fixed by $x(0)$ and $x'(0)$. The single idea for finding solutions is to try $e^{rt}$: this works exactly when $r$ is a root of the characteristic polynomial $p(s) = ms^2 + bs + k$. What the roots look like decides the behaviour of the system.

- Different real roots $r_1, r_2$: $x = c_1e^{r_1t} + c_2e^{r_2t}$, with $c_1 = (v_0 - r_2x_0)/(r_1 - r_2)$ and $c_2 = (r_1x_0 - v_0)/(r_1 - r_2)$.
- Complex roots $a \pm ib$: $x = e^{at}(c_1\cos bt + c_2\sin bt) = Ae^{at}\cos(bt - \varphi)$. The real part of the root is the exponential rate; the imaginary part is the angular frequency. The reason is the real solution theorem: the real and imaginary parts of a complex solution of a real equation are solutions.
- Repeated root $r$: $x = (c_1 + c_2t)e^{rt}$. In general a root of multiplicity $j$ contributes $e^{rt}, \ldots, t^{j-1}e^{rt}$, and the order of the equation is the number of roots counted with multiplicity.
- $\omega_0 = \sqrt{k/m}$ is the natural frequency and the undamped system has period $2\pi/\omega_0$, independent of amplitude. With $p = b/2m$ the roots are $-p \pm \sqrt{p^2 - \omega_0^2}$.
- Underdamped ($b^2 < 4mk$): decaying oscillation $Ae^{-pt}\cos(\omega_dt - \varphi)$, $\omega_d = \sqrt{\omega_0^2 - p^2}$. Zeros are exactly $\pi/\omega_d$ apart; successive maxima are $2\pi/\omega_d$ apart and shrink by the factor $e^{-2\pi p/\omega_d}$.
- Overdamped ($b^2 > 4mk$): two negative real roots, no oscillation, at most one crossing of $x = 0$; the slower root controls the long-term rate.
- Critically damped ($b^2 = 4mk$): double root $-b/2m$, no oscillation, at most one crossing; for fixed $m$ and $k$ the exponential decay rate is largest at this value of $b$.

What the chapter does not do: the method is for homogeneous constant-coefficient linear equations; an external force $F_{\text{ext}}(t)$ and what it does to $mx'' + bx' + kx$ is the subject of the next chapters.

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ . Materials used, from Unit II (Second Order Constant Coefficient Linear Equations), Sessions 12 and 13:

- Lectures (the 18.03 lecture transcripts labelled 2006 in the course corpus): Lecture 9 (the second-order constant coefficient equation, the spring-mass-dashpot model, the exponential trial solution, the critically damped case and the second solution $te^{-at}$ by reduction of order), Lecture 10 (the equation $y'' + 2py' + \omega_0^2y = 0$, undamped and damped cases, pseudo-period and zeros), Lecture 11 (linear operators, superposition, independence, normalized solutions, the existence and uniqueness theorem).
- Session 12 course notes: Introduction; Second Order Physical Systems; Linear Differential Equations; The Characteristic Polynomial; Modes and Roots (real, complex and repeated roots, the real solution theorem, Example 7 on roots with multiplicity); the quiz "Period of the Simple Harmonic Oscillator"; the Session 12 problem-solving videos on real roots and on any roots.
- Session 13 course notes: Introduction; Damped Harmonic Oscillators; Under, Over and Critical Damping (the three cases, the family $x'' + bx' + x = 0$); the Mathlet demonstration video of the Damped Vibrations applet; the Session 13 problem-solving video on damped oscillators (overdamped solutions cross equilibrium at most once).
- Practice Problems 9 and 10 with solutions (adapted for Exercises 5, 7, 12, 19), Problem Set 3 Parts I and II with solutions (the saloon-door problem, Problem 16; adapted for Exercises 12, 14, 17), and the Unit 2 exam, Questions 1 and 3(b) with solutions (adapted for Exercises 11, 16; Worked example 7.9). Exercise 16 is modelled on the fourth-order problem of Problem Set 3, Part I, and Worked example 7.9 on Question 3(b) of the exam. All solutions are the author's own. Numbers are original except the course's saloon-door values $m = 0.5$, $b = 1.5$, $k = 0.625$ (Worked example 7.14, Exercise 12 with $b = 0.25$) and the equations $x'' + 4x = 0$ (quiz) and $x'' + 4x' + 4x = 0$ (Exercise 19), which the course also uses.

Beyond the course (author-created, not from the course): the Wronskian remark and Theorem 7.3's proof by the determinant (supplementary to the lecture's normalized-solutions argument), the differentiation-in-$s$ identity of Exercise 9, the decay-rate argument of Section 7.12 (the course states the critical-damping optimality without proof), the logarithmic decrement name, Exercises 13 and 18 (measurement and car-suspension numbers), and the specifications of the two interactives. Supplementary: the course web pages for Sessions 12 and 13 list the same readings.
