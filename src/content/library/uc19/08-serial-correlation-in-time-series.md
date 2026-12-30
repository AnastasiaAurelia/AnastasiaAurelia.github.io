## 8.1 Errors that remember

Suppose you track a country's yearly consumption $y_t$ against its income $x_t$ for fifteen years and fit a line. The line explains most of the movement, but look at the residuals. A year in which consumption came in above the line is usually followed by another year above the line; a bad year is followed by another bad year. The mistakes do not look like fifteen independent draws from a hat. They look like a slow wave. Economists call this **serial correlation** (or **autocorrelation**): the error in one period is correlated with the error in the next.

Why should that worry us? Everything we have said about the standard error of a regression coefficient rested on the *random sampling* assumption of Chapter 3 and Chapter 4: the errors of different observations are uncorrelated. In a cross-section of randomly chosen people that is natural. In a time series it is often false. Whatever the unobserved forces are (a tax change, a bout of optimism, a harvest), they rarely vanish overnight. Berry's recitation on serial correlation (14.32, Spring 2007) opens exactly there: take the usual model, keep every assumption except that the errors of different observations are uncorrelated, and ask what survives.

The answer has three parts, and the chapter follows them.

- OLS stays unbiased and consistent, but it is no longer the best linear unbiased estimator, and, much worse, the standard errors printed by the software are wrong (Section 8.2).
- If we are willing to model the error as an *autoregressive* process, we can transform the data by *quasi-differencing* so that the transformed errors satisfy the Gauss–Markov assumptions again; with an estimated autocorrelation this becomes feasible GLS (Sections 8.3 to 8.6).
- Before correcting anything we should detect the problem: by looking at the estimated autocorrelation, or with the Durbin–Watson statistic (Section 8.7). Section 8.8 describes the lazier alternative the recitation calls "punting", Newey–West standard errors, and Section 8.9 explains why a significant autocorrelation should sometimes make you doubt the model rather than trust the correction.

Figure 8.1 shows what the problem looks like. Both panels use the *same* thirty random shocks. In the left panel the error each year is just that year's shock. In the right panel each year's error is $0.8$ times last year's error plus the new shock.

<!-- visual:f8-1 -->

Notice that the right panel stays above zero for long stretches and then spends a long stretch below. The shocks are identical, so the only difference is memory. A regression line fitted through the right-hand cloud can tilt a long way on the strength of one long wave, and that is the reason standard errors that assume independent errors are over-confident.

## 8.2 What serial correlation breaks, and what it does not

### The model

Throughout the chapter the model is

$$
y_t = \alpha + \beta x_t + u_t, \qquad t = 1, 2, \ldots, n,
$$

where $t$ indexes time, $y_t$ is the outcome, $x_t$ the regressor, $\alpha$ and $\beta$ are the unknown coefficients and $u_t$ is the error. (The recitation uses a generic $\beta x_t$ with possibly several regressors; the algebra is the same, and we use one regressor so that every step can be done by hand.) We keep the usual assumptions of Chapter 4: the model is linear, $E[u_t \mid x_1, \ldots, x_n] = 0$, and the errors have a common variance. We drop only one: that $E[u_s u_t] = 0$ for $s \neq t$. The covariance $\operatorname{Cov}(u_s, u_t) = E[u_s u_t]$ may now be non-zero.

The condition $E[u_t \mid x_1, \ldots, x_n] = 0$ says the error in period $t$ is unrelated to the regressor in *every* period, past or future. This **strict exogeneity** is what we need for the first result below; a regressor that is itself a lagged outcome violates it (see the warning at the end of this section).

### What survives: unbiasedness

> **Theorem 8.1 (OLS is still unbiased under serial correlation)**
>
> If $E[u_t \mid x_1, \ldots, x_n] = 0$ for every $t$ and the $x_t$ are not all equal, the OLS slope $\hat\beta$ satisfies $E[\hat\beta \mid x_1, \ldots, x_n] = \beta$, whatever the covariances $\operatorname{Cov}(u_s, u_t)$ between the errors.

**Proof.** From Chapter 3 the OLS slope is $\hat\beta = \sum_t (x_t - \bar x) y_t / \mathrm{SST}_x$ with $\mathrm{SST}_x = \sum_t (x_t - \bar x)^2$, where $\bar x$ is the sample mean of the regressor. Substitute $y_t = \alpha + \beta x_t + u_t$. Since $\sum_t (x_t - \bar x) = 0$ and $\sum_t (x_t - \bar x) x_t = \mathrm{SST}_x$,

$$
\hat\beta = \frac{\sum_t (x_t - \bar x)(\alpha + \beta x_t + u_t)}{\mathrm{SST}_x} = \beta + \frac{\sum_t (x_t - \bar x)\, u_t}{\mathrm{SST}_x}.
$$

Take the conditional expectation given all the $x$'s. The weights $x_t - \bar x$ are fixed once we condition, so $E[\hat\beta \mid x] = \beta + \sum_t (x_t - \bar x)E[u_t \mid x] / \mathrm{SST}_x = \beta$. The proof never used the covariances between errors, only that each error has conditional mean zero. ∎

This is the sentence in the recitation: the estimators "are still unbiased (or consistent in large samples), a feature we depend on for creating good-guy standard errors". Unbiasedness and consistency are the reason correcting serial correlation is a matter of *efficiency and inference* rather than of getting the coefficient wrong. They are also the reason the FGLS procedure of Section 8.5 works: it starts from OLS residuals that are consistent estimates of the true errors.

### What breaks: the variance

The decomposition above also shows exactly what goes wrong. With $c_t = (x_t - \bar x)/\mathrm{SST}_x$ we have $\hat\beta - \beta = \sum_t c_t u_t$, so

$$
\operatorname{Var}(\hat\beta \mid x) = \sum_{s=1}^{n} \sum_{t=1}^{n} c_s c_t \operatorname{Cov}(u_s, u_t).
$$

If the errors were uncorrelated, only the terms with $s = t$ would survive and we would get the textbook $\sigma^2 \sum_t c_t^2 = \sigma^2 / \mathrm{SST}_x$. With correlated errors the off-diagonal terms stay, and they can be large and of either sign. The standard error that every regression program prints is the square root of the *diagonal-only* formula (with $\sigma^2$ estimated by the residual variance), so it is simply the answer to a different question.

Let us make this concrete for the most useful case. Suppose $\operatorname{Cov}(u_s, u_t) = \sigma_u^2 \rho^{|s-t|}$, where $\sigma_u^2$ is the common error variance and $\rho$ is a number we will meet properly in Section 8.3. Define the **sample autocorrelation of the regressor at lag $k$** by $r_k = \sum_{t=1}^{n-k} (x_t - \bar x)(x_{t+k} - \bar x) / \mathrm{SST}_x$. Collecting the terms with $|s - t| = k$ (there are two such orderings for each $k \ge 1$) gives

$$
\operatorname{Var}(\hat\beta \mid x) = \frac{\sigma_u^2}{\mathrm{SST}_x}\Big(1 + 2\sum_{k=1}^{n-1} \rho^k r_k\Big).
$$

The conventional formula would give $\sigma_u^2/\mathrm{SST}_x$ if the software knew $\sigma_u^2$. It does not: it uses the residual variance $\hat\sigma^2$, and with serially correlated errors $\hat\sigma^2$ is biased too (usually downward when $\rho > 0$). That bias shrinks like $1/n$, so in a large sample the term in brackets is the factor by which the true variance exceeds the claimed variance. In a small sample the bias in $\hat\sigma^2$ can matter as much as the bracket, and Worked example 8.1 below computes both. The bracket is large and positive when both the errors *and* the regressor are positively autocorrelated, because then $\rho^k r_k > 0$ at many lags. For a regressor whose own autocorrelation decays like $r_k \approx \rho_x^k$, and a long sample, the sum is a geometric series and

$$
\text{variance factor} \approx \frac{1 + \rho\,\rho_x}{1 - \rho\,\rho_x}.
$$

The factor is an approximation for large samples and a regressor that behaves like an AR(1) itself; the exact bracket above is the formula we will use in calculations.

> **Worked example 8.1: five observations, by hand**
>
> Take $n = 5$ with regressor values $x = (-2, -1, 0, 1, 2)$, so $\bar x = 0$ and $\mathrm{SST}_x = 10$. Suppose the errors have $\sigma_u^2 = 1$ and $\rho = 0.5$.
>
> The regressor autocorrelations are $r_1 = (2 + 0 + 0 + 2)/10 = 0.4$, using the products $(-2)(-1) = 2$, $(-1)(0) = 0$, $0\cdot 1 = 0$, $1\cdot 2 = 2$. Likewise $r_2 = (0 - 1 + 0)/10 = -0.1$, $r_3 = (-2 - 2)/10 = -0.4$, $r_4 = (-4)/10 = -0.4$.
>
> The bracket is $1 + 2\big(0.5(0.4) + 0.25(-0.1) + 0.125(-0.4) + 0.0625(-0.4)\big) = 1 + 2(0.2 - 0.025 - 0.05 - 0.025) = 1 + 2(0.1) = 1.2$. Hence the true variance is $1.2/10 = 0.12$, not $1/10 = 0.10$.
>
> What does the software report? Its estimate is $\hat\sigma^2 = \mathrm{RSS}/(n - 2)$, and $E[\mathrm{RSS}] = \operatorname{tr}(\Omega) - \operatorname{tr}(P\Omega)$, where $\Omega$ is the $5\times 5$ matrix of error covariances $\rho^{|s-t|}$ and $P$ the projection (hat) matrix of the regression (the trace $\operatorname{tr}$ is the sum of diagonal entries). The reason in one line: the residual vector is $(I - P)u$, so $\mathrm{RSS} = u^{\top}(I-P)u = \sum_{s,t}(I-P)_{st}\,u_s u_t$, and taking expectations replaces each $u_su_t$ by $\Omega_{st}$, which gives $\sum_{s,t}(I-P)_{st}\Omega_{st} = \operatorname{tr}\big((I-P)\Omega\big)$ because both matrices are symmetric. Here $\operatorname{tr}(\Omega) = 5$. Because $\bar x = 0$, the constant column and the $x$ column are orthogonal, so $P = \tfrac15\mathbf 1\mathbf 1^{\top} + \tfrac1{10}xx^{\top}$ and $\operatorname{tr}(P\Omega) = 2.225 + 1.2 = 3.425$, the two parts being the constant column ($\tfrac15\sum_{s,t}\rho^{|s-t|} = 2.225$) and the $x$ column ($\tfrac1{10}\sum_{s,t} x_s x_t \rho^{|s-t|} = 1.2$). So $E[\mathrm{RSS}] = 1.575$, $E[\hat\sigma^2] = 1.575/3 = 0.525$, and the average reported variance is $0.525/10 = 0.0525$.
>
> The true variance $0.12$ is about $2.29$ times the reported $0.0525$. Reported standard errors are too small by a factor of about $\sqrt{2.29} = 1.51$, so $t$ statistics are inflated by the same factor. Of the factor $2.29$, only $1.2$ comes from the bracket; the rest ($1/0.525 \approx 1.90$) comes from $\hat\sigma^2$ underestimating $\sigma_u^2 = 1$, which is the small-sample effect mentioned above.

