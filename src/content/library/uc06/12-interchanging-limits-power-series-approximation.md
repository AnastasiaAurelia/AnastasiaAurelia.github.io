## 12.1 Can a limit be moved past a limit?

Chapter 11 ended with three questions and three bad answers. A sequence of continuous functions can converge to a discontinuous one ($x^n$ on $[0, 1]$). The derivatives of a convergent sequence can converge to something that is not the derivative of the limit ($x^{n+1}/(n+1)$, whose derivatives $x^n$ jump at $x = 1$). And the integrals of a sequence can converge to the wrong number (the tents of area 1 that converge to the zero function). Each failure is an interchange of two limits that changes the answer, like the double sequence $n/(n + k)$, whose two iterated limits are $0$ and $1$.

Those examples are not curiosities. Almost every function you have used in calculus beyond polynomials and quotients of polynomials is, in this course, *defined* as a limit. The exponential function is the sum of the series $\sum x^j/j!$ (Chapter 11). The functions that physicists and engineers build from sines and cosines are sums of Fourier series (Chapter 10 met their coefficients). Integrals are limits of Riemann sums. If we could never move a limit past a derivative or an integral, we could not differentiate $e^x$ from its definition, could not integrate a series one term at a time, and could not trust any approximation of a function by simpler ones.

Lecture 25 of 18.100A answers the three questions. The answer to each is yes, provided the convergence is *uniform*; for derivatives the uniform convergence must hold for the derivatives themselves. The lecture then cashes in: power series converge uniformly on every closed interval strictly inside their radius of convergence, so they may be differentiated and integrated term by term, and every power series is infinitely differentiable. Finally comes the last theorem of the course, also due to Weierstrass: every continuous function on a closed bounded interval is a uniform limit of polynomials.

Here is an image to carry through the chapter. Think of the functions $f_n$ as a crowd of walkers, one for each point $x$, each walking towards a destination $f(x)$. Pointwise convergence says each walker arrives eventually, but some may take far longer than others, and there may be no time at which everyone is close. Uniform convergence says the whole crowd travels together, like passengers on one bus: after time $M$, *every* walker is within $\varepsilon$ of the destination. Properties that involve several points at once (continuity compares $f(x)$ with $f(c)$; an integral adds up all the values) survive the journey when the crowd travels together, because no walker can lag behind and spoil the comparison. The image breaks down for derivatives: a crowd can travel together while every walker jitters violently, and that is why derivatives need a separate hypothesis (Section 12.4).

## 12.2 Uniform limits of continuous functions are continuous

### What has to be proved

Let $f_n : S \to \mathbb{R}$ be continuous and suppose $f_n \to f$. To show that $f$ is continuous at a point $c \in S$ we must make $\lvert f(x) - f(c) \rvert$ small whenever $x$ is close to $c$. We know nothing about $f$ directly. What we know is that each $f_n$ is continuous, so $\lvert f_n(x) - f_n(c) \rvert$ is small for $x$ close to $c$, and that $f_n$ is close to $f$. The idea is to travel from $f(x)$ to $f(c)$ through one well-chosen approximating function $f_M$:

$$
f(x) \;\longrightarrow\; f_M(x) \;\longrightarrow\; f_M(c) \;\longrightarrow\; f(c) .
$$

The first and last steps are small because $f_M$ is close to $f$; the middle step is small because $f_M$ is continuous. If each step costs at most $\varepsilon/3$, the whole trip costs less than $\varepsilon$. The lecture, like most analysis courses, calls this an "$\varepsilon$ over 3 argument".

Look at where the step $f(x) \to f_M(x)$ happens: at the point $x$, which we do not know in advance; it is any point near $c$. So we need $f_M$ to be within $\varepsilon/3$ of $f$ at *every* point near $c$, with *one* index $M$. Pointwise convergence gives an index that depends on the point; uniform convergence gives one index for all points. That is the whole difference.

> **Theorem 12.1 (Lecture 25, Theorem 2)**
>
> Let $f_n : S \to \mathbb{R}$ be continuous for every $n$, let $f : S \to \mathbb{R}$, and suppose $f_n \to f$ uniformly on $S$. Then $f$ is continuous on $S$.

**Proof.** Let $c \in S$ and $\varepsilon > 0$. Since $f_n \to f$ uniformly, there is $M \in \mathbb{N}$ such that for all $n \ge M$ and all $y \in S$,

$$
\lvert f_n(y) - f(y) \rvert < \frac{\varepsilon}{3} .
$$

We only need one index: take $n = M$. The function $f_M$ is continuous at $c$, so there is $\delta > 0$ such that for all $x \in S$ with $\lvert x - c \rvert < \delta$,

$$
\lvert f_M(x) - f_M(c) \rvert < \frac{\varepsilon}{3} .
$$

Now let $x \in S$ with $\lvert x - c \rvert < \delta$. Add and subtract $f_M(x)$ and $f_M(c)$, and use the triangle inequality:

$$
\begin{aligned}
\lvert f(x) - f(c) \rvert &= \big\lvert \big(f(x) - f_M(x)\big) + \big(f_M(x) - f_M(c)\big) + \big(f_M(c) - f(c)\big) \big\rvert \\
&\le \lvert f(x) - f_M(x) \rvert + \lvert f_M(x) - f_M(c) \rvert + \lvert f_M(c) - f(c) \rvert \\
&< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon .
\end{aligned}
$$

The first and third terms are less than $\varepsilon/3$ by the choice of $M$ (with $y = x$ and $y = c$), and the middle term by the choice of $\delta$. So $f$ is continuous at $c$, and $c \in S$ was arbitrary. $\blacksquare$

(The printed notes write the first term as $\lvert f(x) + f_M(x) \rvert$; the sign should be a minus, as in the video and in Lebl's Theorem 6.2.2.)

Three remarks on the proof.

- The point $x$ enters only after $M$ was chosen. With merely pointwise convergence the index guaranteeing $\lvert f_n(x) - f(x) \rvert < \varepsilon/3$ would depend on $x$, and we would need it for infinitely many $x$ at once. For $x^n$ near $x = 1$, Chapter 11 computed that this index grows without bound.
- In the language of interchanged limits from Section 11.6, the theorem says that $\lim_{x \to c} \lim_{n \to \infty} f_n(x) = \lim_{n \to \infty} \lim_{x \to c} f_n(x)$ when the convergence is uniform: both sides equal $f(c)$.
- The proof is local. If $f_n \to f$ uniformly on each set of a family that covers $S$, and each point of $S$ sits inside one of those sets together with an interval around it, the same argument gives continuity at every point. Section 12.5 uses exactly this to show that a power series is continuous on its whole open interval of convergence, even though it may fail to converge uniformly there.

<!-- visual:f12-1 -->

Figure f12-1 shows the three steps. The target $f$ is drawn together with one approximating function $f_M$ that stays inside a band of half-width $\varepsilon/3$ around $f$. The three short vertical segments are the three terms of the triangle inequality: the gap at $x$, the change of $f_M$ between $c$ and $x$, and the gap at $c$.

### A computation that follows the proof

The proof is constructive: it tells us how to produce $\delta$ from $\varepsilon$. Doing this once with real numbers makes the role of each third concrete.

> **Worked example 12.1: an explicit $\delta$ from the $\varepsilon/3$ argument**
>
> Let $f(x) = \displaystyle\sum_{j=1}^{\infty} \frac{\sin(jx)}{j^2}$ on $\mathbb{R}$, with partial sums $f_n(x) = \sum_{j=1}^{n} \sin(jx)/j^2$. Since $\lvert \sin(jx)/j^2 \rvert \le 1/j^2$ and $\sum 1/j^2$ converges, the M-test (Theorem 11.7) gives uniform convergence on $\mathbb{R}$, and Theorem 12.1 says $f$ is continuous. Let us find a $\delta$ that works for $\varepsilon = 0.1$ at an arbitrary point $c$.
>
> Step 1 (choose $M$). The M-test tail bound and the telescoping estimate of Worked example 11.11 give $\lvert f(y) - f_n(y) \rvert \le \sum_{j > n} 1/j^2 < 1/n$ for every $y$. We need this below $\varepsilon/3 = 1/30$, so $M = 30$ works. (The true tail is $\sum_{j > 30} 1/j^2 \approx 0.03278$, just under $1/30 \approx 0.03333$.)
>
> Step 2 (choose $\delta$ for $f_{30}$). The derivative of $f_{30}$ is $\sum_{j=1}^{30} \cos(jx)/j$, which is at most $H_{30} = \sum_{j=1}^{30} 1/j \approx 3.99499$ in absolute value. By Theorem 9.19, $\lvert f_{30}(x) - f_{30}(c) \rvert \le H_{30}\lvert x - c \rvert$. This is below $1/30$ when $\lvert x - c \rvert < \delta = \dfrac{1/30}{H_{30}} \approx 0.008344$.
>
> Step 3 (conclude). For $\lvert x - c \rvert < 0.008344$, the three terms are each below $1/30$, so $\lvert f(x) - f(c) \rvert < 0.1$, at every $c \in \mathbb{R}$ at once.

The $\delta$ found here does not depend on $c$, because both the uniform bound and the Lipschitz bound are global. This is a special feature of the example. In general the proof of Theorem 12.1 produces a $\delta$ that depends on $c$, because the $\delta$ of $f_M$ may depend on $c$. Exercise 12.6 shows that if every $f_n$ is uniformly continuous, then so is the uniform limit.

### How the theorem is used in practice

Theorem 12.1 is used in two directions.

*Forwards:* to prove that a function defined by a limit is continuous, show that the convergence is uniform. The lecture does this for Weierstrass's function $\sum_j \cos(160^j x)/4^j$ of Chapter 9: its partial sums are continuous, the M-test with $M_j = 4^{-j}$ gives uniform convergence, so the sum is continuous, a fact Lecture 18 had to prove by hand.

*Backwards:* if continuous functions converge pointwise to a *discontinuous* limit, the convergence cannot be uniform. This is the fastest proof that $x^n$ does not converge uniformly on $[0, 1]$: the limit jumps at $x = 1$.

> **Warning: the converse of Theorem 12.1 is false**
>
> A continuous limit does not imply uniform convergence. The tents of Chapter 11 are continuous and converge pointwise to the continuous function $0$, yet their largest gap is $d_n = 2n$. Theorem 12.1 is a one-way street: uniform convergence is sufficient for continuity of the limit, not necessary.

## 12.3 Integrals of uniform limits

### The theorem

The second question asks whether $\int_a^b f_n \to \int_a^b f$. The idea is simpler than for continuity. The integral of a function that is everywhere smaller than $\eta$ in absolute value is at most $\eta$ times the length of the interval. If $f_n$ is uniformly within $\eta$ of $f$, then $\int f_n$ is within $\eta(b - a)$ of $\int f$.

In 18.100A the Riemann integral is defined for continuous functions (Chapter 10), so the theorem assumes the limit is continuous. Lebl proves a version for all Riemann integrable functions, in which integrability of the limit is part of the conclusion (Lebl, Theorem 6.2.4).

> **Theorem 12.2 (Lecture 25, Theorem 3)**
>
> Let $f_n : [a, b] \to \mathbb{R}$ be continuous for every $n$, let $f : [a, b] \to \mathbb{R}$, and suppose $f_n \to f$ uniformly on $[a, b]$. Then $\displaystyle \lim_{n \to \infty} \int_a^b f_n = \int_a^b f$.

Notice that $f$ is continuous by Theorem 12.1, so $\int_a^b f$ is defined.

**Proof.** Let $\varepsilon > 0$. Since $f_n \to f$ uniformly, there is $M \in \mathbb{N}$ such that for all $n \ge M$ and all $x \in [a, b]$,

$$
\lvert f_n(x) - f(x) \rvert < \frac{\varepsilon}{b - a} .
$$

Let $n \ge M$. By linearity of the integral (Theorem 10.6), then the triangle inequality and monotonicity for integrals (Theorem 10.9),

$$
\Big\lvert \int_a^b f_n - \int_a^b f \Big\rvert = \Big\lvert \int_a^b (f_n - f) \Big\rvert \le \int_a^b \lvert f_n - f \rvert \le \int_a^b \frac{\varepsilon}{b - a} = \varepsilon .
$$

The last integral is the integral of a constant, equal to the constant times the length $b - a$. So $\big\lvert \int_a^b f_n - \int_a^b f \big\rvert \le \varepsilon$ for all $n \ge M$. Since $\varepsilon$ was arbitrary (run the argument with $\varepsilon/2$ to get a strict inequality if you prefer), $\int_a^b f_n \to \int_a^b f$. $\blacksquare$

The lecture's Remark 4 writes the conclusion as an interchange:

$$
\lim_{n \to \infty} \int_a^b f_n = \int_a^b \lim_{n \to \infty} f_n .
$$

The proof gives more than a limit. With $d_n = \sup_{[a, b]} \lvert f_n - f \rvert$, the largest gap of Chapter 11,

$$
\Big\lvert \int_a^b f_n - \int_a^b f \Big\rvert \le (b - a)\, d_n .
$$

This is a quantitative error bound: knowing how fast $d_n \to 0$ tells you how fast the integrals converge.

> **Worked example 12.2: a limit of integrals no one can compute**
>
> Find $\displaystyle \lim_{n \to \infty} \int_0^2 \frac{n x^2 + \cos(n x^3)}{n}\, dx$.
>
> For no single $n$ can we evaluate this integral by the FTC: $\cos(nx^3)$ has no antiderivative expressible by elementary functions. But we do not need to. Write $f_n(x) = x^2 + \frac{\cos(nx^3)}{n}$. Since $\lvert \cos \rvert \le 1$, for every $x \in [0, 2]$
>
> $\displaystyle \lvert f_n(x) - x^2 \rvert = \frac{\lvert \cos(nx^3) \rvert}{n} \le \frac1n ,$
>
> so $d_n \le \frac1n \to 0$ and $f_n \to x^2$ uniformly on $[0, 2]$. Each $f_n$ is continuous. By Theorem 12.2,
>
> $\displaystyle \lim_{n \to \infty} \int_0^2 f_n = \int_0^2 x^2\, dx = \frac{8}{3} \approx 2.66667 .$
>
> Numerical check. The error bound says $\big\lvert \int_0^2 f_n - \frac83 \big\rvert \le \frac{2}{n}$. Numerical integration gives $\int_0^2 f_{10} \approx 2.70173$ (error $0.0351$, bound $0.2$) and $\int_0^2 f_{100} \approx 2.66834$ (error $0.0017$, bound $0.02$).

### Integrating a series term by term

A series of functions converges uniformly when its partial sums do (Definition 11.4). Partial sums are finite sums, and a finite sum can always be integrated term by term (linearity). Theorem 12.2 then passes this to the infinite sum.

> **Corollary 12.3 (term-by-term integration)**
>
> Let $g_j : [a, b] \to \mathbb{R}$ be continuous and suppose $\sum_{j=1}^{\infty} g_j$ converges uniformly on $[a, b]$. Then $\sum_{j=1}^{\infty} \int_a^b g_j$ converges and $\displaystyle \int_a^b \sum_{j=1}^{\infty} g_j = \sum_{j=1}^{\infty} \int_a^b g_j$.

**Proof.** Let $s_n = \sum_{j=1}^{n} g_j$ and $f = \sum_{j=1}^\infty g_j$, so $s_n \to f$ uniformly. Each $s_n$ is continuous, and by linearity $\int_a^b s_n = \sum_{j=1}^{n} \int_a^b g_j$. By Theorem 12.2 the left side converges to $\int_a^b f$. Hence the partial sums of the number series $\sum_j \int_a^b g_j$ converge to $\int_a^b f$, which is what the formula says. $\blacksquare$

In particular, the M-test (Theorem 11.7) is often all one needs: if $\lvert g_j \rvert \le M_j$ on $[a, b]$ with $\sum M_j < \infty$, the series may be integrated term by term.

> **Worked example 12.3: integrating a Fourier-type series**
>
> Let $f(x) = \displaystyle\sum_{j=1}^{\infty} \frac{\cos(jx)}{j^2}$. By the M-test with $M_j = 1/j^2$ the series converges uniformly on $\mathbb{R}$, and each term is continuous. By Corollary 12.3,
>
> $\displaystyle \int_0^{\pi/2} f(x)\,dx = \sum_{j=1}^{\infty} \frac{1}{j^2}\int_0^{\pi/2} \cos(jx)\,dx = \sum_{j=1}^{\infty} \frac{\sin(j\pi/2)}{j^3} ,$
>
> because $\big(\sin(jx)/j\big)' = \cos(jx)$ and the FTC gives $\int_0^{\pi/2}\cos(jx)\,dx = \sin(j\pi/2)/j$. Now $\sin(j\pi/2)$ is $1, 0, -1, 0$ for $j = 1, 2, 3, 4$ and then repeats, so only odd $j$ survive, with alternating signs:
>
> $\displaystyle \int_0^{\pi/2} f = 1 - \frac{1}{3^3} + \frac{1}{5^3} - \frac{1}{7^3} + \cdots .$
>
> The first four terms give $1 - 0.037037 + 0.008 - 0.002915 \approx 0.968048$, and by the alternating series estimate (Theorem 6.13) the sum lies within $1/9^3 \approx 0.00137$ of this. Summing many more terms gives $0.968946$. *Beyond the course:* Fourier analysis shows that the exact value is $\pi^3/32 \approx 0.968946$.

### When uniform convergence is absent: estimate directly

Uniform convergence is sufficient for moving a limit through an integral, not necessary. Two problems from the course's final assignment show what to do when the theorem does not apply. The first is a limit that the theorem cannot reach directly.

> **Worked example 12.4: the limit of $\int_0^1 x^n \sin x\, dx$ (Final Assignment, Problem 6(b))**
>
> Let $h_n(x) = x^n \sin x$ on $[0, 1]$. For $0 \le x < 1$, $h_n(x) \to 0$, but $h_n(1) = \sin 1 \approx 0.84147$ for every $n$. So the pointwise limit on $[0, 1]$ is the function that is $0$ on $[0, 1)$ and $\sin 1$ at $x = 1$, which is discontinuous, so by Theorem 12.1 the convergence is not uniform. Directly: $\sin$ is non-negative and increasing on $[0, 1]$ (calculus), so $h_n$ is increasing and the largest gap to the limit on $[0, 1)$ is $\sup_{[0, 1)} \lvert h_n - 0 \rvert = h_n(1) = \sin 1$ (the supremum is approached as $x \to 1^-$), which does not tend to 0. Theorem 12.2 does not apply, because it needs a uniform limit.
>
> A direct estimate works anyway. Since $0 \le \sin x \le 1$ on $[0, 1]$, monotonicity of the integral gives
>
> $\displaystyle 0 \le \int_0^1 x^n \sin x\,dx \le \int_0^1 x^n\,dx = \frac{1}{n + 1} ,$
>
> and the squeeze theorem gives $\lim_{n\to\infty} \int_0^1 x^n \sin x\,dx = 0$.
>
> Numerical check: $\int_0^1 x^{10}\sin x\,dx \approx 0.07194 \le \frac{1}{11} \approx 0.09091$, and $\int_0^1 x^{100}\sin x\,dx \approx 0.008278 \le \frac{1}{101} \approx 0.009901$. A sharper bound uses $\sin x \le \sin 1$: the integral is at most $\frac{\sin 1}{n+1}$, which is $0.07650$ for $n = 10$.

Why did it work, when the convergence was not uniform? Because the functions were *bounded* by one constant and the region where they are not small shrinks. The tents of Chapter 11 fail precisely because their heights $2n$ grow without bound. Exercise 12.2(b) turns the idea into a general method: split the interval into a part where the convergence is uniform and a short part where the functions are merely bounded.

The second problem has no pointwise limit at all, so no interchange theorem can apply. It is a version of the Riemann–Lebesgue lemma (Lemma 10.14), without the periodicity hypothesis.

> **Theorem 12.4 (Final Assignment, Problem 6(c))**
>
> If $f : [-\pi, \pi] \to \mathbb{R}$ is continuously differentiable, then $\displaystyle \lim_{n\to\infty} \int_{-\pi}^{\pi} \sin(nx) f(x)\,dx = 0$.

**Proof.** The assignment's hint is $\sin(nx) = \big(-\frac1n\cos(nx)\big)'$. Integrate by parts (Theorem 10.13), moving the derivative onto $f$:

$$
\int_{-\pi}^{\pi} \sin(nx) f(x)\,dx = \Big[-\frac{\cos(nx)}{n} f(x)\Big]_{-\pi}^{\pi} + \frac1n \int_{-\pi}^{\pi} \cos(nx) f'(x)\,dx .
$$

Since $\cos(n\pi) = \cos(-n\pi) = (-1)^n$, the boundary term is $-\frac{(-1)^n}{n}\big(f(\pi) - f(-\pi)\big)$, whose absolute value is at most $\frac{\lvert f(\pi) \rvert + \lvert f(-\pi) \rvert}{n}$. With $K = \int_{-\pi}^{\pi} \lvert f' \rvert$ (a fixed number, since $f'$ is continuous) and $\lvert \cos \rvert \le 1$, the triangle inequality for integrals gives

