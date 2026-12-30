## 5.1 Does the answer depend on who you ask?

A regression of log wages on schooling returns one number: the average percentage gain from one more year of school. But the people behind that number differ. Women and men have different work histories. Workers in unions and workers outside them are paid under different rules. Black, White and Asian workers face different labour markets. If the return to schooling, or the effect of using a computer at work, is not the same in every group, then a single coefficient is a blend, and a policy built on the blend may fit nobody.

This chapter gives you the two tools economists use to let a regression answer *differently for different groups*, and the one tool that tells you whether the differences are real or noise.

- A **dummy variable** lets the *level* of the outcome differ between groups.
- An **interaction** (a dummy multiplied by another regressor) lets the *slope* differ between groups.
- An **F-test** asks, for several coefficients at once, whether the data can tell the differences from zero.

We follow the order of Lecture 12a of 14.32 (Angrist, MIT, Spring 2007), "Dummy variables and interactions; testing linear restrictions using F-tests". The retained course materials contain no text of the lecture notes themselves, so the exposition follows the lecture title and, in detail, two problem sets that apply the ideas: Problem Set IV, which uses the March 1992 Current Population Survey (CPS) to ask whether the experience profile of wages is the same for men and women and whether the return to schooling is the same across races, and Problem Set V, which asks you to replicate Alan Krueger's 1993 paper on computer use and the wage structure and then to let its effects differ by union status and by race. Chapter 4 supplied the machinery of multivariate regression (the anatomy formula, the omitted variables formula, $s^2$, standard errors); Chapter 3 supplied the identities $\mathrm{SST}=\mathrm{SSE}+\mathrm{SSR}$ and $R^2$. Here they are put to work.

One warning about data. The CPS extracts of the course are not reproduced in this book. Wherever you see regression output below, it comes either from a small hand-sized data set built for this chapter or from a clearly labelled *simulation* with known true coefficients. None of it is Krueger's data or the course's data, and none of it should be read as an empirical finding about the US labour market.

## 5.2 Dummy variables: shifting the level

### The problem and the idea

Suppose you want to compare log wages of White, Black and Other workers while holding schooling and experience fixed. Race is a category, not a number, so you cannot put "race = 1, 2, 3, 4, 5" into a regression as if the code were a quantity: the code for Asian (4) is not "four times" the code for White (1). Problem Set IV's data set does code race that way (1 = White, 2 = Black, 3 = American Indian, 4 = Asian or Pacific Islander, 5 = Other), so the first step is to turn the code into indicators.

A **dummy variable** (also called an indicator or binary variable) for a group $g$ is

$$
D_{gi} = \begin{cases} 1 & \text{if person } i \text{ is in group } g,\\ 0 & \text{otherwise.}\end{cases}
$$

The analogy is a light switch: the dummy switches a group's own adjustment on or off. Where it breaks: a dummy has only two states, so the adjustment it carries is a single number added to everyone in the group, nothing more. If the group's wages also respond differently to experience, one switch is not enough. That is what interactions are for (Section 5.3).

### Regression on dummies reproduces group means

Chapter 3 showed that regressing $Y$ on one dummy gives the difference in sample means. The same is true with several groups, and it is worth proving, because it tells you exactly what the coefficients mean.

> **Theorem 5.1 (regression on a full set of group dummies)**
>
> Divide the sample into $G$ groups, each containing at least one observation, and let $\bar Y_g$ be the sample mean of $Y$ in group $g$. Regress $Y$ on a constant and on the dummies $D_2, \ldots, D_G$ (group 1 is the **base group**, or reference group). Then $\hat\alpha = \bar Y_1$, $\hat\gamma_g = \bar Y_g - \bar Y_1$ for $g = 2, \ldots, G$, every fitted value equals its own group's mean, and $\mathrm{SSR} = \sum_{g}\sum_{i \in g}(Y_i - \bar Y_g)^2$, the total within-group variation.

**Proof.** The model is $Y_i = \alpha + \gamma_2D_{2i} + \cdots + \gamma_GD_{Gi} + \varepsilon_i$. A person in group 1 has all dummies equal to zero, so the model predicts $c_1 = \alpha$ for them; a person in group $g \geq 2$ has only $D_g = 1$, so the model predicts $c_g = \alpha + \gamma_g$. The map $(\alpha, \gamma_2, \ldots, \gamma_G) \mapsto (c_1, \ldots, c_G)$ is one-to-one (invert it with $\alpha = c_1$, $\gamma_g = c_g - c_1$), so minimising over the coefficients is the same as minimising over the free group-level predictions $c_1, \ldots, c_G$:

$$
\mathrm{SSR}(c_1, \ldots, c_G) = \sum_{g=1}^{G}\ \sum_{i \in g}(Y_i - c_g)^2 .
$$

Each $c_g$ appears in only one of the $G$ inner sums, so the sums can be minimised separately. The constant that minimises $\sum_{i \in g}(Y_i - c)^2$ is the sample mean: setting the derivative $-2\sum_{i\in g}(Y_i - c)$ to zero gives $c = \bar Y_g$. Hence $\hat c_g = \bar Y_g$, so $\hat\alpha = \bar Y_1$ and $\hat\gamma_g = \bar Y_g - \bar Y_1$. ∎

Two consequences matter in practice.

**The dummy variable trap.** You cannot include a constant *and* all $G$ dummies. The dummies add up to the constant column ($D_1 + \cdots + D_G = 1$ for everyone), so one regressor is an exact linear combination of the others, assumption A3 of Chapter 4 (no perfect collinearity) fails, and the coefficients are not uniquely defined. Software either drops one variable or stops. The remedies are equivalent: drop one dummy and keep the constant (the dropped group is the base group), or drop the constant and keep all $G$ dummies (then, if there are no other regressors, each coefficient is simply a group mean). For race coded in five categories, a "full set of race dummies" with a constant means four dummies. Problem Set IV uses that phrase; the phrase means one dummy per category except the base.

**The base group is a choice of language, not of substance.** Changing the base group changes the coefficients but not the fitted values, the residuals or the SSR, because the new coefficients are the same group means recombined. What a dummy coefficient means is always "relative to the base group". If someone says "the coefficient on Black is $-0.05$", the missing words are "compared with a White worker with the same other characteristics".

> **Worked example 5.1: three groups, one regression**
>
> Nine workers have these log hourly wages. White (4 workers): 3.0, 3.2, 3.4, 3.2. Black (3 workers): 2.9, 3.0, 3.1. Other (2 workers): 3.3, 3.5.
>
> *Group means.* $\bar Y_W = 12.8/4 = 3.2$, $\bar Y_B = 9.0/3 = 3.0$, $\bar Y_O = 6.8/2 = 3.4$.
>
> *Regression with White as base.* By Theorem 5.1, $\hat\alpha = 3.2$, $\hat\gamma_B = 3.0 - 3.2 = -0.2$, $\hat\gamma_O = 3.4 - 3.2 = +0.2$.
>
> *SSR.* White deviations from 3.2: $-0.2, 0, 0.2, 0$, squares sum to $0.08$. Black: $-0.1, 0, 0.1$, sum $0.02$. Other: $-0.1, 0.1$, sum $0.02$. So $\mathrm{SSR} = 0.12$, with $n - K - 1 = 9 - 2 - 1 = 6$ degrees of freedom, and $s^2 = 0.12/6 = 0.02$.
>
> *A standard error.* Means of two different groups are independent, each with variance $\sigma^2/n_g$ when every observation has error variance $\sigma^2$, so the variance of their difference is $\sigma^2(1/n_g + 1/n_1)$. Estimating $\sigma^2$ by the pooled $s^2$ gives $s^2(1/n_g + 1/n_1)$, which is exactly what regression reports for $\hat\gamma_g$ (Chapter 3, regression on a dummy). For Black: $\mathrm{se} = \sqrt{0.02(1/3 + 1/4)} = \sqrt{0.011667} \approx 0.1080$, so $t = -0.2/0.1080 \approx -1.85$. For Other: $\mathrm{se} = \sqrt{0.02(1/2 + 1/4)} = \sqrt{0.015} \approx 0.1225$ and $t \approx 1.63$. Neither is significant at 5 percent with 6 degrees of freedom (critical value 2.447).
>
> *Changing the base to Other.* The regression now gives $\hat\alpha = 3.4$, $\hat\gamma_W = -0.2$, $\hat\gamma_B = -0.4$. Same fitted values, same SSR of $0.12$. The Black coefficient went from $-0.2$ to $-0.4$ because it now measures the gap to a *different* group, and its standard error changed to $\sqrt{0.02(1/3 + 1/2)} \approx 0.1291$.
>
> *No constant, all three dummies.* The coefficients are the means 3.2, 3.0, 3.4 with standard errors $\sqrt{0.02/4} \approx 0.0707$, $\sqrt{0.02/3} \approx 0.0816$ and $\sqrt{0.02/2} = 0.1$.

The figure plots the nine workers and the three fits of this example, so you can see that the "regression" is just three horizontal segments at the group means.

<!-- visual:f5-1 -->

### Dummies alongside other regressors: parallel lines

The dummy comes into its own when other regressors are present. Let $X$ be potential experience, $D = 1$ for men and $0$ for women, and consider

$$
Y_i = \beta_0 + \beta_1X_i + \delta D_i + \varepsilon_i .
$$

For women ($D = 0$) the conditional mean is $\beta_0 + \beta_1X$; for men it is $(\beta_0 + \delta) + \beta_1X$. Two parallel lines, $\delta$ apart. So $\delta$ is the gap between a man and a woman *with the same experience*. By the anatomy formula of Chapter 4, $\hat\delta$ is the slope from regressing $Y$ on the part of $D$ that is not explained by $X$: it compares men and women only after removing the part of the sex difference that goes through experience. If men in the sample have more potential experience than women, part of the raw wage gap is attributed to experience and only the remainder to $\hat\delta$.

**Reading dummy coefficients when $Y$ is a log.** When $Y = \ln w$ and $\hat\delta = -0.15$, women earn $-0.15$ log points less, i.e. a wage ratio $e^{-0.15} = 0.861$, or about 13.9 percent lower, not exactly 15 percent. For small coefficients the log-point figure is a good approximation of the percentage; for large ones convert with $e^{\hat\delta} - 1$.

**Assumptions and limits.** Parallel lines is an *assumption*: it says that the sex gap is the same at every level of experience and that experience pays the same for both sexes. Nothing in least squares guarantees it. The next section removes it.

## 5.3 Interactions: letting slopes differ

### The model

To let the effect of experience differ by sex, multiply the dummy by the experience variable and add the product as a new regressor. Define the **interaction term** $D_iX_i$, equal to $X_i$ for men and to $0$ for women:

$$
Y_i = \beta_0 + \beta_1X_i + \delta D_i + \gamma\,D_iX_i + \varepsilon_i .
$$

Set $D = 0$: $E[Y \mid X, D = 0] = \beta_0 + \beta_1X$, a line with intercept $\beta_0$ and slope $\beta_1$ for women. Set $D = 1$: $E[Y \mid X, D = 1] = (\beta_0 + \delta) + (\beta_1 + \gamma)X$, a line with intercept $\beta_0 + \delta$ and slope $\beta_1 + \gamma$ for men. So every coefficient has a meaning:

- $\beta_0, \beta_1$: intercept and slope of the base group (women).
- $\delta$: the gap between the two intercepts, that is, the gap *at $X = 0$*.
- $\gamma$: the *difference in slopes*: how much more (or less) one extra year of experience is worth to men than to women.

The hypothesis "experience is rewarded equally" is $\gamma = 0$.

### The interacted model is separate regressions

How is the interacted regression different from running two separate regressions, one for each sex? It is not different at all, and the proof is short.

> **Theorem 5.2 (a fully interacted regression equals separate regressions)**
>
> Let $D$ be a dummy and suppose each of the two groups ($D = 0$ and $D = 1$) has at least two distinct values of $X$. In the regression of $Y$ on $1, X, D, DX$, the coefficients $(\hat\beta_0, \hat\beta_1)$ equal the OLS intercept and slope computed using only the observations with $D = 0$, and $(\hat\beta_0 + \hat\delta, \hat\beta_1 + \hat\gamma)$ equal the OLS intercept and slope computed using only the observations with $D = 1$. The SSR of the interacted regression is the sum of the SSRs of the two separate regressions.

**Proof.** Write $a_0 = \beta_0$, $b_0 = \beta_1$, $a_1 = \beta_0 + \delta$, $b_1 = \beta_1 + \gamma$. The map $(\beta_0, \beta_1, \delta, \gamma) \mapsto (a_0, b_0, a_1, b_1)$ is invertible ($\delta = a_1 - a_0$, $\gamma = b_1 - b_0$), so we may minimise over $(a_0, b_0, a_1, b_1)$ instead. For an observation with $D = 0$ the model predicts $a_0 + b_0X$, and for one with $D = 1$ it predicts $a_1 + b_1X$, so

$$
\mathrm{SSR} = \sum_{i:\,D_i = 0}(Y_i - a_0 - b_0X_i)^2 + \sum_{i:\,D_i = 1}(Y_i - a_1 - b_1X_i)^2 .
$$

The first sum contains only $(a_0, b_0)$ and the second only $(a_1, b_1)$, so they are minimised separately, and each is an ordinary bivariate least-squares problem on its own subsample, solvable when the subsample has two distinct $X$ values. ∎

So why bother with the single regression? Because it puts both groups in one model, which allows *tests* of differences (Section 5.5) and lets you impose some differences and not others, for instance a common slope but different intercepts (the parallel-lines model), or different slopes on experience but a common slope on schooling.

> **Worked example 5.2: experience profiles of two small groups**
>
> Ten workers. Women ($D = 0$) have experience $X = 2, 4, 6, 8, 10$ and log hourly wages $2.40, 2.46, 2.46, 2.56, 2.58$. Men ($D = 1$) have $X = 4, 6, 8, 10, 12$ and $2.66, 2.80, 2.84, 3.02, 3.10$. (Invented numbers of a plausible size.)
>
> *Women.* $\bar X = 6$, $\bar Y = 2.492$. Deviations of $X$: $-4, -2, 0, 2, 4$, so $S_{XX} = 40$. Deviations of $Y$: $-0.092, -0.032, -0.032, 0.068, 0.088$. Then $S_{XY} = 0.368 + 0.064 + 0 + 0.136 + 0.352 = 0.920$, slope $b_0 = 0.920/40 = 0.023$, intercept $a_0 = 2.492 - 0.023 \times 6 = 2.354$.
>
> *Men.* $\bar X = 8$, $\bar Y = 2.884$; $X$ deviations again $-4, -2, 0, 2, 4$ so $S_{XX} = 40$. $Y$ deviations: $-0.224, -0.084, -0.044, 0.136, 0.216$. $S_{XY} = 0.896 + 0.168 + 0 + 0.272 + 0.864 = 2.200$, slope $b_1 = 2.2/40 = 0.055$, intercept $a_1 = 2.884 - 0.055 \times 8 = 2.444$.
>
> *Interacted regression.* By Theorem 5.2: $\hat\beta_0 = 2.354$, $\hat\beta_1 = 0.023$, $\hat\delta = 2.444 - 2.354 = 0.090$, $\hat\gamma = 0.055 - 0.023 = 0.032$. A year of experience raises a man's log wage by 0.055 and a woman's by 0.023 in this made-up sample.
>
> *SSR.* Women: $S_{YY} = 0.02288$, explained part $S_{XY}^2/S_{XX} = 0.8464/40 = 0.02116$, so $\mathrm{SSR}_0 = 0.00172$. Men: $S_{YY} = 0.12432$, explained part $2.2^2/40 = 0.121$, so $\mathrm{SSR}_1 = 0.00332$. Interacted $\mathrm{SSR} = 0.00504$ with $n - K - 1 = 10 - 3 - 1 = 6$ degrees of freedom, so $s^2 = 0.00084$.
>
> *Standard error of $\hat\gamma$.* The two slopes come from independent subsamples with a common error variance, so $\operatorname{Var}(\hat b_1 - \hat b_0) = \sigma^2(1/S_{XX}^{(1)} + 1/S_{XX}^{(0)})$, estimated by $s^2(1/S_{XX}^{(1)} + 1/S_{XX}^{(0)}) = 0.00084 \times (1/40 + 1/40) = 0.000042$, giving $\mathrm{se}(\hat\gamma) = 0.00648$ and $t = 0.032/0.00648 \approx 4.94$. (This uses the pooled $s^2$ from the interacted regression, which is what the single regression reports.)

The figure draws the ten workers and the three candidate fits: the two separate lines of this example, and the single pooled line that ignores sex.

<!-- visual:f5-2 -->

Look at where the lines sit. The men's line starts a little above the women's at $X = 0$ (the gap $\hat\delta = 0.09$) and then pulls away; the gap at $X = 10$ is $0.09 + 0.32 = 0.41$. The pooled line is a compromise that fits neither group, and its SSR (0.2446) is nearly fifty times the interacted SSR (0.00504). The experiment below lets you move the two lines yourself.

<!-- visual:i5-1 -->

### Quadratic profiles with interactions

Problem Set IV asks for a *quadratic* experience profile, as in Chapter 4, and then for the profile to differ by sex. Nothing changes except that the experience terms now come in a pair, $X$ and $X^2$, and so do the interactions:

$$
\ln w_i = \beta_0 + \beta_1X_i + \beta_2X_i^2 + \delta M_i + \gamma_1M_iX_i + \gamma_2M_iX_i^2 + (\text{schooling and race terms}) + \varepsilon_i ,
$$

where $M_i = 1$ for a man. The slope of the profile with respect to experience is $\beta_1 + 2\beta_2X$ for women and $(\beta_1 + \gamma_1) + 2(\beta_2 + \gamma_2)X$ for men. The difference in profiles has *two* extra coefficients ($\gamma_1$, $\gamma_2$), which is why a single $t$ statistic cannot decide whether the profiles differ: the question involves two numbers at once. This is the job of the F-test in Section 5.5.

## 5.4 What happens to the dummy when slopes are allowed to differ

Problem Set IV asks a pointed question: when the effects of potential experience are allowed to differ by sex, what happens to the coefficient on the sex dummy, and what is going on? Take the data of Worked example 5.2 and compare the two regressions.

> **Worked example 5.3: the dummy before and after the interaction**
>
> *Parallel lines.* Regressing $Y$ on $1, X, D$ for the ten workers gives (by least squares, see Exercise 10 for the first-principles route) $\hat\beta_0 = 2.258$, $\hat\beta_1 = 0.039$, $\hat\delta = 0.314$, with $\mathrm{SSR} = 0.02552$. The men appear to earn $0.314$ log points more than women of the same experience.
>
> *Interacted.* Now $\hat\delta = 0.090$, and its standard error is $0.0494$ (versus $0.0405$ before), so it is about 1.8 standard errors from zero instead of 7.8.
>
> *Why.* In the interacted model $\hat\delta$ is the gap at $X = 0$, an experience level nobody in the sample has. The gap at any experience level $x$ is $\hat\delta + \hat\gamma x = 0.090 + 0.032x$. At $x = 7$, the average experience in the combined sample, it is $0.090 + 0.224 = 0.314$, exactly the dummy coefficient of the parallel-lines model. That this point is the overall mean is special to these data. In general (Exercise 10(c)) the parallel-lines coefficient equals the interacted gap at the point
>
> $x^* = \dfrac{S_{XX}^{(0)}\,\bar X_1 + S_{XX}^{(1)}\,\bar X_0}{S_{XX}^{(0)} + S_{XX}^{(1)}}$,
>
> a weighted average of the two groups' mean experience, where each group's mean is weighted by the *other* group's $S_{XX}$. Here $S_{XX}^{(0)} = S_{XX}^{(1)} = 40$, so $x^* = (6 + 8)/2 = 7$, which equals the overall mean only because the two groups also have the same size. When the groups differ in size or spread, $x^*$ can be far from the overall mean, and so can the two gaps.
>
> *Centering.* Re-estimate with $X' = X - 7$ in place of $X$. The slopes stay at $0.023$ and $0.032$, the SSR stays at $0.00504$, and the dummy coefficient becomes $0.314$, with standard error $0.0194$, so $t \approx 16.2$.

So nothing mysterious happened. Before the interaction, $\hat\delta$ was the gap at a point $x^*$ in the middle of the data, a summary of the gaps across the experience range. After it, $\hat\delta$ became the gap at the particular point $X = 0$, where the two lines are close together. The coefficient on a dummy that is interacted with $X$ means "the gap when $X = 0$", and whether that is interesting depends entirely on whether $X = 0$ is a meaningful point: here it is (a new entrant with no experience), but it lies outside the range of the data, so it is an extrapolation and is estimated imprecisely. The lines are $0.09$ apart where we have no data and $0.31$ apart in the middle of the data (from about $0.15$ at $X = 2$ to about $0.47$ at $X = 12$).

> **Key idea: a coefficient is only a "main effect" when the interaction is zero**
>
> In $Y = \beta_0 + \beta_1X + \delta D + \gamma DX + \varepsilon$, the gap between groups is $\delta + \gamma X$. The number $\delta$ alone is that gap at $X = 0$. To report a group gap that does not depend on an arbitrary origin, evaluate it at a meaningful value of $X$ (the mean, or a typical worker) or centre $X$ there before interacting. A sign change or a loss of significance in $\hat\delta$ after adding an interaction usually means the origin of $X$ is far from the data, not that the sex gap vanished.

## 5.5 Testing linear restrictions: the F-test

### Why one t-statistic is not enough

In the quadratic model of Section 5.3 the claim "men and women have the same experience profile" says that $\gamma_1 = 0$ *and* $\gamma_2 = 0$. You could look at the two $t$ statistics separately, but that is the wrong tool, for two reasons.

