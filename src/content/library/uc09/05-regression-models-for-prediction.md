## 5.1 Predicting a number from several clues

A company's board must decide what to pay a new chief executive. A café manager must decide how many crumpets to bake at noon, knowing that unsold ones are wasted and missing ones disappoint customers. In both cases the quantity of interest (a salary, an afternoon's sales) is not known yet, but *other* quantities that are related to it can be observed today: how long the executive has held the job, how the company's shares did last year, how warm it is outside, how many students parked on campus.

Regression is the standard tool for turning such clues into a number. You gather past cases in which both the clues and the outcome are known, fit a formula that links them, and then feed the formula the clues of a new case. This chapter follows the first regression assignment of MIT 15.060 *Data, Models, and Decisions* (Homework 3, Fall 2014), which asks the same three questions about two data sets: what is the equation, how well does it fit, and what does it predict. For the executive-pay data it also asks how large the model's typical error is. One more question is just as important and is the last one the assignment asks about the executive-pay data: is there anything about the model that should make us trust it less?

Two examples carry the chapter.

- **EXEC-PAY.** The spreadsheet gives, for 43 publicly traded companies, the chief executive's annual compensation in thousands of dollars, the number of years the executive has been in the position, the percentage change in the company's stock price over the previous year, and the percentage change in its sales over the previous year. The task is to predict compensation from the other three columns.
- **The Sloan Café crumpets.** Jill Preisig wants to predict afternoon crumpet sales from five daily quantities (students parked, noon temperature, croissants sold at breakfast, crumpets sold the previous afternoon, and the number of Core-class cases due that day) in order to run the baking more efficiently. The course supplies a printed regression output for her model. That output is a figure in the original PDF and is not present in the text we have, so the numbers in Section 5.9 are **author-created and illustrative**; they have the same layout as real output but are not Jill's results.

We build the method from the ground up. Section 5.2 derives the line of best fit for one explanatory variable, Section 5.3 extends the derivation to several, and the remaining sections learn to read and question the output.

## 5.2 One explanatory variable: the line of least squares

### The problem a line solves

Suppose you have $n$ cases, and for case $i$ you know an explanatory number $x_i$ and the outcome $y_i$. You want a rule that, given a *new* $x$, returns a sensible guess for $y$. The simplest rule that can respond to $x$ is a straight line, $\hat y = a + b\,x$. The hat on $\hat y$ is a convention: it marks a value *predicted* by the model, as opposed to $y$, which was *observed*.

A line is never exact. For every case the **residual** is what the line missed:

$$
e_i = y_i - \hat y_i = y_i - a - b\,x_i .
$$

A positive residual means the case came out higher than the line predicted. Many lines are plausible, so we need a rule for choosing $a$ and $b$.

### Why squares

Adding up the residuals does not work as a measure of misfit, because positive and negative residuals cancel: a line that is far too high for half the cases and far too low for the other half can have total residual zero. Adding absolute values $|e_i|$ works but leads to awkward mathematics. The standard choice is the **sum of squared errors**

$$
\mathrm{SSE}(a, b) = \sum_{i=1}^{n} e_i^2 = \sum_{i=1}^{n} \big(y_i - a - b\,x_i\big)^2 .
$$

Squaring makes every term non-negative, punishes large misses more than small ones, and gives a smooth function of $a$ and $b$ that calculus can minimise. The minimising line is the **least-squares line**, and the course's regression software computes exactly this.

### Deriving the line

Write $\bar x$ and $\bar y$ for the averages of the $x_i$ and $y_i$. We assume the $x_i$ are not all equal (if they were, the data would say nothing about a slope). The function $\mathrm{SSE}(a,b)$ is a sum of squares of expressions that are linear in $a$ and $b$, so it is a bowl-shaped surface that opens upwards. The lowest point of such a bowl is where it is flat in every direction, that is, where both partial derivatives vanish. Below we find that these two conditions have exactly one solution, so that solution is the minimum. Differentiating each term with the chain rule:

$$
\frac{\partial\,\mathrm{SSE}}{\partial a} = -2\sum_i (y_i - a - b x_i) = 0, \qquad
\frac{\partial\,\mathrm{SSE}}{\partial b} = -2\sum_i x_i\,(y_i - a - b x_i) = 0 .
$$

The first condition says $\sum_i e_i = 0$: the residuals of the best line add up to zero. Dividing it by $n$ gives $\bar y - a - b\bar x = 0$, that is

$$
a = \bar y - b\,\bar x . \tag{1}
$$

So the least-squares line passes through the point of averages $(\bar x, \bar y)$. Now substitute (1) into the residual: $e_i = (y_i - \bar y) - b\,(x_i - \bar x)$. For the second condition we use a small trick. Because $\sum_i e_i = 0$, we may subtract $\bar x$ from $x_i$ without changing the sum: $\sum_i x_i e_i = \sum_i (x_i - \bar x) e_i + \bar x\sum_i e_i = \sum_i (x_i - \bar x) e_i$. The second condition therefore reads

$$
\sum_i (x_i - \bar x)\big[(y_i - \bar y) - b\,(x_i - \bar x)\big] = 0 .
$$

Expanding and solving for $b$:

$$
b = \frac{\sum_i (x_i - \bar x)(y_i - \bar y)}{\sum_i (x_i - \bar x)^2} = \frac{S_{xy}}{S_{xx}} . \tag{2}
$$

The division is allowed because $S_{xx} > 0$ when the $x_i$ are not all equal. The numerator $S_{xy}$ is $n-1$ times the sample covariance (computed with divisor $n-1$), and the denominator $S_{xx}$ is $n-1$ times the sample variance of $x$. So the slope is "covariance over variance", a ratio you can read off a table of averages. Equations (1) and (2) are the whole simple regression.

> **Worked example 5.1: a five-point line by hand**
>
> Take $x = 1, 2, 3, 4, 5$ and $y = 2, 3, 5, 4, 6$. The averages are $\bar x = 3$ and $\bar y = 4$. The deviations are $x_i - \bar x = -2, -1, 0, 1, 2$ and $y_i - \bar y = -2, -1, 1, 0, 2$.
>
> $S_{xy} = (-2)(-2) + (-1)(-1) + 0\cdot 1 + 1\cdot 0 + 2\cdot 2 = 4 + 1 + 0 + 0 + 4 = 9$ and $S_{xx} = 4 + 1 + 0 + 1 + 4 = 10$.
>
> So $b = 9/10 = 0.9$ and $a = 4 - 0.9\cdot 3 = 1.3$. The line is $\hat y = 1.3 + 0.9\,x$.
>
> Fitted values: $2.2,\ 3.1,\ 4.0,\ 4.9,\ 5.8$. Residuals: $-0.2,\ -0.1,\ 1.0,\ -0.9,\ 0.2$. Check: they sum to $-0.2 - 0.1 + 1.0 - 0.9 + 0.2 = 0$, as the derivation promised. $\mathrm{SSE} = 0.04 + 0.01 + 1 + 0.81 + 0.04 = 1.90$.
>
> Is this really the minimum? Try the plausible-looking line $\hat y = 1 + x$, whose residuals are $0, 0, 1, -1, 0$ and whose $\mathrm{SSE} = 2$. That is larger than 1.90, as it must be.

