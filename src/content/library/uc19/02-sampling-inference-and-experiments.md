## 2.1 One sample, one number, and how far to trust it

A state agency wants to know whether a job search assistance program helps unemployed workers find jobs. It draws 500 people from the list of new unemployment insurance claimants, offers the program to some of them by lottery, and a few months later counts who is working. Suppose 42 percent of the treated group is employed and 30 percent of the control group is. The program seems to add 12 percentage points.

Now ask the question that this whole chapter exists to answer: *if the agency ran the same experiment again with 500 different claimants, would it get 12 again?* Certainly not exactly. A different lottery and a different handful of people give a different number. The honest question is how much the number would move from one repetition to the next, and whether a 12-point gap is large compared with that movement.

Chapter 1 gave us the language of random variables, expectation and variance. This chapter uses it to study the one random quantity every empirical study produces: a statistic computed from a sample. We follow the sequence of 14.32 (Angrist's Econometrics, MIT, Spring 2007) in its review of statistical inference: sampling distributions, the central limit theorem, and confidence intervals (course lecture notes 3 to 5), and then use them the way the course's first problem set does, on randomized social experiments. The chapter proceeds in six steps.

1. The sample mean is a random variable with a mean and a variance that we can calculate exactly (Sections 2.2 and 2.3).
2. Its distribution becomes close to normal as the sample grows, whatever the shape of the underlying data (Section 2.4, the central limit theorem).
3. A normal distribution turns a sample mean into a confidence interval (Section 2.5).
4. The same idea applies to the difference between a treated group and a control group, and gives t-tests, one-tailed and two-tailed, and a chi-squared test (Sections 2.6 to 2.8).
5. The variance formula tells the experimenter how to split a budget between treated and control subjects before collecting any data (Section 2.9).
6. The course's real experiments, and the place of the Wooldridge practice problems, are placed in context in Section 2.10.

A note on numbers. The course materials give us the *questions* asked about the Dayton wage voucher experiment and the Illinois reemployment bonus experiments, but the tables of results sit in published articles that are not part of the retained course text. Every data table in this chapter is therefore **invented for teaching**, and it is labelled so each time. Nothing here reports what those experiments actually found.

## 2.2 The sample mean and the sample variance as random variables

### The model: a random sample

Suppose the population has a distribution with mean $\mu$ and variance $\sigma^2$. Both are fixed numbers, unknown to us. We draw $n$ observations $Y_1, Y_2, \ldots, Y_n$. The phrase **random sample** (also called *i.i.d.*, for independent and identically distributed) means two things:

- each $Y_i$ has the same distribution, with $E[Y_i] = \mu$ and $\operatorname{Var}(Y_i) = \sigma^2$;
- the $Y_i$ are independent of each other: learning one of them tells us nothing about another.

Before we collect the data each $Y_i$ is a random variable. After we collect it, it is a number, $y_i$. A *statistic* is any function of the sample. The two we need are

$$
\bar Y = \frac{1}{n}\sum_{i=1}^{n} Y_i
\qquad\text{and}\qquad
s^2 = \frac{1}{n-1}\sum_{i=1}^{n} \big(Y_i - \bar Y\big)^2 .
$$

$\bar Y$ ("Y bar") is the **sample mean**, $s^2$ is the **sample variance**, and $s = \sqrt{s^2}$ is the sample standard deviation. The divisor $n - 1$ in $s^2$ is deliberate and explained below.

Because $\bar Y$ is built from random variables it is itself random. Its distribution, over all the samples we might have drawn, is the **sampling distribution** of $\bar Y$. This is the key conceptual step of the chapter, and it is the one most often missed: there are two different distributions in play. The *population distribution* describes one observation $Y_i$. The *sampling distribution* describes the statistic $\bar Y$ across hypothetical repetitions of the whole study.

Analogy: think of a bathroom scale that gives slightly different readings each time you step on it. The population distribution is the spread of the weights of many different people. The sampling distribution is the spread of the readings you get from one person standing on the scale repeatedly, or, for our purposes, the spread of the averages you get from many independent surveys. The analogy breaks down in one place: you can step on a scale a hundred times, but a real study is run once. The sampling distribution is a statement about what *would* happen under repetition, and we have to calculate it by theory (or approximate it by simulation) because we never get to watch the repetitions.

### The mean of the sample mean

By linearity of expectation (Chapter 1),

$$
E[\bar Y] = E\Big[\frac1n\sum_{i=1}^n Y_i\Big] = \frac1n\sum_{i=1}^n E[Y_i] = \frac1n \cdot n\mu = \mu .
$$

Each step is justified: pulling the constant $1/n$ out of an expectation, then expectation of a sum equals the sum of expectations (no independence is needed for this), then every term equals $\mu$. An estimator whose expected value equals the target is called **unbiased**. The sample mean is an unbiased estimator of $\mu$: on average over repeated samples, it hits the target.

### The variance of the sample mean

For the variance we do need independence. Chapter 1 showed that the variance of a sum is the sum of the variances plus twice the covariances, and independent variables have zero covariance. Also $\operatorname{Var}(aX) = a^2\operatorname{Var}(X)$. Therefore

$$
\operatorname{Var}(\bar Y)
= \operatorname{Var}\Big(\frac1n\sum_{i=1}^n Y_i\Big)
= \frac{1}{n^2}\operatorname{Var}\Big(\sum_{i=1}^n Y_i\Big)
= \frac{1}{n^2}\sum_{i=1}^n \operatorname{Var}(Y_i)
= \frac{1}{n^2}\cdot n\sigma^2
= \frac{\sigma^2}{n} .
$$

The standard deviation of the sampling distribution, $\sigma/\sqrt{n}$, is called the **standard error** of the mean. The word "error" is a reminder that it measures the typical size of the gap between $\bar Y$ and $\mu$. Two consequences deserve to be stated in words.

> **Key idea: the rate**
>
> The variance of the sample mean is $\sigma^2/n$. It falls in proportion to $1/n$, so the standard error falls in proportion to $1/\sqrt{n}$. To cut the standard error in half you need *four times* as many observations. To cut it by a factor of ten you need a hundred times as many.

> **Worked example 2.1: how big must the sample be?**
>
> Suppose the population standard deviation is $\sigma = 12$ (say, weekly hours of job search activity). With $n = 36$ the standard error is $12/\sqrt{36} = 12/6 = 2$. With $n = 144 = 4 \cdot 36$ it is $12/\sqrt{144} = 12/12 = 1$, half as large. To reach a standard error of 0.5 we solve $12/\sqrt{n} = 0.5$, so $\sqrt n = 24$ and $n = 576$, which is $16 \cdot 36$: halving twice costs a factor of $4 \cdot 4$.

Two sanity checks. If $n = 1$, the "sample mean" is just $Y_1$ and the formula gives $\sigma^2/1 = \sigma^2$, which is right. If $n \to \infty$ the variance goes to 0, so $\bar Y$ piles up at $\mu$: this is the *law of large numbers* in its variance form. A quick way to see it rigorously is Chebyshev's inequality, $P(|\bar Y - \mu| \ge \varepsilon) \le \sigma^2/(n\varepsilon^2)$, which tends to zero as $n$ grows for every fixed $\varepsilon > 0$. An estimator with this property is called **consistent**.

### The sample variance and the divisor n - 1

We want $s^2$ to be an unbiased estimator of $\sigma^2$. Start from an algebraic identity. Write $Y_i - \bar Y = (Y_i - \mu) - (\bar Y - \mu)$ and square:

$$
\sum_{i=1}^n (Y_i - \bar Y)^2
= \sum_{i=1}^n (Y_i - \mu)^2 - 2(\bar Y - \mu)\sum_{i=1}^n (Y_i - \mu) + n(\bar Y - \mu)^2 .
$$

Since $\sum_i (Y_i - \mu) = n(\bar Y - \mu)$, the middle term equals $-2n(\bar Y - \mu)^2$, and combining it with the last term leaves

$$
\sum_{i=1}^n (Y_i - \bar Y)^2 = \sum_{i=1}^n (Y_i - \mu)^2 - n(\bar Y - \mu)^2 .
$$

Take expectations. The first sum has expectation $n\sigma^2$, because $E[(Y_i - \mu)^2] = \sigma^2$ for each $i$. In the last term, $E[(\bar Y - \mu)^2] = \operatorname{Var}(\bar Y) = \sigma^2/n$. So

$$
E\Big[\sum_{i=1}^n (Y_i - \bar Y)^2\Big] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n-1)\sigma^2 .
$$

Dividing by $n - 1$ gives $E[s^2] = \sigma^2$. Dividing by $n$ instead would give $\frac{n-1}{n}\sigma^2$, which is too small. The intuition is in the identity itself: deviations are measured from $\bar Y$, which is the point that sits closest to the data, so they are on average slightly smaller than deviations from the true $\mu$. The missing amount is exactly the $n(\bar Y - \mu)^2$ term.

> **Worked example 2.2: checking unbiasedness by listing every sample**
>
> Let the population be a fair coin coded 0 or 1, so $\mu = 0.5$ and $\sigma^2 = 0.25$. Draw $n = 2$ observations. The four equally likely samples are $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$. For $(0,0)$ and $(1,1)$ the sample mean equals each observation, so $s^2 = 0$. For $(0,1)$ and $(1,0)$ the sample mean is $0.5$, the squared deviations are $0.25$ each and add to $0.5$, and since $n - 1 = 1$, $s^2 = 0.5$. So $E[s^2] = \tfrac14(0 + 0.5 + 0.5 + 0) = 0.25 = \sigma^2$. With divisor $n = 2$ we would have obtained $0.125$, half of the truth, matching $(n-1)/n = 1/2$.
>
> For the sample means: $\bar Y$ takes values $0, 0.5, 0.5, 1$, so $E[\bar Y] = 0.5 = \mu$ and $\operatorname{Var}(\bar Y) = \tfrac14(0.25 + 0 + 0 + 0.25) = 0.125 = \sigma^2/n = 0.25/2$.

