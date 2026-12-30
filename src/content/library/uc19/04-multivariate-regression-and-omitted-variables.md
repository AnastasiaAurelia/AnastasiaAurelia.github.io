## 4.1 Holding other things constant

People with more schooling earn more. In the Card data printed in the 14.32 recitation notes and read in Chapter 3 (Worked example 3.5), each extra year of education goes with about 5.2 percent higher wages. A student deciding whether to stay in school one more year, or a government deciding whether to subsidise college, wants something more specific: by how much would *this* person's earnings rise if *this* person got one more year of school? That is a causal question, and the 5.2 percent does not answer it on its own.

The reason is that people who choose more schooling differ from people who choose less in many other ways. They may be more able, more patient, better informed, or from families with more money and better connections. Each of these traits can raise earnings by itself. The earnings gap between more and less educated people therefore mixes two things: the effect of schooling, and the effect of everything that travels with schooling.

The fix that every economist reaches for first is to compare like with like. Compare people with different schooling but the *same* ability, the same family background, the same age, the same region. Economists call this **holding other things constant**, or comparing *ceteris paribus* (Latin for "other things being equal"). Multivariate regression is the tool that does this comparison with data. The syllabus of 14.32 opens its unit on multivariate regression with exactly these words: "Regression, causality, and control; anatomy of multivariate regression coefficients" (Lecture 10), followed by "Omitted variables formula, short vs. long regressions" (Lecture 11). This chapter follows that order.

### Two outcomes for each person

To say precisely what "the effect of schooling" means, imagine that each person carries two potential earnings. Take a simple yes/no treatment first, such as going to college ($D_i = 1$) or not ($D_i = 0$), where $i$ labels a person. Write

- $Y_{1i}$ for the earnings person $i$ would have *with* college;
- $Y_{0i}$ for the earnings person $i$ would have *without* college.

The causal effect of college for person $i$ is $Y_{1i} - Y_{0i}$. We only ever see one of the two: the observed outcome is $Y_i = Y_{0i} + (Y_{1i} - Y_{0i})D_i$, which equals $Y_{1i}$ for college graduates and $Y_{0i}$ for everyone else. These are called **potential outcomes**. The language is not decorative: it lets us write down exactly what a comparison of averages does and does not measure.

The simplest comparison is the difference in average earnings between graduates and non-graduates. Add and subtract $E[Y_{0i} \mid D_i = 1]$, the average earnings graduates *would* have had without college:

$$
\begin{aligned}
E[Y_i \mid D_i = 1] - E[Y_i \mid D_i = 0]
&= E[Y_{1i} \mid D_i = 1] - E[Y_{0i} \mid D_i = 0]\\
&= \underbrace{E[Y_{1i} - Y_{0i} \mid D_i = 1]}_{\text{average effect on graduates}} \;+\; \underbrace{E[Y_{0i} \mid D_i = 1] - E[Y_{0i} \mid D_i = 0]}_{\text{selection bias}} .
\end{aligned}
$$

The first line uses the fact that observed earnings are $Y_{1i}$ when $D_i = 1$ and $Y_{0i}$ when $D_i = 0$. The second line splits the difference by adding and subtracting the same term, so nothing has changed except the grouping. The first piece is a genuine causal effect. The second piece, the **selection bias**, compares the no-college earnings of the two groups. If graduates would have earned more than non-graduates even without college, because they are more able, say, the selection bias is positive and the raw comparison overstates the effect.

Chapter 2 showed one way to kill the selection bias: random assignment. If a coin decides who gets the treatment, $D_i$ is independent of $(Y_{0i}, Y_{1i})$, so $E[Y_{0i} \mid D_i = 1] = E[Y_{0i} \mid D_i = 0]$ and the second piece is exactly zero. That is why the course analyses randomized social experiments with nothing more than a difference in means. Most questions in economics cannot be answered by an experiment, though. Nobody randomizes years of schooling. Control is the next best idea: if we cannot make the groups comparable by design, we try to make them comparable by *conditioning* on the variables that make them differ.

### The schooling model of the course

The 14.32 recitation notes on instrumental variables recall "the schooling model" seen in lecture, in which log earnings $Y_i$ depend on schooling $S_i$ and on unmeasured ability $A_i$:

$$
Y_i = \alpha + \rho S_i + \gamma A_i + \varepsilon_i .
$$

Read it as a causal model. The number $\rho$ (rho) is the effect of one more year of schooling on log earnings with ability held fixed, the quantity a student considering more school cares about. The number $\gamma$ (gamma) is the effect of one more unit of ability with schooling held fixed. The error $\varepsilon_i$ collects everything else and is assumed to be unrelated to both $S_i$ and $A_i$. If ability were measured, we could regress $Y_i$ on both $S_i$ and $A_i$ and read off $\rho$. When it is not, we are stuck with the regression of $Y_i$ on $S_i$ alone. This chapter answers three questions about that situation:

1. What exactly does a regression coefficient measure when there are several regressors? (Sections 4.2 and 4.3)
2. When does it measure a causal effect? (Section 4.4)
3. How does the coefficient change when a regressor is left out, and in which direction is the error? (Section 4.5)

Then it turns to the sampling behaviour of the estimates (Section 4.6) and to three applications from the course's problem sets: wine prices and the weather, the shape of the wage profile over a career, and what happens when region controls are dropped from a published wage regression.

## 4.2 The multivariate regression

### From one regressor to several

Chapter 3 defined the population regression of $Y$ on a single variable $X$ as the line $\alpha + \beta X$ that minimises the mean squared error $E[(Y - a - bX)^2]$. With several explanatory variables the definition is the same, with more coefficients to choose.

> **Definition (population multivariate regression)**
>
> Let $Y$ be an outcome and $X_1, X_2, \ldots, X_K$ be $K$ explanatory variables with finite second moments. The **population multivariate regression** of $Y$ on $X_1, \ldots, X_K$ is the function $\beta_0 + \beta_1X_1 + \cdots + \beta_KX_K$ whose coefficients minimise
> $Q(b_0, b_1, \ldots, b_K) = E\big[(Y - b_0 - b_1X_1 - \cdots - b_KX_K)^2\big]$.
> The **regression residual** is $\varepsilon = Y - \beta_0 - \beta_1X_1 - \cdots - \beta_KX_K$.

Notation: $\beta_0$ is the intercept; $\beta_k$, for $k = 1, \ldots, K$, is the coefficient on $X_k$, also called the **partial regression coefficient** of $X_k$. The word "partial" will earn its meaning in Section 4.3. The explanatory variables are also called *regressors*, *covariates* or, when they are there to adjust a comparison, *controls*. As in Chapter 3, the coefficients are fixed numbers determined by the joint distribution of $(Y, X_1, \ldots, X_K)$; estimation comes later.

### The normal equations

