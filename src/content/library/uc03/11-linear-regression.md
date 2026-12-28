## 11.1 Predicting one variable from another

A plant biologist gives five pots of the same seedling 1, 2, 3, 4 and 5 grams of fertilizer and, a month later, measures how many centimetres each plant has grown: 2, 3, 5, 4 and 6. More fertilizer seems to mean more growth, but the points do not lie on a line, and the fourth plant grew less than the third. How much extra growth does one more gram buy? Is that effect real, or could five noisy plants produce such a pattern by chance? And how sure can we be about the answer?

These are the questions of **regression**. The first regression lecture of 18.650 opens by calling regression "arguably, probably the most important topic in statistics", because regression means *prediction*: given the value of one quantity, say what another will be. The rest of the course has studied one variable at a time. Here the data come in pairs $(X_i, Y_i)$, and the object of interest is the *relationship* between the two coordinates.

The vocabulary is standard and worth fixing now. The variable we want to predict, $Y$, is the **response** (also called the *explained* or *dependent* variable). The variable we predict from, $X$, is the **explanatory variable** (also called a *covariate*, *predictor* or *regressor*). In the fertilizer study $X$ is the dose and $Y$ the growth.

The simplest non-trivial relationship is a line, $Y \approx a + bX$, where $a$ is the **intercept** and $b$ the **slope**. Real data never sit exactly on a line. The lecture mentions a well-known T-shirt joke: statisticians had so many points and still managed to miss all of them. Statistics enters precisely through the "approximately". We write

$$
Y = a + bX + \varepsilon ,
$$

where the **noise** $\varepsilon$ collects everything the line does not explain: measurement error, plant-to-plant variation, and every influence we did not record. As the lecturer stresses, $\varepsilon$ is not necessarily "randomness" in some physical sense; it is the part of the relationship we do not understand, modelled as random so that it can average out over many observations.

The course's two motivating examples show how widely this applies.

- *Economics: demand and price.* The demand $D_i$ for a product at price $p_i$ might follow $D_i \approx a + bp_i$. One expects $b < 0$ (higher prices, lower demand), except perhaps for luxury goods.
- *Physics: the ideal gas law* $PV = nRT$. The relationship is multiplicative, not linear, but taking logarithms gives $\log P = \log(nR) - \log V + \log T$. With several measured triples $(P_i, V_i, T_i)$ we therefore expect $\log P_i \approx a + b\log V_i + c\log T_i$ with $b = -1$ and $c = 1$.

The second example makes two points. First, "linear regression" means linear *in the unknown coefficients*; the variables themselves may be logarithms, squares or products of measured quantities. Such transformations are domain knowledge, and the course does not dwell on them. Second, there may be several explanatory variables at once. We start with one, where everything can be computed by hand, and move to many in Section 11.4.

The plan of the chapter follows the plan of every inference problem in the course. Section 11.2 asks what $a$ and $b$ *are* when we know the whole distribution of $(X, Y)$. Sections 11.3 to 11.5 estimate them from data by least squares and interpret the answer geometrically. Section 11.6 writes a statistical model with Gaussian noise, where least squares turns out to be the maximum likelihood estimator. Sections 11.7 to 11.10 compute the exact distribution of the estimator and use it to build tests and confidence regions. Sections 11.11 and 11.12 relax and check the assumptions.

## 11.2 The theoretical linear regression

### What line would infinite data give?

Suppose for a moment that we know the joint distribution of the pair $(X, Y)$ exactly, as if we had an infinite sample. Which line $a + bX$ is "best"? We need a single number that measures how well a candidate line fits the whole distribution, and then we minimise it.

For one point $(X, Y)$ there are several natural distances to the line $y = a + bx$: the vertical distance, the horizontal distance, or the perpendicular distance. In lecture the class voted, and the answer the course uses is the **vertical** distance $|Y - (a + bX)|$. It is the right choice for prediction: we will be given $X$ and must guess $Y$, so the error that matters is the error in the $Y$ direction. It is also the convenient choice, because the perpendicular distance leads to a much messier formula. Squaring the vertical distance and averaging over the distribution gives the **mean squared error** of the line,

$$
\mathcal{E}(a, b) = \mathbb{E}\big[(Y - a - bX)^2\big] .
$$

Read it carefully: the square is *inside* the expectation (the lecture had to clarify this for the class). $\mathcal{E}(a, b)$ is a deterministic function of two real numbers. If $Y$ were exactly $a_0 + b_0X$, then $\mathcal{E}(a_0, b_0) = 0$; in general $\mathcal{E}$ is positive and we look for its minimum.

> **Definition 11.1 (theoretical linear regression)**
>
> Let $X$ and $Y$ be real random variables, not necessarily independent, with finite second moments and $\mathrm{Var}(X) \neq 0$. The **theoretical linear regression of $Y$ on $X$** is the random variable $a + bX$, where $(a, b)$ is the pair of real numbers minimising $\mathbb{E}\big[(Y - a - bX)^2\big]$. In words: it is the best approximation of $Y$, in quadratic mean, by a linear function of $X$.

The squared distance is a choice, not a law of nature. In lecture a student suggested using the fourth power when large deviations are rare; the lecturer's answer was that any such choice is legitimate, that the absolute value is used too, and that the square is chosen because it makes the computations easy. Section 11.6 gives a second, statistical justification: squares are what maximum likelihood produces when the noise is Gaussian.

### Computing $a$ and $b$

$\mathcal{E}(a, b)$ is a quadratic polynomial in $(a, b)$. Expanding the square and using linearity of expectation,

$$
\mathcal{E}(a, b) = \mathbb{E}[Y^2] - 2a\,\mathbb{E}[Y] - 2b\,\mathbb{E}[XY] + a^2 + 2ab\,\mathbb{E}[X] + b^2\,\mathbb{E}[X^2] .
$$

Its partial derivatives are

$$
\begin{aligned}
\frac{\partial \mathcal{E}}{\partial a} &= -2\,\mathbb{E}[Y] + 2a + 2b\,\mathbb{E}[X] = -2\,\mathbb{E}\big[Y - a - bX\big], \\
\frac{\partial \mathcal{E}}{\partial b} &= -2\,\mathbb{E}[XY] + 2a\,\mathbb{E}[X] + 2b\,\mathbb{E}[X^2] = -2\,\mathbb{E}\big[X(Y - a - bX)\big].
\end{aligned}
$$

(The lecturer first tried a shortcut, centring $X$ before differentiating, got tangled because the shifted intercept depends on $b$, and restarted with exactly this brute-force expansion. The brute force is the safe route.) Setting both derivatives to zero gives two linear equations:

$$
\begin{aligned}
a + b\,\mathbb{E}[X] &= \mathbb{E}[Y], \\
a\,\mathbb{E}[X] + b\,\mathbb{E}[X^2] &= \mathbb{E}[XY].
\end{aligned}
$$

Multiply the first equation by $\mathbb{E}[X]$ and subtract it from the second. The terms in $a$ cancel and we are left with

$$
b\big(\mathbb{E}[X^2] - \mathbb{E}[X]^2\big) = \mathbb{E}[XY] - \mathbb{E}[X]\,\mathbb{E}[Y], \qquad\text{that is}\qquad b\,\mathrm{Var}(X) = \mathrm{cov}(X, Y).
$$

Because $\mathrm{Var}(X) \neq 0$ we may divide, and the first equation then gives $a$:

$$
b = \frac{\mathrm{cov}(X, Y)}{\mathrm{Var}(X)}, \qquad a = \mathbb{E}[Y] - b\,\mathbb{E}[X] = \mathbb{E}[Y] - \frac{\mathrm{cov}(X, Y)}{\mathrm{Var}(X)}\,\mathbb{E}[X] .
$$

Why is this stationary point a minimum, and the only one? Write $c = \mathbb{E}[X]$ and $u = a + bc$. Then $Y - a - bX = (Y - u) - b(X - c)$, and expanding,

$$
\mathcal{E}(a, b) = \mathbb{E}[(Y - u)^2] - 2b\,\mathrm{cov}(X, Y) + b^2\,\mathrm{Var}(X) = \mathrm{Var}(Y) + (\mathbb{E}[Y] - u)^2 - 2b\,\mathrm{cov}(X, Y) + b^2\,\mathrm{Var}(X),
$$

using $\mathbb{E}[(Y - u)(X - c)] = \mathrm{cov}(X, Y)$ (because $X - c$ is centred) and $\mathbb{E}[(Y - u)^2] = \mathrm{Var}(Y) + (\mathbb{E}[Y] - u)^2$. Completing the square in $b$:

$$
\mathcal{E}(a, b) = \underbrace{\mathrm{Var}(Y) - \frac{\mathrm{cov}(X, Y)^2}{\mathrm{Var}(X)}}_{\text{does not depend on } (a, b)} + \big(\mathbb{E}[Y] - a - b\,\mathbb{E}[X]\big)^2 + \mathrm{Var}(X)\Big(b - \frac{\mathrm{cov}(X, Y)}{\mathrm{Var}(X)}\Big)^2 .
$$

Both squares are non-negative and both vanish exactly at the pair found above, so that pair is the unique global minimiser. The constant term is the smallest achievable mean squared error, $\mathrm{Var}(Y)(1 - \rho^2)$ with $\rho$ the correlation of $X$ and $Y$.

Notice what the answer depends on. The distribution of $(X, Y)$ could have heavy tails, skewness, any higher moments at all. The best line sees only the means, the variance of $X$ and the covariance. As the lecturer puts it, the covariance captures how $Y$ moves when $X$ moves, and the rest is normalisation: $\mathrm{Var}(X)$ sets the scale of the $x$-axis and the means place the line so that it passes through the point $(\mathbb{E}[X], \mathbb{E}[Y])$. The condition $\mathrm{Var}(X) \neq 0$ is also visible: if $X$ were constant, all points would sit on one vertical line and no slope could be determined.

### The noise of the best line

Define $\varepsilon = Y - (a + bX)$ for the optimal $(a, b)$. Then by construction $Y = a + bX + \varepsilon$, and the two optimality equations say exactly

$$
\mathbb{E}[\varepsilon] = 0 \qquad\text{and}\qquad \mathbb{E}[X\varepsilon] = 0, \quad\text{hence}\quad \mathrm{cov}(X, \varepsilon) = \mathbb{E}[X\varepsilon] - \mathbb{E}[X]\,\mathbb{E}[\varepsilon] = 0 .
$$

The converse holds too, and it is the form in which we will use the result.

> **Proposition 11.2 (characterisation of the theoretical regression)**
>
> If $Y = a + bX + \varepsilon$ for some real $a$, $b$ and some random variable $\varepsilon$ with $\mathbb{E}[\varepsilon] = 0$ and $\mathrm{cov}(X, \varepsilon) = 0$, then $a + bX$ is the theoretical linear regression of $Y$ on $X$. Both conditions hold in particular if $\varepsilon$ is centred and independent of $X$, or if $\mathbb{E}[\varepsilon \mid X] = 0$.

**Proof.** From $Y = a + bX + \varepsilon$, bilinearity of covariance gives $\mathrm{cov}(X, Y) = b\,\mathrm{Var}(X) + \mathrm{cov}(X, \varepsilon) = b\,\mathrm{Var}(X)$, so $b = \mathrm{cov}(X, Y)/\mathrm{Var}(X)$. Taking expectations, $\mathbb{E}[Y] = a + b\,\mathbb{E}[X] + 0$, so $a = \mathbb{E}[Y] - b\,\mathbb{E}[X]$. These are the formulas of the minimiser. For the last sentence: independence gives $\mathrm{cov}(X, \varepsilon) = 0$ directly; and if $\mathbb{E}[\varepsilon \mid X] = 0$, the tower property gives $\mathbb{E}[\varepsilon] = 0$ and $\mathbb{E}[X\varepsilon] = \mathbb{E}\big[X\,\mathbb{E}[\varepsilon \mid X]\big] = 0$. ∎

> **Warning: uncorrelated is weaker than "no pattern left"**
>
> The noise of the best line is always uncorrelated with $X$, but it need not be independent of $X$, and its conditional mean $\mathbb{E}[\varepsilon \mid X]$ need not be zero. The theoretical linear regression is the best *line*; if the true relationship is curved, the line is still defined, but the leftover noise contains the curvature. The next example shows this.

> **Worked example 11.1: the best line through a parabola**
>
> Let $X$ be uniform on $[0, 1]$ and $Y = X^2 + \eta$ with $\eta \sim \mathcal{N}(0, 0.01)$ independent of $X$. The moments of the uniform distribution are $\mathbb{E}[X^k] = 1/(k + 1)$.
>
> *Covariance.* $\mathrm{cov}(X, Y) = \mathrm{cov}(X, X^2) + \mathrm{cov}(X, \eta) = \mathbb{E}[X^3] - \mathbb{E}[X]\,\mathbb{E}[X^2] = \tfrac14 - \tfrac12\cdot\tfrac13 = \tfrac{1}{12}$.
>
> *Variance.* $\mathrm{Var}(X) = \tfrac13 - \tfrac14 = \tfrac{1}{12}$.
>
> *Line.* $b = (1/12)/(1/12) = 1$ and $a = \mathbb{E}[Y] - b\,\mathbb{E}[X] = \tfrac13 - \tfrac12 = -\tfrac16$. The theoretical linear regression is $-\tfrac16 + X$.
>
> *Noise.* $\varepsilon = Y + \tfrac16 - X = (X^2 - X + \tfrac16) + \eta$. Check: $\mathbb{E}[\varepsilon] = \tfrac13 - \tfrac12 + \tfrac16 = 0$, and $\mathbb{E}[X\varepsilon] = \mathbb{E}[X^3] - \mathbb{E}[X^2] + \tfrac16\mathbb{E}[X] = \tfrac14 - \tfrac13 + \tfrac1{12} = 0$. Both optimality conditions hold. Yet $\mathbb{E}[\varepsilon \mid X = x] = x^2 - x + \tfrac16$, which is $\tfrac16$ at $x = 0$ and $x = 1$ and $-\tfrac1{12}$ at $x = \tfrac12$: the line is too low at both ends and too high in the middle.
>
> *Minimal error.* The completed square gives $\min \mathcal{E} = \mathrm{Var}(Y) - \mathrm{cov}(X, Y)^2/\mathrm{Var}(X)$. Here $\mathrm{Var}(X^2) = \tfrac15 - \tfrac19 = \tfrac{4}{45}$, so $\mathrm{Var}(Y) = \tfrac{4}{45} + 0.01$, and $\min\mathcal{E} = \tfrac{4}{45} - \tfrac{1}{12} + 0.01 = \tfrac{1}{180} + 0.01 \approx 0.01556$. Of this, $0.01$ is the irreducible noise $\eta$ and $\tfrac{1}{180} \approx 0.00556$ is the price of forcing a line through a parabola.

The figure shows this example. The cloud of points is a sample from the distribution, the curve is the true conditional mean $x^2$, and the straight line is $-\tfrac16 + x$. Notice that the line crosses the parabola twice, at the roots $x = \tfrac12 \pm \tfrac{\sqrt3}{6}$ of $x^2 - x + \tfrac16 = 0$, and that the vertical gaps above and below balance out on average.

<!-- visual:f11-1 -->

## 11.3 Least squares from data

### Replace expectations by averages

In practice we do not know the distribution of $(X, Y)$. We observe $n$ independent pairs $(X_1, Y_1), \ldots, (X_n, Y_n)$, each with the same distribution as $(X, Y)$, and we assume the same model holds for each:

$$
Y_i = a + bX_i + \varepsilon_i, \qquad \mathbb{E}[\varepsilon_i] = 0, \quad \mathrm{cov}(X_i, \varepsilon_i) = 0, \qquad i = 1, \ldots, n .
$$

The coefficients $a$ and $b$ carry no index $i$: the same line governs every observation, which is what lets more data pin it down better. The task is to construct estimators $\hat a$, $\hat b$ from the data, and to say how far they are from $a$ and $b$.

The course's "statistical hammer" is to replace expectations by averages. There are two places to do it. We could take the formula $b = \mathrm{cov}(X, Y)/\mathrm{Var}(X)$ and plug in sample moments. Or we could replace the expectation in the criterion $\mathbb{E}[(Y - a - bX)^2]$ by an average and minimise that. The lecturer recommends the second route, because only in the one-variable case do we have a closed formula to plug into; minimising an empirical criterion works in every dimension (the same idea as maximum likelihood, which minimises an empirical version of the Kullback–Leibler divergence, Chapter 5). Here both routes give the same answer, as we now check. Minimising the average or the sum of squared errors is the same thing, since they differ by the constant factor $n$.

> **Definition 11.3 (least squares estimator, one explanatory variable)**
>
> The **least squares estimator** (LSE, called the "least squared error estimator" in the course notes) of $(a, b)$ is the minimiser $(\hat a, \hat b)$ of the sum of squared errors $\displaystyle \sum_{i=1}^n (Y_i - a - bX_i)^2$.

### The normal equations

Differentiate with respect to $a$ and $b$ and set the derivatives to zero, exactly as in Section 11.2 with averages in place of expectations:

$$
\begin{aligned}
\sum_{i=1}^n (Y_i - \hat a - \hat bX_i) &= 0, \\
\sum_{i=1}^n X_i\,(Y_i - \hat a - \hat bX_i) &= 0 .
\end{aligned}
$$

These are the **normal equations** (the name comes from the geometry of Section 11.5: they say that the residual vector is *normal*, that is perpendicular, to the data columns). Introduce the averages $\bar X = \frac1n\sum X_i$, $\bar Y = \frac1n\sum Y_i$, $\overline{XY} = \frac1n\sum X_iY_i$ and $\overline{X^2} = \frac1n\sum X_i^2$, and divide each equation by $n$:

$$
\hat a + \hat b\,\bar X = \bar Y, \qquad \hat a\,\bar X + \hat b\,\overline{X^2} = \overline{XY} .
$$

This is the system of Section 11.2 with every expectation replaced by an average. Solving it the same way (multiply the first by $\bar X$ and subtract),

$$
\hat b = \frac{\overline{XY} - \bar X\,\bar Y}{\overline{X^2} - \bar X^2}, \qquad \hat a = \bar Y - \hat b\,\bar X ,
$$

the formula in the course notes. The denominator is the (biased) sample variance of the $X_i$, which must be nonzero: at least two of the doses must differ. An equivalent form that is easier by hand uses centred sums,

$$
\hat b = \frac{S_{xy}}{S_{xx}}, \qquad S_{xy} = \sum_{i=1}^n (X_i - \bar X)(Y_i - \bar Y), \qquad S_{xx} = \sum_{i=1}^n (X_i - \bar X)^2 ,
$$

because $S_{xy} = n(\overline{XY} - \bar X\bar Y)$ and $S_{xx} = n(\overline{X^2} - \bar X^2)$ (expand the products and use $\sum X_i = n\bar X$).

