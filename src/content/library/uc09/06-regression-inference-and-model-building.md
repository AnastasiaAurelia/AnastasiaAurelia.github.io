## 6.1 A coefficient is an estimate, and estimates can be wrong

A brewery has records on 50 beers it has launched: how much each sold in a year, how many ounces of hops and pounds of malt went into each keg, how much was spent on advertising, how bitter the beer tastes on a 1 to 10 scale, and how much money the launch required. Chapter 5 taught you to feed such a table to a regression program and read off a fitted equation. Suppose the program says that each extra pound of malt per keg goes with about \$1,319 thousand of extra annual sales. Should the brewer build a strategy on that number?

The honest answer is "that depends on how much the number would move if the 50 beers had been a different 50." The 50 beers are a sample from everything the brewery might have launched. A different sample would give a different fitted equation, and the brewer wants to know whether 1,319 is accurate to within 5 percent, 50 percent or more than 100 percent. A coefficient without such a statement of accuracy is a number with no error bars.

This chapter supplies the error bars. We follow the second regression assignment of 15.060 (Homework 4, "Regression II"), whose central instruction is to run a regression on a spreadsheet of brewing data and "report the 95% confidence intervals from your regression output". Three ideas are developed.

- **Sampling variability.** Why least-squares coefficients vary from sample to sample, how much, and how the software measures it (the *standard error*).
- **Confidence intervals and tests.** How a standard error becomes a 95% confidence interval, what that interval does and does not promise, and how the same output answers "does this variable matter?".
- **Model building.** How to decide which variables to keep, why coefficients change when variables are added or removed, and how to turn a fitted model into a prediction with honest uncertainty.

> **A note on the course materials.** Homework 4 was officially cancelled (due date Friday, October 3, 2014) but students were encouraged to do it and hand it in on October 3 or 6. So it is an optional practice assignment between Regression I and the start of optimization, not graded course content. It has two tasks: Exercise 6.6 of the course textbook (*Data, Models, and Decisions*, "DMD"), parts (a) to (f), on a provided spreadsheet; and reading two short regression cases, "Predicting Heating Oil Consumption at OILPLUS" and "Executive Compensation", to discuss how regression could be used in them. The wording of Exercise 6.6 is not in the retained course files; only the instruction that part (b) asks for the 95% confidence intervals. The spreadsheet that accompanies Homework 4 holds 50 beers from the Hubbard Brewing Company. Everything numerical below is our own computation from that spreadsheet, and the exercises are our own design, not the textbook's.

Notation follows Chapter 5. There are $n$ observations and $k$ explanatory variables, $X$ is the $n$ by $(k+1)$ matrix of ones and data, the true coefficients are $\beta_0, \dots, \beta_k$, the least-squares estimates are $b_0, \dots, b_k$, the residuals are $e_i = y_i - \hat y_i$, and $s$ is the standard error of the regression.

## 6.2 Why coefficients vary, and how much

### The model behind the intervals

Chapter 5 used least squares as a *fitting* method: pick the plane with the smallest sum of squared residuals. That needs no probability. To say how accurate the fitted coefficients are, we must say what we imagine happening each time a new sample is drawn. The standard model is

$$
y_i = \beta_0 + \beta_1 x_{i1} + \cdots + \beta_k x_{ik} + \varepsilon_i , \qquad i = 1, \dots, n ,
$$

with these assumptions about the error terms $\varepsilon_i$:

1. Each $\varepsilon_i$ has average (expected) value 0, so the line or plane is correct on average.
2. Every $\varepsilon_i$ has the same variance $\sigma^2$ (the size of the scatter does not depend on $x$).
3. The errors are uncorrelated with each other (one beer's surprise tells you nothing about another's).
4. For the exact $t$ intervals below, the errors are also normally distributed. For large $n$ this matters little.

The $x$ values are treated as fixed numbers; the randomness lives in the $\varepsilon_i$. The unknown number $\sigma^2$ measures how unpredictable $y$ is even when the true coefficients are known.

> **Analogy and where it breaks.** Think of the true coefficients as the true average height of a population and the fitted coefficients as the average of one random sample of people. Each sample gives a slightly different average, and the spread of those averages is what a confidence interval is about. The analogy breaks in that a regression has several estimates at once, and they are *correlated with each other*: if two explanatory variables move together, a sample that overestimates one coefficient tends to underestimate the other.

### The variance of the estimates

The estimates are a fixed linear function of the outcomes. From the normal equations of Chapter 5, $\mathbf{b} = (X^{\mathsf T}X)^{-1}X^{\mathsf T}\mathbf{y}$. Substitute the model $\mathbf{y} = X\boldsymbol\beta + \boldsymbol\varepsilon$:

$$
\mathbf{b} = (X^{\mathsf T}X)^{-1}X^{\mathsf T}(X\boldsymbol\beta + \boldsymbol\varepsilon) = \underbrace{(X^{\mathsf T}X)^{-1}X^{\mathsf T}X}_{I}\,\boldsymbol\beta + (X^{\mathsf T}X)^{-1}X^{\mathsf T}\boldsymbol\varepsilon = \boldsymbol\beta + (X^{\mathsf T}X)^{-1}X^{\mathsf T}\boldsymbol\varepsilon .
$$

So the estimate is the truth plus a combination of the errors. Because the errors have mean 0, the estimates are on average right (they are *unbiased*), and the whole sampling error is the second term. The errors are uncorrelated with common variance $\sigma^2$, so their covariance matrix is $\sigma^2 I$. For any fixed matrix $A$, the covariance matrix of $A\boldsymbol\varepsilon$ is $A(\sigma^2 I)A^{\mathsf T}$. With $A = (X^{\mathsf T}X)^{-1}X^{\mathsf T}$ and the fact that $X^{\mathsf T}X$ is symmetric,

$$
\operatorname{Cov}(\mathbf{b}) = \sigma^2 (X^{\mathsf T}X)^{-1}X^{\mathsf T}X(X^{\mathsf T}X)^{-1} = \sigma^2 (X^{\mathsf T}X)^{-1} . \tag{1}
$$

The variance of the single estimate $b_j$ is $\sigma^2$ times the $j$-th diagonal entry of $(X^{\mathsf T}X)^{-1}$ (counting the intercept as entry 0).

**One variable, explicitly.** With one explanatory variable write $S_{xx} = \sum_i (x_i - \bar x)^2$. The slope is $b_1 = \sum_i (x_i - \bar x)\,y_i / S_{xx}$ (the usual formula, using $\sum_i (x_i - \bar x) = 0$ to replace $y_i - \bar y$ by $y_i$). It is a combination of the $y_i$ with weights $w_i = (x_i - \bar x)/S_{xx}$. Because the $y_i$ are uncorrelated with variance $\sigma^2$,

$$
\operatorname{Var}(b_1) = \sigma^2\sum_i w_i^2 = \sigma^2 \frac{\sum_i (x_i - \bar x)^2}{S_{xx}^2} = \frac{\sigma^2}{S_{xx}} . \tag{2}
$$

Three practical messages are in (2). The slope is more precise when the scatter $\sigma$ is small; when there are more observations (a larger $S_{xx}$); and when the $x$ values are spread widely rather than clustered. A study whose $x$ values are all near one point cannot pin down a slope.

### From $\sigma$ to the standard error

$\sigma^2$ is unknown. Chapter 5's standard error of the regression estimates it:

$$
s^2 = \frac{\mathrm{SSE}}{n - k - 1} , \qquad \mathrm{SE}(b_j) = s\sqrt{\big[(X^{\mathsf T}X)^{-1}\big]_{jj}} . \tag{3}
$$

The number $n - k - 1$ is the *degrees of freedom*: $n$ observations minus the $k+1$ coefficients that were estimated. The **standard error of a coefficient**, $\mathrm{SE}(b_j)$, is the software's estimate of the typical distance between $b_j$ and the true $\beta_j$. Regression output always prints it beside each coefficient. (Chapter 5 warned against confusing it with the standard error $s$ of the whole regression; the coefficient version is $s$ scaled by the geometry of the data, through $(X^{\mathsf T}X)^{-1}$.)

