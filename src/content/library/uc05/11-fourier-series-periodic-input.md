## 11.1 Inputs that repeat

A piston engine pushes on its mounts once every revolution. A violin bow drags the string, lets it slip, and grabs it again a few hundred times a second. The voltage from a cheap power supply rises and falls in a sawtooth pattern, and a digital clock signal jumps between two levels in a square wave. Each of these inputs repeats itself exactly, and none of them is a sine or a cosine.

So far every input we have solved for exactly has been special: an exponential, a sinusoid, a polynomial, or a sum of a few of these. Chapters 8 to 10 showed that for a linear time-invariant equation $p(D)x = f(t)$ a sinusoidal input is easy. The exponential response formula turns $p(D)x = e^{i\omega t}$ into the single division $x_p = e^{i\omega t}/p(i\omega)$, and the real part gives the response to $\cos\omega t$ as a gain times a shifted cosine. Lecture 15 of 18.03 opens Fourier series with exactly this situation: the inputs studied so far "seem extremely special", and the point of Fourier series is to show that they are not as special as they look.

Here is the plan, in the form Mattuck sets it out in Lecture 15. Suppose we could write a periodic input as a sum of sines and cosines,

$$
f(t) = \frac{a_0}{2} + \sum_{n = 1}^{\infty}\big(a_n\cos nt + b_n\sin nt\big).
$$

For each single term we already know the response. Call $y_n^{c}(t)$ a particular solution of $p(D)y = \cos nt$ and $y_n^{s}(t)$ a particular solution of $p(D)y = \sin nt$. Because the equation is linear, the input $a_n\cos nt$ produces $a_n y_n^{c}$, and the sum of inputs produces the sum of responses. So a particular solution for the whole input is

$$
x_p(t) = \frac{a_0}{2}\,y_0^{c}(t) + \sum_{n = 1}^{\infty}\big(a_n\,y_n^{c}(t) + b_n\,y_n^{s}(t)\big).
$$

Three questions stand between us and that formula, and they organise the chapter.

- Which functions can be written as such a sum, and how do we find the numbers $a_n$ and $b_n$? (Sections 11.2 to 11.6.)
- What shortcuts save us from computing integrals every time, and in what sense does the infinite sum actually equal the function? (Sections 11.7 to 11.11.)
- What does the formula for $x_p$ tell us about the physics, in particular about resonance with a frequency that is "hidden" inside the input? (Sections 11.12 to 11.14.)

The last question is where the payoff lies. Mattuck says in Lecture 15 that the main thing the course gets out of Fourier series is "another approach to resonance": a system can respond violently to one harmonic of a periodic push even when that harmonic is invisible in the graph of the push.

## 11.2 Periodic functions

### Period and minimal period

A function $f(t)$ is **periodic with period** $P > 0$ if

$$
f(t + P) = f(t) \quad\text{for all } t .
$$

Graphically, sliding the graph a distance $P$ to the left or right leaves it unchanged. The 18.03SC notes use the length of daylight at a fixed latitude as an example: after one year the Earth and Sun are in the same relative position, so the daylight function has period one year.

A period is not unique. If $P$ is a period then so is $2P$, because $f(t + 2P) = f((t + P) + P) = f(t + P) = f(t)$, and by the same argument every positive integer multiple $kP$ is a period. For example $\sin 2t$ has period $\pi$, since $\sin(2(t + \pi)) = \sin(2t + 2\pi) = \sin 2t$, and therefore also periods $2\pi$, $3\pi$, and so on.

The smallest positive period, when it exists, is the **minimal period** (also called the base period, or simply "the period"). The minimal period of $\sin t$ is $2\pi$, and from that the minimal period of $\sin 2t$ is $\pi$: squeezing time by a factor 2 squeezes the period by the same factor. The only common exception is a constant function. Every $P > 0$ is a period of a constant, so a constant has no minimal period. ($P = 0$ is never allowed as a period, otherwise every function would be periodic.)

To describe a periodic function completely you need only its period and its values over one stretch of length $P$. Such a stretch is called a **window**; common choices are $[-P/2, P/2)$ and $[0, P)$.

### Frequency language

Two kinds of frequency are in use, and the course warns that people are careless about the difference.

- **Angular frequency** $\omega$ is measured in radians per unit time. It is the $\omega$ in $\cos\omega t$.
- **Frequency** $\nu$ is measured in cycles per unit time (hertz when time is in seconds).

One cycle is $2\pi$ radians, so $\omega = 2\pi\nu$. For a function with minimal period $P$, the **base** (or **fundamental**) angular frequency is

$$
\omega = \frac{2\pi}{P} .
$$

Earlier chapters called $\omega$ "the frequency" of $\cos\omega t$; we keep that habit when the context is clear, and say "angular frequency" when it matters.

### Common periods

The Session 21 quiz asks which collection of cosines all have period $2\pi$. The answer is $\cos t, \cos 2t, \cos 3t, \ldots$: the function $\cos nt$ has minimal period $2\pi/n$, and $2\pi$ is $n$ times that, so $2\pi$ is a period of every $\cos nt$ with $n$ a positive integer. The same holds for $\sin nt$. By contrast $\cos(t/2)$ has minimal period $4\pi$, so $2\pi$ is not a period of it, and $\cos(\pi t)$ has minimal period 2, which does not divide $2\pi$ a whole number of times.

This is the reason Fourier series of period-$2\pi$ functions use only integer frequencies $n$. If every term of a sum has period $P$, the sum has period $P$. The second quiz asks for the base frequency of $\cos t + \cos 2t + \cos 3t$. The smallest number that is a period of all three terms is $2\pi$, so the sum has minimal period $2\pi$ and base frequency $2\pi/2\pi = 1$: the base frequency of a sum of harmonics is the largest frequency that divides all of them, not the largest frequency present.

> **Worked example 11.1: minimal periods**
>
> (a) $f(t) = \cos(\pi t/4)$. Its angular frequency is $\pi/4$, so $P = 2\pi/(\pi/4) = 8$.
>
> (b) $f(t) = |\cos 3t|$. The function $\cos 3t$ has period $2\pi/3$, but taking absolute values does better: $\cos(3(t + \pi/3)) = \cos(3t + \pi) = -\cos 3t$, so $|\cos 3(t + \pi/3)| = |\cos 3t|$. No smaller shift works, because $|\cos 3t|$ equals 1 only at $t = k\pi/3$, so the minimal period is $\pi/3$.
>
> (c) $f(t) = \sin^2 5t$. By the half-angle identity $\sin^2 5t = \tfrac12 - \tfrac12\cos 10t$, whose minimal period is $2\pi/10 = \pi/5$.
>
> (d) $f(t) = \cos 4t + \sin 6t$. The terms have minimal periods $\pi/2$ and $\pi/3$. A period of the sum must be a period of each term (Section 11.4's uniqueness of Fourier series guarantees this for terms of different frequency), so it must be a whole multiple of both: $\pi/2 \cdot k = \pi/3\cdot m$ means $3k = 2m$, and the smallest solution is $k = 2$, $m = 3$, giving $P = \pi$. Check: $\cos(4t + 4\pi) + \sin(6t + 6\pi) = \cos 4t + \sin 6t$. The base angular frequency is $2\pi/\pi = 2$, the largest number dividing both 4 and 6.

> **Warning: not every sum of sinusoids is periodic**
>
> If the frequencies have an irrational ratio, as in $\cos t + \cos(\sqrt2\,t)$, no common period exists and the sum never exactly repeats. (Beyond the course: such functions are called almost periodic.) Everything in this chapter assumes a genuine period.

## 11.3 Fourier's theorem for period 2π

### The statement

The 18.03SC notes first state the theorem for period $2\pi$.

> **Theorem 11.1 (Fourier)**
>
> Suppose $f(t)$ has period $2\pi$ (and is piecewise smooth, a condition made precise in Section 11.8). Then $f$ can be written as a sum of cosines and sines that all have period $2\pi$, as in (11.1), with the **Fourier coefficients** given by (11.2).

$$
f(t) \sim \frac{a_0}{2} + \sum_{n = 1}^{\infty}\big(a_n\cos nt + b_n\sin nt\big) \qquad (11.1)
$$

$$
a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi} f(t)\,dt,\qquad a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(t)\cos nt\,dt,\qquad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(t)\sin nt\,dt \qquad (11.2)
$$

Some comments on the notation, following the notes.

- The right-hand side is the **Fourier series** of $f$. Each term has period $2\pi$ (Section 11.2), so the series is a sum of period-$2\pi$ building blocks.
- The constant term is written $a_0/2$ rather than $a_0$. We can think of it as the coefficient of $\cos(0\cdot t) = 1$. There is no $b_0$ because $\sin(0\cdot t) = 0$. The factor $\tfrac12$ is a convention that lets the formula for $a_0$ look exactly like the formula for $a_n$; Section 11.4 shows where it comes from.
- The symbol $\sim$ instead of $=$ is a reminder that the two sides might disagree at points where $f$ jumps. Section 11.8 says exactly what happens there. Like the course, we write "=" from now on.
- From acoustics: the $n = 1$ term is the **fundamental**, and the terms with $n \ge 2$ are the **higher harmonics** or **overtones**.
- Any interval of length $2\pi$ may replace $[-\pi, \pi]$ in the integrals, because the integrand has period $2\pi$ and the integral of a periodic function over any full period is the same.

### The square wave

The standard example throughout the course is the odd square wave of period $2\pi$:

$$
\operatorname{sq}(t) = \begin{cases} -1, & -\pi \le t < 0,\\ \phantom{-}1, & 0 \le t < \pi,\end{cases}\qquad \operatorname{sq}(t + 2\pi) = \operatorname{sq}(t).
$$

> **Worked example 11.2: the Fourier series of the square wave**
>
> Computing a Fourier series means computing its coefficients. Because $\operatorname{sq}$ is defined piece by piece, each integral splits at $t = 0$.
>
> The constant term first (the notes advise always doing $a_0$ separately, since formulas for $a_n$ often contain an $n$ in a denominator): $a_0 = \frac1\pi\left(\int_{-\pi}^{0}(-1)\,dt + \int_0^{\pi}1\,dt\right) = \frac1\pi(-\pi + \pi) = 0$.
>
> For $n \ge 1$: $a_n = \frac1\pi\left(-\int_{-\pi}^{0}\cos nt\,dt + \int_0^{\pi}\cos nt\,dt\right) = \frac1\pi\left(-\frac{\sin nt}{n}\Big|_{-\pi}^{0} + \frac{\sin nt}{n}\Big|_0^{\pi}\right) = 0$, because $\sin(\pm n\pi) = \sin 0 = 0$.
>
> For the sine coefficients: $b_n = \frac1\pi\left(-\int_{-\pi}^{0}\sin nt\,dt + \int_0^{\pi}\sin nt\,dt\right) = \frac1\pi\left(\frac{\cos nt}{n}\Big|_{-\pi}^{0} - \frac{\cos nt}{n}\Big|_0^{\pi}\right) = \frac1{n\pi}\big((1 - \cos n\pi) + (1 - \cos n\pi)\big)$.
>
> Now use $\cos n\pi = (-1)^n$ (the notes recommend making this substitution whenever $\cos n\pi$ appears): $b_n = \dfrac{2(1 - (-1)^n)}{n\pi}$, which is $\dfrac{4}{n\pi}$ for odd $n$ and $0$ for even $n$.
>
> Therefore $\operatorname{sq}(t) = \dfrac4\pi\left(\sin t + \dfrac{\sin 3t}{3} + \dfrac{\sin 5t}{5} + \cdots\right) = \dfrac4\pi\displaystyle\sum_{n\ \text{odd}}\frac{\sin nt}{n}$, the formula displayed as (11.3) below.
>
> Sanity check at $t = \pi/2$, where $\operatorname{sq} = 1$: the series gives $\frac4\pi\left(1 - \frac13 + \frac15 - \frac17 + \cdots\right)$, and the bracket is Leibniz's series for $\pi/4$, so the sum is exactly 1.

We will use this series constantly, so it gets a number:

$$
\operatorname{sq}(t) = \frac4\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n} = \frac4\pi\left(\sin t + \frac{\sin 3t}{3} + \frac{\sin 5t}{5} + \cdots\right). \qquad (11.3)
$$

Is it believable that the smooth waves on the right add up to a function with corners and jumps? The notes answer by plotting partial sums. Write $S_N(t)$ for the sum of all terms up to frequency $N$.

<!-- visual:f11-1 -->

The figure shows $S_1$, $S_3$, $S_9$ and $S_{33}$ on top of the square wave. Notice three things. The first term alone, $\frac4\pi\sin t$, already has the right sign everywhere but overshoots to $4/\pi \approx 1.273$ in the middle of each half-period. Each extra term flattens the plateau and steepens the climb at the jumps. And every partial sum passes through 0 at $t = 0, \pm\pi, \ldots$, the midpoints of the jumps, because each $\sin nt$ vanishes there. A finite sum of sines is smooth, so it cannot jump; it can only become steeper. The small spikes next to each jump do not go away as $N$ grows; Section 11.9 explains them.

Why only sines, and only odd ones? The square wave is an odd function, $\operatorname{sq}(-t) = -\operatorname{sq}(t)$, and Section 11.6 proves that odd functions have only sine terms. The absence of even harmonics comes from a further symmetry: shifting $\operatorname{sq}$ by half a period flips its sign, $\operatorname{sq}(t + \pi) = -\operatorname{sq}(t)$, and $\sin n(t + \pi) = (-1)^n\sin nt$ has that property only for odd $n$.

## 11.4 Orthogonality: why the coefficient formulas work

### The idea, borrowed from vectors

Where do the integrals for $a_n$ and $b_n$ come from? Think first of a vector $\mathbf{v}$ in three dimensions written in terms of three mutually perpendicular vectors, $\mathbf{v} = c_1\mathbf{e}_1 + c_2\mathbf{e}_2 + c_3\mathbf{e}_3$. To find $c_2$, take the dot product with $\mathbf{e}_2$. The perpendicularity kills the other two terms and leaves $\mathbf{v}\cdot\mathbf{e}_2 = c_2\,\mathbf{e}_2\cdot\mathbf{e}_2$, so $c_2 = (\mathbf{v}\cdot\mathbf{e}_2)/(\mathbf{e}_2\cdot\mathbf{e}_2)$. No system of equations is needed.

Fourier coefficients work the same way, with an integral playing the part of the dot product. Lecture 15 makes the definition: two functions $u(t)$ and $v(t)$ with period $2\pi$ are **orthogonal** on $[-\pi, \pi]$ if

$$
\int_{-\pi}^{\pi} u(t)\,v(t)\,dt = 0 .
$$

"Orthogonal" is the word mathematicians use instead of "perpendicular" here. The analogy has limits that we should name now. There are infinitely many basis functions $1, \cos t, \sin t, \cos 2t, \ldots$, so "the sum of the components" is an infinite series whose convergence has to be checked (Section 11.8). And two functions that differ at a few isolated points have the same integrals, so the coefficients cannot see values at single points. That is why Theorem 11.1 needed the symbol $\sim$.

