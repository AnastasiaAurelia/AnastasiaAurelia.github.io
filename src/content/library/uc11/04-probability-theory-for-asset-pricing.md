## 4.1 What is an uncertain payoff worth on average?

A share of stock trades today at \$100. You are offered a contract that, one year from now, pays you the amount by which the share price then exceeds \$110, or nothing if it does not. This is a *call option* with strike price \$110. What is it worth?

Chapter 3 answered questions like this in a world with two possible futures, an "up" state and a "down" state. Real share prices do not jump to one of two values. Next year's price could be \$83.17, \$104.56, \$161.02 or any other positive number, and some ranges are much more likely than others. To say anything precise about the option we need a mathematical object that describes *all* the possible prices together with how likely each range is, and a way to compute averages of functions of that price, such as the option payoff $\max(0, X - 110)$.

That object is a **random variable**, and the averaging operation is **expectation**. The material follows Lecture 4 of MIT 18.642, Kempthorne's notes "Probability Theory" and "Probability Theory for Asset Pricing", whose lecturer presents it as a review that the rest of the course leans on constantly. The route is direct. We describe outcomes, summarise them by moments, meet the normal and lognormal models and the change-of-variables theorem that links them, and use them to compute the expected payoff of a call option exactly. Moment-generating functions then give us the two great limit theorems, which explain why averages are predictable and why the normal distribution is everywhere. The chapter ends with an application in which a curious identity called Stein's lemma turns a utility-maximising investor into equilibrium prices and the capital asset pricing model.

By Section 4.6 we will be able to answer the opening question for a lognormal share price: under the model used there, the expected payoff of that option is about \$3.53. (An *expected* payoff is not yet a *price*: Chapter 18 explains which probabilities and which discounting turn one into the other.)

## 4.2 Random variables: discrete, continuous and mixed

### Three kinds of uncertainty

A **random variable** is a numerical quantity whose value is not known in advance but is governed by probabilities. We write random variables with capital letters, $X$, $Y$, and particular values they might take with lower-case letters, $x$, $y$. The statement "$X = x$" means "the random quantity turned out to equal the number $x$".

The lecture notes open with a list of financial random variables sorted into three kinds.

- **Discrete** random variables take values in a countable set (a finite list, or a list like $0, 1, 2, \ldots$). Examples from the course: whether a counterparty defaults (1 = default, 0 = no default); the decision of the Federal Open Market Committee (FOMC) on the Fed funds rate; an indicator of a "black swan" event within the next three months; the side ("buy" or "sell") of the next market order for Apple stock; and the number of shares in that order.
- **Continuous** random variables can take any value in an interval. Examples: the value of an asset (stock, currency, future, bond), and the waiting time until the next market order.
- **Mixed** random variables are partly discrete and partly continuous. The course's example is the value of a stock six months from now when the company may go bankrupt (value exactly 0) or be taken private (value exactly the net buyout price), and otherwise trades at some price in a continuous range.

The lecturer remarks that share size used to be a clean example of a discrete variable but that fractional-share trading has blurred it. That is a useful reminder: "discrete" and "continuous" are features of a *model*, chosen because they make the mathematics fit the situation, not facts handed down by nature.

### Probability mass functions and densities

The **sample space** of $X$, written $\mathcal{X}$, is the set of all values $X$ can take.

For a discrete $X$, the **probability mass function** (pmf) gives the probability of each value:

$$
f_X(x) = P(X = x) \quad \text{for each } x \in \mathcal{X}, \qquad \sum_{x \in \mathcal{X}} f_X(x) = 1 .
$$

The second equation says that $X$ certainly takes *some* value in its sample space.

For a continuous $X$ with values in the real line $\mathbb{R} = (-\infty, +\infty)$, the probability of any single exact value is zero, so a pmf is useless. Instead we use a **probability density function** (pdf) $f_X(x)$, a nonnegative function such that the probability of a short interval is approximately the density times the length:

$$
P\big(X \in [x, x + dx]\big) \approx f_X(x)\,dx, \qquad \int_{-\infty}^{+\infty} f_X(x)\,dx = 1 .
$$

The approximation becomes exact in the limit $dx \to 0$, and for a finite interval the probability is the area under the density: $P(a \le X \le b) = \int_a^b f_X(x)\,dx$.

An analogy helps. Think of probability as one kilogram of sand spread along the number line. For a discrete variable the sand sits in little heaps at a few points, and the pmf tells you the weight of each heap. For a continuous variable the sand is spread out smoothly, and the density tells you how thickly it lies at each point: kilograms per unit length, not kilograms. That is why a density can exceed 1 (sand can be piled thickly over a short stretch) while a probability never can. The analogy breaks down in one respect: real sand is made of grains, so there is always a smallest heap. A continuous distribution has no grains at all; every single point carries exactly zero probability.

An **event** is a set $A$ of possible values, and its probability is

$$
P(A) = P(X \in A) = \sum_{x \in A} f_X(x) \ \ (\text{discrete}), \qquad P(A) = \int_{A} f_X(x)\,dx \ \ (\text{continuous}).
$$

### The cumulative distribution function

One function works for every kind of random variable, discrete, continuous or mixed: the **cumulative distribution function** (CDF)

$$
F_X(x) = P(X \le x), \qquad x \in \mathbb{R} .
$$

For a discrete $X$ it is a running total of the pmf, $F_X(x) = \sum_{x' \le x} f_X(x')$; for a continuous $X$ it is a running integral of the density,

$$
F_X(x) = \int_{-\infty}^{x} f_X(u)\,du .
$$

In Lecture 4 the lecturer lists the properties that matter: $F_X$ takes values between 0 and 1, it never decreases as $x$ increases, and the distribution is uniquely specified by its CDF. Two more facts complete the picture: $F_X(x) \to 0$ as $x \to -\infty$ and $F_X(x) \to 1$ as $x \to +\infty$, and $F_X$ is continuous from the right. A jump in $F_X$ at a point $x_0$ means a heap of probability sits exactly at $x_0$; the height of the jump is $P(X = x_0)$.

For a continuous variable the fundamental theorem of calculus links the two descriptions: wherever $f_X$ is continuous,

$$
\frac{d}{dx} F_X(x) = f_X(x),
$$

so the density is the slope of the CDF. As the lecturer puts it, the cumulative integral has derivative equal to the integrand evaluated at the upper limit. We will use this identity repeatedly, most importantly to prove the change-of-variables theorem in Section 4.5.

Interval probabilities follow from the CDF by subtraction: $P(a < X \le b) = F_X(b) - F_X(a)$, because the event $\{X \le b\}$ splits into the two non-overlapping pieces $\{X \le a\}$ and $\{a < X \le b\}$.

### Mixed random variables

Mixed variables are where the CDF earns its keep, because neither a pmf nor a density alone describes them.

> **Worked example 4.1: a stock that may go bankrupt or be bought out**
>
> Model the value $V$ (in dollars) of a share one year from now as follows. With probability 0.04 the company goes bankrupt and $V = 0$. With probability 0.06 it is taken private at a buyout price of \$80, so $V = 80$. Otherwise (probability 0.90) the share trades at a price spread uniformly over the interval from \$50 to \$150. A uniform spread of probability 0.90 over an interval of length 100 means a density of $0.90/100 = 0.009$ per dollar on $[50, 150]$.
>
> *The CDF.* For $v < 0$, $F_V(v) = 0$. At $v = 0$ it jumps by 0.04 and stays at 0.04 until $v = 50$. Between 50 and 80 it rises with slope 0.009: $F_V(v) = 0.04 + 0.009(v - 50)$. Just below 80, $F_V(79.99) = 0.04 + 0.009 \times 29.99 = 0.30991$. At 80 it jumps by 0.06, so $F_V(80) = 0.04 + 0.009 \times 30 + 0.06 = 0.37$. It then rises with slope 0.009 again until $F_V(150) = 0.37 + 0.009 \times 70 = 1$.
>
> *A tail probability.* $P(V > 100) = 0.009 \times (150 - 100) = 0.45$; neither heap lies above 100.
>
> *The mean* (defined formally in Section 4.3): add the contribution of each heap and the integral over the continuous part. $E[V] = 0 \times 0.04 + 80 \times 0.06 + \int_{50}^{150} v \times 0.009\,dv = 4.8 + 0.009 \times \tfrac{150^2 - 50^2}{2} = 4.8 + 0.009 \times 10000 = 94.8$.
>
> *The spread.* $E[V^2] = 80^2 \times 0.06 + \int_{50}^{150} v^2 \times 0.009\,dv = 384 + 0.003\,(150^3 - 50^3) = 384 + 9750 = 10134$. So $\mathrm{Var}(V) = 10134 - 94.8^2 = 10134 - 8987.04 = 1146.96$ and the standard deviation is $\sqrt{1146.96} \approx 33.87$ dollars.
>
> Sanity check: the total probability is $0.04 + 0.06 + 0.009 \times 100 = 1$.

The figure of this CDF would show a staircase-and-ramp: flat at 0, a step at 0, flat, a ramp from 50, a step at 80, a ramp up to 1 at 150. Any time you meet a payoff that can be "exactly zero with positive probability", such as a defaulted bond with nothing recovered, or an option that expires worthless, you are looking at a mixed random variable.

## 4.3 Expectation, moments and the shape of a distribution

### Expectation and moments

The **expectation** (also called the **mean** or **first moment**) of $X$ is its probability-weighted average value:

$$
\mu = E[X] = \begin{cases} \displaystyle\int_{-\infty}^{\infty} x\,f_X(x)\,dx, & X \text{ continuous},\\[2ex] \displaystyle\sum_{x \in \mathcal{X}} x\,f_X(x), & X \text{ discrete}. \end{cases}
$$

The letter $\mu$ (Greek "mu") is the standard name for a mean. For a mixed variable, as in Worked example 4.1, we add the sum over the heaps and the integral over the continuous part. The expectation exists when the sum or integral of $|x|$ times the weights is finite; Section 4.7 meets a distribution where it is not.

More generally, for any function $g$, the expectation of the random variable $g(X)$ is

$$
E[g(X)] = \int_{-\infty}^{\infty} g(x)\,f_X(x)\,dx \quad \text{or} \quad \sum_{x} g(x)\,f_X(x).
$$

This is sometimes called the "law of the unconscious statistician", because you can compute the average of $g(X)$ without first working out the distribution of $g(X)$. It is exactly what an option pricer does: weight each possible payoff $g(x)$ by the probability of the price $x$ that produces it.

Expectation is **linear**: $E[a + bX] = a + bE[X]$ for constants $a$, $b$, and $E[X + Y] = E[X] + E[Y]$ for any two random variables with finite means. Both follow from linearity of sums and integrals. Note what linearity does *not* say: $E[g(X)] \neq g(E[X])$ in general. For a call option, the expected payoff $E[\max(0, X - K)]$ is usually much larger than the payoff at the expected price, $\max(0, E[X] - K)$, which may be zero.

The **$k$-th moment** of $X$ is $m_k = E[X^k]$, for $k = 1, 2, \ldots$; so $m_1 = \mu$.

### Variance and standard deviation

The **variance** measures how far $X$ typically falls from its mean:

$$
\mathrm{Var}(X) = E\big[(X - E[X])^2\big] = E[X^2] - (E[X])^2 = m_2 - m_1^2 .
$$

The second form, which the lecturer describes as "the average squared minus the square of the average", follows by expanding the square and using linearity: $E[(X - \mu)^2] = E[X^2 - 2\mu X + \mu^2] = E[X^2] - 2\mu E[X] + \mu^2 = E[X^2] - 2\mu^2 + \mu^2 = E[X^2] - \mu^2$. Here $\mu$ is a constant, which is why it can be pulled out of the expectation.

The **standard deviation** is $\sigma = \sqrt{\mathrm{Var}(X)} = \sqrt{m_2 - m_1^2}$ ("sigma"). The lecture notes flag with an exclamation mark that $\sigma$ has the *same units* as $X$: if $X$ is in dollars, the variance is in squared dollars, which nobody can picture, but $\sigma$ is in dollars. In finance the standard deviation of a return is called its **volatility**.

### Skewness and kurtosis

Mean and standard deviation locate a distribution and measure its spread. Two further numbers describe its *shape*. Both are computed on the **standardized** variable

$$
Z = \frac{X - \mu}{\sigma},
$$

which has $E[Z] = (E[X] - \mu)/\sigma = 0$ and $\mathrm{Var}(Z) = \mathrm{Var}(X)/\sigma^2 = 1$ (the variance rule for $a + bX$ is proved below). Because $Z$ is a ratio of two quantities in the same units, it has no units, and neither do the shape measures.

The **skewness** is

$$
\gamma = E\Big[\Big(\frac{X - \mu}{\sigma}\Big)^3\Big] = \frac{E[(X - \mu)^3]}{\sigma^3}.
$$

Cubing keeps signs: large positive deviations contribute large positive amounts and large negative deviations large negative amounts. So $\gamma = 0$ for a distribution symmetric about $\mu$; $\gamma > 0$ typically indicates a long right tail (rare but large positive deviations outweigh the negative ones); $\gamma < 0$ a long left tail. (The sign of $\gamma$ is a guide, not a guarantee: it can occasionally disagree with the visual impression of the tail.)

The **kurtosis** is

$$
\kappa = E\Big[\Big(\frac{X - \mu}{\sigma}\Big)^4\Big] = \frac{E[(X - \mu)^4]}{\sigma^4}.
$$

Fourth powers magnify large deviations enormously, so $\kappa$ measures how much of the variance comes from rare, extreme outcomes: the heaviness of the tails. For every normal distribution $\kappa = 3$ (Exercise 13 proves it), so the notes define: $\kappa > 3$ means **fat-tailed relative to the Gaussian**, and such a variable is called **leptokurtic**. Daily stock returns are typically leptokurtic, which is one reason the course later studies volatility models (Chapter 15).

> **Worked example 4.2: the shape of an FOMC decision**
>
> Model the change $X$ in the Fed funds target rate at the next FOMC meeting, in basis points (1 bp = 0.01%), as a cut of 25 bp with probability 0.2, no change with probability 0.5, and a hike of 25 bp with probability 0.3.
>
> *Mean:* $\mu = (-25)(0.2) + 0(0.5) + 25(0.3) = -5 + 7.5 = 2.5$ bp.
>
> *Deviations from the mean:* $-27.5$, $-2.5$, $22.5$.
>
> *Variance:* $0.2(756.25) + 0.5(6.25) + 0.3(506.25) = 151.25 + 3.125 + 151.875 = 306.25$, so $\sigma = 17.5$ bp. Check with the other formula: $E[X^2] = 625(0.2) + 625(0.3) = 312.5$, and $312.5 - 2.5^2 = 306.25$.
>
> *Third central moment:* $0.2(-27.5)^3 + 0.5(-2.5)^3 + 0.3(22.5)^3 = -4159.375 - 7.8125 + 3417.1875 = -750$. Skewness $\gamma = -750/17.5^3 = -750/5359.375 \approx -0.140$.
>
> *Fourth central moment:* $0.2(571914.0625) + 0.5(39.0625) + 0.3(256289.0625) = 114382.8125 + 19.53125 + 76886.71875 = 191289.0625$. Kurtosis $\kappa = 191289.0625/306.25^2 = 191289.0625/93789.0625 \approx 2.040$.
>
> Interpretation: the mean is slightly positive because a hike is more likely than a cut, yet the skewness is negative, because the cut, though less likely, lies further from the mean (27.5 bp below it, against 22.5 bp above for the hike). The kurtosis is well below 3: with only three outcomes, none far out, this distribution has *thinner* tails than a normal.

### Linear transformations and standardization

Changing units (dollars to cents, returns to percentage returns) or shifting by a constant is a **linear transformation** $Y = a + bX$ with constants $a$ and $b$. The lecture notes record:

$$
E[Y] = a + b\,E[X] = a + b\mu, \qquad \mathrm{Var}(Y) = b^2\,\mathrm{Var}(X) = b^2\sigma^2 .
$$

The mean rule is linearity. For the variance, $Y - E[Y] = (a + bX) - (a + b\mu) = b(X - \mu)$, so $\mathrm{Var}(Y) = E[b^2(X - \mu)^2] = b^2\sigma^2$. The shift $a$ disappears, as it should: moving every outcome by the same amount does not change how spread out they are. The standard deviation of $Y$ is $|b|\sigma$.

The notes leave two exercises: what happens to the skewness and the kurtosis? Since $(Y - E[Y])/\mathrm{sd}(Y) = b(X - \mu)/(|b|\sigma) = \pm Z$, with the sign of $b$, the standardized variable of $Y$ is the standardized variable of $X$, possibly with its sign flipped. Cubing keeps the sign flip and fourth powers remove it, so the skewness of $Y$ is $\gamma$ if $b > 0$ and $-\gamma$ if $b < 0$, and the kurtosis of $Y$ is $\kappa$ whatever the sign of $b$ (Exercise 4 asks for the details). The lecturer summarises this in Lecture 4 by saying linear transformations do not change skewness; strictly that holds for $b > 0$, while a negative $b$ mirrors the distribution and reverses the sign. Shape measures are therefore invariant under change of units, which is exactly why they are useful for comparing assets.

## 4.4 The normal distribution

### Density and parameters

The **normal** (or **Gaussian**) random variable $X \sim N(\mu, \sigma^2)$ (read "$X$ is distributed normal with mean $\mu$ and variance $\sigma^2$") has density

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac12\left(\frac{x - \mu}{\sigma}\right)^2}, \qquad -\infty < x < +\infty,
$$

with parameters $-\infty < \mu < +\infty$ and $\sigma^2 > 0$. The **standard normal** is the case $\mu = 0$, $\sigma = 1$; its density is written $\varphi(z) = e^{-z^2/2}/\sqrt{2\pi}$ ("phi") and its CDF $\Phi(z) = \int_{-\infty}^{z}\varphi(u)\,du$ (capital phi). There is no formula for $\Phi$ in terms of elementary functions; it is tabulated, and every statistics package computes it (`pnorm` in R).

Three facts justify the names of the parameters.

*The density integrates to 1.* Substituting $z = (x - \mu)/\sigma$ (so $dx = \sigma\,dz$) reduces this to $\int \varphi(z)\,dz = 1$. Write $I = \int_{-\infty}^{\infty} e^{-z^2/2}\,dz$. Then $I^2 = \int\!\!\int e^{-(z^2 + w^2)/2}\,dz\,dw$ over the whole plane. In polar coordinates $z^2 + w^2 = r^2$ and $dz\,dw = r\,dr\,d\theta$, so $I^2 = \int_0^{2\pi}\!\int_0^{\infty} e^{-r^2/2}\,r\,dr\,d\theta = 2\pi \times [-e^{-r^2/2}]_0^{\infty} = 2\pi$. Hence $I = \sqrt{2\pi}$, which is where the constant comes from.

*The mean is $\mu$.* For the standard normal, $z\varphi(z)$ is an odd function (it changes sign when $z$ does) whose integral converges, so $E[Z] = 0$. Then $X = \mu + \sigma Z$ has $E[X] = \mu$.

*The variance is $\sigma^2$.* Note that $\varphi'(z) = -z\varphi(z)$. So $E[Z^2] = \int z \cdot z\varphi(z)\,dz = \int z\,(-\varphi'(z))\,dz$. Integrating by parts, $= [-z\varphi(z)]_{-\infty}^{\infty} + \int \varphi(z)\,dz = 0 + 1 = 1$, because $z\varphi(z) \to 0$ at both ends. So $\mathrm{Var}(Z) = 1$ and $\mathrm{Var}(X) = \sigma^2\,\mathrm{Var}(Z) = \sigma^2$.

