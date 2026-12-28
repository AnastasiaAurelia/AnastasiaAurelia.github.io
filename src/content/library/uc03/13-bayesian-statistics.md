## 13.1 Can a statistician use what she already believes?

Suppose a pollster wants the proportion $p$ of women in a population. Everything in Chapters 3 to 12 treats $p$ as one fixed, unknown number. The data $X_1, \ldots, X_n$ (1 for a woman, 0 otherwise) are random; $p$ is not. We estimated it with the maximum likelihood estimator $\bar X_n$, built a confidence interval around it, and tested $H_0: p = 1/2$.

Now suppose the pollster knows something before looking at the sample. Perhaps she is "90% sure that $p$ is between 0.4 and 0.6, and 95% sure that it is between 0.3 and 0.8", to use the example of Lecture 17 of MIT 18.650. The frequentist machinery has no place to put that knowledge. If the sample is small, ignoring it wastes information. If she could write the belief as a probability distribution on $p$, she could ask the data to *update* it.

That is the Bayesian approach. It does three things.

1. It writes prior knowledge as a probability distribution on the parameter, the **prior**.
2. It uses the rules of conditional probability to turn the prior and the data into a new distribution, the **posterior**.
3. It reads every conclusion (a point estimate, an interval, a decision) off the posterior.

One sentence in the lecture notes deserves to be read twice: "In reality, the true parameter is not random!" The Bayesian statistician does not claim that nature draws $p$ from a bag. She models *her uncertainty* about $p$ as if it were random. The prior can be read as a genuine belief or as a bookkeeping device. The lecture notes use it in both ways, and so do we (Section 13.6 uses the prior as a pure tool for building estimators).

This chapter follows Lectures 17 and 18 and Problem Set 10. It builds the posterior (Sections 13.2 and 13.3), discusses what to do when you do not want to put in a belief (13.4 and 13.5), turns a posterior into estimators (13.6) and into regions (13.7), and finishes with a result that ties the Bayesian and frequentist halves of the course together: the ridge estimator of Chapter 12 *is* a posterior mean (13.8).

## 13.2 The prior, the likelihood and Bayes' formula

### The ingredients

Let $\Theta$ be the parameter space. A **prior distribution** is a probability distribution on $\Theta$ with density $\pi(\theta)$ (the Greek letter pi, not the number 3.14). Given $\theta$, the sample has a joint density $p_n(x_1, \ldots, x_n \mid \theta)$, the *likelihood* of Chapter 5, now read as a conditional density: "the density of the data **given** that the parameter equals $\theta$". Usually the observations are independent and identically distributed *conditionally on $\theta$*, so $p_n(x_1,\ldots,x_n\mid\theta) = \prod_i p(x_i \mid \theta)$.

Two random objects now exist together: $\theta \sim \pi$, and the data drawn from $p_n(\cdot \mid \theta)$. The **posterior distribution** is the conditional distribution of $\theta$ given the observed sample. Its density is written $\pi(\theta \mid X_1, \ldots, X_n)$.

### Bayes' formula

You have met Bayes' rule for events: $P(A \mid B) = P(B \mid A)\,P(A)/P(B)$. Here the role of $A$ is played by "the parameter equals $\theta$" and the role of $B$ by "the data equal what we saw". The result is the formula of Lecture 17:

$$
\pi(\theta \mid X_1, \ldots, X_n) \;\propto\; \pi(\theta)\, p_n(X_1, \ldots, X_n \mid \theta), \qquad \theta \in \Theta .
$$

The symbol $\propto$ reads "is proportional to": the two sides differ by a factor that does **not** depend on $\theta$. The missing factor is whatever makes the left side integrate to 1 over $\theta$, so that

$$
\pi(\theta \mid X_1, \ldots, X_n) = \frac{\pi(\theta)\, p_n(X_1, \ldots, X_n \mid \theta)}{\int_\Theta p_n(X_1, \ldots, X_n \mid t)\,\pi(t)\,dt} .
$$

(The notes write $d\pi(t)$ instead of $\pi(t)\,dt$ so that discrete priors are included; the integral becomes a sum.) The denominator is a single number once the data are fixed. It is the total weight of all parameter values, and dividing by it is the "renormalise so that probabilities sum to 1" step.

> **Key idea: posterior = prior times likelihood, renormalised**
>
> Multiply, for every candidate $\theta$, how plausible you found it before ($\pi(\theta)$) by how well it explains the data ($p_n(\text{data}\mid\theta)$), then rescale so the result is a probability distribution. A value of $\theta$ that the prior rules out (density 0) can never come back: the data cannot resurrect it.

Why is working "up to a constant" legal? Because a density is determined by its shape. In practice you write down the product, throw away every factor free of $\theta$, recognise the remaining shape as a known distribution, and the constant is then known. Almost every calculation in this chapter uses this trick.

### A complete example with three candidate values

To see the mechanism without any calculus, let a coin have bias $p \in \{0.3, 0.5, 0.7\}$ and let the prior be $\pi(0.3) = 0.25$, $\pi(0.5) = 0.5$, $\pi(0.7) = 0.25$ ("probably fair"). We toss it 10 times and see 7 heads and 3 tails. For a particular order of tosses, the likelihood is $p^7(1-p)^3$.

> **Worked example 13.1: a posterior on three points**
>
> Unnormalised weights (prior times likelihood):
>
> - $p = 0.3$: $0.25 \times 0.3^7 \times 0.7^3 = 0.25 \times 0.0002187 \times 0.343 = 0.00001875$.
> - $p = 0.5$: $0.5 \times 0.5^{10} = 0.5 \times 0.000976563 = 0.00048828$.
> - $p = 0.7$: $0.25 \times 0.7^7 \times 0.3^3 = 0.25 \times 0.0823543 \times 0.027 = 0.00055590$.
>
> The sum is $0.00106293$. Dividing, the posterior probabilities are $0.0176$, $0.4594$ and $0.5230$ (they add to 1).
>
> The prior said "fair" at 50% and "0.7" at 25%. Seven heads in ten tosses moved weight towards 0.7, which is now slightly the most probable value, while $p = 0.3$ has collapsed from 25% to under 2%. The posterior mean of $p$ is $0.0176(0.3) + 0.4594(0.5) + 0.5230(0.7) = 0.6011$.

Notice that the unnormalised weights were tiny numbers (about $10^{-4}$) and that only their ratios mattered.

### Updating in stages

An attractive property is that the order and grouping of the data do not matter.

> **Proposition 13.1 (sequential updating)**
>
> Suppose the observations are independent given $\theta$. Take the posterior after the first batch of data as the prior for the second batch. The result equals the posterior computed from all the data at once.

**Proof.** Let $D_1$ and $D_2$ be the two batches. The posterior after $D_1$ is $\pi(\theta \mid D_1) \propto \pi(\theta)\,p(D_1\mid\theta)$. Use it as the prior for $D_2$: the new posterior is proportional to $\pi(\theta \mid D_1)\,p(D_2\mid\theta) \propto \pi(\theta)\,p(D_1\mid\theta)\,p(D_2\mid\theta)$. By conditional independence, $p(D_1\mid\theta)\,p(D_2\mid\theta) = p(D_1, D_2\mid\theta)$, which is the likelihood of all the data. So the result is proportional to $\pi(\theta)\,p(D_1,D_2\mid\theta)$, and two densities that are proportional and both integrate to 1 are equal. ∎

Yesterday's posterior is today's prior. This is why Bayesian methods are natural for streams of data.

### What the frequentist and the Bayesian each do

| | Frequentist (Chapters 3 to 12) | Bayesian (this chapter) |
|---|---|---|
| The parameter | fixed but unknown | modelled as random, with distribution $\pi$ |
| The data | random, drawn from $\mathbb{P}_\theta$ | observed; random only before observation |
| Starting point | a statistical model | a model **and** a prior |
| Output | an estimator, an interval, a test | a whole distribution for $\theta$, the posterior |
| Probability statements are about | the data, over repeated samples | $\theta$, given the data we actually have |

The last row is the heart of the matter, and Section 13.7 makes it precise.

## 13.3 Conjugate priors

### The problem: the integral in the denominator

The formula of Section 13.2 is simple in principle. In practice the denominator $\int p_n(X\mid t)\pi(t)\,dt$ can be hard. A **conjugate prior** (for a given model) is a family of priors such that the posterior is *in the same family* with updated parameters. Then no integral has to be computed: you update the parameters. Lecture 17 says plainly that the Beta prior was chosen because it is convenient, and the same holds here.

### Beta prior and Bernoulli data

Let $p \sim \text{Beta}(a, b)$, which has density proportional to $p^{a-1}(1-p)^{b-1}$ on $(0,1)$ (here $a, b > 0$ are the *shape* parameters; the lecture takes $a = b$, written $\mathcal{B}(a,a)$, which is symmetric around 1/2). Given $p$, let $X_1,\ldots,X_n$ be i.i.d. Bernoulli($p$) and write $S = \sum_{i=1}^n X_i$ for the number of ones. The likelihood is $p^{S}(1-p)^{n-S}$. By Bayes' formula,

$$
\pi(p \mid X_1,\ldots,X_n) \;\propto\; p^{a-1}(1-p)^{b-1}\cdot p^{S}(1-p)^{n-S} = p^{a+S-1}(1-p)^{b+n-S-1} .
$$

Nothing in the product is a function of anything but $p$, and the shape on the right is exactly that of a Beta density with first parameter $a + S$ and second parameter $b + n - S$. We conclude:

> **Theorem 13.2 (Beta–Bernoulli conjugacy)**
>
> If $p \sim \text{Beta}(a,b)$ and, given $p$, the $X_i$ are i.i.d. Bernoulli($p$), then $p \mid X_1,\ldots,X_n \sim \text{Beta}(a + S,\; b + n - S)$ with $S = \sum_i X_i$.

Read it as bookkeeping: the prior behaves as though you had already seen $a$ successes and $b$ failures. The data add $S$ successes and $n - S$ failures. (The analogy "prior = imaginary earlier data" is helpful and also misleading: $a$ and $b$ need not be integers, and the imaginary data have not actually been observed.)