> **Worked example 2.3: a first sample**
>
> A sample of $n = 4$ weekly job-search hours is $7, 3, 9, 5$. Then $\bar y = 24/4 = 6$. The deviations are $1, -3, 3, -1$, with squares $1, 9, 9, 1$ summing to $20$. So $s^2 = 20/3 \approx 6.667$ and $s \approx 2.582$. The estimated standard error of the mean is $s/\sqrt n = 2.582/2 \approx 1.291$.

Note the word *estimated*. The true standard error $\sigma/\sqrt n$ involves the unknown $\sigma$; in practice we substitute $s$. Section 2.5 explains what that substitution costs.

The sample variance is also a random variable with its own sampling distribution. If the population is normal, a standard result (which we state without proof) is that $(n-1)s^2/\sigma^2$ has a chi-squared distribution with $n - 1$ degrees of freedom, whose variance is $2(n-1)$; that gives $\operatorname{Var}(s^2) = 2\sigma^4/(n-1)$. For non-normal data the formula changes and involves the fourth moment, so, unlike the sample mean, the *variance* of $s^2$ does depend on the shape of the population.

## 2.3 A sampling experiment you can run on a computer

The first problem set of 14.32 asks students to make all of this visible with SAS, a statistics package. The recipe, which works in any language, is the following. Draw 500 samples of size $n = 6$ from a standard normal distribution. For each sample compute $\bar y$ and $s^2$. You now hold 500 sample means and 500 sample variances. Their histograms approximate the sampling distributions. Repeat for $n = 24$ and $n = 96$, then repeat everything with another distribution, for example the uniform distribution on $[0, 1]$. Finally compute the average and variance of the 500 sample means, and compare them to $\mu$ and $\sigma^2/n$.

Here is the pseudo-code.

```
for each n in (6, 24, 96):
    for r in 1..500:
        draw y_1..y_n from the chosen distribution
        mean[r] = average(y)
        var[r]  = sum((y - mean[r])^2) / (n - 1)
    report average(mean), variance(mean), sigma^2 / n
    report average(var), variance(var)
    plot histograms of mean and var
```

We ran this with NumPy's random generator seeded at 1432 (our choice). Here are the results; "theory" is $\sigma^2/n$, with $\sigma^2 = 1$ for the standard normal and $\sigma^2 = 1/12$ for the uniform.

| Population | $n$ | Average of 500 means | Variance of means | Theory $\sigma^2/n$ | Average of $s^2$ |
|---|---|---|---|---|---|
| Standard normal | 6 | -0.011 | 0.1812 | 0.1667 | 0.991 |
| Standard normal | 24 | 0.011 | 0.0444 | 0.0417 | 1.013 |
| Standard normal | 96 | 0.004 | 0.0102 | 0.0104 | 0.989 |
| Uniform on $[0,1]$ | 6 | 0.499 | 0.01557 | 0.01389 | 0.0831 |
| Uniform on $[0,1]$ | 24 | 0.502 | 0.00330 | 0.00347 | 0.0837 |
| Uniform on $[0,1]$ | 96 | 0.501 | 0.00084 | 0.00087 | 0.0836 |

Read the table in four steps.

1. *The centre.* Every average of means sits within 0.012 of the true mean (0 or 0.5), and every average of $s^2$ is close to the true variance (1 or $1/12 \approx 0.0833$). This is unbiasedness at work.
2. *The spread.* The variance of the means shrinks from $n = 6$ to $n = 96$ by a factor of about 18 for the normal case ($0.1812/0.0102 \approx 17.8$) against a theoretical factor of $96/6 = 16$. The match is not exact, and it should not be: 500 draws estimate a variance with a relative error of about $\sqrt{2/499} \approx 6$ percent for normal data. A discrepancy such as $0.1812$ against $0.1667$ (about 9 percent) is about one and a half such units of simulation noise, which is unremarkable.
3. *Does normality matter for the mean's variance?* No. The uniform rows agree with $\sigma^2/n$ just as well. The derivation of $\operatorname{Var}(\bar Y) = \sigma^2/n$ used only independence and a finite variance; it never mentioned the shape. This answers the question the problem set poses.
4. *The sample variance behaves differently.* For standard normal data the theoretical variance of $s^2$ is $2/(n-1)$, which is $0.400$, $0.0870$ and $0.0211$ at $n = 6, 24, 96$; the simulation gave $0.402$, $0.0924$ and $0.0197$. For the uniform population the fourth moment enters, and the true variance of $s^2$ at $n = 6$ is $0.00139$ (the simulation gave $0.00145$). Both populations show the same *rate* of decline, but the constants depend on the distribution.

The sampling distribution of $\bar Y$ has a shape as well as a spread. That is the subject of the next section, and the figure below previews it with a population that is deliberately lopsided.

<!-- visual:f2-1 -->

The figure shows histograms of sample means from an exponential population (a right-skewed distribution with $\mu = \sigma = 1$) at four sample sizes, each with the normal curve that has mean 1 and variance $1/n$ drawn on top. Notice two things: the histograms narrow around 1 as $n$ grows, and the skew that is obvious at $n = 1$ and visible at $n = 6$ has almost vanished by $n = 96$.

To explore this yourself, use the laboratory below. Choose a population, then change $n$ and the number of repetitions, and compare the empirical variance with $\sigma^2/n$.

<!-- visual:i2-1 -->

## 2.4 The Central Limit Theorem

### The real problem

The formulas $E[\bar Y] = \mu$ and $\operatorname{Var}(\bar Y) = \sigma^2/n$ describe the centre and spread of the sampling distribution of $\bar Y$ but not its *shape*. To say "the chance that $\bar Y$ is more than two points from $\mu$ is 5 percent", we need the whole distribution. For a general population that distribution can be complicated: the sample mean of $n$ Bernoulli variables is a rescaled binomial, the mean of $n$ exponentials is a rescaled gamma, and for a population we know nothing about there is no formula at all. Remarkably, there is a universal answer once $n$ is large.

### Statement

> **Theorem 2.1 (Central Limit Theorem)**
>
> Let $Y_1, \ldots, Y_n$ be independent and identically distributed with mean $\mu$ and finite variance $\sigma^2 > 0$. Define the standardized sample mean
>
> $Z_n = \dfrac{\bar Y - \mu}{\sigma/\sqrt n} = \dfrac{\sqrt n\,(\bar Y - \mu)}{\sigma}.$
>
> Then for every number $z$, $P(Z_n \le z) \to \Phi(z)$ as $n \to \infty$, where $\Phi$ is the cumulative distribution function of the standard normal distribution.

Notation: "standardized" means we subtracted the mean $E[\bar Y] = \mu$ and divided by the standard deviation $\sigma/\sqrt{n}$ of $\bar Y$, so that $Z_n$ has mean 0 and variance 1 for every $n$ (check: $E[Z_n] = 0$, and $\operatorname{Var}(Z_n) = \operatorname{Var}(\bar Y)\cdot n/\sigma^2 = 1$). The theorem says that its distribution *converges* to the standard normal one. We write $Z_n \overset{d}{\to} N(0, 1)$, and informally "$\bar Y$ is approximately $N(\mu, \sigma^2/n)$ when $n$ is large". The course titles this "the asymptotic distribution of the sample mean", where *asymptotic* means "as $n$ grows without bound".

Three comments about what the theorem does *not* say.

- It does not assume the data are normal. That is its entire point. (If the data *are* normal, $\bar Y$ is exactly normal for every $n$, since a sum of independent normals is normal. The theorem tells us we get approximate normality for free from the averaging alone.)
- It says nothing about how large $n$ must be. Convergence is fast for symmetric populations and slower for very skewed ones or for rare-event Bernoulli variables.
- It requires a finite variance. For extremely heavy-tailed populations (such as the Cauchy distribution, which has no variance) the sample mean does not settle down and the theorem fails.

### Why it is true (a proof sketch)

A full proof uses characteristic functions. Here is a version using moment generating functions, which assumes the moment generating function exists near zero (the theorem itself needs only a finite variance). The **moment generating function** of a random variable $X$ is $M_X(t) = E[e^{tX}]$. Two facts do the work: the moment generating function of a sum of independent variables is the product of their moment generating functions, and a limit of moment generating functions that equals the moment generating function of the standard normal, $e^{t^2/2}$, identifies the limiting distribution.

Standardize each observation: $X_i = (Y_i - \mu)/\sigma$, which has $E[X_i] = 0$ and $E[X_i^2] = 1$. Then $Z_n = \dfrac{1}{\sqrt n}\sum_{i=1}^n X_i$. The Taylor expansion of $e^{tX}$ gives

$$
M_X(t) = E\Big[1 + tX + \frac{t^2X^2}{2} + \cdots\Big] = 1 + t\cdot 0 + \frac{t^2}{2}\cdot 1 + o(t^2) = 1 + \frac{t^2}{2} + o(t^2),
$$

where $o(t^2)$ means "a remainder that is small compared with $t^2$ when $t$ is small". For $Z_n$, independence gives

