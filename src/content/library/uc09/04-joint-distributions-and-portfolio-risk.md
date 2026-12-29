## 4.1 Two stocks, one decision

JoAnne is deciding how to split her savings between the shares of two companies, A and B. She has looked at their past prices and turned them into a list of possible annual rates of return, each with a probability. Chapter 1 gave her the tools to describe each company on its own: a probability table, a mean that tells her what to expect, and a standard deviation that tells her how far a typical year strays from that expectation.

Those tools answer the question "how risky is A?" and the question "how risky is B?". They do not answer the question she actually faces: "how risky is a portfolio that holds both?" The answer depends on something the two separate tables cannot show. If A tends to do badly in exactly the years when B does badly, holding both offers little protection: a bad year is bad for everything she owns. If A tends to do badly when B does well, the losses of one are softened by the gains of the other, and the combination can be much calmer than either part.

This chapter is about that "something". It follows Problems 4 to 6 of Homework 2 of MIT 15.060 (Data, Models, and Decisions) and the material of the course's fourth session, which, according to the course's lecture summaries, covers "linear functions of a random variable, covariance and correlation of two random variables, and sums of random variables", with uses "in finance and in operations". The same three ideas run through three very different settings:

- JoAnne's two stocks, described by a **joint probability distribution** (Sections 4.2 to 4.5);
- a website whose daily revenue comes from two kinds of advertisement clicks that rise and fall together (Section 4.7);
- an investor who must build a two-asset portfolio that earns at least 10% a year with as little risk as possible (Sections 4.8 and 4.9).

The mathematics is short. Two new numbers, the *covariance* and the *correlation*, measure how two uncertain quantities move together. One formula, the variance of a weighted sum, then tells you exactly how much risk a combination carries. Everything else in the chapter is reasoning about that formula: why it is true, what it implies, and how to use it to choose.

## 4.2 Joint probability distributions

### The problem: two uncertain numbers at once

A probability table for one random variable lists its possible values and their probabilities. When two quantities are uncertain at the same time, such as the returns of two stocks next year, or the sales of two products tomorrow, listing each one separately throws away the information about which values occur *together*. A **joint probability distribution** keeps it.

Think of a weather forecast for two neighbouring towns. Knowing that each town has a 30% chance of rain tells you nothing about whether a single storm system will soak both at once. A joint forecast would list "rain in both", "rain only in the first", "rain only in the second" and "dry in both", each with its probability. That list is a joint distribution.

> **Definition: joint probability distribution (discrete)**
>
> Let $X$ and $Y$ be two discrete random variables defined for the same uncertain situation. Their joint probability distribution assigns to every pair of possible values $(x, y)$ the probability $P(X = x \text{ and } Y = y)$. These probabilities are non-negative and add up to 1 over all pairs.

Notation. We write $p(x, y) = P(X = x \text{ and } Y = y)$, read "the joint probability of $x$ and $y$". When the possible outcomes are listed as numbered scenarios $i = 1, 2, \ldots, n$, as in JoAnne's data, scenario $i$ has probability $p_i$, and in that scenario $X$ takes the value $x_i$ and $Y$ takes the value $y_i$. The two descriptions are equivalent: a scenario list is a joint distribution written one row per scenario.

### Two ways to write a joint distribution

Here is a small example in grid form, which we shall use throughout the chapter.

Two stalls stand side by side on a beach. One sells ice creams, the other cold drinks. Let $X$ be the number of ice creams sold tomorrow and $Y$ the number of drinks, both measured in hundreds and rounded to 1, 2 or 3. Both depend on the weather, so they are linked. The owner's estimated joint distribution is:

| | $Y = 1$ | $Y = 2$ | $Y = 3$ | row total |
|---|---|---|---|---|
| $X = 1$ | 0.10 | 0.05 | 0.05 | 0.20 |
| $X = 2$ | 0.10 | 0.20 | 0.10 | 0.40 |
| $X = 3$ | 0.05 | 0.10 | 0.25 | 0.40 |
| column total | 0.25 | 0.35 | 0.40 | 1.00 |

Each inner cell is a joint probability; for example $p(3, 3) = 0.25$ is the chance that both stalls have a strong day. The nine inner cells add up to 1.

JoAnne's data (Homework 2, Problem 4) are written in the other form, as a list of eight scenarios:

| Scenario $i$ | Probability $p_i$ | Return of A, $x_i$ (%) | Return of B, $y_i$ (%) |
|---|---|---|---|
| 1 | 0.04 | 5.1 | 6.9 |
| 2 | 0.09 | 5.3 | 6.1 |
| 3 | 0.16 | 7.8 | 8.3 |
| 4 | 0.19 | 8.2 | 9.2 |
| 5 | 0.17 | 7.7 | 7.9 |
| 6 | 0.15 | 9.0 | 7.1 |
| 7 | 0.10 | 10.7 | 9.3 |
| 8 | 0.10 | 11.1 | 11.4 |

The probabilities add to $0.04 + 0.09 + 0.16 + 0.19 + 0.17 + 0.15 + 0.10 + 0.10 = 1.00$. Each row says: with probability $p_i$, A returns $x_i$ percent *and at the same time* B returns $y_i$ percent. Because every value of $x$ appears only once, the grid form of this distribution would be an 8 by 8 table with a single nonzero cell in each row, so the scenario list is the sensible way to write it.

### Marginal distributions: each variable on its own

From a joint distribution you can always recover the distribution of each variable alone. To find $P(X = x)$, add the probabilities of all the pairs in which $X = x$, whatever $Y$ is:

$$
P(X = x) = \sum_{y} p(x, y), \qquad P(Y = y) = \sum_{x} p(x, y) .
$$

Why is this legal? The events "$X = x$ and $Y = y_1$", "$X = x$ and $Y = y_2$", and so on cannot happen together (Y has only one value), and between them they cover every way in which $X = x$ can happen. Probabilities of non-overlapping events add. This is the same law of total probability that Chapter 2 used to add up a column of a joint table.

In the grid these sums are the row and column totals, written in the margins of the table, which is why the distributions of $X$ alone and $Y$ alone are called the **marginal distributions**. For the beach stalls, $X$ has marginal distribution 0.20, 0.40, 0.40 on the values 1, 2, 3, and $Y$ has 0.25, 0.35, 0.40.

For a scenario list, the marginal distribution of $X$ is simply the list of pairs $(x_i, p_i)$, with the probabilities of any repeated values added together. In JoAnne's table no value repeats, so the marginal distribution of A's return is the first two numeric columns, and that of B is the probability column together with the last column.

The reverse direction fails, and this is the heart of the chapter: **the marginals do not determine the joint distribution**. Many different joint tables have the same row and column totals. They differ in how the two variables are paired, and that pairing is what decides the risk of a combination.

### Independence

One special pairing deserves a name. Chapter 2 called two events independent when the probability of both is the product of their separate probabilities. The same idea applies to random variables.

> **Definition: independent random variables**
>
> Discrete random variables $X$ and $Y$ are **independent** if $p(x, y) = P(X = x)\,P(Y = y)$ for every pair of values $(x, y)$.

Independence means that learning the value of one variable tells you nothing about the other: for every $x$ with $P(X = x) > 0$, the conditional probability $P(Y = y \mid X = x) = p(x, y)/P(X = x)$ equals $P(Y = y)$. A single failing cell is enough to destroy independence.

> **Worked example 4.1: are the beach stalls independent?**
>
> Take the cell $(1, 1)$, both stalls having a weak day. The marginals give $P(X = 1)\,P(Y = 1) = 0.20 \times 0.25 = 0.05$, but the table says $p(1, 1) = 0.10$. Weak days for the two stalls happen together twice as often as they would if the stalls were unrelated, so $X$ and $Y$ are **not** independent.
>
> The conditional distribution makes the dependence concrete. Given a weak ice-cream day ($X = 1$), the drinks stall has $P(Y = 1 \mid X = 1) = 0.10/0.20 = 0.50$, $P(Y = 2 \mid X = 1) = 0.05/0.20 = 0.25$ and $P(Y = 3 \mid X = 1) = 0.25$. Given a strong ice-cream day ($X = 3$), the conditional probabilities are $0.05/0.40 = 0.125$, $0.10/0.40 = 0.25$ and $0.25/0.40 = 0.625$. A good day at one stall makes a good day at the other more likely.
>
> If the stalls *were* independent with these same marginals, the table would be the product table: row $X = 1$ would read $0.05, 0.07, 0.08$; row $X = 2$ would read $0.10, 0.14, 0.16$; row $X = 3$ would read $0.10, 0.14, 0.16$. It has the same margins as the real table but a different interior.

Independence is the assumption Chapter 1 made about the trials of a binomial count. For two stocks, two product lines or two advertising channels it is usually false, because common causes (the economy, the season, the weather, the news) push both quantities in the same direction. We need a way to *measure* how strongly two variables are linked, not just to say yes or no.

## 4.3 Each variable on its own: means and variances from the joint table

Before measuring how A and B move together, describe each one alone. Homework 2, Problem 4 (a) and (b) asks for the mean, variance and standard deviation of each company's return. These are the Chapter 1 formulas applied to the marginal distributions:

$$
\mu_X = E[X] = \sum_i p_i x_i, \qquad \sigma_X^2 = \operatorname{Var}(X) = \sum_i p_i (x_i - \mu_X)^2, \qquad \sigma_X = \sqrt{\sigma_X^2} .
$$

Here $\mu_X$ (read "mu sub X") is the mean, or expected value, of $X$; $\sigma_X^2$ ("sigma squared sub X") is its variance, the probability-weighted average squared distance from the mean; and $\sigma_X$ is its standard deviation, which is in the same units as $X$. The subscript records which variable we mean, now that there are two.

A useful fact from Chapter 1 is the shortcut $\operatorname{Var}(X) = E[X^2] - \mu_X^2$, where $E[X^2] = \sum_i p_i x_i^2$. We will compute each variance both ways, as a check.

> **Worked example 4.2: JoAnne's means**
>
> Company A: $\mu_A = 0.04(5.1) + 0.09(5.3) + 0.16(7.8) + 0.19(8.2) + 0.17(7.7) + 0.15(9.0) + 0.10(10.7) + 0.10(11.1)$. The eight products are $0.204$, $0.477$, $1.248$, $1.558$, $1.309$, $1.350$, $1.070$ and $1.110$, which add up to $\mu_A = 8.326$ percent.
>
> Company B: the products $p_i y_i$ are $0.276$, $0.549$, $1.328$, $1.748$, $1.343$, $1.065$, $0.930$ and $1.140$, adding up to $\mu_B = 8.379$ percent.
>
> On average the two companies return almost the same, about 8.3% a year. The mean alone gives JoAnne no reason to prefer one over the other.

For the variances, subtract the mean from each value to get the **deviations** $x_i - \mu_A$ and $y_i - \mu_B$, square them, weight them by $p_i$ and add. The table below lays this out; the last column will be needed in Section 4.4.

| $i$ | $p_i$ | $x_i - \mu_A$ | $y_i - \mu_B$ | $p_i(x_i - \mu_A)^2$ | $p_i(y_i - \mu_B)^2$ | $p_i(x_i - \mu_A)(y_i - \mu_B)$ |
|---|---|---|---|---|---|---|
| 1 | 0.04 | $-3.226$ | $-1.479$ | 0.41628 | 0.08750 | 0.19085 |
| 2 | 0.09 | $-3.026$ | $-2.279$ | 0.82410 | 0.46745 | 0.62066 |
| 3 | 0.16 | $-0.526$ | $-0.079$ | 0.04427 | 0.00100 | 0.00665 |
| 4 | 0.19 | $-0.126$ | $0.821$ | 0.00302 | 0.12807 | $-0.01965$ |
| 5 | 0.17 | $-0.626$ | $-0.479$ | 0.06662 | 0.03900 | 0.05098 |
| 6 | 0.15 | $0.674$ | $-1.279$ | 0.06814 | 0.24538 | $-0.12931$ |
| 7 | 0.10 | $2.374$ | $0.921$ | 0.56359 | 0.08482 | 0.21865 |
| 8 | 0.10 | $2.774$ | $3.021$ | 0.76951 | 0.91264 | 0.83803 |
| sum | 1.00 | | | 2.75552 | 1.96586 | 1.77685 |

(Entries are rounded to five decimals. The sum row shows the exact sums, rounded; adding up the rounded entries yourself can differ in the last digit.)

