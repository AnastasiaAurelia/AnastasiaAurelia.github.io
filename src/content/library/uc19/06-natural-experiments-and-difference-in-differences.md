## 6.1 A policy changes in one place

Suppose one state raises its minimum wage on 1 April and the neighbouring state does not. Fast-food employment in the first state is a little higher in November than it was in February. Did the higher wage floor create jobs? Perhaps, but employment also moves with the weather, the business cycle and a hundred other things that have nothing to do with the policy. The raw before-and-after change mixes the effect of the policy with everything else that changed over those months.

The previous chapters offered two tools. Chapter 4 showed what goes wrong when an omitted variable is correlated with the regressor of interest, and Chapter 5 showed how dummies and interactions let a regression describe group differences. Neither can, on its own, turn an association into a cause. A **natural experiment** is a situation in which the world, rather than the researcher, creates a treated group and a comparison group: a law that applies in one state and not in the next, a programme rolled out to some schools first. Lecture 12b of 14.32 is titled "Regression analysis of natural experiments, differences-in-differences", and its running example is the Card and Krueger study of the New Jersey minimum wage. The recitation of 13 April 2007 (James Berry) then reworks the same idea for a second application, a randomized experiment on children's test scores in India.

This chapter builds the method from the ground up. We start with a table of four averages, show that a regression with an interaction term computes exactly the same number, state precisely what must be true for that number to be a causal effect, and then learn how to test the assumption, and where the test stops being able to help. The data in every worked example are invented, with plausible magnitudes; the published results of the studies named here are not in the course materials we are following, so we do not quote them.

> **Key idea: two comparisons, one subtracted from the other**
>
> A before-after comparison is contaminated by time. A treated-versus-untreated comparison is contaminated by pre-existing differences between the groups. Subtracting the untreated group's before-after change from the treated group's before-after change removes both contaminations at once, provided time would have affected both groups in the same way.

## 6.2 The 2 by 2 table of means

### Four averages

Call the two groups **treated** and **control** (in Card and Krueger, New Jersey, NJ, is treated and Pennsylvania, PA, is control). Call the two periods **before** and **after** the policy (in the recitation's notation $T_1$ and $T_2$). Let $y$ be the outcome, say the average number of full-time-equivalent employees per fast-food store. There are four **cell means**: the average of $y$ in each combination of group and period. The recitation arranges them as a table with a row for each state, a column for each period, and a final column and a final row for differences:

| | Before | After | Difference across time |
|---|---|---|---|
| Control | $\bar y_{C,B}$ | $\bar y_{C,A}$ | $\bar y_{C,A} - \bar y_{C,B}$ |
| Treated | $\bar y_{T,B}$ | $\bar y_{T,A}$ | $\bar y_{T,A} - \bar y_{T,B}$ |
| Difference across groups | $\bar y_{T,B} - \bar y_{C,B}$ | $\bar y_{T,A} - \bar y_{C,A}$ | |

The bar means "average of"; the first subscript is the group (T or C), the second the period (B or A). The two right-hand entries in the top two rows are the before-after changes; the two bottom entries are the treated-minus-control gaps. The bottom-right cell is left empty on purpose, because it is what the method is after.

### The estimator

The **difference-in-differences** (DD) estimator is the change in the treated group minus the change in the control group:

$$
\hat\tau_{DD} = \big(\bar y_{T,A} - \bar y_{T,B}\big) - \big(\bar y_{C,A} - \bar y_{C,B}\big).
$$

Subtracting in the other order, gap after minus gap before, gives the same number, because rearranging four terms does not change them:

$$
\big(\bar y_{T,A} - \bar y_{C,A}\big) - \big(\bar y_{T,B} - \bar y_{C,B}\big) = \bar y_{T,A} - \bar y_{C,A} - \bar y_{T,B} + \bar y_{C,B} = \hat\tau_{DD}.
$$

This symmetry is why the table has a "difference across time" column and a "difference across groups" row, and why either one can be taken first. Notice what each simple comparison would have given on its own:

- *Before-after, treated group only*: $\bar y_{T,A} - \bar y_{T,B}$. It assumes nothing else changed over time.
- *After only, treated versus control*: $\bar y_{T,A} - \bar y_{C,A}$. It assumes the two groups would have been equal without the policy.

DD uses the control group's before-after change to estimate "what time alone does", and uses the before period to estimate "how the groups differ regardless of the policy".

> **Worked example 6.1: a policy in one state**
>
> Invented data. Average full-time-equivalent employment per store, in a treated state (policy introduced between the two surveys) and a control state:
>
> | | Before | After | Change |
> |---|---|---|---|
> | Control | 23.0 | 21.5 | $-1.5$ |
> | Treated | 20.0 | 21.0 | $+1.0$ |
> | Gap, treated minus control | $-3.0$ | $-0.5$ | $+2.5$ |
>
> The treated group's raw before-after change is $+1.0$ jobs per store. But in the control state, which got no policy, employment fell by $1.5$: something in the economy pushed employment down. The DD estimate removes that: $\hat\tau_{DD} = 1.0 - (-1.5) = 2.5$ jobs per store. Reading the table the other way, the gap moved from $-3.0$ to $-0.5$, again a change of $2.5$.
>
> The after-only comparison, $21.0 - 21.5 = -0.5$, would have said the policy cost jobs, because the treated state had fewer jobs per store to begin with. Three simple comparisons give $+1.0$, $-0.5$ and, after proper subtraction, $+2.5$.

The next figure draws this example. The two solid lines are the data. The dashed line is a *counterfactual*: where the treated group would have gone had it followed the control group's change, starting from its own before level. The DD estimate is the vertical distance between the treated group's actual after value and that dashed endpoint.

<!-- visual:f6-1 -->

Look first at the dashed line: it is parallel to the control line, so it starts at 20.0 and ends at $20.0 - 1.5 = 18.5$. The treated group actually ended at 21.0. The vertical gap, $21.0 - 18.5 = 2.5$, is the DD estimate. Parallel lines are the picture of the assumption that the rest of this chapter examines.

The explorer below lets you set the four ingredients that generate a 2 by 2 table: the baseline level of the control group, the baseline gap, the common change over time, and the true effect. There is also a slider for a *differential* trend, a change over time that only the treated group experiences for reasons unrelated to the policy. Set it to zero and DD recovers the true effect exactly; move it away from zero and watch the estimate drift by exactly that amount.

<!-- visual:i6-1 -->

## 6.3 The same number from a regression

### The estimating equation

In practice we want standard errors, controls and tests, so the four-cell calculation is done inside a regression. Let $NJ_i = 1$ if observation $i$ is in the treated state and $0$ otherwise, let $D2_t = 1$ in the after period and $0$ in the before period, and write the regression, which is Card and Krueger's estimating equation from the recitation (the Greek letters are this book's, since the symbols did not survive in the retained text):

