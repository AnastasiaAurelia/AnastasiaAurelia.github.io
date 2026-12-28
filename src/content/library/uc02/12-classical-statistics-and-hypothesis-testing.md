## 12.1 Inference without a prior

A factory fills sacks with sand. You weigh five sacks and want to say something about the true average weight of all the sacks it fills. A coin is handed to you and you toss it a thousand times; you want to decide whether it is fair. A detector counts particles from a distant star, and you want the rate at which they arrive. In each case there is a number out in the world, a **parameter**, that you do not know and that you want to learn from data.

Chapter 11 attacked such problems with Bayes' rule. It treated the unknown as a random variable $\Theta$, gave it a **prior** distribution $p_\Theta(\theta)$, and computed a posterior. That route is clean, but it demands a prior, and in many situations nobody has one that others would accept. What prior would you put on the true mean weight of the sacks? Lecture 23 of MIT 6.041SC (Tsitsiklis) begins by dropping the prior altogether. The resulting framework is called **classical statistics**, and Lectures 23 to 25 are devoted to it.

The key shift is in how we think about the unknown number $\theta$:

> **Key idea: the parameter is a constant, not a random variable**
>
> In classical statistics $\theta$ is fixed but unknown. The data $X$ are random, and their distribution depends on $\theta$. We write $p_X(x;\theta)$ (or $f_X(x;\theta)$ for continuous data) with a *semicolon*: the notation does not mean "conditioned on $\theta$", because there is no event "$\Theta = \theta$" to condition on. In the lecture's words, we are looking at many different probabilistic models, one for each possible value of $\theta$, and we try to work out which model produced the data.

There are three problem types in Lecture 23, and this chapter treats them in turn:

- **Estimation.** Design a rule $\hat\Theta$ that turns data into a guess, keeping the error $\hat\Theta - \theta$ small. Sections 12.2 to 12.6.
- **Binary hypothesis testing.** Decide between two candidate values, for instance $H_0 : \theta = 1/2$ versus $H_1 : \theta = 3/4$. Sections 12.7 to 12.9.
- **Composite hypothesis testing.** Compare one value with a whole family, for instance $H_0 : \theta = 1/2$ versus $H_1 : \theta \ne 1/2$. Section 12.10.

Notice a consequence of dropping the prior. The Bayesian estimator was chosen to minimise an *average* error over the prior. Without a prior there is no average over $\theta$, so we must ask that a method behave well **for every possible value of $\theta$**. The lecture slides underline this by writing "FOR ALL $\theta$" next to the properties of good estimators. That demand shapes everything below.

A word on notation. A capital letter such as $\hat\Theta_n$ is an **estimator**: a rule, or "box", that takes the random data $X_1, \ldots, X_n$ and outputs a random variable. A lowercase $\hat\theta$ is an **estimate**: the number the box produces for one actual data set. Chapter 10 supplies the tools we need for the quality of estimators: the weak law of large numbers (Section 10.7) and the central limit theorem (Section 10.10).

## 12.2 Maximum likelihood estimation

### The real problem and the idea

Suppose the model says a lifetime $X$ is exponential, with density $\theta e^{-\theta x}$, but $\theta$ is unknown. You observe a lifetime of $x = 3$. Which value of $\theta$ is the most believable? If $\theta$ were $5$, lifetimes would typically be around $0.2$, and seeing $3$ would be astonishing. If $\theta$ were $0.01$, typical lifetimes would be around $100$, and seeing $3$ would again be strange. Somewhere in between, there is a value that makes the observed data least surprising.

**Maximum likelihood** turns this into a rule: pick the $\theta$ under which the data you actually saw would have been most probable.

> **Definition: maximum likelihood (ML) estimate**
>
> For a model $X \sim p_X(x;\theta)$ and an observed value $x$, the ML estimate is
>
> $\hat\theta_{\mathrm{ML}} = \arg\max_\theta\; p_X(x;\theta)$
>
> (with $f_X$ in place of $p_X$ for continuous data). The notation $\arg\max_\theta$ means "the value of $\theta$ at which the expression is largest". As a function of $\theta$ with $x$ held fixed, $p_X(x;\theta)$ is called the **likelihood**.

For $n$ independent observations $X_1, \ldots, X_n$ with the same parameter, the joint PMF or PDF is a product, so the likelihood is $L(\theta) = \prod_{i=1}^n p_{X_i}(x_i;\theta)$. Products are awkward to differentiate, but the logarithm is increasing: $\theta$ maximises $L(\theta)$ exactly when it maximises $\log L(\theta)$, and the logarithm of a product is a sum. So the working recipe is:

1. Write the log-likelihood $\ell(\theta) = \sum_{i=1}^n \log p(x_i;\theta)$.
2. Differentiate with respect to $\theta$ and set the derivative to zero.
3. Check that the solution is a maximum (and look at the boundary of the allowed $\theta$ values).

The lecture also contrasts this with Bayesian MAP estimation. The MAP rule maximises $p_{X|\Theta}(x|\theta)\,p_\Theta(\theta)/p_X(x)$. The denominator does not involve $\theta$. If the prior $p_\Theta$ is also constant, the prior drops out and the MAP rule becomes exactly the ML rule. So, formally, ML is MAP with a flat prior. Tsitsiklis adds the philosophical caution: the two are very different ideas, because ML does not pretend $\theta$ has a distribution; it picks the $\theta$ under which the data were most likely, not the most likely $\theta$.

### Example 1: exponential lifetimes

> **Worked example 12.1: ML for the exponential distribution**
>
> Five independent lifetimes are modelled as exponential with unknown rate $\theta$. They were measured as $0.8,\ 1.7,\ 0.4,\ 2.6,\ 1.0$ hours. The likelihood is
>
> $L(\theta) = \prod_{i=1}^5 \theta e^{-\theta x_i} = \theta^5 e^{-\theta s}$, with $s = \sum x_i = 6.5$.
>
> The log-likelihood is $\ell(\theta) = 5\log\theta - 6.5\,\theta$. Its derivative is $5/\theta - 6.5$, which is zero at $\hat\theta = 5/6.5 = 10/13 \approx 0.7692$. The second derivative, $-5/\theta^2$, is negative everywhere, so this is a maximum, and the only one. At the maximum, $\ell(\hat\theta) = 5\log(10/13) - 5 \approx -6.3118$.
>
> In general, for $n$ observations the ML estimate is $\hat\theta = n/(x_1 + \cdots + x_n) = 1/\bar x$, the reciprocal of the sample average. This makes sense: the mean of an exponential variable is $1/\theta$, so we are matching the average lifetime $1/\hat\theta = \bar x$ of the data.

The figure shows the log-likelihood for this data set. Each point of the curve answers: "if the true rate were this $\theta$, how plausible would my five lifetimes be?" Notice that the curve rises steeply on the left, peaks at $0.7692$, and falls slowly on the right, so the data rule out tiny rates firmly and large rates less sharply.

<!-- visual:f12-1 -->

### Example 2: Bernoulli (coin) and Poisson (counts)

For $n$ tosses with $k$ heads, a Bernoulli model with success probability $\theta$ has likelihood $\theta^k(1-\theta)^{n-k}$ and log-likelihood $k\log\theta + (n-k)\log(1-\theta)$. Setting the derivative to zero,

$$
\frac{k}{\theta} - \frac{n-k}{1-\theta} = 0
\;\Longrightarrow\; k(1-\theta) = (n-k)\theta
\;\Longrightarrow\; \hat\theta = \frac{k}{n}.
$$

The ML estimate of a probability is the observed fraction, the same answer as the polling intuition. Edge case: if $k = 0$ the derivative equals $-n/(1-\theta)$, which is negative for every $\theta$, so the likelihood is largest at the boundary value $\theta = 0$ and there is no interior solution. Always check boundaries.

For Poisson counts $k_1, \ldots, k_n$ with unknown mean $\lambda$ (Problem Set 11, problem 1), the log-likelihood is

$$
\ell(\lambda) = \sum_{i=1}^n \bigl(-\lambda + k_i \log\lambda - \log k_i!\bigr) = -n\lambda + s\log\lambda - \sum_i \log k_i!,
\qquad s = \sum_i k_i .
$$

The last sum does not depend on $\lambda$. The derivative is $-n + s/\lambda = 0$, so $\hat\lambda = s/n$: the sample mean. For the counts $3, 5, 2, 4, 6$ we get $\hat\lambda = 20/5 = 4$. The Fall 2010 final exam uses the same calculation with a single observation $N = 5$: maximising $-\log 5! + 5\log\lambda - \lambda$ gives $\hat\lambda = 5$.

### Example 3: the uniform distribution, where calculus fails