> **Worked example 4.3: JoAnne's variances and standard deviations**
>
> Company A. The column sum gives $\sigma_A^2 \approx 2.7555$. Check with the shortcut: $E[A^2] = \sum_i p_i x_i^2 = 72.0778$ and $\mu_A^2 = 8.326^2 = 69.322276$, so $\sigma_A^2 = 72.0778 - 69.322276 = 2.755524$ exactly. The standard deviation is $\sigma_A = \sqrt{2.755524} \approx 1.660$ percent.
>
> Company B. The column sum gives $\sigma_B^2 \approx 1.9659$. Shortcut: $E[B^2] = 72.1735$ and $\mu_B^2 = 8.379^2 = 70.207641$, so $\sigma_B^2 = 1.965859$ and $\sigma_B \approx 1.402$ percent.
>
> Units. A return is measured in percent, so a variance is in "percent squared" (squared percentage points), a unit nobody can picture. That is why we report the standard deviation, which is back in percent. A typical year for A lies about 1.66 percentage points from 8.33%; for B about 1.40 points from 8.38%.
>
> With nearly equal means and a smaller standard deviation, B looks like the steadier investment. Whether *combining* them helps is a question the columns so far cannot answer.

## 4.4 Covariance: how two variables move together

### The idea: products of deviations

Look at the deviations in the table. In scenarios 1 and 2 both companies are well below their means; in scenarios 7 and 8 both are well above. In scenario 6, A is above its mean and B below. To summarise "do they tend to be on the same side of their means?", multiply the two deviations in each scenario:

- if both are above their means, both deviations are positive and the product is positive;
- if both are below, both deviations are negative and the product is again positive;
- if one is above and the other below, the product is negative.

A probability-weighted average of these products is positive when same-side scenarios dominate and negative when opposite-side scenarios dominate. Large deviations count more than small ones, because the product is large only when both deviations are large.

The scatter plot below shows JoAnne's eight scenarios as points, with the area of each point proportional to its probability. The dashed lines through the means divide the plane into four quadrants. Points in the upper-right and lower-left quadrants contribute positive products; points in the other two contribute negative products.

<!-- visual:f4-1 -->

Notice how the heavy points sit along a rising band: most of the probability lies in the "same side" quadrants. Only scenarios 4 and 6 fall in the "opposite sides" quadrants, and both lie close to a mean line, so their negative products are small.

> **Definition: covariance**
>
> The **covariance** of two random variables $X$ and $Y$ with means $\mu_X$ and $\mu_Y$ is
>
> $\operatorname{Cov}(X, Y) = E\big[(X - \mu_X)(Y - \mu_Y)\big] .$
>
> For a discrete joint distribution this is $\sum p(x, y)\,(x - \mu_X)(y - \mu_Y)$ over all pairs, or $\sum_i p_i (x_i - \mu_X)(y_i - \mu_Y)$ over scenarios.

Covariance has the units of $X$ times the units of $Y$: for two returns in percent, "percent squared". Its size is therefore hard to read directly, but its *sign* is immediately meaningful. A positive covariance says that the two variables tend to move in the same direction, a negative one that they tend to move in opposite directions.

For JoAnne the last column of the table sums to $\operatorname{Cov}(A, B) \approx 1.7768$ (percent squared). The sign is positive, as the scatter plot suggested.

### A shortcut formula, with proof

Just as variance has a shortcut, so does covariance.

> **Theorem 4.1 (computing formula for covariance)**
>
> For any two random variables with finite means and variances,
>
> $\operatorname{Cov}(X, Y) = E[XY] - \mu_X \mu_Y .$

**Proof.** Expand the product inside the expectation:

$$
(X - \mu_X)(Y - \mu_Y) = XY - \mu_Y X - \mu_X Y + \mu_X \mu_Y .
$$

Take the expected value of each term. Expectation is linear (the expected value of a sum is the sum of the expected values, and constants come out as factors), which in the discrete case is just the statement that $\sum p_i (a_i + b_i) = \sum p_i a_i + \sum p_i b_i$ and $\sum p_i c\, a_i = c \sum p_i a_i$. So

$$
\begin{aligned}
\operatorname{Cov}(X, Y) &= E[XY] - \mu_Y E[X] - \mu_X E[Y] + \mu_X \mu_Y \\
&= E[XY] - \mu_Y \mu_X - \mu_X \mu_Y + \mu_X \mu_Y \\
&= E[XY] - \mu_X \mu_Y .
\end{aligned}
$$

In the second line we used $E[X] = \mu_X$, $E[Y] = \mu_Y$ and the fact that the expected value of the constant $\mu_X\mu_Y$ is itself (the probabilities add up to 1). ∎

Setting $Y = X$ gives back the variance shortcut $\operatorname{Var}(X) = E[X^2] - \mu_X^2$, because $\operatorname{Cov}(X, X) = E[(X - \mu_X)^2] = \operatorname{Var}(X)$. Variance is the covariance of a variable with itself.

> **Worked example 4.4: covariance two ways**
>
> JoAnne. $E[AB] = \sum_i p_i x_i y_i$. The eight products $x_i y_i$ are $35.19$, $32.33$, $64.74$, $75.44$, $60.83$, $63.90$, $99.51$ and $126.54$; weighted by the probabilities they add to $E[AB] = 71.5404$. Then $\operatorname{Cov}(A, B) = 71.5404 - 8.326 \times 8.379 = 71.5404 - 69.763554 = 1.776846$, which agrees with the column sum $1.77685$ of the table.
>
> Beach stalls. $E[XY] = \sum p(x, y)\,xy$ over the nine cells: $0.10(1) + 0.05(2) + 0.05(3) + 0.10(2) + 0.20(4) + 0.10(6) + 0.05(3) + 0.10(6) + 0.25(9) = 4.95$. The marginal means are $\mu_X = 0.20(1) + 0.40(2) + 0.40(3) = 2.2$ and $\mu_Y = 0.25(1) + 0.35(2) + 0.40(3) = 2.15$. So $\operatorname{Cov}(X, Y) = 4.95 - 2.2 \times 2.15 = 4.95 - 4.73 = 0.22$ (hundreds squared).
>
> Sanity check on the stalls with the definition: the cell $(3, 3)$ alone contributes $0.25 \times (0.8)(0.85) = 0.17$, and the cell $(1, 1)$ contributes $0.10 \times (-1.2)(-1.15) = 0.138$. These two "same side" cells already exceed the total 0.22; the "opposite side" cells such as $(1, 3)$, contributing $0.05 \times (-1.2)(0.85) = -0.051$, pull it back down.

The shortcut is convenient for hand calculation, but it subtracts two large, nearly equal numbers (71.54 and 69.76 for JoAnne), so on a computer with real data the deviation form is numerically safer. Both give the same answer in exact arithmetic.

### Rules for covariance

The following rules let you compute covariances of combinations without going back to the table.

> **Theorem 4.2 (properties of covariance)**
>
> For random variables $X$, $Y$, $Z$ and constants $a$, $b$, $c$, $d$:
>
> 1. Symmetry: $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$.
> 2. Variance as a special case: $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$.
> 3. Constants do not covary: $\operatorname{Cov}(X, c) = 0$.
> 4. Scaling and shifting: $\operatorname{Cov}(aX + b, cY + d) = ac\,\operatorname{Cov}(X, Y)$.
> 5. Additivity: $\operatorname{Cov}(X, Y + Z) = \operatorname{Cov}(X, Y) + \operatorname{Cov}(X, Z)$.

**Proof.** (1) The product $(X - \mu_X)(Y - \mu_Y)$ does not depend on the order of its factors. (2) was shown above. (3) A constant equals its own mean, so its deviation is always 0 and so is every product. (4) The mean of $aX + b$ is $a\mu_X + b$ (Chapter 1), so its deviation is $(aX + b) - (a\mu_X + b) = a(X - \mu_X)$: the shift $b$ cancels. Likewise the deviation of $cY + d$ is $c(Y - \mu_Y)$. Hence

$$
\operatorname{Cov}(aX + b, cY + d) = E\big[a(X - \mu_X)\cdot c(Y - \mu_Y)\big] = ac\,E\big[(X - \mu_X)(Y - \mu_Y)\big] = ac\operatorname{Cov}(X, Y) .
$$

(5) The mean of $Y + Z$ is $\mu_Y + \mu_Z$, so its deviation is $(Y - \mu_Y) + (Z - \mu_Z)$. Multiply by $(X - \mu_X)$, distribute, and take expectations term by term. ∎

Rule 4 explains why the *size* of a covariance is hard to interpret: change the units and it changes. If JoAnne writes her returns as decimals (0.051 instead of 5.1), both variables are multiplied by $0.01$ and the covariance by $0.01 \times 0.01 = 0.0001$, becoming $0.0001776846$. Nothing about the relationship has changed. The cure is the correlation of Section 4.5.

### Independence implies zero covariance, but not the other way round

> **Theorem 4.3 (independent variables are uncorrelated)**
>
> If $X$ and $Y$ are independent discrete random variables, then $E[XY] = E[X]\,E[Y]$, and therefore $\operatorname{Cov}(X, Y) = 0$.

**Proof.** By independence $p(x, y) = P(X = x)\,P(Y = y)$, so

$$
E[XY] = \sum_x \sum_y x\,y\,P(X = x)\,P(Y = y) = \Big(\sum_x x\,P(X = x)\Big)\Big(\sum_y y\,P(Y = y)\Big) = \mu_X \mu_Y .
$$

The middle step factors the double sum: for each fixed $x$, the inner sum over $y$ is $x\,P(X = x)$ times $\sum_y y\,P(Y = y) = \mu_Y$. By Theorem 4.1, $\operatorname{Cov}(X, Y) = \mu_X\mu_Y - \mu_X\mu_Y = 0$. ∎

The converse is false. Let $X$ take the values $-1$, $0$, $1$ with probability $\tfrac13$ each, and let $Y = X^2$. Then $Y$ is completely determined by $X$, as dependent as it could be. But $\mu_X = 0$ and $E[XY] = E[X^3] = \tfrac13(-1) + \tfrac13(0) + \tfrac13(1) = 0$, so $\operatorname{Cov}(X, Y) = 0 - 0 \cdot \mu_Y = 0$. The relationship is a U shape: large positive and large negative $X$ both give large $Y$, and the positive and negative products cancel exactly. Covariance measures only the *linear* part of a relationship, the tendency of the points to lie along a rising or falling line.

## 4.5 Correlation: covariance without units

### Definition

To remove the units, divide the covariance by the two standard deviations.

> **Definition: correlation**
>
> If $\sigma_X > 0$ and $\sigma_Y > 0$, the **correlation** (correlation coefficient) of $X$ and $Y$ is
>
> $\operatorname{Corr}(X, Y) = \rho_{XY} = \frac{\operatorname{Cov}(X, Y)}{\sigma_X\,\sigma_Y} .$

The Greek letter $\rho$ ("rho") is the usual symbol; Homework 2 writes $\text{CORR}(X, Y)$. Covariance has units "units of $X$ times units of $Y$", and so does $\sigma_X\sigma_Y$, so the ratio has no units at all. If either standard deviation is zero the variable is a constant, the covariance is zero by Theorem 4.2, and the correlation is undefined (0 divided by 0); a constant cannot "move with" anything.

Turning the definition around gives the form we will use constantly:

$$
\operatorname{Cov}(X, Y) = \rho_{XY}\,\sigma_X\,\sigma_Y .
$$

This is how covariances are usually *supplied* in practice. Homework 2, Problem 6 gives each asset's standard deviation and a table of correlations, not covariances; the covariance needed in a calculation is rebuilt as $\rho\sigma\sigma$.

> **Worked example 4.5: JoAnne's correlation, and the beach stalls'**
>
> JoAnne: $\rho_{AB} = 1.776846/(1.660 \times 1.402)$. Using unrounded standard deviations, $\sigma_A\sigma_B = \sqrt{2.755524 \times 1.965859} \approx 2.3274$, so $\rho_{AB} \approx 1.776846/2.3274 \approx 0.763$.
>
> Beach stalls: $\sigma_X^2 = E[X^2] - \mu_X^2 = 5.4 - 4.84 = 0.56$ and $\sigma_Y^2 = 5.25 - 4.6225 = 0.6275$, so $\sigma_X \approx 0.748$ and $\sigma_Y \approx 0.792$ (hundreds). Then $\rho_{XY} = 0.22/(0.748 \times 0.792) \approx 0.371$.
>
> Both pairs are positively correlated, JoAnne's strongly and the stalls' moderately. Changing JoAnne's units to decimals divides the covariance by 10,000 and each standard deviation by 100, so the correlation stays $0.763$.

### Correlation always lies between minus one and one

The most important property of correlation is that it is trapped in a fixed range, so that its value can be read on a universal scale.

> **Theorem 4.4 (range of the correlation)**
>
> For any two random variables with positive standard deviations, $-1 \le \rho_{XY} \le 1$. Moreover $\rho_{XY} = 1$ exactly when $Y = a + bX$ for some constants with $b > 0$ (with probability 1), and $\rho_{XY} = -1$ exactly when $Y = a + bX$ with $b < 0$.

