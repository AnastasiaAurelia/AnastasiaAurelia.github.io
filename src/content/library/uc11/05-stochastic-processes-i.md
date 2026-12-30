## 5.1 Will the price reach the target before the stop?

A trader buys a stock at \$50.00 and places two orders with the broker. One sells if the price rises to \$51.00 (a *take-profit*). The other sells if the price falls to \$49.00 (a *stop-loss*). Then she waits. Three questions decide whether this is a sensible plan. What is the chance that the price touches \$51 before \$49? How long, on average, will she wait? And how do the answers change if the stock has a slight upward tendency, say 52 up-moves for every 48 down-moves?

None of the tools of Chapter 4 answers these questions directly. Chapter 4 studied one random variable at a time: the price at a fixed horizon, its mean, its variance, its distribution. Here the horizon itself is random. The trade ends at the first moment the price path touches one of two levels, and that moment depends on the whole path, not on the price at any fixed date. We need a mathematics of *random paths*.

That mathematics is the theory of stochastic processes, and Lecture 5 of 18.642 opens it with two ideas that the rest of the course uses constantly. The first is the **martingale**, the precise version of a fair game: a process whose best forecast of tomorrow is today's value. The second is the **Markov chain**: a process whose future depends on the past only through the present state. Random walks are the common example of both. By the end of this chapter you will be able to answer the trader's questions exactly (Sections 5.9 and 5.10), compute how credit ratings migrate over several years (Section 5.13), and say precisely when a random-walk model for log prices is Markov, when it is a martingale, and when it favours the take-profit (Section 5.14).

The route follows the lecture. We define processes and random walks, with and without bias (Sections 5.2 to 5.4). We make "information available at time $n$" precise (Section 5.5), define martingales and meet the lecture's four examples (Section 5.6), prove that no betting scheme turns a fair game into a favourable one (Section 5.7), and introduce stopping times (Section 5.8). Those tools solve the gambler's ruin problem with almost no computation (Sections 5.9 and 5.10). Then we turn to Markov chains, transition matrices and their powers (Sections 5.11 to 5.13), and finish with the problem-set model of asset prices (Section 5.14).

## 5.2 Stochastic processes: sequences of random variables

### Processes, states and paths

A **stochastic process** in discrete time is a sequence of random variables

$$
X_0, X_1, X_2, \ldots
$$

written $\{X_n, n = 0, 1, 2, \ldots\}$ or simply $\{X_n\}$. The index $n$ is almost always time: trading days, five-minute intervals, years, or the number of bets placed so far. The set of values the $X_n$ can take is the **state space**. For a coin-tossing gambler's fortune it is the integers; for a credit rating it is the finite list AAA, AA, ..., D; for a log price it is the real line.

Two points of view on a process are useful, and you should be comfortable switching between them.

- *Many random variables.* For each fixed time $n$, $X_n$ is an ordinary random variable with a distribution, a mean and a variance, exactly as in Chapter 4.
- *One random path.* Run the experiment once and you observe a whole sequence of numbers $x_0, x_1, x_2, \ldots$, a *realisation* or *sample path*. The lecture writes $\omega$ for a single possible path and $\Omega$ for the set of all possible paths, so a process is a rule that turns each path $\omega$ into the numbers $X_0(\omega), X_1(\omega), \ldots$.

The two views answer different questions. "What is the distribution of the price on Friday?" is a question about one random variable. "Does the price touch \$51 before \$49?" is a question about the path. The trader's problem is of the second kind, and it is the reason we need processes at all.

The random variables of a process are generally *dependent*. Tomorrow's price is close to today's; next year's credit rating depends on this year's. The whole art of modelling is to choose a dependence structure that is realistic enough to be useful and simple enough to compute with. Random walks build dependence by adding independent pieces; Markov chains build it by letting each step depend on the current state only.

### Three kinds of convergence

The lecture's arguments repeatedly let $n \to \infty$. A sequence of random variables can "converge" in several senses, and the differences matter later in the chapter, so we fix them now. Let $Y_1, Y_2, \ldots$ be random variables and $Y$ another one.

- **In distribution:** $\lim_{n\to\infty} P(Y_n \le y) = P(Y \le y)$ at every $y$ where the CDF of $Y$ is continuous. Only the *distributions* settle down; the values themselves need not. Chapter 4 (Section 4.7) gave the practical test: if the moment-generating functions converge, $M_{Y_n}(t) \to M_Y(t)$ near $t = 0$, then $Y_n$ converges to $Y$ in distribution. The central limit theorem is a statement of this kind.
- **In probability:** for every $\varepsilon > 0$, $P(|Y_n - Y| > \varepsilon) \to 0$. Large deviations between $Y_n$ and $Y$ become rare. The law of large numbers is of this kind.
- **With probability 1** (also called *almost surely*): the set of paths $\omega$ on which the ordinary sequence of numbers $Y_n(\omega)$ converges to $Y(\omega)$ has probability 1. This is the strongest of the three and the one the lecture uses when it writes "w.p. 1" in the gambler's ruin argument.

Convergence with probability 1 implies convergence in probability, which implies convergence in distribution; neither implication reverses in general. A practical warning, which Section 5.9 will make concrete: even convergence with probability 1 of $Y_n$ to $Y$ does *not* by itself give $E[Y_n] \to E[Y]$. Expectations can escape to infinity on rare paths. Some extra control is needed, and the cleanest is a bound.

> **Theorem 5.1 (bounded and monotone convergence)**
>
> Suppose $Y_n \to Y$ with probability 1. (a) If there is a constant $c$ with $|Y_n| \le c$ for all $n$, then $E[Y_n] \to E[Y]$. (b) More generally, if $|Y_n| \le Z$ for all $n$ for some random variable $Z$ with $E[Z] < \infty$, then $E[Y_n] \to E[Y]$ (dominated convergence). (c) If $0 \le Y_1 \le Y_2 \le \cdots$, then $E[Y_n] \to E[Y]$, where the limit may be $+\infty$ (monotone convergence).

These are standard results of measure-theoretic probability, and we use them without proof; the course uses them implicitly at the same points. What matters is knowing *when* they are needed: every time we interchange a limit in $n$ with an expectation.

## 5.3 The simple random walk

### Definition

The simplest interesting process adds up independent coin flips. Let $X_1, X_2, \ldots$ be independent and identically distributed (i.i.d.) with

$$
P(X_i = +1) = P(X_i = -1) = \tfrac12 ,
$$

and set

$$
S_0 = 0, \qquad S_n = X_1 + X_2 + \cdots + X_n \quad (n \ge 1).
$$

The process $\{S_n\}$ is the **simple random walk**. The $X_i$ are its *steps* or *increments*: $S_n - S_{n-1} = X_n$. Picture a token on the integer line that starts at 0 and, every second, moves one place right or left according to a fair coin. Financially, $S_n$ is the net gain of a gambler who bets \$1 at even odds $n$ times, or a crude model of a price that moves one tick up or down per trade.

The lecture computes the first two moments from the step moments $E[X_i] = 0$ and $\mathrm{Var}(X_i) = E[X_i^2] - 0^2 = 1$. Expectation is linear, so

$$
E[S_n] = E[X_1] + \cdots + E[X_n] = 0 ,
$$

and the steps are independent, so the variance of the sum is the sum of the variances:

$$
\mathrm{Var}(S_n) = \mathrm{Var}(X_1) + \cdots + \mathrm{Var}(X_n) = n .
$$

The second line needs independence (uncorrelated steps would also do): in general $\mathrm{Var}(X_1 + X_2) = \mathrm{Var}(X_1) + \mathrm{Var}(X_2) + 2\,\mathrm{Cov}(X_1, X_2)$, and the covariance vanishes for independent steps.

### The exact distribution

We can do better than two moments. Suppose that among the first $n$ steps, $K$ are up-steps. Then $n - K$ are down-steps and

$$
S_n = K - (n - K) = 2K - n .
$$

The number of up-steps $K$ counts successes in $n$ independent trials with success probability $\tfrac12$, so $K$ is binomial: $P(K = j) = \binom{n}{j}2^{-n}$. Solving $k = 2j - n$ for $j = (n + k)/2$ gives

$$
P(S_n = k) = \binom{n}{\frac{n+k}{2}}\,2^{-n}, \qquad k \in \{-n, -n+2, \ldots, n-2, n\},
$$

and $P(S_n = k) = 0$ for every other $k$. Notice the **parity** restriction: $S_n$ has the same parity as $n$. After an even number of fair bets your net gain is even.

> **Worked example 5.1: four steps of a fair walk**
>
> For $n = 4$ the possible values are $-4, -2, 0, 2, 4$, corresponding to $K = 0, 1, 2, 3, 4$ up-steps. With $2^4 = 16$ equally likely paths:
>
> $P(S_4 = -4) = \binom40/16 = 1/16$, $P(S_4 = -2) = \binom41/16 = 4/16$, $P(S_4 = 0) = \binom42/16 = 6/16$, $P(S_4 = 2) = 4/16$, $P(S_4 = 4) = 1/16$.
>
> The probabilities add to $16/16 = 1$. Check the moments: $E[S_4] = (-4 \cdot 1 - 2 \cdot 4 + 0 + 2 \cdot 4 + 4 \cdot 1)/16 = 0$, and $E[S_4^2] = (16 \cdot 1 + 4 \cdot 4 + 0 + 4 \cdot 4 + 16 \cdot 1)/16 = 64/16 = 4$, so $\mathrm{Var}(S_4) = 4 - 0^2 = 4 = n$, as the general formula says.
>
> The most likely single value is 0, yet the walk is back at 0 after four steps only $6/16 = 37.5\%$ of the time.

### The square-root law

The standard deviation of $S_n$ is $\sqrt{n}$. That single fact governs the shape of every random-walk picture in this course. After 100 fair bets the typical net gain is of size $\sqrt{100} = 10$; after 10,000 bets it is of size 100, not 10,000. The walk wanders, but its typical distance from the start grows only like the square root of time.

The lecture shows paths of 100, 1,000 and 10,000 steps and then draws bands at $\pm 1$, $\pm 2$ and $\pm 3$ standard deviations, that is, the curves $\pm\sqrt{n}$, $\pm 2\sqrt{n}$ and $\pm 3\sqrt{n}$. Figure 5.1 reproduces that construction. As the lecturer remarks, the paths become very jagged as the number of steps grows, and this jagged shape is the one that Brownian motion will have in Chapter 12.

<!-- visual:f5-1 -->

Look at the figure with two questions in mind. First, the bands are parabolas lying on their side, because $\sqrt{n}$ grows ever more slowly; the fan of paths spreads quickly at first and then more and more slowly. Second, at any fixed time almost every path lies within the $\pm 2$ band and essentially all within $\pm 3$, which is what a normal distribution would predict. That is not a coincidence.

### The central limit theorem for the walk

The lecture appeals to the central limit theorem of Chapter 4: the distribution of $S_n$ at a large time is close to normal. For the simple walk we can prove it in a few lines with moment-generating functions, which is the method of Problem Set 2.

The MGF of one step is

$$
M_X(t) = E\big[e^{tX}\big] = \tfrac12 e^{t} + \tfrac12 e^{-t} = \cosh t .
$$

Because the steps are independent, the MGF of the sum is the product of the MGFs: $E[e^{tS_n}] = E[e^{tX_1}\cdots e^{tX_n}] = E[e^{tX_1}]\cdots E[e^{tX_n}] = (\cosh t)^n$. Now standardise. $Z_n = S_n/\sqrt{n}$ has mean 0 and variance 1, and its MGF is

$$
M_{Z_n}(t) = E\big[e^{(t/\sqrt{n})S_n}\big] = \Big(\cosh\frac{t}{\sqrt{n}}\Big)^n .
$$

Take logarithms. The Taylor series $\cosh x = 1 + x^2/2 + x^4/24 + \cdots$ and $\ln(1 + u) = u - u^2/2 + \cdots$ give $\ln\cosh x = x^2/2 - x^4/12 + \cdots$, so with $x = t/\sqrt{n}$:

$$
\ln M_{Z_n}(t) = n\ln\cosh\frac{t}{\sqrt{n}} = n\Big(\frac{t^2}{2n} - \frac{t^4}{12n^2} + \cdots\Big) = \frac{t^2}{2} - \frac{t^4}{12n} + \cdots \;\longrightarrow\; \frac{t^2}{2} .
$$

Hence $M_{Z_n}(t) \to e^{t^2/2}$, the MGF of the standard normal (Chapter 4, Section 4.7). By the convergence theorem for MGFs, $S_n/\sqrt{n}$ converges in distribution to $N(0, 1)$.

Numerical sanity check: for $t = 1$ and $n = 100$, $(\cosh 0.1)^{100} = 1.0050042^{100} \approx 1.6474$, while $e^{1/2} \approx 1.6487$. The ratio is $0.99917$, which is $e^{-1/1200}$: exactly the correction term $-t^4/(12n)$ with $t = 1$, $n = 100$. The gap shrinks like $1/n$.

> **Worked example 5.2: how far does a fair gambler drift in 100 bets?**
>
> Find $P(|S_{100}| \le 10)$ exactly and by the normal approximation.
>
> *Exactly.* $S_{100} = 2K - 100$ with $K \sim \text{Binomial}(100, \tfrac12)$, so $|S_{100}| \le 10$ means $-10 \le 2K - 100 \le 10$, i.e. $45 \le K \le 55$. Summing eleven binomial terms, $P(45 \le K \le 55) = 2^{-100}\sum_{j=45}^{55}\binom{100}{j} = 0.72875$ (to five decimals).
>
> *Normal approximation.* $S_{100}$ has mean 0 and standard deviation 10 and takes only even values. The values $-10, -8, \ldots, 10$ are best represented by the interval from $-11$ to $11$, halfway to the excluded neighbours $\pm 12$ (a *continuity correction*). So $P(|S_{100}| \le 10) \approx P(|Z| \le 11/10) = 2\Phi(1.1) - 1 = 0.72867$, where $\Phi$ is the standard normal CDF.
>
> The two answers agree to three decimals. About 73% of fair gamblers are within \$10 of where they started after 100 one-dollar bets, and about 27% are further away.

### The law of large numbers

The square-root law has a twin. Since $S_n$ is typically of size $\sqrt{n}$, the *average* step $S_n/n$ is typically of size $\sqrt{n}/n = 1/\sqrt{n}$, which tends to 0. Chebyshev's inequality makes this precise: for any random variable $Y$ with finite variance and any $c > 0$, $P(|Y - E[Y]| \ge c) \le \mathrm{Var}(Y)/c^2$. With $Y = S_n/n$, $E[Y] = 0$ and $\mathrm{Var}(Y) = n/n^2 = 1/n$:

$$
P\Big(\Big|\frac{S_n}{n}\Big| \ge \varepsilon\Big) \le \frac{1}{n\varepsilon^2} \;\longrightarrow\; 0 .
$$

So $S_n/n \to 0$ in probability: the (weak) law of large numbers. For $n = 10{,}000$ and $\varepsilon = 0.05$ the bound is $1/(10{,}000 \times 0.0025) = 0.04$; the true probability is far smaller, since $|S_{10000}| \ge 500$ is a five-standard-deviation event.

Keep both statements in mind. The gambler's *total* gain spreads out without bound (its standard deviation $\sqrt{n} \to \infty$) while the gain *per bet* concentrates at 0. Confusing the two is the root of the "gambler's fallacy" that a run of losses must soon be balanced by wins. It need not be: the walk has no memory, and the average returns to 0 only because the denominator $n$ grows.

## 5.4 Random walks with bias

### Up and down with unequal probabilities

Real games and real markets are rarely exactly fair. The lecture's **random walk with bias** keeps the $\pm 1$ steps but tilts the coin:

$$
P(X_n = +1) = p, \qquad P(X_n = -1) = q = 1 - p, \qquad 0 < p < 1 ,
$$

with the $X_n$ i.i.d. and $S_n = X_1 + \cdots + X_n$, $S_0 = 0$. If $p > \tfrac12$ the walk drifts upwards; if $p < \tfrac12$, downwards; $p = \tfrac12$ is the simple walk.

The step moments are $E[X_n] = p - q$ and $E[X_n^2] = p + q = 1$, so

$$
\mathrm{Var}(X_n) = 1 - (p - q)^2 = (1 - p + q)(1 + p - q) = (2q)(2p) = 4pq .
$$

Hence $E[S_n] = n(p - q)$ and $\mathrm{Var}(S_n) = 4npq$. The exact distribution follows exactly as before: $S_n = 2K - n$ with $K \sim \text{Binomial}(n, p)$.

### Problem Set 2's walk: steps that can be zero

Problem Set 2 generalises one step further and allows the walk to stand still:

$$
P(X_n = +1) = p, \qquad P(X_n = 0) = 1 - (p + q), \qquad P(X_n = -1) = q ,
$$

with $p > 0$, $q > 0$ and $p + q < 1$. This is a better model of a price observed at fixed clock intervals, where in some intervals nothing trades or the price does not change. The problem set observes that $p = q$ makes the steps symmetric about 0 while $p > q$ biases them upwards.

The step MGF is a sum over the three values:

$$
M_X(t) = E\big[e^{tX}\big] = p\,e^{t} + (1 - p - q)\,e^{0} + q\,e^{-t} = 1 - p - q + p e^{t} + q e^{-t} .
$$

Differentiate to get the moments (Chapter 4: $M_X'(0) = E[X]$ and $M_X''(0) = E[X^2]$): $M_X'(t) = pe^{t} - qe^{-t}$ and $M_X''(t) = pe^{t} + qe^{-t}$, so

$$
\mu = E[X] = p - q, \qquad E[X^2] = p + q, \qquad \sigma^2 = \mathrm{Var}(X) = p + q - (p - q)^2 .
$$

With $p + q = 1$ (no zero steps) this is $1 - (p - q)^2 = 4pq$ again, a useful check. For the walk, $M_{S_n}(t) = M_X(t)^n$ by independence, so $E[S_n] = n\mu$ and $\mathrm{Var}(S_n) = n\sigma^2$. Exercise 4 asks you to derive these carefully, and Exercise 13 completes Problem Set 2 by proving the central limit theorem $(S_n - n\mu)/\sqrt{n\sigma^2} \to N(0, 1)$ with the MGF method of Section 5.3.

### Drift versus noise

A biased walk is a sum of two very different pieces. Write

$$
S_n = n\mu + (S_n - n\mu) .
$$

The first piece is deterministic and grows like $n$. The second has mean 0 and standard deviation $\sigma\sqrt{n}$, so it grows like $\sqrt{n}$. For small $n$ the noise dominates and the bias is invisible; for large $n$ the drift dominates and the noise becomes a relatively thin band around the line $n\mu$. The crossover is where the drift equals two standard deviations of the noise:

$$
n\mu = 2\sigma\sqrt{n} \quad\Longleftrightarrow\quad n^\ast = \frac{4\sigma^2}{\mu^2} .
$$

For $p = 0.55$, $q = 0.45$ (no zero steps) we have $\mu = 0.10$, $\sigma^2 = 0.99$ and $n^\ast = 4 \times 0.99/0.01 = 396$ steps. Before roughly 400 bets a 55/45 edge is hard to tell from luck; after that, it is unmistakable. This is the statistician's version of the same fact: to detect a mean of size $\mu$ against noise of size $\sigma$ you need of order $(\sigma/\mu)^2$ observations, and halving the edge quadruples the sample needed.

The interactive below lets you see this. Set the up and down probabilities, the number of steps and the number of paths; the paths are drawn with the mean line $n\mu$ and the band $n\mu \pm 2\sigma\sqrt{n}$.

<!-- visual:i5-1 -->

Try these experiments. With $p = q = 0.5$ the band is symmetric about zero and every path is a simple walk. Raise $p$ to 0.55: for the first hundred steps the paths look no different, but by step 1,000 the band (centred at $100$, half-width $2\sqrt{990} \approx 63$) has lifted entirely above zero. Now set $p = 0.30$, $q = 0.20$: half of the steps are zero, the drift is still $0.10$ per step but the variance falls to $0.49$, so the crossover comes much earlier, at $n^\ast = 4 \times 0.49/0.01 = 196$.

### Calibrating a walk to a trading day

Problem Set 2 ends by using the walk as a model of intraday price dynamics: 78 five-minute steps cover the six and a half hours of the New York Stock Exchange session, and one asks which step size produces a given expected daily price change. Here is the same calculation with different numbers; Exercise 5 asks for the problem set's version.

> **Worked example 5.3: a one-minute walk for a trading day**
>
> Model a stock's price over the 390 one-minute intervals of a trading day as $P_0 + d\,S_{390}$, where $S_n$ is the three-valued walk with $p = 0.51$, $q = 0.47$ and $P(X = 0) = 0.02$, and $d > 0$ is the step size in dollars. Which $d$ gives an expected daily change of +\$0.78, and what is then the standard deviation of the daily change?
>
> *Step moments.* $\mu = p - q = 0.04$ and $\sigma^2 = p + q - (p - q)^2 = 0.98 - 0.0016 = 0.9784$.
>
> *Expected daily change.* $E[d\,S_{390}] = d \cdot 390\mu = d \cdot 15.6$. Setting $15.6\,d = 0.78$ gives $d = 0.05$: five-cent ticks.
>
> *Standard deviation.* $\mathrm{Var}(d\,S_{390}) = d^2 \cdot 390\sigma^2 = 0.0025 \times 381.576$, so the standard deviation is $0.05\sqrt{381.576} = 0.05 \times 19.534 = \$0.977$.
>
> The model's expected gain of 78 cents is small next to its 98-cent daily standard deviation, the familiar picture of an equity: a modest drift buried in substantial noise. By the central limit theorem the daily change is approximately normal, so a down day has probability about $\Phi(-0.78/0.977) = \Phi(-0.80) \approx 0.21$.

Two limitations of this model are worth stating now; Section 5.14 repairs the first. Adding a fixed dollar step lets the price become negative, and it treats a 5-cent move the same whether the stock costs \$5 or \$500. And independent steps leave no room for the volatility clustering that real intraday data show, a subject for Chapter 15's volatility models.

## 5.5 Information, filtrations and conditional expectation

### What is known at time n

A trading rule may use the prices observed so far, never the prices still to come. A forecast made on Monday evening may depend on Monday's close, not on Tuesday's. To say such things precisely the lecture introduces the **information set** $\mathcal{F}_n$: everything that can be determined from $X_1, X_2, \ldots, X_n$ (and $X_0$ when the process has one). Concretely, the lecture uses the working definition

$$
Y \in \mathcal{F}_n \quad\Longleftrightarrow\quad Y = f(X_1, X_2, \ldots, X_n) \ \text{for some function } f .
$$

Read "$Y \in \mathcal{F}_n$" as "$Y$ is known at time $n$": once you have seen the first $n$ values of the process, you can compute $Y$ exactly. The running maximum $\max(S_1, \ldots, S_n)$ is in $\mathcal{F}_n$; $S_{n+1}$ is not. An event belongs to $\mathcal{F}_n$ when its indicator does; the event "the walk has visited $+3$ by time $n$" is in $\mathcal{F}_n$, while "the walk will visit $+3$ some day" is not in any $\mathcal{F}_n$.

The lecture adds that $\mathcal{F}_n$ "includes set of all paths up to time $n$": in the path picture, knowing $\mathcal{F}_n$ means knowing which initial segment $(x_1, \ldots, x_n)$ the true path $\omega$ began with, but nothing about how it continues.

Information accumulates. Anything known at time $n$ is still known at time $n + 1$, so $\mathcal{F}_1 \subseteq \mathcal{F}_2 \subseteq \mathcal{F}_3 \subseteq \cdots$. An increasing sequence of information sets is called a **filtration**. The name is apt if you imagine information trickling in through a filter, one observation at a time. In measure-theoretic probability $\mathcal{F}_n$ is a $\sigma$-field, a collection of events closed under complements and countable unions; Chapter 12 uses that language for continuous time, where the lecture notes define the filtration of a process as the increasing family of $\sigma$-fields generated by its past. For discrete processes with countably many values, "functions of $X_1, \ldots, X_n$" is all you need.

### Conditional expectation given the past

For a random variable $Z$, the lecture writes $E[Z \mid X_1, \ldots, X_n] = E[Z \mid \mathcal{F}_n]$. This is the **best forecast of $Z$ given the information at time $n$**. It is not a number but a random variable: a function of $X_1, \ldots, X_n$ whose value, on each possible initial segment of the path, is the average of $Z$ over all the paths that begin with that segment. For discrete variables,

$$
E[Z \mid \mathcal{F}_n] = g(X_1, \ldots, X_n), \qquad g(x_1, \ldots, x_n) = E[Z \mid X_1 = x_1, \ldots, X_n = x_n] ,
$$

the ordinary conditional expectation of Chapter 4 computed for each possible history.

Four rules do all the work in this chapter. They hold whenever the expectations involved are finite.

1. *Linearity:* $E[aZ + bW \mid \mathcal{F}_n] = aE[Z \mid \mathcal{F}_n] + bE[W \mid \mathcal{F}_n]$ for constants $a$, $b$.
2. *Taking out what is known:* if $Y \in \mathcal{F}_n$, then $E[YZ \mid \mathcal{F}_n] = Y\,E[Z \mid \mathcal{F}_n]$; in particular $E[Y \mid \mathcal{F}_n] = Y$.
3. *Independence:* if $Z$ is independent of $(X_1, \ldots, X_n)$, then $E[Z \mid \mathcal{F}_n] = E[Z]$.
4. *Tower property:* if $m \le n$, then $E\big[E[Z \mid \mathcal{F}_n] \mid \mathcal{F}_m\big] = E[Z \mid \mathcal{F}_m]$, and $E\big[E[Z \mid \mathcal{F}_n]\big] = E[Z]$.

Each rule is the conditional version of something familiar. Rule 2 says that once you know $Y$ it behaves like a constant. Rule 3 says that information unrelated to $Z$ does not change the forecast. Rule 4 says that forecasting today what tomorrow's forecast will be gives today's forecast: if tomorrow's best guess could be predicted to be higher than today's, today's guess was not the best. The last form of rule 4 is the law of total expectation from Chapter 4: averaging the conditional averages over all histories gives the overall average.

> **Worked example 5.4: forecasts in a two-step walk**
>
> For the simple random walk, compute $E[S_2 \mid \mathcal{F}_1]$ and $E[S_2^2 \mid \mathcal{F}_1]$, first by enumeration and then with the rules.
>
> *Enumeration.* If $X_1 = +1$, then $S_2 \in \{2, 0\}$ with probability $\tfrac12$ each, so the conditional mean is $1$ and the conditional mean of $S_2^2$ is $(4 + 0)/2 = 2$. If $X_1 = -1$, then $S_2 \in \{0, -2\}$, conditional mean $-1$, conditional mean of $S_2^2$ equal to $(0 + 4)/2 = 2$. So $E[S_2 \mid \mathcal{F}_1] = S_1$ and $E[S_2^2 \mid \mathcal{F}_1] = 2 = S_1^2 + 1$ on both branches.
>
> *Rules.* $E[S_2 \mid \mathcal{F}_1] = E[S_1 \mid \mathcal{F}_1] + E[X_2 \mid \mathcal{F}_1] = S_1 + E[X_2] = S_1$ (rules 1, 2, 3). And $S_2^2 = S_1^2 + 2S_1X_2 + X_2^2$, so $E[S_2^2 \mid \mathcal{F}_1] = S_1^2 + 2S_1E[X_2] + E[X_2^2] = S_1^2 + 0 + 1$.
>
> *Tower check.* $E\big[E[S_2^2 \mid \mathcal{F}_1]\big] = E[S_1^2 + 1] = 1 + 1 = 2 = \mathrm{Var}(S_2)$, as it must be.

### Non-anticipating variables

A trading decision for period $n$ (from time $n - 1$ to time $n$) must be made at time $n - 1$. The lecture calls a sequence of random variables $\{A_n, n \ge 1\}$ **non-anticipating** with respect to $\{\mathcal{F}_n\}$ if

$$
A_n \in \mathcal{F}_{n-1} \quad\text{for every } n \ge 1 .
$$

So $A_1$ is a constant (or depends only on $X_0$), $A_2$ may depend on $X_1$, $A_3$ on $X_1$ and $X_2$, and so on. In the lecture's words, $A_n$ is "non-random given the information set of the first $n - 1$" observations. Think of $A_n$ as the number of shares held, or the size of the bet placed, during period $n$. Other books call such sequences *predictable* or *previsible*. The definition is the mathematical statement of "no peeking": a strategy that bought only on days before the price rose would need $A_n$ to depend on $X_n$, which non-anticipation forbids.

## 5.6 Martingales: the mathematics of a fair game

### Definition

The lecture defines a martingale relative to an underlying process $\{X_n\}$. Let $M_n = f_n(X_1, \ldots, X_n)$ for each $n$, so that $M_n \in \mathcal{F}_n$, and let $M_0$ be a finite constant. Then $\{M_n, n = 1, 2, \ldots\}$ is a **martingale** with respect to $\{X_n\}$ (equivalently, with respect to the filtration $\{\mathcal{F}_n\}$) if for all $n \ge 1$

$$
E\big[M_n \mid X_1, X_2, \ldots, X_{n-1}\big] = M_{n-1} \qquad\text{and}\qquad E\big[|M_n|\big] < \infty .
$$

The first condition is the heart of the matter: whatever has happened so far, the best forecast of the next value is the current value. If $M_n$ is your fortune in a game, the game is *fair* in the strongest sense: not merely fair on average from the start, but fair from every position you might find yourself in. The second condition is a technical guarantee that the expectations exist.

The lecturer ends Lecture 5 with the origin of the word: a martingale is a piece of horse tack that keeps the horse's head straight, and a martingale process "keeps looking straight" in the sense that its expected future level is always its last level. In Lecture 6 he describes the same idea as a "flatness in the martingale expectations": however wild the paths, the average of the paths not yet drawn equals the last point drawn.

An equivalent form is often easier to check. Since $M_{n-1} \in \mathcal{F}_{n-1}$, rule 2 gives $E[M_{n-1} \mid \mathcal{F}_{n-1}] = M_{n-1}$, so the martingale condition says the **increments** $D_n = M_n - M_{n-1}$ satisfy

$$
E\big[D_n \mid \mathcal{F}_{n-1}\big] = 0 .
$$

Each increment is unpredictable from the past: a fair bet.

> **Theorem 5.2 (basic properties of martingales)**
>
> Let $\{M_n\}$ be a martingale with respect to $\{\mathcal{F}_n\}$. Then (a) $E[M_{n+k} \mid \mathcal{F}_n] = M_n$ for all $n \ge 0$ and $k \ge 1$; (b) $E[M_n] = M_0$ for all $n$; (c) increments over non-overlapping periods are uncorrelated: $E[D_jD_k] = 0$ for $j < k$, provided the variances are finite.

**Proof.** (a) By induction on $k$. For $k = 1$ it is the definition. If it holds for $k$, then by the tower property $E[M_{n+k+1} \mid \mathcal{F}_n] = E\big[E[M_{n+k+1} \mid \mathcal{F}_{n+k}] \mid \mathcal{F}_n\big] = E[M_{n+k} \mid \mathcal{F}_n] = M_n$. (b) Take expectations in the definition: $E[M_n] = E\big[E[M_n \mid \mathcal{F}_{n-1}]\big] = E[M_{n-1}]$, and repeat down to $E[M_0] = M_0$. (c) $D_j \in \mathcal{F}_{k-1}$ because $j \le k - 1$, so by rules 4 and 2, $E[D_jD_k] = E\big[E[D_jD_k \mid \mathcal{F}_{k-1}]\big] = E\big[D_j\,E[D_k \mid \mathcal{F}_{k-1}]\big] = E[D_j \cdot 0] = 0$. ∎

Property (b) is constant expected value. It is necessary but *not* sufficient for a martingale: the process $M_n = nX_1$ with $E[X_1] = 0$ has $E[M_n] = 0$ for all $n$ but $E[M_2 \mid \mathcal{F}_1] = 2X_1 \ne X_1$. A martingale must be fair conditionally on every history, not just on average.

Beyond the course, two neighbouring names are useful. If "$=$" in the definition is replaced by "$\ge$", the process is a *submartingale* (a favourable game); with "$\le$", a *supermartingale* (an unfavourable one). The biased walk with $p > \tfrac12$ is a submartingale, since $E[S_n \mid \mathcal{F}_{n-1}] = S_{n-1} + (p - q) \ge S_{n-1}$. Every casino game is a supermartingale from the player's side.

### Example 1: sums of independent mean-zero steps

If $X_1, X_2, \ldots$ are independent with $E[X_n] = 0$ and $E|X_n| < \infty$, then $S_n = X_1 + \cdots + X_n$ is a martingale. Indeed $S_n = S_{n-1} + X_n$ with $S_{n-1} \in \mathcal{F}_{n-1}$ and $X_n$ independent of $\mathcal{F}_{n-1}$, so

$$
E[S_n \mid \mathcal{F}_{n-1}] = S_{n-1} + E[X_n] = S_{n-1} .
$$

Integrability holds because $E|S_n| \le E|X_1| + \cdots + E|X_n| < \infty$. The simple random walk is the special case of the lecture: Figure 5.1 shows martingale paths. Note that the steps need not be identically distributed; independence and mean zero are what matter.

### Example 2: the squared walk minus its variance

Let the $X_n$ be independent with mean 0 and common variance $\sigma^2$, and set $M_n = S_n^2 - n\sigma^2$. Expand the square:

$$
S_n^2 = (S_{n-1} + X_n)^2 = S_{n-1}^2 + 2S_{n-1}X_n + X_n^2 .
$$

Condition on $\mathcal{F}_{n-1}$. The first term is known; in the second, $S_{n-1}$ is known and comes out (rule 2) while $E[X_n \mid \mathcal{F}_{n-1}] = E[X_n] = 0$ (rule 3); in the third, $E[X_n^2 \mid \mathcal{F}_{n-1}] = E[X_n^2] = \sigma^2$. So

$$
E[M_n \mid \mathcal{F}_{n-1}] = S_{n-1}^2 + 0 + \sigma^2 - n\sigma^2 = S_{n-1}^2 - (n - 1)\sigma^2 = M_{n-1} .
$$

The square $S_n^2$ grows on average by exactly $\sigma^2$ per step; subtracting that deterministic growth leaves a fair game. Worked example 5.4 verified this for $n = 2$. The lecturer notes how different these paths look from the walk itself: for fixed $n$, $M_n \ge -n\sigma^2$, a hard floor, while the upside is unbounded. The skewed fan of quantiles on his slides is the visible consequence. This martingale will compute the expected duration of a game in Section 5.9.

### Example 3: products of independent mean-one factors

Now multiply instead of add. Let $X_1, X_2, \ldots$ be independent with $X_n \ge 0$ and $E[X_n] = 1$, and set $M_0 = 1$, $M_n = X_1X_2\cdots X_n$. Then $M_n = M_{n-1}X_n$ with $M_{n-1} \in \mathcal{F}_{n-1}$, so

$$
E[M_n \mid \mathcal{F}_{n-1}] = M_{n-1}E[X_n] = M_{n-1} .
$$

This is the model of wealth when, each period, you stake your whole fortune on a gamble that multiplies it by a random factor of mean 1. The lecture's example has $P(X_n = 1.5) = P(X_n = 0.5) = \tfrac12$: win 50% or lose 50% with equal probability. It is a fair game. It is also a disaster.

> **Worked example 5.5: a fair game that ruins almost everyone**
>
> With the factors $1.5$ and $0.5$, describe the wealth $M_{50}$ after 50 rounds, starting from $M_0 = 1$.
>
> *Mean.* $E[M_{50}] = 1$, by Theorem 5.2(b).
>
> *Distribution.* If $K$ rounds are won, $M_{50} = 1.5^K\,0.5^{50-K} = 3^K\,0.5^{50}$, with $K \sim \text{Binomial}(50, \tfrac12)$. You end up ahead ($M_{50} \ge 1$) only if $3^K \ge 2^{50}$, that is $K \ge 50\ln 2/\ln 3 = 31.55$, so $K \ge 32$. Hence $P(M_{50} \ge 1) = P(K \ge 32) = 0.0325$. About 97% of players lose money.
>
> *Typical outcome.* The median of $K$ is 25, so the median wealth is $1.5^{25}\,0.5^{25} = 0.75^{25} = 0.00075$: the typical player has lost 99.9% of the stake.
>
> *Why.* Take logarithms: $\ln M_{50} = \sum_{i=1}^{50}\ln X_i$ is a random walk with step mean $E[\ln X] = \tfrac12\ln 1.5 + \tfrac12\ln 0.5 = \tfrac12\ln 0.75 = -0.1438$. The log walk drifts down, so by the law of large numbers $M_n$ collapses towards 0 with probability approaching 1, at the typical rate $e^{-0.1438} = \sqrt{0.75} = 0.866$ per round. The mean stays at 1 only because of rare enormous winners: the single path with $K = 50$ has wealth $1.5^{50} \approx 6.4 \times 10^{8}$.

<!-- visual:f5-2 -->

Figure 5.2 makes the point visually. It plots 100 paths on a logarithmic scale, with the constant mean $E[M_n] = 1$ as a horizontal line and the median $0.75^{n/2}$ as a falling one. The lecturer draws exactly this lesson from his 10- and 100-path pictures: a few paths reach 5 or 10 times the starting wealth, yet "with moderate or even high probability" a player loses almost everything. For an investor the lesson is that the expected value of a multiplicative bet is not the quantity to maximise when you reinvest everything; the expected *logarithm* governs what happens to almost every path. Chapter 4's lognormal distribution is the continuous version of this picture.

### Example 4: the exponential martingale

The last example manufactures martingales from moment-generating functions. Let $Y_1, Y_2, \ldots$ be i.i.d. with MGF $\varphi(\lambda) = E[e^{\lambda Y_n}]$, finite at the fixed value $\lambda$ we use. Define the factors

$$
X_n = \frac{e^{\lambda Y_n}}{\varphi(\lambda)} , \qquad E[X_n] = \frac{\varphi(\lambda)}{\varphi(\lambda)} = 1 .
$$

They are independent, positive, with mean 1, so Example 3 applies to their product:

$$
M_n = X_1\cdots X_n = \frac{\exp\big(\lambda\sum_{i=1}^{n}Y_i\big)}{\varphi(\lambda)^n} = \frac{e^{\lambda S_n}}{\varphi(\lambda)^n}, \qquad S_n = Y_1 + \cdots + Y_n ,
$$

is a martingale for every fixed $\lambda$. This family is often called *Wald's martingale*. Its most useful member is the lecture's **special case**: if some $\lambda_0 \ne 0$ satisfies $\varphi(\lambda_0) = 1$, the denominator disappears and

$$
M_n = e^{\lambda_0 S_n}
$$

is a martingale. A function of the walk alone, with no time-dependent correction, keeps a fair expectation. Section 5.10 uses this to solve the biased gambler's ruin problem, and Section 5.14 to analyse a log-price model.

## 5.7 Martingale transforms: no strategy beats a fair game

### Trading gains as a transform

Suppose $M_n$ is the price of an asset at time $n$ and you hold $A_n$ units of it during period $n$, chosen at time $n - 1$. Your gain in period $n$ is $A_n(M_n - M_{n-1})$, and your cumulative position, starting from the value $M_0$, is

$$
\tilde{M}_n = M_0 + A_1(M_1 - M_0) + A_2(M_2 - M_1) + \cdots + A_n(M_n - M_{n-1}), \qquad n \ge 1 .
$$

The lecture calls $\{\tilde{M}_n\}$ the **martingale transform** of $\{M_n\}$ by $\{A_n\}$. The lecturer explicitly suggests reading $A_n$ as "how we might invest for the $n$-th trading period" using the first $n - 1$ observations. In continuous time the same sum becomes the stochastic integral of Chapter 20, which is why the transform is worth understanding now.

> **Theorem 5.3 (martingale transform theorem)**
>
> Let $\{M_n\}$ be a martingale with respect to $\{\mathcal{F}_n\}$ and let $\{A_n, n \ge 1\}$ be non-anticipating with respect to $\{\mathcal{F}_n\}$ and bounded, in the sense that for each $n$ there is a constant $c_n$ with $|A_n| \le c_n$ (the constants may grow with $n$). Then the transform $\{\tilde{M}_n\}$ is a martingale with respect to $\{\mathcal{F}_n\}$.

**Proof.** First, $\tilde{M}_n \in \mathcal{F}_n$, because it is built from $M_0, \ldots, M_n$ and $A_1, \ldots, A_n$, all known at time $n$. Integrability: if $|A_k| \le c_k$, then $E|\tilde{M}_n| \le |M_0| + \sum_{k=1}^{n}c_k\big(E|M_k| + E|M_{k-1}|\big) < \infty$. This is where boundedness is used. For the martingale property, $\tilde{M}_n - \tilde{M}_{n-1} = A_n(M_n - M_{n-1})$ and $A_n \in \mathcal{F}_{n-1}$, so by rule 2

$$
E\big[\tilde{M}_n - \tilde{M}_{n-1} \mid \mathcal{F}_{n-1}\big] = A_n\,E\big[M_n - M_{n-1} \mid \mathcal{F}_{n-1}\big] = A_n \cdot 0 = 0 . \qquad\blacksquare
$$

The proof is two lines, and its content is the slogan of the section: **if the game is fair, no non-anticipating betting scheme makes it unfair.** By Theorem 5.2(b), $E[\tilde{M}_n] = M_0$ for every $n$: varying your stake with the history, doubling after losses, stopping after a lucky run (Section 5.8 shows this too is a transform), none of it changes the expected outcome at any fixed horizon. The non-anticipation hypothesis is essential. If you could choose $A_n = \mathrm{sign}(M_n - M_{n-1})$, using the period's outcome, every term would be $|M_n - M_{n-1}| \ge 0$ and you would win steadily; that is exactly what "looking into the future" means.

Two remarks for finance. In an efficient market, Chapter 3's no-arbitrage condition says that discounted prices are martingales under the risk-neutral probabilities; Theorem 5.3 then says no self-financing trading strategy can have a positive expected discounted gain under those probabilities, a first glimpse of the fundamental theorem of asset pricing. And the fine print matters: Exercise 17 analyses the doubling strategy, whose stakes are bounded at each fixed time (so the theorem applies and every $E[\tilde{M}_n]$ is 0) but not uniformly in time, and shows that the fairness of a *fixed* horizon does not survive a limit in which the horizon, the stakes and the credit needed all grow without bound.

## 5.8 Stopping times and the stopping-time theorem

### Random times that do not look ahead

Our trader's position ends at a random time: the first time the price touches \$51 or \$49. The defining feature of such a time is that, at each moment, you know whether it has happened yet. The lecture formalises this. Let $\{X_n, n = 0, 1, \ldots\}$ be a process with filtration $\mathcal{F}_n$ generated by $(X_0, \ldots, X_n)$. A random variable $\tau$ with values in $\{0, 1, 2, \ldots\} \cup \{\infty\}$ is a **stopping time** if

$$
\{\tau \le n\} \in \mathcal{F}_n \quad\text{for every } 0 \le n < \infty .
$$

In the path language of the lecture: for each path $\omega$ and each time $n$, the indicator $\mathbf{1}(\tau(\omega) \le n)$ is 0 or 1 and can be computed from the first $n$ observations. Either we know the specific time $\tau(\omega)$, because it has already happened, or we know that $\tau(\omega) > n$. The value $\tau = \infty$ is allowed because some paths may never stop.

An equivalent condition is $\{\tau = n\} \in \mathcal{F}_n$ for every $n$, because $\{\tau = n\} = \{\tau \le n\} \setminus \{\tau \le n - 1\}$ and conversely $\{\tau \le n\}$ is the union of $\{\tau = k\}$ for $k \le n$.

Examples for the random walk $S_n$:

- *Hitting times are stopping times.* $\tau = \min\{n : S_n = +A \text{ or } S_n = -B\}$ is one: $\{\tau \le n\}$ is the event that some $S_k$ with $k \le n$ equals $A$ or $-B$, which the first $n$ steps decide. (By convention $\min\emptyset = \infty$.)
- *Fixed times* $\tau = 7$ are stopping times, trivially.
- *The minimum and maximum of two stopping times are stopping times,* since $\{\sigma \wedge \tau \le n\} = \{\sigma \le n\} \cup \{\tau \le n\}$ and $\{\sigma \vee \tau \le n\} = \{\sigma \le n\} \cap \{\tau \le n\}$. Here $a \wedge b = \min(a, b)$ and $a \vee b = \max(a, b)$.
- *Non-examples.* "The last time before $n = 10$ that the walk is at 0" is not a stopping time: at time 4 you cannot know whether the visit at time 4 is the last. "The time at which the walk reaches its maximum over the first 10 steps" fails for the same reason. A trader who could sell at such times would be selling at the top with hindsight.

### Stopped processes and truncation

Given a stopping time $\tau$, the lecture defines the value of the process at the stopping time,

$$
X_\tau = \sum_{n=0}^{\infty} X_n\,\delta_{\tau, n}, \qquad \delta_{\tau, n} = \begin{cases} 1 & \text{if } \tau = n\\ 0 & \text{otherwise,}\end{cases}
$$

which picks out, on each path, the value at the random time $\tau$; it is defined on paths where $\tau < \infty$. Because $\tau$ may be infinite, or very large, the lecture also uses the **truncated stopping time** $n \wedge \tau = \min(n, \tau)$. For a fixed finite $n$ this is never larger than $n$, so $X_{n \wedge \tau}$ is always defined, and it is known at time $n$ (measurable with respect to $\mathcal{F}_m$ for $m \ge n$), though not necessarily before. The process $\{X_{n \wedge \tau}, n \ge 0\}$ is the **stopped process**: it follows $X$ until time $\tau$ and then freezes at $X_\tau$.

> **Theorem 5.4 (stopping-time theorem)**
>
> If $\{M_n, n \ge 0\}$ is a martingale with respect to $\{\mathcal{F}_n\}$ and $\tau$ is a stopping time, then the stopped process $\{M_{n \wedge \tau}, n \ge 0\}$ is also a martingale with respect to $\{\mathcal{F}_n\}$. In particular $E[M_{n \wedge \tau}] = M_0$ for every $n$.

**Proof.** Following the lecture, we show that the stopped process is a martingale transform. Define

$$
A_k = \mathbf{1}(\tau \ge k) = 1 - \mathbf{1}(\tau \le k - 1), \qquad k \ge 1 .
$$

Since $\{\tau \le k - 1\} \in \mathcal{F}_{k-1}$, each $A_k$ is known at time $k - 1$: the sequence is non-anticipating, and it is bounded (by 1). In words, $A_k = 1$ means "still playing during period $k$", and whether you are still playing is decided by what happened before period $k$. Now compute the transform. The indicator $A_k$ equals 1 exactly for $k = 1, \ldots, n \wedge \tau$, so the sum telescopes:

$$
M_0 + \sum_{k=1}^{n} A_k(M_k - M_{k-1}) = M_0 + \sum_{k=1}^{n \wedge \tau}(M_k - M_{k-1}) = M_{n \wedge \tau} .
$$

(If $\tau = 0$ the sum is empty and both sides equal $M_0$.) By Theorem 5.3, $\{M_{n \wedge \tau}\}$ is a martingale, and Theorem 5.2(b) gives $E[M_{n \wedge \tau}] = M_0$. ∎

The lecture's slide writes the middle expression as $M_\tau\mathbf{1}(\tau \le n - 1) + M_n\mathbf{1}(\tau \ge n)$, which is the same thing: if the game stopped before $n$ you hold $M_\tau$, otherwise $M_n$.

> **Worked example 5.6: stopping when you are ahead, checked by hand**
>
> Let $S_n$ be the simple random walk and $\tau = \min\{n : S_n = 1\}$, "quit as soon as you are \$1 up". Verify $E[S_{3 \wedge \tau}] = 0$ by listing all eight paths of three steps.
>
> If $X_1 = +1$ (probability $\tfrac12$), you stop at once with $S_{3 \wedge \tau} = 1$; the four paths beginning with $+1$ contribute $\tfrac12 \times 1$. If $X_1 = -1$: the path $(-1, +1, +1)$ reaches 1 at time 3, value $1$; $(-1, +1, -1)$ ends at $-1$; $(-1, -1, +1)$ ends at $-1$; $(-1, -1, -1)$ ends at $-3$. Each has probability $\tfrac18$.
>
> $E[S_{3 \wedge \tau}] = \tfrac12(1) + \tfrac18(1 - 1 - 1 - 3) = \tfrac12 - \tfrac12 = 0$.
>
> The strategy wins \$1 with probability $\tfrac12 + \tfrac18 = \tfrac58$, but its losses, when they come, are larger. Fairness survives. Notice, though, that as the horizon $n$ grows the probability of having stopped at $+1$ approaches 1 (Section 5.9 shows why), while $E[S_{n \wedge \tau}]$ stays 0. Somewhere a subtlety is hiding; Section 5.9 finds it.

## 5.9 Gambler's ruin for a fair game

### The problem

You have a bankroll of $B$ dollars and your opponent has $A$ dollars, where $A$ and $B$ are positive integers. You bet \$1 at a time at even odds until one of you is broke. Let $S_n$ be your net gain after $n$ bets, a simple random walk, and let

$$
\tau = \min\{n : S_n = +A \ \text{or}\ S_n = -B\}
$$

be the time the game ends. At $\tau$ either you have won your opponent's entire bankroll ($S_\tau = +A$) or you have lost yours ($S_\tau = -B$). The lecture calls this the **gambler's ruin problem** and asks for $P(S_\tau = +A)$ and $E[\tau]$. (The slide's heading reads "Solve for $P(\tau = +A)$"; in Lecture 6 a student asked about it and the lecturer confirmed that $P(S_\tau = +A)$ is meant.) The same mathematics answers the trader of Section 5.1 if prices move in one-cent ticks: with the take-profit 100 ticks up and the stop 100 ticks down, $A = B = 100$.

### Step 1: the game ends

> **Lemma 5.5 (the game ends, and quickly)**
>
> For the random walk with $P(X_n = +1) = p > 0$ (fair or biased), $P(\tau < \infty) = 1$ and $E[\tau] < \infty$.

**Proof.** Split time into consecutive blocks of $L = A + B$ steps. If all $L$ steps of a block are up-steps, the walk climbs $A + B$ levels during that block; since it started the block somewhere in $[-B, A]$, it must reach $+A$ within the block, if it has not stopped already. Each block is all-up with probability $p^{L} > 0$, and different blocks use different, independent steps. So the game survives the first $k$ blocks only if none of them was all-up:

$$
P(\tau > kL) \le (1 - p^{L})^k .
$$

This tends to 0, so $P(\tau = \infty) \le P(\tau > kL)$ for every $k$ forces $P(\tau = \infty) = 0$. For the mean, use $E[\tau] = \sum_{m \ge 0}P(\tau > m)$ (valid for any random variable with values in $\{0, 1, 2, \ldots\}$) and group the terms in blocks: $E[\tau] \le \sum_{k \ge 0} L\,P(\tau > kL) \le L\sum_{k \ge 0}(1 - p^{L})^k = L/p^{L} < \infty$. ∎

The bound is crude (for $A = B = 10$ and $p = \tfrac12$ it gives $20 \times 2^{20}$, about 21 million, against the true value 100 found below), but finiteness is all we need.

### Step 2: the probability of winning

The walk $S_n$ is a martingale (Example 1) and $\tau$ is a stopping time, so by Theorem 5.4 the stopped walk is a martingale and

$$
E[S_{n \wedge \tau}] = E[S_0] = 0 \quad\text{for every } n .
$$

Now let $n \to \infty$. On every path with $\tau < \infty$, which by Lemma 5.5 is a set of probability 1, $S_{n \wedge \tau} = S_\tau$ as soon as $n \ge \tau$; so $S_{n \wedge \tau} \to S_\tau$ with probability 1. Moreover $|S_{n \wedge \tau}| \le \max(A, B)$ for all $n$, because the stopped walk never leaves $[-B, A]$. Bounded convergence (Theorem 5.1(a)) lets us pass to the limit inside the expectation:

$$
E[S_\tau] = \lim_{n\to\infty}E[S_{n \wedge \tau}] = 0 .
$$

But $S_\tau$ takes only two values: $S_\tau = A\cdot\mathbf{1}(S_\tau = A) - B\cdot\mathbf{1}(S_\tau = -B)$. Taking expectations and writing $P_A = P(S_\tau = A)$, so that $P(S_\tau = -B) = 1 - P_A$:

$$
0 = A\,P_A - B\,(1 - P_A) \quad\Longrightarrow\quad P_A = \frac{B}{A + B} .
$$

### Step 3: the expected duration

Example 2 with $\sigma^2 = 1$ says $M_n = S_n^2 - n$ is a martingale, so by Theorem 5.4, $E[S_{n \wedge \tau}^2 - (n \wedge \tau)] = 0$, i.e.

$$
E\big[S_{n \wedge \tau}^2\big] = E[n \wedge \tau] \quad\text{for every } n .
$$

Let $n \to \infty$ on both sides. On the left, $S_{n \wedge \tau}^2 \le \max(A^2, B^2)$ and converges to $S_\tau^2$, so bounded convergence gives $E[S_\tau^2]$. On the right, $n \wedge \tau$ increases to $\tau$, so monotone convergence gives $E[\tau]$. Therefore

$$
E[\tau] = E\big[S_\tau^2\big] = A^2\,\frac{B}{A + B} + B^2\,\frac{A}{A + B} = \frac{AB(A + B)}{A + B} = AB .
$$

The lecture's slide phrases the justification as "$M_{n \wedge \tau} \le \max(A^2, B^2) + \tau$, bounded r.v."; strictly, $\max(A^2, B^2) + \tau$ is not bounded but it is *integrable* by Lemma 5.5, which is what dominated convergence (Theorem 5.1(b)) needs. Either route gives the same answer.

> **Theorem 5.6 (gambler's ruin, fair game)**
>
> For the simple random walk started at 0 with absorbing levels $+A$ and $-B$, $P(S_\tau = +A) = \dfrac{B}{A + B}$ and $E[\tau] = AB$.

The lecturer reads the two formulas in gambling terms. If $A = B$, the chance is $\tfrac12$, by symmetry. If your bankroll $B$ is much larger than your opponent's $A$, your chance of taking all their money approaches 1: with fair odds, the bigger bankroll has the advantage. And the expected length of the game is the product of the two bankrolls.

> **Worked example 5.7: a small player against a larger one**
>
> You have \$20, your opponent \$80, and you bet \$1 per round at fair odds. Then $B = 20$, $A = 80$.
>
> The probability that you take the opponent's \$80 is $B/(A + B) = 20/100 = 0.2$, and the probability that you are ruined is $0.8$.
>
> Expected number of rounds: $E[\tau] = AB = 80 \times 20 = 1600$.
>
> Check fairness: your expected final gain is $0.2 \times 80 + 0.8 \times (-20) = 16 - 16 = 0$, as $E[S_\tau] = 0$ requires. The game is fair in money but very unequal in the *probability* of ruin: you lose four times out of five, and win big the fifth time.

### A cross-check by first-step analysis

Lecture 6 mentions that before martingales this problem was solved "by brute force" with *first-step analysis*. For the fair case it is short enough to do here, and it confirms the answer. Let $h(k)$ be the probability of hitting $+A$ before $-B$ when the walk starts at $k \in \{-B, \ldots, A\}$. Condition on the first step: from an interior $k$ the walk moves to $k \pm 1$ with probability $\tfrac12$ each and then starts afresh (the steps are independent), so

$$
h(k) = \tfrac12 h(k + 1) + \tfrac12 h(k - 1), \qquad -B < k < A, \qquad h(-B) = 0,\ h(A) = 1 .
$$

The equation says $h(k + 1) - h(k) = h(k) - h(k - 1)$: the increments of $h$ are constant, so $h$ is a straight line through $(-B, 0)$ and $(A, 1)$, namely $h(k) = (k + B)/(A + B)$. At $k = 0$ this is $B/(A + B)$, in agreement with Theorem 5.6.

### When stopping is not allowed to change the expectation, and when it does

Return to Worked example 5.6: $\tau_1 = \min\{n : S_n = 1\}$, with no lower barrier. Letting $B \to \infty$ in Theorem 5.6, the probability of reaching $+1$ before $-B$ is $B/(1 + B) \to 1$, so $P(\tau_1 < \infty) = 1$: a fair gambler who keeps playing is *certain* eventually to be \$1 ahead. Then $S_{\tau_1} = 1$ with probability 1 and

$$
E[S_{\tau_1}] = 1 \ne 0 = \lim_{n\to\infty}E[S_{n \wedge \tau_1}] .
$$

Which step of our argument fails? The stopped walk is no longer bounded below, so bounded convergence does not apply; the limit and the expectation cannot be interchanged. And $E[\tau_1] = \lim_{B\to\infty} 1 \cdot B = \infty$: the certain \$1 takes, on average, forever, and requires unlimited credit along the way. The lesson is precise. $E[M_\tau] = M_0$ is guaranteed when the stopped process is bounded (or dominated by an integrable variable) and $\tau < \infty$ with probability 1; without such conditions it can fail. Fair games can be beaten only by players with infinite time and infinite credit.

## 5.10 Gambler's ruin with bias

### A martingale for an unfair game

Now let $P(X_n = +1) = p$ and $P(X_n = -1) = q = 1 - p$ with $p \ne \tfrac12$. The walk $S_n$ is no longer a martingale, so Step 2 above fails. Lecture 6 recalls that the textbook solution by first-step analysis is "quite complex", and that martingales give it "pretty elegantly". The trick is Example 4: find a function of $S_n$ that *is* a martingale.

The MGF of a step is

$$
\varphi(\lambda) = E\big[e^{\lambda X_n}\big] = pe^{\lambda} + qe^{-\lambda} .
$$

We want $\lambda_0 \ne 0$ with $\varphi(\lambda_0) = 1$. Write $x = e^{\lambda}$ and multiply $px + q/x = 1$ by $x$: $px^2 - x + q = 0$, a quadratic with roots

$$
x = \frac{1 \pm \sqrt{1 - 4pq}}{2p} = \frac{1 \pm |p - q|}{2p} ,
$$

using $1 - 4pq = (p + q)^2 - 4pq = (p - q)^2$. The two roots are $x = (1 + (p - q))/(2p) = 2p/(2p) = 1$ and $x = (1 - (p - q))/(2p) = 2q/(2p) = q/p$ (or the same two in the other order if $p < q$). The root $x = 1$ is $\lambda = 0$, useless; the other gives

$$
e^{\lambda_0} = \frac{q}{p}, \qquad \lambda_0 = \ln\frac{q}{p} .
$$

The lecture's plot of $\varphi$ for $p = 0.8$ marks $\lambda_0 = \ln(0.2/0.8) = \ln 0.25 = -1.386$. The picture explains why a second root must exist: $\varphi$ is convex, $\varphi(0) = 1$, and its slope at 0 is $\varphi'(0) = E[X] = p - q$. If $p > q$ the curve leaves height 1 upwards to the right, so on the left it must dip below 1 and come back up (it tends to $\infty$ as $\lambda \to -\infty$), crossing 1 again at a negative $\lambda_0$.

With this $\lambda_0$, Example 4's special case says

$$
M_n = e^{\lambda_0 S_n} = \Big(\frac{q}{p}\Big)^{S_n}
$$

is a martingale. You can check it directly: $E[(q/p)^{X_n}] = p(q/p) + q(p/q) = q + p = 1$.

### Solving for the hitting probability

Write $r = q/p$. The stopped martingale $r^{S_{n \wedge \tau}}$ has expectation $r^0 = 1$ for every $n$ (Theorem 5.4). It is bounded, since $S_{n \wedge \tau} \in [-B, A]$ keeps it between $r^{-B}$ and $r^{A}$, and $\tau < \infty$ with probability 1 by Lemma 5.5. Bounded convergence gives $E[r^{S_\tau}] = 1$:

$$
1 = r^{A}\,P_A + r^{-B}\,(1 - P_A) .
$$

Solve for $P_A$: $P_A(r^{A} - r^{-B}) = 1 - r^{-B}$, and multiplying numerator and denominator by $r^{B}$,

$$
P(S_\tau = +A) = \frac{1 - r^{-B}}{r^{A} - r^{-B}} = \frac{r^{B} - 1}{r^{A+B} - 1}, \qquad r = \frac{q}{p} .
$$

This is the lecture's formula. Three checks.

- *Symmetric barriers.* If $A = B$, then $r^{2A} - 1 = (r^{A} - 1)(r^{A} + 1)$ and $P_A = 1/(1 + r^{A})$.
- *The fair limit.* As $p \to \tfrac12$, $r \to 1$ and both numerator and denominator tend to 0. Since $r^{m} - 1 \approx m(r - 1)$ for $r$ near 1, $P_A \to B(r - 1)/\big((A + B)(r - 1)\big) = B/(A + B)$, recovering Theorem 5.6.
- *First-step analysis.* The function $h(k) = (r^{k+B} - 1)/(r^{A+B} - 1)$ satisfies $h(-B) = 0$, $h(A) = 1$ and $h(k) = ph(k + 1) + qh(k - 1)$: substituting, $pr^{k+1+B} + qr^{k-1+B} = r^{k+B}(pr + q/r) = r^{k+B}(q + p) = r^{k+B}$, and the constants satisfy $p(-1) + q(-1) = -1$. So $h(0)$ is our answer.

### The expected duration with bias

This part goes slightly beyond the lecture slides but uses only the chapter's tools. The process $S_n - n(p - q)$ is a martingale (its steps $X_n - (p - q)$ are independent with mean 0; Example 1). Stopping it, $E[S_{n \wedge \tau}] = (p - q)\,E[n \wedge \tau]$ for every $n$. Letting $n \to \infty$ (bounded convergence on the left, monotone on the right) gives **Wald's identity** $E[S_\tau] = (p - q)\,E[\tau]$, so

$$
E[\tau] = \frac{E[S_\tau]}{p - q} = \frac{A\,P_A - B\,(1 - P_A)}{p - q}, \qquad p \ne q .
$$

> **Worked example 5.8: a 53% edge**
>
> Take $p = 0.53$, $q = 0.47$ and $A = B = 10$, the lecture's value of $p$ with equal bankrolls.
>
> $r = 0.47/0.53 = 0.886792$ and $r^{10} = 0.30076$. With equal barriers $P_A = 1/(1 + r^{10}) = 1/1.30076 = 0.7688$.
>
> $E[S_\tau] = 10(0.7688) - 10(0.2312) = 5.376$, so $E[\tau] = 5.376/0.06 = 89.6$ bets.
>
> Compare the fair game: $P_A = 0.5$ and $E[\tau] = 100$. A 3-point edge per bet, nearly invisible in any single bet, turns into a 77% chance of winning the match. Over a longer match with $A = B = 30$ the probability rises to $1/(1 + r^{30}) = 0.9735$. Bias accumulates over distance, while luck averages out.

<!-- visual:f5-3 -->

Figure 5.3 reproduces the lecture's contour plot of $P(S_\tau = +A)$ for $p = 0.53$ over $1 \le A, B \le 30$. Read it along a diagonal $A = B$: the probability climbs from $0.53$ at $A = B = 1$ to above $0.97$ at $A = B = 30$. Read it vertically: for fixed $A$, a bigger bankroll $B$ pushes the probability towards 1, because a favourable walk that is hard to ruin must eventually climb. In fact, for $p > q$ and any fixed $A$, $P_A \to 1$ as $B \to \infty$ (since $r < 1$, $r^{B} \to 0$ and $P_A \to (0 - 1)/(0 - 1) = 1$).

For the unfavourable side the conclusion is grim. If $p < q$ then $r > 1$, and as $B \to \infty$, $P_A = (r^{B} - 1)/(r^{A+B} - 1) \to r^{-A} = (p/q)^{A}$. Against a house with an edge, the chance of *ever* getting $A$ dollars ahead, however large your bankroll, is at most $(p/q)^{A}$. For American roulette betting on red, $p = 18/38$ and $p/q = 0.9$: the chance of ever being \$50 ahead with \$1 bets is at most $0.9^{50} \approx 0.005$.

We can now answer the trader of Section 5.1, in a deliberately crude model where the price moves one cent per trade. Her take-profit and stop are each 100 ticks away, so $A = B = 100$. With fair ticks, $P_A = \tfrac12$ and the expected wait is $E[\tau] = 100 \times 100 = 10{,}000$ trades. With a 52/48 tilt, $r = 0.48/0.52$, $r^{100} \approx 0.00033$, so $P_A = 1/(1 + r^{100}) \approx 0.9997$ and $E[\tau] = 100(2P_A - 1)/0.04 \approx 2498$ trades. The near-certainty is the real lesson: an edge of a few percent *per tick*, compounded over a hundred ticks, would be overwhelming, and traders exploiting it would soon erase it. In a liquid market the fair-game answer, one half, is the sensible benchmark.

The interactive below lets you explore both formulas. It plots the whole function $h(k)$, the probability of reaching $+A$ before $-B$ from each starting point $k$, so that you can see its shape change from a straight line ($p = \tfrac12$) to a curve that is nearly flat at 1 (or 0) away from the barrier.

<!-- visual:i5-2 -->

Things to try: with $p = 0.5$, $A = 5$, $B = 15$, the readouts are $P_A = 0.75$ and $E[\tau] = 75$. Lower $p$ to $0.47$: $P_A$ falls to $0.504$, and the expected duration to $82.2$. Then set $A = B = 50$ at $p = 0.47$ and watch $P_A$ collapse to about $0.0025$: in an unfavourable game, long matches are almost certainly lost. Exercise 11 turns this into advice about bet sizes.

## 5.11 Markov processes and Markov chains

### The future depends on the past only through the present

The second big idea of Lecture 5 is a different simplification of dependence. In Lecture 6's words, with a Markov process "the future depends on the past only through the last value of the past": it does not matter how the process arrived at its current value, only what that value is.

The lecture's general definition covers discrete time ($t \in \{0, 1, 2, \ldots\}$) and continuous time ($t \ge 0$). A process $\{X_t\}$ is a **Markov process** if for any times $u < s < t$, given the value $X_s = x_s$, the value $X_t$ is independent of $X_u$ (and in fact of the whole earlier history, as the formula below says). In distributional form,

$$
\big[X_t \mid X_0 = x_0, X_1 = x_1, \ldots, X_s = x_s\big] \;\stackrel{d}{=}\; \big[X_t \mid X_s = x_s\big] ,
$$

where $\stackrel{d}{=}$ means "has the same probability distribution as" (the lecture marks this with a starred equivalence sign).

When the state space is finite or countable we can label the states $S = \{0, 1, 2, \ldots\}$, and in discrete time $T = \{0, 1, 2, \ldots\}$ the process is a **discrete-time Markov chain**. The Markov property then reads

$$
P\big(X_{n+1} = j \mid X_0 = i_0, \ldots, X_{n-1} = i_{n-1}, X_n = i\big) = P\big(X_{n+1} = j \mid X_n = i\big)
$$

for all states $i_0, \ldots, i_{n-1}, i, j$ and all times $n$ (whenever the conditioning event has positive probability).

An analogy: a board game in which your next move depends only on the square you occupy and a roll of the dice. To predict the rest of the game you need to know where your token is now, not the route it took. The analogy breaks, usefully, in one place: in a real game you might remember that an opponent tends to play aggressively after a loss. Memory of that kind is not Markov in the current square, but Section 5.13 shows how to restore the Markov property by enlarging the state to include it.

### Random walks are Markov chains

The random walk $S_n$ is a Markov chain on the integers. Given the history, $S_{n+1} = S_n + X_{n+1}$ with $X_{n+1}$ independent of everything before, so

$$
P(S_{n+1} = j \mid S_0, \ldots, S_{n-1}, S_n = i) = P(X_{n+1} = j - i) = \begin{cases} p & j = i + 1\\ q & j = i - 1\\ 0 & \text{otherwise.}\end{cases}
$$

The gambler's ruin game is the same chain on the finite set $\{-B, \ldots, A\}$, except that the end states are **absorbing**: once the walk reaches $-B$ or $A$ it stays there with probability 1.

Markov and martingale are different properties, and neither implies the other. The biased walk is Markov but not a martingale. Conversely, a martingale whose step sizes depend on more of the history than the current value is not Markov; Exercise 9 builds one. Both properties are useful simplifications, and a fair random walk happens to have both.

### Transition probabilities and the transition matrix

The **one-step transition probabilities** are

$$
P_{i,j}^{n,n+1} = P(X_{n+1} = j \mid X_n = i), \qquad i, j \in S,\ n \in T .
$$

Lecture 6 stresses that these, together with the initial probabilities $p_i = P(X_0 = i)$, *completely specify* the distribution of the process. The general case lets the transition probabilities change with time $n$, which is complex; the case used throughout the course is the **stationary** (or time-homogeneous) one, in which they do not depend on $n$:

$$
P_{i,j}^{n,n+1} = P_{i,j} \quad\text{for all } n .
$$

Arrange them in the **transition probability matrix** $P = \|P_{i,j}\|$, with row $i$ listing the probabilities of moving *from* $i$ to each state $j$. Its two defining properties are

$$
P_{i,j} \ge 0 \ \text{for all } i, j, \qquad \sum_{j} P_{i,j} = 1 \ \text{for every } i .
$$

The second says that from any state the chain must go somewhere: each row is a probability distribution. A matrix with these properties is called *stochastic* (or row-stochastic).

> **Warning: rows or columns?**
>
> The Lecture 5 slides put the current state in the row and the next state in the column, so rows sum to 1. Lecture 2 and Problem Set 1, which Chapter 2 follows (Section 2.12), use the transpose: there $A_{i,j} = P(X_t = i \mid X_{t-1} = j)$ and the columns sum to 1. The two conventions describe the same chain, with $A = P^{\mathsf T}$. In this chapter we use the lecture's row convention throughout; distributions are then *row* vectors multiplied on the right, $p^{(n)} = p^{(n-1)}P$, while Chapter 2 writes column vectors multiplied on the left, $\vec{u}_t = A\vec{u}_{t-1}$. Transposing one equation gives the other.

### The probability of a path

> **Theorem 5.7 (path probabilities of a Markov chain)**
>
> For a Markov chain with stationary transition matrix $P$ and initial probabilities $p_i = P(X_0 = i)$, the probability of every path is the product of the initial probability and the transition probabilities along it: $P(X_0 = i_0, X_1 = i_1, \ldots, X_n = i_n) = p_{i_0}\,P_{i_0,i_1}\,P_{i_1,i_2}\cdots P_{i_{n-1},i_n}$.

**Proof.** By induction on $n$; the case $n = 0$ is the definition of $p_{i_0}$. For the step, write $E$ for the event $\{X_0 = i_0, \ldots, X_{n-1} = i_{n-1}\}$. The lecture's argument uses three facts in turn. Joint probability equals marginal times conditional:

$$
P(E, X_n = i_n) = P(E)\,P(X_n = i_n \mid E) .
$$

The Markov property replaces the conditioning on the whole history by conditioning on the last state: $P(X_n = i_n \mid E) = P(X_n = i_n \mid X_{n-1} = i_{n-1})$. Stationarity identifies that probability as $P_{i_{n-1},i_n}$. So $P(E, X_n = i_n) = P(E)\,P_{i_{n-1},i_n}$, and the induction hypothesis expresses $P(E)$ as the product up to $P_{i_{n-2},i_{n-1}}$. (If $P(E) = 0$ both sides are 0.) ∎

Any probability about the chain is a sum of such path probabilities, which is the precise sense in which $p$ and $P$ "completely specify" the process.

## 5.12 Multi-step transitions and the Chapman–Kolmogorov equation

### n-step probabilities are matrix powers

The **$n$-step transition probabilities** are

$$
P_{i,j}^{(n)} = P(X_{m+n} = j \mid X_m = i), \qquad n = 1, 2, \ldots ,
$$

which in the stationary case do not depend on the starting time $m$. Collect them in the matrix $P^{(n)} = \|P_{i,j}^{(n)}\|$, and set $P_{i,j}^{(0)} = \delta_{i,j}$ (1 if $i = j$, 0 otherwise), so $P^{(0)} = I$.

> **Theorem 5.8 (n-step transition probabilities)**
>
> The $n$-step transition probabilities of a stationary Markov chain satisfy $P_{i,j}^{(n)} = \sum_{k} P_{i,k}\,P_{k,j}^{(n-1)}$, that is, $P^{(n)} = P\,P^{(n-1)}$, and therefore $P^{(n)} = P \times P \times \cdots \times P = P^n$, the $n$-th matrix power.

**Proof.** The lecture's method is **first-step analysis**: split according to where the chain goes on its first step. By the law of total probability over the value $k$ of $X_1$,

$$
\begin{aligned}
P_{i,j}^{(n)} = P(X_n = j \mid X_0 = i) &= \sum_{k} P(X_n = j, X_1 = k \mid X_0 = i)\\
&= \sum_{k} P(X_1 = k \mid X_0 = i)\,P(X_n = j \mid X_1 = k, X_0 = i)\\
&= \sum_{k} P(X_1 = k \mid X_0 = i)\,P(X_n = j \mid X_1 = k)\\
&= \sum_{k} P_{i,k}\,P(X_{n-1} = j \mid X_0 = k) = \sum_{k} P_{i,k}\,P_{k,j}^{(n-1)} .
\end{aligned}
$$

The second line is "joint equals marginal times conditional", the third is the Markov property (given $X_1$, the earlier value $X_0$ is irrelevant to the future). Our definition of the property looked one step ahead, so here is why it also covers $X_n$: by Theorem 5.7, summing path probabilities over the intermediate states $i_2, \ldots, i_{n-1}$ gives $P(X_0 = i, X_1 = k, X_n = j) = p_iP_{i,k}\,R$, where $R = \sum P_{k,i_2}P_{i_2,i_3}\cdots P_{i_{n-1},j}$ involves only $k$ and $j$. Summing over $i$ gives $P(X_1 = k, X_n = j) = P(X_1 = k)\,R$. Dividing, $P(X_n = j \mid X_1 = k, X_0 = i) = R = P(X_n = j \mid X_1 = k)$ for every $i$. The fourth line is stationarity (going from $k$ to $j$ in $n - 1$ steps has the same probability whether we start the clock at time 1 or time 0). In matrix form the sum over $k$ is the $(i, j)$ entry of the product $P\,P^{(n-1)}$. Since $P^{(0)} = I$, induction gives $P^{(1)} = P$, $P^{(2)} = P^2$, and in general $P^{(n)} = P^n$. ∎

The same argument, splitting at an intermediate time $m$ instead of at time 1, proves the **Chapman–Kolmogorov equation**

$$
P_{i,j}^{(m+n)} = \sum_{k} P_{i,k}^{(m)}\,P_{k,j}^{(n)}, \qquad P^{(m+n)} = P^{(m)}P^{(n)} ,
$$

which says: to go from $i$ to $j$ in $m + n$ steps, go somewhere in $m$ steps and from there to $j$ in $n$ steps. Exercise 14 asks for the proof. For matrix powers it is the familiar law $P^{m+n} = P^mP^n$; the probability content is that the law holds.

Each $P^n$ is again a stochastic matrix. Its entries are non-negative, being sums of products of non-negative numbers, and its rows sum to 1: if $\mathbf{1}$ is the column of ones, the row-sum condition is $P\mathbf{1} = \mathbf{1}$, so $P^n\mathbf{1} = P^{n-1}(P\mathbf{1}) = P^{n-1}\mathbf{1} = \cdots = \mathbf{1}$.

### The distribution at time n

The lecture's last general formula gives the marginal distribution of $X_n$. Condition on the initial state:

$$
p_k^{(n)} = P(X_n = k) = \sum_{j} P(X_0 = j)\,P(X_n = k \mid X_0 = j) = \sum_{j} p_j\,P_{j,k}^{(n)} .
$$

With $p^{(n)} = (p_0^{(n)}, p_1^{(n)}, \ldots)$ as a row vector, this is

$$
p^{(n)} = p^{(0)}P^n = p^{(n-1)}P .
$$

Computing distributions of a Markov chain is repeated vector–matrix multiplication, which is why Chapter 2's eigenvalue machinery applies.

> **Worked example 5.9: the side of the next order, in row form**
>
> Problem Set 1's two-state chain for the side of successive market orders (state 1 = Buy, state 2 = Sell) has a Buy followed by a Buy with probability 0.8 and a Sell followed by a Buy with probability 0.3. In the row convention $P = \begin{bmatrix} 0.8 & 0.2\\ 0.3 & 0.7\end{bmatrix}$. Row 1 of $P^2$ is $(0.8(0.8) + 0.2(0.3),\ 0.8(0.2) + 0.2(0.7)) = (0.70, 0.30)$ and row 2 is $(0.3(0.8) + 0.7(0.3),\ 0.3(0.2) + 0.7(0.7)) = (0.45, 0.55)$, so $P^2 = \begin{bmatrix} 0.70 & 0.30\\ 0.45 & 0.55\end{bmatrix}$.
>
> Starting from a Buy, $p^{(0)} = (1, 0)$, so $p^{(1)} = (0.8, 0.2)$ and $p^{(2)} = (0.7, 0.3)$, the first row of $P^2$. Continuing, $p^{(3)} = (0.7(0.8) + 0.3(0.3),\ 0.7(0.2) + 0.3(0.7)) = (0.65, 0.35)$, then $(0.625, 0.375)$ and $(0.6125, 0.3875)$. These are exactly the numbers in the R output printed in Problem Set 1 (computed there as $A^t\vec{u}_0$ with $A = P^{\mathsf T}$).
>
> The probabilities approach $(0.6, 0.4)$. Chapter 2 (Sections 2.12 and 2.14) explains why: $P$ has eigenvalues $1$ and $0.5$, and $\pi = (0.6, 0.4)$ is the **stationary distribution**, the row vector with $\pi P = \pi$. Check: $(0.6 \times 0.8 + 0.4 \times 0.3,\ 0.6 \times 0.2 + 0.4 \times 0.7) = (0.6, 0.4)$. The distance from the limit halves at each step: $P(X_n = \text{Buy} \mid X_0 = \text{Buy}) = 0.6 + 0.4(0.5)^n$, which gives $0.6125$ at $n = 5$.

## 5.13 Markov chains in finance: credit ratings and up/down days

The lecture closes with two applications: the migration of credit ratings, and a Markov chain model for the daily up and down moves of Apple (AAPL) stock.

### Credit ratings

Rating agencies such as Standard and Poor's grade the creditworthiness of borrowers on a letter scale. The slide lists AAA (highest grade), AA (high grade), A (upper medium), BBB (medium), which together form the *investment grade*, then the *speculative grade* BB (lower medium), B (speculative), CCC (poor standing), CC (highly speculative), C (lowest quality, no interest), and finally D (default). Ratings are continuously updated for corporate bonds and for sovereign debt. As the lecturer explains, the rating matters because it sets the interest rate at which a company can borrow: lenders want a high rate and a low risk of default, and a better rating means a lower rate.

A rating that evolves from year to year is naturally modelled as a Markov chain whose states are the rating classes, with D absorbing. The slide shows a one-year migration table from S&P's 2019 annual default and rating-transition study. Reading from it, the lecturer remarks that AAA issuers in that table had only a 43% chance of remaining AAA after one year, with very small probabilities of falling as far as B or below, and that CCC issuers had a 41% chance of an upgrade to B, a 32% chance of staying CCC and almost a 20% chance of default. Treat these spoken figures with caution: the slide table is an image we cannot inspect, and published S&P studies typically report a much higher one-year retention rate for AAA issuers than 43%, so the quoted numbers may refer to a different cut of the data or be a misreading. We use them only to show what a migration table looks like, never as data. We do not reproduce the copyrighted table. Instead we use a small matrix of our own to show how such a table is used.

> **Worked example 5.10: an illustrative rating chain**
>
> *Author-built illustration, not market data.* Group ratings into four states: IG (investment grade), HY (high yield, BB and B), CCC (CCC and below) and D (default). Suppose the one-year transition matrix, with rows and columns in the order IG, HY, CCC, D, is $P = \begin{bmatrix} 0.92 & 0.07 & 0.005 & 0.005\\ 0.05 & 0.85 & 0.06 & 0.04\\ 0.01 & 0.15 & 0.60 & 0.24\\ 0 & 0 & 0 & 1\end{bmatrix}$.
>
> Each row sums to 1, and the last row makes D absorbing.
>
> *A path.* For a bond rated IG today, the probability of the path IG, HY, CCC over the next two years is $P_{\mathrm{IG,HY}}P_{\mathrm{HY,CCC}} = 0.07 \times 0.06 = 0.0042$, by Theorem 5.7.
>
> *Two years.* The HY row of $P^2$ is row 2 of $P$ times $P$: $(0.05, 0.85, 0.06, 0.04)\,P = (0.0891,\ 0.7350,\ 0.08725,\ 0.08865)$.
>
> For instance the D entry is $0.05(0.005) + 0.85(0.04) + 0.06(0.24) + 0.04(1) = 0.00025 + 0.034 + 0.0144 + 0.04 = 0.08865$.
>
> *Cumulative default.* Because D is absorbing, "in state D at year $n$" is the same event as "defaulted at some time up to year $n$", so the cumulative default probability from state $i$ is simply $(P^n)_{i,\mathrm{D}}$. From HY it is 4% after one year and 8.865% after two, not $2 \times 4\% = 8\%$: part of the extra comes from bonds that first slide to CCC, where the default rate is six times higher.

<!-- visual:f5-4 -->

Figure 5.4 shows the chain as a diagram and plots $(P^n)_{i,\mathrm{D}}$ for $n = 1, \ldots, 10$ and each starting rating. The ten-year cumulative default probabilities are about 17% from IG, 42% from HY and 72% from CCC. The curves bend for two opposite reasons: from IG the curve bends upward at first, because bonds must migrate down before they default, while from CCC it bends downward, because the bonds that survive are increasingly those that have been upgraded.

Every curve eventually climbs to 1. The states IG, HY and CCC **communicate** (each can be reached from each, possibly in several steps; the lecturer uses this term for his stock-price chain), but none of them can be reached from D, and D can be reached from all of them. Since D is absorbing, the only stationary distribution is $\pi = (0, 0, 0, 1)$ and $P^n$ converges to the matrix whose every row is $\pi$. Over a long enough horizon, in this model, every issuer defaults. The time scale is what matters: in this illustrative chain the expected time to default is about 33 years from IG, 22 from HY and 12 from CCC (Exercise 16 shows how to compute these).

The model's assumptions deserve the same scrutiny as its numbers. Stationarity assumes the migration probabilities are the same in recessions and booms, which is hard to believe. The Markov property assumes that a bond's future depends only on its current rating; a concern often raised is that recently downgraded issuers may be more likely to be downgraded again than issuers that have held the same rating for years, a form of memory a first-order chain cannot represent. The next example shows the standard repair.

### Up days and down days: the two-day state chain

The lecture's second example models the daily moves of AAPL. Call day $t$ an *up day* if $P_t > P_{t-1}$ and a *down day* if $P_t < P_{t-1}$. (The lecturer remarks that one of the two should carry an "or equal" so that every day is classified.) If $Z_t \in \{U, D\}$ were itself a Markov chain, tomorrow's direction would depend only on today's. To allow tomorrow to depend on the last *two* days, the lecture defines a **two-day state**

$$
Y_t = (Z_{t-1}, Z_t) \in \{UU, UD, DU, DD\} ,
$$

for instance $UD$ means "up on day $t - 1$, down on day $t$", and fits a Markov chain to $Y_t$. This is the general trick: a process whose next value depends on its last two values is not Markov in $Z$, but it is Markov in the pair. Any finite memory can be absorbed into a larger state.

The two-day chain has a rigid structure. Tomorrow's pair $Y_{t+1} = (Z_t, Z_{t+1})$ must begin with today's second letter, so from $UU$ or $DU$ the chain can only move to $UU$ or $UD$, and from $UD$ or $DD$ only to $DU$ or $DD$. With the states in the order $UU, UD, DU, DD$, every transition matrix has the pattern

$$
P = \begin{bmatrix} a_1 & 1 - a_1 & 0 & 0\\ 0 & 0 & b_1 & 1 - b_1\\ a_2 & 1 - a_2 & 0 & 0\\ 0 & 0 & b_2 & 1 - b_2\end{bmatrix} ,
$$

where $a_1 = P(\text{up tomorrow} \mid \text{up, up})$, $b_1 = P(\text{up tomorrow} \mid \text{up, down})$, $a_2 = P(\text{up tomorrow} \mid \text{down, up})$ and $b_2 = P(\text{up tomorrow} \mid \text{down, down})$. Half of the entries are structural zeros, and there are four free parameters. If the daily direction were a first-order chain, we would have $a_1 = a_2$ (only today's direction matters, and in both $UU$ and $DU$ today was up) and $b_1 = b_2$; comparing the estimated $a_1$ with $a_2$ and $b_1$ with $b_2$ is therefore a direct test of whether two days of memory add anything.

The lecture estimates the matrix for AAPL over about four and a half years with the R package markovchain (Spedicato, 2017), and draws it as a graph whose nodes are states and whose arrows carry transition probabilities. The lecturer reads off a tendency for two up days to be followed by a third, and for two down days *not* to be followed by a third, "reversals from double down days and a continuation of up days". He also fits the eight-state three-day chain, where three down days were followed by an up day with "almost a 60% chance". He offers these as suggestive features of one stock over one period, to be checked on other stocks and periods; no claim of a tradable pattern is made.

How does the software estimate the matrix? It counts. If $n_{ij}$ is the number of observed transitions from state $i$ to state $j$ and $n_i = \sum_j n_{ij}$, the estimate is

$$
\hat{P}_{i,j} = \frac{n_{ij}}{n_i} .
$$

*Beyond the course:* this is the maximum-likelihood estimate. By Theorem 5.7 the probability of the observed sequence, given its first state, is $\prod_{i,j}P_{i,j}^{n_{ij}}$. For each row $i$, maximising $\sum_j n_{ij}\ln P_{i,j}$ subject to $\sum_j P_{i,j} = 1$ with a Lagrange multiplier $\theta_i$ gives $n_{ij}/P_{i,j} = \theta_i$, so $P_{i,j} \propto n_{ij}$, and normalising gives $n_{ij}/n_i$.

> **Worked example 5.11: estimating a two-day chain by counting**
>
> Suppose 21 consecutive trading days have directions
>
> U U D U U U D D U D U U D D D U U U D U U.
>
> *States.* Pairing each day with the one before gives 20 two-day states: UU, UD, DU, UU, UU, UD, DD, DU, UD, DU, UU, UD, DD, DD, DU, UU, UU, UD, DU, UU.
>
> *Transitions.* Consecutive states give 19 transitions. Tallying by starting state: from UU there are 6 (2 to UU, 4 to UD); from UD, 5 (3 to DU, 2 to DD); from DU, 5 (4 to UU, 1 to UD); from DD, 3 (2 to DU, 1 to DD). The total is $6 + 5 + 5 + 3 = 19$.
>
> *Estimate.* In the order UU, UD, DU, DD, $\hat{P} = \begin{bmatrix} 1/3 & 2/3 & 0 & 0\\ 0 & 0 & 3/5 & 2/5\\ 4/5 & 1/5 & 0 & 0\\ 0 & 0 & 2/3 & 1/3\end{bmatrix}$.
>
> The structural zeros appear automatically. Here $\hat{a}_1 = 1/3$ while $\hat{a}_2 = 4/5$: in this short sample an up day was much more likely after "down, up" than after "up, up".
>
> *How much to believe it.* Each row is estimated from a handful of transitions. A rough standard error for a proportion $\hat{P}$ estimated from $n_i$ transitions is $\sqrt{\hat{P}(1 - \hat{P})/n_i}$; for $\hat{a}_2 = 0.8$ with $n_i = 5$ it is $\sqrt{0.16/5} \approx 0.18$. Differences of this size are well within sampling noise, which is why the lecture uses years of daily data, and why even then its patterns are only suggestive.

## 5.14 A random-walk model for log prices

Problem Set 3 brings the chapter's ideas together in a model for an asset price $\{P_t, t = 0, 1, \ldots\}$. Instead of letting the price itself take fixed dollar steps (the weakness noted at the end of Section 5.4), model the **logarithm** of the price as a random walk:

$$
S_t = \log P_t, \qquad X_t = S_t - S_{t-1} = \log\frac{P_t}{P_{t-1}} ,
$$

with the log returns $X_t$ i.i.d., $E[X_t] = \mu$ (any real number) and $\mathrm{Var}(X_t) = \sigma^2 > 0$. Then $P_t = P_0\,e^{S_t}$ is always positive, and equal log returns mean equal percentage moves at every price level, the property Chapter 4 used to motivate the lognormal distribution.

### Is the log price Markov? Is it a martingale?

> **Theorem 5.9 (the log-price random walk)**
>
> (a) For every $\mu \in \mathbb{R}$ and $\sigma^2 > 0$, $\{S_t\}$ is a Markov process. (b) $\{S_t\}$ is a martingale if and only if $\mu = 0$.

**Proof.** (a) $S_{t+1} = S_t + X_{t+1}$, and $X_{t+1}$ is independent of $(S_0, \ldots, S_t)$, which are functions of $S_0$ and $X_1, \ldots, X_t$. So, given the whole history, the conditional distribution of $S_{t+1}$ is that of $s + X_{t+1}$ with $s$ the current value:

$$
P(S_{t+1} \le y \mid S_0, \ldots, S_t) = P(X_{t+1} \le y - S_t) = F_X(y - S_t) ,
$$

which depends on the history only through $S_t$. Nothing here involves the values of $\mu$ or $\sigma^2$; only the independence of the steps was used. The same argument works for the distribution of $S_{t+k}$ for any $k$.

(b) First, $E|S_t| \le |S_0| + \sum_{i \le t}E|X_i| < \infty$, because a finite variance implies a finite mean absolute value. Then $E[S_t \mid \mathcal{F}_{t-1}] = S_{t-1} + E[X_t] = S_{t-1} + \mu$, which equals $S_{t-1}$ for all histories exactly when $\mu = 0$. ∎

So the log price is Markov whatever its drift, but fair only without drift. A positive $\mu$ makes $\{S_t\}$ a submartingale.

*Beyond the problem set:* the *price* $P_t = P_{t-1}e^{X_t}$ is a product of independent factors $e^{X_t}$, so by Example 3 it is a martingale exactly when $E[e^{X_t}] = 1$. For normal log returns, $E[e^{X}] = e^{\mu + \sigma^2/2}$ (Chapter 4's normal MGF at $t = 1$), so the price is a martingale if and only if $\mu = -\sigma^2/2$. The log price and the price cannot both be martingales (unless $\sigma = 0$): a fair price has a log that drifts *down*, the effect Worked example 5.5 displayed in its extreme form. Which of the two should be fair is a modelling decision with consequences; Chapter 20 meets it again as the $-\sigma^2/2$ in geometric Brownian motion.

### Up 20% before down 20%?

Part (c) of the problem asks: starting from $S_0 = 0$, let

$$
\tau = \min\{t : S_t > 0.20 \ \text{or}\ S_t < -0.20\} ,
$$

the first time the log price has risen by more than 0.20 or fallen by more than 0.20. If the log returns are i.i.d. $N(\mu, \sigma^2)$ (the problem set writes "$S_t$ are i.i.d."; the steps $X_t$ are meant), under what conditions is $P(S_\tau > 0.20) > \tfrac12$?

**Answer: exactly when $\mu > 0$, whatever the value of $\sigma^2 > 0$.** Write $a = 0.20$.

*The game ends.* Each step exceeds $2a$ with positive probability, and one such step from anywhere in $[-a, a]$ forces an exit. The block argument of Lemma 5.5, with blocks of length 1, gives $P(\tau < \infty) = 1$.

*No drift.* If $\mu = 0$ the steps are symmetric: $-X_t$ has the same distribution as $X_t$. Reflecting every path, $S \mapsto -S$, maps paths that exit upward to paths that exit downward and preserves probabilities, so the two exits are equally likely. Each has probability $\tfrac12$.

*Positive drift.* Build the drifted walk from the driftless one: if $W_t$ has $N(0, \sigma^2)$ steps, then $S_t = W_t + \mu t$ has $N(\mu, \sigma^2)$ steps. With $\mu > 0$, $S_t \ge W_t$ at every time. Suppose $W$ exits upward at time $\tau_W$, so $-a \le W_t \le a$ before $\tau_W$ and $W_{\tau_W} > a$. Then $S$ cannot have exited downward before $\tau_W$ (that would need $S_t < -a \le W_t$), and $S_{\tau_W} \ge W_{\tau_W} > a$; so $S$ exits upward, at $\tau_W$ or earlier. Hence $P(S \text{ exits up}) \ge P(W \text{ exits up}) = \tfrac12$. The inequality is strict because some paths exit down for $W$ but up for $S$: for example those whose first step lies strictly between $-a - \mu$ and $-a$ (then $W_1 < -a$ while $S_1 = W_1 + \mu > -a$) and whose next few steps are large and positive, an event of positive probability for normal steps.

*Negative drift.* The mirror image of the previous argument gives a probability below $\tfrac12$.

The answer depends on the sign of $\mu$ alone, but *how much* above $\tfrac12$ the probability is depends on $\mu$, $\sigma$ and $a$ together. Wald's martingale gives a good approximation. The normal MGF is $\varphi(\lambda) = e^{\lambda\mu + \lambda^2\sigma^2/2}$, and $\varphi(\lambda_0) = 1$ requires $\lambda_0\mu + \lambda_0^2\sigma^2/2 = 0$, so $\lambda_0 = -2\mu/\sigma^2$. Then $e^{\lambda_0 S_t}$ is a martingale and, by stopping it (the limit $n \to \infty$ is justified by dominated convergence, since the overshoot of a normal step has finite exponential moments), $E[e^{\lambda_0 S_\tau}] = 1$. Unlike the $\pm 1$ walk, a normal walk *overshoots* the barrier: $S_\tau$ is a little beyond $\pm a$, not exactly on it. Ignoring the overshoot, $1 \approx e^{\lambda_0 a}P_{\mathrm{up}} + e^{-\lambda_0 a}(1 - P_{\mathrm{up}})$, and the algebra of Section 5.10 with $x = e^{2\mu a/\sigma^2}$ gives

$$
P(S_\tau > a) \approx \frac{1 - e^{-\lambda_0 a}}{e^{\lambda_0 a} - e^{-\lambda_0 a}} = \frac{x - 1}{x - 1/x} = \frac{x}{x + 1} = \frac{1}{1 + e^{-2\mu a/\sigma^2}} .
$$

The single number $2\mu a/\sigma^2$ controls the answer, and it exceeds 0 exactly when $\mu > 0$, consistent with the exact result. Chapter 13 shows that for Brownian motion with drift, whose paths cannot jump over a barrier, this formula is exact.

> **Worked example 5.12: will the stock rise 20% before it falls 20%?**
>
> Daily log returns are $N(\mu, \sigma^2)$ with $\mu = 0.001$ (0.1% per day) and $\sigma = 0.02$ (2% per day); $a = 0.20$.
>
> $2\mu a/\sigma^2 = 2(0.001)(0.20)/0.0004 = 1$, so $P(S_\tau > 0.20) \approx 1/(1 + e^{-1}) = 0.731$.
>
> A simulation of 20,000 paths of this walk (random seed 5, in the verification script) gives about 0.746. The difference of roughly 0.015 is the overshoot effect, which the approximation ignores; a barrier ten daily standard deviations away keeps it small.
>
> With a more volatile stock, $\sigma = 0.03$: $2\mu a/\sigma^2 = 0.0004/0.0009 = 0.444$ and the approximation is $1/(1 + e^{-0.444}) = 0.609$; the simulation gives about 0.607. More noise dilutes the same drift, and the barrier race moves back towards a coin toss.

This answers the Section 5.1 trader's third question in a more realistic model: whether the take-profit is likelier than the stop depends only on the sign of the drift, and by how much depends on drift times distance divided by variance.

## 5.15 Exercises

1. **(Concept)** Let $S_n$ be the simple random walk with filtration $\mathcal{F}_n$ generated by $X_1, \ldots, X_n$, and let $\tau$ be a stopping time with $\tau \ge 1$. Which of the following are stopping times? Justify each answer. (a) The first $n$ with $S_n = 3$. (b) The last $n \le 10$ with $S_n = 0$. (c) The first $n \ge 2$ at which two up-steps in a row have just occurred. (d) $\tau + 1$. (e) $\tau - 1$. (f) $\min(\tau, 10)$.
2. **(Computation)** For the simple random walk, find the distribution of $S_6$. Compute $P(S_6 = 2)$, $P(S_6 = 0)$, $P(S_6 \ge 2)$ and $E[S_6^2]$, and check the last against the general formula.
3. **(Computation)** A biased walk has $p = 0.6$. Find $E[S_{25}]$ and $\mathrm{Var}(S_{25})$. Compute $P(S_{25} > 0)$ exactly (as a binomial probability) and by the normal approximation with a continuity correction.
4. **(Computation)** (Adapted from Problem Set 2, Problem 1(a, b).) For the three-valued step $P(X = 1) = p$, $P(X = 0) = 1 - p - q$, $P(X = -1) = q$: (a) derive the MGF $M_X(t)$; (b) use it to find $E[X]$, $\mathrm{Var}(X)$ and $E[X^3]$; (c) derive $M_{S_n}(t)$ and the mean and variance of $S_n$.
5. **(Application)** (Adapted from Problem Set 2, Problem 1(d).) Model the intraday price as a three-valued walk over 78 five-minute steps with up-probability $p = 0.52$ and down-probability $q = 0.47$. Which step size gives an expected daily price change of +\$0.50? For that step size, what is the standard deviation of the daily price change?
6. **(Computation)** A market-regime chain has states Bull, Flat, Bear (in that order) and transition matrix $P = \begin{bmatrix} 0.5 & 0.3 & 0.2\\ 0.2 & 0.6 & 0.2\\ 0.1 & 0.3 & 0.6\end{bmatrix}$, with initial distribution $p^{(0)} = (0.2, 0.5, 0.3)$. (a) Find $P(X_0 = \text{Bull}, X_1 = \text{Bull}, X_2 = \text{Bear})$. (b) Compute $P^2$. (c) Find $p^{(1)}$ and $p^{(2)}$. (d) Find the stationary distribution $\pi$.
7. **(Computation)** In a fair gambler's ruin game with $A = 3$ and $B = 7$: (a) find $P(S_\tau = +A)$ and $E[\tau]$ from Theorem 5.6; (b) re-derive both by first-step analysis, showing that $h(k) = (k + B)/(A + B)$ and $g(k) = (A - k)(k + B)$ solve the first-step equations for the hitting probability and the expected duration from starting point $k$.
8. **(Proof)** For the biased walk ($P(X = 1) = p$, $P(X = -1) = q = 1 - p$), prove that $S_n - n(p - q)$ and $\big(S_n - n(p - q)\big)^2 - 4npq$ are martingales.
9. **(Concept)** True or false? Prove or give a counterexample. (a) If $\{M_n\}$ is a martingale, then $E[M_n] = M_0$ for all $n$. (b) If $E[M_n] = M_0$ for all $n$, then $\{M_n\}$ is a martingale. (c) Every martingale is a Markov process. (d) If $P$ is a transition matrix, so is $P^2$. (e) If $\{X_n\}$ is a Markov chain and $f$ is any function, then $\{f(X_n)\}$ is a Markov chain.
10. **(Computation)** For the three-valued walk of Exercise 4, find all $\lambda$ with $\varphi(\lambda) = E[e^{\lambda X}] = 1$. Deduce $P(S_\tau = +A)$ for the hitting time of $\{+A, -B\}$, and evaluate it and $E[\tau]$ for $p = 0.3$, $q = 0.2$, $A = B = 5$.
11. **(Application)** At American roulette a bet on red wins with probability $p = 18/38$. You have \$50 and want to reach \$100. Compare three strategies: (a) bet \$1 at a time; (b) bet \$10 at a time; (c) bet all \$50 at once. For each, find the probability of reaching \$100 and the expected amount lost, and for (a) and (b) the expected number of bets. What do you conclude?
12. **(Computation)** For the biased walk with $p = 0.6$ and $A = B = 10$, find $P(S_\tau = +A)$ and $E[\tau]$, and compare with the fair game.
13. **(Proof)** (Adapted from Problem Set 2, Problem 1(c).) For the three-valued walk with mean $\mu$ and variance $\sigma^2$ per step, prove that $Z_n = (S_n - n\mu)/\sqrt{n\sigma^2}$ converges in distribution to $N(0, 1)$.
14. **(Proof)** Prove the Chapman–Kolmogorov equation $P_{i,j}^{(m+n)} = \sum_k P_{i,k}^{(m)}P_{k,j}^{(n)}$ for a stationary Markov chain, stating where you use the Markov property and stationarity.
15. **(Application)** Suppose daily directions $Z_t \in \{U, D\}$ form a first-order Markov chain with $P(U \mid U) = 0.6$ and $P(U \mid D) = 0.45$. (a) Write the transition matrix of the two-day state $Y_t = (Z_{t-1}, Z_t)$ in the order $UU, UD, DU, DD$. (b) Find $P(Y_{t+2} = UU \mid Y_t = DD)$. (c) Find the stationary distribution of $Z_t$ and of $Y_t$, and check the latter with $\pi P = \pi$. (d) In the notation of Section 5.13, which equalities among $a_1, a_2, b_1, b_2$ hold here, and what would their failure in data indicate?
16. **(Application)** For the illustrative rating chain of Worked example 5.10: (a) find the three-year cumulative default probabilities from IG and from CCC; (b) find the probability that a CCC issuer is rated IG two years later; (c) explain why $P^n$ converges and identify the limit; (d) (beyond the course) let $t_i$ be the expected number of years until default from transient state $i$. Show by first-step analysis that $t = (I - Q)^{-1}\mathbf{1}$, where $Q$ is the 3 by 3 block of $P$ for IG, HY, CCC, and compute $t$.
17. **(Proof)** The doubling strategy. Let $M_n = S_n$ be the simple random walk. Bet $A_k = 2^{k-1}$ on round $k$ as long as you have not yet won a round, and $A_k = 0$ after your first win. (a) Show that $\{A_k\}$ is non-anticipating and that each $A_k$ is bounded, so the transform $\tilde{M}_n$ is a martingale. (b) Find the distribution of $\tilde{M}_n$ and verify $E[\tilde{M}_n] = 0$; evaluate it for $n = 10$. (c) Let $\tau$ be the round of the first win. Show $\tilde{M}_\tau = 1$ with probability 1. Why does this not contradict Theorem 5.4, and what changes under a credit limit of \$1,023?
18. **(Application)** (Adapted from Problem Set 3, Problem 3.) In the log-price model of Section 5.14: (a) for which $(\mu, \sigma^2)$ is $\{S_t\}$ Markov, and (b) a martingale? (c) With normal log returns, for which $(\mu, \sigma^2)$ is $P(S_\tau > 0.20) > \tfrac12$? (d) Evaluate the Wald approximation for $\mu = 0.0005$, $\sigma = 0.01$. (e) If instead the *price* is a martingale, find $\mu$ for $\sigma = 0.01$ and the approximate probability of the upper exit. What percentage price moves do the two log barriers represent?

### Solutions

> **Solution 5.1**
>
> (a) Yes. $\{\tau_3 \le n\} = \{S_k = 3 \text{ for some } k \le n\}$ is decided by $X_1, \ldots, X_n$.
>
> (b) No. Knowing whether time 4 is the last visit to 0 before time 10 requires the steps after time 4. For instance $\{\sigma = 4\}$ requires $S_4 = 0$ and $S_5, \ldots, S_{10} \ne 0$, which is not in $\mathcal{F}_4$.
>
> (c) Yes. $\{\rho = n\} = \{X_{n-1} = X_n = 1\} \cap \{\text{no two consecutive ups earlier}\}$, which depends on $X_1, \ldots, X_n$ only.
>
> (d) Yes. $\{\tau + 1 \le n\} = \{\tau \le n - 1\} \in \mathcal{F}_{n-1} \subseteq \mathcal{F}_n$.
>
> (e) Not in general. Take $\tau = \min\{n : S_n = 1\}$. Then $\{\tau - 1 \le 0\} = \{\tau = 1\} = \{X_1 = 1\}$, which is not known at time 0. Stopping "one step before" an event requires knowing the event is coming.
>
> (f) Yes. The minimum of two stopping times ($\tau$ and the constant 10) is a stopping time: $\{\min(\tau, 10) \le n\} = \{\tau \le n\} \cup \{10 \le n\}$, a union of events in $\mathcal{F}_n$.

> **Solution 5.2**
>
> $S_6 = 2K - 6$ with $K \sim \text{Binomial}(6, \tfrac12)$, so $P(S_6 = 2j - 6) = \binom6j/64$: the values $-6, -4, -2, 0, 2, 4, 6$ have probabilities $1, 6, 15, 20, 15, 6, 1$ over 64.
>
> $P(S_6 = 2) = 15/64 \approx 0.234$ ($K = 4$), $P(S_6 = 0) = 20/64 = 0.3125$, and $P(S_6 \ge 2) = (15 + 6 + 1)/64 = 22/64 = 11/32 \approx 0.344$.
>
> $E[S_6^2] = (36 \cdot 1 + 16 \cdot 6 + 4 \cdot 15 + 0 \cdot 20 + 4 \cdot 15 + 16 \cdot 6 + 36 \cdot 1)/64 = 384/64 = 6$. Since $E[S_6] = 0$, $\mathrm{Var}(S_6) = 6 = n$, as the general formula requires.

> **Solution 5.3**
>
> $E[S_{25}] = 25(p - q) = 25(0.2) = 5$ and $\mathrm{Var}(S_{25}) = 4npq = 4(25)(0.6)(0.4) = 24$, so the standard deviation is $\sqrt{24} = 4.899$.
>
> *Exact.* $S_{25} = 2K - 25$ with $K \sim \text{Binomial}(25, 0.6)$. $S_{25} > 0$ means $K > 12.5$, i.e. $K \ge 13$. Summing the binomial terms, $P(K \ge 13) = 0.84623$.
>
> *Normal.* $S_{25}$ takes odd values, so $S_{25} > 0$ is the same as $S_{25} \ge 1$; the boundary between the excluded value $-1$ and the included value $1$ is 0. So $P(S_{25} > 0) \approx P\big(Z > (0 - 5)/4.899\big) = \Phi(1.0206) = 0.84628$. The two agree to four decimals.

> **Solution 5.4**
>
> (a) $M_X(t) = pe^{t} + (1 - p - q) + qe^{-t}$, summing $e^{tx}P(X = x)$ over the three values.
>
> (b) $M_X'(t) = pe^{t} - qe^{-t}$, $M_X''(t) = pe^{t} + qe^{-t}$ and $M_X'''(t) = pe^{t} - qe^{-t}$. At $t = 0$: $E[X] = p - q$, $E[X^2] = p + q$, $E[X^3] = p - q$. So $\mathrm{Var}(X) = p + q - (p - q)^2$. (Direct check: $X^3 = X$ and $X^2 = |X|$ for $X \in \{-1, 0, 1\}$.)
>
> (c) By independence $M_{S_n}(t) = E[e^{tX_1}\cdots e^{tX_n}] = M_X(t)^n$. Then $M_{S_n}'(t) = nM_X(t)^{n-1}M_X'(t)$, so $E[S_n] = n(p - q)$ because $M_X(0) = 1$. And $M_{S_n}''(t) = n(n - 1)M_X^{n-2}(M_X')^2 + nM_X^{n-1}M_X''$, so $E[S_n^2] = n(n - 1)(p - q)^2 + n(p + q)$ and $\mathrm{Var}(S_n) = E[S_n^2] - n^2(p - q)^2 = n\big(p + q - (p - q)^2\big) = n\sigma^2$.

> **Solution 5.5**
>
> $\mu = 0.52 - 0.47 = 0.05$ and $\sigma^2 = 0.99 - 0.0025 = 0.9875$. With step size $d$, the daily change $dS_{78}$ has mean $78\,d\mu = 3.9\,d$. Setting $3.9\,d = 0.50$ gives $d = 0.50/3.9 = \$0.1282$, about 12.8 cents.
>
> Variance: $d^2 \cdot 78\sigma^2 = d^2 \times 77.025$, so the standard deviation is $0.1282 \times \sqrt{77.025} = 0.1282 \times 8.776 = \$1.125$. The expected gain of 50 cents sits inside a daily standard deviation of about \$1.13.

> **Solution 5.6**
>
> (a) By Theorem 5.7, $p_{\text{Bull}}P_{\text{Bull,Bull}}P_{\text{Bull,Bear}} = 0.2 \times 0.5 \times 0.2 = 0.02$.
>
> (b) Row by row: row 1 of $P^2$ is $0.5(0.5, 0.3, 0.2) + 0.3(0.2, 0.6, 0.2) + 0.2(0.1, 0.3, 0.6) = (0.33, 0.39, 0.28)$; similarly row 2 is $(0.24, 0.48, 0.28)$ and row 3 is $(0.17, 0.39, 0.44)$. Each row sums to 1.
>
> (c) $p^{(1)} = p^{(0)}P = (0.2(0.5) + 0.5(0.2) + 0.3(0.1),\ 0.2(0.3) + 0.5(0.6) + 0.3(0.3),\ 0.2(0.2) + 0.5(0.2) + 0.3(0.6)) = (0.23, 0.45, 0.32)$. Then $p^{(2)} = p^{(1)}P = (0.237, 0.435, 0.328)$; the same results from $p^{(0)}P^2$.
>
> (d) Solve $\pi P = \pi$ with $\pi_1 + \pi_2 + \pi_3 = 1$. The first and third equations are $0.5\pi_1 = 0.2\pi_2 + 0.1\pi_3$ and $0.4\pi_3 = 0.2\pi_1 + 0.2\pi_2$. From the latter, $\pi_3 = (\pi_1 + \pi_2)/2$; substituting into the first, $0.5\pi_1 = 0.2\pi_2 + 0.05\pi_1 + 0.05\pi_2$, so $0.45\pi_1 = 0.25\pi_2$ and $\pi_2 = 1.8\pi_1$, then $\pi_3 = 1.4\pi_1$. Normalising, $\pi_1(1 + 1.8 + 1.4) = 1$ gives $\pi = (5/21, 9/21, 7/21) \approx (0.238, 0.429, 0.333)$. Check the middle equation: $0.3(5) + 0.6(9) + 0.3(7) = 9$.

> **Solution 5.7**
>
> (a) $P(S_\tau = 3) = B/(A + B) = 7/10 = 0.7$ and $E[\tau] = AB = 21$.
>
> (b) *Probability.* The first-step equations are $h(k) = \tfrac12h(k + 1) + \tfrac12h(k - 1)$ for $-7 < k < 3$, with $h(-7) = 0$ and $h(3) = 1$. The line $h(k) = (k + 7)/10$ satisfies both boundary conditions, and a linear function equals the average of its values at $k \pm 1$. So $h(0) = 0.7$.
>
> *Duration.* Let $g(k)$ be the expected number of further bets from $k$. One bet is made, then the game continues from $k \pm 1$: $g(k) = 1 + \tfrac12g(k + 1) + \tfrac12g(k - 1)$, with $g(3) = g(-7) = 0$. Try $g(k) = (3 - k)(k + 7)$: it vanishes at both ends. And $\tfrac12\big[(2 - k)(k + 8) + (4 - k)(k + 6)\big] = \tfrac12\big[(16 - 6k - k^2) + (24 - 2k - k^2)\big] = 20 - 4k - k^2$, while $g(k) - 1 = 21 - 4k - k^2 - 1 = 20 - 4k - k^2$. The equation holds, and $g(0) = 3 \times 7 = 21$.

> **Solution 5.8**
>
> Let $Y_n = X_n - (p - q)$. The $Y_n$ are independent with mean 0 and variance $\mathrm{Var}(X_n) = 4pq$ (Section 5.4), and $S_n - n(p - q) = Y_1 + \cdots + Y_n$. Example 1 applied to the $Y_n$ shows it is a martingale; Example 2 with $\sigma^2 = 4pq$ shows that $(Y_1 + \cdots + Y_n)^2 - 4npq$ is a martingale. Both are integrable because $|Y_n| \le 2$. The filtration generated by the $Y$'s is the same as that generated by the $X$'s, since each $Y_n$ is $X_n$ shifted by a constant.

> **Solution 5.9**
>
> (a) True: Theorem 5.2(b).
>
> (b) False. With $E[X_1] = 0$, $M_n = nX_1$ has $E[M_n] = 0$ for all $n$, but $E[M_2 \mid \mathcal{F}_1] = 2X_1 \ne X_1 = M_1$ whenever $X_1 \ne 0$.
>
> (c) False. Let $X_1 = \pm 1$ with probability $\tfrac12$, and for $n \ge 2$ let the step be $c\,\xi_n$ with $\xi_n = \pm 1$ fair and independent, where $c = 1$ if $X_1 = 1$ and $c = 2$ if $X_1 = -1$. Each step has conditional mean $c\,E[\xi_n] = 0$ given the past, so $S_n$ is a martingale. But $S_3 = 3$ can arise from $(1, 1, 1)$, after which the next step is $\pm 1$, or from $(-1, 2, 2)$, after which it is $\pm 2$. Given $S_3 = 3$, the distribution of $S_4$ depends on the history, so the process is not Markov.
>
> (d) True. Entries of $P^2$ are sums of products of non-negative numbers, and $P^2\mathbf{1} = P(P\mathbf{1}) = P\mathbf{1} = \mathbf{1}$.
>
> (e) False. Let a chain cycle deterministically $0 \to 1 \to 2 \to 0$, and let $f(0) = f(1) = a$, $f(2) = b$. The process $f(X_n)$ runs $\ldots, a, a, b, a, a, b, \ldots$. After "$b, a$" the next value is $a$; after "$a, a$" it is $b$. Given only the current value $a$, the next value is not determined by it, while the history determines it: $f(X_n)$ is not Markov. (It is Markov for one-to-one $f$, because then $f(X_n)$ carries the same information as $X_n$.)

> **Solution 5.10**
>
> $\varphi(\lambda) = (1 - p - q) + pe^{\lambda} + qe^{-\lambda} = 1$ means $pe^{\lambda} + qe^{-\lambda} = p + q$. With $x = e^{\lambda}$: $px^2 - (p + q)x + q = 0$, which factors as $(x - 1)(px - q) = 0$. So $\lambda = 0$ or $e^{\lambda} = q/p$, the *same* root as for the $\pm 1$ walk. The zero steps change the speed of the walk, not where it exits.
>
> Since the steps are $0$ or $\pm 1$, the walk hits $+A$ or $-B$ exactly, and the argument of Section 5.10 applies verbatim (the game ends by the block argument, using blocks of $A + B$ up-steps of probability $p^{A+B}$): $P(S_\tau = +A) = (r^{B} - 1)/(r^{A+B} - 1)$ with $r = q/p$.
>
> With $p = 0.3$, $q = 0.2$: $r = 2/3$ and $r^{5} = 32/243$. For $A = B$, $P = 1/(1 + r^{5}) = 243/275 = 0.8836$.
>
> Duration by Wald's identity: $\mu = 0.1$ and $E[S_\tau] = 5P - 5(1 - P) = 5(2P - 1) = 5 \times 211/275$, so $E[\tau] = 50 \times 211/275 = 422/11 \approx 38.36$ steps.

> **Solution 5.11**
>
> Here $q/p = (20/38)/(18/38) = 10/9$.
>
> (a) In \$1 units, $A = B = 50$: $P = 1/(1 + (10/9)^{50}) = 1/(1 + 194.03) = 0.0051$. Expected loss: $-E[S_\tau] = -50(2P - 1) = \$49.49$. Expected duration: $E[\tau] = E[S_\tau]/(p - q) = (-49.49)/(-1/19) = 940.3$ bets.
>
> (b) In \$10 units, $A = B = 5$: $P = 1/(1 + (10/9)^{5}) = 1/2.6935 = 0.3713$. Expected loss $-5(2P - 1) = 1.287$ units, i.e. \$12.87. Expected duration $1.287 \times 19 = 24.5$ bets.
>
> (c) One bet of \$50: $P = 18/38 = 0.4737$, expected loss $50(1 - 2 \times 18/38) = 50/19 = \$2.63$.
>
> In an unfavourable game, *bold play* is best: the fewer bets, the less time the house edge has to work. The \$1 bettor is almost certain to be ruined because a long unfavourable walk is dominated by its drift, exactly the drift-versus-noise picture of Section 5.4. (In a favourable game the conclusion reverses: small bets let the drift dominate.)

> **Solution 5.12**
>
> $r = 0.4/0.6 = 2/3$ and $r^{10} = 1024/59049 = 0.01734$. With $A = B$: $P = 1/(1 + r^{10}) = 59049/60073 = 0.98295$.
>
> $E[S_\tau] = 10(2P - 1) = 9.659$, so $E[\tau] = 9.659/0.2 = 48.30$.
>
> The fair game has $P = 0.5$ and $E[\tau] = 100$. A 60/40 edge makes winning nearly certain and halves the expected length, because the drift of $0.2$ per bet carries the walk 10 steps in about 50 bets.

> **Solution 5.13**
>
> Let $Y_i = X_i - \mu$, with mean 0, variance $\sigma^2$ and $|Y_i| \le 2$, so all moments are finite and $M_Y(s) = E[e^{sY}]$ exists for all $s$. Its Taylor expansion at 0 is $M_Y(s) = 1 + 0 \cdot s + \tfrac12\sigma^2s^2 + \rho(s)$, with $|\rho(s)| \le Cs^3$ for $|s| \le 1$ and some constant $C$ (the third derivative of $M_Y$ is bounded on $[-1, 1]$).
>
> $Z_n = \sum_i Y_i/\sqrt{n\sigma^2}$, so by independence $M_{Z_n}(t) = M_Y\big(t/\sqrt{n\sigma^2}\big)^n$. Put $s_n = t/\sqrt{n\sigma^2}$. Since $\tfrac12\sigma^2s_n^2 = t^2/(2n)$, we get $\ln M_{Z_n}(t) = n\ln\big(1 + t^2/(2n) + \rho(s_n)\big)$, and the remainder is small: $n|\rho(s_n)| \le C|t|^3/(\sigma^3\sqrt{n}) \to 0$.
>
> Since $\ln(1 + u) = u + O(u^2)$ and $u_n = t^2/(2n) + \rho(s_n)$ satisfies $nu_n \to t^2/2$ and $nu_n^2 \to 0$, we get $\ln M_{Z_n}(t) \to t^2/2$. So $M_{Z_n}(t) \to e^{t^2/2}$, the standard normal MGF, for every $t$, and by the MGF convergence theorem (Chapter 4, Section 4.7) $Z_n \to N(0, 1)$ in distribution.

> **Solution 5.14**
>
> Condition on the state at the intermediate time $m$, starting at time 0 in state $i$. First, $P_{i,j}^{(m+n)} = \sum_k P(X_m = k \mid X_0 = i)\,P(X_{m+n} = j \mid X_m = k, X_0 = i)$.
>
> Second, this equals $\sum_k P_{i,k}^{(m)}\,P(X_{m+n} = j \mid X_m = k) = \sum_k P_{i,k}^{(m)}\,P_{k,j}^{(n)}$.
>
> The first step is the law of total probability with "joint = marginal times conditional". The second uses the Markov property in the form "given $X_m$, the future $X_{m+n}$ is independent of the earlier $X_0$" (which follows from Theorem 5.7 by summing path probabilities over the intermediate states), and then stationarity: the probability of going from $k$ to $j$ in $n$ steps does not depend on the starting time $m$. In matrix form, $P^{(m+n)} = P^{(m)}P^{(n)}$.

> **Solution 5.15**
>
> (a) From $(x, U)$ the next pair is $(U, U)$ with probability 0.6 or $(U, D)$ with 0.4; from $(x, D)$ it is $(D, U)$ with 0.45 or $(D, D)$ with 0.55. So $P = \begin{bmatrix} 0.6 & 0.4 & 0 & 0\\ 0 & 0 & 0.45 & 0.55\\ 0.6 & 0.4 & 0 & 0\\ 0 & 0 & 0.45 & 0.55\end{bmatrix}$.
>
> (b) From DD the only two-step route to UU is DD to DU to UU, so the probability is $0.45 \times 0.6 = 0.27$.
>
> (c) For $Z_t$: $\pi_U = 0.6\pi_U + 0.45(1 - \pi_U)$, so $0.85\pi_U = 0.45$ and $\pi_U = 9/17 \approx 0.5294$, $\pi_D = 8/17$. For $Y_t$: $\pi(UU) = \pi_U(0.6) = 0.3176$, $\pi(UD) = \pi_U(0.4) = 0.2118$, $\pi(DU) = \pi_D(0.45) = 0.2118$, $\pi(DD) = \pi_D(0.55) = 0.2588$. Check: the UU column of $\pi P$ is $0.6(0.3176 + 0.2118) = 0.3176$, and the DU column is $0.45(0.2118 + 0.2588) = 0.2118$; the others are similar.
>
> (d) Here $a_1 = a_2 = 0.6$ and $b_1 = b_2 = 0.45$: rows UU and DU coincide, as do rows UD and DD. Estimated rows that clearly differ (say $\hat{a}_1 \ne \hat{a}_2$ beyond sampling error) would indicate that the day before yesterday matters, i.e. that a first-order chain for daily direction is inadequate.

> **Solution 5.16**
>
> (a) $(P^3)_{\mathrm{IG,D}} = 0.0257$ and $(P^3)_{\mathrm{CCC,D}} = 0.4875$ (from the D column of $P^3 = P^2P$: for CCC, $0.0227(0.005) + 0.2182(0.04) + 0.36905(0.24) + 0.39005(1) = 0.48746$).
>
> (b) $(P^2)_{\mathrm{CCC,IG}} = 0.01(0.92) + 0.15(0.05) + 0.60(0.01) + 0.24(0) = 0.0092 + 0.0075 + 0.006 = 0.0227$.
>
> (c) From every non-default state, default has probability at least $0.005$ per year, and D is absorbing, so the probability of not yet having defaulted after $n$ years is at most $0.995^n \to 0$. Hence $(P^n)_{i,\mathrm{D}} \to 1$ for every $i$ and $P^n$ converges to the matrix with every row $(0, 0, 0, 1)$.
>
> (d) First-step analysis: from transient state $i$ one year passes, then the chain is in state $j$ with probability $P_{i,j}$, contributing $t_j$ more years if $j$ is transient and 0 if $j = \mathrm{D}$. So $t_i = 1 + \sum_{j \in \{\mathrm{IG,HY,CCC}\}}Q_{i,j}t_j$, i.e. $(I - Q)t = \mathbf{1}$ and $t = (I - Q)^{-1}\mathbf{1}$. ($I - Q$ is invertible because $Q^n \to 0$ by part (c).) Solving numerically: $t = (32.66, 22.21, 11.65)$ years from IG, HY and CCC.

> **Solution 5.17**
>
> (a) Whether you have won a round before round $k$ is decided by $X_1, \ldots, X_{k-1}$, so $A_k \in \mathcal{F}_{k-1}$. Each $A_k$ takes only the values 0 and $2^{k-1}$, so $|A_k| \le 2^{k-1}$, a constant bound for each $k$. Theorem 5.3 applies: $\tilde{M}_n = \sum_{k \le n}A_kX_k$ is a martingale and $E[\tilde{M}_n] = 0$.
>
> (b) If the first win is at round $k \le n$ (probability $2^{-k}$), you lost $1 + 2 + \cdots + 2^{k-2} = 2^{k-1} - 1$ and then won $2^{k-1}$: net $+1$. If you lose all $n$ rounds (probability $2^{-n}$), you are down $2^n - 1$. So $\tilde{M}_n = 1$ with probability $1 - 2^{-n}$ and $\tilde{M}_n = -(2^n - 1)$ with probability $2^{-n}$, and $E[\tilde{M}_n] = (1 - 2^{-n}) - (1 - 2^{-n}) = 0$. For $n = 10$: win \$1 with probability $1023/1024$, lose \$1,023 with probability $1/1024$.
>
> (c) $P(\tau > n) = 2^{-n} \to 0$, so $\tau < \infty$ with probability 1, and on every such path $\tilde{M}_\tau = 1$. Theorem 5.4 is not contradicted: it says $E[\tilde{M}_{n \wedge \tau}] = 0$ for every *fixed* $n$, which part (b) confirms. What fails is the passage $n \to \infty$: $\tilde{M}_{n \wedge \tau}$ is not bounded below (it can be $-(2^n - 1)$), exactly as in Section 5.9's one-barrier example. The required stake is unbounded too: $E[A_\tau] = \sum_k 2^{k-1}2^{-k} = \infty$. With a credit limit of \$1,023 you can afford at most 10 doublings, so you must stop at $\min(\tau, 10)$, and then $E[\tilde{M}_{10 \wedge \tau}] = 0$: the strategy wins \$1 almost always and loses \$1,023 occasionally, and fairness is restored.

> **Solution 5.18**
>
> (a) For all $\mu \in \mathbb{R}$, $\sigma^2 > 0$ (Theorem 5.9(a)): $S_{t+1} = S_t + X_{t+1}$ with $X_{t+1}$ independent of the past.
>
> (b) Exactly when $\mu = 0$ (Theorem 5.9(b)), since $E[S_t \mid \mathcal{F}_{t-1}] = S_{t-1} + \mu$.
>
> (c) Exactly when $\mu > 0$, for any $\sigma^2 > 0$: the symmetry and comparison argument of Section 5.14.
>
> (d) $2\mu a/\sigma^2 = 2(0.0005)(0.2)/0.0001 = 2$, so $P(S_\tau > 0.2) \approx 1/(1 + e^{-2}) = 0.881$.
>
> (e) The price is a martingale when $E[e^{X}] = e^{\mu + \sigma^2/2} = 1$, i.e. $\mu = -\sigma^2/2 = -0.00005$. Then $2\mu a/\sigma^2 = 2(-0.00005)(0.2)/0.0001 = -0.2$, so $P(S_\tau > 0.2) \approx 1/(1 + e^{0.2}) = 0.450$. The log barriers $\pm 0.2$ correspond to price moves of $e^{0.2} - 1 = +22.1\%$ and $e^{-0.2} - 1 = -18.1\%$: when the price is fair, the nearer percentage barrier (down 18%) is hit first more often, and the rarer upward exit is larger, which is how the expectation stays fair.

## 5.16 Summary

A stochastic process is a sequence of random variables, and the questions that matter in finance are often about its *paths*: whether a level is reached, and when. This chapter built the discrete-time tools of Lecture 5 for such questions.

The random walk adds independent steps. Without bias its mean stays at 0 and its standard deviation grows like $\sqrt{n}$; with bias the drift grows like $n$ and eventually dominates the noise, after roughly $4\sigma^2/\mu^2$ steps. The central limit theorem, provable here by MGFs, makes the walk approximately normal at large times.

A martingale is a fair game conditional on every history. The lecture's four examples (sums of mean-zero steps, $S_n^2 - n\sigma^2$, products of mean-one factors, and Wald's exponential martingale) are the building blocks. The martingale transform theorem says non-anticipating bounded strategies cannot make a fair game favourable; the stopping-time theorem says that stopping by a rule that does not look ahead is such a strategy. Combined with bounded convergence they solve gambler's ruin: $B/(A + B)$ and $AB$ for the fair game, $(r^{B} - 1)/(r^{A+B} - 1)$ with $r = q/p$ for the biased one. When boundedness fails, as with a one-sided barrier or the doubling strategy, stopping can appear to beat a fair game, but only with unlimited time and credit.

A Markov chain forgets everything but its current state. Its law is fixed by the initial distribution and the transition matrix; path probabilities are products of transition probabilities, $n$-step probabilities are matrix powers, and the distribution at time $n$ is $p^{(0)}P^n$. Credit-rating migration and up/down-day states are financial examples, and enlarging the state turns finite memory into the Markov property. A random walk for log prices is Markov for every drift and a martingale only without drift, and its probability of rising 20% before falling 20% exceeds one half exactly when the drift is positive.

- $E[S_n] = n\mu$, $\mathrm{Var}(S_n) = n\sigma^2$; simple walk: $P(S_n = k) = \binom{n}{(n+k)/2}2^{-n}$.
- Martingale: $E[M_n \mid \mathcal{F}_{n-1}] = M_{n-1}$ and $E|M_n| < \infty$; hence $E[M_n] = M_0$.
- Stopping time: $\{\tau \le n\} \in \mathcal{F}_n$; the stopped martingale $M_{n \wedge \tau}$ is a martingale.
- Fair ruin: $P(S_\tau = A) = B/(A + B)$, $E[\tau] = AB$. Biased: $P = (r^{B} - 1)/(r^{A+B} - 1)$, $r = q/p$; $E[\tau] = E[S_\tau]/(p - q)$.
- Markov chain: rows of $P$ sum to 1; $P^{(n)} = P^n$; $P^{(m+n)} = P^{(m)}P^{(n)}$; $p^{(n)} = p^{(0)}P^n$.
- Log-price walk: Markov always; martingale iff $\mu = 0$; up-exit probability $\approx 1/(1 + e^{-2\mu a/\sigma^2})$.

## Sources

Course: MIT 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Dr. Peter Kempthorne, MIT OpenCourseWare, [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).

- Lecture 05 slides, "Stochastic Processes I": the martingale definition; Examples 1 to 4 (random walk, $S_n^2 - n\sigma^2$, products of mean-one factors with the 1.5/0.5 lottery, the exponential martingale and its special case $\varphi(\lambda_0) = 1$); non-anticipating variables and filtrations; the martingale transform theorem; stopping times, stopped processes and truncated stopping times; the stopping-time theorem with proof; the fair gambler's ruin problem and its expected hitting time; the random walk with bias, $\lambda_0 = \ln(q/p)$ and the $p = 0.53$ surface and contour plots; Markov processes, discrete-time Markov chains, stationary transition matrices, path probabilities, $n$-step transitions with first-step-analysis proof and marginal distributions; credit-rating and AAPL examples (Sections 5.3 to 5.13).
- Video transcript, Lecture 5 (final part): the introduction of martingales, the random-walk paths and standard-deviation bands, the central limit theorem remark, and the origin of the word martingale (Sections 5.3 and 5.6).
- Video transcript, Lecture 6 (first part): the review of martingale examples, filtrations and non-anticipating strategies, the stopping-time theorem, gambler's ruin (including the student's question about the slide heading), the biased walk solved "elegantly" by martingales, Markov chains, first-step analysis, the credit-migration table and the AAPL two-day and three-day state chains (Sections 5.5 to 5.13).
- Problem Set 1, Problem 3: the two-state buy/sell Markov chain and its R output, used in Worked example 5.9 (Section 5.12).
- Problem Set 2, Problem 1: the three-valued random walk with bias; Exercises 4, 5 and 13 are adapted from it, and Worked example 5.3 follows its part (d) with new numbers (Section 5.4).
- Problem Set 3, Problem 3: the random-walk model for log prices; Section 5.14 and Exercise 18 are adapted from it.
- G. A. Spedicato (2017), "Discrete Time Markov Chains with R", The R Journal, cited on the Lecture 5 slides as the source of the markovchain package; [article](https://journal.r-project.org/archive/2017/RJ-2017-036/index.html).
- S&P Global Market Intelligence, 2019 annual default and rating-transition study, shown on the Lecture 5 slides; its table is not reproduced here.

Supplementary (author's additions, standard in probability texts): the convergence notions and Theorem 5.1; the four conditional-expectation rules; Theorem 5.2; Lemma 5.5 and the bounded-convergence justification of the limit steps; the one-barrier and doubling-strategy counterexamples; first-step analysis checks; Wald's identity and the expected duration of the biased game; the maximum-likelihood justification of transition counts; the illustrative rating matrix of Worked example 5.10 and the fundamental-matrix computation of Exercise 16; the price-martingale condition $\mu = -\sigma^2/2$; the comparison proof and Wald approximation in Section 5.14, and its simulation check.
