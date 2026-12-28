## 13.1 A tool that turns calculus into algebra

The earlier chapters solved linear differential equations with constant coefficients by a toolkit of special tricks: characteristic roots for the homogeneous part, the exponential response formula and undetermined coefficients for sinusoidal or polynomial input, and, for switches and hammer blows, step functions, delta functions and convolution. Each trick works, but each has its own bookkeeping, and an input such as "a constant force for two seconds, then a kick" needs several of them at once.

Engineers wanted one machine that handles every case the same way. The machine that Lecture 19 of 18.03 introduces is the **Laplace transform**. It takes a function $f(t)$ of time and produces a function $F(s)$ of a new variable $s$. Differentiation in $t$ will become multiplication by $s$ (Chapter 14 proves this), so a differential equation in $t$ becomes an algebraic equation in $s$. We solve the algebra, and then we need a way back from $F(s)$ to $f(t)$.

That is why this chapter has two halves. The first half defines the transform, decides for which $s$ it exists, and builds a table of transforms of the functions we care about, including the delta function. The second half is about the way back: reading the table backwards, and rewriting a complicated $F(s)$ by *partial fractions* until every piece is in the table. The way back is where most of the arithmetic of Laplace-transform work is spent, so we practise it carefully, including Heaviside's cover-up shortcut.

Chapter 14 then uses everything built here to solve initial value problems. This chapter contains no differential equation to solve; its job is to make the transform and its inverse reliable.

### Where the definition comes from (supplementary motivation)

Lecture 19 of the 2006 recording of 18.03 starts by promising to tell the students up front where the transform comes from, and the answer is *power series*. This motivation is not needed to compute anything, but it removes the feeling that the definition fell from the sky, so we retell it.

A power series takes a list of numbers, the coefficients $a(0), a(1), a(2), \ldots$, and produces a function of $x$:

$$
A(x) = \sum_{n=0}^{\infty} a(n)\,x^{n}.
$$

If every coefficient is 1, the sum is $1 + x + x^2 + \cdots = 1/(1-x)$, but only for $|x| < 1$; for other $x$ the series does not converge, and the lecturer stresses that the formula is really a function with a restricted domain. If $a(n) = 1/n!$, the sum is $e^{x}$, valid for every $x$.

Now make the sum continuous. The list of coefficients becomes a function $f(t)$ of a continuous variable $t \ge 0$, and the sum over $n$ becomes an integral over $t$:

$$
\int_0^\infty f(t)\,x^{t}\,dt .
$$

Two cosmetic changes remain. Nobody likes to differentiate or integrate $x^t$; the pleasant base is $e$, so write $x = e^{\ln x}$ and $x^t = e^{t \ln x}$. And for the integral to have any chance of converging as $t \to \infty$ we need $0 < x < 1$, which makes $\ln x$ negative; call it $-s$, so that $s > 0$ and $x = e^{-s}$. Then $x^t = e^{-st}$ and the integral becomes

$$
F(s) = \int_0^\infty f(t)\,e^{-st}\,dt ,
$$

which is the Laplace transform. In the lecture's words, it is "the continuous analog of the summation of a power series".

> **Key idea: transform versus operator**
>
> An operator such as $D$ takes a function of $t$ to another function of $t$. A transform takes a function of $t$ to a function of a *different* variable $s$. In applications $t$ is time and $s$ is a kind of frequency (Section 13.3 makes this precise).

The analogy has limits: a power series needs the integers $n$ to be added up, while the integral weights every real $t \ge 0$, and the factor $x^{t}$ with $x = e^{-s}$ is a convenient choice, not a consequence of anything deeper. We use the analogy as a reason for the *shape* of the definition, nothing more. Exercise 19 checks numerically how close the sum and the integral are.

## 13.2 The definition

> **Definition 13.1 (Laplace transform)**
>
> Let $f(t)$ be a function defined for $t \ge 0^-$. Its Laplace transform is the function of $s$
>
> $(\mathcal{L}f)(s) = \int_{0^-}^{\infty} f(t)\,e^{-st}\,dt ,$
>
> defined for those values of $s$ (real or complex) for which the improper integral converges.

Everything in this definition deserves a comment, because the course is careful about each point.

**The set of $s$.** The integral is an improper integral, and it is a limit, $\lim_{T\to\infty}\int_{0^-}^{T}$. A limit may exist for some $s$ and not for others, so $(\mathcal{L}f)(s)$ only exists for some values of $s$. The set of such $s$ is the *region of convergence*, studied in Section 13.3. A function with no $s$ at all for which the integral converges has no Laplace transform.

**Complex $s$.** We allow $s$ to be a complex number $s = \alpha + i\beta$. Then $e^{-st} = e^{-\alpha t}(\cos\beta t - i\sin\beta t)$ is the complex exponential of Chapter 4, and the integral of a complex-valued function of the real variable $t$ is computed by integrating real and imaginary parts separately. Allowing complex $s$ is what makes the transforms of sines and cosines come out in one line (Section 13.4).

**The lower limit $0^-$.** The symbol $0^-$ means "just before time zero", the same convention as in the convolution integral of Chapter 12. It is needed so that a delta function sitting at $t = 0$ is *inside* the interval of integration: $\int_{0^-}^{\infty}\delta(t)\,e^{-st}\,dt = 1$. If we integrated from $0^+$ instead, the delta function would be missed and its transform would be 0. The course notes warn that many textbooks omit $0^-$ and then state rules that are inconsistent with their own definition. Where no delta function (or other generalized function) is present, nothing changes between $0^-$ and $0$, and the course writes the lower limit simply as $0$. We do the same, and we write $0^-$ whenever a delta function could be hiding at the origin.

**Only $t \ge 0$ matters.** Since the integral starts at $0^-$, the transform ignores everything the function does for $t < 0$. Two functions that agree for $t \ge 0$ have the same transform, whatever they do before. This is natural for differential equations that start at a definite moment, but it means the transform can never reveal the past, a point that returns in Section 13.7.

### Notation

Writing $(\mathcal{L}f)(s)$ every time is heavy, so the course uses these conventions.

- A capital letter names the transform of the matching lower-case function: $F = \mathcal{L}f$, $G = \mathcal{L}g$, and so on.
- If the function has no name, write the formula: $\mathcal{L}(t^2)$ for the transform of $t^2$.
- To transform a modified function write the modification inside: $\mathcal{L}(f(t-a))$ is the transform of $f$ shifted to the right by $a$.
- Parentheses are dropped freely: $\mathcal{L}f(s) = F(s) = \mathcal{L}(f(t))(s) = \mathcal{L}(t^2)(s)$ when $f(t) = t^2$.

Lecture 19 adds a warning worth remembering: the capital-letter notation cannot express every rule (a rule that changes the function *before* transforming needs a formula inside $\mathcal{L}$). The notation $\mathcal{L}(\ldots)$ always works.

### Linearity

The transform of a sum is the sum of the transforms, and constants come out.

> **Theorem 13.1 (linearity)**
>
> If $\mathcal{L}f$ and $\mathcal{L}g$ exist at $s$ and $c_1, c_2$ are constants, then $\mathcal{L}(c_1 f + c_2 g)(s) = c_1 (\mathcal{L}f)(s) + c_2 (\mathcal{L}g)(s)$.

**Proof.** For every $T$ the integral over $[0^-, T]$ is linear: $\int_{0^-}^{T}(c_1 f + c_2 g)e^{-st}\,dt = c_1\int_{0^-}^{T} f e^{-st}\,dt + c_2\int_{0^-}^{T} g e^{-st}\,dt$. Let $T \to \infty$. Both integrals on the right converge by assumption, and a limit of a linear combination is the linear combination of the limits. ∎

Linearity is used in nearly every line of this chapter. It lets us transform a polynomial term by term and, in the second half, split $F(s)$ into simple pieces and invert each piece separately.

## 13.3 First computations and the region of convergence

### Two transforms from the definition

We compute two transforms with an explicit limit, as the course does, so that no step is hidden.

**The constant function.** Let $f(t) = 1$. Then

$$
F(s) = \int_0^\infty e^{-st}\,dt = \lim_{T\to\infty}\left[\frac{e^{-st}}{-s}\right]_0^{T} = \lim_{T\to\infty}\frac{e^{-sT} - 1}{-s}.
$$

Take $s$ real and nonzero. If $s > 0$ then $e^{-sT} \to 0$, and the limit is $\dfrac{0 - 1}{-s} = \dfrac1s$. If $s < 0$ then $e^{-sT} = e^{|s|T} \to \infty$ and the limit does not exist. If $s = 0$ the integrand is the constant 1, and $\int_0^T 1\,dt = T \to \infty$ again diverges. Hence

$$
\mathcal{L}(1) = \frac1s \quad\text{for } s > 0 .
$$

**The exponential.** Let $f(t) = e^{at}$ with $a$ a real number. Combine the exponents, $e^{at}e^{-st} = e^{(a-s)t}$:

$$
F(s) = \int_0^\infty e^{(a-s)t}\,dt = \lim_{T\to\infty}\frac{e^{(a-s)T} - 1}{a - s}.
$$

If $s > a$ the exponent $(a-s)T$ tends to $-\infty$, so $e^{(a-s)T} \to 0$ and the limit is $\dfrac{-1}{a-s} = \dfrac{1}{s-a}$. If $s < a$ the exponential grows, and for $s = a$ the integrand is 1; both diverge. Hence

$$
\mathcal{L}(e^{at}) = \frac{1}{s-a} \quad\text{for } s > a .
$$

Setting $a = 0$ gives the first result again, a consistency check.

> **Worked example 13.1: a transform from the definition, with a numerical check**
>
> Find $\mathcal{L}(e^{3t})$, and test the answer at $s = 5$.
>
> Here $a = 3$, so $\mathcal{L}(e^{3t}) = \dfrac{1}{s-3}$ for $s > 3$. At $s = 5$ the formula gives $\dfrac{1}{2} = 0.5$.
>
> Check by computing the integral directly: $\displaystyle\int_0^T e^{3t}e^{-5t}\,dt = \int_0^T e^{-2t}\,dt = \frac{1 - e^{-2T}}{2}$. For $T = 10$ this is $\dfrac{1 - e^{-20}}{2} = 0.49999999897\ldots$, and it tends to $0.5$ as $T \to \infty$. At $s = 2 < 3$ the same calculation gives $\int_0^T e^{t}\,dt = e^{T} - 1$, which grows without bound: the transform does not exist there.

### Why the region matters: what the integrand does

The next figure shows the integrand $e^{at}e^{-st}$ for $a = 1$ and three values of $s$. Look at how the area under the curve behaves as the right edge $T$ moves to the right.

<!-- visual:f13-1 -->

For $s = 3$ the curve $e^{-2t}$ dies quickly and the total area is finite, namely $1/(s-a) = 1/2$. For $s = 1$ the curve is the constant 1, and the area up to $T$ is just $T$. For $s = 0.5$ the curve $e^{0.5t}$ grows, and the area explodes. The boundary between convergence and divergence is exactly $s = a$. The interactive below lets you do the same experiment with other functions and read off the running value of the integral.

<!-- visual:i13-1 -->

### Complex $s$ and the right half-plane

The course repeats the constant-function computation for complex $s = \alpha + i\beta$:

$$
\int_0^T e^{-st}\,dt = \frac{1 - e^{-\alpha T}(\cos\beta T - i\sin\beta T)}{s}.
$$

The size of $e^{-\alpha T}(\cos\beta T - i\sin\beta T)$ is $e^{-\alpha T}$, because $\cos^2 + \sin^2 = 1$. It tends to 0 when $\alpha > 0$, and it blows up when $\alpha < 0$. (When $\alpha = 0$ the term just goes around the unit circle forever and has no limit.) So the transform of 1 is $1/s$ exactly when the *real part* of $s$ is positive:

$$
\mathcal{L}(1) = \frac1s, \qquad \operatorname{Re}(s) > 0 .
$$

The imaginary part $\beta$ is irrelevant for convergence; it only rotates the integrand. Therefore the region of convergence, in the complex plane with $\operatorname{Re}(s)$ on the horizontal axis and $\operatorname{Im}(s)$ on the vertical axis, is a **right half-plane**. The same argument gives $\mathcal{L}(e^{at}) = 1/(s-a)$ for $\operatorname{Re}(s) > a$, and for a complex exponent $z$, $\mathcal{L}(e^{zt}) = 1/(s-z)$ for $\operatorname{Re}(s) > \operatorname{Re}(z)$ (Exercise 2).

<!-- visual:f13-2 -->

**Why call $s$ a frequency.** For $s = a + i\omega$, $e^{st} = e^{at}(\cos\omega t + i\sin\omega t)$. The imaginary part $\omega$ of $s$ is an actual angular frequency of oscillation, and the real part $a$ is a growth rate. The course therefore calls $s$ the *complex frequency*. The transform measures how much of each complex exponential $e^{st}$ the function contains, which is the idea Chapter 14 will use to read stability off the poles of $F(s)$.

### Which functions have a transform?