### The $t$ statistic and the confidence interval

If we knew $\sigma$, the standardized error $(b_j - \beta_j)/(\sigma\sqrt{[(X^{\mathsf T}X)^{-1}]_{jj}})$ would be a standard normal variable (under assumption 4). Replacing $\sigma$ by $s$ adds extra uncertainty, and the result follows a **$t$ distribution with $n - k - 1$ degrees of freedom**. This is a standard result of regression theory; we use it without proof, and the proof is not in the retained course materials.

$$
\frac{b_j - \beta_j}{\mathrm{SE}(b_j)} \sim t_{n-k-1} . \tag{4}
$$

Let $t^\ast$ be the number such that a $t_{n-k-1}$ variable lies between $-t^\ast$ and $t^\ast$ with probability 0.95 (software calls it the critical value; spreadsheets compute it with T.INV.2T(0.05, df)). Then with probability 0.95 the standardized error lies in $[-t^\ast, t^\ast]$, and rearranging gives the **95% confidence interval** for $\beta_j$:

$$
b_j \pm t^\ast\,\mathrm{SE}(b_j) , \qquad\text{i.e.}\qquad \big[\,b_j - t^\ast \mathrm{SE}(b_j),\ b_j + t^\ast\mathrm{SE}(b_j)\,\big] . \tag{5}
$$

The quantity $t^\ast\,\mathrm{SE}(b_j)$ is the **margin of error** (half-width). For degrees of freedom of about 30 or more $t^\ast$ is close to 2, which is why "estimate plus or minus two standard errors" is a good mental shortcut. For small samples it is notably larger: $t^\ast = 3.18$ for 3 degrees of freedom, $2.015$ for 44, $1.96$ in the limit.

> **Key idea: what "95%" promises**
>
> The 95% belongs to the *procedure*, not to one finished interval. If you could repeat the whole data collection many times and form the interval (5) each time, about 95% of the intervals would contain the true $\beta_j$. For the one interval you have, the true value is either inside or not; it is wrong to say "there is a 95% probability that $\beta_j$ lies in $[994.6,\ 1643.9]$", but it is right to say that this interval was produced by a method that captures the truth 95% of the time when the model assumptions hold.

> **Worked example 6.1: a full interval by hand**
>
> Take the six cases of Chapter 5's Example 5.2, $(x_1, x_2, y) = (1,2,5), (2,1,7), (3,4,11), (4,3,11), (5,6,17), (6,5,19)$. There the fitted plane was $\hat y = 7/6 + (13/6)x_1 + (5/6)x_2$ with $\mathrm{SSE} = 8/3$. Here $n = 6$, $k = 2$, so the degrees of freedom are $6 - 2 - 1 = 3$ and
>
> $s^2 = \frac{8/3}{3} = \frac{8}{9} \approx 0.8889$, so $s \approx 0.9428$.
>
> To find $(X^{\mathsf T}X)^{-1}$ for the two slopes we use the centred sums from Example 5.2: $S_{11} = S_{22} = 17.5$ and $S_{12} = 14.5$. The slope block of $(X^{\mathsf T}X)^{-1}$ is the inverse of $\begin{bmatrix}17.5 & 14.5\\14.5 & 17.5\end{bmatrix}$. The determinant is $17.5^2 - 14.5^2 = 306.25 - 210.25 = 96$, so the inverse is $\tfrac{1}{96}\begin{bmatrix}17.5 & -14.5\\-14.5 & 17.5\end{bmatrix}$, with diagonal entries $17.5/96 \approx 0.18229$.
>
> Hence $\mathrm{SE}(b_1) = s\sqrt{17.5/96} = 0.9428 \times 0.4270 = 0.4025$, and the same for $b_2$. With $t^\ast = 3.182$ for 3 degrees of freedom, the intervals are
>
> For $\beta_1$: $2.1667 \pm 3.182(0.4025) = 2.1667 \pm 1.2810 = [0.886,\ 3.448]$. For $\beta_2$: $0.8333 \pm 1.281 = [-0.448,\ 2.114]$.
>
> The interval for $\beta_1$ excludes 0; the one for $\beta_2$ contains 0, so with only six cases we cannot rule out that $x_2$ has no effect. Fitting $x_1$ alone gives slope $2.857$ with $\mathrm{SE} = 0.3042$ (4 degrees of freedom, $t^\ast = 2.776$), so $[2.013,\ 3.702]$. The standard error of $b_1$ rose from 0.304 to 0.403 when the correlated $x_2$ was added: coefficients of variables that move together are harder to separate.

### What controls the width

Formula (5) makes the width of a confidence interval a product of two things you can influence in different ways. The first is $\mathrm{SE}(b_j) = s\sqrt{[(X^{\mathsf T}X)^{-1}]_{jj}}$, which falls when residual noise $s$ is smaller or when the data are more informative about $\beta_j$ (more observations; $x_j$ more spread out; $x_j$ less entangled with other variables). The second is $t^\ast$, which shrinks slowly towards 1.96 as the degrees of freedom grow. For one explanatory variable, formulas (2) and (3) combine into $\mathrm{SE}(b_1) = s/\sqrt{S_{xx}}$, and $S_{xx} \approx (n - 1)\,\mathrm{sd}(x)^2$, so the margin of error falls roughly like $1/\sqrt{n}$. To halve an interval you need about four times the data.

The interactive below lets you set these quantities for a one-variable regression. Its default values are those of the brewing data with malt as the only explanatory variable (we meet that data in Section 6.3).

<!-- visual:i6-1 -->

Start with the defaults: 50 beers, $s = 990.10$, $\mathrm{sd}(x) = 0.6999$. The standard error is $202.10$ and the 95% margin of error is $406.35$. Drag the sample size up to 190 and watch the margin of error fall to about 203, half of what it was. Now move the confidence level to 99%: the interval widens, because requiring more certainty from the same data costs precision. Set the spread of $x$ to half its default and the margin doubles: the same sample with less variation in malt tells you only half as much about its effect.

### A check by simulation

Beyond the course: the meaning of "95% of intervals capture the truth" can be tested by computer. We took the malt-and-advertising model fitted in Section 6.6 as if it were the truth ($\sigma = s = 546.16$), kept the 50 rows of $X$ fixed, generated 10,000 fresh outcome vectors by adding normal noise to the fitted values, refitted each, and formed the 95% interval for the malt coefficient. The interval contained the true value 9,505 times out of 10,000, that is 95.05%. (This used a fixed random seed, 2026, so the number is reproducible; the verification script reruns it.) The coverage is a property of the whole procedure; it fits the Key idea above.

## 6.3 The brewing data

The spreadsheet lists 50 beers made by the Hubbard Brewing Company. For each beer it records the annual sales and five characteristics.

| Name | Meaning | Unit |
|---|---|---|
| Sales | Annual sales of the beer | \$ thousand |
| Hops | Hops used per keg | ounces |
| Malt | Malt used per keg | pounds |
| Advertising | Annual advertising spend | dollars |
| Bitterness | Taste rating | scale, 1 to 9 in this data |
| Investment | Initial investment to launch | \$ million |

The units matter for reading coefficients: a coefficient on advertising is "thousand dollars of sales per *dollar* of advertising", a very small number, because advertising is measured in dollars and sales in thousands.