$$
\Big\lvert \int_{-\pi}^{\pi} \sin(nx) f(x)\,dx \Big\rvert \le \frac{\lvert f(\pi) \rvert + \lvert f(-\pi) \rvert + K}{n} \longrightarrow 0 . \qquad \blacksquare
$$

Compared with Lemma 10.14, the boundary term no longer vanishes, but it is divided by $n$, which is enough. For $f(x) = x$ the integral is exactly $\int_{-\pi}^{\pi} x\sin(nx)\,dx = \frac{2\pi(-1)^{n+1}}{n}$ (integrate by parts once more), and the bound of the proof is $\frac{\pi + \pi + 2\pi}{n} = \frac{4\pi}{n}$: the integral tends to 0 at the rate the proof predicts, up to a factor 2.

The mechanism is cancellation, not convergence. The functions $\sin(nx) f(x)$ do not converge at any point where $f(x) \ne 0$ and $x$ is not a multiple of $\pi$; their integrals tend to 0 because positive and negative lobes nearly cancel (Figure f10-5 of Chapter 10 shows this). Interchange theorems and direct estimates are complementary tools.

## 12.4 Derivatives of limits

### Uniform convergence is not enough

For derivatives, uniform convergence of the functions does not help. A function can be uniformly close to $0$ and still be steep everywhere: draw a tiny, very fast wiggle. Lebl's example is $\sin(nx)/n$. A more violent version makes the point even more clearly.

Let $f_n(x) = \dfrac{\sin(n^2 x)}{n}$ on $\mathbb{R}$. Then $\lvert f_n(x) \rvert \le \frac1n$, so $f_n \to 0$ uniformly, and the limit has derivative $0$. But $f_n'(x) = n\cos(n^2 x)$, so $f_n'(0) = n \to \infty$. The derivatives do not converge at all, even though the functions converge uniformly.

Worse, a uniform limit of differentiable functions need not be differentiable.

> **Worked example 12.5: smoothing the corner of $\lvert x \rvert$**
>
> Let $f_n(x) = \sqrt{x^2 + 1/n^2}$ on $[-1, 1]$. Each $f_n$ is differentiable, with $f_n'(x) = \dfrac{x}{\sqrt{x^2 + 1/n^2}}$ (chain rule), and $f_n'$ is continuous. The limit is $\lvert x \rvert = \sqrt{x^2}$, and the convergence is uniform. To see this, multiply and divide by the sum of the two square roots:
>
> $\displaystyle 0 \le f_n(x) - \lvert x \rvert = \frac{(x^2 + 1/n^2) - x^2}{\sqrt{x^2 + 1/n^2} + \lvert x \rvert} = \frac{1/n^2}{\sqrt{x^2 + 1/n^2} + \lvert x \rvert} \le \frac{1/n^2}{1/n} = \frac1n ,$
>
> because the denominator is at least $\sqrt{1/n^2} = 1/n$. Equality holds at $x = 0$, so $d_n = \frac1n$ exactly.
>
> The limit $\lvert x \rvert$ is not differentiable at $0$ (Chapter 9). What do the derivatives do? For $x > 0$, $f_n'(x) = \dfrac{1}{\sqrt{1 + 1/(n^2 x^2)}} \to 1$; for $x < 0$ the limit is $-1$; and $f_n'(0) = 0$ for all $n$. So the derivatives converge pointwise to the *discontinuous* function $\operatorname{sgn} x$ (equal to $1$, $0$, $-1$ for $x$ positive, zero, negative). By Theorem 12.1 run backwards, the derivatives do not converge uniformly. For example, $f_{10}'(0.1) = \frac{0.1}{\sqrt{0.02}} \approx 0.7071$, still far from $1$.

<!-- visual:f12-2 -->

Figure f12-2 shows both halves of the story. On the left, the smooth curves $\sqrt{x^2 + 1/n^2}$ press down onto the corner of $\lvert x \rvert$, never more than $\frac1n$ above it. On the right, their derivatives steepen into a jump at $0$; no curve stays within a thin band around the step function.

### The theorem: uniform convergence of the derivatives

The examples point to the right hypothesis: control the derivatives themselves. The proof will not touch difference quotients at all. It converts the derivative question into an integral question by the Fundamental Theorem of Calculus, then uses Theorem 12.2.

> **Theorem 12.5 (Lecture 25, Theorem 5)**
>
> Let $f_n : [a, b] \to \mathbb{R}$ be continuously differentiable for every $n$, and let $f, g : [a, b] \to \mathbb{R}$. Suppose
>
> - $f_n \to f$ pointwise on $[a, b]$, and
> - $f_n' \to g$ uniformly on $[a, b]$.
>
> Then $f$ is continuously differentiable on $[a, b]$ and $f' = g$.

**Proof.** Each $f_n'$ is continuous, so by Theorem 12.1 the uniform limit $g$ is continuous, and its integrals exist. Fix $x \in [a, b]$. By FTC part 1 (Theorem 10.12) applied to $f_n$ on $[a, x]$,

$$
f_n(x) - f_n(a) = \int_a^x f_n' .
$$

(For $x = a$ both sides are 0.) Let $n \to \infty$ on both sides. On the left, pointwise convergence at the two points $x$ and $a$ gives $f(x) - f(a)$. On the right, $f_n' \to g$ uniformly on $[a, b]$, hence uniformly on the smaller interval $[a, x]$ (Exercise 11.10(a)), so Theorem 12.2 gives $\int_a^x g$. Therefore

$$
f(x) - f(a) = \lim_{n\to\infty}\big(f_n(x) - f_n(a)\big) = \lim_{n\to\infty} \int_a^x f_n' = \int_a^x g ,
\qquad\text{that is,}\qquad
f(x) = f(a) + \int_a^x g .
$$

Since $g$ is continuous, FTC part 2 says $x \mapsto \int_a^x g$ is differentiable with derivative $g$. Adding the constant $f(a)$ does not change the derivative. Hence $f$ is differentiable on $[a, b]$ with $f' = g$, which is continuous. $\blacksquare$

The theorem says, in the interchange language, that

$$
\frac{d}{dx}\lim_{n\to\infty} f_n = \lim_{n\to\infty}\frac{d}{dx} f_n
$$

whenever the derivatives converge uniformly and the functions converge at all.

Some remarks on the hypotheses.

- *Pointwise convergence of $f_n$ can be weakened.* The proof used convergence only at $a$ and at $x$. Lebl's Theorem 6.2.10 assumes convergence at a single point $c$ and *proves* that $f_n$ then converges uniformly on the bounded interval. Exercise 12.8 asks for this proof. On an unbounded interval the uniform conclusion can fail: $f_n(x) = x/n$ on $\mathbb{R}$ has $f_n' = 1/n \to 0$ uniformly, but $f_n \to 0$ only pointwise.
- *Some convergence of $f_n$ is needed.* With $f_n(x) = n$, the derivatives $f_n' = 0$ converge uniformly, but the functions converge nowhere.
- *Continuity of $f_n'$* is what lets the FTC be used. Lebl remarks that the theorem remains true for merely differentiable $f_n$, with a harder proof (supplementary).
- The examples above show which hypothesis was violated. For $\sin(n^2 x)/n$ the derivatives do not converge; for $\sqrt{x^2 + 1/n^2}$ and for Chapter 11's $x^{n+1}/(n+1)$ the derivatives converge, but only pointwise.

### Series of functions

For a series, apply Theorem 12.5 to the partial sums. The derivative of a finite sum is the sum of the derivatives.

> **Corollary 12.6 (term-by-term differentiation)**
>
> Let $g_j : [a, b] \to \mathbb{R}$ be continuously differentiable. Suppose $\sum_j g_j(x)$ converges for every $x \in [a, b]$ and $\sum_j g_j'$ converges uniformly on $[a, b]$. Then $f = \sum_j g_j$ is continuously differentiable and $f' = \sum_j g_j'$ on $[a, b]$.

> **Worked example 12.6: a series whose derivative is a series**
>
> Let $f(x) = \displaystyle\sum_{j=1}^{\infty} \frac{\sin(jx)}{j^3}$ on $[-\pi, \pi]$. The terms $g_j(x) = \sin(jx)/j^3$ are continuously differentiable with $g_j'(x) = \cos(jx)/j^2$. The series $\sum g_j$ converges at every $x$ (M-test, $M_j = 1/j^3$), and $\sum g_j'$ converges uniformly by the M-test with $M_j = 1/j^2$. By Corollary 12.6,
>
> $\displaystyle f'(x) = \sum_{j=1}^{\infty} \frac{\cos(jx)}{j^2} \qquad\text{for all } x \in [-\pi, \pi] ,$
>
> and $f'$ is continuous. At $x = 0$: $f'(0) = \sum 1/j^2 = \pi^2/6 \approx 1.644934$ (the value of this sum is a classical fact, beyond the course). At $x = \pi$: $\cos(j\pi) = (-1)^j$, so $f'(\pi) = \sum (-1)^j/j^2 = -\pi^2/12 \approx -0.822467$.
>
> Contrast with Weierstrass's function $\sum \cos(160^j x)/4^j$. Its term-by-term derivatives are $-(160/4)^j \sin(160^j x) = -40^j\sin(160^j x)$, which are not even bounded, so Corollary 12.6 cannot be applied. Chapter 9 proved that the sum has no derivative anywhere.

