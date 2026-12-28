## 10.1 The penguin problem: what does it mean for an average to settle down?

Lecture 19 of 6.041 opens with a colony of penguins at the South Pole. Your boss wants the average height of the penguins in the colony. If you pick one penguin at random, every penguin equally likely, its height $X$ is a random variable whose expected value $E[X]$ is exactly that population average. Measuring every penguin is out of the question. So you catch $n$ penguins at random, measure them, and report their average height,

$$
M_n = \frac{X_1 + X_2 + \cdots + X_n}{n} .
$$

This is the **sample mean**. It feels like the expected value, since both are "means", but they are different kinds of object. Tsitsiklis puts it in two sentences: "The expected value is a number. The sample mean is a random variable." The number $E[X]$ is fixed by the colony. The sample mean depends on which penguins you happened to catch, so a second expedition would return a different $M_n$.

Everybody believes that $M_n$ should be close to $E[X]$ when $n$ is large. This chapter makes that belief precise and then improves on it. Three questions drive it.

- In what sense can a *random* quantity approach a *number*? Ordinary limits from calculus are about sequences of numbers, not random variables.
- Is the statement true, and under what assumptions?
- How large must $n$ be for a given accuracy? A pollster, a quality engineer or a scientist designing an experiment needs an actual sample size, not just "large".

There is also a computational reason to study limits. Exact calculations with one or two random variables are easy. With a hundred, the distribution of a sum requires a hundredfold convolution, and the formulas become sums over enormous ranges of indices. The lecture's point is that when the number of variables is very large we can take limits, and "wonderful things happen": the formulas simplify. The central limit theorem at the end of the chapter replaces an intractable convolution by a single lookup in the normal table.

The route is as follows. Sections 10.2 to 10.4 develop two inequalities, Markov's and Chebyshev's, that turn information about expected values into bounds on probabilities. Sections 10.5 and 10.6 define convergence for random variables. Section 10.7 proves the weak law of large numbers, which says that $M_n$ converges to $E[X]$, and Section 10.8 uses it to size an opinion poll. Sections 10.9 to 10.13 study the finer question of the *shape* of the distribution of a sum, which leads to the central limit theorem and its practical use, including the binomial distribution.

Throughout, $X_1, X_2, \ldots$ are **independent and identically distributed** (abbreviated i.i.d.): they are independent, and each has the same distribution as a generic random variable $X$ with mean $\mu = E[X]$ and variance $\sigma^2 = \operatorname{var}(X)$, both finite. We write $S_n = X_1 + \cdots + X_n$ for the sum, so $M_n = S_n/n$. From Chapter 7 (Section 7.4), independence makes the variance of a sum equal to the sum of the variances.

## 10.2 The Markov inequality

### The problem: a probability from a mean

Suppose all you know about a nonnegative random quantity is its mean. The average file uploaded to a server is 2 megabytes. How likely is a file of 10 megabytes or more? Without the distribution you cannot compute this probability. But you can say something. If more than one file in five were at least 10 MB, those files alone would push the average above $\tfrac15 \cdot 10 = 2$ MB, even if every other file were empty. So the probability is at most $1/5$. The Markov inequality is this argument, made exact.

### Statement and proof

> **Theorem 10.1 (Markov inequality)**
>
> If $X$ is a random variable with $X \ge 0$ (it never takes negative values) and $a > 0$, then
>
> $\displaystyle P(X \ge a) \le \frac{E[X]}{a}.$

**Proof (discrete case, as in Lecture 19).** Let $p_X$ be the PMF of $X$. By definition $E[X] = \sum_x x\,p_X(x)$, the sum running over all possible values $x$. Every term is nonnegative, because $x \ge 0$ and $p_X(x) \ge 0$. Dropping terms from a sum of nonnegative numbers can only make it smaller, so we may keep only the values $x \ge a$:

$$
E[X] = \sum_x x\,p_X(x) \;\ge\; \sum_{x \ge a} x\,p_X(x) \;\ge\; \sum_{x \ge a} a\,p_X(x) = a\sum_{x \ge a} p_X(x) = a\,P(X \ge a).
$$

The second inequality replaces each $x$ by the smaller number $a$, which is legal because in the remaining terms $x \ge a$ and $p_X(x) \ge 0$. Dividing by $a > 0$ gives the theorem. $\blacksquare$

The same proof works for a continuous $X$ with integrals in place of sums. Here is a second proof that covers both cases at once and is worth remembering because it reappears later.

**Proof (any $X \ge 0$).** Let $I$ be the indicator of the event $\{X \ge a\}$: $I = 1$ if $X \ge a$ and $I = 0$ otherwise. Then $a I \le X$ holds for *every* outcome. If $X \ge a$, the left side is $a$ and the right side is at least $a$. If $X < a$, the left side is 0 and the right side is nonnegative. Taking expectations of both sides preserves the inequality, and $E[aI] = a\,P(X \ge a)$. $\blacksquare$

The lecture's summary is that the Markov inequality translates smallness of an expected value into smallness of a probability: if $E[X]$ is small, $X$ is unlikely to be big.

> **Worked example 10.1: file sizes**
>
> The mean file size on a server is $E[X] = 2$ MB, and sizes are nonnegative.
>
> (a) Markov with $a = 10$: $P(X \ge 10) \le 2/10 = 0.2$. At most one file in five is 10 MB or larger.
>
> (b) Markov with $a = 4$: $P(X \ge 4) \le 2/4 = 0.5$. With $a = 2$ the bound is 1, which says nothing; with $a < 2$ it exceeds 1. The inequality is useful only for $a$ well above the mean.
>
> (c) Suppose we later learn that sizes are exponential with mean 2, so $P(X \ge a) = e^{-a/2}$. Then $P(X \ge 10) = e^{-5} = 0.0067$, about thirty times smaller than the bound 0.2. The Markov bound is true but crude here: it must hold for *every* nonnegative distribution with mean 2, including very unfavourable ones.

### When is Markov's bound exact?

Look at the indicator proof. The bound becomes an equality exactly when $aI = X$ with probability 1, that is, when $X$ takes only the values 0 and $a$. For instance, if $0 < \mu \le a$, let $X = a$ with probability $\mu/a$ and $X = 0$ otherwise. Then $E[X] = \mu$ and $P(X \ge a) = \mu/a$, so the bound is attained. This shows that, with only the mean known, no better bound is possible: the Markov inequality is the best statement that uses nothing but $E[X]$.

### Assumptions

The hypothesis $X \ge 0$ cannot be dropped. If $X = -100$ or $X = 10$ with probability $1/2$ each, then $E[X] = -45$, and the "bound" $P(X \ge 10) \le -45/10$ would claim that a probability of $1/2$ is negative. The proof broke at the first step: the terms we dropped were negative, so dropping them made the sum *larger*.

## 10.3 The Chebyshev inequality

### From a mean to a spread

The Markov inequality only uses the mean. If we also know the variance, we know how spread out the distribution is, and we should be able to say that values far from the mean are unlikely. The trick, as Lecture 19 presents it, is to apply Markov to a cleverly chosen nonnegative random variable: the squared distance from the mean, $(X - \mu)^2$.

> **Theorem 10.2 (Chebyshev inequality)**
>
> If $X$ has finite mean $\mu$ and finite variance $\sigma^2$, then for every $c > 0$
>
> $\displaystyle P(|X - \mu| \ge c) \le \frac{\sigma^2}{c^2}.$

**Proof via Markov.** The random variable $Y = (X - \mu)^2$ is nonnegative and $E[Y] = \sigma^2$ by the definition of variance. Because both sides are nonnegative, $|X - \mu| \ge c$ holds exactly when $(X - \mu)^2 \ge c^2$; squaring preserves the order of nonnegative numbers. So, by Theorem 10.1 with $a = c^2$,

$$
P(|X - \mu| \ge c) = P\big((X - \mu)^2 \ge c^2\big) \le \frac{E[(X - \mu)^2]}{c^2} = \frac{\sigma^2}{c^2}. \qquad \blacksquare
$$

**Proof from first principles (continuous case, as on the Lecture 19 slide).** Let $X$ have density $f_X$. The variance is an integral of a nonnegative function over the whole line. Integrating over less of the line, only over the two far regions $x \le \mu - c$ and $x \ge \mu + c$, gives something smaller:

$$
\sigma^2 = \int_{-\infty}^{\infty} (x - \mu)^2 f_X(x)\,dx \;\ge\; \int_{-\infty}^{\mu - c} (x - \mu)^2 f_X(x)\,dx + \int_{\mu + c}^{\infty} (x - \mu)^2 f_X(x)\,dx .
$$

In both regions $|x - \mu| \ge c$, so $(x - \mu)^2 \ge c^2$, and

$$
\sigma^2 \;\ge\; c^2\int_{-\infty}^{\mu - c} f_X(x)\,dx + c^2\int_{\mu + c}^{\infty} f_X(x)\,dx = c^2\Big(P(X \le \mu - c) + P(X \ge \mu + c)\Big) = c^2\,P(|X - \mu| \ge c).
$$

Dividing by $c^2$ gives the inequality again. $\blacksquare$

### The $k\sigma$ form

The most intuitive version measures distance in standard deviations. Put $c = k\sigma$ with $k > 0$ (and $\sigma > 0$):

$$
P(|X - \mu| \ge k\sigma) \le \frac{\sigma^2}{k^2\sigma^2} = \frac{1}{k^2} .
$$

The $\sigma^2$ cancels, so the statement is the same for *every* distribution with a finite variance: at most $1/4$ of the probability lies two or more standard deviations from the mean, and at most $1/9$ lies three or more away. The lecture's illustration is a quiz: whatever the shape of the score distribution, at most one ninth of the class can be three or more standard deviations from the class mean. For $k \le 1$ the bound is at least 1 and says nothing.

> **Worked example 10.2: exam scores**
>
> Scores on an exam have mean 70 and standard deviation 8; nothing else is known.
>
> (a) Scores of 54 or below, or 86 or above, are two standard deviations ($16 = 2 \cdot 8$) or more from the mean. By Chebyshev with $k = 2$, at most $1/4$ of the students have such scores, so at least $3/4$ score strictly between 54 and 86.
>
> (b) For a score of at least 94 (three standard deviations above): $P(X \ge 94) \le P(|X - 70| \ge 24) \le 1/9 \approx 0.111$.
>
> (c) Compare a normal model with the same mean and standard deviation: $P(|X - 70| \ge 16) = 2(1 - \Phi(2)) = 2(1 - 0.97725) = 0.0455$, and $P(|X - 70| \ge 24) = 2(1 - \Phi(3)) = 0.0027$. Chebyshev's $0.25$ and $0.111$ are much larger, because they must also cover distributions with heavy tails.

### The one-sided case and symmetry

Chebyshev controls *both* tails together. If you need only one tail, $P(X - \mu \ge c)$, you can simply use the two-sided bound, since $\{X - \mu \ge c\}$ is part of $\{|X - \mu| \ge c\}$. Two refinements are often available.

- If the distribution of $X$ is **symmetric about** $\mu$ (that is, $X - \mu$ and $\mu - X$ have the same distribution), the two tails are equal and each is half the total: $P(X - \mu \ge c) = \tfrac12 P(|X - \mu| \ge c) \le \sigma^2/(2c^2)$. Recitation 21 uses exactly this step.
- Without symmetry there is still a sharper one-sided bound, $P(X - \mu \ge c) \le \sigma^2/(\sigma^2 + c^2)$, which Problem Set 9 asks you to prove from Markov's inequality; it is Exercise 4 below.

## 10.4 How tight are the bounds?

### The bounds compared with the truth

<!-- visual:f10-1 -->

The figure compares both bounds with exact probabilities for an exponential random variable with mean 1, for which $P(X \ge a) = e^{-a}$ and $\operatorname{var}(X) = 1$. In the left panel the Markov bound $1/a$ (dashed) lies above the true tail $e^{-a}$ (solid) everywhere, and the gap widens quickly: at $a = 5$ the bound is $0.2$ while the truth is $0.0067$. In the right panel the true two-sided probability $P(|X - 1| \ge c)$ is compared with the Chebyshev bound $1/c^2$. At $c = 2$ the bound is $0.25$ against a true $e^{-3} = 0.0498$. Notice that both bounds decay like a power of the distance ($1/a$ and $1/c^2$) whereas the exponential tail decays like $e^{-a}$, so the ratio between bound and truth grows without limit. That is the general picture: the inequalities are guaranteed and universal, and therefore usually loose.

### Chebyshev's bound cannot be improved

Universal, however, also means *unimprovable*. Problem Set 9 asks you to show that the Chebyshev inequality is tight: for every mean, standard deviation and distance there is a distribution for which it holds with equality.

