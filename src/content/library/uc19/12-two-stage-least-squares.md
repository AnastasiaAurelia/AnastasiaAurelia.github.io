## 12.1 One coefficient, two standard errors

Chapter 9 ended with a puzzle printed in the 14.32 recitation notes on implementing instrumental variables. Using David Card's sample of 3010 men, the notes run the same estimation twice in SAS. The first time, they do it by hand: a regression of years of education (educ) on the college-proximity dummy nearc4, then a second regression of log wages (lwage) on the *fitted values* of education from the first regression. The second time, they hand the whole job to a SAS procedure built for the purpose, PROC SYSLIN with the option 2SLS. The two printouts agree on the coefficient to every printed digit, 0.18806 and 0.188063. They disagree on its standard error: 0.02067 by hand, 0.026291 from the procedure.

Two numbers for the precision of one estimate cannot both be right. Which one is, and why does the other fail? That question is the practical heart of this chapter. Answering it requires understanding what the two regressions actually compute, and the answer pays off well beyond Card's data, because the two-regression recipe is how instrumental variables are used in almost all applied work. The recitation notes say it plainly: "Practically, IV is usually implemented through a process called two-stage least squares (2SLS)."

There is a second, less visible trap. As soon as the equation of interest contains control variables (a demand equation with day-of-the-week dummies, a wage equation with experience), the recipe has to be followed exactly, and the most natural shortcut gives the wrong answer. A later recitation, "Additional Notes on 2SLS and Simultaneous Equations", warns students that including only the instrument in the first stage "will give you the wrong answer!" and calls the reason "mechanical" and "quite tedious to show". We shall show it, and it will turn out not to be tedious at all once regression anatomy from Chapter 4 is put to work.

The chapter follows the course's second lecture on simultaneous equations, whose topics are listed as IV for the simultaneous equations model, two-stage least squares, and the sampling variance of 2SLS estimates. We derive 2SLS, prove that it reproduces the IV estimator of Chapter 9 exactly, compute its correct standard errors, explain the first-stage rule for covariates, extend the method to several instruments, and then apply it to the problem that closes the course: Problem Set VI's estimation of the demand for whiting at the Fulton Fish Market, including its last question, which asks for the joint estimation of two demand equations by *three*-stage least squares.

## 12.2 The two stages

### The model and the first stage

Keep the notation of Chapter 9. Person $i$ has log wage $y_i$ and years of schooling $S_i$, and the equation we care about is

$$
y_i = \alpha + \rho S_i + u_i ,
$$

where $\rho$ is the causal return to a year of school and the error $u_i$ collects everything else that affects earnings, including unmeasured ability. Because ability also affects schooling, $S_i$ and $u_i$ are correlated, so OLS is inconsistent: its probability limit is $\rho + \operatorname{Cov}(S, u)/\operatorname{Var}(S)$. A variable that is correlated with schooling but not with the error is an **instrument**: an instrument $z$ satisfies $\operatorname{Cov}(z, S) \ne 0$ (relevance, "there is a first stage") and $\operatorname{Cov}(z, u) = 0$ (exclusion). Chapter 9 showed that these two conditions identify the causal effect as a ratio of covariances, $\rho = \operatorname{Cov}(y, z)/\operatorname{Cov}(S, z)$.

The recitation notes set up two-stage least squares by writing the relationship between schooling and the instrument as a second equation:

$$
S_i = \pi_0 + \pi z_i + \eta_i .
$$

This is the **first stage**: the population regression of the endogenous variable on the instrument. Here $\pi_0$ is its intercept, $\pi$ its slope (how many extra years of school the instrument produces), and $\eta_i$ (Greek "eta") its error, which is uncorrelated with $z_i$ by the definition of a population regression. It is worth being clear about what $\eta_i$ is *not*: it is not uncorrelated with $u_i$. The part of schooling that the instrument does not explain contains the effect of ability, which is the reason OLS fails in the first place.

### Fitted values: keeping the part of schooling the instrument explains

The first stage splits schooling into two pieces,

$$
S_i = \underbrace{\pi_0 + \pi z_i}_{\text{explained by the instrument}} + \underbrace{\eta_i}_{\text{everything else}} .
$$

The first piece is a linear function of $z_i$, and $z_i$ is uncorrelated with $u_i$. So the first piece is uncorrelated with $u_i$ too. It is a "clean" version of schooling: it moves only because the instrument moves. All of the troublesome correlation with ability sits in the second piece.

In a sample we do not know $\pi_0$ and $\pi$, so we estimate them by OLS and form the **fitted values** (the course writes them $\hat S$, read "S hat"):

$$
\hat S_i = \hat\pi_0 + \hat\pi z_i , \qquad \hat\eta_i = S_i - \hat S_i .
$$

Here $\hat\pi_0$ and $\hat\pi$ are the OLS intercept and slope of the regression of $S$ on $z$, and $\hat\eta_i$ is the first-stage residual.

### The second stage

The idea of 2SLS is to run the regression we wanted, but with the clean version of schooling in place of schooling itself. The recitation notes list the procedure in four steps:

1. Regress $S$ on $z$.
2. Using the estimated parameters, compute the fitted values $\hat S$.
3. Regress $y$ on $\hat S$.
4. The estimated slope from step 3 is the IV estimator.

Call the slope from step 3 $\hat\rho_{2SLS}$ and its intercept $\hat\alpha_{2SLS}$. Why should the slope estimate $\rho$? Substitute $S_i = \hat S_i + \hat\eta_i$ into the equation of interest:

$$
y_i = \alpha + \rho \hat S_i + \underbrace{\big(u_i + \rho\hat\eta_i\big)}_{\text{second-stage error}} .
$$

The regression of $y$ on $\hat S$ has a composite error $u_i + \rho\hat\eta_i$. For OLS to work, that error must be uncorrelated with the regressor $\hat S_i$. It is, in large samples, for two separate reasons. The first part, $u_i$, is uncorrelated with $\hat S_i$ because $\hat S_i$ is (approximately) a linear function of the instrument. The second part, $\rho\hat\eta_i$, is uncorrelated with $\hat S_i$ *exactly*, in every sample, because a regression residual is always uncorrelated with the fitted values of its own regression (Chapter 3). Hold on to this second reason; it is the key to Section 12.5.

### An analogy, and where it fails

Think of a radio picking up a song mixed with static. The song is the part of schooling that the instrument moves; the static is the part that moves with ability. Step 1 is a filter tuned to the frequency of the instrument: it passes whatever in schooling varies in step with $z$ and blocks everything else. Step 3 then asks how earnings respond to the filtered signal. Because the static never reaches the second regression, it cannot bias the answer.