$Q$ is a quadratic function of $K + 1$ numbers. At its minimum each partial derivative is zero. Differentiating the square with respect to $b_0$ and then with respect to $b_k$ (as in Chapter 3, legal because $Q$ is an explicit polynomial in the $b$'s once the square is expanded):

$$
\frac{\partial Q}{\partial b_0} = -2E\big[Y - b_0 - b_1X_1 - \cdots - b_KX_K\big],
\qquad
\frac{\partial Q}{\partial b_k} = -2E\big[X_k\,(Y - b_0 - b_1X_1 - \cdots - b_KX_K)\big] .
$$

Setting all of them to zero at the minimising values gives the $K + 1$ **normal equations**.

> **Theorem 4.1 (normal equations of the multivariate regression)**
>
> The population regression coefficients satisfy $E[\varepsilon] = 0$ and $E[X_k\,\varepsilon] = 0$ for every $k = 1, \ldots, K$. Equivalently, the residual has mean zero and is uncorrelated with every regressor: $\operatorname{Cov}(X_k, \varepsilon) = 0$. If no regressor is an exact linear combination of the constant and the other regressors, these equations have exactly one solution.

The first equation gives the intercept, just as in the bivariate case: $\beta_0 = E[Y] - \beta_1E[X_1] - \cdots - \beta_KE[X_K]$, so the regression passes through the point of means. The condition in the last sentence, called **no perfect collinearity**, is the multivariate version of Chapter 3's requirement $\operatorname{Var}(X) > 0$. The proof of uniqueness for general $K$ uses linear algebra and is given (briefly) at the end of this section; for $K = 2$ we can see it directly.

### Two regressors, solved by hand

Take $K = 2$. Substitute $\beta_0 = E[Y] - \beta_1E[X_1] - \beta_2E[X_2]$ into the remaining two normal equations. Then $\varepsilon = (Y - E[Y]) - \beta_1(X_1 - E[X_1]) - \beta_2(X_2 - E[X_2])$, and $E[X_k\varepsilon] = 0$ becomes, after using $E[X_k(Z - E[Z])] = \operatorname{Cov}(X_k, Z)$ for any $Z$,

$$
\begin{aligned}
\operatorname{Cov}(X_1, Y) &= \beta_1\operatorname{Var}(X_1) + \beta_2\operatorname{Cov}(X_1, X_2),\\
\operatorname{Cov}(X_2, Y) &= \beta_1\operatorname{Cov}(X_1, X_2) + \beta_2\operatorname{Var}(X_2).
\end{aligned}
$$

This is a 2 by 2 linear system in $\beta_1$ and $\beta_2$. Abbreviate $V_1 = \operatorname{Var}(X_1)$, $V_2 = \operatorname{Var}(X_2)$, $C_{12} = \operatorname{Cov}(X_1, X_2)$, $C_{1Y} = \operatorname{Cov}(X_1, Y)$ and $C_{2Y} = \operatorname{Cov}(X_2, Y)$. Multiply the first equation by $V_2$, the second by $C_{12}$, and subtract; the $\beta_2$ terms cancel:

$$
V_2C_{1Y} - C_{12}C_{2Y} = \beta_1\big(V_1V_2 - C_{12}^2\big) .
$$

The same steps with the roles swapped give $\beta_2$. Hence

$$
\beta_1 = \frac{V_2\,C_{1Y} - C_{12}\,C_{2Y}}{V_1V_2 - C_{12}^2},
\qquad
\beta_2 = \frac{V_1\,C_{2Y} - C_{12}\,C_{1Y}}{V_1V_2 - C_{12}^2} .
$$

Two remarks. First, the denominator is $V_1V_2(1 - \rho_{12}^2)$, where $\rho_{12}$ is the correlation of $X_1$ and $X_2$. It is zero exactly when $|\rho_{12}| = 1$, that is, when one regressor is an exact linear function of the other: perfect collinearity. Then there is no way to tell their contributions apart, and the formula's $0/0$ says so. Second, if $C_{12} = 0$ the formulas collapse to $\beta_1 = C_{1Y}/V_1$ and $\beta_2 = C_{2Y}/V_2$: with uncorrelated regressors each multivariate coefficient equals its bivariate slope. It is the correlation between regressors that makes "holding the other constant" matter.

### The sample version

Given data $(Y_i, X_{1i}, \ldots, X_{Ki})$ for $i = 1, \ldots, n$, ordinary least squares (OLS) chooses $\hat\beta_0, \ldots, \hat\beta_K$ to minimise the sum of squared residuals $\sum_i (Y_i - b_0 - b_1X_{1i} - \cdots - b_KX_{Ki})^2$. Exactly the same calculus, with averages over the sample in place of expectations, gives the **sample normal equations**

$$
\sum_{i=1}^n \hat\varepsilon_i = 0, \qquad \sum_{i=1}^n X_{ki}\,\hat\varepsilon_i = 0 \quad (k = 1, \ldots, K),
$$

where $\hat\varepsilon_i = Y_i - \hat\beta_0 - \hat\beta_1X_{1i} - \cdots - \hat\beta_KX_{Ki}$ is the OLS residual. For $K = 2$ the solution is the formula above with sample variances and covariances; the factors $1/n$ or $1/(n - 1)$ cancel between numerator and denominator, so we may use sums of squares and cross-products such as $S_{1Y} = \sum_i (X_{1i} - \bar X_1)(Y_i - \bar Y)$ directly. This is the analogy principle of Chapter 3 again: the OLS estimator is the population formula applied to the sample.

> **Worked example 4.1: wages, schooling and ability for six workers (invented data)**
>
> Six workers have hourly wage $Y$ (dollars), years of schooling $S$ and a score $A$ on an ability test (0 to 6 points):
>
> | Worker | 1 | 2 | 3 | 4 | 5 | 6 |
> |---|---|---|---|---|---|---|
> | $Y$ | 13 | 15 | 16 | 21 | 17 | 32 |
> | $S$ | 10 | 12 | 12 | 14 | 16 | 20 |
> | $A$ | 0 | 0 | 2 | 4 | 0 | 6 |
>
> *Means.* $\bar Y = 114/6 = 19$, $\bar S = 84/6 = 14$, $\bar A = 12/6 = 2$.
>
> *Deviations.* $Y - \bar Y = (-6, -4, -3, 2, -2, 13)$, $S - \bar S = (-4, -2, -2, 0, 2, 6)$, $A - \bar A = (-2, -2, 0, 2, -2, 4)$.
>
> *Sums of squares and cross-products.* $S_{SS} = 16 + 4 + 4 + 0 + 4 + 36 = 64$; $S_{AA} = 4 + 4 + 0 + 4 + 4 + 16 = 32$; $S_{SA} = 8 + 4 + 0 + 0 - 4 + 24 = 32$; $S_{SY} = 24 + 8 + 6 + 0 - 4 + 78 = 112$; $S_{AY} = 12 + 8 + 0 + 4 + 4 + 52 = 80$.
>
> *The bivariate (short) regression of Y on S.* Slope $112/64 = 1.75$, intercept $19 - 1.75 \times 14 = -5.5$: each extra year of school goes with \$1.75 more per hour.
>
> *The multivariate (long) regression of Y on S and A.* The denominator is $S_{SS}S_{AA} - S_{SA}^2 = 64 \times 32 - 32^2 = 1024$. Then
> $\hat\rho = (32 \times 112 - 32 \times 80)/1024 = 1024/1024 = 1$ and $\hat\gamma = (64 \times 80 - 32 \times 112)/1024 = 1536/1024 = 1.5$, with intercept $\hat\alpha = 19 - 1 \times 14 - 1.5 \times 2 = 2$.
>
> *Check the normal equations.* Fitted values $2 + S + 1.5A$ are $(12, 14, 17, 22, 18, 31)$, so the residuals are $(1, 1, -1, -1, -1, 1)$. They sum to 0; $\sum S_i\hat\varepsilon_i = 10 + 12 - 12 - 14 - 16 + 20 = 0$; $\sum A_i\hat\varepsilon_i = 0 + 0 - 2 - 4 - 0 + 6 = 0$.
>
> Holding the test score fixed, an extra year of school goes with \$1.00 more per hour, not \$1.75. The difference, \$0.75, is the part of the raw schooling gap that reflects ability travelling with schooling. Section 4.5 explains the number 0.75 exactly.

### What a multivariate coefficient means

The coefficient $\hat\rho = 1$ in Worked example 4.1 answers the question: among workers with the *same* test score, how do wages differ with schooling? This is the meaning of "holding $A$ constant". Notice what it does *not* mean. Nobody in the data actually had their schooling changed while their score stayed fixed. The regression constructs the comparison from the way $Y$, $S$ and $A$ move together, and it does so under a functional form, here a plane $\alpha + \rho S + \gamma A$ that has the same schooling slope at every ability level. Section 4.3 shows the construction explicitly, and Section 4.4 asks when it deserves a causal reading.

A coefficient is a partial effect only with respect to the variables *in the regression*. The schooling coefficient in a regression with a test score holds the test score fixed; it does not hold fixed family income, motivation, or anything else left out. Sloppy phrases like "controlling for everything" are never true.

### General K: the matrix form

For readers who know matrices (this is beyond what the chapter needs, and nothing later depends on it): stack the data in an $n$ by $(K + 1)$ matrix $\mathbf{X}$ whose first column is all ones and whose other columns are the regressors, and stack the outcomes in a vector $\mathbf{y}$. The sample normal equations say $\mathbf{X}^{\mathsf T}(\mathbf{y} - \mathbf{X}\hat{\boldsymbol\beta}) = \mathbf{0}$, that is, $\mathbf{X}^{\mathsf T}\mathbf{X}\,\hat{\boldsymbol\beta} = \mathbf{X}^{\mathsf T}\mathbf{y}$. No perfect collinearity means the columns of $\mathbf{X}$ are linearly independent, which makes $\mathbf{X}^{\mathsf T}\mathbf{X}$ invertible, and then $\hat{\boldsymbol\beta} = (\mathbf{X}^{\mathsf T}\mathbf{X})^{-1}\mathbf{X}^{\mathsf T}\mathbf{y}$ is the unique solution. It is a minimum because $\sum_i(Y_i - \mathbf{x}_i^{\mathsf T}\mathbf{b})^2$ is a convex quadratic in $\mathbf{b}$ whose matrix of second derivatives, $2\mathbf{X}^{\mathsf T}\mathbf{X}$, is positive definite when the columns are independent. The population version replaces $\mathbf{X}^{\mathsf T}\mathbf{X}/n$ by $E[\mathbf{x}\mathbf{x}^{\mathsf T}]$. Software computes multivariate regressions this way; Section 4.3 shows a way to understand them without matrices.

## 4.3 The anatomy of a multivariate coefficient

### The problem: what is inside the formula?

The two-regressor formula for $\beta_1$ is correct but opaque. It does not tell you *which variation* in the data the coefficient uses. Lecture 10 of 14.32 is titled "anatomy of multivariate regression coefficients", and Problem Set IV asks students to verify their multivariate schooling coefficient "manually in two steps": first regress schooling on all the other covariates and save the residuals, then regress the dependent variable on those residuals. This section explains why that recipe works and what it reveals.

### Intuition: strip out what the other variables can explain

Think of schooling as having two parts. One part is predictable from the other covariates: people with high test scores tend to have more school, so knowing someone's score already tells you something about their schooling. The other part is the leftover, the variation in schooling that is *not* explained by the score: two people with the same score but different schooling. Only the leftover part can tell us how wages change with schooling at a fixed score. The multivariate coefficient is the bivariate slope of wages on that leftover part.

An analogy: to find out whether a fertilizer helps tomatoes when sunny gardens also tend to get more fertilizer, you would compare gardens that got more fertilizer than is *typical for their amount of sun*. The analogy breaks in one respect. "Typical for their sun" in a regression means typical according to a *linear* prediction from the other covariates, not a flexible comparison of gardens with identical sun. If the true relation between fertilizer and sun is curved, the linear leftover is not exactly "more fertilizer than similar gardens"; Section 4.4 returns to this when the controls are dummies, where linearity costs nothing.

### The theorem

Fix one regressor, say $X_1$, and let $\tilde X_1$ denote the residual from the population regression of $X_1$ on all the *other* regressors $X_2, \ldots, X_K$ (with a constant). By Theorem 4.1 applied to that auxiliary regression, $\tilde X_1$ has mean zero and is uncorrelated with each of $X_2, \ldots, X_K$.

> **Theorem 4.2 (regression anatomy)**
>
> Let $\beta_1$ be the coefficient on $X_1$ in the population regression of $Y$ on $X_1, \ldots, X_K$, and let $\tilde X_1$ be the residual from the regression of $X_1$ on $X_2, \ldots, X_K$. If $\operatorname{Var}(\tilde X_1) > 0$, then
>
> $\beta_1 = \dfrac{\operatorname{Cov}(Y, \tilde X_1)}{\operatorname{Var}(\tilde X_1)}$.
>
> In words: the multivariate coefficient on $X_1$ is the bivariate regression slope of $Y$ on the part of $X_1$ that the other regressors do not linearly explain. The same holds for every coefficient $\beta_k$ with $\tilde X_k$ defined analogously.

**Proof.** Write the long regression as $Y = \beta_0 + \beta_1X_1 + \beta_2X_2 + \cdots + \beta_KX_K + \varepsilon$ and take the covariance of both sides with $\tilde X_1$. Covariance is linear in each argument, and the constant $\beta_0$ has zero covariance with anything, so

$$
\operatorname{Cov}(Y, \tilde X_1) = \beta_1\operatorname{Cov}(X_1, \tilde X_1) + \sum_{k=2}^K \beta_k\operatorname{Cov}(X_k, \tilde X_1) + \operatorname{Cov}(\varepsilon, \tilde X_1) .
$$

Look at the three kinds of term.

- For $k \ge 2$: $\operatorname{Cov}(X_k, \tilde X_1) = 0$, because $\tilde X_1$ is the residual of a regression that includes $X_k$, and a regression residual is uncorrelated with each of its regressors (Theorem 4.1).
- The error term: $\tilde X_1 = X_1 - \pi_0 - \pi_2X_2 - \cdots - \pi_KX_K$ for some numbers $\pi_j$ (the auxiliary regression coefficients). So $\operatorname{Cov}(\varepsilon, \tilde X_1) = \operatorname{Cov}(\varepsilon, X_1) - \sum_{k \ge 2}\pi_k\operatorname{Cov}(\varepsilon, X_k) = 0$, since $\varepsilon$ is uncorrelated with every regressor of the long regression.
- The first term: write $X_1 = \hat X_1 + \tilde X_1$, where $\hat X_1 = \pi_0 + \pi_2X_2 + \cdots + \pi_KX_K$ is the fitted value of the auxiliary regression. Then $\operatorname{Cov}(X_1, \tilde X_1) = \operatorname{Cov}(\hat X_1, \tilde X_1) + \operatorname{Var}(\tilde X_1)$, and $\operatorname{Cov}(\hat X_1, \tilde X_1) = 0$ because $\hat X_1$ is a linear combination of a constant and the $X_k$ with $k \ge 2$, each uncorrelated with $\tilde X_1$.

Therefore $\operatorname{Cov}(Y, \tilde X_1) = \beta_1\operatorname{Var}(\tilde X_1)$; divide by $\operatorname{Var}(\tilde X_1) > 0$. ∎

The condition $\operatorname{Var}(\tilde X_1) > 0$ is no perfect collinearity seen from $X_1$'s point of view: if $X_1$ were an exact linear function of the others, its residual would be identically zero and there would be no leftover variation from which to learn $\beta_1$.

Two consequences are worth stating.

First, you may also strip the other regressors out of $Y$. Let $\tilde Y$ be the residual from regressing $Y$ on $X_2, \ldots, X_K$. Since $Y - \tilde Y$ is a linear combination of a constant and $X_2, \ldots, X_K$, each uncorrelated with $\tilde X_1$, we have $\operatorname{Cov}(\tilde Y, \tilde X_1) = \operatorname{Cov}(Y, \tilde X_1)$. So $\beta_1$ is also the slope of $\tilde Y$ on $\tilde X_1$: the relation between "wages not explained by ability" and "schooling not explained by ability". In the sample this version has an extra property, stated next.

Second, the theorem justifies the word *partial*: $\beta_1$ is the slope of $Y$ on $X_1$ after the other regressors have been *partialled out* of $X_1$. The 14.32 recitation notes on heteroskedasticity use the same idea when they write the variance of a multivariate coefficient in terms of $\tilde x_1$, adding the remark that you need to partial out the other variables when doing a multivariate regression. Section 4.6 derives that variance formula.

### The sample version and the two-step check

Everything in the proof used only two facts: residuals are uncorrelated with the regressors of their own regression, and covariance is linear. Both hold for OLS in a sample, with sample covariances, because the sample normal equations say $\sum_i \hat\varepsilon_i = 0$ and $\sum_i X_{ki}\hat\varepsilon_i = 0$. So the theorem holds *exactly*, as an algebraic identity, for OLS estimates.

> **Theorem 4.3 (regression anatomy in the sample; Frisch–Waugh–Lovell)**
>
> Let $\hat\beta_1$ be the OLS coefficient on $X_1$ in the regression of $Y$ on a constant and $X_1, \ldots, X_K$. Let $\hat r_{i}$ be the OLS residuals from regressing $X_1$ on a constant and $X_2, \ldots, X_K$. Provided $\sum_i \hat r_i^{\,2} > 0$ (no perfect collinearity in the sample),
>
> $\hat\beta_1 = \dfrac{\sum_i \hat r_i\,Y_i}{\sum_i \hat r_i^{\,2}}$,
>
> which is the slope of the OLS regression of $Y$ on $\hat r$. Moreover, if $\tilde Y_i$ are the residuals from regressing $Y$ on a constant and $X_2, \ldots, X_K$, the OLS regression of $\tilde Y$ on $\hat r$ (without a constant) has slope $\hat\beta_1$ and residuals identical to the residuals of the full regression.

The formula $\sum_i \hat r_iY_i/\sum_i\hat r_i^{\,2}$ is the bivariate slope written without deviations from the mean: because $\sum_i \hat r_i = 0$, we have $\sum_i(\hat r_i - \bar{\hat r})(Y_i - \bar Y) = \sum_i \hat r_iY_i - \bar Y\sum_i\hat r_i = \sum_i\hat r_iY_i$. The name honours Ragnar Frisch and Frederick Waugh (1933) and Michael Lovell (1963), who proved it in this form; Exercise 12 asks you to prove the "moreover" part. Problem Set IV's two-step check is the first sentence of the theorem.

> **Worked example 4.2: the two-step check on the six workers**
>
> *Step (i): regress schooling on the other covariate.* With $S$ as the outcome and $A$ as the regressor, the slope is $S_{SA}/S_{AA} = 32/32 = 1$ and the intercept is $\bar S - 1 \times \bar A = 14 - 2 = 12$. The fitted values $12 + A$ are $(12, 12, 14, 16, 12, 18)$, and the residuals are
> $\hat r = S - 12 - A = (-2, 0, -2, -2, 4, 2)$.
> Check: they sum to 0, and $\sum_i A_i\hat r_i = 0 + 0 - 4 - 8 + 0 + 12 = 0$.
>
> *Step (ii): regress wages on the residuals.* $\sum_i \hat r_iY_i = -26 + 0 - 32 - 42 + 68 + 64 = 32$ and $\sum_i \hat r_i^{\,2} = 4 + 0 + 4 + 4 + 16 + 4 = 32$. The slope is $32/32 = 1$, exactly the multivariate coefficient $\hat\rho$ of Worked example 4.1.
>
> *Which workers carry the information?* Worker 2 has $\hat r = 0$: given a score of 0, twelve years of school is exactly what the auxiliary regression predicts, so this worker contributes nothing to $\hat\rho$. Worker 5 has the largest residual, $+4$: sixteen years of school with a score of 0 is unusually much schooling for that score, and that worker's wage gets the largest weight. The raw schooling slope (1.75) was driven heavily by worker 6, who has both the most school and the highest score; after partialling out the score, worker 6's schooling residual is only $+2$.
>
> *Partialling out Y too.* Regressing $Y$ on $A$ gives slope $S_{AY}/S_{AA} = 80/32 = 2.5$ and intercept $19 - 2.5 \times 2 = 14$, so $\tilde Y = Y - 14 - 2.5A = (-1, 1, -3, -3, 3, 3)$. Then $\sum_i\hat r_i\tilde Y_i = 2 + 0 + 6 + 6 + 12 + 6 = 32$, slope $32/32 = 1$ again, and the residuals $\tilde Y_i - 1 \times \hat r_i = (1, 1, -1, -1, -1, 1)$ are exactly the long-regression residuals.

The figure shows the anatomy at work. The left panel plots wages against raw schooling with the short regression line, slope 1.75. The right panel plots the same wages against the schooling *residual* $\hat r$; the fitted line there has slope 1, the multivariate coefficient. Notice how worker 6 moves from the far right edge of the left panel towards the middle of the right panel, while worker 5 moves to the far right. Partialling out the score re-sorts the workers by how unusual their schooling is for their score.

<!-- visual:f4-1 -->

### One caution about the two-step regression

The two-step method reproduces the coefficient exactly, but not quite the standard error. In step (ii) with $Y$ (not $\tilde Y$) on the left, the residuals are $Y_i - \bar Y - \hat\beta_1\hat r_i$, which still contain everything that $X_2, \ldots, X_K$ explain about $Y$. In Worked example 4.2 those residuals are $Y - 19 - \hat r = (-4, -4, -1, 4, -6, 11)$ with sum of squares 206, far larger than the long regression's 6. The standard error printed by software for step (ii) is therefore too large. With $\tilde Y$ on the left the residuals are right, but the software divides by $n - 1$ (or $n - 2$) degrees of freedom instead of the correct $n - K - 1$. Use the two-step regression to understand and to check coefficients, as the problem set asks, and read standard errors from the full regression.

## 4.4 Regression, causality and control

### When does a controlled comparison measure an effect?

Return to the potential outcomes of Section 4.1, with a yes/no treatment $D_i$ and a set of observed characteristics $X_i$ (test scores, family background, region). Randomization made treatment independent of potential outcomes. The weaker hope behind control is that treatment is *as good as random among people with the same* $X_i$.

> **Definition (conditional independence; selection on observables)**
>
> Treatment satisfies the **conditional independence assumption** (CIA) given $X$ if, for every value $x$, the potential outcomes $(Y_{0i}, Y_{1i})$ are independent of $D_i$ among people with $X_i = x$. Because the variables that drive selection into treatment are then all *observed* (they are in $X$), this is also called **selection on observables**.

> **Theorem 4.4 (control removes selection bias under the CIA)**
>
> Under the CIA, for every $x$ with people both treated and untreated,
> $E[Y_i \mid D_i = 1, X_i = x] - E[Y_i \mid D_i = 0, X_i = x] = E[Y_{1i} - Y_{0i} \mid X_i = x]$.

**Proof.** Repeat the decomposition of Section 4.1 inside the group $X_i = x$:

$$
\begin{aligned}
&E[Y_i \mid D_i = 1, X_i = x] - E[Y_i \mid D_i = 0, X_i = x]\\
&\quad= E[Y_{1i} - Y_{0i} \mid D_i = 1, X_i = x] + \big(E[Y_{0i} \mid D_i = 1, X_i = x] - E[Y_{0i} \mid D_i = 0, X_i = x]\big) .
\end{aligned}
$$

Under the CIA, $Y_{0i}$ is independent of $D_i$ given $X_i = x$, so its conditional mean does not depend on $D_i$ and the bracket is zero. Independence also gives $E[Y_{1i} - Y_{0i} \mid D_i = 1, X_i = x] = E[Y_{1i} - Y_{0i} \mid X_i = x]$. ∎

So within each cell of the control variables, a simple difference in means is a causal effect. The CIA is an assumption, not a theorem: nothing in the data can confirm that the observed $X$ captures *everything* that drives both treatment and outcomes. Its credibility comes from knowing how treatment was assigned. The next subsection shows what regression does with those within-cell comparisons.

### What regression does with the cells

Suppose $X_i$ takes $G$ values, so people fall into groups $g = 1, \ldots, G$, and we regress $Y_i$ on $D_i$ and a full set of group dummies (one dummy per group and no separate constant, or a constant and $G - 1$ dummies; the two are the same model). This is called **saturated** control: the regression places no restriction on how average outcomes differ across groups. In group $g$ let $n_g$ be the number of people, $p_g$ the share treated, and $\Delta_g = \bar Y_{1g} - \bar Y_{0g}$ the within-group difference in mean outcomes between treated and untreated.

> **Theorem 4.5 (regression with saturated controls averages the within-group comparisons)**
>
> The OLS coefficient on $D$ in the regression of $Y$ on $D$ and a full set of group dummies is
>
> $\hat\rho = \dfrac{\sum_g w_g\,\Delta_g}{\sum_g w_g}$, with weights $w_g = n_g\,p_g(1 - p_g)$.
>
> (Assume at least one group has $0 < p_g < 1$, so that $\sum_g w_g > 0$. A group with $p_g = 0$ or $p_g = 1$ has no within-group difference $\Delta_g$; its weight is zero and it drops out of both sums.)

**Proof.** Use the anatomy (Theorem 4.3). Step (i) regresses $D$ on the group dummies. The normal equation for the dummy of group $g$ says that the residuals sum to zero within group $g$; since the fitted value is the same for everyone in group $g$ (only that group's dummy is switched on), the fitted value must be the group mean of $D$, which is $p_g$. So the residual is $\hat r_i = D_i - p_g$ for a person in group $g$.

Step (ii): $\hat\rho = \sum_i \hat r_iY_i/\sum_i\hat r_i^{\,2}$. Split both sums by group. In group $g$ there are $n_gp_g$ treated people with mean outcome $\bar Y_{1g}$ and $n_g(1 - p_g)$ untreated with mean $\bar Y_{0g}$. Treated people have $\hat r_i = 1 - p_g$ and untreated have $\hat r_i = -p_g$, so

$$
\sum_{i \in g}\hat r_iY_i = (1 - p_g)\,n_gp_g\,\bar Y_{1g} - p_g\,n_g(1 - p_g)\,\bar Y_{0g} = n_gp_g(1 - p_g)\,\Delta_g = w_g\Delta_g ,
$$

$$
\sum_{i \in g}\hat r_i^{\,2} = n_gp_g(1 - p_g)^2 + n_g(1 - p_g)p_g^2 = n_gp_g(1 - p_g)\big[(1 - p_g) + p_g\big] = w_g .
$$

Adding over groups gives the result. ∎

Three lessons follow. First, the regression coefficient is built entirely from *within-group* comparisons: groups never get compared with each other, which is exactly what control promises. Second, if the effect is the same in every group ($\Delta_g = \Delta$ for all $g$, and the CIA holds), the coefficient equals that effect in expectation (in a finite sample the $\Delta_g$ are sample means and carry sampling noise). Third, if effects differ, regression weights groups by $n_gp_g(1 - p_g)$: most weight goes to large groups where treatment is close to a 50:50 split, and a group in which everybody or nobody is treated gets zero weight, because it contains no comparison at all. That last point is called the requirement of **overlap** (or common support).

> **Worked example 4.3: the payoff to a selective college, compared within application groups (invented numbers)**
>
> Students differ in ambition, and ambition affects both where they apply and how much they later earn. Suppose students fall into two groups according to the set of colleges that admitted them. Earnings are in thousands of dollars a year.
>
> | Group | Students $n_g$ | Share at selective college $p_g$ | Mean earnings, selective | Mean earnings, other |
> |---|---|---|---|---|
> | 1: admitted by selective colleges | 240 | 0.75 | 81 | 80 |
> | 2: admitted only by less selective colleges | 375 | 0.20 | 63 | 60 |
>
> *Raw comparison.* Group 1 sends $240 \times 0.75 = 180$ students to a selective college and 60 elsewhere; group 2 sends $375 \times 0.20 = 75$ and 300. The mean for selective-college students is $(180 \times 81 + 75 \times 63)/255 = 19{,}305/255 \approx 75.71$; for the others it is $(60 \times 80 + 300 \times 60)/360 = 22{,}800/360 \approx 63.33$. The raw gap is about 12.37 thousand dollars.
>
> *Within-group comparisons.* $\Delta_1 = 81 - 80 = 1$ and $\Delta_2 = 63 - 60 = 3$.
>
> *Weights.* $w_1 = 240 \times 0.75 \times 0.25 = 45$ and $w_2 = 375 \times 0.20 \times 0.80 = 60$.
>
> *Controlled estimate.* $\hat\rho = (45 \times 1 + 60 \times 3)/(45 + 60) = 225/105 = 15/7 \approx 2.14$.
>
> The raw gap of 12.37 is almost entirely selection: selective-college students come disproportionately from group 1, whose members earn about 20 thousand dollars more whichever college they attend. Within groups the payoff is 1 to 3 thousand dollars, and regression with a group dummy reports their weighted average.

The interactive below lets you change the groups and watch the two estimates. Make the within-group effects equal and the controlled estimate equals them exactly, whatever the shares; push one group's share towards 0 or 1 and watch its weight vanish.

<!-- visual:i4-2 -->

### The Krueger–Dale reading: selection on observables in practice

The 14.32 reading list for this unit includes Stacy Dale and Alan Krueger's paper "Estimating the Payoff to Attending a More Selective College: An Application of Selection on Observables and Unobservables" (*Quarterly Journal of Economics*, 2002). The following summary is the author's, from the published paper, not from the retained course materials. Students who attend highly selective colleges earn more later, but they were also stronger applicants. Dale and Krueger's idea was to compare students who applied to, and were admitted by, similar sets of colleges, and then made different choices about where to enroll. The set of admissions plays the role of the groups in Worked example 4.3: it is an observed variable that captures much of what admissions officers saw in the student, including traits that never appear in a data set. In this matched-applicant comparison, the estimated earnings advantage of attending a college with a higher average SAT score shrank to about zero for most students, far below the raw association; they found larger gains for students from low-income families.

The design shows both the power and the limit of control. The power: a well-chosen control variable can absorb selection that would otherwise be hopelessly unobservable. The limit: the CIA must be argued, not assumed. Students admitted to the same colleges who choose differently may still differ, for instance in motivation or money, and those differences are not in the control set.

### What not to control for

Control helps only for variables that are *not themselves affected by the treatment*. (Beyond the course's retained materials; this is a standard warning in the modern literature, for example in Angrist and Pischke's *Mostly Harmless Econometrics*.) Suppose you want the effect of schooling on wages and you "control for occupation", comparing people within the same occupation. Schooling changes occupations: it is one of the main channels through which it raises wages. Worse, among people in the same occupation, those with less schooling must have got there some other way, perhaps by being unusually able. The within-occupation comparison then contrasts educated people with *selected* less-educated people, and the selection bias returns through the back door. Exercise 15 works through a numerical case in which a randomly assigned treatment with a true effect of 2 shows an effect of 0 within an occupation. Variables measured before treatment, such as family background, a test taken before the schooling decision, or the set of colleges that admitted a student, are good controls. Variables determined after treatment, called **bad controls**, are not.

### Linear control for a continuous treatment

For a treatment like years of schooling, the regression version of the CIA is the course's schooling model, read causally: $Y_i = \alpha + \rho S_i + \gamma A_i + \varepsilon_i$ with $E[\varepsilon_i \mid S_i, A_i] = 0$. Then the population regression of $Y$ on $S$ and $A$ has exactly the coefficients $\alpha$, $\rho$, $\gamma$ (the conditional expectation function is this plane, and a linear CEF *is* the regression, as in Chapter 3). The multivariate coefficient on $S$ is the causal effect of schooling. The catch is that $A_i$ must be observed. When it is not, we can only run the regression without it, and the next section measures exactly what goes wrong.

## 4.5 Short versus long regressions: the omitted variables formula

### Two regressions, one relation

Lecture 11 of 14.32 compares two regressions. The **long regression** includes the variable we worry about:

$$
Y_i = \alpha + \rho S_i + \gamma A_i + e_i ,
$$

where $(\alpha, \rho, \gamma)$ are population regression coefficients, so that $e_i$ is uncorrelated with $S_i$ and $A_i$ by Theorem 4.1. The **short regression** leaves it out:

$$
Y_i = \alpha^{s} + \rho^{s} S_i + e^{s}_i ,
\qquad
\rho^{s} = \frac{\operatorname{Cov}(Y_i, S_i)}{\operatorname{Var}(S_i)} .
$$

The superscript $s$ marks "short". The question is how $\rho^s$ relates to $\rho$. The answer involves a third regression, the **auxiliary regression** of the omitted variable on the included one, $A_i = \tau + \delta_{AS}S_i + v_i$, whose slope is $\delta_{AS} = \operatorname{Cov}(A_i, S_i)/\operatorname{Var}(S_i)$.

> **Theorem 4.6 (omitted variables formula)**
>
> If $\operatorname{Var}(S) > 0$,
>
> $\rho^{s} = \rho + \gamma\,\delta_{AS}$.
>
> "Short equals long plus the effect of the omitted variable times the regression of the omitted on the included." The identical relation holds for the OLS estimates in any sample: $\hat\rho^{s} = \hat\rho + \hat\gamma\,\hat\delta_{AS}$.

**Proof.** Take the covariance of both sides of the long regression with $S_i$:

$$
\operatorname{Cov}(Y_i, S_i) = \rho\operatorname{Var}(S_i) + \gamma\operatorname{Cov}(A_i, S_i) + \operatorname{Cov}(e_i, S_i) .
$$

The last term is zero because the long-regression residual is uncorrelated with $S_i$. Divide by $\operatorname{Var}(S_i)$:

$$
\rho^{s} = \frac{\operatorname{Cov}(Y_i, S_i)}{\operatorname{Var}(S_i)} = \rho + \gamma\,\frac{\operatorname{Cov}(A_i, S_i)}{\operatorname{Var}(S_i)} = \rho + \gamma\,\delta_{AS} .
$$

The sample version is the same argument with sample covariances, using the sample normal equation $\sum_i(S_i - \bar S)\hat e_i = \sum_i S_i\hat e_i - \bar S\sum_i\hat e_i = 0$. ∎

The formula is pure algebra. It does not assume that the long regression is causal; it relates three sets of regression coefficients that always exist. It becomes a statement about *bias* when the long regression is the causal model: if $\rho$ is the causal effect of schooling, then $\gamma\delta_{AS}$ is the **omitted variables bias** of the short regression, the amount by which leaving $A$ out distorts the estimate.

> **Worked example 4.4: accounting for the 0.75**
>
> In Worked example 4.1 the short slope was 1.75 and the long coefficients were $\hat\rho = 1$ and $\hat\gamma = 1.5$. The auxiliary regression of $A$ on $S$ has slope $\hat\delta_{AS} = S_{SA}/S_{SS} = 32/64 = 0.5$ (and intercept $2 - 0.5 \times 14 = -5$): each extra year of schooling goes with half a point more on the test.
>
> The formula: $\hat\rho + \hat\gamma\hat\delta_{AS} = 1 + 1.5 \times 0.5 = 1.75 = \hat\rho^{s}$. Exactly, not approximately.
>
> The story in words: a worker with one more year of school has, on average, 0.5 more test points; each point is worth \$1.50 an hour at fixed schooling; so the short regression credits schooling with an extra $0.5 \times 1.5 = 0.75$ dollars that really belong to the test score.

The figure shows the same six workers, coloured by test score. Within each score level the wage rises by \$1 per year of school (the parallel dashed lines are the long regression $2 + S + 1.5A$ at $A = 0, 2, 4, 6$). The steeper solid line is the short regression. It is steeper because high-score workers, who sit higher up for reasons unrelated to school, are also concentrated at the right.

<!-- visual:f4-2 -->

### Signing the bias

Often the omitted variable is unmeasured, so neither $\gamma$ nor $\delta_{AS}$ can be computed. Their *signs* can usually be argued from economics, and the sign of the bias is the product of the two signs.

| | $\delta_{AS} > 0$ (omitted variable rises with $S$) | $\delta_{AS} < 0$ (omitted variable falls with $S$) |
|---|---|---|
| $\gamma > 0$ (omitted variable raises $Y$) | upward bias: $\rho^s > \rho$ | downward bias: $\rho^s < \rho$ |
| $\gamma < 0$ (omitted variable lowers $Y$) | downward bias: $\rho^s < \rho$ | upward bias: $\rho^s > \rho$ |

If either factor is zero there is no bias. In particular, leaving out a variable that is uncorrelated with $S$ ($\delta_{AS} = 0$) does not change the coefficient on $S$, however strongly that variable affects $Y$; and leaving out a variable that has no effect on $Y$ given $S$ ($\gamma = 0$) does no harm either. Omitted variables bias needs both ingredients: the omitted variable must matter for the outcome *and* be correlated with the included regressor.

The classic application is the one in the recitation notes. Ability is unobserved, so the regression of log wages on schooling is the short regression, and the notes state that, by the omitted variables bias formula, its probability limit is $\rho + \gamma\delta_{AS}$, where $\delta_{AS}$ is the coefficient from the bivariate regression of ability on schooling. If more able people earn more at given schooling ($\gamma > 0$) and also get more schooling ($\delta_{AS} > 0$), the short regression overstates the return to schooling, which is called **ability bias**. The notes then name the two remedies: put in enough covariates that schooling is no longer correlated with the error (they remark that test scores have been tried, with results that are not fully convincing), or find an instrumental variable, the subject of Chapter 9.

Use the interactive to build intuition for the table. Drag the point to choose $\delta_{AS}$ (horizontal) and $\gamma$ (vertical); the background colour shows the sign and size of the bias $\gamma\delta_{AS}$, and the readout compares the short coefficient with the true $\rho$.

<!-- visual:i4-1 -->

### The formula with other controls

Regressions in practice already contain controls $X$ (sex, race, experience) when we worry about one more omitted variable. The formula survives unchanged in form.

> **Theorem 4.6′ (omitted variables formula with controls)**
>
> Let the long regression be $Y = \alpha + \rho S + \beta' X + \gamma A + e$ and the short regression $Y = \alpha^s + \rho^s S + \beta^{s\prime}X + e^s$, where $X$ stands for any list of controls and $\beta' X$ for $\beta_1X_1 + \cdots + \beta_mX_m$. Then $\rho^s = \rho + \gamma\,\delta$, where $\delta$ is the coefficient on $S$ in the regression of $A$ on $S$ and $X$. The same holds for OLS estimates.

**Proof.** Let $\tilde S$ be the residual from regressing $S$ on $X$. By the anatomy (Theorem 4.2), $\rho^s = \operatorname{Cov}(Y, \tilde S)/\operatorname{Var}(\tilde S)$. Take the covariance of the long regression with $\tilde S$. Each $X_j$ is uncorrelated with $\tilde S$; $e$ is uncorrelated with $S$ and with every $X_j$, and $\tilde S$ is a linear combination of a constant, $S$ and the $X_j$, so $e$ is uncorrelated with $\tilde S$; and $\operatorname{Cov}(S, \tilde S) = \operatorname{Var}(\tilde S)$ as in the proof of Theorem 4.2. So $\operatorname{Cov}(Y, \tilde S) = \rho\operatorname{Var}(\tilde S) + \gamma\operatorname{Cov}(A, \tilde S)$. Divide by $\operatorname{Var}(\tilde S)$; by the anatomy again, $\operatorname{Cov}(A, \tilde S)/\operatorname{Var}(\tilde S)$ is the coefficient on $S$ in the regression of $A$ on $S$ and $X$. ∎

The relevant correlation is now the *partial* one: what matters is whether $A$ is related to the part of $S$ not explained by $X$. This cuts both ways. An omitted variable that is correlated with $S$ only through $X$ causes no bias once $X$ is controlled. And, less obviously, an omitted variable that is completely uncorrelated with $S$ *can* cause bias once a control correlated with both is added; Exercise 16 builds an example in which adding a control moves the coefficient away from the truth.

### What adding a control does to the coefficient and its precision

Putting the pieces together, consider adding a variable $A$ to a regression of $Y$ on $S$:

1. If $A$ is uncorrelated with $S$ (given the other controls), the coefficient on $S$ does not change. If $A$ also predicts $Y$, the residual variance falls and the coefficient becomes more precise (Section 4.6).
2. If $A$ is correlated with $S$ and predicts $Y$, the coefficient on $S$ changes by $-\gamma\delta$: this is the case where control matters.
3. If $A$ is correlated with $S$ but does not predict $Y$ given $S$, the coefficient on $S$ is unaffected in the population but its standard error rises, because less independent variation in $S$ is left (Section 4.6).

The OVB formula also works in reverse. If you know the short coefficient and have outside evidence on $\gamma$ and $\delta$, the long coefficient is $\rho = \rho^s - \gamma\delta$. Exercise 10 applies this to the Card printout of Chapter 3.

## 4.6 Sampling properties of multivariate OLS

### The assumptions

Chapter 3 listed assumptions A1 to A5 for the bivariate model. Their multivariate versions, for the model $Y = \beta_0 + \beta_1X_1 + \cdots + \beta_KX_K + \varepsilon$, are:

1. **A1 (linear model).** In the population, $Y = \beta_0 + \beta_1X_1 + \cdots + \beta_KX_K + \varepsilon$ for some numbers $\beta_0, \ldots, \beta_K$.
2. **A2 (random sampling).** The observations $(Y_i, X_{1i}, \ldots, X_{Ki})$ are independent draws from that population.
3. **A3 (no perfect collinearity).** In the sample, no regressor is constant and none is an exact linear combination of the others.
4. **A4 (zero conditional mean).** $E[\varepsilon \mid X_1, \ldots, X_K] = 0$.
5. **A5 (homoskedasticity).** $\operatorname{Var}(\varepsilon \mid X_1, \ldots, X_K) = \sigma^2$.

A4 is where causality and the OVB formula meet the statistics. If the true model is the long regression and we estimate the short one, the short model's error is $\gamma A_i + e_i$, which is correlated with $S_i$ whenever $\gamma\delta_{AS} \ne 0$. A4 then fails for the short regression, and the theorems below do not apply to it.

### Unbiasedness, through the anatomy

> **Theorem 4.7 (unbiasedness of multivariate OLS)**
>
> Under A1 to A4, $E[\hat\beta_k \mid \mathbf{X}] = \beta_k$ for each $k$, where $\mathbf{X}$ denotes all the regressor values in the sample.

**Proof.** Take $k = 1$; the others are identical. By Theorem 4.3, $\hat\beta_1 = \sum_i \hat r_iY_i/\sum_i\hat r_i^{\,2}$, where $\hat r_i$ are the residuals from regressing $X_1$ on the other regressors. Substitute A1, $Y_i = \beta_0 + \beta_1X_{1i} + \cdots + \beta_KX_{Ki} + \varepsilon_i$:

$$
\sum_i \hat r_iY_i = \beta_0\sum_i\hat r_i + \beta_1\sum_i\hat r_iX_{1i} + \sum_{k=2}^K\beta_k\sum_i\hat r_iX_{ki} + \sum_i\hat r_i\varepsilon_i .
$$

The auxiliary normal equations give $\sum_i \hat r_i = 0$ and $\sum_i\hat r_iX_{ki} = 0$ for $k \ge 2$. For the remaining sum, write $X_{1i} = \hat X_{1i} + \hat r_i$ with $\hat X_{1i}$ the auxiliary fitted value, a combination of a constant and $X_{2i}, \ldots, X_{Ki}$; hence $\sum_i\hat r_i\hat X_{1i} = 0$ and $\sum_i\hat r_iX_{1i} = \sum_i\hat r_i^{\,2}$. Therefore

$$
\hat\beta_1 = \beta_1 + \frac{\sum_i\hat r_i\varepsilon_i}{\sum_i\hat r_i^{\,2}} .
$$

The $\hat r_i$ are functions of the regressors only, so conditional on $\mathbf{X}$ they are constants, and by A2 and A4, $E[\varepsilon_i \mid \mathbf{X}] = E[\varepsilon_i \mid X_{1i}, \ldots, X_{Ki}] = 0$. So $E[\hat\beta_1 \mid \mathbf{X}] = \beta_1$. A3 guarantees $\sum_i\hat r_i^{\,2} > 0$. ∎

This is the bivariate proof of Chapter 3 with $\hat r_i$ in place of $X_i - \bar X$. The anatomy is what makes the multivariate case no harder than the bivariate one.

### Variance, and why collinearity costs precision

> **Theorem 4.8 (sampling variance of a multivariate coefficient)**
>
> Under A1 to A5,
>
> $\operatorname{Var}(\hat\beta_k \mid \mathbf{X}) = \dfrac{\sigma^2}{\sum_i\hat r_i^{\,2}} = \dfrac{\sigma^2}{\mathrm{SST}_k\,(1 - R_k^2)}$,
>
> where $\mathrm{SST}_k = \sum_i(X_{ki} - \bar X_k)^2$ and $R_k^2$ is the $R^2$ of the regression of $X_k$ on the other regressors.

**Proof.** From the proof of Theorem 4.7, $\hat\beta_k - \beta_k = \sum_i\hat r_i\varepsilon_i/\sum_i\hat r_i^{\,2}$, a weighted sum of the errors with weights fixed given $\mathbf{X}$. The errors are independent across $i$ (A2) with conditional variance $\sigma^2$ (A5), so the variance of the sum is the sum of the variances:

$$
\operatorname{Var}(\hat\beta_k \mid \mathbf{X}) = \frac{\sum_i\hat r_i^{\,2}\,\sigma^2}{\big(\sum_i\hat r_i^{\,2}\big)^2} = \frac{\sigma^2}{\sum_i\hat r_i^{\,2}} .
$$

Finally, $\sum_i\hat r_i^{\,2}$ is the sum of squared residuals of the auxiliary regression, and by the definition of $R^2$ (Chapter 3) that equals $\mathrm{SST}_k(1 - R_k^2)$. ∎

The formula names three sources of precision. A smaller error variance $\sigma^2$ helps. More spread in $X_k$ (larger $\mathrm{SST}_k$) helps; it grows roughly in proportion to $n$. And a smaller $R_k^2$ helps: the more the other regressors already explain $X_k$, the less independent variation is left to identify its coefficient. The factor $1/(1 - R_k^2)$ is the **variance inflation factor**. When it is large we speak of **multicollinearity**. Perfect collinearity ($R_k^2 = 1$) makes the variance infinite, which is A3 failing; high but imperfect collinearity is not a violation of anything, just a lack of information.

The unknown $\sigma^2$ is estimated by

$$
s^2 = \frac{\mathrm{SSR}}{n - K - 1} = \frac{1}{n - K - 1}\sum_i\hat\varepsilon_i^{\,2} ,
$$

which is unbiased under A1 to A5. The divisor counts **degrees of freedom**: the residuals satisfy $K + 1$ normal equations, so only $n - K - 1$ of them are free; with $K = 1$ this is Chapter 3's $n - 2$ (the proof of unbiasedness generalises Chapter 3's but needs matrix algebra and is omitted). The standard error is $\mathrm{se}(\hat\beta_k) = s/\sqrt{\mathrm{SST}_k(1 - R_k^2)}$. If the errors are also normal, $(\hat\beta_k - \beta_k)/\mathrm{se}(\hat\beta_k)$ has a $t$ distribution with $n - K - 1$ degrees of freedom; in large samples it is approximately standard normal without normality, by the same argument as in Chapter 3.

> **Worked example 4.5: standard errors for the six workers**
>
> *Long regression.* $\mathrm{SSR} = 6$ (six residuals of $\pm 1$), $n - K - 1 = 6 - 2 - 1 = 3$, so $s^2 = 2$. For $\hat\rho$: $\mathrm{SST}_S = 64$ and the auxiliary $R^2$ is $R_S^2 = S_{SA}^2/(S_{SS}S_{AA}) = 32^2/(64 \times 32) = 0.5$, so $\mathrm{SST}_S(1 - R_S^2) = 32$, matching $\sum_i\hat r_i^{\,2} = 32$ from Worked example 4.2. Then $\mathrm{se}(\hat\rho) = \sqrt{2/32} = 0.25$ and $t = 1/0.25 = 4$. For $\hat\gamma$: $\mathrm{SST}_A(1 - R_A^2) = 32 \times 0.5 = 16$, $\mathrm{se}(\hat\gamma) = \sqrt{2/16} \approx 0.354$, $t \approx 4.24$. With 3 degrees of freedom, $t_{3,\,0.975} = 3.182$, so both coefficients are significantly different from zero at the 5 percent level.
>
> *Short regression.* $\mathrm{SST}_Y = 36 + 16 + 9 + 4 + 4 + 169 = 238$ and the explained sum of squares is $1.75^2 \times 64 = 196$, so $\mathrm{SSR} = 42$, $s^2 = 42/4 = 10.5$ and $\mathrm{se}(\hat\rho^s) = \sqrt{10.5/64} \approx 0.405$.
>
> *Comparison.* Adding $A$ doubled the variance inflation factor (from 1 to 2) but cut $s^2$ from 10.5 to 2, so the standard error of the schooling coefficient fell from 0.405 to 0.25. $R^2$ rose from $196/238 \approx 0.824$ to $1 - 6/238 \approx 0.975$.

### Large samples and goodness of fit

Under random sampling, OLS is **consistent** for the population regression coefficients: as $n$ grows, $\hat\beta_k$ converges in probability to $\beta_k$, because sample covariances converge to population covariances (the law of large numbers) and $\hat\beta_k$ is a continuous function of them. This holds whether or not the regression is causal. Applied to the short regression it says that $\hat\rho^s$ converges to $\rho + \gamma\delta_{AS}$, which is the recitation notes' version of the formula: omitted variables bias is not a small-sample problem and does not go away with more data.

Two remarks about $R^2$. It never falls when a regressor is added, because the least-squares problem with an extra coefficient can always set it to zero and do at least as well. So a higher $R^2$ alone is no argument for a longer regression. The **adjusted** $R^2$, $\bar R^2 = 1 - \dfrac{\mathrm{SSR}/(n - K - 1)}{\mathrm{SST}/(n - 1)}$, charges for degrees of freedom: for the six workers it is $1 - 2/(238/5) \approx 0.958$ for the long regression and $1 - 10.5/(238/5) \approx 0.779$ for the short one. Neither number says anything about whether a coefficient is causal; that question was settled, or not, in Section 4.4.

## 4.7 Application: wine prices and the weather

### From one regressor to three

Chapter 3 estimated the wine investor's discount rate $r$ from the regression of log auction price on age, $\ln f(J) \approx rJ + \ln f(0)$ (Problem Set II). It ended by noticing that neighbouring vintages differ in price far more than age can explain. Problem Set III takes the next step. A major determinant of wine quality besides age is the weather in the year the grapes grew; good grapes come from hot, dry summers. The problem set lets the price at bottling depend on the weather through a Cobb–Douglas function

$$
f(0) = \eta_t\,W_t^{\beta}\,H_t^{\gamma} \quad\text{for a wine bottled in year } t,
$$

where $W_t$ is average rainfall in August and September, $H_t$ is average temperature in July and August, and $\eta_t$ (eta) is an unobserved random shock, independent of $W_t$ and $H_t$. The exponents $\beta$ and $\gamma$ are **elasticities**: a 1 percent increase in rainfall changes the price at bottling by approximately $\beta$ percent, holding temperature fixed. (The problem set uses its own symbols for the shock; we write $\eta_t$ to avoid a clash with the regression error.)

Take logarithms: $\ln f(0) = \ln\eta_t + \beta\ln W_t + \gamma\ln H_t$. Substituting into the asset-pricing equation of Chapter 3 gives a regression with three regressors,

$$
\ln P_t = \mu + rJ_t + \beta\ln W_t + \gamma\ln H_t + u_t ,
$$

where $P_t$ is the auction price of vintage $t$, $J_t$ its age, $\mu = E[\ln\eta_t]$ and $u_t = \ln\eta_t - \mu$ has mean zero. Because the shock is independent of the weather, and age is fixed by the calendar, A4 is plausible for this equation. The Cobb–Douglas form is what made the model linear: logs turn products and powers into sums and multiples.

The problem set asks for a sequence of regressions on the vintages from 1952 on, the years for which weather data are available: (a) the original age-only equation, (b) age and rainfall (setting $\gamma = 0$), (c) age, rainfall and temperature, then (d) an F-test that $\beta = \gamma = 0$ and (e) forecasts for the 1984 and 1985 vintages. The course's data set is not in the retained materials, so we work with **invented** data shaped like it: 16 vintages, sold at auction in 1986.

| Vintage | Age $J$ | Temperature $H$ (°C) | Rainfall $W$ (mm) | $\ln P$ |
|---|---|---|---|---|
| 1952 | 34 | 16.6 | 41 | 4.59 |
| 1953 | 33 | 16.9 | 118 | 4.36 |
| 1955 | 31 | 18.1 | 71 | 4.89 |
| 1957 | 29 | 17.5 | 59 | 4.80 |
| 1959 | 27 | 16.2 | 64 | 4.23 |
| 1961 | 25 | 17.3 | 63 | 4.39 |
| 1962 | 24 | 16.9 | 91 | 4.06 |
| 1964 | 22 | 17.4 | 77 | 4.31 |
| 1966 | 20 | 16.5 | 134 | 3.74 |
| 1967 | 19 | 17.6 | 42 | 4.69 |
| 1970 | 16 | 17.7 | 80 | 4.17 |
| 1971 | 15 | 18.5 | 59 | 4.56 |
| 1973 | 13 | 17.8 | 105 | 3.97 |
| 1975 | 11 | 18.0 | 38 | 4.50 |
| 1976 | 10 | 16.8 | 71 | 3.78 |
| 1978 | 8 | 19.1 | 86 | 4.40 |

### Three regressions, and why r moves

Running the three regressions (standard errors in parentheses) gives:

| | (1) age only | (2) age, rainfall | (3) age, rainfall, temperature |
|---|---|---|---|
| Age $J$: $\hat r$ | 0.0165 (0.0098) | 0.0159 (0.0076) | 0.0317 (0.0028) |
| $\ln W$: $\hat\beta$ | | −0.561 (0.175) | −0.455 (0.056) |
| $\ln H$: $\hat\gamma$ | | | 5.863 (0.535) |
| Intercept | 3.992 | 6.392 | −11.142 |
| SSR | 1.4209 | 0.7942 | 0.0722 |
| $R^2$ | 0.169 | 0.536 | 0.958 |
| Degrees of freedom | 14 | 13 | 12 |

> **Worked example 4.6: reading the wine regressions with the OVB formula**
>
> *Column (1).* On this 1952-and-later sample the age-only regression gives $\hat r = 0.0165$ with standard error 0.0098: $t \approx 1.69$, not significant at 5 percent with 14 degrees of freedom ($t_{14,\,0.975} = 2.145$). The ages span only 8 to 34 years, so $\mathrm{SST}_J$ is small and the slope is imprecise, unlike Chapter 3's century of vintages.
>
> *From (1) to (2): adding rainfall barely moves r.* The coefficient falls by $0.0165 - 0.0159 = 0.00065$ (unrounded: $0.016535 - 0.015882 = 0.000653$). The OVB formula says this change equals $\hat\beta\,\hat\delta_{WJ}$, where $\hat\delta_{WJ}$ is the slope from regressing $\ln W$ on $J$. In these data $\hat\delta_{WJ} = -0.0011648$: rainfall is essentially unrelated to age (their correlation is $-0.027$). Indeed $(-0.56074)(-0.0011648) = 0.000653$. Rainfall strongly affects price ($\hat\beta = -0.56$, $t \approx -3.2$), but because it is not correlated with age, leaving it out caused almost no bias. What adding it did change is precision: the SSR fell from 1.42 to 0.79, and the standard error of $\hat r$ fell from 0.0098 to 0.0076. This is case 1 of Section 4.5.
>
> *From (2) to (3): adding temperature doubles r.* Now $\hat r$ rises from 0.0159 to 0.0317. The omitted-variable formula with controls (Theorem 4.6′) says $\hat r_{(2)} = \hat r_{(3)} + \hat\gamma\,\hat\delta$, where $\hat\delta$ is the coefficient on $J$ in the regression of $\ln H$ on $J$ and $\ln W$. Here $\hat\delta = -0.0026947$, and $\hat\gamma\hat\delta = 5.86280 \times (-0.0026947) \approx -0.0157985$, so $0.0316808 - 0.0157985 = 0.0158823$, exactly column (2) to the digits shown. Temperature has a large positive effect on price ($\gamma > 0$) and is *negatively* related to age in this sample ($\delta < 0$): in our invented data the more recent vintages, which are the younger wines at the 1986 auction, came from warmer summers. Young wines were better wines, and the age-only regression mistook their quality for a smaller aging premium. Downward bias, as the sign table predicts.
>
> *Interpretation of column (3).* Holding the weather fixed, each year of age raises the price by about 3.2 percent ($e^{0.0317} - 1 \approx 0.032$), consistent with an investor's discount rate near 3 percent. A 10 percent wetter harvest season lowers the price by about 4.2 percent ($1.1^{-0.455} \approx 0.958$; the elasticity's rule of thumb, $10 \times 0.455 \approx 4.6$ percent, is the small-change approximation); a summer 1°C warmer than 17°C raises it by a factor $(18/17)^{5.863} \approx 1.40$, about 40 percent.

