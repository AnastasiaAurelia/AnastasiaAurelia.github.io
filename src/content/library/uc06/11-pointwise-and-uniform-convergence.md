## 11.1 When does a limit of functions inherit the properties of its approximations?

Your calculator does not "know" the number $e^{0.3}$. It computes a polynomial, something like $1 + 0.3 + \frac{0.3^2}{2} + \frac{0.3^3}{6} + \cdots$ cut off after a few terms, and reports the result. Physicists write the temperature in a metal rod as an infinite sum of sines and cosines, then differentiate and integrate that sum term by term. Engineers approximate the solution of a differential equation by a sequence of easier functions and hope that the limit solves the original equation. In each case a complicated function $f$ is presented as the limit of simpler functions $f_1, f_2, f_3, \ldots$, and we want to read off properties of $f$ (continuity, its derivative, its integral) from the corresponding properties of the $f_n$.

Lecture 23 of 18.100A opens with exactly this situation. Before the formal material, the lecturer discusses Fourier series and points out that, in computing the coefficients, an infinite sum of functions was interchanged with an integral. He then asks: when can we do that, and in what sense does the series converge to the function at all? For sequences of real numbers there was only one sense of convergence. For sequences of functions there are several, and whether the limiting operations of analysis can be interchanged depends on which sense is used.

Here is a first warning that something can go wrong. Each function $f_n(x) = x^n$ on the interval $[0, 1]$ is a polynomial: continuous, differentiable, integrable, as well-behaved as a function can be. For every fixed $x$ in $[0, 1)$ the numbers $x^n$ shrink to 0, while at $x = 1$ they are all equal to 1. So, point by point, the functions approach

$$
f(x) = \begin{cases} 0, & 0 \le x < 1,\\ 1, & x = 1, \end{cases}
$$

and this limit has a jump. A limit of continuous functions need not be continuous. If even continuity can be lost, then derivatives and integrals are certainly in danger too.

This chapter follows Lectures 23 and 24. Section 11.2 introduces power series, the example that motivates the whole topic, and computes their radius of convergence with the root test. Section 11.3 defines *pointwise* convergence, the natural first guess. Section 11.4 defines the stronger *uniform* convergence, and Section 11.5 shows how to prove that a sequence does *not* converge uniformly. Section 11.6 explains why the difference matters: limits cannot always be interchanged, and three examples show that pointwise convergence is too weak to protect continuity, derivatives or integrals. Section 11.7 proves the Weierstrass M-test, the most useful practical tool for establishing uniform convergence of a series of functions. Chapter 12 then proves that uniform convergence does protect all three properties.

## 11.2 Power series: functions defined as limits

### Polynomials that never stop

A polynomial $a_0 + a_1 x + a_2 x^2 + \cdots + a_n x^n$ has finitely many terms. Letting the terms continue forever gives the most important family of functions defined by a limit. The lecture notes introduce it with the remark that power series motivate the general discussion of sequences of functions (Lecture 23, Remark 1).

> **Definition 11.1 (power series; Lecture 23, Definition 2)**
>
> Let $x_0 \in \mathbb{R}$ and let $a_0, a_1, a_2, \ldots$ be real numbers. A **power series about $x_0$** is a series of the form
>
> $\displaystyle \sum_{m=0}^{\infty} a_m (x - x_0)^m .$

The number $x_0$ is the **centre** and the $a_m$ are the **coefficients**; both are fixed. The variable is $x$. For each particular value of $x$ the expression is an ordinary series of real numbers, of the kind studied in Chapters 5 and 6, and it either converges or diverges. We use the convention $0^0 = 1$, so the $m = 0$ term is $a_0$ even when $x = x_0$. At $x = x_0$ every term except the first is 0, so every power series converges at its centre.

Chapter 6 already met power series in Lebl's reading (Section 6.10 of this book, Theorem 6.15). Lecture 23 states a slightly simpler version, assuming that a certain limit exists, and proves it directly from the root test.

### The radius of convergence

> **Theorem 11.1 (radius of convergence; Lecture 23, Theorem 3 and Definition 4)**
>
> Suppose the limit $R = \lim_{m \to \infty} \lvert a_m \rvert^{1/m}$ exists (as a finite real number; necessarily $R \ge 0$). Define $\rho = 1/R$ if $R > 0$ and $\rho = \infty$ if $R = 0$. Then $\sum a_m (x - x_0)^m$ converges absolutely if $\lvert x - x_0 \rvert < \rho$ and diverges if $\lvert x - x_0 \rvert > \rho$. The number $\rho$ is called the **radius of convergence**.

(The lecture notes typeset the limit as $\lim \lvert a_m \rvert^{1/n}$; the exponent should be $1/m$, as the proof and the video make clear.)

**Proof.** Fix $x$. If $x = x_0$ the series converges trivially, so assume $x \ne x_0$. We apply the root test (Theorem 6.9) to the series of real numbers whose $m$-th term is $a_m (x - x_0)^m$. For $m \ge 1$,

$$
\big\lvert a_m (x - x_0)^m \big\rvert^{1/m} = \lvert a_m \rvert^{1/m} \, \big(\lvert x - x_0 \rvert^m\big)^{1/m} = \lvert a_m \rvert^{1/m} \, \lvert x - x_0 \rvert .
$$

The factor $\lvert x - x_0 \rvert$ is a fixed number, so by the constant-multiple limit law (Theorem 4.12) the left side converges to $L = R\,\lvert x - x_0 \rvert$.

If $R = 0$, then $L = 0 < 1$ for every $x$, and the root test gives absolute convergence everywhere; this matches $\rho = \infty$. If $R > 0$, then $L < 1$ exactly when $\lvert x - x_0 \rvert < 1/R = \rho$, which gives absolute convergence, and $L > 1$ exactly when $\lvert x - x_0 \rvert > \rho$, which gives divergence. $\blacksquare$

The theorem is silent when $\lvert x - x_0 \rvert = \rho$, because there $L = 1$ and the root test gives no information. Endpoints must always be checked by hand. If the limit $R$ does not exist, Theorem 6.15 replaces it by $\limsup \lvert a_m \rvert^{1/m}$ and reaches the same conclusion; Exercise 11.2 contains a series where that replacement is needed.

> **Worked example 11.1: two radii of convergence**
>
> (a) Consider $\displaystyle\sum_{m=1}^{\infty} \frac{m}{3^m} (x - 1)^m$, a power series about $x_0 = 1$ with $a_m = m/3^m$ (and $a_0 = 0$). Then $\lvert a_m \rvert^{1/m} = \dfrac{m^{1/m}}{3}$. By Theorem 5.1, $m^{1/m} \to 1$, so $R = \tfrac13$ and $\rho = 3$. The series converges absolutely for $\lvert x - 1 \rvert < 3$, that is, for $-2 < x < 4$, and diverges for $x < -2$ and for $x > 4$.
>
> Endpoints. At $x = 4$ the terms are $\frac{m}{3^m} \cdot 3^m = m$, which do not tend to 0, so the series diverges by the term test (Theorem 5.18). At $x = -2$ the terms are $\frac{m}{3^m}(-3)^m = (-1)^m m$, which do not tend to 0 either. The series converges exactly on the open interval $(-2, 4)$.
>
> (b) Consider $\displaystyle\sum_{m=0}^{\infty} \frac{x^m}{m!}$, with $a_m = 1/m!$ and $x_0 = 0$. To find $\lim (1/m!)^{1/m}$, look at the factors of $m! = 1 \cdot 2 \cdots m$. Take $m \ge 2$, so that $m/2 \ge 1$. The factors $k$ with $m/2 \le k \le m$ are each at least $m/2$, and there are at least $m/2$ of them. Every other factor is at least 1. So $m! \ge (m/2)^{m/2}$ (a base $m/2 \ge 1$ raised to a larger exponent is not smaller), and therefore
>
> $\displaystyle 0 < \Big(\frac{1}{m!}\Big)^{1/m} \le \Big(\frac{2}{m}\Big)^{1/2} \longrightarrow 0 .$
>
> By the squeeze theorem $R = 0$, so $\rho = \infty$: the series converges absolutely for every real $x$. For $m = 10$: $(1/10!)^{1/10} = (1/3628800)^{1/10} \approx 0.2208$, below the bound $\sqrt{0.2} \approx 0.4472$.

The series in part (b) is how the exponential function is *defined* in 18.100A: the lecture says that $e^x$ is, by definition, the number this series produces, and that the familiar laws of exponents can be derived from this definition (Lecture 23 video). We use this definition in Exercise 11.16.

### A function that is a limit of polynomials

Once we know where a power series converges, it defines a function on that set. With radius $\rho > 0$, set

$$
f(x) = \sum_{m=0}^{\infty} a_m (x - x_0)^m \qquad \text{for } x_0 - \rho < x < x_0 + \rho .
$$

By the definition of the sum of a series, $f(x)$ is the limit of the partial sums. So $f$ is a limit of a *sequence of functions*,

$$
f(x) = \lim_{n \to \infty} f_n(x), \qquad f_n(x) = \sum_{m=0}^{n} a_m (x - x_0)^m ,
$$

and each $f_n$ is a polynomial of degree at most $n$. The simplest example is the geometric series (Lecture 23, Example 5): with $x_0 = 0$ and every $a_m = 1$,

$$
f_n(x) = 1 + x + x^2 + \cdots + x^n = \frac{1 - x^{n+1}}{1 - x} \quad (x \ne 1), \qquad f(x) = \sum_{m=0}^{\infty} x^m = \frac{1}{1 - x} \quad (-1 < x < 1).
$$

The closed form for $f_n$ comes from Theorem 5.13: multiply $f_n(x)$ by $1 - x$ and every term except $1$ and $-x^{n+1}$ cancels. Subtracting,

$$
f(x) - f_n(x) = \frac{1}{1 - x} - \frac{1 - x^{n+1}}{1 - x} = \frac{x^{n+1}}{1 - x} .
$$

This error formula is exact, and it already contains the main theme of the chapter.

> **Worked example 11.2: how many terms do you need?**
>
> We want the polynomial $f_n$ to approximate $\frac{1}{1-x}$ with error less than $10^{-3}$. The error is $\lvert x \rvert^{n+1}/(1 - x)$.
>
> At $x = 0.5$: the error is $0.5^{n+1}/0.5 = 0.5^n$. We need $2^n > 1000$; since $2^9 = 512$ and $2^{10} = 1024$, the answer is $n \ge 10$. For instance $f_5(0.5) = (1 - 1/64)/0.5 = 63/32 = 1.96875$, off from $f(0.5) = 2$ by $1/32 = 0.03125$, far too much.
>
> At $x = 0.9$: the error is $0.9^{n+1}/0.1 = 10 \cdot 0.9^{n+1}$. We need $0.9^{n+1} < 10^{-4}$, that is, $n + 1 > \dfrac{\ln 10^{4}}{\ln(10/9)} = \dfrac{9.2103}{0.10536} \approx 87.42$. So $n + 1 \ge 88$, that is, $n \ge 87$. With only $n = 5$, $f_5(0.9) = (1 - 0.9^6)/0.1 = 4.68559$, against $f(0.9) = 10$.
>
> At $x = 0.99$: we need $100 \cdot 0.99^{n+1} < 10^{-3}$, that is, $n + 1 > \dfrac{\ln 10^5}{-\ln 0.99} = \dfrac{11.5129}{0.010050} \approx 1145.5$, so $n \ge 1145$.
>
> At $x = -0.9$: the error is $0.9^{n+1}/1.9$; we need $0.9^{n+1} < 0.0019$, that is, $n + 1 > \dfrac{\ln(1/0.0019)}{\ln(10/9)} \approx \dfrac{6.2659}{0.10536} \approx 59.47$, so $n \ge 59$.
>
> The number of terms needed depends heavily on $x$, and grows without bound as $x$ approaches 1.

For each fixed $x \in (-1, 1)$ the partial sums do converge. But no single number of terms is good enough for every $x \in (-1, 1)$ at once. Section 11.5 turns this observation into a theorem.

### Three questions

The partial sums $f_n$ are polynomials, and polynomials are continuous, differentiable and easy to integrate. The lecture asks whether the limit inherits these properties (Lecture 23, Question 6):

1. Is $f$ continuous?
2. Is $f$ differentiable, and is $f' = \lim_{n \to \infty} f_n'$?
3. If $f$ is continuous, is $\int_a^b f = \lim_{n \to \infty} \int_a^b f_n$?

The notes call these "the key motivator for the last section of this course". Each question asks whether two limiting processes can be performed in either order. A derivative is a limit of difference quotients, an integral is a limit of Riemann sums (Chapter 10), and $f$ itself is a limit as $n \to \infty$. Question 2 asks whether "differentiate, then let $n \to \infty$" gives the same as "let $n \to \infty$, then differentiate"; question 3 asks the same for integration. Section 11.6 shows that question 1 is also an interchange of limits.

These questions make sense for any sequence of functions, not just partial sums of power series. That is the setting of the rest of the chapter.

## 11.3 Sequences of functions and pointwise convergence

### The definition

A **sequence of functions** on a set $S \subseteq \mathbb{R}$ is a rule that assigns to each natural number $n$ a function $f_n : S \to \mathbb{R}$. All the functions share the same domain $S$. If we freeze a point $x \in S$ and evaluate every function there, we get an ordinary sequence of real numbers $f_1(x), f_2(x), f_3(x), \ldots$, and we already know what it means for such a sequence to converge. The first notion of convergence asks exactly that, at every point separately.

> **Definition 11.2 (pointwise convergence; Lecture 23, Definition 7)**
>
> For each $n \in \mathbb{N}$ let $f_n : S \to \mathbb{R}$, and let $f : S \to \mathbb{R}$. The sequence $\{f_n\}$ **converges pointwise to $f$ on $S$** if for every $x \in S$,
>
> $\displaystyle \lim_{n \to \infty} f_n(x) = f(x) .$

Writing out the limit with the definition from Chapter 4 makes the quantifiers visible:

$$
\forall x \in S \;\; \forall \varepsilon > 0 \;\; \exists M \in \mathbb{N} \;\; \forall n \ge M : \quad \lvert f_n(x) - f(x) \rvert < \varepsilon .
$$