The lecture notes list the shape properties of the bell curve: it is symmetric about $\mu$, $f(\mu + x') = f(\mu - x')$ for every $x'$, so the skewness is 0; it has its maximum at $x = \mu$; and its **inflection points** (where $f''$ changes sign and the curve switches from bending down to bending up) are at $\mu - \sigma$ and $\mu + \sigma$. The lecturer offers this as a drawing tip: the peak is at the mean, and the distance from the peak to the points where the curvature changes is exactly $\sigma$. Exercise 6 proves both facts by differentiating.

### Standard normal probabilities

Every normal probability reduces to a standard normal one. If $X \sim N(\mu, \sigma^2)$ then $Z = (X - \mu)/\sigma \sim N(0, 1)$ (Section 4.5 proves this in one line with the change-of-variables theorem), so

$$
P(X \le x) = P\Big(Z \le \frac{x - \mu}{\sigma}\Big) = \Phi\Big(\frac{x - \mu}{\sigma}\Big).
$$

The number $(x - \mu)/\sigma$ is called the **z-score** of $x$: how many standard deviations it lies above the mean. The course's slides show three famous areas, which every reader of financial reports should know by heart:

$$
P(-1 < Z < 1) = 0.6827, \qquad P(-2 < Z < 2) = 0.9545, \qquad P(-3 < Z < 3) = 0.9973 .
$$

<!-- visual:f4-1 -->

The figure shows the standard normal density with the three bands shaded in nested colours. Notice how quickly the tails thin out: going from two to three standard deviations adds only 4.3 percentage points of probability, and beyond three standard deviations lies just 0.27% in total, about one observation in 370. That rapid thinning is the tail behaviour that the number "kurtosis 3" summarises, and it is the property that real return data most often violate.

> **Worked example 4.3: how often is a 3% down day?**
>
> Suppose a stock's daily log return (Section 4.5 explains the word "log") is modelled as $R \sim N(0.0004, 0.015^2)$: a mean of 0.04% per day and a daily volatility of 1.5%.
>
> *Probability of a loss worse than 3%.* The z-score of $-0.03$ is $(-0.03 - 0.0004)/0.015 = -0.0304/0.015 \approx -2.0267$. So $P(R < -0.03) = \Phi(-2.0267) \approx 0.0213$, about one trading day in 47, or five or six days a year.
>
> *Probability of a gain above 2%.* $z = (0.02 - 0.0004)/0.015 = 1.3067$, so $P(R > 0.02) = 1 - \Phi(1.3067) \approx 0.0957$.
>
> *Probability of a down day.* $P(R < 0) = \Phi(-0.0004/0.015) = \Phi(-0.0267) \approx 0.4894$. A tiny positive drift barely moves the odds from a coin flip.
>
> *The 1% quantile.* The value $r$ with $P(R \le r) = 0.01$ solves $\Phi((r - \mu)/\sigma) = 0.01$, so $(r - \mu)/\sigma = \Phi^{-1}(0.01) \approx -2.3263$ and $r = 0.0004 - 2.3263 \times 0.015 \approx -0.0345$. In risk-management language, the one-day 99% value at risk of a \$1 million position is about \$34,500 (Chapter 9 studies value at risk, which is exactly this kind of quantile).
>
> Sanity check: the band $\mu \pm \sigma = [-0.0146, 0.0154]$ should contain 68.27% of days; by the formula $\Phi(1) - \Phi(-1) = 0.6827$.

### Why the normal is not enough for prices

In Lecture 4 the lecturer points out the problem with using a normal distribution for a *price*: a normal variable is unbounded, so it gives positive probability to arbitrarily large negative values, and a share price can never be negative. For a price of \$100 with a one-year standard deviation of \$30, a normal model says $P(\text{price} < 0) = \Phi(-100/30) = \Phi(-3.33) \approx 0.0004$, small but absurd, and for a highly volatile asset or a long horizon the absurd probability is no longer small.

The fix the course adopts is to model the *logarithm* of the price as normal. The exponential of a normal variable is always positive, and its distribution, the lognormal, is the subject of the next section. To get from the density of the normal to the density of the lognormal we need a general tool for transforming random variables.

## 4.5 Change of variables and the lognormal distribution

### Transforming a random variable

Finance is full of random variables that are functions of other random variables: a price is the exponential of a log price, an option payoff is a function of the price, a portfolio value is a weighted sum of asset values. If we know the distribution of $X$ and set $Y = g(X)$, what is the distribution of $Y$?

The course's slide sets up the cleanest case. Let $X$ be a continuous real-valued random variable, and let $g$ be a continuous, differentiable, **monotone increasing** function (if $x_1 < x_2$ then $g(x_1) < g(x_2)$). Define $Y = g(X)$. Because $g$ is increasing it can be undone: let $h$ be its inverse function, so that $X = h(Y)$, also continuous, with derivative $h'(y) = \frac{d}{dy}h(y)$. The course's running example is $y = g(x) = e^x$, with inverse $h(y) = \ln y$.

> **Theorem 4.1 (change of variables)**
>
> Let $Y = g(X)$ with $g$ continuous, differentiable and strictly increasing, and let $h = g^{-1}$. If $F_X$ is the CDF of $X$, then for every $y$ in the range of $g$, $F_Y(y) = F_X\big(h(y)\big)$. (This part uses only that $g$ is strictly increasing.)
>
> If $X$ has a density $f_X$ that is continuous at $h(y)$ and $h$ is differentiable at $y$, then $Y$ has density $f_Y(y) = f_X\big(h(y)\big)\,h'(y)$ at $y$.

**Proof.** Because $g$ is strictly increasing, $g(x) \le y$ happens exactly when $x \le h(y)$: apply the increasing function $h$ to both sides of $g(x) \le y$ to get $x \le h(y)$, and apply $g$ to both sides of $x \le h(y)$ to get back. So the events $\{g(X) \le y\}$ and $\{X \le h(y)\}$ are the same event, and

$$
F_Y(y) = P(Y \le y) = P\big(g(X) \le y\big) = P\big(X \le h(y)\big) = F_X\big(h(y)\big).
$$

For the density, differentiate both sides with respect to $y$. On the left we get $f_Y(y)$. On the right the chain rule gives $F_X'(h(y))\,h'(y) = f_X(h(y))\,h'(y)$, using $F_X' = f_X$ from Section 4.2. ∎

The lecturer calls the CDF identity "a simple logical statement that everyone here would agree is valid"; all the content is in the observation that an increasing function preserves the order of numbers. The factor $h'(y)$ in the density has a clear meaning. Densities are probability *per unit length*. If $g$ stretches a short interval of $x$-values of length $dx$ into an interval of $y$-values of length $dy = g'(x)\,dx$, the same probability is spread over a longer stretch, so the density must shrink by the factor $dx/dy = h'(y)$. Probability is conserved; only its concentration changes.

Two remarks on the hypotheses. First, if $g$ is strictly *decreasing*, the inequality flips: $\{g(X) \le y\} = \{X \ge h(y)\}$, so $F_Y(y) = 1 - F_X(h(y))$ and $f_Y(y) = -f_X(h(y))\,h'(y) = f_X(h(y))\,|h'(y)|$, which is positive because $h' < 0$. Exercise 7 uses this. Second, if $g$ is not monotone, several $x$-values map to the same $y$ and the theorem does not apply as stated; you must go back to the CDF and add up the pieces. Section 4.8 does exactly that for $Y = Z^2$.

> **Corollary (linear transformations of a normal)**
>
> If $X \sim N(\mu, \sigma^2)$ and $b > 0$, then $Y = a + bX \sim N(a + b\mu, b^2\sigma^2)$. In particular $Z = (X - \mu)/\sigma \sim N(0, 1)$ and $X = \mu + \sigma Z$.

**Proof.** Here $g(x) = a + bx$, $h(y) = (y - a)/b$ and $h'(y) = 1/b$. Theorem 4.1 gives

$$
f_Y(y) = \frac{1}{b}\cdot\frac{1}{\sigma\sqrt{2\pi}}\exp\Big(-\frac12\Big(\frac{(y - a)/b - \mu}{\sigma}\Big)^2\Big) = \frac{1}{b\sigma\sqrt{2\pi}}\exp\Big(-\frac12\Big(\frac{y - (a + b\mu)}{b\sigma}\Big)^2\Big),
$$

which is the $N(a + b\mu, b^2\sigma^2)$ density. For $Z$ take $a = -\mu/\sigma$ and $b = 1/\sigma$. ∎ (For $b < 0$ the decreasing version gives the same conclusion, because the normal density depends on its argument only through a square.)

### The lognormal distribution

> **Definition (lognormal)**
>
> A positive random variable $Y$ has the **lognormal**$(\mu, \sigma^2)$ distribution if $X = \ln Y$ has the $N(\mu, \sigma^2)$ distribution. Equivalently, if $X \sim N(\mu, \sigma^2)$, then $Y = e^X$ is lognormal$(\mu, \sigma^2)$.

A warning about the parameters: $\mu$ and $\sigma^2$ are the mean and variance of $\ln Y$, *not* of $Y$. R's functions `dlnorm` and `plnorm` call them `meanlog` and `sdlog`, which is the honest name, and the slides label their plot "meanlog = 0.20, sdlog = 0.40". We will see that the mean of $Y$ is larger than $e^{\mu}$.

Why is this the right model for a price? Write $S_0$ for today's price and $S_1$ for the price a year from now, and define the **log return** (or continuously compounded return, Section 1.3) $R = \ln(S_1/S_0)$, so that $S_1 = S_0\,e^{R}$. Whatever value $R$ takes, $S_1$ is positive. If $R \sim N(\mu, \sigma^2)$ then $S_1/S_0$ is lognormal$(\mu, \sigma^2)$ and $S_1 = e^{\ln S_0 + R}$ is lognormal$(\ln S_0 + \mu, \sigma^2)$. Log returns over consecutive periods *add*: $\ln(S_2/S_0) = \ln(S_2/S_1) + \ln(S_1/S_0)$. So if the yearly log returns are independent normals, the multi-year log return is a sum of independent normals, which is again normal (Section 4.8 proves this), and the price stays lognormal at every horizon. The lecturer previews that this is the link to Brownian motion, whose increments are normal; Chapter 12 develops it.

**The lognormal density.** Apply Theorem 4.1 with $g(x) = e^x$, $h(y) = \ln y$ and $h'(y) = 1/y$, for $y > 0$:

$$
f_Y(y) = \frac{d}{dy}P(Y \le y) = \frac{d}{dy}P(\ln Y \le \ln y) = f_X(\ln y)\,\frac{d}{dy}(\ln y) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(\ln y - \mu)^2}{2\sigma^2}}\times\frac{1}{y}, \qquad y > 0,
$$

and $f_Y(y) = 0$ for $y \le 0$. As the lecturer says, it has the same form as the Gaussian density with $\ln y$ plugged in for $x$, multiplied by the chain-rule factor $1/y$.

**Quantiles transform directly.** Because $e^x$ is increasing, $P(Y \le e^{q}) = P(X \le q)$, so the $p$-th quantile of $Y$ is $e$ raised to the $p$-th quantile of $X$: $q_Y(p) = e^{\mu + \sigma\,\Phi^{-1}(p)}$. In particular the **median** of $Y$ is $e^{\mu}$.

**The mode.** The most likely value maximizes $f_Y$, equivalently $\ln f_Y(y) = \text{const} - \ln y - (\ln y - \mu)^2/(2\sigma^2)$. Its derivative is $-1/y - (\ln y - \mu)/(\sigma^2 y)$, which is zero when $\ln y - \mu = -\sigma^2$. So the **mode** is $e^{\mu - \sigma^2}$, *below* the median.

**The mean.** Section 4.7 shows with moment-generating functions that $E[Y] = e^{\mu + \sigma^2/2}$, *above* the median. Mode below median below mean is the signature of a long right tail.

> **Worked example 4.4: the course's lognormal, meanlog 0.2 and sdlog 0.4**
>
> The lecture slides plot the lognormal$(0.2, 0.4^2)$ density. The lecturer's interpretation: start with a value of 1, and let $Y$ be the value one year later; on the log scale the expected change is 0.2 (an annualized log return of about 20%) with standard deviation 0.4.
>
> *Quantiles.* With $\Phi^{-1}(0.05) = -1.644854$ and $\Phi^{-1}(0.25) = -0.674490$:
>
> 5th percentile $e^{0.2 - 0.4 \times 1.644854} = e^{-0.457942} \approx 0.6326$; 25th percentile $e^{0.2 - 0.269796} = e^{-0.069796} \approx 0.9326$; median $e^{0.2} \approx 1.2214$; 75th percentile $e^{0.469796} \approx 1.5997$; 95th percentile $e^{0.857942} \approx 2.3583$.
>
> *Asymmetry.* The 95th percentile lies $2.3583 - 1.2214 = 1.1369$ above the median, the 5th percentile only $1.2214 - 0.6326 = 0.5888$ below. On the log scale these distances were equal ($0.4 \times 1.644854$ each); exponentiation stretches the upper side and squeezes the lower side.
>
> *Mode, median, mean.* Mode $e^{0.2 - 0.16} = e^{0.04} \approx 1.0408$; median $1.2214$; mean $e^{0.2 + 0.08} = e^{0.28} \approx 1.3231$.
>
> *Spread and shape.* Using the formulas of Section 4.7 and Exercise 13, $\mathrm{Var}(Y) = e^{0.56}(e^{0.16} - 1) \approx 0.3038$, so $\mathrm{sd}(Y) \approx 0.5511$; the skewness is $(e^{0.16} + 2)\sqrt{e^{0.16} - 1} \approx 1.3219$.
>
> *Two probabilities.* The chance of ending the year below where you started is $P(Y < 1) = P(X < 0) = \Phi(-0.2/0.4) = \Phi(-0.5) \approx 0.3085$. The chance of ending below the *mean* is $P(Y < e^{0.28}) = \Phi((0.28 - 0.2)/0.4) = \Phi(0.2) \approx 0.5793$: more than half the time you do worse than "average".
>
> Sanity check on the density: at the median, $f_Y(e^{0.2}) = \varphi(0)/(0.4\,e^{0.2}) = 0.398942/(0.4 \times 1.221403) \approx 0.8166$, and at the mode it is slightly higher, $f_Y(e^{0.04}) \approx 0.8846$.

<!-- visual:f4-2 -->

The figure redraws the course's plot: the lognormal$(0.2, 0.4^2)$ density on $0 \le y \le 3$, with vertical lines at the 5th, 25th, 50th, 75th and 95th percentiles. Look at the spacing of the lines. On a log axis they would be symmetric about the median; on the ordinary axis they crowd together on the left and spread out on the right. This asymmetry is not a curiosity: it is why the *average* growth of an investment exceeds its *typical* growth, a gap that matters for every long-horizon projection.

### The probability integral transform

In Lecture 4 the lecturer poses a question to the class: if $X$ is continuous with CDF $F$, what is the distribution of $Y = F(X)$? A student answers that it is uniform, and the lecturer agrees, calling it very useful.

> **Theorem 4.2 (probability integral transform)**
>
> If $X$ has a continuous, strictly increasing CDF $F$, then $U = F(X)$ is uniformly distributed on $(0, 1)$: $P(U \le u) = u$ for $0 \le u \le 1$.

**Proof.** $F$ is continuous and strictly increasing, so it has an inverse $F^{-1}$ on $(0, 1)$. The CDF part of Theorem 4.1 needs only that $g = F$ is strictly increasing (not that it is differentiable), so with $h = F^{-1}$: for $0 < u < 1$, $P(U \le u) = P(X \le F^{-1}(u)) = F(F^{-1}(u)) = u$. Since $0 \le U \le 1$, $P(U \le u)$ is 0 for $u < 0$ and 1 for $u \ge 1$. A random variable with this CDF is uniform on $(0, 1)$. ∎

Notice that the conclusion holds whatever $F$ is, provided it is continuous; that universality is the point. The lecturer gives one application: if you believe a sample of data came from a particular distribution $F$, transform each observation by $F$; the transformed values should look uniform, and if they do not, the belief is suspect. Run backwards, the same theorem powers simulation (beyond the lecture, but standard): if $U$ is uniform then $F^{-1}(U)$ has CDF $F$, so a computer that can generate uniform random numbers can generate any distribution whose quantile function it can evaluate. Exercise 8 proves the backward direction.

## 4.6 The expected payoff of a call option

### The survival-function formula

Return to the opening problem. A **call option** is the right, but not the obligation, to buy an asset at a fixed time $T$ at a fixed **strike price** $K$. Let $X$ be the asset's price at time $T$. If $X > K$ the holder buys at $K$ and can sell at $X$, gaining $X - K$; otherwise the option is not used and pays nothing. So the payoff is

$$
C = (X - K)^+ = \max(0, X - K).
$$

The notation $a^+ = \max(0, a)$ is read "the positive part of $a$". Plotted against $X$ the payoff is zero up to $K$ and then rises with slope 1: the lecturer mentions the "hockey stick" name used by practitioners. The payoff is a *mixed* random variable: it equals exactly 0 with probability $P(X \le K)$ and is continuous above 0.

The lecture notes prove a formula that expresses the expected payoff through the CDF alone.

> **Theorem 4.3 (expected call payoff as a survival integral)**
>
> Let $X$ have density $f$ and CDF $F(x) = \int_{-\infty}^{x} f(t)\,dt$, and let $K$ be a constant. If $X$ has finite variance (finite mean is enough, see below), then
>
> $E\big[(X - K)^+\big] = \int_K^{\infty}\big(\int_x^{\infty} f(t)\,dt\big)\,dx = \int_K^{\infty}\big[1 - F(x)\big]\,dx$.

The function $1 - F(x) = P(X > x)$ is called the **survival function**. So the theorem says: *the expected call payoff is the area under the survival function to the right of the strike*.

**Proof.** The payoff is zero for $x \le K$, so

$$
E\big[(X - K)^+\big] = \int_K^{\infty}(x - K)\,f(x)\,dx = \lim_{M \to \infty}\int_K^{M}(x - K)\,f(x)\,dx .
$$

Following the notes, integrate by parts on the finite interval $[K, M]$ with

$$
u = x - K, \quad du = dx, \qquad dv = f(x)\,dx, \quad v = -\big[1 - F(x)\big].
$$

The choice of $v$ is legal because $\frac{d}{dx}\big(-[1 - F(x)]\big) = F'(x) = f(x)$. The cleverness is in the constant: $v = F(x)$ would also work, but $v = -(1 - F(x))$ vanishes at $+\infty$, which will kill a boundary term. Then

$$
\int_K^{M}(x - K)f(x)\,dx = \Big[-(x - K)\big(1 - F(x)\big)\Big]_K^M + \int_K^M\big[1 - F(x)\big]dx = -(M - K)\big(1 - F(M)\big) + \int_K^M\big[1 - F(x)\big]dx .
$$

The lower boundary term is zero because $x - K = 0$ at $x = K$. It remains to show $(M - K)(1 - F(M)) \to 0$ as $M \to \infty$. For $M > K$,