| Beer | Sales | Hops | Malt | Advertising | Bitterness | Investment |
|---|---|---|---|---|---|---|
| 1 | 4,800 | 9 | 8 | 180,000 | 3 | 1.4 |
| 2 | 5,100 | 9 | 8 | 180,000 | 3 | 0.6 |
| 3 | 5,100 | 8 | 8 | 180,000 | 3 | 0.7 |
| 4 | 1,900 | 9 | 7 | 140,000 | 4 | 2.4 |
| 5 | 5,300 | 8 | 8 | 180,000 | 3 | 2.3 |
| 6 | 2,000 | 12 | 7 | 140,000 | 5 | 1.0 |
| 7 | 3,400 | 6 | 7 | 170,000 | 4 | 1.5 |
| 8 | 2,700 | 8 | 6 | 180,000 | 4 | 1.8 |
| 9 | 2,100 | 12 | 7 | 140,000 | 5 | 0.7 |
| 10 | 2,600 | 5 | 6 | 180,000 | 4 | 1.3 |
| 11 | 3,600 | 10 | 7 | 170,000 | 5 | 1.9 |
| 12 | 2,650 | 9 | 6 | 180,000 | 5 | 0.5 |
| 13 | 2,200 | 6 | 7 | 140,000 | 3 | 2.1 |
| 14 | 3,750 | 12 | 7 | 170,000 | 6 | 2.1 |
| 15 | 2,800 | 7 | 6 | 180,000 | 5 | 2.4 |
| 16 | 4,600 | 6 | 8 | 160,000 | 2 | 2.0 |
| 17 | 3,700 | 8 | 7 | 170,000 | 4 | 1.7 |
| 18 | 4,650 | 11 | 8 | 160,000 | 4 | 0.7 |
| 19 | 5,900 | 11 | 8 | 180,000 | 1 | 1.6 |
| 20 | 5,900 | 12 | 8 | 180,000 | 2 | 0.9 |
| 21 | 4,700 | 6 | 8 | 160,000 | 2 | 1.1 |
| 22 | 3,800 | 6 | 7 | 170,000 | 3 | 1.1 |
| 23 | 3,900 | 12 | 7 | 170,000 | 6 | 1.1 |
| 24 | 4,800 | 7 | 8 | 160,000 | 3 | 2.5 |
| 25 | 6,050 | 11 | 8 | 180,000 | 2 | 1.7 |
| 26 | 1,750 | 13 | 6 | 150,000 | 7 | 2.3 |
| 27 | 5,800 | 8 | 8 | 180,000 | 4 | 0.5 |
| 28 | 1,600 | 5 | 6 | 150,000 | 4 | 0.8 |
| 29 | 1,700 | 10 | 6 | 150,000 | 6 | 0.8 |
| 30 | 1,800 | 14 | 6 | 150,000 | 7 | 0.9 |
| 31 | 4,200 | 6 | 7 | 170,000 | 3 | 2.4 |
| 32 | 4,100 | 6 | 7 | 170,000 | 4 | 1.4 |
| 33 | 6,200 | 9 | 8 | 180,000 | 3 | 2.1 |
| 34 | 2,400 | 13 | 7 | 130,000 | 6 | 1.4 |
| 35 | 5,400 | 17 | 7 | 190,000 | 9 | 2.2 |
| 36 | 2,300 | 5 | 7 | 130,000 | 4 | 1.2 |
| 37 | 2,500 | 12 | 7 | 130,000 | 6 | 0.9 |
| 38 | 2,550 | 12 | 7 | 130,000 | 6 | 1.9 |
| 39 | 6,000 | 9 | 8 | 170,000 | 2 | 1.7 |
| 40 | 5,500 | 11 | 7 | 190,000 | 6 | 2.2 |
| 41 | 5,800 | 8 | 8 | 170,000 | 4 | 0.6 |
| 42 | 6,000 | 8 | 8 | 170,000 | 3 | 2.2 |
| 43 | 6,100 | 8 | 8 | 170,000 | 2 | 2.1 |
| 44 | 5,600 | 6 | 7 | 190,000 | 4 | 1.5 |
| 45 | 5,700 | 17 | 7 | 190,000 | 9 | 1.3 |
| 46 | 6,250 | 8 | 8 | 170,000 | 2 | 1.2 |
| 47 | 4,900 | 5 | 7 | 170,000 | 3 | 1.5 |
| 48 | 5,000 | 5 | 7 | 170,000 | 2 | 1.6 |
| 49 | 5,100 | 8 | 7 | 170,000 | 3 | 1.4 |
| 50 | 5,200 | 8 | 7 | 170,000 | 1 | 0.5 |

### First look

Summary statistics, computed from the table:

| Variable | Mean | Std. dev. | Min | Max |
|---|---|---|---|---|
| Sales (\$ thousand) | 4,149.0 | 1,522.5 | 1,600 | 6,250 |
| Hops (ounces) | 9.02 | 2.99 | 5 | 17 |
| Malt (pounds) | 7.20 | 0.70 | 6 | 8 |
| Advertising (\$) | 166,200 | 17,010 | 130,000 | 190,000 |
| Bitterness | 4.02 | 1.82 | 1 | 9 |
| Investment (\$ million) | 1.47 | 0.61 | 0.5 | 2.5 |

Malt takes only three values (6, 7 or 8 pounds), and advertising only a handful of levels, so this is a table of deliberate product designs, not a random draw of continuous measurements. Correlations with sales are $+0.765$ for malt, $+0.694$ for advertising, $-0.443$ for bitterness, and essentially zero for hops ($-0.035$) and investment ($+0.072$). Two correlations among the explanatory variables will matter later: hops and bitterness ($+0.674$), and malt and bitterness ($-0.547$). Beers with more malt tend to be less bitter, and beers with more hops tend to be more bitter.

## 6.4 The regression output and its confidence intervals

### Running the model

Take sales as the outcome and all five characteristics as explanatory variables, so $n = 50$, $k = 5$ and the degrees of freedom are $50 - 5 - 1 = 44$. The critical value is $t^\ast = 2.0154$. A spreadsheet's regression tool reports, for each coefficient, the estimate, its standard error, the $t$ statistic, the $p$-value, and the lower and upper 95% limits. Our computation from the 50 rows (checked against an independent routine) is:

| Term | Coefficient $b_j$ | Std. error | $t$ | $p$-value | Lower 95% | Upper 95% |
|---|---|---|---|---|---|---|
| Intercept | -13,707.14 | 1,368.41 | -10.02 | 0.0000 | -16,464.98 | -10,949.29 |
| Hops | 37.344 | 42.497 | 0.88 | 0.3843 | -48.303 | 122.992 |
| Malt | 1,319.27 | 161.08 | 8.19 | 0.0000 | 994.64 | 1,643.90 |
| Advertising | 0.04931 | 0.00483 | 10.21 | 0.0000 | 0.03958 | 0.05905 |
| Bitterness | -63.168 | 83.109 | -0.76 | 0.4513 | -230.662 | 104.327 |
| Investment | 53.230 | 133.142 | 0.40 | 0.6912 | -215.100 | 321.561 |

The model statistics are $R^2 = 0.8790$, adjusted $R^2 = 0.8652$, standard error $s = 558.94$ thousand dollars, with $\mathrm{SST} = 113{,}587{,}450$ and $\mathrm{SSE} = 13{,}746{,}034$.

> **Worked example 6.2: reproducing two rows of the table**
>
> **Malt.** $b = 1{,}319.27$, $\mathrm{SE} = 161.08$, $t^\ast = 2.0154$. The margin of error is $2.0154 \times 161.08 = 324.63$, so the interval is $1{,}319.27 \pm 324.63 = [994.64,\ 1{,}643.90]$. The $t$ statistic is $1{,}319.27/161.08 = 8.19$.
>
> **Investment.** $b = 53.230$, $\mathrm{SE} = 133.142$. The margin is $2.0154 \times 133.142 = 268.33$, so the interval is $[-215.10,\ 321.56]$. The $t$ statistic is $53.230/133.142 = 0.40$.
>
> Both intervals were computed with exactly the same formula (5). The first lies far from 0; the second straddles it.

### Reading the intervals

**Malt.** Holding hops, advertising, bitterness and investment fixed, one more pound of malt per keg goes with 1,319 thousand dollars more annual sales; the 95% interval is 995 to 1,644 thousand. The plausible range is wide (a factor of 1.65 from lower to upper limit) but wholly positive and well away from zero. Malt matters, and its effect is probably between about \$1.0 million and \$1.6 million per pound.

