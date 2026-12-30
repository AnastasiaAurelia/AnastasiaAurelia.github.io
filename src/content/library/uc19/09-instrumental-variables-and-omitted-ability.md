## 9.1 Does school pay? Why one regression cannot say

Every year millions of young people decide whether to stay in school for another year. Governments decide whether to raise the school-leaving age, and families decide whether to borrow for college. Behind all of these choices sits one number: by how much does one more year of schooling raise a person's earnings? Economists call it the **return to schooling**.

Chapter 3 met the obvious way to measure it. The 14.32 recitation notes on instrumental variables print a "Simple OLS" regression, run in SAS, of log wages (lwage) on years of education (educ) for 3010 men from the data David Card used to study schooling. The slope is 0.05209 with a standard error of 0.00287. Read literally, each extra year of school goes with wages about 5.2 percent higher, and the estimate is extremely precise.

Precise, but precise about what? Chapter 4 showed that a regression slope is a causal effect only if the people with more schooling are comparable, in everything else that affects wages, to the people with less. They are not. People who stay in school longer differ in ability, motivation, family background and connections, and many of these things raise wages on their own. The regression credits schooling with part of their effect. Collecting more data does not help: with a million observations the slope would be estimated even more precisely, and it would still answer the wrong question.

This chapter follows Lecture 14a of 14.32, "Using IV to solve omitted-variables problems", and the recitation notes "Implementation of IV and Two-Stage Least Squares". The idea is simple to state. Suppose something nudges people's schooling up or down *for reasons unrelated to their ability*: a lottery, a law, a geographic accident. Compare people who were nudged with people who were not. Their schooling differs because of the nudge, and their ability does not differ at all on average. So any difference in their wages must be the effect of the schooling the nudge produced. Dividing the wage difference by the schooling difference gives the return to schooling, free of ability bias. The variable that does the nudging is called an **instrumental variable**, or simply an **instrument**.

The rest of the chapter makes this precise. Section 9.2 writes down the model in which OLS fails and defines endogeneity. Section 9.3 explains why adding controls is not a full answer. Sections 9.4 to 9.8 derive the IV estimator as a ratio of covariances, prove that it is consistent, show that with a yes-or-no instrument it is a simple ratio of differences in means, and study the two conditions an instrument must satisfy. Sections 9.9 to 9.12 work through the applications on the course reading list: living near a college, the Vietnam draft lottery, compulsory schooling and quarter of birth, and family size.

## 9.2 Ability bias and endogeneity

### The schooling model

The recitation notes start from the schooling model seen in lecture. In our notation from Chapter 4,

$$
y_i = \alpha + \rho S_i + \gamma A_i + \varepsilon_i .
$$

Here $i$ indexes people; $y_i$ is the log of person $i$'s earnings; $S_i$ is years of schooling; $A_i$ is ability, measured in any units we like (we will use standard deviations of an ability scale, so that $A_i$ has mean 0 and variance 1); and $\varepsilon_i$ collects everything else that affects earnings. The parameter $\rho$ is the **causal return to schooling**: the change in log earnings caused by one more year of school, holding ability fixed. Because $y$ is a logarithm, $100\rho$ is approximately the percentage change in earnings per year. The parameter $\gamma$ is the effect of one standard deviation of ability on log earnings, holding schooling fixed. We assume that $\varepsilon_i$ is uncorrelated with both $S_i$ and $A_i$: if we could see ability, the regression of $y$ on $S$ and $A$ would recover $\rho$.

We cannot see ability. The regression we can run leaves it out, so the term $\gamma A_i$ moves into the error:

$$
y_i = \alpha + \rho S_i + u_i, \qquad u_i = \gamma A_i + \varepsilon_i .
$$

This is the same equation, rewritten. It is still true for every person, and $\rho$ in it is still the causal effect. What has changed is the error: $u_i$ now contains ability.

### What OLS estimates

The OLS slope from regressing $y$ on $S$ is the ratio of the sample covariance to the sample variance,

$$
\hat\rho_{OLS} = \frac{\sum_i (S_i - \bar S)(y_i - \bar y)}{\sum_i (S_i - \bar S)^2} .
$$

Substitute $y_i = \alpha + \rho S_i + u_i$. The constant drops out of deviations from means, $y_i - \bar y = \rho(S_i - \bar S) + (u_i - \bar u)$, and $\sum_i (S_i - \bar S)(u_i - \bar u) = \sum_i (S_i - \bar S)u_i$ because $\sum_i(S_i - \bar S) = 0$. So

$$
\hat\rho_{OLS} = \rho + \frac{\frac{1}{n}\sum_i (S_i - \bar S)u_i}{\frac{1}{n}\sum_i (S_i - \bar S)^2} .
$$

Dividing numerator and denominator by $n$ changes nothing, but it turns both into sample averages. By the law of large numbers (Chapter 2) the numerator converges in probability to $\operatorname{Cov}(S, u)$ and the denominator to $\operatorname{Var}(S)$. A ratio of two quantities that converge converges to the ratio of their limits, provided the limit of the denominator is not zero (a consequence of the continuous mapping theorem; it is one half of the Slutsky results that Chapters 2 and 3 used for the sample mean and the OLS slope). Therefore

$$
\operatorname*{plim}\hat\rho_{OLS} = \rho + \frac{\operatorname{Cov}(S, u)}{\operatorname{Var}(S)} .
$$

The notation $\operatorname*{plim}$, read "probability limit", is the number the estimator settles down to as the sample grows. Now use $u = \gamma A + \varepsilon$ and $\operatorname{Cov}(S, \varepsilon) = 0$: $\operatorname{Cov}(S, u) = \gamma\operatorname{Cov}(S, A)$. Writing $\delta_{AS} = \operatorname{Cov}(A, S)/\operatorname{Var}(S)$ for the slope of the regression of ability on schooling,

$$
\operatorname*{plim}\hat\rho_{OLS} = \rho + \gamma\,\delta_{AS} .
$$

This is exactly the omitted variables formula of Chapter 4 (Theorem 4.6), now read as a statement about what OLS converges to. The recitation notes state it in the same form: the probability limit of the estimated coefficient is the causal effect plus $\gamma$ times "the coefficient of the bivariate regression of ability on schooling". The term $\gamma\delta_{AS}$ is the **ability bias**. If more able people earn more at given schooling ($\gamma > 0$) and also get more schooling ($\delta_{AS} > 0$), OLS overstates the return to schooling, and no amount of data fixes it.

> **Worked example 9.1: how big can ability bias be?**
>
> Suppose the causal return is $\rho = 0.07$, one standard deviation of ability raises log earnings by $\gamma = 0.10$ at given schooling, schooling has standard deviation 3 years (so $\operatorname{Var}(S) = 9$), and $\operatorname{Cov}(S, A) = 0.9$. (These are invented numbers of a plausible size.)
>
> The correlation between schooling and ability is $\operatorname{Cov}(S, A)/(\sigma_S\sigma_A) = 0.9/(3 \times 1) = 0.3$, a moderate correlation.
>
> The auxiliary slope is $\delta_{AS} = 0.9/9 = 0.1$: each extra year of school goes with 0.1 standard deviations more ability.
>
> The ability bias is $\gamma\delta_{AS} = 0.10 \times 0.1 = 0.01$, so $\operatorname*{plim}\hat\rho_{OLS} = 0.07 + 0.01 = 0.08$. OLS would report an 8 percent return when the true return is 7 percent: the bias is one seventh of the true effect, about 14 percent of it. A large sample would estimate 0.08 very precisely.

### Endogeneity

The source of the trouble is a correlation between a regressor and the error term. This situation has a name.

> **Definition 9.1 (endogenous and exogenous regressors)**
>
> In the equation $y_i = \alpha + \rho S_i + u_i$, where $\rho$ is the causal parameter of interest, the regressor $S$ is **endogenous** if $\operatorname{Cov}(S, u) \ne 0$ and **exogenous** if $\operatorname{Cov}(S, u) = 0$.

The words come from Greek: *endo-* means "inside" and *exo-* means "outside". An exogenous variable is determined outside the system we are studying, like the weather in the wine regressions of Chapter 4; an endogenous one is determined together with the outcome, by the same people and the same forces. Schooling is endogenous in the wage equation because the people who choose it are the people whose ability enters the error.

Notice what the definition does *not* say. The OLS residual is always uncorrelated with $S$ in the sample; that is how OLS is built (the normal equations of Chapter 3). Endogeneity is a statement about the *structural* error $u$, the error in the equation whose slope is the causal effect. We can never compute $u$ without knowing $\rho$, which is why endogeneity cannot be detected by looking at OLS residuals.

The formula $\operatorname*{plim}\hat\rho_{OLS} = \rho + \operatorname{Cov}(S, u)/\operatorname{Var}(S)$ is more general than ability bias. Any reason for $\operatorname{Cov}(S, u) \ne 0$ produces the same failure. Omitted variables are one reason; Chapter 10 shows that errors in measuring $S$ are another, and Chapter 11 that a regressor determined jointly with the outcome (price and quantity in a market) is a third. Instrumental variables are a single tool for all three.

## 9.3 Controls and proxies: why they are not fully convincing

The recitation notes name the first remedy that comes to mind: put in enough covariates that schooling is no longer correlated with the unobserved error term. This is the strategy of Chapter 4. If we could measure $A$ and include it, the regression of $y$ on $S$ and $A$ would estimate $\rho$ without bias. The notes add at once that this "works in some cases, but often you can't find the appropriate covariates", and ask how one could measure ability at all. Some researchers have used test scores; the notes' verdict is that these results are "not 100% convincing".