If the improper integral converges for no $s$, there is no transform. The course's example is $f(t) = e^{t^2}$. For any fixed $s$ the product $e^{t^2 - st}$ eventually grows faster than any exponential, so $\int_0^\infty e^{t^2-st}\,dt$ diverges for every $s$.

The functions we meet in differential equations are far better behaved, and one definition captures it.

> **Definition 13.2 (exponential order, piecewise continuity)**
>
> A function $f$ has **exponential order $a$** if there are numbers $a$ and $M$ with $|f(t)| < M e^{at}$ for all $t \ge 0$. It is **piecewise continuous** if it is continuous except at finitely many points of any finite interval, and at those points it has a jump of finite height.

The functions $1$, $\cos\omega t$ and $\sin\omega t$ are bounded, so they have exponential order $0$. The function $e^{at}$ has order $a$. The course also lists $t^n$ as having order 0; taken literally that is slightly loose, because $t^n$ is unbounded. What is true is that $t^n e^{-\varepsilon t}$ is bounded for every $\varepsilon > 0$, so $t^n$ has exponential order $\varepsilon$ for every $\varepsilon > 0$, and the theorem below then gives convergence for every $s$ with $\operatorname{Re}(s) > 0$. A square wave is piecewise continuous.

> **Theorem 13.2 (existence of the transform)**
>
> If $f$ is piecewise continuous and of exponential order $a$, then $\mathcal{L}f(s)$ converges for every $s$ with $\operatorname{Re}(s) > a$.

**Proof.** Suppose $\operatorname{Re}(s) > a$ and $|f(t)| < Me^{at}$. Write $s = (a + \alpha) + ib$ with $\alpha > 0$ (so $\alpha = \operatorname{Re}(s) - a$). Since $|e^{-ibt}| = 1$,

$$
\left|f(t)e^{-st}\right| = \left|f(t)\,e^{-(a+\alpha)t}\,e^{-ibt}\right| = |f(t)|\,e^{-(a+\alpha)t} < M e^{at}e^{-(a+\alpha)t} = M e^{-\alpha t}.
$$

The integral $\int_0^\infty Me^{-\alpha t}\,dt = M/\alpha$ is finite, so the Laplace integral converges absolutely, hence converges. Piecewise continuity guarantees that the integral over each finite interval exists. ∎

The same estimate gives a bonus: $|F(s)| \le M/(\operatorname{Re}(s) - a)$. So for an ordinary function of exponential order, $F(s) \to 0$ as $\operatorname{Re}(s) \to \infty$. We will use this in Section 13.8, where it explains why partial fractions require a *proper* fraction.

> **Warning: the theorem is one-directional**
>
> It says exponential order is *sufficient* for a transform. It does not say the region $\operatorname{Re}(s) > a$ is exactly where the integral converges. For $f(t) = e^{-t}\cos(e^{t})$, for instance, $|f(t)| \le e^{-t}$, so the theorem guarantees convergence for $\operatorname{Re}(s) > -1$. But the substitution $u = e^{t}$ turns the integral into $\int_1^\infty u^{-s-2}\cos u\,du$, which converges for every $\operatorname{Re}(s) > -2$ (like $\int_1^\infty \cos u\,du/u$, because the positive and negative arches of the cosine cancel more and more completely). The theorem only guarantees a half-plane that is always safe.

### Analytic continuation: the formula outlives its region

The formula $F(s) = 1/s$ makes sense for every $s \ne 0$, although the integral only converges for $\operatorname{Re}(s) > 0$. The course calls the process of extending $F$ beyond its region of convergence *analytic continuation*, and in 18.03 it always means the same simple thing: extend the formula to the complex plane minus the zeros of the denominator. After the transform has been computed in its region of convergence, we use the formula everywhere except at those excluded points. That is what happens when we divide by $s - a$ or multiply by $e^{-as}$ in the rest of the chapter.

A numerical caution: the integral does not equal $1/s$ outside the region (it diverges there). The extended formula is a convenient *definition* of $F$, and it is justified because a function of $s$ that is smooth in the complex sense has only one smooth extension. We state this fact without proof; the course does not prove it either.

> **Worked example 13.2: a transform with no restriction on $s$**
>
> Let $f(t) = 1$ for $0 < t < 2$ and $f(t) = 0$ for $t > 2$ (a box of height 1 and width 2). Find $F(s)$ and its region of convergence.
>
> The integrand vanishes beyond $t = 2$, so the "improper" integral is an ordinary one over $[0, 2]$:
>
> $F(s) = \int_0^2 e^{-st}\,dt = \left[\frac{e^{-st}}{-s}\right]_0^2 = \frac{1 - e^{-2s}}{s}, \qquad s \ne 0 .$
>
> The integral over a finite interval of a bounded function exists for every $s$, so the region of convergence is the whole plane. At $s = 0$ the formula looks like 0 over 0, but the integral gives $\int_0^2 1\,dt = 2$, and indeed $\lim_{s\to 0}(1 - e^{-2s})/s = 2$. At $s = 1$: $F(1) = 1 - e^{-2} = 0.8647$ to four decimals.
>
> Compare this with $\mathcal{L}(1) = 1/s$, which exists only for $\operatorname{Re}(s) > 0$: cutting the function off at $t = 2$ removed the divergence entirely.

## 13.4 Growing the table: powers, sines, cosines and the s-shift

The definition is the only tool we have, but the integrals for $t^n$ and for sines need integration by parts, which is slow. The course instead derives three more entries and then one rule that multiplies the supply of entries. After this section the table has everything needed for constant-coefficient differential equations with polynomial, exponential and sinusoidal terms.

### Powers of $t$

> **Theorem 13.3 (powers)**
>
> For every integer $n \ge 0$, $\mathcal{L}(t^n) = \dfrac{n!}{s^{n+1}}$, valid for $\operatorname{Re}(s) > 0$.

**Proof.** The case $n = 0$ is $\mathcal{L}(1) = 1/s = 0!/s^{1}$. Take $n \ge 1$ and integrate by parts with $u = t^n$, $dv = e^{-st}\,dt$, so $du = nt^{n-1}\,dt$ and $v = e^{-st}/(-s)$:

$$
\mathcal{L}(t^n) = \int_0^\infty t^n e^{-st}\,dt = \left[\frac{t^n e^{-st}}{-s}\right]_0^\infty + \frac{n}{s}\int_0^\infty t^{n-1}e^{-st}\,dt .
$$

For $\operatorname{Re}(s) > 0$ the boundary term is zero: at $t = 0$ because of the factor $t^n$ (for $n \ge 1$), and as $t \to \infty$ because the exponential $e^{-\operatorname{Re}(s)\,t}$ beats any power of $t$. The remaining integral is $\mathcal{L}(t^{n-1})$. This is a reduction formula:

$$
\mathcal{L}(t^n) = \frac{n}{s}\,\mathcal{L}(t^{n-1}).
$$

Apply it repeatedly, starting from $\mathcal{L}(1) = 1/s$: $\mathcal{L}(t) = \frac1s\cdot\frac1s = \frac{1}{s^2}$, $\mathcal{L}(t^2) = \frac2s\cdot\frac{1}{s^2} = \frac{2}{s^3}$, $\mathcal{L}(t^3) = \frac3s\cdot\frac{2}{s^3} = \frac{3\cdot 2}{s^4} = \frac{6}{s^4}$, and in general, by induction on $n$, $\mathcal{L}(t^n) = \frac{n}{s}\cdot\frac{(n-1)!}{s^{n}} = \frac{n!}{s^{n+1}}$. ∎

*Numerical sanity check.* At $s = 2$ the formula gives $\mathcal{L}(t^3) = 6/2^4 = 0.375$. The integral $\int_0^{40} t^3 e^{-2t}\,dt$ evaluates to $0.375$ to many digits (the tail beyond $t = 40$ is below $10^{-30}$).

A pattern to remember: *a higher power of $t$ gives a higher power of $1/s$*. The course comes back to this when explaining resonance in Section 13.7.

### Cosine and sine, using complex exponentials

We already know $\mathcal{L}(e^{at}) = 1/(s-a)$, and the derivation did not use that $a$ was real: for a complex exponent $z$ the same computation gives $1/(s-z)$ for $\operatorname{Re}(s) > \operatorname{Re}(z)$. Take $z = i\omega$ with $\omega$ real. By Euler's formula, $e^{i\omega t} = \cos\omega t + i\sin\omega t$, and by linearity

$$
\mathcal{L}(\cos\omega t) + i\,\mathcal{L}(\sin\omega t) = \mathcal{L}(e^{i\omega t}) = \frac{1}{s - i\omega}.
$$

To separate real and imaginary parts, multiply numerator and denominator by the conjugate $s + i\omega$, which turns the denominator into the real number $(s - i\omega)(s + i\omega) = s^2 + \omega^2$:

$$
\frac{1}{s - i\omega}\cdot\frac{s + i\omega}{s + i\omega} = \frac{s + i\omega}{s^2 + \omega^2} = \frac{s}{s^2 + \omega^2} + i\,\frac{\omega}{s^2 + \omega^2}.
$$

For *real* $s > 0$ the transforms $\mathcal{L}(\cos\omega t)$ and $\mathcal{L}(\sin\omega t)$ are real numbers (integrals of real functions), so comparing real and imaginary parts gives

$$
\mathcal{L}(\cos\omega t) = \frac{s}{s^2 + \omega^2}, \qquad \mathcal{L}(\sin\omega t) = \frac{\omega}{s^2 + \omega^2}, \qquad \operatorname{Re}(s) > 0 .
$$

For complex $s$ the comparison of real and imaginary parts is not available, because then $\mathcal{L}(\cos\omega t)$ is itself a complex number. Use both exponentials instead: $\cos\omega t = \frac12\left(e^{i\omega t} + e^{-i\omega t}\right)$, and each exponential has a purely imaginary exponent, so its transform formula holds for $\operatorname{Re}(s) > 0$. By linearity, for every such $s$,

$$
\mathcal{L}(\cos\omega t) = \frac12\left(\frac{1}{s - i\omega} + \frac{1}{s + i\omega}\right) = \frac12\cdot\frac{(s + i\omega) + (s - i\omega)}{s^2 + \omega^2} = \frac{s}{s^2+\omega^2},
$$

and in the same way $\sin\omega t = \frac{1}{2i}\left(e^{i\omega t} - e^{-i\omega t}\right)$ gives $\frac{1}{2i}\cdot\frac{2i\omega}{s^2+\omega^2} = \frac{\omega}{s^2+\omega^2}$. So the formulas hold on the whole half-plane $\operatorname{Re}(s) > 0$, which is also what Theorem 13.2 predicts because both functions have exponential order 0. If you prefer a derivation that never mentions complex numbers, two integrations by parts give a pair of linear equations for the two integrals; Exercise 8 asks you to carry it out.

*Sanity check.* At $\omega = 2$, $s = 1$: $\mathcal{L}(\cos 2t) = 1/5 = 0.2$ and $\mathcal{L}(\sin 2t) = 2/5 = 0.4$; numerical integration of $\int_0^{60}\cos(2t)e^{-t}\,dt$ and $\int_0^{60}\sin(2t)e^{-t}\,dt$ returns $0.2$ and $0.4$. As $\omega \to 0$, $\mathcal{L}(\cos\omega t) \to s/s^2 = 1/s = \mathcal{L}(1)$, as it must.

The hyperbolic functions follow from the exponential formula by linearity. For $k > 0$,

$$
\mathcal{L}(\cosh kt) = \tfrac12\left(\frac{1}{s-k} + \frac{1}{s+k}\right) = \frac{s}{s^2 - k^2}, \qquad \mathcal{L}(\sinh kt) = \tfrac12\left(\frac{1}{s-k} - \frac{1}{s+k}\right) = \frac{k}{s^2 - k^2},
$$

valid for $\operatorname{Re}(s) > k$, which is the region where both exponential pieces converge. Note the sign: $s^2 + \omega^2$ for trigonometric functions and $s^2 - k^2$ for hyperbolic ones.

### The s-shift rule

The most productive rule of the chapter multiplies the function by an exponential.

> **Theorem 13.4 (s-shift)**
>
> If $F(s) = \mathcal{L}f(s)$ has region of convergence $\operatorname{Re}(s) > a$ and $z$ is any complex number, then $\mathcal{L}\left(e^{zt}f(t)\right)(s) = F(s - z)$, with region of convergence $\operatorname{Re}(s) > a + \operatorname{Re}(z)$.

**Proof.** Combine the exponentials inside the integral:

$$
\mathcal{L}(e^{zt}f(t)) = \int_0^\infty e^{zt}f(t)\,e^{-st}\,dt = \int_0^\infty f(t)\,e^{-(s-z)t}\,dt = F(s - z).
$$

The last integral is the definition of $F$ evaluated at the number $s - z$, so it converges when $\operatorname{Re}(s - z) > a$. ∎

Multiplying by $e^{zt}$ in the time domain *shifts the graph of $F$ sideways* in the $s$-plane. The name "s-shift" refers to that.

