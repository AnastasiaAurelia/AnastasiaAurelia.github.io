## 15.1 How much does a price wiggle?

An option on a stock, the margin a clearing house demands, the size of a position a risk manager allows, the "risk" axis of every portfolio chart in Chapter 11: each of them depends on one number that nobody can observe directly. That number is the **volatility** of the asset, a measure of how violently its price moves. You can see yesterday's price, today's price, the day's high and low. You cannot see the volatility. You have to *estimate* it from those prices, and then, if you want to use it tomorrow, you have to *forecast* it.

Lecture 19 of 18.642 (slides "Lecture 17_1: Volatility Modeling", and the R case study "Estimating Historical Volatility of the S&P 500") is about exactly this. Dr. Kempthorne opens with the basic definition that the rest of the chapter refines: volatility is the

> annualized standard deviation of the change in price or value of a financial security

(Lecture 17_1, slide 2). Three words in that sentence carry the whole subject. *Standard deviation* says volatility is a property of a probability model, not of any single price path. *Change* says we measure moves, not levels; in practice the change is the log return. *Annualized* says we put every estimate on a common time scale, so that a number computed from daily data can be compared with one computed from monthly data or with an option's implied volatility.

The slide then lists the ways one might estimate or predict volatility: historical (sample) measures, the geometric Brownian motion model, Poisson jump diffusions, ARCH and GARCH models, stochastic volatility models, and volatility implied by option prices. This chapter follows the lecture's own path through that list. We start with sample measures that need almost no model (Sections 15.2 and 15.3). We then assume geometric Brownian motion and ask what the *best* estimators are, first using closing prices only (Sections 15.4 and 15.5) and then using the open, high and low as well (Sections 15.6 to 15.9). That line of thought produces the estimators of Parkinson, Garman and Klass, Rogers and Satchell, and Yang and Zhang, which the case study computes for the S&P 500 (Section 15.10). Finally we treat the estimated volatility itself as a time series and forecast it with naive, ARIMA and seasonal ARIMA models (Section 15.11), and we meet the models in which volatility is random and clustered, ARCH and GARCH (Section 15.12).

Two pictures to keep in mind. In the first, volatility is a fixed constant $\sigma$ and the only problem is to measure it precisely from noisy data; this is the world of Sections 15.4 to 15.9, and its central question is *efficiency*: how much precision does each piece of data buy? In the second, volatility moves over time; now there is a trade-off between using lots of data (precision) and using recent data (relevance). Dr. Kempthorne names that trade-off on slide 5: use more data to increase the precision of estimators, but use data close to time $t$ to estimate $\sigma_t$. Good practice lives between the two pictures, and the estimators that win are the ones that are precise even on short windows.

## 15.2 Historical volatility from closing prices

### Log returns

Suppose we record a price at $T + 1$ equally spaced times, $P_0, P_1, \ldots, P_T$ (daily closes, say). The lecture measures the change from one period to the next by the **log return**

$$
R_t = \log\frac{P_t}{P_{t-1}}, \qquad t = 1, 2, \ldots, T ,
$$

where $\log$ is the natural logarithm. Why logs rather than the percentage change $P_t/P_{t-1} - 1$? Dr. Kempthorne gives the practical reason in the lecture: log returns over successive periods *add*. The log return from time 0 to time $T$ is

$$
\log\frac{P_T}{P_0} = \log\Big(\frac{P_1}{P_0}\cdot\frac{P_2}{P_1}\cdots\frac{P_T}{P_{T-1}}\Big) = R_1 + R_2 + \cdots + R_T ,
$$

because the logarithm turns the product of growth factors into a sum. Percentage returns compound multiplicatively instead. For small moves the two are nearly equal: $\log(1 + x) = x - x^2/2 + \cdots$, so a 1% move has log return $0.00995$. Chapter 10 (Section 10.3) treats log returns in detail; here we only need additivity.

### The sample standard deviation

The lecture assumes that $\{R_t\}$ is **covariance stationary** (Chapter 10, Section 10.2): its mean, variance and autocovariances do not change over time. Then the period volatility is a well-defined number,

$$
\sigma = \sqrt{\operatorname{var}(R_t)} = \sqrt{E\big[(R_t - E[R_t])^2\big]} ,
$$

and its natural estimate is the sample standard deviation,

$$
\hat\sigma = \sqrt{\frac{1}{T - 1}\sum_{t=1}^{T}(R_t - \bar R)^2}, \qquad \bar R = \frac1T\sum_{t=1}^T R_t .
$$

The divisor $T - 1$ rather than $T$ makes $\hat\sigma^2$ an *unbiased* estimate of $\sigma^2$ when the returns are uncorrelated with common variance: one degree of freedom is used up by estimating the mean, because $E[\sum(R_t - \bar R)^2] = (T - 1)\sigma^2$ (expand $\sum(R_t - \bar R)^2 = \sum(R_t - m)^2 - T(\bar R - m)^2$ with $m = E[R_t]$, and use $E[(\bar R - m)^2] = \sigma^2/T$ for uncorrelated returns). The lecture uses the unbiased version for sample volatility, and Section 15.4 will show that maximum likelihood under geometric Brownian motion uses $T$ instead. For realistic $T$ the difference is small; for $T = 21$ it is about 2.4% in the standard deviation ($\sqrt{21/20} = 1.0247$).

### Annualizing: the square-root-of-time rule

A daily standard deviation of 1% and a monthly standard deviation of 4.6% describe roughly the same asset, but you cannot see that until both are on one scale. The convention is to convert to a year. Suppose the daily log returns are *uncorrelated* with common variance $\sigma_{\text{day}}^2$. A year of $N$ trading days has log return $R_1 + \cdots + R_N$, and because the variance of a sum of uncorrelated variables is the sum of their variances,

$$
\operatorname{var}\Big(\sum_{t=1}^{N}R_t\Big) = \sum_{t=1}^{N}\operatorname{var}(R_t) = N\sigma_{\text{day}}^2
\quad\Longrightarrow\quad
\sigma_{\text{year}} = \sqrt{N}\,\sigma_{\text{day}} .
$$

With roughly 252 business days a year, the slide's annualized volatility is $\sqrt{252}\,\hat\sigma$ for daily data, $\sqrt{52}\,\hat\sigma$ for weekly data and $\sqrt{12}\,\hat\sigma$ for monthly data. Dr. Kempthorne answers a student's question "What do you mean by annualized?" exactly this way in the lecture: it is a matter of scaling the volatility up to an annual horizon so that volatilities over different horizons are measured on the same scale. A daily volatility of 1% becomes $\sqrt{252}\times 0.01 = 0.1587$, about 15.9% a year.

The rule needs only that returns be uncorrelated, not independent or normal; but it does need that. If daily returns had first-order autocorrelation $\rho$ and no other correlation, the variance of a two-day return would be $2\sigma^2(1 + \rho)$ instead of $2\sigma^2$, and the square-root rule would understate ($\rho > 0$) or overstate ($\rho < 0$) the two-day volatility. Chapter 10 found daily index returns to have small autocorrelations, which is why the rule is standard practice; it is a convention, not a law.

> **Worked example 15.1: a week of closing prices**
>
> A stock closes at 100, 101.5, 100.8, 102.3, 101.9 and 103.4 on six consecutive trading days, giving $T = 5$ log returns.
>
> *Returns.* $R_1 = \log(101.5/100) = 0.014889$, $R_2 = \log(100.8/101.5) = -0.006920$, $R_3 = \log(102.3/100.8) = 0.014771$, $R_4 = \log(101.9/102.3) = -0.003918$, $R_5 = \log(103.4/101.9) = 0.014613$. Their sum is $0.033435$, which equals $\log(103.4/100)$, as additivity promises.
>
> *Mean and deviations.* $\bar R = 0.033435/5 = 0.006687$. The squared deviations are $6.727\times10^{-5}$, $1.8516\times10^{-4}$, $6.536\times10^{-5}$, $1.1246\times10^{-4}$ and $6.282\times10^{-5}$, with sum $4.9307\times10^{-4}$.
>
> *Daily volatility.* $\hat\sigma^2 = 4.9307\times10^{-4}/4 = 1.2327\times10^{-4}$, so $\hat\sigma = 0.011103$, about 1.11% a day. (Dividing by 5 instead would give $0.009930$.)
>
> *Annualized.* $\sqrt{252}\times 0.011103 = 0.1762$, about 17.6% a year.
>
> Five returns are far too few for a reliable estimate; Section 15.4 quantifies how unreliable. The example is only meant to make each step of the formula concrete.

### The rolling close-to-close estimator of the case study

The case study computes a volatility for every day, using a window of the last $n = 21$ closing prices (about one month of business days). With $C_i$ the closing price on day $i$, it defines

$$
r_i = \ln\frac{C_{i+1}}{C_i}, \qquad
\bar r = \frac{r_1 + r_2 + \cdots + r_{n-1}}{n - 1}, \qquad
\sigma = \sqrt{\frac{N}{n - 2}\sum_{i=1}^{n-1}(r_i - \bar r)^2} ,
$$

with $N = 252$. Read it carefully: $n$ closing prices give $n - 1$ returns, the unbiased variance of $n - 1$ returns divides by $n - 2$, and multiplying the variance by $N$ (the standard deviation by $\sqrt N$) annualizes it. The case study's words are that "the 21-day variance is scaled up to an N=252 day horizon". Sliding the 21-day window forward one day at a time gives a daily time series of volatility estimates, which is what Sections 15.10 and 15.11 analyse.

## 15.3 Predicting volatility from its own history

Suppose volatility does change over time, slowly. Then the question "what is $\sigma$?" becomes "what will $\sigma$ be next period?". Slide 4 of the lecture lists the classical answers, all built from single-period estimates.

### Single-period estimates

For a time period $t$ let $\hat\sigma_t$ be the sample standard deviation of the returns inside period $t$. If $t$ indexes months and we have daily data, $\hat\sigma_t$ is the standard deviation of the daily returns in month $t$. If $t$ indexes days and we only have daily closes, there is only one return per period and the slide takes $\hat\sigma_t^2 = R_t^2$, the squared return (treating the daily mean as zero, which is accurate to a tiny fraction of the variance for daily data). With high-frequency data, the slide notes, a daily $\sigma_t$ can be built by adding up squared intraday returns, the idea behind *realized volatility*.

### Four averaging rules

Write $\tilde\sigma_{t+1}^2$ for the prediction, made at the end of period $t$, of the next period's variance. The slide's four rules are:

$$
\begin{aligned}
&\text{Historical average:} && \tilde\sigma_{t+1}^2 = \frac1t\sum_{j=1}^{t}\hat\sigma_j^2 ,\\
&\text{Simple moving average:} && \tilde\sigma_{t+1}^2 = \frac1m\sum_{j=0}^{m-1}\hat\sigma_{t-j}^2 ,\\
&\text{Exponential moving average:} && \tilde\sigma_{t+1}^2 = (1 - \beta)\,\hat\sigma_t^2 + \beta\,\tilde\sigma_t^2, \quad 0 \le \beta \le 1 ,\\
&\text{Exponentially weighted moving average:} && \tilde\sigma_{t+1}^2 = \frac{\sum_{j=0}^{m-1}\beta^j\hat\sigma_{t-j}^2}{\sum_{j=0}^{m-1}\beta^j} .
\end{aligned}
$$

The historical average uses everything since the start of the data and weights it equally; it is the right answer if volatility never changes and the wrong one if it does. The simple moving average keeps only the last $m$ estimates, all with weight $1/m$, and forgets everything older instantly. The exponential moving average (EMA) is recursive: the new prediction is a blend of today's estimate, with weight $1 - \beta$, and yesterday's prediction, with weight $\beta$. The **decay factor** $\beta$ controls the memory. The exponentially weighted moving average (EWMA) uses the same geometric weights but only on the last $m$ estimates, renormalized to add to 1.

Why is the EMA "exponential"? Unroll the recursion. Substituting $\tilde\sigma_t^2 = (1 - \beta)\hat\sigma_{t-1}^2 + \beta\tilde\sigma_{t-1}^2$ into the formula, and so on $k$ times,

$$
\tilde\sigma_{t+1}^2 = (1 - \beta)\big[\hat\sigma_t^2 + \beta\hat\sigma_{t-1}^2 + \beta^2\hat\sigma_{t-2}^2 + \cdots + \beta^{k-1}\hat\sigma_{t-k+1}^2\big] + \beta^{k}\tilde\sigma_{t-k+1}^2 .
$$

The estimate from $j$ periods ago gets weight $(1 - \beta)\beta^j$, which decays geometrically (exponentially in $j$). The weights add up to 1, since $(1 - \beta)\sum_{j\ge0}\beta^j = (1 - \beta)/(1 - \beta) = 1$ for $\beta < 1$. As $m \to \infty$ the EWMA weights $\beta^j/\sum_{i<m}\beta^i$ tend to the same $(1 - \beta)\beta^j$, so the EMA is the infinite-window EWMA.

A convenient summary of the memory is the **half-life**, the age $j$ at which the weight has halved: $\beta^j = 1/2$, so $j = \ln(1/2)/\ln\beta$. For $\beta = 0.94$ this is $11.2$ periods.

> **Worked example 15.2: an exponential moving average absorbs a shock**
>
> A trader's EMA of daily variance stands at $\tilde\sigma_t^2 = 0.0001$ (1% a day, $\sqrt{252}\times0.01 = 15.87\%$ a year). Today the stock falls 3%, so $\hat\sigma_t^2 = R_t^2 = 0.0009$. With $\beta = 0.94$:
>
> $\tilde\sigma_{t+1}^2 = 0.06\times0.0009 + 0.94\times0.0001 = 0.000054 + 0.000094 = 0.000148$.
>
> Tomorrow's predicted daily volatility is $\sqrt{0.000148} = 0.012166$ and the annualized figure is $\sqrt{252\times0.000148} = 0.1931$, up from 15.87% to 19.31% after a single large move. If the following days are quiet ($R^2 = 0.0001$ each), the excess $0.000148 - 0.0001 = 0.000048$ shrinks by the factor 0.94 per day, halving every 11.2 days.
>
> A 21-day simple moving average reacts differently: the shock adds $(0.0009 - 0.0001)/21 = 0.0000381$ to the average, which then stays *unchanged* for 21 days and disappears all at once on day 22.

### Benchmarks and the RiskMetrics decay factors

The exponential moving average is the method behind *RiskMetrics*, the J.P. Morgan risk methodology of the 1990s whose technical document slide 5 cites. Dr. Kempthorne recalls in the lecture that he was part of the MIT Sloan research center sponsored by J.P. Morgan when the document was written, and he points out that the decay factors chosen for foreign exchange, bonds, equity indices and other assets are generally well above 0.9, more like 0.95, which suggests that volatility changes slowly. The factors were chosen by how well they predicted volatility in mean squared error. His larger point is that a benchmark estimator need not be the best one; it must be simple and objective, so that when two people quote a volatility they know they are measuring the same thing.

The slide also mentions regression forecasts, $\tilde\sigma_{t+1}^2 = \gamma_1\hat\sigma_t^2 + \gamma_2\hat\sigma_{t-1}^2 + \cdots + \gamma_p\hat\sigma_{t-p+1}^2 + u_t$, fitted on all data or on rolling windows, and insists on *out-of-sample* evaluation: distinguish assets and asset classes, try different sampling frequencies and forecast horizons, and score forecasts with mean squared error (MSE), mean absolute error (MAE) or mean absolute percentage error (MAPE). Section 15.11 does this with time-series models.

The interactive below lets you watch a moving average and an EMA react to the same shock. The return series is artificial on purpose: every day the return is $\pm1\%$, except one day with a $-5\%$ crash, so that any movement in the estimates is caused by the crash alone.

<!-- visual:i15-1 -->

Notice three things. The moving average jumps on the crash day and then holds a plateau for exactly $m$ days, a "ghost" of the shock that ends abruptly when the crash leaves the window; Dr. Kempthorne makes this point about rolling close-to-close volatilities in the lecture, observing that a spike stays in the window until it falls off. The EMA jumps by less (its weight on today is only $1 - \beta$) and then decays smoothly. And a larger $\beta$ means a smaller jump and a slower decay: memory and responsiveness are the same dial turned in opposite directions.

## 15.4 Volatility in geometric Brownian motion: maximum likelihood