The first normal equation has a useful reading: the fitted line passes through the point of averages $(\bar X, \bar Y)$, and the **residuals** $\hat\varepsilon_i = Y_i - \hat a - \hat bX_i$ add up to zero. The second says the residuals are uncorrelated with the $X_i$ in the sample. These are the sample versions of $\mathbb{E}[\varepsilon] = 0$ and $\mathrm{cov}(X, \varepsilon) = 0$.

> **Worked example 11.2: the fertilizer line**
>
> Data: $x = (1, 2, 3, 4, 5)$ grams and $y = (2, 3, 5, 4, 6)$ centimetres, $n = 5$.
>
> *Averages.* $\bar x = 15/5 = 3$ and $\bar y = 20/5 = 4$.
>
> *Centred sums.* The deviations are $x_i - \bar x = (-2, -1, 0, 1, 2)$ and $y_i - \bar y = (-2, -1, 1, 0, 2)$. So $S_{xy} = 4 + 1 + 0 + 0 + 4 = 9$ and $S_{xx} = 4 + 1 + 0 + 1 + 4 = 10$.
>
> *Estimates.* $\hat b = 9/10 = 0.9$ cm per gram and $\hat a = 4 - 0.9\cdot 3 = 1.3$ cm.
>
> *Fitted values and residuals.* $\hat y_i = 1.3 + 0.9x_i = (2.2, 3.1, 4.0, 4.9, 5.8)$, so $\hat\varepsilon = y - \hat y = (-0.2, -0.1, 1.0, -0.9, 0.2)$.
>
> *Checks.* The residuals add up to $-0.2 - 0.1 + 1.0 - 0.9 + 0.2 = 0$, and $\sum x_i\hat\varepsilon_i = -0.2 - 0.2 + 3.0 - 3.6 + 1.0 = 0$: both normal equations hold. The residual sum of squares is $0.04 + 0.01 + 1 + 0.81 + 0.04 = 1.9$.
>
> *Comparison.* The line $y = 1 + x$ passes exactly through three of the five points, which looks attractive, but its squared errors are $0, 0, 1, 1, 0$, a total of $2 > 1.9$. Least squares prefers to miss every point a little rather than hit three and miss two by a full centimetre.

The figure shows the five points, the least squares line and the residuals as vertical segments; the quantity being minimised is the sum of the squared lengths of those segments.

<!-- visual:f11-2 -->

The interactive lets you compete with least squares. Drag the data points or the candidate line and watch the two sums of squares. However you move the candidate, its sum of squares never drops below that of the least squares line, and equals it only when the two lines coincide. Try making the line pass through as many points as possible, as in the comparison above, and see that this is not the same as fitting well.

<!-- visual:i11-1 -->

### Other ways to measure the misfit

Nothing forces squares. The lecture mentions the **least absolute deviation** estimator, which minimises $\sum_i |Y_i - a - bX_i|$. It has no closed form but is easy to compute numerically, and it is less sensitive to a few wild points. It is used, the lecturer notes, "way, way less" than least squares. One reason for the dominance of squares is the closed form we have just derived; Section 11.6 gives the statistical reason.

## 11.4 Several explanatory variables: least squares in matrix form

### The multivariate model

One covariate is rarely enough. The lecture's example is estimating body density, which properly requires weighing someone and immersing them in water to measure their volume. Nobody wants that at the gym, so one tries to predict density from easy measurements such as wrist circumference, forearm length and waist size, combining many weak indicators into one good formula. With $p - 1$ covariates the model becomes

$$
Y_i = \beta_1 + \beta_2 x_{i,2} + \cdots + \beta_p x_{i,p} + \varepsilon_i, \qquad i = 1, \ldots, n .
$$

The trick that keeps the notation light is to fold the intercept into the covariates: give every observation an artificial first covariate equal to 1. Then each observation has a vector of explanatory variables $\mathbf{X}_i = (1, x_{i,2}, \ldots, x_{i,p}) \in \mathbb{R}^p$, the coefficients form a vector $\beta = (\beta_1, \ldots, \beta_p) \in \mathbb{R}^p$, and the model reads

$$
Y_i = \mathbf{X}_i^\top \beta + \varepsilon_i, \qquad i = 1, \ldots, n .
$$

Here $\mathbf{X}_i^\top\beta = \sum_{j=1}^p \beta_j x_{i,j}$ is the dot product (with $x_{i,1} = 1$). The response $Y_i$ is still a single real number; only the covariates and the coefficients are vectors. The first coefficient $\beta_1$ is the **intercept**; in one-variable language $\beta = (a, b)$ and $\mathbf{X}_i = (1, X_i)$. When there are at least two covariates beyond the constant ($p \ge 3$) the course calls the problem *multivariate* regression, and with one covariate ($p = 2$) *univariate*.

> **Definition 11.4 (least squares estimator, general case)**
>
> The **least squares estimator** of $\beta$ is $\displaystyle \hat\beta = \operatorname*{argmin}_{t \in \mathbb{R}^p} \sum_{i=1}^n \big(Y_i - \mathbf{X}_i^\top t\big)^2$.

The variable of minimisation is called $t$ to keep it distinct from the unknown true $\beta$.

### Stacking the observations

Now stack the $n$ equations into one. Let $\mathbf{Y} = (Y_1, \ldots, Y_n)^\top \in \mathbb{R}^n$ be the response vector, let $\boldsymbol{\varepsilon} = (\varepsilon_1, \ldots, \varepsilon_n)^\top \in \mathbb{R}^n$ be the (unobserved) noise vector, and let $\mathbb{X}$ be the $n \times p$ matrix whose $i$-th row is $\mathbf{X}_i^\top$:

$$
\mathbb{X} = \begin{bmatrix} 1 & x_{1,2} & \cdots & x_{1,p} \\ 1 & x_{2,2} & \cdots & x_{2,p} \\ \vdots & \vdots & & \vdots \\ 1 & x_{n,2} & \cdots & x_{n,p} \end{bmatrix} .
$$

The matrix $\mathbb{X}$ is called the **design** (or design matrix): its rows are the observations, its columns the variables, and its first column is the vector of ones $\mathbf{1}$. Two vectors are equal exactly when all their coordinates are equal, so the $n$ scalar equations are the single vector equation

$$
\mathbf{Y} = \mathbb{X}\beta + \boldsymbol{\varepsilon} .
$$

The sum of squares in Definition 11.4 is the sum of the squared coordinates of the vector $\mathbf{Y} - \mathbb{X}t$, that is its squared Euclidean length $\|\mathbf{Y} - \mathbb{X}t\|_2^2$. (The subscript 2 names the Euclidean norm; we drop it from now on.) So

$$
\hat\beta = \operatorname*{argmin}_{t \in \mathbb{R}^p} \|\mathbf{Y} - \mathbb{X}t\|^2 .
$$

### Setting the gradient to zero

The function $t \mapsto \|\mathbf{Y} - \mathbb{X}t\|^2$ maps $\mathbb{R}^p$ to $\mathbb{R}$. To minimise it we set its gradient to zero, as the lecture on least squares in matrix form does. Use $\|\mathbf{v}\|^2 = \mathbf{v}^\top\mathbf{v}$ and expand like a square of a difference, remembering that matrices do not commute and that $(AB)^\top = B^\top A^\top$:

$$
\|\mathbf{Y} - \mathbb{X}t\|^2 = (\mathbf{Y} - \mathbb{X}t)^\top(\mathbf{Y} - \mathbb{X}t) = \mathbf{Y}^\top\mathbf{Y} - \mathbf{Y}^\top\mathbb{X}t - t^\top\mathbb{X}^\top\mathbf{Y} + t^\top\mathbb{X}^\top\mathbb{X}t = \|\mathbf{Y}\|^2 - 2\,\mathbf{Y}^\top\mathbb{X}t + t^\top\mathbb{X}^\top\mathbb{X}t .
$$

The two middle terms are equal because each is a $1 \times 1$ matrix, a number, and a number equals its own transpose: $t^\top\mathbb{X}^\top\mathbf{Y} = (\mathbf{Y}^\top\mathbb{X}t)^\top = \mathbf{Y}^\top\mathbb{X}t$.

The three terms differentiate like their one-dimensional analogues $y^2 - 2yxt + x^2t^2$. For a constant vector $\mathbf{c}$ and a symmetric matrix $A$, the gradients are $\nabla_t(\mathbf{c}^\top t) = \mathbf{c}$ and $\nabla_t(t^\top At) = 2At$. (Check by partial derivatives: $\partial_{t_k}\sum_j c_jt_j = c_k$, and $\partial_{t_k}\sum_{j,l} A_{jl}t_jt_l = \sum_l A_{kl}t_l + \sum_j A_{jk}t_j = 2(At)_k$ using $A_{jk} = A_{kj}$.) With $\mathbf{c} = \mathbb{X}^\top\mathbf{Y}$ and $A = \mathbb{X}^\top\mathbb{X}$, which is symmetric because $(\mathbb{X}^\top\mathbb{X})^\top = \mathbb{X}^\top\mathbb{X}$,

$$
\nabla_t\,\|\mathbf{Y} - \mathbb{X}t\|^2 = -2\,\mathbb{X}^\top\mathbf{Y} + 2\,\mathbb{X}^\top\mathbb{X}\,t .
$$

Setting this to zero gives the **normal equations** in matrix form:

$$
\mathbb{X}^\top\mathbb{X}\,\hat\beta = \mathbb{X}^\top\mathbf{Y} .
$$

This is a square $p \times p$ linear system. (The lecture also calls these the *score equations*, since the gradient of the objective is a score.) Its $j$-th row reads $\sum_i x_{i,j}(Y_i - \mathbf{X}_i^\top\hat\beta) = 0$: the residuals are orthogonal to the $j$-th column of the design. With $p = 2$ and $\mathbf{X}_i = (1, X_i)$ these are exactly the two equations of Section 11.3.

### When the solution is unique

The $p \times p$ matrix $\mathbb{X}^\top\mathbb{X}$ is invertible exactly when $\mathbb{X}$ has **rank** $p$, which means that its $p$ columns are linearly independent: no column is a combination of the others. The reason is short. If $\mathbb{X}^\top\mathbb{X}\mathbf{v} = 0$, then $0 = \mathbf{v}^\top\mathbb{X}^\top\mathbb{X}\mathbf{v} = \|\mathbb{X}\mathbf{v}\|^2$, so $\mathbb{X}\mathbf{v} = 0$; conversely $\mathbb{X}\mathbf{v} = 0$ implies $\mathbb{X}^\top\mathbb{X}\mathbf{v} = 0$. So $\mathbb{X}^\top\mathbb{X}$ and $\mathbb{X}$ have the same null space, and a square matrix is invertible exactly when its null space is $\{0\}$.

> **Theorem 11.5 (the least squares estimator)**
>
> If $\mathrm{rank}(\mathbb{X}) = p$, the least squares problem has the unique solution $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$.

**Proof.** The formula solves the normal equations, and it is the only solution because $\mathbb{X}^\top\mathbb{X}$ is invertible. It remains to see that it is a global minimum, not just a stationary point. For any $t \in \mathbb{R}^p$ write $\mathbf{Y} - \mathbb{X}t = (\mathbf{Y} - \mathbb{X}\hat\beta) + \mathbb{X}(\hat\beta - t)$ and expand:

$$
\|\mathbf{Y} - \mathbb{X}t\|^2 = \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2 + 2(\hat\beta - t)^\top\mathbb{X}^\top(\mathbf{Y} - \mathbb{X}\hat\beta) + \|\mathbb{X}(\hat\beta - t)\|^2 .
$$

The middle term vanishes because $\mathbb{X}^\top(\mathbf{Y} - \mathbb{X}\hat\beta) = \mathbb{X}^\top\mathbf{Y} - \mathbb{X}^\top\mathbb{X}\hat\beta = 0$ by the normal equations. Hence $\|\mathbf{Y} - \mathbb{X}t\|^2 = \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2 + \|\mathbb{X}(\hat\beta - t)\|^2 \ge \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$, with equality only if $\mathbb{X}(\hat\beta - t) = 0$, that is (rank $p$) only if $t = \hat\beta$. ∎

The identity in the proof is worth remembering: the sum of squares of any candidate $t$ is the minimal sum of squares plus a penalty $\|\mathbb{X}(\hat\beta - t)\|^2$. The interactive above displays exactly this decomposition, with $p = 2$.

What if the rank is less than $p$? Then some nonzero $\mathbf{v}$ has $\mathbb{X}^\top\mathbb{X}\mathbf{v} = 0$, and if $\hat\beta$ solves the normal equations so does $\hat\beta + \lambda\mathbf{v}$ for every real $\lambda$, since $\mathbb{X}^\top\mathbb{X}(\hat\beta + \lambda\mathbf{v}) = \mathbb{X}^\top\mathbb{X}\hat\beta + 0$. There are infinitely many least squares solutions (the normal equations always have at least one solution; Exercise 7 shows why). This always happens when $p > n$: a matrix with $n$ rows has rank at most $n$, so it cannot have rank $p$. The lecturer flags this as the starting point of high-dimensional statistics; Chapter 12 takes it up. In this chapter we assume $\mathrm{rank}(\mathbb{X}) = p$ throughout, which in particular requires $n \ge p$.

> **Worked example 11.3: a two-factor experiment**
>
> A chemist runs six batches of a reaction. Temperature is set low or high, coded $x_2 = -1$ or $+1$; catalyst concentration is set low, medium or high, coded $x_3 = -1, 0, +1$. Every combination is run once, and the yields (in grams) are recorded:
>
> | batch | $x_2$ (temperature) | $x_3$ (catalyst) | yield $Y$ |
> |---|---|---|---|
> | 1 | $-1$ | $-1$ | 4 |
> | 2 | $-1$ | 0 | 6 |
> | 3 | $-1$ | 1 | 5 |
> | 4 | 1 | $-1$ | 7 |
> | 5 | 1 | 0 | 8 |
> | 6 | 1 | 1 | 9 |
>
> The model is $Y_i = \beta_1 + \beta_2x_{i,2} + \beta_3x_{i,3} + \varepsilon_i$, so $n = 6$, $p = 3$, and $\mathbb{X}$ has columns $\mathbf{1}$, $\mathbf{x}_2 = (-1, -1, -1, 1, 1, 1)$, $\mathbf{x}_3 = (-1, 0, 1, -1, 0, 1)$.
>
> *The matrix $\mathbb{X}^\top\mathbb{X}$.* Its entries are dot products of columns: $\mathbf{1}^\top\mathbf{1} = 6$, $\mathbf{x}_2^\top\mathbf{x}_2 = 6$, $\mathbf{x}_3^\top\mathbf{x}_3 = 4$, and $\mathbf{1}^\top\mathbf{x}_2 = 0$, $\mathbf{1}^\top\mathbf{x}_3 = 0$, $\mathbf{x}_2^\top\mathbf{x}_3 = 1 + 0 - 1 - 1 + 0 + 1 = 0$. The coded design is *orthogonal*, so $\mathbb{X}^\top\mathbb{X} = \mathrm{diag}(6, 6, 4)$ and $(\mathbb{X}^\top\mathbb{X})^{-1} = \mathrm{diag}(\tfrac16, \tfrac16, \tfrac14)$.
>
> *The vector $\mathbb{X}^\top\mathbf{Y}$.* $\mathbf{1}^\top\mathbf{Y} = 39$, $\mathbf{x}_2^\top\mathbf{Y} = -4 - 6 - 5 + 7 + 8 + 9 = 9$, $\mathbf{x}_3^\top\mathbf{Y} = -4 + 5 - 7 + 9 = 3$.
>
> *Estimate.* $\hat\beta = (39/6,\ 9/6,\ 3/4) = (6.5,\ 1.5,\ 0.75)$. High temperature adds an estimated $2 \times 1.5 = 3$ grams over low; each step up in catalyst adds an estimated $0.75$ grams.
>
> *Fitted values and residuals.* $\hat{\mathbf{Y}} = \mathbb{X}\hat\beta = (4.25, 5, 5.75, 7.25, 8, 8.75)$ and $\hat{\boldsymbol\varepsilon} = \mathbf{Y} - \hat{\mathbf{Y}} = (-0.25, 1, -0.75, -0.25, 0, 0.25)$. Check the normal equations: $\mathbf{1}^\top\hat{\boldsymbol\varepsilon} = 0$, $\mathbf{x}_2^\top\hat{\boldsymbol\varepsilon} = 0.25 - 1 + 0.75 - 0.25 + 0 + 0.25 = 0$, $\mathbf{x}_3^\top\hat{\boldsymbol\varepsilon} = 0.25 + 0 - 0.75 + 0.25 + 0 + 0.25 = 0$.
>
> *Residual sum of squares.* $\|\hat{\boldsymbol\varepsilon}\|^2 = 0.0625 + 1 + 0.5625 + 0.0625 + 0 + 0.0625 = 1.75$.

Because the design is orthogonal, each coefficient was computed separately, as a dot product divided by a squared length. This is no accident of arithmetic: Section 11.7 shows that correlation between columns inflates the variances of the estimates (for two covariates of equal length, by the factor $1/(1 - r^2)$), so orthogonal columns give the smallest variances; this is why experimenters code their factors this way.

## 11.5 The geometry of least squares: an orthogonal projection

### Least squares finds the closest point of a subspace

Look again at the objective $\|\mathbf{Y} - \mathbb{X}t\|^2$. As $t$ ranges over $\mathbb{R}^p$, the vector $\mathbb{X}t = t_1\mathbf{x}_1 + \cdots + t_p\mathbf{x}_p$ ranges over all linear combinations of the columns $\mathbf{x}_1, \ldots, \mathbf{x}_p$ of the design. These combinations form a linear subspace of $\mathbb{R}^n$, the **column space** (or linear span of the columns)

$$
\mathrm{col}(\mathbb{X}) = \{\mathbb{X}t : t \in \mathbb{R}^p\} \subseteq \mathbb{R}^n ,
$$

which has dimension $p$ when $\mathrm{rank}(\mathbb{X}) = p$. So least squares asks a purely geometric question: *which point of the subspace $\mathrm{col}(\mathbb{X})$ is closest to the point $\mathbf{Y}$?* The answer, $\hat{\mathbf{Y}} = \mathbb{X}\hat\beta$, is the vector of **fitted values**.

