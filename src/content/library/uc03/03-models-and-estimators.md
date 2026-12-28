## 3.1 From a table of numbers to one number

A teacher asks forty students how many siblings they have, not counting themselves. The answers, tallied, look like this:

| Siblings $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Students | 11 | 15 | 10 | 3 | 1 |

(These forty answers are invented for illustration, in the spirit of the siblings example MIT 18.650 uses in its second lecture.) The question of statistics is: what is the *distribution* of the number of siblings of a randomly chosen student? Nobody has told us. We could make no assumption at all and describe it with a table of probabilities $\mathbb{P}(X = 0), \mathbb{P}(X = 1), \mathbb{P}(X = 2), \dots$ Even if we cut the table off at "5 or more", that is six probabilities, five of them free (they must add up to 1), and forty students is not much data from which to learn five numbers well.

There is another way. Suppose we *assume* that the count follows a Poisson distribution, a standard model for counts. A Poisson law is described by a single number $\lambda > 0$, so only one number must be learned. If the assumption is reasonable, we have replaced a five-dimensional unknown by a one-dimensional one, and forty students go much further.

This is the central trade of parametric statistics, and this chapter makes it precise. We will build, in order:

- the **statistical model**, which says exactly which family of distributions we are willing to consider;
- **identifiability**, the requirement that different parameters really mean different distributions, so that the question "what is $\lambda$?" has an answer even with unlimited data;
- **estimators**, the recipes that turn data into a guess for the parameter, and the three words we use to judge them: *consistency*, *bias* and *quadratic risk*.

Every notion is worked out on the same five families, Bernoulli, Poisson, exponential, uniform and Gaussian, because comparing the same ideas across different families is how you learn what is general and what is a coincidence of one formula. The chapter follows Lecture 2 of MIT 18.650 (Rigollet, Fall 2016) and the first two problems of Problem Set 2, and it uses without proof the law of large numbers and the central limit theorem from Chapter 2.

> **Key idea: what this chapter is about**
>
> We do not know the distribution that produced the data, so we (1) restrict attention to a family indexed by a parameter, (2) check the parameter is recoverable from the distribution, (3) propose a function of the data as a guess for the parameter, and (4) measure how good that guess is, both for a fixed sample size and as the sample size grows.

## 3.2 The statistical model

### The real problem: saying what is assumed

When we write "let $X_1, \dots, X_n$ be a sample", we silently assume something about the experiment. The data are numbers; the mathematics needs to know what kind of numbers (zeros and ones? positive reals? whole numbers?) and what randomness produced them. A statistical model puts those assumptions on the table, where they can be inspected and challenged.

### Definition

Let $X_1, \dots, X_n$ be independent random variables that all have the same distribution $\mathbb{P}$; we say they are **i.i.d.** (independent and identically distributed). Think of them as the outcomes of $n$ independent repetitions of one experiment. They take values in a set $E$.

> **Definition 3.1 (statistical model)**
>
> A **statistical model** for this experiment is a pair $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$, where $E$ is the **sample space** (the set in which one observation lives), $(\mathbb{P}_\theta)_{\theta \in \Theta}$ is a family of probability distributions on $E$, one for each element $\theta$ of the **parameter set** $\Theta$.

Read $(\mathbb{P}_\theta)_{\theta \in \Theta}$ as "the list of distributions $\mathbb{P}_\theta$, where the label $\theta$ runs through $\Theta$". The set $\Theta$ can be any set, but in this course it is always a subset of $\mathbb{R}^d$ for some $d \ge 1$, and then the model is called **parametric**. The number $d$ is the number of real parameters. A model with a family that cannot be indexed by finitely many real numbers (for instance "all distributions on $\mathbb{R}$") is called nonparametric; Chapter 10 meets such models.

The model is **well specified** when the data really come from one of the listed distributions: $\mathbb{P} = \mathbb{P}_\theta$ for some $\theta \in \Theta$. That particular $\theta$ is called the **true parameter**. It is a fixed, unknown number, not a random variable. The goal of the experiment is to learn it, or at least to answer yes/no questions about it ("is $\theta > 2$?", "is $\theta = 1/2$?"). Following the course, we use the same letter $\theta$ for the generic element of $\Theta$ and for the true value, and we say "with respect to $\mathbb{P}_\theta$" when we compute probabilities and expectations under the assumption that $\theta$ is the truth. We write $\mathbb{E}_\theta$ and $\mathrm{Var}_\theta$ for the expectation and variance under $\mathbb{P}_\theta$.

An analogy: a model is a *menu*. The restaurant (nature) cooks one dish, and we know the menu but not which dish was served. The statistician's work is to taste the data and say which item on the menu it was. The analogy breaks at one important place: a real kitchen may serve a dish that is not on the menu. A model that is not well specified is wrong, however carefully we compute inside it. Chapter 10 develops tests for this.

### The standard models

Here are the five models that carry this chapter.

| Experiment | $E$ | $\Theta$ | $\mathbb{P}_\theta$ | $d$ |
|---|---|---|---|---|
| Yes/no trials | $\{0, 1\}$ | $(0, 1)$ | Bernoulli, $\mathbb{P}(X = 1) = p$ | 1 |
| Counts | $\mathbb{N} = \{0, 1, 2, \dots\}$ | $(0, \infty)$ | Poisson, $\mathbb{P}(X = k) = e^{-\lambda}\lambda^k / k!$ | 1 |
| Waiting times | $(0, \infty)$ | $(0, \infty)$ | exponential, density $\lambda e^{-\lambda x}$ | 1 |
| Upper-bounded quantities | $[0, \infty)$ | $(0, \infty)$ | uniform on $[0, \theta]$, density $1/\theta$ on $[0, \theta]$ | 1 |
| Measurements with noise | $\mathbb{R}$ | $\mathbb{R} \times (0, \infty)$ | Gaussian $\mathcal{N}(\mu, \sigma^2)$ | 2 |

In the Bernoulli row the parameter is called $p$ and in the Gaussian row it is the pair $\theta = (\mu, \sigma^2)$. In the notation of Definition 3.1 the Bernoulli model is $\big(\{0, 1\}, (\mathrm{Ber}(p))_{p \in (0, 1)}\big)$ and the Gaussian model is $\big(\mathbb{R}, (\mathcal{N}(\mu, \sigma^2))_{(\mu, \sigma^2) \in \mathbb{R} \times (0, \infty)}\big)$. We use the "rate" form of the exponential law, so $\mathbb{E}[X] = 1/\lambda$ and $\mathrm{Var}(X) = 1/\lambda^2$. Poisson has $\mathbb{E}[X] = \mathrm{Var}(X) = \lambda$. Uniform on $[0, \theta]$ has $\mathbb{E}[X] = \theta/2$ and $\mathrm{Var}(X) = \theta^2/12$. Bernoulli has $\mathbb{E}[X] = p$ and $\mathrm{Var}(X) = p(1-p)$.

Notice that the parameter set is part of the model and is a modelling decision. The Bernoulli parameter set $(0, 1)$ excludes $p = 0$ and $p = 1$, where the data would be constant and there would be nothing to learn. If you know in advance that an exponential rate cannot exceed 10 (Problem Set 2, Problem 2.2), then $\Theta = (0, 10]$ is a *different* model from $\Theta = (0, \infty)$, and it is a more informative one.

> **Worked example 3.1: the siblings model**
>
> Back to the 40 students. The sample space is $E = \mathbb{N}$. The Poisson model is $\big(\mathbb{N}, (\mathrm{Poiss}(\lambda))_{\lambda > 0}\big)$, one parameter. The "no assumption" model is $\big(\mathbb{N}, \text{all distributions on } \mathbb{N}\big)$, which is not parametric.
>
> To use the Poisson model we need an idea of which $\lambda$ to pick. The mean of a Poisson variable is $\lambda$, and the average of our data is
>
> $\bar X_{40} = \frac{0 \cdot 11 + 1 \cdot 15 + 2 \cdot 10 + 3 \cdot 3 + 4 \cdot 1}{40} = \frac{48}{40} = 1.2$.
>
> Under $\mathrm{Poiss}(1.2)$ the probability of $k$ siblings is $e^{-1.2}1.2^k/k!$, which gives about $0.301, 0.361, 0.217, 0.087, 0.026$ for $k = 0, \dots, 4$ and $0.008$ for five or more. Multiplied by 40 students these predict about $12.0, 14.5, 8.7, 3.5, 1.0$ and $0.3$ students, against the observed $11, 15, 10, 3, 1$ and $0$. The one-parameter model reproduces the five-parameter table closely. That is the payoff of the assumption. It is not a proof that the model is right: Chapter 10 builds the tests that quantify "closely".

The figure below shows what a parametric model looks like as a geometric object: a one-dimensional curve of distributions inside the large space of all distributions.

<!-- visual:f3-1 -->

On the left of the figure you see the Poisson model: the probability bars at $k = 0, \dots, 8$ for three values of $\lambda$. As $\lambda$ increases the whole bar pattern slides to the right and spreads out. On the right you see the observed relative frequencies of the siblings tally together with the Poisson bars for $\lambda = 1.2$. Notice that changing the single number $\lambda$ moves *all* the bars at once in a coordinated way: that rigidity is the assumption we are making.

### Why the model matters: assumptions, edge cases, limits

A model has three kinds of consequences. First, it fixes what we are trying to learn: with a Poisson model the question is "which $\lambda$?" Second, it fixes how the data may be used: the average is informative about $\lambda$ because $\mathbb{E}_\lambda[X] = \lambda$. Third, it limits what can go wrong in a computation, because all probabilities are computed inside the family. But if the data come from outside the family, every guarantee in this chapter is a guarantee about a world that is not ours. A common failure is data that are *over-dispersed* (variance larger than mean), which a Poisson family cannot produce, since it forces $\mathrm{Var} = \mathbb{E}$. The course's standing rule, which we adopt, is: *the model is a hypothesis we state, not a fact we discover*.

## 3.3 Identifiability

### The real problem: two labels, one distribution

Suppose two different parameters $\theta \ne \theta'$ gave exactly the same distribution, $\mathbb{P}_\theta = \mathbb{P}_{\theta'}$. Then no data set, however large, could ever tell them apart: the law of the data is literally the same. With infinite data we could recover the whole distribution exactly, but we could not decide whether the label is $\theta$ or $\theta'$. Identifiability is the property that rules this out.

### Definition