**Proof.** Standardise both variables: let $U = (X - \mu_X)/\sigma_X$ and $V = (Y - \mu_Y)/\sigma_Y$. Each has mean 0 and variance 1 (Chapter 1: subtracting a constant does not change the variance, and dividing by $\sigma$ divides the variance by $\sigma^2$). Their covariance is

$$
\operatorname{Cov}(U, V) = E[UV] = \frac{E\big[(X - \mu_X)(Y - \mu_Y)\big]}{\sigma_X\sigma_Y} = \rho_{XY} .
$$

Now use the one fact about variance that cannot fail: a variance is an average of squares, so it is never negative. Apply it to $U + V$ and $U - V$. Both have mean 0, so their variances are the expected squares:

$$
\begin{aligned}
0 \le \operatorname{Var}(U + V) &= E\big[(U + V)^2\big] = E[U^2] + 2E[UV] + E[V^2] = 2 + 2\rho_{XY}, \\
0 \le \operatorname{Var}(U - V) &= E\big[(U - V)^2\big] = E[U^2] - 2E[UV] + E[V^2] = 2 - 2\rho_{XY} .
\end{aligned}
$$

The first line gives $\rho_{XY} \ge -1$ and the second gives $\rho_{XY} \le 1$.

Equality. $\rho_{XY} = 1$ exactly when $\operatorname{Var}(U - V) = 0$. A variable with zero variance equals its mean (0 here) in every scenario of positive probability, so $U = V$, that is $(Y - \mu_Y)/\sigma_Y = (X - \mu_X)/\sigma_X$, or $Y = \mu_Y + (\sigma_Y/\sigma_X)(X - \mu_X)$: a straight line with positive slope $\sigma_Y/\sigma_X$. Conversely, if $Y = a + bX$ with $b > 0$, then $\sigma_Y = b\sigma_X$ and $\operatorname{Cov}(X, Y) = b\sigma_X^2$ by Theorem 4.2, so $\rho = b\sigma_X^2/(\sigma_X \cdot b\sigma_X) = 1$. The case $\rho = -1$ is the same argument with $U + V$ and a negative slope. ∎

Sanity check: for JoAnne, $\operatorname{Var}(U - V) = 2 - 2(0.763) = 0.473$ and $\operatorname{Var}(U + V) = 2 + 2(0.763) = 3.527$, both positive, as they must be.

### Reading a correlation

The gallery below shows clouds of points with different correlations. Each panel has the same spread in each direction; only the pairing changes.

<!-- visual:f4-2 -->

What to notice:

- $\rho$ near $+1$: the points hug a rising line. Knowing $X$ almost tells you $Y$.
- $\rho$ near $0$: no linear tendency. The cloud is round (or, in the last panel, curved).
- $\rho$ near $-1$: the points hug a falling line.
- The sign tells the direction; the size tells how tightly the points cluster around a line, **not how steep the line is**. A correlation of 0.9 does not mean $Y$ rises by 0.9 units per unit of $X$; the slope of the best line through the cloud is $\rho\,\sigma_Y/\sigma_X$, which depends on the units (Exercise 4.16 meets this slope again).
- The last panel is the $Y = X^2$ pattern: a perfect relationship with correlation zero.

An analogy: correlation is like the agreement between two judges' scores in a competition. If they always rank the competitors the same way, agreement is perfect; if one judge's scores are random noise relative to the other's, agreement is near zero. The analogy breaks in two places. Correlation is about *linear* agreement in the raw numbers, not just ranking, so two judges whose scores are related by a curve can show a correlation below 1 even when they agree perfectly on the order. And a single extreme competitor can dominate the correlation, whereas a sensible measure of agreement would not let one person decide it.

Two further warnings. Correlation describes association, not cause: ice-cream and drink sales are correlated because the weather drives both, not because one causes the other. And a correlation estimated from data is itself uncertain, a point that Section 4.10 returns to.

## 4.6 The mean and variance of a weighted sum

### The problem

Most quantities a manager cares about are combinations: total revenue is price times quantity added over products; a portfolio's return is a weighted average of its assets' returns; total cost is a sum of departmental costs. If $X$ and $Y$ are uncertain, so is any combination

$$
T = aX + bY ,
$$

where $a$ and $b$ are fixed numbers, called **weights** (prices, shares of a budget, numbers of units). We want $\mu_T$ and $\sigma_T$ directly from the five numbers $\mu_X$, $\mu_Y$, $\sigma_X$, $\sigma_Y$ and $\rho_{XY}$, without building the distribution of $T$ scenario by scenario.

### The theorem

> **Theorem 4.5 (mean and variance of a linear combination)**
>
> For random variables $X$, $Y$ with finite variances and constants $a$, $b$, the combination $T = aX + bY$ has
>
> $\mu_T = a\mu_X + b\mu_Y ,$
>
> $\sigma_T^2 = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\operatorname{Cov}(X, Y) = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\,\rho_{XY}\,\sigma_X\sigma_Y ,$
>
> where the last form needs $\sigma_X > 0$ and $\sigma_Y > 0$ so that $\rho_{XY}$ is defined.

**Proof.** The mean: in each scenario $T$ takes the value $a x_i + b y_i$, so

$$
\mu_T = \sum_i p_i (a x_i + b y_i) = a\sum_i p_i x_i + b\sum_i p_i y_i = a\mu_X + b\mu_Y .
$$

The variance: subtract the mean scenario by scenario. The deviation of $T$ is

$$
T - \mu_T = (aX + bY) - (a\mu_X + b\mu_Y) = a(X - \mu_X) + b(Y - \mu_Y) .
$$

Square it, using $(u + v)^2 = u^2 + 2uv + v^2$ with $u = a(X - \mu_X)$ and $v = b(Y - \mu_Y)$:

$$
(T - \mu_T)^2 = a^2(X - \mu_X)^2 + 2ab(X - \mu_X)(Y - \mu_Y) + b^2(Y - \mu_Y)^2 .
$$

Take expected values term by term (linearity again). The first term gives $a^2\sigma_X^2$, the last $b^2\sigma_Y^2$, and the middle one $2ab\operatorname{Cov}(X, Y)$ by the definition of covariance. Finally substitute $\operatorname{Cov}(X, Y) = \rho_{XY}\sigma_X\sigma_Y$. ∎