The point $x$ is chosen *first*, before $\varepsilon$ and before $M$. So $M$ is allowed to depend on both $\varepsilon$ and $x$. Lebl stresses this: for each $x$ we may pick a different $M$ (Lebl, Proposition 6.1.5 and the remark after it). We sometimes write $M(x, \varepsilon)$ to make the dependence visible.

Because limits of sequences of numbers are unique (Theorem 4.3), a pointwise limit is unique: if $f_n \to f$ and $f_n \to g$ pointwise on $S$, then $f(x) = g(x)$ for every $x \in S$.

The negation, which the lecture says is "not too difficult", follows by the rules for negating quantifiers. $\{f_n\}$ does **not** converge pointwise to $f$ on $S$ if there is at least one point $x \in S$ at which the real sequence $f_n(x)$ does not converge to $f(x)$.

An analogy helps. Imagine a stadium full of spectators, one at each point $x$ of $S$, each holding a card that shows the number $f_n(x)$; at every tick of the clock $n$ increases and the cards change. Pointwise convergence says that every spectator's card eventually settles near that spectator's target number $f(x)$. It says nothing about whether the whole stadium settles at the same time. Some spectators may settle after ten ticks, others after a million. The analogy breaks down in one respect: a stadium has finitely many seats, and with finitely many spectators we could simply wait for the slowest one (Exercise 11.1(b)(iv) makes this precise). An interval has infinitely many points, and there may be no slowest one, only slower and slower ones.

### First example: $x^n$ on $[0, 1]$

> **Theorem 11.2 (the pointwise limit of $x^n$; Lecture 23, Example 1)**
>
> Let $f_n(x) = x^n$ for $x \in [0, 1]$. Then $f_n \to f$ pointwise on $[0, 1]$, where $f(x) = 0$ for $0 \le x < 1$ and $f(1) = 1$.

**Proof.** Fix $x \in [0, 1]$. If $x = 1$, then $f_n(1) = 1$ for every $n$, a constant sequence with limit $1 = f(1)$. If $x = 0$, then $f_n(0) = 0$ for every $n$. If $0 < x < 1$, then $x^n \to 0$ by Theorem 4.7 (geometric sequences), and $0 = f(x)$. $\blacksquare$

Every $f_n$ is continuous, but $f$ is not continuous at 1: the sequence $x_k = 1 - 1/k$ converges to 1 while $f(x_k) = 0$ does not converge to $f(1) = 1$. As the notes put it, a sequence of continuous functions may converge pointwise to a function that is not continuous. This already answers question 1 of Section 11.2 in the negative, *for pointwise convergence*.

Figure f11-1 shows the graphs of $f_1, f_2, f_5, f_{10}, f_{25}$ and $f_{100}$ together with the limit. Look at what happens near $x = 1$: each graph stays low for most of the interval and then climbs steeply to reach the value 1 at $x = 1$. As $n$ grows, the climb is pushed further to the right and becomes steeper, but it never disappears. Every $f_n$ passes through every height between 0 and 1 somewhere in $[0, 1]$, by the intermediate value theorem (Theorem 8.4).

<!-- visual:f11-1 -->

How large must $n$ be before $x^n < \varepsilon$? For $0 < x < 1$ and $0 < \varepsilon < 1$, taking logarithms (both $\ln x$ and $\ln \varepsilon$ are negative, so dividing by $\ln x$ reverses the inequality),

$$
x^n < \varepsilon \iff n \ln x < \ln \varepsilon \iff n > \frac{\ln \varepsilon}{\ln x} .
$$

So the smallest $M$ that works at the point $x$ is

$$
M(x, \varepsilon) = \Big\lfloor \frac{\ln \varepsilon}{\ln x} \Big\rfloor + 1 ,
$$

where $\lfloor t \rfloor$ denotes the largest integer that is at most $t$. Because $x^n$ decreases in $n$, once $x^M < \varepsilon$ we have $x^n < \varepsilon$ for every $n \ge M$. For $\varepsilon = 0.01$:

| $x$ | $\ln(0.01)/\ln x$ | $M(x, 0.01)$ | check |
|---|---|---|---|
| $0.5$ | $6.64$ | $7$ | $0.5^6 \approx 0.0156$, $0.5^7 \approx 0.0078$ |
| $0.9$ | $43.71$ | $44$ | $0.9^{43} \approx 0.01078$, $0.9^{44} \approx 0.00970$ |
| $0.99$ | $458.21$ | $459$ | $0.99^{458} \approx 0.01002$, $0.99^{459} \approx 0.00992$ |
| $0.999$ | $4602.87$ | $4603$ | $0.999^{4603} \approx 0.0099987$ |

At $x = 0$ and at $x = 1$ we have $\lvert f_n(x) - f(x) \rvert = 0$ for every $n$, so $M = 1$ works there. The required $M$ is finite at every single point, which is what pointwise convergence demands. But $M(x, 0.01) \to \infty$ as $x \to 1^-$: there is no slowest spectator, only slower and slower ones. The interactive figure below lets you watch this.

<!-- visual:i11-1 -->

Move the point $x_0$ towards 1 and watch the readout $M(x_0, \varepsilon)$ grow; the right-hand panel plots $M(x, \varepsilon)$ against $x$ and shows the blow-up at $x = 1$. Then make $\varepsilon$ smaller: every value of $M$ grows, but at each fixed $x_0 < 1$ it stays finite.

### Second example: the geometric partial sums

Section 11.2 already gave a second example (Lecture 23, Example 2). With $f_n(x) = \sum_{m=0}^{n} x^m$, the sequence converges pointwise on $(-1, 1)$ to $f(x) = \frac{1}{1-x}$, because the error $\frac{x^{n+1}}{1 - x}$ tends to 0 for each fixed $x$ with $\lvert x \rvert < 1$ (Theorem 4.7 applied to $\lvert x \rvert$). Lebl adds a subtle point (Lebl, Example 6.1.3): the functions $f_n$ are defined for every real $x$, and $\frac{1}{1-x}$ is defined for every $x \ne 1$, but convergence takes place only on $(-1, 1)$. At $x = -1$ the partial sums alternate $1, 0, 1, 0, \ldots$, and for $\lvert x \rvert > 1$ they are unbounded. When we write $f(x) = \sum x^m$, we mean the function on $(-1, 1)$ that is the pointwise limit.

### Third example: tents that grow taller

The third example in the notes (Lecture 23, Example 3) is designed to cause trouble later. For $n \in \mathbb{N}$ define $f_n : [0, 1] \to \mathbb{R}$ by

$$
f_n(x) = \begin{cases} 4n^2 x, & 0 \le x \le \frac{1}{2n},\\[2pt] 4n - 4n^2 x, & \frac{1}{2n} \le x \le \frac{1}{n},\\[2pt] 0, & \frac1n \le x \le 1. \end{cases}
$$

The three formulas agree where the pieces meet: at $x = \frac{1}{2n}$ both of the first two give $4n^2 \cdot \frac{1}{2n} = 2n$ and $4n - 4n^2 \cdot \frac{1}{2n} = 4n - 2n = 2n$; at $x = \frac1n$ the second gives $4n - 4n = 0$, matching the third. So $f_n$ is continuous and its graph is a tent: a straight line up from $(0, 0)$ to the peak $\big(\frac{1}{2n}, 2n\big)$, a straight line down to $\big(\frac1n, 0\big)$, then flat at height 0 all the way to $x = 1$. For $n = 1$ the tent is the whole interval, with peak $(\frac12, 2)$. For $n = 100$ the tent is squeezed into $[0, 0.01]$ and its peak is at height 200. As $n$ grows the tents become taller and thinner, and they are pushed against the left edge.

> **Worked example 11.3: the tents converge pointwise to 0**
>
> We follow the lecture's argument, which needs only the shape of the graph, not the formulas.
>
> At $x = 0$: every tent starts at the origin, so $f_n(0) = 0$ for all $n$, and the limit is 0.
>
> At $0 < x \le 1$: by the Archimedean property choose $N \in \mathbb{N}$ with $\frac1N < x$. For every $n \ge N$ we have $\frac1n \le \frac1N < x$, so $x$ lies in the flat part of $f_n$ and $f_n(x) = 0$. The sequence $f_1(x), f_2(x), \ldots$ is therefore $f_1(x), \ldots, f_{N-1}(x), 0, 0, 0, \ldots$, eventually constant at 0, and its limit is 0.
>
> With numbers, at $x = 0.3$ we may take $N = 4$, since $\frac14 < 0.3$. The first three terms: $f_1(0.3) = 4 \cdot 0.3 = 1.2$ (first piece, since $0.3 \le \frac12$); $f_2(0.3) = 8 - 16 \cdot 0.3 = 3.2$ (second piece, since $\frac14 \le 0.3 \le \frac12$); $f_3(0.3) = 12 - 36 \cdot 0.3 = 1.2$ (second piece, since $\frac16 \le 0.3 \le \frac13$). From $n = 4$ on, $\frac1n \le \frac14 < 0.3$, so the sequence is $1.2, 3.2, 1.2, 0, 0, 0, \ldots$
>
> So $f_n \to 0$ pointwise on $[0, 1]$, even though the peak heights $2n$ go to infinity.

The tents show how little pointwise convergence controls. Each point sees the tent pass by at most finitely many times and then sees only zeros, yet the functions themselves become enormous. The required $N$ is roughly $1/x$, so once again it blows up as $x$ approaches the troublesome edge, here $x = 0$.

### More examples, and a sequence with no pointwise limit

> **Worked example 11.4: a pointwise limit with three pieces**
>
> Let $f_n(x) = \dfrac{x^n}{1 + x^n}$ for $x \ge 0$. Find the pointwise limit.
>
> For $0 \le x < 1$: $x^n \to 0$ (Theorem 4.7), so by the limit laws $f_n(x) \to \frac{0}{1 + 0} = 0$.
>
> For $x = 1$: $f_n(1) = \frac12$ for every $n$.
>
> For $x > 1$: divide the numerator and the denominator by $x^n$ to get $f_n(x) = \dfrac{1}{x^{-n} + 1}$. Now $0 < x^{-1} < 1$, so $x^{-n} = (x^{-1})^n \to 0$ and $f_n(x) \to 1$.
>
> The limit is $f(x) = 0$ on $[0, 1)$, $f(1) = \frac12$ and $f(x) = 1$ on $(1, \infty)$: once more a jump, produced by continuous functions. Numerically, $f_{10}(2) = \frac{1024}{1025} \approx 0.99902$ and $f_{10}(0.95) = \frac{0.95^{10}}{1 + 0.95^{10}} \approx \frac{0.598737}{1.598737} \approx 0.374506$: at $n = 10$ the point $x = 2$ is already close to its limit 1, while $x = 0.95$ is still far from its limit 0.

Lebl gives two further examples worth knowing. On $[-1, 1]$ the functions $x^{2n}$ converge pointwise to the function that equals 1 at $x = \pm 1$ and 0 elsewhere (Lebl, Example 6.1.2). And $\sin(nx)$ converges at a few points, such as $x = 0$ and $x = \pi$, but on no interval at all (Lebl, Example 6.1.4). A simpler sequence with no pointwise limit is $g_n(x) = (-1)^n x$ on $\mathbb{R}$: at any $x \ne 0$ the values alternate between $x$ and $-x$, so they do not converge.

## 11.4 Uniform convergence

### Moving one quantifier

Pointwise convergence lets the required $M$ depend on the point. The examples of Section 11.3 show the price: the approximation can be excellent at most points and terrible near a bad spot, and properties like continuity are lost in the limit. The cure proposed in Lecture 23 is to demand a single $M$ that works at every point simultaneously.

> **Definition 11.3 (uniform convergence; Lecture 23, Definition 8)**
>
> For each $n \in \mathbb{N}$ let $f_n : S \to \mathbb{R}$, and let $f : S \to \mathbb{R}$. The sequence $\{f_n\}$ **converges uniformly to $f$ on $S$** if
>
> $\forall \varepsilon > 0 \;\; \exists M \in \mathbb{N} \;\; \forall n \ge M \;\; \forall x \in S : \quad \lvert f_n(x) - f(x) \rvert < \varepsilon .$

Put the two definitions side by side:

$$
\begin{aligned}
&\text{pointwise:} && \forall x \in S\;\; \forall \varepsilon > 0\;\; \exists M\;\; \forall n \ge M: && \lvert f_n(x) - f(x) \rvert < \varepsilon,\\
&\text{uniform:} && \forall \varepsilon > 0\;\; \exists M\;\; \forall n \ge M\;\; \forall x \in S: && \lvert f_n(x) - f(x) \rvert < \varepsilon.
\end{aligned}
$$

The ingredients are identical; only the position of "$\forall x \in S$" has changed. The lecturer insists that this "is not just a kind of meaningless difference in the way you write the definition". In the pointwise statement $x$ comes before $M$, so $M$ may be chosen after seeing $x$. In the uniform statement $M$ is chosen before $x$ is mentioned, so $M$ may depend only on $\varepsilon$ (and on the sequence and the set $S$), never on the point. The same contrast separated continuity from uniform continuity in Chapter 8 (Definition 8.3), where $\delta$ was allowed to depend on $c$ in one definition and not in the other; the lecture draws this parallel explicitly.

In the stadium analogy, uniform convergence says that for every tolerance there is one moment after which *every* spectator's card is within the tolerance of its target, all at once. With infinitely many spectators that is a genuinely stronger demand.

### The $\varepsilon$-tube picture

The lecture draws the picture that goes with the definition, and it is worth carrying in your head. Take the graph of the limit $f$ over the set $S$, and shift it up by $\varepsilon$ and down by $\varepsilon$. The region between the two shifted graphs,

$$
\{(x, y) : x \in S,\; \lvert y - f(x) \rvert < \varepsilon\},
$$

