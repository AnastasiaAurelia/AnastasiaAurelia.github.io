## 3.1 A cloud of points and one line through it

Take a large survey of workers. For each person you know years of schooling and hourly earnings. Plot one dot per person and you get a cloud: at every level of schooling there are people who earn a lot and people who earn little. Yet the cloud clearly drifts upward. People with more schooling earn more *on average*. Policy questions live in that drift. How much more does a worker with a college degree earn than one with a high-school diploma? If a scholarship programme adds a year of schooling, what happens to earnings? How fast do wine prices rise with the age of the wine?

Chapter 1 gave the precise name for "the average of $Y$ at each value of $X$": the **conditional expectation function**, or CEF, $E[Y \mid X = x]$. It is the curve that runs through the middle of the cloud. The CEF is the natural target of an empirical study, but it has two practical drawbacks. First, when $X$ takes many values, the CEF is a long list of numbers, one for each value, and long lists are hard to communicate and hard to estimate precisely: some values of $X$ may have only a handful of observations. Second, we usually want a single number that answers "how much does $Y$ change when $X$ goes up by one?".

**Regression** solves both problems. It replaces the whole CEF by a straight line, $\alpha + \beta x$, summarised by two numbers, an intercept and a slope. The 14.32 course outline puts this at the start of its "Regression basics" unit, under the heading "conditional expectation functions, bivariate regression" ("bivariate" means two variables, one $Y$ and one $X$). The rest of the unit asks the questions this chapter answers in order:

- Which line? We define the population regression line and show that it is the best linear summary of the CEF (Sections 3.2 to 3.4).
- How do we compute it from data? That gives ordinary least squares (Sections 3.5 to 3.7, including residuals, fitted values and goodness of fit).
- How much would the estimates change in another sample? That is the sampling distribution of the regression estimates, the Gauss–Markov theorem, and the large-sample (asymptotic) distribution of the slope (Sections 3.8 to 3.10).
- What does it look like in practice? A dummy regressor, which turns regression into the two-sample comparison of Chapter 2 (Sections 3.4 and 3.11), and a wine-price application from Problem Set II (Section 3.12).

One warning before we start, because it governs the whole course. A regression line describes how the average of $Y$ varies with $X$. Whether that variation is *caused* by $X$ is a separate question. A regression of earnings on schooling summarises the earnings gap between more and less educated people; whether a year of schooling would *raise* a given person's earnings depends on whether the two groups are otherwise comparable. This chapter is about the description. Chapter 4 begins the work of turning regression into a tool for causal comparisons.

## 3.2 The conditional expectation function: decomposition and prediction

### A quick reminder

Let $Y$ be the outcome and $X$ the explanatory variable, both random: we think of drawing one person at random from a population and recording the pair $(X, Y)$. For each value $x$ that $X$ takes with positive probability, $E[Y \mid X = x]$ is the mean of the conditional distribution of $Y$ among people with $X = x$. We write

$$
m(x) = E[Y \mid X = x]
$$

for this function of $x$, and $m(X) = E[Y \mid X]$ for the random variable obtained by plugging the random $X$ into it. The letter $m$ is short for "mean". Chapter 1 proved the **law of iterated expectations**, $E[Y] = E\big[E[Y \mid X]\big]$: the overall mean is the probability-weighted average of the group means. That law does nearly all the work in this section.

### Splitting Y into an explained part and a leftover

> **Theorem 3.1 (CEF decomposition)**
>
> Every random variable $Y$ with a finite mean can be written as $Y = m(X) + \varepsilon$, where $m(X) = E[Y \mid X]$ and the leftover $\varepsilon = Y - m(X)$ satisfies (i) $E[\varepsilon \mid X] = 0$, and therefore (ii) $E[\varepsilon] = 0$ and (iii) $E[g(X)\,\varepsilon] = 0$ for every function $g$ for which the expectation exists. In particular $\operatorname{Cov}(X, \varepsilon) = 0$.

**Proof.** (i) Fix a value $x$. Conditional on $X = x$, the number $m(x)$ is a constant, so $E[\varepsilon \mid X = x] = E[Y \mid X = x] - m(x) = m(x) - m(x) = 0$. (ii) By the law of iterated expectations, $E[\varepsilon] = E\big[E[\varepsilon \mid X]\big] = E[0] = 0$. (iii) Conditional on $X = x$, $g(X)$ is the constant $g(x)$, so it comes out of the conditional expectation: $E[g(X)\varepsilon \mid X = x] = g(x)\,E[\varepsilon \mid X = x] = 0$. Averaging over $x$ with the law of iterated expectations gives $E[g(X)\varepsilon] = 0$. Taking $g(X) = X$ and using (ii), $\operatorname{Cov}(X, \varepsilon) = E[X\varepsilon] - E[X]E[\varepsilon] = 0$. ∎

The theorem is almost a tautology, and that is its strength: it needs no assumption beyond a finite mean. Any outcome splits into the part "explained by $X$" (the CEF) and a part that is unrelated to $X$ in the strong sense that its average is zero at every value of $X$. Notice what (iii) says: $\varepsilon$ is uncorrelated not just with $X$, but with $X^2$, with $\ln X$, with any function of $X$ at all.

### The CEF is the best predictor

Chapter 1 promised a proof that the CEF is the best way to predict $Y$ from $X$. Here "best" means smallest **mean squared error**: for a prediction rule $h(X)$, the mean squared error is $E\big[(Y - h(X))^2\big]$, the average squared miss.

> **Theorem 3.2 (CEF prediction property)**
>
> If $E[Y^2]$ is finite, then for every function $h$ with $E[h(X)^2]$ finite,
> $E\big[(Y - h(X))^2\big] = E\big[(Y - m(X))^2\big] + E\big[(m(X) - h(X))^2\big]$.
> Consequently $m(X) = E[Y \mid X]$ has the smallest mean squared error among all functions of $X$.

**Proof.** Add and subtract $m(X)$ inside the square:

$$
\begin{aligned}
(Y - h(X))^2 &= \big[(Y - m(X)) + (m(X) - h(X))\big]^2 \\
&= (Y - m(X))^2 + 2\,(Y - m(X))(m(X) - h(X)) + (m(X) - h(X))^2 .
\end{aligned}
$$

Take expectations. The middle term is $2E[\varepsilon\, g(X)]$ with $g(X) = m(X) - h(X)$, a function of $X$ alone, so it is zero by Theorem 3.1(iii). The other two terms give the identity. The last term is an expected square, so it is never negative, and it is zero when $h = m$. So no $h$ can do better than $m$. ∎

The identity is worth reading as a picture. The squared error of any predictor is the unavoidable error (the spread of $Y$ around its conditional mean, which no function of $X$ can remove) plus a penalty for missing the CEF. Section 3.3 applies exactly the same identity with $h$ restricted to straight lines.

## 3.3 The population regression line

### The problem: choose the best line

Suppose we insist on summarising the relation between $Y$ and $X$ by a straight line $a + bX$. The natural criterion, matching Theorem 3.2, is to make the mean squared error as small as possible.

> **Definition (population regression)**
>
> The **population regression** of $Y$ on $X$ is the line $\alpha + \beta X$ whose coefficients minimise $Q(a, b) = E\big[(Y - a - bX)^2\big]$ over all numbers $a$ and $b$. The **population regression residual** is $\varepsilon = Y - \alpha - \beta X$.

Notation: $\alpha$ (alpha) is the **intercept**, the value of the line at $X = 0$; $\beta$ (beta) is the **slope**, the change in the line when $X$ goes up by one unit. These Greek letters are the ones used in Problem Set II. Both are fixed numbers determined by the joint distribution of $(X, Y)$; nothing here is random or estimated yet. We reuse the symbol $\varepsilon$ from Theorem 3.1. When the CEF is linear the two leftovers coincide (Theorem 3.4 below); in general the text says which one is meant.

### Deriving the coefficients

$Q(a, b)$ is an ordinary function of two numbers. Expanding the square and using linearity of expectation,

$$
Q(a, b) = E[Y^2] - 2aE[Y] - 2bE[XY] + a^2 + 2abE[X] + b^2E[X^2] ,
$$

a quadratic in $(a, b)$. A smooth function has zero partial derivatives at an interior minimum, so we differentiate with respect to $a$ and to $b$. (The coefficients $E[Y]$, $E[XY]$, $E[X]$, $E[X^2]$ are fixed numbers, finite because $E[X^2]$ and $E[Y^2]$ are, so we simply differentiate the polynomial term by term.)

$$
\frac{\partial Q}{\partial a} = -2E[Y] + 2a + 2bE[X] = -2E[Y - a - bX], \qquad
\frac{\partial Q}{\partial b} = -2E[XY] + 2aE[X] + 2bE[X^2] = -2E\big[X(Y - a - bX)\big] .
$$

Setting both to zero gives the two **normal equations** of the population regression:

$$
E[Y - \alpha - \beta X] = 0, \qquad E\big[X(Y - \alpha - \beta X)\big] = 0 .
$$

The first gives $\alpha = E[Y] - \beta E[X]$. Substitute it into the second:

$$
E\big[X\big(Y - E[Y] - \beta(X - E[X])\big)\big] = 0
\quad\Longrightarrow\quad
E\big[X(Y - E[Y])\big] = \beta\, E\big[X(X - E[X])\big] .
$$

Now $E[X(Y - E[Y])] = E[XY] - E[X]E[Y] = \operatorname{Cov}(X, Y)$ and, in the same way, $E[X(X - E[X])] = \operatorname{Var}(X)$. If $\operatorname{Var}(X) > 0$ we can divide.

> **Theorem 3.3 (population regression coefficients)**
>
> If $E[X^2]$ and $E[Y^2]$ are finite and $\operatorname{Var}(X) > 0$, the population regression of $Y$ on $X$ has
> $\beta = \dfrac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)}$ and $\alpha = E[Y] - \beta\,E[X]$.
> Its residual $\varepsilon = Y - \alpha - \beta X$ satisfies $E[\varepsilon] = 0$ and $E[X\varepsilon] = 0$, hence $\operatorname{Cov}(X, \varepsilon) = 0$.

The last sentence is just the two normal equations rewritten. Is the stationary point really a minimum? The matrix of second derivatives of $Q$ is $2\begin{bmatrix} 1 & E[X] \\ E[X] & E[X^2]\end{bmatrix}$. Its top-left entry is positive and its determinant is $4(E[X^2] - E[X]^2) = 4\operatorname{Var}(X) > 0$, so $Q$ is a bowl-shaped (strictly convex) quadratic and the stationary point is its unique minimum. If $\operatorname{Var}(X) = 0$, every person has the same $X$; a line through a single column of points has no defined slope, which is the formula's $0/0$.

Two facts deserve to be named. First, the line passes through the point of means: at $X = E[X]$ it equals $\alpha + \beta E[X] = E[Y]$. Second, the slope is a rescaled correlation: since $\rho_{XY} = \operatorname{Cov}(X, Y)/(\sigma_X\sigma_Y)$ (Chapter 1), $\beta = \rho_{XY}\,\sigma_Y/\sigma_X$. A slope can be large because the correlation is strong or because $Y$ is measured in small units; correlation has no units, the slope has units of $Y$ per unit of $X$.

Compare Theorem 3.3 with Theorem 3.1. The CEF residual is uncorrelated with *every* function of $X$; the regression residual is guaranteed to be uncorrelated with only two, the constant 1 and $X$ itself. Those two orthogonality conditions are exactly the normal equations, and they are all a line can deliver with its two free numbers.

### Regression and the CEF

What does this line have to do with the CEF? Two results answer the question.

> **Theorem 3.4 (linear CEF)**
>
> Suppose $E[X^2]$ and $E[Y^2]$ are finite and $\operatorname{Var}(X) > 0$. If the CEF is linear, $E[Y \mid X] = a_0 + b_0X$ for some numbers $a_0$, $b_0$, then the population regression coincides with it: $\alpha = a_0$ and $\beta = b_0$.

**Proof.** Let $\varepsilon = Y - a_0 - b_0X$. By Theorem 3.1, this CEF residual has $E[\varepsilon] = 0$ and $E[X\varepsilon] = 0$, so $(a_0, b_0)$ solves the two normal equations. The normal equations have only one solution when $\operatorname{Var}(X) > 0$, so $(a_0, b_0) = (\alpha, \beta)$. ∎

> **Theorem 3.5 (regression is the best linear approximation to the CEF)**
>
> For all numbers $a$, $b$: $E\big[(Y - a - bX)^2\big] = E\big[(Y - m(X))^2\big] + E\big[(m(X) - a - bX)^2\big]$. Hence $(\alpha, \beta)$ also minimises $E\big[(m(X) - a - bX)^2\big]$: the population regression line is the line closest to the CEF in mean squared distance, with distances weighted by the distribution of $X$.

**Proof.** Apply the identity of Theorem 3.2 with $h(X) = a + bX$. The first term on the right does not involve $a$ or $b$. So the pair that minimises the left side (by definition, $(\alpha, \beta)$) also minimises the second term on the right. ∎

Theorem 3.5 is the precise sense of this chapter's title: regression is the best linear summary of the CEF. It has a useful consequence. Because $\operatorname{Cov}(X, Y) = \operatorname{Cov}(X, m(X))$ (Exercise 17 asks you to prove it with the law of iterated expectations), the slope can be computed from the CEF alone,

$$
\beta = \frac{\operatorname{Cov}\big(X, E[Y \mid X]\big)}{\operatorname{Var}(X)} .
$$

If you knew only the group averages and the group sizes, a regression of the averages on $X$, weighting each group by its share of the population, would return the same line as the regression on individual data.

An analogy helps here. The CEF is like a mountain road that bends; the regression line is the straight tunnel an engineer would drill to stay as close to the road as possible, where "close" counts the busiest stretches (the most common values of $X$) most heavily. The analogy breaks in one respect: an engineer could choose any criterion of closeness, while regression's criterion is fixed at squared distance weighted by probability, and a different criterion would give a different line.

