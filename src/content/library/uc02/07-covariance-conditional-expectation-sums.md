## 7.1 When one variable is not enough

Two temperature sensors share a power supply. When the supply voltage sags, both read a little high; when it surges, both read a little low. An engineer averages the two readings to reduce noise. How much does averaging help? Chapter 4 gave a clean answer for *independent* errors: the variance of a sum is the sum of the variances. Here the errors are not independent. They tend to move together, and the familiar formula gives the wrong answer.

A shop owner faces a different difficulty. Tomorrow some random number of customers will come in, and each will spend a random amount. The total takings are a sum, but the *number of terms* in the sum is itself random. Linearity of expectation was proved for a fixed number of terms; it says nothing yet about a sum whose length is unknown.

A third example: a coin of unknown bias. Before we toss it, we are uncertain about the bias, and given the bias we are uncertain about the tosses. The randomness comes in two layers, and so does the uncertainty in the number of heads.

This chapter builds the tools for all three situations. Lecture 11 of 6.041SC closes with **covariance** and the **correlation coefficient**, numbers that measure how two random variables move together and that repair the formula for the variance of a sum. Lecture 12, which Tsitsiklis introduces as the lecture that finishes the core probability material of the course, takes a familiar object, the conditional expectation $E[X \mid Y = y]$, and looks at it from a more sophisticated angle: as a *random variable* $E[X \mid Y]$. Two laws follow, the **law of iterated expectations** and the **law of total variance**, and together they let us compute means and variances "in layers", one source of randomness at a time. The payoff is a pair of formulas for the mean and variance of a sum of a random number of random variables.

We use the notation of the earlier chapters: capital letters for random variables, lowercase letters for their values, $p_X$ for a PMF, $f_X$ for a density, and $\operatorname{var}(X) = E[(X - E[X])^2] = E[X^2] - (E[X])^2$ for the variance, with standard deviation $\sigma_X = \sqrt{\operatorname{var}(X)}$.

## 7.2 Covariance

### The question covariance asks

Look at a scatter diagram of pairs $(x, y)$, each point an equally likely outcome of an experiment. In one diagram the cloud runs from bottom left to top right: large values of $x$ tend to come with large values of $y$. In another it runs from top left to bottom right: when one is large, the other tends to be small. In a third the cloud is a round blob with no preferred direction. We want one number that tells these situations apart.

Tsitsiklis frames the idea as a pair of questions asked on every outcome: was $X$ bigger than usual, and was $Y$ bigger than usual? "Bigger than usual" means above the mean, so the deviations $X - E[X]$ and $Y - E[Y]$ answer the two questions with a sign and a size. If the answers tend to agree (both positive or both negative), the product of the deviations is usually positive. If they tend to disagree, the product is usually negative. Averaging the product over all outcomes gives the summary we want.

<!-- visual:f7-1 -->

The figure shows two scatter diagrams with lines drawn through the mean point $(E[X], E[Y])$. These lines cut the plane into four quadrants. In the top-right and bottom-left quadrants the two deviations have the same sign and their product is positive; in the other two quadrants the product is negative. In the left panel most of the points sit in the positive quadrants, so the average product is positive. In the right panel most sit in the negative quadrants. Notice that a few points always land in the "wrong" quadrants: covariance measures a tendency, not a rule.

### Definition and notation

> **Definition 7.1 (covariance)**
>
> The covariance of two random variables $X$ and $Y$ with finite variances is $\operatorname{cov}(X, Y) = E\big[(X - E[X])\,(Y - E[Y])\big]$. If $\operatorname{cov}(X, Y) = 0$ we say $X$ and $Y$ are **uncorrelated**.

The expression inside the expectation is a function of the pair $(X, Y)$, so its expectation is computed by the expected value rule for two variables of Chapters 4 and 6: $\sum_x\sum_y (x - E[X])(y - E[Y])\,p_{X,Y}(x, y)$ in the discrete case, the corresponding double integral against $f_{X,Y}$ in the continuous case. When both means are zero, the definition reduces to $\operatorname{cov}(X, Y) = E[XY]$, which is the form the lecture uses to explain the sign: positive $x$ with positive $y$ and negative with negative make $xy > 0$.

A positive covariance indicates that the two variables tend to be on the same side of their means; a negative covariance indicates that they tend to be on opposite sides. The size of the covariance is harder to interpret, as we shall see, because it depends on the units of both variables.

### Basic properties

> **Theorem 7.1 (properties of covariance)**
>
> For random variables $X$, $Y$, $Z$ with finite variances and constants $a$, $b$:
>
> 1. $\operatorname{cov}(X, X) = \operatorname{var}(X)$, and $\operatorname{cov}(X, Y) = \operatorname{cov}(Y, X)$.
> 2. (Computing formula) $\operatorname{cov}(X, Y) = E[XY] - E[X]\,E[Y]$.
> 3. $\operatorname{cov}(aX + b, Y) = a\,\operatorname{cov}(X, Y)$.
> 4. $\operatorname{cov}(X, Y + Z) = \operatorname{cov}(X, Y) + \operatorname{cov}(X, Z)$.

**Proof.** Write $\mu_X = E[X]$ and $\mu_Y = E[Y]$, which are numbers.

1. Putting $Y = X$ in the definition gives $E[(X - \mu_X)^2]$, which is the definition of the variance. Symmetry holds because multiplication of numbers is commutative.

2. Expand the product inside the expectation and use linearity (constants come out of expectations):

$$
\begin{aligned}
E[(X - \mu_X)(Y - \mu_Y)] &= E[XY - \mu_Y X - \mu_X Y + \mu_X\mu_Y]\\
&= E[XY] - \mu_Y E[X] - \mu_X E[Y] + \mu_X\mu_Y\\
&= E[XY] - \mu_X\mu_Y - \mu_X\mu_Y + \mu_X\mu_Y = E[XY] - \mu_X\mu_Y .
\end{aligned}
$$

3. The mean of $aX + b$ is $a\mu_X + b$, so the deviation of $aX + b$ from its mean is $aX + b - a\mu_X - b = a(X - \mu_X)$. The constant $b$ disappears because shifting a variable shifts its mean by the same amount. Hence $\operatorname{cov}(aX + b, Y) = E[a(X - \mu_X)(Y - \mu_Y)] = a\operatorname{cov}(X, Y)$.

4. The deviation of $Y + Z$ from its mean is $(Y - \mu_Y) + (Z - \mu_Z)$. Multiply by $X - \mu_X$, distribute, and take expectations term by term. ∎

Property 2 is the covariance analogue of the shortcut $\operatorname{var}(X) = E[X^2] - (E[X])^2$, and like that shortcut it is usually the convenient way to compute. Properties 3 and 4, combined with symmetry, say that covariance is linear in each argument separately: $\operatorname{cov}(aX + b, cY + d) = ac\,\operatorname{cov}(X, Y)$, and covariances of sums expand like products, $\operatorname{cov}(\sum_i X_i, \sum_j Y_j) = \sum_i\sum_j \operatorname{cov}(X_i, Y_j)$.

> **Worked example 7.1: covariance from a joint PMF**
>
> A delivery driver records $X$, the number of parcels at a stop ($1$, $2$ or $3$), and $Y$, an indicator that equals 1 if the stop took longer than five minutes. Over many stops the joint PMF is: $p(1, 0) = 0.25$, $p(1, 1) = 0.05$, $p(2, 0) = 0.15$, $p(2, 1) = 0.15$, $p(3, 0) = 0.10$, $p(3, 1) = 0.30$. The six entries add up to 1.
>
> *Marginals.* Adding across rows: $p_X(1) = 0.30$, $p_X(2) = 0.30$, $p_X(3) = 0.40$. Adding down columns: $p_Y(0) = 0.25 + 0.15 + 0.10 = 0.50$ and $p_Y(1) = 0.50$.
>
> *Means.* $E[X] = 1(0.3) + 2(0.3) + 3(0.4) = 2.1$ and $E[Y] = 0.5$.
>
> *The product.* $XY$ is zero whenever $Y = 0$, so only the $Y = 1$ column contributes: $E[XY] = 1(0.05) + 2(0.15) + 3(0.30) = 1.25$.
>
> *Covariance.* $\operatorname{cov}(X, Y) = 1.25 - 2.1 \times 0.5 = 0.20$.
>
> *Check from the definition.* The deviations are $x - 2.1 \in \{-1.1, -0.1, 0.9\}$ and $y - 0.5 = \pm 0.5$. Summing (deviation product) times probability over the six cells: $(-1.1)(-0.5)(0.25) + (-1.1)(0.5)(0.05) + (-0.1)(-0.5)(0.15) + (-0.1)(0.5)(0.15) + (0.9)(-0.5)(0.10) + (0.9)(0.5)(0.30)$ $= 0.1375 - 0.0275 + 0.0075 - 0.0075 - 0.045 + 0.135 = 0.20$. The two methods agree. The positive sign says that stops with more parcels tend to be the long ones.

### Independence implies zero covariance, but not conversely

> **Theorem 7.2 (independent variables are uncorrelated)**
>
> If $X$ and $Y$ are independent, then $\operatorname{cov}(X, Y) = 0$.

**Proof.** Independence of $X$ and $Y$ implies independence of the functions $X - \mu_X$ and $Y - \mu_Y$, and for independent random variables the expectation of a product is the product of the expectations (Theorem 4.7 in the discrete case, Section 6.5 in the continuous case). So $\operatorname{cov}(X, Y) = E[X - \mu_X]\;E[Y - \mu_Y] = 0 \cdot 0 = 0$, because the expected deviation from the mean is always zero. ∎

The lecture stresses, and the slides record, that the converse is false. Covariance detects a *linear* tendency, "large with large", and a dependence that is not of this kind can escape it completely.

> **Worked example 7.2: dependent but uncorrelated**
>
> Let $X$ take the values $-1$, $0$, $1$ with probability $\frac13$ each, and let $Y = X^2$. Then $Y$ is completely determined by $X$; the two are as far from independent as possible. For instance $P(Y = 0) = \frac13$ but $P(Y = 0 \mid X = 0) = 1$.
>
> Yet $E[X] = 0$, and $XY = X^3$ takes the values $-1$, $0$, $1$ with probability $\frac13$ each, so $E[XY] = 0$. Therefore $\operatorname{cov}(X, Y) = 0 - 0 \cdot E[Y] = 0$.
>
> The scatter diagram explains it: the three points $(-1, 1)$, $(0, 0)$, $(1, 1)$ form a V shape. Large $|x|$ goes with large $y$, but large $x$ (to the right) and small $x$ (to the left) both go with large $y$, and the two tendencies cancel in the average product.

A second example from the course's own quizzes appears in Exercise 16: a random sum $S$ and the number $N$ of its terms can be uncorrelated while $N$ obviously affects the spread of $S$.

So the logic runs one way only: independent implies uncorrelated; uncorrelated tells you nothing about independence by itself. A nonzero covariance, on the other hand, does prove dependence (that is the contrapositive of Theorem 7.2), and we will use exactly this argument in Section 7.9.

## 7.3 The correlation coefficient

### Covariance has the wrong units

If $X$ is a length in metres and $Y$ a mass in kilograms, $\operatorname{cov}(X, Y)$ is measured in metre-kilograms. Change $X$ to centimetres and the covariance becomes 100 times larger, although nothing about the relationship has changed. Tsitsiklis points out that this is the same complaint we had about the variance, and the cure is the same one that led to the standard deviation: rescale.

The natural rescaling is to measure each deviation in units of its own standard deviation. The standardised variables $(X - E[X])/\sigma_X$ and $(Y - E[Y])/\sigma_Y$ have mean 0, variance 1, and no units. Their covariance is the correlation coefficient.

> **Definition 7.2 (correlation coefficient)**
>
> If $X$ and $Y$ have positive variances, their correlation coefficient is $\rho(X, Y) = E\Big[\dfrac{X - E[X]}{\sigma_X}\cdot\dfrac{Y - E[Y]}{\sigma_Y}\Big] = \dfrac{\operatorname{cov}(X, Y)}{\sigma_X\,\sigma_Y}$.

The second form follows by pulling the constants $1/\sigma_X$ and $1/\sigma_Y$ out of the expectation. The Greek letter $\rho$ is read "rho". The definition needs $\sigma_X > 0$ and $\sigma_Y > 0$: a constant random variable has no spread to standardise, and its correlation with anything is undefined. (Its covariance with anything is zero.)

### Invariance under changes of scale

> **Theorem 7.3 (correlation ignores units and origins)**
>
> For constants $a \ne 0$, $b$, $c \ne 0$, $d$: $\rho(aX + b,\ cY + d) = \operatorname{sign}(ac)\,\rho(X, Y)$, where $\operatorname{sign}(ac)$ is $+1$ if $ac > 0$ and $-1$ if $ac < 0$.

**Proof.** By Theorem 7.1, $\operatorname{cov}(aX + b, cY + d) = ac\,\operatorname{cov}(X, Y)$. By the rule for variances of linear functions, $\sigma_{aX + b} = |a|\sigma_X$ and $\sigma_{cY + d} = |c|\sigma_Y$. Dividing,

$$
\rho(aX + b, cY + d) = \frac{ac\,\operatorname{cov}(X, Y)}{|a|\,|c|\,\sigma_X\sigma_Y} = \frac{ac}{|ac|}\,\rho(X, Y). \qquad\blacksquare
$$

So converting metres to centimetres ($a = 100$, $b = 0$) or Celsius to Fahrenheit ($a = 1.8$, $b = 32$) leaves $\rho$ unchanged; reversing the direction of one axis ($a < 0$) flips its sign and nothing else.

### The range of $\rho$

The most useful fact about $\rho$ is that it lives on a fixed scale. Lecture 11 states it and leaves the proof to recitation; the version below follows the alternative proof in the Recitation 12 solutions, which goes through the **Schwarz inequality**.

> **Theorem 7.4 (Schwarz inequality for expectations)**
>
> For any random variables $U$ and $V$ with finite second moments, $(E[UV])^2 \le E[U^2]\,E[V^2]$.