is a band of vertical half-width $\varepsilon$ that snakes along with $f$; the lecture calls it a tube or a collar. Uniform convergence says: for every $\varepsilon > 0$, from some index $M$ on, the *entire graph* of $f_n$ lies inside the tube. Pointwise convergence only says that above each fixed $x$ the points $f_n(x)$ eventually enter the tube's vertical slice at that $x$, and different slices may take different amounts of time.

Figure f11-2 shows both situations for $f_n(x) = x^n$ with $\varepsilon = 0.1$. In the left panel the domain is $[0, 0.9]$, the limit is the zero function, and the tube is the band $-0.1 < y < 0.1$. The graph of $f_{22}$ lies entirely inside, because its largest value is $0.9^{22} \approx 0.0985$. In the right panel the domain is all of $[0, 1]$. The tube now consists of the band around $y = 0$ over $[0, 1)$ together with a short vertical segment around the point $(1, 1)$. The same $f_{22}$ escapes the band at $x = 0.1^{1/22} \approx 0.9006$, and climbs to height 1 at $x = 1$. Increasing $n$ only moves the escape point to the right; it never removes it.

<!-- visual:f11-2 -->

### Uniform implies pointwise

> **Theorem 11.3 (uniform convergence implies pointwise convergence; Lecture 23, Theorem 9)**
>
> If $f_n : S \to \mathbb{R}$, $f : S \to \mathbb{R}$, and $f_n \to f$ uniformly on $S$, then $f_n \to f$ pointwise on $S$.

**Proof.** Let $c \in S$ and $\varepsilon > 0$. We must find $M$ such that $\lvert f_n(c) - f(c) \rvert < \varepsilon$ for all $n \ge M$. By uniform convergence there is $M_0 \in \mathbb{N}$ such that for all $n \ge M_0$ and *all* $x \in S$, $\lvert f_n(x) - f(x) \rvert < \varepsilon$. Choose $M = M_0$. For $n \ge M$, the inequality holds in particular at the single point $x = c$: $\lvert f_n(c) - f(c) \rvert < \varepsilon$. Hence $f_n(c) \to f(c)$. Since $c \in S$ was arbitrary, $f_n \to f$ pointwise on $S$. $\blacksquare$

The proof is short because a statement about every point is in particular a statement about one point. A useful consequence: if a sequence converges uniformly to anything, it must be the pointwise limit. So the first step in any uniform-convergence question is always to compute the pointwise limit $f$; it is the only candidate.

### Measuring the distance between functions: the uniform norm

Uniform convergence becomes much easier to handle once we package "$\lvert f_n(x) - f(x) \rvert < \varepsilon$ for all $x$" into a single number. For $f_n, f : S \to \mathbb{R}$ define

$$
d_n = \sup_{x \in S} \lvert f_n(x) - f(x) \rvert ,
$$

the largest vertical gap between the graphs of $f_n$ and $f$ (allowing the value $+\infty$ if the gaps are unbounded). For a bounded function $g$ Lebl calls $\lVert g \rVert_u = \sup_{x \in S} \lvert g(x) \rvert$ the **uniform norm** of $g$ (Lebl, Definition 6.1.9), so $d_n = \lVert f_n - f \rVert_u$ whenever $f_n - f$ is bounded. (The uniform norm is also called the sup norm and written $\lVert g \rVert_\infty$.)

> **Theorem 11.4 (uniform convergence through the uniform norm; Lebl, Proposition 6.1.10)**
>
> Let $f_n, f : S \to \mathbb{R}$ and $d_n = \sup_{x \in S} \lvert f_n(x) - f(x) \rvert \in [0, \infty]$. Then $f_n \to f$ uniformly on $S$ if and only if $d_n$ is finite for all large $n$ and $d_n \to 0$.

**Proof.** ($\Leftarrow$) Let $\varepsilon > 0$. Since $d_n \to 0$, there is $M$ such that $d_n < \varepsilon$ for all $n \ge M$. For such $n$ and every $x \in S$, $\lvert f_n(x) - f(x) \rvert \le d_n < \varepsilon$, because a supremum is an upper bound. That is uniform convergence.

($\Rightarrow$) Let $\varepsilon > 0$. By uniform convergence with $\varepsilon/2$ in place of $\varepsilon$, there is $M$ such that $\lvert f_n(x) - f(x) \rvert < \varepsilon/2$ for all $n \ge M$ and all $x \in S$. So for $n \ge M$ the number $\varepsilon/2$ is an upper bound of the set $\{\lvert f_n(x) - f(x) \rvert : x \in S\}$, and the supremum, being the *least* upper bound, satisfies $d_n \le \varepsilon/2 < \varepsilon$. In particular $d_n$ is finite for $n \ge M$, and $0 \le d_n < \varepsilon$ for all $n \ge M$, so $d_n \to 0$. $\blacksquare$

Notice why the proof uses $\varepsilon/2$: taking a supremum can turn the strict inequality "$< \varepsilon$ at every point" into "$\le \varepsilon$", since the gaps might creep up towards $\varepsilon$ without reaching it. Halving first leaves room. Theorem 11.4 converts every uniform-convergence question into a question about one sequence of real numbers: *compute the largest gap and see whether it goes to 0.* That is how most of the examples below are done.

> **Worked example 11.5: a bump that shrinks everywhere**
>
> Let $f_n(x) = \dfrac{x}{1 + n x^2}$ for $x \in \mathbb{R}$.
>
> Pointwise limit. At $x = 0$, $f_n(0) = 0$. For $x \ne 0$, $\lvert f_n(x) \rvert = \dfrac{\lvert x \rvert}{1 + n x^2} \le \dfrac{\lvert x \rvert}{n x^2} = \dfrac{1}{n \lvert x \rvert} \to 0$. So $f = 0$ is the only candidate.
>
> Largest gap. Since $(1 - \sqrt n\, \lvert x \rvert)^2 \ge 0$, expanding gives $1 - 2\sqrt n\,\lvert x \rvert + n x^2 \ge 0$, that is, $1 + n x^2 \ge 2 \sqrt n\, \lvert x \rvert$. Hence for every $x$,
>
> $\displaystyle \lvert f_n(x) - 0 \rvert = \frac{\lvert x \rvert}{1 + n x^2} \le \frac{\lvert x \rvert}{2\sqrt n\, \lvert x \rvert} = \frac{1}{2 \sqrt n} \quad (x \ne 0),$
>
> and the bound holds trivially at $x = 0$. Equality holds when $\sqrt n\,\lvert x \rvert = 1$: at $x = 1/\sqrt n$ we get $f_n(1/\sqrt n) = \dfrac{1/\sqrt n}{1 + 1} = \dfrac{1}{2\sqrt n}$. So $d_n = \dfrac{1}{2\sqrt n} \to 0$, and by Theorem 11.4, $f_n \to 0$ uniformly on all of $\mathbb{R}$.
>
> Numbers. For $n = 100$ the largest gap is $\frac{1}{20} = 0.05$, attained at $x = 0.1$, where indeed $f_{100}(0.1) = \frac{0.1}{1 + 1} = 0.05$. For $\varepsilon = 0.01$ we need $\frac{1}{2\sqrt n} < 0.01$, that is, $\sqrt n > 50$, that is, $n > 2500$: the single index $M = 2501$ works at every real $x$.

### The first half of the lecture's theorem: $x^n$ on $[0, b]$

> **Theorem 11.5 (Lecture 24, Theorem 1)**
>
> Let $f_n(x) = x^n$ and let $f(x) = 0$ for $0 \le x < 1$, $f(1) = 1$.
>
> 1. For every $b$ with $0 < b < 1$, $f_n \to f$ uniformly on $[0, b]$.
> 2. $f_n$ does not converge to $f$ uniformly on $[0, 1]$.

**Proof of part 1.** Let $\varepsilon > 0$. Since $0 < b < 1$, $b^n \to 0$ (Theorem 4.7), so there is $M_0 \in \mathbb{N}$ with $b^n < \varepsilon$ for all $n \ge M_0$. Choose $M = M_0$. Then for all $n \ge M$ and all $x \in [0, b]$: $x < 1$, so $f(x) = 0$, and $0 \le x \le b$ gives $x^n \le b^n$ (multiply the inequality $x \le b$ by itself $n$ times; all quantities are nonnegative). Therefore

$$
\lvert f_n(x) - f(x) \rvert = \lvert x^n - 0 \rvert = x^n \le b^n < \varepsilon .
$$

So $f_n \to f$ uniformly on $[0, b]$. $\blacksquare$

The index $M$ depended on $\varepsilon$ and on $b$, but not on $x$, which is the whole point. The lecture remarks that this is the same pattern as in uniform continuity, where $\delta$ depended only on $\varepsilon$ and the function. In the language of Theorem 11.4: on $[0, b]$ the largest gap is $d_n = \max_{0 \le x \le b} x^n = b^n$, attained at the right endpoint, and $b^n \to 0$.

> **Worked example 11.6: one $M$ for the whole interval**
>
> Take $b = 0.9$ and $\varepsilon = 0.01$. We need $0.9^n < 0.01$; from the table in Section 11.3 the smallest such $n$ is $M = 44$ ($0.9^{43} \approx 0.01078$, $0.9^{44} \approx 0.00970$). So for every $n \ge 44$ and every $x \in [0, 0.9]$, $x^n < 0.01$. Compare with the pointwise table: on $[0, 0.9]$ the worst point is $x = 0.9$ itself, and the uniform $M$ is just the pointwise $M$ of the worst point. On $[0, 1)$ there is no worst point, and the pointwise values $M(x, 0.01)$ (7, 44, 459, 4603, ...) are unbounded.

Part 2 needs a new skill, proving that convergence is *not* uniform. That is the subject of the next section.

## 11.5 Proving that convergence is not uniform

### Negating the definition

The lecture says that a new definition should always be accompanied by both an example and a non-example, and that the way to understand a definition is to negate it. Negate Definition 11.3 one quantifier at a time: every "for all" becomes "there exists", every "there exists" becomes "for all", and the final inequality is reversed.

> **Negation 11.1 (not uniformly convergent; Lecture 24, Negation 2)**
>
> $f_n : S \to \mathbb{R}$ does **not** converge uniformly to $f : S \to \mathbb{R}$ on $S$ if
>
> $\exists \varepsilon_0 > 0 \;\; \forall M \in \mathbb{N} \;\; \exists n \ge M \;\; \exists x \in S : \quad \lvert f_n(x) - f(x) \rvert \ge \varepsilon_0 .$

Read it as a game. You choose one "bad" tolerance $\varepsilon_0$ at the start. Then your opponent names any index $M$, however large, and you must reply with a later index $n \ge M$ *and a point* $x \in S$ where $f_n$ is at least $\varepsilon_0$ away from $f$. Crucially, you may choose the point $x$ after seeing $M$, so the point may move as $M$ grows. In the tube picture: there is a tube of half-width $\varepsilon_0$ that infinitely many of the graphs fail to stay inside.

Usually the simplest reply is $n = M$ itself, and the work is in finding the escaping point $x$.

**Proof of Theorem 11.5, part 2.** We use Negation 11.1 with $\varepsilon_0 = \frac14$, the lecture's choice. Let $M \in \mathbb{N}$. Choose $n = M$ and $x = \big(\tfrac14\big)^{1/M}$. Since $0 < \frac14 < 1$, its positive $M$-th root also lies strictly between 0 and 1 (if $x \ge 1$ then $x^M \ge 1$, which is false). Therefore $x \in [0, 1)$ and $f(x) = 0$, while $f_M(x) = \big(\big(\tfrac14\big)^{1/M}\big)^M = \frac14$. Hence

$$
\lvert f_M(x) - f(x) \rvert = \tfrac14 \ge \varepsilon_0 .
$$

Since $M$ was arbitrary, $f_n$ does not converge uniformly to $f$ on $[0, 1]$. $\blacksquare$

The written notes make a slightly different choice, $x = \big(\frac12\big)^{1/M}$, giving $f_M(x) = \frac12 > \frac14$; either works. The lecturer adds that nothing is special about $\frac14$: any $\varepsilon_0$ with $0 < \varepsilon_0 < 1$ works with $x = \varepsilon_0^{1/M}$. With $M = 10$, for example, the escaping point is $x = (1/4)^{1/10} \approx 0.87055$ and $0.87055^{10} \approx 0.25$; with the notes' choice it is $(1/2)^{1/10} \approx 0.93303$.

In terms of Theorem 11.4, the gap $\lvert x^n - f(x) \rvert$ equals $x^n$ on $[0, 1)$ and 0 at $x = 1$, so $d_n = \sup_{0 \le x < 1} x^n = 1$ for every $n$ (the values $x^n$ approach 1 as $x \to 1^-$, and never exceed it). A sequence that is constantly 1 does not tend to 0. The supremum is not attained, which is why the explicit proof had to settle for a point where the gap is at least $\frac14$ rather than equal to 1.

The lecture's picture explains *why* the convergence fails. With $\varepsilon_0 = \frac14$ the tube around $f$ consists of a band of height $\frac14$ above and below the $x$-axis over $[0, 1)$ and a small piece around the point $(1, 1)$. Every $f_n$ is continuous, starts at 0 and ends at 1, so it must cross every height between $\frac14$ and $\frac34$, and there it is outside the tube. Chapter 12 turns this picture into a second proof: a uniform limit of continuous functions is always continuous, and the pointwise limit here is not.

### The tents do not converge uniformly