$$
M_{Z_n}(t) = \Big[M_X\Big(\frac{t}{\sqrt n}\Big)\Big]^n = \Big[1 + \frac{t^2}{2n} + o\Big(\frac1n\Big)\Big]^n .
$$

Now use the limit $(1 + a/n)^n \to e^a$ with $a = t^2/2$. (The $o(1/n)$ term does not change the limit: if $c_n \to a$ then $(1 + c_n/n)^n \to e^a$, and here $c_n = t^2/2 + n\,o(1/n) \to t^2/2$.) Hence $M_{Z_n}(t) \to e^{t^2/2}$, the moment generating function of the standard normal. $\blacksquare$ (sketch)

Each step has a purpose: standardizing makes the first moment vanish and the second equal 1, so only the *variance* survives in the limit and every other feature of the distribution (skewness, tails) is washed out at order $1/\sqrt n$. That is exactly why the limit is the same for every population.

### How good is the approximation?

> **Worked example 2.4: an exponential population**
>
> Let $Y_i$ be exponential with rate 1, so $\mu = 1$ and $\sigma^2 = 1$. Take $n = 30$ and ask for $P(\bar Y > 1.3)$.
>
> *By the CLT.* The standard error is $1/\sqrt{30} = 0.18257$. The standardized cutoff is $z = (1.3 - 1)/0.18257 = 1.643$. So $P(\bar Y > 1.3) \approx 1 - \Phi(1.643) \approx 0.0502$.
>
> *Exactly.* The sum $30\bar Y$ of thirty independent exponentials has a gamma distribution with shape 30 and rate 1, so $P(\bar Y > 1.3) = P(\text{Gamma}(30,1) > 39) \approx 0.0591$.
>
> The normal approximation gives 5.0 percent where the truth is 5.9 percent: close but visibly low, because the exponential distribution is skewed and the right tail of $\bar Y$ is slightly heavier than the normal curve's at $n = 30$.

This is a typical outcome. The approximation is excellent in the centre, and the largest relative errors are in the tails and for small $n$ and skewed data. Exercise 4 repeats the exercise for a binomial and shows the "continuity correction", which improves the match.

### Estimating sigma: what changes?

The standardized mean $Z_n$ involves the unknown $\sigma$. In practice we replace $\sigma$ with $s$. Define

$$
T_n = \frac{\bar Y - \mu}{s/\sqrt n} .
$$

Because $s$ converges to $\sigma$ as $n$ grows (it is consistent), a standard result called Slutsky's theorem says that $T_n$ has the same limiting $N(0,1)$ distribution as $Z_n$. If, in addition, the population is exactly normal, $T_n$ follows a **Student t distribution** with $n - 1$ degrees of freedom for every $n$, a bell shape that is slightly more spread out than the normal because $s$ is itself noisy. As the degrees of freedom increase, the t distribution tends to the normal; by $n - 1 = 30$ the 97.5th percentile is 2.042 against the normal's 1.960. In the large samples typical of social experiments (hundreds or thousands of subjects) the difference is negligible, and that is why this chapter rests its inference tools on the CLT rather than on normal data.

## 2.5 Confidence intervals

### The real problem

We computed $\bar y = 52.4$ from one sample. A bare number says nothing about its reliability; a reader needs a range of values we cannot rule out. The CLT lets us build one.

### Construction

Fix a **confidence level**, say 95 percent. The standard normal distribution satisfies $P(-1.96 \le Z \le 1.96) = 0.95$; the number $1.96$ is the 97.5th percentile of $N(0,1)$. For large $n$ the CLT says $T_n = (\bar Y - \mu)/(s/\sqrt n)$ is approximately standard normal, so

$$
P\Big(-1.96 \le \frac{\bar Y - \mu}{s/\sqrt n} \le 1.96\Big) \approx 0.95 .
$$

Now solve the inequalities for $\mu$, which sits in the middle. Multiply through by $s/\sqrt n > 0$ (the direction of inequalities is preserved), then subtract $\bar Y$, then multiply by $-1$ (which reverses both inequalities):

$$
P\Big(\bar Y - 1.96\,\frac{s}{\sqrt n} \le \mu \le \bar Y + 1.96\,\frac{s}{\sqrt n}\Big) \approx 0.95 .
$$

The **95 percent confidence interval** for $\mu$ is therefore

$$
\bar Y \pm 1.96\cdot \widehat{\mathrm{se}}(\bar Y), \qquad \widehat{\mathrm{se}}(\bar Y) = \frac{s}{\sqrt n}.
$$

The hat on "se" marks an *estimated* standard error. For a $100(1-\alpha)$ percent interval replace 1.96 by the $(1-\alpha/2)$-quantile of the standard normal, $z_{\alpha/2}$: it is 1.645 for 90 percent, 1.960 for 95 percent and 2.576 for 99 percent. The interval gets wider as the confidence level rises, and narrower as $n$ rises.

### What the 95 percent means

The probability statement above is about the *random interval*, before the data are collected: its endpoints $\bar Y \pm 1.96\,s/\sqrt n$ move from sample to sample, while $\mu$ is a fixed number. In about 95 percent of repeated studies (exactly 95 percent only in the limit of large $n$) the interval will contain $\mu$. Once we have computed one interval, such as $(49.3, 55.5)$, it either contains $\mu$ or does not; we do not know which, and it is wrong to say "there is a 95 percent probability that $\mu$ lies between 49.3 and 55.5". The correct reading is: *the procedure that produced this interval captures the true mean 95 percent of the time.*

<!-- visual:f2-2 -->

The figure shows 40 simulated studies from a population with true mean $\mu = 10$ and standard deviation 4, each with $n = 25$. Each horizontal segment is one study's 95 percent t-based interval ($\bar y \pm 2.064\,s/\sqrt{n}$, appropriate because the population is normal), with its sample mean as a dot, and the vertical line marks the true $\mu$. Intervals that miss $\mu$ are highlighted. In the run shown, 37 of 40 intervals cover the truth; the expected number is $0.95 \cdot 40 = 38$, and 37 is entirely ordinary (the number covering is binomial with $n = 40$ and success probability $0.95$).

> **Worked example 2.5: an interval with the normal and the t**
>
> A sample of $n = 25$ gives $\bar y = 52.4$ and $s = 8$. The estimated standard error is $8/\sqrt{25} = 1.6$.
>
> *Normal-based 95 percent interval.* The half-width is $1.96 \cdot 1.6 = 3.136$, so the interval is $52.4 \pm 3.136 = (49.264,\ 55.536)$.
>
> *t-based interval (valid exactly if the data are normal).* With $n - 1 = 24$ degrees of freedom, the 97.5th percentile of the t distribution is $2.0639$. The half-width is $2.0639 \cdot 1.6 = 3.302$ and the interval is $(49.098,\ 55.702)$.
>
> The two intervals differ by a little over 0.16 at each end. At $n = 25$ the choice matters slightly; in a study with $n = 500$ it would not.

Confidence intervals and tests are two views of the same thing, which we use in Section 2.7. A value $\mu_0$ is inside the 95 percent interval exactly when the two-sided 5 percent test of $H_0:\mu = \mu_0$ does *not* reject. So an interval is a compact way of reporting the outcome of infinitely many tests at once.

### Assumptions and limits

The interval relies on the CLT, so it needs (a) independent observations, (b) a finite variance, and (c) a large enough $n$ for the normal approximation to be reasonable. Data that are clustered (students within classrooms) or serially correlated violate (a), and the formula $s/\sqrt n$ then understates the true error; later chapters of this course take that up. The interval is also only as good as the sample: it says nothing about bias from a non-random sample.

## 2.6 Experiments: the difference between two sample means

### The design

In a randomized experiment, subjects are assigned by lottery to a **treatment** group (they receive the program) or a **control** group (they do not). Suppose $n_1$ subjects are treated and $n_0$ are controls, and $N = n_1 + n_0$. The course's problem set draws the $N$ subjects at random from the population of new unemployment insurance claimants in Massachusetts and then assigns $n_1$ of them to the program; it uses $p = n_1/N$ for the **treated share**. (The problem set calls the control size $n_2$; we write $n_0$ so that the subscript 0 always means "no treatment".)

The outcome is employment, a variable equal to 1 if the person is working at follow-up and 0 otherwise. Its mean is the *employment rate*, and for a 0/1 variable with success probability $\pi$ the variance is $\pi(1-\pi)$ (Chapter 1). With $\bar Y_1$ and $\bar Y_0$ the two groups' employment rates (the sample means), the estimate of the program's effect is the **treatment-control contrast**

$$
\hat\delta = \bar Y_1 - \bar Y_0 .
$$

Why does a lottery make this contrast meaningful? Randomization ensures that, apart from the program itself, the two groups are alike in every way, measured or unmeasured, in the long run. So a gap between the groups can be credited to the program rather than to who was selected into it. Later chapters of this course develop that causal argument; here we study only the *sampling* problem: how noisy is $\hat\delta$?

### Its sampling distribution

Let $\pi_1$ and $\pi_0$ be the true employment rates that treated and control subjects would have. The two groups contain different people, and under random sampling the observations in one group are independent of those in the other, so $\bar Y_1$ and $\bar Y_0$ are independent. Then

$$
E[\hat\delta] = \pi_1 - \pi_0,
\qquad
\operatorname{Var}(\hat\delta) = \operatorname{Var}(\bar Y_1) + \operatorname{Var}(\bar Y_0) = \frac{\pi_1(1-\pi_1)}{n_1} + \frac{\pi_0(1-\pi_0)}{n_0}.
$$

