## 17.1 When prices jump

On an ordinary trading day a large stock moves by a fraction of a percent, in many small steps. Then an earnings announcement arrives before the open, and the first trade of the day prints 12% below the previous close. Nothing traded in between. The price did not slide through every intermediate value: it *jumped*.

Brownian motion, the workhorse of Chapters 12 and 13, cannot produce this. Its fourth defining property is that paths are continuous, and Chapter 13 used that property again and again: a continuous path cannot cross a barrier without touching it, which is what made the reflection principle work. A model built on Brownian motion alone therefore assigns essentially zero probability to an overnight gap of many standard deviations, and it underestimates how often large moves occur. The course makes the empirical point in a different form. Discussing the Poisson jump diffusion of the Lecture 17 notes during Lecture 19, the lecturer reports that when the model was fitted to stock returns, the jumps were needed mostly to capture distributions with heavier tails than the normal.

We would like to keep what is good about Brownian motion, namely that the future change of the process is independent of its past and that the rules do not change over time, while dropping the two features that fail: normal increments and continuous paths. Problem Set 5 of the course introduces exactly this generalization, the **Lévy process**. The course states it briefly: Lévy processes extend Brownian motion as continuous-time models of random walks.

There is a second, practical problem. Even for Brownian motion, almost nothing we want to know about a portfolio, an option or a risk limit has a closed-form answer. The universal fallback is simulation: generate many possible paths on a computer and average over them. Lecture 19 (Part 2) of the course shows how to simulate Brownian motion, geometric Brownian motion and average log returns, and Problem Set 5 asks for simulated paths of both Brownian and Poisson processes. Simulation is only trustworthy if we understand exactly which mathematical object the computer is producing, so the two halves of this chapter belong together: the definition tells us what the increments must be, and the simulation builds paths out of exactly those increments.

Here is the route. Section 17.2 defines Lévy processes and derives their most important consequence, that means and variances grow linearly in time. Section 17.3 proves that Brownian motion with drift is a Lévy process (Problem Set 5, Problem 1(a)). Sections 17.4 and 17.5 introduce the Poisson process, the basic model of random events, and prove that it is a Lévy process too (Problem 2(a)), even though its paths jump. Section 17.6 combines the two into compound Poisson processes and jump diffusions. Sections 17.7 to 17.9 simulate paths: Brownian motion, geometric Brownian motion and the average log return (Lecture 19, Part 2), then Poisson paths (Problem 2(b)). Section 17.10 looks beyond the course at stable processes, and Section 17.11 lists what the models assume.

## 17.2 Lévy processes: the definition

### What we keep and what we drop

Recall Definition 12.1. A Brownian motion $B$ with diffusion coefficient $\sigma^2$ has four properties: it starts at 0; an increment over an interval of length $\Delta t$ is $N(0, \sigma^2\Delta t)$; increments over non-overlapping intervals are independent; and paths are continuous.

Look at the second property. It says two different things at once. First, the distribution of an increment depends only on the *length* of the interval, not its location (stationarity). Second, that distribution is *normal*. A Lévy process keeps the first and drops the second. The fourth property, continuity of paths, is replaced by a much weaker condition, *continuity in probability*, that allows jumps at random times but not at fixed, predictable times.

A useful picture is a random walk in continuous time. In discrete time a random walk is $S_n = X_1 + \cdots + X_n$ with independent, identically distributed steps $X_i$ (Chapter 5). The steps can have any distribution: coin flips, normal shocks, rare large losses. A Lévy process is the continuous-time version, in which the "steps" over any two time intervals of equal length have the same distribution, whatever that distribution is. The analogy breaks down in one place: in discrete time any step distribution is allowed, but in continuous time the distribution of $L(1)$ cannot be arbitrary, because $L(1)$ must be the sum of $n$ independent, identically distributed pieces $L(k/n) - L((k-1)/n)$ for *every* $n$. A random variable with a uniform or a two-point distribution, for instance, cannot be split like that. We return to this restriction below.

### The definition

> **Definition 17.1 (Lévy process; Problem Set 5)**
>
> A stochastic process $\{L(t)\}$ is a **Lévy process** if it has the following four properties.
>
> 1. (Start) $L(0) = 0$.
>
> 2. (Stationary increments) For all times $s \le t$, the increment $L(t) - L(s)$ has the same distribution as $L(t - s)$.
>
> 3. (Independent increments) If $(s, t)$ and $(u, v)$ are disjoint intervals, then $L(t) - L(s)$ and $L(v) - L(u)$ are independent. More generally, increments over any finite collection of disjoint intervals are mutually independent.
>
> 4. (Continuity in probability) For every $\epsilon > 0$ and every time $t$, $\lim_{s \to t} P\big(|L(t) - L(s)| > \epsilon\big) = 0$.

The problem set writes the process as $\{L(t), -\infty < t < +\infty\}$, indexed by the whole time line. Almost every textbook, and every financial application in this course, uses $t \ge 0$ only, and from now on so do we. Nothing is lost: given a Lévy process on $t \ge 0$ and an independent copy $L'$ of it, setting $L(t) = -L'(-t)$ for $t < 0$ produces a process on the whole line with the same four properties. The course spells the name "Levy"; it honours the French mathematician Paul Lévy.

Let us read the four clauses one at a time.

*Clause 1* fixes the origin. A price model is then written as "starting value plus a Lévy process", exactly as $X(t) = X(0) + W(t)$ in earlier chapters.

*Clause 2 says that the clock does not matter.* The change from 10:00 to 10:05 has the same distribution as the change from 14:00 to 14:05, and as the change from time 0 to time 5 minutes. Notice what clause 2 does *not* say: it does not say the increments are normal, symmetric, or even have finite variance.

*Clause 3 says that the process has no memory of its increments.* Knowing how far the process moved last week tells you nothing about how far it will move next week. "Disjoint" allows intervals to share an endpoint; what matters is that they do not overlap. (Increments over $[0, 2]$ and $[1, 3]$ share the piece over $[1, 2]$ and are typically dependent.) The course states independence for two intervals; we use the standard version for any finite number of disjoint intervals, which is what all proofs below need and what the problem set's Poisson definition states explicitly.

*Clause 4 is the subtle one.* It says that over a very short interval, a large change is very unlikely. Read it as: fix any threshold $\epsilon$; as $s$ approaches $t$, the probability that the process moves by more than $\epsilon$ between $s$ and $t$ shrinks to zero. This is much weaker than continuity of paths. A Poisson process (Section 17.4) has paths that jump by 1, so its paths are not continuous; yet at any *fixed* time $t$ the probability that a jump happens exactly at $t$ is zero, and the probability of a jump within a tiny window around $t$ is tiny. Clause 4 permits that. What clause 4 forbids is a jump at a known time. The process $D(t) = 0$ for $t < 1$ and $D(t) = 1$ for $t \ge 1$ is deterministic, has independent increments (constants are independent of everything) and starts at 0, but for every $s < 1$, $P(|D(1) - D(s)| > \tfrac12) = 1$, so it is not continuous in probability at $t = 1$. A scheduled dividend payment that drops a stock price by a known amount on a known date is of this type, and it is not a Lévy process; Lévy jumps arrive by surprise.

> **Warning: continuity in probability is not continuity of paths**
>
> Brownian motion is continuous in both senses. A Poisson process is continuous in probability but every path has jumps. When a result from Chapter 13 depends on the path passing through every intermediate level (hitting times, the reflection principle, the barrier formulas), it is generally false for Lévy processes with jumps.

### The first consequence: means and variances grow linearly in time

For Brownian motion with drift, $E[W(t)] = \mu t$ and $\mathrm{Var}[W(t)] = \sigma^2 t$. The next theorem shows that this linear growth is not special to the normal distribution: it follows from clauses 1 to 4 alone, whenever second moments exist.

> **Theorem 17.1 (linear growth of mean and variance)**
>
> Let $L$ be a Lévy process with $E[L(t)^2] < \infty$ for every $t \ge 0$. Write $m = E[L(1)]$ and $v = \mathrm{Var}[L(1)]$. Then for every $t \ge 0$,
>
> $E[L(t)] = m\,t \qquad\text{and}\qquad \mathrm{Var}[L(t)] = v\,t$.

**Proof.** Define two functions of time, $f(t) = E[L(t)]$ and $g(t) = \mathrm{Var}[L(t)]$. Both are finite by hypothesis.

*Step 1: both functions are additive.* For $s, t \ge 0$ write $L(s + t) = L(s) + [L(s + t) - L(s)]$. By clause 2, the bracket has the same distribution as $L(t)$, so it has mean $f(t)$ and variance $g(t)$. By clause 3 (with the disjoint intervals $(0, s)$ and $(s, s + t)$, and $L(s) = L(s) - L(0)$ by clause 1), the two pieces are independent. Expectations add for any sum, and variances add for a sum of independent terms, so

$$
f(s + t) = f(s) + f(t), \qquad g(s + t) = g(s) + g(t).
$$

Setting $s = t = 0$ gives $f(0) = 2f(0)$, so $f(0) = 0$, and likewise $g(0) = 0$ (which also follows from $L(0) = 0$).

*Step 2: additivity gives linearity at rational times.* Applying additivity $n - 1$ times, $f(nt) = n f(t)$ for every positive integer $n$. Put $t = 1/n$: $f(1) = n f(1/n)$, so $f(1/n) = m/n$. Then for a positive rational $q = k/n$, $f(q) = f(k \cdot \tfrac1n) = k f(\tfrac1n) = (k/n)m = qm$. The same argument gives $g(q) = qv$.

*Step 3: the variance at irrational times.* Variances are never negative, so for $s < t$, $g(t) = g(s) + g(t - s) \ge g(s)$: the function $g$ is non-decreasing. Given any $t > 0$, choose rational numbers $q_1 < t < q_2$. Then $q_1 v = g(q_1) \le g(t) \le g(q_2) = q_2 v$. Letting $q_1$ and $q_2$ approach $t$ squeezes $g(t)$ to $vt$.

*Step 4: the mean at irrational times.* The mean need not be monotone (a negative drift makes it decrease), so we use clause 4 instead. First we show $f(h) \to 0$ as $h \to 0^{+}$. Suppose not. Then there are $\epsilon > 0$ and times $h_k \to 0$ with $|f(h_k)| \ge \epsilon$. By Chebyshev's inequality (Chapter 4) and Step 3,

$$
P\Big(|L(h_k) - f(h_k)| \ge \tfrac{\epsilon}{2}\Big) \le \frac{\mathrm{Var}[L(h_k)]}{(\epsilon/2)^2} = \frac{4 v h_k}{\epsilon^2} \longrightarrow 0 .
$$

Outside that event, $|L(h_k)| \ge |f(h_k)| - \tfrac{\epsilon}{2} \ge \tfrac{\epsilon}{2}$ by the triangle inequality. So $P(|L(h_k)| \ge \epsilon/2) \to 1$, and in particular $P(|L(h_k) - L(0)| > \epsilon/4) \to 1$. That contradicts clause 4 at $t = 0$. Hence $f(h) \to 0$ as $h \to 0^{+}$.

Now take any $t > 0$ and rationals $q_j \to t$ from above. By additivity $f(q_j) = f(t) + f(q_j - t)$, and $q_j - t \to 0^{+}$, so $f(q_j) \to f(t)$. But $f(q_j) = q_j m \to tm$. So $f(t) = mt$. ∎

Three remarks.

*Why the theorem matters.* It says that over a horizon of length $t$, the mean of a Lévy increment is $t$ times the one-period mean and its standard deviation is $\sqrt{t}$ times the one-period standard deviation. That is the "square-root-of-time rule" that risk managers use to scale daily volatility to annual volatility. Theorem 17.1 shows that the rule needs independence and stationarity of increments, not normality.

*Covariances follow.* For $s \le t$, $L(t) = L(s) + [L(t) - L(s)]$ with independent pieces, so $\mathrm{Cov}[L(s), L(t)] = \mathrm{Var}[L(s)] = v s$. In general $\mathrm{Cov}[L(s), L(t)] = v\min(s, t)$, the same formula as for Brownian motion (Exercise 9).

*The hypothesis is real.* Section 17.10 meets a Lévy process, the Cauchy process, whose increments have no mean and no variance. For it, Theorem 17.1 says nothing, and the square-root-of-time rule is simply false.

Sanity check with numbers: for the Poisson process with $\lambda = 24$ of Section 17.4, $m = v = 24$, so over a quarter ($t = 0.25$) the mean count is 6 and the variance 6; over a month, mean and variance 2. Both are proportional to elapsed time, as the theorem says.

### The characteristic exponent and infinite divisibility (supplementary)

This subsection goes beyond the course; it explains why the distribution of $L(1)$ cannot be arbitrary and gives the standard classification. Chapter 4 introduced the moment-generating function $M_X(u) = E[e^{uX}]$ and the characteristic function $E[e^{iuX}]$, which always exists. Write $\phi_t(u) = E[e^{iuL(t)}]$. Exactly as in Step 1, independence and stationarity give

$$
\phi_{s + t}(u) = E\big[e^{iuL(s)}\,e^{iu[L(s + t) - L(s)]}\big] = E\big[e^{iuL(s)}\big]\,E\big[e^{iu[L(s + t) - L(s)]}\big] = \phi_s(u)\,\phi_t(u),
$$

where the middle step uses that the expectation of a product of independent random variables is the product of expectations. A function of $t$ that turns sums into products, is continuous in $t$ (which follows from clause 4) and never equals zero (a standard fact for characteristic functions of Lévy processes, which we quote), must be an exponential. So there is a function $\psi$, the **characteristic exponent**, with

$$
E\big[e^{iuL(t)}\big] = e^{t\,\psi(u)} \qquad\text{for all } t \ge 0 .
$$

Two examples, both derived later in the chapter: Brownian motion with drift has $\psi(u) = i\mu u - \tfrac12\sigma^2u^2$, and the Poisson process has $\psi(u) = \lambda(e^{iu} - 1)$.