> **Definition 3.2 (identifiability)**
>
> The parameter $\theta$ is **identified** (or identifiable) in the model $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$ if the map $\theta \mapsto \mathbb{P}_\theta$ from $\Theta$ to distributions is **injective**: for all $\theta, \theta' \in \Theta$,
>
> $\mathbb{P}_\theta = \mathbb{P}_{\theta'} \quad \Longrightarrow \quad \theta = \theta'$.

"Injective" means that no two inputs share an output. The implication above is the contrapositive of "different parameters give different distributions", and the two statements are logically equivalent. In practice the implication form is the one you prove: assume the two distributions are equal, deduce the parameters are equal.

Identifiability is a property of the *parametrization*, not only of the family. The same set of distributions can be labelled in a way that is identified or not. That is why in the Gaussian example below the *repair* is a change of parameter, not a change of distributions.

### The five standard models are identified

To prove identifiability you find a feature of the distribution, computed from $\mathbb{P}_\theta$ alone, that determines $\theta$.

- **Bernoulli.** $\mathbb{P}_p(X = 1) = p$, so if $\mathrm{Ber}(p) = \mathrm{Ber}(p')$ then $p = p'$.
- **Poisson.** $\mathbb{P}_\lambda(X = 0) = e^{-\lambda}$. If $\mathrm{Poiss}(\lambda) = \mathrm{Poiss}(\lambda')$ then $e^{-\lambda} = e^{-\lambda'}$, and since the exponential function is strictly increasing, $\lambda = \lambda'$. (Or: the mean of the law is $\lambda$.)
- **Exponential.** $\mathbb{P}_\lambda(X > 1) = e^{-\lambda}$, and the same argument applies. (Or: the mean is $1/\lambda$.) This remains true if $\Theta$ is shrunk to $(0, 10]$: an injective map stays injective when its domain is made smaller.
- **Uniform on $[0, \theta]$.** The largest value the variable can take is $\theta$ (the right end of the support). If $U[0, \theta] = U[0, \theta']$ the supports agree, so $\theta = \theta'$. Equivalently the mean $\theta/2$ determines $\theta$.
- **Gaussian.** The mean of $\mathcal{N}(\mu, \sigma^2)$ is $\mu$ and its variance is $\sigma^2$. Equal distributions have equal means and equal variances, so $(\mu, \sigma^2) = (\mu', \sigma'^2)$.

The general recipe is: *if the parameter can be written as a function of something computed from the distribution (a mean, a probability, an end of the support), it is identified.*

### When identifiability fails

> **Worked example 3.2: a model whose parameter is not identified**
>
> Observe the *sign* of unseen Gaussian numbers. Let $Y_1, \dots, Y_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$ with unknown $\mu \in \mathbb{R}$ and $\sigma^2 > 0$, but suppose we never see the $Y_i$. We only see $X_i = \mathbb{1}\{Y_i \ge 0\}$, which equals 1 if $Y_i \ge 0$ and 0 otherwise. This is the model of Problem Set 2, Problem 2.5, and of the lecture's example.
>
> Each $X_i$ is Bernoulli, with parameter $p = \mathbb{P}(Y_i \ge 0)$. Standardize: $Z = (Y_i - \mu)/\sigma$ is $\mathcal{N}(0, 1)$, and $Y_i \ge 0$ is the same event as $Z \ge -\mu/\sigma$. With $\Phi$ the cumulative distribution function of $\mathcal{N}(0, 1)$,
>
> $p = \mathbb{P}\left(Z \ge -\frac{\mu}{\sigma}\right) = 1 - \Phi\left(-\frac{\mu}{\sigma}\right) = \Phi\left(\frac{\mu}{\sigma}\right)$,
>
> where the last step uses the symmetry $\Phi(-t) = 1 - \Phi(t)$ of the Gaussian. (The lecture writes $1 - \Phi(\mu/\sigma)$ at this point; with the event $Y \ge 0$ as defined, the correct expression is $\Phi(\mu/\sigma)$, and what matters is that either way $p$ depends only on the ratio $\mu/\sigma$.)
>
> So the law of the data depends on $(\mu, \sigma)$ only through $\mu/\sigma$. Take $(\mu, \sigma) = (1, 2)$ and $(\mu', \sigma') = (3, 6)$ (so $\sigma^2 = 4$ and $\sigma'^2 = 36$). The ratio is $1/2$ in both cases, so $p = p' = \Phi(0.5) \approx 0.6915$, and the two distributions of the data are identical. Hence $\mu$ and $\sigma^2$ are not identified, and neither is either of them separately.
>
> **The repair.** The ratio $\theta = \mu/\sigma \in \mathbb{R}$ *is* identified, because $\Phi$ is strictly increasing, so $\Phi(\theta) = \Phi(\theta')$ forces $\theta = \theta'$. The model $\big(\{0, 1\}, (\mathrm{Ber}(\Phi(\theta)))_{\theta \in \mathbb{R}}\big)$ has an identified parameter. It is a poorer question than the one we first asked, but it is the only question the data can answer. The ratio has a meaning of its own: the mean measured in units of standard deviation.

Another useful non-example is a *redundant* parametrization: observe i.i.d. Poisson variables with mean $\lambda_1 + \lambda_2$ and take $\Theta = (0, \infty)^2$. The distribution depends only on the sum, so $(1, 2)$ and $(2, 1)$ give the same law. Only $\lambda_1 + \lambda_2$ is identified. Redundant parameters are the typical cause of non-identifiability.

Use the explorer below to see the sign model for yourself: you choose $(\mu, \sigma)$, and the explorer shows $p$ and the set of all other pairs that give the same $p$.

<!-- visual:i3-1 -->

Drag $\mu$ and $\sigma$ in a fixed ratio and watch the readout $p$ not move. Then change the ratio and see $p$ change. The half-line $\{(r\sigma, \sigma) : \sigma > 0\}$ in the $(\mu, \sigma)$ plane on which $p = \Phi(r)$ is constant is the set of parameters the data can never separate.

### Eight modelling questions (Problem Set 2, Problem 2)

Problem Set 2 asks to define a model and check identifiability in eight experiments. Doing all eight is the best drill for this section. Item 5 (the sign of Gaussian variables) is Worked example 3.2, and items 1 to 4 are Exercise 3.2. Here is the full treatment of the remaining three, items 6 to 8.

> **Worked example 3.3: three models from Problem Set 2**
>
> **Item 7, the commute time.** The Census Bureau asks $n$ randomly chosen people (with replacement) *whether* their commute is at least 20 minutes. The commute time $T$ is assumed exponential with rate $\lambda > 0$ (per minute). We do not observe $T$, only $X = \mathbb{1}\{T \ge 20\}$. Then $\mathbb{P}(X = 1) = \mathbb{P}(T \ge 20) = e^{-20\lambda}$. The model is
>
> $\big(\{0, 1\}, (\mathrm{Ber}(e^{-20\lambda}))_{\lambda > 0}\big)$.
>
> The map $\lambda \mapsto e^{-20\lambda}$ is strictly decreasing, hence injective, so $\lambda$ is identified. (It is a lucky case: unlike the sign model, only one parameter is hidden behind the indicator.) Since the average commute is $1/\lambda$, the question about the mean commute time is also answerable.
>
> **Item 8, machines.** Sixty-seven machines have i.i.d. exponential lifetimes $T_i$ with unknown rate $\lambda$. At time $T = 500$ days we record the lifetime of those that have stopped before $T$; for the others we only know "still working at 500 days". Equivalently, we observe $X_i = \min(T_i, 500)$ together with the information of whether $T_i < 500$. This is a *censored* sample. The sample space is $E = [0, 500]$. A single observation has density $\lambda e^{-\lambda x}$ for $0 \le x < 500$ and a point mass $e^{-500\lambda}$ at $x = 500$. The map $\lambda \mapsto e^{-500\lambda}$ (the mass at 500) is strictly decreasing, so $\lambda$ is identified: even if all you saw were the number of machines still running, that count would already determine $\lambda$.
>
> **Item 6, StatGen.** Here the $X_i$ are directly i.i.d. uniform on $[0, \theta]$. The model is the uniform model of the table above, and $\theta$ is identified as shown. (Item 3 of the problem set is the same model; items 3 and 6 differ only in the story told around the data. The story does not change the mathematics.)

## 3.4 Statistics and estimators

### The real problem: what may we compute?

We want to turn data into a guess for the parameter. The one hard rule is that the guess must be computable from the data alone. You cannot publish "the estimate is $\bar X_n - \theta$": $\theta$ is exactly what you do not know.

### Definitions

> **Definition 3.3 (statistic and estimator)**
>
> A **statistic** is any measurable function of the sample, $T = t(X_1, \dots, X_n)$. An **estimator** of $\theta$ is a statistic whose expression does not depend on $\theta$.

The function $t$ must be fixed before the data are seen and may involve only known quantities: the sample size $n$, known constants, and anything the model declares known. It must not involve an unknown parameter. The second sentence of the definition repeats this for emphasis, since it is the one rule that matters in practice. So every statistic is, formally, an estimator of $\theta$ (and of anything else); calling it an estimator of $\theta$ only announces that we intend to use it as a guess for $\theta$. Whether it is a *good* guess is the subject of the rest of the chapter.

"Measurable" is a technical condition that guarantees $T$ is itself a random variable, so that we can talk about $\mathbb{P}(T \le 3)$ or $\mathbb{E}[T]$. The course's rule of thumb is: *if you can compute it exactly once you are handed the data, it is measurable.* Only implicitly defined objects, like an infimum over a huge class of functions, can raise subtleties, and those are outside this course.

The notation $\hat\theta_n$ ("theta hat, $n$") denotes an estimator of $\theta$ built on a sample of size $n$. The subscript $n$ matters because we shall let $n$ grow. Two things to keep apart:

- The **estimator** $\hat\theta_n = t(X_1, \dots, X_n)$ is a *random variable*, a recipe that has not yet seen data. Its distribution depends on $\theta$.
- The **estimate** is the *number* $t(x_1, \dots, x_n)$ you get once the data $x_1, \dots, x_n$ are observed.

All the properties in this chapter (bias, risk, consistency) are properties of the estimator, the recipe, over the randomness of possible samples. They say nothing certain about the single estimate you get from one sample.

> **Worked example 3.4: what is a statistic, what is an estimator?**
>
> Let $X_1, \dots, X_n$ be i.i.d. $\mathcal{N}(\mu, 1)$ with unknown $\mu$ (the variance is known to be 1).
>
> - $\bar X_n = \frac1n\sum X_i$ is a statistic and an estimator of $\mu$.
> - $\max_i X_i$ is a statistic. It is also an estimator of $\mu$ (its expression contains no unknown), though a poor one: it overshoots $\mu$ systematically.
> - $X_1 + \log(1 + |X_n|)$ is a statistic (the course's own odd example), valid but pointless as an estimate.
> - $\bar X_n - \mu$ is *not* an estimator of $\mu$: its expression contains $\mu$. It is not even a statistic. (Its distribution, $\mathcal{N}(0, 1/n)$, does not depend on $\mu$, which is what makes it useful as a building block for confidence intervals in Chapter 4, but it cannot be computed from data.)
> - $5$ is a statistic and an estimator of $\mu$: a constant is a function of the sample that ignores the sample. It is a bad estimator unless $\mu$ happens to be near 5, and Section 3.8 uses exactly such "silly" estimators to make an instructive point.
>
> Now let $\sigma^2$ be unknown too. Then $\bar X_n$ is still an estimator of $\mu$, but $(\bar X_n - \mu)/\sigma$ is not computable. Whether something is an estimator depends on *which quantities the model leaves unknown*.

An estimator may also target a *function* of the parameter, for instance $e^{-\lambda}$ in the Poisson model or $p(1-p)$ in the Bernoulli model. Everything below applies verbatim with $\theta$ replaced by that function; Section 3.9 does it for $p(1-p)$.

## 3.5 Consistency: more data should help

### The real problem

An estimator that does not improve with more data is hard to trust. If you doubled your survey and the answer still wobbled just as much, you would have wasted your money. **Consistency** is the minimal requirement that, as the number of observations grows without bound, the estimator closes in on the truth.

### Definition

> **Definition 3.4 (consistency)**
>
> An estimator $\hat\theta_n$ of $\theta$ is **weakly consistent** if $\hat\theta_n \to \theta$ *in probability* as $n \to \infty$, and **strongly consistent** if $\hat\theta_n \to \theta$ *almost surely*, in both cases with respect to $\mathbb{P}_\theta$ and for every $\theta \in \Theta$.

Recall from Chapter 2 what these say. Convergence in probability means that for every fixed tolerance $\varepsilon > 0$,

$$
\mathbb{P}_\theta\big(|\hat\theta_n - \theta| > \varepsilon\big) \xrightarrow[n \to \infty]{} 0 ,
$$

that is, the chance of being off by more than $\varepsilon$ becomes as small as you like. Almost sure convergence is the stronger statement that, with probability one, the sequence of numbers $\hat\theta_n(\omega)$ converges to $\theta$ in the ordinary sense of calculus. "For every $\theta \in \Theta$" matters: the estimator does not know which $\theta$ is true, so it must work whatever nature chose.

The course immediately gives the main example. For an i.i.d. sample with finite mean $\mu = \mathbb{E}[X]$, the law of large numbers says $\bar X_n \to \mu$ in probability (weak law) and almost surely (strong law). So the sample mean is a consistent estimator of the mean in *every* model where the mean exists. The lecture also stresses the use of this: in the Bernoulli model $\mathbb{E}[X] = p$, in the Poisson model $\mathbb{E}[X] = \lambda$, so $\bar X_n$ is a consistent estimator of $p$ and of $\lambda$ respectively, and $1/\bar X_n$ is consistent for the exponential rate $\lambda$ (by the continuous mapping theorem of Chapter 2, since $x \mapsto 1/x$ is continuous at $1/\lambda \ne 0$).

### A tool: small quadratic risk implies consistency

Consistency is a statement about a limit of probabilities, and those can be awkward. There is a much more concrete route. Define the **quadratic risk** $R(\hat\theta_n) = \mathbb{E}_\theta\big[(\hat\theta_n - \theta)^2\big]$ (Section 3.7 studies it properly). The following implication is what the lecture uses.

> **Theorem 3.1 (risk to zero implies consistency)**
>
> If $\mathbb{E}_\theta\big[(\hat\theta_n - \theta)^2\big] \to 0$ as $n \to \infty$ for every $\theta \in \Theta$, then $\hat\theta_n$ is weakly consistent.

**Proof.** Fix $\theta \in \Theta$ and $\varepsilon > 0$. The random variable $(\hat\theta_n - \theta)^2$ is non-negative, so Markov's inequality ($\mathbb{P}(Y \ge a) \le \mathbb{E}[Y]/a$ for $Y \ge 0$ and $a > 0$) applies with $Y = (\hat\theta_n - \theta)^2$ and $a = \varepsilon^2$. The event $|\hat\theta_n - \theta| > \varepsilon$ is the same as $(\hat\theta_n - \theta)^2 > \varepsilon^2$, hence

$$
\mathbb{P}_\theta\big(|\hat\theta_n - \theta| > \varepsilon\big) \le \mathbb{P}_\theta\big((\hat\theta_n - \theta)^2 \ge \varepsilon^2\big) \le \frac{\mathbb{E}_\theta[(\hat\theta_n - \theta)^2]}{\varepsilon^2} .
$$

The right side tends to 0 by assumption, and the left side is non-negative, so it also tends to 0. Since $\theta$ and $\varepsilon$ were arbitrary, this is weak consistency. ∎

This is exactly "convergence in $L^2$ implies convergence in probability" from Chapter 2, written in the language of estimators. The converse is false: an estimator can be consistent while its risk is infinite for every $n$ (the chance of a huge error is small but the error is so large that the expectation of its square diverges). For example, in the model $\mathcal{N}(\mu, 1)$ with $n \ge 4$, take $\hat\mu_n = \bar X_n + \frac1n\cdot\frac{X_1 - X_2}{X_3 - X_4}$. The ratio is a quotient of two independent $\mathcal{N}(0, 2)$ variables, which has the Cauchy distribution: its square has infinite expectation, so the risk of $\hat\mu_n$ is infinite. Yet the ratio has the same distribution for every $n$, so dividing it by $n$ sends it to 0 in probability, and $\hat\mu_n \to \mu$ in probability. So risk $\to 0$ is a sufficient, not a necessary, condition.

> **Worked example 3.5: how fast is the convergence?**
>
> Let $X_1, \dots, X_n$ be i.i.d. $\mathrm{Ber}(p)$ with $p = 1/2$, and take $\varepsilon = 0.1$ and $n = 100$. What is the probability that $\bar X_{100}$ is farther than $0.1$ from $p$?
>
> Exactly: $S = \sum X_i \sim \mathrm{Bin}(100, 1/2)$ and $|\bar X_{100} - 1/2| > 0.1$ means $S < 40$ or $S > 60$, i.e. $S \le 39$ or $S \ge 61$. The binomial table gives $\mathbb{P}(S \le 39) + \mathbb{P}(S \ge 61) \approx 0.0352$.
>
> The risk bound of Theorem 3.1: the risk of $\bar X_n$ is $p(1-p)/n = 0.25/100 = 0.0025$ (Section 3.7), so the bound is $0.0025/0.1^2 = 0.25$.
>
> The bound is valid but far from sharp: $0.25$ against the true $0.035$. Theorem 3.1 is a tool for proving convergence, not for computing probabilities. Chapter 4 uses the central limit theorem and Hoeffding's inequality for sharper statements.

### Consistency is not everything

The lecture gives a deliberately silly example. In the Bernoulli model the estimator $\hat p = X_1$ (just the first observation, ignoring the other $n - 1$) is a perfectly good statistic. It is *not* consistent: take $p = 1/2$ and $\varepsilon = 0.1$. Since $X_1 \in \{0, 1\}$, $|X_1 - 1/2| = 1/2 > 0.1$ always, so $\mathbb{P}(|X_1 - p| > \varepsilon) = 1$ for every $n$. The probability does not go to 0; collecting more data has changed nothing, because the estimator ignores the extra data.

Conversely, consistency says *nothing* about any fixed $n$. The estimator $\bar X_n + 1000/\sqrt{n}$ is consistent too, since $1000/\sqrt{n} \to 0$, yet for $n = 100$ it is off by about 100. Consistency is a promise about the limit, not about your sample of 100. To judge a given $n$, we need the quantities of the next two sections.

## 3.6 Bias: right on average

### The real problem

Suppose the same experiment could be repeated many times, each time with a fresh sample of size $n$, and each time you compute $\hat\theta_n$. You get a cloud of values. Where is the cloud centred? If its centre is the true $\theta$, the estimator makes no systematic mistake. If it is off-centre, the estimator systematically over- or under-shoots.

### Definition

> **Definition 3.5 (bias)**
>
> The **bias** of an estimator $\hat\theta_n$ of $\theta$ is
>
> $\mathrm{bias}(\hat\theta_n) = \mathbb{E}_\theta[\hat\theta_n] - \theta$.
>
> The estimator is **unbiased** if its bias is 0 for every $\theta \in \Theta$.

The expectation is over the random sample, with $\theta$ fixed. The bias is itself a function of $\theta$ (and of $n$), not a single number. The lecture's picture is: repeat the poll 1000 times; the *average* of the 1000 results should be close to the truth. But, as the lecturer warns, in practice "you don't get to repeat the experiment" and one sample is all you have. Unbiasedness is about the recipe, not about luck.

### Examples and a warning

**The sample mean is unbiased for the mean.** Suppose $\mathbb{E}[X_i] = \mu$ exists. By linearity of expectation,

$$
\mathbb{E}\big[\bar X_n\big] = \frac1n\sum_{i=1}^n \mathbb{E}[X_i] = \frac1n \cdot n\mu = \mu ,
$$

using that the $X_i$ are *identically* distributed, so each has the same mean. Independence is not needed for this step. Hence $\bar X_n$ is unbiased for $p$ in the Bernoulli model, for $\lambda$ in the Poisson model, for $\mu$ in the Gaussian model, and for $\theta/2$ (not $\theta$!) in the uniform model.

**So is the first observation.** The same computation with $n = 1$ shows $\mathbb{E}[X_1] = \mu$. Thus $\bar X_n$ and $X_1$ have *exactly the same bias*, namely 0. The lecture uses this to make the key point: "bias is not something that really is telling you the entire picture". A thousand-observation average and a single observation are equally unbiased. Bias reports where the cloud is centred, and says nothing about how wide it is.

**Bias can be nonzero and still be fine.** The constant estimator $\hat\theta = 1/2$ for a Bernoulli parameter has bias $1/2 - p$ (no expectation is needed: it is a number). It is badly biased unless $p$ is near $1/2$, but has no randomness at all.

The warning, in the lecture's words, is that there are lots of unbiased estimators, so searching for unbiasedness "should not be something you lose your sleep over". We will meet cases, in Sections 3.8 and 3.10, where a biased estimator beats the natural unbiased competitor in the sense that matters, sometimes for every value of the parameter.

## 3.7 Variance and quadratic risk

### The real problem: one number for the quality

Bias answers "where is the cloud centred?". We also need "how wide is it?" and a single score that combines both and punishes the estimator for being far from $\theta$, whichever way the error comes.

### Definitions

The **variance** of an estimator is $\mathrm{Var}_\theta(\hat\theta_n) = \mathbb{E}_\theta\big[(\hat\theta_n - \mathbb{E}_\theta[\hat\theta_n])^2\big]$, the usual variance of the random variable $\hat\theta_n$: the expected squared distance to its *own* mean.

> **Definition 3.6 (quadratic risk)**
>
> The **quadratic risk** (also called the $L^2$ risk or the mean squared error) of an estimator $\hat\theta_n$ of $\theta \in \mathbb{R}$ is
>
> $R(\hat\theta_n, \theta) = \mathbb{E}_\theta\big[(\hat\theta_n - \theta)^2\big]$.

When the value of $\theta$ is clear from the context we shorten $R(\hat\theta_n, \theta)$ to $R(\hat\theta_n)$, as in Section 3.5; the risk is always a function of $\theta$.

The difference with the variance is the centre: the variance measures squared distance to $\mathbb{E}[\hat\theta_n]$, the risk measures squared distance to the *target* $\theta$. If you are unbiased the two agree; otherwise the risk is bigger. We square the error so that over-shooting and under-shooting cannot cancel (without the square the expected error is just the bias, which can be zero for a terrible estimator).

### The bias-variance decomposition

> **Theorem 3.2 (bias-variance decomposition)**
>
> If $\mathbb{E}_\theta[\hat\theta_n^2] < \infty$, then
>
> $\mathbb{E}_\theta\big[(\hat\theta_n - \theta)^2\big] = \mathrm{bias}(\hat\theta_n)^2 + \mathrm{Var}_\theta(\hat\theta_n)$.

**Proof.** Write $m = \mathbb{E}_\theta[\hat\theta_n]$ for the mean of the estimator. The trick is to add and subtract $m$ inside the square, which changes nothing:

$$
\hat\theta_n - \theta = (\hat\theta_n - m) + (m - \theta) .
$$

Expand the square of a sum, $(a + b)^2 = a^2 + 2ab + b^2$, with $a = \hat\theta_n - m$ and $b = m - \theta$:

$$
\mathbb{E}\big[(\hat\theta_n - \theta)^2\big] = \mathbb{E}\big[(\hat\theta_n - m)^2\big] + 2\,\mathbb{E}\big[(\hat\theta_n - m)(m - \theta)\big] + \mathbb{E}\big[(m - \theta)^2\big] .
$$

Look at the three terms.

- The first is $\mathrm{Var}_\theta(\hat\theta_n)$ by definition.
- In the second, $m - \theta$ is a *constant* (it contains no randomness: $m$ is an expectation and $\theta$ is a fixed number), so it comes out of the expectation: $2(m - \theta)\,\mathbb{E}[\hat\theta_n - m] = 2(m - \theta)(m - m) = 0$.
- The third is the expectation of a constant, so it equals $(m - \theta)^2 = \mathrm{bias}^2$.

Adding the three terms gives the claim. ∎

The "cross-term vanishes" step is the whole proof, and it is worth pausing on: it cancels because the *centred* variable $\hat\theta_n - m$ has mean zero, and everything else is deterministic. This exact trick returns whenever we split a random quantity into a "mean part" and a "fluctuation part".

**Numerical sanity check.** Take $\hat\theta = X_1$ with $X_1 \sim \mathrm{Ber}(0.3)$, estimating $\theta = 0.5$. (The estimator is biased for this wrong target; the check is only arithmetic.) $X_1$ is 1 with probability $0.3$ and 0 with probability $0.7$. The risk is $0.3(1 - 0.5)^2 + 0.7(0 - 0.5)^2 = 0.075 + 0.175 = 0.25$. The bias is $0.3 - 0.5 = -0.2$, the variance is $0.3 \cdot 0.7 = 0.21$, and $(-0.2)^2 + 0.21 = 0.04 + 0.21 = 0.25$. ✓.

Three consequences, all used in the lecture:

1. **Units.** If observations are in dollars, the bias is in dollars and the variance is in dollars squared. Adding them would be nonsense, which is why it is the *squared* bias that appears. The risk is in dollars squared; its square root (the root mean squared error) is in dollars again.
2. **Both terms must vanish.** Because the risk is a sum of two non-negative terms, $R(\hat\theta_n) \to 0$ forces $\mathrm{bias}^2 \to 0$ and $\mathrm{Var} \to 0$. By Theorem 3.1 this yields consistency. The lecture's image: reducing fluctuations is useless if you are not on target, and being on target is useless if you fluctuate wildly.
3. **Zero variance is not good.** The constant estimator "$4$" has variance 0. Every repetition gives exactly 4, so it is perfectly precise, and its risk $(4 - \theta)^2$ is large unless $\theta$ happens to be near 4.

### Worked computation: the three Bernoulli estimators

Let $X_1, \dots, X_n$ be i.i.d. $\mathrm{Ber}(p)$. Following the lecture, compare three estimators of $p$.

> **Worked example 3.6: three estimators of a Bernoulli parameter**
>
> **Estimator A, the sample mean $\bar X_n$.** Bias: $\mathbb{E}[\bar X_n] - p = p - p = 0$. Variance: pull out the constant $1/n$ from the variance, which squares it, and use independence so that the variance of the sum is the sum of the variances:
>
> $\mathrm{Var}(\bar X_n) = \frac{1}{n^2}\mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) = \frac{1}{n^2}\sum_{i=1}^n \mathrm{Var}(X_i) = \frac{n\,p(1-p)}{n^2} = \frac{p(1-p)}{n}$.
>
> Here $\mathrm{Var}(X_i) = p(1-p)$ because $X_i^2 = X_i$ so $\mathbb{E}[X_i^2] = p$ and $\mathrm{Var} = p - p^2$ (Problem Set 2, Problem 1.1). Risk: $0^2 + p(1-p)/n = p(1-p)/n$.
>
> **Estimator B, the constant $1/2$.** Bias $1/2 - p$; variance 0; risk $(1/2 - p)^2$.
>
> **Estimator C, the first observation $X_1$.** This is $\bar X_n$ with $n = 1$: bias 0, variance $p(1-p)$, risk $p(1-p)$.
>
> Numbers for $n = 10$ and true $p = 0.3$: the risks are $0.3 \cdot 0.7/10 = 0.021$ for A, $(0.5 - 0.3)^2 = 0.04$ for B, and $0.21$ for C. For $p = 0.5$ the risks are $0.025$, $0$ and $0.25$.
>
> **Reading the results.** A and C are both unbiased, and A's variance is exactly $n$ times smaller: A strictly beats C for every $p$ once $n \ge 2$. B is not unbiased, but at $p = 0.5$ it is perfect. Which of A and B is better depends on the unknown $p$. Section 3.10 returns to this.

The next figure shows the three estimators as *sampling distributions*, the cloud of values you would see over many repeated samples, for $n = 10$ and $p = 0.3$.

<!-- visual:f3-2 -->

In the figure the target $p = 0.3$ is marked by a vertical line. Estimator A (bars of $\bar X_{10}$, which is binomial divided by 10) is centred on the target and fairly narrow. Estimator C (two bars at 0 and 1) is also centred on the target on average but its mass sits at the extremes. Estimator B (a single spike) misses the target by $0.2$ with no spread. Compare each cloud's centre (bias) and width (variance), and read off the risk in the legend: it is the sum of squared offset and variance.
## 3.8 The same questions in four more families

The Bernoulli computations of Section 3.7 are the template. For each of the other families we ask the same three questions of natural estimators: what is the bias, what is the variance, what is the risk?

### Poisson: the mean again

Let $X_1, \dots, X_n$ be i.i.d. $\mathrm{Poiss}(\lambda)$, and take $\hat\lambda = \bar X_n$. Because $\mathbb{E}[X_i] = \lambda$, the estimator is unbiased. Because $\mathrm{Var}(X_i) = \lambda$ and the $X_i$ are independent, $\mathrm{Var}(\bar X_n) = \lambda/n$ by the same computation as for the Bernoulli. The risk is $\lambda/n$. For the siblings data with $n = 40$ and (if the truth were) $\lambda = 1.2$, the risk is $1.2/40 = 0.03$, so the typical error is $\sqrt{0.03} \approx 0.17$ siblings. The estimate $1.2$ is determined to within about a sixth of a sibling, a precision a table of five free probabilities could not match.

### Exponential: a nonlinear function, and a bias that appears

For the exponential model the parameter of interest is the rate $\lambda$, but the natural unbiased quantity is the mean $1/\lambda$: $\bar X_n$ is unbiased for $1/\lambda$. To estimate $\lambda$ itself, the consistent plug-in estimator is $\hat\lambda = 1/\bar X_n$. Is it unbiased?

Write $S = \sum_{i=1}^n X_i = n\bar X_n$. A sum of $n$ independent exponential variables with rate $\lambda$ has the Gamma distribution with shape $n$ and rate $\lambda$, with density $f(s) = \lambda^n s^{n-1}e^{-\lambda s}/(n-1)!$ for $s > 0$ (stated here; it is a standard probability fact, and the density integrates to 1 because $\int_0^\infty s^{n-1}e^{-\lambda s}\,ds = (n-1)!/\lambda^n$). Then, for $n \ge 2$,

$$
\mathbb{E}\Big[\frac1S\Big] = \int_0^\infty \frac1s \cdot \frac{\lambda^n s^{n-1}e^{-\lambda s}}{(n-1)!}\,ds = \frac{\lambda^n}{(n-1)!}\int_0^\infty s^{n-2}e^{-\lambda s}\,ds = \frac{\lambda^n}{(n-1)!}\cdot\frac{(n-2)!}{\lambda^{n-1}} = \frac{\lambda}{n-1} .
$$

Since $1/\bar X_n = n/S$,

$$
\mathbb{E}\Big[\frac{1}{\bar X_n}\Big] = \frac{n\lambda}{n-1}, \qquad \mathrm{bias}\Big(\frac1{\bar X_n}\Big) = \frac{n\lambda}{n-1} - \lambda = \frac{\lambda}{n-1} .
$$

The estimator $1/\bar X_n$ is *biased upward*, though still consistent, because the bias $\lambda/(n-1) \to 0$. The direction is not an accident: $x \mapsto 1/x$ is convex, and for a convex function $g$, $\mathbb{E}[g(Y)] \ge g(\mathbb{E}[Y])$ (Jensen's inequality). Here that reads $\mathbb{E}[1/\bar X_n] \ge 1/\mathbb{E}[\bar X_n] = \lambda$.

> **Worked example 3.7: bias of $1/\bar X_n$**
>
> Take $n = 10$ observations and rate $\lambda = 2$. Then $\mathbb{E}[1/\bar X_{10}] = 10 \cdot 2/9 = 2.222\ldots$, a bias of $0.222$, which is $11\%$ of the target. For $n = 100$ it would be $2/99 \approx 0.0202$, one percent. The estimator $(n-1)/S = \frac{n-1}{n}\cdot\frac1{\bar X_n}$ has expectation $(n-1)\lambda/(n-1) = \lambda$, so it is unbiased: multiplying by the constant $(n-1)/n$ removes the bias exactly. Exercise 3.10 compares the risks of these estimators.
>
> The lesson: **unbiasedness is not preserved by nonlinear transformations.** $\bar X_n$ is unbiased for $1/\lambda$, yet $1/\bar X_n$ is not unbiased for $\lambda$.

### Uniform: a biased estimator that is better than the unbiased ones

Let $X_1, \dots, X_n$ be i.i.d. uniform on $[0, \theta]$. Since $\mathbb{E}[X] = \theta/2$, there are two natural ways to estimate $\theta$.

- The **doubled mean** $2\bar X_n$ is unbiased: $\mathbb{E}[2\bar X_n] = 2 \cdot \theta/2 = \theta$. Its variance is $4\mathrm{Var}(\bar X_n) = 4 \cdot \frac{\theta^2/12}{n} = \frac{\theta^2}{3n}$.
- The **sample maximum** $M_n = \max_i X_i$. The parameter $\theta$ is the largest value any observation can take, so the largest observation is a natural guess. It can never exceed $\theta$, so it must be biased downward. How much?

To compute with $M_n$ we need its distribution. $M_n \le m$ happens exactly when *all* $n$ observations are $\le m$, so by independence, for $0 \le m \le \theta$,

$$
\mathbb{P}(M_n \le m) = \prod_{i=1}^n \mathbb{P}(X_i \le m) = \Big(\frac{m}{\theta}\Big)^n .
$$

Differentiating gives the density $f_{M_n}(m) = n m^{n-1}/\theta^n$ on $[0, \theta]$. The first two moments are

$$
\mathbb{E}[M_n] = \int_0^\theta m\cdot\frac{n m^{n-1}}{\theta^n}\,dm = \frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1} = \frac{n\theta}{n+1},
\qquad
\mathbb{E}[M_n^2] = \frac{n}{\theta^n}\cdot\frac{\theta^{n+2}}{n+2} = \frac{n\theta^2}{n+2} .
$$

Hence the bias is $\frac{n\theta}{n+1} - \theta = -\frac{\theta}{n+1}$, and the variance is

$$
\mathrm{Var}(M_n) = \frac{n\theta^2}{n+2} - \frac{n^2\theta^2}{(n+1)^2} = n\theta^2\cdot\frac{(n+1)^2 - n(n+2)}{(n+1)^2(n+2)} = \frac{n\theta^2}{(n+1)^2(n+2)} ,
$$

because $(n+1)^2 - n(n+2) = 1$. The risk is

$$
R(M_n) = \frac{\theta^2}{(n+1)^2} + \frac{n\theta^2}{(n+1)^2(n+2)} = \frac{\theta^2\,(n + 2 + n)}{(n+1)^2(n+2)} = \frac{2(n+1)\,\theta^2}{(n+1)^2(n+2)} = \frac{2\theta^2}{(n+1)(n+2)} .
$$

Multiplying by the constant $(n+1)/n$ removes the bias: $\tilde M_n = \frac{n+1}{n}M_n$ is unbiased, with variance $\big(\frac{n+1}{n}\big)^2\cdot\frac{n\theta^2}{(n+1)^2(n+2)} = \frac{\theta^2}{n(n+2)}$.

> **Worked example 3.8: three estimators of $\theta$ with $n = 10$, $\theta = 1$**
>
> | Estimator | Bias | Variance | Risk |
> |---|---|---|---|
> | $M_n$ (maximum) | $-1/11 \approx -0.0909$ | $10/(121 \cdot 12) \approx 0.00689$ | $2/(11 \cdot 12) \approx 0.01515$ |
> | $\tilde M_n = \frac{n+1}{n}M_n$ | $0$ | $1/(10 \cdot 12) \approx 0.00833$ | $\approx 0.00833$ |
> | $2\bar X_n$ | $0$ | $1/30 \approx 0.0333$ | $\approx 0.0333$ |
>
> The *unbiased* $2\bar X_n$ has the largest risk, four times that of $\tilde M_n$. The biased $M_n$ beats it too: $0.0152 < 0.0333$. In general, $\frac{2}{(n+1)(n+2)} < \frac{1}{3n}$ is equivalent to $(n-1)(n-2) > 0$, so the biased maximum has a smaller risk than the unbiased doubled mean as soon as $n \ge 3$.
>
> Even more important is the *rate*. The risk of $2\bar X_n$ shrinks like $1/n$, while the risk of $M_n$ and of $\tilde M_n$ shrinks like $1/n^2$. Doubling the sample size halves the first and, for large $n$, roughly quarters the second. The maximum exploits the structure of the model (the support ends at $\theta$) far better than the mean does.

Try this with the experiment below. It draws many repeated samples, computes the estimators on each, and reports the empirical bias, variance and risk next to the exact formulas.

<!-- visual:i3-2 -->

Start at $n = 10$, $\theta = 1$ and compare the three histograms: the histogram of $M_n$ is lopsided and sits to the left of the target; the histogram of $\tilde M_n$ is centred on it and narrower than that of $2\bar X_n$. Increase $n$ and watch which histograms collapse fastest onto the target line.

### Gaussian: estimating the variance

Let $X_1, \dots, X_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$. For the mean, $\bar X_n$ is unbiased with variance $\sigma^2/n$ (exact, and also Gaussian: $\bar X_n \sim \mathcal{N}(\mu, \sigma^2/n)$). The interesting question is the variance $\sigma^2$.

A natural estimator replaces the expectation in $\sigma^2 = \mathbb{E}[(X - \mu)^2]$ by an average, and the unknown $\mu$ by $\bar X_n$:

$$
S_n = \frac1n\sum_{i=1}^n (X_i - \bar X_n)^2 .
$$

To compute its mean, expand: $\sum (X_i - \bar X_n)^2 = \sum X_i^2 - 2\bar X_n\sum X_i + n\bar X_n^2 = \sum X_i^2 - n\bar X_n^2$. Now use $\mathbb{E}[X_i^2] = \sigma^2 + \mu^2$ and $\mathbb{E}[\bar X_n^2] = \mathrm{Var}(\bar X_n) + \mu^2 = \sigma^2/n + \mu^2$:

$$
\mathbb{E}\Big[\sum_{i=1}^n (X_i - \bar X_n)^2\Big] = n(\sigma^2 + \mu^2) - n\Big(\frac{\sigma^2}{n} + \mu^2\Big) = (n-1)\sigma^2 .
$$

So $\mathbb{E}[S_n] = \frac{n-1}{n}\sigma^2$, a bias of $-\sigma^2/n$. The estimator underestimates the variance: it measures spread around $\bar X_n$, which is the point the data are closest to, instead of around the true $\mu$. Dividing by $n - 1$ instead gives the unbiased $\tilde S_n = \frac{1}{n-1}\sum(X_i - \bar X_n)^2$ (Chapter 11 explains the "$n - p$" correction in general).

To compare the risks we need the variance of $\tilde S_n$. We use the following fact about Gaussian samples, which is proved in Chapter 9 (Cochran's theorem): $(n-1)\tilde S_n/\sigma^2$ has the chi-square distribution with $n - 1$ degrees of freedom, whose variance is $2(n-1)$. Hence $\mathrm{Var}(\tilde S_n) = \frac{\sigma^4}{(n-1)^2}\cdot 2(n-1) = \frac{2\sigma^4}{n-1}$. Now consider the family $c\,\tilde S_n$ with $c = \frac{n-1}{n}$ (the divisor-$n$ estimator $S_n$), $c = 1$ (unbiased), and $c = \frac{n-1}{n+1}$ (divisor $n+1$).

> **Worked example 3.9: three variance estimators, $n = 10$, $\sigma^2 = 1$**
>
> For a multiple $c\,\tilde S_n$: bias $= (c - 1)\sigma^2$, variance $= c^2\cdot 2\sigma^4/(n-1)$.
>
> - Divisor $n$ ($c = 9/10$): bias$^2$ $= 0.01$, variance $= 0.81 \cdot 2/9 = 0.18$, risk $= 0.19 = (2n-1)/n^2$.
> - Divisor $n - 1$ ($c = 1$): bias $0$, variance $2/9 \approx 0.2222$, risk $0.2222$.
> - Divisor $n + 1$ ($c = 9/11$): bias $= -2/11$, bias$^2 = 4/121$; variance $= (81/121)(2/9) = 18/121$; risk $= 22/121 = 2/11 \approx 0.1818$.
>
> The unbiased estimator has the *largest* risk of the three, and the divisor-$(n+1)$ estimator the smallest. Shrinking the estimator towards zero costs a little bias and saves more variance. (The estimator with the smallest risk in the whole family $c\tilde S_n$ is $c = (n-1)/(n+1)$.)

This is the bias-variance trade-off the lecture describes: you can sometimes buy a lower variance with a little bias. Be careful with the lesson, though. The divisor $n-1$ is the standard choice because unbiasedness is a convenient, interpretable property when you must average estimates across many experiments (Section 3.6), not because it minimizes risk.

## 3.9 Estimating $p(1-p)$: a consistent, biased estimator and its repair

Problem 1 of Problem Set 2 is a compact tour of the whole chapter, so we do it in full. Let $X_1, \dots, X_n$ be i.i.d. $\mathrm{Ber}(p)$ with $p \in (0, 1)$. The target is the *variance* $p(1-p)$ of one observation. This is a function of the parameter, so everything above applies to $\theta = g(p) = p(1-p)$.

**Step 1: the target.** $\mathrm{Var}(X_i) = \mathbb{E}[X_i^2] - \mathbb{E}[X_i]^2$. Since $X_i$ is 0 or 1, $X_i^2 = X_i$, so $\mathbb{E}[X_i^2] = p$ and $\mathrm{Var}(X_i) = p - p^2 = p(1-p)$.

**Step 2: the plug-in estimator is consistent.** Replace $p$ by $\bar X_n$: $\hat\sigma^2_n = \bar X_n(1 - \bar X_n)$. This is computable from data. By the law of large numbers $\bar X_n \to p$ in probability (and almost surely). The function $g(x) = x(1-x)$ is continuous, so by the continuous mapping theorem (Chapter 2) $g(\bar X_n) \to g(p) = p(1-p)$ in probability, and almost surely too. So $\bar X_n(1 - \bar X_n)$ is consistent (weakly and strongly).

**Step 3: its bias.** Expand: $\bar X_n(1 - \bar X_n) = \bar X_n - \bar X_n^2$. We know $\mathbb{E}[\bar X_n] = p$. For the square, use $\mathbb{E}[\bar X_n^2] = \mathrm{Var}(\bar X_n) + (\mathbb{E}\bar X_n)^2 = \frac{p(1-p)}{n} + p^2$. Therefore

$$
\mathbb{E}\big[\bar X_n(1 - \bar X_n)\big] = p - p^2 - \frac{p(1-p)}{n} = p(1-p)\Big(1 - \frac1n\Big),
$$

and the bias is

$$
\mathrm{bias} = p(1-p)\Big(1 - \frac1n\Big) - p(1-p) = -\frac{p(1-p)}{n} .
$$

The estimator underestimates, by a fraction $1/n$ of the target, and the bias tends to 0 with $n$: consistent but biased. The reason is the same as for $S_n$ in the Gaussian case. (In fact, since $X_i^2 = X_i$ for Bernoulli data, $\sum (X_i - \bar X_n)^2 = n\bar X_n - n\bar X_n^2 = n\bar X_n(1 - \bar X_n)$, so $\bar X_n(1 - \bar X_n)$ *is* the divisor-$n$ variance $S_n$ of the previous section.)

**Step 4: the repair.** Since $\mathbb{E}[\bar X_n(1 - \bar X_n)] = \frac{n-1}{n}p(1-p)$, multiply by the constant $\frac{n}{n-1}$:

$$
\widehat{v}_n = \frac{n}{n-1}\,\bar X_n(1 - \bar X_n), \qquad \mathbb{E}[\widehat v_n] = p(1-p) ,
$$

which is unbiased (for $n \ge 2$; with a single observation the quantity $X_1(1 - X_1)$ is always 0, and no unbiased estimator of $p(1-p)$ exists from one Bernoulli trial: any function $t(X_1)$ has expectation $t(0)(1-p) + t(1)p$, a polynomial of degree at most 1 in $p$, which cannot equal the degree-2 polynomial $p - p^2$ for every $p \in (0, 1)$). It is still consistent, since $n/(n-1) \to 1$. It equals the sample variance with divisor $n - 1$.

> **Worked example 3.10: checking the bias by listing every outcome**
>
> Take $n = 5$ and $p = 0.3$, so $p(1-p) = 0.21$. The sum $K = \sum X_i$ is $\mathrm{Bin}(5, 0.3)$, and $\bar X_5 = K/5$. The values of $\bar X_5(1-\bar X_5)$ for $K = 0, \dots, 5$ are $0,\ 0.16,\ 0.24,\ 0.24,\ 0.16,\ 0$, with probabilities $0.16807,\ 0.36015,\ 0.30870,\ 0.13230,\ 0.02835,\ 0.00243$.
>
> $\mathbb{E}\big[\bar X_5(1-\bar X_5)\big] = 0.16(0.36015) + 0.24(0.30870) + 0.24(0.13230) + 0.16(0.02835) = 0.168$.
>
> The formula predicts $0.21 \cdot (1 - 1/5) = 0.168$ and a bias of $-0.21/5 = -0.042$. They agree. The repaired estimator has mean $\frac54 \cdot 0.168 = 0.21$, exactly the target.

## 3.10 Comparing estimators: why unbiasedness is not enough

### No estimator wins everywhere

The risk $R(\hat\theta_n, \theta)$ depends on $\theta$, which we do not know. To compare two estimators we compare their risk *functions*. If $R(\hat\theta, \theta) \le R(\hat\theta', \theta)$ for all $\theta \in \Theta$ (with strict inequality for some), then $\hat\theta'$ can be discarded. This is the case for A against C in Worked example 3.6: $p(1-p)/n \le p(1-p)$ for every $p$, so the single observation is out. But the comparison of A with the constant B is not like that. Their risks are, for $n$ observations,

$$
R(\bar X_n, p) = \frac{p(1-p)}{n}, \qquad R(1/2, p) = \Big(p - \frac12\Big)^2 .
$$

Write $u = p - 1/2$, so that $p(1-p) = \frac14 - u^2$. Then the risks are equal when $\frac{1/4 - u^2}{n} = u^2$, that is $u^2\big(1 + \frac1n\big) = \frac{1}{4n}$, so $u^2 = \frac{1}{4(n+1)}$ and

$$
\Big|p - \frac12\Big| = \frac{1}{2\sqrt{n+1}} .
$$

> **Worked example 3.11: when is "just guess 1/2" better?**
>
> For $n = 25$ the crossing is at $|p - 0.5| = 1/(2\sqrt{26}) \approx 0.0981$, that is $p \approx 0.4019$ and $p \approx 0.5981$. For $p$ between about $0.402$ and $0.598$ the constant guess has the smaller risk, and outside this window the sample mean wins. For $n = 100$ the window shrinks to $0.5 \pm 0.0497$, and as $n \to \infty$ it shrinks to the single point $p = 1/2$.
>
> This explains the lecturer's remark about elections: if you are *sure* the race is close to even, a guess of $1/2$ is free and nearly as good. But the guess has no way to learn: its risk at $p = 0.7$ is $0.04$ for every $n$, while the sample mean's risk $0.21/n$ is $0.0084$ for $n = 25$ and goes to 0.

Figure f3-3 plots the risk of each estimator as a function of the true $p$.

<!-- visual:f3-3 -->

The horizontal axis is the unknown true parameter $p$; the vertical axis is the quadratic risk. The sample mean's risk is the arch $p(1-p)/n$, tallest at $p = 1/2$ and zero at the ends (when $p$ is near 0 or 1 the data are almost constant, so the estimate fluctuates little). The constant guess is the parabola $(p - 1/2)^2$ with its zero at $1/2$. The curves cross at the two points computed above. Notice where each curve is the lower one.

### A biased estimator of $p$ that is better than the sample mean on a whole range

Let us add a fourth candidate: $\hat p^{\,L} = \dfrac{n\bar X_n + 1}{n + 2} = \dfrac{\text{number of successes} + 1}{n + 2}$, which pretends there was one extra success and one extra failure (it is sometimes called the Laplace estimator; Chapter 13 will derive it from a Bayesian argument). Its bias and variance:

$$
\mathbb{E}[\hat p^{\,L}] = \frac{np + 1}{n+2}, \quad \mathrm{bias} = \frac{np + 1 - np - 2p}{n+2} = \frac{1 - 2p}{n+2}, \quad \mathrm{Var}(\hat p^{\,L}) = \frac{n^2}{(n+2)^2}\cdot\frac{p(1-p)}{n} = \frac{n\,p(1-p)}{(n+2)^2} .
$$

Its risk is $\frac{(1-2p)^2 + n\,p(1-p)}{(n+2)^2}$.

> **Worked example 3.12: the Laplace estimator against the sample mean, $n = 10$**
>
> | True $p$ | Risk of $\bar X_{10}$ | Risk of $\hat p^{\,L}$ |
> |---|---|---|
> | $0.05$ | $0.00475$ | $0.00892$ |
> | $0.30$ | $0.02100$ | $0.01569$ |
> | $0.50$ | $0.02500$ | $0.01736$ |
>
> The sample mean is unbiased and the Laplace estimator is not (at $p = 0.3$ its bias is $0.4/12 \approx 0.033$), yet in the middle of the range the *biased* estimator has the lower risk, by about $30\%$ at $p = 0.5$. Near $p = 0$ it is the other way round: the pull towards $1/2$ hurts when the truth is at the edge. No ordering holds for all $p$.

Three conclusions summarize what the lecture means by "unbiasedness is not enough":

1. **Unbiasedness does not select a unique estimator.** $X_1$ and $\bar X_n$ are both unbiased; so is $(X_1 + X_n)/2$ and so is any weighted average of the $X_i$ with weights adding to 1. The variance is what separates them: among these, the equal weights $1/n$ minimize the variance, at $p(1-p)/n$ (Exercise 3.8).
2. **A biased estimator can be better.** The doubled mean versus the maximum (Example 3.8), the divisor-$(n+1)$ variance (Example 3.9), and the Laplace estimator (Example 3.12) all trade a little bias for a bigger reduction in variance.
3. **Risk is a function, so "best" is relative to what you believe about $\theta$.** Without prior knowledge about the parameter, a comparison must look at the whole risk function. This is the reason the course will, in later chapters, restrict to estimators with good *asymptotic* behaviour and then to the maximum likelihood estimator.

The lecturer also points out a broader pattern: the bias-variance trade-off is mostly a feature of problems with many parameters (averaging across coordinates reduces variance but introduces bias), and it is the central issue of nonparametric estimation (Chapter 12). In this course, with one-dimensional parameters, it is mild; the examples above are chosen to make it visible.

## 3.11 Asymptotic normality: the shape of the error

Bias and risk describe the *size* of the error at a fixed $n$. We would also like to know its *shape*, so that we can say things like "the true value lies within $\pm 0.05$ with probability $95\%$". The central limit theorem (Chapter 2) supplies the shape for averages, and the definition below packages it for estimators.

> **Definition 3.7 (asymptotic normality)**
>
> An estimator $\hat\theta_n$ of $\theta \in \mathbb{R}$ is **asymptotically normal** with **asymptotic variance** $v(\theta) > 0$ if
>
> $\sqrt{n}\,\big(\hat\theta_n - \theta\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}\big(0, v(\theta)\big) \quad \text{under } \mathbb{P}_\theta$,
>
> where $\xrightarrow{(d)}$ is convergence in distribution.

In words, for large $n$ the error $\hat\theta_n - \theta$ behaves like a centred Gaussian with variance $v(\theta)/n$. The factor $\sqrt n$ is the scale at which the error is neither collapsing to zero nor exploding. (We require $v(\theta) > 0$: a "Gaussian with variance 0" is the point mass at 0, and a limit of that kind says only that $\sqrt n$ was the wrong scale.) Asymptotic normality implies weak consistency. Indeed $\hat\theta_n - \theta = \frac{1}{\sqrt n}\cdot\sqrt n(\hat\theta_n - \theta)$ is the product of a deterministic sequence tending to 0 and a sequence converging in distribution, so by Slutsky's lemma (Chapter 2) it converges in distribution to the constant 0, and convergence in distribution to a constant is the same as convergence in probability to it. The quantity $v(\theta)/n$ is the approximation to the variance. It is an approximation: the exact variance may be different or may not even exist.

**Examples.** The CLT states exactly that $\bar X_n$ is asymptotically normal for the mean, with $v = \mathrm{Var}(X)$. For the Bernoulli model $v(p) = p(1-p)$, which coincides with $n\cdot\mathrm{Var}(\bar X_n)$ (here, exactly). For the Poisson model $v(\lambda) = \lambda$. For the plug-in variance estimator, the delta method of Chapter 2 says that if $\sqrt n(\bar X_n - p) \to \mathcal{N}(0, p(1-p))$ and $g$ is differentiable at $p$, then $\sqrt{n}\,(g(\bar X_n) - g(p)) \to \mathcal{N}\big(0, g'(p)^2\,p(1-p)\big)$. With $g(x) = x(1-x)$ we have $g'(p) = 1 - 2p$, so

$$
\sqrt n\Big(\bar X_n(1 - \bar X_n) - p(1-p)\Big) \xrightarrow{(d)} \mathcal{N}\big(0, (1-2p)^2\,p(1-p)\big) .
$$

At $p = 0.3$ the asymptotic variance is $0.4^2 \cdot 0.21 = 0.0336$. So for every $p \ne 1/2$ the plug-in estimator is asymptotically normal with $v(p) = (1-2p)^2\,p(1-p)$. At $p = 1/2$ the formula gives $v = 0$. The displayed convergence is still true there, but the limit is the point mass at 0, so the delta method has run out of information: the error is of smaller order than $1/\sqrt n$, and the estimator is not asymptotically normal in the sense of Definition 3.7. The right scale is $n$. Since $x(1-x) = \frac14 - (x - \frac12)^2$, at $p = 1/2$ we have exactly $n\big(\bar X_n(1 - \bar X_n) - \frac14\big) = -\big(\sqrt n(\bar X_n - \frac12)\big)^2$, and since $\sqrt n(\bar X_n - \frac12) \to \mathcal{N}(0, \frac14)$ this converges in distribution to $-\frac14 Z^2$ with $Z \sim \mathcal{N}(0, 1)$, a limit that is not Gaussian.

**Not every estimator is asymptotically normal at the $\sqrt{n}$ scale.** The sample maximum of the uniform model is a counterexample. From $\mathbb{P}(M_n \le m) = (m/\theta)^n$ we get, for $t > 0$ and $n \ge t$,

$$
\mathbb{P}\Big(n\big(1 - M_n/\theta\big) > t\Big) = \mathbb{P}\Big(M_n < \theta\big(1 - \tfrac{t}{n}\big)\Big) = \Big(1 - \frac tn\Big)^n \xrightarrow[n \to \infty]{} e^{-t} .
$$

So $n(1 - M_n/\theta)$ converges in distribution to the exponential law with rate 1: the error $\theta - M_n$ is of order $1/n$ (not $1/\sqrt n$), and after rescaling by $n$ it has an *exponential* limit, not a Gaussian one. At the $\sqrt n$ scale nothing Gaussian survives: $\sqrt n(M_n - \theta) = -\frac{\theta}{\sqrt n}\cdot n(1 - M_n/\theta)$ is again a vanishing constant times a sequence converging in distribution, so by Slutsky's lemma it converges to the point mass at 0, and no limit $\mathcal{N}(0, v)$ with $v > 0$ is possible. This is consistent with Example 3.8: the risk of $M_n$ is of order $1/n^2$, against the order $1/n$ typical of averages. Chapter 4 uses this exact distribution to build a confidence interval for $\theta$ in Problem Set 2, Problem 4.

*A note on sources.* In the provided lecture material the introduction to estimators in Lecture 2 states consistency, bias and risk; asymptotic normality is defined and used in the lectures that follow (confidence intervals, delta method, maximum likelihood) and in Problem Set 4, always in the form $\sqrt n(\hat\theta_n - \theta) \to \mathcal{N}(0, \text{variance})$ of Definition 3.7. We therefore state the definition here, ahead of its first use, with examples proved from Chapter 2 tools, and develop its consequences in Chapters 4 and 6.

## 3.12 Exercises

1. **(Concept)** (a) How many free parameters does an unrestricted probability distribution on $\{0, 1, 2, 3, 4, 5, \ge 6\}$ have? (b) How many does a Poisson model have? (c) Why can a one-parameter model be learned from 40 observations when the larger one cannot? (d) What do we give up in exchange?
2. **(Computation)** (Adapted from Problem Set 2, Problem 2, items 1 to 4.) For each experiment, write the statistical model $(E, (\mathbb{P}_\theta)_{\theta \in \Theta})$ and prove that the parameter is identified. (i) $n$ i.i.d. Poisson variables with unknown parameter $\lambda$. (ii) $n$ i.i.d. exponential variables with rate $\lambda$, known to satisfy $\lambda \le 10$. (iii) $n$ i.i.d. uniform variables on $[0, \theta]$. (iv) $n$ i.i.d. Gaussian variables with unknown $\mu$ and $\sigma^2$.
3. **(Computation)** (Adapted from Problem Set 2, Problem 2, items 7 and 8.) (a) In a sample of $n = 200$ randomly chosen commuters, 70 say their commute is at least 20 minutes. Use the model of Worked example 3.3 to estimate $\lambda$ (per minute) and the mean commute time. (b) Of 67 machines, 23 are still running at $T = 500$ days. Use the censored model of Worked example 3.3 to estimate $\lambda$ and the mean lifetime. (c) What goes wrong if no machine is still running?
4. **(Concept)** In the model of $n$ i.i.d. $\mathcal{N}(\mu, \sigma^2)$ variables with *both* parameters unknown, say for each quantity whether it is a statistic and whether it is an estimator of $\mu$: (a) $\bar X_n$; (b) $(X_1 + X_2)/2$; (c) $\bar X_n/\sigma$; (d) $\sqrt n(\bar X_n - \mu)/\sigma$; (e) the constant $3$; (f) $\max_i X_i - \min_i X_i$.
5. **(Proof)** (a) Show that in the model $\big(\mathbb{R}, (\mathcal{N}(\theta^2, 1))_{\theta \in \mathbb{R}}\big)$ the parameter is not identified. (b) Show that it is identified if $\Theta = (0, \infty)$. (c) Let $X_i \sim \mathrm{Poiss}(\lambda_1 + \lambda_2)$ with $(\lambda_1, \lambda_2) \in (0, \infty)^2$; which function of $(\lambda_1, \lambda_2)$ is identified?
6. **(Proof)** (a) Show that $X_1$ is not a consistent estimator of $p$ in the Bernoulli model: find, for $p = 0.3$ and $\varepsilon = 0.25$, the exact value of $\mathbb{P}(|X_1 - p| > \varepsilon)$. (b) Use Theorem 3.1 to find a sample size $n$ for which $\mathbb{P}(|\bar X_n - p| > 0.05) \le 0.05$ for *every* $p \in (0, 1)$.
7. **(Computation)** Let $n = 4$ and $p = 1/2$. List every possible value of $\bar X_4(1 - \bar X_4)$ with its probability, compute its exact expectation, and compare with the formula of Section 3.9. Then compute the expectation of the unbiased version.
8. **(Proof)** Let $X_1, \dots, X_n$ be i.i.d. with mean $\mu$ and variance $\sigma^2$, and let $\hat\mu = \sum_i w_i X_i$ with fixed weights $w_i$. (a) Show that $\hat\mu$ is unbiased for every distribution iff $\sum w_i = 1$. (b) For such weights, find the variance. (c) Prove that $\sum w_i^2 \ge 1/n$ with equality iff all $w_i = 1/n$. (d) For $n = 4$ and weights $(0.4, 0.3, 0.2, 0.1)$, compare the variance with that of $\bar X_4$.
9. **(Proof)** Let $X_i$ be i.i.d. $\mathrm{Poiss}(\lambda)$ and $T = \frac{1}{n+1}\sum_i X_i$. Compute the bias, the variance and the risk of $T$, and find exactly for which $\lambda$ the estimator $T$ has smaller risk than $\bar X_n$. Evaluate for $n = 20$ at $\lambda = 0.5$ and $\lambda = 3$.
10. **(Proof)** (Exponential rate.) Let $X_i$ be i.i.d. exponential with rate $\lambda$, $S = \sum X_i$, and $n \ge 3$. For $T_c = c/S$ (a constant $c > 0$): (a) show $\mathbb{E}[1/S^2] = \lambda^2/((n-1)(n-2))$; (b) compute the bias, variance and risk of $T_c$; (c) evaluate for $1/\bar X_n$ ($c = n$) and the unbiased estimator ($c = n - 1$) at $n = 10$; (d) find the $c$ that minimizes the risk and its value.
11. **(Computation)** (Uniform.) For $M_n = \max_i X_i$ with $X_i$ i.i.d. uniform on $[0, \theta]$, find the multiple $cM_n$ with the smallest risk, and its risk. Evaluate at $n = 10$, $\theta = 1$ and compare with the three estimators of Worked example 3.8.
12. **(Computation)** (Gaussian variance.) For $n = 20$ and $\sigma^2 = 4$, compute the risk of the divisor-$n$, divisor-$(n-1)$ and divisor-$(n+1)$ estimators of $\sigma^2$. Which is best, and by how much does the unbiased one lose?
13. **(Application)** A pollster samples $n = 100$ voters. (a) For which true $p$ is the constant guess $1/2$ better than $\bar X_{100}$? (b) Compare the risks at $p = 0.52$ and at $p = 0.60$. (c) What does this say about when it is sensible to use the constant?
14. **(Computation)** (Poisson, delta method.) $X_i$ i.i.d. $\mathrm{Poiss}(\lambda)$, and we want $e^{-\lambda} = \mathbb{P}(X = 0)$. Take $\hat q_n = e^{-\bar X_n}$. (a) Show it is consistent. (b) Find the asymptotic variance. (c) For $\lambda = 2$ and $n = 100$, give the approximate standard deviation. (d) Compute the exact expectation of $\hat q_n$, using the fact that $\mathbb{E}[e^{-tS}] = \exp\big(n\lambda(e^{-t} - 1)\big)$ for $S \sim \mathrm{Poiss}(n\lambda)$, with $t = 1/n$, and give the bias at $n = 100$, $\lambda = 2$.
15. **(Concept)** True or false, with a reason or counterexample: (a) an unbiased estimator is consistent; (b) a consistent estimator is unbiased; (c) if the quadratic risk tends to 0 the estimator is consistent; (d) the variance of an estimator never exceeds its risk; (e) a biased estimator can have smaller risk than a given unbiased one.
16. **(Computation)** For $n = 10$, find exactly the values of $p$ for which the Laplace estimator $\hat p^{\,L} = (n\bar X_n + 1)/(n+2)$ has a smaller risk than $\bar X_n$.
17. **(Application)** Use the siblings tally of Section 3.1. (a) Compute the sample variance (divisor $n$) and compare it with the sample mean. (b) Why does this support, or not, the Poisson model? (c) Compute the Poisson$(1.2)$ expected counts for 0, 1, 2, 3, 4 and "5 or more" and the observed minus expected differences.

### Solutions

> **Solution 3.1**
>
> (a) Seven categories, so seven probabilities; they add up to 1, so any one of them is determined by the other six: $6$ free parameters. (b) One, $\lambda$.
>
> (c) With 40 observations, each of the seven probabilities is estimated from only a handful of counts; some categories may be empty or have one student. The Poisson model uses *all* 40 observations to pin down the single number $\lambda$, through their average, so its precision is far better: the risk is $\lambda/n$.
>
> (d) We give up robustness: if the data are not Poisson (for example over-dispersed), the one-parameter model cannot represent the truth, and the guarantees do not apply. The model is a hypothesis, to be checked (Chapter 10).

> **Solution 3.2**
>
> (i) $\big(\mathbb{N}, (\mathrm{Poiss}(\lambda))_{\lambda > 0}\big)$. If $\mathrm{Poiss}(\lambda) = \mathrm{Poiss}(\lambda')$ then the probabilities of $\{0\}$ agree: $e^{-\lambda} = e^{-\lambda'}$, so $\lambda = \lambda'$ since $\exp$ is injective. Identified.
>
> (ii) $\big((0, \infty), (\mathrm{Exp}(\lambda))_{\lambda \in (0, 10]}\big)$. If the laws are equal, then $\mathbb{P}(X > 1) = e^{-\lambda} = e^{-\lambda'}$, so $\lambda = \lambda'$. Restricting $\Theta$ to $(0, 10]$ keeps injectivity. Identified.
>
> (iii) $\big([0, \infty), (U[0, \theta])_{\theta > 0}\big)$. If $U[0, \theta] = U[0, \theta']$ then, say, $\theta < \theta'$ would give $\mathbb{P}(X > \theta) = 0$ under the first law and $1 - \theta/\theta' > 0$ under the second: contradiction. So $\theta = \theta'$. Identified.
>
> (iv) $\big(\mathbb{R}, (\mathcal{N}(\mu, \sigma^2))_{(\mu, \sigma^2) \in \mathbb{R} \times (0, \infty)}\big)$. Equal laws have equal means and equal variances, so $(\mu, \sigma^2) = (\mu', \sigma'^2)$. Identified.

> **Solution 3.3**
>
> (a) Here $p = e^{-20\lambda}$ is estimated by the proportion $\hat p = 70/200 = 0.35$. Solving $\hat p = e^{-20\hat\lambda}$ gives $\hat\lambda = -\ln(0.35)/20 = 1.0498/20 \approx 0.0525$ per minute, and the mean commute is $1/\hat\lambda \approx 19.05$ minutes. This is consistent: $\hat p \to p$ and $\lambda = -\ln(p)/20$ is a continuous function of $p \in (0, 1)$.
>
> (b) The mass of the censored point is $e^{-500\lambda}$, estimated by $23/67 \approx 0.3433$. So $\hat\lambda = \ln(67/23)/500 = 1.0692/500 \approx 0.002138$ per day, and the mean lifetime is $1/\hat\lambda \approx 467.6$ days.
>
> (c) If no machine is running the estimated mass is 0, and $\ln(67/0)$ is infinite: the estimate does not exist. The same happens in (a) if no one commutes 20 minutes or more. In that case the data reveal only that $\lambda$ is large, and a different estimator (or more data) is needed.

> **Solution 3.4**
>
> (a) Statistic and estimator of $\mu$. (b) Statistic and estimator of $\mu$ (and unbiased). (c) Not a statistic: it contains the unknown $\sigma$. (d) Not a statistic: it contains $\mu$ and $\sigma$ (its law, $\mathcal{N}(0, 1)$, does not depend on them, which is why it will be useful in Chapter 9). (e) Statistic and estimator, if a poor one: no dependence on the data. (f) A statistic (the range) and formally an estimator of $\mu$, but a useless one: it is unchanged when every observation is shifted by the same amount, so its law does not depend on $\mu$ at all and it carries no information about $\mu$.

> **Solution 3.5**
>
> (a) For $\theta = 2$ and $\theta' = -2$ the laws are both $\mathcal{N}(4, 1)$ but $\theta \ne \theta'$. Not identified: the model cannot distinguish the sign.
>
> (b) If $\theta, \theta' > 0$ and the laws are equal, the means agree: $\theta^2 = \theta'^2$, so $(\theta - \theta')(\theta + \theta') = 0$ and $\theta + \theta' > 0$ gives $\theta = \theta'$. Identified.
>
> (c) The law of each $X_i$ depends on $(\lambda_1, \lambda_2)$ only through $\lambda_1 + \lambda_2$ (for example $(1, 2)$ and $(2, 1)$ give $\mathrm{Poiss}(3)$), and $\lambda_1 + \lambda_2$ is identified (as in Solution 3.2 (i)). Hence a function $h(\lambda_1, \lambda_2)$ is identified exactly when it depends on $(\lambda_1, \lambda_2)$ only through the sum; in particular neither $\lambda_1$ nor $\lambda_2$ alone is identified.

> **Solution 3.6**
>
> (a) $X_1 = 0$ (probability $0.7$) gives $|0 - 0.3| = 0.3 > 0.25$; $X_1 = 1$ (probability $0.3$) gives $0.7 > 0.25$. So $\mathbb{P}(|X_1 - p| > 0.25) = 0.7 + 0.3 = 1$ for every $n$; it does not tend to 0, so $X_1$ is not consistent.
>
> (b) By Markov (Theorem 3.1), $\mathbb{P}(|\bar X_n - p| > \varepsilon) \le \frac{p(1-p)}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}$, since $p(1-p) \le 1/4$ (the maximum of the parabola, at $p = 1/2$). With $\varepsilon = 0.05$ we need $\frac{1}{4n \cdot 0.0025} = \frac{100}{n} \le 0.05$, i.e. $n \ge 2000$. Check: $n = 2000$ gives $100/2000 = 0.05$. ✓ (The CLT would suggest that far fewer observations suffice: this bound is conservative, as in Worked example 3.5.)

> **Solution 3.7**
>
> $K = \sum X_i \sim \mathrm{Bin}(4, 1/2)$ has probabilities $1/16, 4/16, 6/16, 4/16, 1/16$ for $K = 0, \dots, 4$. The values of $\bar X_4(1 - \bar X_4) = \frac K4\big(1 - \frac K4\big)$ are $0,\ \frac{3}{16},\ \frac{1}{4},\ \frac{3}{16},\ 0$. So
>
> $\mathbb{E} = \frac{4}{16}\cdot\frac{3}{16} + \frac{6}{16}\cdot\frac14 + \frac{4}{16}\cdot\frac{3}{16} = \frac{12 + 24 + 12}{256} = \frac{48}{256} = \frac{3}{16} = 0.1875$.
>
> The formula gives $p(1-p)(1 - 1/n) = \frac14\cdot\frac34 = \frac{3}{16}$. ✓ The unbiased version has expectation $\frac43 \cdot \frac{3}{16} = \frac14 = p(1-p)$. ✓

> **Solution 3.8**
>
> (a) $\mathbb{E}[\hat\mu] = \sum w_i\mu = \mu\sum w_i$, equal to $\mu$ for all $\mu$ iff $\sum w_i = 1$. (b) By independence, $\mathrm{Var}(\hat\mu) = \sum w_i^2\sigma^2$. (c) Expand $\sum(w_i - 1/n)^2 = \sum w_i^2 - \frac2n\sum w_i + n\cdot\frac{1}{n^2} = \sum w_i^2 - \frac2n + \frac1n = \sum w_i^2 - \frac1n$. A sum of squares is $\ge 0$, so $\sum w_i^2 \ge 1/n$, with equality iff every $w_i = 1/n$. (d) $0.16 + 0.09 + 0.04 + 0.01 = 0.30$, so the variance is $0.30\sigma^2$ against $0.25\sigma^2$ for $\bar X_4$: the weighted average is $20\%$ worse. For Bernoulli at $p = 1/2$ ($\sigma^2 = 1/4$) this is $0.075$ against $0.0625$.

> **Solution 3.9**
>
> $S = \sum X_i \sim \mathrm{Poiss}(n\lambda)$ (a sum of independent Poissons), so $\mathbb{E}[S] = \mathrm{Var}(S) = n\lambda$. Then $T = S/(n+1)$ has bias $\frac{n\lambda}{n+1} - \lambda = -\frac{\lambda}{n+1}$ and variance $\frac{n\lambda}{(n+1)^2}$, so the risk is $\frac{\lambda^2 + n\lambda}{(n+1)^2}$.
>
> $T$ beats $\bar X_n$ (risk $\lambda/n$) iff $\frac{\lambda(\lambda + n)}{(n+1)^2} < \frac\lambda n$. Divide by $\lambda > 0$ and multiply by $n(n+1)^2$: $n(\lambda + n) < (n+1)^2$, i.e. $n\lambda < 2n + 1$, i.e. $\lambda < 2 + \frac1n$.
>
> For $n = 20$ the threshold is $2.05$. At $\lambda = 0.5$: risk of $T$ $= (0.25 + 10)/441 \approx 0.02324 < 0.025$. At $\lambda = 3$: $(9 + 60)/441 \approx 0.15646 > 0.15$. ✓

> **Solution 3.10**
>
> (a) $\mathbb{E}[1/S^2] = \int_0^\infty s^{-2}\frac{\lambda^n s^{n-1}e^{-\lambda s}}{(n-1)!}\,ds = \frac{\lambda^n}{(n-1)!}\cdot\frac{(n-3)!}{\lambda^{n-2}} = \frac{\lambda^2}{(n-1)(n-2)}$ (for $n \ge 3$).
>
> (b) From $\mathbb{E}[1/S] = \lambda/(n-1)$: $\mathbb{E}[T_c] = c\lambda/(n-1)$, so the bias is $\lambda\big(\frac{c}{n-1} - 1\big) = \lambda\frac{c - (n-1)}{n-1}$. The variance is $c^2\big(\mathbb{E}[S^{-2}] - \mathbb{E}[S^{-1}]^2\big) = c^2\lambda^2\Big(\frac{1}{(n-1)(n-2)} - \frac{1}{(n-1)^2}\Big) = \frac{c^2\lambda^2}{(n-1)^2(n-2)}$, because $(n-1) - (n-2) = 1$. Risk:
>
> $R(T_c) = \frac{\lambda^2}{(n-1)^2}\Big[(c - (n-1))^2 + \frac{c^2}{n-2}\Big]$.
>
> (c) $c = n = 10$: $\frac{\lambda^2}{81}\big[1 + \frac{100}{8}\big] = \frac{13.5}{81}\lambda^2 = \frac16\lambda^2 \approx 0.1667\lambda^2$. $c = n - 1 = 9$: $\frac{\lambda^2}{81}\cdot\frac{81}{8} = \frac{\lambda^2}{8} = 0.125\lambda^2$.
>
> (d) Differentiate the bracket in $c$: $2(c - (n-1)) + \frac{2c}{n-2} = 0$ gives $c\cdot\frac{n-1}{n-2} = n - 1$, so $c = n - 2$. The bracket equals $1 + (n-2) = n - 1$, so the minimal risk is $\frac{\lambda^2}{n-1}$: for $n = 10$, $\lambda^2/9 \approx 0.1111\lambda^2$. The best estimator in this family is *biased downward* (its bias is $-\lambda/(n-1)$), and it beats the unbiased one ($0.125\lambda^2$) by $11\%$.

> **Solution 3.11**
>
> $\mathbb{E}[(cM - \theta)^2] = c^2\mathbb{E}[M^2] - 2c\theta\mathbb{E}[M] + \theta^2$. Setting the derivative in $c$ to zero: $c = \theta\mathbb{E}[M]/\mathbb{E}[M^2] = \frac{n\theta^2/(n+1)}{n\theta^2/(n+2)} = \frac{n+2}{n+1}$. Substituting back, the minimal value is $\theta^2 - \mathbb{E}[M]^2\theta^2/\mathbb{E}[M^2] = \theta^2\Big(1 - \frac{n^2/(n+1)^2}{n/(n+2)}\Big) = \theta^2\Big(1 - \frac{n(n+2)}{(n+1)^2}\Big) = \frac{\theta^2}{(n+1)^2}$. For $n = 10$, $\theta = 1$: $1/121 \approx 0.008264$, slightly below the unbiased $\tilde M_n$ ($1/120 \approx 0.008333$), well below $M_n$ ($0.01515$) and $2\bar X_n$ ($0.0333$).

> **Solution 3.12**
>
> Risks are $\sigma^4$ times: divisor $n$: $(2n-1)/n^2 = 39/400 = 0.0975$; divisor $n-1$: $2/(n-1) = 2/19 \approx 0.10526$; divisor $n+1$: $2/(n+1) = 2/21 \approx 0.09524$. With $\sigma^4 = 16$: $1.56$, $1.684$, $1.524$. The divisor-$(n+1)$ estimator is best; the unbiased one has a risk $1.684/1.524 \approx 1.105$ times as large, a $10.5\%$ loss, while the divisor-$n$ estimator is in between.

> **Solution 3.13**
>
> (a) The constant is better iff $|p - 1/2| < \frac{1}{2\sqrt{101}} \approx 0.04975$, i.e. $p \in (0.4502, 0.5498)$.
>
> (b) At $p = 0.52$: $R(\bar X) = 0.52 \cdot 0.48/100 = 0.002496$ and $R(1/2) = 0.02^2 = 0.0004$, so the constant is about $6$ times better. At $p = 0.60$: $R(\bar X) = 0.24/100 = 0.0024$ and $R(1/2) = 0.1^2 = 0.01$, so the sample mean is about $4$ times better.
>
> (c) The constant guess only pays if you are sure, before seeing any data, that $p$ is inside a narrow window around $1/2$ (here $\pm 0.05$). Outside it, the risk of the constant does not shrink with $n$, so with more data the sample mean eventually wins; the window gets narrower as $n$ grows.

> **Solution 3.14**
>
> (a) $\bar X_n \to \lambda$ (LLN) and $x \mapsto e^{-x}$ is continuous, so $e^{-\bar X_n} \to e^{-\lambda}$ in probability (continuous mapping).
>
> (b) CLT: $\sqrt n(\bar X_n - \lambda) \to \mathcal{N}(0, \lambda)$. With $g(x) = e^{-x}$, $g'(\lambda) = -e^{-\lambda}$, so the asymptotic variance is $g'(\lambda)^2\lambda = \lambda e^{-2\lambda}$.
>
> (c) $\lambda e^{-2\lambda} = 2e^{-4} \approx 0.03663$; divided by $n = 100$ and square-rooted: $\sqrt{0.0003663} \approx 0.01914$, for a target $e^{-2} \approx 0.13534$.
>
> (d) $S = n\bar X_n \sim \mathrm{Poiss}(n\lambda)$ and $\mathbb{E}[e^{-S/n}] = \exp\big(n\lambda(e^{-1/n} - 1)\big)$. For $n = 100$, $\lambda = 2$: $200\,(e^{-0.01} - 1) = 200(-0.0099502) = -1.99003$, so $\mathbb{E} \approx e^{-1.99003} \approx 0.13669$, and the bias is $\approx +0.00136$ (about $1\%$ of the target; positive, as Jensen's inequality predicts for the convex function $e^{-x}$). The bias is much smaller than the standard deviation $0.019$, so at $n = 100$ the error is dominated by fluctuation, not by bias.

> **Solution 3.15**
>
> (a) False. $X_1$ is unbiased and not consistent (Solution 3.6). (b) False. $1/\bar X_n$ in the exponential model, or $\bar X_n(1 - \bar X_n)$ in the Bernoulli model, are consistent and biased. (c) True: Theorem 3.1. (d) True: risk $= \mathrm{bias}^2 + \mathrm{Var} \ge \mathrm{Var}$. (e) True: for $n = 10$, $\theta = 1$ the biased $M_n$ has risk $0.0152$, below that of the unbiased $2\bar X_n$ ($0.0333$).

> **Solution 3.16**
>
> With $q = p(1-p)$ we have $(1 - 2p)^2 = 1 - 4q$. The risk of $\hat p^{\,L}$ at $n = 10$ is $\frac{(1 - 4q) + 10q}{144} = \frac{1 + 6q}{144}$, and that of $\bar X_{10}$ is $q/10$. The Laplace estimator wins iff $\frac{1 + 6q}{144} < \frac{q}{10}$, i.e. $10 + 60q < 144q$, i.e. $q > \frac{10}{84} = \frac{5}{42} \approx 0.11905$. Solve $p(1-p) > 5/42$: the roots of $p^2 - p + 5/42 = 0$ are $p = \frac{1 \pm \sqrt{1 - 20/42}}{2} = \frac{1 \pm \sqrt{22/42}}{2} \approx \frac{1 \pm 0.72375}{2}$, that is $0.1381$ and $0.8619$. So $\hat p^{\,L}$ has the smaller risk for $p \in (0.138, 0.862)$ and the sample mean for $p$ outside (consistent with the table of Worked example 3.12: at $p = 0.05$ the sample mean wins).

> **Solution 3.17**
>
> (a) $\sum x_i^2 f_i = 0 + 15 + 40 + 27 + 16 = 98$, so the mean of squares is $98/40 = 2.45$ and the variance (divisor $n$) is $2.45 - 1.2^2 = 2.45 - 1.44 = 1.01$. The mean is $1.2$, so the variance-to-mean ratio is $1.01/1.2 \approx 0.84$.
>
> (b) A Poisson variable has mean equal to variance (ratio $1$). A ratio of $0.84$ from 40 observations is close enough to $1$ that it gives no warning against the Poisson model: with so small a sample, the sample variance itself fluctuates considerably. A ratio far above 1 would signal over-dispersion.
>
> (c) Probabilities: $0.3012,\ 0.3614,\ 0.2169,\ 0.0867,\ 0.0260$ and, for "5 or more", $1 - 0.99225 \approx 0.0077$. Expected counts ($\times 40$): $12.05,\ 14.46,\ 8.67,\ 3.47,\ 1.04,\ 0.31$. Observed minus expected: $-1.05,\ +0.54,\ +1.33,\ -0.47,\ -0.04,\ -0.31$. Every difference is about one student or less, which supports the model for these data; Chapter 10 turns this comparison into a formal test.

## 3.13 Summary

A **statistical model** $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$ states which distributions we consider; it is a hypothesis about the data, not a discovery from them. The parameter $\theta$ is **identified** if $\theta \mapsto \mathbb{P}_\theta$ is injective: otherwise no amount of data can separate two parameters, and one must reparametrize (the sign model identifies only $\mu/\sigma$). An **estimator** is a statistic that does not involve $\theta$, a recipe whose quality we judge over repeated samples.

Three yardsticks. **Consistency**: $\hat\theta_n \to \theta$ as $n \to \infty$ (in probability or almost surely); it is a promise about the limit only. **Bias**: $\mathbb{E}_\theta[\hat\theta_n] - \theta$, where the cloud of estimates is centred; it is not preserved by nonlinear transformations, and it does not capture the spread. **Quadratic risk**: $\mathbb{E}_\theta[(\hat\theta_n - \theta)^2] = \mathrm{bias}^2 + \mathrm{Var}$, the single number that accounts for both. If it tends to 0, the estimator is consistent.

- Sample mean: unbiased for the mean in every model, risk $\mathrm{Var}(X)/n$.
- Bernoulli: $\bar X_n$ has risk $p(1-p)/n$; the constant $1/2$ beats it only for $|p - 1/2| < 1/(2\sqrt{n+1})$.
- Exponential: $1/\bar X_n$ has bias $\lambda/(n-1)$; the best multiple of $1/S$ is biased.
- Uniform: the maximum is biased with risk $2\theta^2/((n+1)(n+2))$, of order $1/n^2$, beating the unbiased $2\bar X_n$ whose risk is of order $1/n$.
- Gaussian variance: divisors $n-1$, $n$, $n+1$ give risks $2\sigma^4/(n-1)$, $(2n-1)\sigma^4/n^2$, $2\sigma^4/(n+1)$.
- $p(1-p)$: $\bar X_n(1-\bar X_n)$ is consistent with bias $-p(1-p)/n$; multiply by $n/(n-1)$ for an unbiased estimator.
- Asymptotic normality, $\sqrt n(\hat\theta_n - \theta) \to \mathcal{N}(0, v(\theta))$, describes the shape of the error; the uniform maximum shows it can fail.

**Unbiasedness is a convenient property, not a goal.** When estimators are compared by risk, biased ones can win, and which one wins can depend on the unknown parameter. The next chapter turns the shape of the error into confidence intervals.

## Sources

- MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016 (Philippe Rigollet): [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).
- Lecture 2 slides, "Parametric Inference": statistical model, well-specified models, identification, statistic, estimator, consistency, bias and quadratic risk (primary).
- Lecture video transcripts on parametric inference (statistical models, identifiability with the Gaussian-sign example, estimators and consistency, bias and risk decomposition) and on bias, variance and quadratic risk with the three Bernoulli estimators and the definition of a confidence interval (primary).
- Problem Set 2: Problem 1 (biased and unbiased estimation of $p(1-p)$, Section 3.9 and Exercise 3.7) and Problem 2 (statistical models and identifiability, Worked example 3.3 and Exercises 3.2 and 3.3), adapted. Problem Set 4 (asymptotic normality of the sample mean and of transformations; used only for the topic, Section 3.11). The course provides no solutions; all solutions here are the author's own.
- Author-created material beyond the course: the siblings tally (invented data), the exponential, uniform, Gaussian and Poisson risk computations of Section 3.8 and Exercises 3.9 to 3.12, the Laplace estimator comparison (Worked example 3.12, Exercise 3.16), and the uniform-maximum limit in Section 3.11. The chi-square fact used for the Gaussian variance is cited from Chapter 9.
