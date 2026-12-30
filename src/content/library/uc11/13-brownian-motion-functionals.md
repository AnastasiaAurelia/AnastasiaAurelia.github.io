## 13.1 Will the price touch the barrier?

A trader buys a share and places two standing orders: sell if the price ever rises 10% (take profit), sell if it ever falls 5% (stop loss). A bank sells a *knock-out* option that becomes worthless the moment the underlying index touches a barrier. A lender worries about the first time a firm's asset value falls below its debt. None of these questions is about the price at one fixed date. Each asks about the whole path: its highest point so far, the first time it reaches a level, which of two levels it reaches first, or how much it has wiggled along the way.

Chapter 12 built standard Brownian motion and showed that its value at a fixed time is normal, $B(t) \sim N(0, t)$. That answers "where will the price be on 31 December?". It does not, by itself, answer "will the price touch 120 before 31 December?". A random variable that depends on the whole path, such as the maximum $\max_{0 \le u \le t} B(u)$, is called a **functional** of the path. Lecture 14 of 18.642 computes the most important functionals of Brownian motion, and the remarkable fact is that most of them reduce, through one clever symmetry argument, to the normal distribution function you already know.

The plan follows the lecture. Section 13.2 defines hitting times and proves the **reflection principle**. Section 13.3 uses it to find the distribution of the running maximum, $P[M(t) > x] = 2P[B(t) > x]$. Section 13.4 turns that into the density of the first hitting time. Section 13.5 studies two processes built from $B$, reflected and absorbed Brownian motion. Sections 13.6 and 13.7 add drift and solve the continuous gambler's ruin problem by the lecture's *infinitesimal one-step analysis*, the technique that later becomes Itô's lemma. Sections 13.8 and 13.9 look at the fine structure of a path: it is nowhere smooth, yet its squared increments add up to exactly the elapsed time. Section 13.10 meets the Brownian bridge.

### What we use from Chapter 12

A **standard Brownian motion** $\{B(t), t \ge 0\}$ is a family of random variables, one for each time $t$, such that:

- $B(0) = 0$;
- for $0 \le s < t$ the increment $B(t) - B(s)$ is normal with mean 0 and variance $t - s$;
- increments over non-overlapping time intervals are independent;
- with probability 1 the path $t \mapsto B(t)$ is a continuous function.

The lecture writes $\Omega = \{\omega\}$ for the probability space and says that each $\omega$ "specifies a distinct path". It is helpful to take that literally: think of $\omega$ as the whole graph $\{(t, B(t \mid \omega)), t \ge 0\}$, drawn by chance. A functional is then any rule that reads a number off the graph.

We write $\varphi(z) = e^{-z^2/2}/\sqrt{2\pi}$ for the standard normal density and $\Phi(z) = \int_{-\infty}^{z} \varphi(u)\,du$ for its distribution function, as in Chapter 4. Because $B(t)/\sqrt{t}$ is standard normal,

$$
P[B(t) > x] = P\Big[\frac{B(t)}{\sqrt{t}} > \frac{x}{\sqrt{t}}\Big] = 1 - \Phi\Big(\frac{x}{\sqrt{t}}\Big), \qquad t > 0 .
$$

Two facts about $\Phi$ are used constantly: $1 - \Phi(z) = \Phi(-z)$ (symmetry of the bell curve), and the quartile $\Phi^{-1}(3/4) \approx 0.67449$.

Brownian motion **with drift** $\mu$ and **volatility** $\sigma > 0$ is $X(t) = \mu t + \sigma B(t)$. For a log price, $\mu$ is the expected log return per unit time and $\sigma$ the standard deviation of the log return over one unit of time. Sections 13.2 to 13.5 work with $\mu = 0$, because the reflection argument needs the symmetry of a driftless path; Sections 13.6 and 13.7 handle $\mu \ne 0$ by a different method.

## 13.2 Hitting times, stopping times and the reflection principle

### The first time the path reaches a level

Fix a level $x$. The **first hitting time** of $x$ is

$$
\tau_x = \min\{u \ge 0 : B(u) = x\},
$$

the first moment the path touches the horizontal line at height $x$ (the lecture writes simply $\tau$). If the path never reaches $x$ we set $\tau_x = \infty$. Because paths are continuous, the set of times at which $B(u) = x$ is closed, so the minimum exists whenever the set is non-empty, and at that time the path is *exactly* at $x$: a continuous path cannot jump over a level. This small fact is used again and again below. It is false for jump processes, such as the Lévy processes of Chapter 17, and the formulas of this chapter fail for them.

The lecture calls $\tau_x$ a "stopping time" or "hitting time". Chapter 5 (Section 5.8) defined stopping times for random walks: a random time $\tau$ is a **stopping time** if, for every $t$, you can decide whether $\tau \le t$ has happened by looking only at the path up to time $t$. For $\tau_x$ this is clear: "$\tau_x \le t$" means "the path has touched $x$ by time $t$", which you can check from the graph on $0 \le u \le t$ without peeking ahead. Compare two random times that are *not* stopping times:

- the time of the maximum of $B$ on $0 \le u \le 1$: at time $0.4$ you cannot know whether the highest point of the whole interval has already occurred;
- the last time before $t = 1$ that the path is at 0: you would need the future to know that no later zero comes.

The final slide of Lecture 14 states the same idea for trading. The information generated by the price process up to time $t$ is the **filtration** $\mathcal{F}_t$ (Chapter 5, Section 5.5); it grows with $t$. A process $Y(t)$, such as the cash flow of a trading strategy, is **adapted** if $Y(t)$ depends only on the prices $X(u)$ for $u \le t$. In the lecture's words, the transformation "is not forward-looking". A rule "sell the first time the price reaches 120" is adapted and its selling time is a stopping time; "sell at the year's high" is not implementable.

### Restarting at a stopping time

We need one property of Brownian motion that goes beyond the four defining properties. It is stated here without proof (the lecture uses it under the words "by symmetry"; a proof is in any graduate text, for example Mörters and Peres, *Brownian Motion*, Theorem 2.16).

> **Theorem 13.1 (strong Markov property, supplementary)**
>
> Let $\tau$ be a stopping time of the standard Brownian motion $B$. On the event $\{\tau < \infty\}$, the process $W(s) = B(\tau + s) - B(\tau)$, $s \ge 0$, is a standard Brownian motion, and it is independent of the path $\{B(u), u \le \tau\}$ before $\tau$.

In words: Brownian motion *restarts afresh* at a stopping time. At a fixed time $t$ this is just the independent-increments property; the theorem says it survives when the fixed $t$ is replaced by a random time that does not look into the future. It fails for times that look ahead. At the time of the maximum of the path on $0 \le u \le 1$, for instance, the next increment is certainly not a fresh normal: the path is known to go *down*.

### The reflected path

Here is the lecture's construction. Given a path $B$ and a level $x$, define the **reflected path**

$$
B^\ast(u) =
\begin{cases}
B(u), & u \le \tau_x,\\
x - [B(u) - x] = 2x - B(u), & u > \tau_x .
\end{cases}
$$

Up to the first touch of $x$ nothing changes. After it, every move of $B$ is replaced by the opposite move: if $B$ goes up by 0.3 above $x$, then $B^\ast$ goes down by 0.3 below $x$. Geometrically, the part of the graph after $\tau_x$ is mirrored in the horizontal line at height $x$. If the path never touches $x$, $B^\ast = B$. Note the identity, used constantly below,

$$
B^\ast(u) - x = -[B(u) - x] \qquad \text{for } u > \tau_x ,
$$

so $B(u)$ is above $x$ exactly when $B^\ast(u)$ is below it, and both touch $x$ for the first time at the same moment $\tau_x$.

> **Theorem 13.2 (reflection principle)**
>
> For every level $x$, the reflected process $\{B^\ast(t), t \ge 0\}$ is again a standard Brownian motion. Equivalently, the probability model of $\{B(t)\}$ and of $\{B^\ast(t)\}$ is identical: any event about the path has the same probability whether we ask it of $B$ or of $B^\ast$.

**Proof.** Write the path in two pieces: the part before $\tau_x$, and, on $\{\tau_x < \infty\}$, the increments after it, $W(s) = B(\tau_x + s) - B(\tau_x) = B(\tau_x + s) - x$. By Theorem 13.1, $W$ is a standard Brownian motion independent of the first piece. The reflected path is built from the same first piece and from $-W$ instead of $W$, because $B^\ast(\tau_x + s) - x = -W(s)$. Now $-W$ is also a standard Brownian motion: it starts at 0, its increments are $-$(normal with mean 0 and variance $t - s$), which is again normal with mean 0 and variance $t - s$, independence is unaffected by a sign change, and continuity is preserved. And $-W$ is independent of the first piece because $W$ is. So the pair (first piece, $W$) has the same joint law as the pair (first piece, $-W$). Gluing the pieces together is the same operation in both cases, so $B$ and $B^\ast$ have the same law. On the event $\{\tau_x = \infty\}$ the two paths coincide and there is nothing to prove. ∎

The proof uses exactly two ingredients: the fresh start at $\tau_x$ and the symmetry of Brownian increments ($W$ and $-W$ have the same law). If the process had drift, $X(t) = \mu t + \sigma B(t)$ with $\mu \ne 0$, the increments after $\tau_x$ would have mean $\mu s$ and their mirror image would have mean $-\mu s$: the reflection would *change* the law, and the theorem fails. Keep this in mind when you are tempted to apply the formulas of the next two sections to a stock with a large expected return.

### Seeing it, and counting it

The lecture shows ten simulated trials, each a random walk of 10,000 steps with the level $x = 50$; the original path is drawn in red, the reflected path in green. Until the red path touches 50 the two coincide (so only one colour is visible); afterwards they are mirror images about the line at 50. Figure f13-1 shows one such picture. What you should notice is that neither colour looks special: you could not tell from the picture which path was the "original". That is the content of Theorem 13.2.

<!-- visual:f13-1 -->

For a simple random walk (Chapter 5) the reflection principle is not a theorem about probability laws but an exact one-to-one correspondence between paths, which you can check by counting. Each path of $n$ fair $\pm 1$ steps has probability $2^{-n}$, and reflecting a path after its first visit to $a$ gives another legitimate path of $n$ steps. So "same probability" becomes "same number of paths".

> **Worked example 13.1: reflection by counting**
>
> Let $S_n$ be the simple random walk, $S_0 = 0$, steps $\pm 1$ with probability $\tfrac12$ each, and let $M_n = \max_{0 \le k \le n} S_k$. Find $P(M_{10} \ge 2)$.
>
> *Split by the end point.* If $S_{10} \ge 2$ then certainly $M_{10} \ge 2$. If $S_{10} < 2$ and $M_{10} \ge 2$, the path visited level 2 and came back below it. Reflect such a path after its first visit to 2: the reflected path ends at $4 - S_{10} > 2$. Conversely, every path ending above 2 must cross level 2, and reflecting it after its first visit to 2 gives a path with $M_{10} \ge 2$ ending below 2. The map is its own inverse, so it is a one-to-one correspondence and
>
> $\#\{M_{10} \ge 2,\ S_{10} < 2\} = \#\{S_{10} > 2\}$.
>
> *Count.* $S_{10} = 2k - 10$ when $k$ of the 10 steps are up, which happens on $\binom{10}{k}$ paths. $S_{10} > 2$ means $k \ge 7$: $\binom{10}{7} + \binom{10}{8} + \binom{10}{9} + \binom{10}{10} = 120 + 45 + 10 + 1 = 176$ paths. $S_{10} = 2$ means $k = 6$: $\binom{10}{6} = 210$ paths.
>
> *Combine.* $P(M_{10} \ge 2) = P(S_{10} \ge 2) + P(S_{10} > 2) = \dfrac{(210 + 176) + 176}{1024} = \dfrac{562}{1024} \approx 0.5488$.
>
> *Sanity check.* Enumerating all $2^{10} = 1024$ paths by computer and recording each maximum gives exactly 562 paths with $M_{10} \ge 2$ (the verification script does this). Note that $P(S_{10} \ge 2) = 386/1024 \approx 0.377$: the walk is much more likely to *visit* 2 than to *end* at or above 2.

The discrete formula $P(M_n \ge a) = P(S_n \ge a) + P(S_n > a)$ has an extra term because a lattice walk can end exactly at $a$ with positive probability. For Brownian motion $P(B(t) = x) = 0$, the two terms become equal, and the result is the clean factor 2 of the next section.

## 13.3 The distribution of the running maximum

### Definition and the proposition

The **running maximum** of Brownian motion up to time $t$ is

$$
M(t) = \max_{0 \le u \le t} B(u).
$$

The maximum exists because a continuous function on a closed interval attains its maximum. Since $B(0) = 0$, always $M(t) \ge 0$, and $M(t) \ge B(t)$. As $t$ grows, $M(t)$ can only stay the same or increase.

> **Theorem 13.3 (distribution of the maximum; Lecture 14)**
>
> For $x > 0$ and $t > 0$: $P[M(t) > x] = 2P[B(t) > x] = 2[1 - \Phi(x/\sqrt{t})]$.

The statement is startling the first time you see it. The event "the path was above $x$ at some moment before $t$" is exactly twice as likely as "the path is above $x$ at the moment $t$".

**Proof (following the lecture).** Fix $x > 0$ and $t > 0$ and consider the two sets of paths

$$
A_{\mathrm{END}}(t) = \{\omega : B(t) > x\}, \qquad A_{\mathrm{MAX}}(t) = \{\omega : M(t) \ge x\}.
$$

(We prove the version with $\ge$ first, because $\{M(t) \ge x\}$ is exactly "the path touches $x$ by time $t$", which is what reflection handles cleanly. The strict inequality is recovered in Step 5.)

*Step 1: one set contains the other.* If $B(t) > x$ then $M(t) \ge B(t) > x$. So $A_{\mathrm{END}} \subset A_{\mathrm{MAX}}$, and therefore $A_{\mathrm{MAX}} \cap A_{\mathrm{END}} = A_{\mathrm{END}}$.

*Step 2: split the larger set.* Every path in $A_{\mathrm{MAX}}$ either ends above $x$ or does not. Since $P[B(t) = x] = 0$ ($B(t)$ has a density), "does not end above $x$" may be replaced by "ends below $x$" at no cost in probability:

$$
P[A_{\mathrm{MAX}}] = P[A_{\mathrm{END}}] + P[M(t) \ge x,\ B(t) \le x] = P[A_{\mathrm{END}}] + P[M(t) \ge x,\ B(t) < x].
$$