### The orthogonality relations

> **Theorem 11.2 (orthogonality relations)**
>
> For integers $m, n \ge 0$ the three integrals in (11.4) take the values shown. In words: different members of the family $1, \cos t, \sin t, \cos 2t, \sin 2t, \ldots$ are orthogonal on $[-\pi, \pi]$, each $\cos^2 nt$ and $\sin^2 nt$ with $n \ge 1$ integrates to $\pi$, and $1^2$ integrates to $2\pi$.

$$
\begin{aligned}
\int_{-\pi}^{\pi}\cos mt\cos nt\,dt &= \begin{cases} 0, & m \ne n,\\ \pi, & m = n \ne 0,\\ 2\pi, & m = n = 0,\end{cases}\\
\int_{-\pi}^{\pi}\sin mt\sin nt\,dt &= \begin{cases} 0, & m \ne n \text{ or } m = n = 0,\\ \pi, & m = n \ne 0,\end{cases}\\
\int_{-\pi}^{\pi}\cos mt\sin nt\,dt &= 0 \quad\text{for all } m, n .
\end{aligned}
\qquad (11.4)
$$

**Proof by trigonometric identities.** This is the first of the two methods in the notes. One fact does all the work: for an integer $k \ne 0$,

$$
\int_{-\pi}^{\pi}\cos kt\,dt = \frac{\sin kt}{k}\Big|_{-\pi}^{\pi} = 0, \qquad \int_{-\pi}^{\pi}\sin kt\,dt = -\frac{\cos kt}{k}\Big|_{-\pi}^{\pi} = 0,
$$

the first because $\sin(\pm k\pi) = 0$, the second because $\cos$ takes the same value at $\pm k\pi$. For $k = 0$ the cosine integral is $\int_{-\pi}^{\pi}1\,dt = 2\pi$.

Now turn each product into a sum with $\cos\alpha\cos\beta = \tfrac12[\cos(\alpha + \beta) + \cos(\alpha - \beta)]$:

$$
\int_{-\pi}^{\pi}\cos mt\cos nt\,dt = \frac12\int_{-\pi}^{\pi}\cos(m + n)t\,dt + \frac12\int_{-\pi}^{\pi}\cos(m - n)t\,dt .
$$

If $m \ne n$, both $m + n$ and $m - n$ are nonzero integers and both integrals vanish. If $m = n \ne 0$, the first vanishes and the second is $\tfrac12\cdot 2\pi = \pi$. If $m = n = 0$, both are $\tfrac12\cdot2\pi$ and the total is $2\pi$. The identities $\sin\alpha\sin\beta = \tfrac12[\cos(\alpha - \beta) - \cos(\alpha + \beta)]$ and $\cos\alpha\sin\beta = \tfrac12[\sin(\alpha + \beta) - \sin(\alpha - \beta)]$ handle the other two lines the same way; in the last case every piece is a sine integral, which is zero even when $m = n$. ∎

The second method in the notes replaces the identities with $\cos at = (e^{iat} + e^{-iat})/2$ and $\sin at = (e^{iat} - e^{-iat})/(2i)$; Exercise 7 asks you to carry it out.

**Proof from the differential equation.** Mattuck prefers a third route in Lecture 15, because it is the one that generalises: there are "masses of orthogonal functions out there", and they are found not by trig identities but "by going back to the differential equation that they solve". Each of $\cos nt$ and $\sin nt$ solves

$$
u'' + n^2 u = 0 .
$$

Let $u_n$ be one of $\cos nt, \sin nt$ and $v_m$ one of $\cos mt, \sin mt$, with $m \ne n$. Integrate by parts once:

$$
\int_{-\pi}^{\pi} u_n''\,v_m\,dt = \Big[u_n'\,v_m\Big]_{-\pi}^{\pi} - \int_{-\pi}^{\pi} u_n'\,v_m'\,dt .
$$

The bracket is zero: $u_n' v_m$ has period $2\pi$, so it takes the same value at $\pi$ and at $-\pi$. (Mattuck checks the cases by hand; periodicity settles all of them at once.) So the left side equals $-\int u_n' v_m'\,dt$, an expression that treats $u$ and $v$ symmetrically. Swapping the roles of $u$ and $v$ therefore gives the same number:

$$
\int_{-\pi}^{\pi} u_n''\,v_m\,dt = \int_{-\pi}^{\pi} v_m''\,u_n\,dt .
$$

Now use the differential equations, $u_n'' = -n^2u_n$ and $v_m'' = -m^2v_m$:

$$
-n^2\int_{-\pi}^{\pi} u_n v_m\,dt = -m^2\int_{-\pi}^{\pi} u_n v_m\,dt, \qquad\text{so}\qquad (m^2 - n^2)\int_{-\pi}^{\pi} u_n v_m\,dt = 0 .
$$

Since $m \ne n$ and both are non-negative, $m^2 \ne n^2$, and the integral is zero. (This route proves the orthogonality statements, the zero values in (11.4); the values $\pi$ and $2\pi$ for $m = n$ still come from the identity method.) Mattuck describes the argument as a paradox: the integral is symmetric in $u$ and $v$ by the first computation, and favours $n$ over $m$ by the second, so it must be zero. The remaining case, $\sin nt$ against $\cos nt$ with the same $n$, is not covered (the two frequencies agree), but there the product $\sin nt\cos nt$ is odd and its integral over $[-\pi, \pi]$ is zero (Section 11.6). ∎

A numerical check: $\int_{-\pi}^{\pi}\sin 3t\sin 5t\,dt = \tfrac12\int_{-\pi}^{\pi}(\cos 2t - \cos 8t)\,dt = 0$, while $\int_{-\pi}^{\pi}\sin^2 3t\,dt = \tfrac12\int_{-\pi}^{\pi}(1 - \cos 6t)\,dt = \pi$.

### Deriving the coefficients

Suppose $f$ has a Fourier series, $f(t) = \frac{a_0}{2} + \sum_{n \ge 1}(a_n\cos nt + b_n\sin nt)$, and that we may integrate the series term by term. Fix an integer $m \ge 1$, multiply both sides by $\cos mt$ and integrate over $[-\pi, \pi]$:

$$
\int_{-\pi}^{\pi} f(t)\cos mt\,dt = \frac{a_0}{2}\int_{-\pi}^{\pi}\cos mt\,dt + \sum_{n = 1}^{\infty}\left(a_n\int_{-\pi}^{\pi}\cos nt\cos mt\,dt + b_n\int_{-\pi}^{\pi}\sin nt\cos mt\,dt\right).
$$

By Theorem 11.2, the first integral is zero ($m \ne 0$), every sine-cosine integral is zero, and among the cosine-cosine integrals only $n = m$ survives, with value $\pi$. What remains is $\int_{-\pi}^{\pi} f(t)\cos mt\,dt = \pi a_m$, which is the formula for $a_m$. Multiplying by $\sin mt$ instead gives $b_m$ the same way.

For the constant term multiply by $1 = \cos 0t$. Now the surviving integral is $\frac{a_0}{2}\int_{-\pi}^{\pi}1\,dt = \frac{a_0}{2}\cdot 2\pi = \pi a_0$, because $\int 1\cdot 1 = 2\pi$ is twice as large as $\int\cos^2 mt = \pi$. That doubling is the whole reason for writing $a_0/2$: with it, $a_0 = \frac1\pi\int f$ has the same shape as every other $a_n$. It also gives the constant term a meaning,

$$
\frac{a_0}{2} = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)\,dt = \text{the average value of } f \text{ over one period}.
$$

For the square wave this average is 0, which agrees with $a_0 = 0$ in Worked example 11.2.

> **Key idea: orthogonality turns an infinite system into one integral per unknown**
>
> Multiplying by $\cos mt$ or $\sin mt$ and integrating over a period isolates one coefficient, because all the other basis functions are orthogonal to it. The constant term is the average of $f$.

The argument shows that *if* $f$ has a Fourier series that can be integrated term by term, the coefficients must be the Fourier coefficients. It also shows uniqueness: a function has only one expression as a combination of $1$, $\cos nt$ and $\sin nt$ that can be integrated term by term (for instance a series that converges uniformly). The Problem Set 5 hint uses exactly this: $2\sin(t - \pi/3)$ has period $2\pi$, and expanding it with the subtraction formula, $2\sin(t - \pi/3) = 2\cos\frac\pi3\sin t - 2\sin\frac\pi3\cos t = \sin t - \sqrt3\cos t$, already *is* its Fourier series ($b_1 = 1$, $a_1 = -\sqrt3$, everything else zero), with no integrals at all. That every reasonable periodic function really is the sum of its series is the deeper half of Fourier's theorem; Section 11.8 states the precise result.

## 11.5 Functions with period 2L

Real signals rarely have period exactly $2\pi$. A clock signal might have period 2 microseconds; the lecture's favourite examples have period 2. The fix is a change of time scale.

Suppose $f(t)$ has period $P = 2L$; the number $L = P/2$ is called the **half-period**. Define a new function of a new variable $u$ by stretching time so that one period of $f$ becomes $2\pi$ units of $u$:

$$
g(u) = f\!\left(\frac{L}{\pi}u\right), \qquad\text{equivalently}\qquad u = \frac{\pi}{L}t .
$$

Then $g(u + 2\pi) = f\big(\frac{L}{\pi}u + 2L\big) = f\big(\frac{L}{\pi}u\big) = g(u)$, so $g$ has period $2\pi$ and Theorem 11.1 applies to it: $g(u) = \frac{a_0}{2} + \sum(a_n\cos nu + b_n\sin nu)$ with $a_n = \frac1\pi\int_{-\pi}^{\pi}g(u)\cos nu\,du$. Now change the variable back. With $u = \pi t/L$ we have $du = (\pi/L)\,dt$, and $u$ runs from $-\pi$ to $\pi$ exactly when $t$ runs from $-L$ to $L$:

$$
a_n = \frac1\pi\int_{-L}^{L} f(t)\cos\!\left(\frac{n\pi t}{L}\right)\frac{\pi}{L}\,dt = \frac1L\int_{-L}^{L} f(t)\cos\frac{n\pi t}{L}\,dt .
$$

The same computation works for $b_n$ and for $a_0$. This gives the general form used in the rest of the course.

> **Theorem 11.3 (Fourier series for period 2L)**
>
> If $f$ has period $2L$ (and is piecewise smooth), then $f(t) = \dfrac{a_0}{2} + \displaystyle\sum_{n = 1}^{\infty}\Big(a_n\cos\frac{n\pi t}{L} + b_n\sin\frac{n\pi t}{L}\Big)$ with the coefficients (11.5). The orthogonality relations (11.4) hold with $\int_{-\pi}^{\pi}$ replaced by $\frac{\pi}{L}\int_{-L}^{L}$ and $nt$ by $n\pi t/L$.

$$
a_0 = \frac1L\int_{-L}^{L} f(t)\,dt,\qquad a_n = \frac1L\int_{-L}^{L} f(t)\cos\frac{n\pi t}{L}\,dt,\qquad b_n = \frac1L\int_{-L}^{L} f(t)\sin\frac{n\pi t}{L}\,dt \qquad (11.5)
$$

The frequencies in the series are $n\pi/L = n\cdot 2\pi/P$, integer multiples of the base angular frequency $\omega = \pi/L$. For $L = \pi$ we recover Theorem 11.1; for $L = 1$ (period 2) the series is built from $\cos n\pi t$ and $\sin n\pi t$. As before, any interval of length $2L$ may be used for the integrals, and $a_0/2$ is the average of $f$ over a period.

> **Worked example 11.3: a sawtooth of period 2**
>
> Let $f(t) = t$ for $-1 < t < 1$, extended to have period 2. The graph climbs with slope 1 from $-1$ to $1$, drops back, and repeats: a sawtooth. Here $L = 1$, so $n\pi t/L = n\pi t$.
>
> The constant term: $a_0 = \int_{-1}^{1}t\,dt = 0$. The cosine terms: $a_n = \int_{-1}^{1}t\cos n\pi t\,dt = 0$, because the integrand takes opposite values at $t$ and $-t$, so the contributions of $[-1, 0]$ and $[0, 1]$ cancel. (Section 11.6 turns this observation into a rule.)
>
> The sine terms need integration by parts, using $\int t\sin kt\,dt = -\dfrac{t\cos kt}{k} + \dfrac{\sin kt}{k^2}$ with $k = n\pi$. The sine part vanishes at $t = \pm1$, so $b_n = \Big[-\dfrac{t\cos n\pi t}{n\pi}\Big]_{-1}^{1} = -\dfrac{\cos n\pi}{n\pi} - \dfrac{\cos n\pi}{n\pi} = -\dfrac{2(-1)^n}{n\pi} = \dfrac{2(-1)^{n+1}}{n\pi}$.
>
> So $f(t) = \dfrac2\pi\Big(\sin\pi t - \dfrac{\sin 2\pi t}{2} + \dfrac{\sin 3\pi t}{3} - \cdots\Big)$.
>
> Check at $t = \tfrac12$, where $f = \tfrac12$: $\sin(n\pi/2)$ is $1, 0, -1, 0, 1, \ldots$, so the series gives $\frac2\pi\big(1 - \frac13 + \frac15 - \cdots\big) = \frac2\pi\cdot\frac\pi4 = \frac12$.

The course's own example in this note is the period-2 triangle wave, $f(t) = |t|$ on $[-1, 1)$, whose series is $\frac12 - \frac{4}{\pi^2}\big(\cos\pi t + \frac{\cos 3\pi t}{9} + \frac{\cos 5\pi t}{25} + \cdots\big)$. Section 11.7 shows how to get it without integrating at all.

## 11.6 Even and odd functions

### Definitions and integral facts

Worked examples 11.2 and 11.3 each produced only sine terms, and the triangle wave produces only cosine terms. Symmetry explains it, and recognising symmetry halves the work of every computation.

A function is **even** if $f(-t) = f(t)$ for all $t$; its graph is symmetric about the vertical axis. Examples: $t^2$, $t^4$, any even power of $t$; $\cos at$ (its power series has only even powers); any constant. A function is **odd** if $f(-t) = -f(t)$ for all $t$; its graph is symmetric about the origin. Examples: $t$, $t^3$, any odd power; $\sin at$.

Two integral facts over a "balanced" interval $[-L, L]$:

$$
f \text{ even} \;\Longrightarrow\; \int_{-L}^{L} f(t)\,dt = 2\int_0^L f(t)\,dt, \qquad\qquad f \text{ odd} \;\Longrightarrow\; \int_{-L}^{L} f(t)\,dt = 0 .
$$

As areas these are clear: an even function has equal areas on the two sides; an odd function has equal and opposite signed areas. As a computation, split at 0 and substitute $s = -t$ in the left half: $\int_{-L}^{0} f(t)\,dt = \int_{0}^{L} f(-s)\,ds$, which is $+\int_0^L f$ for even $f$ and $-\int_0^L f$ for odd $f$.