> **Worked example 3.1: a curved CEF and its regression line**
>
> In a population of young workers, years of schooling $X$ take the values 12, 14 and 16 with probabilities 0.5, 0.2 and 0.3. Average log hourly earnings are $m(12) = 2.4$, $m(14) = 2.5$ and $m(16) = 2.9$, and within every schooling group log earnings have variance 0.25.
>
> *Moments of $X$.* $E[X] = 12(0.5) + 14(0.2) + 16(0.3) = 6 + 2.8 + 4.8 = 13.6$. $E[X^2] = 144(0.5) + 196(0.2) + 256(0.3) = 72 + 39.2 + 76.8 = 188$, so $\operatorname{Var}(X) = 188 - 13.6^2 = 188 - 184.96 = 3.04$.
>
> *Mean of $Y$, by iterated expectations.* $E[Y] = 2.4(0.5) + 2.5(0.2) + 2.9(0.3) = 1.2 + 0.5 + 0.87 = 2.57$.
>
> *Covariance, through the CEF.* $E[X\,m(X)] = 12(2.4)(0.5) + 14(2.5)(0.2) + 16(2.9)(0.3) = 14.4 + 7 + 13.92 = 35.32$, so $\operatorname{Cov}(X, Y) = 35.32 - 13.6(2.57) = 35.32 - 34.952 = 0.368$.
>
> *Coefficients.* $\beta = 0.368/3.04 = 23/190 \approx 0.12105$ and $\alpha = 2.57 - 0.12105(13.6) \approx 0.92368$.
>
> *Line versus CEF.* The line takes the values $2.37632$, $2.61842$ and $2.86053$ at $X = 12, 14, 16$. The CEF minus the line is $0.02368$, $-0.11842$ and $0.03947$. The CEF bends upward (the gain from 14 to 16 years, 0.4, is four times the gain from 12 to 14, 0.1), so no line can pass through all three points. The line splits the difference, and the misses are weighted: $0.5(0.02368) + 0.2(-0.11842) + 0.3(0.03947) = 0.01184 - 0.02368 + 0.01184 = 0$, as the first normal equation demands.
>
> *Mean squared errors.* Predicting by the CEF leaves the within-group variance, $E[(Y - m(X))^2] = 0.25$. Predicting by the line adds the approximation penalty of Theorem 3.5, $0.5(0.02368)^2 + 0.2(0.11842)^2 + 0.3(0.03947)^2 \approx 0.000280 + 0.002805 + 0.000467 = 0.003553$, for a total of $0.253553$. The line loses very little.

The figure shows this example. The three dots are the CEF; their areas are proportional to the probabilities 0.5, 0.2 and 0.3. The straight line is the population regression. Notice that the line passes close to the two heavy dots at 12 and 16 years and lets the light dot at 14 years miss by the most: the probability weights decide where the approximation is allowed to be poor.

<!-- visual:f3-1 -->

Slope 0.121 means that across these groups average log earnings rise by about 0.121 per extra year of schooling, roughly 12 percent per year (for small numbers, a change of $c$ in a logarithm is approximately a $100c$ percent change; Section 3.12 makes this precise). It is a summary of a non-constant relationship: the actual gain is about 5 percent per year between 12 and 14 years and about 20 percent per year between 14 and 16.

## 3.4 When the regressor is a dummy, regression is the CEF

Problem Set II opens with a short proof that is worth doing carefully, because the result is used constantly: when $X$ is a **dummy** (an indicator that equals 0 or 1), the CEF and the regression are the same. To keep the dummy recognisable we call it $D$, with $P(D = 1) = p$ and $0 < p < 1$ so that both groups exist. Write $\mu_1 = E[Y \mid D = 1]$ and $\mu_0 = E[Y \mid D = 0]$.

Intuition first. A two-valued variable has a CEF with only two points, and through two points with different horizontal coordinates there is always exactly one straight line. So the CEF of a dummy is automatically linear, and Theorem 3.4 then says the regression must coincide with it. The problem set asks for a direct proof through the formulas.

> **Theorem 3.6 (regression on a dummy)**
>
> For a Bernoulli regressor $D$ with $0 < p < 1$, the population regression of $Y$ on $D$ has
> $\beta = \dfrac{\operatorname{Cov}(D, Y)}{\operatorname{Var}(D)} = E[Y \mid D = 1] - E[Y \mid D = 0]$ and $\alpha = E[Y] - \beta E[D] = E[Y \mid D = 0]$.
> So $\alpha + \beta D = E[Y \mid D]$: the regression is the CEF.

**Proof.** *Variance.* Chapter 1 showed $\operatorname{Var}(D) = p(1 - p)$, which is positive.

*Covariance.* Because $D$ is 0 or 1, the product $DY$ equals $Y$ when $D = 1$ and 0 otherwise. By iterated expectations, $E[DY] = p\,E[Y \mid D = 1] + (1 - p)\cdot 0 = p\mu_1$. Also $E[Y] = p\mu_1 + (1 - p)\mu_0$ and $E[D] = p$. Therefore

$$
\operatorname{Cov}(D, Y) = E[DY] - E[D]E[Y] = p\mu_1 - p\big(p\mu_1 + (1 - p)\mu_0\big) = p(1 - p)\mu_1 - p(1 - p)\mu_0 = p(1 - p)(\mu_1 - \mu_0) .
$$

*Slope.* Dividing, $\beta = p(1 - p)(\mu_1 - \mu_0)/\big(p(1 - p)\big) = \mu_1 - \mu_0$.

*Intercept.* $\alpha = E[Y] - \beta p = p\mu_1 + (1 - p)\mu_0 - p(\mu_1 - \mu_0) = \mu_0$.

*CEF.* At $D = 0$ the line equals $\alpha = \mu_0$; at $D = 1$ it equals $\alpha + \beta = \mu_1$. These are exactly the two values of the CEF. ∎

The covariance formula is Exercise 12 of Chapter 1; here it delivers the slope. The interpretation is what makes the result so useful. The intercept is the mean outcome in the "0" group and the slope is the *difference in means* between the groups. So everything Chapter 2 did with differences in means (treatment-control contrasts, their standard errors, two-sample tests) can be redone as a regression. Section 3.11 shows that the sample version holds exactly, number for number.

> **Worked example 3.2: a college dummy**
>
> Let $D = 1$ for workers with a college degree, with $p = 0.3$. Mean log earnings are $\mu_1 = 3.1$ for graduates and $\mu_0 = 2.6$ for everyone else.
>
> $\operatorname{Var}(D) = 0.3 \times 0.7 = 0.21$ and $\operatorname{Cov}(D, Y) = 0.21 \times (3.1 - 2.6) = 0.105$, so $\beta = 0.105/0.21 = 0.5$.
>
> $E[Y] = 0.3(3.1) + 0.7(2.6) = 0.93 + 1.82 = 2.75$, so $\alpha = 2.75 - 0.5(0.3) = 2.6 = \mu_0$.
>
> The regression line is $2.6 + 0.5D$: it predicts 2.6 for non-graduates and 3.1 for graduates, the two group means. The share $p$ affected $\operatorname{Var}(D)$ and $\operatorname{Cov}(D, Y)$, but it cancelled from the slope.

A caution about the word "effect". The slope $\mu_1 - \mu_0$ compares graduates with non-graduates. Graduates may differ from non-graduates in family background, ability and ambition, so $0.5$ is a difference in averages, not necessarily what a degree would do for a randomly chosen person. Exactly as in Chapter 2, the difference in means has a causal interpretation when $D$ is randomly assigned, as in an experiment.

## 3.5 Ordinary least squares in a sample

### From population to sample

The population regression is defined by the joint distribution of $(X, Y)$, which we never see. What we see is a sample of $n$ people, $(X_1, Y_1), \ldots, (X_n, Y_n)$. Chapter 2 estimated a population mean $\mu$ by the sample mean $\bar Y$, replacing an expectation by an average. The same **analogy principle** works here: replace every population moment in Theorem 3.3 by its sample counterpart. With $\bar X = \frac1n\sum_i X_i$ and $\bar Y = \frac1n\sum_i Y_i$, the sample analogue of the slope is

$$
\hat\beta = \frac{\sum_{i=1}^n (X_i - \bar X)(Y_i - \bar Y)}{\sum_{i=1}^n (X_i - \bar X)^2}, \qquad \hat\alpha = \bar Y - \hat\beta\,\bar X .
$$

The hat on a symbol means "estimate of". The numerator is $n$ times the sample covariance (with divisor $n$) and the denominator is $n$ times the sample variance; the factors of $n$ cancel, and they would also cancel with divisor $n - 1$, so the convention does not matter for the slope. We need the $X_i$ not all equal, so that the denominator is positive. A shorthand we use throughout: $\mathrm{SST}_X = \sum_i (X_i - \bar X)^2$, the total sum of squares of $X$.

### The same answer from least squares

The name **ordinary least squares** (OLS) comes from a second route to the same formulas: mimic the definition of the population regression, not its solution. The sample analogue of $E[(Y - a - bX)^2]$ is the average of $(Y_i - a - bX_i)^2$; dropping the harmless factor $1/n$, choose $a$ and $b$ to minimise the **sum of squared residuals**

$$
S(a, b) = \sum_{i=1}^n (Y_i - a - bX_i)^2 .
$$

Each term is the squared vertical distance between the point $(X_i, Y_i)$ and the line. Setting the partial derivatives to zero,

$$
\frac{\partial S}{\partial a} = -2\sum_{i=1}^n (Y_i - a - bX_i) = 0, \qquad
\frac{\partial S}{\partial b} = -2\sum_{i=1}^n X_i(Y_i - a - bX_i) = 0 .
$$

These are the **sample normal equations**, the averages that replace the expectations in Section 3.3. The first, divided by $-2n$, reads $\bar Y - a - b\bar X = 0$, so $\hat\alpha = \bar Y - \hat\beta\bar X$. Substitute into the second:

$$
\sum_{i=1}^n X_i\big[(Y_i - \bar Y) - \hat\beta(X_i - \bar X)\big] = 0
\quad\Longrightarrow\quad
\hat\beta = \frac{\sum_i X_i(Y_i - \bar Y)}{\sum_i X_i(X_i - \bar X)} .
$$

This matches the earlier formula because of a small identity used again and again below: since $\sum_i (Y_i - \bar Y) = n\bar Y - n\bar Y = 0$, we may subtract $\bar X$ times that zero, so

$$
\sum_i X_i(Y_i - \bar Y) = \sum_i (X_i - \bar X)(Y_i - \bar Y) = \sum_i (X_i - \bar X)Y_i ,
$$

and likewise $\sum_i X_i(X_i - \bar X) = \sum_i (X_i - \bar X)^2 = \mathrm{SST}_X$. In words: when one factor is a deviation from its mean, it makes no difference whether the other factor is centred. The second-order condition is the sample version of Section 3.3: the determinant of the matrix of second derivatives is $4\big(n\sum_i X_i^2 - (\sum_i X_i)^2\big) = 4n\,\mathrm{SST}_X > 0$.

Two routes, one answer: the method of moments (copy the formula) and least squares (copy the criterion) agree. That agreement is why OLS is the default estimator of the population regression.

> **Worked example 3.3: OLS by hand**
>
> Six workers report years of schooling $X$ and hourly wages $Y$ in dollars: $(8, 9)$, $(10, 12)$, $(12, 13)$, $(12, 15)$, $(14, 17)$, $(16, 18)$.
>
> *Means.* $\bar X = (8 + 10 + 12 + 12 + 14 + 16)/6 = 72/6 = 12$ and $\bar Y = (9 + 12 + 13 + 15 + 17 + 18)/6 = 84/6 = 14$.
>
> *Deviations.* $X_i - \bar X = -4, -2, 0, 0, 2, 4$ and $Y_i - \bar Y = -5, -2, -1, 1, 3, 4$.
>
> *Sums.* Cross-products: $20 + 4 + 0 + 0 + 6 + 16 = 46$. Squares of $X$ deviations: $16 + 4 + 0 + 0 + 4 + 16 = 40 = \mathrm{SST}_X$.
>
> *Coefficients.* $\hat\beta = 46/40 = 1.15$ and $\hat\alpha = 14 - 1.15 \times 12 = 14 - 13.8 = 0.2$.
>
> The fitted line is $\hat Y = 0.2 + 1.15X$: each extra year of schooling goes with 1.15 dollars more per hour, on average in this sample. The intercept, 0.2 dollars at zero years of schooling, lies far outside the data (no one here has fewer than 8 years) and should not be interpreted; it is simply where the line must sit for the slope to fit the data.

Look at the figure. It plots the six workers, the fitted line, and a vertical segment from each point to the line. Those segments are the residuals that least squares makes small in the squared sense. The open circle marks the point of means $(12, 14)$; the line passes through it, as the first normal equation requires.

<!-- visual:f3-2 -->

Why is *this* line the best? It is one thing to derive it, another to feel it. The interactive below starts from the same six workers. You can drag any point and the OLS line, its coefficients and its sum of squared residuals update at once. A second, manual line has its own slope and intercept sliders; its squared residuals are drawn as squares, and the readout compares its sum with the OLS sum. Try to beat least squares: you cannot. At the default manual line, $\hat Y = 2 + X$, the residuals are $-1, 0, -1, 1, 1, 0$ and the sum of squares is 4, against 3.10 for OLS. Drag one point far upward and watch how strongly a single outlier pulls the line: because errors are squared, a point twice as far away counts four times as much.

<!-- visual:i3-1 -->

## 3.6 Fitted values and residuals

For each observation define the **fitted value** $\hat Y_i = \hat\alpha + \hat\beta X_i$, the height of the line at $X_i$, and the **residual** $\hat\varepsilon_i = Y_i - \hat Y_i$, the vertical miss. Every observation splits as $Y_i = \hat Y_i + \hat\varepsilon_i$: fitted part plus residual. This is the sample mirror of the decomposition $Y = \alpha + \beta X + \varepsilon$.

> **Theorem 3.7 (algebra of OLS residuals)**
>
> For OLS with an intercept: (a) $\sum_i \hat\varepsilon_i = 0$; (b) $\sum_i X_i\hat\varepsilon_i = 0$; (c) $\sum_i \hat Y_i\hat\varepsilon_i = 0$; (d) the average fitted value equals $\bar Y$; (e) the point $(\bar X, \bar Y)$ lies on the fitted line.

**Proof.** (a) and (b) are the two sample normal equations, with $\hat\varepsilon_i = Y_i - \hat\alpha - \hat\beta X_i$. (c) $\sum_i \hat Y_i\hat\varepsilon_i = \hat\alpha\sum_i\hat\varepsilon_i + \hat\beta\sum_i X_i\hat\varepsilon_i = 0 + 0$ by (a) and (b). (d) Average $Y_i = \hat Y_i + \hat\varepsilon_i$ over $i$ and use (a). (e) $\hat\alpha + \hat\beta\bar X = \bar Y$ is the first normal equation. ∎

These properties are *algebraic*: they hold in every data set, with no statistical assumption, simply because OLS chose the line that way. They say that the residuals are uncorrelated in the sample with the regressor and with the fitted values. That is why a plot of residuals against $X$ never shows a linear trend after OLS; if it shows a *curved* pattern, the CEF is not linear, and the line is a compromise as in Worked example 3.1.

In Worked example 3.3 the fitted values are $9.4$, $11.7$, $14.0$, $14.0$, $16.3$, $18.6$ and the residuals are $-0.4$, $0.3$, $-1.0$, $1.0$, $0.7$, $-0.6$. Check (a): $-0.4 + 0.3 - 1.0 + 1.0 + 0.7 - 0.6 = 0$. Check (b): $8(-0.4) + 10(0.3) + 12(-1.0) + 12(1.0) + 14(0.7) + 16(-0.6) = -3.2 + 3 - 12 + 12 + 9.8 - 9.6 = 0$. Check (d): the fitted values add up to 84, average 14.

### Residuals are not errors

It is tempting to treat $\hat\varepsilon_i$ as if it were $\varepsilon_i$. They are different objects. The error $\varepsilon_i = Y_i - \alpha - \beta X_i$ uses the unknown population line, and we never observe it. The residual uses the estimated line. Subtracting,