$$
0 \le (M - K)\big(1 - F(M)\big) = \int_M^{\infty} (M - K)\,f(t)\,dt \le \int_M^{\infty} (t - K)\,f(t)\,dt ,
$$

because $M - K \le t - K$ throughout the range of integration $t > M$ (this holds whatever the sign of $K$). The right-hand side is the tail of the convergent integral $\int_K^\infty (t - K) f(t)\,dt = E[(X - K)^+]$, which is finite because $E|X| < \infty$, so it tends to 0. Letting $M \to \infty$ gives the theorem. ∎

The proof used only a finite mean; the notes' hypothesis of finite variance is a convenient sufficient condition, since finite variance implies finite mean. The lecturer points out the wider principle: for a nonnegative random variable $W$, $E[W] = \int_0^{\infty}P(W > w)\,dw$. The call payoff $W = (X - K)^+$ has $P(W > w) = P(X > K + w)$, and substituting $x = K + w$ gives the theorem again.

<!-- visual:f4-3 -->

The figure shows the two views side by side for the lognormal model of Worked example 4.5. On the left, the density of the price $X$ with the hockey-stick payoff drawn on a second axis: the expected payoff is the integral of their product. On the right, the survival curve $1 - F(x)$ falling from near 1 to near 0, with the region to the right of $K = 110$ shaded: its area, about 3.53, is the same number. Moving the strike to the right shrinks the shaded area, which is why calls with higher strikes are worth less.

### Corollary 1: a normal price

> **Corollary 4.4 (normal model)**
>
> If $X \sim N(\mu, \sigma^2)$ and $K$ is a constant, then
>
> $E\big[(X - K)^+\big] = (\mu - K)\,\Phi\big(\tfrac{\mu - K}{\sigma}\big) + \tfrac{\sigma}{\sqrt{2\pi}}\,e^{-(K - \mu)^2/(2\sigma^2)}$,
>
> which can also be written $(\mu - K)\,\Phi\big(\tfrac{\mu - K}{\sigma}\big) + \sigma\,\varphi\big(\tfrac{K - \mu}{\sigma}\big)$.

**Proof.** Write $X = \mu + \sigma Z$ with $Z \sim N(0, 1)$ (Corollary of Theorem 4.1), and let $c = (K - \mu)/\sigma$, the z-score of the strike. Then $X > K$ exactly when $Z > c$, and on that event $X - K = (\mu - K) + \sigma Z$. Writing $\mathbf{1}\{Z > c\}$ for the indicator (1 if $Z > c$, else 0),

$$
E\big[(X - K)^+\big] = E\big[\big((\mu - K) + \sigma Z\big)\mathbf{1}\{Z > c\}\big] = (\mu - K)\,P(Z > c) + \sigma\int_c^{\infty} z\,\varphi(z)\,dz .
$$

By symmetry of the normal, $P(Z > c) = P(Z < -c) = \Phi(-c) = \Phi((\mu - K)/\sigma)$. For the integral, $z\varphi(z) = -\varphi'(z)$, so $\int_c^\infty z\varphi(z)\,dz = [-\varphi(z)]_c^\infty = \varphi(c)$. Since $\varphi(c) = e^{-c^2/2}/\sqrt{2\pi}$ and $c^2 = (K - \mu)^2/\sigma^2$, this is the stated formula. ∎

The formula has two readable pieces. The first, $(\mu - K)\Phi(\cdot)$, is the "intrinsic" part: the expected gain from the mean exceeding the strike, weighted by the probability of finishing in the money. The second, $\sigma\varphi(\cdot)$, is the "volatility" part, and it is always positive: even an option whose strike is far above the mean has some value because the price might move a lot. At the money ($K = \mu$) the first part vanishes and $E[(X - K)^+] = \sigma/\sqrt{2\pi} \approx 0.3989\,\sigma$.

### Corollary 2: a lognormal price

> **Corollary 4.5 (lognormal model)**
>
> If $X$ is lognormal$(\mu, \sigma^2)$ and $K > 0$ is a constant, then
>
> $E\big[(X - K)^+\big] = e^{\mu + \sigma^2/2}\,\Phi\big(\tfrac{\mu - \ln K}{\sigma} + \sigma\big) - K\,\Phi\big(\tfrac{\mu - \ln K}{\sigma}\big)$.

**Proof.** Write $X = e^{\mu + \sigma Z}$ with $Z \sim N(0, 1)$, and let $c = (\ln K - \mu)/\sigma$. Then $X > K$ exactly when $\mu + \sigma Z > \ln K$, that is when $Z > c$. So

$$
E\big[(X - K)^+\big] = E\big[e^{\mu + \sigma Z}\mathbf{1}\{Z > c\}\big] - K\,P(Z > c).
$$

The second term is $K\Phi(-c) = K\Phi((\mu - \ln K)/\sigma)$. For the first, complete the square in the exponent: $\sigma z - z^2/2 = -\frac12(z - \sigma)^2 + \frac12\sigma^2$. Hence

$$
\int_c^{\infty} e^{\mu + \sigma z}\,\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz = e^{\mu + \sigma^2/2}\int_c^{\infty}\frac{e^{-(z - \sigma)^2/2}}{\sqrt{2\pi}}\,dz = e^{\mu + \sigma^2/2}\,P(Z > c - \sigma) = e^{\mu + \sigma^2/2}\,\Phi(\sigma - c).
$$

The middle step recognizes the integrand as the $N(\sigma, 1)$ density, and $P(N(\sigma, 1) > c) = P(Z > c - \sigma)$. Since $\sigma - c = (\mu - \ln K)/\sigma + \sigma$, the corollary follows. ∎

Problem Set 2 (Problem 2d) asks students to prove exactly this formula. Its structure foreshadows the Black–Scholes formula of Chapter 18: there the mean $e^{\mu + \sigma^2/2}$ is replaced by a forward price, the result is discounted, and the two arguments of $\Phi$ are the famous $d_1$ and $d_2$. Here we keep the notation $d_2 = (\mu - \ln K)/\sigma$ and $d_1 = d_2 + \sigma$ informally; $\Phi(d_2) = P(X > K)$ is the probability that the option finishes in the money.

> **Worked example 4.5: the opening option, two ways**
>
> *Lognormal model.* The share costs \$100 today and its one-year log return is $N(0.02, 0.15^2)$, so $X = 100e^{R}$ is lognormal with $\mu = \ln 100 + 0.02 = 4.625170$ and $\sigma = 0.15$. Strike $K = 110$.
>
> $d_2 = (\mu - \ln 110)/\sigma = (0.02 - \ln 1.1)/0.15 = (0.02 - 0.095310)/0.15 \approx -0.502068$, and $d_1 = d_2 + 0.15 \approx -0.352068$.
>
> $\Phi(d_1) \approx 0.362394$, $\Phi(d_2) \approx 0.307810$, and $e^{\mu + \sigma^2/2} = 100e^{0.03125} \approx 103.1743$.
>
> $E[(X - 110)^+] \approx 103.1743 \times 0.362394 - 110 \times 0.307810 \approx 37.3897 - 33.8591 = 3.5306$.
>
> The option finishes in the money with probability about 30.8%. Computing $\int_{110}^{\infty}[1 - F(x)]\,dx$ numerically gives the same 3.5306, confirming Theorem 4.3.
>
> *Normal model.* Suppose instead $X \sim N(100, 15^2)$, the same strike. The z-score of the strike is $c = (110 - 100)/15 = 0.6667$. $\Phi(-0.6667) \approx 0.252493$ and $\varphi(0.6667) \approx 0.319448$, so
>
> $E[(X - 110)^+] = (100 - 110)(0.252493) + 15(0.319448) \approx -2.5249 + 4.7917 = 2.2668$.
>
> *Same mean and variance, different shape.* The lognormal above has mean 103.1743 and standard deviation $103.1743\sqrt{e^{0.0225} - 1} \approx 15.5636$. A normal with exactly that mean and standard deviation gives $E[(X - 110)^+] \approx 3.3839$, less than the lognormal's 3.5306. The two models agree on the first two moments; the lognormal's right skew puts more probability far above the strike, where the call pays most. As the lecturer says, knowing the distribution affects what the option price is.

<!-- visual:i4-1 -->

The interactive lets you explore Corollary 4.5. Sliders set the log-mean $\mu$, the log-volatility $\sigma$ and the strike $K$; the plot shows the lognormal density with its mode, median and mean marked, and the payoff region beyond $K$ shaded. The readouts compute the expected payoff twice, by Corollary 4.5 and by numerical integration of the survival function, so you can watch Theorem 4.3 hold. Try three experiments. Raise $\sigma$ with $\mu$ fixed: the mean moves right while the median stays put, and the call value rises. Raise $K$: the value falls, steeply at first. Shrink $\sigma$ towards 0.05: the distribution becomes nearly symmetric and the mode, median and mean nearly coincide.

### Assumptions and limitations

Theorem 4.3 needs only a finite mean and a density (a version with a general CDF holds with the same proof in Stieltjes form). The corollaries need the normal or lognormal model to be *right*, and that is the serious caveat. Real returns have fatter tails than the normal (kurtosis above 3), and the probability of a large move is exactly what an out-of-the-money option is sensitive to. Section 4.11 returns to this through a stochastic-volatility model. A second caveat was flagged in Section 4.1: an expected payoff computed with real-world probabilities is not the market price of the option. Chapter 18 shows that the same Corollary 4.5 computes the price once the real-world mean is replaced by its risk-neutral counterpart and the answer is discounted.

## 4.7 Moment-generating functions

### Definition

Computing moments one integral at a time is laborious, and some questions (what is the distribution of a sum of independent variables? what does a sequence of distributions converge to?) are hard to attack with densities at all. The course's answer is a single function that packages every moment at once.

> **Definition (moment-generating function)**
>
> The **moment-generating function** (MGF) of a random variable $X$ is $M_X(t) = E\big[e^{tX}\big] = \sum_{k=0}^{\infty}\frac{t^k}{k!}\,m_k$, where $m_k = E[X^k]$, for those real $t$ at which the expectation is finite.

The series form comes from expanding the exponential, $e^{tX} = \sum_k (tX)^k/k!$, and taking expectations term by term. That interchange of expectation and infinite sum is legitimate when $M_X$ is finite on an open interval $(-t_0, t_0)$ around 0; we assume this whenever we use an MGF. (The proof uses $\sum_k |tX|^k/k! = e^{|tX|} \le e^{tX} + e^{-tX}$, which has finite expectation for $|t| < t_0$.)

The name explains itself. Differentiate the series $k$ times and set $t = 0$: every term except the $k$-th vanishes, and

$$
M_X^{(k)}(0) = m_k = E[X^k] .
$$

So $M_X'(0) = E[X]$, $M_X''(0) = E[X^2]$, and $\mathrm{Var}(X) = M_X''(0) - M_X'(0)^2$. Equivalently, $m_k$ is $k!$ times the coefficient of $t^k$ in the power series of $M_X$.

### Existence

In Lecture 4 the lecturer stops to ask the class whether moment-generating functions always exist. They do not: if the distribution puts too much weight far out, $E[e^{tX}]$ is infinite. His example is the **Cauchy** distribution, density $1/(\pi(1 + x^2))$, which does not even have a finite mean, since $\int |x|/(\pi(1 + x^2))\,dx$ diverges like $\int dx/|x|$. He adds that the **characteristic function** $E[e^{itX}] = E[\cos tX] + i\,E[\sin tX]$, with $i = \sqrt{-1}$, always exists (since $|e^{itX}| = 1$) and can be used in almost the same way, so the failure of MGFs is not a fundamental obstacle.

A finance-relevant warning goes beyond the lecture. The lognormal distribution has *every* moment finite (we compute them below), yet its MGF is infinite for every $t > 0$: $e^{ty}$ grows like $e^{t e^{x}}$ in terms of the log price $x$, far faster than the normal density $e^{-x^2/2}$ decays. So "all moments exist" does not imply "the MGF exists". The normal distribution, by contrast, has an MGF for every real $t$, which is why the course computes lognormal moments through the *normal* MGF.

### Two theorems that make MGFs powerful

The lecture notes state two facts without proof; their proofs need complex analysis and belong to a graduate probability course.

> **Theorem 4.6 (uniqueness and continuity of MGFs)**
>
> Let $X$ have MGF $M_X(t)$, finite on an open interval around 0, and CDF $F_X$.
>
> 1. If $Y$ is a random variable with $M_Y(t) = M_X(t)$ for all $t$ in such an interval, then $X$ and $Y$ have identical distributions: $F_Y = F_X$.
> 2. If $X_1, X_2, \ldots$ is a sequence of random variables with $\lim_{i \to \infty}M_{X_i}(t) = M_X(t)$ for all $t$ in such an interval, then $X_i$ **converges in distribution** to $X$: $\lim_{i \to \infty}F_{X_i}(x) = F_X(x)$ at every $x$ where $F_X$ is continuous.

The notes state part 2 "for all real $x$"; the qualification "where $F_X$ is continuous" is the precise version, and when the limit is a continuous distribution such as the normal it makes no difference. Part 1 says the MGF is a fingerprint: compute it, recognise it, and you know the distribution. Part 2 says fingerprints that converge identify the limit; it is the engine of the central limit theorem in Section 4.10.

### The normal MGF

The lecturer derives the standard normal MGF at the board. For $Z \sim N(0, 1)$,

$$
M_Z(t) = \int_{-\infty}^{\infty} e^{tz}\,\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz .
$$

Complete the square in the exponent: $tz - \frac12 z^2 = -\frac12(z^2 - 2tz) = -\frac12(z - t)^2 + \frac12 t^2$. Check by expanding: $-\frac12(z^2 - 2tz + t^2) + \frac12 t^2 = -\frac12 z^2 + tz$. So

$$
M_Z(t) = e^{t^2/2}\int_{-\infty}^{\infty}\frac{e^{-(z - t)^2/2}}{\sqrt{2\pi}}\,dz = e^{t^2/2},
$$

because the remaining integrand is the $N(t, 1)$ density, which integrates to 1. This holds for every real $t$.

**MGF of a linear transformation.** If $Y = \mu + \sigma X$ for constants $\mu$, $\sigma$, then, as on the course slide,

$$
M_Y(t) = E\big[e^{t(\mu + \sigma X)}\big] = e^{t\mu}\,E\big[e^{(t\sigma)X}\big] = e^{t\mu}M_X(t\sigma).
$$

Applied to $X = Z$ this gives the MGF of $N(\mu, \sigma^2)$:

$$
M_Y(t) = e^{\mu t}\,e^{(\sigma t)^2/2} = e^{\mu t + \sigma^2t^2/2} .
$$

Sanity check by differentiation: $M_Y'(t) = (\mu + \sigma^2 t)M_Y(t)$, so $M_Y'(0) = \mu$; $M_Y''(t) = [\sigma^2 + (\mu + \sigma^2 t)^2]M_Y(t)$, so $M_Y''(0) = \sigma^2 + \mu^2$ and the variance is $\sigma^2 + \mu^2 - \mu^2 = \sigma^2$. Both parameters are recovered.

The power series of the standard normal MGF also gives every moment of $Z$ at once:

$$
e^{t^2/2} = \sum_{j=0}^{\infty}\frac{t^{2j}}{2^j\,j!} \quad\Longrightarrow\quad E[Z^{2j}] = \frac{(2j)!}{2^j\,j!}, \qquad E[Z^{2j+1}] = 0 .
$$

For $j = 1$ this is $2/2 = 1$, the variance; for $j = 2$ it is $24/8 = 3$, which is the kurtosis of every normal (Exercise 13).

### Lognormal moments from the normal MGF

The course slide adds a parenthetical hint: compute the moments of the lognormal using the normal MGF. If $Y = e^X$ with $X \sim N(\mu, \sigma^2)$, then $Y^k = e^{kX}$, so the $k$-th moment of $Y$ is the MGF of $X$ evaluated at $t = k$:

$$
E[Y^k] = E\big[e^{kX}\big] = M_X(k) = e^{k\mu + k^2\sigma^2/2} .
$$

As the lecturer puts it, setting $t = 1$ gives the expected value of a lognormal and $t = 2$ gives the expected square. Hence

$$
E[Y] = e^{\mu + \sigma^2/2}, \qquad E[Y^2] = e^{2\mu + 2\sigma^2}, \qquad \mathrm{Var}(Y) = e^{2\mu + 2\sigma^2} - e^{2\mu + \sigma^2} = \big(E[Y]\big)^2\big(e^{\sigma^2} - 1\big) .
$$

These are parts (a) and (b) of Problem Set 2, Problem 2. Two consequences are worth naming. The ratio $\mathrm{sd}(Y)/E[Y] = \sqrt{e^{\sigma^2} - 1}$, the **coefficient of variation**, depends only on $\sigma$, and for small $\sigma$ it is close to $\sigma$ (since $e^{\sigma^2} - 1 \approx \sigma^2$): for small volatilities the log-scale volatility is approximately the percentage volatility of the price. And $E[Y] = e^{\mu}e^{\sigma^2/2} > e^{\mu}$: the mean exceeds the median by the factor $e^{\sigma^2/2}$, the "volatility bonus" that appears in every lognormal calculation.

> **Worked example 4.6: moments of next year's share price**
>
> A share costs \$50 and its one-year log return is $R \sim N(0.06, 0.25^2)$. Then $S_1 = 50e^{R}$.
>
> *Median:* $50e^{0.06} \approx 53.0918$.
>
> *Mean:* $E[S_1] = 50\,E[e^{R}] = 50\,M_R(1) = 50e^{0.06 + 0.03125} = 50e^{0.09125} \approx 54.7771$.
>
> *Second moment:* $E[S_1^2] = 2500\,M_R(2) = 2500e^{0.12 + 0.125} = 2500e^{0.245} \approx 3194.0533$.
>
> *Variance and standard deviation:* $3194.0533 - 54.7771^2 \approx 3194.0533 - 3000.5354 = 193.5179$, so $\mathrm{sd}(S_1) \approx 13.9111$ dollars. Check with the product form: $54.7771\sqrt{e^{0.0625} - 1} = 54.7771 \times 0.253958 \approx 13.9111$.
>
> *Coefficient of variation:* $0.2540$, close to (slightly above) the log volatility 0.25, as predicted.
>
> *Skewness* (formula of Exercise 13): $(e^{0.0625} + 2)\sqrt{e^{0.0625} - 1} \approx 3.0645 \times 0.2540 \approx 0.7783$, clearly right-skewed though less so than Worked example 4.4, whose $\sigma$ was larger.

## 4.8 Several random variables

### Joint distributions and independence

A portfolio contains several assets; a credit book contains many loans. We need probabilities for several random variables at once. The **joint distribution** of $X$ and $Y$ is described by a joint pmf $f_{X,Y}(x, y) = P(X = x, Y = y)$ or a joint density $f_{X,Y}(x, y)$, with $P((X, Y) \in A) = \iint_A f_{X,Y}(x, y)\,dx\,dy$. Integrating out one variable gives the **marginal** density of the other: $f_X(x) = \int f_{X,Y}(x, y)\,dy$.

The lecture notes define: $X$ and $Y$ are **independent** if

$$
P\big(\{X \in A\} \cap \{Y \in B\}\big) = P(X \in A)\,P(Y \in B) \quad \text{for all sets } A \text{ and } B .
$$