Read the variance formula as three contributions. The first two are what each part would contribute alone (Chapter 1's rule $\operatorname{Var}(aX) = a^2\operatorname{Var}(X)$). The third, the **cross term** $2ab\rho\sigma_X\sigma_Y$, is the interaction, and it is the only place the pairing of $X$ and $Y$ enters. The mean never depends on the pairing; the risk always does.

Special cases worth remembering:

- Sum and difference ($a = 1$, $b = \pm 1$): $\operatorname{Var}(X + Y) = \sigma_X^2 + \sigma_Y^2 + 2\operatorname{Cov}(X, Y)$ and $\operatorname{Var}(X - Y) = \sigma_X^2 + \sigma_Y^2 - 2\operatorname{Cov}(X, Y)$. In a difference the separate variances $\sigma_X^2$ and $\sigma_Y^2$ still *add*; they never subtract. Only the cross term changes sign.
- Independent or uncorrelated variables ($\rho = 0$): $\operatorname{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2$. Standard deviations then combine like the sides of a right triangle, $\sigma_T = \sqrt{a^2\sigma_X^2 + b^2\sigma_Y^2}$, the "Pythagoras of risk".
- Perfect positive correlation ($\rho = 1$) with $a, b \ge 0$: the variance is $(a\sigma_X + b\sigma_Y)^2$, so $\sigma_T = a\sigma_X + b\sigma_Y$. Standard deviations simply add.
- Perfect negative correlation ($\rho = -1$): the variance is $(a\sigma_X - b\sigma_Y)^2$, so $\sigma_T = |a\sigma_X - b\sigma_Y|$, which is zero when $a\sigma_X = b\sigma_Y$. Risk can cancel completely.

> **Worked example 4.6: the beach stalls' revenue, by formula and by brute force**
>
> An ice cream sells for 3 dollars and a drink for 2 dollars. Since $X$ and $Y$ count hundreds, tomorrow's total revenue in dollars is $T = 300X + 200Y$.
>
> By Theorem 4.5: $\mu_T = 300(2.2) + 200(2.15) = 660 + 430 = 1{,}090$ dollars, and
>
> $\sigma_T^2 = 300^2(0.56) + 200^2(0.6275) + 2(300)(200)(0.22) = 50{,}400 + 25{,}100 + 26{,}400 = 101{,}900 ,$
>
> so $\sigma_T = \sqrt{101{,}900} \approx 319.2$ dollars.
>
> By brute force: the nine cells give the nine revenues $300x + 200y$, namely 500 (probability 0.10), 700 (0.05), 900 (0.05), 800 (0.10), 1,000 (0.20), 1,200 (0.10), 1,100 (0.05), 1,300 (0.10) and 1,500 (0.25). Then $E[T] = 50 + 35 + 45 + 80 + 200 + 120 + 55 + 130 + 375 = 1{,}090$, and $E[T^2] = 1{,}290{,}000$, so $\operatorname{Var}(T) = 1{,}290{,}000 - 1{,}090^2 = 1{,}290{,}000 - 1{,}188{,}100 = 101{,}900$. The two methods agree.
>
> The cross term $26{,}400$ is more than a quarter of the variance. If the stalls were independent, the standard deviation would be $\sqrt{75{,}500} \approx 274.8$ dollars; the weather link adds about 44 dollars of risk.

### More than two variables

The same proof works for any number of variables. If $T = a_1X_1 + a_2X_2 + \cdots + a_nX_n$, the deviation of $T$ is $\sum_j a_j(X_j - \mu_j)$, and squaring a sum of $n$ terms produces every product of a pair of terms.

> **Theorem 4.6 (variance of a sum of many terms)**
>
> $\mu_T = \sum_{j=1}^n a_j\mu_j, \qquad \sigma_T^2 = \sum_{j=1}^n a_j^2\sigma_j^2 + 2\sum_{j < k} a_j a_k \operatorname{Cov}(X_j, X_k) = \sum_{j=1}^n \sum_{k=1}^n a_j a_k \operatorname{Cov}(X_j, X_k) .$

**Proof.** $(T - \mu_T)^2 = \big(\sum_j a_j(X_j - \mu_j)\big)\big(\sum_k a_k(X_k - \mu_k)\big) = \sum_j\sum_k a_j a_k (X_j - \mu_j)(X_k - \mu_k)$. Taking expectations gives the double sum of covariances. The $n$ terms with $j = k$ are the variances; every pair with $j \neq k$ appears twice, as $(j, k)$ and as $(k, j)$, which gives the factor 2. ∎

In matrix language (beyond the homework, but useful later): if $\mathbf{a}$ is the column of weights and $\Sigma$ the $n$ by $n$ **covariance matrix** with entries $\Sigma_{jk} = \operatorname{Cov}(X_j, X_k)$, then $\sigma_T^2 = \mathbf{a}^{\mathsf T}\Sigma\,\mathbf{a}$. Spreadsheet portfolio models compute exactly this.

With $n$ variables there are $n$ variances but $n(n-1)/2$ covariances. For 3 assets that is 3 correlations, which is why Homework 2, Problem 6 needs a small correlation table; for 500 stocks it is 124,750, which is why estimating correlations is a serious practical problem.

### A bound on the risk of a sum

Since $\rho \le 1$, the cross term is never larger than $2|a||b|\sigma_X\sigma_Y$. That gives a clean inequality, the mathematical core of diversification.

> **Theorem 4.7 (risk of a sum is at most the sum of the risks)**
>
> For any $X$, $Y$ and any constants $a$, $b$,
>
> $\big|\,|a|\sigma_X - |b|\sigma_Y\big| \;\le\; \sigma_{aX + bY} \;\le\; |a|\sigma_X + |b|\sigma_Y .$
>
> When $a, b > 0$ and both standard deviations are positive, the upper bound is attained exactly when $\rho_{XY} = 1$, and the lower bound exactly when $\rho_{XY} = -1$.

**Proof.** Write $s = |a|\sigma_X$, $t = |b|\sigma_Y$ and $r = \rho_{XY}$ if $ab \ge 0$, $r = -\rho_{XY}$ if $ab < 0$. Then $ab\,\rho_{XY}\sigma_X\sigma_Y = r\,s\,t$ (the signs of $a$ and $b$ have been absorbed into $r$), so by Theorem 4.5

$$
\sigma_{aX + bY}^2 = s^2 + t^2 + 2rst .
$$

Because $-1 \le r \le 1$ (Theorem 4.4) and $st \ge 0$, we have $s^2 + t^2 - 2st \le s^2 + t^2 + 2rst \le s^2 + t^2 + 2st$, that is $(s - t)^2 \le \sigma^2_{aX + bY} \le (s + t)^2$. Taking non-negative square roots gives $|s - t| \le \sigma_{aX + bY} \le s + t$. When $a, b > 0$ we have $r = \rho_{XY}$, and if $s, t > 0$ the upper inequality is an equality precisely when $2rst = 2st$, i.e. $r = 1$; the lower one precisely when $r = -1$. ∎

In words: **adding two risky quantities (positive weights) never produces more risk than adding up their separate risks, and produces strictly less unless they are perfectly correlated.** Unlike means, standard deviations do not add. The shortfall below the sum is the benefit of diversification.

> **Key idea: what correlation does to a combination**
>
> For positive weights, the mean of $aX + bY$ is the same whatever the correlation. Its standard deviation grows with $\rho$: it equals $a\sigma_X + b\sigma_Y$ at $\rho = 1$, $\sqrt{a^2\sigma_X^2 + b^2\sigma_Y^2}$ at $\rho = 0$, and $|a\sigma_X - b\sigma_Y|$ at $\rho = -1$.

## 4.7 Combined revenues: the HelpingHomeowners website

### The setting

Homework 2, Problem 5 describes HelpingHomeowners.com, a website for home repair and maintenance. It carries banner ads for local *service* companies (plumbers, electricians) and for local *home product* companies (hardware, paint), and is paid for each click on an ad. Let $X$ be the daily number of clicks on service ads and $Y$ the daily number of clicks on product ads. The problem gives:

| Quantity | Mean | Standard deviation |
|---|---|---|
| Service clicks $X$ | $\mu_X = 254.1$ | $\sigma_X = 88.7$ |
| Product clicks $Y$ | $\mu_Y = 177.5$ | $\sigma_Y = 85.2$ |

and $\text{CORR}(X, Y) = 0.63$. A positive correlation is natural: a rainy weekend or a seasonal surge in home projects brings more visitors to the site, and more visitors means more clicks of both kinds.

### Relative risk

The problem asks us to "compare the relative risk" of different revenue streams. Comparing standard deviations directly is unfair when the streams have very different sizes: a standard deviation of 3 dollars is alarming on a mean of 5 dollars and negligible on a mean of 500. The fair comparison scales risk by size.

> **Definition: relative risk (coefficient of variation)**
>
> For a random variable with positive mean $\mu$ and standard deviation $\sigma$, the **relative risk** is the ratio $\sigma/\mu$. Statisticians call it the **coefficient of variation**, abbreviated CV.

The relative risk has no units; it says how large a typical deviation is as a fraction of the mean. Service clicks have relative risk $88.7/254.1 \approx 0.349$, product clicks $85.2/177.5 = 0.480$. Product clicks are the more volatile stream relative to their size, even though the two standard deviations are similar.

One property makes relative risk especially convenient here. If revenue from a stream is $aX$ with a price $a > 0$, then its mean is $a\mu_X$ and its standard deviation is $a\sigma_X$, so

$$
\frac{\sigma_{aX}}{\mu_{aX}} = \frac{a\sigma_X}{a\mu_X} = \frac{\sigma_X}{\mu_X} .
$$

**The price per click does not change the relative risk of a single stream.** It changes only how much each stream weighs in the total.

### Equal prices

> **Worked example 4.7: four cents per click on both kinds of ad (Homework 2, Problem 5a)**
>
> Total daily revenue in dollars is $R = 0.04X + 0.04Y$.
>
> Service revenue $0.04X$: mean $0.04 \times 254.1 = 10.164$, standard deviation $0.04 \times 88.7 = 3.548$ dollars, relative risk $0.349$.
>
> Product revenue $0.04Y$: mean $0.04 \times 177.5 = 7.100$, standard deviation $0.04 \times 85.2 = 3.408$ dollars, relative risk $0.480$.
>
> Total: by Theorem 4.5, $\mu_R = 10.164 + 7.100 = 17.264$ dollars. For the variance,
>
> $\sigma_R^2 = 3.548^2 + 3.408^2 + 2(0.63)(3.548)(3.408) = 12.588304 + 11.614464 + 15.235396 = 39.438164 ,$
>
> where the cross term is $1.26 \times 12.091584 = 15.235396$ (to six decimals). So $\sigma_R = \sqrt{39.438164} \approx 6.280$ dollars and the relative risk of the total is $6.280/17.264 \approx 0.364$.

What do we observe? Three things.

1. The standard deviation of the total, 6.28 dollars, is less than the sum of the parts, $3.548 + 3.408 = 6.956$ dollars, as Theorem 4.7 guarantees for $\rho < 1$. It is more than the $\sqrt{3.548^2 + 3.408^2} \approx 4.920$ dollars that independent streams would give, because the correlation is positive.
2. The relative risk of the total, 0.364, is below that of product revenue (0.480) and above that of service revenue (0.349). Here, pooling the riskier stream with the steadier one gives a total that is steadier than the riskier part but not as steady as the steadier part. (This is what happens at $\rho = 0.63$; the theorem below says what holds in general.)
3. More precisely, if risks simply added, the total's relative risk would be $6.956/17.264 \approx 0.403$, the average of 0.349 and 0.480 weighted by each stream's share of mean revenue. The actual 0.364 is lower. The gap, created entirely by $\rho = 0.63 < 1$, is the diversification benefit.

The third observation is a theorem.

> **Theorem 4.8 (relative risk of a total)**
>
> Let $X$ and $Y$ have positive means, let $a, b > 0$ and let $R = aX + bY$. Write $w_X = a\mu_X/\mu_R$ and $w_Y = b\mu_Y/\mu_R$ for the two streams' shares of mean revenue (so $w_X + w_Y = 1$). Then
>
> $\frac{\sigma_R}{\mu_R} \;\le\; w_X\,\frac{\sigma_X}{\mu_X} + w_Y\,\frac{\sigma_Y}{\mu_Y} ,$
>
> with equality exactly when $\rho_{XY} = 1$ (if both standard deviations are positive). In particular the relative risk of the total never exceeds the larger of the two separate relative risks.

**Proof.** By Theorem 4.7, $\sigma_R \le a\sigma_X + b\sigma_Y$. Divide by $\mu_R = a\mu_X + b\mu_Y > 0$ and rewrite each piece:

$$
\frac{\sigma_R}{\mu_R} \le \frac{a\sigma_X}{\mu_R} + \frac{b\sigma_Y}{\mu_R} = \frac{a\mu_X}{\mu_R}\cdot\frac{\sigma_X}{\mu_X} + \frac{b\mu_Y}{\mu_R}\cdot\frac{\sigma_Y}{\mu_Y} = w_X\frac{\sigma_X}{\mu_X} + w_Y\frac{\sigma_Y}{\mu_Y} .
$$

The equality case is inherited from Theorem 4.7. A weighted average with non-negative weights adding to 1 lies between its smallest and largest ingredients, which gives the last sentence. ∎

The theorem does *not* say that the total is always less risky than the steadier part. With $\rho = 0.63$ it is not (0.364 against 0.349). With a low or negative correlation it can be: Exercise 4.9 has a case where the total's relative risk falls below both parts.

### Unequal prices

> **Worked example 4.8: three cents for service, seven cents for product clicks (Homework 2, Problem 5b)**
>
> Now $R = 0.03X + 0.07Y$.
>
> Service revenue: mean $0.03 \times 254.1 = 7.623$, standard deviation $0.03 \times 88.7 = 2.661$ dollars, relative risk still $0.349$.
>
> Product revenue: mean $0.07 \times 177.5 = 12.425$, standard deviation $0.07 \times 85.2 = 5.964$ dollars, relative risk still $0.480$.
>
> Total: $\mu_R = 7.623 + 12.425 = 20.048$ dollars and
>
> $\sigma_R^2 = 2.661^2 + 5.964^2 + 2(0.63)(2.661)(5.964) = 7.080921 + 35.569296 + 19.996457 = 62.646674 ,$
>
> so $\sigma_R \approx 7.915$ dollars and the relative risk of the total is $7.915/20.048 \approx 0.395$.

Compare with equal prices. Expected revenue has risen from 17.26 to 20.05 dollars a day, a gain of 16%. But relative risk has risen too, from 0.364 to 0.395, because the new prices shift weight towards the riskier product stream: it now supplies $12.425/20.048 \approx 62\%$ of mean revenue instead of $7.1/17.264 \approx 41\%$. The weighted average of the parts' relative risks has risen from 0.403 to $8.625/20.048 \approx 0.430$, and the total's relative risk follows it, staying below it by about the same diversification margin. Prices are a lever on the *mix*, and the mix decides the relative risk of the total.

Whether this trade (more expected revenue, proportionally more volatility) is worth making is a management judgment, not a calculation. The calculation's job is to make the trade visible.

The interactive below lets you set the two prices and the correlation, with the click statistics fixed at the course's values. It is set to the equal-price case of Worked example 4.7.

<!-- visual:i4-1 -->

Things to try: (1) keep the prices equal and move $\rho$ from $-1$ to $1$; the mean stays at 17.264 dollars while the total's relative risk climbs from about 0.008 (at $\rho = -1$ the two standard deviations nearly cancel, $3.548 - 3.408 = 0.14$ dollars) to 0.403. (2) Set the product price to zero; the total's relative risk becomes the service stream's 0.349, whatever $\rho$ is. (3) With equal prices, find the correlation below which the total is steadier than *either* stream alone. (It is about 0.50: the course's 0.63 is just above it.)

### If the total is Normal

Beyond the homework, but in the spirit of the course's fifth session on sums of Normally distributed random variables: if the two click counts are jointly Normal (approximately), then any weighted sum of them is also Normal, and the tools of Chapter 3 apply to the total. For example, under equal prices, the probability that a day's ad revenue falls below 10 dollars would be

$$
P(R < 10) = P\Big(Z < \frac{10 - 17.264}{6.280}\Big) = P(Z < -1.157) \approx 0.124 ,
$$

where $Z$ is a standard Normal variable. The mean and standard deviation from Theorem 4.5 are exactly the two numbers the Normal model needs. Without the Normality assumption, Theorem 4.5 still gives the correct mean and standard deviation, but not the probability.

## 4.8 Portfolios of two assets

### Return and risk of a portfolio

A **portfolio** splits a sum of money between assets. If a fraction $w$ of the money goes into asset A and the remaining fraction $1 - w$ into asset B, and the assets' annual returns (in percent) are the random variables $R_A$ and $R_B$, then the portfolio's return is

$$
R_P = w R_A + (1 - w) R_B .
$$

Why? Invest 1 dollar. The $w$ dollars in A grow to $w(1 + R_A/100)$ and the $1 - w$ dollars in B grow to $(1 - w)(1 + R_B/100)$. The total is $1 + \big(wR_A + (1 - w)R_B\big)/100$, so the portfolio's percentage return is the weighted average of the two returns, with the investment shares as weights. The **weights** $w$ and $1 - w$ add to 1. For now $0 \le w \le 1$: no borrowing and no short selling (selling an asset you do not own, which would make a weight negative).

The portfolio return is a linear combination with $a = w$ and $b = 1 - w$, so Theorem 4.5 gives its mean and variance at once:

$$
\mu_P = w\mu_A + (1 - w)\mu_B ,
$$

$$
\sigma_P^2 = w^2\sigma_A^2 + (1 - w)^2\sigma_B^2 + 2w(1 - w)\rho_{AB}\,\sigma_A\sigma_B .
$$

In finance, and in Homework 2, the standard deviation of an asset's annual return is called its **risk**, and is quoted in percent, the same unit as the return. The expected return of a portfolio is a simple weighted average of the expected returns. Its risk is not: it depends on the correlation, and by Theorem 4.7 it is at most the weighted average $w\sigma_A + (1 - w)\sigma_B$.

> **Worked example 4.9: adding a little stock to a bond fund**
>
> A stock fund S has expected return 10% and risk 18%; a bond fund D has expected return 4% and risk 6%; their correlation is 0.1, so $\operatorname{Cov}(S, D) = 0.1 \times 18 \times 6 = 10.8$.
>
> A 60/40 portfolio ($w = 0.6$ in S): $\mu_P = 0.6(10) + 0.4(4) = 7.6\%$ and
>
> $\sigma_P^2 = 0.36(324) + 0.16(36) + 2(0.6)(0.4)(10.8) = 116.64 + 5.76 + 5.184 = 127.584 ,$
>
> so $\sigma_P \approx 11.30\%$, well below the weighted average of the risks, $0.6(18) + 0.4(6) = 13.2\%$.
>
> A more surprising fact: a portfolio with *some* stock in it can be less risky than the bond fund alone. With $w = 0.07$, for instance, $\sigma_P^2 = 0.0049(324) + 0.8649(36) + 2(0.07)(0.93)(10.8) = 1.5876 + 31.1364 + 1.40616 = 34.13016$, so $\sigma_P \approx 5.842\% < 6\%$, while the expected return rises from 4% to $4.42\%$. Adding a little of a riskier asset has made the portfolio both safer and more profitable. Section 4.9 shows how to find the best such weight.

### The course's three assets

Homework 2, Problem 6 asks us to build a portfolio from three candidate assets with the following annual expected returns, risks and correlations:

| Asset | Expected return (%) | Risk (%) | Corr. with A | Corr. with B | Corr. with C |
|---|---|---|---|---|---|
| A | 13 | 13 | – | $-0.20$ | $-0.15$ |
| B | 7 | 12 | $-0.20$ | – | $0.30$ |
| C | 9 | 15 | $-0.15$ | $0.30$ | – |

The correlation table is symmetric ($\rho_{AB} = \rho_{BA}$, by Theorem 4.2) and its diagonal is left blank because every variable has correlation 1 with itself. The requirements are: (i) exactly two of the assets; (ii) 50% of the funds in each; (iii) an expected annual return of at least 10%. Among the portfolios meeting all three, we want the one with minimum risk.

With exactly two assets out of three there are three candidate pairs: A and B, A and C, B and C. For each, the covariance is rebuilt from the table as $\rho\sigma\sigma$:

$$
\operatorname{Cov}(A, B) = -0.20(13)(12) = -31.2, \quad \operatorname{Cov}(A, C) = -0.15(13)(15) = -29.25, \quad \operatorname{Cov}(B, C) = 0.30(12)(15) = 54 .
$$

> **Worked example 4.10: the best 50/50 portfolio (Homework 2, Problem 6a)**
>
> With $w = 1 - w = 0.5$, the formulas become $\mu_P = \tfrac12(\mu_1 + \mu_2)$ and $\sigma_P^2 = \tfrac14\sigma_1^2 + \tfrac14\sigma_2^2 + \tfrac12\operatorname{Cov}$.
>
> Pair A and B: $\mu_P = \tfrac12(13 + 7) = 10\%$, which meets the floor exactly. $\sigma_P^2 = \tfrac14(169) + \tfrac14(144) + \tfrac12(-31.2) = 42.25 + 36 - 15.6 = 62.65$, so $\sigma_P \approx 7.915\%$.
>
> Pair A and C: $\mu_P = \tfrac12(13 + 9) = 11\%$, feasible. $\sigma_P^2 = 42.25 + \tfrac14(225) + \tfrac12(-29.25) = 42.25 + 56.25 - 14.625 = 83.875$, so $\sigma_P \approx 9.158\%$.
>
> Pair B and C: $\mu_P = \tfrac12(7 + 9) = 8\%$, which fails the 10% floor. (Its risk would be $\sqrt{36 + 56.25 + 27} = \sqrt{119.25} \approx 10.92\%$, the highest of the three anyway.)
>
> Answer: invest half in A and half in B. Expected return 10%, risk about 7.92%.

Look at what happened. The A and B portfolio has a risk of 7.92%, lower than *either* asset alone (13% and 12%), because the negative correlation makes their bad years tend not to coincide. The A and C portfolio pairs A with an asset of higher risk and less negative correlation, and ends up riskier although its expected return is higher. Expected returns told us which pairs were *allowed*; correlations and risks told us which allowed pair was *best*.

The figure plots, for each pair, every portfolio with $0 \le w \le 1$ as a point (risk, expected return). Each curve runs from one asset to the other. The 50/50 portfolios are marked, and the horizontal line is the 10% floor.

<!-- visual:f4-3 -->

What to notice: the curves bend to the left of the straight segment joining their end points; the more negative the correlation, the stronger the bend. A straight segment is what perfect correlation would give (risk is then the weighted average of risks). The B and C curve lies entirely below the floor. The A and B curve crosses the floor exactly at its 50/50 point.

### How much the correlation matters

To isolate the effect of correlation, keep the A and B data and the 50/50 weights fixed and imagine changing only $\rho_{AB}$. Then

$$
\sigma_P^2 = 42.25 + 36 + \tfrac12\rho_{AB}(13)(12) = 78.25 + 78\rho_{AB} .
$$

At $\rho_{AB} = 1$ the risk is $\sqrt{156.25} = 12.5\%$, the average of 13 and 12; at $\rho_{AB} = 0$ it is $\sqrt{78.25} \approx 8.846\%$; at the course's $-0.20$ it is $7.915\%$; at $\rho_{AB} = -1$ it falls to $\sqrt{0.25} = 0.5\%$.

<!-- visual:f4-4 -->

The expected return is 10% at every point of this curve. The figure is the cleanest picture of diversification in the chapter: **with the expected return held fixed, risk is decided by correlation**.

## 4.9 Choosing the weights: the minimum-risk portfolio and the return floor

### The question

Homework 2, Problem 6b, marked as a challenge, relaxes requirement (ii): any split between the two chosen assets is allowed, as long as the expected return is still at least 10%. Can the risk be lowered below 7.92%? To answer, we need to know, for any pair, which weight minimises the portfolio variance, and what happens when that weight violates the return floor.

### The minimum-variance weight

Write $c = \operatorname{Cov}(R_A, R_B)$ and consider the variance as a function of $w$:

$$
f(w) = w^2\sigma_A^2 + (1 - w)^2\sigma_B^2 + 2w(1 - w)c .
$$

Expand $(1 - w)^2 = 1 - 2w + w^2$ and $w(1 - w) = w - w^2$, and collect powers of $w$:

$$
f(w) = \big(\sigma_A^2 + \sigma_B^2 - 2c\big)w^2 - 2\big(\sigma_B^2 - c\big)w + \sigma_B^2 .
$$

The coefficient of $w^2$ is $D = \sigma_A^2 + \sigma_B^2 - 2c = \operatorname{Var}(R_A - R_B)$, by the special case "variance of a difference" of Theorem 4.5. A variance is never negative, so $D \ge 0$, and $D = 0$ only if $R_A - R_B$ is a constant. When $D > 0$, $f$ is a parabola that opens upwards, with a single lowest point.

> **Theorem 4.9 (minimum-variance two-asset portfolio)**
>
> If $D = \sigma_A^2 + \sigma_B^2 - 2c > 0$, the variance $f(w)$ is smallest at
>
> $w^\ast = \frac{\sigma_B^2 - c}{\sigma_A^2 + \sigma_B^2 - 2c} ,$
>
> and the smallest variance is
>
> $f(w^\ast) = \frac{\sigma_A^2\sigma_B^2 - c^2}{\sigma_A^2 + \sigma_B^2 - 2c} .$
>
> Moreover $f(w) = D\,(w - w^\ast)^2 + f(w^\ast)$ for every $w$, so the variance grows the further $w$ moves from $w^\ast$ in either direction.

**Proof.** Complete the square. Write $k = \sigma_B^2 - c$, so $f(w) = Dw^2 - 2kw + \sigma_B^2$ and $w^\ast = k/D$. Then

$$
f(w) = D\Big(w^2 - 2\frac{k}{D}w\Big) + \sigma_B^2 = D\Big(w - \frac{k}{D}\Big)^2 - \frac{k^2}{D} + \sigma_B^2 .
$$

(Check by expanding: $D(w - k/D)^2 = Dw^2 - 2kw + k^2/D$, and the $k^2/D$ cancels.) The squared term is zero at $w = w^\ast$ and positive elsewhere, because $D > 0$. So the minimum value is

$$
\sigma_B^2 - \frac{k^2}{D} = \frac{\sigma_B^2\big(\sigma_A^2 + \sigma_B^2 - 2c\big) - \big(\sigma_B^2 - c\big)^2}{D} = \frac{\sigma_A^2\sigma_B^2 + \sigma_B^4 - 2c\sigma_B^2 - \sigma_B^4 + 2c\sigma_B^2 - c^2}{D} = \frac{\sigma_A^2\sigma_B^2 - c^2}{D} . \;∎
$$

Since $c^2 = \rho^2\sigma_A^2\sigma_B^2$, the minimum variance can also be written $\sigma_A^2\sigma_B^2(1 - \rho^2)/D$. It is zero exactly when $\rho = \pm 1$: only perfectly correlated assets can be combined into a riskless portfolio (with $\rho = -1$ inside $0 \le w \le 1$, at $w^\ast = \sigma_B/(\sigma_A + \sigma_B)$; Exercise 4.12 derives this).

A calculus check, for readers who know derivatives: $f'(w) = 2Dw - 2k$, which is zero at $w = k/D$, and $f''(w) = 2D > 0$ confirms a minimum. The completed square gives more: it shows the shape of $f$ on both sides, which we need next.

When is $w^\ast$ between 0 and 1? $w^\ast > 0$ exactly when $k = \sigma_B^2 - c > 0$, that is, when $\rho < \sigma_B/\sigma_A$. So if B is the less risky asset ($\sigma_B < \sigma_A$), **moving a little money from B into the riskier A lowers the risk whenever $\rho_{AB} < \sigma_B/\sigma_A$**. In Worked example 4.9, $\rho = 0.1$ is below $6/18 \approx 0.333$, which is why a little stock made the bond fund safer. With $\rho$ above the ratio, the safest position is to hold only the less risky asset (if short selling is ruled out).

### Adding the return floor

The floor $\mu_P \ge 10$ restricts the weights. Since $\mu_P = \mu_B + w(\mu_A - \mu_B)$ is a straight line in $w$, with $\mu_A > \mu_B$ the condition reads

$$
w \ge w_{\text{floor}} = \frac{10 - \mu_B}{\mu_A - \mu_B} .
$$

Combined with $0 \le w \le 1$, the allowed weights form an interval $[\max(0, w_{\text{floor}}), 1]$, empty if $w_{\text{floor}} > 1$.

> **Theorem 4.10 (the best weight under a return floor)**
>
> Suppose $\mu_A > \mu_B$, $D > 0$ and the allowed interval $[L, 1]$ with $L = \max(0, w_{\text{floor}})$ is non-empty. The weight in $[L, 1]$ with the smallest variance is the point of the interval closest to $w^\ast$: it is $w^\ast$ if $L \le w^\ast \le 1$, it is $L$ if $w^\ast < L$, and it is 1 if $w^\ast > 1$.

**Proof.** By Theorem 4.9, $f(w) = D(w - w^\ast)^2 + f(w^\ast)$ with $D > 0$, so on any set of weights the variance is smallest at the weight whose distance $|w - w^\ast|$ is smallest. On an interval, that is $w^\ast$ itself if it lies inside, and otherwise the end point on the side of $w^\ast$. ∎

The practical meaning is worth stating in words. If the unconstrained minimum-risk portfolio already earns enough, take it. If it earns too little, **the floor binds**: take the least amount of the high-return asset that meets the floor, and no more, because every extra step away from $w^\ast$ adds risk.

> **Worked example 4.11: can we beat 7.92%? (Homework 2, Problem 6b)**
>
> Pair A and B. $D = 169 + 144 - 2(-31.2) = 375.4$ and $w^\ast = (144 + 31.2)/375.4 = 175.2/375.4 \approx 0.4667$. The minimum variance is $(169 \times 144 - 31.2^2)/375.4 = (24{,}336 - 973.44)/375.4 = 23{,}362.56/375.4 \approx 62.234$, a risk of about $7.889\%$. But the expected return at $w^\ast$ is $7 + 0.4667 \times 6 \approx 9.80\%$, below the floor. The floor weight is $w_{\text{floor}} = (10 - 7)/(13 - 7) = 0.5$, and $w^\ast < 0.5$, so by Theorem 4.10 the best allowed weight is exactly $w = 0.5$, the 50/50 portfolio, with risk $7.915\%$.
>
> Pair A and C. $D = 169 + 225 - 2(-29.25) = 452.5$ and $w^\ast = (225 + 29.25)/452.5 = 254.25/452.5 \approx 0.5619$ in A. Its expected return is $9 + 0.5619 \times 4 \approx 11.25\%$, above the floor (which needs only $w \ge 0.25$), so $w^\ast$ is allowed. Its variance is $(169 \times 225 - 29.25^2)/452.5 = (38{,}025 - 855.5625)/452.5 \approx 82.142$, a risk of about $9.063\%$. That is the best A and C can do, and it is worse than 7.915%.
>
> Pair B and C. The highest expected return available is C's own 9%, so no weight in $[0, 1]$ reaches 10%.
>
> Answer: **no**. Within the rules (two assets, no short selling, at least 10% expected return), the 50/50 portfolio of A and B is already the minimum-risk choice. The unconstrained optimum for A and B would cut risk only from 7.915% to 7.889%, and it would miss the floor by 0.2 percentage points.

A sanity check on the answer: because the A and B risk curve is a parabola in $w$ with its lowest point at 0.4667, and 0.5 is only 0.033 away, the variance at 0.5 should exceed the minimum by $D(0.0333)^2 = 375.4 \times 0.00111 \approx 0.416$. Indeed $62.65 - 62.234 = 0.416$.

Allowing short selling (weights outside $[0, 1]$) would not change the answer for A and B, because the floor still forces $w \ge 0.5$ and the variance only grows beyond 0.5. It would make B and C feasible, but only by selling B short to buy more C than the investor has: with $w_C = 1.5$ and $w_B = -0.5$, the expected return is $1.5(9) - 0.5(7) = 10\%$ and the risk about $21.5\%$, far worse.

The interactive below lets you test Theorem 4.10 on your own numbers. It opens on the course's A and B.

<!-- visual:i4-2 -->

Things to try: (1) lower the floor to 9.5% and watch the best weight leave the floor and settle at $w^\ast \approx 0.467$; (2) raise $\rho$ to 0.95, above the ratio $\sigma_B/\sigma_A = 12/13 \approx 0.923$, and see $w^\ast$ fall below zero (about $-0.25$: the risk-minimiser would hold no A at all) while the floor keeps $w$ at 0.5; (3) set $\rho = -1$ and find the riskless weight $12/25 = 0.48$, which earns $9.88\%$, just short of the floor.

## 4.10 Assumptions and limits

The formulas of this chapter are exact consequences of the definitions. Their usefulness depends on the inputs and on what "risk" is taken to mean.

- **Inputs are estimates.** JoAnne's probabilities came from past data, and the course's means, risks and correlations are given as known numbers. In reality all of them are estimated, and correlations are especially hard to estimate: with $n$ assets there are $n(n-1)/2$ of them. Beyond the course: in financial markets, correlations between assets have often been observed to rise during crises, exactly when diversification is needed most, so a portfolio built on calm-period correlations can be riskier than planned.
- **Standard deviation treats gains and losses alike.** A year 5 points above the mean counts as much "risk" as a year 5 points below. For roughly symmetric returns that is sensible; for skewed outcomes (insurance, options, rare disasters) it can mislead, and measures that look only at the lower tail are used instead.
- **Mean and standard deviation are not the whole distribution.** Theorem 4.5 delivers the mean and standard deviation of a combination without any assumption about the shape of the distributions. Probabilities, such as the chance of a loss, need a model of the shape, such as the Normal model of Chapter 3, and that model is an extra assumption.
- **Correlation captures only linear association.** The $Y = X^2$ example shows complete dependence with zero correlation. Two variables can be uncorrelated and still crash together in extreme scenarios.
- **Relative risk needs a positive mean.** If the mean is zero or negative, $\sigma/\mu$ is undefined or misleading; for returns that can be negative on average, report risk and expected return separately.
- **The optimisation is only as good as its constraints.** The answer to Problem 6b changes if short selling is allowed, if a third asset may be added, or if the floor moves. Theorem 4.10 makes these changes easy to analyse, but the choice of constraints is a business decision.

## 4.11 Exercises

1. **(Concept)** Predict the sign of the covariance (positive, negative, or unclear) and explain: (a) daily sales of umbrellas and of sunscreen at a seaside shop; (b) annual returns of two oil companies; (c) the numbers of diners at two competing restaurants on the same street on a given evening; (d) a stock's return and the payoff of an insurance contract that pays out when the stock falls. (e) JoAnne's covariance is 1.777 "percent squared". Why is that number hard to interpret, and what should be reported instead?
2. **(Computation)** A shop tracks two yes/no variables for each visitor: $X = 1$ if the visitor opened the shop's e-mail, $Y = 1$ if the visitor buys. The joint distribution is $p(0, 0) = 0.3$, $p(0, 1) = 0.2$, $p(1, 0) = 0.1$, $p(1, 1) = 0.4$. (a) Find the marginal distributions. (b) Are $X$ and $Y$ independent? (c) Find $\operatorname{Cov}(X, Y)$ and $\rho_{XY}$. (d) Find $\operatorname{Var}(X + Y)$.
3. **(Computation)** Next year the economy is in recession with probability 0.25, normal with probability 0.50 and booming with probability 0.25. A stock fund then returns $-10\%$, $8\%$ and $20\%$; a bond fund returns $7\%$, $4\%$ and $1\%$. (a) Find each fund's mean and standard deviation. (b) Find their covariance and correlation. (c) Find the mean and risk of a 50/50 portfolio by Theorem 4.5. (d) Check (c) by computing the portfolio's return in each scenario.
4. **(Proof)** Prove from the definition that $\operatorname{Cov}(aX + b, cY + d) = ac\operatorname{Cov}(X, Y)$ and $\operatorname{Cov}(X, Y + Z) = \operatorname{Cov}(X, Y) + \operatorname{Cov}(X, Z)$. Then use these rules and Theorem 4.1 to prove $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$ without expanding any squares.
5. **(Proof and application)** (a) Prove that if $a$ and $c$ are nonzero, $\operatorname{Corr}(aX + b, cY + d) = \operatorname{Corr}(X, Y)$ when $ac > 0$ and $-\operatorname{Corr}(X, Y)$ when $ac < 0$. (b) JoAnne rewrites her returns as decimals (5.1% becomes 0.051). What happens to her means, standard deviations, covariance and correlation? (c) A trader works with *losses* $L = -R$ instead of returns. What is $\operatorname{Corr}(L_A, R_B)$?
6. **(Proof and computation)** (a) Using Theorem 4.3, prove that if $X$ and $Y$ are independent then $\operatorname{Var}(X + Y) = \operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$. (b) Two shops have independent daily sales with standard deviations 30 and 40 units. Find the standard deviation of their total sales and of the difference between them. (c) A student claims that the standard deviation of the difference must be $40 - 30 = 10$. Explain the mistake.
7. **(Concept and computation)** Let $X$ take the values $-2$, $-1$, $1$, $2$ with probability $\tfrac14$ each, and let $Y = X^2$. (a) Show that $\operatorname{Cov}(X, Y) = 0$. (b) Show that $X$ and $Y$ are not independent by finding one cell where the product rule fails. (c) Draw the four points of the joint distribution and explain the zero covariance using the quadrants of Section 4.4.
8. **(Computation)** Two analysts forecast next quarter's sales. Their forecast errors $E_1$ and $E_2$ have mean 0, standard deviations 4 and 5 (millions of dollars) and correlation 0.6. (a) Find the standard deviation of $E_1 - E_2$, the gap between the two forecasts. (b) The manager averages the forecasts. Find the standard deviation of the averaged error $\tfrac12(E_1 + E_2)$ and compare it with analyst 1 alone. (c) Which weighted average $wE_1 + (1 - w)E_2$ has the smallest error standard deviation, and what is it?
9. **(Computation)** (Adapted from Homework 2, Problem 5.) A studio sells two apps. Daily downloads of app X have mean 1,200 and standard deviation 300; app Y has mean 800 and standard deviation 320. The studio earns 0.50 dollars per download of X and 1.25 dollars per download of Y. (a) With $\rho_{XY} = 0.4$, find the mean, standard deviation and relative risk of each revenue stream and of total daily revenue, and compare the total's relative risk with the mean-share-weighted average of Theorem 4.8. (b) Repeat with $\rho_{XY} = -0.4$. What do you observe?
10. **(Proof)** (a) Prove that $\operatorname{Var}(X + Y) + \operatorname{Var}(X - Y) = 2\operatorname{Var}(X) + 2\operatorname{Var}(Y)$ for any $X$, $Y$. (b) Prove that $\operatorname{Cov}(X + Y, X - Y) = \operatorname{Var}(X) - \operatorname{Var}(Y)$, and conclude that the sum and difference of two variables with equal variances are always uncorrelated. (c) Check both identities on JoAnne's data.
11. **(Computation)** (Adapted from Homework 2, Problem 6a.) Three assets have expected returns P 11%, Q 6%, R 9%, risks P 16%, Q 8%, R 10%, and correlations $\rho_{PQ} = 0.1$, $\rho_{PR} = 0.5$, $\rho_{QR} = -0.3$. A portfolio must hold exactly two assets, 50% each, with expected return at least 8%. Find the minimum-risk portfolio. Which pair has the lowest risk of all, and why is it not the answer?
12. **(Derivation)** (a) Show that if $\rho_{AB} = -1$, the minimum-variance weight of Theorem 4.9 is $w^\ast = \sigma_B/(\sigma_A + \sigma_B)$ and the minimum variance is 0. (b) Apply (a) to the course's assets A and B (risks 13% and 12%) and find the expected return of the riskless portfolio. (c) Show that if $\rho_{AB} = +1$ and $\sigma_A \ne \sigma_B$, then $w^\ast$ lies outside $[0, 1]$, and say what the minimum-risk portfolio without short selling is.
13. **(Computation)** (Adapted from Homework 2, Problem 6b.) With the assets of Exercise 11, any split $0 \le w \le 1$ between the two chosen assets is now allowed, and the expected return must still be at least 8%. For each pair find $w^\ast$, decide whether the floor binds, and find the best allowed portfolio. Can you beat the answer of Exercise 11?
14. **(Proof and application)** $n$ assets each have risk $\sigma$, and every pair has correlation $\rho$. (a) Prove that an equally weighted portfolio (weight $1/n$ each) has variance $\sigma^2/n + (1 - 1/n)\rho\sigma^2$. (b) With $\sigma = 20\%$ and $\rho = 0.3$, find the portfolio risk for $n = 10$ and its limit as $n$ grows. (c) Find the risk for $n = 10$ when $\rho = 0$. (d) Explain in words why diversification cannot remove all risk when $\rho > 0$.
15. **(Computation)** JoAnne puts half her money in A and half in B (Table of Section 4.2). (a) Compute the portfolio's return in each scenario and its mean and risk directly. (b) Check with Theorem 4.5. (c) Compare the portfolio's risk with B's alone, and explain using the condition $\rho < \sigma_B/\sigma_A$ of Section 4.9. (d) Find the minimum-risk weight in A and the corresponding risk.
16. **(Proof and application)** Hedging. An investor holds asset X and sells short $b$ units of asset Y, so the position's return is $X - bY$. (a) Prove that $\operatorname{Var}(X - bY)$ is minimised at $b^\ast = \operatorname{Cov}(X, Y)/\sigma_Y^2 = \rho\,\sigma_X/\sigma_Y$, and that the minimum variance is $\sigma_X^2(1 - \rho^2)$. (b) Apply this with $X = $ A's return and $Y = $ B's return for JoAnne. (c) What fraction of A's variance does the best hedge remove, and how does that fraction depend on $\rho$ alone?
17. **(Concept)** True or false? Give a reason or a counterexample. (a) If $\operatorname{Cov}(X, Y) = 0$ then $X$ and $Y$ are independent. (b) If $\rho_{XY} = 0.9$, then $Y$ rises by 0.9 units for each unit rise in $X$. (c) Adding some of a riskier asset to a portfolio can lower its risk. (d) Raising the price per click on product ads raises the relative risk of product-ad revenue. (e) $\operatorname{Var}(X - Y) = \operatorname{Var}(X) - \operatorname{Var}(Y)$. (f) If two assets with positive risks have $\rho = -1$, some portfolio with weights in $[0, 1]$ has zero risk.

### Solutions

> **Solution 4.1**
>
> (a) Negative: sunny days sell sunscreen and rainy days sell umbrellas, so a day that is good for one tends to be bad for the other. (b) Positive: both depend on the price of oil, which moves their profits and share prices in the same direction. (c) Unclear: a busy evening on the street (good weather, a nearby event) raises both, a positive effect; but the restaurants compete for the same diners, a negative effect. The sign depends on which effect is stronger, and only data can tell. (d) Negative, by design: the contract pays when the stock's return is low.
>
> (e) Covariance has the units of the first variable times those of the second, so its size changes when the units change (by Theorem 4.2, writing returns as decimals divides it by 10,000) and there is no natural scale to compare it with. Report the correlation $\rho = \operatorname{Cov}/(\sigma_A\sigma_B) \approx 0.763$, which is unit-free and lies between $-1$ and 1.

> **Solution 4.2**
>
> (a) $P(X = 0) = 0.3 + 0.2 = 0.5$ and $P(X = 1) = 0.1 + 0.4 = 0.5$; $P(Y = 0) = 0.3 + 0.1 = 0.4$ and $P(Y = 1) = 0.2 + 0.4 = 0.6$.
>
> (b) No: $p(1, 1) = 0.4$, but $P(X = 1)P(Y = 1) = 0.5 \times 0.6 = 0.3$. Openers buy more often: $P(Y = 1 \mid X = 1) = 0.4/0.5 = 0.8$ against $P(Y = 1 \mid X = 0) = 0.2/0.5 = 0.4$.
>
> (c) $\mu_X = 0.5$ and $\mu_Y = 0.6$. $XY = 1$ only in the cell $(1, 1)$, so $E[XY] = 0.4$ and $\operatorname{Cov}(X, Y) = 0.4 - 0.5 \times 0.6 = 0.1$. For a yes/no variable $\operatorname{Var} = p(1 - p)$ (Chapter 1), so $\sigma_X^2 = 0.25$ and $\sigma_Y^2 = 0.24$. Then $\rho = 0.1/\sqrt{0.25 \times 0.24} = 0.1/\sqrt{0.06} \approx 0.408$.
>
> (d) $\operatorname{Var}(X + Y) = 0.25 + 0.24 + 2(0.1) = 0.69$. Check directly: $X + Y$ is 0, 1, 2 with probabilities 0.3, 0.3, 0.4, mean 1.1, $E[(X + Y)^2] = 0.3 + 1.6 = 1.9$, variance $1.9 - 1.21 = 0.69$.

> **Solution 4.3**
>
> (a) Stock: $\mu_S = 0.25(-10) + 0.5(8) + 0.25(20) = -2.5 + 4 + 5 = 6.5\%$. $E[S^2] = 0.25(100) + 0.5(64) + 0.25(400) = 157$, so $\sigma_S^2 = 157 - 42.25 = 114.75$ and $\sigma_S \approx 10.71\%$. Bond: $\mu_D = 0.25(7) + 0.5(4) + 0.25(1) = 4\%$. $E[D^2] = 0.25(49) + 0.5(16) + 0.25(1) = 20.5$, so $\sigma_D^2 = 4.5$ and $\sigma_D \approx 2.121\%$.
>
> (b) $E[SD] = 0.25(-70) + 0.5(32) + 0.25(20) = -17.5 + 16 + 5 = 3.5$, so $\operatorname{Cov}(S, D) = 3.5 - 6.5 \times 4 = -22.5$ and $\rho = -22.5/(10.712 \times 2.121) \approx -0.990$. The funds move almost exactly in opposite directions.
>
> (c) $\mu_P = \tfrac12(6.5 + 4) = 5.25\%$. $\sigma_P^2 = \tfrac14(114.75) + \tfrac14(4.5) + \tfrac12(-22.5) = 28.6875 + 1.125 - 11.25 = 18.5625$, so $\sigma_P \approx 4.308\%$.
>
> (d) Portfolio returns: recession $\tfrac12(-10 + 7) = -1.5$, normal $\tfrac12(8 + 4) = 6$, boom $\tfrac12(20 + 1) = 10.5$. Mean $0.25(-1.5) + 0.5(6) + 0.25(10.5) = 5.25$. $E[P^2] = 0.25(2.25) + 0.5(36) + 0.25(110.25) = 46.125$, so $\sigma_P^2 = 46.125 - 27.5625 = 18.5625$. Same answer.

> **Solution 4.4**
>
> The deviation of $aX + b$ from its mean $a\mu_X + b$ is $a(X - \mu_X)$, and that of $cY + d$ is $c(Y - \mu_Y)$. So $\operatorname{Cov}(aX + b, cY + d) = E[a(X - \mu_X)c(Y - \mu_Y)] = ac\operatorname{Cov}(X, Y)$, because the constant $ac$ comes out of the expectation.
>
> The deviation of $Y + Z$ is $(Y - \mu_Y) + (Z - \mu_Z)$. So $\operatorname{Cov}(X, Y + Z) = E[(X - \mu_X)(Y - \mu_Y) + (X - \mu_X)(Z - \mu_Z)] = \operatorname{Cov}(X, Y) + \operatorname{Cov}(X, Z)$, by linearity of expectation.
>
> Now $\operatorname{Var}(X + Y) = \operatorname{Cov}(X + Y, X + Y)$. Apply additivity in the second slot, then (by symmetry) in the first: $\operatorname{Cov}(X + Y, X) + \operatorname{Cov}(X + Y, Y) = \operatorname{Cov}(X, X) + \operatorname{Cov}(Y, X) + \operatorname{Cov}(X, Y) + \operatorname{Cov}(Y, Y) = \operatorname{Var}(X) + 2\operatorname{Cov}(X, Y) + \operatorname{Var}(Y)$.

> **Solution 4.5**
>
> (a) By Exercise 4.4 the covariance becomes $ac\operatorname{Cov}(X, Y)$. By Chapter 1 the standard deviations become $|a|\sigma_X$ and $|c|\sigma_Y$. So the new correlation is $ac\operatorname{Cov}(X, Y)/(|a||c|\sigma_X\sigma_Y) = \frac{ac}{|ac|}\rho_{XY}$, and $ac/|ac|$ is $+1$ when $ac > 0$ and $-1$ when $ac < 0$.
>
> (b) Every return is multiplied by $a = c = 0.01$. Means become $0.08326$ and $0.08379$; standard deviations about $0.0166$ and $0.0140$; covariance $0.0001 \times 1.776846 = 0.0001776846$; the correlation is unchanged at about 0.763.
>
> (c) $L_A = -R_A$ has $a = -1$, so $\operatorname{Corr}(L_A, R_B) = -0.763$: large losses on A tend to go with *low* returns on B, which is exactly what a negative correlation between a loss and a return expresses. The relationship between the two companies is the same; only the sign convention changed.

> **Solution 4.6**
>
> (a) Independence gives $\operatorname{Cov}(X, Y) = 0$ (Theorem 4.3). Theorem 4.5 with $a = 1$, $b = \pm 1$ gives $\operatorname{Var}(X \pm Y) = \sigma_X^2 + \sigma_Y^2 \pm 2\operatorname{Cov}(X, Y) = \sigma_X^2 + \sigma_Y^2$.
>
> (b) Both variances equal $30^2 + 40^2 = 900 + 1600 = 2500$, so both standard deviations are $\sqrt{2500} = 50$ units.
>
> (c) Standard deviations do not subtract (nor add). Variances add for independent variables whether the variables are added or subtracted, because the term $b^2\sigma_Y^2$ is the same for $b = 1$ and $b = -1$. Intuitively, subtracting an uncertain quantity adds its uncertainty; it does not cancel it. A difference of 10 would require $\rho = 1$ (Theorem 4.7's lower bound).

> **Solution 4.7**
>
> (a) $\mu_X = \tfrac14(-2 - 1 + 1 + 2) = 0$. $XY = X^3$ takes the values $-8$, $-1$, $1$, $8$, so $E[XY] = 0$. By Theorem 4.1, $\operatorname{Cov}(X, Y) = 0 - 0 \times \mu_Y = 0$. (For the record, $\mu_Y = \tfrac14(4 + 1 + 1 + 4) = 2.5$.)
>
> (b) $P(X = 1) = \tfrac14$ and $P(Y = 4) = P(X = \pm 2) = \tfrac12$, so independence would require $p(1, 4) = \tfrac18$. But $X = 1$ forces $Y = 1$, so $p(1, 4) = 0$.
>
> (c) The points are $(-2, 4)$, $(-1, 1)$, $(1, 1)$, $(2, 4)$, a U shape. The mean lines are $x = 0$ and $y = 2.5$. The point $(2, 4)$ is upper-right (product $2 \times 1.5 = 3$) and $(-2, 4)$ is upper-left (product $-3$); $(1, 1)$ is lower-right (product $1 \times (-1.5) = -1.5$) and $(-1, 1)$ is lower-left (product $1.5$). The products cancel in pairs because the pattern is symmetric about $x = 0$: no straight line describes it.

> **Solution 4.8**
>
> The covariance is $c = 0.6 \times 4 \times 5 = 12$.
>
> (a) $\operatorname{Var}(E_1 - E_2) = 16 + 25 - 2(12) = 17$, so the standard deviation is $\sqrt{17} \approx 4.123$ million dollars.
>
> (b) $\operatorname{Var}\big(\tfrac12(E_1 + E_2)\big) = \tfrac14(16 + 25 + 24) = 16.25$, a standard deviation of about $4.031$, slightly *worse* than analyst 1 alone (4). The second analyst is less accurate and highly correlated with the first, so equal weighting adds more of the second's error than it cancels.
>
> (c) By Theorem 4.9 with $\sigma_A = 4$, $\sigma_B = 5$: $w^\ast = (25 - 12)/(16 + 25 - 24) = 13/17 \approx 0.765$, with minimum variance $(16 \times 25 - 144)/17 = 256/17 \approx 15.06$, a standard deviation of about $3.881$. The best combination leans heavily on analyst 1 but still uses analyst 2, because $\rho = 0.6 < \sigma_1/\sigma_2 = 0.8$.

> **Solution 4.9**
>
> Stream X: mean $0.50 \times 1{,}200 = 600$ dollars, standard deviation $0.50 \times 300 = 150$, relative risk $0.25$. Stream Y: mean $1.25 \times 800 = 1{,}000$, standard deviation $1.25 \times 320 = 400$, relative risk $0.40$. Total mean: $1{,}600$ dollars (any $\rho$).
>
> (a) $\sigma_R^2 = 150^2 + 400^2 + 2(0.4)(150)(400) = 22{,}500 + 160{,}000 + 48{,}000 = 230{,}500$, so $\sigma_R \approx 480.1$ dollars and the relative risk is $480.1/1{,}600 \approx 0.300$. The weighted average of Theorem 4.8 is $(150 + 400)/1{,}600 = 0.344$; the total is below it, between the two parts.
>
> (b) $\sigma_R^2 = 230{,}500 - 2(48{,}000) = 134{,}500$, so $\sigma_R \approx 366.7$ dollars and the relative risk is about $0.229$, now *below both* streams (0.25 and 0.40). With negatively correlated streams, the portfolio of apps is steadier than its steadiest member. The mean did not change at all.

> **Solution 4.10**
>
> (a) By Theorem 4.5, $\operatorname{Var}(X + Y) = \sigma_X^2 + \sigma_Y^2 + 2c$ and $\operatorname{Var}(X - Y) = \sigma_X^2 + \sigma_Y^2 - 2c$, with $c = \operatorname{Cov}(X, Y)$. Adding, the $\pm 2c$ cancel: the sum is $2\sigma_X^2 + 2\sigma_Y^2$.
>
> (b) By the rules of Exercise 4.4, $\operatorname{Cov}(X + Y, X - Y) = \operatorname{Cov}(X, X) - \operatorname{Cov}(X, Y) + \operatorname{Cov}(Y, X) - \operatorname{Cov}(Y, Y) = \sigma_X^2 - \sigma_Y^2$, since the middle terms cancel by symmetry. If $\sigma_X^2 = \sigma_Y^2$ this is 0, so the correlation of $X + Y$ and $X - Y$ is 0 (when both have positive variance).
>
> (c) JoAnne: $\operatorname{Var}(A + B) = 2.755524 + 1.965859 + 2(1.776846) = 8.275075$ and $\operatorname{Var}(A - B) = 4.721383 - 3.553692 = 1.167691$. Their sum is $9.442766 = 2(2.755524) + 2(1.965859)$. And $\operatorname{Cov}(A + B, A - B) = 2.755524 - 1.965859 = 0.789665$.

> **Solution 4.11**
>
> Covariances: $\operatorname{Cov}(P, Q) = 0.1(16)(8) = 12.8$, $\operatorname{Cov}(P, R) = 0.5(16)(10) = 80$, $\operatorname{Cov}(Q, R) = -0.3(8)(10) = -24$.
>
> P and Q: mean $\tfrac12(11 + 6) = 8.5\%$, feasible; variance $\tfrac14(256) + \tfrac14(64) + \tfrac12(12.8) = 64 + 16 + 6.4 = 86.4$, risk $\approx 9.295\%$.
>
> P and R: mean $10\%$, feasible; variance $64 + 25 + 40 = 129$, risk $\approx 11.358\%$.
>
> Q and R: mean $7.5\%$, **infeasible**; variance $16 + 25 - 12 = 29$, risk $\approx 5.385\%$.
>
> Answer: 50% P and 50% Q, expected return 8.5%, risk about 9.30%. The Q and R pair has by far the lowest risk (two low-risk assets with negative correlation), but at 50/50 it earns only 7.5% and fails the floor. The constraint, not the risk calculation, rules it out.

> **Solution 4.12**
>
> (a) With $\rho = -1$, $c = -\sigma_A\sigma_B$ and $D = \sigma_A^2 + \sigma_B^2 + 2\sigma_A\sigma_B = (\sigma_A + \sigma_B)^2$. Then $w^\ast = (\sigma_B^2 + \sigma_A\sigma_B)/(\sigma_A + \sigma_B)^2 = \sigma_B(\sigma_B + \sigma_A)/(\sigma_A + \sigma_B)^2 = \sigma_B/(\sigma_A + \sigma_B)$, which is between 0 and 1. The minimum variance is $(\sigma_A^2\sigma_B^2 - c^2)/D = (\sigma_A^2\sigma_B^2 - \sigma_A^2\sigma_B^2)/D = 0$.
>
> (b) $w^\ast = 12/(13 + 12) = 0.48$ in A, so $\mu_P = 0.48(13) + 0.52(7) = 6.24 + 3.64 = 9.88\%$, riskless (in this idealised world) but 0.12 points short of the 10% floor. Check: $0.48 \times 13 = 6.24 = 0.52 \times 12$, so the two deviations cancel exactly.
>
> (c) With $\rho = 1$, $c = \sigma_A\sigma_B$ and $D = (\sigma_A - \sigma_B)^2 > 0$. Then $w^\ast = (\sigma_B^2 - \sigma_A\sigma_B)/(\sigma_A - \sigma_B)^2 = \sigma_B(\sigma_B - \sigma_A)/(\sigma_A - \sigma_B)^2 = \sigma_B/(\sigma_B - \sigma_A)$. If $\sigma_A > \sigma_B$ this is negative; if $\sigma_A < \sigma_B$ it is greater than 1. Either way it is outside $[0, 1]$ (for A and B: $12/(12 - 13) = -12$). Without short selling, the completed square of Theorem 4.9 (variance grows with the distance from $w^\ast$) shows that the best weight in $[0, 1]$ is the end point nearest $w^\ast$: hold only the less risky asset. With $\rho = 1$, risk is the weighted average $w\sigma_A + (1 - w)\sigma_B$, a straight line, so this is the obvious answer.

> **Solution 4.13**
>
> Q and R (weight $w$ in R): $\mu = 6 + 3w \ge 8$ requires $w \ge 2/3$. $w^\ast = (64 + 24)/(100 + 64 + 48) = 88/212 \approx 0.415$, below $2/3$, so the floor binds and $w = 2/3$. Variance $= \tfrac49(100) + \tfrac19(64) + 2\cdot\tfrac23\cdot\tfrac13(-24) = (400 + 64 - 96)/9 = 368/9 \approx 40.89$, risk $\approx 6.394\%$, expected return exactly 8%.
>
> P and Q (weight $w$ in P): $\mu = 6 + 5w \ge 8$ requires $w \ge 0.4$. $w^\ast = (64 - 12.8)/(256 + 64 - 25.6) = 51.2/294.4 \approx 0.174 < 0.4$, so the floor binds: variance $0.16(256) + 0.36(64) + 2(0.4)(0.6)(12.8) = 40.96 + 23.04 + 6.144 = 70.144$, risk $\approx 8.375\%$.
>
> P and R (weight $w$ in P): $\mu = 9 + 2w \ge 8$ for every $w \ge 0$, so the floor never binds. $w^\ast = (100 - 80)/(256 + 100 - 160) = 20/196 \approx 0.102$, variance $(256 \times 100 - 6400)/196 = 19{,}200/196 \approx 97.96$, risk $\approx 9.897\%$.
>
> Best: one third in Q and two thirds in R, risk about 6.39%, far below the 9.30% of Exercise 11. **Yes**, here the extra freedom helps a lot, because it rescues the low-risk pair that the 50/50 rule had excluded. Contrast the course's data, where the answer was no.

> **Solution 4.14**
>
> (a) By Theorem 4.6 with $a_j = 1/n$: the $n$ variance terms give $n \cdot \tfrac{1}{n^2}\sigma^2 = \sigma^2/n$. There are $n(n - 1)$ ordered pairs $(j, k)$ with $j \ne k$, each contributing $\tfrac{1}{n^2}\rho\sigma^2$, for a total of $\tfrac{n(n-1)}{n^2}\rho\sigma^2 = (1 - \tfrac1n)\rho\sigma^2$.
>
> (b) $\sigma^2 = 400$: variance $400/10 + 0.9(0.3)(400) = 40 + 108 = 148$, risk $\approx 12.17\%$. As $n \to \infty$ the variance tends to $\rho\sigma^2 = 120$, a risk of $\sqrt{120} \approx 10.95\%$.
>
> (c) With $\rho = 0$, variance $40$ and risk $\approx 6.32\%$; it tends to 0 as $n$ grows, like $\sigma/\sqrt{n}$.
>
> (d) The part of each asset's movement that is shared with all the others (the market, the economy) does not average out: adding more assets that all respond to the same shock adds more of the same shock. Only the independent, asset-specific part shrinks with $n$.

> **Solution 4.15**
>
> (a) Scenario returns $\tfrac12(x_i + y_i)$: 6.00, 5.70, 8.05, 8.70, 7.80, 8.05, 10.00, 11.25. Mean $\sum p_i\cdot$ return $= 8.3525\%$. $E[P^2] = \sum p_i\cdot(\text{return})^2 = 71.833025$, so the variance is $71.833025 - 8.3525^2 = 71.833025 - 69.76425625 = 2.06876875$, and the risk is $\approx 1.438\%$.
>
> (b) $\tfrac12(8.326 + 8.379) = 8.3525$, and $\tfrac14(2.755524) + \tfrac14(1.965859) + \tfrac12(1.776846) = 0.688881 + 0.49146475 + 0.888423 = 2.06876875$. Same.
>
> (c) $1.438\% > \sigma_B = 1.402\%$: the 50/50 portfolio is riskier than B alone. Since $\rho = 0.763 < \sigma_B/\sigma_A = 1.402/1.660 \approx 0.845$, a *little* A does lower the risk, but half is far too much: the correlation is high, so A adds mostly its own extra volatility.
>
> (d) $w^\ast = (1.965859 - 1.776846)/(2.755524 + 1.965859 - 3.553692) = 0.189013/1.167691 \approx 0.162$ in A. Minimum variance $(2.755524 \times 1.965859 - 1.776846^2)/1.167691 \approx 1.9353$, risk $\approx 1.391\%$, with mean $\approx 8.370\%$.

> **Solution 4.16**
>
> (a) By Theorem 4.5 with $a = 1$ and coefficient $-b$: $g(b) = \operatorname{Var}(X - bY) = \sigma_X^2 - 2bc + b^2\sigma_Y^2$, where $c = \operatorname{Cov}(X, Y)$. Completing the square, $g(b) = \sigma_Y^2\big(b - c/\sigma_Y^2\big)^2 + \sigma_X^2 - c^2/\sigma_Y^2$, which is smallest at $b^\ast = c/\sigma_Y^2 = \rho\sigma_X\sigma_Y/\sigma_Y^2 = \rho\sigma_X/\sigma_Y$, with minimum $\sigma_X^2 - \rho^2\sigma_X^2\sigma_Y^2/\sigma_Y^2 = \sigma_X^2(1 - \rho^2)$. This $b^\ast$ is the slope $\rho\,\sigma/\sigma$ of Section 4.5 with the roles of $X$ and $Y$ exchanged.
>
> (b) $b^\ast = 1.776846/1.965859 \approx 0.904$. Minimum variance $2.755524(1 - 0.763^2) \approx 1.1495$, risk $\approx 1.072\%$ against A's 1.660%.
>
> (c) The hedge removes the fraction $\rho^2 \approx 0.583$ of A's variance, about 58%. The fraction depends only on $\rho$: a correlation of 0.5 removes only 25%, which is why hedges need highly correlated instruments.

> **Solution 4.17**
>
> (a) False: in Exercise 4.7, $Y = X^2$ has zero covariance with $X$ but is completely determined by it.
>
> (b) False: correlation measures how tightly points cluster around a line, not the slope. The slope is $\rho\sigma_Y/\sigma_X$; with $\sigma_Y = 10\sigma_X$ it would be 9.
>
> (c) True: in Worked example 4.9, 7% in a stock fund with risk 18% lowered a bond fund's risk from 6% to about 5.84%. This happens whenever $\rho$ is below the ratio of the smaller risk to the larger.
>
> (d) False: the relative risk of $aY$ is $a\sigma_Y/(a\mu_Y) = \sigma_Y/\mu_Y$, independent of the price $a$.
>
> (e) False: $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X, Y)$. For independent variables it is the sum of the variances.
>
> (f) True: by Exercise 4.12, $w^\ast = \sigma_B/(\sigma_A + \sigma_B)$ lies strictly between 0 and 1 and gives zero variance.

## 4.12 Summary

When two uncertain quantities occur together, their joint distribution records which values occur *together*. The marginal distributions, obtained by adding across a row or down a column, describe each variable alone, but they cannot recover the pairing. Covariance, the expected product of deviations, measures the linear tendency of two variables to move together; correlation divides it by both standard deviations, giving a unit-free number between $-1$ and $1$ that equals $\pm 1$ only for an exact straight-line relationship. Independence implies zero correlation; zero correlation does not imply independence.

The variance of a weighted sum contains each part's own variance plus a cross term $2ab\rho\sigma_X\sigma_Y$, and that cross term is where diversification lives. For positive weights, the risk of a total is at most the sum of the risks, with equality only at $\rho = 1$, and its relative risk is at most the mean-weighted average of the parts' relative risks. In a two-asset portfolio the variance is a parabola in the weight; its lowest point is $w^\ast = (\sigma_B^2 - c)/(\sigma_A^2 + \sigma_B^2 - 2c)$, and under a minimum-return floor the best weight is the allowed weight closest to $w^\ast$.

- Marginals: $P(X = x) = \sum_y p(x, y)$. Independence: $p(x, y) = P(X = x)P(Y = y)$ for every cell.
- $\operatorname{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - \mu_X\mu_Y$; $\operatorname{Cov}(aX + b, cY + d) = ac\operatorname{Cov}(X, Y)$.
- $\rho = \operatorname{Cov}/(\sigma_X\sigma_Y)$, $-1 \le \rho \le 1$; $\operatorname{Cov} = \rho\sigma_X\sigma_Y$.
- $\mu_{aX + bY} = a\mu_X + b\mu_Y$; $\sigma^2_{aX + bY} = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\rho\sigma_X\sigma_Y$.
- Relative risk $\sigma/\mu$ is unchanged by a price; the relative risk of a total depends on the mix and on $\rho$.
- JoAnne (course data): means 8.326% and 8.379%, risks 1.660% and 1.402%, covariance 1.7768, correlation 0.763.
- HelpingHomeowners (course data): at 4 cents each, total mean 17.264 dollars, standard deviation 6.280, relative risk 0.364; at 3 and 7 cents, 20.048 dollars, 7.915 and 0.395.
- Three-asset portfolio (course data): the best 50/50 pair is A and B (10%, risk 7.915%); with free weights the floor binds at $w = 0.5$, so no lower risk is possible.

## Sources

- MIT OpenCourseWare, 15.060 Data, Models, and Decisions, Fall 2014 (R. Freund, C. Rudin, J. P. Vielma). Course page: [15.060 on MIT OpenCourseWare](https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/)
- 15.060 Homework 2 (Problem Set 2), Problem 4 (JoAnne's joint distribution of the returns of companies A and B; mean, variance, standard deviation, covariance and correlation), Problem 5 (HelpingHomeowners.com click-thrus; mean, standard deviation and relative risk of total revenue at 0.04/0.04 and 0.03/0.07 dollars per click) and Problem 6 (three-asset portfolio with 50/50 weights and a 10% floor; challenge with free weights). The data of Sections 4.2 (second table), 4.3, 4.4, 4.5, 4.7, 4.8 (three-asset table) and 4.9 are the course's; worked examples 4.2 to 4.5, 4.7, 4.8, 4.10 and 4.11 solve the course's problems with our own solutions. Exercises 4.9, 4.11 and 4.13 are adapted from Problem Set 2 with new numbers.
- 15.060 lecture summaries page, session 4 (linear functions of a random variable, covariance and correlation, sums of random variables, uses in finance and operations) and session 5 (sums of Normally distributed random variables), for the topics and their order.
- Beyond the course (author-created, clearly marked): the beach-stall example (Worked examples 4.1, 4.4, 4.6), the stock and bond example (Worked example 4.9), Theorems 4.1 to 4.10 and their proofs, the matrix form $\mathbf{a}^{\mathsf T}\Sigma\mathbf{a}$, the Normal-total calculation in Section 4.7, the short-selling remarks in Section 4.9, the remarks on crisis correlations in Section 4.10, and Exercises 4.1 to 4.8, 4.10, 4.12 and 4.14 to 4.17.