Special cases, obtained by combining the rule with $\mathcal{L}(\cos\omega t)$ and $\mathcal{L}(\sin\omega t)$:

$$
\mathcal{L}(e^{zt}\cos\omega t) = \frac{s - z}{(s - z)^2 + \omega^2}, \qquad \mathcal{L}(e^{zt}\sin\omega t) = \frac{\omega}{(s - z)^2 + \omega^2}, \qquad \mathcal{L}(t^n e^{at}) = \frac{n!}{(s-a)^{n+1}} .
$$

The third formula is the s-shift applied to $t^n$ with $z = a$ real; its region is $\operatorname{Re}(s) > a$.

**Consistency checks.** The course recommends testing a new rule against entries already known. Take $f = 1$ in the s-shift: $\mathcal{L}(e^{zt}\cdot 1) = 1/(s - z)$, which is the exponential entry. Take $n = 0$ in $n!/s^{n+1}$: $0!/s = 1/s$, the entry for the constant. Take $z = 0$ in the cosine-times-exponential formula: it reduces to $s/(s^2 + \omega^2)$. Every special case lands on a known entry, which is evidence that no sign has been lost.

> **Worked example 13.3: a damped sine, two ways**
>
> Find $\mathcal{L}(e^{-2t}\sin 5t)$.
>
> *By the s-shift.* Here $f(t) = \sin 5t$ with $F(s) = 5/(s^2 + 25)$ and $z = -2$. Then $\mathcal{L}(e^{-2t}\sin 5t) = F(s+2) = \dfrac{5}{(s+2)^2 + 25}$, valid for $\operatorname{Re}(s) > -2$.
>
> *By complex exponentials.* Write $e^{-2t}\sin 5t = \dfrac{1}{2i}\left(e^{(-2+5i)t} - e^{(-2-5i)t}\right)$. Linearity and $\mathcal{L}(e^{zt}) = 1/(s-z)$ give
>
> $\frac{1}{2i}\left(\frac{1}{s + 2 - 5i} - \frac{1}{s + 2 + 5i}\right) = \frac{1}{2i}\cdot\frac{(s + 2 + 5i) - (s + 2 - 5i)}{(s+2)^2 + 25} = \frac{1}{2i}\cdot\frac{10i}{(s+2)^2 + 25} = \frac{5}{(s+2)^2 + 25}.$
>
> Both routes agree, as they must. At $s = 1$: $\dfrac{5}{9 + 25} = \dfrac{5}{34} = 0.14706$ to five decimals, and numerical integration of $\int_0^{40} e^{-2t}\sin(5t)e^{-t}\,dt$ returns the same value.

> **Worked example 13.4: a polynomial times an exponential**
>
> Find $\mathcal{L}\left(e^{2t}(t^2 - 3t + 4)\right)$.
>
> First transform the polynomial: $\mathcal{L}(t^2 - 3t + 4) = \dfrac{2}{s^3} - \dfrac{3}{s^2} + \dfrac{4}{s} = F(s)$, for $\operatorname{Re}(s) > 0$. The s-shift with $z = 2$ replaces $s$ by $s - 2$:
>
> $\mathcal{L}\left(e^{2t}(t^2 - 3t + 4)\right) = \frac{2}{(s-2)^3} - \frac{3}{(s-2)^2} + \frac{4}{s-2}, \qquad \operatorname{Re}(s) > 2 .$
>
> At $s = 4$ this equals $\dfrac{2}{8} - \dfrac{3}{4} + \dfrac{4}{2} = 0.25 - 0.75 + 2 = 1.5$. Check: the integral $\int_0^{60} e^{2t}(t^2 - 3t + 4)e^{-4t}\,dt = \int_0^{60}(t^2 - 3t + 4)e^{-2t}\,dt = 1.5$, since $\mathcal{L}(t^2 - 3t + 4)$ at $s = 2$ is $\frac{2}{8} - \frac{3}{4} + 2$.

## 13.5 The delta function has a transform too

Chapter 12 introduced the unit impulse $\delta(t)$ and its sifting property: integrating $\delta(t - a)$ against a continuous function $g$ gives $g(a)$ whenever $a$ is inside the interval of integration. The Laplace transform is an integral, so the delta function can be fed straight into the definition. This is the reason the definition uses $0^-$.

> **Theorem 13.5 (transform of the delta function)**
>
> $\mathcal{L}(\delta(t)) = 1$, and for $a > 0$, $\mathcal{L}(\delta(t - a)) = e^{-as}$. Both hold for every $s$.

**Proof.** The function $e^{-st}$ is continuous in $t$. Use the sifting property on the interval $[0^-, \infty)$. The point $t = 0$ lies inside this interval, which is exactly the purpose of the $0^-$, and for $a > 0$ the point $t = a$ lies inside it too:

$$
\mathcal{L}(\delta(t)) = \int_{0^-}^{\infty}\delta(t)\,e^{-st}\,dt = e^{-s\cdot 0} = 1,
\qquad
\mathcal{L}(\delta(t - a)) = \int_{0^-}^{\infty}\delta(t - a)\,e^{-st}\,dt = e^{-sa}. \ ∎
$$

Setting $a = 0$ in the second formula recovers the first, so the two are consistent. No restriction on $s$ is needed because the integrand is "zero except at one point", so there is no tail to converge; the table lists the region as "all $s$".

Two remarks. First, $F(s) = 1$ does *not* tend to 0 as $\operatorname{Re}(s)\to\infty$, unlike the transform of an ordinary function of exponential order (the bound after Theorem 13.2). The delta function is not an ordinary function, so the bound does not apply. (For $\delta(t - a)$ with $a > 0$ the transform $e^{-as}$ does tend to 0 as $s \to +\infty$ along the real axis; only the case $a = 0$ breaks the pattern.) Second, a delta function at a positive time $a$ is represented by an *exponential in $s$*: the delay in time has become a factor $e^{-as}$ in frequency, a fact Chapter 14 turns into the general t-translation rule.

> **Worked example 13.5: transforms containing impulses**
>
> (a) Find $\mathcal{L}\left(2\delta(t) - 3\delta(t - 4) + e^{-t}\right)$. By linearity and Theorem 13.5, the transform is $2 - 3e^{-4s} + \dfrac{1}{s+1}$, valid for $\operatorname{Re}(s) > -1$, which is the region of the one ordinary term.
>
> (b) Find $\mathcal{L}\left(e^{-3t}\delta(t - 2)\right)$. By the sifting property the product is a delta function whose strength is $e^{-3t}$ evaluated at $t = 2$: $e^{-3t}\delta(t-2) = e^{-6}\delta(t-2)$. So the transform is $e^{-6}e^{-2s}$. Directly: $\int_{0^-}^\infty e^{-3t}\delta(t-2)e^{-st}\,dt = e^{-(3+s)\cdot 2} = e^{-6}e^{-2s}$, the same. (Note that the s-shift rule would predict $e^{-2(s+3)}$, which is again $e^{-2s - 6}$; the two ways agree.)
>
> At $s = 1$ the answer to (a) is $2 - 3e^{-4} + \tfrac12 = 2.5 - 0.054947 = 2.4451$ to four decimals.

> **Warning: $0^-$ versus $0^+$**
>
> If the lower limit were $0^+$, then $\int_{0^+}^\infty\delta(t)e^{-st}\,dt = 0$, not 1. Everything the later chapters do with $\mathcal{L}(\delta) = 1$ — in particular, the fact that the transform of the unit impulse response is the transfer function — would then fail. The convention $0^-$ is what keeps the table consistent with Chapter 12.

## 13.6 The table in one place

The course gives two table sheets. Sheet 27 lists the definition, linearity and the s-shift under "already know", the derivative, translation, convolution and integration rules under "will learn in a future session", and a function table. Sheet 28 repeats the function table with the three repeated-quadratic entries added. The next table collects every function entry we have met or will prove in this chapter. The rules not yet proved (those involving $f'$, translation in $t$, convolution) belong to Chapter 14 and later.

| $f(t)$ | $F(s) = \mathcal{L}f$ | Region of convergence |
|---|---|---|
| $1$ | $1/s$ | $\operatorname{Re}(s) > 0$ |
| $e^{at}$ | $1/(s-a)$ | $\operatorname{Re}(s) > \operatorname{Re}(a)$ |
| $t^n$ | $n!/s^{n+1}$ | $\operatorname{Re}(s) > 0$ |
| $t^n e^{at}$ | $n!/(s-a)^{n+1}$ | $\operatorname{Re}(s) > \operatorname{Re}(a)$ |
| $\cos\omega t$ | $s/(s^2+\omega^2)$ | $\operatorname{Re}(s) > 0$ |
| $\sin\omega t$ | $\omega/(s^2+\omega^2)$ | $\operatorname{Re}(s) > 0$ |
| $e^{zt}\cos\omega t$ | $(s-z)/((s-z)^2+\omega^2)$ | $\operatorname{Re}(s) > \operatorname{Re}(z)$ |
| $e^{zt}\sin\omega t$ | $\omega/((s-z)^2+\omega^2)$ | $\operatorname{Re}(s) > \operatorname{Re}(z)$ |
| $\cosh kt$, $k > 0$ | $s/(s^2-k^2)$ | $\operatorname{Re}(s) > k$ |
| $\sinh kt$, $k > 0$ | $k/(s^2-k^2)$ | $\operatorname{Re}(s) > k$ |
| $\delta(t)$ | $1$ | all $s$ |
| $\delta(t-a)$, $a>0$ | $e^{-as}$ | all $s$ |
| $u(t-a)$, $a \ge 0$ | $e^{-as}/s$ | $\operatorname{Re}(s) > 0$ |
| $\dfrac{1}{2\omega^3}(\sin\omega t - \omega t\cos\omega t)$ | $1/(s^2+\omega^2)^2$ | $\operatorname{Re}(s) > 0$ |
| $\dfrac{t}{2\omega}\sin\omega t$ | $s/(s^2+\omega^2)^2$ | $\operatorname{Re}(s) > 0$ |
| $\dfrac{1}{2\omega}(\sin\omega t + \omega t\cos\omega t)$ | $s^2/(s^2+\omega^2)^2$ | $\operatorname{Re}(s) > 0$ |

The entry for the unit step $u(t-a)$ is on the course's "future session" list; it is one line from the definition, $\int_a^\infty e^{-st}\,dt = e^{-as}/s$ for $\operatorname{Re}(s) > 0$, so we state it now. The last three rows are proved in Section 13.7. The course sheets also mention, for completeness, entries such as $1/\sqrt{\pi t}$ and $t^{a}$ for non-integer $a$ that the course describes as "interesting, but not included"; we omit them.

> **Key idea: what you must be able to do**
>
> A transform needed in this course is found in exactly one of three ways: read from the table; assembled from table entries by linearity and the s-shift; or computed from the definition when the function is piecewise defined (Worked example 13.2). Always state the region of convergence, or at least check that the formula is being used in it.

## 13.7 The way back: inverse transforms by table lookup

Chapter 14 will turn a differential equation into an equation like $F(s) = \dfrac{\text{polynomial}}{\text{polynomial}}$. To finish the problem we need the function $f(t)$ whose transform is that $F(s)$. The notation is $\mathcal{L}^{-1}$:

$$
f = \mathcal{L}^{-1}(F) \quad\text{means}\quad \mathcal{L}f = F .
$$

**The inverse is only defined for $t > 0$, up to trivial changes.** Two functions that differ only at a few isolated points have the same integral, so they have the same transform; and, as noted in Section 13.2, the transform cannot see $t < 0$. So when we write $\mathcal{L}^{-1}(1/(s-2)) = e^{2t}$ we mean "for $t > 0$". The course stresses this by adding "for $t > 0$" in its solutions. The fact that, apart from such trivial differences, a transform determines its function (so that the inverse is well-defined) is a theorem we use without proof; Section 14.5 discusses the precise meaning of the inverse.

Because $\mathcal{L}$ is linear, so is $\mathcal{L}^{-1}$: $\mathcal{L}^{-1}(c_1F_1 + c_2F_2) = c_1\mathcal{L}^{-1}F_1 + c_2\mathcal{L}^{-1}F_2$. The method has two moves: *match* $F$ against a table entry, adjusting constants by linearity, and *shift*: if $F$ contains $s - z$ wherever the table has $s$, use the s-shift rule backwards, $\mathcal{L}^{-1}(G(s - z)) = e^{zt}g(t)$ where $g = \mathcal{L}^{-1}G$.

> **Worked example 13.6: four direct lookups**
>
> (a) $\mathcal{L}^{-1}\left(\dfrac{3}{s+4}\right)$. The entry $1/(s-a)$ with $a = -4$ and linearity give $3e^{-4t}$.
>
> (b) $\mathcal{L}^{-1}\left(\dfrac{5}{s^2+16}\right)$. The sine entry is $\omega/(s^2+\omega^2)$ with $\omega = 4$, which has a 4 in the numerator, so write $5 = \frac54\cdot 4$: the answer is $\frac54\sin 4t$.
>
> (c) $\mathcal{L}^{-1}\left(\dfrac{6}{s^4}\right)$. The power entry with $n = 3$ is $3!/s^4 = 6/s^4$, so the answer is $t^3$.
>
> (d) $\mathcal{L}^{-1}\left(\dfrac{7}{(s-1)^3}\right)$. The entry $\mathcal{L}(t^2e^{t}) = 2!/(s-1)^3 = 2/(s-1)^3$ (s-shift of $t^2$ with $z = 1$). Then $7 = \frac72\cdot 2$ gives $\frac72t^2e^{t}$.
>
> Check (b) by transforming back: $\mathcal{L}(\frac54\sin 4t) = \frac54\cdot\frac{4}{s^2+16} = \frac{5}{s^2+16}$.

### Completing the square

Many transforms involve an irreducible quadratic such as $s^2 + 4s + 13$. The table has $\omega/((s-z)^2+\omega^2)$ and $(s-z)/((s-z)^2+\omega^2)$, so we complete the square to put the denominator into the shifted form:

$$
s^2 + 4s + 13 = (s^2 + 4s + 4) + 9 = (s+2)^2 + 3^2 .
$$

Then the shift is $z = -2$ and the frequency is $\omega = 3$. **Careful with the numerator**: it must also be written in terms of $s + 2$, because the cosine entry has $s - z$ on top, not $s$.

> **Worked example 13.7: completing the square**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{3s+4}{s^2+4s+13}\right)$.
>
> The denominator is $(s+2)^2 + 9$. Write the numerator using $s + 2$: $3s + 4 = 3(s+2) - 2$. Then
>
> $\frac{3s+4}{s^2+4s+13} = 3\,\frac{s+2}{(s+2)^2+9} - \frac{2}{3}\cdot\frac{3}{(s+2)^2+9}.$
>
> The first fraction is $F(s+2)$ for $F(s) = s/(s^2+9)$, so it comes from $e^{-2t}\cos 3t$. The second is $G(s+2)$ for $G(s) = 3/(s^2+9)$, which comes from $e^{-2t}\sin 3t$. Hence
>
> $\mathcal{L}^{-1}\left(\frac{3s+4}{s^2+4s+13}\right) = e^{-2t}\left(3\cos 3t - \tfrac23\sin 3t\right), \qquad t > 0 .$
>
> Check by transforming: $3\cdot\dfrac{s+2}{(s+2)^2+9} - \dfrac23\cdot\dfrac{3}{(s+2)^2+9} = \dfrac{3s + 6 - 2}{(s+2)^2+9} = \dfrac{3s+4}{s^2+4s+13}$. At $t = 1$ the function equals $e^{-2}(3\cos 3 - \frac23\sin 3) = -0.4147$ to four decimals.