> **Theorem 10.3 (tightness of Chebyshev)**
>
> Let $\mu$ be any number, $\sigma > 0$, and $c \ge \sigma$. There is a random variable $X$ with mean $\mu$ and standard deviation $\sigma$ such that $P(|X - \mu| \ge c) = \sigma^2/c^2$.

**Proof.** Let $p = \sigma^2/(2c^2)$. Because $c \ge \sigma$, $p \le 1/2$, so $1 - 2p \ge 0$ and the following is a valid PMF:

$$
P(X = \mu - c) = p, \qquad P(X = \mu) = 1 - 2p, \qquad P(X = \mu + c) = p .
$$

By symmetry about $\mu$, $E[X] = \mu$. The variance is $p\,c^2 + (1 - 2p)\cdot 0 + p\,c^2 = 2pc^2 = \sigma^2$. Finally $|X - \mu| \ge c$ happens exactly when $X = \mu \pm c$, which has probability $2p = \sigma^2/c^2$. $\blacksquare$

The construction shows what an "extreme" distribution looks like: it puts its far probability *exactly* at distance $c$, where it contributes as little variance as possible for the probability it carries, and puts the rest exactly at the mean, where it contributes no variance at all. Any distribution with a smoother shape wastes variance and has smaller tail probability. For $c < \sigma$ the right side exceeds 1, so no distribution can attain it.

### A useful variance bound

Chebyshev needs the variance, which is often unknown. A conservative value is available whenever the random variable is known to lie in a bounded range. Tutorial 10 uses this to estimate the heights of Canadians from the fact that nobody is taller than 3 meters.

> **Theorem 10.4 (variance of a bounded random variable)**
>
> If $a \le X \le b$ with probability 1, then $\operatorname{var}(X) \le (b - a)^2/4$, so $\sigma_X \le (b - a)/2$. In particular a Bernoulli random variable with parameter $p$ has $\operatorname{var}(X) = p(1 - p) \le 1/4$.

**Proof.** For any constant $m$, expanding the square around the mean gives $E[(X - m)^2] = E[(X - \mu + \mu - m)^2] = \operatorname{var}(X) + 2(\mu - m)E[X - \mu] + (\mu - m)^2 = \operatorname{var}(X) + (\mu - m)^2$, because $E[X - \mu] = 0$. Hence $\operatorname{var}(X) \le E[(X - m)^2]$ for every $m$: the mean is the point about which the average squared distance is smallest. Choose $m = (a + b)/2$, the midpoint of the range. Every value of $X$ is within $(b - a)/2$ of the midpoint, so $(X - m)^2 \le (b - a)^2/4$ and therefore $\operatorname{var}(X) \le (b - a)^2/4$. For the Bernoulli case take $a = 0$, $b = 1$; directly, $\tfrac14 - p(1 - p) = p^2 - p + \tfrac14 = (p - \tfrac12)^2 \ge 0$, with equality only at $p = 1/2$. $\blacksquare$

Equality holds when $X$ puts probability $1/2$ on each endpoint, as the tutorial solution notes. The parabola $p(1 - p)$ has roots at 0 and 1 and peaks at $1/2$, which is how Lecture 19 explains the worst case $1/4$ for the pollster in Section 10.8.

### Four answers to one question

Recitation 21 and the recitation video "Probability Bounds" compare the methods of this chapter on one problem: ten independent uniform random variables on $[0, 1]$, and the probability that their sum is at least 7. (The course obtains $5/7$ from Markov, $5/48$ from Chebyshev with symmetry and about $0.014$ from the central limit theorem.) Here is the same comparison with twelve variables, a classic case because the numbers come out round.

> **Worked example 10.3: twelve uniforms**
>
> Let $X_1, \ldots, X_{12}$ be independent and uniform on $[0, 1]$, and $S = X_1 + \cdots + X_{12}$. Each $X_i$ has mean $1/2$ and variance $1/12$ (Chapter 5), so by linearity and independence $E[S] = 12 \cdot \tfrac12 = 6$ and $\operatorname{var}(S) = 12 \cdot \tfrac1{12} = 1$. We want $P(S \ge 8)$.
>
> **Markov** ($S \ge 0$): $P(S \ge 8) \le 6/8 = 0.75$.
>
> **Chebyshev** ($\sigma = 1$, $c = 2$): $P(S \ge 8) \le P(|S - 6| \ge 2) \le 1/4 = 0.25$. Each $X_i$ is symmetric about $1/2$, so $S$ is symmetric about 6 (a sum of independent symmetric deviations is symmetric), and the two tails are equal: $P(S \ge 8) = \tfrac12 P(|S - 6| \ge 2) \le \tfrac18 = 0.125$.
>
> **Central limit theorem** (Section 10.10): treating $S$ as normal with mean 6 and variance 1, $P(S \ge 8) \approx 1 - \Phi(2) = 0.0228$.
>
> **Exact.** The density of a sum of $n$ uniforms is known in closed form (the Irwin–Hall formula, beyond the course): $P(S_n \le x) = \frac{1}{n!}\sum_{k=0}^{\lfloor x\rfloor}(-1)^k\binom{n}{k}(x - k)^n$. With $n = 12$ and $x = 8$ this gives $P(S \ge 8) = 0.02228$.
>
> The ladder 0.75, 0.25, 0.125, 0.0228, 0.0223 shows the price of ignorance. Markov knows only the mean; Chebyshev also knows the variance; symmetry adds a little more; the central limit theorem uses the approximate *shape* of the whole distribution. Note that the CLT answer is an *approximation*, not a bound: here it happens to lie slightly above the truth, but nothing guarantees that.

## 10.5 Convergence in probability

### Warm-up: limits of numbers

Before random variables, recall what it means for an ordinary sequence of numbers $a_1, a_2, a_3, \ldots$ to converge to a number $a$. Lecture 19 describes it with a picture. Draw a horizontal band from $a - \epsilon$ to $a + \epsilon$ around the target. The sequence converges to $a$ if, however narrow the band, the terms eventually get inside it *and stay inside*. In symbols:

$$
\lim_{n\to\infty} a_n = a \quad\text{means}\quad \text{for every } \epsilon > 0 \text{ there is an } n_0 \text{ such that } |a_n - a| \le \epsilon \text{ for every } n \ge n_0 .
$$

Here $\epsilon$ (epsilon) is the half-width of the band and $n_0$ is the time after which the sequence never leaves the band. A narrower band usually requires a later $n_0$, but some $n_0$ must exist for every $\epsilon$. For example, $a_n = 1 + 1/n$ converges to 1: given $\epsilon$, any $n_0 \ge 1/\epsilon$ works, since $|a_n - 1| = 1/n \le 1/n_0 \le \epsilon$ for $n \ge n_0$.

### The definition for random variables

Now let $Y_1, Y_2, \ldots$ be random variables. A random variable is not a single number, so it cannot "get inside the band" in the old sense: each $Y_n$ has a distribution, and that distribution may have tails that stick out of any band. What we can ask is that *more and more of the distribution* falls inside the band, so that the probability of landing outside shrinks to zero.

> **Definition (convergence in probability)**
>
> A sequence of random variables $Y_n$ **converges in probability** to a number $a$ if for every $\epsilon > 0$
>
> $\displaystyle \lim_{n\to\infty} P(|Y_n - a| \ge \epsilon) = 0 .$

For each fixed $\epsilon$, the numbers $P(|Y_n - a| \ge \epsilon)$ form an ordinary sequence of numbers, and we ask that it converges to 0 in the sense above. Unwinding both definitions gives the full, rather heavy statement that the lecture writes out: for every $\epsilon > 0$ and every $\epsilon' > 0$ there is an $n_0$ such that $P(|Y_n - a| \ge \epsilon) \le \epsilon'$ for all $n \ge n_0$. Two tolerances appear. The band half-width $\epsilon$ says how close is "close"; the second number $\epsilon'$ says how small a probability of being unlucky we are willing to accept. Lecture 19 recommends thinking in terms of the picture: the distribution of $Y_n$ becomes concentrated in arbitrarily narrow bands around $a$.

<!-- visual:f10-2 -->

The figure shows a concrete case, worked out in Worked example 10.4 below: the largest of $n$ independent uniform numbers on $[0, 1]$. The band is $[0.9, 1]$, that is, $\epsilon = 0.1$ around the limit 1. The shaded area to the left of the band is the probability of being more than $\epsilon$ from the limit. It is $0.81$ for $n = 2$, $0.59$ for $n = 5$ and $0.12$ for $n = 20$. As $n$ grows, the density piles up against 1 and the shaded area drains away. That draining, for every choice of band, is convergence in probability.

> **Worked example 10.4: the largest, the smallest, and a rescaled smallest**
>
> Let $U_1, U_2, \ldots$ be independent and uniform on $[0, 1]$, and let $W_n = \max(U_1, \ldots, U_n)$ and $L_n = \min(U_1, \ldots, U_n)$.
>
> (a) $W_n$ converges in probability to 1. Since $W_n \le 1$ always, $|W_n - 1| \ge \epsilon$ means $W_n \le 1 - \epsilon$. For $0 < \epsilon < 1$, the maximum is at most $1 - \epsilon$ exactly when *every* $U_i$ is, so by independence $P(|W_n - 1| \ge \epsilon) = P(U_1 \le 1 - \epsilon)\cdots P(U_n \le 1 - \epsilon) = (1 - \epsilon)^n$, which tends to 0 because $0 < 1 - \epsilon < 1$. For $\epsilon \ge 1$ the probability is already 0. With $\epsilon = 0.1$: $0.9^{5} = 0.590$, $0.9^{20} = 0.122$, $0.9^{50} = 0.0052$.
>
> (b) $L_n$ converges in probability to 0, by the mirror-image argument: $P(L_n \ge \epsilon) = (1 - \epsilon)^n \to 0$.
>
> (c) $nL_n$ does **not** converge in probability to any number. For $t \ge 0$ and $n \ge t$, $P(nL_n > t) = P(L_n > t/n) = (1 - t/n)^n$, which tends to $e^{-t}$ (the limit from Chapter 8 that turned binomials into Poisson probabilities). For $n = 100$ and $t = 1$: $0.99^{100} = 0.366$, already close to $e^{-1} = 0.368$. Suppose $nL_n$ converged in probability to some $a$. Since $nL_n \ge 0$, $a$ cannot be negative (if $a < 0$, take $\epsilon = |a|$; then $P(|nL_n - a| \ge \epsilon) = 1$). If $a \ge 0$, take $\epsilon = 1$: $P(|nL_n - a| \ge 1) \ge P(nL_n > a + 1) \to e^{-(a + 1)} > 0$, so the probability does not go to 0. Contradiction. The distribution of $nL_n$ settles down to an exponential shape, but it does not concentrate at a point. Settling of the *shape* is a different, weaker kind of convergence, and it is the kind that the central limit theorem will be about.

### Convergence in probability says nothing about the mean

Lecture 19 gives the example that every student of this subject should remember. Let $Y_n$ take the value $n$ with probability $1/n$ and the value 0 with probability $1 - 1/n$.

For any $\epsilon > 0$, once $n > \epsilon$, the event $|Y_n - 0| \ge \epsilon$ is the event $Y_n = n$, so $P(|Y_n| \ge \epsilon) = 1/n \to 0$. Hence $Y_n$ converges in probability to 0. But

$$
E[Y_n] = n\cdot\frac1n + 0\cdot\Big(1 - \frac1n\Big) = 1 \quad\text{for every } n, \qquad E[Y_n^2] = n^2\cdot\frac1n = n \to \infty .
$$

The random variable goes to zero, its mean stays at 1, and its second moment explodes. The lecture's explanation: convergence in probability controls how *much* probability lies in the tail, but not *how far out* the tail sits. Here the tail has small probability $1/n$ but lies at distance $n$, so it contributes $n \cdot 1/n = 1$ to the mean forever. The analogy of a lottery is apt: almost every ticket is worthless, yet the rare jackpot keeps the expected value up. Where the analogy fails: in a real lottery the jackpot is fixed, while here it grows with $n$, which is what keeps the mean from shrinking.

Recitation 20 sets this example beside a tamer one, $X_n = 1$ with probability $1/n$ and 0 otherwise. Now $E[X_n] = 1/n \to 0$ and $\operatorname{var}(X_n) = \tfrac1n(1 - \tfrac1n) = (n - 1)/n^2 \to 0$. Both converge to 0 in probability, but only for $X_n$ does the variance shrink, which is what lets Chebyshev's inequality prove it (Section 10.6).

### Sequences that do not converge, and sequences that do