The direction of the bias is not universal. Flip the sign of $\rho$ in the example to $-0.5$: the bracket becomes $1 + 2(-0.5(0.4) + 0.25(-0.1) - 0.125(-0.4) + 0.0625(-0.4)) = 0.6$, the true variance is $0.06$, and the software reports on average $0.1325$. Now the reported standard error is too *large* and tests are conservative. (Exercise 10 shows the reverse subtlety: there the bracket is slightly *below* 1, yet the reported variance is still too small because $\hat\sigma^2$ is biased downward.) Positive autocorrelation in the errors with a smooth regressor is the common case in economic time series, which is why "standard errors too small" is the usual headline, but the sign of $\rho\, r_k$ decides, not a rule of thumb.

The interactive below computes these exact variances for any sample size and error autocorrelation and for three regressor patterns. Try the "alternating" regressor, which swings up and down each period: with positive $\rho$ the standard error is now *over*stated.

<!-- visual:i8-1 -->

With the defaults (thirty observations, a trend regressor $x_t = t$, $\rho = 0.7$) the true standard deviation of the slope is $0.0603$, while the software's standard error averages $0.0254$: the ratio is $2.37$. A nominal 95 percent confidence interval built from the printed standard error then covers the true slope only about 59 percent of the time (a normal approximation to the distribution of $\hat\beta$).

### What else is lost: Gauss–Markov

Chapter 3 proved that under the full list of assumptions OLS is BLUE, the best linear unbiased estimator. The proof used uncorrelated errors with equal variance. Without it, OLS is still linear and unbiased but in general there is a different linear unbiased estimator with smaller variance, obtained by using what we know about how the errors are correlated. ("In general" because for a few special regressor patterns the two estimators happen to coincide; for typical economic data they do not.) Section 8.4 constructs it.

> **Warning: strict exogeneity and lagged outcomes**
>
> Everything in this section assumes the regressors are unrelated to errors in all periods. If the regressor list contains the lagged outcome $y_{t-1}$ and the errors are serially correlated, then $y_{t-1}$ contains $u_{t-1}$, which is correlated with $u_t$. OLS is then *inconsistent*, not merely inefficient. This is an author-added caution, not a point made in the recitation; later sections apply only to regressors that satisfy strict exogeneity.

## 8.3 Autoregressive errors

### The real problem: a model for how errors remember

To correct for correlation we need a *model* of it. A completely free covariance between every pair of the $n$ errors has $n(n+1)/2$ parameters and can never be estimated from one sample. The recitation says the economist's usual simplification: serial correlation "usually involves some sort of autoregressive process", in which today's error is a weighted sum of the last few errors plus a new shock. Writing $\varepsilon_t$ for the new shock (we use $\varepsilon_t$ for the "innovation" and keep $u_t$ for the regression error), a $p$-th order autoregression is

$$
u_t = \sum_{j=1}^{p} \rho_j\, u_{t-j} + \varepsilon_t .
$$

The simplest member, and the one the recitation develops, is **first-order autoregression**, AR(1):

$$
u_t = \rho\, u_{t-1} + \varepsilon_t .
$$

Here $\rho$ (the Greek letter rho) is the **autocorrelation parameter**, and the innovations $\varepsilon_t$ have mean zero, constant variance $\sigma_\varepsilon^2$ and are uncorrelated with each other and with past $u$'s. Macroeconomists call the $\varepsilon_t$ "shocks": each period a fresh shock arrives, and the error carries over the fraction $\rho$ of what was there before.

An analogy: think of a bath that is being topped up with random cups of hot or cold water ($\varepsilon_t$) while a fraction $\rho$ of the temperature deviation from "comfortable" survives each minute. The analogy captures persistence; it fails because real shocks are not tiny and a bath has a physical reason for $\rho$ to lie below 1.

### Solving the recursion

Substitute the equation into itself repeatedly:

$$
u_t = \rho u_{t-1} + \varepsilon_t = \rho(\rho u_{t-2} + \varepsilon_{t-1}) + \varepsilon_t = \varepsilon_t + \rho\varepsilon_{t-1} + \rho^2 u_{t-2} = \cdots = \sum_{j=0}^{m-1} \rho^j \varepsilon_{t-j} + \rho^m u_{t-m}.
$$

The error today is the sum of all past shocks, each discounted by $\rho^j$ for its age $j$. That is how the model "remembers".

### The three cases the recitation asks about

The recitation poses a question: what processes are implied when $\rho < 1$, $\rho = 1$ and $\rho > 1$? The formula above answers it. (The recitation writes the inequalities for $\rho$ itself; negative values just make the sign alternate, and the key quantity is $|\rho|$.)

**$|\rho| < 1$: shocks fade.** The weight $\rho^m$ on the distant past goes to zero as $m$ grows, so (for a process that has been running a long time)

$$
u_t = \sum_{j=0}^{\infty} \rho^j \varepsilon_{t-j}.
$$

Because the shocks are uncorrelated with common variance $\sigma_\varepsilon^2$, the variance is a geometric series:

$$
\operatorname{Var}(u_t) = \sigma_\varepsilon^2 \sum_{j=0}^{\infty} \rho^{2j} = \frac{\sigma_\varepsilon^2}{1 - \rho^2} \equiv \sigma_u^2 .
$$

The same number comes quickly from the recursion itself: if the variance is the same in every period, taking the variance of $u_t = \rho u_{t-1} + \varepsilon_t$ gives $\sigma_u^2 = \rho^2 \sigma_u^2 + \sigma_\varepsilon^2$, hence $\sigma_u^2 = \sigma_\varepsilon^2/(1 - \rho^2)$. The process is **stationary**: its mean, variance and autocovariances do not drift with $t$.

> **Theorem 8.2 (autocovariances of a stationary AR(1))**
>
> If $|\rho| < 1$ and the process is stationary, then for every lag $k \ge 0$ we have $\operatorname{Cov}(u_t, u_{t-k}) = \rho^k \sigma_u^2$ and $\operatorname{Corr}(u_t, u_{t-k}) = \rho^k$.

**Proof.** Multiply $u_t = \rho u_{t-1} + \varepsilon_t$ by $u_{t-k}$ with $k \ge 1$ and take expectations: $E[u_t u_{t-k}] = \rho E[u_{t-1}u_{t-k}] + E[\varepsilon_t u_{t-k}]$. The last term is zero because the new shock $\varepsilon_t$ is uncorrelated with everything that happened before $t$. Writing $\gamma_k = E[u_t u_{t-k}]$ (the means are zero), we get $\gamma_k = \rho\,\gamma_{k-1}$. Applying this repeatedly, $\gamma_k = \rho^k \gamma_0 = \rho^k \sigma_u^2$. Dividing by the common variance gives the correlation. ∎

So the correlation between errors $k$ periods apart is $\rho^k$: it decays geometrically for $0 < \rho < 1$ and alternates in sign for $\rho < 0$. This is exactly the covariance pattern $\sigma_u^2\rho^{|s-t|}$ used in Section 8.2. A sanity check: with $\rho = 0.8$ and $\sigma_\varepsilon = 1$ the variance is $1/(1 - 0.64) = 2.778$; errors one period apart have covariance $2.222$ and correlation $0.8$; five periods apart the correlation is $0.8^5 = 0.328$.

**$\rho = 1$: shocks never fade.** Now $u_t = u_{t-1} + \varepsilon_t = u_0 + \varepsilon_1 + \cdots + \varepsilon_t$: a **random walk**. Every shock is permanent, and if the process starts at $u_0 = 0$ its variance $t\sigma_\varepsilon^2$ grows without bound, so it is not stationary and the formula $\sigma_\varepsilon^2/(1-\rho^2)$ does not apply (it would divide by zero). The errors wander; a regression on such errors can produce impressive-looking relationships between unrelated series. (That *spurious regression* warning is beyond the course; the course only asks what the case implies.) We will see below that quasi-differencing with $\rho = 1$ is exactly ordinary first differencing.

**$|\rho| > 1$: shocks explode.** Each shock is amplified: the weight on a shock $j$ periods old is $\rho^j$, which grows. With $u_0 = 0$ the variance is $\sigma_\varepsilon^2 (1 + \rho^2 + \cdots + \rho^{2(t-1)})$, growing geometrically. No stationary version built from past shocks exists. (Advanced texts note that the equation has a stationary solution written in terms of *future* shocks, but an error that depends on shocks that have not yet happened is not a sensible model here.) Such an error process says the unexplained part of $y$ drifts ever further from the regression line, which is rarely a sensible description of a stable relationship, so in practice we restrict attention to $|\rho| < 1$ and treat estimates near or above 1 as a warning that something else (a trend, a missing variable) is going on.

Figure 8.2 compares the three cases after a single shock of size 1 at $t = 0$.

<!-- visual:f8-2 -->

In the figure, the response for $\rho = 0.5$ is halved every period; for $\rho = 1$ it stays at 1 forever; for $\rho = 1.1$ it grows by 10 percent per period. Read the horizontal axis as time since the shock and the vertical axis as how much of that one shock is still in the error.