**Proof.** First, $E[UV]$ is a finite number: since $0 \le (|U| - |V|)^2$ we have $|UV| \le \tfrac12(U^2 + V^2)$, and the right side has a finite mean. Now, if $E[V^2] = 0$ then $V = 0$ with probability 1, so $UV = 0$ with probability 1 and both sides are zero. Otherwise, for every real number $\alpha$ the quantity $J(\alpha) = E[(U - \alpha V)^2]$ is the expectation of a square, so $J(\alpha) \ge 0$. Expanding by linearity, $J(\alpha) = E[U^2] - 2\alpha E[UV] + \alpha^2 E[V^2]$, a quadratic in $\alpha$ with positive leading coefficient. Its minimum is at the $\alpha$ where the derivative $-2E[UV] + 2\alpha E[V^2]$ vanishes, namely $\alpha^\ast = E[UV]/E[V^2]$. Substituting,

$$
0 \le J(\alpha^\ast) = E[U^2] - 2\frac{(E[UV])^2}{E[V^2]} + \frac{(E[UV])^2}{E[V^2]} = E[U^2] - \frac{(E[UV])^2}{E[V^2]} .
$$

Multiplying through by the positive number $E[V^2]$ gives the inequality. ∎

> **Theorem 7.5 (range of the correlation coefficient)**
>
> If $X$ and $Y$ have positive variances, then $-1 \le \rho(X, Y) \le 1$. Moreover $|\rho(X, Y)| = 1$ if and only if there is a constant $c \neq 0$ with $Y - E[Y] = c\,(X - E[X])$ with probability 1; then $\rho = 1$ when $c > 0$ and $\rho = -1$ when $c < 0$.

**Proof.** Apply the Schwarz inequality to the deviations $U = X - E[X]$ and $V = Y - E[Y]$. Then $E[UV] = \operatorname{cov}(X, Y)$, $E[U^2] = \sigma_X^2$ and $E[V^2] = \sigma_Y^2$, so $\operatorname{cov}(X, Y)^2 \le \sigma_X^2\sigma_Y^2$. Dividing by $\sigma_X^2\sigma_Y^2$ gives $\rho^2 \le 1$.

For the equality case, swap the roles: $E[U^2] > 0$, so the proof of Theorem 7.4 with $U$ and $V$ exchanged gives $E[(V - \alpha^\ast U)^2] = \sigma_Y^2(1 - \rho^2)$ with $\alpha^\ast = \operatorname{cov}(X, Y)/\sigma_X^2$. If $|\rho| = 1$, the nonnegative random variable $(V - \alpha^\ast U)^2$ has expectation zero, so it is zero with probability 1: $V = \alpha^\ast U$, which is the claimed linear relation with $c = \alpha^\ast$ (nonzero because $\operatorname{cov}(X, Y) = \pm\sigma_X\sigma_Y \neq 0$). Conversely, if $V = cU$ then $\operatorname{cov}(X, Y) = c\sigma_X^2$ and $\sigma_Y = |c|\sigma_X$, so $\rho = c/|c| = \pm 1$. ∎

So $\rho$ is read on a fixed scale. A value near 0 indicates no systematic *linear* relation. A value near $+1$ or $-1$ indicates that the scatter diagram hugs a straight line, rising or falling. The extreme values $\pm 1$ occur exactly when all the probability sits on a line, so that knowing one variable tells you the other exactly; this is the lecture's description of "complete correlation".

> **Worked example 7.3: a signal observed in noise**
>
> A transmitted signal $X$ has mean 0 and variance 4. The receiver observes $Y = X + W$, where the noise $W$ has mean 0, variance 1, and is independent of $X$.
>
> *Covariance.* By bilinearity, $\operatorname{cov}(X, Y) = \operatorname{cov}(X, X) + \operatorname{cov}(X, W) = \operatorname{var}(X) + 0 = 4$, the second term being zero by Theorem 7.2.
>
> *Variance of $Y$.* $X$ and $W$ are independent, so $\operatorname{var}(Y) = 4 + 1 = 5$.
>
> *Correlation.* $\rho(X, Y) = \dfrac{4}{\sqrt{4}\,\sqrt{5}} = \dfrac{2}{\sqrt 5} \approx 0.894$.
>
> If the receiver reports $Y$ in millivolts instead of volts, $Y$ is multiplied by 1000. The covariance becomes 4000, but by Theorem 7.3 the correlation is still $0.894$. If the noise variance were 4 instead of 1, we would get $\rho = 4/(2\cdot 2\sqrt2) = 1/\sqrt 2 \approx 0.707$: more noise, weaker correlation, although the "slope" relating $Y$ to $X$ is still 1.

The interactive below lets you explore exactly this model. It draws 400 sample points of $(X, Y)$ with $X$ standard normal and $Y = \beta X + W$, where $W$ is normal with mean 0 and standard deviation $s$, independent of $X$. The theoretical values are $\operatorname{cov}(X, Y) = \beta$, $\operatorname{var}(Y) = \beta^2 + s^2$ and $\rho = \beta/\sqrt{\beta^2 + s^2}$.

<!-- visual:i7-1 -->

Try three experiments. First, fix $s = 1$ and increase $\beta$: the cloud tilts more steeply and $\rho$ approaches 1, because the signal swamps the noise. Second, fix $\beta = 1$ and shrink $s$ to 0: the points collapse onto a line and $\rho = 1$ exactly. Third, switch to the nonlinear model $Y = \beta X^2 + W$: the cloud becomes a U shape, the dependence is obvious to the eye, and yet $\rho$ is zero up to sampling error. This is Worked example 7.2 in continuous form, since $E[X \cdot X^2] = E[X^3] = 0$ for a standard normal.

> **Warning: what correlation does not say**
>
> A correlation coefficient measures how well a *straight line* describes the joint behaviour, nothing more. $\rho = 0$ does not mean independence (Worked example 7.2). A large $|\rho|$ does not mean a steep slope (in the interactive, $\beta = 0.1$ with $s = 0.01$ gives $\rho \approx 0.995$). And, beyond the course: a correlation between two measured quantities, however strong, does not by itself say that one causes the other; both may be driven by a third variable, as the two sensors of Section 7.1 are driven by the shared power supply.

## 7.4 The variance of a sum

### Two terms

We can now repair the formula from Chapter 4. Let $\tilde X = X - E[X]$ and $\tilde Y = Y - E[Y]$ be the deviations. The deviation of $X + Y$ from its mean is $\tilde X + \tilde Y$, so

$$
\operatorname{var}(X + Y) = E[(\tilde X + \tilde Y)^2] = E[\tilde X^2] + 2E[\tilde X\tilde Y] + E[\tilde Y^2] = \operatorname{var}(X) + \operatorname{var}(Y) + 2\operatorname{cov}(X, Y).
$$

This is exactly the calculation in the proof of Theorem 4.7, except that now we do not assume independence, so the middle term need not vanish. Replacing $Y$ by $-Y$ (and using $\operatorname{cov}(X, -Y) = -\operatorname{cov}(X, Y)$) gives $\operatorname{var}(X - Y) = \operatorname{var}(X) + \operatorname{var}(Y) - 2\operatorname{cov}(X, Y)$.

In terms of the correlation coefficient, $\operatorname{var}(X + Y) = \sigma_X^2 + \sigma_Y^2 + 2\rho\,\sigma_X\sigma_Y$. Since $\rho$ ranges over $[-1, 1]$, the variance of the sum ranges from $(\sigma_X - \sigma_Y)^2$ to $(\sigma_X + \sigma_Y)^2$: standard deviations add when the variables are perfectly positively correlated, subtract when they are perfectly negatively correlated, and combine "like the sides of a right triangle", $\sqrt{\sigma_X^2 + \sigma_Y^2}$, when they are uncorrelated.

<!-- visual:f7-2 -->

The figure plots $\operatorname{var}(X + Y)$ and $\operatorname{var}(X - Y)$ against $\rho$ for $\sigma_X = 3$ and $\sigma_Y = 4$. Both are straight lines in $\rho$. At $\rho = 0$ both equal $9 + 16 = 25$. At $\rho = 1$ the sum has variance $49 = 7^2$ and the difference has variance $1 = 1^2$; at $\rho = -1$ the roles reverse. Notice the practical message: positive correlation makes sums riskier and differences safer, and negative correlation does the opposite. That is why two sensors with a shared error are good for measuring *differences* (the shared error cancels) and poor for averaging.

### Many terms

> **Theorem 7.6 (variance of a sum)**
>
> For random variables $X_1, \ldots, X_n$ with finite variances,
>
> $\displaystyle \operatorname{var}\Big(\sum_{i=1}^n X_i\Big) = \sum_{i=1}^n \operatorname{var}(X_i) + \sum_{(i, j):\, i \ne j} \operatorname{cov}(X_i, X_j) = \sum_{i=1}^n \operatorname{var}(X_i) + 2\sum_{i < j}\operatorname{cov}(X_i, X_j).$

**Proof.** Let $\tilde X_i = X_i - E[X_i]$. The deviation of the sum from its mean is $\sum_i \tilde X_i$. Squaring a sum of $n$ terms produces all $n^2$ products $\tilde X_i\tilde X_j$, one for each *ordered* pair $(i, j)$:

$$
\Big(\sum_{i=1}^n \tilde X_i\Big)^2 = \sum_{i=1}^n\sum_{j=1}^n \tilde X_i\tilde X_j = \sum_{i=1}^n \tilde X_i^2 + \sum_{(i, j):\, i \neq j}\tilde X_i\tilde X_j .
$$

Taking expectations term by term, $E[\tilde X_i^2] = \operatorname{var}(X_i)$ and $E[\tilde X_i\tilde X_j] = \operatorname{cov}(X_i, X_j)$. In the sum over ordered pairs with $i \ne j$, each unordered pair $\{i, j\}$ appears twice, as $(i, j)$ and $(j, i)$, with equal covariances; this gives the second form. ∎

A small point of bookkeeping that the lecture itself makes: in the form with ordered pairs there is *no* factor 2. Tsitsiklis tells the class that the slide's factor 2 in front of the sum over pairs $i \ne j$ is a typo. The factor 2 belongs only in front of the sum over $i < j$. Getting this wrong doubles the covariance contribution, so it is worth checking on a small case: for $n = 2$ the ordered pairs are $(1, 2)$ and $(2, 1)$, giving $\operatorname{cov}(X_1, X_2) + \operatorname{cov}(X_2, X_1) = 2\operatorname{cov}(X_1, X_2)$, as it should.

When all the covariances vanish (in particular when the $X_i$ are independent) the formula reduces to the sum of the variances. When the $X_i$ are identically distributed with common variance $\sigma^2$ and a common covariance $c$ between any two different terms, it becomes $n\sigma^2 + n(n - 1)c$. This form will appear twice more in this chapter.

> **Worked example 7.4: the hat problem, through covariances**
>
> Section 4.12 found that when $n \geq 2$ people pick hats at random, the number $X$ who get their own hat has $\operatorname{var}(X) = 1$. Let us redo the calculation with Theorem 7.6. Write $X = X_1 + \cdots + X_n$ with $X_i = 1$ if person $i$ gets their own hat.
>
> *Variances.* Each $X_i$ is Bernoulli with $p = \frac1n$, so $\operatorname{var}(X_i) = \frac1n\big(1 - \frac1n\big) = \frac{n - 1}{n^2}$.
>
> *Covariances.* For $i \ne j$, $X_iX_j = 1$ exactly when both get their own hats, which has probability $\frac1n\cdot\frac{1}{n - 1}$. So $\operatorname{cov}(X_i, X_j) = \frac{1}{n(n - 1)} - \frac{1}{n^2} = \frac{n - (n - 1)}{n^2(n - 1)} = \frac{1}{n^2(n - 1)}$. It is positive: if person $i$ gets their own hat, the remaining hats are a little more likely to land well, since one wrong hat has been removed from circulation.
>
> *Total.* There are $n(n - 1)$ ordered pairs, so $\operatorname{var}(X) = n\cdot\frac{n - 1}{n^2} + n(n - 1)\cdot\frac{1}{n^2(n - 1)} = \frac{n - 1}{n} + \frac1n = 1$.
>
> For $n = 5$: each variance is $\frac{4}{25} = 0.16$, each covariance $\frac{1}{100} = 0.01$, and $5(0.16) + 20(0.01) = 0.8 + 0.2 = 1$. The tiny covariances matter because there are many of them: 20 pairs contribute a fifth of the total.

> **Worked example 7.5: diversification (beyond the course)**
>
> An investor splits money between two assets with yearly returns $R_1$ and $R_2$, putting a fraction $w$ in the first. The portfolio return is $R = wR_1 + (1 - w)R_2$. Suppose $\sigma_1 = 0.20$, $\sigma_2 = 0.30$ and $\rho(R_1, R_2) = -0.25$, so $\operatorname{cov}(R_1, R_2) = -0.25 \times 0.20 \times 0.30 = -0.015$.
>
> By Theorem 7.6 with the scaled terms $wR_1$ and $(1 - w)R_2$: $\operatorname{var}(R) = w^2\sigma_1^2 + (1 - w)^2\sigma_2^2 + 2w(1 - w)\operatorname{cov}(R_1, R_2) = 0.04w^2 + 0.09(1 - w)^2 - 0.03\,w(1 - w)$.
>
> *Half and half.* At $w = 0.5$: $0.01 + 0.0225 - 0.0075 = 0.025$, a standard deviation of $0.158$, which is below the standard deviation of *either* asset.
>
> *The least risky mix.* Setting the derivative $0.08w - 0.18(1 - w) - 0.03(1 - 2w)$ to zero gives $0.32w = 0.21$, so $w^\ast = 0.65625$. The variance there is $0.021094$ (standard deviation $0.145$). The general formula is $w^\ast = (\sigma_2^2 - c)/(\sigma_1^2 + \sigma_2^2 - 2c)$ with $c = \operatorname{cov}(R_1, R_2)$; here $(0.09 + 0.015)/(0.04 + 0.09 + 0.03) = 0.105/0.16$.
>
> The negative correlation does real work: with $\rho = 0$ the half-and-half portfolio would have variance $0.0325$, and with $\rho = +0.25$ it would have $0.04$.

## 7.5 The conditional expectation as a random variable

### A number that is not known in advance

Chapters 4 and 6 defined the conditional expectation of $X$ given that $Y$ took a particular value $y$:

$$
E[X \mid Y = y] = \sum_x x\,p_{X \mid Y}(x \mid y) \quad\text{(discrete)}, \qquad E[X \mid Y = y] = \int_{-\infty}^{\infty} x\,f_{X \mid Y}(x \mid y)\,dx \quad\text{(continuous)}.
$$