The lecture draws the smallest interesting case, $n = 3$ and $p = 2$. Then $\mathbf{Y}$ is a point of ordinary three-dimensional space and $\mathrm{col}(\mathbb{X})$ is a plane through the origin spanned by $\mathbf{1} = (1, 1, 1)$ and the covariate column; think of a sheet of paper in space. The model says $\mathbf{Y} = \mathbb{X}\beta + \boldsymbol\varepsilon$: the true signal $\mathbb{X}\beta$ lies on the sheet, and the noise $\boldsymbol\varepsilon$ pushes the observation off it. Least squares does the only sensible thing if the noise is not too large: it drops a perpendicular from $\mathbf{Y}$ to the sheet. The foot of the perpendicular is $\hat{\mathbf{Y}}$, and the perpendicular itself is the residual vector $\hat{\boldsymbol\varepsilon} = \mathbf{Y} - \hat{\mathbf{Y}}$.

An everyday analogy is a shadow at noon. With the sun straight overhead, the shadow of a point on the floor is the floor point directly below it, which is also the floor point nearest to it. The analogy breaks in two ways. The "floor" here is a $p$-dimensional subspace of $\mathbb{R}^n$, which we cannot see when $n > 3$; and the shadow $\hat{\mathbf{Y}}$ is *not* the true signal $\mathbb{X}\beta$. The noise has a component along the sheet as well as across it, and projection removes only the part across it.

The normal equations are exactly the perpendicularity condition. They state $\mathbb{X}^\top(\mathbf{Y} - \mathbb{X}\hat\beta) = 0$, that is, $\mathbf{x}_j^\top\hat{\boldsymbol\varepsilon} = 0$ for every column $j$: the residual is orthogonal to every column, hence to every vector of $\mathrm{col}(\mathbb{X})$. (This is the origin of the word *normal*.)

### The projection matrix

Substituting the formula for $\hat\beta$,

$$
\hat{\mathbf{Y}} = \mathbb{X}\hat\beta = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y} = P\mathbf{Y}, \qquad P = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top .
$$

The $n \times n$ matrix $P$ maps the data to the fitted values; it is often called the *hat matrix*, because it "puts the hat on" $\mathbf{Y}$.

> **Theorem 11.6 (least squares is orthogonal projection)**
>
> Assume $\mathrm{rank}(\mathbb{X}) = p$ and let $P = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top$. Then (a) $P$ is symmetric, $P^\top = P$; (b) $P$ is idempotent, $P^2 = P$; (c) $P\mathbb{X} = \mathbb{X}$, so $P\mathbf{v} = \mathbf{v}$ for every $\mathbf{v} \in \mathrm{col}(\mathbb{X})$; (d) $P\mathbf{w} = 0$ for every $\mathbf{w}$ orthogonal to $\mathrm{col}(\mathbb{X})$. Hence $P$ is the orthogonal projection onto $\mathrm{col}(\mathbb{X})$, and $\mathbb{X}\hat\beta = P\mathbf{Y}$ is the orthogonal projection of $\mathbf{Y}$ onto the column space. Likewise $I_n - P$ is the orthogonal projection onto the orthogonal complement $\mathrm{col}(\mathbb{X})^\perp$, and the residual vector is $\hat{\boldsymbol\varepsilon} = (I_n - P)\mathbf{Y}$. Finally (e) the eigenvalues of $P$ are 0 or 1, $\mathrm{tr}(P) = p$ and $\mathrm{tr}(I_n - P) = n - p$.

**Proof.** (a) Using $(ABC)^\top = C^\top B^\top A^\top$ and the symmetry of $\mathbb{X}^\top\mathbb{X}$ (hence of its inverse), $P^\top = \mathbb{X}\big((\mathbb{X}^\top\mathbb{X})^{-1}\big)^\top\mathbb{X}^\top = P$.

(b) $P^2 = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\,\mathbb{X}^\top\mathbb{X}\,(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top = P$: the middle factors cancel. Projecting twice is the same as projecting once.

(c) $P\mathbb{X} = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}(\mathbb{X}^\top\mathbb{X}) = \mathbb{X}$, so $P(\mathbb{X}t) = \mathbb{X}t$ for all $t$.

(d) If $\mathbf{w}$ is orthogonal to every column then $\mathbb{X}^\top\mathbf{w} = 0$, and $P\mathbf{w} = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\cdot 0 = 0$.

Every $\mathbf{y} \in \mathbb{R}^n$ splits uniquely as $\mathbf{v} + \mathbf{w}$ with $\mathbf{v} \in \mathrm{col}(\mathbb{X})$ and $\mathbf{w}$ orthogonal to it; by (c) and (d), $P\mathbf{y} = \mathbf{v}$. That is the definition of the orthogonal projection, and $(I_n - P)\mathbf{y} = \mathbf{w}$ is the projection onto the complement. The residual is $\mathbf{Y} - P\mathbf{Y} = (I_n - P)\mathbf{Y}$.

(e) If $P\mathbf{u} = \lambda\mathbf{u}$ with $\mathbf{u} \neq 0$, then $\lambda\mathbf{u} = P\mathbf{u} = P^2\mathbf{u} = \lambda^2\mathbf{u}$, so $\lambda^2 = \lambda$ and $\lambda \in \{0, 1\}$. For the trace use $\mathrm{tr}(AB) = \mathrm{tr}(BA)$ (valid whenever both products are defined): $\mathrm{tr}(P) = \mathrm{tr}\big((\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbb{X}\big) = \mathrm{tr}(I_p) = p$, and then $\mathrm{tr}(I_n - P) = n - p$. Since $P$ is symmetric its trace is the sum of its eigenvalues, so exactly $p$ of them equal 1, which matches the dimension of the space onto which $P$ projects. ∎

Orthogonal projections come with Pythagoras' theorem, which the lecture singles out as the fact that will matter. Because $P\mathbf{Y}$ and $(I_n - P)\mathbf{Y}$ are orthogonal,

$$
\|\mathbf{Y}\|^2 = \|P\mathbf{Y}\|^2 + \|(I_n - P)\mathbf{Y}\|^2 = \|\hat{\mathbf{Y}}\|^2 + \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2 .
$$

Notice also that the fitted vector $P\mathbf{Y}$ is a projection, so it is well defined even when the columns are redundant and $\hat\beta$ is not unique. As the lecturer puts it, $\mathbb{X}\hat\beta$ is uniquely defined; what fails without full rank is the *coordinates* $\hat\beta$ of that point in the redundant system of columns. Chapter 12 builds on this.

> **Worked example 11.4: a projection you can draw**
>
> Take $n = 3$, $p = 2$, covariate values $(-1, 0, 1)$ and responses $\mathbf{Y} = (1, 3, 2)$. The columns of $\mathbb{X}$ are $\mathbf{1} = (1, 1, 1)$ and $\mathbf{x} = (-1, 0, 1)$, which are orthogonal, so $\mathbb{X}^\top\mathbb{X} = \mathrm{diag}(3, 2)$.
>
> *Estimate.* $\hat\beta = (\mathbf{1}^\top\mathbf{Y}/3,\ \mathbf{x}^\top\mathbf{Y}/2) = (6/3,\ 1/2) = (2,\ 0.5)$.
>
> *Projection and residual.* $\hat{\mathbf{Y}} = 2\cdot\mathbf{1} + 0.5\,\mathbf{x} = (1.5, 2, 2.5)$ and $\hat{\boldsymbol\varepsilon} = (-0.5, 1, -0.5)$. Orthogonality: $\hat{\boldsymbol\varepsilon}\cdot\mathbf{1} = -0.5 + 1 - 0.5 = 0$ and $\hat{\boldsymbol\varepsilon}\cdot\mathbf{x} = 0.5 + 0 - 0.5 = 0$.
>
> *The matrix.* $P = \tfrac13\mathbf{1}\mathbf{1}^\top + \tfrac12\mathbf{x}\mathbf{x}^\top = \tfrac16\begin{bmatrix} 5 & 2 & -1 \\ 2 & 2 & 2 \\ -1 & 2 & 5 \end{bmatrix}$. Check: $P\mathbf{Y} = \tfrac16(5 + 6 - 2,\ 2 + 6 + 4,\ -1 + 6 + 10) = (1.5, 2, 2.5)$, and $\mathrm{tr}(P) = (5 + 2 + 5)/6 = 2 = p$.
>
> *Pythagoras.* $\|\mathbf{Y}\|^2 = 1 + 9 + 4 = 14$, $\|\hat{\mathbf{Y}}\|^2 = 2.25 + 4 + 6.25 = 12.5$ and $\|\hat{\boldsymbol\varepsilon}\|^2 = 0.25 + 1 + 0.25 = 1.5$; indeed $12.5 + 1.5 = 14$. For the chemist's six batches of Worked example 11.3, $\|\mathbf{Y}\|^2 = 271$, $\|\hat{\mathbf{Y}}\|^2 = 269.25$ and the residual sum of squares is $1.75$, again adding up.

The figure draws this example in three dimensions: the plane $\mathrm{col}(\mathbb{X})$ through the origin, the data point $\mathbf{Y} = (1, 3, 2)$ above it, the foot of the perpendicular $\hat{\mathbf{Y}} = (1.5, 2, 2.5)$, and the residual meeting the plane at a right angle. The right angle is the whole content of the normal equations, and the three edge lengths $\sqrt{14}$, $\sqrt{12.5}$ and $\sqrt{1.5}$ form a right triangle.

<!-- visual:f11-3 -->

## 11.6 The Gaussian linear model and maximum likelihood

### From a fitting method to a statistical model

So far least squares is a *mechanical tool*, the lecture's phrase: a reasonable way to fit a line, with no probability in it. The projection picture already hints at what we need for inference. Projection makes sense if the noise does not systematically push $\mathbf{Y}$ in a privileged direction and averages out over coordinates. To compute how far $\hat\beta$ is from $\beta$, test hypotheses and build confidence regions, we need a full statistical model. The course makes the following assumptions.

> **Definition 11.7 (linear regression with deterministic design and Gaussian noise)**
>
> We observe $\mathbf{Y} = \mathbb{X}\beta + \boldsymbol\varepsilon$, where
>
> - the design matrix $\mathbb{X} \in \mathbb{R}^{n \times p}$ is **deterministic** (known, not random) and $\mathrm{rank}(\mathbb{X}) = p$;
> - the model is **homoscedastic**: $\varepsilon_1, \ldots, \varepsilon_n$ are i.i.d.;
> - the noise is **Gaussian**: $\boldsymbol\varepsilon \sim \mathcal{N}_n(0, \sigma^2 I_n)$ for some $\sigma^2 > 0$, known or unknown.
>
> The unknown parameter is $\beta \in \mathbb{R}^p$ (and $\sigma^2$ if it is unknown). Equivalently, $\mathbf{Y} \sim \mathcal{N}_n(\mathbb{X}\beta, \sigma^2 I_n)$: the statistical model is the family $\{\mathcal{N}_n(\mathbb{X}\beta, \sigma^2 I_n) : \beta \in \mathbb{R}^p,\ \sigma^2 > 0\}$ on the sample space $\mathbb{R}^n$.

Here $\mathcal{N}_n(\mu, \Sigma)$ denotes the $n$-dimensional Gaussian distribution with mean vector $\mu$ and covariance matrix $\Sigma$ (Chapter 6). The covariance $\sigma^2 I_n$ says three things at once: each $\varepsilon_i$ has variance $\sigma^2$, the $\varepsilon_i$ are uncorrelated (hence, being jointly Gaussian, independent), and none of them has a privileged direction. The word *homoscedastic*, the lecturer explains, comes from "homo" (the same) and "scedastic" (scaling): all errors share one scale $\sigma$. Problem Set 8 studies the *heteroscedastic* alternative, where they do not (Section 11.11).

Each assumption has a reason.

- *Deterministic design.* Students in lecture objected that real covariates, such as patients' genes, are random. The answer has three parts. First, if the $\mathbf{X}_i$ are random we can condition on them and every statement below holds conditionally, provided the noise is Gaussian given the design (Section 11.11). Second, the analysis needs an assumption about the *values* observed, namely that $\mathbb{X}^\top\mathbb{X}$ is invertible; for a random design that is a probabilistic event, not something we can simply assume. Third, sometimes the design really is fixed: in the lecturer's imaging example the columns of $\mathbb{X}$ are a published library of patterns (wavelets, for instance), "as deterministic as it gets", and in a designed experiment like the fertilizer study or the chemist's batches the experimenter chooses the doses.
- *Homoscedastic, centred noise.* If the noise had a nonzero mean or a favoured direction, projection would make a systematic error.
- *Gaussian noise.* This is what makes the distributions below exact for every $n$. The lecture is explicit about how much each piece buys: for consistency of $\hat\beta$, only the variance assumption matters, and "the fact that it's Gaussian won't matter, just like Gaussianity doesn't matter for a large number". For exact $t$ tests, all the assumptions are needed.

### Least squares is the maximum likelihood estimator

The lecture remarks that least squares has been introduced without mentioning the course's general methods, maximum likelihood or the method of moments. To talk about likelihood we need a density, and that is exactly what the Gaussian assumption provides. The density of $\mathcal{N}_n(\mathbb{X}\beta, \sigma^2 I_n)$ at a point $\mathbf{y} \in \mathbb{R}^n$ is the product of the $n$ independent one-dimensional Gaussian densities of the coordinates:

$$
f_{\beta, \sigma^2}(\mathbf{y}) = \prod_{i=1}^n \frac{1}{\sqrt{2\pi\sigma^2}}\exp\Big(-\frac{(y_i - \mathbf{X}_i^\top\beta)^2}{2\sigma^2}\Big) = \frac{1}{(2\pi\sigma^2)^{n/2}}\exp\Big(-\frac{\|\mathbf{y} - \mathbb{X}\beta\|^2}{2\sigma^2}\Big) .
$$

The exponent of the product is the sum of the exponents, which is $-\|\mathbf{y} - \mathbb{X}\beta\|^2/(2\sigma^2)$. (The dimension in the normalising constant is $n$, the length of $\mathbf{Y}$, not $p$; the lecturer slips and corrects this on the board.) One can think of the data either as $n$ independent observations $Y_i$ with different means $\mathbf{X}_i^\top\beta$, or as a single observation of the vector $\mathbf{Y}$; the likelihood is the same. The log-likelihood is

$$
\ell(\beta, \sigma^2) = \log f_{\beta, \sigma^2}(\mathbf{Y}) = -\frac n2\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\,\|\mathbf{Y} - \mathbb{X}\beta\|^2 .
$$

> **Theorem 11.8 (LSE = MLE)**
>
> In the Gaussian linear model, the maximum likelihood estimator of $\beta$ is the least squares estimator $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$, whatever the value of $\sigma^2$. The maximum likelihood estimator of $\sigma^2$ is $\hat\sigma^2_{\mathrm{MLE}} = \frac1n\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$.

**Proof.** For fixed $\sigma^2$, the first term of $\ell$ does not depend on $\beta$ and the second is $-1/(2\sigma^2) < 0$ times $\|\mathbf{Y} - \mathbb{X}\beta\|^2$. Maximising $\ell$ over $\beta$ is therefore the same as minimising $\|\mathbf{Y} - \mathbb{X}\beta\|^2$, whose unique minimiser is $\hat\beta$ by Theorem 11.5. Since this does not depend on $\sigma^2$, the joint maximiser has $\beta = \hat\beta$, and it remains to maximise $g(s) = -\frac n2\log(2\pi s) - \frac{R}{2s}$ over $s > 0$, with $R = \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$ (assume $R > 0$, which holds with probability 1 when $n > p$). Now $g'(s) = -\frac{n}{2s} + \frac{R}{2s^2} = \frac{R - ns}{2s^2}$, positive for $s < R/n$ and negative for $s > R/n$, so the maximum is at $s = R/n$. ∎

This is the second answer to "why squares?". Squares are not merely convenient; they are what the likelihood principle prescribes when the noise is Gaussian. The lecture also turns the logic around. With a different noise density, the logarithm produces a different penalty. If the $\varepsilon_i$ are i.i.d. with the **Laplace** (double exponential) density $\frac{1}{2s}e^{-|e|/s}$, the log-likelihood is $-n\log(2s) - \frac1s\sum_i|Y_i - \mathbf{X}_i^\top\beta|$, and the MLE minimises the sum of absolute deviations: the least absolute deviation estimator of Section 11.3. So one may start from a fitting criterion and ask which noise makes it maximum likelihood, or start from a noise model and derive the criterion.

> **Worked example 11.5: maximum likelihood for the fertilizer data**
>
> Under the Gaussian model, the MLE of $(a, b)$ is the least squares line $(1.3, 0.9)$ of Worked example 11.2. The residual sum of squares is $1.9$, so $\hat\sigma^2_{\mathrm{MLE}} = 1.9/5 = 0.38$. Section 11.7 shows that this estimate is biased downward and that dividing by $n - p = 3$ instead, which gives $1.9/3 \approx 0.633$, removes the bias. With only five observations the difference is large.

## 11.7 The distribution of the least squares estimator

### Linear maps of Gaussian vectors

Everything in this section rests on one property of Gaussian vectors, used repeatedly in lecture.

> **Fact 11.9 (linear maps preserve Gaussianity)**
>
> If $\mathbf{Z} \sim \mathcal{N}_n(\mu, \Sigma)$, $A$ is a deterministic $m \times n$ matrix and $\mathbf{c} \in \mathbb{R}^m$ is deterministic, then $A\mathbf{Z} + \mathbf{c} \sim \mathcal{N}_m(A\mu + \mathbf{c},\ A\Sigma A^\top)$. In particular, for a deterministic vector $\mathbf{v}$, $\mathbf{v}^\top\mathbf{Z} \sim \mathcal{N}(\mathbf{v}^\top\mu,\ \mathbf{v}^\top\Sigma\mathbf{v})$.

Why it is true: a random vector is Gaussian when every linear combination of its coordinates is a one-dimensional Gaussian, and every linear combination of the coordinates of $A\mathbf{Z} + \mathbf{c}$ is a linear combination of those of $\mathbf{Z}$ plus a constant. A Gaussian distribution is determined by its mean and covariance, and these follow from linearity: $\mathbb{E}[A\mathbf{Z} + \mathbf{c}] = A\mu + \mathbf{c}$, and

$$
\mathrm{Cov}(A\mathbf{Z} + \mathbf{c}) = \mathbb{E}\big[A(\mathbf{Z} - \mu)(\mathbf{Z} - \mu)^\top A^\top\big] = A\,\mathbb{E}\big[(\mathbf{Z} - \mu)(\mathbf{Z} - \mu)^\top\big]A^\top = A\Sigma A^\top .
$$

The mean and covariance formulas hold for any random vector with finite second moments; only the word "Gaussian" needs Gaussianity.

### The distribution of $\hat\beta$

Substitute the model $\mathbf{Y} = \mathbb{X}\beta + \boldsymbol\varepsilon$ into the formula for $\hat\beta$:

$$
\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top(\mathbb{X}\beta + \boldsymbol\varepsilon) = \beta + (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\boldsymbol\varepsilon .
$$

So $\hat\beta$ is the true $\beta$ plus a fixed $p \times n$ matrix $B = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top$ applied to the noise. (An estimator is a random variable, a point the lecture makes to a surprised student: $\hat\beta$ inherits its randomness from $\boldsymbol\varepsilon$.) By Fact 11.9 with $\Sigma = \sigma^2 I_n$, $B\boldsymbol\varepsilon$ is Gaussian with mean 0 and covariance

$$
B(\sigma^2 I_n)B^\top = \sigma^2(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\,\mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1} = \sigma^2(\mathbb{X}^\top\mathbb{X})^{-1} ,
$$

where we used $B^\top = \mathbb{X}\big((\mathbb{X}^\top\mathbb{X})^{-1}\big)^\top = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}$.

> **Theorem 11.10 (distribution of the LSE)**
>
> In the Gaussian linear model, $\hat\beta \sim \mathcal{N}_p\big(\beta,\ \sigma^2(\mathbb{X}^\top\mathbb{X})^{-1}\big)$. In particular $\hat\beta$ is unbiased, $\mathrm{Var}(\hat\beta_j) = \sigma^2\gamma_j$ where $\gamma_j = \big[(\mathbb{X}^\top\mathbb{X})^{-1}\big]_{jj}$ is the $j$-th diagonal entry, and the quadratic risk is $\mathbb{E}\big[\|\hat\beta - \beta\|^2\big] = \sigma^2\,\mathrm{tr}\big((\mathbb{X}^\top\mathbb{X})^{-1}\big)$.

**Proof.** The distribution was derived above. For the risk, expand the squared norm coordinate by coordinate: $\mathbb{E}\|\hat\beta - \beta\|^2 = \sum_j \mathbb{E}[(\hat\beta_j - \beta_j)^2] = \sum_j \mathrm{Var}(\hat\beta_j)$, since $\mathbb{E}[\hat\beta_j] = \beta_j$. The variances are the diagonal entries of the covariance matrix, and their sum is its trace; the factor $\sigma^2$ comes out because the trace is linear. ∎

Compare with the very first estimator of the course. For an i.i.d. sample, $\bar X_n \sim \mathcal{N}(\mu, \sigma^2/n)$; here $\hat\beta \sim \mathcal{N}_p(\beta, \sigma^2(\mathbb{X}^\top\mathbb{X})^{-1})$. The matrix $(\mathbb{X}^\top\mathbb{X})^{-1}$ plays the role of $1/n$, a point the lecturer emphasises. Indeed, if there is only an intercept ($p = 1$, $\mathbb{X} = \mathbf{1}$) then $\mathbb{X}^\top\mathbb{X} = n$, $\hat\beta = \bar Y$ and we recover exactly $\sigma^2/n$. The risk formula applies with known Gaussian noise but, like the mean and covariance, it actually needs only $\mathbb{E}[\boldsymbol\varepsilon] = 0$ and $\mathrm{Cov}(\boldsymbol\varepsilon) = \sigma^2 I_n$.

### How the design controls precision

The noise level $\sigma^2$ is "exogenous", fixed by nature. The factor $(\mathbb{X}^\top\mathbb{X})^{-1}$ is set by the design, and the lecture closes its inference discussion by asking which designs give small variances. The entries of $\mathbb{X}^\top\mathbb{X}$ are the dot products $\mathbf{x}_j^\top\mathbf{x}_k$ of the columns. If the columns are orthogonal, $\mathbb{X}^\top\mathbb{X}$ is diagonal and each $\gamma_j = 1/\|\mathbf{x}_j\|^2$, as in the chemist's experiment. If two columns point in nearly the same direction, $\mathbb{X}^\top\mathbb{X}$ is close to singular and the diagonal entries of its inverse blow up. The lecturer's advice: if you get to choose your $\mathbf{X}$'s, choose them as orthogonal as you can; if you cannot, the price appears in the variances.

To see the size of the effect, take two centred covariates scaled so that $\|\mathbf{x}_2\|^2 = \|\mathbf{x}_3\|^2 = n$ and with sample correlation $r$, so that $\mathbf{x}_2^\top\mathbf{x}_3 = nr$, and suppose they are orthogonal to the intercept column. The block of $\mathbb{X}^\top\mathbb{X}$ for the two slopes is $n\begin{bmatrix} 1 & r \\ r & 1\end{bmatrix}$, whose inverse is

$$
\frac{1}{n(1 - r^2)}\begin{bmatrix} 1 & -r \\ -r & 1 \end{bmatrix}
$$

(the 2 by 2 inverse formula, with determinant $n^2(1 - r^2)$). Each slope has variance $\sigma^2/\big(n(1 - r^2)\big)$: correlation between the covariates inflates the variance by the factor $1/(1 - r^2)$, which is $1.33$ at $r = 0.5$, $5.26$ at $r = 0.9$ and $50.3$ at $r = 0.99$. The off-diagonal entry shows that the two estimated slopes have correlation $-r$: when the covariates move together, the data cannot tell which of them deserves the credit, so an overestimate of one slope comes with an underestimate of the other. (Statisticians call $1/(1 - r^2)$ a *variance inflation factor*; the name is not used in the course.)

The interactive makes this concrete. Move the correlation slider and watch the standard errors of the two slopes, the widths of their confidence intervals, and the confidence ellipse of the pair stretch out along the anti-diagonal.

<!-- visual:i11-2 -->

### The residuals and the unbiased variance estimator

When $\sigma^2$ is unknown, as it usually is, we must estimate it. The natural statistic is the residual sum of squares, since the residuals $\hat\varepsilon_i$ are stand-ins for the unobserved $\varepsilon_i$. By Theorem 11.6 the residual vector is

$$
\hat{\boldsymbol\varepsilon} = (I_n - P)\mathbf{Y} = (I_n - P)\mathbb{X}\beta + (I_n - P)\boldsymbol\varepsilon = (I_n - P)\boldsymbol\varepsilon ,
$$

because $\mathbb{X}\beta$ lies in the column space and is sent to 0 by the projection onto its complement. In the lecture's words, all points on the plane get projected to the origin; the residual depends only on the noise.

The expected size of the residual follows from a trace computation. For any deterministic $n \times n$ matrix $A$, using that a number is its own trace and $\mathrm{tr}(\mathbf{u}^\top A\mathbf{u}) = \mathrm{tr}(A\mathbf{u}\mathbf{u}^\top)$,

$$
\mathbb{E}\big[\boldsymbol\varepsilon^\top A\boldsymbol\varepsilon\big] = \mathbb{E}\big[\mathrm{tr}(A\boldsymbol\varepsilon\boldsymbol\varepsilon^\top)\big] = \mathrm{tr}\big(A\,\mathbb{E}[\boldsymbol\varepsilon\boldsymbol\varepsilon^\top]\big) = \sigma^2\,\mathrm{tr}(A) .
$$

Apply it with $A = (I_n - P)^\top(I_n - P) = (I_n - P)^2 = I_n - P$ (symmetric and idempotent):

$$
\mathbb{E}\big[\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2\big] = \mathbb{E}\big[\boldsymbol\varepsilon^\top(I_n - P)\boldsymbol\varepsilon\big] = \sigma^2\,\mathrm{tr}(I_n - P) = \sigma^2(n - p) .
$$

This is the "prediction error" line of the course notes. Dividing by $n - p$ gives an unbiased estimator,

$$
\hat\sigma^2 = \frac{1}{n - p}\,\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2, \qquad \mathbb{E}[\hat\sigma^2] = \sigma^2 ,
$$

while the MLE $\frac1n\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$ has mean $\frac{n - p}{n}\sigma^2$ and underestimates. The intuition is the one met for the sample variance in Chapter 9, where one degree of freedom was spent estimating the mean: here $p$ degrees of freedom are spent estimating $\beta$. The residual lives in an $(n - p)$-dimensional space, because the fit has used $p$ free coefficients to get as close to the observed $\mathbf{Y}$ as it can, and so the residuals are systematically smaller than the true errors. The lecturer calls it "just magical": we project onto the *estimated* line, not the true one, and yet the bookkeeping comes out exactly. This computation used only $\mathbb{E}[\boldsymbol\varepsilon] = 0$ and $\mathrm{Cov}(\boldsymbol\varepsilon) = \sigma^2 I_n$; Chapter 12 returns to the $n - p$ correction.

### The exact joint distribution: Cochran's theorem again

With Gaussian noise we know much more than the mean of $\hat\sigma^2$.

> **Theorem 11.11 (distribution of $\hat\sigma^2$ and independence)**
>
> In the Gaussian linear model with $n > p$: (a) $(n - p)\,\dfrac{\hat\sigma^2}{\sigma^2} \sim \chi^2_{n-p}$; (b) $\hat\beta$ and $\hat\sigma^2$ are independent.

**Proof.** Let $\mathbf{Z} = \boldsymbol\varepsilon/\sigma \sim \mathcal{N}_n(0, I_n)$. Split $\mathbb{R}^n$ into the two orthogonal subspaces $E_1 = \mathrm{col}(\mathbb{X})$, of dimension $p$, and $E_2 = \mathrm{col}(\mathbb{X})^\perp$, of dimension $n - p$. Their orthogonal projections are $P$ and $I_n - P$ (Theorem 11.6). By the projection form of Cochran's theorem (Theorem 9.5), $P\mathbf{Z}$ and $(I_n - P)\mathbf{Z}$ are independent and $\|(I_n - P)\mathbf{Z}\|^2 \sim \chi^2_{n-p}$.

(a) $(n - p)\hat\sigma^2/\sigma^2 = \|\hat{\boldsymbol\varepsilon}\|^2/\sigma^2 = \|(I_n - P)\boldsymbol\varepsilon\|^2/\sigma^2 = \|(I_n - P)\mathbf{Z}\|^2 \sim \chi^2_{n-p}$.

(b) Since $P$ is symmetric and $P\mathbb{X} = \mathbb{X}$, we have $\mathbb{X}^\top P = (P\mathbb{X})^\top = \mathbb{X}^\top$. Therefore $\hat\beta - \beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\boldsymbol\varepsilon = \sigma(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top P\mathbf{Z}$ is a function of $P\mathbf{Z}$ alone, while $\hat\sigma^2 = \sigma^2\|(I_n - P)\mathbf{Z}\|^2/(n - p)$ is a function of $(I_n - P)\mathbf{Z}$ alone. Functions of independent random vectors are independent. ∎

The geometry is the whole proof, as the lecturer summarises: $\hat\beta$ corresponds to projecting onto the span of the columns, the residuals to projecting onto its orthogonal complement, and for Gaussian vectors orthogonal means independent. For readers who prefer the lecture's own route to (a): diagonalise $I_n - P = UDU^\top$ with $U$ orthogonal and $D$ diagonal with $n - p$ ones and $p$ zeros; a rotation does not change the length of a vector, nor the distribution of a standard Gaussian vector (Lemma 9.4), so $\|(I_n - P)\mathbf{Z}\|^2$ is a sum of $n - p$ squared independent standard Gaussians.

Taking expectations in (a) recovers $\mathbb{E}[\hat\sigma^2] = \sigma^2$, because a $\chi^2_{n-p}$ variable has mean $n - p$ (Proposition 9.2). The theorem also gives the variance: $\mathrm{Var}(\hat\sigma^2) = \frac{\sigma^4}{(n-p)^2}\cdot 2(n - p) = \frac{2\sigma^4}{n - p}$.

> **Worked example 11.6: estimated covariance for the fertilizer line**
>
> From Worked example 11.2, $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}$ (the entries are $n = 5$, $\sum x_i = 15$ and $\sum x_i^2 = 55$). Its determinant is $275 - 225 = 50$, so
>
> $(\mathbb{X}^\top\mathbb{X})^{-1} = \dfrac{1}{50}\begin{bmatrix} 55 & -15 \\ -15 & 5 \end{bmatrix} = \begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}$, so $\gamma_1 = 1.1$ and $\gamma_2 = 0.1$.
>
> *Sanity check.* $\gamma_2$ should be $1/S_{xx} = 1/10$, the familiar variance factor of a simple-regression slope; it is.
>
> *Variance estimate.* $n - p = 3$ and $\hat\sigma^2 = 1.9/3 = 19/30 \approx 0.6333$.
>
> *Estimated covariance of $(\hat a, \hat b)$.* $\hat\sigma^2(\mathbb{X}^\top\mathbb{X})^{-1} \approx \begin{bmatrix} 0.6967 & -0.19 \\ -0.19 & 0.0633 \end{bmatrix}$, giving standard errors $\sqrt{0.6967} \approx 0.835$ for the intercept and $\sqrt{0.0633} \approx 0.252$ for the slope.
>
> *Correlation of the estimates.* $-0.3/\sqrt{1.1 \times 0.1} \approx -0.905$. The fitted line always passes through $(\bar x, \bar y) = (3, 4)$; with $\bar x > 0$, a line that is too steep there must cut the axis $x = 0$ too low, so slope and intercept errors have opposite signs.
>
> *Risk.* $\mathbb{E}\|\hat\beta - \beta\|^2 = \sigma^2(1.1 + 0.1) = 1.2\,\sigma^2$, estimated by $1.2 \times 0.6333 = 0.76$.