$$
y_{it} = \alpha + \beta\, NJ_i + \gamma\, D2_t + \delta\,(NJ_i \times D2_t) + \varepsilon_{it}.
$$

The subscript $i$ labels the unit (a store), $t$ the period, and $\varepsilon_{it}$ is the error. The product $NJ_i \times D2_t$ is an interaction in the sense of Chapter 5; it equals 1 only for treated units in the after period, that is, for the one cell that actually received the policy. Taking the conditional mean in each cell, using $E[\varepsilon_{it}\mid\cdot] = 0$:

| | Before ($D2 = 0$) | After ($D2 = 1$) | Change |
|---|---|---|---|
| Control ($NJ = 0$) | $\alpha$ | $\alpha + \gamma$ | $\gamma$ |
| Treated ($NJ = 1$) | $\alpha + \beta$ | $\alpha + \beta + \gamma + \delta$ | $\gamma + \delta$ |
| Gap | $\beta$ | $\beta + \delta$ | $\delta$ |

The coefficients read straight off the table. $\alpha$ is the control group's before level. $\beta$ is the baseline gap, the pre-existing difference between the groups. $\gamma$ is the change over time in the control group, the time trend. And $\delta$ is the *difference between the two changes over time* (or between the two gaps): the DD. The question "what is the effect of the policy?" has become "what is the coefficient on the interaction?"

### The regression reproduces the table

Is the OLS estimate $\hat\delta$ really the DD of cell means, even with unequal numbers of stores in the cells? Yes, and the proof is the one you saw for Theorem 5.1 and Theorem 5.2.

> **Theorem 6.1 (the saturated 2 by 2 regression gives the cell means)**
>
> Suppose each of the four cells contains at least one observation. In the OLS regression of $y$ on a constant, $NJ$, $D2$ and $NJ \times D2$, the fitted value in every cell equals the cell mean. Consequently $\hat\alpha = \bar y_{C,B}$, $\hat\beta = \bar y_{T,B} - \bar y_{C,B}$, $\hat\gamma = \bar y_{C,A} - \bar y_{C,B}$ and $\hat\delta = \hat\tau_{DD}$.

**Proof.** The model predicts $c_{C,B} = \alpha$ in the control-before cell, $c_{C,A} = \alpha + \gamma$, $c_{T,B} = \alpha + \beta$ and $c_{T,A} = \alpha + \beta + \gamma + \delta$. This map from $(\alpha, \beta, \gamma, \delta)$ to the four predicted cell values is one-to-one, because it can be inverted:

$$
\alpha = c_{C,B},\quad \beta = c_{T,B} - c_{C,B},\quad \gamma = c_{C,A} - c_{C,B},\quad \delta = c_{T,A} - c_{T,B} - c_{C,A} + c_{C,B}.
$$

So minimising the sum of squared residuals over $(\alpha, \beta, \gamma, \delta)$ is the same as minimising over the four cell values $c$. For an observation in a cell with prediction $c$, the residual is $y - c$, and the total is a sum of four separate pieces, one per cell. Within one cell with $n$ observations and mean $\bar y$,

$$
\sum (y - c)^2 = \sum (y - \bar y)^2 + n(\bar y - c)^2,
$$

(expand $y - c = (y - \bar y) + (\bar y - c)$; the cross term vanishes because deviations from a mean sum to zero). The right side is smallest when $c = \bar y$. Since the four pieces involve different $c$'s, each is minimised by its own cell mean. Substituting the cell means into the inverted formulas gives the result. ∎

Two practical consequences. First, nothing is lost by running the regression instead of the table, and the regression adds standard errors and the ability to include other covariates. Second, with covariates the coefficient is no longer a simple cell-mean calculation, but its interpretation as the interaction effect stays the same.

> **Warning: the lone treatment dummy is not the effect**
>
> The coefficient on $NJ$ alone is the *before* gap $\beta$, and the coefficient on $D2$ alone is the *control group's* trend $\gamma$. Neither is the policy effect. Only the interaction is. A regression of $y$ on $NJ$ and $D2$ without the interaction would force the treated group's change to equal the control group's change, which rules out an effect by assumption.

### Units observed twice

When the same units appear in both periods (the same stores, the same children), each unit contributes two rows. The DD can then be computed in a second way: take each unit's *change* $\Delta y_i = y_{i,A} - y_{i,B}$ and compare the average change of treated units with the average change of controls. This is the same number as $\hat\delta$ when each unit appears once in each period, because the average of the differences equals the difference of the averages: $\overline{\Delta y}_T - \overline{\Delta y}_C = (\bar y_{T,A} - \bar y_{T,B}) - (\bar y_{C,A} - \bar y_{C,B})$. The advantage of the second view is that it makes the inference problem transparent: you are comparing two groups of changes, one number per unit, with an ordinary two-sample comparison. In the stacked regression the two rows of one unit are correlated, but the usual OLS standard-error formula treats all rows as independent, so it is simply the wrong formula. For the interaction coefficient with positively correlated rows it actually *overstates* the uncertainty, because differencing cancels the part of the outcome that is fixed for each unit (with $n$ units per group, all variances $\sigma^2$ and within-unit correlation $\rho$, the usual formula estimates roughly $4\sigma^2/n$, while Theorem 6.3 in Section 6.7 shows the true variance is $4\sigma^2(1-\rho)/n$; in Worked example 6.4 the stacked formula gives about $5.57$ against $2.16$ from the gains). For other coefficients, or when whole groups such as schools or states share shocks, ignoring the correlation can make standard errors too *small*. Correlated errors are the autocorrelation problem the course takes up later (the readings list serial correlation under inference problems); the two-sample comparison of gains avoids the issue in the simple two-period case.