It is an ordinary expectation, computed with the probabilities of the conditional universe in which we have been told that $Y = y$. Lecture 12 takes this familiar object and looks at it from a new angle.

Return to the stick of Lecture 12 (the same experiment as Worked example 6.7, but with the lecture's names for the two break points, which are the reverse of Chapter 6's). A stick of length $\ell$ is broken at a point $Y$ chosen uniformly on $[0, \ell]$, and we keep the left piece, of length $Y$. That piece is broken again at a point $X$ chosen uniformly on $[0, Y]$, and we keep the left piece, of length $X$. If we are told that $Y = y$, then $X$ is uniform on $[0, y]$ and its conditional expectation is the midpoint:

$$
E[X \mid Y = y] = \frac{y}{2}, \qquad 0 < y \le \ell .
$$

This is an equality between *numbers*. Tsitsiklis's illustration: if the first break is at 3.5, the expected position of the second break is 1.75.

Now ask the question *before* the experiment. What will the conditional expectation of $X$ be, once we learn where the first break is? The honest answer is "half of whatever $Y$ turns out to be". That answer is not a number; it depends on the outcome of the experiment through $Y$. It is a random variable, and we write it as

$$
E[X \mid Y] = \frac{Y}{2} .
$$

> **Definition 7.3 (conditional expectation given a random variable)**
>
> Let $g(y) = E[X \mid Y = y]$ for every value $y$ that $Y$ can take. The conditional expectation of $X$ given $Y$ is the random variable $E[X \mid Y] = g(Y)$. It takes the value $E[X \mid Y = y]$ whenever $Y$ takes the value $y$.

Three points about notation are worth fixing now, because the rest of the chapter depends on them.

- $E[X \mid Y = y]$, with a lowercase $y$, is a number (one for each $y$). $E[X \mid Y]$, with a capital $Y$, is a random variable.
- $E[X \mid Y]$ is a *function of $Y$*. Once you learn the value of $Y$, you know its value; you do not need to know $X$. In this sense $X$ has been "averaged out" and only $Y$ remains.
- To find $E[X \mid Y]$ in practice, follow the Quiz 2 review slides: first compute $E[X \mid Y = y]$ as a formula in $y$, then replace $y$ by $Y$.

Being a random variable, $E[X \mid Y]$ has a distribution. In the discrete case its PMF is found by the method of Section 4.7 for a function of a random variable: $P(E[X \mid Y] = v) = \sum_{y:\, g(y) = v} p_Y(y)$.

> **Worked example 7.6: the distribution of a conditional expectation**
>
> Return to the parcels of Worked example 7.1. Given $Y = 0$ (a short stop), the conditional PMF of $X$ is the $Y = 0$ column divided by $p_Y(0) = 0.5$: $p_{X \mid Y}(1 \mid 0) = 0.5$, $p_{X \mid Y}(2 \mid 0) = 0.3$, $p_{X \mid Y}(3 \mid 0) = 0.2$. So $E[X \mid Y = 0] = 0.5 + 0.6 + 0.6 = 1.7$.
>
> Given $Y = 1$ (a long stop), the conditional PMF is $0.1$, $0.3$, $0.6$, and $E[X \mid Y = 1] = 0.1 + 0.6 + 1.8 = 2.5$.
>
> So $g(0) = 1.7$, $g(1) = 2.5$, and $E[X \mid Y] = g(Y)$ is the random variable equal to $1.7$ with probability $p_Y(0) = 0.5$ and to $2.5$ with probability $0.5$. As a formula in $Y$, $E[X \mid Y] = 1.7 + 0.8\,Y$, because $Y$ only takes the values 0 and 1.

The figure below shows the stick example as a picture of the plane. Each possible outcome is a point $(y, x)$ with $0 \le x \le y \le \ell$, a triangle. For each vertical slice (a fixed value $y$ of the first break), $X$ is uniform along the slice, and $E[X \mid Y = y]$ is the midpoint of the slice. The midpoints lie on the line $x = y/2$. Drawing that line is drawing the function $g$; plugging in the random $Y$ turns it into the random variable $E[X \mid Y]$.

<!-- visual:f7-3 -->

### Properties

Every rule about expectations holds in each conditional universe, because a conditional PMF or density is a genuine PMF or density. Lecture 12 makes the point in general terms; the following list collects the consequences we need.

> **Theorem 7.7 (properties of conditional expectation)**
>
> For random variables $X$, $Z$, $Y$ with finite means, constants $a$, $b$, $c$ and any function $h$ (for which $h(Y)X$ also has a finite mean, in property 2):
>
> 1. (Linearity) $E[aX + bZ + c \mid Y] = a\,E[X \mid Y] + b\,E[Z \mid Y] + c$.
> 2. (Known factors come out) $E[h(Y) \mid Y] = h(Y)$ and, more generally, $E[h(Y)\,X \mid Y] = h(Y)\,E[X \mid Y]$.
> 3. (Independence) If $X$ and $Y$ are independent, then $E[X \mid Y] = E[X]$, a constant.

**Proof.** Each statement is an equality between random variables that are functions of $Y$, so it suffices to check it when $Y = y$, for each value $y$.

1. In the universe $Y = y$, linearity of expectation gives $E[aX + bZ + c \mid Y = y] = aE[X \mid Y = y] + bE[Z \mid Y = y] + c$.

2. Given $Y = y$, the quantity $h(Y)$ is the fixed number $h(y)$; a number comes out of an expectation, so $E[h(Y)X \mid Y = y] = h(y)E[X \mid Y = y]$. Taking $X = 1$ gives the first claim.

3. Independence means $p_{X \mid Y}(x \mid y) = p_X(x)$ (or $f_{X \mid Y} = f_X$) for every $y$, so $E[X \mid Y = y] = E[X]$ for every $y$. ∎

Property 3 has no converse. In Worked example 7.2, with $X \in \{-1, 0, 1\}$ and $Y = X^2$: given $Y = 1$, $X$ is $\pm 1$ with equal probabilities, so $E[X \mid Y = 1] = 0$, and given $Y = 0$, $X = 0$. Hence $E[X \mid Y] = 0$ is constant even though $Y$ is a function of $X$. Exercise 7 explores what kind of random variable $E[X \mid Y]$ can be.

## 7.6 The law of iterated expectations

### The expectation of a conditional expectation

Since $E[X \mid Y]$ is a random variable, it has an expectation of its own. What is it?

> **Theorem 7.8 (law of iterated expectations)**
>
> If $X$ has a finite mean, then $E\big[E[X \mid Y]\big] = E[X]$.

**Proof.** $E[X \mid Y] = g(Y)$ is a function of $Y$, so by the expected value rule its expectation is, in the discrete case,

$$
E\big[E[X \mid Y]\big] = E[g(Y)] = \sum_y g(y)\,p_Y(y) = \sum_y E[X \mid Y = y]\,p_Y(y) = E[X],
$$

where the last step is the total expectation theorem of Section 4.8 applied to the partition of the sample space into the events $\{Y = y\}$. In the continuous case the sum is an integral, $\int E[X \mid Y = y]\,f_Y(y)\,dy$, which equals $E[X]$ by Theorem 6.2. ∎

As the proof shows, nothing new has been discovered. In the lecture's words, this is "just our total expectation theorem, but written in more abstract notation". Its moral, also in the lecture's words: "the expected value of the conditional expectation is the expectation itself". The new notation earns its keep because it lets us manipulate conditional expectations algebraically, as random variables, and that is what makes Sections 7.7 to 7.9 short.

*Stick.* $E[X] = E\big[E[X \mid Y]\big] = E[Y/2] = \frac12 E[Y] = \frac12\cdot\frac{\ell}{2} = \frac{\ell}{4}$. Worked example 6.7 found this by computing the marginal density of the second break point and integrating; the law of iterated expectations needs one line. On average the first break leaves half the stick, and the second break leaves half of that.

*Parcels.* $E\big[E[X \mid Y]\big] = 0.5(1.7) + 0.5(2.5) = 2.1 = E[X]$, as computed directly in Worked example 7.1.

> **Worked example 7.7: averaging section averages**
>
> (Modelled on the two-section quiz example of Lecture 12, with new numbers.) A class has two sections. Section 1 has 15 students, whose quiz average is 84. Section 2 has 25 students, whose average is 68. We pick one of the 40 students at random, all equally likely. Let $X$ be the student's score and $Y$ the section number.
>
> *Directly.* The total of all scores is $15 \times 84 + 25 \times 68 = 1260 + 1700 = 2960$, so $E[X] = 2960/40 = 74$.
>
> *Conditionally.* Given $Y = 1$ we pick uniformly within section 1, so $E[X \mid Y = 1] = 84$; similarly $E[X \mid Y = 2] = 68$. Hence $E[X \mid Y]$ is the random variable equal to 84 with probability $\frac{15}{40} = \frac38$ and to 68 with probability $\frac58$.
>
> *Iterated.* $E\big[E[X \mid Y]\big] = \frac38(84) + \frac58(68) = 31.5 + 42.5 = 74$.
>
> The overall average is the average of the section averages, each weighted by the section's share of the students, not by $\frac12$. (The unweighted average $(84 + 68)/2 = 76$ is wrong because the larger section has the lower average.)

### Conditioning on more than one variable

Recitation 13 asks for three generalisations of the law. Here $E[Z \mid X, Y]$ means the random variable that equals $E[Z \mid X = x, Y = y]$ whenever $X = x$ and $Y = y$; it is a function of the pair $(X, Y)$.

> **Theorem 7.9 (iterated expectations, generalised)**
>
> For random variables $X$, $Y$, $Z$, with $Z$ having a finite mean:
>
> 1. $E[Z] = E\big[E[Z \mid X, Y]\big]$.
> 2. $E[Z \mid X] = E\big[E[Z \mid X, Y] \mid X\big]$.
> 3. $E[Z] = E\Big[E\big[E[Z \mid X, Y] \mid X\big]\Big]$.

**Proof (discrete case, following the Recitation 13 solutions).** (1) $E[Z \mid X, Y]$ is a function of $(X, Y)$ that equals $\sum_z z\,p_{Z \mid X, Y}(z \mid x, y)$ when $(X, Y) = (x, y)$. By the expected value rule,

$$
E\big[E[Z \mid X, Y]\big] = \sum_x\sum_y\Big(\sum_z z\,p_{Z \mid X,Y}(z \mid x, y)\Big)p_{X,Y}(x, y) = \sum_x\sum_y\sum_z z\,p_{X,Y,Z}(x, y, z) = E[Z],
$$

using the multiplication rule $p_{Z \mid X,Y}\,p_{X,Y} = p_{X,Y,Z}$.

(2) Fix a value $x$ and work in the universe $X = x$. There, $E[Z \mid X, Y]$ takes the value $E[Z \mid X = x, Y = y]$ when $Y = y$, which happens with conditional probability $p_{Y \mid X}(y \mid x)$. So

$$
E\big[E[Z \mid X, Y] \mid X = x\big] = \sum_y\sum_z z\,p_{Z \mid X, Y}(z \mid x, y)\,p_{Y \mid X}(y \mid x) = \sum_y\sum_z z\,p_{Y, Z \mid X}(y, z \mid x) = E[Z \mid X = x].
$$

The middle step is the multiplication rule inside the universe $X = x$. Since this holds for every $x$, the two random variables in (2) are equal.

(3) Take expectations of both sides of (2) and apply Theorem 7.8 to the left side. ∎

Statement 2 is the law of iterated expectations carried out entirely inside the universe where $X$ is known. A useful way to remember all three: when you average in stages, the result is determined by the *coarsest* information that remains. Averaging first over $Z$ with $(X, Y)$ known, and then over $Y$ with only $X$ known, is the same as averaging over $Z$ with only $X$ known.

> **Worked example 7.8: a coin whose bias is uncertain**
>
> (Modelled on Problem 4 of the Fall 2009 Quiz 2, with a different prior.) A coin's probability of heads is itself a random variable $Q$ with density $f_Q(q) = 3q^2$ for $0 \le q \le 1$. We toss the coin once; $X = 1$ for heads and $X = 0$ for tails. Given $Q = q$, $X$ is Bernoulli with parameter $q$.
>
> *Moments of $Q$.* $E[Q] = \int_0^1 3q^3\,dq = \frac34$, $E[Q^2] = \int_0^1 3q^4\,dq = \frac35$, so $\operatorname{var}(Q) = \frac35 - \frac{9}{16} = \frac{48 - 45}{80} = \frac{3}{80}$.
>
> *Mean of $X$.* $E[X \mid Q = q] = q$, so $E[X \mid Q] = Q$ and, by iterated expectations, $E[X] = E[Q] = \frac34$. Since $X$ is Bernoulli, this is also $P(X = 1)$, and $\operatorname{var}(X) = \frac34\cdot\frac14 = \frac{3}{16}$.
>
> *Covariance of $X$ and $Q$.* We need $E[XQ]$. Condition on $Q$ and take out the known factor (Theorem 7.7, part 2): $E[XQ \mid Q] = Q\,E[X \mid Q] = Q^2$. Then $E[XQ] = E[Q^2] = \frac35$, and $\operatorname{cov}(X, Q) = \frac35 - \frac34\cdot\frac34 = \frac{3}{80}$.
>
> *Correlation.* $\rho(X, Q) = \dfrac{3/80}{\sqrt{(3/16)(3/80)}} = \sqrt{\dfrac{3/80}{3/16}} = \sqrt{\dfrac{16}{80}} = \dfrac{1}{\sqrt5} \approx 0.447$.
>
> Notice that $\operatorname{cov}(X, Q) = \operatorname{var}(Q)$. That is no accident: the same steps give $\operatorname{cov}(X, Q) = E[Q^2] - (E[Q])^2$ for any prior on $Q$. A single toss is only weakly informative about the bias, which is why the correlation is well below 1.

## 7.7 Conditional variance and the law of total variance

### The variance inside a conditional universe

In the universe where $Y = y$, the conditional distribution of $X$ has a mean, $E[X \mid Y = y]$, and it also has a spread. The **conditional variance** measures that spread with the conditional probabilities:

$$
\operatorname{var}(X \mid Y = y) = E\Big[\big(X - E[X \mid Y = y]\big)^2 \;\Big|\; Y = y\Big].
$$

Since a conditional distribution is a distribution, the usual shortcut applies inside it:

$$
\operatorname{var}(X \mid Y = y) = E[X^2 \mid Y = y] - \big(E[X \mid Y = y]\big)^2 .
$$