Products follow the rules for multiplying even and odd powers of $t$: even times even is even, odd times odd is even, odd times even is odd. For instance, if $f$ and $g$ are odd then $(fg)(-t) = (-f(t))(-g(t)) = f(t)g(t)$.

### The coefficient rules

> **Theorem 11.4 (even and odd Fourier coefficient rules)**
>
> Let $f$ have period $2L$. If $f$ is even, then $b_n = 0$ for all $n$ and $a_n = \dfrac2L\displaystyle\int_0^L f(t)\cos\frac{n\pi t}{L}\,dt$: the series is a **cosine series**. If $f$ is odd, then $a_n = 0$ for all $n$ (including $a_0$) and $b_n = \dfrac2L\displaystyle\int_0^L f(t)\sin\frac{n\pi t}{L}\,dt$: the series is a **sine series**.

**Proof.** Suppose $f$ is even. Then $f(t)\cos(n\pi t/L)$ is even times even, hence even, so its integral over $[-L, L]$ is twice the integral over $[0, L]$; dividing by $L$ gives the stated $a_n$. And $f(t)\sin(n\pi t/L)$ is even times odd, hence odd, so its integral over $[-L, L]$ is zero: $b_n = 0$. The odd case is the same with the roles exchanged: $f(t)\sin(n\pi t/L)$ is odd times odd, hence even, and $f(t)\cos(n\pi t/L)$ is odd times even, hence odd. ∎

In applying the rule, be careful that the symmetry is that of the *periodic* function on the whole line, not just of the formula on one window. The function equal to $t$ on $[0, 2\pi)$ and extended with period $2\pi$ is neither even nor odd, even though the formula $t$ is odd.

> **Worked example 11.4: the parabola wave**
>
> Let $f(t) = t^2$ for $-\pi \le t \le \pi$, extended with period $2\pi$. At $t = \pm\pi$ both pieces meet at the value $\pi^2$, so the extended function is continuous, with a corner at each odd multiple of $\pi$. It is even, so $b_n = 0$ and we integrate only over $[0, \pi]$.
>
> Constant term: $a_0 = \dfrac2\pi\displaystyle\int_0^\pi t^2\,dt = \dfrac2\pi\cdot\dfrac{\pi^3}{3} = \dfrac{2\pi^2}{3}$, so the average value is $a_0/2 = \pi^2/3$.
>
> For $n \ge 1$, integrate by parts twice: $\displaystyle\int t^2\cos nt\,dt = \frac{t^2\sin nt}{n} + \frac{2t\cos nt}{n^2} - \frac{2\sin nt}{n^3}$. (Differentiate the right side to check: the terms $2t\sin nt/n$ and $-2t\sin nt/n$ cancel, as do $2\cos nt/n^2$ and $-2\cos nt/n^2$, leaving $t^2\cos nt$.) Between $0$ and $\pi$ the sine terms vanish and the middle term gives $2\pi(-1)^n/n^2$. Hence $a_n = \dfrac2\pi\cdot\dfrac{2\pi(-1)^n}{n^2} = \dfrac{4(-1)^n}{n^2}$.
>
> Therefore $t^2 = \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n = 1}^{\infty}\frac{(-1)^n\cos nt}{n^2} = \frac{\pi^2}{3} - 4\cos t + \cos 2t - \frac49\cos 3t + \cdots$ for $-\pi \le t \le \pi$.
>
> Numerical check at $t = \pi/2$, where $f = \pi^2/4 \approx 2.4674$. The cosines $\cos(n\pi/2)$ are $0, -1, 0, 1, 0, -1, \ldots$, so only even $n$ contribute: $\frac{\pi^2}{3} + 4\big(-\frac14 + \frac1{16} - \frac1{36} + \cdots\big)$. With twenty even terms this is $2.4686$; the series alternates and the error is below the first omitted term, $4/42^2 \approx 0.0023$.

Notice how fast the coefficients of $t^2$ shrink compared with the square wave's: like $1/n^2$ instead of $1/n$. Section 11.8 connects this to the fact that $t^2$ has no jumps.

## 11.7 Operations on Fourier series

The Session 22 notes stress that computing Fourier coefficients is enough work that you "really want to know all the possible tricks", and Mattuck admits in Lecture 15 that "they are not very clever tricks". They all rest on one principle: the Fourier series of a function is unique (Section 11.4), so any legitimate manipulation that produces a series of the form (11.1) has produced *the* Fourier series.

### Linearity, vertical shifts and vertical scaling

If $f$ and $g$ have period $2L$ then $c_1 f + c_2 g$ has Fourier coefficients $c_1 a_n(f) + c_2 a_n(g)$ and $c_1 b_n(f) + c_2 b_n(g)$, because the coefficient integrals are linear. In particular, adding a constant $c$ adds $c$ to the constant term (it raises $a_0/2$ by $c$) and changes nothing else; multiplying by $c$ multiplies every coefficient by $c$. So

$$
1 + \operatorname{sq}(t) = 1 + \frac4\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n}, \qquad 2\operatorname{sq}(t) = \frac8\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n}, \qquad \tfrac12\big(1 + \operatorname{sq}(t)\big) = \frac12 + \frac2\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n} .
$$

The last function is 0 on $(-\pi, 0)$ and 1 on $(0, \pi)$; Problem Set 5 computes its series from the integrals in Session 21 and again from $\operatorname{sq}$ in Session 22, and the two answers agree, as uniqueness says they must.

### Scaling and shifting in time

Replacing $t$ by $ct$ in a convergent identity is legitimate for any constant $c > 0$; it compresses the graph horizontally by the factor $c$ and multiplies every frequency by $c$. So $\operatorname{sq}(\pi t)$, a square wave of period 2 that jumps at the integers, has series $\frac4\pi\sum_{n\ \text{odd}}\frac{\sin n\pi t}{n}$. Practice Problems 23 does the same with the triangle wave to give it any base angular frequency $\omega$: $f(\omega t)$ has the same coefficients as $f(t)$, with each $nt$ replaced by $n\omega t$.

Replacing $t$ by $t - t_0$ shifts the graph right by $t_0$. The coefficients change, because $\sin n(t - t_0)$ is a mixture of $\sin nt$ and $\cos nt$; the addition formulas sort them out.

> **Worked example 11.5: a period-2 on-off wave and a shifted square wave**
>
> (a) In Lecture 17 Mattuck takes the function that equals 1 on $(0, 1)$ and 0 on $(-1, 0)$, with period 2. It is neither even nor odd, and its period is not $2\pi$. But lowering it by $\tfrac12$ makes it odd, and the result is half of the square wave squeezed to period 2: $f(t) = \tfrac12 + \tfrac12\operatorname{sq}(\pi t)$. Therefore $f(t) = \dfrac12 + \dfrac2\pi\Big(\sin\pi t + \dfrac{\sin 3\pi t}{3} + \dfrac{\sin 5\pi t}{5} + \cdots\Big)$, with no integral computed.
>
> (b) Let $h(t) = \operatorname{sq}(t + \pi/2)$, the square wave moved left by a quarter period; it equals $1$ for $|t| < \pi/2$ and $-1$ for $\pi/2 < |t| < \pi$. Substitute into (11.3): $h(t) = \frac4\pi\sum_{n\ \text{odd}}\frac1n\sin\big(nt + \frac{n\pi}{2}\big)$. By the addition formula $\sin(nt + n\pi/2) = \sin nt\cos(n\pi/2) + \cos nt\sin(n\pi/2)$, and for odd $n$, $\cos(n\pi/2) = 0$ while $\sin(n\pi/2)$ is $1, -1, 1, \ldots$ for $n = 1, 3, 5, \ldots$. Hence $h(t) = \dfrac4\pi\Big(\cos t - \dfrac{\cos 3t}{3} + \dfrac{\cos 5t}{5} - \cdots\Big)$.
>
> Check: $h$ is even, and the result is indeed a cosine series. At $t = 0$ it gives $\frac4\pi\cdot\frac\pi4 = 1 = h(0)$.

<!-- visual:f11-2 -->

The figure collects the family: $\operatorname{sq}(t)$, the raised and halved wave $\frac12(1 + \operatorname{sq} t)$, the time-compressed $\operatorname{sq}(\pi t)$ and the shifted $\operatorname{sq}(t + \pi/2)$, each with its series printed beside it. Read it column by column: a vertical change touches only the constant term or the overall size of the coefficients, a horizontal compression changes only the frequencies, and a horizontal shift changes the mix of sines and cosines but not the amplitude $\sqrt{a_n^2 + b_n^2}$ of any harmonic. That last observation matters for Section 11.14: a time shift changes phases, not amplitudes.

### Integration term by term

A Fourier series can be integrated term by term. The Session 22 notes start with $f(t) = 1 + \cos t + \frac{\cos 2t}{2} + \frac{\cos 3t}{3} + \cdots$ and integrate from 0 to $t$:

$$
h(t) = \int_0^t f(u)\,du = t + \sin t + \frac{\sin 2t}{2^2} + \frac{\sin 3t}{3^2} + \cdots .
$$

The constant term 1 integrates to $t$, which is not periodic. So $h$ is a perfectly good series but not a Fourier series. This always happens when $a_0 \ne 0$: the integral of a periodic function is periodic only if its average is zero.

When $a_0 = 0$ the result is a Fourier series, apart from its constant term, which must be computed separately as the average. Here is the most useful example.

> **Key example: integrating the square wave gives the triangle wave**
>
> For $|t| \le \pi$, $\int_0^t\operatorname{sq}(u)\,du = |t|$: the integral climbs with slope 1 to the right of 0 and, going left, accumulates $-1$ times a negative length. Integrating (11.3) term by term, $\int_0^t\sin nu\,du = (1 - \cos nt)/n$, so $|t| = \frac4\pi\sum_{n\ \text{odd}}\frac{1}{n^2} - \frac4\pi\sum_{n\ \text{odd}}\frac{\cos nt}{n^2}$. The constant $\frac4\pi\sum 1/n^2$ must equal the average of $|t|$ over a period, which is $\pi/2$. Hence the triangle wave $|t|$ on $[-\pi, \pi]$, extended with period $2\pi$, has the series (11.6), and as a bonus $\sum_{n\ \text{odd}}1/n^2 = \pi^2/8$.

$$
|t| = \frac\pi2 - \frac4\pi\left(\cos t + \frac{\cos 3t}{9} + \frac{\cos 5t}{25} + \cdots\right) = \frac\pi2 - \frac4\pi\sum_{n\ \text{odd}}\frac{\cos nt}{n^2}\qquad (-\pi \le t \le \pi) \qquad (11.6)
$$

Problem Set 5 asks for exactly this computation. Scaling it by $1/\pi$ both horizontally and vertically, $\frac1\pi\cdot|\pi t|$, gives back the period-2 triangle wave quoted at the end of Section 11.5.

### Differentiation term by term, and when it fails

Differentiating (11.6) term by term gives $\frac4\pi\big(\sin t + \frac{\sin 3t}{3} + \cdots\big)$, the square wave, which is the derivative of $|t|$ wherever that derivative exists. The Session 22 notes then ask what happens if you differentiate the square wave itself:

$$
\frac4\pi\big(\cos t + \cos 3t + \cos 5t + \cdots\big).
$$

This series does not converge anywhere in the ordinary sense: its terms do not even tend to zero. The function $\operatorname{sq}$ has derivative 0 everywhere except at the jumps, where the slope is "infinite" and $\operatorname{sq}'$ does not exist as a function. Chapter 12 introduces delta functions and generalized derivatives, which give this series a meaning.

> **Warning: when term-by-term differentiation is safe**
>
> Integration term by term is always allowed for the piecewise smooth functions of this chapter. Differentiation is allowed when the periodic function is continuous everywhere (no jumps, including at the ends of the window) and its derivative is piecewise smooth; then the differentiated series is the Fourier series of $f'$. The triangle wave satisfies this; the square wave and the sawtooth do not. (This precise statement goes beyond what the course notes state; it is the standard theorem.)

## 11.8 Convergence: what the series adds up to

### The theorem

We have been writing "=" between a function and its Fourier series. The course justifies this with a theorem whose proof, Mattuck says in Lecture 16, needs an analysis course ("rather difficult to prove"), but whose statement everyone is expected to know.

A period-$2L$ function is **piecewise smooth** if, in one period, there are only finitely many points $t_1 < t_2 < \cdots < t_k$ where $f$ fails to be differentiable with a continuous derivative, and at each of these points $f$ and $f'$ have one-sided limits from the left and from the right (which may differ). Jumps and corners are allowed; infinitely many wiggles and infinite spikes are not.

> **Theorem 11.5 (convergence of Fourier series)**
>
> If $f$ is periodic and piecewise smooth, then its Fourier series converges at every $t$. At a point where $f$ is continuous it converges to $f(t)$. At a jump it converges to the midpoint of the jump, $\tfrac12\big(f(t^-) + f(t^+)\big)$, the average of the left-hand and right-hand limits.

Two consequences. First, the value of $f$ at the jump itself is irrelevant: whatever value the square wave is given at $t = 0$, its series converges to $\frac12(-1 + 1) = 0$ there. Second, at points of continuity the theorem promises more than plausibility: the series really is the function.

Mattuck's example in Lecture 16 is the sawtooth $f(t) = t$ on $(-\pi, \pi)$ with period $2\pi$, whose series (Exercise 4) is $2\sum_{n \ge 1}(-1)^{n+1}\frac{\sin nt}{n}$. At $t = \pi$ the function jumps from $\pi$ down to $-\pi$. The theorem predicts the series converges to $\frac12(\pi + (-\pi)) = 0$ there, and indeed every term $\sin n\pi$ is zero, so the sum is 0 exactly.

<!-- visual:f11-3 -->

The left panel of the figure shows that sawtooth together with its partial sum $S_{10}$ and the limit function: the same line segments with open circles at their ends and filled dots at height 0 at $t = \pm\pi$. The right panel zooms in on the jump of the square wave at $t = 0$; it is discussed in Section 11.9.

### How fast the coefficients shrink

Compare three examples. The square wave and the sawtooth jump, and their coefficients shrink like $1/n$. The triangle wave and the parabola wave are continuous with corners, and theirs shrink like $1/n^2$. A function whose derivative is also continuous would have coefficients of order $1/n^3$ or smaller. Integration explains the pattern: integrating divides the $n$th coefficient by $n$ and removes one level of roughness. The practical lesson is that partial sums of a function with jumps converge slowly and with visible ripples, while partial sums of a continuous function are good after a handful of terms.

Beyond the course, there is a way to put a number on "how good". The **mean-square error** of the partial sum $S_N$ over one period can be computed from the coefficients alone, using orthogonality (expand $(f - S_N)^2$, integrate, and every cross term between different harmonics vanishes):