The figure plots the three estimates of $r$ with 95 percent confidence intervals. Look at how the interval *narrows* from (1) to (2) without moving, and then *jumps* and narrows further from (2) to (3). The first change is the precision gain from a control uncorrelated with age; the second is the removal of an omitted variable bias.

<!-- visual:f4-3 -->

### Testing rainfall and temperature jointly: the F-test

Part (d) of the problem asks whether the weather matters at all: test the joint hypothesis $\beta = 0$ and $\gamma = 0$. Two separate $t$-tests do not answer a joint question, because they ignore the correlation between the two estimates and because "reject if either rejects" does not have a 5 percent error rate. The standard tool compares the fit of the regression with and without the restrictions.

> **Definition (F statistic for q linear restrictions)**
>
> Let $\mathrm{SSR}_{u}$ be the sum of squared residuals of the **unrestricted** model, with $K$ regressors plus a constant, and $\mathrm{SSR}_{r}$ that of the **restricted** model, estimated with the $q$ restrictions imposed. The F statistic is
>
> $F = \dfrac{(\mathrm{SSR}_{r} - \mathrm{SSR}_{u})/q}{\mathrm{SSR}_{u}/(n - K - 1)}$.
>
> Under A1 to A5 with normal errors, if the restrictions are true, $F$ has an F distribution with $q$ and $n - K - 1$ degrees of freedom. Large values reject.