> **Worked example 11.7: tents escape every tube**
>
> The tents $f_n$ of Section 11.3 converge pointwise to $f = 0$ on $[0, 1]$. They do not converge uniformly. Choose $\varepsilon_0 = 1$ (the lecture's choice; any positive number works). Let $M \in \mathbb{N}$, and choose $n = M$ and $x = \frac{1}{2M}$, the location of the peak. Then
>
> $\displaystyle \lvert f_M(x) - 0 \rvert = f_M\Big(\frac{1}{2M}\Big) = 4M^2 \cdot \frac{1}{2M} = 2M \ge 1 = \varepsilon_0 .$
>
> In terms of Theorem 11.4, $d_n = \max f_n = 2n \to \infty$: the gap does not just fail to shrink, it blows up. No tube of any width can contain the tents for large $n$.

### A bump that runs into the wall, and why the domain matters

The failure of uniform convergence is always a property of a sequence *on a particular set*. Theorem 11.5 is the first instance: uniform on $[0, b]$ for every $b < 1$, not uniform on $[0, 1]$. Here is a second instance where the trouble sits at the left end of the interval.

> **Worked example 11.8: $nx/(1 + n^2 x^2)$**
>
> Let $f_n(x) = \dfrac{n x}{1 + n^2 x^2}$ for $x \in [0, 1]$.
>
> Pointwise limit. $f_n(0) = 0$; for $0 < x \le 1$, $0 \le f_n(x) \le \dfrac{n x}{n^2 x^2} = \dfrac{1}{n x} \to 0$. So $f = 0$.
>
> The shape. Substitute $t = nx$: $f_n(x) = g(nx)$ with $g(t) = \dfrac{t}{1 + t^2}$. The function $g$ does not depend on $n$; the sequence just squeezes the graph of $g$ horizontally by the factor $n$. For $s, t \ge 0$,
>
> $\displaystyle g(t) - g(s) = \frac{t(1 + s^2) - s(1 + t^2)}{(1 + t^2)(1 + s^2)} = \frac{(t - s)(1 - ts)}{(1 + t^2)(1 + s^2)} ,$
>
> using $t + t s^2 - s - s t^2 = (t - s) - ts(t - s)$. If $0 \le s < t \le 1$, then $ts < 1$, both factors $t - s$ and $1 - ts$ are positive, and $g(t) > g(s)$: $g$ increases on $[0, 1]$. If $1 \le s < t$, then $ts > 1$, so $g(t) < g(s)$: $g$ decreases on $[1, \infty)$. Its maximum is $g(1) = \frac12$. Hence $f_n$ rises to the value $\frac12$ at $x = \frac1n$ and then decreases.
>
> Not uniform on $[0, 1]$. Choose $\varepsilon_0 = \frac12$. Given $M$, take $n = M$ and $x = \frac1M \in (0, 1]$: $\lvert f_M(\frac1M) - 0 \rvert = g(1) = \frac12 \ge \varepsilon_0$. Equivalently, $d_n = \frac12$ for every $n$.
>
> Uniform on $[\frac12, 1]$. For $n \ge 2$ and $x \in [\frac12, 1]$ we have $t = nx \ge \frac n2 \ge 1$, where $g$ decreases, so the largest gap is at the left endpoint:
>
> $\displaystyle d_n = g\Big(\frac n2\Big) = \frac{n/2}{1 + n^2/4} = \frac{2n}{4 + n^2} \le \frac{2n}{n^2} = \frac2n \longrightarrow 0 .$
>
> For $\varepsilon = 0.01$: $\frac{2n}{4 + n^2} < 0.01 \iff n^2 - 200 n + 4 > 0 \iff n > 100 + \sqrt{9996} \approx 199.98$ (for $n \ge 2$). So $M = 200$: indeed $d_{200} = \frac{400}{40004} \approx 0.0099990$, while $d_{199} = \frac{398}{39605} \approx 0.010049$.

The same argument shows uniform convergence on $[a, 1]$ for every $a > 0$ (Exercise 11.7 does the analogous computation for $n x e^{-nx}$). The bump of height $\frac12$ runs into the wall at $x = 0$; any interval that keeps a positive distance from the wall eventually sees only the bump's tail.

### A sequential test for non-uniform convergence

The proofs above all follow one pattern: a sequence of points $x_n$ where the gap stays large. Chapter 8 had the same pattern for uniform continuity (Theorem 8.9). It is worth stating once.

> **Theorem 11.6 (sequential test for non-uniform convergence)**
>
> Let $f_n, f : S \to \mathbb{R}$. Then $f_n$ does not converge uniformly to $f$ on $S$ if and only if there are points $x_n \in S$ such that $\lvert f_n(x_n) - f(x_n) \rvert$ does not converge to 0.

**Proof.** ($\Leftarrow$) If $f_n \to f$ uniformly, then by Theorem 11.4, $d_n \to 0$ (with $d_n$ finite for large $n$). For large $n$, $0 \le \lvert f_n(x_n) - f(x_n) \rvert \le d_n$, so by the squeeze theorem (Theorem 4.9) $\lvert f_n(x_n) - f(x_n) \rvert \to 0$. This contradicts the hypothesis.

($\Rightarrow$) Suppose the convergence is not uniform. By Theorem 11.4, it is false that "$d_n$ is finite for large $n$ and $d_n \to 0$". So either $d_n = \infty$ for infinitely many $n$, or $d_n \not\to 0$; in both cases there is $\varepsilon_0 > 0$ such that $d_n > 2\varepsilon_0$ for infinitely many $n$. For each such $n$, since $d_n$ is a least upper bound, some $x_n \in S$ has $\lvert f_n(x_n) - f(x_n) \rvert > \varepsilon_0$; for the other $n$ let $x_n$ be any point of $S$. Then the gaps $\lvert f_n(x_n) - f(x_n) \rvert$ exceed $\varepsilon_0$ infinitely often, so they do not tend to 0. $\blacksquare$

With $x_n = (1/4)^{1/n}$ for $x^n$, with $x_n = \frac{1}{2n}$ for the tents, and with $x_n = \frac1n$ for Worked example 11.8, the gaps are $\frac14$, $2n$ and $\frac12$, none of which tends to 0. The test is an equivalence, so a failure of uniform convergence can always be exhibited this way, and in practice it is how failure is detected: look for the place where $f_n$ is worst, follow it as $n$ grows, and check whether the worst gap shrinks.

### The geometric series, uniform on smaller intervals

We can now settle the question left open by Worked example 11.2.

> **Worked example 11.9: the geometric partial sums**
>
> Let $f_n(x) = \sum_{m=0}^{n} x^m$ and $f(x) = \frac{1}{1-x}$ on $(-1, 1)$. The gap is $\lvert f(x) - f_n(x) \rvert = \dfrac{\lvert x \rvert^{n+1}}{1 - x}$.
>
> Not uniform on $(-1, 1)$. We need points close to 1 where $x^{n+1}$ is still not small. Bernoulli's inequality $(1 - h)^k \ge 1 - kh$, valid for $0 \le h \le 1$ and $k \in \mathbb{N}$ (a one-line induction: multiply $(1-h)^k \ge 1 - kh$ by $1 - h \ge 0$ and drop the term $kh^2 \ge 0$), with $k = n + 1$ and $h = \frac{1}{2(n+1)}$ shows that the point $x_n = 1 - \frac{1}{2(n+1)}$ satisfies $x_n^{n+1} \ge 1 - \frac12 = \frac12$. So the gap at $x_n$ is at least $\dfrac{1/2}{1 - x_n} = \dfrac{1/2}{1/(2(n+1))} = n + 1$, which tends to infinity. For $n = 9$: $x_9 = 0.95$, $0.95^{10} \approx 0.5987 \ge \frac12$, and the gap there is $0.5987/0.05 \approx 11.97 \ge 10$. By Theorem 11.6 the convergence is not uniform on $(-1, 1)$; in fact $d_n = \infty$ for every $n$, since the gap is unbounded as $x \to 1^-$.
>
> Uniform on $[-c, c]$ for $0 < c < 1$. For $\lvert x \rvert \le c$ we have $\lvert x \rvert^{n+1} \le c^{n+1}$ and $1 - x \ge 1 - c > 0$, so the gap is at most $\dfrac{c^{n+1}}{1 - c}$, with equality at $x = c$. So $d_n = \dfrac{c^{n+1}}{1 - c} \to 0$. For $c = \frac12$ this is $d_n = 2^{-n}$, and $d_n < 10^{-3}$ for $n \ge 10$, the same answer as at the single point $x = 0.5$ in Worked example 11.2, because $x = c$ is the worst point.

The pattern is the same as for $x^n$: uniform on every closed interval that stays away from the bad point, not uniform on the whole open interval. Chapter 12 proves that this is true for every power series: inside the radius of convergence, on any smaller closed interval, the partial sums converge uniformly.

The interactive figure below lets you test all of these sequences against the tube.

<!-- visual:i11-2 -->

Pick a sequence and a domain, then drag $n$ upwards. The readout $d_n$ shows the largest gap, computed by the exact formulas of this section, and the figure colours the part of the graph of $f_n$ that leaves the $\varepsilon$-tube. For $x^n$ on $[0, b]$, try moving $b$ towards 1 and watch the required $M$ explode; at $b = 1$ the readout reports that no $M$ exists. For the tents, no $n$ ever fits.

## 11.6 Why the difference matters: interchanging limits

### Limits do not always commute

Lecture 24 calls the interchange of limits the heart of analysis: "In analysis, first God created the limit, and then man asked, can we interchange limits?" The simplest example uses a sequence with two indices (Lecture 24, Example 5). For natural numbers $n$ and $k$ let

$$
a_{n,k} = \frac{n/k}{n/k + 1} = \frac{n}{n + k} ,
$$

where the second form comes from multiplying the numerator and the denominator by $k$. Take the two limits in the two possible orders.

- First $k \to \infty$ with $n$ fixed: $\frac{n}{n + k} \to 0$, because the numerator is fixed and the denominator grows without bound. Then $n \to \infty$: the limit of the constant sequence $0$ is $0$. So $\lim_{n \to \infty} \lim_{k \to \infty} a_{n,k} = 0$.
- First $n \to \infty$ with $k$ fixed: $\frac{n}{n + k} = \frac{1}{1 + k/n} \to \frac{1}{1 + 0} = 1$. Then $k \to \infty$: the limit is $1$. So $\lim_{k \to \infty} \lim_{n \to \infty} a_{n,k} = 1$.

The two iterated limits are different. Concretely, $a_{1000, 10} = \frac{1000}{1010} \approx 0.990$ is close to 1 because $n$ is much larger than $k$, while $a_{10, 1000} = \frac{10}{1010} \approx 0.0099$ is close to 0 because $k$ is much larger than $n$. Whichever index runs off to infinity first wins. Along the diagonal $n = k$ the value is always $\frac12$. As the lecture puts it, it is simply a fact of life that limits cannot always be interchanged.

### The three questions as interchanges of limits

Lecture 24 restates the three questions of Section 11.2 for general sequences of functions (Lecture 24, Question 6), leaving the mode of convergence open:

1. If each $f_n : S \to \mathbb{R}$ is continuous and $f_n \to f$ (pointwise or uniformly), is $f$ continuous?
2. If each $f_n : [a, b] \to \mathbb{R}$ is differentiable, $f_n \to f$ and $f_n' \to g$, is $f$ differentiable with $f' = g$?
3. If $f_n$ and $f$ are continuous on $[a, b]$ and $f_n \to f$, is $\lim_{n \to \infty} \int_a^b f_n = \int_a^b f$?

Question 3 is visibly an interchange: the integral is itself a limit of Riemann sums over partitions whose norm tends to 0 (Chapter 10), and we ask whether that limit may be swapped with $n \to \infty$. Question 1 hides its interchange, and the lecture unpacks it. To show that $f$ is continuous at $x \in S$, take any sequence $x_k \to x$ in $S$ and try to compute

$$
\lim_{k \to \infty} f(x_k) = \lim_{k \to \infty} \lim_{n \to \infty} f_n(x_k) \overset{?}{=} \lim_{n \to \infty} \lim_{k \to \infty} f_n(x_k) = \lim_{n \to \infty} f_n(x) = f(x) .
$$

The first equality holds because $f_n \to f$ at the point $x_k$. The third uses the continuity of each $f_n$ (Chapter 7: continuity means $f_n(x_k) \to f_n(x)$). The last holds because $f_n \to f$ at $x$. Everything is legal except the step marked "?", which swaps two limits. Question 2 involves the limit of difference quotients in the same way.

The lecture's answer: all three questions have answer **yes if the convergence is uniform** (with suitable hypotheses in question 2), and **no if it is only pointwise**. The positive theorems are proved in Chapter 12. Here we give the three counterexamples that show pointwise convergence is not enough, which the lecture presents immediately after the questions.

### Counterexample 1: continuity is lost

The sequence $f_n(x) = x^n$ on $[0, 1]$ consists of continuous functions converging pointwise to the discontinuous function $f$ of Theorem 11.2. In the interchange above, at $x = 1$ with $x_k = 1 - \frac1k$,

$$
\lim_{k \to \infty} \lim_{n \to \infty} x_k^n = \lim_{k \to \infty} 0 = 0, \qquad \lim_{n \to \infty} \lim_{k \to \infty} x_k^n = \lim_{n \to \infty} 1^n = 1 .
$$

The forbidden swap changes the answer, exactly as for $a_{n,k}$.

### Counterexample 2: the limit of the derivatives is not the derivative of the limit

The lecture obtains the second example by integrating the first. Let

$$
f_n(x) = \frac{x^{n+1}}{n + 1}, \qquad x \in [0, 1] .
$$

(The lecture writes $x^n/n$, whose derivative is $x^{n-1}$; the version with $n + 1$ has derivative exactly $x^n$, and the conclusions are the same.) Then:

- $f_n \to 0$: indeed $0 \le f_n(x) \le \frac{1}{n+1}$ for all $x \in [0, 1]$, so the convergence is even *uniform*, with $d_n = \frac{1}{n + 1}$. The limit is $f = 0$, with derivative $f' = 0$.
- $f_n'(x) = x^n$, which converges pointwise to $g(x) = 0$ for $0 \le x < 1$ and $g(1) = 1$ (Theorem 11.2).

So $f_n \to f$ and $f_n' \to g$, but $f'(1) = 0 \ne 1 = g(1)$. The limit of the derivatives is not the derivative of the limit. Note precisely what failed: the functions converge uniformly, but the *derivatives* converge only pointwise. This is why the positive theorem in Chapter 12 assumes uniform convergence of the derivatives, not of the functions. At $x = 1$ the difference quotient makes the interchange visible: $\lim_{n} \lim_{h \to 0} \frac{f_n(1) - f_n(1 - h)}{h} = \lim_n 1 = 1$, while $\lim_{h \to 0} \lim_n \frac{f_n(1) - f_n(1-h)}{h} = \lim_{h \to 0} 0 = 0$.

### Counterexample 3: the limit of the integrals is not the integral of the limit

The tents of Section 11.3 were built for this. They converge pointwise to 0, and $\int_0^1 0 = 0$. But each tent is a triangle with base $\frac1n$ and height $2n$, so its area is

$$
\int_0^1 f_n = \frac12 \cdot \frac1n \cdot 2n = 1 \qquad \text{for every } n .
$$

(The lecture jokes that this is the moment to remember the area of a triangle.) We can confirm the area with the Fundamental Theorem of Calculus from Chapter 10, one piece at a time:

$$
\int_0^{1/(2n)} 4n^2 x \, dx = 2n^2 \Big(\frac{1}{2n}\Big)^2 = \frac12, \qquad \int_{1/(2n)}^{1/n} (4n - 4n^2 x)\, dx = 4n \cdot \frac{1}{2n} - 2n^2 \Big(\frac{1}{n^2} - \frac{1}{4n^2}\Big) = 2 - \frac32 = \frac12 ,
$$

and the flat piece contributes 0. So

$$
\lim_{n \to \infty} \int_0^1 f_n = 1 \ne 0 = \int_0^1 \lim_{n \to \infty} f_n .
$$

The area does not disappear; it is concentrated into an ever thinner spike next to $x = 0$, which every individual point eventually stops seeing. The lecture explains that this is why the tents were made to peak at height $2n$: that height makes the area exactly 1.

Figure f11-3 shows the second and third counterexamples. In the left panel the tents $f_1, f_2, f_4, f_8$ all enclose shaded area 1 while their pointwise limit is the zero function. In the right panel the functions $x^{n+1}/(n+1)$ flatten uniformly to 0 while their derivatives $x^n$ keep the value 1 at $x = 1$.

<!-- visual:f11-3 -->

> **Key idea: what pointwise convergence cannot protect**
>
> Pointwise convergence alone does not preserve continuity ($x^n$), does not let you differentiate term by term ($x^{n+1}/(n+1)$, whose derivatives converge only pointwise), and does not let you integrate term by term (the tents). Chapter 12 proves that uniform convergence repairs all three. The difference is visible in the largest gap $d_n$: for $x^n$ on $[0, 1]$ it stays 1, for the tents it grows like $2n$.

Uniform convergence is sufficient but not necessary for the interchanges. Exercise 11.12 rescales the tents so that the convergence is still not uniform, yet the integrals do converge to 0. Without uniform convergence the interchange *may* fail; with it, Chapter 12 shows it *cannot*.

## 11.7 Series of functions and the Weierstrass M-test

### Series of functions

A power series is a special case of a **series of functions** $\sum_{j=1}^{\infty} f_j$, where each $f_j : S \to \mathbb{R}$. Lecture 23 observes that a series is just a special type of sequence: the sequence of its partial sums. So the two modes of convergence carry over directly.

> **Definition 11.4 (convergence of a series of functions)**
>
> Let $f_j : S \to \mathbb{R}$ for $j \in \mathbb{N}$, and let $s_n(x) = \sum_{j=1}^{n} f_j(x)$ be the partial sums. The series $\sum_{j=1}^\infty f_j$ **converges pointwise** (respectively **uniformly**) on $S$ to $f : S \to \mathbb{R}$ if the sequence of functions $\{s_n\}$ converges pointwise (respectively uniformly) on $S$ to $f$.

Pointwise convergence of a series is ordinary convergence of the number series $\sum f_j(x)$ at each $x$, and every test of Chapters 5 and 6 applies. For uniform convergence we need one estimate valid at all $x$ at once. Since $f(x) - s_n(x) = \sum_{j=n+1}^{\infty} f_j(x)$ is the tail of the series at $x$, uniform convergence says: the tails become small *uniformly in $x$*.

### The Weierstrass M-test

Lecture 24 ends with a theorem of Weierstrass, whom the lecturer nicknames "the godfather", that gives uniform convergence of a series of functions at almost no cost. The lecture explains that Weierstrass proved it to produce a whole family of continuous, nowhere differentiable functions, and notes that the course had already used the idea, without naming it, for Weierstrass's example in Lecture 18 (Chapter 9).

> **Theorem 11.7 (Weierstrass M-test; Lecture 24, Theorem 3)**
>
> Let $f_j : S \to \mathbb{R}$ for $j \in \mathbb{N}$, and suppose there are numbers $M_j \ge 0$ such that
>
> a) $\lvert f_j(x) \rvert \le M_j$ for all $x \in S$ and all $j$, and
>
> b) $\sum_{j=1}^{\infty} M_j$ converges.
>
> Then:
>
> 1. for every $x \in S$, the series $\sum_{j=1}^{\infty} f_j(x)$ converges absolutely;
> 2. with $f(x) = \sum_{j=1}^{\infty} f_j(x)$, the partial sums $\sum_{j=1}^{n} f_j$ converge to $f$ uniformly on $S$.

