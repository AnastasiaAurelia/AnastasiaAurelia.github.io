## 6.1 How much of a sector fund is just the market?

A consumer-staples fund holds shares of companies that sell food, drinks, soap and toothpaste. You might buy it because you believe such companies will do well whatever happens to the economy. But every staples company is also part of the stock market, so a large part of the fund's weekly ups and downs is simply the market moving. Before you can say anything about "staples" as an investment, you need to separate the part of the fund's return that the market explains from the part that it does not. And if you wanted to hold the staples exposure while protecting yourself against a market crash, you would need to know *how many* dollars of market index to sell short for each dollar of fund you own.

The course's ETF case study (18.642, Lecture 6, "ETF Case Study") asks exactly this question. It takes 612 weeks of returns, from 2013 to 2024, of XLP (the Consumer Staples Select Sector SPDR exchange-traded fund) and of four broad index funds: SPY (the S&P 500), MDY (mid-cap stocks), QQQ (the Nasdaq-100) and DIA (the Dow Jones Industrial Average). It then fits

$$
r_{\text{XLP},i} = \beta_1 + \beta_2\, r_{\text{SPY},i} + \beta_3\, r_{\text{MDY},i} + \beta_4\, r_{\text{QQQ},i} + \beta_5\, r_{\text{DIA},i} + \epsilon_i , \qquad i = 1, \ldots, 612 ,
$$

and finds that the four index funds together account for about 64% of the variation in XLP's weekly return. Three questions follow at once, and they organize this chapter.

- How do we choose the five numbers $\beta_1, \ldots, \beta_5$ from the data? (Least squares, Sections 6.3 and 6.4.)
- How uncertain are the chosen numbers, and which of them could really be zero? (The distribution theory of Sections 6.5 and 6.6 and the tests of Sections 6.7 and 6.8.)
- Was the relationship the same in every period, or did it change? (The test for model change of Section 6.9, applied to the capital asset pricing model for General Electric stock.)

Along the way we fit polynomials and Fourier series to a credit spread (Section 6.10), because the same machinery handles any model that is *linear in its unknown coefficients*, and we return to the ETF case study in Section 6.11 with everything we have learned. The mathematics is the linear algebra of Chapter 2 (projections, rank, the singular value decomposition) combined with the multivariate normal distribution and moment-generating functions of Chapter 4.

## 6.2 The multiple linear regression model

### Cases, a response and explanatory variables

The lecture slides (18.642, Lecture 6, "Regression Analysis") start from a data set with three ingredients:

- $n$ **cases**, indexed by $i = 1, 2, \ldots, n$ (weeks, days, patients, bonds);
- one **response** or *dependent* variable, with value $y_i$ for case $i$ (the XLP return in week $i$);
- $p$ **explanatory** or *independent* variables, collected in the vector $\mathbf{x}_i = (x_{i,1}, x_{i,2}, \ldots, x_{i,p})^{\top}$ for case $i$ (a 1 for the intercept, then the four index returns in week $i$).

The goal of regression analysis is to extract and exploit the relationship between $y_i$ and $\mathbf{x}_i$. The slides list four uses: **prediction** (the one the lecturer says he finds most engaging, for instance forecasting a stock price over a fixed horizon), **causal inference** (in a medical experiment one explanatory variable is the treatment), **approximation** of a response by functions of the explanatory variables, and the study of **functional relationships**.

### The general linear model

For each case the model writes the response as a systematic part plus an error:

$$
y_i = \mu_i + \epsilon_i , \qquad \mu_i = \beta_1 x_{i,1} + \beta_2 x_{i,2} + \cdots + \beta_p x_{i,p} .
$$

(Once we have *estimated* the parameters, the same linear combination evaluated at the estimates is called the fitted value $\hat y_i$; until then $\mu_i$ is built from the unknown true $\boldsymbol\beta$.) Here $\boldsymbol{\beta} = (\beta_1, \ldots, \beta_p)^{\top}$ are the $p$ **regression parameters**, the same for every case, and $\epsilon_i$ is the **error** (or disturbance) variable, which varies from case to case. Section 6.4 will reserve the word *residual* for the computed misses of the fitted model. (The slide writes the last coefficient as $\beta_{i,p}$; in the Lecture 6 video the lecturer points out that this is a typo for $\beta_p$, since the parameters do not depend on $i$.) If one explanatory variable is the constant $x_{i,1} = 1$, then $\beta_1$ is an **intercept**.

The word *linear* needs care. It does not say that $y$ is a straight-line function of the original measurements. It says that $\mu_i$ is a linear function of the *parameters* $\beta_j$. The explanatory variables may be any known functions of the data, and the slides give three families that we will use:

- **Polynomial approximation:** $x_{i,j} = (x_i)^{j-1}$, powers of a single variable $x$, so that $\mu_i = \beta_1 + \beta_2 x_i + \beta_3 x_i^2 + \cdots$.
- **Fourier series:** $x_{i,j} = \sin(k x_i)$ or $\cos(k x_i)$ for frequencies $k = 1, 2, \ldots$, so that the fit is a sum of waves.
- **Time-series regressions:** the case index $i$ is time, and the explanatory variables include lagged values $y_{i-1}, y_{i-2}, \ldots$ of the response itself.

In each case the parameters enter linearly, and that, the lecturer stresses, is what lets us solve for them with linear algebra. By contrast, $y_i = \beta_1 e^{\beta_2 x_i} + \epsilon_i$ is *not* a linear model, because $\beta_2$ sits inside the exponential.

### Five steps for fitting a model

The slides describe model fitting as a loop:

1. Propose a model: the response variable and its scale, the explanatory variables (including functions of them where appropriate), and assumptions about the distribution of the errors $\epsilon_i$ over the cases.
2. Specify a criterion for judging different estimators.
3. Characterize the best estimator under that criterion and apply it to the data.
4. Check the assumptions made in step 1.
5. If necessary, modify the model or the assumptions and go back to step 1.

For step 1 the course considers four kinds of error assumptions (the normal linear model is a special case of Gauss–Markov, which is a special case of the generalized version):

- **Gauss–Markov:** the errors have mean zero, a common variance, and are uncorrelated.
- **Normal linear model:** the $\epsilon_i$ are independent and identically distributed (i.i.d.) $N(0, \sigma^2)$.
- **Generalized Gauss–Markov:** mean zero with a general covariance matrix, so errors may be correlated or have unequal variances (*heteroscedastic*).
- **Non-normal errors:** for example Laplace or Pareto errors, or a *contaminated normal* in which a fraction $1 - \delta$ of the errors are i.i.d. $N(0, \sigma^2)$ and the remaining fraction $\delta$ come from some contaminating distribution.

For step 2 the slides list least squares, maximum likelihood, robust (contamination-resistant) criteria, Bayes criteria and methods that accommodate missing data. For step 4 they list residual analysis, influence diagnostics and outlier detection. The lecturer's guiding question for empirical work, in his words in the Lecture 6 video, is whether "your assumptions" are "reasonable", and whether you are using an appropriate criterion. Most of this chapter works out steps 2 and 3 for least squares, then shows how the normal linear model turns the answer into tests.

### Matrix notation

Stack the $n$ cases. The **response vector** $\mathbf{y}$ is $n$ by 1, the **design matrix** $X$ is $n$ by $p$ with row $i$ equal to $\mathbf{x}_i^{\top}$, and the parameter vector $\boldsymbol\beta$ is $p$ by 1:

$$
\mathbf{y} = \begin{bmatrix} y_1\\ y_2\\ \vdots\\ y_n \end{bmatrix}, \qquad
X = \begin{bmatrix} x_{1,1} & x_{1,2} & \cdots & x_{1,p}\\ x_{2,1} & x_{2,2} & \cdots & x_{2,p}\\ \vdots & \vdots & \ddots & \vdots\\ x_{n,1} & x_{n,2} & \cdots & x_{n,p} \end{bmatrix}, \qquad
\boldsymbol\beta = \begin{bmatrix} \beta_1\\ \vdots\\ \beta_p \end{bmatrix}.
$$

The whole model is then one line, $\mathbf{y} = X\boldsymbol\beta + \boldsymbol\epsilon$. Column $j$ of $X$, which we write $X_{[j]}$ as the slides do, holds the values of explanatory variable $j$ over all cases. The vector $X\boldsymbol\beta = \beta_1 X_{[1]} + \cdots + \beta_p X_{[p]}$ (the vector of $\mu_i$) is a combination of the columns of $X$, so it always lies in the **column space** of $X$, the subspace of $\mathbb{R}^n$ spanned by those columns (Chapter 2, Section 2.4). That single observation is the geometric heart of least squares.

## 6.3 Least squares and the normal equations

### The least-squares criterion

Which $\boldsymbol\beta$ should we choose? The **least-squares criterion** measures how badly a candidate $\boldsymbol\beta$ fits by adding up the squared vertical misses:

$$
Q(\boldsymbol\beta) = \sum_{i=1}^{n} \big(y_i - \mu_i\big)^2 = \sum_{i=1}^{n} \big[y_i - (\beta_1 x_{i,1} + \cdots + \beta_p x_{i,p})\big]^2 = (\mathbf{y} - X\boldsymbol\beta)^{\top}(\mathbf{y} - X\boldsymbol\beta) = \lVert \mathbf{y} - X\boldsymbol\beta\rVert^2 .
$$

The **ordinary least-squares (OLS) estimate** $\hat{\boldsymbol\beta}$ is the vector that minimizes $Q$. In words: among all vectors $X\boldsymbol\beta$ in the column space of $X$, find the one closest to $\mathbf{y}$ in ordinary Euclidean distance.

Why squares, and not absolute values or fourth powers? Three reasons, which this chapter will make precise. Squares give a smooth function whose minimum is found by solving *linear* equations. Squares connect to the normal distribution, so that least squares is also the maximum-likelihood estimate under normal errors (Section 6.6). And squares give the Pythagorean geometry of Section 6.4. The price is sensitivity to outliers: one wild point contributes its miss *squared*. Section 6.6 lists the course's alternatives.

### Differentiating Q

$Q$ is a quadratic function of the $p$ unknowns, so at a minimum all its partial derivatives vanish. Differentiate one term of the sum with respect to $\beta_j$ using the chain rule. The inside $y_i - (x_{i,1}\beta_1 + \cdots + x_{i,p}\beta_p)$ has derivative $-x_{i,j}$ with respect to $\beta_j$, because $\beta_j$ appears only in the term $x_{i,j}\beta_j$:

$$
\frac{\partial Q}{\partial \beta_j} = \sum_{i=1}^{n} 2\,(-x_{i,j})\big[y_i - (x_{i,1}\beta_1 + \cdots + x_{i,p}\beta_p)\big] = -2\sum_{i=1}^{n} x_{i,j}\,(\mathbf{y} - X\boldsymbol\beta)_i = -2\,X_{[j]}^{\top}(\mathbf{y} - X\boldsymbol\beta) .
$$

The last step recognizes the sum as the dot product of column $j$ of $X$ with the vector $\mathbf{y} - X\boldsymbol\beta$. Stacking the $p$ partial derivatives into one vector (the gradient), each row is a column of $X$ transposed, which is a row of $X^{\top}$:

$$
\frac{\partial Q}{\partial \boldsymbol\beta} = \begin{bmatrix} \partial Q/\partial\beta_1\\ \vdots\\ \partial Q/\partial\beta_p \end{bmatrix} = -2\begin{bmatrix} X_{[1]}^{\top}(\mathbf{y} - X\boldsymbol\beta)\\ \vdots\\ X_{[p]}^{\top}(\mathbf{y} - X\boldsymbol\beta) \end{bmatrix} = -2\,X^{\top}(\mathbf{y} - X\boldsymbol\beta) .
$$

Setting the gradient to zero and dividing by $-2$ gives $X^{\top}(\mathbf{y} - X\boldsymbol\beta) = \mathbf{0}$. Multiply out and move one term across: $X^{\top}X\boldsymbol\beta = X^{\top}\mathbf{y}$. These are the **normal equations**. The lecturer jokes in Lecture 8 that there is nothing especially normal about them; the name comes from *normal* in the sense of perpendicular, which Section 6.4 explains.

### When is there exactly one solution?

The matrix $X^{\top}X$ is $p$ by $p$ and symmetric. If it is invertible, multiply both sides of the normal equations by its inverse:

$$
\hat{\boldsymbol\beta} = (X^{\top}X)^{-1}X^{\top}\mathbf{y} .
$$

When is $X^{\top}X$ invertible? The slide's answer: exactly when $X$ has **full column rank**, that is, rank $p$, so that no column is a combination of the others.

> **Theorem 6.1 (the least-squares estimate)**
>
> Let $X$ be $n$ by $p$. Then $X^{\top}X$ is invertible if and only if $X$ has full column rank $p$. In that case $Q(\boldsymbol\beta) = \lVert\mathbf{y} - X\boldsymbol\beta\rVert^2$ has exactly one minimizer, $\hat{\boldsymbol\beta} = (X^{\top}X)^{-1}X^{\top}\mathbf{y}$, and for every $\boldsymbol\beta$
>
> $Q(\boldsymbol\beta) = Q(\hat{\boldsymbol\beta}) + (\boldsymbol\beta - \hat{\boldsymbol\beta})^{\top}X^{\top}X(\boldsymbol\beta - \hat{\boldsymbol\beta})$.

**Proof.** *Invertibility.* For any vector $\mathbf{v}$, $\mathbf{v}^{\top}X^{\top}X\mathbf{v} = (X\mathbf{v})^{\top}(X\mathbf{v}) = \lVert X\mathbf{v}\rVert^2$. If $X^{\top}X\mathbf{v} = \mathbf{0}$ then $\lVert X\mathbf{v}\rVert^2 = 0$, so $X\mathbf{v} = \mathbf{0}$. Conversely $X\mathbf{v} = \mathbf{0}$ gives $X^{\top}X\mathbf{v} = \mathbf{0}$. So $X^{\top}X$ and $X$ have the same null space. A square matrix is invertible exactly when its null space is $\{\mathbf{0}\}$, and $X$ has null space $\{\mathbf{0}\}$ exactly when its columns are independent, that is, when it has full column rank.

*The decomposition.* Write $\mathbf{y} - X\boldsymbol\beta = (\mathbf{y} - X\hat{\boldsymbol\beta}) + X(\hat{\boldsymbol\beta} - \boldsymbol\beta)$ and expand the squared length of the sum:

$$
Q(\boldsymbol\beta) = \lVert\mathbf{y} - X\hat{\boldsymbol\beta}\rVert^2 + 2(\hat{\boldsymbol\beta} - \boldsymbol\beta)^{\top}X^{\top}(\mathbf{y} - X\hat{\boldsymbol\beta}) + \lVert X(\hat{\boldsymbol\beta} - \boldsymbol\beta)\rVert^2 .
$$

The middle term is zero because $\hat{\boldsymbol\beta}$ satisfies the normal equations $X^{\top}(\mathbf{y} - X\hat{\boldsymbol\beta}) = \mathbf{0}$. The last term equals $(\boldsymbol\beta - \hat{\boldsymbol\beta})^{\top}X^{\top}X(\boldsymbol\beta - \hat{\boldsymbol\beta})$.

*Unique minimum.* That last term is $\lVert X(\boldsymbol\beta - \hat{\boldsymbol\beta})\rVert^2 \ge 0$, and with full column rank it is zero only when $\boldsymbol\beta = \hat{\boldsymbol\beta}$. So $Q(\boldsymbol\beta) > Q(\hat{\boldsymbol\beta})$ for every other $\boldsymbol\beta$. ∎

The decomposition answers the question a student raised in the Lecture 8 video: a zero derivative could be a maximum, so how do we know we have a minimum? The second-derivative matrix of $Q$ is $2X^{\top}X$, and the identity shows directly that the bowl opens upwards in every direction. When $X$ is rank-deficient (for example, if you include both "return in percent" and "return in decimals" as columns), the bowl has a flat valley: infinitely many $\boldsymbol\beta$ give the same fitted values, and the individual coefficients have no meaning.

### Simple regression as a special case

With an intercept and one explanatory variable, $X$ has columns $\mathbf{1} = (1, \ldots, 1)^{\top}$ and $\mathbf{x} = (x_1, \ldots, x_n)^{\top}$, and

$$
X^{\top}X = \begin{bmatrix} n & \sum x_i\\ \sum x_i & \sum x_i^2 \end{bmatrix}, \qquad X^{\top}\mathbf{y} = \begin{bmatrix} \sum y_i\\ \sum x_i y_i \end{bmatrix}.
$$

Write $\bar x$ and $\bar y$ for the sample means, $S_{xx} = \sum (x_i - \bar x)^2 = \sum x_i^2 - n\bar x^2$ and $S_{xy} = \sum (x_i - \bar x)(y_i - \bar y) = \sum x_i y_i - n\bar x\bar y$. The determinant of $X^{\top}X$ is $n\sum x_i^2 - (\sum x_i)^2 = nS_{xx}$, which is nonzero unless all the $x_i$ are equal. Inverting the 2 by 2 matrix (swap the diagonal, negate the off-diagonal, divide by the determinant) and multiplying out gives the familiar formulas

$$
\hat\beta_2 = \frac{S_{xy}}{S_{xx}}, \qquad \hat\beta_1 = \bar y - \hat\beta_2\,\bar x .
$$

The second formula says that the fitted line passes through the point of means $(\bar x, \bar y)$. In the CAPM application below, $\hat\beta_2$ is the stock's estimated beta, the sample covariance of stock and market excess returns divided by the sample variance of the market excess return, which matches the population definition $\beta_i = \mathrm{Cov}(\tilde r_i, \tilde r_m)/\mathrm{Var}(\tilde r_m)$ of Chapter 4, Section 4.11.

> **Worked example 6.1: a beta from six months of returns**
>
> A stock's monthly excess returns (return minus the risk-free rate, in percent) and the market's excess returns over six months are
>
> | month $i$ | 1 | 2 | 3 | 4 | 5 | 6 |
> |---|---|---|---|---|---|---|
> | market $x_i$ | $-3$ | $-1$ | 0 | 2 | 3 | 5 |
> | stock $y_i$ | $-4$ | $-2$ | 1 | 2 | 5 | 7 |
>
> *Normal equations.* With $X = [\mathbf{1}\ \mathbf{x}]$: $n = 6$, $\sum x_i = 6$, $\sum x_i^2 = 9 + 1 + 0 + 4 + 9 + 25 = 48$, $\sum y_i = 9$ and $\sum x_i y_i = 12 + 2 + 0 + 4 + 15 + 35 = 68$. So
>
> $X^{\top}X = \begin{bmatrix} 6 & 6\\ 6 & 48\end{bmatrix}$ and $X^{\top}\mathbf{y} = \begin{bmatrix} 9\\ 68\end{bmatrix}$.
>
> *Inverse.* The determinant is $6 \cdot 48 - 6 \cdot 6 = 252$, so $(X^{\top}X)^{-1} = \frac{1}{252}\begin{bmatrix} 48 & -6\\ -6 & 6\end{bmatrix} = \begin{bmatrix} 4/21 & -1/42\\ -1/42 & 1/42\end{bmatrix}$.
>
> *Estimate.* $\hat{\boldsymbol\beta} = \frac{1}{252}\begin{bmatrix} 48 \cdot 9 - 6 \cdot 68\\ -6 \cdot 9 + 6 \cdot 68\end{bmatrix} = \frac{1}{252}\begin{bmatrix} 24\\ 354\end{bmatrix} = \begin{bmatrix} 2/21\\ 59/42\end{bmatrix} \approx \begin{bmatrix} 0.0952\\ 1.4048\end{bmatrix}$.
>
> *Check with the simple-regression formulas.* $\bar x = 1$, $\bar y = 1.5$, $S_{xx} = 48 - 6 = 42$, $S_{xy} = 68 - 6(1)(1.5) = 59$, so $\hat\beta_2 = 59/42$ and $\hat\beta_1 = 1.5 - 59/42 = 4/42 = 2/21$. The two routes agree.
>
> *Reading.* The estimated beta is about 1.40: in this sample the stock moved 1.4 percentage points for every point of market excess return. The estimated intercept (the "alpha") is about 0.10% per month. Whether either number is distinguishable from a benchmark value is a question for Section 6.7.