The figure below draws this example. The vertical segments are the residuals; least squares is the line that makes the total area of the squares built on those segments smallest.

<!-- visual:f5-1 -->

Now try to beat the optimum yourself. In the experiment below you control the intercept and slope; the readout shows the sum of squared errors and the share of variation explained, and a button snaps to the least-squares values.

<!-- visual:i5-1 -->

### What the line cannot promise

The derivation used no assumption about the *shape* of the data: you can fit a least-squares line to any scatter. Whether the line is a good description is a separate question, answered by the diagnostics in Sections 5.6 to 5.10. Also, $b$ describes an *association* in the data. It does not say that changing $x$ would change $y$ by $b$ units.

## 5.3 Several explanatory variables

### Why one variable is not enough

In EXEC-PAY, the number of years in the job already explains much of the variation in pay, but share-price performance may add information, and so may sales growth. With $k$ explanatory variables $x_1, \dots, x_k$ the **multiple linear regression model** for case $i$ is

$$
y_i = \beta_0 + \beta_1 x_{i1} + \beta_2 x_{i2} + \cdots + \beta_k x_{ik} + \varepsilon_i .
$$

Here $\beta_0$ is the **intercept**, $\beta_j$ is the **coefficient** of variable $j$, and $\varepsilon_i$ is a random **error term** that stands for everything the model leaves out. The $\beta$'s are unknown properties of the process that generated the data. The least-squares **estimates** are written $b_0, b_1, \dots, b_k$ (or with hats), and the fitted equation is

$$
\hat y = b_0 + b_1 x_1 + b_2 x_2 + \cdots + b_k x_k .
$$

"Specifying and running" a regression means choosing the outcome $y$, choosing which columns are the explanatory ("independent") variables, and asking the software for the $b$'s. In a spreadsheet this is the Data Analysis regression tool, with the outcome column as the $Y$ range and the explanatory columns as one adjacent $X$ range. The software handles the algebra below.

### The normal equations

Collect the data in matrices. Let $\mathbf{y}$ be the column of $n$ outcomes, and let $X$ be the $n$ by $(k+1)$ matrix whose first column is all ones (for the intercept) and whose column $j+1$ holds the values of variable $j$. With $\mathbf{b} = (b_0, \dots, b_k)$ the fitted values are $\hat{\mathbf{y}} = X\mathbf{b}$ and the residual vector is $\mathbf{e} = \mathbf{y} - X\mathbf{b}$. The sum of squared errors is $\mathrm{SSE} = \mathbf{e}^{\mathsf T}\mathbf{e}$.

Setting the derivative of $\mathrm{SSE}$ with respect to each $b_j$ to zero gives, exactly as in the one-variable case, one equation per coefficient: $\sum_i x_{ij} e_i = 0$ for each column $j$ of $X$ (the intercept column is all ones, so its equation is $\sum_i e_i = 0$). In matrix form:

$$
X^{\mathsf T}\mathbf{e} = \mathbf{0}, \qquad\text{that is}\qquad X^{\mathsf T}X\,\mathbf{b} = X^{\mathsf T}\mathbf{y} . \tag{3}
$$

These are the **normal equations**. "Normal" here means perpendicular: the residual vector is perpendicular to every column of $X$. When $X^{\mathsf T}X$ is invertible, $\mathbf{b} = (X^{\mathsf T}X)^{-1}X^{\mathsf T}\mathbf{y}$. It is not invertible if one explanatory column is an exact linear combination of the others; software then refuses to fit or drops a variable. With one variable, (3) reduces to equations (1) and (2).

> **Worked example 5.2: two explanatory variables, solved by hand**
>
> Six cases: $(x_1, x_2, y) = (1,2,5),\ (2,1,7),\ (3,4,11),\ (4,3,11),\ (5,6,17),\ (6,5,19)$.
>
> The averages are $\bar x_1 = \bar x_2 = 3.5$ and $\bar y = 70/6 = 35/3$. Centre every variable at its average. The intercept equation $\sum_i e_i = 0$ gives $b_0 = \bar y - b_1\bar x_1 - b_2\bar x_2$ (the plane passes through the point of averages, exactly as the line did), so each residual becomes $e_i = (y_i - \bar y) - b_1(x_{i1} - \bar x_1) - b_2(x_{i2} - \bar x_2)$. Using the same trick as in Section 5.2, the conditions $\sum_i x_{ij} e_i = 0$ become $\sum_i (x_{ij} - \bar x_j) e_i = 0$ for $j = 1, 2$. Written out, these are $S_{11}b_1 + S_{12}b_2 = S_{1y}$ and $S_{12}b_1 + S_{22}b_2 = S_{2y}$, where the sums are over centred values:
>
> $S_{11} = \sum (x_1 - 3.5)^2 = 17.5$, $S_{22} = 17.5$, $S_{12} = \sum (x_1 - 3.5)(x_2 - 3.5) = 14.5$, $S_{1y} = 50$, $S_{2y} = 46$.
>
> The two normal equations are $17.5\,b_1 + 14.5\,b_2 = 50$ and $14.5\,b_1 + 17.5\,b_2 = 46$. Adding them: $32(b_1 + b_2) = 96$, so $b_1 + b_2 = 3$. Subtracting: $3(b_1 - b_2) = 4$, so $b_1 - b_2 = 4/3$. Hence $b_1 = 13/6 \approx 2.167$ and $b_2 = 5/6 \approx 0.833$. The intercept is $b_0 = \bar y - b_1\bar x_1 - b_2\bar x_2 = 35/3 - 3.5\,(b_1 + b_2) = 35/3 - 3.5\cdot 3 = 7/6 \approx 1.167$.
>
> Fitted equation: $\hat y = 7/6 + (13/6)\,x_1 + (5/6)\,x_2$. Residuals: $0,\ 2/3,\ 0,\ -4/3,\ 0,\ 2/3$, which sum to zero and are orthogonal to both $x_1$ and $x_2$. Then $\mathrm{SSE} = 8/3 \approx 2.667$.
>
> Compare with fitting $y$ on $x_1$ alone: the slope is $20/7 \approx 2.857$, not $2.167$. The coefficient of $x_1$ changed because $x_2$ moves together with $x_1$ (their correlation is about $0.83$).