> **Worked example 12.2: Juliet's lateness (Recitation 23)**
>
> Juliet arrives late by an amount $X$ uniformly distributed on $[0, \theta]$, with $\theta$ unknown. You observe $n$ lateness values $x_1, \ldots, x_n$. The density of one value is $1/\theta$ if $0 \le x \le \theta$ and $0$ otherwise, so the likelihood is
>
> $L(\theta) = \theta^{-n}$ if $\theta \ge \max_i x_i$, and $L(\theta) = 0$ if $\theta < \max_i x_i$.
>
> Differentiating $\theta^{-n}$ gives $-n\theta^{-n-1}$, which is never zero: calculus finds no stationary point. Look at the picture instead. For $\theta$ below the largest observation the likelihood is zero, because that value of $\theta$ makes the data impossible. For $\theta$ above it, $\theta^{-n}$ is *decreasing*. So the maximum sits exactly at the jump, $\hat\theta = \max_i x_i$. With one observation $x = 12$ minutes (the recitation's case $n = 1$), $\hat\theta = 12$ minutes.
>
> Is this a good estimator? It can never overshoot $\theta$ (every $x_i \le \theta$), so it is always too small or exact. With $M = \max_i X_i$ we have $P(M \le t) = (t/\theta)^n$ for $0 \le t \le \theta$, a density $nt^{n-1}/\theta^n$, and
>
> $E[M] = \int_0^\theta t\,\frac{n t^{n-1}}{\theta^n}\,dt = \frac{n}{n+1}\,\theta$.
>
> For $n = 1$ the average value of the estimate is only $E[M] = \theta/2$; for $n = 5$ it is $5\theta/6$. The bias $-\theta/(n+1)$ vanishes as $n$ grows. (The formula for $n > 1$ is our extension of the recitation example.)

This example is a warning that "set the derivative to zero" is a tactic, not the definition. The definition is "maximise the likelihood", and sometimes the maximum is at an edge.

### Example 4: the normal distribution, two unknowns

Recitation 23 asks for the mean $\mu$ and variance $v$ of a normal distribution from $X_1, \ldots, X_n$. The log-likelihood is

$$
\ell(\mu, v) = -\frac{n}{2}\log(2\pi v) - \frac{1}{2v}\sum_{i=1}^n (x_i - \mu)^2 .
$$

Differentiate with respect to $\mu$: $\frac{1}{v}\sum_i (x_i - \mu) = 0$, so $\hat\mu = \bar x$, the sample mean (and it does not depend on $v$). Differentiate with respect to $v$:

$$
-\frac{n}{2v} + \frac{1}{2v^2}\sum_{i=1}^n (x_i - \mu)^2 = 0
\;\Longrightarrow\;
\hat v = \frac{1}{n}\sum_{i=1}^n (x_i - \hat\mu)^2 .
$$

Numerical check with the four data points $2, 4, 4, 6$: $\bar x = 4$, the squared deviations are $4, 0, 0, 4$, so $\hat v = 8/4 = 2$. Section 12.4 will show that this $\hat v$ is biased, and fix it.

> **Key idea: the ML recipe**
>
> Write the likelihood of the whole data set, take logs, maximise over $\theta$ within its allowed range. The maximum can be at a stationary point or at an edge. ML estimates for the common models are the "obvious" ones: the sample mean for a Poisson or normal mean, the observed fraction for a Bernoulli probability, the reciprocal of the sample mean for an exponential rate.

## 12.3 What makes an estimator good?

ML gives us a recipe, and there are other recipes (the sample mean in Section 12.4 is a different one that sometimes coincides). We need criteria to compare estimators. Because $\theta$ is unknown, each criterion has to hold whatever $\theta$ is. Write $E_\theta[\cdot]$ for an expectation computed as if the true parameter were $\theta$.

> **Definition: bias, unbiased, consistent, mean squared error**
>
> - The **bias** of $\hat\Theta_n$ is $E_\theta[\hat\Theta_n] - \theta$. The estimator is **unbiased** if the bias is zero for every $\theta$: it has no systematic error on the high or low side.
> - $\hat\Theta_n$ is **consistent** if $\hat\Theta_n \to \theta$ in probability as $n \to \infty$, for every $\theta$ (Chapter 10, Section 10.5).
> - The **mean squared error** is $\mathrm{MSE} = E_\theta\bigl[(\hat\Theta_n - \theta)^2\bigr]$.

Unbiasedness says "right on average"; consistency says "right in the limit of lots of data"; MSE says "how far off, typically", in squared units. The three are linked by one identity, whose proof is short enough to give in full.

> **Theorem 12.1 (MSE = variance + bias squared)**
>
> $E_\theta\bigl[(\hat\Theta - \theta)^2\bigr] = \operatorname{var}_\theta(\hat\Theta) + \bigl(E_\theta[\hat\Theta] - \theta\bigr)^2 .$

**Proof.** Write $m = E_\theta[\hat\Theta]$, a constant. Add and subtract it: $\hat\Theta - \theta = (\hat\Theta - m) + (m - \theta)$. Square and take expectations:

$$
E\bigl[(\hat\Theta - \theta)^2\bigr] = E\bigl[(\hat\Theta - m)^2\bigr] + 2(m - \theta)\,E[\hat\Theta - m] + (m - \theta)^2 .
$$

The middle term vanishes because $E[\hat\Theta - m] = m - m = 0$ (the factor $m - \theta$ is a constant and comes out of the expectation). The first term is $\operatorname{var}(\hat\Theta)$ and the last is the squared bias. ∎

So for an unbiased estimator the MSE is simply the variance. A biased estimator can still have a *smaller* MSE if its variance is much smaller. Here is a concrete case in which the winner depends on $\theta$.

> **Worked example 12.3: two estimators of a coin's bias, $n = 10$**
>
> Let $K$ be the number of heads in $n = 10$ tosses, $K \sim \mathrm{Binomial}(10, \theta)$. Compare $A = K/10$ (the ML estimator) with $B = (K + 1)/12$, which is pulled slightly towards $1/2$.
>
> For $A$: $E[A] = \theta$, so it is unbiased, and $\mathrm{MSE}(A) = \operatorname{var}(K)/100 = \theta(1-\theta)/10$.
>
> For $B$: $E[B] = (10\theta + 1)/12$, bias $= (10\theta + 1)/12 - \theta = (1 - 2\theta)/12$, variance $= \operatorname{var}(K)/144 = 10\theta(1-\theta)/144$.
>
> At $\theta = 0.5$ the bias of $B$ is $0$, $\mathrm{MSE}(A) = 0.25/10 = 0.0250$ and $\mathrm{MSE}(B) = 2.5/144 = 0.01736$. So $B$ is better there.
>
> At $\theta = 0.9$ the bias of $B$ is $(1 - 1.8)/12 = -0.0667$, its squared bias is $0.004444$, its variance is $10(0.9)(0.1)/144 = 0.00625$, so $\mathrm{MSE}(B) = 0.010694$, while $\mathrm{MSE}(A) = 0.09/10 = 0.0090$. Now $A$ is better.
>
> Neither estimator wins for all $\theta$. This is exactly why the lecture insists that properties be examined "for all $\theta$": a comparison at a single, convenient $\theta$ would smuggle in a prior.

### Biased but consistent: the exponential example

The ML estimator for the exponential rate, $\hat\Theta_n = n/(X_1 + \cdots + X_n)$, is **biased**. The lecture's extreme case is $n = 1$, where $\hat\Theta_1 = 1/X_1$. Its expectation is

$$
E[1/X_1] = \int_0^\infty \frac{1}{x}\,\theta e^{-\theta x}\,dx = \infty ,
$$

because near $x = 0$ the integrand behaves like $\theta/x$ and $\int_0 dx/x$ diverges. (More carefully, for $0 < x \le 1$ we have $e^{-\theta x} \ge e^{-\theta}$, so the integral is at least $\theta e^{-\theta}\int_0^1 dx/x = \infty$.) A small observed lifetime produces a huge estimate, and those rare huge estimates drag the average to infinity. The estimator overshoots $\theta$ on average, by an infinite amount. For $n \ge 2$ the bias is finite but still present: the sum $S = X_1 + \cdots + X_n$ is Erlang of order $n$ with density $\theta^n s^{n-1}e^{-\theta s}/(n-1)!$ (Section 8.7), so (our addition to the lecture's $n = 1$ case)

$$
E\Bigl[\frac{n}{S}\Bigr] = n\int_0^\infty \frac1s\,\frac{\theta^n s^{n-1}e^{-\theta s}}{(n-1)!}\,ds = \frac{n\,\theta^n}{(n-1)!}\cdot\frac{(n-2)!}{\theta^{n-1}} = \frac{n}{n-1}\,\theta ,
$$

using $\int_0^\infty s^{n-2}e^{-\theta s}\,ds = (n-2)!/\theta^{n-1}$, which is just the statement that the Erlang density of order $n - 1$ integrates to $1$. The estimator overshoots by the factor $n/(n-1)$, which tends to $1$.

Yet the estimator is **consistent**. By the weak law of large numbers (Section 10.7), $(X_1 + \cdots + X_n)/n \to E[X] = 1/\theta$ in probability. Taking reciprocals, $\hat\Theta_n \to \theta$ in probability. (Reciprocals preserve convergence in probability when the limit is nonzero; the lecture states this without proof and so do we.) The general lesson from Lecture 23: ML estimators are often biased but, under mild conditions on independent data, asymptotically unbiased and consistent. The lecture does not prove this general statement and neither do we.

> **Warning: unbiased is not the same as good**
>
> An unbiased estimator can have a huge variance, and a biased estimator can be excellent. Bias, variance and consistency each capture one aspect. MSE combines the first two at a fixed sample size; consistency describes what happens as the sample grows.

## 12.4 The sample mean and the sample variance

### Estimating a mean

When the target is the mean of a distribution, no likelihood is needed to find a sensible estimator. Let $X_1, \ldots, X_n$ be independent with the same distribution, mean $\theta$ and variance $\sigma^2$. It is convenient to write $X_i = \theta + W_i$, where the noise terms $W_i$ are independent with mean $0$ and variance $\sigma^2$. The **sample mean** is

$$
\hat\Theta_n = M_n = \frac{X_1 + \cdots + X_n}{n}.
$$

Its properties follow from rules you know:

- **Unbiased:** $E[M_n] = \frac{1}{n}\sum E[X_i] = \frac{1}{n}\cdot n\theta = \theta$.
- **Variance and MSE:** by independence $\operatorname{var}(M_n) = \frac{1}{n^2}\cdot n\sigma^2 = \sigma^2/n$. Since the bias is zero, $\mathrm{MSE} = \sigma^2/n$.
- **Consistent:** this is the weak law of large numbers, $M_n \to \theta$ in probability. (Chebyshev gives the same: $P(|M_n - \theta| \ge \epsilon) \le \sigma^2/(n\epsilon^2) \to 0$.)

And, as the lecture notes, the sample mean is often also the ML estimate. We found it for the Poisson mean and for the normal mean in Section 12.2. For the exponential rate, though, ML estimates $1/\theta$ by the sample mean and then inverts.

Numerical sanity check: with $\sigma = 2$ and $n = 100$, the standard deviation of $M_n$ is $2/\sqrt{100} = 0.2$. Quadrupling the sample to $n = 400$ halves it to $0.1$: precision improves like $1/\sqrt n$, which is slow. To gain one more digit of accuracy you need a hundred times more data.

### Estimating a variance: why divide by $n - 1$

To say how reliable $M_n$ is, we need $\sigma^2$, which is usually unknown too. The definition $\sigma^2 = E[(X_i - \theta)^2]$ suggests averaging $(X_i - \theta)^2$, but $\theta$ is unknown, so we substitute $M_n$. The lecture introduces

$$
\hat S_n^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - M_n)^2 ,
$$

and states that it is **unbiased**, $E[\hat S_n^2] = \sigma^2$. Why $n - 1$ rather than $n$? Use the identity

$$
\sum_{i=1}^n (X_i - \theta)^2 = \sum_{i=1}^n (X_i - M_n)^2 + n(M_n - \theta)^2 .
$$

To check it: write $X_i - \theta = (X_i - M_n) + (M_n - \theta)$, expand the square, and note the cross term $2(M_n - \theta)\sum_i (X_i - M_n)$ is zero because $\sum_i (X_i - M_n) = nM_n - nM_n = 0$. Now take expectations. The left side has expectation $n\sigma^2$. In the last term $E[(M_n - \theta)^2] = \operatorname{var}(M_n) = \sigma^2/n$, so $nE[(M_n - \theta)^2] = \sigma^2$. Hence

$$
n\sigma^2 = E\Bigl[\sum_{i=1}^n (X_i - M_n)^2\Bigr] + \sigma^2
\;\Longrightarrow\;
E\Bigl[\sum_{i=1}^n (X_i - M_n)^2\Bigr] = (n-1)\sigma^2 .
$$

Dividing by $n - 1$ gives an unbiased estimator; dividing by $n$ (as the ML estimator for the normal does) gives expectation $\frac{n-1}{n}\sigma^2$, which is too small by $\sigma^2/n$. Intuition: the deviations from $M_n$ are smaller than the deviations from the true mean, because $M_n$ was chosen to sit in the middle of this very data set. One "degree of freedom" is spent estimating the mean.

Check with $n = 2$: $M_2 = (X_1 + X_2)/2$ and $\hat S_2^2 = \frac{1}{1}\bigl[(X_1 - M_2)^2 + (X_2 - M_2)^2\bigr] = (X_1 - X_2)^2/2$. Since $E[(X_1 - X_2)^2] = \operatorname{var}(X_1 - X_2) = 2\sigma^2$, the expectation is $\sigma^2$. ✓

The estimator is also consistent: $\hat S_n^2 \to \sigma^2$ in probability (Lecture 23 slide: it behaves like the average of $(X_i - \theta)^2$, which converges by the weak law). For the data $2, 4, 4, 6$ from Section 12.2, $\hat S_4^2 = 8/3 \approx 2.667$, versus the ML value $\hat v = 2$.

> **Key idea: estimating a mean**
>
> $M_n$ is unbiased, consistent, and has MSE $\sigma^2/n$ for every $\theta$. When $\sigma^2$ is unknown, $\hat S_n^2$ (with $n - 1$) is an unbiased, consistent estimate of it. The estimate of the mean comes with an uncertainty of about $\sigma/\sqrt n$. The next section turns that uncertainty into a statement about intervals.

## 12.5 Confidence intervals

### Why a point estimate is not enough

A single number $M_n = 2.34$ says nothing about how far from the truth it might be. If the true mean were $2.2$ or $2.5$ you would not be astonished. An honest report gives a range together with a statement of how much to trust the range procedure. That range is a **confidence interval**.

> **Definition: confidence interval**
>
> A $1 - \alpha$ confidence interval for $\theta$ is a *random* interval $[\hat\Theta_n^-,\ \hat\Theta_n^+]$, whose endpoints are computed from the data, such that
>
> $P_\theta\bigl(\hat\Theta_n^- \le \theta \le \hat\Theta_n^+\bigr) \ge 1 - \alpha$ for every $\theta$.
>
> Typical choices are $\alpha = 0.05$, $0.01$ or $0.25$, i.e. 95%, 99% or 75% intervals.

The endpoints carry capital letters because they are random: they depend on the data. The phrase "for every $\theta$" is the classical-statistics requirement from Section 12.1. In practice we often settle for "approximately $1 - \alpha$", because the guarantee comes from the central limit theorem.

### Construction for the mean

Let $X_1, \ldots, X_n$ be independent with mean $\theta$ and variance $\sigma^2$ (assume for the moment that $\sigma$ is known). The central limit theorem (Section 10.10) says that

$$
Z_n = \frac{M_n - \theta}{\sigma/\sqrt n}
$$

is approximately standard normal when $n$ is large. Let $\Phi$ be the standard normal CDF. The table gives $\Phi(1.96) = 0.975$, and the symmetry $\Phi(-z) = 1 - \Phi(z)$ gives

$$
P(|Z_n| \le 1.96) \approx \Phi(1.96) - \Phi(-1.96) = 2\Phi(1.96) - 1 = 0.95 .
$$

Now unwrap the event inside the probability. $|M_n - \theta| \le 1.96\,\sigma/\sqrt n$ means $-1.96\,\sigma/\sqrt n \le M_n - \theta \le 1.96\,\sigma/\sqrt n$, and moving $\theta$ and $M_n$ across,

$$
P\Bigl(M_n - \frac{1.96\,\sigma}{\sqrt n} \le \theta \le M_n + \frac{1.96\,\sigma}{\sqrt n}\Bigr) \approx 0.95 .
$$

For a general level choose $z$ with $\Phi(z) = 1 - \alpha/2$, and replace $1.96$ by $z$ (so that each tail outside $\pm z$ has area $\alpha/2$). The commonly used values are in the table.

| Confidence level $1-\alpha$ | $\alpha/2$ | $z$ with $\Phi(z) = 1 - \alpha/2$ |
|---|---|---|
| 90% | 0.05 | 1.645 |
| 95% | 0.025 | 1.960 |
| 99% | 0.005 | 2.576 |

> **Worked example 12.4: weights on a truck (Problem Set 11 and Spring 2009 final)**
>
> One thousand window panes are loaded on a truck, with independent identically distributed weights $W_i$ (pounds) of unknown mean $\mu$. The measured weight of the whole load is $2340$ pounds, and we are told $\operatorname{var}(W_i) \le 4$. The sample mean is $\hat\Theta_{1000} = 2340/1000 = 2.34$ pounds per pane.
>
> We do not know $\sigma$, only $\sigma \le 2$. If we use the worst case $\sigma = 2$, the interval gets longer, never shorter, so the coverage is still at least about 95%:
>
> $1.96\cdot\dfrac{2}{\sqrt{1000}} = \dfrac{3.92}{31.623} = 0.1240 .$
>
> The interval is $[2.34 - 0.124,\ 2.34 + 0.124] = [2.216,\ 2.464]$. The course's solutions quote exactly this interval.

### What "95%" does and does not mean

The most important sentence in this section is a warning about interpretation.

> **Warning: the 95% is about the procedure, not about this particular interval**
>
> Once you have computed $[2.216, 2.464]$, the number $\mu$ is a fixed constant and the interval is fixed numbers. Either $\mu$ is in it or it is not; there is no probability left. It is wrong to say "$\mu$ lies in $[2.216, 2.464]$ with probability 95%". The correct reading is: the *procedure* produces a random interval, and in repeated use of the procedure on fresh data sets about 95% of the intervals it produces will contain the true $\theta$. Lecture 24 says it directly: the randomness is with respect to the interval, not with respect to $\theta$.

An analogy: an archer who hits the target 95% of the time. After one arrow has landed, it either is in the bullseye or not; but you can still say the archer is a 95% archer. The analogy limps in one respect. The archer's skill is known from many past shots, whereas a confidence interval's guarantee is a mathematical property of the procedure, which holds *for every* $\theta$ in the idealised model.

The interactive below makes the statement tangible. It draws many data sets from a Bernoulli population with a known true $p$, builds an interval from each, and colours the ones that miss $p$. Watch that the *fraction* of misses settles at a stable value near 5% (about 7% at the default settings, for a reason explained next), while whether any one interval misses is plain luck.

<!-- visual:i12-1 -->

The interactive also lets you see that the nominal 95% is an approximation from the CLT. For $p = 0.3$ and $n = 30$, using the known $\sigma = \sqrt{p(1-p)}$, the *exact* probability (computed by summing binomial probabilities over the outcomes whose interval contains $0.3$) that the interval covers $p$ is $0.9298$, not $0.95$. With the plug-in standard deviation $\sqrt{\hat p(1 - \hat p)}$ it is $0.9529$. For $n = 100$ the two are $0.9372$ and $0.9502$. They hover around $0.95$ but do not equal it: the CLT is an approximation, the coverage of a discrete-data interval wobbles with $n$, and a "95%" interval from small samples can be somewhat off.

### The width of the interval and the sample size

The half-width $z\sigma/\sqrt n$ shrinks like $1/\sqrt n$. Two practical questions follow.

*How many observations for a given half-width $h$?* Solve $z\sigma/\sqrt n \le h$ for $n$: $n \ge (z\sigma/h)^2$. For a poll of a Bernoulli proportion, the worst case is $\sigma = 1/2$ (see below), so for 95% confidence and half-width $h = 0.02$ you need $n \ge (1.96 \cdot 0.5/0.02)^2 = 49^2 = 2401$ respondents.

*What happens when we raise the confidence level?* The interval gets longer: $z$ grows from $1.96$ to $2.576$ and the width grows by the factor $2.576/1.96 \approx 1.31$. More certainty costs precision, a trade-off we meet again in hypothesis testing.

### When $\sigma$ is unknown

The recipe needs $\sigma$. Lecture 23 lists three options.

1. **Use an upper bound on $\sigma$.** For a Bernoulli variable $\sigma^2 = \theta(1-\theta) \le 1/4$, with equality at $\theta = 1/2$ (a parabola with maximum $1/4$), so $\sigma \le 1/2$. The resulting interval is at least as long as needed, which is the "conservative" choice. This is what we did for the weights, where the exam gave $\sigma^2 \le 4$.
2. **Use an ad hoc estimate.** For Bernoulli data, replace $\sigma$ by $\hat\sigma = \sqrt{\hat\Theta(1 - \hat\Theta)}$.
3. **Use the generic estimate** $\hat S_n$ from Section 12.4.

All three substitute an estimate for $\sigma$ inside a formula that was derived with the true $\sigma$. That is a further approximation, which is harmless for large $n$ because the estimates converge to $\sigma$. The lecture's reading list says explicitly that we are not responsible for the "$t$-based" confidence intervals; these correct the extra uncertainty from estimating $\sigma$ when $n$ is small, and we do not develop them.

> **Worked example 12.5: a poll (Recitation 23, Example 9.8)**
>
> Out of $n = 1200$ people polled in a state, $684$ support a candidate. Then $\hat\Theta = 684/1200 = 0.57$. We want a 95% interval for the true proportion $\theta$ using the three options, taking $v = \sigma^2$ equal to the given estimate each time.
>
> (a) With the sample variance. For Bernoulli data $\sum_i (X_i - \hat\Theta)^2 = n\hat\Theta(1-\hat\Theta)$, because the $684$ ones each contribute $(1 - 0.57)^2$ and the $516$ zeros each $(0.57)^2$. So $\hat S^2 = \frac{1200}{1199}(0.57)(0.43) = 0.24530$ and $1.96\sqrt{0.24530/1200} = 0.02802$.
>
> (b) With $\hat\Theta(1 - \hat\Theta) = 0.2451$: half-width $1.96\sqrt{0.2451/1200} = 0.02801$.
>
> (c) With the upper bound $1/4$: half-width $1.96\sqrt{0.25/1200} = 0.02829$.
>
> The intervals are $[0.5420, 0.5980]$, $[0.5420, 0.5980]$ and $[0.5417, 0.5983]$. For a large sample the three agree to the third decimal; the conservative one is a hair wider. A reasonable summary is "$57\% \pm 2.8$ percentage points".

> **Worked example 12.6: a large Poisson count (Fall 2010 final)**
>
> Alice's number $N$ of emails in an hour is Poisson with mean $\lambda$ unknown and large. The ML estimate is $\hat\lambda = N$ (Section 12.2). If $\lambda$ is large, $N$ is the sum of many independent Poisson$(1)$ pieces (split the hour into $\lambda$ equal slices), so by the CLT $N$ is approximately normal with mean $\lambda$ and variance $\lambda$. (Strictly, this splitting works when $\lambda$ is a whole number; for other $\lambda$ split into $m$ slices of mean $\lambda/m$ each, and the conclusion is the same.) Since $\sigma = \sqrt\lambda$ is unknown, use $\sqrt N$ in its place:
>
> $P\bigl(N - 1.96\sqrt N \le \lambda \le N + 1.96\sqrt N\bigr) \approx 0.95 .$
>
> If $N = 100$ emails were observed, $\sqrt N = 10$ and the interval is $[100 - 19.6,\ 100 + 19.6] = [80.4,\ 119.6]$. Two approximations are in play (normality of $N$, and replacing $\sqrt\lambda$ by $\sqrt N$), and both are explicitly flagged in the exam solution.

## 12.6 Linear regression

### The problem

You have pairs $(x_i, y_i)$, $i = 1, \ldots, n$, for instance years of education and income. A scatter plot looks roughly like a line. You want the line $y \approx \theta_0 + \theta_1 x$ that "best fits". Lecture 24 presents regression as an estimation problem with two unknown parameters, the intercept $\theta_0$ and the slope $\theta_1$.

For a candidate pair $(\theta_0, \theta_1)$ the model predicts $\hat y_i = \theta_0 + \theta_1 x_i$ at the $i$th point, and the **residual** is the miss $y_i - \hat y_i$. Positive and negative misses would cancel if we simply added them, so we add *squares*. The **least squares** estimates minimise

$$
S(\theta_0, \theta_1) = \sum_{i=1}^n (y_i - \theta_0 - \theta_1 x_i)^2 .
$$

### Derivation

Set both partial derivatives to zero. Write $\bar x = \frac1n\sum x_i$ and $\bar y = \frac1n\sum y_i$.

$$
\frac{\partial S}{\partial\theta_0} = -2\sum_i (y_i - \theta_0 - \theta_1 x_i) = 0
\;\Longrightarrow\; n\bar y - n\theta_0 - n\theta_1\bar x = 0
\;\Longrightarrow\; \theta_0 = \bar y - \theta_1\bar x .
$$

So the fitted line passes through the point of averages $(\bar x, \bar y)$. Next,

$$
\frac{\partial S}{\partial\theta_1} = -2\sum_i x_i (y_i - \theta_0 - \theta_1 x_i) = 0 .
$$

Substitute $\theta_0 = \bar y - \theta_1\bar x$: $\sum_i x_i\bigl[(y_i - \bar y) - \theta_1(x_i - \bar x)\bigr] = 0$, so $\theta_1 = \dfrac{\sum_i x_i (y_i - \bar y)}{\sum_i x_i (x_i - \bar x)}$. Both sums are unchanged if the leading factor $x_i$ (the one outside the brackets) is replaced by $x_i - \bar x$, because $\bar x\sum_i (y_i - \bar y) = 0$ and $\bar x\sum_i (x_i - \bar x) = 0$. Therefore

$$
\hat\theta_1 = \frac{\sum_{i=1}^n (x_i - \bar x)(y_i - \bar y)}{\sum_{i=1}^n (x_i - \bar x)^2},
\qquad
\hat\theta_0 = \bar y - \hat\theta_1\bar x .
$$

The solution is a minimum, not just a stationary point: $S$ is a quadratic in $(\theta_0,\theta_1)$ whose second-derivative matrix is $\begin{bmatrix} 2n & 2\sum x_i\\ 2\sum x_i & 2\sum x_i^2\end{bmatrix}$, with positive top-left entry $2n$ and determinant $4\bigl[n\sum x_i^2 - (\sum x_i)^2\bigr] = 4n\sum_i (x_i - \bar x)^2 > 0$ unless all $x_i$ are equal (and in that case no slope can be determined at all). A quadratic whose second-derivative matrix has a positive top-left entry and a positive determinant is bowl-shaped (convex), so its only stationary point is its global minimum.

> **Worked example 12.7: a five-point fit**
>
> Take $x = 1, 2, 3, 4, 5$ and $y = 2.3, 3.1, 5.4, 6.2, 8.5$. Then $\bar x = 3$, $\bar y = 5.1$. The deviations of $x$ are $-2,-1,0,1,2$ and of $y$ are $-2.8, -2.0, 0.3, 1.1, 3.4$. So $\sum (x_i - \bar x)(y_i - \bar y) = 5.6 + 2.0 + 0 + 1.1 + 6.8 = 15.5$ and $\sum (x_i - \bar x)^2 = 4 + 1 + 0 + 1 + 4 = 10$.
>
> Hence $\hat\theta_1 = 1.55$ and $\hat\theta_0 = 5.1 - 1.55\cdot 3 = 0.45$. The fitted values are $2.00,\ 3.55,\ 5.10,\ 6.65,\ 8.20$, the residuals are $0.3, -0.45, 0.3, -0.45, 0.3$ (they sum to zero, as the first equation requires), and the sum of squared residuals is $0.09 + 0.2025 + 0.09 + 0.2025 + 0.09 = 0.675$.

### Why it is also maximum likelihood

Suppose the data come from the model $Y_i = \theta_0 + \theta_1 x_i + W_i$ where the noises $W_i$ are independent $N(0, \sigma^2)$. Then $Y_i$ has density $\frac{1}{\sqrt{2\pi}\sigma}\exp\{-(y_i - \theta_0 - \theta_1 x_i)^2/(2\sigma^2)\}$, and the joint likelihood is

$$
c\cdot\exp\Bigl\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \theta_0 - \theta_1 x_i)^2\Bigr\},
$$