## 6.4 The hat matrix and the geometry of least squares

### Fitted values and the hat matrix

Substituting $\hat{\boldsymbol\beta}$ into $\hat{\mathbf{y}} = X\hat{\boldsymbol\beta}$ gives

$$
\hat{\mathbf{y}} = X(X^{\top}X)^{-1}X^{\top}\mathbf{y} = H\mathbf{y}, \qquad H = X(X^{\top}X)^{-1}X^{\top} .
$$

The $n$ by $n$ matrix $H$ is called the **hat matrix** because it "puts the hat on $\mathbf{y}$". It depends only on $X$, not on $\mathbf{y}$. The **residuals** are the misses of the fitted model,

$$
\hat\epsilon_i = y_i - \hat y_i, \qquad \hat{\boldsymbol\epsilon} = \mathbf{y} - \hat{\mathbf{y}} = (I_n - H)\mathbf{y} .
$$

Keep the two kinds of error apart. The model errors $\epsilon_i$ are unobservable, because they involve the unknown true $\boldsymbol\beta$. The residuals $\hat\epsilon_i$ are computed from data. Much of the theory below describes how residuals differ from errors.

When a student in the Lecture 8 video is asked what is special about $H$, the answer given is: it is a projection onto the column space of $X$. The next theorem collects the facts.

> **Theorem 6.2 (properties of the hat matrix)**
>
> Let $X$ ($n$ by $p$) have full column rank and $H = X(X^{\top}X)^{-1}X^{\top}$. Then (a) $H^{\top} = H$; (b) $H^2 = H$; (c) $HX = X$, so $H\mathbf{v} = \mathbf{v}$ for every $\mathbf{v}$ in the column space of $X$; (d) $I_n - H$ is also symmetric with $(I_n - H)^2 = I_n - H$ and $(I_n - H)X = 0$; (e) $\mathrm{trace}(H) = p$ and $\mathrm{trace}(I_n - H) = n - p$; (f) $X^{\top}\hat{\boldsymbol\epsilon} = \mathbf{0}$ and $\hat{\mathbf{y}}^{\top}\hat{\boldsymbol\epsilon} = 0$.

**Proof.** (a) The transpose of a product reverses the order, and $X^{\top}X$ is symmetric, so its inverse is symmetric too: $H^{\top} = (X^{\top})^{\top}\big((X^{\top}X)^{-1}\big)^{\top}X^{\top} = X(X^{\top}X)^{-1}X^{\top} = H$.

(b) $H^2 = X(X^{\top}X)^{-1}\,(X^{\top}X)\,(X^{\top}X)^{-1}X^{\top} = X(X^{\top}X)^{-1}X^{\top} = H$, because the middle product $(X^{\top}X)(X^{\top}X)^{-1}$ is the identity. As the lecturer puts it, projecting something that is already in the column space changes nothing.

(c) $HX = X(X^{\top}X)^{-1}(X^{\top}X) = X$. A vector in the column space is $X\mathbf{c}$ for some $\mathbf{c}$, and $HX\mathbf{c} = X\mathbf{c}$.

(d) Symmetry is clear. $(I_n - H)^2 = I_n - 2H + H^2 = I_n - 2H + H = I_n - H$, the expansion done on the board in Lecture 8. And $(I_n - H)X = X - HX = 0$ by (c).

(e) The trace is unchanged when the factors of a product are cycled: $\mathrm{trace}(AB) = \mathrm{trace}(BA)$ whenever both products are defined. So $\mathrm{trace}(H) = \mathrm{trace}\big(X(X^{\top}X)^{-1}X^{\top}\big) = \mathrm{trace}\big((X^{\top}X)^{-1}X^{\top}X\big) = \mathrm{trace}(I_p) = p$. Then $\mathrm{trace}(I_n - H) = n - p$.

(f) $X^{\top}\hat{\boldsymbol\epsilon} = X^{\top}(I_n - H)\mathbf{y} = \big((I_n - H)X\big)^{\top}\mathbf{y} = \mathbf{0}$ using (a), (d). Then $\hat{\mathbf{y}}^{\top}\hat{\boldsymbol\epsilon} = \hat{\boldsymbol\beta}^{\top}X^{\top}\hat{\boldsymbol\epsilon} = 0$. ∎

Part (f) is the normal equations again, now read geometrically: the residual vector is **orthogonal** (normal, perpendicular) to every column of $X$, and so to the whole column space, including the fitted vector. That is where the name "normal equations" comes from.

### The right angle and Pythagoras

Picture $\mathbf{y}$ as an arrow in $n$-dimensional space and the column space of $X$ as a flat $p$-dimensional subspace through the origin. The fitted vector $\hat{\mathbf{y}}$ is the foot of the perpendicular dropped from the tip of $\mathbf{y}$ onto that subspace, and the residual $\hat{\boldsymbol\epsilon}$ is the perpendicular itself. The analogy of a shadow at noon is a good one: $\hat{\mathbf{y}}$ is the shadow of $\mathbf{y}$ on the floor when the light comes straight down. The analogy breaks in one respect. A real shadow depends on where the light is; the least-squares shadow always uses perpendicular light, because the criterion is ordinary Euclidean distance. (Generalized least squares in Section 6.6 corresponds to slanted light.)

Because $\hat{\mathbf{y}}$ and $\hat{\boldsymbol\epsilon}$ are perpendicular and add up to $\mathbf{y}$, the lecturer notes that the Pythagorean theorem generalizes from two dimensions to $n$:

$$
\lVert\mathbf{y}\rVert^2 = \lVert\hat{\mathbf{y}} + \hat{\boldsymbol\epsilon}\rVert^2 = \lVert\hat{\mathbf{y}}\rVert^2 + 2\hat{\mathbf{y}}^{\top}\hat{\boldsymbol\epsilon} + \lVert\hat{\boldsymbol\epsilon}\rVert^2 = \lVert\hat{\mathbf{y}}\rVert^2 + \lVert\hat{\boldsymbol\epsilon}\rVert^2 .
$$

The figure shows the picture for the smallest interesting case, $n = 3$ cases and $p = 2$ columns, where the column space is a plane in ordinary three-dimensional space. Notice the right angle between the residual and the plane, and that the fitted vector lies in the plane spanned by the two columns of $X$.

<!-- visual:f6-1 -->

The data of the figure are $X = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 2\end{bmatrix}$ and $\mathbf{y} = (1, 1, 4)$. Then $X^{\top}X = \begin{bmatrix} 3 & 3\\ 3 & 5\end{bmatrix}$, $X^{\top}\mathbf{y} = (6, 9)$, $\hat{\boldsymbol\beta} = (0.5, 1.5)$, $\hat{\mathbf{y}} = (0.5, 2, 3.5)$ and $\hat{\boldsymbol\epsilon} = (0.5, -1, 0.5)$. Check orthogonality: $\hat{\boldsymbol\epsilon}$ dotted with column 1 is $0.5 - 1 + 0.5 = 0$, with column 2 is $0 - 1 + 1 = 0$. Pythagoras: $\lVert\mathbf{y}\rVert^2 = 18$, $\lVert\hat{\mathbf{y}}\rVert^2 = 0.25 + 4 + 12.25 = 16.5$ and $\lVert\hat{\boldsymbol\epsilon}\rVert^2 = 1.5$.

### Sums of squares and R-squared

When $X$ contains the intercept column $\mathbf{1}$, part (f) of Theorem 6.2 says $\mathbf{1}^{\top}\hat{\boldsymbol\epsilon} = 0$: the residuals add up to zero, so the fitted values have the same mean $\bar y$ as the data. Apply Pythagoras to the *centred* vectors $\mathbf{y} - \bar y\mathbf{1} = (\hat{\mathbf{y}} - \bar y\mathbf{1}) + \hat{\boldsymbol\epsilon}$. The first piece lies in the column space (both $\hat{\mathbf{y}}$ and $\mathbf{1}$ do), so it is perpendicular to $\hat{\boldsymbol\epsilon}$, and

$$
\underbrace{\sum_{i}(y_i - \bar y)^2}_{\text{TSS}} = \underbrace{\sum_i(\hat y_i - \bar y)^2}_{\text{ESS}} + \underbrace{\sum_i \hat\epsilon_i^2}_{\text{RSS}} .
$$

TSS is the total sum of squares, ESS the explained (regression) sum of squares and RSS the **residual sum of squares**. The **coefficient of determination** is

$$
R^2 = \frac{\text{ESS}}{\text{TSS}} = 1 - \frac{\text{RSS}}{\text{TSS}} ,
$$

the fraction of the variation of $y$ around its mean that the regression explains. The course's R output reports it as "Multiple R-squared", and the lecture plots observed against fitted values with the title showing $R^2$. In the Lecture 8 video the lecturer explains why: in simple regression one computes a correlation, and in multiple regression the single correlation is generalized by the *multiple R-squared*, which equals the squared correlation between the observed values $y_i$ and the fitted values $\hat y_i$ (Exercise 5 proves this).

Adding a column to $X$ can only enlarge the column space, so RSS can only go down and $R^2$ can only go up, even if the new column is pure noise. The **adjusted R-squared**, also printed by R, corrects for this by comparing variances per degree of freedom:

$$
R^2_{\text{adj}} = 1 - \frac{\text{RSS}/(n - p)}{\text{TSS}/(n - 1)} .
$$

For the course's prostate-cancer regression (Lecture 6 slides, 72 training cases, an intercept and 8 covariates, so $p = 9$), $R^2 = 0.6298$ gives $R^2_{\text{adj}} = 1 - 0.3702 \times 71/63 = 0.5828$, exactly the value R prints.

### Leverage: the diagonal of the hat matrix

The $i$-th fitted value is $\hat y_i = \sum_k H_{ik}y_k$, so the diagonal entry $h_{ii} = H_{ii}$ is the weight that case $i$'s own response gets in its own fitted value. It is called the **leverage** of case $i$; R's `hatvalues()` returns these numbers, and the course's diagnostic plots (the `influencePlot()` of the car package) plot them against studentized residuals. Since $H$ is a symmetric projection, $h_{ii} = (H^2)_{ii} = \sum_k H_{ik}^2 \ge H_{ii}^2$, so $0 \le h_{ii} \le 1$, and by Theorem 6.2(e) the leverages add up to $p$, so their average is $p/n$. For simple regression (Exercise 6),

$$
h_{ii} = \frac{1}{n} + \frac{(x_i - \bar x)^2}{S_{xx}} :
$$

cases far from the centre of the $x$ values have high leverage, because the line pivots around $(\bar x, \bar y)$ and an extreme $x$ is a long lever arm.

> **Worked example 6.2: hat matrix, residuals and R-squared for the six months**
>
> Continue Worked example 6.1, with $\hat{\boldsymbol\beta} = (2/21, 59/42)$.
>
> *Fitted values and residuals.* $\hat y_i = 2/21 + (59/42)x_i$ gives $\hat{\mathbf{y}} \approx (-4.1190, -1.3095, 0.0952, 2.9048, 4.3095, 7.1190)$ and $\hat{\boldsymbol\epsilon} = \mathbf{y} - \hat{\mathbf{y}} \approx (0.1190, -0.6905, 0.9048, -0.9048, 0.6905, -0.1190)$.
>
> *Orthogonality.* The residuals add up to 0 (pair them off: $0.1190 - 0.1190$, $-0.6905 + 0.6905$, $0.9048 - 0.9048$), and $\sum x_i\hat\epsilon_i = -3(0.1190) - 1(-0.6905) + 0 + 2(-0.9048) + 3(0.6905) + 5(-0.1190) \approx 0$, as Theorem 6.2(f) requires.
>
> *Sums of squares.* $\text{RSS} = \sum\hat\epsilon_i^2 = 55/21 \approx 2.6190$. $\text{TSS} = \sum y_i^2 - n\bar y^2 = 99 - 6(2.25) = 85.5$. So $\text{ESS} = 85.5 - 2.6190 = 82.8810$ and $R^2 = 1 - 2.6190/85.5 \approx 0.9694$: the market explains about 97% of this (made-up) stock's variation.
>
> *Leverages.* With $\bar x = 1$ and $S_{xx} = 42$: $h_{ii} = 1/6 + (x_i - 1)^2/42$, giving $(0.5476, 0.2619, 0.1905, 0.1905, 0.2619, 0.5476)$. They add up to $2 = p$. Months 1 and 6, with the most extreme market moves ($-3$ and $+5$, each 4 points from $\bar x$), have leverage above one half: more than half of each of those months' fitted value comes from its own response.

## 6.5 The normal linear model and the distribution of the estimates

### From a fitting rule to a probability model

So far least squares has been pure geometry: given numbers $\mathbf{y}$ and $X$, find the closest point. To ask how *reliable* $\hat{\boldsymbol\beta}$ is, we need a model for how the data could have come out differently. The lecturer's suggestion in Lecture 8 is to start with the simplest probability model one could put on a regression. Treat $X$ and $\boldsymbol\beta$ as fixed constants and the errors as random:

$$
Y_i = x_{i,1}\beta_1 + \cdots + x_{i,p}\beta_p + \epsilon_i = \mu_i + \epsilon_i, \qquad \epsilon_1, \ldots, \epsilon_n \ \text{i.i.d. } N(0, \sigma^2) .
$$

This is the **normal linear regression model**. Conditionally on $X$, $\boldsymbol\beta$ and $\sigma^2$, each $Y_i \sim N(\mu_i, \sigma^2)$, independently over $i$. In vector form the mean vector and covariance matrix of $\mathbf{Y}$ are

$$
\boldsymbol\mu = E(\mathbf{Y} \mid X, \boldsymbol\beta, \sigma^2) = X\boldsymbol\beta, \qquad \Sigma = \mathrm{Cov}(\mathbf{Y} \mid X, \boldsymbol\beta, \sigma^2) = \sigma^2 I_n ,
$$

where $\Sigma_{ij} = \mathrm{Cov}(Y_i, Y_j) = E[(Y_i - \mu_i)(Y_j - \mu_j)]$ is $\sigma^2$ when $i = j$ and $0$ otherwise, because distinct errors are independent. The slide writes this compactly with the Kronecker delta, $\Sigma_{ij} = \sigma^2\delta_{ij}$.

### The multivariate normal distribution through its MGF

The course derives everything with moment-generating functions (Chapter 4, Section 4.7), an approach the lecturer calls "really quite neat because the arguments are very simple". For a random $n$-vector $\mathbf{Y}$ and a constant $n$-vector $\mathbf{t}$, the MGF is $M_{\mathbf{Y}}(\mathbf{t}) = E(e^{\mathbf{t}^{\top}\mathbf{Y}})$. When the $Y_i$ are independent, the expectation of the product $e^{t_1Y_1}\cdots e^{t_nY_n}$ is the product of the expectations, and each factor is the one-dimensional normal MGF $e^{t_i\mu_i + t_i^2\sigma^2/2}$:

$$
M_{\mathbf{Y}}(\mathbf{t}) = \prod_{i=1}^{n} e^{t_i\mu_i + \frac12 t_i^2\sigma^2} = \exp\Big(\sum_i t_i\mu_i + \tfrac12\sum_{i,k} t_i\Sigma_{ik}t_k\Big) = e^{\mathbf{t}^{\top}\boldsymbol\mu + \frac12\mathbf{t}^{\top}\Sigma\mathbf{t}} .
$$

The double sum collapses to $\sum_i t_i^2\sigma^2$ because $\Sigma$ is diagonal. A random vector whose MGF has the form $e^{\mathbf{t}^{\top}\boldsymbol\mu + \frac12\mathbf{t}^{\top}\Sigma\mathbf{t}}$ for a vector $\boldsymbol\mu$ and a symmetric positive semidefinite matrix $\Sigma$ is said to have the **multivariate normal distribution** $N_n(\boldsymbol\mu, \Sigma)$. Since an MGF that exists near zero determines the distribution (Chapter 4), this is a complete definition, and it does not require $\Sigma$ to be invertible. (Such a distribution exists for every symmetric positive semidefinite $\Sigma$: take $\boldsymbol\mu + \Sigma^{1/2}\mathbf{Z}$ with $\mathbf{Z}$ a vector of i.i.d. standard normals, and apply Theorem 6.3 below.) So $\mathbf{Y} \sim N_n(X\boldsymbol\beta, \sigma^2 I_n)$.

> **Theorem 6.3 (linear maps of normal vectors are normal)**
>
> If $\mathbf{Y} \sim N_n(\boldsymbol\mu, \Sigma)$ and $A$ is a constant $m$ by $n$ matrix, then $\mathbf{Z} = A\mathbf{Y} \sim N_m(A\boldsymbol\mu, A\Sigma A^{\top})$. In the regression model, $A\mathbf{Y} \sim N_m(AX\boldsymbol\beta, \sigma^2AA^{\top})$.

**Proof.** For a constant $m$-vector $\boldsymbol\tau$, $\boldsymbol\tau^{\top}A\mathbf{Y} = (A^{\top}\boldsymbol\tau)^{\top}\mathbf{Y}$. So the MGF of $\mathbf{Z}$ is the MGF of $\mathbf{Y}$ evaluated at $\mathbf{t} = A^{\top}\boldsymbol\tau$:

$$
M_{\mathbf{Z}}(\boldsymbol\tau) = E\big(e^{\boldsymbol\tau^{\top}A\mathbf{Y}}\big) = M_{\mathbf{Y}}(A^{\top}\boldsymbol\tau) = \exp\Big(\boldsymbol\tau^{\top}A\boldsymbol\mu + \tfrac12\boldsymbol\tau^{\top}A\Sigma A^{\top}\boldsymbol\tau\Big),
$$

which is the $N_m(A\boldsymbol\mu, A\Sigma A^{\top})$ MGF. ∎

The slide states this theorem for $A$ of rank $m \le n$. That condition guarantees that $AA^{\top}$ is invertible, so that $\mathbf{Z}$ has an ordinary density; the MGF argument itself works for any $A$, and we will need it for a singular case in a moment.

### The sampling distribution of the estimates

> **Theorem 6.4 (distribution theory for the normal linear model)**
>
> Suppose $\mathbf{y} = X\boldsymbol\beta + \boldsymbol\epsilon$ with $X$ ($n$ by $p$) of rank $p$ and $\boldsymbol\epsilon \sim N_n(\mathbf{0}, \sigma^2 I_n)$. Then
>
> (a) $\hat{\boldsymbol\beta} = (X^{\top}X)^{-1}X^{\top}\mathbf{y} \sim N_p\big(\boldsymbol\beta, \sigma^2(X^{\top}X)^{-1}\big)$, and in particular $\hat\beta_j \sim N(\beta_j, \sigma^2C_{jj})$ where $C_{jj}$ is the $j$-th diagonal entry of $(X^{\top}X)^{-1}$;
>
> (b) $\hat{\boldsymbol\epsilon} = (I_n - H)\mathbf{y} \sim N_n\big(\mathbf{0}, \sigma^2(I_n - H)\big)$;
>
> (c) $\hat{\boldsymbol\beta}$ and $\hat{\boldsymbol\epsilon}$ are independent.