**Advertising.** Because advertising is measured in dollars, the raw coefficient 0.04931 is awkward. Scale it. Each extra \$10,000 of advertising goes with $10{,}000 \times 0.04931 = 493.1$ thousand dollars of extra sales, interval $[395.8,\ 590.5]$ thousand. The brewer would read it as: an extra \$10,000 of advertising spend goes with between about \$396,000 and \$591,000 of additional sales, holding everything else fixed. Whether that pays off depends on margins, which the data do not contain. (We must also resist reading "goes with" as "causes"; see Section 6.8.)

**Hops, bitterness, investment.** Each interval contains zero. For hops the interval runs from $-48$ to $+123$ thousand dollars per ounce: the data allow a modest positive effect, a modest negative one, or none. This does *not* show the effect is zero; it shows that these 50 beers cannot tell. "Fails to exclude 0" and "equals 0" are different statements.

The next figure puts all five on a common scale. Coefficients in different units cannot be compared bar for bar, so each is multiplied by the standard deviation of its variable. The result is the change in predicted sales (thousand dollars) associated with a one-standard-deviation increase in that variable, holding the rest fixed. Look for the intervals that avoid the vertical line at zero, and compare their lengths.

<!-- visual:f6-1 -->

In the figure, malt (about 923, interval 696 to 1,151) and advertising (about 839, interval 673 to 1,005) stand clear of zero and dominate. Hops, bitterness and investment have small central values and intervals straddling zero (for example hops: $-144$ to $+367$).

### Confidence interval and test: one output, two uses

Software also prints a $t$ statistic and $p$-value per row. They answer the question "could this coefficient be zero?". To test the null hypothesis $H_0: \beta_j = 0$, compute

$$
t_j = \frac{b_j}{\mathrm{SE}(b_j)} , \tag{6}
$$

which by (4) follows a $t_{n-k-1}$ distribution if $H_0$ is true. The **$p$-value** is the probability that a $t_{n-k-1}$ variable is at least as far from zero as the observed $|t_j|$ (two tails). Reject $H_0$ at the 5% level if $p < 0.05$.

The test and the interval are the same computation. $|t_j| > t^\ast$ if and only if $|b_j| > t^\ast\,\mathrm{SE}(b_j)$ if and only if 0 lies outside the interval (5). Hence "the 95% interval excludes 0" is exactly "the coefficient is significantly different from 0 at the 5% level". The interval is more informative: it tells you not only *whether* but *how big* and how uncertain. For hops, $t = 0.88$ and $p = 0.384$: far from significant; the interval agrees by containing 0.

A related output is the overall $F$ test of "all slopes are zero". It can be computed from the table:

$$
F = \frac{R^2/k}{(1 - R^2)/(n - k - 1)} = \frac{0.8790/5}{0.1210/44} = 63.9 ,
$$

with $p$-value about $5 \times 10^{-19}$. At least one of the five variables clearly matters (we already knew this from malt and advertising). The test says nothing about *which* ones, and nothing about whether every variable in the model earns its place.

> **Warning: significance is not importance, and non-significance is not irrelevance.** A very large sample can make a trivially small effect "significant"; a small sample (or a variable with little spread, or one entangled with others) can make a large effect "not significant". Always read the estimate and its interval, not only the $p$-value.

## 6.5 When the interval changes with the model: collinearity

### A puzzle in the output

Bitterness correlates $-0.443$ with sales. Fitted as the only explanatory variable it has coefficient $-369.67$ (SE $108.04$, $t = -3.42$), with 95% interval $[-586.90,\ -152.44]$: strongly significant, and it says each bitterness point costs about 370 thousand dollars of sales. In the full model its coefficient is $-63.17$ with interval $[-230.66,\ 104.33]$, which includes zero. How can the *same variable* have a significantly negative effect in one regression and no detectable effect in another?

Both statements are correct, because they answer different questions. The simple regression answers "among beers that differ in bitterness (and everything else along with it), how do sales differ?". The multiple regression answers "among beers with the same hops, malt, advertising and investment, how do sales differ with bitterness?". In this data, bitterness is partly a *proxy* for malt: the correlation between them is $-0.547$, so bitter beers tend to be the low-malt beers, and low-malt beers sell less. Once malt is in the model, bitterness has little left to say.

Hops tell a similar story in reverse. Alone, hops has a slope of $-17.8$ (SE $73.5$, $p = 0.81$): nothing. Together with bitterness alone, hops has coefficient $+246.5$ (SE $82.8$, $p = 0.005$) and bitterness has $-641.9$ (SE $135.6$). The two correlate at $+0.674$ and act in opposite directions, so each hides the other until both are in the model. Then, when malt and advertising are added, both effects shrink to nothing (hops: $+37.3$, bitterness: $-63.2$).

<!-- visual:f6-2 -->

The figure shows the interval for the bitterness coefficient in five models. Notice that the centre moves a long way ($-370$ with bitterness alone, $-642$ with hops added, $-63$ in the full model, $-59$ without investment, $-6$ with only malt, advertising and bitterness), and that in the last three models the interval contains zero while in the first two it does not. The signs and significance of a coefficient depend on what else is in the model.

### Why entanglement widens intervals

The width of an interval depends on how much of $x_j$ cannot be predicted from the other explanatory variables. Let $R_j^2$ be the $R^2$ of the regression of $x_j$ on the other explanatory variables, and $S_{jj} = \sum_i (x_{ij} - \bar x_j)^2$. A standard identity of regression theory (we state it without proof) says

$$
\mathrm{SE}(b_j)^2 = \frac{s^2}{S_{jj}\,(1 - R_j^2)} , \qquad \mathrm{VIF}_j = \frac{1}{1 - R_j^2} . \tag{7}
$$

$\mathrm{VIF}_j$ is the **variance inflation factor**: the factor by which the variance of $b_j$ is inflated, compared with a hypothetical situation in which $x_j$ were uncorrelated with the others. In the brewing data the five variance inflation factors are hops 2.53, malt 1.99, advertising 1.06, bitterness 3.60 and investment 1.02. None is alarming (a common rule of thumb worries about values above 5 or 10), but the two with the highest values are the two that are most entangled, bitterness and hops. In exact collinearity ($R_j^2 = 1$) the interval has infinite width, and software refuses to fit (as in Chapter 5). Near-collinearity shows up as huge standard errors and unstable signs.

> **Key idea: coefficients answer conditional questions**
>
> A multiple-regression coefficient is the effect of changing one variable *with the other variables held fixed*. Whether that comparison is meaningful depends on whether such beers actually exist, and whether the data contain enough of them. When variables move together, the intervals widen, estimates change when you add or drop variables, and a significant result in one model may vanish in another. Do not interpret one coefficient in isolation from the model that produced it.

## 6.6 Building the model: which variables to keep?

### The problem with a kitchen-sink model

More variables always give a better fit to the *sample*: $R^2$ cannot fall (Chapter 5). But each added variable costs one degree of freedom and adds estimation noise, and a variable with no real effect fits chance patterns in the sample. A model with useless variables predicts new beers *worse* than a smaller model (more noise in the estimates) and has wider intervals for the coefficients that do matter. The aim is a model that is as simple as the evidence allows.

**Adjusted $R^2$** penalises extra variables. It is

$$
R^2_{\mathrm{adj}} = 1 - \frac{\mathrm{SSE}/(n - k - 1)}{\mathrm{SST}/(n - 1)} = 1 - \frac{s^2}{\mathrm{SST}/(n-1)} , \tag{8}
$$

so it rises exactly when the estimated error variance $s^2$ falls. (It is supplementary material relative to the course text; see Chapter 5.)

### A rule linking $t$ and adjusted $R^2$