$$
\frac{1}{2L}\int_{-L}^{L}\big(f(t) - S_N(t)\big)^2\,dt = \frac{1}{2L}\int_{-L}^{L} f(t)^2\,dt - \frac{a_0^2}{4} - \frac12\sum_{n = 1}^{N}\big(a_n^2 + b_n^2\big). \qquad (11.7)
$$

Its square root is the root-mean-square (rms) error. Letting $N \to \infty$, the left side tends to zero for piecewise smooth $f$, which gives **Parseval's identity**. For the square wave, $f^2 = 1$ and $b_n^2 = 16/(\pi^2n^2)$ for odd $n$, so the rms error of $S_1$ is $\sqrt{1 - 8/\pi^2} \approx 0.435$, of $S_9$ about $0.201$, and of $S_{33}$ about $0.109$. For the triangle wave $|t|$ the corresponding numbers are $0.109$, $0.0115$ and $0.0019$: with the same number of terms the error is about 4 times smaller at $N = 1$, 17 times at $N = 9$ and 59 times at $N = 33$, and the gap keeps widening. Explore it yourself:

<!-- visual:i11-1 -->

In the interactive you choose a periodic function and the highest harmonic $N$; it draws $f$ and $S_N$, lists the coefficients, and reports the rms error from (11.7) and the largest value of $S_N$. Try the square wave and watch the plateau flatten while the peak next to the jump refuses to drop below about 1.18. Then switch to the triangle wave: by $N = 5$ the partial sum is hard to tell from the function at the scale of the plot.

## 11.9 Gibbs' phenomenon

The notes motivate this with a practical device: one that manipulates a periodic signal by finding its Fourier components, changing them, and adding them back up can only ever use finitely many terms. How well can a finite sum reproduce a jump?

**Gibbs' phenomenon** says that near a jump the partial sums always overshoot, by about 9% of the size of the jump, no matter how many terms are used. For the square wave the jump is from $-1$ to $1$, size 2, and the partial sums peak at about $1.18$ just to the right of 0 (and dip to about $-1.18$ just to the left). The course notes show this for $N = 1, 3, 9, 33$.

What *does* change with $N$ is where the overshoot happens: the peak moves towards the jump and gets narrower. So for a fixed $t \ne 0$ the error does tend to zero, as Theorem 11.5 says, but the maximum error over all $t$ does not. Convergence holds point by point, not uniformly near a jump.

### Locating the peak and computing its height

The following computation goes beyond the course notes, which state the 9% figure without proof; it uses only Chapter 4's tools and a Riemann sum.

Let $N = 2M - 1$ be odd, so $S_N(t) = \frac4\pi\sum_{k = 1}^{M}\frac{\sin(2k - 1)t}{2k - 1}$. Its derivative is $S_N'(t) = \frac4\pi\sum_{k = 1}^{M}\cos(2k - 1)t$. Multiply the sum by $2\sin t$ and use $2\sin t\cos(2k - 1)t = \sin 2kt - \sin(2k - 2)t$; the sum telescopes:

$$
2\sin t\sum_{k = 1}^{M}\cos(2k - 1)t = \sin 2Mt, \qquad\text{so}\qquad S_N'(t) = \frac{2}{\pi}\,\frac{\sin 2Mt}{\sin t} \quad (0 < t < \pi).
$$

The first zero of $S_N'$ to the right of 0 is at $2Mt = \pi$, that is, at $t = \pi/(2M) = \pi/(N + 1)$: this is the first peak, and it is the highest one (the later local maxima, at $t = 3\pi/(2M), 5\pi/(2M), \ldots$, are lower; we do not prove this, but the table and figure f11-3 show it, and the verification script checks it for each $N$ listed). Its height is

$$
S_N\!\left(\frac{\pi}{2M}\right) = \frac4\pi\sum_{k = 1}^{M}\frac{\sin x_k}{2k - 1}, \qquad x_k = \frac{(2k - 1)\pi}{2M}.
$$

Since $\frac{1}{2k - 1} = \frac{\pi}{2M x_k}$ and the points $x_k$ are the midpoints of $M$ equal subintervals of $[0, \pi]$ of width $\Delta x = \pi/M$, this is

$$
S_N\!\left(\frac{\pi}{2M}\right) = \frac2\pi\sum_{k = 1}^{M}\frac{\sin x_k}{x_k}\,\Delta x \;\longrightarrow\; \frac2\pi\int_0^{\pi}\frac{\sin x}{x}\,dx \approx 1.17898 \quad (M \to \infty),
$$

a midpoint Riemann sum. The overshoot tends to $0.17898$, which is $8.95\%$ of the jump 2, the "about 9%" of the notes.

| highest harmonic $N$ | 1 | 3 | 5 | 9 | 19 | 33 | 99 |
|---|---|---|---|---|---|---|---|
| peak location $\pi/(N + 1)$ | 1.5708 | 0.7854 | 0.5236 | 0.3142 | 0.1571 | 0.0924 | 0.0314 |
| peak height of $S_N$ | 1.2732 | 1.2004 | 1.1884 | 1.1823 | 1.1798 | 1.1793 | 1.1790 |

The table makes the two halves of the story visible: the location shrinks like $1/N$, the height settles at $1.179$. The right panel of figure f11-3 plots $S_9$, $S_{33}$ and $S_{99}$ near $t = 0$; their peaks march towards the jump at the same height.

> **Warning: what Gibbs' phenomenon does and does not say**
>
> The overshoot is a property of truncating a Fourier series at a jump. It does not mean the series converges to the wrong value (Theorem 11.5 still holds at every point), and it does not occur for continuous piecewise smooth functions such as the triangle wave, whose partial sums converge uniformly. In signal processing it appears as "ringing" next to sharp edges.

## 11.10 Application to infinite series

Theorem 11.5 turns every Fourier series into a machine for summing numerical series: evaluate both sides at a well-chosen point. The Session 22 notes use it to prove a famous formula found by Euler.

> **Worked example 11.6: Euler's sum of reciprocal squares**
>
> The parabola wave of Worked example 11.4 is continuous everywhere (the two ends of the window meet at height $\pi^2$), so by Theorem 11.5 its series converges to it at every point, including $t = \pi$. There $\cos n\pi = (-1)^n$, so $(-1)^n\cos n\pi = 1$ and $\pi^2 = \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n = 1}^{\infty}\frac1{n^2}$, which rearranges to $\displaystyle\sum_{n = 1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6}$.
>
> At $t = 0$ instead: $0 = \dfrac{\pi^2}{3} + 4\displaystyle\sum\frac{(-1)^n}{n^2}$, so $1 - \dfrac14 + \dfrac19 - \dfrac1{16} + \cdots = \dfrac{\pi^2}{12}$.
>
> Numerical check: the first 1000 terms of $\sum 1/n^2$ add to $1.643935$, and $\pi^2/6 = 1.644934$; the difference, $0.0009995$, is close to the tail estimate $\int_{1000}^{\infty}dx/x^2 = 0.001$.

The notes reach the same result with the period-$2\pi$ function equal to $t(\pi - t/2)$ on $[0, 2\pi]$. That function is our parabola in disguise: completing the square, $t(\pi - t/2) = \frac{\pi^2}{2} - \frac12(t - \pi)^2$, a parabola wave shifted right by $\pi$, flipped and raised. Using $\cos n(t - \pi) = (-1)^n\cos nt$ in the series of Worked example 11.4 gives $\frac{\pi^2}{2} - \frac12\big(\frac{\pi^2}{3} + 4\sum\frac{\cos nt}{n^2}\big) = \frac{\pi^2}{3} - 2\sum\frac{\cos nt}{n^2}$, which is the series the notes obtain by integrating by parts. Setting $t = 0$ there gives Euler's formula again.

Other evaluations we have already met: the square wave at $t = \pi/2$ gives Leibniz's $1 - \frac13 + \frac15 - \cdots = \frac\pi4$ (Worked example 11.2), and the triangle wave at $t = 0$ gives $1 + \frac19 + \frac1{25} + \cdots = \frac{\pi^2}{8}$ (Section 11.7). The three are consistent: the sum over odd $n$ plus the sum over even $n$ is $\frac{\pi^2}{8} + \frac14\cdot\frac{\pi^2}{6} = \frac{\pi^2}{6}$.

> **Warning: evaluate only where you know what the series converges to**
>
> At a jump the series converges to the midpoint, not to the value you wrote down for $f$. Evaluating the sawtooth series $2\sum(-1)^{n+1}\frac{\sin nt}{n}$ at $t = \pi$ gives 0, not $\pi$.

## 11.11 What a Fourier series means

The Session 22 notes give names to the two directions of the theory. **Fourier analysis** is the decomposition of a function $f(t)$ into its sinusoidal harmonics, also called its Fourier components. **Fourier synthesis** is the reverse: building $f$ back up by adding its components. Electronic devices called Fourier analysers and synthesisers do both, and so, the notes point out, do the ear and the brain (Section 11.14).

To compare harmonics it helps to combine each cosine-sine pair into one sinusoid, as in Chapter 4:

$$
a_n\cos n\omega t + b_n\sin n\omega t = A_n\cos(n\omega t - \phi_n), \qquad A_n = \sqrt{a_n^2 + b_n^2}, \quad \cos\phi_n = \frac{a_n}{A_n},\ \sin\phi_n = \frac{b_n}{A_n}\ (\text{so } \tan\phi_n = b_n/a_n,\ \phi_n \text{ in the quadrant of } (a_n, b_n)).
$$

The list of amplitudes $A_1, A_2, A_3, \ldots$ is the **amplitude spectrum** of $f$; drawn as a bar chart against frequency $n\omega$ it shows "how much" of each frequency the signal contains. For the square wave the spectrum is $A_n = 4/(n\pi)$ at odd $n$ and zero at even $n$; for the triangle wave $|t|$ it is $4/(\pi n^2)$ at odd $n$. A time shift changes the phases $\phi_n$ and leaves the amplitudes alone (Section 11.7), so the amplitude spectrum describes the *shape* of the signal independent of when it starts.

The point that Mattuck keeps returning to in Lecture 17 is that these frequencies are *hidden*. You cannot see the frequency 5 in the graph of a square wave of base frequency 1, yet it is there with amplitude $4/(5\pi) \approx 0.25$, a fifth of the fundamental. A system that is sensitive to frequency 5 will find it. That is the subject of the next two sections.

## 11.12 Solving p(D)x = f(t) term by term

### The method

Now we carry out the program of Section 11.1. The Session 23 notes describe it in two steps, which we follow.

Let $p(D)x = f(t)$ be a linear constant-coefficient equation and let $f$ have period $2L$ with base angular frequency $\omega = \pi/L$ and Fourier series $f(t) = \frac{a_0}{2} + \sum(a_n\cos n\omega t + b_n\sin n\omega t)$.

**Step 1: solve for one harmonic at a time.** For $p(D)x = \cos n\omega t$ use complex replacement, $p(D)z = e^{in\omega t}$, and the exponential response formula from Chapter 8: if $p(in\omega) \ne 0$, then $z_p = e^{in\omega t}/p(in\omega)$. Write $p(in\omega) = |p(in\omega)|e^{i\phi_n}$ in polar form. Then

$$
x_{n}^{c}(t) = \operatorname{Re}\frac{e^{in\omega t}}{|p(in\omega)|e^{i\phi_n}} = g_n\cos(n\omega t - \phi_n), \qquad g_n = \frac{1}{|p(in\omega)|}, \quad \phi_n = \operatorname{Arg} p(in\omega),
$$

and taking imaginary parts instead, $p(D)x = \sin n\omega t$ has $x_n^s = g_n\sin(n\omega t - \phi_n)$. The number $g_n$ is the **gain** and $\phi_n$ the **phase lag** at frequency $n\omega$, as in Chapter 10. For the constant term ($n = 0$) the response to the input 1 is the constant $1/p(0)$, provided $p(0) \ne 0$.

**Step 2: superpose, putting the coefficients back.** By linearity,

$$
x_{sp}(t) = \frac{a_0}{2\,p(0)} + \sum_{n = 1}^{\infty} g_n\Big(a_n\cos(n\omega t - \phi_n) + b_n\sin(n\omega t - \phi_n)\Big). \qquad (11.8)
$$

Each term has period $2L$, so $x_{sp}$ is periodic with the same period as the input. It is called the **steady periodic solution**. The notes call (11.8), written out for the spring-mass-dashpot $mx'' + bx' + kx = f(t)$ with an even input, "the general formula for the steady periodic response of a second-order LTI DE to an even periodic driver": there $p(0) = k$, $p(in\omega) = k - m(n\omega)^2 + ibn\omega$, and $x_{sp} = \frac{a_0}{2k} + \sum g_n a_n\cos(n\omega t - \phi_n)$.

Two remarks before examples. First, (11.8) multiplies the $n$th amplitude of the input by the gain at frequency $n\omega$: in the language of Section 11.11, **the output spectrum is the input spectrum times the gain curve sampled at the harmonics**. Second, for an undamped oscillator $x'' + \omega_0^2x = f(t)$ (the 18.03SC notes often write $\omega_n$ for the natural frequency; we keep $\omega_0$, as in Chapter 10, to avoid a clash with the index $n$), $p(in\omega) = \omega_0^2 - n^2\omega^2$ is real, so there is no phase lag to track. Practice Problems 21 checks directly that $x'' + \omega_0^2x = \cos\Omega t$ has the solution $\frac{\cos\Omega t}{\omega_0^2 - \Omega^2}$ when $\Omega \ne \omega_0$, because $\frac{d^2}{dt^2}\cos\Omega t = -\Omega^2\cos\Omega t$; the same is true with sine. Hence, term by term,

$$
x'' + \omega_0^2x = f(t) \;\Longrightarrow\; x_{sp} = \frac{a_0}{2\omega_0^2} + \sum_{n = 1}^{\infty}\frac{a_n\cos n\omega t + b_n\sin n\omega t}{\omega_0^2 - n^2\omega^2}, \qquad (11.9)
$$

valid as long as no denominator with a nonzero numerator vanishes (including $\omega_0^2$ itself in the constant term).

### An undamped example: the hidden fifth harmonic

The Session 23 notes solve $x'' + 9.1x = \operatorname{sq}(t)$ and find the third harmonic dominating, amplitude about $4.24$ against $0.157$ for the fundamental. Here is the same phenomenon one harmonic higher.

