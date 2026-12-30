## 9.1 Two banks, one swap, and the day one of them fails

Bank A has agreed to swap a stream of interest payments with Bank C. Every three months C owes A some amount $T_i$ and A owes C some amount $S_i$; the two are netted and the difference changes hands. Nothing is wrong with the contract. The danger is a calendar problem: between now and the next payment date C might go bankrupt, and the payment A is due might never arrive. This is **counterparty risk**: the risk that the other side of a transaction defaults while the transaction still has positive value to you. James Shepherd of Quantile Technologies, the guest lecturer of 18.642 Lecture 10, lists it next to the other risks of derivatives: market risk (prices move), credit risk (a debtor does not pay), operational and legal risk, and liquidity risk (a trade cannot be executed at the market price, or outgoing cash cannot be funded).

Banks do not simply accept this risk. The lecture lists the standard mitigants:

- netting: offsetting payments between the same two parties are combined into one
- hedging: new trades are added to offset the risk
- collateralisation: the parties exchange assets, called margin, that the receiver may keep if the poster defaults
- contractual clauses, such as resetting the mark-to-market value or break clauses
- central clearing counterparties (CCPs), which stand in the middle of trades

This chapter follows the lecture's route through these ideas, and it has one organising question: *how much collateral is enough, and how little can we get away with?* Collateral is not free. Margin is money locked in segregated accounts that cannot be used for trading, and the lecturer notes that a recalibration of the standard margin model, expected to cut required margin by 5 to 20 percent, was expected to release "something in the region of" 40 billion dollars of margin back into the market, a prospect much discussed in the news at the time. So there are two competing pressures: post enough margin to survive a default, and post no more than necessary.

To answer "how much is enough" we need a number that says how bad a portfolio's losses can plausibly be. Sections 9.2 to 9.6 build the two standard numbers, **Value at Risk** and **Expected Shortfall**, and show why one of them is far better behaved mathematically. Sections 9.7 to 9.9 explain the margin system, its standard formula and central clearing. Sections 9.10 and 9.11 turn the margin calculation into a convex optimisation problem over a *network* of banks. Sections 9.12 to 9.14 deal with what makes that problem hard in practice (numerical conditioning, integer constraints, fairness) and with the benefit of a larger network.

> **Key idea: the chapter in one paragraph**
>
> A risk measure turns a random loss into one number. Initial margin is a risk measure (a 99 percent, 10-day Value at Risk). Risk measures that are subadditive and positively homogeneous are convex, and convex functions can be minimised reliably. So the total initial margin of a whole network of banks can be driven down by finding hedge trades that move risk around the network, subject to constraints, using mature convex-optimisation software. What remains hard is making the answer feasible, nice and fair.

## 9.2 What a risk measure should do

A risk measure is a function $\rho$ that assigns to a random loss $X$ a real number $\rho(X)$. Throughout this chapter a **loss** is a positive number when money is lost; a profit is a negative loss. This is the sign convention of the lecture's plots, where the bad tail is on the right. The lecture says a risk measure should capture both the *size* of a potential loss and the *probability* of it occurring, and it proposes five properties. Following Artzner, Delbaen, Eber and Heath (listed in the lecture's reading), a function satisfying all five is called **coherent**:

- normalised: $\rho(0) = 0$
- positively homogeneous: $\rho(a X) = a\,\rho(X)$ for every constant $a \ge 0$
- translation invariant: if $c$ is a known, deterministic loss, $\rho(X + c) = \rho(X) + c$
- monotone: if $X_1 \le X_2$ in every scenario, then $\rho(X_1) \le \rho(X_2)$
- subadditive: $\rho(X_1 + X_2) \le \rho(X_1) + \rho(X_2)$

Each property is a small piece of common sense. Homogeneity says that doubling a position doubles its risk. Translation invariance says that a certain loss of one million is just one million of extra risk, no more and no less. Monotonicity says that a portfolio that is never worse than another is never riskier. Subadditivity is the diversification property: the risk of two portfolios held together is at most the sum of their separate risks. Merging two books should never *increase* the capital needed, otherwise a bank could lower its apparent risk by splitting itself into separate legal entities.

The lecture's slide writes the translation property with a "guaranteed return $\alpha$"; in the loss convention used here the same statement reads as above. If you hold a convention in which gains are positive, the signs flip but the content is identical.

Subadditivity is the property that will matter most. It looks like an innocent technicality, but Sections 9.6 and 9.10 show that it is exactly what makes margin *optimisable*.

## 9.3 Value at Risk and Expected Shortfall

### The definitions

**Value at Risk** at confidence level $\beta$ answers: "what loss will not be exceeded with probability $\beta$?" Let $L$ be the loss over a fixed time horizon and let $\psi(\alpha) = P(L \le \alpha)$ be its cumulative distribution function. Then

$$
\mathrm{VaR}_\beta(L) = \min\{\alpha \in \mathbb{R} : \psi(\alpha) \ge \beta\}.
$$

In words, VaR is the smallest threshold that the loss stays below at least a fraction $\beta$ of the time. The lecture draws it on a loss density with the right-hand tail of area $1-\beta$ shaded: the VaR is the point where the shaded tail begins.

VaR says nothing about what happens *inside* the tail. **Expected Shortfall** (ES, also called conditional VaR) averages over it. Its definition for a loss with density $f$ is the lecture's

$$
\mathrm{ES}_\beta(L) = \frac{1}{1-\beta}\int_{\mathrm{VaR}_\beta}^{\infty} x\,f(x)\,dx = \mathbb{E}\big[L \mid L \ge \mathrm{VaR}_\beta\big],
$$

the expected loss given that VaR has been exceeded. Since every number in the tail is at least $\mathrm{VaR}_\beta$, $\mathrm{ES}_\beta \ge \mathrm{VaR}_\beta$.

**Warning: atoms.** The conditional-expectation form is correct only when the loss distribution has no point masses at the VaR. Scenario data (the examples of Sections 9.3 and 9.4) *do* have point masses, since each scenario is one atom. The definition that works for every distribution is "the average of the worst $(1-\beta)$ share of the probability", that is $\mathrm{ES}_\beta = \frac{1}{1-\beta}\int_\beta^1 \mathrm{VaR}_u\,du$, and when a scenario straddles the cutoff only the part of it that lies inside the worst $(1-\beta)$ is counted. The examples below do this explicitly.

> **Worked example 9.1: ten equally likely scenarios**
>
> A desk has ten equally likely loss scenarios, in millions of dollars: $1, 2, 3, 4, 5, 6, 8, 10, 14, 20$. Take $\beta = 0.8$, so the tail has probability $0.2$, which is two scenarios' worth.
>
> The cumulative probability reaches $0.8$ at the eighth scenario: $\psi(8) = 0.7 < 0.8$ and $\psi(10) = 0.8 \ge 0.8$. So $\mathrm{VaR}_{0.8} = 10$.
>
> The worst 20 percent of the probability is the two worst scenarios, 14 and 20. $\mathrm{ES}_{0.8} = (14 + 20)/2 = 17$. Notice that $17 > 10$: ES sees the size of the two worst scenarios, VaR sees only the threshold.
>
> For $\beta = 0.9$ the tail is a single scenario. $\mathrm{VaR}_{0.9} = 14$ (since $\psi(14) = 0.9$) and $\mathrm{ES}_{0.9} = 20$.

### The normal case

If the loss is normal with mean $\mu$ and standard deviation $\sigma$, both measures have closed forms. Let $\Phi$ and $\varphi$ be the standard normal CDF and density, and $z_\beta = \Phi^{-1}(\beta)$. Writing $L = \mu + \sigma Z$ with $Z \sim N(0,1)$,

$$
\mathrm{VaR}_\beta = \mu + \sigma z_\beta .
$$

For the ES, $\mathrm{ES}_\beta = \mu + \sigma\,\mathbb{E}[Z \mid Z \ge z_\beta]$ and

$$
\mathbb{E}[Z \mid Z \ge z_\beta] = \frac{1}{1-\beta}\int_{z_\beta}^{\infty} z\,\varphi(z)\,dz .
$$

Since $\varphi(z) = e^{-z^2/2}/\sqrt{2\pi}$ has derivative $\varphi'(z) = -z\varphi(z)$, the integrand $z\varphi(z)$ is minus a derivative, and $\int_{z_\beta}^\infty z\varphi(z)\,dz = \big[-\varphi(z)\big]_{z_\beta}^\infty = \varphi(z_\beta)$. Therefore

$$
\mathrm{ES}_\beta = \mu + \sigma\,\frac{\varphi(z_\beta)}{1-\beta} = \mu + \sigma\,\frac{e^{-z_\beta^2/2}}{\sqrt{2\pi}\,(1-\beta)} .
$$

This is the lecture's formula. Numerically, for $\mu = 0$, $\sigma = 1$:

| $\beta$ | $z_\beta$ | VaR factor | ES factor $\varphi(z_\beta)/(1-\beta)$ |
|---|---|---|---|
| 0.95 | 1.6449 | 1.6449 | 2.0627 |
| 0.975 | 1.9600 | 1.9600 | 2.3378 |
| 0.99 | 2.3263 | 2.3263 | 2.6652 |

Sanity check on the 0.95 row: the average of the worst 5 percent of a standard normal must exceed the 95 percent threshold 1.645, and 2.063 does.

The Fundamental Review of the Trading Book (FRTB) moves bank capital from 99 percent VaR (Basel I used a 10-day, 99 percent VaR; Basel II.5 added a Stress VaR) to a 97.5 percent ES with a variable horizon. For a normal distribution these are nearly the same number: $99\%\ \mathrm{VaR} = \mu + 2.326\sigma$ and $97.5\%\ \mathrm{ES} = \mu + 2.338\sigma$, as the table shows. The two measures disagree only when the tail is not normal, and that is what the lecture's "fat tails" slide illustrates: two portfolios with identical VaR, one of which has a much higher probability of a much bigger loss. VaR cannot tell them apart. ES can.

<!-- visual:f9-1 -->

The first figure draws a normal loss density with the 5 percent tail shaded. Look for three vertical marks: the mean, the VaR at the start of the shaded tail, and the ES, which sits further right at the centre of mass of the shaded region.

> **Worked example 9.2: a one-day and a ten-day number**
>
> A desk's daily profit and loss is normal with mean zero and standard deviation $\sigma = 2$ (millions of dollars). The one-day 99 percent VaR is $2.3263 \times 2 = 4.653$, and the one-day 99 percent ES is $2.6652 \times 2 = 5.330$. Under the square-root-of-time rule of Section 9.4 the ten-day numbers are multiplied by $\sqrt{10} = 3.1623$, giving 14.713 and 16.856. At the FRTB level, the 97.5 percent one-day ES is $2.3378 \times 2 = 4.676$.

## 9.4 Horizons, historical simulation and backtesting

### Time horizon

Margin is defined over a horizon (ten days for the standard bilateral margin model of Section 9.7), but data arrive daily. If the daily changes $\Delta P_1, \dots, \Delta P_T$ are independent, each with mean zero and standard deviation $\sigma$, the variance of the $T$-day change is $T\sigma^2$, so its standard deviation is $\sigma\sqrt{T}$. For a zero-mean normal, VaR and ES are both proportional to the standard deviation, so

$$
\text{T-day VaR} = \text{1-day VaR}\times\sqrt{T}, \qquad \text{T-day ES} = \text{1-day ES}\times\sqrt{T}.
$$

If consecutive days are positively correlated the rule *understates* risk. For two days with correlation $\rho$, $\mathrm{Var}(\Delta P_{1}+\Delta P_{2}) = \sigma^2 + \sigma^2 + 2\rho\sigma^2 = 2(1+\rho)\sigma^2$, so the factor $\sqrt{2}$ becomes $\sqrt{2(1+\rho)}$. The lecture tabulates the effect for larger $T$. The slide does not say how the longer-horizon correlations were generated, but its table is reproduced by one natural model: the correlation between days $i$ and $j$ is $\rho^{|i-j|}$. There are $T-k$ pairs of days at lag $k$, so

$$
\mathrm{Var}\Big(\sum_{i=1}^{T}\Delta P_i\Big) = \sigma^2\Big[T + 2\sum_{k=1}^{T-1}(T-k)\,\rho^{k}\Big], \qquad \text{ratio to 1-day} = \sqrt{T + 2\sum_{k=1}^{T-1}(T-k)\rho^k}.
$$