Recitation 20 and the recitation video "Convergence in Probability Example" consider $X_1, X_2, \ldots$ i.i.d. and uniform on $[-1, 1]$.

- $X_i$ itself does not converge in probability. Its distribution never changes. For any candidate limit $c$, the interval $(c - \tfrac12, c + \tfrac12)$ has length 1, and the uniform density on $[-1, 1]$ has height $1/2$, so $P(|X_i - c| < \tfrac12) \le \tfrac12$ and $P(|X_i - c| \ge \tfrac12) \ge \tfrac12$ for every $i$. The probability does not tend to 0.
- $X_i/i$ converges to 0. Since $|X_i| \le 1$, $|X_i/i| \le 1/i$, so the event $|X_i/i| \ge \epsilon$ is impossible as soon as $i > 1/\epsilon$. Its probability is eventually 0.
- $(X_i)^i$ converges to 0. For $\epsilon > 1$ the event $|X_i|^i \ge \epsilon$ is impossible, and for $\epsilon = 1$ it requires $|X_i| = 1$, which has probability 0, so only $0 < \epsilon < 1$ needs work. For such $\epsilon$, $|X_i|^i \ge \epsilon$ means $|X_i| \ge \epsilon^{1/i}$, which has probability $1 - \epsilon^{1/i}$ (the part of $[-1, 1]$ outside $(-\epsilon^{1/i}, \epsilon^{1/i})$ has length $2(1 - \epsilon^{1/i})$, times the density $1/2$). As $i \to \infty$, $1/i \to 0$ and $\epsilon^{1/i} \to \epsilon^0 = 1$, so the probability tends to 0.

### Combining limits (beyond the lectures)

Convergence in probability behaves well under arithmetic. If $X_n \to a$ and $Y_n \to b$ in probability, then $X_n + Y_n \to a + b$ in probability. *Proof.* If $|X_n + Y_n - a - b| \ge \epsilon$, then by the triangle inequality $|X_n - a| + |Y_n - b| \ge \epsilon$, so at least one of the two terms is at least $\epsilon/2$. Therefore $P(|X_n + Y_n - a - b| \ge \epsilon) \le P(|X_n - a| \ge \epsilon/2) + P(|Y_n - b| \ge \epsilon/2)$, and both terms tend to 0. $\blacksquare$ More generally, if $g$ is continuous at $a$ and $X_n \to a$ in probability then $g(X_n) \to g(a)$ in probability; the course textbook states this, and we do not prove it here.

## 10.6 Convergence in the mean square

A second notion of convergence asks for the average squared distance to vanish.

> **Definition (mean-square convergence)**
>
> $X_n$ **converges to $c$ in the mean square** if $\displaystyle \lim_{n\to\infty} E\big[(X_n - c)^2\big] = 0$.

The expected squared error splits into two parts, by the same expansion used in the proof of Theorem 10.4:

$$
E\big[(X_n - c)^2\big] = \operatorname{var}(X_n) + \big(E[X_n] - c\big)^2 .
$$

So $X_n$ converges to $c$ in the mean square exactly when its variance goes to 0 *and* its mean goes to $c$. The recitation video "Convergence in Probability and in the Mean, Part 2" makes the same point in the special case where every $X_n$ has mean $c$: then mean-square convergence simply says that the variance tends to 0.

> **Theorem 10.5 (mean square implies probability)**
>
> If $X_n$ converges to $c$ in the mean square, then $X_n$ converges to $c$ in probability.

**Proof.** Fix $\epsilon > 0$. Both sides of $|X_n - c| \ge \epsilon$ are nonnegative, so it is the same event as $(X_n - c)^2 \ge \epsilon^2$. Apply the Markov inequality to the nonnegative random variable $(X_n - c)^2$:

$$
P(|X_n - c| \ge \epsilon) = P\big((X_n - c)^2 \ge \epsilon^2\big) \le \frac{E[(X_n - c)^2]}{\epsilon^2} .
$$

The denominator is a fixed positive number and the numerator tends to 0, so the right side tends to 0. A probability is nonnegative, so the left side is squeezed to 0. $\blacksquare$

The converse is false, and the counterexample is again the $Y_n$ of Section 10.5: it converges to 0 in probability, but $E[(Y_n - 0)^2] = n \to \infty$. Mean-square convergence is the stronger notion, because it also controls *how far* the rare bad values lie. In Recitation 20, the tame sequence $X_n$ converges in the mean square, since $E[X_n^2] = 1/n \to 0$; the wild $Y_n$ does not.

## 10.7 The weak law of large numbers

### Mean and variance of the sample mean

Return to the penguins. Let $X_1, X_2, \ldots$ be i.i.d. with mean $\mu$ and variance $\sigma^2$, and $M_n = (X_1 + \cdots + X_n)/n$. In principle the distribution of $M_n$ could be found by convolving the distribution of $X$ with itself $n$ times (Chapter 6, Section 6.11), but that is hard, so Lecture 19 looks only at the mean and the variance.

By linearity of expectation,

$$
E[M_n] = \frac{E[X_1] + \cdots + E[X_n]}{n} = \frac{n\mu}{n} = \mu .
$$

By independence the variance of the sum is the sum of the variances, and a constant factor $1/n$ comes out of a variance squared:

$$
\operatorname{var}(M_n) = \frac{1}{n^2}\operatorname{var}(X_1 + \cdots + X_n) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n} .
$$

The variance of the sample mean shrinks like $1/n$, and its standard deviation like $1/\sqrt n$. A large sample "removes the randomness" from the estimate, in the lecture's phrase.

Two different averages are at work here, and the lecture is careful to separate them. The sample mean $M_n$ is the average over *one* expedition: the $n$ penguins you actually measured. The expectation $E[M_n]$ is an average over an imagined, endless sequence of expeditions, each producing its own $M_n$. The statement $E[M_n] = \mu$ says the expedition is right on average; the statement $\operatorname{var}(M_n) = \sigma^2/n$ says that individual expeditions scatter less and less around that average.

### The theorem

> **Theorem 10.6 (weak law of large numbers)**
>
> Let $X_1, X_2, \ldots$ be i.i.d. with finite mean $\mu$ and finite variance $\sigma^2$. Then for every $\epsilon > 0$
>
> $\displaystyle P(|M_n - \mu| \ge \epsilon) \le \frac{\sigma^2}{n\epsilon^2} \longrightarrow 0 \quad (n \to \infty),$
>
> so the sample mean $M_n$ converges in probability to $\mu$.

**Proof.** Apply the Chebyshev inequality (Theorem 10.2) to the random variable $M_n$, whose mean is $\mu$ and whose variance is $\sigma^2/n$:

$$
P(|M_n - \mu| \ge \epsilon) \le \frac{\operatorname{var}(M_n)}{\epsilon^2} = \frac{\sigma^2}{n\epsilon^2} .
$$

For fixed $\epsilon$, the right side tends to 0 as $n \to \infty$. Since this holds for every $\epsilon > 0$, the definition of convergence in probability is satisfied. $\blacksquare$

Equivalently, by the decomposition of Section 10.6, $E[(M_n - \mu)^2] = \sigma^2/n \to 0$: the sample mean converges to $\mu$ in the mean square, and Theorem 10.5 then gives convergence in probability.

Sanity check with numbers. If $\sigma = 1$ and $\epsilon = 0.1$, the bound is $1/(0.01\,n) = 100/n$. It is useless (larger than 1) for $n \le 100$, equals $0.1$ at $n = 1000$, and equals $0.01$ at $n = 10{,}000$. The bound is guaranteed but, as Section 10.4 showed, typically pessimistic.

### What the law means

Let $A$ be an event in some experiment, repeat the experiment independently $n$ times, and let $X_i$ be the indicator that $A$ occurs on trial $i$. Then $\mu = E[X_i] = P(A)$, and $M_n$ is the *fraction of trials on which $A$ occurred*. The weak law says this relative frequency converges in probability to $P(A)$. This is the bridge between the axioms of Chapter 1 and the everyday reading of probability as long-run frequency: the frequency interpretation is not an extra assumption, it is a theorem of the model.

Two cautions.

- The law is about *probability* of a large deviation, not about certainty. For any finite $n$ a bad sample remains possible. What shrinks is its probability.
- The law is stated for a mean that exists, and the statement can fail without it. For the Cauchy distribution (beyond the course), whose tails are so heavy that there is no mean, the sample mean $M_n$ has the same Cauchy distribution for every $n$, so it never settles down. (Some other heavy-tailed distributions without a mean do obey a law of large numbers, so having no mean does not always mean failing to settle; the point is only that the theorem above promises nothing then.) The finite-variance assumption, on the other hand, is only a convenience for the Chebyshev proof: the weak law remains true with a finite mean alone, but the proof is harder (beyond the course).

### The strong law (mentioned only)

Lecture 19 explains why this theorem is called *weak*: there is also a **strong law of large numbers**, "a statement with the same flavor" but different mathematical content, which the course does not develop. For orientation only (supplementary): the strong law says that, with probability 1, the *whole sequence* $M_1, M_2, \ldots$ computed from one infinite run of the experiment converges to $\mu$ as an ordinary sequence of numbers. The weak law only says that, for each large $n$ separately, $M_n$ is probably close to $\mu$; it allows the possibility that a single run keeps making rare excursions forever. The strong law rules that out.

## 10.8 The pollster's problem, first attempt

Lecture 19 applies the weak law to an opinion poll. A fraction $f$ of a large population prefers one brand of cola to another; $f$ is a fixed but unknown number. We ask $n$ randomly selected people and set $X_i = 1$ if person $i$ answers yes and $X_i = 0$ otherwise, so the $X_i$ are i.i.d. Bernoulli with parameter $f$. The sample mean $M_n$ is the fraction of yes answers in the sample, our estimate of $f$. (The lecture calls it $\hat f$; it is a random variable even though the letter is lower case.)

No sample short of the whole population can guarantee the exact answer, or even an answer within 1 percentage point: an unlucky sample is always possible. What can be guaranteed is accuracy *with high confidence*. Pollsters state two numbers:

- the **accuracy** $\epsilon$, here 1 percentage point, $\epsilon = 0.01$;
- the **confidence** $1 - \delta$, here 95%, so the allowed probability of failure is $\delta = 0.05$.

The specification is $P(|M_n - f| \ge 0.01) \le 0.05$. By Chebyshev, as in the weak law,

$$
P(|M_n - f| \ge 0.01) \le \frac{\sigma_X^2}{n(0.01)^2}, \qquad \sigma_X^2 = f(1 - f) .
$$

The difficulty is that $\sigma_X^2$ depends on the unknown $f$. The way out is to be conservative. By Theorem 10.4, $f(1 - f) \le 1/4$ whatever $f$ is, so

$$
P(|M_n - f| \ge 0.01) \le \frac{1}{4n(0.01)^2} .
$$

If we choose $n$ so that the right side is at most $0.05$, the specification is met for every possible $f$. Solving $1/(4n \cdot 0.0001) \le 0.05$ gives $n \ge 1/(4 \cdot 0.0001 \cdot 0.05) = 50{,}000$.

Fifty thousand interviews is far more than real polls use; the lecture notes that newspaper polls typically report samples of about a thousand or so. Where can corners be cut? The lecture names three places.

- The accuracy. Published polls usually claim $\pm 3$ points, not $\pm 1$. Because $\epsilon$ enters squared, this divides $n$ by 9: $n \ge 1/(4 \cdot 0.0009 \cdot 0.05) = 5555.6$, so $5{,}556$ interviews.
- The confidence. 95% is the usual standard and is rarely relaxed.
- The inequality. Chebyshev is only an inequality, and Section 10.4 showed that it can be very loose. A more accurate calculation of the same probability should allow a smaller sample. That calculation needs the central limit theorem, and Section 10.11 returns to the poll with it.

<!-- visual:i10-1 -->

The interactive lets you watch the gap between the bound and the truth for polls. You choose the true fraction $f$, the sample size $n$ and the accuracy $\epsilon$. The bars show the exact binomial PMF of $M_n$, with the band $f \pm \epsilon$ shaded; the readouts compare the exact probability of missing the band with the Chebyshev bound and with the normal approximations of Section 10.11. At the default $f = 0.5$, $n = 100$, $\epsilon = 0.1$, the exact probability of missing is $0.0569$ while Chebyshev guarantees only $0.25$. Increase $n$ and watch both fall, the bound like $1/n$ and the truth far faster. Then move $f$ toward 0 or 1: the true variance $f(1 - f)$ shrinks, and the conservative bound with $1/4$ becomes even more pessimistic.