*Step 3: reflect the second piece.* Take a path $\omega_0$ with $M(t) \ge x$ and $B(t) < x$. It reached $x$, so by continuity it touched $x$ at $\tau_x(\omega_0) < t$ (strictly, since $B(t) < x$). Conversely a path with $\tau_x < t$ and $B(t) < x$ has $M(t) \ge x$; so this second piece is exactly the set $\{\tau_x < t,\ B(t) < x\}$. The reflected path $B^\ast$ of $\omega_0$ coincides with it up to $\tau_x$ and then mirrors it, so $B^\ast(t) = 2x - B(t) > x$. The lecture puts it this way: by the reflection principle there is a path $\omega_1$ with $B(\cdot \mid \omega_1) = B^\ast(\cdot \mid \omega_0)$, "equally likely" as $\omega_0$, which ends above $x$. Precisely: the reflection map is its own inverse, it does not change $\tau_x$, and it exchanges the two sets of paths

$$
\{\tau_x < t,\ B(t) < x\} \quad\longleftrightarrow\quad \{\tau_x < t,\ B(t) > x\}.
$$

By Theorem 13.2 the reflected process has the same law as $B$, so these two sets have the same probability. The second set is just $A_{\mathrm{END}}$, because any path ending above $x$ must have crossed $x$ before $t$ (so $\tau_x < t$ automatically). Hence $P[M(t) \ge x,\ B(t) < x] = P[A_{\mathrm{END}}]$.

*Step 4: add up.* $P[M(t) \ge x] = P[A_{\mathrm{END}}] + P[A_{\mathrm{END}}] = 2P[B(t) > x] = 2[1 - \Phi(x/\sqrt{t})]$.

*Step 5: strict inequality.* The events $\{M(t) \ge x + 1/k\}$ increase to $\{M(t) > x\}$ as $k \to \infty$, so $P[M(t) > x] = \lim_k 2[1 - \Phi((x + 1/k)/\sqrt{t})] = 2[1 - \Phi(x/\sqrt{t})]$, because $\Phi$ is continuous. ∎

**Strict or weak inequality?** Both versions have the same right-hand side, so $P[M(t) = x] = 0$ for every $x > 0$ and we may write $>$ or $\ge$ as convenient. Section 13.4 uses the $\ge$ form.

**Numerical sanity check.** At $x = \sqrt{t}$ (one standard deviation) the formula gives $2[1 - \Phi(1)] = 2(0.15866) = 0.31731$. Simulating 2,000 random-walk approximations of Brownian motion on $0 \le u \le 1$ with 1,000 steps each, about 31% of the paths exceed 1 at some point, against about 16% that end above 1 (the verification script runs a larger simulation and confirms the formula to within sampling error).

### The law of M(t): the same as that of |B(t)|

For $m \ge 0$, the distribution function of $M(t)$ is

$$
P[M(t) \le m] = 1 - 2\Big[1 - \Phi\Big(\frac{m}{\sqrt{t}}\Big)\Big] = 2\Phi\Big(\frac{m}{\sqrt{t}}\Big) - 1 .
$$

The same expression is $P[-m \le B(t) \le m] = \Phi(m/\sqrt{t}) - \Phi(-m/\sqrt{t}) = 2\Phi(m/\sqrt{t}) - 1$. So **$M(t)$ has the same distribution as $|B(t)|$**. Differentiating with respect to $m$ (chain rule, $\frac{d}{dm}\Phi(m/\sqrt{t}) = \varphi(m/\sqrt{t})/\sqrt{t}$) gives the density

$$
f_{M(t)}(m) = \frac{2}{\sqrt{t}}\,\varphi\Big(\frac{m}{\sqrt{t}}\Big) = \sqrt{\frac{2}{\pi t}}\; e^{-m^2/(2t)}, \qquad m \ge 0,
$$

the "half-normal" density: the normal bell folded over at 0, with its height doubled so that the area stays 1. Three consequences follow immediately.

- **Median.** $P[M(t) \le m] = \tfrac12$ means $\Phi(m/\sqrt{t}) = \tfrac34$, so the median of $M(t)$ is $\Phi^{-1}(3/4)\sqrt{t} \approx 0.6745\sqrt{t}$.
- **Mean.** $E[M(t)] = \int_0^\infty m \sqrt{2/(\pi t)}\, e^{-m^2/(2t)}\,dm$. With the substitution $v = m^2/(2t)$, $dv = (m/t)\,dm$, the integral is $\sqrt{2/(\pi t)} \cdot t \int_0^\infty e^{-v}\,dv = \sqrt{2t/\pi} \approx 0.7979\sqrt{t}$.
- **Square-root scaling.** Every quantile and the mean grow like $\sqrt{t}$, the same square-root law as for the fair random walk in Chapter 5. Quadrupling the horizon doubles the typical maximum.

A word of warning: $M(t)$ and $|B(t)|$ have the same distribution *at each fixed time*, but they are very different processes. $M$ never decreases; $|B|$ goes up and down. (A deeper theorem of Lévy says that $M(t) - B(t)$, the drawdown from the running maximum, has the same law *as a process* as $|B(t)|$. That is beyond the course, but it explains why drawdown statistics of driftless prices look like reflected Brownian motion.)

### Scaling to a real price

If $X(t) = \sigma B(t)$ then $\max_{u \le t} X(u) = \sigma M(t)$, so

$$
P\Big[\max_{0 \le u \le t} X(u) > x\Big] = P\Big[M(t) > \frac{x}{\sigma}\Big] = 2\Big[1 - \Phi\Big(\frac{x}{\sigma\sqrt{t}}\Big)\Big].
$$

The minimum follows by symmetry: $-B$ is also a standard Brownian motion, so $\min_{u \le t} B(u)$ has the law of $-M(t)$, and $P[\min_{u \le t} X(u) < -x] = 2[1 - \Phi(x/(\sigma\sqrt{t}))]$ for $x > 0$.

> **Worked example 13.2: will the stock touch +20% this year?**
>
> Model the log price of a stock as $\ln(S_t/S_0) = \sigma B(t)$ with annual volatility $\sigma = 0.25$, no drift, over $T = 1$ year. What is the probability that the price trades at or above $1.2\,S_0$ at some time during the year?
>
> *The level in log terms.* $S_t \ge 1.2 S_0$ exactly when $\ln(S_t/S_0) \ge \ln 1.2 = 0.18232$. In units of Brownian motion the level is $x/\sigma = 0.18232/0.25 = 0.72929$ (with $\sqrt{T} = 1$).
>
> *Touch probability.* $P[\text{touch}] = 2[1 - \Phi(0.72929)] = 2(0.23291) = 0.46583$.
>
> *Compare with the end-of-year probability.* $P[S_T > 1.2 S_0] = 1 - \Phi(0.72929) = 0.23291$, exactly half.
>
> *The typical high.* The expected maximum log return is $\sigma\sqrt{2T/\pi} = 0.25 \times 0.79788 = 0.19947$; the median maximum log return is $0.25 \times 0.67449 = 0.16862$, so in half of all years the year's high is above $e^{0.16862} S_0 = 1.1837\,S_0$.
>
> *The downside.* By symmetry, the probability of touching $0.8\,S_0$ (log level $\ln 0.8 = -0.22314$) is $2\Phi(-0.22314/0.25) = 2\Phi(-0.89257) = 0.37209$.
>
> *Interpretation.* A barrier 20% above the current price, which looks remote when you think only of the year-end price (23%), is touched in almost half of all years. This doubling is exactly why knock-out options are much cheaper than the corresponding ordinary options, and why stop orders get triggered more often than intuition suggests.

The assumption of zero drift matters. With an annual log drift of, say, 8%, the reflection argument no longer applies exactly; Exercise 14 and Section 13.7 show how drift changes hitting probabilities, and Chapter 18 prices barrier options properly under the risk-neutral drift.

### Watching the factor of two

The lecture's plot (MaxBrownianMotion.pdf) shows $P[M(t) > x]$ as a function of the horizon $t$ for the levels $x = 1, 2, 3$. Figure f13-2 reproduces it and adds, as dashed curves, the end-point probabilities $P[B(t) > x]$. Look at two features. First, at every $t$ each solid curve is exactly twice its dashed partner. Second, as $t \to \infty$ the solid curves climb towards 1 while the dashed ones level off at $\tfrac12$: given enough time, a driftless Brownian path reaches any level with certainty (Section 13.4 makes this precise), although at any particular late time it is above the level only half the time.

<!-- visual:f13-2 -->

The interactive below lets you test Theorem 13.3 against simulation and see a subtlety that matters in practice. A computer can only look at a path on a grid of $n$ times. The maximum over the grid is smaller than the true maximum, because the path can rise above $x$ and come back between two grid points. So a simulated barrier is touched *less* often than the formula says, and the discrepancy shrinks only like $1/\sqrt{n}$. Increase the number of steps and watch the empirical frequency creep up towards $2[1 - \Phi(x/\sqrt{t})]$. A readout shows the standard correction for a discretely monitored barrier (Broadie, Glasserman and Kou, 1997; beyond the course): shift the barrier up by $0.5826\sqrt{t/n}$. At the defaults ($x = 1$, $t = 1$, $n = 1000$) the exact continuous probability is 0.3173, the end-point probability 0.1587, and the corrected discrete-monitoring value $2[1 - \Phi(1 + 0.5826\sqrt{0.001})] = 0.3085$.

<!-- visual:i13-1 -->

## 13.4 The first hitting time density

### From the maximum to the hitting time

How long does it take a driftless Brownian path to reach the level $x > 0$? The lecture's slogan is "exploit the relationship between $\tau$ and $M(t)$". The relationship is an identity between events:

$$
\{\tau_x \le t\} = \{M(t) \ge x\}.
$$

Both directions are short. If $\tau_x \le t$, the path was at $x$ at time $\tau_x \le t$, so its maximum up to $t$ is at least $x$. If $M(t) \ge x$, the continuous path started at $0 < x$ and reached a height of at least $x$ by time $t$; by the intermediate value theorem it passed through $x$ itself at some time $\le t$, so $\tau_x \le t$. Notice that continuity is essential in the second direction.

Taking probabilities and using Theorem 13.3 (with $\ge$, which we showed is allowed),

$$
F(t \mid x) = P[\tau_x \le t] = P[M(t) \ge x] = 2\Big[1 - \Phi\Big(\frac{x}{\sqrt{t}}\Big)\Big], \qquad t > 0 .
$$

This is the distribution function of $\tau_x$. Its density is the derivative with respect to $t$.

### Differentiating carefully

Write $z(t) = x/\sqrt{t} = x\,t^{-1/2}$, so $F(t \mid x) = 2 - 2\Phi(z(t))$. By the chain rule,

$$
\frac{dF}{dt} = -2\,\varphi(z(t))\,z'(t), \qquad z'(t) = -\tfrac12\,x\,t^{-3/2}.
$$

The two minus signs cancel:

$$
f(t \mid x) = \frac{dF}{dt} = 2 \cdot \tfrac12\,x\,t^{-3/2}\,\varphi\Big(\frac{x}{\sqrt{t}}\Big) = x\,t^{-3/2}\,\frac{1}{\sqrt{2\pi}}\,e^{-x^2/(2t)} .
$$

> **Theorem 13.4 (first hitting time density; Lecture 14)**
>
> For a standard Brownian motion started at 0 and a level $x > 0$, the first hitting time $\tau_x$ has density $f(t \mid x) = \dfrac{x}{\sqrt{2\pi}}\, t^{-3/2}\, e^{-x^2/(2t)}$ for $0 < t < \infty$. For a level $x < 0$ the same formula holds with $x$ replaced by $|x|$, because $-B$ is also a standard Brownian motion.

Statisticians call this the **Lévy distribution** (with scale $x^2$); it is also the one-sided stable law of index $\tfrac12$, a first glimpse of the stable laws of Chapter 17.

### Reading the density

The density has a competition built into it. The factor $e^{-x^2/(2t)}$ is tiny for small $t$: reaching a distant level very quickly requires an unusually large early move. The factor $t^{-3/2}$ decays for large $t$, but only slowly. Five properties follow.

**1. The level is reached with probability 1.** As $t \to \infty$, $x/\sqrt{t} \to 0$ and $F(t \mid x) \to 2[1 - \Phi(0)] = 2 \cdot \tfrac12 = 1$. So $P[\tau_x < \infty] = 1$: a driftless Brownian path eventually reaches every level. This is the continuous counterpart of Chapter 5's result that a fair gambler is certain eventually to be \$1 ahead.

**2. A neat representation.** Let $Z$ be standard normal. For $t > 0$,

$$
P\Big[\frac{x^2}{Z^2} \le t\Big] = P\Big[Z^2 \ge \frac{x^2}{t}\Big] = P\Big[|Z| \ge \frac{x}{\sqrt{t}}\Big] = 2\Big[1 - \Phi\Big(\frac{x}{\sqrt{t}}\Big)\Big] = P[\tau_x \le t].
$$

So $\tau_x$ has the same distribution as $x^2/Z^2$. In particular $\tau_x$ has the law of $x^2 \tau_1$: doubling the distance to the level multiplies every quantile of the waiting time by *four*. This is the Brownian scaling of Chapter 12 seen from the time axis: distances scale like $\sqrt{\text{time}}$, so times scale like distance squared.

**3. Mode.** The most likely hitting time maximises $\ln f = \text{const} - \tfrac32 \ln t - x^2/(2t)$. Setting the derivative to zero, $-\tfrac{3}{2t} + \tfrac{x^2}{2t^2} = 0$, so $t = x^2/3$. (The second derivative there is negative, so it is a maximum.)

**4. Median.** $F(t \mid x) = \tfrac12$ means $1 - \Phi(x/\sqrt{t}) = \tfrac14$, that is $x/\sqrt{t} = \Phi^{-1}(3/4) = 0.67449$, so the median is $t = x^2/0.67449^2 \approx 2.1981\,x^2$. The median is more than six times the mode: the distribution is heavily skewed to the right.

**5. The mean is infinite.** For large $t$ the survival probability is

$$
P[\tau_x > t] = 1 - F(t \mid x) = 2\Phi\Big(\frac{x}{\sqrt{t}}\Big) - 1 \approx 2\varphi(0)\frac{x}{\sqrt{t}} = x\sqrt{\frac{2}{\pi t}},
$$

using $\Phi(z) \approx \tfrac12 + \varphi(0)z$ for small $z$. For a nonnegative random variable $E[\tau_x] = \int_0^\infty P[\tau_x > t]\,dt$, and $\int^\infty t^{-1/2}\,dt$ diverges. So $E[\tau_x] = \infty$, even though $\tau_x$ is finite with probability 1 and its median is a modest $2.2x^2$. Again Chapter 5 found the same phenomenon for the fair walk: the walk surely hits $+1$, but the expected waiting time is infinite. The tail $P[\tau_x > t] \sim x\sqrt{2/(\pi t)}$ is a *power law*, the kind of heavy tail Chapter 11 met in crowd behaviour.