> **Worked example 11.7: an undamped oscillator driven by a square wave**
>
> Solve $x'' + 26x = \operatorname{sq}(t)$ for its steady periodic solution, and describe it.
>
> Step 1: for odd $n$, the equation $x_n'' + 26x_n = \dfrac{\sin nt}{n}$ has the solution $x_n = \dfrac{\sin nt}{n(26 - n^2)}$. (We leave out the factor $4/\pi$ until Step 2, as the notes do.)
>
> Step 2: by (11.3) and superposition, $x_{sp}(t) = \dfrac4\pi\displaystyle\sum_{n\ \text{odd}}\frac{\sin nt}{n(26 - n^2)}$.
>
> The amplitudes are $\dfrac{4}{\pi\cdot 1\cdot 25} \approx 0.0509$ for $n = 1$, $\dfrac{4}{\pi\cdot3\cdot17} \approx 0.0250$ for $n = 3$, $\dfrac{4}{\pi\cdot5\cdot1} \approx 0.2546$ for $n = 5$, $\dfrac{4}{\pi\cdot7\cdot(-23)} \approx -0.0079$ for $n = 7$ and $\approx -0.0026$ for $n = 9$.
>
> The fifth-harmonic term is five times larger than the fundamental and ten times larger than the third. So $x_{sp}(t) \approx 0.051\sin t + 0.025\sin 3t + 0.255\sin 5t$ plus small corrections: the mass oscillates mainly at frequency 5, five wiggles per period of the push, riding on a slow ripple at frequency 1. The reason is in the denominators: the natural frequency is $\sqrt{26} \approx 5.10$, so $26 - n^2$ is small exactly for $n = 5$. The input's fifth harmonic, only a fifth as large as its fundamental, is nearly resonant.
>
> The signs carry information too: for $n < \sqrt{26}$ the terms are positive multiples of $\sin nt$ (in phase with the input harmonic), for $n > \sqrt{26}$ negative multiples (in antiphase).
>
> The general solution is $x = x_{sp} + c_1\cos\sqrt{26}\,t + c_2\sin\sqrt{26}\,t$. Because $\sqrt{26}$ is irrational, the homogeneous part never shares a period with $x_{sp}$ (Section 11.13), so $x_{sp}$ is the only periodic solution.

<!-- visual:f11-4 -->

The figure puts the two spectra side by side. On the left, the amplitudes of the input $\operatorname{sq}(t)$: $1.273, 0.424, 0.255, 0.182, \ldots$, decreasing steadily. On the right, the amplitudes of $x_{sp}$, with the gain curve $1/|26 - \Omega^2|$ drawn behind them; its spike at $\Omega = \sqrt{26}$ singles out the bar at $n = 5$. The lower panel shows one period of the input and of the response; count the five oscillations. The notes compare this to a swing: you can push a swing into large oscillation even if you push only every third (here every fifth) time it comes back to you.

### A damped example

With damping, the gains stay finite even at an exact match, and the phases matter.

> **Worked example 11.8: a damped oscillator driven by a square wave**
>
> Find the steady periodic solution of $x'' + 0.4x' + 25x = \operatorname{sq}(t)$.
>
> Here $p(s) = s^2 + 0.4s + 25$, so $p(in) = (25 - n^2) + 0.4ni$. For the harmonic $\frac4\pi\frac{\sin nt}{n}$ the response is $\frac{4}{n\pi}g_n\sin(nt - \phi_n)$, with $g_n = 1/|p(in)|$ and $\phi_n = \operatorname{Arg}p(in) \in (0, \pi)$ (the imaginary part $0.4n$ is positive).
>
> $n = 1$: $p(i) = 24 + 0.4i$, $|p| = 24.0033$, $\phi_1 = 0.0167$; amplitude $\frac{4}{\pi}\cdot\frac{1}{24.0033} = 0.0530$.
>
> $n = 3$: $p(3i) = 16 + 1.2i$, $|p| = 16.0449$, $\phi_3 = 0.0749$; amplitude $\frac{4}{3\pi}\cdot\frac1{16.0449} = 0.0265$.
>
> $n = 5$: $p(5i) = 2i$, $|p| = 2$, $\phi_5 = \pi/2$; amplitude $\frac{4}{5\pi}\cdot\frac12 = 0.1273$.
>
> $n = 7$: $p(7i) = -24 + 2.8i$, $|p| = 24.1628$, $\phi_7 = 3.0255$; amplitude $0.0075$.
>
> So $x_{sp}(t) = \sum_{n\ \text{odd}}\frac{4}{n\pi|p(in)|}\sin(nt - \phi_n) \approx 0.0530\sin(t - 0.017) + 0.0265\sin(3t - 0.075) + 0.1273\sin(5t - \tfrac\pi2) + 0.0075\sin(7t - 3.026) + \cdots$.
>
> The natural frequency is exactly 5. Without damping this would be pure resonance (Section 11.13); with damping $b = 0.4$ the fifth harmonic still dominates, but its response is finite and lags the input harmonic by a quarter cycle: $0.1273\sin(5t - \pi/2) = -0.1273\cos 5t$. The harmonics below the natural frequency are almost in phase with their inputs, those above almost in antiphase.
>
> Every solution of the equation is $x_{sp}$ plus a homogeneous solution, and the characteristic roots $-0.2 \pm i\sqrt{24.96}$ have negative real part, so the homogeneous part decays like $e^{-0.2t}$. After $t = 23$ (under four periods of the input) it has shrunk by the factor $e^{-4.6} \approx 0.01$. Whatever the initial conditions, the motion settles onto $x_{sp}$: this is why it is called *steady*.

The course's own damped example is $x'' + 2x' + 9x = f(t)$ for a triangle wave of height 1 and period $2\pi$, with $f(t) = \frac12 - \frac4{\pi^2}\sum_{n\ \text{odd}}\frac{\cos nt}{n^2}$. The same two steps give $x_{sp} = \frac1{18} - \frac4{\pi^2}\sum_{n\ \text{odd}}\frac{\cos(nt - \phi_n)}{n^2R_n}$ with $R_n = \sqrt{(9 - n^2)^2 + 4n^2}$ and $\phi_n = \operatorname{Arg}(9 - n^2 + 2in)$. Exercise 17 asks you to work a lightly damped version of it numerically.

## 11.13 Periodic resonance

### When is there no periodic solution?

Formula (11.9) breaks down when a denominator $\omega_0^2 - n^2\omega^2$ is zero and the corresponding coefficient is not. That is ordinary pure resonance (Chapter 10), but now with a twist: the resonance can be with *any* harmonic of the input, not just its fundamental.

> **Theorem 11.6 (periodic resonance)**
>
> Let $f$ be piecewise smooth with period $2L$ and Fourier coefficients $a_n, b_n$ for the frequencies $n\omega$, $\omega = \pi/L$, and let $\omega_0 > 0$. The equation $x'' + \omega_0^2x = f(t)$ has a periodic solution if and only if $f$ has no harmonic at the frequency $\omega_0$; that is, either $\omega_0$ is not an integer multiple of $\omega$, or $\omega_0 = N\omega$ with $a_N = b_N = 0$. In that case (11.9), summed over the terms with nonzero coefficients, is a periodic solution. If $\omega_0 = N\omega$ with $a_N$ or $b_N$ nonzero, every solution grows without bound.

**Proof.** *If.* When no term has a zero denominator, every term of (11.9) solves the equation with its own harmonic as input, and for large $n$ the $n$th term is at most $\frac{|a_n| + |b_n|}{n^2\omega^2 - \omega_0^2}$ in size, which is smaller than a constant times $1/n^2$ because Fourier coefficients of a piecewise smooth function are bounded. So the series converges, and its sum is periodic with period $2L$. Differentiating it twice term by term and adding $\omega_0^2$ times it reproduces, term by term, the Fourier series of $f$; that the sum therefore really solves the equation is a convergence argument beyond the course, which takes this step for granted.

*Only if.* Suppose $\omega_0 = N\omega$ and $(a_N, b_N) \ne (0, 0)$. Split the input as $f = f_N + r$, where $f_N = a_N\cos\omega_0t + b_N\sin\omega_0t$ is the resonant harmonic and $r$ is everything else. By the first part, $x'' + \omega_0^2x = r$ has a periodic, hence bounded, solution $x_r$. For $f_N$ the resonant response formula of Chapter 10 gives

$$
x'' + \omega_0^2x = a_N\cos\omega_0t + b_N\sin\omega_0t \quad\text{has the solution}\quad x_N = \frac{t}{2\omega_0}\big(a_N\sin\omega_0t - b_N\cos\omega_0t\big),
$$

which you can check by differentiating twice. So every solution is $x = x_r + x_N + c_1\cos\omega_0t + c_2\sin\omega_0t$. Here $x_N$ is a sinusoid of amplitude $\frac{t}{2\omega_0}\sqrt{a_N^2 + b_N^2}$, which grows without bound, while all the other pieces are bounded. Hence every solution is unbounded. A continuous periodic function is bounded (it takes on one period all the values it ever takes), so no solution is periodic. ∎

For $\omega_0 = 0$ (no spring at all, $x'' = f$) the same reasoning applies to the constant term: if $a_0 \ne 0$, integrating twice produces $\frac{a_0}{4}t^2$, and there is no periodic solution. Practice Problems 21 notes this case as resonance too.

Practice Problems 23 states the criterion as the course wants it remembered: the driven oscillator has no periodic solution if and only if its natural frequency "coincides with the angular frequency of a term with nonzero coefficient" in the Fourier expansion of the input. To test for resonance you need only know *which* harmonics are present, which symmetry usually tells you without any integration.

> **Worked example 11.9: testing for periodic resonance**
>
> (Adapted from Problem Set 6, Part I.) Decide whether each system has a periodic solution, without solving.
>
> (a) $x'' + 9x = \operatorname{sq}(t)$. Natural frequency 3. The square wave contains every odd harmonic, in particular $\sin 3t$ with coefficient $\frac{4}{3\pi} \ne 0$. Resonance: no periodic solution; the response grows like $t$.
>
> (b) $x'' + 16x = \operatorname{sq}(t)$. Natural frequency 4, an even integer. The square wave has no even harmonics, so no term resonates and (11.9) gives the periodic solution $\frac4\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n(16 - n^2)}$.
>
> (c) $2x'' + 8\pi^2x = F(t)$, where $F$ is the sawtooth of period 2 from Worked example 11.3. Natural frequency $\sqrt{8\pi^2/2} = 2\pi$. The sawtooth contains $\sin n\pi t$ for *every* $n \ge 1$ with $b_n = \frac{2(-1)^{n+1}}{n\pi} \ne 0$, in particular $n = 2$. Resonance.
>
> (d) $x'' + 10x = F(t)$ with the same $F$. Natural frequency $\sqrt{10} \approx 3.16$, which is not a multiple of $\pi$. No resonance, even though $\sqrt{10}$ is close to $\pi$: the term $n = 1$ has the large but finite amplitude $\frac{2}{\pi}\cdot\frac{1}{10 - \pi^2} \approx 4.88$.

### Near resonance and the hidden harmonic

Theorem 11.6 is an all-or-nothing statement. The more useful practical message is the one Worked example 11.7 showed: when $\omega_0$ is *close* to a harmonic $N\omega$ that is present in the input, the $N$th term of $x_{sp}$ dominates the response. Mattuck's illustration in Lecture 17 uses the on-off wave of Worked example 11.5(a), $f(t) = \frac12 + \frac2\pi\sum_{n\ \text{odd}}\frac{\sin n\pi t}{n}$, as input to $x'' + 100x = f(t)$, natural frequency 10. Formula (11.9) gives

$$
x_{sp}(t) = \frac{1}{200} + \frac2\pi\sum_{n\ \text{odd}}\frac{\sin n\pi t}{n(100 - n^2\pi^2)} \approx 0.0050 + 0.0071\sin\pi t + 0.0190\sin 3\pi t - 0.0009\sin 5\pi t - \cdots .
$$

The term $\sin 3\pi t$ wins, because $3\pi \approx 9.42$ is the harmonic closest to 10. "Where in that is the frequency three pi?", Mattuck asks of the input graph; you cannot see it, but the oscillator finds it. With natural frequency 5 instead, he notes, none of the hidden frequencies $\pi, 3\pi, 5\pi, \ldots$ would be close and nothing would stand out.

The same mechanism is the principle of tuning. Practice Problems 23 imagines a radio receiver: the input frequency $\omega$ is fixed and we vary the natural frequency $\omega_0$ of the circuit. As $\omega_0$ approaches any odd multiple $n\omega$ of a square-wave input, the gain at that harmonic becomes large and the response is essentially that single harmonic. Just below the harmonic, the dominant term is a large positive multiple of the input harmonic (in phase); just above, a large negative multiple (in antiphase), exactly as in Problem Set 6, Part II. Try it:

<!-- visual:i11-2 -->

The interactive drives $mx'' + bx' + kx = f(t)$ with a periodic input of base frequency 1 and lets you move the natural frequency and the damping. Bars show the amplitude of each harmonic in the steady periodic response; the curve behind them is the gain. With $b = 0$, slide $\omega_0$ through 3: the bar at $n = 3$ shoots up, the readout reports that there is no periodic solution at exactly $\omega_0 = 3$, and the time plot changes from three in-phase wiggles per period to three antiphase wiggles. Switch the input to the triangle wave and the even-harmonic positions stay quiet, as they must.

### More than one periodic solution

Usually the steady periodic solution is *the* periodic solution, but undamped systems have a subtlety, explored in Problem Set 6, Part II and Practice Problems 23. Every solution of $x'' + \omega_0^2x = f(t)$ (without resonance) is $x_{sp} + c_1\cos\omega_0t + c_2\sin\omega_0t$. The first part has period $2\pi/\omega$, the homogeneous part period $2\pi/\omega_0$. If the two have a common period, $M\cdot\frac{2\pi}{\omega_0} = N\cdot\frac{2\pi}{\omega}$ for positive integers $M, N$, that is, if

$$
\omega_0 = \frac{M}{N}\,\omega \quad\text{is a rational multiple of } \omega ,
$$

then *every* solution is periodic (with period $2\pi N/\omega$), so there are infinitely many periodic solutions. Now suppose $f$ is not constant (so that $x_{sp}$ is not constant either) and $\omega_0/\omega$ is irrational; then $x_{sp}$ is the only periodic solution. The reason: let $h = c_1\cos\omega_0t + c_2\sin\omega_0t$ and suppose $x_{sp} + h$ has some period $T$. Then $h(t + T) - h(t) = x_{sp}(t) - x_{sp}(t + T)$ for all $t$. The left side is a sinusoid of frequency $\omega_0$ or zero; the right side has period $2L = 2\pi/\omega$. A non-constant continuous periodic function has all its periods among the integer multiples of its minimal period, so a nonzero left side would force $2\pi/\omega$ to be an integer multiple of $2\pi/\omega_0$, making $\omega_0/\omega$ an integer. So both sides vanish, which means $h$ has period $T$ and so does $x_{sp}$. If $h \ne 0$, the minimal periods of $h$ and of $x_{sp}$ would then both divide $T$, so their ratio is rational; since $2L$ is a whole multiple of the minimal period of $x_{sp}$, this makes $\omega_0/\omega$ rational, a contradiction. Hence $h = 0$. (Exercise 18(c) carries this argument out in a concrete case.) If $f$ is constant, $x_{sp}$ is constant and every solution $x_{sp} + h$ is periodic. For example, with $\operatorname{sq}(t)$ as input and $\omega_0 = 2$, every solution has period $2\pi$; with $\omega_0 = \frac32$, every solution has period $4\pi$; with $\omega_0 = \sqrt{26}$, as in Worked example 11.7, only $x_{sp}$ is periodic.