With $\rho = 0$ this is $\sqrt{T}$. With $\rho = 0.1$ and $T = 5$: the bracket is $5 + 2(4\cdot 0.1 + 3\cdot 0.01 + 2\cdot 0.001 + 0.0001) = 5 + 2(0.4321) = 5.8642$ and the ratio is $2.4216$, against $\sqrt 5 = 2.2361$. Every one of the 24 entries of the lecture's table (ratios for $\rho \in \{0, 0.05, 0.1, 0.2\}$ and $T \in \{1, 2, 5, 10, 50, 250\}$) agrees with this formula to two decimals; the verification script for this chapter checks all 24. The lecture adds that observed daily autocorrelations for the EURO STOXX index are small (about 0.12 at lag one and close to zero afterwards).

> **Worked example 9.3: what ignoring autocorrelation costs**
>
> A one-day 99 percent VaR is 3 (millions). With independent days the five-day VaR is $3\sqrt{5} = 6.708$. With $\rho = 0.1$ it is $3 \times 2.4216 = 7.265$. Using the square-root rule would understate the figure by $1 - 6.708/7.265 = 7.7\%$.

### Historical simulation

The lecture presents two ways to estimate a portfolio's loss distribution. **Historical simulation** needs no distributional assumption. Suppose the portfolio holds weight $\delta_j$ in market variable $j$ (the lecture's example uses four equity indices: CAC, DAX, IBEX, EURO STOXX, with holdings 3000, 4000, 2000 and 1000), and $v_i^j$ is the value of variable $j$ on day $i$. The change in portfolio value on day $i$ is

$$
\Delta P_i = \sum_j \delta_j\,\frac{v_i^j - v_{i-1}^j}{v_{i-1}^j}.
$$

You compute this for each day in the lookback window, sort the changes, and read off VaR as the appropriate order statistic and ES as the mean of the worse ones. The loss of $\Delta P_i$ is $-\Delta P_i$.

> **Worked example 9.4: VaR and ES from 20 days**
>
> Twenty daily profits and losses, in millions: $1.2, -0.4, 0.3, -2.1, 0.8, -0.9, 1.5, -0.2, 0.1, -3.4, 0.6, -1.1, 0.9, -0.3, 2.0, -0.7, 0.4, -1.6, 0.2, -0.6$. The losses are their negatives; the six largest are $3.4, 2.1, 1.6, 1.1, 0.9, 0.7$.
>
> For $\beta = 0.9$ the tail has probability $0.1$, which is $0.1 \times 20 = 2$ days. $\mathrm{VaR}_{0.9}$ is the 18th smallest loss, i.e. the third largest: $1.6$. $\mathrm{ES}_{0.9} = (3.4 + 2.1)/2 = 2.75$.
>
> For $\beta = 0.95$ the tail is one day: $\mathrm{VaR}_{0.95} = 2.1$ (the 19th smallest) and $\mathrm{ES}_{0.95} = 3.4$.
>
> The weakness is visible: $\mathrm{ES}_{0.95}$ rests on a single observation. The lecture's slide on 500-day windows makes the same point at larger scale: the twelve largest losses of a 500-day window look very different depending on whether the window begins in 2007, 2015, 2020 or 2022, so a historical VaR can move a lot when a crisis enters or leaves the window.

### Model building

The alternative is to assume the market-variable changes $\Delta x_i$ are jointly normal with zero mean, covariance matrix $C$ (entries $C_{ij} = \rho_{ij}\sigma_i\sigma_j$), and that the portfolio changes linearly: $\Delta P = \sum_i \delta_i \Delta x_i = \boldsymbol\delta^{\mathsf T}\Delta\mathbf{x}$. A linear combination of jointly normal variables is normal, with variance

$$
\sigma_P^2 = \sum_i\sum_j \rho_{ij}\delta_i\delta_j\sigma_i\sigma_j = \boldsymbol\delta^{\mathsf T} C\,\boldsymbol\delta .
$$

(Section 2.13 reviews the quadratic form $\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta$ and why a covariance matrix is positive semidefinite, which is what makes $\sigma_P^2 \ge 0$.) The $T$-day VaR and ES are then

$$
\mathrm{VaR}(T,\beta) = \sqrt{T}\,z_\beta\,\sigma_P, \qquad \mathrm{ES}(T,\beta) = \sqrt{T}\,\frac{e^{-z_\beta^2/2}}{\sqrt{2\pi}(1-\beta)}\,\sigma_P .
$$

### Backtesting

How do you check a VaR model? A 99 percent one-day VaR should be exceeded on about 1 percent of days. If exceedances are independent, the number in $n$ days is binomial with $p = 0.01$, and the probability of seeing $m$ or more is

$$
P(\text{at least } m) = \sum_{k=m}^{n}\binom{n}{k}p^k(1-p)^{n-k}.
$$

> **Worked example 9.5: is six exceptions in a year too many?**
>
> Over $n = 250$ days we expect $np = 2.5$ exceptions. The probability of six or more is about $0.0412$, so six exceptions would happen in only about 4 percent of years if the model were right. The lecturer's rule of thumb is to accept a VaR model if this probability is 5 percent or more and to reject it otherwise, so six exceptions would (narrowly) fail the test.
>
> A caution about the lecture slide. It evaluates $n = 500$, $m = 12$, $p = 0.01$ and prints the answer $5.2\%$, but the sum as printed (with $(1-p)^k$ in place of $(1-p)^{n-k}$) is not a binomial probability, and the correct binomial tail is $0.0052$, that is $0.52\%$. This matters for the conclusion. In the lecture, $5.2\%$ is just above the 5 percent threshold, and the lecturer therefore says the model would "probably" be accepted. With the correct $0.52\%$ the same rule of thumb *rejects* the model: twelve exceptions in 500 days, against five expected, is strong evidence that this VaR is too low.

The lecture notes that ES is "trickier to back test" than VaR, and says that is a price worth paying because, as the next section shows, ES can be minimised and VaR cannot be minimised in any comparable way.

## 9.5 Expected Shortfall as an optimisation problem

### Why this matters

A bank does not only *measure* risk; it wants to *choose* a portfolio (or, later, a set of hedge trades) that makes risk small. For that we need a risk measure that is easy to minimise. The lecture's key result, due to Rockafellar and Uryasev (listed in its reading), is that ES can be written as the minimum of an explicit, convex function.

### Setting and notation

Let $x \in X \subseteq \mathbb{R}^n$ be a portfolio (a vector of holdings), and $y \in \mathbb{R}^m$ a market change, with density $\rho(y)$. (A note on symbols: following the lecture, $\rho$ here is a probability density. It is not the risk measure $\rho$ of Section 9.2 or the correlation $\rho$ of Sections 9.4 and 9.8, and the context always shows which one is meant. Similarly $\psi$ is the loss CDF of Section 9.3, now with the portfolio $x$ written as an extra argument.) Let $f(x,y)$ be the loss of portfolio $x$ when the market changes by $y$. Define $\psi(x,\alpha) = P\big(f(x,y) \le \alpha\big)$, the probability that the loss does not exceed $\alpha$. Then $\mathrm{VaR}_\beta(x) = \min\{\alpha : \psi(x,\alpha) \ge \beta\}$. The positive-part function is $[t]_+ = \max(t, 0)$. Define

$$
F_\beta(x,\alpha) = \alpha + \frac{1}{1-\beta}\int_{\mathbb{R}^m}\big[f(x,y)-\alpha\big]_+\,\rho(y)\,dy .
$$

The integral is the expected excess of the loss over the threshold $\alpha$, so $F_\beta$ is "the threshold, plus the expected overshoot scaled by $1/(1-\beta)$".

> **Theorem 9.1 (Rockafellar–Uryasev)**
>
> Suppose the loss $f(x,y)$ has a finite mean and a continuous distribution (no atoms). For fixed $x$, the function $\alpha \mapsto F_\beta(x,\alpha)$ is convex and continuously differentiable, and $\mathrm{ES}_\beta(x) = \min_{\alpha\in\mathbb{R}} F_\beta(x,\alpha)$.
>
> The minimum is attained at $\alpha = \mathrm{VaR}_\beta(x)$. Consequently the portfolio with the smallest ES is found by minimising $F_\beta(x,\alpha)$ jointly over $(x,\alpha)$.

**Proof (continuous loss).** Write $L = f(x,y)$ and $\psi(\alpha) = P(L \le \alpha)$. Differentiating $\mathbb{E}[(L-\alpha)_+]$ with respect to $\alpha$: increasing $\alpha$ by a small $d\alpha$ reduces the excess by $d\alpha$ exactly on the event $\{L > \alpha\}$, so $\frac{d}{d\alpha}\mathbb{E}[(L-\alpha)_+] = -P(L>\alpha) = -(1-\psi(\alpha))$. Hence

$$
\frac{\partial F_\beta}{\partial \alpha} = 1 - \frac{1-\psi(\alpha)}{1-\beta} = \frac{\psi(\alpha)-\beta}{1-\beta}.
$$

This is the lecture's derivative. (The step is legitimate because $\alpha\mapsto(L-\alpha)_+$ has slope $-1$ or $0$ everywhere except at the single point $\alpha = L$, which has probability zero for a continuous loss.) Because $\psi$ is nondecreasing and continuous, the derivative is nondecreasing and continuous in $\alpha$, so $F_\beta$ is convex and continuously differentiable. The derivative is negative when $\psi(\alpha) < \beta$, zero when $\psi(\alpha) = \beta$, and positive when $\psi(\alpha) > \beta$. The set where $\psi(\alpha)=\beta$ is a single point or, if the loss has no probability on some stretch, a closed interval; in either case its left end is $\min\{\alpha:\psi(\alpha)\ge\beta\} = \mathrm{VaR}_\beta$, so the minimum is attained at the VaR (and at every point of that interval). At $\alpha_\beta = \mathrm{VaR}_\beta$

$$
F_\beta = \alpha_\beta + \frac{1}{1-\beta}\Big[\int_{L\ge\alpha_\beta} L\,dP - \alpha_\beta\,P(L\ge\alpha_\beta)\Big] = \alpha_\beta + \frac{(1-\beta)\mathrm{ES}_\beta - \alpha_\beta(1-\beta)}{1-\beta} = \mathrm{ES}_\beta,
$$

using $P(L \ge \alpha_\beta) = 1-\beta$ and $\int_{L \ge \alpha_\beta} L\,dP = (1-\beta)\mathrm{ES}_\beta$. $\blacksquare$

For loss distributions with atoms the same statement, $\mathrm{ES}_\beta = \min_\alpha F_\beta$ with the minimum attained at $\mathrm{VaR}_\beta$, remains true with the average-of-the-worst-tail definition of ES; only the differentiability is lost. This general case is proved in Rockafellar and Uryasev's second paper, "Conditional value-at-risk for general loss distributions" (Journal of Banking and Finance, 2002). The lecture's reading list cites only their first paper (2000), which assumes a continuous distribution. We quote the general result without proof. The next example shows it numerically and shows that the minimiser may be an interval.

> **Worked example 9.6: the curve $F_{0.8}(\alpha)$ for the ten scenarios**
>
> Use the losses of Example 9.1 ($1, 2, 3, 4, 5, 6, 8, 10, 14, 20$, each with probability $0.1$) and $\beta = 0.8$. The factor in front of the sum is $\dfrac{1}{N(1-\beta)} = \dfrac{1}{10\times 0.2} = \dfrac12$, so $F(\alpha) = \alpha + \tfrac{1}{2}\sum_{i}[l_i-\alpha]_+$.
>
> The following values follow by direct addition.
>
> | $\alpha$ | scenarios above $\alpha$ | $\sum [l_i-\alpha]_+$ | $F(\alpha)$ |
> |---|---|---|---|
> | 0 | all ten | 73 | 36.5 |
> | 5 | 6, 8, 10, 14, 20 | 33 | 21.5 |
> | 10 | 14, 20 | 14 | 17 |
> | 12 | 14, 20 | 10 | 17 |
> | 14 | 20 | 6 | 17 |
> | 17 | 20 | 3 | 18.5 |
>
> $F$ falls, is flat at 17 on the whole interval $[10,14]$, then rises. The minimum value 17 is the ES of Example 9.1, and the *left end* of the flat stretch, $\alpha = 10$, is the VaR. The slope between kinks is $1 - (\text{number of losses above }\alpha)/2$: it is $-1.5$ at $\alpha = 5$ (five losses above), $0$ on $(10,14)$ (two above), and $+0.5$ above 14 (one above).

The first interactive lets you drag $\alpha$ along this curve and watch the slope change sign at the VaR.

<!-- visual:i9-1 -->

### Minimising ES over portfolios: a linear program

When the loss is linear in $x$ and the scenarios are a finite sample $y_1,\dots,y_N$ (equally likely), the integral becomes an average, and $F_\beta$ can be minimised as a *linear program*. Introduce one auxiliary variable $u_k \ge [f(x,y_k)-\alpha]_+$ per scenario:

$$
\min_{x,\alpha,u}\ \alpha + \frac{1}{N(1-\beta)}\sum_{k=1}^{N}u_k \quad\text{s.t.}\quad u_k \ge f(x,y_k)-\alpha,\ \ u_k\ge 0,\ \ x\in X.
$$