Equivalently, the joint density (or pmf) factors into the product of the marginals: $f_{X,Y}(x, y) = f_X(x)\,f_Y(y)$. In the lecturer's words, independence means that knowing one variable gives no insight into the value of the other.

The most-used consequence is that expectations of products factor. If $X$ and $Y$ are independent, then for any functions $g$ and $h$ (with finite expectations)

$$
E\big[g(X)\,h(Y)\big] = \iint g(x)h(y)\,f_X(x)f_Y(y)\,dx\,dy = \int g(x)f_X(x)\,dx\int h(y)f_Y(y)\,dy = E[g(X)]\,E[h(Y)] .
$$

The middle step is legal because the integrand is a product of a function of $x$ alone and a function of $y$ alone, so the double integral splits.

### Covariance and correlation

The **covariance** of $X$ and $Y$ is

$$
\mathrm{Cov}(X, Y) = E\big[(X - E[X])(Y - E[Y])\big] = E[XY] - E[X]\,E[Y],
$$

the second form by expanding and using linearity exactly as for the variance. Note $\mathrm{Cov}(X, X) = \mathrm{Var}(X)$. Covariance is positive when $X$ and $Y$ tend to be above their means together, negative when one tends to be above while the other is below. It is linear in each argument: $\mathrm{Cov}(a + bX, Y) = b\,\mathrm{Cov}(X, Y)$ and $\mathrm{Cov}(X_1 + X_2, Y) = \mathrm{Cov}(X_1, Y) + \mathrm{Cov}(X_2, Y)$; constants have zero covariance with everything.

The **correlation** removes the units:

$$
\mathrm{Cor}(X, Y) = \frac{\mathrm{Cov}(X, Y)}{\sqrt{\mathrm{Var}(X)\,\mathrm{Var}(Y)}} = E\Big[\frac{X - \mu_X}{\sigma_X}\cdot\frac{Y - \mu_Y}{\sigma_Y}\Big],
$$

the expected product of the two standardized variables, as the lecturer notes. It always lies between $-1$ and $1$ (by the Cauchy–Schwarz inequality; Chapter 2, Section 2.3 interprets it as the cosine of an angle).

If $X$ and $Y$ are independent then $E[XY] = E[X]E[Y]$, so $\mathrm{Cov}(X, Y) = 0$ and $\mathrm{Cor}(X, Y) = 0$. The notes add an exclamation-marked warning: the converse fails. Zero correlation means no *linear* relationship, not no relationship. The classic example (Exercise 15): if $X \sim N(0, 1)$ and $Y = X^2$, then $Y$ is completely determined by $X$, yet $\mathrm{Cov}(X, Y) = E[X^3] - E[X]E[X^2] = 0 - 0 = 0$. In finance, the return on a short-dated option position can be nearly uncorrelated with the underlying's return while depending strongly on its *size*.

### Random vectors and portfolio variance

With $n$ random variables $X_1, \ldots, X_n$, collect them in a column vector $\mathbf{X} = (X_1, \ldots, X_n)^{\top}$ with mean vector $\boldsymbol{\mu} = E[\mathbf{X}] = (\mu_1, \ldots, \mu_n)^{\top}$ and covariance matrix

$$
\Sigma = \mathrm{Cov}(\mathbf{X}) = E\big[(\mathbf{X} - \boldsymbol{\mu})(\mathbf{X} - \boldsymbol{\mu})^{\top}\big], \qquad \Sigma_{ij} = \sigma_{ij} = \mathrm{Cov}(X_i, X_j).
$$

Chapter 2 (Section 2.13) studied this matrix and derived the formula that the lecture slides display line by line: for a constant vector $\mathbf{a}$ and $Y = \mathbf{a}^{\top}\mathbf{X} = a_1X_1 + \cdots + a_nX_n$,

$$
E[Y] = \mathbf{a}^{\top}\boldsymbol{\mu}, \qquad \mathrm{Var}(Y) = \mathbf{a}^{\top}\Sigma\,\mathbf{a} = \sum_{i}a_i^2\,\mathrm{Var}(X_i) + 2\sum_{i < j}a_ia_j\,\mathrm{Cov}(X_i, X_j).
$$

If the $X_i$ are asset returns and $\mathbf{a}$ the portfolio weights, this is the portfolio's expected return and variance. The lecturer then poses a question in class. Suppose the covariances are all zero, every $X_i$ has the same variance $\sigma^2$, and the weights are equal, $a_i = 1/n$. Then $\sum a_i = 1$ but $\sum a_i^2 = n \cdot (1/n^2) = 1/n$, so

$$
\mathrm{Var}\Big(\frac1n\sum_{i=1}^n X_i\Big) = \frac{\sigma^2}{n} .
$$

Averaging $n$ uncorrelated risks divides the variance by $n$. This is diversification in its purest form, and it is also the engine of the law of large numbers in Section 4.9. (The rest of that slide sequence, principal components analysis, is the subject of Chapter 8.)

### Sums of independent random variables

MGFs make sums of independent variables easy. If $X$ and $Y$ are independent, then $e^{tX}$ and $e^{tY}$ are independent, and the product rule above gives

$$
M_{X+Y}(t) = E\big[e^{tX}e^{tY}\big] = E\big[e^{tX}\big]\,E\big[e^{tY}\big] = M_X(t)\,M_Y(t) .
$$

The MGF of a sum of independent variables is the product of their MGFs. Combined with the uniqueness theorem, this settles a claim made in Section 4.5: if $X \sim N(\mu_1, \sigma_1^2)$ and $Y \sim N(\mu_2, \sigma_2^2)$ are independent, then

$$
M_{X+Y}(t) = e^{\mu_1 t + \sigma_1^2t^2/2}\,e^{\mu_2 t + \sigma_2^2t^2/2} = e^{(\mu_1 + \mu_2)t + (\sigma_1^2 + \sigma_2^2)t^2/2},
$$