with $c$ constant in $\theta_0,\theta_1$. The logarithm is $\log c - S(\theta_0,\theta_1)/(2\sigma^2)$, so maximising the likelihood is *exactly* minimising $S$, whatever $\sigma$ is. In the lecture's words, least squares is equivalent to pretending the noise terms are i.i.d. normal. This closes the loop with Section 12.2: regression is maximum likelihood with a particular noise model. If the noise is not normal, least squares is still a sensible fitting rule, but it is no longer the ML estimate.

### The meaning of the slope formula

The lecture gives a second reading of $\hat\theta_1$. In the model $Y = \theta_0 + \theta_1 X + W$ with $W$ independent of $X$ and with zero mean, $\operatorname{cov}(X, Y) = \theta_1\operatorname{var}(X)$ because $\operatorname{cov}(X, W) = 0$. So $\theta_1 = \operatorname{cov}(X,Y)/\operatorname{var}(X)$. The formula for $\hat\theta_1$ replaces the covariance and variance by their natural sample versions (sums of products of deviations, sums of squared deviations; the common factor $1/n$ cancels).

### Other functions of $x$, and the dangers

The model is *linear in the parameters*, not necessarily in $x$. To fit $y \approx \theta_0 + \theta_1 h(x)$ with, say, $h(x) = x^2$, apply exactly the same formulas to the pairs $(h(x_i), y_i)$. Problem Set 11 offers five data points.