The variance of a *difference* of independent variables is the sum of the variances, not the difference: subtracting does not cancel noise. Each group's mean obeys the CLT, and a difference of independent approximately normal variables is approximately normal. Therefore $\hat\delta$ is approximately $N(\pi_1 - \pi_0,\ \operatorname{Var}(\hat\delta))$. Replace the unknown $\pi_j$ in the variance by the sample proportions $\hat p_j = \bar y_j$ to get the estimated standard error

$$
\widehat{\mathrm{se}}(\hat\delta) = \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_0(1-\hat p_0)}{n_0}} .
$$

> **Worked example 2.6: a confidence interval for the treatment-control contrast (invented data)**
>
> In the introductory scenario, $n_1 = 200$ claimants were offered the program and $n_0 = 300$ were not. Employment at follow-up: 84 of the 200 treated ($\hat p_1 = 0.42$) and 90 of the 300 controls ($\hat p_0 = 0.30$). The contrast is $\hat\delta = 0.42 - 0.30 = 0.12$.
>
> *Standard error.* The two variances are $0.42 \cdot 0.58/200 = 0.001218$ and $0.30 \cdot 0.70/300 = 0.0007$. Their sum is $0.001918$, and the square root is $\widehat{\mathrm{se}} = 0.04379$.
>
> *Interval.* $0.12 \pm 1.96 \cdot 0.04379 = 0.12 \pm 0.0858$, giving $(0.034,\ 0.206)$.
>
> The data are compatible with an effect as small as 3.4 percentage points or as large as 20.6. The interval excludes zero, and it is wide. A point estimate of 12 points sounds precise, but the interval shows how much uncertainty is attached to it with only 500 subjects.

## 2.7 Testing hypotheses: the two-sample t-test

### The logic of a test

A **hypothesis test** begins with a *null hypothesis* $H_0$, a claim we are prepared to drop only if the data embarrass it, and an *alternative* $H_1$. For an experiment the natural null is "no effect on average": $H_0: \pi_1 = \pi_0$, equivalently $\delta = \pi_1 - \pi_0 = 0$.

The recipe has four parts.

1. Choose a test statistic whose distribution we know when $H_0$ holds (defined just after this list).
2. Choose a **significance level** $\alpha$ (conventionally 0.05), the probability we accept of rejecting a true null. It fixes a critical value $c$.
3. Reject $H_0$ if $|t| > c$ (two-tailed) or if $t > c$ (one-tailed, against a positive alternative). For $\alpha = 0.05$ the critical values are $1.96$ (two-tailed) and $1.645$ (one-tailed).
4. Equivalently, compute the **p-value**: the probability, assuming $H_0$ is true, of a statistic at least as extreme as the one observed. Reject when $p < \alpha$.

The statistic in step 1 is the **t-statistic** (called a z statistic when the reference distribution is the normal, which is the same thing in large samples):

$$
t = \frac{\hat\delta - 0}{\widehat{\mathrm{se}}(\hat\delta)} ,
$$

and by the CLT it is approximately $N(0,1)$ under $H_0$.

A rejected null is called a *statistically significant* effect. Two mistakes are possible. A **type I error** rejects a true null (its probability is $\alpha$ by construction). A **type II error** fails to reject a false null, and $1 - P(\text{type II})$ is the test's **power**.

### Pooled or separate standard errors?

There is a subtlety that Problem Set I, question 3a, points to when it asks for the test statistic "under two scenarios: (i) the experiment has no effect; (ii) the experiment has an effect". We read the two scenarios as the two ways of estimating the standard error described next; the problem set itself does not spell this out. *Under the null hypothesis* the two groups share one employment rate $\pi$, so the best estimate of it uses all the data: the **pooled proportion** $\bar p = (k_1 + k_0)/N$, where $k_j$ is the number of employed in group $j$. The null variance of $\hat\delta$ is $\pi(1-\pi)\big(1/n_1 + 1/n_0\big)$, estimated by

$$
\widehat{\mathrm{se}}_0 = \sqrt{\bar p(1-\bar p)\Big(\frac{1}{n_1} + \frac{1}{n_0}\Big)} .
$$

*Allowing an effect* the groups have different rates, and we use the unpooled $\widehat{\mathrm{se}}$ of Section 2.6, which is also what the confidence interval uses. (This is why the interval-test duality of Section 2.5 is exact only for the unpooled test: the pooled test uses a standard error that changes with the hypothesised value of $\delta$.) The two usually differ by little, but they answer different questions: the pooled version asks "how surprising is $\hat\delta$ if there is no effect?", the unpooled "how precisely have we measured the effect?".

> **Worked example 2.7: three groups, invented data in the style of a wage voucher experiment**
>
> Imagine job seekers randomly split into a control group of 300, a tax credit voucher group of 150 and a direct rebate voucher group of 150 (the structure of the Dayton, Ohio experiment mentioned in the problem set). Invented counts of people placed in jobs: 90 of 300 controls ($0.30$), 33 of 150 in the tax credit group ($0.22$), 48 of 150 in the rebate group ($0.32$).
>
> *Tax credit against control.* $\hat\delta = 0.22 - 0.30 = -0.08$. Unpooled: $\widehat{\mathrm{se}} = \sqrt{0.22\cdot 0.78/150 + 0.30\cdot 0.70/300} = \sqrt{0.001144 + 0.0007} = 0.04294$. So $t = -0.08/0.04294 = -1.863$, two-tailed p-value $0.0625$. We do not reject at 5 percent. The 95 percent interval for the contrast is $-0.08 \pm 1.96\cdot 0.04294 = (-0.164,\ 0.004)$.
>
> *Rebate against control.* $\hat\delta = 0.32 - 0.30 = 0.02$, $\widehat{\mathrm{se}} = 0.04638$, $t = 0.431$, $p = 0.666$. Interval: $(-0.071,\ 0.111)$. Nothing here distinguishes the rebate group from the controls.
>
> *Tax credit against rebate* (the two treatments compared with each other). $\hat\delta = 0.22 - 0.32 = -0.10$, unpooled $\widehat{\mathrm{se}} = 0.05094$, $t = -1.963$, $p = 0.0496$; with a pooled standard error ($\bar p = 81/300 = 0.27$, $\widehat{\mathrm{se}}_0 = 0.05126$) the statistic is $-1.951$ and $p = 0.0511$.
>
> The third comparison sits on the knife's edge, and the choice between two defensible standard errors flips the 5 percent verdict. Treat a p-value of 0.0496 and one of 0.0511 as the same evidence. The significance level is a convention, not a cliff, and the confidence intervals above say it better than a reject/accept verdict.

A practical caution: with three groups you have run three tests. Each carries a 5 percent type I error rate, so across all three the chance of at least one false rejection exceeds 5 percent. The chi-squared test of the next section is a single test of "all groups the same".

### Power and the size of the effect you can detect

A test with significance 5 percent (two-tailed) and power 80 percent detects, with the stated probability, a true effect of about $(1.96 + 0.84)\,\mathrm{se} = 2.80\,\mathrm{se}$. The numbers 1.96 and 0.84 are the quantiles of the standard normal for 97.5 percent and 80 percent; the reasoning is that the estimate must clear 1.96 standard errors above zero, and a true effect of $2.80\,\mathrm{se}$ puts 80 percent of the sampling distribution of $\hat\delta$ above that bar. This **minimum detectable effect** is a design tool: it translates a standard error into effect-size terms. In Worked example 2.6 the standard error is 0.044, so only effects larger than about 12 percentage points are detectable with 80 percent power, so a true effect of 8 points would often be missed.

### One-tailed or two-tailed?

A *two-tailed* test rejects for large $|t|$ of either sign and tests $H_1: \delta \neq 0$. A *one-tailed* test rejects only for $t$ far in one direction, testing $H_1: \delta < 0$ (or $>0$). The p-value of a one-tailed test is half the two-tailed value when the observed sign agrees with the alternative.

> **Worked example 2.8: weeks of insured unemployment (invented data)**
>
> The problem set asks whether a reemployment bonus *reduced* weeks of insured unemployment. Invented results: the treated group has $n_1 = 800$, mean $13.6$ weeks, standard deviation $8.2$; the control group has $n_0 = 900$, mean $14.3$, standard deviation $8.5$. The contrast is $\hat\delta = 13.6 - 14.3 = -0.7$ weeks.
>
> For a mean (not a proportion) we use sample variances: $\widehat{\mathrm{se}} = \sqrt{8.2^2/800 + 8.5^2/900} = \sqrt{0.08405 + 0.08028} = 0.4054$. So $t = -0.7/0.4054 = -1.727$.
>
> *One-tailed* ($H_1:\delta<0$): $p = P(Z \le -1.727) = 0.0421$, so reject at 5 percent. *Two-tailed*: $p = 0.0842$, do not reject at 5 percent.
>
> Same data, opposite verdicts, which shows that the choice must be made *before* looking at the data and honestly. The one-tailed test is defensible when an effect in the other direction is not just unlikely but would be uninteresting or impossible, and when you would treat a large positive $t$ as "no evidence of benefit". In an evaluation, though, a program that *increases* unemployment duration (for example if a bonus encourages claimants to wait for a better job) is an important finding, so in our judgement the two-tailed test is the more sensible default here. A reader who sees only the one-tailed result cannot tell whether the researcher committed to the direction in advance.

