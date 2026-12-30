## 10.1 When the number you have is not the number you want

Every regression in this course so far has quietly assumed that the numbers in the data set are the quantities in the model. If the model says earnings depend on *years of schooling*, we typed in years of schooling. But survey respondents misremember. A person who left university after three and a half years may say "four". Schooling as recorded by a census taker, an employer or a parent may differ from schooling as completed. The variable we observe is a noisy copy of the variable we care about.

Chapter 9 attacked one source of bias, omitted ability, with instruments. This chapter treats two further uses of the same machinery. The course's syllabus lists both as *time-permitting* topics at the end of the unit on instrumental variables: topic 14b, measurement error, and topic 14c, regression-discontinuity designs. The reading list pairs the first with a study of identical twins (Ashenfelter and Krueger, 1994) and the second with a study of class size in Israeli schools (Angrist and Lavy, 1999).

The two topics look unrelated, but they share a spine.

- **Measurement error** asks what happens when the regressor is observed with noise, and shows that a *second, independently noisy measurement* is an instrument that repairs the damage.
- **Regression discontinuity** asks what we can learn when a rule hands out a treatment according to whether a number crosses a threshold. People just either side of the threshold are almost identical, so the jump in outcomes at the threshold is a causal effect. When the rule is followed only imperfectly, the jump in the outcome divided by the jump in the treatment is an instrumental-variables (Wald) ratio, exactly as in Section 9.6.

A word on sources. The lecture notes for topics 14b and 14c are not in the retained course materials; only the syllabus and the reading list are. So the sequence here follows the topic list and the two named papers, but the derivations, the numbers and the exercises are the author's. All data in this chapter are invented for illustration; where a number is described as coming from a published study, the text says so.

## 10.2 Classical measurement error in a regressor

### The model

Suppose the true relationship is

$$
y = \alpha + \beta x^\ast + u ,
$$

where $x^\ast$ is the **true** value of the regressor (say, completed years of schooling), $y$ is the outcome (log earnings) and $u$ is an error with $\operatorname{Cov}(x^\ast, u) = 0$. If we could observe $x^\ast$, ordinary least squares would be consistent for $\beta$ (Chapter 3). We cannot. We observe

$$
x = x^\ast + e ,
$$

where $e$ is the **measurement error**. The **classical measurement-error assumptions** are:

- $E[e] = 0$: the errors are not systematically too high or too low.
- $e$ is uncorrelated with the true value: $\operatorname{Cov}(e, x^\ast) = 0$.
- $e$ is uncorrelated with the structural error: $\operatorname{Cov}(e, u) = 0$. The mistake in recording schooling has nothing to do with anything else that drives earnings.

Write $\sigma_T^2 = \operatorname{Var}(x^\ast)$ for the variance of the true regressor ("T" for true) and $\sigma_e^2 = \operatorname{Var}(e)$ for the variance of the noise. Since the two are uncorrelated, the observed regressor has variance $\operatorname{Var}(x) = \sigma_T^2 + \sigma_e^2$: noise always adds spread.

The **reliability ratio** is the share of the observed variance that is real signal:

$$
\lambda = \frac{\sigma_T^2}{\sigma_T^2 + \sigma_e^2} .
$$

It lies between 0 (pure noise) and 1 (no error). Social scientists often call it simply the *reliability* of the measure.

### Why regressing on the noisy copy fails

The analogy: you try to read the slope of a hillside through fogged glass. The fog blurs the horizontal position of every point, so a steep hill looks flatter than it is. The analogy fails in one respect: real fog would blur the heights too, but here only $x$ is blurred. That matters, because blur in $y$ alone would not flatten the slope at all (Section 10.3 makes this precise).

The key step is to see what the regression "sees". Substituting $x^\ast = x - e$ into the model gives

$$
y = \alpha + \beta x + (u - \beta e) .
$$

This looks like an ordinary regression of $y$ on the observed $x$, but its error term, $u - \beta e$, contains the measurement error $e$, and $x = x^\ast + e$ contains it too. So the regressor and the error are correlated. This is an endogeneity problem of exactly the kind studied in Chapter 9, created by noise instead of by omitted ability.

> **Theorem 10.1 (attenuation bias)**
>
> In the model $y = \alpha + \beta x^\ast + u$ with $x = x^\ast + e$, suppose $\operatorname{Cov}(x^\ast, u) = \operatorname{Cov}(e, x^\ast) = \operatorname{Cov}(e, u) = 0$ and $\sigma_T^2 + \sigma_e^2 > 0$. Then the OLS slope of $y$ on the observed $x$ satisfies $\operatorname*{plim}\hat\beta_{OLS} = \beta\,\sigma_T^2/(\sigma_T^2 + \sigma_e^2) = \lambda\beta$.
>
> The estimate is biased *towards zero* (attenuated) whenever $\sigma_e^2 > 0$ and $\beta \neq 0$.

**Proof.** By the argument of Chapter 3, the probability limit of the OLS slope is $\operatorname{Cov}(x, y)/\operatorname{Var}(x)$. Compute the numerator. Using $y = \alpha + \beta x^\ast + u$ and $x = x^\ast + e$, and the fact that adding a constant does not change a covariance,

$$
\operatorname{Cov}(x, y) = \operatorname{Cov}(x^\ast + e,\ \beta x^\ast + u) = \beta\operatorname{Var}(x^\ast) + \operatorname{Cov}(x^\ast, u) + \beta\operatorname{Cov}(e, x^\ast) + \operatorname{Cov}(e, u) .
$$

Three of the four terms are zero by assumption, leaving $\beta\sigma_T^2$. The denominator is $\operatorname{Var}(x) = \sigma_T^2 + \sigma_e^2$. Dividing gives $\beta\sigma_T^2/(\sigma_T^2 + \sigma_e^2) = \lambda\beta$. Since $0 \le \lambda < 1$ when $\sigma_e^2 > 0$, the limit $\lambda\beta$ lies between 0 and $\beta$ and, when $\beta \neq 0$, is smaller than $\beta$ in absolute value. (If $\sigma_T^2 > 0$ it is strictly between, so it keeps the sign of $\beta$; if the true regressor does not vary at all, $\lambda = 0$ and the limit is 0.) ∎

The same result can be written as a bias formula. From the rewritten model, $\operatorname{Cov}(x, u - \beta e) = -\beta\sigma_e^2$, so

$$
\operatorname*{plim}\hat\beta_{OLS} = \beta + \frac{\operatorname{Cov}(x, u - \beta e)}{\operatorname{Var}(x)} = \beta - \frac{\beta\sigma_e^2}{\sigma_T^2 + \sigma_e^2} = \beta\Big(1 - \frac{\sigma_e^2}{\sigma_T^2 + \sigma_e^2}\Big) = \lambda\beta ,
$$

which agrees with the theorem. The formula has the shape of every omitted-variables result in this course: the probability limit is the truth plus a covariance between regressor and error divided by the variance of the regressor.