## 6.4 When is the interaction a causal effect?

### Potential outcomes

Section 6.2 described a calculation. Whether it deserves the word "effect" depends on what is assumed. To say precisely what, we use the **potential outcomes** notation. For unit $i$ in period $t$ let $y_{it}(0)$ be the outcome the unit would have if untreated, and $y_{it}(1)$ the outcome if treated. We observe only one of them: $y_{it}(1)$ for treated units after the policy, $y_{it}(0)$ otherwise. The effect on the treated in the after period is

$$
\tau = E\big[\,y_{i,A}(1) - y_{i,A}(0) \mid \text{treated}\,\big].
$$

The second term in the bracket is a counterfactual and cannot be observed. We need an assumption that lets us estimate it from data we do have.

### The common-trends assumption

The recitation states the critical assumption in plain words: in the absence of the intervention, both states would have the same time trend. In symbols:

$$
E\big[y_{i,A}(0) - y_{i,B}(0) \mid \text{treated}\big] = E\big[y_{i,A}(0) - y_{i,B}(0) \mid \text{control}\big].
$$

Both sides are changes in *untreated* outcomes. The right side is observable, since control units are never treated. The left side is the counterfactual: how much the treated group would have changed if the policy had not happened. The assumption says the two are equal. It does not say the groups have the same level (the gap $\beta$ may be large) and it does not say there are no shocks, only that the shocks move the two groups' average outcomes by the same amount.

> **Theorem 6.2 (DD identifies the effect on the treated under common trends)**
>
> Let $\tau$ be as above. Assume (i) the observed outcome is $y_{it}(1)$ for treated units in the after period and $y_{it}(0)$ in every other cell (the control group is never treated, and the treated group is not affected before the policy starts); and (ii) each cell mean $\bar y_{g,t}$ is the average of a random sample from its group and period, so that $E[\bar y_{g,t}] = E[y_{it}\mid g]$ for period $t$. Then $E[\hat\tau_{DD}] = \tau + \big(E[\Delta y(0)\mid \text{treated}] - E[\Delta y(0)\mid \text{control}]\big)$, where the bracket is the violation of common trends and $\Delta y(0) = y_{i,A}(0) - y_{i,B}(0)$. In particular $E[\hat\tau_{DD}] = \tau$ when common trends hold.

**Proof.** By (ii) and linearity of expectation, $E[\hat\tau_{DD}] = E[\Delta y\mid\text{treated}] - E[\Delta y\mid\text{control}]$, where $E[\Delta y\mid g]$ means $E[y_{i,A}\mid g] - E[y_{i,B}\mid g]$. By (i), the treated group in the before period is untreated, so $E[y_{i,B}\mid \text{treated}] = E[y_{i,B}(0)\mid\text{treated}]$. In the after period it is treated, so $E[y_{i,A}\mid \text{treated}] = E[y_{i,A}(1)\mid\text{treated}] = \tau + E[y_{i,A}(0)\mid\text{treated}]$, by the definition of $\tau$. The treated group's observed change is therefore

$$
E[\Delta y \mid \text{treated}] = \tau + E[\Delta y(0)\mid\text{treated}].
$$

The control group is never treated, so $E[\Delta y\mid\text{control}] = E[\Delta y(0)\mid\text{control}]$. Subtracting the second display from the first gives the formula. If the two untreated changes are equal, the bracket is zero. ∎

The proof says that the DD equals the effect *plus a bias*, and the bias is exactly the extent to which common trends fails. This is the same structure as the omitted variables formula of Chapter 4: an estimand equals what you want plus a term driven by something you did not control for. Here the omitted thing is "whatever made the treated group's outcomes drift differently from the control group's".

> **Worked example 6.2: how large is the bias?**
>
> In Worked example 6.1 suppose that, for reasons unrelated to the policy, the treated state's employment would have changed by $0.5$ more per store than the control state's (fallen by $0.5$ less). Then the treated state's untreated change was $-1.5 + 0.5 = -1.0$, and the true effect is $\tau = 1.0 - (-1.0) = 2.0$. The DD, as computed, is still $2.5$: it overstates the effect by exactly the differential trend, $0.5$.
>
> Notice the direction: if the treated state was, for other reasons, on a better trajectory, DD attributes the better trajectory to the policy. If it was on a worse trajectory, DD understates the effect, and could even make a helpful policy look harmful.

### What the assumption does not need

The common-trends assumption is weaker than "the groups are alike", and that is the whole reason to use DD. The treated and control groups may differ in the *level* of $y$ (Worked example 6.1 starts with a gap of $-3.0$); they may differ in many unobserved characteristics, as long as those characteristics shift the level but do not make the two groups respond differently to time. The assumption also depends on the *scale* of the outcome. If trends are parallel in levels they are generally not parallel in logarithms, and vice versa, so common trends is a statement about a particular functional form of $y$. A coefficient on a log outcome is read in log points, which for small values approximate percentage changes: $\delta = 0.06$ is $6$ log points, roughly a $6$ percent increase, and the exact proportional change is $\exp(0.06) - 1 \approx 6.2$ percent.

## 6.5 Testing the assumption with pre-trends

### The untestable and the testable

Common trends is an assumption about counterfactual *post-policy* behaviour, which can never be observed. But it has an observable cousin: whether the two groups moved together *before* the policy. The recitation puts it this way: when we have time-series data, we can test the assumption using **pre-trends**, that is, check whether the two states had the same time trend before the minimum wage was raised. It adds that Card and Krueger do not report such a check in the main paper, though they have some additional evidence on trends in their book *Myth and Measurement*. We take that statement at face value and do not describe that evidence ourselves.