With damping ($b > 0$) the subtlety disappears: $p(in\omega) = k - mn^2\omega^2 + ibn\omega$ has nonzero imaginary part for $n \ge 1$ and $p(0) = k > 0$, so (11.8) always works, and since homogeneous solutions decay to zero, none of them is periodic except 0. A damped system driven periodically has exactly one periodic solution, and every solution approaches it.

## 11.14 Hearing: Fourier analysis by resonance

### The question

Lecture 17 begins with a musical triad. Sing three notes together and the air carries a single pressure wave $f(t)$, periodic but "a mess", which no one could decompose by eye. Yet most listeners hear three notes. In effect the ear writes the messy $f$ as a sum of three pure oscillations: it does Fourier analysis. "Does your brain have a little integrator in it, which calculates the coefficients?" Mattuck asks, and answers no; it has to do something else.

### The answer: an array of resonators

The answer is Section 11.13. The course's description, which Mattuck calls hand-waving and the notes describe "in very general terms", goes like this. The eardrum passes the pressure wave through three small bones to a membrane of the inner ear, which sets the fluid of the cochlea vibrating according to $f(t)$. The cochlea contains about twenty thousand hair-like cells of graded lengths, each with its own natural frequency, "just like a bunch of organ pipes". Each cell is a lightly damped oscillator driven by the same input $f$, so by (11.8) each responds strongly only to the harmonic of $f$ nearest its natural frequency. The cells that respond send signals along the auditory nerve, and the brain synthesises the received components into the sound we experience. As Lecture 17 puts it, "the Fourier analysis is done by resonance".

This is the same calculation as Worked examples 11.7 and 11.8, repeated twenty thousand times with different natural frequencies. The limitation of the analogy should be clear: real hair cells are coupled to each other and to an active amplification mechanism, and their responses overlap; the course offers the picture as an explanation of the principle, not as physiology.

### Complex coefficients and the sound applet

The Session 23 Mathlet "Fourier Coefficients: Complex with Sound" builds periodic functions from complex exponentials instead of sines and cosines, and plays them. The translation uses Euler's formula. For real numbers $a, b$ and $\theta = n\omega t$,

$$
a\cos\theta + b\sin\theta = a\,\frac{e^{i\theta} + e^{-i\theta}}{2} + b\,\frac{e^{i\theta} - e^{-i\theta}}{2i} = \frac{a - ib}{2}\,e^{i\theta} + \frac{a + ib}{2}\,e^{-i\theta}.
$$

So a real Fourier series can be written $f(t) = \sum_{n = -\infty}^{\infty}c_ne^{in\omega t}$ with $c_0 = a_0/2$, $c_n = (a_n - ib_n)/2$ and $c_{-n} = \overline{c_n}$ for $n \ge 1$. Beyond the course, multiplying by $e^{-im\omega t}$ and integrating over a period, where $\int e^{i(n - m)\omega t}\,dt = 0$ for $n \ne m$, gives the single formula $c_n = \frac{1}{2L}\int_{-L}^{L}f(t)e^{-in\omega t}\,dt$. The amplitude of the $n$th harmonic is $A_n = 2|c_n|$ for $n \ge 1$, and the argument of $c_n$ is minus its phase lag.

The applet uses only positive $n$ and graphs (and plays) the real part $\operatorname{Re}\sum_{n \ge 1}c_ne^{in\omega t}$, so its harmonic $n$ has amplitude $|c_n|$. Because $\operatorname{Re}(-ie^{i\theta}) = \sin\theta$, a square wave of amplitude 2 is obtained with $c_n = -\frac{8i}{n\pi}$ for odd $n$ and $c_n = 0$ for even $n$, which is what the applet notes prescribe: then $\operatorname{Re}(c_ne^{in\omega t}) = \frac{8}{n\pi}\sin n\omega t = 2\cdot\frac{4}{n\pi}\sin n\omega t$. With the base frequency set to the note A440, $\omega = 2\pi\cdot440$ rad/s.

Two observations from the applet connect Fourier series with what we hear. Changing the argument of $c_1$ slides the graph left or right, yet the sound does not change: the ear does not detect phase, only the amplitude spectrum. And adding higher harmonics with amplitudes well below the fundamental leaves the pitch unchanged while altering the quality of the sound (its timbre); only when a harmonic's amplitude approaches the fundamental's may it be heard as a separate note. The pitch of a periodic sound is its base frequency; its character is its spectrum.

## 11.15 Exercises

1. **(Concept)** Find the minimal period and the base angular frequency of (a) $\cos(\pi t/5)$; (b) $|\sin 4t|$; (c) $\cos^2 3t$; (d) $\sin 2t + \cos 3t$; (e) $\cos 6t + \cos 10t$.
2. **(Concept)** (Adapted from the Unit 3 Exam.) A periodic function has Fourier series $f(t) = 1 + \sum_{n = 1}^{\infty}3^{-n}\cos(n\pi t/3)$. (a) What is its minimal period? (b) Is $f$ even, odd, neither or both? (c) Give the Fourier series of a periodic solution of $x'' + \omega_0^2x = f(t)$, when one exists. (d) For which $\omega_0 \ge 0$ is there no periodic solution?
3. **(Computation)** Let $f$ have period $2\pi$ with $f(t) = -1$ for $-\pi < t < 0$ and $f(t) = 3$ for $0 < t < \pi$. Compute its Fourier coefficients from the integral formulas, and then check your answer by writing $f$ in terms of $\operatorname{sq}(t)$.
4. **(Computation)** Find the Fourier series of the sawtooth $f(t) = t$ for $-\pi < t < \pi$, period $2\pi$. Check it at $t = \pi/2$, and say what it converges to at $t = \pi$.
5. **(Computation)** Find the Fourier series of the period-2 function with $f(t) = t^2$ for $-1 \le t \le 1$, first from the period-$2L$ formulas and then by rescaling Worked example 11.4.
6. **(Computation)** Find the Fourier series of $|\sin t|$. What is its minimal period, and how does that show up in the series?
7. **(Proof)** Use $\sin at = (e^{iat} - e^{-iat})/(2i)$ to prove that for integers $m, n \ge 1$, $\int_{-\pi}^{\pi}\sin mt\sin nt\,dt$ is $0$ if $m \ne n$ and $\pi$ if $m = n$.
8. **(Proof)** (a) Show that every function $f$ can be written uniquely as $f = f_e + f_o$ with $f_e$ even and $f_o$ odd, and give formulas for $f_e$ and $f_o$. (b) If $f$ has period $2L$, show that the cosine part of the Fourier series of $f$ (including the constant term) is the Fourier series of $f_e$, and the sine part is that of $f_o$. (c) Check this for the function equal to 0 on $(-\pi, 0)$ and 1 on $(0, \pi)$.
9. **(Computation)** (Adapted from Problem Set 5, Part II.) Without computing any integrals, find the Fourier series of (a) $1 - \operatorname{sq}(t)$; (b) $3\operatorname{sq}(2t)$, and give its minimal period; (c) $\operatorname{sq}(t - \pi/2)$. (d) Now regard $\operatorname{sq}(t)$ as a function of period $4\pi$ and compute its coefficients from the period-$2L$ formulas. Compare with (11.3).
10. **(Computation)** (Adapted from Problem Set 5, Part II.) Let $g$ have period $2\pi$ with $g(t) = t$ for $-\pi/2 \le t \le \pi/2$ and $g(t) = \pi - t$ for $\pi/2 \le t \le 3\pi/2$. Express $g'$ in terms of $\operatorname{sq}$, and use term-by-term integration to find the Fourier series of $g$. Check the result at $t = \pi/2$.
11. **(Concept)** (a) Differentiate the series of Worked example 11.4 term by term and compare with Exercise 4. Why is this legitimate? (b) Differentiate the sawtooth series of Exercise 4 term by term. Show that the result does not converge at $t = 0$, and explain what went wrong.
12. **(Concept)** Let $f$ have period $2\pi$ with $f(t) = e^t$ for $-\pi < t \le \pi$. Without computing any coefficients, find the value to which its Fourier series converges at $t = 0$, $t = \pi$, $t = 3\pi/2$ and $t = 2\pi$.
13. **(Computation)** For the square wave, find the maximum of $S_3(t) = \frac4\pi\big(\sin t + \frac13\sin 3t\big)$ on $(0, \pi/2]$ and its location. Express the overshoot as a percentage of the jump and compare with the limiting value of Section 11.9.
14. **(Application)** (a) Deduce $\sum_{n \ge 1}1/n^2 = \pi^2/6$ from $\sum_{n\ \text{odd}}1/n^2 = \pi^2/8$ alone. (b) Use Exercise 6 to evaluate $\sum_{k \ge 1}\frac{1}{4k^2 - 1}$ and $\sum_{k \ge 1}\frac{(-1)^{k+1}}{4k^2 - 1}$.
15. **(Computation)** (Adapted from Problem Set 6, Part I.) Find a periodic solution of $x'' + 2x = F(t)$, where $F$ is the sawtooth of Exercise 4, as a Fourier series, and give its first four coefficients. Is it the only periodic solution?
16. **(Application)** (Adapted from Problem Set 6, Part I.) Without solving, decide whether each equation has a periodic solution. (a) $x'' + 16x = \operatorname{sq}(\pi t)$. (b) $4x'' + \pi^2x = T(t)$, where $T$ is the period-2 triangle wave with $T(t) = |t|$ on $[-1, 1]$. (c) $x'' + 9\pi^2x = h(t)$, where $h$ is the on-off wave of Worked example 11.5(a). (d) $x'' + 4\pi^2x = h(t)$; in this case also decide whether every solution is periodic.
17. **(Application)** A lightly damped sensor obeys $x'' + 0.2x' + 9x = |t|$, where $|t|$ denotes the triangle wave (11.6). Find the steady periodic response through the fifth harmonic, with numerical gains and phase lags, and identify the dominant harmonic. Compare the size of the third harmonic in the input and in the output.
18. **(Proof)** Consider $x'' + \omega_0^2x = \operatorname{sq}(t)$ with $\omega_0 > 0$. (a) For which $\omega_0$ is there no periodic solution? (b) Show that for $\omega_0 = 2$ every solution is periodic, and find a common period; do the same for $\omega_0 = 3/2$. (c) Show that for $\omega_0 = \sqrt2$ there is exactly one periodic solution. (d) Explain why for $x'' + bx' + \omega_0^2x = \operatorname{sq}(t)$ with $b > 0$ there is always exactly one periodic solution.
19. **(Application)** A periodic sound has pressure $f(t) = \sin\omega t + 0.5\cos 2\omega t - 0.5\sin 2\omega t$ with base frequency $\nu = 220$ Hz. (a) Find $\omega$ and the amplitude spectrum. (b) Write $f$ as $\sum c_ne^{in\omega t}$ over all integers $n$, and give the positive-$n$ coefficients that the sound applet would need to produce the same graph. (c) What happens to the amplitude spectrum and to the sound if $f$ is delayed by $1/880$ second?

### Solutions

> **Solution 11.1**
>
> (a) Angular frequency $\pi/5$, so $P = 2\pi/(\pi/5) = 10$ and base angular frequency $\pi/5$.
>
> (b) $\sin 4(t + \pi/4) = \sin(4t + \pi) = -\sin 4t$, so $|\sin 4t|$ repeats after $\pi/4$. It vanishes exactly at $t = k\pi/4$, so no smaller shift maps zeros to zeros: $P = \pi/4$, base angular frequency 8.
>
> (c) $\cos^2 3t = \frac12 + \frac12\cos 6t$, so $P = 2\pi/6 = \pi/3$ and base angular frequency 6.
>
> (d) Periods $\pi$ and $2\pi/3$. A common period satisfies $k\pi = m\cdot\frac{2\pi}{3}$, i.e. $3k = 2m$, smallest $k = 2$: $P = 2\pi$, base angular frequency 1 (the largest number dividing 2 and 3).
>
> (e) Periods $\pi/3$ and $\pi/5$; $k\pi/3 = m\pi/5$ gives $5k = 3m$, smallest $k = 3$: $P = \pi$, base angular frequency 2 (the largest number dividing 6 and 10).

> **Solution 11.2**
>
> (a) The frequencies present are $n\pi/3$, all integer multiples of $\pi/3$, and the term $n = 1$ has nonzero coefficient $1/3$. A period of $f$ must be a period of each harmonic present (by uniqueness of Fourier series, $f(t + P)$ and $f(t)$ have the same coefficients only if each harmonic repeats), so the minimal period is $2\pi/(\pi/3) = 6$.
>
> (b) It is a cosine series, so $f$ is even. It is not odd, since $f(0) = 1 + \sum 3^{-n} = 1 + \frac12 = \frac32 \ne 0$.
>
> (c) By (11.9) with $a_0/2 = 1$, $a_n = 3^{-n}$ and frequencies $n\pi/3$: $x_p(t) = \dfrac{1}{\omega_0^2} + \displaystyle\sum_{n = 1}^{\infty}\frac{\cos(n\pi t/3)}{3^n\big(\omega_0^2 - n^2\pi^2/9\big)}$.
>
> (d) Every coefficient is nonzero, so there is no periodic solution exactly when $\omega_0 = n\pi/3$ for some $n = 1, 2, 3, \ldots$, and also for $\omega_0 = 0$ (then $x'' = f$ with average 1, and $x$ grows like $t^2/2$).

> **Solution 11.3**
>
> $a_0 = \frac1\pi\big(\int_{-\pi}^{0}(-1)\,dt + \int_0^{\pi}3\,dt\big) = \frac1\pi(-\pi + 3\pi) = 2$.
>
> For $n \ge 1$, $a_n = \frac1\pi\big(-\int_{-\pi}^{0}\cos nt\,dt + 3\int_0^{\pi}\cos nt\,dt\big) = 0$ since $\sin nt$ vanishes at $0, \pm\pi$.
>
> $b_n = \frac1\pi\big(-\int_{-\pi}^{0}\sin nt\,dt + 3\int_0^{\pi}\sin nt\,dt\big)$. Now $\int_{-\pi}^{0}\sin nt\,dt = \frac{-1 + \cos n\pi}{n}$ and $\int_0^\pi\sin nt\,dt = \frac{1 - \cos n\pi}{n}$, so $b_n = \frac{1}{n\pi}\big((1 - \cos n\pi) + 3(1 - \cos n\pi)\big) = \frac{4(1 - (-1)^n)}{n\pi}$, which is $\frac{8}{n\pi}$ for odd $n$ and 0 for even $n$.
>
> So $f(t) = 1 + \frac8\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n}$. Check: $f = 1 + 2\operatorname{sq}(t)$ (it is $1 - 2 = -1$ on the left and $1 + 2 = 3$ on the right), and $1 + 2\cdot\frac4\pi\sum\frac{\sin nt}{n}$ is the same series.