$$
\hat\varepsilon_i = \varepsilon_i - (\hat\alpha - \alpha) - (\hat\beta - \beta)X_i .
$$

The residuals inherit two exact linear restrictions, (a) and (b), that the errors need not satisfy: the errors in a sample do not add up to exactly zero. As a result, residuals are on average a little *smaller* in magnitude than errors, because the line was fitted to the very points it is measured against. Section 3.8 shows that this costs exactly two degrees of freedom when we estimate the error variance.

## 3.7 Goodness of fit and R-squared

### How much of the variation does the line capture?

Once we have a line, a natural question is how well it fits. Define three sums of squares:

$$
\mathrm{SST} = \sum_{i=1}^n (Y_i - \bar Y)^2, \qquad
\mathrm{SSE} = \sum_{i=1}^n (\hat Y_i - \bar Y)^2, \qquad
\mathrm{SSR} = \sum_{i=1}^n \hat\varepsilon_i^{\,2} .
$$

$\mathrm{SST}$ is the total variation of $Y$ around its mean; $\mathrm{SSE}$ is the variation of the fitted values (the *explained* sum of squares); $\mathrm{SSR}$ is the *residual* sum of squares. A word on names: these abbreviations follow Wooldridge, the course's textbook, but software differs. SAS labels the explained sum "Model" and the residual sum "Error". Read the labels, not the letters.

> **Theorem 3.8 (analysis of variance)**
>
> For OLS with an intercept, $\mathrm{SST} = \mathrm{SSE} + \mathrm{SSR}$.

**Proof.** Write $Y_i - \bar Y = (\hat Y_i - \bar Y) + \hat\varepsilon_i$ and square:

$$
\sum_i (Y_i - \bar Y)^2 = \sum_i (\hat Y_i - \bar Y)^2 + 2\sum_i (\hat Y_i - \bar Y)\hat\varepsilon_i + \sum_i \hat\varepsilon_i^{\,2} .
$$

The cross term is $2\big(\sum_i \hat Y_i\hat\varepsilon_i - \bar Y\sum_i\hat\varepsilon_i\big) = 2(0 - 0)$ by Theorem 3.7(c) and (a). ∎

The intercept matters: without one, (a) can fail and the decomposition can break. The **coefficient of determination** is

$$
R^2 = \frac{\mathrm{SSE}}{\mathrm{SST}} = 1 - \frac{\mathrm{SSR}}{\mathrm{SST}} ,
$$

the fraction of the sample variation in $Y$ accounted for by the line. By Theorem 3.8 both pieces are non-negative, so $0 \le R^2 \le 1$ (we need $\mathrm{SST} > 0$, that is, the $Y_i$ not all equal). $R^2 = 1$ means every point lies on the line; $R^2 = 0$ means $\hat\beta = 0$ and the line is flat at $\bar Y$.

### R-squared in a bivariate regression is a squared correlation

The fitted values are $\hat Y_i - \bar Y = \hat\beta(X_i - \bar X)$ (subtract $\bar Y = \hat\alpha + \hat\beta\bar X$ from $\hat Y_i = \hat\alpha + \hat\beta X_i$). So

$$
\mathrm{SSE} = \hat\beta^2\,\mathrm{SST}_X
= \frac{\big[\sum_i (X_i - \bar X)(Y_i - \bar Y)\big]^2}{\mathrm{SST}_X^{\,2}}\,\mathrm{SST}_X ,
\qquad
R^2 = \frac{\big[\sum_i (X_i - \bar X)(Y_i - \bar Y)\big]^2}{\sum_i (X_i - \bar X)^2\,\sum_i (Y_i - \bar Y)^2} = r_{XY}^2 ,
$$

where $r_{XY}$ is the sample correlation of $X$ and $Y$. With one regressor, $R^2$ is exactly the square of the correlation; it is symmetric in $X$ and $Y$, so regressing $X$ on $Y$ gives the same $R^2$ (Exercise 8). It is also the squared correlation between $Y_i$ and $\hat Y_i$, a version that carries over to regressions with many regressors (Exercise 6).

> **Worked example 3.4: decomposing the variation**
>
> For the six workers of Worked example 3.3:
>
> $\mathrm{SST} = 25 + 4 + 1 + 1 + 9 + 16 = 56$ (squares of $Y_i - \bar Y$).
>
> $\mathrm{SSE} = \hat\beta^2\,\mathrm{SST}_X = 1.15^2 \times 40 = 1.3225 \times 40 = 52.9$.
>
> $\mathrm{SSR} = 0.16 + 0.09 + 1 + 1 + 0.49 + 0.36 = 3.10$ (squares of the residuals).
>
> Check: $52.9 + 3.10 = 56$. So $R^2 = 52.9/56 \approx 0.9446$, and the correlation is $r = 46/\sqrt{40 \times 56} = 46/\sqrt{2240} \approx 0.9719$, whose square is again $0.9446$. Schooling accounts for about 94 percent of the wage variation in this tiny invented sample, far more than in any real one.

### What R-squared does and does not tell you

$R^2$ measures how tightly the points cluster around the line *in this sample*. It is often over-read. Four cautions:

- It says nothing about causality. A regression of ice-cream sales on drownings can have a high $R^2$; both are driven by summer weather.
- A low $R^2$ does not mean the slope is badly estimated. Individual earnings vary for countless reasons besides schooling, so $R^2$ in earnings regressions is typically small, yet with thousands of observations the slope can be estimated very precisely (Worked example 3.5).
- It depends on the spread of $X$ in the sample. Since $\mathrm{SSE} = \hat\beta^2\mathrm{SST}_X$, the same CEF sampled over a wider range of $X$ yields a larger $R^2$, though nothing about the relationship has changed.
- It is a descriptive statistic of the fitted line, not a test of whether the CEF is linear. A curved CEF can still produce a high $R^2$, as in Worked example 3.1: there the CEF has variance $\operatorname{Var}(m(X)) = 0.0481$, the line's values have variance $\beta^2\operatorname{Var}(X) = 0.0445$, so the line reproduces about 93 percent of the variation of the CEF even though the CEF is visibly curved.

The companion measure of fit is the **standard error of the regression**, $s = \sqrt{\mathrm{SSR}/(n - 2)}$, called "Root MSE" in SAS output. It is in the units of $Y$ and estimates the typical size of the error $\varepsilon$; Section 3.8 explains the divisor $n - 2$. For the six workers, $s = \sqrt{3.10/4} = \sqrt{0.775} \approx 0.880$ dollars.

> **Worked example 3.5: reading a regression printout from the course**
>
> The 14.32 recitation notes "Implementation of IV and Two-Stage Least Squares" (James Berry, Spring 2007) print a "Simple OLS" regression, run in SAS, of log wages (the variable lwage) on years of education (educ) for $n = 3010$ individuals, from the data Card (1995) used to study schooling. The printout reports: Model sum of squares 58.51536 with 1 degree of freedom; Error sum of squares 534.12627 with 3008 degrees of freedom; Corrected Total 592.64163 with 3009; Root MSE 0.42139; Dependent Mean 6.26183; R-Square 0.0987; intercept 5.57088 (standard error 0.03883); educ slope 0.05209 (standard error 0.00287); F value 329.54.
>
> *Decomposition.* $58.51536 + 534.12627 = 592.64163$: $\mathrm{SSE} + \mathrm{SSR} = \mathrm{SST}$, Theorem 3.8.
>
> *R-squared.* $58.51536/592.64163 \approx 0.0987$. Education accounts for under 10 percent of the variation in log wages, and the correlation between the two is $\sqrt{0.0987} \approx 0.314$.
>
> *Root MSE.* The error mean square is $534.12627/3008 \approx 0.17757$, and its square root is $0.42139$: the typical deviation of a log wage from the line is about 0.42 log points.
>
> *Slope.* $0.05209$: on average, each extra year of education goes with about 5.2 percent higher wages. Its $t$ statistic is $0.05209/0.00287 \approx 18.15$, and a 95 percent interval is $0.05209 \pm 1.96(0.00287) = (0.0465,\ 0.0577)$. With 3010 observations the slope is pinned down tightly even though $R^2$ is low.
>
> *F value.* In a bivariate regression, $F = \mathrm{SSE}/(\mathrm{SSR}/(n-2)) = 58.51536/0.17757 \approx 329.5$, and it equals the square of the slope's $t$ statistic up to rounding ($18.15^2 \approx 329.4$). Chapter 5 uses the F statistic for several coefficients at once.
>
> *A hidden consistency check.* Section 3.8 shows $\mathrm{se}(\hat\beta) = s/\sqrt{\mathrm{SST}_X}$. Solving, $\mathrm{SST}_X = 0.17757/0.00287^2 \approx 21{,}558$. The same notes' next printout (the "first stage") regresses educ on another variable in the same 3010 observations and reports a Corrected Total sum of squares for educ of 21562: the two agree up to the rounding of the printed standard error. And $\hat\beta^2\,\mathrm{SST}_X = 0.05209^2 \times 21562 \approx 58.5$ reproduces the Model sum of squares.

## 3.8 The sampling distribution of the OLS estimates

### Another sample, another line

Draw a second sample of six workers from the same population and the fitted line will be different. $\hat\alpha$ and $\hat\beta$ are functions of random data, so they are random variables with **sampling distributions**, exactly as $\bar Y$ was in Chapter 2. The course's lecture notes 7 and 8 are devoted to these distributions. To say anything precise we need assumptions about how the data were generated. The standard list is called the **classical assumptions**:

1. **A1 (linear model).** In the population, $Y = \alpha + \beta X + \varepsilon$ for some numbers $\alpha$, $\beta$.
2. **A2 (random sampling).** The pairs $(X_i, Y_i)$, $i = 1, \ldots, n$, are independent draws from that population, so $Y_i = \alpha + \beta X_i + \varepsilon_i$ with the $\varepsilon_i$ independent across people.
3. **A3 (variation in the regressor).** The sample values $X_1, \ldots, X_n$ are not all equal, so $\mathrm{SST}_X > 0$.
4. **A4 (zero conditional mean).** $E[\varepsilon \mid X] = 0$.
5. **A5 (homoskedasticity).** $\operatorname{Var}(\varepsilon \mid X) = \sigma^2$, the same number for every value of $X$.
6. **A6 (normality, optional).** Conditional on $X$, $\varepsilon$ is normally distributed.

Read A1 and A4 together through the lens of Sections 3.2 and 3.3: together they say that the CEF is the line $\alpha + \beta x$. "Homoskedastic" is Greek for "equal scatter": the spread of $Y$ around the CEF is the same for every value of $X$. Its failure, **heteroskedasticity**, is the subject of Chapter 7.

All the results in this section are **conditional on the regressors**: we fix the sample values $X_1, \ldots, X_n$ and ask how the estimates vary over repeated draws of the errors. This is the natural question ("given the schooling levels in my sample, how much does chance move my slope?") and it makes the algebra simple, because the $X_i$ can be treated as constants. We abbreviate conditioning on all of $X_1, \ldots, X_n$ by writing "$\mid \mathbf{X}$". Under random sampling, A4 and A5 imply $E[\varepsilon_i \mid \mathbf{X}] = 0$ and $\operatorname{Var}(\varepsilon_i \mid \mathbf{X}) = \sigma^2$, because person $i$'s error is independent of everyone else's regressor.

### The slope as a weighted sum of the Y values

The key to everything is to write $\hat\beta$ as a linear combination of the $Y_i$. By the identity of Section 3.5, $\sum_i (X_i - \bar X)(Y_i - \bar Y) = \sum_i (X_i - \bar X)Y_i$, so

$$
\hat\beta = \sum_{i=1}^n w_iY_i, \qquad w_i = \frac{X_i - \bar X}{\mathrm{SST}_X} .
$$

The weights depend only on the regressors, so given $\mathbf{X}$ they are constants. They have three properties, each a one-line check:

$$
\sum_i w_i = \frac{\sum_i (X_i - \bar X)}{\mathrm{SST}_X} = 0, \qquad
\sum_i w_iX_i = \frac{\sum_i (X_i - \bar X)X_i}{\mathrm{SST}_X} = \frac{\mathrm{SST}_X}{\mathrm{SST}_X} = 1, \qquad
\sum_i w_i^2 = \frac{\sum_i (X_i - \bar X)^2}{\mathrm{SST}_X^{\,2}} = \frac{1}{\mathrm{SST}_X} .
$$

Now substitute the model $Y_i = \alpha + \beta X_i + \varepsilon_i$:

$$
\hat\beta = \alpha\sum_i w_i + \beta\sum_i w_iX_i + \sum_i w_i\varepsilon_i = \beta + \sum_{i=1}^n w_i\varepsilon_i .
$$

This is the central equation of the section. The estimate equals the truth plus a weighted sum of the errors. Observations with $X_i$ far from $\bar X$ get large weights: they have the most leverage over the slope, which is the seesaw intuition that points far from the middle move a line most.

For the six workers of Worked example 3.3, $\mathrm{SST}_X = 40$ and the weights are $-0.1$, $-0.05$, $0$, $0$, $0.05$, $0.1$. Check: $0.1 \times 18 + 0.05 \times 17 - 0.05 \times 12 - 0.1 \times 9 = 1.8 + 0.85 - 0.6 - 0.9 = 1.15 = \hat\beta$. The two workers with exactly average schooling have weight zero: they do not affect the slope at all (they do affect the intercept).

### Unbiasedness

> **Theorem 3.9 (OLS is unbiased)**
>
> Under A1 to A4, $E[\hat\beta \mid \mathbf{X}] = \beta$ and $E[\hat\alpha \mid \mathbf{X}] = \alpha$. Hence also $E[\hat\beta] = \beta$ and $E[\hat\alpha] = \alpha$ (the unconditional statements assume the expectations exist, and refer to samples in which A3 holds).

**Proof.** Given $\mathbf{X}$ the weights are constants, so $E[\hat\beta \mid \mathbf{X}] = \beta + \sum_i w_i\,E[\varepsilon_i \mid \mathbf{X}] = \beta + 0$ by A4 and A2. For the intercept, average the model over the sample: $\bar Y = \alpha + \beta\bar X + \bar\varepsilon$, where $\bar\varepsilon$ is the average error. Then

$$
\hat\alpha = \bar Y - \hat\beta\bar X = \alpha - (\hat\beta - \beta)\bar X + \bar\varepsilon ,
$$

and both $\hat\beta - \beta$ and $\bar\varepsilon$ have conditional mean zero. The unconditional statements follow from the law of iterated expectations: $E[\hat\beta] = E\big[E[\hat\beta \mid \mathbf{X}]\big] = E[\beta] = \beta$. ∎

A3 was used silently: without it the weights are not defined. A5 was not used at all. Unbiasedness survives heteroskedasticity; it does not survive a failure of A4, as the omitted-variable bias of Chapter 4 will show.

### Variance