Lecture 12 then repeats the "mental gymnastics" of Section 7.5. Before the experiment, we do not know which conditional universe we will end up in, so we do not know which conditional variance will apply. The **conditional variance** $\operatorname{var}(X \mid Y)$ is the random variable that takes the value $\operatorname{var}(X \mid Y = y)$ whenever $Y = y$. Like $E[X \mid Y]$, it is a function of $Y$, and the shortcut holds between random variables:

$$
\operatorname{var}(X \mid Y) = E[X^2 \mid Y] - \big(E[X \mid Y]\big)^2 .
$$

*Stick.* Given $Y = y$, $X$ is uniform on $[0, y]$, so $\operatorname{var}(X \mid Y = y) = y^2/12$ and $\operatorname{var}(X \mid Y) = Y^2/12$.

*Parcels.* Given $Y = 0$: $E[X^2 \mid Y = 0] = 0.5(1) + 0.3(4) + 0.2(9) = 3.5$, so $\operatorname{var}(X \mid Y = 0) = 3.5 - 1.7^2 = 0.61$. Given $Y = 1$: $E[X^2 \mid Y = 1] = 0.1 + 1.2 + 5.4 = 6.7$, so $\operatorname{var}(X \mid Y = 1) = 6.7 - 2.5^2 = 0.45$.

### A tempting guess, and the correct law

The law of iterated expectations says the mean of the conditional means is the mean. Is the variance equal to the mean of the conditional variances? Tsitsiklis raises the guess in the lecture and immediately says it is not true. A one-line counterexample: let $Y = X$. Given $Y = y$, $X$ is the constant $y$, so every conditional variance is 0 and $E[\operatorname{var}(X \mid Y)] = 0$, while $\operatorname{var}(X)$ is positive whenever $X$ is not constant. Something is missing, and the missing piece is the variability of the conditional means themselves.

> **Theorem 7.10 (law of total variance)**
>
> If $X$ has a finite variance, then $\operatorname{var}(X) = E\big[\operatorname{var}(X \mid Y)\big] + \operatorname{var}\big(E[X \mid Y]\big)$.

**Proof.** The lecture calls the proof "4 and 1/2 lines of algebra"; the challenge is to know, at each step, which objects are numbers and which are random variables.

(a) For any random variable, $\operatorname{var}(X) = E[X^2] - (E[X])^2$. This is a statement about numbers.

(b) The same formula applied inside each conditional universe, written as an equality of random variables: $\operatorname{var}(X \mid Y) = E[X^2 \mid Y] - (E[X \mid Y])^2$.

(c) Take expectations of both sides of (b). On the right, $E\big[E[X^2 \mid Y]\big] = E[X^2]$ by the law of iterated expectations applied to the random variable $X^2$. So

$$
E\big[\operatorname{var}(X \mid Y)\big] = E[X^2] - E\big[(E[X \mid Y])^2\big].
$$

(d) Now apply (a) to the random variable $E[X \mid Y]$. Its mean is $E[X]$ by the law of iterated expectations, so

$$
\operatorname{var}\big(E[X \mid Y]\big) = E\big[(E[X \mid Y])^2\big] - (E[X])^2 .
$$

Add (c) and (d). The terms $E[(E[X \mid Y])^2]$ cancel, leaving $E[X^2] - (E[X])^2$, which is $\operatorname{var}(X)$ by (a). ∎

The lecture is candid that this is one of those proofs that "do not convey any intuition", and that a deeper interpretation (the conditional expectation as an estimate of $X$ from $Y$, and the conditional variance as the size of the estimation error) belongs to the later part of the course on inference. Exercise 9 gives a first taste. For now, the intuition comes from examples.

### Within and between

> **Worked example 7.9: the spread of scores in two sections**
>
> Continue Worked example 7.7. Suppose that within section 1 the scores have variance 25 (standard deviation 5) and within section 2 they have variance 49 (standard deviation 7). That is, $\operatorname{var}(X \mid Y = 1) = 25$ and $\operatorname{var}(X \mid Y = 2) = 49$.
>
> *Average variance within sections.* $\operatorname{var}(X \mid Y)$ is 25 with probability $\frac38$ and 49 with probability $\frac58$, so $E[\operatorname{var}(X \mid Y)] = \frac38(25) + \frac58(49) = \frac{75 + 245}{8} = 40$.
>
> *Variance between sections.* $E[X \mid Y]$ is 84 or 68 with probabilities $\frac38$, $\frac58$, and its mean is 74. So $\operatorname{var}(E[X \mid Y]) = \frac38(84 - 74)^2 + \frac58(68 - 74)^2 = \frac{300 + 180}{8} = 60$.
>
> *Total.* $\operatorname{var}(X) = 40 + 60 = 100$, so the scores of the whole class have standard deviation 10, larger than in either section.

This is the interpretation the lecture draws from its own two-section example. The total variability of scores in the class has two sources that can be quantified and added. The first term, $E[\operatorname{var}(X \mid Y)]$, is the *average variability within sections*: how widely scores spread inside a typical section. The second term, $\operatorname{var}(E[X \mid Y])$, is the *variability between sections*: how different the section means are from one another. Here 60 percent of the variance comes from the sections being different, even though each section on its own is fairly tight.

For two groups there is a tidy formula for the between term. Let the groups have probabilities $p$ and $1 - p$, means $\mu_1$ and $\mu_2$, and overall mean $\mu = p\mu_1 + (1 - p)\mu_2$. Then $\mu_1 - \mu = (1 - p)(\mu_1 - \mu_2)$ and $\mu_2 - \mu = -p(\mu_1 - \mu_2)$, so

$$
\operatorname{var}(E[X \mid Y]) = p(1 - p)^2(\mu_1 - \mu_2)^2 + (1 - p)p^2(\mu_1 - \mu_2)^2 = p(1 - p)(\mu_1 - \mu_2)^2 .
$$

Check: $\frac38\cdot\frac58\cdot 16^2 = \frac{15}{64}\cdot 256 = 60$.

The interactive below lets you change the two sections and watch the decomposition. The curves are drawn as normal bell shapes for illustration only; the decomposition itself does not depend on the shape of the score distributions within sections, only on their means and variances.

<!-- visual:i7-2 -->

Things to try: pull the two means together and watch the between term fall to zero while the within term is untouched; set both within-section standard deviations to zero and see all the variance become "between"; move the proportion to 0 or 1 and see the between term vanish because only one section remains. The between term is largest, for fixed means, when the groups are equal in size ($p(1 - p)$ is largest at $p = \frac12$).

### Divide and conquer

The law of total variance is also a computational tool: introduce a $Y$ that makes the conditional problems easy, solve them, and add. Lecture 12 demonstrates this on a density made of two flat pieces. Here is the same idea with different numbers.

> **Worked example 7.10: a two-piece density**
>
> Let $X$ have density $f_X(x) = \frac18$ for $0 \le x \le 2$ and $f_X(x) = \frac38$ for $2 < x \le 4$ (and 0 elsewhere). The two pieces have areas $\frac14$ and $\frac34$.
>
> *A convenient $Y$.* Let $Y = 1$ if $X \le 2$ and $Y = 2$ if $X > 2$. Then $Y$ is a function of $X$, with $P(Y = 1) = \frac14$ and $P(Y = 2) = \frac34$. Given $Y = 1$, $X$ is uniform on $[0, 2]$; given $Y = 2$, $X$ is uniform on $(2, 4]$.
>
> *Conditional pieces.* $E[X \mid Y = 1] = 1$ and $E[X \mid Y = 2] = 3$. Both conditional ranges have length 2, so $\operatorname{var}(X \mid Y = 1) = \operatorname{var}(X \mid Y = 2) = \frac{2^2}{12} = \frac13$.
>
> *Assemble.* $E[X] = \frac14(1) + \frac34(3) = \frac52$. The conditional variance is the constant $\frac13$, so $E[\operatorname{var}(X \mid Y)] = \frac13$. The between term is $p(1 - p)(\mu_1 - \mu_2)^2 = \frac14\cdot\frac34\cdot 4 = \frac34$. So $\operatorname{var}(X) = \frac13 + \frac34 = \frac{13}{12}$.
>
> *Check by integration.* $E[X^2] = \int_0^2 \frac{x^2}{8}\,dx + \int_2^4 \frac{3x^2}{8}\,dx = \frac{8}{24} + \frac{3(64 - 8)}{24} = \frac13 + 7 = \frac{22}{3}$, and $\frac{22}{3} - \frac{25}{4} = \frac{88 - 75}{12} = \frac{13}{12}$.

*Parcels, a quick check.* $E[\operatorname{var}(X \mid Y)] = 0.5(0.61) + 0.5(0.45) = 0.53$ and $\operatorname{var}(E[X \mid Y]) = 0.5(1.7 - 2.1)^2 + 0.5(2.5 - 2.1)^2 = 0.16$. Their sum is $0.69$, which matches $\operatorname{var}(X) = E[X^2] - 2.1^2 = 5.1 - 4.41 = 0.69$ computed from the marginal PMF.

> **Worked example 7.11: the variance in the stick-breaking problem**
>
> (Recitation 13, Problem 2, and the recitation video of the same name.) For the stick of Section 7.5, $E[X \mid Y] = Y/2$ and $\operatorname{var}(X \mid Y) = Y^2/12$, where $Y$ is uniform on $[0, \ell]$ with $E[Y] = \ell/2$ and $\operatorname{var}(Y) = \ell^2/12$.
>
> *Within term.* $E\big[Y^2/12\big] = \frac{1}{12}E[Y^2]$, and $E[Y^2] = \operatorname{var}(Y) + (E[Y])^2 = \frac{\ell^2}{12} + \frac{\ell^2}{4} = \frac{\ell^2}{3}$. So $E[\operatorname{var}(X \mid Y)] = \frac{\ell^2}{36}$.
>
> *Between term.* $\operatorname{var}(Y/2) = \frac14\operatorname{var}(Y) = \frac{\ell^2}{48}$.
>
> *Total.* $\operatorname{var}(X) = \frac{\ell^2}{36} + \frac{\ell^2}{48} = \frac{4\ell^2 + 3\ell^2}{144} = \frac{7\ell^2}{144}$.
>
> *Numbers.* For a stick of length $\ell = 12$ cm: $E[X] = 3$ cm and $\operatorname{var}(X) = 7$ cm², standard deviation $\sqrt 7 \approx 2.65$ cm. *Check another way:* $E[X^2] = E\big[E[X^2 \mid Y]\big] = E[Y^2/3] = \frac{\ell^2}{9} = 16$, and $16 - 3^2 = 7$.

The recitation draws a lesson worth repeating: the expected length $\ell/4$ is easy to guess, the variance $7\ell^2/144$ is not, and conditioning on the right variable is what makes it easy. Conditioning on the first break turns the second stage into a plain uniform problem.

### Choosing what to condition on

The tutorial on using the conditional expectation and variance gives a geometric rule of thumb: when $(X, Y)$ is uniform on a region, condition on the variable whose slices of the region have constant length, because then the conditional variance is a constant.

> **Worked example 7.12: the variance of a sum by conditioning**
>
> (Modelled on the tutorial "Using the Conditional Expectation and Variance", with a different region.) Let $X$ be uniform on $[0, 2]$ and, given $X = x$, let $Y$ be uniform on $[x, x + 3]$. Then $f_{X,Y}(x, y) = \frac12\cdot\frac13 = \frac16$ on the parallelogram $0 \le x \le 2$, $x \le y \le x + 3$, whose area is 6. Find $\operatorname{var}(X + Y)$.
>
> *Which variable?* Vertical slices (fixed $x$) all have length 3. Horizontal slices (fixed $y$) have length $y$ for $0 \le y \le 2$, length 2 for $2 \le y \le 3$ and length $5 - y$ for $3 \le y \le 5$. Condition on $X$.
>
> *Conditional mean.* Given $X$, the term $X$ is a known constant, so $E[X + Y \mid X] = X + E[Y \mid X] = X + \big(X + \frac32\big) = 2X + \frac32$.
>
> *Conditional variance.* A known constant shifts but does not spread: $\operatorname{var}(X + Y \mid X) = \operatorname{var}(Y \mid X) = \frac{3^2}{12} = \frac34$.
>
> *Assemble.* $\operatorname{var}(X + Y) = E\big[\tfrac34\big] + \operatorname{var}\big(2X + \tfrac32\big) = \frac34 + 4\operatorname{var}(X) = \frac34 + 4\cdot\frac{4}{12} = \frac34 + \frac43 = \frac{25}{12}$.
>
> *Check with covariances.* Write $Y = X + U$ with $U$ uniform on $[0, 3]$ and independent of $X$ (this describes the same joint law). Then $\operatorname{var}(X) = \frac13$, $\operatorname{var}(Y) = \frac13 + \frac34 = \frac{13}{12}$, $\operatorname{cov}(X, Y) = \operatorname{var}(X) = \frac13$, and $\operatorname{var}(X + Y) = \frac{4}{12} + \frac{13}{12} + 2\cdot\frac{4}{12} = \frac{25}{12}$.

A second rule of thumb, from the tutorial on a coin with random bias: when the randomness comes in layers, with one layer depending on the layer above it, condition on the layer above. Once the upper layer is known, the lower one is usually a standard problem. The next two sections apply this rule to sums of a random number of terms and to coins of random bias.

## 7.8 Sums of a random number of random variables

### The problem

Lecture 12 ends with a shopping trip. You visit a random number $N$ of bookstores, and in store $i$ you spend a random amount $X_i$. Your total spending is

$$
Y = X_1 + X_2 + \cdots + X_N ,
$$

with the convention that $Y = 0$ if $N = 0$. The same structure describes the total claims an insurer pays in a week (a random number of claims, each of random size), the total number of bytes sent through a router in a second (a random number of packets, each of random length), and the shop takings of Section 7.1.

The twist is that the number of terms is random. Linearity of expectation was established for a fixed number of terms, so we cannot simply write $E[Y] = E[X_1] + \cdots + E[X_N]$: with a random upper limit, the right-hand side is not even a number. The tutorial on a random number of coin flips is emphatic on this point. The way out is the rule of thumb from the end of Section 7.7: condition on the upper layer, here $N$. In the conditional universe where $N = n$ is known, the sum has a fixed number of terms and the old rules apply.

### Assumptions

We assume, as the lecture does:

- $N$ is a random variable taking nonnegative integer values, with finite mean and variance.
- $X_1, X_2, \ldots$ are independent and identically distributed (i.i.d.), each with the distribution of a generic $X$ with finite mean $E[X]$ and variance $\operatorname{var}(X)$.
- $N$ is independent of the whole sequence $X_1, X_2, \ldots$. In the lecture's words, how much you spend once you enter a store has nothing to do with how many stores you are visiting.

### The mean

> **Theorem 7.11 (mean of a random sum)**
>
> Under the assumptions above, $E[Y \mid N] = N\,E[X]$ and $E[Y] = E[N]\,E[X]$.

**Proof.** Fix a value $n$ of $N$. In the universe $N = n$, the sum has exactly $n$ terms, so we may replace the random upper limit by the number $n$:

$$
E[Y \mid N = n] = E[X_1 + \cdots + X_n \mid N = n] = E[X_1 + \cdots + X_n] = E[X_1] + \cdots + E[X_n] = n\,E[X].
$$

The second equality is where independence is used: $N$ is independent of $X_1, \ldots, X_n$, so learning that $N = n$ does not change their joint distribution, and the conditioning can be dropped. The third is linearity for a fixed number of terms, and the fourth uses the identical distributions. (For $n = 0$ the sum is empty and both sides are 0.)

So the function $g(n) = E[Y \mid N = n]$ is $g(n) = nE[X]$, and by Definition 7.3, $E[Y \mid N] = g(N) = N\,E[X]$. By the law of iterated expectations, $E[Y] = E[N\,E[X]] = E[X]\,E[N]$, since $E[X]$ is a number and comes out of the expectation. ∎

This is the answer you would guess: if you expect to visit 10 stores and to spend 100 in each, you expect to spend 1000. Tsitsiklis notes that this is one of the cases where reasoning "on the average" gives the right answer. It will not be so for the variance.

### The variance

> **Theorem 7.12 (variance of a random sum)**
>
> Under the same assumptions, $\operatorname{var}(Y \mid N) = N\operatorname{var}(X)$ and $\operatorname{var}(Y) = E[N]\operatorname{var}(X) + (E[X])^2\operatorname{var}(N)$.

**Proof.** We need the two terms of the law of total variance, conditioning on $N$.

*Variance of the conditional mean.* By Theorem 7.11, $E[Y \mid N] = N E[X]$, a random variable equal to the number $E[X]$ times $N$. A constant factor comes out of a variance squared, so $\operatorname{var}(E[Y \mid N]) = (E[X])^2\operatorname{var}(N)$.

*Mean of the conditional variance.* In the universe $N = n$, as before, the conditioning can be dropped and the sum has $n$ independent terms, so its variance is the sum of the variances:

$$
\operatorname{var}(Y \mid N = n) = \operatorname{var}(X_1 + \cdots + X_n) = n\operatorname{var}(X).
$$

Hence $\operatorname{var}(Y \mid N) = N\operatorname{var}(X)$, and since $\operatorname{var}(X)$ is a number, $E[\operatorname{var}(Y \mid N)] = E[N]\operatorname{var}(X)$.

Adding the two terms (Theorem 7.10) gives the formula. ∎

The two terms have the lecture's interpretation. $E[N]\operatorname{var}(X)$ is the variability due to the randomness *inside* the individual stores, accumulated over the expected number of stores. $(E[X])^2\operatorname{var}(N)$ is the variability due to not knowing *how many* stores you will visit: each extra store adds about $E[X]$ to the total, so uncertainty in $N$ is magnified by $E[X]$, and squared because variances scale with squares.

Two special cases make good sanity checks. If $N$ is the constant $n$, then $\operatorname{var}(N) = 0$ and the formula reduces to $n\operatorname{var}(X)$, the variance of a fixed sum of $n$ independent terms. If every $X_i$ is the constant $c$, then $\operatorname{var}(X) = 0$, $Y = cN$, and the formula gives $c^2\operatorname{var}(N)$, as it must.

> **Worked example 7.13: a die decides the number of tosses**
>
> (Modelled on the tutorial "A Random Number of Coin Flips", with different dice and coin.) Roll a fair four-sided die with faces 1 to 4, and let $N$ be the result. Then toss a coin $N$ times, where the coin shows heads with probability $\frac13$. Let $H$ be the number of heads.
>
> *Set-up.* $H = X_1 + \cdots + X_N$ with $X_i = 1$ if toss $i$ is heads. The $X_i$ are i.i.d. Bernoulli with $E[X] = \frac13$ and $\operatorname{var}(X) = \frac13\cdot\frac23 = \frac29$, and independent of the die.
>
> *The die.* $N$ is uniform on $\{1, 2, 3, 4\}$, so $E[N] = \frac52$ and, by the formula $\operatorname{var}(N) = \frac{(b - a)(b - a + 2)}{12}$ for a discrete uniform on $\{a, \ldots, b\}$, $\operatorname{var}(N) = \frac{3\cdot 5}{12} = \frac54$.
>
> *Mean.* $E[H] = E[N]E[X] = \frac52\cdot\frac13 = \frac56$.
>
> *Variance.* $\operatorname{var}(H) = E[N]\operatorname{var}(X) + (E[X])^2\operatorname{var}(N) = \frac52\cdot\frac29 + \frac19\cdot\frac54 = \frac59 + \frac{5}{36} = \frac{25}{36}$. The standard deviation is $\frac56$, which happens to equal the mean.
>
> *Check by brute force.* $P(H = k) = \frac14\sum_{n=1}^{4}\binom{n}{k}\big(\frac13\big)^k\big(\frac23\big)^{n - k}$. For example $P(H = 0) = \frac14\big(\frac23 + \frac49 + \frac{8}{27} + \frac{16}{81}\big) = \frac14\cdot\frac{130}{81} = \frac{65}{162} \approx 0.401$. Computing all five probabilities this way and then the mean and variance from the PMF reproduces $\frac56$ and $\frac{25}{36}$ (the verification script does it exactly).
>
> *Two dice.* If instead we roll two such dice and toss the coin as many times as the total, the tutorial's trick applies: think of two people, each rolling one die and tossing that many times in separate rooms. Their head counts are independent copies of $H$, so the mean doubles to $\frac53$ and, by independence, the variance doubles to $\frac{25}{18}$. The formula agrees: with $N = N_1 + N_2$, $E[N] = 5$ and $\operatorname{var}(N) = \frac52$, giving $5\cdot\frac29 + \frac19\cdot\frac52 = \frac{10}{9} + \frac{5}{18} = \frac{25}{18}$.

The figure shows the PMF of $H$ from this example, with each bar split into the contributions of the four values of $N$. It shows what the formulas summarise: the distribution of $H$ is a mixture of four binomial distributions, one for each die result, weighted by $\frac14$ each.

<!-- visual:f7-4 -->

> **Worked example 7.14: widgets, boxes, crates and trucks**
>
> (Modelled on Recitation 13, Problem 3, and the recitation video "Widgets and Crates", with new numbers and an extra level.) Widgets are packed in boxes and boxes in crates. The number of widgets in a box has mean 12 and variance 9; the number $N$ of boxes in a crate has mean 8 and variance 4; all these counts are independent. Let $T$ be the number of widgets in a crate.
>
> *One crate.* $T = X_1 + \cdots + X_N$ with $E[X] = 12$, $\operatorname{var}(X) = 9$. So $E[T] = 8 \times 12 = 96$ and $\operatorname{var}(T) = 8 \times 9 + 12^2 \times 4 = 72 + 576 = 648$, a standard deviation of about $25.5$.
>
> Notice where the variance comes from: only 72 of the 648 is due to box-to-box variation in widgets; 576 is due to not knowing how many boxes are in the crate. If a manager wanted more predictable crates, fixing the number of boxes would help far more than making the boxes more uniform.
>
> *A truck of crates.* Now a truck carries $M$ crates, with $E[M] = 5$ and $\operatorname{var}(M) = 1$, independent of everything else. The total number of widgets on the truck is $W = T_1 + \cdots + T_M$, where the crate totals $T_j$ are i.i.d. copies of $T$, independent of $M$. The same theorems apply one level up, with $T$ playing the role of $X$: $E[W] = 5 \times 96 = 480$ and $\operatorname{var}(W) = 5 \times 648 + 96^2 \times 1 = 3240 + 9216 = 12456$.
>
> The recitation's advice applies at every level: there is a hierarchy (widgets in boxes in crates in trucks), so condition on the count one level up and work from the bottom.

> **Warning: the independence of $N$ matters**
>
> The derivation used, twice, that knowing $N = n$ does not change the distribution of $X_1, \ldots, X_n$. If $N$ depends on the $X_i$, the formulas can fail. Toss a coin with heads probability $p$ until the first head, and let $X_i = 1$ for heads and 0 for tails. Let $N$ be the number of tosses. Then $Y = X_1 + \cdots + X_N$ counts the heads, which is exactly 1 every time, so $\operatorname{var}(Y) = 0$. The variance formula would give $\frac1p\cdot p(1 - p) + p^2\cdot\frac{1 - p}{p^2} = 2(1 - p)$, which is wrong for every $p < 1$. Here $N$ is far from independent of the tosses: it is decided by them.

### A sum whose terms are themselves random sums

The two theorems combine, as in the truck example, whenever one random sum feeds another. Problem 5 of Problem Set 6 is of this kind: a club has a random number of members, each attends a meeting independently with some probability, and each attendee brings a random amount of money. The number of attendees is a random sum of Bernoulli variables, and the money is a random sum over the attendees. Exercise 14 works through a version with new numbers.

## 7.9 A coin with a random bias

### The model

The bonus problem of Lecture 12 (Problem 27 in the course text's chapter on further topics) and the tutorial "A Coin with Random Bias" combine everything in this chapter. A coin's probability of heads is a random variable $Q$ with mean $\mu$ and positive variance $\sigma^2$. We toss it $n$ times. Let $X_i = 1$ if toss $i$ is heads, and $X = X_1 + \cdots + X_n$. The key assumption is that the tosses are **conditionally independent given $Q$**: once the bias $Q = q$ is known, the tosses are independent, each Bernoulli with parameter $q$.

### Means

Condition on the upper layer. $E[X_i \mid Q] = Q$, so by iterated expectations $E[X_i] = E[Q] = \mu$, and by linearity (a fixed number of terms) $E[X] = n\mu$.

### Covariances: are the tosses independent?

For $i \ne j$, use iterated expectations on the product, and conditional independence inside the universe $Q = q$:

$$
E[X_iX_j \mid Q] = E[X_i \mid Q]\,E[X_j \mid Q] = Q^2, \qquad\text{so}\qquad E[X_iX_j] = E[Q^2].
$$

Therefore $\operatorname{cov}(X_i, X_j) = E[Q^2] - \mu^2 = \sigma^2 > 0$. Since the covariance is not zero, the tosses are **not** independent (the contrapositive of Theorem 7.2). They are independent in each conditional universe, but not unconditionally.

The intuition: a head on toss $i$ is evidence that $Q$ is large, and a large $Q$ makes a head on toss $j$ more likely. Conditional independence plus a shared unknown parameter produces positive correlation. For a single toss, $X_i^2 = X_i$ because $X_i \in \{0, 1\}$, so $\operatorname{var}(X_i) = E[X_i] - (E[X_i])^2 = \mu - \mu^2$.

### The variance of the number of heads, two ways

*By the law of total variance.* Given $Q$, $X$ is a sum of $n$ conditionally independent Bernoulli($Q$) variables, so $E[X \mid Q] = nQ$ and $\operatorname{var}(X \mid Q) = nQ(1 - Q)$. Then

$$
\begin{aligned}
E[\operatorname{var}(X \mid Q)] &= n\big(E[Q] - E[Q^2]\big) = n\big(\mu - (\sigma^2 + \mu^2)\big),\\
\operatorname{var}(E[X \mid Q]) &= \operatorname{var}(nQ) = n^2\sigma^2,\\
\operatorname{var}(X) &= n(\mu - \mu^2 - \sigma^2) + n^2\sigma^2 = n(\mu - \mu^2) + n(n - 1)\sigma^2 .
\end{aligned}
$$

*By covariances.* Theorem 7.6, with $n$ equal variances and $n(n - 1)$ equal covariances, gives $\operatorname{var}(X) = n(\mu - \mu^2) + n(n - 1)\sigma^2$ directly. The two methods agree, as the bonus-problem solution verifies.

Compare this with a coin of *known* bias $\mu$: the number of heads would be binomial with variance $n(\mu - \mu^2)$. The uncertainty about the bias adds $n(n - 1)\sigma^2$, which grows like $n^2$. The consequence is striking when we look at the fraction of heads $X/n$:

$$
\operatorname{var}\Big(\frac{X}{n}\Big) = \frac{\mu - \mu^2 - \sigma^2}{n} + \sigma^2 \;\longrightarrow\; \sigma^2 \quad\text{as } n \to \infty .
$$

For a coin of known bias, the fraction of heads settles down to a fixed number as $n$ grows (its variance $(\mu - \mu^2)/n$ tends to 0; Chapter 10 turns this into the law of large numbers). For a coin of random bias it does not: many tosses reveal the bias $Q$, but $Q$ itself is random, so the long-run fraction is random with variance $\sigma^2$. Averaging removes the toss-to-toss noise, not the uncertainty about the coin.

<!-- visual:f7-5 -->

The figure plots $\operatorname{var}(X/n)$ against $n$ for a fair coin and for a coin whose bias is uniform on $[0, 1]$. Both have $\mu = \frac12$. The fair-coin curve $\frac{1}{4n}$ falls towards zero; the random-bias curve $\frac{1}{6n} + \frac{1}{12}$ levels off at $\frac{1}{12} \approx 0.083$, the variance of the uniform bias.

> **Worked example 7.15: a coin of uniformly random bias**
>
> Let $Q$ be uniform on $[0, 1]$, so $\mu = \frac12$ and $\sigma^2 = \frac{1}{12}$, and toss the coin $n = 10$ times.
>
> *Mean.* $E[X] = 10\cdot\frac12 = 5$.
>
> *Covariances.* For $i \ne j$, $\operatorname{cov}(X_i, X_j) = \frac{1}{12}$, and $\operatorname{var}(X_i) = \frac12 - \frac14 = \frac14$; so $\rho(X_i, X_j) = \frac{1/12}{1/4} = \frac13$.
>
> *Variance.* $\operatorname{var}(X) = 10\cdot\frac14 + 10\cdot 9\cdot\frac{1}{12} = 2.5 + 7.5 = 10$, four times the variance $2.5$ of the number of heads in 10 tosses of a fair coin.
>
> *A check through the exact distribution.* For this prior one can compute the PMF of $X$ by the total probability theorem: $P(X = k) = \binom{10}{k}\int_0^1 q^k(1 - q)^{10 - k}\,dq$. A standard integral (beyond this course) gives $\int_0^1 q^k(1 - q)^{n - k}\,dq = \frac{k!\,(n - k)!}{(n + 1)!}$, so $P(X = k) = \frac{1}{11}$ for every $k = 0, 1, \ldots, 10$. The number of heads is *uniform* on $\{0, \ldots, 10\}$, with variance $\frac{10 \cdot 12}{12} = 10$, as found.

## 7.10 Unit II in one page

Lecture 12 closes the second unit of the course, and Quiz 2 tests it. The Quiz 2 review slides list the tools of the unit; here they are, with the sections of this book where each was developed.

| Tool | Statement | Where |
|---|---|---|
| Density | $P(a \le X \le b) = \int_a^b f_X(x)\,dx$; $f_X$ is probability per unit length | 5.1, 5.2 |
| Mean, variance | $E[X] = \int x f_X$, $E[g(X)] = \int g f_X$, $\operatorname{var}(aX + b) = a^2\operatorname{var}(X)$ | 5.3 |
| CDF | $F_X(x) = P(X \le x)$; $f_X = F_X'$ for continuous $X$ | 5.5 |
| Uniform, exponential | means $\frac{a + b}{2}$, $\frac1\lambda$; variances $\frac{(b - a)^2}{12}$, $\frac{1}{\lambda^2}$; exponential is memoryless | 5.4, 5.6, 5.8 |
| Normal | $aX + b \sim N(a\mu + b, a^2\sigma^2)$; standardise and use $\Phi$ | 5.10, 5.11 |
| Joint, marginal, conditional | $f_X = \int f_{X,Y}\,dy$; $f_{X \mid Y} = f_{X,Y}/f_Y$ | 6.2 to 6.4 |
| Independence | $f_{X,Y} = f_X f_Y$; then $E[g(X)h(Y)] = E[g(X)]E[h(Y)]$ | 6.5 |
| Bayes' rule | posterior proportional to prior times likelihood, four variants | 6.6 |
| Derived distributions | CDF, then differentiate; $f_{aX + b}(y) = \frac{1}{\lvert a\rvert}f_X\big(\frac{y - b}{a}\big)$ | 6.7 to 6.10 |
| Convolution | $f_{X + Y}(w) = \int f_X(x)f_Y(w - x)\,dx$ for independent $X$, $Y$ | 6.11 |
| Covariance, correlation | $\operatorname{cov} = E[XY] - E[X]E[Y]$; $\rho = \operatorname{cov}/(\sigma_X\sigma_Y) \in [-1, 1]$ | 7.2, 7.3 |
| Variance of a sum | $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y) + 2\operatorname{cov}(X, Y)$ | 7.4 |
| Iterated expectations | $E[X \mid Y]$ is a random variable; $E[E[X \mid Y]] = E[X]$ | 7.5, 7.6 |
| Total variance | $\operatorname{var}(X) = E[\operatorname{var}(X \mid Y)] + \operatorname{var}(E[X \mid Y])$ | 7.7 |
| Random sums | $E[Y] = E[N]E[X]$; $\operatorname{var}(Y) = E[N]\operatorname{var}(X) + (E[X])^2\operatorname{var}(N)$ | 7.8 |