> **Worked example 10.5: testing light bulbs**
>
> (Adapted from Recitation 20, with new numbers.) A factory wants to estimate the probability $p$ that a bulb is free of defects. Bulbs are independent, each defect-free with probability $p$. Test $n$ bulbs and let $X_i = 1$ if bulb $i$ is good.
>
> (a) A good estimator is the fraction of good bulbs, $M_n = (X_1 + \cdots + X_n)/n$. It has $E[M_n] = p$ and $\operatorname{var}(M_n) = p(1 - p)/n$, and by the weak law it converges to $p$ in probability.
>
> (b) With $n = 200$ bulbs, what can we guarantee about $P(|M_{200} - p| \ge 0.05)$? Chebyshev with the worst-case variance gives $P(|M_{200} - p| \ge 0.05) \le \dfrac{1/4}{200 \cdot 0.05^2} = \dfrac{0.25}{0.5} = 0.5$. So the estimate is within $\pm 0.05$ with probability at least $0.5$; a weak guarantee.
>
> (c) Management wants the estimate within $\pm 0.05$ with probability at least $0.9$. We need $\dfrac{1/4}{n \cdot 0.05^2} \le 0.1$, that is, $n \ge \dfrac{0.25}{0.1 \cdot 0.0025} = 1000$ bulbs.
>
> (d) If past records show that $p \ge 0.9$, then $p(1 - p) \le 0.9 \cdot 0.1 = 0.09$, because $p(1 - p)$ decreases on $[\tfrac12, 1]$. Now $n \ge \dfrac{0.09}{0.1 \cdot 0.0025} = 360$ suffices. Better prior knowledge of the variance buys a smaller sample, as the recitation solution also remarks.

## 10.9 Three ways to scale a sum

The weak law tells us where $M_n$ goes, but not how its distribution looks on the way. To size the poll better we need the *shape* of the distribution of a sum. Lecture 19 approaches it by comparing three scalings of the same sum $S_n = X_1 + \cdots + X_n$ of i.i.d. variables with mean $\mu$ and variance $\sigma^2 > 0$.

- **No scaling.** $S_n$ has mean $n\mu$ and variance $n\sigma^2$. As $n$ grows its distribution drifts off to the right (if $\mu > 0$) and spreads out without limit. There is no limiting shape; the distribution flattens out completely.
- **Divide by $n$.** $M_n = S_n/n$ has mean $\mu$ and variance $\sigma^2/n$. This is the weak law: the distribution collapses onto the single point $\mu$. The limit exists but is degenerate, a spike with no shape left to study.
- **Divide by $\sqrt n$.** $S_n/\sqrt n$ has variance $\operatorname{var}(S_n)/n = n\sigma^2/n = \sigma^2$, the same for every $n$. Its width neither grows nor shrinks. Its mean $n\mu/\sqrt n = \sqrt n\,\mu$ still drifts, so we also subtract the mean.

The intermediate scaling is the interesting one. Subtract the mean of $S_n$ and divide by its standard deviation $\sigma\sqrt n$:

$$
Z_n = \frac{S_n - E[S_n]}{\sigma_{S_n}} = \frac{S_n - n\mu}{\sigma\sqrt n} .
$$

This is the **standardized sum**. Since it is a linear function of $S_n$,

$$
E[Z_n] = \frac{E[S_n] - n\mu}{\sigma\sqrt n} = 0, \qquad \operatorname{var}(Z_n) = \frac{\operatorname{var}(S_n)}{\sigma^2 n} = \frac{n\sigma^2}{n\sigma^2} = 1 .
$$

The value of $Z_n$ tells you how many standard deviations $S_n$ lies from its mean. The same quantity can be written in terms of the sample mean, $Z_n = (M_n - \mu)/(\sigma/\sqrt n)$, which is often more convenient. And it can be inverted: $S_n = n\mu + \sigma\sqrt n\,Z_n$, so any statement about $Z_n$ is a statement about $S_n$.

<!-- visual:f10-3 -->

The figure makes the three scalings visible for exponential summands with mean 1 and variance 1, for which the exact densities are known (the sum of $n$ independent exponentials is the Erlang law of Chapter 8). In the left panel, the density of $S_n$ for $n = 1, 4, 16$ slides right and flattens: its peak height is $0.224$ at $n = 4$ and $0.102$ at $n = 16$, roughly halving each time $n$ is multiplied by 4, as a width growing like $\sqrt n$ requires. In the middle panel, the density of $M_n$ stays centred at 1 and becomes a tall narrow spike. In the right panel, the density of $Z_n$ stays put with unit width, and its shape changes: from the lopsided exponential at $n = 1$, to a hump at $n = 4$, to something that already looks very much like the standard normal bell, drawn dashed, at $n = 16$.

## 10.10 The central limit theorem

### The statement

> **Theorem 10.7 (central limit theorem)**
>
> Let $X_1, X_2, \ldots$ be i.i.d. with finite mean $\mu$ and finite variance $\sigma^2 > 0$, and let $Z_n = (X_1 + \cdots + X_n - n\mu)/(\sigma\sqrt n)$. Let $Z$ be a standard normal random variable. Then for every number $c$
>
> $\displaystyle \lim_{n\to\infty} P(Z_n \le c) = P(Z \le c) = \Phi(c).$

Here $\Phi$ is the standard normal CDF of Chapter 5 (Section 5.11), available from the normal table. In words: the CDF of the standardized sum converges, at every point, to the standard normal CDF. The lecture calls this an amazing theorem, and it is. The distribution of $Z_n$ "could be anything", possibly very messy, yet its CDF approaches one fixed curve.

The course states the theorem without proof; the proof requires tools beyond the course. A sketch of *why* it is true appears at the end of this section.

### Why it is useful

The Lecture 20 slide lists three reasons.

- **Universality: only means and variances matter.** The summands can have any distribution, discrete or continuous, symmetric or skewed, as long as the mean and variance are finite. To apply the theorem you need exactly two numbers, $\mu$ and $\sigma^2$, to standardize $S_n$; nothing else about the distribution enters.
- **An accurate computational shortcut.** The exact distribution of $S_n$ requires an $n$-fold convolution. The CLT replaces it by one table lookup, and the answer is often accurate to two or three decimals.
- **A justification of normal models.** Whenever an observed quantity is the cumulative effect of many small independent random contributions, it should be approximately normal. The lecture's classic example is a dust particle suspended in a fluid, pushed around by random molecular collisions; its displacement after one second is very well modelled by a normal random variable. This is Brownian motion. The same argument has been used for price movements in financial markets, built from many small decisions; but, as the lecture points out, real market data are more heavy-tailed than the normal model suggests, with extreme events more likely than a normal distribution predicts. A normal model is a reasonable *first* model, not a law of nature.

### What exactly it says, and what it does not

The CLT is a statement about **CDFs**. It is not a statement that PMFs or PDFs converge. (Under extra assumptions there are versions about densities, but they are different theorems.) Lecture 20 makes the point with two discrete distributions chosen to have the same mean and the same variance: one lives on $\{1, 4, 7\}$, a lattice with gaps of 3, the other on $\{1, 2, 4, 6, 7\}$. The lecture does not give the probabilities, so here is one such pair.

- Distribution A: $P(1) = P(4) = P(7) = 1/3$. Mean 4, variance $\tfrac13(9 + 0 + 9) = 6$.
- Distribution B: $P(1) = P(7) = 1/4$, $P(2) = P(6) = 3/16$, $P(4) = 1/8$. The probabilities add to $\tfrac12 + \tfrac38 + \tfrac18 = 1$; by symmetry the mean is 4; the variance is $2 \cdot \tfrac14 \cdot 9 + 2 \cdot \tfrac3{16} \cdot 4 = 4.5 + 1.5 = 6$.

<!-- visual:f10-4 -->

The figure shows the PMFs and CDFs of the sum of 8 independent copies of each. Both sums have mean 32 and variance 48. The PMF of the sum of A's lives only on $8, 11, 14, \ldots, 56$ (every third integer), so its bars are three times as tall as they would be if spread over all integers; the PMF of the sum of B's covers every integer from 8 to 56. Eyeballed, the two PMFs look completely different. Yet the two CDFs (right panel), staircases rising in steps, both hug the normal CDF with mean 32 and standard deviation $\sqrt{48} \approx 6.93$. The largest vertical gap between staircase and curve is $0.084$ for the sum of A's, about half of its tallest step of $0.169$, and $0.030$ for the sum of B's; with 16 copies the gaps fall to $0.060$ and $0.021$. The coarse lattice of A costs it some accuracy at the jumps, but between the jumps both staircases track the same curve. Same mean, same variance, same limiting CDF: that is universality. Different PMFs: that is why the theorem is stated for CDFs.

### Using it in practice

Since $Z_n$ is approximately standard normal and $S_n = n\mu + \sigma\sqrt n\,Z_n$ is a linear function of $Z_n$, and a linear function of a normal is normal (Chapter 5, Section 5.10), we may in practice **treat $S_n$ as if it were normal** with mean $n\mu$ and variance $n\sigma^2$, and $M_n$ as if it were normal with mean $\mu$ and variance $\sigma^2/n$. Strictly the theorem speaks only of $Z_n$, and $S_n$ itself has no limit, but for calculations at a fixed large $n$ the two readings give identical numbers.

### How large must $n$ be?

The CLT is a limit theorem, but we always use it at a finite $n$, maybe as small as 15 or 20. Lecture 20 answers in two parts: in practice the approximation is often very good even for such moderate $n$; but there are "no nice theorems" giving hard guarantees, because the quality depends on the distribution of the $X_i$. Symmetry helps a lot. The lecture's plots show that sums of a discrete uniform PMF on $1, \ldots, 8$ look triangular at $n = 2$, roughly normal at $n = 4$ and essentially exactly normal at $n = 32$. A skewed starting PMF, a truncated geometric, still shows visible asymmetry at $n = 8$ and $n = 16$, a sharp rise on one side and a slow tail on the other, and only starts to look normal around $n = 32$. The rough rule from the lecture: values of $n$ from 20 to 30 usually give a good approximation, sooner if the summands are symmetric.

<!-- visual:i10-2 -->

The interactive lets you test this yourself. Pick a summand distribution and a number of terms $n$; the panel shows the exact distribution of $Z_n$, computed by repeated convolution, against the standard normal, together with the largest vertical gap between the two CDFs. Start with the symmetric uniform PMF on $1, \ldots, 8$ and step $n$ through 1, 2, 4, 8: the CDF gap falls quickly. Then switch to the skewed PMF, or to a Bernoulli PMF with $p = 0.1$, and notice how much larger $n$ must be before the gap is comparably small, and how the skewness shows up as a lopsided bar chart long after the CDF looks acceptable.

(Beyond the course: the Berry–Esseen theorem makes this quantitative, giving a guarantee of the kind the lecture says is unavailable in general, though a conservative one. If $E[|X - \mu|^3]$ is finite, the largest CDF gap is at most a constant times $E[|X - \mu|^3]/(\sigma^3\sqrt n)$. The gap shrinks like $1/\sqrt n$, and a distribution with a large third moment relative to $\sigma^3$, such as a very skewed one, needs a larger $n$.)

### Why only the mean and variance matter (a sketch, beyond the course)

The course does not prove the CLT, and a full proof needs a convergence theorem for transforms that is beyond this book. But the reason that only two numbers survive can be seen in a few lines, for readers comfortable with Taylor series. The tool is the **moment generating function** $m_Y(t) = E[e^{tY}]$, which we assume is finite for $t$ near 0.

Standardize each summand: $Y_i = (X_i - \mu)/\sigma$, so $E[Y_i] = 0$, $E[Y_i^2] = 1$, and $Z_n = (Y_1 + \cdots + Y_n)/\sqrt n$. By independence the expectation of a product of independent factors is the product of expectations, so

$$
m_{Z_n}(s) = E\Big[e^{sY_1/\sqrt n}\cdots e^{sY_n/\sqrt n}\Big] = \Big(m_Y\big(s/\sqrt n\big)\Big)^n .
$$

Expanding $e^{tY} = 1 + tY + t^2Y^2/2 + t^3Y^3/6 + \cdots$ and taking expectations,

$$
m_Y(t) = 1 + t\,E[Y] + \frac{t^2}{2}E[Y^2] + \frac{t^3}{6}E[Y^3] + \cdots = 1 + \frac{t^2}{2} + \frac{t^3}{6}E[Y^3] + \cdots .
$$

Put $t = s/\sqrt n$:

$$
m_{Z_n}(s) = \Big(1 + \frac{s^2}{2n} + \frac{s^3E[Y^3]}{6n^{3/2}} + \cdots\Big)^n \longrightarrow e^{s^2/2},
$$