One more time, the moral. Integration *smooths*, so it is gentle with limits: uniform convergence of the functions is enough. Differentiation *roughens*, magnifying small fast wiggles, so it needs uniform control of the derivatives themselves.

## 12.5 Power series converge uniformly inside the radius

### Back to the motivating example

Chapter 11 started from power series $\sum_{j=0}^\infty a_j (x - x_0)^j$ and asked whether their sums inherit the good properties of their partial sums, which are polynomials. Recall the setting of Theorem 11.1. If $R = \lim_{j\to\infty} \lvert a_j \rvert^{1/j}$ exists, the radius of convergence is $\rho = 1/R$ (with $\rho = \infty$ when $R = 0$); the series converges absolutely for $\lvert x - x_0 \rvert < \rho$ and diverges for $\lvert x - x_0 \rvert > \rho$. As in the lecture, we assume this limit exists; if it does not, replace it by $\limsup$ (Theorem 6.15) and every argument below goes through with the root test in its limsup form (Theorem 6.10).

The geometric series showed that a power series need not converge uniformly on its whole open interval of convergence: $\sum x^j$ does not converge uniformly on $(-1, 1)$ (Worked example 11.9). The trouble sits at the edge. Lecture 25 shows that this is the only trouble: once we stay a fixed distance away from the edge, convergence is uniform.

> **Theorem 12.7 (Lecture 25, Theorem 6)**
>
> Let $\sum_{j=0}^\infty a_j (x - x_0)^j$ be a power series with radius of convergence $\rho \in (0, \infty]$. Then for every $r$ with $0 < r < \rho$, the series converges uniformly on the closed interval $[x_0 - r, x_0 + r]$.

**Proof.** Let $0 < r < \rho$. For every $j \ge 0$ and every $x \in [x_0 - r, x_0 + r]$ we have $\lvert x - x_0 \rvert \le r$, so

$$
\big\lvert a_j (x - x_0)^j \big\rvert \le \lvert a_j \rvert\, r^j =: M_j .
$$

The bound $M_j$ does not depend on $x$, exactly as the M-test requires. It remains to show that $\sum_j M_j$ converges, and for that we use the root test (Theorem 6.9). For $j \ge 1$,

$$
M_j^{1/j} = \lvert a_j \rvert^{1/j}\, r \longrightarrow R\, r = \begin{cases} r/\rho & \text{if } \rho < \infty, \\ 0 & \text{if } \rho = \infty . \end{cases}
$$

In both cases the limit is less than 1, because $r < \rho$. By the root test, $\sum_j M_j$ converges. By the Weierstrass M-test (Theorem 11.7), the power series converges uniformly on $[x_0 - r, x_0 + r]$. $\blacksquare$

The lecture's picture: mark $x_0 - \rho$, $x_0$ and $x_0 + \rho$ on a line, and draw any closed interval centred at $x_0$ that stays *strictly* inside. On it, convergence is uniform. The proof also delivers a computable bound: after $n$ terms the error is at most $\sum_{j > n} \lvert a_j \rvert r^j$ at every point of the interval.

> **Worked example 12.7: how many terms are needed on a whole interval?**
>
> Take $\displaystyle\sum_{j=0}^{\infty} \frac{x^j}{3^j}$, a geometric series with ratio $x/3$. Here $\lvert a_j \rvert^{1/j} = \frac13$, so $\rho = 3$, and the sum is $\dfrac{1}{1 - x/3} = \dfrac{3}{3 - x}$ for $\lvert x \rvert < 3$.
>
> On $[-2, 2]$ (that is, $r = 2$) the proof gives $M_j = (2/3)^j$ and the uniform tail bound
>
> $\displaystyle \sup_{\lvert x \rvert \le 2} \Big\lvert \frac{3}{3 - x} - \sum_{j=0}^{n} \frac{x^j}{3^j} \Big\rvert \le \sum_{j=n+1}^\infty \Big(\frac23\Big)^j = \frac{(2/3)^{n+1}}{1 - 2/3} = 3\Big(\frac23\Big)^{n+1} .$
>
> For a guaranteed error below $10^{-3}$ everywhere on $[-2, 2]$ we need $(2/3)^{n+1} < \frac{1}{3000}$, that is, $n + 1 > \frac{\ln 3000}{\ln 1.5} \approx 19.75$. So $n = 19$ (twenty terms, $j = 0, \ldots, 19$) suffices: $3(2/3)^{20} \approx 0.000902$, whereas $n = 18$ gives the bound $3(2/3)^{19} \approx 0.00135$.
>
> The bound is attained. At $x = 2$ all terms are positive and the error is exactly the tail, $3(2/3)^{n+1}$. So twenty terms is the true minimum for this interval. On $[-2.9, 2.9]$ the bound is $30\,(29/30)^{n+1}$, and the same calculation needs $n + 1 > \frac{\ln 30000}{\ln(30/29)} \approx 304.1$, that is, 305 terms; as $r \to 3$ the number of terms needed grows without bound, matching the failure of uniform convergence on $(-3, 3)$.

### The sum is continuous on the whole open interval

Theorem 12.7 never gives uniform convergence on the open interval $(x_0 - \rho, x_0 + \rho)$. Nevertheless the sum is continuous at every point of it, because continuity is a local property (the third remark after Theorem 12.1).

> **Corollary 12.8**
>
> If $\sum a_j (x - x_0)^j$ has radius of convergence $\rho > 0$, its sum $f(x) = \sum_{j=0}^\infty a_j (x - x_0)^j$ is continuous on $(x_0 - \rho, x_0 + \rho)$ (on $\mathbb{R}$ if $\rho = \infty$).

**Proof.** Let $c$ satisfy $\lvert c - x_0 \rvert < \rho$. Choose $r$ strictly between $\lvert c - x_0 \rvert$ and $\rho$: for instance $r = \frac12(\lvert c - x_0 \rvert + \rho)$ if $\rho < \infty$, and $r = \lvert c - x_0 \rvert + 1$ if $\rho = \infty$. Let $I = [x_0 - r, x_0 + r]$. On $I$ the partial sums are polynomials, hence continuous, and by Theorem 12.7 they converge uniformly to $f$. By Theorem 12.1 (with $S = I$), the restriction of $f$ to $I$ is continuous at $c$.

Now $c$ is an *interior* point of $I$: the number $\eta = r - \lvert c - x_0 \rvert$ is positive, and every $x$ with $\lvert x - c \rvert < \eta$ lies in $I$. Given $\varepsilon > 0$, take the $\delta$ for the restriction of $f$ to $I$, and replace it by $\min(\delta, \eta)$. Then every $x$ in the open interval of convergence with $\lvert x - c \rvert < \min(\delta, \eta)$ lies in $I$ and satisfies $\lvert f(x) - f(c) \rvert < \varepsilon$. So $f$ is continuous at $c$. $\blacksquare$

The same "choose an $r$ between $\lvert c - x_0 \rvert$ and $\rho$" step will be used for derivatives in the next section. For example, $e^x = \sum x^j/j!$ (radius $\infty$) is continuous on all of $\mathbb{R}$, directly from its definition.

### What happens at the edge

Theorem 12.7 says nothing about the endpoints $x_0 \pm \rho$, and nothing can be said in general.

- $\sum x^j$ ($\rho = 1$) diverges at both endpoints and is not uniformly convergent on $(-1, 1)$.
- $\sum_{j \ge 1} x^j/j^2$ ($\rho = 1$, since $(1/j^2)^{1/j} = (j^{1/j})^{-2} \to 1$) converges uniformly on the closed interval $[-1, 1]$, endpoints included (Worked example 11.11).
- $\sum_{j\ge1} x^j/j$ ($\rho = 1$) diverges at $x = 1$ (harmonic series) and converges at $x = -1$ (alternating series).

*Beyond the course:* a theorem of Abel says that whenever a power series converges at an endpoint, its sum is continuous on the interval including that endpoint. The course does not prove it, and we do not use it.

<!-- visual:i12-1 -->

Interactive i12-1 lets you test Theorem 12.7 and the derived-series lemma of the next section. Choose a series and a half-width $r$, and watch the largest error of the $n$-th partial sum over $[-r, r]$, together with the M-test bound $\sum_{j > n} \lvert a_j \rvert r^j$. Push $r$ towards $\rho = 1$ for the geometric series and notice that the number of terms needed for a fixed accuracy explodes; for $\sum x^j/j^2$ it does not, but its derived series misbehaves instead.

## 12.6 Differentiating and integrating power series term by term

### The derived series

The *derived series* of $\sum_{j\ge 0} a_j (x - x_0)^j$ is the series of term-by-term derivatives,

$$
\sum_{j=1}^{\infty} j\, a_j (x - x_0)^{j-1} = \sum_{j=0}^{\infty} (j + 1)\, a_{j+1} (x - x_0)^{j} ,
$$

where the second form shifts the index so that the series is again written in powers $(x - x_0)^j$. (The $j = 0$ term of the original series is the constant $a_0$, whose derivative is 0.) To differentiate a power series term by term with Theorem 12.5, we need the derived series to converge uniformly on the same intervals as the original.

The lecture checks that the derived series has the same radius of convergence $\rho$. It computes

$$
\big((j+1)\lvert a_{j+1} \rvert\big)^{1/j} = \Big((j + 1)^{1/(j+1)}\, \lvert a_{j+1} \rvert^{1/(j+1)}\Big)^{(j+1)/j} ,
$$

observes that the base tends to $1 \cdot \rho^{-1}$ (Theorem 5.1 gives $(j + 1)^{1/(j+1)} \to 1$) and the exponent $(j+1)/j$ tends to 1, and concludes that the limit is $\rho^{-1}$. Passing a limit through a power whose exponent also varies needs one more justification (continuity of $(u, v) \mapsto u^v$), which the course does not develop. The following lemma reaches exactly what we need using only Theorem 5.1 and the limit laws.

> **Lemma 12.9 (the derived series converges uniformly inside the radius)**
>
> Let $\sum_{j \ge 0} a_j (x - x_0)^j$ have radius of convergence $\rho \in (0, \infty]$, and let $0 < r < \rho$. Then the derived series $\sum_{j \ge 1} j a_j (x - x_0)^{j-1}$ converges uniformly on $[x_0 - r, x_0 + r]$.

**Proof.** For $j \ge 1$ and $\lvert x - x_0 \rvert \le r$,

$$
\big\lvert j a_j (x - x_0)^{j-1} \big\rvert \le j \lvert a_j \rvert r^{j-1} =: M_j .
$$

We show $\sum M_j$ converges by the root test. Write

$$
M_j^{1/j} = j^{1/j} \cdot \lvert a_j \rvert^{1/j} \cdot r \cdot \big(r^{1/j}\big)^{-1} .
$$

By Theorem 5.1, $j^{1/j} \to 1$ and $r^{1/j} \to 1$ (as $r > 0$). By hypothesis $\lvert a_j \rvert^{1/j} \to R$. By the limit laws (Theorem 4.12; the quotient law applies since the limit of $r^{1/j}$ is $1 \ne 0$), $M_j^{1/j} \to 1 \cdot R \cdot r \cdot 1 = Rr$, which is $r/\rho < 1$ or $0$. So $\sum M_j$ converges, and the M-test gives uniform convergence of the derived series on $[x_0 - r, x_0 + r]$. $\blacksquare$

The lemma implies that the derived series converges absolutely at every $x$ with $\lvert x - x_0 \rvert < \rho$: apply it with $r$ between $\lvert x - x_0 \rvert$ and $\rho$.

*A limit-free version.* The proof above assumed that $\lvert a_j \rvert^{1/j}$ has a limit. The conclusion needs less. Suppose only that $\sum_j \lvert a_j \rvert s^j$ converges for every $s$ with $0 < s < \rho$ (Theorem 12.7 and its proof give this). Given $0 < r < \rho$, pick $s$ with $r < s < \rho$. The terms $\lvert a_j \rvert s^j$ tend to 0, so they are bounded by some $K$, and with $q = r/s < 1$,
$$
j \lvert a_j \rvert r^{j-1} = \frac{1}{r}\, j\, \lvert a_j \rvert s^j\, q^j \le \frac{K}{r}\, j q^j .
$$
The series $\sum_j j q^j$ converges (ratio test: $\frac{(j+1)q^{j+1}}{jq^j} \to q < 1$; or Worked example 12.8), so the M-test applies again. This version is what we use to differentiate repeatedly: the derived series $\sum_j (j+1)a_{j+1}(x - x_0)^j$ satisfies the same hypothesis, because the lemma just showed $\sum_j j\lvert a_j \rvert r^{j-1} < \infty$ for every $r < \rho$. Exercise 12.13 shows that at an endpoint the derived series can diverge even when the original series converges.

### The main theorem on power series

> **Theorem 12.10 (Lecture 25, Theorem 7)**
>
> Let $\sum_{j\ge0} a_j (x - x_0)^j$ have radius of convergence $\rho \in (0, \infty]$, and let $f(x) = \sum_{j\ge0} a_j (x - x_0)^j$ for $\lvert x - x_0 \rvert < \rho$.
>
> 1. $f$ is differentiable at every $c \in (x_0 - \rho, x_0 + \rho)$, and $\displaystyle f'(c) = \sum_{j=1}^{\infty} j a_j (c - x_0)^{j-1}$.
> 2. For all $a < b$ with $x_0 - \rho < a < b < x_0 + \rho$, $\displaystyle \int_a^b f = \sum_{j=0}^{\infty} a_j \Big(\frac{(b - x_0)^{j+1}}{j + 1} - \frac{(a - x_0)^{j+1}}{j + 1}\Big)$.

In words: inside the radius of convergence a power series may be differentiated and integrated term by term. The transcript stresses that these are interchanges of limits. Part 1 says

$$
\frac{d}{dx}\sum_{j=0}^{\infty} a_j (x - x_0)^j \,\Big|_{x = c} = \sum_{j=0}^{\infty} \frac{d}{dx}\Big(a_j (x - x_0)^j\Big)\Big|_{x = c} ,
$$

a derivative (a limit of difference quotients) moved past an infinite sum (a limit of partial sums).

**Proof of 1.** Fix $c$ with $\lvert c - x_0 \rvert < \rho$ and choose $r$ with $\lvert c - x_0 \rvert < r < \rho$, as in the proof of Corollary 12.8. On $I = [x_0 - r, x_0 + r]$ consider the partial sums

$$
s_n(x) = \sum_{j=0}^{n} a_j (x - x_0)^j, \qquad s_n'(x) = \sum_{j=1}^{n} j a_j (x - x_0)^{j-1} .
$$

Each $s_n$ is a polynomial, so it is continuously differentiable, and its derivative is the $n$-th partial sum of the derived series (the derivative of a finite sum is the sum of the derivatives, and $\frac{d}{dx}(x - x_0)^j = j (x - x_0)^{j-1}$ by the power and chain rules). Now check the hypotheses of Theorem 12.5 on $I$:

- $s_n \to f$ pointwise on $I$, since $I$ lies inside the interval of convergence (Theorem 12.7 even gives uniform convergence);
- $s_n' \to g$ uniformly on $I$, where $g(x) = \sum_{j \ge 1} j a_j (x - x_0)^{j-1}$, by Lemma 12.9.

