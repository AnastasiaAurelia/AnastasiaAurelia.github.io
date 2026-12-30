## 10.1 Does today's return tell you anything about tomorrow's?

Look at a chart of the S&P 500 index over ten years and you see a line that mostly climbs, with a few violent drops. Now ask a forecasting question: given everything up to today, what is the best guess for next month, and how wrong is that guess likely to be? The chart of the index itself is a poor basis for answering it. The level of 2012 is nowhere near the level of 2020, so its average over one stretch of years is nothing like its average over another, and the size of a typical daily move changes as the level grows. Any parameter you try to estimate from the past, such as "the mean" or "the variance", keeps moving.

Lecture 12 of 18.642 opens time series analysis with exactly this picture. The lecturer, Peter Kempthorne, shows that the index level is clearly not stationary because it trends over time, and that the series becomes much better behaved after two transformations: take logarithms, then take differences. The differences of log prices are **log returns**, and their plot is a band of noise wobbling around a nearly constant level. That is the kind of series about which past data can say something reliable.

Even then the real questions start. Is this month's return correlated with last month's? With the return five weeks ago? If so, a model can exploit it; if not, the series is close to unpredictable in the linear sense. And many important financial quantities are not returns at all but *levels* that hover around a long-run value: interest rates, interest-rate spreads, real exchange rates, dividend-to-price ratios. For those, the question is how fast a deviation from the long-run value dies away.

This chapter builds the standard toolkit for these questions, in the order of the course. Section 10.2 defines what it means for a random sequence to have stable statistical properties (stationarity) and introduces the autocovariance and autocorrelation functions that measure dependence across time. Section 10.3 shows why log returns are the natural stationary scale for prices. Section 10.4 defines white noise, the "pure surprise" that drives every model, and shows how to test whether a sample looks like it. Sections 10.5 and 10.6 meet a remarkable theorem, the Wold representation, and the algebraic tool, the lag operator, that makes it usable. Sections 10.7 to 10.11 study the ARMA family: autoregressions, moving averages and their combination, including the Yule–Walker equations that link a model's coefficients to its autocorrelations. Section 10.12 deals with series that refuse to be stationary, and Section 10.13 puts everything together into estimation, model selection and forecasting.

Prerequisites: covariance and correlation (Chapter 4), random walks (Chapter 5) and least-squares regression (Chapter 6). Complex numbers appear in Section 10.8, but only their modulus (distance from 0) and angle are needed.

## 10.2 Time series and stationarity

### A time series is a stochastic process

A **time series** is a stochastic process $\{X_t,\ t \in T\}$: one random variable $X_t$ for each time $t$ in an index set $T$. When observations are taken at regular intervals (daily closes, monthly returns) the index set is discrete, $T = \{1, 2, \ldots\}$, and that is the case this chapter treats. A continuous-time series has $T = \{t : 0 \le t < \infty\}$; Brownian motion in Chapter 12 is the main example.

What does it take to specify the probability model of a time series? The lecture's answer: you must be able to give the joint density (or mass function) $p(x_{t_1}, x_{t_2}, \ldots, x_{t_m})$ of the values at *any* finite collection of times $t_1, \ldots, t_m$, for every $m$. These are the **finite-dimensional distributions** of the process. One random variable at one time is not enough, because the whole point of a time series is how values at different times are related.

The data we actually observe are a single realization $x_1, x_2, \ldots, x_T$: one value per time, one path. That is the central difficulty of time series statistics. With independent samples you see many draws from one distribution. Here you see one draw from each of many distributions, and unless those distributions share something, you cannot learn about any of them. Stationarity is the assumption that they share enough.

### Strict stationarity

> **Definition 10.1 (strict stationarity)**
>
> A time series $\{X_t\}$ is **strictly stationary** if for every $m$, every set of times $t_1, \ldots, t_m$ and every shift $\tau$, the vector $(X_{t_1 + \tau}, \ldots, X_{t_m + \tau})$ has the same joint distribution as $(X_{t_1}, \ldots, X_{t_m})$.

The slides call this *invariance under time translation*. In the lecture's picture, if you mark four times $t_1, \ldots, t_4$ and slide the whole window along by $\tau$, the joint behaviour of the four values inside the window does not change. In particular (take $m = 1$) every $X_t$ has the same distribution, so the mean level is the same in every period and the spread about that level is the same too. The lecturer stresses why this matters: because the distribution is the same across the whole range, a sample mean computed over the whole series is estimating one fixed number, and we can hope to estimate it precisely.

### Covariance stationarity

Strict stationarity constrains every aspect of every joint distribution, which is far more than we can check or usually need. Most of this chapter uses only means, variances and covariances, so the course works with a weaker condition.

> **Definition 10.2 (covariance stationarity)**
>
> A time series $\{X_t\}$ is **covariance stationary** (also called weakly or second-order stationary) if, for all $t$ and all integers $\tau$,
>
> $E(X_t) = \mu$, $\quad\mathrm{Var}(X_t) = \sigma_X^2 < \infty$, $\quad\mathrm{Cov}(X_t, X_{t+\tau}) = \gamma(\tau)$,
>
> with $\mu$, $\sigma_X^2$ and the function $\gamma$ not depending on $t$.

The function $\gamma(\tau)$ is the **autocovariance function**; $\tau$ is called the **lag**. "Auto" means "self": it is the covariance of the series with itself, shifted. Setting $\tau = 0$ gives $\gamma(0) = \mathrm{Cov}(X_t, X_t) = \sigma_X^2$, so the middle condition is really part of the third.

> **Definition 10.3 (autocorrelation function)**
>
> For a covariance stationary series the **autocorrelation function** (ACF) is
>
> $\rho(\tau) = \dfrac{\mathrm{Cov}(X_t, X_{t+\tau})}{\sqrt{\mathrm{Var}(X_t)\,\mathrm{Var}(X_{t+\tau})}} = \dfrac{\gamma(\tau)}{\gamma(0)}.$

The second equality uses stationarity: both variances equal $\gamma(0)$, so the square root of their product is $\gamma(0)$. The ACF is the ordinary correlation coefficient of Chapter 4, applied to two values of one series that are $\tau$ steps apart. It is dimensionless, $\rho(0) = 1$, and it depends only on the gap $\tau$, never on where in time the pair sits.

### Basic properties of the autocovariance function

> **Theorem 10.1 (properties of autocovariances)**
>
> If $\{X_t\}$ is covariance stationary, then (a) $\gamma(0) \ge 0$; (b) $\gamma(-\tau) = \gamma(\tau)$ for every $\tau$; (c) $|\gamma(\tau)| \le \gamma(0)$, so $|\rho(\tau)| \le 1$; (d) for any times $t_1, \ldots, t_n$ and real numbers $a_1, \ldots, a_n$, $\sum_{i}\sum_{j} a_i a_j\,\gamma(t_i - t_j) \ge 0$.

**Proof.** (a) $\gamma(0)$ is a variance. (b) $\gamma(-\tau) = \mathrm{Cov}(X_t, X_{t-\tau})$. Write $s = t - \tau$; then this is $\mathrm{Cov}(X_{s+\tau}, X_s) = \mathrm{Cov}(X_s, X_{s+\tau}) = \gamma(\tau)$, because covariance is symmetric in its two arguments and stationarity lets us use any starting time $s$. (c) By the Cauchy–Schwarz inequality for covariances (Chapter 4), $|\mathrm{Cov}(U, V)| \le \sqrt{\mathrm{Var}(U)\mathrm{Var}(V)}$; with $U = X_t$, $V = X_{t+\tau}$ both variances are $\gamma(0)$. (d) The variance of the linear combination $W = \sum_i a_i X_{t_i}$ is $\mathrm{Var}(W) = \sum_i\sum_j a_i a_j \mathrm{Cov}(X_{t_i}, X_{t_j}) = \sum_i\sum_j a_i a_j\gamma(t_j - t_i)$, and a variance is never negative; by (b) $\gamma(t_j - t_i) = \gamma(t_i - t_j)$. ∎

Property (b) is used constantly: it is why the slides can replace $\gamma(-j)$ by $\gamma(j)$ in the Yule–Walker equations of Section 10.9. Property (d) says that the matrix with entries $\gamma(t_i - t_j)$ is positive semidefinite, which guarantees that the covariance matrices we build later behave like covariance matrices.

### How the two definitions relate

If a strictly stationary series has finite variance, it is covariance stationary: the mean and variance of $X_t$ are the same for all $t$ because the distribution of $X_t$ is, and $\mathrm{Cov}(X_t, X_{t+\tau})$ depends only on the joint distribution of the pair, which by strict stationarity is the same as that of $(X_1, X_{1+\tau})$ (shift both times by $1 - t$; for a series indexed by all integers this is the pair $(X_0, X_\tau)$). The converse fails, as the next example shows. And a strictly stationary series with infinite variance (for instance independent Cauchy draws) is strictly but not covariance stationary.

> **Worked example 10.1: covariance stationary but not strictly stationary**
>
> Let $X_1, X_2, \ldots$ be independent, with $X_t \sim N(0, 1)$ when $t$ is even and $X_t$ uniform on $[-\sqrt3, \sqrt3]$ when $t$ is odd.
>
> Mean: both distributions are symmetric about 0, so $E(X_t) = 0$ for all $t$.
>
> Variance: the normal draws have variance 1. A uniform variable on $[-a, a]$ has variance $a^2/3$; with $a = \sqrt3$ this is $3/3 = 1$. So $\mathrm{Var}(X_t) = 1$ for every $t$.
>
> Covariances: for $\tau \ne 0$ the values are independent, so $\gamma(\tau) = 0$.
>
> All three conditions of Definition 10.2 hold, with $\mu = 0$, $\gamma(0) = 1$ and $\gamma(\tau) = 0$ otherwise. But the distribution of $X_t$ changes with $t$: for example $P(|X_t| > 2) = 2(1 - \Phi(2)) \approx 0.0455$ when $t$ is even and $0$ when $t$ is odd (because $\sqrt3 \approx 1.732 < 2$). Shifting time by one step changes the distribution, so the series is not strictly stationary.

The example is artificial, but its lesson is real: covariance stationarity says nothing about tails. Two series can share all their means, variances and autocovariances and still differ greatly in how often extreme values occur. For risk management, where extremes are the point, that is a genuine limitation.

### Some series that are not stationary

Three examples recur throughout the chapter.

- A deterministic trend: $X_t = a + bt + \eta_t$ with $\eta_t$ independent $N(0, \sigma^2)$ and $b \ne 0$. The mean $a + bt$ changes with $t$, so the first condition fails.
- A random walk: $S_t = S_0 + \eta_1 + \cdots + \eta_t$ with independent mean-zero steps of variance $\sigma^2$ and fixed $S_0$. The mean is constant but $\mathrm{Var}(S_t) = t\sigma^2$ grows without bound (Chapter 5).
- A price index: its level trends and its fluctuations grow with its level. This is the S&P 500 chart of Section 10.1.

Covariance stationarity is the assumption that the process has a stable level, a stable spread, and a dependence structure that depends only on how far apart two times are. The lecturer's informal picture is a horizontal mean level with bands one standard deviation above and below it: realizations of the process stay within a few standard deviations of that level, and pairs of values the same distance apart are equally correlated wherever they sit in time. The next section shows how to transform a price series so that this assumption becomes plausible.

## 10.3 From prices to log returns

### The random walk model on the log scale

Let $Y_0, Y_1, Y_2, \ldots$ be a price series (an index level, a share price, a futures price). The course's starting model is a **random walk on the log scale**:

$$
Y_t = Y_0 \exp\big[X_1 + X_2 + \cdots + X_t\big],
$$

where the increments $X_t$ are the **log returns**

$$
X_t = \log\!\Big(\frac{Y_t}{Y_{t-1}}\Big) = \log\!\Big[1 + \frac{Y_t - Y_{t-1}}{Y_{t-1}}\Big] = \log(1 + R_t).
$$

Here $\log$ is the natural logarithm and $R_t = (Y_t - Y_{t-1})/Y_{t-1}$ is the **simple** (or percentage) return expressed as a fraction. The two formulas are the same statement: taking logs of the first gives $\log Y_t - \log Y_{t-1} = X_t$, and summing these differences telescopes back to $\log Y_t - \log Y_0 = X_1 + \cdots + X_t$.

The **modelling assumption** of the course is that $\{X_t\}$ is covariance stationary. Notice what this does and does not say. The price $Y_t$ itself is not stationary: if the $X_t$ have positive mean, $\log Y_t$ drifts upward linearly and $Y_t$ grows exponentially. But the *changes* on the log scale have a stable mean, a stable variance and a stable dependence structure. If the $X_t$ are independent and identically distributed, $\log Y_t$ is exactly the random walk of Chapter 5 (with general rather than $\pm1$ steps); if they are dependent, the dependence is what the rest of this chapter models.

Why logs rather than simple differences $Y_t - Y_{t-1}$? Two reasons, both visible in the lecture's plots. First, prices tend to grow exponentially, and the log turns exponential growth into linear growth; the lecturer points out that the log of the S&P 500 follows more of a straight-line path than the index. Second, a \$1 move means something very different when a stock costs \$10 and when it costs \$1000. On the log scale a move is measured in proportion to the current price, so the size of fluctuations is comparable across decades. For Amazon stock, the lecturer notes that the variation in the raw price is very narrow at the start compared with the end, while on the log scale the variation is more comparable.

> **Worked example 10.2: simple returns and log returns**
>
> A share closes at $Y_0 = 100$, $Y_1 = 104$, $Y_2 = 101.92$, $Y_3 = 105$.
>
> Simple returns: $R_1 = 4/100 = 0.04$; $R_2 = (101.92 - 104)/104 = -2.08/104 = -0.02$; $R_3 = (105 - 101.92)/101.92 = 3.08/101.92 \approx 0.030220$.
>
> Log returns: $X_1 = \log 1.04 \approx 0.039221$; $X_2 = \log 0.98 \approx -0.020203$; $X_3 = \log(1.030220) \approx 0.029772$.
>
> Sum of log returns: $0.039221 - 0.020203 + 0.029772 = 0.048790$, which equals $\log(Y_3/Y_0) = \log 1.05 \approx 0.048790$. Log returns add across periods; simple returns do not: $0.04 - 0.02 + 0.030220 = 0.050220 \ne 0.05$, the true three-period simple return. (Simple returns compound: $1.04 \times 0.98 \times 1.030220 = 1.05$.)
>
> For small returns the two are close, because $\log(1 + R) \approx R - R^2/2$. For $R_1 = 0.04$ the approximation gives $0.04 - 0.0008 = 0.0392$, against the exact $0.039221$.

### What the lecture's data show

The lecture applies the same recipe (log the series if it is positive, then difference) to four very different markets and three sampling frequencies. Its observations, which you should treat as empirical facts about those particular samples rather than theorems, are these.

- S&P 500 index: monthly log returns look like a flat series moving around a level close to zero with roughly constant variance. A fitted normal curve underestimates the frequency of values near the mean and also underestimates the tails. The lecturer calls this property *leptokurtosis*, from the Greek for "slender". Weekly and daily returns keep a stable mean, but their volatility does not look stable, with an extreme burst during the COVID crisis.
- Amazon stock: after logging and differencing, the series appears stationary; the normal fit looks somewhat better for weekly returns, and leptokurtosis reappears in daily returns along with isolated spikes.
- Crude oil futures: the contract price went negative in 2020, so the log cannot be taken on those days. The lecturer's plots exclude the negative-price days, a reminder that the log-return recipe assumes positive prices.
- 10-year Treasury yields: the lecturer applies the same log-difference transformation to the yield, while noting that "log return" is not really the right name for changes in a yield. The increments are unimodal and symmetric, and a normal model fits them comparatively well.

Two lessons follow. The log-return transformation usually delivers a series whose *mean* is stable. Whether its *variance* is stable is a separate question, and for daily equity returns the answer is often no. That is why the course returns to volatility modelling in Chapter 15. For now we accept covariance stationarity of returns as a working assumption and ask what dependence across time it allows.

> **Warning: stationary in the mean is not stationary in the variance**
>
> A series can have a constant mean and still have volatility that comes in bursts. If the bursts are themselves a stable random phenomenon (as in the GARCH models of Chapter 15) the series can still be covariance stationary, with constant *unconditional* variance. What is not constant is the *conditional* variance given the recent past. Plots of returns that look calm for years and then explode do not by themselves prove non-stationarity, but they do warn that models with constant conditional variance will misstate risk.

<!-- visual:f10-1 -->

Figure f10-1 shows the idea on a synthetic example. The top panel is a simulated monthly price that grows exponentially, with fluctuations that widen as the price rises. The middle panel is the log price: the growth has become a straight line with steady wiggles. The bottom panel is the log return: a band of noise around a constant level. Only the bottom series is a candidate for covariance stationarity.

## 10.4 White noise and the sample autocorrelation function

### White noise

Every model in this chapter is driven by a sequence of shocks that are, in the linear sense, pure surprise.

> **Definition 10.4 (white noise)**
>
> A sequence $\{\eta_t\}$ is **white noise** with variance $\sigma^2$, written $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$, if
>
> $E(\eta_t) = 0$ for all $t$, $\quad E(\eta_t^2) = \sigma^2 < \infty$ for all $t$, $\quad E(\eta_t\eta_s) = 0$ for all $t \ne s$.

White noise is covariance stationary with $\mu = 0$, $\gamma(0) = \sigma^2$ and $\gamma(\tau) = 0$ for $\tau \ne 0$; its ACF is 1 at lag 0 and 0 everywhere else. The name comes from signal processing: just as white light contains all colours equally, a white-noise series contains all frequencies equally (its spectrum is flat).

Three levels of "noise" are worth keeping apart.

- White noise: uncorrelated, mean zero, constant variance. No *linear* function of the past predicts it.
- Independent and identically distributed (i.i.d.) noise: independent draws from one distribution. Nothing about the past, linear or not, helps predict it. Every i.i.d. sequence with mean zero and finite variance is white noise, but not conversely.
- Gaussian white noise: white noise in which every finite collection is jointly normal. For jointly normal variables, uncorrelated implies independent, so Gaussian white noise is i.i.d. $N(0, \sigma^2)$.

The gap between the first two matters in finance. Daily returns are often close to uncorrelated while their squares are strongly correlated: big moves follow big moves. Such a series can be white noise without being independent, and a forecaster who only uses linear predictions will miss the predictability of its volatility.