because $(1 + x/n + o(1/n))^n \to e^x$, and the third-order term is of smaller order than $1/n$. The limit $e^{s^2/2}$ is the moment generating function of the standard normal. Look at what happened. The constant 1 and the $s^2/(2n)$ term survive because the mean of $Y$ is 0 and its variance is 1. The third moment, which carries the skewness, enters only through a term of size $n^{-3/2}$; raised to the $n$-th power, it contributes a correction of order $1/\sqrt n$, which vanishes in the limit but explains why skewed distributions converge more slowly. All higher moments enter through even smaller terms. That is universality in one line of algebra.

## 10.11 Using the central limit theorem

### The recipe

To approximate a probability about a sum $S_n$ of i.i.d. terms:

1. Compute $E[S_n] = n\mu$ and $\operatorname{var}(S_n) = n\sigma^2$.
2. Rewrite the event in terms of $Z_n = (S_n - n\mu)/(\sigma\sqrt n)$, by subtracting $n\mu$ and dividing by $\sigma\sqrt n$ on every side of each inequality. Each step produces an *equivalent* event.
3. Replace $Z_n$ by a standard normal $Z$ and read $\Phi$ from the table, using $\Phi(-z) = 1 - \Phi(z)$ and $P(|Z| \ge z) = 2(1 - \Phi(z))$.
4. If $S_n$ is integer-valued, consider the $1/2$ correction of Section 10.12.

Lecture 20 stresses that the CLT is used in two directions. Either $n$ is given and you approximate a probability, or a probability is specified and you work backwards to find $n$.

### The pollster's problem, second attempt

Lecture 20 revisits the poll. The event to control is $|M_n - f| \ge 0.01$. Write $M_n - f = (S_n - nf)/n$, multiply both sides of the inequality by $\sqrt n/\sigma$, and the event becomes

$$
\left|\frac{S_n - nf}{\sigma\sqrt n}\right| \ge \frac{0.01\sqrt n}{\sigma}, \qquad\text{that is,}\qquad |Z_n| \ge \frac{0.01\sqrt n}{\sigma} .
$$

By the CLT, $P(|M_n - f| \ge 0.01) \approx P(|Z| \ge 0.01\sqrt n/\sigma)$. As before, $\sigma = \sqrt{f(1 - f)}$ is unknown but at most $1/2$. Then $1/\sigma \ge 2$, so the threshold $0.01\sqrt n/\sigma$ is at least $0.02\sqrt n$. A normal variable is *less* likely to exceed a larger threshold, so

$$
P(|M_n - f| \ge 0.01) \approx P\Big(|Z| \ge \frac{0.01\sqrt n}{\sigma}\Big) \le P(|Z| \ge 0.02\sqrt n) .
$$

**Given $n$, find the probability.** With $n = 10{,}000$, $\sqrt n = 100$ and $0.02\sqrt n = 2$, so the probability of error is at most about $P(|Z| \ge 2) = 2(1 - \Phi(2)) = 2(1 - 0.9772) = 0.0456$. That already beats the specification of $0.05$, with a fifth of the sample that Chebyshev demanded.

**Given the probability, find $n$.** Ask for $P(|Z| \ge 0.02\sqrt n) = 0.05$. The two tails together have probability $0.05$, so each has $0.025$, and $\Phi(0.02\sqrt n) = 0.975$. The normal table gives $\Phi(1.96) = 0.975$, so $0.02\sqrt n = 1.96$, $\sqrt n = 98$ and $n = 9604$. The lecture's conclusion: about 9,600 interviews meet the specification, against 50,000 from Chebyshev.

> **Worked example 10.6: a newspaper poll**
>
> A poll is to estimate the fraction $f$ supporting a proposal to within $\pm 3$ percentage points with 95% confidence.
>
> (a) Sample size. As above, $P(|M_n - f| \ge 0.03) \approx P(|Z| \ge 0.03\sqrt n/\sigma) \le P(|Z| \ge 0.06\sqrt n)$. Setting $0.06\sqrt n = 1.96$ gives $\sqrt n = 32.67$ and $n = 1067.1$, so $n = 1068$ interviews. This is the "sample of about 1,000" behind the margins of error reported in newspapers; Chebyshev asked for 5,556.
>
> (b) Suppose the true fraction is $f = 0.3$. Then $\sigma = \sqrt{0.21} = 0.4583$, and with $n = 1068$ the threshold is $0.03\sqrt{1068}/0.4583 = 0.03 \cdot 32.680/0.4583 = 2.139$. The probability of missing by 3 points or more is about $2(1 - \Phi(2.139)) = 0.0324$, smaller than $0.05$, because the true variance $0.21$ is below the worst case $0.25$.
>
> (c) The margin actually achieved at 95% confidence when $f = 0.3$ is the $\epsilon$ with $\epsilon\sqrt{1068}/0.4583 = 1.96$, namely $\epsilon = 1.96 \cdot 0.4583/32.680 = 0.0275$, about $\pm 2.7$ points.

### Thresholds and first-passage times

Recitation 21 contains a useful trick. Suppose $X_i$ is the number of items a factory produces on day $i$, and $N$ is the first day on which the running total exceeds some level $L$. Probabilities about the random time $N$ can be turned into probabilities about a fixed-length sum: $N \ge k$ happens exactly when the total has *not yet* exceeded $L$ after $k - 1$ days, that is,

$$
\{N \ge k\} = \{S_{k - 1} \le L\} .
$$

(If $N \ge k$, then days $1, \ldots, k - 1$ did not take the total past $L$, so $S_{k - 1} \le L$; conversely if $S_{k - 1} \le L$ the first passage cannot have happened by day $k - 1$, because daily outputs are nonnegative and the running total only increases.) The right side is a statement about a sum of a fixed number of i.i.d. terms, to which the CLT applies. Exercise 13 uses this.

> **Worked example 10.7: accumulated rounding error**
>
> (Beyond the course: an author-chosen application.) An accountant adds 100 amounts, each rounded to the nearest whole dollar before adding. Model the rounding errors $X_1, \ldots, X_{100}$ as independent and uniform on $[-\tfrac12, \tfrac12]$, so $\mu = 0$ and $\sigma^2 = 1/12$. The total error $S = X_1 + \cdots + X_{100}$ has mean 0 and variance $100/12 = 8.333$, standard deviation $2.887$. How likely is a total error of 5 dollars or more in absolute value?
>
> **Chebyshev:** $P(|S| \ge 5) \le 8.333/25 = 0.333$.
>
> **CLT:** $P(|S| \ge 5) \approx P(|Z| \ge 5/2.887) = P(|Z| \ge 1.732) = 2(1 - \Phi(1.732)) = 2(1 - 0.95837) = 0.0833$.
>
> The worst possible error is 50 dollars, but the CLT says that errors beyond about $\pm 5.7$ dollars ($1.96$ standard deviations) occur only about 5% of the time: independent errors largely cancel. The CLT answer is about a quarter of the Chebyshev bound. The model's weak point is independence: if every amount ended in 49 cents, all errors would have the same sign and nothing would cancel.

## 10.12 The binomial: De Moivre–Laplace and the 1/2 correction

### The CLT for the binomial

Fix $p$ with $0 < p < 1$ and let $X_i$ be i.i.d. Bernoulli($p$). Then $S_n = X_1 + \cdots + X_n$ is binomial($n$, $p$), with mean $np$ and variance $np(1 - p)$ (Chapter 4), and the CLT says that the CDF of

$$
\frac{S_n - np}{\sqrt{np(1 - p)}}
$$

converges to $\Phi$. This was the poll of the previous section in disguise.

Lecture 20 works an example: $n = 36$, $p = 1/2$, and the probability $P(S_n \le 21)$. The mean is $18$, the variance $36 \cdot \tfrac14 = 9$, the standard deviation 3. Standardizing,

$$
P(S_n \le 21) = P\Big(\frac{S_n - 18}{3} \le \frac{21 - 18}{3}\Big) = P(Z_n \le 1) \approx \Phi(1) = 0.8413 .
$$

The exact answer, $\sum_{k=0}^{21}\binom{36}{k}2^{-36}$, which the lecture computes with a two-line program, is $0.8785$. The agreement is decent, but not excellent.

### Splitting the difference

Here is the idea that repairs it. $S_n$ is integer-valued, so the events $\{S_n \le 21\}$, $\{S_n < 22\}$ and $\{S_n \le 21.5\}$ are *the same event*. But when we pretend that $S_n$ is a continuous normal variable they get different probabilities: the area under the normal curve up to 21, up to 22, or up to 21.5. The first gives $\Phi(1) = 0.8413$, too small; the second gives $\Phi(4/3) = 0.9088$, too large. The lecture's verdict is that neither is right, but splitting the difference beats both:

$$
P(S_n \le 21) = P(S_n \le 21.5) \approx \Phi\Big(\frac{21.5 - 18}{3}\Big) = \Phi(1.17) = 0.879 ,
$$

against the exact $0.8785$. This is the **1/2 correction** (also called the continuity correction).

<!-- visual:f10-5 -->

The figure shows why it works. Each bar of the binomial PMF has width 1 and is centred on an integer; the bar for $k$ spans $[k - \tfrac12, k + \tfrac12]$. The normal curve with the same mean and variance runs through the tops of the bars. The total area of the bars for $k = 0, \ldots, 21$ ends at $21.5$, not at 21, so the matching area under the curve must also end at $21.5$. Integrating only to 21 cuts the last bar in half; integrating to 22 adds half a bar too many.

### Individual probabilities

The same idea approximates single PMF values, which a continuous approximation would otherwise assign probability 0. Lecture 20 approximates $P(S_n = 19)$ by the area under the normal curve between $18.5$ and $19.5$:

$$
P(S_n = 19) = P(18.5 \le S_n \le 19.5) = P\Big(\frac{18.5 - 18}{3} \le Z_n \le \frac{19.5 - 18}{3}\Big) \approx \Phi(0.5) - \Phi(0.17) = 0.6915 - 0.5675 = 0.124 ,
$$

against the exact $\binom{36}{19}2^{-36} = 0.1251$: an error in the third digit. In terms of the figure, the area under the normal curve above each unit interval is credited to the integer at its centre.

This slightly contradicts what was said in Section 10.10, that the CLT does not in general approximate PMFs. It does not, in general; the binomial, with the 1/2 correction, is a special case in which it does very well. Historically, as Lecture 20 recounts, this special case came first: the central limit theorem was first proved by approximating the binomial PMF with $p = 1/2$, and the proof was later extended to general $p$. The slide calls the result the **De Moivre–Laplace CLT**, after the two mathematicians who carried out those two steps (De Moivre for $p = 1/2$, Laplace for general $p$; this attribution is standard history rather than something the lecture spells out).

> **Worked example 10.8: a binomial with $p = 1/4$**
>
> Let $S$ be binomial with $n = 48$ and $p = 1/4$. Then $E[S] = 12$, $\operatorname{var}(S) = 48 \cdot \tfrac14 \cdot \tfrac34 = 9$, standard deviation 3.
>
> (a) $P(S \le 9)$. Without correction: $\Phi\big(\tfrac{9 - 12}{3}\big) = \Phi(-1) = 1 - 0.8413 = 0.1587$. With correction: $\Phi\big(\tfrac{9.5 - 12}{3}\big) = \Phi(-0.833) = 1 - 0.7977 = 0.2023$. Exact: $\sum_{k=0}^{9}\binom{48}{k}(\tfrac14)^k(\tfrac34)^{48 - k} = 0.2048$. The correction removes most of the error.
>
> (b) $P(S = 14) \approx \Phi\big(\tfrac{14.5 - 12}{3}\big) - \Phi\big(\tfrac{13.5 - 12}{3}\big) = \Phi(0.833) - \Phi(0.5) = 0.7977 - 0.6915 = 0.1062$. Exact: $\binom{48}{14}(\tfrac14)^{14}(\tfrac34)^{34} = 0.1015$.
>
> The PMF approximation is less accurate here than for $p = 1/2$. With $p = 1/4$ the binomial is skewed (its right tail is longer), and the symmetric normal curve cannot follow the asymmetry; this is the finite-$n$ effect of skewness described in Section 10.10.

## 10.13 Normal or Poisson?

### A puzzle

Lecture 20 ends with a puzzle. Take a Poisson process with rate 1 on the unit interval, and let $X$ be the number of arrivals, so $X$ is Poisson with mean 1. Cut the interval into $n$ pieces of length $1/n$ and let $X_i$ be the number of arrivals in piece $i$. Disjoint intervals of a Poisson process are independent (Chapter 8), so the $X_i$ are independent, identically distributed, with finite mean and variance, and $X = X_1 + \cdots + X_n$. Letting $n \to \infty$, the CLT seems to say that $X$ is approximately normal, for every $n$, hence exactly normal. But $X$ is Poisson. What went wrong?