At the optimum each $u_k$ equals $[f(x,y_k)-\alpha]_+$, because making $u_k$ larger than necessary only raises the objective. This is the sense of the lecture's remark that minimising ES is "a piecewise linear problem". No comparable formulation exists for VaR, because $\mathrm{VaR}_\beta(x)$ is in general not a convex function of $x$.

> **Worked example 9.7: choosing a mix of two assets**
>
> Two assets have per-unit losses in ten equally likely scenarios (millions):
>
> $l^{(1)} = (-2,-1,0,1,2,3,3,4,6,10)$ and $l^{(2)} = (6,3,2,-1,-2,-2,0,1,0,-3)$.
>
> Hold a fraction $x \in [0,1]$ in asset 1 and $1-x$ in asset 2; the loss in scenario $k$ is $x\,l^{(1)}_k + (1-x)\,l^{(2)}_k$. Take $\beta = 0.8$, so ES is the mean of the worst two scenarios and VaR is the third largest loss.
>
> Solving the linear program above gives $x^\ast = 3/7$ with $\mathrm{ES} = 18/7 = 2.5714$. At $x = 3/7$ the three largest scenario losses are all equal to $18/7$, so VaR is also $18/7$. Compare the all-asset-2 portfolio ($x=0$): $\mathrm{ES} = 4.5$; the 50-50 mix: $\mathrm{ES} = 3.25$.
>
> Now compare what *minimising VaR* does. A search over $x$ in steps of $0.0001$ finds the smallest VaR, $1.6$, at $x = 0.2$. (Each scenario loss is linear in $x$, so the VaR, an order statistic of them, is piecewise linear with kinks only where two scenario losses cross; checking all those crossing points confirms that $1.6$ at $x=0.2$ is the exact minimum.) At that portfolio the two worst scenarios are $2.2$ and $4.4$ and the ES is $3.3$, much worse than $2.571$. VaR minimisation tuned the threshold and ignored what lies beyond it. Exercise 11 repeats this with a smaller data set.

## 9.6 Subadditivity: where VaR fails and ES does not

The coherence axioms of Section 9.2 are properties a risk measure either has or lacks. VaR lacks one.

> **Worked example 9.8: VaR penalises diversification**
>
> Portfolio A loses 60 with probability 3 percent and 0 otherwise. Portfolio B is an independent copy. Take $\beta = 0.95$.
>
> For A: $\psi(0) = 0.97 \ge 0.95$, so $\mathrm{VaR}_{0.95}(A) = 0$. The same holds for B. For ES, the worst 5 percent of probability consists of the 3 percent atom at 60 and 2 percent of the atom at 0: $\mathrm{ES}_{0.95}(A) = (0.03 \times 60 + 0.02 \times 0)/0.05 = 36$.
>
> The combined portfolio A+B has losses 120, 60, 0 with probabilities $0.03^2 = 0.0009$, $2(0.03)(0.97) = 0.0582$ and $0.97^2 = 0.9409$. Now $\psi(0) = 0.9409 < 0.95$, so $\mathrm{VaR}_{0.95}(A+B) = 60 > 0 + 0$. VaR *increased* when two risks were combined.
>
> ES behaves: the worst 5 percent consists of the 120 atom (probability $0.0009$) and $0.0491$ of the 60 atom, so $\mathrm{ES}_{0.95}(A+B) = (0.0009\times 120 + 0.0491\times 60)/0.05 = 61.08$, which is below $\mathrm{ES}(A)+\mathrm{ES}(B) = 72$.

<!-- visual:f9-2 -->

The bar figure compares the three columns: VaR of A, of B and of A+B (where the combined bar exceeds the sum of the other two), and ES of A, B and A+B (where it does not). The lecture's own version of this example uses a loss of 100 with probability 4 percent; the structure is identical.

### Why ES is subadditive

The lecture calls ES's subadditivity "hard to prove" in general and points to a paper with seven proofs. With Theorem 9.1 in hand there is a two-line proof.

> **Theorem 9.2 (ES is subadditive)**
>
> For any two losses $L_1, L_2$ with finite means on the same probability space, $\mathrm{ES}_\beta(L_1+L_2) \le \mathrm{ES}_\beta(L_1)+\mathrm{ES}_\beta(L_2)$.

The proof uses $\mathrm{ES}_\beta(L) = \min_\alpha F_\beta(L,\alpha)$, where we write $F_\beta(L,\alpha) = \alpha + \frac{1}{1-\beta}\mathbb{E}[(L-\alpha)_+]$ for the function of Theorem 9.1 applied to the loss $L$. For continuous losses this is Theorem 9.1 as proved above; for losses with atoms it is the general form quoted after it.

**Proof.** For any real numbers $a, b, \alpha_1, \alpha_2$ we have $[a+b-\alpha_1-\alpha_2]_+ \le [a-\alpha_1]_+ + [b-\alpha_2]_+$. Indeed, the right-hand side is at least $0$, because both terms are, and it is at least $(a-\alpha_1)+(b-\alpha_2)$, because each term is at least its bracket. So it is at least the larger of $0$ and $a+b-\alpha_1-\alpha_2$, which is the left-hand side. Apply this with $a = L_1$, $b=L_2$ and take expectations. Then, for any $\alpha_1,\alpha_2$,

$$
\mathrm{ES}_\beta(L_1+L_2) \le F_\beta(L_1+L_2,\ \alpha_1+\alpha_2) \le F_\beta(L_1,\alpha_1)+F_\beta(L_2,\alpha_2).
$$

The first inequality holds because the minimum over all thresholds is at most the value at the particular threshold $\alpha_1+\alpha_2$. Now choose $\alpha_1$ and $\alpha_2$ to be the minimisers for $L_1$ and $L_2$; the right-hand side becomes $\mathrm{ES}_\beta(L_1)+\mathrm{ES}_\beta(L_2)$. $\blacksquare$

*Numerical check on Example 9.8:* with $\alpha_1=\alpha_2=0$ (the VaRs) the bound is $F(A,0)+F(B,0) = 36 + 36 = 72$, and the true value $61.08$ is below it, as the theorem requires.

### Spectral measures

The lecture puts VaR and ES on one scale. Any risk measure of the form $\int_0^1 W(u)\,\mathrm{VaR}_u\,du$ weights the percentiles of the loss distribution by a function $W$. VaR puts all its weight on the single percentile $\beta$ (a spike); ES puts the same weight $1/(1-\beta)$ on every percentile above $\beta$ (a flat step); the lecture's *exponential spectral measure* uses $W(q) \propto e^{-(1-q)/\gamma}$, which increases smoothly towards the worst percentiles. The lecture's criterion is that a spectral measure is subadditive when its weight is a non-decreasing function of the percentile: more weight on worse outcomes. A spike is not non-decreasing; a step is. This is a neat summary of why ES behaves and VaR does not, though we do not prove the criterion here.

## 9.7 Counterparty risk, margin and the Margin Period of Risk

### The real problem

Return to Bank A and its swap with Bank C. Counterparties settle their positions daily by paying **variation margin** (VM): the current value of the position, so that after each payment the sum owed at today's prices is zero. VM therefore protects against the loss of cash flows already accrued.

But suppose C defaults on a given day, and stops posting VM. Bank A has the trade replaced or unwound, which takes some days. During this window the value of the trade moves with the market. If it moves in A's disfavour, A suffers a loss that the VM already collected does not cover. The protection against this is **initial margin** (IM), collected at the start. The lecture's definitions:

- Variation margin covers the current present value of the position.
- Initial margin covers the potential change in value due to market movements between the counterparty's default and the time $\delta t$ at which the position can be exited.
- $\delta t$ is called the **Margin Period of Risk** (MPOR).

The lecture asks the audience to notice that this "sounds like" VaR, and indeed: IM is a VaR over the MPOR of the *change in value of the position*.

<!-- visual:f9-3 -->

> **Worked example 9.9: who loses what**
>
> Bank A is owed a net amount of 20 (millions) by C, and holds VM of 20 against it. C defaults. During the MPOR the market moves and the replacement cost of the position rises to 26.5. A has lost 6.5 of value beyond what its VM covered. If A also holds IM of 4 from C, A's uncovered loss is $6.5 - 4 = 2.5$. If the market had moved only to 23, the 3 loss would have been fully covered by the IM. IM is sized so that this uncovered loss is rare: at a 99 percent confidence level it should be exceeded with probability 1 percent.

### Cleared and bilateral margin

There are two kinds of IM, depending on how the trade is done. A *cleared* trade is margined by the clearing house, the CCP, which sets its own IM model; this has been the practice for many years. A *bilateral* trade, between two banks directly, historically carried no IM. Since 2016, as a result of Basel III rules, bilateral trades also carry IM, calculated by the **ISDA Standard Initial Margin Model (SIMM)**, which the lecture describes as an exposure-based proxy for a 10-day, 99 percent VaR (the 10 business days are written $\delta t = 14/365$ in calendar time). The next section derives it.

## 9.8 Deriving initial margin: from VaR to SIMM

### Linear portfolios

Suppose a counterparty defaults at $t=0$ and the portfolio is worth $P(0)$, with VM covering $P(0)$. Let $\Delta\mathbf{M}$ be the move in the market risk factors over the MPOR. The lecture ignores path dependence, cash flows inside $(0,\delta t)$ and discounting, and assumes jointly normal factor moves $\Delta\mathbf{M}\sim N(0,C)$ where $C_{ij} = \sigma_i\rho_{ij}\sigma_j$. If the portfolio is linear with sensitivity vector $\boldsymbol\delta$, the 10-day change in value has standard deviation $\sqrt{10}\sqrt{\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta}$ (with $C$ the daily covariance) and the IM is the 99 percent quantile of the loss,

$$
\mathrm{IM} = z_{0.99}\sqrt{10}\,\sqrt{\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta} = 2.326\,\sqrt{10}\,\sqrt{\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta}.
$$

> **Worked example 9.10: margin on a two-factor book**
>
> A book is long 50 and short 30 (millions of dollars of exposure) in two risk factors, so $\boldsymbol\delta = (50,-30)$. Daily volatilities are $\sigma_1 = 0.8\%$ and $\sigma_2 = 1.2\%$, correlation $\rho = 0.3$.
>
> The daily dollar standard deviations of the two legs are $50 \times 0.008 = 0.4$ and $30\times 0.012 = 0.36$. The variance of the daily change is $\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta = 0.4^2 + 0.36^2 + 2(0.3)(0.4)(-0.36) = 0.16 + 0.1296 - 0.0864 = 0.2032$, the minus sign appearing because one leg is long and the other short. The standard deviation is $\sqrt{0.2032} = 0.4508$. Over ten days it is $0.4508 \times 3.1623 = 1.4255$, and $\mathrm{IM} = 2.3263 \times 1.4255 = 3.316$ (millions).
>
> Had each leg been margined separately and the numbers added, the answer would be $2.3263\times 3.1623\times(0.4+0.36) = 5.591$. The correlation and the offsetting positions save $5.591 - 3.316 = 2.275$, about 41 percent. This is **netting benefit in the margin formula**, and it is the quantity that the rest of the chapter optimises.

### Why IM is convex in the positions

Write $C = LL^{\mathsf T}$. Such an $L$ exists because $C$ is positive semidefinite (Section 2.13): from $C = Q\Lambda Q^{\mathsf T}$ take $L = Q\Lambda^{1/2}$; the Cholesky factorisation is the triangular choice. Then $\sqrt{\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta} = \|L^{\mathsf T}\boldsymbol\delta\|_2$, the ordinary Euclidean length of the vector $L^{\mathsf T}\boldsymbol\delta$. A length satisfies the triangle inequality, so for two sets of positions $\boldsymbol\delta_1,\boldsymbol\delta_2$:

$$
\mathrm{IM}(\boldsymbol\delta_1+\boldsymbol\delta_2) \le \mathrm{IM}(\boldsymbol\delta_1)+\mathrm{IM}(\boldsymbol\delta_2), \qquad \mathrm{IM}(a\boldsymbol\delta) = a\,\mathrm{IM}(\boldsymbol\delta)\ (a\ge 0).
$$

That is, IM is subadditive and positively homogeneous in the *position vector*. Section 9.10 shows that these two properties together make it convex, which is why the optimisation of Section 9.11 is tractable.

### Adding curvature: delta and gamma

Options make the portfolio value non-linear. Expand to second order, as the lecture does:

$$
P(\Delta t) \approx P(0) + \boldsymbol\delta^{\mathsf T}\Delta\mathbf{M} + \tfrac12\,\Delta\mathbf{M}^{\mathsf T}\Gamma\,\Delta\mathbf{M},
$$