### The sample autocovariance and autocorrelation

Given observations $x_1, \ldots, x_T$ of a series assumed covariance stationary, the natural estimates replace expectations by averages over time. Let $\bar x = \frac1T\sum_{t=1}^T x_t$. The **sample autocovariance** at lag $k \ge 0$ and the **sample autocorrelation** are

$$
\hat\gamma(k) = \frac{1}{T}\sum_{t=1}^{T-k}(x_t - \bar x)(x_{t+k} - \bar x), \qquad \hat\rho(k) = r_k = \frac{\hat\gamma(k)}{\hat\gamma(0)}.
$$

There are $T - k$ pairs at lag $k$, yet the convention divides by $T$. That choice makes the sample autocovariances satisfy property (d) of Theorem 10.1 exactly, so that matrices built from them are always positive semidefinite; it introduces a small bias toward zero at large lags, which is harmless when $k$ is small compared with $T$. Using one sample path to estimate an expectation is legitimate only if time averages converge to the corresponding expectations (the series is *ergodic*); for the stationary ARMA models of this chapter they do, and we take that for granted.

> **Worked example 10.3: a sample ACF by hand**
>
> Eight demeaned monthly returns (in per cent) are $2, -1, 1, 0, -2, 1, 1, -2$. Their sum is 0, so $\bar x = 0$ and the deviations are the data themselves.
>
> Lag 0: the squares are $4, 1, 1, 0, 4, 1, 1, 4$, summing to 16, so $\hat\gamma(0) = 16/8 = 2$.
>
> Lag 1: the products $x_t x_{t+1}$ for $t = 1, \ldots, 7$ are $(2)(-1) = -2$, $(-1)(1) = -1$, $(1)(0) = 0$, $(0)(-2) = 0$, $(-2)(1) = -2$, $(1)(1) = 1$, $(1)(-2) = -2$. They sum to $-6$, so $\hat\gamma(1) = -6/8 = -0.75$ and $r_1 = -0.75/2 = -0.375$.
>
> Lag 2: the products $x_t x_{t+2}$ for $t = 1, \ldots, 6$ are $(2)(1) = 2$, $(-1)(0) = 0$, $(1)(-2) = -2$, $(0)(1) = 0$, $(-2)(1) = -2$, $(1)(-2) = -2$. They sum to $-4$, so $\hat\gamma(2) = -0.5$ and $r_2 = -0.25$.
>
> The negative lag-1 autocorrelation says that an above-average month tended to be followed by a below-average month in this tiny sample. Whether that is evidence of anything is the next question.

### How far from zero is "significantly" far?