## 11.8 Tests and confidence intervals for one coefficient

### Is the $j$-th variable significant?

Write the model coordinate by coordinate: $Y_i = \beta_1 + \beta_2x_{i,2} + \cdots + \beta_px_{i,p} + \varepsilon_i$. If $\beta_j = 0$, the $j$-th variable does not appear at all and could be removed from every observation. The most common question in applied regression is therefore

$$
H_0: \beta_j = 0 \qquad\text{versus}\qquad H_1: \beta_j \neq 0 .
$$

The lecture gives two stories. A bank predicting how much in late fees it will collect from a customer has many recorded variables, perhaps including shoe size, and would want to test whether shoe size belongs in the formula. A geneticist predicting the girth of a competition pumpkin from genomic data wants to know whether a particular gene matters. The alternative is two-sided unless there is strong domain knowledge, and it is the alternative because, in the lecturer's phrase, that is where scientific discovery shows up.

### The $t$ statistic

To read off the $j$-th coordinate of a vector $\mathbf{v}$, take $\mathbf{e}_j^\top\mathbf{v}$, where $\mathbf{e}_j$ is the $j$-th standard basis vector of $\mathbb{R}^p$. By Fact 11.9 applied to Theorem 11.10, $\hat\beta_j = \mathbf{e}_j^\top\hat\beta \sim \mathcal{N}\big(\beta_j,\ \sigma^2\,\mathbf{e}_j^\top(\mathbb{X}^\top\mathbb{X})^{-1}\mathbf{e}_j\big)$, and pre- and post-multiplying a matrix by $\mathbf{e}_j$ picks out its $(j, j)$ entry. So

$$
\hat\beta_j \sim \mathcal{N}(\beta_j,\ \sigma^2\gamma_j), \qquad \gamma_j = \big[(\mathbb{X}^\top\mathbb{X})^{-1}\big]_{jj} > 0 .
$$

($\gamma_j > 0$ because $(\mathbb{X}^\top\mathbb{X})^{-1}$ is positive definite: it is the inverse of the positive definite matrix $\mathbb{X}^\top\mathbb{X}$, whose quadratic form $\mathbf{v}^\top\mathbb{X}^\top\mathbb{X}\mathbf{v} = \|\mathbb{X}\mathbf{v}\|^2$ is positive for $\mathbf{v} \neq 0$ when the rank is $p$.) This is the one-parameter situation of Chapter 9 with $\hat\beta_j$ in the role of $\hat\theta$ and $\sigma^2\gamma_j$ in the role of $\sigma^2/n$. If $\sigma^2$ is known, $(\hat\beta_j - \beta_j)/\sqrt{\sigma^2\gamma_j} \sim \mathcal{N}(0, 1)$ and we can use Gaussian quantiles. If not, we replace $\sigma^2$ by $\hat\sigma^2$, and Theorem 11.11 tells us exactly what that costs.