> **Worked example 2.9: the two scenarios for a proportion (invented data)**
>
> Take an employer-bonus experiment with invented counts: 372 of 600 treated claimants are back at work within 11 weeks ($0.62$), against 399 of 700 controls ($0.57$). $\hat\delta = 0.05$.
>
> *(i) No effect:* $\bar p = 771/1300 = 0.5931$, $\widehat{\mathrm{se}}_0 = \sqrt{0.5931\cdot0.4069\,(1/600 + 1/700)} = 0.02733$, so $t = 0.05/0.02733 = 1.829$.
>
> *(ii) An effect:* $\widehat{\mathrm{se}} = \sqrt{0.62\cdot0.38/600 + 0.57\cdot0.43/700} = 0.02725$, so $t = 1.835$.
>
> One-tailed p-value (against a positive effect) for scenario (i): $0.0337$. The two statistics are nearly equal, as expected when the groups are similar in size and the rates are not extreme.

## 2.8 The chi-squared test of independence

With three groups, the question "do the groups differ at all?" is one question, and the **chi-squared test of independence** answers it in a single number. The course's review problem set asks students to explain how the statistic reported in a footnote of Burtless's article was constructed; since that article is not part of the retained text, we explain the standard construction rather than claim details of the paper.

### Construction

Arrange the data as a table of counts: rows are groups, columns are outcomes (employed, not employed). Write $O_{ij}$ for the *observed* count in row $i$ and column $j$, $R_i$ for the row totals, $C_j$ for the column totals, and $N$ for the grand total. If the group and the outcome were *independent*, then $P(\text{row } i,\ \text{column } j) = P(\text{row } i)P(\text{column } j) = (R_i/N)(C_j/N)$, so the expected count would be

$$
E_{ij} = N\cdot\frac{R_i}{N}\cdot\frac{C_j}{N} = \frac{R_i\,C_j}{N} .
$$

The test statistic adds up how far the table is from these expected counts, in squared units scaled by the expected size:

$$
X^2 = \sum_{i}\sum_{j}\frac{(O_{ij} - E_{ij})^2}{E_{ij}} .
$$

Large values mean the observed table departs from independence. If the null of independence is true and expected counts are not tiny (a common rule: all at least 5), $X^2$ follows approximately a chi-squared distribution with $(r-1)(c-1)$ degrees of freedom, where $r$ is the number of rows and $c$ the number of columns. The degrees of freedom count how many cells could vary freely once the row and column totals are fixed. We reject independence when $X^2$ exceeds the chi-squared critical value; for 2 degrees of freedom the 5 percent critical value is $5.991$.

> **Worked example 2.10: the three-group table**
>
> Using the invented counts of Example 2.7:
>
> | Group | Placed | Not placed | Total |
> |---|---|---|---|
> | Control | 90 | 210 | 300 |
> | Tax credit | 33 | 117 | 150 |
> | Rebate | 48 | 102 | 150 |
> | Total | 171 | 429 | 600 |
>
> Expected counts: for the control row, $300 \cdot 171/600 = 85.5$ placed and $300 \cdot 429/600 = 214.5$ not placed; for each of the two voucher rows, $150\cdot171/600 = 42.75$ and $150\cdot429/600 = 107.25$.
>
> The terms $(O-E)^2/E$ are, in order: control, $4.5^2/85.5 = 0.2368$ and $4.5^2/214.5 = 0.0944$; tax credit, $9.75^2/42.75 = 2.2237$ and $9.75^2/107.25 = 0.8864$; rebate, $5.25^2/42.75 = 0.6447$ and $5.25^2/107.25 = 0.2570$. Their sum is $X^2 = 4.343$ with $(3-1)(2-1) = 2$ degrees of freedom. Since $4.343 < 5.991$ the p-value is $0.114$, and we do **not** reject independence.
>
> Two lessons. The overall test is weaker than the best pairwise comparison here (the tax credit against rebate contrast had $p \approx 0.05$), because it spreads its attention over all the ways the table could differ. (That comparison was also the best of three looked at after the fact, which flatters it; see the caution about multiple tests above.) And "not significant" is not "no effect": the sample is simply too small to be decisive.

For two groups the chi-squared test is *the same test* as the pooled two-sample test: $X^2 = t_0^2$ where $t_0$ is the pooled statistic of Section 2.7 (Exercise 11 asks you to prove this), and $\chi^2_1$ is the square of a standard normal. That is the connection between the two sections.

## 2.9 Designing the experiment: how many subjects in each group?

### The real problem

An evaluator must decide *before* collecting data how many subjects to treat. A program costs money; so does measuring each subject. The variance formula of Section 2.6 tells us how to spend.

### Part (a): the best split for a fixed sample size

Suppose that $N$ is fixed, with $n_1 = pN$ treated and $n_0 = (1-p)N$ controls. Assume (for now) that the program has no effect, so both groups share the same employment rate $\pi$. The variance of the contrast is

$$
\operatorname{Var}(\hat\delta) = \pi(1-\pi)\Big(\frac{1}{pN} + \frac{1}{(1-p)N}\Big)
= \frac{\pi(1-\pi)}{N}\cdot\frac{1}{p(1-p)} ,
$$

using $\frac1p + \frac1{1-p} = \frac{(1-p) + p}{p(1-p)} = \frac{1}{p(1-p)}$. Minimizing this over $p$ means maximizing $p(1-p)$. Setting the derivative $1 - 2p = 0$ gives $p = 1/2$ (the second derivative is $-2 < 0$, so it is a maximum of $p(1-p)$, which equals $1/4$ there). The optimal design is a **balanced** one: treat half. The answer does not depend on $\pi$ at all.

*Numerical check.* With $\pi = 0.4$ and $N = 1000$: at $p = 0.5$ the variance is $\frac{0.24}{1000}\cdot 4 = 0.00096$ (standard error $0.0310$). At $p = 0.2$ it is $\frac{0.24}{1000}\cdot\frac{1}{0.16} = 0.0015$ (standard error $0.0387$), and at $p = 0.8$ it is the same. An unbalanced 20/80 split costs 25 percent more standard error than the balanced one.

<!-- visual:f2-3 -->

### Part (b): when treatment is costly

Now suppose that each subject, treated or not, costs $a$ dollars to follow up and survey, and that treated subjects cost an additional $b$ dollars for the program itself. The total cost is $aN + bpN = N(a + bp)$, and the experimenter may spend at most $R$. Since more data always reduces the variance, the whole budget is spent and $N = R/(a + bp)$. The sample size is now *not* fixed: treating more people shrinks $N$. Substituting,

$$
\operatorname{Var}(\hat\delta) = \frac{\pi(1-\pi)}{p(1-p)}\cdot\frac{a + bp}{R} .
$$

The constant $\pi(1-\pi)/R$ does not affect the minimizer, so minimize $g(p) = \dfrac{a + bp}{p(1-p)}$ over $0 < p < 1$. By the quotient rule, $g'(p) = \dfrac{b\,p(1-p) - (a + bp)(1 - 2p)}{p^2(1-p)^2}$. Expanding the numerator: $bp - bp^2 - a + 2ap - bp + 2bp^2 = bp^2 + 2ap - a$. Setting it equal to zero:

$$
b p^2 + 2a p - a = 0 \quad\Longrightarrow\quad p^\ast = \frac{-a + \sqrt{a^2 + ab}}{b}
$$

(we keep the positive root, since the other is negative). Why is this a minimum? $g(p) \to \infty$ as $p \to 0$ or $p \to 1$, and the numerator quadratic has only one root in $(0,1)$, so $g$ decreases and then increases. Why is $p^\ast < 1/2$? Because $\sqrt{a^2 + ab} < a + b/2$ (square both sides: $a^2 + ab < a^2 + ab + b^2/4$), hence $p^\ast < (b/2)/b = 1/2$.

*Interpretation.* When the program costs nothing extra ($b \to 0$), the formula gives $p^\ast \to 1/2$, matching Part (a): $\sqrt{a^2 + ab} \approx a + b/2$ for small $b$. As the program becomes expensive relative to measurement, $p^\ast$ falls, roughly like $\sqrt{a/b}$ when $b \gg a$: it is cheaper to buy extra precision by adding controls, who cost only $a$ each, than by adding treated subjects, who cost $a + b$. The best split depends only on the *ratio* $b/a$, not on $R$ or $\pi$.

> **Worked example 2.11: a budgeted design**
>
> Let the follow-up cost be $a = 40$ dollars per surveyed person, the program cost $b = 60$ extra dollars per treated person, the budget $R = 60000$ dollars, and $\pi = 0.4$.
>
> *Optimal share.* $p^\ast = \dfrac{-40 + \sqrt{1600 + 2400}}{60} = \dfrac{-40 + 63.2456}{60} = 0.3874$.
>
> *Sample size.* $N = 60000/(40 + 60\cdot0.3874) = 60000/63.246 = 948.7$, so about 367.5 treated and 581.1 controls. Rounding to 368 treated and 581 controls would cost $368\cdot100 + 581\cdot40 = 60{,}040$ dollars, slightly over budget; 368 and 580 cost exactly $60{,}000$.
>
> *Variance.* $\dfrac{0.24}{0.3874\cdot0.6126}\cdot\dfrac{63.246}{60000} = 0.001066$, a standard error of $0.03265$.
>
> *Compare with a 50/50 split of the same budget.* $N = 60000/70 = 857.1$ and the variance is $0.24\cdot 4/857.1 = 0.00112$, a standard error of $0.03347$. The optimal design reduces the standard error by about 2.4 percent, which is about the same as 5 percent more subjects for free. The gain is modest because $g$ is flat near its minimum, a property that makes the rule robust to rounding.