There are at least three reasons for the scepticism. The first is quantitative and worth working out, because it shows that a proxy can remove only part of the bias even when it is a perfectly sensible proxy. (The derivation below is the author's, beyond the course materials.)

### A noisy proxy removes only part of the bias

Suppose a test score $T_i$ measures ability with error: $T_i = A_i + e_i$, where the test noise $e_i$ has mean 0 and variance $\sigma_e^2$ and is uncorrelated with $A$, $S$ and $\varepsilon$. We regress $y$ on $S$ and $T$ instead of on $S$ and $A$. By the omitted variables formula with controls (Theorem 4.6′ of Chapter 4), the coefficient on $S$ converges to $\rho + \gamma\,\delta$, where $\delta$ is now the coefficient on $S$ in the population regression of $A$ on $S$ and $T$.

That coefficient comes from the normal equations for a regression with two regressors. Write $\sigma_S^2 = \operatorname{Var}(S)$, $c = \operatorname{Cov}(S, A)$ and keep $\operatorname{Var}(A) = 1$. Then $\operatorname{Cov}(S, T) = \operatorname{Cov}(S, A) + \operatorname{Cov}(S, e) = c$, $\operatorname{Var}(T) = 1 + \sigma_e^2$ and $\operatorname{Cov}(T, A) = \operatorname{Var}(A) = 1$. The coefficients $(\delta, \kappa)$ on $S$ and $T$ solve

$$
\begin{bmatrix} \sigma_S^2 & c\\ c & 1 + \sigma_e^2 \end{bmatrix}
\begin{bmatrix} \delta\\ \kappa \end{bmatrix}
=
\begin{bmatrix} c\\ 1 \end{bmatrix} .
$$

By the formula for the inverse of a 2 by 2 matrix (swap the diagonal entries, negate the off-diagonal ones, divide by the determinant $D = \sigma_S^2(1 + \sigma_e^2) - c^2$),

$$
\delta = \frac{(1 + \sigma_e^2)\,c - c \cdot 1}{D} = \frac{c\,\sigma_e^2}{\sigma_S^2(1 + \sigma_e^2) - c^2} .
$$

Two checks. If the test is perfect ($\sigma_e^2 = 0$), then $\delta = 0$ and the bias disappears, as it should. If the test is pure noise ($\sigma_e^2 \to \infty$), divide the numerator and denominator by $\sigma_e^2$: $\delta \to c/\sigma_S^2 = \delta_{AS}$, the full bias of the short regression. A real test lies in between.

> **Worked example 9.2: controlling for a test score**
>
> Take the numbers of Worked example 9.1 ($\rho = 0.07$, $\gamma = 0.10$, $\sigma_S^2 = 9$, $c = 0.9$) and a test whose noise variance is $\sigma_e^2 = 0.5$. The share of the test score's variance that is true ability, its *reliability*, is $1/(1 + 0.5) = 2/3$.
>
> The determinant is $D = 9 \times 1.5 - 0.81 = 13.5 - 0.81 = 12.69$, and $\delta = 0.9 \times 0.5/12.69 = 0.45/12.69 = 0.03546$.
>
> The bias with the test-score control is $\gamma\delta = 0.10 \times 0.03546 = 0.00355$, so the controlled regression converges to $0.0735$. Without the control the bias was 0.01. A test with reliability two thirds has removed about 65 percent of the bias and left about 35 percent ($0.03546/0.1 = 0.355$).

### Two further problems

The second problem is that the proxy may itself be an outcome of schooling. A test taken at age 25 measures what people learned, and school is where much of it was learned. Controlling for such a test compares people with the same test score but different schooling, which removes part of the very effect we want to measure. Chapter 4 called this a bad control. Tests taken before schooling decisions are safer, but rarely available.

The third problem is more basic: ability is only the most obvious omitted variable. Motivation, health, family wealth, parents' connections and local labour markets may all affect both schooling and earnings. A regression can only control for what is measured, and we cannot be sure the list is complete. Whatever is left out stays in $u$, and the omitted variables formula tells us that it biases $\hat\rho_{OLS}$ whenever it is correlated with schooling.

> **Key idea: the limit of control**
>
> Controls remove bias from the variables they measure, and only in proportion to how well they measure them. When the omitted variable cannot be measured well, or cannot even be named, adding controls cannot settle the question. We need variation in schooling that is unrelated to the omitted variables by design.

## 9.4 The instrumental variables idea

### A nudge that ability does not see

The recitation notes put the second remedy this way: instrumental variables estimation "gets around the omitted variables bias problem by finding another variable, called an instrument, which affects the variable of interest but nothing else in the regression."

Here is an analogy. You want to know how much a plant's growth depends on water, but the plants that get more water also happen to sit in sunnier spots, because the gardener waters the plants that look thirsty, and those are in the sun. Comparing well-watered and poorly-watered plants mixes the effect of water with the effect of sun. Now suppose a sprinkler, controlled by a coin toss, adds water to a random half of the plants. The sprinkler does not move plants into the sun. If the sprinkled plants grow 2 centimetres more on average and the sprinkler added 4 litres of water on average, each litre is worth half a centimetre. The coin-tossed sprinkler is an instrument for water. The analogy captures the two requirements: the sprinkler must actually change the water (otherwise there is nothing to compare), and it must affect growth *only* through the water (if its spray also washed away pests, the extra growth would not all be due to water). It breaks down in one respect: in the garden we built the instrument ourselves; in economics we must find one that nature, history or policy has built for us, and we can never be completely sure that its randomness is real.

### The two conditions

> **Definition 9.2 (instrumental variable)**
>
> In the equation $y_i = \alpha + \rho S_i + u_i$, a variable $z$ is a valid **instrument** for $S$ if
>
> 1. **Relevance** (there is a **first stage**): $\operatorname{Cov}(z, S) \ne 0$;
> 2. **Exclusion** (instrument exogeneity): $\operatorname{Cov}(z, u) = 0$.

These are the two assumptions in the recitation notes, which state them in words: "the instrument z is correlated with the endogenous variable S (there is a first stage)", and "the instrument z only affects y through the variable S (exclusion restriction)".

The exclusion condition bundles two ideas, and it helps to separate them. Since $u = \gamma A + \varepsilon$ contains everything other than schooling that affects earnings, $\operatorname{Cov}(z, u) = 0$ requires, first, that $z$ is unrelated to ability and to the other omitted determinants of earnings (it is "as good as randomly assigned"), and second, that $z$ has no effect of its own on earnings other than through schooling (it is "excluded" from the wage equation). A coin toss satisfies the first idea automatically; the second has to be argued separately even for a coin toss.

The diagram below draws the assumptions. Arrows are causal effects. The instrument $z$ has an arrow to schooling $S$, which has an arrow to earnings $y$. Ability $A$ has arrows to both $S$ and $y$; that pair of arrows is what makes OLS fail. The instrument has no arrow to $y$ and no link to $A$: the two missing lines are the exclusion restriction.

<!-- visual:f9-1 -->

### Solving for the causal effect

The two conditions are all we need to recover $\rho$. Take the covariance of both sides of $y_i = \alpha + \rho S_i + u_i$ with $z_i$. Covariance is linear in each argument, and the covariance of a constant with anything is 0, so

$$
\operatorname{Cov}(y, z) = \operatorname{Cov}(\alpha + \rho S + u,\ z) = \rho\operatorname{Cov}(S, z) + \operatorname{Cov}(u, z) .
$$

By the exclusion restriction the last term is zero. By relevance we may divide by $\operatorname{Cov}(S, z)$:

$$
\rho = \frac{\operatorname{Cov}(y, z)}{\operatorname{Cov}(S, z)} .
$$

This is the formula in the recitation notes, and it is the heart of the chapter: **the causal effect is a ratio of covariances.** Compare it with OLS, $\operatorname{Cov}(y, S)/\operatorname{Var}(S) = \operatorname{Cov}(y, S)/\operatorname{Cov}(S, S)$. OLS uses $S$ itself in both places; IV replaces one copy of $S$ by $z$. OLS is the special case $z = S$, which is a valid instrument exactly when $S$ is exogenous.

### The first stage and the reduced form

Divide the numerator and denominator of the ratio by $\operatorname{Var}(z)$:

$$
\rho = \frac{\operatorname{Cov}(y, z)/\operatorname{Var}(z)}{\operatorname{Cov}(S, z)/\operatorname{Var}(z)} = \frac{\phi}{\pi} .
$$

Each piece is a bivariate regression slope with $z$ as the regressor. The denominator $\pi$ is the slope of the **first stage**, the regression of the endogenous variable on the instrument,

$$
S_i = \pi_0 + \pi z_i + \eta_i ,
$$

the second equation in the recitation's setup. The numerator $\phi$ is the slope of the **reduced form**, the regression of the outcome directly on the instrument, $y_i = \phi_0 + \phi z_i + \nu_i$. The names: "first stage" because Chapter 12 turns it into the first of two regressions; "reduced form" because, as Chapter 11 explains, it expresses the outcome in terms of exogenous variables only.

The ratio has a natural reading. The instrument moves schooling by $\pi$ years per unit of $z$. It moves earnings by $\phi$ per unit of $z$. If the instrument affects earnings only through schooling, the whole reduced-form effect is the effect of those $\pi$ years, so one year is worth $\phi/\pi$. The reduced form is "the effect of the nudge on earnings"; the first stage is "the size of the nudge"; IV rescales the first by the second.

> **Worked example 9.3: the covariances of a valid instrument**
>
> In a population, $z$ is a yes-or-no instrument equal to 1 for half of the people, so $\operatorname{Var}(z) = 0.5 \times 0.5 = 0.25$. Being nudged raises schooling by $\pi = 0.8$ years on average and raises log earnings by $\phi = 0.06$ on average.
>
> The covariances are $\operatorname{Cov}(S, z) = \pi\operatorname{Var}(z) = 0.8 \times 0.25 = 0.2$ and $\operatorname{Cov}(y, z) = \phi\operatorname{Var}(z) = 0.06 \times 0.25 = 0.015$.
>
> If the instrument is valid, $\rho = 0.015/0.2 = 0.075$, and equally $\rho = \phi/\pi = 0.06/0.8 = 0.075$. A 0.8-year nudge that raises earnings by 6 percent implies a return of 7.5 percent per year.
>
> Now suppose that, in the same population, $\operatorname{Var}(S) = 9$ and $\operatorname{Cov}(S, y) = 0.72$. OLS converges to $0.72/9 = 0.08$, half a percentage point above the IV value: the gap is the ability bias, $\operatorname{Cov}(S, u)/\operatorname{Var}(S) = 0.005$.

## 9.5 The IV estimator in a sample, and why it is consistent

### The sample analogue

The formula $\rho = \operatorname{Cov}(y, z)/\operatorname{Cov}(S, z)$ involves population covariances, which we never see. The recitation notes take the obvious next step: replace them by their sample analogues. The **instrumental variables estimator** is

$$
\hat\rho_{IV} = \frac{\sum_{i=1}^{n}(z_i - \bar z)(y_i - \bar y)}{\sum_{i=1}^{n}(z_i - \bar z)(S_i - \bar S)} ,
\qquad
\hat\alpha_{IV} = \bar y - \hat\rho_{IV}\,\bar S .
$$

The factor $1/(n - 1)$ that turns a sum of cross-products into a sample covariance appears in both numerator and denominator and cancels, so we leave it out. The intercept formula comes from the population equation: taking expectations of $y = \alpha + \rho S + u$ with $E[u] = 0$ (which we can always arrange by putting the mean of $u$ into $\alpha$) gives $E[y] = \alpha + \rho E[S]$, and its sample analogue is $\bar y = \hat\alpha_{IV} + \hat\rho_{IV}\bar S$.

The estimator is defined whenever the denominator is not zero. Since $\sum_i(z_i - \bar z) = 0$, the denominator can also be written $\sum_i (z_i - \bar z)S_i$, and likewise the numerator is $\sum_i(z_i - \bar z)y_i$. We use these shorter forms freely.

### What the estimator is made of

Substitute $y_i = \alpha + \rho S_i + u_i$ into the numerator. The constant $\alpha$ is multiplied by $\sum_i(z_i - \bar z) = 0$, so

$$
\sum_i (z_i - \bar z)y_i = \rho\sum_i(z_i - \bar z)S_i + \sum_i(z_i - \bar z)u_i ,
$$

and dividing by $\sum_i(z_i - \bar z)S_i$,

$$
\hat\rho_{IV} = \rho + \frac{\frac{1}{n}\sum_i(z_i - \bar z)u_i}{\frac{1}{n}\sum_i(z_i - \bar z)S_i} .
$$

This is the IV counterpart of the OLS decomposition in Section 9.2. The estimation error is a ratio. Its numerator is a sample covariance between the instrument and the error; its denominator is a sample covariance between the instrument and schooling.

> **Theorem 9.1 (consistency of the IV estimator)**
>
> Suppose $(y_i, S_i, z_i)$ are independent draws from one population in which $y = \alpha + \rho S + u$ with $E[u] = 0$, the variances of $S$, $z$ and $u$ are finite, $\operatorname{Cov}(z, u) = 0$ and $\operatorname{Cov}(z, S) \ne 0$. Then $\operatorname*{plim}\hat\rho_{IV} = \rho$ and $\operatorname*{plim}\hat\alpha_{IV} = \alpha$.

**Proof.** The sample covariance $\frac{1}{n}\sum_i(z_i - \bar z)u_i = \frac{1}{n}\sum_i z_iu_i - \bar z\,\bar u$ is built from sample means. By the law of large numbers, $\frac1n\sum_i z_iu_i \to E[zu]$, $\bar z \to E[z]$ and $\bar u \to E[u]$ in probability, so the whole expression converges in probability to $E[zu] - E[z]E[u] = \operatorname{Cov}(z, u) = 0$. In the same way the denominator converges in probability to $\operatorname{Cov}(z, S)$, which is not zero. The function $(a, b) \mapsto a/b$ is continuous wherever $b \ne 0$, so by the continuous mapping theorem the ratio converges in probability to $0/\operatorname{Cov}(z, S) = 0$. Hence $\hat\rho_{IV} \to \rho$. Finally $\hat\alpha_{IV} = \bar y - \hat\rho_{IV}\bar S \to E[y] - \rho E[S] = \alpha$, again by the law of large numbers and continuity. ∎

The recitation notes summarise the same argument in one line: from the law of large numbers, the sample analogue gives a consistent estimate. Two remarks on what the theorem does *not* say.

First, consistency is a large-sample property. In a finite sample $\hat\rho_{IV}$ is generally *biased*: its estimation error is a ratio of two random sums, and the expectation of a ratio is not the ratio of expectations. (Beyond the course materials: with one instrument and normal errors, the exact sampling distribution of $\hat\rho_{IV}$ has such heavy tails that its mean does not even exist. In practice this matters when the first stage is weak, Section 9.7.)

Second, the proof used $\operatorname{Cov}(z, u) = 0$ and nothing about $\operatorname{Cov}(S, u)$. Schooling may be as endogenous as it likes. The instrument does all the work.

### Instrumental variables as a method of moments

There is another way to see the estimator. The two assumptions $E[u] = 0$ and $\operatorname{Cov}(z, u) = 0$ say that the population error has mean zero and is uncorrelated with the instrument. Choose $\hat\alpha$ and $\hat\rho$ so that the *sample* residuals $\hat u_i = y_i - \hat\alpha - \hat\rho S_i$ have the same two properties:

$$
\sum_i \hat u_i = 0, \qquad \sum_i (z_i - \bar z)\hat u_i = 0 .
$$

The first equation gives $\bar y - \hat\alpha - \hat\rho\bar S = 0$, which is the intercept formula. Substituting $\hat u_i = (y_i - \bar y) - \hat\rho(S_i - \bar S)$ into the second gives $\sum_i(z_i - \bar z)(y_i - \bar y) = \hat\rho\sum_i(z_i - \bar z)(S_i - \bar S)$, which is the slope formula. So IV is the estimator that makes the residuals mimic, in the sample, the moment conditions assumed for the population. OLS does the same with $S$ in place of $z$: its normal equations say that the residuals sum to zero and are uncorrelated with $S$. This view, called the **method of moments**, will return in Chapters 11 and 12.

The view has a sobering consequence. Because IV *forces* the sample residuals to be uncorrelated with $z$, those residuals cannot tell us whether the population error is uncorrelated with $z$. We return to this in Section 9.8.

The following invented data set is small enough to compute by hand. Eight people have instrument $z$, years of schooling $S$ and log hourly wage $y$:

| person | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $z$ | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| $S$ | 10 | 12 | 12 | 14 | 12 | 13 | 14 | 15 |
| $y$ | 2.10 | 2.40 | 2.35 | 2.75 | 2.30 | 2.45 | 2.60 | 2.73 |

> **Worked example 9.4: IV and OLS on eight people**
>
> Means: $\bar z = 0.5$, $\bar S = 102/8 = 12.75$, $\bar y = 19.68/8 = 2.46$.
>
> *IV.* Since $z_i - \bar z = \pm 0.5$, the numerator is $0.5 \times (\text{sum of } y \text{ for } z = 1) - 0.5 \times (\text{sum of } y \text{ for } z = 0) = 0.5(10.08 - 9.60) = 0.24$. The denominator is $0.5(54 - 48) = 3$. So $\hat\rho_{IV} = 0.24/3 = 0.08$ and $\hat\alpha_{IV} = 2.46 - 0.08 \times 12.75 = 2.46 - 1.02 = 1.44$.
>
> *OLS.* The schooling deviations $S_i - 12.75$ are $-2.75, -0.75, -0.75, 1.25, -0.75, 0.25, 1.25, 2.25$. Their squares sum to $7.5625 + 0.5625 + 0.5625 + 1.5625 + 0.5625 + 0.0625 + 1.5625 + 5.0625 = 17.5$. The cross-products with $y$ sum to $-5.775 - 1.8 - 1.7625 + 3.4375 - 1.725 + 0.6125 + 3.25 + 6.1425 = 2.38$. So $\hat\rho_{OLS} = 2.38/17.5 = 0.136$, with intercept $2.46 - 0.136 \times 12.75 = 0.726$.
>
> *The IV residuals.* $\hat u_i = y_i - 1.44 - 0.08S_i$ gives $-0.14, 0.00, -0.05, 0.19$ for the first group and $-0.10, -0.03, 0.04, 0.09$ for the second. Each group's residuals sum to zero, so $\sum_i\hat u_i = 0$ and $\sum_i(z_i - \bar z)\hat u_i = 0.5(0) - 0.5(0) = 0$: both moment conditions hold exactly. But $\sum_i(S_i - \bar S)\hat u_i = \sum_i S_i\hat u_i = -1.40 + 0 - 0.60 + 2.66 - 1.20 - 0.39 + 0.56 + 1.35 = 0.98 > 0$. Within each group, the people with more schooling have positive residuals: the IV residuals are positively correlated with schooling, just as the error would be if high-ability people choose more school.
>
> OLS reports 13.6 percent per year; IV reports 8 percent. In these invented data the instrument says that a large part of the raw schooling–wage slope, $(0.136 - 0.08)/0.136 \approx 41$ percent, is not caused by schooling.

## 9.6 Yes-or-no instruments: the Wald estimator

Many of the best instruments are binary: drafted or not, born in the first quarter or not, first two children of the same sex or not. For a binary instrument the IV estimator becomes a ratio of two differences in means, which is easy to compute, easy to explain and easy to picture.

> **Theorem 9.2 (the Wald estimator)**
>
> Let $z_i \in \{0, 1\}$, with $n_1$ observations having $z_i = 1$ and $n_0 = n - n_1$ having $z_i = 0$, both positive. Write $\bar y_1, \bar S_1$ for the means in the $z = 1$ group and $\bar y_0, \bar S_0$ for the $z = 0$ group. If $\bar S_1 \ne \bar S_0$, then $\hat\rho_{IV} = (\bar y_1 - \bar y_0)/(\bar S_1 - \bar S_0)$: the difference in mean outcomes divided by the difference in mean treatments.

**Proof.** Because $\sum_i(z_i - \bar z) = 0$, $\sum_i(z_i - \bar z)(y_i - \bar y) = \sum_i z_i(y_i - \bar y) - \bar z\sum_i (y_i - \bar y) = \sum_i z_i(y_i - \bar y)$, and the last sum runs only over the $n_1$ people with $z_i = 1$:

$$
\sum_i z_i(y_i - \bar y) = n_1(\bar y_1 - \bar y) .
$$

The overall mean is a weighted average of the group means, $\bar y = (n_1\bar y_1 + n_0\bar y_0)/n$, so

$$
\bar y_1 - \bar y = \frac{n\bar y_1 - n_1\bar y_1 - n_0\bar y_0}{n} = \frac{n_0(\bar y_1 - \bar y_0)}{n} ,
$$

using $n - n_1 = n_0$. Hence the numerator of $\hat\rho_{IV}$ is $\frac{n_1n_0}{n}(\bar y_1 - \bar y_0)$. The same steps with $S$ in place of $y$ give the denominator $\frac{n_1n_0}{n}(\bar S_1 - \bar S_0)$. The common factor $n_1n_0/n$ cancels. ∎

The formula is named after Abraham Wald, who in 1940 proposed fitting a line by splitting the data into two groups and joining their means. In IV language: the numerator is the reduced form and the denominator is the first stage. This is consistent with Chapter 3 (Section 3.4), where we saw that a regression on a dummy variable has slope equal to the difference in means between the two groups. The first-stage regression of $S$ on $z$ has slope $\bar S_1 - \bar S_0$, the reduced-form regression of $y$ on $z$ has slope $\bar y_1 - \bar y_0$, and IV is their ratio, $\hat\phi/\hat\pi$.

For the eight people of Worked example 9.4: $\bar S_1 = 54/4 = 13.5$, $\bar S_0 = 48/4 = 12$, $\bar y_1 = 10.08/4 = 2.52$ and $\bar y_0 = 9.60/4 = 2.40$, so the Wald estimator is $(2.52 - 2.40)/(13.5 - 12) = 0.12/1.5 = 0.08$, the same as before.

The figure plots the eight people and the two group means. The IV estimate is the slope of the line joining the two group means; it uses only the variation in schooling *between* the groups, which the instrument created. The OLS line fits all the points and also uses the variation *within* each group, where people with more schooling also have higher wages for reasons that, under our assumptions, include ability.

<!-- visual:f9-2 -->

The picture explains why IV discards information on purpose. Within a group defined by $z$, schooling still varies, but that variation is the self-chosen kind, mixed up with ability. The only variation that the exclusion restriction certifies as clean is the difference between the groups. IV keeps exactly that variation and throws the rest away. The price is precision, which the next section measures.

## 9.7 The first stage: relevance and the price of precision

### Relevance can be checked

Of the two conditions on an instrument, relevance is the one the data can test. The first-stage regression of $S$ on $z$ estimates $\pi$, and its t-statistic tests $H_0: \pi = 0$. The recitation's "First Stage" printout, the regression of education on nearc4 (a dummy for growing up near a four-year college), reports $\hat\pi = 0.82902$ with standard error 0.10370, a t-statistic of 7.99 and an F statistic of 63.91. With a single regressor $F = t^2$: $(0.82902/0.10370)^2 = 7.9944^2 = 63.91$. The null of no first stage is rejected decisively. The same printout reports an R-squared of only 0.0208: living near a college explains about 2 percent of the variation in schooling. Significant does not mean large, and the small R-squared will cost us below.

If $\pi = 0$ the instrument identifies nothing: the population ratio $\operatorname{Cov}(y, z)/\operatorname{Cov}(S, z)$ is $0/0$ under the exclusion restriction, and in a sample the estimator divides a noisy number by another noisy number near zero. If $\pi$ is not zero but small, we have a **weak instrument**: the denominator is small relative to its own sampling noise, and $\hat\rho_{IV}$ is unstable. (Beyond the course materials: a widely used rule of thumb, from Staiger and Stock (1997), treats a first-stage F statistic below about 10 as a warning sign. The nearc4 first stage passes comfortably.)

### How precise is IV?

> **Theorem 9.3 (large-sample distribution of the IV estimator)**
>
> Under the assumptions of Theorem 9.1, suppose in addition that $E[u \mid z] = 0$ and $\operatorname{Var}(u \mid z) = \sigma_u^2$ (homoskedasticity). Then $\sqrt n(\hat\rho_{IV} - \rho)$ converges in distribution to a normal distribution with mean 0 and variance $\sigma_u^2\operatorname{Var}(z)/\operatorname{Cov}(z, S)^2 = \sigma_u^2/[\operatorname{Var}(S)\operatorname{Corr}(z, S)^2]$.

**Proof sketch.** Multiply the decomposition of Section 9.5 by $\sqrt n$:

$$
\sqrt n(\hat\rho_{IV} - \rho) = \frac{\frac{1}{\sqrt n}\sum_i(z_i - \bar z)u_i}{\frac{1}{n}\sum_i(z_i - \bar z)S_i} .
$$

The denominator converges in probability to $\operatorname{Cov}(z, S)$, as in Theorem 9.1. In the numerator, $\frac{1}{\sqrt n}\sum_i(z_i - \bar z)u_i = \frac{1}{\sqrt n}\sum_i(z_i - \mu_z)u_i - \sqrt n(\bar z - \mu_z)\,\bar u$, where $\mu_z = E[z]$. The second term is a product of something that stays bounded in probability ($\sqrt n(\bar z - \mu_z)$, by the central limit theorem) and something that converges to zero ($\bar u$), so it vanishes. The first term is $\sqrt n$ times the mean of the independent, identically distributed variables $(z_i - \mu_z)u_i$, which have mean $E[(z - \mu_z)E[u \mid z]] = 0$ and variance $E[(z - \mu_z)^2u^2] = E[(z - \mu_z)^2E[u^2 \mid z]] = \sigma_u^2\operatorname{Var}(z)$. By the central limit theorem it converges to $N(0, \sigma_u^2\operatorname{Var}(z))$. Dividing by the denominator's limit (Slutsky's theorem, as in Chapter 3) gives variance $\sigma_u^2\operatorname{Var}(z)/\operatorname{Cov}(z, S)^2$. For the second form, write $\operatorname{Cov}(z, S)^2 = \operatorname{Corr}(z, S)^2\operatorname{Var}(z)\operatorname{Var}(S)$ and cancel $\operatorname{Var}(z)$. ∎