> **Worked example 13.3: how long until the level is hit?**
>
> *Standard units.* For $x = 1$: $P[\tau_1 \le 1] = 2[1 - \Phi(1)] = 0.31731$ and $P[\tau_1 \le 4] = 2[1 - \Phi(0.5)] = 0.61708$. The density at $t = 1$ is $f(1 \mid 1) = e^{-1/2}/\sqrt{2\pi} = 0.24197$, and at $t = 0.5$ it is $0.5^{-3/2} e^{-1}/\sqrt{2\pi} = 0.41511$. The mode is $1/3$, the median $2.1981$.
>
> *A drawdown question.* A stock has annual volatility $\sigma = 0.3$ and (as an approximation) no drift in its log price. How long until it first trades 25% below today's price? The log level is $\ln 0.75 = -0.28768$; in Brownian units the distance is $0.28768/0.3 = 0.95894$. Because $-B$ is a standard Brownian motion, the waiting time has the law of $\tau_{0.95894}$.
>
> - Probability of hitting within 1 year: $2[1 - \Phi(0.95894)] = 0.33759$.
> - Within 3 years: $2[1 - \Phi(0.95894/\sqrt{3})] = 2[1 - \Phi(0.55364)] = 0.57982$.
> - Median waiting time: $0.95894^2 \times 2.1981 = 2.0213$ years.
> - Most likely waiting time (mode): $0.95894^2/3 = 0.30652$ years, about 16 weeks.
>
> *Sanity check.* The probability within 3 years (0.58) is above $\tfrac12$, consistent with a median of about 2.02 years; the mode is far below the median, as property 4 predicts.
>
> *Interpretation.* A risk manager who says "a 25% fall typically takes about two years" and one who says "it most likely happens within four months" are both right; the distribution is that skewed. Nor is there a meaningful "expected time" to quote, because it is infinite.

The lecture's plot (HittingTimeDensity.pdf) shows $f(t \mid x)$ for the levels $x = 1, 2, 3$ on $0 < t \le 5$. In the lecturer's words, for level 1 there is a "nice unimodal distribution" for a "relatively short" time, while for higher levels the hitting time distribution "spreads out". Figure f13-3 reproduces the three curves and marks each mode $x^2/3$ and median $2.198x^2$. For $x = 3$ the median is 19.8, far to the right of the plotted window; what you see is only the rising flank of a very long distribution.

<!-- visual:f13-3 -->

### Limitations

Three hypotheses were used and each can fail in practice. The path must be continuous (otherwise $M(t) \ge x$ does not force a visit to $x$; a stock can gap through a stop level overnight). The process must have no drift (otherwise reflection changes the law; Section 13.7 handles drift for two-sided barriers). And the volatility must be constant over the horizon; with changing volatility (Chapter 15) the "clock" of the Brownian motion runs at a varying speed, and $t$ must be replaced by the accumulated variance, a point Section 13.9 makes precise.

## 13.5 Reflected and absorbed Brownian motion

The word "reflected" is used in the lecture in two different senses, and it is worth separating them. In Section 13.2 the *reflected path* $B^\ast$ mirrored a path after it hit $x$, and the result was again an ordinary Brownian motion. In this section, following the lecture's "Extensions" slide, **reflected Brownian motion** means a process that bounces off a barrier and stays on one side of it. A close relative, **absorbed Brownian motion**, sticks to the barrier forever once it touches it. One models a quantity that cannot be negative but keeps moving (a queue length, an inventory, the distance of a price from its running maximum); the other models a quantity that dies at zero (the equity of a firm that goes bankrupt).

### Reflected Brownian motion at zero

Define

$$
R(t) = |B(t)| =
\begin{cases}
B(t), & B(t) \ge 0,\\
-B(t), & B(t) < 0 .
\end{cases}
$$

Whenever $B$ dips below zero, $R$ shows the mirror image above zero. The path of $R$ is continuous and nonnegative and touches zero exactly when $B$ does.

**Distribution.** For $r \ge 0$, $P[R(t) \le r] = P[-r \le B(t) \le r] = 2\Phi(r/\sqrt{t}) - 1$, with density $\sqrt{2/(\pi t)}\,e^{-r^2/(2t)}$ for $r \ge 0$. This is the half-normal law we met for $M(t)$ in Section 13.3.

**Moments.** The lecture states $E[R(t)] = \sqrt{2t/\pi}$ and $\mathrm{Var}[R(t)] = (1 - 2/\pi)t$; the lecturer adds that "it's fairly easy to show". Here is the showing. The mean was computed in Section 13.3 by the substitution $v = r^2/(2t)$:

$$
E[R(t)] = \int_0^\infty r\,\sqrt{\frac{2}{\pi t}}\,e^{-r^2/(2t)}\,dr = \sqrt{\frac{2}{\pi t}}\;t = \sqrt{\frac{2t}{\pi}} \approx 0.7979\sqrt{t}.
$$

For the second moment no integral is needed: $R(t)^2 = B(t)^2$, so $E[R(t)^2] = E[B(t)^2] = \mathrm{Var}[B(t)] = t$. Therefore

$$
\mathrm{Var}[R(t)] = E[R(t)^2] - (E[R(t)])^2 = t - \frac{2t}{\pi} = \Big(1 - \frac{2}{\pi}\Big)t \approx 0.3634\,t .
$$

(In the extracted slide text the factor appears garbled as "$(1 - \pi 2)$"; the transcript confirms the intended $1 - 2/\pi$.) Two remarks. The mean grows with $t$ even though $B$ has mean zero: the folding throws away the sign, so $R$ drifts away from the barrier like $\sqrt{t}$. And the variance of $R(t)$ is only 36% of that of $B(t)$, because folding halves the range of possible values.

**Transition law.** $R$ is a Markov process: given $R(s) = r$, the future depends only on $r$, since by the symmetry of Brownian motion it makes no difference whether $B(s) = r$ or $B(s) = -r$. Starting from $B(s) = r$, the value $R(s + h) = |B(s + h)|$ is at $r' \ge 0$ if $B(s + h)$ is at $r'$ or at $-r'$, so its density is