Why this form? Imposing restrictions can only raise the SSR (the restricted minimisation has fewer free coefficients), so the numerator is never negative. If the restrictions are true, the rise should be no bigger than what noise alone produces; dividing by $q$ gives the rise per restriction, and dividing by $s^2 = \mathrm{SSR}_u/(n - K - 1)$ measures it in units of the error variance. When the restricted and unrestricted models have the same dependent variable, dividing numerator and denominator by SST gives the equivalent **R-squared form** $F = \dfrac{(R_u^2 - R_r^2)/q}{(1 - R_u^2)/(n - K - 1)}$. Chapter 5 develops F-tests for general linear restrictions, with dummy variables and interactions; here we need only the exclusion of a set of regressors.

> **Worked example 4.7: do the weather variables matter?**
>
> The unrestricted model is column (3): $\mathrm{SSR}_u = 0.072226$, $n - K - 1 = 16 - 3 - 1 = 12$. Setting $\beta = \gamma = 0$ gives column (1): $\mathrm{SSR}_r = 1.420864$. With $q = 2$,
>
> $F = \dfrac{(1.420864 - 0.072226)/2}{0.072226/12} = \dfrac{0.674319}{0.0060188} \approx 112.0$.
>
> The 5 percent critical value of the F distribution with 2 and 12 degrees of freedom is 3.885. The weather variables are overwhelmingly jointly significant. The R-squared form gives the same answer: $R_u^2 = 0.95777$, $R_r^2 = 0.16928$, and $\big((0.95777 - 0.16928)/2\big)/\big((1 - 0.95777)/12\big) \approx 112.0$.