The analogy breaks in two places. A radio filter can be made almost perfect, but the first stage is *estimated*, so in a finite sample a little static always leaks through (the fitted values depend on the sample's $\hat\pi$, which is itself correlated with the errors). This leak is the source of the finite-sample bias of 2SLS, which is small when the first stage is strong and serious when it is weak (Section 12.7). And the filtered signal is weaker than the original: the instrument typically explains only a small share of the variation in schooling, so the second regression has much less variation to work with, and its estimate is less precise than OLS. In Card's data the first stage explains 2 percent of the variance of education.

> **Worked example 12.1: two stages by hand**
>
> Ten invented workers are split by an instrument $z$ (1 if they grew up near a college). The five with $z = 0$ have schooling $S = 11, 12, 12, 13, 12$ and log wages $y = 2.30, 2.40, 2.45, 2.55, 2.40$. The five with $z = 1$ have $S = 13, 12, 14, 14, 12$ and $y = 2.55, 2.45, 2.70, 2.65, 2.50$. (The return of 15 log points per year built into these numbers is deliberately large so that the arithmetic is easy to follow.)
>
> *Step 1, the first stage.* With a dummy regressor, the OLS slope is the difference in group means and the intercept is the mean of the $z = 0$ group (Chapter 3). The means of $S$ are $60/5 = 12$ and $65/5 = 13$, so $\hat\pi_0 = 12$ and $\hat\pi = 13 - 12 = 1$: growing up near a college goes with one more year of school.
>
> *Step 2, the fitted values.* $\hat S_i = 12 + 1\cdot z_i$, which is 12 for every worker with $z = 0$ and 13 for every worker with $z = 1$. The fitted values have thrown away all the variation in schooling *within* each group; only the difference between the groups survives.
>
> *Step 3, the second stage.* The regressor $\hat S$ takes only the two values 12 and 13, so the regression of $y$ on $\hat S$ is a line through the two group means of $y$, which are $12.10/5 = 2.42$ and $12.85/5 = 2.57$. The slope is $\hat\rho_{2SLS} = (2.57 - 2.42)/(13 - 12) = 0.15$, and the intercept is $\hat\alpha_{2SLS} = 2.42 - 0.15 \times 12 = 0.62$.
>
> *Comparison with OLS.* The OLS regression of $y$ on actual schooling uses $\sum_i (S_i - \bar S)^2 = 8.5$ and $\sum_i (S_i - \bar S)(y_i - \bar y) = 1.025$ (with $\bar S = 12.5$), giving a slope of $1.025/8.5 = 0.1206$. In these invented data OLS is below 2SLS, as it is in Card's sample.
>
> *Sanity check against Chapter 9.* With a binary instrument, the IV estimator is the Wald estimator: the difference in mean outcomes divided by the difference in mean treatment, $(2.57 - 2.42)/(13 - 12) = 0.15$. The two-stage recipe reproduced it.

The figure shows the two stages side by side. In the left panel, each worker's schooling is plotted against the instrument, with the first-stage line joining the two group means; the fitted values are the two points on that line. In the right panel, log wages are plotted against the fitted values: every worker sits in one of two vertical columns, and the second-stage line passes through the two column means. Notice that the right panel discards the spread of schooling within each column. That is exactly the variation that ability contaminates.

<!-- visual:f12-1 -->

## 12.3 Why two-stage least squares is instrumental variables

### The theorem and the recitation's proof

The worked example produced the IV estimate. That was not a coincidence of the numbers. The recitation notes state that the 2SLS slope "is numerically equivalent to the IV estimator" and prove it. Here is the result with the proof written out in full.

> **Theorem 12.1 (2SLS equals IV with one instrument)**
>
> In a sample in which $z$ is not constant and $\sum_i (z_i - \bar z)(S_i - \bar S) \ne 0$, let $\hat S_i = \hat\pi_0 + \hat\pi z_i$ be the fitted values from the OLS regression of $S$ on $z$. Then the OLS slope of $y$ on $\hat S$ equals the IV estimator:
>
> $\hat\rho_{2SLS} = \dfrac{\widehat{\operatorname{Cov}}(y, \hat S)}{\widehat{\operatorname{Var}}(\hat S)} = \dfrac{\widehat{\operatorname{Cov}}(y, z)}{\widehat{\operatorname{Cov}}(S, z)} = \hat\rho_{IV}$,
>
> and the 2SLS intercept equals the IV intercept $\bar y - \hat\rho_{IV}\bar S$. The same identity holds for population quantities, with $\pi = \operatorname{Cov}(S, z)/\operatorname{Var}(z)$.

Here $\widehat{\operatorname{Cov}}$ and $\widehat{\operatorname{Var}}$ are sample covariances and variances; whether they divide by $n$ or $n - 1$ does not matter, because the same divisor appears in every numerator and denominator and cancels.

**Proof.** The second stage is a simple regression of $y$ on $\hat S$, so its slope is the sample covariance of $y$ and $\hat S$ over the sample variance of $\hat S$ (Chapter 3). Now use two facts about covariances: adding a constant changes nothing, and a constant factor comes out (out once from a covariance, squared from a variance). Since $\hat S_i = \hat\pi_0 + \hat\pi z_i$,

$$
\widehat{\operatorname{Cov}}(y, \hat S) = \hat\pi\,\widehat{\operatorname{Cov}}(y, z), \qquad \widehat{\operatorname{Var}}(\hat S) = \hat\pi^2\,\widehat{\operatorname{Var}}(z) .
$$

The first-stage slope is $\hat\pi = \widehat{\operatorname{Cov}}(S, z)/\widehat{\operatorname{Var}}(z)$, which is nonzero by assumption. Substituting,

$$
\hat\rho_{2SLS}
= \frac{\hat\pi\,\widehat{\operatorname{Cov}}(y, z)}{\hat\pi^2\,\widehat{\operatorname{Var}}(z)}
= \frac{\widehat{\operatorname{Cov}}(y, z)}{\hat\pi\,\widehat{\operatorname{Var}}(z)}
= \frac{\widehat{\operatorname{Cov}}(y, z)}{\dfrac{\widehat{\operatorname{Cov}}(S, z)}{\widehat{\operatorname{Var}}(z)}\,\widehat{\operatorname{Var}}(z)}
= \frac{\widehat{\operatorname{Cov}}(y, z)}{\widehat{\operatorname{Cov}}(S, z)} .
$$

For the intercept: the second-stage line passes through the point of means $(\bar{\hat S}, \bar y)$. The mean of the fitted values equals the mean of $S$, because the first-stage residuals sum to zero. So $\hat\alpha_{2SLS} = \bar y - \hat\rho_{2SLS}\bar S$, which is the IV intercept. The population version is the same calculation with population moments. ∎

The proof is the recitation's chain of equalities, in which the notes substitute $\hat S = \frac{\operatorname{cov}(S, z)}{\operatorname{var}(z)}\, z$ (the intercept can be dropped because it does not affect covariances), pull the constant out of the numerator once and out of the denominator squared, and cancel.

Two features of the theorem deserve emphasis.

- **It is an identity, not an approximation.** The equality holds in every sample, to every decimal place, not just in the limit. That is why the Card printouts show the same coefficient twice. Consistency of 2SLS is then inherited from consistency of IV (Theorem 9.1): no new probability argument is needed.
- **It needs $\hat\pi \ne 0$.** If the instrument has no sample correlation with schooling, every fitted value equals $\bar S$, the second-stage regressor is constant, and the slope is undefined: the recipe divides by zero in the same place where the IV ratio does.

### A second reading: the fitted value as the instrument

There is another way to write the 2SLS slope that generalises better. Write $\dot a_i = a_i - \bar a$ for the deviation of any variable from its sample mean. The first-stage residual $\hat\eta_i$ has two properties shared by all OLS residuals: it sums to zero, and it is uncorrelated with the fitted values, $\sum_i \dot{\hat S}_i\,\hat\eta_i = 0$. Since $S_i = \hat S_i + \hat\eta_i$,

$$
\sum_i \dot{\hat S}_i\, S_i = \sum_i \dot{\hat S}_i\, \hat S_i + \sum_i \dot{\hat S}_i\,\hat\eta_i = \sum_i \dot{\hat S}_i^{\,2} .
$$

So the denominator of the second-stage slope, $\sum_i \dot{\hat S}_i^{\,2}$, can be replaced by $\sum_i \dot{\hat S}_i S_i$:

$$
\hat\rho_{2SLS} = \frac{\sum_i \dot{\hat S}_i\, y_i}{\sum_i \dot{\hat S}_i^{\,2}} = \frac{\sum_i \dot{\hat S}_i\, y_i}{\sum_i \dot{\hat S}_i\, S_i} .
$$

The right-hand side is the IV estimator of Chapter 9 with $\hat S$ used *as the instrument* for $S$. With one instrument this is just Theorem 12.1 again (rescaling an instrument does not change an IV estimate). But the form matters later: when there are several instruments, $\hat S$ is the particular combination of them that 2SLS uses, and the formula tells us that 2SLS is IV with that combination as its single instrument.

### Indirect least squares, Wald and 2SLS

Chapter 11 promised a proof that, in an exactly identified equation, indirect least squares and two-stage least squares give the same number. With one instrument and no other exogenous variables, ILS divides the reduced-form slope of $y$ on $z$ by the first-stage slope of $S$ on $z$:

$$
\hat\rho_{ILS} = \frac{\widehat{\operatorname{Cov}}(y, z)/\widehat{\operatorname{Var}}(z)}{\widehat{\operatorname{Cov}}(S, z)/\widehat{\operatorname{Var}}(z)} = \frac{\widehat{\operatorname{Cov}}(y, z)}{\widehat{\operatorname{Cov}}(S, z)} ,
$$

which is $\hat\rho_{IV}$ and so, by Theorem 12.1, $\hat\rho_{2SLS}$. When $z$ is a dummy, all three are the Wald estimator. Section 12.5 extends the equality to equations with included exogenous variables, which is the case Chapter 11 needed.

> **Worked example 12.2: the Card printouts agree**
>
> The recitation's "First Stage" printout reports $\hat\pi = 0.82902$ for nearc4. The "Second Stage" printout regresses lwage on the fitted values educhat and reports a slope of 0.18806 and an intercept of 3.76747. The "2SLS with PROC SYSLIN" printout reports 0.188063 and 3.767472. By Theorem 12.1 these must agree, and they do to all printed digits.
>
> A further check uses the analysis-of-variance tables. In a simple regression, the model sum of squares is the squared slope times the sum of squared deviations of the regressor. For the second stage the regressor is educhat, whose sum of squared deviations is the first stage's model sum of squares, 448.60420. So the second-stage model sum of squares should be $0.18806^2 \times 448.6042 = 0.0353666 \times 448.6042 = 15.8655$. The printout reports 15.86603; the small difference comes from rounding the slope to five digits (with 0.188063 the product is 15.8660).

## 12.4 Standard errors: why the second stage gets them wrong

### What the second-stage residuals measure

The coefficient from the manual second stage is right. Its standard error is not. The recitation notes say why in one sentence: once we have a consistent estimate of the coefficient, "we use S, not $\hat S$, to compute the residuals." Let us see what this means and why it matters.

Every standard error formula for a regression coefficient has the same structure: an estimate of the error variance divided by a measure of how much the regressor varies. The second-stage regression estimates the error variance from its own residuals,

$$
\hat e_i = y_i - \hat\alpha_{2SLS} - \hat\rho_{2SLS}\,\hat S_i \qquad\text{(second-stage residuals)} .
$$

But the error in the equation we care about is $u_i = y_i - \alpha - \rho S_i$, with *actual* schooling. Its natural estimate is

$$
\hat u_i = y_i - \hat\alpha_{2SLS} - \hat\rho_{2SLS}\,S_i \qquad\text{(structural residuals)} .
$$

The two differ by a multiple of the first-stage residual. Subtracting,

$$
\hat e_i - \hat u_i = \hat\rho_{2SLS}\,(S_i - \hat S_i) = \hat\rho_{2SLS}\,\hat\eta_i ,
\qquad\text{so}\qquad
\hat e_i = \hat u_i + \hat\rho_{2SLS}\,\hat\eta_i .
$$

The second-stage residual is the structural residual *plus* $\hat\rho_{2SLS}$ times the part of schooling that the first stage did not explain. That extra term has nothing to do with the uncertainty in the earnings equation. It is there because the second stage pretends that the worker's schooling was $\hat S_i$, when the worker actually had $S_i$ years. Squaring and summing,

$$
\sum_i \hat e_i^{\,2} = \sum_i \hat u_i^{\,2} + \hat\rho_{2SLS}^{\,2}\sum_i \hat\eta_i^{\,2} + 2\hat\rho_{2SLS}\sum_i \hat u_i\,\hat\eta_i .
$$

The middle term is positive. The last term can have either sign, because $\hat u_i$ contains ability and so does $\hat\eta_i$. So the manual residual sum of squares can be larger or smaller than the correct one, and there is no simple rule of thumb that says the manual standard error is "too small" or "too large". In Worked example 12.3 below the manual one is more than twice too large; in Card's data it is too small.

### The sampling variance of 2SLS

What should the error variance be divided by? The following result, which the course lists as "sampling variance of 2SLS estimates", answers that.

> **Theorem 12.2 (sampling variance of 2SLS, one instrument)**
>
> Suppose the observations are a random sample, $z$ is a valid instrument with $\pi \ne 0$, $E[u \mid z] = 0$ and $\operatorname{Var}(u \mid z) = \sigma_u^2$ (homoskedasticity). Then for large $n$, $\hat\rho_{2SLS}$ is approximately normal with mean $\rho$ and variance
>
> $\operatorname{Var}(\hat\rho_{2SLS}) \approx \dfrac{\sigma_u^2}{\sum_i \dot{\hat S}_i^{\,2}} = \dfrac{\sigma_u^2}{\hat\pi^2\sum_i \dot z_i^{\,2}}$,
>
> where $\sigma_u^2$ is the variance of the structural error $u = y - \alpha - \rho S$. It is estimated by $s_u^2 = \sum_i \hat u_i^{\,2}/(n - 2)$, using the structural residuals.

**Proof sketch.** By Theorem 12.1, $\hat\rho_{2SLS} = \hat\rho_{IV}$, so its large-sample distribution is the one found in Theorem 9.3: approximately normal, centred on $\rho$, with variance $\sigma_u^2\operatorname{Var}(z)/[n\operatorname{Cov}(z, S)^2]$. Replace the population moments by sample moments: $n\operatorname{Var}(z) \approx \sum_i\dot z_i^{\,2}$ and $n\operatorname{Cov}(z, S) \approx \sum_i \dot z_i S_i = \hat\pi\sum_i \dot z_i^{\,2}$. The variance becomes $\sigma_u^2\sum_i\dot z_i^{\,2}/(\hat\pi\sum_i\dot z_i^{\,2})^2 = \sigma_u^2/(\hat\pi^2\sum_i\dot z_i^{\,2})$. Finally $\dot{\hat S}_i = \hat\pi\dot z_i$, so $\hat\pi^2\sum_i\dot z_i^{\,2} = \sum_i\dot{\hat S}_i^{\,2}$. The error variance in Theorem 9.3 is the variance of $u$, the structural error, which is why it is estimated from $\hat u_i$. ∎

Read the formula as a recipe. The denominator, $\sum_i \dot{\hat S}_i^{\,2}$, is exactly what the manual second stage divides by: it is the variation in its regressor. The *numerator* is where the manual second stage goes wrong. It plugs in $s_e^2 = \sum_i \hat e_i^{\,2}/(n - 2)$, an estimate of the variance of the composite error $u + \rho\eta$, instead of $s_u^2$, the variance of $u$. That gives a simple repair:

$$
\operatorname{SE}_{\text{correct}} = \operatorname{SE}_{\text{manual}} \times \frac{s_u}{s_e} = \operatorname{SE}_{\text{manual}} \times \sqrt{\frac{\sum_i \hat u_i^{\,2}}{\sum_i \hat e_i^{\,2}}} .
$$

Every standard error in the second stage, including the intercept's, is off by the same factor, because all of them share the same estimate of the error variance.

Two further remarks. First, the homoskedasticity assumption plays the same role here as for OLS. Without it, the variance is $\sum_i \dot{\hat S}_i^{\,2}\hat u_i^{\,2}/(\sum_i \dot{\hat S}_i^{\,2})^2$ in large samples, the 2SLS analogue of the robust standard errors of Chapter 7, again with structural residuals. (Beyond the course: modern software reports these "heteroskedasticity-robust 2SLS standard errors" on request; SAS's PROC SYSLIN as used in 14.32 reports the homoskedastic version.) Second, the theorem is a large-sample result. Like every IV result it can be a poor guide when the first stage is weak, a point taken up in Section 12.7.

> **Worked example 12.3: correct and manual standard errors by hand**
>
> Return to the ten workers of Worked example 12.1, with $\hat\alpha_{2SLS} = 0.62$, $\hat\rho_{2SLS} = 0.15$, fitted values 12 (for $z = 0$) and 13 (for $z = 1$).
>
> *Structural residuals* use actual schooling: $\hat u_i = y_i - 0.62 - 0.15\,S_i$. For the first worker, $S = 11$ gives a prediction of $0.62 + 1.65 = 2.27$ and a residual of $2.30 - 2.27 = 0.03$. All ten residuals are $0.03, -0.02, 0.03, -0.02, -0.02$ and $-0.02, 0.03, -0.02, -0.07, 0.08$. Their squares sum to $\sum\hat u_i^{\,2} = 0.016$.
>
> *Second-stage residuals* use the fitted values: $\hat e_i = y_i - 0.62 - 0.15\,\hat S_i$, that is $y_i - 2.42$ in the first group and $y_i - 2.57$ in the second. They are $-0.12, -0.02, 0.03, 0.13, -0.02$ and $-0.02, -0.12, 0.13, 0.08, -0.07$, with $\sum\hat e_i^{\,2} = 0.076$.
>
> *Check the decomposition.* The first-stage residuals are $\hat\eta = S - \hat S = -1, 0, 0, 1, 0$ and $0, -1, 1, 1, -1$, so $\sum\hat\eta_i^{\,2} = 6$, and $\sum\hat u_i\hat\eta_i = -0.03 - 0.02 - 0.03 - 0.02 - 0.07 - 0.08 = -0.25$. Then $0.016 + 0.15^2 \times 6 + 2 \times 0.15 \times (-0.25) = 0.016 + 0.135 - 0.075 = 0.076$, as it must be.
>
> *Standard errors.* The regressor variation is $\sum\dot{\hat S}_i^{\,2} = 10 \times 0.5^2 = 2.5$. With $n - 2 = 8$ degrees of freedom, $s_u^2 = 0.016/8 = 0.002$ and $s_e^2 = 0.076/8 = 0.0095$. So
>
> $\operatorname{SE}_{\text{correct}} = \sqrt{0.002/2.5} = \sqrt{0.0008} = 0.0283$ and $\operatorname{SE}_{\text{manual}} = \sqrt{0.0095/2.5} = \sqrt{0.0038} = 0.0616$.
>
> The manual standard error is more than twice the correct one: the correction factor is $\sqrt{0.016/0.076} = 0.459$, and $0.0616 \times 0.459 = 0.0283$. A researcher using the manual number would report a 95 percent confidence interval of $0.15 \pm 1.96 \times 0.0616 = [0.029, 0.271]$ instead of the correct $0.15 \pm 1.96 \times 0.0283 = [0.095, 0.205]$.

The figure makes the difference between the two sets of residuals visible. Both panels show the same estimated line, $y = 0.62 + 0.15\,s$. In the left panel each worker is placed at their actual schooling, and the short vertical segments are the structural residuals. In the right panel each worker is moved horizontally to their fitted schooling, 12 or 13, and the segments are the second-stage residuals. Moving the worker with 11 years to 12 years pushes the line up under them by $0.15$, and their residual changes from $+0.03$ to $-0.12$. The line is the same; only the horizontal positions change.

<!-- visual:f12-2 -->

> **Worked example 12.4: repairing the Card printouts**
>
> The manual "Second Stage" printout reports an error mean square of $s_e^2 = 0.19175$ (sum of squares 576.77560 on 3008 degrees of freedom) and a standard error of 0.02067 for educhat. PROC SYSLIN reports an error mean square of $s_u^2 = 0.310091$ (sum of squares 932.7531 on 3008 degrees of freedom), computed from residuals with actual education.
>
> *The correction factor* is $s_u/s_e = \sqrt{0.310091/0.19175} = \sqrt{1.617163} = 1.27168$.
>
> *Slope.* $0.02067 \times 1.27168 = 0.026286$, against the printed 0.026291 (the gap is the rounding of 0.02067 to four significant digits).
>
> *Intercept.* $0.27433 \times 1.27168 = 0.34886$, against the printed 0.348862.
>
> *Test statistics.* The manual $t$-statistic is $0.18806/0.02067 = 9.10$; the correct one is $0.188063/0.026291 = 7.153$, which is what SYSLIN prints (7.15). With one regressor, $F = t^2$: SYSLIN's $F$ of 51.17 equals both $7.153^2 = 51.17$ and the model mean square divided by the correct error mean square, $15.86603/0.310091 = 51.166$; the manual $F$ of 82.74 is $15.86603/0.19175 = 82.74$. Both $F$ statistics share the same numerator; only the error variance differs.
>
> Here the manual standard error is *too small*, by about 21 percent ($1 - 1/1.27168 = 0.214$). In Worked example 12.3 it was too large. The decomposition of $\sum\hat e_i^{\,2}$ explains both: in Card's data the cross term $2\hat\rho\sum\hat u_i\hat\eta_i$ is strongly negative.

### Goodness of fit after 2SLS

The SYSLIN printout contains a curiosity worth a moment. Its "Corrected Total" sum of squares is 592.6416, the same as in the OLS printout, because it is just $\sum_i (y_i - \bar y)^2$. But its error sum of squares, 932.7531, is *larger* than the total. The usual definition $R^2 = 1 - \mathrm{SSE}/\mathrm{SST}$ would give $1 - 932.7531/592.6416 = -0.574$, a negative number. For OLS this is impossible, because OLS chooses its coefficients to minimise the sum of squared residuals, and a line with zero slope already achieves SST. 2SLS does not minimise $\sum\hat u_i^{\,2}$: it chooses the line that makes the residuals uncorrelated with the instrument. Its residuals can therefore be larger than those of a flat line, and the identity SST = model SS + SSE fails (here $15.866 + 932.753 \ne 592.642$).

The R-square that SYSLIN prints, 0.01673, equals $15.86603/(15.86603 + 932.7531) = 0.016725$, a model-to-(model plus error) ratio rather than $1 - \mathrm{SSE}/\mathrm{SST}$. Neither number measures what OLS's $R^2$ measures. The lesson is simple: after 2SLS, do not read the $R^2$ as a measure of anything important. The purpose of 2SLS is to estimate a causal coefficient, not to fit $y$ well; OLS will always fit better, because it is allowed to use the variation in schooling that is contaminated by ability.

## 12.5 Covariates: the first stage must contain every exogenous variable

### Included exogenous variables and excluded instruments

Real equations have control variables. The recitation notes on 2SLS and simultaneous equations use the generic market model that Chapter 11 studied:

$$
\begin{aligned}
\text{demand:}\quad q &= \alpha_0 + \alpha_1 p + \alpha_2 x + \varepsilon\\
\text{supply:}\quad q &= \beta_0 + \beta_1 p + \beta_2 z + \nu ,
\end{aligned}
$$

where $q$ is quantity, $p$ is price, $x$ is an exogenous demand shifter (Chapter 11's holiday dummy), $z$ is an exogenous supply shifter (the storm dummy), and $\varepsilon$, $\nu$ are the demand and supply shocks. In the demand equation, the three right-hand-side variables play three different roles:

- $p$ is **endogenous**: it is determined jointly with $q$ and is correlated with $\varepsilon$ (Chapter 11's simultaneous equations bias).
- $x$ is an **included exogenous variable**: it is uncorrelated with $\varepsilon$ and appears in the demand equation with its own coefficient $\alpha_2$. In a wage equation, experience or region dummies play this role; they are often simply called *covariates* or *controls*.
- $z$ is an **excluded instrument**: it is uncorrelated with $\varepsilon$, it moves price (through supply), and it does *not* appear in the demand equation. The exclusion of $z$ from demand is what identifies $\alpha_1$.

The recitation's closing sentence on the subject is the right definition to memorise: "The instrument is the excluded variable in the 2nd stage." (One earlier sentence of the notes calls $x$ "the instrument"; the SAS code and this closing rule make clear that, for the demand equation, the instrument is $z$ and $x$ is the included exogenous variable.)

Both kinds of exogenous variable are uncorrelated with the error, and in the language of software both are "instruments". That is why the recitation's SAS code lists both:

```
proc syslin data=one 2sls;
  endogenous p;
  instruments x z;
  model q = p x;
```

The `instruments` statement lists every exogenous variable in the system; the `model` statement shows which of them are included in the equation being estimated. The difference between the two lists, here $z$, is the set of excluded instruments. Chapter 11's order condition says how big that difference must be: at least as many excluded instruments as endogenous right-hand-side variables.

### The correct procedure, and the recitation's warning

The notes give the 2SLS procedure for the demand slope as:

1. Regress $p$ on $x$ and $z$.
2. Collect the predicted values $\hat p$.
3. Regress $q$ on $\hat p$ and $x$.

In step 3 the regression equation is $q = \alpha_0 + \alpha_1\hat p + \alpha_2 x + [\varepsilon + \alpha_1(p - \hat p)]$: the notes write the composite error explicitly. The emphasis is on step 1: "in the first stage of 2SLS, we regress p on all exogenous variables, not just the instrument". And the warning for software users is blunt: listing only $z$ as an instrument "will give you the wrong answer!"

Why? The composite error in step 3 has two parts, and the second-stage OLS regression is consistent only if *both* parts are uncorrelated with *both* regressors, $\hat p$ and $x$.

- The first part, $\varepsilon$, is uncorrelated with $x$ (exogeneity) and with $\hat p$ (a linear function of the exogenous $x$ and $z$, at least in large samples).
- The second part, $\alpha_1(p - \hat p)$, is $\alpha_1$ times the first-stage residual. An OLS residual is *exactly* uncorrelated, in every sample, with every regressor of its own regression and with its fitted values. If the first stage includes $x$, the residual is uncorrelated with $x$ and with $\hat p$. Both conditions hold.

Now suppose $x$ is left out of step 1, so the first stage is $p$ on $z$ alone, with fitted values $\hat p'$ and residuals $p - \hat p'$. These residuals are uncorrelated with $z$ and $\hat p'$, but not with $x$: holidays raise prices, so on holidays the price tends to be above what $z$ alone predicts. Step 3 still includes $x$ as a regressor, so now its error is correlated with one of its regressors, and OLS in step 3 is biased. The bias does not stay in the coefficient on $x$: because $x$ is correlated with $\hat p'$ whenever $x$ and $z$ are correlated, it spills into the coefficient on price.

That is the mechanical reason in words. The next two theorems turn it into exact formulas.

### What correct 2SLS computes

Write the equation of interest in general form with one endogenous variable $S$, one included exogenous variable $x$ and one excluded instrument $z$:

$$
y = \alpha + \rho S + \gamma x + u ,
$$

with $x$ and $z$ both uncorrelated with $u$. (For the demand equation, read $y = q$, $S = p$, $\rho = \alpha_1$, $\gamma = \alpha_2$.) Let $\tilde z_i$ be the residual from the sample regression of $z$ on a constant and $x$: the part of the instrument that the covariate does not predict.

> **Theorem 12.3 (2SLS with a covariate is IV with the covariate partialled out)**
>
> Let $\hat S$ be the fitted values from the OLS regression of $S$ on $1$, $x$ and $z$, with coefficients $\hat\pi_0, \hat\pi_x, \hat\pi_z$. Suppose $1$, $x$, $z$ are not collinear in the sample (so $\sum_i\tilde z_i^{\,2} > 0$) and $\hat\pi_z \ne 0$. Then the coefficient on $\hat S$ in the OLS regression of $y$ on $1$, $\hat S$ and $x$ is
>
> $\hat\rho_{2SLS} = \dfrac{\sum_i \tilde z_i\, y_i}{\sum_i \tilde z_i\, S_i}$,
>
> the sample analogue of the recitation's $\operatorname{Cov}(\tilde q, \tilde z)/\operatorname{Cov}(\tilde p, \tilde z)$.

**Proof.** We use regression anatomy in the sample (Theorem 4.3, the Frisch–Waugh–Lovell theorem) twice. It says that in a multiple regression, the coefficient on one regressor equals $\sum_i r_i y_i/\sum_i r_i^2$, where $r_i$ is the residual from regressing that regressor on all the *other* regressors.

*In the second stage*, the other regressors are $1$ and $x$. Regress $\hat S_i = \hat\pi_0 + \hat\pi_x x_i + \hat\pi_z z_i$ on $1$ and $x$. The part $\hat\pi_0 + \hat\pi_x x_i$ is already a linear function of $1$ and $x$, so it is fitted perfectly and leaves no residual; the part $\hat\pi_z z_i$ leaves residual $\hat\pi_z\tilde z_i$ (residuals are linear: the residual of a multiple of $z$ is that multiple of the residual of $z$). So $r_i = \hat\pi_z\tilde z_i$ and

$$
\hat\rho_{2SLS} = \frac{\sum_i \hat\pi_z\tilde z_i\, y_i}{\sum_i \hat\pi_z^2\tilde z_i^{\,2}} = \frac{\sum_i \tilde z_i\, y_i}{\hat\pi_z\sum_i \tilde z_i^{\,2}} .
$$

*In the first stage*, the coefficient on $z$ in the regression of $S$ on $1$, $x$, $z$ is, by the same theorem, $\hat\pi_z = \sum_i\tilde z_i S_i/\sum_i\tilde z_i^{\,2}$. Substituting, $\hat\pi_z\sum_i\tilde z_i^{\,2} = \sum_i \tilde z_i S_i$, and the formula follows. ∎

The theorem is the recitation's derivation in sample form. The IV formula for an equation with a covariate requires partialling the covariate out of the instrument; 2SLS performs that partialling automatically, but only because $x$ is in the first stage. It also settles Chapter 11's promise in full: the indirect least squares estimate $\hat\pi_{qz}/\hat\pi_{pz}$ equals $\sum\tilde z_i q_i/\sum\tilde z_i p_i$ (Section 11.7), which is now seen to be the 2SLS estimate. For Chapter 11's hundred market days, 2SLS returns exactly the ILS demand slope $-1.92/0.48 = -4.00$.

Is the formula consistent? Substitute $y_i = \alpha + \rho S_i + \gamma x_i + u_i$ into the numerator. Residuals from a regression on $1$ and $x$ sum to zero and are uncorrelated with $x$, so $\sum_i\tilde z_i\alpha = 0$ and $\sum_i\tilde z_i x_i = 0$, leaving

$$
\hat\rho_{2SLS} = \rho + \frac{\sum_i \tilde z_i\, u_i}{\sum_i \tilde z_i\, S_i} .
$$

Dividing top and bottom by $n$, the numerator converges to $\operatorname{Cov}(\tilde z, u) = 0$ (since $\tilde z$ is, in the limit, a linear combination of $1$, $x$, $z$) and the denominator to $\operatorname{Cov}(\tilde z, S) = \pi_z\operatorname{Var}(\tilde z) \ne 0$. So $\hat\rho_{2SLS}$ converges to $\rho$.

### What goes wrong without the covariate

> **Theorem 12.4 (leaving the covariate out of the first stage)**
>
> Let $\hat S'_i = a + b z_i$ be the fitted values from regressing $S$ on $1$ and $z$ only, with $b \ne 0$, and let $\rho'$, $\gamma'$ be the coefficients on $\hat S'$ and $x$ in the OLS regression of $y$ on $1$, $\hat S'$ and $x$. With $\hat\rho_{2SLS}$, $\hat\gamma_{2SLS}$ the correct 2SLS coefficients of Theorem 12.3 and $\hat\pi_x, \hat\pi_z$ the correct first-stage coefficients,
>
> (a) $\rho' = \hat\rho_{2SLS}\,\hat\pi_z/b$, and
>
> (b) $\gamma' = \hat\gamma_{2SLS} + \hat\rho_{2SLS}\,\hat\pi_x$.
>
> In large samples, $\rho'$ converges to $\rho\,\pi_z/(\pi_z + \pi_x\delta)$, where $\delta$ is the population slope of $x$ on $z$ (assume $\pi_z + \pi_x\delta \ne 0$), and it is inconsistent unless $\pi_x\delta = 0$ (or $\rho = 0$, when both the true and the limiting value are zero).

**Proof.** The two second stages regress $y$ on the same set of variables in disguise. The correct one uses $1$, $\hat S$, $x$, and since $\hat S = \hat\pi_0 + \hat\pi_x x + \hat\pi_z z$ with $\hat\pi_z \ne 0$, every linear combination of $1$, $\hat S$, $x$ is a linear combination of $1$, $x$, $z$ and vice versa. The wrong one uses $1$, $\hat S'$, $x$, and since $\hat S' = a + bz$ with $b \ne 0$, the same is true. Two regressions of $y$ on regressors that span the same space produce the same fitted values (Chapter 4: least squares picks the closest point in that space, and there is only one). So for every observation

$$
\hat\alpha_{2SLS} + \hat\rho_{2SLS}(\hat\pi_0 + \hat\pi_x x_i + \hat\pi_z z_i) + \hat\gamma_{2SLS}x_i = \alpha' + \rho'(a + b z_i) + \gamma' x_i .
$$

Both sides are linear in $x_i$ and $z_i$, and as long as $1$, $x$, $z$ are not collinear the coefficients must match. Matching the coefficients on $z_i$: $\hat\rho_{2SLS}\hat\pi_z = \rho' b$, which is (a). Matching on $x_i$: $\hat\rho_{2SLS}\hat\pi_x + \hat\gamma_{2SLS} = \gamma'$, which is (b).

For the limit: $\hat\rho_{2SLS}$ converges to $\rho$, $\hat\pi_z$ to $\pi_z$, and $b$, the simple-regression slope of $S$ on $z$, converges by the omitted variables formula (Theorem 4.6) to the long-regression coefficient plus the omitted coefficient times the auxiliary slope: $\pi_z + \pi_x\delta$. ∎

The theorem shows exactly how wrong the shortcut is.

- **The coefficient on the endogenous variable** is scaled by $\hat\pi_z/b$: the partial first-stage coefficient divided by the simple one. The shortcut divides the right reduced-form effect by the wrong first-stage effect. The two coincide only when $x$ does not help predict $S$ given $z$ ($\hat\pi_x = 0$) or when $x$ and $z$ are uncorrelated in the sample (then the simple and partial slopes are equal, as Chapter 4 showed for uncorrelated regressors).
- **The coefficient on the covariate** is wrong even when $x$ and $z$ are uncorrelated: it absorbs $\hat\rho\hat\pi_x$, the indirect effect of $x$ through $S$, because the shortcut's fitted values no longer carry the part of $S$ that $x$ predicts. (Exercise 8 is an example.)
- **The fitted values are the same**, which is why nothing in the second-stage printout looks odd. The mistake is invisible unless you know to look for it.

There is a third mistake that is easy to confuse with this one: leaving $x$ out of *both* stages. That is not a mechanical error but a specification error. The IV estimate becomes $\widehat{\operatorname{Cov}}(y, z)/\widehat{\operatorname{Cov}}(S, z)$, and since $y$ now contains $\gamma x$ in its error, the instrument is valid only if $z$ is uncorrelated with $x$. In the limit the estimate converges to $\rho + \gamma\operatorname{Cov}(x, z)/\operatorname{Cov}(S, z)$.

> **Worked example 12.5: right and wrong first stages on eight market days**
>
> An invented sample of eight days at a fish market records a pre-holiday dummy $x$ (included in demand), a storm dummy $z$ (excluded from demand, the instrument), log price $\ln p$ and log quantity $\ln q$. Storms happened to fall on two of the three pre-holiday days but on only one of the five ordinary days, so $x$ and $z$ are positively correlated in the sample. The data are in the table below.

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| holiday $x$ | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| storm $z$ | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| $\ln p$ | 0.10 | 0.30 | $-0.10$ | 0.10 | $-0.30$ | $-0.20$ | $-0.25$ | $-0.15$ |
| $\ln q$ | 8.55 | 8.40 | 8.90 | 8.30 | 8.70 | 8.65 | 8.75 | 8.55 |

> **Worked example 12.5, continued: the computation**
>
> *Partial out $x$ from $z$.* Because $x$ is a dummy, the regression of $z$ on $1$ and $x$ fits the mean of $z$ in each $x$ group: $2/3$ on holiday days and $1/5$ on ordinary days. So $\tilde z = 1/3, 1/3, -2/3$ on days 1 to 3 and $0.8, -0.2, -0.2, -0.2, -0.2$ on days 4 to 8.
>
> *Correct 2SLS (Theorem 12.3).* $\sum\tilde z_i\ln p_i = \tfrac13(0.10 + 0.30) - \tfrac23(-0.10) + 0.8(0.10) - 0.2(-0.30 - 0.20 - 0.25 - 0.15) = 0.1333 + 0.0667 + 0.08 + 0.18 = 0.46$. Similarly $\sum\tilde z_i\ln q_i = \tfrac13(16.95) - \tfrac23(8.90) + 0.8(8.30) - 0.2(34.65) = 5.65 - 5.9333 + 6.64 - 6.93 = -0.5733$. So $\hat\alpha_{1,2SLS} = -0.5733/0.46 = -1.246$.
>
> *The correct first stage.* $\sum\tilde z_i^{\,2} = 2\cdot\tfrac19 + \tfrac49 + 0.64 + 4(0.04) = 1.4667$, so $\hat\pi_z = 0.46/1.4667 = 0.3136$. The full first stage is $\widehat{\ln p} = -0.2227 + 0.1136\,x + 0.3136\,z$: a storm raises the price by about 31 log points holding the holiday effect fixed.
>
> *The shortcut.* Regressing $\ln p$ on $z$ alone gives the difference in mean log price between stormy and calm days: $(0.10 + 0.30 + 0.10)/3 - (-0.10 - 0.30 - 0.20 - 0.25 - 0.15)/5 = 0.1667 + 0.2 = 0.3667$. This simple slope is larger than the partial one, because storms in this sample came disproportionately before holidays, when prices are high anyway. By Theorem 12.4(a), the shortcut's demand elasticity is $-1.246 \times 0.3136/0.3667 = -1.066$: about 14 percent too small in absolute value. The second-stage regression with the shortcut's fitted values reproduces this number exactly.
>
> *The covariate's coefficient.* Correct 2SLS gives $\hat\alpha_2 = 0.351$; the shortcut gives $0.351 + (-1.246)(0.1136) = 0.209$, by Theorem 12.4(b).
>
> *Two more estimates, for comparison.* OLS of $\ln q$ on $\ln p$ and $x$ gives $-1.175$. Ignoring the holiday entirely (IV with $z$ alone and no $x$) gives $(8.4167 - 8.71)/0.3667 = -0.2933/0.3667 = -0.80$, because the stormy days are disproportionately high-demand days.

Four different numbers for the same elasticity from the same eight days: $-1.246$, $-1.066$, $-1.175$ and $-0.80$. Only the first uses the exogenous variation correctly.

How large is the error from the shortcut in general? By Theorem 12.4 it converges to $\rho$ times $\pi_z/(\pi_z + \pi_x\delta)$. The figure plots this ratio against the correlation between the covariate and the instrument (when $x$ and $z$ both have variance 1, the slope $\delta$ equals their correlation), for a first stage with $\pi_z = 0.5$ and three values of $\pi_x$. When the covariate does not affect the endogenous variable ($\pi_x = 0$) the curve is flat at 1 and the shortcut is harmless; when it matters, a modest correlation between covariate and instrument is enough to halve or double the estimate. Note that the error can go in either direction, and it can even flip the sign of the estimate when $\pi_z + \pi_x\delta$ changes sign.

<!-- visual:f12-3 -->

## 12.6 Two-stage least squares in general

### The matrix form

With several covariates, several instruments, or several endogenous variables, the two-stage recipe stays the same, and matrix notation keeps it compact. Collect the $n$ observations of the outcome in a column vector $\mathbf{y}$. Put the right-hand-side variables of the structural equation, a column of ones, the endogenous variables and the included exogenous variables, as columns of an $n$ by $k$ matrix $\mathbf{X}$. Put *all* exogenous variables, a column of ones, the included exogenous variables and the excluded instruments, as columns of an $n$ by $L$ matrix $\mathbf{Z}$. The equation is $\mathbf{y} = \mathbf{X}\boldsymbol\beta + \mathbf{u}$, with $\boldsymbol\beta$ the $k$ coefficients. The order condition says $L \ge k$.

For the demand equation of Section 12.5, row $i$ of $\mathbf{X}$ is $(1, p_i, x_i)$, row $i$ of $\mathbf{Z}$ is $(1, x_i, z_i)$, and $k = L = 3$.

The first stage regresses every column of $\mathbf{X}$ on $\mathbf{Z}$. The OLS fitted values of a vector $\mathbf{v}$ regressed on $\mathbf{Z}$ are $\mathbf{P}_Z\mathbf{v}$, where

$$
\mathbf{P}_Z = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'
$$

is the **projection matrix** onto the columns of $\mathbf{Z}$ ($\mathbf{Z}'$ is the transpose, and $\mathbf{Z}'\mathbf{Z}$ must be invertible, which means no exogenous variable is an exact linear combination of the others). So the first-stage fitted values of all regressors at once are $\hat{\mathbf{X}} = \mathbf{P}_Z\mathbf{X}$. Notice what happens to the columns of $\mathbf{X}$ that are themselves columns of $\mathbf{Z}$, the constant and $x$: regressing a variable on a set that contains it fits it perfectly, so those columns pass through the first stage unchanged. Only the endogenous columns are replaced by fitted values. This is the matrix statement of the recitation's rule. If $x$ were left out of $\mathbf{Z}$, its column would be replaced by its projection on the other exogenous variables, which is not the procedure anyone intends.

The second stage regresses $\mathbf{y}$ on $\hat{\mathbf{X}}$:

$$
\hat{\boldsymbol\beta}_{2SLS} = (\hat{\mathbf{X}}'\hat{\mathbf{X}})^{-1}\hat{\mathbf{X}}'\mathbf{y} = (\mathbf{X}'\mathbf{P}_Z\mathbf{X})^{-1}\mathbf{X}'\mathbf{P}_Z\mathbf{y} .
$$

The second equality uses two properties of a projection: it is symmetric ($\mathbf{P}_Z' = \mathbf{P}_Z$) and projecting twice is the same as projecting once ($\mathbf{P}_Z\mathbf{P}_Z = \mathbf{P}_Z$). Both follow from the formula: $(\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}')' = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'$ because $\mathbf{Z}'\mathbf{Z}$ is symmetric, and $\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}' = \mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'$. Hence $\hat{\mathbf{X}}'\hat{\mathbf{X}} = \mathbf{X}'\mathbf{P}_Z'\mathbf{P}_Z\mathbf{X} = \mathbf{X}'\mathbf{P}_Z\mathbf{X}$.

The same properties give $\hat{\mathbf{X}}'\hat{\mathbf{X}} = \hat{\mathbf{X}}'\mathbf{X}$, so also $\hat{\boldsymbol\beta}_{2SLS} = (\hat{\mathbf{X}}'\mathbf{X})^{-1}\hat{\mathbf{X}}'\mathbf{y}$: 2SLS is IV with the first-stage fitted values as instruments, the matrix version of the "second reading" in Section 12.3.

**Exactly identified case.** When $L = k$, the matrix $\mathbf{Z}'\mathbf{X}$ is square. If it is invertible (the rank condition), $(\mathbf{X}'\mathbf{P}_Z\mathbf{X})^{-1} = (\mathbf{Z}'\mathbf{X})^{-1}(\mathbf{Z}'\mathbf{Z})(\mathbf{X}'\mathbf{Z})^{-1}$, and multiplying by $\mathbf{X}'\mathbf{P}_Z\mathbf{y} = \mathbf{X}'\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\mathbf{Z}'\mathbf{y}$ cancels everything except

$$
\hat{\boldsymbol\beta}_{2SLS} = (\mathbf{Z}'\mathbf{X})^{-1}\mathbf{Z}'\mathbf{y} ,
$$

the IV estimator, which solves the $k$ sample moment conditions $\mathbf{Z}'(\mathbf{y} - \mathbf{X}\boldsymbol\beta) = \mathbf{0}$: the residuals are exactly uncorrelated with every exogenous variable. For the data of Worked example 12.5 this formula gives $(8.3906, -1.2464, 0.3507)$, the constant, the price elasticity and the holiday coefficient.

**Sampling variance.** Under homoskedasticity the estimated covariance matrix of $\hat{\boldsymbol\beta}_{2SLS}$ is $s_u^2(\mathbf{X}'\mathbf{P}_Z\mathbf{X})^{-1}$, with $s_u^2 = \hat{\mathbf{u}}'\hat{\mathbf{u}}/(n - k)$ and $\hat{\mathbf{u}} = \mathbf{y} - \mathbf{X}\hat{\boldsymbol\beta}_{2SLS}$, computed with the actual $\mathbf{X}$. The manual second stage reports $s_e^2(\hat{\mathbf{X}}'\hat{\mathbf{X}})^{-1}$ with $s_e^2$ from $\mathbf{y} - \hat{\mathbf{X}}\hat{\boldsymbol\beta}$. The matrix is the same; the error variance differs. For the coefficient on a single endogenous variable with covariates, regression anatomy turns the formula into $s_u^2/(\hat\pi_z^2\sum_i\tilde z_i^{\,2})$, Theorem 12.2 with the covariates partialled out.

### Several instruments: 2SLS as the best combination

Chapter 11 left a question open. When an equation is overidentified, each excluded instrument on its own gives an IV estimate, and in a sample they disagree. Indirect least squares had no rule for combining them. Two-stage least squares does.

> **Theorem 12.5 (2SLS with two instruments is a weighted average of the two IV estimates)**
>
> Let $S$ be the single endogenous regressor in $y = \alpha + \rho S + u$, with two excluded instruments $z_1$, $z_2$ and no covariates, where $1$, $z_1$, $z_2$ are not collinear in the sample. Let $\hat\pi_1$, $\hat\pi_2$ be the coefficients on $z_1$, $z_2$ in the first stage of $S$ on $1$, $z_1$, $z_2$ (not both zero, so that $\hat S$ is not constant), and let $\hat\rho_j = \sum_i\dot z_{ji}y_i/\sum_i\dot z_{ji}S_i$ be the IV estimate using $z_j$ alone (dots denote deviations from means). Then
>
> $\hat\rho_{2SLS} = w\,\hat\rho_1 + (1 - w)\,\hat\rho_2$, with $w = \dfrac{\hat\pi_1\sum_i\dot z_{1i}S_i}{\hat\pi_1\sum_i\dot z_{1i}S_i + \hat\pi_2\sum_i\dot z_{2i}S_i}$.

**Proof.** The deviation of the fitted value from its mean is $\dot{\hat S}_i = \hat\pi_1\dot z_{1i} + \hat\pi_2\dot z_{2i}$. By the second reading of Section 12.3, $\hat\rho_{2SLS} = \sum_i\dot{\hat S}_i y_i/\sum_i\dot{\hat S}_i S_i$. Expand the numerator and use the definition of $\hat\rho_j$, which says $\sum_i\dot z_{ji}y_i = \hat\rho_j\sum_i\dot z_{ji}S_i$:

$$
\sum_i\dot{\hat S}_i y_i = \hat\pi_1\sum_i\dot z_{1i}y_i + \hat\pi_2\sum_i\dot z_{2i}y_i = \hat\pi_1\hat\rho_1\sum_i\dot z_{1i}S_i + \hat\pi_2\hat\rho_2\sum_i\dot z_{2i}S_i .
$$

The denominator is $\sum_i\dot{\hat S}_iS_i = \hat\pi_1\sum_i\dot z_{1i}S_i + \hat\pi_2\sum_i\dot z_{2i}S_i$. Dividing gives the weighted average with the stated $w$. ∎

The weights add to one by construction. When the two instruments are uncorrelated in the sample, $\hat\pi_j = \sum_i\dot z_{ji}S_i/\sum_i\dot z_{ji}^{\,2}$, so $\hat\pi_j\sum_i\dot z_{ji}S_i = \hat\pi_j^2\sum_i\dot z_{ji}^{\,2}$, which is the amount of variation in $S$ that instrument $j$ explains. Then the weights are positive and proportional to each instrument's first-stage strength: 2SLS listens more to the instrument that moves the endogenous variable more. When the instruments are correlated, a weight can be negative, which is one reason a combination of instruments should never be read as a simple average of the separate estimates. A standard result that we state without proof is that, under homoskedasticity, 2SLS is the most precise (smallest large-sample variance) of all IV estimators that use linear combinations of the available instruments; that is the sense in which it is the "best" combination.

> **Worked example 12.6: combining two instruments**
>
> A sample of 100 workers is split evenly, 25 to a cell, by two binary instruments: $z_1$ (grew up near a college) and $z_2$ (an invented second instrument, say a tuition subsidy in the state of birth). Because the design is balanced, $z_1$ and $z_2$ are uncorrelated. The cell means are in the table below.

| | $z_2 = 0$ | $z_2 = 1$ |
|---|---|---|
| $z_1 = 0$ | $\bar S = 12.0$, $\bar y = 2.400$ | $\bar S = 12.5$, $\bar y = 2.425$ |
| $z_1 = 1$ | $\bar S = 13.0$, $\bar y = 2.550$ | $\bar S = 13.5$, $\bar y = 2.575$ |

> **Worked example 12.6, continued: the computation**
>
> *First stage.* Within each column, moving from $z_1 = 0$ to $z_1 = 1$ raises mean schooling by 1.0; within each row, moving from $z_2 = 0$ to $z_2 = 1$ raises it by 0.5. So $\hat\pi_1 = 1.0$ and $\hat\pi_2 = 0.5$.
>
> *Reduced forms.* In the same way, $z_1$ raises mean log wages by $0.150$ and $z_2$ by $0.025$.
>
> *Separate IV estimates.* Each is a Wald estimate: $\hat\rho_1 = 0.150/1.0 = 0.15$ and $\hat\rho_2 = 0.025/0.5 = 0.05$.
>
> *Weights.* With 50 workers at each value of each instrument, $\sum\dot z_{ji}^{\,2} = 100 \times 0.25 = 25$ for both. So the weights are proportional to $\hat\pi_1^2 \times 25 = 25$ and $\hat\pi_2^2 \times 25 = 6.25$, giving $w = 25/31.25 = 0.8$.
>
> *2SLS.* $\hat\rho_{2SLS} = 0.8 \times 0.15 + 0.2 \times 0.05 = 0.13$.
>
> *Check from the definition.* The fitted values are $\hat S = 12 + 1.0\,z_1 + 0.5\,z_2$, with mean 12.75, so their deviations in the four cells are $-0.75$, $-0.25$, $0.25$ and $0.75$ (for cells $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$). Then $\sum\dot{\hat S}_iy_i = 25(-0.75 \times 2.400 - 0.25 \times 2.425 + 0.25 \times 2.550 + 0.75 \times 2.575) = 25 \times 0.1625 = 4.0625$ and $\sum\dot{\hat S}_iS_i = 25(-0.75 \times 12 - 0.25 \times 12.5 + 0.25 \times 13 + 0.75 \times 13.5) = 25 \times 1.25 = 31.25$, and $4.0625/31.25 = 0.13$.

The two instruments disagree sharply, 0.15 against 0.05. In real data, a disagreement this large would be a reason to run Chapter 11's test of overidentifying restrictions, and, whatever its outcome, to ask whether the two instruments change schooling for different people with different returns (the theme of Section 11.9).

## 12.7 Reading the first stage

### Strength: the F statistic and the R-squared

Everything in 2SLS rests on the first stage. Card's first-stage printout gives the two numbers to look at: an $F$ statistic of 63.91 and an R-square of 0.0208. They measure different things. The R-square says that growing up near a college explains about 2 percent of the variation in education: most of the variation in schooling has nothing to do with the instrument, which is why the 2SLS standard error is so much larger than the OLS one (Chapter 9 found a factor of $1/\sqrt{0.0208} = 6.9$ from this source alone). The $F$ statistic tests whether the instrument has any explanatory power at all, $H_0: \pi = 0$, and 63.91 rejects it overwhelmingly.

The two are linked by the sample size. With one regressor, $F = (n - 2)R^2/(1 - R^2)$. From the printout, $R^2 = 448.6042/21562 = 0.020805$, and $3008 \times 0.020805/0.979195 = 63.91$. A small $R^2$ is compatible with a large $F$ when the sample is large; in a sample of 300 the same $R^2$ would give $F \approx 6.3$.

### With covariates, test only the excluded instruments

When the first stage contains included exogenous variables, its overall $F$ statistic tests whether *all* first-stage coefficients are zero, including those on the covariates. That is the wrong question. Covariates often predict the endogenous variable very well (age and region predict schooling; days of the week predict demand), but they are not instruments: they are in the structural equation, so they provide no identifying variation. What matters is whether the *excluded* instruments add explanatory power once the covariates are in. The right statistic is the $F$ test of Chapter 5 for the exclusion of the instruments from the first stage:

$$
F_{\text{excl}} = \frac{(R^2_{ur} - R^2_r)/m}{(1 - R^2_{ur})/(n - K - 1)} ,
$$

where $R^2_{ur}$ is the R-squared of the full first stage, $R^2_r$ that of the first stage without the excluded instruments, $m$ the number of excluded instruments and $K$ the number of first-stage regressors other than the constant.

For example, suppose a first stage on $n = 2000$ people with three covariates and one instrument ($K = 4$) has $R^2_{ur} = 0.302$, and that the covariates alone give $R^2_r = 0.300$. The overall $F$ is $(0.302/4)/(0.698/1995) = 215.8$, an impressive number. But the instrument's own $F$ is $(0.002/1)/(0.698/1995) = 5.72$, and that is the number that tells you how much identifying information the instrument carries. With one excluded instrument, $F_{\text{excl}}$ is the square of the instrument's $t$-statistic in the first stage. In Worked example 12.5, for instance, the storm's first-stage $t$-statistic is 4.69, so $F_{\text{excl}} = 22.0$, while the overall first-stage $F$ is 20.7.

### Weak instruments

Why does strength matter beyond precision? Recall the analogy of Section 12.2: the first stage is estimated, and some "static" leaks through. When the first stage is strong, the leak is negligible. When it is weak, the estimated $\hat\pi$ is mostly noise. That noise comes from the first-stage errors $\eta_i$, and $\eta$ is correlated with $u$, so the noise in the fitted values is correlated with the structural error. The result is that 2SLS is biased in the direction of OLS in finite samples, and its standard errors and confidence intervals become unreliable. The limiting case is the clearest: if the instrument had no true effect at all, the fitted values would be pure sampling noise, built from the same data as $S$, and the 2SLS estimate would be centred (in the sense of its median) near the OLS probability limit rather than near $\rho$. With a single instrument its distribution then has such heavy tails that it has no mean at all, which is why "bias" is a loose word for it.

(Beyond the course materials: a widely cited approximation, discussed in Angrist and Pischke's *Mostly Harmless Econometrics*, says that with one endogenous variable the bias of 2SLS is roughly the bias of OLS divided by $F + 1$ (an approximation for equations with at least one overidentifying restriction; with exactly one instrument the mean does not exist, and the figure is only a rough guide to the median), where $F$ is the population analogue of the first-stage $F$ for the excluded instruments. Staiger and Stock (1997) suggested treating $F$ below about 10 as a warning sign. For Card's first stage, $1/(63.91 + 1) = 0.015$: the remaining bias would be about 1.5 percent of the OLS bias.)

The interactive below simulates 2SLS many times, so you can see the sampling distribution that Theorem 12.2 describes and watch it break. Each replication draws a sample from a model with an endogenous $S$, an included covariate $x$ correlated with the instrument $z$, and a structural error correlated with the first-stage error. For each sample it computes OLS, correct 2SLS, the shortcut that omits $x$ from the first stage, and IV that ignores $x$ altogether, together with the manual and the correct standard error of the 2SLS coefficient. Three experiments are worth doing. First, with the defaults, compare the average manual and correct standard errors with the actual spread of the estimates across replications, and the coverage of the two kinds of 95 percent confidence interval: only the correct one covers the truth about 95 percent of the time. Second, set the correlation between $x$ and $z$ to zero and watch the shortcut's histogram move onto the correct one. Third, shrink the instrument's effect $\pi_z$ towards zero: the 2SLS histogram widens, drifts towards the OLS value and grows long tails, and the coverage of even the correct interval falls below 95 percent.

<!-- visual:i12-1 -->

## 12.8 Comparing OLS and 2SLS

### Card's numbers, and the surprise in them

Put the OLS and 2SLS results for Card's sample side by side. OLS gives a return to schooling of 0.05209 (standard error 0.00287); 2SLS gives 0.188063 (standard error 0.026291). The 2SLS estimate is 3.6 times as large. The 95 percent confidence intervals are $0.05209 \pm 1.96 \times 0.00287 = [0.0465, 0.0577]$ for OLS and $0.188063 \pm 1.96 \times 0.026291 = [0.1365, 0.2396]$ for 2SLS. They do not come close to overlapping. (Had we used the manual standard error 0.02067 we would have reported $[0.1476, 0.2286]$: too narrow, though in this case the conclusion would not change.)

The figure shows the three intervals on one axis. The OLS interval is a narrow sliver; the correct 2SLS interval is nine times as wide and centred far to the right; the manual interval sits inside the correct one.

<!-- visual:f12-4 -->

The *direction* of the difference is the surprise. The ability-bias story of Chapter 9 says that more able people get more schooling and would earn more anyway, so OLS should *overstate* the return, and a valid instrument should bring the estimate down. Card's instrument pushes it up. When an IV estimate moves in the opposite direction from the one the motivating story predicts, each possible explanation deserves a hearing.

- **Measurement error.** Reported schooling contains errors. Chapter 10 showed that classical measurement error biases OLS towards zero, and that IV with an instrument unrelated to the measurement error removes that attenuation. If attenuation outweighs ability bias, OLS can be below the truth.
- **Different people, different returns.** The IV estimate reflects the return for the men whose schooling was changed by living near a college. If those are men from families for whom the cost of college was a real barrier, their return to an extra year may be higher than the average return that OLS (roughly) reflects. Section 11.9 showed how an IV estimate weights some margins more than others; the same logic applies here.
- **An invalid instrument.** If living near a college is associated with higher earnings for reasons other than schooling (college towns are often in cities with better-paid jobs), the exclusion restriction fails and the 2SLS estimate is biased upward. Chapter 9 discussed this threat; the recitation notes themselves say the quality of the instrument "has been the subject of debate".
- **Sampling error.** The 2SLS estimate is imprecise, but here the intervals are far apart, so sampling error alone is not a plausible explanation.

The econometrics cannot choose among the first three; that requires knowledge of the setting. What it can do is say whether the difference between OLS and 2SLS is larger than chance.

### Is the difference statistically significant?

(Beyond the course materials, though in the spirit of the endogeneity tests in Wooldridge's Chapter 15, which is on the course reading list.) Under the null hypothesis that schooling is exogenous, both estimators are consistent for the same $\rho$, and OLS is the more precise of the two under homoskedasticity. A classical result, due to Hausman, then says that the variance of the difference is the difference of the variances: $\operatorname{Var}(\hat\rho_{2SLS} - \hat\rho_{OLS}) \approx \operatorname{Var}(\hat\rho_{2SLS}) - \operatorname{Var}(\hat\rho_{OLS})$. For Card,

$$
\operatorname{SE}(\text{difference}) \approx \sqrt{0.026291^2 - 0.00287^2} = \sqrt{0.00069122 - 0.00000824} = \sqrt{0.00068298} = 0.026134 ,
$$

and the test statistic is $(0.188063 - 0.05209)/0.026134 = 0.135973/0.026134 = 5.20$. Exogeneity of schooling is rejected decisively, if one accepts the instrument. (The formula uses two different error variances, which is a common simplification; exact versions use one.)

A regression-based version of the same test is easy to run with the tools of this chapter. Add the first-stage residual $\hat\eta$ to the OLS regression: regress $y$ on $1$, $S$ and $\hat\eta$. Exercise 16 shows that the coefficient on $S$ in this regression is *exactly* the 2SLS estimate: controlling for the part of schooling that the instrument does not explain leaves only the part that it does. The $t$-statistic on $\hat\eta$ tests whether that unexplained part is related to earnings beyond its schooling content, that is, whether schooling is endogenous. This "control function" view gives a third way, after the two readings of Section 12.3, to think about what 2SLS does.

## 12.9 The Fulton Fish Market: the demand for whiting

### What Problem Set VI asks

Part D of Problem Set VI gives students data from Kathryn Graddy's study of the Fulton Fish Market, the wholesale market in New York where dealers sold whiting to buyers who were, among others, Asian and White shop and restaurant owners. Its first two questions are about 2SLS:

1. Combine the data for Asian and White buyers and construct 2SLS estimates of the elasticity of overall demand for whiting, with day-of-the-week dummies as exogenous covariates, in two ways: by manual 2SLS (a second stage on first-stage fitted values with PROC REG) and with PROC SYSLIN.
2. Compare the standard errors from the two methods, explain the difference, and compare the 2SLS estimates with OLS.

The demand equation, in logarithms so that the price coefficient is an elasticity, is

$$
\ln q_t = \alpha_0 + \alpha_1\ln p_t + \delta_2 D_{Tue,t} + \delta_3 D_{Wed,t} + \delta_4 D_{Thu,t} + \delta_5 D_{Fri,t} + \varepsilon_t ,
$$

where $t$ indexes trading days, $q_t$ is the quantity of whiting sold, $p_t$ its average price, and $D_{Tue,t}, \ldots, D_{Fri,t}$ are dummies for the day of the week (Monday is the base). The demand shock $\varepsilon_t$ moves price, so $\ln p_t$ is endogenous, as Chapter 11 showed.

The problem set does not name the instrument in this question. It needs a variable that shifts supply but not demand. (Beyond the retained course materials: in Graddy's work and in the Angrist–Graddy–Imbens paper on the reading list, the instruments are measures of the weather at sea, such as an indicator for stormy days. Rough seas reduce the catch landed and so raise the price, while plausibly leaving the demand of shop and restaurant owners on shore unchanged.) Call the instrument $w_t$.

### Doing it right

Everything in Sections 12.4 and 12.5 applies.

- **The first stage must include the day dummies.** The day dummies are included exogenous variables. If demand differs by weekday and the weather is not exactly balanced across weekdays, a first stage with only $w_t$ would give the wrong elasticity (Theorem 12.4). In SYSLIN, this means listing the day dummies among the instruments as well as in the model, for example (with illustrative variable names) `instruments tue wed thu fri stormy;` together with `model lnq = lnp tue wed thu fri;`.
- **The manual standard errors will differ from SYSLIN's**, and SYSLIN's are the correct ones, because the manual second stage computes its residuals from fitted log price instead of actual log price. There is no way to know in advance whether the manual ones will be larger or smaller.
- **The OLS elasticity should be closer to zero, or even positive.** Theorem 11.1 showed that with demand and supply shocks, OLS converges to a weighted average of the demand and supply slopes. Since the supply slope is positive, OLS is pulled upward from the (negative) demand elasticity. The day dummies remove the predictable weekly part of the demand shocks, but not the rest.

> **Worked example 12.7: the problem set's comparison on invented data**
>
> Use the eight invented days of Worked example 12.5, with the holiday dummy standing in for the day dummies and the storm dummy for the weather instrument. The correct 2SLS estimates are $\hat\alpha_0 = 8.3906$, $\hat\alpha_1 = -1.2464$ and $\hat\alpha_2 = 0.3507$, and the first stage is $\widehat{\ln p} = -0.2227 + 0.1136\,x + 0.3136\,z$.
>
> *Structural residuals*, $\ln q - 8.3906 + 1.2464\ln p - 0.3507x$ with *actual* log price, are $-0.0667$, $0.0326$, $0.0341$, $0.0341$, $-0.0645$, $0.0101$, $0.0478$, $-0.0275$, with sum of squares 0.015135.
>
> *Second-stage residuals*, computed with the fitted log price, have sum of squares 0.034545.
>
> *Standard errors.* There are $n - k = 8 - 3 = 5$ degrees of freedom. By Theorem 12.2 with the covariate partialled out, the variation in the regressor is $\hat\pi_z^2\sum\tilde z_i^{\,2} = 0.31364^2 \times 1.46667 = 0.144275$. So
>
> $\operatorname{SE}_{\text{SYSLIN}} = \sqrt{(0.015135/5)/0.144275} = \sqrt{0.020981} = 0.1449$ and $\operatorname{SE}_{\text{manual}} = \sqrt{(0.034545/5)/0.144275} = \sqrt{0.047888} = 0.2188$.
>
> The correction factor is $\sqrt{0.015135/0.034545} = 0.66191$, and $0.21884 \times 0.66191 = 0.14485$. Here the manual standard error is about 51 percent too large.
>
> *OLS versus 2SLS.* OLS of $\ln q$ on $\ln p$ and $x$ gave $-1.175$, closer to zero than the 2SLS $-1.246$, the direction Theorem 11.1 predicts.

(The problem set's real data have many more days than eight. The point of the example is the mechanics, not the size of the elasticity; nothing here should be read as Graddy's estimate.)

## 12.10 Systems of equations: three-stage least squares

### Two demand curves in one market

The last question of Problem Set VI goes one step further. It asks students to "jointly estimate separate demand equations for Asians and Whites using 3SLS", to test whether the two elasticities are equal with the STEST statement of PROC SYSLIN, and to discuss the result "in light of the fact that Asians appear to pay less for fish than whites."

Write the two demand equations, with $A$ for Asian and $W$ for White buyers:

$$
\begin{aligned}
\ln q_{At} &= a_A + e_A\ln p_{At} + \text{day dummies} + \varepsilon_{At}\\
\ln q_{Wt} &= a_W + e_W\ln p_{Wt} + \text{day dummies} + \varepsilon_{Wt} ,
\end{aligned}
$$

where $q_{gt}$ and $p_{gt}$ are the quantity bought and the average price paid by group $g$ on day $t$, and $e_A$, $e_W$ are the two demand elasticities. (In this section $e_A$, $e_W$ and their estimates $\hat e_A$, $\hat e_W$ are elasticities, not the second-stage residuals $\hat e_i$ of Section 12.4.) Each equation has one endogenous variable, its own price, and the same instrument $w_t$, the weather at sea, which shifts supply to both groups at once. Each equation, on its own, is exactly identified and can be estimated by 2SLS.

Why estimate them together? Because the two demand shocks happen on the same days in the same market. Anything that makes whiting less attractive to buyers on a given day that the day dummies do not capture (an unusually hot day, a holiday not in the data, a rumour about quality) is likely to hit both groups, so $\varepsilon_{At}$ and $\varepsilon_{Wt}$ are correlated. Estimating each equation separately ignores this correlation. That does not make the separate estimates inconsistent, but it creates two problems: when the equations are overidentified the estimates can be less precise than they could be (with exact identification there is no gain, as Theorem 12.6 will show), and, more importantly for this question, *the two estimates are correlated with each other*, and a test of $e_A = e_W$ that ignores their correlation is wrong.

### The three stages

**Three-stage least squares** (3SLS) estimates all equations of a system together, in the same way that generalised least squares (Chapters 7 and 8) improves on OLS when errors are correlated. Its stages are:

1. **First stage.** Regress every endogenous variable on all exogenous variables in the system and form the fitted values, as in 2SLS.
2. **Second stage.** Estimate each equation separately by 2SLS. Compute its structural residuals (with actual, not fitted, endogenous variables) and use them to estimate the covariance matrix of the errors across equations: $\hat\sigma_{AA} = \frac1n\sum_t\hat\varepsilon_{At}^2$, $\hat\sigma_{WW} = \frac1n\sum_t\hat\varepsilon_{Wt}^2$ and $\hat\sigma_{AW} = \frac1n\sum_t\hat\varepsilon_{At}\hat\varepsilon_{Wt}$.
3. **Third stage.** Re-estimate all equations jointly, weighting the equations by the inverse of the estimated error covariance matrix, as GLS does.

In the matrix notation of Section 12.6, with the same exogenous matrix $\mathbf{Z}$ for every equation, write $\hat\sigma^{jk}$ for the entries of the inverse of the estimated error covariance matrix. The third stage chooses the coefficient vectors $\boldsymbol\beta_A$, $\boldsymbol\beta_W$ to solve, for each equation $j$,

$$
\sum_{k \in \{A, W\}}\hat\sigma^{jk}\,\mathbf{X}_j'\mathbf{P}_Z(\mathbf{y}_k - \mathbf{X}_k\boldsymbol\beta_k) = \mathbf{0} .
$$

If the off-diagonal entries $\hat\sigma^{AW}$ were zero, each equation's condition would involve only its own coefficients and would be the 2SLS normal equation $\mathbf{X}_j'\mathbf{P}_Z(\mathbf{y}_j - \mathbf{X}_j\boldsymbol\beta_j) = \mathbf{0}$. The cross terms are what link the equations: information from one equation's residuals is used to estimate the other's coefficients.

### When 3SLS changes nothing, and what it still delivers

> **Theorem 12.6 (3SLS equals 2SLS when every equation is exactly identified)**
>
> Suppose every equation in the system uses the same exogenous matrix $\mathbf{Z}$, every equation is exactly identified (its $\mathbf{X}_j$ has as many columns as $\mathbf{Z}$), each $\mathbf{Z}'\mathbf{X}_j$ is invertible, and the 3SLS normal equations have a unique solution. Then the 3SLS estimates equal the equation-by-equation 2SLS estimates.

**Proof.** In an exactly identified equation, Section 12.6 showed that 2SLS is the IV estimator, which makes the residuals exactly uncorrelated with every exogenous variable: $\mathbf{Z}'(\mathbf{y}_k - \mathbf{X}_k\hat{\boldsymbol\beta}_{k,2SLS}) = \mathbf{0}$ for every $k$. Now substitute the 2SLS estimates into the 3SLS normal equations. Each term is $\hat\sigma^{jk}\,\mathbf{X}_j'\mathbf{Z}(\mathbf{Z}'\mathbf{Z})^{-1}\,\mathbf{Z}'(\mathbf{y}_k - \mathbf{X}_k\hat{\boldsymbol\beta}_{k,2SLS})$, and the last factor is zero. So the 2SLS estimates satisfy the 3SLS normal equations, whatever the weights. Since the solution is unique, they are the 3SLS estimates. ∎

The two demand equations of the problem set are exactly identified (one price, one weather instrument, the same day dummies), so 3SLS will reproduce the separate 2SLS elasticities. With more weather instruments than prices, the equations would be overidentified and the 3SLS point estimates would differ from 2SLS, usually becoming more precise. What 3SLS delivers in every case is the *joint* covariance matrix of all the estimates, and that is what the STEST statement needs.

How correlated are the two elasticity estimates? The next result gives the answer in the simplest case, and it is strikingly simple.

> **Theorem 12.7 (covariance of two IV estimates sharing an instrument)**
>
> In the system above, suppose both equations have the same covariates and the same single instrument, and the errors are homoskedastic, with $\operatorname{Var}(\varepsilon_A) = \sigma_{AA}$, $\operatorname{Var}(\varepsilon_W) = \sigma_{WW}$, $\operatorname{Cov}(\varepsilon_A, \varepsilon_W) = \sigma_{AW}$ conditional on the exogenous variables. Let $\tilde w_t$ be the instrument with the covariates partialled out. Then in large samples
>
> $\operatorname{Cov}(\hat e_A, \hat e_W) \approx \dfrac{\sigma_{AW}\sum_t\tilde w_t^{\,2}}{\big(\sum_t\tilde w_t\ln p_{At}\big)\big(\sum_t\tilde w_t\ln p_{Wt}\big)}$,
>
> and if the two first stages have the same sign, the correlation between $\hat e_A$ and $\hat e_W$ is approximately the correlation between the two demand shocks, $\sigma_{AW}/\sqrt{\sigma_{AA}\sigma_{WW}}$.

**Proof sketch.** By Theorem 12.3, for each group $g$, $\hat e_g - e_g = \sum_t\tilde w_t\varepsilon_{gt}/\sum_t\tilde w_t\ln p_{gt}$. In large samples the denominators can be treated as fixed numbers $D_A$ and $D_W$ (they converge after dividing by $n$), so the covariance is approximately $\operatorname{Cov}(\sum_t\tilde w_t\varepsilon_{At}, \sum_s\tilde w_s\varepsilon_{Ws})/(D_AD_W)$. Different days are independent, so only the terms with $s = t$ survive, each contributing $\tilde w_t^{\,2}\sigma_{AW}$. The variances follow in the same way with $\sigma_{AA}$ and $\sigma_{WW}$: $\operatorname{Var}(\hat e_g) \approx \sigma_{gg}\sum_t\tilde w_t^{\,2}/D_g^2$. Dividing the covariance by the product of the standard deviations, $\sum_t\tilde w_t^{\,2}$ and $|D_AD_W|$ cancel, leaving $\sigma_{AW}/\sqrt{\sigma_{AA}\sigma_{WW}}$ times the sign of $D_AD_W$. ∎

So if the two groups' demand shocks have a correlation of 0.6, the two elasticity estimates also have a correlation of about 0.6. That is precisely the information that two separate 2SLS printouts do not contain.

> **Worked example 12.8: testing equal elasticities**
>
> Suppose (invented numbers) that 3SLS gives $\hat e_A = -2.00$ with standard error 0.40 and $\hat e_W = -1.25$ with standard error 0.30, and that the estimated correlation between the two estimates is 0.6. The null hypothesis is $H_0: e_A = e_W$, that is, $e_A - e_W = 0$.
>
> *The estimated difference* is $-2.00 - (-1.25) = -0.75$.
>
> *Its variance*, by the rule for the variance of a difference, is $\operatorname{Var}(\hat e_A) + \operatorname{Var}(\hat e_W) - 2\operatorname{Cov}(\hat e_A, \hat e_W) = 0.40^2 + 0.30^2 - 2 \times 0.6 \times 0.40 \times 0.30 = 0.16 + 0.09 - 0.144 = 0.106$, so the standard error is $\sqrt{0.106} = 0.3256$.
>
> *The test.* $t = -0.75/0.3256 = -2.30$. Since $|t| > 1.96$, equality is rejected at the 5 percent level (two-sided $p$-value about 0.021). Equivalently, the Wald statistic $t^2 = 5.31$ exceeds the chi-squared critical value with one degree of freedom, 3.84.
>
> *The wrong test.* Treating the two estimates as independent, as two separate 2SLS runs invite you to do, gives a variance of $0.16 + 0.09 = 0.25$, a standard error of 0.5 and $t = -1.5$ ($p \approx 0.13$): no rejection. Positive correlation between the estimates means that their sampling errors tend to go in the same direction, so their *difference* is estimated more precisely than either one; ignoring the correlation throws that precision away.

The figure shows why. Around the estimated point $(-2.00, -1.25)$ it draws an ellipse: the set of pairs $(e_A, e_W)$ whose squared distance from the estimates, measured in standard-error units that take the correlation into account, is at most $1.96^2 = 3.84$. This ellipse has a useful property: a hypothesis that is a straight line, such as $e_A = e_W$, is rejected by a 5 percent test of that one restriction exactly when the line misses the ellipse (the smallest squared distance from the estimates to the line is $t^2$). With the correlation of 0.6, the ellipse is tilted along the 45-degree line and the line $e_A = e_W$ misses it ($t^2 = 5.31 > 3.84$). The dashed ellipse, drawn as if the estimates were independent, is not tilted, and the line passes through it ($t^2 = 2.25$).

<!-- visual:f12-5 -->

### Interpreting the answer: price discrimination

The problem set asks for a discussion "in light of the fact that Asians appear to pay less for fish than whites." Here is one line of reasoning (beyond the course materials: it is the standard theory of third-degree price discrimination). A seller with some market power who can charge different buyers different prices sets a markup over marginal cost $c$ that is inversely related to the buyer's elasticity of demand. For a buyer group facing elasticity $e < -1$, the profit-maximising price satisfies $(p - c)/p = 1/|e|$, so $p = c\,|e|/(|e| - 1)$. With elasticities of $-3$ and $-2$, the prices would be $1.5c$ and $2c$: the group with more elastic demand pays 25 percent less. If Asian buyers pay less, the theory predicts that their demand is more elastic, $|e_A| > |e_W|$. A 3SLS test that rejects equality in that direction supports the price-discrimination interpretation; a test that cannot reject equality means the price difference needs another explanation (differences in the quality bought, in the size of purchases, or in bargaining). The elasticities in Worked example 12.8 are invented; what Graddy's data show is the subject of the problem set.

### The cost of estimating a system

3SLS is more efficient than 2SLS when equations are overidentified and their errors are correlated, but it pays for efficiency with fragility. Because each equation's estimates use the other equations' residuals, a mistake in one equation (an invalid instrument, a wrong functional form) contaminates the estimates of all of them. 2SLS, equation by equation, confines each mistake to its own equation. Many applied researchers therefore prefer 2SLS for point estimates and use system methods mainly, as the problem set does, to obtain the joint covariance matrix needed for cross-equation tests.

## 12.11 Exercises

1. **(Concept)** In the model $y = \alpha + \rho S + u$ with instrument $z$ and first stage $S = \pi_0 + \pi z + \eta$: (a) explain why the fitted value $\pi_0 + \pi z$ is uncorrelated with $u$ while $S$ is not; (b) explain why the first-stage error $\eta$ is uncorrelated with $z$ and yet is *not* a clean variable; (c) a student proposes to estimate $\rho$ by regressing $y$ on $\eta$ instead of on the fitted value. What would that estimate converge to?
2. **(Computation)** Six invented workers: with $z = 0$, schooling $S = 10, 12, 11$ and log wages $y = 2.00, 2.24, 2.06$; with $z = 1$, $S = 12, 14, 13$ and $y = 2.30, 2.40, 2.32$. (a) Compute the first stage and the fitted values. (b) Compute the second-stage slope and intercept. (c) Check the slope against the Wald estimator and the covariance ratio. (d) Compute the OLS slope of $y$ on $S$.
3. **(Computation)** Continue Exercise 2. (a) Compute the structural residuals and their sum of squares. (b) Compute the second-stage residuals and their sum of squares. (c) Compute the correct and the manual standard errors of $\hat\rho_{2SLS}$. (d) Verify the decomposition $\sum\hat e_i^{\,2} = \sum\hat u_i^{\,2} + \hat\rho^2\sum\hat\eta_i^{\,2} + 2\hat\rho\sum\hat u_i\hat\eta_i$.
4. **(Proof)** In the one-instrument case, prove that (a) the mean of the fitted values $\hat S_i$ equals $\bar S$; (b) the structural residuals $\hat u_i = y_i - \hat\alpha_{2SLS} - \hat\rho_{2SLS}S_i$ satisfy $\sum_i\hat u_i = 0$ and $\sum_i z_i\hat u_i = 0$. Interpret (b) as the sample version of the two conditions that define the IV estimand.
5. **(Concept)** (Adapted from Problem Set VI.) A classmate says: "The manual second stage always understates the standard error, because it ignores the fact that $\hat S$ was estimated." (a) Use the decomposition of Section 12.4 and the examples of this chapter to show that the first half of the claim is false. (b) Is the stated reason the real reason the manual standard error is wrong? (c) Give the one-line correction that turns a manual standard error into the correct one.
6. **(Computation)** Using only numbers printed in the Card recitation notes: (a) compute the 95 percent confidence intervals for the return to schooling implied by the manual and by the SYSLIN standard errors; (b) compute $1 - \mathrm{SSE}/\mathrm{SST}$ for the SYSLIN regression and explain the sign; (c) recover the first-stage model sum of squares from the second-stage model sum of squares 15.86603 and the coefficient 0.188063, and compare with the first-stage printout.
7. **(Computation)** Card's first stage has $R^2 = 448.6042/21562$ with $n = 3010$. (a) Verify that $F = (n - 2)R^2/(1 - R^2)$ reproduces the printed 63.91. (b) Holding $R^2$ fixed, how small could the sample be before the first-stage $F$ fell to 10? (c) Using the approximation "2SLS bias is roughly the OLS bias divided by $F + 1$", compare the relative bias at $F = 63.91$ and at $F = 10$.
8. **(Computation)** Eight invented market days have holiday dummy $x = 0, 0, 0, 0, 1, 1, 1, 1$, storm dummy $z = 0, 0, 1, 1, 0, 0, 1, 1$, log price $\ln p = -0.20, -0.10, 0.10, 0.20, -0.05, 0.05, 0.25, 0.35$ and log quantity $\ln q = 8.70, 8.60, 8.30, 8.20, 8.90, 8.80, 8.50, 8.40$. (a) Compute the correct first stage and the correct 2SLS estimates of the demand equation $\ln q = \alpha_0 + \alpha_1\ln p + \alpha_2 x + \varepsilon$. (b) Compute the shortcut estimates (first stage on $z$ only) of $\alpha_1$ and $\alpha_2$. (c) Explain, using Theorem 12.4, why one coefficient is unaffected and the other is not.
9. **(Computation)** One hundred workers are split 25 to a cell by two uncorrelated binary instruments. Mean schooling is 10.0, 10.8, 10.4 and 11.2 in cells $(z_1, z_2) = (0, 0), (1, 0), (0, 1), (1, 1)$, and mean log wages are 2.00, 2.08, 2.06 and 2.14. (a) Find the first-stage and reduced-form coefficients and the two separate IV estimates. (b) Find the 2SLS weights and the 2SLS estimate. (c) Confirm the estimate from the definition $\sum\dot{\hat S}_iy_i/\sum\dot{\hat S}_iS_i$.
10. **(Proof)** (a) Show that in Theorem 12.5, if the two instruments are uncorrelated in the sample, both weights lie between 0 and 1, and each is proportional to the variation in $S$ explained by its instrument. (b) Suppose instead that $\sum\dot z_{1i}^{\,2} = \sum\dot z_{2i}^{\,2} = 1$, $\sum\dot z_{1i}\dot z_{2i} = 0.8$, $\sum\dot z_{1i}S_i = 1$ and $\sum\dot z_{2i}S_i = 0.5$. Compute $\hat\pi_1$, $\hat\pi_2$ and the weights, and comment.
11. **(Computation)** (Adapted from Problem Set VI.) Two jointly estimated demand elasticities are $\hat e_A = -1.10$ (standard error 0.25) and $\hat e_W = -0.70$ (standard error 0.20). Test $H_0: e_A = e_W$ at the 5 percent level when the correlation between the estimates is (a) 0.7, (b) 0, (c) $-0.3$. (d) For which correlation would the standard error of the difference be smallest, and what would it be?
12. **(Proof)** Show that $\hat{\boldsymbol\beta}_{2SLS} = (\mathbf{X}'\mathbf{P}_Z\mathbf{X})^{-1}\mathbf{X}'\mathbf{P}_Z\mathbf{y}$ is the unique minimiser of $Q(\boldsymbol\beta) = (\mathbf{y} - \mathbf{X}\boldsymbol\beta)'\mathbf{P}_Z(\mathbf{y} - \mathbf{X}\boldsymbol\beta)$ when $\mathbf{X}'\mathbf{P}_Z\mathbf{X}$ is invertible, and interpret $Q$. What is the minimum value of $Q$ in an exactly identified equation?
13. **(Concept)** A researcher estimates $\text{lwage} = \alpha + \rho\,\text{educ} + \gamma\,\text{age} + u$ with nearc4 as the instrument. For each procedure say what it estimates and whether it is right: (a) first stage educ on nearc4 only, second stage lwage on educhat and age; (b) first stage educ on nearc4 and age, second stage lwage on educhat only; (c) the correct two stages, reporting the second-stage standard errors; (d) the correct two stages, then judging the model by its $R^2$.
14. **(Application)** (Adapted from Problem Set VI.) For the whiting demand equation of Section 12.9 with four day dummies and the instrument stormy: (a) write the PROC SYSLIN statements for correct 2SLS; (b) check the order condition; (c) a classmate writes `instruments stormy;` but keeps the day dummies in the model statement. Using Theorem 12.4, describe what the resulting estimates of the elasticity and of the day effects are, and when the elasticity would happen to be right.
15. **(Application)** Using the markup rule $p = c\,|e|/(|e| - 1)$ of Section 12.10 (beyond the course): (a) with marginal cost $c$ and elasticities $e_A = -2.5$ and $e_W = -1.5$, find both prices and their ratio; (b) if $e_W = -2$ and Asian buyers pay 10 percent less than White buyers, what $e_A$ does the theory imply? (c) What does the theory say if an estimated elasticity is $-0.8$?
16. **(Proof)** Let $\hat\eta$ be the first-stage residuals. Prove that in the OLS regression of $y$ on $1$, $S$ and $\hat\eta$, the coefficient on $S$ equals $\hat\rho_{2SLS}$ and the coefficient on $\hat\eta$ equals $\sum_i\hat\eta_iy_i/\sum_i\hat\eta_i^{\,2} - \hat\rho_{2SLS}$. Check both on the data of Worked example 12.1.
17. **(Computation)** In the population model of the interactive i12-1, $x$ and $z$ have mean 0, variance 1 and correlation $r = 0.5$; $S = \pi_z z + \pi_x x + \eta$ with $\pi_z = 0.5$, $\pi_x = 1$, $\operatorname{SD}(\eta) = 2$; $y = \rho S + \gamma x + u$ with $\rho = 0.1$, $\gamma = 0.2$, $\operatorname{SD}(u) = 0.4$ and $\operatorname{Corr}(u, \eta) = 0.5$; $x$ and $z$ are independent of $(u, \eta)$. Find the probability limits of (a) the shortcut estimator of Theorem 12.4, (b) IV that ignores $x$ altogether, (c) OLS of $y$ on $S$ and $x$; and (d) the large-sample correct and manual standard errors of 2SLS when $n = 1000$.

### Solutions

> **Solution 12.1**
>
> (a) The fitted value is a linear function of $z$, and $\operatorname{Cov}(z, u) = 0$, so $\operatorname{Cov}(\pi_0 + \pi z, u) = \pi\operatorname{Cov}(z, u) = 0$. But $S = (\pi_0 + \pi z) + \eta$, and $\eta$ contains the influence of ability and other omitted factors on schooling; since those also affect earnings, $\operatorname{Cov}(\eta, u) \ne 0$ and therefore $\operatorname{Cov}(S, u) = \operatorname{Cov}(\eta, u) \ne 0$.
>
> (b) $\eta$ is uncorrelated with $z$ by the definition of a population regression error. Being uncorrelated with the instrument does not make it uncorrelated with $u$: it is precisely the "everything else" part of schooling, which is where ability lives.
>
> (c) The slope would converge to $\operatorname{Cov}(y, \eta)/\operatorname{Var}(\eta)$. Since $y = \alpha + \rho(\pi_0 + \pi z) + \rho\eta + u$ and $\eta$ is uncorrelated with $z$, this is $\rho + \operatorname{Cov}(\eta, u)/\operatorname{Var}(\eta)$: the "dirty" part of schooling gives a biased answer, typically worse than OLS, because it removes exactly the clean variation.

> **Solution 12.2**
>
> (a) Mean schooling is $33/3 = 11$ for $z = 0$ and $39/3 = 13$ for $z = 1$, so $\hat\pi_0 = 11$ and $\hat\pi = 2$; the fitted values are 11, 11, 11, 13, 13, 13.
>
> (b) Mean log wages are $6.30/3 = 2.10$ and $7.02/3 = 2.34$. The second stage is a line through $(11, 2.10)$ and $(13, 2.34)$: slope $0.24/2 = 0.12$, intercept $2.10 - 0.12 \times 11 = 0.78$.
>
> (c) Wald: $(2.34 - 2.10)/(13 - 11) = 0.12$. Covariance ratio: $\dot z = \pm 0.5$, so $\sum\dot z_iy_i = 0.5(7.02 - 6.30) = 0.36$ and $\sum\dot z_iS_i = 0.5(39 - 33) = 3$; $0.36/3 = 0.12$.
>
> (d) $\bar S = 12$; deviations $-2, 0, -1, 0, 2, 1$, with $\sum\dot S_i^{\,2} = 10$ and $\sum\dot S_iy_i = -4.00 - 2.06 + 4.80 + 2.32 = 1.06$. OLS slope $= 1.06/10 = 0.106$.

> **Solution 12.3**
>
> (a) $\hat u_i = y_i - 0.78 - 0.12S_i$. Predictions at $S = 10, 12, 11, 12, 14, 13$ are $1.98, 2.22, 2.10, 2.22, 2.46, 2.34$, so the residuals are $0.02, 0.02, -0.04, 0.08, -0.06, -0.02$ and $\sum\hat u_i^{\,2} = 0.0004 + 0.0004 + 0.0016 + 0.0064 + 0.0036 + 0.0004 = 0.0128$.
>
> (b) $\hat e_i = y_i - 2.10$ for $z = 0$ and $y_i - 2.34$ for $z = 1$: $-0.10, 0.14, -0.04, -0.04, 0.06, -0.02$, with $\sum\hat e_i^{\,2} = 0.01 + 0.0196 + 0.0016 + 0.0016 + 0.0036 + 0.0004 = 0.0368$.
>
> (c) $\sum\dot{\hat S}_i^{\,2} = 6 \times 1^2 = 6$ and $n - 2 = 4$. Correct: $\sqrt{(0.0128/4)/6} = \sqrt{0.000533} = 0.0231$. Manual: $\sqrt{(0.0368/4)/6} = \sqrt{0.001533} = 0.0392$.
>
> (d) $\hat\eta = S - \hat S = -1, 1, 0, -1, 1, 0$, so $\sum\hat\eta_i^{\,2} = 4$ and $\sum\hat u_i\hat\eta_i = -0.02 + 0.02 - 0.08 - 0.06 = -0.14$. Then $0.0128 + 0.0144 \times 4 + 2 \times 0.12 \times (-0.14) = 0.0128 + 0.0576 - 0.0336 = 0.0368$.

> **Solution 12.4**
>
> (a) The first stage includes a constant, so its residuals sum to zero: $\sum_i\hat\eta_i = 0$. Since $\hat S_i = S_i - \hat\eta_i$, $\sum_i\hat S_i = \sum_iS_i$, and dividing by $n$ gives equal means.
>
> (b) By Theorem 12.1, $\hat\alpha_{2SLS} = \bar y - \hat\rho_{2SLS}\bar S$, so $\sum_i\hat u_i = n\bar y - n\hat\alpha_{2SLS} - \hat\rho_{2SLS}n\bar S = 0$. Next, $\sum_i\dot z_i\hat u_i = \sum_i\dot z_iy_i - \hat\rho_{2SLS}\sum_i\dot z_iS_i$ (the constant drops out because $\sum_i\dot z_i = 0$), and this is zero because $\hat\rho_{2SLS} = \sum_i\dot z_iy_i/\sum_i\dot z_iS_i$. Finally $\sum_iz_i\hat u_i = \sum_i\dot z_i\hat u_i + \bar z\sum_i\hat u_i = 0$.
>
> The IV estimand is defined by $E[u] = 0$ and $E[zu] = 0$ (equivalently $\operatorname{Cov}(z, u) = 0$). The estimator chooses the two coefficients so that the residuals satisfy the sample analogues exactly. Note that the residuals are *not* uncorrelated with $S$; that is the difference from OLS.

> **Solution 12.5**
>
> (a) Since $\hat e_i = \hat u_i + \hat\rho\hat\eta_i$, $\sum\hat e_i^{\,2} - \sum\hat u_i^{\,2} = \hat\rho^2\sum\hat\eta_i^{\,2} + 2\hat\rho\sum\hat u_i\hat\eta_i$, which can have either sign. In Worked example 12.3 it is $+0.060$ and the manual standard error is too large (0.0616 against 0.0283); in Exercise 3, too large again (0.0392 against 0.0231); in Card's data the manual error sum of squares, 576.78, is smaller than the correct 932.75, and the manual standard error is too small (0.02067 against 0.026291).
>
> (b) No. Both standard errors divide by the same regressor variation $\sum\dot{\hat S}_i^{\,2}$, and the correct large-sample variance (Theorem 12.2) contains no extra term for the estimation of $\hat\pi$. The only error is in the residual variance: the manual second stage estimates the variance of $u + \rho\eta$ instead of the variance of $u$, because it computes residuals with $\hat S$ instead of $S$.
>
> (c) Multiply every manual standard error by $\sqrt{\sum\hat u_i^{\,2}/\sum\hat e_i^{\,2}}$, the ratio of the root mean squared structural residual to the root mean squared second-stage residual.

> **Solution 12.6**
>
> (a) Manual: $0.18806 \pm 1.96 \times 0.02067 = 0.18806 \pm 0.04051$, so $[0.1476, 0.2286]$. SYSLIN: $0.188063 \pm 1.96 \times 0.026291 = 0.188063 \pm 0.051530$, so $[0.1365, 0.2396]$.
>
> (b) $1 - 932.7531/592.64163 = 1 - 1.57389 = -0.574$. It is negative because 2SLS does not minimise the sum of squared residuals; its residuals are those of a line chosen to be uncorrelated with the instrument, and they can be larger than the deviations from the mean, which is the residual of a flat line.
>
> (c) The second-stage model sum of squares is $\hat\rho^2\sum\dot{\hat S}_i^{\,2}$, and $\sum\dot{\hat S}_i^{\,2}$ is the first-stage model sum of squares. So the latter is $15.86603/0.188063^2 = 15.86603/0.0353677 = 448.60$, matching the first-stage printout's 448.60420.

> **Solution 12.7**
>
> (a) $R^2 = 448.6042/21562 = 0.020805$; $(3008 \times 0.020805)/(1 - 0.020805) = 62.582/0.979195 = 63.91$.
>
> (b) Solve $(n - 2) \times 0.020805/0.979195 = 10$: $n - 2 = 10 \times 0.979195/0.020805 = 470.65$, so $n \approx 473$. A sample about one sixth of Card's would put the same instrument at the conventional warning threshold.
>
> (c) At $F = 63.91$ the bias is about $1/64.91 = 0.015$ of the OLS bias; at $F = 10$ it is about $1/11 = 0.091$, six times as much.

> **Solution 12.8**
>
> (a) Cell means of $\ln p$: $-0.15$ for $(x, z) = (0, 0)$, $0.15$ for $(0, 1)$, $0$ for $(1, 0)$ and $0.30$ for $(1, 1)$. They are exactly additive, and the design is balanced, so the first stage is $\widehat{\ln p} = -0.15 + 0.15x + 0.30z$. Cell means of $\ln q$ are $8.65, 8.25, 8.85, 8.45$, so the reduced form is $\widehat{\ln q} = 8.65 + 0.20x - 0.40z$. Here $x$ and $z$ are uncorrelated and $\tilde z = z - 0.5$, so $\sum\tilde z_i\ln q_i = 0.5(33.4 - 35.0) = -0.8$ and $\sum\tilde z_i\ln p_i = 0.5(0.90 - (-0.30)) = 0.6$, giving $\hat\alpha_1 = -0.8/0.6 = -1.333$ (equal to the reduced-form ratio $-0.40/0.30$). Then $\hat\alpha_2 = 0.20 - (-1.333)(0.15) = 0.40$ and $\hat\alpha_0 = 8.65 - (-1.333)(-0.15) = 8.45$.
>
> (b) The simple first-stage slope on $z$ is $b = (0.15 + 0.30)/2 - (-0.15 + 0)/2 = 0.225 + 0.075 = 0.30$. So $\alpha_1' = -1.333 \times 0.30/0.30 = -1.333$, and $\alpha_2' = 0.40 + (-1.333)(0.15) = 0.20$.
>
> (c) Because $x$ and $z$ are uncorrelated, the simple and partial first-stage coefficients on $z$ coincide ($b = \hat\pi_z$), so part (a) of Theorem 12.4 gives the right elasticity. Part (b) still adds $\hat\rho\hat\pi_x = -0.20$ to the holiday coefficient: the shortcut reports $0.20$, which is the reduced-form (total) effect of a holiday on quantity, including the fall in quantity caused by the holiday's higher price, instead of the structural shift of demand, 0.40.

> **Solution 12.9**
>
> (a) Moving $z_1$ from 0 to 1 raises mean schooling by 0.8 in both columns and mean log wage by 0.08; moving $z_2$ raises them by 0.4 and 0.06. So $\hat\pi_1 = 0.8$, $\hat\pi_2 = 0.4$, the reduced forms are 0.08 and 0.06, and $\hat\rho_1 = 0.08/0.8 = 0.10$, $\hat\rho_2 = 0.06/0.4 = 0.15$.
>
> (b) With uncorrelated, equally spread instruments the weights are proportional to $\hat\pi_j^2$: $w = 0.64/(0.64 + 0.16) = 0.8$. $\hat\rho_{2SLS} = 0.8 \times 0.10 + 0.2 \times 0.15 = 0.11$.
>
> (c) $\hat S = 10 + 0.8z_1 + 0.4z_2$ has mean 10.6, and deviations $-0.6, 0.2, -0.2, 0.6$ in cells $(0,0), (1,0), (0,1), (1,1)$. $\sum\dot{\hat S}_iy_i = 25(-1.2 + 0.416 - 0.412 + 1.284) = 25 \times 0.088 = 2.2$, $\sum\dot{\hat S}_iS_i = 25(-6 + 2.16 - 2.08 + 6.72) = 25 \times 0.8 = 20$, and $2.2/20 = 0.11$.

> **Solution 12.10**
>
> (a) With $\sum\dot z_{1i}\dot z_{2i} = 0$, the normal equations of the first stage separate, and each coefficient equals its simple-regression value, $\hat\pi_j = \sum\dot z_{ji}S_i/\sum\dot z_{ji}^{\,2}$. Hence $\hat\pi_j\sum\dot z_{ji}S_i = \hat\pi_j^2\sum\dot z_{ji}^{\,2} \ge 0$, which is the sum of squared deviations of the fitted values $\hat\pi_j\dot z_{ji}$, the variation explained by instrument $j$. Both terms in $w$ are non-negative, so $0 \le w \le 1$.
>
> (b) The first-stage normal equations are $\hat\pi_1 + 0.8\hat\pi_2 = 1$ and $0.8\hat\pi_1 + \hat\pi_2 = 0.5$. Multiply the second by 0.8 and subtract from the first: $0.36\hat\pi_1 = 1 - 0.4 = 0.6$, so $\hat\pi_1 = 1.667$, and then $\hat\pi_2 = 0.5 - 0.8 \times 1.667 = -0.833$. The weight terms are $1.667 \times 1 = 1.667$ and $-0.833 \times 0.5 = -0.417$, so $w = 1.667/1.25 = 1.333$ and $1 - w = -0.333$. With highly correlated instruments, 2SLS extrapolates beyond the two separate estimates rather than averaging them: $\hat\rho_{2SLS} = \hat\rho_1 + 0.333(\hat\rho_1 - \hat\rho_2)$.

> **Solution 12.11**
>
> The difference is $-1.10 - (-0.70) = -0.40$, and its variance is $0.0625 + 0.04 - 2\,r \times 0.25 \times 0.20 = 0.1025 - 0.1\,r$.
>
> (a) $r = 0.7$: variance $0.0325$, standard error $0.1803$, $t = -2.22$; reject at 5 percent.
>
> (b) $r = 0$: variance $0.1025$, standard error $0.3202$, $t = -1.25$; do not reject.
>
> (c) $r = -0.3$: variance $0.1325$, standard error $0.3640$, $t = -1.10$; do not reject.
>
> (d) The variance falls as $r$ rises, so it is smallest at $r = 1$: $(0.25 - 0.20)^2 = 0.0025$, a standard error of 0.05 (and $t = -8$). Perfectly correlated sampling errors would cancel almost completely in the difference.

> **Solution 12.12**
>
> Write $\mathbf{r} = \mathbf{y} - \mathbf{X}\boldsymbol\beta$. Since $\mathbf{P}_Z$ is symmetric and idempotent, $Q = \mathbf{r}'\mathbf{P}_Z\mathbf{r} = (\mathbf{P}_Z\mathbf{r})'(\mathbf{P}_Z\mathbf{r})$, the squared length of the projection of the residual vector onto the instruments. Expanding, $Q = \mathbf{y}'\mathbf{P}_Z\mathbf{y} - 2\boldsymbol\beta'\mathbf{X}'\mathbf{P}_Z\mathbf{y} + \boldsymbol\beta'\mathbf{X}'\mathbf{P}_Z\mathbf{X}\boldsymbol\beta$. Setting the gradient $-2\mathbf{X}'\mathbf{P}_Z\mathbf{y} + 2\mathbf{X}'\mathbf{P}_Z\mathbf{X}\boldsymbol\beta$ to zero gives $\mathbf{X}'\mathbf{P}_Z\mathbf{X}\boldsymbol\beta = \mathbf{X}'\mathbf{P}_Z\mathbf{y}$, whose unique solution is $\hat{\boldsymbol\beta}_{2SLS}$. It is a minimum because the matrix of second derivatives, $2\mathbf{X}'\mathbf{P}_Z\mathbf{X}$, satisfies $\mathbf{v}'\mathbf{X}'\mathbf{P}_Z\mathbf{X}\mathbf{v} = \|\mathbf{P}_Z\mathbf{X}\mathbf{v}\|^2 > 0$ for $\mathbf{v} \ne \mathbf{0}$ (if it were zero for some $\mathbf{v} \ne \mathbf{0}$, then $\mathbf{X}'\mathbf{P}_Z\mathbf{X}\mathbf{v} = \mathbf{0}$, contradicting invertibility).
>
> Interpretation: $Q$ is the part of the residuals that the exogenous variables can "explain", so 2SLS makes the residuals as close as possible to uncorrelated with the instruments. In an exactly identified equation the residuals can be made exactly uncorrelated ($\mathbf{Z}'\hat{\mathbf{u}} = \mathbf{0}$), so $\mathbf{P}_Z\hat{\mathbf{u}} = \mathbf{0}$ and the minimum is $Q = 0$. In an overidentified equation the minimum is positive, and dividing it by the residual variance gives (up to the mean correction) the $nR^2$ statistic of Chapter 11's test of overidentifying restrictions.

> **Solution 12.13**
>
> (a) This is the shortcut of Theorem 12.4: the coefficient on educhat is the correct 2SLS coefficient times $\hat\pi_{\text{nearc4}}/b$ (partial over simple first-stage coefficient), wrong unless age does not predict education given nearc4 or nearc4 and age are uncorrelated; the coefficient on age is off by $\hat\rho\hat\pi_{\text{age}}$, whether or not nearc4 and age are correlated (it is right only if age does not help predict education).
>
> (b) Here educhat contains age (through $\hat\pi_{\text{age}}$), but age has been dropped from the earnings equation. In the limit the slope is $\operatorname{Cov}(\hat S, y)/\operatorname{Var}(\hat S) = \rho + \gamma\operatorname{Cov}(\hat S, \text{age})/\operatorname{Var}(\hat S)$, since $\operatorname{Cov}(\hat S, S) = \operatorname{Var}(\hat S)$ for population fitted values. This treats age as an extra excluded instrument, which is invalid because age affects earnings directly; it is wrong unless $\gamma = 0$.
>
> (c) The coefficients are right, but the standard errors are computed from residuals with educhat instead of educ, and are wrong by the factor of Section 12.4 (in either direction).
>
> (d) The coefficients and (if computed correctly) standard errors are fine, but $R^2$ is not a meaningful summary after 2SLS: $1 - \mathrm{SSE}/\mathrm{SST}$ can be negative, and a low value says nothing about whether $\rho$ is well estimated.

> **Solution 12.14**
>
> (a) For example: `proc syslin data=fish 2sls; endogenous lnp; instruments tue wed thu fri stormy; model lnq = lnp tue wed thu fri; run;` The instruments statement lists all five exogenous variables; the model statement includes the four day dummies.
>
> (b) One endogenous right-hand-side variable ($\ln p$) and one excluded instrument (stormy): the equation is exactly identified, provided stormy moves price given the day dummies (the rank condition).
>
> (c) SAS would use a first stage of $\ln p$ on stormy alone. By Theorem 12.4 (with several covariates, apply it to the vector of day dummies), the second-stage fitted values are unchanged, the elasticity is scaled by the partial over the simple first-stage coefficient on stormy, and each day coefficient absorbs $\hat\alpha_1$ times that day's first-stage coefficient, so it reports the total (reduced-form) day effect instead of the demand shift. The elasticity would happen to be right only if stormy days are spread evenly across weekdays in the sample (stormy uncorrelated with the dummies) or if price does not vary by weekday given the weather.

> **Solution 12.15**
>
> (a) $p_A = c \times 2.5/1.5 = 1.667c$ and $p_W = c \times 1.5/0.5 = 3c$; the ratio is $1.667/3 = 0.556$, so the more elastic group pays 44 percent less.
>
> (b) $p_W = c \times 2/1 = 2c$, so $p_A = 0.9 \times 2c = 1.8c$. Solve $1.8 = E/(E - 1)$ for $E = |e_A|$: $1.8E - 1.8 = E$, so $E = 2.25$ and $e_A = -2.25$.
>
> (c) A seller facing inelastic demand ($|e| < 1$) can always raise profit by raising the price, so a profit-maximising seller with market power is never on the inelastic part of a demand curve; the formula would give a negative price. An inelastic estimate means either that sellers do not exercise market power in that way, or that the estimate is imprecise or biased.

> **Solution 12.16**
>
> Since $S = \hat S + \hat\eta$, any combination $a + bS + c\hat\eta$ equals $a + b\hat S + (b + c)\hat\eta$, so the regressions on $(1, S, \hat\eta)$ and on $(1, \hat S, \hat\eta)$ have the same fitted values, with coefficients related by: coefficient on $S$ = coefficient on $\hat S$, and coefficient on $\hat\eta$ in the first = (coefficient on $\hat\eta$ in the second) minus (coefficient on $\hat S$). In the second regression, $\hat\eta$ has mean zero and $\sum_i\dot{\hat S}_i\hat\eta_i = 0$, so the regressors are uncorrelated and (regression anatomy) each multiple-regression coefficient equals its simple-regression slope: $\sum\dot{\hat S}_iy_i/\sum\dot{\hat S}_i^{\,2} = \hat\rho_{2SLS}$ on $\hat S$ and $\sum\hat\eta_iy_i/\sum\hat\eta_i^{\,2}$ on $\hat\eta$. The claim follows.
>
> Check on Worked example 12.1: $\hat\eta = -1, 0, 0, 1, 0, 0, -1, 1, 1, -1$, so $\sum\hat\eta_iy_i = -2.30 + 2.55 - 2.45 + 2.70 + 2.65 - 2.50 = 0.65$ and $\sum\hat\eta_i^{\,2} = 6$. The coefficient on $S$ is 0.15 and the coefficient on $\hat\eta$ is $0.65/6 - 0.15 = 0.1083 - 0.15 = -0.0417$.

> **Solution 12.17**
>
> (a) The simple slope of $x$ on $z$ is $\delta = r = 0.5$, so $\rho\,\pi_z/(\pi_z + \pi_x\delta) = 0.1 \times 0.5/(0.5 + 0.5) = 0.05$, half the true effect.
>
> (b) $\operatorname{Cov}(S, z) = \pi_z + \pi_xr = 1$ and $\operatorname{Cov}(y, z) = \rho \times 1 + \gamma r = 0.1 + 0.1 = 0.2$, so the limit is $0.2$, double the true effect.
>
> (c) By regression anatomy, OLS converges to $\rho + \operatorname{Cov}(\tilde S, u)/\operatorname{Var}(\tilde S)$, where $\tilde S = \pi_z(z - rx) + \eta$ is the part of $S$ not explained by $x$. $\operatorname{Var}(\tilde S) = 0.25 \times 0.75 + 4 = 4.1875$ and $\operatorname{Cov}(\tilde S, u) = 0.5 \times 2 \times 0.4 = 0.4$, so the limit is $0.1 + 0.4/4.1875 = 0.1955$.
>
> (d) The partialled-out instrument has $\operatorname{Var}(\tilde z) = 1 - r^2 = 0.75$, so $\operatorname{SE} \approx \sigma_u/\sqrt{n\pi_z^2(1 - r^2)} = 0.4/\sqrt{1000 \times 0.1875} = 0.4/13.693 = 0.0292$. The manual second stage estimates the variance of $u + \rho\eta$, which is $0.16 + 0.01 \times 4 + 2 \times 0.1 \times 0.4 = 0.28$, so its standard error tends to $0.0292 \times \sqrt{0.28/0.16} = 0.0292 \times 1.3229 = 0.0386$, about 32 percent too large.

## 12.12 Summary

Two-stage least squares is the way instrumental variables are computed in practice. The first stage regresses the endogenous variable on all exogenous variables and keeps the fitted values, the part of the endogenous variable that the exogenous variables explain. The second stage regresses the outcome on those fitted values and the included exogenous variables. With one instrument, the result is *numerically identical* to the IV estimator of Chapter 9, the ratio $\widehat{\operatorname{Cov}}(y, z)/\widehat{\operatorname{Cov}}(S, z)$; with covariates it is the same ratio with the covariates partialled out of the instrument; in an exactly identified equation it equals indirect least squares. With several instruments it combines them, giving more weight to stronger ones.

The coefficient from a manual second stage is right; its standard errors are not, because the residuals must be computed with the actual endogenous variable, not its fitted value. The repair is a single factor, the ratio of the two root mean squared residuals, and the error can go in either direction. The first stage must contain every exogenous variable in the equation: leaving a covariate out scales the coefficient by the ratio of the partial to the simple first-stage coefficient and corrupts the covariate's own coefficient, without any visible sign in the output. The strength of the first stage, read from the $F$ statistic on the excluded instruments, governs both precision and the reliability of the whole procedure. Systems of equations with correlated errors can be estimated jointly by three-stage least squares, which equals 2SLS when every equation is exactly identified but supplies the joint covariance matrix needed for cross-equation tests.

- 2SLS steps: regress $S$ on all exogenous variables; form $\hat S$; regress $y$ on $\hat S$ and the included exogenous variables.
- With one instrument, $\hat\rho_{2SLS} = \widehat{\operatorname{Cov}}(y, z)/\widehat{\operatorname{Cov}}(S, z)$ exactly; with a covariate, $\hat\rho_{2SLS} = \sum\tilde z_iy_i/\sum\tilde z_iS_i$.
- Correct residuals use $S$: $\hat u_i = y_i - \hat\alpha - \hat\rho S_i$. Correct SE = manual SE $\times\sqrt{\sum\hat u_i^{\,2}/\sum\hat e_i^{\,2}}$.
- Homoskedastic variance: $s_u^2/\sum\dot{\hat S}_i^{\,2}$; in matrix form $s_u^2(\mathbf{X}'\mathbf{P}_Z\mathbf{X})^{-1}$.
- Omitting a covariate from the first stage: $\rho' = \hat\rho\,\hat\pi_z/b$ and $\gamma' = \hat\gamma + \hat\rho\hat\pi_x$.
- The instrument is the variable excluded from the second stage; software's instrument list contains all exogenous variables.
- Read first-stage strength from the $F$ on the excluded instruments, not the overall $F$ or $R^2$; Card: $F = 63.91$, $R^2 = 0.0208$.
- After 2SLS, $R^2$ is not meaningful and $1 - \mathrm{SSE}/\mathrm{SST}$ can be negative.
- 3SLS: first stage, 2SLS residuals to estimate the cross-equation error covariance, then joint GLS-type estimation; identical to 2SLS when all equations are exactly identified; needed for tests such as $e_A = e_W$.

## Sources

- MIT OpenCourseWare, 14.32 Econometrics, Spring 2007 (Joshua Angrist, with James Berry and Emre Kocatulum): [course page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/). The lecture notes are not available on OCW; this chapter follows the course's topic list and its retained recitation notes and problem sets.
- Syllabus and readings pages: the topic list for lecture 16, "Simultaneous equations models II" (IV for the simultaneous equations model, two-stage least squares, sampling variance of 2SLS estimates), and the readings for the simultaneous equations lectures (Wooldridge, Chapter 16; Goldberger, Chapters 32–34; Angrist, Imbens and Graddy, 2000). Wooldridge, Chapter 15, is the reading for the IV lectures.
- Recitation notes, "Implementation of IV and Two-Stage Least Squares" (James Berry, 4 May 2007): the two-equation setup, the four-step 2SLS procedure, the proof that 2SLS equals the IV covariance ratio (Section 12.3), the instruction to compute residuals with $S$ rather than $\hat S$ (Section 12.4), Card's college-proximity instrument, the SAS program and the four printouts (Simple OLS, First Stage, Second Stage, 2SLS with PROC SYSLIN) used in Worked examples 12.2 and 12.4, Sections 12.7 and 12.8, and Exercises 6 and 7.
- Recitation notes, "Additional Notes on 2SLS and Simultaneous Equations" (James Berry, 11 May 2007): the generic supply and demand model, the 2SLS steps with the composite error, the rule that the first stage contains all exogenous variables, the partialled-out IV formula and its derivation, the PROC SYSLIN statements and the warning that listing only the excluded instrument gives the wrong answer (Section 12.5).
- Problem Set VI, part D (Fulton Fish Market data from Graddy): questions 1 and 2 (manual 2SLS and PROC SYSLIN with day-of-the-week dummies, comparison of standard errors and with OLS) in Section 12.9; question 4 (3SLS for separate Asian and White demand equations, the STEST test of equal elasticities, and the discussion of lower prices paid by Asian buyers) in Section 12.10. Exercises 5 and 14 are adapted from questions 1 and 2; Exercises 11 and 15 are adapted from question 4. Question 3 is treated in Chapter 11.
- Supplementary (beyond the retained course materials): D. Card, "Using Geographic Variation in College Proximity to Estimate the Return to Schooling", in *Aspects of Labour Market Behaviour* (University of Toronto Press, 1995); K. Graddy, "Testing for Imperfect Competition at the Fulton Fish Market", *RAND Journal of Economics* 26 (1995); J. Angrist, K. Graddy and G. Imbens, "The Interpretation of Instrumental Variables Estimators in Simultaneous Equations Models with an Application to the Demand for Fish", *Review of Economic Studies* 67 (2000); J. Hausman, "Specification Tests in Econometrics", *Econometrica* 46 (1978); A. Zellner and H. Theil, "Three-Stage Least Squares: Simultaneous Estimation of Simultaneous Equations", *Econometrica* 30 (1962); D. Staiger and J. Stock, "Instrumental Variables Regression with Weak Instruments", *Econometrica* 65 (1997); J. Angrist and J.-S. Pischke, *Mostly Harmless Econometrics* (Princeton University Press, 2009), for the weak-instrument bias approximation.
- All worked-example data sets (the ten workers, the eight market days, the two-instrument cells and the 3SLS estimates) are invented by the author for illustration; none of them reproduces the course's data.