> **Theorem 3.10 (variances of the OLS estimates)**
>
> Under A1 to A5,
> $\operatorname{Var}(\hat\beta \mid \mathbf{X}) = \dfrac{\sigma^2}{\mathrm{SST}_X}$, $\operatorname{Var}(\hat\alpha \mid \mathbf{X}) = \dfrac{\sigma^2\sum_i X_i^2}{n\,\mathrm{SST}_X}$, and $\operatorname{Cov}(\hat\alpha, \hat\beta \mid \mathbf{X}) = -\dfrac{\bar X\sigma^2}{\mathrm{SST}_X}$.

**Proof of the slope variance.** Given $\mathbf{X}$, $\hat\beta - \beta = \sum_i w_i\varepsilon_i$ is a sum of independent terms (A2), so its variance is the sum of the variances, and each term has variance $w_i^2\sigma^2$ (A5 and the rule $\operatorname{Var}(cZ) = c^2\operatorname{Var}(Z)$ from Chapter 1):

$$
\operatorname{Var}(\hat\beta \mid \mathbf{X}) = \sum_i w_i^2\sigma^2 = \sigma^2\sum_i w_i^2 = \frac{\sigma^2}{\mathrm{SST}_X} .
$$

The intercept variance and the covariance follow from the representation of $\hat\alpha$ above, once one shows that $\bar\varepsilon$ and $\hat\beta$ are uncorrelated; that is Exercise 10. ∎

Read the slope formula as a recipe for precision. The variance is larger when the errors are noisier ($\sigma^2$ large) and smaller when the regressor is more spread out ($\mathrm{SST}_X$ large). Since $\mathrm{SST}_X = n \times$ (sample variance of $X$ with divisor $n$), the variance is roughly $\sigma^2/(n\operatorname{Var}(X))$ and the standard deviation shrinks like $1/\sqrt{n}$, the same rate as for $\bar Y$ in Chapter 2. A design lesson follows: if you can choose the values of $X$ (as in an experiment that sets dosages or subsidy levels), spreading them out buys precision as surely as adding observations does (Exercise 13).

The figure shows the sampling distribution in a controlled setting. The population line is $Y = 1 + 0.5X + \varepsilon$ with normal errors of standard deviation $\sigma = 2$, and each sample has $n = 20$ observations. In the first design $X$ takes the values $1, 2, \ldots, 10$ twice, so $\mathrm{SST}_X = 2\sum_{k=1}^{10}(k - 5.5)^2 = 2 \times 82.5 = 165$ and the slope has standard deviation $2/\sqrt{165} \approx 0.156$. In the second design the same values are stretched to twice their distance from 5.5, which multiplies $\mathrm{SST}_X$ by 4 and halves the standard deviation, to about $0.078$. Each histogram collects the slopes from 5000 simulated samples; both centre on the true 0.5 (unbiasedness) and the curves are the normal densities with the theoretical standard deviations.

<!-- visual:f3-3 -->

### Estimating the error variance

The formula $\sigma^2/\mathrm{SST}_X$ contains the unknown $\sigma^2 = \operatorname{Var}(\varepsilon)$. If we could see the errors we would average their squares. We see residuals instead, and they are slightly too small (Section 3.6), so the plain average of squared residuals underestimates $\sigma^2$. The fix is the divisor $n - 2$:

> **Theorem 3.11 (an unbiased estimator of the error variance)**
>
> Under A1 to A5, $s^2 = \dfrac{\mathrm{SSR}}{n - 2} = \dfrac{1}{n - 2}\sum_i\hat\varepsilon_i^{\,2}$ satisfies $E[s^2 \mid \mathbf{X}] = \sigma^2$.

**Proof.** Write $x_i = X_i - \bar X$ for short. Subtracting $\bar Y = \hat\alpha + \hat\beta\bar X$ from $Y_i$, and $\bar Y = \alpha + \beta\bar X + \bar\varepsilon$ from the model, gives two expressions for $Y_i - \bar Y$: $\hat\beta x_i + \hat\varepsilon_i$ and $\beta x_i + \varepsilon_i - \bar\varepsilon$. Equating them,

$$
\hat\varepsilon_i = (\varepsilon_i - \bar\varepsilon) - (\hat\beta - \beta)x_i .
$$

Square and add over $i$:

$$
\mathrm{SSR} = \sum_i(\varepsilon_i - \bar\varepsilon)^2 - 2(\hat\beta - \beta)\sum_i x_i(\varepsilon_i - \bar\varepsilon) + (\hat\beta - \beta)^2\sum_i x_i^2 .
$$

The middle sum is $\sum_i x_i\varepsilon_i$ (because $\sum_i x_i = 0$), which is $\mathrm{SST}_X(\hat\beta - \beta)$ by the central equation. The last sum is $\mathrm{SST}_X$. So

$$
\mathrm{SSR} = \sum_i(\varepsilon_i - \bar\varepsilon)^2 - (\hat\beta - \beta)^2\,\mathrm{SST}_X .
$$

Take conditional expectations. The errors are independent with mean 0 and variance $\sigma^2$, so the first term has expectation $(n - 1)\sigma^2$: this is the calculation Chapter 2 used to show that the sample variance with divisor $n - 1$ is unbiased. In the second term, $E[(\hat\beta - \beta)^2 \mid \mathbf{X}] = \operatorname{Var}(\hat\beta \mid \mathbf{X}) = \sigma^2/\mathrm{SST}_X$, so it has expectation $\sigma^2$. Therefore $E[\mathrm{SSR} \mid \mathbf{X}] = (n - 1)\sigma^2 - \sigma^2 = (n - 2)\sigma^2$. ∎

The pattern is the one from Chapter 2: estimating one mean costs one degree of freedom; estimating a line, with two coefficients, costs two. The **standard errors** replace $\sigma$ by $s$ in Theorem 3.10:

$$
\mathrm{se}(\hat\beta) = \frac{s}{\sqrt{\mathrm{SST}_X}}, \qquad \mathrm{se}(\hat\alpha) = s\sqrt{\frac{\sum_i X_i^2}{n\,\mathrm{SST}_X}} .
$$

### The shape of the distribution, and inference

Unbiasedness and the variance formula describe the centre and the spread. For confidence intervals and tests we need the shape. If A6 holds, $\hat\beta - \beta = \sum_i w_i\varepsilon_i$ is a fixed linear combination of independent normal variables, hence exactly normal: $\hat\beta \mid \mathbf{X} \sim N(\beta, \sigma^2/\mathrm{SST}_X)$. Replacing $\sigma$ by $s$ turns the standardized slope into a $t$ statistic, and a standard result (stated without proof, as for the sample mean in Chapter 2) is that

$$
t = \frac{\hat\beta - \beta}{\mathrm{se}(\hat\beta)} \sim t_{n-2}
$$

exactly, under A1 to A6: a $t$ distribution with $n - 2$ degrees of freedom. A 95 percent confidence interval is $\hat\beta \pm t_{n-2,\,0.975}\,\mathrm{se}(\hat\beta)$, and the hypothesis $\beta = \beta_0$ is rejected at the 5 percent level when $|\hat\beta - \beta_0|/\mathrm{se}(\hat\beta)$ exceeds $t_{n-2,\,0.975}$. Section 3.10 shows that in large samples normality is not needed.

> **Worked example 3.6: standard errors for the six workers**
>
> From Worked examples 3.3 and 3.4: $n = 6$, $\mathrm{SSR} = 3.10$, $\mathrm{SST}_X = 40$, $\sum_i X_i^2 = 64 + 100 + 144 + 144 + 196 + 256 = 904$.
>
> $s^2 = 3.10/4 = 0.775$.
>
> $\mathrm{se}(\hat\beta) = \sqrt{0.775/40} = \sqrt{0.019375} \approx 0.1392$.
>
> $\mathrm{se}(\hat\alpha) = \sqrt{0.775 \times 904/(6 \times 40)} = \sqrt{700.6/240} = \sqrt{2.9192} \approx 1.7086$.
>
> With $n - 2 = 4$ degrees of freedom, $t_{4,\,0.975} = 2.776$. The 95 percent interval for the slope is $1.15 \pm 2.776 \times 0.1392 = 1.15 \pm 0.3864 = (0.764,\ 1.536)$ dollars per year. The test of $\beta = 0$ has $t = 1.15/0.1392 \approx 8.26$, far beyond 2.776, so the hypothesis of no relationship is rejected. (With only six observations, the exact $t$ result leans heavily on A6; Section 3.10 explains why large samples free us from it.)

## 3.9 The Gauss–Markov theorem

### Why not some other line?

OLS is not the only way to estimate a slope. You could draw a line through the two most extreme points. You could split the sample into a low-$X$ half and a high-$X$ half and join the two group means. Both are sensible and both are unbiased under the classical assumptions. Why prefer OLS? The course outline names the answer next to the sampling distribution: the **Gauss–Markov theorem**.

Call an estimator **linear** if it has the form $\tilde\beta = \sum_i c_iY_i$ with weights $c_i$ that depend only on $X_1, \ldots, X_n$. OLS is linear with $c_i = w_i$, and so are the two alternatives just described. Call it **unbiased** if $E[\tilde\beta \mid \mathbf{X}] = \beta$ whatever the true values of $\alpha$ and $\beta$.

> **Theorem 3.12 (Gauss–Markov)**
>
> Under A1 to A5, the OLS slope has the smallest conditional variance among all linear unbiased estimators of $\beta$: for any such $\tilde\beta$, $\operatorname{Var}(\tilde\beta \mid \mathbf{X}) \ge \operatorname{Var}(\hat\beta \mid \mathbf{X})$, with equality only if $\tilde\beta = \hat\beta$. The same holds for the intercept. In the standard abbreviation, OLS is **BLUE**: the Best Linear Unbiased Estimator.

**Proof (slope).** *Step 1: what unbiasedness requires.* Substituting the model,

$$
\tilde\beta = \sum_i c_i(\alpha + \beta X_i + \varepsilon_i) = \alpha\sum_i c_i + \beta\sum_i c_iX_i + \sum_i c_i\varepsilon_i ,
$$

so $E[\tilde\beta \mid \mathbf{X}] = \alpha\sum_i c_i + \beta\sum_i c_iX_i$. For this to equal $\beta$ for every $\alpha$ and $\beta$ we need $\sum_i c_i = 0$ and $\sum_i c_iX_i = 1$. (Take $\alpha = 1, \beta = 0$ to get the first, then $\alpha = 0, \beta = 1$ to get the second.)

*Step 2: its variance.* As in Theorem 3.10, $\operatorname{Var}(\tilde\beta \mid \mathbf{X}) = \sigma^2\sum_i c_i^2$.

*Step 3: compare with OLS.* Write $c_i = w_i + d_i$, where $d_i = c_i - w_i$ is the difference between the two sets of weights. Both $c$ and $w$ satisfy the two conditions of Step 1, so $\sum_i d_i = 0$ and $\sum_i d_iX_i = 0$. Then

$$
\sum_i w_id_i = \frac{1}{\mathrm{SST}_X}\sum_i (X_i - \bar X)d_i = \frac{1}{\mathrm{SST}_X}\Big(\sum_i X_id_i - \bar X\sum_i d_i\Big) = 0 ,
$$

and so

$$
\sum_i c_i^2 = \sum_i (w_i + d_i)^2 = \sum_i w_i^2 + 2\sum_i w_id_i + \sum_i d_i^2 = \sum_i w_i^2 + \sum_i d_i^2 \;\ge\; \sum_i w_i^2 .
$$

Multiplying by $\sigma^2$: $\operatorname{Var}(\tilde\beta \mid \mathbf{X}) = \operatorname{Var}(\hat\beta \mid \mathbf{X}) + \sigma^2\sum_i d_i^2$. Equality requires every $d_i = 0$, that is $\tilde\beta = \hat\beta$. ∎

**Proof (intercept).** The same three steps work. A linear estimator $\tilde\alpha = \sum_i c_iY_i$ is unbiased for every $\alpha$ and $\beta$ exactly when $\sum_i c_i = 1$ and $\sum_i c_iX_i = 0$, and then $\operatorname{Var}(\tilde\alpha \mid \mathbf{X}) = \sigma^2\sum_i c_i^2$. The OLS weights are $\ell_i = 1/n - \bar X w_i$ (because $\hat\alpha = \bar Y - \hat\beta\bar X$), and they satisfy both conditions: $\sum_i \ell_i = 1 - \bar X\sum_i w_i = 1$ and $\sum_i \ell_iX_i = \bar X - \bar X\sum_i w_iX_i = 0$. Write $c_i = \ell_i + d_i$; then $\sum_i d_i = 0$ and $\sum_i d_iX_i = 0$, so $\sum_i \ell_id_i = \frac1n\sum_i d_i - \bar X\sum_i w_id_i = 0$ (the second sum vanishes by the slope calculation above), and $\sum_i c_i^2 = \sum_i \ell_i^2 + \sum_i d_i^2 \ge \sum_i\ell_i^2$. ∎

The proof has the same structure as the CEF prediction property: a cross term vanishes by orthogonality, leaving "best plus a non-negative penalty". Every competitor's weights are the OLS weights plus a perturbation that is orthogonal to them, and the perturbation can only add noise.

> **Worked example 3.7: OLS against the endpoints line**
>
> For the six workers, the line through the two extreme points $(8, 9)$ and $(16, 18)$ has slope $\tilde\beta = (18 - 9)/(16 - 8) = 9/8 = 1.125$. Its weights are $c_1 = -1/8$, $c_6 = 1/8$, and zero for the other four workers. Check unbiasedness: $\sum_i c_i = 0$ and $\sum_i c_iX_i = (16 - 8)/8 = 1$.
>
> Its variance is $\sigma^2(1/64 + 1/64) = \sigma^2/32 = 0.03125\sigma^2$, against $\sigma^2/40 = 0.025\sigma^2$ for OLS. The difference is $\sigma^2\sum_i d_i^2$ with $d = c - w = (-0.025, 0.05, 0, 0, -0.05, 0.025)$: $\sum_i d_i^2 = 0.000625 + 0.0025 + 0.0025 + 0.000625 = 0.00625$, and indeed $0.025 + 0.00625 = 0.03125$.
>
> The ratio $0.025/0.03125 = 0.8$ is the **relative efficiency** of the endpoints estimator: it extracts as much information from six observations as OLS would from about $0.8 \times 6 = 4.8$. Throwing away the four middle workers wastes information.

### What the theorem does not say

Gauss–Markov is often quoted as "OLS is the best estimator". It says less than that, and the hypotheses matter:

- Only *linear unbiased* estimators compete. A biased estimator can have smaller variance (Exercise 12 gives one: forcing the line through the origin), and when errors are far from normal a nonlinear estimator can beat OLS.
- A5 is essential. Under heteroskedasticity OLS stays unbiased (Theorem 3.9 did not use A5), but it is no longer best: an estimator that gives less weight to noisier observations does better. That is weighted least squares, and the recitation on serial correlation makes the same point for correlated errors, noting that OLS "will not be BLUE" but stays unbiased. Chapter 7 develops both.
- Normality is *not* needed. Gauss–Markov uses only means, variances and independence.

The table summarises which assumptions each result of this chapter uses.

