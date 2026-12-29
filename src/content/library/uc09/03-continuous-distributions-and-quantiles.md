## 3.1 A forecast you cannot put in a table

A café kitchen plans tomorrow's yogurt. Order too little and customers leave without dessert; order too much and the surplus is thrown away. The planner does not know tomorrow's sales, but she knows something: they will land somewhere between 400 and 600 ounces, and they could land anywhere in that range. Chapter 1 gave us tools for counts such as "3 of 12 customers", where the possible values can be listed in a table. Yogurt is weighed, not counted. Between 450 and 451 ounces there are infinitely many possible weights (450.5, 450.25, 450.123, …), so there is no table to write.

The same difficulty appears with money and with physical output. An online store's net revenue for a day is a dollar amount with cents, and for planning purposes it behaves as if it could be any number along a line. A smelter's daily output of melted gold is measured in tons, to as many decimals as the scale allows. We want answers to questions such as:

- What is the chance that tomorrow's sales fall between 450 and 500 ounces?
- What is the chance that the store's revenue exceeds \$9,500?
- How much stock must I hold so that I run out on at most 2 days in 100?
- How often is the plant's output at least two standard deviations from its usual level?

This chapter builds the machinery for those questions. It follows the second half of Lecture 4 and Lecture 5 of MIT 15.060 (the course lists "continuous random variables, the probability density function, and the cumulative distribution function", the continuous uniform distribution, and the Normal distribution), and it is organised around the three business settings of the course's Homework 2: yogurt sales, e-store revenue and melted-gold production. Chapter 1 handled probabilities by adding table entries. Here we will replace that addition by *area under a curve*, and then learn to run the machinery backwards: given a probability, find the *quantile*, the value that has that probability below it.

## 3.2 Density, area and the cumulative distribution function

### Why a continuous variable needs a new idea

Suppose sales $X$ can be any number from 400 to 600, and suppose we try to assign the probability "$P(X = 450)$" in the way we did for tables. If no value is favoured, every one of the infinitely many possible values would have the same probability $p$. If $p$ were positive, adding up a thousand of them would give $1000p$, and adding enough of them would blow past 1. So each single value must have probability zero. (The definition below makes this hold for every continuous variable, favoured values or not.) That sounds paradoxical, because *something* happens tomorrow. The resolution is that probability for a continuous variable lives on **intervals**, not on single points: "between 450 and 500" can have a positive probability even though each exact value inside has probability zero.

Analogy: a metal bar has total mass 1 kg, but the mass of any single mathematical point of the bar is zero. Mass sits in pieces of the bar, and the mass of a piece is (density) times (length) when the density is uniform, or the integral of the density when it varies. The analogy breaks in one respect: a physical bar is made of atoms, so a "point" holds some mass after all. The probability version is exact: a point really has probability zero.

### Definition: the probability density function

A random variable $X$ is **continuous** with **probability density function** (pdf) $f$ if $f(x) \ge 0$ for all $x$ and, for every interval from $a$ to $b$,

$$
P(a \le X \le b) = \int_a^b f(x)\,dx .
$$

In words, the probability is the area under the graph of $f$ between $a$ and $b$. Two requirements follow. The total area is 1:

$$
\int_{-\infty}^{\infty} f(x)\,dx = 1 ,
$$

and a single point has area zero, so $P(X = a) = 0$ and therefore

$$
P(a \le X \le b) = P(a < X < b) = P(a \le X < b) .
$$

For a continuous variable it makes no difference whether an inequality is strict. (This differs from the binomial of Chapter 1, where "at most 3" and "fewer than 3" were different events.)

Notation: $X$ is the random quantity (capital letter), $x$ is a particular value it might take (lower case), and $f(x)$ is the *height* of the curve at $x$. A common beginner's mistake is to read $f(x)$ as a probability. It is not: it is a probability *per unit of $x$*, like grams per centimetre. It can even exceed 1 (if all the probability is spread evenly over an interval of length $0.1$, the height is $10$). Only areas are probabilities.

### Definition: the cumulative distribution function

The **cumulative distribution function** (cdf) records the area to the left of a point:

$$
F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt .
$$

($t$ is just a dummy variable for the integration; it keeps the upper limit $x$ separate from the variable being integrated.) The cdf has three properties you can see by thinking of the area growing as $x$ moves right: it never decreases, it starts at 0 far to the left and ends at 1 far to the right, and an interval probability is a difference,

$$
P(a < X \le b) = F(b) - F(a) .
$$

Why: the area from $-\infty$ to $b$ is the area to $a$ plus the area from $a$ to $b$, so the area from $a$ to $b$ is $F(b) - F(a)$. Right-tail probabilities use the complement: $P(X > b) = 1 - F(b)$, because the whole area is 1 and the part left of $b$ is $F(b)$.

> **Key idea: continuous probability is area**
>
> A continuous random variable is described by a density curve $f$ whose total area is 1. Probabilities of intervals are areas; single points have probability zero; the cdf $F(x) = P(X \le x)$ turns every question into subtraction, $P(a < X \le b) = F(b) - F(a)$, or complement, $P(X > b) = 1 - F(b)$.

## 3.3 The continuous uniform distribution

### The model

If all we know is that sales are between 400 and 600 ounces and that no part of that range is more likely than any other, the honest density is a flat line. A random variable $X$ has the **continuous uniform distribution on $[a, b]$**, written $X \sim U(a, b)$, if

$$
f(x) =
\begin{cases}
\dfrac{1}{b - a} & a \le x \le b ,\\[2mm]
0 & \text{otherwise.}
\end{cases}
$$

The values $a$ and $b$ are the ends of the **support**, the set where the density is positive. Check that the area is 1: the shape is a rectangle of width $b - a$ and height $1/(b-a)$, and $(b-a)\cdot \frac{1}{b-a} = 1$. The height has to be exactly $1/(b-a)$ for that to hold, which is why the density is *lower* the wider the range.

For the yogurt problem (Homework 2, Question 1) the parameters are $a = 400$ and $b = 600$ ounces, so the height is $1/200 = 0.005$ per ounce.

### Interval probabilities

For a sub-interval $[c, d]$ inside the support, the area is a rectangle of width $d - c$ and height $1/(b-a)$:

$$
P(c \le X \le d) = \frac{d - c}{b - a} \qquad (a \le c \le d \le b).
$$

The probability is simply the *fraction of the support* that the interval occupies. Equivalently, the cdf is a straight ramp:

$$
F(x) =
\begin{cases}
0 & x < a ,\\
\dfrac{x - a}{b - a} & a \le x \le b ,\\[2mm]
1 & x > b .
\end{cases}
$$