The flaw is an assumption of the CLT that is usually left unstated: **the distribution of the summands is fixed while $n$ grows.** Here, every time $n$ increases, the summands change: $X_i$ is Poisson with mean $1/n$, and its mean and variance shrink with $n$. That is not the setting of the theorem, so the theorem says nothing. (As the lecture remarks, it is fortunate that it does not apply; otherwise probability theory would contradict itself.)

### Two regimes for the binomial

The same distinction gives two different approximations of a binomial($n$, $p$).

- **$p$ fixed, $n \to \infty$**: a sum of more and more copies of a fixed Bernoulli($p$) variable. The CLT applies, and the binomial is approximately normal.
- **$n \to \infty$, $p \to 0$, with $np = \lambda$ fixed**: many slots, each with a tiny chance of success. This is the limit that produced the Poisson process in Chapter 8 (Section 8.6), and the binomial is approximately Poisson($\lambda$).

Real problems come with actual numbers, not limits, so one must judge which regime the numbers resemble. The lecture's examples: $n = 100$, $p = 1/100$ looks like the Poisson regime (one expected success, many slots); $n = 500$, $p = 1/10$, with mean 50 and a fair spread, is better approximated by the normal. The rule of thumb offered: if $np$ is bigger than 10 or 20, the normal approximation is appropriate; if $np$ is small, prefer Poisson. There is no hard theorem behind the rule.

The table checks the rule on two cases (all normal values use the 1/2 correction).

| case | $np$ | event | exact binomial | Poisson($np$) | normal |
|---|---|---|---|---|---|
| $n = 200$, $p = 0.01$ | 2 | $S \le 2$ | 0.6767 | 0.6767 | 0.6388 |
| $n = 400$, $p = 0.2$ | 80 | $S \le 70$ | 0.1164 | 0.1434 | 0.1175 |

In the first case the Poisson approximation is right to four decimals and the normal one is off by almost 4 points: with a mean of 2 the binomial is strongly skewed and cannot be bell-shaped. In the second the normal approximation is close and the Poisson one is badly off, because Poisson(80) has variance 80 while the binomial has variance $400 \cdot 0.2 \cdot 0.8 = 64$; a Poisson model gets the spread wrong when $p$ is not small.

## 10.14 Exercises

Values of $\Phi$ may be taken from the table in Chapter 5 or computed; answers are given to four decimals.

1. **(Concept)** (a) Household incomes in a town are nonnegative with mean 50 (thousand dollars). What can you say about the fraction of households with income at least 250? (b) Daily midday temperatures in degrees Celsius have mean 5. Give a distribution with this mean for which $P(X \ge 10) > E[X]/10$, and explain which hypothesis of the Markov inequality fails. (c) Show that the Markov bound $E[X]/a$ is useless (at least 1) whenever $a \le E[X]$.
2. **(Computation)** $N$ is Poisson with mean 2, so $E[N] = \operatorname{var}(N) = 2$. (a) Bound $P(N \ge 6)$ by the Markov and by the Chebyshev inequality and compare with the exact value. (b) Do the same for $P(N \ge 3)$. What do you learn about which bound to use?
3. **(Proof)** (a) Prove that equality $P(|X - \mu| \ge c) = \sigma^2/c^2$ holds in the Chebyshev inequality if and only if, with probability 1, $X$ takes only the values $\mu - c$, $\mu$, $\mu + c$. (b) Give the distribution of this form with $\mu = 10$, $\sigma = 2$, $c = 4$ and check the equality.
4. **(Proof)** (Adapted from Problem Set 9.) Prove the one-sided Chebyshev inequality: for $a > 0$, $P(X - \mu \ge a) \le \sigma^2/(\sigma^2 + a^2)$. Hint: for any $c \ge 0$, $X - \mu \ge a$ implies $(X - \mu + c)^2 \ge (a + c)^2$; apply Markov, then choose the best $c$. Compare the bound for $a = 2\sigma$ with the two-sided Chebyshev bound.
5. **(Proof)** A fourth-moment law of large numbers. Let $X_i$ be i.i.d. with mean $\mu$, variance $\sigma^2$ and $E[(X - \mu)^4] = \kappa$ finite. (a) Show that $E[(S_n - n\mu)^4] = n\kappa + 3n(n - 1)\sigma^4$. (b) Deduce $P(|M_n - \mu| \ge \epsilon) \le \dfrac{n\kappa + 3n(n - 1)\sigma^4}{n^4\epsilon^4}$, which decays like $1/n^2$. (c) For fair coin tosses ($X_i$ Bernoulli with $p = 1/2$) and $\epsilon = 0.01$, compare this bound with Chebyshev's for $n = 10^4$ and $n = 10^5$.
6. **(Computation)** (Adapted from Tutorial 10.) A battery lasts $X$ hours, and no battery lasts more than 40 hours. Ana estimates the mean lifetime $h$ by the average $H$ of $n$ independent batteries. (a) Using Theorem 10.4, give a conservative value for $\sigma_X$, and find $E[H]$ and a bound on $\sigma_H$. (b) How large must $n$ be to guarantee $\sigma_H < 0.5$ hours? (c) Using Chebyshev, how large must $n$ be for Ana to be 95% sure that $H$ is within 1 hour of $h$? (d) Repeat (c) with the central limit theorem.
7. **(Proof)** (Adapted from Problem Set 9.) Let $X_1, X_2, \ldots$ be i.i.d. uniform on $[0, 2]$. Decide whether each sequence converges in probability, and to what: (a) $M_n = (X_1 + \cdots + X_n)/n$; (b) $L_n = \min(X_1, \ldots, X_n)$; (c) $V_n = X_1X_2\cdots X_n$. For (c), also compute $E[V_n]$ and comment. Hint for (c): apply the weak law to $\ln X_i$.
8. **(Concept)** Let $\alpha > 0$ and let $X_n = n^\alpha$ with probability $1/n$ and $X_n = 0$ otherwise. For which $\alpha$ does $X_n$ converge to 0 (a) in probability, (b) in the sense $E[X_n] \to 0$, (c) in the mean square? Which example of the chapter is $\alpha = 1$?
9. **(Proof)** (a) Prove that $E[(X_n - c)^2] = \operatorname{var}(X_n) + (E[X_n] - c)^2$. (b) For Bernoulli($p$) observations, the estimator $T_n = S_n/(n + 1)$ is slightly biased. Show that $T_n$ converges to $p$ in the mean square, and hence in probability. (c) Compute $E[(T_n - p)^2]$ for $n = 99$, $p = 0.4$.
10. **(Proof)** The weak law without identical distributions. Let $X_1, X_2, \ldots$ be independent, with means $\mu_i$ and variances $\operatorname{var}(X_i) \le v$ for a fixed $v$. Let $\bar\mu_n = (\mu_1 + \cdots + \mu_n)/n$. Prove that $P(|M_n - \bar\mu_n| \ge \epsilon) \le v/(n\epsilon^2)$. Apply it to 100 coins with different biases $p_i$: bound the probability that the fraction of heads differs from the average bias by 0.1 or more.
11. **(Computation)** A poll must estimate a fraction to within $\pm 2$ percentage points with 90% confidence. Find the sample size required (a) by the Chebyshev inequality, (b) by the central limit theorem, in both cases without knowledge of $f$.
12. **(Computation)** (Adapted from Recitation 21.) Let $X_1, \ldots, X_{20}$ be independent and uniform on $[0, 1]$ and $S$ their sum. Estimate $P(S \ge 13)$ by (a) the Markov inequality, (b) the Chebyshev inequality using symmetry, (c) the central limit theorem. The exact value is $0.00968$.
13. **(Application)** (Adapted from Recitation 21.) A workshop produces $X_n$ items on day $n$, where the $X_n$ are i.i.d., nonnegative and integer-valued, with mean 8 and variance 16. (a) Approximate the probability that fewer than 480 items are produced in 64 days. (b) Find, approximately, the largest $n$ with $P(X_1 + \cdots + X_n \ge 8n + 120) \le 0.05$. (c) Let $N$ be the first day on which the total production exceeds 1000. Approximate $P(N \ge 130)$.
14. **(Computation)** A fair coin is tossed 400 times. Use the normal approximation with the 1/2 correction to estimate (a) the probability that the number of heads is between 190 and 215 inclusive, (b) the probability of exactly 200 heads. The exact values are $0.7926$ and $0.03987$.
15. **(Derivation)** (Adapted from Recitation 21.) Let $X_1, X_2, \ldots$ be independent Poisson random variables with mean 1, and $S_n = X_1 + \cdots + X_n$. (a) Explain why $S_n$ is Poisson with mean $n$. (b) Approximate $P(S_n = n)$ by the CLT with the 1/2 correction, and deduce Stirling's approximation $n! \approx \sqrt{2\pi n}\,(n/e)^n$. (c) Check it numerically for $n = 10$. (d) Why does the Poisson puzzle of Section 10.13 not invalidate this argument?
16. **(Concept)** (a) In your own words, explain why the CLT cannot be applied to the decomposition of a Poisson(1) count into $n$ pieces. (b) For $S$ binomial with $n = 150$, $p = 0.02$, compare the exact, Poisson and normal (with the 1/2 correction) values of $P(S \ge 5)$ and $P(S = 0)$. (c) Do the same for $P(S \ge 160)$ when $n = 300$, $p = 0.5$. Which approximation would you choose in each case, and why?
17. **(Application)** (Beyond the course.) A probability $p = P(A)$ is estimated by computer simulation: run $n$ independent trials and report the fraction $M_n$ in which $A$ occurred. (a) How many runs guarantee $|M_n - p| < 0.001$ with probability 0.99 by Chebyshev, and approximately by the CLT, when nothing is known about $p$? (b) How does the CLT answer change if it is known that $p \le 0.01$? (c) Explain why, for small $p$, an absolute accuracy of 0.001 may still be unsatisfactory.

### Solutions

> **Solution 10.1**
>
> (a) Income $X \ge 0$ with $E[X] = 50$. Markov with $a = 250$: $P(X \ge 250) \le 50/250 = 0.2$. At most a fifth of households earn 250 thousand or more.
>
> (b) Take $X = 10$ with probability $0.9$ and $X = -40$ with probability $0.1$. Then $E[X] = 9 - 4 = 5$, but $P(X \ge 10) = 0.9 > 5/10 = 0.5$. Temperatures in Celsius can be negative, so the hypothesis $X \ge 0$ fails: in the proof, the dropped term $(-40)(0.1)$ is negative, and dropping it *increases* the sum.
>
> (c) If $0 < a \le E[X]$, then $E[X]/a \ge 1$, and every probability is at most 1 anyway. Markov only says something for $a > E[X]$.

> **Solution 10.2**
>
> (a) Markov: $P(N \ge 6) \le 2/6 = 0.3333$. Chebyshev: $N \ge 6$ implies $N - 2 \ge 4$, hence $|N - 2| \ge 4$, so $P(N \ge 6) \le \operatorname{var}(N)/16 = 2/16 = 0.125$. Exact: $P(N \ge 6) = 1 - e^{-2}\big(1 + 2 + \tfrac{4}{2} + \tfrac{8}{6} + \tfrac{16}{24} + \tfrac{32}{120}\big) = 1 - e^{-2}(7.2667) = 0.0166$.
>
> (b) Markov: $P(N \ge 3) \le 2/3 = 0.6667$. Chebyshev: $N \ge 3$ means $N - 2 \ge 1$, and $P(|N - 2| \ge 1) \le 2/1 = 2$, which is useless. Exact: $1 - e^{-2}(1 + 2 + 2) = 1 - 5e^{-2} = 0.3233$.
>
> Lesson: Chebyshev beats Markov far from the mean (distance large compared with $\sigma$), but within about one standard deviation it says nothing, and the cruder Markov bound is better. Neither is close to the truth; both are guarantees.