**Proof.** (a) Apply Theorem 6.3 with $A = (X^{\top}X)^{-1}X^{\top}$. The mean is $AX\boldsymbol\beta = (X^{\top}X)^{-1}X^{\top}X\boldsymbol\beta = \boldsymbol\beta$. The covariance is $\sigma^2AA^{\top} = \sigma^2(X^{\top}X)^{-1}X^{\top}X(X^{\top}X)^{-1} = \sigma^2(X^{\top}X)^{-1}$. For the marginal, put $\boldsymbol\tau = t\,\mathbf{e}_j$ (the $j$-th standard basis vector times a scalar $t$) in the MGF of $\hat{\boldsymbol\beta}$: $E(e^{t\hat\beta_j}) = e^{t\beta_j + \frac12 t^2\sigma^2C_{jj}}$, the $N(\beta_j, \sigma^2C_{jj})$ MGF.

(b) Apply Theorem 6.3 with $A = I_n - H$. The mean is $(I_n - H)X\boldsymbol\beta = \mathbf{0}$ by Theorem 6.2(d). The covariance is $\sigma^2(I_n - H)(I_n - H)^{\top} = \sigma^2(I_n - H)^2 = \sigma^2(I_n - H)$. This covariance has rank $n - p < n$, so the residual vector is a *singular* normal vector: it lives in the $(n - p)$-dimensional orthogonal complement of the column space.

(c) Stack the two linear maps into one: $\begin{bmatrix}\hat{\boldsymbol\beta}\\ \hat{\boldsymbol\epsilon}\end{bmatrix} = \begin{bmatrix}(X^{\top}X)^{-1}X^{\top}\\ I_n - H\end{bmatrix}\mathbf{y}$, which is jointly normal by Theorem 6.3. Its covariance matrix has off-diagonal block $\sigma^2(X^{\top}X)^{-1}X^{\top}(I_n - H)^{\top} = \sigma^2(X^{\top}X)^{-1}\big((I_n - H)X\big)^{\top} = 0$. With a zero cross block the quadratic form in the joint MGF splits, $\frac12\boldsymbol\tau_1^{\top}\Sigma_{11}\boldsymbol\tau_1 + \frac12\boldsymbol\tau_2^{\top}\Sigma_{22}\boldsymbol\tau_2$, so the joint MGF is the product of the two marginal MGFs. As the slide says, a joint MGF that equals the product of the marginal MGFs proves independence, just as a factorizing density does. ∎

Two features deserve emphasis. First, $\hat{\boldsymbol\beta}$ is **unbiased**: on average over repeated samples it equals the true $\boldsymbol\beta$. Second, its covariance $\sigma^2(X^{\top}X)^{-1}$ depends on the design. Explanatory variables that vary a lot (large $X^{\top}X$) give precise estimates; nearly collinear columns make $X^{\top}X$ nearly singular and blow up the variances. In simple regression the slope variance is $\sigma^2C_{22} = \sigma^2/S_{xx}$, since the (2, 2) entry of $(X^{\top}X)^{-1}$ is $n/(nS_{xx})$.

### Estimating the error variance

The covariances above contain the unknown $\sigma^2$. The natural estimate uses the residuals, and the course computes its expectation with a trace argument. Since $E[\hat{\boldsymbol\epsilon}] = \mathbf{0}$, $E[\hat\epsilon_i^2] = \mathrm{Var}(\hat\epsilon_i)$, the $i$-th diagonal entry of $\mathrm{Cov}(\hat{\boldsymbol\epsilon})$. Summing over $i$,

$$
E\Big[\sum_{i=1}^{n}\hat\epsilon_i^2\Big] = E[\hat{\boldsymbol\epsilon}^{\top}\hat{\boldsymbol\epsilon}] = \mathrm{trace}\big[\mathrm{Cov}(\hat{\boldsymbol\epsilon})\big] = \mathrm{trace}\big[\sigma^2(I_n - H)\big] = \sigma^2\big(n - \mathrm{trace}(H)\big) = (n - p)\sigma^2 ,
$$

using Theorem 6.2(e). (This only needs mean zero and covariance $\sigma^2 I_n$, not normality: for any random vector $\mathbf{Y}$ and constant matrix $A$, $\mathrm{Cov}(A\mathbf{Y}) = A\,\mathrm{Cov}(\mathbf{Y})A^{\top}$ by linearity of expectation, which is the covariance part of Theorem 6.3 without the MGF.) Dividing by $n - p$:

> **Theorem 6.5 (unbiased estimate of the error variance)**
>
> Under the Gauss–Markov assumptions, $\hat\sigma^2 = \dfrac{1}{n - p}\sum_{i=1}^{n}\hat\epsilon_i^2 = \dfrac{\text{RSS}}{n - p}$ satisfies $E[\hat\sigma^2] = \sigma^2$.

The divisor $n - p$ is the number of **residual degrees of freedom**. Intuitively, fitting $p$ coefficients uses up $p$ dimensions of $\mathbb{R}^n$, and the residual vector is free to move only in the remaining $n - p$. Dividing by $n$ instead would underestimate $\sigma^2$, because the fit has been chosen to make the residuals as small as possible. R's "Residual standard error" is $\hat\sigma$; for Worked example 6.1 it would be $\hat\sigma = \sqrt{(55/21)/4} = \sqrt{55/84} \approx 0.8092$.

### Chi-square, t and F distributions

Inference needs three distributions built from standard normals. If $Z_1, \ldots, Z_k$ are i.i.d. $N(0, 1)$, then $V = Z_1^2 + \cdots + Z_k^2$ has the **chi-square distribution** with $k$ degrees of freedom, $\chi^2_k$, with mean $k$. If $Z \sim N(0, 1)$ and $V \sim \chi^2_k$ are independent, $T = Z/\sqrt{V/k}$ has the **t distribution** $t_k$, a symmetric bell with heavier tails than the normal that approaches $N(0, 1)$ as $k$ grows. If $V_1 \sim \chi^2_{k_1}$ and $V_2 \sim \chi^2_{k_2}$ are independent, $F = (V_1/k_1)/(V_2/k_2)$ has the **F distribution** $F_{k_1, k_2}$. Note that $T^2 = Z^2/(V/k)$ has the $F_{1,k}$ distribution, a fact we will meet twice.

The key link to regression is a lemma about projections.

> **Lemma 6.6 (squared length of a projected normal vector)**
>
> Let $\boldsymbol\epsilon \sim N_n(\mathbf{0}, \sigma^2 I_n)$ and let $P$ be a symmetric $n$ by $n$ matrix with $P^2 = P$ and rank $r$. Then $\lVert P\boldsymbol\epsilon\rVert^2/\sigma^2 \sim \chi^2_r$. If $P$ and $P'$ are two such matrices with $PP' = 0$, then $P\boldsymbol\epsilon$ and $P'\boldsymbol\epsilon$ are independent.

**Proof.** A symmetric matrix has an orthonormal basis of eigenvectors (Chapter 2, Section 2.13). If $P\mathbf{v} = \lambda\mathbf{v}$ then $\lambda\mathbf{v} = P\mathbf{v} = P^2\mathbf{v} = \lambda^2\mathbf{v}$, so every eigenvalue is 0 or 1, and exactly $r$ of them are 1. Collect the $r$ unit eigenvectors with eigenvalue 1 as the columns of an $n$ by $r$ matrix $U$, so $U^{\top}U = I_r$ and $P = UU^{\top}$. Then

$$
\lVert P\boldsymbol\epsilon\rVert^2 = \boldsymbol\epsilon^{\top}UU^{\top}UU^{\top}\boldsymbol\epsilon = \boldsymbol\epsilon^{\top}UU^{\top}\boldsymbol\epsilon = \lVert U^{\top}\boldsymbol\epsilon\rVert^2 .
$$

By Theorem 6.3, $\mathbf{w} = U^{\top}\boldsymbol\epsilon \sim N_r(\mathbf{0}, \sigma^2U^{\top}U) = N_r(\mathbf{0}, \sigma^2 I_r)$, so $w_1/\sigma, \ldots, w_r/\sigma$ are i.i.d. standard normal (a diagonal covariance makes the MGF factor). Hence $\lVert\mathbf{w}\rVert^2/\sigma^2$ is a sum of $r$ squared independent standard normals, which is $\chi^2_r$. For the second claim, the cross covariance of $P\boldsymbol\epsilon$ and $P'\boldsymbol\epsilon$ is $\sigma^2PP'^{\top} = \sigma^2PP' = 0$, and the factorization argument of Theorem 6.4(c) applies. ∎

Apply the lemma with $P = I_n - H$, which has rank $n - p$ by Theorem 6.2(e) (the trace of a projection equals its rank, since the trace is the sum of the eigenvalues). Because $(I_n - H)X\boldsymbol\beta = \mathbf{0}$, the residual vector is $(I_n - H)\mathbf{y} = (I_n - H)\boldsymbol\epsilon$, so

$$
\frac{\text{RSS}}{\sigma^2} = \frac{(n - p)\hat\sigma^2}{\sigma^2} \sim \chi^2_{n-p}, \qquad \text{independent of } \hat{\boldsymbol\beta} .
$$

### Standardized estimates have t distributions

Now combine. $(\hat\beta_j - \beta_j)/(\sigma\sqrt{C_{jj}}) \sim N(0, 1)$ by Theorem 6.4(a), and it is independent of $\text{RSS}/\sigma^2 \sim \chi^2_{n-p}$ by Theorem 6.4(c). Divide the first by the square root of the second over its degrees of freedom; the unknown $\sigma$ cancels:

$$
\hat t_j = \frac{(\hat\beta_j - \beta_j)/(\sigma\sqrt{C_{jj}})}{\sqrt{\dfrac{(n - p)\hat\sigma^2/\sigma^2}{n - p}}} = \frac{\hat\beta_j - \beta_j}{\hat\sigma\sqrt{C_{jj}}} \sim t_{n-p} .
$$

(The slide prints the denominator as $\hat\sigma C_{jj}$; the square root on $C_{jj}$ belongs there, since $\hat\sigma^2C_{jj}$ estimates a variance.) The quantity $\mathrm{se}(\hat\beta_j) = \hat\sigma\sqrt{C_{jj}}$ is the **standard error** of $\hat\beta_j$, the "Std. Error" column of R's coefficient table. Section 6.7 turns this pivot into tests and intervals.

## 6.6 Gauss–Markov, generalized least squares and other criteria

### Best linear unbiased estimation

Normality gave us exact distributions. Without it, is least squares still a good idea? The **Gauss–Markov assumptions** (Lecture 6 slides) ask only for

$$
E(\mathbf{Y} \mid X, \boldsymbol\beta) = X\boldsymbol\beta \quad\text{and}\quad \mathrm{Cov}(\mathbf{Y} \mid X, \boldsymbol\beta) = \sigma^2 I_n \ \text{for some } \sigma^2 > 0 ,
$$

that is, $\mathbf{Y} = X\boldsymbol\beta + \boldsymbol\epsilon$ with $E[\boldsymbol\epsilon] = \mathbf{0}$ and $\mathrm{Cov}[\boldsymbol\epsilon] = \sigma^2 I_n$: errors centred, equally variable and uncorrelated, but of any shape. Suppose we want to estimate a linear combination of the parameters, $\theta = c_1\beta_1 + \cdots + c_p\beta_p + c_{p+1} = \mathbf{c}^{\top}\boldsymbol\beta + c_{p+1}$ with known constants. (A prediction of the response at a new point $\mathbf{x}_0$ is the case $\mathbf{c} = \mathbf{x}_0$; a single coefficient is $\mathbf{c} = \mathbf{e}_j$.) The plug-in estimate $\hat\theta = \mathbf{c}^{\top}\hat{\boldsymbol\beta} + c_{p+1}$ is

- *unbiased*, because $E[\hat{\boldsymbol\beta}] = (X^{\top}X)^{-1}X^{\top}X\boldsymbol\beta = \boldsymbol\beta$ needs only the mean assumption; and
- *linear*, meaning $\hat\theta = \sum_i b_iy_i + c_{p+1}$ with weights $b_i$ that depend on $X$ but not on $\mathbf{y}$: here $\mathbf{b} = X(X^{\top}X)^{-1}\mathbf{c}$.

> **Theorem 6.7 (Gauss–Markov theorem)**
>
> Under the Gauss–Markov assumptions with $X$ of full column rank, $\hat\theta = \mathbf{c}^{\top}\hat{\boldsymbol\beta} + c_{p+1}$ has the smallest variance among all linear unbiased estimators of $\theta = \mathbf{c}^{\top}\boldsymbol\beta + c_{p+1}$. In the slide's words, $\hat\theta$ is **BLUE**, the best linear unbiased estimator.

**Proof.** Any linear estimator has the form $\tilde\theta = \mathbf{b}^{\top}\mathbf{Y} + a$. Its mean is $\mathbf{b}^{\top}X\boldsymbol\beta + a$. For it to equal $\mathbf{c}^{\top}\boldsymbol\beta + c_{p+1}$ for *every* $\boldsymbol\beta$, we need $a = c_{p+1}$ and $X^{\top}\mathbf{b} = \mathbf{c}$ (compare the coefficients of each $\beta_j$). Its variance is $\mathrm{Var}(\mathbf{b}^{\top}\mathbf{Y}) = \mathbf{b}^{\top}(\sigma^2 I_n)\mathbf{b} = \sigma^2\lVert\mathbf{b}\rVert^2$.

The least-squares weights $\mathbf{b}_0 = X(X^{\top}X)^{-1}\mathbf{c}$ satisfy the unbiasedness condition: $X^{\top}\mathbf{b}_0 = \mathbf{c}$. Write any other unbiased choice as $\mathbf{b} = \mathbf{b}_0 + \mathbf{d}$. Then $X^{\top}\mathbf{d} = X^{\top}\mathbf{b} - X^{\top}\mathbf{b}_0 = \mathbf{c} - \mathbf{c} = \mathbf{0}$, and

$$
\lVert\mathbf{b}\rVert^2 = \lVert\mathbf{b}_0\rVert^2 + 2\mathbf{b}_0^{\top}\mathbf{d} + \lVert\mathbf{d}\rVert^2, \qquad \mathbf{b}_0^{\top}\mathbf{d} = \mathbf{c}^{\top}(X^{\top}X)^{-1}X^{\top}\mathbf{d} = 0 .
$$

So $\mathrm{Var}(\tilde\theta) = \sigma^2\lVert\mathbf{b}_0\rVert^2 + \sigma^2\lVert\mathbf{d}\rVert^2 \ge \mathrm{Var}(\hat\theta)$, with equality only when $\mathbf{d} = \mathbf{0}$. ∎

Geometrically, $\mathbf{b}_0$ lies in the column space of $X$ and the allowed perturbations $\mathbf{d}$ are perpendicular to it, so adding them can only lengthen the weight vector. The theorem is powerful because it assumes so little, and limited because "linear" and "unbiased" are restrictions: Section 6.11 introduces biased estimators (ridge regression, principal components regression, the lasso) that give up unbiasedness to reduce variance and can then have smaller *mean squared* error than least squares.

### Generalized least squares

The generalized Gauss–Markov assumptions allow correlated or unequally variable errors: $E[\boldsymbol\epsilon] = \mathbf{0}$ and $E[\boldsymbol\epsilon\boldsymbol\epsilon^{\top}] = \sigma^2\Sigma$, where $\sigma^2$ is an unknown scale and $\Sigma$ is a *known* positive definite $n$ by $n$ matrix giving the relative variances and correlations. The slides' trick is to transform the problem back to one that satisfies the ordinary assumptions. A positive definite symmetric $\Sigma$ has a symmetric positive definite square root $\Sigma^{1/2}$ (take the square roots of its eigenvalues), with inverse $\Sigma^{-1/2}$. Set $\mathbf{Y}^{\ast} = \Sigma^{-1/2}\mathbf{Y}$ and $X^{\ast} = \Sigma^{-1/2}X$. Then

$$
\mathbf{Y}^{\ast} = X^{\ast}\boldsymbol\beta + \boldsymbol\epsilon^{\ast}, \qquad \boldsymbol\epsilon^{\ast} = \Sigma^{-1/2}\boldsymbol\epsilon, \qquad E[\boldsymbol\epsilon^{\ast}(\boldsymbol\epsilon^{\ast})^{\top}] = \Sigma^{-1/2}(\sigma^2\Sigma)\Sigma^{-1/2} = \sigma^2 I_n .
$$

The transformed model satisfies the Gauss–Markov assumptions, so by Theorem 6.7 the BLUE is least squares on the starred data. Using $(X^{\ast})^{\top}X^{\ast} = X^{\top}\Sigma^{-1/2}\Sigma^{-1/2}X = X^{\top}\Sigma^{-1}X$ and $(X^{\ast})^{\top}\mathbf{Y}^{\ast} = X^{\top}\Sigma^{-1}\mathbf{Y}$:

$$
\hat{\boldsymbol\beta}_{\text{GLS}} = \big[(X^{\ast})^{\top}X^{\ast}\big]^{-1}(X^{\ast})^{\top}\mathbf{Y}^{\ast} = (X^{\top}\Sigma^{-1}X)^{-1}X^{\top}\Sigma^{-1}\mathbf{Y} .
$$

In the Lecture 11 video the lecturer describes the effect: generalized least squares down-weights observations with high variance and performs the least-squares computation "in a weighted way". When $\Sigma$ is diagonal, with entries $w_1, \ldots, w_n$, GLS is **weighted least squares**: minimize $\sum_i(y_i - \mathbf{x}_i^{\top}\boldsymbol\beta)^2/w_i$. Exercise 9 works a small case. The lecturer adds that generalized Gauss–Markov methods are the natural setting for time-series regressions, whose errors are often correlated over time.

### Maximum likelihood

Under the normal linear model the joint density of the observations, viewed as a function of the unknown parameters, is the **likelihood**. Because the $y_i$ are independent $N(\mu_i, \sigma^2)$ with $\mu_i = \sum_j\beta_jx_{i,j}$,

$$
L(\boldsymbol\beta, \sigma^2) = \prod_{i=1}^{n}\frac{1}{\sqrt{2\pi\sigma^2}}\,e^{-\frac{(y_i - \mu_i)^2}{2\sigma^2}} = \frac{1}{(2\pi\sigma^2)^{n/2}}\,e^{-\frac{1}{2\sigma^2}(\mathbf{y} - X\boldsymbol\beta)^{\top}(\mathbf{y} - X\boldsymbol\beta)} .
$$

The **maximum-likelihood estimates** are the parameter values that make the observed data most likely. Dropping the constant $-\frac n2\log(2\pi)$, the log-likelihood is

$$
\log L(\boldsymbol\beta, \sigma^2) = -\frac{n}{2}\log(\sigma^2) - \frac{1}{2\sigma^2}Q(\boldsymbol\beta) ,
$$

where $Q$ is exactly the least-squares criterion. For any fixed $\sigma^2$, maximizing over $\boldsymbol\beta$ means minimizing $Q$, so **the OLS estimate is also the ML estimate**. For $\sigma^2$, set the derivative with respect to $\sigma^2$ to zero at $\boldsymbol\beta = \hat{\boldsymbol\beta}$:

$$
-\frac{n}{2}\cdot\frac{1}{\sigma^2} + \frac{1}{2}(\sigma^2)^{-2}Q(\hat{\boldsymbol\beta}) = 0 \quad\Longrightarrow\quad \hat\sigma^2_{\text{ML}} = \frac{Q(\hat{\boldsymbol\beta})}{n} = \frac{\text{RSS}}{n} .
$$