First, the error rates add up. If you test each coefficient at the 5 percent level and the two tests were independent, the chance that at least one falsely rejects a true null is $1 - 0.95^2 = 0.0975$, nearly 10 percent. Second, the tests are not independent. The regressors $M_iX_i$ and $M_iX_i^2$ are strongly correlated with each other (experience and experience squared move together), so their estimates are correlated: each can look individually insignificant while the pair is clearly significant, because the data can tell that *something* differs but cannot tell which of the two coefficients carries it. This is the multicollinearity effect of Chapter 4. Exercise 16(c) gives a numerical case, and Section 5.8 shows, in a simulated data set, individual and joint verdicts pointing in different directions.

We need a single test of a joint claim.

### The idea: how much worse does the data fit if the claim is imposed?

Fit the model twice. The **unrestricted** (long) model lets every coefficient be free. The **restricted** (short) model imposes the null hypothesis. Because the restricted model is a special case of the unrestricted one, it cannot fit better; the question is whether it fits *much* worse. If imposing the restrictions barely raises the sum of squared residuals, the restrictions are consistent with the data; if it raises it a lot, they are not.

> **Definition: the F statistic for $q$ linear restrictions**
>
> Let $\mathrm{SSR}_{ur}$ be the residual sum of squares of the unrestricted regression, which has $K$ regressors plus a constant, so $n - K - 1$ degrees of freedom. Let $\mathrm{SSR}_r$ be the residual sum of squares after imposing $q$ independent linear restrictions. Then the $F$ statistic is the formula displayed just below this box.

$$
F = \frac{(\mathrm{SSR}_r - \mathrm{SSR}_{ur})/q}{\mathrm{SSR}_{ur}/(n - K - 1)} .
$$

Notation. $q$ is the number of restrictions (the number of equals signs in the null hypothesis, counting each independent one). The denominator is $s^2$ of the unrestricted model, the estimate of $\sigma^2$ from Chapter 4. The numerator is the *increase in SSR per restriction*. So $F$ compares "how much fit we lose per restriction" with "the noise level of the data".

**What counts as a restriction.** Any equation of the form (linear combination of coefficients) = (number). Examples from the problem sets:

- *Same experience slopes for men and women, given a possible intercept gap:* $\gamma_1 = 0$, $\gamma_2 = 0$ in the quadratic model. $q = 2$. The restricted model drops $M_iX_i$ and $M_iX_i^2$.
- *The whole experience profile, including its level, is the same for men and women:* $\delta = 0$, $\gamma_1 = 0$, $\gamma_2 = 0$. $q = 3$. The restricted model drops the sex dummy and both interactions. This is a Chow-type test. The full **Chow test** for equality of the two regressions would also let the schooling and race coefficients differ by sex, so that every coefficient is tested: with a constant, schooling, four race dummies, $X$ and $X^2$ in each sex's regression, that is $q = 8$.
- *Same return to schooling across five races:* four interaction coefficients $(S_i \times \text{each race dummy})$ equal to zero. $q = 4$.
- *A restriction that is not "equals zero":* $\beta_1 + \beta_2 = 1$. Impose it by substitution: $Y = \beta_0 + \beta_1X_1 + (1 - \beta_1)X_2 + \varepsilon$ becomes $Y - X_2 = \beta_0 + \beta_1(X_1 - X_2) + \varepsilon$, an ordinary regression of $Y - X_2$ on $X_1 - X_2$, and $\mathrm{SSR}_r$ is its SSR.

### Three facts about the statistic

> **Theorem 5.3 ($F$ is never negative)**
>
> $\mathrm{SSR}_r \geq \mathrm{SSR}_{ur}$, so $F \geq 0$.

**Proof.** Every coefficient vector that satisfies the restrictions is also an allowed coefficient vector of the unrestricted model. The restricted estimate minimises SSR over the smaller set; the unrestricted estimate minimises it over the larger set, so its minimum cannot be bigger. ∎

When the dependent variable is the same in both regressions, dividing numerator and denominator by $\mathrm{SST}$ gives the **$R^2$ form**, using $\mathrm{SSR} = \mathrm{SST}(1 - R^2)$ from Chapter 3:

$$
F = \frac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n - K - 1)} .
$$