Compare the OLS formula of Chapter 3 under homoskedasticity: $\sqrt n(\hat\rho_{OLS} - \operatorname*{plim}\hat\rho_{OLS})$ has variance $\sigma^2/\operatorname{Var}(S)$, where $\sigma^2$ is the error variance of the OLS regression. For the same error variance, the IV variance has the extra factor $1/\operatorname{Corr}(z, S)^2$, which is at least 1 and is enormous when the instrument is weakly correlated with schooling. That is the price of using only the variation the instrument creates.

To estimate the standard error, replace each population quantity by its sample analogue. With $s_u^2 = \frac{1}{n - 2}\sum_i \hat u_i^2$, where $\hat u_i = y_i - \hat\alpha_{IV} - \hat\rho_{IV}S_i$ uses the *actual* schooling $S_i$,

$$
\operatorname{SE}(\hat\rho_{IV}) = \sqrt{\frac{s_u^2\sum_i(z_i - \bar z)^2}{\left[\sum_i(z_i - \bar z)(S_i - \bar S)\right]^2}} .
$$

There is a neat rewriting. The first-stage slope is $\hat\pi = \sum_i(z_i - \bar z)(S_i - \bar S)/\sum_i(z_i - \bar z)^2$, so the fraction under the root equals $s_u^2/(\hat\pi^2\sum_i(z_i - \bar z)^2)$. And $\hat\pi^2\sum_i(z_i - \bar z)^2$ is the sum of squared deviations of the first-stage fitted values $\hat\pi_0 + \hat\pi z_i$ from their mean, which is the *model sum of squares* of the first stage, $R^2_{fs}\cdot\sum_i(S_i - \bar S)^2$. Therefore