### Repeated quadratic factors: three more table entries

The table has three entries for $(s^2 + \omega^2)^2$ in the denominator.

$$
\mathcal{L}\!\left(\frac{\sin\omega t - \omega t\cos\omega t}{2\omega^3}\right) = \frac{1}{(s^2+\omega^2)^2}, \quad
\mathcal{L}\!\left(\frac{t\sin\omega t}{2\omega}\right) = \frac{s}{(s^2+\omega^2)^2}, \quad
\mathcal{L}\!\left(\frac{\sin\omega t + \omega t\cos\omega t}{2\omega}\right) = \frac{s^2}{(s^2+\omega^2)^2}.
$$

The course proves them by partial fractions with *complex* linear factors, and we follow it, because it is a first look at a technique we need anyway. Let $a$ be a nonzero complex number and decompose

$$
\frac{1}{(s-a)^2(s+a)^2} = \frac{A}{(s-a)^2} + \frac{B}{s-a} + \frac{C}{(s+a)^2} + \frac{D}{s+a}.
$$

To find $A$, multiply both sides by $(s-a)^2$: the left side becomes $\dfrac{1}{(s+a)^2}$, and on the right every term except $A$ still carries a factor $(s-a)$. Setting $s = a$ gives $A = \dfrac{1}{(2a)^2} = \dfrac{1}{4a^2}$. Multiplying by $(s+a)^2$ and setting $s = -a$ gives $C = \dfrac{1}{(-2a)^2} = \dfrac{1}{4a^2}$ in the same way. (Section 13.9 calls this shortcut the *cover-up method*.) Clearing denominators, the coefficient of $s^3$ on the right is $B + D$, and the left side is the constant 1, so $B + D = 0$. Setting $s = 0$ in the decomposition gives $\dfrac{1}{a^4} = \dfrac{A + C}{a^2} + \dfrac{D - B}{a} = \dfrac{1}{2a^4} + \dfrac{D-B}{a}$, so $D - B = \dfrac{1}{2a^3}$, and with $B + D = 0$ we get $D = \dfrac{1}{4a^3} = -B$. The table lookups $\mathcal{L}^{-1}(1/(s-a)^2) = te^{at}$ and $\mathcal{L}^{-1}(1/(s-a)) = e^{at}$ give

$$
\mathcal{L}^{-1}\left(\frac{1}{(s-a)^2(s+a)^2}\right) = \frac{1}{4a^2}\,t\left(e^{at} + e^{-at}\right) - \frac{1}{4a^3}\left(e^{at} - e^{-at}\right).
$$

Now put $a = i\omega$, so $(s-a)(s+a) = s^2 + \omega^2$, $a^2 = -\omega^2$, $a^3 = -i\omega^3$, $e^{at} + e^{-at} = 2\cos\omega t$ and $e^{at} - e^{-at} = 2i\sin\omega t$:

$$
\mathcal{L}^{-1}\left(\frac{1}{(s^2+\omega^2)^2}\right) = -\frac{2t\cos\omega t}{4\omega^2} - \frac{2i\sin\omega t}{-4i\omega^3} = \frac{\sin\omega t}{2\omega^3} - \frac{t\cos\omega t}{2\omega^2} = \frac{\sin\omega t - \omega t\cos\omega t}{2\omega^3}.
$$

That is the first entry. For the second, decompose $\dfrac{s}{(s-a)^2(s+a)^2}$ in the same form: cover-up gives $A = \dfrac{a}{4a^2} = \dfrac{1}{4a}$ and $C = \dfrac{-a}{4a^2} = -\dfrac{1}{4a}$; the $s^3$ coefficient gives $B + D = 0$; and $s = 0$ gives $0 = \dfrac{A + C}{a^2} + \dfrac{D - B}{a} = \dfrac{D-B}{a}$, so $B = D = 0$. Therefore the inverse is $\dfrac{1}{4a}\left(te^{at} - te^{-at}\right) = \dfrac{t\cdot 2i\sin\omega t}{4i\omega} = \dfrac{t\sin\omega t}{2\omega}$.

The third entry follows from the first by algebra: $\dfrac{s^2}{(s^2+\omega^2)^2} = \dfrac{1}{s^2+\omega^2} - \dfrac{\omega^2}{(s^2+\omega^2)^2}$, so its inverse is $\dfrac{\sin\omega t}{\omega} - \omega^2\cdot\dfrac{\sin\omega t - \omega t\cos\omega t}{2\omega^3} = \dfrac{\sin\omega t + \omega t\cos\omega t}{2\omega}$.

*Sanity check at $\omega = 2$.* Entry 1 gives $\mathcal{L}^{-1}(1/(s^2+4)^2) = (\sin 2t - 2t\cos 2t)/16$. At $s = 1$ its transform should be $1/25 = 0.04$, and numerical integration of $\int_0^{60}\frac{\sin 2t - 2t\cos 2t}{16}e^{-t}\,dt$ returns $0.04$.

### The link with resonance

Each of the three functions contains a factor $t$ in front of a sinusoid. This is not an accident: in Chapter 10 the equation $\ddot x + \omega^2 x = \cos\omega t$, driven at its own natural frequency, had the growing solution $x(t) = t\sin(\omega t)/(2\omega)$, which is the second entry. We can check that this really solves the equation without any Laplace machinery: $\dot x = \dfrac{\sin\omega t}{2\omega} + \dfrac{t\cos\omega t}{2}$, so $\ddot x = \dfrac{\cos\omega t}{2} + \dfrac{\cos\omega t}{2} - \dfrac{\omega t\sin\omega t}{2} = \cos\omega t - \dfrac{\omega t\sin\omega t}{2}$, and $\ddot x + \omega^2x = \cos\omega t - \dfrac{\omega t\sin\omega t}{2} + \dfrac{\omega t\sin\omega t}{2} = \cos\omega t$. In the $s$-world the same fact reads: *a repeated factor in the denominator produces a factor $t$ in the time function.* We have seen it three times: $\mathcal{L}^{-1}(1/s^2) = t$, $\mathcal{L}^{-1}(1/(s-a)^2) = te^{at}$, and the three entries above. A cube produces $t^2$, and so on.

## 13.8 Partial fractions by undetermined coefficients

Most transforms that arise from differential equations are *rational functions*: a polynomial divided by a polynomial. For instance $\dfrac{s+1}{s^2+7s+9}$. Almost none is in the table as it stands. **Partial fractions** rewrites $F(s)$ as a sum of simple fractions, each of which is in the table. The table reads off the inverse of each piece and linearity adds them.

### Proper fractions and long division

A rational function $P(s)/Q(s)$ is **proper** if the degree of $P$ is strictly smaller than the degree of $Q$. The partial-fraction forms below apply only to proper fractions. If the fraction is improper, divide first. By long division, an improper rational function is a polynomial plus a proper rational function.

> **Worked example 13.8: long division first**
>
> Write $\dfrac{2s^3 - s^2 + 3}{s^2 - 1}$ as a polynomial plus a proper fraction.
>
> Divide: $2s^3 = 2s\cdot(s^2 - 1) + 2s$, so $2s^3 - s^2 + 3 - 2s(s^2-1) = -s^2 + 2s + 3$. Next, $-s^2 = -1\cdot(s^2 - 1) - 1$, so $-s^2 + 2s + 3 - (-1)(s^2 - 1) = 2s + 2$. The quotient is $2s - 1$ and the remainder is $2s + 2$:
>
> $\frac{2s^3 - s^2 + 3}{s^2 - 1} = 2s - 1 + \frac{2s+2}{s^2-1} = 2s - 1 + \frac{2(s+1)}{(s-1)(s+1)} = 2s - 1 + \frac{2}{s-1}.$
>
> Check at $s = 2$: left side $\dfrac{16 - 4 + 3}{3} = 5$; right side $4 - 1 + 2 = 5$.

What about the polynomial part $2s - 1$? No ordinary function has a transform that grows like $s$: we showed that for an ordinary function of exponential order $F(s) \to 0$ as $\operatorname{Re}(s)\to\infty$. A polynomial in $s$ corresponds instead to $\delta$ and its derivatives (the doublet of Chapter 12). Chapter 14's derivative rule gives $\mathcal{L}(\delta') = s$; here we only record that the table of this chapter has no entry for it, so *for a transform of an ordinary function the long division must leave no polynomial part*. In Worked example 13.8 the proper part inverts to $2e^{t}$.

### The decomposition forms

Factor the denominator completely into real linear factors and real *irreducible* quadratic factors (quadratics with no real roots). Each factor contributes terms to the decomposition:

| Factor in the denominator | Terms it contributes |
|---|---|
| $(s - a)$, appearing once | $\dfrac{A}{s-a}$ |
| $(s - a)^m$ | $\dfrac{A_1}{s-a} + \dfrac{A_2}{(s-a)^2} + \cdots + \dfrac{A_m}{(s-a)^m}$ |
| $(s^2 + bs + c)$, irreducible, once | $\dfrac{Bs + C}{s^2 + bs + c}$ |
| $(s^2 + bs + c)^m$ | $\dfrac{B_1 s + C_1}{s^2+bs+c} + \cdots + \dfrac{B_m s + C_m}{(s^2+bs+c)^m}$ |

A useful bookkeeping check: **the number of unknown constants equals the degree of the denominator**. Each linear factor of multiplicity $m$ gives $m$ unknowns; each quadratic gives 2 per power. A quadratic factor gets a *linear* numerator because a constant numerator could not produce the cosine terms.

Then *undetermined coefficients*, in the same sense as in Chapter 9: put everything over the common denominator, require the numerators to be equal as polynomials, and solve for the unknowns by equating coefficients (or by substituting convenient values of $s$, which is legal because two polynomials that are equal as polynomials are equal at every $s$).