(Do not use this form when the restricted model has a different dependent variable, as in the substitution trick above; then $\mathrm{SST}$ differs and you must work from the SSR's.)

> **Theorem 5.4 (the distribution of $F$)**
>
> Suppose the classical assumptions of Chapter 4 hold with normally distributed errors, $\varepsilon \mid \mathbf{X} \sim N(0, \sigma^2I)$. If the $q$ restrictions are true, $F$ has the $F$ distribution with $q$ and $n - K - 1$ degrees of freedom, written $F_{q,\,n-K-1}$. Without normality, but keeping the other classical assumptions (in particular homoskedasticity), if the sample is large, $qF$ is approximately chi-squared with $q$ degrees of freedom, $\chi^2_q$, and $F$ is approximately $F_{q,\,n-K-1}$ (Wooldridge's large-sample version).

**Proof sketch.** Take restrictions of the "equals zero" kind, so that the restricted model is a regression on fewer regressors $X_r$ (a restriction such as $\beta_1 + \beta_2 = 1$ is brought to this form by the substitution trick above, which moves a known term to the left-hand side). Let $P_{ur}$ and $P_r$ be the projection matrices onto the column spaces of the unrestricted and restricted regressor matrices; the second space lies inside the first. The residual vector of the restricted fit is $(I - P_r)\mathbf{y}$. If the null is true, $\mathbf{y} = X_r\beta_r + \varepsilon$ for some $\beta_r$, and since $(I - P_r)X_r = 0$ and $(I - P_{ur})X_r = 0$, both residual vectors depend on the errors alone:

$$
\mathrm{SSR}_{ur} = \varepsilon'(I - P_{ur})\varepsilon, \qquad \mathrm{SSR}_r - \mathrm{SSR}_{ur} = \varepsilon'(P_{ur} - P_r)\varepsilon .
$$

The matrices $I - P_{ur}$ and $P_{ur} - P_r$ are projections of ranks $n - K - 1$ and $q$ onto orthogonal subspaces. For $\varepsilon \sim N(0, \sigma^2I)$ the quadratic form of a rank-$r$ projection divided by $\sigma^2$ is $\chi^2_r$, and quadratic forms of mutually orthogonal projections are independent (Cochran's theorem). So $F$ is a ratio of two independent chi-squares, each divided by its degrees of freedom, which is the definition of the $F$ distribution. The unknown $\sigma^2$ cancels. ∎

We cite the facts about projections of normal vectors rather than proving them here; the course takes the result from Wooldridge. The practical reading: **reject the null at level $\alpha$ when $F$ exceeds the $1 - \alpha$ quantile of $F_{q,\,n-K-1}$**, or equivalently when the $p$-value $P(F_{q,\,n-K-1} > F_{\text{obs}})$ is below $\alpha$. The figure shows the density of $F_{2,6}$ and its 5 percent rejection region.

<!-- visual:f5-3 -->

> **Theorem 5.5 (one restriction: $F$ is the square of $t$)**
>
> If $q = 1$ and the single restriction is $\beta_j = 0$, then $F = t_j^2$, where $t_j = \hat\beta_j/\mathrm{se}(\hat\beta_j)$ is the usual $t$ statistic in the unrestricted regression.

**Proof.** Let $\hat r_i$ be the residuals from regressing $X_j$ on a constant and the other regressors, and $\tilde Y_i$ the residuals from regressing $Y$ on the same set. The restricted model omits $X_j$, so it *is* that second regression: $\mathrm{SSR}_r = \sum_i\tilde Y_i^{\,2}$. By Theorem 4.3 (Frisch–Waugh–Lovell), the regression of $\tilde Y$ on $\hat r$ without a constant has slope $\hat\beta_j$ and residuals $e_i = \tilde Y_i - \hat\beta_j\hat r_i$ identical to the unrestricted residuals, so $\mathrm{SSR}_{ur} = \sum_i e_i^{\,2}$. The normal equation of that one-regressor regression is $\sum_i\hat r_ie_i = 0$, so squaring $\tilde Y_i = \hat\beta_j\hat r_i + e_i$ and summing, the cross term vanishes:

$$
\sum_i\tilde Y_i^{\,2} = \hat\beta_j^2\sum_i\hat r_i^{\,2} + \sum_i e_i^{\,2}, \qquad\text{that is,}\qquad \mathrm{SSR}_r - \mathrm{SSR}_{ur} = \hat\beta_j^2\sum_i\hat r_i^{\,2} .
$$

Chapter 4 gave $\operatorname{Var}(\hat\beta_j \mid \mathbf{X}) = \sigma^2/\sum_i\hat r_i^{\,2}$, so $\mathrm{se}(\hat\beta_j)^2 = s^2/\sum_i\hat r_i^{\,2}$ and

$$
t_j^2 = \frac{\hat\beta_j^2\sum_i\hat r_i^{\,2}}{s^2} = \frac{\mathrm{SSR}_r - \mathrm{SSR}_{ur}}{\mathrm{SSR}_{ur}/(n - K - 1)} = F .
$$

∎

A $t$ test of one coefficient is therefore a special case of the $F$ test. (And $t_{n-K-1}^2 = F_{1,\,n-K-1}$ as distributions, so the $p$-values agree.)

> **Worked example 5.4: do men and women have the same experience pay? (ten workers)**
>
> From Worked example 5.2: the interacted (unrestricted) regression has $\mathrm{SSR}_{ur} = 0.00504$, $K = 3$ regressors, $n - K - 1 = 6$.
>
> *Test A: equal slopes ($\gamma = 0$, $q = 1$).* The restricted model is the parallel-lines regression with $\mathrm{SSR}_r = 0.02552$. Then
>
> $F = \dfrac{(0.02552 - 0.00504)/1}{0.00504/6} = \dfrac{0.02048}{0.00084} \approx 24.38$.
>
> The 5 percent critical value of $F_{1,6}$ is $5.987$, so we reject; the $p$-value is about $0.0026$. Check with Theorem 5.5: $t = 4.938$ from Worked example 5.2, and $4.938^2 = 24.38$.
>
> *Test B: the same line for both sexes ($\delta = 0$ and $\gamma = 0$, $q = 2$).* The restricted model is a single line fitted to all ten workers, with $\mathrm{SSR}_r = 0.24462$. Then
>
> $F = \dfrac{(0.24462 - 0.00504)/2}{0.00504/6} = \dfrac{0.11979}{0.00084} \approx 142.6$.
>
> The critical value of $F_{2,6}$ is $5.143$; the $p$-value is about $9 \times 10^{-6}$. The data overwhelmingly reject a common line.
>
> *Test C: the dummy alone ($\delta = 0$ in the interacted model, $q = 1$).* $t = 0.090/0.04936 \approx 1.82$, so $F \approx 3.33$, below $5.987$ ($p \approx 0.12$). So the data reject equal slopes and a common line, yet cannot reject a zero gap at $X = 0$: exactly what Section 5.4 explained.

> **Worked example 5.5: counting for a regression of Problem Set IV's kind (illustrative SSRs)**
>
> Take $n = 5000$ workers and the model with a constant, schooling, four race dummies, a sex dummy, $X$ and $X^2$: $K = 8$. Adding $M_iX_i$ and $M_iX_i^2$ gives $K_{ur} = 10$, so $n - K_{ur} - 1 = 4989$. Suppose the SSRs are $\mathrm{SSR}_r = 1500$ and $\mathrm{SSR}_{ur} = 1486$ (invented). Then
>
> $F = \dfrac{(1500 - 1486)/2}{1486/4989} = \dfrac{7}{0.29786} \approx 23.5$,
>
> far above the 5 percent critical value of $F_{2,\,4989}$ (about $3.00$). The profiles differ. Note how small the SSR change looks (under 1 percent) and how decisive it still is: what matters is the change relative to the noise level $s^2$, summed over thousands of observations.

### Pitfalls

- **Not rejecting is not accepting.** A small $F$ may mean the groups are alike or may mean the sample is too small to see a difference. Always look at the size of the estimated differences, not only the $p$-value. The $F$ statistic cannot tell "no difference" from "no power".
- **Classical standard errors.** The F-test above assumes homoskedastic errors (A5 of Chapter 4). When the variance of the error depends on the regressors, as the course takes up under heteroskedasticity, the SSR-based $F$ can mislead and a robust version is used instead.
- **Rejecting differences says nothing about why.** A significant interaction shows that the slopes differ in the data. It does not show a causal effect of sex or race; Section 5.9 returns to this.
- **Hunting.** If you test fifty subgroup interactions and report the significant ones, you will find some by chance. Specify the interactions you will test before looking.

The next experiment lets you type in SSRs and sample sizes and see the verdict, so you can check any calculation of this kind.

<!-- visual:i5-2 -->

## 5.6 Full interactions: race by sex

### Counting the new variables

Problem Set IV asks: re-estimate the model with *a full set of interactions between race and sex*. How many new variables are needed, and what is the expected log wage in each race and sex cell for a 25-year-old worker with 12 years of schooling?

Count the cells. Five race categories times two sexes make **ten** cells. The base model has a constant, four race dummies (the "full set") and the sex dummy $M$: six parameters, which can describe at most six independent levels. A full set of interactions multiplies the sex dummy by each of the four race dummies:

$$
M \times D_{\text{Black}},\quad M \times D_{\text{AmInd}},\quad M \times D_{\text{Asian}},\quad M \times D_{\text{Other}} .
$$

That is **four new variables**, so the model has $6 + 4 = 10$ parameters for ten cells, and, as in Theorem 5.1, the model is *saturated* in race and sex: it can reproduce any set of ten cell levels. In general, interacting a set of $a$ dummies with a set of $b$ dummies gives $a \times b$ new variables; here $a = 4$ race dummies and $b = 1$ sex dummy. (A trap: do not also multiply $M$ by the White dummy: White is the base, there is no White dummy in the regression, and writing one would recreate the dummy variable trap.)

The counting rule generalises. Starting from the Problem Set IV model (constant, schooling $S$, four race dummies, sex dummy, $X$, $X^2$: eight regressors), these interaction sets add:

| Interaction set | New variables $q$ |
|---|---|
| race by sex | 4 |
| race by schooling (return to schooling differs by race) | 4 |
| sex by $X$ and $X^2$ (experience profile differs by sex) | 2 |
| race by $X$ and $X^2$ | 8 |
| sex by everything else (4 race, $S$, $X$, $X^2$) | 7 |

The number of new variables is the number $q$ of restrictions you test when you ask whether the interactions are zero.

> **Worked example 5.6: cell predictions (illustrative coefficients)**
>
> Suppose the interacted regression returned (invented numbers): constant $1.10$; schooling $0.060$; $X$ $0.040$; $X^2$ $-0.0007$; Male $0.20$; race dummies Black $-0.08$, American Indian $-0.15$, Asian $-0.02$, Other $-0.06$; and interactions Male$\times$Black $-0.05$, Male$\times$American Indian $+0.03$, Male$\times$Asian $+0.06$, Male$\times$Other $-0.02$.
>
> *Inputs.* A 25-year-old with 12 years of schooling has potential experience $X = 25 - 12 - 6 = 7$ (Problem Set IV's definition), so $X^2 = 49$. The part common to all ten cells is
>
> $1.10 + 0.060 \times 12 + 0.040 \times 7 - 0.0007 \times 49 = 1.10 + 0.72 + 0.28 - 0.0343 = 2.0657$.
>
> *Cells.* Add the race effect and, for men, $0.20$ plus the race-specific interaction:
>
> | Race | Women | Men | Gap (men minus women) |
> |---|---|---|---|
> | White | 2.0657 | 2.2657 | 0.20 |
> | Black | 1.9857 | 2.1357 | 0.15 |
> | American Indian | 1.9157 | 2.1457 | 0.23 |
> | Asian | 2.0457 | 2.3057 | 0.26 |
> | Other | 2.0057 | 2.1857 | 0.18 |
>
> For example, a Black man: $2.0657 + 0.20 - 0.08 - 0.05 = 2.1357$. The wage is $e^{2.1357} \approx \$8.46$ per hour if the units are dollars.
>
> *Reading the table.* Without the interactions, every gap in the last column would be the same number (0.20): the sex gap would not depend on race. The interactions are exactly the *differences between each race's gap and the base group's gap* ($-0.05$, $+0.03$, $+0.06$, $-0.02$). Testing "the sex gap is the same in every race" is the joint test that those four numbers are zero: $q = 4$.

<!-- visual:f5-4 -->

Notice what the table assumes beyond race and sex. Because schooling, experience and experience squared enter additively, the *same* ten-cell pattern of gaps applies to a 40-year-old college graduate: the cell levels shift together (Exercise 9) but the gaps do not. To let the gaps depend on schooling you would need further interactions, with their own tests.

## 5.7 Replicating a published study: Krueger (1993) and what counts as "close"

### The assignment

Problem Set V asks you to do something every empirical economist should do once: take a published regression paper and try to reproduce its tables. The paper is Alan Krueger's 1993 article in the *Quarterly Journal of Economics*, "How Computers Have Changed the Wage Structure: Evidence from Micro Data". Its central question is whether workers who use a computer at work earn more than otherwise similar workers. The course supplies Current Population Survey extracts "similar to those Krueger used" in SAS format (the course's assignments page lists extracts from October 1984 and October 1989). Many variables are already constructed, but the assignment warns that Krueger imposes **sample restrictions** (on age, work status, and the maximum and minimum wages allowed into the sample) that you must reproduce from his appendix; one data issue, the change in top-coding of earnings, is already handled for you.

The tasks come in two groups.

- **Replication (tasks 1 to 3):** reproduce Table I (apart from the occupation means, whose definitions the assignment calls unclear, and a part-time variable that does not match), Table II (everything should match closely except the "other race" variable) and Table III (everything should match reasonably closely).
- **Variations (tasks 4 to 7):** run Table II column 6 without region dummies; ask whether serial correlation and heteroskedasticity are issues, reporting regular and heteroskedasticity-consistent standard errors for columns 1 and 4; let the computer-use effect vary by union status; and let the computer-use and schooling effects vary by race. The first two variations belong to Chapter 4 and to a later chapter on heteroskedasticity; the last two are this chapter's subject and are the content of Section 5.8.

The copy of Krueger's tables is not part of the retained course materials, so this book cannot and does not quote his coefficients. What we can do is explain the standard the course sets for a successful replication, and practise the interaction tests on a simulated data set with the same structure.

### What counts as a close replication

The problem set is candid that you should not expect to get exactly Krueger's results or his sample size: "there are simply too many choices to make" in an empirical project. The standard it sets has three parts. Every coefficient should have

1. the same **sign**,
2. the same **significance** (significant in the paper, significant in yours, and likewise for insignificant), and
3. a **magnitude close** to the published one.

The assignment gives two anchoring examples, both for a published coefficient of 0.098. A coefficient of 0.090 with a standard error of 0.02 counts as close. A coefficient of 0.050 with a standard error of 0.02 does not.

The two examples suggest how to turn "close" into a number. Measure the gap in standard-error units: $z = (b_{\text{mine}} - b_{\text{published}})/\mathrm{se}$. For 0.090: $z = (0.090 - 0.098)/0.02 = -0.4$, less than half a standard error. For 0.050: $z = (0.050 - 0.098)/0.02 = -2.4$, more than two standard errors: if the published value were the true coefficient, an estimate this far from it would be unusual (a two-sided $p$ of about 0.016). (This treats the published number as a fixed target. If both numbers are noisy, independent estimates with similar standard errors, the standard error of their difference is about $\sqrt 2$ times larger and the gap is less decisive, which is one more reason the cutoff below is a rule of thumb, not a test.) The **rule of thumb used in this book** is: same sign, same significance verdict, and $|z| \leq 1$. The course states only the two examples; the one-standard-error cutoff is this book's operationalisation, and for very precisely estimated coefficients a relative-difference check ("within about 10 percent") is a sensible companion.

> **Worked example 5.7: grading four replicated coefficients**
>
> Published value 0.098 in each case (as in the course's examples), with the standard error reported for *your* estimate.
>
> | Yours (se) | Gap | $z$ | Same sign | Same significance | Verdict |
> |---|---|---|---|---|---|
> | 0.090 (0.02) | $-0.008$ | $-0.4$ | yes | yes ($t = 4.5$) | close |
> | 0.050 (0.02) | $-0.048$ | $-2.4$ | yes | yes ($t = 2.5$) | not close |
> | 0.085 (0.02) | $-0.013$ | $-0.65$ | yes | yes ($t = 4.25$) | close |
> | 0.105 (0.07) | $+0.007$ | $+0.1$ | yes | no ($t = 1.5$) | fails significance |
>
> The last row is the one to remember. The point estimate is nearly identical to the published value, yet your coefficient is *statistically indistinguishable from zero* while the published one is clearly significant. That usually means your sample is much smaller or noisier than the original, a warning that something in your sample construction differs. A replication that gets the number right and the standard error wrong has not replicated the result.

Finally, the format. The problem set asks for three tables with the same layout as Krueger's, "with your results and Krueger's side by side": one column of yours, then the corresponding column of his, and so on. The reason is practical: any reader can then compare every coefficient at a glance, and discrepancies cannot hide in a text description. The sketch below shows the layout with the simulated estimates of Section 5.8 in the "mine" columns and *invented* targets in the "published" columns; the last column applies the rule of this section.

| Variable | Mine, col. (1) | Published, col. (1) (invented) | $z$ | Verdict |
|---|---|---|---|---|
| Computer use | 0.1152 (0.0134) | 0.105 (0.013) | 0.76 | close |
| Years of schooling | 0.0753 (0.0028) | 0.074 (0.003) | 0.46 | close |
| Union member | $-0.1244$ (0.0165) | $-0.110$ (0.016) | $-0.87$ | close |

<!-- visual:f5-5 -->

Why do replications fail to match exactly? Because of the "too many choices": which observations to keep, how to code a variable, how to treat outliers and top-coded earnings, which weight to apply. Your differences from the paper are evidence about how sensitive the published number is to those choices, which is itself useful knowledge.

## 5.8 Computer use, schooling, union status and race: separate and joint tests

Problem Set V, tasks 6 and 7, ask you to extend Krueger's Column 6 specification by letting effects differ by union status and by race. Since we cannot reproduce Krueger's data, we build a **simulated** data set of the same flavour, with known true coefficients, and run the whole sequence of tests on it. Because we know the truth, we can see when the tests are right and when they are blind.

### The simulated data

There are $n = 4000$ workers. Schooling $S$ is a normal draw with mean 13 and standard deviation 2.4, rounded to a whole number and limited to 8 through 20. Race is White (78 percent of draws), Black (13 percent) or Other (9 percent); the realised counts are 3086, 536 and 378. Union status $U$ is 1 with probability 0.18 (735 union members). Computer use $C$ is 1 with a probability that rises with schooling (a logistic function of $S$); 55.5 percent use a computer. The log wage is

$$
\ln w = 0.90 + 0.075S + 0.14C + 0.10U - 0.20B - 0.02O - 0.07\,CU - 0.015\,SU + 0.012\,SB - 0.03\,CB + \varepsilon,
$$

with $\varepsilon$ normal with standard deviation 0.4, where $B$ and $O$ are the Black and Other dummies and a product such as $CU$ means $C \times U$. Read the equation as the truth that the regressions are trying to find. In words: union workers' pay depends less on computers and on schooling than non-union workers' (compressed wage structure), and Black workers have a higher return to schooling and a lower computer premium than White workers; Other workers are the same as White workers in both. (The full generating code is in the verification script of this chapter.)

> **Worked example 5.8: the base regression**
>
> Regress $\ln w$ on $S$, $C$, $U$, $B$, $O$ and a constant. Results (the first number is the coefficient, in parentheses the standard error): constant 0.9056 (0.0359); schooling 0.0753 (0.0028); computer use 0.1152 (0.0134); union $-0.1244$ (0.0165); Black $-0.0513$ (0.0189); Other $-0.0340$ (0.0220). The residual sum of squares is $\mathrm{SSR} = 650.616$ with $n - K - 1 = 3994$ degrees of freedom.
>
> Notice that the Black coefficient, $-0.05$, is far from the $-0.20$ of the true equation: it is an average gap across the schooling distribution, because the schooling slope in the data differs by race: at 13 years of schooling the true Black gap is $-0.20 + 0.012 \times 13 = -0.044$ before the computer term, and the base regression, which forces a common schooling slope, can only report an average of this kind. This is Section 5.4 in disguise.

### Does the computer effect vary by union status? (task 6, first half)

Add the interaction $CU$. One new variable, so one restriction ($q = 1$).

> **Worked example 5.9: one interaction, then two**
>
> *Computer by union.* Coefficients: computer use 0.1266 (0.0148), union $-0.0910$ (0.0243), $CU$ $-0.0619$ (0.0331), $\mathrm{SSR} = 650.047$. The $t$ statistic for $CU$ is $-0.0619/0.0331 = -1.87$. As a restriction: $F = \dfrac{(650.616 - 650.047)/1}{650.047/3993} = 3.50$, which is $(-1.87)^2$ as Theorem 5.5 says. The 5 percent critical value of $F_{1,\,3993}$ is 3.84, so we narrowly fail to reject ($p = 0.062$). The estimated computer premium is $0.127$ log points for non-union workers and $0.1266 - 0.0619 \approx 0.065$ for union workers.
>
> *Both computer and schooling by union (task 6, second half).* Add $SU$ as well ($q = 2$ relative to the base). Coefficients: schooling 0.0788 (0.0031), computer use 0.1217 (0.0149), union $+0.1522$ (0.0924), $CU$ $-0.0328$ (0.0347), $SU$ $-0.0199$ (0.0073), $\mathrm{SSR} = 648.838$ with $4000 - 7 - 1 = 3992$ degrees of freedom.
>
> *The individual $t$ statistics:* $CU$: $-0.0328/0.0347 = -0.94$ (insignificant). $SU$: $-0.0199/0.0073 = -2.73$ (significant).
>
> *The joint F-test* of $CU = 0$ and $SU = 0$:
>
> $F = \dfrac{(650.616 - 648.838)/2}{648.838/3992} = \dfrac{0.8890}{0.16253} \approx 5.47$,
>
> against the 5 percent critical value 3.00 of $F_{2,\,3992}$: reject, $p = 0.0042$.

The results tell a story worth interpreting. First, *the interaction that looked borderline on its own* ($CU$, $t = -1.87$) *becomes insignificant once $SU$ is included* ($t = -0.94$), while $SU$ takes the significance. Look at *how* that happened: the standard error of $CU$ hardly moved ($0.0331$ to $0.0347$), but its point estimate halved ($-0.0619$ to $-0.0328$). This is the omitted variables formula of Chapter 4 at work. The two interactions are correlated (correlation 0.73 in the simulated sample), mostly because both are zero for every non-union worker and positive for union workers, and partly because computer users tend to have more schooling. So when $SU$ was left out, $CU$ picked up part of the lower return to schooling among union workers. The $F$ test answers the question we actually have ("does the wage structure differ for union workers at all?") without forcing the data to choose between two overlapping explanations. Second, the union dummy flipped from $-0.124$ to $+0.152$ and its standard error almost quadrupled ($0.0243$ to $0.0924$). With $SU$ in the model, $0.1522$ is the union gap at zero schooling, an extrapolation, just as in Section 5.4; and since $SU = S \times U$ is just $U$ multiplied by a schooling level that varies only moderately around 13, the union dummy and $SU$ are almost collinear (correlation 0.98), which is where the imprecision comes from. At 13 years of schooling and no computer use, the union gap is $0.1522 - 0.0199 \times 13 = -0.106$. What the regression says about the union gap at realistic schooling is stable; what it says about "the union coefficient" alone is not.

### Does the computer and schooling effect vary by race? (task 7)

The assignment's task 7 starts from the claim that Black workers may have a higher return to education than White workers, and asks for a regression that lets *both* the computer-use and schooling effects vary in the two non-White groups, with $F$-tests for each group and jointly. The interaction variables are $CB = C \times B$, $SB = S \times B$ (Black versus White) and $CO$, $SO$ (Other versus White): four new variables.

> **Worked example 5.10: separate and joint tests for race**
>
> Starting from the base regression ($\mathrm{SSR}_r = 650.616$).
>
> *Black versus White ($CB$ and $SB$, $q = 2$).* $\mathrm{SSR}_{ur} = 649.872$ with $K_{ur} = 7$, so $4000 - 7 - 1 = 3992$ degrees of freedom. $F = \dfrac{(650.616 - 649.872)/2}{649.872/3992} = 2.29$; critical value $3.00$; $p = 0.102$. Not significant.
>
> *Other versus White ($CO$ and $SO$, $q = 2$).* $\mathrm{SSR}_{ur} = 650.551$, again 3992 degrees of freedom: $F = \dfrac{(650.616 - 650.551)/2}{650.551/3992} = 0.20$, $p = 0.818$. Not significant.
>
> *Jointly (all four interactions, $q = 4$).* $\mathrm{SSR}_{ur} = 649.736$ with $K_{ur} = 9$, so $3990$ degrees of freedom. $F = \dfrac{(650.616 - 649.736)/4}{649.736/3990} = 1.35$; critical value $2.37$; $p = 0.248$. Not significant.

Here the tests *fail to reject*, although we built a race difference into the data: a Black schooling slope higher by 0.012 and a Black computer premium lower by 0.03. In the joint model the estimated $SB$ coefficient is 0.0173 (se 0.0083, so $t \approx 2.1$, individually just significant) and $CB$ is $-0.0527$ (se 0.0392, $t \approx -1.3$). This is a lesson in **power**. With 536 Black workers and a residual standard deviation of 0.4, a schooling-slope difference of 0.012 is about 1.5 standard errors from zero in expectation, which is too small to be detected reliably, and the extra restriction on $CB$ dilutes the $F$ statistic with an effect that is estimated even more noisily. The F-test is correct to say that these data do not establish a race difference; it would be wrong to conclude from them that none exists. Two coefficients that are individually modest and jointly insignificant are exactly the situation where the sample size, not the economics, decides the answer.

Task 7 ends with a question that cannot be answered from the data: "How might you have expected the computer-use effect to vary by race?" The course materials give no answer, so what follows is the author's reasoning and is conjecture, not a finding. (i) If computer use is a marker of the type of job (clerical versus manual, large firm versus small), differences in the job mix by race would show up as different computer coefficients even with no difference in the value of the skill. (ii) If schooling and computer skills are substitutes, so that computer training adds less for workers who already have more schooling, a group with a higher return to schooling might have a lower computer premium: the signs of the true $SB$ and $CB$ in our simulation encode this hypothesis, which is a modelling choice, not evidence. (iii) If measured computer use covers very different tasks for different workers, the average premium mixes them. Each hypothesis predicts something different about the interaction coefficients, which is what makes the interaction a useful test.

## 5.9 Is a computer premium a causal effect? The pencils critique

A significant coefficient on $C$ shows that computer users earn more, holding schooling, union status and race fixed. Chapter 4's discussion of regression and causality applies directly: the coefficient is a causal effect only if computer use is as good as randomly assigned given the controls (the conditional independence assumption). The standard worry is selection on unobserved skill. Suppose the true model is

$$
\ln w = \beta_0 + \beta_C\,C + \gamma A + \varepsilon ,
$$

where $A$ is unobserved ability, measured in standard deviations, and $\gamma > 0$. If workers with high $A$ are more likely to be assigned computers, the short regression of $\ln w$ on $C$ alone estimates $\beta_C + \gamma\delta$, where $\delta = E[A \mid C = 1] - E[A \mid C = 0]$ is the ability gap between users and non-users: the omitted variables formula of Section 4.5.

> **Worked example 5.11: a premium with no causal effect**
>
> Let $\gamma = 0.10$ log points per standard deviation of ability and $\delta = 0.8$ standard deviations. Then the omitted variable contributes $0.10 \times 0.8 = 0.08$ to the estimated coefficient. If the true effect is $\beta_C = 0$, regressing wages on computer use still returns about 0.08, an 8 percent "return". If the true effect is $0.02$, the regression returns $0.10$ and attributes five times the true effect to the computer. Controls for schooling and experience remove part of $\delta$ but cannot remove the part that these variables do not measure.

The reading list of 14.32 pairs Krueger's article with a reply: J. DiNardo and J. S. Pischke, "The Returns to Computer Use Revisited: Have Pencils Changed the Wage Structure Too?" (*Quarterly Journal of Economics*, 1997). The retained course materials contain only that citation, not the paper, so what follows draws on the title and on the logic above, and the reader should consult the paper itself for its evidence. The title states the argument: apply the same regression to a tool that can hardly have raised productivity in the 1980s, the pencil. If workers who use pencils at work also earn a "premium" of similar size, then the regression cannot be measuring what a computer does, because something other than the tool (the kind of job, the worker's skill, the occupation) must explain it. The paper's own reported conclusion, as I understand it, is that the pencil premium is comparable to the computer premium; this is outside the course materials and should be checked against the paper.

This is a *falsification test* (a placebo test): replace the treatment you care about with one that theory says should have no effect, and see whether the method still finds an effect. It does not prove that computers have no effect on wages. It shows that this regression, with these controls, cannot separate a computer effect from selection. Chapter 6, on natural experiments, takes up the remedy: look for variation in computer use that is plausibly unrelated to workers' skill.

For this chapter, the point to take is that interactions and F-tests describe *heterogeneity in an association*. Whether the union interaction is $-0.03$ or $-0.06$, the question of whether $C$ itself is causal is untouched.

## 5.10 Exercises

1. **(Concept)** The CPS data of Problem Set IV code race as 1 = White, 2 = Black, 3 = American Indian, 4 = Asian or Pacific Islander, 5 = Other. (a) Why is entering the code itself as a regressor wrong? (b) How many dummies does a regression with a constant need to represent race, and how many if the constant is dropped? (c) What goes wrong if you include a constant and all five dummies?
2. **(Computation)** Hourly wages in dollars for nine workers in three groups: group A: 5, 7, 6; group B: 9, 11; group C: 4, 2, 3, 3. (a) Regress wage on a constant and dummies for B and C (base A): find the coefficients. (b) Repeat with base C. (c) Find $\mathrm{SSR}$, $s^2$, the standard error and $t$ statistic of the B coefficient in (a). (d) Find the estimated B minus C difference and its standard error.
3. **(Computation)** A regression of log hourly wages on years of schooling $S$ and a female dummy $F$ gives $\widehat{\ln w} = 0.90 + 0.08S - 0.15F$. (a) Predict log wages for a man and a woman with 12 years of schooling. (b) What percentage lower is the woman's wage? (c) What would a coefficient of $-0.60$ mean in percentage terms, and why is "60 percent" a poor reading of it?
4. **(Computation)** A regression of log wages on potential experience $X$, with a male dummy $M$, gives $\widehat{\ln w} = 1.9 + 0.06X - 0.0009X^2 + 0.12M + 0.020\,MX - 0.0004\,MX^2$. (a) Find the slope of the profile with respect to $X$ at $X = 10$ for women and for men. (b) Find the experience at which each profile peaks. (c) Write the male-female gap as a function of $X$, evaluate it at $X = 0, 10, 20, 30, 40$, and find where it is largest. (d) Is the coefficient 0.12 a good one-number summary of the gap?
5. **(Computation)** Using the $R^2$ form: a restricted regression has $R^2 = 0.270$ and the unrestricted regression, which adds $q = 3$ variables to reach $K = 9$ regressors, has $R^2 = 0.300$, with $n = 1000$. (a) Compute $F$ and decide at the 5 percent level (critical value 2.61). (b) What if the restricted $R^2$ were 0.295?
6. **(Computation and derivation)** (a) Starting from the SSR form, derive the $R^2$ form of $F$. (b) For the ten workers of Worked example 5.2 compute $\mathrm{SST}$, the $R^2$ of the interacted regression and the $R^2$ of the parallel-lines regression, and recompute the $F$ statistic of Test A from them.
7. **(Derivation)** For the ten workers, consider testing $\delta = 0$ in the interacted model, that is, comparing it with the model that has $1, X, DX$ only (both groups share the intercept at $X = 0$). (a) Compute $t = \hat\delta/\mathrm{se}(\hat\delta)$ from the numbers of Worked example 5.3. (b) Software reports that the restricted SSR is $0.007833$. Compute $F$ and show that it equals $t^2$. (c) Explain, in one sentence, why this agrees with Theorem 5.5.
8. **(Concept)** The model has a constant, schooling, four race dummies, a sex dummy, $X$ and $X^2$. (a) How many new variables for the interactions race by sex? (b) How many for race by schooling? (c) How many for race by $X$ and $X^2$? (d) How many for letting *every* slope and the race effects differ by sex? (e) With $n = 2000$ and the race-by-sex interactions added, what are the numerator and denominator degrees of freedom of the $F$ test that all of them are zero?
9. **(Computation)** Use the coefficients of Worked example 5.6. For a 40-year-old with 16 years of schooling ($X = 40 - 16 - 6 = 18$), compute predicted log wages for White women, Asian women, Asian men and Black men, and give the Asian male-female gap and the Black-White gap among men. Compare with the 25-year-old case.
10. **(Computation and derivation)** For the ten workers of Worked example 5.2: (a) Find the parallel-lines coefficients $\hat\beta_0, \hat\beta_1, \hat\delta$ from first principles, using the fact that the common slope is $\sum_g S_{XY}^{(g)}/\sum_g S_{XX}^{(g)}$ and that each group's line passes through its own mean point. (b) Show that replacing $X$ by $X' = X - c$ in the interacted model changes the dummy coefficient to $\delta + \gamma c$ and leaves $\gamma$ unchanged, and check it for $c = 7$. (c) For any two groups (each with at least two distinct $X$ values), prove that the parallel-lines dummy coefficient equals the interacted gap $\hat\delta + \hat\gamma x^*$ at $x^* = (S_{XX}^{(0)}\bar X_1 + S_{XX}^{(1)}\bar X_0)/(S_{XX}^{(0)} + S_{XX}^{(1)})$, and evaluate $x^*$ for the ten workers.
11. **(Proof)** In the setting of Theorem 5.1, let $h$ be a different base group. Prove that the new coefficients are $\hat\alpha' = \bar Y_h$ and $\hat\gamma_g' = \hat\gamma_g - \hat\gamma_h$ (with $\hat\gamma_1 = 0$), and that the fitted values and SSR are unchanged. Check it on Worked example 5.1 with base group Other.
12. **(Computation)** In a sample of $n = 2400$, the model with a constant, schooling $S$, a Black dummy, an Other dummy, $X$, $X^2$ and a male dummy has $\mathrm{SSR}_r = 420.0$. Adding the interactions $S \times$ Black and $S \times$ Other gives $\mathrm{SSR}_{ur} = 418.2$. Test that the return to schooling is the same for all three race groups: find $q$, the degrees of freedom, $F$, the critical value 2.9995, and the conclusion.
13. **(Application)** (Adapted from Problem Set V.) You replicate four coefficients and the published values are: (a) 0.120, yours 0.104 (se 0.02); (b) 0.120, yours 0.060 (se 0.02); (c) 0.040, yours $-0.010$ (se 0.03); (d) 0.150, significant in the paper, yours 0.150 (se 0.12). Grade each with the rule of Section 5.7 and say what you would check next when the verdict is "not close".
14. **(Computation and interpretation)** (Adapted from Problem Set V, task 6.) In the simulated data of Section 5.8, the base regression has $\mathrm{SSR} = 650.616$ and $K = 5$. Adding $CU$ and $SU$ gives $\mathrm{SSR} = 648.838$ and $K = 7$, with $t = -0.94$ for $CU$ and $t = -2.73$ for $SU$. (a) Compute the $F$ statistic for the joint test and decide at 5 percent (critical value 3.00). (b) The two interactions have correlation 0.73. Explain why the joint test can be significant when one of the individual $t$ statistics is not. (c) What does the union coefficient of $+0.152$ measure after the interactions are added, and what is the union gap at 13 years of schooling with no computer use?
15. **(Application)** (Adapted from the course's reading on Krueger and DiNardo-Pischke.) Computer use $C$ is correlated with unobserved ability $A$ (in standard deviations), with $E[A \mid C=1] - E[A \mid C=0] = 0.5$, and wages depend on ability with $\gamma = 0.12$ log points per standard deviation. (a) What bias does omitting $A$ create in the regression of $\ln w$ on $C$? (b) A regression of $\ln w$ on $C$ gives $0.12$, and the same regression for pencil use gives $0.09$. If pencils have no causal effect and the selection bias is the same, what would you infer about the causal effect of computers? (c) Name two reasons the inference in (b) is fragile.
16. **(Concept)** True or false, with a reason or counterexample. (a) $F$ can be negative if the restricted model is badly specified. (b) A two-sided $t$ test and an $F$ test of the same single restriction always agree. (c) If the $t$ statistics of two coefficients are each below 2 in absolute value, the joint $F$ test cannot reject at 5 percent. (d) Adding interactions never lowers $R^2$. (e) A significant interaction between schooling and a race dummy shows that race causes a different return to schooling. (f) A full set of race-by-sex interactions with five race categories needs ten new variables.
17. **(Proof)** Two dummies $D_1$ and $D_2$ and their product give $Y = \alpha + \beta_1D_1 + \beta_2D_2 + \gamma D_1D_2 + \varepsilon$. (a) Prove that the OLS coefficients are $\hat\alpha = \bar Y_{00}$, $\hat\beta_1 = \bar Y_{10} - \bar Y_{00}$, $\hat\beta_2 = \bar Y_{01} - \bar Y_{00}$ and $\hat\gamma = (\bar Y_{11} - \bar Y_{01}) - (\bar Y_{10} - \bar Y_{00})$, where $\bar Y_{jk}$ is the mean of $Y$ in the cell with $D_1 = j$, $D_2 = k$. (b) Check on eight observations, two per cell: cell $(0,0)$: 19, 21; cell $(1,0)$: 23, 25; cell $(0,1)$: 22, 24; cell $(1,1)$: 30, 32. (c) In words, what is $\hat\gamma$?

### Solutions

> **Solution 5.1**
>
> (a) The code is an arbitrary label. Entering it as a number imposes that the step from White (1) to Black (2) has the same wage effect as the step from Black (2) to American Indian (3), and that "Asian" (4) is four times "White": none of that is meaningful, and reordering the labels would change the fit.
>
> (b) With a constant: four dummies, one per category except the base. Without a constant: five dummies, one per category, and each coefficient is then a group mean of the dependent variable (after controls, a group-specific intercept).
>
> (c) The five dummies sum to one for every person, which equals the constant column. The regressors are perfectly collinear (A3 of Chapter 4 fails), the matrix $X'X$ is singular, and the coefficients are not uniquely determined. This is the dummy variable trap.

> **Solution 5.2**
>
> (a) Group means: $\bar Y_A = 18/3 = 6$, $\bar Y_B = 20/2 = 10$, $\bar Y_C = 12/4 = 3$. By Theorem 5.1: constant $6$, B coefficient $10 - 6 = 4$, C coefficient $3 - 6 = -3$.
>
> (b) Base C: constant $3$, A coefficient $6 - 3 = 3$, B coefficient $10 - 3 = 7$.
>
> (c) Within-group squares: A: $1 + 1 + 0 = 2$; B: $1 + 1 = 2$; C: $1 + 1 + 0 + 0 = 2$. $\mathrm{SSR} = 6$, degrees of freedom $9 - 2 - 1 = 6$, $s^2 = 1$. The B coefficient (base A) has $\mathrm{se} = \sqrt{s^2(1/n_B + 1/n_A)} = \sqrt{1/2 + 1/3} = \sqrt{0.8333} = 0.9129$, so $t = 4/0.9129 = 4.38$.
>
> (d) B minus C is $10 - 3 = 7$ (the B coefficient of part (b), or $4 - (-3)$ from part (a)). Its standard error is $\sqrt{s^2(1/n_B + 1/n_C)} = \sqrt{1/2 + 1/4} = \sqrt{0.75} = 0.8660$, so $t = 7/0.8660 = 8.08$. Note that this standard error is not available from the part (a) output alone, because it involves the covariance of two coefficients: it is the standard error of the B coefficient in the regression with base C.

> **Solution 5.3**
>
> (a) Man ($F = 0$): $0.90 + 0.08 \times 12 = 0.90 + 0.96 = 1.86$. Woman ($F = 1$): $1.86 - 0.15 = 1.71$.
>
> (b) The ratio of wages is $e^{-0.15} = 0.8607$, so the woman earns $13.9$ percent less than the man (compare the log approximation of 15 percent).
>
> (c) The exact ratio is $e^{-0.60} = 0.5488$, so the wage is $45.1$ percent lower, not 60 percent. The approximation "coefficient times 100 equals percent change" is only accurate for small coefficients, because $e^{\hat\delta} - 1 \approx \hat\delta$ only when $\hat\delta$ is close to zero.

> **Solution 5.4**
>
> (a) Women: slope $0.06 - 2 \times 0.0009X$, at $X = 10$: $0.06 - 0.018 = 0.042$. Men: the coefficients are $0.06 + 0.020 = 0.080$ and $-0.0009 - 0.0004 = -0.0013$, so the slope is $0.080 - 0.0026X$, at $X = 10$: $0.080 - 0.026 = 0.054$.
>
> (b) Women: $0.06 - 0.0018X = 0$ gives $X = 33.3$. Men: $0.080 - 0.0026X = 0$ gives $X = 30.8$. Both are maxima since the quadratic coefficients are negative.
>
> (c) Gap $= 0.12 + 0.020X - 0.0004X^2$. At $X = 0$: $0.12$. At 10: $0.12 + 0.20 - 0.04 = 0.28$. At 20: $0.12 + 0.40 - 0.16 = 0.36$. At 30: $0.12 + 0.60 - 0.36 = 0.36$. At 40: $0.12 + 0.80 - 0.64 = 0.28$. The derivative $0.020 - 0.0008X$ vanishes at $X = 25$, where the gap is $0.12 + 0.50 - 0.25 = 0.37$.
>
> (d) No. The 0.12 is the gap at $X = 0$, the smallest gap on the whole range. The gap triples between $X = 0$ and $X = 25$.

> **Solution 5.5**
>
> (a) Degrees of freedom of the denominator: $n - K - 1 = 1000 - 9 - 1 = 990$. $F = \dfrac{(0.300 - 0.270)/3}{(1 - 0.300)/990} = \dfrac{0.0100}{0.000707} = 14.14 > 2.61$: reject; the three added variables matter jointly.
>
> (b) $F = \dfrac{(0.300 - 0.295)/3}{0.700/990} = \dfrac{0.001667}{0.000707} = 2.357 < 2.61$: do not reject ($p \approx 0.070$). A drop in $R^2$ of 0.005 on an $R^2$ near 0.3 is not enough for $n = 1000$ to be sure.

> **Solution 5.6**
>
> (a) Since $\mathrm{SSR} = \mathrm{SST}(1 - R^2)$ in each regression with the same dependent variable, $\mathrm{SSR}_r - \mathrm{SSR}_{ur} = \mathrm{SST}(R^2_{ur} - R^2_r)$ and $\mathrm{SSR}_{ur} = \mathrm{SST}(1 - R^2_{ur})$. Substituting, $\mathrm{SST}$ cancels from numerator and denominator, leaving $F = \dfrac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n - K - 1)}$.
>
> (b) The mean of the ten log wages is $(2.492 + 2.884)/2 = 2.688$. Women's deviations: $-0.288, -0.228, -0.228, -0.128, -0.108$, squares sum to $0.21496$. Men's deviations: $-0.028, 0.112, 0.152, 0.332, 0.412$, squares sum to $0.31640$. $\mathrm{SST} = 0.53136$. Then $R^2_{ur} = 1 - 0.00504/0.53136 = 0.99051$ and $R^2_r = 1 - 0.02552/0.53136 = 0.95197$. $F = \dfrac{(0.99051 - 0.95197)/1}{(1 - 0.99051)/6} = \dfrac{0.03854}{0.001581} = 24.4$, agreeing with $24.38$ (the small difference is rounding of the $R^2$ values; the unrounded calculation returns $24.38$).

> **Solution 5.7**
>
> (a) $t = 0.090/0.04936 = 1.823$.
>
> (b) $F = \dfrac{(0.007833 - 0.00504)/1}{0.00504/6} = \dfrac{0.002793}{0.00084} = 3.325$, and $t^2 = 1.823^2 = 3.325$.
>
> (c) With one restriction, the increase in SSR from imposing it equals $\hat\delta^2$ times the residual sum of squares of $D$ partialled on the other regressors, and dividing by $s^2$ gives exactly the square of $\hat\delta/\mathrm{se}(\hat\delta)$. The critical values also agree: $t_{6,\,0.975}^2 = 2.447^2 = 5.987 = F_{1,6,\,0.95}$.

> **Solution 5.8**
>
> (a) 4 (the sex dummy times each of the four race dummies). (b) 4 (schooling times each race dummy). (c) 8 (each of $X$, $X^2$ times four race dummies). (d) The separate regressions for men and women have $2 \times (1 + 7) = 16$ parameters, versus $1 + 8 = 9$ in the base model, so 7 new variables: the sex dummy already exists, and the new interactions are sex times four race dummies, $S$, $X$ and $X^2$. (e) The base model has $K = 8$, the unrestricted $K = 12$. So $q = 4$ in the numerator, and the denominator has $2000 - 12 - 1 = 1987$ degrees of freedom: $F_{4,\,1987}$.

> **Solution 5.9**
>
> Common part: $1.10 + 0.060 \times 16 + 0.040 \times 18 - 0.0007 \times 324 = 1.10 + 0.96 + 0.72 - 0.2268 = 2.5532$. White women: $2.5532$. Asian women: $2.5532 - 0.02 = 2.5332$. Asian men: $2.5332 + 0.20 + 0.06 = 2.7932$. Black men: $2.5532 + 0.20 - 0.08 - 0.05 = 2.6232$, and White men are $2.7532$, so the Black-White gap among men is $2.6232 - 2.7532 = -0.13$ (which is $-0.08 - 0.05$). The Asian male-female gap is $2.7932 - 2.5332 = 0.26$, the same as for the 25-year-old. All ten cells shifted up together by $2.5532 - 2.0657 = 0.4875$; the gaps depend only on the interaction coefficients because the model is additive in the other variables.

> **Solution 5.10**
>
> (a) (Why the two facts hold: by Theorem 4.3 the common slope is the regression of $Y$ on the residual of $X$ after regressing it on $1$ and $D$; by Theorem 5.1 that residual is $X_i - \bar X_g$, which gives the pooled within-group ratio; and the normal equations for the constant and for $D$ make the residuals sum to zero within each group, so each line passes through its group's mean point.) Common slope: $\sum_g S_{XY}^{(g)}/\sum_g S_{XX}^{(g)} = (0.920 + 2.200)/(40 + 40) = 3.12/80 = 0.039$. Each group's fitted line passes through its mean point: women $\hat a_0 = 2.492 - 0.039 \times 6 = 2.258$; men $\hat a_1 = 2.884 - 0.039 \times 8 = 2.572$. So $\hat\beta_0 = 2.258$, $\hat\beta_1 = 0.039$, $\hat\delta = 2.572 - 2.258 = 0.314$, matching the regression output.
>
> (b) Substitute $X = X' + c$: $\beta_0 + \beta_1(X' + c) + \delta D + \gamma D(X' + c) = (\beta_0 + \beta_1c) + \beta_1X' + (\delta + \gamma c)D + \gamma DX'$. Same fitted values, so same SSR; the intercept becomes $\beta_0 + \beta_1c$, the dummy becomes $\delta + \gamma c$ and the interaction is unchanged. For $c = 7$: intercept $2.354 + 0.023 \times 7 = 2.515$, dummy $0.090 + 0.032 \times 7 = 0.314$, interaction $0.032$.
>
> (c) Write $\Delta\bar Y = \bar Y_1 - \bar Y_0$, $\Delta\bar X = \bar X_1 - \bar X_0$ and $w = S_{XX}^{(1)}/(S_{XX}^{(0)} + S_{XX}^{(1)})$. From part (a), the common slope is $b_w = (S_{XY}^{(0)} + S_{XY}^{(1)})/(S_{XX}^{(0)} + S_{XX}^{(1)}) = (1 - w)\hat b_0 + w\hat b_1$, because $S_{XY}^{(g)} = \hat b_gS_{XX}^{(g)}$; and since each parallel line passes through its own group's mean point, the parallel-lines dummy coefficient is $\hat\delta_{\text{par}} = (\bar Y_1 - b_w\bar X_1) - (\bar Y_0 - b_w\bar X_0) = \Delta\bar Y - b_w\Delta\bar X$. By Theorem 5.2 the interacted lines are the separate lines, $\hat a_g = \bar Y_g - \hat b_g\bar X_g$, so the interacted gap at $x$ is $(\hat a_1 + \hat b_1x) - (\hat a_0 + \hat b_0x) = \Delta\bar Y + \hat b_1(x - \bar X_1) - \hat b_0(x - \bar X_0)$. Now $x^* = (1 - w)\bar X_1 + w\bar X_0$, so $x^* - \bar X_1 = -w\Delta\bar X$ and $x^* - \bar X_0 = (1 - w)\Delta\bar X$. Substituting, the gap at $x^*$ is $\Delta\bar Y - [w\hat b_1 + (1 - w)\hat b_0]\Delta\bar X = \Delta\bar Y - b_w\Delta\bar X = \hat\delta_{\text{par}}$. ∎ For the ten workers $w = 1/2$, so $x^* = (6 + 8)/2 = 7$ and the gap there is $0.090 + 0.032 \times 7 = 0.314$, as found in Worked example 5.3.

> **Solution 5.11**
>
> By Theorem 5.1 with base $h$, the constant is $\bar Y_h$ and the coefficient of group $g$ is $\bar Y_g - \bar Y_h$. With base 1 the coefficients were $\hat\gamma_g = \bar Y_g - \bar Y_1$ and $\hat\gamma_h = \bar Y_h - \bar Y_1$, so $\bar Y_g - \bar Y_h = \hat\gamma_g - \hat\gamma_h$, and $\hat\alpha' = \bar Y_h = \hat\alpha + \hat\gamma_h$. The fitted value of every observation in group $g$ is still $\bar Y_g$ and hence the residuals and the SSR are unchanged.
>
> Check: base White gave $\hat\alpha = 3.2$, $\hat\gamma_B = -0.2$, $\hat\gamma_O = 0.2$, $\hat\gamma_W = 0$. With base Other: constant $3.2 + 0.2 = 3.4$; White: $0 - 0.2 = -0.2$; Black: $-0.2 - 0.2 = -0.4$. These are the values found in the example.

> **Solution 5.12**
>
> $q = 2$ (the two schooling-by-race interactions). Unrestricted regressors: $S$, Black, Other, $X$, $X^2$, male, plus two interactions: $K_{ur} = 8$, so $n - K_{ur} - 1 = 2391$. $F = \dfrac{(420.0 - 418.2)/2}{418.2/2391} = \dfrac{0.9}{0.17491} = 5.146$. This exceeds 2.9995, so we reject: the return to schooling is not the same across the three groups ($p \approx 0.006$). The test says that at least one of the two groups' returns differs from the White return; to see which, look at the two interaction coefficients or test them one at a time.

> **Solution 5.13**
>
> (a) $z = (0.104 - 0.120)/0.02 = -0.8$, same sign, $t = 5.2$ significant: close. (b) $z = (0.060 - 0.120)/0.02 = -3.0$: not close. (c) The signs differ: not close; since yours is not significant ($t = -0.33$) and the published value is 0.040, check whether the published coefficient was itself significant; either way the sign is wrong. (d) The magnitude matches ($z = 0$), but your standard error of 0.12 gives $t = 1.25$, insignificant, while the published coefficient is significant: fails the significance criterion.
>
> What to check next when the verdict is "not close": the sample restrictions (age, work status, wage bounds), the definition and coding of the variable, the top-coding treatment, which weights and which controls are in the column, and whether you have the right year's extract. For (d), a standard error that large suggests that your sample is much smaller or noisier than the one in the paper.

> **Solution 5.14**
>
> (a) $F = \dfrac{(650.616 - 648.838)/2}{648.838/3992} = \dfrac{0.8890}{0.16253} = 5.47 > 3.00$: reject, $p = 0.0042$. The union wage structure differs from the non-union one.
>
> (b) The two tests ask different questions. The $t$ statistic of $CU$ asks whether $CU$ adds anything *once $SU$ is already in the model*; the $F$ test asks whether the two together add anything to the base regression. Here the union difference runs mainly through schooling ($t = -2.73$ for $SU$), so the pair improves the fit enough to reject even though $CU$ adds little given $SU$: one strong component is enough to make the joint test significant. The correlation of 0.73 matters for the interpretation: because $CU$ and $SU$ overlap, the $CU$ coefficient was about twice as large when $SU$ was omitted (Worked example 5.9), so the individual verdict on $CU$ depends on which other interaction is in the model, whereas the joint verdict does not have to divide the credit between them. (For $q = 2$ the $F$ statistic can be written in terms of the two $t$ statistics and the estimated correlation $r$ of the two coefficient estimates as $F = (t_1^2 + t_2^2 - 2rt_1t_2)/(2(1 - r^2))$, an identity we state without proof; with $t_1 = -0.94$, $t_2 = -2.73$ and $r = -0.31$ here, it returns $5.49$, which is $5.47$ before the inputs are rounded.)
>
> (c) $0.152$ is the union gap at zero schooling and no computer use, an extrapolation far outside the data (and estimated with a large standard error, 0.092). At 13 years of schooling without a computer: $0.1522 - 0.0199 \times 13 = 0.1522 - 0.2587 = -0.1065$, about the same size as the $-0.124$ of the base model.

> **Solution 5.15**
>
> (a) The omitted variables formula gives bias $= \gamma\delta = 0.12 \times 0.5 = 0.06$ log points.
>
> (b) If pencils have no causal effect, then the whole $0.09$ is selection bias of the pencil regression. If the selection bias is the same for computers, the causal computer effect is $0.12 - 0.09 = 0.03$, a quarter of the estimated premium.
>
> (c) First, the selection into pencil use and into computer use need not be the same: pencil users and computer users may differ in different unobserved ways. Second, pencils may not have a zero causal effect (a placebo is only as good as the assumption that it is inert), and the estimates themselves are noisy, so $0.12 - 0.09$ has its own standard error. The argument shows that the regression cannot separate effect from selection, not what the true effect is.

> **Solution 5.16**
>
> (a) False. $\mathrm{SSR}_r \geq \mathrm{SSR}_{ur}$ always (Theorem 5.3), however poor the restricted model, so $F \geq 0$. A bad restriction makes $F$ large, not negative. (b) True, for a single restriction on the classical model: $F = t^2$ and the $p$-values coincide (Theorem 5.5). Theorem 5.5 is stated for $\beta_j = 0$, but any single linear restriction can be put in that form by reparametrising: for $\beta_1 + \beta_2 = 1$, write $\theta = \beta_1 + \beta_2 - 1$, so that $Y - X_2 = \beta_0 + \beta_1(X_1 - X_2) + \theta X_2 + \varepsilon$ has the same fit as the original model and the restriction is $\theta = 0$. (c) False. Using the identity quoted in Solution 5.14(b), $F = (t_1^2 + t_2^2 - 2rt_1t_2)/(2(1 - r^2))$ with $r$ the estimated correlation of the two coefficient estimates: two $t$ statistics of $1.9$ each give $F = 3.61$ if the estimates are uncorrelated ($r = 0$) and $F = 7.22$ if $r = -0.5$ (as happens when the two regressors are positively correlated). Both exceed the large-sample 5 percent critical value of about $3.00$, although neither $t$ reaches $1.96$. (d) True: the interacted model contains the restricted one, so its SSR cannot be larger (Theorem 5.3), and $R^2$ cannot fall. (e) False: it shows that the slopes differ in the data; the reasons (education quality, occupation, discrimination, selection) are not identified by the regression. (f) False: four, because the base (White) has no dummy; ten is the number of cells.

> **Solution 5.17**
>
> (a) Four cells, four parameters. The model's prediction in cell $(j, k)$ is $c_{jk}$ with $c_{00} = \alpha$, $c_{10} = \alpha + \beta_1$, $c_{01} = \alpha + \beta_2$, $c_{11} = \alpha + \beta_1 + \beta_2 + \gamma$; the map from parameters to the four cell predictions is one-to-one. As in the proof of Theorem 5.1, the SSR is a sum of four separate terms $\sum_{i \in \text{cell}}(Y_i - c_{jk})^2$, minimised by the cell means, $\hat c_{jk} = \bar Y_{jk}$. Inverting: $\hat\alpha = \bar Y_{00}$, $\hat\beta_1 = \bar Y_{10} - \bar Y_{00}$, $\hat\beta_2 = \bar Y_{01} - \bar Y_{00}$, $\hat\gamma = \bar Y_{11} - \hat\alpha - \hat\beta_1 - \hat\beta_2 = \bar Y_{11} - \bar Y_{10} - \bar Y_{01} + \bar Y_{00}$, which equals $(\bar Y_{11} - \bar Y_{01}) - (\bar Y_{10} - \bar Y_{00})$.
>
> (b) Cell means: $\bar Y_{00} = 20$, $\bar Y_{10} = 24$, $\bar Y_{01} = 23$, $\bar Y_{11} = 31$. So $\hat\alpha = 20$, $\hat\beta_1 = 4$, $\hat\beta_2 = 3$, $\hat\gamma = (31 - 23) - (24 - 20) = 8 - 4 = 4$.
>
> (c) $\hat\gamma$ is the *difference between two differences*: the effect of switching $D_1$ on when $D_2 = 1$ ($8$) minus the effect when $D_2 = 0$ ($4$). Chapter 6 calls this a difference-in-differences.

## 5.11 Summary

A dummy variable shifts the level of the regression for a group; a regression on a full set of group dummies simply reproduces the group means, and which group is left out changes the coefficients but not the fit. An interaction lets a slope differ by group, and a fully interacted regression is the same as separate regressions for the groups. Once a dummy is interacted with $X$, its own coefficient is the gap at $X = 0$, not an overall gap, so it can change size or sign without anything having changed in the data. The $F$ statistic, built from the increase in the sum of squared residuals when $q$ restrictions are imposed, tests several coefficients at once, reduces to $t^2$ when $q = 1$, and has an exact $F$ distribution under normal errors. Not rejecting is not accepting: low power is common, as the simulated race tests show. A close replication means the same sign, the same significance and a magnitude near the published one. And no amount of interaction testing changes the causal question raised by the pencils critique.

- Dummies: $G$ categories need $G - 1$ dummies plus a constant. Coefficients are differences from the base group.
- Interactions: $E[Y \mid X, D] = (\beta_0 + \delta D) + (\beta_1 + \gamma D)X$; $\gamma = 0$ means parallel lines. The gap is $\delta + \gamma X$.
- Counting: new variables equal the number of interaction terms; this is $q$ in the test.
- $F = \dfrac{(\mathrm{SSR}_r - \mathrm{SSR}_{ur})/q}{\mathrm{SSR}_{ur}/(n - K - 1)}$; $F_{1,\,m} = t_m^2$; reject for large $F$.
- Replication: same sign, same significance, $|z| \leq 1$ (this book's rule); side-by-side tables.
- A significant interaction is a statement about association, not about causes.

## Sources

Course materials (MIT OpenCourseWare, 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum; https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/):

- Syllabus and Readings pages: Lecture 12a, "Dummy variables and interactions; testing linear restrictions using F-tests". The lecture note text is not in the retained materials; the exposition follows the topic title and the problem sets.
- Problem Set IV (due April 12), Part B, question 2c to 2e: experience profile by sex with an F-test, return to schooling by race with an F-test, full race-by-sex interactions with predicted wages for a 25-year-old with 12 years of schooling. Exercises 4 to 9 and 12 are adapted in spirit from these questions, with invented numbers.
- Problem Set V, Part B: the replication of Krueger (1993), the closeness standard, the side-by-side tables, and tasks 6 and 7 on union status and race. Exercises 13 and 14 are adapted from it. Problem Set V also lists Wooldridge problems 8.1, 8.2, 8.5, C8.5, 10.1, C10.5, 12.1 and C12.10, and Problem Set IV lists 5.1, C5.2, 6.4, 7.3, 7.5 and C7.10; these were not used.
- Readings page: A. Krueger, "How Computers Have Changed the Wage Structure: Evidence from Micro Data", Quarterly Journal of Economics 108(1), February 1993, 33-60, and J. DiNardo and J. S. Pischke, "The Returns to Computer Use Revisited: Have Pencils Changed the Wage Structure Too?", Quarterly Journal of Economics 112(1), February 1997, 291-303. Neither paper is in the retained materials. The discussion of the second is limited to its title and to the omitted variables argument; its own conclusion, as stated in Section 5.9, is from the author's recollection and should be checked.

Author-created material beyond the course: all data sets, the simulation of Section 5.8, the one-standard-error rule for replication closeness, the proofs of Theorems 5.1 to 5.5 (the retained course materials use these results in the problem sets but contain no proofs), the $x^*$ result of Worked example 5.3 and Exercise 10(c), the omitted-variable illustration of Section 5.9, and the conjectures about race and computer use in Section 5.8.

Supplementary (not course material): the use of Cochran's theorem in the proof sketch of Theorem 5.4 is standard textbook mathematics (for example in Wooldridge, the course's textbook).
