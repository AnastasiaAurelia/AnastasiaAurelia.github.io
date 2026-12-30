## 20.1 Why the chain rule fails for prices

Suppose a stock price $P_t$ grows at an expected rate of $\mu$ per year and is buffeted by noise of size $\sigma$. Chapter 17 modelled such a price as geometric Brownian motion, written informally as

$$
\frac{dP_t}{P_t} = \mu\,dt + \sigma\,dB_t ,
$$

where $B_t$ is a standard Brownian motion. Ordinary calculus says that $d\ln P = dP/P$. If that were true here, the log price would grow at rate $\mu$, and the typical (median) price after $T$ years would be $P_0e^{\mu T}$. It is not. The median price is $P_0e^{(\mu - \sigma^2/2)T}$, smaller by a factor that becomes enormous for volatile assets held for a long time. With $\mu = 0.05$ and $\sigma = 0.40$ the median price *falls* even though the expected price rises. Something in ordinary calculus has broken.

The same thing happens in trading. If you hold $a(t)$ shares of an asset whose price moves like Brownian motion, your gain over $[0, T]$ should be "$\int_0^T a(t)\,dB_t$". But a Brownian path has no derivative (Chapter 13, Section 13.8), so $dB_t = B'(t)\,dt$ makes no sense, and the integral needs a new definition. When the holding is $a(t) = B_t$ itself, ordinary calculus suggests $\int_0^T B_t\,dB_t = \tfrac12B_T^2$. The correct answer, as we will prove, is $\tfrac12B_T^2 - \tfrac12T$.

Lectures 24 and 25 of 18.642 build the calculus that repairs these failures. Dr. Kempthorne opens Lecture 24 by describing stochastic calculus as extending ordinary calculus to integrals with respect to Brownian motion, with "extensions of the formulas that accommodate the randomness" of the increments. The chapter follows his order:

- the infinitesimal behaviour of Brownian motion with drift, which explains where the extra terms come from (Section 20.2);
- the Itô integral, built from step functions, and its key properties, including the Itô isometry (Sections 20.3 and 20.4);
- Itô's formula, the chain rule of stochastic calculus, and its first applications (Section 20.5);
- geometric Brownian motion and the lognormal model of prices (Section 20.6);
- stochastic differential equations, the existence and uniqueness theorem, coefficient matching and the Ornstein–Uhlenbeck process (Section 20.7);
- the Black–Scholes differential equation, derived by hedging (Section 20.8);
- the heat equation, the simplest PDE of this type, and its link to Brownian motion (Section 20.9).

The single idea behind all of it is that the squared increments of Brownian motion do not vanish: over a short time $dt$, $(dB_t)^2$ behaves like $dt$, not like zero. Chapter 13 proved the precise version (quadratic variation, Theorem 13.7). This chapter shows what follows from it.

## 20.2 Brownian motion with drift, one step at a time

### The process and its increment

Let $\{B(t), t \ge 0\}$ be a standard Brownian motion with $B(0) = 0$: its increments over disjoint intervals are independent, and $B(t) - B(s) \sim N(0, t - s)$ for $s < t$ (Chapter 12). **Brownian motion with drift** is

$$
X(t) = \mu t + \sigma B(t), \qquad t \ge 0 ,
$$

where $\mu$ is the **drift parameter** and $\sigma^2$ the **variance parameter** ($\sigma > 0$ is the volatility). Like $B$, it has independent increments, and the variance of an increment is proportional to the length of the time interval.

The lecture focuses on one step: what happens between time $t$ and time $t + \Delta t$, given the present value $X(t) = x$? Expand:

$$
\begin{aligned}
X(t + \Delta t) &= \mu(t + \Delta t) + \sigma B(t + \Delta t)\\
&= [\mu t + \sigma B(t)] + \mu\Delta t + \sigma[B(t + \Delta t) - B(t)]\\
&= X(t) + \mu\Delta t + \sigma\,\Delta B(t) ,
\end{aligned}
$$

with $\Delta B(t) = B(t + \Delta t) - B(t)$. (The slide prints the last bracket as $B(t + \Delta t) - B(\Delta t)$; Dr. Kempthorne corrects this typo in the video.) So the increment is

$$
\Delta X = X(t + \Delta t) - X(t) = \mu\,\Delta t + \sigma\,\Delta B(t) .
$$

Because $\Delta B(t) \sim N(0, \Delta t)$ and is independent of everything up to time $t$, the increment given $X(t) = x$ is *exactly* normal:

$$
E[\Delta X] = \mu\Delta t, \qquad \mathrm{Var}[\Delta X] = \sigma^2\Delta t, \qquad \Delta X \sim N(\mu\Delta t, \sigma^2\Delta t) .
$$

### Which terms survive as the step shrinks

Now look at powers of the increment. For any random variable, $E[Y^2] = \mathrm{Var}[Y] + (E[Y])^2$, so

$$
E[(\Delta X)^2 \mid X(t) = x] = \sigma^2\Delta t + (\mu\Delta t)^2 = \sigma^2\Delta t + o(\Delta t) .
$$

The symbol $o(\Delta t)$ ("little o of $\Delta t$") stands for any quantity $r(\Delta t)$ with $r(\Delta t)/\Delta t \to 0$ as $\Delta t \to 0$. Here $(\mu\Delta t)^2/\Delta t = \mu^2\Delta t \to 0$, so the squared drift is negligible *compared with the step length*, while $\sigma^2\Delta t$ is not.

Higher powers are all negligible. For $c > 2$, $E[|\Delta X|^c] = o(\Delta t)$. For example, a normal variable with mean $m$ and variance $v$ has fourth moment $m^4 + 6m^2v + 3v^2$; with $m = \mu\Delta t$ and $v = \sigma^2\Delta t$ every term contains at least $(\Delta t)^2$, so dividing by $\Delta t$ and letting $\Delta t \to 0$ gives 0.

This is the crucial asymmetry between ordinary and stochastic calculus. For a smooth function $g$, the increment $\Delta g \approx g'(t)\Delta t$ is of order $\Delta t$, and $(\Delta g)^2$ is of order $(\Delta t)^2$: negligible. For Brownian motion the increment is of order $\sqrt{\Delta t}$ (its standard deviation), and so its square is of order $\Delta t$: *not* negligible. The lecture's note is "As $\Delta t \searrow 0$, ignore terms of $o(\Delta t)$". What remains are the terms of order $\Delta t$ and the random terms of order $\sqrt{\Delta t}$.

> **Key idea: the multiplication table of stochastic calculus**
>
> Keep terms of order $dt$, discard terms of order $o(dt)$. Since $E[(dB)^2] = dt$, and the fluctuations of $(dB)^2$ around $dt$ (each of size comparable to $dt$, with mean zero) cancel almost completely when many steps are added, as made precise in Section 20.5, the bookkeeping rules are
>
> $dt\cdot dt = 0, \qquad dt\cdot dB = 0, \qquad dB\cdot dB = dt .$
>
> For $dX = \mu\,dt + \sigma\,dB$ this gives $dX\cdot dX = \sigma^2\,dt$.

The middle rule holds because $\Delta t\cdot\Delta B$ has standard deviation $(\Delta t)^{3/2}$, which is $o(\Delta t)$. The last rule is the infinitesimal form of quadratic variation: Theorem 13.7 says that $\sum(\Delta B)^2$ over a fine partition of $[0, T]$ converges to $T$, which is what "adding up $dB\cdot dB = dt$" gives.

> **Worked example 20.1: one trading day**
>
> Take a log price with drift $\mu = 0.08$ per year and volatility $\sigma = 0.20$ per $\sqrt{\text{year}}$, and one trading day $\Delta t = 1/252$ year.
>
> *Mean and variance.* $E[\Delta X] = 0.08/252 = 0.000317$ and $\mathrm{Var}[\Delta X] = 0.04/252 = 0.0001587$, a standard deviation of $\sqrt{0.0001587} = 0.0126$. The daily noise is about 40 times the daily drift.
>
> *Second moment.* $E[(\Delta X)^2] = 0.0001587 + 0.000317^2 = 0.0001588$. The squared-drift part is a fraction $\mu^2\Delta t/\sigma^2 = 0.0064/(0.04\times 252) = 0.000635$ of the variance part: already invisible at one day, and it shrinks further with $\Delta t$.
>
> *Fourth moment.* $E[(\Delta X)^4] = m^4 + 6m^2v + 3v^2 = 7.57\times 10^{-8}$, and divided by $\Delta t$ this is $1.9\times 10^{-5}$, compared with $E[(\Delta X)^2]/\Delta t = 0.04$. Over one day the fourth power already contributes about two thousand times less per unit time, and the ratio goes to zero as $\Delta t \to 0$.

### Differential notation, and the need for a new integral

In differential notation the course writes Brownian motion with drift as

$$
dX(t) = \mu\,dt + \sigma\,dB(t), \qquad\text{meaning}\qquad X_t = X_0 + \int_0^t \mu\,ds + \int_0^t \sigma\,dB_s .
$$

With constant $\mu$ and $\sigma$ both integrals are easy: the first is $\mu t$, and "summing" the increments of $B$ over $[0, t]$ gives $\sigma[B(t) - B(0)] = \sigma B(t)$. So $X_t = X_0 + \mu t + \sigma B_t$, as it should be.

The interesting models let the drift and volatility depend on the current state and time,

$$
dX_t = \mu(X_t, t)\,dt + \sigma(X_t, t)\,dB_t, \qquad X_t = X_0 + \int_0^t \mu(X_s, s)\,ds + \int_0^t \sigma(X_s, s)\,dB_s .
$$

Such a process is an **Itô process**. The slide adds in parentheses that this "requires definition of Ito integrals", and a student asked exactly that in Lecture 24: the first integral is an ordinary Riemann integral along each path, but what is the second? Answering that question is the business of the next two sections.

## 20.3 The Itô integral

### The probability model

To integrate random functions against Brownian motion we need to say precisely what may depend on what. The course uses the standard framework $(\Omega, \{\mathcal{F}_t\}, P)$:

- $\Omega = \{\omega\}$ is the set of all possible paths; one outcome $\omega$ is one entire Brownian path, and $B_t(\omega)$ is the value of that path at time $t$;
- $\mathcal{F}_t$, the **filtration**, is the collection of events that are decided by the path up to time $t$, that is, by $\{B_s, s \le t\}$; it is "the information set up to time $t$";
- $P$ is the probability measure: for every event $A$ in $\mathcal{F}_t$, $P(A)$ is well defined.

In the video the lecturer draws one path, then a second that agrees with it up to time $t$ and then goes elsewhere: an event in $\mathcal{F}_t$ cannot tell these two apart. A random variable $Y$ is **$\mathcal{F}_t$-measurable** if its value is determined by the path up to time $t$. Chapter 5 (Section 5.5) introduced filtrations and conditional expectation for discrete time; nothing new is needed here except continuous time.

An integrand $f(\omega, s)$ is **adapted** (the course also says *nonanticipating*) if for each $s$ the value $f(\omega, s)$ is $\mathcal{F}_s$-measurable: it may use the past and present of the path, never its future. A trading strategy has exactly this property, since you must choose today's holding without seeing tomorrow's price.

The goal is to define

$$
I(f)(\omega) = \int_0^T f(\omega, s)\,dB_s(\omega)
$$

path by path. Since the path is random, $I(f)$ is a random variable, and we will want its expectation and variance. The course builds it in four cases, each extending the last.

### Cases 1 and 2: deterministic step functions

**Case 1.** If $f \equiv 1$, the integral sums all the increments of $B$ over $[0, T]$, and the sum telescopes:

$$
I(f) = \int_0^T dB_s = B_T - B_0 = B_T, \qquad E[I(f)] = 0, \quad \mathrm{Var}[I(f)] = T .
$$

If $f(s) = \mathbf{1}(a < s \le b)$, the indicator of a time interval (1 inside, 0 outside), only the increments in $(a, b]$ count: $I(f) = B_b - B_a$, with mean 0 and variance $b - a$.

**Case 2.** Let $0 = t_0 < t_1 < \cdots < t_n = T$ be a partition and let $f$ be a **step function** that takes the constant value $a_i \in \mathbb{R}$ on $(t_i, t_{i+1}]$:

$$
f(s) = \sum_{i=0}^{n-1} a_i\,\mathbf{1}(t_i < s \le t_{i+1}) .
$$

Linearity forces the definition

$$
I(f) = \sum_{i=0}^{n-1} a_i\,[B_{t_{i+1}} - B_{t_i}] .
$$

In the lecture's interpretation, $a_i$ is the number of shares held during $(t_i, t_{i+1}]$ of an asset whose price follows Brownian motion, and $I(f)$ is the trading gain or loss. Because the increments are independent $N(0, t_{i+1} - t_i)$ variables, $I(f)$ is normal with

$$
E[I(f)] = 0, \qquad \mathrm{Var}[I(f)] = \sum_{i=0}^{n-1} a_i^2\,(t_{i+1} - t_i) .
$$

(Independent variables: the variance of a sum is the sum of the variances, and $\mathrm{Var}[a_iY] = a_i^2\mathrm{Var}[Y]$.)

### Case 3: random levels chosen without peeking

**Case 3** allows each level to be random, $a_i = a_i(\omega)$, under two conditions:

- $a_i$ is $\mathcal{F}_{t_i}$-measurable: it depends only on $\{B_s, s \le t_i\}$, the path up to the *start* of its interval;
- $E[a_i^2] < \infty$.

The definition is the same, $I(f)(\omega) = \sum_i a_i(\omega)[B_{t_{i+1}}(\omega) - B_{t_i}(\omega)]$. The trader now chooses each holding by looking at the path so far, which is what real strategies do. The mean and the variance formula survive, with $a_i^2$ replaced by its expectation.

> **Theorem 20.1 (simple Itô integrals; Itô isometry for step functions)**
>
> Let $f(\omega, s) = \sum_{i=0}^{n-1} a_i(\omega)\mathbf{1}(t_i < s \le t_{i+1})$ with each $a_i$ $\mathcal{F}_{t_i}$-measurable and $E[a_i^2] < \infty$. Then
>
> $E[I(f)] = 0 \qquad\text{and}\qquad \mathrm{Var}[I(f)] = E[I(f)^2] = \sum_{i=0}^{n-1} E[a_i^2]\,(t_{i+1} - t_i) = E\Big[\int_0^T f(\omega, s)^2\,ds\Big] .$

**Proof.** Write $\Delta_i = B_{t_{i+1}} - B_{t_i}$ and $\delta_i = t_{i+1} - t_i$. The key fact is that $\Delta_i$ is independent of $\mathcal{F}_{t_i}$ (independent increments) and has mean 0 and variance $\delta_i$.

*Mean.* This was a student's question in the lecture: if $a_i$ is random and not independent of the path, why should $E[a_i\Delta_i]$ vanish? Condition on the information at time $t_i$. Given $\mathcal{F}_{t_i}$, the level $a_i$ is a known constant and $\Delta_i$ still has mean 0, so $E[a_i\Delta_i \mid \mathcal{F}_{t_i}] = a_iE[\Delta_i] = 0$. Taking expectations (the tower property, Chapter 5) gives $E[a_i\Delta_i] = 0$. (The product is integrable because $E|a_i\Delta_i| \le \sqrt{E[a_i^2]E[\Delta_i^2]} < \infty$ by the Cauchy–Schwarz inequality.) Summing over $i$, $E[I(f)] = 0$.

*Second moment.* Expand the square:

$$
E[I(f)^2] = \sum_i E[a_i^2\Delta_i^2] + 2\sum_{i < j} E[a_i\Delta_i\,a_j\Delta_j] .
$$

For the diagonal terms, $a_i^2$ is known at time $t_i$ and $\Delta_i^2$ is independent of it with mean $\delta_i$, so $E[a_i^2\Delta_i^2] = E[a_i^2]\delta_i$. For a cross term with $i < j$, the three factors $a_i$, $\Delta_i$ and $a_j$ are all known at time $t_j$ (because $t_{i+1} \le t_j$), while $\Delta_j$ is independent of $\mathcal{F}_{t_j}$ with mean 0. Conditioning on $\mathcal{F}_{t_j}$ gives $E[a_i\Delta_i a_j\Delta_j] = E[a_i\Delta_i a_j\,E[\Delta_j]] = 0$. Only the diagonal survives, which is the formula. Finally, $f^2 = \sum_i a_i^2\mathbf{1}(t_i < s \le t_{i+1})$ because the intervals do not overlap, so $\int_0^T f^2\,ds = \sum_i a_i^2\delta_i$ and its expectation is the same sum. ∎

Both halves of the proof use the same fact: the level is fixed *before* the increment it multiplies is revealed. If the trader could see $\Delta_i$ before choosing $a_i$, for example $a_i = \mathrm{sign}(\Delta_i)$, then $E[a_i\Delta_i] = E|\Delta_i| > 0$: a free lunch. The adaptedness condition is the mathematical form of "no peeking". Chapter 5's martingale transform theorem (Theorem 5.3) is the same statement in discrete time: no strategy chosen without peeking turns a fair game into a favourable one.