> **Solution 10.3**
>
> (a) Let $D = (X - \mu)^2$ and let $I$ be the indicator of $\{|X - \mu| \ge c\}$. For every outcome, $c^2 I \le D$: if $|X - \mu| \ge c$ then $D \ge c^2 = c^2 I$; otherwise $c^2 I = 0 \le D$. So $W = D - c^2 I$ is a nonnegative random variable with $E[W] = \sigma^2 - c^2 P(|X - \mu| \ge c)$. Equality in Chebyshev means $E[W] = 0$. A nonnegative random variable with mean 0 is 0 with probability 1: by Markov, $P(W \ge \delta) \le E[W]/\delta = 0$ for every $\delta > 0$. Now $W = 0$ means: if $|X - \mu| \ge c$ then $(X - \mu)^2 = c^2$, so $X = \mu \pm c$; if $|X - \mu| < c$ then $(X - \mu)^2 = 0$, so $X = \mu$. Hence $X \in \{\mu - c, \mu, \mu + c\}$ with probability 1. Conversely, if $X$ takes only these values then $W = 0$ for every outcome and equality holds.
>
> (b) From Theorem 10.3, $p = \sigma^2/(2c^2) = 4/32 = 1/8$: $P(X = 6) = P(X = 14) = 1/8$, $P(X = 10) = 3/4$. Mean 10 by symmetry; variance $2 \cdot \tfrac18 \cdot 16 = 4$, so $\sigma = 2$. $P(|X - 10| \ge 4) = 1/4 = 4/16 = \sigma^2/c^2$.

> **Solution 10.4**
>
> Fix $c \ge 0$. If $X - \mu \ge a$ then $X - \mu + c \ge a + c > 0$, and squaring two nonnegative sides preserves the inequality: $(X - \mu + c)^2 \ge (a + c)^2$. So, by Markov applied to the nonnegative variable $(X - \mu + c)^2$,
>
> $P(X - \mu \ge a) \le P\big((X - \mu + c)^2 \ge (a + c)^2\big) \le \dfrac{E[(X - \mu + c)^2]}{(a + c)^2} = \dfrac{\sigma^2 + c^2}{(a + c)^2},$
>
> using $E[(X - \mu + c)^2] = E[(X - \mu)^2] + 2cE[X - \mu] + c^2 = \sigma^2 + c^2$. This holds for every $c \ge 0$, so we choose the $c$ that makes the right side smallest. Let $g(c) = (\sigma^2 + c^2)/(a + c)^2$. By the quotient rule, $g'(c) = \dfrac{2c(a + c)^2 - 2(a + c)(\sigma^2 + c^2)}{(a + c)^4} = \dfrac{2(ac - \sigma^2)}{(a + c)^3}$, which is negative for $c < \sigma^2/a$ and positive after, so the minimum is at $c = \sigma^2/a$. There
>
> $g\big(\tfrac{\sigma^2}{a}\big) = \dfrac{\sigma^2 + \sigma^4/a^2}{(a + \sigma^2/a)^2} = \dfrac{\sigma^2(a^2 + \sigma^2)/a^2}{(a^2 + \sigma^2)^2/a^2} = \dfrac{\sigma^2}{\sigma^2 + a^2}.$
>
> For $a = 2\sigma$: one-sided bound $\sigma^2/(\sigma^2 + 4\sigma^2) = 1/5 = 0.2$, against the two-sided Chebyshev bound $1/4 = 0.25$. (If the distribution is known to be symmetric, halving Chebyshev gives $1/8$, better still.)

> **Solution 10.5**
>
> (a) Let $Y_i = X_i - \mu$, so $E[Y_i] = 0$, $E[Y_i^2] = \sigma^2$, $E[Y_i^4] = \kappa$, and $S_n - n\mu = \sum_i Y_i$. Expanding the fourth power gives the sum of $E[Y_iY_jY_kY_l]$ over all ordered quadruples of indices. If some index appears exactly once, independence lets us factor out its $E[Y] = 0$, so the term vanishes. The surviving quadruples are: all four indices equal ($n$ quadruples, each contributing $\kappa$), or two distinct indices each appearing twice. For the latter, there are 3 ways to split the four positions into two pairs, and $n(n - 1)$ ordered choices of two distinct indices for the pairs, each contributing $E[Y_i^2]E[Y_j^2] = \sigma^4$. (Terms like $E[Y_i^3Y_j]$ have an index appearing once and vanish.) Total: $n\kappa + 3n(n - 1)\sigma^4$.
>
> (b) $|M_n - \mu| \ge \epsilon$ is the event $(S_n - n\mu)^4 \ge n^4\epsilon^4$. Markov applied to the nonnegative $(S_n - n\mu)^4$ gives the stated bound. The numerator grows like $3n^2\sigma^4$ and the denominator like $n^4$, so the bound decays like $1/n^2$, faster than Chebyshev's $1/n$.
>
> (c) Fair coin: $Y = \pm\tfrac12$, so $\sigma^4 = \tfrac1{16}$ and $\kappa = \tfrac1{16}$. The bound is $\dfrac{n + 3n(n - 1)}{16n^4\epsilon^4} = \dfrac{3n^2 - 2n}{16n^4\epsilon^4}$. With $\epsilon = 0.01$: for $n = 10^4$ it is $0.1875$ against Chebyshev's $\tfrac14/(10^4 \cdot 10^{-4}) = 0.25$; for $n = 10^5$ it is $0.001875$ against $0.025$. Using more moments buys faster decay.