So $f$ is differentiable on $I$ with $f' = g$. At the endpoints of $I$ that derivative is one-sided, but $c$ is an interior point of $I$, and the difference quotients $\frac{f(c + h) - f(c)}{h}$ for small $\lvert h \rvert$ involve only points of $I$. So the two-sided derivative of $f$ at $c$ exists and equals $g(c)$. $\blacksquare$

**Proof of 2.** Let $r = \max(\lvert a - x_0 \rvert, \lvert b - x_0 \rvert)$. Then $r < \rho$ and $[a, b] \subseteq [x_0 - r, x_0 + r]$, so by Theorem 12.7 the series converges uniformly on $[a, b]$ (uniform convergence on a set implies it on every subset). Its terms are continuous. By Corollary 12.3 the series may be integrated term by term, and by the FTC

$$
\int_a^b a_j (x - x_0)^j \,dx = a_j \Big[\frac{(x - x_0)^{j+1}}{j + 1}\Big]_a^b = a_j \Big(\frac{(b - x_0)^{j+1}}{j + 1} - \frac{(a - x_0)^{j+1}}{j + 1}\Big). \qquad \blacksquare
$$

(If $r = 0$, then $a = b = x_0$, which is excluded by $a < b$; so $r > 0$ and Theorem 12.7 applies.)

### Infinitely many derivatives, and the meaning of the coefficients

The derived series is again a power series, with coefficients $(j + 1)a_{j+1}$, and Lemma 12.9 shows it converges absolutely at every point within distance $\rho$ of $x_0$. Its own radius is therefore at least $\rho$, and Theorem 12.10 can be applied to it. Its sum $f'$ is differentiable, with derivative the second derived series; and so on forever. (To avoid any question about whether $\lim ((j+1)\lvert a_{j+1}\rvert)^{1/j}$ exists, the repeated differentiation uses the limit-free version of Lemma 12.9: it needs only absolute convergence of $\sum \lvert a_j \rvert s^j$ for $s < \rho$, and each derived series inherits that property.) This is the lecture's Remark 8.

> **Corollary 12.11 (power series are infinitely differentiable; Lecture 25, Remark 8)**
>
> Under the hypotheses of Theorem 12.10, $f$ has derivatives of all orders on $(x_0 - \rho, x_0 + \rho)$, given by
>
> $\displaystyle f^{(k)}(x) = \sum_{j=k}^{\infty} j(j-1)\cdots(j - k + 1)\, a_j (x - x_0)^{j-k} ,$
>
> and in particular $f^{(k)}(x_0) = k!\, a_k$ for every $k \ge 0$.

**Proof.** The formula follows by applying part 1 of Theorem 12.10 $k$ times (induction on $k$): each differentiation multiplies the coefficient of $(x - x_0)^{j}$ by the current exponent and lowers the exponent by one. At $x = x_0$, every term with $j > k$ contains a positive power of $x - x_0 = 0$ and vanishes, leaving only the $j = k$ term, $k(k-1)\cdots 1 \cdot a_k = k!\,a_k$. $\blacksquare$

The formula $a_k = f^{(k)}(x_0)/k!$ is the coefficient formula of Taylor's theorem (Chapter 9, Lemma 9.22 and Theorem 9.23). The transcript puts it this way: although the course never named them Taylor series, every power series is the Taylor series of the function it defines, at least within its radius of convergence. Two consequences:

- *Uniqueness.* If two power series about $x_0$ have the same sum on some interval $(x_0 - r, x_0 + r)$, they have the same coefficients, because both coefficient lists are determined by the derivatives of that one function at $x_0$ (Exercise 12.12).
- *Partial sums are Taylor polynomials.* The $n$-th partial sum $s_n$ is the $n$-th Taylor polynomial of $f$ at $x_0$.

> **Worked example 12.8: sums that come from differentiating the geometric series**
>
> For $\lvert x \rvert < 1$, $\displaystyle \frac{1}{1 - x} = \sum_{j=0}^\infty x^j$ (radius 1). By Theorem 12.10, differentiating both sides,
>
> $\displaystyle \frac{1}{(1 - x)^2} = \sum_{j=1}^{\infty} j x^{j-1}, \qquad\text{so}\qquad \sum_{j=1}^{\infty} j x^{j} = \frac{x}{(1 - x)^2}$
>
> after multiplying by $x$. At $x = \frac12$: $\sum_{j\ge1} j/2^j = \frac{1/2}{1/4} = 2$. Check with partial sums: $\frac12 + \frac24 + \frac38 + \frac4{16} = 1.625$, and the first 20 terms give $1.99998$.
>
> Differentiating $\sum_{j\ge1} j x^j = x(1-x)^{-2}$ once more and multiplying by $x$ again:
>
> $\displaystyle \sum_{j=1}^{\infty} j^2 x^{j} = x\,\frac{d}{dx}\Big(\frac{x}{(1-x)^2}\Big) = x\cdot\frac{(1 - x)^2 + 2x(1 - x)}{(1 - x)^4} = \frac{x(1 + x)}{(1 - x)^3} .$
>
> At $x = \frac12$: $\sum_{j \ge 1} j^2/2^j = \frac{(1/2)(3/2)}{1/8} = 6$. Check: the first four terms give $\frac12 + 1 + \frac98 + 1 = 3.625$ and the first 30 terms give $5.99999$.
>
> Also check Corollary 12.11 on $f(x) = (1 - x)^{-1}$: $f^{(k)}(x) = k!\,(1 - x)^{-(k+1)}$, so $f^{(k)}(0) = k!$, and indeed $k!\,a_k = k! \cdot 1$.

> **Worked example 12.9: the exponential function is its own derivative**
>
> In 18.100A, $E(x) = \sum_{j=0}^{\infty} x^j/j!$ defines $e^x$, with radius $\infty$ (Worked example 11.1). By Theorem 12.10, for every real $x$,
>
> $\displaystyle E'(x) = \sum_{j=1}^{\infty} \frac{j\,x^{j-1}}{j!} = \sum_{j=1}^{\infty} \frac{x^{j-1}}{(j-1)!} = \sum_{i=0}^{\infty} \frac{x^i}{i!} = E(x),$
>
> using $j/j! = 1/(j-1)!$ and the new index $i = j - 1$. Also $E(0) = 1$. So the familiar rule $(e^x)' = e^x$ is a theorem about interchanging limits. Corollary 12.11 is consistent: $E^{(k)}(0) = E(0) = 1 = k! \cdot \frac{1}{k!}$. Exercise 12.11 derives $E(x)E(-x) = 1$ from this, using only derivatives. Lebl (Example 6.2.14) notes that this could have been taken as the definition of the exponential.

> **Worked example 12.10: an integral computed as a series**
>
> For $\lvert t \rvert < 1$, $\frac{1}{1 - t} = \sum_{j\ge0} t^j$. By part 2 of Theorem 12.10 with $x_0 = 0$, $a = 0$ and $b = \frac12$ (inside the radius 1),
>
> $\displaystyle \int_0^{1/2} \frac{dt}{1 - t} = \sum_{j=0}^{\infty} \frac{(1/2)^{j+1}}{j + 1} = \frac12 + \frac18 + \frac1{24} + \frac1{64} + \cdots .$
>
> Ten terms ($j = 0, \ldots, 9$) give $0.693065$. The omitted tail is at most $\frac{1}{11}\sum_{j \ge 10} (1/2)^{j+1} = \frac{1}{11}\cdot\frac{1}{2^{10}} \approx 0.0000888$, because each denominator $j + 1$ is at least 11. *Beyond the course:* the integral equals $\ln 2 \approx 0.693147$ by calculus; the actual error is $0.0000823$, inside the bound.

> **Warning: term-by-term calculus is an interior statement**
>
> Theorem 12.10 is about points strictly inside the radius. The derived series has the same radius, but its behaviour at the endpoints can differ from that of the original. For $\sum_{j\ge1} x^j/j^2$ the series converges on $[-1, 1]$, while the derived series $\sum_{j \ge 1} x^{j-1}/j$ diverges at $x = 1$. Integration goes the other way: $\sum x^j$ diverges at $x = -1$, but its integrated series $\sum x^{j+1}/(j+1)$ converges there.

> **Beyond the course: analytic functions**
>
> A function that equals a convergent power series near each point of its domain is called **analytic** (the transcript uses the word). Corollary 12.11 says analytic functions are infinitely differentiable. The converse is false: some infinitely differentiable functions are not equal to any power series near a point (the standard example is $e^{-1/x^2}$, extended by 0 at $x = 0$, whose Taylor series at 0 is identically zero). As the lecture says, analytic functions form a fairly small class. The next section shows that, nevertheless, polynomials approximate *every* continuous function on a closed interval.

## 12.7 The Weierstrass Approximation Theorem

### Every continuous function is almost a polynomial

Power series produce functions that are limits of polynomials, uniformly on closed intervals inside the radius. But such functions are very special: by Corollary 12.11 they have derivatives of every order. Most continuous functions are not like that. The corner function $\lvert x - \frac12 \rvert$ has no derivative at $\frac12$, and Weierstrass's function of Chapter 9 has no derivative anywhere. Neither is the sum of a power series on any interval around its bad point, because such a sum would be differentiable there (Theorem 12.10).

Polynomials are the functions a computer can actually evaluate: finitely many additions and multiplications. So it matters whether *every* continuous function can be approximated by polynomials, with one accuracy holding across a whole interval. The last theorem of 18.100A says yes. The lecture's Remark 9 sums it up as: "Every continuous function on $[a, b]$ is almost a polynomial."

> **Theorem 12.12 (Weierstrass Approximation Theorem; Lecture 25, Theorem 10)**
>
> If $f \in C([a, b])$, there is a sequence of polynomials $P_n$ such that $P_n \to f$ uniformly on $[a, b]$.

An equivalent form: for every $\varepsilon > 0$ there is a polynomial $P$ with $\lvert f(x) - P(x) \rvert < \varepsilon$ for all $x \in [a, b]$. (From the sequence, take $P = P_n$ with $n$ large. Conversely, choosing a polynomial for $\varepsilon = 1/n$, for each $n$, gives a sequence.)

This is not a statement about Taylor polynomials. Taylor polynomials need derivatives, and even when the function is a power series they approximate well only near the centre and inside the radius. The polynomials of the theorem are built differently: by *averaging* $f$, not by differentiating it.

Here is the idea, which the lecture calls an approximation to the identity, or to the delta function. Suppose $Q_n$ is a polynomial that is non-negative on $[-1, 1]$, has total integral 1 there, and concentrates almost all of its area very close to $0$. Then

$$
P_n(x) = \int_{-1}^{1} f(x + t)\, Q_n(t)\, dt
$$

is a weighted average of the values of $f$ near $x$, with almost all the weight on values $f(x + t)$ with $t$ tiny. Since $f$ is continuous, those values are all close to $f(x)$, so the average is close to $f(x)$. And we will see that $P_n$ is a polynomial in $x$, because $Q_n$ is a polynomial.

An analogy: blurring a photograph replaces each pixel by a weighted average of nearby pixels. A slight blur changes the picture very little, and the blurred picture inherits the smoothness of the blur pattern. The analogy is limited in two ways. A photograph is finite, so "close enough" is automatic, whereas here we need the uniform continuity of $f$ to make "nearby values are close" hold with one $\delta$ everywhere. And an ordinary blur pattern such as a bell curve is not a polynomial, so the special kernels below are needed to make the blurred function a polynomial.

The proof has four steps: two reductions, the construction of the kernels, and the estimate.

### Step 1: reducing to $[0, 1]$ and to zero boundary values

The lecture states the theorem on $[a, b]$ but proves it on $[0, 1]$ for functions vanishing at both ends; the transcript notes that a general interval is reached by rescaling the variable. Both reductions are elementary but worth writing out.

> **Lemma 12.13 (two reductions)**
>
> Suppose the theorem holds for every $g \in C([0, 1])$ with $g(0) = g(1) = 0$. Then it holds for every $f \in C([a, b])$, for every interval $[a, b]$ with $a < b$.

**Proof.** *From $[a, b]$ to $[0, 1]$.* Given $f \in C([a, b])$, define $h(u) = f\big(a + (b - a)u\big)$ for $u \in [0, 1]$. As $u$ runs over $[0, 1]$, the point $a + (b - a)u$ runs over $[a, b]$, so $h$ is a continuous function on $[0, 1]$ (a composition of continuous functions). If polynomials $p_n \to h$ uniformly on $[0, 1]$, put

$$
P_n(x) = p_n\Big(\frac{x - a}{b - a}\Big) .
$$

Each $P_n$ is a polynomial in $x$ (substitute a degree-one polynomial into a polynomial and expand). For $x \in [a, b]$ let $u = \frac{x - a}{b - a} \in [0, 1]$; then $x = a + (b - a)u$, so $\lvert f(x) - P_n(x) \rvert = \lvert h(u) - p_n(u) \rvert$. Hence $\sup_{[a, b]} \lvert f - P_n \rvert = \sup_{[0, 1]} \lvert h - p_n \rvert \to 0$.

*From $h$ to zero boundary values.* Given $h \in C([0, 1])$, subtract the straight line through its endpoint values:

$$
g(u) = h(u) - h(0) - u\big(h(1) - h(0)\big) .
$$

Then $g$ is continuous, $g(0) = h(0) - h(0) - 0 = 0$ and $g(1) = h(1) - h(0) - (h(1) - h(0)) = 0$. By hypothesis there are polynomials $p_n \to g$ uniformly. Then $\tilde p_n(u) = p_n(u) + h(0) + u\big(h(1) - h(0)\big)$ is a polynomial (we added a polynomial of degree at most 1), and $h - \tilde p_n = g - p_n$ at every point, so $\tilde p_n \to h$ uniformly. Combining the two reductions proves the lemma. $\blacksquare$

> **Worked example 12.11: carrying out the reductions**
>
> Let $f(x) = \lvert x - 1 \rvert$ on $[-1, 2]$. Rescale: $h(u) = f(-1 + 3u) = \lvert 3u - 2 \rvert$ on $[0, 1]$, with $h(0) = 2$ and $h(1) = 1$. Subtract the line: $g(u) = \lvert 3u - 2 \rvert - 2 + u$. Check: $g(0) = 2 - 2 + 0 = 0$, $g(1) = 1 - 2 + 1 = 0$, and $g(\frac23) = 0 - 2 + \frac23 = -\frac43$, the most negative value.
>
> Suppose a polynomial $p$ satisfies $\lvert g - p \rvert < 0.01$ on $[0, 1]$. Undo the steps: $\tilde p(u) = p(u) + 2 - u$ is within $0.01$ of $h$, and $P(x) = \tilde p\big(\frac{x + 1}{3}\big) = p\big(\frac{x+1}{3}\big) + 2 - \frac{x + 1}{3}$ is within $0.01$ of $\lvert x - 1 \rvert$ on all of $[-1, 2]$. For instance at $x = 1$: $u = \frac23$, and $P(1) = p(\frac23) + \frac43$, which is within $0.01$ of $g(\frac23) + \frac43 = 0 = f(1)$.