### "Holding the others fixed"

Look at the fitted equation of Example 5.2. Increase $x_1$ by one unit while keeping $x_2$ unchanged: $\hat y$ rises by $b_1$. So each coefficient is the predicted change in $y$ per unit change of *its own* variable **with all the other variables held at fixed values**. That is a statement about the fitted plane, and it is why a coefficient in a multiple regression generally differs from the slope you would get by regressing on that variable alone: the simple slope also absorbs the effect of whatever else moves with it. When explanatory variables are strongly correlated with each other, "holding the others fixed" may describe a combination that hardly occurs in the data (Section 5.10).

## 5.4 The EXEC-PAY data and its regression

### The data

The spreadsheet has 43 rows. Summary statistics, with compensation in thousands of dollars and the other two variables in percent:

| Variable | Mean | Std. dev. | Min | Max |
|---|---|---|---|---|
| Compensation | 1392.7 | 857.7 | 203 | 3067 |
| Years in position | 5.47 | 3.10 | 0 | 11 |
| Stock-price change (%) | 24.4 | 31.8 | -24 | 109 |
| Sales change (%) | 13.5 | 48.8 | -73 | 122 |

Five companies report 0 years in the position (new executives); they all have compensation between 203 and 308. The strongest raw relationship is between compensation and years, with correlation $0.888$. Stock-price change has correlation $0.772$ with pay, and sales change only $0.162$. Notice also that years and stock-price change are themselves correlated, $0.703$. The figure shows compensation against years, together with the line fitted on years alone.

<!-- visual:f5-2 -->

### Running the regression

We set the outcome to compensation and use all three other columns as explanatory variables, so $n = 43$ and $k = 3$. The least-squares computation (solving the normal equations (3); we verified it with an independent linear-algebra routine) gives

| Quantity | Value |
|---|---|
| Intercept $b_0$ | 162.89 |
| Years in position, $b_1$ | 189.80 |
| Stock-price change, $b_2$ | 7.729 |
| Sales change, $b_3$ | 0.2641 |
| Sum of squares, total (SST) | 30,897,331 |
| Sum of squares, residual (SSE) | 5,178,234 |
| Sum of squares, regression (SSR) | 25,719,097 |
| $R^2$ | 0.8324 |
| Standard error $s$ | 364.38 |
| Observations | 43 |

These are our own computations from the 43 rows of the spreadsheet; the course PDF contains only the data and the questions. The next five sections extract meaning from each line of this table.

## 5.5 Reading the fitted equation

Writing the coefficients in order gives the **regression equation**:

$$
\widehat{\text{Compensation}} = 162.89 + 189.80\,(\text{Years}) + 7.729\,(\text{Stock change}) + 0.2641\,(\text{Sales change}),
$$

with compensation in thousands of dollars and the two changes in percentage points. Each piece has a reading and a unit.

- **Intercept, 162.89.** The predicted pay, in thousands of dollars, for a case with all three explanatory values equal to zero: a brand-new executive, flat share price, flat sales. It is a mathematical anchor of the plane. Each of the three zeros lies inside its observed range (five firms have 0 years), so the number is not wildly out of place. But no firm has this exact combination: the five new executives all had falling share prices ($-11\%$ to $-18\%$). Treat the intercept as a rough anchor rather than a reliable prediction.
- **Years, 189.80.** Holding stock-price change and sales change fixed, each additional year in the position goes with about 189.8 thousand dollars more predicted pay.
- **Stock-price change, 7.729.** Holding years and sales change fixed, each extra percentage point of share-price growth goes with about 7.7 thousand dollars more predicted pay. A 10-point difference is about 77 thousand.
- **Sales change, 0.2641.** Holding the others fixed, one more percentage point of sales growth goes with about 0.26 thousand, that is about 264 dollars. With sales changes ranging over almost 200 points, this variable moves the prediction by at most about 52 thousand across its whole range, small next to a standard error of 364 thousand.

Compare with the simple regressions. Regressing pay on years alone gives slope $246.07$; on stock-price change alone, $20.83$; on sales change alone, $2.84$. The multiple-regression coefficients $189.80$, $7.729$ and $0.264$ are all smaller. The reason is the overlap seen in Section 5.4: executives with long tenure tend to be at firms whose stocks did well (correlation $0.703$), so each simple slope credits one variable with part of the effect of another. The multiple regression splits the credit.

## 5.6 R-squared: how much variation is explained, and is that high or low?

### The problem

Fitting any equation produces numbers, but we need a gauge for quality. The natural question: how much of the up-and-down variation in compensation across firms does the model account for? To make this precise we need a measure of total variation to compare with.

### Definition

The **total sum of squares** is the variation of $y$ around its own mean, the misfit of the most naive model that ignores all explanatory variables and predicts $\bar y$ for everybody:

$$
\mathrm{SST} = \sum_i (y_i - \bar y)^2 .
$$

The **residual sum of squares** is $\mathrm{SSE} = \sum_i (y_i - \hat y_i)^2$, the misfit left after the regression. The **regression sum of squares** is $\mathrm{SSR} = \sum_i (\hat y_i - \bar y)^2$, the variation of the fitted values. The key identity is

$$
\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}. \tag{4}
$$

**Proof.** Write $y_i - \bar y = (\hat y_i - \bar y) + e_i$ and square the sum over $i$:

$$
\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE} + 2\sum_i (\hat y_i - \bar y)\,e_i .
$$

The cross term is zero. Indeed $\hat y_i - \bar y = b_1 (x_{i1} - \bar x_1) + \cdots + b_k (x_{ik} - \bar x_k)$ (the intercept equation (3) forces the fitted plane through the point of averages), so $\sum_i (\hat y_i - \bar y) e_i = \sum_j b_j \sum_i (x_{ij} - \bar x_j) e_i$. Each inner sum is $\sum_i x_{ij} e_i - \bar x_j \sum_i e_i = 0 - 0$, by the normal equations. $\blacksquare$

Check on Example 5.1: $\mathrm{SST} = 10$, $\mathrm{SSE} = 1.9$, so $\mathrm{SSR}$ should be $8.1$; directly, $(2.2-4)^2 + (3.1-4)^2 + 0 + (4.9-4)^2 + (5.8-4)^2 = 3.24 + 0.81 + 0 + 0.81 + 3.24 = 8.1$. ✓.