The averages of Section 15.3 are recipes. To ask which recipe is *best* we need a probability model. The lecture's model is geometric Brownian motion.

### The model and its log returns

Let $S(t)$ be the price of a security or portfolio at time $t$ (measured in years). **Geometric Brownian motion** (GBM) is the stochastic differential equation

$$
dS(t) = \mu S(t)\,dt + \sigma S(t)\,dW(t) ,
$$

where $\mu$ is the mean return per unit time, $\sigma > 0$ is the volatility, and $W$ is standard Brownian motion (Chapter 12): increments $W(t') - W(t)$ are normal with mean 0 and variance $t' - t$, and increments over disjoint intervals are independent. Dividing by $S(t)$, as Dr. Kempthorne does in the lecture, shows the meaning: the *percentage* change $dS/S$ is a deterministic trend $\mu\,dt$ plus a Brownian shock $\sigma\,dW$.

The fact we need, quoted on slide 7 and proved with Itô's formula in Chapter 20, is that the log price is a Brownian motion with drift:

$$
\log S(t) = \log S(0) + \mu^\ast t + \sigma W(t), \qquad \mu^\ast = \mu - \tfrac12\sigma^2 .
$$

The drift of the log price is $\mu^\ast$, smaller than $\mu$ by $\sigma^2/2$. Dr. Kempthorne stresses that this extra term comes from keeping second-order terms in the Taylor expansion of $\log S$: Brownian increments are of size $\sqrt{dt}$, so their squares are of size $dt$ and cannot be dropped. Chapter 5 met the same correction for log-price random walks, and Chapter 12 (Section 12.8) explained it by Jensen's inequality.

Now sample the price at times $t_0 < t_1 < \cdots < t_n$ and form the log returns $R_j = \log[S(t_j)/S(t_{j-1})]$ over the increments $\Delta_j = t_j - t_{j-1}$. Each $R_j = \mu^\ast\Delta_j + \sigma[W(t_j) - W(t_{j-1})]$, and the Brownian increments are independent normals, so

$$
R_1, \ldots, R_n \ \text{are independent, with}\ R_j \sim N(\mu^\ast\Delta_j,\ \sigma^2\Delta_j) .
$$

> **Notation warning.** Problem Set 4 (Problem 3) writes the model as $dX/X = \mu^\ast dt + \sigma dW$ and calls $\mu = \mu^\ast - \tfrac12\sigma^2$ the log drift, the opposite labelling to the lecture slide. Nothing mathematical depends on the names. In this chapter $\mu$ is always the drift of the price equation and $\mu^\ast$ the drift of the log price, as on slide 7.

### The likelihood

Start with equal increments $\Delta_j = h$ for all $j$, over a fixed horizon $T = nh$. (Problem Set 4, Problem 3, sets up exactly this: $t_i = ih$ with $h = T/n$.) Write $Y_i$ for the log returns. The density of one $Y_i$ is the normal density with mean $\mu^\ast h$ and variance $\sigma^2h$, and by independence the joint density of the sample is the product. As a function of the parameters $(\mu^\ast, \sigma^2)$ with the data held fixed, that product is the **likelihood**:

$$
L(\mu^\ast, \sigma^2) = \prod_{i=1}^{n}\frac{1}{\sqrt{2\pi\sigma^2h}}\exp\Big(-\frac{(Y_i - \mu^\ast h)^2}{2\sigma^2h}\Big) .
$$

The **maximum-likelihood estimates** (MLEs) are the parameter values that make the observed data most probable. Maximizing $L$ is the same as maximizing its logarithm, since $\log$ is increasing:

$$
\ell(\mu^\ast, \sigma^2) = \log L = -\frac n2\log(2\pi h) - \frac n2\log\sigma^2 - \frac{1}{2\sigma^2h}\sum_{i=1}^{n}(Y_i - \mu^\ast h)^2 .
$$

> **Theorem 15.1 (MLEs for GBM with equal increments; Problem Set 4, Problem 3(a))**
>
> With $n$ independent log returns $Y_i \sim N(\mu^\ast h, \sigma^2h)$ over a horizon $T = nh$, the maximum-likelihood estimates are
>
> $\hat\mu^\ast = \dfrac{1}{nh}\sum_{i=1}^{n}Y_i = \dfrac{\log[S(T)/S(0)]}{T}, \qquad \hat\sigma^2 = \dfrac{1}{nh}\sum_{i=1}^{n}(Y_i - h\hat\mu^\ast)^2 .$

**Proof.** *The drift.* Only the last term of $\ell$ involves $\mu^\ast$, and it enters with a minus sign, so we must minimize $\sum(Y_i - \mu^\ast h)^2$ over $\mu^\ast$. Setting the derivative to zero,

$$
\frac{\partial}{\partial\mu^\ast}\sum_{i=1}^n(Y_i - \mu^\ast h)^2 = -2h\sum_{i=1}^n(Y_i - \mu^\ast h) = 0
\quad\Longrightarrow\quad
\sum_{i=1}^n Y_i = n h\,\mu^\ast .
$$

The second derivative is $2nh^2 > 0$, so this is a minimum of the sum of squares (a maximum of $\ell$), for every value of $\sigma^2$. Hence $\hat\mu^\ast = \sum Y_i/(nh)$. Since the log returns add up to $\log[S(T)/S(0)]$ and $nh = T$, this is the total log return divided by the length of the horizon.

*The volatility.* Substitute $\hat\mu^\ast$ and write $Q = \sum(Y_i - h\hat\mu^\ast)^2$. As a function of $v = \sigma^2 > 0$, $\ell = \text{const} - \frac n2\log v - \frac{Q}{2hv}$. Then

$$
\frac{d\ell}{dv} = -\frac{n}{2v} + \frac{Q}{2hv^2} = \frac{1}{2v^2}\Big(\frac{Q}{h} - nv\Big),
$$

which is positive for $v < Q/(nh)$ and negative for $v > Q/(nh)$. So $\ell$ rises and then falls, and its maximum is at $v = Q/(nh)$. (If $Q = 0$, which has probability zero, there is no maximum on $v > 0$.) ∎

For unit increments ($h = 1$, one period per observation) the theorem gives the slide-7 formulas: $\hat\mu^\ast = \bar R$, the average log return, and $\hat\sigma^2 = \frac1n\sum(R_t - \bar R)^2$, the sample variance with divisor $n$. Dr. Kempthorne points out in the lecture that the MLE uses $n$ instead of $n - 1$. When $h$ is measured in years, $\hat\sigma^2$ is already an annual variance: dividing by $h = 1/252$ is the same as multiplying by 252.

The estimate of the price drift then follows from the relation $\mu = \mu^\ast + \sigma^2/2$: by the *invariance* of maximum likelihood (the MLE of a function of the parameters is that function of the MLEs), $\hat\mu = \hat\mu^\ast + \hat\sigma^2/2$.

### The sampling distributions

How good are these estimates? Problem Set 4, Problems 3(b) and 3(c), ask for their exact distributions.

> **Theorem 15.2 (distribution of the MLEs; Problem Set 4, Problem 3(b)–(c))**
>
> Under the assumptions of Theorem 15.1:
>
> (a) $\hat\mu^\ast \sim N(\mu^\ast,\ \sigma^2/T)$, so $E[\hat\mu^\ast] = \mu^\ast$ and $\operatorname{var}(\hat\mu^\ast) = \sigma^2/T$.
>
> (b) $n\hat\sigma^2/\sigma^2 \sim \chi^2_{n-1}$, so $E[\hat\sigma^2] = \dfrac{n - 1}{n}\sigma^2$ and $\operatorname{var}(\hat\sigma^2) = \dfrac{2(n - 1)}{n^2}\sigma^4$.
>
> (c) $\hat\mu^\ast$ and $\hat\sigma^2$ are independent.

**Proof.** (a) $\sum Y_i$ is a sum of independent normals, hence normal, with mean $n\mu^\ast h = \mu^\ast T$ and variance $n\sigma^2h = \sigma^2T$. Dividing by $T$ gives mean $\mu^\ast$ and variance $\sigma^2T/T^2 = \sigma^2/T$.

(b) and (c). Standardize: $Z_i = (Y_i - \mu^\ast h)/(\sigma\sqrt h)$ are independent $N(0, 1)$. Since $Y_i - h\hat\mu^\ast = \sigma\sqrt h\,(Z_i - \bar Z)$ (the $\mu^\ast h$ cancels),

$$
\frac{n\hat\sigma^2}{\sigma^2} = \frac{n}{\sigma^2}\cdot\frac{1}{nh}\sum_{i=1}^{n}\sigma^2h(Z_i - \bar Z)^2 = \sum_{i=1}^n(Z_i - \bar Z)^2 .
$$

For independent standard normals, $\sum(Z_i - \bar Z)^2$ has the chi-square distribution with $n - 1$ degrees of freedom and is independent of $\bar Z$. This is the classical theorem proved in Chapter 6 (Theorem 6.4, with the design matrix a single column of ones): the residual vector of a regression on a constant is the projection of $\mathbf{Z}$ onto the $(n - 1)$-dimensional space orthogonal to $\mathbf{1}$, and the fitted mean is the projection onto $\mathbf{1}$; orthogonal projections of a standard normal vector are independent, and the squared length of the first is $\chi^2_{n-1}$. Since $\hat\mu^\ast$ is a function of $\bar Z$, (c) follows. A $\chi^2_{k}$ variable has mean $k$ and variance $2k$, so $E[\hat\sigma^2] = \sigma^2(n - 1)/n$ and $\operatorname{var}(\hat\sigma^2) = (\sigma^2/n)^2\cdot2(n - 1)$. ∎

Part (b) shows the MLE is slightly biased, by $-\sigma^2/n$; multiplying by $n/(n - 1)$ removes the bias and gives the familiar unbiased sample variance.

### What more data buys, and what it does not

Now the striking part, Problem Set 4, Problem 3(d)–(e). Keep the horizon $T$ fixed and sample more and more often, $n \to \infty$, $h = T/n \to 0$.

The drift estimate does not improve at all. Its variance $\sigma^2/T$ does not contain $n$. This is no accident: $\hat\mu^\ast = \log[S(T)/S(0)]/T$ depends only on the first and last prices, so every observation in between is wasted on it. Dr. Kempthorne says it in the lecture: the estimate of $\mu^\ast$ "is always the same", the cumulative return over the period divided by its length.

The volatility estimate improves without limit. Its variance $2(n - 1)\sigma^4/n^2$ is less than $2\sigma^4/n$ and tends to 0, and its bias $-\sigma^2/n$ tends to 0 too. In the lecture's words, the precision on the variance gets better and better, with the variability going down by a factor of $n$.

The formal statement uses the notion of consistency defined in the problem set: a sequence of estimators $\hat\theta_n$ of $\theta$ is **weakly consistent** if $\lim_{n\to\infty}P(|\hat\theta_n - \theta| > \epsilon) = 0$ for every $\epsilon > 0$.

> **Theorem 15.3 (consistency with fixed horizon; Problem Set 4, Problem 3(d)–(e))**
>
> With $T$ fixed and $n \to \infty$: (a) $\hat\mu^\ast_n \sim N(\mu^\ast, \sigma^2/T)$ for every $n$, so its limiting distribution is $N(\mu^\ast, \sigma^2/T)$ and it is *not* weakly consistent; (b) $\hat\sigma^2_n$ is weakly consistent for $\sigma^2$, and $\sqrt{n}(\hat\sigma^2_n - \sigma^2)$ converges in distribution to $N(0, 2\sigma^4)$.

**Proof.** (a) For any $\epsilon > 0$, $P(|\hat\mu^\ast_n - \mu^\ast| > \epsilon) = 2[1 - \Phi(\epsilon\sqrt T/\sigma)]$, a positive number that does not depend on $n$ and so does not tend to 0.

(b) The hint in the problem set is Markov's inequality: for a non-negative random variable $X$ and $a > 0$, $P(X \ge a) \le E[X]/a$. Apply it to $X = (\hat\sigma^2_n - \sigma^2)^2$ and $a = \epsilon^2$. The mean squared error is variance plus squared bias:

$$
E\big[(\hat\sigma^2_n - \sigma^2)^2\big] = \frac{2(n - 1)}{n^2}\sigma^4 + \frac{\sigma^4}{n^2} = \frac{(2n - 1)\sigma^4}{n^2} .
$$

Hence $P(|\hat\sigma^2_n - \sigma^2| > \epsilon) \le (2n - 1)\sigma^4/(n^2\epsilon^2) \to 0$. For the limiting distribution, write $n\hat\sigma^2_n/\sigma^2 = \sum_{i=1}^{n-1}V_i$ with $V_i$ independent $\chi^2_1$ (mean 1, variance 2), which is legitimate because a $\chi^2_{n-1}$ variable has the distribution of such a sum. The central limit theorem (Chapter 4) gives $(\sum_{i<n}V_i - (n - 1))/\sqrt{2(n - 1)} \to N(0, 1)$, and rearranging (the difference between $n$ and $n - 1$ vanishes in the limit by Slutsky's theorem) gives $\sqrt n(\hat\sigma^2_n - \sigma^2) \to N(0, 2\sigma^4)$. ∎

The drift does become consistent if the *horizon* grows, $T \to \infty$, since $\sigma^2/T \to 0$. So the two parameters need different kinds of data: volatility needs many observations, drift needs a long time. Chapter 13 (Section 13.9) gives the deeper reason. The sum of squared Brownian increments over $[0, T]$ converges to $T$ as the mesh shrinks (quadratic variation, Theorem 13.7), so a continuously observed path reveals $\sigma^2$ *exactly*, while the drift is a first-order effect drowned by the $\sqrt{dt}$-sized noise.

> **Worked example 15.3: one year of daily data**
>
> A year of daily data, $T = 1$, $n = 252$, $h = 1/252$, gives total log return $\sum Y_i = 0.0750$ and $\sum(Y_i - h\hat\mu^\ast)^2 = 0.0400$.
>
> *Estimates.* $\hat\mu^\ast = 0.0750/1 = 0.075$. $\hat\sigma^2 = 0.0400/(252\times\tfrac{1}{252}) = 0.0400$, so $\hat\sigma = 0.20$, a volatility of 20% a year. The price drift estimate is $\hat\mu = 0.075 + 0.04/2 = 0.095$.
>
> *Precision of the drift.* The standard error of $\hat\mu^\ast$ is $\sigma/\sqrt T \approx 0.20$. An approximate 95% interval is $0.075 \pm 1.96\times0.20 = (-0.317, 0.467)$: the data cannot even tell whether the log drift is positive. To get a standard error of 0.02 would need $T = (0.20/0.02)^2 = 100$ years.
>
> *Precision of the volatility.* $\operatorname{sd}(\hat\sigma^2) = \sqrt{2\times251}\times0.04/252 = 0.003556$, about 9% of $\sigma^2$. By the delta method (a first-order Taylor expansion, $\hat\sigma - \sigma \approx (\hat\sigma^2 - \sigma^2)/(2\sigma)$), the standard error of $\hat\sigma$ is about $0.003556/(2\times0.20) = 0.0089$, so an approximate 95% interval for the volatility is $0.20 \pm 1.96\times0.0089$, about $\pm1.7$ percentage points. The bias, $-\sigma^2/n = -0.000159$, is negligible.
>
> The same year of data that pins volatility down to a couple of percentage points leaves the drift almost completely unknown.

The figure below shows the two sampling distributions of Theorem 15.2 for $\sigma = 0.20$, $\mu^\ast = 0.075$ and $T = 1$, with $n = 4, 16, 64$ and 256 observations.

<!-- visual:f15-1 -->

In the left panel the four curves for $\hat\sigma^2$ narrow around the true value 0.04 as $n$ grows, skewed to the right for small $n$ (a scaled chi-square) and nearly normal for large $n$. In the right panel the four densities of $\hat\mu^\ast$ are one and the same curve: no amount of sampling within the year sharpens it.

## 15.5 Unequal sampling increments

Real observations are rarely equally spaced. Weekends and holidays separate trading days; trades arrive at random times; a researcher may sample more densely in a crisis. Slide 7 leaves the case "If $\Delta_j$ varies ..." as an exercise, and Problem Set 4, Problem 4, works it out. Its conclusion is surprising enough to be worth a theorem.

Fix the horizon $T$ and positive increments $h_1, \ldots, h_n$ with $h_1 + \cdots + h_n = T$. Now $Y_i \sim N(\mu^\ast h_i, \sigma^2h_i)$, independent. The log-likelihood is

$$
\ell(\mu^\ast, \sigma^2) = -\frac12\sum_{i=1}^n\log(2\pi h_i) - \frac n2\log\sigma^2 - \frac{1}{2\sigma^2}\sum_{i=1}^n\frac{(Y_i - \mu^\ast h_i)^2}{h_i} .
$$

Each squared residual is divided by its own variance scale $h_i$: an observation over a long interval is noisier, so it counts less per unit of squared deviation. This is weighted least squares, which Chapter 6 calls generalized least squares.

> **Theorem 15.4 (MLEs with unequal increments; Problem Set 4, Problem 4)**
>
> (a) $\hat\mu^\ast = \dfrac{\sum_{i}Y_i}{\sum_i h_i} = \dfrac{\log[S(T)/S(0)]}{T}$, and $\hat\mu^\ast \sim N(\mu^\ast, \sigma^2/T)$, whatever the increments.
>
> (b) $\hat\sigma^2 = \dfrac1n\sum_{i=1}^n\dfrac{(Y_i - h_i\hat\mu^\ast)^2}{h_i}$, and $n\hat\sigma^2/\sigma^2 \sim \chi^2_{n-1}$, whatever the increments. In particular $E[\hat\sigma^2] = (n - 1)\sigma^2/n$ and $\operatorname{var}(\hat\sigma^2) = 2(n - 1)\sigma^4/n^2$.
>
> (c) Consequently, with $n + 1$ price points (including $S(0)$ and $S(T)$), the estimators of $\sigma^2$ depend on the spacing, but their variances are all equal, regardless of the spacing; the estimators of $\mu^\ast$ are all the same and have the same variance.

**Proof.** *Drift.* $\partial\ell/\partial\mu^\ast = \sigma^{-2}\sum(Y_i - \mu^\ast h_i)$ (the $h_i$ in numerator and denominator cancel), which vanishes when $\sum Y_i = \mu^\ast\sum h_i = \mu^\ast T$. The sum of all the log returns is the total log return, so the estimate is the same for every spacing. Its distribution: $\sum Y_i \sim N(\mu^\ast T, \sigma^2T)$, as before.

*Volatility, the estimate.* With $Q = \sum(Y_i - h_i\hat\mu^\ast)^2/h_i$, the same one-variable argument as in Theorem 15.1 gives $\hat\sigma^2 = Q/n$.

*Volatility, the distribution.* Rescale each observation by its own standard deviation scale: $X_i = Y_i/\sqrt{h_i}$. Then $X_i = \mu^\ast\sqrt{h_i} + \sigma\varepsilon_i$ with $\varepsilon_i$ independent $N(0, 1)$. In vector form, with $\mathbf w = (\sqrt{h_1}, \ldots, \sqrt{h_n})$,

$$
\mathbf X = \mu^\ast\mathbf w + \sigma\boldsymbol\varepsilon, \qquad \|\mathbf w\|^2 = \sum_i h_i = T .
$$

This is a regression through the origin on the single regressor $\mathbf w$. The least-squares coefficient is $\mathbf w\cdot\mathbf X/\|\mathbf w\|^2 = \sum_i Y_i/T = \hat\mu^\ast$, the same estimate, and the residual vector $\mathbf X - \hat\mu^\ast\mathbf w$ has squared length

$$
\|\mathbf X - \hat\mu^\ast\mathbf w\|^2 = \sum_i\Big(\frac{Y_i}{\sqrt{h_i}} - \hat\mu^\ast\sqrt{h_i}\Big)^2 = \sum_i\frac{(Y_i - h_i\hat\mu^\ast)^2}{h_i} = Q .
$$

The residual vector is the projection of $\mathbf X$ onto the $(n - 1)$-dimensional subspace perpendicular to $\mathbf w$; the term $\mu^\ast\mathbf w$ projects to zero, so the residual equals $\sigma$ times the projection of $\boldsymbol\varepsilon$. The squared length of the projection of a standard normal vector onto an $(n - 1)$-dimensional subspace is $\chi^2_{n-1}$ (Chapter 6, Theorem 6.4). Hence $Q/\sigma^2 = n\hat\sigma^2/\sigma^2 \sim \chi^2_{n-1}$, and the moments follow as in Theorem 15.2.

*Part (c)* restates (a) and (b): neither distribution involves the $h_i$, only $n$ and $T$. ∎

The moral is clean. Under GBM, *how many* observations you take determines the precision of the volatility estimate; *where* you put them does not (so long as you weight them correctly by $1/h_i$). And no sampling scheme at all helps the drift.

The weighting matters. If you ignored the unequal spacing and treated the data as if equally spaced, you would get a different estimator with a worse, spacing-dependent variance; Exercise 6 works out a version of this.

> **Worked example 15.4: three unequally spaced observations**
>
> Over $T = 1$ year a price is observed at times 0, 0.5, 0.8 and 1, so $h = (0.5, 0.3, 0.2)$, with log returns $Y = (0.06, -0.05, 0.09)$.
>
> *Drift.* $\hat\mu^\ast = (0.06 - 0.05 + 0.09)/1 = 0.10$.
>
> *Residuals.* $Y_i - h_i\hat\mu^\ast$: $0.06 - 0.05 = 0.01$, $-0.05 - 0.03 = -0.08$, $0.09 - 0.02 = 0.07$. They add to zero, as residuals of the total must.
>
> *Weighted squares.* $0.01^2/0.5 = 0.0002$, $0.08^2/0.3 = 0.021333$, $0.07^2/0.2 = 0.0245$; total $Q = 0.046033$.
>
> *Volatility.* $\hat\sigma^2 = 0.046033/3 = 0.015344$, so $\hat\sigma = 0.1239$. With only $n = 3$ the estimate is very imprecise: $\operatorname{sd}(\hat\sigma^2) = \sqrt{2\times2}\,\sigma^2/3 = 0.667\sigma^2$.

## 15.6 More information per day: open, high and low

### The question

Every financial data vendor reports four prices per day: the open, the high, the low and the close (OHLC, or a "daily bar"). The estimators so far use only the close. Dr. Kempthorne puts the question directly in the lecture: measuring volatility with the difference between today's close and yesterday's close "can be very useful, but it's missing out on other information", namely today's open, high and low. How much more precise can we be if we use them?

The answer, worked out by Parkinson (1980) and by Garman and Klass (1980), is: up to about eight times more precise. This matters for exactly the trade-off of Section 15.1. In the lecture's answer to a student's question, a more efficient estimator lets you be as precise with a shorter time series; instead of 20 days of close-to-close data you could use a week, and so track volatility that changes over time.

### Setting and notation

The lecture (slide 8) fixes the setting. Prices follow GBM with zero *log* drift ($\mu^\ast = 0$, that is $\mu = \sigma^2/2$ in the notation of Section 15.4; the lecture and the case study call this "zero drift", and Section 15.9 removes the assumption), each period is one day ($\Delta_j \equiv 1$, so $\sigma^2$ is now a *daily* variance), and $f \in (0, 1)$ is the fraction of the day *before* the market opens, the overnight period when no trades happen. Day 1 runs from the previous close at time $t_0$ to today's close at $t_1 = t_0 + 1$; the market opens at $t_0 + f$. On the log scale define

$$
\begin{aligned}
C_j &= \log S(t_j) && \text{(close)},\\
O_j &= \log S(t_{j-1} + f) && \text{(open)},\\
H_j &= \max_{t_{j-1} + f \,\le\, t \,\le\, t_j}\log S(t) && \text{(high while the market is open)},\\
L_j &= \min_{t_{j-1} + f \,\le\, t \,\le\, t_j}\log S(t) && \text{(low while the market is open)}.
\end{aligned}
$$

Garman and Klass also use the prices relative to the open,

$$
u_j = H_j - O_j \ge 0, \qquad d_j = L_j - O_j \le 0, \qquad c_j = C_j - O_j ,
$$

the normalized high, low and close. The figure shows one day's bar and these quantities.

<!-- visual:f15-2 -->

The overnight move $O_1 - C_0$ and the trading-day path from $O_1$ to $C_1$ (which contains $H_1$, $L_1$, $u_1$, $d_1$, $c_1$) are increments of Brownian motion over the disjoint intervals $[t_0, t_0 + f]$ and $[t_0 + f, t_1]$. They are therefore **independent**, and this independence is what all the constructions below exploit. The assumption that the same $\sigma$ governs the closed and the open market is a modelling choice the lecture flags: "if the model applies throughout the time periods of the market being open as well as the market being closed".

### Splitting the close-to-close return

Slides 9 to 13 build up the first improvement in three steps. Each uses one fact: if $X \sim N(0, v)$ then $X^2/v$ is a $\chi^2_1$ variable, with mean 1 and variance 2, so $X^2$ has mean $v$ and variance $2v^2$.

1. Close-to-close: $\hat\sigma_0^2 = (C_1 - C_0)^2$. Here $C_1 - C_0 \sim N(0, \sigma^2)$, so $E[\hat\sigma_0^2] = \sigma^2$ and $\operatorname{var}(\hat\sigma_0^2) = 2\sigma^4$.
2. Close-to-open: $\hat\sigma_1^2 = (O_1 - C_0)^2/f$. The overnight return is $N(0, f\sigma^2)$, so dividing its square by $f$ gives $E[\hat\sigma_1^2] = \sigma^2$ and $\operatorname{var}(\hat\sigma_1^2) = 2f^2\sigma^4/f^2 = 2\sigma^4$.
3. Open-to-close: $\hat\sigma_2^2 = (C_1 - O_1)^2/(1 - f)$, again with mean $\sigma^2$ and variance $2\sigma^4$.

All three are equally (im)precise. But $\hat\sigma_1^2$ and $\hat\sigma_2^2$ are independent, so their average

$$
\hat\sigma_\ast^2 = \tfrac12\hat\sigma_1^2 + \tfrac12\hat\sigma_2^2
$$

has $E[\hat\sigma_\ast^2] = \sigma^2$ and $\operatorname{var}(\hat\sigma_\ast^2) = \tfrac14(2\sigma^4) + \tfrac14(2\sigma^4) = \sigma^4$: half the variance of the close-to-close estimator, for free, just by also writing down the open.

Why does splitting help? Write $C_1 - C_0 = (O_1 - C_0) + (C_1 - O_1) = g + c$ with $g$ the overnight gap. Then $\hat\sigma_0^2 = g^2 + c^2 + 2gc$. The cross term $2gc$ has mean zero and contributes pure noise; $\hat\sigma_\ast^2$ uses only the squares, each correctly rescaled.

### Efficiency

To compare estimators the lecture uses the statistician's **efficiency**: for an unbiased estimator $\hat\sigma^2$ of $\sigma^2$,

$$
\operatorname{Eff}(\hat\sigma^2) = \frac{\operatorname{var}(\hat\sigma_0^2)}{\operatorname{var}(\hat\sigma^2)} = \frac{2\sigma^4}{\operatorname{var}(\hat\sigma^2)} .
$$

So $\operatorname{Eff}(\hat\sigma_\ast^2) = 2\sigma^4/\sigma^4 = 2$, as on slide 13. Efficiency has a concrete meaning. Averaging the close-to-close estimator over $k$ independent days divides its variance by $k$. An estimator with efficiency $e$ computed on one day therefore has the precision of $e$ days of close-to-close data; equivalently, a window of $n$ days of close-to-close data can be replaced by $n/e$ days of the efficient estimator.

Every improvement on the course's list is built from one lemma, which the lecture uses implicitly each time it combines two estimators.

> **Lemma 15.5 (efficiencies of independent estimators add)**
>
> Let $A$ and $B$ be independent unbiased estimators of $\sigma^2$ with efficiencies $e_A$ and $e_B$, that is, $\operatorname{var}(A) = 2\sigma^4/e_A$ and $\operatorname{var}(B) = 2\sigma^4/e_B$. For a weight $a \in [0, 1]$, the combination $aA + (1 - a)B$ is unbiased with
>
> $\operatorname{var}\big(aA + (1 - a)B\big) = 2\sigma^4\Big(\dfrac{a^2}{e_A} + \dfrac{(1 - a)^2}{e_B}\Big).$
>
> The variance is smallest at $a^\ast = \dfrac{e_A}{e_A + e_B}$, and the minimum efficiency achieved is $e_A + e_B$.

**Proof.** Unbiasedness: $E[aA + (1 - a)B] = a\sigma^2 + (1 - a)\sigma^2 = \sigma^2$. Independence makes the covariance vanish, so the variance of the combination is $a^2\operatorname{var}(A) + (1 - a)^2\operatorname{var}(B)$, which is the formula. Write $g(a) = a^2/e_A + (1 - a)^2/e_B$. Then $g'(a) = 2a/e_A - 2(1 - a)/e_B$, which is zero when $a\,e_B = (1 - a)e_A$, that is $a^\ast = e_A/(e_A + e_B)$; since $g''(a) = 2/e_A + 2/e_B > 0$, this is the minimum. At $a^\ast$, $1 - a^\ast = e_B/(e_A + e_B)$ and

$$
g(a^\ast) = \frac{e_A^2/e_A + e_B^2/e_B}{(e_A + e_B)^2} = \frac{e_A + e_B}{(e_A + e_B)^2} = \frac{1}{e_A + e_B},
$$

so the variance is $2\sigma^4/(e_A + e_B)$ and the efficiency is $e_A + e_B$. ∎

In words: when independent unbiased estimators are combined with inverse-variance weights, their *precisions* (reciprocal variances) add. With $e_A = e_B = 1$ the lemma gives $a^\ast = \tfrac12$ and efficiency 2, which is $\hat\sigma_\ast^2$. The rest of the course's ladder of efficiencies is the same lemma applied with better ingredients.

## 15.7 The extreme-value estimator of Parkinson

### The range carries information

The day's high and low are two more numbers, and they summarize the entire trading-day path rather than its endpoints. Parkinson's estimator (slide 14) uses only them. Take $f = 0$ (no overnight period, so the open equals the previous close) and let the **range** be $H_1 - L_1$, the spread between the highest and lowest log price of the day. Parkinson's estimator is

$$
\hat\sigma_3^2 = \frac{(H_1 - L_1)^2}{4\log 2} .
$$

The case study (Section 1.2) notes a practical virtue: the Parkinson component for a day is positive whenever the high and low differ, *even if the close-to-close return is zero*. A day on which the price wanders widely and returns to where it started is invisible to the close but not to the range.

### Where the constant $4\log 2$ comes from

Let $W$ be standard Brownian motion on $[0, 1]$ and write $M = \max_{0\le t\le1}W(t)$ and $m = \min_{0\le t\le1}W(t)$, so that the range of $\sigma W$ is $\sigma(M - m)$.

> **Theorem 15.6 (moments of the Brownian range)**
>
> For standard Brownian motion on $[0, 1]$, with range $D = M - m$:
>
> (a) $E[D] = 2\sqrt{2/\pi} \approx 1.5958$;
>
> (b) $E[D^2] = 4\log 2 \approx 2.7726$;
>
> (c) $E[D^4] = 9\zeta(3) \approx 10.8185$, where $\zeta(3) = \sum_{k\ge1}k^{-3} \approx 1.2021$.

**Proof of (a) and the structure of (b).** By the reflection principle, $M$ has the same distribution as $|W(1)|$ (Chapter 13, Theorem 13.3: $P[M > x] = 2P[W(1) > x]$, which is also $P[|W(1)| > x]$). So $E[M] = E|W(1)| = \sqrt{2/\pi}$ and $E[M^2] = E[W(1)^2] = 1$. Because $-W$ is again a standard Brownian motion, $-m$ has the same distribution as $M$. Hence $E[D] = E[M] + E[-m] = 2\sqrt{2/\pi}$, which is (a).

For (b), expand $E[D^2] = E[M^2] + E[m^2] - 2E[Mm] = 2 - 2E[Mm]$. The cross moment needs the *joint* distribution of the maximum and minimum, which is given by an infinite series of reflections (Feller, 1951, supplementary); it yields $E[Mm] = 1 - 2\log 2 \approx -0.3863$ and hence $E[D^2] = 2 - 2(1 - 2\log 2) = 4\log 2$. Part (c) comes from the same joint law and is the fourth-moment case of the formula in Parkinson's paper; we state it without proof. The verification script for this chapter checks (a) to (c) by simulation. ∎

Part (b) explains the constant: since $H_1 - L_1 = \sigma D$, $E[(H_1 - L_1)^2] = 4\log2\,\sigma^2$, so dividing by $4\log 2$ makes $\hat\sigma_3^2$ unbiased. The cross moment $E[Mm] = -0.3863$ is negative simply because $M \ge 0 \ge m$. The covariance is a different matter: $\operatorname{cov}(M, m) = E[Mm] - E[M]E[m] = (1 - 2\log 2) + 2/\pi = 0.2503$, which is positive. That is intuitive: a path that climbs high in a fixed time tends not to fall as low, so a large $M$ goes with a less negative $m$. This positive covariance is why $E[D^2] = 4\log 2 = 2.7726$ is smaller than the value $2 + 2(2/\pi) = 3.2732$ it would have if $M$ and $m$ were independent.

### How efficient is it?

From (b) and (c), the variance of the squared range is $E[D^4] - (E[D^2])^2 = 9\zeta(3) - 16(\log 2)^2 = 3.1313$, so

$$
\operatorname{var}(\hat\sigma_3^2) = \frac{9\zeta(3) - 16(\log 2)^2}{16(\log 2)^2}\,\sigma^4 = 0.4073\,\sigma^4,
\qquad
\operatorname{Eff}(\hat\sigma_3^2) = \frac{2}{0.4073} = 4.91 .
$$

The slide credits Parkinson with "ef$(\hat\sigma_3^2) \approx 5.2$", and the lecture repeats that the precision "can increase by a factor of 5". The direct calculation above gives 4.91, somewhat below the slide's figure; we keep the slide's 5.2 when following the course's chain of results in Section 15.8 (with which it is consistent) and give the exact 4.91 where it matters. Either way the message is the same: one day's high and low are worth about five days of closes.

> **Worked example 15.5: one day, many estimates**
>
> Yesterday's close was 100. Today the market opens at 100.4, trades as high as 101.6 and as low as 99.5, and closes at 101.0. On the log scale, relative to the open:
>
> $u = \log(101.6/100.4) = 0.011881$, $d = \log(99.5/100.4) = -0.009005$, $c = \log(101.0/100.4) = 0.005958$, and the overnight gap is $g = \log(100.4/100) = 0.003992$.
>
> *Close-to-close.* $\log(101/100)^2 = 0.009950^2 = 9.901\times10^{-5}$, a daily volatility of 0.995%, annualized $\sqrt{252\times9.901\times10^{-5}} = 15.80\%$.
>
> *Parkinson.* $(u - d)^2/(4\log2) = 0.020886^2/2.772589 = 1.5733\times10^{-4}$, daily 1.254%, annualized 19.91%.
>
> The two estimates of the *same day's* variance differ by a factor of 1.6. (Strictly, the range sees only the trading part of the day while the close-to-close return includes the overnight gap; Worked example 15.6 does the accounting.) That is not a contradiction: a single day's estimate is a very noisy number (the close-to-close version has a standard deviation of $\sqrt2$ times its mean). Section 15.8 adds the estimators that use the open and the close as well.

The range has its own limitations. Recorded highs and lows come from discrete trades, so the observed range is smaller than the range of a continuous path and the estimator is biased downward, more so for thinly traded assets; bid-ask bounce pushes the other way. *Beyond the course:* these microstructure effects are the main reason practitioners do not simply use the estimator with the highest theoretical efficiency.

Problem Set 5 (Problem 3) asks you to read Parkinson's paper, explain the two variance measures it compares (one built from the change in log price over an interval, the other from the range), and explain why the improvement could matter in studies of the time and price dependence of the variance. We do not reproduce the paper's own notation here; Exercise 12 takes up the last question.

## 15.8 Garman and Klass: combining the pieces

Garman and Klass (1980), whose co-author Mark Garman taught Dr. Kempthorne finance at Berkeley (an anecdote he tells in the lecture), asked what the best possible use of $O$, $H$, $L$ and $C$ is. Slides 14 and 15 summarize three of their estimators.

### Step 1: add the overnight return to the range

For $0 < f < 1$ the overnight return and the trading-day range are independent. Rescale the range to the length $1 - f$ of the trading day, $\hat\sigma_3^2 = (H_1 - L_1)^2/[4\log2\,(1 - f)]$, and combine it with the close-to-open estimator $\hat\sigma_1^2$:

$$
\hat\sigma_4^2 = a\,\hat\sigma_1^2 + (1 - a)\,\hat\sigma_3^2 .
$$

The slide reports that this has minimum variance when $a \approx 0.17$, independently of $f$, with efficiency about 6.2. Lemma 15.5 reproduces both numbers approximately (the slide's 6.2 is consistent with its own 5.2 for Parkinson, its 0.17 with the exact 4.91). With $e_A = 1$ (close-to-open) and $e_B = 5.2$ (Parkinson), the best efficiency is $1 + 5.2 = 6.2$, at $a^\ast = 1/6.2 = 0.161$. With the exact $e_B = 4.91$ the optimum is $a^\ast = 1/5.91 = 0.169$ and the efficiency 5.91. Neither number involves $f$, because both ingredients were rescaled to be unbiased for $\sigma^2$ whatever $f$ is.

The interactive below lets you see the lemma at work: choose the two efficiencies and the weight, and watch the variance of the combination.

<!-- visual:i15-2 -->

Drag the weight away from the optimum and the efficiency falls off, slowly near the optimum (the variance is a parabola in $a$) and fast near the ends. Note that equal weights are far from optimal when the ingredients differ in quality: with $e_A = 1$ and $e_B = 5.2$, $a = 0.5$ gives efficiency only $1/(0.25 + 0.25/5.2) = 3.35$. The rule "weight by precision" matters.

### Step 2: the best analytic scale-invariant estimator

Garman and Klass then searched, for $f = 0$, over all estimators built from $(u, d, c)$ that are

- *scale-invariant*: multiplying every log-price move by $\lambda$ (which is what changing $\sigma$ does) multiplies the estimate by $\lambda^2$, so the estimate is measured in the units of a variance; and
- *analytic* in the sense of the slide: a quadratic form in $u$, $d$ and $c$.

Minimizing the variance of such quadratic forms subject to unbiasedness, an exercise in algebra that the lecture calls "dealing with some quadratic forms and solving for properties, minimizing these quadratic forms", gives the **best analytic scale-invariant estimator**

$$
\hat\sigma_{\ast\ast}^2 = 0.511\,(u_1 - d_1)^2 - 0.019\,\{c_1(u_1 + d_1) - 2u_1d_1\} - 0.383\,c_1^2 ,
$$

with efficiency about 7.4. Its unbiasedness can be checked from four moments of Brownian motion on $[0, 1]$: $E[(u - d)^2] = 4\log 2$ (Theorem 15.6), $E[c^2] = 1$, $E[ud] = E[Mm] = 1 - 2\log2$, and $E[c(u + d)] = 1$. The last needs $E[W(1)M] = \tfrac12$, which Exercise 10 derives from the joint density of the maximum and the endpoint (Chapter 13, Exercise 5), and $E[W(1)m] = \tfrac12$ by the symmetry $W \to -W$. Then

$$
E[\hat\sigma_{\ast\ast}^2] = 0.511(4\log 2) - 0.019\{1 - 2(1 - 2\log 2)\} - 0.383 = 1.41679 - 0.03368 - 0.383 = 1.0001 ,
$$

equal to 1 (that is, to $\sigma^2$ in units where $\sigma = 1$) up to the rounding of the three published coefficients.

The case study uses the simpler and very widely used **practical Garman–Klass** form, which drops the small cross term and rounds the coefficients:

$$
\hat\sigma_{GK}^2 = \tfrac12(u - d)^2 - (2\log 2 - 1)\,c^2 ,
$$

that is, $\tfrac12[\ln(H/L)]^2 - (2\ln2 - 1)[\ln(C/O)]^2$ in terms of prices. It is *exactly* unbiased: $\tfrac12(4\log2) - (2\log2 - 1)(1) = 1$. The subtraction of a multiple of $c^2$ is the key idea: the range and the close are positively correlated, and subtracting the close's square removes part of the range's noise. The case study describes this estimator as assuming zero drift and no opening jumps and as being "7.4 times more efficient than the close-to-close estimator".

### Step 3: allow an opening gap

Finally, for $0 < f < 1$, slide 15 combines the overnight return with the best trading-day estimator, each rescaled:

$$
\hat\sigma_{GK}^2 = a\,\frac{(O_1 - C_0)^2}{f} + (1 - a)\,\frac{\hat\sigma_{\ast\ast}^2}{1 - f},
$$

where $\hat\sigma_{\ast\ast}^2$ is computed from the trading-day moves $(u, d, c)$. The slide gives the optimum $a = 0.12$ with efficiency about 8.4. Lemma 15.5 again: $1 + 7.4 = 8.4$, at $a^\ast = 1/8.4 = 0.119$.

> **Worked example 15.6: the day of Worked example 15.5, continued**
>
> With $u = 0.011881$, $d = -0.009005$, $c = 0.005958$ and $g = 0.003992$:
>
> *Practical Garman–Klass.* $\tfrac12(0.020886)^2 - 0.386294\times0.005958^2 = 2.1811\times10^{-4} - 1.371\times10^{-5} = 2.0440\times10^{-4}$, daily 1.430%, annualized 22.70%.
>
> *Best analytic.* $0.511(0.020886)^2 - 0.019\{0.005958(0.002877) - 2(0.011881)(-0.009005)\} - 0.383(0.005958)^2 = 2.0492\times10^{-4}$, annualized 22.72%. The two Garman–Klass versions agree to within 0.3%, as they usually do.
>
> *Adding the gap.* The case study's "GK.YZ" variant (Section 15.9) simply adds the squared overnight return: $g^2 + \hat\sigma_{GK}^2 = 1.594\times10^{-5} + 2.0440\times10^{-4} = 2.2033\times10^{-4}$, annualized 23.56%.
>
> Why add rather than average? The trading-day estimators above estimate the variance *of the trading day*, $(1 - f)\sigma^2$, when applied to unscaled moves, and $g^2$ estimates the overnight variance $f\sigma^2$. Their sum estimates the full close-to-close variance $\sigma^2$ without anyone having to know $f$. That is how the case study's formulas avoid the unobservable $f$.

## 15.9 Drift, opening jumps, and the estimators of Rogers–Satchell and Yang–Zhang

### Why drift matters

Every estimator so far assumed zero drift of the log price ($\mu^\ast = 0$). Over a single day that is nearly true, but not exactly, and the range estimators are sensitive to it: a trending path has a large range even if its volatility is small, because the trend alone carries it from low to high. Dr. Kempthorne notes in the lecture that "these simplifying assumptions like the mean is 0" complicate things in practice, and that the estimator recommended these days is one that removes the assumption.

### Rogers and Satchell

Rogers and Satchell (1991) found an estimator that is unbiased *whatever the drift*, provided there is no opening jump:

$$
\hat\sigma_{RS}^2 = u(u - c) + d(d - c) = \ln\frac{H}{C}\,\ln\frac{H}{O} + \ln\frac{L}{C}\,\ln\frac{L}{O} .
$$

(The two forms agree because $\ln(H/C) = u - c$, $\ln(H/O) = u$, and similarly for the low.) Each product is non-negative, since $u \ge 0$ and $u \ge c$, while $d \le 0$ and $d \le c$. For zero drift, unbiasedness follows from the moments used above: $E[u^2] = E[M^2] = 1$ and $E[uc] = E[MW(1)] = \tfrac12$, so $E[u(u - c)] = \tfrac12$, and by symmetry $E[d(d - c)] = \tfrac12$; the total is 1. The theorem of Rogers and Satchell is that this stays exactly true when $W$ is replaced by a Brownian motion with any constant drift; we state it without proof, and the verification script checks it by simulation with a large drift. The case study's annualized version averages $\hat\sigma_{RS}^2$ over the $n$ days of the window and multiplies by $N$.

### Opening jumps: the Garman–Klass–Yang–Zhang variant

Yang and Zhang extended Garman–Klass to allow opening jumps by adding the squared overnight return, as in Worked example 15.6:

$$
\sigma_{GK.YZ} = \sqrt{\frac Nn\sum_{i=1}^n\Big[\Big(\ln\frac{O_i}{C_{i-1}}\Big)^2 + \frac12\Big(\ln\frac{H_i}{L_i}\Big)^2 - (2\ln2 - 1)\Big(\ln\frac{C_i}{O_i}\Big)^2\Big]} .
$$

The case study calls it the preferred open-high-low-close estimator for zero drift, with efficiency 8 times the close-to-close estimator, and warns that when the drift is not small relative to the volatility it tends to *overestimate* the volatility, for the reason just explained.

### Yang and Zhang

The Yang–Zhang estimator has, in the case study's words, minimum estimation error and is independent of both drift and opening gaps. It is a weighted combination of three pieces computed over a window of $n$ days:

$$
\sigma_{YZ}^2 = \sigma_o^2 + k\,\sigma_c^2 + (1 - k)\,\sigma_{RS}^2 ,
\qquad
k = \frac{\alpha - 1}{\alpha + \frac{n + 1}{n - 1}} ,
$$

where

- $\sigma_o^2 = N\times$ (sample variance of the overnight returns $\ln(O_i/C_{i-1})$ over the window);
- $\sigma_c^2 = N\times$ (sample variance of the open-to-close returns $\ln(C_i/O_i)$ over the window);
- $\sigma_{RS}^2$ is the annualized Rogers–Satchell estimator over the window;
- $\alpha$ is a tuning constant, 1.34 by default in the R function `volatility()` of the TTR package that the case study uses.

Each piece is drift-proof: sample variances subtract the sample mean, which removes a constant drift from the overnight and open-to-close returns, and Rogers–Satchell is drift-free by its theorem. The overnight variance is added in full, as in the GK.YZ variant, so opening jumps are accounted for. The weight $k$ on the open-to-close variance against Rogers–Satchell was chosen by Yang and Zhang to minimize the variance of the total. For the case study's window $n = 21$,

$$
k = \frac{0.34}{1.34 + 22/20} = \frac{0.34}{2.44} = 0.1393 ,
$$

so the trading-day part is about 86% Rogers–Satchell. As $n \to \infty$, $k \to 0.34/2.34 = 0.1453$.

### The efficiency ladder

The figure collects the efficiencies of this section and the last two.

<!-- visual:f15-3 -->

Read the bars as "days of close-to-close data that one day of this estimator is worth", and the second scale as its consequence: the number of days of data needed to match the precision of a 21-day close-to-close window, $21/\operatorname{Eff}$. With the composite Garman–Klass estimator, two and a half days do the work of a month.

> **Warning: efficiency is a model property**
>
> All efficiencies quoted here are computed *under the model*: continuous trading, constant volatility within the day, Brownian paths. Real intraday volatility is higher near the open and close, real highs and lows are taken from discrete trades, and real prices jump. The ranking of estimators on real data can differ from the theoretical ladder, and the case study's comparison in the next section shows that the estimators can disagree substantially on the same days.

## 15.10 Case study: the historical volatility of the S&P 500

The case study that accompanies the lecture ("Case Study: Estimating Historical Volatility of the S&P 500", Lecture 17_2, an R Markdown document) applies every estimator above to one dataset. It is worth reading as a template for an empirical volatility study.

### Data and settings

The data are daily bars for the S&P 500 index (ticker `^GSPC`), downloaded from Yahoo Finance with the function `tq_get()` of the R package tidyquant: 2729 trading days from 2 January 2014 to 4 November 2024, each with the date, open, high, low, close, volume and adjusted close. The index stood near 1832 at the start and near 5713 at the end. Every estimator is computed on a rolling window of $n = 21$ days and annualized with $N = 252$; the case study names the `volatility()` function of the R package TTR (loaded with tidyquant) in its Yang–Zhang section. Six series result, which the case study labels Close, Parkinson, GK (Garman–Klass), RS (Rogers–Satchell), GK.YZ and YZ (Yang–Zhang), each formula being the one given in Sections 15.2 and 15.7 to 15.9.

### What the plots show

Dr. Kempthorne walks through the plots in the lecture. The close-to-close volatility is generally well below 25%, often around 12% to 15% in calm periods, but it has spikes: a huge one during COVID in 2020, and some elevated volatility more recently, which already shows that volatility is not constant. The Parkinson series is "very, very similar" in shape. A panel of all six series shows peaks at the same times; the more interesting question is how the series move together. Plotting only 2023 to 2024 makes the differences visible: the six measures can differ significantly on the same day, which is the lecture's point that "a choice of volatility measure matters".

Section 4 of the case study plots each day's pair (Close, YZ), first for 2023 to 2024 and then for the whole period. Its notes record three findings:

- the YZ volatility is generally smaller than the Close volatility;
- there are cases when the YZ volatility is much higher than the Close volatility;
- theoretically, the variance of the Close volatility is much higher than the variance of the YZ volatility.

The second finding is easy to understand with Worked example 15.5: a day on which the price swings widely but closes near the previous close raises the range-based estimators and leaves the close-to-close estimator untouched. The first finding is an empirical regularity of this dataset, not a theorem. *Beyond the course*, two mechanisms that can contribute are the downward bias of a discretely sampled range (Section 15.7) and the fact that the close-to-close return also captures overnight news that the S&P 500's opening print may not fully reflect.

### What makes a good volatility estimator?

The lecture poses this as an open question to the class, and offers one answer. With a rolling close-to-close window, a single large return, positive or negative, stays in the window for 21 days and then drops out abruptly (the "ghost" you saw in the interactive of Section 15.3). Spikes in volatility often accompany great uncertainty that is soon resolved, after which volatility falls quickly. An estimator whose values drop faster after a spike could therefore be better, especially for predicting future realized volatility. Efficiency is exactly what allows that: a more efficient estimator reaches a given precision with a shorter window, and a shorter window forgets faster.

### The ARKK companion study

Problem Set 5 (Problem 4) supplies a second version of the case study for ARKK (an actively managed exchange-traded fund, described in the lecture as Cathie Wood's ETF) and asks students to comment on the results of each and to compare the findings for ARKK with those for the S&P 500; an optional Problem 5 repeats the study for a stock of the student's choice. The ARKK output is not among the course materials this chapter draws on, so we do not report its numbers. Exercise 17 asks what differences you should expect, and why, before running it.

## 15.11 Forecasting volatility with ARIMA models

The estimators of the previous sections turn prices into a daily series of volatilities. Sections 2 and 3 of the case study treat that series itself as data to be forecast, using the methods of Hyndman and Athanasopoulos, *Forecasting: Principles and Practice* (2nd edition), and its R package fpp2, which Problem Set 5 names as the reference. The analysis uses the 2023 to 2024 part of the Close and YZ series. Chapter 10 developed the ARIMA machinery used here; we use its notation, with $L$ the lag operator, $LX_t = X_{t-1}$, and $\Delta = 1 - L$ the difference operator. (The lecture writes $B$, for "backshift", instead of $L$.)

### The naive model

The simplest forecast of tomorrow's volatility is today's: $\hat y_t = y_{t-1}$. Dr. Kempthorne introduces this **naive model** first. Its errors are $y_t - \hat y_t = y_t - y_{t-1} = \Delta y_t$, so the model says $y_t = y_{t-1} + \varepsilon_t$ with white-noise errors: a random walk. He notes that a random walk is what efficient markets would suggest, since the best estimate of what will happen is where things are now. Volatility, however, is not a traded price, and there is no reason for it to be a martingale.

If the naive model were adequate, its residuals $\Delta y_t$ would be white noise. The case study checks this with the Ljung–Box test of Chapter 10 (Section 10.4) on the first 10 residual autocorrelations, reported as $Q^\ast$:

| Series | Model | $Q^\ast$ | df | p-value |
|---|---|---|---|---|
| Close | naive | 31.178 | 10 | 0.00055 |
| YZ | naive | 88.116 | 10 | $1.3\times10^{-14}$ |

Both are rejected decisively: the daily changes in volatility are autocorrelated, so past changes help to predict future ones. For YZ the first-order autocorrelation of the residuals is 0.297 (reported as ACF1 in the accuracy table). The lecture also notes that the residual histograms are unimodal but "certainly aren't well described by a normal distribution", which matters for the prediction intervals the software draws, since those assume normal errors.

### Accuracy measures

For each model the case study prints the training-set accuracy table of the forecast package. With one-step errors $e_t = y_t - \hat y_t$ over the $T$ fitted points:

$$
\begin{aligned}
\text{ME} &= \frac1T\sum e_t, &\text{RMSE} &= \sqrt{\frac1T\sum e_t^2}, &\text{MAE} &= \frac1T\sum|e_t|,\\
\text{MPE} &= \frac{100}{T}\sum\frac{e_t}{y_t}, &\text{MAPE} &= \frac{100}{T}\sum\Big|\frac{e_t}{y_t}\Big|, &\text{MASE} &= \frac{\text{MAE}}{\text{MAE of a naive benchmark}} .
\end{aligned}
$$

MAPE, which Dr. Kempthorne says he finds "pretty useful" for judging models, is scale-free: a MAPE of 3.67 means the one-day-ahead forecast misses by 3.67% of the volatility level on average. It is meaningless when $y_t$ can be near zero, as we shall see. MASE compares the model's MAE with that of a naive benchmark on the same data; MASE below 1 means the model beats the benchmark. For a series declared seasonal with period $s$, fpp2 uses the *seasonal* naive forecast $\hat y_t = y_{t-s}$ as the benchmark, so MASE values from seasonal and non-seasonal fits are not comparable.

### Non-seasonal ARIMA fits

The function `auto.arima()` searches over ARIMA orders and picks the one minimizing the corrected Akaike criterion AICc; Dr. Kempthorne explains in the lecture that the correction removes a systematic bias of AIC in shorter series. Its choices:

- Close: ARIMA(3,1,0), $\Delta y_t = \phi_1\Delta y_{t-1} + \phi_2\Delta y_{t-2} + \phi_3\Delta y_{t-3} + \varepsilon_t$, with $\hat\phi = (0.0004, 0.063, 0.1260)$, standard errors $(0.0462, 0.046, 0.0472)$, $\hat\sigma^2_\varepsilon = 4.541\times10^{-5}$, log-likelihood 1655.86.
- YZ: ARIMA(1,1,1), $(1 - \phi_1L)\Delta y_t = (1 + \theta_1L)\varepsilon_t$, with $\hat\phi_1 = 0.6963$ (s.e. 0.0928), $\hat\theta_1 = -0.4457$ (s.e. 0.1164), $\hat\sigma^2_\varepsilon = 2.625\times10^{-5}$, log-likelihood 1781.95.

The lecture's rule for reading such output: compare each estimate with its standard error, and when the ratio exceeds 2 "we have some confidence that that's an important factor in the model".

> **Worked example 15.7: reading the ARIMA output**
>
> *t-ratios.* Close: $0.0004/0.0462 = 0.009$, $0.063/0.046 = 1.37$, $0.1260/0.0472 = 2.67$. Only the third lag is clearly significant; the lecture describes these ratios as "almost 3" and "1 and 1/2". YZ: $0.6963/0.0928 = 7.50$ and $-0.4457/0.1164 = -3.83$, both highly significant.
>
> *Ljung–Box degrees of freedom.* The test on 10 residual autocorrelations loses one degree of freedom per estimated ARMA coefficient: Close $10 - 3 = 7$, YZ $10 - 2 = 8$. The case study reports $Q^\ast = 16.212$ on 7 df (p-value 0.023) for Close and $Q^\ast = 9.4541$ on 8 df (p-value 0.305) for YZ. The YZ model's residuals pass; the Close model's do not, at the 5% level.
>
> *Information criteria.* With $k$ estimated parameters (including the error variance), $\text{AIC} = -2\log L + 2k$. Close: $k = 4$, $-2(1655.86) + 8 = -3303.72$ (printed $-3303.73$; the log-likelihood is rounded). YZ: $k = 3$, $-2(1781.95) + 6 = -3557.90$ (printed $-3557.91$).
>
> *The sample size, recovered.* $\text{BIC} = -2\log L + k\log T$. For Close, $-3287.19 = -3311.72 + 4\log T$ gives $\log T = 6.1325$, $T \approx 461$; for YZ, $-3545.5 = -3563.9 + 3\log T$ gives $T \approx 461$ as well. So the fits use about 461 differenced daily observations, consistent with the roughly 463 trading days from January 2023 to 4 November 2024 (our count; the rolling volatilities for the first days can use earlier prices). Then $\text{AICc} = \text{AIC} + 2k(k + 1)/(T - k - 1) = -3303.73 + 40/456 = -3303.64$ for Close, as printed.
>
> *Accuracy.* Close: RMSE 0.006710 versus 0.006784 for naive, MAPE 3.742 versus 3.666, MASE 1.018. The ARIMA model is no better than the naive forecast for close-to-close volatility. YZ: RMSE 0.005107 versus 0.005417, MAPE 2.228 versus 2.312, MASE 0.954, a modest improvement.

Two conclusions. First, the YZ series is more predictable than the Close series: its naive errors are smaller to start with (MAPE 2.31 against 3.67) and an ARIMA model improves on them. Second, both are *training-set* measures, computed on the data used to fit the models. Slide 5 insists on out-of-sample evaluation; the in-sample numbers flatter every model with more parameters.

### Why the residuals spike at lag 21

The lecture points to a large spike at lag 21 in the residual autocorrelations of the YZ ARIMA(1,1,1) model, and the case study notes high residual autocorrelations at lag 21 for the naive model of close-to-close volatility. Dr. Kempthorne asks the class why, and answers: the statistics are rolling with window 21, so this corresponds to observations entering and exiting the window. We can make that answer exact for the simplest rolling statistic.

> **Proposition 15.7 (autocorrelations of a rolling mean and its differences)**
>
> Let $x_t$ be i.i.d. with variance $\tau^2 > 0$ (think $x_t = R_t^2$, a daily squared return), and let $v_t = \frac1n\sum_{j=0}^{n-1}x_{t-j}$ be its rolling mean over a window of $n$ days. Then
>
> (a) $\operatorname{corr}(v_t, v_{t-k}) = 1 - k/n$ for $0 \le k \le n$, and 0 for $k \ge n$;
>
> (b) $\Delta v_t = v_t - v_{t-1} = (x_t - x_{t-n})/n$, and its autocorrelations are $-\tfrac12$ at lag $n$ and 0 at every other lag $k \ge 1$.

**Proof.** (a) $v_t$ and $v_{t-k}$ share the $n - k$ terms $x_{t-k}, \ldots, x_{t-n+1}$ when $k < n$ and none when $k \ge n$. Since distinct $x$'s are uncorrelated, $\operatorname{cov}(v_t, v_{t-k}) = (n - k)\tau^2/n^2$, while $\operatorname{var}(v_t) = n\tau^2/n^2 = \tau^2/n$. The ratio is $(n - k)/n$.

(b) Consecutive windows differ by one entering term and one leaving term: $v_t - v_{t-1} = (x_t - x_{t-n})/n$. Its variance is $2\tau^2/n^2$. For $k \ge 1$, $\operatorname{cov}(\Delta v_t, \Delta v_{t-k}) = \frac{1}{n^2}\operatorname{cov}(x_t - x_{t-n},\ x_{t-k} - x_{t-k-n})$. The only way two of these four terms can coincide is $t - n = t - k$, that is $k = n$, which contributes $-\tau^2/n^2$ (from $-x_{t-n}$ times $x_{t-k}$). So the autocovariance is $-\tau^2/n^2$ at lag $n$ and 0 otherwise, and the autocorrelation at lag $n$ is $(-\tau^2/n^2)/(2\tau^2/n^2) = -\tfrac12$. ∎

The proposition explains both features of the case study's diagnostics. Part (a): the volatility series itself is very highly autocorrelated at short lags ($20/21 = 0.952$ at lag 1 for $n = 21$) purely because neighbouring windows overlap, which is why its ACF looks like a random walk's and why the naive model is a sensible first try. Part (b): the first differences, which are the naive model's residuals, have a built-in negative autocorrelation of exactly $-\tfrac12$ at lag 21 and nothing else, even when the underlying returns have no dependence at all.

<!-- visual:f15-4 -->

The real series differ from the idealization in three ways: the case study models volatilities (square roots of annualized variances) rather than variances, it uses sample variances with the window mean subtracted, and real squared returns are not independent (volatility clusters, Section 15.12). So the real spike is not exactly $-\tfrac12$, and the short-lag autocorrelations are not exactly zero; that is the genuine dynamics the ARIMA terms capture. But the location of the spike is mechanical. A good model of a rolling volatility must therefore contain a lag-21 component, and the natural tool is a seasonal model with period 21. Part (b) even predicts its form: $\Delta v_t = \frac1n(1 - L^n)x_t$ is a seasonal moving average with coefficient exactly $-1$ on $L^{21}$.

### Seasonal ARIMA

A **seasonal ARIMA** model, written ARIMA$(p, d, q)(P, D, Q)_s$, multiplies the ordinary ARIMA polynomials by polynomials in $L^s$:

$$
\Phi(L^s)\,\phi(L)\,(1 - L)^d(1 - L^s)^D\,y_t = \Theta(L^s)\,\theta(L)\,\varepsilon_t ,
$$

with $\phi(z) = 1 - \phi_1z - \cdots - \phi_pz^p$, $\theta(z) = 1 + \theta_1z + \cdots + \theta_qz^q$, $\Phi(z) = 1 - \Phi_1z - \cdots - \Phi_Pz^P$ and $\Theta(z) = 1 + \Theta_1z + \cdots + \Theta_Qz^Q$. The software reports $\Phi_i$ as `sar`$i$ and $\Theta_i$ as `sma`$i$. In the case study $s = 21$, "just to correspond to the window size", in the lecture's words; with monthly economic data the seasonal period would be 12 and seasonal differences would be year-over-year changes.

Dr. Kempthorne adds an anecdote about differencing: because operators in $L$ multiply like polynomials, and polynomials commute, a first difference followed by a seasonal difference is the same as the reverse order, and

$$
(1 - L)(1 - L^{21}) = 1 - L - L^{21} + L^{22}, \qquad\text{so}\qquad (1 - L)(1 - L^{21})y_t = y_t - y_{t-1} - y_{t-21} + y_{t-22} .
$$

The two seasonal fits in the case study:

- Close (fitted to the differenced series): ARIMA$(3,0,3)(2,0,0)_{21}$ with zero mean, that is ARIMA$(3,1,3)(2,0,0)_{21}$ for the volatility itself. Coefficients $\hat\phi = (-0.4714, 0.2845, 0.7491)$, $\hat\theta = (0.5223, -0.2178, -0.6031)$, $\hat\Phi = (0.0611, 0.0747)$; log-likelihood 1663.04; AIC $-3308.08$, AICc $-3307.68$, BIC $-3270.86$. Ljung–Box on 42 lags: $Q^\ast = 89.128$ on $42 - 8 = 34$ df, p-value $7.8\times10^{-7}$. Training MAPE 561.18.
- YZ: ARIMA$(2,1,3)(2,0,1)_{21}$. Coefficients $\hat\phi = (0.0965, 0.7292)$, $\hat\theta = (0.1418, -0.6108, -0.0828)$, $\hat\Phi = (-0.0788, -0.0687)$, $\hat\Theta_1 = -0.7806$ (s.e. 0.0594); $\hat\sigma^2_\varepsilon = 1.555\times10^{-5}$; log-likelihood 1893.95; AIC $-3769.9$. Ljung–Box: $Q^\ast = 31.8$ on 34 df, p-value 0.576. Training RMSE 0.003904, MAPE 1.917, MASE 0.084.

For YZ the seasonal model is a clear success. The residuals now pass the white-noise test, the lecture remarks that their distribution looks much more Gaussian than before (though a spike just beyond the window width persists), and the one-step RMSE falls from 0.005417 (naive) and 0.005107 (ARIMA) to 0.003904. The seasonal MA coefficient $\hat\Theta_1 = -0.78$, at 13 standard errors from zero, is the estimated version of the $-1$ that Proposition 15.7 predicts; the lecture singles it out as the important last term to enter the model. *Interpretation (author's):* the estimate stops short of $-1$ because the real series is not the idealized rolling mean, and because a coefficient of exactly $-1$ sits on the boundary of invertibility, where the likelihood is flat and estimates are hard to pin down (fitting software restricts or reflects moving-average roots to the invertible region). The lecture also notes that the forecast from this model, after a low period, predicts a return toward a more typical level of volatility, with prediction intervals that widen with the horizon.

For Close the seasonal model helps less. Its Ljung–Box test still rejects, and its MAPE of 561 is not a sign of disaster but of a misused measure: the model was fitted to the *differences* of the volatility, which hover around zero, and dividing errors by near-zero values makes percentage errors explode. Its MASE (0.659) is computed against a seasonal naive benchmark, so it cannot be compared with the MASE of 1 for the naive model either. A fair comparison is by likelihood on the same data, which Exercise 15 carries out: both ARIMA(3,1,0) and the seasonal model are fitted to the same differenced series, AIC prefers the seasonal model and BIC prefers ARIMA(3,1,0).

The case study's closing note states that the MAPE of the seasonal ARIMA model of the YZ volatility is 1.746 against 3.58 for the naive model of the Close volatility, that the seasonal model's coefficients are all highly significant, and that besides being theoretically more efficient, the YZ volatility is more predictable than the Close volatility. The printed accuracy tables give 1.917 and 3.666 rather than 1.746 and 3.58; the conclusion is the same either way. The claim about significance deserves a closer look, which Exercise 14 asks for: several of the non-seasonal coefficients have estimates smaller than their standard errors, so "all highly significant" holds for the seasonal MA term the lecture highlights but not for every coefficient.

## 15.12 When volatility itself is random: ARCH and GARCH

### Stylized facts

The ARIMA analysis models the *output* of an estimator. The last part of the lecture turns to models in which the returns' conditional variance changes from day to day as part of the probability model. Slide 33 lists the stylized features such models should reproduce, following Engle, Bollerslev and Nelson (1994):

- **volatility clustering**: large squared returns tend to follow large ones, and small follow small;
- **heavy tails**: return distributions have higher kurtosis than the normal;
- **mean reversion**: volatility drifts back toward a long-run level.

The heavy tails are visible in the lecture's histogram of 1000 daily S&P 500 log returns (10 October 2014 to 2 October 2018): a Laplace density, $f(x) = \frac{1}{2b}e^{-|x - \mu|/b}$ with variance $2b^2$, fits the peak and the tails far better than a normal density, and the normal QQ plot bends away from a straight line while the Laplace QQ plot stays close to one. The lecture connects the Laplace law to Brownian motion: if a Brownian motion is observed at times separated by exponentially distributed waiting times, its increments are Laplace. Two further models on the slide list, the Poisson jump diffusion $dS/S = \mu\,dt + \sigma\,dW + \gamma\sigma Z\,d\Pi$ (Brownian motion plus jumps arriving as a Poisson process $\Pi$ with normally distributed sizes) and its maximum-likelihood fitting by the EM algorithm, are the subject of Chapter 17. Dr. Kempthorne recalls that in his own fitting of the jump model (with Pickard and Zakaria) the estimated jump rate was high, every couple of days, so that the jumps were capturing heavy tails rather than rare events.

### ARCH

Engle (1982) models the log returns $y_t = \log(S_t/S_{t-1})$ as

$$
y_t = \mu_t + \epsilon_t, \qquad \epsilon_t = Z_t\,\sigma_t, \qquad \sigma_t^2 = \alpha_0 + \alpha_1\epsilon_{t-1}^2 + \cdots + \alpha_p\epsilon_{t-p}^2 ,
$$

where $\mu_t$ is the mean return given $\mathcal F_{t-1}$ (the information available through time $t - 1$), the $Z_t$ are i.i.d. with mean 0 and variance 1, and $\alpha_0 > 0$, $\alpha_j \ge 0$ for $j \ge 1$ (so that $\sigma_t^2 > 0$). Since $\sigma_t$ is known at time $t - 1$, $\sigma_t^2 = \operatorname{var}(y_t \mid \mathcal F_{t-1})$: the *conditional* variance changes over time, which is the "conditional heteroscedasticity" in the name *autoregressive conditionally heteroscedastic*. A large shock yesterday raises today's variance; that is volatility clustering built into the model.

Slide 25 shows that ARCH is an autoregression in disguise. Define $u_t = \epsilon_t^2 - \sigma_t^2$. Given $\mathcal F_{t-1}$, $E[\epsilon_t^2 \mid \mathcal F_{t-1}] = \sigma_t^2E[Z_t^2] = \sigma_t^2$, so $E[u_t \mid \mathcal F_{t-1}] = 0$. Adding $u_t$ to both sides of the variance equation,

$$
\epsilon_t^2 = \alpha_0 + \alpha_1\epsilon_{t-1}^2 + \cdots + \alpha_p\epsilon_{t-p}^2 + u_t ,
$$

an AR(p) model for the squared shocks with uncorrelated (though not independent) errors. For normal $Z_t$, $\operatorname{var}(u_t \mid \mathcal F_{t-1}) = \sigma_t^4\operatorname{var}(Z_t^2) = 2\sigma_t^4$.

This suggests a test of whether there is any ARCH effect at all, the **Lagrange multiplier test** of $H_0: \alpha_1 = \cdots = \alpha_p = 0$: compute residuals $\hat\epsilon_t = y_t - \hat\mu_t$, regress $\hat\epsilon_t^2$ on $\hat\epsilon_{t-1}^2, \ldots, \hat\epsilon_{t-p}^2$ (an AR(p) fit), and compare $nR^2$ with the $\chi^2_p$ distribution, which is its approximate distribution under $H_0$. The slide adds that these regression estimates are not the maximum-likelihood estimates under normality; they are quasi-maximum-likelihood estimates. For the S&P 500 the lecture shows the autocorrelations of $\hat\epsilon_t^2$: the first almost 10 are significantly different from zero, strong evidence of time dependence in the squared returns even though the returns themselves are nearly uncorrelated.

The ARCH model is fitted by maximum likelihood. With $y_t = c + \epsilon_t$ and normal $Z_t$, the density of $y_t$ given the past is normal with mean $c$ and variance $\sigma_t^2$, and the likelihood is the product of these conditional densities,

$$
L(c, \boldsymbol\alpha) = \prod_{t=1}^{n}\frac{1}{\sqrt{2\pi\sigma_t^2}}\exp\Big(-\frac{\epsilon_t^2}{2\sigma_t^2}\Big), \qquad \epsilon_t = y_t - c, \quad \sigma_t^2 = \alpha_0 + \sum_{i=1}^p\alpha_i\epsilon_{t-i}^2 ,
$$

maximized subject to $\alpha_i \ge 0$ and $\alpha_1 + \cdots + \alpha_p < 1$. Writing the joint density as a product of conditionals is the chain rule of probability; it is what makes likelihoods of dependent time series computable.

### GARCH(1,1)

Bollerslev (1986) added lagged variances:

$$
\sigma_t^2 = \alpha_0 + \alpha_1\epsilon_{t-1}^2 + \beta_1\sigma_{t-1}^2, \qquad \alpha_0 > 0,\ \alpha_1, \beta_1 \ge 0 .
$$

The slide's verdict is that GARCH(1,1) is parsimonious and fits many financial time series. Slide 29 derives its structure by eliminating $\sigma^2$ with $\sigma_{t'}^2 = \epsilon_{t'}^2 - u_{t'}$ at $t' = t$ and $t' = t - 1$:

$$
\epsilon_t^2 - u_t = \alpha_0 + \alpha_1\epsilon_{t-1}^2 + \beta_1(\epsilon_{t-1}^2 - u_{t-1})
\quad\Longrightarrow\quad
\epsilon_t^2 = \alpha_0 + (\alpha_1 + \beta_1)\epsilon_{t-1}^2 + u_t - \beta_1u_{t-1} .
$$

So GARCH(1,1) makes $\epsilon_t^2$ an ARMA(1,1) process with autoregressive coefficient $\alpha_1 + \beta_1$ and moving-average coefficient $-\beta_1$. By Chapter 10 (Theorem 10.4 for the autoregressive part), it is covariance stationary when the root of $1 - (\alpha_1 + \beta_1)z$ lies outside the unit circle, that is when $\alpha_1 + \beta_1 < 1$. (Strictly, covariance stationarity of $\epsilon_t^2$ also needs a finite fourth moment, which requires a slightly stronger condition; the slide's condition is the one for the variance of $\epsilon_t$ to be finite and constant.)

Taking unconditional expectations in the variance equation, with $E[\epsilon_{t-1}^2] = E[\sigma_{t-1}^2] = \sigma_\ast^2$ for a stationary process, gives the **long-run variance**

$$
\sigma_\ast^2 = \alpha_0 + (\alpha_1 + \beta_1)\sigma_\ast^2 \quad\Longrightarrow\quad \sigma_\ast^2 = \frac{\alpha_0}{1 - \alpha_1 - \beta_1} .
$$

Substituting $\alpha_0 = (1 - \alpha_1 - \beta_1)\sigma_\ast^2$ into the ARMA form (slide 34) displays the mean reversion:

$$
(\epsilon_t^2 - \sigma_\ast^2) = (\alpha_1 + \beta_1)(\epsilon_{t-1}^2 - \sigma_\ast^2) + u_t - \beta_1u_{t-1} .
$$

Deviations from the long-run level shrink by the factor $\alpha_1 + \beta_1$ per period on average; the slide calls this an extended Ornstein–Uhlenbeck process for $\epsilon_t^2$ with MA(1) errors. For forecasting, take conditional expectations at time $t$. For $h \ge 2$, $E_t[\epsilon_{t+h-1}^2] = E_t[\sigma_{t+h-1}^2]$, so $E_t[\sigma_{t+h}^2] = \alpha_0 + (\alpha_1 + \beta_1)E_t[\sigma_{t+h-1}^2]$, and by induction

$$
E_t\big[\sigma_{t+h}^2\big] = \sigma_\ast^2 + (\alpha_1 + \beta_1)^{h-1}\big(\sigma_{t+1}^2 - \sigma_\ast^2\big), \qquad h \ge 1 .
$$

> **Worked example 15.8: a GARCH(1,1) volatility forecast**
>
> Daily parameters $\alpha_0 = 2\times10^{-6}$, $\alpha_1 = 0.08$, $\beta_1 = 0.90$, so $\alpha_1 + \beta_1 = 0.98 < 1$.
>
> *Long run.* $\sigma_\ast^2 = 2\times10^{-6}/0.02 = 1.0\times10^{-4}$: a daily volatility of 1%, or $\sqrt{252}\times1\% = 15.87\%$ a year.
>
> *After a turbulent day.* Suppose tomorrow's conditional variance is $\sigma_{t+1}^2 = 4\times10^{-4}$ (2% a day). The forecasts are $E_t[\sigma_{t+h}^2] = 10^{-4} + 0.98^{h-1}\times3\times10^{-4}$: $h = 2$ gives $3.94\times10^{-4}$ (1.985% a day); $h = 10$ gives $3.501\times10^{-4}$ (1.871%); $h = 50$ gives $2.115\times10^{-4}$ (1.454%).
>
> *Half-life.* The excess over the long-run variance halves when $0.98^{j} = \tfrac12$, after $j = \ln0.5/\ln0.98 = 34.3$ days. High persistence, $\alpha_1 + \beta_1$ close to 1, is typical of fitted daily equity GARCH models.

*Beyond the course:* the RiskMetrics exponential moving average of Section 15.3 is the GARCH(1,1) recursion with $\alpha_0 = 0$, $\alpha_1 = 1 - \beta$ and $\beta_1 = \beta$. Then $\alpha_1 + \beta_1 = 1$: there is no long-run level and no mean reversion, and a shock's effect on forecasts never dies out at long horizons. GARCH with $\alpha_1 + \beta_1 < 1$ is the mean-reverting generalization.

### GARCH(p, q), checking and extensions

The general GARCH(p, q) model, $\sigma_t^2 = \alpha_0 + \sum_{i=1}^p\alpha_i\epsilon_{t-i}^2 + \sum_{j=1}^q\beta_j\sigma_{t-j}^2$, implies an ARMA$(\max(p, q), q)$ model for $\epsilon_t^2$. It is stationary when the sum of all the $\alpha_i$ and $\beta_j$ is less than 1, and then its long-run variance is $\alpha_0$ divided by one minus that sum. It is fitted by maximizing the same product of conditional normal densities, now with $\sigma_t^2$ from the GARCH recursion.

Slide 32 lists how to check a fitted model. The standardized residuals $\hat\epsilon_t/\hat\sigma_t$ should be uncorrelated, and so should their squares; if the model has captured the volatility dynamics, nothing predictable should be left in either. Their normality can be tested with normal QQ plots, the Jarque–Bera, Shapiro–Wilk and Kolmogorov–Smirnov tests, or a goodness-of-fit test based on the MLE percentiles. Among competing models, choose by AIC or BIC. Slide 33 adds that GARCH models are stochastic mixtures of normal distributions and therefore have heavier tails than the normal, so they reproduce two of the three stylized facts by construction, and mean reversion whenever $\sum\alpha_i + \sum\beta_j < 1$. Extensions on slide 35 include EGARCH (Nelson, 1992), TGARCH (Glosten, Jagannathan and Runkle, 1993), PGARCH (Ding, Engle and Granger), GARCH-in-mean, and non-normal innovations such as $t$ and generalized error distributions.

The last item on the lecture's first slide, volatility implied by option prices, reverses the direction of this whole chapter: instead of estimating $\sigma$ from past prices, it reads off the $\sigma$ that makes a pricing formula match today's option prices. That needs the Black–Scholes formula of Chapter 18.

## 15.13 Exercises

1. **(Concept)** (a) Explain why the log return over a week equals the sum of the five daily log returns, and why the same is not true of percentage returns. (b) Annualize a daily volatility of 1.3% and a monthly volatility of 5%. (c) Suppose daily log returns have common variance $\sigma^2$, lag-1 autocorrelation $\rho = 0.1$ and no other autocorrelation. Find the variance of a two-day return, and the factor by which the square-root-of-time rule understates the two-day volatility.
2. **(Computation)** Weekly closes of a stock are 50, 51, 49.5, 50.5 and 52. Compute the four log returns, the sample standard deviation with divisor $n - 1$ and with divisor $n$, and the annualized volatility for each.
3. **(Computation)** An EMA of daily variance uses $\beta = 0.97$. (a) Find the half-life of its weights and show that the weights $(1 - \beta)\beta^j$, $j = 0, 1, 2, \ldots$, add up to 1. (b) Starting from $\tilde\sigma^2 = 0.00015$, update it with three daily returns 2%, $-1\%$ and 0.5% (in that order, using $\hat\sigma_t^2 = R_t^2$). Give the annualized volatility after each update.
4. **(Proof)** (Adapted from Problem Set 4, Problem 3(d)–(e).) (a) In the setting of Theorem 15.1, keep the increment $h$ fixed and let the horizon $T = nh$ grow. Prove that $\hat\mu^\ast$ is then weakly consistent. (b) For $\sigma^2 = 0.04$ and $n = 252$, use the Markov-inequality bound in the proof of Theorem 15.3 to bound $P(|\hat\sigma^2 - \sigma^2| > 0.01)$, and compare it with the normal approximation to the same probability. What does the comparison say about Markov's inequality?
5. **(Computation)** (Adapted from Problem Set 4, Problem 4.) Over $T = 1$ a price is observed at times 0, 0.25, 0.30, 0.70 and 1, with log returns $Y = (0.03, -0.01, 0.05, -0.02)$. Compute $\hat\mu^\ast$, the residuals, $\hat\sigma^2$ (MLE) and the unbiased version, and an estimated standard error for $\hat\mu^\ast$.
6. **(Proof)** Suppose the log drift is known to be zero, and the increments $h_1, \ldots, h_n$ (with sum $T$) are unequal. Compare the estimators $A = \frac1T\sum_i Y_i^2$ and $B = \frac1n\sum_i Y_i^2/h_i$. (a) Show that both are unbiased for $\sigma^2$. (b) Show that $\operatorname{var}(A) = 2\sigma^4\sum_ih_i^2/T^2$ and $\operatorname{var}(B) = 2\sigma^4/n$. (c) Prove $\operatorname{var}(A) \ge \operatorname{var}(B)$, with equality exactly when the spacing is equal. (d) Evaluate both variances for $h = (0.5, 0.3, 0.2)$.
7. **(Concept)** (a) The estimator $\hat\sigma_\ast^2$ of Section 15.6 uses three prices ($C_0$, $O_1$, $C_1$), and $\hat\sigma_0^2$ uses two. Explain in one sentence where the extra precision comes from. (b) Overnight periods are long in calendar time ($f \approx 0.7$) but in practice carry much less than 70% of the daily variance. If the true overnight variance is $0.2\sigma^2$ and $f = 0.7$ is used, what is $E[\hat\sigma_1^2]$? Which of the case study's formulas avoid the problem, and how?
8. **(Proof)** Generalize Lemma 15.5: if $A_1, \ldots, A_k$ are independent unbiased estimators of $\sigma^2$ with efficiencies $e_1, \ldots, e_k$, the combination $\sum_iw_iA_i$ with $\sum_iw_i = 1$ has minimum variance when $w_i = e_i/\sum_je_j$, and its efficiency is then $\sum_ie_i$. Give the weights and the efficiency for $e = (1, 2, 5.2)$.
9. **(Computation)** Yesterday's close was 50. Today's open, high, low and close are 49.6, 50.9, 49.2 and 50.6. Compute $u$, $d$, $c$ and the overnight gap $g$, then the close-to-close, Parkinson, practical Garman–Klass, Rogers–Satchell and GK.YZ estimates of the day's variance, and annualize each.
10. **(Proof)** Chapter 13, Exercise 5, gives the joint density of the maximum $M$ of standard Brownian motion on $[0, 1]$ and its endpoint $W(1)$: $f(m, y) = 2(2m - y)\varphi(2m - y)$ for $m \ge 0$, $y \le m$, where $\varphi$ is the standard normal density. (a) Using the substitution $z = 2m - y$, show $E[M^2] = 1$ and $E[MW(1)] = \tfrac12$. (b) Deduce that the Rogers–Satchell estimator is unbiased when the drift is zero. (c) Deduce $E[c(u + d)] = 1$, the moment used to check the best analytic Garman–Klass estimator.
11. **(Computation)** (a) Compute the Yang–Zhang weight $k$ with $\alpha = 1.34$ for $n = 5$, 21 and 63 days, and its limit as $n \to \infty$. (b) Over a 21-day window the annualized components are $\sigma_o^2 = 0.004$, $\sigma_c^2 = 0.018$ and $\sigma_{RS}^2 = 0.020$. Compute $\sigma_{YZ}$.
12. **(Application)** (Adapted from Problem Set 5, Problem 3(d).) A researcher wants to study whether volatility changes from month to month, and needs each window's estimate of $\sigma^2$ to have a standard deviation of at most 20% of $\sigma^2$. Using the efficiencies of this chapter (and the approximation $\operatorname{var}(\hat\sigma^2) \approx 2\sigma^4/n$ for $n$ days of close-to-close data), how many days does each window need with close-to-close data, with Parkinson's estimator (efficiency 5.2, and the exact 4.91), and with the composite Garman–Klass estimator (8.4)? Explain why this makes range-based estimators important for studying the time dependence of variance.
13. **(Computation)** For a rolling mean of i.i.d. variables with window $n = 5$, list the autocorrelations of $v_t$ at lags 0 to 6 and of $\Delta v_t$ at lags 1 to 6 (Proposition 15.7). For the case study's $n = 21$, give the autocorrelation of $v_t$ at lags 1, 10 and 21.
14. **(Computation and concept)** For the seasonal model ARIMA$(2,1,3)(2,0,1)_{21}$ of the YZ volatility (Section 15.11), compute the ratio of each coefficient to its standard error. Which coefficients pass the lecture's rule of thumb (ratio above 2 in absolute value)? Evaluate the case study's statement that the coefficients are "all highly significant", and suggest what the large standard errors of the non-seasonal terms indicate. Check the reported Ljung–Box p-value.
15. **(Computation)** The ARIMA(3,1,0) and ARIMA$(3,1,3)(2,0,0)_{21}$ models of close-to-close volatility are fitted to the same differenced series. Using the printed log-likelihoods (1655.86 and 1663.04), (a) compare them by AIC, AICc and BIC as printed and say which each criterion prefers; (b) explain why the models are nested and carry out a likelihood-ratio test; (c) explain why the training-set MAPE of 561 for the seasonal model is not evidence that it forecasts badly.
16. **(Application)** A GARCH(1,1) model for daily returns has $\alpha_0 = 5\times10^{-6}$, $\alpha_1 = 0.10$ and $\beta_1 = 0.85$. (a) Find the long-run variance and the annualized long-run volatility. (b) Write the ARMA(1,1) representation of $\epsilon_t^2$. (c) If $\sigma_{t+1}^2 = 2.5\times10^{-4}$, forecast $\sigma_{t+5}^2$ and $\sigma_{t+20}^2$ and give the annualized volatilities. (d) Find the half-life of a volatility shock.
17. **(Application)** Problem Set 5 asks you to compare the S&P 500 case study with the same analysis for ARKK. (a) Before looking at any output, list three differences you would expect and the reason for each, using the estimator assumptions of Sections 15.7 to 15.9. (b) For a 21-price close-to-close window, the unbiased variance has $19\,s^2/\sigma^2 \sim \chi^2_{19}$ under GBM. Use the delta method to find the approximate standard deviation of the volatility estimate $s$ relative to $\sigma$, and express it in volatility points for an asset with $\sigma = 15\%$ and one with $\sigma = 50\%$.

### Solutions

> **Solution 15.1**
>
> (a) If $P_0, \ldots, P_5$ are the closes, $\log(P_5/P_0) = \log\prod_{t=1}^5(P_t/P_{t-1}) = \sum_{t=1}^5\log(P_t/P_{t-1})$, because the log of a product is the sum of the logs. Percentage returns $x_t = P_t/P_{t-1} - 1$ compound: $P_5/P_0 - 1 = \prod(1 + x_t) - 1$, which differs from $\sum x_t$ by the cross products.
>
> (b) $\sqrt{252}\times0.013 = 0.2064$, about 20.6% a year; $\sqrt{12}\times0.05 = 0.1732$, about 17.3%.
>
> (c) $\operatorname{var}(R_1 + R_2) = \sigma^2 + \sigma^2 + 2\rho\sigma^2 = 2\sigma^2(1 + \rho) = 2.2\sigma^2$. The square-root rule gives $2\sigma^2$, so it understates the two-day volatility by the factor $\sqrt{1.1} = 1.0488$, about 4.9%.

> **Solution 15.2**
>
> Returns: $\log(51/50) = 0.019803$, $\log(49.5/51) = -0.029853$, $\log(50.5/49.5) = 0.020001$, $\log(52/50.5) = 0.029270$. Mean $\bar R = 0.009805$.
>
> Squared deviations: $9.995\times10^{-5}$, $1.5728\times10^{-3}$, $1.0395\times10^{-4}$, $3.7889\times10^{-4}$; sum $2.1556\times10^{-3}$.
>
> Divisor $n - 1 = 3$: $\hat\sigma^2 = 7.185\times10^{-4}$, $\hat\sigma = 0.026805$, annualized $\sqrt{52}\times0.026805 = 0.1933$.
>
> Divisor $n = 4$: $\hat\sigma^2 = 5.389\times10^{-4}$, $\hat\sigma = 0.023214$, annualized $0.1674$.
>
> With four observations the choice of divisor changes the answer by 15%: one more reason not to trust a volatility from so little data.

> **Solution 15.3**
>
> (a) The weight halves when $0.97^j = \tfrac12$, at $j = \ln0.5/\ln0.97 = 22.76$ days. The weights form a geometric series: $(1 - \beta)\sum_{j\ge0}\beta^j = (1 - \beta)\cdot\frac{1}{1 - \beta} = 1$, valid because $0 \le \beta < 1$.
>
> (b) Day 1: $0.03\times0.0004 + 0.97\times0.00015 = 0.000012 + 0.0001455 = 0.0001575$; annualized $\sqrt{252\times0.0001575} = 0.1992$.
>
> Day 2: $0.03\times0.0001 + 0.97\times0.0001575 = 0.000003 + 0.000152775 = 0.000155775$; annualized 0.1981.
>
> Day 3: $0.03\times0.000025 + 0.97\times0.000155775 = 0.00000075 + 0.00015110175 = 0.00015185175$; annualized 0.1956.
>
> The 2% day raises the estimate; the two quieter days lower it only slowly, because each update gives today just 3% weight.

> **Solution 15.4**
>
> (a) By Theorem 15.2(a), $\hat\mu^\ast \sim N(\mu^\ast, \sigma^2/T)$ for any $n$ and $h$. With $h$ fixed, $T = nh \to \infty$. For $\epsilon > 0$, Chebyshev's inequality (Markov's inequality applied to $(\hat\mu^\ast - \mu^\ast)^2$) gives $P(|\hat\mu^\ast - \mu^\ast| > \epsilon) \le \operatorname{var}(\hat\mu^\ast)/\epsilon^2 = \sigma^2/(T\epsilon^2) \to 0$. So $\hat\mu^\ast$ is weakly consistent when the horizon grows, in contrast with Theorem 15.3(a), where only the sampling frequency grows.
>
> (b) The bound is $(2n - 1)\sigma^4/(n^2\epsilon^2) = 503\times0.0016/(63504\times0.0001) = 0.8048/6.3504 = 0.1267$.
>
> Normal approximation: $\operatorname{sd}(\hat\sigma^2) = \sqrt{502}\times0.04/252 = 0.003556$ (ignoring the tiny bias), so $P(|\hat\sigma^2 - \sigma^2| > 0.01) \approx 2[1 - \Phi(0.01/0.003556)] = 2[1 - \Phi(2.81)] = 0.0049$.
>
> Markov's inequality is valid for *every* distribution with the given mean squared error, so it must cover the worst case; for a nearly normal estimator it is about 25 times too pessimistic here. It is the right tool for proving consistency (we only need the bound to tend to 0), not for computing probabilities.

> **Solution 15.5**
>
> The increments are $h = (0.25, 0.05, 0.40, 0.30)$, adding up to $T = 1$.
>
> $\hat\mu^\ast = (0.03 - 0.01 + 0.05 - 0.02)/1 = 0.05$.
>
> Residuals $Y_i - h_i\hat\mu^\ast$: $0.03 - 0.0125 = 0.0175$, $-0.01 - 0.0025 = -0.0125$, $0.05 - 0.02 = 0.03$, $-0.02 - 0.015 = -0.035$ (sum 0).
>
> Weighted squares: $0.0175^2/0.25 = 0.001225$, $0.0125^2/0.05 = 0.003125$, $0.03^2/0.40 = 0.00225$, $0.035^2/0.30 = 0.0040833$; total $Q = 0.0106833$.
>
> MLE: $\hat\sigma^2 = Q/4 = 0.0026708$, $\hat\sigma = 0.0517$. Unbiased: $Q/3 = 0.0035611$ (by Theorem 15.4(b), $E[Q] = (n - 1)\sigma^2$).
>
> Standard error of $\hat\mu^\ast$: $\sigma/\sqrt T$, estimated by $\sqrt{0.0035611/1} = 0.0597$, larger than the estimate 0.05 itself.

> **Solution 15.6**
>
> With zero drift, $Y_i \sim N(0, \sigma^2h_i)$ independent, so $E[Y_i^2] = \sigma^2h_i$ and $\operatorname{var}(Y_i^2) = 2\sigma^4h_i^2$.
>
> (a) $E[A] = \frac1T\sum\sigma^2h_i = \sigma^2$ and $E[B] = \frac1n\sum\sigma^2h_i/h_i = \sigma^2$.
>
> (b) By independence, $\operatorname{var}(A) = \frac{1}{T^2}\sum2\sigma^4h_i^2 = 2\sigma^4\sum h_i^2/T^2$ and $\operatorname{var}(B) = \frac{1}{n^2}\sum2\sigma^4h_i^2/h_i^2 = 2\sigma^4/n$.
>
> (c) By the Cauchy–Schwarz inequality applied to the vectors $(h_1, \ldots, h_n)$ and $(1, \ldots, 1)$, $T^2 = (\sum h_i\cdot1)^2 \le n\sum h_i^2$, so $\sum h_i^2/T^2 \ge 1/n$ and $\operatorname{var}(A) \ge \operatorname{var}(B)$. Equality in Cauchy–Schwarz holds exactly when the vectors are proportional, that is, when all $h_i$ are equal.
>
> (d) $\sum h_i^2 = 0.25 + 0.09 + 0.04 = 0.38$, so $\operatorname{var}(A) = 0.76\sigma^4$, against $\operatorname{var}(B) = 2\sigma^4/3 = 0.667\sigma^4$. Weighting by $1/h_i$, as maximum likelihood does, is what makes the spacing irrelevant.

> **Solution 15.7**
>
> (a) Splitting the day at the open lets us square the overnight and daytime moves separately, which removes the noisy cross term $2gc$ contained in $(g + c)^2$, and the two squares are independent, so averaging them halves the variance.
>
> (b) $\hat\sigma_1^2 = g^2/f$ with $E[g^2] = 0.2\sigma^2$, so $E[\hat\sigma_1^2] = 0.2\sigma^2/0.7 = 0.286\sigma^2$: badly biased downward, and $\hat\sigma_2^2$ (divided by $1 - f = 0.3$ while its variance is $0.8\sigma^2$) is biased upward to $2.67\sigma^2$. The case study's formulas never divide by $f$: GK.YZ and Yang–Zhang add the overnight variance and a trading-day estimate of the *daytime* variance, which together estimate the full close-to-close variance whatever the split between night and day.

> **Solution 15.8**
>
> By independence, $\operatorname{var}(\sum w_iA_i) = \sum w_i^2\cdot2\sigma^4/e_i$. Write $w_i = \sqrt{e_i}\cdot(w_i/\sqrt{e_i})$ and apply Cauchy–Schwarz:
>
> $1 = \big(\sum_iw_i\big)^2 = \Big(\sum_i\sqrt{e_i}\,\frac{w_i}{\sqrt{e_i}}\Big)^2 \le \Big(\sum_ie_i\Big)\Big(\sum_i\frac{w_i^2}{e_i}\Big)$.
>
> Hence $\sum w_i^2/e_i \ge 1/\sum e_i$, so the variance is at least $2\sigma^4/\sum e_i$, an efficiency of at most $\sum e_i$. Equality holds when $w_i/\sqrt{e_i}$ is proportional to $\sqrt{e_i}$, that is $w_i \propto e_i$; normalizing, $w_i = e_i/\sum e_j$. Unbiasedness of the combination needs only $\sum w_i = 1$.
>
> For $e = (1, 2, 5.2)$: $\sum e_i = 8.2$, weights $1/8.2 = 0.122$, $2/8.2 = 0.244$, $5.2/8.2 = 0.634$, efficiency 8.2.

> **Solution 15.9**
>
> $u = \log(50.9/49.6) = 0.025872$, $d = \log(49.2/49.6) = -0.008097$, $c = \log(50.6/49.6) = 0.019961$, $g = \log(49.6/50) = -0.008032$; $u - d = 0.033969$. Close-to-close return $\log(50.6/50) = 0.011929$.
>
> Close-to-close: $0.011929^2 = 1.4229\times10^{-4}$, annualized $\sqrt{252\times1.4229\times10^{-4}} = 0.1894$.
>
> Parkinson: $0.033969^2/2.772589 = 4.1619\times10^{-4}$, annualized 0.3239.
>
> Practical GK: $\tfrac12(0.033969)^2 - 0.386294(0.019961)^2 = 5.7696\times10^{-4} - 1.5391\times10^{-4} = 4.2304\times10^{-4}$, annualized 0.3265.
>
> Rogers–Satchell: $u(u - c) + d(d - c) = 0.025872\times0.005911 + (-0.008097)(-0.028058) = 1.5294\times10^{-4} + 2.2719\times10^{-4} = 3.8013\times10^{-4}$, annualized 0.3095.
>
> GK.YZ: $g^2 + \text{GK} = 6.452\times10^{-5} + 4.2304\times10^{-4} = 4.8756\times10^{-4}$, annualized 0.3505.
>
> The stock gapped down at the open and then rallied strongly: a wide range but a modest close-to-close move, so the range-based estimates are much larger than the close-to-close one. Rogers–Satchell is smaller than Garman–Klass here; this is consistent with part of the range being attributed to the day's upward move rather than to volatility, but a single day's estimate is far too noisy to prove that.

> **Solution 15.10**
>
> (a) Write $\varphi$ for the standard normal density and substitute $z = 2m - y$; the region $\{m \ge 0, y \le m\}$ becomes $\{0 \le m \le z\}$, and $f = 2z\varphi(z)$. For any function $g(m, y)$, $E[g] = \int_0^\infty2z\varphi(z)\int_0^zg(m, 2m - z)\,dm\,dz$.
>
> With $g = m^2$: $\int_0^zm^2dm = z^3/3$, so $E[M^2] = \frac23\int_0^\infty z^4\varphi(z)\,dz = \frac23\cdot\frac32 = 1$, since $\int_0^\infty z^4\varphi = \tfrac12E[Z^4] = \tfrac32$.
>
> With $g = my = m(2m - z)$: $\int_0^z(2m^2 - mz)\,dm = \frac{2z^3}{3} - \frac{z^3}{2} = \frac{z^3}{6}$, so $E[MW(1)] = \frac13\int_0^\infty z^4\varphi(z)\,dz = \frac13\cdot\frac32 = \frac12$.
>
> (b) With $\sigma = 1$ and $f = 0$, $u = M$, $c = W(1)$, so $E[u(u - c)] = E[M^2] - E[MW(1)] = \tfrac12$. Applying the same to $-W$ (also a standard Brownian motion, whose maximum is $-m$ and endpoint $-W(1)$) gives $E[d(d - c)] = E[(-d)(-d - (-c))] = \tfrac12$. So $E[\hat\sigma_{RS}^2] = 1$; by scaling, $E[\hat\sigma_{RS}^2] = \sigma^2$ in general.
>
> (c) $E[cu] = E[W(1)M] = \tfrac12$ and $E[cd] = E[(-c)(-d)] = \tfrac12$ by the same symmetry, so $E[c(u + d)] = 1$.

> **Solution 15.11**
>
> (a) $k = 0.34/(1.34 + (n + 1)/(n - 1))$. For $n = 5$: $0.34/(1.34 + 1.5) = 0.1197$. For $n = 21$: $0.34/2.44 = 0.1393$. For $n = 63$: $0.34/(1.34 + 64/62) = 0.1433$. As $n \to \infty$, $(n + 1)/(n - 1) \to 1$ and $k \to 0.34/2.34 = 0.1453$.
>
> (b) $\sigma_{YZ}^2 = 0.004 + 0.13934\times0.018 + 0.86066\times0.020 = 0.004 + 0.002508 + 0.017213 = 0.023721$, so $\sigma_{YZ} = 0.1540$, about 15.4% a year.

> **Solution 15.12**
>
> Close-to-close: $\sqrt{2/n} \le 0.2$ requires $n \ge 2/0.04 = 50$ days, more than two months of trading, so month-to-month changes cannot be resolved.
>
> Parkinson: one day is worth $e$ days of close-to-close data, so $50/5.2 = 9.6$, that is 10 days (with the exact efficiency, $50/4.91 = 10.2$, so 11 days). Composite Garman–Klass: $50/8.4 = 5.95$, so 6 days.
>
> A study of how variance depends on time (or on the price level) needs many separate, precise estimates of variance over short periods. A fivefold or eightfold gain in efficiency means windows five to eight times shorter at the same precision, so changes in volatility within a month become measurable. That is the practical importance of the improvement the problem asks about.

> **Solution 15.13**
>
> $n = 5$: the autocorrelations of $v_t$ at lags 0 to 6 are $1, 0.8, 0.6, 0.4, 0.2, 0, 0$ (the formula $1 - k/5$, and 0 for $k \ge 5$). Those of $\Delta v_t$ at lags 1 to 6 are $0, 0, 0, 0, -0.5, 0$.
>
> $n = 21$: $\operatorname{corr}(v_t, v_{t-1}) = 20/21 = 0.952$, $\operatorname{corr}(v_t, v_{t-10}) = 11/21 = 0.524$, and $\operatorname{corr}(v_t, v_{t-21}) = 0$: windows 21 days apart share no observations.

> **Solution 15.14**
>
> Ratios: ar1 $0.0965/0.5822 = 0.17$, ar2 $0.7292/0.5069 = 1.44$, ma1 $0.1418/0.5842 = 0.24$, ma2 $-0.6108/0.3893 = -1.57$, ma3 $-0.0828/0.0607 = -1.36$, sar1 $-0.0788/0.0723 = -1.09$, sar2 $-0.0687/0.0652 = -1.05$, sma1 $-0.7806/0.0594 = -13.14$.
>
> Only sma1 passes the rule of thumb, and it passes overwhelmingly. The statement that all coefficients are highly significant is therefore not supported by the printed standard errors; what is supported is the lecture's emphasis that the last term to enter, the seasonal MA term, is many multiples of its standard error. The very large standard errors of ar1, ar2 and ma1 (each above 0.5) suggest that the AR and MA polynomials nearly share a factor, so that different combinations of their coefficients fit almost equally well: a sign that the non-seasonal part is over-parameterized and a smaller model might do as well.
>
> Ljung–Box: $Q^\ast = 31.8$ on $42 - 8 = 34$ degrees of freedom; the upper tail probability of $\chi^2_{34}$ at 31.8 is 0.576, as printed. No evidence of remaining autocorrelation.

> **Solution 15.15**
>
> (a) AIC: $-3308.08$ (seasonal) against $-3303.73$: seasonal preferred. AICc: $-3307.68$ against $-3303.64$: seasonal preferred. BIC: $-3270.86$ against $-3287.19$: ARIMA(3,1,0) preferred. The seasonal model has $k = 9$ parameters against 4; BIC charges $\log T \approx 6.13$ per parameter, against 2 for AIC, and the gain in log-likelihood (7.18) is worth $14.36$ in $-2\log L$, more than AIC's extra charge of 10 but less than BIC's of about 30.7.
>
> (b) Setting $\theta_1 = \theta_2 = \theta_3 = 0$ and $\Phi_1 = \Phi_2 = 0$ in ARIMA$(3,1,3)(2,0,0)_{21}$ gives ARIMA(3,1,0), so the models are nested with 5 restrictions. The likelihood-ratio statistic is $2(1663.04 - 1655.86) = 14.36$, compared with $\chi^2_5$: p-value 0.0135. At the 5% level the seasonal terms improve the fit significantly (in sample), though the seasonal model's residuals still fail the Ljung–Box test.
>
> (c) The seasonal model was fitted to the *differences* of the volatility, which are close to zero on most days. MAPE divides each error by the value of the series, so tiny denominators make percentage errors enormous. The MAPE of 561 measures the instability of that ratio, not the forecasting accuracy; RMSE (0.00661, comparable with the naive model's 0.00678) is the meaningful measure here.

> **Solution 15.16**
>
> (a) $\sigma_\ast^2 = 5\times10^{-6}/(1 - 0.95) = 1.0\times10^{-4}$, a daily volatility of 1% and an annualized $\sqrt{252}\times0.01 = 15.87\%$.
>
> (b) $\epsilon_t^2 = 5\times10^{-6} + 0.95\,\epsilon_{t-1}^2 + u_t - 0.85\,u_{t-1}$, with $u_t = \epsilon_t^2 - \sigma_t^2$.
>
> (c) $E_t[\sigma_{t+h}^2] = 10^{-4} + 0.95^{h-1}\times1.5\times10^{-4}$. For $h = 5$: $10^{-4} + 0.81451\times1.5\times10^{-4} = 2.2218\times10^{-4}$, annualized $\sqrt{252\times2.2218\times10^{-4}} = 0.2366$. For $h = 20$: $10^{-4} + 0.37735\times1.5\times10^{-4} = 1.5660\times10^{-4}$, annualized 0.1987. (For comparison, $h = 1$ is $\sqrt{252\times2.5\times10^{-4}} = 0.2510$.)
>
> (d) $0.95^j = \tfrac12$ at $j = \ln0.5/\ln0.95 = 13.5$ days.

> **Solution 15.17**
>
> (a) Three reasoned expectations (to be checked against the output, not assumed): a much higher *level* of volatility for a concentrated fund of growth stocks than for a 500-stock index, because diversification removes stock-specific risk from the index (Chapter 11); larger and more frequent *opening gaps* relative to the trading-day moves, so that the estimators assuming no opening jump (Parkinson, Garman–Klass, Rogers–Satchell) will understate the full-day variance compared with Close, GK.YZ and YZ; and periods of strong *trend*, during which the zero-drift estimators (Parkinson, Garman–Klass, GK.YZ) tend to overstate volatility relative to Rogers–Satchell and Yang–Zhang. The time-series fits may also differ, but the lag-21 seasonal structure should reappear for any asset, since Proposition 15.7 makes it a property of the rolling window.
>
> (b) By the delta method, $s - \sigma \approx (s^2 - \sigma^2)/(2\sigma)$, so $\operatorname{sd}(s) \approx \operatorname{sd}(s^2)/(2\sigma) = \sigma^2\sqrt{2/19}/(2\sigma) = \sigma/\sqrt{38} = 0.1622\,\sigma$. For $\sigma = 15\%$ that is about $\pm2.4$ volatility points; for $\sigma = 50\%$ about $\pm8.1$ points. The relative precision is the same; the absolute noise in a high-volatility asset's monthly close-to-close volatility is more than three times larger.

## 15.14 Summary

Volatility is the annualized standard deviation of log returns: a parameter of a model that must be estimated, never observed. With closing prices alone, the sample standard deviation times $\sqrt{252}$ (for daily data) is the benchmark, valid when returns are uncorrelated. When volatility changes over time, moving averages and the exponential moving average of RiskMetrics trade precision for responsiveness, and the decay factor sets the memory.

Under geometric Brownian motion the maximum-likelihood estimates have exact distributions. The drift estimate is the total log return divided by the horizon and has variance $\sigma^2/T$ however often you sample; the variance estimate is a scaled chi-square with $n - 1$ degrees of freedom and becomes perfectly precise as $n$ grows, whatever the spacing of the observations, provided each squared return is divided by its own interval.

Using the open, high and low multiplies precision. Independent unbiased estimators combined with inverse-variance weights have efficiencies that add, which explains the course's ladder: 2 for splitting the day at the open, about 5 for Parkinson's range, 6.2 and 7.4 and 8.4 for the Garman–Klass family. Rogers–Satchell removes the zero-drift assumption, and Yang–Zhang removes both the drift and the opening-jump assumptions. The S&P 500 case study shows the estimators agreeing in shape but differing substantially day by day.

Rolling volatility series are themselves predictable. The naive model fails residual tests; ARIMA and especially seasonal ARIMA with period equal to the window length do better, and the period-21 seasonal moving-average term is forced by the arithmetic of rolling windows. In the case study the Yang–Zhang series was both more efficient and more predictable than close-to-close. ARCH and GARCH models describe volatility clustering directly; GARCH(1,1) is an ARMA(1,1) model for squared shocks with long-run variance $\alpha_0/(1 - \alpha_1 - \beta_1)$ and mean reversion at rate $\alpha_1 + \beta_1$.

- Annualize by $\sqrt N$ ($N = 252$, 52 or 12); the rule assumes uncorrelated returns.
- EMA: $\tilde\sigma_{t+1}^2 = (1 - \beta)\hat\sigma_t^2 + \beta\tilde\sigma_t^2$; half-life $\ln0.5/\ln\beta$.
- GBM MLEs: $\hat\mu^\ast = \log[S(T)/S(0)]/T \sim N(\mu^\ast, \sigma^2/T)$; $\hat\sigma^2 = \frac1n\sum(Y_i - h_i\hat\mu^\ast)^2/h_i$ with $n\hat\sigma^2/\sigma^2 \sim \chi^2_{n-1}$; $\mu = \mu^\ast + \sigma^2/2$.
- Efficiency $= 2\sigma^4/\operatorname{var}(\hat\sigma^2)$; for independent estimators, optimal weights $\propto$ efficiencies and efficiencies add.
- Parkinson $(H - L)^2/(4\log2)$; practical Garman–Klass $\tfrac12(u - d)^2 - (2\log2 - 1)c^2$; Rogers–Satchell $u(u - c) + d(d - c)$; Yang–Zhang $\sigma_o^2 + k\sigma_c^2 + (1 - k)\sigma_{RS}^2$.
- A rolling mean over $n$ days has differences with autocorrelation $-\tfrac12$ at lag $n$: model rolling volatilities with a seasonal period equal to the window.
- GARCH(1,1): $\sigma_\ast^2 = \alpha_0/(1 - \alpha_1 - \beta_1)$, $E_t[\sigma_{t+h}^2] = \sigma_\ast^2 + (\alpha_1 + \beta_1)^{h-1}(\sigma_{t+1}^2 - \sigma_\ast^2)$.

## Sources

Course materials, MIT 18.642 *Topics in Mathematics with Applications in Finance*, Fall 2024, Dr. Peter Kempthorne, MIT OpenCourseWare, [https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/):

- Lecture 17_1 slides, "Volatility Modeling": definition of volatility and estimation approaches (slide 2), historical volatility and annualization (slide 3), prediction methods (slides 4–5), GBM and maximum likelihood (slides 6–7), Garman–Klass estimators and efficiencies (slides 8–15), Poisson jump diffusions and the Laplace model (slides 16–23), ARCH and GARCH models and stylized facts (slides 24–35). Sections 15.1–15.9, 15.12.
- Lecture 17_2, "Case Study: Estimating Historical Volatility of the S&P 500" (P. J. Kempthorne, R Markdown output, 5 November 2024): the six rolling volatility measures, the 2023–2024 comparisons, naive, ARIMA and seasonal ARIMA fits with their printed output, and the Close versus Yang–Zhang comparison. Sections 15.2, 15.7–15.11.
- Video transcript, 18.642 Lecture 19 (volatility modeling): the lecturer's explanations quoted or paraphrased throughout, including the annualization question, the RiskMetrics remarks, the efficiency discussion, the window-spike explanation, the seasonal differencing remark and the jump-diffusion anecdote.
- Problem Set 4, Problems 3 and 4: maximum-likelihood estimation of GBM drift and volatility with equal and unequal increments, distributions and consistency. Theorems 15.1–15.4; Exercises 4 and 5 are adapted from these problems.
- Problem Set 5, Problems 3–5: Parkinson's extreme-value method and the S&P 500 and ARKK volatility case studies. Exercises 12 and 17 are adapted from these problems.

References cited by the course (listed on the slides and in the case study): M. Parkinson, "The extreme value method for estimating the variance of the rate of return", *Journal of Business* 53 (1980), 61–65; M. B. Garman and M. J. Klass, "On the estimation of security price volatilities from historical data", *Journal of Business* 53 (1980), 67–78; L. C. G. Rogers and S. E. Satchell, "Estimating variance from high, low and closing prices", *Annals of Applied Probability* 1 (1991), 504–512; L. C. G. Rogers, S. E. Satchell and Y. Yoon, "Estimating the volatility of stock prices: a comparison of methods that use high and low prices", *Applied Financial Economics* 4 (1994), 241–247; D. Yang and Q. Zhang, "Drift-independent volatility estimation based on high, low, open, and close prices", *Journal of Business* 73 (2000), 477–492; R. F. Engle, "Autoregressive conditional heteroscedasticity with estimates of the variance of United Kingdom inflation", *Econometrica* 50 (1982); T. Bollerslev, "Generalized autoregressive conditional heteroskedasticity", *Journal of Econometrics* 31 (1986); R. F. Engle, T. Bollerslev and D. B. Nelson, "ARCH models", *Handbook of Econometrics* IV (1994); R. J. Hyndman and G. Athanasopoulos, *Forecasting: Principles and Practice*, 2nd ed. (2018), [https://otexts.com/fpp2/](https://otexts.com/fpp2/); J.P. Morgan/Reuters, *RiskMetrics Technical Document* (1996).

Supplementary (beyond the course): W. Feller, "The asymptotic distribution of the range of sums of independent random variables", *Annals of Mathematical Statistics* 22 (1951), for the joint law of the Brownian maximum and minimum behind Theorem 15.6(b)–(c). The proof of Theorem 15.4 by projection, Proposition 15.7 on rolling windows, the reading of Lemma 15.5 as the source of the course's efficiency values, the RiskMetrics-as-IGARCH remark, and all worked examples and exercises with their numbers are the author's.