| $x$ | 0.8 | 2.5 | 5 | 7.3 | 9.1 |
|---|---|---|---|---|---|
| $y$ | $-2.3$ | $20.9$ | $103.5$ | $215.8$ | $334$ |

*Linear model.* $\bar x = 4.94$, $\bar y = 134.38$, giving $\hat\theta_1 = 40.53$, $\hat\theta_0 = -65.86$, with sum of squared residuals $3455.0$. *Quadratic model* $y \approx \beta_0 + \beta_1 x^2$: $\overline{x^2} = 33.598$, giving $\hat\beta_1 = 4.091$, $\hat\beta_0 = -3.075$ and a sum of squared residuals of only $28.07$. (The published solution rounds these to $4.09$ and $-3.07$.) The picture shows why the quadratic shape fits so much better: the data curve upwards, a straight line cannot follow them.

<!-- visual:f12-2 -->

Lecture 24 adds a list of cautions that we record, without developing them.

- **Too many parameters.** With 10 data points a polynomial of degree 9 passes through every point and makes the residuals zero, yet gives a wildly oscillating curve that predicts nothing. The lecturer's rule of thumb: avoid having too many parameters for too few data.
- **Reporting beyond the line.** In practice one also reports confidence intervals for the $\theta_i$, the "standard error" (an estimate of $\sigma$) and the quantity $R^2$, a measure of explanatory power. A common sample version is $R^2 = 1 - \sum_i (y_i - \hat y_i)^2/\sum_i (y_i - \bar y)^2$, the fraction of the variation of $y$ that the model accounts for (this is our rendering of the lecture's verbal description, which compares the variance of $Y$ with the variance left when $X$ is known). For the five-point fit of Worked example 12.7, $R^2 = 1 - 0.675/24.7 = 0.973$. For the Problem Set 11 data with total sum of squares $78990.07$, the linear model gives $R^2 = 1 - 3455.0/78990.07 = 0.956$ and the quadratic model $0.9996$.
- **Correlation is not causation.** A good linear fit shows a close association. It does not show whether $X$ causes $Y$, $Y$ causes $X$, or something else causes both.
- Further concerns the lecture names: heteroskedasticity (noise variance changing with $x$), multicollinearity (explanatory variables that are nearly copies of each other), and multiple regression with several explanatory variables.

## 12.7 Binary hypothesis testing

### The decision problem

Estimation asks "what is $\theta$?". Often the real question is a yes/no decision: is the part defective, does the signal contain a target, is the new drug better than the old? **Binary hypothesis testing** formalises the case of two candidate models for the data $X$:

- the **null hypothesis** $H_0$: $X \sim p_X(x; H_0)$ (or density $f_X(x;H_0)$), the default model, the status quo;
- the **alternative hypothesis** $H_1$: $X \sim p_X(x; H_1)$.

The notation $p_X(x;H_0)$ again has a semicolon, not a bar: $H_0$ is not an event with a probability, it is a name for a model. We assume here both models are completely specified (a "simple" hypothesis); Section 12.10 relaxes this.

A **test** is a rule for deciding after seeing $x$. Any test is described by its **rejection region** $R$, a subset of the set of possible data vectors: *reject $H_0$ if and only if $x \in R$*. The data space is cut into two pieces, the rejection region and its complement, the acceptance region. For one-dimensional data a typical region is "$x > \xi$", a threshold $\xi$ (the Greek letter xi). For vector data, $R$ is a set in $n$ dimensions.

### The two ways to be wrong

There are two possible errors, and they are not interchangeable.

| | $H_0$ true | $H_1$ true |
|---|---|---|
| data in $R$ (reject $H_0$) | **Type I error** (false rejection, false alarm) | correct |
| data not in $R$ (accept $H_0$) | correct | **Type II error** (false acceptance, missed detection) |

Their probabilities are

$$
\alpha(R) = P(X \in R;\ H_0), \qquad \beta(R) = P(X \notin R;\ H_1).
$$

Both are computed under a fixed, specified model, so both are ordinary probabilities. A medical analogy: $H_0$ = "patient healthy". A Type I error is a false alarm (a healthy patient is sent for treatment); a Type II error is a missed detection (a sick patient is sent home). The analogy is useful but incomplete, since which error is worse depends entirely on the application. For a spam filter, calling a real email spam is the costly error.

> **Key idea: the trade-off**
>
> Enlarging the rejection region catches more true $H_1$ cases (so $\beta$ falls, or at least cannot rise) but also catches more true $H_0$ cases (so $\alpha$ rises, or at least cannot fall). One can make $\beta = 0$ by always rejecting, and then $\alpha = 1$. One can make $\alpha = 0$ by never rejecting, and then $\beta = 1$. A test lives somewhere in between, and the whole theory is about getting the best possible compromise.

The interactive shows two bell curves, the density of the data under $H_0$ and under $H_1$, with a movable threshold. The two coloured tail areas are $\alpha$ and $\beta$. Drag the threshold and watch one grow as the other shrinks; then change the sample size and see both shrink together.

<!-- visual:i12-2 -->

## 12.8 The likelihood ratio test

### Where the shape of the test comes from

With no guidance, the rejection region could be any set. Lecture 24 gets a principled shape from the Bayesian case, which we met in Chapter 11. If $H_0$ and $H_1$ have prior probabilities $P(H_0)$ and $P(H_1)$, the MAP rule chooses $H_1$ when $P(H_1 \mid X = x) > P(H_0 \mid X = x)$. By Bayes' rule each posterior is (likelihood times prior) divided by the same $P(X = x)$, so the condition is $P(X = x \mid H_1)P(H_1) > P(X = x\mid H_0)P(H_0)$, that is,

$$
\frac{P(X = x\mid H_1)}{P(X = x\mid H_0)} > \frac{P(H_0)}{P(H_1)} .
$$

The left side compares how well each hypothesis explains the observed data; it is called the **likelihood ratio**, $\ell(x)$. The right side, built from the priors, is the threshold.

In classical statistics there are no priors, so we cannot compute the threshold. But we keep the structure and set the threshold by another consideration.

> **Definition: likelihood ratio test (LRT)**
>
> Let $\ell(x) = \dfrac{p_X(x;H_1)}{p_X(x;H_0)}$ in the discrete case, and $\ell(x) = \dfrac{f_X(x;H_1)}{f_X(x;H_0)}$ in the continuous case. The LRT with threshold $\xi$ rejects $H_0$ if and only if $\ell(x) > \xi$.
>
> The threshold $\xi$ is chosen so that the false rejection probability is a prescribed small number: $P(\ell(X) > \xi;\ H_0) = \alpha$, with $\alpha$ typically $0.05$. (For discrete data this equation may have no solution; one then takes the largest achievable value that does not exceed $\alpha$, as in Worked example 12.8.)

Reading $\ell(x)$: "how much better does $H_1$ explain the data than $H_0$?". A large ratio means the data would be quite likely under $H_1$ and quite unlikely under $H_0$, so we doubt $H_0$. The number $\alpha$ is called the **significance level** (false rejection probability) of the test. Its choice is made *before* looking at the data, and $\beta$ is then whatever it turns out to be.

By committing to the LRT we replace the hard problem "find the best set $R$ in $n$-dimensional space" by "find a single threshold on the real line", because the data have been compressed to the one number $\ell(x)$. Any one-number summary of the data used to decide is called a **statistic**.

### Why the likelihood ratio is the right statistic

The course states, without proof, that the LRT is optimal: for a given $\alpha$, no other test has a smaller $\beta$. The lecturer draws it as a trade-off curve: LRTs give the lowest curve of achievable $(\alpha, \beta)$ pairs, and every other test sits above it. Here is a proof in the discrete case, which is our addition and goes beyond what Lecture 25 proves.

> **Theorem 12.2 (the LRT is optimal; discrete case)**
>
> Let $R = \{x : p_1(x) > \xi\,p_0(x)\}$ with $\xi \ge 0$, where $p_0, p_1$ are the PMFs under $H_0, H_1$. Let $R'$ be any other rejection region with $\alpha(R') \le \alpha(R)$. Then $\beta(R') \ge \beta(R)$.

**Proof.** Consider the sum, over all data values $x$, of $\bigl(\mathbf 1_R(x) - \mathbf 1_{R'}(x)\bigr)\bigl(p_1(x) - \xi p_0(x)\bigr)$, where $\mathbf 1_A$ is $1$ on $A$ and $0$ elsewhere. Every term is non-negative. If $x \in R \setminus R'$, the first factor is $+1$, and the second is positive by the definition of $R$. If $x \in R' \setminus R$, the first factor is $-1$ and the second is $\le 0$ because $x \notin R$. If $x$ is in both sets or neither, the first factor is $0$. So

$$
0 \le \bigl[P_1(R) - P_1(R')\bigr] - \xi\bigl[P_0(R) - P_0(R')\bigr],
$$

where $P_j(A) = \sum_{x\in A}p_j(x)$. Now $P_0(R) - P_0(R') = \alpha(R) - \alpha(R') \ge 0$ by assumption, so $\xi[\ldots] \ge 0$, hence $P_1(R) \ge P_1(R')$. Since $\beta = 1 - P_1(\text{region})$, this is $\beta(R) \le \beta(R')$. ∎

Remember the limits of this statement. For discrete data the achievable values of $\alpha$ jump (see below), and the theorem compares the LRT only with tests whose $\alpha$ is *at most the LRT's own* $\alpha(R)$. If the LRT's $\alpha(R)$ falls below the level you are allowed (say $0.0107$ against an allowance of $0.05$), a test that is not an LRT can spend the unused allowance and achieve a lower $\beta$, sometimes noticeably lower; Worked example 12.8 shows an instance and explains why such tests are not used.

## 12.9 Likelihood ratio tests in four examples

### A discrete example: Bernoulli data

> **Worked example 12.8: is the coin 0.5 or 0.75?**
>
> A coin is tossed $n = 10$ times. $H_0 : \theta = 1/2$ versus $H_1 : \theta = 3/4$. For $k$ heads,
>
> $\ell(k) = \dfrac{(3/4)^k(1/4)^{10-k}}{(1/2)^{10}} = \dfrac{3^k}{4^{10}}\cdot 2^{10} = \dfrac{3^k}{2^{10}}$
>
> (using $(3/4)^k (1/4)^{10-k} = 3^k/4^{10}$ and $1/(1/2)^{10} = 2^{10}$). This increases with $k$, so the LRT is: reject $H_0$ if $K \ge c$ for some integer $c$. Under $H_0$, $K \sim \mathrm{Binomial}(10, 1/2)$, and under $H_1$, $K\sim\mathrm{Binomial}(10, 3/4)$. The exact error probabilities are:
>
> | $c$ | $\alpha = P(K \ge c; H_0)$ | $\beta = P(K \le c - 1; H_1)$ |
> |---|---|---|
> | 6 | 0.3770 | 0.0781 |
> | 7 | 0.1719 | 0.2241 |
> | 8 | 0.0547 | 0.4744 |
> | 9 | 0.0107 | 0.7560 |
> | 10 | 0.0010 | 0.9437 |
>
> For example, with $c = 9$: $\alpha = (\binom{10}{9} + \binom{10}{10})/2^{10} = 11/1024 = 0.0107$.
>
> To obtain $\alpha \le 0.05$ with a test of the form $K \ge c$ we are forced to take $c = 9$, with $\alpha = 0.0107$, well below $5\%$, and then $\beta = 0.756$: three times in four, a coin of bias $3/4$ goes unnoticed. Ten tosses simply carry little information, and by Theorem 12.2 no test whatsoever with $\alpha \le 0.0107$ has a smaller $\beta$. Because $K$ is discrete we cannot hit $\alpha = 0.05$ exactly; $c = 8$ would give $0.0547$, just over.
>
> Be careful with what Theorem 12.2 does *not* say. A rule of a different shape can spend the unused allowance $0.05 - 0.0107$. The region $\{8, 10\}$, which rejects on $8$ or $10$ heads but *not* on $9$, has $\alpha = (45 + 1)/1024 = 0.0449 \le 0.05$ and $\beta = 1 - P(K = 8; H_1) - P(K = 10; H_1) = 1 - 0.2816 - 0.0563 = 0.6621$, clearly below $0.756$. (A brute-force search over all $2^{11}$ regions confirms that nothing with $\alpha \le 0.05$ does noticeably better.) There is no contradiction: the theorem only compares the LRT with tests whose $\alpha$ is at most $0.0107$, and $\{8, 10\}$ has a larger $\alpha$. But nobody would use it, because $9$ heads is stronger evidence for $H_1$ than $8$ heads, yet the rule rejects on $8$ and accepts on $9$. Discrete data simply leave gaps in the achievable values of $\alpha$; in practice one uses the threshold rule and accepts its smaller $\alpha$. (More advanced treatments close the gap by tossing an auxiliary coin when $K = 8$, rejecting with probability $(0.05 - 11/1024)/(45/1024) = 0.8933$; that randomised LRT has $\alpha = 0.05$ exactly and $\beta = 0.5044$. This goes beyond the course.)

### Normal data: testing a mean

> **Worked example 12.9: $N(0,1)$ versus $N(1,1)$ (Lecture 25)**
>
> The data are $n$ i.i.d. observations, $H_0: X_i \sim N(0,1)$, $H_1 : X_i \sim N(1,1)$. The likelihood ratio is
>
> $\ell(x) = \dfrac{(2\pi)^{-n/2}\exp\{-\sum_i (x_i - 1)^2/2\}}{(2\pi)^{-n/2}\exp\{-\sum_i x_i^2/2\}} = \exp\Bigl\{-\tfrac12\sum_i (x_i^2 - 2x_i + 1) + \tfrac12\sum_i x_i^2\Bigr\} = \exp\Bigl\{\sum_i x_i - \tfrac n2\Bigr\}.$
>
> The ratio is increasing in $\sum_i x_i$, so $\ell(x) > \xi \iff \sum_i x_i > \xi'$, where $\xi' = \log\xi + n/2$. The test statistic is the sum (equivalently, the sample mean): a large total is evidence for the larger mean.
>
> To choose $\xi'$: under $H_0$ the sum $\sum_i X_i$ is normal with mean $0$ and variance $n$ (sums of independent normals are normal, Chapter 6). We need $P(\sum_i X_i > \xi'; H_0) = 1 - \Phi(\xi'/\sqrt n) = 0.05$, so $\xi' = 1.645\sqrt n$.
>
> For $n = 9$: $\xi' = 1.645\cdot 3 = 4.935$, which is a sample-mean threshold $0.548$. Under $H_1$ the sum has mean $9$ and standard deviation $3$, so
>
> $\beta = P\bigl(\textstyle\sum X_i \le 4.935;\ H_1\bigr) = \Phi\bigl((4.935 - 9)/3\bigr) = \Phi(-1.355) = 0.0877 .$
>
> How does $\beta$ depend on the sample size at fixed $\alpha = 0.05$? In general $\beta = \Phi(1.645 - \sqrt n)$: $n = 1$ gives $0.7405$; $n = 4$ gives $0.3613$; $n = 9$ gives $0.0877$; $n = 16$ gives $0.0093$. More data makes both errors small, which a single observation cannot.

The optimality of this test shows up numerically. Suppose we ignore eight of the nine observations and use only the first one: reject if $X_1 > 1.645$. Its $\alpha$ is also $0.05$ but $\beta = \Phi(0.645) = 0.7405$, against $0.0877$ for the LRT. The figure plots the whole trade-off curve $(\alpha, \beta)$ for both rules as the threshold moves.

<!-- visual:f12-3 -->

### Normal data: testing a variance

> **Worked example 12.10: $N(0,1)$ versus $N(0,4)$ (Lecture 25)**
>
> Both hypotheses have mean $0$; $H_1$ has variance $4$ (standard deviation $2$). For one observation the density ratio is
>
> $\dfrac{(1/(2\sqrt{2\pi}))e^{-x^2/8}}{(1/\sqrt{2\pi})e^{-x^2/2}} = \dfrac12 e^{-x^2/8 + x^2/2} = \dfrac12 e^{3x^2/8},$
>
> so for $n$ independent observations $\ell(x) = 2^{-n}\exp\{\tfrac38\sum_i x_i^2\}$. This is increasing in $\sum_i x_i^2$, so the LRT rejects $H_0$ when $\sum_i X_i^2 > \xi'$. Large values of the data, on either side of zero, point to the larger variance.
>
> Under $H_0$, $\sum_i X_i^2$ is a sum of squares of $n$ independent standard normals. This is a derived-distribution problem (Chapter 6): the lecture notes that, in principle, one finds the distribution of one $X_i^2$ and convolves $n$ copies, and that the result is tabulated as the **chi-square distribution** (with $n$ degrees of freedom). For $n = 4$ the table value with $5\%$ above is $9.488$, so $\xi' = 9.488$ and $\alpha = 0.05$.
>
> Under $H_1$ each $X_i = 2Z_i$ with $Z_i$ standard normal, so $\sum_i X_i^2 = 4\sum_i Z_i^2$ and
>
> $\beta = P\bigl(4\chi^2_4 \le 9.488\bigr) = P\bigl(\chi^2_4 \le 2.372\bigr) = 0.3323 .$
>
> The lecture only goes as far as "find the distribution from the tables". The final number is our computation.

### Exponential data: the form of the region from a Spring 2009 exam question

> **Worked example 12.11: exponential rates 1 versus 2**
>
> Two independent observations $X_1, X_2$ are exponential with rate $\theta$; $H_0 : \theta = 1$ and $H_1 : \theta = 2$. The likelihood ratio is
>
> $\ell(x) = \dfrac{2e^{-2x_1}\cdot 2e^{-2x_2}}{e^{-x_1}\cdot e^{-x_2}} = 4e^{-(x_1 + x_2)}.$
>
> This is *decreasing* in $x_1 + x_2$, so $\ell(x) > \xi$ is equivalent to $x_1 + x_2 < s$ for a constant $s = \log(4/\xi)$. (Intuitively: a larger rate means shorter waiting times, so small observations favour $H_1$.) The exam asks only for the shape of $R$.
>
> We can also set the threshold. Under $H_0$, $X_1 + X_2$ is Erlang of order 2 with rate 1 (Chapter 8) and $P(X_1 + X_2 < s) = 1 - e^{-s}(1 + s)$. Setting this equal to $0.05$ gives $s = 0.3554$ (solved numerically). Under $H_1$, $P(X_1 + X_2 \ge s) = e^{-2s}(1 + 2s)$, so $\beta = e^{-0.7107}(1 + 0.7107) = 0.8405$. Two exponential observations are very weak evidence at this level.

## 12.10 Composite hypotheses and significance tests

### One hypothesis against many

Suppose someone claims a coin is fair. We toss it $1000$ times and see $472$ heads. Now $H_0: p = 1/2$ is simple, but the alternative $H_1 : p \ne 1/2$ is **composite**: it contains $p = 0.6$, $p = 0.51$, $p = 0.48$, and so on. There is no single $H_1$ density to put in a likelihood ratio, and no single $\beta$. Lecture 25 handles this by following the shape of the logic and testing only the null hypothesis against "something else".

The recipe has four steps.

1. **Pick a statistic**, a single-number summary of the data. The exact order of heads and tails is irrelevant to fairness, so we take $S$, the number of heads.
2. **Pick the shape of the rejection region.** If the coin is fair, $S$ should be near $n/2 = 500$. Treat a value far from $500$ as an outlier: reject if $|S - 500| > \xi$.
3. **Pick a significance level**, for example $\alpha = 0.05$.
4. **Choose the critical value** $\xi$ so that $P(\text{reject } H_0;\ H_0) = \alpha$.

> **Worked example 12.12: the 1000 tosses (Lecture 25)**
>
> Under $H_0$, $S$ is binomial with mean $500$ and variance $1000\cdot\frac12\cdot\frac12 = 250$, standard deviation $\sqrt{250} = 15.81$. By the CLT, $S$ is approximately normal, so $P(|S - 500| \le 1.96\cdot 15.81) \approx 0.95$. Since $1.96\cdot 15.81 = 30.99 \approx 31$, we take $\xi = 31$: reject $H_0$ if $S < 469$ or $S > 531$.
>
> The observed value is $|472 - 500| = 28 < 31$. **We do not reject** $H_0$ at the 5% level. The standardised distance is $28/15.81 = 1.77$ standard deviations.
>
> What this does not say: that the coin is fair. It says that the data are not extreme enough to rule fairness out *with this test at this level*. A coin with $p = 0.55$ would be caught by this test only with probability $0.886$ (our computation: under $p = 0.55$, $S$ is approximately normal with mean $550$ and standard deviation $\sqrt{247.5}$, and we need $P(S > 531) + P(S < 469)$). So a failure to reject is weaker than a proof of fairness, and a coin with $p$ very close to $0.5$ cannot be told from a fair one with a thousand tosses.

### Is my die fair? The chi-square test

For a six-sided die the null hypothesis is $H_0 : p_i = 1/6$ for each face. Roll it $n$ times and record the counts $N_1, \ldots, N_6$, with $N_i$ the number of times face $i$ appeared. Under $H_0$ the expected count of face $i$ is $np_i = n/6$. The slides propose the statistic

$$
T = \sum_{i=1}^{6}\frac{(N_i - np_i)^2}{np_i}
$$

(squared deviation from expectation, scaled by the expectation) and the rule: reject $H_0$ if $T > \xi$, with $\xi$ chosen so that $P(T > \xi; H_0) = 0.05$. For large $n$, $T$ has approximately a chi-square distribution (CLT plus a derived-distribution calculation), available in tables. The degrees of freedom equal the number of categories minus one, here $5$. This convention is standard in statistics; the lecture says only that tables are available. For $5$ degrees of freedom the 95th percentile is $11.07$.

> **Worked example 12.13: a die rolled 600 times**
>
> Suppose the counts for faces 1 to 6 are $85, 110, 95, 120, 88, 102$ (they add to $600$, and each expected count is $100$). Then
>
> $T = \dfrac{(-15)^2 + 10^2 + (-5)^2 + 20^2 + (-12)^2 + 2^2}{100} = \dfrac{225 + 100 + 25 + 400 + 144 + 4}{100} = 8.98 .$
>
> This is below $11.07$, so we do not reject fairness at the 5% level. (The counts are our own numbers, chosen for the illustration.)

### Do I have the correct distribution?

The same idea tests whether data follow a claimed PDF: cut the range into bins, let $np_i$ be the expected incidence of bin $i$ computed from the claimed PDF and $N_i$ the observed count, and apply the chi-square test as for the die. Lecture 25 also mentions the **Kolmogorov–Smirnov test**: compare the empirical CDF $\hat F_X$ of the data with the claimed CDF $F_X$ through $D_n = \max_x|F_X(x) - \hat F_X(x)|$ and reject when $\sqrt n\,D_n$ exceeds about $1.36$ (the slide gives $P(\sqrt n D_n \ge 1.36) \approx 0.05$). The slides close with a list of what lies beyond the course: systematic ways to find the shape of rejection regions, estimating an unknown PDF, recursive signal processing, model selection, and methods for high-dimensional data.

### Remarks

- The probability $\alpha$ is *chosen*; a "significant" result at the 5% level means that the data fell in a rejection region that, if $H_0$ were true, would be reached in at most 5% of repetitions. It is not the probability that $H_0$ is true; in classical statistics $H_0$ has no probability.
- With the same data, $H_0$ may be rejected at the 5% level and not at the 1% level. As the level goes down, the threshold moves out and the test rejects less.
- Choosing the statistic, the shape of $R$ and the level *after* seeing the data invalidates the stated error probabilities. Decide before looking.
- Our 28-versus-31 example is close to the threshold: the two-sided tail probability of an observation this far from 500 is about $0.077$, just above $0.05$. A different choice of level would have flipped the conclusion, which is a good reason to report the size of the deviation, not only the verdict.

### Putting it together: a final-exam style problem

The Spring 2009 and Fall 2010 finals combine questions on estimation, intervals and likelihood ratio tests with cumulative questions from the earlier units. The question types and where this book teaches them:

| Typical question | Tool | Where |
|---|---|---|
| Counting, conditional probability, Bayes | axioms, multiplication rule, total probability | Chapters 1 to 3 |
| PMF, mean and variance of a discrete random variable, sums of independent variables | expected value rule, linearity | Chapter 4 |
| Densities, derived distributions, joint and conditional densities | integration, CDF method | Chapters 5 and 6 |
| Covariance, conditional expectation, iterated expectations, sums of a random number of terms | law of iterated expectations, law of total variance | Chapter 7 |
| Poisson and Bernoulli processes, merging, splitting, interarrival times | memorylessness | Chapter 8 |
| Markov chains: steady state, absorption, recurrent classes | balance equations, absorption equations | Chapter 9 |
| Chebyshev, WLLN, CLT approximations | Markov and Chebyshev inequalities, normal approximation | Chapter 10 |
| MAP and LMS estimation, linear least squares | Bayes rule, conditional mean | Chapter 11 |
| ML estimate, confidence interval, likelihood ratio test | this chapter | Sections 12.2 to 12.10 |

The next example uses the three statistical tools together, and borrows one idea from Chapter 8 (a sum of independent Poisson counts is Poisson).

> **Worked example 12.14: counts per minute, estimate, interval, test**
>
> A detector records the number of particles in each of $n = 25$ one-minute intervals; the counts $N_1, \ldots, N_{25}$ are i.i.d. Poisson with unknown mean $\lambda$, and the observed total is $S = \sum N_i = 200$. (The data are ours, in the style of Problem Set 11, problem 1.)
>
> *(a) Estimate.* As in Section 12.2, the ML estimate is the sample mean, $\hat\lambda = S/n = 8$.
>
> *(b) 95% interval.* The variance of a Poisson count equals its mean, which is unknown, so plug in $\hat\lambda$ (the second option for unknown $\sigma$): $\hat\sigma^2 = 8$ and the half-width is $1.96\sqrt{8/25} = 1.109$. The interval is $[6.89,\ 9.11]$.
>
> *(c) Test.* Decide between $H_0 : \lambda = 7$ and $H_1 : \lambda = 9$. The total $S$ is Poisson with mean $25\lambda$ (Theorem 8.2), and the likelihood ratio is $\left(\tfrac97\right)^S e^{-2n}$, which increases with $S$. So the LRT rejects $H_0$ when $S > \xi$. Under $H_0$, $S$ has mean and variance $175$. For $\alpha = 0.05$ the CLT gives $\xi \approx 175 + 1.645\sqrt{175} = 196.76$, so reject when $S \ge 197$. The observed $S = 200$ lies in the rejection region: **reject $H_0$**.
>
> *(d) Type II error.* Under $H_1$, $S$ has mean and variance $225$ (standard deviation $15$), so $\beta \approx P(S \le 196.76;\ H_1) \approx \Phi\!\left(\frac{196.76 - 225}{15}\right) = \Phi(-1.88) \approx 0.030$.
>
> Notes: the interval in (b) contains both $7$ and $9$, which does not contradict the test in (c): the interval summarises all plausible values of $\lambda$, while the test compares two specific values with the error trade-off fixed at $\alpha = 0.05$. The normal approximation is used without the continuity correction of Section 10.12, and the exact Poisson tail $P(S \ge 197;\ H_0)$ is $0.054$, so the true level is close to but not exactly $0.05$.

## 12.11 Exercises

1. **(Concept)** In classical statistics, which of these statements are meaningful, and which are not? Explain each in one or two sentences. (a) "$P(\theta > 2) = 0.3$, where $\theta$ is the true mean weight of a sack." (b) "$E_\theta[\hat\Theta_n] = \theta$ for every $\theta$." (c) "The probability that $H_0$ is true is $0.04$." (d) "$P(X \in R;\ H_0) = 0.05$." (e) "The likelihood $p_X(x;\theta)$, viewed as a function of $\theta$, must add up to $1$."
2. **(Computation)** Five days of particle counts are $3, 5, 2, 4, 6$, modelled as independent Poisson with unknown mean $\lambda$. (a) Derive the ML estimate and evaluate it. (b) Show that the ML estimator is unbiased and find its variance. (c) Estimate its standard deviation from the data.
3. **(Computation)** (Adapted from Problem Set 11 and the Spring 2009 final.) The total weight of $1000$ panes is $2340$ pounds. Assuming i.i.d. exponential weights with rate $\theta$, find the ML estimate of $\theta$. What mean pane weight does it correspond to?
4. **(Proof)** Let $X_1, \ldots, X_n$ be i.i.d. uniform on $[0, \theta]$ and $M = \max_i X_i$. (a) Show that the density of $M$ is $nt^{n-1}/\theta^n$ on $[0,\theta]$ and that $E[M] = n\theta/(n+1)$. (b) Show that $\tilde\Theta = \frac{n+1}{n}M$ is unbiased. (c) For $n = 5$ and the observations $3.1, 7.4, 5.2, 6.6, 2.0$, give both the ML estimate and the corrected estimate.
5. **(Computation)** (Adapted from Recitation 23.) For the data $2, 4, 4, 6$, find the ML estimates of the mean and variance of a normal model, and the unbiased variance estimate $\hat S^2$. By what factor is the expectation of the ML variance estimator smaller than $\sigma^2$ when $n = 4$?
6. **(Derivation)** (Adapted from Problem Set 11, problem 3.) In a Bernoulli process with unknown success probability $q$, the interarrival times $T_1, T_2, \ldots$ are independent geometric with $P(T = t) = q(1-q)^{t-1}$, $t = 1, 2, \ldots$. (a) Find the ML estimate $\hat q_k$ from $T_1 = t_1, \ldots, T_k = t_k$, and evaluate it for $(2, 1, 4, 1, 2)$. (b) Use Chebyshev's inequality to find how many observations $k$ guarantee $P(|\frac1k\sum T_i - \frac1q| \le 0.1) \ge 0.95$ for every $q \ge 1/2$. Recall $\operatorname{var}(T) = (1-q)/q^2$.
7. **(Proof)** Prove that $\hat S_n^2 = \frac{1}{n-1}\sum (X_i - M_n)^2$ is an unbiased estimator of $\sigma^2$, starting from the identity $\sum(X_i - \theta)^2 = \sum(X_i - M_n)^2 + n(M_n - \theta)^2$. Evaluate $\hat S^2$ for the data $1, 2, 6$.
8. **(Computation)** (Adapted from Problem Set 11.) A truck carries $2000$ panes with total weight $5100$ pounds, the weights being i.i.d. with $\operatorname{var}(W_i) \le 9$. Give approximate 95% and 99% confidence intervals for the mean pane weight.
9. **(Computation)** (Adapted from Recitation 23, Example 9.8.) In a poll of $800$ voters, $296$ support a proposal. Give 95% confidence intervals for the proportion of supporters, using (a) $\hat S_n^2$, (b) $\hat\Theta(1-\hat\Theta)$, (c) the upper bound for the variance.
10. **(Application)** A pollster wants a 95% interval with half-width at most $0.03$ whatever the true proportion. How many people are needed? How many for 99% confidence?
11. **(Application)** A call centre counts $N = 100$ calls in an hour; model $N$ as Poisson with large unknown mean $\lambda$. Give approximate 95% and 90% confidence intervals for $\lambda$ and state the two approximations used.
12. **(Concept)** (a) A student says: "My 95% interval is $[2.216, 2.464]$, so the true mean is inside with probability $0.95$." Correct the statement. (b) A thousand laboratories independently run the same experiment and each reports a 95% interval. How many do you expect to miss the truth, and what is the standard deviation of that number? (c) For Bernoulli data with $p = 0.3$ and $n = 30$, the exact coverage of the nominal 95% interval with known $\sigma$ is $0.9298$. Explain in a few sentences why it is not exactly $0.95$.
13. **(Computation)** Fit a least squares line to the points $(0, 1), (1, 3), (2, 2), (3, 5)$. Give $\hat\theta_0, \hat\theta_1$, the fitted values, the residuals, the sum of squared residuals and $R^2 = 1 - \mathrm{SSR}/\mathrm{SST}$.
14. **(Proof)** Show that for a least squares line (a) the residuals $e_i = y_i - \hat y_i$ sum to zero, (b) $\sum_i (x_i - \bar x)e_i = 0$, and (c) $\hat\theta_1 = \operatorname{cov}(X,Y)/\operatorname{var}(X)$ in the model $Y = \theta_0 + \theta_1X + W$ with $W$ independent of $X$ with mean zero. Check (a) and (b) on Exercise 13.
15. **(Computation)** (Binary test, discrete data.) A coin is tossed $12$ times. $H_0: \theta = 1/2$, $H_1 : \theta = 3/4$. (a) Show that the LRT rejects for large $K$, the number of heads. (b) Among the likelihood ratio tests (rules "reject if $K \ge c$"), find the one with the smallest $\beta$ subject to $\alpha \le 0.05$, and give $\alpha$ and $\beta$. (c) A Bayesian with $P(H_0) = 0.8$, $P(H_1) = 0.2$ uses the threshold $\xi = P(H_0)/P(H_1)$. What rejection rule results, and what are its $\alpha$ and $\beta$?
16. **(Computation)** (Binary test, normal data.) $H_0: X_i \sim N(0,1)$, $H_1: X_i \sim N(0.5, 1)$, i.i.d. (a) For $n = 16$ and $\alpha = 0.05$ find the rejection rule in terms of the sample mean and compute $\beta$. (b) What is the smallest $n$ with $\alpha \le 0.05$ and $\beta \le 0.05$?
17. **(Computation)** (Variance test.) $H_0 : X_i \sim N(0,1)$ and $H_1: X_i \sim N(0, 9)$, $n = 2$ observations. (a) Derive the LRT. (b) Given that, under $H_0$, $X_1^2 + X_2^2$ has an exponential distribution with mean $2$ (the chi-square law with $2$ degrees of freedom), find the threshold for $\alpha = 0.05$. (c) Find $\beta$.
18. **(Application)** (a) A coin shows $560$ heads in $1000$ tosses. Test fairness at the 5% level using the lecture's method, and then at the 1% level. (b) A die rolled $300$ times gives the counts $40, 55, 52, 38, 60, 55$. Test fairness at the 5% level (use $11.07$ as the 95th percentile of the chi-square law with $5$ degrees of freedom).
19. **(Concept)** (a) In a spam filter let $H_0$ be "the email is legitimate". Which error is a spam message in the inbox, and which is a lost legitimate email? (b) In Worked example 12.9 ($n = 9$), we changed the level from $\alpha = 0.05$ to $\alpha = 0.01$. Find the new threshold on $\sum X_i$ and the new $\beta$. (c) Explain why you cannot reduce both error probabilities to zero by choosing the threshold well.
20. **(Proof and computation)** Let $X_1, \ldots, X_n$ be Bernoulli($\theta$) with $k$ successes. (a) Show that the MAP estimate with a uniform prior on $[0,1]$ equals the ML estimate $k/n$. (b) Find the MAP estimate with prior density $2\theta$ on $[0,1]$ and evaluate it for $n = 10$, $k = 7$, comparing it with the ML estimate. (c) Which has the larger bias for $\theta$ near $0.5$?
21. **(Application)** (Adapted from Problem Set 11, problem 4.) A hot body radiates $K$ photons per second with PMF $p_K(k;\theta) = e^{-k/\theta}/Z(\theta)$, $k = 0, 1, 2, \ldots$, where $\theta > 0$ is the unknown temperature parameter and $Z(\theta)$ normalises the PMF. (a) Find $Z(\theta)$. (b) Given that $K$ is a shifted geometric variable, find $\mu_K = E[K]$ and $\sigma_K^2$. (c) For counts $K_1, \ldots, K_n$ with average $s_n$, find the ML estimate of $\theta$ exactly, and show that for $\theta \gg 1$ it is approximately $s_n$. (d) How many seconds $n$ are needed for the noise-to-signal ratio $\sigma_{\hat K}/\mu_{\hat K}$ of the sample mean $\hat K$ to equal $0.01$ when $\mu_K = 100$? (e) Give the 95% confidence interval for the mean photon count in that situation.

### Solutions

> **Solution 12.1**
>
> (a) Not meaningful: $\theta$ is a constant, so there is no probability distribution for it. (b) Meaningful: the expectation is taken over the random data with $\theta$ fixed. (c) Not meaningful: $H_0$ is not an event with a probability in this framework. (d) Meaningful: it is the false rejection probability $\alpha(R)$, computed under the model $H_0$. (e) False: the likelihood is a PMF or PDF in $x$ for fixed $\theta$; as a function of $\theta$ it need not sum or integrate to $1$ (for the exponential, $\int_0^\infty \theta e^{-\theta x}d\theta = 1/x^2$).

> **Solution 12.2**
>
> (a) $\ell(\lambda) = -5\lambda + 20\log\lambda - \sum\log k_i!$, derivative $-5 + 20/\lambda = 0$, so $\hat\lambda = 4$. (b) The estimator is the sample mean $M_5$, so $E[M_5] = \lambda$ and $\operatorname{var}(M_5) = \lambda/5$, because a Poisson variable has variance equal to its mean. (c) Substituting $\hat\lambda$ for $\lambda$: $\sqrt{4/5} = 0.894$.

> **Solution 12.3**
>
> From Section 12.2, $\hat\theta = n/\sum w_i = 1000/2340 = 0.4274$ per pound. The corresponding mean weight is $1/\hat\theta = 2.34$ pounds, the sample mean.

> **Solution 12.4**
>
> (a) For $0 \le t \le \theta$, $P(M \le t) = P(X_1 \le t, \ldots, X_n \le t) = (t/\theta)^n$ by independence. Differentiating gives $nt^{n-1}/\theta^n$. Then $E[M] = \int_0^\theta t\cdot nt^{n-1}\theta^{-n}dt = n\theta^{-n}\cdot\theta^{n+1}/(n+1) = n\theta/(n+1)$. (b) $E[\frac{n+1}{n}M] = \theta$. (c) $M = 7.4$ is the ML estimate. The corrected estimate is $\frac65\cdot 7.4 = 8.88$. (The correction pushes the estimate above the largest observation, as it should: $\theta$ must be at least as large as every observation, and typically a little larger.)

> **Solution 12.5**
>
> $\hat\mu = 4$ and $\hat v = \frac14(4 + 0 + 0 + 4) = 2$. Also $\hat S^2 = 8/3 = 2.667$. By Section 12.4, $E[\sum(X_i - M)^2] = (n-1)\sigma^2$, so $E[\hat v] = \frac{n-1}{n}\sigma^2 = \frac34\sigma^2$: the ML estimator is $25\%$ too small on average when $n = 4$.

> **Solution 12.6**
>
> (a) The likelihood is $\prod_i q(1-q)^{t_i - 1} = q^k(1-q)^{s - k}$ with $s = \sum t_i$. The log-likelihood $k\log q + (s-k)\log(1-q)$ has derivative $k/q - (s-k)/(1-q)$. Setting it to zero: $k(1-q) = (s-k)q \Rightarrow \hat q_k = k/s = 1/\bar t$. For $(2,1,4,1,2)$: $k = 5$, $s = 10$, so $\hat q = 0.5$.
>
> (b) Let $\bar T = \frac1k\sum T_i$, with mean $E[T_1] = 1/q$ and variance $\operatorname{var}(T_1)/k$. Chebyshev gives $P(|\bar T - 1/q| > 0.1) \le \operatorname{var}(T_1)/(k\cdot 0.01)$. To make this at most $0.05$ we need $k \ge \operatorname{var}(T_1)/(0.05\cdot 0.01) = 2000\,\operatorname{var}(T_1)$. The variance $(1-q)/q^2$ is decreasing in $q$, so for $q \ge 1/2$ its maximum is at $q = 1/2$: $0.5/0.25 = 2$. Hence $k \ge 4000$ suffices for all $q \ge 1/2$.

> **Solution 12.7**
>
> Take expectations in the identity. The left side: $\sum E[(X_i - \theta)^2] = n\sigma^2$. In the right side, $E[n(M_n - \theta)^2] = n\,\operatorname{var}(M_n) = n\cdot\sigma^2/n = \sigma^2$ (since $E[M_n] = \theta$). Therefore $E[\sum(X_i - M_n)^2] = n\sigma^2 - \sigma^2 = (n-1)\sigma^2$ and dividing by $n-1$ gives $E[\hat S_n^2] = \sigma^2$. For $1, 2, 6$: $M = 3$, deviations $-2, -1, 3$, squares $4 + 1 + 9 = 14$, so $\hat S^2 = 14/2 = 7$.

> **Solution 12.8**
>
> $\hat\Theta = 5100/2000 = 2.55$. The worst-case standard deviation is $3$, so the standard error bound is $3/\sqrt{2000} = 0.06708$. For 95%: half-width $1.96\cdot 0.06708 = 0.1315$, interval $[2.4185, 2.6815]$. For 99%: half-width $2.576\cdot 0.06708 = 0.1728$, interval $[2.3772, 2.7228]$. The 99% interval is about $31\%$ longer.

> **Solution 12.9**
>
> $\hat\Theta = 296/800 = 0.37$. (a) $\hat S^2 = \frac{800}{799}(0.37)(0.63) = 0.23339$; half-width $1.96\sqrt{0.23339/800} = 0.03348$; interval $[0.3365, 0.4035]$. (b) $0.37\cdot 0.63 = 0.2331$; half-width $1.96\sqrt{0.2331/800} = 0.03346$; interval $[0.3365, 0.4035]$. (c) $1.96\sqrt{0.25/800} = 0.03465$; interval $[0.3354, 0.4046]$. The conservative interval is only slightly longer, because $0.37(0.63)$ is already close to $1/4$.

> **Solution 12.10**
>
> Use $\sigma \le 1/2$. We need $z\cdot 0.5/\sqrt n \le 0.03$, i.e. $n \ge (z\cdot 0.5/0.03)^2$. For $z = 1.96$: $(32.667)^2 = 1067.1$, so $n = 1068$. For $z = 2.576$: $(42.933)^2 = 1843.3$, so $n = 1844$. Going from 95% to 99% costs about $73\%$ more respondents.

> **Solution 12.11**
>
> The ML estimate is $N = 100$ and the standard deviation is estimated by $\sqrt N = 10$. 95%: $100 \pm 1.96\cdot 10 = [80.4, 119.6]$. 90%: $100 \pm 1.645\cdot 10 = [83.55, 116.45]$. Approximations: (i) $N$ is treated as normal with mean $\lambda$ and variance $\lambda$ (a CLT argument valid for large $\lambda$), and (ii) the unknown standard deviation $\sqrt\lambda$ is replaced by $\sqrt N$.

> **Solution 12.12**
>
> (a) The mean is a constant, so it either is or is not in the fixed interval. The correct statement is that the *procedure* that produced the interval captures the true mean in about 95% of repeated applications. (b) The number of misses is binomial with $n = 1000$ and $p = 0.05$ (for independent experiments), with mean $50$ and standard deviation $\sqrt{1000\cdot 0.05\cdot 0.95} = 6.89$. (c) The $95\%$ comes from the normal approximation of $M_n$ given by the CLT. With $n = 30$ and discrete data the true distribution of $M_n$ is a scaled binomial, and the set of values of $M_n$ whose interval contains $0.3$ has a probability that depends on where the lattice points fall; it is $0.9298$ here, and $0.9372$ for $n = 100$.

> **Solution 12.13**
>
> $\bar x = 1.5$, $\bar y = 2.75$. Deviations: $x$: $-1.5, -0.5, 0.5, 1.5$; $y$: $-1.75, 0.25, -0.75, 2.25$. $\sum(x_i - \bar x)(y_i - \bar y) = 2.625 - 0.125 - 0.375 + 3.375 = 5.5$, $\sum(x_i - \bar x)^2 = 5$. So $\hat\theta_1 = 1.1$ and $\hat\theta_0 = 2.75 - 1.1\cdot 1.5 = 1.1$. Fitted values: $1.1, 2.2, 3.3, 4.4$; residuals: $-0.1, 0.8, -1.3, 0.6$. SSR $= 0.01 + 0.64 + 1.69 + 0.36 = 2.7$. SST $= \sum(y_i - \bar y)^2 = 3.0625 + 0.0625 + 0.5625 + 5.0625 = 8.75$. $R^2 = 1 - 2.7/8.75 = 0.6914$.

> **Solution 12.14**
>
> (a) The first normal equation, $\partial S/\partial\theta_0 = 0$, reads $-2\sum_i e_i = 0$. (b) The second, $\partial S/\partial\theta_1 = 0$, reads $\sum_i x_ie_i = 0$; subtracting $\bar x\sum_i e_i = 0$ gives $\sum_i(x_i - \bar x)e_i = 0$. (c) In the model, $\operatorname{cov}(X, Y) = \operatorname{cov}(X, \theta_0 + \theta_1X + W) = \theta_1\operatorname{var}(X) + \operatorname{cov}(X, W) = \theta_1\operatorname{var}(X)$, because independence gives $\operatorname{cov}(X,W) = 0$. Dividing by $\operatorname{var}(X)$ gives the claim, and replacing covariance and variance by their sample versions gives $\hat\theta_1$. Check on Exercise 13: $\sum e_i = -0.1 + 0.8 - 1.3 + 0.6 = 0$; $\sum(x_i - \bar x)e_i = (-1.5)(-0.1) + (-0.5)(0.8) + (0.5)(-1.3) + (1.5)(0.6) = 0.15 - 0.4 - 0.65 + 0.9 = 0$. ✓

> **Solution 12.15**
>
> (a) $\ell(k) = \dfrac{(3/4)^k(1/4)^{12-k}}{(1/2)^{12}} = \dfrac{3^k}{4^{12}}\cdot 2^{12} = \dfrac{3^k}{2^{12}}$, increasing in $k$, so $\ell > \xi \iff K \ge c$ for an integer $c$.
>
> (b) $\alpha(c) = P(K \ge c;\ \mathrm{Bin}(12, \tfrac12))$: $c = 9$ gives $(220 + 66 + 12 + 1)/4096 = 299/4096 = 0.0730$ (too big); $c = 10$ gives $(66 + 12 + 1)/4096 = 79/4096 = 0.0193$. So $c = 10$ and $\beta = P(K \le 9;\ \mathrm{Bin}(12, \tfrac34)) = 0.6093$. By Theorem 12.2 no test of any shape with $\alpha \le 0.0193$ does better. (Here, unlike Worked example 12.8, the unused allowance buys almost nothing: the best region of any shape with $\alpha \le 0.05$ is $\{0, 1, 2, 10, 11, 12\}$, with $\alpha = 158/4096 = 0.0386$, and it lowers $\beta$ only in the fifth decimal.)
>
> (c) $\xi = 0.8/0.2 = 4$. We need $3^k/2^{12} > 4$, i.e. $3^k > 2^{14} = 16384$, i.e. $k > \log 16384/\log 3 = 8.83$. So reject for $K \ge 9$: $\alpha = 0.0730$ and $\beta = P(K \le 8;\ \tfrac34) = 0.3512$. The Bayesian rule with a prior favouring $H_0$ still rejects more freely than the $5\%$ test, because it balances the two errors rather than capping $\alpha$.

> **Solution 12.16**
>
> (a) As in Worked example 12.9 (with $\mu_1 = 0.5$): $\ell(x) = \exp\{0.5\sum x_i - n\cdot 0.125\}$, increasing in the sample mean $\bar X$. Under $H_0$, $\bar X \sim N(0, 1/16)$, with standard deviation $0.25$. We need $P(\bar X > t; H_0) = 0.05$: $t = 1.645\cdot 0.25 = 0.41125$. So reject if $\bar X > 0.41125$. Under $H_1$, $\bar X \sim N(0.5, 0.0625)$, so $\beta = \Phi\bigl((0.41125 - 0.5)/0.25\bigr) = \Phi(-0.355) = 0.3613$ (the same number as $n = 4$ in Worked example 12.9, because $0.5\sqrt{16} = \sqrt 4$).
>
> (b) With $\sigma = 1$ and shift $\delta = 0.5$, the rule "reject if $\bar X > 1.645/\sqrt n$" has $\beta = \Phi(1.645 - 0.5\sqrt n)$. Requiring $\beta \le 0.05$ means $0.5\sqrt n \ge 1.645 + 1.645$, i.e. $\sqrt n \ge 6.58$, $n \ge 43.3$. Check: $n = 43$ gives $\beta = 0.0511$ (too large), $n = 44$ gives $\beta = 0.0473$. So the smallest sample size is $n = 44$.

> **Solution 12.17**
>
> (a) The ratio of densities for one observation is $\dfrac{(1/(3\sqrt{2\pi}))e^{-x^2/18}}{(1/\sqrt{2\pi})e^{-x^2/2}} = \frac13e^{x^2(1/2 - 1/18)} = \frac13e^{4x^2/9}$. So $\ell(x) = \frac19\exp\{\frac49(x_1^2 + x_2^2)\}$, increasing in $x_1^2 + x_2^2$: reject if $X_1^2 + X_2^2 > t$. (b) With an exponential law of mean $2$, $P(X_1^2 + X_2^2 > t; H_0) = e^{-t/2} = 0.05$, so $t = 2\ln 20 = 5.9915$. (c) Under $H_1$, $X_1^2 + X_2^2 = 9(Z_1^2 + Z_2^2)$ where the sum of $Z$'s squared is exponential with mean $2$. So $\beta = P(9W \le 5.9915)$ with $W$ exponential of mean $2$: $\beta = 1 - e^{-5.9915/18} = 1 - e^{-0.3329} = 0.2831$.

> **Solution 12.18**
>
> (a) The standard deviation of $S$ under $H_0$ is $15.81$. At 5%: $\xi = 31$; $|560 - 500| = 60 > 31$, so reject. At 1% use $z = 2.576$: $\xi = 2.576\cdot 15.81 = 40.7$; $60 > 40.7$, still reject. The standardised distance is $60/15.81 = 3.79$ standard deviations. (b) Expected count $50$ each. $T = (100 + 25 + 4 + 144 + 100 + 25)/50 = 398/50 = 7.96$. Since $7.96 < 11.07$, do not reject fairness at the 5% level.

> **Solution 12.19**
>
> (a) Taking $H_0$ as "legitimate": a spam message in the inbox is a false acceptance of $H_0$ (Type II, missed detection); a lost legitimate email is a false rejection (Type I, false alarm). (b) For $\alpha = 0.01$ we need $z = 2.3263$ in place of $1.645$: threshold $2.3263\cdot 3 = 6.979$ on $\sum X_i$. Then $\beta = \Phi((6.979 - 9)/3) = \Phi(-0.674) = 0.2503$, up from $0.0877$. A stricter level costs a larger $\beta$. (c) Here both normal densities are positive everywhere, so every possible data value can arise under either hypothesis. Moving the threshold shrinks one tail only by expanding the other. Worse, any region with $\alpha = 0$ must have zero area, and then $\beta = 1$; likewise $\beta = 0$ forces $\alpha = 1$. (If the two models had non-overlapping ranges of possible data, both errors could be zero; that is not the situation here.) The only way to shrink both is to get more informative data (a larger $n$).

> **Solution 12.20**
>
> (a) The posterior is proportional to likelihood times prior. With a constant prior it is proportional to $\theta^k(1-\theta)^{n-k}$, whose maximiser is $k/n$ (Section 12.2). (b) With prior $2\theta$ the posterior is proportional to $\theta^{k+1}(1-\theta)^{n-k}$; the log has derivative $(k+1)/\theta - (n-k)/(1-\theta) = 0$, giving $\hat\theta_{\mathrm{MAP}} = (k+1)/(n+1)$. For $n = 10$, $k = 7$: $8/11 = 0.7273$, against the ML estimate $0.7$. (c) The ML estimate is unbiased, so its bias is zero. The MAP estimator has expectation $(n\theta + 1)/(n+1)$, bias $(1-\theta)/(n+1)$, which at $\theta = 0.5$ and $n = 10$ is $0.5/11 = 0.0455$. The prior's pull is a bias, which a classical statistician would count against it; a Bayesian counts it as the price of using prior knowledge.

> **Solution 12.21**
>
> (a) Normalisation: $1 = \frac{1}{Z}\sum_{k\ge 0}e^{-k/\theta} = \frac{1}{Z(1 - e^{-1/\theta})}$ (geometric series with ratio $e^{-1/\theta} < 1$), so $Z(\theta) = 1/(1 - e^{-1/\theta})$.
>
> (b) Write $r = e^{-1/\theta}$. Then $p_K(k) = r^k(1-r)$: the number of failures before the first success in trials with success probability $1 - r$. Hence $\mu_K = r/(1-r) = 1/(e^{1/\theta} - 1)$ and $\sigma_K^2 = r/(1-r)^2$. Since $\mu_K^2 + \mu_K = \mu_K(\mu_K + 1) = \frac{r}{1-r}\cdot\frac{1}{1-r}$, we get $\sigma_K^2 = \mu_K^2 + \mu_K$.
>
> (c) The log-likelihood is $-n\log Z(\theta) - \frac1\theta\sum k_i$. Using $\log Z = -\log(1 - e^{-1/\theta})$, its derivative is $-n\,\dfrac{e^{-1/\theta}}{\theta^2(1 - e^{-1/\theta})} + \dfrac{1}{\theta^2}\sum k_i = 0$, i.e. $\dfrac{1}{e^{1/\theta} - 1} = s_n$, so $\hat\theta = 1/\ln(1 + 1/s_n)$. For $\theta \gg 1$ the number $1/\theta$ is small and $e^{1/\theta} \approx 1 + 1/\theta$, so $\frac{1}{e^{1/\theta} - 1} \approx \theta$ and the equation becomes $\hat\theta \approx s_n$. Check: for $s_n = 100$, $\hat\theta = 1/\ln(1.01) = 100.50$, close to $100$.
>
> (d) The sample mean has standard deviation $\sigma_K/\sqrt n$, so the noise-to-signal ratio is $\sigma_K/(\mu_K\sqrt n) = \sqrt{(\mu_K^2 + \mu_K)}/(\mu_K\sqrt n) = \sqrt{1 + 1/\mu_K}/\sqrt n$. Setting this to $0.01$ gives $n = 10^4(1 + 1/\mu_K)$. For $\mu_K = 100$: $n = 10100$. For large $\mu_K$ about $10000$ samples are needed.
>
> (e) The standard deviation of $\hat K$ is $0.01\mu_K = 1$, so the interval is $\hat K \pm 1.96\cdot 1 = [\hat K - 1.96, \hat K + 1.96]$, that is $\hat K \pm 0.0196\mu_K$.

## 12.12 Summary

Classical statistics treats the unknown parameter $\theta$ as a fixed constant and the data as random with distribution $p_X(x;\theta)$. Without a prior, performance must be judged for every $\theta$.

- **Maximum likelihood** picks the $\theta$ that makes the observed data most probable; work with the log-likelihood, and check the boundary (the uniform case). It equals MAP with a flat prior but is philosophically different.
- **Estimator quality:** bias, consistency and MSE; $\mathrm{MSE} = \operatorname{var} + \mathrm{bias}^2$. ML estimators are often biased yet consistent (the exponential rate); the sample mean is unbiased and consistent with MSE $\sigma^2/n$; $\hat S_n^2$ with $n - 1$ is unbiased for $\sigma^2$.
- **Confidence intervals:** $M_n \pm z\sigma/\sqrt n$ with $\Phi(z) = 1 - \alpha/2$ (1.645, 1.96, 2.576). The confidence level describes the random interval and the procedure, not the fixed true value. When $\sigma$ is unknown use a bound, a plug-in, or $\hat S_n$.
- **Regression:** least squares minimises $\sum(y_i - \theta_0 - \theta_1x_i)^2$ and gives $\hat\theta_1 = \sum(x_i - \bar x)(y_i - \bar y)/\sum(x_i - \bar x)^2$, $\hat\theta_0 = \bar y - \hat\theta_1\bar x$; it is ML for i.i.d. normal noise. Beware too many parameters, and do not read causation into a fit.
- **Binary hypothesis testing:** a rejection region $R$ with Type I error $\alpha = P(X \in R; H_0)$ and Type II error $\beta = P(X \notin R; H_1)$; the two trade off. The likelihood ratio test rejects when $p(x;H_1)/p(x;H_0) > \xi$, with $\xi$ chosen so that the false rejection probability is $\alpha$, and it has the smallest $\beta$ for its $\alpha$.
- **Normal examples:** a mean test rejects for a large sum; a variance test rejects for a large sum of squares, using the chi-square distribution.
- **Composite alternatives:** choose a statistic, a shape of region and a level; pick the critical value from the null distribution. Failing to reject is not proof of the null.

## Sources

All material is from MIT OpenCourseWare 6.041SC, Probabilistic Systems Analysis and Applied Probability (Fall 2013), https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/ . The prose, numbers in the worked examples (except where noted as the course's own), and the solutions are original.

- Lecture 23, slides and video transcript (Tsitsiklis; the Fall 2011 captioned version used as an alternate delivery): classical statistics, ML estimation, bias, consistency, MSE, estimating a mean, confidence intervals, unknown variance.
- Lecture 24, slides and video transcript (Fall 2013 and Fall 2011 captions): review, linear regression and its ML interpretation, choice of variables, $R^2$ and cautions, binary hypothesis testing, error types, the likelihood ratio test.
- Lecture 25, slides and video transcript (Fall 2013 and Fall 2011 captions): LRT examples for a normal mean and variance, composite hypotheses, the coin test, the chi-square test for a die, Kolmogorov–Smirnov, and the list of further topics.
- Problem Set 11 (Fall 2010) and its solutions: Poisson ML (problem 1), Bernoulli-process ML and the Chebyshev bound (problem 3, Exercise 6), photon counting (problem 4), window panes (problem 5, Worked examples 12.4 and Exercises 3 and 8), the regression data (problem 6, Section 12.6). Problem 2 (MAP and conditional expectation) belongs to Chapter 11.
- Recitation 23 (Fall 2010): Juliet's lateness (Worked example 12.2), normal ML (Section 12.2) and the poll (Worked example 12.5, Exercise 9). The posted solution file only names the textbook examples, so the solutions here are ours. Recitation 24 and the Spring 2009 final Problem 5 share the photon and window-pane problems.
- Spring 2009 final exam and solutions: the exponential LRT region (Worked example 12.11) and the window-pane ML and confidence interval problems. Fall 2010 final exam and solutions: the Poisson ML estimate, the large-$\lambda$ confidence interval (Worked example 12.6). The Fall 2009 final was not used, and the cumulative non-statistics parts of the finals are not reproduced; the exam-type map and Worked example 12.14 in Section 12.10 are original (supplementary) and point to the chapters that teach those topics.
- Supplementary (not course content, flagged in the text): the proof of Theorem 12.2 and the remark on non-threshold regions after Worked example 12.8, the uniform-distribution bias for $n > 1$, the exponential-rate bias $n/(n-1)$ for $n \ge 2$, the sample $R^2$ formula, the test power for $p = 0.55$ in Worked example 12.12, the degrees-of-freedom convention for the chi-square test, and the exact coverage figures. Numerical values from the standard normal and chi-square tables are the usual table values.
- The textbook referenced throughout the course is D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability* (Athena Scientific), Chapter 9.
