## 7.1 When the scatter fans out

Every standard error you have computed so far rests on one quiet assumption: the unexplained part of the outcome is equally noisy for everyone. Assumption A5 of Chapters 3 and 4 says $\operatorname{Var}(\varepsilon \mid X) = \sigma^2$, the same number for every value of the regressors. Look at real data and this is often false. Households with low income spend almost the same share on food, so their food spending sits close to a line. Households with high income can spend a little or a lot, and the points scatter widely around the line. A plot of such data is shaped like a fan or a trumpet.

The word for unequal variances is **heteroskedasticity** (the course also spells it *heteroscedasticity*; both are standard). Equal variances are **homoskedasticity**. This chapter answers four practical questions:

- If the variance is not constant, which of our results survive and which break?
- How can we *detect* heteroskedasticity from the residuals?
- If we know, or are willing to model, how the variance depends on $X$, how do we use it to get a better estimator? (Weighted and feasible generalized least squares.)
- If we do not trust any such model, how do we get honest standard errors anyway? (Robust standard errors, which the 14.32 recitation calls "punting".)

We follow Recitation 4/20/07 of 14.32 ("More on FGLS and How to Test for Heteroskedasticity", James Berry) and the questions of Problem Set V. Lecture note 13a, "Heteroscedasticity, linear probability models", is on the course reading list but its text is not among the retained materials, so the linear probability model in Section 7.9 is developed here from first principles and is marked as such.

### One running example

All numerical work in Sections 7.2 and 7.4 to 7.7 uses a single invented sample of 12 households. $x$ is monthly income in units of 1000 currency units, $y$ is monthly food spending in the same units. The data are made up so that every number can be checked.

| Household | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| $y$ | 2.2 | 2.9 | 3.4 | 4.4 | 4.2 | 6.1 | 5.3 | 8.0 | 6.2 | 9.9 | 7.1 | 11.4 |

The OLS line (Chapter 3) is $\hat y = 1.2864 + 0.7136\,x$. Its residuals are, in order, $0.200,\ 0.186,\ -0.027,\ 0.259,\ -0.655,\ 0.532,\ -0.982,\ 1.005,\ -1.509,\ 1.477,\ -2.036,\ 1.550$. Even by eye the residuals of households 1 to 4 are tiny and those of households 9 to 12 are large. The figure below shows the data and the residuals.

<!-- visual:f7-1 -->

The left panel is the scatter with the fitted line; notice how the points hug the line on the left and fan out on the right. The right panel plots the residuals against $x$: a horizontal band of constant width would mean homoskedasticity, a widening trumpet means the variance grows with income.

## 7.2 What heteroskedasticity breaks, and what it does not

### The model

Keep the structure of Chapter 3: $Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i$ with $E[\varepsilon_i \mid X] = 0$ and errors uncorrelated across observations, but replace A5 by

$$
\operatorname{Var}(\varepsilon_i \mid X_i) = \sigma_i^2 ,
$$

a variance that may differ from observation to observation. Write $d_i = x_i - \bar x$ and $\mathrm{SST}_X = \sum_i d_i^2$. The OLS slope is

$$
\hat\beta_1 = \frac{\sum_i d_i\,y_i}{\mathrm{SST}_X} .
$$

### Unbiasedness survives; the variance formula does not

> **Theorem 7.1 (OLS under heteroskedasticity)**
>
> Under $E[\varepsilon_i \mid X] = 0$ and uncorrelated errors with variances $\sigma_i^2$, conditional on the regressors: (a) $E[\hat\beta_1] = \beta_1$; (b) $\operatorname{Var}(\hat\beta_1) = \dfrac{\sum_i d_i^2\,\sigma_i^2}{\mathrm{SST}_X^{\,2}}$.

**Proof.** Substitute $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$ into the formula. Two facts about $d_i$ do the work: $\sum_i d_i = 0$ (deviations from a mean add to zero) and $\sum_i d_i x_i = \sum_i d_i(d_i + \bar x) = \mathrm{SST}_X + \bar x \sum_i d_i = \mathrm{SST}_X$. Hence

$$
\hat\beta_1 = \frac{\beta_0\sum_i d_i + \beta_1\sum_i d_i x_i + \sum_i d_i\varepsilon_i}{\mathrm{SST}_X} = \beta_1 + \frac{\sum_i d_i\varepsilon_i}{\mathrm{SST}_X} .
$$

Taking expectations given $X$, the second term has mean zero because $E[\varepsilon_i \mid X] = 0$, which proves (a). Nothing in this argument used the variance of $\varepsilon_i$. For (b), the $d_i$ are constants given $X$ and the errors are uncorrelated, so the variance of the sum is the sum of the variances:

$$
\operatorname{Var}(\hat\beta_1) = \frac{\sum_i d_i^2\operatorname{Var}(\varepsilon_i)}{\mathrm{SST}_X^{\,2}} = \frac{\sum_i d_i^2\sigma_i^2}{\mathrm{SST}_X^{\,2}} . \ ∎
$$

When every $\sigma_i^2 = \sigma^2$, part (b) collapses to $\sigma^2\sum_i d_i^2/\mathrm{SST}_X^{\,2} = \sigma^2/\mathrm{SST}_X$, the formula of Chapter 3. That is the sanity check. The recitation puts the consequence this way: OLS standard errors are wrong, but the estimates are still consistent. Consistency follows from (a) and (b) whenever the variance in (b) shrinks to zero as the sample grows, since an unbiased estimator with vanishing variance converges to the truth.

Two consequences follow, and they are different in kind.

- **The point estimates are fine.** OLS remains unbiased and consistent. The recitation uses exactly this property: because the estimates are consistent, the OLS residuals can stand in for the errors when we build better standard errors.
- **The usual standard errors, t-statistics, confidence intervals and F-tests are wrong.** The software computes $s^2/\mathrm{SST}_X$, which is the right variance only under A5. And the Gauss–Markov theorem (Theorem 3.12) needed A5, so OLS is no longer guaranteed to be the best linear unbiased estimator. Section 7.3 shows a better one.

### How wrong is the usual standard error?

The software reports $s^2/\mathrm{SST}_X$, where $s^2 = \sum\hat\varepsilon_i^2/(n-2)$. Its expectation is not the truth; the next theorem says exactly by how much.

> **Theorem 7.2 (when the usual variance is wrong)**
>
> Let $S = \sum_i\sigma_i^2$ and $C = \sum_i d_i^2\sigma_i^2 - \mathrm{SST}_X\,S/n$, which equals $\sum_i\big(d_i^2 - \overline{d^2}\big)\big(\sigma_i^2 - \overline{\sigma^2}\big)$, $n$ times the sample covariance between $d_i^2$ and $\sigma_i^2$. Then, conditional on $X$,
>
> $\operatorname{Var}(\hat\beta_1) = \dfrac{1}{\mathrm{SST}_X}\Big(\dfrac{S}{n} + \dfrac{C}{\mathrm{SST}_X}\Big)$ and $E\Big[\dfrac{s^2}{\mathrm{SST}_X}\Big] = \dfrac{1}{\mathrm{SST}_X}\Big(\dfrac{S}{n} - \dfrac{C}{(n-2)\,\mathrm{SST}_X}\Big)$.

**Proof.** The first formula is Theorem 7.1(b) rewritten: by the definition of $C$, $\sum d_i^2\sigma_i^2 = \mathrm{SST}_X S/n + C$; divide by $\mathrm{SST}_X^{\,2}$.

For the second we need the expected sum of squared residuals. Write $\bar\varepsilon$ for the mean of the errors. Since $\bar y = \beta_0 + \beta_1\bar x + \bar\varepsilon$, the residual is

$$
\hat\varepsilon_i = (y_i - \bar y) - \hat\beta_1 d_i = (\varepsilon_i - \bar\varepsilon) - (\hat\beta_1 - \beta_1)\,d_i .
$$

Square and sum. The cross term contains $\sum_i d_i(\varepsilon_i - \bar\varepsilon) = \sum_i d_i\varepsilon_i = (\hat\beta_1 - \beta_1)\,\mathrm{SST}_X$, by the display in the proof of Theorem 7.1 and $\sum_i d_i = 0$. Hence

$$
\sum_i\hat\varepsilon_i^{\,2} = \sum_i(\varepsilon_i - \bar\varepsilon)^2 - 2(\hat\beta_1 - \beta_1)^2\,\mathrm{SST}_X + (\hat\beta_1 - \beta_1)^2\,\mathrm{SST}_X = \sum_i(\varepsilon_i - \bar\varepsilon)^2 - (\hat\beta_1 - \beta_1)^2\,\mathrm{SST}_X .
$$

Take expectations given $X$ term by term. First, $\sum_i(\varepsilon_i - \bar\varepsilon)^2 = \sum_i\varepsilon_i^2 - n\bar\varepsilon^2$. Because the errors have mean zero and are uncorrelated, $E[\varepsilon_i^2] = \sigma_i^2$ and $E[\bar\varepsilon^2] = \operatorname{Var}(\bar\varepsilon) = S/n^2$, so this term has expectation $S - S/n = (n-1)S/n$. Second, $E[(\hat\beta_1 - \beta_1)^2] = \operatorname{Var}(\hat\beta_1)$, so by the first formula the second term has expectation $\mathrm{SST}_X\operatorname{Var}(\hat\beta_1) = S/n + C/\mathrm{SST}_X$. Therefore