The slide flags it as *biased*: by Theorem 6.5, $E[\hat\sigma^2_{\text{ML}}] = \frac{n - p}{n}\sigma^2 < \sigma^2$. For large $n$ and fixed $p$ the bias is negligible; for $n = 6$, $p = 2$ it is a third.

### Other criteria: M-estimation and quantile regression

The slides then generalize: choose $\hat{\boldsymbol\beta}$ to minimize $Q(\boldsymbol\beta) = \sum_i h(y_i, \mathbf{x}_i, \boldsymbol\beta, \sigma^2)$, where the choice of $h$ defines the estimator.

| estimator | $h(y_i, \mathbf{x}_i, \boldsymbol\beta, \sigma^2)$ | comment |
|---|---|---|
| least squares | $(y_i - \mathbf{x}_i^{\top}\boldsymbol\beta)^2$ | BLUE under Gauss–Markov |
| mean absolute deviation | $\lvert y_i - \mathbf{x}_i^{\top}\boldsymbol\beta\rvert$ | less sensitive to outliers |
| maximum likelihood | $-\log p(y_i \mid \boldsymbol\beta, \mathbf{x}_i, \sigma^2)$ | uses the full error model |
| robust M-estimator | $\chi(y_i - \mathbf{x}_i^{\top}\boldsymbol\beta)$, $\chi$ even and increasing on $(0, \infty)$ | grows slower than a square |
| quantile, level $\tau$ | $\tau\lvert y_i - \mathbf{x}_i^{\top}\boldsymbol\beta\rvert$ if $y_i \ge \mathbf{x}_i^{\top}\boldsymbol\beta$, else $(1 - \tau)\lvert y_i - \mathbf{x}_i^{\top}\boldsymbol\beta\rvert$ | $\tau = 0.5$ gives MAD |

The quantile criterion penalizes points above the fitted line with weight $\tau$ and points below with weight $1 - \tau$, so with $\tau = 0.9$ about 90% of the data end up below the fit: it estimates the conditional 90th percentile, the upper decile. In Lecture 11 the lecturer recalls that this is how one learns that the median of a sample is the best constant under absolute-deviation loss. These criteria lose the closed-form solution and the exact t and F theory, which is why the rest of this chapter stays with least squares under normal errors.

## 6.7 The CAPM as a regression, and t tests

### The model

Chapter 4 (Section 4.11) derived the capital asset pricing model's security market line, $E[\tilde r_i] - r_f = \beta_i(E[\tilde r_m] - r_f)$ with $\beta_i = \mathrm{Cov}(\tilde r_i, \tilde r_m)/\mathrm{Var}(\tilde r_m)$, and noted that $\beta_i$ is a regression slope. The hypothesis-testing notes (18.642, Lecture 8 notes, "Hypothesis Testing in Regression Analysis") fit it to General Electric stock. Let $R_{a,t}$ be the asset's return on day $t$, $R_{f,t}$ the risk-free rate and $R_{m,t}$ the market return. The regression is

$$
R_{a,t} - R_{f,t} = \beta_1 + \beta_2\,(R_{m,t} - R_{f,t}) + \epsilon_t ,
$$

the R call `lm(Ra.RF ~ Mkt.RF)`: asset excess return on market excess return. The slope $\beta_2$ is the stock's beta. Taking expectations, $E[R_a - R_f] = \beta_1 + \beta_2E[R_m - R_f]$, and comparing with the security market line shows that **if the CAPM holds, the intercept $\beta_1$ is zero**. The intercept is often called the stock's *alpha*: a positive alpha would be a return beyond what the stock's market risk earns.

The course's output for GE, with $n = 1676$ daily observations (the residual plot in the notes runs from 2017 to 2023), is

| | Estimate | Std. Error | t value | Pr(>\|t\|) |
|---|---|---|---|---|
| (Intercept) | $-0.0005416$ | $0.0005063$ | $-1.07$ | 0.285 |
| Mkt.RF | $1.0830107$ | $0.0400119$ | $27.07$ | $< 2 \times 10^{-16}$ |

with residual standard error 0.02071 on 1674 degrees of freedom and $R^2 = 0.3044$.

### Reading a coefficient table

The notes explain each column. *Estimate* is $\hat\beta_j$. *Std. Error* is $\mathrm{se}(\hat\beta_j) = \sqrt{[\hat\sigma^2(X^{\top}X)^{-1}]_{jj}}$ with $\hat\sigma^2 = \lVert\hat{\boldsymbol\epsilon}\rVert^2/(n - p)$. *t value* is $\hat\beta_j/\mathrm{se}(\hat\beta_j)$, the number of standard errors the estimate lies from zero, zero being the value that corresponds to dropping the variable. *Pr(>|t|)* is the **P-value** of the test of the null hypothesis $H_0: \beta_j = 0$ against the alternative $H_1: \beta_j \ne 0$.

### Tests and P-values

A hypothesis test asks whether the data are consistent with a specific value $\beta_j^0$ of a coefficient. Under $H_0: \beta_j = \beta_j^0$, Section 6.5 showed that

$$
t = \frac{\hat\beta_j - \beta_j^0}{\mathrm{se}(\hat\beta_j)} \sim t_{n-p} .
$$

Values of $t$ far from zero in either direction are evidence against $H_0$. The **P-value** is the probability, computed assuming $H_0$ is true, of a statistic at least as extreme as the one observed:

$$
\text{P-value} = P\big(\lvert T\rvert \ge \lvert t_{\text{obs}}\rvert\big) = 2\,P(T \ge \lvert t_{\text{obs}}\rvert), \qquad T \sim t_{n-p} .
$$

The notes state the usual conventions: P-values below 0.05 are called *statistically significant* and below 0.01 *highly* significant; the smaller the P-value, the stronger the evidence against $H_0$. Equivalently, a test at level $\alpha$ rejects when $\lvert t_{\text{obs}}\rvert$ exceeds the critical value $t_{n-p,\,1-\alpha/2}$, the point with probability $\alpha/2$ above it.

A P-value is *not* the probability that $H_0$ is true; it is a statement about the data assuming $H_0$. And a large P-value does not prove $H_0$; it says the data cannot rule it out.

### Confidence intervals

Turning the same pivot around gives an interval. Since $P(-t_{n-p,\,0.975} \le (\hat\beta_j - \beta_j)/\mathrm{se}(\hat\beta_j) \le t_{n-p,\,0.975}) = 0.95$, rearranging the inequalities for $\beta_j$ gives the **95% confidence interval**

$$
\hat\beta_j \pm t_{n-p,\,0.975}\;\mathrm{se}(\hat\beta_j) .
$$

The random object is the interval: over repeated samples, 95% of such intervals cover the true $\beta_j$. A value $\beta_j^0$ lies outside the 95% interval exactly when the two-sided test of $\beta_j = \beta_j^0$ rejects at level 0.05.

> **Worked example 6.3: is the six-month beta different from 1?**
>
> Continue Worked example 6.1 ($n = 6$, $p = 2$, $\hat\beta_2 = 59/42 \approx 1.4048$, $\text{RSS} = 55/21$).
>
> *Error variance.* $\hat\sigma^2 = \text{RSS}/(n - p) = (55/21)/4 = 55/84 \approx 0.6548$, so $\hat\sigma \approx 0.8092$.
>
> *Standard errors.* From $(X^{\top}X)^{-1}$, $C_{11} = 4/21$ and $C_{22} = 1/42$. So $\mathrm{se}(\hat\beta_1) = \sqrt{0.6548 \times 4/21} \approx 0.3532$ and $\mathrm{se}(\hat\beta_2) = \sqrt{0.6548/42} \approx 0.1249$. (Check: $C_{22} = 1/S_{xx} = 1/42$.)
>
> *Test of beta = 1.* $t = (1.4048 - 1)/0.1249 \approx 3.242$ on $n - p = 4$ degrees of freedom. The two-sided P-value is $2P(T_4 \ge 3.242) \approx 0.0316$. At level 0.05 we reject $\beta_2 = 1$: this stock appears to carry more market risk than the market itself.
>
> *Test of alpha = 0.* $t = 0.0952/0.3532 \approx 0.270$, P-value $\approx 0.801$. No evidence of a nonzero alpha.
>
> *Confidence interval.* $t_{4,\,0.975} \approx 2.7764$, so the 95% interval for beta is $1.4048 \pm 2.7764 \times 0.1249 = (1.0581, 1.7514)$. It excludes 1, consistent with the test. Notice how wide it is: six observations pin down a beta only very roughly.

The figure shows the test of Worked example 6.3 as areas under the $t_4$ density. The two shaded tails beyond $\pm 2.776$ have total area 0.05 (the rejection region); the observed $t = 3.24$ lies inside the right tail, and the P-value is the total area beyond $\pm 3.24$. Compare the dashed standard normal curve: with only 4 degrees of freedom the $t$ tails are much heavier, which is why the critical value is 2.78 rather than 1.96.

<!-- visual:f6-2 -->

> **Worked example 6.4: testing GE's alpha and beta**
>
> *Alpha.* $t = -0.0005416/0.0005063 \approx -1.070$ with 1674 degrees of freedom; the P-value 0.285 is not small. The notes conclude that the intercept is not significantly different from zero, which supports the hypothesis that GE's pricing is consistent with the CAPM in an efficient market.
>
> *Beta = 0.* $t = 27.07$: overwhelming evidence, as expected, that GE moves with the market.
>
> *Beta = 1.* The more interesting question, the notes say, is whether GE has the same risk premium as the market. In the CAPM a beta of 1 means the same risk premium as the market, and a beta above 1 means more systematic risk; in the Lecture 11 video the lecturer adds that 1 is the average beta across all stocks in the market (the value-weighted average, since the market portfolio itself has beta 1, as in Chapter 4). Test $H_0: \beta_2 = 1$:
>
> $t = (1.0830107 - 1)/0.0400119 \approx 2.0747$, and $P(\lvert T_{1674}\rvert \ge 2.0747) \approx 0.0382$.
>
> So at the 5% level GE's beta is significantly greater than 1, though the estimate 1.083 is numerically close to 1. With 1674 degrees of freedom $t_{1674,\,0.975} \approx 1.9614$, almost the normal value 1.96, and the 95% interval is $1.0830 \pm 1.9614 \times 0.0400 = (1.0045, 1.1615)$, which just excludes 1.
>
> *The same tests as F tests.* The notes repeat both tests with `linearHypothesis()` from R's car package, which reports $F = 1.1441$ (P = 0.2849) for the intercept and $F = 4.3042$ (P = 0.03817) for $\beta_2 = 1$. These are the squares of the t statistics: $(-1.0697)^2 \approx 1.144$ and $2.0747^2 \approx 4.304$, with identical P-values. Section 6.8 explains why.

In Lecture 11 the lecturer runs the same CAPM regression for several hundred S&P 500 stocks with long enough histories. The $R^2$ values range from 0 to 1 and are typically above 0.2, and for almost all stocks the P-value of the test of zero alpha exceeds 0.05: individually, alphas are rarely distinguishable from zero.

## 6.8 Testing a sub-model: the F test

### Hypotheses about several coefficients at once

A t test examines one coefficient. Often the real question involves several. Do the size and value factors add anything to a market model? Do any of the eight prostate covariates matter? Did *both* the intercept and the slope of GE's CAPM regression stay the same? The Lecture 8 notes generalize to null hypotheses of the form

$$
H_0: A\boldsymbol\beta = \mathbf{0},
$$

where $A$ is a known $q$ by $p$ matrix (of rank $q$) and $\mathbf{0}$ is the $q$-vector of zeros. Two special cases cover most uses.

- If $A$ is the single row $\mathbf{e}_j^{\top}$ of the identity, $A\boldsymbol\beta = \beta_j$, and we are back to the single-coefficient test of Section 6.7.
- If $A$ consists of the last $q$ rows of $I_p$, then $A\boldsymbol\beta = (\beta_{p-q+1}, \ldots, \beta_p)$, and $H_0$ says that the last $q$ explanatory variables can be dropped. The null model is a **sub-model** using only the first $p - q$ columns of $X$; call that matrix $X_0$.

A hypothesis with a nonzero value, $A\boldsymbol\beta = \mathbf{a}$ (for example $\beta_2 = 1$), reduces to this case by a shift. Pick any $\boldsymbol\beta^0$ with $A\boldsymbol\beta^0 = \mathbf{a}$ (for $\beta_2 = 1$, the vector with a 1 in place 2 and zeros elsewhere) and set $\mathbf{y}' = \mathbf{y} - X\boldsymbol\beta^0$, $\boldsymbol\beta' = \boldsymbol\beta - \boldsymbol\beta^0$. Then $\mathbf{y}' = X\boldsymbol\beta' + \boldsymbol\epsilon$ is the same model with the same errors, and the hypothesis becomes $A\boldsymbol\beta' = \mathbf{0}$. Because $X\boldsymbol\beta^0$ lies in the column space, the full-model residuals of $\mathbf{y}'$ equal those of $\mathbf{y}$, the estimates change to $\hat{\boldsymbol\beta}' = \hat{\boldsymbol\beta} - \boldsymbol\beta^0$, and the standard errors are unchanged. Everything below therefore applies to $A\boldsymbol\beta = \mathbf{a}$ too, and R's `linearHypothesis()` accepts such constraints directly.

### Fit twice and compare

The recipe in the notes is to compute the least-squares fit twice: once without constraints, giving $\hat{\boldsymbol\beta}$ and the residual sum of squares $\text{RSS} = \lVert\mathbf{y} - X\hat{\boldsymbol\beta}\rVert^2$ of the full model; and once subject to $A\boldsymbol\beta = \mathbf{0}$, giving $\hat{\boldsymbol\beta}_0$ and $\text{RSS}_0 = \lVert\mathbf{y} - X\hat{\boldsymbol\beta}_0\rVert^2$. For the sub-model case, $\hat{\boldsymbol\beta}_0 = \big((X_0^{\top}X_0)^{-1}X_0^{\top}\mathbf{y},\ \mathbf{0}_q\big)$. The constrained fit can never be better, so $\text{RSS}_0 \ge \text{RSS}$. The question is whether the increase is larger than chance would produce. The **F statistic** scales the increase per dropped parameter by the error-variance estimate:

$$
F = \frac{(\text{RSS}_0 - \text{RSS})/q}{\text{RSS}/(n - p)} .
$$

> **Theorem 6.8 (the F test for a sub-model)**
>
> In the normal linear model with $X$ of rank $p$, if $H_0: A\boldsymbol\beta = \mathbf{0}$ is true (with $A$ of rank $q$), then $\text{RSS}/\sigma^2 \sim \chi^2_{n-p}$, $(\text{RSS}_0 - \text{RSS})/\sigma^2 \sim \chi^2_q$ independently of RSS, and therefore $F \sim F_{q,\,n-p}$.

**Proof.** The constrained fitted vectors $X\boldsymbol\beta$ with $A\boldsymbol\beta = \mathbf{0}$ form a subspace $S_0$ of the column space $S$ of $X$, of dimension $p - q$ (the null space of $A$ has dimension $p - q$, and $X$ maps it one-to-one into $S$). Let $H$ project onto $S$ and $H_0$ onto $S_0$. The constrained least-squares fit is the closest point of $S_0$ to $\mathbf{y}$, which is $H_0\mathbf{y}$, so $\text{RSS}_0 = \lVert(I_n - H_0)\mathbf{y}\rVert^2$.

Because $S_0 \subseteq S$, projecting onto $S_0$ after $S$ is the same as projecting onto $S_0$ directly: $H_0H = HH_0 = H_0$. Hence $P = H - H_0$ satisfies $P^{\top} = P$ and $P^2 = H - H_0 - H_0 + H_0 = P$; it is the projection onto the part of $S$ perpendicular to $S_0$, with rank $\mathrm{trace}(H) - \mathrm{trace}(H_0) = p - (p - q) = q$. Also $P(I_n - H) = H - H^2 - H_0 + H_0H = 0$.

Split $(I_n - H_0)\mathbf{y} = (I_n - H)\mathbf{y} + P\mathbf{y}$. The two pieces are perpendicular because $(I_n - H)P = 0$, so by Pythagoras $\text{RSS}_0 = \text{RSS} + \lVert P\mathbf{y}\rVert^2$, that is, $\text{RSS}_0 - \text{RSS} = \lVert P\mathbf{y}\rVert^2$.

Now use $H_0$: under the null hypothesis the true mean $X\boldsymbol\beta$ lies in $S_0$, so $PX\boldsymbol\beta = X\boldsymbol\beta - X\boldsymbol\beta = \mathbf{0}$ and $P\mathbf{y} = P\boldsymbol\epsilon$. Likewise $(I_n - H)\mathbf{y} = (I_n - H)\boldsymbol\epsilon$. Lemma 6.6 with the projections $P$ (rank $q$) and $I_n - H$ (rank $n - p$), whose product is zero, gives the two independent chi-squares, and the definition of the F distribution finishes the proof. ∎

The proof shows what F measures: the squared length of the part of the fit that the extra parameters add, per parameter, compared with the squared length of the noise, per degree of freedom. If the extra variables are irrelevant, both are estimates of $\sigma^2$ and $F$ is near 1. Large values of $F$ are evidence against $H_0$, and the P-value is $P(F_{q,\,n-p} \ge F_{\text{obs}})$.

(The Lecture 6 slide gives the denominator degrees of freedom as $n - k$, where $k$ is the number of columns kept; the Lecture 8 notes give the correct $n - p$, the residual degrees of freedom of the full model, as the theorem shows.)

### F in terms of R-squared, and the overall F test

When both models contain an intercept they have the same TSS, and $\text{RSS} = \text{TSS}(1 - R^2)$. Dividing the numerator and denominator of $F$ by TSS:

$$
F = \frac{(R^2 - R_0^2)/q}{(1 - R^2)/(n - p)} .
$$

The most common case is the **overall F test** printed at the bottom of every R summary: the sub-model is the intercept alone ($R_0^2 = 0$, $q = p - 1$), and $H_0$ says none of the explanatory variables matters. For the prostate regression, $F = (0.6298/8)/(0.3702/63) \approx 13.40$ on 8 and 63 degrees of freedom, matching R's "F-statistic: 13.4 on 8 and 63 DF". For GE's CAPM regression the overall F is $732.6$ on 1 and 1674 degrees of freedom, and $27.07^2 \approx 732.8$: with one explanatory variable the overall F is the square of the slope's t statistic.

That last observation is general. When $q = 1$ and the hypothesis is $\beta_j = \beta_j^0$, $F = t^2$ for the corresponding t statistic $t = (\hat\beta_j - \beta_j^0)/\mathrm{se}(\hat\beta_j)$ (Exercise 12 proves the case $\beta_j^0 = 0$; the shift described above reduces any $\beta_j^0$ to it), and the F test and the two-sided t test give the same P-value, because $T^2 \sim F_{1,\,n-p}$ when $T \sim t_{n-p}$. The lecturer makes this point in Lecture 11; it is why the car package's F tests in Worked example 6.4 reproduced the t tests exactly. For a single coefficient the notes recommend reporting the t statistic, which also carries the sign.