Because $L(1) = \sum_{k=1}^{n}[L(k/n) - L((k-1)/n)]$ is a sum of $n$ independent, identically distributed pieces for every $n$, its distribution is called **infinitely divisible**. Normal, Poisson, gamma and Cauchy distributions are infinitely divisible; uniform and binomial distributions are not. The **Lévy–Khintchine formula** describes every possible $\psi$: it is the sum of a drift term, a Brownian term $-\tfrac12\sigma^2u^2$, and a jump term built from a measure $\nu$ (the *Lévy measure*) that says how often jumps of each size occur. The companion **Lévy–Itô decomposition** says the same thing about paths: every Lévy process is a drift, plus an independent Brownian motion, plus a process made of jumps. The course's examples are the two pure building blocks, Brownian motion (no jumps) and the Poisson process (jumps only), and their combination in Section 17.6. Full statements and proofs are in Sato (1999) and Cont and Tankov (2004), listed in the Sources.

## 17.3 Brownian motion with drift is a Lévy process

Problem Set 5 begins with the first example. Let $B$ be a standard Brownian motion and

$$
W(t) = \mu t + \sigma B(t), \qquad t \ge 0,
$$

with drift $\mu$ (any real number) and volatility $\sigma > 0$. This is Definition 12.3; the course writes $W$ for this process in Lecture 19, Part 2 and in Problem Set 5, and we follow it. From Section 12.7, the increment over $[s, t]$ is

$$
W(t) - W(s) = \mu(t - s) + \sigma[B(t) - B(s)] \sim N\big(\mu(t - s),\ \sigma^2(t - s)\big).
$$

> **Theorem 17.2 (Problem Set 5, Problem 1(a))**
>
> Brownian motion with drift $\mu$ and volatility $\sigma > 0$ is a Lévy process.

**Proof.** We check the four clauses of Definition 17.1.

*Clause 1.* $W(0) = \mu \cdot 0 + \sigma B(0) = 0$, because $B(0) = 0$.

*Clause 2.* For $s \le t$ the increment $W(t) - W(s)$ is $N(\mu(t - s), \sigma^2(t - s))$, as displayed above. On the other hand $W(t - s) = W(t - s) - W(0)$ is the increment over $[0, t - s]$, so by the same formula it is also $N(\mu(t - s), \sigma^2(t - s))$. Two normal distributions with the same mean and variance are the same distribution, so clause 2 holds. (When $s = t$ both sides are the constant 0.)

*Clause 3.* Let $(s_1, t_1), \ldots, (s_n, t_n)$ be disjoint intervals. Each increment $W(t_k) - W(s_k) = \mu(t_k - s_k) + \sigma[B(t_k) - B(s_k)]$ is a function of the Brownian increment $B(t_k) - B(s_k)$ alone: a constant plus $\sigma$ times it. The Brownian increments over disjoint intervals are mutually independent (Definition 12.1, property 3), and functions of independent random variables, each depending on a different one, are independent. So the $W$ increments are mutually independent.

*Clause 4.* Fix $\epsilon > 0$ and $t$, and let $h = |t - s|$. The increment $D = W(t) - W(s)$ (or its negative, if $s > t$) is normal with mean $\pm\mu h$ and variance $\sigma^2 h$, so its second moment is $E[D^2] = \mathrm{Var}[D] + (E[D])^2 = \sigma^2h + \mu^2h^2$. Markov's inequality applied to $D^2$ gives

$$
P(|D| > \epsilon) = P(D^2 > \epsilon^2) \le \frac{E[D^2]}{\epsilon^2} = \frac{\sigma^2h + \mu^2h^2}{\epsilon^2}.
$$

As $s \to t$, $h \to 0$, and the right side tends to 0. So $\lim_{s \to t}P(|W(t) - W(s)| > \epsilon) = 0$. ∎

The proof of clause 4 did not need the paths to be continuous, but of course they are: Brownian motion with drift is the one Lévy process with continuous paths and (for $\sigma > 0$) a non-degenerate distribution. A deep theorem says the converse: any Lévy process with continuous paths is of the form $\mu t + \sigma B(t)$. So once you insist on continuous paths, normality comes for free; the only way to get other distributions is to allow jumps.

> **Worked example 17.1: how fast does the probability of a large move vanish?**
>
> Take the course's parameters $\mu = 0.30$ and $\sigma = 0.40$ (per year) and a threshold of $\epsilon = 0.05$, a move of 5 percentage points in the log price.
>
> *One trading day*, $h = 1/252 = 0.003968$ years. The increment has mean $\mu h = 0.30/252 = 0.001190$ and standard deviation $\sigma\sqrt{h} = 0.40/\sqrt{252} = 0.025198$. Standardizing the two boundaries $\pm 0.05$: $(0.05 - 0.001190)/0.025198 = 1.9371$ and $(-0.05 - 0.001190)/0.025198 = -2.0316$. So
>
> $P(|D| > 0.05) = [1 - \Phi(1.9371)] + \Phi(-2.0316) = 0.0475$.
>
> The Markov bound from the proof is $(\sigma^2h + \mu^2h^2)/\epsilon^2 = (0.000635 + 0.0000014)/0.0025 = 0.2545$: true, but crude, as Markov bounds usually are.
>
> *One minute* of a 6.5-hour trading day, $h = 1/(252 \times 390) = 1.0175 \times 10^{-5}$ years. Now $\sigma\sqrt{h} = 0.001276$, and the threshold 0.05 is about 39 standard deviations away. The exact probability is zero to every printed digit; the Markov bound is $0.16 \times 1.0175 \times 10^{-5}/0.0025 = 0.00065$.
>
> Both numbers go to zero as $h$ shrinks, which is what clause 4 requires. Under this model a 5% move in one minute is, for all practical purposes, impossible. Real markets produce such moves on news; this is the gap that jump processes fill.

## 17.4 The Poisson process

### Counting surprises

Many things in finance arrive one at a time, at unpredictable moments: defaults in a loan portfolio, large insurance claims, trades in an illiquid bond, news shocks that make a stock gap. The natural question is "how many by time $t$?", and the natural model is a counting process $N(t)$ that starts at 0 and steps up by 1 each time an event occurs. The simplest such model, and the one Problem Set 5 defines, is the Poisson process.

### The Poisson distribution

A random variable $K$ has the **Poisson distribution** with parameter (mean) $\theta > 0$, written $K \sim \mathrm{Poisson}(\theta)$, if it takes values $0, 1, 2, \ldots$ with

$$
P(K = k) = e^{-\theta}\,\frac{\theta^k}{k!}, \qquad k = 0, 1, 2, \ldots
$$

These probabilities add to 1 because $\sum_{k \ge 0}\theta^k/k! = e^{\theta}$, the power series of the exponential. Its moment-generating function (Chapter 4) is

$$
M_K(u) = E\big[e^{uK}\big] = \sum_{k=0}^{\infty} e^{uk}\,e^{-\theta}\frac{\theta^k}{k!} = e^{-\theta}\sum_{k=0}^{\infty}\frac{(\theta e^{u})^k}{k!} = e^{-\theta}e^{\theta e^{u}} = \exp\big(\theta(e^{u} - 1)\big).
$$

Differentiating, $M_K'(u) = \theta e^{u}M_K(u)$ and $M_K''(u) = (\theta e^{u} + \theta^2e^{2u})M_K(u)$. At $u = 0$, where $M_K(0) = 1$: $E[K] = \theta$ and $E[K^2] = \theta + \theta^2$, so

$$
E[K] = \theta, \qquad \mathrm{Var}[K] = E[K^2] - (E[K])^2 = \theta .
$$

Mean equal to variance is the signature of the Poisson distribution. One more fact is essential. If $K_1 \sim \mathrm{Poisson}(\theta_1)$ and $K_2 \sim \mathrm{Poisson}(\theta_2)$ are independent, then the MGF of the sum is the product of the MGFs:

$$
M_{K_1 + K_2}(u) = \exp\big(\theta_1(e^u - 1)\big)\exp\big(\theta_2(e^u - 1)\big) = \exp\big((\theta_1 + \theta_2)(e^u - 1)\big),
$$

which is the MGF of $\mathrm{Poisson}(\theta_1 + \theta_2)$. Since an MGF that is finite near 0 determines the distribution (Chapter 4), $K_1 + K_2 \sim \mathrm{Poisson}(\theta_1 + \theta_2)$. Independent Poisson counts add to a Poisson count.

### The definition

> **Definition 17.2 (Poisson process; Problem Set 5)**
>
> A stochastic process $\{N(t), t \ge 0\}$ is a **Poisson process with intensity (jump rate) $\lambda > 0$** if $N(0) = 0$ and
>
> 1. for any times $0 = t_0 < t_1 < \cdots < t_n$, the increments $N(t_k) - N(t_{k-1})$, $1 \le k \le n$, are independent;
>
> 2. for all $0 \le s < t$, the increment $N(t) - N(s)$ has the Poisson distribution with mean $\lambda(t - s)$.

The problem set states the two numbered conditions; the starting value $N(0) = 0$ is the usual convention for a counting process ("nothing has been counted yet") and is needed for clause 1 of Definition 17.1, so we include it. The parameter $\lambda$ is a rate: if time is measured in years, $\lambda = 24$ means 24 events per year on average, since $E[N(1)] = \lambda$. Problem Set 5 uses exactly this rate. One standard fact we use without proof: a Poisson process can be constructed so that its paths are non-decreasing, right-continuous step functions that increase by jumps of exactly 1. (Two events never happen at the same instant, by Theorem 17.3 below.) The events are the jump times.

> **Worked example 17.2: counting with rate 24 per year**
>
> Let $\lambda = 24$ per year, about two events per month. Over one quarter, $t = 0.25$, the count $N(0.25)$ is Poisson with mean $\theta = 24 \times 0.25 = 6$.
>
> *No events in the quarter:* $P(N(0.25) = 0) = e^{-6} = 0.002479$, about 1 chance in 400.
>
> *Exactly the mean:* $P(N(0.25) = 6) = e^{-6}\,6^6/6! = e^{-6} \times 46656/720 = 64.8\,e^{-6} = 0.1606$. Even the single most likely value has only a 16% chance: the count is genuinely random.
>
> *A quiet quarter, three or fewer events:* $P(N(0.25) \le 3) = e^{-6}(1 + 6 + 6^2/2 + 6^3/6) = e^{-6}(1 + 6 + 18 + 36) = 61\,e^{-6} = 0.1512$.
>
> *Spread:* the standard deviation of the quarterly count is $\sqrt{6} = 2.449$. Over the full year, $N(1)$ has mean 24 and standard deviation $\sqrt{24} = 4.899$, and $P(N(1) = 24) = e^{-24}24^{24}/24! = 0.0812$.
>
> *Sanity check against Theorem 17.1:* mean and variance of $N(t)$ are both $24t$, linear in $t$.

### Where the Poisson distribution comes from: the law of rare events

Why should event counts be Poisson? Divide the interval $[0, t]$ into $n$ short slices of length $t/n$. Suppose that in each slice at most one event can happen, it happens with probability $p = \lambda t/n$, and different slices are independent. Then the number of events $K_n$ is binomial with $n$ trials and success probability $p$:

$$
P(K_n = k) = \binom{n}{k}p^k(1 - p)^{n - k}.
$$

Hold $k$ fixed and let $n \to \infty$. Substitute $p = \lambda t/n$ and regroup the factors:

$$
P(K_n = k) = \underbrace{\frac{n(n - 1)\cdots(n - k + 1)}{n^k}}_{(\mathrm{i})}\cdot\frac{(\lambda t)^k}{k!}\cdot\underbrace{\Big(1 - \frac{\lambda t}{n}\Big)^{n}}_{(\mathrm{ii})}\cdot\underbrace{\Big(1 - \frac{\lambda t}{n}\Big)^{-k}}_{(\mathrm{iii})}.
$$