> **Worked example 3.1: yogurt between 450 and 500 ounces**
>
> Here $X \sim U(400, 600)$ ounces, with density $0.005$ per ounce on $[400, 600]$.
>
> The interval $[450, 500]$ has width $50$ and lies entirely inside the support. So
>
> $P(450 \le X \le 500) = \dfrac{500 - 450}{600 - 400} = \dfrac{50}{200} = 0.25$.
>
> Check with the cdf: $F(500) = (500 - 400)/200 = 0.5$ and $F(450) = (450 - 400)/200 = 0.25$, and $0.5 - 0.25 = 0.25$. Check with the area: width $50$ times height $0.005$ is $0.25$. A quarter of the days, the planner should expect to sell between 450 and 500 ounces.

<!-- visual:f3-1 -->

The figure shows the flat density on $[400, 600]$, the shaded rectangle for $[450, 500]$, and the empty region below 400 and above 600. Notice that the shaded area is a quarter of the whole rectangle: the width of the shaded part is a quarter of the support, and the height is the same.

### Intervals outside the support

Part (b) of the same question asks for the probability that tomorrow's sales are between 300 and 350 ounces. That interval lies entirely to the left of 400, where the density is zero. The area is $0$:

$$
P(300 \le X \le 350) = \int_{300}^{350} 0\,dx = 0 .
$$

Using the cdf gives the same answer: $F(350) = 0$ and $F(300) = 0$, so the difference is $0$. A probability of zero here does not mean "very unlikely"; it means that *the model says it cannot happen*. That is a modelling statement, and it is only as good as the assumption that sales never leave 400 to 600. If the café's sales could occasionally drop to 350, the uniform model would be wrong, and the zero would be an artefact of the model, not a fact about the world. Section 3.10 returns to this.

What about an interval that sticks out of the support, such as $[550, 700]$? Only the part inside the support carries probability: the overlap is $[550, 600]$, so $P(550 \le X \le 700) = 50/200 = 0.25$. In general, $P(c \le X \le d) = F(d) - F(c)$ handles every case automatically, because the cdf is $0$ to the left of the support and $1$ to the right.

> **Warning: do not apply the formula blindly**
>
> The simple rule $(d - c)/(b - a)$ is valid only when $[c, d]$ lies inside $[a, b]$. When in doubt, clip the interval to the support first, or use $F(d) - F(c)$.

### Mean and standard deviation of a uniform variable

In Chapter 1 the mean was a sum $\sum x_i p_i$. For a continuous variable the sum becomes an integral with the density as weight:

$$
\mu = E[X] = \int_{-\infty}^{\infty} x\,f(x)\,dx , \qquad \sigma^2 = \operatorname{Var}(X) = \int_{-\infty}^{\infty} (x - \mu)^2 f(x)\,dx .
$$

For $X \sim U(a, b)$ both can be computed with no skipped algebra. The mean:

$$
\mu = \int_a^b x\,\frac{1}{b-a}\,dx = \frac{1}{b-a}\cdot\frac{b^2 - a^2}{2} = \frac{(b - a)(b + a)}{2(b - a)} = \frac{a + b}{2} .
$$

The mean is the midpoint, as symmetry suggests. For the variance use the identity $\operatorname{Var}(X) = E[X^2] - \mu^2$ (expand $(x - \mu)^2 = x^2 - 2\mu x + \mu^2$ and integrate term by term: $E[X^2] - 2\mu\cdot\mu + \mu^2$). Then

$$
E[X^2] = \frac{1}{b-a}\cdot\frac{b^3 - a^3}{3} = \frac{(b - a)(b^2 + ab + a^2)}{3(b - a)} = \frac{a^2 + ab + b^2}{3} ,
$$

using $b^3 - a^3 = (b - a)(b^2 + ab + a^2)$. Therefore

$$
\sigma^2 = \frac{a^2 + ab + b^2}{3} - \frac{(a + b)^2}{4} = \frac{4a^2 + 4ab + 4b^2 - 3a^2 - 6ab - 3b^2}{12} = \frac{a^2 - 2ab + b^2}{12} = \frac{(b - a)^2}{12} .
$$

For the yogurt example: $\mu = (400 + 600)/2 = 500$ ounces and $\sigma = 200/\sqrt{12} \approx 57.74$ ounces. A numerical sanity check: if sales were spread over $[400, 600]$, a typical distance from 500 should be somewhere between 0 and 100; the value 57.74 is in that range, and about 58 is plausible because the average distance from the centre of a flat range is 50 and standard deviation weights large deviations a little more.

## 3.4 The Normal distribution

### The real problem

The flat model says "anywhere in the range is equally likely". Most business quantities are not like that. Daily net revenue has a typical level, and days far above or far below it are rarer than days near it. Daily gold output hovers around a usual figure. A distribution with a single central hump and symmetric tails, a **bell curve**, is the standard model. It is called the **Normal distribution**, and it appears in so many management problems that the Lecture 4 summary of the course promises to show "how the Normal distribution arises in models of many management problems". (Lecture 5 goes on to sums of Normal variables and the Central Limit Theorem; here we only use the distribution itself.)

### Definition and notation

$X$ is **Normal with mean $\mu$ and standard deviation $\sigma$**, written $X \sim N(\mu, \sigma^2)$ (we also write $N(\mu,\sigma)$ when we want to emphasise the standard deviation; always say which one you mean), if its density is

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}}\;e^{-(x - \mu)^2 / (2\sigma^2)}, \qquad -\infty < x < \infty .
$$

Symbols: $\mu$ is where the curve is centred and highest; $\sigma > 0$ sets the width; $e \approx 2.718$ and $\pi \approx 3.1416$ are constants; the factor $\frac{1}{\sigma\sqrt{2\pi}}$ is there only to make the total area equal to 1. Its important features:

- The curve is symmetric about $\mu$, so the mean, the median and the mode all equal $\mu$.
- The exponent is $-(x-\mu)^2/(2\sigma^2)$: the density depends on the distance from $\mu$ measured in units of $\sigma$, and it falls off quickly (but never reaches zero) in both directions.
- The mean really is $\mu$ and the standard deviation really is $\sigma$; that is why the parameters have those names.
- The curve has inflection points at $\mu \pm \sigma$ (where it changes from bending downward to bending upward).

Unlike the uniform case, the Normal density has **no antiderivative in elementary functions**: you cannot write $\int e^{-t^2/2}\,dt$ using polynomials, exponentials and logarithms. So areas are looked up (in a table) or computed (by software). That would seem to need a different table for every $\mu$ and $\sigma$. The next step removes that difficulty.