> **Solution 11.4**
>
> $f$ is odd, so $a_n = 0$ and $b_n = \frac2\pi\int_0^\pi t\sin nt\,dt$. With $\int t\sin nt\,dt = -\frac{t\cos nt}{n} + \frac{\sin nt}{n^2}$: $b_n = \frac2\pi\Big(-\frac{\pi\cos n\pi}{n}\Big) = \frac{2(-1)^{n+1}}{n}$.
>
> So $t = 2\big(\sin t - \frac{\sin 2t}{2} + \frac{\sin 3t}{3} - \cdots\big)$ for $-\pi < t < \pi$.
>
> At $t = \pi/2$: $\sin(n\pi/2) = 1, 0, -1, 0, \ldots$, so the series is $2(1 - \frac13 + \frac15 - \cdots) = 2\cdot\frac\pi4 = \frac\pi2$, correct.
>
> At $t = \pi$ the periodic function jumps from $\pi$ to $-\pi$; by Theorem 11.5 the series converges to the midpoint 0, as it must, since every term $\sin n\pi$ is 0.

> **Solution 11.5**
>
> With $L = 1$ and $f$ even: $a_0 = \int_{-1}^{1}t^2\,dt = \frac23$, and $a_n = 2\int_0^1 t^2\cos n\pi t\,dt$. Using the antiderivative of Worked example 11.4 with $n$ replaced by $k = n\pi$, $\int t^2\cos kt\,dt = \frac{t^2\sin kt}{k} + \frac{2t\cos kt}{k^2} - \frac{2\sin kt}{k^3}$, the sine terms vanish at 0 and 1 and $a_n = 2\cdot\frac{2\cos n\pi}{n^2\pi^2} = \frac{4(-1)^n}{n^2\pi^2}$. So $t^2 = \frac13 + \frac{4}{\pi^2}\sum_{n \ge 1}\frac{(-1)^n\cos n\pi t}{n^2}$ on $[-1, 1]$.
>
> By rescaling: for $|t| \le 1$, $t^2 = \frac{1}{\pi^2}(\pi t)^2$, and $\pi t \in [-\pi, \pi]$. Substituting $\pi t$ into Worked example 11.4 and dividing by $\pi^2$: $\frac1{\pi^2}\big(\frac{\pi^2}{3} + 4\sum\frac{(-1)^n\cos n\pi t}{n^2}\big)$, the same series.

> **Solution 11.6**
>
> $|\sin(t + \pi)| = |-\sin t| = |\sin t|$, and $|\sin t| = 0$ only at multiples of $\pi$, so the minimal period is $\pi$. We may still use the period-$2\pi$ formulas. The function is even, so $b_n = 0$, $a_n = \frac2\pi\int_0^\pi\sin t\cos nt\,dt$.
>
> $a_0 = \frac2\pi\int_0^\pi\sin t\,dt = \frac4\pi$.
>
> For $n \ge 1$ use $\sin t\cos nt = \frac12\big(\sin(n + 1)t - \sin(n - 1)t\big)$ and $\int_0^\pi\sin kt\,dt = \frac{1 - (-1)^k}{k}$ for $k \ge 1$. For $n = 1$: $a_1 = \frac2\pi\cdot\frac12\int_0^\pi\sin 2t\,dt = 0$. For $n \ge 2$: $a_n = \frac1\pi\Big(\frac{1 - (-1)^{n+1}}{n + 1} - \frac{1 - (-1)^{n-1}}{n - 1}\Big)$. For odd $n$ both numerators are 0. For even $n$ both are 2, and $a_n = \frac2\pi\big(\frac{1}{n + 1} - \frac{1}{n - 1}\big) = -\frac{4}{\pi(n^2 - 1)}$.
>
> So $|\sin t| = \dfrac2\pi - \dfrac4\pi\Big(\dfrac{\cos 2t}{3} + \dfrac{\cos 4t}{15} + \dfrac{\cos 6t}{35} + \cdots\Big)$; numerically $a_2 = -0.4244$, $a_4 = -0.0849$.
>
> Only even frequencies appear: in terms of the true base angular frequency 2, these are the harmonics $1, 2, 3, \ldots$ of a period-$\pi$ function. Treating a function as having a longer period than its minimal one never adds new harmonics; it only renumbers them.

> **Solution 11.7**
>
> $\sin mt\sin nt = \frac{(e^{imt} - e^{-imt})(e^{int} - e^{-int})}{(2i)^2} = -\frac14\big(e^{i(m + n)t} + e^{-i(m + n)t} - e^{i(m - n)t} - e^{-i(m - n)t}\big)$.
>
> For an integer $k \ne 0$, $\int_{-\pi}^{\pi}e^{ikt}\,dt = \frac{e^{ik\pi} - e^{-ik\pi}}{ik} = \frac{2i\sin k\pi}{ik} = 0$; for $k = 0$ the integral is $2\pi$.
>
> If $m \ne n$, all four exponents $\pm(m + n)$, $\pm(m - n)$ are nonzero integers, so the integral is 0. If $m = n \ge 1$, the first two still integrate to 0, and $e^{i(m - n)t} = e^{-i(m - n)t} = 1$ each integrate to $2\pi$, giving $-\frac14(0 + 0 - 2\pi - 2\pi) = \pi$. ∎

> **Solution 11.8**
>
> (a) If $f = f_e + f_o$, then replacing $t$ by $-t$ gives $f(-t) = f_e(t) - f_o(t)$. Adding and subtracting the two equations forces $f_e(t) = \frac12\big(f(t) + f(-t)\big)$ and $f_o(t) = \frac12\big(f(t) - f(-t)\big)$, so the decomposition is unique. Conversely these formulas define an even and an odd function whose sum is $f$.
>
> (b) If $f$ has period $2L$ so do $f_e$ and $f_o$. The coefficient formulas are linear, so $a_n(f) = a_n(f_e) + a_n(f_o)$ and $b_n(f) = b_n(f_e) + b_n(f_o)$. By Theorem 11.4, $a_n(f_o) = 0$ and $b_n(f_e) = 0$. Hence $a_n(f) = a_n(f_e)$ and $b_n(f) = b_n(f_o)$: the cosine part of the series of $f$ is the series of $f_e$ and the sine part is that of $f_o$. ∎
>
> (c) For this $f$, $f(-t)$ is 1 on $(-\pi, 0)$ and 0 on $(0, \pi)$, so $f_e = \frac12$ (except at the jumps) and $f_o = \frac12\operatorname{sq}(t)$. The series of Section 11.7, $\frac12 + \frac2\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n}$, has cosine part $\frac12$ and sine part $\frac12\operatorname{sq}(t)$, as predicted.

> **Solution 11.9**
>
> (a) $1 - \operatorname{sq}(t) = 1 - \frac4\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n}$.
>
> (b) Replace $t$ by $2t$ and multiply by 3: $3\operatorname{sq}(2t) = \frac{12}{\pi}\sum_{n\ \text{odd}}\frac{\sin 2nt}{n} = \frac{12}\pi\big(\sin 2t + \frac{\sin 6t}{3} + \cdots\big)$. Minimal period $\pi$.
>
> (c) $\sin(n(t - \pi/2)) = \sin nt\cos\frac{n\pi}2 - \cos nt\sin\frac{n\pi}2$. For odd $n$, $\cos\frac{n\pi}{2} = 0$ and $\sin\frac{n\pi}{2} = 1, -1, 1, \ldots$ for $n = 1, 3, 5, \ldots$. So $\operatorname{sq}(t - \pi/2) = -\frac4\pi\big(\cos t - \frac{\cos 3t}{3} + \frac{\cos 5t}{5} - \cdots\big)$. This is $-\operatorname{sq}(t + \pi/2)$, as it should be: shifting $\operatorname{sq}$ by a full half-period $\pi$ changes its sign.
>
> (d) With $L = 2\pi$ and $\operatorname{sq}$ odd: $b_n = \frac{2}{2\pi}\int_0^{2\pi}\operatorname{sq}(t)\sin\frac{nt}{2}\,dt = \frac1\pi\Big(\int_0^{\pi}\sin\frac{nt}{2}\,dt - \int_\pi^{2\pi}\sin\frac{nt}2\,dt\Big) = \frac{2}{n\pi}\Big(1 - 2\cos\frac{n\pi}{2} + \cos n\pi\Big)$.
>
> The bracket is 0 for $n$ odd ($1 - 0 - 1$) and for $n$ divisible by 4 ($1 - 2 + 1$), and 4 for $n = 2, 6, 10, \ldots$ ($1 + 2 + 1$). So the only nonzero terms are $b_n = \frac{8}{n\pi}$ for $n = 2m$, $m$ odd, and $b_n\sin\frac{nt}{2} = \frac{8}{2m\pi}\sin mt = \frac{4}{m\pi}\sin mt$. This is exactly (11.3): the same series with different numbering, since only every fourth index is used.

> **Solution 11.10**
>
> On $(-\pi/2, \pi/2)$, $g' = 1$; on $(\pi/2, 3\pi/2)$, $g' = -1$. That is the square wave moved left by $\pi/2$: $g'(t) = \operatorname{sq}(t + \pi/2) = \frac4\pi\big(\cos t - \frac{\cos 3t}{3} + \frac{\cos 5t}{5} - \cdots\big)$ by Worked example 11.5(b).
>
> $g$ is continuous with $g(0) = 0$, so $g(t) = \int_0^t g'(u)\,du$. Integrating term by term, $\int_0^t\cos nu\,du = \frac{\sin nt}{n}$: $g(t) = \frac4\pi\big(\sin t - \frac{\sin 3t}{9} + \frac{\sin 5t}{25} - \cdots\big)$. (No constant appears; $g$ is odd, so its average is 0, consistent with a pure sine series.)
>
> Check at $t = \pi/2$: $\sin\frac{n\pi}{2} = 1, -1, 1$ for $n = 1, 3, 5$, so every term is positive and the series is $\frac4\pi\big(1 + \frac19 + \frac1{25} + \cdots\big) = \frac4\pi\cdot\frac{\pi^2}{8} = \frac\pi2 = g(\pi/2)$.

> **Solution 11.11**
>
> (a) Differentiating $\frac{\pi^2}{3} + 4\sum\frac{(-1)^n\cos nt}{n^2}$ gives $-4\sum\frac{(-1)^n\sin nt}{n} = 4\sum\frac{(-1)^{n+1}\sin nt}{n}$, which is twice the series of Exercise 4, the series of $2t$. That is correct, since $\frac{d}{dt}t^2 = 2t$. It is legitimate because the parabola wave is continuous everywhere (including at $\pm\pi$) and its derivative $2t$ is piecewise smooth (Section 11.7).
>
> (b) Term by term: $2\sum(-1)^{n+1}\cos nt$. At $t = 0$ this is $2 - 2 + 2 - 2 + \cdots$, whose partial sums alternate between 2 and 0, so it diverges; its terms do not tend to 0. The sawtooth has derivative 1 between its jumps, but it jumps by $-2\pi$ at every odd multiple of $\pi$, so it is not continuous and the condition fails. The divergent series is trying to describe those jumps; Chapter 12's delta functions give it a meaning.

> **Solution 11.12**
>
> The function is smooth on $(-\pi, \pi)$ and jumps at odd multiples of $\pi$ from $e^{\pi}$ (left limit) to $e^{-\pi}$ (right limit). By Theorem 11.5: at $t = 0$ it converges to $e^0 = 1$. At $t = \pi$ it converges to $\frac12(e^\pi + e^{-\pi}) = \cosh\pi \approx 11.592$, not to $f(\pi) = e^\pi \approx 23.14$. At $t = 3\pi/2$, periodicity gives $f(3\pi/2) = f(-\pi/2) = e^{-\pi/2} \approx 0.2079$, a point of continuity. At $t = 2\pi$ it converges to $f(0) = 1$.

> **Solution 11.13**
>
> $S_3'(t) = \frac4\pi(\cos t + \cos 3t)$. Using $\cos 3t + \cos t = 2\cos 2t\cos t$, the derivative vanishes on $(0, \pi/2)$ where $\cos 2t = 0$, at $t = \pi/4$ (this is $\pi/(N + 1)$ with $N = 3$). Since $S_3' > 0$ on $(0, \pi/4)$ and $< 0$ on $(\pi/4, \pi/2)$, this is the maximum on $(0, \pi/2]$.
>
> $S_3(\pi/4) = \frac4\pi\big(\frac{\sqrt2}{2} + \frac13\cdot\frac{\sqrt2}2\big) = \frac4\pi\cdot\frac{\sqrt2}{2}\cdot\frac43 = \frac{8\sqrt2}{3\pi} \approx 1.2004$. (For comparison $S_3(\pi/2) = \frac{8}{3\pi} \approx 0.8488$: the plateau of $S_3$ is far from flat.)
>
> The overshoot $0.2004$ is $10.0\%$ of the jump 2. As $N$ grows the overshoot falls only to the limit $0.1790$, or $8.95\%$ of the jump.

> **Solution 11.14**
>
> (a) Let $S = \sum_{n \ge 1}1/n^2$. The even terms are $\sum 1/(2k)^2 = S/4$, so the odd terms add to $S - S/4 = \frac34S$. Setting $\frac34S = \frac{\pi^2}8$ gives $S = \frac{\pi^2}{6}$.
>
> (b) The function $|\sin t|$ is continuous, so its series converges to it everywhere. At $t = 0$: $0 = \frac2\pi - \frac4\pi\sum_{k \ge 1}\frac{1}{4k^2 - 1}$ (with $n = 2k$), so $\sum\frac{1}{4k^2 - 1} = \frac12$. (Check: $\frac{1}{4k^2 - 1} = \frac12\big(\frac{1}{2k - 1} - \frac{1}{2k + 1}\big)$ telescopes to $\frac12$.)
>
> At $t = \pi/2$: $|\sin\frac\pi2| = 1$ and $\cos(2k\cdot\frac\pi2) = (-1)^k$, so $1 = \frac2\pi - \frac4\pi\sum\frac{(-1)^k}{4k^2 - 1}$. Hence $\sum\frac{(-1)^k}{4k^2 - 1} = \frac\pi4\big(\frac2\pi - 1\big) = \frac12 - \frac\pi4$, and $\sum_{k \ge 1}\frac{(-1)^{k+1}}{4k^2 - 1} = \frac\pi4 - \frac12 \approx 0.2854$. (Partial sums $\frac13 - \frac1{15} + \frac1{35} - \frac1{63} = 0.2794$ are approaching this.)