> **Key idea: a quick check from large $s$**
>
> Several checks below compare the size of $F(s)$ for large $s$ with the behaviour of $f(t)$ near $t = 0$. The reason is the power entries: if near $t = 0$ the function starts as $f(t) = c_0 + c_1 t + c_2\dfrac{t^2}{2!} + \cdots$ (so $c_0 = f(0)$, $c_1 = f'(0)$, ...), then transforming term by term with $\mathcal{L}(t^n/n!) = 1/s^{n+1}$ suggests $F(s) \approx \dfrac{c_0}{s} + \dfrac{c_1}{s^2} + \dfrac{c_2}{s^3} + \cdots$ for large $s$. So if $F(s)$ behaves like $c/s^{k}$ for large $s$, then $f$ and its first $k-2$ derivatives vanish at $t = 0$ and $f^{(k-1)}(0) = c$; equivalently $f(t)\approx c\,t^{k-1}/(k-1)!$ for small $t$. For example $F(s)\sim 1/s^2$ means $f(0) = 0$ and $f'(0) = 1$. We do not prove this here (large $s$ weights the integral towards small $t$, which is why it works); we use it only as a consistency check on answers obtained by other means.

> **Worked example 13.9: distinct linear factors**
>
> Decompose $\dfrac{3s+1}{(s-1)(s+2)}$ and invert.
>
> Write $\dfrac{3s+1}{(s-1)(s+2)} = \dfrac{A}{s-1} + \dfrac{B}{s+2}$. Multiply by $(s-1)(s+2)$: $3s + 1 = A(s+2) + B(s-1)$. Equating coefficients: $s$: $3 = A + B$; constants: $1 = 2A - B$. Adding the equations gives $4 = 3A$, so $A = \frac43$ and $B = 3 - \frac43 = \frac53$.
>
> Substituting roots is faster: $s = 1$ gives $4 = 3A$; $s = -2$ gives $-5 = -3B$. The two results agree. Hence $\dfrac{3s+1}{(s-1)(s+2)} = \dfrac{4/3}{s-1} + \dfrac{5/3}{s+2}$ and
>
> $\mathcal{L}^{-1}\left(\frac{3s+1}{(s-1)(s+2)}\right) = \tfrac43 e^{t} + \tfrac53 e^{-2t}, \qquad t > 0 .$
>
> Check at $s = 0$: left side $\dfrac{1}{(-1)(2)} = -\dfrac12$; right side $\dfrac{4/3}{-1} + \dfrac{5/3}{2} = -\dfrac43 + \dfrac56 = -\dfrac12$.

> **Worked example 13.10: a quadratic factor**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{s+5}{(s+1)(s^2+4)}\right)$.
>
> The denominator has one real root and one irreducible quadratic ($s^2 + 4$ has no real roots), so
>
> $\frac{s+5}{(s+1)(s^2+4)} = \frac{A}{s+1} + \frac{Bs + C}{s^2+4}, \qquad s + 5 = A(s^2+4) + (Bs + C)(s+1).$
>
> Expand the right side: $(A + B)s^2 + (B + C)s + (4A + C)$. Equate coefficients of $s^2$, $s$, 1: $0 = A + B$, $1 = B + C$, $5 = 4A + C$. Substituting $s = -1$ in the numerator identity gives $4 = 5A$ at once, so $A = \frac45$; then $B = -\frac45$ and $C = 1 - B = \frac95$. All three equations hold: $4\cdot\frac45 + \frac95 = \frac{16+9}{5} = 5$. Now
>
> $\frac{s+5}{(s+1)(s^2+4)} = \frac45\cdot\frac{1}{s+1} - \frac45\cdot\frac{s}{s^2+4} + \frac{9}{10}\cdot\frac{2}{s^2+4}, \qquad f(t) = \frac45 e^{-t} - \frac45\cos 2t + \frac{9}{10}\sin 2t .$
>
> At $t = 0$ the function is $\frac45 - \frac45 + 0 = 0$, as it must be for a transform that tends to 0 faster than $1/s$: $F(s)\sim s/s^3 = 1/s^2$ means $f(0) = 0$ and $f'(0) = 1$. Indeed $f'(0) = -\frac45 + 2\cdot\frac{9}{10} = 1$.

> **Warning: do not be fooled by a quadratic that factors**
>
> $\dfrac{1}{(s+1)(s^2-4)}$ looks like "linear times quadratic", but $s^2 - 4 = (s-2)(s+2)$ has real roots, so the right form is $\dfrac{A}{s+1} + \dfrac{B}{s-2} + \dfrac{C}{s+2}$. Substituting $s = -1, 2, -2$ in $1 = A(s^2-4) + B(s+1)(s+2) + C(s+1)(s-2)$ gives $A = -\frac13$, $B = \frac1{12}$, $C = \frac14$. Always test whether a quadratic has real roots before choosing the form. The "quadratic" form $\dfrac{A}{s+1} + \dfrac{Bs + C}{s^2-4}$ is not wrong as an identity (it gives $A = -\frac13$, $B = \frac13$, $C = -\frac13$), but its second piece is not one of our sine or cosine entries: you would have to split it again, or invert it with the hyperbolic entries as $\frac13\cosh 2t - \frac16\sinh 2t$, which is the same function as $\frac1{12}e^{2t} + \frac14e^{-2t}$. Factoring first is shorter.

> **Worked example 13.11: a repeated linear factor and a quadratic**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{1}{s^2(s^2+1)}\right)$.
>
> The factor $s^2$ is a repeated linear factor and $s^2 + 1$ is an irreducible quadratic: $\dfrac{1}{s^2(s^2+1)} = \dfrac{A}{s^2} + \dfrac{B}{s} + \dfrac{Cs + D}{s^2+1}$, with four unknowns (the denominator has degree 4). Clearing denominators: $1 = A(s^2+1) + Bs(s^2+1) + (Cs+D)s^2$. The coefficient of $s^3$ is $B + C = 0$; of $s^2$ is $A + D = 0$; of $s$ is $B = 0$; the constant term is $A = 1$. So $A = 1$, $B = 0$, $C = 0$, $D = -1$ and
>
> $\frac{1}{s^2(s^2+1)} = \frac{1}{s^2} - \frac{1}{s^2+1}, \qquad f(t) = t - \sin t .$
>
> Check: $\dfrac{1}{s^2} - \dfrac{1}{s^2+1} = \dfrac{(s^2+1) - s^2}{s^2(s^2+1)} = \dfrac{1}{s^2(s^2+1)}$. The function $t - \sin t$ is 0 at $t = 0$ and grows like $t^3/6$ for small $t$, consistent with $F(s)\sim 1/s^4$ for large $s$ and $\mathcal{L}(t^3/6) = 1/s^4$.

> **Worked example 13.12: a repeated linear factor with a nonzero remainder**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{3s+1}{(s-2)^2(s+1)}\right)$.
>
> The form is $\dfrac{3s+1}{(s-2)^2(s+1)} = \dfrac{A}{(s-2)^2} + \dfrac{B}{s-2} + \dfrac{C}{s+1}$, so $3s + 1 = A(s+1) + B(s-2)(s+1) + C(s-2)^2$. Put $s = 2$: $7 = 3A$, so $A = \frac73$. Put $s = -1$: $-2 = 9C$, so $C = -\frac29$. Put $s = 0$: $1 = A - 2B + 4C = \frac73 - 2B - \frac89$, so $2B = \frac{21 - 8 - 9}{9} = \frac49$ and $B = \frac29$. Check with the $s^2$ coefficient: the left side has none, the right side has $B + C = \frac29 - \frac29 = 0$. ✓.
>
> Using $\mathcal{L}^{-1}(1/(s-2)^2) = te^{2t}$ (s-shift of $t$):
>
> $f(t) = \tfrac73\,te^{2t} + \tfrac29 e^{2t} - \tfrac29 e^{-t}, \qquad t > 0 .$
>
> The term with $te^{2t}$ is the footprint of the double root at $s = 2$.

> **Worked example 13.13: a repeated quadratic factor**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{4}{s(s^2+4)^2}\right)$.
>
> The form has $1 + 2 + 2 = 5$ unknowns, the degree of the denominator: $\dfrac{4}{s(s^2+4)^2} = \dfrac{A}{s} + \dfrac{Bs + C}{s^2+4} + \dfrac{Ds + E}{(s^2+4)^2}$. Clear denominators:
>
> $4 = A(s^2+4)^2 + (Bs + C)\,s\,(s^2+4) + (Ds + E)\,s .$
>
> Setting $s = 0$ gives $4 = 16A$, so $A = \frac14$. Expanding and comparing powers: $s^4$: $0 = A + B$, so $B = -\frac14$; $s^3$: $0 = C$; $s^2$: $0 = 8A + 4B + D = 2 - 1 + D$, so $D = -1$; $s^1$: $0 = 4C + E$, so $E = 0$. Hence
>
> $\frac{4}{s(s^2+4)^2} = \frac{1/4}{s} - \frac14\cdot\frac{s}{s^2+4} - \frac{s}{(s^2+4)^2}.$
>
> The first two terms are table entries. For the last, the entry $\mathcal{L}\left(\frac{t}{2\omega}\sin\omega t\right) = \frac{s}{(s^2+\omega^2)^2}$ with $\omega = 2$ gives $\frac{t}{4}\sin 2t$. Therefore
>
> $f(t) = \frac14 - \frac14\cos 2t - \frac{t}{4}\sin 2t, \qquad t > 0 .$
>
> Check: $f(0) = 0$, and for small $t$, $\frac14(1 - \cos 2t) \approx \frac12 t^2$ while $\frac t4\sin 2t \approx \frac12t^2$; the quadratic terms cancel, as they should because $F(s)\sim 4/s^5$ means $f(t)\sim t^4/6$.

### What the poles tell you

Write $F = P/Q$ in lowest terms, that is, after cancelling any factor common to $P$ and $Q$ (in Worked example 13.8 the factor $s+1$ cancels, so $s = -1$ is not a pole). The numbers $a$ with $Q(a) = 0$ are then the **poles** of $F$ (the values of $s$ where the formula blows up). Reading the table backwards shows what a pole does in the time domain:

| Pole | Time-domain term | Behaviour as $t \to \infty$ |
|---|---|---|
| real $a < 0$, simple | $e^{at}$ | decays |
| real $a > 0$, simple | $e^{at}$ | grows |
| $a = 0$, simple | constant | stays |
| $a \pm i\omega$ (conjugate pair), simple | $e^{at}\cos\omega t$, $e^{at}\sin\omega t$ | oscillates, envelope $e^{at}$ |
| any pole of multiplicity $m$ | the above times $1, t, \ldots, t^{m-1}$ | extra factors of $t$ |

The figure shows the complex $s$-plane with poles at several positions and the time function each produces.

<!-- visual:f13-3 -->

## 13.9 Heaviside's cover-up method

Solving the linear equations of Section 13.8 by hand is the slow part. Oliver Heaviside's *cover-up method* produces the coefficients of linear factors almost without writing anything, and the course notes say this was more or less his motivation for the Laplace-style calculus.

> **Worked example 13.14: the cover-up on distinct linear factors**
>
> Decompose $\dfrac{5s+4}{(s-1)(s+2)(s+3)}$.
>
> The form is $\dfrac{A}{s-1} + \dfrac{B}{s+2} + \dfrac{C}{s+3}$. To find $A$, cover up the factor $(s-1)$ in the original fraction with a finger and substitute $s = 1$ into what is left: $A = \dfrac{5\cdot 1 + 4}{(1+2)(1+3)} = \dfrac{9}{12} = \dfrac34$. Cover up $(s+2)$ and set $s = -2$: $B = \dfrac{5(-2)+4}{(-2-1)(-2+3)} = \dfrac{-6}{-3} = 2$. Cover up $(s+3)$ and set $s = -3$: $C = \dfrac{5(-3)+4}{(-3-1)(-3+2)} = \dfrac{-11}{4}$.
>
> Check: because the numerator has degree 1 and the denominator degree 3, $F(s)\sim 5/s^2$ for large $s$. On the other side, each term $\dfrac{A}{s-1}$, $\dfrac{B}{s+2}$, $\dfrac{C}{s+3}$ behaves like $A/s$, $B/s$, $C/s$ for large $s$, so the total coefficient of $1/s$ must vanish: $A + B + C = \frac34 + 2 - \frac{11}{4} = 0$ ✓. The inverse transform is
>
> $f(t) = \tfrac34 e^{t} + 2e^{-2t} - \tfrac{11}{4}e^{-3t}.$

### Why it works, and why it is exact

The "right" way to find $A$ in $\dfrac{p(s)}{(s-a_1)\cdots(s-a_r)} = \dfrac{A_1}{s-a_1} + \cdots + \dfrac{A_r}{s-a_r}$ is to multiply both sides by $(s - a_1)$. The left side becomes $\dfrac{p(s)}{(s-a_2)\cdots(s-a_r)}$; the right side becomes $A_1 + \dfrac{A_2(s-a_1)}{s-a_2} + \cdots$. Now substitute $s = a_1$: every term except $A_1$ vanishes. The cover-up is just a quick way of doing this multiplication and substitution. Because we are free to substitute $a_1$ only *after* cancelling the factor $(s - a_1)$, the covered-up factor does not cause division by zero.

We can also prove that the decomposition exists, which the course states without proof.

> **Theorem 13.6 (cover-up formula)**
>
> Let $p$ be a polynomial and let $a_1, \ldots, a_r$ be distinct numbers (real or complex), with $\deg p < r$. Then
>
> $\frac{p(s)}{(s-a_1)\cdots(s-a_r)} = \sum_{i=1}^{r}\frac{A_i}{s - a_i}, \qquad A_i = \frac{p(a_i)}{\prod_{j\ne i}(a_i - a_j)} .$