Even for genuine white noise, sample autocorrelations are not exactly zero; they fluctuate. The lecture states the approximation that, for large $T$, $r_k$ is approximately normal with mean $\rho(k)$ and variance $1/(T - k)$. That variance is the right one when the series is white noise, which is the situation the test below assumes; for a series that is itself autocorrelated, the variance of $r_k$ also depends on the other autocorrelations (Bartlett's formula) and is generally different. Under the null hypothesis that the series is white noise, so $\rho(k) = 0$, this gives the test

$$
\text{reject } H_0: \rho(k) = 0 \text{ at level } 5\% \quad\text{if}\quad |r_k| > \frac{1.96}{\sqrt{T - k}} .
$$

These are the blue bands drawn on every ACF plot in the lecture; bars inside the bands are consistent with zero true autocorrelation. (Many textbooks and software packages use $1.96/\sqrt{T}$; for $k$ small compared with $T$ the difference is negligible.) In Worked example 10.3, with $T = 8$, the lag-1 band is $1.96/\sqrt7 \approx 0.7408$, so $r_1 = -0.375$ is far inside it. Eight observations cannot distinguish a lag-1 correlation of $-0.375$ from zero.

The lecture's applications read these plots qualitatively. For monthly S&P 500 log returns there was a large negative autocorrelation at a lag of one month. For weekly returns there were perhaps significant negative autocorrelations at five weeks, and when the lecturer asks what negative autocorrelation means, the answer given in class, which he confirms, is *mean reversion*: unusually high changes tend to be followed by reversals. Amazon showed no significant autocorrelations at any frequency; crude oil futures showed a negative autocorrelation at two weeks and a positive one at three; Treasury yield changes showed strong time dependence at weekly and daily frequencies.

<!-- visual:f10-2 -->

Figure f10-2 shows what *no* dependence looks like: the sample ACF of 200 simulated Gaussian white-noise values, lags 1 to 20, with the bands $\pm1.96/\sqrt{200 - k}$. Most bars are inside the bands, but with 20 lags tested at 5% each, about one bar is expected to poke out by chance alone. This is why reading an ACF plot bar by bar overstates the evidence, and why a joint test is useful.

### Testing many lags at once: the Box–Pierce test

The lecture's joint test runs as follows. Suppose $\rho(1) = \cdots = \rho(K) = 0$. Then each $r_j$ is approximately $N(0, 1/T)$, so $\sqrt T\,r_j$ is approximately standard normal and $T r_j^2$ is approximately the square of a standard normal, a chi-square variable with one degree of freedom. The $r_j$ for different lags are approximately independent under the null, so their sum

$$
Q_{BP} = T\sum_{j=1}^{K} r_j^2
$$

is approximately chi-square with $K$ degrees of freedom. Reject the hypothesis that the first $K$ autocorrelations are all zero if $Q_{BP}$ exceeds the upper 5% point of $\chi^2_K$. This is the **Box–Pierce test**.

> **Worked example 10.4: a Box–Pierce test**
>
> From $T = 120$ monthly returns, the first three sample autocorrelations are $r_1 = 0.25$, $r_2 = 0.08$, $r_3 = 0.05$.
>
> Individually: the lag-1 band is $1.96/\sqrt{119} \approx 0.1797$, so $r_1$ is significant on its own; $r_2$ and $r_3$ are not (their bands are slightly wider still).
>
> Jointly: $Q_{BP} = 120(0.25^2 + 0.08^2 + 0.05^2) = 120(0.0625 + 0.0064 + 0.0025) = 120 \times 0.0714 = 8.568$. The upper 5% point of $\chi^2_3$ is $7.8147$, so we reject at the 5% level; the P-value is $P(\chi^2_3 > 8.568) \approx 0.0356$.

> *Beyond the course.* The Ljung–Box statistic $Q_{LB} = T(T + 2)\sum_{j=1}^K r_j^2/(T - j)$ is a small-sample refinement of Box–Pierce with the same limiting distribution and is what most software reports (R's `Box.test(..., type = "Ljung-Box")`). Chapter 15's case study output labels its statistic $Q^\ast$.

### White noise as the test of a good model

The most important use of these tests is not on raw data but on **residuals**. The lecture makes the point this way. Fit a time series model, giving fitted values $\hat y_t$, and write $y_t = \hat y_t + \epsilon_t$. The model is good if the residuals have mean zero, constant variance and are uncorrelated with each other, that is, if they behave like white noise. Then the model has captured all the time-dependent (linear) information, there is nothing left in the residual series to exploit, and forecasts from the model deserve confidence. If, in addition, the errors are Gaussian, the model gives good *prediction intervals*, not just point forecasts. The lecturer's rule is blunt: whenever the residual series still has significant autocorrelations in it, you are not done yet.

This sets the agenda. We need a family of models flexible enough to absorb any autocorrelation pattern a stationary series might show, so that what remains is white noise. The next section shows that such a family exists, and what it must look like.

## 10.5 The Wold representation theorem

### The theorem

The lecturer calls the next result "a really extraordinary theorem". It says that every covariance stationary series, whatever produced it, can be written in one standard form.

> **Theorem 10.2 (Wold representation theorem)**
>
> Any zero-mean covariance stationary time series $\{X_t\}$ can be decomposed as $X_t = V_t + S_t$, where
>
> $\{V_t\}$ is **linearly deterministic**: each $V_t$ is predicted with zero error by a linear combination, with constant coefficients, of past values of $V$ (exactly, or as a mean-square limit of such combinations); and
>
> $S_t = \sum_{i=0}^{\infty}\psi_i\,\eta_{t-i}$ is a moving average of error terms, with $\psi_0 = 1$ and $\sum_{i=0}^\infty\psi_i^2 < \infty$, where $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$ is **linearly unpredictable** white noise that is uncorrelated with $\{V_t\}$: $E(\eta_t V_s) = 0$ for all $t, s$.

The course states the theorem without proof, and so do we; a proof needs the geometry of Hilbert spaces of random variables (Brockwell and Davis, *Time Series: Theory and Methods*, Section 5.7, supplementary). But the idea behind it is the projection picture of Chapter 6, and it is worth seeing. Project $X_t$ onto the space spanned by its entire past $X_{t-1}, X_{t-2}, \ldots$, exactly as least squares projects a response onto the columns of a design matrix. The part of $X_t$ that the past cannot explain, the projection residual, is the **innovation** $\eta_t$. Innovations at different times are uncorrelated (each one is orthogonal to the whole past, which contains all earlier innovations), so they form white noise. Projecting $X_t$ onto the innovations $\eta_t, \eta_{t-1}, \ldots$ gives the coefficients $\psi_i$ and the moving-average part $S_t$; whatever is left over can be predicted perfectly from the infinitely remote past, and that is $V_t$.

### What "linearly deterministic" means

When he first learned the theorem, the lecturer says, he wondered what a linearly deterministic process could be. His example: $V_t = \mu + \cos(\theta t)$ moves up and down, and from enough of its values you can determine the cosine function and therefore all its future values. A student suggests that any periodic process would qualify, and the lecturer agrees, adding that sums of sines and cosines of different frequencies are linearly predictable too.

Here is a random version, worth checking by hand. Let $A$ and $B$ be uncorrelated random variables with mean 0 and variance $\sigma^2$, fix a frequency $\omega$ with $0 < \omega < \pi$, and set $V_t = A\cos(\omega t) + B\sin(\omega t)$. Then $E(V_t) = 0$ and

$$
\begin{aligned}
\mathrm{Cov}(V_t, V_{t+\tau}) &= \sigma^2\big[\cos(\omega t)\cos(\omega(t+\tau)) + \sin(\omega t)\sin(\omega(t+\tau))\big]\\
&= \sigma^2\cos(\omega\tau),
\end{aligned}
$$

using $E(A^2) = E(B^2) = \sigma^2$, $E(AB) = 0$, and the identity $\cos x\cos y + \sin x\sin y = \cos(x - y)$. The covariance depends only on $\tau$, so the series is covariance stationary. Yet it is perfectly predictable from two past values: the identity $\cos(\omega(t+1)) + \cos(\omega(t-1)) = 2\cos(\omega)\cos(\omega t)$, and its sine twin, give

$$
V_t = 2\cos(\omega)\,V_{t-1} - V_{t-2}
$$

exactly, with no error term. Once you have seen two values the randomness is over; $A$ and $B$ were drawn once, at the beginning of time. Real financial series rarely contain such components after the deterministic trend and seasonal effects have been removed, so most models set $V_t = 0$.

### Why the moving-average part is stationary

A student asks in the lecture why covariance stationarity is needed for the theorem. The lecturer's answer runs in the other direction too: a weighted sum of white noise with square-summable weights is automatically covariance stationary. That half we can prove now.

> **Theorem 10.3 (linear processes are stationary)**
>
> Let $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$ and let $\sum_{i=0}^\infty \psi_i^2 < \infty$. Then $S_t = \sum_{i=0}^\infty\psi_i\eta_{t-i}$ is covariance stationary, with
>
> $E(S_t) = 0, \qquad \gamma(\tau) = \sigma^2\sum_{i=0}^{\infty}\psi_i\psi_{i+\tau} \quad (\tau \ge 0).$

**Proof.** We first compute with a finite sum $S_t^{(n)} = \sum_{i=0}^n\psi_i\eta_{t-i}$ and then let $n \to \infty$. The mean is $\sum_{i=0}^n\psi_i E(\eta_{t-i}) = 0$. For the covariance at lag $\tau \ge 0$, expand the product of the two sums:

$$
\mathrm{Cov}\big(S_t^{(n)}, S_{t+\tau}^{(n)}\big) = \sum_{i=0}^{n}\sum_{k=0}^{n}\psi_i\psi_k\,E(\eta_{t-i}\,\eta_{t+\tau-k}).
$$

White noise makes every expectation zero except when the two time indices agree, $t - i = t + \tau - k$, that is $k = i + \tau$. Those terms equal $\sigma^2$. So the double sum collapses to $\sigma^2\sum_{i=0}^{n-\tau}\psi_i\psi_{i+\tau}$, which does not depend on $t$. As $n \to \infty$ this converges, because by the Cauchy–Schwarz inequality $\sum_i|\psi_i\psi_{i+\tau}| \le \big(\sum_i\psi_i^2\big)^{1/2}\big(\sum_i\psi_{i+\tau}^2\big)^{1/2} < \infty$. The same square-summability shows that $S_t^{(n)}$ converges in mean square: $E\big[(S_t^{(m)} - S_t^{(n)})^2\big] = \sigma^2\sum_{i=n+1}^m\psi_i^2 \to 0$, so the infinite sum defines a random variable with finite variance $\sigma^2\sum\psi_i^2$, and its moments are the limits computed above. ∎

So the theorem's two halves fit together: square-summable moving averages of white noise are exactly the stationary series without a deterministic part. The practical message, in the lecturer's words, is that once data have been transformed to a scale where covariance stationarity is appropriate, we can restrict attention to moving-average processes. The rest of the chapter finds *parsimonious* ones, with a handful of parameters instead of infinitely many $\psi_i$.

### Using the theorem on data

The slides then sketch how the theorem could guide a modelling effort on observed data $x_0, x_1, \ldots, x_T$:

1. De-trend the series so that it has a flat path (subtract a fitted linear or quadratic trend, for instance), and choose a number $p$ of past values.
2. Estimate the linear projection of $Y_t$ on $(Y_{t-1}, \ldots, Y_{t-p})$ by ordinary least squares: the response vector is $\mathbf y = (y_1, \ldots, y_n)$ and row $j$ of the design matrix $Z$ is $(1, y_{j-1}, y_{j-2}, \ldots, y_{j-p})$, which is why the estimation sample must start $p$ steps after the beginning of the data. The fitted vector is $\hat{\mathbf y}^{(p)} = Z(Z^{\top}Z)^{-1}Z^{\top}\mathbf y$, the hat-matrix projection of Chapter 6.
3. Compute the projection residuals $\hat{\boldsymbol\epsilon}^{(p)} = \mathbf y - \hat{\mathbf y}^{(p)}$ and fit a moving-average model to them, giving estimates of the $\psi_j$ and of the innovations $\eta_t$.
4. Diagnose. Are the residuals orthogonal to lags further back than $p$? If not, increase $p$ and start again. Are the estimated innovations consistent with white noise? If not, change the moving-average specification or add deterministic variables to the projection.

In theory, the projection on $p$ lags converges to the projection on the whole past as $p \to \infty$. In practice the lecturer cautions that letting $p$ grow requires $p/n \to 0$: you must keep the number of parameters small relative to the number of observations. Useful models therefore have modest values of $p$, a moving-average part with few parameters, or both. That is the ARMA idea.

## 10.6 The lag operator

### Definition and algebra

Writing $\psi_0\eta_t + \psi_1\eta_{t-1} + \psi_2\eta_{t-2} + \cdots$ over and over is clumsy, and it hides the algebra. The course introduces an operator that does the shifting.

> **Definition 10.5 (lag operator)**
>
> The **lag operator** (or backshift operator) $L$ shifts a time series back by one time step: $L(X_t) = X_{t-1}$. Powers are defined recursively: $L^0X_t = X_t$, $L^1 X_t = X_{t-1}$, $L^2X_t = L(LX_t) = X_{t-2}$, and in general $L^nX_t = L(L^{n-1}X_t) = X_{t-n}$. The inverse shifts forward: $L^{-n}X_t = X_{t+n}$.

A **lag polynomial** is a polynomial in $L$, such as $a(L) = a_0 + a_1L + a_2L^2$, acting by $a(L)X_t = a_0X_t + a_1X_{t-1} + a_2X_{t-2}$. Lag polynomials behave exactly like ordinary polynomials:

- They add: $(a(L) + b(L))X_t = a(L)X_t + b(L)X_t$.
- They multiply like polynomials, because $L^iL^j = L^{i+j}$: for example $(1 - 0.5L)(1 + 0.4L) = 1 - 0.1L - 0.2L^2$.
- They commute: $a(L)b(L) = b(L)a(L)$, since polynomial multiplication does.
- A constant is unchanged by lagging: $L\mu = \mu$, so $a(L)\mu = a(1)\mu$, where $a(1) = a_0 + a_1 + a_2 + \cdots$ is the polynomial evaluated at $L = 1$.

The last rule is easy to forget and is used repeatedly: applying a lag polynomial to a constant replaces $L$ by 1.

### Inverting $1 - aL$

The single most important calculation with lag operators is the inverse of a first-degree polynomial. Suppose $|a| < 1$. The geometric series $1 + a z + a^2z^2 + \cdots$ converges to $1/(1 - az)$ for $|z| \le 1$, and the same algebra works for operators:

$$
(1 - aL)\big(1 + aL + a^2L^2 + \cdots + a^nL^n\big) = 1 - a^{n+1}L^{n+1}.
$$

(Multiply out: every intermediate power cancels in pairs.) Applied to a stationary series, the leftover term $a^{n+1}X_{t-n-1}$ has second moment $a^{2n+2}\big(\gamma(0) + \mu^2\big) \to 0$ (here $\mu$ is the series mean), so in the limit

$$
(1 - aL)^{-1} = \sum_{i=0}^{\infty} a^iL^i \qquad (|a| < 1).
$$

If $|a| \ge 1$ the coefficients $a^i$ do not shrink, the series does not converge, and this inverse does not exist as a backward-looking operator. Everything in Section 10.8 about stationarity is a consequence of this one fact.

> **Worked example 10.5: lag-operator algebra**
>
> Expand $\psi(L) = (1 - 0.5L)^{-1}(1 + 0.4L)$ as a power series in $L$.
>
> Step 1: $(1 - 0.5L)^{-1} = 1 + 0.5L + 0.25L^2 + 0.125L^3 + \cdots$, legal because $|0.5| < 1$.
>
> Step 2: multiply by $1 + 0.4L$ and collect powers. The coefficient of $L^0$ is $1$. The coefficient of $L^1$ is $0.5 + 0.4 = 0.9$. The coefficient of $L^j$ for $j \ge 1$ is $0.5^j + 0.4 \times 0.5^{j-1} = 0.5^{j-1}(0.5 + 0.4) = 0.9 \times 0.5^{j-1}$. So
>
> $\psi(L) = 1 + 0.9L + 0.45L^2 + 0.225L^3 + \cdots$.
>
> Check by multiplying back: $(1 - 0.5L)\psi(L)$ has $L^1$ coefficient $0.9 - 0.5 = 0.4$ and $L^2$ coefficient $0.45 - 0.5 \times 0.9 = 0$, and similarly every higher coefficient is $0.9 \times 0.5^{j-1} - 0.5 \times 0.9 \times 0.5^{j-2} = 0$. We recover $1 + 0.4L$.
>
> The long-run sum of the coefficients is $\psi(1) = (1 + 0.4)/(1 - 0.5) = 2.8$; as a check, $1 + 0.9(1 + 0.5 + 0.25 + \cdots) = 1 + 0.9 \times 2 = 2.8$.

### The Wold representation in lag notation; impulse responses

With $\psi(L) = \sum_{i=0}^\infty\psi_iL^i$ the Wold representation reads

$$
X_t = \sum_{i=0}^{\infty}\psi_i\eta_{t-i} + V_t = \psi(L)\eta_t + V_t .
$$

> **Definition 10.6 (impulse response function)**
>
> The **impulse response function** of a covariance stationary process with Wold coefficients $\psi_j$ is $\mathrm{IR}(j) = \dfrac{\partial X_t}{\partial\eta_{t-j}} = \psi_j$. The **long-run cumulative response** is $\sum_{j=0}^\infty\mathrm{IR}(j) = \sum_{j=0}^\infty\psi_j = \psi(1)$, the lag polynomial with $L$ replaced by 1.

The impulse response answers the question "how much does a unit shock $j$ periods ago move today's value?". The lecturer sketches a graph of $\psi_j$ against $j$ with weights that can be positive and negative: a large $\psi_3$ would mean that the shock three periods ago has a significant impact now, so the representation can capture delayed responses. The cumulative response $\psi(1)$ measures the total effect of a shock summed over all future periods. In Worked example 10.5, a unit shock moves the series by 1 immediately, by 0.9 the next period, by 0.45 after that, and by 2.8 in total.

### Invertibility and the autoregressive representation

Sometimes the operator $\psi(L)$ can itself be inverted: there is a power series $\psi^{-1}(L) = \sum_{i=0}^\infty\psi_i^{\ast}L^i$ with $\psi^{-1}(L)\psi(L) = 1$. If so, and with $V_t = 0$ (the deterministic part removed), we can apply $\psi^{-1}(L)$ to both sides of $X_t = \psi(L)\eta_t$:

$$
\psi^{-1}(L)X_t = \eta_t .
$$

> **Definition 10.7 (invertible process)**
>
> When $\psi^{-1}(L)$ exists, the series $\{X_t\}$ is **invertible** and has an autoregressive representation. Since $\psi_0 = 1$ forces $\psi_0^{\ast} = 1$, moving the other terms across gives $X_t = -\sum_{i=1}^\infty\psi_i^{\ast}X_{t-i} + \eta_t$: today's value is a linear combination of past values plus white noise.

(The slide writes this as $X_t = (\sum_i\psi_i^{\ast}X_{t-i}) + \eta_t$, absorbing the sign into the coefficients.) Invertibility matters because it lets us *recover the shocks from the data*: $\eta_t = \psi^{-1}(L)X_t$ is a function of observed values. Forecasting and estimation both need that.

The **difference operator** $\Delta = 1 - L$ is the lag polynomial that turns a series into its changes, $\Delta X_t = X_t - X_{t-1}$. Log returns are $\Delta\log Y_t$. Section 10.12 uses its powers.

## 10.7 ARMA(p, q) models

The Wold representation needs infinitely many coefficients. The ARMA family generates infinitely many $\psi_j$ from finitely many parameters, by taking $\psi(L)$ to be a ratio of two polynomials.

> **Definition 10.8 (ARMA model)**
>
> The series $\{X_t\}$ follows an **ARMA(p, q) model**, with autoregressive order $p$ and moving-average order $q$, if
>
> $X_t = \mu + \phi_1(X_{t-1} - \mu) + \phi_2(X_{t-2} - \mu) + \cdots + \phi_p(X_{t-p} - \mu) + \eta_t + \theta_1\eta_{t-1} + \cdots + \theta_q\eta_{t-q},$
>
> where $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$. With the lag polynomials $\phi(L) = 1 - \phi_1L - \phi_2L^2 - \cdots - \phi_pL^p$ and $\theta(L) = 1 + \theta_1L + \theta_2L^2 + \cdots + \theta_qL^q$ this is
>
> $\phi(L)(X_t - \mu) = \theta(L)\eta_t,$
>
> and when $\phi(L)$ is invertible the Wold decomposition is $X_t = \mu + \psi(L)\eta_t$ with $\psi(L) = \phi(L)^{-1}\theta(L)$.

(The slide's version of the first line has $\phi_2(X_{t-1} - \mu)$ in the second term, which should be $\phi_2(X_{t-2} - \mu)$. The same slip appears on the Yule–Walker slide, where the lecturer flags it in Lecture 12 as a typo for $X_{t-2}$.)

Read the definition in two rows, as the lecturer does. The first row is a regression of today's mean-adjusted value on its own past: the **autoregressive** (AR) part. The second row is a weighted sum of the current and $q$ most recent shocks: the **moving-average** (MA) part. The sign conventions are the course's: minus signs in $\phi(L)$, plus signs in $\theta(L)$, so that both $\phi_j$ and $\theta_j$ enter the model equation with a plus sign.

Worked example 10.5 was the case $\phi(L) = 1 - 0.5L$, $\theta(L) = 1 + 0.4L$: the ARMA(1,1) model $X_t - \mu = 0.5(X_{t-1} - \mu) + \eta_t + 0.4\eta_{t-1}$ has Wold coefficients $1, 0.9, 0.45, 0.225, \ldots$. Two parameters generate the whole infinite sequence. That economy is why the lecturer calls ARMA models a *parsimonious* class.

Two special cases organise everything: AR(p) has $q = 0$ and MA(q) has $p = 0$. We study each, then their simplest combination.

## 10.8 Autoregressive models

### AR(p) as a regression on its own past

> **Definition 10.9 (AR(p) model)**
>
> The **order-p autoregression** AR(p) is $\phi(L)(X_t - \mu) = \eta_t$, with $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$ and $\phi(L) = 1 - \phi_1L - \cdots - \phi_pL^p$.

The slides list two properties. First, a particular linear combination of $X_t, X_{t-1}, \ldots, X_{t-p}$, namely $\phi(L)(X_t - \mu)$, is white noise. Second, $X_t$ follows a linear regression on the explanatory variables $X_{t-1}, \ldots, X_{t-p}$:

$$
X_t = c + \sum_{j=1}^{p}\phi_jX_{t-j} + \eta_t, \qquad c = \mu\,\phi(1) = \mu(1 - \phi_1 - \cdots - \phi_p).
$$

To see where $c$ comes from, expand $\phi(L)(X_t - \mu) = \phi(L)X_t - \phi(L)\mu = \phi(L)X_t - \phi(1)\mu$, using the rule that a lag polynomial acting on a constant replaces $L$ by 1. Setting this equal to $\eta_t$ and moving the lagged $X$'s to the right gives the regression. Conversely, if the series is stationary with mean $\mu$, taking expectations of the regression gives $\mu = c + (\phi_1 + \cdots + \phi_p)\mu$, which is the same relation solved for $\mu$:

$$
\mu = \frac{c}{1 - \phi_1 - \cdots - \phi_p} .
$$

This is how the lecturer derives it, and it is Problem Set 4's first step for the AR(2) model (where the intercept is called $\phi_0$).

The regression form is what makes autoregressions so practical: you can fit them with the least-squares machinery of Chapter 6, regressing $x_t$ on its own lags. The lecture says exactly that, then shows a second method, the Yule–Walker equations of Section 10.9.

### When is an autoregression stationary?

The model equation $\phi(L)(X_t - \mu) = \eta_t$ always *defines* a recursion: give it starting values and shocks, and it produces a path. Whether that path settles into a stable statistical regime depends on the coefficients. To find out, replace $L$ by a complex variable $z$:

$$
\phi(z) = 1 - \phi_1z - \phi_2z^2 - \cdots - \phi_pz^p .
$$

The equation $\phi(z) = 0$ is the **characteristic equation** of the model. Assume $\phi_p \ne 0$, so the polynomial genuinely has degree $p$, and let its $p$ roots (complex in general, counted with multiplicity) be $\lambda_1, \ldots, \lambda_p$. Since $\phi(0) = 1$, no root is zero, and the polynomial factors as

$$
\phi(z) = \Big(1 - \frac{z}{\lambda_1}\Big)\Big(1 - \frac{z}{\lambda_2}\Big)\cdots\Big(1 - \frac{z}{\lambda_p}\Big).
$$

(Both sides are polynomials of degree $p$ with constant term 1 vanishing at the same $p$ points, so they are equal.) The same factorization holds for the operator, $\phi(L) = \prod_{j}(1 - L/\lambda_j)$.

> **Theorem 10.4 (stationarity condition for AR(p))**
>
> The AR(p) model has a covariance stationary solution of the form $X_t = \mu + \sum_{i\ge0}\psi_i\eta_{t-i}$ (a function of current and past shocks only) if and only if every root of the characteristic equation $\phi(z) = 0$ lies outside the unit circle: $|\lambda_j| > 1$ for $j = 1, \ldots, p$.

**Proof of "if".** Suppose every $|\lambda_j| > 1$. Then each factor has $|1/\lambda_j| < 1$, and by Section 10.6 it has a convergent inverse

$$
\Big(1 - \frac{L}{\lambda_j}\Big)^{-1} = 1 + \frac{1}{\lambda_j}L + \frac{1}{\lambda_j^2}L^2 + \cdots .
$$

The inverse of the product is the product of the inverses: $\phi^{-1}(L) = \prod_{j=1}^p(1 - L/\lambda_j)^{-1}$. Each factor's coefficients are absolutely summable (a geometric series with ratio of modulus less than 1), and the product of finitely many absolutely summable series is absolutely summable; absolutely summable coefficients are bounded, hence square summable. So $\psi(L) = \phi^{-1}(L)$ has square-summable coefficients, and $X_t = \mu + \psi(L)\eta_t$ is covariance stationary by Theorem 10.3. Applying $\phi(L)$ to it gives back $\phi(L)(X_t - \mu) = \eta_t$, so it solves the model. ∎

**Why "only if" (case $p = 1$).** For AR(1), $\phi(z) = 1 - \phi z$ has the single root $\lambda = 1/\phi$, and $|\lambda| > 1$ means $|\phi| < 1$. Suppose instead $|\phi| = 1$, say $\phi = 1$, and suppose a stationary solution existed. Then $X_t - X_{t-n} = \eta_t + \eta_{t-1} + \cdots + \eta_{t-n+1}$ would have variance $n\sigma^2$, growing without bound in $n$. But for a stationary series $\mathrm{Var}(X_t - X_{t-n}) = 2\gamma(0) - 2\gamma(n) \le 4\gamma(0)$, a fixed bound. Contradiction. (The case $\phi = -1$ is the same with alternating signs.) If $|\phi| > 1$, the backward geometric series diverges; the coefficients $\phi^i$ grow, so no square-summable combination of past shocks can solve the equation, and any path started from a fixed value explodes. ∎

**Why "only if" (general $p$; optional, uses power series).** Suppose $X_t - \mu = \sum_{i\ge0}\psi_i\eta_{t-i}$ with $\sum\psi_i^2 < \infty$ solves $\phi(L)(X_t - \mu) = \eta_t$. Substituting, $\phi(L)\psi(L)\eta_t = \eta_t$, where the left side is $\sum_i c_i\eta_{t-i}$ with $c_i$ the coefficients of the product power series $\phi(z)\psi(z)$. Because the $\eta$'s are uncorrelated with equal variance, this forces $c_0 = 1$ and $c_i = 0$ for $i \ge 1$, that is, $\phi(z)\psi(z) = 1$ as power series. For $|z| < 1$ the series $\psi(z)$ converges, and by the Cauchy–Schwarz inequality $|\psi(z)| \le \big(\sum\psi_i^2\big)^{1/2}(1 - |z|^2)^{-1/2}$. Since $\phi(z)\psi(z) = 1$ there, $\phi$ has no root with $|z| < 1$. Now suppose $\phi(z_0) = 0$ with $|z_0| = 1$. Because $\phi$ is a polynomial vanishing at $z_0$, $|\phi(rz_0)| \le C(1 - r)$ for $0 < r < 1$ and some constant $C$, so $|\psi(rz_0)| = 1/|\phi(rz_0)| \ge 1/\big(C(1 - r)\big)$. This grows like $(1 - r)^{-1}$, faster than the bound $K(1 - r^2)^{-1/2}$ allows, which is a contradiction as $r \to 1$. So every root has $|\lambda_j| > 1$. ∎

> **Warning: what "only if" means**
>
> For $|\phi| > 1$ there does exist a stationary process satisfying the AR(1) equation, namely $X_t - \mu = -\sum_{i\ge1}\phi^{-i}\eta_{t+i}$, built from *future* shocks. It is useless for modelling a series that unfolds forward in time, which is why the course's "if and only if" is understood among solutions driven by past shocks (called *causal* solutions). For $|\phi| = 1$ there is no stationary solution at all.

The lecturer's intuition for the condition: each factor's inverse has coefficients $(1/\lambda)^i$. If $|\lambda| > 1$ these die down to zero, which the representation needs; if the roots were inside the unit circle, the powers would get bigger and bigger.

### The AR(1) model in detail

The AR(1) model is $X_t - \mu = \phi(X_{t-1} - \mu) + \eta_t$, $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$, and it is the workhorse of the chapter. Assume $|\phi| < 1$, so that it is stationary with Wold representation

$$
X_t = \mu + \sum_{j=0}^{\infty}\phi^j\eta_{t-j} ,
$$

obtained from $(1 - \phi L)^{-1} = \sum_j\phi^jL^j$. The impulse response is $\mathrm{IR}(j) = \phi^j$: a shock decays geometrically.

**Mean.** Taking expectations of the Wold form, $E(X_t) = \mu$.

**Variance.** Write $Y_t = X_t - \mu$, so $Y_t = \phi Y_{t-1} + \eta_t$. The shock $\eta_t$ is uncorrelated with $Y_{t-1}$, because $Y_{t-1}$ is a combination of $\eta_{t-1}, \eta_{t-2}, \ldots$ only. So the variance of the sum is the sum of the variances:

$$
\gamma(0) = \phi^2\gamma(0) + \sigma^2 \quad\Longrightarrow\quad \gamma(0) = \sigma_X^2 = \frac{\sigma^2}{1 - \phi^2} .
$$

The Wold form confirms it: $\mathrm{Var}(X_t) = \sigma^2\sum_j\phi^{2j} = \sigma^2/(1 - \phi^2)$, a geometric series with ratio $\phi^2$.

> **Warning: a missing square on the slide**
>
> The AR(1) slide (as extracted) gives the variance as $\sigma^2/(1 - \phi)$, and the lecturer's spoken summary also says "over 1 minus phi". The correct formula is $\sigma^2/(1 - \phi^2)$, as both derivations above show; the same slip appears on the slide for the trend model in Section 10.12. A numerical check: with $\phi = 0.5$ and $\sigma^2 = 1$, the Wold sum is $1 + 0.25 + 0.0625 + \cdots = 1/(1 - 0.25) = 4/3$, not $1/(1 - 0.5) = 2$.

**Autocovariances.** Multiply $Y_t = \phi Y_{t-1} + \eta_t$ by $Y_{t-j}$ for $j \ge 1$ and take expectations. $E(\eta_tY_{t-j}) = 0$ (again, $Y_{t-j}$ involves only earlier shocks), so $\gamma(j) = \phi\gamma(j - 1)$, and by induction

$$
\gamma(j) = \mathrm{Cov}(X_t, X_{t-j}) = \phi^j\sigma_X^2, \qquad \rho(j) = \phi^j .
$$

The lecturer's reading: $\phi$ is the first-order autocorrelation, and $\phi^j$ is the $j$-th order autocorrelation. The ACF of an AR(1) decays geometrically and never cuts off.

**Behaviour by the value of $\phi$.** The slides classify the cases.

- $0 < \phi < 1$: **exponential mean reversion** to $\mu$. A deviation $d$ today is expected to be $\phi^hd$ after $h$ steps. The **half-life**, the $h$ at which the expected deviation has halved, solves $\phi^h = 1/2$: $h = \log(1/2)/\log\phi$.
- $-1 < \phi < 0$: **oscillating** exponential mean reversion; expected deviations alternate in sign while shrinking.
- $\phi = 1$: the Wold decomposition does not exist; the process is the random walk $X_t = X_{t-1} + \eta_t$, which is non-stationary.
- $\phi > 1$: the process is **explosive**; deviations are amplified each period.

**Applications.** The slides list mean-reverting AR(1) models ($0 < \phi < 1$) for interest rates (the Ornstein–Uhlenbeck process and the Vasicek model are its continuous-time versions), interest-rate spreads, real exchange rates, and valuation ratios such as dividend-to-price and earnings-to-price. The common thread, in the lecturer's words, is that the level of the series is expected to be stable over time.

<!-- visual:i10-1 -->

The interactive above lets you drive one sequence of shocks through an AR(1) recursion and change $\phi$. Start at the default $\phi = 0.9$ and notice the long, lazy swings around the mean; the ACF readout decays slowly ($0.9, 0.81, 0.729, \ldots$). Drag $\phi$ to $0.3$: the same shocks now produce a jittery path that snaps back almost at once. Make $\phi$ negative and watch the path zig-zag. At $\phi = 1$ the readouts switch to "non-stationary": the path wanders away as a random walk and the theoretical variance no longer exists. Above 1 the path explodes.

> **Worked example 10.6: a mean-reverting spread**
>
> A credit spread, measured monthly in percentage points, is modelled as AR(1) with $\mu = 2$, $\phi = 0.9$ and $\sigma = 0.3$.
>
> Regression form: $X_t = c + 0.9X_{t-1} + \eta_t$ with $c = \mu(1 - \phi) = 2 \times 0.1 = 0.2$.
>
> Stationarity: the root of $1 - 0.9z = 0$ is $\lambda = 1/0.9 \approx 1.111$, outside the unit circle.
>
> Stationary variance: $\gamma(0) = 0.09/(1 - 0.81) = 0.09/0.19 \approx 0.473684$, so the standard deviation is $\sigma_X \approx 0.688247$ percentage points, more than twice the shock size 0.3. Persistence accumulates shocks.
>
> Autocorrelations: $\rho(1) = 0.9$, $\rho(2) = 0.81$, $\rho(3) = 0.729$.
>
> Half-life: $\log 0.5/\log 0.9 = -0.693147/-0.105361 \approx 6.58$ months. If the spread is 3.0 today, a deviation of 1.0, the expected deviation is 0.5 after about six and a half months.
>
> Expected path from $X_T = 3$: $E(X_{T+h} \mid X_T) = 2 + 0.9^h$, which is 2.9 after one month, 2.81 after two, $2.59049$ after five and about $2.348678$ after ten.

### The random walk: the boundary case

At $\phi = 1$ the AR(1) model is the **random walk** $X_t = X_{t-1} + \eta_t$. Given a fixed starting value $X_0$, $X_t = X_0 + \eta_1 + \cdots + \eta_t$, and the slides list its moments (Section 10.12 derives them):

$$
\mathrm{Var}(X_t) = t\sigma^2, \qquad \mathrm{Cov}(X_t, X_{t-j}) = (t - j)\sigma^2, \qquad \mathrm{Corr}(X_t, X_{t-j}) = \sqrt{\frac{t - j}{t}} = \sqrt{1 - j/t}
$$

for $0 < j < t$. Each depends on $t$, not just on $j$: the process is not stationary. And the correlation between values $j$ apart tends to 1 as $t$ grows with $j$ fixed. That is the statistical signature of a random walk: a sample ACF that starts near 1 and decays very slowly, almost linearly, rather than geometrically.

### The AR(2) model

Problem Set 4 studies the second-order model $X_t = \phi_0 + \phi_1X_{t-1} + \phi_2X_{t-2} + \eta_t$, $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$, written with the intercept $\phi_0$ instead of $\mu$. AR(2) is the smallest autoregression that can produce *cycles*, and it shows clearly how the roots of the characteristic equation shape the dynamics.

**Mean.** If the series is stationary with mean $\mu$, taking expectations gives $\mu = \phi_0 + \phi_1\mu + \phi_2\mu$, so

$$
\mu = \frac{\phi_0}{1 - \phi_1 - \phi_2} .
$$

**Autocovariance recursion.** Subtract $\mu$ from the model: $Y_t = \phi_1Y_{t-1} + \phi_2Y_{t-2} + \eta_t$ with $Y_t = X_t - \mu$. (This works because $\phi_0 = \mu - \phi_1\mu - \phi_2\mu$.) Multiply by $Y_{t-k}$, $k \ge 1$, and take expectations; $E(\eta_tY_{t-k}) = 0$ because $Y_{t-k}$ involves only shocks dated $t - k$ or earlier. Hence

$$
\gamma(k) = \phi_1\gamma(k - 1) + \phi_2\gamma(k - 2), \qquad \rho_k = \phi_1\rho_{k-1} + \phi_2\rho_{k-2} \quad (k \ge 1),
$$

the second after dividing by $\gamma(0)$. At $k = 1$ the recursion reads $\rho_1 = \phi_1\rho_0 + \phi_2\rho_{-1} = \phi_1 + \phi_2\rho_1$, using $\rho_0 = 1$ and $\rho_{-1} = \rho_1$, so

$$
\rho_1 = \frac{\phi_1}{1 - \phi_2}, \qquad \rho_2 = \phi_1\rho_1 + \phi_2 = \frac{\phi_1^2}{1 - \phi_2} + \phi_2 ,
$$

and every later $\rho_k$ follows from the recursion. The variance comes from multiplying by $Y_t$ instead: $\gamma(0) = \phi_1\gamma(1) + \phi_2\gamma(2) + \sigma^2$, since $E(\eta_tY_t) = E(\eta_t^2) = \sigma^2$. Dividing by $\gamma(0)$ gives $1 = \phi_1\rho_1 + \phi_2\rho_2 + \sigma^2/\gamma(0)$, so $\gamma(0) = \sigma^2/(1 - \phi_1\rho_1 - \phi_2\rho_2)$, which simplifies to

$$
\gamma(0) = \frac{(1 - \phi_2)\,\sigma^2}{(1 + \phi_2)\big[(1 - \phi_2)^2 - \phi_1^2\big]} .
$$

**The stationarity triangle.** The characteristic polynomial is $\phi(z) = 1 - \phi_1z - \phi_2z^2$. It is easier to work with reciprocals: $\phi(z) = 0$ with $z \ne 0$ is the same as $m^2 - \phi_1m - \phi_2 = 0$ with $m = 1/z$ (divide $\phi(z) = 0$ by $z^2$). Roots $\lambda$ outside the unit circle correspond to reciprocal roots $m = 1/\lambda$ inside it.

> **Theorem 10.5 (AR(2) stationarity region)**
>
> The AR(2) model is stationary (both roots of $1 - \phi_1z - \phi_2z^2$ outside the unit circle) if and only if
>
> $\phi_1 + \phi_2 < 1, \qquad \phi_2 - \phi_1 < 1, \qquad |\phi_2| < 1 .$
>
> The roots are complex, and the ACF oscillates as a damped wave, exactly when $\phi_1^2 + 4\phi_2 < 0$.

**Proof.** Let $p(m) = m^2 - \phi_1m - \phi_2$ with roots $m_1, m_2$, so that $m_1 + m_2 = \phi_1$, $m_1m_2 = -\phi_2$, and $p(m) = (m - m_1)(m - m_2)$. The roots are complex exactly when the discriminant $\phi_1^2 + 4\phi_2$ is negative.

Necessity. Suppose $|m_1|, |m_2| < 1$. Then $|\phi_2| = |m_1||m_2| < 1$. If the roots are real, $p(1) = (1 - m_1)(1 - m_2) > 0$ and $p(-1) = (1 + m_1)(1 + m_2) > 0$, each a product of two positive numbers. If they are complex conjugates, $p(1) = (1 - m_1)(1 - \bar m_1) = |1 - m_1|^2 > 0$ and likewise $p(-1) > 0$. Since $p(1) = 1 - \phi_1 - \phi_2$ and $p(-1) = 1 + \phi_1 - \phi_2$, these say $\phi_1 + \phi_2 < 1$ and $\phi_2 - \phi_1 < 1$.

Sufficiency. Assume the three inequalities. Complex case: $|m_1|^2 = m_1\bar m_1 = m_1m_2 = -\phi_2 < 1$, so both roots (which have equal modulus) are inside. Real case: $p(1) > 0$ means $1$ is not between the roots, so both roots are less than 1 or both greater; $p(-1) > 0$ means both are greater than $-1$ or both less. Both greater than 1, or both less than $-1$, would make $|m_1m_2| > 1$, contradicting $|\phi_2| < 1$. The remaining possibility is that both lie in $(-1, 1)$. ∎

The region is a triangle in the $(\phi_1, \phi_2)$ plane with corners $(-2, -1)$, $(2, -1)$ and $(0, 1)$. The parabola $\phi_2 = -\phi_1^2/4$ splits it: above the parabola the roots are real and the ACF is a mixture of two geometric decays; below it the roots are complex, $m = re^{\pm i\omega}$ with modulus $r = \sqrt{-\phi_2}$, and the ACF behaves like $r^k$ times a cosine of frequency $\omega$, where $\cos\omega = \phi_1/(2\sqrt{-\phi_2})$. The ACF then has an average period of $2\pi/\omega$ steps. In economic series this produces *pseudo-cycles*: swings that recur at roughly, but not exactly, regular intervals.

<!-- visual:f10-3 -->

Figure f10-3 draws the triangle and the parabola and marks the parameter pairs used in this chapter's examples and exercises. Points inside the triangle and below the curve give damped oscillations; points outside the triangle are non-stationary.

> **Worked example 10.7: an AR(2) with a pseudo-cycle**
>
> Take $\phi_1 = 1.2$, $\phi_2 = -0.5$ (with any $\sigma^2$).
>
> Triangle test: $\phi_1 + \phi_2 = 0.7 < 1$, $\phi_2 - \phi_1 = -1.7 < 1$, $|\phi_2| = 0.5 < 1$. Stationary.
>
> Roots: $0.5z^2 - 1.2z + 1 = 0$ gives $z = (1.2 \pm\sqrt{1.44 - 2})/1 = 1.2 \pm 0.748331i$. The modulus is $\sqrt{1.44 + 0.56} = \sqrt2 \approx 1.414214 > 1$, consistent with the triangle test. The discriminant $\phi_1^2 + 4\phi_2 = 1.44 - 2 = -0.56 < 0$, so the roots are complex.
>
> ACF: $\rho_1 = 1.2/1.5 = 0.8$; $\rho_2 = 1.2(0.8) - 0.5 = 0.46$; $\rho_3 = 1.2(0.46) - 0.5(0.8) = 0.152$; $\rho_4 = 1.2(0.152) - 0.5(0.46) = -0.0476$; $\rho_5 = 1.2(-0.0476) - 0.5(0.152) = -0.13312$; $\rho_6 \approx -0.135944$; then the values climb back toward zero and turn positive at lag 10 ($\rho_{10} \approx 0.012903$).
>
> Cycle: the damping factor per step is $r = \sqrt{0.5} \approx 0.7071$, and $\cos\omega = 1.2/(2 \times 0.7071) \approx 0.848528$, so $\omega \approx 0.557599$ radians and the pseudo-period is $2\pi/\omega \approx 11.27$ steps. On monthly data that is a cycle of a little under a year.
>
> Variance: $\gamma(0)/\sigma^2 = 1.5/\big(0.5 \times (2.25 - 1.44)\big) = 1.5/0.405 \approx 3.7037$.

## 10.9 The Yule–Walker equations

### From the model to its autocovariances

The AR(2) calculation of Section 10.8 is one instance of a general method, which the slides call the **Yule–Walker equations** for AR(p) processes. Start from the model in mean-deviation form,

$$
(X_t - \mu) = \phi_1(X_{t-1} - \mu) + \phi_2(X_{t-2} - \mu) + \cdots + \phi_p(X_{t-p} - \mu) + \eta_t ,
$$

multiply both sides by $(X_{t-j} - \mu)$ for some $j \ge 0$, and take expectations term by term:

$$
\begin{aligned}
E[(X_t - \mu)(X_{t-j} - \mu)] &= \phi_1E[(X_{t-1} - \mu)(X_{t-j} - \mu)] + \cdots + \phi_pE[(X_{t-p} - \mu)(X_{t-j} - \mu)] + E[\eta_t(X_{t-j} - \mu)]\\
\gamma(j) &= \phi_1\gamma(j - 1) + \phi_2\gamma(j - 2) + \cdots + \phi_p\gamma(j - p) + \delta_{0,j}\,\sigma^2 .
\end{aligned}
$$

Each expectation on the right is an autocovariance because the series is stationary: $E[(X_{t-i} - \mu)(X_{t-j} - \mu)] = \gamma(j - i)$, depending only on the gap. The last term needs care. For $j \ge 1$, $X_{t-j}$ depends only on shocks dated $t - j$ and earlier, all uncorrelated with $\eta_t$, so $E[\eta_t(X_{t-j} - \mu)] = 0$. For $j = 0$, $E[\eta_t(X_t - \mu)] = E[\eta_t^2] = \sigma^2$, because $\eta_t$ enters $X_t$ with coefficient 1 and is uncorrelated with everything else in it. The **Kronecker delta** $\delta_{0,j}$ (equal to 1 if $j = 0$ and 0 otherwise) records both cases at once.

The equations for $j = 1, \ldots, p$ form a system of $p$ linear equations in the $p$ unknowns $\phi_1, \ldots, \phi_p$:

$$
\begin{bmatrix}\gamma(1)\\ \gamma(2)\\ \vdots\\ \gamma(p)\end{bmatrix}
=
\begin{bmatrix}
\gamma(0) & \gamma(1) & \gamma(2) & \cdots & \gamma(p - 1)\\
\gamma(1) & \gamma(0) & \gamma(1) & \cdots & \gamma(p - 2)\\
\vdots & & & \ddots & \vdots\\
\gamma(p - 1) & \gamma(p - 2) & \gamma(p - 3) & \cdots & \gamma(0)
\end{bmatrix}
\begin{bmatrix}\phi_1\\ \phi_2\\ \vdots\\ \phi_p\end{bmatrix}.
$$

The slide writes the matrix with entries $\gamma(-1), \gamma(-2), \ldots$ above the diagonal; the property $\gamma(-j) = \gamma(j)$ of Theorem 10.1 makes it symmetric, as displayed. Write it as $\boldsymbol\gamma_p = \Gamma_p\boldsymbol\phi$. The matrix $\Gamma_p$ has constant diagonals (a **Toeplitz** matrix), and it is the covariance matrix of $(X_{t-1}, \ldots, X_{t-p})$, hence positive semidefinite by Theorem 10.1(d). For a stationary AR(p) with $\sigma^2 > 0$ it is in fact positive definite and so invertible; dividing every entry by $\gamma(0)$ gives the same system in autocorrelations.

The equation for $j = 0$ gives the shock variance:

$$
\gamma(0) = \phi_1\gamma(1) + \cdots + \phi_p\gamma(p) + \sigma^2 \quad\Longrightarrow\quad \sigma^2 = \gamma(0) - \sum_{j=1}^{p}\phi_j\gamma(j).
$$

### Yule–Walker estimation

The equations run in both directions. Given the model, they give the autocovariances; that is how we found the AR(2) ACF. Given *estimated* autocovariances $\hat\gamma(0), \ldots, \hat\gamma(p)$ (and $\hat\mu$), solving them gives estimates of the coefficients:

$$
\hat{\boldsymbol\phi} = \hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p, \qquad \hat\sigma^2 = \hat\gamma(0) - \sum_{j=1}^{p}\hat\phi_j\hat\gamma(j).
$$

These are the **Yule–Walker estimates**. The slides and the lecturer identify the principle: this is the **method of moments**, which equates sample moments to population moments and solves for the parameter values that match. A practical bonus of dividing by $T$ in $\hat\gamma(k)$ (Section 10.4) is that $\hat\Gamma_p$ is then always positive semidefinite (and invertible whenever the data are not constant, $\hat\gamma(0) > 0$; see Brockwell and Davis), and the fitted AR model is guaranteed to be stationary.

For AR(2) the system is Problem Set 4's two-by-two system. In autocorrelations,

$$
\begin{bmatrix}\rho_1\\ \rho_2\end{bmatrix} = \begin{bmatrix}1 & \rho_1\\ \rho_1 & 1\end{bmatrix}\begin{bmatrix}\phi_1\\ \phi_2\end{bmatrix}
\quad\Longrightarrow\quad
\phi_1 = \frac{\rho_1(1 - \rho_2)}{1 - \rho_1^2}, \qquad \phi_2 = \frac{\rho_2 - \rho_1^2}{1 - \rho_1^2},
$$

using the inverse of a two-by-two matrix, $\begin{bmatrix}1 & \rho_1\\ \rho_1 & 1\end{bmatrix}^{-1} = \frac{1}{1 - \rho_1^2}\begin{bmatrix}1 & -\rho_1\\ -\rho_1 & 1\end{bmatrix}$, valid when $|\rho_1| < 1$.

> **Worked example 10.8: Yule–Walker estimates for an AR(2)**
>
> A demeaned monthly series has sample autocovariances $\hat\gamma(0) = 4$, $\hat\gamma(1) = 2.4$, $\hat\gamma(2) = 0.8$, so $r_1 = 0.6$ and $r_2 = 0.2$.
>
> Coefficients: $1 - r_1^2 = 0.64$, so $\hat\phi_1 = 0.6 \times 0.8/0.64 = 0.75$ and $\hat\phi_2 = (0.2 - 0.36)/0.64 = -0.25$.
>
> Check by substituting back: $\hat\phi_1 + \hat\phi_2r_1 = 0.75 - 0.15 = 0.6 = r_1$ and $\hat\phi_1r_1 + \hat\phi_2 = 0.45 - 0.25 = 0.2 = r_2$.
>
> Shock variance: $\hat\sigma^2 = 4 - (0.75)(2.4) - (-0.25)(0.8) = 4 - 1.8 + 0.2 = 2.4$.
>
> Stationarity: $\hat\phi_1 + \hat\phi_2 = 0.5 < 1$, $\hat\phi_2 - \hat\phi_1 = -1 < 1$, $|\hat\phi_2| = 0.25 < 1$. The fitted model is inside the triangle, as the method guarantees. Its discriminant $0.5625 - 1 < 0$ is negative, so it has a mild pseudo-cycle.

Least squares on lags (Section 10.8) and Yule–Walker give nearly the same estimates in large samples, because the normal equations of the lag regression are, after division by $T$, almost exactly the Yule–Walker equations; they differ only in how the first and last few observations are treated.

### Partial autocorrelations

The lecture's ACF plots also show **partial autocorrelations**, which the lecturer describes as correlations at a given lag after accommodating the dependence on lower-order lags. Yule–Walker gives the cleanest definition. Fit an AR(k) model by the Yule–Walker equations of order $k$ and keep the last coefficient; call it $\phi_{kk}$. The **partial autocorrelation function** (PACF) is $k \mapsto \phi_{kk}$. It measures how much $X_{t-k}$ adds to the linear prediction of $X_t$ once $X_{t-1}, \ldots, X_{t-k+1}$ are already used.

For $k = 1$, $\phi_{11} = \rho_1$. For $k = 2$, $\phi_{22} = (\rho_2 - \rho_1^2)/(1 - \rho_1^2)$; in Worked example 10.8 that is $-0.25$. The key fact:

> **Key idea: the PACF of an AR(p) cuts off after lag p**
>
> If $X_t$ is AR(p), then for every $k > p$ the vector $(\phi_1, \ldots, \phi_p, 0, \ldots, 0)$ solves the order-$k$ Yule–Walker system (the true autocovariances satisfy $\gamma(j) = \sum_{i\le p}\phi_i\gamma(j - i)$ for every $j \ge 1$). Since the system has a unique solution, $\phi_{kk} = 0$ for $k > p$. The ACF of an AR(p), by contrast, decays gradually but never cuts off.

## 10.10 Moving-average models

### Definition and moments

> **Definition 10.10 (MA(q) model)**
>
> The **order-q moving average** MA(q) is $X_t - \mu = \theta(L)\eta_t$, that is $X_t = \mu + \eta_t + \theta_1\eta_{t-1} + \cdots + \theta_q\eta_{t-q}$, with $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$.

Do not confuse this with the "moving averages" of chart analysis. Here the average is of unobserved shocks, not of past prices, and the weights $1, \theta_1, \ldots, \theta_q$ need not be positive or sum to one.

An MA(q) is always stationary: it is a linear process with only finitely many nonzero $\psi_i$, so Theorem 10.3 applies with $\psi_0 = 1$, $\psi_i = \theta_i$ for $1 \le i \le q$, and $\psi_i = 0$ beyond. Its moments follow at once. Write $\theta_0 = 1$.

$$
E(X_t) = \mu, \qquad \gamma(0) = \sigma^2(1 + \theta_1^2 + \cdots + \theta_q^2), \qquad
\gamma(j) = \begin{cases}\sigma^2\displaystyle\sum_{i=0}^{q-j}\theta_i\theta_{i+j} = \sigma^2(\theta_j + \theta_{j+1}\theta_1 + \cdots + \theta_q\theta_{q-j}), & 1 \le j \le q,\\[2mm] 0, & j > q.\end{cases}
$$

(In the extracted slide text the range of the middle case reads $1 < j \le q$; the formula holds for $j = 1$ as well, as the derivation from Theorem 10.3 shows.) The lecturer's explanation of the cut-off is the clearest: when the time increment $j$ is longer than $q$, there is no overlap between the shocks in $X_t$ and those in $X_{t+j}$, so their covariance is zero; when there is overlap, you get the formula.

> **Key idea: the ACF of an MA(q) cuts off after lag q**
>
> $\rho(j) = 0$ for all $j > q$. A sample ACF that is clearly nonzero up to some lag and then drops inside the bands for good suggests an MA model of that order. Its PACF, by contrast, decays gradually.

> **Worked example 10.9: the ACF of an MA(2)**
>
> Take $\theta_1 = 0.5$, $\theta_2 = -0.3$, $\sigma^2 = 2$.
>
> $\gamma(0) = 2(1 + 0.25 + 0.09) = 2.68$.
>
> $\gamma(1) = 2(\theta_1 + \theta_2\theta_1) = 2(0.5 - 0.15) = 0.7$, so $\rho(1) = 0.7/2.68 \approx 0.261194$.
>
> $\gamma(2) = 2\theta_2 = -0.6$, so $\rho(2) = -0.6/2.68 \approx -0.223881$.
>
> $\gamma(j) = 0$ for $j \ge 3$.
>
> Invertibility (next subsection): $\theta(z) = 1 + 0.5z - 0.3z^2$ has roots $z \approx 2.840266$ and $z \approx -1.173599$, both outside the unit circle.

### Invertibility and identifiability

The slides state that an MA(q) is **invertible** if all the roots of $\theta(z) = 0$ lie outside the complex unit circle. The reason is the same geometric-series argument as for AR stationarity, now applied to $\theta(L)$. For MA(1) with $|\theta| < 1$,

$$
(1 + \theta L)^{-1} = \sum_{j=0}^{\infty}(-\theta)^jL^j \quad\Longrightarrow\quad \eta_t = \sum_{j=0}^{\infty}(-\theta)^j(X_{t-j} - \mu),
$$

so the shock is recoverable from current and past data, and the MA(1) has an AR($\infty$) representation $X_t - \mu = \theta(X_{t-1} - \mu) - \theta^2(X_{t-2} - \mu) + \cdots + \eta_t$. The lecturer mentions exactly this step: invert the moving-average model into an autoregressive model by multiplying both sides by the inverse of $\theta(L)$.

Why care, since every MA is stationary anyway? Because without invertibility the model is not **identifiable** from second moments. For MA(1), $\gamma(0) = \sigma^2(1 + \theta^2)$ and $\gamma(1) = \sigma^2\theta$, so

$$
\rho(1) = \frac{\theta}{1 + \theta^2} .
$$

Replace $\theta$ by $1/\theta$: $\frac{1/\theta}{1 + 1/\theta^2} = \frac{\theta}{\theta^2 + 1}$, the same value. The two models $X_t = \eta_t + 0.5\eta_{t-1}$ and $X_t = \eta_t + 2\eta_{t-1}$ have identical autocorrelations (and, after adjusting $\sigma^2$ by a factor 4, identical autocovariances), so no amount of data on second moments can tell them apart. Requiring invertibility picks the one with $|\theta| < 1$, which is the one whose shocks are the genuine innovations of the series. Note also that $|\rho(1)| \le 1/2$ for every MA(1), since $1 + \theta^2 \ge 2|\theta|$; a sample lag-1 autocorrelation of 0.7 with nothing beyond it is very hard to reconcile with an MA(1) (the sample value could exceed 1/2 by chance, but only by a small amount in a long sample).

## 10.11 The ARMA(1,1) model

Problem Set 4 asks for the properties of the simplest model that combines both parts:

$$
X_t - \phi_1X_{t-1} = \phi_0 + \eta_t + \theta_1\eta_{t-1}, \qquad (1 - \phi_1L)X_t = \phi_0 + (1 + \theta_1L)\eta_t ,
$$

with $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$ and $|\phi_1| < 1$ so that it is covariance stationary. Write $\phi = \phi_1$ and $\theta = \theta_1$ to lighten notation.

**Mean.** Taking expectations, $\mu - \phi\mu = \phi_0$, so $\mu = \phi_0/(1 - \phi)$.

**Two cross-moments.** Let $Y_t = X_t - \mu$, so $Y_t = \phi Y_{t-1} + \eta_t + \theta\eta_{t-1}$. We need the covariance of $Y_t$ with the current and the previous shock. First, $E(Y_t\eta_t) = \sigma^2$: in the Wold form $\eta_t$ appears with coefficient $\psi_0 = 1$ and every other term is uncorrelated with it. Second, multiply the model by $\eta_{t-1}$:

$$
E(Y_t\eta_{t-1}) = \phi E(Y_{t-1}\eta_{t-1}) + E(\eta_t\eta_{t-1}) + \theta E(\eta_{t-1}^2) = \phi\sigma^2 + 0 + \theta\sigma^2 = (\phi + \theta)\sigma^2 .
$$

**Variance and lag-1 autocovariance.** Multiply the model by $Y_t$ and by $Y_{t-1}$ and take expectations:

$$
\begin{aligned}
\gamma(0) &= \phi\gamma(1) + E(\eta_tY_t) + \theta E(\eta_{t-1}Y_t) = \phi\gamma(1) + \sigma^2 + \theta(\phi + \theta)\sigma^2,\\
\gamma(1) &= \phi\gamma(0) + E(\eta_tY_{t-1}) + \theta E(\eta_{t-1}Y_{t-1}) = \phi\gamma(0) + 0 + \theta\sigma^2 .
\end{aligned}
$$

Substitute the second into the first: $\gamma(0) = \phi^2\gamma(0) + \phi\theta\sigma^2 + \sigma^2 + \theta\phi\sigma^2 + \theta^2\sigma^2$, so

$$
\sigma_X^2 = \gamma(0) = \frac{\sigma^2(1 + \theta^2 + 2\phi\theta)}{1 - \phi^2} = \sigma^2\Big[1 + \frac{(\theta + \phi)^2}{1 - \phi^2}\Big].
$$

The two forms agree because $1 + \theta^2 + 2\phi\theta = (1 - \phi^2) + (\theta + \phi)^2$. These are the expressions in Problem Set 4.

**ACF.** Dividing $\gamma(1) = \phi\gamma(0) + \theta\sigma^2$ by $\gamma(0)$ gives

$$
\rho_1 = \phi + \frac{\theta\sigma^2}{\gamma(0)} = \frac{(\phi + \theta)(1 + \phi\theta)}{1 + 2\phi\theta + \theta^2},
$$

and for $k \ge 2$, multiplying by $Y_{t-k}$ kills both shock terms (they are dated after $t - k$), so $\gamma(k) = \phi\gamma(k - 1)$ and

$$
\rho_k = \phi\,\rho_{k-1}, \qquad k \ge 2 .
$$

**Wold weights.** Expanding $(1 - \phi L)^{-1}(1 + \theta L)$ as in Worked example 10.5 gives $\psi_0 = 1$ and $\psi_j = (\phi + \theta)\phi^{j-1}$ for $j \ge 1$.

So the ARMA(1,1) ACF starts at a value $\rho_1$ set by *both* parameters, then decays geometrically at rate $\phi$. That is the pattern neither pure model can produce. For an AR(1) the decay rate and the starting value are the same number: $\rho_1 = \phi$. For an MA(1) there is no decay at all, just a cut-off after lag 1. The ARMA(1,1) can have a small first autocorrelation that nonetheless persists for a long time.

> **Worked example 10.10: an ARMA(1,1) with small but persistent autocorrelation**
>
> Take $\phi = 0.8$, $\theta = -0.5$, $\sigma^2 = 1$.
>
> Variance: $\gamma(0) = (1 + 0.25 - 0.8)/(1 - 0.64) = 0.45/0.36 = 1.25$. Second form: $1 + (0.3)^2/0.36 = 1 + 0.25 = 1.25$.
>
> ACF: $\rho_1 = 0.8 + (-0.5)(1)/1.25 = 0.8 - 0.4 = 0.4$. Then $\rho_2 = 0.32$, $\rho_3 = 0.256$, decaying by 0.8 per lag.
>
> Compare: an AR(1) with the same $\phi = 0.8$ has ACF $0.8, 0.64, 0.512$; an AR(1) with the same first autocorrelation, $\phi = 0.4$, has $0.4, 0.16, 0.064$, dying much faster; an MA(1) with $\theta = -0.5$ has $\rho_1 = -0.5/1.25 = -0.4$ and nothing after.
>
> Wold weights: $\psi_j = 0.3 \times 0.8^{j-1}$: $1, 0.3, 0.24, 0.192, 0.1536, \ldots$. A shock has a modest but long-lived effect.

Problem Set 4 asks what behaviour an economic index following such a process would exhibit. Interpretation: each period's change has only weak correlation with the last, so the series looks almost unpredictable from one period to the next, yet there is a slowly decaying component, so small effects accumulate over many periods. A series of this kind can look like noise in the short run while having persistent, slowly mean-reverting swings over horizons of a year or more. This is one way to reconcile nearly unpredictable short-horizon returns with some predictability over long horizons.

<!-- visual:f10-4 -->

Figure f10-4 places the theoretical ACFs side by side: AR(1) with $\phi = 0.8$, MA(1) with $\theta = 0.8$, the ARMA(1,1) of Worked example 10.10, and the AR(2) of Worked example 10.7. Each panel is labelled with the pattern to remember: geometric decay; cut-off after lag 1; small start then geometric decay; damped wave. The table summarises the identification rules.

| Model | ACF | PACF |
|---|---|---|
| AR(p) | decays (geometric or damped wave), no cut-off | cuts off after lag $p$ |
| MA(q) | cuts off after lag $q$ | decays, no cut-off |
| ARMA(p, q) | decays after lag $q$ | decays after lag $p$ |
| White noise | zero at all lags $\ge 1$ | zero at all lags $\ge 1$ |

<!-- visual:i10-2 -->

The interactive above is the laboratory for these rules. Drag the point $(\phi_1, \phi_2)$ around the stationarity triangle and set $\theta_1$ with the slider; the panel shows the theoretical ACF and PACF of the ARMA(2,1) model $X_t = \phi_1X_{t-1} + \phi_2X_{t-2} + \eta_t + \theta_1\eta_{t-1}$, a simulated path, and the roots. At the default $(1.2, -0.5)$ with $\theta_1 = 0$ you see the damped wave of Worked example 10.7 with its pseudo-period of about 11. Set $\phi_2 = 0$ for an AR(1), set both $\phi$'s to zero for an MA(1), and drag across the parabola to watch oscillation appear.

## 10.12 Non-stationarity: differencing, trends and ARIMA

### Differencing operators

The ARMA machinery requires stationarity. The slides note that many economic time series show non-stationary behaviour consistent with random walks, and that Box and Jenkins advocate removing non-stationary trending behaviour by **differencing**:

$$
\Delta = 1 - L, \qquad \Delta^2 = (1 - L)^2 = 1 - 2L + L^2, \qquad \Delta^k = (1 - L)^k = \sum_{j=0}^{k}\binom{k}{j}(-L)^j .
$$

The last formula is the binomial theorem applied to the lag polynomial $1 - L$. Concretely, $\Delta X_t = X_t - X_{t-1}$, and the lecturer works out the second difference: $\Delta^2 X_t = (X_t - X_{t-1}) - (X_{t-1} - X_{t-2}) = X_t - 2X_{t-1} + X_{t-2}$. In practice only first or second differences are used.

Differencing removes polynomial trends. If $X_t = a + bt$, then $\Delta X_t = (a + bt) - (a + b(t - 1)) = b$, a constant. If $X_t = a + bt + ct^2$, then $\Delta X_t = b + c(2t - 1)$, still a linear trend, and $\Delta^2 X_t = 2c$, a constant. In general $\Delta^k$ turns a polynomial trend of degree $k$ into a constant. The lecturer gives an intuition: modelling first or second differences as stationary means modelling the *slope* (like a first derivative) or the *curvature* (like a second derivative) of the series as having a constant level and constant variability.

### Two kinds of trend

The slides contrast two models of trending behaviour. They look alike in a chart but are mathematically very different.

**A deterministic trend with stationary deviations** (the slides' *linear trend reversion model*):

$$
X_t = TD_t + u_t, \qquad TD_t = a + bt, \qquad u_t = \phi u_{t-1} + \xi_t, \quad |\phi| < 1,\ \{\xi_t\} \sim \mathrm{WN}(0, \sigma^2).
$$

(The slides write the deviation as $\eta_t$; here it is called $u_t$ because it is an AR(1) series, not white noise, and $\eta$ is reserved for white noise.) Its moments are $E(X_t) = a + bt$ and $\mathrm{Var}(X_t) = \mathrm{Var}(u_t) = \sigma^2/(1 - \phi^2)$ (the slide again shows $1 - \phi$ in the denominator; see Section 10.8). The mean trends, but deviations from the trend line revert to it: the series is *trend-stationary*. Its first difference is

$$
\Delta X_t = b + \Delta u_t = b + (1 - L)u_t = b + (1 - L)(1 - \phi L)^{-1}\xi_t ,
$$

which is stationary: an ARMA(1,1) with mean $b$, AR coefficient $\phi$ and MA coefficient $\theta = -1$. That MA coefficient sits exactly on the boundary: $\theta(z) = 1 - z$ has its root at $z = 1$, on the unit circle, so the differenced series is **not invertible**. Differencing a trend-stationary series has *over-differenced* it. The cleaner treatment is to estimate and subtract the trend line by regression (Chapter 6) and model the deviations as AR(1).

**A stochastic trend** (the slides' *pure integrated process* I(1)):

$$
X_t = X_{t-1} + \eta_t \quad\Longleftrightarrow\quad \Delta X_t = \eta_t, \qquad \{\eta_t\} \sim \mathrm{WN}(0, \sigma^2).
$$

Given $X_0$, $X_t = X_0 + TS_t$ with $TS_t = \sum_{j=1}^t\eta_j$, a **stochastic trend** satisfying $TS_t = TS_{t-1} + \eta_t$. (The slide starts the sum at $j = 0$; with the shocks starting at time 1, as here, the sum starts at 1.) Unlike $a + bt$, a stochastic trend is not perfectly predictable: every shock shifts its whole future path permanently. The process is the random walk with white-noise steps, and its moments, given $X_0$, are derived as follows. The shocks are uncorrelated, so $\mathrm{Var}(X_t) = \sum_{j=1}^t\mathrm{Var}(\eta_j) = t\sigma^2$. For $0 < j < t$, $X_t = X_{t-j} + (\eta_{t-j+1} + \cdots + \eta_t)$ and the bracket is uncorrelated with $X_{t-j}$, so $\mathrm{Cov}(X_t, X_{t-j}) = \mathrm{Var}(X_{t-j}) = (t - j)\sigma^2$. Then

$$
\mathrm{Corr}(X_t, X_{t-j}) = \frac{(t - j)\sigma^2}{\sqrt{t\sigma^2\,(t - j)\sigma^2}} = \sqrt{\frac{t - j}{t}} = \sqrt{1 - j/t} .
$$

For example, at $t = 100$ and $j = 10$ the correlation is $\sqrt{0.9} \approx 0.9487$. Here differencing is exactly right: $\Delta X_t = \eta_t$ is white noise. Log prices under the random walk model of Section 10.3 are of this type when the log returns are white noise (if log returns are autocorrelated, $\log Y_t$ is a more general ARIMA series with log returns as its differences).

The practical lesson: a deterministic trend calls for de-trending, a stochastic trend for differencing, and applying the wrong remedy leaves a non-stationary series (de-trending a random walk) or a non-invertible one (differencing a trend-stationary series).

### ARIMA models

> **Definition 10.11 (ARIMA model)**
>
> The series $\{X_t\}$ follows an **ARIMA(p, d, q) model** ("integrated ARMA") if $\{\Delta^dX_t\}$ is stationary, $\{\Delta^{d'}X_t\}$ is non-stationary for every $d' < d$, and $\{\Delta^dX_t\}$ follows an ARMA(p, q) model.

The random walk is ARIMA(0, 1, 0). A log price whose log returns follow an AR(1) is ARIMA(1, 1, 0). The slides list the three issues this raises: determining the order of differencing needed to remove time trends (deterministic or stochastic); estimating the unknown parameters of an ARIMA model; and **model selection**, choosing among alternative $(p, d, q)$ specifications. The rest of this section treats the first; Section 10.13 the other two.

### Testing for a unit root: the Dickey–Fuller test

How do we decide whether $d = 0$ or $d = 1$? The slides' answer is the **Dickey–Fuller (DF) test**. Suppose $X_t = \phi X_{t-1} + \eta_t$ with $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$, and test

$$
H_0: \phi = 1 \ \ (\text{unit root, non-stationary}) \qquad\text{against}\qquad H_1: |\phi| < 1 \ \ (\text{stationary}).
$$

The name *unit root* comes from the characteristic equation: $\phi = 1$ puts the root of $1 - \phi z$ at $z = 1$, on the unit circle. Fit the AR(1) by least squares and form the t statistic for $\phi = 1$:

$$
t_{\phi=1} = \frac{\hat\phi - 1}{\mathrm{se}(\hat\phi)} ,
$$

where $\mathrm{se}(\hat\phi)$ is the usual least-squares standard error (Chapter 6). The catch is its distribution. Under $H_1$, the slides give the standard result $\sqrt T(\hat\phi - \phi) \to N(0, 1 - \phi^2)$ in distribution, so ordinary normal theory works. Under $H_0$ it does not. The estimate is **super-consistent**: it converges to 1 at rate $1/T$ rather than the usual $1/\sqrt T$, so $T(\hat\phi - 1)$, not $\sqrt T(\hat\phi - 1)$, has a non-degenerate limit, and that limit is a skewed, non-normal *Dickey–Fuller distribution*. The t statistic itself also converges, without rescaling, to a non-normal Dickey–Fuller distribution, and that is the distribution whose critical values the test uses. (In the extracted slide text the final line attaches the factor $T$ to the t statistic; the standard statement, going back to Dickey and Fuller (1979), attaches it to $\hat\phi - 1$.)

The Dickey–Fuller distributions put more probability on negative values than the normal does, so the critical values are further from zero. For the t statistic in a regression without a constant, the asymptotic 5% critical value is about $-1.95$; with a constant in the regression it is about $-2.86$; with a constant and a linear trend about $-3.41$ (supplementary: these are standard tabulated values, e.g. Fuller, *Introduction to Statistical Time Series*, 1976; they are not on the course slides). Using the normal value $-1.645$ instead rejects the unit root far too often.

> **Worked example 10.11: a Dickey–Fuller test**
>
> A demeaned valuation ratio, observed monthly for 25 years, is regressed on its own lag without a constant. The estimate is $\hat\phi = 0.97$ with $\mathrm{se}(\hat\phi) = 0.018$.
>
> $t_{\phi=1} = (0.97 - 1)/0.018 = -0.03/0.018 \approx -1.667$.
>
> Against the normal one-sided 5% critical value $-1.645$, this would (just) reject the unit root. Against the Dickey–Fuller 5% critical value $-1.95$ it does not. The correct conclusion is that the data cannot rule out a random walk. If the series is stationary, its half-life $\log 0.5/\log 0.97 \approx 22.8$ months is long; distinguishing "very persistent" from "never reverting" is exactly what unit-root tests find hard.

The slides list further tests as optional reading: the augmented Dickey–Fuller test (Said and Dickey, 1984), which adds lagged differences to absorb serial correlation in the shocks; the Phillips–Perron tests (1988); the efficient ERS tests of Elliott, Rothenberg and Stock; and the KPSS test of Kwiatkowski, Phillips, Schmidt and Shin, which reverses the roles, taking stationarity as the null hypothesis. (The slide dates KPSS to "1922"; the paper appeared in 1992.)

## 10.13 Estimation, model selection and forecasting

### Maximum-likelihood estimation

Yule–Walker estimates are simple, but they use only the first few autocovariances and do not extend neatly to models with MA terms. The slides' general method is **maximum likelihood** (ML). Assume the shocks are i.i.d. $N(0, \sigma^2)$, so the data have a fully specified Gaussian joint density, and choose the parameters that make the observed data most probable. The slides outline the computation: express the ARMA(p, q) model in state-space form and apply the **prediction-error decomposition** of the log-likelihood. The idea of the decomposition is simply the multiplication rule for densities:

$$
f(x_1, \ldots, x_T) = f(x_1)\,f(x_2 \mid x_1)\,f(x_3 \mid x_1, x_2)\cdots f(x_T \mid x_1, \ldots, x_{T-1}).
$$

For a Gaussian model each conditional density is normal, with mean equal to the one-step-ahead forecast and variance equal to its mean squared error, so the log-likelihood is a sum of terms built from one-step prediction errors. Two versions differ in how they handle the start of the sample, where the model refers to values before the data begin.

- **Limited Information ML (LIML)**, also called conditional ML: condition on the first $p$ values of $X_t$ and set the first $q$ shocks to zero.
- **Full Information ML (FIML)**, also called exact ML: use the stationary distribution of the first $p$ values to write down the exact likelihood.

For a zero-mean AR(1) the two are explicit. Conditional on $x_1$, each $x_t$ given the past is $N(\phi x_{t-1}, \sigma^2)$, so the conditional log-likelihood is

$$
\ell_c(\phi, \sigma^2) = -\frac{T - 1}{2}\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{t=2}^{T}(x_t - \phi x_{t-1})^2 .
$$

Maximizing over $\phi$ means minimizing the sum of squares: the conditional MLE is the least-squares estimate $\hat\phi = \sum_{t\ge2}x_tx_{t-1}/\sum_{t\ge2}x_{t-1}^2$. Setting the derivative in $\sigma^2$ to zero gives $\tilde\sigma^2 = \mathrm{RSS}/(T - 1)$. The exact likelihood adds the stationary density of the first observation, $x_1 \sim N(0, \sigma^2/(1 - \phi^2))$:

$$
\ell(\phi, \sigma^2) = \ell_c(\phi, \sigma^2) - \frac12\log\Big(\frac{2\pi\sigma^2}{1 - \phi^2}\Big) - \frac{(1 - \phi^2)x_1^2}{2\sigma^2} .
$$

The extra term penalizes values of $\phi$ near $\pm1$ and keeps the exact MLE inside the stationary region; its maximizer has no closed form and is found numerically. With many observations the two estimates are nearly identical.

> **Worked example 10.12: conditional ML for an AR(1)**
>
> Six demeaned observations: $1.0, 0.6, 0.6, -0.2, -0.4, 0.2$.
>
> $\sum_{t=2}^6 x_tx_{t-1} = (0.6)(1.0) + (0.6)(0.6) + (-0.2)(0.6) + (-0.4)(-0.2) + (0.2)(-0.4) = 0.6 + 0.36 - 0.12 + 0.08 - 0.08 = 0.84$.
>
> $\sum_{t=2}^6 x_{t-1}^2 = 1 + 0.36 + 0.36 + 0.04 + 0.16 = 1.92$.
>
> $\hat\phi = 0.84/1.92 = 0.4375$.
>
> Residuals $x_t - 0.4375x_{t-1}$: $0.1625, 0.3375, -0.4625, -0.3125, 0.375$. Their sum of squares is $0.5925$; equivalently $\sum_{t\ge2}x_t^2 - \hat\phi\sum x_tx_{t-1} = 0.96 - 0.4375 \times 0.84 = 0.96 - 0.3675 = 0.5925$.
>
> $\tilde\sigma^2 = 0.5925/5 = 0.1185$.

For models with MA terms the shocks are not observed, so even the conditional likelihood must reconstruct them recursively. For ARMA(1,1) with mean $\mu$: set $\eta_1 = 0$ (the LIML convention), then compute $\eta_t = x_t - \mu - \phi(x_{t-1} - \mu) - \theta\eta_{t-1}$ for $t = 2, 3, \ldots$ and minimize $\sum\eta_t^2$ numerically. Invertibility ($|\theta| < 1$) is what makes this work: an error in the starting value is multiplied by $(-\theta)$ at each step and dies out.

### Choosing the orders: information criteria

Adding parameters always lowers the estimated shock variance, just as adding regressors always raises $R^2$ (Chapter 6), so the raw fit cannot choose $p$ and $q$. The slides' procedure: fit every ARMA(p, q) with $0 \le p \le p_{\max}$ and $0 \le q \le q_{\max}$; let $\tilde\sigma^2(p, q)$ be the Gaussian MLE of the shock variance; choose $(p, q)$ to minimize one of

$$
\begin{aligned}
\mathrm{AIC}(p, q) &= \log\tilde\sigma^2(p, q) + 2\,\frac{p + q}{n} &&\text{(Akaike)},\\
\mathrm{BIC}(p, q) &= \log\tilde\sigma^2(p, q) + \log(n)\,\frac{p + q}{n} &&\text{(Bayes)},\\
\mathrm{HQ}(p, q) &= \log\tilde\sigma^2(p, q) + 2\log(\log n)\,\frac{p + q}{n} &&\text{(Hannan–Quinn)}.
\end{aligned}
$$

Each is "fit plus penalty". The first term rewards a smaller residual variance; the second charges for each parameter. They differ only in the price per parameter: $2/n$ for AIC, $\log(n)/n$ for BIC, $2\log(\log n)/n$ for HQ. For $n \ge 8$, $\log n > 2$, so BIC penalizes more heavily than AIC and tends to choose smaller models; HQ lies in between for all but tiny samples.

> **Worked example 10.13: three criteria, two answers**
>
> With $n = 500$ monthly observations, five candidate models give the shock-variance estimates in the second column. The per-parameter penalties are $2/500 = 0.004$ (AIC), $\log(500)/500 \approx 0.012429$ (BIC) and $2\log(\log 500)/500 \approx 0.007308$ (HQ).
>
> | $(p, q)$ | $\tilde\sigma^2$ | $\log\tilde\sigma^2$ | AIC | BIC | HQ |
> |---|---|---|---|---|---|
> | (1, 0) | 1.0450 | 0.044017 | 0.048017 | 0.056446 | 0.051324 |
> | (2, 0) | 1.0210 | 0.020783 | 0.028783 | 0.045641 | 0.035398 |
> | (1, 1) | 1.0190 | 0.018822 | 0.026822 | 0.043680 | 0.033437 |
> | (2, 1) | 1.0140 | 0.013903 | 0.025903 | 0.051191 | 0.035826 |
> | (3, 2) | 1.0120 | 0.011929 | 0.031929 | 0.074075 | 0.048467 |
>
> AIC is smallest for ARMA(2,1); BIC and HQ are smallest for ARMA(1,1). The extra AR term lowers $\log\tilde\sigma^2$ by $0.018822 - 0.013903 = 0.004919$, which beats AIC's price of 0.004 but not BIC's 0.012429 or HQ's 0.007308.

Neither answer is "right". BIC is consistent: if one of the candidates is the true model, BIC picks it with probability tending to 1 as $n$ grows. AIC aims at the best predictive approximation and is willing to over-fit slightly to get it. A sensible practice is to compare the shortlisted models on residual diagnostics (Section 10.4) and out-of-sample forecasts.

### Forecasting

Forecasting is where the models earn their keep. Suppose the model and its parameters are known and we have observed the series up to time $T$. Among all forecasts of $X_{T+h}$ that are functions of the data, the one with smallest mean squared error is the conditional expectation $\hat X_{T+h} = E(X_{T+h} \mid X_T, X_{T-1}, \ldots)$. (This is the same fact as "the mean minimizes expected squared deviation", applied conditionally; for Gaussian ARMA models it is also the best *linear* forecast.) For ARMA models it is computed by a simple rule: write the model equation at time $T + h$, replace future shocks by their conditional mean 0, replace known past values and past shocks by their values (for a model with MA terms, the past shocks are recovered from the data, which is where invertibility is needed), and replace future values of $X$ by their forecasts, working forward one step at a time.

**AR(1).** $X_{T+1} - \mu = \phi(X_T - \mu) + \eta_{T+1}$, so $\hat X_{T+1} = \mu + \phi(X_T - \mu)$, and iterating,

$$
\hat X_{T+h} = \mu + \phi^h(X_T - \mu), \qquad \mathrm{MSE}(h) = \sigma^2(1 + \phi^2 + \cdots + \phi^{2(h-1)}) = \sigma^2\,\frac{1 - \phi^{2h}}{1 - \phi^2} .
$$

The forecast reverts geometrically to the mean, and the error variance rises toward the stationary variance $\gamma(0) = \sigma^2/(1 - \phi^2)$. Far enough ahead, the best forecast is just the mean and its uncertainty is the unconditional spread: the data no longer help. In Worked example 10.6 ($\mu = 2$, $\phi = 0.9$, $\sigma = 0.3$, $X_T = 3$) the one-step forecast $2.9$ has standard error $0.3$; the ten-step forecast $2.348678$ has standard error $\sqrt{0.09(1 - 0.9^{20})/0.19} \approx 0.645$, already close to $\sigma_X \approx 0.688$.

**General ARMA.** In the Wold form $X_{T+h} = \mu + \sum_{j\ge0}\psi_j\eta_{T+h-j}$, the shocks $\eta_{T+1}, \ldots, \eta_{T+h}$ are unknown at time $T$ and everything else is known. So the forecast error is $\eta_{T+h} + \psi_1\eta_{T+h-1} + \cdots + \psi_{h-1}\eta_{T+1}$, with

$$
\mathrm{MSE}(h) = \sigma^2\sum_{j=0}^{h-1}\psi_j^2 .
$$

Under Gaussian shocks, a 95% **prediction interval** is $\hat X_{T+h} \pm 1.96\sqrt{\mathrm{MSE}(h)}$. This is the "prediction interval whose width depends on the variability" that the lecturer has in mind when he says Gaussian errors give good predictions. Two warnings: the interval ignores the uncertainty in the estimated parameters, which makes it somewhat too narrow in small samples; and with fat-tailed shocks (Section 10.3) the 1.96 is too small for the extremes.

> **Worked example 10.14: forecasting an ARMA(1,1)**
>
> Use the model of Worked example 10.10 with mean $\mu = 2$: $X_t - 2 = 0.8(X_{t-1} - 2) + \eta_t - 0.5\eta_{t-1}$, $\sigma^2 = 1$. The last observation is $x_T = 2.5$ and the last reconstructed shock is $\eta_T = 0.3$.
>
> One step: $\hat X_{T+1} = 2 + 0.8(0.5) - 0.5(0.3) = 2 + 0.4 - 0.15 = 2.25$. Here the MA term matters: it uses the known shock $\eta_T$.
>
> Two steps: at $T + 2$ the MA term involves $\eta_{T+1}$, whose forecast is 0, so $\hat X_{T+2} = 2 + 0.8(2.25 - 2) = 2.2$.
>
> Three steps: $\hat X_{T+3} = 2 + 0.8(0.2) = 2.16$. From here on the deviation shrinks by 0.8 per step.
>
> Error variances from $\psi_0 = 1$, $\psi_1 = 0.3$, $\psi_2 = 0.24$: $\mathrm{MSE}(1) = 1$, $\mathrm{MSE}(2) = 1 + 0.09 = 1.09$, $\mathrm{MSE}(3) = 1.09 + 0.0576 = 1.1476$, approaching $\gamma(0) = 1.25$.
>
> 95% intervals: $2.25 \pm 1.96$, $2.2 \pm 1.96\sqrt{1.09} = 2.2 \pm 2.0463$, $2.16 \pm 1.96\sqrt{1.1476} = 2.16 \pm 2.0997$. Even one step ahead the interval is wide compared with the predictable movement: most of the variance of this series is unpredictable.

<!-- visual:f10-5 -->

Figure f10-5 draws this forecast as a fan: the last 24 observations of a simulated path, the forecasts for 1 to 12 steps converging to $\mu = 2$, and the 95% band widening toward its limit $2 \pm 1.96\sqrt{1.25} \approx 2 \pm 2.191$.

### The modelling cycle

Putting the chapter together gives the cycle that the slides, following Box and Jenkins, recommend.

1. Transform to stationarity: logs and differences for prices (Section 10.3); de-trending or differencing for trends, guided by a unit-root test (Section 10.12).
2. Identify candidate orders from the sample ACF and PACF (the table of Section 10.11) and by information criteria (this section).
3. Estimate by least squares or Yule–Walker for pure autoregressions, by maximum likelihood in general.
4. Diagnose: the residuals should look like white noise, with their ACF inside the bands and an insignificant Box–Pierce statistic (Section 10.4). If not, revise the model and return to step 2.
5. Forecast, with prediction intervals, and check forecast accuracy out of sample.

> **Key idea: what a fitted ARMA model is, and is not**
>
> An ARMA model is a description of a series' first and second moments: its mean, its variance and its autocorrelations. When the residuals are white noise, the model has extracted all *linear* predictability. It says nothing about predictability in the variance (volatility clustering, Chapter 15), about tail behaviour (Worked example 10.1), or about structural changes that break stationarity (Chapter 6's tests for model change). And a model fitted to the past is a forecast of the future only to the extent that the future resembles the past.

## 10.14 Exercises

1. **(Concept)** Let $\{\eta_t\}$ be i.i.d. $N(0, 1)$ and let $Z \sim N(0, 1)$. Which of the following are covariance stationary? For those that are, give $\mu$ and $\gamma(\tau)$. (a) $X_t = \eta_t + 0.5\eta_{t-1}$. (b) $X_t = t + \eta_t$. (c) $X_t = (-1)^t\eta_t$. (d) $S_t = \eta_1 + \cdots + \eta_t$. (e) $X_t = Z$ for every $t$. (f) $X_t = \eta_t\eta_{t-1}$; in this case also decide whether $\{X_t\}$ is white noise and whether its values are independent.
2. **(Computation)** A futures price is 50, 52, 49.4, 51.376 on four consecutive days. Compute the three simple returns and the three log returns, verify that the log returns add up to the log of the three-day gross return, and compare with the sum of the simple returns.
3. **(Computation)** Eight demeaned observations are $3, 1, -1, -2, 0, 2, 1, -4$. Compute $\hat\gamma(0)$, $\hat\gamma(1)$, $\hat\gamma(2)$, $r_1$ and $r_2$. Are $r_1$ and $r_2$ individually significant at 5% by the lecture's bands? Compute the Box–Pierce statistic for $K = 2$ and state the conclusion.
4. **(Computation)** The residuals of a fitted model, $T = 250$, have sample autocorrelations $r_1 = 0.12$, $r_2 = -0.05$, $r_3 = 0.08$, $r_4 = 0.02$, $r_5 = -0.10$. (a) Which are significant individually? (b) Carry out the Box–Pierce test with $K = 5$. (c) *Beyond the course*: when the residuals come from a fitted ARMA(p, q) model, the usual practice is to compare the statistic with $\chi^2_{K - p - q}$. Redo (b) for residuals of an ARMA(1,1) fit and comment.
5. **(Proof)** Let $\{X_t\}$ be covariance stationary with mean $\mu$ and autocovariance $\gamma_X$, and let $Y_t = a + bX_t + cX_{t-1}$ for constants $a, b, c$. Prove that $\{Y_t\}$ is covariance stationary and express $E(Y_t)$ and $\gamma_Y(\tau)$ in terms of $\mu$ and $\gamma_X$. Check your formula when $\{X_t\}$ is white noise.
6. **(Computation)** For the ARMA(1,1) model $(1 - 0.6L)X_t = (1 + 0.3L)\eta_t$, find the Wold coefficients $\psi_0, \ldots, \psi_4$ and a formula for $\psi_j$, and compute the long-run cumulative response $\psi(1)$ in two ways.
7. **(Computation)** An AR(1) model has $\mu = 5$, $\phi = -0.6$ and $\sigma^2 = 1$. Find the intercept $c$ of its regression form, $\gamma(0)$, and $\rho(1), \rho(2), \rho(3)$. Starting from $x_T = 6$, compute the forecasts and forecast mean squared errors for $h = 1, 2, 3$, and the number of steps for the size of the expected deviation to halve. Describe the expected path.
8. **(Proof)** (Adapted from Problem Set 4, Problem 5.) Let $X_t = \phi_0 + \phi_1X_{t-1} + \phi_2X_{t-2} + \eta_t$ with $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$, and assume the process is covariance stationary and causal. Show that (a) $\mu = \phi_0/(1 - \phi_1 - \phi_2)$; (b) $\gamma(k) = \phi_1\gamma(k - 1) + \phi_2\gamma(k - 2)$ for $k \ge 1$; (c) $\rho_k = \phi_1\rho_{k-1} + \phi_2\rho_{k-2}$ for $k \ge 1$.
9. **(Computation)** (Adapted from Problem Set 4, Problem 5.) (a) Solve the AR(2) Yule–Walker equations $\rho_1 = \phi_1 + \phi_2\rho_1$, $\rho_2 = \phi_1\rho_1 + \phi_2$ for $\phi_1, \phi_2$ in terms of $\rho_1, \rho_2$. (b) Solve them for $\rho_1, \rho_2$ in terms of $\phi_1, \phi_2$. (c) For $\phi_1 = 0.5$, $\phi_2 = 0.3$, compute $\rho_1, \rho_2$ exactly and check that (a) recovers the $\phi$'s.
10. **(Computation)** For each AR(2) model decide whether it is stationary, whether the roots are real, repeated or complex, and (for complex roots) the pseudo-period of the ACF: (a) $(\phi_1, \phi_2) = (0.5, 0.3)$; (b) $(0.5, 0.6)$; (c) $(-0.4, -0.8)$; (d) $(1.0, -0.25)$.
11. **(Computation)** A demeaned series has $\hat\gamma(0) = 2.0$, $\hat\gamma(1) = 1.0$, $\hat\gamma(2) = 0.2$. Fit an AR(2) by Yule–Walker, estimate $\sigma^2$, and give the sample partial autocorrelations at lags 1 and 2.
12. **(Computation and concept)** For the MA(1) model $X_t = \eta_t + \theta\eta_{t-1}$: (a) show $\rho(1) = \theta/(1 + \theta^2)$ and that $|\rho(1)| \le 1/2$; (b) show that $\theta = 0.5$ and $\theta = 2$ give the same ACF, and find how the shock variances must be related for the autocovariances to agree too; (c) a sample has $r_1 = 0.4$ and $r_k \approx 0$ for $k \ge 2$: find the invertible MA(1) consistent with it; (d) what can you say if instead $r_1 = 0.6$ and $r_k \approx 0$ for $k \ge 2$?
13. **(Proof)** Prove directly from the definition that the MA(q) process $X_t = \mu + \sum_{i=0}^q\theta_i\eta_{t-i}$ ($\theta_0 = 1$) has $\gamma(j) = \sigma^2\sum_{i=0}^{q-j}\theta_i\theta_{i+j}$ for $0 \le j \le q$ and $\gamma(j) = 0$ for $j > q$, without quoting Theorem 10.3.
14. **(Proof)** (Adapted from Problem Set 4, Problem 6.) For the covariance stationary ARMA(1,1) process $X_t - \phi_1X_{t-1} = \phi_0 + \eta_t + \theta_1\eta_{t-1}$, prove that (a) $\mu = \phi_0/(1 - \phi_1)$; (b) $\gamma_0 = \sigma^2(1 + \theta_1^2 + 2\phi_1\theta_1)/(1 - \phi_1^2) = \sigma^2[1 + (\theta_1 + \phi_1)^2/(1 - \phi_1^2)]$; (c) $\rho_1 = \phi_1 + \theta_1\sigma^2/\gamma_0$ and $\rho_k = \phi_1\rho_{k-1}$ for $k > 1$.
15. **(Concept and application)** (Adapted from Problem Set 4, Problem 6.) (a) Compare the ACF of the ARMA(1,1) process of Exercise 14 with that of the AR(1) process with the same $\phi_1$. What ACF pattern is possible for ARMA(1,1) but not for AR(1)? Illustrate with $\phi_1 = 0.9$, $\theta_1 = -0.6$. (b) Suppose an economic index follows such a process. What behaviour would it exhibit? (c) Compare with the MA(1) process with the same $\theta_1$; what is the pattern of the ACF of an MA(1), and how does it change for MA(q) with $q > 1$?
16. **(Computation and concept)** Let $X_t = 3 + 0.5t + 0.2t^2 + \eta_t$ with $\{\eta_t\} \sim \mathrm{WN}(0, \sigma^2)$. (a) Compute $\Delta X_t$ and $\Delta^2X_t$. (b) Show that $\Delta^2X_t$ is a stationary MA(2) and find its ACF. Is it invertible? (c) For a random walk started at a fixed $X_0$, compute $\mathrm{Corr}(X_{40}, X_{30})$.
17. **(Application)** (a) The log dividend-to-price ratio of an index, 200 monthly observations, is regressed on its own lag with a constant, giving $\hat\phi = 0.94$ with standard error 0.024. Compute the Dickey–Fuller statistic and test for a unit root at 5% using the critical value of Section 10.12. What would a naive normal-based test conclude? If the series is stationary, what is its half-life? (b) On the same data an AR(1) fit gives $\tilde\sigma^2 = 0.500$ and an AR(2) fit gives $\tilde\sigma^2 = 0.497$. Which model do AIC and BIC prefer?
18. **(Application)** The ARMA(1,1) model $X_t = 0.5X_{t-1} + \eta_t + 0.4\eta_{t-1}$ (the model of Worked example 10.5, with $\mu = 0$) has $\sigma^2 = 1$. The last observation is $x_T = 1.0$ and the last reconstructed shock is $\eta_T = 0.2$. Compute the forecasts and 95% prediction intervals for $h = 1, 2, 3$, and the limit of the interval as $h \to \infty$.

### Solutions

> **Solution 10.1**
>
> (a) Stationary (an MA(1)): $\mu = 0$, $\gamma(0) = 1 + 0.25 = 1.25$, $\gamma(\pm1) = 0.5$, $\gamma(\tau) = 0$ for $|\tau| \ge 2$.
>
> (b) Not stationary: $E(X_t) = t$ depends on $t$.
>
> (c) Stationary, in fact white noise: $E(X_t) = (-1)^tE(\eta_t) = 0$; $\mathrm{Var}(X_t) = (-1)^{2t}\cdot1 = 1$; for $t \ne s$, $\mathrm{Cov}(X_t, X_s) = (-1)^{t+s}E(\eta_t\eta_s) = 0$. Flipping the sign of every other value does not create correlation.
>
> (d) Not stationary: $\mathrm{Var}(S_t) = t$ grows with $t$.
>
> (e) Stationary: $E(X_t) = 0$, and $\mathrm{Cov}(X_t, X_{t+\tau}) = \mathrm{Var}(Z) = 1$ for all $\tau$, so $\rho(\tau) = 1$ at every lag. This series is linearly deterministic ($X_t = X_{t-1}$ exactly). It is also a warning about using one path: the sample mean of any stretch is $Z$, which does not converge to the true mean 0. Stationarity alone does not make time averages estimate expectations (the series is not ergodic).
>
> (f) $E(X_t) = E(\eta_t)E(\eta_{t-1}) = 0$ by independence. $\mathrm{Var}(X_t) = E(\eta_t^2)E(\eta_{t-1}^2) = 1$. $\mathrm{Cov}(X_t, X_{t+1}) = E(\eta_t\eta_{t-1}\eta_{t+1}\eta_t) = E(\eta_t^2)E(\eta_{t-1})E(\eta_{t+1}) = 0$, and for lags of 2 or more the two products share no shock and the covariance is $0$. So $\{X_t\}$ is white noise with $\sigma^2 = 1$. But $X_t$ and $X_{t+1}$ both contain $\eta_t$ and are not independent: their squares are correlated, $\mathrm{Cov}(X_t^2, X_{t+1}^2) = E(\eta_t^4)E(\eta_{t-1}^2)E(\eta_{t+1}^2) - 1 = 3 - 1 = 2$, while $\mathrm{Var}(X_t^2) = E(\eta_t^4)E(\eta_{t-1}^4) - 1 = 9 - 1 = 8$, so $\mathrm{Corr}(X_t^2, X_{t+1}^2) = 0.25$. White noise need not be independent.

> **Solution 10.2**
>
> Simple returns: $52/50 - 1 = 0.04$, $49.4/52 - 1 = -0.05$, $51.376/49.4 - 1 = 0.04$.
>
> Log returns: $\log 1.04 \approx 0.039221$, $\log 0.95 \approx -0.051293$, $\log 1.04 \approx 0.039221$. Their sum is $0.027148$ (adding the six-decimal values gives $0.027149$, a rounding artefact), and $\log(51.376/50) = \log 1.02752 \approx 0.027148$. The three-day simple return is $1.04 \times 0.95 \times 1.04 - 1 = 0.02752$, while the sum of simple returns is $0.03$: simple returns overstate the compounded result here because a 5% fall followed by 4% rises does not net out additively.

> **Solution 10.3**
>
> The data sum to 0, so $\bar x = 0$. Squares: $9, 1, 1, 4, 0, 4, 1, 16$, sum 36, so $\hat\gamma(0) = 36/8 = 4.5$.
>
> Lag 1 products: $3, -1, 2, 0, 0, 2, -4$, sum 2, so $\hat\gamma(1) = 0.25$ and $r_1 = 0.25/4.5 \approx 0.0556$.
>
> Lag 2 products: $(3)(-1) = -3$, $(1)(-2) = -2$, $(-1)(0) = 0$, $(-2)(2) = -4$, $(0)(1) = 0$, $(2)(-4) = -8$, sum $-17$, so $\hat\gamma(2) = -2.125$ and $r_2 \approx -0.4722$.
>
> Bands: $1.96/\sqrt7 \approx 0.7408$ and $1.96/\sqrt6 \approx 0.8002$. Neither is significant.
>
> Box–Pierce: $Q = 8(0.0556^2 + 0.4722^2) = 8(0.003086 + 0.222994) \approx 1.8086$, below the 5% point of $\chi^2_2$, $5.9915$. No evidence of autocorrelation (and with $T = 8$ the chi-square approximation is rough anyway).

> **Solution 10.4**
>
> (a) The band is $1.96/\sqrt{249} \approx 0.1242$ at lag 1 and slightly wider at higher lags. All five are inside; $r_1 = 0.12$ only just.
>
> (b) $Q = 250(0.0144 + 0.0025 + 0.0064 + 0.0004 + 0.0100) = 250 \times 0.0337 = 8.425$. The 5% point of $\chi^2_5$ is $11.0705$; the P-value is about $0.134$. Do not reject: the residuals are consistent with white noise.
>
> (c) With $K - p - q = 3$ degrees of freedom the 5% point is $7.8147$, and $8.425$ exceeds it (P-value about $0.038$). Fitting two parameters already made the residual autocorrelations smaller than they would be by chance, so the reference distribution must have fewer degrees of freedom; with that correction the same numbers suggest the ARMA(1,1) has left some dependence unexplained. The verdict at the 5% level depends on the correction.

> **Solution 10.5**
>
> Mean: $E(Y_t) = a + b\mu + c\mu = a + (b + c)\mu$, constant.
>
> Covariance: constants do not affect covariances, and covariance is bilinear, so
>
> $\mathrm{Cov}(Y_t, Y_{t+\tau}) = b^2\mathrm{Cov}(X_t, X_{t+\tau}) + bc\,\mathrm{Cov}(X_t, X_{t+\tau-1}) + cb\,\mathrm{Cov}(X_{t-1}, X_{t+\tau}) + c^2\mathrm{Cov}(X_{t-1}, X_{t+\tau-1})$
>
> $= b^2\gamma_X(\tau) + bc\,\gamma_X(\tau - 1) + bc\,\gamma_X(\tau + 1) + c^2\gamma_X(\tau)$.
>
> So $\gamma_Y(\tau) = (b^2 + c^2)\gamma_X(\tau) + bc[\gamma_X(\tau + 1) + \gamma_X(\tau - 1)]$, which depends only on $\tau$; with $\gamma_Y(0) = (b^2 + c^2)\gamma_X(0) + 2bc\gamma_X(1) < \infty$, $\{Y_t\}$ is covariance stationary.
>
> Check with white noise ($\gamma_X(0) = \sigma^2$, else 0): $\gamma_Y(0) = (b^2 + c^2)\sigma^2$, $\gamma_Y(\pm1) = bc\sigma^2$, and zero beyond. That is the MA(1) result with $\theta = c/b$ and shock variance $b^2\sigma^2$.

> **Solution 10.6**
>
> $(1 - 0.6L)^{-1} = \sum_j0.6^jL^j$ (legal since $|0.6| < 1$). Multiplying by $1 + 0.3L$, the coefficient of $L^j$ for $j \ge 1$ is $0.6^j + 0.3 \times 0.6^{j-1} = 0.9 \times 0.6^{j-1}$. So $\psi_0 = 1$, $\psi_1 = 0.9$, $\psi_2 = 0.54$, $\psi_3 = 0.324$, $\psi_4 = 0.1944$, and $\psi_j = (\phi + \theta)\phi^{j-1}$ in general.
>
> Long-run response: $\psi(1) = (1 + 0.3)/(1 - 0.6) = 1.3/0.4 = 3.25$. Summing directly: $1 + 0.9(1 + 0.6 + 0.36 + \cdots) = 1 + 0.9/0.4 = 1 + 2.25 = 3.25$.

> **Solution 10.7**
>
> $c = \mu(1 - \phi) = 5 \times 1.6 = 8$, so $X_t = 8 - 0.6X_{t-1} + \eta_t$. (Check: $8/(1 + 0.6) = 5$.)
>
> $\gamma(0) = 1/(1 - 0.36) = 1/0.64 = 1.5625$; $\rho(1) = -0.6$, $\rho(2) = 0.36$, $\rho(3) = -0.216$.
>
> Forecasts: the deviation is $x_T - \mu = 1$, so $\hat X_{T+h} = 5 + (-0.6)^h$: $4.4$, $5.36$, $4.784$.
>
> MSEs: $\mathrm{MSE}(1) = 1$, $\mathrm{MSE}(2) = 1 + 0.36 = 1.36$, $\mathrm{MSE}(3) = 1.36 + 0.1296 = 1.4896$, rising toward $1.5625$.
>
> Halving: $|\phi|^h = 0.5$ gives $h = \log 0.5/\log 0.6 \approx 1.357$ steps. The expected path overshoots the mean, alternating above and below it with shrinking amplitude: oscillating exponential mean reversion.

> **Solution 10.8**
>
> (a) Stationarity means $E(X_t) = \mu$ for all $t$. Taking expectations of the model, $\mu = \phi_0 + \phi_1\mu + \phi_2\mu + 0$, so $\mu(1 - \phi_1 - \phi_2) = \phi_0$. The factor $1 - \phi_1 - \phi_2$ is nonzero for a stationary AR(2) (it equals $\phi(1)$, and $z = 1$ is not a root since all roots lie outside the unit circle), so $\mu = \phi_0/(1 - \phi_1 - \phi_2)$.
>
> (b) Substituting $\phi_0 = \mu(1 - \phi_1 - \phi_2)$ and writing $Y_t = X_t - \mu$ gives $Y_t = \phi_1Y_{t-1} + \phi_2Y_{t-2} + \eta_t$. Multiply by $Y_{t-k}$ with $k \ge 1$ and take expectations: $E(Y_tY_{t-k}) = \phi_1E(Y_{t-1}Y_{t-k}) + \phi_2E(Y_{t-2}Y_{t-k}) + E(\eta_tY_{t-k})$. By stationarity the first three are $\gamma(k)$, $\gamma(k - 1)$, $\gamma(k - 2)$. Causality means $Y_{t-k}$ is a combination of $\eta_{t-k}, \eta_{t-k-1}, \ldots$, all uncorrelated with $\eta_t$, so the last term is 0. Hence $\gamma(k) = \phi_1\gamma(k - 1) + \phi_2\gamma(k - 2)$.
>
> (c) Divide (b) by $\gamma(0) > 0$ (positive because $\sigma^2 > 0$).

> **Solution 10.9**
>
> (a) From the first equation $\rho_1(1 - \phi_2) = \phi_1$. Substituting $\phi_1 = \rho_1(1 - \phi_2)$ into the second: $\rho_2 = \rho_1^2(1 - \phi_2) + \phi_2 = \rho_1^2 + \phi_2(1 - \rho_1^2)$, so $\phi_2 = (\rho_2 - \rho_1^2)/(1 - \rho_1^2)$ and then $\phi_1 = \rho_1(1 - \phi_2) = \rho_1\frac{1 - \rho_1^2 - \rho_2 + \rho_1^2}{1 - \rho_1^2} = \frac{\rho_1(1 - \rho_2)}{1 - \rho_1^2}$ (assuming $|\rho_1| < 1$).
>
> (b) The first equation gives $\rho_1 = \phi_1/(1 - \phi_2)$; then $\rho_2 = \phi_1\rho_1 + \phi_2 = \phi_1^2/(1 - \phi_2) + \phi_2$.
>
> (c) $\rho_1 = 0.5/0.7 = 5/7 \approx 0.714286$; $\rho_2 = 0.5 \times 5/7 + 0.3 = 5/14 + 3/10 = 23/35 \approx 0.657143$. Back: $1 - \rho_1^2 = 24/49$; $\phi_1 = (5/7)(12/35)/(24/49) = (60/245)(49/24) = 0.5$; $\phi_2 = (23/35 - 25/49)/(24/49) = \big((161 - 125)/245\big)(49/24) = (36/245)(49/24) = 0.3$.

> **Solution 10.10**
>
> Use Theorem 10.5 and the discriminant $\phi_1^2 + 4\phi_2$.
>
> (a) $0.8 < 1$, $-0.2 < 1$, $0.3 < 1$: stationary. Discriminant $0.25 + 1.2 = 1.45 > 0$: real roots, $z \approx 1.1736$ and $z \approx -2.8403$, both outside the unit circle.
>
> (b) $\phi_1 + \phi_2 = 1.1 > 1$: not stationary. Real roots $z \approx 0.9399$ (inside the unit circle) and $z \approx -1.7732$.
>
> (c) $-1.2 < 1$, $-0.4 < 1$, $0.8 < 1$: stationary. Discriminant $0.16 - 3.2 = -3.04 < 0$: complex roots $z = -0.25 \pm 1.0897i$, modulus $\sqrt{1.25} \approx 1.1180 = 1/\sqrt{0.8}$. Then $\cos\omega = -0.4/(2\sqrt{0.8}) \approx -0.223607$, $\omega \approx 1.796$ radians, pseudo-period $2\pi/\omega \approx 3.50$ steps: a fast, strongly damped oscillation.
>
> (d) $0.75 < 1$, $-1.25 < 1$, $0.25 < 1$: stationary. Discriminant $1 - 1 = 0$: a repeated real root $z = 2$, since $1 - z + 0.25z^2 = (1 - 0.5z)^2$. The ACF is not oscillatory: $\rho_1 = 1/1.25 = 0.8$, $\rho_2 = 0.8 - 0.25 = 0.55$, and in general $\rho_k$ behaves like $(1 + ck)0.5^k$ for a constant $c$.

> **Solution 10.11**
>
> $r_1 = 0.5$, $r_2 = 0.1$, $1 - r_1^2 = 0.75$. $\hat\phi_1 = 0.5 \times 0.9/0.75 = 0.6$ and $\hat\phi_2 = (0.1 - 0.25)/0.75 = -0.2$.
>
> $\hat\sigma^2 = 2.0 - 0.6 \times 1.0 - (-0.2)(0.2) = 2.0 - 0.6 + 0.04 = 1.44$.
>
> PACF: $\hat\phi_{11} = r_1 = 0.5$ and $\hat\phi_{22} = \hat\phi_2 = -0.2$.

> **Solution 10.12**
>
> (a) $\gamma(0) = \sigma^2(1 + \theta^2)$ and $\gamma(1) = \mathrm{Cov}(\eta_t + \theta\eta_{t-1}, \eta_{t+1} + \theta\eta_t) = \theta\sigma^2$, so $\rho(1) = \theta/(1 + \theta^2)$. Since $(1 - |\theta|)^2 \ge 0$, $1 + \theta^2 \ge 2|\theta|$, so $|\rho(1)| \le 1/2$, with equality at $\theta = \pm1$.
>
> (b) $0.5/1.25 = 0.4$ and $2/5 = 0.4$. Same $\rho$ at every lag (all beyond 1 are zero). For equal autocovariances, $\sigma_a^2(1.25) = \sigma_b^2(5)$ and $0.5\sigma_a^2 = 2\sigma_b^2$; both say $\sigma_b^2 = \sigma_a^2/4$.
>
> (c) Solve $0.4(1 + \theta^2) = \theta$, i.e. $0.4\theta^2 - \theta + 0.4 = 0$: $\theta = (1 \pm\sqrt{1 - 0.64})/0.8 = (1 \pm 0.6)/0.8$, so $\theta = 2$ or $\theta = 0.5$. The invertible choice is $\theta = 0.5$ (root of $1 + 0.5z$ at $z = -2$, outside the unit circle).
>
> (d) No MA(1) can have $|\rho(1)| > 1/2$, so this pattern rules out an MA(1); a higher-order MA or a model with an AR part is needed (or $r_1 = 0.6$ is sampling noise around a value at most 0.5).

> **Solution 10.13**
>
> $E(X_t) = \mu$ since each $\eta$ has mean 0. For $j \ge 0$,
>
> $\mathrm{Cov}(X_t, X_{t+j}) = \sum_{i=0}^q\sum_{k=0}^q\theta_i\theta_kE(\eta_{t-i}\eta_{t+j-k})$.
>
> By white noise, $E(\eta_{t-i}\eta_{t+j-k}) = \sigma^2$ if $t - i = t + j - k$, i.e. $k = i + j$, and 0 otherwise. The constraint $0 \le k \le q$ means $0 \le i \le q - j$. So $\gamma(j) = \sigma^2\sum_{i=0}^{q-j}\theta_i\theta_{i+j}$ when $j \le q$, and when $j > q$ no index $i \ge 0$ satisfies $i \le q - j < 0$, so the sum is empty and $\gamma(j) = 0$. Negative lags follow from $\gamma(-j) = \gamma(j)$. None of this depends on $t$, so the MA(q) is covariance stationary.

> **Solution 10.14**
>
> (a) Taking expectations: $\mu - \phi_1\mu = \phi_0$, and $1 - \phi_1 \ne 0$ since $|\phi_1| < 1$.
>
> (b) With $Y_t = X_t - \mu$ the model is $Y_t = \phi_1Y_{t-1} + \eta_t + \theta_1\eta_{t-1}$. First, $E(Y_t\eta_t) = \sigma^2$ (in the Wold form, $\eta_t$ has coefficient 1 and all other terms are earlier shocks). Next, $E(Y_t\eta_{t-1}) = \phi_1E(Y_{t-1}\eta_{t-1}) + E(\eta_t\eta_{t-1}) + \theta_1\sigma^2 = (\phi_1 + \theta_1)\sigma^2$. Multiplying the model by $Y_{t-1}$: $\gamma_1 = \phi_1\gamma_0 + 0 + \theta_1\sigma^2$. Multiplying by $Y_t$: $\gamma_0 = \phi_1\gamma_1 + \sigma^2 + \theta_1(\phi_1 + \theta_1)\sigma^2$. Substituting, $\gamma_0(1 - \phi_1^2) = \sigma^2(1 + 2\phi_1\theta_1 + \theta_1^2)$. Finally, $1 + 2\phi_1\theta_1 + \theta_1^2 = (1 - \phi_1^2) + (\phi_1 + \theta_1)^2$ gives the second form.
>
> (c) Dividing $\gamma_1 = \phi_1\gamma_0 + \theta_1\sigma^2$ by $\gamma_0$ gives $\rho_1 = \phi_1 + \theta_1\sigma^2/\gamma_0$. For $k \ge 2$, multiply the model by $Y_{t-k}$: $E(\eta_tY_{t-k}) = E(\eta_{t-1}Y_{t-k}) = 0$ because $t - 1 > t - k$, so $\gamma_k = \phi_1\gamma_{k-1}$ and $\rho_k = \phi_1\rho_{k-1}$.

> **Solution 10.15**
>
> (a) The AR(1) has $\rho_k = \phi_1^k$: the first autocorrelation and the decay rate are the same number. The ARMA(1,1) has $\rho_k = \rho_1\phi_1^{k-1}$ with $\rho_1 = \phi_1 + \theta_1\sigma^2/\gamma_0$, which can differ greatly from $\phi_1$. So a small $\rho_1$ followed by slow decay, which an AR(1) cannot produce, is possible. With $\phi_1 = 0.9$, $\theta_1 = -0.6$: $\gamma_0/\sigma^2 = (1 + 0.36 - 1.08)/0.19 = 0.28/0.19 \approx 1.473684$, $\rho_1 = 0.9 - 0.6/1.473684 \approx 0.492857$, $\rho_2 \approx 0.443571$, $\rho_3 \approx 0.399214$; the AR(1) with $\phi_1 = 0.9$ has $0.9, 0.81, 0.729$. ($\rho_1$ can even have the opposite sign to $\phi_1$, when $\theta_1$ is strongly negative.)
>
> (b) Period-to-period changes are only weakly correlated, so the index looks close to a random series in the short run, but deviations from the mean are long-lived: it drifts in slow, persistent swings and reverts only gradually. Over long horizons the cumulative effect of the small autocorrelations is substantial.
>
> (c) The MA(1) with $\theta_1$ has $\rho_1 = \theta_1/(1 + \theta_1^2)$ and $\rho_k = 0$ for $k \ge 2$: a single spike, then nothing. For MA(q) the ACF can be nonzero at lags $1, \ldots, q$ and is exactly zero beyond lag $q$. The ARMA(1,1) instead has a nonzero ACF at every lag.

> **Solution 10.16**
>
> (a) $\Delta X_t = 0.5[t - (t - 1)] + 0.2[t^2 - (t - 1)^2] + \eta_t - \eta_{t-1} = 0.5 + 0.2(2t - 1) + \Delta\eta_t = 0.3 + 0.4t + \Delta\eta_t$. Then $\Delta^2X_t = 0.4[t - (t - 1)] + \Delta^2\eta_t = 0.4 + \eta_t - 2\eta_{t-1} + \eta_{t-2}$.
>
> (b) $\Delta^2X_t - 0.4$ is MA(2) with $\theta_1 = -2$, $\theta_2 = 1$, hence stationary. $\gamma(0) = \sigma^2(1 + 4 + 1) = 6\sigma^2$, $\gamma(1) = \sigma^2(\theta_1 + \theta_2\theta_1) = \sigma^2(-2 - 2) = -4\sigma^2$, $\gamma(2) = \sigma^2\theta_2 = \sigma^2$. So $\rho(1) = -2/3$, $\rho(2) = 1/6$, $\rho(k) = 0$ for $k \ge 3$. Since $\theta(z) = (1 - z)^2$ has a double root at $z = 1$, on the unit circle, it is not invertible: the white noise was over-differenced twice. Regressing on $1, t, t^2$ would recover white-noise residuals instead.
>
> (c) $\mathrm{Corr}(X_{40}, X_{30}) = \sqrt{30/40} = \sqrt{0.75} \approx 0.8660$.

> **Solution 10.17**
>
> (a) $t = (0.94 - 1)/0.024 = -2.5$. The Dickey–Fuller 5% critical value with a constant is about $-2.86$; since $-2.5 > -2.86$ we cannot reject the unit root. A naive normal one-sided test (critical value $-1.645$) would reject, and so would a two-sided normal test ($-1.96$). If stationary, the half-life is $\log 0.5/\log 0.94 \approx 11.2$ months.
>
> (b) $\log(0.497) - \log(0.500) = \log 0.994 \approx -0.006018$. AIC charges $2/200 = 0.01$ for the extra parameter and BIC $\log(200)/200 \approx 0.026492$. Both penalties exceed the gain, so both prefer AR(1). (AIC difference: $-0.006018 + 0.01 = 0.003982 > 0$.)

> **Solution 10.18**
>
> Forecasts: $\hat X_{T+1} = 0.5(1.0) + 0.4(0.2) = 0.58$; $\hat X_{T+2} = 0.5(0.58) = 0.29$; $\hat X_{T+3} = 0.145$.
>
> Wold weights (Worked example 10.5): $\psi_0 = 1$, $\psi_1 = 0.9$, $\psi_2 = 0.45$. So $\mathrm{MSE}(1) = 1$, $\mathrm{MSE}(2) = 1 + 0.81 = 1.81$, $\mathrm{MSE}(3) = 1.81 + 0.2025 = 2.0125$.
>
> 95% intervals: $0.58 \pm 1.96$, $0.29 \pm 1.96\sqrt{1.81} = 0.29 \pm 2.6369$, $0.145 \pm 1.96\sqrt{2.0125} = 0.145 \pm 2.7805$.
>
> Limit: $\gamma(0) = (1 + 0.4 + 0.16)/(1 - 0.25) = 1.56/0.75 = 2.08$ (equivalently $1 + 0.81/0.75$), so the interval tends to $0 \pm 1.96\sqrt{2.08} \approx 0 \pm 2.8268$.

## 10.15 Summary

A time series is a stochastic process observed once, one value per time, so learning from it requires that its statistical properties do not change over time. Covariance stationarity asks exactly that of means, variances and covariances: a constant level, a constant spread, and an autocovariance $\gamma(\tau)$ that depends only on the lag. Prices are not stationary, but log returns usually are close to it in the mean, if not always in the variance. White noise, uncorrelated shocks with constant variance, is the benchmark of no linear predictability, and the sample ACF with its bands and the Box–Pierce test check whether data or residuals look like it.

The Wold theorem says every stationary series is a deterministic part plus a moving average of its own innovations. ARMA models generate the infinitely many Wold weights from a few parameters, as a ratio of lag polynomials $\theta(L)/\phi(L)$. An autoregression is stationary when the roots of $\phi(z)$ lie outside the unit circle; a moving average is invertible when the roots of $\theta(z)$ do. The Yule–Walker equations link AR coefficients and autocovariances in both directions, giving both the ACF of a model and method-of-moments estimates from data. AR models show decaying ACFs and cut-off PACFs, MA models the reverse, and ARMA(1,1) can combine a small first autocorrelation with long persistence. Trends call for de-trending or differencing, unit-root tests help decide which, and estimation, information criteria, residual diagnostics and forecasting complete the modelling cycle.

- Covariance stationarity: $E(X_t) = \mu$, $\mathrm{Cov}(X_t, X_{t+\tau}) = \gamma(\tau)$; $\rho(\tau) = \gamma(\tau)/\gamma(0)$; $\gamma(-\tau) = \gamma(\tau)$, $|\rho| \le 1$.
- Log returns $X_t = \log(Y_t/Y_{t-1}) = \log(1 + R_t)$ add over time; the random walk model is $Y_t = Y_0\exp(X_1 + \cdots + X_t)$.
- Significance bands $\pm1.96/\sqrt{T - k}$; Box–Pierce $Q = T\sum_{j\le K}r_j^2 \approx \chi^2_K$ under white noise.
- AR(1): stationary iff $|\phi| < 1$; $\gamma(0) = \sigma^2/(1 - \phi^2)$, $\rho(j) = \phi^j$, half-life $\log 0.5/\log\phi$.
- AR(2): stationary iff $\phi_1 + \phi_2 < 1$, $\phi_2 - \phi_1 < 1$, $|\phi_2| < 1$; complex roots (pseudo-cycles) iff $\phi_1^2 + 4\phi_2 < 0$.
- Yule–Walker: $\boldsymbol\gamma_p = \Gamma_p\boldsymbol\phi$, $\sigma^2 = \gamma(0) - \sum\phi_j\gamma(j)$.
- MA(q): $\gamma(j) = \sigma^2\sum_{i=0}^{q-j}\theta_i\theta_{i+j}$, zero for $j > q$; MA(1) has $|\rho(1)| \le 1/2$.
- ARMA(1,1): $\gamma_0 = \sigma^2(1 + 2\phi\theta + \theta^2)/(1 - \phi^2)$, $\rho_1 = \phi + \theta\sigma^2/\gamma_0$, $\rho_k = \phi\rho_{k-1}$.
- Forecast MSE at horizon $h$: $\sigma^2\sum_{j<h}\psi_j^2$, rising to $\gamma(0)$.
- AIC, BIC, HQ: $\log\tilde\sigma^2 + c_n(p + q)/n$ with $c_n = 2$, $\log n$, $2\log\log n$.
- Dickey–Fuller: $t = (\hat\phi - 1)/\mathrm{se}(\hat\phi)$ has a non-normal null distribution; use Dickey–Fuller critical values.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Peter Kempthorne: [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).
- Lecture 11–12 slides, "Time Series Analysis" (definitions of time series, strict and covariance stationarity, the autocorrelation function; transforming prices to log returns; the Wold representation theorem and its intuitive application by projection; lag operators, impulse response and invertibility; ARMA(p, q), AR(p) and its stationarity condition, AR(1), the Yule–Walker equations, MA(q); differencing, trend models, I(1) and ARIMA; maximum-likelihood estimation (LIML and FIML); AIC, BIC and Hannan–Quinn model selection; the Dickey–Fuller test and references to further unit-root and stationarity tests). Sections 10.2 to 10.13. Where the extracted slide text contains slips (the AR(1) and trend-model variances, the $X_{t-2}$ typo the lecturer flags, the MA index range, the KPSS date, the scaling in the Dickey–Fuller line) the chapter says so where it uses them.
- Video transcript of Lecture 12 (the lecturer's explanations of stationarity, the S&P 500, Amazon, crude oil and Treasury examples, leptokurtosis, sample ACF bands and the Box–Pierce test, residuals as white noise, linearly deterministic processes, the Wold theorem and its use, lag operators and impulse responses, ARMA parsimony, AR stationarity and AR(1) applications, Yule–Walker as the method of moments, MA models and differencing). Sections 10.1 to 10.12.
- Video transcript of Lecture 11, assigned to this chapter in the course outline: its content is regression theory (a recap of t and F tests in the normal linear model, then generalized least squares, maximum likelihood, and ridge, principal-components and lasso regression), which this chapter uses only through Chapter 6 (least-squares fitting of autoregressions, the standard error in the Dickey–Fuller statistic). The time-series material of the lectures is in the Lecture 12 transcript.
- Problem Set 4, Problems 5 (covariance stationary AR(2) processes, Yule–Walker equations) and 6 (ARMA(1,1) mean, variance and ACF; comparison with AR(1) and MA(1)). Sections 10.8, 10.9, 10.11; Exercises 8, 9, 14 and 15 are adapted from them, with solutions written for this book.
- All worked-example numbers, the synthetic data of the figures and interactives, and Exercises 1 to 7, 10 to 13 and 16 to 18 are original to this book.
- Supplementary (not course material): G. E. P. Box and G. M. Jenkins, *Time Series Analysis: Forecasting and Control* (1970), for the identification–estimation–diagnosis cycle; P. J. Brockwell and R. A. Davis, *Time Series: Theory and Methods* (2nd ed., 1991), for the proof of the Wold theorem, causality and invertibility, and the partial autocorrelation function; D. A. Dickey and W. A. Fuller, "Distribution of the estimators for autoregressive time series with a unit root", *Journal of the American Statistical Association* 74 (1979), and W. A. Fuller, *Introduction to Statistical Time Series* (1976), for the Dickey–Fuller critical values quoted in Section 10.12; G. M. Ljung and G. E. P. Box, "On a measure of lack of fit in time series models", *Biometrika* 65 (1978), for the Ljung–Box statistic and the $K - p - q$ degrees-of-freedom correction of Exercise 4(c).