Two habits recur across the quiz problems of this unit. First, keep track of the *type* of every object: a number such as $E[X \mid Y = y]$, a random variable such as $E[X \mid Y]$, a density, a CDF. Several quiz questions (Exercise 7) test exactly this. Second, when a problem has layers, condition on the upper layer: the random bias, the number of terms, the first break of the stick, the section of the student.

## 7.11 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) If $\operatorname{cov}(X, Y) = 0$ then $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y)$. (b) If $\operatorname{cov}(X, Y) = 0$ then $X$ and $Y$ are independent. (c) $\rho(2X + 1, -3Y + 5) = -\rho(X, Y)$. (d) $\operatorname{var}(X - Y) = \operatorname{var}(X) - \operatorname{var}(Y)$. (e) $E[X \mid Y]$ is always a number. (f) If $\operatorname{var}(X \mid Y) = 0$ with probability 1, then $X$ equals a function of $Y$ with probability 1.
2. **(Computation)** The joint PMF of $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ is $p(0, 0) = 0.2$, $p(0, 1) = 0.2$, $p(0, 2) = 0.1$, $p(1, 0) = 0.1$, $p(1, 1) = 0.1$, $p(1, 2) = 0.3$. Find $\operatorname{cov}(X, Y)$, $\rho(X, Y)$, $\operatorname{var}(X + Y)$ and $\operatorname{var}(X - Y)$.
3. **(Computation)** (Adapted from Problem Set 6, Problem 3.) A fair six-sided die is tossed 12 times. Let $X_1$ be the number of ones and $X_2$ the number of twos. (a) Without calculating, are $X_1$ and $X_2$ positively correlated, negatively correlated or uncorrelated? (b) Compute $\operatorname{cov}(X_1, X_2)$ using indicators, and give the general formula for $n$ tosses of a fair $k$-sided die. (c) Find $\rho(X_1, X_2)$. (d) Find $\operatorname{var}(X_1 + X_2)$ in two ways.
4. **(Proof)** (a) Prove that $\operatorname{cov}(aX + b, cY + d) = ac\operatorname{cov}(X, Y)$ and $\operatorname{cov}(X + Y, Z) = \operatorname{cov}(X, Z) + \operatorname{cov}(Y, Z)$. (b) Deduce that $\operatorname{var}(aX + bY) = a^2\operatorname{var}(X) + b^2\operatorname{var}(Y) + 2ab\operatorname{cov}(X, Y)$. (c) Show that if $\operatorname{var}(X) = \operatorname{var}(Y)$ then $X + Y$ and $X - Y$ are uncorrelated.
5. **(Computation)** Let $X$ be uniform on $[-1, 1]$. (a) Show that $\operatorname{cov}(X, X^2) = 0$, although $X^2$ is a function of $X$. (b) Find $\rho(X, X^3)$. (c) Find $\rho(X, 3X - 2)$. What do (a) to (c) together say about what $\rho$ measures?
6. **(Computation)** For the joint PMF of Exercise 2: (a) find $E[X \mid Y = y]$ for each $y$ and the PMF of the random variable $E[X \mid Y]$; (b) verify the law of iterated expectations; (c) find $\operatorname{var}(X \mid Y = y)$ for each $y$; (d) verify the law of total variance.
7. **(Concept)** (Adapted from the Fall 2009 Quiz 2, Problem 3.) $X$ and $Y$ are continuous random variables and $N$ is a discrete random variable, all on the same sample space. For each of the following, say whether it is always a number, always a discrete random variable, always a continuous random variable, or whether there is not enough information to decide: (a) $E[X \mid Y]$; (b) $E\big[E[X \mid Y, N] \mid N\big]$; (c) $E\big[E[X \mid Y]\big]$; (d) $\operatorname{var}(X \mid N)$.
8. **(Proof)** (Adapted from Problem Set 6, Problem G1.) Let $X_1, X_2, \ldots, X_{2n}$ be i.i.d. and $S_k = X_1 + \cdots + X_k$. (a) Show that $E[X_1 \mid S_n = s] = s/n$, and hence $E[X_1 \mid S_n] = S_n/n$. (b) Show that $E[X_1 \mid S_n = s_n, S_{n+1} = s_{n+1}, \ldots, S_{2n} = s_{2n}] = s_n/n$. (c) If the $X_i$ are Bernoulli, interpret (a) in words.
9. **(Proof)** The conditional expectation as an estimate. (a) Show that $E[X\,h(Y)] = E\big[E[X \mid Y]\,h(Y)\big]$ for any function $h$. (b) Deduce that the estimation error $X - E[X \mid Y]$ has mean zero and is uncorrelated with every random variable of the form $h(Y)$. (c) Deduce that $\operatorname{cov}(X, E[X \mid Y]) = \operatorname{var}(E[X \mid Y])$ and that $E\big[(X - E[X \mid Y])^2\big] = E[\operatorname{var}(X \mid Y)]$, and use these facts to re-derive the law of total variance.
10. **(Computation)** (Adapted from Problem Set 6, Problem 4.) $(X, Y)$ is uniform on the region made of the rectangle $[0, 2] \times [0, 3]$ together with the square $[2, 3] \times [1, 2]$. (a) Find the conditional densities of $Y$ given $X = x$ and of $X$ given $Y = y$. (b) Use the law of total variance, conditioning on $X$, to find $\operatorname{var}(Y)$. (c) Find $E[X]$ and, conditioning on $Y$, $\operatorname{var}(X)$. (d) Show that $\operatorname{cov}(X, Y) = 0$ but that $X$ and $Y$ are not independent.
11. **(Proof)** (Generalising Recitation 13, Problem 2.) A stick of length $\ell$ is broken at a uniformly chosen point and the left piece kept; the process is repeated on the remaining piece, $k$ times in all. Let $L_k$ be the final length. Prove by induction that $E[L_k] = \ell/2^k$ and $E[L_k^2] = \ell^2/3^k$, and hence $\operatorname{var}(L_k) = \ell^2(3^{-k} - 4^{-k})$. Check $k = 2$ against Worked example 7.11, and evaluate $k = 3$ with $\ell = 1$.
12. **(Application)** An insurer receives $N$ claims per week, where $N$ is Poisson with mean 4. Claim sizes are i.i.d. exponential with mean 2 (thousand dollars), independent of $N$. (a) Find the mean and standard deviation of the weekly total. (b) Show that whenever $N$ is Poisson with parameter $\lambda$, the variance of the random sum is $\lambda E[X^2]$. (c) Compare with a week in which exactly 4 claims are certain to arrive.
13. **(Computation)** (Adapted from the recitation "Flipping a Coin a Random Number of Times".) A fair spinner shows one of $0, 1, 2, 3, 4$, each with probability $\frac15$; call the result $N$. A fair coin is then tossed $N$ times, and $K$ is the number of heads. (a) Write down the joint PMF of $N$ and $K$. (b) Find $P(K = 2)$. (c) Find the conditional PMF of $N$ given $K = 2$, and $E[N \mid K = 2]$. (d) Find $E[K]$ and $\operatorname{var}(K)$ with the random-sum formulas, and check them against the PMF of $K$.
14. **(Application)** (Adapted from Problem Set 6, Problem 5.) A club has $N$ members, with $p_N(n) = \frac14\big(\frac34\big)^{n - 1}$ for $n = 1, 2, \ldots$. Each member attends the monthly meeting with probability $\frac12$, independently, and each attendee brings an amount of money that is exponential with mean 10, independently of everything else. Find the mean and variance of (a) the number $K$ of attendees, and (b) the total money $G$ brought to the meeting.
15. **(Computation)** (Adapted from the Spring 2008 Quiz 2, Question 3.) Each morning a student tosses a coin whose probability of heads is a random variable $Q$ with density $f_Q(q) = 2q$ on $[0, 1]$; given $Q$, the tosses are independent. (a) Find the probability of tails on the first morning. (b) The student earns 5 dollars on every morning that shows heads. Find the mean and variance of the total earned over 20 mornings. (c) Find the correlation coefficient of the outcomes on two different mornings.
16. **(Computation)** (Adapted from the Fall 2010 Quiz 2, Problem 2.) Let $X_1, X_2, \ldots$ be independent normal random variables with mean 0 and variance 4, and let $N$ be a positive integer random variable, independent of them, with $E[N] = 3$ and $E[N^2] = 10$. Let $S = X_1 + \cdots + X_N$. (a) Find $\operatorname{var}(S)$. (b) Are $S$ and $N$ uncorrelated? (c) Are $S$ and $N$ independent? (d) Compute $\operatorname{cov}(S^2, N)$.
17. **(Proof)** For a random sum $Y = X_1 + \cdots + X_N$ under the assumptions of Section 7.8, prove that $\operatorname{cov}(Y, N) = E[X]\operatorname{var}(N)$. Use it to find $\operatorname{cov}(T, N)$ and $\rho(T, N)$ for the crates of Worked example 7.14.
18. **(Application)** Three machines make metal rods. Machine A makes half of all rods, with mean length 100 mm and standard deviation 1 mm; machine B makes 30 percent, mean 102 mm, standard deviation 2 mm; machine C makes 20 percent, mean 97 mm, standard deviation 1.5 mm. (a) Find the mean and variance of the length of a randomly chosen rod. (b) What fraction of the variance is due to differences between machines? (c) If machine C is recalibrated so that its mean becomes 100 mm (spread unchanged), what are the new mean and variance?

### Solutions

> **Solution 7.1**
>
> (a) True. $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y) + 2\operatorname{cov}(X, Y)$, and the last term is zero. Independence is not needed, only zero covariance.
>
> (b) False. In Worked example 7.2, $X$ is uniform on $\{-1, 0, 1\}$ and $Y = X^2$: the covariance is zero but $Y$ is a function of $X$.
>
> (c) True. By Theorem 7.3 with $a = 2$, $c = -3$: $ac = -6 < 0$, so the sign flips and the magnitude is unchanged.
>
> (d) False. $\operatorname{var}(X - Y) = \operatorname{var}(X) + \operatorname{var}(Y) - 2\operatorname{cov}(X, Y)$. For independent $X$, $Y$ with variance 1 each, $\operatorname{var}(X - Y) = 2$, not 0. A variance can never be negative, but the false formula would give a negative answer whenever $\operatorname{var}(Y) > \operatorname{var}(X)$.
>
> (e) False. It is a function $g(Y)$ of $Y$, a random variable. It is a constant in special cases, for example when $X$ and $Y$ are independent.
>
> (f) True. Let $g(Y) = E[X \mid Y]$. In the universe $Y = y$, $\operatorname{var}(X \mid Y = y) = E[(X - g(y))^2 \mid Y = y]$, so $\operatorname{var}(X \mid Y) = E[(X - g(Y))^2 \mid Y]$. By iterated expectations, $E[(X - g(Y))^2] = E[\operatorname{var}(X \mid Y)] = 0$. A nonnegative random variable with mean zero is zero with probability 1, so $X = g(Y)$ with probability 1.