### Forecasting the price at bottling

Part (e) asks for the predicted price of the 1984 and 1985 vintages in the year they are bottled, from their weather. At bottling the age is $J = 0$, so the fitted model predicts

$$
\widehat{\ln f(0)} = \hat\mu + \hat\beta\ln W + \hat\gamma\ln H = -11.1417 - 0.45535\ln W + 5.86280\ln H .
$$

Suppose (invented numbers again) that 1984 had a cool, wet harvest, $W = 110$ mm and $H = 16.4$°C, and 1985 a hot, dry one, $W = 45$ mm and $H = 18.9$°C. Then:

- 1984: $\ln 110 = 4.70048$ and $\ln 16.4 = 2.79728$, so $\widehat{\ln f(0)} = -11.1417 - 2.14036 + 16.39990 \approx 3.1179$ and the forecast price is $e^{3.1179} \approx 22.6$.
- 1985: $\ln 45 = 3.80666$ and $\ln 18.9 = 2.93916$, so $\widehat{\ln f(0)} = -11.1417 - 1.73336 + 17.23171 \approx 4.3567$ and the forecast price is $e^{4.3567} \approx 78.0$.

The model predicts that the 1985 vintage, at bottling, will be worth more than three times the 1984 vintage ($e^{4.3567 - 3.1179} = e^{1.2388} \approx 3.45$). This is the logic behind well-known attempts to price Bordeaux vintages from weather alone, long before anyone has tasted the wine.

Two cautions. The forecast sets $J = 0$, outside the range of ages in the data (8 to 34); it relies on the log-linear shape holding all the way down to age 0. And it predicts the *log* price; exponentiating the predicted log gives a prediction of the median price, which is somewhat below the predicted mean when the errors are spread out (a standard property of logs, beyond the course). A complete answer would also attach a forecast interval, which needs the variance of $\hat\mu + \hat\beta\ln W + \hat\gamma\ln H$ (a combination of correlated estimates) plus the variance of a new error.

## 4.8 Application: wages, potential experience and a quadratic profile

### Constructing potential experience

Problem Set IV turns to the March 1992 Current Population Survey (CPS): log weekly and hourly wages, age, sex, race and years of schooling for men and women aged 25 to 50. Besides schooling, labour market experience matters for wages: wages generally rise with experience, though not at a constant rate. The CPS does not record how many years a person has worked. The problem set asks you to construct **potential experience**

$$
\text{potential experience} = \text{age} - \text{education} - 6 .
$$

The rationale: children start school at about age 6; if someone went straight through $E$ years of school, they left at age $E + 6$, and if they have worked ever since, at age $a$ they have $a - E - 6$ years of experience. It is "potential" because it counts the years a person *could* have worked since leaving school, not the years they *did* work. It overstates actual experience for anyone who spent time unemployed, out of the labour force (for example raising children), in military service, or working part time; it also miscounts for people who started school late, repeated grades, or studied while working. Because career interruptions were more common for women in 1992, potential experience is a noisier measure of actual experience for women than for men, one reason the problem set goes on to let the experience profile differ by sex (Chapter 5).

### Checking for implausible values

Part (b) asks you to check the distribution of the constructed variable and set implausible values to missing. A few records show what to look for:

| Person | Age | Education | Potential experience | Verdict |
|---|---|---|---|---|
| a | 25 | 12 | 7 | plausible |
| b | 26 | 21 | −1 | implausible: negative |
| c | 50 | 0 | 44 | possible but worth checking: implies work from age 6 |
| d | 25 | 18 | 1 | plausible: a recent graduate |
| e | 31 | 20 | 5 | plausible |

Negative values are impossible, so they signal a coding problem (in age or education) or a person who reports more schooling than the formula allows; set them to missing. Very large values for people with little schooling are logically possible but imply work at an implausibly young age; how to treat them is a judgment call that should be stated. In a sample aged 25 to 50 the formula can never exceed 44, so anything larger is a data error. The general lesson: always look at the distribution (a frequency table or histogram) of every variable you construct before you put it in a regression.

### A trap: perfect collinearity