Standard regression theory gives a precise link between a coefficient's $t$ statistic and what happens when that variable is dropped. Suppose the full model has $d$ degrees of freedom, error sum of squares $\mathrm{SSE}_f$, and the variable in question has $t$ statistic $t$. Dropping the variable gives the reduced model with $d + 1$ degrees of freedom and $\mathrm{SSE}_r = \mathrm{SSE}_f\,(1 + t^2/d)$. (The partial $F$ statistic for dropping one variable is the increase in error, $\mathrm{SSE}_r - \mathrm{SSE}_f$, divided by $s^2 = \mathrm{SSE}_f/d$. The standard fact, not proved here, is that this partial $F$ equals $t^2$. Solving $t^2 = (\mathrm{SSE}_r - \mathrm{SSE}_f)/(\mathrm{SSE}_f/d)$ for $\mathrm{SSE}_r$ gives the formula above.) The adjusted $R^2$ of the reduced model is *higher* than that of the full model exactly when $\mathrm{SSE}_r/(d+1) < \mathrm{SSE}_f/d$, that is, $(1 + t^2/d)/(d+1) < 1/d$, that is $d + t^2 < d + 1$, that is

$$
|t| < 1 . \tag{9}
$$

Adjusted $R^2$ improves by dropping a variable precisely when its $|t|$ is below 1. This is a more lenient bar than the conventional $|t| > 2$ (about $p < 0.05$). The two rules agree on clear cases and differ for variables with $1 < |t| < 2$, which is a judgement call.

### Backward elimination on the brewing data

A common procedure: start with every candidate variable, and repeatedly remove the variable whose coefficient is least significant, until everything left is clearly significant. Applied here:

| Step | Variables in the model | $R^2$ | Adjusted $R^2$ | $s$ | Least significant term |
|---|---|---|---|---|---|
| 1 | hops, malt, advertising, bitterness, investment | 0.8790 | 0.8652 | 558.94 | investment ($t = 0.40$, $p = 0.69$) |
| 2 | hops, malt, advertising, bitterness | 0.8785 | 0.8677 | 553.69 | bitterness ($t = -0.72$, $p = 0.47$) |
| 3 | hops, malt, advertising | 0.8771 | 0.8691 | 550.82 | hops ($t = 0.46$, $p = 0.65$) |
| 4 | malt, advertising | 0.8766 | 0.8713 | 546.16 | none: both $p < 0.0001$ |

Check rule (9) at step 1: removing investment ($|t| = 0.40 < 1$) raises adjusted $R^2$ from 0.8652 to 0.8677, as the table shows. At each step the drop in $R^2$ is tiny (0.8790 to 0.8766 over three removals) while $s$ improves from 558.94 to 546.16, so the simpler model predicts about as well and is more precise. The surviving model has these coefficients, from our computation:

| Term | Coefficient | Std. error | $t$ | Lower 95% | Upper 95% |
|---|---|---|---|---|---|
| Intercept | -14,161.98 | 1,005.63 | -14.08 | -16,185.04 | -12,138.93 |
| Malt | 1,401.13 | 114.27 | 12.26 | 1,171.25 | 1,631.01 |
| Advertising | 0.04948 | 0.00470 | 10.52 | 0.04002 | 0.05893 |

with 47 degrees of freedom ($t^\ast = 2.0117$). Compare with the full model. The malt interval has *shrunk* from $[994.6,\ 1{,}643.9]$ (width 649) to $[1{,}171.2,\ 1{,}631.0]$ (width 460), and the advertising interval from $[0.03958,\ 0.05905]$ to $[0.04002,\ 0.05893]$. The removed variables were adding noise, not information.

> **Warning: the limits of automatic selection.**
> - The procedure chooses the model using the same data on which the intervals are then computed. Intervals from the chosen model are somewhat too optimistic, because the selection step has already used the data to discard variables.
> - With many candidate variables, some will look significant by chance. If five independent variables each had a 5% chance of looking significant when they truly do nothing, the chance that at least one does is $1 - 0.95^5 = 22.6\%$.
> - A variable that is "dropped" is not shown to be useless; it may be redundant with the ones kept (hops and bitterness here) or simply poorly measured.
> - A model should also make sense: if knowledge says a variable matters, keep it unless the data strongly contradict that.
> - Different search procedures (forward selection, best subsets) can end at different models.

### Explore the models yourself

<!-- visual:i6-2 -->

The interactive recomputes the regression for any subset of the five variables. With all five ticked you should see the table of Section 6.4. Untick investment, bitterness and hops in turn and watch the standard errors on malt and advertising fall while $R^2$ barely moves. Then try bitterness alone, and bitterness together with hops, and compare with Section 6.5. Which variables, in which combinations, give malt a *wider* interval?

## 6.7 Predictions with honest uncertainty

### Two different questions

A fitted equation lets the brewer answer "how much would a new beer sell?" Chapter 5 gave a point prediction. A statement of uncertainty is more useful, and there are two distinct questions.

1. What is the **average** sales of all beers with a given malt and advertising? The fitted value $\hat y_0$ estimates this, but with an error due to the coefficients. The 95% **confidence interval for the mean response** is $\hat y_0 \pm t^\ast s\sqrt{h_0}$.
2. What will **one** new beer with those characteristics sell? Besides the error in the fitted value, the beer has its own random $\varepsilon$, with standard deviation $\sigma$. The 95% **prediction interval** is $\hat y_0 \pm t^\ast s\sqrt{1 + h_0}$.

Here $\mathbf{x}_0 = (1, x_{01}, \dots, x_{0k})$ is the row of characteristics of the new beer, with a leading 1 for the intercept, $\hat y_0 = \mathbf{x}_0^{\mathsf T}\mathbf{b}$, and

$$
h_0 = \mathbf{x}_0^{\mathsf T}(X^{\mathsf T}X)^{-1}\mathbf{x}_0 . \tag{10}
$$

*Why these formulas.* The fitted value $\mathbf{x}_0^{\mathsf T}\mathbf{b}$ is a linear combination of the estimates, so by (1) its variance is $\mathbf{x}_0^{\mathsf T}\operatorname{Cov}(\mathbf{b})\,\mathbf{x}_0 = \sigma^2 h_0$. A new observation is $y_0 = \mathbf{x}_0^{\mathsf T}\boldsymbol\beta + \varepsilon_0$ with $\varepsilon_0$ independent of the data used to fit $\mathbf{b}$, so the error $y_0 - \hat y_0$ has variance $\sigma^2 + \sigma^2 h_0 = \sigma^2(1 + h_0)$. Replace $\sigma$ by $s$ and use $t_{n-k-1}$.

Two facts help intuition. First, $h_0$ is smallest at the centre of the data. At the point of averages, $h_0 = 1/n$ (for $n = 50$, $0.02$). It grows as $\mathbf{x}_0$ moves away from the data, so intervals fan out at the edges. Second, as the sample grows, $h_0 \to 0$ and the interval for the *mean* shrinks to a point, but the prediction interval does not shrink below $\pm 1.96\sigma$, because the individual beer's own variability never goes away.

> **Worked example 6.3: a new beer**
>
> Use the two-variable model of Section 6.6 ($s = 546.16$, 47 degrees of freedom, $t^\ast = 2.0117$). The brewer plans a beer with 8 pounds of malt and \$180,000 of advertising, which is a combination that appears in the data (beers 1 to 3, 5, 19 and others).
>
> **Point prediction.** $\hat y_0 = -14{,}161.98 + 1{,}401.13(8) + 0.049476(180{,}000) = 5{,}952.67$ thousand dollars (software, using unrounded coefficients; the rounded numbers shown give 5,952.74), about \$5.95 million per year.
>
> **Leverage.** Computing $h_0 = \mathbf{x}_0^{\mathsf T}(X^{\mathsf T}X)^{-1}\mathbf{x}_0$ with $\mathbf{x}_0 = (1, 8, 180000)$ gives $h_0 = 0.05340$.
>
> **Interval for the mean.** $2.0117 \times 546.16 \times \sqrt{0.05340} = 2.0117 \times 546.16 \times 0.23109 = 253.9$. So the mean sales of all such beers is between 5,699 and 6,207 thousand dollars.
>
> **Prediction interval.** $2.0117 \times 546.16 \times \sqrt{1.05340} = 1{,}127.7$. One new beer is predicted to sell between 4,825 and 7,080 thousand dollars.
>
> The mean interval is about $\pm 254$ and the prediction interval about $\pm 1{,}128$, more than four times wider, because most of the uncertainty about one beer is the beer's own randomness.
>
> **At the average beer.** For the point of averages (malt 7.2, advertising \$166,200), $h_0 = 1/50 = 0.02$; the prediction is 4,149.0 and the intervals are $\pm 155.4$ and $\pm 1{,}109.7$. Note how little the prediction interval changed between the centre ($\pm 1{,}110$) and the corner ($\pm 1{,}128$): when $n$ is moderate and the model fits well, the "1" in $1 + h_0$ dominates.