> **Worked example 10.1: how much does noise in schooling shrink the return?**
>
> Suppose the true return is $\beta = 0.10$ log points per year, the true schooling has variance $\sigma_T^2 = 4$ (a standard deviation of 2 years) and the reporting error has variance $\sigma_e^2 = 1$.
>
> The observed variance is $4 + 1 = 5$, so the reliability ratio is $\lambda = 4/5 = 0.8$. OLS on the reported schooling converges to $0.10 \times 0.8 = 0.08$: a fifth of the return disappears.
>
> To check by moments: $\operatorname{Cov}(x, y) = \beta\sigma_T^2 = 0.10 \times 4 = 0.40$ and $\operatorname{Var}(x) = 5$, and $0.40/5 = 0.08$.
>
> Now suppose we somehow knew $\lambda = 0.8$ from a validation study. Then dividing the OLS estimate by it recovers $0.08/0.8 = 0.10$. That is the idea of a *reliability correction*; Section 10.5 shows how to get the same effect without knowing $\lambda$ in advance.
>
> The intercept is distorted too. Let $\alpha = 1$ and let the mean of true schooling be 12 years (errors have mean zero, so the observed mean is also 12). The fitted line passes through the sample means, so the intercept converges to $\bar y - 0.08\times 12$, and $\bar y$ converges to $1 + 0.10\times 12 = 2.2$. The intercept limit is $2.2 - 0.96 = 1.24$, larger than $\alpha = 1$: the flatter slope is compensated by a higher intercept.

The figure shows the mechanism in a picture. The cloud of true points $(x^\ast, y)$ is steeper than the cloud of noisy points $(x, y)$ because adding noise stretches the cloud horizontally while leaving the vertical spread untouched.

<!-- visual:f10-1 -->

Look at the two tilted ellipses. They hold the same $y$ values, but the noisy ellipse is wider. Its best-fit line (the regression of $y$ on $x$) is flatter, with slope 0.08 instead of 0.10.

### What the theorem does and does not say

- **Direction.** With one mismeasured regressor and classical errors, the bias is always towards zero. This is a strong and tidy result, but its scope is narrow: it holds for a *single* regressor and classical errors. Section 10.4 shows that with several regressors the other coefficients can be pushed either way.
- **Size.** The bias depends on the *ratio* of noise to signal, not on noise alone. The same absolute error ruins a regressor that varies little (everyone has 12 to 13 years of schooling) and barely harms one that varies a lot.
- **Sample size does not help.** This is a statement about the probability limit. A larger sample gives a more precise estimate of the wrong number $\lambda\beta$.
- **Non-classical errors.** If the error is correlated with the true value, the formula changes and the bias may even point away from zero. A familiar example: when everyone with 16 or more years of schooling is coded "16", the error is negatively correlated with the truth. The theorem does not cover this case, and a careful analysis must say which error structure is plausible.
- **Significance.** If $\beta = 0$ there is nothing to attenuate: the estimator is consistent for zero. So in this one-regressor model measurement error does not create a spurious relationship for the mismeasured variable, but it can hide a real one. With other regressors present it is worse: the controls become less effective, and a correctly measured control with no effect of its own can pick up a nonzero coefficient (Section 10.4).

## 10.3 Error in the dependent variable

What if the *outcome* is noisy? Suppose $y^\ast = \alpha + \beta x + u$ is the true outcome, but we observe $y = y^\ast + v$ with $E[v] = 0$ and $v$ uncorrelated with $x$ and $u$. Substituting,

$$
y = \alpha + \beta x + (u + v) .
$$

This is an ordinary regression with the composite error $u + v$, which is uncorrelated with $x$ because both pieces are. OLS is therefore **still consistent** for $\beta$. The only cost is precision: the error variance grows from $\sigma_u^2$ to $\sigma_u^2 + \sigma_v^2$, and standard errors grow with its square root.

A quick numerical sanity check: if $\sigma_u^2 = 0.25$ and the outcome error has $\sigma_v^2 = 0.15$, the composite variance is $0.40$ and standard errors are larger by the factor $\sqrt{0.40/0.25} \approx 1.26$. The estimate is no more biased, but it is noisier.

> **Key idea: where does noise hurt?**
>
> Noise in $y$ goes into the error term and costs precision. Noise in $x$ goes into *both* the regressor and the error term, so it makes them correlated and costs consistency. That asymmetry is why this chapter is about noisy regressors.

The proviso is that $v$ really is unrelated to $x$. If earnings are reported with an error that is larger for the highly educated (who may round more), then $v$ is correlated with $x$ and the argument fails.

## 10.4 With other regressors in the model: noise spreads

In practice we control for other variables, and Chapter 4 told us that controls remove omitted-variable bias. The bad news is that measurement error interacts with controls.

Take the model $y = \alpha + \beta_1 x^\ast + \beta_2 x_2 + u$, where $x_2$ is measured perfectly and correlated with $x^\ast$, and we observe $x = x^\ast + e$ with classical error. We also assume that the control is exogenous and unrelated to the noise: $\operatorname{Cov}(x_2, u) = 0$ and $\operatorname{Cov}(x_2, e) = 0$, along with $\operatorname{Cov}(x^\ast, u) = \operatorname{Cov}(e, x^\ast) = \operatorname{Cov}(e, u) = 0$ as before. (Think: $x^\ast$ is schooling and $x_2$ is a measure of family background.)

**Step 1: split the true regressor.** Project $x^\ast$ on $x_2$: write $x^\ast = \delta x_2 + r$ where $\delta = \operatorname{Cov}(x^\ast, x_2)/\operatorname{Var}(x_2)$ and $r$ is the part of $x^\ast$ that is uncorrelated with $x_2$. Then $\operatorname{Var}(r) = \sigma_T^2 - \operatorname{Cov}(x^\ast, x_2)^2/\operatorname{Var}(x_2)$.

**Step 2: the coefficient on $x$.** By the partialling-out interpretation of multiple regression from Chapter 4, the coefficient on $x$ equals the simple regression of $y$ on the part of $x$ that remains after removing $x_2$. Since $\operatorname{Cov}(e, x_2) = 0$, the coefficient from regressing $x$ on $x_2$ is $\operatorname{Cov}(x, x_2)/\operatorname{Var}(x_2) = \delta$, so removing $x_2$ from $x = \delta x_2 + r + e$ leaves $r + e$. The signal in it is $r$ and the noise is $e$. Now write the outcome as $y = \alpha + \beta_1 r + \big[(\beta_1\delta + \beta_2)x_2 + u\big]$. The bracket is uncorrelated with both $r$ and $e$ by the assumptions above, and $e$ is uncorrelated with $r = x^\ast - \delta x_2$ (because it is uncorrelated with $x^\ast$ and with $x_2$), so the bracket plays the role of the error $u$ in Theorem 10.1, with $r$ as the true regressor. The theorem then gives

$$
\operatorname*{plim}\hat\beta_1 = \beta_1\,\lambda_r, \qquad \lambda_r = \frac{\operatorname{Var}(r)}{\operatorname{Var}(r) + \sigma_e^2} .
$$

Because $\operatorname{Var}(r) \le \sigma_T^2$, we have $\lambda_r \le \lambda$. Controlling for a variable correlated with the true regressor *removes signal but not noise*, so reliability falls and attenuation worsens.

**Step 3: the coefficient on $x_2$.** The fitted equation $y \approx \hat\beta_1 x + \hat\beta_2 x_2$ has the same $x_2$-coefficient as regressing $y - \hat\beta_1 x$ on $x_2$. (This is just the least-squares normal equation for $x_2$: the residual $y - \hat\beta_1 x - \hat\beta_2 x_2$ must be uncorrelated with $x_2$.) Using $\operatorname{Cov}(y, x_2) = \beta_1\delta\operatorname{Var}(x_2) + \beta_2\operatorname{Var}(x_2)$ and $\operatorname{Cov}(x, x_2) = \delta\operatorname{Var}(x_2)$, dividing by $\operatorname{Var}(x_2)$:

$$
\operatorname*{plim}\hat\beta_2 = \beta_1\delta + \beta_2 - \operatorname*{plim}\hat\beta_1\,\delta = \beta_2 + (1 - \lambda_r)\,\beta_1\,\delta .
$$

The control $x_2$ absorbs part of the effect of the mismeasured regressor. If $\beta_1\delta > 0$ the coefficient on the perfectly measured variable is pushed *up*, so we over-credit it.

> **Worked example 10.2: controlling for family background**
>
> Let $\sigma_T^2 = 4$, $\operatorname{Var}(x_2) = 1$, $\operatorname{Cov}(x^\ast, x_2) = 1.2$, $\sigma_e^2 = 1$, $\beta_1 = 0.10$ and $\beta_2 = 0.05$.
>
> Step 1: $\delta = 1.2/1 = 1.2$ and $\operatorname{Var}(r) = 4 - 1.2^2/1 = 2.56$.
>
> Step 2: $\lambda_r = 2.56/(2.56 + 1) = 0.7191$, compared with $\lambda = 0.8$ with no control. So $\operatorname*{plim}\hat\beta_1 = 0.10 \times 0.7191 = 0.0719$.
>
> Step 3: $\operatorname*{plim}\hat\beta_2 = 0.05 + (1 - 0.7191)\times 0.10\times 1.2 = 0.05 + 0.0337 = 0.0837$, well above the true 0.05.
>
> Check by solving the population normal equations. The moment matrix of $(x, x_2)$ is $\begin{bmatrix}5 & 1.2\\ 1.2 & 1\end{bmatrix}$ and the covariances with $y$ are $(0.10\times 4 + 0.05\times 1.2,\ 0.10\times 1.2 + 0.05\times 1) = (0.46, 0.17)$. Solving gives $(0.0719, 0.0837)$, as claimed.

The lesson is a warning in the spirit of Chapter 9's discussion of proxies: adding a control for a mismeasured variable does not "fix" it. The coefficient on the control carries part of the mismeasured effect.

## 10.5 The repair: a second measurement as an instrument

### The idea

We need something correlated with the true $x^\ast$ but not with the error in our measurement. A **second, independent measurement** of the same quantity does both jobs. Suppose we have two reports

$$
x_1 = x^\ast + e_1, \qquad x_2 = x^\ast + e_2 ,
$$