> **Solution 11.15**
>
> By Exercise 4, $F(t) = \sum_{n \ge 1}\frac{2(-1)^{n+1}}{n}\sin nt$. The equation $x_n'' + 2x_n = \sin nt$ has solution $\frac{\sin nt}{2 - n^2}$ (no $n$ makes $2 - n^2 = 0$). By superposition
>
> $x_{sp}(t) = \sum_{n \ge 1}\frac{2(-1)^{n+1}\sin nt}{n(2 - n^2)} = 2\sin t + 0.5\sin 2t - 0.0952\sin 3t + 0.0357\sin 4t - \cdots$,
>
> since the coefficients are $\frac{2}{1\cdot1} = 2$, $\frac{-2}{2\cdot(-2)} = \frac12$, $\frac{2}{3\cdot(-7)} = -\frac2{21}$, $\frac{-2}{4\cdot(-14)} = \frac1{28}$.
>
> The natural frequency $\sqrt2 \approx 1.414$ lies between the first two harmonics; the fundamental dominates because it is both the largest input term and close to resonance. Since $\sqrt2$ is irrational, the homogeneous solutions $c_1\cos\sqrt2t + c_2\sin\sqrt2t$ never share a period with $x_{sp}$, so $x_{sp}$ is the only periodic solution (Section 11.13).

> **Solution 11.16**
>
> (a) $\operatorname{sq}(\pi t) = \frac4\pi\sum_{n\ \text{odd}}\frac{\sin n\pi t}{n}$ has harmonics at $\pi, 3\pi, 5\pi, \ldots$. The natural frequency is 4, not an odd multiple of $\pi$: a periodic solution exists.
>
> (b) Natural frequency $\sqrt{\pi^2/4} = \pi/2$. The triangle wave has a constant term and harmonics at $n\pi$ for odd $n$ (its series is $\frac12 - \frac4{\pi^2}\sum_{n\ \text{odd}}\frac{\cos n\pi t}{n^2}$). $\pi/2$ is none of these: a periodic solution exists.
>
> (c) Natural frequency $3\pi$, and $h(t) = \frac12 + \frac2\pi\sum_{n\ \text{odd}}\frac{\sin n\pi t}{n}$ contains $\sin 3\pi t$ with coefficient $\frac{2}{3\pi} \ne 0$: resonance, no periodic solution.
>
> (d) Natural frequency $2\pi$, an even multiple of $\pi$, and $h$ has no even harmonics: a periodic solution exists, $x_{sp} = \frac{1}{8\pi^2} + \frac2\pi\sum_{n\ \text{odd}}\frac{\sin n\pi t}{n(4\pi^2 - n^2\pi^2)}$. Moreover $\omega_0/\omega = 2\pi/\pi = 2$ is rational: the homogeneous solutions have period 1, $x_{sp}$ has period 2, so every solution has period 2.

> **Solution 11.17**
>
> The input is $\frac\pi2 - \frac4\pi\sum_{n\ \text{odd}}\frac{\cos nt}{n^2}$ and $p(s) = s^2 + 0.2s + 9$. By (11.8), $x_{sp} = \frac{\pi/2}{p(0)} - \frac4\pi\sum_{n\ \text{odd}}\frac{g_n}{n^2}\cos(nt - \phi_n)$ with $g_n = 1/|p(in)|$, $\phi_n = \operatorname{Arg}(9 - n^2 + 0.2ni)$.
>
> Constant: $\frac{\pi}{18} \approx 0.1745$.
>
> $n = 1$: $p(i) = 8 + 0.2i$, $|p| = 8.0025$, $\phi_1 = 0.0250$; amplitude $\frac{4}{\pi}\cdot\frac{1}{8.0025} = 0.1591$.
>
> $n = 3$: $p(3i) = 0.6i$, $|p| = 0.6$, $\phi_3 = \pi/2$; amplitude $\frac{4}{9\pi}\cdot\frac{1}{0.6} = 0.2358$.
>
> $n = 5$: $p(5i) = -16 + i$, $|p| = 16.0312$, $\phi_5 = 3.0792$; amplitude $\frac{4}{25\pi}\cdot\frac1{16.0312} = 0.0032$.
>
> So $x_{sp} \approx 0.1745 - 0.1591\cos(t - 0.025) - 0.2358\cos(3t - \tfrac\pi2) - 0.0032\cos(5t - 3.079)$, and $-0.2358\cos(3t - \pi/2) = -0.2358\sin 3t$.
>
> The third harmonic dominates the oscillation. In the input it has amplitude $\frac{4}{9\pi} = 0.1415$, one ninth of the fundamental's $\frac4\pi = 1.273$; in the output it is $0.2358$, larger than the fundamental's $0.1591$. The natural frequency 3 coincides with the third harmonic and the small damping keeps the gain finite at $1/0.6 \approx 1.67$, against $1/8.0025 \approx 0.125$ at frequency 1.

> **Solution 11.18**
>
> (a) $\operatorname{sq}$ contains exactly the odd harmonics, all with nonzero coefficients. By Theorem 11.6 there is no periodic solution exactly when $\omega_0 = 1, 3, 5, \ldots$.
>
> (b) For $\omega_0 = 2$, (11.9) gives the $2\pi$-periodic $x_{sp} = \frac4\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n(4 - n^2)}$. Every solution is $x_{sp} + c_1\cos 2t + c_2\sin 2t$, and $\cos 2t$, $\sin 2t$ also have period $2\pi$, so every solution has period $2\pi$. For $\omega_0 = 3/2$ the homogeneous solutions have period $4\pi/3$; $4\pi = 3\cdot\frac{4\pi}{3} = 2\cdot 2\pi$ is a common period, so every solution has period $4\pi$.
>
> (c) For $\omega_0 = \sqrt2$, $x_{sp}$ is periodic with minimal period $2\pi$ (its $\sin t$ term is present). Suppose $x = x_{sp} + h$ is periodic with period $T$, where $h = c_1\cos\sqrt2t + c_2\sin\sqrt2t$. Then $x(t + T) - x(t) = 0$ gives $h(t + T) - h(t) = -\big(x_{sp}(t + T) - x_{sp}(t)\big)$ for all $t$.
>
> The left side is a sinusoid of frequency $\sqrt2$ (possibly zero), so if nonzero its minimal period is $2\pi/\sqrt2 = \sqrt2\pi$. The right side has period $2\pi$. A nonzero sinusoid with both periods would need $2\pi = k\sqrt2\pi$ for an integer $k$, i.e. $\sqrt2 = 2/k$, which is impossible. So both sides are 0: $x_{sp}(t + T) = x_{sp}(t)$, which forces $T = 2\pi j$, and $h(t + T) = h(t)$. If $h \ne 0$ the latter forces $T = \sqrt2\pi k$, and $2\pi j = \sqrt2\pi k$ again makes $\sqrt2$ rational. Hence $h = 0$: $x_{sp}$ is the only periodic solution.
>
> (d) With $b > 0$, $p(in) = \omega_0^2 - n^2 + ibn$ has imaginary part $bn \ne 0$ for $n \ge 1$, so (11.8) gives a periodic solution for every $\omega_0$. All homogeneous solutions decay to 0 (the characteristic roots have real part $-b/2 < 0$), so a nonzero one is not periodic; two periodic solutions would differ by a periodic homogeneous solution, which must be 0.

> **Solution 11.19**
>
> (a) $\omega = 2\pi\cdot220 = 440\pi \approx 1382.3$ rad/s. Harmonic 1: $a_1 = 0$, $b_1 = 1$, amplitude $A_1 = 1$. Harmonic 2: $a_2 = 0.5$, $b_2 = -0.5$, amplitude $A_2 = \sqrt{0.25 + 0.25} = 0.7071$. All other amplitudes are 0.
>
> (b) Using $c_n = (a_n - ib_n)/2$: $c_1 = -\frac i2$, $c_2 = \frac{0.5 + 0.5i}{2} = 0.25 + 0.25i$, $c_{-1} = \frac i2$, $c_{-2} = 0.25 - 0.25i$, all others 0. Check: $c_1e^{i\theta} + c_{-1}e^{-i\theta} = 2\operatorname{Re}(-\tfrac i2e^{i\theta}) = \sin\theta$. The applet graphs $\operatorname{Re}\sum_{n \ge 1}c_ne^{in\omega t}$, so it needs twice these: $c_1 = -i$ and $c_2 = 0.5 + 0.5i$, since $\operatorname{Re}(-ie^{i\theta}) = \sin\theta$ and $\operatorname{Re}\big((0.5 + 0.5i)e^{2i\theta}\big) = 0.5\cos2\theta - 0.5\sin 2\theta$.
>
> (c) A delay of $\frac1{880}$ s, a quarter of the fundamental period $\frac1{220}$ s, changes the phases (it multiplies $c_n$ by $e^{-in\omega/880} = e^{-in\pi/2}$) but not $|c_n|$, so the amplitude spectrum stays $1, 0.7071$. The applet notes observe that the ear does not detect phase: the sound is unchanged, a tone of pitch 220 Hz with the same timbre.

## 11.16 Summary

A periodic input is a sum of sinusoids at the integer multiples of its base frequency. The coefficients come from integrals, because sines and cosines of different frequencies are orthogonal over a period. Symmetry, shifting, scaling, integration and differentiation produce new series from old ones, often with no integrals at all. The series converges to the function wherever it is continuous and to the midpoint at a jump, though near a jump every partial sum overshoots by about 9% of the jump (Gibbs). For a linear equation $p(D)x = f(t)$, each harmonic of the input is multiplied by the gain $1/|p(in\omega)|$ and delayed by the phase lag $\operatorname{Arg}p(in\omega)$. Adding the results gives the steady periodic response. An undamped oscillator has no periodic solution when its natural frequency equals the frequency of a harmonic that is present. When the natural frequency is merely close to such a harmonic, that hidden harmonic dominates the response. This is how tuning works, and, in the course's simplified picture, how the ear hears.

- Period $P$: $f(t + P) = f(t)$; base angular frequency $\omega = 2\pi/P$; a sum of harmonics has the base frequency that divides all of them.
- Period $2L$: $f = \frac{a_0}2 + \sum\big(a_n\cos\frac{n\pi t}{L} + b_n\sin\frac{n\pi t}{L}\big)$, $a_n = \frac1L\int_{-L}^{L}f\cos\frac{n\pi t}L\,dt$, $b_n = \frac1L\int_{-L}^{L}f\sin\frac{n\pi t}L\,dt$; $\frac{a_0}{2}$ is the average.
- Orthogonality: $\int_{-\pi}^{\pi}\cos mt\cos nt = \int_{-\pi}^{\pi}\sin mt\sin nt = 0$ for $m \ne n$, $= \pi$ for $m = n \ge 1$; $\int\cos mt\sin nt = 0$.
- Even $f$: cosine series, $a_n = \frac2L\int_0^L f\cos\frac{n\pi t}{L}$. Odd $f$: sine series, $b_n = \frac2L\int_0^L f\sin\frac{n\pi t}L$.
- Key series: $\operatorname{sq}(t) = \frac4\pi\sum_{n\ \text{odd}}\frac{\sin nt}{n}$; $|t| = \frac\pi2 - \frac4\pi\sum_{n\ \text{odd}}\frac{\cos nt}{n^2}$; $t = 2\sum(-1)^{n+1}\frac{\sin nt}{n}$; $t^2 = \frac{\pi^2}3 + 4\sum(-1)^n\frac{\cos nt}{n^2}$ (on $[-\pi, \pi]$).
- Integrate term by term freely (a nonzero $a_0$ gives a $t$ term); differentiate term by term only if $f$ is continuous and piecewise smooth.
- Convergence: to $f(t)$ at continuity points, to $\frac12(f(t^-) + f(t^+))$ at jumps; Gibbs overshoot tends to $0.179$ for a jump of 2, located at $\pi/(N + 1)$.
- Steady periodic solution: $x_{sp} = \frac{a_0}{2p(0)} + \sum g_n\big(a_n\cos(n\omega t - \phi_n) + b_n\sin(n\omega t - \phi_n)\big)$, $g_n = 1/|p(in\omega)|$, $\phi_n = \operatorname{Arg}p(in\omega)$.
- Periodic resonance: $x'' + \omega_0^2x = f$ has a periodic solution iff no harmonic of $f$ with nonzero coefficient has frequency $\omega_0$; with damping there is always exactly one.

## Sources

Primary source: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011, Arthur Mattuck, Haynes Miller and the 18.03SC Fall 2011 team, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ (license: Creative Commons BY-NC-SA).

- Lecture 15 transcript (Mattuck): the superposition program of Section 11.1, the definition of orthogonal functions and the differential-equation proof of orthogonality in Section 11.4.
- Lecture 16 transcript: the sawtooth example and the convergence theorem in Section 11.8.
- Lecture 17 transcript: Worked example 11.5(a), the natural-frequency-10 example of Section 11.13 and the account of hearing in Section 11.14.
- Session 21 (Fourier Series Basics): Introduction; Periodic Functions; quizzes "Cosines with Common Periods" and "Cosines with Common Frequencies"; Fourier Series: Definitions and Coefficients; Examples; Fourier Series for Functions with Period 2L; Orthogonality Relations; Practice Problems 21 and solutions; Problem Set 5, Part I, Problems 1 and 2 (adapted in Worked example 11.1 and Exercise 3) and Part II, Problem 1 (Fourier Coefficients applet).
- Session 22 (Operations on Fourier Series): Operations on Fourier Series; Even and Odd Functions; Scaling and Shifting; Integration and Differentiation; Convergence of Fourier Series; An Interpretation of Fourier Series; Gibbs' Phenomenon; Application to Infinite Series; Problem Set 5, Part I, Problems 1 and 2 (the integration of the square wave in Section 11.7) and Part II, Problem 1 (adapted in Exercises 9 and 10).
- Session 23 (ODEs with Periodic Input, Resonance): Introduction; Example: Simple Harmonic Oscillator; Harmonic Frequency Response applet; Example: Damped Harmonic Oscillator; General Case; Fourier Coefficients: Complex with Sound applet; Practice Problems 23 and solutions; Problem Set 6, Part I, Problems 1 and 2 (adapted in Worked example 11.9 and Exercises 15 and 16) and Part II, Problem 1 (adapted in Exercise 18).
- Unit 3 Exam, Question 1, and solutions (adapted in Exercise 2); Final Exam, Question 5 and its formula sheet for Fourier series.
- OCW course pages for the Fourier Series Basics, Operations on Fourier Series and ODEs with Periodic Input sessions (session overviews and the list of activities).

Author-created material beyond the course (marked in the text): the remark on almost periodic sums; the observation that periodicity alone kills the boundary term in Lecture 15's orthogonality proof; the precise conditions for term-by-term differentiation; the mean-square error formula (11.7) and Parseval's identity, with the rms numbers used in interactive i11-1; the derivation of the Gibbs peak location $\pi/(N + 1)$ and of the limit $\frac2\pi\int_0^\pi\frac{\sin x}{x}\,dx$; the general complex coefficient formula $c_n = \frac1{2L}\int f e^{-in\omega t}\,dt$; the convergence remarks in the proof of Theorem 11.6; and all numerical examples not attributed to the course (Worked examples 11.1, 11.3, 11.4, 11.7, 11.8 and the exercise data), which are original.