The figure shows the same model along a slice of the data, with malt fixed at 7 pounds and advertising varying from \$130,000 to \$190,000. The inner band is the confidence band for the mean, the outer band the prediction band, and the dots are the beers in the data with malt equal to 7. Notice that the inner band is narrowest near the middle of the advertising range and flares at the ends, and that the outer band is much wider and almost parallel.

<!-- visual:f6-3 -->

### Extrapolation and hidden extrapolation

Formula (10) captures the *statistical* uncertainty of extrapolation, but not the risk that the straight-line model is simply wrong outside the data. Malt in the data runs from 6 to 8 pounds; a prediction at 10 pounds is a guess about a regime nobody tried, and the model's error bars assume the linear relationship continues. A subtler trap is **hidden extrapolation**: a combination of values that is outside the data even though each value alone is inside. Take 8 pounds of malt with only \$130,000 of advertising. Each value is within its range, but no 8-pound beer in the data had less than \$160,000 advertising. The leverage $h_0 = 0.168$ is three times that of the first example, the prediction is $3{,}478.9$, and the prediction interval widens to $\pm 1{,}187.4$. The formula flags the strain, but only mildly; a prediction in an empty corner of the data should be treated with suspicion that the numbers do not fully express.

## 6.8 Regression in applied cases

### Association, not cause

The brewing regression shows that, in this sample, beers with more malt and more advertising sold more. It does not by itself show that adding malt to an existing beer *would raise* its sales. Perhaps the brewery pairs its heavy advertising with its premium, malt-rich recipes, so malt is capturing a quality effect that the data cannot separate. Regression coefficients support causal claims only when the data come from a process in which the comparison is fair (for example, a randomized experiment) or when expert knowledge rules out the alternatives. In decision problems this means asking: *would I be willing to change this variable and expect the fitted effect?* A good analyst states the answer alongside the interval.

### The two cases of Homework 4

Homework 4 asks students to read two cases at the end of the textbook's regression chapter, "Predicting Heating Oil Consumption at OILPLUS" and "Executive Compensation" (pages 295 to 299), and to be ready to discuss how regression models might be used. The retained course files contain only these titles and the instruction to prepare a discussion; they do not contain the case texts, data or questions. So we discuss each in terms of the regression ideas of Chapters 5 and 6 and mark anything specific as our own illustration.

**Executive compensation.** We already have this data: the EXEC-PAY spreadsheet of Homework 3 (Chapter 5), which has 43 companies, total compensation and three explanatory variables. Chapter 5 fitted the model and found $R^2 = 0.8324$. With this chapter's tools we can ask the inference questions. Our computation from the 43 rows ($n = 43$, $k = 3$, 39 degrees of freedom, $t^\ast = 2.0227$):

| Term | Coefficient | Std. error | $t$ | Lower 95% | Upper 95% |
|---|---|---|---|---|---|
| Intercept | 162.89 | 120.58 | 1.35 | -81.00 | 406.79 |
| Years in position | 189.80 | 25.66 | 7.40 | 137.89 | 241.71 |
| Stock-price change (%) | 7.729 | 2.566 | 3.01 | 2.54 | 12.92 |
| Sales change (%) | 0.2641 | 1.195 | 0.22 | -2.15 | 2.68 |

Years in the position and stock-price change are clearly associated with pay: each extra year goes with between about 138 and 242 thousand dollars more, and each extra percentage point of share-price change with between 2.5 and 12.9 thousand. The sales-growth interval, $-2.2$ to $+2.7$ thousand dollars per point, is centred near zero, so there is no evidence here that pay tracks sales growth once the other two are accounted for. A board setting a pay package could use this to see which levers the market already rewards; a shareholder could use it to ask whether pay reflects performance (stock price) or merely tenure. The standard error of the regression is 364, so any single prediction carries a margin of roughly $\pm 730$ thousand dollars, and one should not treat the model as a pay formula.

**Heating oil consumption at OILPLUS.** From the title alone, the use is forecasting a quantity (heating-oil consumption) from explanatory variables, in order to plan something such as deliveries or inventory. Beyond the course, here is how the chapter's tools would apply to such a problem. A fitted equation gives a forecast; the confidence interval for each coefficient says how reliably a driver like temperature moves consumption; the prediction interval of Section 6.7 gives the range within which a *single* future period's consumption will fall, and that range, not the point forecast, is what should set a safety stock. Adjusted $R^2$ and the $t$ statistics guide which candidate drivers to keep. Danger signs would be extrapolating to weather outside the historical range, and variables so entangled that their separate effects cannot be told apart (Section 6.5).

**What to discuss.** Questions that apply to both cases, and that Homework 4 explicitly invites: what is the outcome, and which variables could plausibly drive it? What would the manager do with a coefficient, and what with a prediction interval? Which variables might be standing in for others? Would the next year resemble the data?

## 6.9 Exercises