The letter M stands for the bounds $M_j$, as the lecturer points out. (The notes write $M_j > 0$; allowing $M_j = 0$ changes nothing.) The hypotheses ask for one number $M_j$ per term that bounds $\lvert f_j \rvert$ over the *whole* set $S$, and the conclusion is uniform convergence. The uniformity comes from the fact that the bounds do not depend on $x$.

**Proof.** 1. Fix $x \in S$. By a), $0 \le \lvert f_j(x) \rvert \le M_j$ for every $j$, and by b) $\sum M_j$ converges. By the comparison test (Theorem 6.4), $\sum_j \lvert f_j(x) \rvert$ converges, that is, $\sum_j f_j(x)$ converges absolutely. In particular it converges (Theorem 6.2), so $f(x)$ is well defined.

2. Let $\varepsilon > 0$. Since $\sum M_j$ converges, its tails tend to 0: the partial sums $\sum_{j=1}^{n} M_j$ converge to $\sum_{j=1}^\infty M_j$, so there is $N \in \mathbb{N}$ such that for all $n \ge N$,

$$
\sum_{j=n+1}^{\infty} M_j = \sum_{j=1}^{\infty} M_j - \sum_{j=1}^{n} M_j < \varepsilon .
$$

Now let $n \ge N$ and $x \in S$. The tail $\sum_{j = n+1}^\infty f_j(x)$ converges absolutely by part 1 (Theorem 5.14: dropping finitely many terms does not affect convergence), so the triangle inequality for absolutely convergent series (Corollary 6.3) applies:

$$
\Big\lvert f(x) - \sum_{j=1}^{n} f_j(x) \Big\rvert = \Big\lvert \sum_{j=n+1}^{\infty} f_j(x) \Big\rvert \le \sum_{j=n+1}^{\infty} \lvert f_j(x) \rvert \le \sum_{j=n+1}^{\infty} M_j < \varepsilon .
$$

The second inequality compares the two series term by term, using a) and the fact that limits preserve order (Theorem 4.11). The index $N$ was chosen from the numbers $M_j$ alone, so it does not depend on $x$. Hence the partial sums converge to $f$ uniformly on $S$. $\blacksquare$

The proof gives more than the statement: an explicit, $x$-independent bound on the error after $n$ terms,

$$
\sup_{x \in S} \Big\lvert f(x) - \sum_{j=1}^{n} f_j(x) \Big\rvert \le \sum_{j=n+1}^{\infty} M_j .
$$

This is what makes the M-test useful in computations, not just in proofs.

> **Worked example 11.10: a series of wiggles**
>
> Let $f(x) = \displaystyle\sum_{j=1}^{\infty} \frac{\cos(3^j x)}{2^j}$ for $x \in \mathbb{R}$. Each term satisfies $\Big\lvert \dfrac{\cos(3^j x)}{2^j} \Big\rvert \le \dfrac{1}{2^j} = M_j$, and $\sum_{j=1}^\infty 2^{-j} = 1$ is a convergent geometric series. By the M-test the series converges absolutely at every $x$, and the partial sums $s_n$ converge to $f$ uniformly on all of $\mathbb{R}$.
>
> Error bound. $\displaystyle\sum_{j=n+1}^\infty 2^{-j} = 2^{-(n+1)} \cdot \frac{1}{1 - 1/2} = 2^{-n}$, so $\lvert f(x) - s_n(x) \rvert \le 2^{-n}$ for every real $x$. For a guaranteed error below $10^{-3}$ we need $2^n > 1000$, so $n = 10$ terms suffice, everywhere at once.
>
> The bound is sharp. At $x = 0$ every cosine equals 1, so $f(0) = \sum 2^{-j} = 1$, $s_{10}(0) = 1 - 2^{-10} = \frac{1023}{1024} \approx 0.99902$, and the error is exactly $2^{-10} \approx 0.000977$.

Each partial sum $s_n$ is a finite sum of continuous functions, hence continuous. Once Chapter 12 proves that a uniform limit of continuous functions is continuous, Worked example 11.10 shows that $f$ is continuous. The lecture makes the same argument for a series of sines, with terms bounded by $2^{-j}$. Weierstrass's example from Lecture 18, $\sum_j \cos(160^j x)/4^j$ (Chapter 9), is handled identically with $M_j = 4^{-j}$: the M-test plus Chapter 12 give its continuity at once, whereas Lecture 18 had to prove continuity by hand. Its partial sums wiggle faster and faster, and the limit, though continuous, has no derivative anywhere.

Figure f11-4 illustrates the error bound for Worked example 11.10. It draws the partial sum $s_2$ with the band of half-width $2^{-2} = \frac14$ around it, and the much more wiggly partial sum $s_8$, which stays inside the band, as the M-test bound guarantees for every later partial sum and for $f$ itself.

<!-- visual:f11-4 -->