> **Worked example 20.2: a three-period trading gain**
>
> A trader holds $a_0 = 2$ shares on $(0, 0.5]$, then $a_1 = -1$ (a short position) on $(0.5, 1.5]$, then $a_2 = 3$ on $(1.5, 2]$, of an asset whose price is a standard Brownian motion.
>
> *Distribution.* The gain $I = 2\Delta_0 - \Delta_1 + 3\Delta_2$ is normal with mean 0 and variance $4(0.5) + 1(1) + 9(0.5) = 2 + 1 + 4.5 = 7.5$, a standard deviation of $\sqrt{7.5} = 2.739$. The probability of a gain above 5 is $1 - \Phi(5/2.739) = 1 - \Phi(1.826) = 0.0339$.
>
> *One path.* If $B_{0.5} = 0.4$, $B_{1.5} = -0.3$ and $B_2 = 0.5$, the increments are $0.4$, $-0.7$ and $0.8$, and $I = 2(0.4) + (-1)(-0.7) + 3(0.8) = 0.8 + 0.7 + 2.4 = 3.9$.
>
> *Random level.* Suppose instead the middle holding is $a_1 = B_{0.5}$: the trader holds as many shares as the price level at time $0.5$. This is $\mathcal{F}_{0.5}$-measurable with $E[a_1^2] = 0.5$, so Theorem 20.1 gives mean 0 and variance $4(0.5) + 0.5(1) + 9(0.5) = 7$. On the path above, $a_1 = 0.4$ and $I = 0.8 + 0.4(-0.7) + 2.4 = 2.92$. Now $I$ is no longer normal (it contains the product $B_{0.5}\Delta_1$), but its mean is still exactly 0.

### Case 3 with $a_i = B_{t_i}$, and the first surprise

The course's special case of Case 3 is $a_i = B_{t_i}$: hold as many shares as the current price. Then

$$
I_n = \sum_{i=0}^{n-1} B_{t_i}[B_{t_{i+1}} - B_{t_i}], \qquad E[I_n] = 0, \qquad \mathrm{Var}[I_n] = \sum_{i=0}^{n-1} E[B_{t_i}^2]\,(t_{i+1} - t_i) = \sum_{i=0}^{n-1} t_i\,(t_{i+1} - t_i) .
$$

The last sum is a left-endpoint Riemann sum for $\int_0^T s\,ds = \tfrac12T^2$, so as the partition is refined $\mathrm{Var}[I_n] \to \tfrac12T^2$.

### Case 4: the limit, and $\int_0^T B\,dB$

**Case 4** is the general definition: take adapted step functions $f_n$ on finer and finer partitions that approximate $f$, and define $I(f)$ as the limit of $I(f_n)$. For the integrand $f(\omega, s) = B_s(\omega)$ use the equally spaced grid $t_i = iT/n$ and the levels $a_i = B_{t_i}$. The lecture marks the claim as holding "for all $\omega$"; the precise statement is convergence in mean square (and in probability), which is what the proof below delivers.

> **Theorem 20.2 (the Itô integral of $B$ with respect to $B$)**
>
> $\displaystyle\int_0^T B_s\,dB_s = \lim_{n\to\infty}\sum_{i=0}^{n-1} B_{t_i}[B_{t_{i+1}} - B_{t_i}] = \tfrac12B_T^2 - \tfrac12T .$

**Proof.** The lecturer calls the trick "trivial but incredibly useful". For any numbers $x$ and $y$,

$$
x(y - x) = \tfrac12(y^2 - x^2) - \tfrac12(y - x)^2 ,
$$

because the right side is $\tfrac12y^2 - \tfrac12x^2 - \tfrac12y^2 + xy - \tfrac12x^2 = xy - x^2$. With $x = B_{t_i}$ and $y = B_{t_{i+1}}$ and summing over $i$,

$$
\sum_{i=0}^{n-1} B_{t_i}[B_{t_{i+1}} - B_{t_i}] = \tfrac12\sum_{i=0}^{n-1}\big[B_{t_{i+1}}^2 - B_{t_i}^2\big] - \tfrac12\sum_{i=0}^{n-1}\big[B_{t_{i+1}} - B_{t_i}\big]^2 .
$$

The first sum telescopes: consecutive terms cancel and only $B_{t_n}^2 - B_{t_0}^2 = B_T^2 - 0$ remains. So, *exactly* for every $n$,

$$
I_n = \tfrac12B_T^2 - \tfrac12\sum_{i=0}^{n-1}(B_{t_{i+1}} - B_{t_i})^2 .
$$

The remaining sum is the quadratic variation sum of Chapter 13, and by Theorem 13.7 it converges to $T$ as $n \to \infty$. (Directly: the $n$ terms $(\Delta_i)^2$ are independent with mean $T/n$ and variance $2(T/n)^2$, so the sum has mean $T$ and variance $2T^2/n \to 0$; this is convergence in mean square, hence in probability.) Hence $I_n \to \tfrac12B_T^2 - \tfrac12T$ in mean square. ∎

Compare with ordinary calculus, where $\int_0^T x\,dx = \tfrac12x(T)^2$ for a smooth function with $x(0) = 0$. In the lecturer's words, Brownian motion has "this drag on the integral that depends on the variation of the process". The drag is $-\tfrac12T$, and it is there because the squared increments add up to $T$ rather than to 0. A sanity check: $E[\tfrac12B_T^2 - \tfrac12T] = \tfrac12T - \tfrac12T = 0$, as Theorem 20.1 requires of every Itô integral; the ordinary-calculus answer $\tfrac12B_T^2$ would have mean $\tfrac12T$, which is impossible. And the variance: $\mathrm{Var}[\tfrac12B_T^2] = \tfrac14\mathrm{Var}[B_T^2] = \tfrac14(3T^2 - T^2) = \tfrac12T^2$, which matches the limit of $\mathrm{Var}[I_n]$ found above.

### The evaluation point matters

For an ordinary Riemann–Stieltjes integral against a smooth function it does not matter where in each subinterval you evaluate the integrand. Against Brownian motion it does. Repeat the computation with the right endpoint:

$$
\sum_{i=0}^{n-1} B_{t_{i+1}}[B_{t_{i+1}} - B_{t_i}] = I_n + \sum_{i=0}^{n-1}(B_{t_{i+1}} - B_{t_i})^2 = \tfrac12B_T^2 + \tfrac12\sum_i(\Delta_i)^2 \to \tfrac12B_T^2 + \tfrac12T .
$$

The average of the two endpoints gives exactly $\tfrac12B_T^2$ for every $n$. The three rules differ in the limit by multiples of $T$. The Itô integral uses the *left* endpoint because that is the only choice that is adapted: the holding during $(t_i, t_{i+1}]$ is decided at $t_i$. The right-endpoint integrand $B_{t_{i+1}}$ peeks at the future, and indeed its sum has mean $T$, not 0.

*Beyond the course:* the midpoint rule defines the **Stratonovich integral**, which obeys the ordinary chain rule but is not a martingale; it is popular in physics. Finance uses Itô's convention because trading strategies cannot anticipate.

> **Worked example 20.3: four steps of $\int B\,dB$ by hand**
>
> Take $T = 1$, the grid $t_i = 0, 0.25, 0.5, 0.75, 1$, and a path with $B = 0, 0.3, -0.2, 0.1, 0.6$ at those times. The increments are $0.3, -0.5, 0.3, 0.5$.
>
> *Left (Itô) sum:* $0(0.3) + 0.3(-0.5) + (-0.2)(0.3) + 0.1(0.5) = 0 - 0.15 - 0.06 + 0.05 = -0.16$.
>
> *Quadratic variation sum:* $0.09 + 0.25 + 0.09 + 0.25 = 0.68$.
>
> *Identity check:* $\tfrac12B_1^2 - \tfrac12(0.68) = 0.18 - 0.34 = -0.16$. The identity in the proof of Theorem 20.2 holds exactly.
>
> *Right sum:* $0.3(0.3) + (-0.2)(-0.5) + 0.1(0.3) + 0.6(0.5) = 0.09 + 0.10 + 0.03 + 0.30 = 0.52 = 0.18 + 0.34$. *Midpoint sum:* $\tfrac12(-0.16 + 0.52) = 0.18 = \tfrac12B_1^2$.
>
> With only four steps the quadratic variation sum (0.68) is still far from $T = 1$; if the quadratic variation sum on finer grids settled at $T = 1$ while $B_1 = 0.6$ stayed fixed, the Itô sums would approach $\tfrac12(0.36) - \tfrac12 = -0.32$.

Figure 20.1 follows one simulated path on finer and finer grids. The two jagged sequences are the left and right sums; the horizontal lines are their limits $\tfrac12B_T^2 \mp \tfrac12T$. Notice that the gap between the two sequences is the quadratic variation sum, which settles at $T$ instead of shrinking to zero as it would for a smooth path.

<!-- visual:f20-1 -->

The interactive below lets you choose the evaluation point inside each subinterval. Every sum satisfies the exact identity $S_\theta = \tfrac12B_T^2 + (\theta - \tfrac12)\,QV_n$, where $\theta = 0$ is the left endpoint, $\theta = 1$ the right one, and $QV_n$ the quadratic variation sum. Increase the number of steps and watch $QV_n$ approach $T$ while $\tfrac12B_T^2$ stays fixed.

<!-- visual:i20-1 -->

## 20.4 The Itô integral as a process

### General integrands

The detailed construction for general integrands is, the slide warns, a matter of "detailed(!!) arguments", for which the course refers to Steele (2000), Chapter 6. In the video the lecturer admits it is "not really a fun read", but that it is proven and we can apply it. The conditions on the integrand $f(\omega, s)$ are:

- $f(\omega, s)$ is $\mathcal{F}_s$-measurable for every $0 \le s \le T$ (adapted);
- $E\big[\int_0^T f^2(\omega, s)\,ds\big] = \int_\Omega\big[\int_0^T f^2(\omega, s)\,ds\big]\,dP(\omega) < \infty$.

Under these conditions $f$ can be approximated by adapted step functions $f_n$ in the sense that $E\big[\int_0^T(f - f_n)^2\,ds\big] \to 0$, and $I(f)$ is the limit of $I(f_n)$. To integrate only up to time $t \le T$, replace $f$ by $f_t(\omega, s) = f(\omega, s)\mathbf{1}(0 \le s \le t)$, which "chops off the integration at time little $t$", as the lecturer says. This gives the **Itô integral process**

$$
X_t(\omega) = \int_0^t f(\omega, s)\,dB_s(\omega), \qquad 0 \le t \le T .
$$

> **Theorem 20.3 (the Itô integral is a martingale; Itô isometry)**
>
> Under the two conditions above, $\{X_t\}$ is a martingale on $(\Omega, \{\mathcal{F}_t\}, P)$:
>
> $E[X_{t+k} \mid \mathcal{F}_t] = X_t + E\Big[\int_t^{t+k} f\,dB_s \,\Big|\, \mathcal{F}_t\Big] = X_t, \qquad \mathrm{Var}[X_{t+k} \mid \mathcal{F}_t] = E\Big[\int_t^{t+k} f^2(\omega, s)\,ds \,\Big|\, \mathcal{F}_t\Big] .$
>
> In particular (the **Itô isometry**) $E[I(f)^2] = E\big[\int_0^T f^2\,ds\big]$, that is, $\|I(f)\|_{L^2(dP)} = \|f\|_{L^2(dP\times dt)}$.

The slides write the conditioning as "given $X_t$"; conditioning on the full information $\mathcal{F}_t$ is the precise statement, and it implies the version given $X_t$.

**Why it is true.** For step functions, both statements are Theorem 20.1 applied to the piece of the integral after time $t$: each future increment is multiplied by a level chosen before it is revealed, so it adds zero conditional mean, and the cross terms vanish, so the conditional variances add up to $E[\int f^2\,ds]$. The general case follows by approximation. The isometry is what makes the approximation work: if $f_n$ is close to $f$ in the norm $\|\cdot\|_{L^2(dP\times dt)}$, then $I(f_n)$ is close to $I(f)$ in mean square, and because $L^2$ is complete, a sequence of step-function integrals that is Cauchy in this norm has a unique limit. Full details are in Steele (2000), Chapter 6. ∎

The name "isometry" means *equal distances*. The left norm is the mean-square size of the random variable $I(f)$,

$$
\|I(f)\|^2_{L^2(dP)} = \int_\Omega |I(f)(\omega)|^2\,dP(\omega) ,
$$

and the right norm is the mean-square size of the integrand over paths and time together,

$$
\|f\|^2_{L^2(dP\times dt)} = \int_\Omega\Big[\int_0^T|f(\omega, s)|^2\,ds\Big]\,dP(\omega) .
$$

(The slides write these squared norms without the square; we keep the squares explicit.) Asked "what do we do with norms?", the lecturer answers: limits. With a norm we can say when a sequence of Itô integrals on finer and finer grids converges, and the isometry guarantees that the limit exists and is unique.

Finance reading: if $f$ is a holding and $B$ the price, the isometry says the variance of the trading gain equals the expected accumulated "squared position times time". A position twice as large carries four times the variance; holding it twice as long carries twice the variance.

### The integral as a limiting Riemann sum

For continuous integrands of the form $f(B_s)$ the integral is exactly the limit of the left-endpoint sums we used for $\int B\,dB$.

> **Theorem 20.4 (Riemann representation)**
>
> For any continuous $f:\mathbb{R}\to\mathbb{R}$ and the partition $t_i = iT/n$,
>
> $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n} f(B_{t_{i-1}})(B_{t_i} - B_{t_{i-1}}) = \int_0^T f(B_s)\,dB_s ,$
>
> where the convergence is in probability.

"In probability" means that for every $\varepsilon > 0$, the probability that the sum differs from the integral by more than $\varepsilon$ tends to 0. It is weaker than convergence for every path; it is the natural mode here because the integral is itself defined as a mean-square limit. (If $E\int_0^T f(B_s)^2\,ds = \infty$, for example $f(x) = e^{x^4}$, the integral is instead defined by the localization of Section 20.5; it exists because $\int_0^T f(B_s)^2\,ds < \infty$ on every path.) (For $f(x) = x$ the proof of Theorem 20.2 gives more: the identity holds path by path, and the quadratic variation sum converges in mean square.)

### Gaussian integrals

When the integrand is a deterministic function of time, the integral is a Gaussian process.

> **Theorem 20.5 (Gaussian integrals)**
>
> If $f$ is a continuous function of time on $[0, T]$, then $X_t = \int_0^t f(s)\,dB_s$ is a mean-zero Gaussian process with independent increments and covariance function
>
> $\mathrm{Cov}(X_s, X_t) = \int_0^{s\wedge t} f^2(u)\,du ,$
>
> where $s \wedge t = \min(s, t)$.

**Proof sketch.** Following the slide, take the partition $t_i = iT/n$ and points $t_i^\ast$ with $t_{i-1} \le t_i^\ast \le t_i$. The sums $\sum_i f(t_i^\ast)(B_{t_i} - B_{t_{i-1}})$ converge to $\int_0^T f(s)\,dB_s$ (for a deterministic continuous $f$ any choice of $t_i^\ast$ works, because $f$ does not depend on the path). Each sum is a linear combination of independent normal increments, hence normal with mean 0 and variance $\sum_i f(t_i^\ast)^2(t_i - t_{i-1})$, a Riemann sum for $\int f^2$. Limits in mean square of jointly normal variables are jointly normal, so $X$ is Gaussian. Increments over disjoint intervals are built from disjoint sets of Brownian increments, hence independent. For $s \le t$, $X_t = X_s + (X_t - X_s)$ with the second piece independent of $X_s$ and of mean zero, so $\mathrm{Cov}(X_s, X_t) = \mathrm{Var}(X_s) = \int_0^s f^2(u)\,du$. Details are in Steele, Section 7.2. ∎

With $f \equiv 1$ the theorem returns $X_t = B_t$ with $\mathrm{Cov}(B_s, B_t) = s \wedge t$, the familiar Brownian covariance (Chapter 12).

> **Worked example 20.4: a position that grows linearly in time**
>
> Let $X_t = \int_0^t s\,dB_s$: the holding at time $s$ is $s$ shares.
>
> *Variance.* By Theorem 20.5, $\mathrm{Var}(X_t) = \int_0^t s^2\,ds = t^3/3$. At $t = 1$ this is $1/3$, at $t = 2$ it is $8/3 = 2.667$.
>
> *Covariance.* $\mathrm{Cov}(X_1, X_2) = \int_0^{1} s^2\,ds = 1/3$. The correlation is $(1/3)/\sqrt{(1/3)(8/3)} = 1/\sqrt8 = 0.354$.
>
> *A probability.* $X_2 \sim N(0, 8/3)$, so $P(X_2 > 2) = 1 - \Phi(2/\sqrt{8/3}) = 1 - \Phi(1.225) = 0.110$.
>
> *Sanity check with a step function.* Replace $s$ by its value at the left end of each of the two unit intervals of $[0, 2]$: holdings 0 then 1. The Case 2 variance is $0^2(1) + 1^2(1) = 1$, well below $8/3$. With four half-unit steps (holdings $0, 0.5, 1, 1.5$) it is $0.5(0 + 0.25 + 1 + 2.25) = 1.75$, and the left Riemann sums climb toward $8/3$ as the steps shrink.