| Result | Assumptions used |
|---|---|
| Normal equations, residual algebra, $R^2$ (Sections 3.5 to 3.7) | A3 only (pure algebra) |
| Unbiasedness of $\hat\alpha$, $\hat\beta$ (Theorem 3.9) | A1 to A4 |
| Variance $\sigma^2/\mathrm{SST}_X$, unbiased $s^2$, Gauss–Markov (Theorems 3.10 to 3.12) | A1 to A5 |
| Exact $t_{n-2}$ distribution of the $t$ statistic in any sample size | A1 to A6 |
| Consistency and asymptotic normality of $\hat\beta$ for the population regression slope (Theorem 3.13) | A2, A3 and finite moments |
| The conventional standard error is valid in large samples | add A5 |

## 3.10 How the classical assumptions are used; the asymptotic distribution of the slope

### What if the CEF is not a line?

The classical assumptions A1 and A4 say that the CEF *is* linear. Section 3.3 argued that the population regression is worth estimating even when it is not: it is the best linear approximation to the CEF. Does OLS still estimate it? And what can we say about the sampling distribution when neither linearity nor normality nor homoskedasticity can be taken for granted? The course outline devotes a lecture to exactly this: "how classical assumptions are used; asymptotic distribution of the sample slope". The answer relies on the large-sample tools of Chapter 2: the law of large numbers, the central limit theorem and Slutsky's theorem.

Throughout this subsection, $\alpha$ and $\beta$ are the population regression coefficients of Theorem 3.3 and $\varepsilon = Y - \alpha - \beta X$ is the population *regression* residual, so that, with no further assumption, $E[\varepsilon] = 0$ and $E[X\varepsilon] = 0$.

> **Theorem 3.13 (asymptotic distribution of the OLS slope)**
>
> Suppose the pairs $(X_i, Y_i)$ are independent draws from a population with $\operatorname{Var}(X) > 0$ and finite fourth moments. Then, as $n \to \infty$, $\hat\beta$ converges in probability to the population regression slope $\beta$, and
>
> $\sqrt{n}\,(\hat\beta - \beta) \overset{d}{\to} N\Big(0,\ \dfrac{E\big[(X - \mu_X)^2\varepsilon^2\big]}{\operatorname{Var}(X)^2}\Big)$, where $\mu_X = E[X]$.

**Proof sketch.** Start from the sample: $Y_i - \bar Y = \beta(X_i - \bar X) + (\varepsilon_i - \bar\varepsilon)$, obtained exactly as in the proof of Theorem 3.11 but with $\varepsilon_i$ now the regression residual. Plug it into $\hat\beta = \sum_i (X_i - \bar X)(Y_i - \bar Y)/\mathrm{SST}_X$ and use $\sum_i (X_i - \bar X)\bar\varepsilon = 0$:

$$
\hat\beta - \beta = \frac{\frac1n\sum_i (X_i - \bar X)\varepsilon_i}{\frac1n\sum_i (X_i - \bar X)^2} .
$$

*Denominator.* By the law of large numbers it converges in probability to $\operatorname{Var}(X)$.

*Numerator.* Split $X_i - \bar X = (X_i - \mu_X) - (\bar X - \mu_X)$:

$$
\frac1n\sum_i (X_i - \bar X)\varepsilon_i = \frac1n\sum_i (X_i - \mu_X)\varepsilon_i - (\bar X - \mu_X)\,\bar\varepsilon .
$$

The variables $Z_i = (X_i - \mu_X)\varepsilon_i$ are independent and identically distributed with mean $E[X\varepsilon] - \mu_XE[\varepsilon] = 0$ and variance $E[(X - \mu_X)^2\varepsilon^2]$ (finite by the moment assumption: finite fourth moments of $X$ and $Y$ give a finite fourth moment of $\varepsilon$, and the Cauchy–Schwarz inequality bounds $E[(X - \mu_X)^2\varepsilon^2]$ by $\sqrt{E[(X - \mu_X)^4]\,E[\varepsilon^4]}$). The law of large numbers sends their average to 0, which gives consistency, and the central limit theorem gives $\sqrt{n}\,\bar Z \overset{d}{\to} N\big(0, E[(X - \mu_X)^2\varepsilon^2]\big)$. The leftover term, multiplied by $\sqrt{n}$, is $\sqrt{n}(\bar X - \mu_X)\cdot\bar\varepsilon$: the first factor settles into a normal distribution and the second goes to 0, so the product goes to 0.

*Combine.* Slutsky's theorem (Chapter 2) lets us divide a numerator that converges in distribution by a denominator that converges in probability to a positive constant. The limit is normal with variance $E[(X - \mu_X)^2\varepsilon^2]/\operatorname{Var}(X)^2$. ∎

Three conclusions follow, and they are the point of the lecture.

- **Normality (A6) is unnecessary in large samples.** Whatever the distribution of the errors, $\hat\beta$ is approximately normal, and $t$ statistics may be compared with the standard normal critical value 1.96.
- **Linearity of the CEF (A1 and A4) is unnecessary for consistency.** OLS always estimates the population regression, the best linear approximation to the CEF. What we lose without A4 is unbiasedness in small samples and, more importantly, any claim that $\beta$ is a "structural" or causal parameter.
- **Homoskedasticity (A5) is what the conventional standard error relies on.** If $E[\varepsilon^2 \mid X] = \sigma^2$, then by iterated expectations $E[(X - \mu_X)^2\varepsilon^2] = E\big[(X - \mu_X)^2E[\varepsilon^2 \mid X]\big] = \sigma^2\operatorname{Var}(X)$, and the asymptotic variance collapses to $\sigma^2/\operatorname{Var}(X)$. Dividing by $n$, that is $\sigma^2/(n\operatorname{Var}(X)) \approx \sigma^2/\mathrm{SST}_X$: the classical formula of Theorem 3.10. Without A5, the classical formula estimates the wrong number.

The general formula is estimated by replacing expectations by sample averages and $\varepsilon_i$ by residuals. That gives the **heteroskedasticity-robust** standard error, which Chapter 7 develops:

$$
\mathrm{se}_{\text{robust}}(\hat\beta) = \frac{\sqrt{\sum_i (X_i - \bar X)^2\,\hat\varepsilon_i^{\,2}}}{\mathrm{SST}_X} .
$$

A subtle point connects this section with Section 3.3. When the CEF is not linear, the regression residual contains the approximation error: $\varepsilon = \big(Y - m(X)\big) + \big(m(X) - \alpha - \beta X\big)$. The first piece has conditional mean zero, and the second is a function of $X$, so the conditional variance is $E[\varepsilon^2 \mid X = x] = \operatorname{Var}(Y \mid X = x) + \big(m(x) - \alpha - \beta x\big)^2$. Even if $Y$ has the same spread at every $x$, the regression residual is heteroskedastic, because the line misses the CEF by different amounts at different points. Nonlinearity alone is a reason to prefer robust standard errors.

> **Worked example 3.8: when the conventional formula misleads**
>
> Let $X$ take the values 0, 1, 2 with probability $1/3$ each, let the CEF be linear, $E[Y \mid X] = \alpha + \beta X$, and let the error variances be $\operatorname{Var}(\varepsilon \mid X = 0) = 1$, $\operatorname{Var}(\varepsilon \mid X = 1) = 1$, $\operatorname{Var}(\varepsilon \mid X = 2) = 4$.
>
> $\mu_X = 1$ and $\operatorname{Var}(X) = \frac13(1 + 0 + 1) = \frac23$.
>
> Correct asymptotic variance: $E[(X - 1)^2\varepsilon^2] = \frac13\big(1 \cdot 1 + 0 \cdot 1 + 1 \cdot 4\big) = \frac53$, so $\sqrt{n}(\hat\beta - \beta)$ has variance $\frac{5/3}{4/9} = \frac{15}{4} = 3.75$.
>
> What the conventional formula targets: $\sigma^2 = E[\varepsilon^2] = \frac13(1 + 1 + 4) = 2$ and $\sigma^2/\operatorname{Var}(X) = 2/(2/3) = 3$.
>
> With $n = 400$ the correct standard error is $\sqrt{3.75/400} \approx 0.0968$, while the conventional one is about $\sqrt{3/400} \approx 0.0866$, 11 percent too small. The conventional formula averages the error variance over all observations, but the slope is driven by the observations far from $\mu_X$ (here $X = 0$ and $X = 2$), and one of those groups is the noisiest. A nominal 95 percent interval built from the conventional standard error, $\hat\beta \pm 1.96 \times 0.0866$, would contain $\beta$ only with probability $P(|Z| \le 1.96 \times 0.0866/0.0968) = P(|Z| \le 1.753) \approx 0.920$, where $Z$ is standard normal.
>
> For the curved CEF of Worked example 3.1 (equal within-group variances 0.25), the same calculations give an asymptotic variance of $0.0827$ for $\sqrt{n}(\hat\beta - \beta)$, against $0.0834$ from the conventional formula. The approximation error induces heteroskedasticity, but because the misses there are small, the two formulas differ by less than 1 percent.

You can explore these results in the interactive. It draws repeated samples from the line $Y = 1 + 0.5X + \varepsilon$ using the first design of the earlier sampling figure ($X = 1, \ldots, 10$, repeated) and shows the histogram of slopes, the theoretical normal curve, and the share of nominal 95 percent intervals that contain the true slope, computed both with the conventional and the robust standard error. With normal homoskedastic errors both cover about 95 percent of the time. Switch the error distribution to "skewed" and the histogram is still close to normal once $n$ is moderate (Theorem 3.13). Switch to "heteroskedastic" (the error standard deviation grows in proportion to $X$, scaled so that the *average* error variance is still $\sigma^2 = 4$) and watch the conventional interval's coverage fall below 95 percent while the robust interval stays close to it. The readouts explain why: at the default settings the true standard deviation of the slope is 0.168, while the conventional formula targets 0.156, because the noisiest observations sit at the high end of $X$, where they have the most leverage.

<!-- visual:i3-2 -->

## 3.11 Regression on a dummy and the two-sample t-test

Problem Set II asks students to "prove by computer" the result of Section 3.4: compare average log wages of men and women aged 40 to 49 with a two-sample t-test, then run the regression of log wages on a sex dummy and see the same numbers come out. It then asks which of the t-test's two standard errors the regression reproduces. The algebra below shows why the numbers must agree, so that the computer check becomes a confirmation rather than a surprise.

Take a sample in which $n_1$ observations have $D_i = 1$ and $n_0$ have $D_i = 0$, with $n = n_1 + n_0$. Let $\bar Y_1$ and $\bar Y_0$ be the two group means and $s_1^2$, $s_0^2$ the two sample variances (divisor $n_j - 1$, as in Chapter 2).

> **Theorem 3.14 (OLS on a dummy)**
>
> (a) $\hat\beta = \bar Y_1 - \bar Y_0$ and $\hat\alpha = \bar Y_0$. (b) The fitted values are the group means and $\mathrm{SSR} = (n_1 - 1)s_1^2 + (n_0 - 1)s_0^2$. (c) The conventional standard error is $\mathrm{se}(\hat\beta) = s_p\sqrt{1/n_1 + 1/n_0}$, where $s_p^2 = \dfrac{(n_1 - 1)s_1^2 + (n_0 - 1)s_0^2}{n - 2}$ is the pooled variance. So the regression $t$ statistic is exactly the equal-variance two-sample $t$ statistic.

**Proof.** (a) Let $\hat p = \bar D = n_1/n$. Then $\mathrm{SST}_D = \sum_i (D_i - \hat p)^2 = n_1(1 - \hat p)^2 + n_0\hat p^2$. Since $1 - \hat p = n_0/n$, this is $n_1n_0^2/n^2 + n_0n_1^2/n^2 = n_1n_0(n_0 + n_1)/n^2 = n_1n_0/n$. For the numerator use the form $\sum_i (D_i - \bar D)Y_i$:

$$
\sum_i (D_i - \hat p)Y_i = \sum_{i:\,D_i = 1} Y_i - \hat p\sum_i Y_i = n_1\bar Y_1 - \frac{n_1}{n}(n_1\bar Y_1 + n_0\bar Y_0) = \frac{n_1n_0}{n}\bar Y_1 - \frac{n_1n_0}{n}\bar Y_0 .
$$

Dividing by $\mathrm{SST}_D = n_1n_0/n$ gives $\hat\beta = \bar Y_1 - \bar Y_0$. Then $\hat\alpha = \bar Y - \hat\beta\hat p = \hat p\bar Y_1 + (1 - \hat p)\bar Y_0 - \hat p(\bar Y_1 - \bar Y_0) = \bar Y_0$.

(b) The fitted value is $\hat\alpha = \bar Y_0$ when $D_i = 0$ and $\hat\alpha + \hat\beta = \bar Y_1$ when $D_i = 1$. Each residual is therefore a deviation from its own group's mean, and the sum of their squares is $\sum_{D_i = 1}(Y_i - \bar Y_1)^2 + \sum_{D_i = 0}(Y_i - \bar Y_0)^2 = (n_1 - 1)s_1^2 + (n_0 - 1)s_0^2$.

(c) By (b), $s^2 = \mathrm{SSR}/(n - 2) = s_p^2$. So $\mathrm{se}(\hat\beta) = s_p/\sqrt{\mathrm{SST}_D} = s_p\sqrt{n/(n_1n_0)} = s_p\sqrt{1/n_1 + 1/n_0}$, using $n/(n_1n_0) = (n_1 + n_0)/(n_1n_0) = 1/n_0 + 1/n_1$. ∎