> **Solution 7.2**
>
> *Marginals.* $p_X(0) = 0.5$, $p_X(1) = 0.5$; $p_Y(0) = 0.3$, $p_Y(1) = 0.3$, $p_Y(2) = 0.4$.
>
> *Moments.* $E[X] = 0.5$, $\operatorname{var}(X) = 0.25$. $E[Y] = 0.3 + 0.8 = 1.1$, $E[Y^2] = 0.3 + 1.6 = 1.9$, $\operatorname{var}(Y) = 1.9 - 1.21 = 0.69$.
>
> *Covariance.* $XY$ is nonzero only when $X = 1$: $E[XY] = 1(0.1) + 2(0.3) = 0.7$, so $\operatorname{cov}(X, Y) = 0.7 - 0.5 \times 1.1 = 0.15$.
>
> *Correlation.* $\rho = 0.15/(0.5\sqrt{0.69}) = 0.3/\sqrt{0.69} \approx 0.361$.
>
> *Sums.* $\operatorname{var}(X + Y) = 0.25 + 0.69 + 0.30 = 1.24$ and $\operatorname{var}(X - Y) = 0.25 + 0.69 - 0.30 = 0.64$.

> **Solution 7.3**
>
> (a) Negatively correlated: the 12 tosses are shared, so every toss that shows a one is a toss that cannot show a two.
>
> (b) Let $A_t = 1$ if toss $t$ shows a one and $B_t = 1$ if it shows a two, so $X_1 = \sum_t A_t$ and $X_2 = \sum_s B_s$. On the same toss, $A_tB_t = 0$ always. On different tosses, independence gives $E[A_tB_s] = \frac1k\cdot\frac1k$. Expanding the product of the sums, there are $n(n - 1)$ pairs with $s \ne t$, so $E[X_1X_2] = \frac{n(n - 1)}{k^2}$. Since $E[X_1] = E[X_2] = \frac nk$, $\operatorname{cov}(X_1, X_2) = \frac{n(n - 1)}{k^2} - \frac{n^2}{k^2} = -\frac{n}{k^2}$. Here $-\frac{12}{36} = -\frac13$.
>
> (c) $X_1$ is binomial with $n = 12$, $p = \frac16$, so $\operatorname{var}(X_1) = 12\cdot\frac16\cdot\frac56 = \frac53$, and likewise for $X_2$. So $\rho = \frac{-1/3}{5/3} = -\frac15$. In general $\rho = \frac{-n/k^2}{n(k - 1)/k^2} = -\frac{1}{k - 1}$, independent of $n$.
>
> (d) By Theorem 7.6: $\frac53 + \frac53 - \frac23 = \frac83$. Directly: $X_1 + X_2$ counts tosses showing a one or a two, so it is binomial with $n = 12$ and $p = \frac13$, with variance $12\cdot\frac13\cdot\frac23 = \frac83$.

> **Solution 7.4**
>
> (a) The deviation of $aX + b$ from its mean is $a(X - \mu_X)$ and that of $cY + d$ is $c(Y - \mu_Y)$, so $\operatorname{cov}(aX + b, cY + d) = E[ac(X - \mu_X)(Y - \mu_Y)] = ac\operatorname{cov}(X, Y)$. The deviation of $X + Y$ is $(X - \mu_X) + (Y - \mu_Y)$; multiplying by $Z - \mu_Z$ and taking expectations term by term gives $\operatorname{cov}(X, Z) + \operatorname{cov}(Y, Z)$.
>
> (b) $\operatorname{var}(aX + bY) = \operatorname{cov}(aX + bY, aX + bY)$. Expanding with (a) and symmetry: $a^2\operatorname{cov}(X, X) + ab\operatorname{cov}(X, Y) + ba\operatorname{cov}(Y, X) + b^2\operatorname{cov}(Y, Y) = a^2\operatorname{var}(X) + 2ab\operatorname{cov}(X, Y) + b^2\operatorname{var}(Y)$.
>
> (c) $\operatorname{cov}(X + Y, X - Y) = \operatorname{cov}(X, X) - \operatorname{cov}(X, Y) + \operatorname{cov}(Y, X) - \operatorname{cov}(Y, Y) = \operatorname{var}(X) - \operatorname{var}(Y) = 0$. For example, for two fair dice the total and the difference are uncorrelated (though not independent: a total of 2 forces a difference of 0).

> **Solution 7.5**
>
> The density is $\frac12$ on $[-1, 1]$, so $E[X^m] = \frac12\int_{-1}^1 x^m\,dx$, which is 0 for odd $m$ and $\frac{1}{m + 1}$ for even $m$.
>
> (a) $\operatorname{cov}(X, X^2) = E[X^3] - E[X]E[X^2] = 0 - 0 = 0$.
>
> (b) $\operatorname{cov}(X, X^3) = E[X^4] - 0 = \frac15$, $\operatorname{var}(X) = \frac13$, $\operatorname{var}(X^3) = E[X^6] - 0 = \frac17$. So $\rho = \frac{1/5}{\sqrt{(1/3)(1/7)}} = \frac{\sqrt{21}}{5} \approx 0.917$.
>
> (c) $3X - 2$ is an increasing linear function of $X$, so $\rho = 1$ by Theorem 7.5.
>
> Together: $\rho$ measures how close the relationship is to a *straight line*. $X^3$ is a perfect but curved function of $X$, so $\rho$ is high but below 1; $X^2$ is a perfect function that is not monotonic, and $\rho$ misses it completely.

> **Solution 7.6**
>
> (a) Given $Y = 0$: $p_{X \mid Y}(1 \mid 0) = 0.1/0.3 = \frac13$, so $E[X \mid Y = 0] = \frac13$. Given $Y = 1$: $0.1/0.3 = \frac13$. Given $Y = 2$: $0.3/0.4 = \frac34$. So $E[X \mid Y]$ equals $\frac13$ with probability $p_Y(0) + p_Y(1) = 0.6$ and $\frac34$ with probability $0.4$.
>
> (b) $E\big[E[X \mid Y]\big] = 0.6\cdot\frac13 + 0.4\cdot\frac34 = 0.2 + 0.3 = 0.5 = E[X]$.
>
> (c) Given $Y = y$, $X$ is Bernoulli, so its conditional variance is $p(1 - p)$ with $p = E[X \mid Y = y]$: $\frac13\cdot\frac23 = \frac29$ for $y = 0, 1$ and $\frac34\cdot\frac14 = \frac{3}{16}$ for $y = 2$.
>
> (d) $E[\operatorname{var}(X \mid Y)] = 0.6\cdot\frac29 + 0.4\cdot\frac{3}{16} = \frac{2}{15} + \frac{3}{40} = \frac{16 + 9}{120} = \frac{5}{24}$. $\operatorname{var}(E[X \mid Y]) = 0.6\big(\frac13 - \frac12\big)^2 + 0.4\big(\frac34 - \frac12\big)^2 = \frac{1}{60} + \frac{1}{40} = \frac{1}{24}$. The sum is $\frac{6}{24} = \frac14 = \operatorname{var}(X)$.

> **Solution 7.7**
>
> (a) Not enough information. $E[X \mid Y] = g(Y)$ is a function of $Y$, and functions of a continuous random variable can be of any kind. If $X$ and $Y$ are independent it is the number $E[X]$. In the stick example it is $Y/2$, a continuous random variable. In Problem 4 of Problem Set 6 the function $g(y)$ is piecewise constant (it takes only the values 0 and $\frac12$), so $E[X \mid Y]$ is a discrete random variable even though $Y$ is continuous.
>
> (b) A discrete random variable. The inner expectation is a function $G(Y, N)$; conditioning it on $N$ gives a function of $N$, and a function of a discrete random variable takes at most countably many values. (A constant counts as a special case of a discrete random variable.)
>
> (c) A number: by the law of iterated expectations it equals $E[X]$.
>
> (d) A discrete random variable (possibly constant), because it is a function of $N$.

> **Solution 7.8**
>
> (a) The $X_i$ are i.i.d., so the pair $(X_i, S_n)$ has the same joint distribution for every $i \le n$ ($S_n$ is a symmetric function of $X_1, \ldots, X_n$). Hence $E[X_i \mid S_n = s]$ is the same number for all $i \le n$. By linearity in the conditional universe, $s = E[S_n \mid S_n = s] = \sum_{i=1}^n E[X_i \mid S_n = s] = n\,E[X_1 \mid S_n = s]$, so $E[X_1 \mid S_n = s] = s/n$. As random variables, $E[X_1 \mid S_n] = S_n/n$.
>
> (b) Knowing $S_n, S_{n+1}, \ldots, S_{2n}$ is the same as knowing $S_n$ together with the increments $X_{n+1} = S_{n+1} - S_n$, ..., $X_{2n} = S_{2n} - S_{2n-1}$. These later variables are independent of $(X_1, S_n)$, so conditioning on them as well does not change the conditional distribution of $X_1$ given $S_n$. Therefore the answer is $E[X_1 \mid S_n = s_n] = s_n/n$.
>
> (c) If $S_n = k$ heads were seen in $n$ tosses, each toss is equally likely to be one of the heads, so the chance that the first toss was a head is $k/n$, whatever the coin's bias. For instance, with three i.i.d. variables and $X_1 + X_2 + X_3 = 6$, the best guess of $X_1$ is 2.

> **Solution 7.9**
>
> (a) By Theorem 7.7, part 2, $E[X h(Y) \mid Y] = h(Y)E[X \mid Y]$. Take expectations of both sides and use the law of iterated expectations on the left: $E[X h(Y)] = E[h(Y)E[X \mid Y]]$.
>
> (b) Let $\tilde X = X - E[X \mid Y]$. Its mean is $E[X] - E[E[X \mid Y]] = 0$. Then $\operatorname{cov}(\tilde X, h(Y)) = E[\tilde X h(Y)] - 0 = E[Xh(Y)] - E[E[X \mid Y]h(Y)] = 0$ by (a).
>
> (c) Take $h(Y) = E[X \mid Y]$ in (b): $0 = \operatorname{cov}(X - E[X \mid Y], E[X \mid Y]) = \operatorname{cov}(X, E[X \mid Y]) - \operatorname{var}(E[X \mid Y])$. For the second claim, $\tilde X^2 = (X - g(Y))^2$ and $E[\tilde X^2 \mid Y] = \operatorname{var}(X \mid Y)$ (as in Solution 7.1(f)), so $E[\tilde X^2] = E[\operatorname{var}(X \mid Y)]$ by iterated expectations. Now write $X = \tilde X + E[X \mid Y]$. The two pieces are uncorrelated by (b), so $\operatorname{var}(X) = \operatorname{var}(\tilde X) + \operatorname{var}(E[X \mid Y])$, and $\operatorname{var}(\tilde X) = E[\tilde X^2] - 0 = E[\operatorname{var}(X \mid Y)]$. This is the law of total variance, read as: total variance equals the variance of the estimate plus the mean squared estimation error.

> **Solution 7.10**
>
> The region has area $6 + 1 = 7$, so the density is $\frac17$ on it.
>
> (a) For $0 \le x \le 2$ the vertical slice is $[0, 3]$, so $Y$ given $X = x$ is uniform on $[0, 3]$; for $2 < x \le 3$ it is uniform on $[1, 2]$. Also $f_X(x) = \frac37$ on $[0, 2]$ and $\frac17$ on $(2, 3]$, so $P(X \le 2) = \frac67$. For $1 \le y \le 2$ the horizontal slice is $[0, 3]$, so $X$ given $Y = y$ is uniform on $[0, 3]$; for $y \in [0, 1) \cup (2, 3]$ it is uniform on $[0, 2]$. Also $f_Y(y) = \frac37$ on $[1, 2]$ and $\frac27$ elsewhere on $[0, 3]$, so $P(1 \le Y \le 2) = \frac37$.
>
> (b) $E[Y \mid X] = \frac32$ in both cases, so the between term is 0. $\operatorname{var}(Y \mid X)$ is $\frac{9}{12} = \frac34$ with probability $\frac67$ and $\frac{1}{12}$ with probability $\frac17$. So $\operatorname{var}(Y) = \frac67\cdot\frac34 + \frac17\cdot\frac{1}{12} = \frac{54}{84} + \frac{1}{84} = \frac{55}{84}$.
>
> (c) $E[X \mid Y]$ is $\frac32$ with probability $\frac37$ and 1 with probability $\frac47$, so $E[X] = \frac{9}{14} + \frac{8}{14} = \frac{17}{14}$. Between term: $\frac37\big(\frac32 - \frac{17}{14}\big)^2 + \frac47\big(1 - \frac{17}{14}\big)^2 = \frac37\cdot\frac{16}{196} + \frac47\cdot\frac{9}{196} = \frac{84}{1372} = \frac{3}{49}$. Within term: $\frac37\cdot\frac34 + \frac47\cdot\frac{4}{12} = \frac{9}{28} + \frac{4}{21} = \frac{43}{84}$. So $\operatorname{var}(X) = \frac{43}{84} + \frac{3}{49} = \frac{301 + 36}{588} = \frac{337}{588} \approx 0.573$.
>
> (d) $E[Y \mid X] = \frac32$ is constant, so $E[XY] = E\big[X\,E[Y \mid X]\big] = \frac32E[X] = E[X]E[Y]$ and the covariance is 0. But the support is not a product set: $P(X > 2, Y < 1) = 0$, while $P(X > 2)P(Y < 1) = \frac17\cdot\frac27 > 0$. So they are dependent; in fact the conditional *spread* of $Y$ depends on $X$, although its conditional mean does not.

> **Solution 7.11**
>
> Given $L_{k-1}$, the next break point is uniform on $[0, L_{k-1}]$, so $E[L_k \mid L_{k-1}] = L_{k-1}/2$ and $E[L_k^2 \mid L_{k-1}] = \frac{1}{L_{k-1}}\int_0^{L_{k-1}} x^2\,dx = L_{k-1}^2/3$. Taking expectations, $E[L_k] = \frac12E[L_{k-1}]$ and $E[L_k^2] = \frac13E[L_{k-1}^2]$. With $L_0 = \ell$, induction gives $E[L_k] = \ell/2^k$ and $E[L_k^2] = \ell^2/3^k$. Therefore $\operatorname{var}(L_k) = \ell^2/3^k - \ell^2/4^k$.
>
> For $k = 2$: $\ell^2\big(\frac19 - \frac{1}{16}\big) = \frac{7\ell^2}{144}$, as in Worked example 7.11. For $k = 3$, $\ell = 1$: $\frac{1}{27} - \frac{1}{64} = \frac{64 - 27}{1728} = \frac{37}{1728} \approx 0.0214$.
>
> The same recursion follows from the law of total variance: $\operatorname{var}(L_k) = E[L_{k-1}^2]/12 + \operatorname{var}(L_{k-1})/4$, and substituting the formulas for step $k - 1$ gives $\frac{\ell^2}{4\cdot 3^k} + \frac{3\ell^2}{4\cdot 3^k} - \frac{\ell^2}{4^k} = \ell^2(3^{-k} - 4^{-k})$.