> **Worked example 11.11: a power series on its closed interval of convergence**
>
> Let $f(x) = \displaystyle\sum_{j=1}^\infty \frac{x^j}{j^2}$ on $S = [-1, 1]$. For $\lvert x \rvert \le 1$, $\Big\lvert \dfrac{x^j}{j^2} \Big\rvert \le \dfrac{1}{j^2} = M_j$, and $\sum 1/j^2$ converges ($p$-series with $p = 2$, Theorem 6.6). So the series converges uniformly on $[-1, 1]$, endpoints included.
>
> Error bound. For $j \ge 2$, $\dfrac{1}{j^2} < \dfrac{1}{j(j-1)} = \dfrac{1}{j-1} - \dfrac1j$, so the tail telescopes:
>
> $\displaystyle \sum_{j=n+1}^\infty \frac{1}{j^2} < \sum_{j=n+1}^{\infty}\Big(\frac{1}{j - 1} - \frac{1}{j}\Big) = \frac1n .$
>
> (The partial sums of the telescoping series are $\frac1n - \frac1K \to \frac1n$ as $K \to \infty$.) So $\lvert f(x) - s_n(x) \rvert < \frac1n$ on $[-1, 1]$, and $n = 100$ terms give error below $0.01$ everywhere. At $x = 1$, where the error is largest, the true error is $\frac{\pi^2}{6} - s_{100}(1) \approx 0.00995$, just under the bound. (We quote Euler's value $\sum 1/j^2 = \pi^2/6$ here only to measure the true error; the bound itself does not use it.)

Worked example 11.9 can also be redone with the M-test: on $[-c, c]$ with $0 < c < 1$, $\lvert x^m \rvert \le c^m = M_m$ and $\sum c^m$ converges, giving uniform convergence and the error bound $\sum_{m > n} c^m = \frac{c^{n+1}}{1 - c}$, exactly the largest gap computed there. On $(-1, 1)$ the M-test cannot be applied, because the best possible bound is $\sup_{\lvert x \rvert < 1} \lvert x^m \rvert = 1$, and $\sum 1$ diverges, consistent with the failure of uniform convergence. Chapter 12 uses the same idea to show that every power series converges uniformly on each closed interval $[x_0 - r, x_0 + r]$ with $r$ less than the radius of convergence.

### Behind the M-test: the uniform Cauchy criterion

The proof of the M-test used the fact that we already knew the limit $f$ (part 1). A more general tool, from Lebl's reading, decides uniform convergence without knowing the limit in advance, just as the Cauchy criterion (Theorem 5.12 and Theorem 5.17) did for numbers.

> **Theorem 11.8 (uniform Cauchy criterion; after Lebl, Proposition 6.1.13, which is stated for bounded functions via the uniform norm; the form below needs no boundedness)**
>
> Let $f_n : S \to \mathbb{R}$. There is a function $f : S \to \mathbb{R}$ with $f_n \to f$ uniformly on $S$ if and only if
>
> $\forall \varepsilon > 0 \;\; \exists N \in \mathbb{N} \;\; \forall m, k \ge N \;\; \forall x \in S : \quad \lvert f_m(x) - f_k(x) \rvert < \varepsilon .$

**Proof.** ($\Rightarrow$) Let $\varepsilon > 0$ and find $N$ with $\lvert f_n(x) - f(x) \rvert < \varepsilon/2$ for all $n \ge N$ and $x \in S$. For $m, k \ge N$ and any $x$, by the triangle inequality, $\lvert f_m(x) - f_k(x) \rvert \le \lvert f_m(x) - f(x) \rvert + \lvert f(x) - f_k(x) \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon$.

($\Leftarrow$) For each fixed $x$, the condition says that $\{f_n(x)\}$ is a Cauchy sequence of real numbers, so it converges (Theorem 5.12). Define $f(x) = \lim_n f_n(x)$; then $f_n \to f$ pointwise. To upgrade to uniform convergence, let $\varepsilon > 0$ and choose $N$ so that $\lvert f_m(x) - f_k(x) \rvert < \varepsilon/2$ for all $m, k \ge N$ and all $x$. Fix $m \ge N$ and $x \in S$, and let $k \to \infty$: since $f_k(x) \to f(x)$ and absolute values and limits preserve non-strict inequalities (Theorems 4.14 and 4.11), $\lvert f_m(x) - f(x) \rvert \le \varepsilon/2 < \varepsilon$. This holds for all $m \ge N$ and all $x \in S$, with $N$ independent of $x$. $\blacksquare$

For a series of functions with partial sums $s_n$, the criterion reads: for every $\varepsilon > 0$ there is $N$ such that $\big\lvert \sum_{j=m+1}^{k} f_j(x) \big\rvert < \varepsilon$ for all $k > m \ge N$ and all $x \in S$. Under the M-test hypotheses, $\big\lvert \sum_{j=m+1}^{k} f_j(x) \big\rvert \le \sum_{j=m+1}^{k} M_j$, which is small by the Cauchy criterion for $\sum M_j$; this gives a second proof of the M-test.

### What the M-test cannot do

The M-test is a sufficient condition, not a necessary one. It always delivers *absolute* convergence at each point along with uniform convergence, so it cannot help with series that converge uniformly but only conditionally. Exercise 11.15 shows that $\sum_{j \ge 1} (-1)^{j+1} x^j / j$ converges uniformly on $[0, 1]$, although the best possible bounds $M_j = \sup_{[0,1]} \lvert x^j / j \rvert = 1/j$ form the divergent harmonic series. Uniform convergence there comes instead from the alternating series error estimate, which is also independent of $x$.

The M-test also depends on the set $S$. The series $\sum_{j \ge 1} e^{-jx}$ satisfies the test on $[a, \infty)$ for every $a > 0$, with $M_j = e^{-ja}$, but not on $(0, \infty)$, where it does not converge uniformly (Exercise 11.14). As with $x^n$, the trouble sits at the edge of the domain.

> **Warning: bounds must not depend on $x$**
>
> A frequent mistake is to "apply the M-test" with $M_j$ depending on $x$, for example $M_j = \lvert x \rvert^j$ for $\sum x^j$ on $(-1, 1)$. A bound that depends on $x$ only proves pointwise absolute convergence (part 1 of the theorem). The uniformity in part 2 comes entirely from the requirement that one number $M_j$ bounds $\lvert f_j(x) \rvert$ for *every* $x \in S$.

> **Beyond the course: where uniform error bounds are used**
>
> Numerical libraries that evaluate $e^x$, $\sin x$ or special functions on a fixed interval need a single polynomial degree that guarantees a given accuracy for every input in that interval. That is exactly a uniform error bound of the kind the M-test produces (Exercise 11.16 computes one for $e^x$ on $[-1, 1]$). A pointwise statement such as "the series converges at each $x$" gives no such guarantee: as Worked example 11.2 showed, the number of terms needed can be unbounded across an interval.

## 11.8 Exercises

1. **(Concept)** (a) Write the definitions of pointwise and uniform convergence of $f_n : S \to \mathbb{R}$ to $f$ with all quantifiers, and explain in one sentence why the uniform one is stronger. (b) True or false? Give a proof or a counterexample. (i) If $f_n \to f$ uniformly on $S$, then $f_n \to f$ pointwise on $S$. (ii) If $f_n \to f$ uniformly on $[0, \frac12]$ and uniformly on $[\frac12, 1]$, then $f_n \to f$ uniformly on $[0, 1]$. (iii) If $f_n \to f$ uniformly on $[0, b]$ for every $b < 1$, then $f_n \to f$ uniformly on $[0, 1)$. (iv) If $S$ is a finite set and $f_n \to f$ pointwise on $S$, then $f_n \to f$ uniformly on $S$.
2. **(Computation)** Find the radius of convergence and the exact set of convergence. (a) $\sum_{m=0}^{\infty} \frac{m^2}{5^m}(x + 2)^m$. (b) $\sum_{m=1}^{\infty} \big(2 + (-1)^m\big)^m x^m$; does Theorem 11.1 apply? (c) $\sum_{m=1}^{\infty} m^m x^m$.
3. **(Computation)** For each sequence, find the pointwise limit on the given set (or show that none exists) and decide whether the convergence is uniform. (a) $f_n(x) = x^{1/n}$ on $[0, 1]$. (b) $f_n(x) = \frac{nx}{1 + nx}$ on $[0, \infty)$. (c) $f_n(x) = \frac{\sin(nx)}{\sqrt n}$ on $\mathbb{R}$. (d) $f_n(x) = \big(1 + (-1)^n\big)x$ on $\mathbb{R}$.
4. **(Computation)** For $f_n(x) = x^n$ on $[0, 1)$ and $\varepsilon = 0.05$, find the smallest $M(x, \varepsilon)$ for $x = 0.5$, $0.8$ and $0.95$. Then show directly that for every $M \in \mathbb{N}$ there is $x \in [0, 1)$ with $x^M \ge 0.05$, and explain what this says about uniform convergence.
5. **(Computation)** Let $g_n(x) = x^n(1 - x)$ on $[0, 1]$. (a) Find the pointwise limit. (b) Find $d_n = \max_{[0,1]} \lvert g_n \rvert$ exactly and show $d_n \le \frac{1}{n+1}$. (c) Conclude that $g_n \to 0$ uniformly, and find the smallest $n$ with $d_n < 0.01$. Compare with the bound $\frac{1}{n+1}$. Why does the factor $1 - x$ rescue uniform convergence, which fails for $x^n$?
6. **(Proof)** (Adapted from Lebl, Exercise 6.1.2.) Let $f_n(x) = \frac{e^{x/n}}{n}$. (a) Find the pointwise limit on $\mathbb{R}$. (b) Prove that the convergence is uniform on $[0, 1]$ and find the smallest $M$ that works for $\varepsilon = 0.01$. (c) Prove that the convergence is not uniform on $\mathbb{R}$.
7. **(Proof)** Let $h_n(x) = n x e^{-nx}$ on $[0, \infty)$. (a) Prove that $h_n \to 0$ pointwise. (b) Prove that the convergence is not uniform on $[0, \infty)$. (c) Prove that it is uniform on $[a, \infty)$ for every $a > 0$, and find the smallest $M$ for $a = 1$, $\varepsilon = 0.01$. You may use $e^t > \frac{t^2}{2}$ for $t > 0$ and the derivative from Chapter 9.
8. **(Proof)** (Adapted from Lebl, Exercises 6.1.5 and 6.1.6.) (a) Prove that if $f_n \to f$ and $g_n \to g$ uniformly on $S$, then $f_n + g_n \to f + g$ uniformly on $S$. (b) Let $f_n(x) = g_n(x) = x + \frac1n$ on $\mathbb{R}$. Show that $f_n \to x$ uniformly but $f_n g_n$ does not converge uniformly to $x^2$ on $\mathbb{R}$. (c) Show that $f_n g_n \to x^2$ uniformly on every bounded interval $[-B, B]$.
9. **(Proof)** (Adapted from Lebl, Exercise 6.1.7 and Example 6.1.11.) (a) Suppose $g_n \to 0$ uniformly on $S$ and $\lvert f_n(x) - f(x) \rvert \le g_n(x)$ for all $x \in S$ and all $n$. Prove that $f_n \to f$ uniformly on $S$. (b) Use (a) to prove that $f_n(x) = \frac{nx + \sin(nx^2)}{n}$ converges uniformly on $[0, 1]$, identify the limit, and find the smallest $M$ for $\varepsilon = 0.001$ given by your bound.
10. **(Proof)** (Adapted from Lebl, Exercise 6.1.3.) (a) Prove that if $f_n \to f$ uniformly on $S$ and $A \subseteq S$, then $f_n \to f$ uniformly on $A$. (b) Prove directly that $x^n$ does not converge uniformly on $[0, 1)$. (c) Explain how (a) and (b) give a second proof of Theorem 11.5, part 2, and what (b) says about where the trouble lies.
11. **(Concept and proof)** (Adapted from Lebl, Exercises 6.1.12 and 6.1.13.) (a) Prove that if each $f_n : S \to \mathbb{R}$ is bounded and $f_n \to f$ uniformly on $S$, then $f$ is bounded. (b) Let $f_n(x) = \min\big(n, \frac1x\big)$ on $(0, 1]$. Show that each $f_n$ is bounded and that $f_n$ converges pointwise to an unbounded function. (c) What does (a) then tell you about the convergence in (b)? Confirm it by computing $d_n$.
12. **(Concept)** Let $T_n = \frac{1}{2n} f_n$, where $f_n$ are the tents of Section 11.3, so $T_n$ is a tent of height 1 over $[0, \frac1n]$. For a sequence of positive numbers $c_n$, let $h_n = c_n T_n$. (a) Show that $h_n \to 0$ pointwise on $[0, 1]$ for every choice of $c_n$. (b) Show that $h_n \to 0$ uniformly if and only if $c_n \to 0$. (c) Compute $\int_0^1 h_n$. (d) Taking $c_n = 1$, then $c_n = 2n$, then $c_n = n^2$, decide in each case whether $\lim \int_0^1 h_n = \int_0^1 \lim h_n$. What does the case $c_n = 1$ teach about the role of uniform convergence?
13. **(Computation)** Compute both iterated limits, and say whether they agree. (a) $a_{n,k} = \frac{n}{n + k}$ (also find $a_{n,n}$). (b) $b_{n,k} = \frac{1}{n + k}$. (c) $\lim_{x \to 1^-} \lim_{n \to \infty} x^n$ and $\lim_{n \to \infty} \lim_{x \to 1^-} x^n$. Explain how (c) relates to question 1 of Section 11.6.
14. **(Computation)** (a) Prove that $\sum_{j=1}^{\infty} \frac{\cos(jx)}{j^2}$ converges uniformly on $\mathbb{R}$, and find $n$ such that the $n$-th partial sum is within $0.01$ of the sum at every $x$. (b) Prove that $\sum_{j=1}^{\infty} e^{-jx}$ converges uniformly on $[a, \infty)$ for each $a > 0$; for $a = 1$ find the smallest $n$ guaranteed by the M-test bound to give error below $10^{-3}$. (c) Show that the series in (b) converges pointwise but not uniformly on $(0, \infty)$.
15. **(Proof)** Let $s_n(x) = \sum_{j=1}^{n} \frac{(-1)^{j+1} x^j}{j}$ on $[0, 1]$. (a) Prove that $s_n$ converges uniformly on $[0, 1]$, with $\sup_{[0,1]} \lvert f - s_n \rvert \le \frac{1}{n+1}$, where $f$ is the sum. (b) Prove that the Weierstrass M-test cannot be used to establish this.
16. **(Application)** Using the definition $e^x = \sum_{j=0}^{\infty} \frac{x^j}{j!}$ (Lecture 23), find the smallest $n$ such that the Taylor polynomial $p_n(x) = \sum_{j=0}^{n} \frac{x^j}{j!}$ satisfies $\lvert e^x - p_n(x) \rvert < 10^{-6}$ for every $x \in [-1, 1]$. Prove that your $n$ works and that $n - 1$ does not.
17. **(Proof, harder)** Let $f_n : [0, 1] \to \mathbb{R}$ be increasing functions (if $x \le y$ then $f_n(x) \le f_n(y)$), and suppose $f_n \to f$ pointwise on $[0, 1]$, where $f$ is continuous. (a) Show that $f$ is increasing. (b) Prove that $f_n \to f$ uniformly on $[0, 1]$. (c) Explain why this does not contradict Theorem 11.5.

### Solutions

> **Solution 11.1**
>
> (a) Pointwise: $\forall x \in S\ \forall \varepsilon > 0\ \exists M\ \forall n \ge M:\ \lvert f_n(x) - f(x) \rvert < \varepsilon$. Uniform: $\forall \varepsilon > 0\ \exists M\ \forall n \ge M\ \forall x \in S:\ \lvert f_n(x) - f(x) \rvert < \varepsilon$. In the uniform version $M$ is chosen before $x$, so one $M$ must serve every point, while in the pointwise version $M$ may be adapted to each $x$.
>
> (b)(i) True: Theorem 11.3.
>
> (ii) True. Given $\varepsilon$, choose $M_1$ for $[0, \frac12]$ and $M_2$ for $[\frac12, 1]$, and let $M = \max(M_1, M_2)$. Every $x \in [0, 1]$ lies in one of the two pieces, so for $n \ge M$ the inequality $\lvert f_n(x) - f(x) \rvert < \varepsilon$ holds at every $x \in [0, 1]$. The same argument works for any finite union of sets.
>
> (iii) False. $x^n$ converges uniformly to 0 on each $[0, b]$ (Theorem 11.5), but not on $[0, 1)$ (Exercise 11.10(b)). The maximum trick of (ii) fails because there are infinitely many intervals $[0, b]$ and the indices $M_b$ are unbounded as $b \to 1$.
>
> (iv) True. Let $S = \{s_1, \ldots, s_k\}$. Given $\varepsilon$, pointwise convergence gives $M_i$ for each $s_i$; then $M = \max(M_1, \ldots, M_k)$ works at every point of $S$. A maximum of finitely many numbers always exists, which is exactly what fails for infinite sets.

> **Solution 11.2**
>
> (a) $a_m = m^2/5^m$, so $\lvert a_m \rvert^{1/m} = (m^{1/m})^2/5 \to 1/5$ by Theorem 5.1 and the product law. So $\rho = 5$ and the series converges absolutely for $\lvert x + 2 \rvert < 5$, that is, on $(-7, 3)$, and diverges for $\lvert x + 2 \rvert > 5$. At $x = 3$ the terms are $m^2$, at $x = -7$ they are $(-1)^m m^2$; neither tends to 0, so both endpoints diverge (term test). Set of convergence: $(-7, 3)$.
>
> (b) Here $\lvert a_m \rvert^{1/m} = 2 + (-1)^m$, which equals 3 for even $m$ and 1 for odd $m$. The limit does not exist, so Theorem 11.1 does not apply. Theorem 6.15 uses $\limsup \lvert a_m \rvert^{1/m} = 3$, giving $\rho = \frac13$. Directly: if $\lvert x \rvert < \frac13$, then $\lvert a_m x^m \rvert \le 3^m \lvert x \rvert^m = (3\lvert x \rvert)^m$, a convergent geometric series, so the series converges absolutely by comparison. If $\lvert x \rvert \ge \frac13$, the even-indexed terms have absolute value $(3 \lvert x \rvert)^m \ge 1$, so the terms do not tend to 0 and the series diverges. Set of convergence: $(-\frac13, \frac13)$.
>
> (c) $\lvert a_m \rvert^{1/m} = m$ is unbounded. For $x \ne 0$, once $m \ge 1/\lvert x \rvert$ we have $\lvert m^m x^m \rvert = (m \lvert x \rvert)^m \ge 1$, so the terms do not tend to 0 and the series diverges. It converges only at $x = 0$: $\rho = 0$.

> **Solution 11.3**
>
> (a) $f_n(0) = 0$. For $0 < x \le 1$, $x^{1/n} \to 1$ by Theorem 5.1(2). So $f = 0$ at $0$ and $f = 1$ on $(0, 1]$. Not uniform: with $x_n = 2^{-n} \in (0, 1]$, $f_n(x_n) = (2^{-n})^{1/n} = \frac12$ and $f(x_n) = 1$, so the gap is $\frac12$ for every $n$, and Theorem 11.6 applies.
>
> (b) $f_n(0) = 0$; for $x > 0$, $f_n(x) = \frac{1}{1 + 1/(nx)} \to 1$. So $f = 0$ at $0$ and $f = 1$ on $(0, \infty)$. Not uniform: at $x_n = \frac1n$, $f_n(x_n) = \frac12$ and $f(x_n) = 1$, gap $\frac12$ for every $n$.
>
> (c) $\lvert f_n(x) \rvert \le \frac{1}{\sqrt n} \to 0$ for every $x$, so $f = 0$, and since the bound does not depend on $x$, $d_n \le \frac{1}{\sqrt n} \to 0$: uniform on $\mathbb{R}$ (in fact $d_n = \frac{1}{\sqrt n}$, attained at $x = \frac{\pi}{2n}$).
>
> (d) At $x = 0$ every term is 0. At $x \ne 0$ the values are $0, 2x, 0, 2x, \ldots$ (odd $n$ give 0, even $n$ give $2x$), which do not converge since $2x \ne 0$. So the sequence converges pointwise only on the set $\{0\}$, and has no pointwise limit on any set containing a nonzero point.

> **Solution 11.4**
>
> $M(x, \varepsilon) = \lfloor \ln \varepsilon / \ln x \rfloor + 1$ and $\ln 0.05 \approx -2.9957$.
>
> $x = 0.5$: $2.9957/0.6931 \approx 4.32$, so $M = 5$. Check: $0.5^4 = 0.0625 \ge 0.05$ and $0.5^5 = 0.03125 < 0.05$.
>
> $x = 0.8$: $2.9957/0.22314 \approx 13.43$, so $M = 14$. Check: $0.8^{13} \approx 0.0550$ and $0.8^{14} \approx 0.0440$.
>
> $x = 0.95$: $2.9957/0.051293 \approx 58.40$, so $M = 59$. Check: $0.95^{58} \approx 0.0510$ and $0.95^{59} \approx 0.0485$.
>
> Given $M \in \mathbb{N}$, take $x = 0.05^{1/M}$, which lies in $(0, 1)$. Then $x^M = 0.05$, which is not less than $0.05$. So no single $M$ makes $x^M < 0.05$ for all $x \in [0, 1)$: this is Negation 11.1 with $\varepsilon_0 = 0.05$ and $n = M$, and $x^n$ does not converge uniformly on $[0, 1)$.

> **Solution 11.5**
>
> (a) For $0 \le x < 1$, $x^n \to 0$, so $g_n(x) \to 0$; at $x = 1$, $g_n(1) = 0$. So $g = 0$.
>
> (b) $g_n'(x) = n x^{n-1} - (n+1)x^n = x^{n-1}\big(n - (n+1)x\big)$. On $(0, 1)$ this is positive for $x < \frac{n}{n+1}$ and negative for $x > \frac{n}{n+1}$, so the maximum on $[0, 1]$ (where $g_n \ge 0$ and $g_n(0) = g_n(1) = 0$) is at $x = \frac{n}{n+1}$:
>
> $\displaystyle d_n = \Big(\frac{n}{n+1}\Big)^n \Big(1 - \frac{n}{n+1}\Big) = \Big(\frac{n}{n+1}\Big)^n \frac{1}{n+1} \le \frac{1}{n+1},$
>
> since $0 < \frac{n}{n+1} < 1$.
>
> (c) $d_n \to 0$, so $g_n \to 0$ uniformly by Theorem 11.4. Numerically $d_{35} \approx 0.010363$, $d_{36} \approx 0.010079$, $d_{37} \approx 0.009810$, so the smallest $n$ with $d_n < 0.01$ is $37$. The cruder bound $\frac{1}{n+1} < 0.01$ would demand $n \ge 100$; it is valid but wasteful because $\big(\frac{n}{n+1}\big)^n \to \frac1e \approx 0.368$. For $x^n$ the gap is large near $x = 1$; the factor $1 - x$ is small exactly there, and it pulls the whole graph into the tube.

> **Solution 11.6**
>
> (a) For fixed $x$, $x/n \to 0$, and the exponential function is continuous, so $e^{x/n} \to e^0 = 1$; with $\frac1n \to 0$ the product law gives $f_n(x) \to 0$. So $f = 0$ on $\mathbb{R}$.
>
> (b) On $[0, 1]$, $e^{x/n}$ increases with $x$, so $d_n = \max_{[0,1]} f_n = f_n(1) = \frac{e^{1/n}}{n} \le \frac{e}{n} \to 0$: uniform. For $\varepsilon = 0.01$: $d_{100} = e^{0.01}/100 \approx 0.010101 \ge 0.01$, while $d_{101} = e^{1/101}/101 \approx 0.0099995 < 0.01$. Since $d_n$ decreases in $n$ (both $e^{1/n}$ and $\frac1n$ decrease), $M = 101$ is the smallest index that works.
>
> (c) Use Negation 11.1 with $\varepsilon_0 = 1$. Given $M$, take $n = M$ and $x = M \ln M$ (for $M = 1$, $x = 0$). Then $f_M(x) = \frac{e^{\ln M}}{M} = \frac{M}{M} = 1 \ge \varepsilon_0$, while $f(x) = 0$. So the convergence is not uniform on $\mathbb{R}$; in fact $d_n = \infty$, since $e^{x/n} \to \infty$ as $x \to \infty$.

> **Solution 11.7**
>
> Write $h_n(x) = \varphi(nx)$ with $\varphi(t) = t e^{-t}$.
>
> (a) $h_n(0) = 0$. For $x > 0$ put $t = nx \to \infty$. Since $e^t > t^2/2$ for $t > 0$ (from the series for $e^t$, all of whose terms are positive), $0 < \varphi(t) = t/e^t < 2/t$, so $h_n(x) < \frac{2}{nx} \to 0$.
>
> (b) $\varphi'(t) = (1 - t)e^{-t}$, so $\varphi$ increases on $[0, 1]$, decreases on $[1, \infty)$ and has maximum $\varphi(1) = 1/e \approx 0.3679$. With $\varepsilon_0 = \frac13$: given $M$, take $n = M$, $x = \frac1M$; then $h_M(\frac1M) = 1/e \ge \frac13$. Not uniform; indeed $d_n = 1/e$ for every $n$.
>
> (c) Let $a > 0$. For $n \ge 1/a$ and $x \ge a$, $t = nx \ge na \ge 1$, where $\varphi$ decreases, so $d_n = \varphi(na) = na\, e^{-na} < \frac{2}{na} \to 0$: uniform on $[a, \infty)$. For $a = 1$: $d_n = n e^{-n}$; $d_6 = 6e^{-6} \approx 0.014873$ and $d_7 = 7 e^{-7} \approx 0.006383$. Since $d_n$ decreases for $n \ge 1$, the smallest $M$ is $7$.

> **Solution 11.8**
>
> (a) Let $\varepsilon > 0$. Choose $M_1$ with $\lvert f_n(x) - f(x) \rvert < \varepsilon/2$ for $n \ge M_1$, all $x$, and $M_2$ with $\lvert g_n(x) - g(x) \rvert < \varepsilon/2$ for $n \ge M_2$, all $x$. For $n \ge M = \max(M_1, M_2)$ and all $x \in S$, the triangle inequality gives $\lvert (f_n + g_n)(x) - (f + g)(x) \rvert \le \lvert f_n(x) - f(x) \rvert + \lvert g_n(x) - g(x) \rvert < \varepsilon$.
>
> (b) $\lvert f_n(x) - x \rvert = \frac1n$ for every $x$, so $f_n \to x$ uniformly. But $f_n(x) g_n(x) - x^2 = (x + \frac1n)^2 - x^2 = \frac{2x}{n} + \frac{1}{n^2}$. Take $\varepsilon_0 = 1$; given $M$, let $n = M$ and $x = M$: the gap is $2 + \frac{1}{M^2} \ge 1$. Not uniform on $\mathbb{R}$.
>
> (c) For $\lvert x \rvert \le B$, $\big\lvert \frac{2x}{n} + \frac{1}{n^2} \big\rvert \le \frac{2B}{n} + \frac{1}{n^2} \to 0$, a bound independent of $x$; so the convergence is uniform on $[-B, B]$. The product fails on $\mathbb{R}$ only because $x$ is unbounded there.

> **Solution 11.9**
>
> (a) Let $\varepsilon > 0$. Since $g_n \to 0$ uniformly, there is $M$ with $\lvert g_n(x) \rvert < \varepsilon$ for all $n \ge M$ and all $x \in S$. For such $n$ and $x$, $\lvert f_n(x) - f(x) \rvert \le g_n(x) \le \lvert g_n(x) \rvert < \varepsilon$.
>
> (b) $f_n(x) - x = \frac{\sin(nx^2)}{n}$, so $\lvert f_n(x) - x \rvert \le \frac1n = g_n(x)$, and the constant functions $g_n = \frac1n$ converge uniformly to 0. By (a), $f_n \to f(x) = x$ uniformly on $[0, 1]$ (in fact on $\mathbb{R}$). The bound gives $\lvert f_n(x) - x \rvert \le \frac1n < 0.001$ once $n > 1000$, so $M = 1001$.

> **Solution 11.10**
>
> (a) Given $\varepsilon$, the $M$ that works for all $x \in S$ works in particular for all $x \in A$.
>
> (b) On $[0, 1)$ the pointwise limit is 0. Take $\varepsilon_0 = \frac14$; given $M$, let $n = M$ and $x = (\frac14)^{1/M} \in (0, 1)$. Then $x^M = \frac14 \ge \varepsilon_0$. Not uniform.
>
> (c) If $x^n$ converged uniformly to $f$ on $[0, 1]$, then by (a) it would converge uniformly on $A = [0, 1) \subseteq [0, 1]$ to the restriction of $f$, which is 0; this contradicts (b). So (b) proves part 2 of Theorem 11.5 again. It also shows the single point $x = 1$, where the limit jumps, is not the issue; the problem is the behaviour of $x^n$ as $x$ approaches 1, where the convergence gets slower and slower.

> **Solution 11.11**
>
> (a) Take $\varepsilon = 1$: there is $M$ with $\lvert f_M(x) - f(x) \rvert < 1$ for all $x \in S$. If $\lvert f_M(x) \rvert \le B$ for all $x$, then $\lvert f(x) \rvert \le \lvert f(x) - f_M(x) \rvert + \lvert f_M(x) \rvert < 1 + B$ for all $x$. So $f$ is bounded.
>
> (b) $0 < f_n(x) \le n$, so each $f_n$ is bounded. Fix $x \in (0, 1]$. For $n \ge 1/x$ we have $\frac1x \le n$, so $f_n(x) = \frac1x$; the sequence is eventually constant, with limit $f(x) = \frac1x$, which is unbounded on $(0, 1]$.
>
> (c) By (a), if the convergence were uniform, $f$ would be bounded. It is not, so the convergence is not uniform. Directly: for $0 < x < \frac1n$, $f(x) - f_n(x) = \frac1x - n$, which is unbounded as $x \to 0^+$, so $d_n = \infty$ for every $n$.

> **Solution 11.12**
>
> (a) $T_n$ vanishes at 0 and on $[\frac1n, 1]$, exactly like $f_n$, so the argument of Worked example 11.3 applies unchanged: at each $x$ the sequence $h_n(x)$ is eventually 0.
>
> (b) $d_n = \max h_n = c_n \cdot \max T_n = c_n$. By Theorem 11.4, $h_n \to 0$ uniformly if and only if $c_n \to 0$.
>
> (c) $\int_0^1 T_n = \frac{1}{2n} \int_0^1 f_n = \frac{1}{2n}$, so $\int_0^1 h_n = \frac{c_n}{2n}$.
>
> (d) $c_n = 1$: $\int h_n = \frac{1}{2n} \to 0 = \int 0$. The interchange holds although the convergence is not uniform ($d_n = 1$). $c_n = 2n$: these are the original tents, $\int h_n = 1 \not\to 0$. $c_n = n^2$: $\int h_n = \frac n2 \to \infty$. The case $c_n = 1$ shows that uniform convergence is sufficient but not necessary for the interchange: without it the interchange can fail, but it need not.

> **Solution 11.13**
>
> (a) For fixed $n$, $\frac{n}{n + k} \to 0$ as $k \to \infty$, so $\lim_n \lim_k a_{n,k} = 0$. For fixed $k$, $\frac{n}{n+k} = \frac{1}{1 + k/n} \to 1$, so $\lim_k \lim_n a_{n,k} = 1$. They disagree. On the diagonal $a_{n,n} = \frac12$.
>
> (b) For fixed $n$, $\frac{1}{n + k} \to 0$ as $k \to \infty$, and for fixed $k$, $\frac{1}{n + k} \to 0$ as $n \to \infty$. Both iterated limits are 0 and agree. (Here $0 < b_{n,k} \le \frac1n$ for every $k$: the inner convergence is uniform in $k$.)
>
> (c) For fixed $x \in (0, 1)$, $x^n \to 0$, so the inner limit is 0 for all $x < 1$ and $\lim_{x \to 1^-} 0 = 0$. For fixed $n$, $x^n \to 1$ as $x \to 1^-$ (continuity of polynomials), so $\lim_n 1 = 1$. They disagree. This is exactly the swap in question 1 of Section 11.6 at the point 1: the first order computes $\lim_{x \to 1^-} f(x)$ for the pointwise limit $f$, the second computes $\lim_n f_n(1) = f(1)$, and their disagreement is the discontinuity of $f$ at 1.

> **Solution 11.14**
>
> (a) $\big\lvert \frac{\cos(jx)}{j^2} \big\rvert \le \frac{1}{j^2} = M_j$ and $\sum \frac1{j^2}$ converges (Theorem 6.6), so the M-test gives uniform convergence on $\mathbb{R}$. As in Worked example 11.11 the error after $n$ terms is at most $\sum_{j > n} \frac{1}{j^2} < \frac1n$, so $n = 100$ works.
>
> (b) For $x \ge a$, $0 < e^{-jx} \le e^{-ja} = (e^{-a})^j = M_j$, a geometric series with ratio $e^{-a} < 1$, so the M-test applies. For $a = 1$ the bound is $\sum_{j > n} e^{-j} = \frac{e^{-(n+1)}}{1 - e^{-1}} = \frac{e^{-n}}{e - 1}$. For $n = 6$: $\frac{e^{-6}}{e - 1} \approx 0.001443$, too big; for $n = 7$: $\frac{e^{-7}}{e - 1} \approx 0.000531 < 10^{-3}$. So $n = 7$. (The bound is the exact error at $x = 1$, so it cannot be improved.)
>
> (c) For each $x > 0$ the series is geometric with ratio $e^{-x} \in (0, 1)$, so it converges pointwise to $\frac{e^{-x}}{1 - e^{-x}}$, and the error after $n$ terms is $\frac{e^{-(n+1)x}}{1 - e^{-x}}$. At $x_n = \frac{1}{n+1}$ the numerator is $e^{-1}$, and $1 - e^{-x_n} \le x_n$ (because $e^{-u} \ge 1 - u$, which follows from $e^u \ge 1 + u$). So the error at $x_n$ is at least $\frac{e^{-1}}{x_n} = \frac{n+1}{e} \to \infty$. By Theorem 11.6 the convergence is not uniform on $(0, \infty)$.

> **Solution 11.15**
>
> (a) Fix $x \in (0, 1]$ and write $b_j = \frac{x^j}{j} \ge 0$. Then $b_{j+1} = \frac{x^{j+1}}{j+1} \le \frac{x^j}{j+1} < \frac{x^j}{j} = b_j$ (using $x \le 1$), and $b_j \le \frac1j \to 0$. Our series is $-\sum (-1)^j b_j$, so by Theorems 6.11 and 6.13 (changing the overall sign changes nothing) it converges, and its sum $f(x)$ satisfies $\lvert f(x) - s_n(x) \rvert \le b_{n+1} = \frac{x^{n+1}}{n+1} \le \frac{1}{n+1}$. At $x = 0$ every term is 0 and the error is 0. So $\sup_{[0,1]} \lvert f - s_n \rvert \le \frac{1}{n+1} \to 0$: uniform convergence by Theorem 11.4. For error below $0.01$ it suffices that $n + 1 > 100$, that is, $n \ge 100$.
>
> (b) Any numbers $M_j$ satisfying hypothesis a) must have $M_j \ge \big\lvert \frac{(-1)^{j+1} 1^j}{j} \big\rvert = \frac1j$ (take $x = 1$). By the comparison test, $\sum M_j \ge \sum \frac1j$ diverges, so hypothesis b) fails for every admissible choice. The M-test cannot apply; at $x = 1$ the series does not even converge absolutely.