> **Worked example 6.5: do size and value add to the market?**
>
> Eight months of excess returns (percent) for a fund, the market (MKT) and two long-short factor portfolios, a size factor (SMB, small minus big) and a value factor (HML, high minus low book-to-market):
>
> | month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
> |---|---|---|---|---|---|---|---|---|
> | fund $y$ | 3 | $-1$ | 3 | 2 | $-1$ | 4 | 0 | $-2$ |
> | MKT | 2 | $-1$ | 3 | 0 | $-2$ | 4 | 1 | $-3$ |
> | SMB | 1 | 0 | $-1$ | 2 | 1 | $-2$ | 0 | 1 |
> | HML | 0 | 1 | 1 | $-1$ | 2 | 0 | $-2$ | 1 |
>
> *Full model* ($p = 4$: intercept, MKT, SMB, HML). Solving the normal equations, $\hat{\boldsymbol\beta} \approx (0.0913, 1.2219, 0.8269, 0.3642)$ with $\text{RSS} \approx 1.6410$ on $n - p = 4$ degrees of freedom, $\hat\sigma^2 \approx 0.4103$.
>
> *Sub-model* (intercept and MKT only). $X_0^{\top}X_0 = \begin{bmatrix} 8 & 4\\ 4 & 44\end{bmatrix}$ and $X_0^{\top}\mathbf{y} = (8, 40)$, so $\hat{\boldsymbol\beta}_0 = \frac{1}{336}\begin{bmatrix} 44 & -4\\ -4 & 8\end{bmatrix}\begin{bmatrix} 8\\ 40\end{bmatrix} = (4/7, 6/7) \approx (0.5714, 0.8571)$, and $\text{RSS}_0 = 36/7 \approx 5.1429$.
>
> *F statistic.* $q = 2$ restrictions ($\beta_{\text{SMB}} = \beta_{\text{HML}} = 0$):
>
> $F = \dfrac{(5.1429 - 1.6410)/2}{1.6410/4} = \dfrac{1.7509}{0.4103} \approx 4.268$.
>
> *Check with R-squared.* $\text{TSS} = 36$, so $R^2 = 1 - 1.6410/36 \approx 0.9544$ and $R_0^2 = 1 - 5.1429/36 = 6/7 \approx 0.8571$; $F = (0.0973/2)/(0.0456/4) \approx 4.268$.
>
> *Decision.* The 5% critical value of $F_{2,4}$ is 6.944 and the P-value is $P(F_{2,4} \ge 4.268) \approx 0.102$. We cannot reject the hypothesis that neither factor matters.
>
> *A surprise.* In the full model the individual t statistics are 2.891 for SMB (P $\approx 0.045$) and 1.622 for HML (P $\approx 0.180$). So SMB alone looks significant at 5%, yet the joint test does not reject. There is no contradiction: the joint test spreads its attention over two directions, and one moderately large t statistic among two is not unusual under $H_0$. Testing many coefficients one at a time and reporting the smallest P-value overstates the evidence, which is exactly what a joint F test guards against.

## 6.9 Testing for model change between periods

### Two periods, two parameter vectors

A regression fitted to time-series data quietly assumes the relationship was the same throughout. The Lecture 8 notes ask how to test that. Order the $n$ cases in time, let period A be cases $1, \ldots, n_A$ and period B cases $n_A + 1, \ldots, n$, with $n_B = n - n_A$, and partition the data accordingly. Suppose the parameters may differ between periods:

$$
\mathbf{y}_A = X_A\boldsymbol\beta + \boldsymbol\epsilon_A, \qquad \mathbf{y}_B = X_B\boldsymbol\gamma + \boldsymbol\epsilon_B ,
$$

where $\boldsymbol\epsilon_A \sim N_{n_A}(\mathbf{0}, \sigma^2 I)$ and $\boldsymbol\epsilon_B \sim N_{n_B}(\mathbf{0}, \sigma^2 I)$ are independent with the *same* $\sigma^2$. We test $H_0: \boldsymbol\beta = \boldsymbol\gamma$ (no change) against $H_1: \boldsymbol\beta \ne \boldsymbol\gamma$. (In econometrics this is usually called the Chow test, after Gregory Chow; the course does not use the name.)

### Approach 1: separate regressions for each period

Unconstrained, the model is one big regression with a block-diagonal design:

$$
\begin{bmatrix}\mathbf{y}_A\\ \mathbf{y}_B\end{bmatrix} = \begin{bmatrix} X_A & 0\\ 0 & X_B\end{bmatrix}\begin{bmatrix}\boldsymbol\beta\\ \boldsymbol\gamma\end{bmatrix} + \begin{bmatrix}\boldsymbol\epsilon_A\\ \boldsymbol\epsilon_B\end{bmatrix} = X_{\ast}\boldsymbol\beta_{\ast} + \boldsymbol\epsilon .
$$

Because $X_{\ast}^{\top}X_{\ast} = \begin{bmatrix} X_A^{\top}X_A & 0\\ 0 & X_B^{\top}X_B\end{bmatrix}$ is block diagonal, its inverse is block diagonal too, and the least-squares estimate splits into $\hat{\boldsymbol\beta} = (X_A^{\top}X_A)^{-1}X_A^{\top}\mathbf{y}_A$ and $\hat{\boldsymbol\gamma} = (X_B^{\top}X_B)^{-1}X_B^{\top}\mathbf{y}_B$: separate least-squares fits to the two periods. The residual sum of squares is $\text{RSS} = \text{RSS}_A + \text{RSS}_B$. The design has $2p$ columns, so its residual degrees of freedom are $n - 2p$. (This requires $X_{\ast}$ to have full column rank $2p$, that is, $X_A$ and $X_B$ must each have full column rank $p$; in particular each period needs at least $p$ cases.)

Under the constraint $\boldsymbol\gamma = \boldsymbol\beta$ the model collapses to the pooled regression $\mathbf{y} = X\boldsymbol\beta + \boldsymbol\epsilon$ with $X = \begin{bmatrix} X_A\\ X_B\end{bmatrix}$, and $\text{RSS}_0$ is the residual sum of squares of one regression on all the data. The hypothesis imposes $q = p$ restrictions, so by Theorem 6.8

$$
F = \frac{(\text{RSS}_0 - \text{RSS})/p}{\text{RSS}/(n - 2p)} \sim F_{p,\,n-2p} \quad\text{under } H_0 .
$$

(The notes print the denominator of this Approach 1 statistic as $\text{RSS}/(n - p)$ but then state, correctly, that the denominator degrees of freedom are $n - 2p$ and that $\text{RSS}/\sigma^2 \sim \chi^2_{n-2p}$; the version above is the consistent one, and it is the one the notes use for Approach 2.)

### Approach 2: parametrize the change

Instead of a separate vector $\boldsymbol\gamma$, write period B's parameters as period A's plus a change, $\boldsymbol\delta = \boldsymbol\gamma - \boldsymbol\beta$:

$$
\begin{bmatrix}\mathbf{y}_A\\ \mathbf{y}_B\end{bmatrix} = \begin{bmatrix} X_A & 0\\ X_B & X_B\end{bmatrix}\begin{bmatrix}\boldsymbol\beta\\ \boldsymbol\delta\end{bmatrix} + \boldsymbol\epsilon = X_{\ast\ast}\boldsymbol\beta_{\ast\ast} + \boldsymbol\epsilon .
$$

Now no change means $H_0: \boldsymbol\delta = \mathbf{0}$, which is exactly a sub-model hypothesis of Section 6.8 (drop the last $p$ columns). The F statistic is the same formula with $p$ and $n - 2p$ degrees of freedom.

Why do the two approaches agree? The columns of $X_{\ast\ast}$ are combinations of the columns of $X_{\ast}$ and vice versa: $\begin{bmatrix} X_A\\ X_B\end{bmatrix} = \begin{bmatrix} X_A\\ 0\end{bmatrix} + \begin{bmatrix} 0\\ X_B\end{bmatrix}$ and $\begin{bmatrix} 0\\ X_B\end{bmatrix}$ appears in both. So the two designs have the same column space, the same projection $H$, the same fitted values and the same RSS. Only the labels of the coefficients change: $\hat{\boldsymbol\delta} = \hat{\boldsymbol\gamma} - \hat{\boldsymbol\beta}$. The advantage of Approach 2 is practical: one regression fits everything, and its coefficient table reports the change $\hat{\boldsymbol\delta}$ directly, with standard errors and t statistics for each component.

In software the Approach 2 design is built with an **indicator variable** $d_i = 1$ for cases in period B and $0$ in period A. For a simple regression with intercept, the four columns are $1$, $x_i$, $d_i$ and $d_ix_i$, the "interactions" of the indicator with every variable of the simple model. In period A rows the last two columns are zero; in period B rows they repeat the first two, just as the notes show by printing the first and last rows of the design matrix.

> **Worked example 6.6: a change test with eight observations**
>
> Four observations in each period:
>
> | | period A | | | | period B | | | |
> |---|---|---|---|---|---|---|---|---|
> | $x$ | $-2$ | 0 | 1 | 3 | $-1$ | 1 | 2 | 4 |
> | $y$ | $-3$ | 0 | 1 | 2 | $-1$ | 2 | 4 | 7 |
>
> *Period A.* $X_A^{\top}X_A = \begin{bmatrix} 4 & 2\\ 2 & 14\end{bmatrix}$, $X_A^{\top}\mathbf{y}_A = (0, 13)$, determinant 52, so $\hat{\boldsymbol\beta} = \frac{1}{52}(14 \cdot 0 - 2 \cdot 13,\ -2 \cdot 0 + 4 \cdot 13) = (-0.5, 1)$. Fitted values $(-2.5, -0.5, 0.5, 2.5)$, residuals $(-0.5, 0.5, 0.5, -0.5)$, $\text{RSS}_A = 1$.
>
> *Period B.* $X_B^{\top}X_B = \begin{bmatrix} 4 & 6\\ 6 & 22\end{bmatrix}$, $X_B^{\top}\mathbf{y}_B = (12, 39)$, determinant 52, so $\hat{\boldsymbol\gamma} = \frac{1}{52}(22 \cdot 12 - 6 \cdot 39,\ -6 \cdot 12 + 4 \cdot 39) = (30/52, 84/52) \approx (0.5769, 1.6154)$, and $\text{RSS}_B = 1/13 \approx 0.0769$.
>
> *Unconstrained.* $\text{RSS} = 1 + 1/13 = 14/13 \approx 1.0769$ on $n - 2p = 8 - 4 = 4$ degrees of freedom.
>
> *Pooled.* $X^{\top}X = \begin{bmatrix} 8 & 8\\ 8 & 36\end{bmatrix}$, $X^{\top}\mathbf{y} = (12, 52)$, determinant 224, $\hat{\boldsymbol\beta}_{\text{pooled}} = \frac{1}{224}(36 \cdot 12 - 8 \cdot 52,\ -8 \cdot 12 + 8 \cdot 52) = (1/14, 10/7) \approx (0.0714, 1.4286)$, and $\text{RSS}_0 = 62/7 \approx 8.8571$.
>
> *F statistic.* $F = \dfrac{(8.8571 - 1.0769)/2}{1.0769/4} = \dfrac{3.8901}{0.2692} \approx 14.449$, with P-value $P(F_{2,4} \ge 14.449) \approx 0.0148$. At the 5% level we reject "no change".
>
> *Approach 2 check.* Regressing $y$ on $1, x, d, dx$ gives coefficients $(-0.5, 1, 1.0769, 0.6154)$ with the same RSS $= 1.0769$. The last two are $\hat{\boldsymbol\delta} = \hat{\boldsymbol\gamma} - \hat{\boldsymbol\beta} = (0.5769 + 0.5, 1.6154 - 1)$, as the column-space argument predicts.

The figure compares the two F statistics we have computed, both on 2 and 4 degrees of freedom, against the $F_{2,4}$ density. Notice how long the right tail of $F_{2,4}$ is: the 5% critical value is 6.94, far above the average value of about 2 that the distribution has with 4 denominator degrees of freedom. The factor test's 4.27 falls short of the critical value; the change test's 14.45 lies well beyond it.

<!-- visual:f6-3 -->

You can experiment with the change test yourself. In the interactive below, the eight points of Worked example 6.6 can be dragged, and the split between periods can be moved. Watch how the F statistic responds when you make the two periods' slopes more alike, and how a single point near the split can switch the decision.

<!-- visual:i6-2 -->

### Did GE's CAPM change?

The notes apply Approach 2 to GE's CAPM regression of Section 6.7. To choose the split they look at the residuals of the full-sample fit. Since $\mathrm{Cov}(\hat{\boldsymbol\epsilon}) = \sigma^2(I_n - H)$ (Theorem 6.4), residuals at different cases have different variances $\sigma^2(1 - h_{ii})$, so they first compute **standardized residuals** $\hat\epsilon_i/\sqrt{1 - h_{ii}}$ (R: `residuals / sqrt(1 - hatvalues)`), which have equal variance under the model. Then they plot the *cumulative sum* of the standardized residuals over time. If the model were right, residuals would show no pattern and the cumulative sum would wander like a random walk around zero. Instead it drifts steadily downward until late 2018 (the residuals tend to be negative) and then rises (they tend to be positive). The notes take day 500 of the sample, 2018-12-27, as the split: period A is the first 500 days, period B the remaining 1176.