Why zero boundary values? Because then $f$ can be extended to the whole real line by setting $f(x) = 0$ for $x \notin [0, 1]$, and the extension is still continuous: at $x = 0$ the values from the left are $0$ and from the right tend to $f(0) = 0$, and similarly at $x = 1$. The transcript says this is the whole point of the reduction: it lets us write $f(x + t)$ without worrying whether $x + t$ lies in $[0, 1]$.

### Step 2: polynomial kernels that act like a delta function

> **Theorem 12.14 (the kernels $Q_n$; Lecture 25, Theorem 11)**
>
> For $n \in \mathbb{N}$ let $c_n = \Big(\displaystyle\int_{-1}^{1} (1 - x^2)^n\,dx\Big)^{-1}$ and $Q_n(x) = c_n (1 - x^2)^n$. Then:
>
> 1. $\int_{-1}^{1} Q_n = 1$ for every $n$;
> 2. $Q_n(x) \ge 0$ for every $n$ and every $x \in [-1, 1]$;
> 3. for every $\delta \in (0, 1)$, $Q_n \to 0$ uniformly on $\{x : \delta \le \lvert x \rvert \le 1\}$.

The constant $c_n$ makes sense: $(1 - x^2)^n$ is continuous, non-negative on $[-1, 1]$, and positive at $x = 0$, so its integral is positive (Theorem 10.10, as the transcript recalls from the homework). Properties 1 and 2 say that $Q_n$ is a probability-like weight on $[-1, 1]$. Property 3 says the weight piles up at $0$. In the lecture's words, $Q_n$ acts like a delta function centred at $0$, "in quotes", because a physicist's delta function, zero away from the origin with integral 1, is not a function at all.

**Proof.** 2. For $\lvert x \rvert \le 1$, $1 - x^2 \ge 0$, so $(1 - x^2)^n \ge 0$, and $c_n > 0$.

1. $\int_{-1}^1 Q_n = c_n \int_{-1}^1 (1 - x^2)^n\,dx = c_n \cdot c_n^{-1} = 1$ by the definition of $c_n$.

3. *An upper bound for $c_n$.* For $x \in [-1, 1]$,

$$
(1 - x^2)^n \ge 1 - n x^2 .
$$

This is Bernoulli's inequality $(1 + c)^n \ge 1 + nc$ for $c \ge -1$ (Chapter 1, Worked example 1.8) with $c = -x^2 \ge -1$. The lecture also proves it with calculus: $g(x) = (1 - x^2)^n - (1 - nx^2)$ satisfies $g(0) = 0$ and $g'(x) = 2nx\big(1 - (1 - x^2)^{n-1}\big) \ge 0$ on $[0, 1]$, since $0 \le (1 - x^2)^{n-1} \le 1$ there; so $g$ is increasing on $[0, 1]$ and $g \ge 0$ (the inequality is even in $x$). Now bound $1/c_n$ from below. The integrand is even, so the integral over $[-1, 1]$ is twice the integral over $[0, 1]$. On $[0, 1]$ the integrand is non-negative, so dropping the part over $[1/\sqrt n, 1]$ can only decrease the integral; and on $[0, 1/\sqrt n]$ we use Bernoulli:

$$
\begin{aligned}
\frac{1}{c_n} = \int_{-1}^{1} (1 - x^2)^n\,dx &= 2\int_0^1 (1 - x^2)^n\,dx \ge 2\int_0^{1/\sqrt n} (1 - x^2)^n\,dx \\
&\ge 2\int_0^{1/\sqrt n} (1 - n x^2)\,dx = 2\Big(\frac{1}{\sqrt n} - \frac{n}{3}\cdot\frac{1}{n^{3/2}}\Big) = \frac{4}{3\sqrt n} > \frac{1}{\sqrt n} .
\end{aligned}
$$

So $c_n < \sqrt n$. The cut-off $1/\sqrt n$ is where $1 - nx^2$ reaches $0$; the lecture says it is chosen to make the result come out cleanly.

*Decay away from $0$.* Let $\delta \in (0, 1)$. For $\delta \le \lvert x \rvert \le 1$ we have $0 \le 1 - x^2 \le 1 - \delta^2$, so

$$
0 \le Q_n(x) = c_n (1 - x^2)^n \le \sqrt n\, (1 - \delta^2)^n .
$$

The right side tends to 0: an exponential with base less than 1 beats the power $\sqrt n$. To prove it, take $n$-th roots: $\big(\sqrt n\,(1 - \delta^2)^n\big)^{1/n} = \big(n^{1/n}\big)^{1/2}(1 - \delta^2) \to 1 \cdot (1 - \delta^2) < 1$, using $n^{1/n} \to 1$ (Theorem 5.1) and square roots of limits (Theorem 4.13). By the root test (Theorem 6.9) the series $\sum_n \sqrt n(1 - \delta^2)^n$ converges, so its terms tend to 0 (Theorem 5.18), as the transcript explains. Given $\varepsilon > 0$, pick $M$ with $\sqrt n(1 - \delta^2)^n < \varepsilon$ for $n \ge M$; then $\lvert Q_n(x) - 0 \rvert < \varepsilon$ for all $n \ge M$ and all $x$ with $\delta \le \lvert x \rvert \le 1$. $\blacksquare$

Exact values help to see what is going on. Expanding and integrating, $\int_{-1}^1 (1 - x^2)\,dx = \frac43$, $\int_{-1}^1 (1 - x^2)^2\,dx = 2\big(1 - \frac23 + \frac15\big) = \frac{16}{15}$, and so on:

| $n$ | $c_n$ (exact) | $c_n$ | $\sqrt n$ | $c_n/\sqrt n$ |
|---|---|---|---|---|
| 1 | $3/4$ | 0.7500 | 1.0000 | 0.750 |
| 2 | $15/16$ | 0.9375 | 1.4142 | 0.663 |
| 3 | $35/32$ | 1.0938 | 1.7321 | 0.631 |
| 4 | $315/256$ | 1.2305 | 2.0000 | 0.615 |
| 16 | | 2.3092 | 4.0000 | 0.577 |
| 64 | | 4.5399 | 8.0000 | 0.567 |

The bound $c_n < \sqrt n$ holds with room to spare; the ratio settles near $0.56$. (*Beyond the course:* it tends to $1/\sqrt\pi \approx 0.5642$.) The peak value of $Q_n$ is $Q_n(0) = c_n$, which grows without bound, while the area stays 1.

<!-- visual:f12-3 -->

Figure f12-3 draws $Q_1$, $Q_4$, $Q_{16}$ and $Q_{64}$ on $[-1, 1]$. Each has area 1. As $n$ grows the graphs become taller and narrower: $Q_1$ and $Q_4$ are still broad, and only by $n = 64$ is $Q_n$ almost flat outside the strip $\lvert x \rvert < 0.25$ ($Q_{64}(0.25) \approx 0.073$, against a peak of $4.54$). Property 3 promises this flattening in the limit, not at any fixed small $n$.

> **Worked example 12.12: how fast does the mass concentrate?**
>
> Take $\delta = 0.1$. Property 3 is driven by the bound $\sqrt n(0.99)^n$. It is not small for moderate $n$: at $n = 100$ it equals $10 \cdot 0.99^{100} \approx 3.66$, and the true value $Q_{100}(0.1) = c_{100}(0.99)^{100} \approx 5.663 \cdot 0.366 \approx 2.07$ is not small either. The first $n$ with $\sqrt n(0.99)^n < 0.01$ is $n = 791$.
>
> The area tells the same story. Numerical integration gives the mass inside $[-0.1, 0.1]$:
>
> $\displaystyle \int_{-0.1}^{0.1} Q_{10} \approx 0.358, \qquad \int_{-0.1}^{0.1} Q_{100} \approx 0.845, \qquad \int_{-0.1}^{0.1} Q_{1000} \approx 0.99999 .$
>
> The kernels do concentrate, but slowly. This is the honest price of using a polynomial kernel, and the reason the Weierstrass polynomials below converge slowly.

### Step 3: the Weierstrass polynomials

By Lemma 12.13 we may assume $f \in C([0, 1])$ with $f(0) = f(1) = 0$, extended by $0$ outside $[0, 1]$ to a continuous function on $\mathbb{R}$. Following the lecture, define

$$
P_n(x) = \int_0^1 f(t)\, Q_n(t - x)\,dt = \int_0^1 f(t)\, c_n\big(1 - (t - x)^2\big)^n\,dt .
$$

*$P_n$ is a polynomial.* Expand $c_n\big(1 - (t - x)^2\big)^n$ with the binomial theorem. It is a polynomial in the two variables $x$ and $t$, a finite sum $\sum_{k, l} b_{kl}\, x^k t^l$ with constant coefficients $b_{kl}$ and $k, l \le 2n$. By linearity of the integral, with $x$ held fixed,

$$
P_n(x) = \sum_{k=0}^{2n} \Big(\sum_{l=0}^{2n} b_{kl} \int_0^1 f(t)\, t^l\,dt\Big)\, x^k .
$$

The numbers in parentheses do not depend on $x$; they are integrals of the continuous functions $f(t)t^l$. So $P_n$ is a polynomial of degree at most $2n$. The lecture writes out the double binomial sum explicitly and then admits that the point is simply that $x$ comes out of the integral.