> **Theorem 11.12 (Student's statistic for a coefficient)**
>
> In the Gaussian linear model with $n > p$, for each $j = 1, \ldots, p$,
>
> $\dfrac{\hat\beta_j - \beta_j}{\sqrt{\hat\sigma^2\gamma_j}} \sim t_{n-p}$.

**Proof.** Let $Z = (\hat\beta_j - \beta_j)/\sqrt{\sigma^2\gamma_j} \sim \mathcal{N}(0, 1)$ and $V = (n - p)\hat\sigma^2/\sigma^2 \sim \chi^2_{n-p}$. $Z$ is a function of $\hat\beta$ and $V$ a function of $\hat\sigma^2$, so they are independent by Theorem 11.11(b). Then

$$
\frac{Z}{\sqrt{V/(n - p)}} = \frac{(\hat\beta_j - \beta_j)/\sqrt{\sigma^2\gamma_j}}{\sqrt{\hat\sigma^2/\sigma^2}} = \frac{\hat\beta_j - \beta_j}{\sqrt{\hat\sigma^2\gamma_j}} ,
$$

and a standard Gaussian divided by the square root of an independent chi-square over its degrees of freedom has Student's distribution $t_{n-p}$ (Definition 9.6). ∎

The degrees of freedom are $n - p$, not $n - 1$. With many parameters to estimate, the variance estimate is less reliable and the tails of $t_{n-p}$ are heavier; once $n - p$ reaches 30 or 40, as the lecture notes, the $t$ and Gaussian quantiles are virtually the same.

> **Definition 11.13 (the $t$ test and confidence interval for $\beta_j$)**
>
> Let $T_n^{(j)} = \hat\beta_j/\sqrt{\hat\sigma^2\gamma_j}$ and let $q_{\alpha/2}(t_{n-p})$ be the $(1 - \alpha/2)$-quantile of $t_{n-p}$. The test $\delta_\alpha^{(j)} = \mathbf{1}\big\{|T_n^{(j)}| > q_{\alpha/2}(t_{n-p})\big\}$ of $H_0: \beta_j = 0$ against $H_1: \beta_j \neq 0$ has **non-asymptotic** level exactly $\alpha$, for every $n > p$. Inverting it, $\hat\beta_j \pm q_{\alpha/2}(t_{n-p})\sqrt{\hat\sigma^2\gamma_j}$ is a confidence interval for $\beta_j$ of exact level $1 - \alpha$.

The level claim is immediate from Theorem 11.12: under $H_0$, $T_n^{(j)} \sim t_{n-p}$, which is symmetric, so $\mathbb{P}(|T_n^{(j)}| > q_{\alpha/2}) = 2\cdot\alpha/2 = \alpha$. To test $\beta_j = c$ for another value $c$, use $(\hat\beta_j - c)/\sqrt{\hat\sigma^2\gamma_j}$. For a one-sided alternative such as $\beta_j > 0$, reject when $T_n^{(j)} > q_\alpha(t_{n-p})$. The interval is the set of values $c$ that the test of $\beta_j = c$ would not reject. The quantity $\sqrt{\hat\sigma^2\gamma_j}$ is the **standard error** of $\hat\beta_j$.

### Reading a regression table

These tests are so routine that every regression program prints them without being asked. The lecturer describes the standard output: one row per coefficient, with the estimate, its standard error, the $t$ value, the $p$-value, and "for people who cannot read numbers" a column of stars (three stars: very significant; one star: barely). For the chemist's experiment (Worked example 11.3, $\hat\sigma^2 = 1.75/3 \approx 0.5833$, $n - p = 3$) it reads:

| coefficient | estimate | std. error | $t$ value | $p$-value |
|---|---|---|---|---|
| intercept $\beta_1$ | 6.50 | 0.312 | 20.85 | 0.0002 |
| temperature $\beta_2$ | 1.50 | 0.312 | 4.81 | 0.017 |
| catalyst $\beta_3$ | 0.75 | 0.382 | 1.96 | 0.144 |

The standard errors are $\sqrt{0.5833/6} \approx 0.312$ and $\sqrt{0.5833/4} \approx 0.382$, and $q_{0.025}(t_3) \approx 3.182$. Temperature is significant at the 5% level ($4.81 > 3.182$); catalyst is not ($1.96 < 3.182$), even though its estimated effect is positive. With only three residual degrees of freedom, the $t_3$ quantile is far above the Gaussian $1.96$.

> **Worked example 11.7: does fertilizer matter?**
>
> Test $H_0: b = 0$ against $H_1: b \neq 0$ at level $5\%$ for the fertilizer data. From Worked example 11.6, $\hat b = 0.9$, $\gamma_2 = 0.1$ and $\hat\sigma^2 = 19/30$.
>
> *Statistic.* The standard error is $\sqrt{(19/30)(0.1)} = \sqrt{19/300} \approx 0.2517$, so $T = 0.9/0.2517 \approx 3.576$.
>
> *Decision.* $n - p = 3$ and $q_{0.025}(t_3) \approx 3.182$. Since $3.576 > 3.182$, we reject $H_0$: the data are evidence that fertilizer affects growth. The $p$-value is $\mathbb{P}(|t_3| > 3.576) \approx 0.037$, so the conclusion would reverse at level $1\%$.
>
> *Confidence interval.* $0.9 \pm 3.182 \times 0.2517 = 0.9 \pm 0.801$, that is $(0.099,\ 1.701)$ cm per gram. It excludes 0, matching the test, but it is wide: five plants pin down the sign of the effect, not its size.
>
> *If $\sigma^2$ were known.* Suppose a long record of such experiments established $\sigma^2 = 0.6$. Then $Z = 0.9/\sqrt{0.06} \approx 3.674 > 1.96$, and the interval would be $0.9 \pm 1.96\sqrt{0.06} = 0.9 \pm 0.480$. Knowing $\sigma^2$ buys a much narrower interval, because the Gaussian quantile replaces the $t_3$ one.

## 11.9 Testing several coefficients: multiple testing and Bonferroni

### The trap in a regression table

A regression table invites you to read every row and declare each starred variable "significant". The lecturer warns that this is a trap. Each individual test wrongly rejects a true null hypothesis with probability 5%. Run twenty of them and "if things happen with 5% chances and you keep on doing them over and over again, they're going to start to happen". Looking at the whole table at once, you are implicitly performing a test of all rows simultaneously, whether you like it or not.

Make this precise. Let $S \subseteq \{1, \ldots, p\}$ be a set of $k = |S|$ coefficients, and consider

$$
H_0: \beta_j = 0 \text{ for all } j \in S \qquad\text{versus}\qquad H_1: \beta_j \neq 0 \text{ for some } j \in S .
$$

A natural procedure rejects $H_0$ if *any* of the individual $t$ tests rejects. Its type I error is the probability, under $H_0$, of the union of the events $\{\delta^{(j)} = 1\}$:

$$
\mathbb{P}_{H_0}\Big(\bigcup_{j \in S}\{\delta^{(j)} = 1\}\Big) .
$$

If each test is run at level $\alpha$, how large can this be? In the extreme case where the rejection events are disjoint, the probability of the union is the sum, $k\alpha$. If the tests were independent, it would be $1 - (1 - \alpha)^k$, which for $\alpha = 0.05$ and $k = 10$ is about $0.40$. Either way, it is far above $\alpha$.

### The Bonferroni correction

The fix follows from the **union bound**, which the lecturer describes as essentially the third axiom of probability: for any events $A_1, \ldots, A_k$,

$$
\mathbb{P}(A_1 \cup \cdots \cup A_k) \le \mathbb{P}(A_1) + \cdots + \mathbb{P}(A_k) .
$$

(It follows by induction from $\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B) \le \mathbb{P}(A) + \mathbb{P}(B)$.) So if each individual test is run at level $\alpha/k$ instead of $\alpha$, the union has probability at most $k \cdot \alpha/k = \alpha$.