The notes add the indicator `ind.periodB` (1 after 2018-12-27, 0 before) and its product with `Mkt.RF` as two new columns, and fit the four-column Approach 2 regression (R's formula syntax can request "the full interaction" of the two variables in one term, with the same result):

| | Estimate | Std. Error | t value | Pr(>\|t\|) |
|---|---|---|---|---|
| (Intercept) | $-0.0028814$ | $0.0009222$ | $-3.125$ | 0.00181 |
| Mkt.RF | $0.7739096$ | $0.1102764$ | $7.018$ | $3.26 \times 10^{-12}$ |
| ind.periodB | $0.0033432$ | $0.0011010$ | $3.036$ | 0.00243 |
| Mkt.RF:ind.periodB | $0.3537436$ | $0.1182531$ | $2.991$ | 0.00282 |

with residual standard error 0.02061 on 1672 degrees of freedom. The coefficient of `ind.periodB` is the change in intercept and that of the interaction is the change in slope.

> **Worked example 6.7: GE's two regimes**
>
> *Period parameters.* Period A: alpha $\hat\beta_1 = -0.0028814$ per day and beta $\hat\beta_2 = 0.7739$. Period B: alpha $-0.0028814 + 0.0033432 = 0.0004618$ and beta $0.7739096 + 0.3537436 = 1.1276532$. The lecturer summarizes it in Lecture 11: the alpha changes from negative to positive, and the beta from 0.773 to 0.773 plus 0.3537.
>
> *Scale of the alphas.* A daily alpha of $-0.29\%$ is enormous: over about 252 trading days it adds up to roughly $-0.0028814 \times 252 \approx -0.73$ in log-return terms (author's illustration, treating daily excess returns as additive). Period B's $0.0004618 \times 252 \approx 0.12$ is modest by comparison.
>
> *The F test.* The R function `anova(lmfit0, lmfit0a)` compares the pooled model ($\text{RSS}_0 = 0.71819$, 1674 df) with the two-period model ($\text{RSS} = 0.71020$, 1672 df). The difference has $q = 2$ degrees of freedom and sum of squares 0.0079821, so
>
> $F = \dfrac{0.0079821/2}{0.71020/1672} = \dfrac{0.00399105}{0.00042476} \approx 9.396$,
>
> matching the printed 9.3959, with P-value $P(F_{2,1672} \ge 9.396) \approx 8.75 \times 10^{-5}$. (Using the rounded RSS values $0.71819 - 0.71020 = 0.00799$ gives 9.405; the printed sum of squares is more precise.) The 5% critical value of $F_{2,1672}$ is about 3.00. The notes conclude that there is sufficient evidence to reject the hypothesis that the same model applies to both periods; `linearHypothesis(lmfit0a, c("ind.periodB = 0", "Mkt.RF:ind.periodB = 0"))` gives the identical F and P-value.
>
> *Individual changes.* The slope change alone has $t = 2.991$ (P = 0.00282) and the intercept change $t = 3.036$ (P = 0.00243), so each component changed significantly too.

The figure draws the three fitted CAPM lines over a typical range of daily market excess returns: the pooled line, period A's flatter line with negative intercept and period B's steeper line. The pooled beta of 1.083 is a compromise between two regimes that it describes poorly.

<!-- visual:f6-4 -->

### What the test does not tell you

The notes close with "open issues", and they matter here.

- *Unequal variances.* The F test assumes the same $\sigma^2$ in both periods. If the error variance changed too, the notes say the F test is no longer appropriate; a generalized likelihood-ratio test, which estimates each period's variance by maximum likelihood, should be used (a topic of 18.650 and 18.655).
- *Dependent errors.* If the errors are correlated over time, the distribution theory fails. The notes list tests of independence: the Durbin–Watson test, the Ljung–Box portmanteau test, the turning-point and difference-sign tests, and the McLeod–Li test for non-linear dependence. These belong to the time-series chapters.
- *Non-normal errors.* With large samples the least-squares estimates are still approximately multivariate normal, and F tests are replaced by chi-square tests.
- *Choosing the split from the data.* The lecturer says in Lecture 11 that he chose the split "subjectively", from the cumulative residual plot. *Beyond the course:* choosing the split where the residuals look most different and then testing at that split makes the test reject more often than its nominal level, because we have searched over many possible splits. Tests that account for an unknown break date exist (they compare the maximum of the F statistics over candidate splits with its own null distribution), but they are outside this course. The GE P-value of $9 \times 10^{-5}$ is small enough that the conclusion is unlikely to be an artefact, but borderline cases deserve caution.

The lecturer's broader lesson in Lecture 11 is that CAPM regressions should not be expected to hold over very long periods, which leads to fitting them on rolling windows and to the new question of how long the window should be.

## 6.10 Polynomial and Fourier fits of a high-yield spread

### The spread

The course's second pair of Lecture 6 handouts plots a credit spread: **Moody's Baa corporate bond yield minus the 10-year US Treasury yield**, over roughly 2010 to 2016, with values between about 2 and 3.5 percentage points. Baa is the lowest investment-grade rating, and the lecturer explains the spread's meaning in the Lecture 6 video: lower-rated companies have to pay lenders more interest than the government does, and that excess rate moves over time. The handouts fit the series with regressions on functions of time, and they make a point about what "linear model" allows and what a good fit means.

Let $t_i$ be the date of observation $i$ and $s_i$ the spread. All the fits below are linear regressions: only the explanatory columns change.

### Polynomial fits

The polynomial of degree $d$ uses the columns $1, t, t^2, \ldots, t^d$:

$$
s_i = \beta_0 + \beta_1 t_i + \beta_2 t_i^2 + \cdots + \beta_d t_i^d + \epsilon_i .
$$

The handout adds terms one at a time, from the constant (degree 0) through linear, quadratic and on to an 8th-order polynomial. Three facts govern what you see.

*Nested models.* The degree-$d$ design is the degree-$(d - 1)$ design plus one column, so its column space is larger and RSS cannot increase. $R^2$ climbs with every degree. Whether the new term is *worth* adding is the sub-model question of Section 6.8 with $q = 1$: $F = (\text{RSS}_{d-1} - \text{RSS}_d)/(\text{RSS}_d/(n - d - 1))$. The lecturer's comment in the Lecture 6 video is that with a high enough order a polynomial can match any smooth curve, so a good fit is no surprise, and asks: do we expect the spread to follow a high-order polynomial? "Probably not." Polynomials also behave badly at the ends of the data and beyond them, so they are poor for extrapolation.

*Conditioning.* If $t$ is measured in years (2010, 2011, ...), the columns $t^7$ and $t^8$ are huge and almost proportional to each other, and $X^{\top}X$ is numerically close to singular. The cure is to rescale time first, for example $u = 2(t - t_{\min})/(t_{\max} - t_{\min}) - 1 \in [-1, 1]$. Rescaling changes the coefficients but not the column space for a given degree (each $u^k$ is a polynomial of degree $k$ in $t$), so fitted values, RSS and $R^2$ are unchanged.

*Interpretation.* Individual polynomial coefficients have no economic meaning; only the fitted curve does.

### Fourier fits

The Fourier handout uses waves instead of powers. With a base period $T$ (a natural choice is the span of the data), the $K$-cycle Fourier model is

$$
s_i = \beta_0 + \sum_{j=1}^{K}\Big[a_j\cos\Big(\frac{2\pi j t_i}{T}\Big) + b_j\sin\Big(\frac{2\pi j t_i}{T}\Big)\Big] + \epsilon_i ,
$$

with $2K + 1$ coefficients. The handout's plots go from the constant through 1-, 2-, 3- and 4-cycle fits. The lecturer notes that adding terms lets the fit follow higher-frequency variation, and that the example shows how frequency analysis can be useful for financial series.

Fourier columns have a property polynomials lack. Suppose the observations are equally spaced and cover exactly one base period: $t_i = iT/N$ for $i = 0, 1, \ldots, N - 1$. Then the columns are mutually orthogonal.

> **Theorem 6.9 (orthogonality of sampled sines and cosines)**
>
> For integers $N \ge 1$ and $m$ not a multiple of $N$, $\sum_{i=0}^{N-1}e^{2\pi\mathrm{i}\,mi/N} = 0$. Consequently, for $1 \le j, k < N/2$: $\sum_i\cos(2\pi ji/N)\cos(2\pi ki/N) = \sum_i\sin(2\pi ji/N)\sin(2\pi ki/N) = \frac N2$ if $j = k$ and 0 otherwise; $\sum_i\cos(2\pi ji/N)\sin(2\pi ki/N) = 0$ for all such $j, k$; and each of these columns is orthogonal to the constant column.

**Proof.** Let $\omega = e^{2\pi\mathrm{i}\,m/N}$ (here $\mathrm{i}$ is the imaginary unit). Since $m$ is not a multiple of $N$, $\omega \ne 1$, while $\omega^N = e^{2\pi\mathrm{i}\,m} = 1$. The geometric sum is $\sum_{i=0}^{N-1}\omega^i = (\omega^N - 1)/(\omega - 1) = 0$. Its real and imaginary parts give $\sum_i\cos(2\pi mi/N) = 0$ and $\sum_i\sin(2\pi mi/N) = 0$. Now use the product formulas, for example $\cos A\cos B = \frac12[\cos(A - B) + \cos(A + B)]$. With $A = 2\pi ji/N$ and $B = 2\pi ki/N$, the sum over $i$ involves $m = j - k$ and $m = j + k$. For $1 \le j, k < N/2$, $j + k$ lies strictly between 0 and $N$, so it is never a multiple of $N$, and its sum vanishes. The difference $j - k$ is a multiple of $N$ only when $j = k$, in which case $\cos 0 = 1$ summed $N$ times gives $N$, halved to $N/2$. The sine-sine case uses $\sin A\sin B = \frac12[\cos(A - B) - \cos(A + B)]$ and the cosine-sine case $\cos A\sin B = \frac12[\sin(A + B) - \sin(A - B)]$, whose sums vanish in every case, since the sine sum is zero even when $m = 0$. Orthogonality to the constant column is the case of a single cosine or sine sum with $m = j$. ∎

So $X^{\top}X$ is diagonal, $\mathrm{diag}(N, N/2, \ldots, N/2)$, and the normal equations decouple: each coefficient is a separate dot product,

$$
\hat\beta_0 = \frac{1}{N}\sum_i s_i, \qquad \hat a_j = \frac{2}{N}\sum_i s_i\cos\Big(\frac{2\pi ji}{N}\Big), \qquad \hat b_j = \frac{2}{N}\sum_i s_i\sin\Big(\frac{2\pi ji}{N}\Big) .
$$

Adding a frequency does not change the coefficients already fitted, and each pair's contribution to the explained sum of squares is $\frac N2(\hat a_j^2 + \hat b_j^2)$. These are the discrete Fourier coefficients, and the regression view explains why the discrete Fourier transform is a least-squares fit. The price is periodicity: every Fourier fit returns to its starting value after one period, so a series that trends from start to end is fitted poorly near both ends unless many terms are used.

### Explore the two bases

The interactive below fits polynomials or Fourier series to a synthetic spread series built for this book (84 monthly values, a mild downward trend plus two waves plus small irregular noise; the course's actual data are not reproduced here). Choose the basis and the number of terms, and watch $R^2$, adjusted $R^2$ and the F statistic for the last term added. With the default settings, the cubic polynomial reaches $R^2 = 0.8989$ and the 2-cycle Fourier fit $R^2 = 0.9678$, with only one more coefficient. Try the polynomial at degrees 6, 7 and 8: degree 7 adds almost nothing (its F statistic is about 0.11), a reminder that $R^2$ always creeps up while the evidence for each new term may be nil.

<!-- visual:i6-1 -->

### The surprise: regression on the past

The lecturer's punchline in the Lecture 6 video concerns a third kind of regression, a time-series **autoregression** in which the explanatory variable is the previous value of the series itself:

$$
s_t = \beta_1 + \beta_2 s_{t-1} + \epsilon_t .
$$

This says the spread tomorrow is the spread today, or very close to it. On the real spread series the fitted curve lies almost exactly on the data, with a multiple $R^2$ of 0.995, and the lecturer concludes that historical values of a time series can be very powerful in predicting future values. (On the synthetic series of the interactive, the same regression gives $\hat\beta_2 \approx 0.966$ and $R^2 \approx 0.942$.)

> **Warning: a high R-squared in levels**
>
> *Beyond the course.* A near-perfect $R^2$ for an autoregression in levels mostly measures persistence: a series that moves slowly is well predicted by its last value. It says little about predicting the *change* $s_t - s_{t-1}$, which is what a trader needs. Regressing the change on the past is the honest test, and its $R^2$ is usually far smaller. Autoregressive models and their properties are developed in the time-series chapters.

## 6.11 Case study: a sector ETF regressed on index ETFs

### The data and the question

We now return to the question of Section 6.1 with the course's ETF case study (Lecture 6, "ETF Case Study", an R Markdown document distributed with its code). The study downloads daily adjusted closing prices from Yahoo Finance (2000 to September 2024) for thirteen SPDR and index funds: the nine sector funds XLB, XLV, XLP, XLY, XLE, XLF, XLI, XLK, XLU and the four index funds SPY, MDY, QQQ, DIA. It converts them to weekly log returns and analyses the period 2013 to 2024, giving $n = 612$ weeks. The response is the consumer-staples fund XLP; the code is written so that one line switches it to technology (XLK) or industrials (XLI).

In the Lecture 11 video the lecturer explains the financial motivation: you might want to invest in consumer staples but be hedged against the market, so that a major market drop hurts less; the same idea underlies research on *hedge fund replication*, where a fund's returns are mimicked by index positions. The regression coefficients are the hedge ratios.

The summary statistics (annualized by multiplying the weekly mean by 52 and the weekly standard deviation by $\sqrt{52}$) are:

| | XLP | SPY | MDY | QQQ | DIA |
|---|---|---|---|---|---|
| annual mean | 0.100 | 0.137 | 0.109 | 0.181 | 0.121 |
| annual volatility | 0.137 | 0.161 | 0.196 | 0.189 | 0.163 |
| correlation with XLP | 1 | 0.753 | 0.655 | 0.624 | 0.777 |

The four index funds are very highly correlated with each other: SPY with DIA 0.954, SPY with QQQ 0.918, SPY with MDY 0.918, and the lowest pair, MDY with QQQ, still 0.769. They all largely measure the same thing, the US stock market.

### The least-squares fit

The regression of XLP on the four index returns gives:

| | Estimate | Std. Error | t value | Pr(>\|t\|) |
|---|---|---|---|---|
| (Intercept) | 0.0002070 | 0.0004662 | 0.444 | 0.657 |
| SPY | 1.0069903 | 0.1632673 | 6.168 | $1.27 \times 10^{-9}$ |
| MDY | $-0.3683498$ | 0.0483853 | $-7.613$ | $1.03 \times 10^{-13}$ |
| QQQ | $-0.3142920$ | 0.0640313 | $-4.908$ | $1.18 \times 10^{-6}$ |
| DIA | 0.3995081 | 0.0908524 | 4.397 | $1.29 \times 10^{-5}$ |

with residual standard error 0.01141 on 607 degrees of freedom, $R^2 = 0.6418$, adjusted $R^2 = 0.6394$, and an overall F of 271.9 on 4 and 607 degrees of freedom. Check the last two with Section 6.4 and 6.8: $R^2_{\text{adj}} = 1 - 0.3582 \times 611/607 \approx 0.6394$ and $F = (0.6418/4)/(0.3582/607) \approx 271.9$.

How should we read the coefficients? Not one at a time, as if each were a separate effect. The negative coefficients on MDY and QQQ do not say that staples move *against* mid-caps and tech; XLP's correlations with both are positive. They say that *holding SPY and DIA fixed*, weeks in which mid-caps and tech did better were weeks in which staples did relatively worse: staples tilt toward large, old-economy companies (DIA) and away from growth. With columns this correlated, many quite different coefficient vectors give almost the same fitted values, which is why the standard errors are as large as they are relative to the typical index move.

*The hedge.* Holding \$1 of XLP and shorting \$1.007 of SPY and \$0.400 of DIA while buying \$0.368 of MDY and \$0.314 of QQQ leaves, week by week, the intercept plus the residual. Its weekly volatility is the residual standard error 0.01141, about $0.01141 \times \sqrt{52} \approx 0.0823$ per year, compared with XLP's own 0.137. Equivalently, $\sqrt{1 - R^2} = \sqrt{0.3582} \approx 0.598$ of XLP's volatility remains. (This is an in-sample calculation: a hedge fitted on 2013 to 2024 and evaluated on the same data flatters itself.)

### Diagnostics

Step 4 of the model-fitting loop is to check the assumptions. The slides list R tools from the stats and car packages: `hatvalues()` for leverages, `rstudent()` for **studentized residuals** (each residual divided by an estimate of its own standard deviation $\hat\sigma_{(i)}\sqrt{1 - h_{ii}}$, where $\hat\sigma_{(i)}$ is computed with case $i$ left out), `cooks.distance()` for **Cook's distance** (how far $\hat{\boldsymbol\beta}$ moves, in the metric of $X^{\top}X$, when case $i$ is deleted: $D_i = (\hat{\boldsymbol\beta} - \hat{\boldsymbol\beta}_{(i)})^{\top}X^{\top}X(\hat{\boldsymbol\beta} - \hat{\boldsymbol\beta}_{(i)})/(p\hat\sigma^2)$), `qqPlot()` for a normal quantile plot of studentized residuals, `influencePlot()` (studentized residuals against hat values, with circle areas proportional to Cook's distance), `leveragePlots()` (added-variable plots), `residualPlots()` (residuals against each predictor with curvature tests) and `durbinWatsonTest()` for autocorrelation. The Lecture 8 video walks through these plots for the prostate data, and the lecturer explains that the hat values matter because cases with high leverage can dominate the fit.

For the ETF regression, `residualPlots()` reports curvature tests (each adds the square of one predictor to the model and tests its coefficient) with statistics $-2.25$ (SPY), $-2.28$ (MDY), $-2.03$ (QQQ), $-2.35$ (DIA) and Tukey's test for curvature in the fitted values $-2.20$ (P = 0.028). All are significant at 5%: there is mild evidence that the relationship is not exactly linear. Weekly returns also have heavy tails (the most negative residual, $-0.0639$, is about 5.6 residual standard deviations below zero, an event a normal model would essentially never produce in 612 weeks), so the normal-theory P-values are approximations.

### Standardized explanatory variables

The case study refits the model with each index return replaced by its **z-score**, $z_{ij} = (x_{ij} - \bar x_j)/s_j$, where $s_j$ is the sample standard deviation of column $j$. (The prostate example in the Lecture 6 slides does the same, to fix what the slide calls the "issue" of the scale of the parameter estimates.) The output:

| | Estimate | Std. Error | t value |
|---|---|---|---|
| (Intercept) | 0.0019266 | 0.0004614 | 4.175 |
| SPY | 0.0224507 | 0.0036400 | 6.168 |
| MDY | $-0.0100001$ | 0.0013136 | $-7.613$ |
| QQQ | $-0.0082541$ | 0.0016816 | $-4.908$ |
| DIA | 0.0090240 | 0.0020522 | 4.397 |

and the case study notes that "the two regressions have identical results for t-stats, R-Square". Why?

The standardized design is $X_z = XG$ for an invertible $(p \times p)$ matrix $G$: the intercept column stays, and each other column is shifted by a multiple of the intercept column and divided by $s_j$. Right-multiplying by an invertible matrix does not change the column space, so the hat matrix, fitted values, residuals, RSS, $R^2$ and F are all unchanged. The coefficients transform by $\hat{\boldsymbol\beta}_z = G^{-1}\hat{\boldsymbol\beta}$, which works out to $\hat\beta_{z,j} = s_j\hat\beta_j$ for the slopes and $\hat\beta_{z,1} = \hat\beta_1 + \sum_j\hat\beta_j\bar x_j$ for the intercept. A slope's standard error scales by the same $s_j$, so its t statistic is unchanged. Only the intercept's t statistic changes, because the intercept now means something different: the fitted response when every predictor is at its *mean* rather than at zero, which is just $\bar y$.

The benefit of standardization, as the lecturer explains in Lecture 8, is that a standardized coefficient measures the effect of a one-standard-deviation move, so magnitudes can be compared across variables. Here SPY's effect (0.0225 per standard deviation) is the largest, MDY's ($-0.0100$) the second.

> **Worked example 6.8: recovering volatilities from two regressions**
>
> Since $\hat\beta_{z,j} = s_j\hat\beta_j$, dividing the two outputs gives each predictor's weekly standard deviation.
>
> *SPY.* $s = 0.0224507/1.0069903 \approx 0.022295$ per week, or $0.022295 \times \sqrt{52} \approx 0.16077$ per year. The summary table gave SPY's annual volatility as 0.1607707.
>
> *MDY.* $0.0100001/0.3683498 \approx 0.027148$, annualized $0.19577$ (table: 0.1957695).
>
> *QQQ.* $0.0082541/0.3142920 \approx 0.026263$, annualized $0.18938$ (table: 0.1893826).
>
> *DIA.* $0.0090240/0.3995081 \approx 0.022588$, annualized $0.16288$ (table: 0.1628826).
>
> *Intercept.* The standardized intercept 0.0019266 equals the mean weekly XLP return 0.001926583 of the summary statistics, as the theory predicts, and $52 \times 0.0019266 \approx 0.1002$ is XLP's annual mean 0.1001823.
>
> Every number agrees to the precision printed, an independent confirmation that the two regressions are reparametrizations of one fit.

### Principal components of the explanatory variables

Highly correlated predictors suggest replacing them by uncorrelated combinations. The slides develop **principal components regression**. Let $X$ now denote the $n$ by $p$ matrix of *centred* (and here also scaled) predictors, without the intercept, with singular value decomposition $X = UDV^{\top}$ (Chapter 2, Section 2.14): $U = [\mathbf{u}_1 \cdots \mathbf{u}_p]$ has orthonormal columns, $V = [\mathbf{v}_1 \cdots \mathbf{v}_p]$ is orthogonal, and $D = \mathrm{diag}(d_1, \ldots, d_p)$ with $d_1 \ge \cdots \ge d_p \ge 0$. The sample covariance matrix of the rows is $S = \frac1n X^{\top}X = \frac1n VD^2V^{\top}$, so the $\mathbf{v}_j$ are eigenvectors of $S$ with eigenvalues $d_j^2/n$. The **principal component variables** are $\mathbf{z}_j = X\mathbf{v}_j = d_j\mathbf{u}_j$. The first has the largest sample variance $d_1^2/n$ among all unit-length combinations $X\mathbf{a}$, and each later one has the largest variance among combinations uncorrelated with the earlier ones.

For the four standardized index returns, R's `princomp()` reports standard deviations 1.905, 0.510, 0.302 and 0.106, so the variances are 3.630, 0.261, 0.091 and 0.011. The first component carries $3.630/3.993 \approx 90.9\%$ of the total variance, the first two 97.4%, the first three 99.7%. (The total is $4 \times 611/612 = 3.993$ rather than 4 because `princomp()` divides by $n$ while the z-scores were scaled with $n - 1$.) The loadings, the entries of $\mathbf{v}_j$:

| | PC1 | PC2 | PC3 | PC4 |
|---|---|---|---|---|
| SPY | 0.521 | 0.079 | 0.145 | 0.837 |
| MDY | 0.495 | $-0.497$ | $-0.699$ | $-0.140$ |
| QQQ | 0.479 | 0.792 | $-0.155$ | $-0.346$ |
| DIA | 0.504 | $-0.346$ | 0.683 | $-0.400$ |

PC1 weights all four nearly equally: it is "the market". PC2 contrasts QQQ with MDY and DIA, roughly tech against the rest. PC3 contrasts DIA with MDY, large against mid-sized companies. PC4 is SPY against the other three, a direction in which the indices almost never disagree (its variance is 0.011).

*Regression on the components.* Because the $\mathbf{z}_j$ are orthogonal, regressing $\mathbf{y}$ on them decouples, just as for Fourier columns: $\hat\gamma_j = \mathbf{z}_j^{\top}\mathbf{y}/(\mathbf{z}_j^{\top}\mathbf{z}_j) = \mathbf{z}_j^{\top}\mathbf{y}/d_j^2$, with $\mathrm{Cov}(\hat{\boldsymbol\gamma}) = \sigma^2\mathrm{diag}(d_1^{-2}, \ldots, d_p^{-2})$. The case study's separate regressions of XLP on each component give $R^2$ values 0.545, 0.006, 0.079 and 0.012. They add up to $0.642$, the $R^2$ of the full regression, which is Pythagoras again: the explained sum of squares of orthogonal columns is the sum of their separate explained sums of squares. Notice that PC3, with only 2.3% of the predictor variance, explains much more of XLP than PC2, and that even PC4 has a t statistic of 4.48. The directions that matter for *predicting* $y$ need not be the directions in which $X$ varies most.

The regression on all four components reproduces the least-squares fit exactly (same fitted values, same $R^2 = 0.6418$), because $Z = XV$ with $V$ invertible has the same column space as $X$; the coefficients map back by $\hat{\boldsymbol\beta} = V\hat{\boldsymbol\gamma}$. With $\hat{\boldsymbol\gamma} = (0.0073563, -0.0029266, 0.0176948, 0.0194375)$ the first row gives SPY's standardized coefficient $0.521(0.0073563) + 0.079(-0.0029266) + 0.145(0.0176948) + 0.837(0.0194375) \approx 0.02244$, matching 0.02245 up to the three-decimal rounding of the loadings.

**PC regression** keeps only the first $m$ components: $\hat{\mathbf{y}}_{\text{PC}} = \sum_{j=1}^{m}c_j\mathbf{u}_j$ with $c_j = \mathbf{u}_j^{\top}\mathbf{y}$, the projection onto the span of $\mathbf{z}_1, \ldots, \mathbf{z}_m$, and $\hat{\boldsymbol\beta}_{\text{PC}} = V_m\hat{\boldsymbol\gamma}_m$ with covariance $\sigma^2V_m\mathrm{diag}(d_1^{-2}, \ldots, d_m^{-2})V_m^{\top}$, which is smaller than that of $\hat{\boldsymbol\beta}$ because the terms with the smallest $d_j$ (largest variance) are removed. For the ETF data, keeping PC1 to PC3 changes the coefficients drastically (SPY from 0.0225 to 0.0062, DIA from 0.0090 to 0.0168), because the dropped PC4 was significant. The case study's third variant keeps the components with $\lvert t\rvert > \sqrt2$, which here is all four, so it equals least squares.

### Ridge regression

**Ridge regression** keeps all directions but shrinks them. With centred response and standardized columns, the slides define

$$
\hat{\boldsymbol\beta}_{\text{ridge}} = \arg\min_{\boldsymbol\beta}\Big(\lVert\mathbf{y} - X\boldsymbol\beta\rVert^2 + \lambda\lVert\boldsymbol\beta\rVert^2\Big) = (X^{\top}X + \lambda I_p)^{-1}X^{\top}\mathbf{y} ,
$$

where $\lambda \ge 0$ is a complexity parameter; the intercept is estimated separately as $\bar y$. The formula follows exactly as the normal equations did: the gradient of the penalized criterion is $-2X^{\top}(\mathbf{y} - X\boldsymbol\beta) + 2\lambda\boldsymbol\beta$, and setting it to zero gives $(X^{\top}X + \lambda I)\boldsymbol\beta = X^{\top}\mathbf{y}$. The matrix $X^{\top}X + \lambda I$ is invertible for every $\lambda > 0$, even when $X$ is rank-deficient. At $\lambda = 0$ ridge is least squares. In Lecture 11 the lecturer adds a Bayesian reading: ridge is the posterior mode when $\boldsymbol\beta$ has a multivariate normal prior centred at zero.

The SVD shows what ridge does. Substituting $X = UDV^{\top}$, $X^{\top}X + \lambda I = V(D^2 + \lambda I)V^{\top}$, and

$$
\hat{\mathbf{y}}_{\text{ridge}} = X\hat{\boldsymbol\beta}_{\text{ridge}} = UD(D^2 + \lambda I)^{-1}DU^{\top}\mathbf{y} = \sum_{j=1}^{p}\frac{d_j^2}{d_j^2 + \lambda}\,c_j\,\mathbf{u}_j, \qquad c_j = \mathbf{u}_j^{\top}\mathbf{y} .
$$

Compare the three fits side by side, as the slides do:

$$
\hat{\mathbf{y}}_{\text{LS}} = \sum_{j=1}^{p}c_j\mathbf{u}_j, \qquad \hat{\mathbf{y}}_{\text{ridge}} = \sum_{j=1}^{p}\frac{d_j^2}{d_j^2 + \lambda}c_j\mathbf{u}_j, \qquad \hat{\mathbf{y}}_{\text{PC}} = \sum_{j=1}^{m}c_j\mathbf{u}_j .
$$

Least squares keeps every direction fully. PC regression keeps the first $m$ fully and drops the rest. Ridge keeps all of them partially, shrinking each by the factor $d_j^2/(d_j^2 + \lambda)$: little shrinkage along directions where the predictors vary a lot, much along directions where they hardly vary, which are exactly the directions where least-squares coefficients are noisiest. The figure plots these shrinkage factors for the ETF predictors, with $d_j^2 = n \times (\text{component variance}) = 612 \times (3.630, 0.261, 0.091, 0.011) = (2221.8, 159.5, 55.8, 6.9)$.

<!-- visual:f6-5 -->

The case study chooses $\lambda$ by cross-validation with R's `glmnet` package and finds a ridge fit whose squared correlation with XLP is 0.6417, against 0.6418 for least squares; a plot of ridge minus least-squares fitted values shows differences of order $10^{-4}$, with ridge fitted values pulled slightly toward the mean. With 612 observations and four predictors, there is little to gain. The lecturer remarks in Lecture 11 that the methods usually differ in smaller samples.

### The lasso

The **lasso** replaces the squared penalty by the sum of absolute values:

$$
\hat{\boldsymbol\beta}_{\text{lasso}} = \arg\min_{\boldsymbol\beta}\Big(\lVert\mathbf{y} - X\boldsymbol\beta\rVert^2 + \lambda\sum_{j=1}^{p}\lvert\beta_j\rvert\Big) ,
$$

again with centred response, standardized columns and $\hat\beta_0 = \bar y$. Equivalently, minimize $\lVert\mathbf{y} - X\boldsymbol\beta\rVert^2$ subject to $\sum_j\lvert\beta_j\rvert \le t$; the constraint binds only when $t$ is smaller than $t_0 = \sum_j\lvert\hat\beta_{\text{LS},j}\rvert$. The constraint region is a diamond (a cross-polytope) whose corners lie on the axes, and the elliptical contours of the least-squares criterion typically first touch it at a corner or edge, where some coefficients are exactly zero. So the lasso *selects* variables as well as shrinking them. There is no closed form; the slides plot **regularization paths**, the lasso estimates as functions of $\lambda$ or of $t$. In the ETF case the lecturer reads from the path plot that the third variable (QQQ) is the first to be excluded as the penalty grows.

> **Key idea: one geometry, several estimators**
>
> Least squares projects $\mathbf{y}$ onto the column space of $X$. Reparametrizing $X$ (standardizing, rotating to principal components, re-coding periods with indicators) changes the coefficients but not the projection. Ridge, PC regression and the lasso change the projection itself, trading a little bias for less variance in directions where the data say little.

## 6.12 Exercises

1. **(Concept)** Which of these are linear regression models in the sense of Section 6.2? For each linear one, write the columns of $X$. (a) $y = \beta_1 + \beta_2 x + \beta_3 x^2 + \epsilon$; (b) $y = \beta_1 + \beta_2\log x + \epsilon$; (c) $y = \beta_1x^{\beta_2}e^{\epsilon}$; (d) $y = \beta_1 + \beta_2\cos(2\pi t/12) + \beta_3\sin(2\pi t/12) + \epsilon$; (e) $y = \beta_1\sin(\omega t) + \epsilon$ with $\omega$ unknown; (f) $y_t = \beta_1 + \beta_2y_{t-1} + \beta_3y_{t-2} + \epsilon_t$.
2. **(Computation)** Regression through the origin. (a) Derive the least-squares estimate for the model $y_i = \beta x_i + \epsilon_i$ from the normal equations. (b) Compute it for $\mathbf{x} = (1, 2, 3, 4)$, $\mathbf{y} = (2, 3, 7, 8)$, find the residuals, and check which orthogonality relation holds. (c) Do the residuals add up to zero? Explain.
3. **(Computation)** For $\mathbf{x} = (0, 1, 2, 3)$ and $\mathbf{y} = (1, 3, 2, 6)$, fit $y = \beta_1 + \beta_2x$ by solving the normal equations in matrix form. Give $\hat{\boldsymbol\beta}$, the fitted values, residuals, RSS and $R^2$, and verify $X^{\top}\hat{\boldsymbol\epsilon} = \mathbf{0}$.
4. **(Proof)** Let $P$ be symmetric with $P^2 = P$. (a) Show every eigenvalue of $P$ is 0 or 1, and that $\mathrm{trace}(P) = \mathrm{rank}(P)$. (b) Show $0 \le P_{ii} \le 1$ for every $i$. (c) If the columns of $X$ are orthonormal ($X^{\top}X = I_p$), show $H = XX^{\top}$ and $\hat\beta_j = X_{[j]}^{\top}\mathbf{y}$.
5. **(Proof)** Suppose $X$ contains the intercept column $\mathbf{1}$. Prove that (a) $\sum_i\hat\epsilon_i = 0$; (b) the mean of the fitted values equals $\bar y$; (c) $R^2$ equals the squared sample correlation between $\mathbf{y}$ and $\hat{\mathbf{y}}$. Check (c) on Exercise 3.
6. **(Proof and computation)** For simple regression with an intercept, prove $h_{ii} = 1/n + (x_i - \bar x)^2/S_{xx}$. Compute the leverages for the data of Exercise 3 and check that they add up to $p$.
7. **(Proof)** Show that the maximum-likelihood estimate $\hat\sigma^2_{\text{ML}} = \text{RSS}/n$ has expectation $(n - p)\sigma^2/n$. Compute both $\hat\sigma^2_{\text{ML}}$ and $\hat\sigma^2$ for Worked example 6.1.
8. **(Proof)** For simple regression with an intercept, use $\mathrm{Cov}(\hat{\boldsymbol\beta}) = \sigma^2(X^{\top}X)^{-1}$ to show $\mathrm{Var}(\hat\beta_2) = \sigma^2/S_{xx}$, $\mathrm{Var}(\hat\beta_1) = \sigma^2(1/n + \bar x^2/S_{xx})$ and $\mathrm{Cov}(\hat\beta_1, \hat\beta_2) = -\sigma^2\bar x/S_{xx}$. Check these against $(X^{\top}X)^{-1}$ in Worked example 6.1. When are the intercept and slope estimates uncorrelated?
9. **(Computation)** Weighted least squares. Three observations $y_i = \beta + \epsilon_i$ with $\mathrm{Var}(\epsilon_i) = \sigma^2w_i$, independent, $\mathbf{w} = (1, 1, 4)$ and $\mathbf{y} = (2, 4, 9)$. (a) Compute the GLS estimate and its variance. (b) Compute the OLS estimate $\bar y$ and its variance under the same error model. (c) Which does the Gauss–Markov theorem say is better, and why?
10. **(Application)** In the prostate regression of the Lecture 6 slides ($n = 72$, $p = 9$) the coefficient of lcavol is 0.543473 with standard error 0.104384; on standardized covariates it is 0.60803. (a) Compute the t statistic and a 95% confidence interval ($t_{63,\,0.975} \approx 1.9983$). (b) What is the sample standard deviation of lcavol in the training data?
11. **(Computation)** (a) Use $R^2 = 0.6298$ to reproduce the prostate regression's overall F statistic on 8 and 63 degrees of freedom. (b) Reproduce the ETF regression's overall F from $R^2 = 0.6418$, $n = 612$, $p = 5$. (c) Suppose (hypothetically) that a sub-model of the prostate regression keeping only lcavol, lweight and svi (so $p_0 = 4$) had $R^2_0 = 0.6000$. Test the sub-model at the 5% level ($F_{5,63,\,0.95} \approx 2.361$).
12. **(Proof)** Show that when $q = 1$ and the hypothesis is $\beta_j = 0$, the F statistic of Section 6.8 equals $t_j^2 = \hat\beta_j^2/\mathrm{se}(\hat\beta_j)^2$. (Hint: use the identity of Theorem 6.1 and minimize $(\boldsymbol\beta - \hat{\boldsymbol\beta})^{\top}X^{\top}X(\boldsymbol\beta - \hat{\boldsymbol\beta})$ subject to $\beta_j = 0$.)
13. **(Computation)** Period A has $x = (0, 1, 2)$, $y = (0, 1, 3)$ and period B has $x = (0, 1, 2)$, $y = (2, 4, 5)$. (a) Fit the simple regression in each period and to the pooled data. (b) Compute the F statistic for no change and its P-value, using the fact that $P(F_{2,2} > f) = 1/(1 + f)$. (c) Which parameter changed?
14. **(Proof)** Prove that the Approach 1 design $\begin{bmatrix} X_A & 0\\ 0 & X_B\end{bmatrix}$ and the Approach 2 design $\begin{bmatrix} X_A & 0\\ X_B & X_B\end{bmatrix}$ have the same column space, that both give $\text{RSS} = \text{RSS}_A + \text{RSS}_B$, and that $\hat{\boldsymbol\delta} = \hat{\boldsymbol\gamma} - \hat{\boldsymbol\beta}$.
15. **(Application)** Using the GE two-period output of Section 6.9: (a) test whether period A's beta equals 1; (b) explain why the coefficient table alone does not let you test whether period B's beta equals 1, and what extra quantity you would need; (c) explain in two sentences why choosing the split date from the cumulative residual plot affects the interpretation of the P-value.
16. **(Computation)** Fourier regression on $N = 4$ equally spaced points $t = 0, 1, 2, 3$ with period 4 and columns $1$, $\cos(\pi t/2)$, $\sin(\pi t/2)$. (a) Write $X$ and show $X^{\top}X = \mathrm{diag}(4, 2, 2)$. (b) For $\mathbf{y} = (4, 6, 0, -1)$ compute the coefficients by the dot-product formulas and the RSS. (c) Which column is missing for a perfect fit?
17. **(Application)** ETF case study. (a) Using the QQQ coefficients in the original (−0.3142920) and standardized (−0.0082541) regressions, find QQQ's weekly and annual volatility. (b) With $d_j^2 = (2221.8, 159.5, 55.85, 6.93)$, compute the ridge shrinkage factors at $\lambda = 55.85$. (c) Explain why the four single-component $R^2$ values add up to the full $R^2$.
18. **(Computation)** Ridge regression on one centred predictor. For centred $x$ and $y$, show that the ridge slope is $S_{xy}/(S_{xx} + \lambda)$. For the data of Worked example 6.1, find the $\lambda$ that shrinks the beta exactly to 1.

### Solutions

> **Solution 6.1**
>
> Linear means linear in the unknown coefficients. (a) Linear, columns $1, x, x^2$. (b) Linear, columns $1, \log x$. (c) Not linear as written, but taking logarithms gives $\log y = \log\beta_1 + \beta_2\log x + \epsilon$, a linear model in the parameters $\log\beta_1$ and $\beta_2$ with columns $1, \log x$ (the multiplicative error becomes additive). (d) Linear: the frequency is known, columns $1, \cos(2\pi t/12), \sin(2\pi t/12)$. (e) Not linear: $\omega$ enters inside the sine, so $Q$ is not quadratic in $\omega$. (f) Linear, a time-series regression with columns $1, y_{t-1}, y_{t-2}$ (the lagged responses are treated as known explanatory values).

> **Solution 6.2**
>
> (a) $X$ is the single column $\mathbf{x}$, so $X^{\top}X = \sum x_i^2$ and $X^{\top}\mathbf{y} = \sum x_iy_i$. The normal equation $(\sum x_i^2)\beta = \sum x_iy_i$ gives $\hat\beta = \sum x_iy_i/\sum x_i^2$, provided some $x_i \ne 0$.
>
> (b) $\sum x_iy_i = 2 + 6 + 21 + 32 = 61$ and $\sum x_i^2 = 30$, so $\hat\beta = 61/30 \approx 2.0333$. Residuals $y_i - 2.0333x_i$: $(-0.0333, -1.0667, 0.9, -0.1333)$. Orthogonality to $\mathbf{x}$: $1(-0.0333) + 2(-1.0667) + 3(0.9) + 4(-0.1333) = -0.0333 - 2.1333 + 2.7 - 0.5333 = 0$. RSS $\approx 1.9667$.
>
> (c) The residuals add up to $-1/3$, not zero. The normal equations force orthogonality only to the columns of $X$, and without an intercept column $\mathbf{1}$ is not among them.

> **Solution 6.3**
>
> $X^{\top}X = \begin{bmatrix} 4 & 6\\ 6 & 14\end{bmatrix}$ and $X^{\top}\mathbf{y} = (1 + 3 + 2 + 6,\ 0 + 3 + 4 + 18) = (12, 25)$. The determinant is $56 - 36 = 20$, so $\hat{\boldsymbol\beta} = \frac{1}{20}\begin{bmatrix} 14 & -6\\ -6 & 4\end{bmatrix}\begin{bmatrix} 12\\ 25\end{bmatrix} = \frac{1}{20}(18, 28) = (0.9, 1.4)$.
>
> Fitted values $0.9 + 1.4x$: $(0.9, 2.3, 3.7, 5.1)$. Residuals $(0.1, 0.7, -1.7, 0.9)$. RSS $= 0.01 + 0.49 + 2.89 + 0.81 = 4.2$. With $\bar y = 3$, TSS $= 4 + 0 + 1 + 9 = 14$, so $R^2 = 1 - 4.2/14 = 0.7$.
>
> Check: $\mathbf{1}^{\top}\hat{\boldsymbol\epsilon} = 0.1 + 0.7 - 1.7 + 0.9 = 0$ and $\mathbf{x}^{\top}\hat{\boldsymbol\epsilon} = 0 + 0.7 - 3.4 + 2.7 = 0$.

> **Solution 6.4**
>
> (a) If $P\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \ne \mathbf{0}$, then $\lambda\mathbf{v} = P\mathbf{v} = P^2\mathbf{v} = \lambda^2\mathbf{v}$, so $\lambda^2 = \lambda$ and $\lambda \in \{0, 1\}$. $P$ is symmetric, hence diagonalizable by an orthogonal matrix, so its rank is the number of nonzero eigenvalues, and its trace is the sum of the eigenvalues; both equal the number of eigenvalues equal to 1.
>
> (b) $P_{ii} = (P^2)_{ii} = \sum_kP_{ik}P_{ki} = \sum_kP_{ik}^2$ by symmetry. This is $\ge 0$, and it is $\ge P_{ii}^2$ (keep only $k = i$), so $P_{ii} \ge P_{ii}^2$, which gives $P_{ii} \le 1$.
>
> (c) With $X^{\top}X = I_p$, $H = XI_p^{-1}X^{\top} = XX^{\top}$ and $\hat{\boldsymbol\beta} = I_pX^{\top}\mathbf{y} = X^{\top}\mathbf{y}$, whose $j$-th entry is $X_{[j]}^{\top}\mathbf{y}$. Orthonormal columns make every coefficient a separate dot product, as for the Fourier columns of Section 6.10 (after rescaling by $\sqrt{N}$ and $\sqrt{N/2}$).

> **Solution 6.5**
>
> (a) $\mathbf{1}$ is a column of $X$, and $X^{\top}\hat{\boldsymbol\epsilon} = \mathbf{0}$, so $\mathbf{1}^{\top}\hat{\boldsymbol\epsilon} = \sum_i\hat\epsilon_i = 0$.
>
> (b) $\sum_i\hat y_i = \sum_i(y_i - \hat\epsilon_i) = \sum_iy_i$; divide by $n$.
>
> (c) Write $\tilde{\mathbf{y}} = \mathbf{y} - \bar y\mathbf{1}$ and $\tilde{\hat{\mathbf{y}}} = \hat{\mathbf{y}} - \bar y\mathbf{1}$ (by (b) this centres the fitted values too). Then $\tilde{\mathbf{y}} = \tilde{\hat{\mathbf{y}}} + \hat{\boldsymbol\epsilon}$ with $\tilde{\hat{\mathbf{y}}}^{\top}\hat{\boldsymbol\epsilon} = 0$ (both $\hat{\mathbf{y}}$ and $\mathbf{1}$ are in the column space). So $\tilde{\mathbf{y}}^{\top}\tilde{\hat{\mathbf{y}}} = \lVert\tilde{\hat{\mathbf{y}}}\rVert^2 = \text{ESS}$. The squared correlation is
>
> $r^2 = \dfrac{(\tilde{\mathbf{y}}^{\top}\tilde{\hat{\mathbf{y}}})^2}{\lVert\tilde{\mathbf{y}}\rVert^2\lVert\tilde{\hat{\mathbf{y}}}\rVert^2} = \dfrac{\text{ESS}^2}{\text{TSS}\cdot\text{ESS}} = \dfrac{\text{ESS}}{\text{TSS}} = R^2$.
>
> Check on Exercise 3: $\tilde{\mathbf{y}} = (-2, 0, -1, 3)$, $\tilde{\hat{\mathbf{y}}} = (-2.1, -0.7, 0.7, 2.1)$; $\tilde{\mathbf{y}}^{\top}\tilde{\hat{\mathbf{y}}} = 4.2 + 0 - 0.7 + 6.3 = 9.8$, $\lVert\tilde{\hat{\mathbf{y}}}\rVert^2 = 4.41 + 0.49 + 0.49 + 4.41 = 9.8$, $\lVert\tilde{\mathbf{y}}\rVert^2 = 14$, and $r^2 = 9.8^2/(14 \times 9.8) = 0.7$.

> **Solution 6.6**
>
> $h_{ii} = \mathbf{x}_i^{\top}(X^{\top}X)^{-1}\mathbf{x}_i$ with $\mathbf{x}_i = (1, x_i)$ and $(X^{\top}X)^{-1} = \frac{1}{nS_{xx}}\begin{bmatrix}\sum x_k^2 & -n\bar x\\ -n\bar x & n\end{bmatrix}$. So
>
> $h_{ii} = \dfrac{\sum x_k^2 - 2n\bar xx_i + nx_i^2}{nS_{xx}}$. Substitute $\sum x_k^2 = S_{xx} + n\bar x^2$: the numerator is $S_{xx} + n(\bar x^2 - 2\bar xx_i + x_i^2) = S_{xx} + n(x_i - \bar x)^2$. Dividing by $nS_{xx}$ gives $h_{ii} = 1/n + (x_i - \bar x)^2/S_{xx}$.
>
> For Exercise 3: $\bar x = 1.5$, $S_{xx} = 2.25 + 0.25 + 0.25 + 2.25 = 5$, so $h = 0.25 + (2.25, 0.25, 0.25, 2.25)/5 = (0.7, 0.3, 0.3, 0.7)$, which add up to $2 = p$.

> **Solution 6.7**
>
> By the trace calculation of Section 6.5, $E[\text{RSS}] = (n - p)\sigma^2$, so $E[\text{RSS}/n] = (n - p)\sigma^2/n$, which is less than $\sigma^2$ whenever $p \ge 1$. For Worked example 6.1, RSS $= 55/21 \approx 2.6190$: $\hat\sigma^2_{\text{ML}} = 2.6190/6 \approx 0.4365$ and $\hat\sigma^2 = 2.6190/4 \approx 0.6548$. The ratio is $4/6$, the factor $(n - p)/n$.

> **Solution 6.8**
>
> From Solution 6.6, $(X^{\top}X)^{-1} = \frac{1}{nS_{xx}}\begin{bmatrix} S_{xx} + n\bar x^2 & -n\bar x\\ -n\bar x & n\end{bmatrix} = \begin{bmatrix} 1/n + \bar x^2/S_{xx} & -\bar x/S_{xx}\\ -\bar x/S_{xx} & 1/S_{xx}\end{bmatrix}$. Multiply by $\sigma^2$ to read off the three formulas.
>
> Worked example 6.1: $n = 6$, $\bar x = 1$, $S_{xx} = 42$ gives $1/6 + 1/42 = 8/42 = 4/21$, $-1/42$ and $1/42$, exactly the entries of $(X^{\top}X)^{-1}$ found there.
>
> The covariance is zero exactly when $\bar x = 0$: centring the explanatory variable makes the intercept and slope estimates uncorrelated (the intercept is then the fitted value at the centre of the data).

> **Solution 6.9**
>
> (a) Here $X = \mathbf{1}$ and $\Sigma = \mathrm{diag}(1, 1, 4)$, so $X^{\top}\Sigma^{-1}X = 1 + 1 + 0.25 = 2.25$ and $X^{\top}\Sigma^{-1}\mathbf{y} = 2 + 4 + 9/4 = 8.25$. $\hat\beta_{\text{GLS}} = 8.25/2.25 = 11/3 \approx 3.667$, with variance $\sigma^2(X^{\top}\Sigma^{-1}X)^{-1} = \sigma^2/2.25 = 4\sigma^2/9 \approx 0.444\sigma^2$.
>
> (b) $\bar y = 15/3 = 5$, with variance $\frac19(\sigma^2 + \sigma^2 + 4\sigma^2) = 6\sigma^2/9 \approx 0.667\sigma^2$.
>
> (c) Both are linear and unbiased. After the transformation $\Sigma^{-1/2}$ the model satisfies the Gauss–Markov assumptions, so GLS is BLUE and has the smaller variance, as computed. It achieves this by giving the noisy third observation a quarter of the weight of the others.

> **Solution 6.10**
>
> (a) $t = 0.543473/0.104384 \approx 5.206$, matching R's "5.206". The interval is $0.543473 \pm 1.9983 \times 0.104384 = 0.543473 \pm 0.208595$, that is $(0.3349, 0.7521)$.
>
> (b) Standardizing multiplies a slope by the column's standard deviation, so $s = 0.60803/0.543473 \approx 1.1188$.

> **Solution 6.11**
>
> (a) $F = (0.6298/8)/((1 - 0.6298)/63) = 0.078725/0.0058762 \approx 13.40$; R prints 13.4 (P $\approx 4.2 \times 10^{-11}$).
>
> (b) $F = (0.6418/4)/(0.3582/607) = 0.16045/0.00059012 \approx 271.9$.
>
> (c) $q = 9 - 4 = 5$, so $F = ((0.6298 - 0.6000)/5)/((1 - 0.6298)/63) = 0.00596/0.0058762 \approx 1.014$. This is far below 2.361 (P $\approx 0.42$), so the five dropped covariates would not be jointly significant and the smaller model would be acceptable.

> **Solution 6.12**
>
> By Theorem 6.1, for every $\boldsymbol\beta$, $Q(\boldsymbol\beta) = \text{RSS} + \mathbf{v}^{\top}M\mathbf{v}$ with $\mathbf{v} = \boldsymbol\beta - \hat{\boldsymbol\beta}$ and $M = X^{\top}X$. Under the constraint $\beta_j = 0$, $\mathbf{v}$ ranges over vectors with $\mathbf{e}_j^{\top}\mathbf{v} = -\hat\beta_j$. So $\text{RSS}_0 - \text{RSS} = \min\{\mathbf{v}^{\top}M\mathbf{v} : \mathbf{e}_j^{\top}\mathbf{v} = -\hat\beta_j\}$.
>
> Lower bound: by the Cauchy–Schwarz inequality applied to $M^{-1/2}\mathbf{e}_j$ and $M^{1/2}\mathbf{v}$, $\hat\beta_j^2 = (\mathbf{e}_j^{\top}\mathbf{v})^2 = \big((M^{-1/2}\mathbf{e}_j)^{\top}(M^{1/2}\mathbf{v})\big)^2 \le (\mathbf{e}_j^{\top}M^{-1}\mathbf{e}_j)(\mathbf{v}^{\top}M\mathbf{v}) = C_{jj}\,\mathbf{v}^{\top}M\mathbf{v}$. So $\mathbf{v}^{\top}M\mathbf{v} \ge \hat\beta_j^2/C_{jj}$.
>
> Attained: $\mathbf{v} = -(\hat\beta_j/C_{jj})M^{-1}\mathbf{e}_j$ satisfies the constraint and gives $\mathbf{v}^{\top}M\mathbf{v} = (\hat\beta_j^2/C_{jj}^2)\mathbf{e}_j^{\top}M^{-1}\mathbf{e}_j = \hat\beta_j^2/C_{jj}$.
>
> Therefore $F = \dfrac{\hat\beta_j^2/C_{jj}}{\text{RSS}/(n - p)} = \dfrac{\hat\beta_j^2}{\hat\sigma^2C_{jj}} = \dfrac{\hat\beta_j^2}{\mathrm{se}(\hat\beta_j)^2} = t_j^2$. Check on Worked example 6.1: $t_2 = 1.4048/0.1249 = 11.25$ for $\beta_2 = 0$, and $\hat\beta_2^2/(\hat\sigma^2C_{22}) = 1.9734/(0.6548/42) \approx 126.6 \approx 11.25^2$.

> **Solution 6.13**
>
> (a) Period A: $\bar x = 1$, $S_{xx} = 2$, $\bar y = 4/3$, $S_{xy} = (-1)(-4/3) + 0 + (1)(5/3) = 3$, slope $1.5$, intercept $4/3 - 1.5 = -1/6$. Residuals $(1/6, -1/3, 1/6)$, $\text{RSS}_A = 1/6$. Period B: $\bar y = 11/3$, $S_{xy} = (-1)(-5/3) + (1)(4/3) = 3$, slope $1.5$, intercept $11/3 - 1.5 = 13/6$. Residuals $(-1/6, 1/3, -1/6)$, $\text{RSS}_B = 1/6$. Pooled: $\bar x = 1$, $\bar y = 2.5$, $S_{xx} = 4$, $S_{xy} = 2.5 + 0.5 + 0.5 + 2.5 = 6$, slope $1.5$, intercept $1$; residuals $(-1, -1.5, -1, 1, 1.5, 1)$, $\text{RSS}_0 = 8.5$.
>
> (b) $\text{RSS} = 1/3$ on $n - 2p = 2$ degrees of freedom, $q = p = 2$. $F = ((8.5 - 1/3)/2)/((1/3)/2) = 4.0833/0.16667 = 24.5$. P-value $= 1/(1 + 24.5) = 1/25.5 \approx 0.0392$: reject at 5% (the critical value of $F_{2,2}$ is 19).
>
> (c) Only the intercept: both slopes are 1.5, and $\hat{\boldsymbol\delta} = (13/6 + 1/6, 0) = (7/3, 0)$. Period B is the same line shifted up by $7/3$.

> **Solution 6.14**
>
> Write $C_1 = \begin{bmatrix} X_A\\ 0\end{bmatrix}$, $C_2 = \begin{bmatrix} 0\\ X_B\end{bmatrix}$ (block columns). Approach 1's design is $[C_1\ C_2]$; Approach 2's is $[C_1 + C_2\ \ C_2]$. Every column of the second is a column of the first or a sum of two, and conversely $C_1 = (C_1 + C_2) - C_2$. So the column spaces coincide, the projections and fitted values coincide, and so does RSS. In Approach 1, $X_{\ast}^{\top}X_{\ast}$ is block diagonal, so the fit separates into the two period regressions, each residual vector lives in its own block, and $\text{RSS} = \lVert\mathbf{y}_A - X_A\hat{\boldsymbol\beta}\rVert^2 + \lVert\mathbf{y}_B - X_B\hat{\boldsymbol\gamma}\rVert^2 = \text{RSS}_A + \text{RSS}_B$. Finally, equal fitted values mean $X_{\ast}(\hat{\boldsymbol\beta}, \hat{\boldsymbol\gamma}) = X_{\ast\ast}(\hat{\boldsymbol\beta}', \hat{\boldsymbol\delta})$. In the A rows this says $X_A\hat{\boldsymbol\beta} = X_A\hat{\boldsymbol\beta}'$, so $\hat{\boldsymbol\beta}' = \hat{\boldsymbol\beta}$ (full column rank of $X_A$); in the B rows $X_B\hat{\boldsymbol\gamma} = X_B(\hat{\boldsymbol\beta} + \hat{\boldsymbol\delta})$, so $\hat{\boldsymbol\delta} = \hat{\boldsymbol\gamma} - \hat{\boldsymbol\beta}$ (full column rank of $X_B$).

> **Solution 6.15**
>
> (a) Period A's beta is the Mkt.RF coefficient: $t = (0.7739096 - 1)/0.1102764 \approx -2.050$ on 1672 degrees of freedom, P $\approx 0.0405$. At 5% we reject beta = 1: in period A GE carried *less* market risk than the market.
>
> (b) Period B's beta is $\beta_2 + \delta_2$, and $\mathrm{Var}(\hat\beta_2 + \hat\delta_2) = \mathrm{Var}(\hat\beta_2) + \mathrm{Var}(\hat\delta_2) + 2\mathrm{Cov}(\hat\beta_2, \hat\delta_2)$. The table gives only the two variances; the covariance, an off-diagonal entry of $\hat\sigma^2(X^{\top}X)^{-1}$, is needed (or simply refit with period B as the baseline, or test the linear hypothesis $\beta_2 + \delta_2 = 1$ with `linearHypothesis()`).
>
> (c) The F distribution describes the statistic at a split fixed in advance. Choosing the split where the residuals look most different selects the most extreme of many possible statistics, so under "no change" it would exceed the nominal critical value more than 5% of the time, and the reported P-value understates the probability of such a result by chance.

> **Solution 6.16**
>
> (a) At $t = 0, 1, 2, 3$: $\cos(\pi t/2) = (1, 0, -1, 0)$ and $\sin(\pi t/2) = (0, 1, 0, -1)$, so $X = \begin{bmatrix} 1 & 1 & 0\\ 1 & 0 & 1\\ 1 & -1 & 0\\ 1 & 0 & -1\end{bmatrix}$. Column dot products: $\mathbf{1}^{\top}\mathbf{1} = 4$, $\cos^{\top}\cos = 2$, $\sin^{\top}\sin = 2$, and all cross products are $0$, so $X^{\top}X = \mathrm{diag}(4, 2, 2)$.
>
> (b) $\hat\beta_0 = (4 + 6 + 0 - 1)/4 = 2.25$, $\hat a_1 = \frac24(4 - 0) = 2$, $\hat b_1 = \frac24(6 - (-1)) = 3.5$. Fitted values $2.25 + 2\cos + 3.5\sin = (4.25, 5.75, 0.25, -1.25)$; residuals $(-0.25, 0.25, -0.25, 0.25)$; RSS $= 4 \times 0.0625 = 0.25$.
>
> (c) The residual is a multiple of $(1, -1, 1, -1) = \cos(\pi t)$, the highest frequency on a 4-point grid (the "$j = N/2$" column excluded from Theorem 6.9). Adding it gives a perfect fit with 4 coefficients for 4 points.

> **Solution 6.17**
>
> (a) Weekly $s = 0.0082541/0.3142920 \approx 0.026263$; annual $0.026263 \times \sqrt{52} \approx 0.1894$, matching the case study's 0.1893826.
>
> (b) $d_j^2/(d_j^2 + 55.85)$: $2221.8/2277.65 \approx 0.9755$, $159.5/215.35 \approx 0.7407$, $55.85/111.7 = 0.5$, $6.93/62.78 \approx 0.1104$. The market direction is barely shrunk; the SPY-versus-others direction keeps only 11% of its least-squares component.
>
> (c) The component variables are orthogonal, and each separate regression includes an intercept; the centred response's projection onto the span of all four is the sum of its projections onto each, and by Pythagoras the explained sums of squares add. Dividing by the common TSS: $0.545 + 0.006 + 0.079 + 0.012 = 0.642$.

> **Solution 6.18**
>
> With one centred predictor, $X^{\top}X = S_{xx}$ and $X^{\top}\mathbf{y} = S_{xy}$, so $\hat\beta_{\text{ridge}} = (S_{xx} + \lambda)^{-1}S_{xy}$. For Worked example 6.1, $S_{xy} = 59$ and $S_{xx} = 42$: $59/(42 + \lambda) = 1$ gives $\lambda = 17$. The shrinkage factor is $42/59 \approx 0.712$, the one-dimensional version of $d^2/(d^2 + \lambda)$ with $d^2 = S_{xx}$.

## 6.13 Summary

Regression analysis fits a response as a linear combination of explanatory variables, where "linear" refers to the coefficients, so polynomials, Fourier series, indicator variables and lagged values are all allowed. Least squares chooses the combination closest to the data, and the closest point is the orthogonal projection of $\mathbf{y}$ onto the column space of $X$. Everything in the chapter flows from that picture: the normal equations say the residuals are perpendicular to the columns, Pythagoras splits the total variation into explained and residual parts, and reparametrizations that keep the column space (standardizing, principal components, period indicators) leave the fit unchanged.

Adding a probability model turns geometry into inference. Under the normal linear model the estimates are multivariate normal, independent of the residuals, and the residual sum of squares is a chi-square; the standardized estimates follow t distributions and comparisons of nested models follow F distributions. The Gauss–Markov theorem says least squares is the best linear unbiased estimator even without normality; generalized least squares handles known correlation, and ridge, PC regression and the lasso deliberately accept bias for lower variance. Applied to finance, the CAPM becomes a regression whose intercept should be zero and whose slope is beta, and the F test for model change shows that GE's alpha and beta changed significantly around the end of 2018.

- $\hat{\boldsymbol\beta} = (X^{\top}X)^{-1}X^{\top}\mathbf{y}$ when $X$ has full column rank; $H = X(X^{\top}X)^{-1}X^{\top}$ is the projection onto its column space, with trace $p$.
- $\hat{\boldsymbol\beta} \sim N_p(\boldsymbol\beta, \sigma^2(X^{\top}X)^{-1})$; $\hat\sigma^2 = \text{RSS}/(n - p)$ is unbiased; $\text{RSS}/\sigma^2 \sim \chi^2_{n-p}$.
- $t = (\hat\beta_j - \beta_j^0)/\mathrm{se}(\hat\beta_j) \sim t_{n-p}$; the 95% interval is $\hat\beta_j \pm t_{n-p,\,0.975}\,\mathrm{se}(\hat\beta_j)$.
- $F = [(\text{RSS}_0 - \text{RSS})/q]/[\text{RSS}/(n - p)] \sim F_{q,\,n-p}$ for a sub-model; $F = t^2$ when $q = 1$.
- Model change: fit separate periods or add indicator interactions; $F \sim F_{p,\,n-2p}$; the split should not be chosen by looking at the data if the P-value is to be taken at face value.
- High $R^2$ is cheap (add columns, use persistent series); judge new terms by F tests, adjusted $R^2$ and out-of-sample behaviour.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Peter Kempthorne: [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).
- Lecture 6 slides, "Regression Analysis" (setup, general linear model, steps for fitting, OLS and normal equations, hat matrix, normal linear model and MGF derivations, t and F distributions, prostate example, R-squared, diagnostics, Gauss–Markov theorem, GLS, maximum likelihood, M- and quantile estimation, ridge, principal components regression, lasso). Sections 6.2 to 6.8, 6.11.
- Lecture 6 handouts, "High-Yield Spread Poly Fits" and "High-Yield Spread Fourier Fits" (Baa minus 10-year Treasury spread, polynomial fits to order 8, Fourier fits to 4 cycles). Section 6.10.
- Lecture 6 case study, "ETF Case Study" (R Markdown with code: data collection, XLP regression on SPY, MDY, QQQ, DIA, diagnostics, z-score regression, PCA and PC regression, ridge and lasso with glmnet). Sections 6.1, 6.11.
- Lecture 8 notes, "Hypothesis Testing in Regression Analysis" (t tests for individual coefficients with the GE CAPM example, sub-model F tests, model change between periods by two approaches, the GE two-period analysis, open issues). Sections 6.7 to 6.9.
- Video transcripts of Lectures 6, 8 and 11 (the lecturer's explanations of the general linear model, the spread fits and the autoregression, the normal equations, projection and Pythagoras, MGF derivations, standardized covariates, R-squared, diagnostics and Cook's distance, GLS, ridge as a Bayes estimate, the ETF case as a hedging problem, F = t squared, the GE period split and the S&P 500 CAPM fits). Throughout.
- All worked-example data in Sections 6.3, 6.4, 6.7, 6.8 and 6.9 (other than the course's GE, prostate and ETF outputs), the synthetic spread series of the interactive, and all exercises are original to this book. No course problem set addresses this chapter's topics directly.
- Supplementary: the name "Chow test" (G. C. Chow, "Tests of equality between sets of coefficients in two linear regressions", Econometrica 28, 1960) and the remark on tests with an unknown break date are standard econometrics, not course material.