Because potential experience is an exact linear function of age and education, a regression cannot include all three: A3 fails, and software will drop one of them or refuse to run. Including any two is fine, and two of the choices are the same model in disguise. If $\ln w = a + b\,E + c\,X$ with $X = \text{age} - E - 6$, then substituting gives

$$
\ln w = (a - 6c) + (b - c)\,E + c\,\text{age} .
$$

So the schooling coefficient "holding experience fixed" is $b$, while the schooling coefficient "holding age fixed" is $b - c$. Both are correct answers to different questions: at a fixed age, one more year of school means one less year of potential experience, and the coefficient $b - c$ nets out that lost experience. What a multivariate coefficient means depends on what else is in the regression. (Once experience enters as a quadratic, as below, the two parametrisations are no longer exactly equivalent, because $X^2$ is not a linear function of age and education.)

### The quadratic experience profile

Part 2 of the problem regresses log hourly wages on sex, a full set of race dummies, years of schooling and a **quadratic** in potential experience $X$:

$$
\ln w_i = \beta_0 + \beta_1X_i + \beta_2X_i^2 + \rho\,E_i + (\text{sex and race terms}) + \varepsilon_i .
$$

A quadratic allows wages to rise steeply early in a career and then flatten or fall, the "not necessarily at a constant rate" of the problem set. With the other variables held fixed, the slope of the profile is the derivative

$$
\frac{\partial\,\ln w}{\partial X} = \beta_1 + 2\beta_2X ,
$$

so the effect of one more year of experience *depends on how much experience you already have*. Neither $\beta_1$ nor $\beta_2$ alone is "the effect of experience". If $\beta_2 < 0$, the profile is a downward-opening parabola; setting the derivative to zero gives its peak, and the second derivative $2\beta_2 < 0$ confirms it is a maximum:

$$
X^\ast = -\frac{\beta_1}{2\beta_2} .
$$

> **Worked example 4.8: where does the profile peak? (illustrative estimates)**
>
> Suppose the regression returns $\hat\beta_1 = 0.048$ and $\hat\beta_2 = -0.0008$ (invented, but of a plausible order of magnitude).
>
> *Peak.* $X^\ast = -0.048/(2 \times (-0.0008)) = 0.048/0.0016 = 30$ years of potential experience.
>
> *Age at the peak.* A high school graduate has 12 years of schooling, so potential experience 30 means age $30 + 12 + 6 = 48$. A college graduate (16 years) would reach the peak at 52, beyond the oldest person in the sample (50): that part of the profile is an extrapolation, determined entirely by the quadratic shape rather than by data.
>
> *Slopes along the way.* At $X = 10$ the slope is $0.048 + 2(-0.0008)(10) = 0.032$: at 10 years of experience, one more year raises wages by about 3.2 percent. At $X = 20$ it is 0.016, at $X = 30$ it is 0, and at $X = 40$ it is $-0.016$.
>
> *Total growth.* From $X = 0$ to the peak, log wages rise by $0.048 \times 30 - 0.0008 \times 900 = 1.44 - 0.72 = 0.72$, so wages roughly double ($e^{0.72} \approx 2.05$).

The figure draws this profile with the tangent line at 10 years and the peak marked. Notice how the tangent line (slope 0.032) is much flatter than the coefficient $\hat\beta_1 = 0.048$ would suggest: $\hat\beta_1$ is the slope only at $X = 0$.

<!-- visual:f4-4 -->

A note on what "holding experience constant" means for the schooling coefficient here. The coefficient $\rho$ compares people with the same potential experience, sex and race but different schooling. Since potential experience is age minus schooling minus 6, those people differ in age as well: more schooling at the same experience means being older. That is the reparametrisation point above in action.

### The two-step check for the schooling coefficient

Problem Set IV asks you to verify the schooling coefficient manually. In pseudo-code, with the variable names of your data set:

```
step 1: regress educ on male, race dummies, exper, exper^2   -> save residual r
step 2: regress lhwage on r                                  -> slope = coefficient on educ
compare: regress lhwage on educ, male, race dummies, exper, exper^2
```

By Theorem 4.3 the slope in step 2 equals the coefficient on education in the full regression to every printed digit, with the caveat of Section 4.3 that its standard error does not. Step 1 also teaches something: its $R^2$ is $R_E^2$ in Theorem 4.8, so it tells you how much of the variation in schooling is used up by the controls and how much is left to estimate the return to schooling.

## 4.9 Application: what dropping region dummies does

Problem Set V asks students to replicate Alan Krueger's 1993 study "How Computers Have Changed the Wage Structure", which estimates how much more workers who use a computer at work earn, with controls for schooling, experience and other characteristics, including region dummies. One question asks students to rerun the regression in Table II, column (6), without the region dummies, to say whether the results change much, and to say what the descriptive numbers in Table I suggest the consequences are likely to be. That last request is an invitation to use the omitted variables formula *before* running anything.

With several omitted variables the formula simply adds up their contributions. Let the long regression contain the computer-use dummy $D$ and region dummies $R_1, \ldots, R_m$ (one region is left out as the base category; Chapter 5 explains why one must be), with coefficients $\gamma_1, \ldots, \gamma_m$. Dropping all of them gives

$$
\rho^s = \rho + \sum_{g=1}^m \gamma_g\,\delta_g ,
$$

where $\delta_g$ is the coefficient on $D$ in the regression of $R_g$ on $D$ and the remaining controls. The proof is Theorem 4.6′ with $\gamma A$ replaced by $\sum_g\gamma_gR_g$: the covariance argument goes through term by term. If the remaining controls are ignored, $\delta_g$ is the coefficient from regressing a dummy on a dummy, which by the result of Chapter 3 is a difference in means: the share of computer users living in region $g$ minus the share of non-users living there. Those are exactly the kind of descriptive means a paper's first table reports.