1. **(Concept)** A 95% confidence interval for a regression slope is $[2.0,\ 6.0]$. Which of these statements are correct? (a) There is a 95% probability that the true slope is between 2.0 and 6.0. (b) If the whole study were repeated many times, about 95% of the intervals so computed would contain the true slope. (c) 95% of the data points have slopes between 2.0 and 6.0. (d) The null hypothesis that the slope is 0 would be rejected at the 5% level. (e) The null hypothesis that the slope is 4 would not be rejected at the 5% level.
2. **(Computation)** In the six-case example (Worked example 6.1), compute the standard error of the intercept $b_0 = 7/6$ using the formula $\mathrm{SE}(b_0) = s\sqrt{[(X^{\mathsf T}X)^{-1}]_{00}}$, given that $[(X^{\mathsf T}X)^{-1}]_{00} = 1/6 + \bar{\mathbf{x}}^{\mathsf T}S^{-1}\bar{\mathbf{x}}$, where $\bar{\mathbf x} = (3.5, 3.5)$ and $S^{-1}$ is the inverse of the centred sums matrix. Then give the 95% interval for $\beta_0$.
3. **(Computation)** From the full brewing regression, use $b = 0.04931$ and $\mathrm{SE} = 0.00483$ for advertising together with $t^\ast = 2.0154$. Compute the 95% interval, then restate it as sales (in thousand dollars) per extra \$25,000 of advertising.
4. **(Computation)** In the three-variable model of hops, malt and advertising ($n = 50$, 46 degrees of freedom, $t^\ast = 2.0129$), the hops coefficient is $12.029$ with standard error $26.402$. Compute $t$ and a 95% interval. Would you keep hops? Use both the $|t| > 2$ rule and rule (9).
5. **(Computation)** Using the malt-only regression (intercept $-7{,}839.0$, slope $1{,}665.0$, $s = 990.10$, $n = 50$, $S_{xx} = 24$, $t^\ast = 2.0106$), compute the standard error of the slope from (2)-(3) and its 95% interval. Roughly how large a sample (with the same spread of malt and the same $s$) would halve the margin of error? Use the $1/\sqrt{n}$ rule first, then say how the exact answer differs.
6. **(Proof)** Show that in simple regression with the model $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$, $b_1$ is an unbiased estimate of $\beta_1$, that is, $E[b_1] = \beta_1$, by writing $b_1 = \sum_i w_i y_i$ with $w_i = (x_i - \bar x)/S_{xx}$ and computing $\sum w_i$ and $\sum w_i x_i$. Then deduce (2).
7. **(Concept)** In Section 6.5 the bitterness coefficient changes from $-369.7$ (alone) to $-63.2$ (with four others). Explain in two or three sentences why this is not a contradiction. Which correlation in the data is the key to the explanation?
8. **(Computation)** Compute the overall $F$ statistic for the model in step 4 of Section 6.6 (malt and advertising only; $R^2 = 0.8766$, $n = 50$, $k = 2$), and compare with the $F$ for the full model, $63.9$. Why is the $F$ larger for the smaller model even though its $R^2$ is smaller?
9. **(Computation)** For the full model, the coefficients of Section 6.4 give a predicted sales value for a beer with hops 9, malt 8, advertising 180,000, bitterness 3, investment 1.4 (beer 1 of the data). Compute the fitted value and the residual for beer 1.
10. **(Application)** Using the two-variable model, a beer with 6 pounds of malt and \$150,000 of advertising has $\hat y_0 = 1{,}666.14$ and $h_0 = 0.0871$. Give 95% intervals for the mean sales and for one new beer's sales, and say which question each answers. Is this beer's profile inside the data?
11. **(Concept)** Explain why a prediction interval never shrinks to zero width as the sample size grows, but the confidence interval for the mean response does. Illustrate with the numbers in Worked example 6.3.
12. **(Proof)** Prove rule (9): if the full model has $d$ degrees of freedom and the dropped variable has $t$ statistic $t$, with $\mathrm{SSE}_r = \mathrm{SSE}_f(1 + t^2/d)$, then adjusted $R^2$ is higher for the reduced model if and only if $|t| < 1$. Verify the rule numerically for the step from the model with hops, malt and advertising to the one with malt and advertising.
13. **(Application)** Using the EXEC-PAY table of Section 6.8: compute the 95% interval for the years coefficient from $b = 189.80$, $\mathrm{SE} = 25.66$, $t^\ast = 2.0227$. A company's board argues that "pay rises by \$200,000 per year in the position." Is that consistent with the interval?
14. **(Concept)** A student fits sales on all five brewing variables and on ten more columns of random noise. Will $R^2$ rise or fall? Will adjusted $R^2$ rise or fall (in expectation), and what is the real cost of the extra columns? How many of the ten noise variables would you expect to have a coefficient with $p < 0.05$ by chance alone?
15. **(Application)** The brewer wants to know whether it should spend \$20,000 more on advertising a beer that is 8 pounds malt. Using the interval from the two-variable model, state the range of the associated gain in annual sales. If the brewery earns 30 cents of profit per dollar of sales, is a \$20,000 spend justified at the lower end of the interval? State what additional assumption you are making.
16. **(Application, discussion)** Choose OILPLUS or Executive Compensation. List (a) the outcome and three plausible explanatory variables, (b) which result of this chapter (interval, $t$ test, prediction interval) you would report to a manager and why, and (c) one reason the association might not be causal.

### Solutions

> **Solution 6.1**
>
> (a) Incorrect: after the data are in, the true slope is a fixed unknown number, not a random one; the 95% refers to the procedure. (b) Correct. (c) Incorrect: the interval is about the single true slope, not about individual points. (d) Correct: 0 lies outside $[2, 6]$, so 0 would be rejected at the 5% level (the interval and the test are the same computation, Section 6.4). (e) Correct: 4 lies inside, so it is not rejected.

> **Solution 6.2**
>
> The inverse of $S = \begin{bmatrix}17.5 & 14.5\\14.5 & 17.5\end{bmatrix}$ is $\tfrac{1}{96}\begin{bmatrix}17.5 & -14.5\\-14.5 & 17.5\end{bmatrix}$. Then $\bar{\mathbf x}^{\mathsf T}S^{-1}\bar{\mathbf x} = \tfrac{3.5^2}{96}(17.5 - 14.5 - 14.5 + 17.5) = \tfrac{12.25}{96}(6) = 0.765625$. So $[(X^{\mathsf T}X)^{-1}]_{00} = 1/6 + 0.765625 = 0.932292$, and $\mathrm{SE}(b_0) = 0.9428\sqrt{0.932292} = 0.9103$. With $t^\ast = 3.1824$ the margin is $2.8969$ and the interval is $7/6 \pm 2.897 = [-1.730,\ 4.064]$. It contains 0: the intercept is not distinguishable from zero with six cases.

> **Solution 6.3**
>
> Margin $= 2.0154 \times 0.00483 = 0.009735$ (using the unrounded standard error 0.004832 gives 0.009738). The interval is $0.04931 \pm 0.00974 = [0.03958,\ 0.05905]$. For \$25,000, multiply by 25,000: $[989.4,\ 1{,}476.3]$, centre 1,232.8. So each extra \$25,000 of advertising goes with between about 989 and 1,476 thousand dollars (\$0.99 to \$1.48 million) of extra annual sales, other variables fixed.

> **Solution 6.4**
>
> $t = 12.029/26.402 = 0.456$. Margin $= 2.0129 \times 26.402 = 53.14$, so the interval is $[-41.11,\ 65.17]$ (centre 12.03). Under the $|t| > 2$ rule, hops is not significant ($p = 0.65$): drop it. Under rule (9), $|t| = 0.456 < 1$, so dropping it raises adjusted $R^2$ (from 0.8691 to 0.8713). Both rules agree here. The interval says the effect, if any, is somewhere between a loss of 41 and a gain of 65 thousand dollars per ounce.

> **Solution 6.5**
>
> $\mathrm{SE}(b_1) = s/\sqrt{S_{xx}} = 990.10/\sqrt{24} = 990.10/4.8990 = 202.10$. Margin $= 2.0106 \times 202.10 = 406.35$, so the interval is $1{,}665.0 \pm 406.35 = [1{,}258.6,\ 2{,}071.4]$.
>
> Halving the margin needs four times the data under the $1/\sqrt n$ rule: about 200 beers. The exact answer is slightly smaller, because with more data $t^\ast$ also falls (2.0106 towards 1.97), so a smaller increase suffices: searching, 190 beers give a margin of 203.0, just under half of 406.35.

> **Solution 6.6**
>
> $E[b_1] = \sum_i w_i E[y_i] = \sum_i w_i(\beta_0 + \beta_1 x_i) = \beta_0\sum_i w_i + \beta_1\sum_i w_i x_i$. First, $\sum_i w_i = \sum_i (x_i - \bar x)/S_{xx} = 0$. Second, $\sum_i w_i x_i = \sum_i (x_i - \bar x)x_i/S_{xx} = \sum_i (x_i - \bar x)^2/S_{xx} = 1$, using $\sum_i (x_i - \bar x)\bar x = 0$. Hence $E[b_1] = \beta_1$.
>
> The $y_i$ have variance $\sigma^2$ and are uncorrelated, so $\operatorname{Var}(b_1) = \sigma^2\sum_i w_i^2 = \sigma^2\sum_i (x_i - \bar x)^2/S_{xx}^2 = \sigma^2 S_{xx}/S_{xx}^2 = \sigma^2/S_{xx}$.

> **Solution 6.7**
>
> The simple regression compares beers that differ in bitterness and, with it, in everything correlated with bitterness. The multiple regression compares beers with the same hops, malt, advertising and investment. Bitterness correlates $-0.547$ with malt, so bitter beers tend to be low-malt beers, and malt (not bitterness) is the driver of the lower sales. Once malt is held fixed, bitterness has little left to explain, and its interval $[-230.7,\ 104.3]$ includes 0.

> **Solution 6.8**
>
> $F = \dfrac{R^2/k}{(1-R^2)/(n-k-1)} = \dfrac{0.8766/2}{0.1234/47} = \dfrac{0.4383}{0.002626} = 166.9$. For the full model, $63.9$. The smaller model has the same explanatory power with three fewer parameters: the numerator averages the explained variation over 2 variables instead of 5, and the denominator has 47 degrees of freedom instead of 44. The $F$ statistic rewards explanation per parameter, so it rises when useless variables are removed.