> **Solution 7.12**
>
> (a) $E[N] = \operatorname{var}(N) = 4$. For claim sizes, $E[X] = 2$, $\operatorname{var}(X) = 2^2 = 4$. Then $E[Y] = 4 \times 2 = 8$ (thousand dollars) and $\operatorname{var}(Y) = 4 \times 4 + 2^2 \times 4 = 32$, so the standard deviation is $\sqrt{32} = 4\sqrt2 \approx 5.66$ thousand dollars.
>
> (b) With $E[N] = \operatorname{var}(N) = \lambda$: $\operatorname{var}(Y) = \lambda\operatorname{var}(X) + \lambda(E[X])^2 = \lambda E[X^2]$. Here $E[X^2] = 4 + 4 = 8$, giving $32$ again.
>
> (c) With $N = 4$ fixed, $\operatorname{var}(Y) = 4 \times 4 = 16$, standard deviation 4. Half of the weekly variance in (a) comes from not knowing how many claims will arrive.

> **Solution 7.13**
>
> (a) $p_{N,K}(n, k) = p_N(n)\,p_{K \mid N}(k \mid n) = \frac15\binom{n}{k}2^{-n}$ for $0 \le k \le n \le 4$, and 0 otherwise. Given $N = n$ the tosses are independent, so $K$ is binomial with parameters $n$ and $\frac12$; given $N = 0$, $K = 0$.
>
> (b) $K = 2$ needs $n \ge 2$: $P(K = 2) = \frac15\big(\frac14 + \frac38 + \frac{6}{16}\big) = \frac15\cdot\frac{4 + 6 + 6}{16} = \frac15$.
>
> (c) $P(N = 2 \mid K = 2) = \frac{1/20}{1/5} = \frac14$, $P(N = 3 \mid K = 2) = \frac{3/40}{1/5} = \frac38$, $P(N = 4 \mid K = 2) = \frac{3/40}{1/5} = \frac38$. Then $E[N \mid K = 2] = \frac24 + \frac98 + \frac{12}{8} = \frac{25}{8}$, larger than $E[N] = 2$: seeing two heads is evidence of many tosses.
>
> (d) $E[N] = 2$ and $\operatorname{var}(N) = \frac{4 \cdot 6}{12} = 2$; each toss has mean $\frac12$ and variance $\frac14$. So $E[K] = 2\cdot\frac12 = 1$ and $\operatorname{var}(K) = 2\cdot\frac14 + \frac14\cdot 2 = 1$. From the joint PMF, $p_K(0) = \frac{31}{80}$, $p_K(1) = \frac{13}{40}$, $p_K(2) = \frac15$, $p_K(3) = \frac{3}{40}$, $p_K(4) = \frac{1}{80}$, which give $E[K] = \frac{26 + 32 + 18 + 4}{80} = 1$ and $E[K^2] = \frac{26 + 64 + 54 + 16}{80} = 2$, so $\operatorname{var}(K) = 1$.

> **Solution 7.14**
>
> *Members.* $N$ is geometric with success probability $\frac14$, so $E[N] = 4$ and $\operatorname{var}(N) = \frac{1 - 1/4}{(1/4)^2} = 12$.
>
> (a) $K = B_1 + \cdots + B_N$ with $B_i$ Bernoulli($\frac12$), independent of $N$: $E[K] = 4\cdot\frac12 = 2$ and $\operatorname{var}(K) = 4\cdot\frac14 + \frac14\cdot 12 = 1 + 3 = 4$.
>
> (b) $G = M_1 + \cdots + M_K$ with $E[M] = 10$, $\operatorname{var}(M) = 100$, and the $M_i$ independent of $K$: $E[G] = 2 \times 10 = 20$ and $\operatorname{var}(G) = 2 \times 100 + 10^2 \times 4 = 600$, a standard deviation of about $24.5$.

> **Solution 7.15**
>
> *Moments of $Q$.* $E[Q] = \int_0^1 2q^2\,dq = \frac23$, $E[Q^2] = \int_0^1 2q^3\,dq = \frac12$, $\operatorname{var}(Q) = \frac12 - \frac49 = \frac{1}{18}$.
>
> (a) By total probability, $P(\text{tails}) = \int_0^1 (1 - q)\,2q\,dq = 1 - \frac23 = \frac13$.
>
> (b) Let $H$ be the number of heads in 20 mornings. By Section 7.9 with $\mu = \frac23$, $\sigma^2 = \frac{1}{18}$, $n = 20$: $E[H] = \frac{40}{3}$ and $\operatorname{var}(H) = 20\big(\frac23 - \frac49\big) + 20\cdot 19\cdot\frac{1}{18} = \frac{40}{9} + \frac{190}{9} = \frac{230}{9}$. Earnings are $5H$: mean $\frac{200}{3} \approx 66.67$ dollars and variance $25\cdot\frac{230}{9} = \frac{5750}{9} \approx 638.9$ (standard deviation about $25.3$ dollars).
>
> (c) $\rho = \frac{\sigma^2}{\mu - \mu^2} = \frac{1/18}{2/9} = \frac14$.

> **Solution 7.16**
>
> (a) Given $N = n$, $S$ is a sum of $n$ independent normals with mean 0 and variance 4, so $E[S \mid N] = 0$ and $\operatorname{var}(S \mid N) = 4N$. By the law of total variance, $\operatorname{var}(S) = E[4N] + \operatorname{var}(0) = 12$.
>
> (b) $E[SN] = E\big[N\,E[S \mid N]\big] = 0$ and $E[S] = 0$, so $\operatorname{cov}(S, N) = 0$: uncorrelated.
>
> (c) Not independent. Given $N = n$, $S$ is normal with mean 0 and variance $4n$ (a sum of independent normals is normal, Section 6.11). Since $\operatorname{var}(N) = 10 - 9 = 1 > 0$, $N$ takes at least two different values with positive probability, and the conditional distributions of $S$ for those values have different variances. So the conditional distribution of $S$ depends on $N$.
>
> (d) $E[S^2 \mid N] = \operatorname{var}(S \mid N) + 0 = 4N$, so $E[S^2N] = E[4N^2] = 40$ and $E[S^2] = 12$. Hence $\operatorname{cov}(S^2, N) = 40 - 12 \times 3 = 4 \ne 0$, a second proof of dependence: $N$ affects the spread of $S$, not its centre.

> **Solution 7.17**
>
> Condition on $N$ and take out the known factor: $E[YN \mid N] = N\,E[Y \mid N] = N^2E[X]$. So $E[YN] = E[X]\,E[N^2]$, and $\operatorname{cov}(Y, N) = E[X]E[N^2] - E[X]E[N]\cdot E[N] = E[X]\operatorname{var}(N)$.
>
> For the crates: $\operatorname{cov}(T, N) = 12 \times 4 = 48$, and $\rho(T, N) = \frac{48}{\sqrt{648}\cdot 2} = \frac{24}{18\sqrt2} = \frac{2\sqrt2}{3} \approx 0.943$. The number of boxes almost determines the number of widgets, consistent with the observation in Worked example 7.14 that most of the variance of $T$ comes from $N$.

> **Solution 7.18**
>
> Let $Y$ be the machine and $X$ the length. 
>
> (a) $E[X] = 0.5(100) + 0.3(102) + 0.2(97) = 50 + 30.6 + 19.4 = 100$. Within: $E[\operatorname{var}(X \mid Y)] = 0.5(1) + 0.3(4) + 0.2(2.25) = 2.15$. Between: $0.5(0)^2 + 0.3(2)^2 + 0.2(-3)^2 = 1.2 + 1.8 = 3.0$. Total $\operatorname{var}(X) = 5.15$ mm², standard deviation about $2.27$ mm.
>
> (b) $3.0/5.15 \approx 0.583$: more than half of the variability comes from the machines having different means.
>
> (c) New mean $50 + 30.6 + 20 = 100.6$. Within is unchanged at $2.15$. Between: $0.5(-0.6)^2 + 0.3(1.4)^2 + 0.2(-0.6)^2 = 0.18 + 0.588 + 0.072 = 0.84$. New variance $2.15 + 0.84 = 2.99$ mm²: recalibrating one machine cuts the variance by 42 percent without making any machine more precise.

## 7.12 Summary

Covariance measures whether two random variables tend to sit on the same side of their means: $\operatorname{cov}(X, Y) = E[(X - E[X])(Y - E[Y])] = E[XY] - E[X]E[Y]$. It is linear in each argument, equals the variance when the two arguments coincide, and is zero for independent variables, although zero covariance does not imply independence. Dividing by the standard deviations gives the correlation coefficient $\rho$, which has no units, is unchanged by changes of scale and origin (up to sign), lies between $-1$ and $1$ by the Schwarz inequality, and equals $\pm1$ exactly when the variables are linearly related. Covariances are what is needed for the variance of a sum of dependent variables.

The conditional expectation $E[X \mid Y]$ is a random variable, the function of $Y$ that takes the value $E[X \mid Y = y]$ when $Y = y$. Its mean is $E[X]$ (iterated expectations, the total expectation theorem in new notation), and its variance is the "between" part of the variance of $X$. The conditional variance $\operatorname{var}(X \mid Y)$ is likewise a random variable, and its mean is the "within" part. Together they give the law of total variance, which lets us compute variances one layer of randomness at a time. Applied to a sum of a random number of i.i.d. terms independent of the count, the two laws give the mean and variance of a random sum. Applied to a coin of random bias, they show that tosses which are independent given the bias are positively correlated unconditionally, and that uncertainty about the bias does not average away.

- $\operatorname{cov}(X, Y) = E[XY] - E[X]E[Y]$; independent implies uncorrelated, not conversely.
- $\rho = \operatorname{cov}(X, Y)/(\sigma_X\sigma_Y) \in [-1, 1]$; $|\rho| = 1$ exactly for a linear relation.
- $\operatorname{var}(\sum X_i) = \sum\operatorname{var}(X_i) + \sum_{i \ne j}\operatorname{cov}(X_i, X_j)$, the last sum over ordered pairs.
- $E[X \mid Y] = g(Y)$ with $g(y) = E[X \mid Y = y]$; $E[E[X \mid Y]] = E[X]$.
- $\operatorname{var}(X) = E[\operatorname{var}(X \mid Y)] + \operatorname{var}(E[X \mid Y])$: within plus between.
- Random sum, $N$ independent of i.i.d. $X_i$: $E[Y] = E[N]E[X]$, $\operatorname{var}(Y) = E[N]\operatorname{var}(X) + (E[X])^2\operatorname{var}(N)$.
- Random bias $Q$ (mean $\mu$, variance $\sigma^2$), $n$ tosses: $\operatorname{cov}(X_i, X_j) = \sigma^2$, $\operatorname{var}(X) = n(\mu - \mu^2) + n(n - 1)\sigma^2$.

## Sources

Course: MIT OpenCourseWare, 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013, taught by John Tsitsiklis: [course home page](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/).

- Lecture 11 slides and video transcripts (Fall 2013 and the Fall 2011 alternate delivery), "Derived Distributions; Convolution; Covariance and Correlation": the scatter-diagram motivation, the definition and computing formula of covariance, the variance of a sum and the remark about the factor 2 on the slide, independence implying zero covariance, the correlation coefficient, its range and the linear-relation case (Sections 7.2 to 7.4).
- Lecture 12 slides and video transcripts (Fall 2013 and the Fall 2011 alternate delivery), "Iterated Expectations; Sum of a Random Number of Random Variables": the conditional expectation as a random variable, the stick example, the law of iterated expectations, the conditional variance, the proof and interpretation of the law of total variance, the two-section quiz example, the two-piece density, and the bookstore random sum (Sections 7.5 to 7.8).
- Recitation 12 solutions, Problem 4: the alternative proof of the Schwarz inequality (Theorems 7.4 and 7.5).
- Recitation 13 problems and solutions: the generalised law of iterated expectations (Theorem 7.9), the variance in the stick-breaking problem (Worked example 7.11; Exercise 11 generalises it), widgets and crates (Worked example 7.14, with new numbers and an extra level).
- Recitation videos "The Variance in the Stick Breaking Problem" and "Widgets and Crates" (Worked examples 7.11 and 7.14), and "Flipping a Coin a Random Number of Times" (Exercise 13 adapted).
- Tutorial videos "Using the Conditional Expectation and Variance" (Worked example 7.12, with a new region), "A Random Number of Coin Flips" (Worked example 7.13, with a new die and coin) and "A Coin with a Random Bias" (Section 7.9).
- Lecture 12 bonus video problem and solution (Problem 27, a coin of random bias tossed $n$ times): Section 7.9 and Worked example 7.15.
- Problem Set 6 and solutions: Problems 3, 4, 5 and G1 (Exercises 3, 10, 14 and 8 are adapted from them, with changed numbers or regions).
- Quiz 2 review slides (Fall 2010): Section 7.10.
- Fall 2009 Quiz 2 and solutions, Problems 3 and 4 (Exercise 7 and Worked example 7.8 adapted); Spring 2008 Quiz 2 and solutions, Question 3 (Exercise 15 adapted); Fall 2010 Quiz 2 and solutions, Problem 2 (Exercise 16 adapted).
- Readings named on the lecture slides (supplementary, not used directly here): D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, 2nd ed., Athena Scientific, 2008, Sections 4.2, 4.3 and parts of 4.5.

Beyond the course (author additions, marked in the text): the portfolio-diversification example, the remark that correlation does not establish causation, the geometric stopping example showing that the random-sum variance formula needs independence, the integral $\int_0^1 q^k(1 - q)^{n - k}\,dq$ used to show that a uniformly random bias makes the number of heads uniform, and the machine example of Exercise 18. All numerical examples and exercises are original or adapted with changed data, and every number is recomputed in the chapter's verification script.