Now the question in the problem set. A two-sample t-test program (SAS's PROC TTEST, for instance) reports the standard error of a difference in means in two ways:

- **Equal variances (pooled).** Assume the outcome has the same variance in both populations. Then one variance is estimated from both groups together, $s_p^2$, and $\mathrm{se} = s_p\sqrt{1/n_1 + 1/n_0}$, with $n - 2$ degrees of freedom.
- **Unequal variances.** Allow the two population variances to differ. Then $\mathrm{se} = \sqrt{s_1^2/n_1 + s_0^2/n_0}$, the formula of Chapter 2, with an approximate number of degrees of freedom (Satterthwaite's formula, $\nu = (a + b)^2/\big(a^2/(n_1 - 1) + b^2/(n_0 - 1)\big)$ with $a = s_1^2/n_1$ and $b = s_0^2/n_0$).

The regression reproduces the first, and the reason is A5. Homoskedasticity says $\operatorname{Var}(\varepsilon \mid D)$ is the same for $D = 0$ and $D = 1$, which, since $\varepsilon$ is the deviation from the group mean, is precisely the statement that the two groups have equal variances. The heteroskedasticity-robust standard error of Section 3.10 drops that assumption. For a dummy regressor it works out (Exercise 15 checks the algebra in an example) to $\sqrt{\hat\sigma_1^2/n_1 + \hat\sigma_0^2/n_0}$ where $\hat\sigma_j^2$ is the group variance with divisor $n_j$ rather than $n_j - 1$: the unequal-variance formula, up to that small-sample divisor.

Do not confuse this "pooled" with the pooled *proportion* of Chapter 2. There, the two groups' employment rates were pooled because under the null hypothesis of no effect they are equal; here, the two groups' variances are pooled because A5 says they are equal. For proportions the two ideas coincide under the null, because a proportion's variance is determined by its mean.

> **Worked example 3.9: the t-test as a regression**
>
> Invented data, in the spirit of Problem Set II's comparison of workers aged 40 to 49: log weekly wages of six men ($D = 0$): 6.2, 6.5, 6.0, 6.7, 6.4, 6.6; and five women ($D = 1$): 5.9, 6.1, 5.6, 6.3, 6.1.
>
> *Group statistics.* Men: sum 38.4, mean $\bar Y_0 = 6.4$; deviations $-0.2, 0.1, -0.4, 0.3, 0, 0.2$; sum of squares $0.04 + 0.01 + 0.16 + 0.09 + 0 + 0.04 = 0.34$, so $s_0^2 = 0.34/5 = 0.068$. Women: sum 30.0, mean $\bar Y_1 = 6.0$; deviations $-0.1, 0.1, -0.4, 0.3, 0.1$; sum of squares $0.01 + 0.01 + 0.16 + 0.09 + 0.01 = 0.28$, so $s_1^2 = 0.28/4 = 0.07$.
>
> *Regression.* $\hat p = 5/11$, $\mathrm{SST}_D = 5 \times 6/11 = 30/11 \approx 2.7273$, $\hat\beta = 6.0 - 6.4 = -0.4$, $\hat\alpha = 6.4$. $\mathrm{SSR} = 0.34 + 0.28 = 0.62$, $s^2 = 0.62/9 \approx 0.068889$, and $\mathrm{se}(\hat\beta) = \sqrt{0.068889/2.7273} = \sqrt{0.025259} \approx 0.1589$. The $t$ statistic is $-0.4/0.1589 \approx -2.517$ with 9 degrees of freedom; the 5 percent critical value is $t_{9,\,0.975} = 2.262$, so the difference is significant, with two-sided p-value about 0.033.
>
> *Pooled t-test.* $s_p\sqrt{1/5 + 1/6} = \sqrt{0.068889 \times 0.366667} = \sqrt{0.025259} \approx 0.1589$: identical, as Theorem 3.14 promises.
>
> *Unequal-variance t-test.* $\sqrt{0.07/5 + 0.068/6} = \sqrt{0.014 + 0.011333} = \sqrt{0.025333} \approx 0.1592$, $t \approx -2.513$, with Satterthwaite degrees of freedom about 8.6. Because the two sample variances are nearly equal, the two standard errors almost coincide.
>
> *Robust regression standard error.* $\hat\sigma_1^2 = 0.28/5 = 0.056$ and $\hat\sigma_0^2 = 0.34/6 \approx 0.056667$, so $\sqrt{0.056/5 + 0.056667/6} = \sqrt{0.020644} \approx 0.1437$. In samples this small the divisor $n_j$ makes the robust formula noticeably smaller; the gap disappears as the groups grow.

## 3.12 Application: what wine auctions reveal about the discount rate

### The question

Problem Set II closes with a regression application. The data are prices of Chateau Latour, a Bordeaux wine, sold at a London auction in 1986, for vintages (bottling years) from 1882 to 1983. Wine is an asset: it can be drunk now or held and sold later, usually for more. The question is what the relation between price and age reveals about the rate of return that wine investors demand.

Notation, following the problem set. A wine bottled in year $t$ and sold in year $T$ is $J = T - t$ years old. Its price at age $J$ is $f(J)$, so $f(0)$ is the price in the year of bottling. Investors discount future money at the interest rate $r$: a sum $f(J)$ received $J$ years after bottling is worth $f(J)/(1 + r)^J$ in bottling-year money. So the present value of the wine, if sold at age $J$, is

$$
v(J) = \frac{f(J)}{(1 + r)^J} .
$$

### The asset-pricing argument

A theory of asset pricing says that market forces will equalise the present value of an asset sold on different dates: $v(J)$ is the same for every $J$. Problem Set II asks why this is compelling. The argument is an **arbitrage** argument (arbitrage means profiting from a price difference without bearing extra cost). Suppose that holding a wine for one more year raised its price by more than the factor $1 + r$, so that $v(J + 1) > v(J)$. Then every owner would rather hold than sell at age $J$, and investors would buy young wine instead of bonds paying $r$. Fewer bottles offered at age $J$ and more demand for them raise $f(J)$; more bottles reaching the market at age $J + 1$ lower $f(J + 1)$. The gap closes. If instead $v(J + 1) < v(J)$, everyone sells earlier and the reverse happens. The only resting point is $v(J + 1) = v(J)$ for all $J$: a cellar of wine must earn the same return as a treasury bond, as the problem set's comparison suggests.

Where the argument is weaker (beyond the course, these are standard caveats): storage and insurance cost money, so wine may need to earn more than $r$; wine is risky, and risky assets usually command a premium; some buyers value drinking a wine, not reselling it; and old wine eventually deteriorates. Each of these breaks the exact equality, and the regression below is one way to check how far off it is.

### The regression equation

Equal present values mean $v(J) = v(0) = f(0)$, since $(1 + r)^0 = 1$. So

$$
f(J) = f(0)(1 + r)^J
\quad\Longrightarrow\quad
\ln f(J) = \ln f(0) + J\ln(1 + r) .
$$

For a small interest rate, $\ln(1 + r) \approx r$ (the error is about $r^2/2$; for $r = 0.03$, $\ln 1.03 = 0.02956$). This gives the problem set's equation

$$
\ln f(J) \approx rJ + \ln f(0) .
$$

The log price is a straight line in age with slope $r$. A regression of log price on age, $\ln P_i = \alpha + \beta J_i + \varepsilon_i$, therefore estimates the discount rate by $\hat\beta$ (more exactly, $\hat\beta$ estimates $\ln(1 + r)$, so $\hat r = e^{\hat\beta} - 1$). Taking logs is what turns exponential growth into a line; the slope of a log outcome is a proportional growth rate, and $100\hat\beta$ is approximately the percentage price increase per year of age.

Notice one subtlety. The problem set describes $f$ as increasing and concave in age. The equal-present-value condition instead implies exponential growth, which is convex (Exercise 16). The theory makes the log of price linear in age, and that is what the regression fits; concavity in the data would appear as a systematic pattern in the residuals.

### Estimating r and testing whether it equals 3 percent

The course's data set is not reproduced in the retained materials, so we illustrate with **invented** data shaped like it: one auction price per vintage for 14 vintages, ages 3 to 104 years.

| Vintage | Age $J$ | $\ln P$ |
|---|---|---|
| 1983 | 3 | 3.51 |
| 1980 | 6 | 3.11 |
| 1976 | 10 | 3.65 |
| 1972 | 14 | 4.09 |
| 1967 | 19 | 3.66 |
| 1962 | 24 | 4.04 |
| 1956 | 30 | 4.55 |
| 1949 | 37 | 4.10 |
| 1941 | 45 | 4.98 |
| 1932 | 54 | 4.99 |
| 1922 | 64 | 5.94 |
| 1910 | 76 | 5.56 |
| 1897 | 89 | 6.12 |
| 1882 | 104 | 6.34 |

> **Worked example 3.10: the discount rate of wine investors (illustrative data)**
>
> *Sums.* $\sum_i J_i = 575$, so $\bar J = 575/14 \approx 41.071$; the mean log price is $64.64/14 \approx 4.6171$. The software (or a careful afternoon) gives $\mathrm{SST}_J = \sum_i (J_i - \bar J)^2 \approx 13{,}480.93$ and $\sum_i (J_i - \bar J)(\ln P_i - \overline{\ln P}) \approx 423.113$.
>
> *Coefficients.* $\hat\beta = 423.113/13{,}480.93 \approx 0.03139$ and $\hat\alpha = 4.6171 - 0.03139 \times 41.071 \approx 3.328$. The implied discount rate is $\hat r = e^{0.03139} - 1 \approx 0.0319$, about 3.2 percent per year; $\hat\alpha$ estimates $\ln f(0)$.
>
> *Fit.* $\mathrm{SST} \approx 14.368$ and $\mathrm{SSR} \approx 1.088$, so $R^2 \approx 0.924$, $s^2 = 1.088/12 \approx 0.0907$ and $s \approx 0.301$.
>
> *Standard error.* $\mathrm{se}(\hat\beta) = 0.301/\sqrt{13{,}480.93} \approx 0.00259$.
>
> *Test of $r = 0.03$.* Using the problem set's approximation, the null hypothesis is $\beta = 0.03$ and $t = (0.03139 - 0.03)/0.00259 \approx 0.53$. With 12 degrees of freedom the 5 percent critical value is $t_{12,\,0.975} = 2.179$, so we do not reject. Testing the exact version, $\beta = \ln 1.03 = 0.02956$, gives $t \approx 0.70$: the same conclusion. The 95 percent confidence interval for $\beta$ is $0.03139 \pm 2.179 \times 0.00259$, about $(0.0257,\ 0.0370)$; every rate in it is a plausible long-run real interest rate.

The figure plots these data with the fitted line, as the problem set asks ("plot the data and fitted values"). Look first at the overall pattern: the points follow the line closely across a century of vintages, which is why $R^2$ is high. Then look at the residuals: some neighbouring vintages, only three to five years apart, differ by 0.4 to 0.5 in log price (about 50 to 70 percent in price; compare 1980 and 1976), far more than the 0.1 to 0.15 that the fitted slope gives for that many years of age. Those swings are vintage quality, and in real Bordeaux data they are driven largely by the weather in the growing season. Problem Set III returns to the wine data and adds rainfall and temperature as regressors; that is multiple regression, the subject of Chapter 4.

<!-- visual:f3-4 -->

Discussing the fit, then, has two parts. The line summarises the CEF of log price given age well, and its slope is consistent with an investor's discount rate around 3 percent. But a high $R^2$ in a regression with a strong time pattern is easy to achieve; it does not establish that the asset-pricing theory is right, and the residuals carry economically meaningful information that the bivariate regression ignores.

## 3.13 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) If the CEF of $Y$ given $X$ is not linear, the population regression slope is not defined. (b) In OLS with an intercept, the residuals always sum to zero. (c) A regression with $R^2 = 0.05$ cannot have a statistically significant slope. (d) Under heteroskedasticity, OLS estimates are biased. (e) If the population regression residual is uncorrelated with $X$, then $E[\varepsilon \mid X] = 0$. (f) The Gauss–Markov theorem requires normally distributed errors.
2. **(Computation)** $X$ takes the values 0, 1, 2 with probability $1/3$ each, and $E[Y \mid X = x]$ equals 1, 2, 5 respectively. Find the population regression coefficients, the gap between the CEF and the line at each $x$, and the mean squared approximation error $E[(m(X) - \alpha - \beta X)^2]$. Verify that it equals $\operatorname{Var}(m(X)) - \beta^2\operatorname{Var}(X)$.
3. **(Proof)** (Adapted from Problem Set II.) Let $X$ take only two values, $a$ with probability $1 - p$ and $b$ with probability $p$, where $a < b$ and $0 < p < 1$. Write $\mu_a = E[Y \mid X = a]$, $\mu_b = E[Y \mid X = b]$. Prove that the population regression slope is $(\mu_b - \mu_a)/(b - a)$ and the intercept is $\mu_a - a\beta$, so the regression again equals the CEF. Evaluate them for $a = 12$, $b = 16$, $p = 0.25$, $\mu_a = 2.5$, $\mu_b = 3.0$.
4. **(Computation)** For the data $(1, 2)$, $(2, 4)$, $(3, 5)$, $(4, 4)$, $(5, 5)$, compute $\hat\alpha$, $\hat\beta$, the fitted values, the residuals, $\mathrm{SST}$, $\mathrm{SSE}$, $\mathrm{SSR}$, $R^2$, $s^2$, $\mathrm{se}(\hat\beta)$ and the $t$ statistic for $\beta = 0$.
5. **(Proof)** Show that if the OLS residuals $\hat\varepsilon_i$ are themselves regressed on $X_i$ (with an intercept), both estimated coefficients are zero, and that regressing the fitted values $\hat Y_i$ on $X_i$ returns exactly $\hat\alpha$ and $\hat\beta$. Check both claims on the data of Exercise 4.
6. **(Proof)** Prove that in OLS with an intercept, $R^2$ equals the squared sample correlation between $Y_i$ and $\hat Y_i$ (assume $\hat\beta \ne 0$, so that the fitted values are not all equal). Check it on the six workers of Worked example 3.3.
7. **(Computation)** In Worked example 3.3, re-express (a) wages in cents instead of dollars, and separately (b) schooling in months instead of years. For each change give the new $\hat\alpha$, $\hat\beta$, $\mathrm{se}(\hat\beta)$, $t$ statistic and $R^2$, and explain which numbers change and why.
8. **(Computation and concept)** For the six workers, regress $X$ on $Y$ (schooling on wages). Find the slope $\hat\gamma$ and intercept, and show that $\hat\beta\hat\gamma = R^2$. Why is $\hat\gamma$ not equal to $1/\hat\beta$?
9. **(Application)** The 14.32 recitation notes on instrumental variables also print a regression of years of education (educ) on nearc4, a dummy for living near a four-year college, for the same 3010 individuals: Model sum of squares 448.60420, Error sum of squares 21113 (3008 degrees of freedom), Corrected Total 21562, Root MSE 2.64936, Dependent Mean 13.26346, intercept 12.69801, nearc4 coefficient 0.82902 (standard error 0.10370), R-Square 0.0208, F value 63.91. (a) Interpret the intercept and slope using Theorem 3.6. (b) Recover the share $\hat p$ of the sample living near a college. (c) Check $R^2$, the Root MSE, the $t$ statistic and $F = t^2$. (d) Using $\hat p$, reproduce the Model sum of squares and the standard error from the formulas of this chapter.
10. **(Proof)** Under A1 to A5, show that $\operatorname{Cov}(\bar\varepsilon, \hat\beta \mid \mathbf{X}) = 0$. Use it to derive $\operatorname{Var}(\hat\alpha \mid \mathbf{X}) = \sigma^2\sum_i X_i^2/(n\,\mathrm{SST}_X)$ and $\operatorname{Cov}(\hat\alpha, \hat\beta \mid \mathbf{X}) = -\bar X\sigma^2/\mathrm{SST}_X$. Estimate both for the six workers.
11. **(Proof and computation)** The grouping estimator for the six workers joins the mean point of the three workers with the lowest schooling to the mean point of the three with the highest. Compute it, write it as $\sum_i c_iY_i$, show it is unbiased under A1 to A4, compute its variance under A5, and find its efficiency relative to OLS.
12. **(Proof)** Regression through the origin uses $\tilde\beta = \sum_i X_iY_i/\sum_i X_i^2$. (a) Under A1 to A4, find $E[\tilde\beta \mid \mathbf{X}]$ and say when it is unbiased. (b) Under A5, show that $\operatorname{Var}(\tilde\beta \mid \mathbf{X}) \le \operatorname{Var}(\hat\beta \mid \mathbf{X})$. (c) Explain why (b) does not contradict the Gauss–Markov theorem. (d) Compute $\tilde\beta$ for the six workers and the two variances in units of $\sigma^2$.
13. **(Application)** An experimenter will collect $n = 20$ observations from $Y = \alpha + \beta X + \varepsilon$ with $\sigma = 2$ and may choose any values of $X$ in $[0, 10]$. Compare the standard deviation of $\hat\beta$ for design A ($X = 1, 2, \ldots, 10$, each twice) and design B (ten observations at $X = 0$ and ten at $X = 10$). How many observations would design A need to match design B's precision? What is the scientific risk of design B?
14. **(Computation)** $X$ takes the values 1, 2, 3 with probabilities 0.25, 0.5, 0.25, the CEF is linear, and $\operatorname{Var}(\varepsilon \mid X)$ equals 1, 2 and 9 at those values. Find the asymptotic variance of $\sqrt{n}(\hat\beta - \beta)$, the value targeted by the conventional formula, and the two standard errors for $n = 250$.
15. **(Application)** (Adapted from Problem Set II.) In a sample of workers aged 40 to 49, 40 women have mean log wage 6.10 with standard deviation 0.50, and 60 men have mean 6.35 with standard deviation 0.60. A regression of log wage on a female dummy is run. (a) Give $\hat\alpha$ and $\hat\beta$. (b) Compute the conventional regression standard error and $t$ statistic, and show they equal the equal-variance two-sample results. (c) Compute the unequal-variance standard error and the robust regression standard error $\sqrt{\hat\sigma_1^2/n_1 + \hat\sigma_0^2/n_0}$, and verify the robust formula directly from $\sum_i (D_i - \bar D)^2\hat\varepsilon_i^{\,2}/\mathrm{SST}_D^{\,2}$. (d) Compute $R^2$.
16. **(Application)** (Adapted from Problem Set II.) (a) Show that $f(J) = f(0)(1 + r)^J$ is convex in $J$ for $r > 0$. (b) Using the estimates of Worked example 3.10, test whether $r = 0.05$, both with the approximation $\beta = r$ and with the exact $\beta = \ln(1 + r)$. (c) How many years does it take the price of a wine to double at the estimated rate? (d) If the true log-price path were concave in age, what pattern would you expect in the residuals of the linear fit?
17. **(Proof)** (a) Prove that $\operatorname{Cov}(X, Y) = \operatorname{Cov}(X, E[Y \mid X])$. (b) Conclude that the population regression of $E[Y \mid X]$ on $X$ has the same coefficients as the regression of $Y$ on $X$. (c) Show that the approximation error $m(X) - \alpha - \beta X$ has mean zero and is uncorrelated with $X$, and check both facts in Worked example 3.1.

### Solutions

> **Solution 3.1**
>
> (a) False. The slope $\operatorname{Cov}(X, Y)/\operatorname{Var}(X)$ exists whenever the variances are finite and $\operatorname{Var}(X) > 0$; when the CEF is curved, the line is its best linear approximation (Theorem 3.5), as in Worked example 3.1.
>
> (b) True. It is the first normal equation (Theorem 3.7(a)).
>
> (c) False. Significance depends on $\hat\beta/\mathrm{se}(\hat\beta)$, and the standard error shrinks with $n$. In Worked example 3.5, $R^2 = 0.0987$ but $t = 18.15$. In a bivariate regression $t^2 = (n - 2)R^2/(1 - R^2)$, so with $n = 3010$ even $R^2 = 0.05$ gives $t^2 = 3008 \times 0.05/0.95 \approx 158$, $t \approx 12.6$.
>
> (d) False. Unbiasedness (Theorem 3.9) uses A1 to A4, not A5. Heteroskedasticity affects the variance, the standard error and efficiency.
>
> (e) False. Zero correlation with $X$ holds for the regression residual by construction; $E[\varepsilon \mid X] = 0$ holds only if the CEF is linear. In Worked example 3.1, $E[\varepsilon \mid X = 14] = -0.118 \ne 0$ although $\operatorname{Cov}(X, \varepsilon) = 0$.
>
> (f) False. The proof of Theorem 3.12 uses only means, variances and independence.

> **Solution 3.2**
>
> $E[X] = 1$, $E[X^2] = (0 + 1 + 4)/3 = 5/3$, $\operatorname{Var}(X) = 5/3 - 1 = 2/3$. $E[Y] = (1 + 2 + 5)/3 = 8/3$. $E[X\,m(X)] = (0 + 2 + 10)/3 = 4$, so $\operatorname{Cov}(X, Y) = 4 - 8/3 = 4/3$.
>
> $\beta = (4/3)/(2/3) = 2$, $\alpha = 8/3 - 2 = 2/3$. The line takes the values $2/3$, $8/3$, $14/3$; the gaps $m(x) - (\alpha + \beta x)$ are $1/3$, $-2/3$, $1/3$, which average to zero.
>
> Mean squared approximation error: $\frac13\big(\frac19 + \frac49 + \frac19\big) = \frac{2}{9} \approx 0.222$.
>
> Check: $E[m^2] = (1 + 4 + 25)/3 = 10$, so $\operatorname{Var}(m(X)) = 10 - 64/9 = 26/9$; $\beta^2\operatorname{Var}(X) = 4 \times 2/3 = 24/9$; the difference is $2/9$. (It works because the line's values and the approximation error are uncorrelated, by Exercise 17(c), so their variances add.)

> **Solution 3.3**
>
> Write $X = a + (b - a)D$ where $D = 1$ if $X = b$ and $D = 0$ if $X = a$; $D$ is Bernoulli with $P(D = 1) = p$. Then $\operatorname{Cov}(X, Y) = (b - a)\operatorname{Cov}(D, Y) = (b - a)p(1 - p)(\mu_b - \mu_a)$ by the covariance formula of Section 3.4, and $\operatorname{Var}(X) = (b - a)^2p(1 - p)$. So $\beta = (\mu_b - \mu_a)/(b - a)$.
>
> $E[X] = a + (b - a)p$ and $E[Y] = \mu_a + p(\mu_b - \mu_a)$, so $\alpha = E[Y] - \beta E[X] = \mu_a + p(\mu_b - \mu_a) - \beta a - p(\mu_b - \mu_a) = \mu_a - a\beta$. The line equals $\mu_a$ at $X = a$ and $\mu_a + (b - a)\beta = \mu_b$ at $X = b$: it is the CEF.
>
> Numbers: $\beta = (3.0 - 2.5)/4 = 0.125$ and $\alpha = 2.5 - 12 \times 0.125 = 1.0$; $p$ does not matter.

> **Solution 3.4**
>
> $\bar X = 3$, $\bar Y = 20/5 = 4$. Deviations $x = -2, -1, 0, 1, 2$; $y = -2, 0, 1, 0, 1$. $\sum xy = 4 + 0 + 0 + 0 + 2 = 6$; $\mathrm{SST}_X = 10$. So $\hat\beta = 0.6$ and $\hat\alpha = 4 - 1.8 = 2.2$.
>
> Fitted values: 2.8, 3.4, 4.0, 4.6, 5.2. Residuals: $-0.8$, 0.6, 1.0, $-0.6$, $-0.2$ (sum zero).
>
> $\mathrm{SST} = 4 + 0 + 1 + 0 + 1 = 6$; $\mathrm{SSE} = 0.36 \times 10 = 3.6$; $\mathrm{SSR} = 0.64 + 0.36 + 1 + 0.36 + 0.04 = 2.4$; $3.6 + 2.4 = 6$. $R^2 = 0.6$.
>
> $s^2 = 2.4/3 = 0.8$; $\mathrm{se}(\hat\beta) = \sqrt{0.8/10} = \sqrt{0.08} \approx 0.2828$; $t = 0.6/0.2828 \approx 2.121$, below $t_{3,\,0.975} = 3.182$, so not significant at 5 percent.

> **Solution 3.5**
>
> Regressing $\hat\varepsilon_i$ on $X_i$: the slope's numerator is $\sum_i (X_i - \bar X)(\hat\varepsilon_i - \bar{\hat\varepsilon}) = \sum_i (X_i - \bar X)\hat\varepsilon_i = \sum_i X_i\hat\varepsilon_i - \bar X\sum_i\hat\varepsilon_i = 0$ by Theorem 3.7(a), (b), using $\bar{\hat\varepsilon} = 0$. So the slope is 0 and the intercept is $\bar{\hat\varepsilon} - 0 = 0$.
>
> Regressing $\hat Y_i$ on $X_i$: since $\hat Y_i - \bar Y = \hat\beta(X_i - \bar X)$ and the mean of the $\hat Y_i$ is $\bar Y$, the slope is $\sum_i (X_i - \bar X)\hat\beta(X_i - \bar X)/\mathrm{SST}_X = \hat\beta$ and the intercept is $\bar Y - \hat\beta\bar X = \hat\alpha$.
>
> Check with Exercise 4: $\sum_i x_i\hat\varepsilon_i = (-2)(-0.8) + (-1)(0.6) + 0 + 1(-0.6) + 2(-0.2) = 1.6 - 0.6 - 0.6 - 0.4 = 0$. And the fitted values 2.8, ..., 5.2 lie exactly on $2.2 + 0.6X$.

> **Solution 3.6**
>
> The mean of $\hat Y_i$ is $\bar Y$. The sample covariance numerator is $\sum_i (Y_i - \bar Y)(\hat Y_i - \bar Y) = \sum_i (\hat Y_i - \bar Y + \hat\varepsilon_i)(\hat Y_i - \bar Y) = \mathrm{SSE} + \sum_i\hat\varepsilon_i(\hat Y_i - \bar Y) = \mathrm{SSE}$, the last sum being zero by Theorem 3.7(a), (c). So
>
> $r_{Y\hat Y}^2 = \dfrac{\mathrm{SSE}^2}{\mathrm{SST}\cdot\mathrm{SSE}} = \dfrac{\mathrm{SSE}}{\mathrm{SST}} = R^2$.
>
> Six workers: $\sum_i (Y_i - \bar Y)(\hat Y_i - \bar Y) = \hat\beta\sum_i (Y_i - \bar Y)(X_i - \bar X) = 1.15 \times 46 = 52.9 = \mathrm{SSE}$, and $52.9^2/(56 \times 52.9) = 52.9/56 \approx 0.9446$.

> **Solution 3.7**
>
> (a) Multiplying every $Y_i$ by 100 multiplies $\bar Y$, all deviations, $\hat\beta$ and $\hat\alpha$ by 100: $\hat\beta = 115$ cents per year, $\hat\alpha = 20$ cents. Residuals scale by 100, so $s$ and $\mathrm{se}(\hat\beta)$ scale by 100: $\mathrm{se} \approx 13.92$. The $t$ statistic, $115/13.92 \approx 8.26$, and $R^2 = 0.9446$ are unchanged; both are ratios in which the factor cancels.
>
> (b) Multiplying every $X_i$ by 12 multiplies the cross-product sum by 12 and $\mathrm{SST}_X$ by 144, so $\hat\beta = 1.15/12 \approx 0.09583$ dollars per month. $\hat\alpha = \bar Y - \hat\beta\bar X = 14 - (1.15/12)(144) = 0.2$, unchanged: zero years and zero months are the same point. Fitted values and residuals are unchanged, so $s$ is unchanged and $\mathrm{se}(\hat\beta) = s/\sqrt{144 \times 40} = 0.1392/12 \approx 0.0116$. Again $t \approx 8.26$ and $R^2 = 0.9446$.
>
> Lesson: units change the size of coefficients, never their statistical significance or the fit.

> **Solution 3.8**
>
> With roles reversed, the slope is $\hat\gamma = \sum_i (X_i - \bar X)(Y_i - \bar Y)/\sum_i (Y_i - \bar Y)^2 = 46/56 \approx 0.8214$ years per dollar, and the intercept is $\bar X - \hat\gamma\bar Y = 12 - 0.8214 \times 14 = 0.5$.
>
> $\hat\beta\hat\gamma = \dfrac{46}{40}\cdot\dfrac{46}{56} = \dfrac{46^2}{40 \times 56} = r_{XY}^2 = R^2 \approx 0.9446$.
>
> $1/\hat\beta \approx 0.8696 \ne 0.8214$. The two regressions answer different questions: one minimises vertical squared distances (predicting $Y$ from $X$), the other horizontal squared distances (predicting $X$ from $Y$). In terms of the sample standard deviations, $\hat\beta = r\,s_Y/s_X$ and $\hat\gamma = r\,s_X/s_Y$, so $\hat\gamma = r^2/\hat\beta$, which equals $1/\hat\beta$ only when $r^2 = 1$, that is, when all points lie exactly on a line.

> **Solution 3.9**
>
> (a) By Theorem 3.6 (in its sample form, Theorem 3.14), the intercept 12.698 is the mean years of education of those not living near a four-year college, and the slope 0.829 is the difference in means: those living near one have on average $12.698 + 0.829 = 13.527$ years.
>
> (b) The overall mean is $\bar Y = \hat\alpha + \hat\beta\hat p$, so $\hat p = (13.26346 - 12.69801)/0.82902 = 0.56545/0.82902 \approx 0.682$.
>
> (c) $R^2 = 448.6042/21562 \approx 0.0208$. Root MSE $= \sqrt{21113/3008} = \sqrt{7.019} \approx 2.649$. $t = 0.82902/0.10370 \approx 7.99$, and $t^2 \approx 63.9$, matching $F = 448.6042/7.01911 \approx 63.91$.
>
> (d) $\mathrm{SST}_D = n\hat p(1 - \hat p) = 3010 \times 0.68207 \times 0.31793 \approx 652.7$. Then $\hat\beta^2\,\mathrm{SST}_D = 0.82902^2 \times 652.7 \approx 448.6$, the Model sum of squares, and $\mathrm{se}(\hat\beta) = 2.64936/\sqrt{652.7} \approx 2.64936/25.548 \approx 0.1037$, the printed standard error.

> **Solution 3.10**
>
> Given $\mathbf{X}$, $\bar\varepsilon = \sum_i \varepsilon_i/n$ and $\hat\beta - \beta = \sum_j w_j\varepsilon_j$. Errors of different people are uncorrelated (A2), so only the terms with $i = j$ survive: $\operatorname{Cov}(\bar\varepsilon, \hat\beta \mid \mathbf{X}) = \sum_i \frac1n w_i\sigma^2 = \frac{\sigma^2}{n}\sum_i w_i = 0$.
>
> From $\hat\alpha = \alpha - (\hat\beta - \beta)\bar X + \bar\varepsilon$: $\operatorname{Var}(\hat\alpha \mid \mathbf{X}) = \bar X^2\frac{\sigma^2}{\mathrm{SST}_X} + \frac{\sigma^2}{n} - 0 = \sigma^2\frac{n\bar X^2 + \mathrm{SST}_X}{n\,\mathrm{SST}_X}$. Since $\mathrm{SST}_X = \sum_i X_i^2 - n\bar X^2$, the numerator is $\sum_i X_i^2$. Also $\operatorname{Cov}(\hat\alpha, \hat\beta \mid \mathbf{X}) = -\bar X\operatorname{Var}(\hat\beta \mid \mathbf{X}) + \operatorname{Cov}(\bar\varepsilon, \hat\beta \mid \mathbf{X}) = -\bar X\sigma^2/\mathrm{SST}_X$.
>
> Six workers, with $s^2 = 0.775$: estimated $\operatorname{Var}(\hat\alpha) = 0.775 \times 904/240 \approx 2.919$ (standard error 1.709, as in Worked example 3.6); estimated covariance $-12 \times 0.775/40 = -0.2325$. The negative sign makes sense: with all $X$ positive, a line that is too steep must have too low an intercept to pass through the point of means.

> **Solution 3.11**
>
> Lowest three: $X = 8, 10, 12$, $Y = 9, 12, 13$, mean point $(10, 34/3)$. Highest three: $X = 12, 14, 16$, $Y = 15, 17, 18$, mean point $(14, 50/3)$. Slope: $(50/3 - 34/3)/(14 - 10) = (16/3)/4 = 4/3 \approx 1.333$.
>
> As a linear estimator: $\tilde\beta = \frac14\big(\frac13(Y_4 + Y_5 + Y_6) - \frac13(Y_1 + Y_2 + Y_3)\big)$, so $c_i = -1/12$ for the bottom three and $+1/12$ for the top three. Unbiasedness conditions: $\sum_i c_i = 0$ and $\sum_i c_iX_i = (12 + 14 + 16 - 8 - 10 - 12)/12 = 12/12 = 1$, so $E[\tilde\beta \mid \mathbf{X}] = \beta$ by Step 1 of Theorem 3.12.
>
> Variance: $\sigma^2\sum_i c_i^2 = 6\sigma^2/144 = \sigma^2/24 \approx 0.0417\sigma^2$. OLS: $\sigma^2/40$. Relative efficiency $24/40 = 0.6$; worse than the endpoints estimator here, partly because one of the two workers with average schooling (and zero information about the slope) is put in each group and given full weight.

> **Solution 3.12**
>
> (a) Substitute $Y_i = \alpha + \beta X_i + \varepsilon_i$: $\tilde\beta = \alpha\frac{\sum_i X_i}{\sum_i X_i^2} + \beta + \frac{\sum_i X_i\varepsilon_i}{\sum_i X_i^2}$, so $E[\tilde\beta \mid \mathbf{X}] = \beta + \alpha\,n\bar X/\sum_i X_i^2$. It is unbiased only if $\alpha = 0$ (or $\bar X = 0$).
>
> (b) $\operatorname{Var}(\tilde\beta \mid \mathbf{X}) = \sigma^2\sum_i X_i^2/(\sum_i X_i^2)^2 = \sigma^2/\sum_i X_i^2$. Since $\sum_i X_i^2 = \mathrm{SST}_X + n\bar X^2 \ge \mathrm{SST}_X$, this is at most $\sigma^2/\mathrm{SST}_X$.
>
> (c) Gauss–Markov compares estimators that are unbiased for *every* $\alpha$ and $\beta$. $\tilde\beta$ is unbiased only when $\alpha = 0$, so it is not in the competing class. Its low variance is bought with bias.
>
> (d) $\sum_i X_iY_i = 72 + 120 + 156 + 180 + 238 + 288 = 1054$, so $\tilde\beta = 1054/904 \approx 1.1659$. Variances: $\sigma^2/904 \approx 0.0011\sigma^2$ against $\sigma^2/40 = 0.025\sigma^2$. If the true intercept were 0.2, the bias would be $0.2 \times 72/904 \approx 0.0159$.

> **Solution 3.13**
>
> Design A: $\mathrm{SST}_X = 165$ (computed in Section 3.8), so the standard deviation is $2/\sqrt{165} \approx 0.1557$. Design B: $\bar X = 5$ and every deviation is $\pm 5$, so $\mathrm{SST}_X = 20 \times 25 = 500$ and the standard deviation is $2/\sqrt{500} \approx 0.0894$, smaller by the factor $\sqrt{165/500} \approx 0.574$.
>
> Design A's $\mathrm{SST}_X$ grows in proportion to $n$ ($82.5$ per ten observations), so matching 500 requires $n = 20 \times 500/165 \approx 60.6$: about three times as many observations.
>
> Risk: with only two distinct values of $X$, any CEF fits a line exactly through two points (Section 3.4), so design B cannot reveal curvature. If the true CEF bends, the line between the endpoints may describe the middle of the range badly, and the data contain no warning.

> **Solution 3.14**
>
> $\mu_X = 0.25 + 1 + 0.75 = 2$; $\operatorname{Var}(X) = 0.25(1) + 0.5(0) + 0.25(1) = 0.5$.
>
> $E[(X - 2)^2\varepsilon^2] = 0.25 \times 1 \times 1 + 0.5 \times 0 \times 2 + 0.25 \times 1 \times 9 = 2.5$, so the asymptotic variance is $2.5/0.5^2 = 10$.
>
> Conventional target: $\sigma^2 = E[\varepsilon^2] = 0.25 + 1 + 2.25 = 3.5$, and $3.5/0.5 = 7$.
>
> For $n = 250$: correct standard error $\sqrt{10/250} = 0.2$; conventional $\sqrt{7/250} \approx 0.1673$, about 16 percent too small.

> **Solution 3.15**
>
> (a) $\hat\alpha = \bar Y_0 = 6.35$ (men) and $\hat\beta = 6.10 - 6.35 = -0.25$.
>
> (b) $s_p^2 = (39 \times 0.25 + 59 \times 0.36)/98 = (9.75 + 21.24)/98 = 30.99/98 \approx 0.31622$. $\mathrm{SST}_D = 40 \times 60/100 = 24$. Regression: $\mathrm{se} = \sqrt{0.31622/24} = \sqrt{0.013176} \approx 0.1148$. Pooled two-sample: $\sqrt{0.31622(1/40 + 1/60)} = \sqrt{0.31622 \times 0.041667}$, the same number, since $1/40 + 1/60 = 1/24$. $t = -0.25/0.1148 \approx -2.178$, just beyond $-1.98$ (98 degrees of freedom): significant at 5 percent.
>
> (c) Unequal variances: $\sqrt{0.25/40 + 0.36/60} = \sqrt{0.00625 + 0.006} = \sqrt{0.01225} \approx 0.1107$. Robust: $\hat\sigma_1^2 = 39 \times 0.25/40 = 0.24375$ and $\hat\sigma_0^2 = 59 \times 0.36/60 = 0.354$, so $\sqrt{0.24375/40 + 0.354/60} = \sqrt{0.0060938 + 0.0059} = \sqrt{0.0119938} \approx 0.1095$.
>
> Direct check: $D_i - \bar D = 0.6$ for women and $-0.4$ for men. $\sum_i (D_i - \bar D)^2\hat\varepsilon_i^{\,2} = 0.36 \times 9.75 + 0.16 \times 21.24 = 3.51 + 3.3984 = 6.9084$ (the residual sums of squares within each group are $39 \times 0.25$ and $59 \times 0.36$). Dividing by $\mathrm{SST}_D^2 = 576$ gives $0.0119938$, the same.
>
> (d) $\mathrm{SSE} = \hat\beta^2\,\mathrm{SST}_D = 0.0625 \times 24 = 1.5$ and $\mathrm{SSR} = 30.99$, so $R^2 = 1.5/32.49 \approx 0.0462$.

> **Solution 3.16**
>
> (a) $f(J) = f(0)e^{J\ln(1 + r)}$, so $f''(J) = f(0)\big(\ln(1 + r)\big)^2(1 + r)^J > 0$ when $f(0) > 0$ and $r > 0$: the function is convex.
>
> (b) Approximate null $\beta = 0.05$: $t = (0.03139 - 0.05)/0.00259 \approx -7.18$. Exact null $\beta = \ln 1.05 \approx 0.04879$: $t \approx -6.71$. Both far exceed 2.179 in absolute value, so $r = 0.05$ is rejected.
>
> (c) Price doubles when $\hat\beta J = \ln 2$, so $J = 0.6931/0.03139 \approx 22.1$ years.
>
> (d) A concave log-price path lies above its best-fitting line in the middle of the age range and below it at both ends, so the residuals would be negative for the youngest and oldest vintages and positive in between, an inverted-U pattern against age.

> **Solution 3.17**
>
> (a) $E[XY] = E\big[E[XY \mid X]\big] = E\big[X\,E[Y \mid X]\big]$, because $X$ is a constant given $X$. Also $E[Y] = E\big[E[Y \mid X]\big]$. So $\operatorname{Cov}(X, Y) = E[X\,m(X)] - E[X]\,E[m(X)] = \operatorname{Cov}(X, m(X))$.
>
> (b) Regressing $m(X)$ on $X$ gives slope $\operatorname{Cov}(X, m(X))/\operatorname{Var}(X) = \beta$ by (a), and intercept $E[m(X)] - \beta E[X] = E[Y] - \beta E[X] = \alpha$.
>
> (c) $E[m(X) - \alpha - \beta X] = E[Y] - \alpha - \beta E[X] = 0$, and $\operatorname{Cov}(X, m(X) - \alpha - \beta X) = \operatorname{Cov}(X, m(X)) - \beta\operatorname{Var}(X) = 0$ by (a) and the definition of $\beta$.
>
> In Worked example 3.1 the gaps are $0.02368, -0.11842, 0.03947$ with probabilities $0.5, 0.2, 0.3$: their mean is 0 (shown there) and $E[X \times \text{gap}] = 0.5(12)(0.02368) + 0.2(14)(-0.11842) + 0.3(16)(0.03947) \approx 0.1421 - 0.3316 + 0.1895 = 0$ (exactly zero before rounding), so the covariance is zero too.

## 3.14 Summary

Regression begins with the conditional expectation function. Any outcome splits into its CEF and a residual whose mean is zero at every value of $X$, and the CEF is the best predictor of $Y$ in mean squared error. The population regression line is the best *linear* predictor; equivalently, it is the line closest to the CEF, weighting each value of $X$ by how common it is. Its slope is $\operatorname{Cov}(X, Y)/\operatorname{Var}(X)$. When the CEF is linear, and always when the regressor is a dummy, the regression *is* the CEF.

OLS estimates the population regression by its sample analogue, which is also the line with the smallest sum of squared residuals. Its residuals sum to zero and are uncorrelated with the regressor and the fitted values; total variation splits into explained and residual parts, and $R^2$ is the explained share, the squared correlation in a bivariate regression.

Under the classical assumptions the slope is unbiased with variance $\sigma^2/\mathrm{SST}_X$, the error variance is estimated without bias by $\mathrm{SSR}/(n - 2)$, and the Gauss–Markov theorem makes OLS the best linear unbiased estimator. In large samples, much less is needed: OLS is consistent for the population regression slope and approximately normal, with a variance that reduces to the classical formula only under homoskedasticity. Regression on a dummy reproduces the difference in means and, with the conventional standard error, the equal-variance two-sample t-test.

- CEF decomposition: $Y = E[Y \mid X] + \varepsilon$ with $E[\varepsilon \mid X] = 0$; the CEF minimises $E[(Y - h(X))^2]$.
- Population regression: $\beta = \operatorname{Cov}(X, Y)/\operatorname{Var}(X)$, $\alpha = E[Y] - \beta E[X]$; best linear approximation to the CEF.
- Dummy regressor: $\alpha = E[Y \mid D = 0]$, $\beta = E[Y \mid D = 1] - E[Y \mid D = 0]$.
- OLS: $\hat\beta = \sum_i (X_i - \bar X)(Y_i - \bar Y)/\mathrm{SST}_X$, $\hat\alpha = \bar Y - \hat\beta\bar X$.
- Fit: $\mathrm{SST} = \mathrm{SSE} + \mathrm{SSR}$, $R^2 = \mathrm{SSE}/\mathrm{SST} = r_{XY}^2$; $R^2$ is not a measure of causality or of precision.
- Sampling: $\hat\beta = \beta + \sum_i w_i\varepsilon_i$; unbiased under A1 to A4; $\operatorname{Var}(\hat\beta \mid \mathbf{X}) = \sigma^2/\mathrm{SST}_X$ and $s^2 = \mathrm{SSR}/(n - 2)$ under A5.
- Gauss–Markov: OLS is BLUE under A1 to A5; not necessarily best under heteroskedasticity, and biased estimators can have smaller variance.
- Asymptotics: $\sqrt{n}(\hat\beta - \beta) \to N\big(0, E[(X - \mu_X)^2\varepsilon^2]/\operatorname{Var}(X)^2\big)$ without normality or linearity; robust standard errors estimate this.
- Log-linear models: in $\ln Y = \alpha + \beta X$, $100\beta$ is approximately the percentage change in $Y$ per unit of $X$; the wine-price slope estimates the discount rate.

## Sources

Course: MIT OpenCourseWare 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum, [course home page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/).

- Syllabus and Readings pages: the unit "Regression basics", with topics 6 to 9 (conditional expectation functions and bivariate regression; sampling distribution of regression estimates and the Gauss–Markov theorem; how the classical assumptions are used and the asymptotic distribution of the sample slope; residuals, fitted values and goodness of fit), lecture notes 6 to 9, and the readings Wooldridge Chapters 1 to 5 and Goldberger Chapters 13 to 16. The lecture note text itself was not available in the retained materials; the sequence of this chapter follows the topic list, and the exposition and proofs are the author's.
- Problem Set II: question B.1 (CEF and regression coincide for a Bernoulli regressor; Section 3.4 and Exercise 3), question B.2 (two-sample t-test versus regression on a sex dummy, and the two variance assumptions; Section 3.11 and Exercise 15, with invented numbers), and part C (the wine-price application: present value, the equal-present-value argument, the log-linear equation, estimating the discount rate and testing whether it equals 3 percent, plotting fitted values; Section 3.12 and Exercise 16). The Chateau Latour data were not available; the data in Section 3.12 are invented for illustration. The Wooldridge problems listed in part A were not available in the retained materials and are not reproduced.
- Problem Set III: question B.1, which re-estimates the wine equation and adds weather variables; mentioned in Section 3.12 as a preview of Chapter 4.
- Recitation notes "Implementation of IV and Two-Stage Least Squares" (James Berry): the SAS printouts of the simple OLS regression of log wages on education and of education on the near-college dummy, used in Worked example 3.5 and Exercise 9. The underlying study, David Card (1995), on proximity to college as an instrument for schooling, was not read for this chapter.
- Recitation notes "Serial Correlation" (James Berry): the remark that OLS is no longer BLUE, but remains unbiased, when the Gauss–Markov assumptions fail; Section 3.9.

Supplementary, outside the course: the proofs of the CEF decomposition and prediction properties, of the best-linear-approximation property, of the Gauss–Markov theorem and of the asymptotic distribution of the slope are standard results written out by the author; the exact $t_{n-2}$ distribution under normal errors is stated without proof; the heteroskedasticity-robust standard error and the Satterthwaite degrees of freedom are previews of Chapter 7 material; the caveats to the asset-pricing argument are the author's. All worked-example data other than the course printouts are invented.