which is the MGF of $N(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$. By Theorem 4.6, $X + Y$ has that distribution. So independent normal log returns add to a normal log return, and a product of independent lognormal growth factors is lognormal.

### Chi-square, t and F distributions

The lecture notes end their probability review with the distributions that statistics is built on; the lecturer remarks that the chi-squared distribution "arises again and again". They reappear in Chapter 6 for regression inference.

**Chi-square with one degree of freedom.** If $Z \sim N(0, 1)$, then $U = Z^2$ has the **chi-squared distribution with 1 degree of freedom**, $U \sim \chi^2_1$. The map $z \mapsto z^2$ is not monotone (both $z$ and $-z$ go to $z^2$), so Theorem 4.1 does not apply directly; go back to the CDF. For $u > 0$,

$$
F_U(u) = P(Z^2 \le u) = P(-\sqrt u \le Z \le \sqrt u) = \Phi(\sqrt u) - \Phi(-\sqrt u) = 2\Phi(\sqrt u) - 1 .
$$

Differentiating with the chain rule ($\frac{d}{du}\sqrt u = \frac{1}{2\sqrt u}$),

$$
f_U(u) = 2\varphi(\sqrt u)\cdot\frac{1}{2\sqrt u} = \frac{u^{-1/2}}{\sqrt{2\pi}}\,e^{-u/2}, \qquad 0 < u < \infty,
$$

which is the density on the course slide. Compare it with the **Gamma**$(\alpha, \lambda)$ density $g(x) = \frac{\lambda^{\alpha}}{\Gamma(\alpha)}x^{\alpha - 1}e^{-\lambda x}$ for $x > 0$, where $\Gamma$ is Euler's gamma function ($\Gamma(1/2) = \sqrt\pi$). With $\alpha = \lambda = 1/2$ it is $\frac{(1/2)^{1/2}}{\sqrt\pi}u^{-1/2}e^{-u/2} = \frac{u^{-1/2}}{\sqrt{2\pi}}e^{-u/2}$, the same function. So $\chi^2_1$ is Gamma$(1/2, 1/2)$. (In this parametrization $\lambda$ multiplies $x$ in the exponent, so it is a *rate*; books that use a scale parameter use $1/\lambda$ instead. Always check which convention a formula uses.)

The MGF can be computed directly, by the same trick as for the normal:

$$
M_U(t) = E\big[e^{tZ^2}\big] = \int_{-\infty}^{\infty}\frac{1}{\sqrt{2\pi}}\,e^{-(1 - 2t)z^2/2}\,dz = (1 - 2t)^{-1/2}, \qquad t < \tfrac12,
$$

because the integrand is $(1 - 2t)^{-1/2}$ times the $N(0, 1/(1 - 2t))$ density. This agrees with the Gamma MGF $(1 - t/\lambda)^{-\alpha}$ at $\alpha = \lambda = 1/2$.

**Chi-square with $n$ degrees of freedom.** If $Z_1, \ldots, Z_n$ are independent $N(0, 1)$, then $V = U_1 + \cdots + U_n \sim \chi^2_n$, where $U_i = Z_i^2$ are independent $\chi^2_1$ variables. By the product rule,

$$
M_V(t) = E\big[e^{t(U_1 + \cdots + U_n)}\big] = E\big[e^{tU_1}\big]\cdots E\big[e^{tU_n}\big] = (1 - 2t)^{-n/2},
$$

which is the Gamma$(n/2, 1/2)$ MGF, so by uniqueness $V$ has density $f(v) = \frac{1}{2^{n/2}\Gamma(n/2)}\,v^{n/2 - 1}e^{-v/2}$ for $v > 0$. Exercise 14 extracts its mean $n$ and variance $2n$ from the MGF.

**Student's t and Fisher's F.** For independent $Z \sim N(0, 1)$ and $U \sim \chi^2_r$, the ratio $T = Z/\sqrt{U/r}$ has the **t distribution with $r$ degrees of freedom**. The lecturer's intuition: we divide a normal by something random but close to 1 (since $E[U/r] = 1$), and the extra randomness produces heavier tails than the normal. For independent $U \sim \chi^2_m$ and $V \sim \chi^2_n$, $F = (U/m)/(V/n)$ has the **F distribution** $F_{m,n}$. Two properties from the notes: $T^2 \sim F_{1,r}$ (because $Z^2 \sim \chi^2_1$), and for $n > 2$

$$
E[F] = E[U/m]\cdot E[n/V] = 1\cdot\frac{n}{n - 2} = \frac{n}{n - 2},
$$

using independence to split the expectation and the Gamma integral $E[1/V] = \int_0^\infty v^{-1}\frac{v^{n/2 - 1}e^{-v/2}}{2^{n/2}\Gamma(n/2)}\,dv = \frac{2^{n/2 - 1}\Gamma(n/2 - 1)}{2^{n/2}\Gamma(n/2)} = \frac{1}{2(n/2 - 1)} = \frac{1}{n - 2}$, where $\Gamma(n/2) = (n/2 - 1)\Gamma(n/2 - 1)$.

### Conditional distributions and conditional expectation

Often we learn the value of one variable and want to update our view of another: given that the market fell 20% this year, what do we now expect of a particular stock? The tool is the **conditional distribution**. For discrete variables, $P(Y = y \mid X = x) = P(X = x, Y = y)/P(X = x)$ whenever $P(X = x) > 0$. For continuous variables, the **conditional density** of $Y$ given $X = x$ is

$$
f_{Y \mid X}(y \mid x) = \frac{f_{X,Y}(x, y)}{f_X(x)}, \qquad f_X(x) > 0 .
$$

For each fixed $x$ it is a genuine density in $y$: it is nonnegative and integrates to $f_X(x)/f_X(x) = 1$. Independence is exactly the case where conditioning changes nothing, $f_{Y \mid X}(y \mid x) = f_Y(y)$.

The **conditional expectation** $E[Y \mid X = x] = \int y\,f_{Y \mid X}(y \mid x)\,dy$ is a number for each $x$. Plugging in the random $X$ gives a *random variable* $E[Y \mid X]$: your best forecast of $Y$ once $X$ is revealed. Its most important property is the one Problem Set 3 calls the **law of iterated expectations**:

$$
E\big[E[Y \mid X]\big] = E[Y] .
$$

**Proof** (continuous case). $E\big[E[Y \mid X]\big] = \int\Big(\int y\,\frac{f_{X,Y}(x, y)}{f_X(x)}\,dy\Big)f_X(x)\,dx = \iint y\,f_{X,Y}(x, y)\,dy\,dx = E[Y]$. The factor $f_X(x)$ cancels, and what remains is the definition of $E[Y]$ computed from the joint density. ∎

In words: averaging your forecasts over everything you might learn gives back your forecast before learning anything. A companion result splits the variance into two parts, the **law of total variance**:

$$
\mathrm{Var}(Y) = E\big[\mathrm{Var}(Y \mid X)\big] + \mathrm{Var}\big(E[Y \mid X]\big),
$$

where $\mathrm{Var}(Y \mid X) = E[Y^2 \mid X] - (E[Y \mid X])^2$. **Proof.** Take expectations of that definition and use the law of iterated expectations: $E[\mathrm{Var}(Y \mid X)] = E[Y^2] - E\big[(E[Y \mid X])^2\big]$. Also $\mathrm{Var}(E[Y \mid X]) = E\big[(E[Y \mid X])^2\big] - (E[Y])^2$, again by iterated expectations. Adding, the middle terms cancel and leave $E[Y^2] - (E[Y])^2 = \mathrm{Var}(Y)$. ∎ Total risk equals the average remaining risk after learning $X$ plus the risk explained by $X$. Section 4.11 uses both laws on a stochastic-volatility model.

**The bivariate normal.** Problem Set 3 (Problem 1) supplies the key fact about jointly normal variables. If $(X, Y)$ is bivariate normal with means $\mu_X$, $\mu_Y$, standard deviations $\sigma$, $\tau$ and correlation $\rho$ (so the covariance matrix is $\begin{bmatrix}\sigma^2 & \rho\sigma\tau\\ \rho\sigma\tau & \tau^2\end{bmatrix}$), then $Y$ can be written

$$
Y = a + bX + \epsilon, \qquad b = \frac{\rho\tau}{\sigma}, \quad a = \mu_Y - b\mu_X, \quad \epsilon \sim N\big(0, (1 - \rho^2)\tau^2\big) \text{ independent of } X .
$$

Why is this representation available? Define $\epsilon = Y - a - bX$. It is a linear combination of jointly normal variables, so it is normal and jointly normal with $X$; and $\mathrm{Cov}(X, \epsilon) = \mathrm{Cov}(X, Y) - b\sigma^2 = \rho\sigma\tau - \rho\tau\sigma = 0$. For jointly normal variables, zero covariance implies independence (the joint normal density factorises into a function of $x$ times a function of $\epsilon$ when the covariance is zero; we use this standard fact without proof). Check also that the representation reproduces the right moments: $E[Y] = a + b\mu_X = \mu_Y$; $\mathrm{Cov}(X, Y) = b\,\mathrm{Var}(X) = \rho\tau\sigma$; and $\mathrm{Var}(Y) = b^2\sigma^2 + (1 - \rho^2)\tau^2 = \rho^2\tau^2 + (1 - \rho^2)\tau^2 = \tau^2$. Since $\epsilon$ is independent of $X$, conditioning on $X = x$ leaves $\epsilon$'s distribution unchanged, so

$$
Y \mid X = x \ \sim\ N\Big(\mu_Y + \rho\frac{\tau}{\sigma}(x - \mu_X),\ (1 - \rho^2)\tau^2\Big).
$$

The conditional mean is a straight line in $x$ with slope $b$, the regression line of Chapter 6, and the conditional variance does not depend on $x$ at all. When $X$ is the market return, $b$ is the stock's **beta**, a number that returns in Section 4.11.

> **Worked example 4.7: what a market crash says about one stock**
>
> Let the market's annual return be $M \sim N(0.08, 0.16^2)$ and a stock's annual return $R \sim N(0.10, 0.30^2)$, jointly normal with correlation $\rho = 0.6$.
>
> *Regression coefficients.* $b = \rho\tau/\sigma = 0.6 \times 0.30/0.16 = 1.125$ and $a = 0.10 - 1.125 \times 0.08 = 0.01$. The residual standard deviation is $\sqrt{1 - 0.36} \times 0.30 = 0.8 \times 0.30 = 0.24$.
>
> *Conditioning on a crash.* If the market returns $-20\%$, then $E[R \mid M = -0.20] = 0.01 + 1.125 \times (-0.20) = -0.215$ and $\mathrm{sd}(R \mid M = -0.20) = 0.24$.
>
> *How the odds change.* Before the news, $P(R < 0) = \Phi(-0.10/0.30) = \Phi(-0.3333) \approx 0.3694$. After it, $P(R < 0 \mid M = -0.20) = \Phi(0.215/0.24) = \Phi(0.8958) \approx 0.8148$.
>
> *Checking the two laws.* $E[E[R \mid M]] = 0.01 + 1.125\,E[M] = 0.01 + 0.09 = 0.10 = E[R]$. And $E[\mathrm{Var}(R \mid M)] + \mathrm{Var}(E[R \mid M]) = 0.0576 + 1.125^2 \times 0.0256 = 0.0576 + 0.0324 = 0.09 = 0.30^2$. Of the stock's total variance, $0.0324/0.09 = 36\% = \rho^2$ is explained by the market; the remaining 64% is stock-specific.

## 4.9 The weak law of large numbers

### Why averages settle down

Flip a fair coin ten times and the fraction of heads might easily be 0.3 or 0.7. Flip it ten thousand times and it will almost certainly be between 0.49 and 0.51. Every estimate in empirical finance, whether an average return, a default rate, or a Monte Carlo option price, relies on this settling-down. The weak law of large numbers makes it precise, and the course proves it with one inequality.

### Chebyshev's inequality

> **Theorem 4.7 (Chebyshev's inequality)**
>
> If $X$ has mean $\mu$ and finite variance $\sigma^2$, then for every $\epsilon > 0$, $P(|X - \mu| \ge \epsilon) \le \sigma^2/\epsilon^2$.

**Proof.** The lecturer draws the proof at the board. Consider the parabola $(x - \mu)^2$ and, beneath it, a step function

$$
\psi(x) = \begin{cases} \epsilon^2, & |x - \mu| \ge \epsilon,\\ 0, & |x - \mu| < \epsilon. \end{cases}
$$

The step never exceeds the parabola: where $|x - \mu| \ge \epsilon$, $(x - \mu)^2 \ge \epsilon^2 = \psi(x)$, and elsewhere $\psi(x) = 0 \le (x - \mu)^2$. Expectation preserves inequalities between functions (it is a weighted average with nonnegative weights), so

$$
\epsilon^2\,P(|X - \mu| \ge \epsilon) = E[\psi(X)] \le E\big[(X - \mu)^2\big] = \sigma^2 .
$$

Divide by $\epsilon^2$. ∎

Chebyshev's inequality is remarkable for what it does *not* assume: nothing about the shape of the distribution, only a finite variance. In standard-deviation units it says $P(|X - \mu| \ge k\sigma) \le 1/k^2$: at most 25% of the probability lies two or more standard deviations from the mean, at most 11.1% three or more. Compare the normal's 4.55% and 0.27%: the inequality holds for every distribution, so it must be loose for well-behaved ones.

### The theorem

The **sample mean** of $X_1, \ldots, X_n$ is $\bar X_n = \frac1n(X_1 + \cdots + X_n)$. A sequence of random variables $W_n$ **converges in probability** to a constant $c$, written $W_n \xrightarrow{\ pr\ } c$, if for every $\epsilon > 0$, $\lim_{n \to \infty}P(|W_n - c| > \epsilon) = 0$: for any tolerance, a large enough $n$ makes a miss of that size as unlikely as you please.

> **Theorem 4.8 (weak law of large numbers, WLLN)**
>
> Suppose $X_1, X_2, \ldots$ are i.i.d. (independent and identically distributed) with $E[X_i] = \mu$ and $\mathrm{Var}(X_i) = \sigma^2 < \infty$. Then $\bar X_n \xrightarrow{\ pr\ } \mu$: for every $\epsilon > 0$, $\lim_{n \to \infty}P(|\bar X_n - \mu| > \epsilon) = 0$.

**Proof.** By linearity, $E[\bar X_n] = \frac1n(n\mu) = \mu$. Independent variables are uncorrelated, so all the covariance terms in the variance of a sum vanish and $\mathrm{Var}(X_1 + \cdots + X_n) = n\sigma^2$; the factor $\frac1n$ multiplies the variance by $\frac{1}{n^2}$. Hence $\mathrm{Var}(\bar X_n) = \sigma^2/n$, the diversification formula of Section 4.8. Chebyshev's inequality applied to $\bar X_n$ gives

$$
P\big(|\bar X_n - \mu| > \epsilon\big) \le P\big(|\bar X_n - \mu| \ge \epsilon\big) \le \frac{\mathrm{Var}(\bar X_n)}{\epsilon^2} = \frac{\sigma^2}{\epsilon^2}\cdot\frac1n \longrightarrow 0 \quad (n \to \infty).
$$

That is the claim. ∎

The proof gives more than the theorem: an explicit bound, decreasing like $1/n$. In Lecture 5 the lecturer adds that the result survives even when the variance does not exist, as long as the mean does (that stronger statement is Khinchin's theorem and needs other tools). The word "weak" distinguishes convergence in probability from the *strong* law, which asserts that the sequence of sample means converges with probability 1; we will not need it.

<!-- visual:f4-4 -->

The figure compares the Chebyshev bound with the truth for fair coin flips ($\mu = 0.5$, $\sigma^2 = 0.25$) and tolerance $\epsilon = 0.1$. The bound is $0.25/(0.01n) = 25/n$; the exact probability $P(|\bar X_n - 0.5| > 0.1)$ is a binomial sum. At $n = 10$ the bound is 2.5, useless, while the truth is 0.3438; at $n = 100$ the bound is 0.25 and the truth 0.0352; at $n = 400$ the bound is 0.0625 and the truth only 0.000048. Notice that both curves go to zero, as the WLLN promises, but at very different speeds. Chebyshev's $1/n$ rate is guaranteed for every distribution; the true probability falls much faster, and the central limit theorem of the next section explains how fast.

> **Worked example 4.8: how many simulations does an option price need?**
>
> Beyond the course: *Monte Carlo pricing* estimates an expected payoff $\mu = E[g(X)]$ by simulating $n$ independent draws of $X$ (for example by the inverse-CDF method of Section 4.5) and averaging the payoffs. Suppose the payoff has standard deviation \$4, and we want the estimate within \$0.10 of $\mu$ with probability at least 95%.
>
> *Guaranteed by Chebyshev.* We need $P(|\bar X_n - \mu| \ge 0.10) \le 0.05$. The bound gives this whenever $\frac{16}{0.01\,n} \le 0.05$, that is $n \ge \frac{16}{0.0005} = 32000$.
>
> *Approximate, from the central limit theorem* (Section 4.10). $\bar X_n$ is approximately $N(\mu, 16/n)$, so the 95% error is about $1.96 \times 4/\sqrt n$. Setting $1.96 \times 4/\sqrt n \le 0.10$ gives $\sqrt n \ge 78.4$, or $n \ge 6146.3$, so 6147 simulations.
>
> Either way the error shrinks like $1/\sqrt n$: halving the tolerance to \$0.05 requires four times as many draws. Chebyshev is about five times more conservative here because it must hold even for the worst distribution with this variance.

## 4.10 The central limit theorem

### The statement

The WLLN says the sample mean concentrates at $\mu$; its deviations from $\mu$ are of size about $\sigma/\sqrt n$. What do those deviations look like when magnified by $\sqrt n$? The astonishing answer is that, whatever the distribution of the individual terms, they look normal.

> **Theorem 4.9 (central limit theorem, CLT)**
>
> Let $X_1, X_2, \ldots$ be i.i.d. random variables with $E[X_i] = 0$, $\mathrm{Var}(X_i) = \sigma^2$, and MGF $M(t) = E[e^{tX_i}]$ finite on an open interval around 0. Then $Z_n = \frac{1}{\sqrt n}\sum_{i=1}^{n}X_i$ converges in distribution to $N(0, \sigma^2)$.

For variables with a nonzero mean $\mu$, apply the theorem to $X_i - \mu$ and divide by $\sigma$: the standardized sum

$$
\frac{S_n - n\mu}{\sqrt{n\sigma^2}} = \frac{\bar X_n - \mu}{\sigma/\sqrt n}, \qquad S_n = X_1 + \cdots + X_n,
$$

converges in distribution to $N(0, 1)$. This is the form Problem Set 2 asks students to prove for a random walk with biased steps (Chapter 5 takes up that model).

### The proof, via moment-generating functions

The lecturer chooses this proof "to highlight the use of moment-generating functions". It has four steps.

**Step 1: the MGF of $Z_n$ is a power.** Using independence to split the expectation of a product,

$$
M_{Z_n}(t) = E\big[e^{tZ_n}\big] = E\Big[\prod_{i=1}^{n}e^{\frac{t}{\sqrt n}X_i}\Big] = \prod_{i=1}^{n}E\big[e^{\frac{t}{\sqrt n}X_i}\big] = \Big[M\Big(\frac{t}{\sqrt n}\Big)\Big]^n .
$$

The last step uses that the $X_i$ are identically distributed, so every factor is the same.

**Step 2: Taylor-expand $M$ near 0.** We know almost nothing about the distribution of $X_i$, only its mean and variance, but that is exactly what the first terms of the Taylor series of $M$ at 0 need: $M(0) = 1$, $M'(0) = E[X] = 0$, $M''(0) = E[X^2] = \sigma^2$. Since $M$ is twice differentiable near 0 (in fact infinitely often), Taylor's theorem gives

$$
M(s) = 1 + 0\cdot s + \frac{\sigma^2}{2}s^2 + r(s), \qquad \frac{r(s)}{s^2} \to 0 \ \text{ as } s \to 0 .
$$

The notes write the remainder as $O(s^3)$, which is also true here because $M$ has a third derivative; all the proof needs is that it is small compared with $s^2$. Put $s = t/\sqrt n$:

$$
M\Big(\frac{t}{\sqrt n}\Big) = 1 + \frac{\sigma^2t^2}{2n} + r\Big(\frac{t}{\sqrt n}\Big) = 1 + \frac{a_n}{n}, \qquad a_n = \frac{\sigma^2t^2}{2} + n\,r\Big(\frac{t}{\sqrt n}\Big).
$$

For fixed $t \neq 0$, $n\,r(t/\sqrt n) = t^2\cdot\frac{r(s)}{s^2}$ with $s = t/\sqrt n \to 0$, so $n\,r(t/\sqrt n) \to 0$ and $a_n \to \sigma^2t^2/2$. (For $t = 0$ everything equals 1.)

**Step 3: the compounding limit.** If $a_n \to a$, then $(1 + a_n/n)^n \to e^a$. The lecturer points out that this is the same limit that defines continuous compounding (Section 1.3). The proof is the same too: for large $n$, $1 + a_n/n > 0$ and

$$
n\ln\Big(1 + \frac{a_n}{n}\Big) = a_n\cdot\frac{\ln(1 + x_n)}{x_n}, \qquad x_n = \frac{a_n}{n} \to 0 ,
$$

and $\ln(1 + x)/x \to 1$ as $x \to 0$ (it is the difference quotient of $\ln$ at 1), so the logarithm tends to $a$ and, by continuity of the exponential, the power tends to $e^a$. (If some $x_n = 0$, the corresponding term is exactly $0 = a_n$, consistent with the limit.)

**Step 4: identify the limit.** Combining the steps,

$$
M_{Z_n}(t) = \Big[1 + \frac{a_n}{n}\Big]^n \longrightarrow e^{\sigma^2t^2/2} \quad \text{for every } t \text{ near } 0,
$$

and $e^{\sigma^2t^2/2}$ is the MGF of $N(0, \sigma^2)$ (Section 4.7). By the continuity theorem (Theorem 4.6, part 2), $Z_n$ converges in distribution to $N(0, \sigma^2)$. ∎

The MGF hypothesis is a convenience of this proof. With characteristic functions in place of MGFs, the same four steps prove the CLT assuming only a finite variance.

### Using the CLT, and its limits

In practice the CLT is used as an approximation for finite $n$:

$$
\bar X_n \ \overset{\text{approx}}{\sim}\ N\Big(\mu, \frac{\sigma^2}{n}\Big), \qquad S_n \ \overset{\text{approx}}{\sim}\ N(n\mu, n\sigma^2).
$$

In Lecture 5 the lecturer writes this with the arrow in quotation marks, and explains why: a limit cannot depend on $n$, so the statement is not literally a limit theorem but the way we *approximate* the distribution of a sample mean. How good is the approximation? The departure from normality is driven by skewness and kurtosis, and both fade predictably. If the $X_i$ have skewness $\gamma$ and kurtosis $\kappa$, then, writing $Y_i = X_i - \mu$, the third central moment of $S_n$ is $E[(Y_1 + \cdots + Y_n)^3] = nE[Y^3]$ (every cross term contains some $Y_i$ to the first power alone and has mean zero by independence), and the fourth is $nE[Y^4] + 3n(n - 1)\sigma^4$ (the only cross terms that survive have the form $Y_i^2Y_j^2$ with $i \neq j$, and expanding the fourth power produces $\binom{4}{2}\binom{n}{2} = 3n(n - 1)$ of them). Dividing by $(n\sigma^2)^{3/2}$ and $(n\sigma^2)^2$:

$$
\text{skewness}(S_n) = \frac{\gamma}{\sqrt n}, \qquad \text{kurtosis}(S_n) = 3 + \frac{\kappa - 3}{n} .
$$

Skewness, which fades only like $1/\sqrt n$, is usually what spoils the approximation in the tails.

A student in Lecture 5 asks whether the CLT is really used, since in finance nothing is independent and identically distributed. The lecturer's answer is that it is very useful in practice: it generalizes to independent variables with different distributions, and a quantity that is a sum of many independent or nearly uncorrelated pieces tends to be close to normal. He mentions projections of high-dimensional vectors and regression errors (Chapter 6) as examples. What the CLT cannot survive is strong *dependence*: when all the terms move together, there is no averaging out.

> **Worked example 4.9: defaults in a loan portfolio**
>
> A bank holds 400 loans, each defaulting within the year with probability 0.02, independently. The number of defaults $D$ is a sum of 400 Bernoulli variables (each 1 with probability 0.02, else 0), with mean $400 \times 0.02 = 8$, variance $400 \times 0.02 \times 0.98 = 7.84$ and standard deviation 2.8.
>
> *The bank's question.* Capital covers up to 12 defaults. What is $P(D \ge 13)$?
>
> *CLT approximation.* $D$ is approximately $N(8, 2.8^2)$. Because $D$ takes only whole-number values, $\{D \ge 13\} = \{D > 12.5\}$, and approximating at the midpoint (the *continuity correction*) gives $1 - \Phi((12.5 - 8)/2.8) = 1 - \Phi(1.6071) \approx 0.0540$. Without the correction, $1 - \Phi((13 - 8)/2.8) = 1 - \Phi(1.7857) \approx 0.0371$.
>
> *Exact answer.* The binomial distribution gives $P(D \ge 13) = \sum_{k=13}^{400}\binom{400}{k}0.02^k\,0.98^{400 - k} \approx 0.0619$.
>
> *Why the gap.* Each Bernoulli(0.02) variable is extremely skewed; its skewness is $(1 - 2p)/\sqrt{p(1 - p)} = 0.96/0.14 \approx 6.86$, so $D$ has skewness $6.86/\sqrt{400} \approx 0.343$, enough to fatten the right tail beyond what the symmetric normal allows. The CLT approximation understates the risk by about 13% even with the correction.
>
> *The bigger caveat.* If defaults are correlated, because a recession hits many borrowers at once, the variance of $D$ is far larger than 7.84 and neither the binomial nor the normal is right. Independence is the hypothesis that fails first in credit risk.

<!-- visual:i4-2 -->

The interactive shows the CLT at work. Choose the distribution of a single step, either an exponential waiting time (strongly right-skewed) or a Bernoulli variable with adjustable $p$ (discrete), and the number of terms $n$. The plot shows the exact distribution of the standardized sum $(S_n - n\mu)/\sqrt{n\sigma^2}$ against the standard normal density, with readouts of the exact $P(Z_n \le 1)$ beside $\Phi(1) = 0.8413$ and of the skewness $\gamma/\sqrt n$. For exponential steps with $n = 10$ the exact probability is 0.8446; push $n$ to 100 and it is 0.8417. For Bernoulli steps, watch the histogram bars fill in the bell curve as $n$ grows, and watch the approximation stay poor for small $p$ unless $n$ is large: it is $np(1 - p)$, not $n$ alone, that controls the quality.

## 4.11 Application: Stein's lemma and equilibrium asset prices

### From probability to prices

The second set of lecture notes, "Probability Theory for Asset Pricing", shows what this machinery buys. With nothing more than normal distributions, covariance and one integration by parts, it derives how a risk-averse investor prices a risky asset and, from there, the **capital asset pricing model** (CAPM) of Sharpe (1964) and Lintner (1965). The lecturer says the development follows the textbook of de Jong and Rindi. The key tool is a lemma about normal random variables.

### Stein's lemma

> **Theorem 4.10 (Stein's lemma)**
>
> Suppose $X$ and $Y$ are jointly normally distributed with $X \sim N(\mu, \sigma^2)$. Let $g$ be a continuous, differentiable function for which $E[g(X)(X - \mu)]$ and $E[g'(X)]$ exist and for which $g(x)f(x) \to 0$ as $x \to \pm\infty$, where $f$ is the density of $X$. Then $E[g(X)(X - \mu)] = \sigma^2\,E[g'(X)]$ and $\mathrm{Cov}[g(X), Y] = E[g'(X)]\,\mathrm{Cov}(X, Y)$.

The lecturer calls it "a curious mathematical result", abstract as stated, and Problem Set 3 (Problem 1) asks for its proof, with the hint to integrate by parts and to use the bivariate normal representation of Section 4.8.

**Proof.** *First identity.* Let $f$ be the $N(\mu, \sigma^2)$ density. Differentiating the exponent,

$$
f'(x) = -\frac{x - \mu}{\sigma^2}\,f(x), \qquad\text{so}\qquad (x - \mu)\,f(x) = -\sigma^2 f'(x).
$$

Therefore

$$
E[g(X)(X - \mu)] = \int_{-\infty}^{\infty}g(x)(x - \mu)f(x)\,dx = -\sigma^2\int_{-\infty}^{\infty}g(x)f'(x)\,dx = -\sigma^2\Big[g(x)f(x)\Big]_{-\infty}^{\infty} + \sigma^2\int_{-\infty}^{\infty}g'(x)f(x)\,dx ,
$$

integrating by parts with $u = g(x)$ and $dv = f'(x)\,dx$. The boundary term vanishes provided $g(x)f(x) \to 0$ as $x \to \pm\infty$, which holds for any $g$ growing slower than $e^{cx^2}$ for every $c > 0$, such as polynomials and exponentials. (This is the extra decay hypothesis stated in the theorem.) What remains is $\sigma^2E[g'(X)]$.

*Second identity.* By the representation of Section 4.8, $Y = a + bX + \epsilon$ with $b = \mathrm{Cov}(X, Y)/\sigma^2$ and $\epsilon$ independent of $X$. Covariance is linear in its second argument, constants contribute nothing, and $g(X)$ is independent of $\epsilon$, so

$$
\mathrm{Cov}[g(X), Y] = b\,\mathrm{Cov}[g(X), X] + \mathrm{Cov}[g(X), \epsilon] = b\,\mathrm{Cov}[g(X), X] .
$$

Also $\mathrm{Cov}[g(X), X] = E[g(X)(X - \mu)] - E[g(X)]\,E[X - \mu] = E[g(X)(X - \mu)]$ because $E[X - \mu] = 0$. By the first identity this is $\sigma^2E[g'(X)]$, and $b\sigma^2 = \mathrm{Cov}(X, Y)$. ∎

Sanity checks. With $g(x) = x$, the lemma says $\mathrm{Cov}(X, Y) = 1\cdot\mathrm{Cov}(X, Y)$. With $\mu = 0$ and $g(x) = x^3$, it says $E[X^4] = \sigma^2E[3X^2] = 3\sigma^4$, the normal kurtosis of Section 4.7. With $\mu = 0$, $\sigma = 1$ and $g(x) = e^x$, it says $E[Ze^Z] = E[e^Z] = e^{1/2}$, which agrees with differentiating the MGF: $E[Ze^{tZ}] = M_Z'(t) = te^{t^2/2}$, equal to $e^{1/2}$ at $t = 1$.

The meaning is worth stating in words. For jointly normal variables, a *nonlinear* function $g(X)$ covaries with $Y$ exactly as the *linear* function $X$ does, scaled by the average slope $E[g'(X)]$. That is what makes it useful in economics, where $g$ will be marginal utility.

### One risky asset

The setting is a one-period model, like Chapter 3's, but with a continuum of outcomes.

- At time $t_0$ an agent holds an endowment of $Q_a$ shares of a risky asset $a$ and $Q_f$ units (dollars) of a risk-free asset. The risk-free asset costs \$1 per unit and the risky asset $p_a$ per share, so initial wealth is $w_0 = Q_ap_a + Q_f$.
- At time $t_1$ the risk-free asset pays $1 + r_f$ per unit and the risky asset pays $\tilde F$ per share, where $\tilde F \sim N(\mu, \sigma^2)$. (The tilde marks a random quantity.)
- At $t_0$ the agent buys $X$ shares of the risky asset ($X < 0$ means selling), paying for them out of the risk-free holding.

End-of-period wealth is therefore

$$
\tilde w = (Q_a + X)\tilde F + (Q_f - Xp_a)(1 + r_f) .
$$

In Lecture 5 the lecturer concedes that a normal payoff is "maybe a bad assumption", since it can be negative, but treats it as useful when negative values are very unlikely.

The agent ranks outcomes by a **utility function** $U(w)$ and chooses $X$ to maximize **expected utility** $E[U(\tilde w)]$. The lecturer assumes $U'$ and $U''$ exist, with $U' > 0$ (more wealth is preferred) and typically $U'' < 0$ (each extra dollar adds less utility than the one before). A student asks why one would not simply use $U(w) = w$ and maximize expected wealth; the answer is that a linear utility puts no penalty on risk, while a concave one does.

**The first-order condition.** At an interior maximum the derivative with respect to $X$ vanishes. Differentiating under the expectation (legitimate under conditions such as $U'$ bounded, as the lecturer explains) and using $\partial\tilde w/\partial X = \tilde F - p_a(1 + r_f)$:

$$
0 = \frac{\partial}{\partial X}E[U(\tilde w)] = E\big[U'(\tilde w)\big(\tilde F - p_a(1 + r_f)\big)\big] .
$$

Write the expected product as covariance plus product of expectations, $E[AB] = \mathrm{Cov}(A, B) + E[A]E[B]$:

$$
0 = \mathrm{Cov}\big[U'(\tilde w),\ \tilde F - p_a(1 + r_f)\big] + E[U'(\tilde w)]\,E\big[\tilde F - p_a(1 + r_f)\big] .
$$

**Stein's lemma enters.** Since $\tilde w$ is a constant plus $(Q_a + X)\tilde F$, it is normal and jointly normal with $\tilde F$. Apply Theorem 4.10 with $g = U'$, "$X$" $= \tilde w$ and "$Y$" $= \tilde F - p_a(1 + r_f)$:

$$
\mathrm{Cov}\big[U'(\tilde w),\ \tilde F - p_a(1 + r_f)\big] = E[U''(\tilde w)]\,\mathrm{Cov}(\tilde w, \tilde F) = E[U''(\tilde w)]\,(Q_a + X)\,\mathrm{Var}(\tilde F) ,
$$

because subtracting a constant does not change a covariance and $\mathrm{Cov}(\tilde w, \tilde F) = (Q_a + X)\mathrm{Var}(\tilde F)$. Substituting and solving the linear equation for $p_a$:

$$
p_a = \frac{1}{1 + r_f}\Big[E(\tilde F) + \frac{E[U''(\tilde w)]}{E[U'(\tilde w)]}\,(Q_a + X)\,\mathrm{Var}(\tilde F)\Big] .
$$

The notes call this the **equilibrium price**. For a given price the equation determines the agent's demand $X$; read the other way, it gives the price at which the agent is content to hold $Q_a + X$ shares, and in an economy where this agent must hold all the shares outstanding it is the market-clearing price. Since $U'' < 0 < U'$, the ratio $E[U'']/E[U']$ is negative: the price is the discounted expected payoff *minus* a penalty for risk.

**Constant absolute risk aversion.** For the utility $U(w) = \text{constant} - e^{-Aw}$ with $A > 0$, the course's CARA example,

$$
U'(w) = Ae^{-Aw} > 0, \qquad U''(w) = -A^2e^{-Aw} = -A\,U'(w) .
$$

So $E[U''(\tilde w)] = -A\,E[U'(\tilde w)]$ exactly, whatever the distribution of $\tilde w$, and the ratio is $-A$. The price becomes

$$
p_a = \frac{1}{1 + r_f}\Big[E(\tilde F) - A\,(Q_a + X)\,\mathrm{Var}(\tilde F)\Big] .
$$

As the notes summarise, price equals discounted expected cash flow minus a risk adjustment proportional to the risk-aversion coefficient $A$, the number of shares held $Q_a + X$, and the payoff variance. (The ratio $-U''/U'$ is known in economics as the Arrow–Pratt coefficient of absolute risk aversion; CARA utility is the case where it is a constant, measured per dollar.) Dividing through gives the expected return $E[\tilde r] = (E(\tilde F) - p_a)/p_a$:

$$
E[\tilde r] = r_f + \frac{A\,(Q_a + X)\,\mathrm{Var}(\tilde F)}{p_a} ,
$$

since $(1 + r_f)p_a = E(\tilde F) - A(Q_a + X)\mathrm{Var}(\tilde F)$ gives $E(\tilde F)/p_a = 1 + r_f + A(Q_a + X)\mathrm{Var}(\tilde F)/p_a$. The expected return is the risk-free rate plus a **risk premium** that grows with risk aversion, position size and variance.

> **Worked example 4.10: pricing one risky asset with CARA utility**
>
> A share pays $\tilde F \sim N(105, 20^2)$ next year; the risk-free rate is 3%; the agent has CARA utility with $A = 0.0005$ per dollar and in equilibrium holds $Q_a + X = 50$ shares.
>
> *Risk adjustment:* $A(Q_a + X)\mathrm{Var}(\tilde F) = 0.0005 \times 50 \times 400 = 10$ dollars per share.
>
> *Price:* $p_a = (105 - 10)/1.03 = 95/1.03 \approx 92.2330$. A risk-neutral agent ($A = 0$) would pay $105/1.03 \approx 101.9417$.
>
> *Expected return:* $105/92.2330 - 1 \approx 0.138421$. Check with the formula: $0.03 + 10/92.2330 = 0.03 + 0.108421 = 0.138421$. The risk premium is about 10.8 percentage points.
>
> *Doubling the position* to 100 shares doubles the adjustment to 20 and lowers the price to $85/1.03 \approx 82.5243$: an agent asked to bear more of the same risk demands a lower price.

### Many risky assets and the CAPM

The notes then generalize, with almost the same notation, to $n$ risky assets. Endowments and purchases become vectors $\mathbf{Q} = (Q_1, \ldots, Q_n)^{\top}$ and $\mathbf{X} = (X_1, \ldots, X_n)^{\top}$, prices $\mathbf{p} = (p_{a_1}, \ldots, p_{a_n})^{\top}$, and payoffs $\tilde{\mathbf{F}} = (\tilde F_1, \ldots, \tilde F_n)^{\top}$, jointly normal with covariance matrix $\Sigma_F$. Wealth is

$$
\tilde w = (\mathbf{Q} + \mathbf{X})^{\top}\tilde{\mathbf{F}} + (Q_f - \mathbf{X}^{\top}\mathbf{p})(1 + r_f),
$$

which is normal because it is a linear combination of jointly normal variables plus a constant. There is one first-order condition per asset, $0 = E[U'(\tilde w)(\tilde F_i - p_{a_i}(1 + r_f))]$, and the same two steps (covariance split, then Stein's lemma) give

$$
p_{a_i} = \frac{1}{1 + r_f}\Big[E(\tilde F_i) + \frac{E[U''(\tilde w)]}{E[U'(\tilde w)]}\,\mathrm{Cov}(\tilde w, \tilde F_i)\Big], \qquad \mathrm{Cov}(\tilde w, \tilde F_i) = \big[\Sigma_F(\mathbf{Q} + \mathbf{X})\big]_i .
$$

What matters for asset $i$ is now its *covariance with total wealth*, not its own variance.

**Returns.** Define the return $\tilde r_i = (\tilde F_i - p_{a_i})/p_{a_i}$ and write $\lambda = -E[U''(\tilde w)]/E[U'(\tilde w)] > 0$. Rearranging as in the one-asset case, $E(\tilde F_i)/p_{a_i} = 1 + r_f + \lambda\,\mathrm{Cov}(\tilde w, \tilde F_i)/p_{a_i}$, and since $\tilde r_i = \tilde F_i/p_{a_i} - 1$ we have $\mathrm{Cov}(\tilde w, \tilde F_i)/p_{a_i} = \mathrm{Cov}(\tilde w, \tilde r_i)$. Hence

$$
E[\tilde r_i] = r_f + \lambda\,\mathrm{Cov}(\tilde w, \tilde r_i) \qquad (= r_f + A\,\mathrm{Cov}(\tilde w, \tilde r_i) \text{ for CARA}).
$$

**The market portfolio.** Now assume zero initial endowment of risky assets, $\mathbf{Q} = \mathbf{0}$, and let $\mathbf{X}$ be the equilibrium investment, which plays the role of the **market portfolio**. Its payoff and price are $\tilde F_m = \sum_i X_i\tilde F_i$ and $p_m = \sum_i X_ip_{a_i}$, and its return is

$$
\tilde r_m = \frac{\tilde F_m - p_m}{p_m} = \sum_{i=1}^{n}\frac{X_ip_{a_i}}{p_m}\cdot\frac{\tilde F_i - p_{a_i}}{p_{a_i}} = \sum_{i=1}^{n}\omega_i\,\tilde r_i, \qquad \omega_i = \frac{X_ip_{a_i}}{p_m}, \quad \sum_i\omega_i = 1 .
$$

(The notes write the value weights as $\mu_i$; we use $\omega_i$ to avoid a clash with means.) With $\mathbf{Q} = \mathbf{0}$, wealth is $\tilde w = \tilde F_m + \text{constant} = p_m(1 + \tilde r_m) + \text{constant}$, so $\mathrm{Cov}(\tilde w, \tilde r_i) = p_m\,\mathrm{Cov}(\tilde r_m, \tilde r_i)$ and

$$
E[\tilde r_i] - r_f = \lambda\,p_m\,\mathrm{Cov}(\tilde r_m, \tilde r_i) .
$$

**Eliminating the unobservable $\lambda$.** Average this equation with weights $\omega_i$. On the left, $\sum\omega_iE[\tilde r_i] - r_f = E[\tilde r_m] - r_f$. On the right, linearity of covariance gives $\lambda p_m\,\mathrm{Cov}(\tilde r_m, \sum\omega_i\tilde r_i) = \lambda p_m\,\mathrm{Var}(\tilde r_m)$. So

$$
\lambda = \frac{E[\tilde r_m] - r_f}{p_m\,\mathrm{Var}(\tilde r_m)},
$$

and substituting back,

$$
E[\tilde r_i] - r_f = \frac{\mathrm{Cov}(\tilde r_m, \tilde r_i)}{\mathrm{Var}(\tilde r_m)}\big(E[\tilde r_m] - r_f\big) = \beta_i\big(E[\tilde r_m] - r_f\big), \qquad \beta_i = \frac{\mathrm{Cov}(\tilde r_i, \tilde r_m)}{\mathrm{Var}(\tilde r_m)} .
$$

This is the **security market line**: writing $R_i = E[\tilde r_i]$ and $R_m = E[\tilde r_m]$,

$$
R_i = r_f + \beta_i\,(R_m - r_f) .
$$

Turning it back into prices with $p_{a_i} = E[\tilde F_i]/(1 + E[\tilde r_i])$ gives the notes' last formula,

$$
p_{a_i} = \frac{E[\tilde F_i]}{1 + r_f + \beta_i\big(E[\tilde r_m] - r_f\big)} :
$$

discount the expected payoff at the risk-free rate plus a premium proportional to beta. The lecturer stresses two readings. In this model the *only* way to earn a higher expected return is to have a higher beta, so a stock's own variance is not rewarded, only the part that moves with the market. And $\beta_i$ is the slope of the regression of the asset's excess return on the market's excess return (compare $b$ in Worked example 4.7), which is how Chapter 6 estimates and tests the CAPM.

> **Worked example 4.11: a two-asset CAPM economy**
>
> Two risky assets have jointly normal payoffs with $E[\tilde{\mathbf F}] = (55, 32)$ and $\Sigma_F = \begin{bmatrix} 100 & 20\\ 20 & 25\end{bmatrix}$ (standard deviations 10 and 5, correlation 0.4). The market portfolio is $\mathbf{X} = (100, 200)$ shares, the risk-free rate is 2%, and the agent has CARA utility with $A = 0.0002$.
>
> *Covariances with wealth:* $\Sigma_F\mathbf{X} = (100 \cdot 100 + 20 \cdot 200,\ 20 \cdot 100 + 25 \cdot 200) = (14000, 7000)$.
>
> *Prices:* $p_1 = (55 - 0.0002 \times 14000)/1.02 = 52.2/1.02 \approx 51.1765$ and $p_2 = (32 - 1.4)/1.02 = 30.6/1.02 = 30$.
>
> *Expected returns:* $R_1 = 55/51.1765 - 1 \approx 0.074713$ and $R_2 = 32/30 - 1 \approx 0.066667$.
>
> *Market portfolio:* $p_m = 100 \times 51.1765 + 200 \times 30 \approx 11117.6471$, weights $\omega \approx (0.4603, 0.5397)$, and $R_m = 0.4603 \times 0.074713 + 0.5397 \times 0.066667 \approx 0.070370$.
>
> *Betas.* $\mathrm{Cov}(\tilde F_i, \tilde F_m) = (\Sigma_F\mathbf{X})_i$ and $\mathrm{Var}(\tilde F_m) = \mathbf{X}^{\top}\Sigma_F\mathbf{X} = 100 \times 14000 + 200 \times 7000 = 2{,}800{,}000$. Dividing payoffs by prices to get returns, $\beta_i = \mathrm{Cov}(\tilde F_i, \tilde F_m)\,p_m/(p_i\,\mathrm{Var}(\tilde F_m))$, so $\beta_1 = 14000 \times 11117.6471/(51.1765 \times 2.8 \times 10^6) \approx 1.086207$ and $\beta_2 = 7000 \times 11117.6471/(30 \times 2.8 \times 10^6) \approx 0.926471$. The value-weighted average beta is $0.4603 \times 1.0862 + 0.5397 \times 0.9265 = 1$, as it must be for the market itself.
>
> *Security market line check:* $0.02 + 1.086207 \times 0.050370 \approx 0.074713 = R_1$ and $0.02 + 0.926471 \times 0.050370 \approx 0.066667 = R_2$. And $\lambda = (R_m - r_f)/(p_m\mathrm{Var}(\tilde r_m)) = 0.050370/(11117.6471 \times 0.022653) \approx 0.0002 = A$, recovering the risk aversion we started with.

### Stein's lemma with stochastic volatility

The CAPM derivation leaned on normality at the crucial step. Real returns are fat-tailed (Section 4.3). Problem Set 3 (Problem 2) introduces the extension of Gron, Jorgensen and Polson, who model fat tails through **stochastic volatility**: conditionally on a random variance level $V > 0$ with density $p(V)$, the return is normal,

$$
X \mid V \sim N(\mu, \sigma^2V), \qquad p(X) = \int_0^{\infty}p(X \mid V)\,p(V)\,dV .
$$

The marginal distribution of $X$ is a *mixture* of normals with different variances, and the problem set states that it has heavy tails. We can measure how heavy with the laws of Section 4.8. Since $E[X \mid V] = \mu$ does not depend on $V$, the law of total variance gives $\mathrm{Var}(X) = E[\sigma^2V] + \mathrm{Var}(\mu) = \sigma^2E[V]$. By iterated expectations and the normal fourth moment, $E[(X - \mu)^4] = E\big[3(\sigma^2V)^2\big] = 3\sigma^4E[V^2]$. Hence

$$
\kappa_X = \frac{3\sigma^4E[V^2]}{\sigma^4(E[V])^2} = 3\,\frac{E[V^2]}{(E[V])^2} \ \ge\ 3,
$$

with equality only if $V$ is constant, because $E[V^2] - (E[V])^2 = \mathrm{Var}(V) \ge 0$. Any genuine randomness in volatility makes the returns leptokurtic.

The extension of Stein's lemma replaces the ordinary expectation of $g'$ by an expectation under a **size-biased** volatility density

$$
q(V) = \frac{V\,p(V)}{E[V]}, \qquad 0 < E[V] < \infty,
$$

which tilts probability towards high-volatility states. Let $E^Q$ denote expectation when $V$ has density $q$ and $X \mid V$ is still $N(\mu, \sigma^2V)$. The theorem quoted in the problem set states that

$$
\mathrm{Cov}[g(X), X] = E^Q[g'(X)]\,\mathrm{Var}[X] .
$$

The proof applies Stein's lemma *conditionally on $V$*, where $X$ is normal, and then averages over $V$; Exercise 18 asks you to justify each step, following the problem set.

> **Worked example 4.12: two volatility regimes**
>
> Let $V$ equal 0.5 or 2 with probability $\tfrac12$ each (a calm and a turbulent regime), $\mu = 0$, $\sigma^2 = 0.04$, and take $g(x) = x^3$.
>
> *Moments of $V$:* $E[V] = 1.25$, $E[V^2] = (0.25 + 4)/2 = 2.125$. So $\mathrm{Var}(X) = 0.04 \times 1.25 = 0.05$ and $\kappa_X = 3 \times 2.125/1.5625 = 4.08$.
>
> *Left side:* $\mathrm{Cov}(X^3, X) = E[X^4] = 3\sigma^4E[V^2] = 3 \times 0.0016 \times 2.125 = 0.0102$.
>
> *Size-biased weights:* $q(0.5) = 0.5 \times 0.5/1.25 = 0.2$ and $q(2) = 2 \times 0.5/1.25 = 0.8$; they sum to 1. Under $Q$, $E^Q[V] = 0.2 \times 0.5 + 0.8 \times 2 = 1.7$.
>
> *Right side:* $g'(x) = 3x^2$ and $E^Q[3X^2] = 3\sigma^2E^Q[V] = 0.12 \times 1.7 = 0.204$, so $E^Q[g'(X)]\,\mathrm{Var}(X) = 0.204 \times 0.05 = 0.0102$. The two sides agree.
>
> *The naive answer.* Treating $X$ as if it were normal with the same variance would give $E[3X^2]\,\mathrm{Var}(X) = 3 \times 0.05 \times 0.05 = 0.0075$, about 26% too small. In the pricing formula, where $g = U'$, the size-biasing means investors weight turbulent states more heavily than their probability alone suggests.

The problem set notes that Gron, Jorgensen and Polson use this result to study optimal portfolios and equilibrium prices under stochastic volatility, connecting it with the classical Samuelson–Merton portfolio results. For us it is the end of a chain: the change-of-variables theorem, conditional expectation and the normal integration by parts combine into a statement about how risk is priced when volatility itself is uncertain.

## 4.12 Exercises

1. **(Concept)** Classify each random variable as discrete, continuous or mixed, and justify your answer: (a) the number of trades in a stock during the next minute; (b) the waiting time until the next trade; (c) the payoff at expiry of a call option with strike \$100 on a share whose price is lognormal; (d) the amount received at maturity on a bond with face value \$100 that defaults with probability 0.1, with a recovery uniform on \$20 to \$60 after default; (e) the indicator that an index falls more than 5% this week. Then explain why a density may exceed 1 while a probability mass function may not.
2. **(Computation)** For the bond of Exercise 1(d), let $V$ be the amount received. (a) Find $F_V(30)$, $F_V(60)$, $F_V(99)$ and $F_V(100)$, and sketch $F_V$. (b) Find $P(V \le 40)$. (c) Find $E[V]$, $\mathrm{Var}(V)$ and the standard deviation.
3. **(Computation)** (Adapted from Problem Set 2.) A price moves by one tick up with probability $p$, stays put with probability $1 - p - q$, and moves one tick down with probability $q$; let $X \in \{+1, 0, -1\}$ be the move. (a) Find the MGF $M_X(t)$. (b) Use it to find the mean and variance of $X$. (c) For $p = 0.40$ and $q = 0.35$ compute the mean, variance and skewness, and explain the sign of the skewness.
4. **(Proof)** Let $X$ have mean $\mu$, standard deviation $\sigma > 0$, skewness $\gamma$ and kurtosis $\kappa$, and let $Y = a + bX$ with $b \neq 0$. Prove that $Y$ has skewness $\gamma$ if $b > 0$ and $-\gamma$ if $b < 0$, and kurtosis $\kappa$ in both cases. What does this say about the return of a short position compared with a long one?
5. **(Computation)** A monthly return is modelled as $R \sim N(0.01, 0.05^2)$. Find (a) $P(R < 0)$; (b) $P(R < -0.10)$; (c) the 5% quantile of $R$; (d) $P(-0.04 < R < 0.06)$.
6. **(Proof)** Show that the $N(\mu, \sigma^2)$ density has its unique maximum at $x = \mu$ and its inflection points at $x = \mu \pm \sigma$.
7. **(Derivation)** (a) Prove the change-of-variables formula for a strictly *decreasing* differentiable $g$: $f_Y(y) = f_X(h(y))\,|h'(y)|$. (b) Let $S$, the dollar price of one euro a year from now, be lognormal$(0.08, 0.1^2)$. Use (a) to show that $1/S$, the euro price of one dollar, is lognormal$(-0.08, 0.1^2)$, and confirm this directly from $\ln(1/S) = -\ln S$. (c) Compute $E[S]$, $E[1/S]$ and $1/E[S]$, and comment.
8. **(Proof and application)** (a) Let $U$ be uniform on $(0, 1)$ and let $F$ be a continuous, strictly increasing CDF. Prove that $X = F^{-1}(U)$ has CDF $F$. (b) The waiting time until the next order is exponential with rate 2 per second, $F(x) = 1 - e^{-2x}$ for $x \ge 0$. Find $F^{-1}$ and the simulated waiting times produced by $U = 0.3$ and $U = 0.9$. (c) Show by an example that Theorem 4.2 fails if $F$ has a jump.
9. **(Derivation and computation)** (Adapted from Problem Set 2.) Let $X$ be lognormal$(\mu, \sigma^2)$ with mean $\mu^{\ast}$ and standard deviation $\sigma^{\ast}$. (a) Using only the normal MGF, prove $\mu^{\ast} = e^{\mu + \sigma^2/2}$ and $(\sigma^{\ast})^2 = (\mu^{\ast})^2(e^{\sigma^2} - 1)$. (b) Invert these formulas: express $\sigma^2$ and $\mu$ in terms of $\mu^{\ast}$ and $\sigma^{\ast}$. (c) A one-year growth factor has mean 1.08 and standard deviation 0.20. Find the lognormal parameters, the median, and the probability of losing money.
10. **(Computation)** (Adapted from Problem Set 2.) A share's total return over $t$ years is lognormal with $\mu = t\ln(1.15)$ and $\sigma = \sqrt t\,\ln(1.3)$. Find the mean and standard deviation of the total return for $t = 1/12$, $3/12$ and $1$. Why is the one-year mean larger than 1.15?
11. **(Derivation)** (a) For lognormal $X$, derive the expected payoff of a put option, $E[(K - X)^+] = K\,\Phi\big(\frac{\ln K - \mu}{\sigma}\big) - e^{\mu + \sigma^2/2}\,\Phi\big(\frac{\ln K - \mu}{\sigma} - \sigma\big)$. (b) Show that for *any* $X$ with finite mean, $E[(X - K)^+] - E[(K - X)^+] = E[X] - K$. (c) Check (a) and (b) numerically for the lognormal of Worked example 4.5.
12. **(Computation)** (Adapted from Problem Set 2.) For the share of Exercise 10 with initial price $S_0 = 100$ dollars, compute the expected payoff of a call option expiring at $T = 1/12$, $3/12$ and $1$ year, for strikes $K = \$100$ (at the money) and $K = \$120$ (out of the money). Comment on the effect of increasing the time to expiration.
13. **(Derivation)** (The two exercises of the Lecture 4 notes.) (a) Show that every normal distribution has kurtosis 3. (b) Show that the lognormal$(\mu, \sigma^2)$ distribution has skewness $(e^{\sigma^2} + 2)\sqrt{e^{\sigma^2} - 1}$, and evaluate it for $\sigma = 0.1$, $0.4$ and $1$.
14. **(Computation)** (a) From the MGF $(1 - 2t)^{-n/2}$, find the mean and variance of a $\chi^2_n$ random variable. (b) Show with MGFs that if $V_1 \sim \chi^2_m$ and $V_2 \sim \chi^2_n$ are independent, then $V_1 + V_2 \sim \chi^2_{m+n}$.
15. **(Concept and computation)** (a) Let $X \sim N(0, 1)$ and $Y = X^2$. Show that $\mathrm{Cov}(X, Y) = 0$, and show that $X$ and $Y$ are not independent by comparing $P(X > 1, Y > 1)$ with $P(X > 1)P(Y > 1)$. (b) In the setting of Worked example 4.7, find the probability that the stock has a negative return given that the market returned $-10\%$.
16. **(Application)** Daily returns of a stock are i.i.d. with mean 0.0004 and standard deviation 0.012. How many days of data are needed for the sample mean to be within 0.0002 of the true mean with probability at least 95%: (a) guaranteed by Chebyshev's inequality; (b) approximately, by the CLT? Convert (b) to years of 252 trading days and comment.
17. **(Application)** (a) A share pays $\tilde F \sim N(60, 12^2)$; the risk-free rate is 4%; a CARA agent with $A = 0.002$ holds 25 shares in equilibrium. Find the price, the expected return and the risk premium. (b) What is the price if the agent must hold 50 shares? (c) In a CAPM economy with $r_f = 3\%$ and $E[\tilde r_m] = 9\%$, find the expected returns of stocks with betas 0.8 and 1.3, and the price of the second stock if its expected payoff next year is \$50.
18. **(Proof)** (Adapted from Problem Set 3.) In the stochastic-volatility model $X \mid V \sim N(\mu, \sigma^2V)$ with $V > 0$ and $0 < E[V] < \infty$: (a) show that $q(V) = Vp(V)/E[V]$ is a probability density on $(0, \infty)$; (b) prove $\mathrm{Cov}[g(X), X] = E[g(X)(X - E[X])]$; (c) explain why $E[g(X)(X - E[X])] = E_V\{E_{X \mid V}[g(X)(X - E[X])]\}$ follows from the law of iterated expectations; (d) prove that $E_{X \mid V}[g(X)(X - E[X])] = E_{X \mid V}[g(X)(X - E[X \mid V])]$; (e) apply Stein's lemma conditionally to show $\mathrm{Cov}[g(X), X] = E\big[g'(X)\,\tfrac{V}{E[V]}\big]\,\sigma^2E[V]$, and explain why this is the theorem $\mathrm{Cov}[g(X), X] = E^Q[g'(X)]\,\mathrm{Var}[X]$. (f) For $V = 1$ with probability 0.9 and $V = 10$ with probability 0.1, compute the kurtosis of $X$ and the size-biased probabilities.

### Solutions

> **Solution 4.1**
>
> (a) Discrete: a count takes values $0, 1, 2, \ldots$. (b) Continuous: a waiting time can be any positive real number. (c) Mixed: the payoff is exactly 0 whenever the price ends at or below \$100, an event of positive probability, and otherwise it takes a continuum of positive values. (d) Mixed: there is a heap of probability 0.9 at exactly \$100 and a continuous spread of probability 0.1 over $[20, 60]$. (e) Discrete: an indicator takes only the values 0 and 1 (a Bernoulli variable).
>
> A pmf value is a probability, $f_X(x) = P(X = x) \le 1$. A density value is a probability *per unit length*: $P(x \le X \le x + dx) \approx f_X(x)\,dx$. If the distribution is concentrated on a short interval, the density must be large there for the area to reach 1; for instance the uniform distribution on $[0, 0.5]$ has density 2.

> **Solution 4.2**
>
> On default (probability 0.1) the recovery is uniform on $[20, 60]$, so its density there is $0.1/40 = 0.0025$ per dollar.
>
> (a) $F_V(30) = 0.0025 \times (30 - 20) = 0.025$. $F_V(60) = 0.1$ (all the default probability). $F_V(99) = 0.1$ (no probability between 60 and 100). $F_V(100) = 0.1 + 0.9 = 1$. The graph is 0 up to 20, a ramp to 0.1 at 60, flat to 100, a jump of 0.9 at 100, then flat at 1.
>
> (b) $P(V \le 40) = 0.0025 \times 20 = 0.05$.
>
> (c) $E[V] = 0.9 \times 100 + \int_{20}^{60}v \times 0.0025\,dv = 90 + 0.0025 \times \tfrac{3600 - 400}{2} = 90 + 4 = 94$. $E[V^2] = 0.9 \times 10000 + \int_{20}^{60}v^2 \times 0.0025\,dv = 9000 + 0.0025 \times \tfrac{216000 - 8000}{3} = 9000 + 173.333 = 9173.333$. So $\mathrm{Var}(V) = 9173.333 - 94^2 = 9173.333 - 8836 = 337.333$ and the standard deviation is $\sqrt{337.333} \approx 18.37$ dollars.

> **Solution 4.3**
>
> (a) $M_X(t) = E[e^{tX}] = pe^{t} + (1 - p - q)e^{0} + qe^{-t} = pe^t + 1 - p - q + qe^{-t}$.
>
> (b) $M_X'(t) = pe^t - qe^{-t}$ and $M_X''(t) = pe^t + qe^{-t}$. So $E[X] = M_X'(0) = p - q$, $E[X^2] = M_X''(0) = p + q$, and $\mathrm{Var}(X) = p + q - (p - q)^2$.
>
> (c) $\mu = 0.05$ and $\mathrm{Var}(X) = 0.75 - 0.0025 = 0.7475$. Since $M_X'''(t) = pe^t - qe^{-t}$, $E[X^3] = p - q = 0.05$. The third central moment is $E[X^3] - 3\mu E[X^2] + 2\mu^3 = 0.05 - 3(0.05)(0.75) + 2(0.000125) = 0.05 - 0.1125 + 0.00025 = -0.06225$. (Directly: deviations $0.95$, $-0.05$, $-1.05$ with probabilities $0.40$, $0.25$, $0.35$ give $0.34295 - 0.00003 - 0.40517 = -0.06225$.) The skewness is $-0.06225/0.7475^{3/2} = -0.06225/0.646274 \approx -0.0963$. The mean is positive because up-moves are more likely, but the down-move lies further from the mean ($1.05$ below it against $0.95$ above for the up-move), and cubing makes that larger deviation dominate.

> **Solution 4.4**
>
> $E[Y] = a + b\mu$ and $\mathrm{sd}(Y) = |b|\sigma$, so $\frac{Y - E[Y]}{\mathrm{sd}(Y)} = \frac{b(X - \mu)}{|b|\sigma} = s\,Z$, where $Z = (X - \mu)/\sigma$ and $s = b/|b|$ is $+1$ or $-1$.
>
> Skewness of $Y$: $E[(sZ)^3] = s^3E[Z^3] = s\gamma$, which is $\gamma$ for $b > 0$ and $-\gamma$ for $b < 0$.
>
> Kurtosis of $Y$: $E[(sZ)^4] = s^4E[Z^4] = \kappa$, since $s^4 = 1$.
>
> A short position has return $-R$ ($b = -1$): it has the same kurtosis as the long position but the opposite skewness. A long stock position with a long right tail becomes a short position with a long *left* tail, which is why short sellers fear sudden rallies. Changing units (say to percentages, $b = 100$) changes neither number.

> **Solution 4.5**
>
> Standardize with $\mu = 0.01$, $\sigma = 0.05$.
>
> (a) $P(R < 0) = \Phi((0 - 0.01)/0.05) = \Phi(-0.2) \approx 0.4207$.
>
> (b) $P(R < -0.10) = \Phi(-0.11/0.05) = \Phi(-2.2) \approx 0.0139$.
>
> (c) $q = 0.01 + 0.05\,\Phi^{-1}(0.05) = 0.01 - 0.05 \times 1.644854 \approx -0.0722$, a monthly loss of about 7.2%.
>
> (d) The interval is $\mu \pm \sigma$, so the probability is $\Phi(1) - \Phi(-1) \approx 0.6827$.

> **Solution 4.6**
>
> Write $f(x) = C e^{-(x - \mu)^2/(2\sigma^2)}$ with $C = 1/(\sigma\sqrt{2\pi}) > 0$. By the chain rule
>
> $f'(x) = -\frac{x - \mu}{\sigma^2}f(x)$.
>
> Since $f(x) > 0$ everywhere, $f'(x) > 0$ for $x < \mu$ and $f'(x) < 0$ for $x > \mu$: $f$ increases up to $\mu$ and decreases after it, so $x = \mu$ is the unique maximum.
>
> Differentiate again with the product rule:
>
> $f''(x) = -\frac{1}{\sigma^2}f(x) - \frac{x - \mu}{\sigma^2}f'(x) = -\frac{1}{\sigma^2}f(x) + \frac{(x - \mu)^2}{\sigma^4}f(x) = \frac{f(x)}{\sigma^4}\big[(x - \mu)^2 - \sigma^2\big]$.
>
> The bracket is negative for $|x - \mu| < \sigma$ and positive for $|x - \mu| > \sigma$, and $f(x)/\sigma^4 > 0$. So $f''$ changes sign exactly at $x = \mu \pm \sigma$: these are the inflection points.

> **Solution 4.7**
>
> (a) If $g$ is strictly decreasing with inverse $h$, then $g(x) \le y$ exactly when $x \ge h(y)$ (applying a decreasing function reverses inequalities). For continuous $X$, $F_Y(y) = P(X \ge h(y)) = 1 - F_X(h(y))$. Differentiating, $f_Y(y) = -f_X(h(y))\,h'(y)$. Because $h$ is decreasing, $h'(y) \le 0$, so $-h'(y) = |h'(y)|$ and $f_Y(y) = f_X(h(y))\,|h'(y)|$.
>
> (b) $g(s) = 1/s$ is decreasing on $(0, \infty)$ with $h(y) = 1/y$ and $|h'(y)| = 1/y^2$. With $f_S(s) = \frac{1}{s\sigma\sqrt{2\pi}}e^{-(\ln s - \mu)^2/(2\sigma^2)}$,
>
> $f_Y(y) = f_S(1/y)\cdot\frac{1}{y^2} = \frac{y}{\sigma\sqrt{2\pi}}e^{-(-\ln y - \mu)^2/(2\sigma^2)}\cdot\frac{1}{y^2} = \frac{1}{y\sigma\sqrt{2\pi}}e^{-(\ln y + \mu)^2/(2\sigma^2)}$,
>
> the lognormal$(-\mu, \sigma^2)$ density. Directly: $\ln(1/S) = -\ln S \sim N(-\mu, \sigma^2)$ by the linear-transformation corollary with $b = -1$. With $\mu = 0.08$, $\sigma = 0.1$: $1/S$ is lognormal$(-0.08, 0.01)$.
>
> (c) $E[S] = e^{0.08 + 0.005} = e^{0.085} \approx 1.0887$, $E[1/S] = e^{-0.08 + 0.005} = e^{-0.075} \approx 0.9277$, and $1/E[S] = e^{-0.085} \approx 0.9185$. So $E[1/S] > 1/E[S]$: the expected euro price of a dollar is not the reciprocal of the expected dollar price of a euro. Both currencies' holders can "expect" to gain from the same forward rate. Beyond the course, this is known as Siegel's paradox; it is an instance of Jensen's inequality for the convex function $1/s$, and it is one more reason why expectations under real-world probabilities are not prices.

> **Solution 4.8**
>
> (a) $F^{-1}$ is increasing, so $F^{-1}(U) \le x$ exactly when $U \le F(x)$ (apply $F$ to both sides). Hence $P(X \le x) = P(U \le F(x)) = F(x)$, because $P(U \le u) = u$ for $u \in [0, 1]$.
>
> (b) Solve $u = 1 - e^{-2x}$: $e^{-2x} = 1 - u$, so $F^{-1}(u) = -\tfrac12\ln(1 - u)$. For $U = 0.3$: $-\tfrac12\ln 0.7 \approx 0.1783$ seconds. For $U = 0.9$: $-\tfrac12\ln 0.1 \approx 1.1513$ seconds. Large uniforms map to long waits, as they should.
>
> (c) Let $X$ be Bernoulli with $P(X = 0) = P(X = 1) = \tfrac12$. Then $F(0) = \tfrac12$ and $F(1) = 1$, so $F(X)$ takes only the values $\tfrac12$ and 1, each with probability $\tfrac12$. It is not uniform; for example $P(F(X) \le 0.4) = 0 \neq 0.4$.

> **Solution 4.9**
>
> (a) Write $X = e^{Y}$ with $Y \sim N(\mu, \sigma^2)$ and $M_Y(t) = e^{\mu t + \sigma^2t^2/2}$. Then $\mu^{\ast} = E[e^{Y}] = M_Y(1) = e^{\mu + \sigma^2/2}$, and $E[X^2] = E[e^{2Y}] = M_Y(2) = e^{2\mu + 2\sigma^2}$. So $(\sigma^{\ast})^2 = e^{2\mu + 2\sigma^2} - e^{2\mu + \sigma^2} = e^{2\mu + \sigma^2}(e^{\sigma^2} - 1) = (\mu^{\ast})^2(e^{\sigma^2} - 1)$.
>
> (b) From (a), $e^{\sigma^2} = 1 + (\sigma^{\ast}/\mu^{\ast})^2$, so $\sigma^2 = \ln\big(1 + (\sigma^{\ast}/\mu^{\ast})^2\big)$, and then $\mu = \ln\mu^{\ast} - \sigma^2/2$.
>
> (c) $(0.20/1.08)^2 \approx 0.034294$, so $\sigma^2 = \ln 1.034294 \approx 0.033719$ and $\sigma \approx 0.1836$. Then $\mu = \ln 1.08 - 0.016859 \approx 0.076961 - 0.016859 = 0.060102$. The median is $e^{0.060102} \approx 1.0619$, below the mean 1.08. The probability of losing money is $P(X < 1) = \Phi(-\mu/\sigma) = \Phi(-0.3273) \approx 0.3717$.

> **Solution 4.10**
>
> Mean $= e^{\mu + \sigma^2/2}$ and standard deviation $=$ mean $\times\sqrt{e^{\sigma^2} - 1}$, with $\ln 1.15 \approx 0.139762$ and $\ln 1.3 \approx 0.262364$.
>
> $t = 1/12$: $\mu \approx 0.011647$, $\sigma \approx 0.262364/\sqrt{12} \approx 0.075738$, $\sigma^2 \approx 0.005736$. Mean $e^{0.014515} \approx 1.0146$; standard deviation $1.0146 \times \sqrt{0.005753} \approx 0.0770$.
>
> $t = 3/12$: $\mu \approx 0.034940$, $\sigma \approx 0.131182$, $\sigma^2 \approx 0.017209$. Mean $\approx 1.0445$; standard deviation $\approx 0.1376$.
>
> $t = 1$: $\mu \approx 0.139762$, $\sigma \approx 0.262364$, $\sigma^2 \approx 0.068835$. Mean $\approx 1.1903$; standard deviation $\approx 0.3177$.
>
> The median one-year total return is $e^{\mu} = 1.15$ exactly; the mean exceeds it by the factor $e^{\sigma^2/2} = e^{0.034418} \approx 1.0350$, the lognormal "volatility bonus". Note also that the mean grows roughly linearly in $t$ but the standard deviation roughly like $\sqrt t$, so risk dominates at short horizons.

> **Solution 4.11**
>
> (a) Write $X = e^{\mu + \sigma Z}$ and $c = (\ln K - \mu)/\sigma$; $K > X$ exactly when $Z < c$. So $E[(K - X)^+] = K\,P(Z < c) - E[e^{\mu + \sigma Z}\mathbf{1}\{Z < c\}]$. The first term is $K\Phi(c)$. For the second, completing the square as in Corollary 4.5, $\int_{-\infty}^{c}e^{\mu + \sigma z}\varphi(z)\,dz = e^{\mu + \sigma^2/2}\int_{-\infty}^{c}\varphi(z - \sigma)\,dz = e^{\mu + \sigma^2/2}\Phi(c - \sigma)$. This is the stated formula.
>
> (b) For every real number $a$, $a^+ - (-a)^+ = a$: if $a \ge 0$ the left side is $a - 0$, and if $a < 0$ it is $0 - (-a)$. With $a = X - K$, $(X - K)^+ - (K - X)^+ = X - K$. Taking expectations (both payoffs have finite mean because $X$ does) gives $E[(X - K)^+] - E[(K - X)^+] = E[X] - K$. No distributional assumption is needed. This is the expectation form of put–call parity.
>
> (c) With $\mu = \ln 100 + 0.02$, $\sigma = 0.15$, $K = 110$: $c \approx 0.502068$, $\Phi(c) \approx 0.692190$, $\Phi(c - \sigma) \approx 0.637606$. Put: $110 \times 0.692190 - 103.1743 \times 0.637606 \approx 76.1409 - 65.7846 = 10.3563$. Parity: $3.5306 - 10.3563 = -6.8257$, and $E[X] - K = 103.1743 - 110 = -6.8257$.

> **Solution 4.12**
>
> The price at $T$ is $100X$, lognormal with log-mean $\ln 100 + \mu$ and log-volatility $\sigma$ (from Exercise 10). Corollary 4.5 gives $E[(100X - K)^+] = 100\,e^{\mu + \sigma^2/2}\Phi(d_1) - K\Phi(d_2)$ with $d_2 = (\ln(100/K) + \mu)/\sigma$ and $d_1 = d_2 + \sigma$.
>
> $T = 1/12$, $K = 100$: $d_2 \approx 0.1538$, $d_1 \approx 0.2295$; payoff $\approx 101.4621 \times 0.590766 - 100 \times 0.561108 \approx 3.8296$.
>
> $T = 1/12$, $K = 120$: $d_2 \approx -2.2535$, $d_1 \approx -2.1777$; payoff $\approx 101.4621 \times 0.014712 - 120 \times 0.012114 \approx 0.0390$.
>
> $T = 3/12$, $K = 100$: $d_2 \approx 0.2664$, $d_1 \approx 0.3975$; payoff $\approx 104.4507 \times 0.654513 - 100 \times 0.605016 \approx 7.8628$.
>
> $T = 3/12$, $K = 120$: $d_2 \approx -1.1235$, $d_1 \approx -0.9923$; payoff $\approx 104.4507 \times 0.160525 - 120 \times 0.130616 \approx 1.0930$.
>
> $T = 1$, $K = 100$: $d_2 \approx 0.5327$, $d_1 \approx 0.7951$; payoff $\approx 119.0269 \times 0.786712 - 100 \times 0.702880 \approx 23.3520$.
>
> $T = 1$, $K = 120$: $d_2 \approx -0.1622$, $d_1 \approx 0.1001$; payoff $\approx 119.0269 \times 0.539887 - 120 \times 0.435568 \approx 11.9929$.
>
> Longer expiries raise the expected payoff for both strikes, for two reasons: the price drifts upward (the mean grows with $t$) and the spread widens (like $\sqrt t$), and a call gains from spread because its downside is capped at zero. The effect is proportionally far larger for the out-of-the-money call, whose value rises from almost nothing at one month to about \$12 at one year: it pays only if a large move happens, and large moves need time.

> **Solution 4.13**
>
> (a) Kurtosis is unchanged by $X \mapsto (X - \mu)/\sigma$ (Exercise 4), so it suffices to treat $Z \sim N(0, 1)$, for which $\kappa = E[Z^4]$. From $M_Z(t) = e^{t^2/2} = 1 + \frac{t^2}{2} + \frac{t^4}{8} + \cdots$, the coefficient of $t^4$ is $\frac18$, so $E[Z^4] = 4! \times \frac18 = 3$.
>
> (b) Skewness is unchanged by multiplying by $e^{\mu} > 0$, so take $\mu = 0$ and write $w = e^{\sigma^2}$. By Section 4.7, $E[Y^k] = e^{k^2\sigma^2/2} = w^{k^2/2}$: $m_1 = w^{1/2}$, $m_2 = w^2$, $m_3 = w^{9/2}$. The third central moment is
>
> $m_3 - 3m_1m_2 + 2m_1^3 = w^{9/2} - 3w^{5/2} + 2w^{3/2} = w^{3/2}(w^3 - 3w + 2) = w^{3/2}(w - 1)^2(w + 2)$,
>
> using the factorization $w^3 - 3w + 2 = (w - 1)^2(w + 2)$ (check: $(w^2 - 2w + 1)(w + 2) = w^3 - 3w + 2$). The variance is $m_2 - m_1^2 = w^2 - w = w(w - 1)$, so $\sigma_Y^3 = w^{3/2}(w - 1)^{3/2}$. Dividing, $\gamma = (w - 1)^{1/2}(w + 2) = (e^{\sigma^2} + 2)\sqrt{e^{\sigma^2} - 1}$.
>
> Values: $\sigma = 0.1$ gives $\gamma \approx 0.3018$; $\sigma = 0.4$ gives $1.3219$ (as in Worked example 4.4); $\sigma = 1$ gives $(e + 2)\sqrt{e - 1} \approx 6.1849$. For small $\sigma$, $\gamma \approx 3\sigma$; the lognormal is nearly symmetric only when volatility is small.

> **Solution 4.14**
>
> (a) $M(t) = (1 - 2t)^{-n/2}$. Then $M'(t) = n(1 - 2t)^{-n/2 - 1}$ and $M''(t) = n(n + 2)(1 - 2t)^{-n/2 - 2}$. So $E[V] = M'(0) = n$ and $E[V^2] = M''(0) = n^2 + 2n$, giving $\mathrm{Var}(V) = 2n$. (Check: $V$ is a sum of $n$ independent $Z_i^2$, each with mean $E[Z^2] = 1$ and variance $E[Z^4] - 1 = 3 - 1 = 2$.)
>
> (b) By independence, $M_{V_1 + V_2}(t) = M_{V_1}(t)M_{V_2}(t) = (1 - 2t)^{-m/2}(1 - 2t)^{-n/2} = (1 - 2t)^{-(m + n)/2}$ for $t < \tfrac12$, the $\chi^2_{m+n}$ MGF. By the uniqueness theorem, $V_1 + V_2 \sim \chi^2_{m+n}$.

> **Solution 4.15**
>
> (a) $\mathrm{Cov}(X, X^2) = E[X^3] - E[X]E[X^2] = 0 - 0 \times 1 = 0$, since odd moments of the standard normal vanish. But $\{X > 1\} \subset \{X^2 > 1\}$, so $P(X > 1, Y > 1) = P(X > 1) = 1 - \Phi(1) \approx 0.1587$, while $P(X > 1)P(Y > 1) = 0.1587 \times 2(1 - \Phi(1)) \approx 0.1587 \times 0.3173 \approx 0.0503$. The joint probability is not the product, so $X$ and $Y$ are dependent (indeed $Y$ is a function of $X$).
>
> (b) $E[R \mid M = -0.10] = 0.01 + 1.125 \times (-0.10) = -0.1025$ and the conditional standard deviation is 0.24. So $P(R < 0 \mid M = -0.10) = \Phi(0.1025/0.24) = \Phi(0.4271) \approx 0.6653$.

> **Solution 4.16**
>
> (a) Chebyshev gives $P(|\bar X_n - \mu| \ge 0.0002) \le \frac{0.012^2}{n \times 0.0002^2} = \frac{0.000144}{4 \times 10^{-8}\,n} = \frac{3600}{n}$. This is at most 0.05 when $n \ge 72000$.
>
> (b) By the CLT, $\bar X_n$ is approximately $N(\mu, 0.012^2/n)$, so we need $1.959964 \times 0.012/\sqrt n \le 0.0002$, that is $\sqrt n \ge 117.598$, or $n \ge 13829.3$: 13830 days, about $13830/252 \approx 54.9$ years.
>
> Even the optimistic answer is more than half a century of data, during which the true mean would surely not stay constant. Expected returns are extremely hard to estimate from price history, while volatilities, which are second moments estimated from squared returns, can be estimated far more precisely. This is one reason portfolio construction (Chapter 11) treats mean estimates with great caution.

> **Solution 4.17**
>
> (a) Risk adjustment $A(Q_a + X)\mathrm{Var}(\tilde F) = 0.002 \times 25 \times 144 = 7.2$. Price $p = (60 - 7.2)/1.04 = 52.8/1.04 \approx 50.7692$. Expected return $60/50.7692 - 1 \approx 0.1818$; risk premium $0.1818 - 0.04 = 0.1418$, which equals $7.2/50.7692$ as the formula $E[\tilde r] = r_f + A(Q_a + X)\mathrm{Var}(\tilde F)/p$ requires.
>
> (b) With 50 shares the adjustment is 14.4, so $p = 45.6/1.04 \approx 43.8462$.
>
> (c) By the security market line, $R = 0.03 + 0.8 \times 0.06 = 0.078$ for beta 0.8 and $R = 0.03 + 1.3 \times 0.06 = 0.108$ for beta 1.3. The price of the second stock is $50/1.108 \approx 45.1264$ dollars.

> **Solution 4.18**
>
> (a) $q(V) \ge 0$ because $V > 0$, $p(V) \ge 0$ and $E[V] > 0$. And $\int_0^{\infty}q(V)\,dV = \frac{1}{E[V]}\int_0^{\infty}V\,p(V)\,dV = \frac{E[V]}{E[V]} = 1$, which uses $E[V] < \infty$.
>
> (b) $\mathrm{Cov}[g(X), X] = E[g(X)X] - E[g(X)]E[X] = E\big[g(X)(X - E[X])\big]$, because $E[X]$ is a constant and can be moved inside the expectation.
>
> (c) Yes. The law of iterated expectations $E[W] = E_V\{E[W \mid V]\}$ holds for any random variable $W$ with finite mean; apply it to $W = g(X)(X - E[X])$, in which $E[X]$ is just a number.
>
> (d) $E[X \mid V] = \mu$ for every $V$, and by iterated expectations $E[X] = E[\mu] = \mu$. So $X - E[X]$ and $X - E[X \mid V]$ are the same random variable, and their conditional expectations agree.
>
> (e) Given $V$, $X$ is $N(\mu, \sigma^2V)$, so Stein's lemma (first identity) gives $E_{X \mid V}[g(X)(X - \mu)] = \sigma^2V\,E_{X \mid V}[g'(X)]$. Averaging over $V$:
>
> $\mathrm{Cov}[g(X), X] = E_V\{\sigma^2V\,E_{X \mid V}[g'(X)]\} = E\big[g'(X)\,\tfrac{V}{E[V]}\big]\,\sigma^2E[V]$,
>
> multiplying and dividing by $E[V]$. Two observations turn this into the theorem. First, $\sigma^2E[V] = \mathrm{Var}[X]$ by the law of total variance (Section 4.8). Second, $E\big[g'(X)\,V/E[V]\big] = \int\!\!\int g'(x)\,p(x \mid V)\,\frac{V\,p(V)}{E[V]}\,dx\,dV = \int\!\!\int g'(x)\,p(x \mid V)\,q(V)\,dx\,dV = E^Q[g'(X)]$: weighting by $V/E[V]$ is the same as replacing $p(V)$ by $q(V)$. So the problem set's intermediate identity implies the theorem.
>
> (f) $E[V] = 0.9 + 1 = 1.9$ and $E[V^2] = 0.9 + 10 = 10.9$, so $\kappa_X = 3 \times 10.9/1.9^2 = 32.7/3.61 \approx 9.058$, three times the normal value. Size-biased probabilities: $q(1) = 1 \times 0.9/1.9 \approx 0.4737$ and $q(10) = 10 \times 0.1/1.9 \approx 0.5263$. The crisis regime, which occurs only 10% of the time, receives more than half the weight in the risk adjustment.

## 4.13 Summary

A random variable describes an uncertain number by its distribution: a mass function for discrete outcomes, a density for continuous ones, and a cumulative distribution function for every kind, including the mixed variables that arise whenever a payoff can be exactly zero. Expectation is the probability-weighted average. It is linear, but $E[g(X)] \neq g(E[X])$, which is the whole reason option payoffs are interesting. The variance and standard deviation measure spread; the skewness and kurtosis of the standardized variable measure asymmetry and tail weight, and are unchanged by changes of units.

The normal distribution is the bell curve with its 68–95–99.7 rule, and the lognormal is its exponential, the course's model for prices. The change-of-variables theorem connects them: an increasing transformation carries the CDF along, and the density picks up the derivative of the inverse. For lognormal prices, mode < median < mean. The expected call payoff equals the area under the survival function beyond the strike, and the normal and lognormal models give closed forms for it, the lognormal one being the skeleton of Black–Scholes.

Moment-generating functions package all the moments. They identify distributions uniquely, turn sums of independent variables into products, and convert convergence of distributions into convergence of functions. With them we derived the normal and lognormal moments, the chi-square family, and the central limit theorem. Chebyshev's inequality gives the weak law of large numbers: sample means converge to the mean at a rate $\sigma/\sqrt n$. The CLT says the error is approximately normal, whatever the distribution of the terms, provided they are independent. Finally, Stein's lemma turns the first-order condition of an expected-utility maximizer into equilibrium prices. Those prices equal discounted expected payoffs minus a risk adjustment, and they lead to the CAPM: an asset's expected excess return is its beta times the market's.

- Discrete, continuous, mixed: pmf, density, CDF $F_X(x) = P(X \le x)$, with $F_X' = f_X$.
- $\mathrm{Var}(X) = E[X^2] - (E[X])^2$; $\gamma = E[Z^3]$, $\kappa = E[Z^4]$ with $Z = (X - \mu)/\sigma$; normal: $\gamma = 0$, $\kappa = 3$.
- Change of variables (increasing $g$, $h = g^{-1}$): $F_Y(y) = F_X(h(y))$, $f_Y(y) = f_X(h(y))h'(y)$.
- Lognormal$(\mu, \sigma^2)$: median $e^{\mu}$, mode $e^{\mu - \sigma^2}$, $E[Y^k] = e^{k\mu + k^2\sigma^2/2}$, $\mathrm{Var} = (E[Y])^2(e^{\sigma^2} - 1)$.
- $E[(X - K)^+] = \int_K^{\infty}[1 - F(x)]\,dx$; lognormal: $e^{\mu + \sigma^2/2}\Phi(d_2 + \sigma) - K\Phi(d_2)$ with $d_2 = (\mu - \ln K)/\sigma$.
- MGF $M_X(t) = E[e^{tX}]$, $M^{(k)}(0) = E[X^k]$; normal $e^{\mu t + \sigma^2t^2/2}$; independent sums multiply MGFs.
- Conditional expectation: $E[E[Y \mid X]] = E[Y]$, $\mathrm{Var}(Y) = E[\mathrm{Var}(Y \mid X)] + \mathrm{Var}(E[Y \mid X])$.
- Chebyshev: $P(|X - \mu| \ge \epsilon) \le \sigma^2/\epsilon^2$; WLLN: $\bar X_n \to \mu$ in probability; CLT: $\sqrt n(\bar X_n - \mu)/\sigma \to N(0, 1)$ in distribution.
- Stein: $\mathrm{Cov}[g(X), Y] = E[g'(X)]\mathrm{Cov}(X, Y)$ for jointly normal $X$, $Y$; CAPM: $E[\tilde r_i] = r_f + \beta_i(E[\tilde r_m] - r_f)$.

## Sources

Course materials, MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, [course site](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/):

- Lecture 04_1 slides, "Probability Theory" (P. Kempthorne): random variable types and examples, pmf/density/CDF, moments, skewness and kurtosis, the normal and lognormal distributions and plots, the change-of-variables theorem, the expected call payoff theorem and its two corollaries, MGF definition, uniqueness and continuity theorems, normal MGF and linear transformations, the moment exercises, independence, covariance and correlation, random vectors, chi-square, t and F distributions, the WLLN with Chebyshev proof, and the CLT with MGF proof (Sections 4.2–4.10). The slides on principal components analysis belong to Chapter 8.
- Lecture 04_2 slides, "Probability Theory for Asset Pricing" (P. Kempthorne): the one-period single-asset model, Stein's lemma, the first-order condition and equilibrium price, CARA utility, multiple risky assets, the market portfolio, CAPM expected returns, the security market line and CAPM equilibrium prices (Section 4.11).
- Video transcript, Lecture 4 (linear algebra continued; probability): the lecturer's discussion of mixed variables and fractional shares, properties of the CDF, the probability integral transform, units of the standard deviation, the interpretation of the lognormal(0.2, 0.4²) example, the hockey-stick payoff, existence of MGFs (Cauchy example, characteristic functions), derivation of the normal MGF, lognormal moments from the normal MGF, linear transformations and skewness, zero correlation versus independence, and diversification by equal weighting (Sections 4.2–4.8).
- Video transcript, Lecture 5: chi-square, t and F distributions; the WLLN and the graphical proof of Chebyshev's inequality; the remark on the WLLN without a variance; the CLT proof and its link to continuous compounding; the quoted approximation for sample means; the student question on using the CLT in finance; and the asset-pricing derivation with Stein's lemma, CARA utility and the CAPM (Sections 4.8–4.11).
- Problem Set 2, Problem 1 (random walk with bias: step MGF and normalized limit; Exercise 3 is adapted from part a) and Problem 2 (lognormal distribution: moments via the normal MGF, horizons, the lognormal call formula and expected payoffs; Corollary 4.5 and Exercises 9, 10 and 12 are adapted from it).
- Problem Set 3, Problem 1 (proof of Stein's lemma, with the bivariate normal representation; Theorem 4.10 and Section 4.8) and Problem 2 (Stein's lemma for stochastic volatility; Worked example 4.12 and Exercise 18 are adapted from it).

References named by the course:

- F. de Jong and B. Rindi, *The Microstructure of Financial Markets*, Cambridge University Press, 2009 (source of the asset-pricing development, per the lecturer).
- W. Sharpe, "Capital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk", *Journal of Finance* 19 (1964), 425–442.
- J. Lintner, "The Valuation of Risk Assets and the Selection of Risky Investments in Stock Portfolios and Capital Budgets", *Review of Economics and Statistics* 47 (1965), 13–37.
- J. Y. Campbell, A. W. Lo and A. C. MacKinlay, *The Econometrics of Financial Markets*, Princeton University Press, 1997; E. F. Fama, *Foundations of Finance*, Basic Books, 1976 (listed in the Lecture 04_2 references).
- A. Gron, B. Jorgensen and N. Polson, "Optimal Portfolio Choice and Stochastic Volatility", *Applied Stochastic Models in Business and Industry* (cited as 2011 in Problem Set 3 and as 2012 on the course's problem-set page), [doi:10.1002/asmb.898](https://doi.org/10.1002/asmb.898).

Supplementary material, beyond the course and marked as such in the text: Monte Carlo pricing and inverse-CDF simulation (Sections 4.5 and 4.9), the non-existence of the lognormal MGF for positive arguments (Section 4.7), Siegel's paradox (Solution 4.7), the name Arrow–Pratt for $-U''/U'$ (Section 4.11), and the skewness and kurtosis of sums (Section 4.10). The worked examples and exercises use original numbers, apart from the course's lognormal(0.2, 0.4²) illustration and the parameters of Problem Set 2, Problem 2(c) and (e), which are reused in Worked example 4.4 and Exercises 10 and 12.