## 8.4 GLS by quasi-differencing

### The idea

Chapter 7 handled unequal variances by dividing each observation by something so that the transformed errors had equal variance, then ran OLS on the transformed data. Serial correlation allows the same trick, with a different transformation: instead of *dividing*, we *subtract a multiple of the previous observation*. The recitation puts it in one line: "we can subtract a multiple of observation $t-1$ from observation $t$".

Suppose, for now, that $\rho$ is known. The regression equation holds in every period, in particular in $t$ and $t-1$:

$$
\begin{aligned}
y_t &= \alpha + \beta x_t + u_t,\\
\rho\, y_{t-1} &= \rho\alpha + \rho\beta x_{t-1} + \rho\, u_{t-1}.
\end{aligned}
$$

Subtract the second line from the first. The errors combine into $u_t - \rho u_{t-1} = \varepsilon_t$, exactly the AR(1) innovation, which is well behaved:

$$
y_t - \rho\, y_{t-1} = \alpha(1 - \rho) + \beta\,(x_t - \rho\, x_{t-1}) + \varepsilon_t .
$$

Define the **quasi-differenced** variables $\tilde y_t = y_t - \rho y_{t-1}$ and $\tilde x_t = x_t - \rho x_{t-1}$. The word "quasi" is there because a true difference would subtract all of $x_{t-1}$, i.e. $\rho = 1$. The equation becomes

$$
\tilde y_t = (1 - \rho)\,\alpha + \beta\,\tilde x_t + \varepsilon_t, \qquad t = 2, \ldots, n .
$$

Two features matter. First, the error term is now $\varepsilon_t$: constant variance $\sigma_\varepsilon^2$ and no serial correlation, so this transformed equation satisfies every Gauss–Markov assumption. Second, the slope $\beta$ is *the same* slope as before, so we have not changed the question. The intercept has become $(1 - \rho)\alpha$: the "constant" column of the regression is now the number $1 - \rho$ in every row, not 1. (In the recitation this is the coefficient $(1-\rho)\alpha$ on the transformed constant.) If you run the regression with an ordinary intercept, the estimated intercept is $(1-\rho)\hat\alpha$ and you must divide by $1-\rho$ to recover $\hat\alpha$.

A sanity check with $\rho = 1$: then $\tilde y_t = y_t - y_{t-1}$, $\tilde x_t = x_t - x_{t-1}$, and the intercept $(1-\rho)\alpha$ is zero. The equation is the plain first-difference regression $\Delta y_t = \beta\,\Delta x_t + \varepsilon_t$, in which the constant has differenced away. First differencing is the right correction when errors are a random walk.

### Throwing away one observation, or not

The subtraction needs a previous period, so the transformed equation exists only for $t = 2, \ldots, n$: we lose the first observation. Running OLS on the remaining $n-1$ equations is the **Cochrane–Orcutt** estimator. The recitation (an aside labelled Prais–Winsten, "getting back the first observation") notes that for the estimator to be exactly BLUE one has to use the first observation too, "but it doesn't matter much".

How can the first observation be used? It has no predecessor, but we know its distribution: $u_1$ has variance $\sigma_u^2 = \sigma_\varepsilon^2/(1-\rho^2)$ rather than $\sigma_\varepsilon^2$. Multiply the whole first equation by $\sqrt{1 - \rho^2}$:

$$
\sqrt{1-\rho^2}\; y_1 = \sqrt{1-\rho^2}\,\alpha + \beta \sqrt{1-\rho^2}\; x_1 + \sqrt{1-\rho^2}\; u_1 .
$$

The new error has variance $(1-\rho^2)\cdot \sigma_\varepsilon^2/(1-\rho^2) = \sigma_\varepsilon^2$, the same as every $\varepsilon_t$ with $t \ge 2$. It is also uncorrelated with them: $\operatorname{Cov}(\sqrt{1-\rho^2}\,u_1,\; \varepsilon_t)$ for $t\ge 2$ is zero because $\varepsilon_t$ is a shock that arrives after $u_1$. And the transformed errors for $t \ge 2$ are uncorrelated with each other. So all $n$ transformed errors have the same variance and are uncorrelated. The **Prais–Winsten** estimator is OLS on these $n$ equations, with the first row $(\sqrt{1-\rho^2}\,y_1,\ \sqrt{1-\rho^2},\ \sqrt{1-\rho^2}\,x_1)$ and the rest as before.

> **Theorem 8.3 (GLS for AR(1) errors)**
>
> Suppose $u_t = \rho u_{t-1} + \varepsilon_t$ with $|\rho| < 1$, stationary, with $\rho$ known and the strict-exogeneity condition of Section 8.2 satisfied. Then the Prais–Winsten estimator (OLS on the $n$ transformed equations above) is the best linear unbiased estimator of $(\alpha, \beta)$ in the original model. The Cochrane–Orcutt estimator, which drops the first equation, has the same properties asymptotically (under the usual regularity conditions on the regressors).