> **Theorem 11.14 (Bonferroni's test)**
>
> Let $\delta^{(j)}_{\alpha/k} = \mathbf{1}\big\{|T_n^{(j)}| > q_{\alpha/(2k)}(t_{n-p})\big\}$ be the $t$ test of $\beta_j = 0$ at level $\alpha/k$. The test $\delta^B_\alpha = \max_{j \in S}\delta^{(j)}_{\alpha/k}$, which rejects $H_0: \beta_j = 0\ \forall j \in S$ as soon as one of the individual tests rejects, has non-asymptotic level **at most** $\alpha$.

**Proof.** Under $H_0$, every $\beta_j$ with $j \in S$ is 0, so each $T_n^{(j)} \sim t_{n-p}$ and $\mathbb{P}_{H_0}(\delta^{(j)}_{\alpha/k} = 1) = \alpha/k$ by Theorem 11.12. The event $\{\delta^B_\alpha = 1\}$ is the union of the $k$ events $\{\delta^{(j)}_{\alpha/k} = 1\}$, and the union bound gives probability at most $k\cdot\alpha/k = \alpha$. ∎

The quantity controlled is the probability of making *at least one* false rejection among the $k$ tests, called the **family-wise error rate**. The correction is simple and always valid, but it is conservative, and the lecturer is candid about why people are "not super comfortable" with it. The union bound is an equality only if the rejection events are disjoint, which is never realistic; for strongly correlated tests the true error rate can be far below $\alpha$, so Bonferroni rejects less often than it could. Doing better requires the probabilities of all the intersections, and the $t$ statistics of a regression are correlated through $(\mathbb{X}^\top\mathbb{X})^{-1}$ and the shared $\hat\sigma^2$, so those are not available in simple form. Also, the correction is severe: with $k = 5$ tests at overall level 5%, each must be run at 1%. If only $k < p$ coefficients are under test, divide by $k$, not by $p$; dividing by $p$ is also valid but makes life harder for no reason. The lecture mentions that a weaker target, the *false discovery rate*, is the standard way out in high-dimensional problems.

The figure compares, for $\alpha = 0.05$, the family-wise error rate of $k$ uncorrected tests (computed for independent tests, and bounded by $\min(k\alpha, 1)$ in general) with that of Bonferroni-corrected tests, as $k$ grows from 1 to 20. Notice that the uncorrected error rate passes 50% at $k = 14$, while the corrected one stays below the 5% line.

<!-- visual:f11-4 -->

> **Worked example 11.8: are the chemist's factors jointly irrelevant?**
>
> Test $H_0: \beta_2 = \beta_3 = 0$ at overall level $5\%$ by Bonferroni, so $k = 2$ and each test uses level $2.5\%$. The two-sided threshold is $q_{0.0125}(t_3) \approx 4.177$, compared with $3.182$ for a single test.
>
> The statistics from the regression table are $|T^{(2)}| = 4.81$ and $|T^{(3)}| = 1.96$. Since $4.81 > 4.177$, Bonferroni rejects $H_0$: at least one factor matters, and the evidence points at temperature. Note what we may *not* conclude: the failure to reject for catalyst is not evidence that its effect is zero, only that six batches cannot distinguish $0.75$ grams per step from nothing.

## 11.10 Linear hypotheses and the F test

### Hypotheses of the form $G\beta = \lambda$

Not every question is "is this coefficient zero?". The lecture lists other natural hypotheses: is $\beta_2 + \beta_3 = 0$ (does the effect of one gene cancel that of another)? Is $\beta_5 - 2\beta_6 = 23$ (artificial, the lecturer admits, but possible)? Are several such conditions true at once? All of them have the form

$$
H_0: G\beta = \lambda \qquad\text{versus}\qquad H_1: G\beta \neq \lambda ,
$$

where $G$ is a known $k \times p$ matrix with $\mathrm{rank}(G) = k \le p$ (no redundant conditions) and $\lambda \in \mathbb{R}^k$ is known. Some examples:

- $G = \mathbf{e}_j^\top$ and $\lambda = 0$ is the single-coefficient test of Section 11.8 ($k = 1$).
- $G = (0, 1, 1, 0, \ldots, 0)$, $\lambda = 0$ tests $\beta_2 + \beta_3 = 0$ ($k = 1$).
- $G$ made of the rows $\mathbf{e}_j^\top$, $j \in S$, and $\lambda = 0$ tests the group hypothesis of Section 11.9 directly ($k = |S|$).
- $G = I_p$, $\lambda = 0$ tests $\beta = 0$: in the lecturer's words, whether "your entire model, everything you're doing in life, is just junk" and $\mathbf{Y}$ is pure noise. Statistical software reports such a global test on the last line of its output.
- For the ideal gas law of Section 11.1, $G = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ and $\lambda = (-1, 1)$ test whether the data agree with the physical law ($k = 2$; Exercise 16).

### The distribution under the null hypothesis

The machinery is the one we already have, with $G$ in place of $\mathbf{e}_j^\top$. By Theorem 11.10 and Fact 11.9,

$$
G\hat\beta \sim \mathcal{N}_k\big(G\beta,\ \sigma^2 G(\mathbb{X}^\top\mathbb{X})^{-1}G^\top\big), \qquad\text{so under } H_0:\quad G\hat\beta - \lambda \sim \mathcal{N}_k\big(0,\ \sigma^2 M\big), \quad M = G(\mathbb{X}^\top\mathbb{X})^{-1}G^\top .
$$

The $k \times k$ matrix $M$ is invertible: if $\mathbf{v}^\top M\mathbf{v} = 0$, then $(G^\top\mathbf{v})^\top(\mathbb{X}^\top\mathbb{X})^{-1}(G^\top\mathbf{v}) = 0$, so $G^\top\mathbf{v} = 0$ because $(\mathbb{X}^\top\mathbb{X})^{-1}$ is positive definite, and then $\mathbf{v} = 0$ because the $k$ rows of $G$ are linearly independent. So $M$ is symmetric positive definite and has an inverse square root $M^{-1/2}$ (Chapter 9, Wald's test). Then $M^{-1/2}(G\hat\beta - \lambda)/\sigma \sim \mathcal{N}_k(0, I_k)$, and its squared length is

$$
\frac{1}{\sigma^2}\,(G\hat\beta - \lambda)^\top M^{-1}(G\hat\beta - \lambda) \sim \chi^2_k .
$$

(The course notes print the second factor of this quadratic form as $G\beta - \lambda$; it should read $G\hat\beta - \lambda$, as in the lecture.) When $\sigma^2$ is known, comparing this statistic with $q_\alpha(\chi^2_k)$ gives a test of exact level $\alpha$. When $\sigma^2$ is unknown, we replace it by $\hat\sigma^2$, exactly as Student's statistic did, and the ratio of two independent chi-squares appears.

> **Theorem 11.15 (the F test for a linear hypothesis)**
>
> Let $\displaystyle S_n = \frac{(G\hat\beta - \lambda)^\top\big(G(\mathbb{X}^\top\mathbb{X})^{-1}G^\top\big)^{-1}(G\hat\beta - \lambda)}{k\,\hat\sigma^2}$. In the Gaussian linear model with $n > p$, if $H_0: G\beta = \lambda$ is true then $S_n \sim F_{k,n-p}$. The test $\delta_\alpha = \mathbf{1}\{S_n > q_\alpha(F_{k,n-p})\}$, with $q_\alpha(F_{k,n-p})$ the $(1 - \alpha)$-quantile, has non-asymptotic level exactly $\alpha$.

**Proof.** Write $U = (G\hat\beta - \lambda)^\top M^{-1}(G\hat\beta - \lambda)/\sigma^2 \sim \chi^2_k$ (just shown) and $V = (n - p)\hat\sigma^2/\sigma^2 \sim \chi^2_{n-p}$ (Theorem 11.11). $U$ is a function of $\hat\beta$ and $V$ of $\hat\sigma^2$, so they are independent. Then

$$
\frac{U/k}{V/(n - p)} = \frac{(G\hat\beta - \lambda)^\top M^{-1}(G\hat\beta - \lambda)/(k\sigma^2)}{\hat\sigma^2/\sigma^2} = S_n ,
$$

which by definition (Definition 9.9: a ratio of independent chi-squares, each divided by its degrees of freedom) has the Fisher distribution $F_{k,n-p}$. The level statement follows because $\mathbb{P}(S_n > q_\alpha(F_{k,n-p})) = \alpha$ under $H_0$. ∎

The test is one-sided, with no absolute value: $S_n \ge 0$ always, and only *large* values are evidence against $H_0$, as the lecture stresses. The F test generalises the $t$ test. With $k = 1$ and $G = \mathbf{e}_j^\top$, $M = \gamma_j$ and $S_n = (\hat\beta_j - \lambda)^2/(\hat\sigma^2\gamma_j) = \big(T_n^{(j)}\big)^2$. Since $T^2 \sim F_{1,n-p}$ when $T \sim t_{n-p}$, and $q_\alpha(F_{1,d}) = q_{\alpha/2}(t_d)^2$ (Chapter 9), the two tests reject on exactly the same data.

### Confidence regions

Inverting the F test gives a **confidence region**: the set of values $\mathbf{c} \in \mathbb{R}^k$ for which $H_0: G\beta = \mathbf{c}$ would not be rejected,

$$
\mathcal{C}_\alpha = \Big\{\mathbf{c} \in \mathbb{R}^k :\ (G\hat\beta - \mathbf{c})^\top M^{-1}(G\hat\beta - \mathbf{c}) \le k\,\hat\sigma^2\,q_\alpha(F_{k,n-p})\Big\} .
$$

It contains the true $G\beta$ with probability exactly $1 - \alpha$, by Theorem 11.15. Geometrically it is an **ellipsoid** centred at $G\hat\beta$, with axes along the eigenvectors of $M$. With $G = I_p$ it is a confidence ellipsoid for the whole vector $\beta$: $\{\mathbf{b} : (\hat\beta - \mathbf{b})^\top\mathbb{X}^\top\mathbb{X}(\hat\beta - \mathbf{b}) \le p\,\hat\sigma^2\,q_\alpha(F_{p,n-p})\}$. Bonferroni gives a competing region: the rectangle formed by the individual intervals at level $1 - \alpha/k$. Both have coverage at least $1 - \alpha$; the ellipse has coverage exactly $1 - \alpha$ and takes the correlations between the estimates into account.

> **Worked example 11.9: the joint effect of temperature and catalyst**
>
> For the chemist's data, test $H_0: \beta_2 = \beta_3 = 0$ by the F test at level $5\%$. Here $G = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, $k = 2$, $\lambda = 0$, $G\hat\beta = (1.5, 0.75)$.
>
> *The matrix $M$.* $M = G(\mathbb{X}^\top\mathbb{X})^{-1}G^\top$ is the lower-right block of $\mathrm{diag}(\tfrac16, \tfrac16, \tfrac14)$, namely $\mathrm{diag}(\tfrac16, \tfrac14)$, so $M^{-1} = \mathrm{diag}(6, 4)$.
>
> *Statistic.* The quadratic form is $6(1.5)^2 + 4(0.75)^2 = 13.5 + 2.25 = 15.75$. With $\hat\sigma^2 = 7/12 \approx 0.5833$, $S_n = 15.75/(2 \times 0.5833) = 13.5$.
>
> *Decision.* $q_{0.05}(F_{2,3}) \approx 9.552$. Since $13.5 > 9.552$, reject: the factors matter jointly (the $p$-value is about $0.032$). Bonferroni reached the same conclusion in Worked example 11.8.
>
> *Confidence region.* The 95% region for $(\beta_2, \beta_3)$ is $6(c_2 - 1.5)^2 + 4(c_3 - 0.75)^2 \le 2 \times 0.5833 \times 9.552 \approx 11.144$, an ellipse with semi-axes $\sqrt{11.144/6} \approx 1.363$ along $c_2$ and $\sqrt{11.144/4} \approx 1.669$ along $c_3$. The origin gives $15.75 > 11.144$, so it lies outside, which is the F test's rejection seen geometrically. The Bonferroni rectangle is $[1.5 \pm 4.177 \times 0.312] \times [0.75 \pm 4.177 \times 0.382] = [0.198, 2.802] \times [-0.845, 2.345]$.
>
> *A one-row hypothesis.* Is the effect of one temperature step equal to that of one catalyst step, $\beta_2 = \beta_3$? Take $G = (0, 1, -1)$: $G\hat\beta = 0.75$ and $M = \tfrac16 + \tfrac14 = \tfrac{5}{12}$, so $S_n = 0.75^2/\big((5/12)(7/12)\big) \approx 2.314$, below $q_{0.05}(F_{1,3}) \approx 10.128$. Not rejected. The equivalent $t$ statistic is $0.75/\sqrt{(5/12)(7/12)} \approx 1.521$, and indeed $1.521^2 \approx 2.314$ and $3.182^2 \approx 10.128$.

The figure shows the ellipse and the rectangle of this example. The ellipse's axes are parallel to the coordinate axes because the design is orthogonal; with correlated covariates, as in the interactive of Section 11.7, the ellipse tilts and can be much thinner than the rectangle in some directions. Notice the corners of the rectangle that lie outside the ellipse and the parts of the ellipse that poke out of the rectangle: neither region contains the other.

<!-- visual:f11-5 -->

## 11.11 Beyond the basic model: unequal variances and random designs

Problem Set 8 asks what survives when two of the assumptions of Definition 11.7 are changed. Both questions have clean answers, and both reduce to what we already know.

### Heteroscedastic noise and generalised least squares

Suppose the errors do not share one variance: $\boldsymbol\varepsilon \sim \mathcal{N}_n(0, \Sigma)$ with $\Sigma$ known, invertible and not a multiple of $I_n$. A covariance matrix is symmetric and positive semidefinite, so an invertible one is positive definite. For example, measurements of large quantities are often noisier than measurements of small ones. Ordinary least squares treats all observations equally, which is wasteful: the noisy ones should count less. Problem Set 8 (Problem 1) studies the estimator that minimises

$$
(\mathbf{Y} - \mathbb{X}t)^\top\Sigma^{-1}(\mathbf{Y} - \mathbb{X}t)
$$

over $t \in \mathbb{R}^p$, often called **generalised least squares** (when $\Sigma$ is diagonal, *weighted least squares*: observation $i$ gets weight $1/\Sigma_{ii}$).

*It reduces to least squares when $\Sigma = \sigma^2 I_n$*, since the criterion is then $\|\mathbf{Y} - \mathbb{X}t\|^2/\sigma^2$.

*It is the maximum likelihood estimator.* The density of $\mathcal{N}_n(\mathbb{X}\beta, \Sigma)$ is $(2\pi)^{-n/2}\det(\Sigma)^{-1/2}\exp\big(-\tfrac12(\mathbf{y} - \mathbb{X}\beta)^\top\Sigma^{-1}(\mathbf{y} - \mathbb{X}\beta)\big)$, and $\Sigma$ is known, so maximising the likelihood over $\beta$ is minimising the quadratic form.

*It is unique when $\mathrm{rank}(\mathbb{X}) = p$.* The cleanest way to see everything is to *whiten* the data. Multiply the model by $\Sigma^{-1/2}$, the symmetric inverse square root: $\tilde{\mathbf{Y}} = \Sigma^{-1/2}\mathbf{Y}$, $\tilde{\mathbb{X}} = \Sigma^{-1/2}\mathbb{X}$, $\tilde{\boldsymbol\varepsilon} = \Sigma^{-1/2}\boldsymbol\varepsilon$. Then $\tilde{\mathbf{Y}} = \tilde{\mathbb{X}}\beta + \tilde{\boldsymbol\varepsilon}$ with $\tilde{\boldsymbol\varepsilon} \sim \mathcal{N}_n(0, \Sigma^{-1/2}\Sigma\Sigma^{-1/2}) = \mathcal{N}_n(0, I_n)$: a homoscedastic model. Since $(\mathbf{Y} - \mathbb{X}t)^\top\Sigma^{-1}(\mathbf{Y} - \mathbb{X}t) = \|\tilde{\mathbf{Y}} - \tilde{\mathbb{X}}t\|^2$, the generalised criterion is ordinary least squares for the whitened data. The matrix $\tilde{\mathbb{X}}$ has the same rank as $\mathbb{X}$ (multiplication by an invertible matrix does not change rank), so Theorems 11.5 and 11.10 apply with $\sigma^2 = 1$:

$$
\hat\beta = (\tilde{\mathbb{X}}^\top\tilde{\mathbb{X}})^{-1}\tilde{\mathbb{X}}^\top\tilde{\mathbf{Y}} = (\mathbb{X}^\top\Sigma^{-1}\mathbb{X})^{-1}\mathbb{X}^\top\Sigma^{-1}\mathbf{Y}, \qquad \hat\beta \sim \mathcal{N}_p\big(\beta,\ (\mathbb{X}^\top\Sigma^{-1}\mathbb{X})^{-1}\big) .
$$

(We used $\Sigma^{-1/2}\Sigma^{-1/2} = \Sigma^{-1}$.) So $\hat\beta$ is unbiased, and its quadratic risk is $\mathrm{tr}\big((\mathbb{X}^\top\Sigma^{-1}\mathbb{X})^{-1}\big)$. Exercise 13 works a small weighted example and compares it with ordinary least squares, which remains unbiased under heteroscedasticity but has larger variance. The lecturer remarks in another lecture of the course that heteroscedastic regression is very common, and that every least squares formula has a weighted version.

### Random design

Now let the covariates be random: $(\mathbf{X}_1, Y_1), \ldots, (\mathbf{X}_n, Y_n)$ are i.i.d., $Y_i = \mathbf{X}_i^\top\beta + \varepsilon_i$ with $\mathbb{E}[\varepsilon_i] = 0$ and $\mathrm{cov}(\mathbf{X}_i, \varepsilon_i) = 0$. This is Problem 2 of Problem Set 8. Suppose $\mathbf{X}_1$ has a density $g$ and, given $\mathbf{X}_1 = \mathbf{x}$, the noise $\varepsilon_1$ has a conditional density $f_{\mathbf{x}}$.

*The likelihood.* The pair $(\mathbf{X}_i, Y_i)$ has joint density $g(\mathbf{x})\,f_{\mathbf{x}}(y - \mathbf{x}^\top\beta)$: first draw $\mathbf{x}$, then $Y_i = \mathbf{x}^\top\beta + \varepsilon_i$ is the noise density shifted by $\mathbf{x}^\top\beta$. So

$$
L(\beta) = \prod_{i=1}^n g(\mathbf{X}_i)\,f_{\mathbf{X}_i}\big(Y_i - \mathbf{X}_i^\top\beta\big) = \Big(\prod_{i=1}^n g(\mathbf{X}_i)\Big)\cdot\prod_{i=1}^n f_{\mathbf{X}_i}\big(Y_i - \mathbf{X}_i^\top\beta\big) .
$$

*The MLE does not depend on $g$.* The first factor does not involve $\beta$, so it does not affect where the maximum is. This is why we may ignore the distribution of the covariates, which may be completely unknown: for estimating $\beta$, only the conditional behaviour of $Y$ given $\mathbf{X}$ matters. This is the likelihood version of "conditioning on the design".

*Gaussian noise independent of the design.* If $\varepsilon_1 \sim \mathcal{N}(0, \sigma^2)$ independently of $\mathbf{X}_1$, then $f_{\mathbf{x}}(e) = (2\pi\sigma^2)^{-1/2}e^{-e^2/(2\sigma^2)}$ for every $\mathbf{x}$, and the second factor is the Gaussian likelihood of Section 11.6. So the MLE is the least squares estimator $(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$. (For continuous random covariates the problem set takes for granted that $\mathrm{rank}(\mathbb{X}) = p$ with probability one when $n \ge p$.)

*Conditional distributions.* Given the $\mathbf{X}_i$, the design is fixed and the noise is $\mathcal{N}_n(0, \sigma^2 I_n)$, so every result of Sections 11.7 to 11.10 holds conditionally: $\hat\beta \mid \mathbb{X} \sim \mathcal{N}_p(\beta, \sigma^2(\mathbb{X}^\top\mathbb{X})^{-1})$ and $(n - p)\hat\sigma^2/\sigma^2 \mid \mathbb{X} \sim \chi^2_{n-p}$. Two consequences hold unconditionally. First, $\hat\beta$ is unbiased whenever it is integrable (this can fail for very small $n - p$, where $(\mathbb{X}^\top\mathbb{X})^{-1}$ may have infinite mean): by the tower property, $\mathbb{E}[\hat\beta] = \mathbb{E}\big[\mathbb{E}[\hat\beta \mid \mathbb{X}]\big] = \mathbb{E}[\beta] = \beta$. Second, the conditional law of $(n - p)\hat\sigma^2/\sigma^2$ is the same $\chi^2_{n-p}$ whatever $\mathbb{X}$ is, so it is also the unconditional law, and $t$ statistics keep their exact $t_{n-p}$ distribution unconditionally for the same reason. What does change is the unconditional distribution of $\hat\beta$ itself, which is a *mixture* of Gaussians with random covariance and not Gaussian; this is the lecturer's remark that the chi-square statements "cannot be chi squared when those guys are deterministic and when they are random" without conditioning. The MLE of $\sigma^2$ is again $\frac1n\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$, and $\hat\sigma^2 = \frac{1}{n-p}\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$ is unbiased.

*Large samples without Gaussian noise.* With one covariate and $\mathbf{X}_i = (1, X_i)$, the estimators $\hat b = S_{xy}/S_{xx}$ and $\hat a = \bar Y - \hat b\bar X$ are consistent by the law of large numbers (sample moments converge to the moments in the formulas of Section 11.2), and, if $X_1$ and $\varepsilon_1$ are independent, asymptotically normal by the central limit theorem and Slutsky's lemma. Exercise 15 carries this out and builds an asymptotic test, as the problem set asks. This is the precise sense in which the lecture says Gaussianity "won't matter" for large samples.

## 11.12 Checking the model, and reading it correctly

### Is the noise Gaussian?

Every exact statement since Section 11.7 used Gaussian noise: the $\mathcal{N}_p$ law of $\hat\beta$, the $\chi^2$ law of $\hat\sigma^2$, their independence, the $t$ and $F$ tests. The lecturer emphasises that this assumption is "everywhere", and that without it "the only thing we could write is, beta hat is this number". Statistical software assumes it by default. It should be checked.

The noise is not observed, but the residuals $\hat\varepsilon_i = Y_i - \mathbf{X}_i^\top\hat\beta$ are, and they estimate it. The tools of Chapter 10 apply: a normal Q-Q plot of the residuals for a visual check, and a goodness-of-fit test of the hypothesis that they come from *some* Gaussian distribution. Since the variance is unknown, the right test is the **Kolmogorov–Lilliefors** test, which uses the estimated variance, not Kolmogorov–Smirnov with a guessed one (the lecturer notes that software often prints both, "probably contributing to the widespread use of Kolmogorov-Smirnov when you really shouldn't"). The mean need not be estimated: when the design contains an intercept column the residuals add up to zero by construction.

> **Warning: residuals are not exactly i.i.d.**
>
> By Theorem 11.6, $\hat{\boldsymbol\varepsilon} = (I_n - P)\boldsymbol\varepsilon \sim \mathcal{N}_n\big(0, \sigma^2(I_n - P)\big)$. The residuals are Gaussian if the noise is, but they are correlated and have unequal variances $\sigma^2(1 - P_{ii})$, slightly smaller than $\sigma^2$. When $n$ is much larger than $p$ the diagonal entries $P_{ii}$ (whose sum is $p$) are small and the residuals behave almost like an i.i.d. sample, which is why goodness-of-fit tests on residuals work in practice. With very few residual degrees of freedom, as in our five-plant example, such checks have little power.

### Correlation is not causation

A regression coefficient describes how the *prediction* of $Y$ changes with $x_j$ when the other covariates are held fixed. It says nothing about what would happen if we *intervened* on $x_j$. The course notes put it in one line: linear regression exhibits correlations, not causality. Deciding which variable is $X$ and which is $Y$ is our choice, not a discovery of the data.

The lecturer tells of an exam question built on an old data set on crime rates, in which one of the covariates was police expenditure. The fitted coefficient of police expenditure was positive. About 80% of the students explained that more money makes the police lazy, or similar stories. The real explanation runs the other way: places with more crime spend more on police. The arrow of causality comes from outside the regression, from domain knowledge (genes affect physical traits, not the reverse) or from controlled experiments in which the experimenter sets $x$, as in the fertilizer study. Where no such external reason exists, a positive coefficient licenses a prediction, not an intervention.

### What each assumption buys

It is worth collecting which conclusion rests on which assumption.

| conclusion | needs |
|---|---|
| $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$ is the unique least squares fit; $\mathbb{X}\hat\beta = P\mathbf{Y}$ | $\mathrm{rank}(\mathbb{X}) = p$ only (no probability) |
| $\hat\beta$ unbiased, covariance $\sigma^2(\mathbb{X}^\top\mathbb{X})^{-1}$, $\mathbb{E}[\hat\sigma^2] = \sigma^2$ | $\mathbb{E}[\boldsymbol\varepsilon] = 0$, $\mathrm{Cov}(\boldsymbol\varepsilon) = \sigma^2 I_n$ |
| LSE = MLE; exact Gaussian, $\chi^2$, $t$ and $F$ laws; exact tests and confidence regions | Gaussian homoscedastic noise, deterministic (or conditioned) design |
| asymptotic normality and asymptotic tests | i.i.d. pairs, finite variances, noise independent of the covariates, large $n$ (Exercise 15) |
| causal interpretation of a coefficient | outside knowledge or a designed experiment, never the regression alone |

## 11.13 Exercises

1. **(Concept and computation)** Least squares measures vertical distances. (a) Explain why vertical distances are the right choice when the goal is to predict $Y$ from $X$. (b) For the fertilizer data, compute the least squares line obtained by regressing $x$ on $y$ (minimising horizontal distances), write it in the form $y = c + dx$, and compare it with $y = 1.3 + 0.9x$. (c) Show that the product of the two slopes $\hat b_{y \mid x}\,\hat b_{x \mid y}$ is the squared sample correlation, and deduce when the two lines coincide.
2. **(Computation)** $X$ is uniform on $\{0, 1, 2\}$, and given $X = x$, $Y = m(x) + \eta$ with $m(0) = 1$, $m(1) = 1$, $m(2) = 4$ and $\eta \sim \mathcal{N}(0, 1)$ independent of $X$. (a) Find the theoretical linear regression $a + bX$. (b) Compute $\mathbb{E}[\varepsilon \mid X = x]$ for $\varepsilon = Y - a - bX$ and check that $\mathbb{E}[\varepsilon] = 0$ and $\mathrm{cov}(X, \varepsilon) = 0$. (c) Compute the minimal mean squared error and split it into noise and lack of fit.
3. **(Proof)** For $\mathbf{X}_i = (1, X_i)$, compute $\mathbb{X}^\top\mathbb{X}$, its inverse and $(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$ explicitly, and show that the matrix formula reproduces $\hat b = S_{xy}/S_{xx}$ and $\hat a = \bar Y - \hat b\bar X$. Deduce that $\gamma_2 = 1/S_{xx}$.
4. **(Computation)** For $x = (0, 1, 2, 3)$ and $y = (1, 1, 2, 4)$, with an intercept: compute $\mathbb{X}^\top\mathbb{X}$, its inverse, $\mathbb{X}^\top\mathbf{Y}$, $\hat\beta$, the residuals and $\hat\sigma^2$; verify $\mathbb{X}^\top\hat{\boldsymbol\varepsilon} = 0$; and test $H_0: b = 0$ at level 5%.
5. **(Proof)** With $P = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top$, prove that $I_n - P$ is symmetric and idempotent, that $(I_n - P)\mathbb{X} = 0$, that $P(I_n - P) = 0$, and that $\hat{\mathbf{Y}}^\top\hat{\boldsymbol\varepsilon} = 0$. Use this to prove Pythagoras' identity $\|\mathbf{Y}\|^2 = \|\hat{\mathbf{Y}}\|^2 + \|\hat{\boldsymbol\varepsilon}\|^2$.
6. **(Proof)** (a) Prove that if the design contains the column $\mathbf{1}$, the residuals add up to zero and the fitted values have the same average as the $Y_i$. (b) Show by the example $x = (1, 2)$, $y = (1, 1)$ and the model $Y_i = \beta x_i + \varepsilon_i$ (no intercept) that (a) can fail without an intercept.
7. **(Proof and computation)** Let $\mathbb{X}$ have the three columns $\mathbf{1} = (1, 1, 1)$, $\mathbf{x} = (0, 1, 2)$ and $\mathbf{z} = (1, 3, 5)$. (a) Show $\mathrm{rank}(\mathbb{X}) = 2$ and find a nonzero $\mathbf{v}$ with $\mathbb{X}\mathbf{v} = 0$. (b) Prove that the normal equations have infinitely many solutions but that all of them give the same fitted vector $\mathbb{X}\hat\beta$. (c) Explain why rank $p$ is impossible when $p > n$.
8. **(Computation)** For the fertilizer data: (a) test $H_0: a = 0$ at level 5% and give a 95% confidence interval for the intercept; (b) give a 95% confidence interval for the mean growth $a + 6b$ at a dose of 6 grams, and explain why its width equals that of (a).
9. **(Derivation)** Without assuming Gaussian noise, only $\mathbb{E}[\boldsymbol\varepsilon] = 0$ and $\mathrm{Cov}(\boldsymbol\varepsilon) = \sigma^2 I_n$, prove that $\mathbb{E}\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2 = \sigma^2(n - p)$ and $\mathbb{E}\|\mathbb{X}\hat\beta - \mathbb{X}\beta\|^2 = \sigma^2 p$.
10. **(Derivation)** In the Gaussian linear model let $R = \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$ and $d = n - p$. (a) Compute the bias of $\hat\sigma^2_{\mathrm{MLE}} = R/n$. (b) For estimators $cR$, $c > 0$, compute the mean squared error $\mathbb{E}[(cR - \sigma^2)^2]$ and find the $c$ that minimises it. (c) Compare $R/3$ and $R/5$ for the fertilizer data ($n = 5$, $p = 2$).
11. **(Computation)** For the chemist's data of Worked example 11.3: (a) carry out the global F test of $H_0: \beta = 0$ ($G = I_3$) at level 5%, and explain why its numerator is $\|\hat{\mathbf{Y}}\|^2$; (b) test $H_0: \beta_2 + \beta_3 = 2$ by an F test and by a $t$ test, and check that they agree.
12. **(Computation and concept)** A regression has an intercept and 10 covariates ($p = 11$) fitted on $n = 31$ observations, and the analyst tests all 10 slopes. (a) If the 10 tests were independent and each had level 5%, what is the probability of at least one false rejection when all slopes are 0? (b) What per-test level does Bonferroni prescribe for a family-wise level of 5%, and what is the family-wise error rate of that procedure if the tests are independent? (c) Give the two-sided $t$ thresholds with and without the correction.
13. **(Application)** (Adapted from Problem Set 8, Problem 1.) In the model $Y_i = \beta x_i + \varepsilon_i$ (no intercept), the errors are independent Gaussian with $\mathrm{Var}(\varepsilon_i) = \sigma^2 x_i$. (a) Write the generalised least squares estimator and its variance. (b) For $x = (1, 2, 4)$ and $y = (2, 3, 9)$ compute it and the ordinary least squares estimator. (c) Compute the variance of each, in units of $\sigma^2$, and say which is better.
14. **(Proof)** (Adapted from Problem Set 8, Problem 2.) In the random design model of Section 11.11, suppose that given $\mathbf{X}_i = \mathbf{x}$ the noise is $\mathcal{N}(0, v(\mathbf{x}))$ for a known positive function $v$. (a) Write the likelihood and show that the MLE of $\beta$ does not depend on the density $g$ of the covariates. (b) Identify the MLE as a weighted least squares estimator. (c) In the special case $v \equiv \sigma^2$, show that the MLE is unbiased and give the conditional distribution of $(n - p)\hat\sigma^2/\sigma^2$.
15. **(Proof and application)** (Adapted from Problem Set 8, Problem 2, question 4.) $(X_i, Y_i)$ are i.i.d. with $Y_i = a + bX_i + \varepsilon_i$, $0 < \mathrm{Var}(X_1) < \infty$, $\varepsilon_1$ independent of $X_1$, $\mathbb{E}[\varepsilon_1] = 0$, $\mathrm{Var}(\varepsilon_1) = \sigma^2$, no Gaussian assumption. (a) Prove that $(\hat a, \hat b)$ is consistent. (b) Prove that it is asymptotically normal and compute its asymptotic covariance matrix. (c) Propose a test of asymptotic level at most $\alpha$ for $H_0: b > 0$, and apply it with $n = 100$, $\hat b = -0.25$, $\hat\sigma = 2$ and sample standard deviation of the $X_i$ equal to $1.5$.
16. **(Application)** An experiment records $n = 20$ triples of pressure, volume and temperature of a gas and fits $\log P_i = \beta_1 + \beta_2\log V_i + \beta_3\log T_i + \varepsilon_i$. The output is $\hat\beta_2 = -0.98$, $\hat\beta_3 = 1.03$, $\hat\sigma^2 = 0.0004$, and the lower-right 2 by 2 block of $(\mathbb{X}^\top\mathbb{X})^{-1}$ is $\begin{bmatrix} 0.5 & 0.1 \\ 0.1 & 0.8 \end{bmatrix}$. Test at level 5% whether the data are consistent with the ideal gas law, $H_0: (\beta_2, \beta_3) = (-1, 1)$.
17. **(Concept)** True or false? Give a reason or a counterexample. (a) If the $t$ test does not reject $\beta_j = 0$, then $x_j$ is unrelated to $Y$. (b) Adding a covariate to a regression can never increase the residual sum of squares. (c) If the columns of the design are mutually orthogonal, deleting one covariate does not change the estimates of the other coefficients. (d) A significantly positive coefficient $\hat\beta_j$ shows that increasing $x_j$ will increase $Y$. (e) Under the Gaussian linear model the residuals $\hat\varepsilon_1, \ldots, \hat\varepsilon_n$ are independent.

### Solutions

> **Solution 11.1**
>
> (a) In prediction we are handed $X$ and must produce a value of $Y$; the error we will make is $Y - \hat Y$, measured in the $Y$ direction at fixed $X$. That is the vertical distance. Perpendicular distances mix errors in $X$ (which is given, not predicted) with errors in $Y$, and depend on the units of both axes.
>
> (b) Regressing $x$ on $y$ gives slope $S_{xy}/S_{yy}$. The deviations of $y$ are $(-2, -1, 1, 0, 2)$, so $S_{yy} = 4 + 1 + 1 + 0 + 4 = 10$ and the slope is $9/10 = 0.9$; the intercept is $\bar x - 0.9\bar y = 3 - 3.6 = -0.6$. So $x = -0.6 + 0.9y$, that is $y = (x + 0.6)/0.9 \approx 0.667 + 1.111x$. Both lines pass through $(\bar x, \bar y) = (3, 4)$, but the second is steeper ($1.111 > 0.9$).
>
> (c) $\hat b_{y \mid x}\,\hat b_{x \mid y} = \dfrac{S_{xy}}{S_{xx}}\cdot\dfrac{S_{xy}}{S_{yy}} = \dfrac{S_{xy}^2}{S_{xx}S_{yy}} = r^2$. Here $0.9 \times 0.9 = 0.81 = 81/100$. The two lines in the $(x, y)$ plane have slopes $\hat b_{y \mid x}$ and $1/\hat b_{x \mid y}$, and they coincide (both pass through the point of averages) exactly when $\hat b_{y \mid x} = 1/\hat b_{x \mid y}$, that is $r^2 = 1$: all points on one line. Otherwise $|1/\hat b_{x \mid y}| > |\hat b_{y \mid x}|$; each regression "shrinks" toward a flat prediction.

> **Solution 11.2**
>
> (a) $\mathbb{E}[X] = (0 + 1 + 2)/3 = 1$ and $\mathbb{E}[X^2] = 5/3$, so $\mathrm{Var}(X) = 2/3$. $\mathbb{E}[Y] = \mathbb{E}[m(X)] = (1 + 1 + 4)/3 = 2$, and $\mathbb{E}[XY] = \mathbb{E}[Xm(X)] + \mathbb{E}[X]\mathbb{E}[\eta] = (0 + 1 + 8)/3 = 3$. So $\mathrm{cov}(X, Y) = 3 - 1\cdot 2 = 1$, $b = 1/(2/3) = 1.5$ and $a = 2 - 1.5 = 0.5$.
>
> (b) $\mathbb{E}[\varepsilon \mid X = x] = m(x) - 0.5 - 1.5x$, which is $0.5$, $-1$, $0.5$ at $x = 0, 1, 2$. Then $\mathbb{E}[\varepsilon] = (0.5 - 1 + 0.5)/3 = 0$ and $\mathbb{E}[X\varepsilon] = (0 - 1 + 1)/3 = 0$, so $\mathrm{cov}(X, \varepsilon) = 0$. But $\mathbb{E}[\varepsilon \mid X] \neq 0$: the line is too low at the ends and too high in the middle.
>
> (c) $\mathrm{Var}(m(X)) = (1 + 1 + 16)/3 - 2^2 = 2$, so $\mathrm{Var}(Y) = 2 + 1 = 3$ and $\min\mathcal{E} = 3 - 1^2/(2/3) = 1.5$. The noise contributes $\mathbb{E}[\eta^2] = 1$; the lack of fit contributes $\mathbb{E}[(m(X) - a - bX)^2] = (0.25 + 1 + 0.25)/3 = 0.5$. Their sum is $1.5$, as it must be since $\eta$ is independent of $X$ and centred.

> **Solution 11.3**
>
> With rows $(1, X_i)$: $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix} n & \sum X_i \\ \sum X_i & \sum X_i^2 \end{bmatrix}$ and $\mathbb{X}^\top\mathbf{Y} = \big(\sum Y_i,\ \sum X_iY_i\big)$. The determinant is $D = n\sum X_i^2 - (\sum X_i)^2 = n\big(\sum X_i^2 - n\bar X^2\big) = nS_{xx}$, using $\sum(X_i - \bar X)^2 = \sum X_i^2 - n\bar X^2$. It is positive unless all $X_i$ are equal. The inverse is $\dfrac{1}{nS_{xx}}\begin{bmatrix} \sum X_i^2 & -\sum X_i \\ -\sum X_i & n \end{bmatrix}$.
>
> Second coordinate of $\hat\beta$: $\hat b = \dfrac{-\sum X_i\sum Y_i + n\sum X_iY_i}{nS_{xx}} = \dfrac{\sum X_iY_i - n\bar X\bar Y}{S_{xx}} = \dfrac{S_{xy}}{S_{xx}}$, since $S_{xy} = \sum X_iY_i - n\bar X\bar Y$ (expand $(X_i - \bar X)(Y_i - \bar Y)$ and sum).
>
> First coordinate: $\hat a = \dfrac{\sum X_i^2\sum Y_i - \sum X_i\sum X_iY_i}{nS_{xx}}$. Write $\sum X_i^2 = S_{xx} + n\bar X^2$ and $\sum X_iY_i = S_{xy} + n\bar X\bar Y$: the numerator is $(S_{xx} + n\bar X^2)n\bar Y - n\bar X(S_{xy} + n\bar X\bar Y) = nS_{xx}\bar Y - n\bar XS_{xy}$. Dividing, $\hat a = \bar Y - \bar X S_{xy}/S_{xx} = \bar Y - \hat b\bar X$.
>
> Finally $\gamma_2$ is the $(2, 2)$ entry of the inverse, $n/(nS_{xx}) = 1/S_{xx}$. For the fertilizer data $1/10$, as found in Worked example 11.6.

> **Solution 11.4**
>
> $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix} 4 & 6 \\ 6 & 14 \end{bmatrix}$ ($n = 4$, $\sum x_i = 6$, $\sum x_i^2 = 14$), determinant $56 - 36 = 20$, inverse $\tfrac{1}{20}\begin{bmatrix} 14 & -6 \\ -6 & 4 \end{bmatrix} = \begin{bmatrix} 0.7 & -0.3 \\ -0.3 & 0.2 \end{bmatrix}$. $\mathbb{X}^\top\mathbf{Y} = (1 + 1 + 2 + 4,\ 0 + 1 + 4 + 12) = (8, 17)$.
>
> $\hat\beta = (0.7 \cdot 8 - 0.3 \cdot 17,\ -0.3 \cdot 8 + 0.2 \cdot 17) = (5.6 - 5.1,\ -2.4 + 3.4) = (0.5,\ 1)$. Fitted values $0.5 + x = (0.5, 1.5, 2.5, 3.5)$, residuals $(0.5, -0.5, -0.5, 0.5)$.
>
> Check: $\mathbf{1}^\top\hat{\boldsymbol\varepsilon} = 0$ and $\mathbf{x}^\top\hat{\boldsymbol\varepsilon} = 0 - 0.5 - 1 + 1.5 = 0$.
>
> RSS $= 4 \times 0.25 = 1$, $n - p = 2$, $\hat\sigma^2 = 0.5$. Test of $b = 0$: standard error $\sqrt{0.5 \times 0.2} = \sqrt{0.1} \approx 0.316$, $T = 1/0.316 \approx 3.162$. The threshold is $q_{0.025}(t_2) \approx 4.303$, so we do *not* reject ($p$-value about $0.087$). The points rise clearly, but with two residual degrees of freedom the $t_2$ distribution has very heavy tails.

> **Solution 11.5**
>
> By Theorem 11.6, $P^\top = P$ and $P^2 = P$. Then $(I_n - P)^\top = I_n - P^\top = I_n - P$, and $(I_n - P)^2 = I_n - 2P + P^2 = I_n - P$. Next $(I_n - P)\mathbb{X} = \mathbb{X} - P\mathbb{X} = \mathbb{X} - \mathbb{X} = 0$, and $P(I_n - P) = P - P^2 = 0$.
>
> $\hat{\mathbf{Y}}^\top\hat{\boldsymbol\varepsilon} = (P\mathbf{Y})^\top(I_n - P)\mathbf{Y} = \mathbf{Y}^\top P(I_n - P)\mathbf{Y} = 0$.
>
> Pythagoras: $\mathbf{Y} = \hat{\mathbf{Y}} + \hat{\boldsymbol\varepsilon}$, so $\|\mathbf{Y}\|^2 = \|\hat{\mathbf{Y}}\|^2 + 2\hat{\mathbf{Y}}^\top\hat{\boldsymbol\varepsilon} + \|\hat{\boldsymbol\varepsilon}\|^2 = \|\hat{\mathbf{Y}}\|^2 + \|\hat{\boldsymbol\varepsilon}\|^2$.

> **Solution 11.6**
>
> (a) The normal equations say $\mathbb{X}^\top\hat{\boldsymbol\varepsilon} = 0$, so the residual is orthogonal to every column, including $\mathbf{1}$: $\sum_i\hat\varepsilon_i = \mathbf{1}^\top\hat{\boldsymbol\varepsilon} = 0$. Since $Y_i = \hat Y_i + \hat\varepsilon_i$, averaging gives $\bar Y = \frac1n\sum\hat Y_i + 0$.
>
> (b) Without intercept the single normal equation is $\sum x_i(y_i - \beta x_i) = 0$, so $\hat\beta = \sum x_iy_i/\sum x_i^2 = (1 + 2)/(1 + 4) = 0.6$. Residuals: $1 - 0.6 = 0.4$ and $1 - 1.2 = -0.2$. They are orthogonal to $\mathbf{x}$ ($0.4 - 0.4 = 0$) but add up to $0.2 \neq 0$, and the fitted values average $0.9 \neq 1$.

> **Solution 11.7**
>
> (a) $\mathbf{z} = \mathbf{1} + 2\mathbf{x}$, so the columns are dependent; $\mathbf{1}$ and $\mathbf{x}$ are not proportional, so the rank is exactly 2. With $\mathbf{v} = (1, 2, -1)$, $\mathbb{X}\mathbf{v} = \mathbf{1} + 2\mathbf{x} - \mathbf{z} = 0$.
>
> (b) The normal equations always have a solution: $\mathbb{X}^\top\mathbf{Y}$ lies in the column space of $\mathbb{X}^\top$, which equals the column space of $\mathbb{X}^\top\mathbb{X}$: the latter is contained in the former, and both have dimension $\mathrm{rank}(\mathbb{X})$ because $\mathbb{X}^\top\mathbb{X}$ and $\mathbb{X}$ have the same null space (Section 11.4). If $\hat\beta$ is one solution, $\hat\beta + \lambda\mathbf{v}$ is another for every real $\lambda$, because $\mathbb{X}^\top\mathbb{X}\mathbf{v} = 0$. Any two solutions $\hat\beta$, $\hat\beta'$ satisfy $\mathbb{X}^\top\mathbb{X}(\hat\beta - \hat\beta') = 0$, hence $\|\mathbb{X}(\hat\beta - \hat\beta')\|^2 = 0$ and $\mathbb{X}\hat\beta = \mathbb{X}\hat\beta'$: the fitted vector is the unique projection of $\mathbf{Y}$ onto the column space.
>
> (c) The rank of a matrix is at most its number of rows. With $n$ rows and $p > n$ columns, $\mathrm{rank}(\mathbb{X}) \le n < p$.

> **Solution 11.8**
>
> (a) $\hat a = 1.3$, $\gamma_1 = 1.1$, $\hat\sigma^2 = 19/30$, so the standard error is $\sqrt{(19/30)(1.1)} \approx 0.835$ and $T = 1.3/0.835 \approx 1.558 < 3.182$: not rejected ($p$-value about $0.22$). The interval is $1.3 \pm 3.182 \times 0.835 = 1.3 \pm 2.656$, that is $(-1.356,\ 3.956)$; it contains 0.
>
> (b) The mean growth at 6 grams is $\mathbf{x}_0^\top\beta$ with $\mathbf{x}_0 = (1, 6)$, estimated by $1.3 + 6 \times 0.9 = 6.7$. By Fact 11.9, $\mathbf{x}_0^\top\hat\beta \sim \mathcal{N}(\mathbf{x}_0^\top\beta,\ \sigma^2\mathbf{x}_0^\top(\mathbb{X}^\top\mathbb{X})^{-1}\mathbf{x}_0)$ and $\mathbf{x}_0^\top(\mathbb{X}^\top\mathbb{X})^{-1}\mathbf{x}_0 = 1.1 - 2 \times 0.3 \times 6 + 0.1 \times 36 = 1.1$. The same argument as Theorem 11.12 gives a $t_3$ pivot, so the interval is $6.7 \pm 2.656$, that is $(4.044,\ 9.356)$. The variance factor of a fitted value at $x_0$ in simple regression is $\frac1n + \frac{(x_0 - \bar x)^2}{S_{xx}}$, which depends only on the distance from $\bar x = 3$. Both $x_0 = 0$ (the intercept) and $x_0 = 6$ are 3 grams from $\bar x$, giving $\frac15 + \frac{9}{10} = 1.1$ in both cases.

> **Solution 11.9**
>
> The residual is $(I_n - P)\boldsymbol\varepsilon$ (Section 11.7), and $\|(I_n - P)\boldsymbol\varepsilon\|^2 = \boldsymbol\varepsilon^\top(I_n - P)^\top(I_n - P)\boldsymbol\varepsilon = \boldsymbol\varepsilon^\top(I_n - P)\boldsymbol\varepsilon$ by Exercise 5. For any deterministic $A$, $\boldsymbol\varepsilon^\top A\boldsymbol\varepsilon = \sum_{i,k}A_{ik}\varepsilon_i\varepsilon_k$, so $\mathbb{E}[\boldsymbol\varepsilon^\top A\boldsymbol\varepsilon] = \sum_{i,k}A_{ik}\mathbb{E}[\varepsilon_i\varepsilon_k] = \sum_{i,k}A_{ik}\sigma^2\mathbf{1}\{i = k\} = \sigma^2\mathrm{tr}(A)$. Only the first two moments were used. With $A = I_n - P$ the trace is $n - p$ (Theorem 11.6).
>
> For the second identity, $\mathbb{X}\hat\beta - \mathbb{X}\beta = P\mathbf{Y} - \mathbb{X}\beta = P(\mathbb{X}\beta + \boldsymbol\varepsilon) - \mathbb{X}\beta = P\boldsymbol\varepsilon$, and $\mathbb{E}\|P\boldsymbol\varepsilon\|^2 = \mathbb{E}[\boldsymbol\varepsilon^\top P\boldsymbol\varepsilon] = \sigma^2\mathrm{tr}(P) = \sigma^2 p$. The two add up to $\sigma^2 n = \mathbb{E}\|\boldsymbol\varepsilon\|^2$, as Pythagoras applied to $\boldsymbol\varepsilon = P\boldsymbol\varepsilon + (I_n - P)\boldsymbol\varepsilon$ requires.

> **Solution 11.10**
>
> (a) By Theorem 11.11, $R/\sigma^2 \sim \chi^2_d$, with mean $d$ and variance $2d$. So $\mathbb{E}[R/n] = \frac{d}{n}\sigma^2$ and the bias is $\frac{d - n}{n}\sigma^2 = -\frac{p}{n}\sigma^2$.
>
> (b) $\mathbb{E}[cR] = cd\sigma^2$ and $\mathrm{Var}(cR) = 2c^2d\sigma^4$. Mean squared error = variance + bias squared $= \sigma^4\big(2c^2d + (cd - 1)^2\big)$. Its derivative in $c$ is $\sigma^4\big(4cd + 2d(cd - 1)\big) = 2d\sigma^4\big(c(d + 2) - 1\big)$, zero at $c = 1/(d + 2)$, and the function is a convex parabola in $c$, so this is the minimum.
>
> (c) Here $d = 3$. The unbiased $R/3$ has mean squared error $\sigma^4(2 \cdot 3/9 + 0) = \tfrac23\sigma^4 \approx 0.667\sigma^4$. The MLE $R/5$ has $\sigma^4(2 \cdot 3/25 + (3/5 - 1)^2) = \sigma^4(0.24 + 0.16) = 0.4\sigma^4$. Since $d + 2 = 5 = n$ here, the MLE happens to be the best multiple of $R$: unbiasedness is not the same as small error. On the data, $R = 1.9$ gives $0.633$ and $0.38$.

> **Solution 11.11**
>
> (a) With $G = I_3$, $M = (\mathbb{X}^\top\mathbb{X})^{-1}$ and $M^{-1} = \mathbb{X}^\top\mathbb{X}$, so the numerator is $\hat\beta^\top\mathbb{X}^\top\mathbb{X}\hat\beta = \|\mathbb{X}\hat\beta\|^2 = \|\hat{\mathbf{Y}}\|^2$. Directly: $6(6.5)^2 + 6(1.5)^2 + 4(0.75)^2 = 253.5 + 13.5 + 2.25 = 269.25$, matching $\|\hat{\mathbf{Y}}\|^2$ from Worked example 11.4. Then $S_n = 269.25/(3 \times 7/12) = 269.25/1.75 \approx 153.86$, far above $q_{0.05}(F_{3,3}) \approx 9.277$. Reject: the yields are certainly not pure noise around zero. (This hypothesis includes the intercept, so it mostly confirms that yields are not centred at 0; a test of the slopes alone is Worked example 11.9.)
>
> (b) $G = (0, 1, 1)$, $\lambda = 2$: $G\hat\beta - \lambda = 2.25 - 2 = 0.25$ and $M = \tfrac16 + \tfrac14 = \tfrac{5}{12}$. $S_n = 0.25^2/\big((5/12)(7/12)\big) = 0.0625/0.24306 \approx 0.257 < 10.128$. The $t$ statistic is $0.25/\sqrt{0.24306} \approx 0.507$, with $0.507^2 \approx 0.257$, and $|0.507| < 3.182$. Neither rejects, as they must agree.

> **Solution 11.12**
>
> (a) Each test falsely rejects with probability $0.05$, independently, so the probability of no false rejection is $0.95^{10}$, and of at least one is $1 - 0.95^{10} \approx 0.401$.
>
> (b) Bonferroni runs each test at $0.05/10 = 0.005$. For independent tests the family-wise error rate is $1 - 0.995^{10} \approx 0.0489$, just below the guaranteed bound $0.05$: with independent tests and small levels the union bound is nearly tight.
>
> (c) Degrees of freedom $n - p = 20$. Uncorrected: $q_{0.025}(t_{20}) \approx 2.086$. Corrected: $q_{0.0025}(t_{20}) \approx 3.153$. A slope must have $|T| > 3.153$ to be declared significant within the family.

> **Solution 11.13**
>
> (a) Here $\Sigma = \sigma^2\mathrm{diag}(x_1, \ldots, x_n)$ and $\mathbb{X} = \mathbf{x}$ (one column). The criterion is $\sum_i (Y_i - \beta x_i)^2/(\sigma^2x_i)$; setting its derivative to zero, $\sum_i x_i(Y_i - \beta x_i)/x_i = 0$, that is $\sum_i Y_i = \beta\sum_i x_i$. So $\hat\beta_{\mathrm{GLS}} = \sum Y_i/\sum x_i$. Its variance is $(\mathbb{X}^\top\Sigma^{-1}\mathbb{X})^{-1} = \big(\sum_i x_i^2/(\sigma^2x_i)\big)^{-1} = \sigma^2/\sum x_i$; directly, $\mathrm{Var}(\sum Y_i)/(\sum x_i)^2 = \sigma^2\sum x_i/(\sum x_i)^2$.
>
> (b) $\hat\beta_{\mathrm{GLS}} = (2 + 3 + 9)/(1 + 2 + 4) = 14/7 = 2$. Ordinary least squares: $\hat\beta_{\mathrm{OLS}} = \sum x_iy_i/\sum x_i^2 = (2 + 6 + 36)/(1 + 4 + 16) = 44/21 \approx 2.095$.
>
> (c) $\mathrm{Var}(\hat\beta_{\mathrm{GLS}}) = \sigma^2/7 \approx 0.1429\sigma^2$. $\hat\beta_{\mathrm{OLS}} = \sum x_iY_i/21$ has variance $\sum x_i^2\,\sigma^2x_i/21^2 = \sigma^2(1 + 8 + 64)/441 = 73\sigma^2/441 \approx 0.1655\sigma^2$. Both are unbiased (their expectations are $\beta\sum x_i/\sum x_i$ and $\beta\sum x_i^2/\sum x_i^2$), and the generalised estimator has the smaller variance: it gives less weight to the noisy large-$x$ observation.

> **Solution 11.14**
>
> (a) The joint density of $(\mathbf{X}_i, Y_i)$ is $g(\mathbf{x})\,\varphi_{v(\mathbf{x})}(y - \mathbf{x}^\top\beta)$, where $\varphi_v$ is the $\mathcal{N}(0, v)$ density. So $\log L(\beta) = \sum_i \log g(\mathbf{X}_i) - \frac12\sum_i\log(2\pi v(\mathbf{X}_i)) - \sum_i\frac{(Y_i - \mathbf{X}_i^\top\beta)^2}{2v(\mathbf{X}_i)}$. The first two sums do not involve $\beta$, so the maximiser does not depend on $g$.
>
> (b) The MLE minimises $\sum_i w_i(Y_i - \mathbf{X}_i^\top\beta)^2$ with weights $w_i = 1/v(\mathbf{X}_i)$: weighted least squares, $\hat\beta = (\mathbb{X}^\top W\mathbb{X})^{-1}\mathbb{X}^\top W\mathbf{Y}$ with $W = \mathrm{diag}(w_i)$ (when the inverse exists). It is the generalised least squares estimator of Section 11.11 with $\Sigma = W^{-1}$, conditionally on the design.
>
> (c) With $v \equiv \sigma^2$ the weights are equal and the MLE is $(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$. Conditionally on the $\mathbf{X}_i$ the noise is $\mathcal{N}_n(0, \sigma^2I_n)$ and independent of the design, so Theorem 11.10 gives $\mathbb{E}[\hat\beta \mid \mathbb{X}] = \beta$ and the tower property gives $\mathbb{E}[\hat\beta] = \beta$ (assuming $\hat\beta$ is integrable). Theorem 11.11 gives $(n - p)\hat\sigma^2/\sigma^2 \mid \mathbb{X} \sim \chi^2_{n-p}$, a law that does not depend on $\mathbb{X}$.

> **Solution 11.15**
>
> (a) Write $\mathbf{Z}_i = (1, X_i)$ and $\mathbb{Z}$ for the $n \times 2$ matrix of these rows. Then $(\hat a, \hat b) - (a, b) = (\mathbb{Z}^\top\mathbb{Z}/n)^{-1}(\mathbb{Z}^\top\boldsymbol\varepsilon/n)$. By the law of large numbers, $\mathbb{Z}^\top\mathbb{Z}/n = \frac1n\sum\mathbf{Z}_i\mathbf{Z}_i^\top \to M = \begin{bmatrix} 1 & \mu \\ \mu & m_2 \end{bmatrix}$ almost surely, where $\mu = \mathbb{E}[X_1]$ and $m_2 = \mathbb{E}[X_1^2]$; $\det M = m_2 - \mu^2 = \mathrm{Var}(X_1) > 0$. Also $\mathbb{Z}^\top\boldsymbol\varepsilon/n = \frac1n\sum\mathbf{Z}_i\varepsilon_i \to \mathbb{E}[\mathbf{Z}_1\varepsilon_1] = (\mathbb{E}\varepsilon_1,\ \mathbb{E}[X_1]\mathbb{E}[\varepsilon_1]) = 0$, using independence. Matrix inversion is continuous at the invertible $M$, so by the continuous mapping theorem $(\hat a, \hat b) \to (a, b)$: consistency.
>
> (b) The vectors $\mathbf{Z}_i\varepsilon_i$ are i.i.d., centred, with covariance $\mathbb{E}[\varepsilon_1^2\mathbf{Z}_1\mathbf{Z}_1^\top] = \mathbb{E}[\varepsilon_1^2]\,\mathbb{E}[\mathbf{Z}_1\mathbf{Z}_1^\top] = \sigma^2M$ (independence again). The multivariate CLT gives $\frac{1}{\sqrt n}\sum\mathbf{Z}_i\varepsilon_i \to \mathcal{N}_2(0, \sigma^2M)$, and Slutsky's lemma with $(\mathbb{Z}^\top\mathbb{Z}/n)^{-1} \to M^{-1}$ gives $\sqrt n\big((\hat a, \hat b) - (a, b)\big) \to \mathcal{N}_2(0,\ M^{-1}\sigma^2MM^{-1}) = \mathcal{N}_2(0,\ \sigma^2M^{-1})$, with $M^{-1} = \dfrac{1}{\mathrm{Var}(X_1)}\begin{bmatrix} m_2 & -\mu \\ -\mu & 1 \end{bmatrix}$. In particular $\sqrt n(\hat b - b) \to \mathcal{N}(0, \sigma^2/\mathrm{Var}(X_1))$.
>
> (c) Estimate $\sigma^2$ by $\hat\sigma^2 = \frac1n\sum\hat\varepsilon_i^2$ and $\mathrm{Var}(X_1)$ by the sample variance $s_X^2$; both are consistent, so by Slutsky $T_n = \sqrt n(\hat b - b)s_X/\hat\sigma \to \mathcal{N}(0, 1)$. For $H_0: b > 0$ against $H_1: b \le 0$, reject when $\sqrt n\,\hat b\,s_X/\hat\sigma < -q_\alpha$, with $q_\alpha$ the $(1 - \alpha)$-quantile of $\mathcal{N}(0, 1)$. For any $b > 0$, the statistic equals the asymptotically standard Gaussian $T_n$ plus $\sqrt n\,b\,s_X/\hat\sigma > 0$, so the rejection probability is asymptotically at most $\mathbb{P}(Z < -q_\alpha) = \alpha$ (it even tends to 0). With the data: $10 \times (-0.25) \times 1.5/2 = -1.875 < -1.645$, so $H_0$ is rejected at level 5% (asymptotic $p$-value $\Phi(-1.875) \approx 0.030$).

> **Solution 11.16**
>
> $G = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, $\lambda = (-1, 1)$, so $G\hat\beta - \lambda = (0.02, 0.03)$, and $M = G(\mathbb{X}^\top\mathbb{X})^{-1}G^\top$ is the given block. Its determinant is $0.4 - 0.01 = 0.39$, so $M^{-1} = \tfrac{1}{0.39}\begin{bmatrix} 0.8 & -0.1 \\ -0.1 & 0.5 \end{bmatrix}$.
>
> Quadratic form: $\big(0.8(0.02)^2 - 2(0.1)(0.02)(0.03) + 0.5(0.03)^2\big)/0.39 = (0.00032 - 0.00012 + 0.00045)/0.39 = 0.00065/0.39 \approx 0.0016667$.
>
> $S_n = 0.0016667/(2 \times 0.0004) \approx 2.083$, with $k = 2$ and $n - p = 17$. The threshold $q_{0.05}(F_{2,17}) \approx 3.592$ is not exceeded, so the data are consistent with the ideal gas law at level 5%. (Not rejecting is not proof; it says the deviations $0.02$ and $0.03$ are within what noise of this size produces.)

> **Solution 11.17**
>
> (a) False. Not rejecting means the data are compatible with $\beta_j = 0$, not that $\beta_j = 0$; the test may lack power (the catalyst in Section 11.8). Also, $\beta_j$ measures the effect of $x_j$ with the other covariates held fixed: $x_j$ can be strongly related to $Y$ and still be redundant given a correlated covariate already in the model.
>
> (b) True. The larger model minimises the same sum of squares over a larger set of candidates (the smaller model is the case where the new coefficient is 0), so its minimum cannot be larger. This is why the RSS alone cannot choose a model; Chapter 12 returns to this.
>
> (c) True. With orthogonal columns $\mathbb{X}^\top\mathbb{X}$ is diagonal and $\hat\beta_j = \mathbf{x}_j^\top\mathbf{Y}/\|\mathbf{x}_j\|^2$, which involves no other column. (The residuals, $\hat\sigma^2$ and the standard errors do change.)
>
> (d) False. It shows that $Y$ is predicted to be higher when $x_j$ is higher, other covariates fixed. Causation requires outside knowledge or a randomised experiment; recall police expenditure and crime (Section 11.12).
>
> (e) False. $\hat{\boldsymbol\varepsilon} \sim \mathcal{N}_n(0, \sigma^2(I_n - P))$, and $I_n - P$ is not diagonal in general; for instance with an intercept the residuals add up to 0, so they cannot be independent. In Worked example 11.4, $(I_3 - P)_{12} = -\tfrac13 \neq 0$.

## 11.14 Summary

Regression predicts a response $Y$ from explanatory variables. With full knowledge of the distribution, the best linear predictor in mean square, the theoretical linear regression, has slope $\mathrm{cov}(X, Y)/\mathrm{Var}(X)$ and passes through the means; its noise is centred and uncorrelated with $X$ but need not be free of pattern. From data, replacing the expectation by an average gives least squares. Stacking the observations as $\mathbf{Y} = \mathbb{X}\beta + \boldsymbol\varepsilon$, the normal equations $\mathbb{X}^\top\mathbb{X}\hat\beta = \mathbb{X}^\top\mathbf{Y}$ have the unique solution $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$ when the design has rank $p$. Geometrically, $\mathbb{X}\hat\beta$ is the orthogonal projection of $\mathbf{Y}$ onto the column space of the design, and the residual is perpendicular to it.

Adding the Gaussian homoscedastic model with deterministic design makes least squares the maximum likelihood estimator and gives exact distributions for every sample size: $\hat\beta$ is Gaussian around $\beta$ with covariance $\sigma^2(\mathbb{X}^\top\mathbb{X})^{-1}$, and the residual sum of squares is $\sigma^2\chi^2_{n-p}$, independent of $\hat\beta$, by Cochran's theorem applied to the two orthogonal subspaces. From these come Student $t$ tests and intervals for single coefficients, the Bonferroni correction for several at once, and the F test and confidence ellipsoids for linear hypotheses $G\beta = \lambda$. The design matters as much as the noise: correlated covariates inflate variances. The assumptions can be relaxed (known unequal variances lead to generalised least squares; random designs are handled by conditioning) and must be checked on the residuals. Through all of it, a coefficient describes correlation, not causation.

- Theoretical regression: $b = \mathrm{cov}(X, Y)/\mathrm{Var}(X)$, $a = \mathbb{E}[Y] - b\,\mathbb{E}[X]$; $\mathbb{E}[\varepsilon] = 0$, $\mathrm{cov}(X, \varepsilon) = 0$.
- Least squares: $\hat b = S_{xy}/S_{xx}$, $\hat a = \bar Y - \hat b\bar X$; in general $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$ if $\mathrm{rank}(\mathbb{X}) = p$.
- Projection: $\mathbb{X}\hat\beta = P\mathbf{Y}$, $P = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top$ symmetric, idempotent, trace $p$; residual $(I_n - P)\mathbf{Y} = (I_n - P)\boldsymbol\varepsilon$.
- Gaussian model: LSE = MLE; $\hat\beta \sim \mathcal{N}_p(\beta, \sigma^2(\mathbb{X}^\top\mathbb{X})^{-1})$; risk $\sigma^2\mathrm{tr}((\mathbb{X}^\top\mathbb{X})^{-1})$.
- Variance: $\hat\sigma^2 = \|\mathbf{Y} - \mathbb{X}\hat\beta\|^2/(n - p)$ unbiased; $(n - p)\hat\sigma^2/\sigma^2 \sim \chi^2_{n-p}$, independent of $\hat\beta$.
- One coefficient: $(\hat\beta_j - \beta_j)/\sqrt{\hat\sigma^2\gamma_j} \sim t_{n-p}$, $\gamma_j = [(\mathbb{X}^\top\mathbb{X})^{-1}]_{jj}$.
- Several coefficients: Bonferroni uses level $\alpha/k$ per test; family-wise level at most $\alpha$, conservative.
- Linear hypotheses: $S_n = (G\hat\beta - \lambda)^\top(G(\mathbb{X}^\top\mathbb{X})^{-1}G^\top)^{-1}(G\hat\beta - \lambda)/(k\hat\sigma^2) \sim F_{k,n-p}$; with $k = 1$, $S_n = T^2$.
- Extensions: $\hat\beta_{\mathrm{GLS}} = (\mathbb{X}^\top\Sigma^{-1}\mathbb{X})^{-1}\mathbb{X}^\top\Sigma^{-1}\mathbf{Y}$; random design: condition on $\mathbb{X}$, MLE free of the design density.
- Check Gaussianity of residuals (Q-Q plot, Kolmogorov–Lilliefors); never read a coefficient causally without outside reasons.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet, [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture notes, "Chapter 7: Regression" (slides 1 to 23): heuristics and examples (demand and price, ideal gas law), the theoretical linear regression and its characterisation, the least squares estimator for one and several variables, the matrix form and the projection interpretation, the Gaussian deterministic-design model, LSE = MLE, the distribution of $\hat\beta$, quadratic risk, prediction error, unbiased variance estimator, the theorem on $\hat\sigma^2$, significance tests, Bonferroni's test, the F test for $G\beta = \lambda$, the Fisher distribution, and the concluding remarks. Primary for Sections 11.1 to 11.10 and 11.12.
- Lecture video transcript, regression as prediction and the linear model: the motivation, vocabulary, the vertical-distance discussion, the derivation of the theoretical $a$ and $b$, the noise of the best line, the plug-in estimators, least absolute deviation, the body-density example and the multivariate notation. Primary for Sections 11.1 to 11.4.
- Lecture video transcript, least squares in matrix form and the Gaussian linear model: the gradient computation, normal (score) equations and non-uniqueness without full rank, the imaging example, the projection picture with $n = 3$, $p = 2$, projection matrices and Pythagoras, the assumptions and their discussion, LSE = MLE and the Laplace remark, the distribution of $\hat\beta$, the trace computations and the diagonalisation proof of the chi-square law. Primary for Sections 11.4 to 11.7.
- Lecture video transcript, inference on regression coefficients: Cochran's theorem and independence, the $t$ test with the banker and pumpkin examples, regression tables, multiple testing and Bonferroni via the union bound, family-wise error and false discovery rate, linear hypotheses and the F test, $T^2 = F_{1,q}$, why the design is treated as deterministic, the effect of the design on $\gamma_j$, correlation versus causation (police expenditure and crime) and checking normality with Kolmogorov–Lilliefors. Primary for Sections 11.7 to 11.10 and 11.12.
- Problem Set 8, Problem 1 (heteroscedastic regression) and Problem 2 (linear regression with random design). Section 11.11 and Exercises 13, 14 and 15 are adapted from them; the solutions are the author's.
- Cross-references within this book: Chapter 5 (maximum likelihood), Chapter 6 (multivariate Gaussian notation), Chapter 9 (chi-square, Student and Fisher distributions, Lemma 9.4, Theorem 9.5, Wald's matrix square root), Chapter 10 (goodness-of-fit tests), Chapter 12 (rank deficiency and the variance estimator).

Supplementary (beyond the course, marked or noted in the text): all datasets and worked examples (fertilizer, chemist's experiment, parabola, the $n = 3$ projection) are the author's; the completed-square proofs of global optimality in Sections 11.2 and 11.4; the general trace argument for $\mathbb{E}\|\mathbf{Y} - \mathbb{X}\hat\beta\|^2$ without Gaussianity; the correlated-covariate computation and the name "variance inflation factor"; the whitening derivation of generalised least squares; the remark on the unconditional law of $t$ statistics under random design; the warning on the covariance of residuals; the mean-squared-error comparison of variance estimators (Exercise 10); the family-wise error curves of the multiple-testing figure; and the regression-of-$x$-on-$y$ comparison (Exercise 1).