**Proof.** (Author-supplied; the course omits the argument.) Define $N(s) = p(s) - \sum_i A_i\prod_{j\ne i}(s - a_j)$. Each product has degree $r - 1$ and $\deg p \le r - 1$, so $N$ is a polynomial of degree at most $r - 1$. At $s = a_k$ every product with $i \ne k$ contains the factor $(s - a_k)$ and vanishes, so $N(a_k) = p(a_k) - A_k\prod_{j\ne k}(a_k - a_j) = 0$ by the choice of $A_k$. A nonzero polynomial of degree at most $r-1$ has at most $r - 1$ roots, but $N$ has $r$ distinct roots, so $N \equiv 0$. Dividing $N = 0$ by $\prod_j(s - a_j)$ gives the claimed decomposition. ∎

The formula $A_i = p(a_i)/\prod_{j\ne i}(a_i - a_j)$ is exactly "cover up the factor $(s-a_i)$ and substitute $a_i$".

### Partial results: quadratic and repeated factors

Cover-up gives only *part* of the answer when the denominator is not a product of distinct linear factors, but even a part saves a lot of algebra. Two rules:

- A **simple** real factor $(s - a)$ always gets its coefficient by cover-up, whatever else the denominator contains.
- For a **repeated** factor $(s-a)^m$, cover-up gives only the coefficient of the **highest** power, $A_m/(s-a)^m$. The lower-power coefficients need another method.

> **Worked example 13.15: cover-up for the linear factor, undetermined coefficients for the rest**
>
> Decompose $\dfrac{4s+9}{(s^2+9)(s-1)}$ and invert.
>
> The form is $\dfrac{As + B}{s^2+9} + \dfrac{C}{s-1}$. Cover up $(s-1)$ and set $s = 1$: $C = \dfrac{4 + 9}{1 + 9} = \dfrac{13}{10}$. Now $4s + 9 = (As + B)(s-1) + \frac{13}{10}(s^2+9)$. Only two unknowns remain, so two equations suffice: the $s^2$ coefficients give $0 = A + \frac{13}{10}$, so $A = -\frac{13}{10}$; the constants give $9 = -B + \frac{117}{10}$, so $B = \frac{27}{10}$. The $s$ coefficients give a free check: $4 = -A + B = \frac{13}{10} + \frac{27}{10} = 4$ ✓. Then
>
> $\frac{4s+9}{(s^2+9)(s-1)} = \frac{13}{10}\cdot\frac{1}{s-1} - \frac{13}{10}\cdot\frac{s}{s^2+9} + \frac{9}{10}\cdot\frac{3}{s^2+9}, \qquad f(t) = \tfrac{13}{10}e^{t} - \tfrac{13}{10}\cos 3t + \tfrac{9}{10}\sin 3t .$

> **Worked example 13.16: the highest power only**
>
> Repeat Worked example 13.12, $\dfrac{3s+1}{(s-2)^2(s+1)} = \dfrac{A}{(s-2)^2} + \dfrac{B}{s-2} + \dfrac{C}{s+1}$, with cover-up.
>
> Cover up $(s-2)^2$ and set $s = 2$: $A = \dfrac{3\cdot 2 + 1}{2 + 1} = \dfrac73$. Cover up $(s+1)$ and set $s = -1$: $C = \dfrac{3(-1) + 1}{(-1-2)^2} = \dfrac{-2}{9}$. The coefficient $B$ cannot be covered up. But with $A$ and $C$ known, a single numerical substitution finds it. At $s = 0$ the left side is $\dfrac{3\cdot 0+1}{(0-2)^2(0+1)} = \dfrac14$, so $\dfrac14 = \dfrac{7/3}{4} + \dfrac{B}{-2} + \dfrac{-2/9}{1}$, i.e. $\dfrac{B}{2} = \dfrac{7}{12} - \dfrac29 - \dfrac14 = \dfrac{21 - 8 - 9}{36} = \dfrac19$, giving $B = \dfrac29$. The answers $A = \frac73$, $B = \frac29$, $C = -\frac29$ match Worked example 13.12.

### Complex cover-up

If we allow complex numbers, every polynomial factors into *linear* factors, and cover-up then applies to quadratic factors too. For a real proper fraction with a quadratic factor $s^2 + \omega^2 = (s - i\omega)(s + i\omega)$, the two coefficients are *complex conjugates* of each other, and their sum is real.

> **Worked example 13.17: complex cover-up**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{2s+3}{s^2+4}\right)$ by cover-up with complex numbers.
>
> Write $\dfrac{2s+3}{(s-2i)(s+2i)} = \dfrac{A}{s-2i} + \dfrac{B}{s+2i}$. Cover up $(s-2i)$ and set $s = 2i$: $A = \dfrac{4i + 3}{4i} = 1 + \dfrac{3}{4i} = 1 - \dfrac{3i}{4}$. Cover up $(s+2i)$ and set $s = -2i$: $B = \dfrac{-4i + 3}{-4i} = 1 + \dfrac{3i}{4}$. As predicted, $B = \bar A$. Then
>
> $f(t) = Ae^{2it} + \bar Ae^{-2it} = 2\operatorname{Re}\left(Ae^{2it}\right) = 2\operatorname{Re}\left[\left(1 - \tfrac{3i}{4}\right)(\cos 2t + i\sin 2t)\right] = 2\cos 2t + \tfrac32\sin 2t .$
>
> Check by the real method: $\dfrac{2s+3}{s^2+4} = 2\cdot\dfrac{s}{s^2+4} + \dfrac32\cdot\dfrac{2}{s^2+4}$ gives the same $2\cos 2t + \frac32\sin 2t$.
>
> The same computation with $s/(s^2+\omega^2)$ gives $A = B = \frac12$ and $f(t) = \frac12(e^{i\omega t} + e^{-i\omega t}) = \cos\omega t$, which is how the course shows that $\mathcal{L}^{-1}(s/(s^2+\omega^2)) = \cos\omega t$.

The complex method trades real algebra for complex arithmetic. It is often shorter when the quadratic has *purely imaginary* roots $\pm i\omega$, and longer when the roots are $a \pm i\omega$ with $a \ne 0$, because then conjugate terms must be combined with the factor $e^{at}$. The course notes make the same remark.

The interactive below lets you vary the two roots and the numerator of a two-factor fraction and watch the cover-up coefficients, the resulting function, and the transition to a repeated root.

<!-- visual:i13-2 -->

## 13.10 A strategy for inverting a rational $F(s)$

Putting the pieces together, the procedure for $\mathcal{L}^{-1}\left(P(s)/Q(s)\right)$ is:

1. Check whether $F$ is already a table entry, possibly after a constant multiple or an s-shift.
2. If $\deg P \ge \deg Q$, divide. The polynomial part is not the transform of an ordinary function; the proper part continues.
3. Factor $Q$ into real linear factors and irreducible quadratics. This is the hard step in practice; the course remarks that even computer algebra systems only factor "easy" polynomials.
4. Write the decomposition form from the table of forms.
5. Find the coefficients: cover-up for every simple linear factor and every highest power, then substitution or coefficient comparison for the rest. Verify with one extra equation (the coefficient of the top power of $s$ is a good free check).
6. Complete the square in each irreducible quadratic, including in the numerator, and read off the inverse from the table, using the s-shift for $e^{zt}$ factors.
7. Check: evaluate $F$ and the transform of your answer at one value of $s$, or confirm $f(0)$ against the behaviour of $F(s)$ for large $s$.

> **Worked example 13.18: the whole procedure on one problem**
>
> Find $\mathcal{L}^{-1}\left(\dfrac{6s+4}{(s+2)(s^2+4s+13)}\right)$.
>
> *Steps 1 and 2.* Not a table entry; proper (degree 1 over degree 3). *Step 3.* The quadratic $s^2 + 4s + 13$ has discriminant $16 - 52 < 0$, so it is irreducible. *Step 4.* $\dfrac{A}{s+2} + \dfrac{Bs+C}{s^2+4s+13}$. *Step 5.* Cover up $(s+2)$ and set $s = -2$: $A = \dfrac{-12+4}{4 - 8 + 13} = -\dfrac89$. Then $6s + 4 = A(s^2+4s+13) + (Bs+C)(s+2)$; the $s^2$ coefficients give $0 = A + B$, so $B = \frac89$; the constants give $4 = 13A + 2C = -\frac{104}{9} + 2C$, so $C = \frac{70}{9}$. Check with the $s$ coefficients: $6 = 4A + 2B + C = \frac{-32 + 16 + 70}{9} = 6$ ✓.
>
> *Step 6.* $s^2 + 4s + 13 = (s+2)^2 + 9$ and $\frac89 s + \frac{70}{9} = \frac89(s+2) + \frac{70 - 16}{9} = \frac89(s+2) + 6$. Hence
>
> $F(s) = -\frac89\cdot\frac{1}{s+2} + \frac89\cdot\frac{s+2}{(s+2)^2+9} + 2\cdot\frac{3}{(s+2)^2+9},$
>
> $f(t) = e^{-2t}\left(-\tfrac89 + \tfrac89\cos 3t + 2\sin 3t\right), \qquad t > 0 .$
>
> *Step 7.* $f(0) = -\frac89 + \frac89 = 0$, and $F(s)\sim 6s/s^3 = 6/s^2$ for large $s$ means $f'(0) = 6$: indeed $f'(0) = -2\cdot 0 + e^{0}\left(0 + 0 + 6\right) = 6$ ✓. A numerical check at $s = 1$: $F(1) = \dfrac{10}{3\cdot 18} = 0.18519$, and integrating $f(t)e^{-t}$ numerically gives the same.

## 13.11 Exercises

1. **(Concept)** Which of these functions have a Laplace transform? For each that does, give a half-plane $\operatorname{Re}(s) > a$ on which it converges, and for each that does not, say why. (a) $t^7$. (b) $e^{t^2}$. (c) $1/t$. (d) $e^{-2t}\sin t$. (e) $t^5e^{3t}$. (f) the square wave that equals 1 on $(0,1)$, $-1$ on $(1,2)$, and repeats with period 2.
2. **(Computation)** (Adapted from Problem Set 7, Part I.) Let $z$ be a complex number. From the definition, find $\mathcal{L}(e^{-zt})$ and its region of convergence. Then take $z = 1 + 2i$ and state the region.
3. **(Computation)** Let $f(t) = t$ for $0 < t < 1$ and $f(t) = 0$ for $t > 1$. Using the definition, find $F(s)$ and its region of convergence, evaluate $F(2)$, and explain what happens at $s = 0$.
4. **(Computation)** Using the table and linearity, find $\mathcal{L}\left(2t^3 - 5t + 4e^{-3t} + 3\cos 2t - \sin 4t\right)$ and its region of convergence.
5. **(Computation)** (Adapted from Problem Set 7, Part I.) Find $\mathcal{L}\left(e^{-3t}(t^2 + 2t - 1)\right)$ with the s-shift rule, and evaluate it at $s = 0$.
6. **(Computation)** (Adapted from Problem Set 7, Part I.) Find $\mathcal{L}(e^{t}\cos 2t)$ in two ways: by the s-shift rule, and by writing $\cos 2t$ in terms of complex exponentials. Compare.
7. **(Proof)** (Adapted from Problem Set 7, Part II.) Let $F = \mathcal{L}f$ and let $a > 0$. Show by a change of variable that $\mathcal{L}(f(at))(s) = \frac1a F(s/a)$. Verify the formula for $f(t) = t^2$ and compute the value at $a = 3$, $s = 2$.
8. **(Proof)** Prove directly from the definition, using only integration by parts and no complex numbers, that $\mathcal{L}(\cos\omega t) = \dfrac{s}{s^2+\omega^2}$ and $\mathcal{L}(\sin\omega t) = \dfrac{\omega}{s^2+\omega^2}$ for real $s > 0$ and $\omega \ne 0$.
9. **(Computation)** Using the definition, find the transform of the window function that is 1 for $1 < t < 3$ and 0 otherwise. Write the same function as $u(t-1) - u(t-3)$ and check the answer against the table entry for $u(t-a)$. Evaluate at $s = 1$.
10. **(Concept and computation)** (a) Find $\mathcal{L}\left(3\delta(t-2) - \delta(t-5) + 4\right)$. (b) Find $\mathcal{L}(t^2\delta(t-3))$. (c) What value would the integral $\int_{0^+}^\infty\delta(t)e^{-st}\,dt$ have, and why does the course insist on $0^-$?
11. **(Computation)** Find the inverse transforms: (a) $\dfrac{10}{s^2+25}$. (b) $\dfrac{12}{s^5}$. (c) $\dfrac{3}{(s+2)^4}$. (d) $\dfrac{2s}{s^2+9} - \dfrac{4}{s-1}$.
12. **(Computation)** (Adapted from Problem Set 7, Part I.) Find $\mathcal{L}^{-1}\left(\dfrac{2s+7}{s^2+6s+34}\right)$.
13. **(Computation)** Use cover-up to decompose $\dfrac{4s+3}{s^2-s-6}$ and find its inverse transform.
14. **(Computation)** Use undetermined coefficients to find $\mathcal{L}^{-1}\left(\dfrac{s^2+3}{(s+1)(s^2+2s+5)}\right)$.
15. **(Computation)** Find $\mathcal{L}^{-1}\left(\dfrac{1}{s^2(s+3)}\right)$. Say which coefficients cover-up gives directly and how you find the third.
16. **(Concept and computation)** Divide to write $\dfrac{s^3+4}{s^2-s-2}$ as a polynomial plus a proper fraction. Decompose the proper fraction. Which part has an inverse transform that is an ordinary function, and what is it?
17. **(Computation)** Find $\mathcal{L}^{-1}\left(\dfrac{1}{(s^2+9)^2}\right)$ and $\mathcal{L}^{-1}\left(\dfrac{s^2}{(s^2+9)^2}\right)$ from the table, and check that $\dfrac{s^2}{(s^2+9)^2} + \dfrac{9}{(s^2+9)^2} = \dfrac{1}{s^2+9}$ is respected by the answers.
18. **(Proof)** Let $a \ne b$. (a) Use Theorem 13.6 to decompose $\dfrac{1}{(s-a)(s-b)}$ and show that $\mathcal{L}^{-1}\left(\dfrac{1}{(s-a)(s-b)}\right) = \dfrac{e^{at} - e^{bt}}{a-b}$. (b) Let $b \to a$ and explain why the limit is $\mathcal{L}^{-1}\left(\dfrac{1}{(s-a)^2}\right)$.
19. **(Concept, supplementary)** Section 13.1 compared the power series $\sum_{n\ge 0}x^n$ with $x = e^{-s}$ against the integral $\int_0^\infty e^{-st}\,dt$. At $s = 0.1$ compute both. By how much do they differ, and what is $\frac{1}{1-e^{-s}} - \frac1s$ for small $s$?
20. **(Application)** (a) Verify by substitution that $x(t) = \frac16 t\sin 3t$ solves $\ddot x + 9x = \cos 3t$ with $x(0) = \dot x(0) = 0$, and find $\mathcal{L}(x)$ from the table. (b) *Beyond the course:* a patient receives an injection of 3 units at $t = 0$ and a second of 2 units at $t = 4$ hours, each modelled as an instantaneous impulse. Write the dosing signal and its Laplace transform, and evaluate it at $s = 0.5$.