**Proof sketch.** The transformed model has uncorrelated errors with constant variance and regressors that are fixed given $x$ (conditional on the $x$'s the transformation is a known linear map). The linear estimators of the original and the transformed model are the same set, because the transformation is invertible, so Chapter 3's Gauss–Markov theorem applied to the transformed model gives the result, exactly as for WLS in Chapter 7. The statement for Cochrane–Orcutt holds because the omitted first equation is a single observation out of $n$. ∎

The estimator is called **generalised least squares (GLS)**: least squares after transforming the model so that the errors have the standard structure. Its standard errors are valid as printed, because the transformed model satisfies the assumptions behind the usual formula.

> **Worked example 8.2: transforming a few observations**
>
> Let $\rho = 0.5$ and consider four observations $y = (10, 14, 15, 19)$, $x = (4, 8, 8, 12)$.
>
> Cochrane–Orcutt keeps $t = 2, 3, 4$. For each, $\tilde y_t = y_t - 0.5\,y_{t-1}$: $\tilde y_2 = 14 - 5 = 9$, $\tilde y_3 = 15 - 7 = 8$, $\tilde y_4 = 19 - 7.5 = 11.5$. Similarly $\tilde x_2 = 8 - 2 = 6$, $\tilde x_3 = 8 - 4 = 4$, $\tilde x_4 = 12 - 4 = 8$. The constant column is $1 - \rho = 0.5$ in every row.
>
> Prais–Winsten adds a first row multiplied by $\sqrt{1 - 0.25} = 0.8660$: $\tilde y_1 = 8.660$, $\tilde x_1 = 3.464$, constant column $0.8660$. The first row has a constant column different from the others, so the intercept column is not constant: that is part of the correct transformation, and software that "just differences" and keeps an ordinary intercept in the first row does not reproduce the estimator.

## 8.5 Feasible GLS: estimating $\rho$

In practice $\rho$ is unknown. The remedy is the same one the recitation used for heteroskedasticity: replace the unknown by an estimate. The key fact (stated in the recitation) is that OLS stays consistent under serial correlation, so OLS residuals are close to the true errors in a large sample, and we can learn $\rho$ from them. Using the estimate $\hat\rho$ in place of $\rho$ gives **feasible GLS (FGLS)**. The recipe, step by step:

1. Run the ordinary OLS regression of $y_t$ on a constant and $x_t$ and collect the residuals $\hat u_t = y_t - \hat\alpha - \hat\beta x_t$.
2. Regress $\hat u_t$ on $\hat u_{t-1}$ (for $t = 2, \ldots, n$) by OLS, with no intercept, and call the slope $\hat\rho$:
$$
\hat\rho = \frac{\sum_{t=2}^{n} \hat u_t\, \hat u_{t-1}}{\sum_{t=2}^{n} \hat u_{t-1}^{\,2}} .
$$
3. Use $\hat\rho$ to construct $\tilde y_t = y_t - \hat\rho\, y_{t-1}$ and $\tilde x_t = x_t - \hat\rho\, x_{t-1}$.
4. Run OLS of $\tilde y_t$ on a constant column $(1 - \hat\rho)$ and $\tilde x_t$. The coefficient on the first is $\alpha$, the coefficient on the second is $\beta$, and the printed standard errors are the ones to use.

Why is the no-intercept regression in step 2 the right one? The AR(1) equation $u_t = \rho u_{t-1} + \varepsilon_t$ has no intercept, and OLS residuals (from a regression that contains a constant) average exactly zero, so adding one would change the estimate very little. Why is $\hat\rho$ a consistent estimate? The residual is $\hat u_t = u_t - (\hat\alpha - \alpha) - (\hat\beta - \beta)x_t$, and the last two terms go to zero as $n$ grows because OLS is consistent (Theorem 8.1 and its large-sample counterpart). So $\hat u_t \to u_t$ and the regression of $\hat u_t$ on $\hat u_{t-1}$ approaches the regression of $u_t$ on $u_{t-1}$, whose slope is $\rho$. With the estimated $\rho$, the recitation states the payoff: FGLS "will be asymptotically efficient, and the standard errors you get will be valid".

### A complete worked example

The table gives fifteen invented annual observations (author-created data, generated for this chapter from a model with true $\alpha = 3$, $\beta = 0.6$ and AR(1) errors with $\rho = 0.7$; the numbers below are computed from the rounded data shown). Think of $x_t$ as income and $y_t$ as consumption in some units.

| $t$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $x_t$ | 9.1 | 10.0 | 11.3 | 14.4 | 12.4 | 13.3 | 15.0 | 18.5 | 15.8 | 17.0 | 19.1 | 19.8 | 21.0 | 20.3 | 20.6 |
| $y_t$ | 6.6 | 8.0 | 8.9 | 11.4 | 10.3 | 12.3 | 13.5 | 15.3 | 13.4 | 13.3 | 14.2 | 14.3 | 16.7 | 15.8 | 15.2 |

> **Worked example 8.3: OLS, then one round of FGLS**
>
> **Step 1 (OLS).** Regression of $y$ on $x$ gives $\hat\alpha = 1.2523$, $\hat\beta = 0.7172$, with residual standard error $\hat\sigma = 0.8923$ and conventional standard errors $0.9698$ (intercept) and $0.0595$ (slope). The fifteen residuals are $-1.179, -0.425, -0.457, -0.181, 0.154, 1.509, 1.489, 0.779, 0.815, -0.145, -0.752, -1.154, 0.386, -0.012, -0.827$. They come in runs: four negatives, then five positives, then three negatives, one positive and two negatives.
>
> **Step 2 (estimate $\rho$).** $\sum_{t=2}^{15} \hat u_t\hat u_{t-1} = 5.4410$ and $\sum_{t=2}^{15}\hat u_{t-1}^2 = 9.6659$, so $\hat\rho = 5.4410/9.6659 = 0.5629$.
>
> **Steps 3 and 4 (Cochrane–Orcutt, dropping observation 1).** Construct $\tilde y_t = y_t - 0.5629\,y_{t-1}$ and $\tilde x_t = x_t - 0.5629\,x_{t-1}$ for $t = 2,\ldots,15$ and regress. The result: slope $\hat\beta = 0.6013$ with standard error $0.0938$ and intercept $\hat\alpha = 3.3841$ (standard error $1.679$); here the regressor on the constant is the column $1 - \hat\rho = 0.4371$, so its coefficient is $\hat\alpha$ itself.
>
> **Prais–Winsten (keeping observation 1).** With the first row scaled by $\sqrt{1 - 0.5629^2} = 0.8265$: slope $\hat\beta = 0.7187$, standard error $0.0776$; intercept $\hat\alpha = 1.0822$, standard error $1.280$.

Look at what moved. The slope's standard error is $0.0595$ under OLS but $0.0938$ (Cochrane–Orcutt) or $0.0776$ (Prais–Winsten) after correcting for the dependence: the OLS standard error was too small, as Section 8.2 predicts for a trending regressor and positively autocorrelated errors. The slope estimate itself moved too, from $0.717$ to $0.601$ under Cochrane–Orcutt but hardly at all under Prais–Winsten ($0.719$). In a sample of fifteen with a trending regressor, the first observation carries a lot of information about the level of the line, and the recitation's remark that keeping it "doesn't matter much" is an asymptotic statement: it is not safe to rely on in a sample this small. (The data were generated with $\beta = 0.6$, but a single sample cannot show which estimator is better in general; that would take a simulation.)

## 8.6 Iterating

The one-round estimate of $\rho$ came from OLS residuals, which are consistent but noisy in small samples; the recitation warns that "in small samples, however, you could end up with very inefficient estimates of $\rho$". Once we have better coefficients we can re-estimate $\rho$ and repeat. The procedure is:

1. Run steps 1 to 4 of Section 8.5 and collect $\hat\rho$ together with the coefficients $\hat\alpha, \hat\beta$.
2. Use those coefficients to compute the residuals of the *original* equation, $\hat u_t = y_t - \hat\alpha - \hat\beta x_t$.
3. Re-estimate $\rho$ by regressing $\hat u_t$ on $\hat u_{t-1}$, and redo the quasi-differenced regression with the new $\hat\rho$.
4. Repeat until $\hat\rho$ and the coefficients stop changing appreciably.

> **Warning: use residuals from the original equation**
>
> The recitation is explicit: do not collect the residuals from the transformed regression, "as those are estimates of $\varepsilon_t$ and not $u_t$". The transformed regression's residuals estimate the innovations $\varepsilon_t = u_t - \rho u_{t-1}$, which are by construction (approximately) *not* autocorrelated once $\hat\rho$ is close to $\rho$. Regressing them on their own lag measures only the autocorrelation *left over* after quasi-differencing with the current $\hat\rho$: it is near zero when $\hat\rho$ is already about right, whatever the true $\rho$ is, and in general it is not an estimate of $\rho$ at all. Plugging it in as the next $\hat\rho$ would throw the estimate away (pulling it toward zero, i.e. back toward OLS) instead of refining it. The autocorrelation lives in $u_t$, so the residuals that estimate it are $y_t - \hat\alpha - \hat\beta x_t$, computed on the original, untransformed variables.

> **Worked example 8.4: iterating on the worked-example data**
>
> Start with Cochrane–Orcutt from Worked example 8.3: $\hat\rho_0 = 0.5629$ gives $(\hat\alpha, \hat\beta) = (3.3841, 0.6013)$. Compute the original-equation residuals $y_t - 3.3841 - 0.6013\,x_t$ and regress each on its lag: $\hat\rho_1 = 0.5534$. Redoing the quasi-difference with $0.5534$ gives $(3.3587, 0.6024)$ and a new estimate $\hat\rho_2 = 0.5522$; then $(3.3554, 0.6026)$ and $\hat\rho_3 = 0.5521$. The estimates settle at $\hat\rho = 0.5521$, $\hat\alpha = 3.355$ ($\mathrm{se} = 1.653$) and $\hat\beta = 0.6026$ ($\mathrm{se} = 0.0926$), with the coefficients stable to four decimals after about four to six rounds. Iterating the Prais–Winsten version converges to $\hat\rho = 0.5967$, $\hat\beta = 0.7179$ (se $0.0797$), $\hat\alpha = 1.077$ (se $1.319$).
>
> Both iterations converge quickly because the $\rho$ estimate barely moves, and each converges to a *different* answer because they use different information about the first observation. Convergence tells you the iteration is stable, not that either estimate is correct.

The interactive lets you step through the Cochrane–Orcutt and Prais–Winsten iterations on this table and watch $\hat\rho$, the slope and its standard error settle.

<!-- visual:i8-2 -->

The recitation notes that SAS does all of this in one command, an iterated quasi-differenced fit that keeps the first observation, with an option controlling the order of the autoregression. Allowing higher-order processes (the $p$ lags of Section 8.3) follows the same pattern: regress the residuals on $p$ of their lags and quasi-difference with all $p$ estimated coefficients.

## 8.7 Detecting serial correlation

### The simplest test: look at $\hat\rho$

Before correcting we should ask whether there is a problem. The step-2 regression already measures it. The recitation's "very simple strategy for testing for serial correlation: check the magnitude and significance level of your estimated $\rho$". Large $|\hat\rho|$ and a large $t$ statistic on $\hat\rho$ point to autocorrelation.

For the worked-example data, the step-2 regression has residual variance $\hat\sigma_\nu^2 = \sum (\hat u_t - \hat\rho\hat u_{t-1})^2/(n-2)$ and standard error $\mathrm{se}(\hat\rho) = \sqrt{\hat\sigma_\nu^2 / \sum\hat u_{t-1}^2}$. This gives $\mathrm{se}(\hat\rho) = 0.2166$ and $t = 0.5629/0.2166 = 2.60$, which exceeds the usual two-sided 5 percent critical value of about 2.16 for 13 degrees of freedom. The test is only an approximation: the residuals are not the true errors, and when the regressors include lagged outcomes it is unreliable. But it is simple, interpretable (it is an estimate of the very parameter we care about), and works for higher-order models too by testing several lagged residuals jointly.

### The Durbin–Watson statistic

Time-series economists often prefer, in the recitation's words, "the sophisticated-yet-unintuitive Durbin–Watson statistic". With OLS residuals $\hat u_t$ it is

$$
\mathrm{DW} = \frac{\sum_{t=2}^{n} (\hat u_t - \hat u_{t-1})^2}{\sum_{t=1}^{n} \hat u_t^{\,2}} .
$$

It compares the size of *changes* in the residual to the size of the residual itself. If the residuals persist (large positive followed by large positive), consecutive differences are small and DW is small. If they bounce up and down, differences are large and DW is large.

The link to $\hat\rho$ is an algebraic identity. Expand the square in the numerator:

$$
\sum_{t=2}^{n} (\hat u_t - \hat u_{t-1})^2 = \sum_{t=2}^{n} \hat u_t^2 + \sum_{t=2}^{n} \hat u_{t-1}^2 - 2\sum_{t=2}^{n} \hat u_t \hat u_{t-1} .
$$

The first sum is $\sum_{t=1}^n \hat u_t^2 - \hat u_1^2$ and the second is $\sum_{t=1}^{n} \hat u_t^2 - \hat u_n^2$, so with $S = \sum_{t=1}^n \hat u_t^2$,

$$
\mathrm{DW} = \frac{2S - \hat u_1^2 - \hat u_n^2 - 2\sum_{t=2}^n \hat u_t\hat u_{t-1}}{S} = 2 - \frac{\hat u_1^2 + \hat u_n^2}{S} - 2\,\frac{\sum_{t=2}^{n}\hat u_t\hat u_{t-1}}{S} .
$$

For large $n$ the two end terms are negligible relative to $S$, and $\sum_{t=2}^n\hat u_t\hat u_{t-1}/S \approx \hat\rho$ (the numerator is the same sum as in step 2 and the denominator differs from $\sum\hat u_{t-1}^2$ by one term). Therefore

$$
\boxed{\ \mathrm{DW} \approx 2\,(1 - \hat\rho)\ }.
$$

This is the recitation's relation, "more or less a transform of $\hat\rho$". Reading it: if $\hat\rho = 0$ then $\mathrm{DW} \approx 2$; if $\hat\rho$ is near $1$ then DW is near $0$; if $\hat\rho$ is near $-1$ then DW is near $4$. Because $(a - b)^2 \le 2a^2 + 2b^2$, the numerator never exceeds $4S$, so $0 \le \mathrm{DW} \le 4$ always (Exercise 7).

Figure 8.3 draws the relation and the decision regions we are about to describe.

<!-- visual:f8-3 -->

> **Worked example 8.5: the statistic on the worked-example residuals**
>
> For the fifteen OLS residuals of Worked example 8.3, the sum of squared changes is $7.7440$ and $S = 10.3505$. So $\mathrm{DW} = 7.7440/10.3505 = 0.7482$. The approximation gives $2(1 - 0.5629) = 0.8742$. They differ by $0.126$ for two small-sample reasons. The end terms in the identity are $\hat u_1^2 + \hat u_{15}^2 = 1.3903 + 0.6846 = 2.0749$, which is $2.0749/10.3505 = 0.2005$ of $S$. And the cross-product ratio $\sum\hat u_t\hat u_{t-1}/S = 5.4410/10.3505 = 0.5257$ is smaller than $\hat\rho = 0.5629$ because $S$ contains two more squares than the denominator of $\hat\rho$. Check the exact identity: $2 - 0.2005 - 2(0.5257) = 2 - 0.2005 - 1.0514 = 0.7481$, which matches $0.7482$ up to rounding (the exact value is $0.74818$).

### The decision rule and the inconclusive region

Under the null hypothesis $H_0: \rho = 0$ (no serial correlation), DW is near 2. We reject for values far from 2, in the direction of the alternative. A caution about the wording in the recitation: it says "we can reject serially uncorrelated errors if the DW statistic is close enough to 2". Read literally, this is backwards, since $\mathrm{DW} = 2$ corresponds to $\hat\rho = 0$, no autocorrelation. I treat it as a slip for "not close enough to 2", which is what the relation $\mathrm{DW} \approx 2(1-\hat\rho)$ and the next sentence of the recitation (about a range where we cannot decide) imply.

The recitation adds the "annoying" feature of DW: "there is a range of values for the DW statistic where we can neither reject or fail to reject", because "the underlying distribution changes based on the values of the regressors". The reason is that the distribution of DW under $H_0$ depends on the actual $x$ values (the residuals $\hat u_t$ are linear combinations of the errors with weights that depend on $x$). Durbin and Watson found that for any regressors the distribution lies between that of two **bounds**, whose critical values are tabulated by sample size $n$ and number of regressors $k$ (excluding the constant): a lower bound $d_L$ and an upper bound $d_U$. For the one-sided test of $H_0: \rho = 0$ against $H_1: \rho > 0$:

- if $\mathrm{DW} < d_L$, reject $H_0$: evidence of positive serial correlation;
- if $\mathrm{DW} > d_U$, do not reject $H_0$;
- if $d_L \le \mathrm{DW} \le d_U$, the test is inconclusive.

For negative autocorrelation, apply the same rule to $4 - \mathrm{DW}$: reject if $\mathrm{DW} > 4 - d_L$, do not reject if $\mathrm{DW} < 4 - d_U$, and the test is inconclusive in between. For $n = 15$ and one regressor, the published 5 percent bounds (Durbin and Watson's tables, in standard textbooks; see the Sources) are $d_L = 1.08$ and $d_U = 1.36$. So the regions are: reject (positive) for DW below $1.08$; inconclusive from $1.08$ to $1.36$; no rejection from $1.36$ to $2.64$; inconclusive from $2.64$ to $2.92$; reject (negative) above $2.92$.

For the worked example, $\mathrm{DW} = 0.748 < 1.08$, so we reject the null of no positive serial correlation at the 5 percent level. This agrees with the $t$ test on $\hat\rho$ ($t = 2.60$). The two agree here; they need not in general, and neither guards against a wrong functional form.

> **Warning: what DW needs**
>
> The tabulated bounds assume a regression that includes a constant, non-random (strictly exogenous) regressors, and AR(1) errors as the alternative. With a lagged outcome among the regressors, DW is biased toward 2 and can miss serious autocorrelation (alternatives such as Durbin's $h$ test exist but are beyond the course). Also, as a rule, DW tests first-order correlation only; an autocorrelation at lag 4 in quarterly data may slip through.

## 8.8 The lazy route: Newey–West standard errors

The recitation offers two answers to "how to deal with standard errors under serial correlation?". The second is to model the correlation (Sections 8.4 to 8.6). The first is to "punt": use **Newey–West standard errors**, "robust to both heteroskedasticity and autocorrelation", available in Stata through a command called `newey` (the recitation says it cannot be done in SAS). They keep the OLS coefficients, which are unbiased, and repair only the standard error. This is the analogue of the heteroskedasticity-robust standard errors of Chapter 7. The recitation does not give the formula; what follows is the standard construction, flagged as **beyond the course**.

For the slope, the true variance is $\sum_s\sum_t c_s c_t E[u_su_t]$ (Section 8.2). Replace the unknown $E[u_su_t]$ by the products of residuals $\hat u_s\hat u_t$, but only for pairs within $L$ periods of each other, and down-weight the farther pairs. With the "score" $s_t = (x_t - \bar x)\hat u_t$ (so $\hat\beta - \beta \approx \sum s_t/\mathrm{SST}_x$ in the sense of the proof of Theorem 8.1),

$$
\widehat{\operatorname{Var}}_{NW}(\hat\beta) = \frac{1}{\mathrm{SST}_x^{2}}\Big(\sum_{t=1}^{n} s_t^2 + 2\sum_{\ell=1}^{L} w_\ell \sum_{t=\ell+1}^{n} s_t\, s_{t-\ell}\Big), \qquad w_\ell = 1 - \frac{\ell}{L+1}.
$$

With $L = 0$ the formula is the heteroskedasticity-robust (White) variance. Larger $L$ lets autocorrelation up to lag $L$ in. The linear weights $w_\ell$ (the Bartlett weights) shrink to zero as $\ell$ approaches $L + 1$, which guarantees that the estimated variance is never negative. The truncation lag $L$ is chosen by the user; a common rule grows $L$ slowly with the sample size.

For the worked-example data, the OLS slope standard error is $0.0595$. The Newey–West versions are $0.0527$ for $L = 0$, $0.0584$ for $L = 1$, $0.0597$ for $L = 2$ and $0.0608$ for $L = 3$. The corrections barely lift the standard error, far less than the Section 8.5 FGLS value $0.0938$. This is not a flaw in the method: it relies on large-sample arguments and fifteen observations is far too few for it (the formula must estimate several autocovariances from a handful of products). It is consistent when $L$ grows suitably with $n$, so with a long sample it moves toward the exact factor of Section 8.2, although with strongly persistent errors and regressors it can still understate the variance in samples of moderate size. The trade-off between the two routes is the same as for heteroskedasticity: robust errors need no model but are noisier in small samples; FGLS is more efficient if the AR(1) model is right and can mislead if it is wrong. The recitation says it plainly: the correction "will only be as good as the error model you use".

## 8.9 The common-factor restriction

The syllabus for this lecture lists a "common-factor restriction" alongside quasi-differencing. The retained materials give the topic only as a title, so this section is the author's account of the standard result, with the algebra shown in full.

Quasi-differencing turned the static equation with AR(1) errors into

$$
y_t = \alpha(1 - \rho) + \rho\, y_{t-1} + \beta\, x_t - \rho\beta\, x_{t-1} + \varepsilon_t .
$$

This is a *dynamic* regression: $y_t$ depends on its own past and on current and past $x$. Write it with free coefficients,

$$
y_t = \pi_0 + \pi_1 y_{t-1} + \pi_2 x_t + \pi_3 x_{t-1} + \varepsilon_t .
$$

The AR(1)-errors model is the special case

$$
\pi_1 = \rho, \qquad \pi_2 = \beta, \qquad \pi_3 = -\rho\beta, \qquad\text{so that}\qquad \pi_3 = -\pi_1\pi_2 .
$$

The last equality is the **common-factor restriction**. The name comes from lag polynomials: write $L$ for the operator that shifts a series back one period ($L y_t = y_{t-1}$). Then the model says $(1 - \rho L)\,y_t = (1 - \rho L)\,\beta x_t + \text{constant} + \varepsilon_t$: the *same* factor $(1 - \rho L)$ multiplies both $y_t$ and $\beta x_t$. A static regression with AR(1) errors is a dynamic regression whose $y$-polynomial and $x$-polynomial share a common factor.

> **Worked example 8.6: the restriction in numbers**
>
> Take $\alpha = 2$, $\beta = 3$, $\rho = 0.5$. The dynamic form has $\pi_0 = \alpha(1-\rho) = 1$, $\pi_1 = 0.5$, $\pi_2 = 3$, $\pi_3 = -\rho\beta = -1.5$. Check: $-\pi_1\pi_2 = -0.5\times 3 = -1.5 = \pi_3$.
>
> Suppose a researcher fits the unrestricted dynamic regression and obtains $(\hat\pi_1, \hat\pi_2, \hat\pi_3) = (0.62, 2.80, -1.74)$. Then $-\hat\pi_1\hat\pi_2 = -1.736$, very close to $\hat\pi_3 = -1.74$: the restriction is consistent with the data. If instead the fit were $(0.50, 3.00, 0.40)$, then $-\hat\pi_1\hat\pi_2 = -1.50$ is far from $0.40$, and the AR(1)-errors model fails.

Why does it matter? Serial correlation in the residuals of a static regression is often a symptom of *omitted dynamics*, such as the real effect of last year's income on this year's consumption, rather than a genuine feature of the error. If the true relation includes $x_{t-1}$ or $y_{t-1}$ with coefficients that violate $\pi_3 = -\pi_1\pi_2$, then FGLS imposes a false restriction, and a model "corrected" for autocorrelation can be worse than one that simply included the missing lags. The restriction can be tested: estimate the unrestricted dynamic regression, estimate the restricted one by non-linear least squares or iterated FGLS, and compare (for example with a Wald test of $\pi_3 + \pi_1\pi_2 = 0$ based on the delta method). The test machinery itself is beyond what the course materials retained, but the practical lesson is the key one: a significant $\hat\rho$ or a low DW says *something* is serially dependent; it does not tell you the dependence belongs to the error.

## 8.10 Serial correlation in applied work

Problem Set V (the Krueger replication) asks, in its "Explore variations" section, whether serial correlation is an issue in the wage regressions of Table II and whether heteroskedasticity is, and asks for regular and heteroskedasticity-consistent standard errors for columns 1 and 4. A way to reason about "serial correlation" in that question, using this chapter's tools, is as follows (this is the author's reasoning, not a solution from the course). Serial correlation is a statement about the ordering of observations in time. When each row is a different worker interviewed in a single survey, there is no natural time order and the chapter's autoregressive model has nothing to attach to. Dependence between observations can still arise (workers in the same firm, industry or region share unobserved influences), but then the relevant correction is to group the observations, not to lag them; and heteroskedasticity is plausible for wage regressions, which is why the problem set asks for robust standard errors. In a panel or time series, by contrast, this chapter is the first thing to check.

A short checklist for time-series regressions, collecting the chapter:

1. Plot the OLS residuals against time. Runs of the same sign are a visual DW test.
2. Compute $\hat\rho$ and its $t$ statistic, and the Durbin–Watson statistic. Compare DW with the tabulated $d_L$ and $d_U$ for your $n$ and $k$.
3. If autocorrelation is present, first ask whether the model is missing lags (Section 8.9).
4. Either correct the standard errors (Newey–West) and keep the OLS estimate, or model the error (FGLS/Prais–Winsten, iterated) if you trust the AR(1) specification.
5. State which you did, and report the standard errors that go with it.

## 8.11 Exercises

1. **(Concept)** In the model $y_t = \alpha + \beta x_t + u_t$ the errors are serially correlated with $\operatorname{Cov}(u_s, u_t) = \sigma_u^2\rho^{|s-t|}$, and $E[u_t \mid x_1,\ldots,x_n] = 0$. For each statement say whether it is true or false and why: (a) OLS is unbiased; (b) OLS is consistent; (c) OLS is BLUE; (d) the standard error printed by the regression program is a correct estimate of the standard deviation of $\hat\beta$; (e) the printed $t$ statistics are too large if $\rho > 0$ and the regressor is smooth.
2. **(Computation)** An AR(1) error has $\rho = 0.6$ and innovation standard deviation $\sigma_\varepsilon = 2$. Find $\operatorname{Var}(u_t)$, $\operatorname{Cov}(u_t, u_{t-1})$, $\operatorname{Cov}(u_t, u_{t-3})$ and $\operatorname{Corr}(u_t, u_{t-4})$.
3. **(Concept and computation)** Start an AR(1) process at $u_0 = 0$. For $\rho = 0.5$, $\rho = 1$ and $\rho = 1.1$: (a) find $u_1, \ldots, u_4$ for the particular shock sequence $\varepsilon_1 = 1$, $\varepsilon_t = 0$ for $t \ge 2$; (b) now treat the $\varepsilon_t$ as random, uncorrelated, each with variance 1, and find $\operatorname{Var}(u_4)$. Compare $\operatorname{Var}(u_4)$ for $\rho = 0.5$ with the stationary variance $1/(1-\rho^2)$.
4. **(Computation)** With $\rho = 0.6$ and data $y = (5, 8, 9, 12)$, $x = (1, 3, 4, 6)$, write down the Cochrane–Orcutt transformed rows $(\tilde y_t, \text{constant}, \tilde x_t)$ for $t = 2, 3, 4$, and the extra Prais–Winsten first row.
5. **(Proof)** Prove, using the substitution $u_t = \sum_{j=0}^{k-1}\rho^j\varepsilon_{t-j} + \rho^k u_{t-k}$ rather than the recursion for covariances, that $\operatorname{Cov}(u_t, u_{t-k}) = \rho^k\sigma_u^2$ for a stationary AR(1) process.
6. **(Computation)** Five OLS residuals (from a regression with a constant) are $\hat u = (0.8, 0.5, -0.2, -0.7, -0.4)$. Compute $\hat\rho$ from the step-2 regression, compute DW, and compare DW with $2(1 - \hat\rho)$. Use the exact identity to explain the gap.
7. **(Proof)** Prove the exact identity $\mathrm{DW} = 2 - (\hat u_1^2 + \hat u_n^2)/S - 2\sum_{t=2}^n \hat u_t\hat u_{t-1}/S$ with $S = \sum_{t=1}^n\hat u_t^2$, and prove $0 \le \mathrm{DW} \le 4$.
8. **(Application)** For $n = 15$ observations and one regressor, the 5 percent Durbin–Watson bounds are $d_L = 1.08$ and $d_U = 1.36$. For each of $\mathrm{DW} = 0.80$, $1.20$, $1.90$ and $3.00$ give the approximate $\hat\rho$ and the test conclusion.
9. **(Proof)** For a stationary AR(1) with $|\rho| < 1$ define $w_1 = \sqrt{1-\rho^2}\,u_1$ and $w_t = u_t - \rho u_{t-1}$ for $t \ge 2$. Prove that $w_1, \ldots, w_n$ all have variance $\sigma_\varepsilon^2$ and are uncorrelated. Check numerically with $\rho = 0.6$ and $\sigma_\varepsilon = 1$ that $\operatorname{Var}(w_1) = 1$.
10. **(Computation)** Let $n = 4$, $x = (-3, -1, 1, 3)$, $\sigma_u^2 = 1$ and $\rho = 0.5$. Compute (a) the lag autocorrelations $r_1, r_2, r_3$ of the regressor, (b) the true $\operatorname{Var}(\hat\beta)$, (c) the expected value of the variance the program reports, using $E[\mathrm{RSS}] = \operatorname{tr}(\Omega) - \operatorname{tr}(P\Omega)$, and (d) the ratio of true to reported variance.
11. **(Concept)** In the iterative FGLS procedure, a student re-estimates $\rho$ each round by regressing the residuals of the *transformed* regression on their own lag. Explain why this gives a misleading answer, and say which residuals should be used.
12. **(Computation)** Use $\hat\rho = 0.5$ and the data $x = (2, 4, 6, 8, 10)$, $y = (3, 5, 6, 9, 10)$. Compute the Cochrane–Orcutt estimates of the slope and intercept of the original equation, and compare them with plain OLS.
13. **(Computation and concept)** For $\alpha = 4$, $\beta = 2$, $\rho = 0.6$ write the dynamic form $y_t = \pi_0 + \pi_1y_{t-1} + \pi_2x_t + \pi_3x_{t-1} + \varepsilon_t$ and give all four coefficients. A researcher estimates the unrestricted regression twice and gets $(\hat\pi_1, \hat\pi_2, \hat\pi_3) = (0.55, 2.10, -1.10)$ and $(0.60, 2.00, 0.50)$. Which is consistent with the common-factor restriction? What does a failure imply?
14. **(Computation)** Newey–West by hand. A regression has demeaned regressor $x = (-5, -3, -1, 1, 3, 5)$ and residuals $\hat u = (1, 0.5, -0.5, -1, -0.5, 0.5)$ (treat them as given). Compute the slope's robust standard error with $L = 0$ and with $L = 1$ (Bartlett weight $w_1 = 1/2$), using the formula of Section 8.8.
15. **(Application)** A paper reports $\hat\beta = 0.10$ with printed standard error $0.02$ ($t = 5$) from $n = 40$ annual observations. The authors' Durbin–Watson statistic is $0.70$, and the regressor has autocorrelation about $0.9$. Use $\mathrm{DW} \approx 2(1-\hat\rho)$ and the approximate variance factor of Section 8.2 to estimate a corrected standard error and $t$ statistic. What caveats apply?
16. **(Computation)** Continue Exercise 12 by one iteration. (a) Compute the residuals of the *original* equation at the Cochrane–Orcutt estimates and the new $\hat\rho$. (b) Compute also the residuals of the *transformed* equation and the autoregression coefficient obtained from them, and comment.

### Solutions

> **Solution 8.1**
>
> (a) True. Theorem 8.1 uses only $E[u_t \mid x] = 0$ and never the covariances. (b) True, for the same reason plus the usual large-sample conditions: $\hat\beta - \beta = \sum_t(x_t - \bar x)u_t/\mathrm{SST}_x$ converges to zero when the regressor has enough variation and the serial dependence dies out. (c) False. The Gauss–Markov proof needs uncorrelated errors; when $\rho \ne 0$ the GLS estimator of Section 8.4 is BLUE and in general has strictly smaller variance (the two coincide only for special regressor patterns). (d) False. The program computes $\hat\sigma^2/\mathrm{SST}_x$, which treats the off-diagonal covariance terms as zero; the true variance is $(\sigma_u^2/\mathrm{SST}_x)(1 + 2\sum_k\rho^kr_k)$, which differs from it. (e) True in the situation described: with $\rho > 0$ and a smooth regressor (positive $r_k$), the bracket exceeds 1, so the printed standard errors are too small and $t$ statistics too large. For a regressor that alternates in sign, the effect reverses.

> **Solution 8.2**
>
> $\operatorname{Var}(u_t) = \sigma_\varepsilon^2/(1 - \rho^2) = 4/(1 - 0.36) = 4/0.64 = 6.25$. Then $\operatorname{Cov}(u_t, u_{t-1}) = 0.6\times 6.25 = 3.75$ and $\operatorname{Cov}(u_t, u_{t-3}) = 0.6^3\times 6.25 = 0.216\times 6.25 = 1.35$. The correlation at lag 4 is $0.6^4 = 0.1296$. Check: $\operatorname{Corr}(u_t, u_{t-1}) = 3.75/6.25 = 0.6 = \rho$.

> **Solution 8.3**
>
> With $u_0 = 0$ and a single shock of size 1 at $t = 1$, $u_t = \rho^{t-1}$ for $t \ge 1$. For $\rho = 0.5$: $u = (1, 0.5, 0.25, 0.125)$. For $\rho = 1$: $u = (1, 1, 1, 1)$, the shock is permanent. For $\rho = 1.1$: $u = (1, 1.1, 1.21, 1.331)$.
>
> With every $\varepsilon_t$ of variance 1, $\operatorname{Var}(u_4) = 1 + \rho^2 + \rho^4 + \rho^6$, since $u_4 = \sum_{j=0}^{3}\rho^j\varepsilon_{4-j}$. For $\rho = 0.5$ this is $1 + 0.25 + 0.0625 + 0.015625 = 1.328125$. For $\rho = 1$ it is $4$. For $\rho = 1.1$ it is $1 + 1.21 + 1.4641 + 1.771561 = 5.445661$. The stationary variance for $\rho = 0.5$ is $1/0.75 = 1.3333$, very close to $1.328125$ already at $t = 4$: the start-up effect has almost faded. For $\rho = 1$ and $\rho = 1.1$ the variance keeps growing and there is no stationary limit.

> **Solution 8.4**
>
> Constant column: $1 - \rho = 0.4$. Rows $(\tilde y_t, \text{constant}, \tilde x_t)$: $t = 2$: $\tilde y = 8 - 0.6(5) = 5$, $\tilde x = 3 - 0.6(1) = 2.4$. $t = 3$: $\tilde y = 9 - 0.6(8) = 4.2$, $\tilde x = 4 - 0.6(3) = 2.2$. $t = 4$: $\tilde y = 12 - 0.6(9) = 6.6$, $\tilde x = 6 - 0.6(4) = 3.6$. So the rows are $(5, 0.4, 2.4)$, $(4.2, 0.4, 2.2)$ and $(6.6, 0.4, 3.6)$.
>
> The Prais–Winsten first row is multiplied by $\sqrt{1 - 0.36} = 0.8$: $(0.8\cdot 5, 0.8, 0.8\cdot 1) = (4, 0.8, 0.8)$.

> **Solution 8.5**
>
> Repeated substitution gives $u_t = \sum_{j=0}^{k-1}\rho^j\varepsilon_{t-j} + \rho^ku_{t-k}$. Every $\varepsilon_{t-j}$ with $j = 0, \ldots, k-1$ arrives *after* period $t-k$, so it is uncorrelated with $u_{t-k}$, which is a function of shocks up to $t-k$ only. Thus $\operatorname{Cov}(u_t, u_{t-k}) = \operatorname{Cov}(\rho^ku_{t-k}, u_{t-k}) + 0 = \rho^k\operatorname{Var}(u_{t-k}) = \rho^k\sigma_u^2$, using stationarity ($\operatorname{Var}(u_{t-k}) = \sigma_u^2$). This agrees with Theorem 8.2.

> **Solution 8.6**
>
> $\sum_{t=2}^5\hat u_t\hat u_{t-1} = 0.5(0.8) + (-0.2)(0.5) + (-0.7)(-0.2) + (-0.4)(-0.7) = 0.40 - 0.10 + 0.14 + 0.28 = 0.72$. $\sum_{t=2}^5\hat u_{t-1}^2 = 0.64 + 0.25 + 0.04 + 0.49 = 1.42$. So $\hat\rho = 0.72/1.42 = 0.5070$.
>
> Changes: $-0.3, -0.7, -0.5, 0.3$, with squares $0.09 + 0.49 + 0.25 + 0.09 = 0.92$. $S = 1.42 + 0.16 = 1.58$. $\mathrm{DW} = 0.92/1.58 = 0.5823$. The approximation gives $2(1 - 0.5070) = 0.9859$.
>
> The gap is large because $n = 5$: the exact identity gives $2 - (0.64 + 0.16)/1.58 - 2(0.72)/1.58 = 2 - 0.5063 - 0.9114 = 0.5823$, so the end terms alone cost $0.51$. They are partly offset by the cross-product term: $0.72/1.58 = 0.4557$ is smaller than $\hat\rho = 0.5070$, which adds back $2(0.5070 - 0.4557) = 0.1027$. The net gap is $0.5063 - 0.1027 = 0.4036 = 0.9859 - 0.5823$. The approximation $\mathrm{DW} \approx 2(1-\hat\rho)$ is a large-sample statement; the two end residuals matter in tiny samples.

> **Solution 8.7**
>
> Expand $(\hat u_t - \hat u_{t-1})^2 = \hat u_t^2 - 2\hat u_t\hat u_{t-1} + \hat u_{t-1}^2$ and sum over $t = 2, \ldots, n$: $\sum_{t=2}^n\hat u_t^2 = S - \hat u_1^2$, $\sum_{t=2}^n\hat u_{t-1}^2 = S - \hat u_n^2$. So the numerator is $2S - \hat u_1^2 - \hat u_n^2 - 2\sum_{t=2}^n\hat u_t\hat u_{t-1}$, and dividing by $S$ gives the identity.
>
> For the bounds: DW is a ratio of a sum of squares to a sum of squares, so it is at least 0 (and is 0 only if all residuals are equal). Next, $(a - b)^2 \le 2a^2 + 2b^2$ for any numbers (it is equivalent to $0 \le (a+b)^2$). Hence $\sum_{t=2}^n(\hat u_t - \hat u_{t-1})^2 \le 2\sum_{t=2}^{n}\hat u_t^2 + 2\sum_{t=2}^n\hat u_{t-1}^2 \le 4S$, so $\mathrm{DW} \le 4$.

> **Solution 8.8**
>
> Use $\hat\rho \approx 1 - \mathrm{DW}/2$ and the regions: reject positive correlation below $1.08$; inconclusive $1.08$ to $1.36$; no rejection $1.36$ to $2.64$; inconclusive $2.64$ to $2.92$; reject negative correlation above $2.92$.
>
> DW $= 0.80$: $\hat\rho \approx 0.60$; below $1.08$, reject $H_0$ (positive autocorrelation). DW $= 1.20$: $\hat\rho \approx 0.40$; between $1.08$ and $1.36$, inconclusive. DW $= 1.90$: $\hat\rho \approx 0.05$; between $1.36$ and $2.64$, do not reject. DW $= 3.00$: $\hat\rho \approx -0.50$; above $4 - d_L = 2.92$, reject $H_0$ in favour of negative autocorrelation.

> **Solution 8.9**
>
> For $t \ge 2$, $w_t = \varepsilon_t$, which has variance $\sigma_\varepsilon^2$, and the $\varepsilon_t$ are uncorrelated with each other, so $\operatorname{Cov}(w_s, w_t) = 0$ for $s \ne t$ both at least 2. For $w_1$: $\operatorname{Var}(w_1) = (1 - \rho^2)\operatorname{Var}(u_1) = (1-\rho^2)\sigma_\varepsilon^2/(1-\rho^2) = \sigma_\varepsilon^2$. Finally, for $t \ge 2$, $\operatorname{Cov}(w_1, w_t) = \sqrt{1-\rho^2}\operatorname{Cov}(u_1, \varepsilon_t) = 0$ because the shock $\varepsilon_t$ occurs after period 1 and is uncorrelated with $u_1$.
>
> Numerically, $\rho = 0.6$, $\sigma_\varepsilon = 1$: $\operatorname{Var}(u_1) = 1/0.64 = 1.5625$ and $\operatorname{Var}(w_1) = 0.64\times 1.5625 = 1.0000$.

> **Solution 8.10**
>
> (a) $\bar x = 0$, $\mathrm{SST}_x = 9 + 1 + 1 + 9 = 20$. $r_1 = \big((-3)(-1) + (-1)(1) + (1)(3)\big)/20 = (3 - 1 + 3)/20 = 0.25$. $r_2 = \big((-3)(1) + (-1)(3)\big)/20 = -6/20 = -0.30$. $r_3 = (-3)(3)/20 = -0.45$.
>
> (b) Bracket $= 1 + 2\big(0.5(0.25) + 0.25(-0.30) + 0.125(-0.45)\big) = 1 + 2(0.125 - 0.075 - 0.05625) = 1 + 2(-0.00625) = 0.9875$. True variance $= 0.9875/20 = 0.049375$.
>
> (c) $\operatorname{tr}(\Omega) = 4$. The constant part of $\operatorname{tr}(P\Omega)$ is $\tfrac14\sum_{s,t}\rho^{|s-t|} = \tfrac14\big(4 + 2(3\cdot 0.5 + 2\cdot 0.25 + 0.125)\big) = \tfrac14(4 + 4.25) = 2.0625$. The $x$ part is $\tfrac1{20}\sum_{s,t}x_sx_t\rho^{|s-t|} = \tfrac1{20}\big(20 + 2(0.5\cdot 5 + 0.25\cdot(-6) + 0.125\cdot(-9))\big) = \tfrac1{20}(20 - 0.25) = 0.9875$. So $\operatorname{tr}(P\Omega) = 3.05$, $E[\mathrm{RSS}] = 0.95$, $E[\hat\sigma^2] = 0.95/2 = 0.475$ and the reported variance is on average $0.475/20 = 0.02375$.
>
> (d) $0.049375/0.02375 = 2.079$. The true variance is about twice the reported one; reported standard errors are too small by a factor of $\sqrt{2.079} = 1.442$. Notice that the bracket ($0.9875$) is slightly below 1, so the off-diagonal terms alone would make the conventional formula a little too *large*; the whole understatement comes from $E[\hat\sigma^2] = 0.475$ being far below $\sigma_u^2 = 1$. With $n = 4$ the bias in $\hat\sigma^2$ dominates.

> **Solution 8.11**
>
> The transformed regression has error $u_t - \hat\rho u_{t-1}$, which equals the innovation $\varepsilon_t$ when $\hat\rho = \rho$. Its residuals therefore estimate (approximately) $\varepsilon_t$, not $u_t$. Regressing them on their own lag measures only the autocorrelation left over after quasi-differencing with the current $\hat\rho$: if $\hat\rho$ is already close to $\rho$ the answer is near zero whatever the real $\rho$ is, because the transformation has removed the structure we want to measure; if $\hat\rho$ is off, the answer is some other number that is still not an estimate of $\rho$. Using it as the next $\hat\rho$ would discard the estimate (pulling it toward zero, back toward OLS) rather than refine it. The residuals to use are the original-equation residuals $\hat u_t = y_t - \hat\alpha - \hat\beta x_t$, computed from the untransformed $y_t$, $x_t$ and the *latest* coefficient estimates; they estimate $u_t$, the series that is actually autocorrelated.

> **Solution 8.12**
>
> Transformed data for $t = 2, \ldots, 5$: $\tilde y = (5 - 1.5, 6 - 2.5, 9 - 3, 10 - 4.5) = (3.5, 3.5, 6, 5.5)$ and $\tilde x = (4 - 1, 6 - 2, 8 - 3, 10 - 4) = (3, 4, 5, 6)$. The constant column is $0.5$.
>
> Since the constant column is the same in every row, the regression of $\tilde y$ on it and $\tilde x$ is the simple regression of $\tilde y$ on $\tilde x$ with the fitted intercept equal to $0.5\hat\alpha$. $\bar{\tilde x} = 4.5$, $\bar{\tilde y} = 4.625$. $\sum(\tilde x - 4.5)^2 = 2.25 + 0.25 + 0.25 + 2.25 = 5$. $\sum(\tilde x - 4.5)(\tilde y - 4.625) = (-1.5)(-1.125) + (-0.5)(-1.125) + (0.5)(1.375) + (1.5)(0.875) = 1.6875 + 0.5625 + 0.6875 + 1.3125 = 4.25$. Slope $\hat\beta = 4.25/5 = 0.85$. Fitted intercept $4.625 - 0.85(4.5) = 0.8 = 0.5\hat\alpha$, so $\hat\alpha = 1.6$.
>
> Plain OLS: $\bar x = 6$, $\bar y = 6.6$, $\sum(x - 6)^2 = 40$, $\sum(x-6)(y-6.6) = (-4)(-3.6) + (-2)(-1.6) + 0 + 2(2.4) + 4(3.4) = 36$. Slope $0.9$, intercept $6.6 - 5.4 = 1.2$. The corrected slope is $0.85$ and intercept $1.6$, a modest change.

> **Solution 8.13**
>
> The dynamic form is $y_t = \alpha(1-\rho) + \rho y_{t-1} + \beta x_t - \rho\beta x_{t-1} + \varepsilon_t$, so $\pi_0 = 4(0.4) = 1.6$, $\pi_1 = 0.6$, $\pi_2 = 2$, $\pi_3 = -0.6(2) = -1.2$. Restriction: $\pi_3 = -\pi_1\pi_2 = -1.2$.
>
> First estimate: $-\hat\pi_1\hat\pi_2 = -0.55(2.10) = -1.155$, close to $\hat\pi_3 = -1.10$: consistent with the restriction (in a real test the discrepancy $0.055$ would be compared with its standard error). Second estimate: $-0.60(2.00) = -1.20$, far from $\hat\pi_3 = 0.50$: the restriction clearly fails. If it fails, the static regression with AR(1) errors is the wrong model: the apparent serial correlation reflects omitted dynamics, and FGLS built on AR(1) errors imposes a false restriction.

> **Solution 8.14**
>
> Scores $s_t = x_t\hat u_t = (-5, -1.5, 0.5, -1, -1.5, 2.5)$. $\sum s_t^2 = 25 + 2.25 + 0.25 + 1 + 2.25 + 6.25 = 37$. Lag-1 products: $(-5)(-1.5) = 7.5$, $(-1.5)(0.5) = -0.75$, $(0.5)(-1) = -0.5$, $(-1)(-1.5) = 1.5$, $(-1.5)(2.5) = -3.75$, sum $4.0$. $\mathrm{SST}_x = 25 + 9 + 1 + 1 + 9 + 25 = 70$, so $\mathrm{SST}_x^2 = 4900$.
>
> $L = 0$: variance $37/4900 = 0.007551$, standard error $0.0869$. $L = 1$: variance $\big(37 + 2(0.5)(4)\big)/4900 = 41/4900 = 0.008367$, standard error $0.0915$. Allowing for first-order autocorrelation raises the standard error by about 5 percent here.

> **Solution 8.15**
>
> $\hat\rho \approx 1 - 0.70/2 = 0.65$. Then $\hat\rho\rho_x = 0.65\times 0.9 = 0.585$ and the variance factor is $(1 + 0.585)/(1 - 0.585) = 1.585/0.415 = 3.819$. The standard-error factor is $\sqrt{3.819} = 1.954$, so the corrected standard error is about $0.02\times 1.954 = 0.0391$ and $t \approx 0.10/0.0391 = 2.56$.
>
> Caveats: the factor is a large-sample approximation for an AR(1)-like regressor; the autocorrelation estimates are themselves noisy with $n = 40$; DW assumes strictly exogenous regressors; and the corrected $t$ is still above 2, so the conclusion would weaken but not necessarily vanish. A Newey–West or FGLS estimate computed on the actual data is the proper check.

> **Solution 8.16**
>
> (a) Original residuals at $(\hat\alpha, \hat\beta) = (1.6, 0.85)$: $\hat u_t = y_t - 1.6 - 0.85x_t$: $3 - 1.6 - 1.7 = -0.3$; $5 - 1.6 - 3.4 = 0$; $6 - 1.6 - 5.1 = -0.7$; $9 - 1.6 - 6.8 = 0.6$; $10 - 1.6 - 8.5 = -0.1$. Then $\sum_{t=2}^5\hat u_t\hat u_{t-1} = 0(-0.3) + (-0.7)(0) + 0.6(-0.7) + (-0.1)(0.6) = -0.48$ and $\sum_{t=2}^5\hat u_{t-1}^2 = 0.09 + 0 + 0.49 + 0.36 = 0.94$, so the new estimate is $\hat\rho = -0.48/0.94 = -0.5106$.
>
> (b) Transformed-equation residuals: fitted $0.8 + 0.85\tilde x$ at $\tilde x = (3, 4, 5, 6)$ is $(3.35, 4.20, 5.05, 5.90)$, so the residuals are $(0.15, -0.70, 0.95, -0.40)$. Regressing on the lag: $\sum_{t=2}^{4} = (-0.7)(0.15) + (0.95)(-0.7) + (-0.4)(0.95) = -1.15$ and $\sum$ lag squares $= 0.0225 + 0.49 + 0.9025 = 1.415$, giving $-0.813$.
>
> Comment: the two procedures give different numbers because they measure different series, $u_t$ versus the quasi-differenced error $u_t - 0.5u_{t-1}$; the recitation says to use the first. The value $-0.813$ is not near zero, which illustrates Solution 8.11: the transformed residuals are close to uncorrelated only if the $\hat\rho$ used was close to the truth, and in any case their autocorrelation is not an estimate of $\rho$. With only five observations neither value is reliable (and the sign changed from the starting $+0.5$), which is a reminder that $\hat\rho$ needs a reasonable sample, and that an iteration which is unstable should make you doubt the AR(1) model rather than keep iterating.

## 8.12 Summary

Serial correlation means the errors of different periods are correlated. Under strict exogeneity OLS stays unbiased and consistent (Theorem 8.1), but the Gauss–Markov conclusion fails: OLS is no longer best, and the conventional standard errors answer the wrong question because they ignore the off-diagonal covariance terms. For an AR(1) error the true variance of the slope is the conventional one times about $1 + 2\sum_k\rho^kr_k$, which is large when error and regressor are both persistent, and can be below 1 for oscillating regressors.

The AR(1) model $u_t = \rho u_{t-1} + \varepsilon_t$ is stationary only for $|\rho| < 1$, with variance $\sigma_\varepsilon^2/(1-\rho^2)$ and correlation $\rho^k$ at lag $k$; $\rho = 1$ is a random walk and $|\rho| > 1$ explodes. Subtracting $\rho$ times last period's equation gives a regression with serially uncorrelated errors; this quasi-differencing is GLS, and keeping the first observation (scaled by $\sqrt{1-\rho^2}$) is Prais–Winsten. With unknown $\rho$ we estimate it from OLS residuals, transform and re-run (FGLS), optionally iterating using residuals of the *original* equation.

To detect serial correlation, examine $\hat\rho$ and its significance, or the Durbin–Watson statistic, which is approximately $2(1 - \hat\rho)$ and has an inconclusive region because its null distribution depends on the regressors. Newey–West standard errors repair the inference without modelling the correlation. A significant autocorrelation may be a symptom of omitted dynamics, which the common-factor restriction makes testable.

- OLS under serial correlation: unbiased and consistent, not BLUE, wrong standard errors (in either direction).
- AR(1): variance $\sigma_\varepsilon^2/(1-\rho^2)$, autocorrelation $\rho^k$; $\rho = 1$ random walk, $|\rho| > 1$ explosive.
- Quasi-difference: $\tilde y_t = y_t - \rho y_{t-1}$, $\tilde x_t = x_t - \rho x_{t-1}$, intercept $(1-\rho)\alpha$; Prais–Winsten multiplies observation 1 by $\sqrt{1-\rho^2}$.
- FGLS: OLS residuals, regress on lag, transform, re-run; iterate with original-equation residuals.
- $\mathrm{DW} \approx 2(1-\hat\rho)$; compare with $d_L$ and $d_U$; inconclusive between them.
- Newey–West: keep OLS, robust standard errors for heteroskedasticity and autocorrelation; needs large $n$.
- Common-factor restriction: $\pi_3 = -\pi_1\pi_2$; failure means the AR(1) model is the wrong description.

## Sources

Course materials used (MIT OpenCourseWare, 14.32 Econometrics, Spring 2007, https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/):

- Recitation notes "Serial Correlation" (James Berry): consequences of serial correlation, Newey–West standard errors, the AR(1) error model, GLS by quasi-differencing and the Prais–Winsten aside, the FGLS recipe, iteration with residuals from the original equation, and the testing remarks on $\hat\rho$ and the Durbin–Watson statistic.
- Problem Set V (Krueger replication): the question on whether serial correlation and heteroskedasticity are issues in the wage regressions of Table II (Section 8.10).
- Syllabus and Readings pages: the topic list for the lecture on serial correlation in time series (consequences, quasi-differencing, common-factor restriction, Durbin–Watson test). The retained materials give the common-factor restriction as a topic title only.

Beyond the course (author-written or standard results): the proofs of Theorems 8.1 to 8.3, the exact variance formula and its approximation, the Newey–West formula with Bartlett weights, the algebra of the common-factor restriction, the exact identity for the Durbin–Watson statistic, all numerical data and worked examples (invented data), and the caution on lagged outcomes. The Durbin–Watson bounds quoted for $n = 15$ and one regressor ($d_L = 1.08$, $d_U = 1.36$ at 5 percent) are from the published tables of J. Durbin and G. S. Watson, "Testing for serial correlation in least squares regression", Biometrika (1950, 1951), as reproduced in standard econometrics textbooks; this is supplementary and not from the course materials. The recitation's sentence on rejecting when DW is "close enough to 2" is read as a slip (Section 8.7).