> **Solution 10.6**
>
> (a) $X$ lies in $[0, 40]$, so by Theorem 10.4 $\sigma_X \le 40/2 = 20$ hours. $E[H] = h$ by linearity, and $\sigma_H = \sigma_X/\sqrt n \le 20/\sqrt n$.
>
> (b) $20/\sqrt n < 0.5$ requires $\sqrt n > 40$, so $n > 1600$; $n = 1601$ batteries.
>
> (c) Chebyshev: $P(|H - h| \ge 1) \le \sigma_H^2/1 \le 400/n$. We need $400/n \le 0.05$, so $n \ge 8000$.
>
> (d) CLT: $P(|H - h| \ge 1) \approx P(|Z| \ge \sqrt n/\sigma_X) \le P(|Z| \ge \sqrt n/20)$. Setting $\sqrt n/20 = 1.96$ gives $n = (39.2)^2 = 1536.64$, so $n = 1537$. (The tutorial's version, with heights of Canadians bounded by 3 m and accuracy 5 cm at 99%, needs $n \ge 90{,}000$ by Chebyshev.)

> **Solution 10.7**
>
> (a) $E[X_i] = 1$ and $\operatorname{var}(X_i) = 2^2/12 = 1/3$ are finite, so by the weak law $M_n \to 1$ in probability.
>
> (b) For $0 < \epsilon < 2$: $P(L_n \ge \epsilon) = P(X_1 \ge \epsilon)^n = (1 - \epsilon/2)^n \to 0$; for $\epsilon \ge 2$ the probability is 0. So $L_n \to 0$ in probability.
>
> (c) Since $P(X_i = 0) = 0$, we may take logarithms. Let $c = E[\ln X_i] = \tfrac12\int_0^2 \ln x\,dx = \tfrac12\big[x\ln x - x\big]_0^2 = \tfrac12(2\ln 2 - 2) = \ln 2 - 1 = -0.3069$. Also $\ln X_i = \ln 2 + \ln U_i$ with $U_i$ uniform on $[0, 1]$, and $-\ln U_i$ is exponential with mean 1 and variance 1, so $\operatorname{var}(\ln X_i) = 1$ is finite. By the weak law, $A_n = (\ln X_1 + \cdots + \ln X_n)/n = (\ln V_n)/n \to c$ in probability. Now fix $\epsilon > 0$. Then $V_n \ge \epsilon$ means $A_n \ge (\ln \epsilon)/n$. Since $(\ln\epsilon)/n \to 0$ and $c/2 < 0$, for all large $n$ we have $(\ln \epsilon)/n \ge c/2$, and then $\{A_n \ge (\ln \epsilon)/n\} \subseteq \{A_n \ge c/2\} \subseteq \{|A_n - c| \ge |c|/2\}$. The last probability tends to 0, so $P(V_n \ge \epsilon) \to 0$: $V_n \to 0$ in probability.
>
> Yet, by independence, $E[V_n] = E[X_1]\cdots E[X_n] = 1$ for every $n$. Typically $V_n$ is about $e^{nc} = (2/e)^n$, astronomically small, but with tiny probability it is astronomically large, and those rare values hold the mean at 1. This is the $Y_n$ phenomenon of Section 10.5 arising naturally.

> **Solution 10.8**
>
> (a) For every $\alpha$ and every $\epsilon > 0$: $P(|X_n| \ge \epsilon) \le P(X_n \ne 0) = 1/n \to 0$. So $X_n \to 0$ in probability for all $\alpha > 0$.
>
> (b) $E[X_n] = n^\alpha/n = n^{\alpha - 1}$, which tends to 0 if $\alpha < 1$, equals 1 if $\alpha = 1$, and tends to infinity if $\alpha > 1$.
>
> (c) $E[X_n^2] = n^{2\alpha}/n = n^{2\alpha - 1}$, which tends to 0 exactly when $\alpha < 1/2$. So for $1/2 \le \alpha < 1$ (say $\alpha = 0.75$) the means converge to 0 but there is no mean-square convergence. The case $\alpha = 1$ is the lecture's $Y_n$, with $E[Y_n] = 1$ and $E[Y_n^2] = n$.

> **Solution 10.9**
>
> (a) Write $X_n - c = (X_n - E[X_n]) + (E[X_n] - c)$. Squaring and taking expectations, the cross term is $2(E[X_n] - c)E[X_n - E[X_n]] = 0$, leaving $\operatorname{var}(X_n) + (E[X_n] - c)^2$.
>
> (b) $E[T_n] = np/(n + 1)$, so the bias is $E[T_n] - p = -p/(n + 1) \to 0$. $\operatorname{var}(T_n) = np(1 - p)/(n + 1)^2 \le 1/(4n) \to 0$. By (a), $E[(T_n - p)^2] \to 0$, mean-square convergence; by Theorem 10.5, convergence in probability.
>
> (c) $n = 99$, $p = 0.4$: $\operatorname{var}(T_n) = 99 \cdot 0.24/100^2 = 0.002376$ and the squared bias is $(0.4/100)^2 = 0.000016$, so $E[(T_n - p)^2] = 0.002392$.

> **Solution 10.10**
>
> $E[M_n] = \bar\mu_n$ by linearity. By independence, $\operatorname{var}(M_n) = \frac{1}{n^2}\sum_{i=1}^n \operatorname{var}(X_i) \le \frac{nv}{n^2} = \frac{v}{n}$. Chebyshev applied to $M_n$ gives $P(|M_n - \bar\mu_n| \ge \epsilon) \le \operatorname{var}(M_n)/\epsilon^2 \le v/(n\epsilon^2)$, which tends to 0. For coins, $\operatorname{var}(X_i) = p_i(1 - p_i) \le 1/4 = v$. With $n = 100$ and $\epsilon = 0.1$: the bound is $0.25/(100 \cdot 0.01) = 0.25$.

> **Solution 10.11**
>
> (a) Chebyshev: $P(|M_n - f| \ge 0.02) \le \dfrac{1/4}{n(0.02)^2} \le 0.1$ requires $n \ge \dfrac{0.25}{0.1 \cdot 0.0004} = 6250$.
>
> (b) CLT: $P(|M_n - f| \ge 0.02) \approx P(|Z| \ge 0.02\sqrt n/\sigma) \le P(|Z| \ge 0.04\sqrt n)$. For a two-sided probability 0.1, each tail is 0.05 and $\Phi(z) = 0.95$ gives $z = 1.645$. So $0.04\sqrt n = 1.645$, $\sqrt n = 41.125$, $n = 1691.3$, and $n = 1692$ interviews suffice.

> **Solution 10.12**
>
> $E[S] = 20 \cdot \tfrac12 = 10$ and $\operatorname{var}(S) = 20/12 = 5/3$.
>
> (a) Markov: $P(S \ge 13) \le 10/13 = 0.7692$.
>
> (b) $S$ is symmetric about 10, so $P(S \ge 13) = P(S - 10 \ge 3) = \tfrac12 P(|S - 10| \ge 3) \le \tfrac12 \cdot \dfrac{5/3}{9} = \dfrac{5}{54} = 0.0926$.
>
> (c) $P(S \ge 13) \approx 1 - \Phi\Big(\dfrac{13 - 10}{\sqrt{5/3}}\Big) = 1 - \Phi(2.324) = 0.0101$. Compared with the exact $0.00968$ the CLT is off by about 4% of the value; Chebyshev's bound is ten times too large, Markov's eighty times.

> **Solution 10.13**
>
> (a) $S_{64}$ has mean $64 \cdot 8 = 512$ and variance $64 \cdot 16 = 1024$, standard deviation 32. It is integer-valued, so "fewer than 480" means $S_{64} \le 479$, that is, $S_{64} \le 479.5$. Then $P \approx \Phi\big(\tfrac{479.5 - 512}{32}\big) = \Phi(-1.016) = 0.1549$. (Without the correction, $\Phi(-1) = 0.1587$.)
>
> (b) $S_n$ has mean $8n$ and standard deviation $4\sqrt n$. $P(S_n - 8n \ge 120) \approx 1 - \Phi\big(\tfrac{120}{4\sqrt n}\big)$, and this is at most $0.05$ when $\tfrac{120}{4\sqrt n} \ge 1.645$, that is, $\sqrt n \le 18.237$, $n \le 332.6$. The largest such $n$ is 332. (Following the recitation we skip the 1/2 correction here.)
>
> (c) As in Section 10.11, $N \ge 130$ exactly when $S_{129} \le 1000$. $S_{129}$ has mean $1032$ and standard deviation $4\sqrt{129} = 45.43$. With the correction, $P(N \ge 130) \approx \Phi\big(\tfrac{1000.5 - 1032}{45.43}\big) = \Phi(-0.693) = 0.2440$.

> **Solution 10.14**
>
> $S$ is binomial(400, 1/2), with mean 200, variance 100, standard deviation 10.
>
> (a) $P(190 \le S \le 215) = P(189.5 \le S \le 215.5) \approx \Phi(1.55) - \Phi(-1.05) = 0.9394 - 0.1469 = 0.7925$ (or $0.7926$ if $\Phi$ is not rounded first), against the exact $0.7926$.
>
> (b) $P(S = 200) = P(199.5 \le S \le 200.5) \approx \Phi(0.05) - \Phi(-0.05) = 2\Phi(0.05) - 1 = 2(0.51994) - 1 = 0.0399$, against $0.03987$. For a short interval, the area is about the width times the height of the normal density at the centre: $1 \cdot \frac{1}{\sqrt{2\pi}\cdot 10} = 0.03989$.

> **Solution 10.15**
>
> (a) Interpret $X_i$ as the number of arrivals of a rate-1 Poisson process in the interval $(i - 1, i]$. Disjoint intervals are independent, so this realizes the $X_i$, and $S_n$ is the number of arrivals in $(0, n]$, which is Poisson with mean $n$ (Chapter 8).
>
> (b) $E[S_n] = \operatorname{var}(S_n) = n$. $S_n$ is integer-valued, so $P(S_n = n) = P(n - \tfrac12 < S_n \le n + \tfrac12) = P\big(-\tfrac{1}{2\sqrt n} < Z_n \le \tfrac{1}{2\sqrt n}\big)$. By the CLT this is approximately the standard normal probability of the same interval, $\frac{1}{\sqrt{2\pi}}\int_{-1/(2\sqrt n)}^{1/(2\sqrt n)} e^{-z^2/2}\,dz$. The interval has length $1/\sqrt n$, and on it the integrand is close to its value at 0, namely 1, so the probability is about $\frac{1}{\sqrt{2\pi}}\cdot\frac{1}{\sqrt n} = \frac{1}{\sqrt{2\pi n}}$. But exactly $P(S_n = n) = e^{-n}n^n/n!$. Equating, $n! \approx n^n e^{-n}\sqrt{2\pi n} = \sqrt{2\pi n}\,(n/e)^n$. The recitation solution calls this a suggestion rather than a proof, since the CLT concerns CDFs, not individual PMF values.
>
> (c) $n = 10$: $\sqrt{20\pi}\,(10/e)^{10} = 3{,}598{,}696$, against $10! = 3{,}628{,}800$; the ratio is $0.9917$, an error under 1%.
>
> (d) Here each summand is Poisson with mean 1, a *fixed* distribution, and only the number of summands grows. That is exactly the setting of the CLT. In the puzzle the summands changed with $n$.

> **Solution 10.16**
>
> (a) The CLT assumes that one fixed distribution is chosen first and then more and more independent copies are added. In the Poisson decomposition the summands are Poisson with mean $1/n$: each new $n$ changes their distribution, and their variance tends to 0. The theorem's hypotheses are not met, so its conclusion need not hold, and indeed the sum is Poisson, not normal.
>
> (b) $np = 3$, standard deviation $\sqrt{150 \cdot 0.02 \cdot 0.98} = 1.715$. $P(S \ge 5)$: exact $0.1830$, Poisson(3) $0.1847$, normal $1 - \Phi\big(\tfrac{4.5 - 3}{1.715}\big) = 1 - \Phi(0.875) = 0.1908$. $P(S = 0)$: exact $0.98^{150} = 0.0483$, Poisson $e^{-3} = 0.0498$, normal $P(S \le 0.5) \approx \Phi\big(\tfrac{0.5 - 3}{1.715}\big) = \Phi(-1.458) = 0.0724$. Poisson is better, as expected with $np$ small: near 0 the binomial is skewed and the normal curve puts probability on negative values that the binomial cannot take.
>
> (c) $np = 150$, standard deviation $\sqrt{75} = 8.660$. Exact $P(S \ge 160) = 0.1363$; normal $1 - \Phi\big(\tfrac{159.5 - 150}{8.660}\big) = 1 - \Phi(1.097) = 0.1363$; Poisson(150) $0.2174$. The normal is right to four decimals; the Poisson approximation has variance 150 instead of 75 and badly overstates the tail. With $np$ large and $p$ not small, choose the normal.

> **Solution 10.17**
>
> (a) Chebyshev with $p(1 - p) \le 1/4$: $P(|M_n - p| \ge 0.001) \le \dfrac{1/4}{n \cdot 10^{-6}} \le 0.01$ requires $n \ge 25{,}000{,}000$. CLT: $P(|M_n - p| \ge 0.001) \approx P(|Z| \ge 0.001\sqrt n/\sigma) \le P(|Z| \ge 0.002\sqrt n)$. For a two-sided probability 0.01 we need $\Phi(z) = 0.995$, so $z = 2.576$; then $\sqrt n = 2.576/0.002 = 1288$ and $n = 1{,}658{,}944$.
>
> (b) If $p \le 0.01$, then $p(1 - p) \le 0.01 \cdot 0.99 = 0.0099$ (the parabola increases on $[0, \tfrac12]$). Now $0.001\sqrt n/\sqrt{0.0099} \ge 2.576$ requires $n \ge 2.576^2 \cdot 0.0099/10^{-6} = 65{,}694.2$, so $n = 65{,}695$ runs.
>
> (c) If $p$ is about $0.002$, an estimate within $\pm 0.001$ could be anywhere from 0.001 to 0.003, a factor of 3. For rare events one usually wants *relative* accuracy, say $|M_n - p| < 0.1p$, and then the required $n$ grows like $1/p$: rare events are expensive to simulate.

## 10.15 Summary

This chapter turned the intuition "averages settle down" into theorems and then into sample sizes. The Markov inequality bounds a tail probability of a nonnegative variable by its mean; applied to the squared deviation it becomes the Chebyshev inequality, which bounds the probability of being $k$ standard deviations from the mean by $1/k^2$. Both are universal and therefore loose, and both are best possible for the information they use.

Convergence in probability asks that the probability of leaving any band around the limit tends to 0. It says nothing about how far the rare deviations lie, so it does not imply convergence of means; mean-square convergence is stronger. Applying Chebyshev to the sample mean, whose variance is $\sigma^2/n$, proves the weak law of large numbers: $M_n \to \mu$ in probability.

To get accurate rather than merely safe answers, the central limit theorem describes the shape of a sum: the standardized sum $Z_n = (S_n - n\mu)/(\sigma\sqrt n)$ has a CDF that converges to the standard normal CDF, whatever the distribution of the summands, as long as it is fixed and has finite variance. In practice one treats $S_n$ as normal with mean $n\mu$ and variance $n\sigma^2$, uses the 1/2 correction for integer-valued sums, and chooses between normal and Poisson approximations of the binomial by the size of $np$.

- Markov: $X \ge 0 \Rightarrow P(X \ge a) \le E[X]/a$. Chebyshev: $P(|X - \mu| \ge c) \le \sigma^2/c^2$, equivalently $P(|X - \mu| \ge k\sigma) \le 1/k^2$.
- A variable in $[a, b]$ has variance at most $(b - a)^2/4$; a Bernoulli has variance at most $1/4$.
- Convergence in probability: $P(|Y_n - a| \ge \epsilon) \to 0$ for every $\epsilon > 0$. Mean square implies probability, not conversely.
- Weak law: $E[M_n] = \mu$, $\operatorname{var}(M_n) = \sigma^2/n$, $P(|M_n - \mu| \ge \epsilon) \le \sigma^2/(n\epsilon^2) \to 0$.
- CLT: $P(Z_n \le c) \to \Phi(c)$ for every $c$; a statement about CDFs, accurate for moderate $n$, faster for symmetric summands.
- Polls at $\pm\epsilon$ with 95% confidence: Chebyshev needs $n \ge 1/(4 \cdot 0.05\,\epsilon^2)$; the CLT needs $n \approx (1.96/(2\epsilon))^2$, for example 9,604 at $\pm 1$ point and 1,068 at $\pm 3$ points.
- Binomial: use $P(S_n \le k) \approx \Phi\big((k + \tfrac12 - np)/\sqrt{np(1 - p)}\big)$; normal when $np$ is large and $p$ fixed, Poisson when $np$ is small.

Chapter 11 puts these tools to work in statistical inference, where the sample mean and its approximate normality become the basis of estimation.

## Sources

Course: MIT OpenCourseWare, 6.041SC *Probabilistic Systems Analysis and Applied Probability*, Fall 2013, taught by John Tsitsiklis: [course home page](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/). Materials used for this chapter:

- Lecture 19 slides and video transcript (Fall 2013; the Fall 2011 caption transcript of the same lecture was consulted only through search), "Limit theorems I": the penguin motivation, the Markov inequality and its proof, the Chebyshev inequality and its integral proof, the $1/k^2$ form and the quiz illustration, limits of sequences, convergence in probability and the $Y_n$ example, the mean and variance of the sample mean, the weak law and its proof, the strong law (mentioned only), the pollster's problem with Chebyshev and the 50,000 sample size, the three scalings, and the statement of the central limit theorem (Sections 10.1 to 10.10).
- Lecture 20 slides and video transcript (Fall 2013), "The central limit theorem": the statement, universality and the three uses, the CDF-not-PMF point with two discrete distributions, normal approximation, moderate $n$ and the convolution plots, the poll with the CLT ($n = 10{,}000$ and $n = 9604$), the binomial example with $n = 36$, the 1/2 correction and the PMF approximation of $P(S_n = 19)$, the De Moivre–Laplace refinement, the Poisson puzzle and the two regimes (Sections 10.10 to 10.13).
- Problem Set 9 and solutions: problem 1 (convergence of averages, maxima and products of uniforms) is adapted as Exercise 7 with a new distribution; problem 2 (tightness of Chebyshev) is Theorem 10.3 and the basis of Exercise 3; problem G1 (one-sided Chebyshev) is Exercise 4.
- Recitation 20 problems and solutions: the light-bulb estimation problem (Worked example 10.5, new numbers), the sequences $X_n$ and $Y_n$ and the mean-square questions (Sections 10.5 and 10.6), and the uniform sequences $X_i$, $X_i/i$, $X_i^i$ (Section 10.5).
- Recitation 21 problems and solutions: the Markov, Chebyshev and CLT comparison for ten uniforms (Section 10.4 and Exercise 12), the gadget-production problem (Exercise 13, new numbers, and the first-passage identity of Section 10.11), and the Poisson derivation of Stirling's formula (Exercise 15).
- Tutorial 10 problems and solutions: the estimation of mean height with a conservative standard deviation (Theorem 10.4 and Exercise 6, new numbers).
- Recitation videos "Probability Bounds", "Convergence in Probability and in the Mean" (Parts 1 and 2), "Convergence in Probability Example" and "Using the Central Limit Theorem" (Sections 10.3 to 10.6 and 10.11).

All worked examples and exercises use new numbers unless stated otherwise; the numbers of the lectures' own examples (the 1% poll and the $n = 36$ binomial) are reproduced as the course's examples. The course textbook is D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, 2nd edition, Athena Scientific, Chapter 5; it was not consulted beyond the passages reproduced in the course handouts. Supplementary, author-added material: the indicator proof of the Markov inequality and its equality case, the Irwin–Hall exact value in Worked example 10.3, the maximum/minimum examples of Worked example 10.4, the combination rule for limits in probability, the strong-law explanation, the remarks on infinite means, the Berry–Esseen remark, the moment-generating-function sketch of Section 10.10, the specific pair of distributions used for the CDF-versus-PMF figure, the rounding-error example (Worked example 10.7), the normal-versus-Poisson comparison table, and Exercises 5, 8, 9, 10, 16 and 17.