$$
\operatorname{SE}(\hat\rho_{IV}) = \sqrt{\frac{s_u^2}{\text{first-stage model SS}}} = \sqrt{\frac{s_u^2}{R^2_{fs}\sum_i(S_i - \bar S)^2}} ,
\qquad
\operatorname{SE}(\hat\rho_{OLS}) = \sqrt{\frac{s^2}{\sum_i(S_i - \bar S)^2}} .
$$

The OLS standard error divides by the total variation in schooling; the IV standard error divides by the part of it that the instrument explains.

> **Worked example 9.5: reproducing the standard errors on the Card printouts**
>
> All the numbers below are printed in the recitation notes. For OLS: the error mean square is $s^2 = 0.17757$ and the corrected total sum of squares of educ (from the first-stage printout) is 21562, so $\operatorname{SE}(\hat\rho_{OLS}) = \sqrt{0.17757/21562} = \sqrt{0.000008235} = 0.002870$, matching the printed 0.00287.
>
> For IV, the "2SLS with PROC SYSLIN" printout reports the error mean square $s_u^2 = 0.310091$, computed from residuals that use actual education. The first-stage model sum of squares is 448.60420. So $\operatorname{SE}(\hat\rho_{IV}) = \sqrt{0.310091/448.60420} = \sqrt{0.00069124} = 0.026291$, matching the printed 0.026291 to all six digits.
>
> The IV standard error is $0.026291/0.002870 = 9.16$ times the OLS one. Most of that comes from the weak correlation between instrument and schooling: $R^2_{fs} = 448.6042/21562 = 0.020805$ and $1/\sqrt{0.020805} = 6.933$. The rest comes from the larger residual variance, $\sqrt{0.310091/0.17757} = 1.3215$. Indeed $6.933 \times 1.3215 = 9.162$.
>
> The "Second Stage" printout, which simply regresses lwage on the fitted values educhat, reports the same coefficient but a standard error of 0.02067. That number is wrong: it computes residuals with fitted rather than actual education. The recitation notes warn that the second-stage standard errors "need to be corrected"; Chapter 12 explains the correction in detail.

## 9.8 The exclusion restriction: what cannot be tested, and what goes wrong

### A bias formula for invalid instruments

If the exclusion restriction fails, the argument of Theorem 9.1 still goes through except at one step: the numerator of the error ratio converges to $\operatorname{Cov}(z, u)$ instead of zero. So

$$
\operatorname*{plim}\hat\rho_{IV} = \rho + \frac{\operatorname{Cov}(z, u)}{\operatorname{Cov}(z, S)} ,
\qquad
\operatorname*{plim}\hat\rho_{OLS} = \rho + \frac{\operatorname{Cov}(S, u)}{\operatorname{Var}(S)} .
$$

Put both in terms of correlations, using $\operatorname{Cov}(a, b) = \operatorname{Corr}(a, b)\sigma_a\sigma_b$:

$$
\text{IV bias} = \frac{\operatorname{Corr}(z, u)}{\operatorname{Corr}(z, S)}\cdot\frac{\sigma_u}{\sigma_S},
\qquad
\text{OLS bias} = \operatorname{Corr}(S, u)\cdot\frac{\sigma_u}{\sigma_S} .
$$

The comparison is now transparent. IV is less biased than OLS only if $|\operatorname{Corr}(z, u)|/|\operatorname{Corr}(z, S)| < |\operatorname{Corr}(S, u)|$. A weak first stage divides the instrument's own small sin by a small number. A nearly valid but weak instrument can be *worse* than OLS.

> **Worked example 9.6: a small violation with a modest first stage**
>
> Build a population in which ability $A$ has variance 1, the instrument $z$ is a fair coin ($\operatorname{Var}(z) = 0.25$) independent of $A$, and
>
> $S = 12 + 0.8z + 0.9A + v$, with $\operatorname{Var}(v) = 8.03$,
>
> $y = \alpha + 0.08S + 0.10A + \theta z + \varepsilon$,
>
> with $v$ and $\varepsilon$ independent of everything else. Then $\operatorname{Var}(S) = 0.8^2 \times 0.25 + 0.9^2 + 8.03 = 0.16 + 0.81 + 8.03 = 9$ and $\operatorname{Cov}(z, S) = 0.8 \times 0.25 = 0.2$. The error is $u = 0.10A + \theta z + \varepsilon$, with $\operatorname{Cov}(S, u) = 0.9 \times 0.10 + 0.8 \times 0.25\,\theta = 0.09 + 0.2\theta$ and $\operatorname{Cov}(z, u) = 0.25\theta$.
>
> *Valid instrument* ($\theta = 0$): OLS converges to $0.08 + 0.09/9 = 0.09$; IV converges to $0.08 + 0/0.2 = 0.08$, the truth.
>
> *Small violation* ($\theta = 0.01$: being nudged raises log earnings by 1 percent directly, not through schooling): OLS converges to $0.08 + 0.092/9 = 0.0902$, IV to $0.08 + 0.0025/0.2 = 0.08 + 0.0125 = 0.0925$. The IV bias, $\theta/\pi = 0.01/0.8 = 0.0125$, is now *larger* than the OLS bias of 0.0102.
>
> A direct effect of only 1 percent ruins the estimate because the first stage is 0.8 years: the 1 percent is attributed to schooling and scaled up by $1/0.8$.

In the interactive below you control the strength of the first stage, the ability bias and a possible direct effect of the instrument, and watch the sampling distributions of OLS and IV across repeated samples. With the defaults, OLS is tightly clustered around the wrong answer 0.09 and IV is widely spread around the right answer 0.08. Shrink the first stage and IV spreads further; add a direct effect and IV's centre moves by $\theta/\pi$.

<!-- visual:i9-1 -->

### Why one instrument cannot test itself

Can we test $\operatorname{Cov}(z, u) = 0$? The natural idea is to compute the IV residuals and check whether they are correlated with $z$. Section 9.5 showed why this fails: IV *chooses* $\hat\rho$ to make $\sum_i(z_i - \bar z)\hat u_i$ exactly zero. The sample correlation is zero by construction, whatever the truth. With one instrument for one endogenous regressor (an *exactly identified* model) the exclusion restriction is an assumption, not a testable hypothesis.

When there are more instruments than endogenous regressors, each instrument gives its own estimate of $\rho$, and if they disagree by more than sampling error, at least one is invalid. That is the idea behind the over-identification tests that Problem Set VI points to (Wooldridge, Section 15.5); Chapters 11 and 12 develop them. Even then the test has power only against instruments that disagree; if all instruments are invalid in the same direction, they agree on the wrong answer.

So the exclusion restriction must be argued, not estimated. The arguments that make applied researchers believe an instrument are of three kinds:

1. **Institutional knowledge**: how the instrument was generated (a lottery machine, a legal birthday cutoff, the biology of births) and why it could not reflect ability.
2. **Balance checks** (beyond the course materials, standard practice): characteristics determined before the instrument, such as parents' education or race, should have the same distribution for $z = 0$ and $z = 1$, just as in a randomized experiment.
3. **Thinking through every channel**: list the ways the instrument could affect the outcome other than through the treatment, and ask whether each is plausible and how large it would need to be to matter. Worked example 9.6 shows that the answer depends on the size of the first stage.

The four applications that follow are studies in exactly this kind of argument.

## 9.9 Living near a college: Card's instrument

### The idea