$$
E\Big[\sum_i\hat\varepsilon_i^{\,2}\Big] = \frac{n-1}{n}S - \frac{S}{n} - \frac{C}{\mathrm{SST}_X} = \frac{(n-2)S}{n} - \frac{C}{\mathrm{SST}_X} .
$$

Dividing by $n-2$ and then by $\mathrm{SST}_X$ gives the second formula. Under homoskedasticity $C = 0$ and $S/n = \sigma^2$, and both formulas equal $\sigma^2/\mathrm{SST}_X$. ∎

The theorem contains the whole story of the slope. **The usual variance of the slope is right on average exactly when $C = 0$**, that is, when the squared distance of $x_i$ from its mean is uncorrelated with the error variance. If large-variance observations sit far from $\bar x$ ($C > 0$) the truth exceeds the usual formula, and the usual standard error is too small: confidence intervals are too narrow, you reject true null hypotheses too often. If large-variance observations sit near $\bar x$ ($C < 0$) the usual standard error is too large. Heteroskedasticity is not automatically harmful to inference on a slope; what matters is *where* the noise is.

> **Worked example 7.1: the same total noise, two patterns**
>
> Take six values $x = 1, \dots, 6$, so $\bar x = 3.5$, $d = (-2.5, -1.5, -0.5, 0.5, 1.5, 2.5)$, $d^2 = (6.25, 2.25, 0.25, 0.25, 2.25, 6.25)$ and $\mathrm{SST}_X = 17.5$.
>
> *Pattern A: the variance grows with $x$.* Let $\sigma_i^2 = x_i$, so $S = 21$ and $S/n = 3.5$. The covariance between $d_i^2$ and $\sigma_i^2$ is zero by symmetry (the large $d^2$ at $x = 1$ is paired with the smallest variance, the equally large $d^2$ at $x = 6$ with the largest variance), so $C = 0$ and Theorem 7.2 gives $\operatorname{Var}(\hat\beta_1) = 3.5/17.5 = 0.2$ and $E[s^2/\mathrm{SST}_X] = 0.2$. The usual formula is right on average, even though the errors are heteroskedastic. Direct check from Theorem 7.1(b): $\sum d_i^2\sigma_i^2 = 6.25 + 4.5 + 0.75 + 1 + 11.25 + 37.5 = 61.25$, and $61.25/17.5^2 = 0.2$.
>
> *Pattern B: the variance is largest at the ends.* Let $\sigma_i^2 = d_i^2 + 0.25 = (6.5, 2.5, 0.5, 0.5, 2.5, 6.5)$, so $S = 19$, $S/n = 3.1667$ and $\sum d_i^2\sigma_i^2 = 6.25\cdot 6.5\cdot 2 + 2.25\cdot 2.5\cdot 2 + 0.25\cdot 0.5\cdot 2 = 81.25 + 11.25 + 0.25 = 92.75$. Then $C = 92.75 - 17.5\cdot 19/6 = 37.3333$. True variance: $92.75/306.25 = 0.3029$, standard deviation $0.5503$. Expected usual variance: $\dfrac{1}{17.5}\Big(3.1667 - \dfrac{37.3333}{4\cdot 17.5}\Big) = 0.1505$, standard deviation $0.3879$. The usual standard error is about 30 percent too small, so a nominal 95 percent interval would be too narrow by that margin.

Pattern A is the trap: heteroskedasticity is present, yet the usual slope standard error is right on average. Pattern B is the case people have in mind. In both, the total noise $S$ is of similar size; only its location differs.

### Seeing it: an interactive

The interactive below computes, for $n$ equally spaced values $x_i = 1, \dots, n$, three exact numbers: the true standard deviation of the OLS slope (Theorem 7.1(b)), the standard deviation the usual formula reports on average (Theorem 7.2), and the standard deviation of the weighted estimator introduced in the next section. You choose how strongly the standard deviation of the errors depends on $x_i$ and whether it rises with $x_i$ or with the distance from the mean.

<!-- visual:i7-1 -->

At the default setting ($n = 20$, errors with standard deviation proportional to $x$) the usual formula is slightly too small. Switch to the "ends" pattern and the shortfall grows: at exponent 1 the usual standard error is about a quarter too small. Set the exponent to 0 and all three numbers coincide. Compare the third readout with the first: that gap is what Section 7.3 earns.

## 7.3 Weighted least squares: using a known variance pattern

### The idea

If observation $i$ is noisier than observation $j$, it carries less information, and a good estimator should listen to it less. OLS gives every observation equal say. The weighted estimator gives each observation a weight inversely proportional to its error variance. Think of a panel of judges, some of whom are known to be erratic: you would average their scores with weights favouring the reliable ones. The analogy fails in one respect: judges' reliability is usually known from experience, whereas here the variances must come from a model, which is the subject of the next two sections.

### Setup and derivation

Suppose the variance has a *known* shape up to one unknown constant:

$$
\operatorname{Var}(\varepsilon_i \mid X_i) = \sigma^2\,g(X_i) = \sigma^2 g_i ,\qquad g_i > 0 \text{ known.}
$$

Symbols: $\sigma^2$ is an unknown positive scale and $g$ a known positive function (the *variance function* of Section 7.4); the recitation's example, with two regressors, is $g(x_1, x_2)$. Start from the model with two regressors, $y_i = \beta_0 + \beta_1 x_{1i} + \beta_2 x_{2i} + \varepsilon_i$, and **divide every term by $\sqrt{g_i}$**:

$$
\frac{y_i}{\sqrt{g_i}} = \beta_0\frac{1}{\sqrt{g_i}} + \beta_1\frac{x_{1i}}{\sqrt{g_i}} + \beta_2\frac{x_{2i}}{\sqrt{g_i}} + \frac{\varepsilon_i}{\sqrt{g_i}} .
$$

The new error $\varepsilon_i/\sqrt{g_i}$ has variance

$$
\operatorname{Var}\Big(\frac{\varepsilon_i}{\sqrt{g_i}}\,\Big|\,X\Big) = \frac{1}{g_i}\operatorname{Var}(\varepsilon_i \mid X) = \frac{\sigma^2 g_i}{g_i} = \sigma^2 ,
$$

constant. We divided by $\sqrt{g_i}$, not $g_i$, because a variance scales with the *square* of what we divide by. The coefficients $\beta_0, \beta_1, \beta_2$ are the same as in the original model, since we multiplied both sides of each equation by the same number. Notice that the "intercept" has become a regressor in its own right, $1/\sqrt{g_i}$; there is no column of ones in the transformed regression, so software must be told not to add one.

OLS on the transformed model is called **generalized least squares** (GLS), or, in the special case of a diagonal variance pattern like this one, **weighted least squares** (WLS). It minimises

$$
\sum_i\Big(\frac{y_i - b_0 - b_1x_{1i} - b_2x_{2i}}{\sqrt{g_i}}\Big)^2 = \sum_i w_i\,(y_i - b_0 - b_1x_{1i} - b_2x_{2i})^2,\qquad w_i = \frac{1}{g_i} ,
$$

which is the sum of squared residuals with observation $i$ weighted by $w_i$: the noisy observations (large $g_i$) count for less.

> **Theorem 7.3 (WLS is BLUE when $g$ is known)**
>
> If $E[\varepsilon_i \mid X] = 0$, errors are uncorrelated, and $\operatorname{Var}(\varepsilon_i \mid X) = \sigma^2 g_i$ with $g_i$ known, then WLS is the best linear unbiased estimator of $(\beta_0, \beta_1, \dots)$, conditional on $X$: no other linear unbiased estimator has smaller variance.

**Proof.** The transformed model has errors $\varepsilon_i/\sqrt{g_i}$ with mean zero, constant variance $\sigma^2$ and no correlation, so it satisfies every Gauss–Markov hypothesis (Theorem 3.12; for several regressors its multivariate version of Chapter 4). OLS is therefore BLUE *in the transformed model*. Linear estimators of the coefficients in the original and in the transformed model are the same set: a linear combination of the $y_i$ is a linear combination of the $y_i/\sqrt{g_i}$ with coefficients rescaled, and the unbiasedness conditions are identical because the regression function is the same. So the best estimator in one problem is the best in the other. ∎

For one regressor, writing $\bar x_w = \sum w_ix_i/\sum w_i$ and $\bar y_w = \sum w_iy_i/\sum w_i$ for the weighted means, the WLS slope and its variance are

$$
\hat\beta_1^{\,W} = \frac{\sum_i w_i(x_i - \bar x_w)(y_i - \bar y_w)}{\sum_i w_i(x_i - \bar x_w)^2},\qquad \operatorname{Var}\big(\hat\beta_1^{\,W}\big) = \frac{\sigma^2}{\sum_i w_i(x_i - \bar x_w)^2} .
$$

(Ordinary least squares with every $w_i = 1$ is the special case you know.) An unbiased estimator of $\sigma^2$ is the weighted sum of squared residuals divided by $n$ minus the number of coefficients.