**$R^2$** is the share of total variation that the regression explains:

$$
R^2 = \frac{\mathrm{SSR}}{\mathrm{SST}} = 1 - \frac{\mathrm{SSE}}{\mathrm{SST}} . \tag{5}
$$

By (4) it lies between 0 (the model is no better than predicting the average) and 1 (every residual is zero). In Example 5.1, $R^2 = 8.1/10 = 0.81$; this equals the square of the correlation between $x$ and $y$ ($0.9$ is the correlation here), and it also equals the square of the correlation between $y$ and the fitted values $\hat y$, which is the form that carries over to any number of explanatory variables (for a model with an intercept; we state this without proof).

### Exec-pay

$$
R^2 = 1 - \frac{5{,}178{,}234}{30{,}897{,}331} = 1 - 0.1676 = 0.8324 .
$$

The model accounts for about 83% of the variation in compensation across the 43 firms.

### Is 0.83 low or high?

The assignment asks for an opinion, and the honest answer is that there is no universal threshold. Three considerations help.

1. **What is being predicted.** Explaining 83% of the variation in executive pay from three public numbers is high by the standards of data on people and firms, where much is driven by factors nobody records. For a physical measurement of a controlled experiment, 0.83 might be disappointing.
2. **What is a baseline.** Years alone gives $R^2 = 0.7892$. The full model's 0.8324 is only 0.043 higher. Dropping sales change and keeping years and stock gives $0.8322$; adding sales change back raises $R^2$ by about $0.0002$.
3. **What the decision needs.** $R^2$ is a ratio; it does not say how big the errors are in dollars. That is the job of the standard error, next.

> **Warning: $R^2$ never goes down when you add a variable.** Adding a column to $X$ enlarges the family of planes over which $\mathrm{SSE}$ is minimised (the new coefficient can always be set to zero), so $\mathrm{SSE}$ cannot rise and $R^2$ cannot fall. A large $R^2$ can therefore be bought by throwing in variables. Many programs also print an *adjusted* $R^2$, $1 - \frac{\mathrm{SSE}/(n-k-1)}{\mathrm{SST}/(n-1)}$, which penalises extra variables; for EXEC-PAY it is $0.8195$. (This adjusted measure is standard supplementary material, not something the Homework 3 text asks for.)

## 5.7 The standard error of the regression

### The problem

Suppose the model predicts 1,564 thousand dollars for some executive. Would you be surprised if the actual pay were 1,700? 2,500? You need a typical size of the miss.

### Definition

The **standard error of the regression** is

$$
s = \sqrt{\frac{\mathrm{SSE}}{n - k - 1}} . \tag{6}
$$

It is the root-mean-square residual, with a correction in the denominator, and it has the same units as $y$ (thousands of dollars here). Roughly, it is the typical distance between an observed outcome and the fitted plane. Many outputs call it "Standard Error" in the regression-statistics block; do not confuse it with the standard errors of individual coefficients that appear next to the coefficient estimates (Chapter 6).

**Why $n - k - 1$?** The residuals are not free: the $k+1$ normal equations (3) force $k+1$ linear relationships among them. Only $n - k - 1$ of them can vary independently, and this number is called the **degrees of freedom**. Two checks that it is the right divisor. First, with $k = 0$ (no explanatory variables, the model is just $\hat y = \bar y$) formula (6) becomes $\sqrt{\sum(y_i - \bar y)^2/(n-1)}$, the ordinary sample standard deviation. Second, if $n = k + 1$ (and $X^{\mathsf T}X$ is invertible) the plane can pass through every point, so $\mathrm{SSE} = 0$; dividing by $n$ would announce a typical error of zero, which says nothing about future cases, whereas the denominator $n - k - 1 = 0$ correctly signals that the data contain no information about the error size. (That dividing by $n-k-1$ makes $s^2$ an unbiased estimate of the error variance is a standard theorem that we state without proof.)

### Exec-pay

$$
s = \sqrt{\frac{5{,}178{,}234}{43 - 3 - 1}} = \sqrt{132{,}775.2} = 364.38 .
$$

The typical miss is about 364 thousand dollars. Compare with the spread of pay itself: the standard deviation of compensation is 857.7. The regression shrinks the typical uncertainty from about 858 to about 364, a bit more than half, even though it explains 83% of the *squared* variation. (Variation is measured in squares, uncertainty in plain units; $\sqrt{1 - R^2} \approx 0.41$ is the rough ratio, and the degrees-of-freedom correction pushes it up to $364.38/857.70 = 0.42$.)

### A rule of thumb for the range of the miss

If the residuals are roughly bell-shaped around zero, about 68% should fall within $\pm s$ and about 95% within $\pm 2s$ of the fitted value. This is a rough guide; it ignores uncertainty in the estimated coefficients, which Chapter 6 handles formally. In EXEC-PAY, 35 of 43 residuals (81%) fall within $\pm 364$, and 41 of 43 (95%) within $\pm 729$. The rule works at 2 standard errors, and the middle is more crowded than a bell curve would suggest.

## 5.8 Making a prediction

To predict, substitute the explanatory values into the fitted equation. The assignment asks for a CEO who has been with her company for 6 years, whose company's stock price rose 34% last year and whose sales fell 3% (so the value entered is $-3$).

> **Worked example 5.3: predicted compensation**
>
> $\hat y = 162.89 + 189.80\cdot 6 + 7.729\cdot 34 + 0.2641\cdot(-3)$
>
> $= 162.89 + 1138.800 + 262.786 - 0.792 = 1563.684 \approx 1563.68$.
>
> (The unrounded coefficients give $1563.70$ thousand dollars; the difference of $0.02$ is caused only by rounding the coefficients. We use $1563.70$ from here on.) The predicted compensation is about **1.56 million dollars**.
>
> With the rule of thumb of Section 5.7, a likely range is $1563.7 \pm 2(364.4)$, that is roughly 835 to 2292 thousand dollars. The sales-decline term subtracts less than a thousand dollars: the contribution of sales change is negligible here.

Two checks before trusting a prediction. **Is the new case inside the data?** Here 6 years (data range 0 to 11), 34% (range $-24$ to $109$) and $-3\%$ (range $-73$ to $122$) are all well inside, and inside the bulk of the data. Predicting outside the observed ranges is **extrapolation**, which assumes that the linear relationship continues where we have no evidence. **Is the answer plausible?** Pay below zero would not be.

The experiment below lets you move the three inputs and see the prediction, its rough two-standard-error range, and a warning when an input leaves the observed range.