### Solutions

> **Solution 13.1**
>
> (a) $t^7$ has a transform, $\dfrac{7!}{s^8}$, for $\operatorname{Re}(s) > 0$; any $a > 0$ works for the theorem because $t^7 < M e^{at}$.
>
> (b) $e^{t^2}$ has no transform: for any fixed $s$, $e^{t^2 - st} \to \infty$ as $t \to \infty$, so the integral diverges for every $s$.
>
> (c) $1/t$ has no transform: it is not piecewise continuous at $t = 0$ (it is unbounded there), and indeed $\int_0^1 e^{-st}/t\,dt \ge e^{-|s|}\int_0^1 dt/t = \infty$ for real $s$ (the same blow-up occurs for complex $s$).
>
> (d) $|e^{-2t}\sin t| \le e^{-2t}$, so it has exponential order $-2$ and a transform for $\operatorname{Re}(s) > -2$ (in fact $1/((s+2)^2+1)$).
>
> (e) $t^5e^{3t}$ has the transform $5!/(s-3)^6$ for $\operatorname{Re}(s) > 3$.
>
> (f) The square wave is bounded by 1 and piecewise continuous, so it has a transform for $\operatorname{Re}(s) > 0$.

> **Solution 13.2**
>
> $\mathcal{L}(e^{-zt}) = \displaystyle\int_0^\infty e^{-zt}e^{-st}\,dt = \int_0^\infty e^{-(s+z)t}\,dt = \lim_{T\to\infty}\frac{1 - e^{-(s+z)T}}{s+z}$. With $s + z = \alpha + i\beta$, $|e^{-(s+z)T}| = e^{-\alpha T}$, which tends to 0 exactly when $\alpha = \operatorname{Re}(s+z) > 0$. Then the limit is $\dfrac{1}{s+z}$:
>
> $\mathcal{L}(e^{-zt}) = \frac{1}{s+z}, \qquad \operatorname{Re}(s) > -\operatorname{Re}(z).$
>
> For $z = 1 + 2i$: $\mathcal{L}(e^{-(1+2i)t}) = \dfrac{1}{s + 1 + 2i}$ for $\operatorname{Re}(s) > -1$. The imaginary part $2$ of $z$ plays no role in the region.

> **Solution 13.3**
>
> The integrand vanishes for $t > 1$, so $F(s) = \displaystyle\int_0^1 te^{-st}\,dt$ exists for every $s$. Integrate by parts with $u = t$, $dv = e^{-st}dt$:
>
> $\int_0^1 te^{-st}\,dt = \left[\frac{te^{-st}}{-s}\right]_0^1 + \frac1s\int_0^1 e^{-st}\,dt = -\frac{e^{-s}}{s} + \frac{1 - e^{-s}}{s^2} = \frac{1 - e^{-s}(1+s)}{s^2}, \qquad s \ne 0 .$
>
> The region of convergence is the whole plane. At $s = 2$: $F(2) = \dfrac{1 - 3e^{-2}}{4} = 0.1485$ to four decimals ($3e^{-2} = 0.40601$). At $s = 0$ the formula is $0/0$; the integral gives $\int_0^1 t\,dt = \frac12$. Check: $e^{-s}(1 + s) = (1 - s + \frac{s^2}{2} - \cdots)(1+s) = 1 - \frac{s^2}{2} + \cdots$, so $\dfrac{1 - e^{-s}(1+s)}{s^2} \to \dfrac12$ as $s\to 0$ ✓. Once the value $\frac12$ is filled in at $s = 0$, the transform of this function is defined at every complex $s$, with no excluded points.

> **Solution 13.4**
>
> By linearity and the table,
>
> $\mathcal{L} = 2\cdot\frac{3!}{s^4} - 5\cdot\frac{1}{s^2} + \frac{4}{s+3} + \frac{3s}{s^2+4} - \frac{4}{s^2+16} = \frac{12}{s^4} - \frac{5}{s^2} + \frac{4}{s+3} + \frac{3s}{s^2+4} - \frac{4}{s^2+16}.$
>
> The regions are $\operatorname{Re}(s) > 0$ for the powers, cosine and sine, and $\operatorname{Re}(s) > -3$ for the exponential. A sum converges where all its terms converge, so the region is $\operatorname{Re}(s) > 0$. (The sine entry has numerator $\omega = 4$, which is why the coefficient is $-1\cdot 4$.)

> **Solution 13.5**
>
> First $\mathcal{L}(t^2 + 2t - 1) = \dfrac{2}{s^3} + \dfrac{2}{s^2} - \dfrac1s$. The s-shift with $z = -3$ replaces $s$ by $s + 3$:
>
> $\mathcal{L}\left(e^{-3t}(t^2+2t-1)\right) = \frac{2}{(s+3)^3} + \frac{2}{(s+3)^2} - \frac{1}{s+3}, \qquad \operatorname{Re}(s) > -3 .$
>
> At $s = 0$: $\dfrac{2}{27} + \dfrac29 - \dfrac13 = \dfrac{2 + 6 - 9}{27} = -\dfrac{1}{27}$.

> **Solution 13.6**
>
> *Shift:* $\mathcal{L}(\cos 2t) = \dfrac{s}{s^2+4}$; replacing $s$ by $s - 1$ ($z = 1$) gives $\dfrac{s-1}{(s-1)^2+4}$, for $\operatorname{Re}(s) > 1$.
>
> *Complex exponentials:* $e^{t}\cos 2t = \frac12\left(e^{(1+2i)t} + e^{(1-2i)t}\right)$, so $\mathcal{L} = \dfrac12\left(\dfrac{1}{s-1-2i} + \dfrac{1}{s-1+2i}\right) = \dfrac12\cdot\dfrac{(s-1+2i) + (s-1-2i)}{(s-1)^2+4} = \dfrac{s-1}{(s-1)^2+4}$, because $(s-1-2i)(s-1+2i) = (s-1)^2 + 4$. The two answers agree.

> **Solution 13.7**
>
> $\mathcal{L}(f(at)) = \displaystyle\int_0^\infty f(at)e^{-st}\,dt$. Substitute $x = at$ (valid because $a > 0$, so the limits $0$ and $\infty$ stay put), $dt = dx/a$, $e^{-st} = e^{-(s/a)x}$:
>
> $\int_0^\infty f(x)\,e^{-(s/a)x}\,\frac{dx}{a} = \frac1a F\!\left(\frac sa\right).$
>
> For $f(t) = t^2$: $F(s) = 2/s^3$, so the formula gives $\frac1a\cdot\frac{2}{(s/a)^3} = \frac{2a^2}{s^3}$. Directly, $f(at) = a^2t^2$ has transform $a^2\cdot\frac{2}{s^3}$ ✓. With $a = 3$, $s = 2$: $\dfrac{2\cdot 9}{8} = 2.25$.

> **Solution 13.8**
>
> Let $I = \int_0^\infty e^{-st}\cos\omega t\,dt$ and $J = \int_0^\infty e^{-st}\sin\omega t\,dt$, with $s > 0$ so that all boundary terms at $\infty$ vanish.
>
> For $I$: let $u = e^{-st}$, $dv = \cos\omega t\,dt$, $v = \frac{\sin\omega t}{\omega}$. Then $I = \left[\frac{e^{-st}\sin\omega t}{\omega}\right]_0^\infty + \frac s\omega\int_0^\infty e^{-st}\sin\omega t\,dt = 0 + \frac s\omega J$.
>
> For $J$: $u = e^{-st}$, $dv = \sin\omega t\,dt$, $v = -\frac{\cos\omega t}{\omega}$. Then $J = \left[-\frac{e^{-st}\cos\omega t}{\omega}\right]_0^\infty - \frac s\omega\int_0^\infty e^{-st}\cos\omega t\,dt = \frac1\omega - \frac s\omega I$.
>
> Substitute $I = \frac s\omega J$ into the second: $J = \frac1\omega - \frac{s^2}{\omega^2}J$, so $J\left(1 + \frac{s^2}{\omega^2}\right) = \frac1\omega$, hence $J = \dfrac{\omega}{s^2+\omega^2}$. Then $I = \dfrac s\omega J = \dfrac{s}{s^2+\omega^2}$ ∎.

> **Solution 13.9**
>
> $F(s) = \displaystyle\int_1^3 e^{-st}\,dt = \left[\frac{e^{-st}}{-s}\right]_1^3 = \frac{e^{-s} - e^{-3s}}{s}$, for every $s \ne 0$ (and $F(0) = 2$). The table entry $\mathcal{L}(u(t-a)) = e^{-as}/s$ with $a = 1$ and $a = 3$ gives $\dfrac{e^{-s}}{s} - \dfrac{e^{-3s}}{s}$ by linearity: the same. At $s = 1$: $e^{-1} - e^{-3} = 0.36788 - 0.04979 = 0.3181$.

> **Solution 13.10**
>
> (a) By linearity and Theorem 13.5, $3e^{-2s} - e^{-5s} + \dfrac4s$, valid for $\operatorname{Re}(s) > 0$ (because of the constant 4).
>
> (b) By the sifting property $t^2\delta(t-3) = 9\,\delta(t-3)$, since $t^2$ evaluated at $t = 3$ is 9. So $\mathcal{L} = 9e^{-3s}$. Directly: $\int_{0^-}^\infty t^2\delta(t-3)e^{-st}\,dt = 3^2e^{-3s}$ ✓.
>
> (c) The delta function sits at $t = 0$, which is *outside* $[0^+, \infty)$, so the integral would be 0. With the lower limit $0^-$ the impulse is inside and the value is $e^{0} = 1$. The course insists on $0^-$ so that $\mathcal{L}(\delta) = 1$ and so that derivative and convolution rules remain consistent with generalized functions.

> **Solution 13.11**
>
> (a) $\dfrac{10}{s^2+25} = 2\cdot\dfrac{5}{s^2+5^2}$, so $2\sin 5t$.
>
> (b) $\dfrac{12}{s^5} = \dfrac12\cdot\dfrac{4!}{s^5}$ because $4! = 24$, so $\frac12 t^4$.
>
> (c) $\dfrac{3}{(s+2)^4}$: $\mathcal{L}(t^3e^{-2t}) = \dfrac{3!}{(s+2)^4} = \dfrac{6}{(s+2)^4}$, so $\dfrac{3}{(s+2)^4}$ comes from $\frac12t^3e^{-2t}$.
>
> (d) $2\cos 3t - 4e^{t}$.
>
> All answers hold for $t > 0$.