where $\Gamma$ is the matrix of second sensitivities (the lecture writes it $\gamma$). With $\Delta\mathbf{M}\sim N(0,C)$, the change in value has the following mean and variance:

$$
\mathbb{E}[\Delta P] = \tfrac12\mathrm{Tr}(\Gamma C), \qquad \mathrm{Var}(\Delta P) = \boldsymbol\delta^{\mathsf T}C\boldsymbol\delta + \tfrac12\mathrm{Tr}\big((\Gamma C)^2\big).
$$

*Derivation.* Write $\Delta\mathbf{M} = L\mathbf{w}$ with $\mathbf{w}$ a vector of independent standard normals, and set $B = L^{\mathsf T}\Gamma L$ (symmetric). Then $\tfrac12\Delta\mathbf{M}^{\mathsf T}\Gamma\Delta\mathbf{M} = \tfrac12\mathbf{w}^{\mathsf T}B\mathbf{w}$. Diagonalise $B = Q\Lambda Q^{\mathsf T}$ with $Q$ orthogonal; $\mathbf{v} = Q^{\mathsf T}\mathbf{w}$ is again a vector of independent standard normals, and $\tfrac12\mathbf{w}^{\mathsf T}B\mathbf{w} = \tfrac12\sum_i\lambda_iv_i^2$. Since the $v_i$ are independent with $\mathbb{E}[v_i^2] = 1$ and $\mathrm{Var}(v_i^2) = 2$, the mean is $\tfrac12\sum\lambda_i = \tfrac12\mathrm{Tr}(B) = \tfrac12\mathrm{Tr}(\Gamma C)$ (using $\mathrm{Tr}(L^{\mathsf T}\Gamma L) = \mathrm{Tr}(\Gamma LL^{\mathsf T})$, the cyclic property of the trace) and the variance is $\tfrac14\sum\lambda_i^2\cdot 2 = \tfrac12\mathrm{Tr}(B^2) = \tfrac12\mathrm{Tr}((\Gamma C)^2)$, where the last step is again the cyclic property: $\mathrm{Tr}(L^{\mathsf T}\Gamma L L^{\mathsf T}\Gamma L) = \mathrm{Tr}(\Gamma LL^{\mathsf T}\Gamma LL^{\mathsf T}) = \mathrm{Tr}(\Gamma C\Gamma C)$. The linear part $\boldsymbol\delta^{\mathsf T}\Delta\mathbf{M}$ has variance $\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta$ and is uncorrelated with the quadratic part because the covariance involves odd moments of a symmetric distribution, which vanish. Adding the variances gives the result. $\blacksquare$

*Numerical check, one factor:* $\Delta M\sim N(0,\sigma^2)$ and $\Gamma = g$: $\mathrm{Var}(\tfrac12 g\,\Delta M^2) = \tfrac14g^2\cdot 2\sigma^4 = \tfrac12g^2\sigma^4$, which equals $\tfrac12\mathrm{Tr}((gC)^2) = \tfrac12g^2\sigma^4$. ✓.

The lecture then writes $P(\Delta t)$ as "Gaussian" with this mean and variance and chooses IM so that $P(P(\Delta t)-P(0) < \mathrm{IM}) = 0.99$, which yields the three-term formula on its slide (a delta term, a mean term, and a convexity term scaled by a constant it calls $\lambda$). Be careful: $\tfrac12\mathbf{w}^{\mathsf T}B\mathbf{w}$ is a weighted sum of *chi-squared* variables, which is not normal. Treating it as normal with the right mean and variance is an *approximation* (moment matching). Here it is checked on one factor.

> **Worked example 9.11: how good is the Gaussian approximation?**
>
> One risk factor, 10-day volatility $\sigma = 0.03$, delta $\delta = 100$ (millions per unit of the factor), gamma $\Gamma = 200$. The change in value is $100\,\Delta M + 100\,\Delta M^2$, and the loss is its negative.
>
> Mean change: $\tfrac12(200)(0.03)^2 = 0.09$. Variance: $100^2(0.03)^2 + \tfrac12 (200)^2(0.03)^4 = 9 + 0.0162 = 9.0162$, standard deviation $3.0027$. The moment-matched 99 percent loss quantile is $-0.09 + 2.3263\times 3.0027 = 6.895$.
>
> An accurate calculation of the 99th percentile of the loss $-(100\,x + 100\,x^2)$, with $x\sim N(0,0.03^2)$, gives $6.492$ (it solves the quadratic inequality exactly and integrates the normal density). The approximation is about 6 percent too high for this long-gamma book. For a short-gamma book ($\Gamma = -200$) the approximation gives $7.075$ against an exact $7.466$, about 5 percent too low, so the error is not always on the safe side. With no gamma term at all the linear answer would be $2.3263 \times 100\times 0.03 = 6.979$.
>
> This is the author's illustration, not a calculation from the lecture, and its purpose is to show that the quadratic correction matters and is approximate.

### What SIMM does in practice

The lecture lists simplifications that turn this idea into an industry standard. $\Gamma$ is hard to compute, so it is taken proportional to (maturity) $\times$ (vega) $\times$ (volatility) in the model's notation; risk factors are grouped into buckets and risk classes (interest rate, FX, equity, credit, commodity); trades are separated into product classes with no netting benefit across them; correlations and weights are recalibrated annually; and extra terms address thresholds and concentration. The model is organised as a tree: model, product class, risk class, sensitivity type (delta, vega, curvature), and bucket. When regulators differ in scope the posted IM is the maximum SIMM across them.

For large (concentrated) positions the lecture mentions two fixes. One lengthens the Margin Period of Risk: $\Delta T = \Delta T_0\max(1,N/N_0)$, where $N$ is the position size and $N_0$ a threshold. Because VaR scales like $\sqrt{\Delta T}$, for $N > N_0$ the IM grows like $N\cdot\sqrt{N}=N^{3/2}$. The other multiplies the base margin by an add-on factor $W(\boldsymbol\delta)$, a monotonically increasing function such as a piecewise linear one.

## 9.9 Central clearing: netting through the middle

### The picture

Normally, derivatives are traded bilaterally: Bank A trades with Bank B, Bank B with Bank C, and each pair has its own netting set and its own margin. A **central clearing counterparty** (CCP) changes the topology. Through **novation**, each bilateral trade is replaced by two trades, one between the seller and the CCP and one between the CCP and the buyer. The CCP then nets each member's positions against one another, because to the CCP only a member's *total* position matters. The lecture's intuition is a one-line formula: the total counterparty risk is roughly the sum, over counterparties, of the size of the position held against each of them, $\sum_{\text{counterparties}}\|\text{position}\|$.

To make this precise in the simplest setting, take a single risk factor and let $e_{pq}$ be the position that party $p$ holds against party $q$, with $e_{qp} = -e_{pq}$ (what one side is long, the other is short). A party's net position is $n_p = \sum_q e_{pq}$, and $\sum_p n_p = 0$ because every position has two sides.

> **Worked example 9.12: four banks around a ring**
>
> Positions: $e_{AB} = 30$, $e_{BC} = 50$, $e_{CD} = 20$, $e_{DA} = 40$ (each in millions, one risk factor; every other pair has no trade).
>
> Bilateral: Bank A faces B with 30 and D with 40, a total of $70$ in absolute size; Bank B faces A (30) and C (50): 80; Bank C faces B (50) and D (20): 70; Bank D faces C (20) and A (40): 60. The four banks' exposures add to $280$.
>
> Net positions: $n_A = 30 - 40 = -10$, $n_B = -30 + 50 = 20$, $n_C = -50 + 20 = -30$, $n_D = -20 + 40 = 20$. They sum to zero, as they must.
>
> Cleared: after novation each bank faces only the CCP, with the absolute size of its net position: $10 + 20 + 30 + 20 = 80$. In this crude measure the cleared network carries $80/280 = 29\%$ of the bilateral exposure.

<!-- visual:f9-4 -->

In the figure, look at how each bank's two edges (left panel) collapse into one edge to the centre (right panel), and notice that the edge sizes on the right are exactly the net positions of the example.

Three honest qualifications. First, the measure used here, a sum of absolute sizes, ignores correlations between risk factors; Section 9.8 shows that real margin is a norm of a *vector* of exposures, and netting then only partly offsets. Second, netting works because positions in the same risk factor cancel; a CCP does not make a long position in one factor cancel a short position in an unrelated one. Third, the lecture also says that the CCP has "other advantages" than netting, and lists the preference for clearing as one of the "nice" features an optimiser can reward (Section 9.13), but it does not describe them, and neither do we. The CCP also concentrates risk in a single institution; that is a topic for a course on financial stability, not this one (beyond the course).

## 9.10 Convexity: why margin can be minimised

### The standard form

An optimisation problem in standard form is

$$
\text{minimise } f_0(x) \quad\text{subject to}\quad f_i(x)\le b_i,\ \ i=1,\dots,m,
$$

where $x\in\mathbb{R}^n$ collects the unknowns, $f_0$ is the objective, and each $f_i \le b_i$ is a constraint. The problem is **convex** if every $f_i$ is a convex function, which means that for all $x, y$ and every weight $a\in[0,1]$,

$$
f_i\big(a x + (1-a)y\big) \le a f_i(x) + (1-a) f_i(y).
$$

Geometrically, the graph of a convex function never rises above a chord drawn between two of its points. Linear equality constraints $g(x) = b$ with $g$ affine (such as the symmetry and flatness constraints of Section 9.11) are also allowed: an equality is the pair of inequalities $g(x)\le b$ and $-g(x)\le -b$, and an affine function and its negative are both convex. The lecture's remark is that solving convex problems is "much easier" than solving general nonlinear ones. Here is the precise reason, and it is short.

> **Theorem 9.3 (local is global)**
>
> If $f_0$ and the constraint functions are convex, every local minimiser of the problem is a global minimiser.

**Proof.** The feasible set is convex: if $x$ and $y$ satisfy $f_i\le b_i$, then so does every point $z_t = (1-t)x + t y$ on the segment between them, because $f_i(z_t) \le (1-t)f_i(x) + tf_i(y)\le b_i$. Let $x$ be a local minimiser and suppose some feasible $y$ had $f_0(y) < f_0(x)$. Then for every $t \in (0,1]$, $f_0(z_t) \le (1-t)f_0(x) + tf_0(y) < f_0(x)$. Taking $t$ as small as we like puts $z_t$ arbitrarily close to $x$ and strictly better than $x$, contradicting local optimality. $\blacksquare$

So a solver can walk downhill without fear of getting trapped in a false valley. For non-convex problems this fails, and finding the global best may require searching exponentially many candidates.

### Subadditivity and convexity are two faces of one property

The lecture says "convexity is equivalent to sub-additivity", writing the convexity inequality with two weights $\alpha,\beta$. As stated that needs a qualifier, which the margin and risk functions of this chapter happen to satisfy. A function $f$ is **positively homogeneous** if $f(ax) = af(x)$ for $a\ge 0$.

> **Theorem 9.4 (convex = subadditive, for homogeneous functions)**
>
> Let $f$ be positively homogeneous. Then $f$ is convex if and only if it is subadditive.

**Proof.** Suppose $f$ is convex. Then $f(x+y) = 2 f\big(\tfrac12 x+\tfrac12 y\big) \le 2\big(\tfrac12f(x) + \tfrac12f(y)\big) = f(x)+f(y)$: homogeneity gives the first equality, convexity the inequality. Conversely, suppose $f$ is subadditive. For $a\in[0,1]$, $f(ax+(1-a)y)\le f(ax) + f((1-a)y) = af(x)+(1-a)f(y)$, subadditivity first and homogeneity second. $\blacksquare$

Without homogeneity the two properties differ: $f(x)=x^2$ is convex but not subadditive ($f(1+1) = 4 > 2$), and $f(x)=\sqrt{|x|}$ is subadditive but not convex. This is why coherence matters here. Applied to the chapter:

- When the portfolio's loss is linear in the holdings, $L(x) = \sum_i x_iL_i$, the function $x\mapsto\mathrm{ES}_\beta(L(x))$ is homogeneous (Exercise 12) and subadditive (Theorem 9.2, since $L(x+x') = L(x)+L(x')$), hence convex in the portfolio, and Theorem 9.1 even gives an explicit piecewise linear form for scenario data. (If the loss is a non-linear function of the holdings, this argument does not apply.)
- The margin $\mathrm{IM}(\boldsymbol\delta) = k\|L^{\mathsf T}\boldsymbol\delta\|_2$ of Section 9.8 is homogeneous and subadditive, hence convex. Minimising a Euclidean norm subject to linear constraints is a *second-order cone program*, a class that modern solvers handle very well.
- The lecture says SIMM is "nearly convex" (the full model has features that break convexity slightly) and that the concentration add-ons are "potentially convex". The lecturer's practical advice: approximate the function you want by a genuinely convex one, rather than apply a general nonlinear solver, because the technology for convex problems is "very mature" and writing your own convex solver would be "crazy".
- VaR is homogeneous but, by Example 9.8, not subadditive: for the holdings $(x_A, x_B)\mapsto\mathrm{VaR}_{0.95}(x_AA+x_BB)$ the value at $(1,1)$ is $60$, more than the $0+0$ at $(1,0)$ and $(0,1)$. By Theorem 9.4 it is *not convex*. This is the exact sense in which "no such equivalent thing exists for VaR".

### Modelling languages and a toy integer program

A **modelling language** lets you write the problem almost as mathematics, and a **solver** performs the numerical steps. The lecture shows a short program in the Python interface of the commercial solver Gurobi and its log. The same structure in pseudo-code, for a toy problem of our own:

```
model = new Model
x = integer variable, lower bound 0
y = integer variable, lower bound 0
maximise  7 x + 9 y
constraint  x + y <= 6
constraint  2 x + 5 y <= 20
solve
```

> **Worked example 9.13: why integers are harder**
>
> Drop the integrality requirement first, an LP relaxation. The two constraints meet where $x + y = 6$ and $2x + 5y = 20$; substituting $x = 6-y$ gives $12 + 3y = 20$, so $y = 8/3$ and $x = 10/3$. The objective is $7(10/3) + 9(8/3) = 142/3 = 47.33$. Checking the other corners of the feasible region: $(0,4)$ gives $36$ and $(6,0)$ gives $42$, so the relaxed optimum is $47.33$.
>
> Now require integers. Naive rounding of $(3.33,2.67)$ to $(3,3)$ violates $2x+5y\le 20$ because $6+15 = 21$. Rounding down to $(3,2)$ is feasible but worth only $39$. The true integer optimum is $(4,2)$ with value $7(4)+9(2) = 46$, found by checking all feasible integer points. So rounding a continuous answer can be infeasible, or can lose value.
>
> In the lecture's own toy (maximise $5x_1 + 8x_2$ subject to $x_1+x_2\le 5$ and $3x_1+7x_2\le 25$ over integers) the same pattern appears: the relaxation gives $(2.5,2.5)$ with value $32.5$ and the integer optimum is $(3,2)$ with value $31$, the "best objective 31" in its Gurobi log. (The log's *root relaxation* line also reads 31; presumably this reflects the solver's preprocessing and cutting planes tightening the bound before the first report, but the slide does not say, so treat that as the author's reading.)

## 9.11 The multilateral margin minimisation problem

### The set-up

Now we put the network in. The lecture's picture has five participants A to E (think of banks), one CCP in the middle, bilateral trades between banks and cleared trades facing the CCP. The goal of *multilateral optimisation* is to find **hedge trades** between pairs of participants that reduce the total initial margin posted in the system, while leaving each bank's net risk essentially unchanged.

Notation, as in the lecture. $P$ is the set of parties, $H$ a set of candidate hedge trades (types of trade the optimiser may use), $M$ a set of market risk factors. $D_{p,q,m}$ is the risk (sensitivity) of party $p$ to risk factor $m$ in its trades with counterparty $q$, and $D^0_{p,q,m}$ is its starting value. The unknown is $x_{h,p,q}$, the size of hedge $h$ that $p$ buys from $q$; $D_{h,p,q,m}$ is the risk per unit of that hedge. The problem is

$$
\min_{x}\ \sum_{p\in P}\Bigg[\sum_{q\in P,\,q\ne p}\mathrm{SIMM}_{p,q}\big(D_{p,q}\big) + \sum_{\mathrm{ccp}}\mathrm{IM}_{p,\mathrm{ccp}}\big(D_{p,\cdot}\big)\Bigg]
$$

subject to the constraints

- new risk: $D_{p,q,m} = D^0_{p,q,m} + \sum_{h}x_{h,p,q}D_{h,p,q,m}$ for every factor $m$ and every pair $p,q$
- symmetry: $x_{h,p,q} = -x_{h,q,p}$
- cash-flow flatness: $\sum_{q} x_{h,p,q} = 0$ for every hedge $h$ and party $p$
- risk limits: $T^-_{p,q,m}\le\sum_h x_{h,p,q}D_{h,p,q,m}\le T^+_{p,q,m}$

The first constraint says that new risk equals old risk plus the risk of the hedges added. The objective is the whole system's margin: each party's bilateral SIMM against each counterparty, plus the cleared margin against each CCP. Both SIMM and the cleared IM are functions of the risk $D$ (VaR-like, as Section 9.8 shows). The lecturer explains why there are no trades "with the CCP": you cannot book a trade with the CCP directly, you can only book bilateral trades; a trade of a type mandated to be cleared, such as an interest-rate swap, is then cleared and so affects the cleared margin rather than the bilateral one.

Symmetry ties together the decisions of two different parties (the lecture's block-structure slide lists it among the global constraints), and the lecturer calls it "the most important constraint in the whole system". If a bank is told to buy 100 from a second bank while the second bank is told to sell 200, each bank sees only its own instruction, finds it reasonable, and the inconsistency is discovered only on execution. Symmetry rules it out by construction: whatever $p$ buys from $q$, $q$ sells to $p$, exactly. Flatness is a constraint on each party separately (a "party constraint" on the same slide). It says each party's hedges net to zero across all its counterparties: it sells in one place what it buys elsewhere, so nobody makes or loses money from the optimisation and it only shuffles risk around. The lecturer says it is not strictly needed but is a "safety valve", and that relaxing it makes the problem trickier. The last constraint is set by the parties: "don't change my risk too much".

### A triangle by hand

The lecturer's toy case has three parties and a single risk factor, with no risk limits. Here the objective, the sum of margins, is proportional to the sum of absolute positions: with one factor, Section 9.8's formula reduces to $\mathrm{IM} = z_{0.99}\sqrt{10}\,\sigma\,|\delta|$, a constant times $|\delta|$. So the margin to minimise is $k\sum|e_{pq}|$ over pairs, for a constant $k>0$ (counting both directions of each pair only doubles it).

A trade moved around the whole triangle keeps symmetry (what each party buys from one neighbour it sells to the other) and flatness (each party buys and sells the same amount) satisfied by construction. Say $t$ units move around the cycle $A\to B\to C\to A$. Every oriented position drops by $t$.

**Lemma 9.5 (the median minimises total absolute deviation).** For numbers $a_1,\dots,a_k$ the function $g(t) = \sum_i|a_i-t|$ is minimised when $t$ is a median of the $a_i$.

*Proof.* $g$ is piecewise linear with a kink at each $a_i$. Away from the kinks its slope is $\#\{a_i<t\}-\#\{a_i>t\}$, since each term $|a_i-t|$ has slope $+1$ when $t>a_i$ and $-1$ when $t<a_i$. The slope is negative while more points lie to the right of $t$ than to the left, and positive in the opposite case. It therefore changes from negative to positive exactly where the numbers of points on each side balance, which is a median. $\blacksquare$

> **Worked example 9.14: the median trade**
>
> Three banks A, B, C have a single risk factor and oriented positions $e_{AB} = 3$, $e_{BC} = 12$, $e_{CA} = 7$ (so $e_{CB} = -12$ and so on). Total absolute position: $3+12+7 = 22$. Net positions: $n_A = 3-7 = -4$, $n_B = -3+12 = 9$, $n_C = -12+7 = -5$.
>
> Moving $t$ around the cycle changes the total to $g(t) = |3-t| + |12-t| + |7-t|$.
>
> | $t$ | 0 | 3 | 7 | 12 |
> |---|---|---|---|---|
> | $g(t)$ | 22 | 13 | 9 | 14 |
>
> The median of $3,12,7$ is $7$ and gives $g=9$, a reduction from 22 to 9 (59 percent). The new positions are $e_{AB} = -4$, $e_{BC} = 5$, $e_{CA} = 0$: bank C and bank A no longer trade at all, and the net positions are unchanged ($n_A = -4 - 0 = -4$, $n_B = 4+5 = 9$, $n_C = -5+0 = -5$).

<!-- visual:i9-2 -->

Drag the slider in the interactive and watch the total absolute position bottom out at the median. Notice also that the optimum zeroes one of the three positions: that is a general feature of piecewise linear minimisation, which finds corners.

### A general lower bound

The triangle suggests a general fact for one risk factor and no other constraints.

> **Theorem 9.6 (no network can do better than its net positions)**
>
> For antisymmetric positions $e_{pq}=-e_{qp}$ with net positions $n_p = \sum_q e_{pq}$, the total $\sum_{\text{pairs}}|e_{pq}|$ is at least $\sum_{p:\,n_p>0}n_p$. Equality holds exactly when no party is both long and short, that is, when for each party all its nonzero positions have the same sign.

**Proof.** For each party $|n_p| = |\sum_q e_{pq}|\le\sum_q|e_{pq}|$ by the triangle inequality, with equality exactly when the $e_{pq}$ over $q$ have a common sign. Sum over $p$: $\sum_p|n_p|\le\sum_p\sum_q|e_{pq}| = 2\sum_{\text{pairs}}|e_{pq}|$, because each pair appears twice. Since $\sum_pn_p=0$, the positive nets and the negative nets have equal totals, so $\sum_p|n_p| = 2\sum_{n_p>0}n_p$. Dividing by 2 gives the bound. $\blacksquare$

This bound is attained: let each party with positive net sell its surplus to parties with negative net, matching them one by one until everyone is flat. Each match removes at least one party from the list, so at most $|P|-1$ trades are needed. The lecture shows exactly this picture on a five-party, one-factor, unconstrained example: after optimisation "parties have either short or long positions, never both".

> **Worked example 9.15: five banks, one factor**
>
> Oriented positions on all ten pairs (A and E have no trade): $e_{AB}=6,\ e_{AC}=-3,\ e_{AD}=9,\ e_{AE}=0,\ e_{BC}=-2,\ e_{BD}=4,\ e_{BE}=-8,\ e_{CD}=5,\ e_{CE}=1,\ e_{DE}=-7$. Total absolute position: $6+3+9+0+2+4+8+5+1+7 = 45$.
>
> Net positions: $n_A = 6-3+9+0 = 12$; $n_B = -6-2+4-8 = -12$; $n_C = 3+2+5+1 = 11$; $n_D = -9-4-5-7 = -25$; $n_E = 0+8-1+7 = 14$. They sum to zero. The positive nets add to $12+11+14 = 37$.
>
> By Theorem 9.6 the best possible total is $37$, a saving of $8$ out of $45$, or $17.8\%$. A routing that achieves it: A sells 12 to B; C sells 11 to D; E sells 14 to D. Three trades, total $37$, and every bank is either only long or only short.

When there are several correlated risk factors, the total becomes a sum of norms rather than absolute values, and the optimum involves partial offsets; when risk limits $T^\pm$ bind, as in practice, moving the median trade breaks them and "you end up not solving the problem". The lecturer's summary: think in triangles, but "in reality, we just use a big numerical solver". Any network can be decomposed into triangles, and you can improve each by moving its median, but edges are shared between triangles, so the greedy triangle-by-triangle approach is only a way of thinking.

## 9.12 Solving it at scale: structure and conditioning

### Size

The lecture describes two real applications.

- **FX delta margin**: 25 parties, 30 currencies, cleared and uncleared non-deliverable forwards (NDFs) with one maturity; about 18,000 variables and 40,000 constraints. The constraints are pairwise pointwise risk limits (linear inequalities), a limit on the pairwise IM increase (convex), notional efficiency (convex), symmetry and flatness (linear equalities) and lot sizes (integer). The objective is one convex function, SIMM plus cleared IM.
- **Interest-rate margin**: 15 parties, 3 currencies (USD, EUR, GBP), swaptions and cleared swaps, multiple expiries and maturities, 5,000 variables and 10,000 constraints. A swap expiring in 12 years is exposed to several factors (the lecture's example: the 10-year and 20-year swap rates), so the risk of a trade is a vector.

NDFs are chosen as hedges because each has exposure to exactly one risk factor, such as the dollar-euro rate, and this makes the structure simple.

### Cost of a Newton step

Interior-point methods, which solve problems of this kind, spend most of their time on a **Newton step**: solve a linear system involving the matrix of second derivatives $\nabla^2 f$ of the objective. For $n$ unknowns, inverting a dense $n\times n$ matrix costs on the order of $n^3$ operations. With $n\approx 40{,}000$,

$$
n^3 = (4\times10^4)^3 = 6.4\times10^{13},
$$

which the lecture rounds to the order of $10^{13}$ floating-point operations (its slide's figure); at $10^{12}$ operations per second, that is already a minute for every single step. The lecturer says "we can do far better", for three reasons: the matrix is positive semidefinite, so a Cholesky factorisation applies (about $n^3/3$ operations for a dense matrix, half the $2n^3/3$ of the general LU factorisation used for an arbitrary matrix); it is very sparse, with far fewer than 0.1 percent of the entries nonzero; and it has structure. Of the 40,000 constraints, about 36,000 are risk constraints, each involving only the trades between one pair of parties, and each NDF trade is exposed to a single risk factor, so that part of the matrix is block diagonal; only a few constraints (symmetry, party-wide flatness) couple many trades together, giving a so-called Dantzig–Wolfe structure.

The solver log on the lecture's slide for the continuous problem reads 114,127 rows, 104,378 columns and 618,202 nonzeros, with 661 quadratic constraints (the norm-type margin constraints). The fraction of nonzeros is $618{,}202/(114{,}127\times104{,}378) = 5.2\times 10^{-5}$, about 0.005 percent, and after presolve the model shrinks to 53,358 rows; the barrier method then finishes in 58 iterations and 11.21 seconds. The lecturer's emphasis is that difficulty depends on the problem's structure and sparsity, "not really" on its size.

### Nearly parallel risk

The lecture warns about trades whose risks are almost proportional. Suppose two identical trades have exposure $3E$ and $E$ to two risk factors; after scaling everything by $3E$ the exposures become nearly equal. The linear system that results can be badly conditioned: a tiny change in the data causes a huge change in the answer.

> **Worked example 9.16: a small system with a huge sensitivity**
>
> Consider $\begin{bmatrix}1&1\\0.3333&0.333\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}1\\ b\end{bmatrix}$. Substituting $x = 1-y$ into the second row: $0.3333(1-y)+0.333y = 0.3333 - 0.0003y = b$, so $y = (0.3333-b)/0.0003$ and $x=1-y$.
>
> | right-hand side $b$ | $y$ | $x$ |
> |---|---|---|
> | 0.333 | 1 | 0 |
> | 0.3333 | 0 | 1 |
> | 0.3 | 111 | $-110$ |
>
> The answer jumps between $(0,1)$ and $(1,0)$ when $b$ changes in the fourth decimal, and for $b=0.3$ it is $(-110,111)$, which would be infeasible if trades had to be non-negative. The cause: dividing by $0.0003$ multiplies every error by about $3{,}333$. The matrix's condition number (the ratio of its largest to smallest singular value, Section 2.14) is about $7{,}407$. In the limit where the second row is exactly proportional to the first, the matrix is singular, and the system has either no solution or infinitely many ($y_1=1-x_1$ in the lecture's first example). A practical remedy is to rescale the problem, or to remove nearly redundant constraints, so that the solver works with well-conditioned data.

### Integer constraints

Banks cannot trade arbitrary amounts: notionals are round numbers of millions, so lot sizes force the problem into a **mixed-integer program** (MIP), much harder than the continuous problem. The tempting shortcut, solving the continuous problem and rounding, can break the very constraints we built.

> **Worked example 9.17: rounding destroys flatness**
>
> A party sells 13 of some risk to one counterparty and buys 6 from one and 7 from another, so its trades are $(13,-6,-7)$ and its position is flat: $13-6-7 = 0$. Rounding each to the nearest 5 gives $(15,-5,-5)$, whose sum is $5\ne 0$. The party is no longer flat, and the symmetric counterparts will not match either.
>
> The lecture makes the same point with different numbers (rounding 8 to 10 and two 4s to 0). The conclusion is that rounding cannot be a post-processing step: the integrality has to sit *inside* the optimisation, which is what turns it into a MIP.

The slide on the FX delta problem with rounding shows the cost. The model has 49,083 rows and 38,685 columns, of which 9,750 are integer; after presolve it shrinks to 6,068 rows and 5,935 columns with 3,571 integer ones. The solver explores 5,211 branch-and-bound nodes in 57.36 seconds, and reports a best objective of 8,262.03 against a root relaxation of 3,348.61. For a minimisation, the relaxation value is a lower bound on any integer solution, so on the author's reading of the log the integer-feasible solution is much costlier than the continuous relaxation, though the slide does not explain the units or give the continuous optimum for the same instance. The lecturer's advice: remove as many variables and constraints as possible first, before handing the problem to the integer solver.

## 9.13 Making the answer nice and fair

The lecture's last section lists what a good solution must be.

- **Feasible**: it satisfies every constraint.
- **Optimal**: it finds a good margin saving.
- **Nice**: it uses round numbers, a small number of trades (the lecture calls this notional efficiency), and trade packages, and it may prefer centrally cleared over bilateral trades.
- **Fair**: it shares the saving sensibly among the participants.

Round numbers come from the practical story above: the lecturer describes non-deliverable forwards where the optimiser's notionals produced an exchange rate with 15 decimals, while the banks' trading systems accepted only six or eight, and rounding the rate changed the other currency's notional. The fix was to insist on round notionals, which makes the problem integer. Wanting few trades is also an integer-flavoured constraint (count the nonzero $x$'s). The lecturer notes that each of these niceness wishes turns "a continuous problem into a mixed integer problem, which is hard to solve".