### The standard Normal and standardisation

The **standard Normal** has $\mu = 0$ and $\sigma = 1$; its variable is conventionally called $Z$, with density $\varphi(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}$ and cdf

$$
\Phi(z) = P(Z \le z) = \int_{-\infty}^{z} \varphi(t)\,dt .
$$

($\varphi$ is the Greek letter phi in its lowercase form, $\Phi$ the capital.) Tables and software give $\Phi$ directly.

> **Theorem 3.1 (standardisation)**
>
> If $X \sim N(\mu, \sigma^2)$ with $\sigma > 0$, then for every $x$,
>
> $P(X \le x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.

**Proof.** Start from the definition and substitute $s = (t - \mu)/\sigma$ in the integral. Then $t = \mu + \sigma s$ and $dt = \sigma\,ds$; when $t = x$, $s = (x-\mu)/\sigma$; and $s \to -\infty$ as $t \to -\infty$ because $\sigma > 0$. So

$$
P(X \le x) = \int_{-\infty}^{x} \frac{1}{\sigma\sqrt{2\pi}} e^{-(t - \mu)^2/(2\sigma^2)}\,dt = \int_{-\infty}^{(x-\mu)/\sigma} \frac{1}{\sigma\sqrt{2\pi}} e^{-s^2/2}\,\sigma\,ds = \int_{-\infty}^{(x-\mu)/\sigma} \varphi(s)\,ds = \Phi\!\left(\frac{x-\mu}{\sigma}\right). \qquad\blacksquare
$$

The number $z = (x - \mu)/\sigma$ is the **z-score** of $x$: how many standard deviations $x$ lies above ($z > 0$) or below ($z < 0$) the mean. Standardisation says that *every* Normal question is a question about the single curve $\Phi$ once you convert values to z-scores. This is the same idea as converting temperatures to a common scale before comparing them.

### Symmetry

Because $\varphi(-z) = \varphi(z)$, the curve is a mirror image about 0, and the area to the left of $-z$ equals the area to the right of $z$:

$$
\Phi(-z) = 1 - \Phi(z) .
$$

Consequently $\Phi(0) = 0.5$, and tables need only list positive $z$. Six values that recur throughout this chapter (to four decimals):

| $p$ | 0.60 | 0.75 | 0.90 | 0.95 | 0.975 | 0.99 |
|---|---|---|---|---|---|---|
| $z_p = \Phi^{-1}(p)$ | 0.2533 | 0.6745 | 1.2816 | 1.6449 | 1.9600 | 2.3263 |

and a few cdf values: $\Phi(1) = 0.8413$, $\Phi(2) = 0.9772$, $\Phi(3) = 0.9987$.

<!-- visual:f3-2 -->

The figure shows the standard Normal curve with the central areas marked. Notice how much probability sits near the middle: about 68.3% within one $\sigma$ of the mean, 95.4% within two, and 99.7% within three. We will check each of these in Section 3.8.

## 3.5 Probabilities of events: the e-store

Homework 2, Question 2 models the daily net revenue of an e-store as Normal with mean $\mu = \$10{,}000$ and standard deviation $\sigma = \$6{,}500$. Let $X$ be tomorrow's net revenue in dollars. (Net revenue can be negative on a day when returns and costs exceed sales, which is why a Normal model, which allows negative values, is not absurd here. Section 3.10 asks how serious the approximation is.)

### A right-tail probability

> **Worked example 3.2: will revenue exceed \$9,500?**
>
> We want $P(X > 9500)$.
>
> Step 1, take the complement: $P(X > 9500) = 1 - P(X \le 9500)$. (For a continuous variable, $\le$ versus $<$ does not matter.)
>
> Step 2, standardise: $z = \dfrac{9500 - 10000}{6500} = \dfrac{-500}{6500} = -0.0769$ (to four decimals).
>
> Step 3, look up: $P(X \le 9500) = \Phi(-0.0769) = 1 - \Phi(0.0769) \approx 1 - 0.5307 = 0.4693$.
>
> Step 4, complement: $P(X > 9500) = 1 - 0.4693 = 0.5307$.
>
> Equivalently, by symmetry, $P(X > 9500) = P(Z > -0.0769) = \Phi(0.0769) \approx 0.5307$.
>
> Sanity check: \$9,500 is only \$500 below the mean, a very small fraction of $\sigma = 6500$, so the probability of exceeding it must be just above one half. 0.5307 agrees.

So on about 53% of days, net revenue exceeds \$9,500. The reasoning shows the pattern for every Normal probability: convert to $z$, use $\Phi$, then use complement or difference to match the event.

### Negative revenue

Part (c) asks what proportion of days have negative net revenue, that is $P(X < 0)$:

> **Worked example 3.3: the proportion of loss days**
>
> $z = \dfrac{0 - 10000}{6500} = -1.5385$. Then $P(X < 0) = \Phi(-1.5385) = 1 - \Phi(1.5385) \approx 1 - 0.9380 = 0.0620$.
>
> About 6.2% of days, roughly 1 day in 16, have negative net revenue under this model.
>
> Check: the mean is 1.54 standard deviations above 0. The probability of being more than 1.54 standard deviations below the mean is below the one-sided 1-standard-deviation value of 0.1587 (from $\Phi(-1) = 0.1587$) and above the two-standard-deviation value 0.0228. 0.062 lies between, as it should.

### Intervals

A two-sided event uses a difference. For instance, revenue between \$5,000 and \$15,000 is a symmetric band of \$5,000 around the mean, i.e. $z = \pm 5000/6500 = \pm 0.7692$, and

$$
P(5000 \le X \le 15000) = \Phi(0.7692) - \Phi(-0.7692) = 2\Phi(0.7692) - 1 \approx 2(0.7791) - 1 = 0.5582 .
$$

The general rule is the one from Section 3.2: $P(c \le X \le d) = \Phi\!\left(\frac{d - \mu}{\sigma}\right) - \Phi\!\left(\frac{c - \mu}{\sigma}\right)$.

<!-- visual:f3-3 -->

The figure shades two events on the same revenue curve: the loss tail $X < 0$ and the right region $X > 9500$. Notice that the loss tail is a thin sliver on the far left, while the second event covers the whole right half of the curve plus a small piece of the left half.

<!-- visual:i3-1 -->

Use the explorer to change $\mu$, $\sigma$ and the interval; confirm that the readouts for the e-store defaults match Examples 3.2 and 3.3, then watch what happens to the loss-day probability as $\sigma$ shrinks or grows.

## 3.6 Running the machine backwards: finding a threshold

### The real problem

So far we chose a value and asked for the probability. Planning usually works the other way. A manager does not ask "what is the chance revenue exceeds \$9,500?", she asks "what level of revenue can we be 60% sure of beating?". The question has the form: *given a probability, find the value.* That is the **inverse** problem, and it uses the inverse function $\Phi^{-1}$.

### Definition

For $0 < p < 1$, the **standard Normal quantile** $z_p = \Phi^{-1}(p)$ is the unique number with $\Phi(z_p) = p$, that is, with area $p$ to its left. It exists and is unique because $\Phi$ rises strictly and continuously from 0 to 1. For a general $X \sim N(\mu, \sigma^2)$ the value $x$ with $P(X \le x) = p$ follows from Theorem 3.1:

$$
\Phi\!\left(\frac{x - \mu}{\sigma}\right) = p \quad\Longrightarrow\quad \frac{x - \mu}{\sigma} = z_p \quad\Longrightarrow\quad x = \mu + \sigma z_p .
$$

(Apply $\Phi^{-1}$ to both sides, then solve for $x$.) This is the standardisation in reverse: from $z$-score back to the original units.

### Method: translate the sentence into "area to the left"

Table and software functions give *left-hand* areas. Every inverse question should therefore be rewritten in the form "$P(X \le x) = p$":

- "$P(X < a) = 0.25$": already in the form, $p = 0.25$.
- "$P(X > b) = 0.40$": the area to the left is $1 - 0.40 = 0.60$, so $p = 0.60$.
- "$P(X \ge c) = 0.50$": $p = 0.50$.

> **Worked example 3.4: the revenue level beaten 60% of the time**
>
> Homework 2, Question 2(b): $X \sim N(10000, 6500^2)$ and $P(X > b) = 0.60$.
>
> Step 1, rewrite: $P(X \le b) = 1 - 0.60 = 0.40$.
>
> Step 2, find the z-score with 0.40 to its left. By symmetry $z_{0.40} = -z_{0.60} = -0.2533$. (Negative, because 0.40 is below one half, so the threshold lies below the mean.)
>
> Step 3, convert: $b = \mu + \sigma z_{0.40} = 10000 + 6500(-0.2533) = 10000 - 1646.45 = 8353.55$ with the rounded $z$, or $8353.24$ at full precision.
>
> Answer: $b \approx \$8{,}353$. Revenue exceeds about \$8,353 on 60% of days.
>
> Check by going forward: $z = (8353 - 10000)/6500 = -0.2534$, and $P(X > 8353) = \Phi(0.2534) \approx 0.600$. The direction is sensible: for a probability above one half, the threshold must be below the mean, since more than half the distribution lies to its right.

Notice that the answer, \$8,353, is lower than the number in part (a), \$9,500, and the corresponding probability is higher (0.60 against 0.5307). Lowering the bar makes it easier to clear. Whenever you finish an inverse problem, compare with the mean and ask whether the side is right.

### Reading values: tables and software

Different tools give $\Phi$ and $\Phi^{-1}$ under different names; for instance, spreadsheets provide a standard Normal cdf and its inverse, and in Python `scipy.stats.norm.cdf` and `norm.ppf` (the "percent point function", another name for the quantile function) do the same. This is a beyond-the-course remark about tools; the course's own problems do not prescribe a particular function name. Whichever you use, remember that all of them return *left-hand areas* and that the quantile function takes a probability between 0 and 1.

## 3.7 Quantiles

### Definition

A **quantile** generalises the thresholds of the last section. For a continuous random variable with cdf $F$ and a probability $p$ between 0 and 1, the **$p$-quantile** $q_p$ is the value with

$$
P(X \le q_p) = F(q_p) = p .
$$

Such a value always exists, because $F$ rises continuously from 0 to 1. It is *unique* when $F$ is strictly increasing on the range where $0 < F < 1$, which is true for every uniform and every Normal model in this book. (If a density were zero on a gap in the middle of its range, $F$ would be flat across the gap and a whole interval of values could share the same $F$; a convention such as "take the smallest such value" is then needed. We will not meet that case.)

The $p$-quantile is also called the $100p$-th **percentile**. Three have special names:

- the **median**, $q_{0.50}$: half of the probability lies on each side;
- the **first quartile** (25th percentile), $q_{0.25}$;
- the **third quartile** (75th percentile), $q_{0.75}$.

The distance $q_{0.75} - q_{0.25}$ is the **interquartile range** (IQR): the width of the interval holding the middle half of the probability.

Quantiles answer "how large can I expect it to be, nine times in ten?" in a way that stays meaningful for any shape of distribution. They are the tool behind stock levels, capacity planning and "value at risk"-type statements: "we will beat this on 95% of days".

### Quantiles of the uniform distribution

For $X \sim U(a, b)$, solve $(q - a)/(b - a) = p$: $q_p = a + p(b - a)$. The quantile just walks a fraction $p$ of the way along the support. For yogurt, $q_{0.90} = 400 + 0.9 \cdot 200 = 580$ ounces, and the median is $500$.

### Quantiles of the Normal distribution

From Section 3.6, $q_p = \mu + \sigma z_p$. The quartiles of the standard Normal are $z_{0.25} = -0.6745$ and $z_{0.75} = +0.6745$, so for any Normal

$$
q_{0.25} = \mu - 0.6745\,\sigma , \qquad q_{0.50} = \mu , \qquad q_{0.75} = \mu + 0.6745\,\sigma , \qquad \text{IQR} = 1.349\,\sigma .
$$

> **Worked example 3.5: quantiles of daily gold production**
>
> Homework 2, Question 3: daily production $X \sim N(50, 10^2)$ tons.
>
> (a) $P(X < a) = 0.25$. This is already a left-hand area, so $a = q_{0.25} = 50 + 10(-0.6745) = 43.26$ tons. Check: $z = (43.26 - 50)/10 = -0.674$, and $\Phi(-0.674) \approx 0.25$.
>
> (b) $P(X \ge b) = 0.25$. The area to the left is $0.75$, so $b = q_{0.75} = 50 + 10(0.6745) = 56.74$ tons. This is the mirror image of (a) about the mean: $50 - 6.74$ and $50 + 6.74$.
>
> (c) $P(X \ge c) = 0.50$. The area to the left is $0.50$ and $z_{0.50} = 0$, so $c = 50$ tons: the median equals the mean for any Normal.
>
> Interpretation: on a typical day the plant produces about 50 tons; the central half of days lies between 43.26 and 56.74 tons, an interquartile range of $13.49$ tons.

There is one thing in (b) that regularly trips up learners: the phrase "at least $b$" describes a *right-hand* area. If you look up 0.25 directly you will get the answer to (a), not (b). Always draw the curve, shade the described area, and write down the area to the *left* of the threshold.

<!-- visual:f3-4 -->

The figure draws the cdf of the gold production as an S-shaped curve and shows how a quantile is found: start on the vertical axis at the probability, move right until you hit the curve, then drop down to read the value. Notice that the curve is steepest at the mean (that is where the density is highest) and flat in the tails, which is why a small change in probability near 0 or 1 moves the quantile a lot.

## 3.8 Two standard deviations from the mean

The last part of Question 3 asks for the probability that daily production is more than 70 tons or less than 30 tons. The mean is 50 and $\sigma = 10$, so 70 and 30 are exactly $\mu \pm 2\sigma$.

> **Worked example 3.6: the two-sigma tails**
>
> Let $A$ be "$X > 70$" and $B$ be "$X < 30$". They cannot happen together (no value is both above 70 and below 30), so $P(A \text{ or } B) = P(A) + P(B)$.
>
> $P(X < 30) = \Phi\!\left(\frac{30 - 50}{10}\right) = \Phi(-2) = 1 - 0.9772 = 0.0228$.
>
> $P(X > 70) = 1 - \Phi\!\left(\frac{70 - 50}{10}\right) = 1 - \Phi(2) = 0.0228$, equal to the other tail by symmetry.
>
> Total: $2 \times 0.02275 = 0.0455$ (each tail is $0.02275$ before rounding to $0.0228$).
>
> About 4.55% of days, roughly 1 day in 22, have production at least two standard deviations from the mean.

### The general rule

The calculation did not use $\mu = 50$ or $\sigma = 10$ except to place the thresholds; the answer depends only on the number of standard deviations. For any Normal variable and any $k > 0$,

$$
P(|X - \mu| \ge k\sigma) = 2\bigl(1 - \Phi(k)\bigr) .
$$

(The vertical bars mean "distance from $\mu$".) The complement is the central probability $P(|X - \mu| < k\sigma) = 2\Phi(k) - 1$. Values to remember:

| $k$ | central probability $P(\lvert X - \mu\rvert < k\sigma)$ | outside both tails |
|---|---|---|
| 1 | 0.6827 | 0.3173 |
| 2 | 0.9545 | 0.0455 |
| 3 | 0.9973 | 0.0027 |

These are the familiar "68–95–99.7" figures. They are rounded: 0.6827 is about 68%, and the two-sigma central probability is 0.9545, not 0.95. The number $1.96$ gives 95% to four decimals: $2\Phi(1.96) - 1 = 0.9500$.

> **Key idea: the answer is in standard deviations, not units**
>
> Every Normal probability depends only on the z-scores of its boundaries. A two-sigma day is a two-sigma day whether the units are tons, dollars or ounces. Once you have converted to z-scores, the original numbers have done their job.

## 3.9 From formula to simulation: generating random draws

Homework 2 is titled "Simulation", and Lecture 6 of the course introduces simulation models "based on random number generators" (the lecture summary's wording). The three problems in this chapter contain no simulation themselves, but they are exactly the building block simulations need: a way to say "tomorrow's sales behave like $U(400, 600)$" and a way for a computer to *draw* values from it. The tool linking the two is the quantile function.

> **Theorem 3.2 (inverse-transform sampling)**
>
> Let $U$ be uniform on $(0, 1)$. Let $F$ be a continuous cdf that is strictly increasing on the interval $I$ where $0 < F(x) < 1$, and let $F^{-1}$ be its quantile function: for each $u$ in $(0, 1)$, $F^{-1}(u)$ is the unique point of $I$ with $F\bigl(F^{-1}(u)\bigr) = u$. Then $X = F^{-1}(U)$ has cdf $F$.

(The hypothesis is about $I$ only, so it covers the Normal, where $I$ is the whole line, and also the uniform $U(a, b)$, whose cdf is flat outside $I = (a, b)$.)

**Proof.** Fix $x$ and a number $u$ in $(0, 1)$. We show that $F^{-1}(u) \le x$ happens exactly when $u \le F(x)$.

- If $F^{-1}(u) \le x$, apply $F$ to both sides. A cdf never decreases, so $F\bigl(F^{-1}(u)\bigr) \le F(x)$, that is, $u \le F(x)$.
- If $F^{-1}(u) > x$, there are two cases. If $x$ is in $I$, then $F$ is strictly increasing there, so $F(x) < F\bigl(F^{-1}(u)\bigr) = u$. If $x$ is not in $I$, then $x$ lies to the left of all of $I$ (it cannot lie to the right, since $F^{-1}(u)$ in $I$ is bigger than $x$), so $F(x) = 0 < u$. Either way $u > F(x)$.

So the events $F^{-1}(U) \le x$ and $U \le F(x)$ are the same event. And for a uniform $U$ on $(0,1)$, $P(U \le u) = u$ for $0 \le u \le 1$. Therefore

$$
P(X \le x) = P\bigl(F^{-1}(U) \le x\bigr) = P\bigl(U \le F(x)\bigr) = F(x) . \qquad\blacksquare
$$

So a computer needs only a source of uniform random numbers in $(0,1)$ and the quantile function of the distribution it wants. Each draw is "pick a probability at random, then report the quantile for it".

> **Worked example 3.7: three draws from each model**
>
> Suppose the random-number generator produced $u = 0.20,\ 0.50,\ 0.90$.
>
> Yogurt, $X \sim U(400, 600)$: $x = 400 + 200u = 440,\ 500,\ 580$ ounces.
>
> E-store revenue, $X \sim N(10000, 6500^2)$: $x = 10000 + 6500\,z_u$ with $z_{0.20} = -0.8416$, $z_{0.50} = 0$, $z_{0.90} = 1.2816$, giving $x \approx 4529,\ 10000,\ 18330$ dollars.
>
> The same uniform numbers produce draws that are small, middling and large in both models; only the quantile function changes how the draws are spread.

If many draws are taken, the fraction that falls below a threshold approaches the model probability. In 200,000 draws from the gold-production model the fraction below 30 tons should be close to $\Phi(-2) = 0.0228$; Exercise 13 asks how many of 10,000 draws to expect below 30 and how much that count varies, and this chapter's verification script runs exactly such a check. The bridge to genuine simulation models (Chapter 4's portfolios among them) is: replace each uncertain input by a random draw from its distribution, compute the result, repeat many times.

<!-- visual:i3-2 -->

Move the probability slider and watch the same $u$ select a point on the uniform and Normal curves. Notice that a small $u$ lands in the left tail and a large $u$ in the right, and that the Normal quantile changes slowly in the middle of the range but quickly near 0 and 1.

## 3.10 Assumptions, edge cases and limits

**Models are approximations.** The course statements say the revenue "approximately obeys" a Normal distribution and the production "approximately obeys" one too. Treat the numbers of this chapter as consequences *of the model*, not facts about the store or the plant.

**The Normal puts probability on impossible values.** The e-store example gives $P(X < 0) = 6.2\%$, which is plausible if net revenue can be negative. But a Normal model for a quantity that cannot be negative, such as production in tons, or sales in ounces, assigns small probabilities to negative values anyway. For the gold plant, $P(X < 0) = \Phi(-5) \approx 3 \times 10^{-7}$, utterly negligible; for a store with mean 10000 and $\sigma = 6500$ and a non-negative quantity, the 6.2% would be a red flag that the Normal is a poor model. The check is simple: compute $\Phi(-\mu/\sigma)$. If it is not tiny and the quantity cannot be negative, choose a different model.

**Tails are model-dependent.** Two models can agree on the mean and standard deviation and disagree sharply on tail events.

<!-- visual:f3-5 -->

Here a uniform on $[400, 600]$ (mean 500, $\sigma = 57.74$) is compared with a Normal of the same mean and standard deviation. The probability of exceeding 580 is $0.10$ under the uniform and $0.083$ under the Normal, and the probability of exceeding 600 is $0$ under the uniform but $0.042$ under the Normal. The uniform never exceeds its upper end; the Normal has no upper end at all. Neither is "right" without evidence about the real process.

**Strict versus non-strict inequality.** For continuous models, $P(X \le x) = P(X < x)$. If the real quantity is recorded in whole units (say, whole dollars), the equality is an approximation.

**Rounding.** Z-scores rounded to two decimals, as in printed tables, shift answers in the third or fourth decimal place. The text uses four decimals; software uses full precision. For example, Example 3.4 gives \$8,353.55 if $z_{0.40}$ is rounded to $-0.2533$ and \$8,353.24 with full precision.

**Standard deviation versus variance.** The notation $N(\mu, \sigma^2)$ lists the *variance*. Some software expects $\sigma$, not $\sigma^2$. In this chapter, $\sigma = 6500$ and $\sigma^2 = 42{,}250{,}000$; mixing these up gives wildly wrong probabilities.

**Evidence is required to choose a model.** Nothing in this chapter says how to *fit* a distribution to data. Chapters on regression (Chapters 5 and 6) use the Normal as a model of errors; here we have taken the parameters as given.

## 3.11 Exercises

1. **(Concept)** A random variable $X \sim U(400, 600)$ has density $0.005$ at every point of its support. (a) Why is $P(X = 450)$ equal to $0$ and not $0.005$? (b) A variable that is uniform on $[0, 0.1]$ has density $10$. Explain why a density above 1 is not a contradiction. (c) Is $P(450 \le X \le 500)$ different from $P(450 < X < 500)$?
2. **(Computation)** Tomorrow's yogurt sales are $X \sim U(400, 600)$ ounces. Compute (a) $P(X > 570)$, (b) $P(380 \le X \le 420)$, (c) $P(550 \le X \le 700)$.
3. **(Computation)** A delivery takes a time $T$ that is uniform between 5 and 17 minutes. Find the mean and standard deviation of $T$, the 90th percentile of $T$, and $P(T > 14)$.
4. **(Computation)** A bakery's daily loaf sales are $X \sim N(300, 40^2)$. Compute (a) $P(X > 350)$, (b) $P(260 < X < 340)$, (c) $P(X < 220)$.
5. **(Computation)** For the bakery of Exercise 4: (a) below what number of loaves do the worst 5% of days fall? (b) The best 10% of days exceed what number of loaves?
6. **(Computation)** For the same bakery find the first quartile, the median, the third quartile and the interquartile range.
7. **(Application)** A shop's daily demand for a product is $D \sim N(120, 25^2)$ units. (a) If it stocks 150 units, what is the probability of a stock-out, that is, $P(D > 150)$? (b) What is the smallest whole number of units it should stock so that the stock-out probability is at most 0.02? State the stock-out probability for that number.
8. **(Proof)** Using only the symmetry $\varphi(-z) = \varphi(z)$ of the standard Normal density and the fact that its total area is 1, prove that (a) $\Phi(-z) = 1 - \Phi(z)$, and (b) $P(|X - \mu| < k\sigma) = 2\Phi(k) - 1$ for $X \sim N(\mu, \sigma^2)$ and $k > 0$.
9. **(Application)** Daily gold production is $X \sim N(50, 10^2)$ tons. (a) The furnace works efficiently only if output is between 35 and 65 tons. What proportion of days is that? (b) Find the symmetric interval around 50 that contains the middle 90% of days.
10. **(Concept and application)** An e-store's daily net revenue is Normal with mean \$10,000. (a) For $\sigma = 6500$ we found $P(X < 0) = 6.2\%$. What value of $\sigma$ would make this probability exactly 1%? (b) Why might the store's analyst decide the Normal model is unsuitable if she believes revenue is never negative?
11. **(Computation)** Let net sales $X \sim N(10000, 6500^2)$ dollars and let the day's profit be $R = 0.3X - 800$ dollars (a 30% margin less a fixed daily cost of \$800). (a) For what values of $X$ is $R < 0$? (b) Find $P(R < 0)$. (c) Without a new table, what are the mean and standard deviation of $R$?
12. **(Concept)** A uniform variable on $[400, 600]$ and a Normal variable with the same mean (500) and the same standard deviation ($200/\sqrt{12} \approx 57.74$) are compared. Compute for each model (a) $P(X > 560)$ and (b) $P(X < 420)$. Which model predicts more probability in the tails beyond these thresholds, and why does that not make it automatically a better model?
13. **(Simulation bridge)** A generator supplies $u = 0.05,\ 0.50,\ 0.975$. (a) Turn them into draws of gold production $N(50, 10^2)$. (b) If 10,000 independent draws are taken from this model, about how many do you expect below 30 tons, and what is the standard deviation of that count? (Treat each draw as an independent yes/no trial from Chapter 1.)
14. **(Proof)** (a) Prove that if $U \sim U(0, 1)$ then $a + (b - a)U \sim U(a, b)$ for $a < b$. (b) Show that this is the inverse-transform rule of Theorem 3.2 for the uniform distribution on $[a, b]$.

### Solutions

> **Solution 3.1**
>
> (a) Under the uniform model no point is favoured, so every point would have the same probability $p$. If $p > 0$, then any $n$ distinct points would have total probability $np$, and choosing $n > 1/p$ points would push the total above 1, which is impossible. So $p = 0$. (Directly from the definition: $P(X = 450) = \int_{450}^{450} f(x)\,dx = 0$.) The 0.005 is a *density*: probability per ounce. Multiplying by an interval width gives a probability, and the width of a single point is 0.
>
> (b) Height 10 over width 0.1 gives area $1$. The height is probability per unit of $x$, and the unit is small, so the number can exceed 1. Only areas must be at most 1.
>
> (c) No. A single endpoint has probability 0, so including or excluding it changes nothing. Both equal $50/200 = 0.25$.

> **Solution 3.2**
>
> (a) $P(X > 570) = (600 - 570)/200 = 30/200 = 0.15$.
>
> (b) $[380, 420]$ sticks out of the support on the left. Only $[400, 420]$ counts: $20/200 = 0.10$. (With the cdf: $F(420) - F(380) = 0.10 - 0 = 0.10$.)
>
> (c) $[550, 700]$ sticks out on the right; the overlap is $[550, 600]$: $50/200 = 0.25$. (With the cdf: $F(700) - F(550) = 1 - 0.75 = 0.25$.)

> **Solution 3.3**
>
> Here $a = 5$ and $b = 17$, so $b - a = 12$. Mean $= (5 + 17)/2 = 11$ minutes. Standard deviation $= 12/\sqrt{12} = \sqrt{12} \approx 3.464$ minutes. The 90th percentile is $5 + 0.9 \cdot 12 = 15.8$ minutes. $P(T > 14) = (17 - 14)/12 = 3/12 = 0.25$.
>
> Sanity check: 15.8 exceeds 14, and $P(T > 15.8) = 0.1$ is smaller than $P(T > 14) = 0.25$, as it must be.

> **Solution 3.4**
>
> (a) $z = (350 - 300)/40 = 1.25$. $P(X > 350) = 1 - \Phi(1.25) = 1 - 0.8944 = 0.1056$.
>
> (b) $z$-scores: $(260 - 300)/40 = -1$ and $(340 - 300)/40 = 1$. $P = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 = 2(0.84134) - 1 = 0.6827$. (Using the four-decimal $\Phi(1) = 0.8413$ gives $0.6826$, a rounding difference.)
>
> (c) $z = (220 - 300)/40 = -2$. $P(X < 220) = \Phi(-2) = 0.0228$.

> **Solution 3.5**
>
> (a) We want $P(X \le x) = 0.05$, so $z_{0.05} = -1.6449$ and $x = 300 + 40(-1.6449) = 300 - 65.80 = 234.2$ loaves.
>
> (b) "The best 10%" means $P(X > x) = 0.10$, so the area to the left is $0.90$ and $z_{0.90} = 1.2816$: $x = 300 + 40(1.2816) = 351.26$ loaves.
>
> Check: 234.2 is about 1.64 standard deviations below the mean and 351.3 about 1.28 above it; the 5% tail is further out than the 10% tail, as it should be.

> **Solution 3.6**
>
> $z_{0.25} = -0.6745$ and $z_{0.75} = 0.6745$. $q_{0.25} = 300 - 40(0.6745) = 273.02$. $q_{0.50} = 300$. $q_{0.75} = 300 + 40(0.6745) = 326.98$. IQR $= 326.98 - 273.02 = 53.96$ (which equals $1.349 \times 40$).

> **Solution 3.7**
>
> (a) $z = (150 - 120)/25 = 1.2$. $P(D > 150) = 1 - \Phi(1.2) = 1 - 0.8849 = 0.1151$, about 11.5% of days.
>
> (b) We need $P(D > s) \le 0.02$, i.e. $\Phi((s - 120)/25) \ge 0.98$, i.e. $s \ge 120 + 25 z_{0.98} = 120 + 25(2.0537) = 171.34$. The stock level must be a whole number of units, so round *up* to $s = 172$ (rounding down to 171 would leave a probability above 0.02: $P(D > 171) = 1 - \Phi(2.04) = 0.0207$).
>
> For $s = 172$: $P(D > 172) = 1 - \Phi(52/25) = 1 - \Phi(2.08) = 0.0188 \le 0.02$. ✓.

> **Solution 3.8**
>
> (a) $\Phi(-z)$ is the area to the left of $-z$. Reflect the picture in the vertical axis: because $\varphi(-t) = \varphi(t)$, the area to the left of $-z$ equals the area to the right of $z$. Formally, in $\int_{-\infty}^{-z} \varphi(t)\,dt$ substitute $t = -s$, $dt = -ds$, and the limits $-\infty \to -z$ become $+\infty \to z$, so the integral is $\int_{+\infty}^{z} \varphi(-s)\,(-ds)$. Swapping the two limits changes the sign of an integral, which cancels the minus sign: the integral is $\int_{z}^{\infty} \varphi(-s)\,ds = \int_z^\infty \varphi(s)\,ds = 1 - \Phi(z)$, using total area 1.
>
> (b) By Theorem 3.1, $P(|X - \mu| < k\sigma) = P(\mu - k\sigma < X < \mu + k\sigma) = \Phi(k) - \Phi(-k)$ (the two limits standardise to $-k$ and $k$). By part (a), $= \Phi(k) - (1 - \Phi(k)) = 2\Phi(k) - 1$.
>
> Numerical check: $k = 1$: $2\Phi(1) - 1 = 2(0.84134) - 1 = 0.6827$. (With $\Phi(1)$ rounded to $0.8413$ first, the result is $0.6826$; the last digit is a rounding effect.)

> **Solution 3.9**
>
> (a) $z = (35 - 50)/10 = -1.5$ and $(65 - 50)/10 = 1.5$. $P = 2\Phi(1.5) - 1 = 2(0.9332) - 1 = 0.8664$.
>
> (b) The middle 90% leaves 5% in each tail, so the upper limit is $q_{0.95} = 50 + 10(1.6449) = 66.45$ and the lower limit is $q_{0.05} = 50 - 16.45 = 33.55$. The interval is $[33.55, 66.45]$ tons. Consistent with (a): this interval is wider than $[35, 65]$ and holds more probability (0.90 against 0.866).

> **Solution 3.10**
>
> (a) We need $P(X < 0) = \Phi(-10000/\sigma) = 0.01$, so $-10000/\sigma = z_{0.01} = -2.3263$ and $\sigma = 10000/2.3263 \approx 4298.7$ dollars ($4298.6$ with the full-precision $z_{0.01} = -2.32635$). A smaller spread pulls the loss tail in.
>
> (b) With $\sigma = 6500$ the Normal places 6.2% of its probability below 0. If revenue can never be negative, that probability should be 0, so the model assigns about 1 day in 16 to something impossible. In that case the tail is wrong enough to affect results, and a distribution on non-negative values would be better. For $\mu/\sigma = 1.54$ the problem is serious; for the gold plant with $\mu/\sigma = 5$ it would be negligible ($3 \times 10^{-7}$).

> **Solution 3.11**
>
> (a) $0.3X - 800 < 0 \iff X < 800/0.3 = 2666.67$.
>
> (b) $z = (2666.67 - 10000)/6500 = -1.1282$. $P(R < 0) = P(X < 2666.67) = \Phi(-1.1282) = 0.1296$: roughly 13% of days make a loss.
>
> (c) For a linear change $R = cX + d$ with $c > 0$, the mean becomes $cE[X] + d$ and the standard deviation becomes $c\sigma_X$: $E[R] = 0.3(10000) - 800 = 2200$ and $\sigma_R = 0.3(6500) = 1950$ (the shift does not change the spread). (That $R$ is again Normal follows from the substitution used in Theorem 3.1, applied to an increasing linear map; we use it here without proof.) Check: $P(R < 0) = \Phi(-2200/1950) = \Phi(-1.1282) = 0.1296$, the same as in (b).

> **Solution 3.12**
>
> Uniform: (a) $P(X > 560) = 40/200 = 0.20$; (b) $P(X < 420) = 20/200 = 0.10$.
>
> Normal ($\mu = 500$, $\sigma = 57.735$): (a) $z = 60/57.735 = 1.0392$, $P = 1 - \Phi(1.0392) = 0.1493$; (b) $z = -80/57.735 = -1.3856$, $P = \Phi(-1.3856) = 0.0829$.
>
> At these thresholds the uniform puts *more* probability (0.20 and 0.10) than the Normal (0.149 and 0.083), because the uniform is flat all the way to its ends; beyond the ends (above 600 or below 400) the uniform puts none while the Normal still puts some (0.042 above 600). So neither model has "fatter" tails everywhere; they differ in shape. Choosing between them needs evidence about the actual process (is the range bounded? is there a typical level?), not agreement on the mean and standard deviation.

> **Solution 3.13**
>
> (a) $z_{0.05} = -1.6449$, $z_{0.50} = 0$, $z_{0.975} = 1.9600$. Draws: $50 - 16.449 = 33.55$, $50$, and $50 + 19.60 = 69.60$ tons.
>
> (b) Each draw is below 30 with probability $p = \Phi(-2) = 0.02275$. The count is binomial with $n = 10000$: mean $np = 227.5$ and standard deviation $\sqrt{np(1 - p)} = \sqrt{10000 \cdot 0.02275 \cdot 0.97725} = 14.91$. A simulated count between about 198 and 257 (within two standard deviations) is therefore unremarkable; far outside would suggest an error in the code.

> **Solution 3.14**
>
> (a) Let $X = a + (b - a)U$. For $a \le x \le b$: $P(X \le x) = P\bigl(U \le (x - a)/(b - a)\bigr) = (x - a)/(b - a)$, because $0 \le (x-a)/(b-a) \le 1$ and $P(U \le u) = u$. For $x < a$ the event is impossible (probability 0) and for $x > b$ it is certain (probability 1). This is exactly the uniform cdf of Section 3.3, so $X \sim U(a, b)$.
>
> (b) The quantile function of $U(a, b)$ is $F^{-1}(u) = a + u(b - a)$ (Section 3.7). Applying Theorem 3.2 to a uniform $U$ gives $F^{-1}(U) = a + (b - a)U$, the same expression. Example: $u = 0.2$ gives $400 + 200(0.2) = 440$.

## 3.12 Summary

A continuous random variable cannot be tabulated, so we describe it by a density curve of total area 1; probabilities of intervals are areas, single points carry probability zero, and the cdf $F(x) = P(X \le x)$ reduces every interval or tail question to subtraction or complement. The uniform model is the flat density $1/(b-a)$ on $[a,b]$: probability is the fraction of the support covered, intervals outside the support have probability zero, the mean is the midpoint and the variance is $(b-a)^2/12$. The Normal model $N(\mu, \sigma^2)$ is the bell curve, whose probabilities all reduce to the single function $\Phi$ through the z-score $z = (x - \mu)/\sigma$. Run backwards, the same machinery gives quantiles $q_p = \mu + \sigma z_p$; the only trap is to translate the wording into the area to the *left* first. Finally, quantile functions are what let a computer draw random values from a model, which is the starting point of simulation.

- Probability for a continuous variable is area; $P(X = x) = 0$; $\le$ and $<$ do not differ.
- $U(a, b)$: $P(c \le X \le d) = (d - c)/(b - a)$ inside the support, $0$ outside it; $\mu = (a+b)/2$, $\sigma = (b - a)/\sqrt{12}$.
- Normal: standardise, $z = (x - \mu)/\sigma$, then use $\Phi$; $\Phi(-z) = 1 - \Phi(z)$.
- Inverse: write the event as "area to the left $= p$", then $x = \mu + \sigma z_p$. Key $z$: $0.6745$ (75th), $1.2816$ (90th), $1.6449$ (95th), $1.96$ (97.5th).
- Within $k$ standard deviations: 68.27% ($k=1$), 95.45% ($k=2$), 99.73% ($k=3$). Outside two: 4.55%.
- Check what the model forbids (negative values, bounded ranges) before trusting a tail probability.
- Inverse-transform sampling: $X = F^{-1}(U)$.

## Sources

- MIT OpenCourseWare 15.060 Data, Models, and Decisions, Fall 2014 (Freund, Rudin, Vielma): [course home](https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/).
- Homework 2 (Simulation), Questions 1 to 3 (yogurt sales, e-store net revenue, melted-gold production). The settings and parameters of Worked examples 3.1 to 3.6 follow these questions. Exercises 1, 2 and 9 to 13 reuse the yogurt, gold-production and e-store scenarios and parameters of Homework 2 with new questions; Exercises 3 to 8 and 14 are original.
- Course lecture summaries for Lecture 4 (continuous random variables, pdf, cdf, uniform and Normal distributions), Lecture 5 (the Normal distribution) and Lecture 6 (simulation based on random number generators), as published on the course site.
- Beyond the course: the inverse-transform theorem (Theorem 3.2) and the remarks on software functions are standard material added by the author, not taken from the course materials retrieved for this book.