$$
p_R(r, r'; h) = \frac{1}{\sqrt{h}}\Big[\varphi\Big(\frac{r' - r}{\sqrt{h}}\Big) + \varphi\Big(\frac{r' + r}{\sqrt{h}}\Big)\Big], \qquad r' \ge 0 .
$$

The second term is the contribution of the "image" point $-r$. For example, with $r = 1$, $h = 1$, the density at $r' = 1$ is $\varphi(0) + \varphi(2) = 0.39894 + 0.05399 = 0.45293$. Keep this formula in mind; absorbed Brownian motion has the same formula with a minus sign.

### Absorbed Brownian motion

Now start a Brownian motion at $x > 0$ (that is, $B(0) = x$, so $B(t) - x$ is a standard Brownian motion), let $\tau_0$ be the first time it hits zero, and define

$$
A(t) =
\begin{cases}
B(t), & t \le \tau_0,\\
0, & t > \tau_0 .
\end{cases}
$$

The lecture's suggested application: the price of an asset that "can go bankrupt". The price moves like a Brownian motion while the company is viable and is absorbed at zero when it fails. The lecture's instruction is to "apply the reflection principle to derive the probability model". Let us do it. Write $P_x$ for probabilities when the motion starts at $x$.

**The atom at zero.** $A(t) = 0$ exactly when the path has hit zero by time $t$. Hitting 0 from $x$ is hitting the level $-x$ for the standard Brownian motion $B - x$, so by Section 13.4

$$
P_x[A(t) = 0] = P_x[\tau_0 \le t] = 2\Big[1 - \Phi\Big(\frac{x}{\sqrt{t}}\Big)\Big] = 2\Phi\Big(-\frac{x}{\sqrt{t}}\Big).
$$

So $A(t)$ is neither discrete nor continuous: it has a point mass at 0 and a density on $(0, \infty)$.

**The surviving part.** For $y > 0$, $A(t) > y$ means the path ends above $y$ *and* has not hit zero:

$$
P_x[A(t) > y] = P_x[B(t) > y] - P_x[B(t) > y,\ \tau_0 \le t].
$$

The subtracted term counts paths that touched zero and then climbed back above $y$. Reflect them about the level 0 after $\tau_0$ (Theorem 13.2, applied to $B - x$ and the level $-x$). Each such path becomes a path that ends below $-y$; conversely, every path ending below $-y < 0$ must have touched zero, and reflecting it gives a path that touched zero and ends above $y$. So

$$
P_x[B(t) > y,\ \tau_0 \le t] = P_x[B(t) < -y] = \Phi\Big(\frac{-y - x}{\sqrt{t}}\Big),
$$

and therefore

$$
P_x[A(t) > y] = \Big[1 - \Phi\Big(\frac{y - x}{\sqrt{t}}\Big)\Big] - \Phi\Big(\frac{-y - x}{\sqrt{t}}\Big), \qquad y > 0 .
$$

Differentiating in $y$ and changing sign gives the density on $(0, \infty)$:

$$
f_{A(t)}(y) = \frac{1}{\sqrt{t}}\Big[\varphi\Big(\frac{y - x}{\sqrt{t}}\Big) - \varphi\Big(\frac{y + x}{\sqrt{t}}\Big)\Big], \qquad y > 0 .
$$

Physicists call this the **method of images**: the free normal density centred at $x$, minus a "negative image" density centred at $-x$. The subtraction makes the density vanish at $y = 0$, as it must: a path near zero is about to be absorbed.

**Checks.** (1) Total mass on $(0, \infty)$: set $y \downarrow 0$ in $P_x[A(t) > y]$ to get $[1 - \Phi(-x/\sqrt{t})] - \Phi(-x/\sqrt{t}) = 1 - 2\Phi(-x/\sqrt{t})$, which together with the atom adds up to 1. (2) The mean is

$$
E_x[A(t)] = \int_0^\infty y\,f_{A(t)}(y)\,dy = x .
$$

To see this without computing, substitute $y \to -y$ in the integral of the image term: $\int_0^\infty y\,\varphi((y + x)/\sqrt{t})\,dy/\sqrt{t} = -\int_{-\infty}^0 y\,\varphi((y - x)/\sqrt{t})\,dy/\sqrt{t}$. So the two terms combine into $\int_{-\infty}^\infty y\,\varphi((y - x)/\sqrt{t})\,dy/\sqrt{t}$, the mean of $N(x, t)$, which is $x$. This is the stopping-time theorem of Chapter 5 in continuous form: a fair game stopped at a stopping time (here $t \wedge \tau_0$, the smaller of $t$ and $\tau_0$, which is bounded) is still fair.

> **Worked example 13.4: a firm one standard deviation from default**
>
> Measure a firm's equity value in units such that it moves like a Brownian motion with $\sigma = 1$ per year, absorbed at 0 (bankruptcy). Today the value is $x = 1$. Look one year ahead, $t = 1$.
>
> *Probability of bankruptcy within the year.* $P_1[A(1) = 0] = 2\Phi(-1) = 0.31731$.
>
> *Probability of surviving with value above today's.* $P_1[A(1) > 1] = [1 - \Phi(0)] - \Phi(-2) = 0.5 - 0.02275 = 0.47725$. Without absorption it would be exactly 0.5; the difference 0.02275 is the probability of paths that went bankrupt and "would have" recovered.
>
> *Density at today's value.* $f_{A(1)}(1) = \varphi(0) - \varphi(2) = 0.39894 - 0.05399 = 0.34495$.
>
> *Mean and survivorship bias.* $E_1[A(1)] = 1$: the fair game stays fair. But the firms that survive (probability $1 - 0.31731 = 0.68269$) have average value $1/0.68269 = 1.46479$. An analyst who studies only surviving firms sees an average gain of 46% and wrongly concludes that the process has positive drift.

Figure f13-4 shows the absorbed density for $x = 1$ at three horizons, $t = 0.25$, 1 and 4, with the atom at zero drawn as a bar of height equal to its probability (0.0455, 0.3173 and 0.6171). Notice how the density is pinned to zero at the barrier, how the surviving mass shrinks and spreads, and how the mean stays at 1 throughout, with the atom carrying ever more of the probability.

<!-- visual:f13-4 -->

**Beyond the course: structural credit models.** Treating a firm's asset value as a diffusion absorbed at a default barrier is the idea behind the Black–Cox (1976) model of corporate debt; the default probability $2\Phi(-x/\sqrt{t})$ above is its driftless special case. Real models add drift and use a lognormal asset value, but the reflection argument is the same.

## 13.6 Brownian motion with drift and the infinitesimal one-step analysis

### Increments of X over a short time

Prices have drift, and the reflection argument cannot handle it. The lecture turns to a different, more general method. Consider $X(t) = \mu t + \sigma B(t)$, with drift parameter $\mu$ and volatility parameter $\sigma > 0$. Like standard Brownian motion, $X$ has independent increments with $\mathrm{Var}[X(t) - X(s)] = \sigma^2 |t - s|$. Over a short interval of length $\Delta t$,

$$
\Delta X = X(t + \Delta t) - X(t) = \mu\,\Delta t + \sigma\,[B(t + \Delta t) - B(t)] = \mu\,\Delta t + \sigma\,\Delta B,
$$

with $\Delta B \sim N(0, \Delta t)$ independent of everything that happened up to time $t$. So, exactly,

$$
\Delta X \sim N(\mu\,\Delta t,\ \sigma^2\,\Delta t), \qquad E[\Delta X] = \mu\,\Delta t, \qquad \mathrm{Var}[\Delta X] = \sigma^2\,\Delta t .
$$

### Which powers of the increment matter?

Write $a = o(\Delta t)$ ("little o of $\Delta t$") if $a/\Delta t \to 0$ as $\Delta t \to 0$: $a$ is negligible compared with $\Delta t$. The lecture records how the powers of $\Delta X$ behave. Write $\Delta X = m + sZ$ with $m = \mu\,\Delta t$, $s = \sigma\sqrt{\Delta t}$ and $Z \sim N(0, 1)$, and use $E[Z] = E[Z^3] = 0$, $E[Z^2] = 1$, $E[Z^4] = 3$ (Chapter 4). Expanding the powers:

$$
\begin{aligned}
E[(\Delta X)^2] &= m^2 + s^2 = \sigma^2\,\Delta t + \mu^2\,(\Delta t)^2 = \sigma^2\,\Delta t + o(\Delta t),\\
E[(\Delta X)^3] &= m^3 + 3ms^2 = \mu^3 (\Delta t)^3 + 3\mu\sigma^2(\Delta t)^2 = o(\Delta t),\\
E[(\Delta X)^4] &= m^4 + 6m^2s^2 + 3s^4 = 3\sigma^4(\Delta t)^2 + 6\mu^2\sigma^2(\Delta t)^3 + \mu^4(\Delta t)^4 = o(\Delta t).
\end{aligned}
$$

More generally $E[|\Delta X|^c] \le \text{const} \cdot (\Delta t)^{c/2}$ for small $\Delta t$, which is $o(\Delta t)$ whenever $c > 2$. The table shows the three ratios for $\mu = 0.08$ and $\sigma = 0.2$ (a typical stock, in annual units):

| $\Delta t$ | $E[(\Delta X)^2]/\Delta t$ | $E[(\Delta X)^3]/\Delta t$ | $E[(\Delta X)^4]/\Delta t$ |
|---|---|---|---|
| 0.1 | 0.040640 | 0.00096512 | 0.00049540 |
| 0.01 | 0.040064 | 0.000096051 | 0.000048154 |
| 0.001 | 0.0400064 | 0.0000096005 | 0.0000048015 |

The first column settles at $\sigma^2 = 0.04$; the other two shrink by a factor of 10 each time $\Delta t$ does. This is the key fact about Brownian increments. For a smooth function, $\Delta f \approx f'\,\Delta t$, and the *square* of the increment is of order $(\Delta t)^2$, negligible. For Brownian motion the increment itself is of order $\sqrt{\Delta t}$ and its square is of order $\Delta t$: **the second-order term survives**, while third and higher orders vanish.

### Why we care: expanding a function of X

The lecturer explains why these orders matter: "we're going to be working, ultimately, with, say, a value of some derivative that depends upon X of t", and the dynamics of derivative prices "can be written as a Taylor series". If $g$ is a twice continuously differentiable function, Taylor's theorem gives

$$
g(X(t) + \Delta X) = g(X(t)) + g'(X(t))\,\Delta X + \tfrac12 g''(X(t))\,(\Delta X)^2 + (\text{terms of order } |\Delta X|^3).
$$

Take the expectation given $X(t) = x$ and use the moments above:

$$
E[g(x + \Delta X)] - g(x) = \Big[\mu\,g'(x) + \tfrac12\sigma^2\,g''(x)\Big]\Delta t + o(\Delta t).
$$

This single formula is the **infinitesimal one-step analysis**. The expected change in $g(X)$ over a short time is proportional to $\Delta t$, with coefficient $\mu g' + \tfrac12\sigma^2 g''$. The $\tfrac12\sigma^2 g''$ term is absent from ordinary calculus; it comes entirely from $E[(\Delta X)^2] \approx \sigma^2\,\Delta t$. Chapter 20 develops it into Itô's lemma, and Chapter 18 uses it to derive the Black–Scholes equation. In the next section it solves a problem outright.

(One caution on rigour. We assumed $g$ is smooth and that the remainder's expectation is $o(\Delta t)$. Both hold if $g$ has bounded continuous third derivative, by the moment bound above; the lecture states the assumption as "assume twice differentiable", and that is the standard working hypothesis.)

## 13.7 Gambler's ruin for Brownian motion

### The problem

Chapter 5 solved the gambler's ruin problem for a random walk: starting between two levels, which one is reached first? The lecturer introduces the continuous version as a generalisation of that problem. Let $X(t)$ be Brownian motion with drift $\mu$ and variance $\sigma^2$ per unit time, started at $X(0) = x$, and fix two levels $a < x < b$. The **exit time** is

$$
\tau = \min\{u : X(u) = b \text{ or } X(u) = a\},
$$

and the question is the probability of exiting at the top,

$$
u(x) = P[X(\tau) = b \mid X(0) = x].
$$

For a trader, $x$ is today's log price, $b$ the take-profit level and $a$ the stop-loss level. For a gambler, $x - a$ is your capital and $b - x$ your opponent's. For a firm, $a$ is the default barrier and $b$ a level at which debt is refinanced.

### Step 0: the game ends

First, $P[\tau < \infty] = 1$. Split time into unit intervals. In each interval $[k, k + 1]$, the increment $X(k + 1) - X(k)$ is $N(\mu, \sigma^2)$, independent of the past, and it exceeds the width $b - a$ with probability $p_0 = 1 - \Phi((b - a - \mu)/\sigma) > 0$. If the path is still inside $(a, b)$ at time $k$ and then rises by more than $b - a$, it must have crossed $b$ during the interval (continuity again). So the probability of still being inside after $n$ intervals is at most $(1 - p_0)^n \to 0$. The same bound gives $P[\tau > n] \le (1 - p_0)^n$, so $E[\tau] \le \sum_{n \ge 0} (1 - p_0)^n = 1/p_0 < \infty$. In contrast with the one-sided hitting time of Section 13.4, a two-sided exit time has a finite mean.

### Step 1: the one-step equation

Start at a point $x$ strictly between $a$ and $b$ and watch the process for a very short time $\Delta t$. The lecture asks us to "consider $\Delta t$ so small that $P(\tau \in (0, \Delta t))$ is negligible". (It is: leaving the interval in time $\Delta t$ requires a move of size at least $\min(x - a, b - x)$, whose probability is smaller than any power of $\Delta t$.) At time $\Delta t$ the process is at $x + \Delta X$, and, by the Markov property, from there it faces the same problem afresh. So

$$
u(x) = E[u(x + \Delta X)] + o(\Delta t),
$$

where the expectation is over the random increment $\Delta X = X(\Delta t) - X(0) \sim N(\mu\,\Delta t, \sigma^2\,\Delta t)$.

### Step 2: Taylor expansion

Assume, as the lecture does, that $u$ is twice differentiable. By the one-step analysis of Section 13.6,

$$
E[u(x + \Delta X)] = u(x) + (\mu\,\Delta t)\,u'(x) + \tfrac12(\sigma^2\,\Delta t)\,u''(x) + o(\Delta t).
$$

Comparing with Step 1, the $u(x)$ terms cancel:

$$
0 = \mu\,u'(x)\,\Delta t + \tfrac12\sigma^2\,u''(x)\,\Delta t + o(\Delta t).
$$

Divide by $\Delta t$ and let $\Delta t \to 0$; the $o(\Delta t)/\Delta t$ term vanishes and we are left with an ordinary differential equation with two boundary conditions:

$$
\tfrac12\sigma^2\,u''(x) + \mu\,u'(x) = 0 \quad (a < x < b), \qquad u(a) = 0, \quad u(b) = 1 .
$$

The boundary conditions say the obvious: started at $a$ you have already lost; started at $b$ you have already won.

### Step 3: solving the equation

The lecturer solves this at the board, remarking that "it's maybe been a number of years since people have taken differential equations". The trick is to treat $v = u'$ as the unknown. The equation becomes $v' = -(2\mu/\sigma^2)\,v$, a first-order equation. Where $v \ne 0$, divide by $v$:

$$
\frac{v'(x)}{v(x)} = \frac{d}{dx}\ln|v(x)| = -\frac{2\mu}{\sigma^2}.
$$

Integrating, $\ln|v(x)| = -2\mu x/\sigma^2 + \text{const}$, so $v(x) = C e^{-2\mu x/\sigma^2}$ for a constant $C$. Integrating once more:

- if $\mu \ne 0$: $u(x) = A e^{-2\mu x/\sigma^2} + B$, with $A = -C\sigma^2/(2\mu)$;
- if $\mu = 0$: $v = C$ is constant and $u(x) = Ax + B$.

(The solution $v \equiv 0$, $u$ constant, is included as $A = 0$, and it cannot satisfy both boundary conditions.) These are the lecture's two general solutions. Now impose $u(a) = 0$ and $u(b) = 1$. Write $g(x) = e^{-2\mu x/\sigma^2}$ when $\mu \ne 0$ and $g(x) = x$ when $\mu = 0$; in both cases $u = Ag + B$. From $Ag(a) + B = 0$ and $Ag(b) + B = 1$, subtracting gives $A = 1/(g(b) - g(a))$ and then $B = -g(a)/(g(b) - g(a))$. So $u(x) = (g(x) - g(a))/(g(b) - g(a))$.

> **Theorem 13.5 (gambler's ruin for Brownian motion; Lecture 14)**
>
> Let $X(t) = x + \mu t + \sigma B(t)$ with $a < x < b$. The probability of reaching $b$ before $a$ is $u(x) = \dfrac{g(x) - g(a)}{g(b) - g(a)}$, where $g(x) = e^{-2\mu x/\sigma^2}$ if $\mu \ne 0$ and $g(x) = x$ if $\mu = 0$. Explicitly, for $\mu \ne 0$, $u(x) = \dfrac{e^{-2\mu x/\sigma^2} - e^{-2\mu a/\sigma^2}}{e^{-2\mu b/\sigma^2} - e^{-2\mu a/\sigma^2}}$, and for $\mu = 0$, $u(x) = \dfrac{x - a}{b - a}$.

**Checks.** (1) Boundary values: $u(a) = 0$ and $u(b) = 1$ by construction. (2) Continuity in $\mu$: for small $\mu$, $g(x) \approx 1 - 2\mu x/\sigma^2$, so the numerator is approximately $-2\mu(x - a)/\sigma^2$ and the denominator $-2\mu(b - a)/\sigma^2$; their ratio tends to $(x - a)/(b - a)$, the driftless answer. (3) Only the combination $2\mu/\sigma^2$ enters, together with the distances $x - a$ and $b - a$. Doubling the volatility has the same effect as quartering the drift: what matters is drift *relative to* noise.

### A second proof, by a martingale

Chapter 5 solved the biased random walk "elegantly" with the martingale $(q/p)^{S_n}$. The continuous analogue is $g(X(t)) = e^{-\theta X(t)}$ with $\theta = 2\mu/\sigma^2$. Given the path up to time $t$, the increment $X(t + s) - X(t)$ is $N(\mu s, \sigma^2 s)$, and the normal moment generating function (Chapter 4) gives

$$
E\big[e^{-\theta(X(t+s) - X(t))}\big] = e^{-\theta\mu s + \frac12\theta^2\sigma^2 s} = e^{-2\mu^2 s/\sigma^2 + 2\mu^2 s/\sigma^2} = 1 .
$$

So $E[g(X(t + s)) \mid \mathcal{F}_t] = g(X(t))$: the process $g(X(t))$ is a martingale. Stopped at $\tau$ it stays between $g(a)$ and $g(b)$, so the stopping-time theorem with bounded convergence (Chapter 5, Section 5.8) applies and gives $g(x) = E[g(X(\tau))] = u\,g(b) + (1 - u)\,g(a)$. Solving for $u$ gives Theorem 13.5 again, this time without assuming $u$ is differentiable. For $\mu = 0$ the martingale is $X$ itself, and $x = ub + (1 - u)a$. In the one-step language of Section 13.6, $g$ solves $\tfrac12\sigma^2 g'' + \mu g' = 0$, so the expected change of $g(X)$ over a short time is zero, which is the martingale property in infinitesimal form. The function $g$ is called the **scale function** of $X$: it is the change of coordinates in which the drifting process becomes a fair game.

> **Worked example 13.5: the lecture's curves**
>
> The lecture's plots (GamblersRuin.pdf) take $\sigma = 1$, $a = 0$ and $b = 3$ (and also $b = 1$), and draw $u(x)$ for drifts from $-3$ to $3$. Compute $u(1.5)$, the probability of reaching 3 before 0 from the midpoint, for $\mu = 0.5$.
>
> *Scale function.* $2\mu/\sigma^2 = 1$, so $g(x) = e^{-x}$: $g(0) = 1$, $g(1.5) = e^{-1.5} = 0.22313$, $g(3) = e^{-3} = 0.04979$.
>
> *Probability.* $u(1.5) = \dfrac{0.22313 - 1}{0.04979 - 1} = \dfrac{-0.77687}{-0.95021} = 0.81757$.
>
> *The other drifts.* The same computation, for the starting points $x = 1$ and $x = 1.5$, gives the table below.

| drift $\mu$ | $u(1)$ | $u(1.5)$ |
|---|---|---|
| 3 | 0.99752 | 0.99988 |
| 1 | 0.86681 | 0.95257 |
| 0.5 | 0.66524 | 0.81757 |
| 0 | 0.33333 | 0.50000 |
| $-0.5$ | 0.09003 | 0.18243 |
| $-1$ | 0.01588 | 0.04743 |
| $-3$ | 0.0000061 | 0.00012 |

At $\mu = 0$ the answer is the distance ratio $x/b$. At the midpoint, $u_{\mu}(1.5) + u_{-\mu}(1.5) = 1$ (for example $0.81757 + 0.18243 = 1$): reversing the drift and swapping the roles of the barriers is a mirror image of the whole problem. A modest drift has a large effect: with $\mu = 0.5$ the midpoint start wins 82% of the time, not 50%.

Figure f13-5 shows the lecture's two panels for $b = 3$: positive drifts $\mu = 0.5, 1, \ldots, 3$ (and $\mu = 0.0001$, which is indistinguishable from the straight line $x/3$), and negative drifts $\mu = -0.5, \ldots, -3$. As the lecturer puts it, with no drift "the closer you are to $b$, the more likely you will be to hit $b$ first", and increasing the magnitude of a negative drift gives "lower and lower probabilities".

<!-- visual:f13-5 -->

### How long does the game last?

The same method computes the expected exit time $w(x) = E[\tau \mid X(0) = x]$ (an extension of the lecture's method; Chapter 5 found the discrete answer $AB$ for the fair walk). In a short time $\Delta t$ the clock advances by $\Delta t$ and the process restarts from $x + \Delta X$, so $w(x) = \Delta t + E[w(x + \Delta X)] + o(\Delta t)$. Taylor expansion and division by $\Delta t$ give

$$
\tfrac12\sigma^2\,w''(x) + \mu\,w'(x) = -1, \qquad w(a) = w(b) = 0 .
$$

For $\mu = 0$, $w'' = -2/\sigma^2$, so $w$ is a downward parabola vanishing at $a$ and $b$:

$$
w(x) = \frac{(x - a)(b - x)}{\sigma^2}.
$$

For $\mu \ne 0$, the quickest route is a martingale. The process $X(t) - \mu t$ is a martingale, and since $E[\tau] < \infty$ (Step 0) the stopping-time theorem gives $E[X(\tau)] - \mu E[\tau] = x$. But $E[X(\tau)] = b\,u(x) + a\,(1 - u(x)) = a + (b - a)u(x)$. Hence

$$
w(x) = E[\tau] = \frac{(b - a)\,u(x) - (x - a)}{\mu}, \qquad \mu \ne 0 .
$$

(Exercise 12 asks you to check that this satisfies the differential equation.) In the lecture's setting $a = 0$, $b = 3$, $\sigma = 1$, from $x = 1.5$: $w = 2.25$ with no drift, $1.90545$ for $\mu = \pm 0.5$ and $1.35772$ for $\mu = \pm 1$. Drift in either direction pushes the path to one of the barriers sooner.

> **Worked example 13.6: take profit at +10%, stop loss at −5%**
>
> A trader buys a stock whose log price is Brownian motion with drift $\mu = 0.08$ and volatility $\sigma = 0.2$ per year, and exits at $+10\%$ or $-5\%$, whichever comes first. Start the log price at $x = 0$.
>
> *Barriers in log terms.* $b = \ln 1.10 = 0.095310$ and $a = \ln 0.95 = -0.051293$.
>
> *Scale function.* $2\mu/\sigma^2 = 0.16/0.04 = 4$, so $g(x) = e^{-4x}$: $g(0) = 1$, $g(a) = e^{0.205173} = 1.22774$, $g(b) = e^{-0.381241} = 0.68301$.
>
> *Probability of taking profit.* $u(0) = \dfrac{1 - 1.22774}{0.68301 - 1.22774} = \dfrac{-0.22774}{-0.54473} = 0.41808$.
>
> *Comparison.* With zero drift, $u(0) = 0.051293/0.146603 = 0.34988$; with drift $-0.08$, $u(0) = 0.28555$. The stop is closer than the target, so even with positive drift the trade is stopped out more often than not.
>
> *Expected holding time.* $w(0) = \dfrac{0.146603 \times 0.41808 - 0.051293}{0.08} = 0.12498$ years, about 31.5 trading days (of 252 per year). With zero drift, $w(0) = 0.051293 \times 0.095310/0.04 = 0.12222$ years, about 30.8 trading days.
>
> *Sanity check.* The expected log return at exit is $a + (b - a)u(0) = -0.051293 + 0.146603 \times 0.41808 = 0.0100$, which equals $\mu\,w(0) = 0.08 \times 0.12498 = 0.0100$, as the martingale $X(t) - \mu t$ requires. A stop-loss/take-profit rule does not create expected log return; it only reshapes its distribution.

### One barrier only

Let the upper barrier recede, $b \to \infty$. If $\mu > 0$, then $g(b) = e^{-2\mu b/\sigma^2} \to 0$ and $u(x) \to 1 - g(x)/g(a) = 1 - e^{-2\mu(x - a)/\sigma^2}$. So

$$
P[\text{a Brownian motion with drift } \mu > 0 \text{ ever falls to } a] = e^{-2\mu(x - a)/\sigma^2},
$$

because the events "reaches $a$ before $b$" increase to "ever reaches $a$" as $b \to \infty$, so their probabilities $1 - u(x)$ converge to the probability of ever reaching $a$. This is less than 1: with positive drift there is a positive probability of *never* being ruined. (If $\mu \le 0$ the same limit gives probability 1.) Turned around: for a Brownian motion with *negative* drift $\mu < 0$ started at 0, the probability of ever rising to $y > 0$ is $e^{-2|\mu|y/\sigma^2}$. In other words, the all-time maximum $\sup_{t \ge 0} X(t)$ is exponentially distributed with rate $2|\mu|/\sigma^2$. Exercise 14 applies this to the solvency of an insurer.

**Limitations.** Theorem 13.5 assumes constant $\mu$ and $\sigma$ and a continuous path. Real prices jump (a stop-loss order can be filled well below its level after bad news) and their volatility changes; in both cases the formula is an approximation whose quality depends on the horizon. It is also the probability under the *real-world* drift; Chapter 18 explains why derivative prices use a different, risk-neutral drift.

## 13.8 Brownian paths are continuous but not differentiable

Look at any simulated Brownian path, at any magnification, and it is jagged. Chapter 12's scaling property explains why magnification does not help: on the time interval $[0, c]$, the rescaled path $B(cs)/\sqrt{c}$ is again a standard Brownian motion, so a zoomed-in piece looks statistically like the whole. A smooth curve, by contrast, looks like a straight line when you zoom in. The lecture states the consequence.

> **Proposition 13.6 (non-differentiability; Lecture 14)**
>
> With probability 1, the path of a Brownian motion is not differentiable at $t$, for any given $t \ge 0$.

**Proof (following the lecture, with the limit made precise).** Fix $t$. The increment $\Delta B(t) = B(t + \Delta t) - B(t)$ is $N(0, \Delta t)$, so the difference quotient

$$
D_{\Delta t} = \frac{\Delta B(t)}{\Delta t} \sim N\big(0, (\Delta t)^{-1}\big)
$$

has a variance that *explodes* as $\Delta t \to 0$. If the derivative existed it would be the limit of $D_{\Delta t}$. But for any fixed bound $M < \infty$,

$$
P[|D_{\Delta t}| \le M] = P\big[|Z| \le M\sqrt{\Delta t}\big] = 2\Phi(M\sqrt{\Delta t}) - 1 \longrightarrow 2\Phi(0) - 1 = 0 .
$$

For example with $M = 10$ (a slope of 10 units per unit time): $\Delta t = 0.01$ gives $0.6827$, $\Delta t = 0.0001$ gives $0.0797$, $\Delta t = 0.000001$ gives $0.0080$. To turn this into a statement about paths: if the path were differentiable at $t$, the quotients $D_{1/n}$ would converge, so for some integer $M$ and some $N$ we would have $|D_{1/n}| \le M$ for all $n \ge N$. For fixed $M$ and $N$ that event has probability at most $P[|D_{1/n}| \le M]$ for every $n \ge N$, hence probability 0. The set of differentiable paths is contained in the union of these events over all integers $M$ and $N$, a countable union of events of probability 0, so it has probability 0. ∎

The lecture's note makes the key point in one line: the order of $\Delta B(t)$ is $\sqrt{\Delta t}$, which is much larger than $\Delta t$ as $\Delta t \to 0$. A path that moves by about $\sqrt{\Delta t}$ in time $\Delta t$ has slopes of about $1/\sqrt{\Delta t}$, which are unbounded.

**A stronger theorem (supplementary).** The proposition is about one fixed $t$ at a time. The statement "with probability 1 the path is differentiable at *no* $t$ whatsoever" is stronger, because there are uncountably many times and we cannot take a union of uncountably many null events. It is nevertheless true; it is the theorem of Paley, Wiener and Zygmund (1933), whose proof needs a more careful argument. Section 13.9 gives a quick proof of a weaker but useful version: no Brownian path is continuously differentiable on any interval.

**Finance reading.** A price has no instantaneous rate of change. Over a day ($\Delta t = 1/252$ of a year), a stock with $\mu = 0.08$ and $\sigma = 0.2$ has expected log return $\mu\,\Delta t = 0.00032$ but typical noise $\sigma\sqrt{\Delta t} = 0.0126$, about 40 times larger. The shorter the interval, the more the noise dominates. This is why drift is so hard to estimate from short histories (Exercise 16), while volatility is easy to estimate (next section).

## 13.9 Quadratic variation

### Adding up squared increments

Non-differentiability is a negative property. The lecturer then turns to "a positive property of Brownian motion": its squared increments add up in a perfectly regular way. Partition the interval $[0, T]$ by time points

$$
\Pi:\quad 0 = t_0 < t_1 < t_2 < \cdots < t_{n-1} < t_n = T,
$$

and let the **mesh** $|\Pi| = \max_j (t_j - t_{j-1})$ be the length of the longest piece. The **$\Pi$-quadratic variation** of $B$ on $[0, T]$ is the sum of squared increments

$$
QV_\Pi([0, T]) = \sum_{j=1}^{n}\big[B(t_j) - B(t_{j-1})\big]^2,
$$

and the **quadratic variation** is the limit as the partition becomes infinitely fine,

$$
QV([0, T]) = \lim_{|\Pi| \to 0} QV_\Pi([0, T]).
$$

> **Theorem 13.7 (quadratic variation; Lecture 14)**
>
> For standard Brownian motion, $QV([0, T]) = T$. The limit holds in mean square for every sequence of partitions with mesh tending to 0, and with probability 1 for every sequence of partitions whose meshes have a finite sum (for example, the dyadic partitions with $n = 2^k$ equal pieces).

The lecture marks the surprise with a double exclamation mark: the limit is the same number "for virtually every path". Each path is random, its increments are random, yet the sum of their squares is not random at all in the limit. It is the elapsed time.

**Proof for equal spacing (the lecture's proof).** Take $t_j = jT/n$, so every piece has length $\Delta t = T/n$. The increments are independent $N(0, \Delta t)$, so we can write $B(t_j) - B(t_{j-1}) = \sqrt{\Delta t}\,Z_j$ with $Z_1, \ldots, Z_n$ independent standard normals. Then

$$
QV_\Pi = \Delta t \sum_{j=1}^n Z_j^2 \;\sim\; \Delta t \times \chi^2_n ,
$$

since a sum of $n$ squared independent standard normals has the chi-squared distribution with $n$ degrees of freedom, with mean $n$ and variance $2n$. Hence

$$
E[QV_\Pi] = \Delta t \cdot n = T, \qquad \mathrm{Var}[QV_\Pi] = (\Delta t)^2 \cdot 2n = \frac{2T^2}{n} \longrightarrow 0 .
$$

A random variable whose mean is always $T$ and whose variance tends to 0 converges to $T$ in mean square: $E[(QV_\Pi - T)^2] = 2T^2/n \to 0$. This is the lecture's "$QV_\Pi \sim (\Delta t)\,\chi^2(\mathrm{df} = n) \to T$".

**Any partition.** The same computation works with unequal pieces $\Delta t_j = t_j - t_{j-1}$. Each squared increment has mean $\Delta t_j$ and variance $2(\Delta t_j)^2$ (because $\mathrm{Var}[Z^2] = E[Z^4] - 1 = 2$), and they are independent, so

$$
E[QV_\Pi] = \sum_j \Delta t_j = T, \qquad \mathrm{Var}[QV_\Pi] = 2\sum_j (\Delta t_j)^2 \le 2\,|\Pi| \sum_j \Delta t_j = 2\,|\Pi|\,T \longrightarrow 0 .
$$

**With probability 1.** Chebyshev's inequality turns the variance bound into $P[|QV_\Pi - T| > \varepsilon] \le 2|\Pi|T/\varepsilon^2$. For a sequence of partitions $\Pi_k$ with $\sum_k |\Pi_k| < \infty$ these probabilities have a finite sum, so by the Borel–Cantelli lemma, with probability 1 only finitely many of the events $\{|QV_{\Pi_k} - T| > \varepsilon\}$ occur. Since this holds for every $\varepsilon = 1/m$, $QV_{\Pi_k} \to T$ with probability 1. For dyadic partitions $|\Pi_k| = T 2^{-k}$, whose sum is finite ($\sum_{k \ge 1} T2^{-k} = T$). (This is a sufficient condition, not a necessary one. Some restriction is natural for the "probability 1" form: if the partition may be chosen after seeing the path, the sums can be made to do anything. Mean-square convergence needs no condition.) The same argument applies on any subinterval $[r, s]$, because $B(r + u) - B(r)$ is again a standard Brownian motion; the limit there is $s - r$. ∎

**How fast?** With $T = 1$ the standard deviation of $QV_\Pi$ is $\sqrt{2/n}$: 0.4472 for $n = 10$, 0.1414 for $n = 100$, 0.0447 for $n = 1000$ and 0.0316 for $n = 2000$. The lecture's QuadraticVariation.pdf shows exactly this, for normalized random walks with Gaussian steps and $n = 10, 20, \ldots, 2000$: the top panel draws the path, the bottom panel the cumulative sum of squared increments $QV_n(t)$. In the lecturer's description, by 100 steps the cumulative quadratic variation is "getting pretty close" to $t$, and by 1,000 and 2,000 steps it lies on the diagonal.

> **Worked example 13.7: quadratic variation by hand**
>
> A path on $[0, 1]$ is sampled at $t = 0, 0.25, 0.5, 0.75, 1$, and the four increments are $0.3$, $-0.6$, $0.2$, $0.5$.
>
> *Quadratic variation.* $QV_\Pi = 0.09 + 0.36 + 0.04 + 0.25 = 0.74$.
>
> *Compare with the theory.* With $n = 4$ pieces, $E[QV_\Pi] = 1$ and $\mathrm{SD} = \sqrt{2/4} = 0.7071$, so 0.74 is unremarkable. Four pieces are far too few to pin down the limit.
>
> *Two other sums.* The net change is $0.3 - 0.6 + 0.2 + 0.5 = 0.4$, and the total variation (sum of absolute increments) is $0.3 + 0.6 + 0.2 + 0.5 = 1.6$. As the partition is refined, the net change stays fixed at $B(1) - B(0)$, the quadratic variation settles at 1, and the total variation grows without bound, as we now show.

### Smooth functions have zero quadratic variation

Compare an ordinary differentiable function. If $f$ has a continuous derivative on $[0, T]$, with $|f'| \le K$, the mean value theorem gives $f(t_j) - f(t_{j-1}) = f'(\xi_j)\,\Delta t_j$ for some $\xi_j$ in the piece, so

$$
QV_\Pi(f) = \sum_j f'(\xi_j)^2 (\Delta t_j)^2 \le K^2\,|\Pi| \sum_j \Delta t_j = K^2\,|\Pi|\,T \longrightarrow 0 .
$$

Smooth functions have zero quadratic variation; Brownian motion has quadratic variation $T > 0$ on $[0, T]$, and $s - r > 0$ on any subinterval $[r, s]$. Apply this to the countably many subintervals with rational end points: with probability 1 all of them have quadratic variation $s - r > 0$ simultaneously (a countable union of null events is null), and every interval contains one of them. So with probability 1 *no piece of a Brownian path is continuously differentiable*. This is the weaker form of nowhere-differentiability promised in Section 13.8.

### Infinite length

The **total variation** $TV_\Pi = \sum_j |B(t_j) - B(t_{j-1})|$ measures the length of the path's vertical travel. Since each squared increment is at most (largest absolute increment) times (that increment),

$$
QV_\Pi \le \Big(\max_j |B(t_j) - B(t_{j-1})|\Big) \cdot TV_\Pi .
$$

As $|\Pi| \to 0$ the maximum increment tends to 0 (a continuous function on a closed interval is uniformly continuous), while $QV_\Pi \to T > 0$. The inequality then forces $TV_\Pi \to \infty$. A Brownian path has *infinite length* on every interval. For equal pieces you can see the growth directly: $E[TV_\Pi] = n\sqrt{2\Delta t/\pi} = \sqrt{2nT/\pi}$, which for $T = 1$ is 7.98 at $n = 100$ and grows like $\sqrt{n}$. This is why the ordinary (Riemann–Stieltjes) integral $\int h\,dB$ cannot be defined path by path, and why Chapter 20 needs a new, Itô, integral.

### Drift is invisible, volatility is not

For $X(t) = \mu t + \sigma B(t)$, expand the square:

$$
QV_\Pi(X) = \mu^2 \sum_j (\Delta t_j)^2 + 2\mu\sigma \sum_j \Delta t_j\,\Delta B_j + \sigma^2 \sum_j (\Delta B_j)^2 .
$$

The first sum is at most $|\Pi|\,T \to 0$. The middle sum has mean 0 and variance $4\mu^2\sigma^2 \sum_j (\Delta t_j)^3 \le 4\mu^2\sigma^2|\Pi|^2 T \to 0$. The last sum tends to $\sigma^2 T$. So

$$
QV([0, T])(X) = \sigma^2 T .
$$

This is a striking fact. A single path observed continuously on *any* interval, however short, reveals $\sigma^2$ exactly, while the drift leaves no trace in the quadratic variation. The heuristic rule $(dB)^2 = dt$, which Chapter 20 uses in Itô's lemma, is the infinitesimal statement of Theorem 13.7: the squares of Brownian increments add up like time.

The lecture draws the empirical consequence. If the log price $\ln(P_t/P_0)$ follows Brownian motion with drift, its cumulative quadratic variation "would tend to grow according to a straight line, with slope equal to sigma squared". If the plot of an asset's cumulative squared returns is *not* straight, with stretches of low slope and stretches of high slope, that suggests "a way of trying to model the dynamic volatility". Chapter 15 takes up volatility modelling.

> **Worked example 13.8: realized volatility from five-minute returns**
>
> A trading day of 6.5 hours has 78 five-minute intervals. Suppose the 78 five-minute log returns of an index have sum of squares 0.00016.
>
> *Realized variance and volatility for the day.* By Theorem 13.7 applied to $X = \mu t + \sigma B$, the sum of squared returns estimates the day's $\sigma^2\,\Delta t$: realized variance 0.00016, realized daily volatility $\sqrt{0.00016} = 0.012649$, about 1.26%.
>
> *Annualised.* With 252 trading days, $\sqrt{252 \times 0.00016} = 0.20080$, about 20.1% a year.
>
> *Sampling error.* If the returns really were Brownian with constant volatility, the realized variance would have relative standard deviation $\sqrt{2/78} = 0.16013$, i.e. a standard deviation of $0.00016 \times 0.16013 = 0.0000256$. One day's estimate is accurate to about 16%; averaging many days improves it.
>
> *Limitation (beyond the course).* Sampling every second would make $n$ much larger and, in theory, the error much smaller. In practice, very high-frequency prices bounce between bid and ask, a "microstructure noise" that is not Brownian and whose squares accumulate *without* averaging out. This is why practitioners typically use returns of a few minutes rather than seconds.

The interactive below reproduces the lecture's experiment. Choose the number of steps $n$ and the volatility $\sigma$; the top panel shows a random walk with Gaussian steps of variance $\sigma^2 T/n$, and the bottom panel shows its cumulative quadratic variation together with the line $\sigma^2 t$. Toggle on the smooth comparison $f(t) = t^2$ to see its quadratic variation collapse to zero, and watch the total variation readout grow like $\sqrt{n}$. At the defaults ($n = 100$, $\sigma = 1$, $T = 1$) the theoretical standard deviation of the quadratic variation is 0.1414, the quadratic variation of $t^2$ is 0.013333, and the expected total variation is 7.979.

<!-- visual:i13-2 -->

### Random clocks and fat tails

The lecture closes the Brownian motion discussion with a connection to the **Laplace distribution**. Observe a Brownian motion not at equally spaced times but at random times whose gaps $\Delta T$ are exponentially distributed with mean $\lambda$. Given the gap, the increment is $N(0, \Delta T)$; averaged over the random gap it has variance $E[\Delta T] = \lambda$ but a *Laplace* (two-sided exponential) density, $\frac{1}{2\beta}e^{-|y|/\beta}$ with $\beta = \sqrt{\lambda/2}$, which has a sharper peak and fatter tails than the normal. The lecturer reports that this Laplace model fits S&P 500 returns much better than the normal, and that it leads to **subordinated** processes, "where the time scale is different than our clock time". In the language of this section, the quadratic variation of returns measures the *business* clock of the market, which runs fast in busy periods and slowly in quiet ones. Chapter 17 develops time-changed and Lévy processes.

## 13.10 The Brownian bridge

The lecture's last extension pins the path down at both ends. Define, for $0 \le t \le 1$,

$$
X(t) = B(t) - t\,B(1).
$$

Then $X(0) = B(0) - 0 = 0$ and $X(1) = B(1) - B(1) = 0$. Geometrically, $tB(1)$ is the straight line from $(0, 0)$ to $(1, B(1))$, and $X(t)$ is the vertical distance from that line to the path. This process is the **Brownian bridge**. Its moments follow from $\mathrm{Cov}[B(s), B(t)] = \min(s, t)$ (Chapter 12):

$$
\begin{aligned}
E[X(t)] &= E[B(t)] - t\,E[B(1)] = 0,\\
\mathrm{Cov}[X(s), X(t)] &= \mathrm{Cov}[B(s), B(t)] - t\,\mathrm{Cov}[B(s), B(1)] - s\,\mathrm{Cov}[B(1), B(t)] + st\,\mathrm{Var}[B(1)]\\
&= \min(s, t) - ts - st + st = \min(s, t) - st,\\
\mathrm{Var}[X(t)] &= t - t^2 = t(1 - t).
\end{aligned}
$$

The variance is zero at both ends and largest, $\tfrac14$, at $t = \tfrac12$: the bridge wanders most in the middle.

**Where it appears: empirical distribution functions.** Let $U_1, \ldots, U_n$ be independent uniform random variables on $[0, 1]$ and let $\hat F_n(t) = \#\{i : U_i \le t\}/n$ be their empirical distribution function. Each indicator $\mathbf{1}\{U_i \le t\}$ is a Bernoulli variable with success probability $t$ and variance $t(1 - t)$, so $\hat F_n(t)$ has expectation $t$ and variance $t(1 - t)/n$, and by the central limit theorem

$$
\sqrt{n}\,\big[\hat F_n(t) - t\big] \longrightarrow N\big(0,\ t(1 - t)\big).
$$

The slide's exclamation "Brownian Bridge!" is justified by more than the variance: for $s \le t$, $\mathrm{Cov}[\mathbf{1}\{U \le s\}, \mathbf{1}\{U \le t\}] = P[U \le s] - st = s - st$, exactly the bridge covariance. The whole function $\sqrt{n}[\hat F_n(t) - t]$, $0 \le t \le 1$, behaves like a Brownian bridge for large $n$. For example, with $n = 100$ uniforms, $\hat F_{100}(0.3)$ has standard deviation $\sqrt{0.3 \times 0.7/100} = 0.04583$.

The lecture adds why this matters for model checking. If $Y$ has a continuous distribution function $F_Y$, then $F_Y(Y)$ is uniform on $[0, 1]$ (the *probability integral transform*). So to test whether returns $Y_1, \ldots, Y_n$ come from an assumed model $F_Y$, transform them to $U_i = F_Y(Y_i)$ and check whether their empirical distribution function deviates from the diagonal by more than a Brownian bridge would. (Beyond the course: the Kolmogorov–Smirnov test uses exactly the distribution of $\max_t |X(t)|$ for the bridge.)

## 13.11 Exercises

Throughout, $B$ is a standard Brownian motion with $B(0) = 0$ unless a different starting point is stated, $M(t) = \max_{0 \le u \le t} B(u)$, and $\tau_x$ is the first hitting time of $x$.

1. **(Concept)** Which of the following random times are stopping times for $B$? Justify each answer in one or two sentences. (a) $\tau_1$. (b) The first time $|B(t)| = 1$. (c) The time in $[0, 1]$ at which $B$ attains its maximum over $[0, 1]$. (d) The last time before $t = 1$ at which $B(t) = 0$. (e) $\tau_1 + 1$. (f) $\tau_1 - 0.1$.
2. **(Computation)** Find $P[M(4) > 3]$, $P[M(4) \le 1]$ and the median of $M(4)$.
3. **(Computation)** Using the density of $M(t)$, show that $E[M(t)] = \sqrt{2t/\pi}$, $E[M(t)^2] = t$ and $\mathrm{Var}[M(t)] = (1 - 2/\pi)t$. Evaluate the mean and standard deviation for $t = 9$.
4. **(Computation)** For the simple random walk with $n = 6$ fair steps, compute $P(M_6 \ge 2)$ by the discrete reflection formula and confirm it by listing how many of the 64 paths have each end point. How many paths have $M_6 \ge 2$ and $S_6 = 0$? Use the reflection map to answer without listing them.
5. **(Proof)** (Beyond the course.) (a) Use the reflection principle at level $m > 0$ to show that, for $y \le m$, $P[M(t) \ge m,\ B(t) \le y] = P[B(t) \ge 2m - y]$. (b) Deduce that the joint density of $(M(t), B(t))$ is $f(m, y) = \dfrac{2(2m - y)}{t\sqrt{2\pi t}}\,e^{-(2m - y)^2/(2t)}$ for $m \ge 0$, $y \le m$. (c) Find the probability that the path rises to 1 by time 1 but ends below 0.
6. **(Computation)** For the level $x = 2$, find $P[\tau_2 \le 1]$, $P[\tau_2 \le 4]$, the mode and the median of $\tau_2$, and the density $f(4 \mid 2)$. Explain why $P[\tau_2 \le 4] = P[\tau_1 \le 1]$.
7. **(Proof)** Let $x > 0$. (a) Show that $P[\tau_x < \infty] = 1$. (b) Show that $\tau_x$ has the same distribution as $x^2/Z^2$, $Z$ standard normal. (c) Use (b) to prove that $E[\tau_x] = \infty$. (d) Compute $P[\tau_1 > 100]$ exactly and compare it with the large-$t$ approximation $\sqrt{2/(\pi t)}$.
8. **(Proof)** (Beyond the course.) (a) Show that for any real $\theta$ the process $Y(t) = \exp(\theta B(t) - \theta^2 t/2)$ is a martingale. (b) For $\theta > 0$ and $x > 0$, apply the stopping-time theorem to $Y$ stopped at $\tau_x$ to prove $E[e^{-\lambda \tau_x}] = e^{-x\sqrt{2\lambda}}$ for $\lambda > 0$. (c) Evaluate it for $x = 1$, $\lambda = 0.5$, and explain how the formula also shows $E[\tau_x] = \infty$.
9. **(Computation)** For reflected Brownian motion $R(t) = |B(t)|$: (a) find $P[R(2) \le 1]$; (b) find $E[R(2)]$ and $\mathrm{Var}[R(2)]$; (c) find $P[R(2) \le 1 \mid R(1) = 1]$.
10. **(Computation)** Absorbed Brownian motion starts at $x = 1$. At $t = 4$ find (a) the probability of absorption; (b) $P[A(4) > 1]$; (c) $E[A(4)]$ and $E[A(4) \mid A(4) > 0]$. Comment on the last number.
11. **(Computation)** Let $X(t) = \mu t + \sigma B(t)$ with $\mu = -0.5$, $\sigma = 2$, started at $x = 0$, with barriers $a = -1$ and $b = 3$. Find the probability of reaching $b$ first and the expected exit time. Compare with the driftless case.
12. **(Proof)** (a) Derive the equation $\tfrac12\sigma^2 w'' + \mu w' = -1$, $w(a) = w(b) = 0$ for the expected exit time $w(x) = E_x[\tau]$ by infinitesimal one-step analysis. (b) Solve it for $\mu = 0$. (c) Verify that for $\mu \ne 0$ the function $w(x) = [(b - a)u(x) - (x - a)]/\mu$, with $u$ from Theorem 13.5, satisfies the equation and the boundary conditions.
13. **(Proof)** (From random walk to Brownian motion.) Consider a random walk on the lattice $h\mathbb{Z}$ that steps up by $h$ with probability $p = \tfrac12(1 + \mu h/\sigma^2)$ and down by $h$ with probability $q = 1 - p$, one step every $h^2/\sigma^2$ units of time. (a) Show that its mean and variance per unit time tend to $\mu$ and $\sigma^2$ as $h \to 0$. (b) Using Chapter 5's biased gambler's ruin formula, show that the probability of reaching $b$ before $a$ from $x$ tends to the formula of Theorem 13.5. (c) Check numerically for $\mu = 0.5$, $\sigma = 1$, $a = 0$, $x = 1.5$, $b = 3$, $h = 0.01$.
14. **(Application)** An insurer's surplus (in millions of dollars) is modelled as $X(t) = x + \mu t + \sigma B(t)$ with premium-minus-claims drift $\mu = 2$ per year and volatility $\sigma = 4$. (a) With initial capital $x = 10$, find the probability that the surplus ever falls to 0. (b) What initial capital makes this probability 1%? (c) If the volatility doubles, by what factor must the capital grow to keep the same ruin probability? (d) What happens if $\mu = 0$?
15. **(Computation and concept)** (a) Compute the $\Pi$-quadratic variation of $f(t) = t^2$ on $[0, 1]$ for $n$ equal pieces; evaluate it for $n = 10$ and find its limit. (b) For Brownian motion on $[0, 1]$ with $n$ equal pieces, find the standard deviation of $QV_\Pi$ for $n = 10$ and $n = 2000$. (c) Use Chebyshev's inequality to bound $P[|QV_\Pi - 1| > 0.1]$ for $n = 2000$, and find the $n$ that makes the bound 0.01.
16. **(Application)** (Adapted from Problem Set 4, Problems 3(d) and 3(e).) Log returns $Y_i$, $i = 1, \ldots, n$, over a fixed horizon $T$ with spacing $h = T/n$ are independent $N(\mu h, \sigma^2 h)$. (a) Show that the realized variance $\widehat{RV} = \frac{1}{T}\sum_i Y_i^2$ has mean $\sigma^2 + \mu^2 T/n$ and variance $2\sigma^4/n + 4\mu^2\sigma^2 T/n^2$, so it converges to $\sigma^2$ as $n \to \infty$. (b) Show that the drift estimator $\hat\mu = \frac{1}{T}\sum_i Y_i$ has variance $\sigma^2/T$ whatever $n$ is. (c) Evaluate for $\sigma = 0.2$, $\mu = 0.1$, $T = 1$, $n = 252$, and find the horizon $T$ needed for $\mathrm{SD}(\hat\mu) = 0.02$.
17. **(Proof and computation)** (a) For the difference quotient $D_{\Delta t} = [B(t + \Delta t) - B(t)]/\Delta t$, compute $P[|D_{\Delta t}| \le 10]$ for $\Delta t = 0.01$, $10^{-4}$, $10^{-6}$. (b) Show that $E[|D_{\Delta t}|] = \sqrt{2/(\pi\,\Delta t)}$ and evaluate it at $\Delta t = 10^{-4}$. (c) For a log price with $\mu = 0.08$ and $\sigma = 0.2$ per year, find the interval length at which the expected log return $\mu\,\Delta t$ equals the noise standard deviation $\sigma\sqrt{\Delta t}$, and interpret it.
18. **(Proof and computation)** For the Brownian bridge $X(t) = B(t) - tB(1)$: (a) compute $\mathrm{Var}[X(1/4)]$, $\mathrm{Cov}[X(1/4), X(1/2)]$ and the correlation of $X(1/4)$ and $X(1/2)$. (b) Show that $\mathrm{Cov}[X(t), B(1)] = 0$ for every $t$, and explain why, because everything is jointly normal, the bridge is independent of $B(1)$. (c) For $n = 100$ independent uniforms, find the standard deviation of $\hat F_{100}(0.5)$.

### Solutions

> **Solution 13.1**
>
> (a) Yes: "$\tau_1 \le t$" means "the path has reached 1 by time $t$", decided by the path on $[0, t]$. (b) Yes, for the same reason with the two levels $\pm 1$. (c) No: at time $t < 1$ you cannot know whether the path will later exceed its current maximum. (d) No: knowing that a zero at time $s$ is the *last* one before 1 requires seeing the path on $[s, 1]$. (e) Yes: $\{\tau_1 + 1 \le t\} = \{\tau_1 \le t - 1\}$, decided by the path up to time $t - 1 \le t$. (f) No: $\{\tau_1 - 0.1 \le t\} = \{\tau_1 \le t + 0.1\}$ requires seeing 0.1 time units into the future.

> **Solution 13.2**
>
> With $t = 4$, $\sqrt{t} = 2$. $P[M(4) > 3] = 2[1 - \Phi(1.5)] = 2(0.066807) = 0.13361$. $P[M(4) \le 1] = 2\Phi(0.5) - 1 = 2(0.69146) - 1 = 0.38292$. The median $m$ solves $2\Phi(m/2) - 1 = \tfrac12$, so $\Phi(m/2) = \tfrac34$, $m/2 = 0.67449$ and $m = 1.34898$.

> **Solution 13.3**
>
> The density is $f(m) = \sqrt{2/(\pi t)}\,e^{-m^2/(2t)}$ for $m \ge 0$. Mean: substitute $v = m^2/(2t)$, $dv = m\,dm/t$, so $\int_0^\infty m\,e^{-m^2/(2t)}\,dm = t\int_0^\infty e^{-v}\,dv = t$ and $E[M(t)] = \sqrt{2/(\pi t)}\cdot t = \sqrt{2t/\pi}$.
>
> Second moment: $f$ is twice the $N(0, t)$ density restricted to $m \ge 0$, so $\int_0^\infty m^2 f(m)\,dm = 2 \cdot \tfrac12 \int_{-\infty}^{\infty} m^2 \frac{1}{\sqrt{2\pi t}}e^{-m^2/(2t)}\,dm = t$, using the symmetry of $m^2$ times the normal density. Hence $\mathrm{Var}[M(t)] = t - 2t/\pi = (1 - 2/\pi)t$.
>
> For $t = 9$: $E[M(9)] = \sqrt{18/\pi} = 2.39365$ and $\mathrm{SD} = \sqrt{9(1 - 2/\pi)} = 3\sqrt{0.36338} = 1.80843$.

> **Solution 13.4**
>
> $S_6 = 2k - 6$ where $k$ is the number of up steps, on $\binom{6}{k}$ paths. The end points $-6, -4, -2, 0, 2, 4, 6$ occur on $1, 6, 15, 20, 15, 6, 1$ paths. By the discrete reflection formula $P(M_6 \ge 2) = P(S_6 \ge 2) + P(S_6 > 2) = (15 + 6 + 1)/64 + (6 + 1)/64 = 29/64 = 0.453125$.
>
> Paths with $M_6 \ge 2$ and $S_6 = 0$: reflecting after the first visit to 2 sends the end point 0 to $2 \cdot 2 - 0 = 4$, and the map is a one-to-one correspondence with the paths ending at 4 (all of which visit 2). So there are $\binom{6}{5} = 6$ such paths. (The verification script confirms both counts by enumerating all 64 paths.)

> **Solution 13.5**
>
> (a) Let $y \le m$. A path with $M(t) \ge m$ and $B(t) \le y$ hit $m$ at $\tau_m \le t$; its reflection about $m$ ends at $2m - B(t) \ge 2m - y$. Conversely, a path ending at or above $2m - y \ge m$ must have hit $m$, and its reflection ends at or below $y$. The map is its own inverse and preserves probabilities (Theorem 13.2), so $P[M(t) \ge m,\ B(t) \le y] = P[B(t) \ge 2m - y] = 1 - \Phi((2m - y)/\sqrt{t})$.
>
> (b) Let $G(m, y) = 1 - \Phi(z)$ with $z = (2m - y)/\sqrt{t}$. The joint density is $f(m, y) = -\partial^2 G/\partial m\,\partial y$ (minus, because $G$ is a probability of $M \ge m$). First $\partial G/\partial y = \varphi(z)/\sqrt{t}$, since $\partial z/\partial y = -1/\sqrt{t}$. Then, using $\varphi'(z) = -z\varphi(z)$ and $\partial z/\partial m = 2/\sqrt{t}$, $\partial^2 G/\partial m\,\partial y = -2z\varphi(z)/t$. So $f(m, y) = 2z\varphi(z)/t = \dfrac{2(2m - y)}{t\sqrt{2\pi t}}\,e^{-(2m - y)^2/(2t)}$. Check: integrating over $y \le m$ with $s = 2m - y \ge m$ gives $\int_m^\infty 2s\,e^{-s^2/(2t)}\,ds/(t\sqrt{2\pi t}) = 2e^{-m^2/(2t)}/\sqrt{2\pi t}$, the density of $M(t)$ found in Section 13.3.
>
> (c) $m = 1$, $y = 0$, $t = 1$: $P[M(1) \ge 1,\ B(1) \le 0] = 1 - \Phi(2) = 0.02275$. (For an option trader this is the probability that an up-and-in barrier at 1 is triggered and the option still finishes below the starting level.)

> **Solution 13.6**
>
> $P[\tau_2 \le 1] = 2[1 - \Phi(2)] = 0.04550$; $P[\tau_2 \le 4] = 2[1 - \Phi(1)] = 0.31731$. Mode $x^2/3 = 4/3 = 1.33333$. Median $x^2/0.67449^2 = 4 \times 2.19811 = 8.79244$. Density: $f(4 \mid 2) = \dfrac{2}{\sqrt{2\pi}}\,4^{-3/2}\,e^{-4/8} = 2 \times 0.39894 \times 0.125 \times 0.60653 = 0.060493$.
>
> $P[\tau_2 \le 4] = 2[1 - \Phi(2/\sqrt{4})] = 2[1 - \Phi(1)] = P[\tau_1 \le 1]$: by scaling, $\tau_2$ has the law of $4\tau_1$, so doubling the level and quadrupling the time gives the same probability.

> **Solution 13.7**
>
> (a) $P[\tau_x < \infty] = \lim_{t \to \infty} P[\tau_x \le t] = \lim_{t\to\infty} 2[1 - \Phi(x/\sqrt{t})] = 2[1 - \Phi(0)] = 1$, since the events $\{\tau_x \le t\}$ increase to $\{\tau_x < \infty\}$.
>
> (b) Shown in Section 13.4: for $t > 0$, $P[x^2/Z^2 \le t] = P[|Z| \ge x/\sqrt{t}] = 2[1 - \Phi(x/\sqrt{t})] = P[\tau_x \le t]$. Equal distribution functions mean equal distributions.
>
> (c) $E[\tau_x] = x^2 E[Z^{-2}] \ge x^2 \int_{-1}^{1} z^{-2}\varphi(z)\,dz \ge x^2 \varphi(1) \int_{-1}^{1} z^{-2}\,dz = \infty$, because $\varphi(z) \ge \varphi(1)$ on $[-1, 1]$ and $\int_0^1 z^{-2}\,dz$ diverges.
>
> (d) $P[\tau_1 > 100] = 1 - 2[1 - \Phi(0.1)] = 2\Phi(0.1) - 1 = 0.079656$. The approximation gives $\sqrt{2/(100\pi)} = 0.079788$, within 0.2%. Even after 100 time units, 8% of paths have not yet reached the level 1.

> **Solution 13.8**
>
> (a) Given $\mathcal{F}_t$, $B(t + s) - B(t) \sim N(0, s)$ is independent of the past, so $E[e^{\theta(B(t+s) - B(t))}] = e^{\theta^2 s/2}$ by the normal moment generating function. Hence $E[Y(t + s) \mid \mathcal{F}_t] = e^{\theta B(t) - \theta^2(t + s)/2} e^{\theta^2 s/2} = Y(t)$.
>
> (b) Fix $\theta > 0$. Up to $\tau_x$ we have $B \le x$, so $0 < Y(t \wedge \tau_x) \le e^{\theta x}$: the stopped martingale is bounded. By the stopping-time theorem at the bounded time $t \wedge \tau_x$, $E[Y(t \wedge \tau_x)] = Y(0) = 1$. As $t \to \infty$, $\tau_x < \infty$ with probability 1 (Exercise 7), so $Y(t \wedge \tau_x) \to e^{\theta x - \theta^2\tau_x/2}$, and bounded convergence gives $E[e^{\theta x - \theta^2 \tau_x/2}] = 1$. Put $\lambda = \theta^2/2$, i.e. $\theta = \sqrt{2\lambda}$: $E[e^{-\lambda\tau_x}] = e^{-x\sqrt{2\lambda}}$.
>
> (c) For $x = 1$, $\lambda = 0.5$: $e^{-1} = 0.36788$ (numerical integration of $e^{-0.5t}f(t \mid 1)$ agrees). If $E[\tau_x]$ were finite, the derivative of $E[e^{-\lambda\tau_x}]$ at $\lambda = 0$ would be $-E[\tau_x]$. But $\frac{d}{d\lambda}e^{-x\sqrt{2\lambda}} = -\frac{x}{\sqrt{2\lambda}}e^{-x\sqrt{2\lambda}} \to -\infty$ as $\lambda \downarrow 0$, so the mean is infinite.

> **Solution 13.9**
>
> (a) $P[R(2) \le 1] = 2\Phi(1/\sqrt{2}) - 1 = 2\Phi(0.70711) - 1 = 0.52050$.
>
> (b) $E[R(2)] = \sqrt{2 \cdot 2/\pi} = \sqrt{4/\pi} = 1.12838$; $\mathrm{Var}[R(2)] = (1 - 2/\pi) \cdot 2 = 0.72676$.
>
> (c) Given $R(1) = 1$ we may take $B(1) = 1$ (by symmetry the case $B(1) = -1$ gives the same answer). Then $B(2) \sim N(1, 1)$ and $P[|B(2)| \le 1] = \Phi(0) - \Phi(-2) = 0.5 - 0.02275 = 0.47725$. Equivalently, integrate the transition density $p_R(1, r'; 1)$ of Section 13.5 over $0 \le r' \le 1$.

> **Solution 13.10**
>
> (a) $P_1[A(4) = 0] = 2\Phi(-1/\sqrt{4}) = 2\Phi(-0.5) = 0.61708$.
>
> (b) $P_1[A(4) > 1] = [1 - \Phi(0)] - \Phi(-2/2) = 0.5 - 0.15866 = 0.34134$.
>
> (c) $E_1[A(4)] = 1$ (the stopped fair game, Section 13.5). The survival probability is $1 - 0.61708 = 0.38292$, so $E_1[A(4) \mid A(4) > 0] = 1/0.38292 = 2.61148$. Survivors look as if they have more than doubled on average, purely because the failures have been removed: a stark example of survivorship bias.

> **Solution 13.11**
>
> $2\mu/\sigma^2 = -1/4$, so $g(x) = e^{x/4}$: $g(0) = 1$, $g(-1) = e^{-0.25} = 0.77880$, $g(3) = e^{0.75} = 2.11700$. Then $u(0) = \dfrac{1 - 0.77880}{2.11700 - 0.77880} = \dfrac{0.22120}{1.33820} = 0.16530$.
>
> Expected exit time: $w(0) = \dfrac{(b - a)u(0) - (0 - a)}{\mu} = \dfrac{4 \times 0.16530 - 1}{-0.5} = \dfrac{-0.33882}{-0.5} = 0.67763$ (carrying the unrounded $u(0) = 0.165296$).
>
> Without drift: $u(0) = (0 - (-1))/(3 - (-1)) = 0.25$ and $w(0) = (1)(3)/4 = 0.75$. The negative drift cuts the chance of reaching 3 from 25% to 16.5% and slightly shortens the game.

> **Solution 13.12**
>
> (a) Starting at $x \in (a, b)$, during $(0, \Delta t)$ exit has negligible probability, the clock advances by $\Delta t$, and by the Markov property the remaining expected time from $x + \Delta X$ is $w(x + \Delta X)$. So $w(x) = \Delta t + E[w(x + \Delta X)] + o(\Delta t) = \Delta t + w(x) + [\mu w'(x) + \tfrac12\sigma^2 w''(x)]\Delta t + o(\Delta t)$. Cancel $w(x)$, divide by $\Delta t$ and let $\Delta t \to 0$: $\tfrac12\sigma^2 w'' + \mu w' = -1$. Starting on a barrier, the game is over: $w(a) = w(b) = 0$.
>
> (b) $\mu = 0$: $w'' = -2/\sigma^2$, so $w = -x^2/\sigma^2 + c_1 x + c_0$. The parabola vanishing at $a$ and $b$ with leading coefficient $-1/\sigma^2$ is $w(x) = (x - a)(b - x)/\sigma^2$.
>
> (c) Let $w = [(b - a)u - (x - a)]/\mu$. Then $w' = [(b - a)u' - 1]/\mu$ and $w'' = (b - a)u''/\mu$. So $\tfrac12\sigma^2 w'' + \mu w' = \frac{b - a}{\mu}[\tfrac12\sigma^2 u'' + \mu u'] - 1 = -1$, because $u$ solves $\tfrac12\sigma^2 u'' + \mu u' = 0$. Boundary values: $w(a) = [(b - a) \cdot 0 - 0]/\mu = 0$ and $w(b) = [(b - a) \cdot 1 - (b - a)]/\mu = 0$. (The verification script repeats this symbolically.)

> **Solution 13.13**
>
> (a) Mean step $(p - q)h = (\mu h/\sigma^2)h = \mu h^2/\sigma^2$; variance per step $h^2 - (\mu h^2/\sigma^2)^2$. There are $\sigma^2/h^2$ steps per unit time, so the mean per unit time is $\mu$ and the variance per unit time is $\sigma^2 - \mu^2 h^2/\sigma^2 \to \sigma^2$.
>
> (b) In Chapter 5's notation the walk starts $B' = (x - a)/h$ steps above the lower barrier and $A' = (b - x)/h$ steps below the upper one, and $P(\text{upper first}) = (r^{B'} - 1)/(r^{A' + B'} - 1)$ with $r = q/p = (1 - \epsilon)/(1 + \epsilon)$, $\epsilon = \mu h/\sigma^2$. Now $\ln r = \ln(1 - \epsilon) - \ln(1 + \epsilon) = -2\epsilon + O(\epsilon^3)$, so $r^{(x - a)/h} = \exp(\tfrac{x - a}{h}\ln r) \to \exp(-2\mu(x - a)/\sigma^2)$ and $r^{(b - a)/h} \to \exp(-2\mu(b - a)/\sigma^2)$. The limit is $\dfrac{e^{-2\mu(x - a)/\sigma^2} - 1}{e^{-2\mu(b - a)/\sigma^2} - 1}$; multiplying numerator and denominator by $e^{-2\mu a/\sigma^2}$ gives exactly Theorem 13.5.
>
> (c) $\epsilon = 0.005$, $r = 0.995/1.005$, $B' = 150$, $A' + B' = 300$: $r^{150} = 0.223127$ (against $e^{-1.5} = 0.223130$), and $(r^{150} - 1)/(r^{300} - 1) = 0.817576$, against the Brownian answer $0.817574$ from Worked example 13.5.

> **Solution 13.14**
>
> (a) Ruin means falling to 0 from $x = 10$ with positive drift (Section 13.7, one barrier): $P = e^{-2\mu x/\sigma^2} = e^{-2 \cdot 2 \cdot 10/16} = e^{-2.5} = 0.082085$.
>
> (b) Solve $e^{-2\mu x/\sigma^2} = 0.01$: $x = \sigma^2\ln 100/(2\mu) = 16 \times 4.60517/4 = 18.4207$ million.
>
> (c) The probability depends on $x/\sigma^2$, so doubling $\sigma$ requires four times the capital (73.68 million for 1%).
>
> (d) With $\mu = 0$ the probability is $\lim_{b \to \infty}[1 - x/b] = 1$: ruin is certain, however large the capital. A positive safety loading in premiums is essential, not optional.

> **Solution 13.15**
>
> (a) $\Delta f_j = (j/n)^2 - ((j - 1)/n)^2 = (2j - 1)/n^2$, so $QV_\Pi = \sum_{j=1}^n (2j - 1)^2/n^4$. Using $\sum_{j=1}^n (2j - 1)^2 = n(4n^2 - 1)/3$, $QV_\Pi = (4n^2 - 1)/(3n^3)$. For $n = 10$: $399/3000 = 0.133$. As $n \to \infty$ it tends to 0, as for every smooth function.
>
> (b) $\mathrm{SD} = \sqrt{2/n}$: $0.44721$ for $n = 10$ and $0.031623$ for $n = 2000$.
>
> (c) $P[|QV_\Pi - 1| > 0.1] \le \mathrm{Var}/0.1^2 = (2/2000)/0.01 = 0.1$. For a bound of 0.01 we need $2/(0.01\,n) \le 0.01$, that is $n \ge 20{,}000$. (Chebyshev is crude: the true probability at $n = 2000$ is far smaller, since $QV_\Pi$ is nearly normal with SD 0.0316 and 0.1 is more than 3 SDs.)

> **Solution 13.16**
>
> (a) $Y_i = \mu h + \sigma\sqrt{h}Z_i$. Then $E[Y_i^2] = \sigma^2 h + \mu^2 h^2$, and $\mathrm{Var}[Y_i^2] = E[Y_i^4] - (E[Y_i^2])^2 = (m^4 + 6m^2s^2 + 3s^4) - (m^2 + s^2)^2 = 2s^4 + 4m^2s^2$ with $m = \mu h$, $s^2 = \sigma^2 h$. Summing $n$ independent terms and dividing by $T$ (and $T^2$ for the variance), with $nh = T$: $E[\widehat{RV}] = \sigma^2 + \mu^2 h = \sigma^2 + \mu^2 T/n$ and $\mathrm{Var}[\widehat{RV}] = n(2\sigma^4h^2 + 4\mu^2\sigma^2h^3)/T^2 = 2\sigma^4/n + 4\mu^2\sigma^2T/n^2$. Both the bias and the variance tend to 0, so $\widehat{RV} \to \sigma^2$ in mean square (and, by Markov's inequality, in probability: the estimator is weakly consistent).
>
> (b) $\sum_i Y_i = \ln(X_T/X_0) \sim N(\mu T, \sigma^2 T)$ whatever the spacing, so $\hat\mu \sim N(\mu, \sigma^2/T)$ and $\mathrm{Var}[\hat\mu] = \sigma^2/T$: sampling more often on a fixed horizon does not help at all; $\hat\mu$ is not consistent as $n \to \infty$ with $T$ fixed.
>
> (c) $E[\widehat{RV}] = 0.04 + 0.01/252 = 0.040040$; $\mathrm{SD}[\widehat{RV}] = \sqrt{2(0.0016)/252 + 4(0.01)(0.04)/252^2} = 0.0035670$, about 9% of $\sigma^2$. $\mathrm{SD}(\hat\mu) = 0.2$, *twice* the drift being estimated. For $\mathrm{SD}(\hat\mu) = 0.02$ we need $\sigma/\sqrt{T} = 0.02$, i.e. $T = (0.2/0.02)^2 = 100$ years. This is quadratic variation at work: volatility is learned from the fine structure of the path, drift only from its long-run displacement.

> **Solution 13.17**
>
> (a) $P[|D_{\Delta t}| \le 10] = 2\Phi(10\sqrt{\Delta t}) - 1$: $2\Phi(1) - 1 = 0.68269$ for $\Delta t = 0.01$; $2\Phi(0.1) - 1 = 0.079656$ for $10^{-4}$; $2\Phi(0.01) - 1 = 0.0079787$ for $10^{-6}$.
>
> (b) $D_{\Delta t} = Z/\sqrt{\Delta t}$ and $E|Z| = 2\int_0^\infty z\varphi(z)\,dz = 2\varphi(0) = \sqrt{2/\pi}$, so $E|D_{\Delta t}| = \sqrt{2/(\pi\,\Delta t)}$. At $\Delta t = 10^{-4}$ this is $0.79788 \times 100 = 79.788$, and it grows without bound as $\Delta t \to 0$.
>
> (c) $\mu\,\Delta t = \sigma\sqrt{\Delta t}$ gives $\sqrt{\Delta t} = \sigma/\mu$, so $\Delta t = \sigma^2/\mu^2 = 0.04/0.0064 = 6.25$ years. Over any interval shorter than about six years, noise dominates drift in a single return; over a day it dominates by a factor of about 40 (Section 13.8).

> **Solution 13.18**
>
> (a) $\mathrm{Var}[X(1/4)] = \tfrac14 \cdot \tfrac34 = \tfrac{3}{16} = 0.1875$. $\mathrm{Cov}[X(1/4), X(1/2)] = \min(\tfrac14, \tfrac12) - \tfrac14\cdot\tfrac12 = \tfrac14 - \tfrac18 = \tfrac18$. With $\mathrm{Var}[X(1/2)] = \tfrac14$, the correlation is $\dfrac{1/8}{\sqrt{(3/16)(1/4)}} = \dfrac{1}{\sqrt{3}} = 0.57735$.
>
> (b) $\mathrm{Cov}[B(t) - tB(1), B(1)] = \min(t, 1) - t \cdot 1 = 0$ for $0 \le t \le 1$. The vector $(X(t_1), \ldots, X(t_k), B(1))$ is a linear transformation of a normal vector, hence jointly normal, and for jointly normal variables zero covariance means independence. So the bridge "forgets" where the path ended: it is the shape of the path relative to its chord. (This is why the bridge is also Brownian motion conditioned on $B(1) = 0$.)
>
> (c) $\mathrm{SD}[\hat F_{100}(0.5)] = \sqrt{0.5 \times 0.5/100} = 0.05$.

## 13.12 Summary

The values of Brownian motion at fixed times are normal; this chapter showed that many functionals of the whole path are also expressible through $\Phi$. The engine is the **reflection principle**: mirroring a path after its first visit to a level produces another Brownian motion, because the motion restarts afresh at a stopping time and its increments are symmetric. Pairing each path that rose above $x$ but ended below it with its mirror image, which ends above $x$, gives $P[M(t) > x] = 2P[B(t) > x]$. The running maximum therefore has the half-normal law of $|B(t)|$, with mean $\sqrt{2t/\pi}$.

Since $\{\tau_x \le t\} = \{M(t) \ge x\}$ for continuous paths, the first hitting time has distribution function $2[1 - \Phi(x/\sqrt{t})]$ and density $x t^{-3/2}e^{-x^2/(2t)}/\sqrt{2\pi}$. It is finite with probability 1 but has infinite mean, its mode is $x^2/3$, its median $2.198x^2$, and it scales like the square of the distance. The same reflection gives the laws of reflected Brownian motion $|B(t)|$ (mean $\sqrt{2t/\pi}$, variance $(1 - 2/\pi)t$) and of absorbed Brownian motion (an atom $2\Phi(-x/\sqrt{t})$ at zero plus an image-method density, with mean still $x$).

With drift, reflection fails, and the lecture's **infinitesimal one-step analysis** takes over: since $E[(\Delta X)^2] = \sigma^2\Delta t + o(\Delta t)$ and higher powers are $o(\Delta t)$, a smooth function $g$ of $X$ has expected change $[\mu g' + \tfrac12\sigma^2 g'']\Delta t$. Applied to the probability of exiting at the top, it gives the gambler's ruin formula $u(x) = (g(x) - g(a))/(g(b) - g(a))$ with $g(x) = e^{-2\mu x/\sigma^2}$, or $(x - a)/(b - a)$ without drift.

Finally, Brownian paths are rough in a precise and regular way. Difference quotients explode, so the path is not differentiable, yet the squared increments over any fine partition of $[0, T]$ add up to $T$. Quadratic variation reveals volatility exactly from a single path while hiding the drift. That one fact, $(dB)^2 = dt$, is the seed of Itô calculus.

- Reflection principle: $B^\ast(u) = B(u)$ for $u \le \tau_x$, $2x - B(u)$ after; $B^\ast$ is a standard Brownian motion (needs zero drift and continuity).
- Maximum: $P[M(t) > x] = 2[1 - \Phi(x/\sqrt{t})]$; $M(t)$ has the law of $|B(t)|$.
- Hitting time: $f(t \mid x) = x t^{-3/2}e^{-x^2/(2t)}/\sqrt{2\pi}$; $\tau_x$ has the law of $x^2/Z^2$; $P[\tau_x < \infty] = 1$, $E[\tau_x] = \infty$.
- Reflected BM: $E|B(t)| = \sqrt{2t/\pi}$, $\mathrm{Var}|B(t)| = (1 - 2/\pi)t$. Absorbed BM: atom $2\Phi(-x/\sqrt{t})$, density $[\varphi((y - x)/\sqrt{t}) - \varphi((y + x)/\sqrt{t})]/\sqrt{t}$.
- One-step analysis: $E[g(x + \Delta X)] - g(x) = [\mu g' + \tfrac12\sigma^2 g'']\Delta t + o(\Delta t)$.
- Gambler's ruin: $\tfrac12\sigma^2 u'' + \mu u' = 0$, $u(a) = 0$, $u(b) = 1$; expected duration $(x - a)(b - x)/\sigma^2$ without drift.
- Paths are continuous, not differentiable, of infinite length; quadratic variation $QV([0, T]) = T$, and $\sigma^2 T$ for $\mu t + \sigma B(t)$.
- Brownian bridge $B(t) - tB(1)$: covariance $\min(s, t) - st$; it is the limit of normalized empirical distribution functions.

## Sources

Course: MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Peter Kempthorne, [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).

- Lecture 14_1 slides, "Stochastic Processes II" (slides 9 to 20): the reflection principle and the reflected path (Sections 13.2), the distribution of the maximum with the $A_{\mathrm{END}}$/$A_{\mathrm{MAX}}$ proof (13.3), the first hitting time and its density (13.4), reflected and absorbed Brownian motion (13.5), Brownian motion with drift and infinitesimal one-step analysis (13.6), the gambler's ruin problem and its general solution (13.7), non-differentiability of paths (13.8), the quadratic variation theorem and its chi-squared proof (13.9), the Brownian bridge and normalized empirical distribution functions (13.10), adapted processes and filtrations (13.2).
- Lecture 14_5, "Reflected Brownian Motion" (ten simulated trials, 10,000 steps, level 50): Figure f13-1.
- Lecture 14_6, "Maximum Brownian Motion" ($P[M(t) > x]$ for $x = 1, 2, 3$): Figure f13-2.
- Lecture 14_7, "Hitting Time Density" ($f(t \mid x)$ for $x = 1, 2, 3$): Figure f13-3.
- Lecture 14_8, "Gamblers Ruin" (positive and negative drifts, $b = 3$ and $b = 1$, volatility 1): Worked example 13.5, Figure f13-5.
- Lecture 14_9, "Quadratic Variation" (normalized random walks with Gaussian steps, $n = 10$ to 2,000, with cumulative quadratic variation): Section 13.9, interactive i13-2.
- Video transcript, Lecture 14 (second half): the lecturer's explanation of the reflection argument and the simulations, the hitting-time plots, the moments of reflected Brownian motion, absorbed Brownian motion as a bankruptcy model, the Brownian bridge and the probability integral transform, the one-step analysis and the board solution of the differential equation, the gambler's ruin plots, non-differentiability, quadratic variation and its use for log returns and dynamic volatility, the Laplace distribution under random sampling times and subordination, and adapted processes.
- Problem Set 4, Problem 3 (sample estimators of diffusion volatility and drift): Exercise 16 is adapted from parts 3(d) and 3(e).
- Lecture 14 page of the course website: lists the PDFs above and refers to the Wikipedia article "Reflection principle (Wiener process)".

Supplementary references (not part of the course materials):

- P. Mörters and Y. Peres, *Brownian Motion*, Cambridge University Press, 2010: the strong Markov property (Theorem 13.1), the reflection principle, Lévy's theorem on $M - B$, and the Paley–Wiener–Zygmund theorem on nowhere differentiability.
- M. Broadie, P. Glasserman and S. Kou, "A continuity correction for discrete barrier options", *Mathematical Finance* 7 (1997): the 0.5826 shift used in interactive i13-1.
- F. Black and J. C. Cox, "Valuing corporate securities: some effects of bond indenture provisions", *Journal of Finance* 31 (1976): the absorbed-diffusion view of default (Section 13.5).
- R. E. A. C. Paley, N. Wiener and A. Zygmund, "Notes on random functions", *Mathematische Zeitschrift* 37 (1933).