### Fairness

What does fairness mean in an optimisation problem? The lecture's example is a four-party system, symmetric between A and D, with three different ways to reach the same total saving. The table lists the margin saving each party receives in each scenario; the "single party best" column is the best saving that party could receive if everyone else were ignored.

| Party | Scenario 1 | Scenario 2 | Scenario 3 | Single party best |
|---|---|---|---|---|
| A | 4 | 0 | 2 | 4 |
| B | 4 | 4 | 4 | 4 |
| C | 4 | 4 | 4 | 4 |
| D | 0 | 4 | 2 | 4 |
| total | 12 | 12 | 12 | |

Scenario 1 ignores D, scenario 2 ignores A, scenario 3 splits the benefit of A and D. All have the same total of 12, so a pure margin-minimiser is indifferent between them. Intuitively scenario 3 is fairest, but even that is open to dispute: why do B and C get their full 4 while A and D get 2? The lecturer concedes that fairness "is not a well-defined" concept and calls it "the single most interesting problem" in this field.

The lecture's proposal is a **two-step algorithm**. Step one: for each party in turn, optimise as if it alone mattered, to find the best saving that party can get subject to all the constraints (here, 4 each); equivalently, the smallest margin $\mathrm{IM}_p^{\mathrm{best}}$ that party could end up posting. Step two: pick the solution that minimises the sum of squared shortfalls from those bests,

$$
\min\ \sum_{p}\big(\mathrm{IM}_p-\mathrm{IM}_p^{\mathrm{best}}\big)^2 .
$$

The lecturer does not say whether the total saving is held at its optimum during step two. In this chapter we assume it is (step two then only chooses among solutions that are equally good in total, as the three scenarios of the table are). Without that constraint, least squares could trade some total saving for a more even split.

> **Worked example 9.18: scoring the three scenarios**
>
> Shortfall from the best saving, squared, summed over parties. Scenario 1: $0^2+0^2+0^2+4^2 = 16$. Scenario 2: $4^2+0+0+0 = 16$. Scenario 3: $2^2+0+0+2^2 = 8$. So the rule picks scenario 3, as intuition suggests.
>
> If only A and D can vary and their total saving must be 4, write A's saving as $s$ and D's as $4-s$. The score is $(4-s)^2 + (4-(4-s))^2 = (4-s)^2 + s^2$. Its derivative $-2(4-s)+2s = 4s-8$ vanishes at $s=2$ and the second derivative is $4>0$, so the unique minimum is the equal split $s=2$: $4+4=8$.

The step-two objective keeps the problem convex. In the convex margin model of Section 9.8, each $\mathrm{IM}_p$ is a convex function of the hedge sizes (a sum of norms of affine functions of them), and $\mathrm{IM}_p - \mathrm{IM}_p^{\mathrm{best}} \ge 0$ at every feasible point, because no feasible solution beats party $p$'s own best. Squaring is convex and increasing on $[0,\infty)$, and such a function of a nonnegative convex function is convex. (The objective is not a quadratic in the hedge sizes, since each $\mathrm{IM}_p$ is built from norms.) Holding the total at its optimum is also a convex constraint: $\sum_p\mathrm{IM}_p \le$ the optimal total. But the choice of squared shortfall is only one definition of fairness. The next example shows how different definitions can disagree (beyond the course).

> **Worked example 9.19: two fairness rules, two answers**
>
> Suppose A's best possible saving is 6 and D's is 4, but only a total of 8 can be shared. Equal shortfall (what least squares picks): $6-s_A = 4-s_D$ and $s_A + s_D = 8$ gives $s_A = 5$ and $s_D = 3$, each short by 1. Equal *proportion* of the best: $s_A = 6k$, $s_D = 4k$, $10k = 8$ gives $k = 0.8$, $s_A = 4.8$ and $s_D = 3.2$, short by $1.2$ and $0.8$ respectively. Both are defensible; they are different answers.

## 9.14 Network effects