> **Solution 11.16**
>
> For $\lvert x \rvert \le 1$, $\big\lvert \frac{x^j}{j!} \big\rvert \le \frac{1}{j!} = M_j$, so by the M-test bound $\lvert e^x - p_n(x) \rvert \le \sum_{j = n+1}^\infty \frac{1}{j!}$ for every $x \in [-1, 1]$. To estimate this tail, note that $(n + 1 + i)! = (n+1)! \cdot (n+2)(n+3)\cdots(n+1+i) \ge (n+1)!\,(n+2)^i$, so
>
> $\displaystyle \sum_{j=n+1}^\infty \frac{1}{j!} \le \frac{1}{(n+1)!} \sum_{i=0}^\infty \frac{1}{(n+2)^i} = \frac{1}{(n+1)!} \cdot \frac{n+2}{n+1} .$
>
> For $n = 9$: $\frac{1}{10!} \cdot \frac{11}{10} = \frac{1.1}{3628800} \approx 3.031 \times 10^{-7} < 10^{-6}$. So $p_9$ works on all of $[-1, 1]$.
>
> For $n = 8$, look at $x = 1$, where every term of the tail is positive: $e - p_8(1) = \sum_{j \ge 9} \frac{1}{j!} > \frac{1}{9!} = \frac{1}{362880} \approx 2.756 \times 10^{-6} > 10^{-6}$. (The exact value is $e - p_8(1) \approx 3.059 \times 10^{-6}$.) So $n = 8$ fails; and since $e - p_n(1)$ only grows as $n$ decreases (more positive terms are left in the tail), every $n \le 8$ fails too. The smallest degree is $n = 9$.