> **Worked example 4.9: reading off the bias from regional shares (invented numbers)**
>
> Suppose the descriptive table shows these regional shares, and the long regression (with the South as base region) gives these region coefficients in log wages:
>
> | Region | Share among computer users | Share among non-users | Difference $\delta_g$ | Coefficient $\gamma_g$ |
> |---|---|---|---|---|
> | Northeast | 0.24 | 0.20 | 0.04 | 0.10 |
> | Midwest | 0.24 | 0.26 | −0.02 | 0.04 |
> | South (base) | 0.28 | 0.36 | −0.08 | 0 |
> | West | 0.24 | 0.18 | 0.06 | 0.08 |
>
> *Bias.* $\sum_g\gamma_g\delta_g = 0.10 \times 0.04 + 0.04 \times (-0.02) + 0 \times (-0.08) + 0.08 \times 0.06 = 0.0040 - 0.0008 + 0.0048 = 0.0080$.
>
> Dropping the region dummies would raise the computer-use coefficient by about 0.008, less than one percentage point. Computer users are somewhat concentrated in the higher-wage regions (Northeast and West), so without region controls part of the regional wage premium is attributed to computers; but the differences in shares are small, so the bias is small compared with a computer coefficient of, say, 0.15 (an illustrative size).
>
> *A check on the base region.* The differences $\delta_g$ over all four regions sum to zero, because the shares sum to one in each group. Measuring the coefficients relative to a different base region shifts every $\gamma_g$ by the same constant (minus the new base region's old coefficient), which changes $\sum_g\gamma_g\delta_g$ by that constant times $\sum_g\delta_g = 0$: the predicted bias does not depend on the choice of base.

This prediction is approximate, because in the real regression $\delta_g$ should be the *partial* difference in regional shares given the other controls (schooling, experience and so on), not the raw difference. If computer users are more educated *and* educated workers are concentrated in some regions, part of the raw regional difference is already absorbed by schooling. Running the regression without region dummies, as the problem set asks, settles the question; the formula tells you in advance what to expect and why.

## 4.10 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) Adding a regressor to an OLS regression can never lower $R^2$. (b) In a regression with two regressors $S$ and $A$, if $S$ and $A$ are uncorrelated in the sample, the coefficient on $S$ is the same whether or not $A$ is included. (c) The coefficient on schooling in a multivariate regression measures the effect of schooling holding constant everything else that affects wages. (d) If $A$ strongly affects $Y$ but is uncorrelated with $S$, adding $A$ to the regression of $Y$ on $S$ changes the coefficient on $S$. (e) A wage regression can include age, years of education and potential experience (age − education − 6) as three separate regressors. (f) The residuals from regressing $S$ on $X_2, \ldots, X_K$ are uncorrelated in the sample with each of $X_2, \ldots, X_K$.
2. **(Computation)** In a population, $\operatorname{Var}(S) = 4$, $\operatorname{Var}(A) = 1$, $\operatorname{Cov}(S, A) = 1$, $\operatorname{Cov}(S, Y) = 0.42$, $\operatorname{Cov}(A, Y) = 0.18$, and $E[Y] = 2.5$, $E[S] = 12$, $E[A] = 0$. (a) Find the coefficients of the population regression of $Y$ on $S$ and $A$, including the intercept. (b) Find the slope and intercept of the regression of $Y$ on $S$ alone. (c) Verify the omitted variables formula. (d) What is the correlation between $S$ and $A$? How would the answer to (b) change if $\operatorname{Cov}(S, A)$ were 0 and everything else about the long regression stayed the same?
3. **(Computation)** Five observations have $S = (1, 2, 3, 4, 5)$, $X = (0, 0, 1, 1, 1)$ and $Y = (2, 4, 5, 6, 9)$. (a) Regress $S$ on $X$ and list the residuals $\hat r$. (b) Use the two-step method to find the multivariate coefficient on $S$ in the regression of $Y$ on $S$ and $X$. (c) Find the full regression (intercept, both coefficients) and verify its normal equations. (d) Find the short slope of $Y$ on $S$ and check it against the omitted variables formula.
4. **(Concept)** For each short regression, name the sign of $\gamma$ and of $\delta$ and say whether the short coefficient is biased up or down. (a) Log wages on schooling, omitting parents' income. (b) City crime rates on police per capita, omitting the city's underlying propensity for crime, when cities with more crime hire more police. (c) Crop yield on fertilizer per acre, omitting soil quality, when farmers on poor soil use more fertilizer. (d) A health outcome on receiving a hospital treatment, omitting how sick the patient was, when sicker patients are more likely to be treated.
5. **(Application)** (Adapted from Problem Set IV.) (a) Compute potential experience for five CPS respondents with (age, education) = (40, 16), (27, 22), (45, 8), (25, 19), (33, 12), and say which values you would set to missing. (b) Give three reasons why potential experience can exceed actual experience. (c) Explain why age, education and potential experience cannot all enter one regression, and show that a regression on education and potential experience is a reparametrisation of a regression on education and age.
6. **(Computation)** (Adapted from Problem Set IV.) A log-wage regression gives the experience terms $0.0525X - 0.00075X^2$. (a) At what potential experience do wages peak? (b) How old is a high school graduate (12 years of schooling) at the peak? Someone with 10 years of schooling? Comment, given that the sample is aged 25 to 50. (c) What is the return to one more year of experience at $X = 5$, and at what experience has it fallen to 3 percent? (d) By what factor do wages grow from $X = 0$ to the peak?
7. **(Computation)** (Adapted from Problem Set III.) Using column (3) of the wine regressions in Section 4.7, (a) forecast the log price and the price at bottling of a vintage whose harvest had $W = 70$ mm and $H = 18$°C; (b) forecast the price of the same wine at age 10; (c) by what exact factor does the model say a 10 percent increase in rainfall changes the price?
8. **(Computation)** A wage regression with $n = 1000$ observations and $K = 9$ regressors (plus a constant) has $\mathrm{SSR} = 405.2$. Dropping the three race dummies raises the SSR to 412.6. (a) Compute the F statistic for the hypothesis that the three race coefficients are all zero, and compare it with the 5 percent critical value 2.61. (b) Show that the R-squared form gives the same statistic if $\mathrm{SST} = 500$.
9. **(Application)** (Adapted from Problem Set V.) Regional shares among computer users are Northeast 0.30, Midwest 0.25, South 0.25, West 0.20; among non-users they are 0.20, 0.25, 0.40, 0.15. A long wage regression with the South as base region has region coefficients Northeast 0.12, Midwest 0.05, West 0.06. (a) Predict the change in the computer-use coefficient when the region dummies are dropped, ignoring the other controls. (b) Redo the calculation with the Northeast as base region and confirm the answer does not change. (c) Why is the prediction only approximate?
10. **(Application)** The short regression of log wages on education in the Card data (Chapter 3, Worked example 3.5) has slope 0.05209. Suppose, hypothetically, that a one standard deviation increase in ability raises log wages by 0.06 at fixed schooling, and that each extra year of schooling goes with 0.15 standard deviations more ability. (a) What long-regression return to schooling does the omitted variables formula imply? (b) How large would the ability–schooling slope have to be for the entire short coefficient to be ability bias? (c) What does the exercise suggest about the value of measuring ability?
11. **(Proof)** For the short and long regressions of Section 4.5, let $\tau$ be the intercept of the auxiliary regression of $A$ on $S$. (a) Prove that the short intercept is $\alpha^s = \alpha + \gamma\tau$. (b) Deduce that the short regression's fitted value at any $S$ equals the long regression's fitted value with $A$ replaced by its predicted value $\tau + \delta_{AS}S$. (c) Check (a) on the six workers of Worked example 4.1.
12. **(Proof)** Prove the second part of Theorem 4.3: if $\tilde Y$ and $\hat r$ are the residuals from regressing $Y$ and $X_1$ on a constant and $X_2, \ldots, X_K$, then the regression of $\tilde Y$ on $\hat r$ has slope $\hat\beta_1$ and residuals equal to the full regression residuals $\hat\varepsilon$. (Hint: first show that OLS residuals are linear in the dependent variable.)
13. **(Proof)** (a) Show that $\sum_i\hat r_i^{\,2} = \mathrm{SST}_1(1 - R_1^2)$, where $\hat r$ and $R_1^2$ come from regressing $X_1$ on the other regressors. (b) Show that if $X_1$ is uncorrelated in the sample with every other regressor, then $\hat\beta_1$ equals the bivariate slope of $Y$ on $X_1$ and $\operatorname{Var}(\hat\beta_1 \mid \mathbf{X}) = \sigma^2/\mathrm{SST}_1$. (c) For the six workers, holding $\sigma^2 = 2$ fixed, compare $\sigma^2/\mathrm{SST}_S$ with $\sigma^2/\sum_i\hat r_i^{\,2}$ and explain the difference.
14. **(Computation)** Three groups of students are defined by the colleges that admitted them. Group 1: 100 students, half attended a selective college; mean earnings 30 (selective) and 26 (other). Group 2: 200 students, 10 percent selective; means 22 and 20. Group 3: 100 students, all selective; mean 40. (a) Compute the raw difference in mean earnings between selective and other students. (b) Compute the coefficient on the selective-college dummy in a regression with a full set of group dummies, using Theorem 4.5. (c) Why does group 3 not affect the answer to (b)?
15. **(Concept and computation)** (A bad control; beyond the course.) Half the population is high ability ($H = 1$). A degree $D$ is assigned by a fair coin, independently of ability, and wages are $Y = 10 + 2D + 4H$. A person works in a white-collar job ($C = 1$) if $D = 1$ or $H = 1$. (a) What is the causal effect of the degree, and what does a simple comparison of means give? (b) Compare mean wages of degree holders and non-holders *within* white-collar jobs, and within blue-collar jobs. (c) What coefficient on $D$ does a regression of $Y$ on $D$ and an occupation dummy produce? (d) Explain what went wrong.
16. **(Derivation)** (A control that hurts.) All variables have mean zero; $\operatorname{Var}(S) = \operatorname{Var}(X) = \operatorname{Var}(A) = 1$, $\operatorname{Cov}(S, X) = \operatorname{Cov}(X, A) = 0.5$, $\operatorname{Cov}(S, A) = 0$, and $Y = S + A + e$ with $e$ uncorrelated with $S$, $X$ and $A$. Ability $A$ is unobserved. (a) Find the slope of the regression of $Y$ on $S$ alone. (b) Find the coefficients of the regression of $Y$ on $S$ and $X$. (c) Reproduce (b) with Theorem 4.6′. (d) Give an interpretation in which $X$ is a test score taken after schooling, and draw the lesson.
17. **(Application)** (Adapted from Problem Set III.) (a) Show that when two variables are omitted at once, the short coefficient is $\rho^s = \rho + \beta\,\delta_W + \gamma\,\delta_H$, where $\delta_W$ and $\delta_H$ are the slopes of the bivariate regressions of each omitted variable on the included one. (b) Use column (3) of the wine regressions and $\hat\delta_W = -0.0011648$, $\hat\delta_H = -0.0026738$ to reproduce the age-only coefficient 0.016535. (c) The auxiliary regressions of $J$ on the other regressors have residual sums of squares 1058.17 in column (2) and 774.76 in column (3), and $s^2$ is 0.061094 and 0.0060188. Use Theorem 4.8 to reproduce both standard errors of $\hat r$, and explain why the standard error fell even though temperature is correlated with age.

### Solutions

> **Solution 4.1**
>
> (a) True. The regression with the extra regressor can always set its coefficient to zero and reproduce the shorter fit, so its minimised SSR is no larger; since SST does not change, $R^2 = 1 - \mathrm{SSR}/\mathrm{SST}$ cannot fall.
>
> (b) True. By the omitted variables formula (sample version), $\hat\rho^s = \hat\rho + \hat\gamma\hat\delta_{AS}$ with $\hat\delta_{AS} = S_{SA}/S_{SS} = 0$. (The standard error will generally differ.)
>
> (c) False. It holds constant only the variables included in the regression, and only through the assumed linear form.
>
> (d) False. Uncorrelated means $\delta_{AS} = 0$, so the coefficient on $S$ is unchanged. Its standard error usually falls, because the residual variance falls.
>
> (e) False. Potential experience is an exact linear combination of a constant, age and education, so A3 (no perfect collinearity) fails and the coefficients are not determined.
>
> (f) True. These are the normal equations $\sum_i\hat r_iX_{ki} = 0$ of the auxiliary regression, together with $\sum_i\hat r_i = 0$, which make each sample covariance zero.

> **Solution 4.2**
>
> (a) Using the two-regressor formulas with $V_1 = 4$, $V_2 = 1$, $C_{12} = 1$, $C_{1Y} = 0.42$, $C_{2Y} = 0.18$: the denominator is $4 \times 1 - 1^2 = 3$, so $\rho = (1 \times 0.42 - 1 \times 0.18)/3 = 0.24/3 = 0.08$ and $\gamma = (4 \times 0.18 - 1 \times 0.42)/3 = 0.30/3 = 0.10$. The intercept is $\alpha = 2.5 - 0.08 \times 12 - 0.10 \times 0 = 1.54$.
>
> (b) $\rho^s = 0.42/4 = 0.105$ and $\alpha^s = 2.5 - 0.105 \times 12 = 1.24$.
>
> (c) $\delta_{AS} = 1/4 = 0.25$, and $\rho + \gamma\delta_{AS} = 0.08 + 0.10 \times 0.25 = 0.105$. ✓
>
> (d) $\operatorname{corr}(S, A) = 1/\sqrt{4 \times 1} = 0.5$. If $\operatorname{Cov}(S, A) = 0$ with the same long coefficients, then $\operatorname{Cov}(S, Y) = \rho\operatorname{Var}(S) + \gamma\operatorname{Cov}(S, A) = 0.32$ and the short slope would be $0.32/4 = 0.08 = \rho$: no omitted variables bias.

> **Solution 4.3**
>
> (a) Regressing $S$ on the dummy $X$ gives fitted values equal to the group means: $\bar S = 1.5$ when $X = 0$ and $\bar S = 4$ when $X = 1$, so the fitted line is $1.5 + 2.5X$. Residuals: $\hat r = (-0.5, 0.5, -1, 0, 1)$; they sum to 0 and $\sum X_i\hat r_i = -1 + 0 + 1 = 0$.
>
> (b) $\sum_i\hat r_iY_i = -1 + 2 - 5 + 0 + 9 = 5$ and $\sum_i\hat r_i^{\,2} = 0.25 + 0.25 + 1 + 0 + 1 = 2.5$, so the coefficient on $S$ is $5/2.5 = 2$.
>
> (c) Deviations: $S - 3 = (-2, -1, 0, 1, 2)$, $X - 0.6 = (-0.6, -0.6, 0.4, 0.4, 0.4)$, $Y - 5.2 = (-3.2, -1.2, -0.2, 0.8, 3.8)$. Sums: $S_{SS} = 10$, $S_{XX} = 1.2$, $S_{SX} = 1.2 + 0.6 + 0 + 0.4 + 0.8 = 3$, $S_{SY} = 6.4 + 1.2 + 0 + 0.8 + 7.6 = 16$, $S_{XY} = 1.92 + 0.72 - 0.08 + 0.32 + 1.52 = 4.4$. Denominator $10 \times 1.2 - 9 = 3$. Coefficient on $S$: $(1.2 \times 16 - 3 \times 4.4)/3 = (19.2 - 13.2)/3 = 2$ ✓. Coefficient on $X$: $(10 \times 4.4 - 3 \times 16)/3 = (44 - 48)/3 = -4/3$. Intercept: $5.2 - 2 \times 3 - (-4/3)(0.6) = 5.2 - 6 + 0.8 = 0$. Fitted values $2S - \tfrac43X$: $(2, 4, \tfrac{14}{3}, \tfrac{20}{3}, \tfrac{26}{3})$; residuals $(0, 0, \tfrac13, -\tfrac23, \tfrac13)$. Normal equations: sum $= 0$; $\sum S_i\hat\varepsilon_i = 1 - \tfrac83 + \tfrac53 = 0$; $\sum X_i\hat\varepsilon_i = \tfrac13 - \tfrac23 + \tfrac13 = 0$. ✓
>
> (d) Short slope $= 16/10 = 1.6$. Auxiliary slope of $X$ on $S$: $\hat\delta = 3/10 = 0.3$. Formula: $2 + (-\tfrac43)(0.3) = 2 - 0.4 = 1.6$. ✓

> **Solution 4.4**
>
> (a) Parents' income raises wages at given schooling ($\gamma > 0$) and goes with more schooling ($\delta > 0$): upward bias.
>
> (b) Underlying crime propensity raises crime ($\gamma > 0$) and, by assumption, raises police numbers ($\delta > 0$): upward bias. The police coefficient is pushed towards positive values, so police can wrongly appear to *cause* crime.
>
> (c) Soil quality raises yield ($\gamma > 0$) and is negatively related to fertilizer use ($\delta < 0$): downward bias, so fertilizer looks less effective than it is.
>
> (d) Severity worsens the health outcome ($\gamma < 0$) and raises the chance of treatment ($\delta > 0$): downward bias, so the treatment can look harmful even when it helps.

> **Solution 4.5**
>
> (a) $40 - 16 - 6 = 18$; $27 - 22 - 6 = -1$; $45 - 8 - 6 = 31$; $25 - 19 - 6 = 0$; $33 - 12 - 6 = 15$. Only $-1$ is impossible and should be set to missing. The value 0 is plausible (someone who has just finished a long education), and 31 implies work since about age 14, unusual but possible.
>
> (b) Any three of: spells of unemployment; time out of the labour force (child rearing, illness); part-time work counted as full years; military service or other non-market time; starting school late or repeating grades; studying while not working after school ends.
>
> (c) Potential experience $X = \text{age} - E - 6$ is an exact linear function of a constant, age and education, which violates A3. Substituting, $a + bE + cX = (a - 6c) + (b - c)E + c\,\text{age}$: every regression on $(E, X)$ corresponds exactly to one on $(E, \text{age})$ with the same fitted values, intercept $a - 6c$, education coefficient $b - c$ and age coefficient $c$.

> **Solution 4.6**
>
> (a) $X^\ast = -0.0525/(2 \times (-0.00075)) = 0.0525/0.0015 = 35$ years.
>
> (b) High school graduate: $35 + 12 + 6 = 53$. With 10 years of schooling: $35 + 10 + 6 = 51$. Both are older than anyone in a sample aged 25 to 50, so the peak itself is an extrapolation of the quadratic beyond the data; within the sample's ages the estimated profile is still rising for these workers.
>
> (c) Slope $= 0.0525 - 0.0015X$. At $X = 5$: $0.0525 - 0.0075 = 0.045$, about 4.5 percent. Setting $0.0525 - 0.0015X = 0.03$ gives $X = 0.0225/0.0015 = 15$ years.
>
> (d) Log wages rise by $0.0525 \times 35 - 0.00075 \times 35^2 = 1.8375 - 0.91875 = 0.91875$, a factor $e^{0.91875} \approx 2.51$.

> **Solution 4.7**
>
> (a) $\ln 70 = 4.24850$ and $\ln 18 = 2.89037$. Then $\widehat{\ln f(0)} = -11.1417 - 0.45535 \times 4.24850 + 5.86280 \times 2.89037 = -11.1417 - 1.93456 + 16.94566 \approx 3.8694$, and the price is $e^{3.8694} \approx 47.9$.
>
> (b) At $J = 10$ add $10\hat r = 0.31681$: $\ln P \approx 4.1862$, price $\approx 65.8$.
>
> (c) Multiplying $W$ by 1.1 multiplies the price by $1.1^{\hat\beta} = 1.1^{-0.45535} = e^{-0.45535 \times 0.09531} \approx e^{-0.04340} \approx 0.958$, a fall of about 4.2 percent.

> **Solution 4.8**
>
> (a) $q = 3$ and $n - K - 1 = 1000 - 9 - 1 = 990$. $F = \dfrac{(412.6 - 405.2)/3}{405.2/990} = \dfrac{2.4667}{0.40929} \approx 6.03$. This exceeds 2.61, so we reject the hypothesis that race has no association with wages given the other regressors.
>
> (b) $R_u^2 = 1 - 405.2/500 = 0.1896$ and $R_r^2 = 1 - 412.6/500 = 0.1748$. Then $\dfrac{(0.1896 - 0.1748)/3}{(1 - 0.1896)/990} = \dfrac{0.0049333}{0.00081859} \approx 6.03$. The forms agree because $R_u^2 - R_r^2 = (\mathrm{SSR}_r - \mathrm{SSR}_u)/\mathrm{SST}$ and $1 - R_u^2 = \mathrm{SSR}_u/\mathrm{SST}$, so SST cancels.

> **Solution 4.9**
>
> (a) Differences in shares (users minus non-users): Northeast $0.10$, Midwest $0$, South $-0.15$, West $0.05$; they sum to zero. Predicted change $= 0.12 \times 0.10 + 0.05 \times 0 + 0 \times (-0.15) + 0.06 \times 0.05 = 0.012 + 0.003 = 0.015$: the computer coefficient rises by about 0.015.
>
> (b) With the Northeast as base, every coefficient falls by 0.12: Northeast 0, Midwest $-0.07$, South $-0.12$, West $-0.06$. Then $0 \times 0.10 + (-0.07) \times 0 + (-0.12)(-0.15) + (-0.06)(0.05) = 0.018 - 0.003 = 0.015$. ✓ The answer cannot change, because shifting all $\gamma_g$ by a constant $c$ changes the sum by $c\sum_g\delta_g = 0$.
>
> (c) The correct $\delta_g$ is the coefficient on computer use in a regression of the region dummy on computer use *and the other controls*; the raw share differences ignore that, for example, computer users are more educated and education varies by region.

> **Solution 4.10**
>
> (a) Bias $= \gamma\delta = 0.06 \times 0.15 = 0.009$, so $\rho = 0.05209 - 0.009 = 0.04309$, about 4.3 percent per year instead of 5.2.
>
> (b) Setting $0.06\,\delta = 0.05209$ gives $\delta \approx 0.868$ standard deviations of ability per year of schooling, an implausibly strong relation (it would mean four extra years of school go with almost 3.5 standard deviations more ability).
>
> (c) The size of the bias depends on two numbers that the short regression cannot reveal. Measuring ability, or finding variation in schooling unrelated to ability (Chapter 9), is the only way to pin them down; the formula turns assumptions about $\gamma$ and $\delta$ into a range of plausible returns.

> **Solution 4.11**
>
> (a) Every regression with an intercept passes through the point of means (first normal equation). So $\alpha^s = E[Y] - \rho^sE[S]$, $E[Y] = \alpha + \rho E[S] + \gamma E[A]$ and $E[A] = \tau + \delta_{AS}E[S]$. Substituting, and using $\rho^s = \rho + \gamma\delta_{AS}$:
> $\alpha^s = \alpha + \rho E[S] + \gamma\tau + \gamma\delta_{AS}E[S] - (\rho + \gamma\delta_{AS})E[S] = \alpha + \gamma\tau$.
>
> (b) $\alpha^s + \rho^sS = \alpha + \gamma\tau + (\rho + \gamma\delta_{AS})S = \alpha + \rho S + \gamma(\tau + \delta_{AS}S)$, the long regression evaluated at the predicted $A$.
>
> (c) $\alpha = 2$, $\gamma = 1.5$, $\tau = 2 - 0.5 \times 14 = -5$: $2 + 1.5 \times (-5) = -5.5$, the short intercept. ✓

> **Solution 4.12**
>
> *Linearity.* For a fixed set of regressors, the OLS coefficients solve the normal equations, which are linear in the dependent variable; so the coefficients of a regression of $aU + bV$ are $a$ times those for $U$ plus $b$ times those for $V$, and the residuals are $a\,\mathrm{res}(U) + b\,\mathrm{res}(V)$.
>
> *Apply it.* Write the full fit as $Y_i = \hat\beta_0 + \hat\beta_1X_{1i} + \sum_{k \ge 2}\hat\beta_kX_{ki} + \hat\varepsilon_i$ and take residuals from a regression on a constant and $X_2, \ldots, X_K$ of each term. The residual of $Y$ is $\tilde Y$. The constant and each $X_k$ ($k \ge 2$) are fitted perfectly, so their residuals are zero. The residual of $X_1$ is $\hat r$. And $\hat\varepsilon$ is uncorrelated with (orthogonal to) the constant and every $X_k$, so its regression on them has zero coefficients and its residual is $\hat\varepsilon$ itself. Hence $\tilde Y_i = \hat\beta_1\hat r_i + \hat\varepsilon_i$.
>
> *Regress.* $\hat r$ is a combination of $X_1$, a constant and $X_2, \ldots, X_K$, each orthogonal to $\hat\varepsilon$, so $\sum_i\hat r_i\hat\varepsilon_i = 0$. The slope of $\tilde Y$ on $\hat r$ (through the origin, and equally with a constant since both have mean zero) is $\sum_i\hat r_i\tilde Y_i/\sum_i\hat r_i^{\,2} = \hat\beta_1 + 0$, and its residuals are $\tilde Y_i - \hat\beta_1\hat r_i = \hat\varepsilon_i$. ∎ Worked example 4.2 illustrates both facts.

> **Solution 4.13**
>
> (a) $\hat r$ are the residuals of the auxiliary regression, so $\sum_i\hat r_i^{\,2}$ is its SSR, and its total sum of squares is $\mathrm{SST}_1$. By the definition $R_1^2 = 1 - \mathrm{SSR}/\mathrm{SST}_1$, $\mathrm{SSR} = \mathrm{SST}_1(1 - R_1^2)$.
>
> (b) If $X_1$ is uncorrelated in the sample with every other regressor, the auxiliary regression has all slopes zero (its normal equations are solved by slopes 0 and intercept $\bar X_1$), so $\hat r_i = X_{1i} - \bar X_1$ and $R_1^2 = 0$. Then $\hat\beta_1 = \sum_i(X_{1i} - \bar X_1)Y_i/\mathrm{SST}_1$, the bivariate slope, and Theorem 4.8 gives $\sigma^2/\mathrm{SST}_1$.
>
> (c) $\sigma^2/\mathrm{SST}_S = 2/64 = 0.03125$ versus $\sigma^2/\sum_i\hat r_i^{\,2} = 2/32 = 0.0625$. Half the variation in schooling is explained by the test score ($R_S^2 = 0.5$), so only half is left to identify $\hat\rho$ and the variance doubles at a given $\sigma^2$. (In the actual data $s^2$ also differs between the regressions; Worked example 4.5.)

> **Solution 4.14**
>
> (a) Selective students: $50$ from group 1 (mean 30), $20$ from group 2 (22), $100$ from group 3 (40): mean $= (1500 + 440 + 4000)/170 = 5940/170 \approx 34.94$. Others: 50 from group 1 (26) and 180 from group 2 (20): mean $= (1300 + 3600)/230 = 4900/230 \approx 21.30$. Raw difference $\approx 13.64$.
>
> (b) $\Delta_1 = 4$, $w_1 = 100 \times 0.5 \times 0.5 = 25$; $\Delta_2 = 2$, $w_2 = 200 \times 0.1 \times 0.9 = 18$; $w_3 = 100 \times 1 \times 0 = 0$. Coefficient $= (25 \times 4 + 18 \times 2)/(25 + 18) = 136/43 \approx 3.16$.
>
> (c) In group 3 everyone attended a selective college, so there is no within-group comparison: the residual $D_i - p_3 = 0$ for all its members, and they drop out of both sums. Group 3's high earnings inflate the raw difference but cannot inform the controlled estimate (no overlap).

> **Solution 4.15**
>
> (a) The causal effect is 2 for everyone. Because $D$ is randomly assigned, $E[Y \mid D = 1] - E[Y \mid D = 0] = (12 + 4 \times 0.5) - (10 + 4 \times 0.5) = 14 - 12 = 2$.
>
> (b) White-collar degree holders are all degree holders: mean $12 + 4 \times 0.5 = 14$. White-collar non-holders are exactly the high-ability non-holders: mean $10 + 4 = 14$. Difference: 0. In blue-collar jobs there are only non-holders of low ability, so no comparison exists.
>
> (c) By Theorem 4.5, the blue-collar group has $p = 0$ and weight 0; the white-collar group (three quarters of the population, of whom two thirds hold degrees) has $\Delta = 0$. The coefficient is 0.
>
> (d) Occupation is an outcome of the degree. Conditioning on it compares degree holders with non-holders who reached white-collar jobs without a degree, a group selected for high ability. The selection bias, $E[Y_0 \mid D = 1, C = 1] - E[Y_0 \mid D = 0, C = 1] = (10 + 2) - 14 = -2$, exactly cancels the true effect.

> **Solution 4.16**
>
> (a) $\operatorname{Cov}(Y, S) = \operatorname{Var}(S) + \operatorname{Cov}(A, S) = 1 + 0 = 1$, so the slope is $1/1 = 1$: the bivariate regression is unbiased, because the omitted $A$ is uncorrelated with $S$.
>
> (b) $\operatorname{Cov}(Y, X) = 0.5 + 0.5 = 1$. The normal equations are $1 = b_S + 0.5b_X$ and $1 = 0.5b_S + b_X$. Subtracting gives $b_S = b_X$, and then $1 = 1.5b_S$: $b_S = b_X = 2/3$.
>
> (c) The long regression of $Y$ on $S$, $X$, $A$ has coefficients $(1, 0, 1)$ because $e$ is uncorrelated with all three. The regression of $A$ on $S$ and $X$ solves $0 = d_S + 0.5d_X$ and $0.5 = 0.5d_S + d_X$, giving $d_S = -1/3$, $d_X = 2/3$. Theorem 4.6′: $\rho^s = 1 + 1 \times (-1/3) = 2/3$. ✓ (And the coefficient on $X$ is $0 + 1 \times 2/3 = 2/3$.)
>
> (d) Let $X$ be a test taken after schooling, raised by both schooling and ability. Among people with the same test score, those with more schooling must on average have *less* ability, so conditioning on $X$ creates a negative relation between $S$ and the omitted $A$ where none existed. The lesson: a control helps only if it removes a correlation between the regressor of interest and omitted determinants of $Y$; a control that is itself affected by the regressor can create bias.

> **Solution 4.17**
>
> (a) Take the covariance of $Y = \mu + rJ + \beta\ln W + \gamma\ln H + u$ with $J$, where $u$ is the long-regression residual and so uncorrelated with $J$: $\operatorname{Cov}(Y, J) = r\operatorname{Var}(J) + \beta\operatorname{Cov}(\ln W, J) + \gamma\operatorname{Cov}(\ln H, J)$. Divide by $\operatorname{Var}(J)$.
>
> (b) $0.031681 + (-0.45535)(-0.0011648) + 5.86280 \times (-0.0026738) = 0.031681 + 0.000530 - 0.015676 = 0.016535$. ✓
>
> (c) Column (2): $\sqrt{0.061094/1058.17} \approx 0.00760$. Column (3): $\sqrt{0.0060188/774.76} \approx 0.00279$. Adding temperature reduced the leftover variation in age by about 27 percent ($R_J^2 \approx 0.268$, variance inflation factor $\approx 1.37$), but it reduced the residual variance by a factor of about 10, so the standard error fell by almost two thirds.

## 4.11 Summary

A multivariate regression coefficient answers a "holding other things constant" question, but only for the things in the regression. Its anatomy makes this concrete: the coefficient on $X_1$ is the bivariate slope of $Y$ on the residual from regressing $X_1$ on the other regressors, which is why Problem Set IV can check it in two steps. Only the variation in $X_1$ that the other regressors do not linearly explain is used, so collinearity reduces precision, and perfect collinearity makes a coefficient undefined.

Control is the regression version of comparing like with like. If treatment is as good as random given the controls (the conditional independence assumption, or selection on observables), comparisons within cells of the controls are causal, and a regression with saturated controls averages them with weights $n_gp_g(1 - p_g)$. Controls must be determined before the treatment; bad controls reintroduce selection bias.

When a variable is left out, the short regression coefficient equals the long one plus the omitted variable's coefficient times the regression of the omitted variable on the included one. That formula is exact algebra, holds with additional controls (with partial correlations), and turns into a bias formula when the long regression is causal. It explains the wine regressions (rainfall uncorrelated with age leaves $\hat r$ alone, temperature correlated with age doubles it), predicts the effect of dropping region dummies, and frames the ability bias that motivates instrumental variables.

- Population multivariate regression: minimises $E[(Y - b_0 - \sum_kb_kX_k)^2]$; residual uncorrelated with every regressor.
- Anatomy: $\beta_k = \operatorname{Cov}(Y, \tilde X_k)/\operatorname{Var}(\tilde X_k)$; in the sample $\hat\beta_k = \sum_i\hat r_iY_i/\sum_i\hat r_i^{\,2}$ exactly.
- CIA: within-cell differences in means are causal; saturated-control regression weights cells by $n_gp_g(1 - p_g)$.
- Omitted variables formula: $\rho^s = \rho + \gamma\delta_{AS}$; bias needs both $\gamma \ne 0$ and $\delta_{AS} \ne 0$; sign is the product of signs.
- Precision: $\operatorname{Var}(\hat\beta_k \mid \mathbf{X}) = \sigma^2/(\mathrm{SST}_k(1 - R_k^2))$; $s^2 = \mathrm{SSR}/(n - K - 1)$.
- Joint tests: $F = [(\mathrm{SSR}_r - \mathrm{SSR}_u)/q]/[\mathrm{SSR}_u/(n - K - 1)]$.
- Quadratic profiles: slope $\beta_1 + 2\beta_2X$, peak at $-\beta_1/(2\beta_2)$ when $\beta_2 < 0$; potential experience is age − education − 6 and is perfectly collinear with age and education.

## Sources

Course: MIT OpenCourseWare 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum, [course home page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/).

- Syllabus and Readings pages: the unit "Multivariate regression", topics 10 (regression, causality and control; anatomy of multivariate regression coefficients) and 11 (omitted variables formula, short vs. long regressions); lecture notes 10 ("Introduction to multivariate regression") and 11 ("Multivariate regression (cont.)"); readings Wooldridge Chapters 6, 7 and 19, Goldberger Chapters 17 to 24, Krueger (1993), DiNardo and Pischke (1997), Krueger and Dale (2002), and Card and Krueger (1995). The lecture note texts were not available in the retained materials; the chapter's sequence follows the topic list, and the exposition and proofs are the author's.
- Problem Set III: question B.1 ("More on wine"): the Cobb–Douglas model of the price at bottling in rainfall and temperature, re-estimation on the 1952-and-later vintages, the effect of adding rainfall and then temperature on the estimate of $r$, the F-test of the joint hypothesis that both weather coefficients are zero, and forecasts for the 1984 and 1985 vintages (Section 4.7, Exercises 7 and 17). The wine data were not available; all data in Section 4.7 are invented. The Wooldridge problems in part A were not available in the retained materials and are not reproduced.
- Problem Set IV: questions B.1(a)–(b) (constructing potential experience, its rationale, and setting implausible values to missing) and B.2(a)–(b) (the multivariate wage regression with sex, race dummies, a quadratic in potential experience and schooling; the two-step manual check of the schooling coefficient; the peak of the experience profile and the age of a high school graduate at the peak), used in Sections 4.3 and 4.8 and Exercises 5 and 6 with invented estimates. The interactions and F-tests in B.2(c)–(e) belong to Chapter 5. The Wooldridge problems in part A were not available and are not reproduced.
- Problem Set V: question 4 of the Krueger (1993) replication (rerunning Table II, column (6) without region dummies and reading the likely consequences from Table I), Section 4.9 and Exercise 9, with invented shares and coefficients.
- Recitation notes "Implementation of IV and Two-Stage Least Squares" (James Berry): the schooling model with unmeasured ability, the omitted variables bias formula for the probability limit of the short regression, and the two remedies (adding covariates such as test scores; instrumental variables), Sections 4.1 and 4.5; the Card regression printout via Chapter 3 and Exercise 10 of this chapter.
- Recitation notes "More on FGLS and How to Test for Heteroskedasticity" (James Berry): the remark that the other variables must be partialled out when writing the variance of a multivariate coefficient, Sections 4.3 and 4.6.

Supplementary, outside the course: R. Frisch and F. V. Waugh, "Partial Time Regressions as Compared with Individual Trends", *Econometrica* 1 (1933), and M. C. Lovell, "Seasonal Adjustment of Economic Time Series and Multiple Regression Analysis", *Journal of the American Statistical Association* 58 (1963), for Theorem 4.3; J. D. Angrist and J.-S. Pischke, *Mostly Harmless Econometrics* (Princeton University Press, 2009), for the regression-anatomy formulation, the weighting of within-cell comparisons by saturated control and the bad-control warning; S. B. Dale and A. B. Krueger, "Estimating the Payoff to Attending a More Selective College", *Quarterly Journal of Economics* 117 (2002), summarised by the author in Section 4.4. The potential-outcomes notation, the proofs of Theorems 4.1 to 4.8, the F statistic's derivation sketch, Exercises 4, 15 and 16, and all worked-example data are the author's.