> **Worked example 13.2: a symmetric Beta prior**
>
> Take the prior $\text{Beta}(2,2)$ (the lecture's $\mathcal{B}(a,a)$ with $a = 2$), which has its mean at $1/2$ and puts little weight near 0 and 1. A sample of $n = 20$ has $S = 14$ ones. Then the posterior is $\text{Beta}(2 + 14,\, 2 + 20 - 14) = \text{Beta}(16, 8)$.
>
> Its mean is $16/(16+8) = 2/3 = 0.6667$. The maximum likelihood estimate is $\bar X_n = 14/20 = 0.7$. The posterior mean is a little closer to the prior mean $0.5$: the prior pulled the estimate towards the centre. Section 13.6 turns this into a formula.

The next figure shows the story of the example: the prior, the (rescaled) likelihood and the posterior as functions of $p$ for a smaller sample, so that the three curves are easy to tell apart.

<!-- visual:f13-1 -->

In the figure the posterior sits "between" the prior and the likelihood, and it is narrower than both. This is typical but not guaranteed: when the data sharply contradict a confident prior, the posterior can be wider than the prior (for instance, the prior Beta(1, 20) has standard deviation about 0.045, and after a single success the posterior Beta(2, 20) has about 0.060). As the sample grows the likelihood dominates and the posterior shrinks towards a spike at the data; Section 13.6 and the interactive there explore this.

### Gaussian prior and Gaussian data

The lecture also computes the Gaussian case. Let the observations be i.i.d. $\mathcal{N}(\theta, \sigma^2)$ given $\theta$, with $\sigma^2$ known, and put a prior $\theta \sim \mathcal{N}(\mu_0, \tau^2)$. Here $\mu_0$ is the prior centre and $\tau^2$ the prior variance (small $\tau^2$ means a confident prior). Up to constants independent of $\theta$,

$$
\pi(\theta \mid X) \;\propto\; \exp\!\Big(-\frac{(\theta-\mu_0)^2}{2\tau^2}\Big)\exp\!\Big(-\frac{1}{2\sigma^2}\sum_{i=1}^n (X_i - \theta)^2\Big).
$$

*Completing the square.* Expand $\sum_i (X_i-\theta)^2 = n\theta^2 - 2n\theta\bar X_n + \sum_i X_i^2$, and $(\theta-\mu_0)^2 = \theta^2 - 2\theta\mu_0 + \mu_0^2$. Terms without $\theta$ are constants. The exponent becomes

$$
-\frac12\Big[\theta^2\Big(\frac1{\tau^2}+\frac n{\sigma^2}\Big) - 2\theta\Big(\frac{\mu_0}{\tau^2}+\frac{n\bar X_n}{\sigma^2}\Big)\Big] + \text{const}.
$$

Write $P = 1/\tau^2 + n/\sigma^2$ (the **precision**, the reciprocal of a variance) and $Q = \mu_0/\tau^2 + n\bar X_n/\sigma^2$. Then the bracket is $P\theta^2 - 2Q\theta = P(\theta - Q/P)^2 - Q^2/P$, and the last term is again a constant. So the posterior is Gaussian:

$$
\theta \mid X \;\sim\; \mathcal{N}\Big(\frac{Q}{P},\; \frac1P\Big) = \mathcal{N}\Big(\frac{\mu_0/\tau^2 + n\bar X_n/\sigma^2}{1/\tau^2 + n/\sigma^2},\; \frac{1}{1/\tau^2 + n/\sigma^2}\Big).
$$

Interpretation: precisions add, and the posterior mean is a **precision-weighted average** of the prior mean $\mu_0$ (precision $1/\tau^2$) and the sample mean $\bar X_n$ (precision $n/\sigma^2$, which is the reciprocal of the variance of $\bar X_n$). The more reliable source gets more weight. The lecture's special case is $\sigma^2 = \tau^2 = 1$: then the posterior mean is $(\mu_0 + \sum_i X_i)/(n+1)$ and the variance is $1/(n+1)$, as if the prior were one extra observation equal to $\mu_0$.

> **Worked example 13.3: a prior mean worth a few observations**
>
> The measurement noise is $\sigma^2 = 9$, the prior is $\mathcal{N}(10, 4)$, and $n = 6$ measurements have mean $\bar X_6 = 12.5$.
>
> Precisions: prior $1/4 = 0.25$, data $6/9 = 0.6667$; total $P = 0.9167$ (that is $11/12$). Numerator: $10 \cdot 0.25 + 12.5 \cdot 0.6667 = 2.5 + 8.3333 = 10.8333$. Posterior mean $10.8333/0.9167 = 11.818$, posterior variance $1/P = 12/11 = 1.0909$.
>
> Sanity check: the result lies between the prior mean 10 and the sample mean 12.5, and the data (precision 0.667) carry more than twice the weight of the prior (0.25), so the answer is closer to 12.5. The posterior variance $1.09$ is smaller than both $4$ (prior) and $9/6 = 1.5$ (variance of $\bar X_6$).

> **Warning: conjugacy is a convenience, not a truth**
>
> Nothing about the world makes the prior Beta or Gaussian. We pick conjugate priors because the algebra closes. If your actual belief is, say, bimodal, a conjugate family may represent it badly, and you need numerical methods that this course does not cover.

## 13.4 Non-informative priors and improper priors

### The problem: "I know nothing"

What if the statistician has no prior belief, or does not want her conclusions to depend on one? The lecture's candidate is $\pi(\theta) \propto 1$: a constant density, giving the same weight to every parameter value. If $\Theta$ is bounded this is the uniform distribution on $\Theta$. If $\Theta$ is unbounded (say all of $\mathbb{R}$) the constant has infinite integral, so no constant makes it a probability density.

> **Definition 13.3 (improper prior)**
>
> An **improper prior** on $\Theta$ is a nonnegative measurable function $\pi$ on $\Theta$ with $\int_\Theta \pi(\theta)\,d\theta = \infty$. A prior with a finite integral, which can be normalised to a probability density, is **proper**.

An improper prior is not a probability distribution, so it cannot represent a belief. But Bayes' formula never required the prior to be normalised: it requires that the product $\pi(\theta)p_n(X\mid\theta)$ have a finite, positive integral over $\theta$. If it does, the posterior is a proper distribution and everything works. The lecture states: in general one can still define the posterior with an improper prior, using Bayes' formula.

### Two examples from the lecture

**Uniform prior on a probability.** For $p \sim U(0,1)$ (which equals Beta(1,1), so Theorem 13.2 applies) and Bernoulli data, $\pi(p\mid X) \propto p^S(1-p)^{n-S}$, which is Beta($1 + S$, $1 + n - S$).

**Flat prior on a mean.** Let $\pi(\theta) = 1$ for all $\theta \in \mathbb{R}$ and, given $\theta$, $X_i \sim \mathcal{N}(\theta, 1)$ i.i.d. Then

$$
\pi(\theta \mid X) \;\propto\; \exp\!\Big(-\tfrac12\sum_{i=1}^n (X_i-\theta)^2\Big) \;\propto\; \exp\!\Big(-\frac n2(\theta - \bar X_n)^2\Big),
$$

(the second step expands the sum, exactly as in Section 13.3, and drops factors free of $\theta$), so the posterior is $\mathcal{N}(\bar X_n, 1/n)$. This is the limit of the Gaussian posterior of Section 13.3 as $\tau^2 \to \infty$ (precision $1/\tau^2 \to 0$): the infinitely vague prior disappears and the posterior is centred at the sample mean with the variance of $\bar X_n$. Although the prior is improper, the posterior is proper and perfectly usable.

### When the posterior is not defined

Improperness can break the method, and the problem set asks the question explicitly ("Is it well defined?"). Here is a case where it fails.

> **Worked example 13.4: an improper prior that gives an improper posterior**
>
> Take the prior $\pi(p) \propto p^{-1}(1-p)^{-1}$ on $(0,1)$, which is "Beta(0,0)" (its integral diverges at both ends, so it is improper). Observe $n = 3$ Bernoulli trials, all failures: $S = 0$. The unnormalised posterior is
>
> $\displaystyle p^{-1}(1-p)^{-1}\cdot (1-p)^{3} = p^{-1}(1-p)^{2}$.
>
> Near $p = 0$ this behaves like $1/p$, whose integral $\int_0^{\varepsilon} dp/p$ diverges. There is no normalising constant, so there is **no posterior**. With at least one success the exponent of $p$ is $S - 1 \ge 0$ and the integral converges at 0 (the same analysis at $p=1$ requires at least one failure). The data must be rich enough to tame the prior.

> **Warning: improper priors**
>
> Using an improper prior requires checking that the posterior is proper. The formulas $\hat\theta = \int \theta\,\pi(\theta\mid X)\,d\theta$ and the like make sense only then. Also, an improper prior has no probability interpretation, so statements such as "my prior probability that $\theta > 3$ is 0.1" are meaningless for it.

### Why not always take the constant?

One more difficulty. "Uniform means ignorant" depends on how the parameter is written. A flat prior on $p$ is not flat on $p^2$ or on the odds $p/(1-p)$: if $p$ is uniform on $(0,1)$ then $q = p^2$ has density $1/(2\sqrt q)$, which is not constant. Ignorance about $p$ should be ignorance about $p^2$ too, so the constant is not a canonical choice. The next section gives a rule that avoids this.

## 13.5 Jeffreys prior

### The problem: a default prior that does not depend on how you label the parameter

Section 13.4 ended with a difficulty: "flat" is not a parametrisation-free notion. The lecture's answer is a prior built from the model itself, through the Fisher information of Chapter 6.

> **Definition 13.4 (Jeffreys prior)**
>
> Let $I(\theta)$ be the Fisher information (matrix) of the statistical model, when it exists. The **Jeffreys prior** is
>
> $\displaystyle \pi_J(\theta) \;\propto\; \sqrt{\det I(\theta)}$.

For a one-dimensional parameter this is $\pi_J(\theta) \propto \sqrt{I(\theta)}$, because the determinant of a $1\times 1$ matrix is its single entry. (Lecture 17 uses the information of the model "associated with $X_1,\ldots,X_n$"; for i.i.d. data this is $n$ times the one-observation matrix, and the constant factor $n^{k/2}$, where $k$ is the dimension of $\theta$, disappears into the proportionality sign, so the prior is the same.)

Intuition. $I(\theta)$ measures how much a single observation tells you about $\theta$ near the value $\theta$. The determinant condenses the matrix to one number, the "size" of the information. The prior therefore puts more weight where the data are more informative. The analogy to a belief breaks here: a prior is supposed to exist *before* the data, and nothing in this construction represents anyone's opinion. It is a rule, not a belief.

### Three computations

**Bernoulli($p$).** From Chapter 6, $I(p) = 1/(p(1-p))$. Hence $\pi_J(p) \propto p^{-1/2}(1-p)^{-1/2}$, which is the Beta($1/2$, $1/2$) density. This prior is proper ($\int_0^1 p^{-1/2}(1-p)^{-1/2}\,dp = \pi$), and it is U-shaped: it puts most weight near 0 and 1, where one observation distinguishes parameter values most sharply. In the lecture's words, the $p$ near the boundary "carry more information".

**Gaussian mean, known variance.** For $\mathcal{N}(\theta,\sigma^2)$ with $\sigma^2$ known, $I(\theta) = 1/\sigma^2$ is constant, so $\pi_J(\theta) \propto 1$ on $\mathbb{R}$: the improper flat prior of Section 13.4. In this model every location is equally informative, which is the only honest meaning of "flat".

**Gaussian variance, mean zero.** Let $X \sim \mathcal{N}(0,\theta)$ with $\theta > 0$ the *variance*. The log-density is $\ell(\theta; x) = -\tfrac12\ln\theta - x^2/(2\theta) + \text{const}$. Differentiate twice in $\theta$:

$$
\ell' = -\frac1{2\theta} + \frac{x^2}{2\theta^2}, \qquad \ell'' = \frac{1}{2\theta^2} - \frac{x^2}{\theta^3} .
$$

Since $E[X^2] = \theta$, $I(\theta) = -E[\ell''] = -\frac1{2\theta^2} + \frac{\theta}{\theta^3} = \frac{1}{2\theta^2}$. So $\pi_J(\theta) \propto \sqrt{1/(2\theta^2)} \propto 1/\theta$ on $(0,\infty)$. This is improper at both ends ($\int_0^\infty d\theta/\theta$ diverges at 0 and at $\infty$).

### Reparametrisation invariance

> **Theorem 13.5 (the Jeffreys prior does not depend on the parametrisation)**
>
> Let $\Theta \subseteq \mathbb{R}$ be an open interval, $\theta \in \Theta$, and $\eta = \varphi(\theta)$ with $\varphi$ one-to-one, continuously differentiable and with $\varphi'(\theta) \ne 0$ for every $\theta$. Then the inverse $g$ ($\theta = g(\eta)$) is also continuously differentiable, with $g'(\eta) = 1/\varphi'(g(\eta))$. Let $\tilde I(\eta)$ be the Fisher information of the model indexed by $\eta$. Then the density obtained by transforming the Jeffreys prior of $\theta$ into a density for $\eta$ is proportional to $\sqrt{\tilde I(\eta)}$, the Jeffreys prior of the $\eta$ model.

**Proof.** The model indexed by $\eta$ has density $\tilde f(x\mid\eta) = f(x\mid g(\eta))$. By the chain rule its score is $\partial_\eta \ln \tilde f(x\mid\eta) = g'(\eta)\,\ell'(g(\eta); x)$, where $\ell'$ is the score of the $\theta$ model. The Fisher information is the second moment of the score, so

$$
\tilde I(\eta) = g'(\eta)^2\, I(g(\eta)), \qquad\text{hence}\qquad \sqrt{\tilde I(\eta)} = |g'(\eta)|\,\sqrt{I(g(\eta))}.
$$

On the other hand, if $\theta$ has density $\pi_J(\theta) = c\sqrt{I(\theta)}$, then by the change-of-variables formula $\eta = \varphi(\theta)$ has density $\pi_J(g(\eta))\,|g'(\eta)| = c\sqrt{I(g(\eta))}\,|g'(\eta)| = c\sqrt{\tilde I(\eta)}$. ∎

(The condition $\varphi' \ne 0$ is needed: $\varphi(\theta) = \theta^3$ on $\mathbb{R}$ is one-to-one and smooth, but its inverse $\eta^{1/3}$ has no derivative at 0, and the change-of-variables formula breaks there. In dimension $k$ the same proof works with Jacobian matrices: $\tilde I(\eta) = J^\top I(g(\eta)) J$ with $J = \partial g/\partial\eta$, and $\sqrt{\det\tilde I} = |\det J|\sqrt{\det I}$.)

The flat prior has no such property. Take Bernoulli($p$) and the log-odds $\eta = \ln\frac{p}{1-p}$. The Jeffreys prior for $p$ is $\propto (p(1-p))^{-1/2}$. Since $dp/d\eta = p(1-p)$, the transformed density is $(p(1-p))^{-1/2}\cdot p(1-p) = \sqrt{p(1-p)}$. The information in the $\eta$ model is $\tilde I(\eta) = p(1-p)$ (Exercise 9 asks for the check), so $\sqrt{\tilde I} = \sqrt{p(1-p)}$: the two agree. A uniform prior on $p$, transformed to $\eta$, becomes $p(1-p)$, a bell-shaped density on $\mathbb{R}$. So "ignorant about $p$" is not "ignorant about $\eta$".

<!-- visual:f13-2 -->

The left panel of the figure shows three priors on $p$: uniform, Beta(2,2) and Jeffreys. The right panel shows the *same three priors* as densities of the log-odds $\eta$. Notice that the curves look very different in the two panels, and that the Jeffreys curve on the right is exactly $\sqrt{p(1-p)}/\pi$ with $p$ computed from $\eta$, the formula derived above.

### An example from the problem set

> **Worked example 13.5: Jeffreys prior and Bayes estimator for a Gaussian variance (Problem Set 10, Problem 1)**
>
> Let $X_1,\ldots,X_n$ be i.i.d. $\mathcal{N}(0,\theta)$, $\theta > 0$ unknown. Write $T = \sum_{i=1}^n X_i^2$.
>
> *MLE.* The log-likelihood is $-\frac n2\ln\theta - T/(2\theta)$ plus a constant; its derivative $-\frac n{2\theta} + \frac{T}{2\theta^2}$ is positive before $\hat\theta = T/n$ and negative after, so $\hat\theta = T/n$ is the maximum. By Chapter 6, $\sqrt n(\hat\theta - \theta) \to \mathcal{N}(0, 1/I(\theta)) = \mathcal{N}(0, 2\theta^2)$ because $I(\theta) = 1/(2\theta^2)$.
>
> *Jeffreys prior.* $\pi_J(\theta) \propto 1/\theta$, improper.
>
> *Posterior.* Multiply the prior by the likelihood $\theta^{-n/2}e^{-T/(2\theta)}$ (the factor $(2\pi)^{-n/2}$ does not depend on $\theta$):
>
> $\displaystyle \pi(\theta\mid X) \;\propto\; \theta^{-1}\,\theta^{-n/2}\,e^{-T/(2\theta)} = \frac{e^{-b/\theta}}{\theta^{a+1}}, \qquad a = \frac n2,\quad b = \frac T2$.
>
> This is the shape of the inverse Gamma density $f(x) = b^a e^{-b/x}/(\Gamma(a)x^{a+1})$ recalled in the problem (we write $a, b$ for its two parameters). It is integrable at 0 (the factor $e^{-b/\theta}$ beats every power of $\theta$ when $\theta \to 0$, provided $T>0$, which holds with probability 1) and at $\infty$ (the integrand decays like $\theta^{-n/2-1}$, and $n/2>0$). So the posterior is proper: well defined even though the prior is improper.
>
> *Bayes estimator.* The mean of an inverse Gamma is $b/(a - 1)$ when $a > 1$, here $(T/2)/(n/2 - 1) = T/(n-2)$ for $n \ge 3$. For $n \le 2$, $a \le 1$ and the posterior mean is infinite.
>
> *Numbers.* With $n = 5$ and the data $1.0, -2.0, 1.5, 0.5, -2.0$ we have $T = 1 + 4 + 2.25 + 0.25 + 4 = 11.5$. The MLE is $11.5/5 = 2.3$ and the Bayes estimator is $11.5/3 = 3.833$. Their ratio is $n/(n-2) = 5/3$; for $n = 100$ it is $1.02$ and the difference is negligible.

The example shows two things. An improper prior can still give a proper posterior, and a proper posterior need not have a finite mean.

## 13.6 Bayes estimators

### The problem: a single number from a distribution

The posterior is a whole distribution. Often you still need one number: the estimate to report, or one to compare with the frequentist estimators of earlier chapters. Lecture 18 also stresses a second use of the machinery: even a frequentist, who believes $\theta$ is a fixed number, can use a prior as "an artificial tool used in order to define a new class of estimators". In that use the prior is not a belief at all.

> **Definition 13.6 (Bayes estimator, posterior mean, MAP)**
>
> Given a (possibly improper) prior $\pi$ whose posterior is proper and has a finite mean, the **Bayes estimator** associated with $\pi$ is the posterior mean
>
> $\displaystyle \hat\theta^{(\pi)} = \int_\Theta \theta\,\pi(\theta\mid X_1,\ldots,X_n)\,d\theta$.
>
> Other summaries are used too: the **posterior median**, and the **posterior mode**, called the **maximum a posteriori** estimate (MAP), $\hat\theta_{\text{MAP}} = \arg\max_\theta \pi(\theta\mid X)$.

The superscript $\pi$ is a reminder that the estimator depends on the prior. The lecture points out that the median may not be unique when the posterior is not continuous, and that the mode can be a poor summary if the posterior has several peaks (a second bump is simply forgotten).

Why the mean? One reason, beyond the course (which does not discuss loss functions):

> **Proposition 13.7 (the posterior mean minimises posterior squared error)**
>
> If the posterior has a finite second moment, then for every real number $c$, $E[(\theta - c)^2 \mid X] = \mathrm{Var}(\theta\mid X) + (c - \hat\theta^{(\pi)})^2$. In particular the posterior mean is the unique minimiser of the posterior expected squared error.

**Proof.** Write $m = \hat\theta^{(\pi)}$. Then $(\theta - c)^2 = (\theta - m)^2 + 2(\theta - m)(m - c) + (m-c)^2$. Take the conditional expectation: the cross term vanishes because $E[\theta - m\mid X] = 0$ by definition of $m$. ∎

The posterior median minimises the expected absolute error instead, and the MAP maximises the posterior density. Different goals, different summaries.

### The Beta–Bernoulli estimator

The mean of a Beta($u,v$) distribution is $u/(u+v)$. (Following the lecture: with $c(u,v) = \Gamma(u+v)/(\Gamma(u)\Gamma(v))$ the normalising constant, the mean is $\int_0^1 p\,c(u,v)p^{u-1}(1-p)^{v-1}dp = c(u,v)/c(u+1,v)$, because the remaining integrand is the unnormalised Beta($u+1$,$v$) density. This ratio equals $\frac{\Gamma(u+v)\Gamma(u+1)}{\Gamma(u)\Gamma(u+v+1)} = \frac{u}{u+v}$, using $\Gamma(z+1) = z\Gamma(z)$.) For the posterior of Theorem 13.2 with $a = b$,

$$
\hat p^{(\pi)} = \frac{a + S}{2a + n} = \frac{2a}{2a + n}\cdot\frac12 + \frac{n}{2a+n}\cdot\bar X_n .
$$

The second expression is the heart of Bayesian estimation: the Bayes estimator is a **weighted average of the prior mean $1/2$ and the maximum likelihood estimator $\bar X_n$**. The weight on the prior, $2a/(2a+n)$, falls from near 1 to near 0 as $n$ grows. Dividing top and bottom of the first expression by $n$ gives the lecture's form $(a/n + \bar X_n)/(2a/n + 1)$. For $a = 1/2$, the Jeffreys prior, $\hat p^{(\pi_J)} = (1/(2n) + \bar X_n)/(1/n + 1) = (S + 1/2)/(n+1)$.

> **Worked example 13.6: how much does the prior matter?**
>
> A sample of $n = 10$ has $S = 3$ ones, so $\bar X_n = 0.3$. For the symmetric priors Beta($a,a$):
>
> | prior | $a$ | posterior | Bayes estimator $(a+3)/(2a+10)$ |
> |---|---|---|---|
> | Jeffreys | 0.5 | Beta(3.5, 7.5) | $3.5/11 = 0.3182$ |
> | uniform | 1 | Beta(4, 8) | $4/12 = 0.3333$ |
> | mild | 2 | Beta(5, 9) | $5/14 = 0.3571$ |
> | strong | 5 | Beta(8, 12) | $8/20 = 0.4000$ |
>
> The stronger the prior (larger $a$), the more the estimate moves towards $1/2$. Now keep the proportion but take 100 times the data: $n = 1000$, $S = 300$. The Jeffreys estimator is $300.5/1001 = 0.30020$ and the $a = 5$ estimator is $305/1010 = 0.30198$. The two priors, which differed by $0.08$ with ten observations, now differ by $0.002$.

### Large samples: the prior is washed out

For the Beta model we can prove the strongest form of this. The difference $\hat p^{(\pi)} - \bar X_n = \dfrac{2a(1/2 - \bar X_n)}{2a + n}$ has absolute value at most $a/(2a+n)$, which goes to 0 like $1/n$. Therefore $\sqrt n(\hat p^{(\pi)} - \bar X_n) \to 0$, and by Slutsky's theorem $\hat p^{(\pi)}$ has the same limit behaviour as $\bar X_n$: it is consistent, and $\sqrt n(\hat p^{(\pi)} - p) \to \mathcal{N}(0, p(1-p))$. The prior parameter $a$ plays no role in the limit.

The lecture states the general principle: in each of its examples the Bayes estimator is consistent and asymptotically normal, and in general its asymptotic properties do not depend on the prior. The general statement needs conditions: for instance the prior must give positive weight near the true parameter; a prior with density 0 there can never be corrected (Section 13.2). The lecture also mentions the **Bernstein–von Mises** theorems, a family of results on how the posterior itself concentrates around the true parameter, with width of order $1/\sqrt n$ (under regularity conditions they also say that the posterior becomes close to a normal distribution). We do not prove any of them.

One distinction matters, and the lecturer stresses it. The asymptotic normality of the *estimator* is a statement about the sampling distribution of one number, the posterior mean, over repeated samples with $p$ fixed. The *posterior distribution* is a different object, a distribution for $\theta$ given one sample, and it is not exactly normal: for Bernoulli data it is a Beta distribution at every $n$. (A Bernstein–von Mises theorem says that this Beta distribution is close to a normal one when $n$ is large, but that is another theorem, about another object.) Do not confuse the two.

### When the estimators coincide

In the flat-prior Gaussian model of Section 13.4 the posterior is $\mathcal{N}(\bar X_n, 1/n)$, symmetric, so its mean, median and mode are all $\bar X_n$. With a flat prior the posterior density is proportional to the likelihood, so the MAP *is* the maximum likelihood estimate, in every model: Bayesian and frequentist answers meet. Notice too how much is thrown away in passing from the posterior to its mean: the posterior is described by two numbers ($\bar X_n$ and $1/n$), the estimator by one. The posterior variance, reported with the estimate, tells how sure we are.

The interactive below lets you change the prior and the data in the Beta–Bernoulli model and watch the posterior and its summaries.

<!-- visual:i13-1 -->

Try $n = 10$, $S = 3$ and slide the prior strength, then press the button that multiplies the data by 100. What changes is the position of the posterior mean (it moves towards $\bar X_n$) and the width of the interval (about ten times smaller). What does not change is the family: always a Beta distribution.

## 13.7 Credible regions and the meaning of "95%"

### The problem: an interval you can read as a probability

A frequentist 95% confidence interval for $\theta$ is a random interval built so that, **over repeated samples**, it contains the fixed $\theta$ in 95% of cases (Chapter 4). That is not the same as "the probability that $\theta$ lies in my interval is 95%": once computed, the interval is a pair of numbers, $\theta$ is a number, and either it is inside or it is not. Many readers want the second reading. The Bayesian definition delivers it.

> **Definition 13.8 (Bayesian confidence region, or credible region)**
>
> For $\alpha \in (0,1)$, a **Bayesian confidence region with level $1-\alpha$** is a (data-dependent) subset $R \subseteq \Theta$ such that
>
> $\displaystyle \mathbb{P}\big[\theta \in R \mid X_1,\ldots,X_n\big] = 1 - \alpha$,
>
> where the probability is computed under the posterior distribution.

(We follow the lecture's displayed equation, and use the common name *credible region*. The lecture slide calls this "level $\alpha$"; we say level $1-\alpha$, which matches the probability in the display.) The word "region" and not "interval" is used because a set of posterior mass $1-\alpha$ need not be an interval. The lecture notes remark that $R$ depends on the prior, and that "Bayesian confidence region" and "confidence interval" are two distinct notions.

### Which region? The level sets

Many sets have posterior mass $1-\alpha$. The lecture picks the *level set*: $R = \{\theta : \pi(\theta\mid X) \ge c\}$ with $c$ lowered until the mass reaches $1-\alpha$ (the highest posterior density, or HPD, region). Its justification is that it is the smallest.

> **Theorem 13.9 (level sets give the narrowest region)**
>
> Let $R = \{\theta : \pi(\theta\mid X) \ge c\}$ with $c>0$ have posterior mass $1-\alpha$, and let $R'$ be any other region with the same posterior mass. Then the length (Lebesgue measure) of $R$ is at most the length of $R'$.

**Proof.** Both sets have mass $1-\alpha$; removing the common part $R\cap R'$ gives $\int_{R\setminus R'}\pi = \int_{R'\setminus R}\pi$. On $R \setminus R'$ the density is at least $c$, on $R'\setminus R$ it is below $c$. Therefore $c\,|R\setminus R'| \le \int_{R\setminus R'}\pi = \int_{R'\setminus R}\pi \le c\,|R'\setminus R|$. Dividing by $c$, $|R\setminus R'| \le |R'\setminus R|$; adding $|R\cap R'|$ to both sides gives $|R|\le|R'|$. ∎

Intuition: to cover a given probability with the least length, take the places where the density is highest first. For a one-peaked posterior, $R$ is an interval whose two endpoints have the same density height (unless the peak is at an edge of $\Theta$, in which case one endpoint is that edge; see Exercise 12).

> **Worked example 13.7: two 95% intervals for the Jeffreys posterior**
>
> Take $n = 10$, $S = 3$ and the Jeffreys prior, so the posterior is Beta(3.5, 7.5) (Worked example 13.6).
>
> *Equal-tailed interval* (2.5% of the mass on each side): the quantiles are $0.0927$ and $0.6058$, length $0.5131$.
>
> *Level-set (HPD) interval:* $[0.0745,\ 0.5795]$, length $0.5049$. It has posterior mass $0.95$, with $0.0128$ below its lower end and $0.0372$ above its upper end, and the posterior density takes the same value at the two endpoints.
>
> Both contain 95% of the posterior mass. The HPD interval is shorter, as Theorem 13.9 promises, and it sits further left because the posterior is skewed (mean $0.318$, mode $2.5/9 = 0.278$). For a symmetric one-peaked posterior the two intervals coincide.

For the Gaussian posterior of the flat-prior example, $\mathcal{N}(\bar X_n, \sigma^2/n)$, the level set is symmetric: $\bar X_n \pm q_{1-\alpha/2}\,\sigma/\sqrt n$. With $n = 25$, $\sigma = 1$, $\bar X_n = 3.2$ and $\alpha = 0.05$ this is $3.2 \pm 1.96/5 = [2.808, 3.592]$. It is numerically the same as the frequentist interval of Chapter 4, but the *claim* differs: $\mathbb{P}[\theta\in[2.808,3.592]\mid\text{data}] = 0.95$ is a statement about $\theta$ given the sample we have, resting on the (flat) prior; the frequentist statement is about the procedure over many samples.

### An example where the two notions visibly differ

Lecture 18 uses a small example (the lecturer cites Wasserman's book) to show what "conditional on the data" buys.

Observe $X_1 = \theta + \varepsilon_1$ and $X_2 = \theta + \varepsilon_2$, where the $\varepsilon_i$ are independent and equal to $+1$ or $-1$ with probability $1/2$ each, and $\theta$ is an integer. Define the frequentist region $\hat R$ as the single point $X_1 - 1$ if $X_1 = X_2$, and $(X_1+X_2)/2$ if $X_1 \ne X_2$.

*Coverage over repeated samples.* There are four equally likely sign pairs.

| $(\varepsilon_1,\varepsilon_2)$ | probability | $X_1, X_2$ | region $\hat R$ | contains $\theta$? |
|---|---|---|---|---|
| $(+1,+1)$ | 1/4 | $\theta+1,\ \theta+1$ | $\theta$ | yes |
| $(-1,-1)$ | 1/4 | $\theta-1,\ \theta-1$ | $\theta-2$ | no |
| $(+1,-1)$ | 1/4 | $\theta+1,\ \theta-1$ | $\theta$ | yes |
| $(-1,+1)$ | 1/4 | $\theta-1,\ \theta+1$ | $\theta$ | yes |

So $\mathbb{P}_\theta(\theta\in\hat R) = 3/4$ for every integer $\theta$: a 75% confidence region.

Yet something is odd. If you see $X_1 \ne X_2$ (probability 1/2), the region *always* contains $\theta$: coverage 1. If you see $X_1 = X_2$ (probability 1/2), it contains $\theta$ only in the case $(+1,+1)$, one of two equally likely cases: coverage $1/2$. The average of $1$ and $1/2$ is $3/4$. A frequentist guarantee must hold on average over samples, including the samples you did not get, and cannot speak about the particular sample you have.

> **Worked example 13.8: the Bayesian reading, conditional on what was seen**
>
> Let the prior $\pi$ give positive probability to every integer, and suppose we observe $X_1 = 5$, $X_2 = 7$. If $\theta = 6$ this requires $\varepsilon_1 = -1$, $\varepsilon_2 = +1$, probability $1/4$. For every other integer $\theta$ the observation is impossible: probability $0$. The posterior is
>
> $\displaystyle \pi(\theta\mid 5,7) = \frac{\pi(\theta)\,\mathbb{P}(5,7\mid\theta)}{\sum_t \pi(t)\,\mathbb{P}(5,7\mid t)} = \begin{cases}\dfrac{\pi(6)\cdot\frac14}{\pi(6)\cdot\frac14} = 1 & \text{if } \theta = 6,\\[2mm] 0 & \text{otherwise.}\end{cases}$
>
> The region $\{6\}$ has posterior probability 1, whatever positive prior was used. This matches the conditional coverage 1 above.
>
> Now suppose $X_1 = X_2 = 4$ (our extension of the lecture's example). Then $\theta$ is either $3$ (both errors $+1$) or $5$ (both $-1$), each with likelihood $1/4$. With prior weights $\pi(3) = 0.2$ and $\pi(5) = 0.1$ the posterior is $\pi(3\mid 4,4) = 0.2/(0.2+0.1) = 2/3$ and $\pi(5\mid 4,4) = 1/3$. The frequentist region $\{X_1-1\} = \{3\}$ has posterior probability $2/3$ here; with a symmetric prior it would be $1/2$, matching the conditional coverage found above.

The posterior statement is conditional on the data, which is what the reader wants, but it is bought at the price of a prior; in the second case the prior decides the answer.

<!-- visual:f13-3 -->

The bars in the figure show the coverage of the frequentist region overall ($0.75$), given that the two observations differ ($1$) and given that they are equal ($0.5$): three different numbers, all correct, for three different questions.

### Frequentist and Bayesian: not opponents

The lecture is careful on one point: "Bayesian versus frequentist" does not mean opposition; often the same method comes out of both approaches. The MAP under a flat prior is the MLE, the Gaussian Bayes estimator under the flat prior is $\bar X_n$, and (Section 13.8) the ridge estimator is both a penalised least squares estimate and a posterior mean. The lecturer's argument for the Bayesian toolbox is that you can *analyse its output with frequentist tools*: take a Bayes estimator and ask how it behaves when the data come from a fixed true parameter, as in Section 13.6. The converse, interpreting a frequentist procedure through a prior, works only when you happen to recognise one.

The cost, as the lecturer answers a question about wrong priors, is one more modelling choice that can go wrong: you now have both a likelihood and a prior. If the prior gives no weight to the true parameter, the posterior cannot recover. With a prior that does give positive weight, and under mild technical conditions, the effect of the prior disappears as $n \to \infty$.

## 13.8 Bayesian linear regression and ridge regression

### The problem: a regression with too little data or collinear columns

In Chapter 11 the least squares estimator $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$ needs $\mathbb{X}^\top\mathbb{X}$ to be invertible, and it is unstable when the columns of $\mathbb{X}$ are nearly collinear (Chapter 12 showed what happens when the rank falls). A natural fix is to penalise large coefficients. Problem Set 10 shows that this penalty has a Bayesian meaning.

### The model

As in Problem Set 10, let $X_1,\ldots,X_n \in \mathbb{R}^p$ be fixed vectors and $\mathbb{X}$ the $n\times p$ matrix with rows $X_i^\top$. Conditionally on the random vector $\beta \in \mathbb{R}^p$, the responses $Y_1,\ldots,Y_n$ are independent and $Y_i - X_i^\top\beta \sim \mathcal{N}(0,\sigma^2)$, with $\sigma^2>0$ known. Write $\mathbf{Y} = (Y_1,\ldots,Y_n)^\top$ and $A = \mathbb{X}^\top\mathbb{X}$.

**Step 1: the distribution of $\mathbf{Y}$ given $\beta$.** The coordinates are independent with $Y_i\mid\beta\sim\mathcal{N}(X_i^\top\beta,\sigma^2)$, so $\mathbf{Y}\mid\beta \sim \mathcal{N}_n(\mathbb{X}\beta,\ \sigma^2 I_n)$ and its density is proportional to $\exp\!\big(-\|\mathbf{Y}-\mathbb{X}\beta\|^2/(2\sigma^2)\big)$.

**Step 2: the prior.** Let $\beta\sim\mathcal{N}_p(0,\tau^2 I_p)$ with $\tau^2>0$ fixed: each coefficient is centred at 0, independent of the others, with variance $\tau^2$. The density is proportional to $\exp(-\|\beta\|^2/(2\tau^2))$. Centring at 0 says "I expect coefficients to be small", the Bayesian version of a penalty.

> **Theorem 13.10 (posterior of Bayesian linear regression)**
>
> Put $\lambda = \sigma^2/\tau^2$ and $M = \mathbb{X}^\top\mathbb{X} + \lambda I_p$. Then $M$ is symmetric and positive definite, and
>
> $\displaystyle \beta\mid\mathbf{Y} \;\sim\; \mathcal{N}_p\big(M^{-1}\mathbb{X}^\top\mathbf{Y},\ \sigma^2M^{-1}\big)$.

**Proof.** By Bayes' formula the posterior density of $\beta$ is proportional to the product of the two densities:

$$
\exp\!\Big(-\frac{\|\mathbf{Y}-\mathbb{X}\beta\|^2}{2\sigma^2} - \frac{\|\beta\|^2}{2\tau^2}\Big) = \exp\!\Big(-\frac1{2\sigma^2}\big(\|\mathbf{Y}-\mathbb{X}\beta\|^2 + \lambda\|\beta\|^2\big)\Big),
$$

which is the form requested in Problem Set 10, with $\lambda = \sigma^2/\tau^2$ (write $1/(2\tau^2) = \lambda/(2\sigma^2)$). Expand the bracket, using $\|\mathbf{v}\|^2 = \mathbf{v}^\top\mathbf{v}$:

$$
\|\mathbf{Y}-\mathbb{X}\beta\|^2 + \lambda\|\beta\|^2 = \beta^\top(\mathbb{X}^\top\mathbb{X} + \lambda I_p)\beta - 2\beta^\top\mathbb{X}^\top\mathbf{Y} + \|\mathbf{Y}\|^2 = \beta^\top M\beta - 2\beta^\top\mathbb{X}^\top\mathbf{Y} + \|\mathbf{Y}\|^2 .
$$

$M$ is symmetric. It is positive definite because for $v\ne0$, $v^\top Mv = \|\mathbb{X}v\|^2 + \lambda\|v\|^2 \ge \lambda\|v\|^2 > 0$; so it is invertible, **even if $\mathbb{X}^\top\mathbb{X}$ is not**. Complete the square: with $\mu = M^{-1}\mathbb{X}^\top\mathbf{Y}$ we have $\mathbb{X}^\top\mathbf{Y} = M\mu$ and

$$
\beta^\top M\beta - 2\beta^\top M\mu = (\beta-\mu)^\top M(\beta-\mu) - \mu^\top M\mu .
$$

(Expand the right side: $\beta^\top M\beta - 2\beta^\top M\mu + \mu^\top M\mu - \mu^\top M\mu$, using $M^\top = M$.) The terms $\|\mathbf{Y}\|^2$ and $\mu^\top M\mu$ do not depend on $\beta$. Hence the posterior density is proportional to $\exp\!\big(-\frac12(\beta-\mu)^\top(M/\sigma^2)(\beta-\mu)\big)$: a Gaussian density with mean $\mu$ and covariance $\Sigma$ satisfying $\Sigma^{-1} = M/\sigma^2$, that is $\Sigma = \sigma^2M^{-1}$. ∎

The posterior mean is $\mu = (\mathbb{X}^\top\mathbb{X}+\lambda I_p)^{-1}\mathbb{X}^\top\mathbf{Y}$. Check with $p=1$ and $\mathbb{X}$ a single column $x$: $\mu = \sum_i x_iY_i/(\sum_i x_i^2+\lambda)$. For $\lambda = 0$ this is the least squares slope; positive $\lambda$ shrinks it towards 0.

### The ridge estimator is the posterior mean

The **ridge estimator** with tuning parameter $\lambda>0$ (a number chosen by the statistician) is

$$
\hat\beta^{(R)} \in \arg\min_{t\in\mathbb{R}^p}\ \big\{\|\mathbf{Y}-\mathbb{X}t\|^2 + \lambda\|t\|^2\big\},
$$

a penalised version of the sum of squared errors, like the BIC and Lasso criteria of Chapter 12.

*Computing it.* The criterion is $t^\top Mt - 2t^\top\mathbb{X}^\top\mathbf{Y} + \|\mathbf{Y}\|^2$. Its gradient is $2Mt - 2\mathbb{X}^\top\mathbf{Y}$ and its Hessian $2M$ is positive definite, so the criterion is strictly convex and has exactly one minimiser, where the gradient vanishes:

$$
\hat\beta^{(R)} = (\mathbb{X}^\top\mathbb{X} + \lambda I_p)^{-1}\mathbb{X}^\top\mathbf{Y} .
$$

This is exactly the posterior mean $\mu$ of Theorem 13.10 when $\lambda = \sigma^2/\tau^2$. Conclusion: **for every $\lambda>0$, the ridge estimator is the Bayes estimator for the prior $\mathcal{N}_p(0,\tau^2I_p)$ with $\tau^2 = \sigma^2/\lambda$**. It is also the MAP estimate, because the posterior is Gaussian and its mode is its mean. The penalty weight $\lambda = \sigma^2/\tau^2$ is the ratio of the noise variance to the prior variance: a confident prior (small $\tau^2$) means a heavy penalty, and a vague prior ($\tau^2\to\infty$) means $\lambda\to0$ and the least squares estimator. (Beyond the course: independent Laplace priors give, in the same way, the Lasso of Chapter 12 as the MAP estimate.)

> **Worked example 13.9: a ridge estimate and its posterior**
>
> Let $p = 2$, $\sigma^2 = 1$, $\mathbb{X} = \begin{bmatrix}1&0\\1&1\\1&2\\1&3\end{bmatrix}$ and $\mathbf{Y} = (1, 2, 2, 4)^\top$. Then $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix}4&6\\6&14\end{bmatrix}$ and $\mathbb{X}^\top\mathbf{Y} = (9, 18)^\top$.
>
> *Least squares.* $\det = 56 - 36 = 20$, so $\hat\beta = \frac1{20}\begin{bmatrix}14&-6\\-6&4\end{bmatrix}(9,18)^\top = \frac1{20}(126-108,\ -54+72)^\top = (0.9, 0.9)^\top$.
>
> *Prior with $\tau^2 = 2$,* so $\lambda = \sigma^2/\tau^2 = 0.5$. Then $M = \begin{bmatrix}4.5&6\\6&14.5\end{bmatrix}$, $\det M = 65.25 - 36 = 29.25$, and $M^{-1} = \frac1{29.25}\begin{bmatrix}14.5&-6\\-6&4.5\end{bmatrix}$. The posterior mean is
>
> $\displaystyle \mu = \frac1{29.25}(14.5\cdot9 - 6\cdot18,\ -6\cdot9 + 4.5\cdot18)^\top = \frac1{29.25}(22.5,\ 27)^\top = \Big(\frac{10}{13}, \frac{12}{13}\Big)^\top \approx (0.7692,\ 0.9231)^\top$.
>
> The posterior covariance is $\sigma^2M^{-1} = \begin{bmatrix}0.4957&-0.2051\\-0.2051&0.1538\end{bmatrix}$ (rounded). The posterior standard deviations are $0.704$ for the intercept and $0.392$ for the slope, and the posterior correlation is $-0.2051/\sqrt{0.4957\cdot0.1538} = -0.743$.
>
> *Reading it.* The intercept, which is the less well determined coordinate (larger posterior variance), moves from $0.9$ to $0.769$. The slope moves from $0.9$ to $0.923$: *up*. Shrinkage towards the prior mean $0$ acts on the whole vector, not coordinate by coordinate, and the two coordinates are strongly (negatively) correlated, so shrinking one lets the other compensate.

### The frequentist view of the ridge estimator

Now forget the prior and assume the true model is $\mathbf{Y} = \mathbb{X}\beta + \varepsilon$ with $\beta\in\mathbb{R}^p$ fixed and $\varepsilon\sim\mathcal{N}_n(0,\sigma^2I_n)$. Substituting,

$$
\hat\beta^{(R)} = M^{-1}\mathbb{X}^\top(\mathbb{X}\beta+\varepsilon) = M^{-1}A\beta + M^{-1}\mathbb{X}^\top\varepsilon .
$$

A linear map of a Gaussian vector is Gaussian, with mean $M^{-1}A\beta$ and covariance $M^{-1}\mathbb{X}^\top(\sigma^2I_n)\mathbb{X}M^{-1}$:

$$
\hat\beta^{(R)} \sim \mathcal{N}_p\big(M^{-1}A\beta,\ \sigma^2M^{-1}AM^{-1}\big).
$$

It is *biased*: since $A = M - \lambda I_p$, $M^{-1}A = I_p - \lambda M^{-1}$, so the bias is $-\lambda M^{-1}\beta$. Its **quadratic risk** is the squared length of the bias plus the trace of the covariance (the mean square of a random vector is the squared length of its mean plus the trace of its covariance matrix):

$$
E\big\|\hat\beta^{(R)}-\beta\big\|^2 = \lambda^2\|M^{-1}\beta\|^2 + \sigma^2\operatorname{tr}\big(M^{-1}AM^{-1}\big).
$$

Two covariances should not be confused. The *posterior* covariance $\sigma^2M^{-1}$ describes uncertainty about $\beta$ given the data and the prior. The *sampling* covariance $\sigma^2M^{-1}AM^{-1}$ describes how the ridge estimator varies over repeated samples with $\beta$ fixed. They differ.

> **Worked example 13.10: the risk of ridge against least squares**
>
> Continue Worked example 13.9 with true $\beta = (1,1)^\top$ and $\lambda = 0.5$. The bias is $-\lambda M^{-1}\beta = -\frac{0.5}{29.25}(14.5-6,\ -6+4.5)^\top = -\frac{0.5}{29.25}(8.5, -1.5)^\top = (-0.1453,\ 0.0256)^\top$, with squared length $0.02177$. The sampling covariance $M^{-1}AM^{-1}$ has trace $0.4728$. The risk is $0.0218 + 0.4728 = 0.4946$. For least squares the risk is $\sigma^2\operatorname{tr}(A^{-1}) = (14+4)/20 = 0.9$. A small bias, bought with a large variance reduction, nearly halves the risk.

The risk is not always smaller; it depends on the true $\beta$, which is unknown. In the simplest case $p=1$, with $a = \mathbb{X}^\top\mathbb{X}$ a number, the risk is $r(\lambda) = (\lambda^2\beta^2 + \sigma^2 a)/(a+\lambda)^2$. (Beyond the course.) Differentiating, $r'(\lambda) = 2a(\lambda\beta^2 - \sigma^2)/(a+\lambda)^3$, so the minimum is at $\lambda^\ast = \sigma^2/\beta^2$, that is $\tau^2 = \beta^2$, and the minimum risk is $\sigma^2/(a+\sigma^2/\beta^2) < \sigma^2/a = r(0)$. The best prior variance is the true squared coefficient, which you do not know. Ridge beats least squares only while $\lambda < 2\sigma^2a/(a\beta^2-\sigma^2)$ when $a\beta^2 > \sigma^2$; when $a\beta^2 \le \sigma^2$ (a coefficient small compared with the noise) it beats least squares for every $\lambda > 0$. The figure shows an example.

<!-- visual:f13-4 -->

The interactive below lets you change the prior variance in a regression with one coefficient and watch the prior, the likelihood and the posterior of $\beta$ together with the ridge estimate.

<!-- visual:i13-2 -->

Notice that as the prior variance $\tau^2$ grows, the posterior mean approaches the least squares slope and the posterior standard deviation approaches $\sigma/\sqrt a$; as $\tau^2\to0$ the posterior collapses onto the prior centre 0.

> **Key idea: shrinkage as prior knowledge**
>
> Ridge regression is not an ad hoc trick: it is the posterior mean under the prior "the coefficients are independent, centred at 0, and of typical size $\tau$". The tuning parameter has a meaning, $\lambda = \sigma^2/\tau^2$. For an orthonormal design ($A = I_p$) each ridge coordinate is the least squares coordinate divided by $1+\lambda$, as in the exercise of Chapter 12.

## 13.9 Exercises

1. **(Concept)** True or false, with a reason. (a) "The 95% confidence interval $[2,3]$ means $\mathbb{P}(\theta\in[2,3]) = 0.95$." (b) Bayes' formula can be used only if the prior integrates to 1. (c) If the prior has density 0 at $\theta_0$, the posterior has density 0 at $\theta_0$ whatever the data. (d) The Jeffreys prior is the prior one should hold if one knows nothing. (e) With the uniform prior on $(0,1)$ for $p$, the posterior mode is the maximum likelihood estimate.
2. **(Computation)** A coin has bias $p\in\{0.2, 0.5, 0.8\}$ with prior probabilities $0.5, 0.3, 0.2$. Four tosses give heads, heads, tails, heads. Find the posterior distribution and the posterior mean of $p$.
3. **(Computation)** The prior is Beta(2, 6) and a sample of $n=30$ Bernoulli trials has $S = 9$ successes. Give the posterior, its mean and mode, and the maximum likelihood estimate. Write the posterior mean as a weighted average of the prior mean and $\bar X_n$ and give the weights.
4. **(Proof)** Start from the uniform prior on $p$ and Bernoulli data. A first batch has $n_1 = 10$ trials with $S_1 = 3$ successes; a second batch has $n_2 = 20$ trials with $S_2 = 6$. Update twice, using the first posterior as the prior for the second batch, and compare with the posterior from all 30 trials at once. Then prove in general that the final Beta parameters do not depend on how the trials are split into batches.
5. **(Computation)** The observations are i.i.d. $\mathcal{N}(\theta, 4)$ given $\theta$, the prior is $\theta\sim\mathcal{N}(0,1)$, $n = 8$ and $\bar X_8 = 1.5$. Find the posterior, its precision-weighted form, and a 95% credible interval.
6. **(Computation, beyond the course)** Observations are i.i.d. Poisson($\lambda$) given $\lambda$, with prior $\lambda\sim\text{Gamma}$ with shape $3$ and rate $2$ (density $\propto\lambda^{2}e^{-2\lambda}$). (a) Prove that the posterior is Gamma with shape $3 + \sum x_i$ and rate $2 + n$. (b) For $n = 5$ and $\sum x_i = 12$, give the posterior mean and compare with the MLE. (c) The Fisher information of the Poisson model is $1/\lambda$; find the Jeffreys prior, its posterior and the resulting Bayes estimator for the same data.
7. **(Computation)** Observations are i.i.d. exponential with rate $\lambda$ (density $\lambda e^{-\lambda x}$). (a) Find the Fisher information and the Jeffreys prior. Is it proper? (b) For $n = 8$ and $\sum x_i = 4$, find the posterior, its mean and its mode. Compare with the MLE.
8. **(Concept)** For Bernoulli data take the improper prior $\pi(p)\propto p^{-1}(1-p)^{-1}$. For which values of $S$ (with $n$ trials) is the posterior proper? Identify it and its mean when it is proper, and compute it for $n = 5$, $S = 2$. What goes wrong for $n=4$, $S = 4$?
9. **(Proof)** For Bernoulli($p$) with $\eta = \ln\frac{p}{1-p}$, compute the Fisher information $\tilde I(\eta)$ of the model indexed by $\eta$ directly from Theorem 13.5, and verify that $\sqrt{\tilde I(\eta)}$ equals the transformed Jeffreys prior of $p$. Show that the normalised density of $\eta$ is $\sqrt{p(1-p)}/\pi$ and check its value at $\eta = 0$.
10. **(Computation, adapted from Problem Set 10)** Let $X_1,\ldots,X_n$ be i.i.d. $\mathcal{N}(0,\theta)$ with $n = 6$ and data $0.5, -1.5, 2, 1, -1, 0.5$. Compute the MLE, the Bayes estimator for the Jeffreys prior, and the posterior mode. For which $n$ does the Bayes estimator exist?
11. **(Computation)** With the flat prior on $\theta\in\mathbb{R}$ and i.i.d. $\mathcal{N}(\theta,1)$ data, $n = 16$ and $\bar X_n = -1.2$, give the posterior, the 90% level-set interval, and the posterior probability that $\theta < -1$.
12. **(Computation)** The posterior of a probability $p$ is Beta(3, 1) (density $3p^2$ on $(0,1)$). Find the 95% level-set (HPD) interval and the 95% equal-tailed interval and compare their lengths. Why is the HPD region not equal-tailed here?
13. **(Proof)** In the setting of the $\pm1$ example of Section 13.7, let $\pi$ be any prior on the integers. (a) Prove that the marginal probability that $\theta\in\hat R$ is $3/4$. (b) Find $\mathbb{P}(\theta = X_1 - 1\mid X_1 = X_2 = x)$ in terms of $\pi$, and evaluate it when $x = 4$, $\pi(3) = 0.2$ and $\pi(5) = 0.1$. (c) Explain why the average of the posterior probability that $\theta\in\hat R$ over the data must equal $3/4$.
14. **(Computation)** Regression with one coefficient: $x = (1,2,2)^\top$, $\mathbf{Y} = (1,3,3)^\top$, $\sigma^2 = 2$ known, prior $\beta\sim\mathcal{N}(0,3)$. Find the posterior of $\beta$, the ridge estimate and its $\lambda$, the least squares estimate, and a 95% credible interval.
15. **(Proof, beyond the course)** For $p=1$, show that the risk of the ridge estimator is $r(\lambda)=(\lambda^2\beta^2+\sigma^2a)/(a+\lambda)^2$ where $a = \sum x_i^2$. Find the $\lambda$ that minimises it, and the values of $\lambda$ for which ridge beats least squares. Evaluate for $a=30$, $\sigma^2 = 1$ and $\beta = 1.5$.
16. **(Computation)** Take $\mathbb{X} = \begin{bmatrix}1&1\\2&2\end{bmatrix}$, $\mathbf{Y} = (1,2)^\top$. Show that $\mathbb{X}^\top\mathbb{X}$ is singular, compute the ridge estimate for $\lambda=1$ and for general $\lambda>0$, and find its limit as $\lambda\to0$. What does the limit have to do with Chapter 12?
17. **(Application)** A website's historical click-through rate is about $0.2$, and the analyst encodes this as a Beta(8, 32) prior (prior mean $0.2$, worth $40$ imaginary visitors). A new page gets 30 clicks in 100 visits. Give the posterior, its mean, the weight placed on the prior, and a 95% equal-tailed credible interval, and compare with the MLE and its frequentist interval's centre.
18. **(Concept)** An analyst is sure that $p\le0.5$ and uses the prior uniform on $(0,0.5)$. The data are $n=100$ trials with $S = 70$ successes. Describe the posterior, its mode and mean (qualitatively), and explain what the example shows about priors with restricted support.

### Solutions

> **Solution 13.1**
>
> (a) False. Once computed, the interval is fixed and $\theta$ is fixed; the 95% refers to the procedure over repeated samples. A statement of the form "probability 0.95 that $\theta\in R$" is a credible-region statement (Definition 13.8). (b) False. The posterior needs only $\int p_n(X\mid t)\pi(t)\,dt<\infty$; improper priors such as the flat prior on $\mathbb{R}$ are routinely used (Section 13.4). (c) True: $\pi(\theta_0\mid X)\propto\pi(\theta_0)p_n(X\mid\theta_0) = 0$. (d) False. It is a *rule* built from the Fisher information, invariant under reparametrisation; it is not a belief and is not the unique "ignorant" prior. (e) True: $\pi$ is constant, so the posterior density is proportional to the likelihood, and its maximiser is the MLE $\bar X_n$.

> **Solution 13.2**
>
> With $S = 3$ heads and one tail the likelihood is $p^3(1-p)$. Unnormalised weights: $p=0.2$: $0.5\cdot0.008\cdot0.8 = 0.0032$; $p=0.5$: $0.3\cdot0.0625 = 0.01875$; $p=0.8$: $0.2\cdot0.512\cdot0.2 = 0.02048$. The sum is $0.04243$. The posterior is $(0.0754,\ 0.4419,\ 0.4827)$ and the posterior mean is $0.0754(0.2)+0.4419(0.5)+0.4827(0.8) = 0.6222$. Check: the weights add to 1, and the data (three heads out of four) favour the large biases.

> **Solution 13.3**
>
> The posterior is Beta$(2+9,\ 6+30-9)$ = Beta(11, 27). Mean $11/38 = 0.2895$, mode $(11-1)/(11+27-2) = 10/36 = 0.2778$, MLE $9/30 = 0.3$. The prior mean is $2/8 = 0.25$ and the weight on it is $(a+b)/(a+b+n) = 8/38 = 0.2105$, so the posterior mean is $0.2105\cdot0.25 + 0.7895\cdot0.3 = 0.05263+0.23684 = 0.2895$. ✓.

> **Solution 13.4**
>
> After batch 1: Beta$(1+3,\ 1+10-3)$ = Beta(4, 8). After batch 2: Beta$(4+6,\ 8+20-6)$ = Beta(10, 22). All at once: $S = 9$, $n=30$: Beta$(1+9,\ 1+30-9)$ = Beta(10, 22). Same.
>
> In general, from Beta($a,b$), batch $j$ with $(n_j, S_j)$ changes the parameters to $(a + S_j,\ b + n_j - S_j)$ added to the current ones. After all batches the first parameter is $a+\sum_jS_j$ and the second is $b+\sum_j(n_j-S_j)$, which depend only on the total number of successes and failures. (This is Proposition 13.1 specialised to the Beta model.)

> **Solution 13.5**
>
> Precision $P = 1/1 + 8/4 = 3$; $Q = 0/1 + 8\cdot1.5/4 = 3$. Posterior $\mathcal{N}(Q/P, 1/P) = \mathcal{N}(1, 1/3)$. Weighted form: the prior mean $0$ has precision $1$, $\bar X_8$ has precision $2$: $(1\cdot0 + 2\cdot1.5)/3 = 1$. The 95% interval is $1\pm1.96\sqrt{1/3} = 1\pm1.1316 = [-0.1316,\ 2.1316]$.

> **Solution 13.6**
>
> (a) The likelihood is $\prod_i e^{-\lambda}\lambda^{x_i}/x_i!\propto\lambda^{\sum x_i}e^{-n\lambda}$. Multiply by the prior $\lambda^{2}e^{-2\lambda}$: $\lambda^{2+\sum x_i}e^{-(2+n)\lambda}$, which is the Gamma density with shape $3+\sum x_i$ and rate $2+n$ (shape exponent $=$ shape $-1$). (b) The posterior is Gamma(15, 7); its mean is shape/rate $=15/7 = 2.1429$. The MLE is $12/5 = 2.4$. The prior mean is $3/2$, and $\frac27\cdot1.5+\frac57\cdot2.4 = 0.4286+1.7143 = 2.1429$: again a weighted average. (c) $\pi_J(\lambda)\propto\lambda^{-1/2}$, improper (Gamma with shape $1/2$ and rate $0$). The posterior is $\propto\lambda^{-1/2+12}e^{-5\lambda}$ = Gamma(12.5, 5), proper, with mean $12.5/5 = 2.5$.

> **Solution 13.7**
>
> (a) $\ln f = \ln\lambda-\lambda x$, second derivative $-1/\lambda^2$, so $I(\lambda) = 1/\lambda^2$ and $\pi_J(\lambda)\propto1/\lambda$ on $(0,\infty)$: improper. (b) The posterior is $\propto\lambda^{-1}\cdot\lambda^ne^{-\lambda\sum x_i} = \lambda^{n-1}e^{-\lambda\sum x_i}$: Gamma(shape $n$, rate $\sum x_i$) = Gamma(8, 4), proper for every $n\ge1$. Mean $8/4 = 2$; mode (shape $-1$)/rate $= 7/4 = 1.75$. The MLE is $1/\bar X_n = n/\sum x_i = 2$: the Bayes estimator under the Jeffreys prior equals the MLE here, while the MAP is smaller.

> **Solution 13.8**
>
> The unnormalised posterior is $p^{S-1}(1-p)^{n-S-1}$. It is integrable at 0 iff $S-1>-1$, i.e. $S\ge1$, and at 1 iff $n-S\ge1$. So it is proper iff $1\le S\le n-1$, and then it is Beta($S$, $n-S$) with mean $S/n$, the MLE. For $n=5$, $S=2$: Beta(2, 3), mean $0.4$. For $n=4$, $S=4$ the unnormalised posterior is $p^3(1-p)^{-1}$, whose integral diverges at $p=1$: no posterior.

> **Solution 13.9**
>
> Here $g(\eta) = p = 1/(1+e^{-\eta})$ and $g'(\eta) = p(1-p)$. By Theorem 13.5, $\tilde I(\eta) = g'(\eta)^2I(p) = p^2(1-p)^2/(p(1-p)) = p(1-p)$, so $\sqrt{\tilde I} = \sqrt{p(1-p)}$. The transformed Jeffreys prior is $\pi_J(p)\,|dp/d\eta| = c\,(p(1-p))^{-1/2}p(1-p) = c\sqrt{p(1-p)}$: equal. The constant is the one that normalises $\pi_J(p)$ on $(0,1)$: $\int_0^1(p(1-p))^{-1/2}dp = \pi$, so $c = 1/\pi$ and the density of $\eta$ is $\sqrt{p(1-p)}/\pi$. At $\eta=0$, $p = 1/2$ and the value is $0.5/\pi = 0.1592$.

> **Solution 13.10**
>
> $T = 0.25+2.25+4+1+1+0.25 = 8.75$. MLE: $T/n = 8.75/6 = 1.4583$. Bayes (posterior mean) with $\pi_J\propto1/\theta$: the posterior is inverse Gamma with $a = n/2 = 3$ and $b = T/2 = 4.375$; its mean is $b/(a-1) = 4.375/2 = 2.1875 = T/(n-2)$. Mode of an inverse Gamma: the density $\propto x^{-(a+1)}e^{-b/x}$ has log-derivative $-(a+1)/x + b/x^2$, zero at $x=b/(a+1)=4.375/4 = 1.09375 = T/(n+2)$. The mean exists if $a>1$, i.e. $n\ge3$.

> **Solution 13.11**
>
> The posterior is $\mathcal{N}(\bar X_n, 1/n) = \mathcal{N}(-1.2,\ 1/16)$, standard deviation $0.25$. The 90% level set is symmetric: $-1.2\pm1.6449\cdot0.25 = -1.2\pm0.4112 = [-1.6112,\ -0.7888]$. $\mathbb{P}(\theta<-1\mid X) = \Phi\big((-1+1.2)/0.25\big) = \Phi(0.8) = 0.7881$.

> **Solution 13.12**
>
> The CDF is $p^3$. The density $3p^2$ is increasing, so the level sets are $\{p\ge c\}$, and $1-c^3 = 0.95$ gives $c = 0.05^{1/3} = 0.3684$: HPD $= [0.3684,\ 1]$, length $0.6316$. Equal-tailed: $[0.025^{1/3},\ 0.975^{1/3}] = [0.2924,\ 0.9916]$, length $0.6992$. The HPD interval is shorter because it spends no probability on the low-density region near $0$; it is one-sided, since the density is largest at the right edge.

> **Solution 13.13**
>
> (a) $\mathbb{P}(\theta\in\hat R) = \sum_\theta\pi(\theta)\mathbb{P}_\theta(\theta\in\hat R) = \sum_\theta\pi(\theta)\cdot\frac34 = \frac34$ (the frequentist coverage is $3/4$ for each $\theta$). (b) If $X_1=X_2=x$, then $\theta = x-1$ (both errors $+1$) or $\theta=x+1$ (both $-1$), each with likelihood $1/4$. So $\mathbb{P}(\theta=x-1\mid X_1=X_2=x) = \pi(x-1)/(\pi(x-1)+\pi(x+1))$. For $x=4$: $0.2/(0.2+0.1) = 2/3$. (c) By the law of total expectation, $E\big[\mathbb{P}(\theta\in\hat R\mid X)\big] = \mathbb{P}(\theta\in\hat R) = 3/4$: the posterior probabilities, which vary from $1$ (unequal pair) to values like $2/3$ or $1/2$ (equal pair), average to the overall coverage under the joint distribution of $(\theta, X)$.

> **Solution 13.14**
>
> $a = \sum x_i^2 = 1+4+4 = 9$, $\mathbb{X}^\top\mathbf{Y} = 1+6+6 = 13$. $\lambda = \sigma^2/\tau^2 = 2/3$. $M = a+\lambda = 29/3$. Posterior mean (= ridge) $13/(29/3) = 39/29 = 1.3448$, posterior variance $\sigma^2/M = 2/(29/3) = 6/29 = 0.2069$ (sd $0.4549$). Least squares: $13/9 = 1.4444$. 95% credible interval: $1.3448\pm1.96\cdot0.4549 = [0.4533,\ 2.2364]$. The ridge estimate is shrunk towards 0 by the factor $9/(9+2/3) = 0.931$.

> **Solution 13.15**
>
> With $p=1$: $M = a+\lambda$, bias $= -\lambda\beta/(a+\lambda)$, and the sampling variance of $\hat\beta^{(R)}$ is $\sigma^2a/(a+\lambda)^2$, so $r(\lambda) = (\lambda^2\beta^2+\sigma^2a)/(a+\lambda)^2$. Differentiating: $r'(\lambda) = \frac{2\lambda\beta^2(a+\lambda)^2 - 2(a+\lambda)(\lambda^2\beta^2+\sigma^2a)}{(a+\lambda)^4} = \frac{2[\lambda\beta^2(a+\lambda)-\lambda^2\beta^2-\sigma^2a]}{(a+\lambda)^3} = \frac{2a(\lambda\beta^2-\sigma^2)}{(a+\lambda)^3}$. It is negative for $\lambda<\sigma^2/\beta^2$ and positive afterwards, so $\lambda^\ast = \sigma^2/\beta^2$ minimises $r$, with $r(\lambda^\ast) = \dfrac{\sigma^4/\beta^2+\sigma^2a}{(a+\sigma^2/\beta^2)^2} = \dfrac{\sigma^2}{a+\sigma^2/\beta^2}<\sigma^2/a = r(0)$. Ridge beats least squares iff $r(\lambda)<r(0)$: $a(\lambda^2\beta^2+\sigma^2a)<\sigma^2(a+\lambda)^2$, i.e. $\lambda^2(a\beta^2-\sigma^2)<2\sigma^2a\lambda$, i.e. (dividing by $\lambda>0$) $\lambda<2\sigma^2a/(a\beta^2-\sigma^2)$ when $a\beta^2>\sigma^2$; when $a\beta^2\le\sigma^2$ the left side is $\le 0 <$ the right side, so ridge wins for every $\lambda>0$. Numbers: $\lambda^\ast = 1/2.25 = 0.4444$, $r(0) = 1/30 = 0.03333$, $r(\lambda^\ast) = 1/30.4444 = 0.032847$, and ridge wins for $\lambda<60/(67.5-1) = 0.9023$.

> **Solution 13.16**
>
> $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix}5&5\\5&5\end{bmatrix}$ has determinant $0$, and $\mathbb{X}^\top\mathbf{Y} = (5,5)^\top$. For $\lambda>0$, $M = \begin{bmatrix}5+\lambda&5\\5&5+\lambda\end{bmatrix}$ is invertible with determinant $(5+\lambda)^2-25 = \lambda(10+\lambda)$. By symmetry the solution of $M\mathbf{b} = (5,5)^\top$ has equal entries $b$, with $(10+\lambda)b = 5$: $b = 5/(10+\lambda)$. For $\lambda=1$: $(5/11, 5/11) = (0.4545, 0.4545)$. As $\lambda\to0$, $b\to1/2$: the ridge estimate converges to $(0.5, 0.5)$, the minimum-norm least squares solution (the pseudo-inverse solution of Chapter 12), chosen among all solutions of $\beta_1+\beta_2=1$ of the normal equations. Ridge selects it automatically, and the posterior exists for every $\lambda>0$ even though least squares is not unique.

> **Solution 13.17**
>
> Posterior: Beta$(8+30,\ 32+70)$ = Beta(38, 102). Mean $38/140 = 0.2714$. The weight on the prior mean is $40/140 = 0.2857$: $0.2857\cdot0.2+0.7143\cdot0.3 = 0.0571+0.2143 = 0.2714$. The 95% equal-tailed credible interval is $[0.2013,\ 0.3478]$ and the posterior standard deviation is $0.0375$. The MLE is $0.3$; the frequentist normal interval is centred at $0.3$, whereas the Bayesian interval is centred nearer $0.27$: the history pulls the estimate down by $0.029$.

> **Solution 13.18**
>
> The posterior density is proportional to $p^{70}(1-p)^{30}$ on $(0,0.5)$ and $0$ above. The function $p^{70}(1-p)^{30}$ is increasing on $(0,0.7)$, hence on $(0,0.5)$, so the posterior density increases all the way to the cut-off: the mode is the boundary point $0.5$, and the posterior mass piles up just below $0.5$; the posterior mean is slightly below $0.5$. The data say $p\approx0.7$, but the prior forbids it, and no amount of data can move the posterior outside $(0,0.5)$ (Section 13.2: a value with prior density 0 stays at 0). A restricted prior is a strong assumption; if wrong, the posterior is wrong and nothing in the posterior signals it, except that the mode sits on the boundary.

## 13.10 Summary

The Bayesian approach models uncertainty about the parameter by a prior distribution $\pi$ and turns data into a posterior by Bayes' formula, $\pi(\theta\mid X)\propto\pi(\theta)p_n(X\mid\theta)$: the likelihood times the prior, renormalised. Conjugate priors keep the posterior in the same family, so updating is arithmetic (Beta–Bernoulli, Gaussian–Gaussian). Non-informative priors are often improper (flat on $\mathbb{R}$), which is allowed if the posterior is proper, and must be checked. The Jeffreys prior $\sqrt{\det I(\theta)}$ is invariant under reparametrisation. Bayes estimators summarise the posterior (mean, median, mode); in the conjugate examples they are weighted averages of the prior mean and the MLE, and the prior is washed out as $n$ grows. A credible region is a set with posterior probability $1-\alpha$, and level sets are the narrowest. In the Gaussian linear model, a $\mathcal{N}(0,\tau^2I_p)$ prior makes the posterior Gaussian with mean the ridge estimator, $\lambda=\sigma^2/\tau^2$.

- Posterior $\propto$ prior $\times$ likelihood; the normalising constant does not depend on $\theta$.
- Beta($a,b$) prior and Bernoulli data give Beta($a+S$, $b+n-S$); Gaussian prior and data give precision-weighted means.
- Improper priors need a proper posterior; Jeffreys prior is $\propto\sqrt{\det I(\theta)}$.
- Posterior mean is the Bayes estimator; with a flat prior the MAP is the MLE.
- A credible region is a probability statement about $\theta$ given the data; a confidence interval is a statement about the procedure.
- Ridge estimator $=(\mathbb{X}^\top\mathbb{X}+\lambda I_p)^{-1}\mathbb{X}^\top\mathbf{Y}$ = posterior mean for $\tau^2 = \sigma^2/\lambda$.

## Sources

- MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Lectures 17 and 18 (lecture notes "Chapter 8: Bayesian Statistics" and the corresponding lecture videos with their transcripts): [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/). The prior and posterior, Bayes' formula, the Beta–Bernoulli and Gaussian examples, non-informative and improper priors, Jeffreys prior and its invariance, Bayesian confidence regions, the $\pm1$ example, Bayes estimators and their asymptotic behaviour follow these materials.
- MIT 18.650, Problem Set 10, Problems 1 and 2: Exercise 10 and Worked example 13.5 are adapted from Problem 1; Theorem 13.10, the ridge estimator and its distribution are adapted from Problem 2.
- Author-created, beyond the course (marked in the text): Proposition 13.7 and the posterior-mean proof, the HPD optimality proof (Theorem 13.9), the extension of the $\pm1$ example to equal observations, the one-coefficient ridge risk analysis and Exercise 15, Poisson and exponential exercises (6 and 7), the exercises 4, 16 and 18, and the remark on Laplace priors.