Test the idea yourself in the next interactive: vary the costs and see the optimal share move.

<!-- visual:i2-2 -->

### Part (c): why design as if there were no effect?

The problem set closes by asking why we do such exercises while assuming that the treatment has no effect. Four reasons come out of the algebra.

1. *We cannot do otherwise.* The whole point of the experiment is that we do not know the effect; the variance of the contrast when the effect is nonzero involves *two* unknown rates $\pi_1$ and $\pi_0$. Under the null there is one, $\pi$, which can be guessed from earlier data on the control population.
2. *The null is the world the test must control.* Significance levels are computed under $H_0$, so the null variance is the one that decides whether a test falsely rejects.
3. *The answer is robust.* The conclusion $p = 1/2$ did not depend on $\pi$ (and in part (b) $p^\ast$ depended on neither $\pi$ nor $R$), so an error in our guess about $\pi$ does not spoil the design.
4. *It is conservative enough for planning.* For moderate effects the variances of the two groups are similar, so the null-case optimum is close to the best design there too.

*Beyond the course.* When $\pi_1 \neq \pi_0$, minimizing $\pi_1(1-\pi_1)/(pN) + \pi_0(1-\pi_0)/((1-p)N)$ instead gives $p = \sigma_1/(\sigma_1 + \sigma_0)$ with $\sigma_j = \sqrt{\pi_j(1-\pi_j)}$ (this is known as Neyman allocation; Exercise 14 asks for the derivation). For $\pi_1 = 0.5$ and $\pi_0 = 0.2$ it gives $p = 0.5/(0.5 + 0.4) = 0.556$: treat slightly more than half, because the treated group is the noisier one. Nothing dramatic, which supports reason 4.

## 2.10 The experiments behind the exercises, and the Wooldridge problems

**Dayton wage vouchers.** The course's review problem set describes a 1981 experiment in Dayton, Ohio. Job seekers on welfare were randomly divided into three groups: a control group, a group that received a tax credit voucher for prospective employers, and a group that received a direct rebate voucher that employers could redeem after the worker had been employed three months. The assigned analysis is exactly the toolkit of this chapter: t-tests of each treatment group against the controls (Section 2.7), a test that the two treatment groups differ from each other (the third comparison of Example 2.7), 95 percent intervals for both treatment-control contrasts (Section 2.6), and an explanation of the chi-squared statistic for independence of group and job placement (Section 2.8). The numbers in our examples are invented and are *not* those of Burtless's article; the reader can find the real table in that paper (see Sources).

**Illinois reemployment bonuses.** The first problem set describes two randomized trials in Illinois. In the Employer Experiment, a UI recipient who found a job lasting at least four months produced a \$500 voucher for the employer; in the Claimant Experiment the recipient received the \$500 directly. The tasks are to test whether the bonuses raised the proportion of claimants who returned to work within 11 weeks (Example 2.9 and Section 2.7) and whether they reduced weeks of insured unemployment, with one-tailed and two-tailed tests (Example 2.8). The real estimates are in Table 3 of the Woodbury and Spiegelman paper, not reproduced here.

**Wooldridge practice problems.** Both problem sets assign exercises from Appendix C of Wooldridge's textbook: C.2, C.3, C.4, C.5, C.8 and C.10 on the first problem set, and B.3, B.5, B.6, B.10 and C.1 on the review set. The retained course text lists the problem numbers but not their statements, so we do not reproduce or paraphrase them. The skills they practise (properties of estimators, unbiasedness, standard errors, confidence intervals and hypothesis tests) are those of Sections 2.2 to 2.8, and the exercises below are original problems that exercise the same skills.

## 2.11 Exercises

1. **(Concept and computation)** A population has standard deviation $\sigma = 15$. (a) Find the standard error of the sample mean for $n = 100$. (b) How large must $n$ be to make the standard error $0.75$? (c) By what factor does the required $n$ grow if you want the standard error divided by three?
2. **(Computation)** A sample of five observations is $2, 6, 4, 8, 5$. Compute $\bar y$, $s^2$, $s$ and the estimated standard error of $\bar y$.
3. **(Proof)** Let $\tilde s^2 = \frac1n\sum (Y_i - \bar Y)^2$ (divisor $n$). Using the identity of Section 2.2, show that $E[\tilde s^2] = \frac{n-1}{n}\sigma^2$. If $\sigma^2 = 9$ and $n = 4$, what is the bias of $\tilde s^2$?
4. **(Computation)** Let $X$ be binomial with $n = 100$ trials and success probability $0.3$. Approximate $P(X \le 25)$ (a) with the CLT, (b) with the CLT after a continuity correction (use $25.5$ in place of $25$). Compare with the exact value $0.1631$.
5. **(Computation)** A sample of $n = 64$ has $\bar y = 120$ and $s = 20$. Construct 95 and 99 percent confidence intervals for $\mu$. Explain why the second is wider.
6. **(Concept)** True or false, with a reason. (a) "There is a 95 percent probability that $\mu$ is in $(115.1, 124.9)$." (b) "95 percent of the individual observations lie in the 95 percent confidence interval for the mean." (c) Quadrupling the sample size halves the expected width of a confidence interval. (d) A 99 percent interval computed from the same data is always wider than the 95 percent one.
7. **(Computation)** A sample of $n = 9$ from a normal population gives $\bar y = 3.2$ and $s = 1.5$. Give the 95 percent interval based on the t distribution (the 97.5th percentile with 8 degrees of freedom is $2.306$) and the one based on $1.96$. Which would you report, and why?
8. **(Computation and application)** A randomized trial has 250 treated and 250 control subjects. The employment rate is 56 percent among the treated and 46 percent among the controls. Compute the contrast, its standard error, a 95 percent confidence interval, and the two-tailed test of no effect (with unpooled and with pooled standard errors).
9. **(Application)** A bonus experiment has $n_1 = 400$ treated claimants with mean 11.2 weeks of insured unemployment and standard deviation 6.0, and $n_0 = 500$ controls with mean 11.9 and standard deviation 6.5. Test the hypothesis that the bonus reduced weeks, with a one-tailed and a two-tailed test at the 5 percent level. Do the verdicts agree?
10. **(Computation)** Three groups of 200 people each have 60, 80 and 40 placed in jobs. Test independence of group and placement with the chi-squared test. Which cells contribute the most to the statistic?
11. **(Proof)** For a table with two groups of sizes $n_1, n_0$, $N = n_1 + n_0$, and $k_1, k_0$ successes ($K = k_1 + k_0$), show that the chi-squared statistic equals the square of the pooled two-sample statistic of Section 2.7. Check numerically on the first two rows of Example 2.10 (control: 90 of 300; tax credit: 33 of 150).
12. **(Proof)** Show that with a common employment rate $\pi$ and fixed total $N$, the variance of the treatment-control contrast is minimized by $p = 1/2$. For $\pi = 0.4$ and $N = 1000$, by what percent does the standard error increase when $p = 0.3$ instead?
13. **(Computation)** Redo Worked example 2.11 with $a = 20$, $b = 80$, $R = 40000$ and $\pi = 0.5$: find $p^\ast$, $N$, $n_1$, $n_0$, and compare the standard error with a 50/50 design that spends the same budget.
14. **(Proof)** Show that when $\pi_1 \neq \pi_0$ and $N$ is fixed, the variance $\sigma_1^2/(pN) + \sigma_0^2/((1-p)N)$ is minimized at $p = \sigma_1/(\sigma_1 + \sigma_0)$. For $\pi_1 = 0.5$, $\pi_0 = 0.2$, $N = 1000$, compare the variances at $p = 0.5$ and at the optimum.
15. **(Concept)** A colleague objects: "Designing the experiment under the assumption that the program does nothing is pointless, because we hope it works." Give two substantive replies.
16. **(Application)** You plan an experiment with $\pi \approx 0.4$ in the control group and a 50/50 split. (a) How large must $N$ be for the standard error of the contrast to be $0.02$ (use the null variance)? (b) What is the minimum detectable effect at that size (5 percent two-tailed, 80 percent power)? (c) What $N$ do you need to detect an effect of $0.05$?
17. **(Application: predicting a simulation)** You repeat the sampling experiment of Section 2.3 with Uniform$[0,1]$ data, $n = 24$ and 500 replications. Predict the variance of the 500 means. About how many of the 500 means will exceed $0.5 + 1.96\,\sigma/\sqrt n$? Give also the typical size of the deviation of that count from your prediction.

### Solutions

> **Solution 2.1**
>
> (a) $\sigma/\sqrt n = 15/\sqrt{100} = 15/10 = 1.5$.
>
> (b) Solve $15/\sqrt n = 0.75$: $\sqrt n = 15/0.75 = 20$, so $n = 400$.
>
> (c) The standard error is $\sigma/\sqrt n$. To divide it by 3 we need $\sqrt n$ multiplied by 3, so $n$ is multiplied by $3^2 = 9$. (Check: from $n = 100$ to $n = 900$ gives $15/30 = 0.5 = 1.5/3$.)

> **Solution 2.2**
>
> $\bar y = (2+6+4+8+5)/5 = 25/5 = 5$. The deviations from 5 are $-3, 1, -1, 3, 0$ with squares $9, 1, 1, 9, 0$, which sum to $20$. So $s^2 = 20/4 = 5$ and $s = \sqrt5 \approx 2.236$. The estimated standard error is $s/\sqrt n = \sqrt 5/\sqrt 5 = 1$.