With several pre-policy periods, compute the treated-minus-control gap in each period. If common trends is plausible, the gap should be roughly constant before the policy. A gap that is already drifting is a warning that it would probably have kept drifting.

> **Worked example 6.3: a clean case and a contaminated case**
>
> Five yearly observations; the policy starts in period 4. Invented average outcomes:
>
> | Period | 1 | 2 | 3 | 4 | 5 |
> |---|---|---|---|---|---|
> | Control | 30 | 31 | 32 | 33 | 34 |
> | Treated, case A | 20 | 21 | 22 | 26 | 27 |
> | Gap, case A | $-10$ | $-10$ | $-10$ | $-7$ | $-7$ |
> | Treated, case B | 20 | 22 | 24 | 26 | 28 |
> | Gap, case B | $-10$ | $-9$ | $-8$ | $-7$ | $-6$ |
>
> Case A: the gap is flat at $-10$ for three periods and then jumps by $3$ and stays. DD between the average of periods 1 to 3 and the average of periods 4 and 5 is $-7 - (-10) = 3$. A flat pre-gap supports the assumption, and the jump is the policy.
>
> Case B: the post-policy gaps look much like those of case A ($-7$ and $-6$ instead of $-7$ and $-7$), but the pre-policy gap is already rising by $1$ each period. Naive DD: average pre-gap $= (-10 - 9 - 8)/3 = -9$, average post-gap $= (-7 - 6)/2 = -6.5$, so $\hat\tau_{DD} = 2.5$. But suppose the gap would have kept rising by $1$ per period anyway: extending the pre-gap line (gap $= -11 + t$) predicts $-7$ and $-6$ for periods 4 and 5, exactly what we observe. On that reading the effect of the policy in case B is zero, and the $2.5$ is a violation of common trends that the pre-periods exposed.

<!-- visual:f6-3 -->

In the figure, look at the left of the vertical line. In case A the treated-minus-control gap is flat; in case B it climbs, and the dashed extension of that climb passes through the post-policy points. That is the sign that the post-policy jump is not a jump at all.

The last paragraph of Worked example 6.3 used a *trend-adjusted* estimator: fit a line to the pre-period gap, extend it, and measure the deviation of the post-period gap from the extension. That refinement goes beyond the recitation (it is an extra, author-supplied technique, marked as such), and it rests on a new assumption: that the pre-existing differential trend would have continued unchanged. A pre-trend test lets you reject common trends; it never lets you *prove* it.

The next explorer builds the two cases from one set of controls: the differential pre-trend, the true effect and the policy date. Watch the naive DD, the pre-trend slope and the trend-adjusted estimate respond. Notice that when the pre-trend slope is zero the naive DD and the trend-adjusted estimate coincide (both equal the true effect), and when it is not, the naive estimate is the one that moves.

<!-- visual:i6-2 -->

### The limits of a pre-trend check

- A flat pre-trend is necessary for the assumption to be believable, not sufficient. A shock that hits only the treated group at the same time as the policy (a local recession, another law) produces no pre-trend at all.
- With only one pre-period (the two-period table), no pre-trend can be computed at all; that is the situation in the simplest version of the study design.
- With few, noisy pre-periods, a flat estimated slope may simply be imprecise; a failure to reject is not evidence of equality.
- Policies are often adopted *because* of local conditions: a state that raises its wage floor may be one where the economy is already strong, so the treated group's counterfactual trend need not match the control's. A researcher should ask why this unit was treated.

## 6.6 A randomized trial, stacked: pretest and posttest

### The design

The second application in the recitation comes from randomized experiments in India reported by Banerjee, Cole, Duflo and Linden. In the **computer-assisted learning** (CAL) experiment, schools were randomly assigned to a treatment group, in which fourth graders had computer classes focused on math for two hours a week, or to a control group with no computer classes. Children were tested before the programme began (the *pretest*) and after (the *posttest*). The recitation describes the design as a combined computer-assisted learning/balsakhi experiment, in which schools were randomly assigned an extra teacher (the *balsakhi*), computers, both, or nothing; we study the computer comparison, the one the recitation works out.

### Stacking the data

The recitation says the data were **stacked**: each child contributes two rows, one for each test. With $test_{it}$ the score of child $i$ on test $t$, define $treat_i = 1$ if the child's school was assigned to the programme, $post_t = 1$ if the test is the posttest, and estimate

$$
test_{it} = \alpha + \beta\, treat_i + \gamma\, post_t + \delta\,(treat_i \times post_t) + \varepsilon_{it}.
$$

This is exactly the equation of Section 6.3 with new labels: *treat* replaces $NJ$, *post* replaces $D2$, and the 2 by 2 table now has "pretest, posttest" for columns and "control, treated" for rows. Theorem 6.1 applies unchanged, so $\hat\delta$ is the average gain of treated children minus the average gain of control children.

> **Worked example 6.4: three children per arm**
>
> Invented scores, three children in each group, each tested twice:
>
> | Group | Child | Pretest | Posttest | Gain |
> |---|---|---|---|---|
> | Control | 1 | 40 | 46 | 6 |
> | Control | 2 | 50 | 57 | 7 |
> | Control | 3 | 45 | 50 | 5 |
> | Treated | 1 | 42 | 58 | 16 |
> | Treated | 2 | 48 | 66 | 18 |
> | Treated | 3 | 45 | 56 | 11 |
>
> Cell means: control pretest $45$, control posttest $153/3 = 51$, treated pretest $45$, treated posttest $180/3 = 60$. The 2 by 2 table:
>
> | | Pretest | Posttest | Difference across tests |
> |---|---|---|---|
> | Control | 45 | 51 | 6 |
> | Treated | 45 | 60 | 15 |
> | Difference across treatments | 0 | 9 | 9 |
>
> So $\hat\alpha = 45$, $\hat\beta = 0$, $\hat\gamma = 6$, $\hat\delta = 15 - 6 = 9$ points. Control children gained $6$ points just from being a few months older and having practised the test; treated children gained $15$; the programme is credited with the extra $9$.
>
> *Standard error from the gains.* The treated gains are $16, 18, 11$ with mean $15$, deviations $1, 3, -4$, sum of squared deviations $26$, sample variance $26/2 = 13$. The control gains are $6, 7, 5$ with mean $6$, deviations $0, 1, -1$, variance $2/2 = 1$. Comparing two groups of three gains, $\widehat{SE} = \sqrt{13/3 + 1/3} = \sqrt{14/3} \approx 2.16$, so $t = 9/2.16 \approx 4.17$. (Six children are far too few for a real study; the numbers show the mechanics.)