where $e_1$ and $e_2$ are classical errors, uncorrelated with $x^\ast$ and $u$ and, crucially, **uncorrelated with each other**. (Examples: a person's own report of schooling and the report of their sibling; a worker's answer and the employer's record.) Use $x_2$ as an instrument for $x_1$. From here on the subscripts label the two reports: $x_2$ is the second measurement of $x^\ast$, not the control of Section 10.4.

> **Theorem 10.2 (second report as instrument)**
>
> Under the assumptions above and $\sigma_T^2 > 0$, the IV estimator that uses $x_2$ as the instrument for $x_1$ is consistent: $\hat\beta_{IV} = \sum_i (x_{2i} - \bar x_2)(y_i - \bar y)\big/\sum_i (x_{2i} - \bar x_2)(x_{1i} - \bar x_1)$ converges in probability to $\beta$.

**Proof.** Both conditions of Chapter 9 hold.

*Relevance.* $\operatorname{Cov}(x_2, x_1) = \operatorname{Cov}(x^\ast + e_2,\ x^\ast + e_1) = \sigma_T^2 + \operatorname{Cov}(x^\ast, e_1) + \operatorname{Cov}(e_2, x^\ast) + \operatorname{Cov}(e_2, e_1) = \sigma_T^2$, which is nonzero.

*Exogeneity.* In the rewritten model $y = \alpha + \beta x_1 + (u - \beta e_1)$, the structural error is $u - \beta e_1$ and $\operatorname{Cov}(x_2, u - \beta e_1) = \operatorname{Cov}(x^\ast, u) + \operatorname{Cov}(e_2, u) - \beta\operatorname{Cov}(x^\ast, e_1) - \beta\operatorname{Cov}(e_2, e_1) = 0$.

Theorem 9.1 then gives consistency. In the population, $\operatorname{Cov}(x_2, y)/\operatorname{Cov}(x_2, x_1) = \beta\sigma_T^2/\sigma_T^2 = \beta$. ∎

The instrument is *not* "good" because it is unrelated to $x_1$; it is good because it is related to $x_1$ only through the thing they both measure. The error in the instrument is harmless; the error in the regressor is neutralised. In the language of Chapter 9, the exclusion restriction is "the noise in my report does not appear in the other report".

> **Worked example 10.3: IV with a second report**
>
> Let $\sigma_T^2 = 4$, $\sigma_{e_1}^2 = 1$, $\sigma_{e_2}^2 = 1.5$ and $\beta = 0.10$. Then $\operatorname{Var}(x_1) = 5$, $\operatorname{Var}(x_2) = 5.5$ and $\operatorname{Cov}(x_1, x_2) = 4$. The covariances with $y$ are $\operatorname{Cov}(x_1, y) = \operatorname{Cov}(x_2, y) = \beta\sigma_T^2 = 0.40$.
>
> OLS of $y$ on $x_1$: $0.40/5 = 0.08$ (attenuated). IV with $x_2$: $0.40/4 = 0.10$, the truth.
>
> A by-product: regressing $x_2$ on $x_1$ gives slope $\operatorname{Cov}(x_1, x_2)/\operatorname{Var}(x_1) = 4/5 = 0.8$, which is exactly the reliability $\lambda_1$ of $x_1$. So the second report also *measures the reliability*, and OLS divided by it, $0.08/0.8 = 0.10$, equals the IV estimate. In the population the two routes give the same answer. In a sample they are different calculations: OLS divided by the estimated reliability is $\operatorname{Cov}(x_1, y)/\operatorname{Cov}(x_1, x_2)$, which is IV with the roles of the two reports swapped, and it generally differs from the IV estimate by sampling noise (Exercise 5 shows this).

### How the repair can fail

If the two errors are correlated, with $\operatorname{Cov}(e_1, e_2) = c$, the denominator becomes $\sigma_T^2 + c$ and the numerator is unchanged, so

$$
\operatorname*{plim}\hat\beta_{IV} = \beta\,\frac{\sigma_T^2}{\sigma_T^2 + c} .
$$

With $\sigma_T^2 = 4$ and $c = 0.5$ the limit is $0.10\times 4/4.5 = 0.0889$: the bias, $-0.0111$, is about half that of OLS with $\sigma_{e_1}^2 = 1$ (limit 0.08, bias $-0.02$), but it is not removed. In the schooling example, if a person and the sibling reporting on them both inflate that person's schooling in the same way (say, because the family tells a flattering story), the independence assumption fails. The instrument's validity is an assumption about the *process that generates errors*, and it cannot be tested from the data alone.

Two other remarks. First, if the first-stage covariance is small (very noisy or nearly constant true variable) the IV estimator is imprecise, which is the weak-instrument problem of Chapter 9. Second, the two problems strike together: when $\sigma_T^2$ is small compared with the noise, OLS is badly attenuated, but the first-stage covariance $\sigma_T^2$ is also small, so IV, though still consistent, is imprecise.

The interactive below lets you change the three variances and the error covariance, and watch the OLS and IV estimates in repeated samples.

<!-- visual:i10-1 -->

Try raising the noise in $x_1$ and notice that OLS slides toward zero while IV stays centred on the truth but spreads out. Then raise the error correlation $c$ and see IV drift towards the OLS value.

## 10.6 Twins: removing the family and fighting the noise

### The design

The reading paired with topic 14b is Ashenfelter and Krueger's study of the economic return to schooling using identical twins. The idea (which we describe in general terms, using the title and the logic of the design, because the paper itself is not in the retained materials) combines two tools.

**Removing the family.** Ability bias (Chapter 9) comes from things that make people both more schooled and better paid. Many of these are shared within a family: parents' values, neighbourhood, genes. Identical twins share all of them. Write the log wage of twin $j$ in family $i$ as

$$
y_{ij} = \alpha + \rho S^\ast_{ij} + F_i + u_{ij} ,\qquad j = 1, 2 ,
$$

where $S^\ast_{ij}$ is true schooling, $F_i$ is a family effect common to both twins (possibly correlated with schooling) and $u_{ij}$ is an individual error. Subtract twin 2 from twin 1: the family effect cancels,

$$
\Delta y_i = y_{i1} - y_{i2} = \rho\,\Delta S^\ast_i + \Delta u_i ,\qquad \Delta S^\ast_i = S^\ast_{i1} - S^\ast_{i2} .
$$

This is **first differencing within pairs**. The differenced regression is free of ability bias to the extent that $F_i$ captures it, that is, provided the difference in individual errors $\Delta u_i$ is uncorrelated with the difference in schooling $\Delta S^\ast_i$.

**The price: noise.** Twins are alike in schooling too, so the *true* difference $\Delta S^\ast$ has little variance, while reporting errors in the two twins add up. A small signal buried in doubled noise is the worst case for attenuation. Formally, let each twin's schooling have variance $\sigma_T^2$ and let the true schooling of the two twins have correlation $r_T$. Then

$$
\operatorname{Var}(\Delta S^\ast) = 2\sigma_T^2(1 - r_T), \qquad \operatorname{Var}(\Delta e) = 2\sigma_e^2 ,
$$

assuming the two twins' errors are independent. The reliability of the differenced variable is

$$
\lambda_\Delta = \frac{2\sigma_T^2(1 - r_T)}{2\sigma_T^2(1 - r_T) + 2\sigma_e^2} .
$$

> **Worked example 10.4: twins make the attenuation worse, and a sibling's report fixes it**
>
> Take $\sigma_T^2 = 4$, $r_T = 0.9$, $\sigma_e^2 = 0.3$ and a true return $\rho = 0.09$.
>
> In a cross-section of individuals the reliability is $\lambda = 4/4.3 = 0.9302$. Setting the family effect aside for a moment (suppose $F_i$ were uncorrelated with schooling, so that only the noise biases OLS), OLS would give $0.09\times 0.9302 = 0.0837$, a mild attenuation. In reality a family effect correlated with schooling adds an ability bias (usually thought to be upward) to this cross-section number, which is why we difference.
>
> In differences, $\operatorname{Var}(\Delta S^\ast) = 2\times 4\times 0.1 = 0.8$ and $\operatorname{Var}(\Delta e) = 0.6$. Reliability falls to $\lambda_\Delta = 0.8/1.4 = 0.5714$, and OLS on the differences gives $0.09\times 0.5714 = 0.0514$. By removing the family bias we have thrown away $1 - 0.5714 \approx 43$ percent of the effect, close to half.
>
> The repair uses a second report. Let $\Delta S^A$ be the difference in the twins' *own* reports and let $\Delta S^B$ be the difference in each twin's *sibling's* report of their schooling. Own-report and sibling-report errors are independent, so the covariance $\operatorname{Cov}(\Delta S^A, \Delta S^B) = \operatorname{Var}(\Delta S^\ast) = 0.8$ and $\operatorname{Cov}(\Delta y, \Delta S^B) = \rho\times 0.8 = 0.072$. The IV estimate is $0.072/0.8 = 0.09$, the truth. Meanwhile OLS has $\operatorname{Cov}(\Delta y, \Delta S^A) = 0.072$ over $\operatorname{Var}(\Delta S^A) = 1.4$, which is $0.0514$.

<!-- visual:f10-2 -->

The bars show the reliability in each design. Notice that differencing, which cures ability bias, makes the noise problem much worse, and that the IV step restores consistency at the price of a larger standard error.

### What the design assumes

- Identical twins have the same $F_i$. Even if they do, twins who choose *different* amounts of schooling may differ in unobserved ways (a twin who studies more may be more motivated), which is an ability bias inside the pair.
- Measurement errors are independent across the two reports. Note what matters after differencing: an error common to every report in the family (everyone inflates the family's schooling by the same amount) cancels in $\Delta S^A$ and $\Delta S^B$ and does no harm. The damage comes from errors that are shared by the two reports *about the same twin* (for example, both twins believe twin 1 finished a degree she did not). Then the errors in $\Delta S^A$ and $\Delta S^B$ are positively correlated, and the IV estimate is attenuated as in Section 10.5.
- Twins willing to take part in a survey may not be a random sample of the population.
- The estimated return is the return for differences in schooling *between twins*, which is a limited and perhaps unrepresentative variation.

The paper's own estimates are not in the retained materials, so none are quoted here. What matters for this chapter is the structure of the argument: differencing removes one bias and aggravates another, and an instrument built from a second report removes the second.

## 10.7 Regression-discontinuity designs

### The problem

Many treatments are handed out by a rule that depends on a number: a scholarship goes to students whose entrance score is at least 60; a remedial class goes to children below a reading threshold; a school gets an extra teacher when enrolment crosses a limit. Comparing treated and untreated people overall is hopeless, since high scorers differ from low scorers in many ways. But look just around the threshold. A student who scored 59.9 and one who scored 60.1 are, in every way except luck on one exam, the same. If outcomes jump at 60, something happened at 60, and what happened is the treatment.

That is the **regression-discontinuity (RD) design**. The analogy is a natural experiment run by an arbitrary cut-off. The analogy fails when people can steer themselves across the cut-off, or when other things also change at it.

### Definition and notation

- $x$ is the **running variable** (also called the forcing or assignment variable), for example the entrance score. It is observed.
- $c$ is the **cutoff**, the threshold. We assume it is known. (This $c$ has nothing to do with the error covariance $c$ of Section 10.5; both uses are standard.)
- $D$ is the treatment indicator. In a **sharp** design the rule is followed exactly: $D = 1$ if $x \ge c$ and $D = 0$ if $x < c$.
- Each person has two **potential outcomes**: $y_1$ if treated and $y_0$ if not. We observe $y = y_0 + D(y_1 - y_0)$, as in the earlier chapters on treatment effects.

The quantity of interest is the average treatment effect *at the threshold*,

$$
\tau = E[\,y_1 - y_0 \mid x = c\,] .
$$

> **Theorem 10.3 (identification in the sharp design)**
>
> Suppose there are people with values of $x$ arbitrarily close to $c$ on both sides (the running variable has positive density near $c$), and the conditional means $E[y_0 \mid x]$ and $E[y_1 \mid x]$ are continuous in $x$ at $c$. Then $\tau = \lim_{x \downarrow c} E[\,y \mid x\,] - \lim_{x \uparrow c} E[\,y \mid x\,]$.

**Proof.** For $x \ge c$ we have $D = 1$ so $E[y \mid x] = E[y_1 \mid x]$, and for $x < c$ we have $D = 0$ so $E[y \mid x] = E[y_0 \mid x]$. Taking limits from the right and left, and using continuity of $E[y_1 \mid x]$ and $E[y_0 \mid x]$ at $c$,

$$
\lim_{x \downarrow c} E[y \mid x] = E[y_1 \mid x = c], \qquad \lim_{x \uparrow c} E[y \mid x] = E[y_0 \mid x = c] .
$$

Subtracting gives $E[y_1 - y_0 \mid x = c] = \tau$. ∎

Read the proof as a statement about what is observed. Without the continuity assumption, the jump at $c$ would mix the treatment effect with a jump that $y_0$ would have had anyway. The assumption cannot be tested at $c$ (the untreated outcome to the right of $c$ is never observed), but it can be examined indirectly: other variables that are not affected by treatment, such as parents' income, should show no jump at $c$.

### Estimation: two lines that meet at the threshold

We do not observe the limits, only data. The standard estimator fits a line separately on each side of the cutoff, using only observations within a **bandwidth** $h$ of it, $c - h \le x \le c + h$, and takes the gap between the two fitted lines at $x = c$. Write the regression as

$$
y_i = a + \tau D_i + b\,(x_i - c) + g\,D_i(x_i - c) + \varepsilon_i .
$$

Centring $x$ at $c$ means that on the left of the cutoff the intercept is $a$ and on the right it is $a + \tau$. The interaction term $g$ lets the slope differ on the two sides. Fitting this equation by OLS is *identical* to fitting two separate lines, because the four parameters exactly describe two lines (Exercise 11 asks you to prove it), and $\hat\tau$ is the difference between the two intercepts.

**Why not use all the data and a single slope?** Because the line is only a local approximation to a curve. Data far from $c$, where the curvature of $E[y \mid x]$ matters, tilt the fitted line, so it becomes a poor approximation near $c$, which is exactly where we need it. **Why not make the bandwidth tiny?** Because then few observations are used and the estimate is noisy. The choice of $h$ trades **bias** (large $h$) against **variance** (small $h$), and a sensible analysis shows results for several bandwidths.

> **Worked example 10.5: a scholarship at a score of 60**
>
> A scholarship is awarded to applicants with entrance score $x \ge 60$. We record a later outcome $y$ (points on a first-year exam). Eight applicants fall in a window of $\pm 8$ points. Write $s = x - 60$.
>
> | $s$ | $-8$ | $-6$ | $-4$ | $-2$ | $0$ | $2$ | $4$ | $6$ |
> |---|---|---|---|---|---|---|---|---|
> | $D$ | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
> | $y$ | 18.2 | 18.9 | 19.0 | 19.7 | 25.0 | 25.9 | 26.4 | 27.5 |
>
> **Naive comparison.** The mean of $y$ for the treated is $26.2$ and for the untreated $18.95$, a gap of $7.25$. This overstates the effect, because the treated have higher scores and $y$ rises with $s$.
>
> **Left line.** Mean $s$ is $-5$, mean $y$ is $18.95$ and $\sum (s + 5)^2 = 9 + 1 + 1 + 9 = 20$. The cross-product is $(-3)(18.2) + (-1)(18.9) + (1)(19.0) + (3)(19.7) = 4.6$, so slope $4.6/20 = 0.23$. The intercept at $s = 0$ is $18.95 + 0.23\times 5 = 20.10$.
>
> **Right line.** Mean $s$ is $3$, mean $y$ is $26.2$ and $\sum(s - 3)^2 = 20$. The cross-product is $(-3)(25.0) + (-1)(25.9) + (1)(26.4) + (3)(27.5) = 8.0$, so slope $0.40$ and intercept $26.2 - 0.40\times 3 = 25.00$.
>
> **Estimate.** $\hat\tau = 25.00 - 20.10 = 4.90$ points. In the interaction form: $a = 20.10$, $\hat\tau = 4.90$, $b = 0.23$ and $g = 0.40 - 0.23 = 0.17$.
>
> The naive gap of 7.25 contained a trend component of $7.25 - 4.90 = 2.35$ points. A narrower window of the nearest two observations on each side, $s \in \{-4, -2\}$ and $\{0, 2\}$, gives slopes $0.35$ and $0.45$, intercepts $20.40$ and $25.00$, and $\hat\tau = 4.60$. The estimates differ by $0.3$, an honest reminder that this eight-person sample is tiny.

<!-- visual:f10-3 -->

In the figure, the two fitted lines are extended to the cutoff and the vertical gap between them is the estimate. Notice that the gap is smaller than the difference between the group means.

### Choosing the bandwidth: an experiment

The next interactive uses a noise-free population so that you see the pure bias from curvature. There is one observation at each whole-number score $s = -h, \dots, h$ (with $s = x - c$), the untreated mean curve is $20 + 0.4s + k s^2$ with a small curvature $k$, and the true jump is 5. When the curve bends and the bandwidth is wide, the straight-line fit is a poor approximation to each side near the cutoff and the estimate drifts from 5.

<!-- visual:i10-2 -->

At the default settings ($h = 10$, curvature 0.01) the estimate is 5.07; with $h = 5$ it is 5.04, with $h = 20$ it is 5.14 and with no curvature it is exactly 5.

### What can go wrong

- **Manipulation.** If people can nudge their score across the cutoff (a teacher "rounds up" a borderline mark), those just above the line differ from those just below. A symptom is a spike in the number of observations at the threshold. (Tests for this exist in the literature and are outside the retained course material.)
- **Other things change at $c$.** If the same threshold triggers two programmes, we measure their combined effect.
- **Local meaning.** $\tau$ is the effect for people near $c$. It says nothing certain about people far from the cutoff, and a policy of moving the cutoff would change the treatment of different people, whose effect may be different.
- **Functional form.** The estimate relies on the approximation of curves by lines. Looking at a plot of $y$ against $x$ is the first and most important check: a jump you cannot see in the plot is rarely convincing.

## 10.8 Fuzzy rules and Maimonides' rule

### When the rule is not followed exactly

In a **fuzzy** design the cutoff changes the *probability* of treatment but not from 0 to 1. A scholarship is offered at 60, but some eligible students decline and a few ineligible ones obtain one by appeal. Let $D$ be actual treatment and $Z = \mathbf{1}[x \ge c]$ the rule. Then the jump in outcomes at $c$ measures the *effect of the offer* (of being eligible), which is diluted by non-compliance. The remedy is exactly the Wald estimator of Chapter 9:

$$
\hat\tau_{fuzzy} = \frac{\text{jump in } E[y \mid x] \text{ at } c}{\text{jump in } E[D \mid x] \text{ at } c} .
$$

The numerator plays the role of the reduced form and the denominator that of the first stage. If the jump in $y$ at the cutoff is $1.8$ and the share treated jumps by $0.45$ (from, say, $0.10$ to $0.55$), the fuzzy estimate is $1.8/0.45 = 4.0$ per treated person. Fuzzy RD is therefore an IV design in which the instrument is the threshold rule, and the assumptions of Chapter 9 apply locally at $c$. *Relevance*: the share treated must actually jump, so the denominator is not zero. *Exclusion*: the only way crossing the cutoff moves outcomes is through treatment, and the potential-outcome means are continuous at $c$ as in Theorem 10.3. If the treatment effect is the same for everyone, the ratio then equals that effect. If effects differ across people, more is needed. The continuity condition must be strengthened (the mix of people by how they respond to the rule, and their average potential outcomes, must not jump at $c$), and one further assumption is required, *monotonicity*: crossing the cutoff never makes anyone *less* likely to be treated. Under these the ratio is the average effect for the people near $c$ whose treatment is switched on by crossing the cutoff (the "compliers"). Chapter 9 worked with a common effect, so this last interpretation goes slightly beyond it.

### Maimonides' rule

The reading paired with topic 14c is Angrist and Lavy (1999) on class size. In Israeli schools a rule attributed to the twelfth-century scholar Maimonides caps a class at 40 pupils: when enrolment in a grade exceeds 40, a second class is opened. We describe the logic in general terms, since the paper's text is not in the retained materials.

For a grade with enrolment $e$, the rule gives a predicted class size

$$
f(e) = \frac{e}{\,\operatorname{int}\!\big((e - 1)/40\big) + 1\,} ,
$$

where $\operatorname{int}$ means "round down to a whole number". The denominator is the number of classes the rule requires. (In this section $e$ is enrolment, following the usual notation for this rule; it is not the measurement error of Sections 10.2 to 10.6.)

| Enrolment $e$ | 20 | 40 | 41 | 60 | 80 | 81 | 120 | 121 | 160 | 161 |
|---|---|---|---|---|---|---|---|---|---|---|
| Classes required | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |
| Predicted size $f(e)$ | 20 | 40 | 20.5 | 30 | 40 | 27 | 40 | 30.25 | 40 | 32.2 |

Just after each multiple of 40 the predicted class size falls abruptly. At $e = 40$ a single class has 40 pupils; at $e = 41$ two classes share 41 pupils and each has $20.5$. At $e = 121$ it drops from 40 to $30.25$. In general at $e = 40k + 1$ the size falls from 40 to $(40k + 1)/(k + 1)$. Plotted against $e$ the rule is a sawtooth.

<!-- visual:f10-4 -->

This is a **fuzzy** RD (or IV) design because actual class size is not exactly $f(e)$: schools may open extra classes, and the enrolment the rule is applied to may differ from the enrolment the researcher records. The instrument for actual class size is the rule-predicted size. The first stage is "predicted size moves actual size", the reduced form is "predicted size moves scores", and the ratio is the effect of class size on scores.

There is a trap. Enrolment itself is related to test scores (large schools may be in richer or poorer areas), so predicted size is correlated with scores *through enrolment* even if class size has no effect. The design's strength is that it uses the **sudden jumps** in $f(e)$ at multiples of 40, which enrolment trends cannot produce. In practice one controls for smooth functions of enrolment and compares schools just above and below each multiple of 40.

> **Worked example 10.6: a Wald estimate from the sawtooth**
>
> Invented data. Group A has enrolments just below a multiple of 40: predicted size averages $39.0$, actual size $35.0$, mean test score $70.2$. Group B has enrolments just above: predicted size averages $21.0$, actual $25.0$, mean score $72.6$.
>
> First stage: $(25.0 - 35.0)/(21.0 - 39.0) = 0.5556$ pupils of actual size per pupil of predicted size. The rule works, but it is followed only partially, so this is a fuzzy case.
>
> Reduced form: $(72.6 - 70.2)/(21.0 - 39.0) = -0.1333$ points per predicted pupil.
>
> Wald estimate: $-0.1333/0.5556 = -0.24$ points per pupil, which equals the direct ratio $(72.6 - 70.2)/(25.0 - 35.0)$. Ten fewer pupils per class goes with $2.4$ more points.

Compare this with the Wald estimator in Section 9.6: the instrument is a yes-or-no variable (just above versus just below), and the estimate is the ratio of two mean differences.

## 10.9 Exercises

1. **(Computation)** True schooling has variance 9 and the reporting error has variance 3. A regression of log earnings on reported schooling gives a slope of 0.06 in a very large sample. Find the reliability ratio and the corrected estimate of the true return.
2. **(Concept)** (a) Log earnings are reported with a classical error of variance 0.15; the structural error has variance 0.25. Is the slope of earnings on schooling biased? By what factor do the standard errors grow? (b) Explain in one sentence why noise in the regressor is more damaging than noise in the outcome.
3. **(Computation)** In the model $y = 2 + 0.12\,x^\ast + u$ the mean of $x^\ast$ is 10 and the observed $x$ has classical measurement error with reliability 0.6. Find the probability limits of the OLS slope and intercept.
4. **(Computation)** Let $\operatorname{Var}(x^\ast) = 3$, $\operatorname{Var}(x_2) = 2$, $\operatorname{Cov}(x^\ast, x_2) = 1.2$, $\sigma_e^2 = 0.5$, $\beta_1 = 0.2$ and $\beta_2 = 0.1$. Find the probability limits of both OLS coefficients in the regression of $y$ on $x = x^\ast + e$ and $x_2$. Compare the reliability with and without the control.
5. **(Computation)** Six people report schooling twice. The data $(x_1, x_2, y)$ are $(10, 11, 2.0)$, $(12, 11, 2.3)$, $(12, 13, 2.4)$, $(14, 15, 2.7)$, $(16, 15, 2.8)$, $(13, 13, 2.5)$. Compute (a) the OLS slope of $y$ on $x_1$, (b) the IV slope using $x_2$ as instrument, and (c) the slope of $x_2$ on $x_1$. Interpret.
6. **(Application)** A person and their sibling each report the person's schooling, with $\sigma_T^2 = 4$, $\beta = 0.10$, each report's error uncorrelated with $x^\ast$ and $u$, and an error covariance $c = 0.5$ between the two reports caused by a shared family bias. Find the probability limit of the IV estimator (one report instrumenting the other) and its bias.
7. **(Computation)** For twins, $\sigma_T^2 = 5$, true-schooling correlation $r_T = 0.8$ and $\sigma_e^2 = 0.4$. Compute the reliability of schooling in levels and in differences, and explain the difference.
8. **(Computation)** In a twins sample, the differenced data give $\operatorname{Var}(\Delta S^A) = 1.1$, $\operatorname{Cov}(\Delta y, \Delta S^A) = 0.0528$ and $\operatorname{Cov}(\Delta S^A, \Delta S^B) = 0.66$, and $\operatorname{Cov}(\Delta y, \Delta S^B) = 0.0528$. Compute the OLS and IV estimates and the reliability of $\Delta S^A$.
9. **(Concept)** A university gives a prize to students whose average mark is at least 70. Which of these would threaten an RD analysis of the prize at 70? (a) Teachers round a 69.6 up to 70. (b) Students scoring just above 70 are on average better prepared than those just below. (c) A second scholarship starts at the same threshold. (d) Few students score above 95.
10. **(Computation)** An exam pass mark is 50 and $s = x - 50$. Untreated (below) observations are $(s, y)$: $(-8, 3.0)$, $(-6, 3.4)$, $(-4, 3.5)$, $(-2, 3.9)$; treated (at or above) are $(0, 5.0)$, $(2, 5.3)$, $(4, 5.9)$, $(6, 6.2)$. Estimate the sharp RD effect with separate lines and compare with the naive difference in means.
11. **(Proof)** Show that OLS on $y_i = a + \tau D_i + b\,s_i + g\,D_i s_i + \varepsilon_i$ gives the same $\hat\tau$ as fitting lines separately on each side of the cutoff and subtracting the intercepts.
12. **(Computation)** At a cutoff the average outcome jumps by 1.8 and the fraction treated jumps from 0.10 to 0.55. Find the fuzzy-RD estimate and say what it measures. What would a researcher wrongly conclude by using the outcome jump alone?
13. **(Computation)** Using Maimonides' rule $f(e) = e/(\operatorname{int}((e - 1)/40) + 1)$, find the predicted class size for enrolments 35, 79, 100, 121 and 161, and the size of the drop in predicted size when enrolment goes from 120 to 121.
14. **(Application)** Invented data. Schools just below a multiple of 40 have predicted size 33, actual size 31 and mean score 66.0. Schools just above have predicted size 20, actual size 22 and mean score 68.4. Find the first stage, the reduced form and the Wald estimate. Explain why we cannot simply regress scores on enrolment.
15. **(Concept)** For each question, pick the best tool among OLS with controls, a twin-difference IV, or an RD design, and state the key assumption. (a) A university gives remedial help to students with a diagnostic score below 40. (b) Survey reports of schooling are noisy and a sibling reported it too. (c) You have rich controls and no discontinuity.
16. **(Proof)** With one regressor and classical measurement error, let $b$ be the OLS slope of $y$ on $x$ and $b_r$ the OLS slope of $x$ on $y$. Show that, for $\beta > 0$, $\operatorname{plim} b \le \beta \le \operatorname{plim}(1/b_r)$. For $\sigma_T^2 = 4$, $\sigma_e^2 = 1$, $\beta = 0.10$ and $\sigma_u^2 = 0.05$ compute the bracket.

### Solutions

> **Solution 10.1**
>
> The reliability ratio is $\lambda = 9/(9 + 3) = 0.75$. Since the OLS slope converges to $\lambda\beta$, the true return is $\beta = 0.06/0.75 = 0.08$.

> **Solution 10.2**
>
> (a) No bias. The outcome error is absorbed into the composite error $u + v$, which is uncorrelated with the regressor. The composite variance is $0.25 + 0.15 = 0.40$ and standard errors grow by $\sqrt{0.40/0.25} = 1.265$, about 26 percent.
>
> (b) Error in the outcome only adds variance to the error term, whereas error in the regressor also makes the regressor correlated with the error term.

> **Solution 10.3**
>
> Slope: $0.6\times 0.12 = 0.072$. The intercept limit is $\bar y - 0.072\times 10$ with $\bar y \to 2 + 0.12\times 10 = 3.2$, so it is $3.2 - 0.72 = 2.48$. The slope is attenuated and the intercept is higher than the true 2.

> **Solution 10.4**
>
> $\delta = 1.2/2 = 0.6$ and $\operatorname{Var}(r) = 3 - 1.2^2/2 = 3 - 0.72 = 2.28$. The reliability with the control is $\lambda_r = 2.28/(2.28 + 0.5) = 0.8201$, compared with $3/3.5 = 0.8571$ without it. So $\operatorname*{plim}\hat\beta_1 = 0.2\times 0.8201 = 0.1640$.
>
> $\operatorname*{plim}\hat\beta_2 = 0.1 + (1 - 0.8201)\times 0.2\times 0.6 = 0.1 + 0.0216 = 0.1216$, above the true 0.1.
>
> Check with the normal equations: moments of $(x, x_2)$ are $\begin{bmatrix}3.5 & 1.2\\ 1.2 & 2\end{bmatrix}$ and covariances with $y$ are $(0.2\times 3 + 0.1\times 1.2,\ 0.2\times 1.2 + 0.1\times 2) = (0.72, 0.44)$; solving gives $(0.1640, 0.1216)$.

> **Solution 10.5**
>
> The means are $\bar x_1 = 12.833$, $\bar x_2 = 13$ and $\bar y = 2.45$. Deviations: $x_1$: $-2.833, -0.833, -0.833, 1.167, 3.167, 0.167$; $x_2$: $-2, -2, 0, 2, 2, 0$; $y$: $-0.45, -0.15, -0.05, 0.25, 0.35, 0.05$.
>
> Sums of squares and cross-products: $\sum (x_1 - \bar x_1)^2 = 20.833$; $\sum(x_1 - \bar x_1)(y - \bar y) = 2.85$; $\sum(x_2 - \bar x_2)(x_1 - \bar x_1) = 16$; $\sum (x_2 - \bar x_2)(y - \bar y) = 2.4$.
>
> (a) OLS: $2.85/20.833 = 0.1368$. (b) IV: $2.4/16 = 0.15$. (c) $16/20.833 = 0.768$.
>
> Interpretation: the slope of $x_2$ on $x_1$ estimates the reliability of $x_1$ at about 0.77. Correcting the OLS estimate by this reliability gives $0.1368/0.768 = 0.178$, a *different* number from the IV estimate of 0.15. The reason is that the corrected estimate is $\dfrac{\operatorname{Cov}(x_1, y)/\operatorname{Var}(x_1)}{\operatorname{Cov}(x_2, x_1)/\operatorname{Var}(x_1)} = \dfrac{\operatorname{Cov}(x_1, y)}{\operatorname{Cov}(x_1, x_2)} = 2.85/16$, which is the IV estimate that uses $x_1$ as instrument for $x_2$. The two IV estimates, 0.15 and 0.178, would agree in the population if the errors were independent; in a sample of six they differ by sampling noise.

> **Solution 10.6**
>
> $\operatorname*{plim}\hat\beta_{IV} = \beta\sigma_T^2/(\sigma_T^2 + c) = 0.10\times 4/4.5 = 0.0889$. The bias is $0.0889 - 0.10 = -0.0111$, so a shared family bias leaves a modest attenuation. The answer does not depend on the two error variances. (For comparison, if the regressor's error variance were $\sigma_e^2 = 1$, OLS on that report would give 0.08.)

> **Solution 10.7**
>
> Levels: $\lambda = 5/(5 + 0.4) = 0.9259$. Differences: $\operatorname{Var}(\Delta S^\ast) = 2\times 5\times 0.2 = 2.0$ and $\operatorname{Var}(\Delta e) = 0.8$, so $\lambda_\Delta = 2.0/2.8 = 0.7143$. Twins are alike in true schooling, which shrinks the signal in differences, while errors add, so the noise-to-signal ratio increases from $0.4/5 = 0.08$ to $0.8/2.0 = 0.4$.

> **Solution 10.8**
>
> OLS: $0.0528/1.1 = 0.048$. IV: $0.0528/0.66 = 0.08$. Reliability: $\operatorname{Cov}(\Delta S^A, \Delta S^B)/\operatorname{Var}(\Delta S^A) = 0.66/1.1 = 0.6$. Check: $0.048/0.6 = 0.08$, agreeing with the IV estimate.

> **Solution 10.9**
>
> (a) Threat: manipulation of the running variable, so those just above the cutoff are a selected group. (b) Threat if this holds *at the cutoff*: it is a jump in a pre-determined variable, a sign of sorting, and it makes continuity of $E[y_0 \mid x]$ implausible, since better preparation would raise outcomes even without the prize. A slope in preparation with $x$ is fine, as long as there is no jump at 70. (c) Threat: the jump would mix both programmes' effects. (d) Not a threat: few observations far from the cutoff do not matter for a local estimate.

> **Solution 10.10**
>
> Left: means $s = -5$, $y = 3.45$; cross-product $(-3)(3.0) + (-1)(3.4) + (1)(3.5) + (3)(3.9) = 2.8$ over $20$, slope $0.14$, intercept $3.45 + 0.14\times 5 = 4.15$.
>
> Right: means $s = 3$, $y = 5.6$; cross-product $(-3)(5.0) + (-1)(5.3) + (1)(5.9) + (3)(6.2) = 4.2$ over 20, slope $0.21$, intercept $5.6 - 0.21\times 3 = 4.97$.
>
> Estimate: $\hat\tau = 4.97 - 4.15 = 0.82$. The naive difference is $5.6 - 3.45 = 2.15$, which overstates the effect by a factor of about 2.6.

> **Solution 10.11**
>
> The sum of squared residuals is $\sum_{D_i = 0}(y_i - a - b s_i)^2 + \sum_{D_i = 1}(y_i - (a + \tau) - (b + g)s_i)^2$. Define $a_L = a$, $b_L = b$, $a_R = a + \tau$ and $b_R = b + g$. The map from $(a, \tau, b, g)$ to $(a_L, b_L, a_R, b_R)$ is linear and invertible (inverse $\tau = a_R - a_L$, $g = b_R - b_L$), so minimising over one set of parameters is the same as minimising over the other. In the new parameters the sum of squares is the left-side sum, depending only on $(a_L, b_L)$, plus the right-side sum, depending only on $(a_R, b_R)$. Each part is minimised separately, and it is the ordinary least-squares problem for that side. Hence the minimising $a_L, a_R$ are the separate intercepts at $s = 0$, and $\hat\tau = \hat a_R - \hat a_L$. Example 10.5 confirms it: $a = 20.10$, $\hat\tau = 4.90$, $b = 0.23$ and $g = 0.17$.

> **Solution 10.12**
>
> Estimate: $1.8/(0.55 - 0.10) = 1.8/0.45 = 4.0$, the average effect of treatment near the cutoff (if the effect is the same for everyone) or, under the monotonicity assumption of Section 10.8, the average effect for those whose treatment status is switched on by crossing the cutoff. Using the outcome jump alone gives $1.8$, which is the effect of being *offered* treatment; this understates the effect of treatment itself because crossing the cutoff switches only 45 percent of people into treatment.

> **Solution 10.13**
>
> $f(35) = 35/1 = 35$. $f(79) = 79/2 = 39.5$ since $\operatorname{int}(78/40) = 1$. $f(100) = 100/3 = 33.33$ since $\operatorname{int}(99/40) = 2$. $f(121) = 121/4 = 30.25$ since $\operatorname{int}(120/40) = 3$. $f(161) = 161/5 = 32.2$.
>
> From 120 to 121 predicted size moves from $120/3 = 40$ to $30.25$, a drop of $9.75$ pupils.

> **Solution 10.14**
>
> First stage: $(22 - 31)/(20 - 33) = (-9)/(-13) = 0.6923$. Reduced form: $(68.4 - 66.0)/(20 - 33) = 2.4/(-13) = -0.1846$. Wald: $-0.1846/0.6923 = -0.2667$ points per pupil, which equals $2.4/(22 - 31)$.
>
> Enrolment itself is related to scores (larger schools may be in different neighbourhoods), so a regression of scores on enrolment would mix the class-size effect with the school-size effect. The design uses only the *jumps* of the rule at multiples of 40, where enrolment is almost the same on both sides.

> **Solution 10.15**
>
> (a) RD design; key assumption: continuity of potential outcomes at 40, with no manipulation of the diagnostic score. (b) IV with the sibling's report (or any second report) as instrument for the own report, combined with differencing within pairs if the sample consists of twins; key assumption: the errors in the two reports are independent (and, for the twin difference, that the family effect is common to both twins). (c) OLS with controls; key assumption: selection on observables, meaning no omitted variables after controlling. None of the three is free of assumptions; each trades a different assumption for credibility.

> **Solution 10.16**
>
> We have $b \to \lambda\beta \le \beta$ by Theorem 10.1. For the reverse regression, $\operatorname{plim} b_r = \operatorname{Cov}(x, y)/\operatorname{Var}(y) = \beta\sigma_T^2/(\beta^2\sigma_T^2 + \sigma_u^2)$, so $1/\operatorname{plim} b_r = (\beta^2\sigma_T^2 + \sigma_u^2)/(\beta\sigma_T^2) = \beta + \sigma_u^2/(\beta\sigma_T^2) \ge \beta$.
>
> Hence $\operatorname{plim} b \le \beta \le \operatorname{plim}(1/b_r)$.
>
> Numerically $\operatorname{Var}(y) = 0.01\times 4 + 0.05 = 0.09$, $\operatorname{plim} b = 0.08$ and $\operatorname{plim}(1/b_r) = 0.09/0.40 = 0.225$. The bracket is $[0.08, 0.225]$: it contains $\beta = 0.10$ but is wide, so it is more useful as a bound than as an estimate.

## 10.10 Summary

Noisy regressors and sharp rules are the two situations in which the quality of the *variation* in the data, not only its quantity, decides whether a regression answers a causal question.

- Classical measurement error in a regressor attenuates OLS: $\operatorname*{plim}\hat\beta = \lambda\beta$ with reliability $\lambda = \sigma_T^2/(\sigma_T^2 + \sigma_e^2)$. Noise in the outcome only costs precision.
- Controls make things worse for the mismeasured variable (reliability falls to $\lambda_r$) and push the bias onto other coefficients: $\operatorname*{plim}\hat\beta_2 = \beta_2 + (1 - \lambda_r)\beta_1\delta$.
- A second measurement with independent error is a valid instrument; with error covariance $c$ the IV limit is $\beta\sigma_T^2/(\sigma_T^2 + c)$.
- Twin differencing removes shared family effects but cuts reliability, because the true difference has small variance and noise doubles; the sibling's report as instrument repairs it.
- In a sharp RD design, $\tau$ is the jump in $E[y \mid x]$ at the cutoff, identified by continuity of the potential-outcome means. Estimate with a line on each side within a bandwidth; narrower is less biased and noisier.
- A fuzzy RD is IV: the jump in the outcome divided by the jump in treatment. Maimonides' rule gives a sawtooth in predicted class size that serves as an instrument.

## Sources

Course: MIT OpenCourseWare 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum, [course home page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/).

- Syllabus and Readings pages: unit F, "Instrumental variables, simultaneous equations models, measurement error", topics 14b "Measurement error (time-permitting)" and 14c "Regression-discontinuity designs (time-permitting)"; lecture note 14b "IV and measurement error" paired with O. Ashenfelter and A. Krueger, "Estimates of the Economic Returns to Schooling from a New Sample of Twins", *American Economic Review* 84 (1994), and lecture note 14c "Regression-discontinuity" paired with J. Angrist and V. Lavy, "Using Maimonides' Rule to Estimate the Effect of Class Size on Scholastic Achievement", *Quarterly Journal of Economics* 114 (1999). The text of these lecture notes and of the two papers was not in the retained materials, so the chapter follows the topic list and the paper titles. The setting of the twins study and the logic of Maimonides' rule are described in general terms, and no results are quoted from the papers.
- Chapters 3, 4 and 9 of this book supply the OLS probability limits, partialling out and IV theory used here.

Supplementary, outside the course: the classical errors-in-variables model and the reliability ratio are standard textbook material (for example in Wooldridge, *Introductory Econometrics*, on measurement error); the identification of regression-discontinuity effects from continuity of potential-outcome means, for sharp and fuzzy designs, is formalised in Hahn, Todd and van der Klaauw, *Econometrica* 69 (2001). Beyond the course: all theorems' proofs, the interaction-form equivalence, the multiple-regressor result, the reverse-regression bracket, the Maimonides table, and every number and data set in the worked examples and exercises are the author's.