> **Solution 2.3**
>
> From Section 2.2, $\sum (Y_i - \bar Y)^2 = \sum (Y_i - \mu)^2 - n(\bar Y - \mu)^2$. Take expectations: $E\big[\sum (Y_i - \mu)^2\big] = n\sigma^2$ and $n E[(\bar Y - \mu)^2] = n\cdot\sigma^2/n = \sigma^2$. So $E\big[\sum (Y_i - \bar Y)^2\big] = (n-1)\sigma^2$, and dividing by $n$ gives $E[\tilde s^2] = \frac{n-1}{n}\sigma^2$.
>
> For $\sigma^2 = 9$, $n = 4$: $E[\tilde s^2] = \frac34\cdot 9 = 6.75$, so the bias is $6.75 - 9 = -2.25$ (the estimator is too small on average, by $\sigma^2/n$).

> **Solution 2.4**
>
> $E[X] = 100\cdot 0.3 = 30$ and $\operatorname{Var}(X) = 100\cdot0.3\cdot0.7 = 21$, so the standard deviation is $\sqrt{21} = 4.583$.
>
> (a) $z = (25 - 30)/4.583 = -1.091$, and $\Phi(-1.091) = 0.1376$.
>
> (b) The binomial takes integer values, so the event $X \le 25$ occupies the bars up to the right edge at $25.5$. So $z = (25.5 - 30)/4.583 = -0.982$ and $\Phi(-0.982) = 0.1631$.
>
> The exact value is $0.1631$. The corrected approximation matches it to four decimals; the uncorrected one is off by about 16 percent of the probability, because it ignores half a bar of width.

> **Solution 2.5**
>
> $\widehat{\mathrm{se}} = 20/\sqrt{64} = 20/8 = 2.5$.
>
> 95 percent: $120 \pm 1.96\cdot2.5 = 120 \pm 4.9 = (115.1,\ 124.9)$.
>
> 99 percent: $z_{0.005} = 2.576$, so $120 \pm 2.576\cdot 2.5 = 120 \pm 6.44 = (113.56,\ 126.44)$.
>
> To be correct more often (99 versus 95 percent of repeated samples) the procedure must cast a wider net; capturing the truth more reliably costs precision.

> **Solution 2.6**
>
> (a) False. Once computed, the interval either contains $\mu$ or not; the 95 percent describes the procedure over repeated samples.
>
> (b) False. The interval concerns the *mean*; individual observations vary with standard deviation $s$, not $s/\sqrt n$, and are spread far more widely. With $n = 64$ the interval is $\sqrt{64} = 8$ times narrower than the spread of the data.
>
> (c) True. The width is proportional to $1/\sqrt n$; with $4n$ observations it is proportional to $1/(2\sqrt n)$, half as wide (expected, since $s$ also varies from sample to sample).
>
> (d) True for a given sample and standard error: the multiplier $2.576$ exceeds $1.96$.

> **Solution 2.7**
>
> $\widehat{\mathrm{se}} = 1.5/\sqrt 9 = 0.5$.
>
> t-based: $3.2 \pm 2.306\cdot0.5 = 3.2 \pm 1.153 = (2.047,\ 4.353)$.
>
> normal-based: $3.2 \pm 1.96\cdot 0.5 = 3.2 \pm 0.98 = (2.22,\ 4.18)$.
>
> With $n = 9$ the CLT approximation is unreliable, and the normal-based interval is too narrow (it would capture the truth less than 95 percent of the time). If we believe the population is close to normal, the t-based interval is exactly correct and is the one to report; if we do not, no formula here is trustworthy and we should say so.

> **Solution 2.8**
>
> $\hat\delta = 0.56 - 0.46 = 0.10$.
>
> Unpooled: $\widehat{\mathrm{se}} = \sqrt{0.56\cdot0.44/250 + 0.46\cdot0.54/250} = \sqrt{0.000986 + 0.000994} = \sqrt{0.001980} = 0.04449$. The interval is $0.10 \pm 1.96\cdot0.04449 = 0.10 \pm 0.0872 = (0.013,\ 0.187)$. The statistic is $t = 0.10/0.04449 = 2.248$ and the two-tailed p-value is $0.0246$: reject at 5 percent.
>
> Pooled: $\bar p = 0.51$, $\widehat{\mathrm{se}}_0 = \sqrt{0.51\cdot0.49\cdot(2/250)} = 0.04471$, so $t = 0.10/0.04471 = 2.237$. Almost the same, as the group sizes are equal.
>
> The estimated effect is 10 points, plausibly anywhere from about 1 to 19 points.

> **Solution 2.9**
>
> $\hat\delta = 11.2 - 11.9 = -0.7$. $\widehat{\mathrm{se}} = \sqrt{6.0^2/400 + 6.5^2/500} = \sqrt{0.09 + 0.0845} = \sqrt{0.1745} = 0.4177$. So $t = -0.7/0.4177 = -1.676$.
>
> One-tailed ($H_1: \delta < 0$): critical value $-1.645$; $-1.676 < -1.645$, so reject; $p = 0.0469$.
>
> Two-tailed: critical value $-1.96$; $-1.676 > -1.96$, so do not reject; $p = 0.0938$.
>
> The verdicts disagree: the data fall between the two critical values. The honest statement is that the evidence is suggestive and borderline, with a 95 percent interval for the contrast of $-0.7 \pm 0.819 = (-1.52,\ 0.12)$ weeks, which includes zero.

> **Solution 2.10**
>
> Totals: placed $180$, not placed $420$, $N = 600$. Expected placed in each group: $200\cdot180/600 = 60$; not placed $200\cdot 420/600 = 140$.
>
> Terms: group 1 (60, 140): $0$ and $0$. Group 2 (80, 120): $(80-60)^2/60 = 6.667$ and $(120-140)^2/140 = 2.857$. Group 3 (40, 160): $(40-60)^2/60 = 6.667$ and $(160-140)^2/140 = 2.857$.
>
> $X^2 = 2(6.667 + 2.857) = 19.048$ with 2 degrees of freedom. The 5 percent critical value is $5.991$; the p-value is about $7\times10^{-5}$. Reject independence. Groups 2 and 3 contribute everything: group 2 has more placements than expected and group 3 fewer, while group 1 is exactly at expectation. The "placed" cells have the largest terms because their expected counts (60) are smaller than those of the "not placed" cells (140).

> **Solution 2.11**
>
> Let $\hat p_j = k_j/n_j$ (the sample proportions of Section 2.6) and $\bar p = K/N$ (the pooled proportion of Section 2.7). Expected counts: $E_{1\text{s}} = n_1K/N$, $E_{1\text{f}} = n_1(N-K)/N$, $E_{0\text{s}} = n_0K/N$, $E_{0\text{f}} = n_0(N-K)/N$ (s = success, f = failure).
>
> *Every cell deviates by the same amount.* In the first cell $O - E = k_1 - n_1 K/N = n_1(\hat p_1 - \bar p)$. Since $\bar p = (n_1\hat p_1 + n_0\hat p_0)/N$, we get $\hat p_1 - \bar p = n_0(\hat p_1 - \hat p_0)/N$. So $d = k_1 - E_{1\text{s}} = n_1n_0\hat\delta/N$ where $\hat\delta = \hat p_1 - \hat p_0$. The other three cells deviate by $-d$, $-d$, $+d$ because rows and columns of $O - E$ sum to zero. Squaring removes the signs.
>
> *Sum.* $X^2 = d^2\big(\frac1{E_{1\text s}} + \frac1{E_{1\text f}} + \frac1{E_{0\text s}} + \frac1{E_{0\text f}}\big)$. First pair: $\frac{N}{n_1K} + \frac{N}{n_0K} = \frac NK\cdot\frac{N}{n_1n_0}$. Second pair: the same with $N - K$ in place of $K$. Together, $\frac{N^2}{n_1n_0}\big(\frac1K + \frac1{N-K}\big) = \frac{N^2}{n_1n_0}\cdot\frac{N}{K(N-K)} = \frac{N^3}{n_1n_0K(N-K)}$.
>
> So $X^2 = \dfrac{n_1^2n_0^2\hat\delta^2}{N^2}\cdot\dfrac{N^3}{n_1n_0K(N-K)} = \dfrac{n_1n_0N\,\hat\delta^2}{K(N-K)}$.
>
> *The pooled statistic.* $t_0^2 = \dfrac{\hat\delta^2}{\bar p(1-\bar p)\,N/(n_1n_0)}$, and $\bar p(1-\bar p) = K(N-K)/N^2$. Hence $t_0^2 = \dfrac{\hat\delta^2 n_1n_0N^2}{K(N-K)N} = \dfrac{n_1n_0N\hat\delta^2}{K(N-K)}$, the same. $\blacksquare$
>
> *Numerical check.* Treat the tax credit row as "treated" and the control row as "control", following the convention that subscript 1 means treated: $n_1 = 150$, $k_1 = 33$; $n_0 = 300$, $k_0 = 90$; $N = 450$, $K = 123$. $\hat\delta = 0.22 - 0.30 = -0.08$. $X^2 = 150\cdot300\cdot450\cdot0.0064/(123\cdot327) = 129600/40221 = 3.222$. The pooled standard error is $\sqrt{(123/450)(327/450)(1/150 + 1/300)} = 0.04457$, so $t_0 = -0.08/0.04457 = -1.795$ (Example 2.7 reported only the unpooled statistic $-1.863$ for this pair), and $1.795^2 = 3.222$.