The figure plots each child's pretest and posttest as a connected pair, so you can see the DD as the difference between the average upward slope of the treated lines and that of the control lines.

<!-- visual:f6-2 -->

Notice that the two groups have the same pretest mean of $45$ even though individual children differ. *Exact* equality is a convenience of the invented numbers; what random assignment delivers is equality *in expectation*, with chance differences in any one sample (larger, the fewer the units). The next section turns this into an argument.

## 6.7 Randomization versus cross-state comparisons, and the value of a pretest

### Why randomize

The recitation's verdict on randomization is that it is considerably more "bulletproof" than cross-state comparisons, with the caveat that collecting your own data and providing your own interventions is expensive. Development economists run randomized trials a lot, it says, for two reasons: experiments are generally cheaper in developing countries, and it is harder to get good data prepackaged from developing countries.

The logic behind "bulletproof" is the one from Chapter 2. When a coin flip decides which schools are treated, the assignment is independent of everything else about the school, including the unobserved determinants of how test scores change over time. So the treated schools' *untreated* gain has the same expected value as the control schools' untreated gain, which is the common-trends condition of Section 6.4, and it holds by construction rather than by argument. In a cross-state comparison nothing guarantees that: New Jersey and Pennsylvania were not assigned by a coin, and the reasons they differ may also affect how they respond to the business cycle. That is the sense in which a randomized DD rests on a firmer foundation. It is also why the cost of randomization, in money and in the number of questions you can ask, is a real trade-off and not a detail: many policies cannot be randomized, and natural experiments exist precisely for those.

Randomization is not magic. With few schools, chance can still produce imbalance; schools may drop out; and treated children may differ in how many are retested. Randomization makes bias *unlikely*, not impossible in any one sample.

### What the pretest buys

The recitation closes with three questions: what is the critical assumption, how confident are we that it holds, and was it important to have a pretest? The first two are answered above: the critical assumption is that, without the programme, the treated and control groups would have gained the same amount, and under random assignment we can be fairly confident. The third deserves a calculation, because with random assignment it is *not* needed for the unbiasedness of a posttest-only comparison. Random assignment makes the treated group's *untreated* posttest score have the same expectation as the control group's, $E[y_{i,A}(0)\mid\text{treated}] = E[y_{i,A}(0)\mid\text{control}]$, so $E[\bar y_{T,A} - \bar y_{C,A}] = \tau$ already.

So what does the pretest add? Two things the course materials do not spell out, which are the author's own analysis:

- **A check of the randomization.** If the pretest means differ by more than chance allows, something went wrong with the assignment or the data. This is the experimental version of the pre-trend test.
- **Precision.** The pretest score is correlated with the posttest score of the same child, and differencing removes the part that is fixed for that child. Whether this helps depends on how strong the correlation is.

> **Theorem 6.3 (when does differencing reduce variance?)**
>
> In a randomized trial with $n$ children in each arm, suppose every score has variance $\sigma^2$, scores of different children are independent, and the pretest and posttest of the same child have correlation $\rho$. Let $\hat\tau_{post}$ be the difference of posttest means and $\hat\tau_{DD}$ the difference of mean gains. Then $\operatorname{Var}(\hat\tau_{post}) = 2\sigma^2/n$ and $\operatorname{Var}(\hat\tau_{DD}) = 4\sigma^2(1-\rho)/n$, so $\hat\tau_{DD}$ has the smaller variance exactly when $\rho > 1/2$.

**Proof.** Each posttest mean has variance $\sigma^2/n$; the two arms are independent, so the variances add: $2\sigma^2/n$. For one child the gain $g = y_A - y_B$ has variance $\sigma^2 + \sigma^2 - 2\rho\sigma^2 = 2\sigma^2(1-\rho)$ (the variance of a difference is the sum of variances minus twice the covariance, and the covariance is $\rho\sigma^2$). A mean of $n$ independent gains has variance $2\sigma^2(1-\rho)/n$; the two arms add: $4\sigma^2(1-\rho)/n$. The ratio is $2(1-\rho)$, which is below $1$ iff $\rho > 1/2$. ∎

For $\sigma^2 = 100$, $n = 50$ and $\rho = 0.8$: $\operatorname{Var}(\hat\tau_{post}) = 200/50 = 4$ and $\operatorname{Var}(\hat\tau_{DD}) = 4 \cdot 100 \cdot 0.2/50 = 1.6$. A strongly persistent test score makes the pretest very valuable; a weakly persistent one makes simple differencing *worse* than ignoring the pretest. (A regression that includes the pretest as a control can, in large samples, do at least as well as either, but that goes beyond the recitation.)

For a non-randomized comparison the pretest is more than a precision device: it is the only way to see that the groups differed at the start and, if there are several periods, how they were moving. That is its role in the Card and Krueger design as well, where "before" is the pretest.

## 6.8 Reading a published design: what the course asks you to ask

Three questions organise the reading of any DD study, and they are exactly the three the recitation poses for the test-score experiment.