> **Worked example 7.2: WLS by hand when the standard deviation is proportional to $x$**
>
> Five observations: $x = 1, 2, 3, 4, 5$ and $y = 2.0, 3.4, 4.1, 6.5, 6.9$. Suppose $\operatorname{Var}(\varepsilon_i \mid x_i) = \sigma^2x_i^2$, so $g_i = x_i^2$, $\sqrt{g_i} = x_i$ and $w_i = 1/x_i^2$.
>
> *Transform.* Dividing $y_i = \beta_0 + \beta_1x_i + \varepsilon_i$ by $x_i$ gives $y_i/x_i = \beta_1 + \beta_0\,(1/x_i) + \varepsilon_i/x_i$. The regressor is $1/x_i$ and the constant of the new regression is the *slope* of the original. The transformed data are $y/x = (2.0,\ 1.7,\ 1.3667,\ 1.625,\ 1.38)$ and $1/x = (1,\ 0.5,\ 0.3333,\ 0.25,\ 0.2)$.
>
> *Estimate.* OLS of $y/x$ on a constant and $1/x$ gives constant $1.2869$ and slope $0.7169$. So $\hat\beta_1^{\,W} = 1.2869$ and $\hat\beta_0^{\,W} = 0.7169$. The same numbers come out of the weighted-mean formulas: with weights $1, 0.25, 0.1111, 0.0625, 0.04$ (sum $1.4636$) the weighted means are $\bar x_w = 1.5601$ (pulled towards the small $x$ values) and $\bar y_w = 2.7246$. The weighted sums are $\sum w_i(x_i - \bar x_w)(y_i - \bar y_w) = 1.8504$ and $\sum w_i(x_i - \bar x_w)^2 = 1.4378$, so the slope is $1.8504/1.4378 = 1.2869$ and the intercept is $2.7246 - 1.2869\cdot 1.5601 = 0.7169$.
>
> *Standard errors.* The weighted SSR is $0.05612$, so $s^2 = 0.05612/3 = 0.018705$, and the WLS standard errors are $0.2108$ (intercept) and $0.1141$ (slope).
>
> *Comparison with OLS.* Plain OLS on the same data gives $\hat\beta_0 = 0.71$, $\hat\beta_1 = 1.29$, with usual standard errors $0.509$ and $0.154$. The point estimates barely move, because the data happen to follow a line closely, but the WLS standard errors are less than half as large for the intercept and about three quarters for the slope: the precise observations (small $x$, small variance) pin down the line. (These are *reported* numbers. The usual OLS standard errors are themselves unreliable here, Section 7.2, so the comparison illustrates, but does not prove, the efficiency gain; Theorem 7.3 is the proof.)

Check the arithmetic of the SSR: weighted residuals $e_i/x_i$ are $-0.0039, 0.0546, -0.1592, 0.1588, -0.0503$, whose squares sum to $0.05612$ (up to rounding).

### Weighted least squares on group averages

A very common weighted regression arises without any modelling. Suppose each data point is the *average* of $n_j$ individuals in group $j$ (a school, a county, a cell of a table) and individuals have error variance $\sigma^2$. The error of an average has variance $\sigma^2/n_j$, so $g_j = 1/n_j$ and the weights are $w_j = n_j$: **a regression on group means should weight each group by its size**. Exercise 5 works an example. When group sizes differ, unweighted regression on group means is inefficient, and its usual standard errors are in general wrong (by Theorem 7.2 they can be off in either direction).

## 7.4 Modelling the variance function

Weighted least squares needs $g$. Where could it come from? In the recitation's example, the variance is modelled as a function of the regressors,

$$
\operatorname{Var}(\varepsilon_i \mid x_{1i}, x_{2i}) = \sigma^2 g(x_{1i}, x_{2i}),
$$

with a parametric form built from absolute values of the regressors and unknown parameters $\delta_0, \delta_1, \delta_2$. The recitation stresses that this is not the only possible form: one can use interactions, higher powers, and so on. It also flags two issues that govern every choice.

1. **Variances must be positive.** That is the reason the recitation uses an exponential function. The mechanically extracted text of the recitation is garbled around the formula, so I write the form that its remark about the exponential suggests: $g(x_1, x_2) = \exp(\delta_0 + \delta_1|x_1| + \delta_2|x_2|)$. An exponential is positive for every value of its argument.
2. **You need to believe your model.** In most cases there is no strong theory about the shape of heteroskedasticity. The recitation's warning is blunt: "You need to believe in your model!" A weighted regression is only as good as the variance model behind it; the course's next recitation, on serial correlation, says this in so many words, "just as with heteroskedasticity".

Beyond the course: here is why positivity is a real, not a cosmetic, issue. If one writes $g$ as a *linear* function, $g(x) = \delta_0 + \delta_1x$, the fitted values of the auxiliary regression in Section 7.5 can be zero or negative, and then $1/\sqrt{g_i}$ is undefined. The figure below shows it for the running example.

<!-- visual:f7-2 -->

The dots are the squared OLS residuals of the running example against income. The dashed straight line is the best linear fit of $\hat\varepsilon_i^{\,2}$ on $x_i$; it goes below zero for $x$ below about $2.9$, which would assign a *negative variance* to households 1 and 2. The solid curve is the exponential fit obtained by regressing $\ln\hat\varepsilon_i^{\,2}$ on $x_i$; it is positive everywhere and follows the rising pattern.

## 7.5 Feasible GLS: estimating the variance function

### The problem

GLS works if you know $\delta_0, \delta_1, \delta_2$. As the recitation says, this procedure is relatively easy but not *feasible*, since we almost never know the parameters of the variance equation. **Feasible GLS** (FGLS) replaces the unknown $g$ with an estimate $\hat g$, obtained from the data.

### The recipe

The key observation is the one the recitation highlights: although OLS standard errors are wrong, OLS estimates are consistent, so OLS residuals are consistent estimates of the errors, and the squared residuals tell us about the error variance. The steps, in the recitation's order:

1. Run OLS of $y$ on the regressors and keep the residuals $\hat\varepsilon_i$.
2. Regress the squared residuals on a function of the regressors, $\hat\varepsilon_i^{\,2} = g(x_{1i}, x_{2i}) + v_i$ with $v_i$ a noise term. In the recitation's example, $\hat\varepsilon_i^{\,2} = \delta_0 + \delta_1|x_{1i}| + \delta_2|x_{2i}| + v_i$. The fitted values are the estimates $\hat g_i$, "up to a multiplicative constant, which doesn't matter".
3. Run the transformed regression of Section 7.3 with $\hat g_i$ in place of $g_i$: divide every variable (including the constant) by $\sqrt{\hat g_i}$ and run OLS.