## 20.5 Itô's formula

### The one-variable formula

Ordinary calculus rarely computes integrals from Riemann sums. It uses the fundamental theorem: find an antiderivative. Itô's formula is the stochastic version of the chain rule that makes the same strategy possible.

> **Theorem 20.6 (Itô's formula, Case 1)**
>
> If $f:\mathbb{R}\to\mathbb{R}$ has a continuous second derivative, then
>
> $\displaystyle f(B_t) = f(0) + \int_0^t f'(B_s)\,dB_s + \frac12\int_0^t f''(B_s)\,ds .$

The slide names the two pieces. The first integral is a zero-mean martingale term (the slide calls it a zero-mean "adaptive Gaussian process"; strictly it is Gaussian only when $f'$ is constant, but it always has mean zero by Theorem 20.3). The second, $\tfrac12\int_0^t f''(B_s)\,ds$, is an ordinary integral along the path: an "adaptive drift term". Ordinary calculus would give only $f(0) + \int f'(B_s)\,dB_s$. The extra drift is the price of the non-vanishing squared increments.

**Proof (the course's Taylor-series argument, with the gaps filled).** Assume first that $f''$ is bounded, $|f''| \le M$. Use the grid $t_i = it/n$, write $\Delta_i = B_{t_i} - B_{t_{i-1}}$ and $\delta = t/n$, and telescope:

$$
f(B_t) - f(B_0) = \sum_{i=1}^n\big[f(B_{t_i}) - f(B_{t_{i-1}})\big] .
$$

Taylor's theorem with remainder gives, for each $i$,

$$
f(B_{t_i}) - f(B_{t_{i-1}}) = f'(B_{t_{i-1}})\Delta_i + \tfrac12f''(B_{t_{i-1}})\Delta_i^2 + r_i, \qquad |r_i| \le \tfrac12\,\eta_n\,\Delta_i^2 ,
$$

where $\eta_n$ is the largest change of $f''$ between two points that are at most $\max_i|\Delta_i|$ apart. (Taylor's theorem says the exact second-order term uses $f''$ at some point between $B_{t_{i-1}}$ and $B_{t_i}$; replacing it by $f''(B_{t_{i-1}})$ costs at most $\tfrac12\eta_n\Delta_i^2$.) Now take the three sums one at a time as $n \to \infty$.

1. $\sum_i f'(B_{t_{i-1}})\Delta_i \to \int_0^t f'(B_s)\,dB_s$ in probability: this is Theorem 20.4 for the continuous function $f'$.
2. Split $\Delta_i^2 = \delta + (\Delta_i^2 - \delta)$. The part $\tfrac12\sum_i f''(B_{t_{i-1}})\,\delta$ is an ordinary Riemann sum for the continuous function $s\mapsto f''(B_s)$ along the path, so it converges to $\tfrac12\int_0^t f''(B_s)\,ds$. The other part, $Z_n = \tfrac12\sum_i f''(B_{t_{i-1}})(\Delta_i^2 - \delta)$, is a sum like the one in Theorem 20.1: each factor $\Delta_i^2 - \delta$ has mean zero given $\mathcal{F}_{t_{i-1}}$ and is multiplied by a level known at $t_{i-1}$. The same argument (cross terms vanish) gives $E[Z_n^2] = \tfrac14\sum_i E[f''(B_{t_{i-1}})^2]\,E[(\Delta_i^2 - \delta)^2]$. Since $E[\Delta_i^4] = 3\delta^2$, $E[(\Delta_i^2 - \delta)^2] = 3\delta^2 - 2\delta^2 + \delta^2 = 2\delta^2$, so $E[Z_n^2] \le \tfrac14 M^2\cdot n\cdot 2\delta^2 = \tfrac12M^2t\delta \to 0$.
3. $|\sum_i r_i| \le \tfrac12\eta_n\sum_i\Delta_i^2$. The paths are continuous, so $\max_i|\Delta_i| \to 0$ and hence $\eta_n \to 0$ (on bounded sets $f''$ is uniformly continuous), while $\sum_i\Delta_i^2 \to t$. The product tends to 0.

Adding the three limits gives the formula. For unbounded $f''$ one applies the result up to the first time $|B|$ reaches a level $L$ and lets $L \to \infty$ ("localization"); see Steele (2000), Chapters 7 and 8. ∎

Item 2 is where $(dB)^2 = dt$ becomes a theorem. The squared increments fluctuate around $\delta$, but the fluctuations are of size $\delta$ with mean zero and they are nearly uncorrelated, so their weighted sum has standard deviation of order $\sqrt{n}\,\delta = t/\sqrt n \to 0$. The deterministic part $\delta$ adds up to $t$.

In differential **shorthand**, which the course uses throughout,

$$
df(B_t) = f'(B_t)\,dB_t + \tfrac12f''(B_t)\,dt ,
$$

which is what you get by Taylor-expanding to second order and using $(dB)^2 = dt$. The shorthand is only a notation for the integral equation of Theorem 20.6.

### Computing Itô integrals with antiderivatives

The lecturer highlights the most immediate use. To compute $\int_0^t f(B_s)\,dB_s$, find an antiderivative $F$ with $F' = f$ and $F(0) = 0$, and apply Theorem 20.6 to $F$:

$$
F(B_t) = \int_0^t f(B_s)\,dB_s + \frac12\int_0^t f'(B_s)\,ds \quad\Longrightarrow\quad \int_0^t f(B_s)\,dB_s = F(B_t) - \frac12\int_0^t f'(B_s)\,ds .
$$

The stochastic integral, which needed limits of random sums, has become an ordinary function of $B_t$ minus an ordinary time integral along the path.

- **Example 1.** $F(x) = x$, $f = 1$, $f' = 0$: $\int_0^t dB_s = B_t$.
- **Example 2.** $F(x) = \tfrac12x^2$, $f(x) = x$, $f' = 1$: $\int_0^t B_s\,dB_s = \tfrac12B_t^2 - \tfrac12\int_0^t ds = \tfrac12B_t^2 - \tfrac12t$.

Example 2 reproduces Theorem 20.2 in one line, which the lecturer calls "a verification of the limiting results we went through before". Exercise 5 does $F(x) = x^3/3$.

### Functions of time and space

Prices of derivatives depend on time (through time to maturity) as well as on the underlying. We need functions $f(t, x)$ of a time variable $t \ge 0$ and a space variable $x \in \mathbb{R}$. The class $C^{1,2}$ consists of functions with a continuous first derivative in $t$ and continuous first and second derivatives in $x$. Write $f_t = \partial f/\partial t$, $f_x = \partial f/\partial x$ and $f_{xx} = \partial^2f/\partial x^2$. The two-variable Taylor expansion is

$$
f(t + \Delta t, x + \Delta x) = f(t, x) + \Delta t\,f_t(t, x) + \Delta x\,f_x(t, x) + \tfrac12(\Delta x)^2f_{xx}(t, x) + r ,
$$

where the slide lists the remainder $r$ as made of terms in $(\Delta t)^2$, $\Delta t\,\Delta x$ and higher powers. With $\Delta x = \Delta B$ of size $\sqrt{\Delta t}$, every one of these is $o(\Delta t)$, while $(\Delta x)^2$ is kept because it is of order $\Delta t$. The same three-sum argument as in Theorem 20.6 gives:

> **Theorem 20.7 (Itô's formula with space and time variables)**
>
> For any $f \in C^{1,2}$,
>
> $\displaystyle f(t, B_t) - f(0, 0) = \int_0^t\Big(f_t(s, B_s) + \frac12f_{xx}(s, B_s)\Big)ds + \int_0^t f_x(s, B_s)\,dB_s .$

### Martingales and a partial differential equation

Look at the structure of Theorem 20.7: a time integral plus an Itô integral. The Itô integral has mean zero and is a martingale (Theorem 20.3, given enough integrability). So if the time integrand vanishes identically, $f(t, B_t)$ is a martingale. The course states this as the **PDE condition**

$$
\frac{\partial f}{\partial t} = -\frac12\frac{\partial^2f}{\partial x^2} ,
$$

together with an integrability condition that makes the Itô integral a genuine martingale with finite variance: by the isometry,

$$
E\big[|f(T, B_T) - f(0, 0)|^2\big] = E\Big[\int_0^T f_x(t, B_t)^2\,dt\Big] < \infty .
$$

In Lecture 25 the lecturer stresses why this matters for finance: the price of a derivative, suitably discounted, should follow a martingale, and then it must satisfy a PDE of this type. Sections 20.8 and 20.9 develop that connection.

> **Key idea: martingales solve backward heat equations**
>
> If $f \in C^{1,2}$ satisfies $f_t + \tfrac12f_{xx} = 0$ and $E\int_0^T f_x(t, B_t)^2\,dt < \infty$, then $f(t, B_t)$ is a martingale, and in particular $E[f(t, B_t)] = f(0, 0)$ for all $t \le T$.

**Example 4: the exponential martingale.** Let $f(t, x) = e^{\sigma x - \sigma^2t/2}$. Then

$$
f_t = -\tfrac12\sigma^2f, \qquad f_x = \sigma f, \qquad f_{xx} = \sigma^2f ,
$$

so $f_t + \tfrac12f_{xx} = -\tfrac12\sigma^2f + \tfrac12\sigma^2f = 0$. Theorem 20.7 gives

$$
e^{\sigma B_t - \sigma^2t/2} = 1 + \int_0^t\sigma e^{\sigma B_s - \sigma^2s/2}\,dB_s ,
$$

a martingale with mean 1 for every $t$. The direct check is the normal moment generating function: $B_t \sim N(0, t)$ gives $E[e^{\sigma B_t}] = e^{\sigma^2t/2}$ (Chapter 4, and Chapter 12, Section 12.8), so $E[f(t, B_t)] = e^{\sigma^2t/2}e^{-\sigma^2t/2} = 1$. The slide calls $f(t, B_t)$ a "scaled log-normal" random variable. In discrete time this is Chapter 5's exponential martingale.

> **Worked example 20.5: a fair game that usually loses**
>
> Let $M_t = e^{0.3B_t - 0.045t}$ (so $\sigma = 0.3$, $\sigma^2/2 = 0.045$), and look at $t = 2$.
>
> *Mean.* $E[e^{0.3B_2}] = e^{\sigma^2t/2} = e^{0.09\times 2/2} = e^{0.09} = 1.0942$ and $e^{-0.045\times 2} = e^{-0.09}$, so $E[M_2] = 1$.
>
> *Variance.* $E[M_2^2] = E[e^{0.6B_2}]e^{-0.18} = e^{0.36}e^{-0.18} = e^{0.18}$, so $\mathrm{Var}[M_2] = e^{\sigma^2t} - 1 = e^{0.18} - 1 = 0.1972$.
>
> *Typical outcome.* $P(M_2 < 1) = P(0.3B_2 < 0.09) = P(B_2 < 0.3) = \Phi(0.3/\sqrt2) = \Phi(0.212) = 0.584$.
>
> The game is fair on average, yet more than half the time you end below your starting value; the mean is held up by rare large outcomes. Over long horizons this becomes extreme: since $B_t/t \to 0$, the exponent $\sigma B_t - \sigma^2t/2$ tends to $-\infty$ and $M_t \to 0$ along almost every path, while $E[M_t] = 1$ forever. Section 20.7 meets the same paradox for prices.

### The ruin problem by Itô's formula

Chapter 13 (Theorem 13.5) solved gambler's ruin for Brownian motion with drift. Lecture 24 re-derives it with Itô's formula, an argument the lecturer calls "very elegant" and "very typical of quantitative finance developments". Let $X_t = \mu t + \sigma B_t$ start at 0, and let

$$
\tau = \inf\{t : X_t = A \text{ or } X_t = -B\}, \qquad A > 0,\ B > 0 ,
$$

be the first time $X$ hits the upper level $A$ or the lower level $-B$. (Here $B$ is a number, the size of the lower barrier, following the slide's notation; it should not be confused with the Brownian path $B_t$.) We want $P(X_\tau = A)$.

*The martingale plan.* Find a function $h$ with $h(A) = 1$ and $h(-B) = 0$ such that $M_t = h(X_t)$ is a martingale. Then $M_\tau = h(X_\tau)$ equals 1 if $X$ hits $A$ first and 0 otherwise, so $E[M_\tau] = P(X_\tau = A)$. The martingale property, carried to the stopping time, gives $E[M_\tau] = M_0 = h(0)$. Hence $P(X_\tau = A) = h(0)$.

*The PDE condition.* Since $X_t = \mu t + \sigma B_t$, we have $h(X_t) = f(t, B_t)$ with $f(t, x) = h(\mu t + \sigma x)$. By the chain rule of ordinary calculus,

$$
f_t = \mu h'(\mu t + \sigma x), \qquad f_{xx} = \sigma^2h''(\mu t + \sigma x) .
$$

The PDE condition $f_t = -\tfrac12f_{xx}$ becomes $\mu h'(y) = -\tfrac12\sigma^2h''(y)$, that is,

$$
h''(y) = -\frac{2\mu}{\sigma^2}\,h'(y), \qquad h(A) = 1,\quad h(-B) = 0 .
$$

*Solving.* Write $\theta = 2\mu/\sigma^2$. The equation says $(\ln h')' = h''/h' = -\theta$, so $\ln h'(y) = -\theta y + \text{const}$ and $h'(y) = c\,e^{-\theta y}$. Integrating once more, $h(y) = c_1e^{-\theta y} + c_2$. The two boundary conditions fix the constants:

$$
h(y) = \frac{e^{-\theta y} - e^{\theta B}}{e^{-\theta A} - e^{\theta B}}, \qquad P(X_\tau = A) = h(0) = \frac{1 - e^{\theta B}}{e^{-\theta A} - e^{\theta B}} .
$$

Check: at $y = -B$ the numerator is $e^{\theta B} - e^{\theta B} = 0$, and at $y = A$ the fraction is 1. As $\mu \to 0$, expanding the exponentials to first order in $\theta$ gives $h(0) \to \theta B/(\theta A + \theta B) = B/(A + B)$, the driftless answer.

*Why the stopping step is legal.* $M_t = h(X_t)$ stays between 0 and 1 up to time $\tau$, and $\tau$ is finite with probability 1, so the continuous-time version of the stopping-time theorem (Chapter 5, Theorem 5.4, with bounded convergence) applies. The slide passes over this point; it is exactly the justification used in Chapter 13.

> **Worked example 20.6: take-profit before stop-loss**
>
> A log price has drift $\mu = 0.10$ and volatility $\sigma = 0.30$ per year. A trader takes profit at a log gain of $A = 0.20$ and stops out at a log loss of $B = 0.10$.
>
> *Parameters.* $\theta = 2(0.10)/0.09 = 2.222$, $e^{\theta B} = e^{0.2222} = 1.2488$ and $e^{-\theta A} = e^{-0.4444} = 0.6412$.
>
> *Probability.* $h(0) = (1 - 1.24885)/(0.64118 - 1.24885) = (-0.24885)/(-0.60767) = 0.4095$.
>
> *Comparison.* Without drift the answer would be $B/(A + B) = 0.10/0.30 = 0.333$. The positive drift raises the probability of reaching the farther target, but the stop-loss is still hit first more often than not. Chapter 13's Theorem 13.5, written for an interval $[a, b]$ and a start $x$, gives the same number with $a = -0.10$, $b = 0.20$, $x = 0$.

### Itô's formula for general Itô processes

The last step replaces Brownian motion by any Itô process. The course calls $\{X_t, 0 \le t \le T\}$ **standard** if

$$
X_t = x_0 + \int_0^t a(\omega, s)\,ds + \int_0^t b(\omega, s)\,dB_s, \qquad 0 \le t \le T ,
$$

where $a$ and $b$ are adapted, $P\big(\int_0^T|a(\omega, s)|\,ds < \infty\big) = 1$ and $P\big(\int_0^T|b(\omega, s)|^2\,ds < \infty\big) = 1$. These conditions make both integrals exist on almost every path; the lecturer notes that without them the integrals could show "explosive behavior" and fail to exist.

> **Theorem 20.8 (Itô's formula for standard processes)**
>
> If $f \in C^{1,2}$ and $X$ is a standard process, then
>
> $\displaystyle f(t, X_t) = f(0, x_0) + \int_0^t f_t(s, X_s)\,ds + \int_0^t f_x(s, X_s)\,dX_s + \frac12\int_0^t f_{xx}(s, X_s)\,b^2(\omega, s)\,ds .$
>
> In shorthand, for $Y_t = f(t, X_t)$: $dY_t = f_t\,dt + f_x\,dX_t + \tfrac12f_{xx}\,dX_t\cdot dX_t$, with $dX_t\cdot dX_t = b^2\,dt$.

(The slide writes the constant as $f(0, 0)$, which is the case $x_0 = 0$.) The integral against $dX_s$ means $\int f_x a\,ds + \int f_x b\,dB_s$. The product $dX\cdot dX$ is computed with the multiplication table of Section 20.2: $(a\,dt + b\,dB)^2 = a^2(dt)^2 + 2ab\,dt\,dB + b^2(dB)^2 = b^2\,dt$.

When the coefficients depend on the path only through the current value, $a = \mu(X_t, t)$ and $b = \sigma(X_t, t)$, the course calls $X$ a **generalized Wiener process**. Substituting $dX = \mu\,dt + \sigma\,dB$ into Theorem 20.8 and collecting the $dt$ and $dB$ terms gives the form used in finance.

> **Theorem 20.9 (Itô's lemma, Markov case)**
>
> If $dX_t = \mu(X_t, t)\,dt + \sigma(X_t, t)\,dB_t$ and $Y_t = G(X_t, t)$ with $G$ smooth, then
>
> $\displaystyle dG = \Big(\frac{\partial G}{\partial x}\mu(X_t, t) + \frac{\partial G}{\partial t} + \frac12\frac{\partial^2G}{\partial x^2}\sigma^2(X_t, t)\Big)dt + \frac{\partial G}{\partial x}\sigma(X_t, t)\,dB_t .$

The drift of $G$ has three sources: the drift of $X$ pushed through the slope $G_x$, the explicit time dependence $G_t$, and the curvature term $\tfrac12G_{xx}\sigma^2$, which is the Itô correction. The volatility of $G$ is the volatility of $X$ times the slope.

**Example 2 again.** With $\mu = 0$, $\sigma = 1$ (so $X = B$) and $G(x, t) = x^2$: $G_x = 2x$, $G_t = 0$, $G_{xx} = 2$, and

$$
d[X_t^2] = (2X_t\cdot 0 + 0 + \tfrac12\cdot 2\cdot 1)\,dt + 2X_t\,dX_t = dt + 2X_t\,dX_t ,
$$

so $X_t^2 = t + 2\int_0^t X_s\,dX_s$, which is $\int_0^t X_s\,dX_s = \tfrac12[X_t^2 - t]$ once more.

> **Worked example 20.7: Itô's lemma and a moment check**
>
> Let $X_t = \mu t + \sigma B_t$ with $\mu = 0.1$, $\sigma = 0.3$, and $G(x, t) = x^2$. Theorem 20.9 gives
>
> $dG = (2X_t\mu + 0 + \tfrac12\cdot 2\cdot\sigma^2)\,dt + 2X_t\sigma\,dB_t = (2\mu X_t + \sigma^2)\,dt + 2\sigma X_t\,dB_t .$
>
> *Taking expectations.* The $dB$ term has mean zero, and $E[X_s] = \mu s$, so $E[X_t^2] = \int_0^t(2\mu\cdot\mu s + \sigma^2)\,ds = \mu^2t^2 + \sigma^2t$.
>
> *Check.* Directly, $E[X_t^2] = \mathrm{Var}[X_t] + (E[X_t])^2 = \sigma^2t + \mu^2t^2$. At $t = 2$: $0.01(4) + 0.09(2) = 0.04 + 0.18 = 0.22$ both ways. Without the Itô term $\sigma^2\,dt$ we would have obtained $\mu^2t^2 = 0.04$, missing the whole variance.

A second use of Theorem 20.7 is integration by parts. With $f(t, x) = tx$: $f_t = x$, $f_x = t$, $f_{xx} = 0$, so $d(tB_t) = B_t\,dt + t\,dB_t$ with no correction, and

$$
\int_0^t s\,dB_s = tB_t - \int_0^t B_s\,ds .
$$

Exercise 6 uses this to recompute the variance $t^3/3$ of Worked example 20.4.

## 20.6 Geometric Brownian motion

### The model and its log

The course's Example 6 is the standard model of an asset price, **geometric Brownian motion** (GBM):

$$
dP_t = \mu P_t\,dt + \sigma P_t\,dB_t ,
$$

with constants $\mu$ and $\sigma > 0$. It is a generalized Wiener process with coefficients $\mu(x, t) = \mu x$ and $\sigma(x, t) = \sigma x$: both the expected change and the noise are proportional to the current price, so percentage changes have a constant distribution. The parameter $\mu$ is the expected rate of return, as we will confirm.

As the lecturer remarks, one is tempted to divide by $P_t$ and read $dP_t/P_t$ as $d\ln P_t$. Itô's lemma shows the correct answer. Take $G(P, t) = \ln P$:

$$
\frac{\partial G}{\partial P} = \frac1P, \qquad \frac{\partial G}{\partial t} = 0, \qquad \frac{\partial^2G}{\partial P^2} = -\frac1{P^2} .
$$

Theorem 20.9 gives

$$
d\ln P_t = \Big(\frac{1}{P_t}\mu P_t + 0 - \frac12\frac{1}{P_t^2}\sigma^2P_t^2\Big)dt + \frac{1}{P_t}\sigma P_t\,dB_t = \Big(\mu - \frac{\sigma^2}{2}\Big)dt + \sigma\,dB_t .
$$

The log price is Brownian motion with drift: drift rate $\mu - \sigma^2/2$ and variance rate $\sigma^2$. The drift of the *log* has been reduced by $\sigma^2/2$, a drag that the lecturer attributes to the quadratic variation. The naive chain rule misses it because it drops the curvature term $\tfrac12G_{PP}(dP)^2 = -\tfrac12\sigma^2\,dt$.

> **Theorem 20.10 (distribution of geometric Brownian motion)**
>
> If $dP_t = \mu P_t\,dt + \sigma P_t\,dB_t$, then for $t < T$:
>
> - the log return over $(t, T]$ is $\ln(P_T/P_t) \sim N\big((\mu - \tfrac12\sigma^2)(T - t),\ \sigma^2(T - t)\big)$, independent of the past;
> - given $P_t$, $P_T$ is lognormal with log-mean $\mu^\ast = \ln P_t + (\mu - \tfrac12\sigma^2)(T - t)$ and log-variance $\sigma_\ast^2 = \sigma^2(T - t)$;
> - $E[P_T \mid P_t] = P_te^{\mu(T - t)}$ and $\mathrm{Var}[P_T \mid P_t] = P_t^2e^{2\mu(T - t)}\big[e^{\sigma^2(T - t)} - 1\big]$;
> - the continuously compounded rate of return $r = \frac{1}{T - t}\ln(P_T/P_t)$ satisfies $r \sim N\big(\mu - \tfrac12\sigma^2,\ \sigma^2/(T - t)\big)$.

**Proof.** Integrating $d\ln P$ from $t$ to $T$ gives $\ln P_T - \ln P_t = (\mu - \tfrac12\sigma^2)(T - t) + \sigma(B_T - B_t)$. The Brownian increment is $N(0, T - t)$ and independent of $\mathcal{F}_t$, which gives the first two items (the slide describes the log change as a "sum of independent Normal increments"). For the moments, if $Y \sim N(m, v)$ then $E[e^Y] = e^{m + v/2}$ and $E[e^{2Y}] = e^{2m + 2v}$ (moment generating function). With $Y = \ln P_T$:

$$
E[P_T \mid P_t] = P_t\exp\Big((\mu - \tfrac12\sigma^2)(T - t) + \tfrac12\sigma^2(T - t)\Big) = P_te^{\mu(T - t)} ,
$$

and $\mathrm{Var}[P_T \mid P_t] = e^{2m + 2v} - e^{2m + v} = e^{2m + v}(e^v - 1) = P_t^2e^{2\mu(T - t)}(e^{\sigma^2(T - t)} - 1)$. Finally $r$ is the log return divided by the constant $T - t$, so its mean is divided by $T - t$ and its variance by $(T - t)^2$. ∎

The lecturer underlines the contrast: the log has a drag, but the *expected price* grows at exactly $\mu$; the factor $e^{\sigma^2(T - t)/2}$ in the lognormal mean undoes the drag. The two statements are compatible because the lognormal distribution is skewed: its mean sits above its median $P_te^{(\mu - \sigma^2/2)(T - t)}$.

> **Worked example 20.8: the course's half-year forecast**
>
> The slides take $\mu = 0.30$, $\sigma = 0.40$ (annual units) and $T - t = 0.5$ year, "perhaps reasonable for some moderately risky stocks", in the lecturer's words.
>
> *Mean.* $E[P_T \mid P_t] = P_te^{0.30\times 0.5} = P_te^{0.15} = 1.161834\,P_t$: an expected gain of about 16.2%, not the 15% a naive reading of "30% per year for half a year" suggests.
>
> *Variance.* $\mathrm{Var}[P_T \mid P_t] = P_t^2e^{0.30}(e^{0.16\times 0.5} - 1) = P_t^2e^{0.30}(e^{0.08} - 1) = (0.3353\,P_t)^2$: a standard deviation of 33.5% of the current price, compared with the naive $0.40\sqrt{0.5} = 28.3\%$.
>
> *Median and a 95% band.* The log return has mean $(0.30 - 0.08)(0.5) = 0.11$ and standard deviation $0.40\sqrt{0.5} = 0.2828$. The median price is $e^{0.11}P_t = 1.1163\,P_t$, below the mean. The central 95% interval is $P_t\exp(0.11 \pm 1.96\times 0.2828)$, from $0.641\,P_t$ to $1.943\,P_t$.
>
> *Annualized return.* $r \sim N(0.22, 0.16/0.5) = N(0.22, 0.32)$, a standard deviation of $\sqrt{0.32} = 0.566$. So $P(r < 0) = \Phi(-0.22/0.566) = \Phi(-0.389) = 0.349$: more than a one-in-three chance of losing money over six months, despite a 30% expected return.

### Long horizons and the drag

Over a long horizon the variance of $r$, $\sigma^2/(T - t)$, shrinks to zero, so the annualized log return settles at $\mu - \sigma^2/2$. The lecturer emphasizes this: GBM "grows at a constant rate with some variability", and the variability of the rate vanishes over very long periods. Chapter 17 (Section 17.8) simulated the same average log return. Its consequence is that the probability of ending below the starting price,

$$
P(P_T < P_0) = P\big(\ln(P_T/P_0) < 0\big) = \Phi\Big(-\frac{(\mu - \sigma^2/2)\sqrt T}{\sigma}\Big) ,
$$

tends to 0 if $\mu > \sigma^2/2$ and to 1 if $\mu < \sigma^2/2$, whatever the expected return. Figure 20.2 plots it for $\mu = 0.10$ and three volatilities. All three assets have the same expected price $P_0e^{0.10T}$ at every horizon. For $\sigma = 0.2$ the drag is 0.02 and losses become rare ($P = 0.103$ at 10 years). For $\sigma = 0.4$ the drag is 0.08, leaving a log drift of only 0.02, and the probability of a loss is still 0.362 after 50 years. For $\sigma = 0.6$ the drag 0.18 exceeds $\mu$, and the probability of a loss *rises* with the horizon, to 0.827 at 50 years.

<!-- visual:f20-2 -->

The lecturer connects this with simulated GBM paths over four years ($\mu = 0.30$, $\sigma = 0.40$): a few of 50 paths grow by a factor of 10 to 20, which he compares with the extraordinary multi-year returns of a few famous stocks, while many others languish. A modest-looking lognormal model is consistent with a handful of spectacular winners.

## 20.7 Stochastic differential equations

### Definition

A **stochastic differential equation** (SDE) is

$$
dX(t) = \mu(t, X(t))\,dt + \sigma(t, X(t))\,dB(t), \qquad X(0) = x_0 ,
$$

where $B$ is a standard Brownian motion and the **drift** $\mu(t, x)$ and **diffusion coefficient** $\sigma(t, x)$ are given functions of time and space. A process $X$ is a **solution** if it is adapted, has continuous paths, and satisfies the integral equation

$$
X(t) = x_0 + \int_0^t\mu(s, X(s))\,ds + \int_0^t\sigma(s, X(s))\,dB(s) \qquad\text{for all } t \ge 0 .
$$

(The slide omits $x_0$, which corresponds to starting at 0.) The unknown $X$ appears on both sides, inside an ordinary integral and inside an Itô integral. That the second integral makes sense is the work of Sections 20.3 and 20.4. Whether a solution exists, and whether there is only one, is the next question. It is not automatic, even for ordinary differential equations, which are the special case $\sigma = 0$.

### Existence and uniqueness

> **Theorem 20.11 (existence and uniqueness; Lecture 25 slides, Theorem 2.1)**
>
> Suppose that on $0 \le t \le T$ the coefficients satisfy, for some constant $K$ and all $x, y$:
>
> - the **space-variable Lipschitz condition** $|\mu(t, x) - \mu(t, y)|^2 + |\sigma(t, x) - \sigma(t, y)|^2 \le K|x - y|^2$;
> - the **spatial growth condition** $|\mu(t, x)|^2 + |\sigma(t, x)|^2 \le K(1 + |x|^2)$.
>
> Then the SDE with $X(0) = x_0$ has a continuous adapted solution with $\sup_{0 \le t \le T}E[X_t^2] < \infty$ (uniformly bounded in $L^2(dP)$). Moreover, if $X_t$ and $Y_t$ are both continuous $L^2$-bounded solutions, then $P(X_t = Y_t \text{ for all } t \in [0, T]) = 1$.

The slide's conclusion: "Many SDEs have solutions which are essentially unique." In the video the lecturer explains "essentially": with probability 1 the two solution paths are the same. He also describes the conditions informally as the drift and the volatility "not getting too wild", and says the proof belongs to advanced books on stochastic calculus. Here is what each condition does, and where the proof comes from.

*The Lipschitz condition prevents branching.* It says the coefficients cannot change faster than linearly as the state moves. Without it, solutions can split. A classical deterministic example (beyond the course): $dX = 3X^{2/3}\,dt$ with $X(0) = 0$ is solved both by $X(t) = 0$ and by $X(t) = t^3$ (check: $\frac{d}{dt}t^3 = 3t^2 = 3(t^3)^{2/3}$). The coefficient $3x^{2/3}$ has infinite slope at $x = 0$, so no Lipschitz constant exists there.

*The growth condition prevents explosion.* It allows coefficients to grow at most linearly in $|x|$. Without it, solutions can run off to infinity in finite time. Example (beyond the course): $dX = X^2\,dt$ with $X(0) = 1$ has the solution $X(t) = 1/(1 - t)$, which explodes at $t = 1$. The coefficient $x^2$ grows faster than linearly.

*Sketch of the proof (beyond the course).* Existence comes from **Picard iteration**, as for ordinary differential equations: start with $X^{(0)}(t) = x_0$ and define $X^{(k+1)}(t) = x_0 + \int_0^t\mu(s, X^{(k)}(s))\,ds + \int_0^t\sigma(s, X^{(k)}(s))\,dB_s$. The Itô isometry turns the mean-square distance between successive iterates of the stochastic integral into $E\int_0^t|\sigma(s, X^{(k)}) - \sigma(s, X^{(k-1)})|^2\,ds$, and the Lipschitz condition bounds that by $K\int_0^tE|X^{(k)} - X^{(k-1)}|^2\,ds$. Iterating gives bounds like $C(Kt)^k/k!$, which are summable, so the iterates converge. The growth condition keeps $E[X_t^2]$ finite along the way. Uniqueness uses the same estimate for the difference of two solutions together with Gronwall's inequality. See Øksendal, Chapter 5, or Steele, Chapter 9.

> **Worked example 20.9: checking the conditions**
>
> *Geometric Brownian motion* with $\mu = 0.30$, $\sigma = 0.40$ has $\mu(t, x) = 0.30x$ and $\sigma(t, x) = 0.40x$. Then $|\mu(t, x) - \mu(t, y)|^2 + |\sigma(t, x) - \sigma(t, y)|^2 = (0.09 + 0.16)|x - y|^2 = 0.25|x - y|^2$, and $|\mu(t, x)|^2 + |\sigma(t, x)|^2 = 0.25x^2 \le 0.25(1 + x^2)$. Both conditions hold with $K = 0.25 = \mu^2 + \sigma^2$.
>
> *The Ornstein–Uhlenbeck equation* below, $\mu(t, x) = -\alpha(x - m)$ and $\sigma(t, x) = \sigma$, has Lipschitz constant $\alpha^2$ (the constant $\sigma$ cancels in the difference). For growth, $(a + b)^2 \le 2a^2 + 2b^2$ gives $\alpha^2(x - m)^2 + \sigma^2 \le 2\alpha^2x^2 + 2\alpha^2m^2 + \sigma^2 \le K(1 + x^2)$ with $K = \max(2\alpha^2,\ 2\alpha^2m^2 + \sigma^2)$.
>
> *A failure:* $\sigma(t, x) = \sqrt{|x|}$, which appears in square-root interest-rate models, is not Lipschitz at 0 (its slope is infinite there), so Theorem 20.11 does not apply. Such models need a finer theorem; the conditions of Theorem 20.11 are sufficient, not necessary.

### Coefficient matching: solving the GBM equation

Lecture 25 solves SDEs by **coefficient matching**. For geometric Brownian motion,

$$
dX(t) = \mu X(t)\,dt + \sigma X(t)\,dB(t), \qquad X(0) = x_0 > 0 ,
$$

postulate a solution of the form $X(t) = f(t, B(t))$ with $f \in C^{1,2}$. By Theorem 20.7,

$$
dX(t) = \Big(f_t + \frac12f_{xx}\Big)dt + f_x\,dB(t) .
$$

For this to equal $\mu f\,dt + \sigma f\,dB$, the coefficients of $dt$ and of $dB$ must agree:

$$
\mu f = f_t + \frac12f_{xx}, \qquad \sigma f = f_x .
$$

Solve the second equation first. It says $\partial(\ln f)/\partial x = \sigma$, so $\ln f = \sigma x + g(t)$ for some function $g$ of time alone, that is, $f(t, x) = e^{\sigma x + g(t)}$. Substitute into the first: $f_t = g'(t)f$ and $f_{xx} = \sigma^2f$, so

$$
\mu f = g'(t)f + \frac{\sigma^2}{2}f \quad\Longrightarrow\quad g'(t) = \mu - \frac{\sigma^2}{2} .
$$

With $e^{g(0)} = x_0$ this gives $f(t, x) = x_0e^{\sigma x + (\mu - \sigma^2/2)t}$, and

$$
X(t) = x_0\exp\Big(\Big(\mu - \frac{\sigma^2}{2}\Big)t + \sigma B(t)\Big) .
$$

This agrees with Section 20.6. GBM satisfies the hypotheses of Theorem 20.11 (Worked example 20.9), so this is *the* solution: no other $L^2$-bounded continuous solution exists. $X(t)$ is lognormal with log-mean $(\mu - \sigma^2/2)t$ and log-variance $\sigma^2t$, and $E[X(t)] = x_0e^{(\mu - \sigma^2/2)t}E[e^{\sigma B(t)}] = x_0e^{\mu t}$. (The slide labels the second lognormal parameter "$\sigma_\ast = \sigma t$" and the transcript repeats "standard deviation is sigma t"; the log standard deviation is $\sigma\sqrt t$, the log variance $\sigma^2t$.)

### The paradox of geometric Brownian motion

The slide poses a puzzle. If $0 < \mu < \sigma^2/2$, then

$$
E[X(t)] = x_0e^{\mu t} \to \infty \qquad\text{while}\qquad P[X(t) < c] \to 1 \text{ for any fixed } c > 0 .
$$

The resolution is in Theorem 20.10: the log drift $\mu - \sigma^2/2$ is negative, so $\ln X(t)$ drifts to $-\infty$, and $P[X(t) < c] = \Phi\big((\ln(c/x_0) - (\mu - \sigma^2/2)t)/(\sigma\sqrt t)\big) \to \Phi(+\infty) = 1$. The mean nevertheless explodes because it is carried by an ever-smaller probability of ever-larger values. The lecturer finds this consistent with equity markets: a few stocks do extraordinarily well, many end close to zero, and the average still grows.

> **Worked example 20.10: rising mean, vanishing typical value**
>
> Take $\mu = 0.05$ and $\sigma = 0.40$, so $\sigma^2/2 = 0.08 > \mu$ and the log drift is $-0.03$.
>
> *After 100 years.* $E[X(100)]/x_0 = e^{5} = 148.4$, but the median is $x_0e^{-3} = 0.0498\,x_0$. The probability of ending below the starting value is $\Phi(0.03\times 100/(0.40\times 10)) = \Phi(0.75) = 0.773$.
>
> *After 1000 years.* The mean factor is $e^{50} \approx 5.2\times 10^{21}$, while $P(X(1000) < x_0) = \Phi(0.03\sqrt{1000}/0.40) = \Phi(2.372) = 0.991$.
>
> An investor who owns one such asset will very probably lose; an index of many independent such assets has a total value that tracks the mean only as long as it contains enough of the rare winners.

### The Ornstein–Uhlenbeck process

Not every quantity should wander off like Brownian motion. Interest rates, volatilities and spreads tend to return to a typical level. The **Ornstein–Uhlenbeck (OU) process** models this:

$$
dX_t = -\alpha(X_t - \mu)\,dt + \sigma\,dB_t, \qquad X_0 = x_0 ,
$$

with $\alpha > 0$, $\sigma > 0$ and $-\infty < \mu < \infty$. The drift $-\alpha(X_t - \mu)$ is negative when $X_t > \mu$ and positive when $X_t < \mu$: the process is pulled toward $\mu$ at a speed proportional to its distance, while the local variability $\sigma$ is constant. The slides list two applications: the velocity of a gas molecule (Ornstein and Uhlenbeck, 1931, with $\mu$ the average velocity), and the **Vasicek model** of interest rates, with $\mu$ the target short rate of the Federal Reserve or the equilibrium risk-free rate of an economy.

**Product-process solution.** Take $\mu = 0$ first. Following the slides, postulate

$$
X_t = a(t)\Big(x_0 + \int_0^t b(s)\,dB_s\Big)
$$

with differentiable deterministic functions $a$ and $b$. Write $Y_t = x_0 + \int_0^tb(s)\,dB_s$, so $dY_t = b(t)\,dB_t$, and apply Theorem 20.8 to $f(t, y) = a(t)y$: $f_t = a'(t)y$, $f_y = a(t)$, $f_{yy} = 0$. There is no Itô correction, and

$$
dX_t = a'(t)Y_t\,dt + a(t)b(t)\,dB_t = \frac{a'(t)}{a(t)}X_t\,dt + a(t)b(t)\,dB_t .
$$

Matching coefficients with $dX_t = -\alpha X_t\,dt + \sigma\,dB_t$:

$$
\frac{a'(t)}{a(t)} = -\alpha, \qquad a(t)b(t) = \sigma .
$$

With $a(0) = 1$ (so that $X_0 = x_0$), $a(t) = e^{-\alpha t}$ and $b(t) = \sigma e^{\alpha t}$. Therefore

$$
X_t = e^{-\alpha t}\Big(x_0 + \int_0^t\sigma e^{\alpha s}\,dB_s\Big) = x_0e^{-\alpha t} + \sigma\int_0^te^{-\alpha(t - s)}\,dB_s .
$$

For general $\mu$, the process $X_t - \mu$ satisfies the $\mu = 0$ equation, so

$$
X_t = \mu + (x_0 - \mu)e^{-\alpha t} + \sigma\int_0^te^{-\alpha(t - s)}\,dB_s .
$$

> **Theorem 20.12 (properties of the Ornstein–Uhlenbeck process)**
>
> For the solution above, $X_t$ is normal with
>
> $E[X_t] = \mu + (x_0 - \mu)e^{-\alpha t}, \qquad \mathrm{Var}[X_t] = \sigma^2\int_0^te^{-2\alpha(t - s)}\,ds = \frac{\sigma^2}{2\alpha}\big(1 - e^{-2\alpha t}\big) .$
>
> As $t \to \infty$, $X_t$ converges in distribution to $N(\mu, \sigma^2/(2\alpha))$. If $X_0$ is drawn from $N(\mu, \sigma^2/(2\alpha))$ independently of $B$, then $X_t$ has this distribution for every $t > 0$.

**Proof.** The integrand $e^{-\alpha(t - s)}$ is a deterministic continuous function of $s$, so by Theorem 20.5 the stochastic integral is normal with mean 0 and variance $\int_0^te^{-2\alpha(t - s)}\,ds$. Substituting $u = t - s$, this is $\int_0^te^{-2\alpha u}\,du = (1 - e^{-2\alpha t})/(2\alpha)$. Adding the deterministic part gives the mean. As $t \to \infty$, $e^{-\alpha t} \to 0$, so the mean tends to $\mu$ and the variance to $\sigma^2/(2\alpha)$; normal distributions with converging parameters converge in distribution. For the last claim, $X_t - \mu = (X_0 - \mu)e^{-\alpha t} + (\text{independent } N(0, \tfrac{\sigma^2}{2\alpha}(1 - e^{-2\alpha t})))$, whose variance is $\tfrac{\sigma^2}{2\alpha}e^{-2\alpha t} + \tfrac{\sigma^2}{2\alpha}(1 - e^{-2\alpha t}) = \tfrac{\sigma^2}{2\alpha}$. ∎

The lecturer calls this an ergodic property: unlike Brownian motion, whose variance grows without bound, the OU process settles into a fixed long-run distribution. The parameter $\alpha$ sets the speed: the gap to $\mu$ halves every $\ln 2/\alpha$ time units.

> **Worked example 20.11: a Vasicek short rate**
>
> Let the short rate follow OU dynamics with long-run level $\mu = 0.04$, speed $\alpha = 0.5$ per year and volatility $\sigma = 0.02$, starting from $x_0 = 0.06$. Look at $t = 2$ years.
>
> *Mean.* $0.04 + 0.02e^{-1} = 0.04 + 0.00736 = 0.04736$. The half-life of the gap is $\ln 2/0.5 = 1.386$ years, so after two years (about 1.4 half-lives) the remaining gap is $e^{-1} = 36.8\%$ of the initial 2 percentage points: about 63% has closed.
>
> *Variance.* $\frac{0.0004}{1}(1 - e^{-2}) = 0.0004\times 0.8647 = 0.000346$, a standard deviation of $0.0186$. The long-run standard deviation is $0.02/\sqrt{1} = 0.02$, and the long-run 95% range is roughly $0.04 \pm 0.04$, that is $[0, 0.08]$.
>
> *A limitation.* Because $X_t$ is normal, negative rates have positive probability: $P(X_2 < 0) = \Phi(-0.04736/0.0186) = \Phi(-2.546) = 0.0054$. Whether that is a flaw depends on the market; several currencies have had negative policy rates.

Figure 20.3 shows three simulated OU paths with these parameters, the mean curve and the $\pm 2$ standard deviation band of Theorem 20.12. Notice that the band starts with zero width at $x_0$, widens quickly, and then stops widening at $\mu \pm 2\sigma/\sqrt{2\alpha}$, while a Brownian band would keep growing like $\sqrt t$.

<!-- visual:f20-3 -->

### Systems of SDEs and numerical methods

Several quantities driven by several sources of noise form a **system**,

$$
d\vec X_t = \vec\mu(t, \vec X_t)\,dt + \sigma(t, \vec X_t)\,d\vec B_t, \qquad \vec X_0 = \vec x_0 ,
$$

where $\vec X_t$ and $\vec\mu$ have $m$ components, $\vec B_t = (B^{(1)}_t, \ldots, B^{(m)}_t)$ collects $m$ independent Brownian motions, and $\sigma$ is an $m$ by $m$ matrix of coefficients $\sigma_{ij}(t, \vec X_t)$. The course's example is a particle with position $X_t$ and mean-reverting velocity $V_t$:

$$
dX_t = V_t\,dt + \sigma_1\,dB^{(1)}_t, \qquad dV_t = -\alpha(V_t - \mu)\,dt + \sigma_2\,dB^{(2)}_t ,
$$

that is $\vec X_t = (X_t, V_t)$, $\vec\mu = (V_t, -\alpha(V_t - \mu))$ and $\sigma = \begin{bmatrix}\sigma_1 & 0\\ 0 & \sigma_2\end{bmatrix}$. The matrix $\sigma\sigma^{\mathsf T}$ is the instantaneous covariance of the increments, $d\vec X\,d\vec X^{\mathsf T} = \sigma\sigma^{\mathsf T}dt$.

Most SDEs have no closed-form solution. The course lists three families of numerical methods: finite-difference methods (for the associated PDEs), Monte Carlo methods (simulating paths) and tree methods (Chapter 18's binomial trees). *Beyond the slides,* the simplest Monte Carlo scheme is the **Euler–Maruyama** method, the stochastic analogue of Euler's method: on a grid with step $\Delta t$, set $\hat X_{i+1} = \hat X_i + \mu(t_i, \hat X_i)\Delta t + \sigma(t_i, \hat X_i)\sqrt{\Delta t}\,Z_{i+1}$ with independent standard normal $Z_i$. It uses the left endpoint, exactly as the Itô integral does. For OU there is also an exact recursion, used in Figure 20.3: $X_{t + \Delta t} = \mu + (X_t - \mu)e^{-\alpha\Delta t} + \sigma\sqrt{(1 - e^{-2\alpha\Delta t})/(2\alpha)}\,Z$.

## 20.8 The Black–Scholes differential equation by hedging

### The setup

Lecture 25 now uses Itô's lemma for the result that made it famous in finance. The lecturer notes that the class had already seen the derivation from a guest lecturer and in Dr. Strela's lecture (Chapter 18), "but I think it bears repeating here". The setup has two assets:

- an asset whose price follows GBM, $dP_t = \mu P_t\,dt + \sigma P_t\,dB_t$;
- a derivative contingent on it, for example a call option, whose price is $G_t = G(t, P_t)$ for some smooth function $G$: it depends only on the current price and the current time.

There is also a riskless asset that earns the continuously compounded interest rate $r$.

### Step 1: Itô's lemma for the derivative

By Theorem 20.9 with drift $\mu P$ and volatility $\sigma P$,

$$
dG_t = \Big(\frac{\partial G}{\partial P}\mu P_t + \frac{\partial G}{\partial t} + \frac12\frac{\partial^2G}{\partial P^2}\sigma^2P_t^2\Big)dt + \frac{\partial G}{\partial P}\sigma P_t\,dB_t .
$$

The slide then discretizes over a short interval $\Delta t$:

$$
\Delta P_t = \mu P_t\Delta t + \sigma P_t\Delta B_t, \qquad \Delta G_t = \Big(\frac{\partial G}{\partial P}\mu P_t + \frac{\partial G}{\partial t} + \frac12\frac{\partial^2G}{\partial P^2}\sigma^2P_t^2\Big)\Delta t + \frac{\partial G}{\partial P}\sigma P_t\Delta B_t .
$$

The key observation: *the same* $\Delta B_t$ drives both, and in $\Delta G_t$ it is multiplied by $\partial G/\partial P$ times the coefficient it has in $\Delta P_t$.

### Step 2: a portfolio without risk

The lecturer calls the next move "the brilliant argument". Construct a portfolio $V_t$ that cancels $\Delta B_t$: **short (sell) one derivative and buy $\partial G/\partial P$ shares of the asset**,

$$
V_t = -G_t + \frac{\partial G}{\partial P}(t, P_t)\,P_t .
$$

Holding the number of shares $\partial G/\partial P$ fixed over the short interval, the change in value is

$$
\begin{aligned}
\Delta V_t &= -\Delta G_t + \frac{\partial G}{\partial P}\Delta P_t\\
&= -\Big(\frac{\partial G}{\partial P}\mu P_t + \frac{\partial G}{\partial t} + \frac12\frac{\partial^2G}{\partial P^2}\sigma^2P_t^2\Big)\Delta t - \frac{\partial G}{\partial P}\sigma P_t\Delta B_t + \frac{\partial G}{\partial P}\mu P_t\Delta t + \frac{\partial G}{\partial P}\sigma P_t\Delta B_t\\
&= -\Big(\frac{\partial G}{\partial t} + \frac12\frac{\partial^2G}{\partial P^2}\sigma^2P_t^2\Big)\Delta t .
\end{aligned}
$$

Two pairs of terms cancel: the $\Delta B_t$ terms (that was the purpose) and, as a bonus, the $\mu$ terms. The change in value has no $\Delta B_t$ component: over the next instant the portfolio is riskless.

### Step 3: no arbitrage

A riskless portfolio must earn the riskless rate, or there would be an arbitrage (Chapter 3): if it earned more, borrow at $r$ and buy it; if less, sell it and lend at $r$. So $\Delta V_t = V_t\cdot r\Delta t$. Equating the two expressions for $\Delta V_t$,

$$
-\Big(\frac{\partial G}{\partial t} + \frac12\frac{\partial^2G}{\partial P^2}\sigma^2P_t^2\Big)\Delta t = \Big(-G_t + \frac{\partial G}{\partial P}P_t\Big)r\Delta t .
$$

Divide by $\Delta t$ and rearrange.

> **Theorem 20.13 (the Black–Scholes differential equation)**
>
> Under the assumptions above, the price $G(t, P)$ of any derivative contingent on $P$ satisfies
>
> $\displaystyle\frac{\partial G}{\partial t} + rP\frac{\partial G}{\partial P} + \frac12\sigma^2P^2\frac{\partial^2G}{\partial P^2} = rG .$
>
> Different derivatives are distinguished by their terminal (boundary) conditions, for example $G(T, P) = \max(P - K, 0)$ for a European call with strike $K$ and expiry $T$, and $G(T, P) = \max(0, K - P)$ for a European put.

### What the derivation shows, and what it assumes

*No $\mu$.* The expected return of the asset has disappeared. Two investors who disagree about $\mu$ but agree on $\sigma$ and $r$ must agree on the price of every derivative. Chapter 18 explains this through risk-neutral valuation: the equation is the same as if the asset grew at the riskless rate.

*Any derivative.* The lecturer stresses that the equation is not special to calls and puts. It holds for any contingent claim whose price is a function $G(t, P_t)$ of the current asset price and time, provided there is no arbitrage. Only the terminal condition changes.

*A hedging strategy comes with the price.* The portfolio $V_t$ is a recipe: hold $\partial G/\partial P$ shares per derivative sold. This number is the option's **delta**, and following it over time is **delta hedging**.

*Rebalancing.* A student asked in Lecture 25 whether the number of shares changes over time. The lecturer agreed: the argument is exact for infinitesimal increments, but as time passes $\partial G/\partial P$ changes, so the hedger must keep adjusting the number of shares; "that's where delta hedging comes into play". Strictly, the step "hold $\partial G/\partial P$ fixed over $\Delta t$" also ignores the cash needed for rebalancing. The rigorous version builds a *self-financing* replicating portfolio and reaches the same equation; Chapter 18 gives it. Our interactive tests what happens when rebalancing is discrete.

*The boundary condition is part of the problem.* Theorem 20.13 alone has infinitely many solutions (Exercise 15 finds several). The terminal payoff singles out one. Solving it is done by transforming it into the heat equation, by "changing the scale of time, reversing time, and doing some other normalizations", in the lecturer's words; Chapter 18 carries this out and obtains the Black–Scholes formula. Section 20.9 studies the heat equation itself.

> **Worked example 20.12: checking the equation and the hedge for a call**
>
> Take $P = 100$, strike $K = 100$, $r = 0.05$, $\sigma = 0.20$ and time to expiry $\tau = T - t = 0.5$ year. The Black–Scholes call price (Chapter 18) is $C = P\Phi(d_1) - Ke^{-r\tau}\Phi(d_2)$ with $d_1 = [\ln(P/K) + (r + \sigma^2/2)\tau]/(\sigma\sqrt\tau)$ and $d_2 = d_1 - \sigma\sqrt\tau$. Here we only check it against Theorem 20.13.
>
> *Price and partial derivatives.* $d_1 = (0 + 0.07\times 0.5)/(0.2\sqrt{0.5}) = 0.035/0.14142 = 0.2475$ and $d_2 = 0.1061$. Then $C = 6.8887$, $\partial C/\partial P = \Phi(d_1) = 0.5977$, $\partial^2C/\partial P^2 = \varphi(d_1)/(P\sigma\sqrt\tau) = 0.027359$ (with $\varphi$ the standard normal density), and $\partial C/\partial t = -P\varphi(d_1)\sigma/(2\sqrt\tau) - rKe^{-r\tau}\Phi(d_2) = -8.1160$ per year.
>
> *The PDE.* $\partial C/\partial t + rP\,\partial C/\partial P + \tfrac12\sigma^2P^2\,\partial^2C/\partial P^2 = -8.1160 + 2.9887 + 5.4717 = 0.3444$, and $rC = 0.05\times 6.8887 = 0.3444$. The equation holds.
>
> *The hedge portfolio.* Short one call and buy 0.5977 shares: $V = -6.8887 + 59.7734 = 52.8847$. Its riskless drift is $-(\partial C/\partial t + \tfrac12\sigma^2P^2\,\partial^2C/\partial P^2) = -(-8.1160 + 5.4717) = 2.6442$ per year, and $rV = 0.05\times 52.8847 = 2.6442$.
>
> *One trading day.* With $\Delta t = 1/252$, the portfolio changes by approximately $-\tfrac12\Gamma(\Delta P)^2 - \Theta\Delta t$, where $\Gamma = \partial^2C/\partial P^2$ and $\Theta = \partial C/\partial t$ (the delta terms cancel). A one-standard-deviation move has $(\Delta P)^2 = \sigma^2P^2\Delta t = 400/252 = 1.5873$, giving $-0.02171 + 0.03221 = 0.01049$, exactly $rV\Delta t = 2.6442/252 = 0.01049$. If the price does not move, the hedger gains $0.03221$; if it moves by two standard deviations, $(\Delta P)^2 = 6.349$ and the hedger loses $0.05465$. The hedge removes the *direction* of the move, not its *size*: on average over move sizes it earns exactly the riskless rate, because $E[(\Delta P)^2] \approx \sigma^2P^2\Delta t$.

The last paragraph shows what discrete hedging leaves behind: an error proportional to $(\Delta P)^2 - \sigma^2P^2\Delta t$ in each period. These errors have mean zero and are nearly independent from period to period, so they partly cancel. The interactive lets you sell a call at its Black–Scholes price, delta-hedge it with $N$ rebalancing dates, and look at the distribution of the final profit or loss over many simulated paths. Exercise 16 shows that the standard deviation of the hedging error falls roughly like $1/\sqrt N$, and you can watch it happen: with the default option, about 1.2 for 16 rebalancing dates, 0.43 for daily rebalancing and 0.30 for 256 dates. The mean error stays near zero whatever real-world drift $\mu$ you choose; the drift changes only the spread of the error a little (by moving paths to regions where $\Gamma$ is smaller or larger), never the price, as Theorem 20.13 predicts. By contrast, if the volatility actually realized differs from the $\sigma$ used to price and hedge, the mean error moves well away from zero: the hedger who sold at $\sigma = 0.20$ loses on average when the realized volatility is 0.25.

<!-- visual:i20-2 -->

## 20.9 The heat equation

### Definition and the physical picture

The Black–Scholes equation is a second-order PDE with one time and one space variable. The simplest member of that family is the **heat equation**: a function $u(x, t)$ of space $x \in \mathbb{R}$ and time $t \ge 0$ satisfies

$$
\frac{\partial u}{\partial t} = \lambda\frac{\partial^2u}{\partial x^2}
$$

for a constant $\lambda > 0$. It is also called the **diffusion equation**. The course's Example 1.1: $u(x, t)$ is the temperature at position $x$ along a long, thin bar of uniform material, perfectly insulated so that the temperature varies only with $x$ and $t$. The goal is the **initial value problem**: given $u(x, 0) = u_0(x)$ for all $x$, find $u(x, t)$ for $t > 0$.

The equation says that the temperature at a point rises where the profile is curved upward ($u_{xx} > 0$: the point is colder than its neighbours on average) and falls where it is curved downward. The lecturer makes the same observation for the density of Brownian motion: it "drops where there's strong negative curvature, and it rises where there's positive curvature", so the curves get flatter as time increases. Chapter 12 (Theorem 12.1) showed that the transition density of Brownian motion satisfies exactly this equation with $\lambda = \sigma^2/2$.

### Observation 1: superposition

The equation is linear: if $u_1$ and $u_2$ are solutions, so is $u_1 + u_2$, and so is $cu_1$ for any constant $c$, because derivatives of sums are sums of derivatives. More generally, for a family of solutions $u_s(x, t)$ indexed by $s \in \mathbb{R}$ and weights $c(s)$, the integral $\int_{-\infty}^\infty u_s(x, t)c(s)\,ds$ is a solution whenever differentiation under the integral sign is allowed. The strategy, in the slide's words: "solve general problem with superimposed solutions to easy problems".

### Observation 2: the fundamental solution

The easiest initial condition puts a unit of heat at a single point: the **Dirac delta** $\delta(x)$, which is 0 for $x \ne 0$ and has $\int\delta(x)\,dx = 1$. It is not a function in the ordinary sense; the lecturer calls it "in a sense, an imaginary function", the limit of ever-narrower normal densities. The solution is the normal density with mean 0 and variance $2\lambda t$:

$$
u_\delta(x, t) = \frac{1}{\sqrt{2\pi(2\lambda t)}}\exp\Big(-\frac{x^2}{4\lambda t}\Big) .
$$

**Check.** Take logarithms, $\ln u_\delta = -\tfrac12\ln(4\pi\lambda t) - x^2/(4\lambda t)$, and differentiate:

$$
\frac{\partial u_\delta}{\partial t} = u_\delta\Big(-\frac{1}{2t} + \frac{x^2}{4\lambda t^2}\Big), \qquad \frac{\partial u_\delta}{\partial x} = -\frac{x}{2\lambda t}u_\delta, \qquad \frac{\partial^2u_\delta}{\partial x^2} = u_\delta\Big(\frac{x^2}{4\lambda^2t^2} - \frac{1}{2\lambda t}\Big) .
$$

Multiplying the last by $\lambda$ gives $u_\delta(x^2/(4\lambda t^2) - 1/(2t))$, which is $\partial u_\delta/\partial t$. As $t \to 0$ the density concentrates at 0 while keeping total mass 1, so $u_\delta \to \delta$. The slides take $\lambda = \tfrac12$ as the "simple case" (any $\lambda$ can be reached by rescaling time); then $u_\delta$ is the $N(0, t)$ density, the density of $B_t$.

### Observation 3: general initial conditions

Any initial condition is a superposition of deltas, $u_0(x) = \int_{-\infty}^\infty\delta(x - s)u_0(s)\,ds$. A delta placed at $s$ produces $u_\delta(x - s, t)$, so by superposition (with $\lambda = \tfrac12$)

$$
u(x, t) = \int_{-\infty}^\infty u_\delta(x - s, t)\,u_0(s)\,ds = \int_{-\infty}^\infty\frac{1}{\sqrt{2\pi t}}e^{-(x - s)^2/(2t)}\,u_0(s)\,ds .
$$

If the integral exists and we may differentiate under it, $u_t$ and $u_{xx}$ are the integrals of $\partial u_\delta/\partial t$ and $\partial^2u_\delta/\partial x^2$ against $u_0$, so $u$ satisfies the heat equation. Asked when this is allowed, the lecturer answers that it works when $u_0$ is sufficiently smooth and its derivatives bounded, and otherwise by limits.

**The probabilistic reading.** The kernel $e^{-(x - s)^2/(2t)}/\sqrt{2\pi t}$, as a function of $s$, is the $N(x, t)$ density. Let $X_t = x + \int_0^t 1\,dB_s = x + B_t$ be Brownian motion started at $x$, so $X_t \sim N(x, t)$. Then

$$
u(x, t) = E_x[u_0(X_t)] = E[u_0(x + B_t)] .
$$

The solution of the heat equation is the expected initial profile, evaluated at where a Brownian particle started at $x$ is at time $t$.

**Example: an indicator.** With $u_0(x) = \mathbf{1}(a < x < b)$, a bar heated on $(a, b)$ only,

$$
u(x, t) = P\big(X_t \in (a, b) \mid X_0 = x\big) = \Phi\Big(\frac{b - x}{\sqrt t}\Big) - \Phi\Big(\frac{a - x}{\sqrt t}\Big) .
$$

### Solution by similarity

The slides give a second route, which does not need the delta function. Change the units of time and space, $\tau = \alpha t$ and $y = \beta x$, and set $v(y, \tau) = u(x, t)$. The chain rule gives $u_t = \alpha v_\tau$, $u_x = \beta v_y$ and $u_{xx} = \beta^2v_{yy}$, so $u_t = \lambda u_{xx}$ becomes $\alpha v_\tau = \beta^2\lambda v_{yy}$. If $\alpha = \beta^2$, then $v$ solves the same heat equation. So the equation is invariant under $t \to \alpha t$, $x \to \sqrt\alpha x$; this is Brownian scaling (Chapter 12, Theorem 12.5) in PDE form.

Look for a solution that is itself invariant: $u(x, t) = u(\sqrt\alpha x, \alpha t)$ for all $\alpha > 0$. Choosing $\alpha = 1/t$ gives $u(x, t) = u(x/\sqrt t, 1) = h(x/\sqrt t)$, a function of the single variable $y = x/\sqrt t$. Substitute: $u_t = h'(y)\cdot(-\tfrac12x\,t^{-3/2})$ and $u_{xx} = h''(y)/t$, so

$$
-h'(y)\frac{x}{2t^{3/2}} = \lambda\frac{h''(y)}{t} \quad\Longrightarrow\quad -h'(y)\frac{y}{2} = \lambda h''(y) \quad\Longrightarrow\quad \frac{h''(y)}{h'(y)} = [\ln h'(y)]' = -\frac{y}{2\lambda} .
$$

Integrating, $\ln h'(y) = -y^2/(4\lambda) + \text{const}$, so $h'(y) = ce^{-y^2/(4\lambda)}$: a multiple of the $N(0, 2\lambda)$ density. Integrating once more and normalizing so that $h(-\infty) = 0$ and $h(\infty) = 1$ gives $h(y) = \Phi(y/\sqrt{2\lambda})$, and

$$
u(x, t) = \Phi\Big(\frac{x}{\sqrt{2\lambda t}}\Big) .
$$

As $t \to 0$ this tends to 1 for $x > 0$, to 0 for $x < 0$, and equals $\tfrac12$ at $x = 0$: it solves the problem whose initial condition is a unit step at 0. Shifting the step to $a$ gives $\Phi((x - a)/\sqrt{2\lambda t})$, and the difference of the solutions for steps at $a$ and $b$,

$$
u(x, t) = \Phi\Big(\frac{x - a}{\sqrt{2\lambda t}}\Big) - \Phi\Big(\frac{x - b}{\sqrt{2\lambda t}}\Big) ,
$$

solves the problem with initial condition 1 on $(a, b)$, $\tfrac12$ at the two endpoints and 0 outside. For $\lambda = \tfrac12$ this is the indicator example again, because $\Phi(z) = 1 - \Phi(-z)$. The slide's note: "easy(!) solutions for any step function $u(x, 0)$", and by limits of step functions, for essentially any initial condition.

> **Worked example 20.13: heat in a bar, and a Brownian probability**
>
> A bar is heated to temperature 1 on $(0, 2)$ and is at 0 elsewhere; $\lambda = \tfrac12$. Find the temperature at $x = 0.5$ after $t = 0.25$.
>
> *Formula.* $u(0.5, 0.25) = \Phi((2 - 0.5)/0.5) - \Phi((0 - 0.5)/0.5) = \Phi(3) - \Phi(-1) = 0.99865 - 0.15866 = 0.8400$.
>
> *Probability reading.* This is the probability that a Brownian motion started at 0.5 lies in $(0, 2)$ at time 0.25: its standard deviation is $\sqrt{0.25} = 0.5$, so it is very unlikely to have crossed 2 (three standard deviations away) and has about a 16% chance of being below 0 (one standard deviation away).
>
> *Faster diffusion.* With $\lambda = 1$, $\sqrt{2\lambda t} = \sqrt{0.5} = 0.7071$, and $u = \Phi(1.5/0.7071) - \Phi(-0.5/0.7071) = \Phi(2.121) - \Phi(-0.707) = 0.7433$: more heat has leaked out past $x = 0$.
>
> *Conservation.* For every $t$, $\int_{-\infty}^\infty u(x, t)\,dx = b - a = 2$: heat spreads but is not lost, just as probability mass is conserved.

Figure 20.4 plots this solution at several times. The initial block of heat (the indicator) rounds off at the edges first, then flattens into a bell shape, while the area under every curve stays equal to 2.

<!-- visual:f20-4 -->

### From martingales to the heat equation

The heat equation and the martingale condition of Section 20.5 are two views of one fact. The following argument uses only Theorem 20.7 and is a simple case of what is known as the Feynman–Kac formula (beyond the slides, but it ties the two lectures together).

Let $u$ solve $u_t = \tfrac12u_{xx}$ with $u(x, 0) = u_0(x)$, fix $T > 0$ and $x$, and define $f(s, y) = u(y, T - s)$ for $0 \le s \le T$ (time runs backward). Then $f_s = -u_t$ and $f_{yy} = u_{xx}$, so

$$
f_s + \tfrac12f_{yy} = -u_t + \tfrac12u_{xx} = 0 ,
$$

which is the PDE condition. Hence $f(s, x + B_s)$ is a martingale (given the integrability condition), and its expectation is constant:

$$
u(x, T) = f(0, x) = E[f(T, x + B_T)] = E[u(x + B_T, 0)] = E[u_0(x + B_T)] .
$$

This is the probabilistic reading of Observation 3, derived from Itô's formula. The same idea, applied to the Black–Scholes equation after the change of variables, gives the risk-neutral pricing formula of Chapter 18: the price is a discounted expected payoff.

## 20.10 What the models assume

The calculus of this chapter is exact mathematics; its use in finance rests on modelling assumptions worth stating plainly.

- **Continuous paths.** Itô's formula as stated requires continuous Brownian-driven paths. Prices jump on news (Chapter 17); then Itô's formula needs jump terms, and the hedging argument of Section 20.8 no longer removes all risk.
- **Known, constant volatility.** GBM, the hedging argument and the heat-equation transform assume a constant $\sigma$. Chapter 15 showed that volatility clusters and changes. With stochastic volatility a second source of noise appears that the stock alone cannot hedge.
- **Continuous, frictionless trading.** The riskless portfolio exists only instantaneously; real hedges are rebalanced at discrete times and pay transaction costs, leaving the error explored in the interactive of Section 20.8.
- **Hypotheses of the theorems.** Itô's formula needs $f \in C^{1,2}$; option payoffs such as $\max(P - K, 0)$ have a kink at the strike, which is harmless before expiry (the price is smooth for $\tau > 0$) but matters for hedging near expiry, where $\Gamma$ becomes very large. The existence theorem needs Lipschitz and growth conditions; popular models such as square-root diffusions need finer results.
- **Normal log returns.** Theorem 20.10 makes log returns exactly normal. Real returns have fatter tails (Chapters 10, 15 and 17), so GBM probabilities of large moves, like those in Worked example 20.8, are typically too small.
- **Real-world versus pricing drift.** The ruin probabilities of Section 20.5 and the forecasts of Section 20.6 use the real-world drift $\mu$, which is hard to estimate (Chapter 17); derivative prices use none of it.

## 20.11 Exercises

1. **(Concept)** Take $\Delta t = 0.01$ and $\Delta B \sim N(0, \Delta t)$. (a) Compute the standard deviations of $\Delta t\,\Delta B$ and of $(\Delta B)^2 - \Delta t$, and the mean of $(\Delta B)^4$. (b) Over $[0, 1]$ there are $n = 100$ such steps. Find the mean and standard deviation of $\sum(\Delta B_i)^2$, the standard deviation of $\sum\Delta t\,\Delta B_i$, and the mean of $\sum(\Delta B_i)^4$. (c) Use (b) to explain the rules $dt\cdot dB = 0$ and $dB\cdot dB = dt$, and why $dB$ itself is not 0.
2. **(Computation)** A trader holds 1 share on $(0, 1]$, $-2$ shares on $(1, 3]$ and $0.5$ shares on $(3, 4]$ of an asset whose price is a standard Brownian motion. (a) Find the distribution of the gain $I$. (b) Find $P(I < -3)$. (c) Evaluate $I$ on a path with $B_1 = 0.5$, $B_3 = 1.2$, $B_4 = 0.9$.
3. **(Computation)** For the left-endpoint sum $I_n = \sum_{i=0}^{n-1}B_{t_i}(B_{t_{i+1}} - B_{t_i})$ on the grid $t_i = iT/n$, show that $\mathrm{Var}[I_n] = T^2(n - 1)/(2n)$. Evaluate it for $T = 1$ and $n = 4$, and find its limit.
4. **(Proof)** Let $J_n = \sum_{i=0}^{n-1}B_{t_{i+1}}(B_{t_{i+1}} - B_{t_i})$ be the right-endpoint sum on the grid $t_i = iT/n$. (a) Show that $J_n = \tfrac12B_T^2 + \tfrac12\sum_i(B_{t_{i+1}} - B_{t_i})^2$ exactly. (b) Show that $E[J_n] = T$ for every $n$. (c) Explain why $J_n$ is not an Itô sum and why its limit cannot be a martingale started at 0.
5. **(Computation and proof)** (a) Use Itô's formula with $F(x) = x^3/3$ to show $\int_0^t B_s^2\,dB_s = \tfrac13B_t^3 - \int_0^t B_s\,ds$. (b) Check that both sides have mean 0. (c) Use the Itô isometry to show that the variance of either side is $t^3$, and confirm this by computing $\mathrm{Var}[\tfrac13B_t^3 - \int_0^tB_s\,ds]$ directly.
6. **(Computation)** (a) Use Theorem 20.7 with $f(t, x) = tx$ to show $\int_0^ts\,dB_s = tB_t - \int_0^tB_s\,ds$. (b) Compute $\mathrm{Cov}(B_t, \int_0^tB_s\,ds)$ and $\mathrm{Var}(\int_0^tB_s\,ds)$. (c) Use (a) and (b) to compute $\mathrm{Var}(\int_0^ts\,dB_s)$ and compare with Worked example 20.4.
7. **(Concept)** Which of the following are martingales? Use the PDE condition $f_t + \tfrac12f_{xx} = 0$. (a) $B_t^2 - t$; (b) $B_t^3 - 3tB_t$; (c) $e^{B_t}$; (d) $e^{B_t - t/2}$; (e) $tB_t$; (f) $e^{t/2}\cos B_t$. For (e), compute $E[tB_t]$ and explain why a constant mean does not make a process a martingale.
8. **(Computation)** Let $dP_t = \mu P_t\,dt + \sigma P_t\,dB_t$. (a) Use Itô's lemma to show that $Y_t = P_t^n$ satisfies $dY_t = \big(n\mu + \tfrac12n(n - 1)\sigma^2\big)Y_t\,dt + n\sigma Y_t\,dB_t$. (b) Deduce $E[P_T^n] = P_0^n\exp\big((n\mu + \tfrac12n(n - 1)\sigma^2)T\big)$. (c) With the course's values $\mu = 0.30$, $\sigma = 0.40$, $T = 0.5$, use $n = 1, 2$ to recover the mean and variance of Worked example 20.8.
9. **(Application)** A log price has drift $\mu = -0.05$ and volatility $\sigma = 0.25$. A trader sets a take-profit at a log gain of $0.20$ and a stop-loss at a log loss of $0.20$. Use the ruin formula of Section 20.5 to find the probability that the take-profit is reached first, and compare with the driftless case.
10. **(Application)** A stock follows GBM with $P_0 = 50$, $\mu = 0.12$ and $\sigma = 0.25$. For $T = 2$ years find (a) $E[P_T]$, the median of $P_T$ and the standard deviation of $P_T$; (b) $P(P_T > 60)$; (c) a central 95% interval for $P_T$.
11. **(Application)** An asset follows GBM with $\mu - \sigma^2/2 = 0.08$ and $\sigma = 0.60$. For how many years must it be held before the probability that its annualized continuously compounded return is negative drops to 10%? What does the answer say about judging a fund manager by past returns?
12. **(Proof)** (a) Show that the linear SDE $dX = (a + bX)\,dt + (c + dX)\,dB$ with constants $a, b, c, d$ satisfies the hypotheses of Theorem 20.11, and give a valid $K$. (b) Show that $x(t) = 1/(1 - t)$ solves $dx = x^2\,dt$, $x(0) = 1$, and say which hypothesis fails. (c) Show that $x(t) = 0$ and $x(t) = t^3$ both solve $dx = 3x^{2/3}\,dt$, $x(0) = 0$, and say which hypothesis fails.
13. **(Proof)** Use coefficient matching with $X(t) = f(t, B(t))$ to solve (a) $dX = \tfrac12\sigma^2X\,dt + \sigma X\,dB$, $X(0) = x_0$; (b) $dX = \sigma X\,dB$, $X(0) = 1$. Relate (b) to the exponential martingale of Section 20.5.
14. **(Application)** A short rate follows $dr = -0.3(r - 0.03)\,dt + 0.015\,dB$. (a) Find the long-run distribution, its standard deviation, the long-run probability of a negative rate, and the half-life of deviations. (b) Starting from $r_0 = 0.05$, find the mean and standard deviation of $r_5$.
15. **(Proof)** Show that each of the following satisfies the Black–Scholes equation: (a) $G = P$; (b) $G = Ke^{-r(T - t)}$; (c) $G = P - Ke^{-r(T - t)}$. (d) Find all exponents $a$ for which $G = P^a$ is a solution, and evaluate them for $r = 0.05$, $\sigma = 0.20$. (e) Interpret (a) to (c) financially, and explain why the existence of many solutions is not a contradiction.
16. **(Proof and application)** In the one-period analysis of Worked example 20.12, the hedged position's error over a step of length $\delta$ is approximately $e = -\tfrac12\Gamma P^2\sigma^2\delta\,(Z^2 - 1)$, where $\Delta B = \sqrt\delta\,Z$ with $Z \sim N(0, 1)$. (a) Derive this from the expression $-\tfrac12\Gamma(\Delta P)^2 - \Theta\Delta t$ and the PDE. (b) Show $E[e] = 0$ and $\mathrm{SD}[e] = \Gamma P^2\sigma^2\delta/\sqrt2$. (c) Treating $\Gamma P^2$ as constant and the errors as independent, show that the total error over $N$ equal steps of a life $\tau$ has standard deviation $\Gamma P^2\sigma^2\tau/\sqrt{2N}$. (d) Evaluate this for the option of Worked example 20.12 with daily rebalancing ($N = 126$) and with $N = 16$ and $N = 256$.
17. **(Computation)** Solve the heat equation $u_t = \tfrac12u_{xx}$ with $u(x, 0) = \mathbf{1}(-0.5 < x < 2)$ at $x = 0$, $t = 2$. Then verify directly that $u(x, t) = \Phi((b - x)/\sqrt t) - \Phi((a - x)/\sqrt t)$ satisfies $u_t = \tfrac12u_{xx}$.

### Solutions

> **Solution 20.1**
>
> (a) $\mathrm{SD}(\Delta t\,\Delta B) = \Delta t\sqrt{\Delta t} = 0.01\times 0.1 = 0.001$. Since $E[(\Delta B)^4] = 3(\Delta t)^2 = 0.0003$, $\mathrm{Var}[(\Delta B)^2] = 3(\Delta t)^2 - (\Delta t)^2 = 2(\Delta t)^2$, so $\mathrm{SD}[(\Delta B)^2 - \Delta t] = \sqrt2\,\Delta t = 0.01414$. The mean of $(\Delta B)^4$ is $0.0003$.
>
> (b) The steps are independent. $E[\sum(\Delta B_i)^2] = 100\times 0.01 = 1$, and $\mathrm{SD} = \sqrt{100\times 2\times 10^{-4}} = \sqrt{0.02} = 0.1414$. $\mathrm{SD}(\sum\Delta t\,\Delta B_i) = \sqrt{100}\times 0.001 = 0.01$. $E[\sum(\Delta B_i)^4] = 100\times 0.0003 = 0.03$.
>
> (c) In general, with $n = 1/\Delta t$ steps, $\sum(\Delta B_i)^2$ has mean 1 and standard deviation $\sqrt{2\Delta t} \to 0$: the squared increments add up to the elapsed time, which is "$dB\cdot dB = dt$". $\sum\Delta t\,\Delta B_i$ has standard deviation $\sqrt{n\,(\Delta t)^3} = \Delta t \to 0$, and $\sum(\Delta B_i)^4$ has mean $3\Delta t \to 0$: these contribute nothing in the limit. But $\sum|\Delta B_i|$ has mean $n\sqrt{2\Delta t/\pi} = \sqrt{2/(\pi\Delta t)} \to \infty$, so individual increments are far from negligible; their *signs* make their sum $B_1$ finite. That is why $dB$ is kept to first order while its square is replaced by $dt$.

> **Solution 20.2**
>
> (a) $I = \Delta_{(0,1]} - 2\Delta_{(1,3]} + 0.5\Delta_{(3,4]}$, a combination of independent normal increments with variances 1, 2, 1. So $I \sim N(0, 1^2(1) + 2^2(2) + 0.5^2(1)) = N(0, 9.25)$, with standard deviation $3.041$.
>
> (b) $P(I < -3) = \Phi(-3/3.041) = \Phi(-0.986) = 0.162$.
>
> (c) The increments are $0.5$, $1.2 - 0.5 = 0.7$ and $0.9 - 1.2 = -0.3$, so $I = 0.5 - 2(0.7) + 0.5(-0.3) = 0.5 - 1.4 - 0.15 = -1.05$.

> **Solution 20.3**
>
> By Theorem 20.1 with $a_i = B_{t_i}$, $E[a_i^2] = t_i = iT/n$ and $t_{i+1} - t_i = T/n$, so
>
> $\mathrm{Var}[I_n] = \sum_{i=0}^{n-1}\frac{iT}{n}\cdot\frac Tn = \frac{T^2}{n^2}\sum_{i=0}^{n-1}i = \frac{T^2}{n^2}\cdot\frac{(n - 1)n}{2} = \frac{T^2(n - 1)}{2n} .$
>
> For $T = 1$, $n = 4$: $3/8 = 0.375$ (check: $(0 + 0.25 + 0.5 + 0.75)\times 0.25 = 0.375$). As $n \to \infty$ the variance tends to $T^2/2$, the variance of $\tfrac12B_T^2 - \tfrac12T$, as found after Theorem 20.2.

> **Solution 20.4**
>
> (a) With $x = B_{t_i}$ and $y = B_{t_{i+1}}$: $y(y - x) = x(y - x) + (y - x)^2$. Summing and using the identity of Theorem 20.2 for $\sum x(y - x)$: $J_n = \tfrac12B_T^2 - \tfrac12\sum(\Delta_i)^2 + \sum(\Delta_i)^2 = \tfrac12B_T^2 + \tfrac12\sum(\Delta_i)^2$.
>
> (b) $E[B_T^2] = T$ and $E[\sum(\Delta_i)^2] = \sum T/n = T$, so $E[J_n] = \tfrac12T + \tfrac12T = T$.
>
> (c) The level $B_{t_{i+1}}$ multiplying the increment over $(t_i, t_{i+1}]$ is not known at $t_i$; it contains the increment itself, so the integrand is not adapted and Theorem 20.1 does not apply. Indeed $E[B_{t_{i+1}}\Delta_i] = E[\Delta_i^2] = T/n > 0$ term by term. The limit $\tfrac12B_T^2 + \tfrac12T$ has mean $T \ne 0$; a martingale started at 0 has mean 0 at every time, so it cannot be one.

> **Solution 20.5**
>
> (a) $F(x) = x^3/3$ has $F' = x^2 = f$ and $F'' = 2x = f'$, with $F(0) = 0$. The antiderivative rule gives $\int_0^tB_s^2\,dB_s = F(B_t) - \tfrac12\int_0^t2B_s\,ds = \tfrac13B_t^3 - \int_0^tB_s\,ds$.
>
> (b) The left side is an Itô integral with $E\int_0^tB_s^4\,ds = \int_0^t3s^2\,ds = t^3 < \infty$, so its mean is 0. On the right, $E[B_t^3] = 0$ (odd moment of a centred normal) and $E\int_0^tB_s\,ds = \int_0^tE[B_s]\,ds = 0$.
>
> (c) Isometry: $\mathrm{Var} = E\int_0^tB_s^4\,ds = \int_0^t3s^2\,ds = t^3$. Directly, write $Y = \tfrac13B_t^3$ and $Z = \int_0^tB_s\,ds$. Then $E[Y^2] = \tfrac19E[B_t^6] = \tfrac19\cdot 15t^3$. For $E[YZ] = \tfrac13\int_0^tE[B_t^3B_s]\,ds$, write $B_t = B_s + D$ with $D \sim N(0, t - s)$ independent of $B_s$: $E[B_s(B_s + D)^3] = E[B_s^4] + 3E[B_s^2]E[D^2] = 3s^2 + 3s(t - s) = 3st$, so $E[YZ] = \tfrac13\int_0^t3st\,ds = \tfrac12t^3$. And $E[Z^2] = \int_0^t\int_0^t\min(u, v)\,du\,dv = t^3/3$ (Solution 20.6). Hence $\mathrm{Var}(Y - Z) = \tfrac{15}{9}t^3 - 2\cdot\tfrac12t^3 + \tfrac13t^3 = \tfrac{15 - 9 + 3}{9}t^3 = t^3$.

> **Solution 20.6**
>
> (a) $f = tx$: $f_t = x$, $f_x = t$, $f_{xx} = 0$, $f(0, 0) = 0$. Theorem 20.7 gives $tB_t = \int_0^tB_s\,ds + \int_0^ts\,dB_s$.
>
> (b) $\mathrm{Cov}(B_t, \int_0^tB_s\,ds) = \int_0^t\mathrm{Cov}(B_t, B_s)\,ds = \int_0^ts\,ds = t^2/2$. $\mathrm{Var}(\int_0^tB_s\,ds) = \int_0^t\int_0^t\min(u, v)\,du\,dv = 2\int_0^t\int_0^vu\,du\,dv = 2\int_0^t\tfrac12v^2\,dv = t^3/3$.
>
> (c) $\mathrm{Var}(tB_t - \int B) = t^2\cdot t - 2t\cdot\tfrac{t^2}{2} + \tfrac{t^3}{3} = t^3 - t^3 + \tfrac{t^3}{3} = \tfrac{t^3}{3}$, the same as $\int_0^ts^2\,ds$ in Worked example 20.4 (with $t = 2$: $8/3$).

> **Solution 20.7**
>
> (a) $f = x^2 - t$: $f_t = -1$, $f_{xx} = 2$, so $f_t + \tfrac12f_{xx} = 0$: a martingale. (b) $f = x^3 - 3tx$: $f_t = -3x$, $f_{xx} = 6x$, sum $-3x + 3x = 0$: a martingale. (c) $f = e^x$: $f_t + \tfrac12f_{xx} = \tfrac12e^x \ne 0$: not a martingale; its mean $e^{t/2}$ grows. (d) $f = e^{x - t/2}$: $-\tfrac12f + \tfrac12f = 0$: a martingale (Example 4 with $\sigma = 1$). (e) $f = tx$: $f_t + \tfrac12f_{xx} = x \ne 0$: not a martingale, since $tB_t = \int_0^tB_s\,ds + \int_0^ts\,dB_s$ has a nonzero drift term. Yet $E[tB_t] = 0$ for all $t$. The martingale property concerns *conditional* expectations: $E[tB_t \mid \mathcal{F}_s] = tB_s \ne sB_s$ for $s < t$. (f) $f = e^{t/2}\cos x$: $f_t = \tfrac12f$, $f_{xx} = -f$, sum $\tfrac12f - \tfrac12f = 0$: a martingale (and bounded on bounded time intervals, so integrability holds). The polynomial and exponential cases also satisfy the integrability condition because all moments of $B_t$ are finite.

> **Solution 20.8**
>
> (a) $G = P^n$: $G_P = nP^{n-1}$, $G_t = 0$, $G_{PP} = n(n - 1)P^{n-2}$. Theorem 20.9: $dY = \big(nP^{n-1}\mu P + \tfrac12n(n - 1)P^{n-2}\sigma^2P^2\big)dt + nP^{n-1}\sigma P\,dB = \big(n\mu + \tfrac12n(n - 1)\sigma^2\big)Y\,dt + n\sigma Y\,dB$.
>
> (b) $Y$ is a GBM with drift $c = n\mu + \tfrac12n(n - 1)\sigma^2$, so by Theorem 20.10 $E[Y_T] = Y_0e^{cT}$.
>
> (c) $n = 1$: $E[P_T] = P_0e^{0.15} = 1.161834\,P_0$. $n = 2$: $c = 0.60 + 0.16 = 0.76$, $E[P_T^2] = P_0^2e^{0.38} = 1.46228\,P_0^2$. So $\mathrm{Var}[P_T] = P_0^2(e^{0.38} - e^{0.30}) = P_0^2(1.46228 - 1.34986) = 0.112426\,P_0^2 = (0.3353\,P_0)^2$, as in Worked example 20.8.

> **Solution 20.9**
>
> $\theta = 2\mu/\sigma^2 = -0.10/0.0625 = -1.6$, $A = B = 0.20$. Then $e^{\theta B} = e^{-0.32} = 0.7261$ and $e^{-\theta A} = e^{0.32} = 1.3771$, so $h(0) = (1 - 0.7261)/(1.3771 - 0.7261) = 0.2739/0.6510 = 0.4207$. Without drift the symmetric barriers give $B/(A + B) = 0.5$. The negative drift tilts the odds toward the stop-loss: about 42% versus 58%.

> **Solution 20.10**
>
> (a) $E[P_2] = 50e^{0.24} = 63.56$. The log drift is $\mu - \sigma^2/2 = 0.12 - 0.03125 = 0.08875$, so the median is $50e^{0.1775} = 59.71$. $\mathrm{SD}[P_2] = 50e^{0.24}\sqrt{e^{0.125} - 1} = 63.56\times 0.3649 = 23.19$.
>
> (b) $\ln(P_2/50) \sim N(0.1775, 0.125)$, standard deviation $0.25\sqrt2 = 0.3536$. $P(P_2 > 60) = P(\ln(P_2/50) > \ln 1.2 = 0.18232) = 1 - \Phi((0.18232 - 0.1775)/0.3536) = 1 - \Phi(0.0136) = 0.4946$: although the mean is above 60, slightly fewer than half the outcomes are.
>
> (c) $50\exp(0.1775 \pm 1.96\times 0.3536)$, from $29.86$ to $119.40$. The interval is asymmetric around the median, as lognormal intervals are.

> **Solution 20.11**
>
> By Theorem 20.10, $r \sim N(0.08, 0.36/T)$, so $P(r < 0) = \Phi(-0.08\sqrt T/0.60)$. Setting this equal to 0.10 needs $0.08\sqrt T/0.60 = 1.2816$, so $\sqrt T = 9.612$ and $T = 92.4$ years. Even a genuinely good, volatile asset (or manager) has a substantial chance of a negative realized return over any human career, so a short track record says little about the drift; Chapter 17 made the same point with simulated average returns.

> **Solution 20.12**
>
> (a) $|\mu(x) - \mu(y)|^2 + |\sigma(x) - \sigma(y)|^2 = (b^2 + d^2)|x - y|^2$, so the Lipschitz condition holds with $b^2 + d^2$. Using $(p + q)^2 \le 2p^2 + 2q^2$: $(a + bx)^2 + (c + dx)^2 \le 2(a^2 + c^2) + 2(b^2 + d^2)x^2 \le K(1 + x^2)$ with $K = 2\max(a^2 + c^2,\ b^2 + d^2)$. This $K$ also satisfies the Lipschitz bound, so one constant serves both conditions.
>
> (b) $\frac{d}{dt}(1 - t)^{-1} = (1 - t)^{-2} = x^2$ and $x(0) = 1$. The solution tends to $\infty$ as $t \to 1$. The growth condition fails: $x^4 \le K(1 + x^2)$ is false for large $|x|$.
>
> (c) $x = 0$ trivially solves it. For $x = t^3$: $x' = 3t^2$ and $3x^{2/3} = 3t^2$. The Lipschitz condition fails at 0: $|3x^{2/3} - 0|/|x - 0| = 3|x|^{-1/3} \to \infty$ as $x \to 0$.

> **Solution 20.13**
>
> (a) Matching gives $\tfrac12\sigma^2f = f_t + \tfrac12f_{xx}$ and $\sigma f = f_x$. The second gives $f = e^{\sigma x + g(t)}$; the first gives $\tfrac12\sigma^2 = g' + \tfrac12\sigma^2$, so $g' = 0$. Hence $X(t) = x_0e^{\sigma B(t)}$. (Check with the GBM formula: $\mu = \sigma^2/2$ makes the log drift zero.)
>
> (b) Matching gives $0 = f_t + \tfrac12f_{xx}$ and $\sigma f = f_x$, so $f = e^{\sigma x + g(t)}$ with $g' + \tfrac12\sigma^2 = 0$, $g(t) = -\tfrac12\sigma^2t$, and $X(t) = e^{\sigma B(t) - \sigma^2t/2}$. This is the exponential martingale of Example 4, and the SDE $dX = \sigma X\,dB$ with no $dt$ term is the statement that it is a martingale.

> **Solution 20.14**
>
> (a) $\alpha = 0.3$, $\mu = 0.03$, $\sigma = 0.015$. The long-run distribution is $N(0.03, 0.015^2/0.6) = N(0.03, 0.000375)$, standard deviation $0.01936$. $P(r < 0) = \Phi(-0.03/0.01936) = \Phi(-1.549) = 0.0607$. Half-life $\ln 2/0.3 = 2.31$ years.
>
> (b) $E[r_5] = 0.03 + 0.02e^{-1.5} = 0.03 + 0.00446 = 0.03446$. $\mathrm{Var}[r_5] = 0.000375(1 - e^{-3}) = 0.000375\times 0.9502 = 0.000356$, standard deviation $0.01888$, already close to the long-run value.

> **Solution 20.15**
>
> Write the operator $\mathcal{L}G = G_t + rPG_P + \tfrac12\sigma^2P^2G_{PP} - rG$; a solution has $\mathcal{L}G = 0$.
>
> (a) $G = P$: $0 + rP + 0 - rP = 0$. (b) $G = Ke^{-r(T - t)}$: $G_t = rG$, $G_P = G_{PP} = 0$, so $rG - rG = 0$. (c) Linear combination of (a) and (b), and the equation is linear.
>
> (d) $G = P^a$: $G_t = 0$, $PG_P = aP^a$, $P^2G_{PP} = a(a - 1)P^a$. So $\mathcal{L}G = P^a[ra + \tfrac12\sigma^2a(a - 1) - r] = P^a(a - 1)(\tfrac12\sigma^2a + r)$, which vanishes for $a = 1$ or $a = -2r/\sigma^2$. With $r = 0.05$, $\sigma = 0.20$: $a = -2.5$. (Check: $\tfrac12(0.04)(-2.5)(-3.5) + 0.05(-2.5) - 0.05 = 0.175 - 0.125 - 0.05 = 0$.)
>
> (e) (a) is the stock itself (a derivative paying $P_T$), (b) a zero-coupon bond paying $K$ at $T$, (c) a forward contract paying $P_T - K$. Each is a different derivative with a different terminal condition; the PDE describes all tradable claims at once, and the terminal condition selects one. Uniqueness holds for the PDE *together with* the terminal condition (and growth conditions).

> **Solution 20.16**
>
> (a) Over one step, $\Delta P \approx \sigma P\Delta B = \sigma P\sqrt\delta Z$ to leading order, so $(\Delta P)^2 \approx \sigma^2P^2\delta Z^2$. The PDE gives $\Theta = rC - rP\Delta - \tfrac12\sigma^2P^2\Gamma$, and the riskless return is $rV\delta = r(\Delta P - C)\delta = -(\Theta + \tfrac12\sigma^2P^2\Gamma)\delta$. The error is the change $-\tfrac12\Gamma(\Delta P)^2 - \Theta\delta$ minus the riskless return: $-\tfrac12\Gamma\sigma^2P^2\delta Z^2 + \tfrac12\sigma^2P^2\Gamma\delta = -\tfrac12\Gamma P^2\sigma^2\delta(Z^2 - 1)$.
>
> (b) $E[Z^2 - 1] = 0$ and $\mathrm{Var}[Z^2 - 1] = E[Z^4] - 1 = 2$, so $\mathrm{SD}[e] = \tfrac12\Gamma P^2\sigma^2\delta\sqrt2 = \Gamma P^2\sigma^2\delta/\sqrt2$.
>
> (c) With $\delta = \tau/N$ and $N$ independent errors, the variance adds: $N(\Gamma P^2\sigma^2)^2\tau^2/(2N^2)$, so the standard deviation is $\Gamma P^2\sigma^2\tau/\sqrt{2N}$, falling like $1/\sqrt N$.
>
> (d) $\Gamma P^2\sigma^2 = 0.027359\times 10000\times 0.04 = 10.943$ and $\tau = 0.5$, so the numerator is $5.472$. For $N = 16$: $5.472/\sqrt{32} = 0.967$; for daily hedging, $N = 126$: $5.472/\sqrt{252} = 0.345$, about 5% of the option price $6.89$; for $N = 256$: $5.472/\sqrt{512} = 0.242$. These are rough guides because $\Gamma P^2$ changes along the path: a simulation of 20,000 hedged paths (the model of the interactive, with $\mu = 0.10$) gives standard deviations of about 1.20, 0.43 and 0.30 for the same three values of $N$, so the frozen-$\Gamma$ formula is about a fifth too low. The scaling is right, though: in both the formula and the simulation, multiplying $N$ by 16 divides the error by about 4, and quadrupling $N$ halves it.

> **Solution 20.17**
>
> With $a = -0.5$, $b = 2$, $x = 0$, $t = 2$: $u = \Phi(2/\sqrt2) - \Phi(-0.5/\sqrt2) = \Phi(1.414) - \Phi(-0.354) = 0.92135 - 0.36184 = 0.5595$.
>
> Verification: let $z = (b - x)/\sqrt t$, so $\partial z/\partial t = -\tfrac12(b - x)t^{-3/2} = -z/(2t)$, $\partial z/\partial x = -1/\sqrt t$. With $\varphi' (z) = -z\varphi(z)$: $\partial_t\Phi(z) = -\varphi(z)z/(2t)$, $\partial_x\Phi(z) = -\varphi(z)/\sqrt t$, $\partial_{xx}\Phi(z) = \varphi'(z)\cdot(1/t) = -z\varphi(z)/t$. So $\partial_t\Phi(z) = \tfrac12\partial_{xx}\Phi(z)$. The same holds for $a$ in place of $b$, and the difference of two solutions is a solution.

## 20.12 Summary

Brownian increments over a time $\Delta t$ are of size $\sqrt{\Delta t}$, so their squares are of size $\Delta t$ and do not disappear in the limit. Everything in stochastic calculus follows from taking this seriously. The Itô integral $\int f\,dB$ is built from step functions whose levels are chosen before the increments they multiply; with that rule the integral has mean zero, is a martingale, and has variance $E\int f^2\,ds$ (the Itô isometry). The choice of the left endpoint matters: $\int_0^TB\,dB = \tfrac12B_T^2 - \tfrac12T$, with a drag that ordinary calculus misses.

Itô's formula is the chain rule with one extra term, $\tfrac12f''\,(dX)^2 = \tfrac12f''\sigma^2\,dt$. It computes stochastic integrals by antiderivatives, turns the martingale property into the PDE $f_t + \tfrac12f_{xx} = 0$, solves the ruin problem, and, applied to $\ln P$, shows that a geometric Brownian motion with expected return $\mu$ has log drift $\mu - \sigma^2/2$. Stochastic differential equations have unique solutions under Lipschitz and growth conditions; coefficient matching solves GBM and the mean-reverting Ornstein–Uhlenbeck process. Hedging a derivative with $\partial G/\partial P$ shares cancels the Brownian term, and no arbitrage then forces the Black–Scholes equation, in which $\mu$ does not appear. The heat equation, the prototype of such PDEs, is solved by superposing Gaussian kernels, that is, by averaging over Brownian paths.

- Multiplication table: $dt\cdot dt = 0$, $dt\cdot dB = 0$, $dB\cdot dB = dt$.
- Itô isometry: $E[(\int_0^Tf\,dB)^2] = E\int_0^Tf^2\,ds$ for adapted $f$; deterministic $f$ gives a Gaussian process with $\mathrm{Cov}(X_s, X_t) = \int_0^{s\wedge t}f^2$.
- Itô's lemma: $dG = (G_x\mu + G_t + \tfrac12G_{xx}\sigma^2)\,dt + G_x\sigma\,dB$ for $dX = \mu\,dt + \sigma\,dB$.
- GBM: $P_t = P_0e^{(\mu - \sigma^2/2)t + \sigma B_t}$, $E[P_t] = P_0e^{\mu t}$, median $P_0e^{(\mu - \sigma^2/2)t}$.
- Existence and uniqueness: Lipschitz plus linear growth give a unique continuous $L^2$-bounded solution.
- OU: $X_t = \mu + (x_0 - \mu)e^{-\alpha t} + \sigma\int_0^te^{-\alpha(t - s)}dB_s$, long-run $N(\mu, \sigma^2/(2\alpha))$.
- Black–Scholes: $G_t + rPG_P + \tfrac12\sigma^2P^2G_{PP} = rG$, with the payoff as terminal condition.
- Heat equation $u_t = \tfrac12u_{xx}$: $u(x, t) = E[u_0(x + B_t)]$.

## Sources

Course materials (MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Peter Kempthorne; [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/)):

- 18.642 Lecture 19, Part 1 notes, "Stochastic Calculus" (the slides presented in Lecture 24 and at the start of Lecture 25): Brownian motion with drift and the infinitesimal one-step analysis (Section 20.2); Itô processes; the probability model and the four cases of the Itô integral, including $\int B\,dB$ (Section 20.3, Theorems 20.1 and 20.2); the general Itô integral process, martingale property, Itô isometry, Riemann representation and Gaussian integrals (Section 20.4, Theorems 20.3 to 20.5); Itô's formula in one variable, with time and space, for standard processes and in the Markov case, the antiderivative examples, the exponential martingale and the ruin problem (Section 20.5, Theorems 20.6 to 20.9); geometric Brownian motion, its lognormal distribution and the numerical example with $\mu = 0.30$, $\sigma = 0.40$, $T - t = 0.5$ (Section 20.6, Theorem 20.10, Worked example 20.8).
- 18.642 Lecture 24 notes, "Stochastic Differential Equations" (the slides presented in Lecture 25): the Black–Scholes differential equation by hedging and its boundary conditions (Section 20.8, Theorem 20.13); the heat equation, superposition, the fundamental solution, the indicator example and the similarity solution (Section 20.9); SDEs, Theorem 2.1 on existence and uniqueness, coefficient matching for GBM and the paradox (Section 20.7, Theorem 20.11); the Ornstein–Uhlenbeck process and its product-process solution (Theorem 20.12); systems of SDEs and numerical methods.
- Video transcript, 18.642 Lecture 24: the lecturer's explanations of filtrations and paths, of trading interpretations of step integrands, the student question on the mean of Case 3, the telescoping proof, the role of norms and the isometry, and the ruin argument (Sections 20.3 to 20.5).
- Video transcript, 18.642 Lecture 25: the discussion of the drag in the log drift, the interpretation of the GBM example, the simulated GBM paths, the hedging argument and the student questions on rebalancing, the heat equation, the existence and uniqueness theorem, the GBM paradox and the Ornstein–Uhlenbeck process (Sections 20.6 to 20.9).
- The OCW course page, week 14 video descriptions of Lectures 24 and 25 (the mapping of slide decks to lectures).

All exercises are original; none is adapted from a problem set (no 18.642 problem set covers this material).

Supplementary references (beyond the course):

- J. M. Steele, *Stochastic Calculus and Financial Applications*, Springer, 2001 (cited in the slides as Steele 2000): construction of the Itô integral (Chapter 6), localization and Gaussian integrals (Chapter 7, Section 7.2 as cited in the slides), Itô's formula (Chapter 8), existence and uniqueness for SDEs (Chapter 9).
- B. Øksendal, *Stochastic Differential Equations: An Introduction with Applications*, Springer (any recent edition), listed in the course references: Itô isometry, Picard iteration and the existence and uniqueness proof (Section 20.7), the Feynman–Kac connection (Section 20.9), Stratonovich integrals (Section 20.3).
- P. Wilmott, S. Howison and J. Dewynne, *The Mathematics of Financial Derivatives*, Cambridge University Press, 1995, listed in the course references: the Black–Scholes equation and its reduction to the heat equation (Sections 20.8 and 20.9).
- J. C. Hull, *Options, Futures, and Other Derivatives*, Pearson (any recent edition), listed in the course references: delta hedging, the Greeks and discrete-rebalancing error (Section 20.8, Exercise 16).
- O. Vasicek, "An equilibrium characterization of the term structure", *Journal of Financial Economics* 5 (1977), 177–188: the Ornstein–Uhlenbeck short-rate model (Section 20.7).
- G. E. Uhlenbeck and L. S. Ornstein, "On the theory of the Brownian motion", *Physical Review* 36 (1930), 823–841: the original OU process (the slides date it 1931).
- P. E. Kloeden and E. Platen, *Numerical Solution of Stochastic Differential Equations*, Springer, 1992: the Euler–Maruyama scheme (Section 20.7).