1. **What is the critical assumption?** State it for this case: absent the policy, the treated and control outcomes would have changed by the same amount, on the scale used for the outcome.
2. **How confident are we that it holds?** Look for evidence: pre-trends, balance of baseline characteristics, an explanation of why the unit was treated, and other events that hit one group at the same time.
3. **Was the pretest important?** In a non-randomized comparison, yes: without it you cannot form the before level, so you cannot separate baseline gaps from effects. In a randomized trial it is not needed for unbiasedness, but it checks balance and can improve precision (Theorem 6.3).

### The minimum wage readings

The course's readings page lists Lecture note 12b as "Regression analysis of 'Natural Experiments' - the minimum wage controversy", and the reading list of that block includes Card and Krueger's book *Myth and Measurement* (chapters 1 to 4); the New Jersey and Pennsylvania study is the one the recitation uses. A second minimum-wage reading appears in the next block of the list, the one for the inference-problems lectures (13a and 13b): a chapter by Freeman and Castillo-Freeman, "When the Minimum Wage Really Bites: The Effect of the US-Level Minimum on Puerto Rico" (University of Chicago Press, 1992). The retained course materials contain only the bibliographic entry for the second reading, not its text, so we cannot report what it finds. What the title tells us is the design: a minimum wage fixed at the level of the whole United States is a much higher fraction of typical pay in a low-wage place, so it "bites" harder there, and a comparison of Puerto Rico before and after the increase against the mainland is a natural experiment of the same family. That is an inference from the title, not a summary of the paper. Exercise 13 asks you to think the design through.

> **Warning: what a DD answer is and is not**
>
> A DD estimate is the effect *on the treated group*, in this population, at this time. It is not automatically the effect a policy would have elsewhere. Its credibility is determined entirely by the quality of the comparison group, not by the size of the sample or the number of regression controls. A very precise estimate of the wrong comparison is still wrong.

## 6.9 Exercises