The recitation notes illustrate IV with "an alternative (and clever) instrument for schooling" developed by David Card (1995). The insight, in the notes' words, is that people who live closer to colleges have a lower cost of attending school, and therefore higher education levels. Card's instrument is an indicator, nearc4, equal to 1 if the person grew up near a four-year college. The notes add a caution that is the theme of this section: the quality of this instrument "has been the subject of debate", and readers should make their own judgement about its validity. (Beyond the retained materials: the original study uses men from the National Longitudinal Survey of Young Men, with wages observed in 1976.)

### Reading the printouts

The notes print four SAS regressions on the same 3010 men. Everything below can be read from them or computed from them.

| regression | dependent variable | regressor | coefficient | standard error |
|---|---|---|---|---|
| Simple OLS | lwage | educ | 0.05209 | 0.00287 |
| First stage | educ | nearc4 | 0.82902 | 0.10370 |
| Second stage | lwage | educhat | 0.18806 | 0.02067 (wrong, see Worked example 9.5) |
| 2SLS (SYSLIN) | lwage | educ | 0.188063 | 0.026291 |

The first stage says that men who grew up near a four-year college have 0.829 more years of schooling on average. Since a regression on a dummy reproduces the two group means (Chapter 3), the intercept 12.69801 is the mean education of men not near a college, and $12.69801 + 0.82902 = 13.52703$ is the mean for men near one. The overall mean education, 13.26346, is a weighted average of the two, which pins down the share $p$ of men near a college: $12.69801 + 0.82902p = 13.26346$ gives $p = 0.56545/0.82902 = 0.6821$. About two thirds of the sample grew up near a four-year college.

The IV estimate is 0.188, more than three and a half times the OLS estimate of 0.052. Because the IV estimate equals the Wald ratio of the reduced form to the first stage (Theorem 9.2), the reduced form is not printed but is implied: $\hat\phi = \hat\pi\,\hat\rho_{IV} = 0.82902 \times 0.18806 = 0.1559$. Men who grew up near a college earn about 15.6 log points more, and IV attributes all of that to their extra 0.829 years of school.

> **Worked example 9.7: confidence intervals for the two estimates**
>
> Using the normal approximation of Theorem 9.3 (the sample of 3010 is large), a 95 percent confidence interval is the estimate plus or minus 1.96 standard errors.
>
> OLS: $0.05209 \pm 1.96 \times 0.00287 = 0.05209 \pm 0.00563$, the interval $[0.0465,\ 0.0577]$.
>
> IV: $0.188063 \pm 1.96 \times 0.026291 = 0.188063 \pm 0.051530$, the interval $[0.1365,\ 0.2396]$.
>
> The intervals do not overlap. The IV interval is about nine times as wide (Worked example 9.5 explains why), yet even its lower end is more than twice the OLS estimate.

The figure shows the two estimates with their intervals, together with the first stage and implied reduced form whose ratio is the IV estimate.

<!-- visual:f9-3 -->

### A puzzle, and four ways to read it

Ability bias predicts that OLS is too *high*. Here IV is far *higher* than OLS. What could explain that? Each of the following explanations has been offered, and the reader of the recitation's caution should weigh them.

1. **The instrument is invalid, and biased upward.** Families who live near four-year colleges are more often urban, may have higher incomes, and their children may attend better schools and live in stronger labour markets. All of these can raise earnings directly, so $\operatorname{Cov}(z, u) > 0$ is plausible. By Section 9.8, the IV bias is $\operatorname{Cov}(z, u)/\operatorname{Cov}(z, S)$; in Wald form, a direct effect of $d$ log points between the two groups adds $d/0.829$ to the estimate. A direct earnings advantage of 0.05 for men near a college would add about 0.06. (Beyond the retained materials: Card's own regressions control for region, urban residence and family background variables, which addresses some of this; the recitation's simple version has no controls.)
2. **OLS is biased downward by measurement error.** If reported schooling contains errors, OLS is pulled toward zero, a result proved in Chapter 10. IV with a valid instrument corrects for this as well. This pushes OLS down but cannot by itself explain a gap this large unless the errors are big.
3. **Returns differ across people.** (Beyond the course materials.) If the return to schooling is not the same for everyone, the IV estimate weights most heavily the people whose schooling the instrument actually changes: here, people for whom the cost of travelling to college decided whether they went. If these people, perhaps from poorer families, have high returns to extra schooling, IV can exceed the average return. This idea was formalised by Imbens and Angrist (1994) as the *local average treatment effect*.
4. **Chance.** The intervals do not overlap, so sampling error alone is an unlikely explanation, provided the instrument is valid.

The honest conclusion is the one the recitation notes leave the reader with. The printouts show that the instrument is relevant: a first-stage t-statistic of 7.99. They cannot show that it is excluded. That has to be argued, and reasonable economists have argued both ways.

## 9.10 The Vietnam draft lottery

### The question

The course reading list for Lecture 14a begins with Joshua Angrist's 1990 paper "Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records". The paper itself is not part of the retained course materials; the summary here is the author's. The question is the effect of military service on later civilian earnings. The treatment is binary: $D_i = 1$ if man $i$ is a Vietnam-era veteran.

OLS (a comparison of veterans with non-veterans) is not credible, for reasons that point in both directions. Men who volunteered may have had worse civilian prospects; men who were rejected for health or test-score reasons were kept out; men in college could obtain deferments. The selection is complicated and its net sign unknown.

### The instrument

In the draft lotteries held between 1969 and 1972, the United States determined the order of call-up by chance. Each birth date was assigned a random sequence number, and men whose numbers fell below a ceiling set by the Selective Service were draft-eligible. Eligibility, $z_i = 1$, was therefore a function of birth date and a lottery: as close to random assignment as any natural experiment gets. It changed the probability of serving, but far from one for one. Many eligible men did not serve (they failed the physical examination or obtained deferments), and many ineligible men volunteered. Using Social Security earnings records, Angrist found that in the early 1980s the earnings of white veterans were about 15 percent lower than those of comparable non-veterans.

With a binary treatment and a binary instrument, the Wald estimator compares the eligibility groups:

$$
\hat\rho_{Wald} = \frac{\bar y_{\text{eligible}} - \bar y_{\text{ineligible}}}{\bar D_{\text{eligible}} - \bar D_{\text{ineligible}}} .
$$

The denominator is a difference in *veteran rates*, since the mean of a 0-1 variable is the proportion of ones.

> **Worked example 9.8: a draft-lottery Wald estimate (invented numbers)**
>
> Suppose that among men of one birth cohort, 35 percent of draft-eligible men and 19 percent of ineligible men served, and that ten years later their mean annual earnings were \$15,710 and \$16,100.
>
> First stage: $0.35 - 0.19 = 0.16$. Eligibility raised the probability of serving by 16 percentage points.
>
> Reduced form: $15{,}710 - 16{,}100 = -390$ dollars. Eligibility lowered average earnings by \$390.
>
> Wald: $-390/0.16 = -2437.5$ dollars. If eligibility affects earnings only through service, serving lowers annual earnings by about \$2,440, which is $2437.5/16{,}100 = 15.1$ percent of the ineligible men's mean.
>
> Why the scaling? Suppose, as a simplification, that eligibility never kept a man out of service who would otherwise have served. Then only 16 out of every 100 eligible men served *because* they were eligible, and the other 84 would have had the same status either way. The \$390 average loss is spread over all 100, so the 16 who were moved into service lost, on average, about $390 \times 100/16 = 2437.5$ dollars each.

The last line of the worked example is the best intuition for any Wald estimate. The reduced form is an average over everybody with $z = 1$; only a fraction of them (the first stage) were affected; the effect per affected person is the reduced form divided by that fraction.

The exclusion restriction says that the lottery number affected earnings only through military service. It could fail if eligible men changed their behaviour without serving, for example by staying in school longer to obtain a deferment, a concern discussed in the later literature. Each such channel would be attributed to service and scaled up by $1/0.16$, more than sixfold.

Use the interactive to explore Wald estimates for the draft lottery and the other two natural experiments of this chapter. The presets load the invented numbers of Worked examples 9.8, 9.9 and 9.10; the direct-effect slider shows how much a violation of the exclusion restriction moves the estimate.

<!-- visual:i9-2 -->

## 9.11 Compulsory schooling and quarter of birth

### How a birthday can change schooling

The second paper on the reading list is Angrist and Krueger (1991), "Does Compulsory School Attendance Affect Schooling and Earnings?". Problem Set VI asks students to replicate its ordinary least squares and IV estimates of the returns to schooling for the 1980 Census, reported in its Table V, columns 1 through 4, and to present their results next to the published ones in the same layout. The paper is not in the retained materials; the description that follows is the author's.

The instrument rests on two kinds of rules. In a stylised version (actual cutoff dates and leaving ages varied from state to state), children start school in the calendar year in which they turn six, so children born early in the year start school older than children born late in the year. Compulsory attendance laws allow students to leave school once they reach a particular birthday, typically the sixteenth. A student who leaves at the first legal opportunity therefore has spent less time in school if born early in the year, because the leaving birthday arrives sooner after school entry.

> **Worked example 9.9: potential schooling by quarter of birth**
>
> Take four children born in the year 2000, on 15 February, 15 May, 15 August and 15 November. All of them turn six in 2006, so all enter school on 1 September 2006, and each may leave on the sixteenth birthday.
>
> Age at entry: the February child is 6 years and 6.5 months old ($6 + 6.5/12 = 6.542$ years); the May child, 6 years 3.5 months (6.292); the August child, 6 years 0.5 months (6.042); the November child, 5 years 9.5 months (5.792).
>
> Time between entering school and the sixteenth birthday is $16$ minus the age at entry: 9.458, 9.708, 9.958 and 10.208 years.
>
> A student born in November who leaves on the earliest legal date has been in school three quarters of a year longer than one born in February ($10.208 - 9.458 = 0.75$).

The figure turns the worked example into a timeline, one bar per quarter of birth.

<!-- visual:f9-4 -->

Most students stay well past the legal leaving age, and they are unaffected. So the first stage, the difference in average schooling between people born in the first quarter and the rest, is small: a fraction of a year, coming entirely from those who leave early. Its virtue is that birth dates are plausibly unrelated to ability.

> **Worked example 9.10: a quarter-of-birth Wald estimate (invented numbers)**
>
> Suppose that in a census sample of men, those born in the first quarter average 12.60 years of schooling and those born in other quarters average 12.71, and that their mean log weekly wages are 5.8920 and 5.9008.
>
> First stage: $12.60 - 12.71 = -0.11$ years. Reduced form: $5.8920 - 5.9008 = -0.0088$.
>
> Wald: $-0.0088/(-0.11) = 0.08$. Both differences are negative; their ratio, the return to schooling, is positive, 8 percent per year.
>
> Note how small both differences are. A reduced form of under 1 percent is invisible unless the sample is enormous, which is why this design needs census data with hundreds of thousands of observations. It is also why a tiny violation of the exclusion restriction would matter: a direct effect of birth quarter on wages of 0.002 would move the estimate by $0.002/0.11 = 0.018$.

### What the study found, and the debate

Angrist and Krueger used many instruments at once (quarter of birth interacted with year of birth), combined by two-stage least squares, the subject of Chapter 12. They report that the IV estimates of the return to schooling are close to the OLS estimates, which suggests that ability bias in OLS is not large for these men. They also document that the quarter-of-birth pattern in schooling is concentrated among people with little schooling, as the compulsory-attendance mechanism predicts, with little or no pattern in college completion.