> **Solution 2.12**
>
> $\operatorname{Var}(\hat\delta) = \frac{\pi(1-\pi)}{N}\cdot\frac1{p(1-p)}$ (derived in Section 2.9). For fixed $\pi$ and $N$, this is smallest where $h(p) = p(1-p) = p - p^2$ is largest. $h'(p) = 1 - 2p = 0$ gives $p = 1/2$, and $h'' = -2 < 0$ confirms a maximum, with $h(1/2) = 1/4$. The endpoints $p\to0,1$ give $h \to 0$ and an unbounded variance. So $p = 1/2$ is the unique minimizer for every $\pi$.
>
> Numbers: at $p = 0.3$, $\operatorname{Var} = \frac{0.24}{1000}\cdot\frac1{0.21} = 0.0011429$; at $p = 0.5$, $0.00096$. The ratio of standard errors is $\sqrt{0.0011429/0.00096} = \sqrt{1.1905} = 1.0911$, so the standard error is about 9.1 percent larger.

> **Solution 2.13**
>
> $p^\ast = \dfrac{-20 + \sqrt{400 + 1600}}{80} = \dfrac{-20 + 44.721}{80} = 0.3090$.
>
> Cost per subject: $20 + 80\cdot0.3090 = 44.721$, so $N = 40000/44.721 = 894.4$; $n_1 = 0.3090\cdot894.4 = 276.4$ and $n_0 = 618.0$.
>
> Variance: $\dfrac{0.25}{0.3090\cdot0.6910}\cdot\dfrac{44.721}{40000} = 1.1708\cdot0.0011180 = 0.001309$; standard error $0.03618$.
>
> A 50/50 design costs $20 + 40 = 60$ per subject, so $N = 666.7$, variance $0.25\cdot4/666.7 = 0.0015$ and standard error $0.03873$. The optimal design cuts the standard error by about 6.6 percent. The gain is larger than in Example 2.11 because the treatment is now four times as costly as measurement ($b/a = 4$ rather than $1.5$).

> **Solution 2.14**
>
> Let $v(p) = \dfrac{\sigma_1^2}{pN} + \dfrac{\sigma_0^2}{(1-p)N}$. Then $v'(p) = \dfrac1N\Big(-\dfrac{\sigma_1^2}{p^2} + \dfrac{\sigma_0^2}{(1-p)^2}\Big)$. Setting it to zero: $\dfrac{\sigma_1^2}{p^2} = \dfrac{\sigma_0^2}{(1-p)^2}$, so (taking positive square roots) $\dfrac{\sigma_1}{p} = \dfrac{\sigma_0}{1-p}$, which gives $\sigma_1(1-p) = \sigma_0 p$ and $p = \dfrac{\sigma_1}{\sigma_1 + \sigma_0}$. Since $v'$ is negative near $p = 0$ and positive near $p = 1$ and has one root, this is the minimum.
>
> Numbers: $\sigma_1^2 = 0.25$, $\sigma_0^2 = 0.16$, $\sigma_1 = 0.5$, $\sigma_0 = 0.4$, so $p = 5/9 = 0.5556$. Variance at $p = 0.5$: $(0.25 + 0.16)/500 = 0.00082$. At $p = 5/9$: $0.25/555.6 + 0.16/444.4 = 0.00045 + 0.00036 = 0.00081$. A reduction of about 1.2 percent: the optimum is real but nearly flat.

> **Solution 2.15**
>
> First, the experimenter does not know the effect size in advance; if she did, no experiment would be needed. The no-effect case needs only one unknown, the control employment rate $\pi$, which can be taken from earlier data. Second, the null is the case against which statistical tests are calibrated, so the variance under the null is the one that determines false-positive rates. Third (a robustness point), in Section 2.9 the best treated share did not depend on $\pi$, and Neyman's allocation $\sigma_1/(\sigma_1+\sigma_0)$ for a substantial effect ($0.5$ versus $0.2$) was $0.556$, close to $0.5$. Designing for the null therefore costs little in the plausible cases where an effect exists. (Any two of these suffice.)

> **Solution 2.16**
>
> (a) With $p = 1/2$ and $\pi = 0.4$, $\operatorname{Var}(\hat\delta) = \frac{0.24}{N}\cdot 4 = \frac{0.96}{N}$. Setting $0.96/N = 0.02^2 = 0.0004$ gives $N = 2400$ (1200 per group).
>
> (b) The minimum detectable effect is $(1.96 + 0.8416)\cdot0.02 = 2.8016\cdot0.02 = 0.056$.
>
> (c) We need $2.8016\cdot\mathrm{se} = 0.05$, so $\mathrm{se} = 0.017846$ and $N = 0.96/\mathrm{se}^2 = 0.96/0.00031848 = 3014.4$. Round up to $N = 3015$. To detect an effect of 5 points rather than 5.6 you need about 26 percent more subjects, because the required sample grows with the *square* of the ratio.

> **Solution 2.17**
>
> For Uniform$[0,1]$, $\sigma^2 = 1/12$, so $\operatorname{Var}(\bar Y) = 1/(12\cdot24) = 1/288 = 0.003472$ and the standard error is $0.05893$. The cutoff is $0.5 + 1.96\cdot0.05893 = 0.6155$. By the CLT, the probability of exceeding it is about $0.025$, so we expect $500\cdot0.025 = 12.5$ means above it. The number above the cutoff is roughly binomial$(500, 0.025)$, with standard deviation $\sqrt{500\cdot0.025\cdot0.975} = 3.49$, so a count anywhere between about 6 and 19 would not be surprising. If you see 30, something is wrong with the code or the approximation.

## 2.12 Summary

The sample mean of a random sample is a random variable. Its expected value is the population mean $\mu$ and its variance is $\sigma^2/n$, so its standard error falls like $1/\sqrt n$; these two facts need only independence and a finite variance, not normality. The sample variance, with divisor $n - 1$, is an unbiased estimator of $\sigma^2$. The central limit theorem says that the standardized sample mean is approximately standard normal for large $n$ whatever the shape of the population, and this single fact justifies confidence intervals $\bar Y \pm z\,\widehat{\mathrm{se}}$ and t-tests. For a randomized experiment, the same machinery applied to the difference between treated and control means gives an interval and a test of the program's effect; the statistic's variance is a *sum* of two variances. A chi-squared test handles several groups at once, and the variance formula tells an experimenter how to allocate subjects before any data are collected.

- $E[\bar Y] = \mu$; $\operatorname{Var}(\bar Y) = \sigma^2/n$; $s^2$ uses divisor $n - 1$.
- CLT: $\sqrt n(\bar Y - \mu)/\sigma \to N(0,1)$; use $s$ in place of $\sigma$ in practice.
- 95 percent interval: estimate $\pm 1.96$ standard errors. The 95 percent describes the procedure, not one interval.
- Contrast: $\hat\delta = \bar Y_1 - \bar Y_0$ with variance $\sigma_1^2/n_1 + \sigma_0^2/n_0$ (for proportions, $\sigma_j^2 = \pi_j(1-\pi_j)$); pooled standard error under the null, unpooled for the interval.
- One-tailed versus two-tailed: decide beforehand; the two-tailed test is the safer default.
- $X^2 = \sum (O-E)^2/E$ with $(r-1)(c-1)$ degrees of freedom; for two groups it equals the square of the pooled statistic.
- Optimal share treated: $1/2$ with a fixed sample, and $p^\ast = (\sqrt{a^2 + ab} - a)/b < 1/2$ with a budget.

## Sources

Course: MIT OpenCourseWare 14.32 Econometrics, Spring 2007, Joshua Angrist, James Berry and Emre Kocatulum, [course home page](https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/).

- Syllabus and Readings pages: the sequence of topics "Review of statistical inference" (sampling distributions and inference; the central limit theorem and the asymptotic distribution of the sample mean; confidence intervals), with lecture notes 3, 4 and 5, and the readings Wooldridge Appendix C, Goldberger Chapters 8 to 10 and DeGroot Chapters 6 to 8. Lecture note text itself was not available in the retained materials; the exposition here follows the topic list and the problem sets.
- Problem Set I: the sampling experiments (question 1), the optimal allocation question with and without a budget constraint and the "no treatment effect" question (question 2), and the tests on the Woodbury-Spiegelman experiments (question 3). Exercises 12 to 14 and Section 2.9 are adapted from question 2 of Problem Set I; Worked examples 2.8 and 2.9 are adapted from question 3 of that set, with invented numbers.
- Review Problem Set (ungraded): question D on the Dayton wage voucher experiment (t-tests, confidence intervals and the chi-squared statistic); Worked examples 2.6, 2.7 and 2.10 and Exercises 8 to 11 are adapted from it with invented numbers.
- Experiments referenced by the course: Gary Burtless, "Are Targeted Wage Subsidies Harmful? Evidence from a Wage Voucher Experiment", Industrial and Labor Relations Review 39 (October 1985): 105-111; and Stephen A. Woodbury and Robert G. Spiegelman, "Bonuses to Workers and Employers to Reduce Unemployment: Randomized Trials in Illinois", American Economic Review 77, no. 4 (September 1987): 513-530. Neither was read for this chapter and none of their results are quoted.
- Wooldridge, Introductory Econometrics, Appendix C (course reading); problems C.2 to C.10 were not available in the retained materials, so they are not reproduced.

Supplementary, outside the course: the moment generating function sketch of the central limit theorem, Slutsky's theorem and the variance formula for the sample variance of a normal sample are standard results, stated without their full proofs; the Neyman allocation formula and the minimum detectable effect calculation in Sections 2.7 and 2.9 go beyond the problem sets and are marked as such where they appear.