1. **(Computation)** In a treated and a control region, average weekly hours were: control, 36 before and 37 after; treated, 30 before and 33 after. Fill in the 2 by 2 table, compute the DD estimate, and give $\hat\alpha, \hat\beta, \hat\gamma, \hat\delta$ for the regression $y = \alpha + \beta\, treated + \gamma\, after + \delta\,(treated \times after) + \varepsilon$.
2. **(Concept)** Using the numbers of Exercise 1, compute the treated group's before-after change and the after-only treated-minus-control gap. State, for each, the assumption under which it would estimate the policy effect, and say how far off it is here, given the DD answer.
3. **(Computation)** A study has unbalanced cells. Control before: $10, 14$. Control after: $13, 15, 20$. Treated before: $8, 10, 12$. Treated after: $18, 20$. Compute the four cell means, the DD, and the OLS coefficients $\hat\alpha, \hat\beta, \hat\gamma, \hat\delta$. What is the sum of squared residuals of the regression?
4. **(Proof)** Prove that "change over time in the treated group minus change in the control group" and "gap after minus gap before" are the same number. Then show that, if the same $n$ units of each group are observed in both periods, $\hat\delta$ equals the difference between the mean gain of treated units and the mean gain of control units.
5. **(Computation)** Four treated and four control children are tested twice. The treated gains are $4, 6, 8, 10$ and the control gains are $1, 3, 2, 2$. Compute the DD estimate, its standard error as the standard error of a difference of two means of gains, and the $t$ statistic.
6. **(Computation)** Treated-group averages in periods 1 to 5 are $50, 52, 54, 59, 61$, control-group averages are $40, 41, 42, 43, 44$, and the policy begins in period 4. Compute the gap in each period, the slope of the pre-period gap, the naive DD (mean post-gap minus mean pre-gap) and the trend-adjusted estimate (post-gaps minus the extension of the pre-gap line).
7. **(Concept)** A state introduces a job-training subsidy *because* its unemployment has been rising faster than in neighbouring states. Neighbouring states are used as controls. In which direction is the DD estimate biased, and why? Would your answer change if the subsidy were introduced because the state was booming?
8. **(Computation)** Control outcomes change from 20 to 23. The treated group would, with no policy, have gone from 15 to 20. (a) What is the true effect if the treated group's actual after value is 20? (b) What does the DD estimate say, and what is the bias? (c) If the true effect were instead $1.5$, what would the DD estimate be?
9. **(Computation and interpretation)** A DD regression with the log of weekly earnings as outcome gives $\hat\delta = 0.06$ with standard error $0.02$. Give the approximate and the exact percentage effect, a 95 percent confidence interval for $\delta$ (use $1.96$), and say what changes about the common-trends assumption if the outcome is measured in dollars instead of logs.
10. **(Concept)** True or false, with a reason. (a) DD requires the treated and control groups to have equal outcomes before the policy. (b) If the pre-period gap is flat, common trends is proved. (c) Adding 5 to every outcome of the treated group in both periods changes $\hat\delta$. (d) In a randomized trial, a pretest is necessary for $\hat\tau_{DD}$ to be unbiased.
11. **(Derivation)** For a randomized trial with $n = 40$ children per arm, $\sigma^2 = 64$ and $\rho = 0.3$, compute the variance of the posttest-only estimator and of the DD estimator. Which is better? For which $\rho$ do they tie, and what is the DD variance when $\rho = 0.9$?
12. **(Derivation)** Treated averages in periods 1 to 5 are $20, 22, 24, 26, 28$ and control averages are $30, 31, 32, 33, 34$. The policy begins in period 4 and has no effect. (a) Compute the naive DD. (b) Regress the gap on a constant, the period $t$ and the dummy $post$ (1 in periods 4 and 5) and report the coefficient on $post$. (c) Explain why (b) corrects the bias here, and what it assumes.
13. **(Application, beyond the course)** A federal wage floor is raised in one step. Region L has a large share of workers paid near the old floor, region H has few. Describe how to use H as a control for L: write the regression, say which coefficient is the effect, state the common-trends assumption in words, name two threats to it, and say which evidence you would collect. (The design is suggested by the Puerto Rico reading; all details are the author's.)

### Solutions

> **Solution 6.1**
>
> | | Before | After | Change |
> |---|---|---|---|
> | Control | 36 | 37 | $+1$ |
> | Treated | 30 | 33 | $+3$ |
> | Gap | $-6$ | $-4$ | $+2$ |
>
> $\hat\tau_{DD} = 3 - 1 = 2$ hours. By Theorem 6.1: $\hat\alpha = 36$, $\hat\beta = 30 - 36 = -6$, $\hat\gamma = 37 - 36 = 1$, $\hat\delta = 2$. Check: the treated-after cell is $\alpha + \beta + \gamma + \delta = 36 - 6 + 1 + 2 = 33$.

> **Solution 6.2**
>
> Before-after for the treated group is $33 - 30 = 3$ hours; it estimates the effect if nothing else would have changed over time (zero trend). The control group rose by $1$ hour, so this overstates the effect by $1$: $3 = 2 + 1$.
>
> The after-only gap is $33 - 37 = -4$ hours; it estimates the effect if the groups would have been equal without the policy. They differed by $-6$ at baseline, so it understates the effect by $6$: $-4 = 2 + (-6)$. DD, $2$ hours, removes both problems, and only needs the trends to be equal.

> **Solution 6.3**
>
> Control before: $(10 + 14)/2 = 12$. Control after: $(13 + 15 + 20)/3 = 16$. Treated before: $(8 + 10 + 12)/3 = 10$. Treated after: $(18 + 20)/2 = 19$. DD $= (19 - 10) - (16 - 12) = 9 - 4 = 5$.
>
> By Theorem 6.1, which holds with unequal cell sizes: $\hat\alpha = 12$, $\hat\beta = 10 - 12 = -2$, $\hat\gamma = 16 - 12 = 4$, $\hat\delta = 5$.
>
> The fitted value in each cell is its mean, so the residuals are deviations from cell means. Control before: $(-2)^2 + 2^2 = 8$. Control after: $(-3)^2 + (-1)^2 + 4^2 = 26$. Treated before: $(-2)^2 + 0 + 2^2 = 8$. Treated after: $(-1)^2 + 1^2 = 2$. Total $\mathrm{SSR} = 8 + 26 + 8 + 2 = 44$.

> **Solution 6.4**
>
> Write $a = \bar y_{T,A}$, $b = \bar y_{T,B}$, $c = \bar y_{C,A}$, $d = \bar y_{C,B}$. Then $(a - b) - (c - d) = a - b - c + d$ and $(a - c) - (b - d) = a - c - b + d$. Same four terms with the same signs, so they are equal.
>
> If the same units appear in both periods, the mean of the individual gains is the difference of means: $\frac{1}{n}\sum_i (y_{i,A} - y_{i,B}) = \bar y_A - \bar y_B$, within each group. Hence mean gain of treated minus mean gain of control $= (a - b) - (c - d) = \hat\tau_{DD} = \hat\delta$ (Theorem 6.1).

> **Solution 6.5**
>
> Treated: mean $7$, deviations $-3, -1, 1, 3$, sum of squares $20$, variance $20/3 \approx 6.667$. Control: mean $2$, deviations $-1, 1, 0, 0$, sum of squares $2$, variance $2/3 \approx 0.667$.
>
> $\hat\tau_{DD} = 7 - 2 = 5$. $\widehat{SE} = \sqrt{6.667/4 + 0.667/4} = \sqrt{1.8333} \approx 1.354$. $t = 5/1.354 \approx 3.69$.

> **Solution 6.6**
>
> Gaps (treated minus control): $10, 11, 12, 16, 17$. Pre-period gap: $10, 11, 12$, slope $1$ per period, line $\text{gap} = 9 + t$.
>
> Naive DD: mean post-gap $(16 + 17)/2 = 16.5$; mean pre-gap $(10 + 11 + 12)/3 = 11$; difference $5.5$.
>
> Extension of the pre-line: $9 + 4 = 13$ and $9 + 5 = 14$. Post-gaps minus extension: $16 - 13 = 3$ and $17 - 14 = 3$. Trend-adjusted effect $3$. The naive estimate $5.5$ overstates by $2.5$ because it counts the continuing drift as policy.

> **Solution 6.7**
>
> Measure the outcome so that higher is better (employment, say). If the faster deterioration would have continued, the treated state's untreated trend is *worse* than its neighbours', so the bias term of Theorem 6.2, treated untreated change minus control untreated change, is negative. DD therefore *understates* the benefit of the subsidy and could even make a useful subsidy look harmful. If the state was booming and the boom would have continued, the bias term is positive and DD overstates the benefit.
>
> The direction depends on that "would have continued". If the rise in unemployment was a temporary bad spell that would have reversed on its own, the treated state's untreated outcome would have *recovered* faster than its neighbours', the bias term is positive, and DD overstates the benefit (and symmetrically for a temporary boom). Either way the problem is the same: the treatment was chosen in response to the very trend the comparison needs to be common, and a look at several pre-periods is the way to judge which story fits.

> **Solution 6.8**
>
> (a) The treated untreated change is $20 - 15 = 5$; observed after value $20$ equals the counterfactual after value of $20$, so the effect is $0$.
>
> (b) Treated observed change $20 - 15 = 5$, control change $3$, DD $= 5 - 3 = 2$. Bias $= 2 - 0 = 2$, equal to the differential untreated trend $5 - 3$.
>
> (c) With effect $1.5$ the treated after value is $21.5$, the treated change is $6.5$ and DD $= 6.5 - 3 = 3.5 = 1.5 + 2$.

> **Solution 6.9**
>
> The approximate effect is $6$ percent (log points). The exact effect is $\exp(0.06) - 1 \approx 0.0618$, that is $6.2$ percent. The 95 percent interval for $\delta$ is $0.06 \pm 1.96 \times 0.02 = [0.0208, 0.0992]$, which excludes zero.
>
> In logs the assumption is that *proportional* changes are equal; in dollars it is that *absolute* changes are equal. If the groups have different baseline levels, equal absolute changes mean different proportional changes, so the two versions are different assumptions and can give different answers.

> **Solution 6.10**
>
> (a) False. Levels may differ; the baseline gap $\beta$ is differenced out. Only *changes* are compared.
>
> (b) False. A flat pre-gap supports the assumption, but common trends concerns the post-policy period, and a shock to one group coinciding with the policy leaves no trace in the pre-period.
>
> (c) False. Adding $5$ to every treated outcome in both periods changes $\hat\beta$ by $5$ and leaves both changes over time, hence $\hat\delta$, unchanged.
>
> (d) False. Random assignment gives $E[\bar y_{T,A} - \bar y_{C,A}] = \tau$ already, so the posttest-only estimator is unbiased. The pretest helps with checking balance and with precision (Theorem 6.3).

> **Solution 6.11**
>
> Posttest-only: $2 \cdot 64/40 = 3.2$. DD: $4 \cdot 64 \cdot (1 - 0.3)/40 = 179.2/40 = 4.48$. The ratio is $2(1 - 0.3) = 1.4$, so the posttest-only estimator is better.
>
> They tie when $2\sigma^2/n = 4\sigma^2(1 - \rho)/n$, i.e. $1 = 2(1 - \rho)$, so $\rho = 1/2$. For $\rho = 0.9$: $4 \cdot 64 \cdot 0.1/40 = 0.64$, a fifth of the posttest-only variance $3.2$.

> **Solution 6.12**
>
> Gaps: $-10, -9, -8, -7, -6$. (a) Mean post-gap $-6.5$, mean pre-gap $-9$, naive DD $= 2.5$.
>
> (b) Fit $\text{gap}_t = a + bt + c\cdot post_t$. The line $-11 + t$ passes exactly through all five points ($-10, -9, -8, -7, -6$ at $t = 1, \dots, 5$), so $a = -11$, $b = 1$, $c = 0$ gives zero residuals; since the three regressors are not collinear, this is the unique OLS solution. The coefficient on $post$ is $0$, the true effect.
>
> (c) The gap was already growing at $1$ per period before the policy, which the naive DD attributed to the policy. Including $t$ lets the regression absorb a *linear* differential trend. It assumes that this trend continues unchanged after the policy; if the divergence were curved or stopped at the policy date, the correction would itself be biased.

> **Solution 6.13**
>
> Control: region H; treated: region L; two periods, before and after the increase. Regression: $y_{it} = \alpha + \beta\, L_i + \gamma\, after_t + \delta\,(L_i \times after_t) + \varepsilon_{it}$, with the outcome for example log employment or hours of low-wage workers. The effect of the increase on L, relative to what the trend of H predicts, is $\delta$.
>
> Common trends in words: absent the wage increase, employment in L would have changed by the same amount as in H between the two dates.
>
> Threats: (1) L and H could have different exposure to the business cycle or to a sector-specific shock at the same time (a low-wage region may have a different industrial mix), and (2) the groups may change composition (workers or firms moving or leaving the sample), which changes the average without any change for the individual.
>
> Evidence: several pre-increase periods to check that the L-minus-H gap was flat; the share of workers near the floor in each region as a measure of exposure; and a check of whether other policies changed at the same time.

## 6.10 Summary

A natural experiment gives a treated group and a comparison group without the researcher having assigned them. Differences-in-differences compares the *change* in the treated group with the *change* in the control group: the 2 by 2 table of cell means, with the interaction term of a regression computing the same number (Theorem 6.1). The estimate is the causal effect on the treated if the two groups would have changed by the same amount without the policy; otherwise it equals the effect plus the difference in untreated trends (Theorem 6.2). Pre-treatment periods test that assumption without proving it. In a randomized trial the assumption holds by design, and a pretest checks balance and can improve precision when pretest and posttest are correlated enough (Theorem 6.3).

- $y_{it} = \alpha + \beta\, group_i + \gamma\, post_t + \delta\,(group_i \times post_t) + \varepsilon_{it}$; $\hat\delta = (\bar y_{T,A} - \bar y_{T,B}) - (\bar y_{C,A} - \bar y_{C,B})$.
- $\alpha$: control before; $\beta$: baseline gap; $\gamma$: control trend; $\delta$: DD.
- Common trends: untreated changes are equal in expectation. Bias of DD equals the difference of untreated trends.
- Pre-trends: look at the gap before the policy; a flat gap supports, a drifting gap warns.
- Randomization removes the bias by design; the pretest matters for balance and precision (DD wins iff $\rho > 1/2$).
- Three questions for any study: what is the assumption, how confident are we, was a pretest important?

## Sources

Course materials (MIT OpenCourseWare, 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum; https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/):

- Recitation notes, 13 April 2007, "More on Differences-in-Differences" (James Berry): the Card and Krueger estimating equation, the 2 by 2 table, the critical assumption and pre-trends, the Banerjee, Cole, Duflo and Linden computer-assisted learning and balsakhi experiments, stacked data, and the three closing questions. The exposition, numbers and exercises are original; Exercises 1 to 6 and 9 to 12 are the author's.
- Syllabus and Readings pages: Lecture 12b, "Regression analysis of natural experiments, differences-in-differences" (Readings page: "Regression analysis of 'Natural Experiments' - the minimum wage controversy"), and the reading list of its block, which includes Card and Krueger, *Myth and Measurement*, chapters 1 to 4. The lecture note text itself is not in the retained materials; the Card and Krueger study and the Freeman and Castillo-Freeman chapter (Puerto Rico) are known here only through their titles and the recitation's remarks. No result of either work is quoted.
- Readings page entry (listed under the inference-problems block, Lectures 13a and 13b): R. Freeman and A. Castillo-Freeman, "When the Minimum Wage Really Bites: The Effect of the US-Level Minimum on Puerto Rico", in Immigration and the Work Force, edited by G. Borjas and R. Freeman, University of Chicago Press, 1992. Not in the retained materials.

Author-supplied extensions, marked in the text: the potential-outcomes formulation of Theorem 6.2, the trend-adjusted estimator, Theorem 6.3 on precision, and Exercise 13. All data are invented.