Two concerns arose later (beyond the course materials). Bound, Jaeger and Baker (1995) showed that with a weak first stage and many instruments, two-stage least squares is biased toward OLS in finite samples, and that season of birth may be related to family background, which would violate exclusion. Both are instances of the general lessons of Sections 9.7 and 9.8: small first stages magnify problems.

When you replicate Table V for Problem Set VI, organise the results as the problem set asks: one column of your estimates next to the corresponding published column, for both the OLS and IV specifications, with standard errors underneath. The published estimates are the benchmark; differences in the third decimal place usually come from sample definitions, and Chapter 5 discusses what counts as "close" in a replication.

## 9.12 Family size and mothers' work

### The question

The third paper is Angrist and Evans (1998), "Children and Their Parents' Labor Supply: Evidence from Exogenous Variation in Family Size". It asks how having another child affects a mother's work. (The paper is not in the retained materials; the summary is the author's.) Mothers with more children work less on average, but the comparison is not causal: women who plan large families may also plan less market work, and career plans may shape fertility. Fertility is endogenous in the labour-supply equation.

### Two instruments

The study focuses on the third child among women with at least two children, using US Census data, and uses two sources of variation in whether a third child arrives.

- **Same-sex siblings.** Many American parents prefer to have both a son and a daughter. Parents whose first two children are both boys or both girls are more likely to have a third. The sexes of the first two children are, for practical purposes, random.
- **Twins.** A mother whose second birth is twins has a third child with certainty. Twin births are also close to random, at least conditional on the mother's age.

For both instruments the endogenous variable is binary ($D_i = 1$ if the mother has more than two children), and the outcome is, for example, whether she worked last year. The Wald estimator applies.

> **Worked example 9.11: two Wald estimates of the effect of a third child (invented numbers)**
>
> *OLS-style comparison:* mothers with three or more children have an employment rate of 0.44, mothers with exactly two 0.61; the raw difference is $-0.17$.
>
> *Same-sex instrument:* among mothers whose first two children have the same sex, 43 percent have a third child; among those with a boy and a girl, 37 percent. Employment rates are 0.560 and 0.567. First stage $0.43 - 0.37 = 0.06$; reduced form $0.560 - 0.567 = -0.007$; Wald $-0.007/0.06 = -0.117$.
>
> *Twins instrument:* among mothers whose second birth was twins, 100 percent have more than two children; among the others, 38 percent. Employment rates are 0.525 and 0.574. First stage $1 - 0.38 = 0.62$; reduced form $-0.049$; Wald $-0.049/0.62 = -0.079$.
>
> Both IV estimates say that a third child lowers the mother's probability of working, by roughly 8 to 12 percentage points, but by less than the 17 points of the raw comparison.

The qualitative pattern of the worked example is the one Angrist and Evans report: the IV estimates are negative but noticeably smaller in magnitude than OLS, implying that part of the OLS gap reflects the kind of women who have larger families rather than the effect of the children.

Again the exclusion restriction can be questioned (beyond the course materials). Same-sex children can share clothes and bedrooms, which lowers the cost of a given family size and could affect the household budget directly. A twin birth changes not only the number of children but also their spacing. Rosenzweig and Wolpin (2000) discuss such channels. Notice that the two instruments have different weaknesses: the same-sex first stage is small, so a small violation is amplified, whereas the twins first stage is large but the "treatment" it creates (two children at once) is not quite the same as an ordinary third birth.

### What the four studies have in common

| study | instrument $z$ | endogenous variable | outcome | main worry about exclusion |
|---|---|---|---|---|
| Card (1995) | grew up near a four-year college | years of schooling | log wage | college towns differ in income and labour markets |
| Angrist (1990) | draft-eligible lottery number | Vietnam-era veteran | earnings | eligible men may change schooling or plans without serving |
| Angrist and Krueger (1991) | born in first quarter | years of schooling | log weekly wage | season of birth linked to family background |
| Angrist and Evans (1998) | same-sex first two children; twins | more than two children | mother's employment | household costs; spacing of births |

In each case the instrument is something the person did not choose, it changes the endogenous variable for some people, and the argument for exclusion relies on knowing how the instrument came about. In each case the first stage is far from one for one, and the Wald estimator rescales the reduced form by it. And in each case, the smaller the first stage, the more any violation of exclusion is magnified.

## 9.13 Exercises

1. **(Concept)** In a regression of log wages on years of schooling, discuss whether each candidate instrument for schooling is likely to satisfy relevance and exclusion: (a) the father's years of schooling; (b) a tuition voucher offered by lottery to a random half of high-school seniors; (c) the person's own IQ score measured at age 18; (d) the number of siblings; (e) whether the person was born in the first quarter of the year.
2. **(Computation)** In the model $y = \alpha + \rho S + \gamma A + \varepsilon$ of Section 9.2, let $\rho = 0.06$, $\gamma = 0.12$, $\operatorname{Var}(S) = 6.25$, $\operatorname{Var}(A) = 1$ and $\operatorname{Corr}(S, A) = 0.4$. (a) Find $\operatorname{Cov}(S, A)$, $\delta_{AS}$ and $\operatorname*{plim}\hat\rho_{OLS}$. (b) What correlation between schooling and ability would make the ability bias as large as $\rho$ itself? Is that possible?
3. **(Computation)** In a population, $\operatorname{Var}(z) = 0.24$, $\operatorname{Cov}(S, z) = 0.15$, $\operatorname{Cov}(y, z) = 0.012$, $\operatorname{Var}(S) = 8$ and $\operatorname{Cov}(S, y) = 0.68$. (a) Find the first-stage slope $\pi$, the reduced-form slope $\phi$ and, assuming $z$ is a valid instrument, $\rho$. (b) Find the probability limit of OLS and the implied $\operatorname{Cov}(S, u)$.
4. **(Computation)** Six people have $z = (0, 1, 2, 0, 1, 2)$, $S = (10, 12, 13, 11, 12, 14)$ and $y = (2.0, 2.3, 2.4, 2.2, 2.2, 2.5)$. (a) Compute $\hat\rho_{IV}$ and $\hat\alpha_{IV}$. (b) Compute $\hat\rho_{OLS}$ and its intercept. (c) Verify that the IV residuals sum to zero and are uncorrelated with $z$ in the sample.
5. **(Proof)** (a) Show that for any instrument $z$ with $\sum_i(z_i - \bar z)(S_i - \bar S) \ne 0$, $\hat\rho_{IV} = \hat\phi/\hat\pi$, where $\hat\phi$ and $\hat\pi$ are the OLS slopes from regressing $y$ on $z$ and $S$ on $z$. (b) Show that replacing $z$ by $a + bz$ with $b \ne 0$ leaves $\hat\rho_{IV}$ unchanged. (c) Use (b) to explain why it does not matter whether a binary instrument is coded "eligible = 1" or "ineligible = 1".
6. **(Proof)** (a) Show that IV with $z = S$ is OLS. (b) Show that if $S_i = c + dz_i$ exactly for every $i$, with $d \ne 0$, then $\hat\rho_{IV} = \hat\rho_{OLS}$. Explain in words why this makes sense.
7. **(Proof)** Suppose $z$ is independent of $A$ and $\varepsilon$ but has a direct effect on earnings: $y = \alpha + \rho S + \gamma A + \theta z + \varepsilon$, with $S = \pi_0 + \pi z + \lambda A + v$. Show that $\operatorname*{plim}\hat\rho_{IV} = \rho + \theta/\pi$. What happens as $\pi \to 0$ with $\theta$ fixed?
8. **(Computation)** (Card printouts.) Using only the numbers in Section 9.9: (a) compute the implied reduced-form coefficient of lwage on nearc4; (b) compute the share of men near a college; (c) compute the mean log wage of men near and not near a college (use the dependent mean 6.26183); (d) check that the IV intercept 3.767472 equals $\bar y - \hat\rho_{IV}\bar S$.
9. **(Computation)** (Card printouts.) (a) Compute the first-stage R-squared from its sums of squares. (b) If a new survey had the same variances and first-stage strength, how many men would it need for the IV standard error to fall to 0.01? (c) How many for the IV standard error to equal the OLS standard error of 0.00287?
10. **(Computation)** Repeat Worked example 9.2 with a better test, $\sigma_e^2 = 0.25$. (a) What is the test's reliability and the probability limit of the controlled regression? (b) What share of the ability bias remains? (c) Find the noise variance $\sigma_e^2$ that leaves exactly half of the bias, and the corresponding reliability.
11. **(Computation)** In the population of Worked example 9.6 with $\theta = 0.01$, vary the first stage $\pi$ while adjusting $\operatorname{Var}(v)$ so that $\operatorname{Var}(S) = 9$. (a) Find the probability limits of IV and OLS for $\pi = 0.4$ and for $\pi = 1.6$. (b) Find the value of $\pi$ at which the IV bias equals the OLS bias.
12. **(Application)** In a draft-lottery cohort, the veteran rate is 0.30 among eligible men and 0.18 among ineligible men, and mean log earnings are 0.018 lower among eligible men. (a) Compute the Wald estimate of the effect of service on log earnings. (b) Suppose eligibility also caused some men to stay in school longer, raising the eligible group's mean log earnings by 0.006 through that channel alone. What is the Wald estimate after removing this channel? In which direction did the violation bias the original estimate?
13. **(Application)** In a large census sample with equal numbers of men born in each quarter, mean schooling is 12.60, 12.68, 12.72 and 12.73 years for quarters 1 to 4, and mean log weekly wages are 5.8920, 5.8985, 5.9015 and 5.9024. Compute Wald estimates of the return to schooling comparing (a) quarter 1 with quarter 4; (b) quarter 1 with quarters 2 to 4 pooled; (c) quarter 2 with quarter 3. (d) Which comparison would you expect to be the least precise, and why?
14. **(Application)** Among mothers with at least two children, 40 percent of those whose first two children have the same sex have a third child, against 34.5 percent of the others; their mean weekly hours of work are 17.20 and 17.53. Among mothers whose second birth was twins, all have more than two children, against 37 percent of other mothers; mean hours are 15.90 and 17.47. (a) Compute both Wald estimates of the effect of a third child on weekly hours. (b) Why is the twins first stage less than 1 even though every twin mother has a third child? (c) Give two reasons why two instruments might give different answers even in large samples.
15. **(Application)** Return to the puzzle of Section 9.9. (a) If men who grew up near a college would earn 3 log points more than other men even with the same schooling, what is the corrected IV estimate? (b) How large would this direct earnings advantage have to be for the corrected IV estimate to equal the OLS estimate 0.05209?
16. **(Proof)** (a) Show that $[\sum_i(z_i - \bar z)(S_i - \bar S)]^2/\sum_i(z_i - \bar z)^2$ equals the model sum of squares of the first-stage regression, and hence $R^2_{fs}\sum_i(S_i - \bar S)^2$. (b) For a binary instrument with $P(z = 1) = p$ and first stage $\pi$, show that the asymptotic variance of Theorem 9.3 becomes $\sigma_u^2/(p(1 - p)\pi^2)$. (c) Evaluate the approximate standard error for $\sigma_u^2 = 0.17$, $p = 0.5$, $\pi = 0.8$ and $n = 2000$.
17. **(Application)** A university assigns first-year students to dormitories by lottery. Students in dorms near the lecture hall ($z = 1$) attend 82 percent of lectures on average, and students in distant dorms attend 74 percent. Mean exam scores (out of 100) are 71.2 and 70.0. (a) Estimate the effect of attendance on the exam score: how many points are 10 more percentage points of attendance worth? (b) Name one way the exclusion restriction could fail, and say in which direction it would bias your estimate.