*A second formula for $P_n$.* For $x \in [0, 1]$, substitute $t = x + u$ (change of variables, Theorem 10.15, with $\varphi(u) = x + u$, $\varphi' = 1$). As $t$ runs from $0$ to $1$, $u$ runs from $-x$ to $1 - x$:

$$
P_n(x) = \int_{-x}^{1 - x} f(x + u)\, Q_n(u)\,du = \int_{-1}^{1} f(x + u)\, Q_n(u)\,du .
$$

The last step extends the range of integration from $[-x, 1 - x]$ to $[-1, 1]$, which contains it because $0 \le x \le 1$. On the added pieces $x + u$ lies outside $[0, 1]$, where the extended $f$ is $0$, so they contribute nothing (additivity, Theorem 10.7). This is the formula from the "averaging" idea, with weight $Q_n(u)$ on the value $f(x + u)$.

Two details matter here. First, only values $Q_n(u)$ with $\lvert u \rvert \le 1$ appear, because $t$ and $x$ both lie in $[0, 1]$. This is essential: for odd $n$ the polynomial $Q_n$ is *negative* when $\lvert u \rvert > 1$, so it is a weight only on $[-1, 1]$. Second, $Q_n$ is even, so $Q_n(t - x) = Q_n(x - t)$, and the definition is often written either way.

### Step 4: the estimate

**Proof of Theorem 12.12.** By Lemma 12.13 it is enough to treat $f \in C([0, 1])$ with $f(0) = f(1) = 0$, extended by $0$. If $f$ is identically $0$, take $P_n = 0$. Otherwise let $C = \max_{[0, 1]} \lvert f \rvert > 0$, which exists by the Min–Max theorem (Theorem 8.2); then $\lvert f(y) \rvert \le C$ for *every* real $y$, since the extension is 0 elsewhere.

Let $\varepsilon > 0$.

*Uniform continuity.* The extended $f$ is continuous on the closed bounded interval $[-1, 2]$, hence uniformly continuous there (Theorem 8.10). So there is $\delta_0 > 0$ such that $\lvert f(z) - f(y) \rvert < \varepsilon/2$ whenever $z, y \in [-1, 2]$ and $\lvert z - y \rvert < \delta_0$. Put $\delta = \min(\delta_0/2, \frac12)$; then $0 < \delta < 1$, and $\lvert z - y \rvert \le \delta$ implies $\lvert f(z) - f(y) \rvert < \varepsilon/2$. (The printed notes say "uniformly continuous on $[0, 1]$"; the points $x + t$ range over $[-1, 2]$, which is why we use the extension there.)

*Choice of $M$.* Since $\sqrt n(1 - \delta^2)^n \to 0$, there is $M$ with

$$
\sqrt n\,(1 - \delta^2)^n < \frac{\varepsilon}{8C} \qquad\text{for all } n \ge M .
$$

*The estimate.* Let $n \ge M$ and $x \in [0, 1]$. Since $\int_{-1}^1 Q_n = 1$, we can write $f(x) = \int_{-1}^1 f(x)\,Q_n(t)\,dt$ (the lecturer jokes that all of analysis is "writing 1 or 0 in a certain way", then softens the claim). Therefore

$$
\lvert P_n(x) - f(x) \rvert = \Big\lvert \int_{-1}^{1} \big(f(x + t) - f(x)\big) Q_n(t)\,dt \Big\rvert \le \int_{-1}^{1} \lvert f(x + t) - f(x) \rvert\, Q_n(t)\,dt ,
$$

by the triangle inequality for integrals and $Q_n \ge 0$. Split $[-1, 1]$ into the middle part $\lvert t \rvert \le \delta$ and the two outer parts $\delta \le \lvert t \rvert \le 1$.

On the middle part, $\lvert (x + t) - x \rvert = \lvert t \rvert \le \delta$ and both points lie in $[-1, 2]$, so $\lvert f(x + t) - f(x) \rvert < \varepsilon/2$, and

$$
\int_{-\delta}^{\delta} \lvert f(x + t) - f(x) \rvert\, Q_n(t)\,dt \le \frac{\varepsilon}{2}\int_{-\delta}^{\delta} Q_n \le \frac{\varepsilon}{2}\int_{-1}^{1} Q_n = \frac{\varepsilon}{2} .
$$

On the outer parts, $\lvert f(x + t) - f(x) \rvert \le \lvert f(x + t) \rvert + \lvert f(x) \rvert \le 2C$, and $Q_n(t) \le \sqrt n(1 - \delta^2)^n$ by the proof of Theorem 12.14. The outer parts have total length $2(1 - \delta) < 2$. So

$$
\int_{\delta \le \lvert t \rvert \le 1} \lvert f(x + t) - f(x) \rvert\, Q_n(t)\,dt \le 2C \cdot \sqrt n(1 - \delta^2)^n \cdot 2 = 4C\sqrt n(1 - \delta^2)^n < 4C\cdot\frac{\varepsilon}{8C} = \frac{\varepsilon}{2} .
$$

Adding the two parts, $\lvert P_n(x) - f(x) \rvert < \varepsilon$ for every $n \ge M$ and every $x \in [0, 1]$. The index $M$ depends only on $\varepsilon$, $\delta$ and $C$, not on $x$. So $P_n \to f$ uniformly on $[0, 1]$. $\blacksquare$

Look back at how the three properties of $Q_n$ were used. Property 1 let us subtract $f(x)$ inside the integral. Property 2 let the absolute value pass inside the integral without changing $Q_n$. Property 3 killed the contribution from far away, where we know nothing about $f$ except that it is bounded. And uniform continuity of $f$ handled the nearby part with one $\delta$ for all $x$; that is what made the convergence uniform.

> **Worked example 12.13: the first Weierstrass polynomial of $x(1 - x)$**
>
> Let $f(x) = x(1 - x)$ on $[0, 1]$, which already satisfies $f(0) = f(1) = 0$. With $c_1 = \frac34$ and $1 - (t - x)^2 = (1 - x^2) + 2xt - t^2$,
>
> $\displaystyle P_1(x) = \frac34\int_0^1 t(1 - t)\big[(1 - x^2) + 2xt - t^2\big]\,dt = \frac34\Big[(1 - x^2)\int_0^1 (t - t^2) + 2x\int_0^1 (t^2 - t^3) - \int_0^1 (t^3 - t^4)\Big] .$
>
> The three integrals are $\frac12 - \frac13 = \frac16$, $\frac13 - \frac14 = \frac1{12}$ and $\frac14 - \frac15 = \frac1{20}$. So
>
> $\displaystyle P_1(x) = \frac34\Big[\frac{1 - x^2}{6} + \frac{x}{6} - \frac{1}{20}\Big] = \frac{7}{80} + \frac{x}{8} - \frac{x^2}{8} .$
>
> Compare at the midpoint: $P_1(\frac12) = \frac{7}{80} + \frac{1}{16} - \frac{1}{32} = \frac{19}{160} = 0.11875$, while $f(\frac12) = 0.25$. At the ends $P_1(0) = P_1(1) = \frac{7}{80} = 0.0875$, while $f = 0$. A degree-2 polynomial, $P_1$ is a crude, flattened copy of $f$, as expected from a kernel that has barely begun to concentrate. The next one, $P_2(x) = \frac{19}{224} + \frac{3x}{16} - \frac{x^2}{32} - \frac{5x^3}{16} + \frac{5x^4}{32}$, has $P_2(\frac12) = \frac{507}{3584} \approx 0.14146$: closer, but slowly. Note that $P_n \ne f$ even though $f$ is itself a polynomial; the construction does not recognise polynomials, it only averages.

For a function with a corner the convergence is slower still. For the tent $f(x) = \frac12 - \lvert x - \frac12 \rvert$, numerical integration gives

| $n$ | $\max_{[0,1]} \lvert P_n - f \rvert$ | $P_n(\frac12)$ | proof's bound with $\delta = 0.2$ |
|---|---|---|---|
| 5 | 0.220 | 0.280 | 3.85 |
| 20 | 0.122 | 0.378 | 4.15 |
| 100 | 0.056 | 0.444 | 0.537 |

The largest error sits at the peak $x = \frac12$, where the averaging cuts off the corner. The last column is the bound the proof produces for the tent: on the middle part $\lvert f(x + t) - f(x) \rvert \le \lvert t \rvert \le \delta$ (the tent has slope $\pm 1$), and $C = \frac12$, so the error is at most $\delta + 2\sqrt n(1 - \delta^2)^n$. The bound is true but crude. Its job is to prove convergence, not to be efficient.

<!-- visual:i12-2 -->

Interactive i12-2 lets you build the Weierstrass polynomials yourself. Pick a function, the index $n$ and the splitting radius $\delta$. The graph shows $f$, $P_n$ and, below, the kernel $Q_n$ with its middle part shaded. The readouts give the actual largest error, the mass of $Q_n$ inside $[-\delta, \delta]$, and the two terms of the proof's bound. Notice that the error is largest where $f$ bends most sharply, and that for every $\delta$ the second term of the bound eventually collapses, which is the whole content of the proof.

### What the theorem does not say

- *The interval must be closed and bounded.* On $\mathbb{R}$ no sequence of polynomials converges uniformly to $\sin x$, and on $(0, 1)$ none converges uniformly to $1/x$ (Exercise 12.17). The proof used compactness twice: through uniform continuity and through the maximum $C$.
- *Uniform approximation does not control derivatives.* $P_n \to f$ uniformly says nothing about $P_n'$; indeed $f$ may have no derivative anywhere, like Weierstrass's function.
- *The polynomials are not partial sums of one series.* $P_{n+1}$ is not $P_n$ plus a new term, and the coefficients of $P_n$ change completely with $n$. Theorem 12.12 does not say that $f$ is a power series, and by Corollary 12.11 most continuous $f$ are not.
- *The degree can be large.* The construction is a proof of existence. Better polynomials exist for each $f$, but the theorem does not tell us how to find the best one.

> **Beyond the course: where polynomial approximation goes next**
>
> Bernstein found a different explicit sequence, $B_n(x) = \sum_{k=0}^{n} f\big(\frac kn\big)\binom nk x^k(1 - x)^{n-k}$, with a proof based on probability. Numerical libraries compute $\sin$, $\exp$ and similar functions on a fixed interval with carefully chosen polynomials (often Chebyshev approximations) of modest degree that achieve a uniform error near machine precision; Theorem 12.12 is the guarantee that such polynomials exist for every continuous function. The Stone–Weierstrass theorem extends the result from polynomials to other families of functions, for example to trigonometric polynomials on periodic functions, which connects back to the Fourier series of Chapter 10.

Between the power-series theorems and the approximation theorem, the last lecture also points beyond the course. The answers in this chapter, that limits may be interchanged when convergence is uniform, are the right answers "for the scope of this class". Stronger interchange theorems, especially for integrals, are one reason for the Lebesgue theory of integration, which the lecturer mentions as a topic of 18.102. His comparison: Riemann integration is "not complete" in the way the rational numbers are not complete, while Lebesgue integration is complete "in a certain sense", a point he leaves deliberately vague.

## 12.8 Exercises

1. **(Concept)** True or false? Give a proof or a counterexample. (a) If each $f_n$ is differentiable on $[-1, 1]$ and $f_n \to f$ uniformly on $[-1, 1]$, then $f$ is differentiable. (b) If each $f_n$ is continuous on $[0, 1]$, $f_n \to f$ pointwise and $f$ is continuous, then the convergence is uniform. (c) If each $f_n$ is continuous on $[a, b]$ and $f_n \to f$ uniformly, then $\int_a^b \lvert f_n - f \rvert \to 0$. (d) If $\sum a_j x^j$ converges at $x = 2$, then it converges uniformly on $[-1.5, 1.5]$. (e) If $f_n$ and $f$ are continuous on $[0, 1]$ and $\int_0^1 f_n \to \int_0^1 f$, then $f_n \to f$ uniformly.
2. **(Computation)** (a) Prove that $f_n(x) = \dfrac{n x^2 + \cos(nx)}{n + x}$ converges uniformly on $[0, 1]$, and compute $\lim_{n\to\infty}\int_0^1 f_n$ with an explicit error bound. (b) Let $g_n(x) = \dfrac{nx}{1 + nx}$ on $[0, 1]$. Show that $g_n$ does not converge uniformly on $[0, 1]$, and prove nevertheless, without logarithms, that $\int_0^1 g_n \to 1$, by splitting $[0, 1]$ at a suitable point $\eta_n$.
3. **(Proof)** (Adapted from Final Assignment, Problem 6(b).) (a) Prove that $\lim_{n\to\infty}\int_0^1 \dfrac{x^n}{1 + x^2}\,dx = 0$. (b) Let $g : [0, 1] \to \mathbb{R}$ be continuously differentiable. Prove that $\lim_{n\to\infty} n\int_0^1 x^n g(x)\,dx = g(1)$. (c) Check (b) exactly for $g(x) = 1 + x$.
4. **(Computation)** (Adapted from Final Assignment, Problem 6(c).) Let $f(x) = x^2 + x$ on $[-\pi, \pi]$. (a) Compute $I_n = \int_{-\pi}^{\pi}\sin(nx) f(x)\,dx$ exactly. (b) Evaluate the bound $\big(\lvert f(\pi) \rvert + \lvert f(-\pi) \rvert + K\big)/n$ from the proof of Theorem 12.4, with $K = \int_{-\pi}^{\pi}\lvert f' \rvert$, and compare it with $\lvert I_n \rvert$. (c) Explain why Theorem 12.2 cannot be used to find $\lim I_n$.
5. **(Computation)** Let $f(x) = \sum_{j=1}^{\infty} \cos(2^j x)/3^j$. Following the proof of Theorem 12.1 as in Worked example 12.1, with $\varepsilon = 0.03$, find the smallest $M$ for which the M-test tail bound gives $\lvert f - f_M \rvert < \varepsilon/3$ everywhere, then a $\delta$ that works for $f_M$ at every point $c$, and conclude.
6. **(Proof)** (a) Prove: if each $f_n : S \to \mathbb{R}$ is uniformly continuous and $f_n \to f$ uniformly on $S$, then $f$ is uniformly continuous on $S$. (b) Deduce that $\sum_{j=1}^{\infty} \sin(jx)/j^2$ is uniformly continuous on $\mathbb{R}$.
7. **(Proof)** (Adapted from Lebl, Exercise 6.2.1.) Let $g_n(x) = \frac{n}{2}x^2 + \frac{1}{2n}$ for $\lvert x \rvert \le \frac1n$ and $g_n(x) = \lvert x \rvert$ for $\frac1n < \lvert x \rvert \le 1$. (a) Prove that $g_n$ is continuously differentiable on $[-1, 1]$. (b) Prove that $\sup_{[-1,1]}\lvert g_n - \lvert x \rvert \rvert = \frac{1}{2n}$. (c) Find the pointwise limit of $g_n'$ and explain why Theorem 12.5 does not apply.
8. **(Proof)** (Lebl, Theorem 6.2.10.) Let $f_n : [a, b] \to \mathbb{R}$ be continuously differentiable, suppose $f_n' \to g$ uniformly on $[a, b]$, and suppose $\{f_n(c)\}$ converges for one point $c \in [a, b]$. (a) Prove that $f_n$ converges uniformly on $[a, b]$ to a continuously differentiable function $f$ with $f' = g$. (b) Show by an example on $\mathbb{R}$ that the uniform convergence in (a) can fail on an unbounded interval.
9. **(Computation)** (a) Evaluate $\sum_{j=1}^{\infty} j^2/3^j$. (b) Find a closed form for $\sum_{j=0}^{\infty} (j + 1)(j + 2)x^j$ on $(-1, 1)$ and evaluate it at $x = -\frac12$. (c) For $f(x) = \sum_{j=0}^{\infty} \dfrac{x^j}{(j + 1)^2}$, find $f^{(5)}(0)$ without differentiating anything.
10. **(Application)** Let $F(x) = \int_0^x \dfrac{dt}{1 + t^2}$. (a) Show that for $0 < r < 1$ the series $\sum_{j\ge0}(-1)^j t^{2j}$ converges uniformly to $\frac{1}{1 + t^2}$ on $[-r, r]$. (b) Deduce $F(x) = \sum_{j\ge0} (-1)^j \dfrac{x^{2j+1}}{2j+1}$ for $\lvert x \rvert < 1$. (c) Compute $F(\frac12)$ with a guaranteed error below $10^{-4}$, and compare with the calculus value $\arctan\frac12 \approx 0.4636476$.
11. **(Proof)** Let $E(x) = \sum_{j\ge0} x^j/j!$. Using only $E' = E$ and $E(0) = 1$ (Worked example 12.9) and results on derivatives from Chapter 9, prove: (a) $E(x)E(-x) = 1$ for all $x$; (b) $E(x) > 0$ for all $x$; (c) $E(x + y) = E(x)E(y)$ for all $x, y$.
12. **(Proof)** (a) Suppose $\sum a_j x^j$ and $\sum b_j x^j$ both have radius of convergence at least $r > 0$ and have the same sum for all $\lvert x \rvert < r$. Prove that $a_j = b_j$ for every $j$. (b) Deduce that if the sum $f$ of $\sum a_j x^j$ satisfies $f(-x) = f(x)$ on $(-r, r)$, then $a_j = 0$ for every odd $j$.
13. **(Concept and computation)** Let $f(x) = \sum_{j=1}^{\infty} x^j/j^2$. (a) Explain why $f$ is continuous on $[-1, 1]$. (b) Write the derived series and determine whether it converges at $x = 1$ and at $x = -1$. (c) Where does Theorem 12.10 give $f'$? (d) Show that $f'(x) \ge \sum_{j=1}^{N} x^{j-1}/j$ for $0 < x < 1$ and every $N$, and deduce that $f'$ is unbounded on $(0, 1)$.
14. **(Computation)** (a) Compute $c_1$, $c_2$, $c_3$ exactly and check $c_n < \sqrt n$. (b) For $\delta = \frac12$, find the smallest $n$ with $\sqrt n(3/4)^n < 0.01$. (c) Explain why $\max_{1/2 \le \lvert x \rvert \le 1} Q_n(x) = Q_n(\frac12) = c_n(3/4)^n$, and find the smallest $n$ with $Q_n(\frac12) < 0.01$, using $c_{19} \approx 2.50741$ and $c_{20} \approx 2.57010$. Compare with (b).
15. **(Computation)** Let $f(x) = \sqrt x$ on $[0, 4]$. (a) Carry out both reductions of Lemma 12.13: find $h$ on $[0, 1]$ and $g$ with $g(0) = g(1) = 0$. (b) Find the maximum of $g$. (c) Show that the constant polynomial $\frac14$ is within $\frac14$ of $g$ on $[0, 1]$, translate it back into a polynomial $P$ with $\lvert \sqrt x - P(x) \rvert \le \frac14$ on $[0, 4]$, and verify this directly.
16. **(Proof)** Let $f \in C([0, 1])$ and suppose $\int_0^1 f(x)\,x^k\,dx = 0$ for every $k = 0, 1, 2, \ldots$. Prove that $f(x) = 0$ for every $x \in [0, 1]$. (Hint: show $\int_0^1 f P = 0$ for every polynomial $P$, then approximate $f$.)
17. **(Proof, harder)** (a) Prove that no sequence of polynomials converges uniformly to $\sin x$ on $\mathbb{R}$. (Hint: a polynomial that stays within distance 1 of a bounded function on all of $\mathbb{R}$ is bounded, hence constant.) (b) Prove that no sequence of polynomials converges uniformly to $1/x$ on $(0, 1)$. (c) Which hypothesis of Theorem 12.12 fails in each case, and where was it used in the proof?

### Solutions

> **Solution 12.1**
>
> (a) False. In Worked example 12.5, $f_n(x) = \sqrt{x^2 + 1/n^2}$ is differentiable on $[-1, 1]$ and $\sup\lvert f_n - \lvert x \rvert \rvert = \frac1n \to 0$, but $\lvert x \rvert$ is not differentiable at $0$.
>
> (b) False. The tents of Chapter 11 are continuous, converge pointwise to the continuous function $0$, and have $d_n = 2n$, so the convergence is not uniform.
>
> (c) True. $\lvert f_n - f \rvert$ is continuous and at most $d_n = \sup\lvert f_n - f \rvert$, so by monotonicity $0 \le \int_a^b \lvert f_n - f \rvert \le (b - a)d_n \to 0$.
>
> (d) True. If the radius $\rho$ were less than 2, Theorem 11.1 (in its limsup form, since nothing says the limit of $\lvert a_j \rvert^{1/j}$ exists) would say the series diverges at $x = 2$. So $\rho \ge 2 > 1.5$, and Theorem 12.7 with $r = 1.5$ gives uniform convergence on $[-1.5, 1.5]$.
>
> (e) False. Let $f_n(x) = x^n$ and $f = 0$, both continuous on $[0, 1]$. Then $\int_0^1 f_n = \frac{1}{n+1} \to 0 = \int_0^1 f$, but $\sup_{[0,1]}\lvert f_n - 0 \rvert = f_n(1) = 1$ for every $n$. Convergence of the integrals is much weaker than uniform convergence.

> **Solution 12.2**
>
> (a) For $x \in [0, 1]$, put everything over the common denominator $n + x > 0$:
>
> $\displaystyle f_n(x) - x^2 = \frac{nx^2 + \cos(nx) - x^2(n + x)}{n + x} = \frac{\cos(nx) - x^3}{n + x} .$
>
> The numerator is at most $\lvert \cos(nx) \rvert + x^3 \le 2$ in absolute value and the denominator is at least $n$, so $\lvert f_n(x) - x^2 \rvert \le \frac2n$ for every $x \in [0, 1]$. Thus $f_n \to x^2$ uniformly, each $f_n$ is continuous, and by Theorem 12.2 and its error bound, $\int_0^1 f_n \to \int_0^1 x^2 = \frac13$ with $\big\lvert \int_0^1 f_n - \frac13 \big\rvert \le \frac2n$.
>
> (b) Not uniform: $g_n(0) = 0$, and for $x > 0$, $g_n(x) = \frac{1}{1 + 1/(nx)} \to 1$. The pointwise limit ($0$ at $0$, $1$ elsewhere) is discontinuous, so by Theorem 12.1 the convergence of the continuous $g_n$ is not uniform. (Directly: at $x = \frac1n$ the gap is $1 - \frac12 = \frac12$.)
>
> The integral: $0 \le 1 - g_n(x) = \frac{1}{1 + nx} \le 1$, and for $x \ge \eta$, $1 - g_n(x) \le \frac{1}{1 + n\eta}$. For $0 < \eta < 1$, additivity and monotonicity give
>
> $\displaystyle 0 \le 1 - \int_0^1 g_n = \int_0^{\eta} \frac{dx}{1 + nx} + \int_\eta^1 \frac{dx}{1 + nx} \le \eta + \frac{1}{1 + n\eta} .$
>
> Choose $\eta_n = 1/\sqrt n$ (for $n \ge 2$, so $\eta_n < 1$): the bound is $\frac{1}{\sqrt n} + \frac{1}{1 + \sqrt n} < \frac{2}{\sqrt n} \to 0$. By the squeeze theorem $\int_0^1 g_n \to 1$. For $n = 100$ the bound is $0.2$; calculus gives the exact value $\int_0^1 g_{100} = 1 - \frac{\ln 101}{100} \approx 0.95385$.

> **Solution 12.3**
>
> (a) On $[0, 1]$, $0 \le \frac{x^n}{1 + x^2} \le x^n$, so $0 \le \int_0^1 \frac{x^n}{1 + x^2}\,dx \le \frac{1}{n + 1} \to 0$. (The convergence of the integrands is not uniform, since at $x = 1$ they equal $\frac12$; as in Worked example 12.4, a direct estimate suffices.)
>
> (b) Integrate by parts (Theorem 10.13) with $\big(\frac{x^{n+1}}{n+1}\big)' = x^n$:
>
> $\displaystyle \int_0^1 x^n g(x)\,dx = \Big[\frac{x^{n+1}}{n + 1}g(x)\Big]_0^1 - \frac{1}{n+1}\int_0^1 x^{n+1} g'(x)\,dx = \frac{g(1)}{n + 1} - \frac{1}{n + 1}\int_0^1 x^{n+1}g'(x)\,dx .$
>
> Multiply by $n$: $n\int_0^1 x^n g = \frac{n}{n+1}g(1) - \frac{n}{n+1}\int_0^1 x^{n+1}g'$. Let $K = \max_{[0,1]}\lvert g' \rvert$ (Min–Max theorem). Then $\big\lvert \int_0^1 x^{n+1}g' \big\rvert \le K\int_0^1 x^{n+1} = \frac{K}{n+2} \to 0$, while $\frac{n}{n+1} \to 1$. By the limit laws, $n\int_0^1 x^n g \to g(1)$. Intuitively, $n x^n$ on $[0, 1]$ is a kernel of total mass $\frac{n}{n+1} \to 1$ that piles up at $x = 1$.
>
> (c) $n\int_0^1 x^n(1 + x)\,dx = \frac{n}{n + 1} + \frac{n}{n + 2} \to 1 + 1 = 2 = g(1)$. For $n = 10$ the value is $\frac{10}{11} + \frac{10}{12} \approx 1.7424$.

> **Solution 12.4**
>
> (a) $x^2\sin(nx)$ is odd (even times odd), so its integral over $[-\pi, \pi]$ is 0. For the other part, integrate by parts with $\big(-\frac{\cos(nx)}{n}\big)' = \sin(nx)$:
>
> $\displaystyle \int_{-\pi}^{\pi} x\sin(nx)\,dx = \Big[-\frac{x\cos(nx)}{n}\Big]_{-\pi}^{\pi} + \frac1n\int_{-\pi}^{\pi}\cos(nx)\,dx = -\frac{\pi(-1)^n + \pi(-1)^n}{n} + 0 = \frac{2\pi(-1)^{n+1}}{n} .$
>
> So $I_n = \frac{2\pi(-1)^{n+1}}{n}$ and $\lvert I_n \rvert = \frac{2\pi}{n} \approx \frac{6.283}{n}$.
>
> (b) $f(\pi) = \pi^2 + \pi$ and $f(-\pi) = \pi^2 - \pi > 0$, so $\lvert f(\pi) \rvert + \lvert f(-\pi) \rvert = 2\pi^2$. With $f'(x) = 2x + 1$, which changes sign at $-\frac12$, and the antiderivative $x^2 + x$:
>
> $\displaystyle K = -\big[x^2 + x\big]_{-\pi}^{-1/2} + \big[x^2 + x\big]_{-1/2}^{\pi} = \Big(\pi^2 - \pi + \frac14\Big) + \Big(\pi^2 + \pi + \frac14\Big) = 2\pi^2 + \frac12 .$
>
> The bound is $\frac{4\pi^2 + 1/2}{n} \approx \frac{39.98}{n}$, about six times $\lvert I_n \rvert$. It is crude but has the right rate $\frac1n$.
>
> (c) Theorem 12.2 needs functions converging uniformly. But $\sin(nx)f(x)$ has no limit at most points: at $x = \frac\pi2$, $\sin(n\pi/2)$ runs through $1, 0, -1, 0, \ldots$ and $f(\frac\pi2) \ne 0$. There is no limit function to integrate. The integrals tend to 0 by cancellation, which integration by parts makes visible.

> **Solution 12.5**
>
> Step 1. With $M_j = 3^{-j}$, the tail after $M$ terms is $\sum_{j > M} 3^{-j} = \frac{3^{-(M+1)}}{1 - 1/3} = \frac{3^{-M}}{2}$. We need $\frac{3^{-M}}{2} < \frac{\varepsilon}{3} = 0.01$, that is, $3^M > 50$. Since $3^3 = 27$ and $3^4 = 81$, the smallest is $M = 4$ (tail $\frac{1}{162} \approx 0.00617$).
>
> Step 2. $f_4'(x) = -\sum_{j=1}^{4} (2/3)^j\sin(2^j x)$, so $\lvert f_4' \rvert \le L = \frac23 + \frac49 + \frac8{27} + \frac{16}{81} = \frac{54 + 36 + 24 + 16}{81} = \frac{130}{81} \approx 1.6049$. By Theorem 9.19, $\lvert f_4(x) - f_4(c) \rvert \le L\lvert x - c \rvert < 0.01$ when $\lvert x - c \rvert < \delta = \frac{0.01}{L} = \frac{0.81}{130} \approx 0.006231$.
>
> Step 3. For $\lvert x - c \rvert < 0.006231$: $\lvert f(x) - f(c) \rvert \le \lvert f(x) - f_4(x) \rvert + \lvert f_4(x) - f_4(c) \rvert + \lvert f_4(c) - f(c) \rvert < 0.01 + 0.01 + 0.01 = 0.03$, at every $c$.

> **Solution 12.6**
>
> (a) Let $\varepsilon > 0$. Choose $M$ with $\lvert f_M(y) - f(y) \rvert < \frac\varepsilon3$ for all $y \in S$. Since $f_M$ is uniformly continuous, there is $\delta > 0$ with $\lvert f_M(x) - f_M(c) \rvert < \frac\varepsilon3$ for *all* $x, c \in S$ with $\lvert x - c \rvert < \delta$. For such $x, c$ the three-term estimate of Theorem 12.1 gives $\lvert f(x) - f(c) \rvert < \varepsilon$. Here $\delta$ does not depend on $c$, which is uniform continuity.
>
> (b) The partial sum $f_n(x) = \sum_{j\le n} \sin(jx)/j^2$ has $\lvert f_n' \rvert \le H_n = \sum_{j \le n} 1/j$, so it is Lipschitz (Theorem 9.19), hence uniformly continuous (Theorem 8.11). The M-test with $M_j = 1/j^2$ gives uniform convergence on $\mathbb{R}$. By (a) the sum is uniformly continuous on $\mathbb{R}$. (Worked example 12.1 found one explicit $\delta$.)

> **Solution 12.7**
>
> (a) On $(-\frac1n, \frac1n)$, $g_n'(x) = nx$; on $\frac1n < \lvert x \rvert \le 1$, $g_n'(x) = \operatorname{sgn} x$. At $x = \frac1n$ both formulas give the value $\frac{1}{2n} + \frac{1}{2n} = \frac1n$, so $g_n$ is continuous there; the left derivative (from the quadratic piece) is $n\cdot\frac1n = 1$ and the right derivative is $1$. Since $g_n$ is continuous at $\frac1n$ and both pieces are differentiable up to it, the difference quotients from each side converge to the one-sided derivatives (MVT on each side), which agree, so $g_n'(\frac1n) = 1$. By symmetry $g_n'(-\frac1n) = -1$. The derivative $nx$ on the middle piece meets the values $\pm1$ continuously, so $g_n'$ is continuous.
>
> (b) For $\lvert x \rvert \le \frac1n$: $g_n(x) - \lvert x \rvert = \frac n2 x^2 - \lvert x \rvert + \frac{1}{2n} = \frac n2\big(\lvert x \rvert - \frac1n\big)^2$, which lies between 0 and its value $\frac{1}{2n}$ at $x = 0$. Outside, the difference is 0. So the supremum is $\frac{1}{2n}$.
>
> (c) For $x \ne 0$, once $\frac1n < \lvert x \rvert$ we have $g_n'(x) = \operatorname{sgn} x$; and $g_n'(0) = 0$. So $g_n' \to \operatorname{sgn}$ pointwise. That limit is discontinuous, so by Theorem 12.1 the convergence of the continuous $g_n'$ is not uniform: the second hypothesis of Theorem 12.5 fails, as it must, since $\lvert x \rvert$ is not differentiable at 0.

> **Solution 12.8**
>
> (a) Let $L = \lim f_n(c)$. The limit $g$ is continuous by Theorem 12.1. Define $f(x) = L + \int_c^x g$, where $\int_c^x g$ means $-\int_x^c g$ if $x < c$. Since $\int_c^x g = \int_a^x g - \int_a^c g$, FTC part 2 shows that $f$ is differentiable with $f' = g$, continuous. By FTC part 1, $f_n(x) = f_n(c) + \int_c^x f_n'$. Subtracting, for every $x \in [a, b]$,
>
> $\displaystyle \lvert f_n(x) - f(x) \rvert \le \lvert f_n(c) - L \rvert + \Big\lvert \int_c^x (f_n' - g) \Big\rvert \le \lvert f_n(c) - L \rvert + (b - a)\sup_{[a,b]}\lvert f_n' - g \rvert .$
>
> The right side does not depend on $x$ and tends to 0. So $f_n \to f$ uniformly on $[a, b]$.
>
> (b) On $\mathbb{R}$ let $f_n(x) = x/n$. Then $f_n' = \frac1n \to 0$ uniformly and $f_n(0) = 0$ converges, and $f_n \to 0$ pointwise; but $\sup_{\mathbb{R}} \lvert x/n \rvert = \infty$ for every $n$, so the convergence is not uniform. The bound in (a) used the length $b - a$, which is infinite here.

> **Solution 12.9**
>
> (a) By Worked example 12.8, $\sum_{j\ge1} j^2x^j = \frac{x(1 + x)}{(1 - x)^3}$ for $\lvert x \rvert < 1$. At $x = \frac13$: $\frac{(1/3)(4/3)}{(2/3)^3} = \frac49\cdot\frac{27}{8} = \frac32$. Check: the first three terms give $\frac13 + \frac49 + \frac9{27} \approx 1.1111$, and the first 40 terms give $1.500000$ to six decimals.
>
> (b) Differentiate $\frac{1}{1-x} = \sum_{j\ge0} x^j$ twice (Corollary 12.11): $\frac{2}{(1 - x)^3} = \sum_{j \ge 2} j(j - 1)x^{j-2} = \sum_{j\ge0}(j + 2)(j + 1)x^j$, shifting the index by 2. At $x = -\frac12$: $\frac{2}{(3/2)^3} = \frac{16}{27} \approx 0.59259$.
>
> (c) $a_j = \frac{1}{(j+1)^2}$ and $\lvert a_j \rvert^{1/j} = \big((j+1)^{1/j}\big)^{-2} \to 1$ (since $(j+1)^{1/j} = ((j+1)^{1/(j+1)})^{(j+1)/j}$ lies between $1$ and $(j+1)^{2/(j+1)}$ for $j \ge 1$, which tends to 1), so $\rho = 1$. By Corollary 12.11, $f^{(5)}(0) = 5!\,a_5 = \frac{120}{36} = \frac{10}{3}$.

> **Solution 12.10**
>
> (a) For $\lvert t \rvert \le r$, $\lvert (-1)^j t^{2j} \rvert \le r^{2j} = M_j$ and $\sum r^{2j} = \frac{1}{1 - r^2}$ converges, so the M-test gives uniform convergence on $[-r, r]$. The series is geometric with ratio $-t^2$, so its sum is $\frac{1}{1 - (-t^2)} = \frac{1}{1 + t^2}$. (We use the M-test directly because the coefficients $1, 0, -1, 0, \ldots$ have no limit of $\lvert a_m \rvert^{1/m}$, so Theorem 11.1 in its limit form does not apply.)
>
> (b) Let $0 < \lvert x \rvert < 1$ and take $r = \lvert x \rvert$. By (a) and Corollary 12.3 on the interval between 0 and $x$, using $\int_0^x t^{2j}\,dt = \frac{x^{2j+1}}{2j+1}$, we get $F(x) = \sum_{j\ge0}(-1)^j\frac{x^{2j+1}}{2j+1}$. (For $x = 0$ both sides are 0.)
>
> (c) At $x = \frac12$ the terms $\frac{(1/2)^{2j+1}}{2j+1}$ decrease to 0 and alternate in sign, so by Theorem 6.13 the error after stopping is at most the first omitted term. The terms are $0.5$, $\frac{1}{24} \approx 0.0416667$, $\frac{1}{160} = 0.00625$, $\frac{1}{896} \approx 0.0011161$, $\frac{1}{4608} \approx 0.0002170$, $\frac{1}{22528} \approx 0.0000444$. Stopping after five terms: $F(\frac12) \approx 0.5 - 0.0416667 + 0.00625 - 0.0011161 + 0.0002170 = 0.4636843$, with error at most $0.0000444 < 10^{-4}$. The calculus value $0.4636476$ differs by $0.0000367$.

> **Solution 12.11**
>
> (a) Let $h(x) = E(x)E(-x)$. By the product and chain rules and $E' = E$, $h'(x) = E(x)E(-x) + E(x)\cdot\big(-E(-x)\big) = 0$. By Theorem 9.16 on the interval $\mathbb{R}$, $h$ is constant, equal to $h(0) = E(0)^2 = 1$.
>
> (b) By (a), $E(x) \ne 0$ for every $x$. $E$ is differentiable, hence continuous, and $E(0) = 1 > 0$. If $E(x_0) < 0$ for some $x_0$, the intermediate value theorem (Theorem 8.4) on the interval between 0 and $x_0$ would give a zero of $E$. So $E > 0$.
>
> (c) Fix $y$ and let $k(x) = E(x + y)E(-x)$. Then $k'(x) = E(x + y)E(-x) - E(x + y)E(-x) = 0$, so $k(x) = k(0) = E(y)$. Multiply by $E(x)$ and use (a): $E(x + y) = E(x + y)E(-x)E(x) = E(y)E(x)$.

> **Solution 12.12**
>
> (a) Let $f$ be the common sum on $(-r, r)$. Corollary 12.11 applies to each series on $(-r, r)$, because each has radius at least $r$ and the derivatives of $f$ at $0$ depend only on the values of $f$ near $0$. It gives $k!\,a_k = f^{(k)}(0) = k!\,b_k$, so $a_k = b_k$ for every $k$.
>
> (b) $f(-x) = \sum_j a_j(-x)^j = \sum_j (-1)^j a_j x^j$, a power series with coefficients $(-1)^j a_j$ and the same radius. If $f(-x) = f(x)$ on $(-r, r)$, then by (a) $(-1)^j a_j = a_j$ for all $j$. For odd $j$ this says $-a_j = a_j$, so $a_j = 0$.

> **Solution 12.13**
>
> (a) On $[-1, 1]$, $\lvert x^j/j^2 \rvert \le 1/j^2$ and $\sum 1/j^2$ converges, so the M-test gives uniform convergence on $[-1, 1]$. The partial sums are polynomials, so $f$ is continuous on $[-1, 1]$ by Theorem 12.1.
>
> (b) The derived series is $\sum_{j\ge1} x^{j-1}/j$. At $x = 1$ it is the harmonic series, which diverges (Theorem 6.1). At $x = -1$ it is $\sum (-1)^{j-1}/j$, which converges by the alternating series test (Theorem 6.11).
>
> (c) The radius is 1, so Theorem 12.10 gives $f'(x) = \sum_{j \ge 1} x^{j-1}/j$ on the open interval $(-1, 1)$ only.
>
> (d) For $0 < x < 1$ every term $x^{j-1}/j$ is positive, so each partial sum is at most the full sum: $f'(x) \ge p_N(x) = \sum_{j=1}^N x^{j-1}/j$. Given any $B$, choose $N$ with $H_N = \sum_{j\le N} 1/j > B + 1$ (possible since the harmonic series diverges). The polynomial $p_N$ is continuous with $p_N(1) = H_N$, so $p_N(x) > B$ for $x < 1$ close enough to 1, and then $f'(x) > B$. Hence $f'$ is unbounded on $(0, 1)$, although $f$ is continuous on $[-1, 1]$: uniform convergence of a series does not tame its derivative at the edge.

> **Solution 12.14**
>
> (a) $\int_{-1}^1 (1 - x^2)\,dx = 2(1 - \frac13) = \frac43$, $\int_{-1}^1 (1 - x^2)^2\,dx = 2(1 - \frac23 + \frac15) = \frac{16}{15}$, and since $(1 - x^2)^3 = 1 - 3x^2 + 3x^4 - x^6$, $\int_{-1}^1 (1 - x^2)^3\,dx = 2(1 - 1 + \frac35 - \frac17) = \frac{32}{35}$. So $c_1 = \frac34 < 1$, $c_2 = \frac{15}{16} \approx 0.9375 < \sqrt2 \approx 1.4142$, $c_3 = \frac{35}{32} \approx 1.0938 < \sqrt3 \approx 1.7321$.
>
> (b) $\sqrt{21}(3/4)^{21} \approx 0.010899$ and $\sqrt{22}(3/4)^{22} \approx 0.008367$, and the sequence decreases for these $n$ (its ratio $\sqrt{(n+1)/n}\cdot\frac34$ is below 1 for $n \ge 2$). So the smallest $n$ is 22.
>
> (c) For $\frac12 \le \lvert x \rvert \le 1$, $0 \le 1 - x^2 \le \frac34$, with equality at $\lvert x \rvert = \frac12$, and $u \mapsto c_n u^n$ is increasing for $u \ge 0$. So the maximum is $Q_n(\frac12) = c_n(3/4)^n$. Now $Q_{19}(\frac12) \approx 2.50741 \times 0.0042283 \approx 0.010602 > 0.01$ and $Q_{20}(\frac12) \approx 2.57010 \times 0.0031712 \approx 0.008150 < 0.01$; since $Q_n(\frac12)$ decreases in $n$ here, the answer is $n = 20$, slightly earlier than the 22 from the bound, because $c_n \approx 0.57\sqrt n$ rather than $\sqrt n$.

> **Solution 12.15**
>
> (a) Rescale with $a = 0$, $b = 4$: $h(u) = f(4u) = 2\sqrt u$, so $h(0) = 0$ and $h(1) = 2$. Then $g(u) = h(u) - h(0) - u(h(1) - h(0)) = 2\sqrt u - 2u$, and $g(0) = g(1) = 0$.
>
> (b) For $0 < u < 1$, $g'(u) = \frac{1}{\sqrt u} - 2$, which is zero at $u = \frac14$, positive before and negative after. So the maximum is $g(\frac14) = 1 - \frac12 = \frac12$. Also $g \ge 0$ on $[0, 1]$, since $\sqrt u \ge u$ there.
>
> (c) Since $0 \le g \le \frac12$, $\lvert g(u) - \frac14 \rvert \le \frac14$. Undo the reductions: $\tilde p(u) = \frac14 + 0 + 2u$ is within $\frac14$ of $h$, and $P(x) = \tilde p(x/4) = \frac14 + \frac x2$ is within $\frac14$ of $\sqrt x$ on $[0, 4]$. Directly: $\sqrt x - \frac x2 - \frac14 = \frac14 - \frac12(\sqrt x - 1)^2$, and for $x \in [0, 4]$, $(\sqrt x - 1)^2 \in [0, 1]$, so the difference lies in $[-\frac14, \frac14]$. It equals $\frac14$ at $x = 1$ and $-\frac14$ at $x = 0$ and $x = 4$.

> **Solution 12.16**
>
> By linearity, $\int_0^1 fP = 0$ for every polynomial $P$. By Theorem 12.12 choose polynomials $P_n \to f$ uniformly on $[0, 1]$. With $C = \max\lvert f \rvert$, $\lvert f P_n - f^2 \rvert = \lvert f \rvert\,\lvert P_n - f \rvert \le C\sup\lvert P_n - f \rvert$, so $fP_n \to f^2$ uniformly. By Theorem 12.2, $0 = \int_0^1 fP_n \to \int_0^1 f^2$, so $\int_0^1 f^2 = 0$. Since $f^2$ is continuous and non-negative, Theorem 10.10 gives $f^2 = 0$, hence $f = 0$ on $[0, 1]$.

> **Solution 12.17**
>
> (a) Suppose $P_n \to \sin$ uniformly on $\mathbb{R}$, and pick $n$ with $\lvert P_n(x) - \sin x \rvert < \frac12$ for all $x$. Then $\lvert P_n \rvert < \frac32$ on $\mathbb{R}$. A polynomial $p(x) = a_d x^d + \cdots + a_0$ with $d \ge 1$ and $a_d \ne 0$ is unbounded: for $\lvert x \rvert \ge 1$, $\lvert p(x) \rvert \ge \lvert a_d \rvert\lvert x \rvert^d - (\lvert a_{d-1} \rvert + \cdots + \lvert a_0 \rvert)\lvert x \rvert^{d-1}$, which tends to $\infty$. So $P_n$ is a constant $c$. Then $\lvert c - 1 \rvert < \frac12$ (at $x = \frac\pi2$) and $\lvert c + 1 \rvert < \frac12$ (at $x = -\frac\pi2$), so $2 = \lvert (c + 1) - (c - 1) \rvert < 1$, a contradiction.
>
> (b) Each polynomial is continuous on $[0, 1]$, hence bounded on $(0, 1)$. A uniform limit of bounded functions is bounded (Exercise 11.11(a)). But $1/x$ is unbounded on $(0, 1)$.
>
> (c) In (a) the interval is not bounded; in (b) it is not closed, and $1/x$ does not extend continuously to $[0, 1]$. The proof of Theorem 12.12 used a closed bounded interval in two essential ways: to get the maximum $C$ (Min–Max theorem) and to get uniform continuity (Theorem 8.10). The rescaling to $[0, 1]$ also needs both endpoints to be finite real numbers.

## 12.9 Summary

This chapter answered the three questions of Chapter 11. Each is an interchange of two limits, and uniform convergence is what makes the interchange legal. For continuity and integrals, uniform convergence of the functions is enough. For derivatives it is not, because differentiation magnifies fast small wiggles; the hypothesis must be uniform convergence of the derivatives. All three proofs are short: an $\varepsilon/3$ argument, the bound $(b - a)d_n$, and the FTC, which turns a derivative question into an integral question.

Power series are the main beneficiaries. On every closed interval strictly inside the radius of convergence, the M-test with $M_j = \lvert a_j \rvert r^j$ gives uniform convergence, and the same holds for the derived series. So inside its radius a power series is continuous, can be differentiated and integrated term by term, has derivatives of every order, and is the Taylor series of its own sum: $k!\,a_k = f^{(k)}(x_0)$. At the endpoints anything can happen.

Finally, the Weierstrass Approximation Theorem shows that polynomials, which are what power series are built from, approximate every continuous function on a closed bounded interval uniformly. The proof averages $f$ against polynomial kernels $Q_n = c_n(1 - x^2)^n$ that concentrate at 0 like a delta function, using uniform continuity of $f$ for the nearby part and the decay of $Q_n$ for the far part.

- Uniform limits of continuous functions are continuous (Theorem 12.1); a discontinuous limit proves non-uniform convergence.
- If $f_n \to f$ uniformly on $[a, b]$, then $\int_a^b f_n \to \int_a^b f$, with error at most $(b - a)\sup\lvert f_n - f \rvert$ (Theorem 12.2). Without uniform convergence, try direct estimates (Worked example 12.4, Theorem 12.4).
- If $f_n \to f$ pointwise and $f_n' \to g$ uniformly, with $f_n$ continuously differentiable, then $f' = g$ (Theorem 12.5). Uniform convergence of $f_n$ alone proves nothing about derivatives.
- A power series converges uniformly on $[x_0 - r, x_0 + r]$ for every $r < \rho$ (Theorem 12.7), and inside the radius it may be differentiated and integrated term by term (Theorem 12.10), infinitely often, with $k!\,a_k = f^{(k)}(x_0)$ (Corollary 12.11).
- Every continuous function on $[a, b]$ is a uniform limit of polynomials (Theorem 12.12); the interval must be closed and bounded.

## Sources

Course: MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, taught by Casey Rodriguez: [https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/](https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/).

- Lecture 25, "Power Series and the Weierstrass Approximation Theorem" (lecture notes): Question 1 and the three pointwise counterexamples; Theorem 2 with its $\varepsilon/3$ proof (Theorem 12.1; the notes' sign typo is corrected); Theorem 3 and Remark 4 (Theorem 12.2); Theorem 5 and its FTC proof (Theorem 12.5); Theorem 6 and its M-test proof (Theorem 12.7); Theorem 7 (Theorem 12.10); Remark 8 on the radius of the derived series and $k!\,a_k$ (Lemma 12.9 discussion and Corollary 12.11); Remark 9 and Theorem 10 (Theorem 12.12); the reduction to $f(0) = f(1) = 0$ (Lemma 12.13); Theorem 11 on the kernels $Q_n$, with the Bernoulli estimate $c_n < \sqrt n$ (Theorem 12.14); the proof of the approximation theorem with $\varepsilon/(8C)$ (Section 12.7, Step 4).
- Lecture 25 (video transcript): the restated M-test and the continuity of Weierstrass's function; the picture of closed intervals strictly inside the radius; the remark that term-by-term differentiation and integration are interchanges of limits; the lecture's computation of the radius of the derived series; "every power series is the Taylor series of a function"; the comment on Lebesgue integration and 18.102; analytic functions as a small class; the rescaling remark for $[a, b]$; the delta-function intuition for $Q_n$ and the derivative proof of $(1 - x^2)^n \ge 1 - nx^2$; the binomial expansion showing that $P_n$ is a polynomial; the "writing 1 or 0" remark.
- Final Assignment, Problem 6(b) (Worked example 12.4) and Problem 6(c) (Theorem 12.4, Exercise 12.4 adapted).
- Earlier chapters of this book for results used here: Chapter 11 (uniform convergence, the largest gap $d_n$, Theorem 11.1, the M-test Theorem 11.7, Exercise 11.11), Chapter 10 (Theorems 10.6, 10.7, 10.9, 10.10, 10.12, 10.13, 10.15 and Lemma 10.14), Chapter 9 (Theorems 9.16, 9.19, 9.23), Chapter 8 (Theorems 8.2, 8.4, 8.10, 8.11), Chapters 4 to 6 (limit laws, Theorem 5.1, root test, alternating series), Chapter 1 (Bernoulli's inequality).

Supplementary reading:

- J. Lebl, *Basic Analysis: Introduction to Real Analysis*, Section 6.2 "Interchange of limits" (the course's reading): Theorem 6.2.2 (continuity), Theorem 6.2.4 and Example 6.2.5 (integrals; Worked example 12.2 is modelled on Example 6.2.5 with new numbers), Example 6.2.8 (the $\sin(nx)/n$ idea behind $\sin(n^2x)/n$), Theorem 6.2.10 and its unbounded-interval remark (Exercise 12.8), Proposition 6.2.11 and Corollaries 6.2.12 and 6.2.13 (power series), Example 6.2.14 (the exponential function), Example 6.2.15 (Worked example 12.8), Exercise 6.2.1 (Exercise 12.7 adapted; Worked example 12.5).
- Author-created material: Worked examples 12.1, 12.3, 12.6, 12.7, 12.9 to 12.13, the tent-function error table, and Exercises 12.1 to 12.3, 12.5, 12.6 and 12.9 to 12.17 are original. Facts marked "Beyond the course" (the value $\pi^3/32$, $\pi^2/6$, $\ln 2$, $\arctan\frac12$, Abel's theorem, $c_n\sqrt{\pi/n} \to 1$, Bernstein polynomials, Chebyshev approximation, Stone–Weierstrass) are standard results not proved in 18.100A and are used only as numerical checks or pointers.