> **Solution 13.12**
>
> $s^2 + 6s + 34 = (s+3)^2 + 25$. Write $2s + 7 = 2(s+3) + 1$:
>
> $\frac{2s+7}{(s+3)^2+25} = 2\cdot\frac{s+3}{(s+3)^2+25} + \frac15\cdot\frac{5}{(s+3)^2+25}.$
>
> The inverse is $e^{-3t}\left(2\cos 5t + \tfrac15\sin 5t\right)$, $t > 0$. Check at $t = 0$: the value is 2, and $F(s)\sim 2s/s^2 = 2/s$ for large $s$ says $f(0) = 2$ ✓.

> **Solution 13.13**
>
> $s^2 - s - 6 = (s-3)(s+2)$, so $\dfrac{4s+3}{(s-3)(s+2)} = \dfrac{A}{s-3} + \dfrac{B}{s+2}$. Cover up $(s-3)$ at $s = 3$: $A = \dfrac{15}{5} = 3$. Cover up $(s+2)$ at $s = -2$: $B = \dfrac{-5}{-5} = 1$. Check: $A + B = 4$, the coefficient of $s$ in the numerator ✓. Then $f(t) = 3e^{3t} + e^{-2t}$. Check at $s = 0$: $\dfrac{3}{-6} = -\dfrac12$ and $\dfrac{3}{-3} + \dfrac12 = -\dfrac12$ ✓.

> **Solution 13.14**
>
> $s^2 + 2s + 5 = (s+1)^2 + 4$ has no real roots. Write $\dfrac{A}{s+1} + \dfrac{Bs+C}{s^2+2s+5}$, so $s^2 + 3 = A(s^2+2s+5) + (Bs+C)(s+1)$. At $s = -1$: $4 = 4A$, so $A = 1$. Coefficient of $s^2$: $1 = A + B$, so $B = 0$. Constant: $3 = 5A + C$, so $C = -2$. Check the $s$ coefficient: $0 = 2A + B + C = 2 + 0 - 2 = 0$ ✓. Then
>
> $\frac{s^2+3}{(s+1)(s^2+2s+5)} = \frac{1}{s+1} - \frac{2}{(s+1)^2+4}, \qquad f(t) = e^{-t} - e^{-t}\sin 2t = e^{-t}(1 - \sin 2t).$

> **Solution 13.15**
>
> $\dfrac{1}{s^2(s+3)} = \dfrac{A}{s^2} + \dfrac{B}{s} + \dfrac{C}{s+3}$. Cover up $s^2$ and set $s = 0$: $A = \frac13$. Cover up $(s+3)$ and set $s = -3$: $C = \frac19$. The middle coefficient cannot be covered up. The $s^2$ coefficient of $1 = A(s+3) + Bs(s+3) + Cs^2$ must vanish: $B + C = 0$, so $B = -\frac19$. Check at $s = 1$: $\frac14$ and $\frac13 - \frac19 + \frac{1}{36} = \frac{12 - 4 + 1}{36} = \frac14$ ✓. Then
>
> $f(t) = \tfrac13 t - \tfrac19 + \tfrac19 e^{-3t}, \qquad t > 0 .$
>
> Check: $f(0) = 0 - \frac19 + \frac19 = 0$ and $f'(0) = \frac13 - \frac13 = 0$, consistent with $F\sim 1/s^3$, which means $f(t)\sim t^2/2$.

> **Solution 13.16**
>
> Divide: $s^3 = s\cdot(s^2 - s - 2) + s^2 + 2s$, so $s^3 + 4 - s(s^2-s-2) = s^2 + 2s + 4$. Then $s^2 + 2s + 4 = 1\cdot(s^2 - s - 2) + 3s + 6$. The quotient is $s + 1$ and the remainder is $3s + 6$:
>
> $\frac{s^3+4}{s^2-s-2} = s + 1 + \frac{3(s+2)}{(s-2)(s+1)}.$
>
> Cover-up for the proper part $\dfrac{3(s+2)}{(s-2)(s+1)} = \dfrac{A}{s-2} + \dfrac{B}{s+1}$: $A = \dfrac{3\cdot 4}{3} = 4$ and $B = \dfrac{3\cdot 1}{-3} = -1$. Check at $s = 3$: the original is $\dfrac{31}{4} = 7.75$ and the sum is $4 + 4 - \frac14 = 7.75$ ✓. The proper part $\dfrac{4}{s-2} - \dfrac{1}{s+1}$ inverts to $4e^{2t} - e^{-t}$. The polynomial part $s + 1$ has no inverse that is an ordinary function (an ordinary function's transform tends to 0 as $\operatorname{Re}(s)\to\infty$); it would correspond to the impulse-type generalized functions $\delta'$ and $\delta$.

> **Solution 13.17**
>
> From entry 1 with $\omega = 3$: $\mathcal{L}^{-1}\left(\dfrac{1}{(s^2+9)^2}\right) = \dfrac{\sin 3t - 3t\cos 3t}{2\cdot 27} = \dfrac{\sin 3t - 3t\cos 3t}{54}$. From entry 3: $\mathcal{L}^{-1}\left(\dfrac{s^2}{(s^2+9)^2}\right) = \dfrac{\sin 3t + 3t\cos 3t}{6}$.
>
> Check: the inverse of $\dfrac{s^2 + 9}{(s^2+9)^2} = \dfrac{1}{s^2+9}$ is $\frac13\sin 3t$. Our two answers combine as $\dfrac{\sin 3t + 3t\cos 3t}{6} + 9\cdot\dfrac{\sin 3t - 3t\cos 3t}{54} = \dfrac{\sin 3t + 3t\cos 3t + \sin 3t - 3t\cos 3t}{6} = \dfrac{\sin 3t}{3}$ ✓. The terms with $t\cos 3t$ cancel exactly.

> **Solution 13.18**
>
> (a) Theorem 13.6 with $p = 1$ and $r = 2$: $A_1 = \dfrac{1}{a - b}$ and $A_2 = \dfrac{1}{b - a}$. So $\dfrac{1}{(s-a)(s-b)} = \dfrac{1}{a-b}\left(\dfrac{1}{s-a} - \dfrac{1}{s-b}\right)$, and the inverse is $\dfrac{e^{at} - e^{bt}}{a-b}$ for $t > 0$. (Check: at $t = 0$ it is 0, consistent with $F(s)\sim 1/s^2$.)
>
> (b) For fixed $t$, $\dfrac{e^{at} - e^{bt}}{a - b}$ is the difference quotient of the function $c\mapsto e^{ct}$ between $c = b$ and $c = a$. As $b \to a$ it tends to the derivative $\dfrac{d}{dc}e^{ct}\Big|_{c=a} = te^{at}$. And $\dfrac{1}{(s-a)(s-b)} \to \dfrac{1}{(s-a)^2}$, whose inverse is $te^{at}$ by the s-shift of $\mathcal{L}(t)$. The factor $t$ in a repeated-root term is therefore the limit of two nearby simple roots merging. The cover-up denominator $a - b$ becomes zero in the limit, which is why cover-up fails for repeated roots.

> **Solution 13.19**
>
> The sum is $\sum_{n\ge0}e^{-0.1n} = \dfrac{1}{1 - e^{-0.1}} = 10.5083$ to four decimals ($e^{-0.1} = 0.904837$). The integral is $\int_0^\infty e^{-0.1t}\,dt = 10$. They differ by about $0.5083$. Expanding, $e^{-s} = 1 - s + \frac{s^2}{2} - \cdots$, so $1 - e^{-s} = s\left(1 - \frac s2 + \frac{s^2}{6} - \cdots\right)$ and $\dfrac{1}{1-e^{-s}} = \dfrac1s\left(1 + \dfrac s2 + \dfrac{s^2}{12} + \cdots\right) = \dfrac1s + \dfrac12 + \dfrac{s}{12} + \cdots$. So the difference tends to $\frac12$ as $s\to0$ (at $s = 0.1$: $0.5 + 0.00833 = 0.5083$ ✓). The $\frac12$ is the familiar discrepancy between a sum and its integral (the sum counts the value at $n = 0$ fully); the integral is the continuous analog, not an exact copy.

> **Solution 13.20**
>
> (a) $\dot x = \frac16\sin 3t + \frac12 t\cos 3t$, and $\ddot x = \frac12\cos 3t + \frac12\cos 3t - \frac32t\sin 3t = \cos 3t - \frac32 t\sin 3t$. Then $\ddot x + 9x = \cos 3t - \frac32 t\sin 3t + \frac96t\sin 3t = \cos 3t$ ✓. Also $x(0) = 0$ and $\dot x(0) = 0 + 0 = 0$. Entry 2 with $\omega = 3$ gives $\mathcal{L}\left(\frac{t}{6}\sin 3t\right) = \dfrac{s}{(s^2+9)^2}$, $\operatorname{Re}(s) > 0$. At $s = 1$ this is $\frac1{100} = 0.01$.
>
> (b) The dosing signal is $d(t) = 3\delta(t) + 2\delta(t-4)$, with transform $3 + 2e^{-4s}$. At $s = 0.5$: $3 + 2e^{-2} = 3.2707$ to four decimals. (Beyond the course: this modelling of injections as instantaneous impulses is an idealisation like the hammer blow of Chapter 12; it is accurate when the injection time is short compared with other time scales in the model.)

## 13.12 Summary

The Laplace transform is the continuous analogue of summing a power series: it turns a function $f(t)$ on $t \ge 0^-$ into a function $F(s) = \int_{0^-}^\infty f(t)e^{-st}\,dt$ of a complex frequency $s$. It exists only where the improper integral converges, and for functions that are piecewise continuous and of exponential order $a$ it converges on the right half-plane $\operatorname{Re}(s) > a$. The formula for $F$ may then be used wherever it makes sense (analytic continuation). The lower limit $0^-$ is what lets $\mathcal{L}(\delta) = 1$.

What to remember:

- Linearity: $\mathcal{L}(c_1f + c_2g) = c_1F + c_2G$.
- The basic entries: $\mathcal{L}(1) = 1/s$, $\mathcal{L}(e^{at}) = 1/(s-a)$, $\mathcal{L}(t^n) = n!/s^{n+1}$, $\mathcal{L}(\cos\omega t) = s/(s^2+\omega^2)$, $\mathcal{L}(\sin\omega t) = \omega/(s^2+\omega^2)$.
- The s-shift: $\mathcal{L}(e^{zt}f) = F(s-z)$; it produces damped sinusoids and $t^ne^{at}$.
- The delta function: $\mathcal{L}(\delta(t-a)) = e^{-as}$ for $a \ge 0$.
- Inverse by table lookup: match, scale by linearity, complete the square (shift the numerator too), and use the s-shift backwards.
- Partial fractions: divide first if improper; one term per power of a linear factor; a linear numerator for each irreducible quadratic; unknowns equal the degree of the denominator.
- Cover-up: for a simple linear factor and for the highest power of a repeated one, cover the factor and substitute its root; use complex roots for $s^2 + \omega^2$.
- A repeated factor in $F(s)$ becomes a factor of $t$ in $f(t)$, which is the resonance phenomenon of Chapter 10 seen from the frequency side.

Chapter 14 adds the rules that make this machinery solve differential equations: the transform of a derivative, translation in $t$, and the transfer function.

## Sources

Official course page: [MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/). All material below is from that course unless marked supplementary.

- Session 27, Laplace Transform Basics: the course notes Definition of Laplace Transform, Domain of F(s), More Entries for the Laplace Table, The Laplace Transform of the Delta Function, and the Laplace Transform Table (sheet 27).
- Session 28, Partial Fractions and Inverse Laplace Transform: the course notes Laplace Inverse by Table Lookup, Partial Fractions: Undetermined Coefficients, Heaviside Cover-up Method, Table Entries: Repeated Quadratic Factors, the Laplace Transform Table (sheet 28), and the solutions to Practice Problems 28 (the cover-up examples for $\frac{s^2+2}{s^3-s}$ and $\frac{2}{s^2(s-1)}$ follow the pattern of Worked examples 13.14 and 13.16 with different numbers).
- Lecture 19 of the 18.03 lecture series, a transcript labelled 2006 in the corpus (supplementary: the power-series motivation of Section 13.1 and the remarks on notation).
- Problem Set 7: Exercises 2, 5 and 6 are adapted from Part I, session 27, problems 1 to 3; Exercise 12 from the type of problem 4 in Part I, session 28; Exercise 7 from Part II, problem 1(a), session 27.
- Material listed in the chapter brief but not read in preparing this chapter: the quiz Computing the Laplace Transform, Practice Problems 27, the two problem-solving videos, the Unit 3 Exam and Final Exam formula sheets, and the OCW course-page text. No claim in this chapter depends on them.

Author-supplied additions: the proof of Theorem 13.6 (the course states the decomposition without proof), the proof of the third repeated-quadratic entry from the first, the limit argument of Exercise 18, the numerical comparison of Exercise 19, and the injection model of Exercise 20(b) (marked as beyond the course). The worked examples and exercise numbers are original except where "adapted" is stated.