To check the regrouping: $\binom{n}{k} = n(n - 1)\cdots(n - k + 1)/k!$, and $p^k = (\lambda t)^k/n^k$; the $n^k$ is moved under factor (i), and $(1 - p)^{n - k}$ is split into (ii) times (iii). Now take limits. Factor (i) is a product of $k$ terms $1, (1 - 1/n), \ldots, (1 - (k - 1)/n)$, each tending to 1, and $k$ is fixed, so (i) $\to 1$. Factor (ii) tends to $e^{-\lambda t}$, by the limit $(1 - x/n)^n \to e^{-x}$ (Chapter 1's continuous compounding limit, with a minus sign). Factor (iii) is a fixed power of a number tending to 1, so it tends to 1. Therefore

$$
\lim_{n \to \infty}P(K_n = k) = e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
$$

Many independent opportunities, each with a small chance, produce a Poisson count. This is called the *law of rare events*, and it is why the Poisson model fits defaults, claims and news shocks reasonably well when events are not strongly clustered.

> **Worked example 17.3: daily slices versus the Poisson limit**
>
> With $\lambda = 24$ and $t = 1$ year, slice the year into $n = 252$ trading days, so $p = 24/252 = 2/21 = 0.0952$. The binomial and Poisson models give
>
> $P(K_{252} = 24) = 0.0853$ versus $P(N(1) = 24) = 0.0812$, and $P(K_{252} \ge 30) = 0.1207$ versus $P(N(1) \ge 30) = 0.1321$.
>
> Both have mean 24, but the binomial variance is $np(1 - p) = 24 \times 19/21 = 21.71$ instead of 24. The binomial is too concentrated, because forbidding two events on the same day removes some variability. With $p$ near 0.1 the slices are not yet "rare"; the approximation improves as $n$ grows. Section 17.9 meets the same issue in simulation.

### Waiting times between events

The count over intervals and the waiting times between events are two descriptions of the same process. Let $S_1 < S_2 < \cdots$ be the event times and $T_1 = S_1$, $T_k = S_k - S_{k-1}$ the gaps (*interarrival times*). The first event happens after time $t$ exactly when there are no events in $[0, t]$:

$$
P(T_1 > t) = P(N(t) = 0) = e^{-\lambda t}, \qquad t \ge 0.
$$

That is the **exponential distribution** with rate $\lambda$: cumulative distribution function $1 - e^{-\lambda t}$, density $\lambda e^{-\lambda t}$, mean $1/\lambda$ and variance $1/\lambda^2$ (Exercise 7). With $\lambda = 24$ per year the mean waiting time is $1/24$ year, which is $252/24 = 10.5$ trading days.

> **Theorem 17.3 (exponential gaps)**
>
> For a Poisson process with rate $\lambda$, the interarrival times $T_1, T_2, \ldots$ are independent, and each has the exponential distribution with rate $\lambda$. Consequently the probability that two events occur at the same instant is zero.

**Proof for the first two gaps.** We showed $T_1$ is exponential. Now fix $s > 0$, $t > 0$ and a small $\delta$ with $0 < \delta < t$, and look at the event $A_\delta = \{s < T_1 \le s + \delta,\ T_2 > t\}$. We trap it between two events described by counts on disjoint intervals.

*Inner event.* If $N(s) = 0$, there is exactly one event in $(s, s + \delta]$, and no event in $(s + \delta, s + \delta + t]$, then $S_1 \in (s, s + \delta]$ and $S_2 > s + \delta + t \ge S_1 + t$, so $T_2 > t$. This event is contained in $A_\delta$.

*Outer event.* If $A_\delta$ occurs, then $N(s) = 0$; and since $S_2 = S_1 + T_2 > s + t$, there are no events in $(S_1, s + t]$, so exactly one event in $(s, s + \delta]$ and none in $(s + \delta, s + t]$. So $A_\delta$ is contained in $\{N(s) = 0,\ N(s + \delta) - N(s) = 1,\ N(s + t) - N(s + \delta) = 0\}$.

The counts in each event are increments over disjoint intervals, which are independent Poisson variables, so their probabilities multiply:

$$
e^{-\lambda s}\cdot\lambda\delta e^{-\lambda\delta}\cdot e^{-\lambda t} \;\le\; P(A_\delta) \;\le\; e^{-\lambda s}\cdot\lambda\delta e^{-\lambda\delta}\cdot e^{-\lambda(t - \delta)} .
$$

Divide by $P(s < T_1 \le s + \delta) = e^{-\lambda s}(1 - e^{-\lambda\delta})$. The ratio $\lambda\delta e^{-\lambda\delta}/(1 - e^{-\lambda\delta})$ tends to 1 as $\delta \to 0$ (expand $1 - e^{-\lambda\delta} = \lambda\delta - \tfrac12\lambda^2\delta^2 + \cdots$). Hence

$$
\lim_{\delta \to 0}P\big(T_2 > t \,\big|\, s < T_1 \le s + \delta\big) = e^{-\lambda t},
$$

whatever the value of $s$. The conditional law of $T_2$ given that $T_1$ is near $s$ is exponential with rate $\lambda$ and does not depend on $s$: $T_2$ is exponential and independent of $T_1$. The same trapping argument, with more intervals, handles any finite number of gaps. Since each gap is a continuous random variable, $P(T_k = 0) = 0$, so no two events coincide. ∎

The exponential distribution is **memoryless**: $P(T > a + b \mid T > a) = e^{-\lambda(a + b)}/e^{-\lambda a} = e^{-\lambda b} = P(T > b)$. Having waited $a$ days without an event does not make an event "due". This is the waiting-time form of independent increments, and it is the property most often violated in practice (defaults cluster in recessions; after one earthquake, aftershocks are likely).

The time of the $n$-th event, $S_n = T_1 + \cdots + T_n$, satisfies $S_n > t$ exactly when fewer than $n$ events have occurred by $t$:

$$
P(S_n > t) = P(N(t) \le n - 1) = \sum_{k=0}^{n-1}e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
$$

Differentiating in $t$, term $k$ gives $-\lambda e^{-\lambda t}(\lambda t)^k/k! + \lambda e^{-\lambda t}(\lambda t)^{k-1}/(k - 1)!$ (the second part absent for $k = 0$). The sum telescopes, leaving only $-\lambda e^{-\lambda t}(\lambda t)^{n-1}/(n - 1)!$, so $S_n$ has density $\lambda e^{-\lambda t}(\lambda t)^{n-1}/(n - 1)!$ for $t > 0$: the *gamma distribution* with shape $n$ and rate $\lambda$, with mean $E[S_n] = n/\lambda$ since it is a sum of $n$ gaps of mean $1/\lambda$.

### Given the count, the times are uniform

A last property gives a second way to simulate a Poisson path.

> **Theorem 17.4 (conditional uniformity)**
>
> Let $0 < s < T$. Given $N(T) = n$, the count $N(s)$ has the binomial distribution with $n$ trials and success probability $s/T$. More strongly, given $N(T) = n$, the $n$ event times in $[0, T]$ are distributed like $n$ independent uniform points on $[0, T]$ arranged in increasing order.

**Proof of the binomial statement.** For $0 \le k \le n$, the event $\{N(s) = k, N(T) = n\}$ equals $\{N(s) = k,\ N(T) - N(s) = n - k\}$, an intersection of events about independent increments. So

$$
\begin{aligned}
P(N(s) = k \mid N(T) = n) &= \frac{P(N(s) = k)\,P(N(T) - N(s) = n - k)}{P(N(T) = n)}\\
&= \frac{e^{-\lambda s}\dfrac{(\lambda s)^k}{k!}\cdot e^{-\lambda(T - s)}\dfrac{(\lambda(T - s))^{n - k}}{(n - k)!}}{e^{-\lambda T}\dfrac{(\lambda T)^n}{n!}}\\
&= \frac{n!}{k!\,(n - k)!}\cdot\frac{s^k(T - s)^{n - k}}{T^n} = \binom{n}{k}\Big(\frac{s}{T}\Big)^k\Big(1 - \frac{s}{T}\Big)^{n - k}.
\end{aligned}
$$

In the second line the exponentials combine to $e^{-\lambda s - \lambda(T - s) + \lambda T} = 1$, and the powers of $\lambda$ cancel because $k + (n - k) = n$. That is the binomial probability: each of the $n$ events independently falls in $[0, s]$ with probability $s/T$, exactly as if it were a uniform point. For the full set of times, use Theorem 17.3 (the gaps $T_1, \ldots, T_n$ are independent exponentials, so $(S_1, \ldots, S_n)$ has joint density $\lambda^ne^{-\lambda s_n}$ on $0 < s_1 < \cdots < s_n$) together with the fact that $\{N(T) = n\}$ means $S_n \le T < S_{n+1}$, which has probability $e^{-\lambda(T - s_n)}$ given $S_n = s_n$. Hence the density of $(S_1, \ldots, S_n)$ jointly with $N(T) = n$ is $\lambda^ne^{-\lambda s_n}e^{-\lambda(T - s_n)} = \lambda^ne^{-\lambda T}$ on $0 < s_1 < \cdots < s_n < T$, a constant. Dividing by $P(N(T) = n) = e^{-\lambda T}(\lambda T)^n/n!$ gives the conditional density $n!/T^n$: the density of the order statistics of $n$ independent uniform points on $[0, T]$ (each of the $n!$ orderings of the points is equally likely and gives the same sorted list, $n! \times T^{-n}$). ∎

Notice that $\lambda$ has disappeared from the conditional law. Once you know how many events there were, the rate tells you nothing more about *where* they were.

## 17.5 The Poisson process is a Lévy process

> **Theorem 17.5 (Problem Set 5, Problem 2(a))**
>
> A Poisson process with intensity $\lambda$ is a Lévy process.

**Proof.** We check Definition 17.1.

*Clause 1.* $N(0) = 0$ by definition.

*Clause 2.* For $s < t$, $N(t) - N(s) \sim \mathrm{Poisson}(\lambda(t - s))$ by Definition 17.2. Also $N(t - s) = N(t - s) - N(0)$ is the increment over $[0, t - s]$, so it is $\mathrm{Poisson}(\lambda(t - s))$ as well. The two distributions agree. (For $s = t$ both are 0.)

*Clause 3.* Let $(s_1, t_1), \ldots, (s_n, t_n)$ be disjoint intervals, listed so that $s_1 < t_1 \le s_2 < t_2 \le \cdots \le s_n < t_n$. Form the time grid $0 \le s_1 < t_1 \le s_2 < \cdots < t_n$, deleting repeated points (and the point 0 if $s_1 = 0$). Definition 17.2 says the increments over consecutive grid intervals are independent. Each increment $N(t_k) - N(s_k)$ is one of those consecutive increments, and the remaining ones (over the gaps $(t_k, s_{k+1})$) are simply not used. A sub-collection of independent random variables is independent, so the increments over the given intervals are independent.

*Clause 4.* Fix $\epsilon > 0$ and $t$, and let $h = |t - s|$. Because $N$ is integer-valued and non-decreasing, $|N(t) - N(s)|$ is a non-negative integer with a $\mathrm{Poisson}(\lambda h)$ distribution, and a non-negative integer that exceeds $\epsilon > 0$ is at least 1. So

$$
P\big(|N(t) - N(s)| > \epsilon\big) \le P\big(|N(t) - N(s)| \ge 1\big) = 1 - e^{-\lambda h} \le \lambda h ,
$$

using $1 - e^{-x} \le x$ for $x \ge 0$ (the tangent line of the convex function $e^{-x}$ at 0 lies below it). As $s \to t$, $h \to 0$ and the bound tends to 0. ∎

The bound $1 - e^{-\lambda h}$ is the probability of *at least one jump* in a window of length $h$. With $\lambda = 24$ per year it is $1 - e^{-24/252} = 0.0908$ for a trading day, about $0.0024$ for a ten-minute window, and it vanishes as the window shrinks. Every path has jumps, but no fixed time is likely to be a jump time. This is exactly the distinction drawn in Section 17.2.

### The compensated Poisson process

The Poisson process drifts upward at average rate $\lambda$. Subtracting that drift gives the **compensated Poisson process** $\tilde N(t) = N(t) - \lambda t$. Adding the deterministic function $-\lambda t$ does not affect clauses 1 to 4 (increments shift by a constant, $-\lambda(t - s)$, which depends only on $t - s$), so $\tilde N$ is a Lévy process too, with mean 0 and variance $\lambda t$. Its increments have mean zero and are independent of the past, so it is a martingale in the sense of Chapter 5. It goes up by jumps of $+1$ and comes down continuously at slope $-\lambda$: a "sawtooth" path, very different from Brownian motion, yet with the same mean and covariance function as $\sqrt{\lambda}\,B(t)$. Means and covariances alone cannot tell a jump process from a diffusion; you have to look at the paths or at higher moments.

## 17.6 Building new Lévy processes: compound Poisson processes and jump diffusions

### Jumps of random size

A Poisson process counts events; every jump has size 1. For prices we want jumps of random size: a news shock might move a stock by $-8\%$ or by $+3\%$. Let $J_1, J_2, \ldots$ be independent, identically distributed random variables (the jump sizes), independent of a Poisson process $N$ with rate $\lambda$. The **compound Poisson process** is

$$
Y(t) = \sum_{k=1}^{N(t)}J_k, \qquad t \ge 0,
$$

with the convention that an empty sum ($N(t) = 0$) is 0. Its path is flat between events and jumps by $J_k$ at the $k$-th event time.

To describe its distribution compactly we use **cumulants**. If a random variable $X$ has MGF $M_X$ finite near 0, its *cumulant generating function* is $K_X(u) = \ln M_X(u)$, and its cumulants $\kappa_1, \kappa_2, \ldots$ are the coefficients in the expansion $K_X(u) = \sum_{n \ge 1}\kappa_n u^n/n!$. The first cumulant is the mean, the second is the variance, and the standardized fourth cumulant $\kappa_4/\kappa_2^2$ is the **excess kurtosis** (zero for a normal distribution, positive for distributions with heavier tails). Cumulants are convenient for one reason: because the MGF of a sum of independent variables is the product of MGFs, the logarithm turns it into a sum, so *cumulants of independent sums add*. For $N(\mu, s^2)$, $K(u) = \mu u + \tfrac12 s^2u^2$: the normal distribution has $\kappa_1 = \mu$, $\kappa_2 = s^2$ and no higher cumulants at all.

> **Theorem 17.6 (compound Poisson process)**
>
> Let $Y(t) = \sum_{k=1}^{N(t)}J_k$ as above, and suppose the jump MGF $M_J(u) = E[e^{uJ}]$ is finite near 0. Then
>
> 1. $Y$ is a Lévy process;
>
> 2. $E\big[e^{uY(t)}\big] = \exp\big(\lambda t\,(M_J(u) - 1)\big)$;
>
> 3. the cumulants of $Y(t)$ are $\kappa_n = \lambda t\,E[J^n]$; in particular $E[Y(t)] = \lambda t\,E[J]$ and $\mathrm{Var}[Y(t)] = \lambda t\,E[J^2]$.

**Proof of 2.** Condition on the number of jumps. Given $N(t) = n$, $Y(t) = J_1 + \cdots + J_n$ is a sum of $n$ independent copies of $J$ (independent of $N$), whose MGF is $M_J(u)^n$. By the law of total expectation,

$$
E\big[e^{uY(t)}\big] = \sum_{n=0}^{\infty}P(N(t) = n)\,M_J(u)^n = \sum_{n=0}^{\infty}e^{-\lambda t}\frac{(\lambda t\,M_J(u))^n}{n!} = e^{-\lambda t}e^{\lambda t M_J(u)} = \exp\big(\lambda t(M_J(u) - 1)\big).
$$

**Proof of 3.** Take logarithms: $K_{Y(t)}(u) = \lambda t(M_J(u) - 1)$. Expand $M_J(u) = 1 + \sum_{n \ge 1}E[J^n]u^n/n!$ (the moment series of Chapter 4). Then $K_{Y(t)}(u) = \sum_{n \ge 1}\lambda t\,E[J^n]\,u^n/n!$, and reading off coefficients gives $\kappa_n = \lambda t\,E[J^n]$.

**Proof of 1 (sketch).** $Y(0) = 0$ because $N(0) = 0$. The increment $Y(t) - Y(s) = \sum_{k = N(s) + 1}^{N(t)}J_k$ is the sum of the jumps that occur in $(s, t]$. Its law depends on the number of those jumps, which is $\mathrm{Poisson}(\lambda(t - s))$, and on the jump sizes, which are i.i.d. copies of $J$ whatever their indices; so it has the law of $Y(t - s)$. Increments over disjoint intervals are built from independent Poisson counts and from disjoint blocks of the i.i.d. jump sequence, hence are independent. Continuity in probability follows as for $N$: $P(|Y(t) - Y(s)| > \epsilon) \le P(\text{at least one jump in the window}) = 1 - e^{-\lambda|t - s|} \to 0$. ∎

With $J = 1$ always, $M_J(u) = e^u$ and part 2 gives back the Poisson MGF $\exp(\lambda t(e^u - 1))$, a good check. Part 3 has a useful reading: **every** cumulant of a compound Poisson increment grows linearly in $t$, so the excess kurtosis $\kappa_4/\kappa_2^2 = \lambda t E[J^4]/(\lambda t E[J^2])^2$ falls like $1/t$. Jumps make short-horizon returns fat-tailed, but their effect on the *shape* of the distribution washes out over long horizons, the central limit theorem at work.

### The Poisson jump diffusion of Lecture 17

Lecture 17 (Volatility Modeling) writes the Poisson jump diffusion for a price $S(t)$ as

$$
\frac{dS(t)}{S(t)} = \mu\,dt + \sigma\,dW(t) + \gamma\sigma Z(t)\,d\Pi(t),
$$

where $W$ is a standard Wiener process (Brownian motion), $\Pi$ is a Poisson process with rate $\lambda$, and when $\Pi$ jumps, the return shock is $\gamma\sigma Z$ with $Z$ i.i.d. standard normal; $\gamma$ is the jump scale measured in units of $\sigma$. The slide describes the model as "a Poisson mixture of Gaussian distributions" and notes that its MGF is that of a random sum of independent random variables. The course does not solve this stochastic differential equation, and so far neither have we (Chapter 20 treats SDEs). What we can do now is study a log-scale (additive) version that captures the "Poisson mixture of Gaussians" description. It is a modelling simplification, not the exact solution of the SDE: the exact log of the SDE's solution would also carry an Itô correction (Chapter 20) and a jump of size $\ln(1 + \gamma\sigma Z)$ rather than $\gamma\sigma Z$, but for small jumps the two are close:

$$
X(t) = \mu t + \sigma B(t) + \sum_{k=1}^{\Pi(t)}J_k, \qquad J_k \sim N(0, \gamma^2\sigma^2)\ \text{i.i.d.},
$$

with $B$, $\Pi$ and the jumps all independent. This is the sum of a Brownian motion with drift and an independent compound Poisson process. Both are Lévy processes, and the sum of two independent Lévy processes is a Lévy process (Exercise 4), so $X$ is a Lévy process.

Over a period of length $\Delta t$, condition on the number of jumps $k$: then $X(\Delta t)$ is a sum of independent normals, hence normal with mean $\mu\Delta t$ and variance $\sigma^2\Delta t + k\gamma^2\sigma^2$. Averaging over $k$ with Poisson weights gives the density

$$
p(x) = \sum_{k=0}^{\infty}e^{-\lambda\Delta t}\frac{(\lambda\Delta t)^k}{k!}\cdot\frac{1}{\sqrt{\sigma^2\Delta t + k\gamma^2\sigma^2}}\,\varphi\Big(\frac{x - \mu\Delta t}{\sqrt{\sigma^2\Delta t + k\gamma^2\sigma^2}}\Big),
$$

literally a Poisson-weighted mixture of normal densities. In the Lecture 19 discussion the lecturer explains why this matters: in fitting the model (with the EM algorithm, treating the unobserved jumps as hidden variables) the estimated jump rate was high, jumps every couple of days, and the model was really capturing heavier-than-normal tails rather than rare crashes. The next example quantifies that effect. Chapter 15 discusses the estimation side.

> **Worked example 17.4: how much do jumps fatten the tails?**
>
> Take diffusion volatility $\sigma = 0.20$ per year, $\gamma = 0.1$ (so each jump is $N(0, 0.02^2)$: a typical jump of 2%), jump rate $\lambda = 25$ per year, and $\mu = 0$ for simplicity. Look at one trading day, $\Delta t = 1/252$.
>
> *Number of jumps in a day.* $\lambda\Delta t = 25/252 = 0.09921$, so $P(0) = e^{-0.09921} = 0.9056$, $P(1) = 0.0898$, $P(2) = 0.0045$. On about nine days out of ten there is no jump at all.
>
> *Variance.* Cumulants add over the independent diffusion and jump parts. The diffusion contributes $\sigma^2\Delta t = 0.04/252 = 1.5873 \times 10^{-4}$; the jumps contribute $\lambda\Delta t\,E[J^2] = (25/252)(0.0004) = 3.968 \times 10^{-5}$. Total $\kappa_2 = 1.9841 \times 10^{-4}$, a daily standard deviation of $0.014086$. Annualized, the variance is $0.04 + 25 \times 0.0004 = 0.05$, a volatility of $\sqrt{0.05} = 0.2236$.
>
> *Kurtosis.* The diffusion has no fourth cumulant. For $J \sim N(0, s^2)$, $E[J^4] = 3s^4$, so $\kappa_4 = \lambda\Delta t \times 3(0.02)^4 = (25/252)(4.8 \times 10^{-7}) = 4.762 \times 10^{-8}$. Excess kurtosis $= \kappa_4/\kappa_2^2 = 4.762 \times 10^{-8}/(1.9841 \times 10^{-4})^2 = 1.2096$. For annual returns, $\Delta t = 1$: $\kappa_4/\kappa_2^2 = 3 \times 25 \times 1.6 \times 10^{-7}/0.05^2 = 0.0048$, essentially normal.
>
> *Tails.* What is the probability of a daily move larger than 5% in either direction? A normal distribution with the same daily standard deviation gives $2[1 - \Phi(0.05/0.014086)] = 2[1 - \Phi(3.550)] = 0.000386$. The jump diffusion, summing the mixture term by term, gives $0.003657$, about 9.5 times as large. Over a 252-day year, that is $0.92$ expected days with a 5% move instead of $0.097$: roughly one a year instead of one a decade, with the *same* volatility.

<!-- visual:f17-5 -->

The figure plots the two daily densities of Worked example 17.4 on a logarithmic vertical scale, which turns the normal density into a parabola. Near the centre the curves are almost indistinguishable; the jump diffusion is slightly more peaked. In the tails, beyond about three standard deviations, the jump-diffusion curve bends away above the parabola: those are the days on which a jump occurred. This is the shape that daily equity returns show in data.

## 17.7 Simulating Brownian motion paths

### What a computer can and cannot produce

A Brownian path on $[0, T]$ is a function defined at uncountably many times. A computer can store only finitely many numbers, so every simulation produces the path at a finite set of times, here the equally spaced grid used in Lecture 19 (Part 2):

$$
t_i = i\,\Delta t, \qquad \Delta t = \frac{T}{m}, \qquad i = 0, 1, \ldots, m .
$$

The number $m$ is the number of increments. The question is whether the simulated values at the grid points have the right joint distribution, or only approximately the right one. For Brownian motion the answer is reassuring.

> **Theorem 17.7 (exact simulation on a grid)**
>
> Let $Z_1, \ldots, Z_m$ be independent standard normal random variables and define $\widehat W_0 = 0$ and
>
> $\widehat W_i = \widehat W_{i-1} + \mu\Delta t + \sigma\sqrt{\Delta t}\,Z_i, \qquad i = 1, \ldots, m.$
>
> Then the vector $(\widehat W_0, \widehat W_1, \ldots, \widehat W_m)$ has exactly the same joint distribution as $(W(t_0), W(t_1), \ldots, W(t_m))$ for Brownian motion with drift $\mu$ and volatility $\sigma$.

**Proof.** Write the true grid values in terms of their increments: $W(t_i) = \sum_{j=1}^{i}D_j$ with $D_j = W(t_j) - W(t_{j-1})$. By Theorem 17.2 the $D_j$ are independent (disjoint intervals) and each is $N(\mu\Delta t, \sigma^2\Delta t)$ (stationary increments of length $\Delta t$). The simulated increments $\widehat D_j = \mu\Delta t + \sigma\sqrt{\Delta t}\,Z_j$ are independent and each is $N(\mu\Delta t, \sigma^2\Delta t)$, because a normal variable times a constant plus a constant is normal with the transformed mean and variance. So the vectors $(D_1, \ldots, D_m)$ and $(\widehat D_1, \ldots, \widehat D_m)$ have the same joint distribution (independent components with the same marginals). The grid values are the *same* function, the vector of partial sums, applied to each, so they have the same joint distribution too. ∎

The word "exactly" is important. There is no discretization error *at the grid points*, however coarse the grid. The error lies entirely in what happens *between* grid points, which the simulation does not see. This is very different from simulating a general stochastic differential equation, where the increments are not exactly known and the grid introduces bias (Chapter 20). The same argument works for any Lévy process whose increment distribution we can sample, which is the real computational payoff of the Lévy definition: stationary independent increments mean that simulating a path is the same as simulating a random walk.

### The course's algorithm

Lecture 19 (Part 2) implements the theorem in R with the parameters $T = 4$ years, $\mu = 0.30$, $\sigma = 0.40$, and 252 increments per year, so $m = 4 \times 252 = 1008$. The lecture computes the increment mean as $T\mu/m$ and the increment standard deviation as $\sigma\sqrt{T/m}$, which are $\mu\Delta t$ and $\sigma\sqrt{\Delta t}$. It fixes the random number seed with `set.seed(1)`, creates the time grid $0, T/m, 2T/m, \ldots, T$, and fills a matrix with $m + 1$ rows and one column per path: each column is a zero followed by the cumulative sums of $m$ normal increments drawn with that mean and standard deviation. It then plots each column against the time grid and adds three reference curves, the mean level $\mu t$ and the curves $\mu t \pm 2\sigma\sqrt{t}$. In outline:

```
input: mu, sigma, T, m, npaths, seed
dt <- T / m
set random seed
for j in 1..npaths:
    draw Z[1..m] independent N(0, 1)
    D[i] <- mu dt + sigma sqrt(dt) Z[i]        for i = 1..m
    W[0, j] <- 0
    W[i, j] <- W[i-1, j] + D[i]                 for i = 1..m   (cumulative sum)
plot each column W[., j] against t[i] = i dt
add curves  mu t,  mu t + 2 sigma sqrt(t),  mu t - 2 sigma sqrt(t)
```

Problem Set 5 (Problem 1(b)) asks for the same simulation over $T = 1$ year with $m = 252$ increments and five paths. Two details deserve comment. The **seed** makes the pseudo-random numbers reproducible: rerunning the code with the same seed regenerates the same paths, which is essential for debugging and for anyone checking your figures. Any seed is equally valid; the numbers differ, the distribution does not. And the lecture plots "just the process values at the time increments", joined by straight lines for visibility. The straight segments are drawn by the plotting program, not produced by the model.

> **Worked example 17.5: the numbers behind the course's simulation**
>
> With $T = 4$, $m = 1008$, $\Delta t = 1/252 = 0.003968$:
>
> *Increment distribution.* $\mu\Delta t = 0.30/252 = 0.0011905$ and $\sigma\sqrt{\Delta t} = 0.40/\sqrt{252} = 0.025198$. Each daily step is $N(0.0011905, 0.025198^2)$: the drift per step is less than 5% of the noise per step, which is why individual paths look like they wander with no trend.
>
> *The envelope.* At $t = 1$ the curves $\mu t \pm 2\sigma\sqrt{t}$ are at $0.3 \pm 0.8$, i.e. $[-0.5, 1.1]$. At $t = 4$ they are at $1.2 \pm 1.6$, i.e. $[-0.4, 2.8]$. Since $W(t) \sim N(\mu t, \sigma^2 t)$, at each fixed $t$ the probability of lying inside is $P(|Z| \le 2) = 0.9545$.
>
> *The lower curve dips and recovers.* $\mu t - 2\sigma\sqrt{t}$ is smallest where its derivative $\mu - \sigma/\sqrt{t}$ vanishes, at $\sqrt{t} = \sigma/\mu = 4/3$, so $t = 16/9 = 1.778$ years, with value $0.3(16/9) - 0.8(4/3) = 0.5333 - 1.0667 = -0.5333$. It returns to 0 only when $\sqrt{t} = 2\sigma/\mu = 8/3$, at $t = 64/9 = 7.11$ years. Over a four-year window, a 95% band still includes losses.
>
> *How many of 50 paths end outside the band?* Each does so with probability $1 - 0.9545 = 0.0455$, so the expected number is $50 \times 0.0455 = 2.28$.
>
> *Monte Carlo estimate of the mean.* The average of the 50 endpoints $W(4)$ estimates $E[W(4)] = 1.2$ with standard error $\sigma\sqrt{T}/\sqrt{50} = 0.8/7.071 = 0.1131$. Fifty paths pin the mean down only to about $\pm 0.23$ (two standard errors).

<!-- visual:f17-1 -->

The figure shows what the lecture's first plot shows: five simulated paths, the straight mean line and the two curved $\pm 2$ standard deviation curves. Notice three things. The paths are rough at every scale and do not follow the mean line. The band widens like $\sqrt{t}$, so it is wide quickly and then widens slowly. And the band is a *pointwise* statement: at each time, about 95% of paths are inside, but the fraction of paths that stay inside at *every* grid time is noticeably smaller, because a path can leave the band briefly and return. (In continuous time the fraction is actually zero: near $t = 0$ the band is so narrow that every Brownian path pokes out of it at some very early times, a consequence of the law of the iterated logarithm, which is beyond the course.) Statements about whole paths need the tools of Chapter 13.

### Experiment with the simulator

<!-- visual:i17-1 -->

The interactive simulator lets you change the drift, volatility, horizon, number of increments, number of paths and seed, and switch between three views of the same paths: the Brownian motion $W$, the geometric Brownian motion $e^{W}$, and the average log return $W(t)/t$ (the next section explains the last two). Try these. Set $\sigma$ small and $\mu$ large, and the paths hug the mean line; reverse them, and the drift disappears in the noise. Change the number of increments per year from 252 to 12: the paths become visibly smoother, but the band does not change, because by Theorem 17.7 the grid values are exact for any $m$; only the detail between grid points is lost. Increase the number of paths to 200 and watch the readout of the fraction ending outside the band approach 4.55%.

### What grid simulation misses

Since the grid values are exact, any quantity that depends only on the path at the grid times (an average of daily closes, a terminal value) is simulated without bias. Quantities that depend on the path *between* grid points are not. The most important is the maximum. Chapter 13 showed that the maximum over a grid underestimates the true running maximum, so barrier-crossing probabilities estimated from a grid are too low, with an error that shrinks only like $1/\sqrt{m}$. Two remedies exist: refine the grid, or fill in between grid points with the Brownian bridge (Section 13.10), whose law given the two endpoints is known exactly.

One more question is how the computer produces normal random numbers at all. It starts from a pseudo-random generator of numbers $U$ that behave like independent uniform draws on $(0, 1)$, and transforms them. The simplest transformation is the *inverse transform*: $Z = \Phi^{-1}(U)$ is standard normal, because $P(\Phi^{-1}(U) \le z) = P(U \le \Phi(z)) = \Phi(z)$. Section 17.9 uses the same idea for exponential waiting times.

## 17.8 Geometric Brownian motion and the average log return

### From log price to price

Lecture 19 (Part 2) does not stop at $W$. It treats $W$ as a log price and plots the price itself, $X(t) = e^{W(t)}$ with $X(0) = e^0 = 1$, a **geometric Brownian motion** (GBM). The simulation needs no new random numbers: exponentiate every entry of the matrix of $W$ paths. The lecture's reference curves become $e^{\mu t}$ and $e^{\mu t \pm 2\sigma\sqrt{t}}$.

Why are these the right curves? Because the exponential function is strictly increasing, it preserves order: $W(t) \le c$ exactly when $X(t) \le e^{c}$. So *quantiles* transform directly. The median of $W(t)$ is $\mu t$, so the median of $X(t)$ is $e^{\mu t}$; the 2.3% and 97.7% points of $W(t)$ are $\mu t \mp 2\sigma\sqrt{t}$, so those of $X(t)$ are $e^{\mu t \mp 2\sigma\sqrt{t}}$. *Means* do not transform this way. From the lognormal formulas of Chapter 4, if $W(t) \sim N(\mu t, \sigma^2t)$ then

$$
E[X(t)] = E\big[e^{W(t)}\big] = e^{\mu t + \frac12\sigma^2 t} > e^{\mu t}.
$$

So the middle curve the lecture draws is the median price path, not the mean price path. The mean is pulled up by the long right tail: a few paths become very large.

> **Worked example 17.6: reading the GBM plot at four years**
>
> With $\mu = 0.30$, $\sigma = 0.40$, $t = 4$: $\mu t = 1.2$ and $\sigma\sqrt{t} = 0.8$.
>
> *Band.* Lower curve $e^{1.2 - 1.6} = e^{-0.4} = 0.6703$; median $e^{1.2} = 3.3201$; upper curve $e^{2.8} = 16.4446$. The band is very asymmetric around the median: it extends $2.65$ below and $13.12$ above. With 50 paths, about $50 \times 0.0228 = 1.1$ are expected to end above the upper curve, so a plot axis must extend well beyond 16.4 to show them all.
>
> *Mean versus median.* $E[X(4)] = e^{1.2 + 0.5 \times 0.16 \times 4} = e^{1.52} = 4.5722$, about 38% above the median. The probability that a path ends above its own mean is $P(W(4) > 1.52) = 1 - \Phi((1.52 - 1.2)/0.8) = 1 - \Phi(0.4) = 0.3446$. Only about a third of the price paths beat the average price.

<!-- visual:f17-2 -->

The figure redraws the lecture's GBM plot for 50 paths. The fan is compressed near zero (prices cannot go negative) and stretched upward. The dashed curve for the mean $e^{\mu t + \sigma^2t/2}$, which the lecture does not draw, sits visibly above the median curve, and the gap widens with $t$.

A caution about notation. Here $\mu$ is the drift of the *log* price $W$. Lecture 19 (Part 1) parametrizes GBM so that $\mu$ is the expected rate of return of the price, $E[P_T \mid P_t] = P_t\,e^{\mu(T - t)}$, and concludes that the continuously compounded return over $[t, T]$ is normal with mean $\mu - \tfrac12\sigma^2$ and variance $\sigma^2/(T - t)$. The two parametrizations differ by $\tfrac12\sigma^2$: our log drift 0.30 corresponds to an expected rate of return $0.30 + 0.08 = 0.38$ in that form. Always check which $\mu$ a formula means. Chapter 20 derives the $-\tfrac12\sigma^2$ correction from Itô's formula.

### The average log return

The last plot of the lecture is the **cumulative average log return**

$$
R(t) = \frac{\log[X(t)/X(0)]}{t} = \frac{W(t)}{t}, \qquad t > 0 ,
$$

the continuously compounded rate of return per year earned from time 0 to $t$. It is the quantity an investor reports: "this stock earned 18% a year over the last three years." Dividing a normal variable by the constant $t$ gives

$$
R(t) \sim N\Big(\mu,\ \frac{\sigma^2}{t}\Big) .
$$

The mean is the drift $\mu$ at every horizon, and the standard deviation $\sigma/\sqrt{t}$ shrinks as the horizon grows. The lecture's reference curves are therefore $\mu$ and $\mu \pm 2\sigma/\sqrt{t}$ (the code computes them as $t\mu/t$ and $\sqrt{t}\,\sigma/t$). At $t = 0$ the ratio $W(0)/0$ is $0/0$ and undefined; the lecture simply sets $R(0) = 0$ for plotting.

Because $B(t)/t \to 0$ with probability 1 as $t \to \infty$ (the strong law of large numbers for Brownian motion, applied to the i.i.d. unit increments), $R(t) \to \mu$ along every typical path. The question is how fast.

> **Worked example 17.7: how long until the average return reveals the drift?**
>
> Continue with $\mu = 0.30$, $\sigma = 0.40$.
>
> *After one day,* $t = 1/252$: the standard deviation of $R$ is $\sigma\sqrt{252} = 6.350$, and the band is $0.30 \pm 12.70$. This is why a plot of $R(t)$ over the full range needs a vertical axis out to about $\pm 15$ and is usually redrawn with narrower limits: the early values dwarf everything.
>
> *After one year:* $0.30 \pm 0.80$, i.e. from $-0.50$ to $1.10$. *After four years:* $0.30 \pm 0.40$, i.e. from $-0.10$ to $0.70$. Even after four years, $P(R(4) < 0) = \Phi((0 - 0.3)/0.2) = \Phi(-1.5) = 0.0668$: about one path in fifteen shows a negative average return despite a 30% drift.
>
> *To pin $\mu$ down to $\pm 0.05$* (two standard deviations) we need $2\sigma/\sqrt{t} = 0.05$, so $t = (2 \times 0.40/0.05)^2 = 16^2 = 256$ years.

<!-- visual:f17-3 -->

The figure shows the funnel: 50 paths of $R(t)$ start out wildly dispersed and slowly converge toward the drift line, inside the curves $\mu \pm 2\sigma/\sqrt{t}$. The lesson is one of the most important in empirical finance. The *drift* of a price is very hard to estimate from its own history, because the information about $\mu$ grows only like $\sqrt{t}$ in calendar time, and sampling more often does not help: $R(t)$ depends only on $W(t)$, not on how many observations lie in between. The *volatility*, by contrast, can be estimated precisely from a short record sampled finely, through the quadratic variation of Chapter 13. Return forecasts are unreliable; risk estimates are much less so.

## 17.9 Simulating Poisson paths

Problem Set 5 (Problem 2(b)) asks for five simulated paths of a Poisson process with $T = 1$ year, $\lambda = 24$ events per year and $m = 252$ increments, plotting the process values at the grid times. There are several correct ways to do this, and one tempting incorrect one.

### Method 1: Poisson increments on the grid

Exactly as for Brownian motion, Theorem 17.5 says the grid increments $N(t_i) - N(t_{i-1})$ are independent and each is $\mathrm{Poisson}(\lambda\Delta t)$. So draw $m$ independent $\mathrm{Poisson}(\lambda\Delta t)$ counts and take cumulative sums, starting from 0. The proof of Theorem 17.7 applies word for word: the grid values are exact.

```
input: lambda, T, m, npaths, seed
dt <- T / m
set random seed
for j in 1..npaths:
    draw K[1..m] independent Poisson(lambda dt)
    N[0, j] <- 0
    N[i, j] <- N[i-1, j] + K[i]                 for i = 1..m
plot each column N[., j] against t[i] = i dt as a step function
add curves  lambda t,  lambda t + 2 sqrt(lambda t),  lambda t - 2 sqrt(lambda t)
```

How is a Poisson count generated from a uniform $U$? By the inverse transform for a discrete distribution: return the smallest $k$ with $P(K \le k) \ge U$. For small means this search ends almost immediately. With $\theta = \lambda\Delta t = 24/252$, $P(K \le 0) = e^{-\theta} = 0.9092$ and $P(K \le 1) = 0.9957$, so $U = 0.95$ gives $k = 1$, while any $U \le 0.9092$ gives $k = 0$.

### Method 2 (approximate): one Bernoulli event per step

It is tempting to say "with probability $\lambda\Delta t$ there is an event in the step, otherwise not". That is the binomial model of Section 17.4. It has the right mean, $m \cdot \lambda\Delta t = \lambda T$, but it can never put two events in one step, so it has the wrong variance, $\lambda T(1 - \lambda\Delta t)$, and the wrong distribution. With the problem set's parameters the variance of $N(1)$ comes out as $24(1 - 2/21) = 21.71$ instead of 24. The approximation becomes good only when $\lambda\Delta t$ is tiny, and it is meaningless if $\lambda\Delta t > 1$.

### Method 3: exponential waiting times

Theorem 17.3 suggests simulating the event times themselves. Generate independent exponential gaps $T_1, T_2, \ldots$ and add them up until the total passes $T$. An exponential variable comes from a uniform one by the inverse transform:

$$
E = -\frac{\ln U}{\lambda}, \qquad\text{because}\quad P(E > t) = P\Big(-\frac{\ln U}{\lambda} > t\Big) = P\big(U < e^{-\lambda t}\big) = e^{-\lambda t}.
$$

(Multiplying the inequality by $-\lambda < 0$ reverses it, and $\ln U < -\lambda t$ is the same as $U < e^{-\lambda t}$ since the exponential is increasing; finally $P(U < a) = a$ for $0 \le a \le 1$.) The grid values are then counts: $N(t_i)$ is the number of event times $S_k \le t_i$. This method gives the *exact* jump times, not just the grid values, so it is the right tool when the timing of events matters (for example, the order of a default and a coupon date).

### Method 4: count first, then place

Theorem 17.4 gives yet another exact method: draw the total $n \sim \mathrm{Poisson}(\lambda T)$, then draw $n$ independent uniform points on $[0, T]$ and sort them. They are the event times.

> **Worked example 17.8: the problem set's Poisson simulation**
>
> With $\lambda = 24$, $T = 1$, $m = 252$: $\lambda\Delta t = 24/252 = 2/21 = 0.095238$.
>
> *One step of Method 1.* $P(K = 0) = e^{-2/21} = 0.909156$, $P(K = 1) = (2/21)e^{-2/21} = 0.086586$, $P(K \ge 2) = 1 - 0.909156 - 0.086586 = 0.004257$. On about 91% of days the path is flat.
>
> *Steps of size 2.* The expected number of days with two or more events is $252 \times 0.004257 = 1.07$, and the probability that a simulated year contains at least one such day is $1 - (1 - 0.004257)^{252} = 0.659$. So about two thirds of the simulated paths will show at least one step of height 2 on the grid. This is not a flaw: two events really can fall in the same day; the grid simply cannot separate them. It is precisely the variability that Method 2 loses.
>
> *One gap of Method 3.* If the uniform draw is $U = 0.5$, the gap is $-\ln(0.5)/24 = 0.693147/24 = 0.028881$ years, which is $0.028881 \times 252 = 7.28$ trading days. The mean gap is $1/24$ year, 10.5 trading days, longer than the median gap of 7.28 days: exponential gaps are right-skewed, with many short waits and a few long ones.
>
> *Reference curves.* $N(t)$ has mean $24t$ and standard deviation $\sqrt{24t}$; at $t = 1$ the band $24 \pm 2\sqrt{24}$ is $[14.20, 33.80]$.

<!-- visual:f17-4 -->

The figure shows five such paths. Compare them with Figure f17-1: Brownian paths are continuous and rough everywhere; Poisson paths are flat almost everywhere and move only by jumps. Yet both processes have independent, stationary increments, and both have variance growing linearly in time. That is the content of the Lévy definition: the class is defined by the increment *structure*, not by the shape of the paths.

### Experiment: grid, Bernoulli and exact methods

<!-- visual:i17-2 -->

The second interactive simulates Poisson paths by Method 1, Method 2 or Method 3, with adjustable rate and number of steps, and compares the simulated mean and variance of $N(T)$ with the theoretical $\lambda T$. Set $\lambda = 24$ and $m = 252$ and switch between methods: the means agree, but the Bernoulli variance sits near 21.7 instead of 24. Now reduce $m$ to 24, so that $\lambda\Delta t = 1$, and the Bernoulli method becomes absurd (an event in every step, variance zero), while Methods 1 and 3 are unaffected. The same panel can switch the process to the compensated process $N(t) - \lambda t$ or to a compound Poisson process with normal jumps.

### Simulating a jump diffusion

The two simulations combine. For the log-scale jump diffusion of Section 17.6, the grid increment is

$$
X(t_i) - X(t_{i-1}) = \mu\Delta t + \sigma\sqrt{\Delta t}\,Z_i + \sum_{k=1}^{K_i}J_{i,k}, \qquad K_i \sim \mathrm{Poisson}(\lambda\Delta t).
$$

Given $K_i$, the jump sum is $N(0, K_i\gamma^2\sigma^2)$, so it can be drawn as $\gamma\sigma\sqrt{K_i}\,Z'_i$ with one more independent standard normal $Z'_i$. Because the increments are independent and exactly distributed, this is again exact on the grid. By Theorem 17.6 and independence, its mean is $\mu\Delta t$ and its variance is $\sigma^2\Delta t + \lambda\Delta t\,\gamma^2\sigma^2$, as in Worked example 17.4; Exercise 15 practises the compound Poisson part.

## 17.10 Beyond the course: stable processes and random clocks

This section goes beyond the course's materials. It connects the Lévy definition with three threads left open in earlier chapters: the heavy-tailed random walks of Section 12.6, the hitting-time distribution of Section 13.4, and the random "business clock" of Section 13.9.

### A Lévy process with no variance: the Cauchy process

Chapter 4 met the Cauchy distribution, with density $1/(\pi(1 + x^2))$, as the standard example of a distribution with no mean. Scale it by $t > 0$: the density $t/(\pi(t^2 + x^2))$ has characteristic function $e^{-t|u|}$. Since

$$
e^{-s|u|}\cdot e^{-t|u|} = e^{-(s + t)|u|},
$$

the sum of independent Cauchy variables with scales $s$ and $t$ is Cauchy with scale $s + t$. This is exactly the consistency that clauses 2 and 3 of Definition 17.1 demand (Section 17.2, characteristic exponent $\psi(u) = -|u|$), and the general theory guarantees a Lévy process $C(t)$ with $C(t)$ Cauchy of scale $t$: the **Cauchy process**. Its paths jump, infinitely often in every interval, although most jumps are tiny.

Now look at its average, the analogue of $R(t) = W(t)/t$. The characteristic function of $C(t)/t$ is $E[e^{iuC(t)/t}] = e^{-t|u/t|} = e^{-|u|}$, the characteristic function of $C(1)$. So $C(t)/t$ has the *same* distribution as $C(1)$ for every $t$: averaging over a longer horizon does not reduce uncertainty at all. The law of large numbers fails (its hypothesis of a finite mean fails), the spread of $C(t)$ grows like $t$ rather than $\sqrt{t}$, and Theorem 17.1 does not apply. Exercise 17 works this through.

### Stable processes and self-similarity

Brownian motion and the Cauchy process share a scaling property. For Brownian motion, $B(ct)$ has the law of $c^{1/2}B(t)$ (the Brownian scaling relation of Section 12.9). For the Cauchy process, $C(ct)$ has the law of $c\,C(t)$. A Lévy process with $L(ct) \overset{d}{=} c^{1/\alpha}L(t)$ for all $c > 0$ is called **strictly $\alpha$-stable**; the index must satisfy $0 < \alpha \le 2$. Brownian motion is the case $\alpha = 2$ and the Cauchy process the case $\alpha = 1$. For $\alpha < 2$ the tails decay like a power, $P(|L(1)| > x) \approx \text{const}\cdot x^{-\alpha}$ for large $x$, so the variance is infinite, and for $\alpha \le 1$ so is the mean.

These are the "Lévy stable" limits promised in Section 12.6: if random-walk steps have power-law tails with infinite variance, the rescaled walk converges to a stable Lévy process rather than to Brownian motion. Mandelbrot (1963) proposed such models for cotton prices. Today stable models are used mainly as a warning about infinite-variance tails; most applied work prefers jump models with finite variance, such as the jump diffusion of Section 17.6.

Chapter 13 contains a stable process in disguise. For standard Brownian motion let $\tau_x$ be the first time the path reaches level $x > 0$. As a function of the *level* $x$, the family $\{\tau_x, x \ge 0\}$ is a Lévy process: $\tau_0 = 0$; the extra time $\tau_{x + y} - \tau_x$ needed to climb from $x$ to $x + y$ is, by the strong Markov property of Section 13.2, independent of the past and distributed as $\tau_y$. Its paths are increasing. Section 13.4 found $\tau_x \overset{d}{=} x^2/Z^2$ with $Z$ standard normal, so $\tau_{cx} \overset{d}{=} c^2\tau_x$: this is a stable process with $c^{1/\alpha} = c^2$, i.e. $\alpha = \tfrac12$. The "Lévy distribution" of Section 13.4 is its one-time law.

### Changing the clock: subordination

An increasing Lévy process $G$, like $\tau$ above, can serve as a random clock. If $G$ is independent of a Brownian motion $B$, the time-changed process $Y(t) = B(G(t))$ is again a Lévy process: over calendar time $t$ the market experiences "business time" $G(t)$. The best-known example takes $G$ to be a **gamma process**, whose increment over a period of length $t$ has the gamma distribution with mean $t$ and variance $\nu t$. The result is the **variance gamma process** of Madan and Seneta (1990). Over a calendar period of length $\nu$ the clock advances by an exponential amount with mean $\nu$ (a gamma variable of shape 1), and Section 13.9 showed that Brownian motion observed after an exponential time has a Laplace distribution, with a sharper peak and fatter tails than the normal. So the lecture's Laplace model of S&P 500 returns is, in this language, one observation of a variance gamma process. This is the time-change idea that Section 13.9 announced, now with a precise mathematical home.

## 17.11 What Lévy models assume

Each clause of Definition 17.1 is a modelling assumption, and each fails in recognizable ways.

- **Independent increments rule out volatility clustering.** In a Lévy model, a turbulent week says nothing about next week. Real returns show long runs of high and low volatility (Chapter 10), which is why the volatility models of Chapter 15 make the variance itself random and persistent. A Lévy model can match the *unconditional* distribution of returns, fat tails included, but not their dependence.
- **Stationary increments rule out changing parameters.** The rate of defaults rises in recessions; the intensity of news is higher around earnings seasons. A Poisson process with a time-varying rate $\lambda(t)$ (an inhomogeneous Poisson process) keeps independent increments but drops stationarity; it is no longer a Lévy process.
- **Continuity in probability rules out scheduled jumps.** A known dividend date or a scheduled central-bank announcement is a jump risk at a *fixed* time. Models handle it by adding deterministic-time jumps, outside the Lévy class.
- **Poisson events do not cluster.** Defaults and large price moves come in clusters, one triggering the next. Self-exciting point processes (Hawkes processes) model this; they are not Lévy processes.
- **Jumps break exact replication.** The Black–Scholes argument of Chapter 18 hedges an option continuously with the stock, which works because Brownian paths have no jumps. When the stock can jump by a random amount, no position in the stock can offset every possible jump at once, and option prices are no longer determined by replication alone.
- **Jump parameters are hard to estimate.** A rate of a few jumps per year leaves only a handful of jumps in a decade of data. The lecturer's experience, that the fitted rate came out high and the jumps mainly modelled fat tails, is typical.
- **Simulation has its own errors.** Grid values are exact for Lévy processes, but path functionals such as maxima are not; Monte Carlo averages carry a statistical error that falls only like $1/\sqrt{n}$ in the number of paths $n$; and pseudo-random numbers are deterministic sequences, reproducible by design.

None of this makes Lévy processes unimportant. They are the natural *reference class* for models with jumps, just as Brownian motion is for continuous models: when a richer model is proposed, the first question is which clause of Definition 17.1 it relaxes.

## 17.12 Exercises

1. **(Concept)** Which of the following are Lévy processes? Give a reason for each. Here $B$ is standard Brownian motion and $N$ a Poisson process with rate $\lambda$, independent of $B$. (a) $L(t) = 3t$. (b) $L(t) = B(t)^2$. (c) $L(t) = B(2t)$. (d) $D(t) = 0$ for $t < 1$ and $D(t) = 1$ for $t \ge 1$. (e) $L(t) = N(t) - \lambda t$. (f) $L(t) = B(t) + 1$. (g) $L(t) = N(t) + B(t)$.
2. **(Computation)** Let $W(t) = \mu t + \sigma B(t)$ with $\mu = 0.30$, $\sigma = 0.40$. Find (a) the distribution of $W(0.5) - W(0.25)$; (b) $P(W(1) < 0)$; (c) $P(W(2) > 1)$; (d) $\mathrm{Cov}[W(1), W(4)]$.
3. **(Computation)** A Poisson process counts credit events at rate $\lambda = 12$ per year. Find (a) the probability of no events in a quarter; (b) the probability of at least two events in a quarter; (c) the mean and standard deviation of the time of the third event; (d) $P(N(0.5) = 6)$.
4. **(Proof)** Let $X$ and $Y$ be Lévy processes that are independent of each other (every finite collection of values of $X$ is independent of every finite collection of values of $Y$). Prove that $X + Y$ is a Lévy process. Conclude that the jump diffusion $\mu t + \sigma B(t) + \sum_{k \le \Pi(t)}J_k$ of Section 17.6 is a Lévy process.
5. **(Proof and computation)** (a) Let $N_1$ and $N_2$ be independent Poisson processes with rates $\lambda_1$ and $\lambda_2$. Prove that $N_1 + N_2$ is a Poisson process with rate $\lambda_1 + \lambda_2$. (b) Let $N$ be a Poisson process with rate $\lambda$, and suppose each event is independently labelled "large" with probability $p$. Prove that the number of large events in $[0, t]$ is $\mathrm{Poisson}(p\lambda t)$. (c) A stock has company-specific news arriving at rate 4 per year and market-wide news at rate 20 per year, each a Poisson process, independently; a quarter of all news events cause large moves. Find the rate of large moves and the probability of no large move in a quarter.
6. **(Computation)** (Law of rare events.) With $\lambda = 24$ and $t = 1$: (a) compare $P(K_{252} = 0)$ for the binomial model with 252 daily slices with $P(N(1) = 0)$; (b) for $n = 2520$ slices, compute $P(K_{2520} = 24)$ and the binomial variance, and compare with the Poisson values $0.0812$ and 24 and with the $n = 252$ values of Worked example 17.3.
7. **(Proof and computation)** Let $T$ be exponential with rate $\lambda$. (a) Prove $E[T] = 1/\lambda$ and $\mathrm{Var}[T] = 1/\lambda^2$. (b) Prove the memoryless property $P(T > a + b \mid T > a) = P(T > b)$. (c) With $\lambda = 24$ per year, given that no event has occurred in the first 10 trading days, find the probability of no event in the next 10 trading days, and the median waiting time in trading days.
8. **(Proof)** (a) Show that $E[e^{uW(t)}] = \exp\big(t(\mu u + \tfrac12\sigma^2u^2)\big)$ for Brownian motion with drift and $E[e^{uN(t)}] = \exp\big(\lambda t(e^u - 1)\big)$ for the Poisson process, and check directly that each satisfies $M_{s + t}(u) = M_s(u)M_t(u)$. (b) Compute $E[2^{N(t)}]$, and evaluate it for $\lambda = 24$, $t = 1/12$.
9. **(Proof)** Let $L$ be a Lévy process with $E[L(t)^2] < \infty$ and $v = \mathrm{Var}[L(1)]$. Prove that $\mathrm{Cov}[L(s), L(t)] = v\min(s, t)$. For a Poisson process with $\lambda = 24$, compute $\mathrm{Cov}[N(0.25), N(1)]$ and the correlation of $N(0.25)$ and $N(1)$.
10. **(Computation)** Simulate by hand one path of $W$ with $\mu = 0.30$, $\sigma = 0.40$, $T = 1$ and $m = 4$ increments, using the standard normal draws $Z = (0.5, -1.2, 0.8, 0.1)$. Give $W(t_i)$, the GBM values $X(t_i) = e^{W(t_i)}$ and the average log returns $R(t_i) = W(t_i)/t_i$ for $i = 1, \ldots, 4$.
11. **(Computation)** Simulate a Poisson path with $\lambda = 24$ by exponential gaps, using the uniform draws $U = (0.62, 0.15, 0.90, 0.33, 0.71, 0.05)$ in order. Find the first six event times and the grid values $N(t)$ at $t = 0.05, 0.10, 0.15, 0.20, 0.25$. Explain why the sixth draw is needed even though the sixth event falls after $0.25$.
12. **(Computation and concept)** In Method 1 of Section 17.9 with $\lambda = 24$ and $T = 1$, let $\theta = 24/m$. (a) Show that $P(K \ge 2) = 1 - e^{-\theta}(1 + \theta) \le \theta^2/2$. (b) Find the smallest number of steps $m$ for which the expected number of steps containing two or more events is below 0.1, and compare with the value suggested by the bound in (a). (c) Explain why this matters for Method 2 but not for Method 1.
13. **(Application)** Monte Carlo sample sizes, with $\mu = 0.30$, $\sigma = 0.40$, $T = 4$. (a) How many simulated paths are needed to estimate $E[W(4)]$ to within $\pm 0.01$ with 95% confidence? (b) How many to estimate $E[X(4)] = E[e^{W(4)}]$ to within $\pm 1\%$ of its true value? (c) Why does (b) need more paths in relative terms than the standard deviation of $W(4)$ alone would suggest?
14. **(Application)** (a) With $\sigma = 0.40$, how many years of data are needed before the two-standard-deviation band for the average log return $R(t)$ has half-width 0.02? (b) Repeat with $\sigma = 0.15$, typical of a broad stock index. (c) An analyst proposes to shorten the required record by sampling prices every minute instead of every day. Explain, using the formula for $R(t)$, why this does not help.
15. **(Proof and computation)** (a) Using the laws of total expectation and total variance (conditioning on $N(t)$), prove that the compound Poisson process satisfies $E[Y(t)] = \lambda t E[J]$ and $\mathrm{Var}[Y(t)] = \lambda t E[J^2]$. (b) A log price follows $X(t) = \mu t + 0.15B(t) + Y(t)$, where crash-type jumps arrive at rate $\lambda = 4$ per year with mean $-0.03$ and standard deviation $0.05$. Find $E[Y(1)]$, $\mathrm{Var}[Y(1)]$, the annual volatility of $X$, and the drift $\mu$ that gives $E[X(1)] = 0.10$.
16. **(Proof and computation)** (a) For a Poisson process, prove directly that $P(S_1 \le s \mid N(T) = 1) = s/T$ for $0 \le s \le T$: given exactly one event, its time is uniform. (b) With $\lambda = 24$, compute $P(N(0.25) = 2 \mid N(1) = 6)$ and $E[N(0.25) \mid N(1) = 6]$. Does the answer depend on $\lambda$?
17. **(Proof)** (The Cauchy process.) Let $C$ be a Lévy process with $E[e^{iuC(t)}] = e^{-t|u|}$. (a) Show that the characteristic functions are consistent with clauses 2 and 3 of Definition 17.1, in the sense that $\phi_{s + t} = \phi_s\phi_t$. (b) Show that $C(t)/t$ has the same distribution as $C(1)$ for every $t > 0$. (c) Using the Cauchy distribution function $P(C(1) \le x) = \tfrac12 + \tfrac1\pi\arctan x$, show that $P(|C(t)| > t) = \tfrac12$ for every $t$. (d) Contrast (b) and (c) with the behaviour of $R(t)$ for Brownian motion with drift, and explain which hypothesis of Theorem 17.1 fails.

### Solutions

> **Solution 17.1**
>
> (a) Yes. $L(0) = 0$; $L(t) - L(s) = 3(t - s)$ is a constant depending only on $t - s$, equal to $L(t - s)$; constants are independent of everything; and $|L(t) - L(s)| = 3|t - s| < \epsilon$ once $s$ is close to $t$. A deterministic straight line is a (degenerate) Lévy process.
>
> (b) No. $L(0) = 0$, but increments are not stationary. Write $\Delta = B(s + h) - B(s)$, independent of $B(s)$. Then $B(s + h)^2 - B(s)^2 = 2B(s)\Delta + \Delta^2$, with variance $E[4B(s)^2\Delta^2] + E[4B(s)\Delta^3] + E[\Delta^4] - h^2 = 4sh + 0 + 3h^2 - h^2 = 4sh + 2h^2$, whereas $\mathrm{Var}[B(h)^2] = 3h^2 - h^2 = 2h^2$. For $s = h = 1$ these are 6 and 2.
>
> (c) Yes. $B(0) = 0$; $B(2t) - B(2s) \sim N(0, 2(t - s))$, the law of $B(2(t - s))$; disjoint time intervals map to disjoint intervals $(2s, 2t)$, so increments are independent; paths are continuous. It is a Brownian motion with diffusion coefficient 2.
>
> (d) No. For $s < 1$, $P(|D(1) - D(s)| > \tfrac12) = 1$, so continuity in probability fails at $t = 1$. (Stationarity also fails: $D(1) - D(0.5) = 1$ but $D(0.5) = 0$.)
>
> (e) Yes: Section 17.5, the compensated Poisson process.
>
> (f) No: $L(0) = 1 \ne 0$. (It is "1 plus a Lévy process", which is how price models are written, but the process itself fails clause 1.)
>
> (g) Yes, by Exercise 4: a sum of independent Lévy processes.

> **Solution 17.2**
>
> (a) $W(0.5) - W(0.25) \sim N(\mu \cdot 0.25, \sigma^2 \cdot 0.25) = N(0.075, 0.04)$, standard deviation 0.2.
>
> (b) $W(1) \sim N(0.3, 0.16)$, so $P(W(1) < 0) = \Phi((0 - 0.3)/0.4) = \Phi(-0.75) = 0.2266$.
>
> (c) $W(2) \sim N(0.6, 0.32)$, standard deviation $0.4\sqrt2 = 0.5657$. $P(W(2) > 1) = 1 - \Phi(0.4/0.5657) = 1 - \Phi(0.7071) = 0.2398$.
>
> (d) Drift does not affect covariances, so $\mathrm{Cov}[W(1), W(4)] = \sigma^2\min(1, 4) = 0.16$ (Exercise 9 with $v = \sigma^2$).

> **Solution 17.3**
>
> Over a quarter the count is $\mathrm{Poisson}(12 \times 0.25) = \mathrm{Poisson}(3)$.
>
> (a) $P(N(0.25) = 0) = e^{-3} = 0.0498$.
>
> (b) $P(N(0.25) \ge 2) = 1 - P(0) - P(1) = 1 - e^{-3} - 3e^{-3} = 1 - 4e^{-3} = 0.8009$.
>
> (c) $S_3 = T_1 + T_2 + T_3$ with independent exponential gaps of mean $1/12$ and variance $1/144$ (Theorem 17.3). So $E[S_3] = 3/12 = 0.25$ years and $\mathrm{Var}[S_3] = 3/144$, standard deviation $\sqrt3/12 = 0.1443$ years.
>
> (d) $N(0.5) \sim \mathrm{Poisson}(6)$, so $P(N(0.5) = 6) = e^{-6}6^6/720 = 0.1606$, the same number as in Worked example 17.2 because the mean is again 6.

> **Solution 17.4**
>
> Let $S = X + Y$. *Start:* $S(0) = 0 + 0 = 0$.
>
> *Independent increments.* Take disjoint intervals $(s_k, t_k)$, $k = 1, \ldots, n$, and put $a_k = X(t_k) - X(s_k)$, $b_k = Y(t_k) - Y(s_k)$. The $a_k$ are mutually independent (clause 3 for $X$), the $b_k$ are mutually independent (clause 3 for $Y$), and the whole family $(a_1, \ldots, a_n)$ is independent of $(b_1, \ldots, b_n)$ by the independence of the two processes. Together these imply that all $2n$ variables are mutually independent: the joint distribution factors as (law of the $a$'s)(law of the $b$'s) $= \prod_k(\text{law of } a_k)\prod_k(\text{law of } b_k)$. Grouping them into the pairs $(a_k, b_k)$, the sums $a_k + b_k$, which are functions of disjoint groups, are mutually independent.
>
> *Stationary increments.* $a_1 + b_1$ is the sum of two independent variables with the laws of $X(t_1 - s_1)$ and $Y(t_1 - s_1)$. The law of a sum of independent variables is determined by the two marginal laws (it is their convolution), and $X(t_1 - s_1) + Y(t_1 - s_1)$ is also such a sum, with the same marginals. So $S(t) - S(s)$ has the law of $S(t - s)$.
>
> *Continuity in probability.* If $|a + b| > \epsilon$ then $|a| > \epsilon/2$ or $|b| > \epsilon/2$, so $P(|S(t) - S(s)| > \epsilon) \le P(|X(t) - X(s)| > \epsilon/2) + P(|Y(t) - Y(s)| > \epsilon/2)$, and both terms tend to 0 as $s \to t$.
>
> *Application.* $\mu t + \sigma B(t)$ is Lévy (Theorem 17.2), the compound Poisson process is Lévy (Theorem 17.6) and they are independent by construction, so the jump diffusion is Lévy.

> **Solution 17.5**
>
> (a) By Exercise 4, $N_1 + N_2$ is a Lévy process, so it has independent increments and starts at 0. Its increment over $(s, t]$ is the sum of independent $\mathrm{Poisson}(\lambda_1(t - s))$ and $\mathrm{Poisson}(\lambda_2(t - s))$ counts, hence $\mathrm{Poisson}((\lambda_1 + \lambda_2)(t - s))$ by the MGF argument of Section 17.4. That is Definition 17.2 with rate $\lambda_1 + \lambda_2$.
>
> (b) Condition on $N(t) = n$: the number of large events is then binomial with $n$ trials and probability $p$. For $k \ge 0$,
>
> $P(\text{large count} = k) = \sum_{n \ge k}e^{-\lambda t}\frac{(\lambda t)^n}{n!}\binom{n}{k}p^k(1 - p)^{n - k} = e^{-\lambda t}\frac{(p\lambda t)^k}{k!}\sum_{n \ge k}\frac{((1 - p)\lambda t)^{n - k}}{(n - k)!}$.
>
> Here $\frac{(\lambda t)^n}{n!}\binom{n}{k} = \frac{(\lambda t)^k(\lambda t)^{n-k}}{k!\,(n - k)!}$ was used. The remaining sum is $e^{(1 - p)\lambda t}$, so the probability is $e^{-p\lambda t}(p\lambda t)^k/k!$: Poisson with mean $p\lambda t$.
>
> (c) Total rate $4 + 20 = 24$ per year by (a); large moves have rate $24/4 = 6$ per year by (b). Over a quarter the large count is $\mathrm{Poisson}(1.5)$, so $P(\text{none}) = e^{-1.5} = 0.2231$.

> **Solution 17.6**
>
> (a) Binomial: $(1 - 2/21)^{252} = 1.113 \times 10^{-11}$. Poisson: $e^{-24} = 3.775 \times 10^{-11}$. Both are negligible, but the ratio is about 3.4: the binomial is too thin in the tails, consistent with its smaller variance.
>
> (b) With $p = 24/2520$, $P(K_{2520} = 24) = 0.0815$ and the variance is $24(1 - 24/2520) = 23.77$. Compared with the $n = 252$ values $0.0853$ and $21.71$, both are much closer to the Poisson values $0.0812$ and 24. Making the slices ten times finer cuts the probability error from $0.0042$ to $0.0004$ and the variance error from $2.29$ to $0.23$: roughly proportional to $p = \lambda t/n$.

> **Solution 17.7**
>
> (a) $E[T] = \int_0^\infty t\lambda e^{-\lambda t}\,dt$. Integrate by parts with $u = t$, $dv = \lambda e^{-\lambda t}dt$, $v = -e^{-\lambda t}$: $E[T] = [-te^{-\lambda t}]_0^\infty + \int_0^\infty e^{-\lambda t}dt = 0 + 1/\lambda$. Similarly $E[T^2] = [-t^2e^{-\lambda t}]_0^\infty + \int_0^\infty 2te^{-\lambda t}dt = (2/\lambda)E[T] = 2/\lambda^2$, so $\mathrm{Var}[T] = 2/\lambda^2 - 1/\lambda^2 = 1/\lambda^2$. (The boundary terms vanish because exponentials beat polynomials.)
>
> (b) $\{T > a + b\}$ is contained in $\{T > a\}$, so $P(T > a + b \mid T > a) = P(T > a + b)/P(T > a) = e^{-\lambda(a + b)}/e^{-\lambda a} = e^{-\lambda b} = P(T > b)$.
>
> (c) Ten trading days are $10/252$ years. By (b), having waited 10 days is irrelevant: the probability is $e^{-24 \times 10/252} = e^{-0.9524} = 0.3858$. The median $m$ solves $e^{-\lambda m} = \tfrac12$, so $m = \ln 2/24$ years $= 0.6931 \times 252/24 = 7.28$ trading days.

> **Solution 17.8**
>
> (a) $W(t) \sim N(\mu t, \sigma^2t)$ and the normal MGF (Chapter 4) is $E[e^{uY}] = e^{um + \frac12u^2s^2}$ for $Y \sim N(m, s^2)$; with $m = \mu t$, $s^2 = \sigma^2t$ this is $\exp(t(\mu u + \tfrac12\sigma^2u^2))$. For $N(t) \sim \mathrm{Poisson}(\lambda t)$, Section 17.4 gives $\exp(\lambda t(e^u - 1))$. In both cases $M_t(u) = e^{t\kappa(u)}$ with $\kappa(u) = \mu u + \tfrac12\sigma^2u^2$ or $\lambda(e^u - 1)$, and $e^{(s + t)\kappa} = e^{s\kappa}e^{t\kappa}$.
>
> (b) $2^{N(t)} = e^{N(t)\ln 2}$, so with $u = \ln 2$, $e^u - 1 = 1$ and $E[2^{N(t)}] = e^{\lambda t}$. For $\lambda = 24$, $t = 1/12$: $e^2 = 7.389$.

> **Solution 17.9**
>
> For $s \le t$, $L(t) = L(s) + [L(t) - L(s)]$, and the bracket is independent of $L(s) = L(s) - L(0)$ (clause 3). So $\mathrm{Cov}[L(s), L(t)] = \mathrm{Cov}[L(s), L(s)] + \mathrm{Cov}[L(s), L(t) - L(s)] = \mathrm{Var}[L(s)] + 0 = vs$ by Theorem 17.1. By symmetry, for $s > t$ it is $vt$; in all cases $v\min(s, t)$.
>
> Poisson, $v = \lambda = 24$: $\mathrm{Cov}[N(0.25), N(1)] = 24 \times 0.25 = 6$. The variances are 6 and 24, so the correlation is $6/\sqrt{6 \times 24} = 6/12 = 0.5$. In general the correlation is $\sqrt{s/t}$, here $\sqrt{0.25} = 0.5$.

> **Solution 17.10**
>
> $\Delta t = 0.25$, $\mu\Delta t = 0.075$, $\sigma\sqrt{\Delta t} = 0.4 \times 0.5 = 0.2$. The increments $0.075 + 0.2Z_i$ are $0.175$, $-0.165$, $0.235$, $0.095$. Cumulative sums: $W(0.25) = 0.175$, $W(0.5) = 0.010$, $W(0.75) = 0.245$, $W(1) = 0.340$.
>
> GBM: $X = e^{W}$ gives $1.1912$, $1.0101$, $1.2776$, $1.4049$.
>
> Average log returns $R = W/t$: $0.175/0.25 = 0.700$, $0.010/0.5 = 0.020$, $0.245/0.75 = 0.3267$, $0.340/1 = 0.340$. Notice how erratic $R$ is at short horizons: 70% a year after one quarter, 2% after a half year.

> **Solution 17.11**
>
> Gaps $E_k = -\ln U_k/24$: $0.019918$, $0.079047$, $0.004390$, $0.046194$, $0.014270$, $0.124822$. Event times (cumulative sums): $S_1 = 0.019918$, $S_2 = 0.098965$, $S_3 = 0.103355$, $S_4 = 0.149549$, $S_5 = 0.163820$, $S_6 = 0.288642$.
>
> Counts: at $t = 0.05$, only $S_1$ has occurred, $N = 1$; at $0.10$, $S_1$ and $S_2 = 0.098965 \le 0.10$, $N = 2$; at $0.15$, also $S_3$ and $S_4 = 0.149549 \le 0.15$, $N = 4$; at $0.20$, also $S_5$, $N = 5$; at $0.25$, still $N = 5$.
>
> The sixth draw is needed to know that no further event occurs before $0.25$: after $S_5 = 0.1638$ we do not know $N(0.25)$ until we have generated a time beyond $0.25$. The algorithm stops at the first event time that exceeds the horizon. Notice the third gap, $0.0044$ years (about 1.1 trading days): short gaps are common for exponential waiting times.

> **Solution 17.12**
>
> (a) $P(K \ge 2) = 1 - P(0) - P(1) = 1 - e^{-\theta} - \theta e^{-\theta}$. Let $h(\theta) = \theta^2/2 - 1 + e^{-\theta}(1 + \theta)$. Then $h(0) = 0$ and $h'(\theta) = \theta + e^{-\theta} - e^{-\theta}(1 + \theta) = \theta(1 - e^{-\theta}) \ge 0$, so $h \ge 0$ for $\theta \ge 0$, which is the claim.
>
> (b) The expected number of such steps is $m\,P(K \ge 2)$ with $\theta = 24/m$. The bound gives $m\,\theta^2/2 = 288/m$, below 0.1 for $m > 2880$. The exact computation (searching over $m$) gives the smallest $m$ as $m = 2864$, where $m\,P(K \ge 2) = 0.099999$, while $m = 2863$ gives $0.100033$. The bound is slightly conservative because $P(K \ge 2) < \theta^2/2$.
>
> (c) Method 2 puts at most one event in a step, so it is wrong exactly on those steps; it needs $m$ in the thousands (about 11 steps per trading day) before the discrepancy is rare. Method 1 draws the true Poisson count per step, so steps with two events are simulated correctly, at any $m$.

> **Solution 17.13**
>
> (a) $W(4)$ has standard deviation $0.4 \times 2 = 0.8$. A 95% interval for the sample mean of $n$ paths has half-width $1.96 \times 0.8/\sqrt n$. Setting it equal to 0.01: $n = (1.96 \times 0.8/0.01)^2 = 24586.24$, so $n = 24587$ paths.
>
> (b) $E[X(4)] = e^{1.52} = 4.5722$; the target half-width is $0.045722$. $\mathrm{Var}[X(4)] = e^{2\mu t + \sigma^2t}(e^{\sigma^2t} - 1) = e^{3.04}(e^{0.64} - 1) = 18.741$, standard deviation $4.3291$. So $n = (1.96 \times 4.3291/0.045722)^2 = 34439.2$, i.e. $n = 34440$ paths.
>
> (c) The coefficient of variation of $X(4)$ is $\sqrt{e^{\sigma^2 t} - 1} = \sqrt{e^{0.64} - 1} = 0.947$: the lognormal's long right tail makes its standard deviation almost as large as its mean, so relative precision is expensive. Rare large paths carry much of the mean.

> **Solution 17.14**
>
> (a) $2\sigma/\sqrt t = 0.02$ gives $t = (2 \times 0.40/0.02)^2 = 40^2 = 1600$ years.
>
> (b) $t = (2 \times 0.15/0.02)^2 = 15^2 = 225$ years.
>
> (c) $R(t) = W(t)/t$ uses only the total change of the log price from 0 to $t$; all the intermediate observations cancel out of the sum of returns. Its variance is $\sigma^2/t$ whatever the sampling frequency. Information about the drift accumulates with calendar time, not with the number of observations. (Volatility is different: the sum of squared returns does use the intermediate data, Chapter 13.)

> **Solution 17.15**
>
> (a) Given $N(t) = n$, $Y(t) = J_1 + \cdots + J_n$, so $E[Y(t) \mid N(t)] = N(t)E[J]$ and $\mathrm{Var}[Y(t) \mid N(t)] = N(t)\mathrm{Var}[J]$ (independent jumps). Total expectation: $E[Y(t)] = E[N(t)]E[J] = \lambda tE[J]$. Total variance: $\mathrm{Var}[Y(t)] = E[\mathrm{Var}(Y \mid N)] + \mathrm{Var}(E[Y \mid N]) = \lambda t\mathrm{Var}[J] + (E[J])^2\mathrm{Var}[N(t)] = \lambda t\mathrm{Var}[J] + \lambda t(E[J])^2 = \lambda tE[J^2]$.
>
> (b) $E[J^2] = 0.05^2 + 0.03^2 = 0.0034$. $E[Y(1)] = 4 \times (-0.03) = -0.12$; $\mathrm{Var}[Y(1)] = 4 \times 0.0034 = 0.0136$. The Brownian and jump parts are independent, so $\mathrm{Var}[X(1)] = 0.15^2 + 0.0136 = 0.0225 + 0.0136 = 0.0361$, an annual volatility of $\sqrt{0.0361} = 0.19$. $E[X(1)] = \mu - 0.12 = 0.10$ gives $\mu = 0.22$: the diffusion drift must exceed the target by the expected annual jump loss.

> **Solution 17.16**
>
> (a) For $0 \le s \le T$, $\{S_1 \le s, N(T) = 1\} = \{N(s) = 1, N(T) - N(s) = 0\}$. By independent increments,
>
> $P(S_1 \le s \mid N(T) = 1) = \frac{\lambda s e^{-\lambda s}\cdot e^{-\lambda(T - s)}}{\lambda Te^{-\lambda T}} = \frac{s}{T}$,
>
> the distribution function of the uniform distribution on $[0, T]$.
>
> (b) By Theorem 17.4, given $N(1) = 6$, $N(0.25)$ is binomial with $n = 6$, $p = 0.25$: $P(N(0.25) = 2 \mid N(1) = 6) = \binom62(0.25)^2(0.75)^4 = 15 \times 0.0625 \times 0.31640625 = 0.2966$, and $E[N(0.25) \mid N(1) = 6] = 6 \times 0.25 = 1.5$. Neither depends on $\lambda$.

> **Solution 17.17**
>
> (a) $\phi_s(u)\phi_t(u) = e^{-s|u|}e^{-t|u|} = e^{-(s + t)|u|} = \phi_{s + t}(u)$. Since the characteristic function of a sum of independent variables is the product of their characteristic functions, an increment of length $t$ added to an independent increment of length $s$ has the law of an increment of length $s + t$, as stationarity plus independence require.
>
> (b) $E[e^{iuC(t)/t}] = \phi_t(u/t) = e^{-t|u|/t} = e^{-|u|} = \phi_1(u)$. Characteristic functions determine distributions, so $C(t)/t \overset{d}{=} C(1)$.
>
> (c) By (b), $P(|C(t)| > t) = P(|C(1)| > 1) = 1 - [F(1) - F(-1)] = 1 - \tfrac{2}{\pi}\arctan 1 = 1 - \tfrac2\pi\cdot\tfrac\pi4 = \tfrac12$. The interquartile range of $C(t)$ is $[-t, t]$: the spread grows in proportion to $t$.
>
> (d) For Brownian motion with drift, $R(t) = W(t)/t \sim N(\mu, \sigma^2/t)$ concentrates around $\mu$ as $t$ grows, and the spread of $W(t)$ grows like $\sqrt t$. For the Cauchy process the average never concentrates and the spread grows like $t$. Theorem 17.1 assumes $E[L(t)^2] < \infty$; for the Cauchy process even $E|C(t)|$ is infinite, so neither the theorem nor the law of large numbers applies.

## 17.13 Summary

A Lévy process is the continuous-time random walk: it starts at zero, and its increments over disjoint intervals are independent and have distributions that depend only on the length of the interval. Instead of continuous paths it requires only continuity in probability, which allows jumps at random times but forbids jumps at predictable ones. From these clauses alone, whenever second moments exist, means and variances grow linearly in time, so the square-root-of-time rule for volatility needs independence and stationarity, not normality.

Brownian motion with drift is the Lévy process with continuous paths; the Poisson process, which counts events arriving at rate $\lambda$, is the basic Lévy process made only of jumps. Its counts are Poisson, its waiting times are independent exponentials, and given the number of events their times are uniform. Compound Poisson processes give jumps of random size; added to Brownian motion they give the jump diffusion of Lecture 17, a Poisson mixture of normals whose fat tails are strongest at short horizons.

Because increments are independent and stationary, a Lévy path can be simulated exactly on a grid by summing independent increments. The course does this for Brownian motion, geometric Brownian motion and the average log return, whose slow convergence to the drift shows why expected returns are so hard to estimate; Problem Set 5 does it for Poisson paths, which can also be simulated through exponential waiting times.

- Definition 17.1: $L(0) = 0$; stationary increments; independent increments over disjoint intervals; continuity in probability.
- Theorem 17.1: $E[L(t)] = tE[L(1)]$ and $\mathrm{Var}[L(t)] = t\mathrm{Var}[L(1)]$ when second moments are finite; $\mathrm{Cov}[L(s), L(t)] = v\min(s, t)$.
- $W(t) = \mu t + \sigma B(t)$ and the Poisson process $N(t)$ are Lévy processes (Problem Set 5, Problems 1(a) and 2(a)).
- Poisson: $P(N(t) = k) = e^{-\lambda t}(\lambda t)^k/k!$; mean and variance $\lambda t$; gaps exponential with mean $1/\lambda$; $P(\text{jump in a window of length } h) = 1 - e^{-\lambda h} \le \lambda h$.
- Compound Poisson: $E[e^{uY(t)}] = \exp(\lambda t(M_J(u) - 1))$; cumulants $\lambda tE[J^n]$; excess kurtosis falls like $1/t$.
- Exact grid simulation: $\widehat W_i = \widehat W_{i-1} + \mu\Delta t + \sigma\sqrt{\Delta t}Z_i$; Poisson by $\mathrm{Poisson}(\lambda\Delta t)$ increments or exponential gaps $-\ln U/\lambda$; the Bernoulli shortcut has the wrong variance.
- GBM bands $e^{\mu t \pm 2\sigma\sqrt t}$ are quantiles; the median path is $e^{\mu t}$ and the mean $e^{\mu t + \sigma^2t/2}$; $R(t) = W(t)/t \sim N(\mu, \sigma^2/t)$.

## Sources

Course materials (MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Peter Kempthorne; [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/)):

- 18.642 Problem Set 5, Problems 1 and 2: the definition of a Lévy process (Definition 17.1), the definition of the Poisson process (Definition 17.2), the proofs that Brownian motion with drift and the Poisson process are Lévy processes (Theorems 17.2 and 17.5), and the simulation tasks with $T = 1$, $\mu = 0.30$, $\sigma = 0.40$, $\lambda = 24$, $m = 252$ (Sections 17.7 and 17.9). Exercises 2, 3, 10 and 11 are adapted from these problems.
- 18.642 Lecture 19, Part 2 notes, "Simulations of Brownian Motion": the R simulation of Brownian motion with drift ($T = 4$, $\mu = 0.30$, $\sigma = 0.40$, 252 increments per year, five and 50 paths), the mean and $\pm 2$ standard deviation curves, geometric Brownian motion $X(t) = e^{W(t)}$ and the cumulative average log return $R(t) = W(t)/t$ (Sections 17.7 and 17.8, Worked examples 17.5 to 17.7, Figures f17-1 to f17-3). Exercises 13 and 14 are adapted from this lecture.
- 18.642 Lecture 19, Part 1 notes, "Stochastic Calculus": the geometric Brownian motion slides with expected rate of return $\mu$ and the distribution of the continuously compounded return (notation caution in Section 17.8), and the summary slide of the simulation exercise.
- 18.642 Lecture 17, Part 1 notes, "Volatility Modeling": the Poisson jump diffusion model and its description as a Poisson mixture of Gaussian distributions with maximum-likelihood estimation by the EM algorithm (Section 17.6).
- Video transcript, 18.642 Lecture 19: the lecturer's discussion of the Poisson jump diffusion, its fitting by the EM algorithm with jumps as latent variables, and the finding that a high jump rate mainly captured heavier-than-normal tails (Sections 17.1 and 17.6).
- 18.642 Lecture 14, Part 1 notes, "Stochastic Processes I": Brownian motion with drift and its key properties, as used in Section 17.3 (developed in Chapter 12).

Supplementary references (beyond the course):

- K. Sato, *Lévy Processes and Infinitely Divisible Distributions*, Cambridge University Press, 1999: infinite divisibility, the Lévy–Khintchine formula and the Lévy–Itô decomposition (Section 17.2), the characterization of continuous Lévy processes (Section 17.3), stable processes (Section 17.10).
- R. Cont and P. Tankov, *Financial Modelling with Jump Processes*, Chapman & Hall/CRC, 2004: compound Poisson and jump-diffusion models, simulation of Lévy processes, and the failure of exact replication with jumps (Sections 17.6, 17.9 and 17.11).
- S. M. Ross, *Introduction to Probability Models*, Academic Press (any recent edition): the Poisson process, exponential interarrival times, conditional uniformity, superposition and thinning (Sections 17.4 and 17.5; Exercises 5 and 16).
- P. Glasserman, *Monte Carlo Methods in Financial Engineering*, Springer, 2003: exact simulation of Brownian motion on a grid, inverse-transform sampling, and Monte Carlo error (Sections 17.7 and 17.9).
- B. Mandelbrot, "The variation of certain speculative prices", *Journal of Business* 36 (1963), 394–419: stable models for price changes (Section 17.10).
- D. B. Madan and E. Seneta, "The variance gamma (V.G.) model for share market returns", *Journal of Business* 63 (1990), 511–524: the variance gamma process (Section 17.10).