<!-- visual:i5-2 -->

A fitted equation gives a **point prediction**, a single best guess for an individual case. The range quoted above is only a rule-of-thumb band for where an individual outcome may fall; formal prediction and confidence intervals belong to the next chapter.

## 5.9 The Sloan Café crumpets: reading a regression output

### The problem

Jill Preisig's model has five explanatory variables, and the course hands you the software output rather than the raw data. Everything the assignment asks (equation, $R^2$, prediction) must therefore be *read off* a table. This is the most common situation in practice: someone else ran the regression, and you must interpret the printout.

### The layout of a typical output

Spreadsheet regression tools print three blocks: a block of **regression statistics** (Multiple R, R Square, Adjusted R Square, Standard Error, Observations), an **ANOVA** block (degrees of freedom and sums of squares for regression and residual), and a **coefficients** block (one row for the intercept and one per variable). The equation comes from the coefficients block; $R^2$ is printed as "R Square"; the standard error of the regression is "Standard Error" in the first block.

> **Beyond the course: an illustrative output.** The original output for Jill's model is not in our retained text, so we invent one with the same layout. Every number below is made up for teaching; none of it is Jill's result.

| Regression statistics | |
|---|---|
| Multiple R | 0.8000 |
| R Square | 0.6400 |
| Adjusted R Square | 0.6067 |
| Standard Error | 7.746 |
| Observations | 60 |

| ANOVA | df | SS | MS |
|---|---|---|---|
| Regression | 5 | 5760 | 1152 |
| Residual | 54 | 3240 | 60 |
| Total | 59 | 9000 | |

| Coefficients | Value |
|---|---|
| Intercept | 12.00 |
| Students parked | 0.35 |
| Noon temperature (F) | -0.20 |
| Croissants sold at breakfast | 0.55 |
| Crumpets sold yesterday | 0.30 |
| Cases due today | 4.00 |

### Reading it

**Equation (question a).** The coefficient column is the equation:

$$
\widehat{\text{Crumpets}} = 12.00 + 0.35\,(\text{Parked}) - 0.20\,(\text{Temp}) + 0.55\,(\text{Croissants}) + 0.30\,(\text{Yesterday}) + 4.00\,(\text{Cases}).
$$

The temperature coefficient is negative: with the other four held fixed, a warmer noon goes with fewer predicted crumpets (2 fewer per 10 degrees Fahrenheit). That is a statement about the *fitted plane*, not a proven reason why people buy fewer crumpets on warm days.

**$R^2$ (question b).** "R Square" is 0.64, so the model explains 64% of the variation in daily crumpet sales. Multiple R is $\sqrt{0.64} = 0.8$, the correlation between actual and fitted sales. Cross-check with the ANOVA block: $\mathrm{SSR}/\mathrm{SST} = 5760/9000 = 0.64$, and $\mathrm{SSE} = 3240$ with $n - k - 1 = 60 - 5 - 1 = 54$ degrees of freedom gives $\mathrm{MS}_{\text{resid}} = 3240/54 = 60$ and a standard error $\sqrt{60} = 7.746$. Is 0.64 low or high? For the daily sales of a campus café, where the weather, the exam schedule and chance all play a role, it is respectable. It also means 36% of the variation is not captured, and the standard error says what that costs in crumpets: a typical miss of about 7.7. Whether that is "good enough" depends on the cost of baking too many against baking too few, a business judgement that the number alone cannot make.

> **Worked example 5.4: the course's prediction question, on the illustrative output**
>
> The question: 40 students parked, 65 degrees Fahrenheit, 40 croissants sold at breakfast, 10 crumpets sold yesterday, one case due.
>
> $\hat y = 12.00 + 0.35(40) - 0.20(65) + 0.55(40) + 0.30(10) + 4.00(1)$
>
> $= 12.00 + 14.00 - 13.00 + 22.00 + 3.00 + 4.00 = 42.00$.
>
> So the illustrative model predicts 42 crumpets. A rough range is $42 \pm 2(7.746)$, from 26.5 to 57.5. With the real output from the PDF, the same six lines of arithmetic produce Jill's real answer.

### Why this is a forecasting tool

A prediction is only useful if it is acted upon. Jill's purpose in the course's wording is to improve the efficiency of the baking operation: the forecast sets the amount to bake. The range of plausible misses then matters as much as the point prediction: baking exactly 42 will leave customers disappointed on many days (when actual demand is higher), while baking 58 would mean about 16 leftovers on a day when demand matches the forecast. How to weigh these costs is the subject of the decision-analysis chapters of this book; regression supplies the forecast and the size of its uncertainty.

One more feature of her model is worth noticing: one explanatory variable, "crumpets sold the previous afternoon", is itself a past value of the outcome. That is legitimate for forecasting, because yesterday's sales are known at noon today. It would not be legitimate to include a variable that is only known after the outcome (for example, total café revenue for the day).

## 5.10 Questioning the model: what should reduce your confidence?

Part (f) of the assignment asks whether anything about the regression "might make you less confident about the validity of the model". The course does not give a checklist; here are the things the EXEC-PAY output actually shows, with the numbers.

