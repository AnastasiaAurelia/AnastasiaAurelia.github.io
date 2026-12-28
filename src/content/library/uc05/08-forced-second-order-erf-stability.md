## 8.1 A pushed oscillator

A washing machine stands on four rubber feet. When the drum spins unevenly, the machine does not stay still: it shakes at exactly the rhythm of the drum, and the shaking is mild at some spin speeds and violent at others. A building in an earthquake, a bridge under marching feet, a loudspeaker cone driven by an amplifier and a radio circuit tuned by a capacitor are the same story. Something *outside* the system pushes it rhythmically, and we want to know how the system answers.

Chapter 7 studied the free motion of a mass on a spring with a dashpot, $mx'' + bx' + kx = 0$. It said what the system does when it is released and left alone. Now we put the outside push back. With an external force $F_{\text{ext}}(t)$ the equation is

$$
mx'' + bx' + kx = F_{\text{ext}}(t) , \tag{8.1}
$$

and the associated homogeneous equation, the one with the push removed, is

$$
mx'' + bx' + kx = 0 . \tag{8.2}
$$

Three questions organise the chapter.

1. **How do we find one solution of (8.1)?** If the push is an exponential $Be^{at}$ or a sinusoid $B\cos\omega t$, there is a formula, the *exponential response formula*. It is an algebra problem in disguise: divide by a polynomial.
2. **How is that one solution related to all the others?** Superposition says that every solution is the one you found plus a solution of (8.2). That is the reason for Chapter 7.
3. **What does the system do in the long run?** If the free motion dies away (the system is *stable*), the long-run behaviour is one particular sinusoid, the same whatever the starting position and velocity. The amplitude and the timing of that sinusoid, relative to the push, are the *gain* and the *phase lag*. They are the numbers an engineer wants.

The chapter follows Sessions 14 and 15 of MIT 18.03SC, together with the lectures that introduce the same ideas (Lectures 12 and 13 of the 2006 series in the course materials). It also uses what you built in Chapters 4, 5 and 7: complex exponentials and complex replacement, the first-order version of the gain and phase lag, and the characteristic polynomial $p(s) = ms^2 + bs + k$ with its roots.

## 8.2 Superposition for forced equations

### The real problem

Equation (8.1) has infinitely many solutions, and we need a way to describe them all without finding them one at a time. Linearity is what makes this possible. Chapter 7 used it for the homogeneous equation. This section states the three forms of the principle that the course uses, proves them, and draws the consequence for (8.1).

### Superposition I: homogeneous equations

> **Theorem 8.1 (superposition I).** If $x_1$ and $x_2$ are solutions of a homogeneous linear equation, then so is $c_1x_1 + c_2x_2$ for every pair of constants $c_1$ and $c_2$.

The proof is one line, because differentiation is linear: for an equation $L[x] = 0$ with $L[x] = a_2(t)x'' + a_1(t)x' + a_0(t)x$ we have $L[c_1x_1 + c_2x_2] = c_1L[x_1] + c_2L[x_2] = 0$. Notice that the coefficients $a_j(t)$ may depend on $t$. For example, $t^2y'' + ty' - 9y = 0$ is homogeneous and linear. By substitution $y_1 = t^3$ gives $6t^3 + 3t^3 - 9t^3 = 0$, and $y_2 = t^{-3}$ gives $12t^{-3} - 3t^{-3} - 9t^{-3} = 0$, so $c_1t^3 + c_2t^{-3}$ is a solution for all constants (on $t > 0$, say, where $t^{-3}$ is defined). What superposition does *not* do is turn two dependent solutions into a two-parameter family: from $y_1 = t^3$ and $y_2 = 3t^3$ you only get $(c_1 + 3c_2)t^3$, one parameter, not two. (The course makes the same remark with a different example.) For the constant-coefficient equations $mx'' + bx' + kx = 0$ of this chapter, two solutions, neither a multiple of the other, give the general solution (Chapter 7, Theorem 7.3).

### Superposition II: forced equals particular plus homogeneous

> **Theorem 8.2 (superposition II).** Let $x_p$ be any one solution of (8.1), called a **particular solution**. If $x_h$ is any solution of (8.2), then $x_p + x_h$ is again a solution of (8.1). Conversely, every solution of (8.1) can be written in this way. Consequently, if $x_h = c_1x_1 + c_2x_2$ is the general solution of (8.2), then $x = x_p + c_1x_1 + c_2x_2$ is the general solution of (8.1).

*Proof.* Substitute $x = x_p + x_h$ and use the linearity of differentiation:

$$
\begin{aligned}
m(x_p + x_h)'' + b(x_p + x_h)' + k(x_p + x_h) &= \bigl(mx_p'' + bx_p' + kx_p\bigr) + \bigl(mx_h'' + bx_h' + kx_h\bigr)\\
&= F_{\text{ext}} + 0 = F_{\text{ext}} .
\end{aligned}
$$

For the converse, let $x$ be any solution of (8.1). Then $y = x - x_p$ satisfies $my'' + by' + ky = F_{\text{ext}} - F_{\text{ext}} = 0$, so $y$ solves (8.2), and $x = x_p + y$. ∎

The proof never used the number 2 or the constancy of $m$, $b$, $k$, so it works for linear equations of every order and with variable coefficients. The consequence is a recipe: two independent parts, then one step that joins them.

1. Solve the homogeneous equation by the characteristic polynomial (Chapter 7). This gives two parameters $c_1$, $c_2$.
2. Find *any single* particular solution $x_p$, with no free parameters.
3. Add them, then use the initial conditions $x(0)$ and $x'(0)$ to fix $c_1$ and $c_2$.

The course asks you to make sure you understand why the homogeneous part carries the parameters and the particular part does not. The particular solution is one specific function; the freedom in the answer is exactly the freedom of the homogeneous equation. Two different particular solutions differ by a solution of (8.2) (the converse above), so it does not matter which one you find.

> **Worked example 8.1: the method of optimism, and the full solution**
>
> Solve $x'' + 5x' + 6x = 12e^{t}$ with $x(0) = 2$, $x'(0) = 0$.
>
> *Particular solution by guessing.* The right side is an exponential, and differentiating an exponential gives a multiple of itself, so guess $x = Ae^{t}$ (the course calls this "the method of optimism"). Then $x' = Ae^t$ and $x'' = Ae^t$, so $x'' + 5x' + 6x = (1 + 5 + 6)Ae^t = 12Ae^t$. This equals $12e^t$ when $A = 1$. So $x_p = e^t$.
>
> *Homogeneous part.* The characteristic polynomial $s^2 + 5s + 6 = (s + 2)(s + 3)$ has roots $-2$ and $-3$, so $x_h = c_1e^{-2t} + c_2e^{-3t}$.
>
> *General solution.* $x = e^t + c_1e^{-2t} + c_2e^{-3t}$.
>
> *Initial conditions.* $x(0) = 1 + c_1 + c_2 = 2$ gives $c_1 + c_2 = 1$. Since $x'(t) = e^t - 2c_1e^{-2t} - 3c_2e^{-3t}$, the condition $x'(0) = 1 - 2c_1 - 3c_2 = 0$ gives $2c_1 + 3c_2 = 1$. Subtract twice the first equation from the second: $c_2 = -1$, hence $c_1 = 2$.
>
> The solution is $x = e^t + 2e^{-2t} - e^{-3t}$. Check: $x(0) = 1 + 2 - 1 = 2$ ✓ and $x'(0) = 1 - 4 + 3 = 0$ ✓.

A warning about the order of the steps: the constants $c_1$, $c_2$ must be fixed *after* adding $x_p$. If you apply the initial conditions to $x_h$ alone, you are solving a different problem. The particular solution contributes its own value $x_p(0) = 1$ and its own slope $x_p'(0) = 1$ to the initial data, so the homogeneous part has to supply the *difference*: $x_h(0) = 2 - 1 = 1$ and $x_h'(0) = 0 - 1 = -1$, which is exactly what $c_1 + c_2 = 1$ and $-2c_1 - 3c_2 = -1$ say.

### Superposition III: sums of inputs

> **Theorem 8.3 (superposition III).** If $x_1$ solves $mx'' + bx' + kx = F_1(t)$ and $x_2$ solves the same equation with $F_2(t)$ on the right, then $c_1x_1 + c_2x_2$ solves it with $c_1F_1 + c_2F_2$ on the right.

This is the same one-line proof, now for inhomogeneous equations: the left side is linear, so it turns a combination of solutions into the same combination of right sides. The course states the first-order case: a solution of $y' + 4y = \sin 3t$ plus a solution of $y' + 4y = 2$ is a solution of $y' + 4y = \sin 3t + 2$. This version is how we will handle inputs that are sums of exponentials and sinusoids: solve for each piece, then add. It is also the first step towards periodic inputs that are *infinite* sums of sinusoids (Chapter 11).

> **Worked example 8.2: splitting the input**
>
> Find a particular solution of $x'' + 5x' + 6x = 12e^t + 6$. We know from Worked example 8.1 that $x_1 = e^t$ solves the equation with right side $12e^t$. For the constant 6, guess a constant $x = C$: then $x' = x'' = 0$ and $6C = 6$ gives $C = 1$, so $x_2 = 1$ solves the equation with right side 6. By superposition III, $x_p = e^t + 1$. Check: $x_p' = e^t$, $x_p'' = e^t$, so $x_p'' + 5x_p' + 6x_p = e^t + 5e^t + 6e^t + 6 = 12e^t + 6$ ✓.

## 8.3 The operator $p(D)$

### The real problem

The equations of this chapter all have the shape *(number)·x'' + (number)·x' + (number)·x = input*, and the characteristic polynomial $p(s)$ was built from the same three numbers. It is wasteful to carry the derivative signs around when the polynomial already records everything. The notation $p(D)$ packs the equation and its polynomial together, and it will make the main formula of the chapter a one-line statement.

### Definition and notation

Write $D$ for the operation "differentiate with respect to $t$". Applied to a function $x(t)$, $Dx = x'$, $D^2x = x''$ (differentiate twice), $D^nx = x^{(n)}$, and $D^0x = x$. Given a polynomial

$$
p(s) = a_ns^n + a_{n-1}s^{n-1} + \cdots + a_1s + a_0 ,
$$

define the **operator**

$$
p(D) = a_nD^n + a_{n-1}D^{n-1} + \cdots + a_1D + a_0 ,
$$

which acts on a function $x$ by $p(D)x = a_nx^{(n)} + \cdots + a_1x' + a_0x$. The constant term $a_0$ means "multiply by $a_0$". Every constant-coefficient linear equation is now written $p(D)x = q(t)$, and its homogeneous version is $p(D)x = 0$. For the spring-mass-dashpot, $p(s) = ms^2 + bs + k$ and $p(D) = mD^2 + bD + k$, so (8.1) and (8.2) read

$$
p(D)x = F_{\text{ext}}(t) \qquad\text{and}\qquad p(D)x = 0 .
$$

Two features justify calling $p(D)$ an operator, "a machine that takes a function and returns a function". First, it is **linear**: $p(D)(c_1x_1 + c_2x_2) = c_1\,p(D)x_1 + c_2\,p(D)x_2$. This is exactly the statement behind superposition I, II and III. Second, because the coefficients are constants, operators multiply like polynomials: $(D + 1)(D + 2)x$ means "first apply $D + 2$, then $D + 1$", and it equals $(D^2 + 3D + 2)x$, since $(D + 1)(x' + 2x) = x'' + 2x' + x' + 2x$. (This fails when the coefficients depend on $t$, because $D(tx) = x + tx' \neq t\,Dx$. We only use constant coefficients here.) The operator picture is developed further in Chapter 9; for now it is a notation.

### The key identity

> **Theorem 8.4 (the substitution rule).** For every polynomial $p$ and every number $r$, real or complex,
>
> $p(D)e^{rt} = p(r)e^{rt} .$

*Proof.* Differentiating an exponential multiplies it by the rate: $De^{rt} = re^{rt}$, and repeating this, $D^je^{rt} = r^je^{rt}$ for every $j$. Hence

$$
p(D)e^{rt} = a_nr^ne^{rt} + \cdots + a_1re^{rt} + a_0e^{rt} = \bigl(a_nr^n + \cdots + a_1r + a_0\bigr)e^{rt} = p(r)e^{rt} . \qquad ∎
$$

In words: *$e^{rt}$ is an eigenfunction of every constant-coefficient operator; the operator just multiplies it by the number $p(r)$.* (Lecture 13 calls this the substitution rule.) This one identity contains two results: the one from Chapter 7, that $e^{rt}$ solves $p(D)x = 0$ exactly when $p(r) = 0$, and the formula we derive next.

> **Worked example 8.3: what $p(D)$ does**
>
> Let $p(s) = s^2 + 3s + 2 = (s + 1)(s + 2)$, so $p(D) = D^2 + 3D + 2$.
>
> - On $e^{2t}$: $p(2) = 4 + 6 + 2 = 12$, so $p(D)e^{2t} = 12e^{2t}$. Direct check: $4e^{2t} + 3\cdot 2e^{2t} + 2e^{2t} = 12e^{2t}$ ✓.
> - On $e^{-t}$: $p(-1) = 1 - 3 + 2 = 0$, so $p(D)e^{-t} = 0$: it is a mode.
> - On $t^2$ (not an exponential, so the rule does not apply): $Dt^2 = 2t$ and $D^2t^2 = 2$, so $p(D)t^2 = 2 + 6t + 2t^2$.

### Stability in operator language, in one theorem

Chapter 7 showed that solutions of $p(D)x = 0$ are built from the modes $e^{rt}$ (with factors $t, t^2, \ldots$ for repeated roots, and sines and cosines for complex roots). The course states the long-term consequence as the **transience theorem**: *all solutions of $p(D)x = 0$ decay to zero as $t \to \infty$ if and only if every root of $p(s)$ has negative real part.* Solutions of the homogeneous equation are then called **transients**. Section 8.10 proves this for second-order equations. Superposition II then says that all solutions of $p(D)x = q$ approach one another, which is the reason we may ignore the initial conditions when we only want the long-run behaviour.

## 8.4 The exponential response formula

### The real problem

Suppose the input is an exponential, $q(t) = Be^{at}$. This includes more than it seems: $a = 0$ is a constant force, $a$ negative is a decaying push, and, with complex $a$, we will recover sinusoids in the next section. Guessing worked in Worked example 8.1; we want the guess made once and for all.

### The derivation

Try $x = Ae^{at}$ in $p(D)x = Be^{at}$. By the substitution rule,

$$
p(D)\bigl(Ae^{at}\bigr) = A\,p(a)e^{at} .
$$

For this to equal $Be^{at}$ we need $Ap(a) = B$. If $p(a) \neq 0$ we can divide, and $A = B/p(a)$.

> **Theorem 8.5 (exponential response formula, ERF).** Let $p(D)$ be a constant-coefficient operator and $a$ a real or complex number with $p(a) \neq 0$. Then
>
> $x_p(t) = \dfrac{B}{p(a)}e^{at}$
>
> is a particular solution of $p(D)x = Be^{at}$.

Lecture 13 calls the exponential input theorem "probably the most important theorem" of those two weeks, and it has a one-paragraph proof: apply $p(D)$ and use the substitution rule. What is *not* a mere formality is the hypothesis $p(a) \neq 0$: it is exactly the condition that $Ae^{at}$ is not a solution of the homogeneous equation. If $p(a) = 0$, then $p(D)(Ae^{at}) = 0$ for every $A$ and no multiple of $e^{at}$ can produce $Be^{at}$ on the right side. Section 8.9 deals with that case.

Read the formula as a statement about *input and response*: the response to $e^{at}$ is $e^{at}$ again, divided by the number $p(a)$. The response has the same exponential shape as the input, only scaled. The characteristic polynomial, which Chapter 7 used to find the free motion, now gives the response to forcing.

> **Worked example 8.4: three uses of the formula**
>
> (a) *Second order, real exponent.* Solve $x'' + 4x' + 13x = 26e^{-t}$. Here $p(s) = s^2 + 4s + 13$ and $a = -1$: $p(-1) = 1 - 4 + 13 = 10 \neq 0$. So $x_p = \dfrac{26}{10}e^{-t} = \tfrac{13}{5}e^{-t}$. Check: $x_p' = -\tfrac{13}{5}e^{-t}$ and $x_p'' = \tfrac{13}{5}e^{-t}$, so the left side is $\tfrac{13}{5}(1 - 4 + 13)e^{-t} = 26e^{-t}$ ✓. The roots of $p$ are $-2 \pm 3i$, so the general solution is $x = \tfrac{13}{5}e^{-t} + e^{-2t}(c_1\cos 3t + c_2\sin 3t)$.
>
> (b) *Constant input.* A constant force $F_0$ is $F_0e^{0t}$, so $a = 0$ and $x_p = F_0/p(0) = F_0/k$. This is the static deflection of the spring: a constant push $F_0$ against a spring of stiffness $k$ moves the mass to $F_0/k$ and holds it there, and the formula says the damping and the mass play no role.
>
> (c) *Third order.* The formula does not care about the order. For $x''' + 2x'' + x = 5e^{2t}$ we have $p(s) = s^3 + 2s^2 + 1$ (there is no $x'$ term, so the coefficient of $s$ is 0), $p(2) = 8 + 8 + 1 = 17$, and $x_p = \tfrac{5}{17}e^{2t}$. Check: $x_p''' = 8\cdot\tfrac{5}{17}e^{2t}$, $2x_p'' = 2\cdot 4\cdot\tfrac{5}{17}e^{2t}$, and $x_p = \tfrac{5}{17}e^{2t}$, which sum to $17\cdot\tfrac{5}{17}e^{2t} = 5e^{2t}$ ✓.

Two sanity checks tie the formula to what we know. For first order $x' + kx = Be^{at}$, $p(s) = s + k$ and the formula says $x_p = Be^{at}/(a + k)$, the exponential response of Chapter 5. And in (b), a constant input to a stable physical system should eventually give a constant output; $F_0/k$ is the point where the spring force $-kx$ cancels the push.

The formula gives *one* particular solution. For the general solution you must still solve the homogeneous equation and add (superposition II).

## 8.5 Sinusoidal input and complex replacement

### The real problem

Rhythmic pushes are sinusoids, $B\cos\omega t$ with $B$ the amplitude and $\omega$ the angular frequency in radians per unit time, not exponentials with real exponents. Guessing $A\cos\omega t$ fails at once: the damping term $bx'$ produces a sine, so one would need $A\cos\omega t + C\sin\omega t$, and two unknowns. There is a cleaner route, already used for first-order equations in Chapter 5: *make the real equation part of a complex equation whose input is an exponential*.

### Complex replacement

By Euler's formula (Chapter 4), $e^{i\omega t} = \cos\omega t + i\sin\omega t$, so $\cos\omega t = \operatorname{Re}\,e^{i\omega t}$ and $\sin\omega t = \operatorname{Im}\,e^{i\omega t}$. To solve $p(D)x = B\cos\omega t$ with $B$ real, we solve the **complex-replaced equation**

$$
p(D)z = Be^{i\omega t} \tag{8.3}
$$

for a complex-valued function $z(t)$ and then take $x = \operatorname{Re}z$.

> **Theorem 8.6 (real part of a complex solution).** Let $p(D)$ have *real* coefficients, and let $f(t) = f_1(t) + if_2(t)$ be a complex-valued input with $f_1$, $f_2$ real. If $z$ solves $p(D)z = f$, then $\operatorname{Re}z$ solves $p(D)x = f_1$ and $\operatorname{Im}z$ solves $p(D)x = f_2$. In particular, if $z$ solves $p(D)z = Be^{i\omega t}$ with $B$ real, then $x = \operatorname{Re}z$ solves $p(D)x = B\cos\omega t$ and $\operatorname{Im}z$ solves $p(D)x = B\sin\omega t$.

*Proof.* Write $z = u + iv$ with $u$, $v$ real functions. Differentiating a complex function means differentiating its real and imaginary parts, so $z^{(j)} = u^{(j)} + iv^{(j)}$. Because the numbers $a_j$ are real,

$$
p(D)z = \sum_j a_j\bigl(u^{(j)} + iv^{(j)}\bigr) = p(D)u + i\,p(D)v ,
$$

and here $p(D)u$ and $p(D)v$ are real functions. So $\operatorname{Re}\,p(D)z = p(D)u$ and $\operatorname{Im}\,p(D)z = p(D)v$. If $p(D)z = f = f_1 + if_2$, comparing real parts gives $p(D)u = f_1$, and comparing imaginary parts gives $p(D)v = f_2$. For $f = Be^{i\omega t} = B\cos\omega t + iB\sin\omega t$ this is $p(D)u = B\cos\omega t$ and $p(D)v = B\sin\omega t$. ∎

The word *real* in the hypothesis matters: if some coefficient were complex, the real and imaginary parts would mix and the argument would break.

### The sinusoidal response

Apply the ERF to (8.3) with $a = i\omega$. It requires $p(i\omega) \neq 0$, and then

$$
z_p(t) = \frac{B}{p(i\omega)}e^{i\omega t} .
$$

The number $p(i\omega)$ is complex. Write it in polar form (Chapter 4), $p(i\omega) = |p(i\omega)|\,e^{i\varphi}$ with $\varphi = \operatorname{Arg}\,p(i\omega)$, the argument of $p(i\omega)$. Then

$$
z_p(t) = \frac{B}{|p(i\omega)|}\,e^{-i\varphi}e^{i\omega t} = \frac{B}{|p(i\omega)|}\,e^{i(\omega t - \varphi)} ,
$$

and the real part is the answer:

$$
x_p(t) = \frac{B}{|p(i\omega)|}\cos(\omega t - \varphi) , \qquad \varphi = \operatorname{Arg}\,p(i\omega) . \tag{8.4}
$$

*Sanity check by letting $\omega \to 0$.* A very slow push is nearly constant, $B$. For the spring-mass-dashpot $p(0) = k$, so (8.4) gives amplitude $B/k$ and $\varphi = \operatorname{Arg}k = 0$: the static deflection, as in Worked example 8.4(b) ✓.

> **Worked example 8.5: a first complete sinusoidal problem**
>
> Find a particular solution of $x'' + 2x' + 5x = 10\cos t$.
>
> Complex replacement: $z'' + 2z' + 5z = 10e^{it}$, $p(s) = s^2 + 2s + 5$, $a = i$. Compute $p(i) = i^2 + 2i + 5 = -1 + 2i + 5 = 4 + 2i$, which is not zero. (Be careful with signs: $i^2 = -1$.) So
>
> $z_p = \dfrac{10}{4 + 2i}e^{it}$.
>
> *Rectangular form.* Multiply top and bottom by the conjugate $4 - 2i$: $\dfrac{10}{4 + 2i} = \dfrac{10(4 - 2i)}{16 + 4} = \dfrac{40 - 20i}{20} = 2 - i$. So $z_p = (2 - i)(\cos t + i\sin t) = (2\cos t + \sin t) + i(2\sin t - \cos t)$, and
>
> $x_p = \operatorname{Re}z_p = 2\cos t + \sin t$.
>
> *Amplitude-phase form.* $|4 + 2i| = \sqrt{20}$, so the amplitude is $10/\sqrt{20} = \sqrt5$, and $\varphi = \operatorname{Arg}(4 + 2i) = \tan^{-1}(1/2) \approx 0.4636$ rad, giving $x_p = \sqrt5\cos(t - \varphi)$. The two forms agree: $\sqrt5\cos\varphi = \sqrt5\cdot\tfrac{2}{\sqrt5} = 2$ and $\sqrt5\sin\varphi = \sqrt5\cdot\tfrac{1}{\sqrt5} = 1$, and $\cos(t - \varphi) = \cos t\cos\varphi + \sin t\sin\varphi$ ✓.
>
> *Direct check.* $x_p' = -2\sin t + \cos t$ and $x_p'' = -2\cos t - \sin t$. Then $x_p'' + 2x_p' + 5x_p = (-2\cos t - \sin t) + (-4\sin t + 2\cos t) + (10\cos t + 5\sin t) = 10\cos t$ ✓.
>
> *The sine version.* For $x'' + 2x' + 5x = 10\sin t$ the same $z_p$ works with the imaginary part: $x_p = \operatorname{Im}z_p = 2\sin t - \cos t$. Check: $x_p'' = -2\sin t + \cos t$, $2x_p' = 4\cos t + 2\sin t$, $5x_p = 10\sin t - 5\cos t$; the sines add to $-2 + 2 + 10 = 10$ and the cosines to $1 + 4 - 5 = 0$ ✓.

> **Worked example 8.6: a damped system driven at $\omega = 2$**
>
> Find the general solution of $x'' + 6x' + 10x = 5\cos 2t$.
>
> $p(s) = s^2 + 6s + 10$ has roots $-3 \pm i$ (since $s^2 + 6s + 10 = (s + 3)^2 + 1$), so $x_h = e^{-3t}(c_1\cos t + c_2\sin t)$.
>
> For the particular solution, $z'' + 6z' + 10z = 5e^{2it}$ and $p(2i) = -4 + 12i + 10 = 6 + 12i$. Then $\dfrac{5}{6 + 12i} = \dfrac{5(6 - 12i)}{36 + 144} = \dfrac{30 - 60i}{180} = \dfrac{1 - 2i}{6}$, so $z_p = \dfrac{1 - 2i}{6}(\cos 2t + i\sin 2t)$ and
>
> $x_p = \dfrac{\cos 2t + 2\sin 2t}{6}$.
>
> The amplitude is $\dfrac{\sqrt{1 + 4}}{6} = \dfrac{\sqrt5}{6} \approx 0.3727$, and $5/|6 + 12i| = 5/\sqrt{180} = 5/(6\sqrt5) = \sqrt5/6$ agrees. The phase lag is $\varphi = \operatorname{Arg}(6 + 12i) = \tan^{-1}2 \approx 1.1071$ rad.
>
> The general solution is $x = \dfrac{\cos 2t + 2\sin 2t}{6} + e^{-3t}(c_1\cos t + c_2\sin t)$.

> **Warning: choose the argument in the right quadrant**
>
> $\operatorname{Arg}p(i\omega)$ is the angle of the point $\bigl(\operatorname{Re}p(i\omega),\operatorname{Im}p(i\omega)\bigr)$ in the plane, not simply $\tan^{-1}(\text{imaginary}/\text{real})$. The inverse tangent only returns angles between $-\pi/2$ and $\pi/2$, which is right only when the real part is positive. When the real part is negative and the imaginary part positive (the usual case above the natural frequency, Section 8.7), the point is in the second quadrant, the correct angle lies between $\pi/2$ and $\pi$, and you must add $\pi$ to the arctangent. When both parts are negative (this can happen for equations of order 3 or more: $p(s) = s^3 + 2s^2 + s + 1$ has $p(2i) = -7 - 6i$), the point is in the third quadrant and you must *subtract* $\pi$, giving an angle between $-\pi$ and $-\pi/2$; here $\operatorname{Arg}(-7 - 6i) = \tan^{-1}(6/7) - \pi \approx -2.4330$. Draw the point and look.

## 8.6 Complex gain, gain and phase lag

### The real problem

Equation (8.4) says that the response to a sinusoid is a sinusoid of the *same frequency*, scaled and shifted. Everything about the system's reaction to frequency $\omega$ is two numbers. Engineers use them constantly: how much does the building sway for a given gust (gain), and how late is the sway relative to the gust (lag)?

### Definitions

For $p(D)x = B\cos\omega t$ with sinusoidal output $x_p = A\cos(\omega t - \varphi)$ we define:

- the **gain** $g$ is the ratio of the amplitude of the output sinusoid to the amplitude of the input sinusoid, $g = A/B$;
- the **phase lag** $\varphi$ is the angle by which the output is shifted behind the input;
- the **complex gain** is the number by which the system multiplies the complex input $e^{i\omega t}$ to give the complex output.

From (8.4):

$$
g(\omega) = \frac{1}{|p(i\omega)|} , \qquad \varphi(\omega) = \operatorname{Arg}\,p(i\omega) , \qquad H(\omega) = \frac{1}{p(i\omega)} = g(\omega)\,e^{-i\varphi(\omega)} . \tag{8.5}
$$

The complex input $e^{i\omega t}$ (take $B = 1$) produces the complex output $z_p = H(\omega)e^{i\omega t}$, so $H$ is literally the multiplier. Its modulus is the gain and its argument is *minus* the phase lag: $\varphi = -\arg H$. (The minus sign is the cost of measuring a *lag*, a delay, as positive; a delayed signal has $\omega t - \varphi$ in its cosine.) One complex number therefore carries both facts, as in the first-order case of Chapter 5. Gain and phase lag depend only on $\omega$ and on the system $p(D)$; they do not depend on $B$.

The phase lag as an angle translates into a *time lag* $\varphi/\omega$: write $\cos(\omega t - \varphi) = \cos\bigl(\omega(t - \varphi/\omega)\bigr)$, a copy of the input delayed by $\varphi/\omega$ time units. A negative $\varphi$ means the output *leads* the input.

### The second-order case

For $p(s) = ms^2 + bs + k$,

$$
p(i\omega) = m(i\omega)^2 + bi\omega + k = (k - m\omega^2) + i\,b\omega ,
$$

so the real part is $k - m\omega^2$ and the imaginary part is $b\omega$. Therefore

$$
g(\omega) = \frac{1}{\sqrt{(k - m\omega^2)^2 + b^2\omega^2}} , \qquad \tan\varphi = \frac{b\omega}{k - m\omega^2} , \tag{8.6}
$$

with $\varphi$ in the quadrant of the point $(k - m\omega^2,\ b\omega)$. For a physical system $b \ge 0$ and $\omega > 0$, so the imaginary part is $\ge 0$ and $0 \le \varphi \le \pi$ (whenever $p(i\omega) \neq 0$; the exception $b = 0$, $\omega = \omega_0$ is Section 8.8). Three landmarks:

- $\omega = 0$: $p(0) = k$, $g = 1/k$, $\varphi = 0$ (static deflection per unit force; input and output in step).
- $\omega = \omega_0 = \sqrt{k/m}$ (the natural frequency of Chapter 7; the course notes write $\omega_n$): the real part is zero, $p(i\omega_0) = ib\omega_0$, so (for $b > 0$) $\varphi = \pi/2$ and $g = 1/(b\omega_0)$. The output is a quarter-cycle behind, whatever the amount of damping $b > 0$.
- $\omega \to \infty$: the real part tends to $-\infty$ much faster than the imaginary part, the point approaches the negative real axis, so $\varphi \to \pi$ and $g \to 0$. The output is in antiphase with the input and tiny: a heavy mass cannot follow a very fast push.

The figure shows the picture behind these formulas. As $\omega$ increases from 0, the complex number $p(i\omega) = (k - m\omega^2) + ib\omega$ traces a parabola (for fixed $m$, $b$, $k$) starting at the point $k$ on the positive real axis and opening to the left. At each frequency its length is $1/g$ and its angle is $\varphi$.

<!-- visual:f8-1 -->

Look at the arrow from the origin to the dot at $\omega = 1$. Its length is the gain's reciprocal, its angle above the positive real axis is the phase lag. As $\omega$ increases, the dot moves up and to the left. Notice that the dot crosses the imaginary axis exactly at $\omega_0$ (angle $\pi/2$), and that it never goes through the origin because the imaginary part $b\omega$ is positive.

> **Worked example 8.7: gain and phase lag at the natural frequency**
>
> The system $2x'' + 3x' + 8x = 5\cos 2t$ has $m = 2$, $b = 3$, $k = 8$, so $\omega_0 = \sqrt{8/2} = 2$ and the driving frequency equals the natural frequency. $p(s) = 2s^2 + 3s + 8$ and $p(2i) = 2(-4) + 6i + 8 = 6i$. So $g = 1/6$ and $\varphi = \operatorname{Arg}(6i) = \pi/2$. The complex gain is $H = 1/(6i) = -i/6$ (modulus $1/6$, argument $-\pi/2$ ✓). Hence
>
> $x_p = \dfrac{5}{6}\cos\!\bigl(2t - \tfrac{\pi}{2}\bigr) = \dfrac56\sin 2t$.
>
> Check: $x_p' = \tfrac{5}{3}\cos 2t$ and $x_p'' = -\tfrac{10}{3}\sin 2t$. Then $2x_p'' + 3x_p' + 8x_p = -\tfrac{20}{3}\sin 2t + 5\cos 2t + \tfrac{20}{3}\sin 2t = 5\cos 2t$ ✓. The sine terms cancel (the spring and inertia forces cancel each other at the natural frequency), and the damper alone balances the push. This is why the gain there is $1/(b\omega_0)$.

> **Worked example 8.8: a system driven through its spring**
>
> In many machines the push is not applied to the mass; the far end of the spring is moved. If $y(t)$ is the position of the far end, the spring force is $k(y - x)$ and Newton's law becomes $mx'' + bx' + kx = ky$, with $y$ the *input signal* and $x$ the *response*. (The course's Practice Problems 12 study this setup.) Gain, phase lag and complex gain are always measured against the signal we call the input. Here that is $y$, not the right side $ky$, so the complex gain is $H = k/p(i\omega)$ rather than the $1/p(i\omega)$ of (8.5): the extra factor $k$ is the factor between $y$ and the right side. Take $m = 1$, $b = 2$, $k = 5$ and $y = A\cos 2t$, so the equation is $x'' + 2x' + 5x = 5y$.
>
> Replace $y$ by $y_{cx} = Ae^{2it}$ and use the ERF: $p(2i) = -4 + 4i + 5 = 1 + 4i$, so $z_p = \dfrac{5}{1 + 4i}\,y_{cx}$ and the complex gain is $H = \dfrac{5}{1 + 4i} = \dfrac{5(1 - 4i)}{17}$. Then $|H| = \dfrac{5}{\sqrt{17}} \approx 1.2127$ and $H = |H|e^{-i\varphi}$ with $\varphi = \tan^{-1}4 \approx 1.3258$ rad (the argument of $1 + 4i$, in the first quadrant). So the gain is $1.2127$ and the phase lag is $1.3258$ rad $\approx 76.0°$, and
>
> $x_p = \dfrac{5A}{\sqrt{17}}\cos(2t - \varphi)$.
>
> Since the gain exceeds 1, the mass swings *farther* than the end of the spring that drives it: this is what a system near its natural frequency does. (Here $\omega_0 = \sqrt5 \approx 2.236$ and $\omega = 2$.) A system with the course's numbers $m = 1$, $b = 3$, $k = 4$ and $\omega = 1$ instead has $p(i) = 3 + 3i$, $H = 4/(3 + 3i)$, $|H| = 2\sqrt2/3 \approx 0.943 < 1$, and $\varphi = \pi/4$.

> **Key idea: the whole method in four lines**
>
> To solve $p(D)x = B\cos\omega t$ (or with $\sin$): (1) replace the input by $Be^{i\omega t}$; (2) compute the complex number $p(i\omega)$, and check it is not zero; (3) $z_p = Be^{i\omega t}/p(i\omega)$; (4) take the real part (or the imaginary part for sine). The modulus of $1/p(i\omega)$ is the gain and the negative of its argument is the phase lag.

## 8.7 Damping: its effect on amplitude and phase lag

### The real problem

A designer changes the damper. What happens to how much the system moves, and to how late it moves? The answer comes from watching the point $p(i\omega) = (k - m\omega^2) + ib\omega$ when only $b$ changes: the real part stays where it is, and the imaginary part $b\omega$ moves up.

### The amplitude always falls; the phase lag depends on which side of $\omega_0$ you are

Fix $m$, $k$ and $\omega > 0$ and write $R = k - m\omega^2$, so $p(i\omega) = R + ib\omega$.

> **Proposition 8.7.** As $b$ increases from 0:
>
> (a) the gain $g = 1/\sqrt{R^2 + b^2\omega^2}$ strictly decreases (if $\omega = \omega_0$ the gain $1/(b\omega_0)$ is defined only for $b > 0$, and it decreases there);
>
> (b) if $\omega < \omega_0$ (so $R > 0$) the phase lag $\varphi = \tan^{-1}(b\omega/R)$ increases from 0 towards $\pi/2$;
>
> (c) if $\omega > \omega_0$ (so $R < 0$) the phase lag $\varphi = \pi - \tan^{-1}(b\omega/|R|)$ decreases from $\pi$ towards $\pi/2$;
>
> (d) if $\omega = \omega_0$ then $R = 0$ and $\varphi = \pi/2$ for every $b > 0$.

*Proof.* (a) $R^2 + b^2\omega^2$ increases with $b$ because $\omega \neq 0$, so its reciprocal square root decreases. (b) With $R > 0$ the point lies in the first quadrant, so $\varphi = \tan^{-1}(b\omega/R)$, and the ratio $b\omega/R$ increases with $b$ while $\tan^{-1}$ is increasing. (c) With $R < 0$ the point lies in the second quadrant, where the angle measured from the *negative* real axis is $\tan^{-1}(b\omega/|R|)$, so $\varphi = \pi$ minus that, and the subtracted quantity increases. (d) The point is on the positive imaginary axis. ∎

The course's quiz illustrates (a) and (b): for $x'' + bx' + 2x = \cos t$ (so $\omega = 1 < \omega_0 = \sqrt2$) starting at $b = 1$ and increasing $b$. Here $p(i) = -1 + bi + 2 = 1 + bi$, so $g = 1/\sqrt{1 + b^2}$ falls and $\varphi = \tan^{-1}b$ rises. Numbers: $b = 1$ gives $g = 0.7071$, $\varphi = \pi/4 = 0.7854$; $b = 2$ gives $g = 1/\sqrt5 = 0.4472$, $\varphi = \tan^{-1}2 = 1.1071$. The quiz answers are "the amplitude decreases and the phase lag increases", and (c) shows that the second answer would be *wrong* for a push above the natural frequency. Do not remember "damping increases the lag" as a universal rule; remember the picture of the point moving up.

> **Worked example 8.9: the same system on the other side of $\omega_0$**
>
> Take $x'' + bx' + 2x = \cos 2t$, so $\omega = 2 > \sqrt2$. Then $p(2i) = -4 + 2bi + 2 = -2 + 2bi$, so $|p| = 2\sqrt{1 + b^2}$ and $g = \dfrac{1}{2\sqrt{1 + b^2}}$. The point is in the second quadrant and $\varphi = \pi - \tan^{-1}b$. For $b = 1$: $g = 0.3536$, $\varphi = \pi - \pi/4 = 3\pi/4 = 2.3562$. For $b = 3$: $g = 1/(2\sqrt{10}) = 0.1581$, $\varphi = \pi - \tan^{-1}3 = 1.8925$. The gain fell, as always, but the phase lag *also fell*, from 2.356 to 1.893.

<!-- visual:f8-2 -->

The figure draws the amplitude response $g(\omega)$ and the phase response $\varphi(\omega)$ for $m = 1$, $k = 4$ ($\omega_0 = 2$) and four dampers. Look at three things. At $\omega = 0$ all the curves start at the static value $1/k = 0.25$. At $\omega_0 = 2$ the phase curves all cross $\pi/2$, as Proposition 8.7(d) says, while the amplitude curves have heights $1/(b\omega_0)$, so the lightly damped system has a tall peak near $\omega_0$. And far above $\omega_0$ the curves for different dampers come together again in gain and approach $\pi$ in phase. How tall the peak is, where exactly it sits, and what it means for engineering is the subject of Chapter 10 (resonance and frequency response); here we only record that it exists.

The next experiment lets you move the damper and the driving frequency yourself and watch the point $p(i\omega)$, the gain and the phase lag together.

<!-- visual:i8-1 -->

## 8.8 The driven simple harmonic oscillator

### The real problem

Remove the damper completely, $b = 0$. This is the frictionless idealisation of Chapter 7's simple harmonic oscillator, and it is the cleanest place to see what a push at a frequency near the natural frequency does. (The course's problem-solving video calls it an *undamped forced oscillator*: undamped because the equation has no $x'$ term, forced because the right side is an input function that does not depend on $x$.)

### The solution

With $\omega_0 = \sqrt{k/m}$ the equation $mx'' + kx = B\cos\omega t$ reads $m(x'' + \omega_0^2x) = B\cos\omega t$. Its characteristic polynomial is $p(s) = m(s^2 + \omega_0^2)$ with roots $\pm i\omega_0$, so $x_h = c_1\cos\omega_0t + c_2\sin\omega_0t$: *without any push, a nudge makes the system oscillate at its natural frequency*. For the push, complex replacement and the ERF give, for $\omega \neq \omega_0$,

$$
p(i\omega) = m(\omega_0^2 - \omega^2) , \qquad z_p = \frac{B}{m(\omega_0^2 - \omega^2)}e^{i\omega t} , \qquad x_p = \frac{B}{m(\omega_0^2 - \omega^2)}\cos\omega t .
$$

The general solution is $x = c_1\cos\omega_0t + c_2\sin\omega_0t + \dfrac{B}{m(\omega_0^2 - \omega^2)}\cos\omega t$. It contains *two* frequencies, the natural one and the driver's; there is no damping to remove the first.

The denominator $m(\omega_0^2 - \omega^2)$ is a *real* number, so $p(i\omega)$ is real: its argument is $0$ if $\omega < \omega_0$ and $\pi$ if $\omega > \omega_0$. In (8.4) the cosine $\cos(\omega t - \pi) = -\cos\omega t$ is the same as allowing the coefficient to be negative. So, for this undamped system, it is customary to give the response as $A\cos\omega t$ with a *signed* amplitude $A = B/(m(\omega_0^2 - \omega^2))$, and to call $A/B = 1/(m(\omega_0^2 - \omega^2))$ the **signed gain**: positive means in phase with the push, negative means in antiphase, 180° out of phase. Its absolute value is the gain $g$ of Section 8.6. (The course's Practice Problems 11 make the same remark with the equation $x'' + 4x = \cos\omega t$, where $B = 1$ and the signed gain and amplitude are both $A = 1/(4 - \omega^2)$.)

> **Worked example 8.10: approaching the natural frequency**
>
> Take $m = 1$, $B = 1$, $\omega_0 = 2$ (the course's own setting), so $x'' + 4x = \cos\omega t$ and $A(\omega) = 1/(4 - \omega^2)$. For $\omega = 0$ the push is the constant 1 and $A = 1/4$: the static deflection $B/k$ ✓. For $\omega = 1$: $A = 1/3$, in phase. For the frequencies above $\omega_0$:
>
> | $\omega$ | $4 - \omega^2$ | $A = 1/(4 - \omega^2)$ |
> |---|---|---|
> | 3 | $-5$ | $-0.2$ |
> | 2.5 | $-2.25$ | $-0.4444$ |
> | 2.1 | $-0.41$ | $-2.4390$ |
>
> As $\omega$ comes down towards 2 the amplitude explodes, and the sign is negative: the mass moves opposite to the push. For $\omega$ slightly *below* 2 the signed gain is a huge positive number, so it flips from $+\infty$ to $-\infty$ as $\omega$ crosses $\omega_0$.

### What breaks at $\omega = \omega_0$

At $\omega = \omega_0$ we have $p(i\omega_0) = 0$ and the ERF divides by zero. This is not a defect of the method. $e^{i\omega_0t}$ is a *mode*: it already solves the homogeneous equation, so nothing proportional to it can produce a nonzero right side. The course notes say, and it can be checked directly, that a solution is

$$
x_p(t) = \frac{B}{2m\omega_0}\,t\sin\omega_0t . \tag{8.7}
$$

Compute: $x_p' = \dfrac{B}{2m\omega_0}(\sin\omega_0t + \omega_0t\cos\omega_0t)$ and $x_p'' = \dfrac{B}{2m\omega_0}(2\omega_0\cos\omega_0t - \omega_0^2t\sin\omega_0t)$, so $m(x_p'' + \omega_0^2x_p) = \dfrac{B}{2\omega_0}\cdot 2\omega_0\cos\omega_0t = B\cos\omega_0t$ ✓. The extra factor $t$ means the amplitude *grows without bound*, linearly in time. This is **pure resonance**. A frictionless system pushed at its natural frequency absorbs energy from every cycle of the push.

There is a way to see (8.7) arise from the formula for $\omega \neq \omega_0$ as a limit. Choose the constants for the initial conditions $x(0) = x'(0) = 0$ ("rest"): $c_1 = -B/(m(\omega_0^2 - \omega^2))$, $c_2 = 0$, so

$$
x(t) = \frac{B}{m}\,\frac{\cos\omega t - \cos\omega_0t}{\omega_0^2 - \omega^2} .
$$

(Check: $x(0) = 0$ and $x'(0) = 0$ since the derivative is a combination of sines. ✓) As $\omega \to \omega_0$ both numerator and denominator tend to zero. Differentiating each with respect to $\omega$ (L'Hôpital's rule): the numerator gives $-t\sin\omega t$, the denominator gives $-2\omega$, so the ratio tends to $\dfrac{t\sin\omega_0t}{2\omega_0}$, and we recover (8.7). *Beyond the course:* the course states (8.7) and leaves the proof for later; this limit is the author's illustration of why the answer must look like $t\sin\omega_0t$.

<!-- visual:f8-3 -->

In the figure, the left panel shows the three cases of Worked example 8.10 on the same axes: a modest negative wave for $\omega = 3$, growing taller as $\omega = 2.5$ and $2.1$ approach the natural frequency, each one oscillating at the *driver's* frequency. The right panel is pure resonance, an oscillation at frequency 2 inside a straight-line envelope $\pm t/4$. Notice that the envelope grows without limit: no real system is frictionless and linear for ever, which is why Section 8.11 and Chapter 10 reintroduce damping.

## 8.9 The generalized exponential response formula

### The real problem

We have a formula for $p(a) \neq 0$. The excluded case $p(a) = 0$ is exactly the one in which the input is itself a mode of the system. It is *not* exotic: it happens for $\omega = \omega_0$ in the oscillator above, and for a damped system whenever the exponential rate of the input equals a characteristic root.

### The statement

> **Theorem 8.8 (generalized exponential response formula).** Let $p(D)$ be a constant-coefficient operator and $a$ real or complex. A particular solution of $p(D)x = Be^{at}$ is
>
> $x_p = \dfrac{B\,t^{\nu}e^{at}}{p^{(\nu)}(a)}$,
>
> where $\nu$ is the smallest whole number $\nu \ge 0$ for which $p^{(\nu)}(a) \neq 0$ (it exists because $p$ is not the zero polynomial); that is, $p(a) = p'(a) = \cdots = p^{(\nu-1)}(a) = 0$ and $p^{(\nu)}(a) \neq 0$ ($a$ is a $\nu$-fold zero of $p$).

Here $p^{(j)}$ is the $j$-th derivative of the polynomial $p(s)$ with respect to $s$ (not an operator applied to a function of $t$). The cases are $\nu = 0$: $x_p = Be^{at}/p(a)$, the ERF; $\nu = 1$ (**resonant response formula**, "RRF"): $x_p = Bte^{at}/p'(a)$ if $p(a) = 0$ and $p'(a) \neq 0$; $\nu = 2$: $x_p = Bt^2e^{at}/p''(a)$, and so on. A second-order equation has only $\nu \le 2$, with $\nu = 2$ only for a double root.

### Proof

*Beyond the course:* the course states the formula and postpones the proof to the session on linear operators. Here is a short argument using only the substitution rule. For every number $s$, $p(D)e^{st} = p(s)e^{st}$. Differentiate both sides $\nu$ times *with respect to $s$* (not $t$). On the left, $D$ acts on $t$ and the derivative acts on $s$, so they commute, and $\partial_s^{\nu}e^{st} = t^{\nu}e^{st}$, so the left side becomes $p(D)\bigl(t^{\nu}e^{st}\bigr)$. On the right, the product rule (Leibniz) gives

$$
\partial_s^{\nu}\bigl[p(s)e^{st}\bigr] = \sum_{j=0}^{\nu}\binom{\nu}{j}p^{(j)}(s)\,t^{\nu - j}e^{st} .
$$

Now set $s = a$. All terms with $j < \nu$ contain $p^{(j)}(a) = 0$, leaving

$$
p(D)\bigl(t^{\nu}e^{at}\bigr) = p^{(\nu)}(a)\,e^{at} .
$$

Dividing by the nonzero number $p^{(\nu)}(a)$ and multiplying by $B$ proves the theorem. ∎ For $\nu = 1$ the identity reads $p(D)(te^{at}) = p'(a)e^{at}$ when $p(a) = 0$; Exercise 12 asks you to verify it by direct differentiation for a second-order $p$.

Why the factor $t$? $e^{at}$ is already a solution of the homogeneous equation, so it is useless for building the forced response; the product $te^{at}$ is the next simplest function, and the same device appeared in Chapter 7 for a double root, where $te^{rt}$ is the second solution.

> **Worked example 8.11: a resonant exponential**
>
> Find the general solution of $x'' + 7x' + 10x = 6e^{-2t}$.
>
> $p(s) = s^2 + 7s + 10 = (s + 2)(s + 5)$ has roots $-2$ and $-5$. Since $a = -2$ is a root, $p(-2) = 0$ and the ERF fails. $p'(s) = 2s + 7$ and $p'(-2) = 3 \neq 0$, so the resonant response formula gives $x_p = \dfrac{6}{3}te^{-2t} = 2te^{-2t}$. Check: $x_p' = 2e^{-2t} - 4te^{-2t}$, $x_p'' = -8e^{-2t} + 8te^{-2t}$. Then $x_p'' + 7x_p' + 10x_p = (-8 + 14)e^{-2t} + (8 - 28 + 20)te^{-2t} = 6e^{-2t}$ ✓. The general solution is $x = 2te^{-2t} + c_1e^{-2t} + c_2e^{-5t}$.
>
> The course's own exercise has the same shape: $x'' + 8x' + 7x = 2e^{-t}$, where $p(-1) = 0$, $p'(-1) = 6$, and $x_p = \tfrac13te^{-t}$.

> **Worked example 8.12: a resonant complex exponential**
>
> Find a particular solution of $x'' + 4x' + 5x = e^{-2t}\cos t$.
>
> The roots of $p(s) = s^2 + 4s + 5$ are $-2 \pm i$, so the input $e^{-2t}\cos t$ is shaped like a free solution. Complex replacement: $z'' + 4z' + 5z = e^{(-2+i)t}$ with $a = -2 + i$. Compute $p(a) = (-2 + i)^2 + 4(-2 + i) + 5 = (4 - 4i - 1) + (-8 + 4i) + 5 = 0$. And $p'(s) = 2s + 4$, so $p'(a) = 2i$. The RRF gives
>
> $z_p = \dfrac{te^{(-2+i)t}}{2i} = -\dfrac{i}{2}\,te^{-2t}(\cos t + i\sin t)$.
>
> The real part (using $-i\cdot i = 1$, so the real part of $-i\cdot i\sin t$ is $\sin t$) is
>
> $x_p = \operatorname{Re}z_p = \dfrac12\,te^{-2t}\sin t$.
>
> Notice that the division by $2i$ turned the cosine into a sine: a quarter-cycle shift. Why this is right: the identity $p(D)\bigl(te^{at}\bigr) = p'(a)e^{at}$ (valid when $p(a) = 0$) gives $p(D)z_p = e^{at}$, and by Theorem 8.6 (with the complex input $f = e^{at} = e^{-2t}\cos t + ie^{-2t}\sin t$) the real part $x_p$ solves the equation with input $\operatorname{Re}e^{at} = e^{-2t}\cos t$. A direct symbolic substitution of $x_p$ into the equation is carried out in the chapter's verification script.

> **Worked example 8.13: double root and two resonant inputs**
>
> (a) $x'' - 4x' + 4x = 6e^{2t}$. Here $p(s) = (s - 2)^2$, $a = 2$, $p(2) = 0$, $p'(2) = 0$, $p''(s) = 2$. So $\nu = 2$ and $x_p = \dfrac{6}{2}t^2e^{2t} = 3t^2e^{2t}$. Check: with $u = 3t^2$, $x_p = ue^{2t}$ and $x_p' = (u' + 2u)e^{2t}$, $x_p'' = (u'' + 4u' + 4u)e^{2t}$, so $x_p'' - 4x_p' + 4x_p = u''e^{2t} = 6e^{2t}$ ✓.
>
> (b) $x'' - 9x = 6e^{3t} + 12e^{-3t}$. $p(s) = s^2 - 9$, with $p(\pm3) = 0$ and $p'(s) = 2s$. Use superposition III: for the first input $p'(3) = 6$ and $x_1 = \dfrac{6}{6}te^{3t} = te^{3t}$; for the second $p'(-3) = -6$ and $x_2 = \dfrac{12}{-6}te^{-3t} = -2te^{-3t}$. So $x_p = te^{3t} - 2te^{-3t}$.

> **Warning: resonance with a sinusoid needs an undamped system**
>
> For a second-order spring-mass system, $p(i\omega) = 0$ with $\omega \neq 0$ means that the roots are $\pm i\omega$, which forces $b = 0$ (Section 8.8): the sum of the roots is $-b/m$, and $i\omega + (-i\omega) = 0$. Equivalently, for $b > 0$ and $\omega \neq 0$ the imaginary part $b\omega$ of $p(i\omega) = (k - m\omega^2) + ib\omega$ is not zero. So a *sinusoidal* push is never exactly resonant for a damped system. A *decaying exponential* push can be, as in Worked examples 8.11 and 8.12.

For the oscillator of Section 8.8, $a = i\omega_0$, $p(a) = 0$, $p'(s) = 2ms$, $p'(i\omega_0) = 2im\omega_0$, and the RRF gives $z_p = \dfrac{Bte^{i\omega_0t}}{2im\omega_0}$ whose real part is $\dfrac{B}{2m\omega_0}t\sin\omega_0t$, which is (8.7) ✓.

## 8.10 Stability

### The real problem

All the formulas so far give *a* particular solution. But which solution does the system actually follow? If we start the mass somewhere else, will the answer differ? A bridge whose response to a gust depends on how it happened to be moving a minute earlier cannot be designed. We want to know when the long-term behaviour does *not* depend on the initial conditions.

### Definition

> **Definition (stability).** A system is **stable** if its long-term behaviour does not depend significantly on the initial conditions.

For $my'' + by' + ky = r(t)$ (the course writes the equation with coefficients $a_0$, $a_1$, $a_2$; we keep $m$, $b$, $k$) every solution has the form $y = c_1y_1 + c_2y_2 + y_p$ (Theorem 8.2). The initial conditions only choose $c_1$ and $c_2$. So independence of the initial conditions means that the part $c_1y_1 + c_2y_2$ is irrelevant in the long run:

$$
\text{stable} \iff c_1y_1 + c_2y_2 \to 0 \text{ as } t \to \infty \text{ for every choice of } c_1, c_2 . \tag{8.8}
$$

Two consequences, which the course names. The homogeneous part is the **transient**: it depends on the initial conditions and its effects disappear. The particular solution $y_p$ is the **steady-state** solution (when it is periodic, the steady-state *periodic* solution): it is what the response looks like as $t \to \infty$ whatever the start. Any particular solution would serve, because for a stable equation all solutions approach one another; the course says one usually picks the simplest-looking one, and for a sinusoidal input that is the periodic solution (8.4). The input is $r(t)$ and the whole solution $y(t)$ is the response.

Since (8.8) mentions only the homogeneous equation, **the forcing plays no role in deciding stability**. Stability is a property of $p(D)$ alone.

### The criterion for second-order equations

> **Theorem 8.9 (root form).** Let $m > 0$. The equation $mx'' + bx' + kx = r(t)$ is stable if and only if both roots of $ms^2 + bs + k = 0$ have negative real part.

*Proof.* We go through the three cases of Chapter 7. The key limits are: $e^{rt} \to 0$ as $t \to \infty$ iff the real number $r$ is negative, $te^{rt} \to 0$ iff $r < 0$ (the exponential beats the factor $t$), and $e^{\alpha t}\cos\beta t$ and $e^{\alpha t}\sin\beta t$ tend to 0 iff $\alpha < 0$ (for $\beta \neq 0$).

- *Distinct real roots $r_1 \neq r_2$:* $x_h = c_1e^{r_1t} + c_2e^{r_2t}$. If both roots are negative, both terms tend to 0. If, say, $r_1 \ge 0$, then $e^{r_1t}$ (take $c_1 = 1$, $c_2 = 0$) tends to $\infty$ (or to 1 if $r_1 = 0$), not to 0, so the equation is not stable.
- *Repeated real root $r$:* $x_h = (c_1 + c_2t)e^{rt}$; this tends to zero for all $c_1$, $c_2$ iff $r < 0$, by the same limits.
- *Complex roots $\alpha \pm i\beta$ (label them so that $\beta > 0$):* $x_h = e^{\alpha t}(c_1\cos\beta t + c_2\sin\beta t)$. If $\alpha < 0$ the factor $e^{\alpha t}$ decays while the bracket stays bounded, so the whole thing tends to 0. If $\alpha \ge 0$, the solution $e^{\alpha t}\cos\beta t$ equals $e^{\alpha t} \ge 1$ at the times $t = 2\pi n/\beta$, $n = 1, 2, 3, \ldots$, which go to infinity, so it does not tend to 0.

In every case the condition is that all roots have negative real part. ∎

The same statement holds, with the same proof, for $p(D)x = q$ of any order $n$: the equation is stable iff all roots of the characteristic polynomial have negative real part (the course states this as the *root-form criterion for higher-order equations*; the real and complex roots give the same limits, and a $\nu$-fold root contributes $e^{rt}, te^{rt}, \ldots, t^{\nu-1}e^{rt}$).

### The criterion in terms of the coefficients

Solving a quadratic is not always convenient. The course gives a criterion that needs only the signs of the coefficients; it says its proof "is based on the quadratic formula" and leaves it as an exercise. Here is a proof that uses the sum and product of the roots instead.

> **Theorem 8.10 (coefficient form).** Let $m > 0$. The equation $mx'' + bx' + kx = r(t)$ is stable if and only if $b > 0$ and $k > 0$.

*Proof.* Factor $ms^2 + bs + k = m(s - r_1)(s - r_2)$ and multiply out: $m(s^2 - (r_1 + r_2)s + r_1r_2)$. Comparing coefficients,

$$
r_1 + r_2 = -\frac{b}{m} , \qquad r_1r_2 = \frac{k}{m} .
$$

*Case 1: the roots are not real.* They are complex conjugates $\alpha \pm i\beta$ with $\beta \neq 0$ (the polynomial has real coefficients). Then $2\alpha = -b/m$ and $r_1r_2 = \alpha^2 + \beta^2 > 0$, so $k > 0$ automatically. The equation is stable iff $\alpha < 0$ iff $b > 0$. Since $k > 0$ holds anyway, this is the same as "$b > 0$ and $k > 0$".

*Case 2: the roots are real.* Suppose both are negative. Then their sum is negative, so $b > 0$, and their product is positive, so $k > 0$. Conversely suppose $b > 0$ and $k > 0$. The product $r_1r_2 = k/m$ is positive, so the roots are nonzero and have the same sign; the sum $-b/m$ is negative, so they cannot both be positive. Hence both are negative.

In both cases, stable iff $b > 0$ and $k > 0$. ∎

> **Key idea: stability of spring-mass and RLC systems**
>
> For the physical spring-mass-dashpot $m > 0$, $b \ge 0$, $k > 0$, so Theorem 8.10 says: *the system is stable exactly when there is damping, $b > 0$.* For the series RLC circuit, $Lq'' + Rq' + q/C = E(t)$ for the charge $q$ (the course uses the capacitor charge, or the current, as the unknown), the coefficients are $L$, $R$, $1/C$, so the circuit is stable exactly when $R > 0$ (and $L$, $C > 0$). Any real resistor gives a stable system.

The course says that "any system of masses connected by springs (damped or undamped) is a stable system". Taken with the definition (8.8), this cannot hold for the *undamped* oscillator: $x'' + 4x = 0$ has the solution $\cos 2t$, which does not tend to 0, and Theorem 8.10 requires $b > 0$. The undamped oscillator is the borderline case: its free solutions neither decay nor grow, and we call it **not stable** (or "marginally stable") in this chapter's sense. Negative damping $b < 0$ is also excluded, and it is unstable in the strong sense: the free solutions grow.

> **Worked example 8.14: classifying equations**
>
> The characteristic roots, and the verdict:
>
> | Equation | Roots | Stable? |
> |---|---|---|
> | $x'' + 3x' + 2x = \sin t$ | $-1$, $-2$ | yes ($b, k > 0$) |
> | $x'' + 4x' + 4x = 0$ | $-2$ (double) | yes |
> | $x'' + 2x' + 5x = 0$ | $-1 \pm 2i$ | yes |
> | $x'' + 4x = 0$ | $\pm 2i$ | no ($b = 0$): bounded but not decaying |
> | $x'' - x' + 2x = 0$ | $\tfrac12 \pm \tfrac{\sqrt7}{2}i$ | no ($b < 0$): growing oscillation |
> | $x'' + x' - 2x = 0$ | $1$, $-2$ | no ($k < 0$): one growing mode $e^t$ |
>
> And a trap: $x'' + 3x' + 2x = e^{t}$ is a *stable* equation, even though its particular solution $\dfrac{1}{p(1)}e^t = \tfrac16e^t$ grows. Stability asks whether the *free* motion dies out; it does not ask whether the response to the input stays small. A system can be stable and still respond hugely to a large or growing input.

### Higher-order equations

The root-form criterion is unchanged: the equation $p(D)x = f$ of order $n$ is stable iff all roots of $p$ have negative real part. A criterion in terms of coefficients is more delicate. The course states that stability implies all coefficients positive (for $a_0 > 0$) but the converse fails for $n \ge 3$, and gives the **Routh–Hurwitz conditions** (positivity of $n$ determinants made from the coefficients) without proof. A cubic that shows the converse failing is $s^3 + s^2 + s + 2$: every coefficient is positive, but its roots are about $-1.353$ and $0.177 \pm 1.203i$, the pair having positive real part. So $x''' + x'' + x' + 2x = 0$ has solutions that grow like $e^{0.177t}$. We will not use Routh–Hurwitz further; Chapter 15 returns to stability through poles.

<!-- visual:f8-4 -->

The figure shows the stability criterion for $x'' + bx' + 4x = 0$. On the left, the complex plane with the left half shaded; the roots for different $b$ are dots. For $b = -1$ both roots are in the right half-plane, for $b = 0$ they sit on the imaginary axis at $\pm 2i$, for $b = 1$ they have crossed into the left half-plane. On the right, the solution with $x(0) = 1$, $x'(0) = 0$ for those three values: a growing oscillation, a steady oscillation and a decaying one. Notice that the transition happens exactly when the roots cross the imaginary axis, at $b = 0$.

## 8.11 Transient and steady state

### The real problem

A stable system, started and driven sinusoidally, settles into a rhythm. What is that rhythm, how fast does the system reach it, and what remains of the start?

### The theorem

> **Theorem 8.11 (steady-state periodic solution).** Let $p(D)x = B\cos\omega t$ be stable. Then every solution has the form $x = x_p + x_h$ with $x_p = \dfrac{B}{|p(i\omega)|}\cos(\omega t - \varphi)$ from (8.4) and $x_h \to 0$. Moreover $x_p$ is the *only* periodic solution.

*Proof.* Stability means no root of $p$ lies on the imaginary axis, so $p(i\omega) \neq 0$ and $x_p$ from (8.4) exists. The first statement is then Theorem 8.2 together with (8.8). For uniqueness we use one fact: *a periodic function that tends to 0 is identically zero*, because if $f(t_0) = c \neq 0$ then $f(t_0 + nP) = c$ for every whole number $n$, which contradicts $f \to 0$. Now let $y$ be any periodic solution, with period $T$, and put $w = y - x_p$. Then $w$ solves the homogeneous equation, so $w \to 0$. From $y(t + T) = y(t)$ we get $u(t) := x_p(t + T) - x_p(t) = w(t) - w(t + T)$, which tends to 0. But $u$ is periodic (with period $2\pi/\omega$, like $x_p$; if $\omega = 0$ then $x_p$ is constant and $u \equiv 0$ at once), so $u \equiv 0$ by the fact above. Hence $w(t + T) = w(t)$ for all $t$: $w$ is periodic and tends to 0, so $w \equiv 0$, and $y = x_p$. ∎

The point is the contrast: for a stable system, *any* initial condition leads to the same eventual rhythm, and the initial conditions only decide how the system gets there.

> **Worked example 8.15: from rest to steady state**
>
> Solve $x'' + 2x' + 5x = 5\cos 2t$ with rest initial conditions $x(0) = 0$, $x'(0) = 0$. By Theorem 8.10 the equation is stable ($b = 2 > 0$, $k = 5 > 0$). The roots of $p(s) = s^2 + 2s + 5$ are $-1 \pm 2i$, so the transient is $x_h = e^{-t}(a\cos 2t + c\sin 2t)$.
>
> *Steady state.* $p(2i) = 1 + 4i$ and $z_p = \dfrac{5}{1 + 4i}e^{2it} = \dfrac{5(1 - 4i)}{17}(\cos 2t + i\sin 2t)$, so
>
> $x_p = \dfrac{5}{17}(\cos 2t + 4\sin 2t)$.
>
> Its amplitude is $\dfrac{5\sqrt{17}}{17} = \dfrac{5}{\sqrt{17}} \approx 1.2127$ (the gain times 5: $\tfrac{1}{\sqrt{17}} \approx 0.2425$ times 5), and $x_p(0) = \tfrac{5}{17}$, $x_p'(0) = \tfrac{5}{17}\cdot 8 = \tfrac{40}{17}$.
>
> *Initial conditions.* We need $x_h(0) = -x_p(0) = -\tfrac{5}{17}$, so $a = -\tfrac{5}{17}$. The derivative of the transient is $x_h' = e^{-t}\bigl((-a + 2c)\cos 2t + (-c - 2a)\sin 2t\bigr)$, so $x_h'(0) = -a + 2c = -x_p'(0) = -\tfrac{40}{17}$. Substitute $a$: $\tfrac{5}{17} + 2c = -\tfrac{40}{17}$, so $c = -\tfrac{45}{34}$.
>
> $x(t) = \tfrac{5}{17}(\cos 2t + 4\sin 2t) - e^{-t}\!\left(\tfrac{5}{17}\cos 2t + \tfrac{45}{34}\sin 2t\right)$.
>
> *The same equation from another start:* $x(0) = 3$, $x'(0) = -2$ gives $a = 3 - \tfrac{5}{17} = \tfrac{46}{17}$ and $-a + 2c = -2 - \tfrac{40}{17} = -\tfrac{74}{17}$, so $2c = -\tfrac{74}{17} + \tfrac{46}{17} = -\tfrac{28}{17}$ and $c = -\tfrac{14}{17}$. The two solutions differ at first, but each contains the same $x_p$, and the transient dies like $e^{-t}$: at $t = 5$ the factor is $e^{-5} \approx 0.0067$.

<!-- visual:f8-5 -->

The figure draws both solutions of Worked example 8.15 together with the steady state (dashed). Look at the left edge, where the curves start at different heights and slopes, and then at how they merge into the same sinusoid within a few time units. The merging is the transience theorem made visible.

**How long does the transient last?** For underdamped motion the transient is $e^{-pt}$ times a bounded oscillation, with $p = b/2m$, the decay rate of Chapter 7. After $T$ time units its amplitude envelope has shrunk by the factor $e^{-pT}$; after $T = \ln 100/p$ the envelope is below 1% of its starting size. For $p = 1$ that is about 4.6 time units. Within the underdamped range, larger damping gives a shorter transient (because $p = b/2m$ grows with $b$), but (Proposition 8.7) a smaller steady-state amplitude as well. This does not continue for ever: Chapter 7 showed that the decay rate is largest at critical damping and *falls* again for overdamped systems, whose slow root creeps towards 0. For $m = 1$, $k = 4$ the rate is $2$ at $b = 4$ but only $4 - 2\sqrt3 \approx 0.536$ at $b = 8$.

**When there is no steady state.** If the equation is not stable, the particular solution still exists (as long as $p(i\omega) \neq 0$), but it is no longer the long-term behaviour. For $x'' - 2x' + 5x = \cos t$, whose roots are $1 \pm 2i$, the ERF gives $x_p$ with $p(i) = 4 - 2i$, a perfectly good sinusoid. But the homogeneous solutions $e^{t}(c_1\cos 2t + c_2\sin 2t)$ grow, so any solution other than $x_p$ itself eventually looks nothing like it. The course notes make the same point for first-order equations whose homogeneous solution does not decay: "in this case it does not make sense to talk about the steady-state solution".

The last experiment of the chapter puts the three pieces of the solution (the steady state, the transient and their sum) on one graph and lets you change the system and the initial conditions.

<!-- visual:i8-2 -->

## 8.12 Exercises

1. **(Concept)** Let $p(D)$ be a constant-coefficient operator. Suppose $x_1$ solves $p(D)x = e^{t}$, $x_2$ solves $p(D)x = e^{-t}$ and $x_3$ solves $p(D)x = 0$. (a) For each of $x_1 + x_2$, $x_1 - x_2$, $2x_1 + 3x_3$ and $x_1 + x_2 + x_3$, say which input $q(t)$ the function solves $p(D)x = q(t)$ for. (b) Take $p(D) = D + 1$ and $x_1 = \tfrac12e^{t}$. Show that $x_1^2$ does *not* solve $p(D)x = e^{2t}$, and say what this tells you about the limits of superposition.
2. **(Computation)** Let $p(s) = s^2 - 3s + 2$. Compute $p(D)$ applied to $e^{3t}$, $e^{t}$, $t$ and $\sin t$. Check the first answer by applying $(D - 1)(D - 2)$ in two steps.
3. **(Computation)** Solve $x'' + 6x' + 8x = 35e^{3t}$ with $x(0) = 0$ and $x'(0) = 1$. Check both initial conditions.
4. **(Computation)** Find the general solution of $x''' + 3x'' + 3x' + x = 16e^{t}$. (Hint: factor $p(s)$.)
5. **(Computation)** (Adapted from the course's $x'' + 8x' + 7x = 9\cos 2t$.) Find a particular solution of $x'' + 8x' + 7x = 4\cos 3t$ in both forms, $a\cos 3t + c\sin 3t$ and $A\cos(3t - \varphi)$. Give $A$ and $\varphi$ numerically. Explain from $p(3i)$ why $\varphi > \pi/2$.
6. **(Computation)** Find a particular solution of $x'' + 2x' + 7x = 10\sin 2t$. Write it as $a\sin 2t + c\cos 2t$ and as $A\sin(2t - \varphi)$.
7. **(Computation)** For $x'' + x' + 2x = \cos\omega t$ (the course's example system), compute $p(i\omega)$, the gain, the phase lag and the time lag $\varphi/\omega$ for $\omega = 0$, $1$, $\sqrt2$ and $2$.
8. **(Computation)** (a) Adapted from the course's Unit 2 exam: the system $x'' + 2x' + 8x = 8y$ has input signal $y$. Compute the complex gain $H(2)$, the gain and the phase lag at $\omega = 2$. Find the steady-state response to $y = 3\cos 2t$. Is the mass's amplitude larger or smaller than the input amplitude? (b) (Adapted from Part I extra problems.) Find the periodic solution of $x''' + x = 2\cos t$ in amplitude-phase form, and give the gain and the phase lag. Does the output lead or lag?
9. **(Concept)** For $x'' + bx' + 2x = \cos 2t$ with $b$ starting at 1 and increasing, what happens to the amplitude of $x_p$ and to the phase lag? Compute both at $b = 1$ and $b = 3$. Why is the answer for the phase lag different from the course's quiz for $x'' + bx' + 2x = \cos t$?
10. **(Computation)** A cart of mass $m = 2$ kg is joined to a wall by a spring with $k = 50$ N/m, no damper, and pushed by $F_{\text{ext}} = 10\cos 3t$. (a) Find the particular solution and the general solution. (b) Find the solution with $x(0) = x'(0) = 0$. (c) Find the signed gain for a push at $\omega = 7$. (d) What is the particular solution for the push $10\cos 5t$?
11. **(Computation)** (a) Find the general real solution of $x'' + 8x' + 7x = 12e^{-7t}$. (b) Find a particular solution of $x'' + 16x = 8\cos 4t$ using a complex replacement and the resonant response formula.
12. **(Proof)** Let $p(s) = ms^2 + bs + k$. (a) Show by direct differentiation that $p(D)(te^{at}) = \bigl(p(a)t + p'(a)\bigr)e^{at}$, and deduce the resonant response formula. (b) Show that $p(D)(t^2e^{at}) = \bigl(p(a)t^2 + 2p'(a)t + 2m\bigr)e^{at}$, and deduce the formula for a double root.
13. **(Derivation)** Starting from $x_p = \operatorname{Re}\bigl[B\,e^{i\omega t}/p(i\omega)\bigr]$ with $p(s) = ms^2 + bs + k$, derive the rectangular formula $x_p = B\,\dfrac{(k - m\omega^2)\cos\omega t + b\omega\sin\omega t}{(k - m\omega^2)^2 + b^2\omega^2}$. Test it on Worked example 8.6.
14. **(Proof)** Prove, using only the quadratic formula, that for $m = 1$ the equation $x'' + bx' + kx = r(t)$ is stable if and only if $b > 0$ and $k > 0$. (Treat separately $b^2 < 4k$ and $b^2 \ge 4k$.)
15. **(Concept)** Compute the characteristic roots and decide stability: (a) $x'' + 6x' + 5x = \cos t$; (b) $x'' + 6x' + 9x = 0$; (c) $x'' + 9x = \cos 2t$; (d) $x'' - 6x' + 10x = 0$; (e) $4x'' + 4x' + x = e^{t}$, and find its particular solution; (f) $x'' + 2x' - 3x = 0$.
16. **(Computation)** Find the general solution of $x'' + 4x' + 3x = 6 + 16e^{t} + 10\cos t$ and then the solution with $x(0) = x'(0) = 0$. The equation is stable; does the solution approach a steady-state periodic solution? Explain.
17. **(Application)** A series RLC circuit with $L = 1$ H, $R = 4\ \Omega$, $C = 0.04$ F is driven by $E(t) = 2\cos 3t$ volts, so the capacitor charge satisfies $q'' + 4q' + 25q = 2\cos 3t$. (a) Is the circuit stable? (b) Find the steady-state charge in amplitude-phase and in rectangular form. (c) Find the gain and the time lag. (d) Find the steady-state current $I = q'$ and its amplitude. (e) How long until the transient is below 1% of its initial size?
18. **(Application)** (Adapted from Question 3(a) of the Unit 2 exam.) A mass $m = 2$ and a damper $b = 3$ are driven at $\omega = 4$ by the force $\cos 4t$. For which spring constant $k$ is the gain largest? Prove your answer, and compute the largest gain. Does this $k$ also maximise the gain over $\omega$ for the system with this $k$?

### Solutions

> **Solution 8.1**
>
> (a) By superposition III the combination $c_1x_1 + c_2x_2 + c_3x_3$ solves the equation with input $c_1e^t + c_2e^{-t} + 0$. So $x_1 + x_2$ solves the input $e^t + e^{-t}$; $x_1 - x_2$ solves $e^t - e^{-t}$; $2x_1 + 3x_3$ solves $2e^t$ (the $x_3$ adds nothing); $x_1 + x_2 + x_3$ solves $e^t + e^{-t}$.
>
> (b) $p(D)x_1 = x_1' + x_1 = \tfrac12e^t + \tfrac12e^t = e^t$ ✓. Now $x_1^2 = \tfrac14e^{2t}$ and $p(D)x_1^2 = \tfrac14\cdot 2e^{2t} + \tfrac14e^{2t} = \tfrac34e^{2t}$, not $e^{2t}$. Linearity only covers sums and constant multiples; the product of solutions is not a solution of anything simple, because $p(D)$ is a linear operator and $(x_1)^2$ is not a linear function of $x_1$.

> **Solution 8.2**
>
> $p(D) = D^2 - 3D + 2$. By the substitution rule $p(D)e^{rt} = p(r)e^{rt}$.
>
> - $e^{3t}$: $p(3) = 9 - 9 + 2 = 2$, so $p(D)e^{3t} = 2e^{3t}$.
> - $e^t$: $p(1) = 1 - 3 + 2 = 0$, so $p(D)e^t = 0$.
> - $t$ (not an exponential): $Dt = 1$, $D^2t = 0$, so $p(D)t = 0 - 3 + 2t = 2t - 3$.
> - $\sin t$: $D\sin t = \cos t$, $D^2\sin t = -\sin t$, so $p(D)\sin t = -\sin t - 3\cos t + 2\sin t = \sin t - 3\cos t$.
>
> Check of the first: $(D - 2)e^{3t} = 3e^{3t} - 2e^{3t} = e^{3t}$; then $(D - 1)e^{3t} = 3e^{3t} - e^{3t} = 2e^{3t}$ ✓.

> **Solution 8.3**
>
> $p(s) = s^2 + 6s + 8 = (s + 2)(s + 4)$. Since $p(3) = 9 + 18 + 8 = 35 \neq 0$, the ERF gives $x_p = \dfrac{35}{35}e^{3t} = e^{3t}$. The homogeneous roots are $-2$, $-4$, so $x = e^{3t} + c_1e^{-2t} + c_2e^{-4t}$.
>
> $x(0) = 1 + c_1 + c_2 = 0$, so $c_1 + c_2 = -1$. $x'(0) = 3 - 2c_1 - 4c_2 = 1$, so $c_1 + 2c_2 = 1$. Subtracting the first from the second: $c_2 = 2$, hence $c_1 = -3$.
>
> $x = e^{3t} - 3e^{-2t} + 2e^{-4t}$. Check: $x(0) = 1 - 3 + 2 = 0$ ✓; $x'(0) = 3 + 6 - 8 = 1$ ✓.

> **Solution 8.4**
>
> $p(s) = s^3 + 3s^2 + 3s + 1 = (s + 1)^3$ (binomial expansion). So $p(1) = 8 \neq 0$ and $x_p = \dfrac{16}{8}e^t = 2e^t$. Check: every derivative of $2e^t$ is $2e^t$, so the left side is $2 + 6 + 6 + 2 = 16$ times $e^t$ ✓. The root $-1$ has multiplicity 3 (Chapter 7), so the homogeneous solution is $(c_1 + c_2t + c_3t^2)e^{-t}$.
>
> $x = 2e^t + (c_1 + c_2t + c_3t^2)e^{-t}$.

> **Solution 8.5**
>
> $p(s) = s^2 + 8s + 7$ and $p(3i) = -9 + 24i + 7 = -2 + 24i$. So $z_p = \dfrac{4}{-2 + 24i}e^{3it}$. Multiply by the conjugate: $\dfrac{4(-2 - 24i)}{4 + 576} = \dfrac{-8 - 96i}{580} = \dfrac{-2 - 24i}{145}$.
>
> Rectangular form: $\operatorname{Re}\bigl[(-2 - 24i)(\cos 3t + i\sin 3t)\bigr] = -2\cos 3t + 24\sin 3t$ (the $i\cdot i$ term gives $+24\sin 3t$), so $x_p = \dfrac{-2\cos 3t + 24\sin 3t}{145}$.
>
> Amplitude-phase form: $|p(3i)| = \sqrt{4 + 576} = \sqrt{580} = 2\sqrt{145}$, so $A = \dfrac{4}{2\sqrt{145}} = \dfrac{2}{\sqrt{145}} \approx 0.1661$. The point $(-2, 24)$ lies in the second quadrant, so $\varphi = \pi - \tan^{-1}12 \approx 3.1416 - 1.4877 = 1.6539$ rad.
>
> Consistency: $A\cos\varphi = \dfrac{2}{\sqrt{145}}\cdot\dfrac{-2}{2\sqrt{145}} = -\dfrac{2}{145}$ and $A\sin\varphi = \dfrac{2}{\sqrt{145}}\cdot\dfrac{24}{2\sqrt{145}} = \dfrac{24}{145}$, matching the coefficients of $\cos 3t$ and $\sin 3t$.
>
> Since $\operatorname{Re}p(3i) = 7 - 9 = -2 < 0$, the driving frequency $3$ is above the natural frequency $\sqrt7 \approx 2.646$ (Section 8.7), so the point is in the second quadrant and $\varphi$ lies between $\pi/2$ and $\pi$.

> **Solution 8.6**
>
> $p(2i) = -4 + 4i + 7 = 3 + 4i$, $|p| = 5$. The sine input $10\sin 2t$ is the imaginary part of $10e^{2it}$, so $z_p = \dfrac{10}{3 + 4i}e^{2it}$ and $x_p = \operatorname{Im}z_p$. Now $\dfrac{10}{3 + 4i} = \dfrac{10(3 - 4i)}{25} = \dfrac{6 - 8i}{5}$, and $\operatorname{Im}\bigl[(6 - 8i)(\cos 2t + i\sin 2t)\bigr] = 6\sin 2t - 8\cos 2t$. So $x_p = \dfrac{6\sin 2t - 8\cos 2t}{5}$, that is $a = 6/5$ (for $\sin$) and $c = -8/5$ (for $\cos$).
>
> Amplitude-phase form: $A = 10/5 = 2$ and $\varphi = \operatorname{Arg}(3 + 4i) = \tan^{-1}(4/3) \approx 0.9273$, so $x_p = 2\sin(2t - \varphi)$, since $2\sin(2t - \varphi) = 2\cos\varphi\sin 2t - 2\sin\varphi\cos 2t = \tfrac65\sin 2t - \tfrac85\cos 2t$ ✓.
>
> Check: $x_p'' = -4x_p$, so $x_p'' + 7x_p = 3x_p = \tfrac{18\sin 2t - 24\cos 2t}{5}$; and $2x_p' = 2\cdot\tfrac{12\cos 2t + 16\sin 2t}{5} = \tfrac{24\cos 2t + 32\sin 2t}{5}$. The sum is $\tfrac{50\sin 2t}{5} = 10\sin 2t$ ✓.

> **Solution 8.7**
>
> $p(i\omega) = (2 - \omega^2) + i\omega$.
>
> - $\omega = 0$: $p = 2$. Gain $\tfrac12$, phase lag $0$, time lag $0$.
> - $\omega = 1$: $p = 1 + i$, $|p| = \sqrt2$. Gain $1/\sqrt2 \approx 0.7071$, phase lag $\pi/4 \approx 0.7854$, time lag $0.7854$.
> - $\omega = \sqrt2$: $p = i\sqrt2$. Gain $1/\sqrt2 \approx 0.7071$, phase lag $\pi/2 \approx 1.5708$, time lag $(\pi/2)/\sqrt2 \approx 1.1107$.
> - $\omega = 2$: $p = -2 + 2i$, $|p| = 2\sqrt2$. Gain $1/(2\sqrt2) \approx 0.3536$, phase lag $\operatorname{Arg}(-2 + 2i) = 3\pi/4 \approx 2.3562$, time lag $3\pi/8 \approx 1.1781$.
>
> The phase lag increases from 0 towards $\pi$, passing $\pi/2$ at $\omega_0 = \sqrt2$. The gain at $\omega = 1$ equals that at $\sqrt2$, and in between it is larger: at $\omega = 1.2$, $p = 0.56 + 1.2i$, $|p| = 1.3242$ and $g = 0.7552$. So the gain is not monotonic: it rises and falls again (Chapter 10).

> **Solution 8.8**
>
> (a) $p(s) = s^2 + 2s + 8$, $p(2i) = -4 + 4i + 8 = 4 + 4i$. The complex gain of $x'' + 2x' + 8x = 8y$ is $H(2) = \dfrac{8}{4 + 4i} = \dfrac{2}{1 + i} = \dfrac{2(1 - i)}{2} = 1 - i = \sqrt2\,e^{-i\pi/4}$. So the gain is $\sqrt2 \approx 1.4142$ and the phase lag is $\pi/4$ (because $H = |H|e^{-i\varphi}$). For $y = 3\cos 2t$: $x_p = 3\sqrt2\cos(2t - \pi/4)$, of amplitude $4.243 > 3$: the mass swings farther than the input. In rectangular form $x_p = 3\operatorname{Re}[(1 - i)(\cos 2t + i\sin 2t)] = 3(\cos 2t + \sin 2t)$; check: $x_p'' = -4x_p$, so $x_p'' + 8x_p = 4x_p = 12(\cos 2t + \sin 2t)$; $2x_p' = 2\cdot 3(-2\sin 2t + 2\cos 2t) = 12(\cos 2t - \sin 2t)$; the sum is $24\cos 2t = 8\cdot 3\cos 2t$ ✓.
>
> (b) $p(s) = s^3 + 1$, $p(i) = i^3 + 1 = -i + 1 = 1 - i$. $z_p = \dfrac{2}{1 - i}e^{it} = \dfrac{2(1 + i)}{2}e^{it} = (1 + i)e^{it} = \sqrt2\,e^{i(t + \pi/4)}$, so $x_p = \sqrt2\cos(t + \pi/4)$. The gain is $1/|1 - i| = 1/\sqrt2$, and the phase lag is $\operatorname{Arg}(1 - i) = -\pi/4$. The lag is negative: the output *leads* the input by $\pi/4$. (The course states the same gain and lag.)

> **Solution 8.9**
>
> $p(2i) = -4 + 2bi + 2 = -2 + 2bi$, so $|p| = 2\sqrt{1 + b^2}$ and the amplitude of $x_p$ is $\dfrac{1}{2\sqrt{1 + b^2}}$, which decreases as $b$ increases. The point $(-2, 2b)$ is in the second quadrant, so $\varphi = \pi - \tan^{-1}b$ (the angle from the negative real axis is $\tan^{-1}(2b/2) = \tan^{-1}b$).
>
> $b = 1$: amplitude $\tfrac{1}{2\sqrt2} = 0.3536$; $\varphi = \pi - \pi/4 = 2.3562$.
>
> $b = 3$: amplitude $\tfrac{1}{2\sqrt{10}} = 0.1581$; $\varphi = \pi - \tan^{-1}3 = 3.1416 - 1.2490 = 1.8925$.
>
> So the amplitude decreases and the phase lag also *decreases*. In the quiz, $\omega = 1 < \omega_0 = \sqrt2$, the real part of $p(i) = 1 + bi$ is positive, the point is in the first quadrant and moving it up *increases* the angle. Here $\omega = 2 > \sqrt2$, the real part is negative, the point is in the second quadrant and moving it up *decreases* the angle (Proposition 8.7(c)).

> **Solution 8.10**
>
> $\omega_0 = \sqrt{k/m} = \sqrt{25} = 5$, and the equation is $2x'' + 50x = 10\cos 3t$.
>
> (a) $p(3i) = 2(-9) + 50 = 32$, so $x_p = \dfrac{10}{32}\cos 3t = \dfrac{5}{16}\cos 3t$. Check: $2x_p'' + 50x_p = (-18 + 50)\cdot\tfrac{5}{16}\cos 3t = 10\cos 3t$ ✓. The general solution is $x = c_1\cos 5t + c_2\sin 5t + \tfrac{5}{16}\cos 3t$.
>
> (b) $x(0) = c_1 + \tfrac{5}{16} = 0$ gives $c_1 = -\tfrac{5}{16}$; $x'(0) = 5c_2 = 0$ gives $c_2 = 0$ (the derivative of the cosine term is $0$ at $t = 0$). So $x = \tfrac{5}{16}(\cos 3t - \cos 5t)$.
>
> (c) $\omega = 7$: $p(7i) = 2(-49) + 50 = -48$, so the signed gain is $-1/48$ and $x_p = -\tfrac{10}{48}\cos 7t = -\tfrac{5}{24}\cos 7t$: in antiphase with the push (phase lag $\pi$).
>
> (d) $\omega = \omega_0 = 5$: pure resonance. By (8.7), $x_p = \dfrac{B}{2m\omega_0}t\sin\omega_0t = \dfrac{10}{2\cdot 2\cdot 5}t\sin 5t = \tfrac12t\sin 5t$. Check with $p(s) = 2(s^2 + 25)$: $p'(5i) = 4\cdot 5i = 20i$, and $\operatorname{Re}\bigl[10te^{5it}/(20i)\bigr] = \tfrac12t\sin 5t$ ✓.

> **Solution 8.11**
>
> (a) $p(s) = s^2 + 8s + 7 = (s + 1)(s + 7)$, so $p(-7) = 49 - 56 + 7 = 0$ and the ERF fails. $p'(s) = 2s + 8$ and $p'(-7) = -6 \neq 0$, so the RRF gives $x_p = \dfrac{12}{-6}te^{-7t} = -2te^{-7t}$. The general solution is $x = -2te^{-7t} + c_1e^{-7t} + c_2e^{-t}$.
>
> (b) $z'' + 16z = 8e^{4it}$, $p(s) = s^2 + 16$, $p(4i) = -16 + 16 = 0$, $p'(s) = 2s$ and $p'(4i) = 8i \neq 0$. RRF: $z_p = \dfrac{8te^{4it}}{8i} = -i\,te^{4it} = -it(\cos 4t + i\sin 4t) = t\sin 4t - it\cos 4t$. So $x_p = \operatorname{Re}z_p = t\sin 4t$. Check: $x_p' = \sin 4t + 4t\cos 4t$, $x_p'' = 8\cos 4t - 16t\sin 4t$, so $x_p'' + 16x_p = 8\cos 4t$ ✓.

> **Solution 8.12**
>
> (a) $D(te^{at}) = e^{at} + ate^{at} = (1 + at)e^{at}$. $D^2(te^{at}) = ae^{at} + a(1 + at)e^{at} = (2a + a^2t)e^{at}$. Then
>
> $p(D)(te^{at}) = m(2a + a^2t)e^{at} + b(1 + at)e^{at} + kte^{at} = \bigl[t(ma^2 + ba + k) + (2ma + b)\bigr]e^{at}$.
>
> Since $p(a) = ma^2 + ba + k$ and $p'(a) = 2ma + b$, this is $(p(a)t + p'(a))e^{at}$ ✓. If $p(a) = 0$ and $p'(a) \neq 0$, then $p(D)(te^{at}) = p'(a)e^{at}$, and so $p(D)\bigl(Bte^{at}/p'(a)\bigr) = Be^{at}$: the RRF.
>
> (b) $D(t^2e^{at}) = (2t + at^2)e^{at}$ and $D^2(t^2e^{at}) = (2 + 2at)e^{at} + a(2t + at^2)e^{at} = (2 + 4at + a^2t^2)e^{at}$. So $p(D)(t^2e^{at})$ equals $e^{at}$ times $m(2 + 4at + a^2t^2) + b(2t + at^2) + kt^2 = t^2(ma^2 + ba + k) + t(4ma + 2b) + 2m = p(a)t^2 + 2p'(a)t + 2m$ ✓. If $p(a) = p'(a) = 0$ (a double root) this is $2m\,e^{at} = p''(a)e^{at}$, since $p'' = 2m$. So $x_p = Bt^2e^{at}/p''(a)$ solves $p(D)x = Be^{at}$ ✓.

> **Solution 8.13**
>
> Write $\dfrac{1}{p(i\omega)} = \dfrac{1}{R + ib\omega}$ with $R = k - m\omega^2$. Multiply by the conjugate: $\dfrac{R - ib\omega}{R^2 + b^2\omega^2}$. Then
>
> $\operatorname{Re}\bigl[(R - ib\omega)(\cos\omega t + i\sin\omega t)\bigr] = R\cos\omega t + b\omega\sin\omega t$
>
> (the product $-ib\omega\cdot i\sin\omega t = +b\omega\sin\omega t$). Multiplying by $B/(R^2 + b^2\omega^2)$ gives the formula.
>
> Test on $x'' + 6x' + 10x = 5\cos 2t$: $R = 10 - 4 = 6$, $b\omega = 12$, $R^2 + b^2\omega^2 = 36 + 144 = 180$. So $x_p = \tfrac{5}{180}(6\cos 2t + 12\sin 2t) = \tfrac{\cos 2t + 2\sin 2t}{6}$, exactly the result of Worked example 8.6 ✓. Also, at $b = 0$ the formula reduces to $B\cos\omega t/(k - m\omega^2)$, the undamped result of Section 8.8 ✓.

> **Solution 8.14**
>
> The roots are $r_\pm = \dfrac{-b \pm \sqrt{b^2 - 4k}}{2}$.
>
> *Case $b^2 < 4k$.* The roots are complex with real part $-b/2$. Here $k > b^2/4 \ge 0$, so $k > 0$ automatically. Stable iff $-b/2 < 0$ iff $b > 0$. So stable iff ($b > 0$ and $k > 0$), because $k > 0$ is automatic in this case.
>
> *Case $b^2 \ge 4k$.* The roots are real and $r_+ \ge r_-$, so stable iff $r_+ < 0$, that is $\sqrt{b^2 - 4k} < b$. If this holds then $b > 0$ (a square root is non-negative, so $b > \sqrt{\cdot} \ge 0$) and, squaring (both sides non-negative), $b^2 - 4k < b^2$, that is $k > 0$. Conversely if $b > 0$ and $k > 0$, then $0 \le b^2 - 4k < b^2$, so $\sqrt{b^2 - 4k} < b$ and $r_+ < 0$.
>
> In both cases: stable iff $b > 0$ and $k > 0$. ∎

> **Solution 8.15**
>
> (a) $s^2 + 6s + 5 = (s + 1)(s + 5)$: roots $-1$, $-5$. Stable.
>
> (b) $s^2 + 6s + 9 = (s + 3)^2$: double root $-3$. Stable.
>
> (c) $s^2 + 9$: roots $\pm 3i$, real part 0. Not stable (the free solutions $\cos 3t$, $\sin 3t$ do not decay, though they are bounded). The input $\cos 2t$ is irrelevant to the verdict.
>
> (d) $s^2 - 6s + 10 = (s - 3)^2 + 1$: roots $3 \pm i$. Not stable ($b < 0$; growing oscillation $e^{3t}\cos t$).
>
> (e) $4s^2 + 4s + 1 = (2s + 1)^2$: double root $-\tfrac12$. Stable ($4 > 0$, $4 > 0$, $1 > 0$). The particular solution: $p(1) = 4 + 4 + 1 = 9$, so $x_p = \tfrac19e^t$, which grows. The system is stable, but this response grows because the input does.
>
> (f) $s^2 + 2s - 3 = (s + 3)(s - 1)$: roots $-3$ and $1$. Not stable ($k < 0$; the mode $e^t$ grows).

> **Solution 8.16**
>
> $p(s) = s^2 + 4s + 3 = (s + 1)(s + 3)$. Use superposition III on the three inputs.
>
> - Input 6 (that is $6e^{0t}$): $p(0) = 3$, so $x_1 = 6/3 = 2$.
> - Input $16e^t$: $p(1) = 8$, so $x_2 = 2e^t$.
> - Input $10\cos t$: $p(i) = -1 + 4i + 3 = 2 + 4i$, and $\dfrac{10}{2 + 4i} = \dfrac{10(2 - 4i)}{20} = 1 - 2i$. So $\operatorname{Re}\bigl[(1 - 2i)(\cos t + i\sin t)\bigr] = \cos t + 2\sin t =: x_3$.
>
> $x_p = 2 + 2e^t + \cos t + 2\sin t$, and the general solution is $x = x_p + c_1e^{-t} + c_2e^{-3t}$.
>
> Initial conditions: $x_p(0) = 2 + 2 + 1 + 0 = 5$, $x_p'(0) = 2 + (0 + 2) = 4$ (since $x_p' = 2e^t - \sin t + 2\cos t$). Then $c_1 + c_2 = -5$ and $-c_1 - 3c_2 = -4$, i.e. $c_1 + 3c_2 = 4$. Subtract: $2c_2 = 9$, $c_2 = \tfrac92$, $c_1 = -\tfrac{19}{2}$.
>
> $x = 2 + 2e^t + \cos t + 2\sin t - \tfrac{19}{2}e^{-t} + \tfrac92e^{-3t}$. Check: $x(0) = 5 - 9.5 + 4.5 = 0$ ✓, $x'(0) = 4 + 9.5 - 13.5 = 0$ ✓.
>
> The equation is stable ($b = 4$, $k = 3$), so the transient $c_1e^{-t} + c_2e^{-3t}$ dies away. But the input contains the growing term $16e^t$, so the response contains $2e^t$ and grows without bound: there is no steady-state *periodic* solution, because the input is not periodic. Theorem 8.11 required a purely sinusoidal input.

> **Solution 8.17**
>
> (a) $p(s) = s^2 + 4s + 25 = (s + 2)^2 + 21$, roots $-2 \pm i\sqrt{21}$ with real part $-2 < 0$. Stable (as always when the resistance $R$ is positive).
>
> (b) $p(3i) = -9 + 12i + 25 = 16 + 12i$, $|p| = \sqrt{256 + 144} = 20$. The amplitude is $2/20 = 0.1$ (coulombs, for these numbers) and $\varphi = \tan^{-1}(12/16) = \tan^{-1}(3/4) \approx 0.6435$ rad. So $q_p = 0.1\cos(3t - 0.6435)$. Rectangular form from Exercise 13 (where the letter $R$ meant $k - m\omega^2$, not the resistance; here $k - m\omega^2 = 25 - 9 = 16$): $b\omega = 12$, $(k - m\omega^2)^2 + b^2\omega^2 = 400$, so $q_p = \tfrac{2}{400}(16\cos 3t + 12\sin 3t) = 0.08\cos 3t + 0.06\sin 3t$. (Check: $\sqrt{0.08^2 + 0.06^2} = 0.1$ ✓.)
>
> (c) Gain $= 1/20 = 0.05$ coulombs per volt. Time lag $\varphi/\omega = 0.6435/3 \approx 0.2145$ seconds.
>
> (d) $I = q_p' = -0.3\sin(3t - 0.6435) = 0.3\cos(3t - 0.6435 + \pi/2)$, so its amplitude is $0.3$ amperes, which is $\omega$ times the charge amplitude; the current leads the charge by a quarter-cycle.
>
> (e) The transient decays like $e^{-pt}$ with $p = R/2L = 2$. It is below 1% when $e^{-2t} < 0.01$, that is $t > \ln 100/2 \approx 2.30$ seconds.

> **Solution 8.18**
>
> $p(i\omega) = (k - m\omega^2) + ib\omega = (k - 32) + 12i$ at $\omega = 4$, so the gain is $g(k) = \dfrac{1}{\sqrt{(k - 32)^2 + 144}}$. The denominator is smallest when $(k - 32)^2$ is smallest, and since a square is $\ge 0$ with equality only at $k = 32$, the gain is largest exactly at $k = m\omega^2 = 32$, whatever $b$ is: $(k - m\omega^2)^2 + b^2\omega^2 \ge b^2\omega^2$ with equality iff $k = m\omega^2$. The largest gain is $1/(b\omega) = 1/12 \approx 0.0833$. For comparison, $k = 20$ gives $1/\sqrt{144 + 144} = 1/\sqrt{288} \approx 0.0589$.
>
> For $k = 32$ the natural frequency is $\omega_0 = \sqrt{32/2} = 4$, equal to the driving frequency ("tuning the spring to the driver"). But the second question is a different optimisation, over $\omega$ with $k$ fixed. Minimise $F(\omega) = (k - m\omega^2)^2 + b^2\omega^2$: $F'(\omega) = -4m\omega(k - m\omega^2) + 2b^2\omega = 0$ gives $\omega^2 = k/m - b^2/(2m^2) = 16 - \tfrac98 = 14.875$, so $\omega \approx 3.857$. This is *slightly below* the natural frequency 4: for $k = 32$ the gain is larger at $\omega = 3.857$ than at $\omega = 4$ (with $g = 1/\sqrt{F}$, $F(3.857) = (32 - 29.75)^2 + 9\cdot 14.875 = 5.0625 + 133.875 = 138.94$, so $g \approx 0.0848 > 0.0833$). So the answer is no: $k = m\omega^2$ maximises over $k$, not over $\omega$.

## 8.13 Summary

A forced second-order equation $p(D)x = q(t)$ is solved in two independent parts, by superposition: the general solution of the homogeneous equation (Chapter 7), plus *one* particular solution found from the input. The notation $p(D)$, where $D = d/dt$, packs the equation and its characteristic polynomial together, and its key property is the substitution rule $p(D)e^{rt} = p(r)e^{rt}$.

- **Superposition.** I: combinations of homogeneous solutions are solutions. II: $x = x_p + x_h$, and every solution has this form. III: a combination of inputs gives the same combination of particular solutions.
- **Exponential response formula.** $p(D)x = Be^{at}$ has the particular solution $x_p = Be^{at}/p(a)$ provided $p(a) \neq 0$. It works for real or complex $a$ and for every order.
- **Sinusoidal input.** Replace $B\cos\omega t$ by $Be^{i\omega t}$, apply the ERF with $a = i\omega$, take the real part: $x_p = \dfrac{B}{|p(i\omega)|}\cos(\omega t - \varphi)$ with $\varphi = \operatorname{Arg}p(i\omega)$ (use $\operatorname{Im}$ for $\sin$). This needs real coefficients.
- **Gain and phase lag.** The complex gain is $H(\omega) = 1/p(i\omega)$; gain $g = |H| = 1/|p(i\omega)|$, phase lag $\varphi = -\arg H = \operatorname{Arg}p(i\omega)$. For $mx'' + bx' + kx$: $p(i\omega) = (k - m\omega^2) + ib\omega$, $\varphi \in [0, \pi]$, and $\varphi = \pi/2$ at $\omega_0 = \sqrt{k/m}$.
- **Damping.** Increasing $b$ always lowers the gain. It raises the phase lag below $\omega_0$ and lowers it above $\omega_0$.
- **Resonance.** If $p(a) = 0$ the ERF divides by zero. The generalized formula $x_p = Bt^{\nu}e^{at}/p^{(\nu)}(a)$ takes its place; for a simple root, $x_p = Bte^{at}/p'(a)$. The undamped oscillator driven at $\omega_0$ has $x_p = \dfrac{B}{2m\omega_0}t\sin\omega_0t$, growing linearly.
- **Stability.** A system is stable if all free solutions tend to 0, iff all characteristic roots have negative real part, iff (for second order, $m > 0$) $b > 0$ and $k > 0$. The forcing plays no role. For a stable system with sinusoidal input every solution is the steady-state periodic solution $x_p$ plus a decaying transient, and $x_p$ is the only periodic solution.

What this chapter does not do: how the gain *peaks* near $\omega_0$ as a function of $\omega$ (resonance, bandwidth, Bode-type plots and RLC circuits) is the subject of Chapter 10; the proof of the generalized ERF by the operator method and the method of undetermined coefficients are Chapter 9; periodic inputs that are not sinusoids need Fourier series (Chapter 11).

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ . Materials used, from Unit II (Second Order Constant Coefficient Linear Equations), Sessions 14 and 15:

- Lectures (the 18.03 lecture transcripts labelled 2006 in the course corpus): Lecture 12 (inhomogeneous second-order equations and the solution structure) and Lecture 13 (the exponential input theorem, its proof by the substitution rule $p(D)e^{\alpha x} = p(\alpha)e^{\alpha x}$, and complex replacement).
- Session 14 course notes: Introduction; Superposition (Superposition I and II, the proof of II); Exponential Input (the method of optimism and the Exponential Response Formula); Sinusoidal Input; The Simple Harmonic Oscillator; Generalized Exponential Response Formula; the exercise on the Resonant Response Formula.
- Session 15 course notes: Introduction; Stability (the definition, the root-form and coefficient-form criteria, higher-order equations and the Routh–Hurwitz conditions); p(D) Notation (the transience theorem, gain, phase lag, complex gain); Example; the quizzes "Damping and Phase Lag" and "Damping and Amplitude".
- Practice Problems 11 (exponential and sinusoidal input) and 12 (gain and phase lag) with solutions, the two problem-solving videos on forced oscillators and on gain and phase lag, Problem Set 4 Parts I and II with solutions, the Part I extra problems of Session 15, and the Unit 2 exam (Questions 3(a) and 4) with solutions. The course web pages for Sessions 14 and 15 list the same readings.
- Adapted exercises (all solutions are the author's own): Exercise 5 (course example $x'' + 8x' + 7x = 9\cos 2t$, here with $4\cos 3t$), Exercise 8(a) (Unit 2 exam Question 4, with new numbers), Exercise 9 (the Damping quizzes), Exercise 11(a) and Worked example 8.11 (the Resonant Response Formula exercise $x'' + 8x' + 7x = 2e^{-t}$ and Problem Set 4 Part II, Problem 2), Worked example 8.13(b) (Problem Set 4 Part I, Problem 5), and Exercise 18 (Unit 2 exam, Question 3(a)). The equation $x''' + x = 2\cos t$ of Exercise 8(b) (Part I extra problem 1, used unchanged), the equation $x'' + x' + 2x = \cos t$ of Exercise 7, the numbers $m = 1$, $b = 3$, $k = 4$, $\omega = 1$ at the end of Worked example 8.8 (Practice Problems 12) and the numbers $m = 1$, $B = 1$, $\omega_n = 2$ of Worked example 8.10 are the course's own. All other numbers are original.

Beyond the course (author-created, not from the course): the proof of the coefficient criterion by the sum and product of the roots (Theorem 8.10; the course leaves the proof as an exercise), the proof of the generalized exponential response formula by differentiating the substitution rule with respect to $s$ (the course postpones its proof), the limit argument in Section 8.8 producing the resonant solution, the uniqueness proof in Theorem 8.11, Proposition 8.7(c) on the phase lag above the natural frequency, the remark that the course's sentence on undamped systems being stable conflicts with its own definition, the cubic counterexample $s^3 + s^2 + s + 2$, the third-quadrant example $s^3 + 2s^2 + s + 1$ in the warning of Section 8.5, the remark on decay rate beyond critical damping in Section 8.11 (from Chapter 7), Exercises 13, 16 and 17, the second question of Exercise 18 (optimising over $\omega$), and the specifications of the figures and the two interactives.