> **Solution 6.9**
>
> $\hat y = -13{,}707.14 + 37.344(9) + 1{,}319.27(8) + 0.049314(180{,}000) - 63.168(3) + 53.230(1.4)$. Term by term: $37.344 \times 9 = 336.10$; $1{,}319.27 \times 8 = 10{,}554.16$; $0.049314 \times 180{,}000 = 8{,}876.52$; $-63.168 \times 3 = -189.50$; $53.230 \times 1.4 = 74.52$. Sum: $-13{,}707.14 + 336.10 + 10{,}554.16 + 8{,}876.52 - 189.50 + 74.52 = 5{,}944.7$. The actual sales were 4,800, so the residual is $4{,}800 - 5{,}944.7 = -1{,}144.7$, about two standard errors ($2 \times 558.9$) below the fit: beer 1 sold notably less than the model expects.

> **Solution 6.10**
>
> $\sqrt{0.0871} = 0.2951$ and $t^\ast = 2.0117$. Mean: $2.0117 \times 546.16 \times 0.2951 = 324.3$, so $[1{,}341.8,\ 1{,}990.4]$: the average sales of all beers with this profile. One new beer: $2.0117 \times 546.16\sqrt{1.0871} = 1{,}145.6$, so $[520.5,\ 2{,}811.7]$. A prediction interval from about \$0.5 million to \$2.8 million is wide, because an individual beer varies a lot. The combination (6 pounds malt, \$150,000) is inside the data: beers 26, 28, 29 and 30 have exactly that profile, which are the low-malt, low-advertising group.

> **Solution 6.11**
>
> The prediction error $y_0 - \hat y_0$ combines the estimation error in $\hat y_0$ (variance $\sigma^2 h_0$, which falls to zero as $n$ grows) and the new beer's own error $\varepsilon_0$ (variance $\sigma^2$, which does not depend on $n$). So the prediction variance tends to $\sigma^2$, not 0. In Worked example 6.3 the mean interval is $\pm 254$ but the prediction interval is $\pm 1{,}128$; even with infinite data the latter would tend to about $1.96 \times 546 = 1{,}070$.

> **Solution 6.12**
>
> Adjusted $R^2 = 1 - \dfrac{\mathrm{SSE}/\text{df}}{\mathrm{SST}/(n-1)}$ with the same $\mathrm{SST}$ and $n$ in both models, so it is higher for the reduced model iff $\mathrm{SSE}_r/(d+1) < \mathrm{SSE}_f/d$. Substituting $\mathrm{SSE}_r = \mathrm{SSE}_f(1 + t^2/d)$ and cancelling $\mathrm{SSE}_f > 0$: $(1 + t^2/d)/(d+1) < 1/d$. Multiply by $d(d+1)$: $d + t^2 < d + 1$, that is, $t^2 < 1$.
>
> Numerical check: the step from (hops, malt, advertising) to (malt, advertising) has $d = 46$ and $t = 0.4556$ for hops, so $t^2 = 0.2076$. Then $\mathrm{SSE}_f(1 + 0.2076/46) = 13{,}956{,}688.8 \times 1.004513 = 14{,}019{,}672.5$, which is the SSE of the reduced model. Adjusted $R^2$ goes from 0.8691 to 0.8713, which is higher, as $|t| < 1$ predicts.

> **Solution 6.13**
>
> Margin $= 2.0227 \times 25.66 = 51.90$, so the interval is $189.80 \pm 51.90 = [137.9,\ 241.7]$. A claim of 200 (thousand dollars per year) lies inside it, so the data are consistent with the board's claim; but so is 150. The data do not single out a number.

> **Solution 6.14**
>
> $R^2$ cannot fall when columns are added (Chapter 5), so it rises, at least a little. Adjusted $R^2$ does not rise systematically: by rule (9) it goes up when a noise variable happens to have $|t| > 1$ (about one time in three) and down otherwise, and because $s^2$ is an unbiased estimate of $\sigma^2$ whether or not useless columns are included, the ups and downs balance, so in expectation it stays about where it was. The harm is elsewhere: the ten extra columns cost ten degrees of freedom, widen the intervals for the coefficients that matter, and make out-of-sample predictions worse. About $0.05 \times 10 = 0.5$ of the ten noise coefficients would be flagged as significant at the 5% level by chance. If the noise variables are not independent of each other and of the real data, the count varies, but at 5% you should expect a handful of false flags once you have dozens of candidate variables.

> **Solution 6.15**
>
> Advertising's interval from the two-variable model is $[0.04002,\ 0.05893]$ per dollar (95%). For \$20,000, multiply: $[800.4,\ 1{,}178.7]$ thousand dollars of extra annual sales, centre 989.5 thousand. At 30 cents per dollar of sales the profit range is $[240.1,\ 353.6]$ thousand dollars, which exceeds the \$20,000 cost even at the lower end, if the association is causal and holds at this beer's current level of advertising. Assumptions: the sales gain is a causal effect of advertising (not a quirk of how past beers were promoted); the effect is linear up to the new advertising level (no diminishing returns); and the 30 cents is a margin on additional sales, with no other costs.

> **Solution 6.16**
>
> There is no single right answer. A sample answer for Executive Compensation: (a) outcome, total compensation; explanatory variables, years in position, stock-price change, company size. (b) Report the interval for the stock-price coefficient (2.5 to 12.9 thousand dollars per percentage point), because the board's question is how much pay tracks performance, and a prediction interval for a particular company if someone proposes a package. (c) Not causal because companies with strong performance may also hire more expensive managers, so stock price and pay can both reflect an unobserved quality of leadership or of the company.

## 6.10 Summary

A fitted coefficient is an estimate with sampling error. Under the standard assumptions the covariance of the estimates is $\sigma^2(X^{\mathsf T}X)^{-1}$; replacing $\sigma$ by $s$ gives each coefficient a standard error. Dividing the error by its standard error gives a $t$ distribution with $n - k - 1$ degrees of freedom, which yields the 95% confidence interval $b_j \pm t^\ast\mathrm{SE}(b_j)$. The 95% describes the procedure; the interval excludes 0 exactly when the $t$ test rejects $\beta_j = 0$ at the 5% level.

What to remember:

- Report the estimate **and** its interval, in the units of the problem; rescale coefficients (per \$10,000 of advertising) so that they are readable.
- Width falls with less noise, more data and more spread in $x$, but only like $1/\sqrt n$, and it rises when explanatory variables are entangled.
- A coefficient is a conditional effect; it can change sign or significance when other variables enter or leave the model.
- Adjusted $R^2$ and the $t$ statistics guide variable selection; dropping a variable raises adjusted $R^2$ exactly when its $|t| < 1$. Automatic selection makes the final intervals optimistic.
- Intervals for a mean response and for one new observation answer different questions; the latter is far wider and never shrinks to zero.
- Intervals describe statistical uncertainty only. They do not cure extrapolation, omitted variables or causal confusion.

On the brewing data, malt and advertising explain nearly 88% of the variation in sales, with intervals of about \$1.17 to \$1.63 million per pound of malt and about \$400 to \$589 thousand per \$10,000 of advertising; hops, bitterness and investment add nothing detectable.

## Sources

- MIT OpenCourseWare, 15.060 Data, Models, and Decisions (Fall 2014), Georgia Perakis, Cynthia Rudin et al. Course page: https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/
- Homework 4: Regression II (optional and cancelled; tasks: Exercise 6.6 of the DMD textbook and two reading cases). Exercises in this chapter are our own and are inspired by, not copied from, that assignment.
- Homework 4: Hubbard Brewing Company Spreadsheet (50 beers; the data table in Section 6.3).
- Homework 3: EXEC-PAY Spreadsheet (43 companies; used in Section 6.8; the regression there is our own computation).
- Supplementary, not stated in the retained course files: the covariance formula $\sigma^2(X^{\mathsf T}X)^{-1}$ (derived above), the $t$ distribution of standardized coefficients, the variance inflation identity, the partial-$F$ identity and the prediction-interval formulas are standard regression theory, included to explain what the software prints. The seeded simulation in Section 6.2 is the author's.
- The statement of DMD Exercise 6.6 and the texts of the OILPLUS and Executive Compensation cases are not in the retained materials.