> **Solution 11.17**
>
> (a) If $x \le y$ then $f_n(x) \le f_n(y)$ for every $n$; letting $n \to \infty$ and using that limits preserve non-strict inequalities (Theorem 4.11), $f(x) \le f(y)$.
>
> (b) Let $\varepsilon > 0$. By Theorem 8.10, $f$ is uniformly continuous on $[0, 1]$, so there is $\delta > 0$ with $\lvert f(x) - f(y) \rvert < \varepsilon/2$ whenever $\lvert x - y \rvert < \delta$. Choose $k \in \mathbb{N}$ with $\frac1k < \delta$ and put $t_i = \frac ik$ for $i = 0, 1, \ldots, k$. At each of these finitely many points $f_n(t_i) \to f(t_i)$, so there is $M$ with $\lvert f_n(t_i) - f(t_i) \rvert < \varepsilon/2$ for all $n \ge M$ and all $i$ (take the maximum of $k + 1$ indices, as in Exercise 11.1(b)(iv)).
>
> Now let $n \ge M$ and $x \in [0, 1]$; choose $i$ with $t_{i-1} \le x \le t_i$. Since $f_n$ and $f$ increase and $t_i - t_{i-1} < \delta$:
>
> $\displaystyle f_n(x) \le f_n(t_i) < f(t_i) + \frac\varepsilon2 \le f(x) + \big(f(t_i) - f(t_{i-1})\big) + \frac\varepsilon2 < f(x) + \varepsilon,$
>
> where we used $f(x) \ge f(t_{i-1})$. Similarly
>
> $\displaystyle f_n(x) \ge f_n(t_{i-1}) > f(t_{i-1}) - \frac\varepsilon2 \ge f(x) - \big(f(t_i) - f(t_{i-1})\big) - \frac\varepsilon2 > f(x) - \varepsilon,$
>
> using $f(x) \le f(t_i)$. So $\lvert f_n(x) - f(x) \rvert < \varepsilon$ for all $n \ge M$ and all $x \in [0, 1]$, with $M$ independent of $x$.
>
> (c) The functions $x^n$ are increasing on $[0, 1]$ and converge pointwise, but their limit is not continuous, so the hypothesis of (b) fails and there is no contradiction. The tents, whose limit 0 is continuous, are not increasing. Both hypotheses are needed.

## 11.9 Summary

A sequence of functions $f_n : S \to \mathbb{R}$ can converge to a function $f$ in more than one sense. Power series show why we care: a power series with radius of convergence $\rho$ (found with the root test, $\rho = 1/\lim \lvert a_m \rvert^{1/m}$) defines a function on $(x_0 - \rho, x_0 + \rho)$ that is the limit of its polynomial partial sums, and we want to know whether the limit inherits continuity, derivatives and integrals from the polynomials.

Pointwise convergence asks only that $f_n(x) \to f(x)$ at each point separately, so the index needed may depend on $x$. It is too weak: $x^n$ converges pointwise to a discontinuous function, $x^{n+1}/(n+1)$ has derivatives converging pointwise to the wrong function, and tents of area 1 converge pointwise to 0. Each failure is an illegal interchange of two limits, as in $\lim_n \lim_k \frac{n}{n+k} = 0 \ne 1 = \lim_k \lim_n \frac{n}{n+k}$.

Uniform convergence demands one index for all points: eventually the whole graph of $f_n$ lies in the $\varepsilon$-tube around $f$. Equivalently, the largest gap $d_n = \sup_S \lvert f_n - f \rvert$ tends to 0. To prove it, compute or bound $d_n$. To disprove it, negate: find $\varepsilon_0$ and, for each $M$, an $n \ge M$ and a point where the gap is at least $\varepsilon_0$; in practice, follow the worst point as $n$ grows. Whether convergence is uniform depends on the set: $x^n$ converges uniformly on $[0, b]$ for $b < 1$ but not on $[0, 1]$. For series, the Weierstrass M-test gives uniform (and absolute) convergence whenever $\lvert f_j \rvert \le M_j$ on all of $S$ with $\sum M_j < \infty$, together with the $x$-independent error bound $\sum_{j > n} M_j$.

- Power series: $\sum a_m (x - x_0)^m$; if $R = \lim \lvert a_m \rvert^{1/m}$ exists, $\rho = 1/R$ ($\infty$ if $R = 0$); absolute convergence for $\lvert x - x_0 \rvert < \rho$, divergence for $\lvert x - x_0 \rvert > \rho$, endpoints by hand.
- Pointwise: $\forall x\ \forall \varepsilon\ \exists M\ \forall n \ge M:\ \lvert f_n(x) - f(x) \rvert < \varepsilon$; $M$ may depend on $x$.
- Uniform: $\forall \varepsilon\ \exists M\ \forall n \ge M\ \forall x:\ \lvert f_n(x) - f(x) \rvert < \varepsilon$; equivalently $d_n = \sup_S \lvert f_n - f \rvert \to 0$. Uniform implies pointwise, not conversely.
- Not uniform: $\exists \varepsilon_0\ \forall M\ \exists n \ge M\ \exists x:\ \lvert f_n(x) - f(x) \rvert \ge \varepsilon_0$; sufficient: points $x_n$ with $\lvert f_n(x_n) - f(x_n) \rvert \not\to 0$.
- Key examples: $x^n$ ($d_n = b^n$ on $[0, b]$; $d_n = 1$ on $[0, 1]$); tents ($d_n = 2n$, integral 1); $\frac{x}{1 + nx^2}$ ($d_n = \frac{1}{2\sqrt n}$); geometric partial sums ($d_n = \frac{c^{n+1}}{1-c}$ on $[-c, c]$, unbounded gap on $(-1, 1)$).
- Pointwise convergence does not preserve continuity, derivatives or integrals; uniform convergence does (Chapter 12).
- M-test: $\lvert f_j \rvert \le M_j$ on $S$, $\sum M_j < \infty$ $\Rightarrow$ $\sum f_j$ converges absolutely and uniformly, with $\sup_S \lvert f - s_n \rvert \le \sum_{j > n} M_j$. Sufficient, not necessary.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 23, "Pointwise and Uniform Convergence of Sequences of Functions" (lecture notes and video transcript): Remark 1, Definition 2 (Definition 11.1), Theorem 3, Definition 4 and the root-test proof (Theorem 11.1), the partial sums of a power series, Example 5 (the geometric series), Question 6 (the three questions of Section 11.2), Definition 7 (Definition 11.2), Examples 1 to 3 ($x^n$, geometric partial sums, tents; Theorem 11.2 and Worked example 11.3), Definition 8 (Definition 11.3), Theorem 9 and its proof (Theorem 11.3). From the transcript: the Fourier-series motivation and the remark about interchanging sums and integrals, the exponential function defined by its power series, the negation of pointwise convergence, the "eventually zero" argument for the tents, the remark on the position of the quantifier, and the $\varepsilon$-tube picture.
- Lecture 24, "Uniform Convergence, the Weierstrass M-Test, and Interchanging Limits" (lecture notes and video transcript): Theorem 1 and its proof (Theorem 11.5), Negation 2 (Negation 11.1), Theorem 3 and its proof (Theorem 11.7), Remark 4 and Example 5 (the double limit $n/(n+k)$), Questions 6 and 7 (Section 11.6). From the transcript: the comparison with uniform continuity, the choice $\varepsilon_0 = \frac14$ with $x = (\frac14)^{1/M}$, the tube picture for $x^n$ and the tents, the proof that the tents do not converge uniformly (Worked example 11.7), the discussion of question 1 as an interchange of limits, the three counterexamples under pointwise convergence ($x^n$, $x^n/n$, tents with area 1), the series of sines bounded by $2^{-j}$ and the link to Weierstrass's example of Lecture 18.

Supplementary: Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 6.1 "Pointwise and uniform convergence": Proposition 6.1.5 (the dependence of $N$ on $x$), Examples 6.1.2 to 6.1.4 and 6.1.8 ($x^{2n}$, the geometric series, $\sin(nx)$), Definition 6.1.9 and Proposition 6.1.10 (uniform norm; Theorem 11.4), Example 6.1.11 (Exercise 11.9(b)), Proposition 6.1.13 (Theorem 11.8), Exercises 6.1.2, 6.1.3, 6.1.5, 6.1.6, 6.1.7, 6.1.12, 6.1.13 (adapted as Exercises 11.6, 11.10, 11.8, 11.9, 11.11) and Exercise 6.1.14 (Worked example 11.9).

Author-supplied (beyond the course): the calculator, stadium and tube-game framings; Worked examples 11.1, 11.2, 11.4 to 11.6 and 11.8 to 11.11 and all numbers in worked examples and tables; the formula $M(x, \varepsilon)$ and the interactive figures; the sequential test (Theorem 11.6) as a stated theorem; the version $x^{n+1}/(n+1)$ of the derivative counterexample and the remark that its functions converge uniformly; the difference-quotient form of that interchange; the FTC check of the tent area; the remarks on the limits of the M-test and the warning box; the numerical-library remark; Exercises 11.1 to 11.5, 11.7, 11.12 to 11.17; all solutions.