**1. A variable that does almost nothing.** Sales change has coefficient 0.264 against a standard error (of that coefficient) of 1.195, giving a ratio of 0.22. Chapter 6 formalises this ratio. For now, note what happens if we drop the variable and refit on years and stock change alone. $R^2$ changes from 0.8324 to 0.8322. The prediction for Example 5.3 changes from 1563.7 to 1569.1, by about 5 thousand dollars. That is under 1% of the prediction, tiny next to $s = 364$. (The change is larger than the sales term's own $-0.79$ because refitting also shifts the other coefficients slightly.) Once tenure and stock change are taken into account, executive pay in this sample shows no sign of responding to sales growth, which is surprising if the model is meant to describe how firms pay their executives.

**2. Explanatory variables that overlap.** Years in the position and stock-price change are correlated at 0.703. When two variables move together, the data cannot cleanly separate their effects, and coefficients can be unstable: the stock-price coefficient is 20.83 on its own and 7.729 alongside years. Each coefficient's "holding the other fixed" reading is based on few cases in which one is high while the other is low.

**3. Residuals with a pattern.** A good linear model leaves residuals that look like random noise. Averaging the residuals by tenure:

| Years in position | Firms | Mean residual (thousand dollars) |
|---|---|---|
| 0 | 5 | +198 |
| 1 to 3 | 5 | -82 |
| 4 to 5 | 11 | -208 |
| 6 to 8 | 17 | +150 |
| 9 to 11 | 5 | -168 |

The sign pattern plus, minus, minus, plus, minus suggests that the straight-line assumption is wrong somewhere: the mid-career firms are paid less than the model predicts, the 6-to-8-year group more. The residuals average exactly zero over all 43 firms, because the normal equations force $\sum_i e_i = 0$. Within the tenure groups they do not average zero; the positive and negative group averages simply cancel.

**4. A few firms that the model badly misses.** Company 4 has a residual of about $+1{,}133$ and company 23 of about $+1{,}176$ thousand dollars, which are $3.1$ and $3.2$ standard errors. If the errors were bell-shaped, a miss beyond 3.1 standard errors (in either direction) would have probability about 0.002. So we would expect about $43 \times 0.002 \approx 0.08$ such firms among 43, yet we observe two. (Even the cut-off of exactly 3 standard errors has probability only $0.0027$, about $0.12$ firms expected.) The two firms may be recording errors, special cases (a retention bonus, say), or evidence of a missing variable (company size, industry). They deserve a look, not an automatic deletion.

**5. Predictions that make no sense.** The model is linear, so it has no floor. At years $=0$, stock change $-40\%$ and sales change $-80\%$ the equation gives $-167$ thousand dollars: negative pay. That combination lies outside the data (stock change goes down to $-24$ only), which makes it an extrapolation, but it shows that the equation cannot be taken literally outside the range.

**6. A small sample and a single year.** 43 firms is a modest sample for estimating four coefficients (it leaves 39 degrees of freedom), and the data are one snapshot of a particular year; we know nothing about how they were chosen. The regression describes association in this sample; whether it generalises to other firms or years is a separate judgement.

**7. Association is not cause.** The model says that executives with longer tenure are paid more. It does not say that adding a year to someone's tenure would raise her pay by 189.8 thousand dollars.

The two figures below show the evidence graphically: actual against fitted pay, and the residuals plotted against tenure.

<!-- visual:f5-3 -->

<!-- visual:f5-4 -->

None of these points proves the model useless. Together they say: use it as a rough, descriptive predictor inside the observed range; do not read its coefficients as laws; and expect Chapter 6's tools (confidence intervals, tests, model-building) to refine the picture.

## 5.11 Exercises

1. **(Concept)** In the EXEC-PAY equation, explain in one sentence each what the numbers 189.80 and 7.729 mean, including units and the phrase "holding the others fixed". Why would it be wrong to say that giving an executive one more year in the post *causes* a 189.8 thousand dollar raise?
2. **(Computation)** Fit a least-squares line to $x = 1, 2, 3, 4$ and $y = 3, 5, 4, 8$. Give $b$, $a$, the residuals, SSE, SST, $R^2$ and the standard error $s$.
3. **(Computation)** A regression with $n = 25$ cases and $k = 4$ explanatory variables has $\mathrm{SST} = 2400$ and $\mathrm{SSE} = 600$. Find $\mathrm{SSR}$, $R^2$, the standard error and the adjusted $R^2$.
4. **(Computation)** Using the EXEC-PAY equation with unrounded coefficients $b_0 = 162.895$, $b_1 = 189.803$, $b_2 = 7.7289$, $b_3 = 0.26414$, predict the pay of an executive with 9 years in the post, a 20% stock-price rise and a 10% sales rise, and give the rough two-standard-error range ($s = 364.38$).
5. **(Computation)** With the illustrative café output of Section 5.9, predict crumpet sales for a cold day: 30 students parked, 30 degrees Fahrenheit, 20 croissants sold, 25 crumpets sold yesterday, three cases due. By how much does the prediction change if the temperature is 40 degrees instead, everything else fixed?
6. **(Computation)** A café regression with $n = 60$ and $k = 5$ reports $R^2 = 0.64$ and a standard error of $7.746$. Work backwards to find $\mathrm{SSE}$, $\mathrm{SST}$ and $\mathrm{SSR}$.
7. **(Computation)** For the fitted plane of Example 5.2 verify that the residuals sum to zero and are orthogonal to both $x_1$ and $x_2$, and compute $\mathrm{SST}$, $\mathrm{SSR}$ and $R^2$.
8. **(Concept)** Using the EXEC-PAY equation, compute the prediction for (a) 20 years, a 150% stock rise, a 90% sales fall; (b) 0 years, a 40% stock fall, an 80% sales fall. Compare with the data ranges and say what each answer shows.
9. **(Computation)** Compute the standardized residuals (residual divided by $s$) of companies 4 and 23, whose residuals are $1132.54$ and $1176.26$. If residuals were exactly normal, what would be the probability of a miss that large in either direction, and how many such firms are expected among 43?
10. **(Concept)** Study the table of mean residuals by tenure in Section 5.10. What does the pattern suggest about the model, and what simple change might you try?
11. **(Application)** Using the illustrative café output, give the rough range for a day with predicted sales of 42. Jill bakes 58 crumpets. How many are left over if sales equal the point prediction, and on what fraction of days would you roughly expect sales to be at or above 58 under the 2-standard-error rule?
12. **(Concept)** True or false, with a reason: (a) An $R^2$ of 0.95 proves that the model will predict new cases accurately. (b) If you add a variable and $R^2$ rises slightly, the variable is useful. (c) The standard error of the regression has the units of the outcome. (d) A coefficient of 0 on a variable means the variable and the outcome are unrelated.
13. **(Concept)** In Example 5.2 the slope on $x_1$ is $13/6$ (about 2.17) when $x_2$ is in the model and $20/7$ (about 2.86) when it is not; regressing on $x_2$ alone gives $92/35$ (about 2.63) against $5/6$ (about 0.83) in the full model. Explain the differences using the correlation of $x_1$ and $x_2$.
14. **(Proof)** Prove that in simple regression $R^2 = S_{xy}^2/(S_{xx}S_{yy})$, where $S_{yy} = \mathrm{SST}$, so $R^2$ is the square of the sample correlation of $x$ and $y$. Check with Example 5.1.
15. **(Proof)** Prove that adding an explanatory variable to a regression cannot decrease $R^2$. When is the increase exactly zero?
16. **(Proof)** (a) Show that for $k = 0$ the formula $s^2 = \mathrm{SSE}/(n-k-1)$ is the sample variance. (b) Show that with $n = 2$ and one explanatory variable ($x_1 \ne x_2$) the least-squares line passes through both points, so $\mathrm{SSE} = 0$ and the denominator $n - k - 1$ is $0$.

### Solutions

> **Solution 5.1**
>
> The coefficient 189.80: with stock-price change and sales change held fixed, an executive with one more year in the post is predicted to earn about 189.8 thousand dollars more. The coefficient 7.729: with years and sales change held fixed, one more percentage point of share-price growth goes with about 7.73 thousand dollars more predicted pay.
>
> The word "cause" is wrong because the data are an observational snapshot: long-serving executives are also those at firms with other characteristics (seniority, size, past performance) that the model does not contain. The coefficient describes how predictions differ between executives, not what would happen if one executive's tenure were changed.

> **Solution 5.2**
>
> $\bar x = 2.5$, $\bar y = 5$. Deviations of $x$: $-1.5, -0.5, 0.5, 1.5$; of $y$: $-2, 0, -1, 3$. $S_{xy} = 3 + 0 - 0.5 + 4.5 = 7$; $S_{xx} = 2.25 + 0.25 + 0.25 + 2.25 = 5$; so $b = 1.4$ and $a = 5 - 1.4\cdot 2.5 = 1.5$.
>
> Fitted values: $2.9, 4.3, 5.7, 7.1$; residuals: $0.1, 0.7, -1.7, 0.9$ (sum $0$). $\mathrm{SSE} = 0.01 + 0.49 + 2.89 + 0.81 = 4.2$. $\mathrm{SST} = 4 + 0 + 1 + 9 = 14$. $R^2 = 1 - 4.2/14 = 0.7$. $s = \sqrt{4.2/(4 - 1 - 1)} = \sqrt{2.1} = 1.449$.

> **Solution 5.3**
>
> $\mathrm{SSR} = 2400 - 600 = 1800$; $R^2 = 1800/2400 = 0.75$. Degrees of freedom $25 - 4 - 1 = 20$, so $s = \sqrt{600/20} = \sqrt{30} = 5.477$. Adjusted $R^2 = 1 - (600/20)/(2400/24) = 1 - 30/100 = 0.70$.

> **Solution 5.4**
>
> $\hat y = 162.895 + 189.803(9) + 7.7289(20) + 0.26414(10) = 162.895 + 1708.227 + 154.578 + 2.641 = 2028.34$ thousand dollars. Range: $2028.34 \pm 2(364.38) = 2028.34 \pm 728.77$, from about 1299.6 to 2757.1. The inputs are inside the data ranges (9 years within 0 to 11, 20% within $-24$ to 109, 10% within $-73$ to 122), so this is an interpolation.

> **Solution 5.5**
>
> $12 + 0.35(30) - 0.20(30) + 0.55(20) + 0.30(25) + 4(3) = 12 + 10.5 - 6 + 11 + 7.5 + 12 = 47$ crumpets. At 40 degrees the temperature term is $-8$ rather than $-6$, so the prediction falls by $0.20\cdot 10 = 2$, to 45.

> **Solution 5.6**
>
> $s^2 = 7.746^2 = 60$ and $\mathrm{SSE} = s^2(n - k - 1) = 60\cdot 54 = 3240$. From $R^2 = 1 - \mathrm{SSE}/\mathrm{SST}$: $\mathrm{SST} = \mathrm{SSE}/(1 - R^2) = 3240/0.36 = 9000$. $\mathrm{SSR} = 9000 - 3240 = 5760$.

> **Solution 5.7**
>
> Fitted values $\hat y = 7/6 + (13/6)x_1 + (5/6)x_2$: for the six cases, $5,\ 19/3,\ 11,\ 37/3,\ 17,\ 55/3$. Residuals: $0,\ 2/3,\ 0,\ -4/3,\ 0,\ 2/3$. Sum: $0$. $\sum x_1 e = 2(2/3) + 4(-4/3) + 6(2/3) = 4/3 - 16/3 + 12/3 = 0$. $\sum x_2 e = 1(2/3) + 3(-4/3) + 5(2/3) = 2/3 - 12/3 + 10/3 = 0$.
>
> $\mathrm{SST} = \sum(y - 35/3)^2 = 149.33$ (exactly $448/3$), $\mathrm{SSE} = 4/9 + 16/9 + 4/9 = 24/9 = 8/3$, so $\mathrm{SSR} = 448/3 - 8/3 = 440/3 \approx 146.67$ and $R^2 = 55/56 \approx 0.9821$.

> **Solution 5.8**
>
> (a) $162.895 + 189.803(20) + 7.7289(150) + 0.26414(-90) = 162.895 + 3796.06 + 1159.34 - 23.77 = 5094.52$ thousand dollars. All three inputs lie outside the data: 20 years (max 11), a 150% rise (max 109) and a 90% fall (min $-73$). So this is extrapolation. The prediction is far above the best-paid executive in the data, who earns 3,067.
>
> (b) $162.895 + 0 + 7.7289(-40) + 0.26414(-80) = 162.895 - 309.16 - 21.13 = -167.39$: a negative salary, impossible. Both answers show that the linear equation should not be applied outside the range of the data.

> **Solution 5.9**
>
> $1132.54/364.38 = 3.11$ and $1176.26/364.38 = 3.23$. For a normal distribution $P(|Z| > 3.11) \approx 0.0019$ and $P(|Z| > 3.23) \approx 0.0012$, so among 43 firms we expect about $43\cdot 0.0019 = 0.08$ firms as extreme as company 4 and $0.05$ as extreme as company 23. Observing two such firms is very unlikely if the model and normal errors are right; the model is missing something, or the distribution of the errors has heavier tails than a normal.

> **Solution 5.10**
>
> The mean residuals are positive for 0 years, negative for 1 to 5 years, positive for 6 to 8 years, and negative again for 9 to 11. A correct straight-line model would leave residuals that average about zero in every group. The wave suggests curvature in the dependence on tenure: pay grows slowly or not at all in the first years, then faster, then flattens near the top. That shape bends twice. A squared-tenure term can capture only one bend, so a simple first step is to group tenure into categories (0, 1 to 5, 6 to 8, 9 to 11), each with its own coefficient. With only five firms in some groups the evidence is thin, so check that any change actually improves the fit. (Chapter 6 discusses model building.)

> **Solution 5.11**
>
> The rough range is $42 \pm 2(7.746)$, from 26.5 to 57.5. If 58 are baked and sales equal 42, 16 are left over. Under the 2-standard-error rule, about 95% of days fall inside the range, so about 2.5% of days fall above its top; 58 lies just above the top (57.5), so sales reach 58 on roughly 2.5% of days or fewer. Baking at the top of the range therefore almost never runs out, at the price of about 16 unsold on a typical day. A choice in between should come from the costs of leftover versus lost sales.

> **Solution 5.12**
>
> (a) False. $R^2$ measures fit to the cases used; it can be inflated by many variables or by a lucky sample, and says nothing about extrapolation. (b) Not necessarily. $R^2$ never falls when a variable is added, so a tiny rise is the default outcome (sales change in EXEC-PAY adds 0.0002). (c) True: SSE has the units of $y$ squared, and the square root returns to units of $y$. (d) False: the coefficient is the effect *holding the others fixed*; a variable can be related to the outcome through the other variables, or in a non-linear way, while having coefficient near zero.

> **Solution 5.13**
>
> $x_1$ and $x_2$ are strongly correlated (about 0.83): they tend to rise together. Regressing on $x_1$ alone, the slope $20/7$ credits $x_1$ with part of what $x_2$ contributes, because high-$x_1$ cases tend to have high $x_2$ as well; in the full model $x_2$ gets its own share and $b_1$ falls to $13/6$. The same happens to $x_2$: $92/35$ falls to $5/6$. There is an exact identity behind this. Using the centred sums of Example 5.2, the simple slope on $x_1$ equals $b_1 + b_2\,S_{12}/S_{11}$. To see this, divide the first normal equation $S_{11}b_1 + S_{12}b_2 = S_{1y}$ by $S_{11}$, and note that the simple slope is $S_{1y}/S_{11}$ by (2). Here it is $13/6 + (5/6)(14.5/17.5) = 20/7$. The second term is the credit $x_1$ borrows from $x_2$. With positively correlated predictors that both raise $y$, each simple slope is larger than the corresponding multiple-regression coefficient, as in EXEC-PAY. (With predictors of opposite effect, simple slopes can instead be smaller, or even have the wrong sign.)

> **Solution 5.14**
>
> Because $\hat y_i - \bar y = b\,(x_i - \bar x)$, $\mathrm{SSR} = b^2 S_{xx} = (S_{xy}/S_{xx})^2 S_{xx} = S_{xy}^2/S_{xx}$. Dividing by $\mathrm{SST} = S_{yy}$ gives $R^2 = S_{xy}^2/(S_{xx}S_{yy})$, which is $r^2$ with $r = S_{xy}/\sqrt{S_{xx}S_{yy}}$ the sample correlation. Check with Example 5.1: $S_{xy} = 9$, $S_{xx} = 10$, $S_{yy} = 10$: $81/100 = 0.81$. ✓.

> **Solution 5.15**
>
> Let $\mathrm{SSE}_1$ be the minimum of $\mathrm{SSE}$ over all coefficient choices in the smaller model and $\mathrm{SSE}_2$ the minimum in the larger. Any fit of the smaller model is a fit of the larger model with the new coefficient equal to zero, with the same $\mathrm{SSE}$. So the minimum over the larger set cannot exceed that over the smaller one: $\mathrm{SSE}_2 \le \mathrm{SSE}_1$. Since $\mathrm{SST}$ does not depend on the explanatory variables, $R^2 = 1 - \mathrm{SSE}/\mathrm{SST}$ cannot fall. The increase is exactly zero when the smaller model's best coefficients, with the new coefficient set to 0, also satisfy the normal equation of the new column, that is, when the new column is orthogonal to the smaller model's residuals (equivalently, adds no information that the old residuals can use).

> **Solution 5.16**
>
> (a) With $k = 0$ the model is $\hat y = b_0$ and $\mathrm{SSE}(b_0) = \sum(y_i - b_0)^2$; setting the derivative $-2\sum(y_i - b_0)$ to 0 gives $b_0 = \bar y$, so $\mathrm{SSE} = \sum(y_i - \bar y)^2$ and $s^2 = \sum(y_i - \bar y)^2/(n - 1)$, the sample variance.
>
> (b) Two points $(x_1, y_1)$, $(x_2, y_2)$ with $x_1 \ne x_2$ lie on exactly one line, $y = y_1 + \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$. That line has both residuals equal to zero, so $\mathrm{SSE} = 0$, the smallest value possible, and it is therefore the least-squares line. Here $n - k - 1 = 2 - 1 - 1 = 0$, so $s$ is $0/0$, undefined: the data cannot say anything about the size of the error.

## 5.12 Summary

A multiple linear regression fits the plane $\hat y = b_0 + b_1x_1 + \cdots + b_kx_k$ that minimises the sum of squared residuals; the coefficients solve the normal equations $X^{\mathsf T}X\mathbf{b} = X^{\mathsf T}\mathbf{y}$, which say that the residuals are orthogonal to every column of $X$. Every output is read the same way: the equation from the coefficient column, the goodness of fit from $R^2$, the typical miss from the standard error, and the prediction by substitution.

- Each coefficient is a predicted change per unit of its own variable, holding the others fixed; it is not a causal effect, and it can change when correlated variables are added.
- $\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$ and $R^2 = \mathrm{SSR}/\mathrm{SST}$; $R^2$ never falls when a variable is added, and whether a value is low or high depends on the field and the decision.
- $s = \sqrt{\mathrm{SSE}/(n - k - 1)}$ is in the units of $y$. About 95% of cases lie within $2s$ of their fitted values if residuals are roughly bell-shaped; this is a rough guide.
- EXEC-PAY: $\widehat{\text{pay}} = 162.89 + 189.80\,\text{years} + 7.729\,\text{stock} + 0.2641\,\text{sales}$, $R^2 = 0.8324$, $s = 364.38$, prediction 1563.70 for (6, 34, $-3$).
- Warning signs: a variable with no effect, overlapping variables, patterned residuals, outliers, predictions outside the data range, small samples, and the temptation to read association as cause.

## Sources

- MIT OpenCourseWare, 15.060 Data, Models, and Decisions, Fall 2014 (Profs. Robert Freund, Cynthia Rudin, Juan Pablo Vielma Centeno): https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/
- Homework 3: Regression I, Questions 1 and 2 (the EXEC-PAY and Sloan Café crumpets questions, adapted into Sections 5.4 to 5.10 and Exercises 5.4, 5.5 and 5.8). The course's printed output for Question 2 is not in our text; the output of Section 5.9 is author-created.
- Homework 3: EXEC-PAY Spreadsheet (the 43 rows of data). All regression results in Sections 5.4 to 5.10 are our own computations from these data.
- Lecture 7, Regression Models I (course lecture summary: linear regression as a method of prediction); no lecture transcript was used.
- Supplementary: adjusted $R^2$ and the degrees-of-freedom argument are standard textbook material, not taken from the course materials we read. Worked examples 5.1 and 5.2 and Exercises 5.2, 5.3, 5.6, 5.7 and 5.11 to 5.16 are original.