Why does a multiplicative constant not matter? If $\hat g_i$ is replaced by $c\,\hat g_i$ for any $c > 0$, every weight is multiplied by $1/c$. Weighted least squares coefficients are unchanged when all weights are scaled together (the normal equations are homogeneous in the weights), and the standard errors are unchanged too, because the weighted $s^2$ is divided by $c$ while $(X'WX)^{-1}$ is multiplied by $c$, and the product is unchanged.

The recitation's claim about the result: computing the exact variance of the new residual is tricky, but in large samples the variance of the transformed error is $\sigma^2$, exactly as in GLS "as if we really knew the parameters". The reason is that $\hat g_i$ converges to $g_i$ (up to scale) as the sample grows, so the error from estimating the weights vanishes. I state this as the recitation does, without a proof; a full proof needs more asymptotic theory than the course develops.

### A positive variance function by regressing logarithms

Beyond the course: to guarantee $\hat g_i > 0$, regress $\ln\hat\varepsilon_i^{\,2}$ on the regressors and take $\hat g_i = \exp(\text{fitted value})$. The exponential form is exactly what makes this legal. The dependent variable is not the log of the *variance* but the log of a single squared residual, a noisy proxy. To see what it estimates, write the error as $\varepsilon_i = \sigma_i z_i$, where $z_i = \varepsilon_i/\sigma_i$ is the standardized error. Then $\ln\varepsilon_i^2 = \ln\sigma_i^2 + \ln z_i^2$. *If* the $z_i$ all have the same distribution, whatever the regressors, then $E[\ln z_i^2]$ is one constant $\kappa$, and $E[\ln\varepsilon_i^2] = \ln\sigma_i^2 + \kappa$. For normal errors $z_i^2$ is $\chi^2_1$ and $\kappa = E[\ln\chi^2_1] = \psi(1/2) + \ln 2 = -1.2704$, where $\psi$ is the digamma function. A constant shift moves the intercept $\delta_0$ only, and a multiplicative constant in $g$ does not matter, so the slopes $\delta_1, \dots$ are not affected by $\kappa$. The residuals are only estimates of the errors, so this holds approximately, in large samples. If the shape of the distribution of $z_i$ changes with the regressors, $\kappa$ is no longer constant and the slopes absorb the change. One technical caution: a residual that is exactly zero has no logarithm, so in practice one drops or bumps up such observations.

> **Worked example 7.3: FGLS on the 12 households**
>
> *Step 1.* OLS gave $\hat y = 1.2864 + 0.7136\,x$ with $s^2 = 1.3836$ and usual standard errors $0.7239$ (intercept) and $0.0984$ (slope). The squared residuals, in order, are $0.040,\ 0.035,\ 0.001,\ 0.067,\ 0.428,\ 0.283,\ 0.964,\ 1.009,\ 2.277,\ 2.182,\ 4.147,\ 2.402$.
>
> *Step 2.* Regress $\ln\hat\varepsilon_i^{\,2}$ on a constant and $x_i$. The fit is $\ln\hat\varepsilon^{\,2} = -4.9857 + 0.5783\,x$, so $\hat g(x) = \exp(-4.9857 + 0.5783\,x)$. The estimated variance pattern (up to a constant) is, for $x = 1, \dots, 12$: $0.0122,\ 0.0217,\ 0.0387,\ 0.0691,\ 0.1232,\ 0.2196,\ 0.3916,\ 0.6982,\ 1.245,\ 2.220,\ 3.958,\ 7.057$. The estimated standard deviation of the noise multiplies by $e^{0.5783/2} = 1.335$ for each extra unit of income.
>
> *Step 3.* Weighted least squares with weights $1/\hat g_i$ gives $\hat y = 1.5491 + 0.6526\,x$ with standard errors $0.1459$ (intercept) and $0.0519$ (slope). The weights are extreme: household 12 has weight $0.14$ and household 1 has weight $82$, so household 1 is nearly 580 times as influential as household 12.
>
> *Reading the result.* OLS and FGLS estimates of the slope, $0.7136$ and $0.6526$, are both consistent and differ by about six tenths of an OLS standard error; they are different estimators on one noisy sample and need not coincide. The FGLS slope has a standard error about half the OLS one ($0.0519$ against $0.0984$): in this sample the high-income households, which are the noisy ones, are given little say. This is the kind of gain Theorem 7.3 promises when the weights are right. Keep in mind that the OLS figure is the usual standard error, which Section 7.2 showed can be wrong here; the robust OLS standard error of Section 7.7, $0.0998$, tells the same story.

Two warnings come with the numbers. First, the FGLS standard errors above assume that the estimated variance model is correct; if it is wrong, they are wrong too. Section 7.8 returns to this. Second, with 12 observations the estimate of the variance function is itself very noisy; the exponent $0.5783$ has a large sampling error, and the extreme weights make the result fragile.

## 7.6 Testing for heteroskedasticity

### The logic

Both tests of the recitation use the same idea as the FGLS recipe: if the error variance depends on the regressors, then the squared residuals, which estimate the squared errors, should be *predictable* from the regressors. So regress $\hat\varepsilon_i^{\,2}$ on the regressors and ask whether that regression explains anything. The null hypothesis of both tests is homoskedasticity, $\operatorname{Var}(\varepsilon_i \mid X) = \sigma^2$. If it holds, the squared residuals have a constant mean and none of the slopes of the auxiliary regression should differ from zero.

### The Breusch–Pagan test

With two regressors:

1. Run OLS of $y_i = \beta_0 + \beta_1x_{1i} + \beta_2x_{2i} + \varepsilon_i$ and keep the residuals $\hat\varepsilon_i$.
2. Run the auxiliary regression $\hat\varepsilon_i^{\,2} = \delta_0 + \delta_1x_{1i} + \delta_2x_{2i} + v_i$.
3. Construct the F-test of the joint hypothesis $\delta_1 = 0$ and $\delta_2 = 0$, "as you would in any other OLS situation".

The F-test is the one of Chapter 5. If the auxiliary regression has $q$ slope coefficients and $R^2_{\mathrm{aux}}$ is its R-squared, then testing that all slopes are zero gives

$$
F = \frac{R^2_{\mathrm{aux}}/q}{(1 - R^2_{\mathrm{aux}})/(n - q - 1)}\quad\text{with }(q,\ n-q-1)\text{ degrees of freedom,}
$$

and large values reject homoskedasticity. One caution the recitation's "as you would in any other OLS situation" glosses over: the exact F distribution of Chapter 5 needed normal, homoskedastic errors, and the errors $v_i$ of the auxiliary regression are neither (a squared residual is skewed and cannot be negative). So the F distribution here is a large-sample approximation, and the p-value is approximate.

The same auxiliary regression can be read a second way, as a chi-squared LM-type statistic, $LM = n\,R^2_{\mathrm{aux}}$, compared with a chi-squared distribution with $q$ degrees of freedom. The recitation meets this form in its discussion of the White test below: the variant of the White test that SAS computes (the SPEC option) uses the LM form instead of the F form, and the recitation says it does not really matter which of the two you use. The two readings apply equally to Breusch–Pagan and to White, and they agree in large samples.

### The White test

The Breusch–Pagan test only finds variances that are *linear* in the regressors. The White test enlarges the auxiliary regression with interactions of the regressors, so with two regressors the recitation writes

$$
\hat\varepsilon_i^{\,2} = \delta_0 + \delta_1x_{1i} + \delta_2x_{2i} + \delta_3x_{1i}x_{2i} + v_i ,
$$

and tests $\delta_1 = \delta_2 = \delta_3 = 0$ with an F-test. The usual full version also includes the squares $x_{1i}^2$ and $x_{2i}^2$, which allow a variance that curves; this is the standard form in textbooks but is slightly beyond the recitation's text. With $K$ regressors it has $K(K+3)/2$ slopes: $K$ levels, $K$ squares and $K(K-1)/2$ cross products. With one regressor the auxiliary regression is on $x$ and $x^2$.

> **Worked example 7.4: both tests on the 12 households**
>
> The OLS residuals were listed in Section 7.1. Regress $\hat\varepsilon_i^{\,2}$ on a constant and $x_i$: the fitted line is $-0.9320 + 0.3208\,x$, with $R^2_{\mathrm{aux}} = 0.7671$ and $q = 1$. Then
>
> $F = \dfrac{0.7671/1}{(1 - 0.7671)/(12 - 2)} \approx 32.9$ (32.93 from the unrounded $R^2$) with $(1, 10)$ degrees of freedom; the (approximate) p-value is $0.00019$. The LM version is $12 \times 0.7671 = 9.205$ with 1 degree of freedom, p-value $0.0024$. Both reject homoskedasticity decisively.
>
> White (one regressor, so $x$ and $x^2$): $R^2_{\mathrm{aux}} = 0.8253$, $q = 2$, $F = \dfrac{0.8253/2}{0.1747/9} \approx 21.3$ (21.26 from the unrounded $R^2$) with $(2, 9)$ degrees of freedom and p-value $0.00039$. Also a clear rejection, as expected from Figure 7.1.

### Which test is better?

The recitation poses the question but, in the retained text, gives no answer beyond noting that the SAS implementation of White's test uses the LM form. The following comparison is the author's, not the course's.

- **Power versus generality.** Breusch–Pagan has few auxiliary regressors, so if the variance really is linear in the $x$'s it has good power. If the variance is, say, U-shaped in $x$, a linear fit can find nothing and the test misses it, as in Pattern B of Worked example 7.1: there the variances $\sigma_i^2$ are symmetric about $\bar x$, so their covariance with $x$ is zero, and the slope of a linear fit of $\hat\varepsilon^{\,2}$ on $x$ is zero on average (in any one sample it is only noise). White's squares and cross products catch such shapes but spend degrees of freedom: the number of terms grows quadratically with $K$, so in small samples White's test loses power against simple alternatives (Exercise 12).
- **Both only detect a pattern in the regressors.** A failure to reject is not proof of constant variance. A variance that depends on something not in the regression is invisible to both.
- **Testing and then correcting is a two-stage procedure.** If you test, then choose between OLS standard errors and something else depending on the outcome, the final procedure's behaviour is not that of either part. That is one reason many applied researchers skip the test and report robust standard errors regardless, the "punt" of Section 7.8.

## 7.7 Robust standard errors: correcting the standard error, not the estimator

### The real problem

Weighted least squares changes the *estimator* and needs a variance model you believe. Often the only goal is a correct standard error for OLS. The question then is: can we estimate the variance in Theorem 7.1(b) without knowing the individual $\sigma_i^2$? There are $n$ unknown variances and only $n$ observations, so we cannot estimate each $\sigma_i^2$. The surprise is that we do not need to: we need only the *weighted sum* $\sum_i d_i^2\sigma_i^2$, and that can be estimated.

### The estimator

In Theorem 7.1(b), replace each unknown $\sigma_i^2$ by the squared residual $\hat\varepsilon_i^{\,2}$:

$$
\widehat{\operatorname{Var}}\big(\hat\beta_1\big) = \frac{\sum_i d_i^2\,\hat\varepsilon_i^{\,2}}{\mathrm{SST}_X^{\,2}} .
$$

This is the formula the recitation gives in the form $\sum(\tilde x_i\hat u_i)^2$ divided by the square of $\sum\tilde x_i^{\,2}$, where $\hat u_i$ is the residual and $\tilde x_i$ the regressor *with the other variables partialled out*. In a regression with several regressors, $\tilde x_{1i}$ is the residual $\hat r_i$ of the regression of $x_1$ on the other regressors (Chapter 4), and the formula is

$$
\widehat{\operatorname{Var}}\big(\hat\beta_1\big) = \frac{\sum_i\hat r_i^{\,2}\,\hat\varepsilon_i^{\,2}}{\big(\sum_i\hat r_i^{\,2}\big)^2} .
$$

Why partial out? Because the multivariate OLS coefficient is $\hat\beta_1 = \sum_i\hat r_i y_i/\sum_i\hat r_i^{\,2}$ (Chapter 4), so $\hat r_i$ plays exactly the role that $d_i$ plays in simple regression, and Theorem 7.1(b) carries over with $d_i$ replaced by $\hat r_i$ (Exercise 14 asks you to prove it). The standard error is the square root. These are the *heteroskedasticity-consistent*, *White*, or simply *robust* standard errors.

Why does it work? Each $\hat\varepsilon_i^{\,2}$ is a poor estimate of its own $\sigma_i^2$: it is one noisy number. But the formula only uses a weighted average of many of them, $\frac1n\sum_i d_i^2\hat\varepsilon_i^{\,2}$, and a law of large numbers makes the gap between it and the same weighted average of the true variances, $\frac1n\sum_i d_i^2\sigma_i^2$, shrink to zero, provided the residuals converge to the errors (which they do, since OLS is consistent). Each estimate is noisy; the errors in many of them average out. This is a sketch, not a proof; the full argument is in the econometrics texts that the course lists (Wooldridge, Chapter 8). The recitation says only that we use the formula "just in case" heteroskedasticity is present.

In matrix form, with $\mathbf{x}_i$ the vector of regressors for observation $i$ (including the constant), the same idea gives the *sandwich*

$$
\widehat{\operatorname{Var}}\big(\hat{\boldsymbol\beta}\big) = (X'X)^{-1}\Big(\sum_i\hat\varepsilon_i^{\,2}\,\mathbf{x}_i\mathbf{x}_i'\Big)(X'X)^{-1} .
$$

Its diagonal gives the variances of every coefficient, including the intercept. This is the matrix that the SAS option ACOV prints; the recitation says to take the square root of each diagonal element to get the standard errors. The usual homoskedastic formula $s^2(X'X)^{-1}$ is what you would get if the middle factor were $s^2X'X$.

Beyond the course: many programs multiply the robust variance by $n/(n - K - 1)$, a degrees-of-freedom correction often labelled HC1, because the bare version (HC0) tends to be too small in small samples. Both give the same answer in large samples.

> **Worked example 7.5: robust standard errors for the 12 households**
>
> Here $\mathrm{SST}_X = 143$ and $\sum_i d_i^2\hat\varepsilon_i^{\,2} = 203.50$. So $\widehat{\operatorname{Var}}(\hat\beta_1) = 203.50/143^2 = 0.009952$ and the robust standard error of the slope is $0.0998$, against the usual $\sqrt{1.3836/143} = 0.0984$: nearly identical. With the HC1 correction factor $12/10$ it is $0.1093$.
>
> The sandwich formula gives the intercept's robust standard error as $0.4111$ (HC1: $0.4504$), against the usual $0.7239$: far smaller.
>
> The two columns tell different stories for the two coefficients, and Theorem 7.2's lesson, that what matters is *where* the noise sits, explains both. In the slope the noisy households are at the high end of the income range, where $d_i^2$ is large; but households 1 to 3 at the low end have equally large $d_i^2$ and almost no noise, which partly offsets them, and in this sample the usual and robust slope standard errors end up close. Theorem 7.2 itself is about the slope only. For the intercept the same idea applies with different weights. The intercept is the fitted value at $x = 0$, $\hat\beta_0 = \sum_i c_iy_i$ with $c_i = 1/n - \bar x\,d_i/\mathrm{SST}_X$, so its variance is $\sum_i c_i^2\sigma_i^2$, and here $c_i^2$ is largest for the households nearest $x = 0$ (household 1's is four times household 12's). The line at $x = 0$ is pinned down mainly by the low-income, low-variance households; the usual formula, which averages the variances over everyone, overstates its uncertainty. The usual t-statistic for the intercept is $1.2864/0.7239 = 1.78$ and does not reject zero at 5 percent (critical value $2.228$ with 10 degrees of freedom); the robust one is $1.2864/0.4111 = 3.13$ and does, and with HC1 it is $2.86$, still a rejection. Heteroskedasticity can move a conclusion in either direction.

Two things the robust standard error does *not* do: it does not change $\hat\beta_1$, and it does not make OLS efficient. The next section is about when to prefer each tool.

## 7.8 Punting: when to model the variance and when not to

The recitation gives the decision rule in two sentences. If you are confident in your model of the variance and know its parameters, use generalized least squares. In most cases, though, there is no strong theory about what the heteroskedasticity should look like, and that is why many empirical economists "punt" and use robust standard errors. Here is the reasoning behind it, in a form you can apply.

| Approach | Needs | Gains | Risk |
|---|---|---|---|
| OLS with usual standard errors | Homoskedasticity (A5) | Simplest | Wrong standard errors if A5 fails |
| OLS with robust standard errors | Large sample only | Valid inference whatever the variance pattern; same coefficients | Not efficient; imprecise in small samples |
| WLS with known $g$ | A variance function you trust | Best linear unbiased estimator | Wrong $g$ gives inefficiency; usual standard errors then also wrong |
| FGLS | A parametric variance function and a large enough sample to estimate it | Same efficiency as GLS in large samples, if the variance model is right | Everything of WLS, plus noise in $\hat g$ |

Beyond the course: a practical hybrid is to run FGLS and then report *robust* standard errors for it. The FGLS coefficients stay consistent even if $g$ is misspecified. The reason is that the weights are functions of the regressors only (in large samples $\hat g$ settles down to some function of $x$, right or wrong), and if $E[\varepsilon \mid X] = 0$ then $E[w(X)\,\varepsilon \mid X] = w(X)\,E[\varepsilon \mid X] = 0$ for any such weight $w$: reweighting observations by a function of $X$ cannot create bias. A wrong $g$ costs efficiency and invalidates the FGLS standard errors, and the robust standard errors (the sandwich formula applied to the transformed regression) repair the inference. If the model for $g$ is right you lose nothing in the large-sample limit; if it is wrong you are protected.

A decision sequence that follows from the table:

1. Is the weighting known by construction (group means, Section 7.3)? Use WLS.
2. Is there a credible theory for the variance, and enough data to check it with the residual plots and tests of Section 7.6? FGLS is reasonable, ideally with robust standard errors.
3. Otherwise, report OLS with robust standard errors, and treat a large difference between robust and usual standard errors as a sign to look at the residuals.

The tests of Section 7.6 are a diagnostic, not a gate: robust standard errors are valid whether or not the test rejects.

## 7.9 The linear probability model and its built-in heteroskedasticity

### The real problem

Sometimes the outcome is a yes/no variable: employed or not, graduated or not. Code it $Y = 1$ for yes and $Y = 0$ for no and run OLS. This is the **linear probability model** (LPM), listed in the course's Lecture note 13a together with heteroskedasticity. The text of that note is not retained, so the derivation below is the author's own, grounded in the Bernoulli facts of Chapter 1.

### Why the variance cannot be constant

Suppose $P(Y = 1 \mid X) = p(X) = \beta_0 + \beta_1X$, so that $E[Y \mid X] = p(X)$ is linear and OLS estimates it. The error is $\varepsilon = Y - p(X)$. It takes only two values: $1 - p(X)$ with probability $p(X)$ and $-p(X)$ with probability $1 - p(X)$. Its variance is the Bernoulli variance:

$$
\operatorname{Var}(\varepsilon \mid X) = p(X)\,(1 - p(X))^2 + (1 - p(X))\,p(X)^2 = p(X)\,(1 - p(X)) .
$$

(Factor $p(1-p)$ from the two terms: $p(1-p)\big[(1-p) + p\big] = p(1-p)$.) Since $p(X)$ changes with $X$ unless $\beta_1 = 0$, the variance changes too. **The LPM is heteroskedastic by construction** whenever the regressor actually predicts the outcome, so the usual standard errors are in general wrong. (As Theorem 7.2 showed, how wrong, and in which direction, depends on where the large variances sit relative to the regressor values.) The variance is largest, $1/4$, where $p = 1/2$, and shrinks towards 0 as $p$ approaches 0 or 1.

<!-- visual:f7-3 -->

The straight line in Figure 7.3 is the success probability $p(x) = 0.1 + 0.2x$ for $x$ from $-0.5$ to $4.5$; the curve is the error variance $p(1-p)$. Notice that the variance is a *parabola in $p$* and is therefore not monotone in $x$: it rises, peaks at $x = 2$ where $p = 0.5$, and falls again. A linear function of $x$ would not capture that, which is one reason to model the variance by squares or by $p(1-p)$ itself.

> **Worked example 7.6: variances and weights in a linear probability model**
>
> Let $p(x) = 0.1 + 0.2x$ and consider $x = 0, 1, 2, 3, 4$. Then $p = 0.1, 0.3, 0.5, 0.7, 0.9$ and the error variances $p(1-p)$ are $0.09,\ 0.21,\ 0.25,\ 0.21,\ 0.09$. The ratio of largest to smallest is $0.25/0.09 = 2.78$. The WLS weights $1/(p(1-p))$ are $11.11,\ 4.76,\ 4,\ 4.76,\ 11.11$: the cells near certainty get the most say.
>
> At $x = 5$ the linear model gives $p = 1.1$, impossible, and the "variance" $p(1-p) = -0.11$ is negative. The LPM is a good approximation only over a range of $x$ where $0 < p < 1$.

### What to do

Because the form of the variance is known, WLS is available in principle: estimate $p$ by OLS to obtain $\hat p_i$, then use weights $1/(\hat p_i(1-\hat p_i))$. This is feasible GLS with a variance function that comes from theory rather than from a guess. It breaks down if any fitted value falls outside the open interval $(0, 1)$, because then the weight is undefined or negative. In that case, and in general, the simplest correct approach is OLS with robust standard errors. The estimated coefficients of an LPM are still unbiased for the linear probability, if the probability is truly linear in the regressors.

## 7.10 Problem Set V: regular and robust standard errors in the Krueger regressions

Problem Set V (the Krueger 1993 replication) closes with a question that this chapter answers. Task 5 asks: *is serial correlation an issue in these models, and why or why not; what about heteroscedasticity?* For the results in Table II, columns 1 and 4, it asks you to report regular and heteroscedasticity-consistent standard errors. (Columns 1 and 4 are the first and fourth regression specifications of Krueger's Table II. The retained text of the problem set does not describe them further.) Recitation 4/20/07 uses the same data, "Krueger's 1984 data from Problem Set 5", for its worked output, an earnings regression on schooling and experience run with both the ACOV and SPEC options of the SAS model statement. The output itself is not in the retained text, so no numbers from it are quoted here.

A good answer has this structure:

1. **Say what the data look like.** Check whether the observations come with a natural order (time series, where serial correlation is a concern, which is the next chapter) or are a cross-section of workers. The recitation's example is a regression of earnings on schooling and experience.
2. **For heteroskedasticity, look first, then test.** Plot residuals against the regressors, run the Breusch–Pagan and White tests of Section 7.6 (SAS reports the White variant with SPEC), and explain why earnings are plausibly more dispersed among highly educated or highly experienced workers.
3. **Report both standard errors side by side.** Use the sandwich matrix (ACOV in SAS), square roots of its diagonal.
4. **Compare.** The coefficients are identical in both columns; only standard errors and t-statistics change. Report the ratio robust to usual, and discuss whether any conclusion (significance of the computer-use coefficient, say) depends on the choice.

Exercise 11 practises step 4 on invented numbers. If the robust standard errors are close to the usual ones, as for the slope in Worked example 7.5, that is not evidence that heteroskedasticity is absent, only that it does not matter for that coefficient.

> **Warning: what the data cannot tell you**
>
> Robust standard errors fix the *variance* of OLS. They do nothing for bias. If the regression suffers from omitted variables, as in the "pencils" critique of Chapter 5, correct standard errors around a biased estimate are still around a biased estimate.

## 7.11 Exercises

1. **(Concept)** True or false? Give a reason. (a) Under heteroskedasticity the OLS slope is biased. (b) Under heteroskedasticity the usual t-statistic always has the wrong distribution. (c) FGLS divides every variable, including the constant, by $\sqrt{\hat g_i}$. (d) Robust standard errors change the coefficient estimates. (e) Heteroskedasticity always makes the usual slope standard error too small.
2. **(Computation)** Take $x = 1, 2, 3, 4$ and error variances $\sigma_i^2 = 4, 1, 1, 4$. Use Theorems 7.1 and 7.2 to find the true variance of the OLS slope and the expected value of the usual estimator $s^2/\mathrm{SST}_X$. By what factor is the standard error understated?
3. **(Computation)** Three observations: $x = 1, 2, 4$ and $y = 3, 5, 6$, with $\operatorname{Var}(\varepsilon_i \mid x_i) = \sigma^2x_i^2$. Find the WLS intercept and slope by transforming the model and running OLS, and compare with plain OLS.
4. **(Proof)** For weights $w_i > 0$, show that minimising $\sum_iw_i(y_i - b_0 - b_1x_i)^2$ gives $\hat\beta_1 = \sum w_i(x_i - \bar x_w)(y_i - \bar y_w)\big/\sum w_i(x_i - \bar x_w)^2$ and $\hat\beta_0 = \bar y_w - \hat\beta_1\bar x_w$, and that the first-order conditions are the OLS normal equations of the transformed model of Section 7.3.
5. **(Application)** A regression uses group averages. Group 1 has 2 individuals at $x = 1$ with mean outcome $2.0$; group 2 has 3 at $x = 2$ with mean $2.9$; group 3 has 5 at $x = 3$ with mean $4.4$. Individual errors have variance $\sigma^2$. (a) State the weights. (b) Find the weighted and unweighted lines. (c) Compare the variances of the two slope estimators in units of $\sigma^2$.
6. **(Computation)** An auxiliary regression of $\hat\varepsilon_i^{\,2}$ on two regressors in a sample of $n = 60$ has $R^2_{\mathrm{aux}} = 0.12$. Compute the Breusch–Pagan F statistic and its p-value, and the LM version with its p-value. Do they reject at 5 percent?
7. **(Computation and concept)** In Worked example 7.3 the fitted variance function is $\hat g(x) = \exp(-4.9857 + 0.5783\,x)$. (a) By what factor is the estimated standard deviation of the error larger at income 10 than at income 2? (b) What is the ratio of the FGLS weights of households with incomes 2 and 10? (c) Explain why a straight-line variance function could not be used here.
8. **(Computation)** Five observations: $x = 1, 2, 3, 4, 5$, $y = 1, 3, 2, 5, 4$. Find the OLS line, the usual standard error of the slope, and the robust (HC0) standard error of the slope. Which is smaller, and is five observations enough to trust the robust one?
9. **(Proof)** The sample mean as WLS. Observations $y_i = \mu + \varepsilon_i$ have uncorrelated errors with variances $\sigma_i^2$. (a) Show that the weighted mean with weights $1/\sigma_i^2$ has variance $1/\sum(1/\sigma_i^2)$. (b) Prove that it is never worse than the plain mean, whose variance is $\sum\sigma_i^2/n^2$. (c) For two observations $y = (3, 8)$ with variances $1$ and $4$, compute both estimates and both variances.
10. **(Application)** For the linear probability model $p(x) = 0.1 + 0.2x$, find the error variance and WLS weight at $x = 0, \dots, 4$, and say for which values of $x$ the model gives a valid probability.
11. **(Application)** Adapted from Problem Set V, task 5 (invented numbers, not Krueger's). A regression reports a coefficient of $0.18$ with usual standard error $0.014$ and robust standard error $0.019$. Compute both t-statistics and both 95 percent intervals (use 1.96). Does the conclusion about significance change? What would a ratio of robust to usual standard error close to 1 tell you?
12. **(Concept)** (a) With $K = 3$ regressors, how many slope coefficients are in the auxiliary regression of the Breusch–Pagan test and of the full White test (levels, squares, cross products)? (b) Suppose with $n = 100$ both auxiliary regressions had $R^2_{\mathrm{aux}} = 0.125$. Compute the LM statistics and p-values and comment.
13. **(Computation)** Adapted from the FGLS recipe. A small sample has $x = 1, \dots, 6$ and squared OLS residuals $0.1, 0.3, 0.4, 0.9, 1.0, 1.5$. (a) Regress $\hat\varepsilon^{\,2}$ linearly on $x$. (b) Compute $\hat g_i$ and the FGLS weights $1/\hat g_i$. (c) Which observation dominates the weighted regression, and what does this suggest about the variance model?
14. **(Proof)** Let $\hat r_i$ be the residuals of the regression of $x_1$ on the other regressors (with a constant), and $\hat\beta_1 = \sum\hat r_iy_i/\sum\hat r_i^{\,2}$. (a) Show that $\operatorname{Var}(\hat\beta_1 \mid X) = \sum\hat r_i^{\,2}\sigma_i^2/(\sum\hat r_i^{\,2})^2$. (b) Verify that it reduces to $\sigma^2/\sum\hat r_i^{\,2}$ under homoskedasticity. (c) Explain what changes in the robust estimator.
15. **(Computation)** Take $x = 1, 2, 3, 4$ with $\sigma_i^2 = x_i^2$. Compute the variance of the OLS slope and of the WLS slope (weights $1/x_i^2$). What is the efficiency gain?
16. **(Concept)** What would you recommend in each case, and why? (a) 5,000 workers, a regression of log earnings on schooling and experience, no theory about the variance. (b) A regression across 40 school districts of average test scores on spending, with district enrolments from 200 to 8,000 students. (c) A binary outcome, with fitted probabilities between 0.05 and 0.95. (d) A time series of 30 annual observations.
17. **(Application)** Use the numbers of Interactive 7.1 at its defaults ($n = 20$, standard deviation proportional to $x$): true standard deviation of the OLS slope $0.5055$, usual formula $0.4622$, WLS $0.2900$. (a) If an analyst builds a nominal 95 percent confidence interval with the usual formula and the estimator is approximately normal, what is the true coverage? (b) By what factor does WLS reduce the variance?

### Solutions

> **Solution 7.1**
>
> (a) False. Theorem 7.1(a): unbiasedness used only $E[\varepsilon \mid X] = 0$. (b) False as stated, in the large-sample sense that matters in practice. The numerator, the coefficient, is still centred on the truth; the denominator, the standard error, is generally wrong. But when the usual variance estimate settles down to the true variance, the usual t-statistic is still approximately standard normal in large samples. By Theorem 7.2 this happens when $C/\mathrm{SST}_X$ shrinks to zero relative to $S/n$, as in Pattern A of Worked example 7.1, where $C = 0$. (In small samples, with heteroskedastic errors, the exact $t_{n-2}$ distribution is generally lost even then, because $s^2$ is no longer a scaled chi-squared variable.) "Always wrong" is too strong, and so is "never wrong". (c) True: the constant becomes the regressor $1/\sqrt{\hat g_i}$. (d) False: only the estimated variance changes. (e) False: if the noisiest observations lie near $\bar x$, $C < 0$ and the usual standard error is too large (Theorem 7.2).

> **Solution 7.2**
>
> $\bar x = 2.5$, $d = (-1.5, -0.5, 0.5, 1.5)$, $d^2 = (2.25, 0.25, 0.25, 2.25)$, $\mathrm{SST}_X = 5$. Then $\sum d_i^2\sigma_i^2 = 2.25\cdot 4 + 0.25 + 0.25 + 2.25\cdot 4 = 18.5$, so the true variance is $18.5/25 = 0.74$.
>
> For Theorem 7.2: $S = 10$, $S/n = 2.5$, $C = 18.5 - 5\cdot 2.5 = 6$. True variance $= \tfrac15(2.5 + 6/5) = 0.74$ (agreement). Expected usual variance $= \tfrac15\big(2.5 - 6/(2\cdot 5)\big) = \tfrac15(1.9) = 0.38$.
>
> The ratio of standard deviations: $\sqrt{0.38/0.74} = 0.717$, so the usual standard error is about 28 percent too small ($\sqrt{0.74} = 0.860$ against $\sqrt{0.38} = 0.616$). The reason is that the noisy observations are at the ends, far from $\bar x$.

> **Solution 7.3**
>
> With $g_i = x_i^2$, divide by $x_i$: $y_i/x_i = \beta_1 + \beta_0(1/x_i) + \varepsilon_i/x_i$. Transformed data: $y/x = (3, 2.5, 1.5)$ and $1/x = (1, 0.5, 0.25)$. OLS of $y/x$ on $1/x$: the means are $0.5833$ and $2.3333$; the cross sum is $(0.4167)(0.6667) + (-0.0833)(0.1667) + (-0.3333)(-0.8333) = 0.5417$ and the sum of squares of $1/x$ about its mean is $0.1736 + 0.0069 + 0.1111 = 0.2917$. Slope on $1/x$: $0.5417/0.2917 = 1.857 = 13/7$, so $\hat\beta_0^{\,W} = 13/7$. Constant: $2.3333 - 1.857\cdot 0.5833 = 1.25$, so $\hat\beta_1^{\,W} = 5/4$.
>
> Plain OLS: $\bar x = 7/3$, $\bar y = 14/3$, $\sum(x - \bar x)(y - \bar y) = 13/3$, $\sum(x - \bar x)^2 = 14/3$, slope $13/14 = 0.929$, intercept $5/2$. The weighted fit gives the point $x = 1$ (the most reliable) more say: its slope is $1.25$ against $0.929$.

> **Solution 7.4**
>
> The partial derivatives of $Q(b_0, b_1) = \sum w_i(y_i - b_0 - b_1x_i)^2$ are $-2\sum w_ie_i$ and $-2\sum w_ix_ie_i$, with $e_i = y_i - b_0 - b_1x_i$. Setting them to zero gives $\sum w_ie_i = 0$ and $\sum w_ix_ie_i = 0$. The first says $\sum w_iy_i - b_0\sum w_i - b_1\sum w_ix_i = 0$, i.e. $b_0 = \bar y_w - b_1\bar x_w$. Substituting into the second, $e_i = (y_i - \bar y_w) - b_1(x_i - \bar x_w)$. Because $\sum w_ie_i = 0$ we may subtract $\bar x_w\sum w_ie_i$ from the second condition and get $\sum w_i(x_i - \bar x_w)e_i = 0$, i.e. $\sum w_i(x_i - \bar x_w)(y_i - \bar y_w) = b_1\sum w_i(x_i - \bar x_w)^2$. Dividing gives the slope formula.
>
> For the transformed model with $w_i = 1/g_i$, the transformed regressors are $1/\sqrt{g_i}$ and $x_i/\sqrt{g_i}$ and the transformed residual is $e_i/\sqrt{g_i}$. The OLS normal equations say the residual is orthogonal to each regressor: $\sum e_i/g_i = 0$ and $\sum x_ie_i/g_i = 0$. These are exactly $\sum w_ie_i = 0$ and $\sum w_ix_ie_i = 0$. ∎

> **Solution 7.5**
>
> (a) $w_j = n_j = 2, 3, 5$, because $\operatorname{Var}(\bar y_j) = \sigma^2/n_j$.
>
> (b) Weighted means: $\bar x_w = (2\cdot 1 + 3\cdot 2 + 5\cdot 3)/10 = 2.3$, $\bar y_w = (2\cdot 2.0 + 3\cdot 2.9 + 5\cdot 4.4)/10 = 3.47$. $\sum w(x - \bar x_w)^2 = 2(1.69) + 3(0.09) + 5(0.49) = 6.1$. $\sum w(x - \bar x_w)(y - \bar y_w) = 2(-1.3)(-1.47) + 3(-0.3)(-0.57) + 5(0.7)(0.93) = 3.822 + 0.513 + 3.255 = 7.59$. Slope $7.59/6.1 = 1.2443$, intercept $3.47 - 1.2443\cdot 2.3 = 0.6082$.
>
> Unweighted OLS on the three means: slope $(4.4 - 2.0)/2 = 1.2$ (with $x = 1, 2, 3$ the slope is $\sum(x - 2)(y - \bar y)/2$ and $\bar y = 3.1$: $(-1)(-1.1) + 0 + 1(1.3)$ over $2$ gives $1.2$), intercept $3.1 - 1.2\cdot 2 = 0.7$.
>
> (c) WLS variance: $\sigma^2/6.1 = 0.1639\sigma^2$. Unweighted slope: its variance is $\sum d_j^2\operatorname{Var}(\bar y_j)/(\sum d_j^2)^2$ with $d = (-1, 0, 1)$: $(1/2 + 1/5)\sigma^2/4 = 0.175\sigma^2$. The weighted estimator is more precise, as Theorem 7.3 guarantees.

> **Solution 7.6**
>
> $F = \dfrac{0.12/2}{0.88/57} = 3.886$ with $(2, 57)$ degrees of freedom; the 5 percent critical value is $3.159$ and the p-value is $0.0262$. $LM = 60\cdot 0.12 = 7.2$ with 2 degrees of freedom; the critical value is $5.991$ and the p-value $0.0273$. Both reject at 5 percent, narrowly, and not at 1 percent.

> **Solution 7.7**
>
> (a) The ratio of variances is $\exp(0.5783\,(10 - 2)) = \exp(4.626)$, so the ratio of standard deviations is $\exp(0.5783\cdot 8/2) = \exp(2.313) = 10.1$. (b) Weights are inverse variances, so the weight at income 2 over that at income 10 is $\exp(4.626) \approx 102$. (c) A straight line $\delta_0 + \delta_1x$ fitted to the squared residuals is negative for $x$ below $2.9$ (the figure in Section 7.4), which assigns a negative variance to households 1 and 2 and makes $1/\sqrt{g}$ undefined. The exponential is positive for every $x$.

> **Solution 7.8**
>
> $\bar x = 3$, $\bar y = 3$, $d = (-2, -1, 0, 1, 2)$, $\mathrm{SST}_X = 10$, $\sum d(y - \bar y) = 4 + 0 + 0 + 2 + 2 = 8$, so slope $0.8$ and intercept $0.6$. Fitted values: $1.4, 2.2, 3.0, 3.8, 4.6$; residuals $-0.4, 0.8, -1.0, 1.2, -0.6$ (sum $0$). $\sum\hat\varepsilon^2 = 0.16 + 0.64 + 1 + 1.44 + 0.36 = 3.6$, $s^2 = 3.6/3 = 1.2$, usual variance $1.2/10 = 0.12$, standard error $0.3464$.
>
> Robust: $\sum d_i^2\hat\varepsilon_i^{\,2} = 4(0.16) + 1(0.64) + 0 + 1(1.44) + 4(0.36) = 4.16$, variance $4.16/100 = 0.0416$, standard error $0.2040$ (HC1: $\sqrt{0.0416\cdot 5/3} = 0.2633$). The robust one is smaller, but with five observations it is based on five squared residuals and is unreliable; robust standard errors are a large-sample tool.

> **Solution 7.9**
>
> (a) With $w_i = 1/\sigma_i^2$, $\hat\mu = \sum w_iy_i/\sum w_i$ is a linear combination with coefficients $w_i/\sum w$, which add to 1. Its variance is $\sum w_i^2\sigma_i^2/(\sum w)^2 = \sum w_i/(\sum w)^2 = 1/\sum w_i$, using $w_i\sigma_i^2 = 1$.
>
> (b) We need $1/\sum(1/\sigma_i^2) \le \sum\sigma_i^2/n^2$, i.e. $n^2 \le (\sum\sigma_i^2)(\sum1/\sigma_i^2)$. Apply the Cauchy–Schwarz inequality $(\sum u_iv_i)^2 \le \sum u_i^2\sum v_i^2$ to $u_i = \sigma_i$, $v_i = 1/\sigma_i$: $u_iv_i = 1$, so the left side is $n^2$. Equality holds only when all $\sigma_i$ are equal. ∎
>
> (c) Weights $1$ and $0.25$: $\hat\mu = (3 + 0.25\cdot 8)/1.25 = 4$, variance $1/1.25 = 0.8$. The plain mean is $5.5$ with variance $(1 + 4)/4 = 1.25$. The weighted mean sits near the precise observation.

> **Solution 7.10**
>
> $p = 0.1, 0.3, 0.5, 0.7, 0.9$. Variances $p(1-p) = 0.09, 0.21, 0.25, 0.21, 0.09$. Weights $1/\mathrm{var} = 11.11, 4.76, 4, 4.76, 11.11$. $p$ is a valid probability when $0 \le 0.1 + 0.2x \le 1$, i.e. $-0.5 \le x \le 4.5$; for $x = 5$, $p = 1.1$ and the variance formula gives the negative number $-0.11$.

> **Solution 7.11**
>
> Usual $t = 0.18/0.014 = 12.86$, robust $t = 0.18/0.019 = 9.47$. Usual interval $0.18 \pm 1.96\cdot 0.014 = (0.1526, 0.2074)$; robust $0.18 \pm 1.96\cdot 0.019 = (0.1428, 0.2172)$. Both intervals exclude zero by a wide margin, so significance is unchanged; the robust interval is $1.36$ times as wide. A ratio close to 1 says that heteroskedasticity, if present, is not affecting the variance of that coefficient (compare the slope in Worked example 7.5); it does not prove homoskedasticity.

> **Solution 7.12**
>
> (a) Breusch–Pagan: $K = 3$ slopes. White: $K + K + K(K-1)/2 = 3 + 3 + 3 = 9 = K(K+3)/2$. (b) $LM = 100\cdot 0.125 = 12.5$. For Breusch–Pagan ($3$ degrees of freedom) the 5 percent critical value is $7.815$ and the p-value is $0.0059$: reject. For White ($9$ degrees of freedom) the critical value is $16.919$ and the p-value is $0.187$: do not reject. If the same fit were obtained with more auxiliary terms, the larger test would be diluted. In practice the R-squared values differ, but the example shows how the cost of generality is power.

> **Solution 7.13**
>
> (a) $\bar x = 3.5$, $\overline{e^2} = 0.7$, $\mathrm{SST}_X = 17.5$, $\sum d_i\hat\varepsilon_i^{\,2} = -0.25 - 0.45 - 0.2 + 0.45 + 1.5 + 3.75 = 4.8$. Slope $4.8/17.5 = 0.2743$, intercept $0.7 - 0.2743\cdot 3.5 = -0.26$.
>
> (b) $\hat g = -0.26 + 0.2743x = 0.0143,\ 0.2886,\ 0.5629,\ 0.8371,\ 1.1114,\ 1.3857$. Weights: $70.0,\ 3.465,\ 1.777,\ 1.195,\ 0.900,\ 0.722$.
>
> (c) Observation 1 has weight $70$, about 97 times that of observation 6. It dominates the fit, because the fitted variance is almost zero there, and that is a symptom: the linear model for the variance is nearly non-positive at $x = 1$ ($-0.26 + 0.2743 = 0.0143$) and one step further left would be negative. Prefer a form that cannot reach zero, like the exponential, and keep robust standard errors as a safeguard.

> **Solution 7.14**
>
> (a) By the Chapter 4 result, $\hat\beta_1 = \sum\hat r_iy_i/\sum\hat r_i^{\,2}$. The $\hat r_i$ are functions of the regressors only, so conditional on $X$ they are constants. The $y_i$ are uncorrelated given $X$ (they differ from the errors only by the fixed regression function), so the variance of the weighted sum is the sum of the variances: $\operatorname{Var}(\hat\beta_1 \mid X) = \sum\hat r_i^{\,2}\operatorname{Var}(y_i \mid X)/(\sum\hat r_i^{\,2})^2$, and $\operatorname{Var}(y_i \mid X) = \operatorname{Var}(\varepsilon_i \mid X) = \sigma_i^2$. (Unbiasedness: $\sum\hat r_i = 0$ and $\sum\hat r_ix_{ki} = 0$ for $k \ge 2$, while $\sum\hat r_ix_{1i} = \sum\hat r_i^{\,2}$, so $\hat\beta_1 = \beta_1 + \sum\hat r_i\varepsilon_i/\sum\hat r_i^{\,2}$.)
>
> (b) If $\sigma_i^2 = \sigma^2$: $\sigma^2\sum\hat r_i^{\,2}/(\sum\hat r_i^{\,2})^2 = \sigma^2/\sum\hat r_i^{\,2}$, which is the formula of Chapter 4.
>
> (c) The unknown $\sigma_i^2$ are replaced by the squared residuals $\hat\varepsilon_i^{\,2}$ of the full regression; nothing else changes.

> **Solution 7.15**
>
> OLS: $d = (-1.5, -0.5, 0.5, 1.5)$, $\sigma^2 = (1, 4, 9, 16)$, $\sum d^2\sigma^2 = 2.25 + 1 + 2.25 + 36 = 41.5$, $\mathrm{SST}_X = 5$, variance $41.5/25 = 1.66$. WLS: weights $1, 1/4, 1/9, 1/16$, sum $205/144 = 1.4236$, $\bar x_w = (1 + 1/2 + 1/3 + 1/4)/1.4236 = 1.4634$, and $\sum w(x - \bar x_w)^2 = 39/41 = 0.9512$, so the variance (in the units where $\sigma^2 = 1$ for the scale factor) is $41/39 = 1.0513$. The gain: $1.66/1.0513 = 1.579$, so OLS has about 58 percent more variance.

> **Solution 7.16**
>
> (a) OLS with robust standard errors: a large sample, no theory for $g$, and robust errors are valid whatever the pattern. (b) Averages over districts of very different size: the variance of an average falls with enrolment, so weight by enrolment (Section 7.3), possibly with robust standard errors as well since the individual-level variance may also vary. (c) Linear probability model: the variance $p(1-p)$ is known, so WLS with weights $1/(\hat p(1-\hat p))$ is feasible because the fitted values are inside $(0, 1)$; robust standard errors are the simple alternative. (d) Thirty observations in time order: robust standard errors are a large-sample device and this sample is small, but the larger issue is serial correlation, the subject of the next chapter; heteroskedasticity-robust errors alone would not address it.

> **Solution 7.17**
>
> (a) Treat the usual standard error as fixed at $0.4622$, the square root of its expected variance (in a real sample it varies around that, so this is an approximation). The usual interval has half-width $1.96\cdot 0.4622$, which is $1.96\cdot 0.4622/0.5055 = 1.792$ true standard deviations. Coverage is $P(|Z| < 1.792) = 2\Phi(1.792) - 1 = 0.927$. The nominal 95 percent interval covers about 92.7 percent of the time. (b) The ratio of variances is $(0.5055/0.2900)^2 = 3.04$, so WLS has about a third of the variance of OLS.

## 7.12 Summary

When the error variance depends on the regressors, OLS remains unbiased and consistent, but its usual standard errors and the Gauss–Markov guarantee fail. For the slope in a simple regression the usual variance is correct on average exactly when the squared distance of the regressor from its mean is uncorrelated with the error variance (Theorem 7.2); in general it can be too small or too large. There are two remedies. If the variance has a known shape, weighted least squares, which divides every variable by $\sqrt{g_i}$, is the best linear unbiased estimator; if the shape must be estimated from the OLS residuals, feasible GLS has the same large-sample performance, provided the variance model is right and keeps variances positive. If you do not trust a model, keep OLS and replace the standard error by the robust one, built by putting the squared residuals into the formula of Theorem 7.1(b), with other regressors partialled out. The Breusch–Pagan and White tests regress squared residuals on the regressors (and their squares and products) and use an F-test or an LM statistic. The linear probability model has variance $p(1-p)$, so it is heteroskedastic whenever the regressors move the probability.

- OLS is unbiased and consistent under heteroskedasticity; the usual standard errors are in general not valid.
- WLS with weights $1/g_i$ is OLS on data divided by $\sqrt{g_i}$; it is BLUE when $g$ is known (Theorem 7.3). Group means should be weighted by group size.
- FGLS: OLS residuals, regress squared residuals on regressors (use an exponential form to keep variances positive), then reweight.
- Breusch–Pagan: F-test on $\hat\varepsilon^2$ against the regressors; White adds squares and interactions.
- Robust standard errors: $\sum\hat r_i^{\,2}\hat\varepsilon_i^{\,2}/(\sum\hat r_i^{\,2})^2$; coefficients unchanged.
- "Punt" with robust standard errors unless you believe a variance model.

## Sources

Course materials (MIT OpenCourseWare, 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum; https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/):

- Recitation notes, 20 April 2007, "More on FGLS and How to Test for Heteroskedasticity" (James Berry): the GLS and FGLS recipes, the positivity and "believe your model" cautions, the Breusch–Pagan and White tests, the "punt" with White standard errors, and the SAS ACOV and SPEC options. The numbers, derivations (Theorems 7.2 and 7.3 and their proofs) and all exercises are the author's.
- Recitation notes, 27 April 2007, "Serial Correlation": the remark that, "just as with heteroskedasticity", a GLS correction is only as good as the error model used (Section 7.4).
- Problem Set V (Krueger 1993 replication), task 5: regular and heteroscedasticity-consistent standard errors for Table II, columns 1 and 4. Exercise 11 is adapted from this task with invented numbers.
- Syllabus and Readings pages: Lecture 13a, "Heteroscedasticity, consequences of; weighted least squares; the linear probability model", with Lecture note 13a, Wooldridge (Chapters 8 and 12), Goldberger (Chapters 27 and 28), the Freeman and Castillo-Freeman chapter on the minimum wage in Puerto Rico and the Graddy paper on the Fulton Fish Market (the Readings page lists these together for Lectures 13a and 13b). The text of Lecture note 13a is not among the retained materials; Section 7.9 and the proofs here are the author's, and no result of the cited papers is quoted.

Author-supplied extensions, marked in the text: the logarithmic variance regression, the exact formula of Theorem 7.2, the discussion of which test to prefer, the HC1 correction, FGLS with robust standard errors, and the linear probability model derivation. All data are invented.