The lecture ends with two pictures of observed savings (not reproduced in the text extraction used here, so we describe them from the lecturer's commentary). The first shows the margin savings found by optimisation on real data. The second, the "network effect", plots savings against the number of participants. The lecturer says the total saving rises as more parties join, as one would expect, and also that the saving as a fraction of the initial margin rises, so efficiency improves with network size. The lecturer cautions against reading too much into whether the growth is linear, but concludes that big networks are beneficial to everybody in them.

Here is a simple model, an addition of this chapter (beyond the course), that explains why the fraction should rise. Use the one-factor margin proxy of Section 9.11 (margin proportional to total absolute position), and suppose each of the $N$ parties' pairwise positions $e_{pq}$ ($p<q$) is an independent normal variable with mean zero and standard deviation $s$. Then:

- Each pairwise position has $\mathbb{E}|e_{pq}| = s\sqrt{2/\pi}$, and there are $N(N-1)/2$ pairs. The expected initial total is $\tfrac12N(N-1)\,s\sqrt{2/\pi}$.
- Party $p$'s net $n_p$ is a sum of $N-1$ independent normals, so $n_p\sim N(0,(N-1)s^2)$ and $\mathbb{E}|n_p| = s\sqrt{N-1}\sqrt{2/\pi}$. By Theorem 9.6 the optimised total is $\tfrac12\sum_p|n_p|$, with expectation $\tfrac12N\,s\sqrt{N-1}\sqrt{2/\pi}$.

Dividing, the ratio of the expected optimised total to the expected initial total is (strictly, this is a ratio of two expectations, not the expected value of each network's own saving ratio)

$$
\frac{\tfrac12N s\sqrt{N-1}\sqrt{2/\pi}}{\tfrac12N(N-1)s\sqrt{2/\pi}} = \frac{1}{\sqrt{N-1}}, \qquad\text{so the fractional saving is}\quad 1-\frac{1}{\sqrt{N-1}}.
$$

For $N=5$ the saving is $50\%$; for $N=10$, $66.7\%$; for $N=20$, $77.1\%$; for $N=25$, $79.6\%$; and to reach $90\%$ one needs $N-1=100$, i.e. $N=101$. The saving fraction rises with $N$ but with diminishing returns. The intuition: with more counterparties, each party's positions in different directions cancel more, but each party's net position grows only like $\sqrt{N}$ while its gross grows like $N$.

<!-- visual:f9-5 -->

The curve in the figure shows the fractional saving against the network size. The model is a deliberately idealised one: real positions are concentrated in a few counterparties, correlated, subject to risk limits, and the lecture's real data are not generated by independent normal positions, so use the formula for the *direction* of the effect and not for forecasting a bank's savings.

## 9.15 Exercises

1. **(Concept)** Bank A is owed a net 40 (millions) by Bank C and holds variation margin of 40. C defaults; during the Margin Period of Risk the replacement value of the trade rises to 47. (a) What is A's loss if it holds initial margin of 5? (b) If it holds initial margin of 8? (c) Why can variation margin alone not cover this loss?
2. **(Computation)** Ten equally likely losses (millions): $0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 7, 12$. Find VaR and ES at $\beta = 0.7$, $\beta = 0.75$ and $\beta = 0.9$. For $\beta = 0.75$ the tail contains two and a half scenarios.
3. **(Computation)** A loss is normal with mean $0.5$ and standard deviation $3$. Compute VaR and ES at $\beta = 0.975$ and $\beta = 0.99$, and the ratio ES/VaR in each case.
4. **(Proof)** Derive $\mathbb{E}[Z\mid Z\ge z_\beta] = \varphi(z_\beta)/(1-\beta)$ for a standard normal $Z$, and use it to compute $\mathrm{ES}_{0.9}$ of a standard normal loss.
5. **(Computation)** Portfolio A loses 40 with probability 2 percent and nothing otherwise; B is an independent copy. Take $\beta = 0.97$. Compute $\mathrm{VaR}$ and $\mathrm{ES}$ of A, B and A+B, and check which measure is subadditive.
6. **(Application)** A desk's one-day 99 percent ES is 2.5 (millions). Daily P&L changes have lag-$k$ correlation $0.2^k$. Compute the ten-day ES using the correlation formula of Section 9.4, and compare it with the square-root-of-time rule.
7. **(Application)** A 99 percent one-day VaR model is backtested on $n=500$ days and exceeded on 10 days. What is the expected number of exceedances, and what is the probability of 10 or more if the model is correct?
8. **(Computation)** A book has sensitivities $\boldsymbol\delta = (40,25)$ (millions), daily volatilities of $1\%$ and $2\%$, and correlation $\rho$. Using $\mathrm{IM} = 2.3263\sqrt{10}\sqrt{\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta}$, find the IM for $\rho = -0.2$ and for $\rho = 0$, and the extreme values for $\rho = 1$ and $\rho = -1$. Compare with the IM computed leg by leg and added.
9. **(Proof)** Prove that $\mathrm{IM}(\boldsymbol\delta) = k\sqrt{\boldsymbol\delta^{\mathsf T}C\boldsymbol\delta}$ ($C$ positive semidefinite, $k>0$) is subadditive and positively homogeneous, and deduce that it is convex. Check subadditivity numerically for $\boldsymbol\delta_1 = (40,0)$ and $\boldsymbol\delta_2 = (0,25)$ with the data of Exercise 8 and $\rho = -0.2$.
10. **(Computation)** For the losses of Exercise 2 and $\beta = 0.7$, evaluate $F(\alpha) = \alpha + \frac{1}{N(1-\beta)}\sum_i[l_i-\alpha]_+$ at $\alpha = 2, 4, 5, 7$. Where is the minimum, and what do its location and value tell you?
11. **(Application)** Two assets have losses $l^{(1)} = (-1,0,2,6)$ and $l^{(2)} = (3,1,-2,0)$ in four equally likely scenarios. Hold fraction $x\in[0,1]$ in asset 1. With $\beta=0.5$ (ES is the mean of the two worst scenarios): (a) find $x$ minimising ES and the minimum value; (b) compute VaR at $x=0$, $x=\tfrac12$ and $x=1$ and use the values to show that VaR is not convex in $x$.
12. **(Proof)** Using $F_\beta(L,\alpha)=\alpha+\frac{1}{1-\beta}\mathbb{E}[(L-\alpha)_+]$ and Theorem 9.1, prove that $\mathrm{ES}_\beta(aL)=a\,\mathrm{ES}_\beta(L)$ for $a>0$ and $\mathrm{ES}_\beta(L+c)=\mathrm{ES}_\beta(L)+c$ for a constant $c$.
13. **(Computation)** One risk factor, 10-day volatility $\sigma=0.04$, delta $\delta = 50$, gamma $\Gamma = 300$. Compute the mean and variance of the change in value under the delta-gamma expansion, and the moment-matched 99 percent IM (loss quantile).
14. **(Application)** Positions in one risk factor: $e_{AB}=15$, $e_{BC}=25$, $e_{CD}=10$, $e_{DA}=30$, $e_{AC}=5$. (a) Each party's total bilateral exposure (sum of absolute positions against its counterparties) and the total. (b) The net positions and the total exposure to a CCP after novation. (c) The smallest possible total absolute position reachable by hedge trades.
15. **(Computation)** Three banks have oriented positions $e_{AB}=4$, $e_{BC}=11$, $e_{CA}=6$ in one factor. Compute the total absolute position when a trade of size $t$ is moved around the cycle, for $t=0,4,6,11$. Which $t$ is optimal, and what is the result?
16. **(Computation)** Maximise $9x+10y$ subject to $2x+3y\le13$, $4x+y\le14$, with $x,y\ge0$. (a) Solve the continuous relaxation. (b) Round the relaxed solution to the nearest integers and check feasibility and value. (c) Find the integer optimum by enumeration.
17. **(Concept)** Solve $\begin{bmatrix}1&1\\0.5&0.499\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}1\\b\end{bmatrix}$ for $b=0.5,\ 0.4995,\ 0.499$. By what factor is a change in $b$ amplified in $y$? Which $b$ gives $x=-9$?
18. **(Application)** Three parties have best possible savings $(5,5,2)$ but only a total of 9 can be shared. Find the allocation minimising the sum of squared shortfalls, and compare it with the allocation that gives each party the same fraction of its best saving.
19. **(Application)** Using the model of Section 9.14, compute the fractional saving $1-(\text{expected optimised total})/(\text{expected initial total})$ for $N=2$, $N=15$, and find the smallest $N$ giving at least 95 percent.
20. **(Concept)** True or false, with a reason or counterexample: (a) $\mathrm{ES}_\beta\ge\mathrm{VaR}_\beta$ for every loss distribution. (b) Merging two portfolios can raise their VaR. (c) Every convex function is subadditive. (d) Rounding an optimal continuous hedge solution to lot sizes keeps every party flat. (e) $\mathrm{ES}_\beta(L+c) = \mathrm{ES}_\beta(L)+c$ for a deterministic $c$.

### Solutions

> **Solution 9.1**
>
> (a) The VM of 40 covers the value at default. The trade is now worth 47 to A, so A's exposure not covered by VM is $47-40 = 7$. With IM of 5 the uncovered loss is $7-5 = 2$. (b) With IM of 8 the loss of 7 is fully covered, and the remaining 1 is returned. The loss is 0. (c) VM is posted up to the default date, when the counterparty stops posting. The 7 arises *after* that, as the market moves while the position is being replaced; only a buffer collected in advance (IM) can absorb it.

> **Solution 9.2**
>
> $N=10$. For $\beta=0.7$: the tail is $0.3\times10=3$ scenarios, the worst three are $5, 7, 12$ and $\mathrm{VaR}$ is the 7th smallest loss, $4$ (since $\psi(4)=0.7$). $\mathrm{ES}=(5+7+12)/3 = 8$.
>
> For $\beta=0.9$: the tail is one scenario; $\mathrm{VaR}=7$ (the 9th smallest, $\psi(7)=0.9$) and $\mathrm{ES}=12$.
>
> For $\beta=0.75$: $\psi(4) = 0.7<0.75\le\psi(5)=0.8$, so $\mathrm{VaR}=5$. The tail has probability $0.25$: scenarios $12$ and $7$ (probability $0.2$) and half of the $0.1$ scenario at $5$ ($0.05$). $\mathrm{ES} = (12\times0.1+7\times0.1+5\times0.05)/0.25 = 2.15/0.25 = 8.6$. Check with $F(5)=5+\frac{1}{10\times0.25}[(7-5)+(12-5)] = 5+9/2.5 = 8.6$. ✓

> **Solution 9.3**
>
> $z_{0.975}=1.9600$, ES factor $2.3378$; $z_{0.99}=2.3263$, factor $2.6652$.
>
> $\beta=0.975$: $\mathrm{VaR}=0.5+3(1.9600)=6.380$; $\mathrm{ES}=0.5+3(2.3378)=7.513$; ratio $1.178$.
>
> $\beta=0.99$: $\mathrm{VaR}=0.5+3(2.3263)=7.479$; $\mathrm{ES}=0.5+3(2.6652)=8.496$; ratio $1.136$.
>
> Both ratios exceed 1 as they must, and the ratio shrinks as $\beta$ grows because the tail average moves closer to the threshold.

> **Solution 9.4**
>
> $\mathbb{E}[Z\mid Z\ge z_\beta] = \frac{1}{P(Z\ge z_\beta)}\int_{z_\beta}^\infty z\varphi(z)\,dz$ and $P(Z\ge z_\beta)=1-\beta$. Since $\varphi'(z)=-z\varphi(z)$, $\int_{z_\beta}^\infty z\varphi(z)\,dz=[-\varphi(z)]_{z_\beta}^\infty=\varphi(z_\beta)$, because $\varphi(z)\to0$ as $z\to\infty$. Hence $\mathbb{E}[Z\mid Z\ge z_\beta]=\varphi(z_\beta)/(1-\beta)$.
>
> For $\beta=0.9$: $z=1.28155$, $\varphi(1.28155)=0.17550$, so $\mathrm{ES}_{0.9}=0.17550/0.1=1.7550$, which exceeds $\mathrm{VaR}_{0.9}=1.2816$.

> **Solution 9.5**
>
> A: $\psi(0)=0.98\ge0.97$, so $\mathrm{VaR}_{0.97}(A)=0$. The tail has probability $0.03$: the $0.02$ atom at 40 and $0.01$ of the atom at 0. $\mathrm{ES}(A)=0.02\times40/0.03=26.667$. Same for B.
>
> A+B: losses $80,40,0$ with probabilities $0.0004$, $2(0.02)(0.98)=0.0392$, $0.9604$. $\psi(0)=0.9604<0.97$, so $\mathrm{VaR}(A+B)=40>0+0$: VaR is not subadditive. For ES the tail $0.03$ consists of $0.0004$ at 80 and $0.0296$ at 40: $\mathrm{ES}(A+B)=(0.0004\times80+0.0296\times40)/0.03=1.216/0.03=40.533\le53.333=\mathrm{ES}(A)+\mathrm{ES}(B)$. ES is subadditive here.

> **Solution 9.6**
>
> Ratio $=\sqrt{10+2\sum_{k=1}^{9}(10-k)\,0.2^k}$. The sum is $9(0.2)+8(0.04)+7(0.008)+6(0.0016)+5(0.00032)+4(0.000064)+3(0.0000128)+2(0.00000256)+1(0.000000512)=2.1875$ to four decimals, so the bracket is $10+2(2.1875)=14.375$ and the ratio is $3.7914$. Ten-day ES $=2.5\times3.7914=9.479$. The square-root rule gives $2.5\sqrt{10}=7.906$, which understates by $1-7.906/9.479=16.6\%$.

> **Solution 9.7**
>
> Expected: $np=5$. $P(X\ge10)=\sum_{k=10}^{500}\binom{500}{k}0.01^k0.99^{500-k}\approx0.0311$. Seeing ten or more exceptions would happen in about 3.1 percent of 500-day windows if the model were correct. That is mild evidence against the model, but enough to fail the lecturer's 5 percent rule of thumb (Example 9.5).

> **Solution 9.8**
>
> Dollar standard deviations of the legs: $40\times0.01=0.4$ and $25\times0.02=0.5$. The variance is $0.16+0.25+2\rho(0.4)(0.5)=0.41+0.4\rho$. The multiplier is $2.3263\sqrt{10}=7.3566$.
>
> $\rho=-0.2$: variance $0.33$, standard deviation $0.5745$, $\mathrm{IM}=7.3566\times0.5745=4.226$.
>
> $\rho=0$: variance $0.41$, $\mathrm{IM}=7.3566\times0.6403=4.710$.
>
> $\rho=1$: variance $0.81$, standard deviation $0.9$, $\mathrm{IM}=6.621$, which equals the leg-by-leg total $7.3566(0.4+0.5)=6.621$. $\rho=-1$: variance $0.01$, $\mathrm{IM}=0.736$.
>
> So the leg-by-leg sum (6.621) is the worst case, reached only at perfect correlation; every $\rho<1$ gives a netting benefit, which is $6.621-4.226=2.395$ (36 percent) at $\rho=-0.2$.

> **Solution 9.9**
>
> Write $C=LL^{\mathsf T}$. Then $\mathrm{IM}(\boldsymbol\delta)=k\|L^{\mathsf T}\boldsymbol\delta\|_2$. Homogeneity: $\|L^{\mathsf T}(a\boldsymbol\delta)\|=a\|L^{\mathsf T}\boldsymbol\delta\|$ for $a\ge0$. Subadditivity: $L^{\mathsf T}(\boldsymbol\delta_1+\boldsymbol\delta_2)=L^{\mathsf T}\boldsymbol\delta_1+L^{\mathsf T}\boldsymbol\delta_2$ and the Euclidean norm satisfies the triangle inequality. By Theorem 9.4, a positively homogeneous subadditive function is convex.
>
> Numerically ($\rho=-0.2$, $k=7.3566$): $\mathrm{IM}(\boldsymbol\delta_1)=7.3566\times0.4=2.943$, $\mathrm{IM}(\boldsymbol\delta_2)=7.3566\times0.5=3.678$, sum $6.621$; and $\mathrm{IM}(\boldsymbol\delta_1+\boldsymbol\delta_2)=4.226\le6.621$. ✓

> **Solution 9.10**
>
> $N(1-\beta)=3$. $\alpha=2$: losses above 2 are $2.5,3,4,5,7,12$, excesses sum $0.5+1+2+3+5+10=21.5$, $F=2+21.5/3=9.167$. $\alpha=4$: above 4 are $5,7,12$, excesses $1+3+8=12$, $F=4+4=8$. $\alpha=5$: above are $7,12$, excesses $2+7=9$, $F=5+3=8$. $\alpha=7$: above is $12$, excess $5$, $F=7+5/3=8.667$.
>
> The minimum value is $8$, attained on the whole interval $[4,5]$ (slope $1-3/3=0$ there). The value 8 equals $\mathrm{ES}_{0.7}$ from Exercise 2, and the left end of the interval, $4$, equals $\mathrm{VaR}_{0.7}$. ✓

> **Solution 9.11**
>
> The scenario losses are $3-4x$, $1-x$, $-2+4x$, $6x$.
>
> (a) For $0\le x\le\frac17$ the two largest are $3-4x$ and $1-x$ (check at $x=0$: $3,1$), so $\mathrm{ES}=(4-5x)/2$, decreasing. At $x=\frac17$ the scenario $6x$ overtakes $1-x$ (they are equal: $6/7$). For $\frac17\le x\le\frac3{10}$ the two largest are $3-4x$ and $6x$, so $\mathrm{ES}=(3+2x)/2$, increasing. For $\frac3{10}\le x\le\frac58$ the two largest are still $6x$ and $3-4x$, giving the same formula; beyond $x=\frac58$ they are $6x$ and $4x-2$, giving $5x-1$. Both pieces increase, so ES keeps rising. The minimum is at $x=\frac17$ with $\mathrm{ES}=(3+\frac27)/2=\frac{23}{14}=1.643$. Check: at $x=\frac17$ the losses are $\frac{17}7,\frac67,-\frac{10}7,\frac67$, top two mean $\frac{17+6}{14}=\frac{23}{14}$ ✓.
>
> (b) $\mathrm{VaR}_{0.5}$ is the second smallest of the four losses (since $\psi\ge0.5$ first happens at the second). At $x=0$: losses $(3,1,-2,0)$, sorted $-2,0,1,3$, so VaR $=0$. At $x=1$: $(-1,0,2,6)$, VaR $=0$. At $x=\frac12$: $(1,\frac12,0,3)$, sorted $0,\frac12,1,3$, VaR $=\frac12$. A convex function would have $\mathrm{VaR}(\frac12)\le\frac12\mathrm{VaR}(0)+\frac12\mathrm{VaR}(1)=0$, but it is $\frac12$. So VaR is not convex in $x$. ES at the same points is $2$, $2$ and $4$ for $x=0,\frac12,1$: $\mathrm{ES}(\frac12)=2\le\frac12(2)+\frac12(4)=3$ ✓. (For $x=\frac12$ the top two losses are $3$ and $1$, mean $2$; for $x=1$ they are $6$ and $2$, mean $4$.)

> **Solution 9.12**
>
> For $a>0$: $F_\beta(aL,a\alpha)=a\alpha+\frac1{1-\beta}\mathbb{E}[(aL-a\alpha)_+]=a\alpha+\frac a{1-\beta}\mathbb{E}[(L-\alpha)_+]=aF_\beta(L,\alpha)$, because $[at]_+=a[t]_+$ for $a>0$. As $\alpha$ ranges over $\mathbb{R}$ so does $a\alpha$, so $\min_{\alpha'}F_\beta(aL,\alpha')=a\min_\alpha F_\beta(L,\alpha)$, i.e. $\mathrm{ES}_\beta(aL)=a\,\mathrm{ES}_\beta(L)$.
>
> For the shift: $F_\beta(L+c,\alpha+c)=\alpha+c+\frac1{1-\beta}\mathbb{E}[(L+c-\alpha-c)_+]=F_\beta(L,\alpha)+c$, and $\alpha+c$ ranges over all of $\mathbb{R}$, so the minimum shifts by $c$: $\mathrm{ES}_\beta(L+c)=\mathrm{ES}_\beta(L)+c$.

> **Solution 9.13**
>
> Mean: $\frac12\Gamma\sigma^2=\frac12(300)(0.0016)=0.24$. Variance: $\delta^2\sigma^2+\frac12\Gamma^2\sigma^4=2500(0.0016)+\frac12(90000)(0.00000256)=4+0.1152=4.1152$; standard deviation $2.0286$. The change in value has mean $+0.24$ (a long-gamma book gains on average from volatility), so the loss has mean $-0.24$ and the moment-matched 99 percent loss quantile is $-0.24+2.3263\times2.0286=4.479$. For comparison the pure delta answer is $2.3263\times50\times0.04=4.653$.

> **Solution 9.14**
>
> (a) A faces B (15), C (5), D (30): 50. B faces A (15), C (25): 40. C faces B (25), D (10), A (5): 40. D faces C (10), A (30): 40. Total $170$.
>
> (b) $n_A=15+5-30=-10$; $n_B=-15+25=10$; $n_C=-25-5+10=-20$; $n_D=-10+30=20$ (sum zero). After novation each faces the CCP with its absolute net: $10+10+20+20=60$, which is $60/170=35\%$ of the bilateral figure.
>
> (c) By Theorem 9.6 the minimum total absolute position (counting each pair once) is the sum of positive nets, $10+20=30$, against the initial $15+25+10+30+5=85$. For example B and D could be the only long parties, trading with A and C: A (−10) with B, and C (−20) with D (a total of $10+20=30$).

> **Solution 9.15**
>
> $g(t)=|4-t|+|11-t|+|6-t|$: $g(0)=21$; $g(4)=0+7+2=9$; $g(6)=2+5+0=7$; $g(11)=7+0+5=12$. The median of $4,11,6$ is $6$, so $t=6$ is optimal with total $7$. New positions: $e_{AB}=-2$, $e_{BC}=5$, $e_{CA}=0$. Net positions are unchanged: $-2$, $7$, $-5$ and the sum of positive nets is $7$, as Theorem 9.6 requires.

> **Solution 9.16**
>
> (a) The corner where both constraints bind: from $2x+3y=13$ and $4x+y=14$, $y=14-4x$, so $2x+42-12x=13$, $x=2.9$, $y=2.4$. Value $9(2.9)+10(2.4)=26.1+24=50.1$. (The other corners, $(0,4.33)$ and $(3.5,0)$, give $43.3$ and $31.5$.)
>
> (b) Rounding $(2.9,2.4)$ gives $(3,2)$: $6+6=12\le13$ and $12+2=14\le14$, feasible, value $27+20=47$.
>
> (c) Enumerating integer points, $(2,3)$ is feasible ($4+9=13$, $8+3=11$) with value $18+30=48$, and no feasible integer point does better; for example $(3,3)$ violates the first constraint ($15>13$), $(4,1)$ gives 46 and $(1,3)$ gives 39. So rounding the relaxed answer gave a feasible but not optimal point: $47<48<50.1$.

> **Solution 9.17**
>
> From the first row $x=1-y$; the second row gives $0.5(1-y)+0.499y=0.5-0.001y=b$, so $y=(0.5-b)/0.001$.
>
> $b=0.5$: $y=0$, $x=1$. $b=0.4995$: $y=0.5$, $x=0.5$. $b=0.499$: $y=1$, $x=0$.
>
> A change of $0.0005$ in $b$ moves $y$ by $0.5$: amplification $1/0.001=1000$. For $x=-9$ we need $y=10$, so $b=0.5-0.01=0.49$. (Check: $0.5(-9)+0.499(10)=-4.5+4.99=0.49$.) The condition number of the matrix is about $2{,}499$.

> **Solution 9.18**
>
> Minimise $\sum_i(b_i-s_i)^2$ subject to $\sum s_i=9$ with $b=(5,5,2)$. The total shortfall is $12-9=3$. With one Lagrange multiplier, $2(b_i-s_i)=\lambda$ for all $i$, so every shortfall is the same, $3/3=1$, giving $s=(4,4,1)$ and score $1+1+1=3$. (All savings are non-negative, so no sign constraint binds.)
>
> Equal proportion: $s_i=kb_i$, $12k=9$, $k=0.75$, $s=(3.75,3.75,1.5)$, with squared shortfalls $1.25^2+1.25^2+0.5^2=3.375>3$, as it must be since least squares is the minimiser of that score. The two rules give different allocations: the proportional rule gives the small party 1.5 where least squares gives 1.

> **Solution 9.19**
>
> The fractional saving is $1-1/\sqrt{N-1}$. $N=2$: $1-1/1=0$ (with two parties there is a single pair and nothing to net). $N=15$: $1-1/\sqrt{14}=0.7327$. For $95\%$: $1/\sqrt{N-1}\le0.05$ so $\sqrt{N-1}\ge20$, $N-1\ge400$, $N\ge401$.

> **Solution 9.20**
>
> (a) True: ES averages values that are all at least VaR (Section 9.3). (b) True: Example 9.8 and Exercise 5, where VaR rises from $0+0$ to 40 or 60. (c) False: $f(x)=x^2$ is convex but $f(1+1)=4>f(1)+f(1)=2$. (Theorem 9.4 needs positive homogeneity.) (d) False: Example 9.17: $(13,-6,-7)\to(15,-5,-5)$ sums to 5. (e) True: Exercise 12.

## 9.16 Summary

Counterparty risk is the risk that the other side of a derivative defaults while you are owed money. It is reduced by netting, hedging, collateral, and clearing. Collateral comes in two kinds: variation margin covers the current value of a position, and initial margin covers the potential change in value over the Margin Period of Risk after a default.

Initial margin is a risk measure. Value at Risk is a quantile of the loss; Expected Shortfall is the average loss in the tail beyond it. Both have simple formulas for a normal loss, but only ES is coherent: VaR can fail subadditivity (Example 9.8), and then by Theorem 9.4 it cannot be convex. ES is the minimum of an explicit convex function (Theorem 9.1), which makes it a linear program for scenario data and implies subadditivity (Theorem 9.2). The bilateral standard model SIMM is a VaR-like norm of the position vector, hence convex in the positions.

Because margin is convex in the positions, the margin of a whole network can be minimised by choosing hedge trades subject to symmetry, flatness and risk-limit constraints, using mature convex solvers. In the simplest case of one risk factor the answer has a clean form: the best possible total absolute position equals the sum of the positive net positions (Theorem 9.6). In practice the difficulties are numerical (size, sparsity, nearly parallel risks), integer (lot sizes, trade counts), and about fairness, which the lecturer calls the most interesting open problem.

What to remember:

- IM is VaR over the Margin Period of Risk; SIMM approximates a 10-day, 99 percent VaR.
- ES is coherent; VaR is not subadditive in general.
- $\mathrm{ES}_\beta=\min_\alpha\big[\alpha+\frac{1}{1-\beta}\mathbb{E}(L-\alpha)_+\big]$, with the minimiser at the VaR.
- For homogeneous functions, convex is the same as subadditive; local minima of convex problems are global.
- One-factor network margin cannot go below the sum of positive net positions; the median trade minimises a triangle.
- Rounding after optimising breaks flatness; integrality must be inside the optimisation.
- Fairness has no single definition; least squares from each party's best saving is one choice.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Lecture 10: Counterparty Risk Optimization (slides by James Shepherd, Quantile Technologies, 8 October 2024): https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/
- Video transcript of the same lecture (James Shepherd), with the lecturer's spoken explanations of margin, the optimisation problem, niceness and fairness, and the audience question on SIMM recalibration.
- Exercises 1 to 20 are original; Exercises 8, 10, 11 and 16 to 18 follow the types of calculation shown in the lecture (IM formula, Rockafellar–Uryasev function, integer programs, fairness) with new numbers. No problem set was used.
- The lecture's reading list (supplementary, cited by the lecture; not used beyond its titles): Artzner, Delbaen, Eber and Heath, Coherent Measures of Risk, Mathematical Finance 9(3); Rockafellar and Uryasev, Optimization of Conditional Value-at-Risk; Boyd and Vandenberghe, Convex Optimization (2004); Gregory, The XVA Challenge; Hull, Risk Management and Financial Institutions; the Basel III framework for initial margin on non-centrally-cleared derivatives; ISDA SIMM 2.6; Seven Proofs of the Subadditivity of Expected Shortfall; Subadditivity Re-Examined: the Case for Value-at-Risk.
- Beyond the course (cited, not used in the lecture): R. T. Rockafellar and S. Uryasev, Conditional value-at-risk for general loss distributions, Journal of Banking and Finance 26 (2002), quoted without proof for the case of loss distributions with atoms (Section 9.5).
- Beyond the course (author-created): the autocorrelation formula behind the horizon table (Section 9.4), the numerical check of the delta-gamma approximation (Example 9.11), the proofs of Theorems 9.2 to 9.4 and 9.6, the comparison of fairness rules (Example 9.19), and the random-network saving formula $1-1/\sqrt{N-1}$ (Section 9.14).