### Solutions

> **Solution 9.1**
>
> (a) Father's schooling is relevant (children of educated parents get more schooling) but unlikely to be excluded: educated fathers pass on ability, connections and family income, all of which can raise earnings directly. (b) A voucher assigned by lottery is as good as random, so unrelated to ability; it is relevant if it changes college attendance. Exclusion needs the voucher to affect earnings only through schooling, which is plausible if it can only be spent on tuition. This is the best candidate. (c) IQ at 18 is relevant but is a measure of ability itself, which is in the error term; it fails exclusion badly. It is a candidate *control* (with the limitations of Section 9.3), not an instrument. (d) The number of siblings is relevant (resources per child) but reflects family background, which affects earnings directly; exclusion is doubtful. (e) Quarter of birth is weakly relevant through compulsory attendance laws (Section 9.11) and plausibly unrelated to ability, though the debate about season-of-birth effects shows that exclusion must still be argued.

> **Solution 9.2**
>
> (a) $\sigma_S = \sqrt{6.25} = 2.5$ and $\sigma_A = 1$, so $\operatorname{Cov}(S, A) = 0.4 \times 2.5 \times 1 = 1.0$. Then $\delta_{AS} = 1.0/6.25 = 0.16$, the bias is $\gamma\delta_{AS} = 0.12 \times 0.16 = 0.0192$, and $\operatorname*{plim}\hat\rho_{OLS} = 0.06 + 0.0192 = 0.0792$.
>
> (b) In general $\gamma\delta_{AS} = \gamma\operatorname{Corr}(S, A)\sigma_A/\sigma_S$. Setting it equal to $0.06$: $0.12 \times \operatorname{Corr} \times 1/2.5 = 0.06$, so $\operatorname{Corr} = 0.06 \times 2.5/0.12 = 1.25$. A correlation cannot exceed 1, so with these values of $\gamma$ and the variances, ability bias cannot be as large as the true effect. The largest possible bias (correlation 1) is $0.12/2.5 = 0.048$.

> **Solution 9.3**
>
> (a) $\pi = \operatorname{Cov}(S, z)/\operatorname{Var}(z) = 0.15/0.24 = 0.625$ years; $\phi = \operatorname{Cov}(y, z)/\operatorname{Var}(z) = 0.012/0.24 = 0.05$; $\rho = \operatorname{Cov}(y, z)/\operatorname{Cov}(S, z) = 0.012/0.15 = 0.08$, which equals $\phi/\pi = 0.05/0.625 = 0.08$.
>
> (b) $\operatorname*{plim}\hat\rho_{OLS} = 0.68/8 = 0.085$. Since $\operatorname{Cov}(S, y) = \rho\operatorname{Var}(S) + \operatorname{Cov}(S, u)$, $\operatorname{Cov}(S, u) = 0.68 - 0.08 \times 8 = 0.04$, and the OLS bias is $0.04/8 = 0.005$.

> **Solution 9.4**
>
> Means: $\bar z = 1$, $\bar S = 72/6 = 12$, $\bar y = 13.6/6 = 2.2667$ (exactly $34/15$). Deviations $z_i - \bar z = (-1, 0, 1, -1, 0, 1)$ and $S_i - \bar S = (-2, 0, 1, -1, 0, 2)$.
>
> (a) $\sum(z_i - \bar z)y_i = -2.0 + 2.4 - 2.2 + 2.5 = 0.7$; $\sum(z_i - \bar z)S_i = -10 + 13 - 11 + 14 = 6$. So $\hat\rho_{IV} = 0.7/6 = 7/60 = 0.1167$ and $\hat\alpha_{IV} = 34/15 - (7/60) \times 12 = 34/15 - 21/15 = 13/15 = 0.8667$.
>
> (b) $\sum(S_i - \bar S)^2 = 4 + 0 + 1 + 1 + 0 + 4 = 10$; $\sum(S_i - \bar S)y_i = -4.0 + 2.4 - 2.2 + 5.0 = 1.2$. So $\hat\rho_{OLS} = 1.2/10 = 0.12$ with intercept $2.2667 - 0.12 \times 12 = 0.8267$.
>
> (c) Residuals $\hat u_i = y_i - 13/15 - (7/60)S_i$: for $S = 10, 12, 13, 11, 12, 14$, the fitted values are $2.0333, 2.2667, 2.3833, 2.1500, 2.2667, 2.5000$, so $\hat u = (-0.0333, 0.0333, 0.0167, 0.0500, -0.0667, 0.0000)$. Their sum is $0$. And $\sum(z_i - \bar z)\hat u_i = 0.0333 + 0.0167 - 0.0500 + 0.0000 = 0$ (exactly: $-(-1/30) + 1/60 - 1/20 + 0 = 2/60 + 1/60 - 3/60 = 0$).

> **Solution 9.5**
>
> (a) $\hat\phi = \sum(z_i - \bar z)(y_i - \bar y)/\sum(z_i - \bar z)^2$ and $\hat\pi = \sum(z_i - \bar z)(S_i - \bar S)/\sum(z_i - \bar z)^2$. Both have the same denominator, which is positive because $\hat\pi$ exists only if $z$ varies. Dividing, the denominators cancel and $\hat\phi/\hat\pi = \sum(z_i - \bar z)(y_i - \bar y)/\sum(z_i - \bar z)(S_i - \bar S) = \hat\rho_{IV}$.
>
> (b) If $z_i' = a + bz_i$, then $\bar z' = a + b\bar z$ and $z_i' - \bar z' = b(z_i - \bar z)$. Numerator and denominator of $\hat\rho_{IV}$ are both multiplied by $b \ne 0$, which cancels.
>
> (c) Recoding "ineligible = 1" means $z' = 1 - z$, that is $a = 1$, $b = -1$. By (b) the estimate is unchanged. In the Wald form, both the reduced form and the first stage change sign, and the ratio does not.

> **Solution 9.6**
>
> (a) With $z = S$, $\hat\rho_{IV} = \sum(S_i - \bar S)(y_i - \bar y)/\sum(S_i - \bar S)(S_i - \bar S)$, which is the OLS formula.
>
> (b) If $S_i = c + dz_i$, then $S_i - \bar S = d(z_i - \bar z)$, so $z_i - \bar z = (S_i - \bar S)/d$. Substituting into $\hat\rho_{IV}$ multiplies numerator and denominator by $1/d$, leaving $\sum(S_i - \bar S)(y_i - \bar y)/\sum(S_i - \bar S)^2 = \hat\rho_{OLS}$. In words: IV uses only the variation in $S$ that $z$ explains. If $z$ explains all of it, IV uses all of it, which is what OLS does. Equivalently, by Exercise 5(b), IV with $z$ is IV with $c + dz = S$, which is OLS by (a).

> **Solution 9.7**
>
> The error in the equation $y = \alpha + \rho S + u$ is $u = \gamma A + \theta z + \varepsilon$. Because $z$ is independent of $A$ and $\varepsilon$, $\operatorname{Cov}(z, u) = \theta\operatorname{Var}(z)$. Also $\operatorname{Cov}(z, S) = \pi\operatorname{Var}(z) + \lambda\operatorname{Cov}(z, A) + \operatorname{Cov}(z, v) = \pi\operatorname{Var}(z)$, assuming $v$ is independent of $z$. By the bias formula of Section 9.8, $\operatorname*{plim}\hat\rho_{IV} = \rho + \theta\operatorname{Var}(z)/(\pi\operatorname{Var}(z)) = \rho + \theta/\pi$. As $\pi \to 0$ with $\theta \ne 0$ fixed, the bias $\theta/\pi$ grows without bound in absolute value: a weak instrument with any direct effect produces arbitrarily large errors.

> **Solution 9.8**
>
> (a) $\hat\phi = \hat\pi\hat\rho_{IV} = 0.82902 \times 0.18806 = 0.15591$.
>
> (b) $p = (13.26346 - 12.69801)/0.82902 = 0.56545/0.82902 = 0.6821$.
>
> (c) The regression of lwage on nearc4 has slope $\bar y_1 - \bar y_0 = 0.15591$, and $\bar y = \bar y_0 + p(\bar y_1 - \bar y_0)$. So $\bar y_0 = 6.26183 - 0.6821 \times 0.15591 = 6.26183 - 0.10634 = 6.1555$ and $\bar y_1 = 6.1555 + 0.15591 = 6.3114$.
>
> (d) $\bar y - \hat\rho_{IV}\bar S = 6.26183 - 0.188063 \times 13.26346 = 6.26183 - 2.49437 = 3.76746$, which matches the printed 3.767472 up to rounding in the printed means.

> **Solution 9.9**
>
> (a) $R^2_{fs} = 448.60420/21562 = 0.020805$, matching the printed 0.0208.
>
> (b) The standard error is proportional to $1/\sqrt n$ when everything else is fixed. So $n = 3010 \times (0.026291/0.01)^2 = 3010 \times 6.9122 = 20{,}806$ men, nearly seven times the sample.
>
> (c) $n = 3010 \times (0.026291/0.00287)^2 = 3010 \times 83.92 = 252{,}600$ men, about 84 times the sample. A weak instrument is very expensive in data.

> **Solution 9.10**
>
> (a) Reliability is $1/1.25 = 0.8$. $D = 9 \times 1.25 - 0.81 = 10.44$, $\delta = 0.9 \times 0.25/10.44 = 0.02155$, the bias is $0.10 \times 0.02155 = 0.00216$, and the controlled regression converges to $0.07216$.
>
> (b) The remaining share is $0.02155/0.1 = 0.2155$, about 22 percent. A more reliable test removes more of the bias, but even reliability 0.8 leaves over a fifth.
>
> (c) Half the bias means $\delta = 0.05$: $0.9\sigma_e^2 = 0.05(9(1 + \sigma_e^2) - 0.81) = 0.05(8.19 + 9\sigma_e^2) = 0.4095 + 0.45\sigma_e^2$, so $0.45\sigma_e^2 = 0.4095$ and $\sigma_e^2 = 0.91$. The reliability is $1/1.91 = 0.524$.

> **Solution 9.11**
>
> (a) IV: $\operatorname*{plim} = 0.08 + \theta/\pi$. OLS: $\operatorname{Cov}(S, u) = 0.09 + 0.25\pi\theta$, so $\operatorname*{plim} = 0.08 + (0.09 + 0.0025\pi)/9$. For $\pi = 0.4$: IV $0.08 + 0.025 = 0.105$, OLS $0.08 + 0.091/9 = 0.09011$. For $\pi = 1.6$: IV $0.08 + 0.00625 = 0.08625$, OLS $0.08 + 0.094/9 = 0.09044$. The weak instrument is much worse than OLS; the strong one is better.
>
> (b) Set $0.01/\pi = (0.09 + 0.0025\pi)/9$. Multiply by $9\pi$: $0.09 = 0.09\pi + 0.0025\pi^2$, that is $0.0025\pi^2 + 0.09\pi - 0.09 = 0$. The positive root is $\pi = (-0.09 + \sqrt{0.0081 + 0.0009})/0.005 = (-0.09 + 0.094868)/0.005 = 0.9737$. Below about 0.97 years of first stage, this instrument is more biased than OLS.

> **Solution 9.12**
>
> (a) First stage $0.30 - 0.18 = 0.12$; reduced form $-0.018$; Wald $-0.018/0.12 = -0.15$: service lowers log earnings by 0.15, about 15 percent.
>
> (b) The part of the reduced form due to service alone is $-0.018 - 0.006 = -0.024$, so the corrected estimate is $-0.024/0.12 = -0.20$. The violation (a positive direct effect of eligibility) made the original estimate less negative, biasing it toward zero by $0.006/0.12 = 0.05$.

> **Solution 9.13**
>
> (a) First stage $12.60 - 12.73 = -0.13$; reduced form $5.8920 - 5.9024 = -0.0104$; Wald $0.0104/0.13 = 0.08$.
>
> (b) With equal group sizes, the pooled quarter 2 to 4 means are $(12.68 + 12.72 + 12.73)/3 = 12.71$ and $(5.8985 + 5.9015 + 5.9024)/3 = 5.9008$. First stage $-0.11$, reduced form $-0.0088$, Wald $0.08$ (as in Worked example 9.10).
>
> (c) First stage $12.68 - 12.72 = -0.04$; reduced form $5.8985 - 5.9015 = -0.0030$; Wald $0.0030/0.04 = 0.075$.
>
> (d) Comparison (c): its first stage, 0.04 years, is the smallest, so by Theorem 9.3 its standard error is the largest (the variance is proportional to $1/\pi^2$, and it also uses only half the sample).

> **Solution 9.14**
>
> (a) Same sex: first stage $0.40 - 0.345 = 0.055$, reduced form $17.20 - 17.53 = -0.33$ hours, Wald $-0.33/0.055 = -6.0$ hours per week. Twins: first stage $1 - 0.37 = 0.63$, reduced form $15.90 - 17.47 = -1.57$, Wald $-1.57/0.63 = -2.49$ hours per week.
>
> (b) The first stage is a *difference*: the twin mothers' rate (1) minus the rate among other mothers (0.37), many of whom have a third child anyway. The twins instrument changes family size only for mothers who would otherwise have stopped at two.
>
> (c) First, the instruments affect different groups of mothers (those who respond to a same-sex pair versus those who would have stopped at two), and the effect of a third child may differ across these groups. Second, one instrument may violate exclusion (for example, through hand-me-down savings or through birth spacing). A third reason, sampling error, disappears in large samples; the same-sex estimate is the noisier one because its first stage is small.

> **Solution 9.15**
>
> (a) Subtract the direct effect from the reduced form: $(0.15591 - 0.03)/0.82902 = 0.12591/0.82902 = 0.1519$.
>
> (b) Solve $(0.15591 - d)/0.82902 = 0.05209$: $d = 0.15591 - 0.82902 \times 0.05209 = 0.15591 - 0.04318 = 0.11273$. A direct advantage of about 11 log points (about 12 percent) for men who grew up near a college would be needed. Whether that is plausible is exactly the debate the recitation notes mention.

> **Solution 9.16**
>
> (a) The first-stage fitted values are $\hat S_i = \hat\pi_0 + \hat\pi z_i$, with mean $\bar S$ (OLS fitted values have the same mean as the dependent variable), so $\hat S_i - \bar S = \hat\pi(z_i - \bar z)$. The model sum of squares is $\sum(\hat S_i - \bar S)^2 = \hat\pi^2\sum(z_i - \bar z)^2$. Substituting $\hat\pi = \sum(z_i - \bar z)(S_i - \bar S)/\sum(z_i - \bar z)^2$ gives $[\sum(z_i - \bar z)(S_i - \bar S)]^2/\sum(z_i - \bar z)^2$. By the definition of R-squared (Chapter 3), the model sum of squares is $R^2_{fs}$ times the total sum of squares $\sum(S_i - \bar S)^2$.
>
> (b) For binary $z$, $\operatorname{Var}(z) = p(1 - p)$ and $\operatorname{Cov}(z, S) = \pi\operatorname{Var}(z)$. So $\sigma_u^2\operatorname{Var}(z)/\operatorname{Cov}(z, S)^2 = \sigma_u^2p(1 - p)/(\pi^2p^2(1 - p)^2) = \sigma_u^2/(p(1 - p)\pi^2)$.
>
> (c) $\sqrt{0.17/(2000 \times 0.25 \times 0.64)} = \sqrt{0.17/320} = \sqrt{0.00053125} = 0.0230$.

> **Solution 9.17**
>
> (a) First stage $0.82 - 0.74 = 0.08$ (8 percentage points of attendance); reduced form $71.2 - 70.0 = 1.2$ points. Wald $1.2/0.08 = 15$ exam points per unit of attendance (going from 0 to 100 percent), so 10 percentage points of attendance are worth $1.5$ points.
>
> (b) Living near the lecture hall may also mean living near the library, study groups or teaching assistants' office hours, which could raise exam scores directly. That would make the reduced form larger than the effect of attendance alone, biasing the estimate upward. (Conversely, if near dorms were noisier and students slept less, the bias would be downward.)

## 9.14 Summary

When a regressor is correlated with the error term, it is endogenous, and OLS converges to the causal effect plus $\operatorname{Cov}(S, u)/\operatorname{Var}(S)$. In the schooling model with unobserved ability, this is the omitted variables formula: OLS converges to $\rho + \gamma\delta_{AS}$. Adding controls removes bias only for what is measured, and a noisy proxy for ability removes only part of it.

An instrument is a variable that shifts the regressor (relevance, $\operatorname{Cov}(z, S) \ne 0$) and is unrelated to the error (exclusion, $\operatorname{Cov}(z, u) = 0$). Taking covariances of the structural equation with $z$ gives the causal effect as a ratio of covariances, $\rho = \operatorname{Cov}(y, z)/\operatorname{Cov}(S, z)$, which is also the ratio of the reduced form to the first stage. Its sample analogue is consistent by the law of large numbers. With a binary instrument it is the Wald estimator, a ratio of differences in means. IV is less precise than OLS by roughly a factor $1/|\operatorname{Corr}(z, S)|$, and when exclusion fails its bias is $\operatorname{Cov}(z, u)/\operatorname{Cov}(z, S)$, which a weak first stage magnifies. Relevance can be tested; with one instrument, exclusion cannot, and must be argued from how the instrument came about.

The course's applications show the method at work: college proximity, where IV exceeds OLS and the validity of the instrument is debated; the draft lottery, a randomized instrument for military service; quarter of birth, which shifts schooling through compulsory attendance laws; and same-sex siblings and twins, which shift family size.

- Endogeneity: $\operatorname{Cov}(S, u) \ne 0$; $\operatorname*{plim}\hat\rho_{OLS} = \rho + \operatorname{Cov}(S, u)/\operatorname{Var}(S)$, which is $\rho + \gamma\delta_{AS}$ for omitted ability.
- Instrument conditions: first stage $\operatorname{Cov}(z, S) \ne 0$; exclusion $\operatorname{Cov}(z, u) = 0$.
- IV estimator: $\hat\rho_{IV} = \sum(z_i - \bar z)(y_i - \bar y)/\sum(z_i - \bar z)(S_i - \bar S) = \hat\phi/\hat\pi$; consistent by the law of large numbers.
- Wald estimator for binary $z$: $(\bar y_1 - \bar y_0)/(\bar S_1 - \bar S_0)$.
- Precision: $\operatorname{SE}(\hat\rho_{IV}) = \sqrt{s_u^2/(R^2_{fs}\sum(S_i - \bar S)^2)}$, with residuals computed from actual $S$.
- Invalid instrument: $\operatorname*{plim}\hat\rho_{IV} = \rho + \operatorname{Cov}(z, u)/\operatorname{Cov}(z, S)$; a direct effect $\theta$ of a binary instrument adds $\theta/\pi$.
- Card's printouts: OLS 0.052, first stage 0.829, IV 0.188 (standard error 0.026), implied reduced form 0.156.

## Sources

Course: MIT OpenCourseWare 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum, [course home page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/).

- Syllabus and Readings pages: unit F, "Instrumental variables, simultaneous equations models, measurement error", topic 14a "Using IV to solve omitted-variables problems"; lecture note 14 ("Instrumental variables for omitted-variables problems"); readings Wooldridge Chapter 15, Goldberger Chapter 31, Angrist (1990), Angrist and Krueger (1991), and Angrist and Evans (1998). The text of lecture note 14 was not available in the retained materials; the chapter's sequence follows the topic list and the recitation notes.
- Recitation notes "Implementation of IV and Two-Stage Least Squares" (James Berry, recitation of 4 May 2007): the schooling model with unmeasured ability and the probability limit of the short regression (Section 9.2); the remark on covariates and test scores (Section 9.3); the definition of an instrument, the covariance derivation, consistency from the law of large numbers, and the two assumptions stated as first stage and exclusion restriction (Sections 9.4 and 9.5); Card's college-proximity instrument with the caution about its validity, and the four SAS printouts (Simple OLS, First Stage, Second Stage, 2SLS with PROC SYSLIN) used in Sections 9.7 and 9.9 and Exercises 8, 9 and 15. The two-stage least squares procedure and its proof of equivalence with IV belong to Chapter 12.
- Problem Set VI: part A (Wooldridge problems 15.2, 15.3, 15.7 and 15.10; the problem texts were not available in the retained materials, and Exercises 1 to 7 and 16 practise the same skills with original problems) and part B (replicating the OLS and IV estimates of Angrist and Krueger (1991), Table V, columns 1 to 4, for the 1980 Census, with the published results side by side), Section 9.11 and Exercise 13. The data were not available; all quarter-of-birth numbers are invented. Part D's hint about testing instrument validity (Wooldridge, Section 15.5) is mentioned in Section 9.8.

Readings on the course list, summarised by the author (not part of the retained materials): J. Angrist, "Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records", *American Economic Review* 80 (1990); J. Angrist and A. Krueger, "Does Compulsory School Attendance Affect Schooling and Earnings?", *Quarterly Journal of Economics* 106 (1991); J. Angrist and W. Evans, "Children and Their Parents' Labor Supply: Evidence from Exogenous Variation in Family Size", *American Economic Review* 88 (1998); D. Card, "Using Geographic Variation in College Proximity to Estimate the Return to Schooling", in *Aspects of Labour Market Behaviour* (University of Toronto Press, 1995).

Supplementary, outside the course: A. Wald, "The Fitting of Straight Lines if Both Variables Are Subject to Error", *Annals of Mathematical Statistics* 11 (1940); G. Imbens and J. Angrist, "Identification and Estimation of Local Average Treatment Effects", *Econometrica* 62 (1994); J. Bound, D. Jaeger and R. Baker, "Problems with Instrumental Variables Estimation When the Correlation Between the Instruments and the Endogenous Explanatory Variable Is Weak", *Journal of the American Statistical Association* 90 (1995); D. Staiger and J. Stock, "Instrumental Variables Regression with Weak Instruments", *Econometrica* 65 (1997); M. Rosenzweig and K. Wolpin, "Natural 'Natural Experiments' in Economics", *Journal of Economic Literature* 38 (2000). The noisy-proxy derivation of Section 9.3, the proofs of Theorems 9.1 to 9.3, the comparison of IV and OLS biases, and all invented data in the worked examples and exercises are the author's.
