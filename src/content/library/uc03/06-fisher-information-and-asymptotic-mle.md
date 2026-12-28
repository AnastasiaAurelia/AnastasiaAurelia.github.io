## 6.1 How precise is a maximum likelihood estimate?

A survey team wants to estimate how salaries are spread in a large population. Experience says that people refuse to state their salary, or round it badly, but will happily answer one yes-or-no question: "Is your salary above 50 thousand dollars?" Suppose that salaries follow an exponential distribution with an unknown rate $\lambda$, that 500 people are asked, and that 150 of them say yes. Chapter 5 gives a principle for turning these answers into an estimate of $\lambda$: maximize the likelihood. But an estimate without an error bar is half an answer. The team needs to know three more things.

- How precise is the estimate? We want an interval, not a single number.
- How much information did we throw away by asking a yes-or-no question instead of the salary itself?
- Could a different threshold than 50 thousand have given a more precise answer, and which one?

For averages, Chapter 2 answered the precision question with the central limit theorem, and Chapter 4 turned that into confidence intervals. The difficulty is that a maximum likelihood estimator (MLE) is usually *not* an average. Sometimes it is a function of an average, and the delta method of Chapter 2 rescues us. Often, though, it is defined only as the point where some complicated function reaches its maximum, with no formula at all. As Rigollet puts it in the lecture that closes the course's chapter on maximum likelihood, "the MLE can be anything".

This chapter gives a single answer that covers all these cases. Under conditions we will state precisely, the MLE behaves for large samples *as if* it were an average: it is approximately Gaussian, centred at the true parameter, with variance $1/(n\,I(\theta^\ast))$. The number $I(\theta^\ast)$, the **Fisher information**, depends only on the model and measures how sharply the likelihood singles out the true parameter. Computing it is a matter of differentiating a logarithm twice and taking an expectation. Once we have it, the precision question, the information-loss question and the best-threshold question all have explicit answers, and Section 6.8 gives them for the salary survey.

The plan of the chapter follows the course. We first define the Fisher information for one parameter and prove that its two standard formulas agree (Sections 6.2 and 6.3). We extend it to several parameters, where it becomes a matrix (Section 6.4). We state the asymptotic normality theorem for the MLE (Section 6.5) and examine each of its hypotheses through a counterexample (Section 6.6). We combine it with the delta method to get error bars for any smooth function of the parameter (Section 6.7). Finally we solve the censored-data problem of Problem Set 4 completely (Section 6.8).

Throughout, $X_1, \ldots, X_n$ are i.i.d. observations from a statistical model $(E, (\mathbb{P}_\theta)_{\theta \in \Theta})$ in the sense of Chapter 3. Each $\mathbb{P}_\theta$ has a density or a probability mass function (PMF) written $f_\theta$, and the true parameter, the one that generated the data, is written $\theta^\ast$. Expectations and variances computed when the data come from $\mathbb{P}_\theta$ carry a subscript: $\mathbb{E}_\theta$ and $\mathrm{Var}_\theta$.

## 6.2 The score: how one observation pulls on the parameter

### The log-likelihood of a single observation

Chapter 5 defined the likelihood of the sample, $L_n(X_1, \ldots, X_n, \theta) = \prod_{i=1}^n f_\theta(X_i)$, and its logarithm. Because the logarithm of a product is a sum of logarithms, the log-likelihood of the sample is a sum of contributions, one per observation:

$$
\ell_n(\theta) = \log L_n(X_1, \ldots, X_n, \theta) = \sum_{i=1}^n \log f_\theta(X_i) .
$$

The Fisher information is defined through a single one of these terms. Following the course slides, we write

$$
\ell(\theta) = \log L_1(X, \theta) = \log f_\theta(X), \qquad \theta \in \Theta ,
$$

for the **log-likelihood of one observation** $X$ drawn from the model. Look carefully at what kind of object this is. For a fixed value of $X$ it is an ordinary function of $\theta$. But $X$ is random, so $\ell$ is a *random function*: each new draw of $X$ produces a new curve. In the lecture Rigollet stresses exactly this point: since the function depends on the random $X$, it makes sense to take its expectation and its variance, and we must say under which distribution. The answer will always be: under $\mathbb{P}_\theta$, with the same $\theta$ at which we evaluate the derivatives.

### The score

> **Definition 6.1 (score)**
>
> If $\theta \mapsto \ell(\theta)$ is differentiable, its derivative $\ell'(\theta) = \frac{\partial}{\partial\theta}\log f_\theta(X)$ is called the **score** of the observation $X$ at $\theta$. For a parameter $\theta \in \mathbb{R}^d$ the score is the gradient $\nabla\ell(\theta)$, the vector of partial derivatives $\partial\ell/\partial\theta_j$.

The word "score" is standard but is not used on the course slides; the slides simply write $\ell'(\theta)$ and $\nabla\ell(\theta)$. The score says in which direction, and how strongly, one observation pushes the log-likelihood. By the chain rule, the derivative of a logarithm is the derivative of the inside divided by the inside:

$$
\ell'(\theta) = \frac{\partial_\theta f_\theta(X)}{f_\theta(X)} ,
$$

where $\partial_\theta f_\theta(X)$ means the derivative of $f_\theta(X)$ with respect to $\theta$, with $X$ held fixed.

**Example: one coin flip.** In the Bernoulli model, $f_p(x) = p^x(1-p)^{1-x}$ for $x \in \{0, 1\}$ and $p \in (0, 1)$. So

$$
\ell(p) = X\log p + (1 - X)\log(1 - p), \qquad \ell'(p) = \frac{X}{p} - \frac{1 - X}{1 - p} = \frac{X(1-p) - (1-X)p}{p(1-p)} = \frac{X - p}{p(1-p)} .
$$

A head ($X = 1$) gives the positive score $1/p$: it pushes the estimate up. A tail gives the negative score $-1/(1-p)$: it pushes the estimate down. At $p = 0.2$ the two pushes are $+5$ and $-1.25$. A head is rare when $p = 0.2$, so it carries a big surprise and a big push; a tail is expected and pushes only a little.

Now average the push over the randomness of $X$, *assuming the data really come from* $\mathrm{Ber}(p)$. Then $\mathbb{E}_p[X] = p$, so $\mathbb{E}_p[\ell'(p)] = (p - p)/(p(1-p)) = 0$. At $p = 0.2$: $0.2 \times 5 + 0.8 \times (-1.25) = 1 - 1 = 0$. On average, data drawn from $p$ do not push away from $p$. This is no accident.

> **Lemma 6.2 (the score has mean zero)**
>
> Suppose that $\theta \in \Theta \subset \mathbb{R}$ is an interior point of $\Theta$, that the set $\{x : f_\theta(x) > 0\}$ does not depend on $\theta$, and that derivatives with respect to $\theta$ may be moved inside the integral $\int f_\theta(x)\,dx$ (inside the sum, for a PMF). Then $\mathbb{E}_\theta[\ell'(\theta)] = 0$.

**Proof.** We give the proof for a density; for a PMF replace every integral by a sum. Every density integrates to 1, whatever the parameter:

$$
\int f_\theta(x)\,dx = 1 \quad \text{for all } \theta \in \Theta .
$$

A function of $\theta$ that is constant has derivative zero. Differentiating both sides with respect to $\theta$, and moving the derivative inside the integral (this is the technical assumption):

$$
0 = \frac{d}{d\theta}\int f_\theta(x)\,dx = \int \partial_\theta f_\theta(x)\,dx . \qquad (\star)
$$

Now compute the expectation of the score. By definition of the expectation under $\mathbb{P}_\theta$, we integrate against $f_\theta$; the integral runs over the set where $f_\theta > 0$, which is the same for every $\theta$:

$$
\mathbb{E}_\theta[\ell'(\theta)] = \int \frac{\partial_\theta f_\theta(x)}{f_\theta(x)}\, f_\theta(x)\,dx = \int \partial_\theta f_\theta(x)\,dx = 0
$$

by $(\star)$. The two copies of $f_\theta(x)$ cancel, which is the whole trick. ∎

Two remarks on the hypotheses. First, the expectation must be taken under the *same* $\theta$ at which the score is evaluated. Under a different parameter $\theta'$ the score at $\theta$ does not have mean zero: in the Bernoulli case $\mathbb{E}_{p'}[\ell'(p)] = (p' - p)/(p(1-p))$, which is positive when $p' > p$. That is exactly why the score is useful: on average it points from the parameter we are trying toward the parameter that generated the data. Second, the hypotheses are not decoration. Section 6.3 shows a model (the uniform distribution on $[0, \theta]$) where the support moves with $\theta$, the interchange of derivative and integral fails, and the score has a nonzero mean.

In the lecture, Rigollet labels the identity $(\star)$ with a star and its second-derivative version with another symbol, and the proof of the next theorem uses both. We keep the label $(\star)$ for the first one and write the second as $(\star\star)$:

$$
\int \partial^2_\theta f_\theta(x)\,dx = \frac{d^2}{d\theta^2}\int f_\theta(x)\,dx = 0 . \qquad (\star\star)
$$

It is obtained by differentiating $(\star)$ once more, again moving the derivative inside the integral.

## 6.3 Fisher information for one parameter

### Definition

> **Definition 6.3 (Fisher information, one parameter)**
>
> Let $\Theta \subset \mathbb{R}$ and suppose that $\ell(\theta) = \log f_\theta(X)$ is twice differentiable in $\theta$ (for almost every $X$). Under regularity conditions, the **Fisher information** of the model at $\theta$ is
>
> $\displaystyle I(\theta) = \mathrm{Var}_\theta\big[\ell'(\theta)\big] = -\mathbb{E}_\theta\big[\ell''(\theta)\big].$

This is the course's definition (lecture slides, "Maximum likelihood estimator (3)"). The definition contains a claim: the variance of the first derivative equals minus the expected second derivative. Rigollet warns in the lecture that this "is not a trivial statement", and proves it. We do the same, below. First, the symbols:

- $\ell'(\theta)$ and $\ell''(\theta)$ are the first and second derivatives with respect to the parameter, not with respect to $x$.
- $\mathrm{Var}_\theta$ and $\mathbb{E}_\theta$ average over $X \sim \mathbb{P}_\theta$, with the same $\theta$ as inside the derivatives.
- $I(\theta)$ is a number for each $\theta$, so $I$ is a function on $\Theta$. The value that matters in the end is $I(\theta^\ast)$, at the true parameter, but we treat $\theta$ as a variable for now.

Since $\mathbb{E}_\theta[\ell'(\theta)] = 0$ (Lemma 6.2), the variance of the score is simply its second moment: $\mathrm{Var}_\theta[\ell'(\theta)] = \mathbb{E}_\theta[\ell'(\theta)^2] - 0^2 = \mathbb{E}_\theta[\ell'(\theta)^2]$.

### Why the two formulas agree

> **Theorem 6.4 (two forms of the Fisher information)**
>
> Under the hypotheses of Lemma 6.2, and if second derivatives may also be moved inside the integral, then for a model with densities
>
> $\displaystyle \mathrm{Var}_\theta\big[\ell'(\theta)\big] = -\mathbb{E}_\theta\big[\ell''(\theta)\big] = \int \frac{\big(\partial_\theta f_\theta(x)\big)^2}{f_\theta(x)}\,dx,$
>
> with sums instead of integrals for a PMF.

**Proof.** We follow the lecture's strategy: start from each end and meet in the middle, at the third expression.

*From the second-derivative side.* We have $\ell'(\theta) = \partial_\theta f_\theta(X)/f_\theta(X)$. Differentiate again with the quotient rule, $(u/v)' = (u'v - uv')/v^2$, where $u = \partial_\theta f_\theta(X)$ and $v = f_\theta(X)$:

$$
\ell''(\theta) = \frac{\partial^2_\theta f_\theta(X)\, f_\theta(X) - \big(\partial_\theta f_\theta(X)\big)^2}{f_\theta(X)^2} = \frac{\partial^2_\theta f_\theta(X)}{f_\theta(X)} - \frac{\big(\partial_\theta f_\theta(X)\big)^2}{f_\theta(X)^2} .
$$

Take minus the expectation, which means integrating against $f_\theta$ and changing the sign. In the first term one factor $f_\theta$ cancels completely; in the second, one of the two factors in the denominator cancels:

$$
-\mathbb{E}_\theta[\ell''(\theta)] = -\int \partial^2_\theta f_\theta(x)\,dx + \int \frac{\big(\partial_\theta f_\theta(x)\big)^2}{f_\theta(x)}\,dx .
$$

By $(\star\star)$ the first integral is zero. So $-\mathbb{E}_\theta[\ell''(\theta)] = \int (\partial_\theta f_\theta)^2/f_\theta\,dx$.

*From the variance side.* By Lemma 6.2 the mean of the score is zero, so $\mathrm{Var}_\theta[\ell'(\theta)] = \mathbb{E}_\theta[\ell'(\theta)^2]$. Write it as an integral:

$$
\mathbb{E}_\theta[\ell'(\theta)^2] = \int \frac{\big(\partial_\theta f_\theta(x)\big)^2}{f_\theta(x)^2}\, f_\theta(x)\,dx = \int \frac{\big(\partial_\theta f_\theta(x)\big)^2}{f_\theta(x)}\,dx .
$$

Both sides have arrived at the same integral, so they are equal. ∎

The proof used two facts about the log-likelihood that ordinary functions do not have: it is the logarithm of something that integrates to 1 for *every* $\theta$, and the expectation is taken under the same density. Rigollet emphasizes that the identity "comes from the fact that this is a log not of anything. It's the log of a density."

### Three formulas, one quantity

We now have three ways to compute the same number, and the lecture recommends choosing whichever saves time:

$$
I(\theta) = \mathbb{E}_\theta\big[\ell'(\theta)^2\big] = -\mathbb{E}_\theta\big[\ell''(\theta)\big] = \int \frac{\big(\partial_\theta f_\theta(x)\big)^2}{f_\theta(x)}\,dx .
$$

The second-derivative formula is usually the fastest, because $\ell''$ is often linear in $X$ (or in a simple function of $X$), and the expectation is then immediate. The variance formula is useful when the score is a simple centred quantity, as in the Bernoulli case. The integral formula is useful when $f_\theta$ is given directly and $\log f_\theta$ is awkward.

> **Worked example 6.1: the Bernoulli model, three ways**
>
> Model: $X \sim \mathrm{Ber}(p)$, $p \in (0, 1)$. From Section 6.2, $\ell'(p) = X/p - (1-X)/(1-p) = (X - p)/(p(1-p))$.
>
> *Variance of the score.* $X - p$ has variance $\mathrm{Var}(X) = p(1-p)$, and dividing a random variable by a constant divides the variance by the square of the constant: $\mathrm{Var}_p[\ell'(p)] = p(1-p)/(p(1-p))^2 = 1/(p(1-p))$.
>
> *Minus the expected second derivative.* Differentiate $X/p - (1-X)/(1-p)$ once more in $p$: $\ell''(p) = -X/p^2 - (1-X)/(1-p)^2$. Taking expectations with $\mathbb{E}_p[X] = p$: $-\mathbb{E}_p[\ell''(p)] = p/p^2 + (1-p)/(1-p)^2 = 1/p + 1/(1-p) = 1/(p(1-p))$.
>
> *The sum formula.* Here $f_p(1) = p$ and $f_p(0) = 1 - p$, so $\partial_p f_p(1) = 1$ and $\partial_p f_p(0) = -1$. Then $\sum_x (\partial_p f_p(x))^2/f_p(x) = 1/p + 1/(1-p) = 1/(p(1-p))$.
>
> All three agree: $I(p) = 1/(p(1-p))$. At $p = 0.2$ this is $1/0.16 = 6.25$; at $p = 0.5$ it is $4$; at $p = 0.1$ it is $1/0.09 \approx 11.11$. Numerical check of the variance form at $p = 0.2$: the score is $5$ with probability $0.2$ and $-1.25$ with probability $0.8$, so $\mathbb{E}[\ell'^2] = 0.2 \times 25 + 0.8 \times 1.5625 = 5 + 1.25 = 6.25$.

Notice the surprising direction of the numbers: the information is *smallest* at $p = 1/2$ and grows without bound as $p$ approaches 0 or 1. A coin with $p = 0.1$ is easier to pin down, in absolute terms, than a fair coin. This matches Chapter 3, where the variance of $\bar X_n$, namely $p(1-p)/n$, was largest at $p = 1/2$. In a moment we will see that $p(1-p)/n$ and $1/(n\,I(p))$ are the same number, and that this is not a coincidence.

> **Worked example 6.2: Poisson counts and exponential waiting times**
>
> *Poisson.* $f_\lambda(k) = e^{-\lambda}\lambda^k/k!$ for $k = 0, 1, 2, \ldots$ and $\lambda > 0$. Then $\ell(\lambda) = -\lambda + X\log\lambda - \log X!$, so $\ell'(\lambda) = -1 + X/\lambda$ and $\ell''(\lambda) = -X/\lambda^2$. Since $\mathbb{E}_\lambda[X] = \lambda$: $I(\lambda) = -\mathbb{E}_\lambda[\ell''(\lambda)] = \lambda/\lambda^2 = 1/\lambda$. Check with the variance form: $\ell'(\lambda) = (X - \lambda)/\lambda$, and $\mathrm{Var}(X) = \lambda$, so $\mathrm{Var}_\lambda[\ell'(\lambda)] = \lambda/\lambda^2 = 1/\lambda$. At $\lambda = 4$, $I = 0.25$.
>
> *Exponential.* $f_\lambda(x) = \lambda e^{-\lambda x}$ for $x > 0$. Then $\ell(\lambda) = \log\lambda - \lambda X$, $\ell'(\lambda) = 1/\lambda - X$, $\ell''(\lambda) = -1/\lambda^2$. The second derivative does not even depend on $X$, so its expectation is itself: $I(\lambda) = 1/\lambda^2$. Check: $\mathrm{Var}_\lambda[1/\lambda - X] = \mathrm{Var}(X) = 1/\lambda^2$ (computed in Chapter 2). Also $\mathbb{E}_\lambda[\ell'(\lambda)] = 1/\lambda - 1/\lambda = 0$, as Lemma 6.2 promises. At $\lambda = 0.4$, $I = 6.25$.

### What the Fisher information measures: the curvature of the KL divergence

Why does this particular quantity carry Fisher's name? Rigollet answers with a picture, and we can turn the picture into a two-line computation.

Recall from Chapter 5 that the MLE is an empirical version of minimizing the Kullback-Leibler (KL) divergence. For a fixed true parameter $\theta^\ast$, consider the function

$$
\theta \mapsto \mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) = \mathbb{E}_{\theta^\ast}\big[\log f_{\theta^\ast}(X) - \log f_\theta(X)\big] .
$$

It is never negative, it equals zero at $\theta = \theta^\ast$, and, if the model is identified, it is positive at every other $\theta$. Its minimum is at the truth. The MLE minimizes an estimate of this function: replace the expectation by an average over the data, which by the law of large numbers is close to the expectation. The lecture's picture shows the true curve (solid) and its data-based version (dotted). The minimizer of the dotted curve is the MLE; the minimizer of the solid curve is $\theta^\ast$.

Now the key observation. If the solid curve is a narrow, steep U, then the dotted curve, which wiggles around it by a small random amount, must have its minimum close to the bottom of the U. If the solid curve is a wide, flat-bottomed U, the same small wiggle can move the minimum far away, because the curve hardly rises over a long stretch. What measures the steepness of a U at its bottom? The second derivative. Differentiate twice in $\theta$; the term $\log f_{\theta^\ast}(X)$ does not depend on $\theta$, and moving the derivatives inside the expectation,

$$
\frac{\partial^2}{\partial\theta^2}\,\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) = -\mathbb{E}_{\theta^\ast}\big[\ell''(\theta)\big] .
$$

At $\theta = \theta^\ast$, the right side is exactly $I(\theta^\ast)$. And since the KL divergence and its first derivative are zero at its minimum, Taylor's formula gives, for $\theta$ near $\theta^\ast$,

$$
\mathrm{KL}(\mathbb{P}_{\theta^\ast}, \mathbb{P}_\theta) \approx \frac{I(\theta^\ast)}{2}\,(\theta - \theta^\ast)^2 .
$$

> **Key idea: Fisher information is curvature**
>
> The Fisher information $I(\theta^\ast)$ is the curvature at its minimum of the function that maximum likelihood is trying to minimize. Large information means a sharp valley and a precise estimator; small information means a flat valley and an imprecise one. The minus sign in $-\mathbb{E}[\ell'']$ only reflects that the likelihood is maximized while the KL divergence is minimized: flipping a curve upside down does not change how curved it is.

<!-- visual:f6-1 -->

The figure draws the Bernoulli divergence $\mathrm{KL}(\mathrm{Ber}(p^\ast), \mathrm{Ber}(p)) = p^\ast\log(p^\ast/p) + (1 - p^\ast)\log((1 - p^\ast)/(1 - p))$ as a function of $p$ for two true values, $p^\ast = 0.5$ and $p^\ast = 0.1$, together with the parabolas $\frac{I(p^\ast)}{2}(p - p^\ast)^2$. Notice two things. First, near its minimum each curve hugs its parabola: at $p^\ast = 0.5$ and $p = 0.6$ the divergence is $0.02041$ and the parabola $2 \times 0.01 = 0.02$. Second, the valley at $p^\ast = 0.1$ is the narrower one, with curvature $11.11$ against $4$: the data distinguish $p = 0.1$ from its neighbours more sharply than they distinguish $p = 0.5$ from its neighbours. Farther from the minimum the parabola is only a guide; at $p^\ast = 0.1$ and $p = 0.15$ the divergence is $0.0109$ while the parabola gives $0.0139$. The theorem of Section 6.5 only uses the bottom of the valley.

The analogy of the valley has a limit worth stating. A marble in a valley rolls to the bottom; the MLE does not roll anywhere, it is wherever the *random* dotted curve has its minimum. What the curvature controls is how far a given random perturbation can displace that minimum, and the precise statement requires the size of the perturbation too. That is why the final answer, $1/(n\,I(\theta^\ast))$, combines the curvature with the sample size, which governs the size of the wiggle.

### Information adds up over independent observations

So far $I(\theta)$ is the information of *one* observation. For the whole sample, the log-likelihood is the sum $\ell_n(\theta) = \sum_i \log f_\theta(X_i)$, so its second derivative is the sum of the second derivatives, and expectation is linear:

> **Proposition 6.5 (additivity)**
>
> For $n$ i.i.d. observations, $-\mathbb{E}_\theta[\ell_n''(\theta)] = n\,I(\theta)$. Equivalently, $\mathrm{Var}_\theta[\ell_n'(\theta)] = n\,I(\theta)$, because the scores of independent observations are independent and variances of independent terms add.

Doubling the sample doubles the information. Since precision will turn out to be one over information, this is the familiar rule that the variance of an estimator falls like $1/n$, now seen from the side of the likelihood.

### Information depends on how you label the parameter

Rigollet opens the Fisher-information lecture with a warning: the same family of distributions can be parametrized in many ways, and the information changes with the parametrization. His example is a Gaussian model with known mean 0, where the parameter of interest could be $\sigma$, or $\sigma^2$, or $\sigma^4$, and so on. Let us compute two of them.

With parameter $\sigma > 0$: $\ell(\sigma) = -\log\sigma - \frac12\log(2\pi) - X^2/(2\sigma^2)$, so $\ell'(\sigma) = -1/\sigma + X^2/\sigma^3$ and $\ell''(\sigma) = 1/\sigma^2 - 3X^2/\sigma^4$. With $\mathbb{E}[X^2] = \sigma^2$: $I(\sigma) = -1/\sigma^2 + 3/\sigma^2 = 2/\sigma^2$.

With parameter $v = \sigma^2 > 0$: $\ell(v) = -\frac12\log v - \frac12\log(2\pi) - X^2/(2v)$, so $\ell'(v) = -1/(2v) + X^2/(2v^2)$ and $\ell''(v) = 1/(2v^2) - X^2/v^3$. With $\mathbb{E}[X^2] = v$: $I(v) = -1/(2v^2) + 1/v^2 = 1/(2v^2) = 1/(2\sigma^4)$.

At $\sigma = 2$ the first is $0.5$ and the second $1/32 = 0.03125$. Neither is "the" information of the model; each is the information *about that parameter*. The two are linked by a simple rule.

> **Proposition 6.6 (change of parameter)**
>
> Let $\eta = g(\theta)$ where $g$ is differentiable, one-to-one on $\Theta$, with $g'(\theta) \ne 0$. If the same family is labelled by $\eta$, its Fisher information at $\eta = g(\theta)$ is
>
> $\displaystyle \tilde I(\eta) = \frac{I(\theta)}{g'(\theta)^2}.$

**Proof.** In the new labelling, the density with label $\eta$ is $f_{g^{-1}(\eta)}$, so the log-likelihood is $\tilde\ell(\eta) = \ell(g^{-1}(\eta))$. By the chain rule and the derivative of an inverse function, $\tilde\ell'(\eta) = \ell'(\theta)\cdot\frac{d\theta}{d\eta} = \ell'(\theta)/g'(\theta)$, where $\theta = g^{-1}(\eta)$. The data distribution is the same under both labels, so taking the variance, $\tilde I(\eta) = \mathrm{Var}[\ell'(\theta)]/g'(\theta)^2 = I(\theta)/g'(\theta)^2$. ∎

Check on the Gaussian: $g(\sigma) = \sigma^2$, $g'(\sigma) = 2\sigma$, and $I(\sigma)/g'(\sigma)^2 = (2/\sigma^2)/(4\sigma^2) = 1/(2\sigma^4)$, which is $I(v)$. Section 6.7 will show that this rule is exactly what makes the delta method and the asymptotic normality theorem consistent with each other.

### When the definition breaks: a moving support

The hypotheses of Lemma 6.2 included a support that does not depend on the parameter. Here is what goes wrong without it. Take the uniform model on $[0, \theta]$, $\theta > 0$, with $f_\theta(x) = 1/\theta$ for $0 \le x \le \theta$ and $0$ otherwise. For data drawn from $\mathbb{P}_\theta$ we always have $X \le \theta$, so near the true $\theta$ the log-likelihood is $\ell(\theta) = -\log\theta$, and

$$
\ell'(\theta) = -\frac1\theta, \qquad \ell''(\theta) = \frac{1}{\theta^2} .
$$

The score is a constant: its mean is $-1/\theta \ne 0$ and its variance is $0$. Minus the expected second derivative is $-1/\theta^2 < 0$, a negative "information". The two forms of Definition 6.3 disagree, and neither describes anything sensible. The broken step is $(\star)$. Since $\int_0^\theta (1/\theta)\,dx = 1$, its derivative is 0, but the integral of the derivative is $\int_0^\theta (-1/\theta^2)\,dx = -1/\theta$. The difference, $1/\theta$, comes from the moving upper endpoint: differentiating an integral whose limit depends on $\theta$ produces an extra boundary term, here $f_\theta(\theta) = 1/\theta$. Exercise 9 asks you to write this out. Section 6.6 shows that for this model the MLE is not asymptotically Gaussian either; it is much better than Gaussian.

## 6.4 Several parameters: the Fisher information matrix

### Gradients and Hessians

When $\theta = (\theta_1, \ldots, \theta_d) \in \Theta \subset \mathbb{R}^d$, the derivative of $\ell$ is replaced by its **gradient**, the column vector $\nabla\ell(\theta)$ with entries $\partial\ell/\partial\theta_j$, and the second derivative by the **Hessian** $\nabla^2\ell(\theta)$, the $d \times d$ matrix with entries $\partial^2\ell/\partial\theta_j\partial\theta_k$. Because mixed partial derivatives of a twice continuously differentiable function do not depend on the order of differentiation, the Hessian is symmetric.

The lecture explains why the multivariate Fisher information must be a $d \times d$ matrix: the slide's definition is built from the **outer product** $\nabla\ell\,\nabla\ell^\top$, a column vector times a row vector, which is $d \times d$.

> **Definition 6.7 (Fisher information matrix)**
>
> For $\Theta \subset \mathbb{R}^d$ and $\ell$ twice differentiable, under regularity conditions,
>
> $\displaystyle I(\theta) = \mathbb{E}_\theta\big[\nabla\ell(\theta)\nabla\ell(\theta)^\top\big] - \mathbb{E}_\theta\big[\nabla\ell(\theta)\big]\,\mathbb{E}_\theta\big[\nabla\ell(\theta)\big]^\top = -\mathbb{E}_\theta\big[\nabla^2\ell(\theta)\big].$

The first expression is, by definition, the covariance matrix of the random vector $\nabla\ell(\theta)$: expectation of the outer product minus the outer product of the expectations. Rigollet makes this remark in the lecture where Fisher information first appears. Entry by entry, the definition reads

$$
I_{jk}(\theta) = \mathrm{Cov}_\theta\Big(\frac{\partial\ell}{\partial\theta_j}, \frac{\partial\ell}{\partial\theta_k}\Big) = -\mathbb{E}_\theta\Big[\frac{\partial^2\ell}{\partial\theta_j\,\partial\theta_k}\Big] .
$$

For $d = 1$, the covariance matrix of a single random variable is its variance, and we recover Definition 6.3.

> **Theorem 6.8 (the matrix forms agree, and the matrix is positive semidefinite)**
>
> Under the conditions of Theorem 6.4 applied to each coordinate: (a) $\mathbb{E}_\theta[\nabla\ell(\theta)] = 0$; (b) the two expressions of Definition 6.7 are equal; (c) $I(\theta)$ is symmetric and positive semidefinite, that is $u^\top I(\theta) u \ge 0$ for every $u \in \mathbb{R}^d$.

**Proof.** (a) Fix a coordinate $j$. The proof of Lemma 6.2 goes through word for word with $\partial/\partial\theta_j$ in place of $d/d\theta$, because the other coordinates are simply held fixed.

(b) Fix $j$ and $k$. Differentiate $\partial\ell/\partial\theta_k = \partial_k f_\theta/f_\theta$ with respect to $\theta_j$ by the quotient rule (we abbreviate $\partial_k = \partial/\partial\theta_k$):

$$
\frac{\partial^2\ell}{\partial\theta_j\partial\theta_k} = \frac{\partial_j\partial_k f_\theta}{f_\theta} - \frac{\partial_j f_\theta\,\partial_k f_\theta}{f_\theta^2} .
$$

Take minus the expectation. The first term integrates to $-\int \partial_j\partial_k f_\theta\,dx = -\partial_j\partial_k\int f_\theta\,dx = 0$. The second gives $\int \partial_j f_\theta\,\partial_k f_\theta/f_\theta\,dx$. On the other side, since the mean of the gradient is zero by (a), $\mathrm{Cov}_\theta(\partial_j\ell, \partial_k\ell) = \mathbb{E}_\theta[\partial_j\ell\,\partial_k\ell] = \int (\partial_j f_\theta/f_\theta)(\partial_k f_\theta/f_\theta)f_\theta\,dx$, the same integral.

(c) Symmetry is clear from the covariance form. For any fixed $u \in \mathbb{R}^d$, the number $u^\top\nabla\ell(\theta)$ is a random variable, and by linearity its variance is $u^\top I(\theta) u$. A variance is never negative. ∎

The theorem of Section 6.5 needs more than (c): it needs $I(\theta^\ast)$ to be *invertible*, which for a positive semidefinite matrix means $u^\top I u > 0$ for every $u \ne 0$ (positive definite). In words: there is no direction $u$ in parameter space along which the score has zero variance, so no combination of parameters about which the data are silent.

> **Worked example 6.3: the Gaussian model with both parameters unknown**
>
> This is Problem Set 4, Problem 1, item 4, which insists that the second parameter is $\sigma^2$, not $\sigma$. Write $v = \sigma^2$ and $\theta = (\mu, v) \in \mathbb{R} \times (0, \infty)$. For one observation,
>
> $\displaystyle \ell(\mu, v) = -\tfrac12\log(2\pi) - \tfrac12\log v - \frac{(X - \mu)^2}{2v}.$
>
> *Gradient.* $\partial\ell/\partial\mu = (X - \mu)/v$ and $\partial\ell/\partial v = -1/(2v) + (X - \mu)^2/(2v^2)$. Both have mean zero, since $\mathbb{E}[X - \mu] = 0$ and $\mathbb{E}[(X - \mu)^2] = v$.
>
> *Hessian.* $\partial^2\ell/\partial\mu^2 = -1/v$; $\partial^2\ell/\partial\mu\partial v = -(X - \mu)/v^2$; $\partial^2\ell/\partial v^2 = 1/(2v^2) - (X - \mu)^2/v^3$.
>
> *Expectations.* $-\mathbb{E}[-1/v] = 1/v$; $-\mathbb{E}[-(X - \mu)/v^2] = 0$; $-\mathbb{E}[1/(2v^2) - (X - \mu)^2/v^3] = -1/(2v^2) + v/v^3 = 1/(2v^2)$. So
>
> $\displaystyle I(\mu, \sigma^2) = \begin{bmatrix} 1/\sigma^2 & 0\\ 0 & 1/(2\sigma^4)\end{bmatrix}, \qquad I(\mu, \sigma^2)^{-1} = \begin{bmatrix} \sigma^2 & 0\\ 0 & 2\sigma^4\end{bmatrix}.$
>
> At $\sigma^2 = 4$: $I = \mathrm{diag}(0.25, 0.03125)$ and $I^{-1} = \mathrm{diag}(4, 32)$. The bottom-right entry agrees with the one-parameter computation of Section 6.3, as it must: it is the same expectation. What the zero off-diagonal entry adds is that the asymptotic variance of the estimator of $v$ is $(I^{-1})_{22} = 1/I_{22} = 2v^2$ whether or not $\mu$ is known: not knowing $\mu$ costs nothing for $v$, *because* the off-diagonal entry is zero. When the matrix is not diagonal, $(I^{-1})_{22} > 1/I_{22}$ and unknown nuisance parameters do cost precision; Exercise 10 explores this.
>
> Sanity check of the variance form for the $(2, 2)$ entry: $\partial\ell/\partial v = (Z^2 - 1)/(2v)$ with $Z = (X - \mu)/\sqrt v \sim \mathcal{N}(0, 1)$, and $\mathrm{Var}(Z^2) = \mathbb{E}[Z^4] - 1 = 3 - 1 = 2$, so the variance is $2/(4v^2) = 1/(2v^2)$.

**The log-normal model** (Problem Set 4, Problem 1, item 6) needs no new work. Its density is $f_{\mu,\sigma^2}(x) = \frac{1}{x\sqrt{2\pi\sigma^2}}\exp\big(-(\ln x - \mu)^2/(2\sigma^2)\big)$ for $x > 0$. The log-likelihood is $-\log X$ plus the Gaussian log-likelihood evaluated at $\ln X$. The term $-\log X$ does not depend on the parameters, so it disappears from every derivative. Hence the MLE is the Gaussian MLE computed on the numbers $\ln X_i$, and the Fisher information is the same matrix $\mathrm{diag}(1/\sigma^2, 1/(2\sigma^4))$ (Exercise 5).

> **Worked example 6.4: three categories, a matrix that is not diagonal**
>
> An observation falls in category 1, 2 or 3 with probabilities $p$, $q$ and $r = 1 - p - q$. The parameter is $\theta = (p, q)$ with $p, q > 0$ and $p + q < 1$ (the third probability is determined by the other two). Write $A$, $B$, $C$ for the indicators of the three categories, so exactly one of them equals 1. Then
>
> $\displaystyle \ell(p, q) = A\log p + B\log q + C\log(1 - p - q).$
>
> *Gradient.* $\partial\ell/\partial p = A/p - C/r$ and $\partial\ell/\partial q = B/q - C/r$ (the derivative of $\log(1 - p - q)$ in $p$ is $-1/(1 - p - q)$).
>
> *Hessian.* $\partial^2\ell/\partial p^2 = -A/p^2 - C/r^2$; $\partial^2\ell/\partial p\,\partial q = -C/r^2$; $\partial^2\ell/\partial q^2 = -B/q^2 - C/r^2$.
>
> *Expectations*, using $\mathbb{E}[A] = p$, $\mathbb{E}[B] = q$, $\mathbb{E}[C] = r$:
>
> $\displaystyle I(p, q) = \begin{bmatrix} 1/p + 1/r & 1/r\\ 1/r & 1/q + 1/r\end{bmatrix}.$
>
> *Inverse.* The determinant is $(1/p + 1/r)(1/q + 1/r) - 1/r^2 = 1/(pq) + 1/(pr) + 1/(qr) = (r + q + p)/(pqr) = 1/(pqr)$. The inverse of a $2 \times 2$ matrix swaps the diagonal, negates the off-diagonal and divides by the determinant:
>
> $\displaystyle I^{-1} = pqr\begin{bmatrix} 1/q + 1/r & -1/r\\ -1/r & 1/p + 1/r\end{bmatrix} = \begin{bmatrix} p(q + r) & -pq\\ -pq & q(p + r)\end{bmatrix} = \begin{bmatrix} p(1-p) & -pq\\ -pq & q(1-q)\end{bmatrix}.$
>
> With $p = 0.5$, $q = 0.3$, $r = 0.2$: $I = \begin{bmatrix} 7 & 5\\ 5 & 8.333\end{bmatrix}$, determinant $1/(0.5 \times 0.3 \times 0.2) = 33.33$, and $I^{-1} = \begin{bmatrix} 0.25 & -0.15\\ -0.15 & 0.21\end{bmatrix}$.
>
> Look at $I^{-1}$: its entries are $\mathrm{Var}(A) = p(1-p)$, $\mathrm{Var}(B) = q(1-q)$ and $\mathrm{Cov}(A, B) = \mathbb{E}[AB] - pq = 0 - pq$ (an observation cannot be in two categories). It is the covariance matrix of the indicator vector $(A, B)$. Keep this in mind for the next section.

The information matrix is not diagonal, and the off-diagonal entry is positive: the score for $p$ and the score for $q$ are positively correlated, because a single observation in category 3 lowers both. The inverse has a negative off-diagonal entry: an estimate of $p$ that comes out too high tends to come with an estimate of $q$ that is too low, because the proportions must leave room for each other.

## 6.5 The asymptotic normality theorem for the MLE

### The statement

Here is the theorem that the whole chapter has been building toward, in the form of the course slides ("Maximum likelihood estimator (4)").

> **Theorem 6.9 (consistency and asymptotic normality of the MLE)**
>
> Let $\theta^\ast \in \Theta \subset \mathbb{R}^d$ be the true parameter, and let $\hat\theta_n^{MLE}$ be the maximum likelihood estimator based on $X_1, \ldots, X_n$ i.i.d. from $\mathbb{P}_{\theta^\ast}$. Assume:
>
> 1. the model is identified;
> 2. for all $\theta \in \Theta$, the support of $\mathbb{P}_\theta$ does not depend on $\theta$;
> 3. $\theta^\ast$ is not on the boundary of $\Theta$;
> 4. $I(\theta)$ is invertible in a neighbourhood of $\theta^\ast$;
> 5. a few more technical conditions.
>
> Then, with respect to $\mathbb{P}_{\theta^\ast}$,
>
> $\displaystyle \hat\theta_n^{MLE} \xrightarrow[n \to \infty]{\mathbb{P}} \theta^\ast \qquad\text{and}\qquad \sqrt n\,\big(\hat\theta_n^{MLE} - \theta^\ast\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_d\big(0, I(\theta^\ast)^{-1}\big).$

Here $\mathcal{N}_d(0, \Sigma)$ is the $d$-dimensional Gaussian distribution with mean vector 0 and covariance matrix $\Sigma$, and $I(\theta^\ast)^{-1}$ is the inverse of the Fisher information matrix at the true parameter. For $d = 1$ the conclusion reads $\sqrt n(\hat\theta_n - \theta^\ast) \to \mathcal{N}(0, 1/I(\theta^\ast))$.

The first conclusion is consistency, proved in Chapter 5 by the KL argument. The second is the new one. In the vocabulary of Chapter 3 (Definition 3.7), it says that the MLE is asymptotically normal with asymptotic variance $1/I(\theta^\ast)$, or asymptotic covariance matrix $I(\theta^\ast)^{-1}$ in several dimensions.

### Reading the theorem

**It is a central limit theorem for something that is not an average.** Rigollet's comment in the lecture is that this is "remarkable": $\hat\theta_n$ "might not even have a closed form", and yet it behaves like the average of a CLT. Even when the MLE *is* an average, the theorem tells us its asymptotic variance without computing the variance of anything: it is read off the Fisher information.

**One over the curvature.** In one dimension the asymptotic variance is $1/I(\theta^\ast)$, one over the curvature of Section 6.3. A flat valley (small information) gives a large variance; a sharp valley gives a small one. Rigollet points out that there are no fudge factors in the formula, no $\sqrt{2\pi}$ and no constants: "It's all in there, all in the curvature." The information is evaluated at the true parameter $\theta^\ast$, the bottom of the valley.

**Quadratic risk.** If the error $\hat\theta_n - \theta^\ast$ is approximately $\mathcal{N}(0, 1/(n\,I(\theta^\ast)))$, its mean is approximately 0 and the quadratic risk of Chapter 3, $\mathbb{E}[(\hat\theta_n - \theta^\ast)^2]$, is approximately the variance:

$$
\mathbb{E}\big[(\hat\theta_n - \theta^\ast)^2\big] \approx \frac{1}{n\,I(\theta^\ast)} .
$$

This is how the lecture answers a student's question about the risk. It is a heuristic, not a consequence of the theorem: convergence in distribution does not by itself imply convergence of second moments, so for each finite $n$ there are corrections, which the lecture acknowledges ("There must be constants, because everything is asymptotic"). In the models below the approximation is excellent.

### Checking the theorem on models we already understand

Before trusting a new theorem, test it where we know the answer from Chapters 2 to 4.

- **Bernoulli.** The MLE is $\bar X_n$ (Chapter 5). The CLT gives asymptotic variance $\mathrm{Var}(X) = p(1-p)$. The theorem gives $1/I(p) = p(1-p)$. They agree.
- **Poisson.** The MLE is $\bar X_n$. The CLT gives $\mathrm{Var}(X) = \lambda$; the theorem gives $1/I(\lambda) = \lambda$. They agree.
- **Exponential.** The MLE is $\hat\lambda = 1/\bar X_n$, not an average. Chapter 2 (Section 2.10) obtained its limit with the delta method: $\sqrt n(\bar X_n - 1/\lambda) \to \mathcal{N}(0, 1/\lambda^2)$ and $g(x) = 1/x$ has $g'(1/\lambda) = -\lambda^2$, so the asymptotic variance is $\lambda^4 \cdot 1/\lambda^2 = \lambda^2$. The theorem gives $1/I(\lambda) = \lambda^2$. They agree.
- **Gaussian.** The MLE is $(\bar X_n, S_n)$ with $S_n = \frac1n\sum(X_i - \bar X_n)^2$. The theorem predicts asymptotic covariance $\mathrm{diag}(\sigma^2, 2\sigma^4)$. Check the $(2, 2)$ entry: $S_n = \frac1n\sum(X_i - \mu)^2 - (\bar X_n - \mu)^2$, and $\sqrt n(\bar X_n - \mu)^2 = (\sqrt n(\bar X_n - \mu))\cdot(\bar X_n - \mu) \to 0$ in probability by Slutsky. So $\sqrt n(S_n - \sigma^2)$ has the same limit as $\sqrt n\big(\frac1n\sum(X_i - \mu)^2 - \sigma^2\big)$, an average of i.i.d. terms $(X_i - \mu)^2$ with variance $\mathbb{E}[(X - \mu)^4] - \sigma^4 = 3\sigma^4 - \sigma^4 = 2\sigma^4$. The zero off-diagonal entry corresponds to $\mathrm{Cov}(X - \mu, (X - \mu)^2) = \mathbb{E}[(X - \mu)^3] = 0$. They agree.
- **Three categories.** The MLE is the vector of sample proportions $(\hat p, \hat q)$, an average of the indicator vectors $(A_i, B_i)$. The multivariate CLT, which the lecture introduces in the method-of-moments part, gives asymptotic covariance equal to the covariance matrix of $(A, B)$. Worked example 6.4 found that $I(p, q)^{-1}$ is exactly that matrix. They agree.

Five models, five agreements. In each case the theorem saved nothing, because a CLT was available. Its value is in the models where no CLT is available, and Worked example 6.6 below is one.

### Why the theorem is true: a proof sketch

The course states the theorem without proof; the lecture says the conditions are "given for granted". The core of the argument, however, uses only the tools of Chapter 2, and seeing it explains *why* the asymptotic variance is one over the information. *Beyond the slides:* here is the sketch for $d = 1$, assuming that the log-likelihood is twice continuously differentiable and that $\hat\theta_n$ solves $\ell_n'(\hat\theta_n) = 0$.

**Step 1: expand the score equation.** Because $\theta^\ast$ is interior (condition 3) and $\hat\theta_n \to \theta^\ast$ (consistency), with probability tending to 1 the maximum is an interior point and the derivative vanishes there. By the mean value theorem applied to $\ell_n'$, there is a point $\tilde\theta_n$ between $\hat\theta_n$ and $\theta^\ast$ with

$$
0 = \ell_n'(\hat\theta_n) = \ell_n'(\theta^\ast) + \ell_n''(\tilde\theta_n)\,(\hat\theta_n - \theta^\ast) .
$$

**Step 2: solve and rescale.** Solving for the error and multiplying by $\sqrt n$, after dividing numerator and denominator by suitable powers of $n$:

$$
\sqrt n\,(\hat\theta_n - \theta^\ast) = \frac{\frac{1}{\sqrt n}\,\ell_n'(\theta^\ast)}{-\frac1n\,\ell_n''(\tilde\theta_n)} .
$$

**Step 3: the numerator is a CLT.** $\ell_n'(\theta^\ast) = \sum_{i=1}^n \frac{\partial}{\partial\theta}\log f_{\theta^\ast}(X_i)$ is a sum of i.i.d. scores. By Lemma 6.2 each has mean 0, and by Definition 6.3 each has variance $I(\theta^\ast)$. So $\frac{1}{\sqrt n}\ell_n'(\theta^\ast) = \sqrt n\,(\text{average of the scores} - 0) \to \mathcal{N}(0, I(\theta^\ast))$ by the central limit theorem.

**Step 4: the denominator is a law of large numbers.** $-\frac1n\ell_n''(\theta^\ast)$ is the average of the i.i.d. variables $-\frac{\partial^2}{\partial\theta^2}\log f_{\theta^\ast}(X_i)$, whose mean is $I(\theta^\ast)$ by the second form of Definition 6.3. So it converges in probability to $I(\theta^\ast)$. The denominator actually has $\tilde\theta_n$ instead of $\theta^\ast$; since $\tilde\theta_n \to \theta^\ast$, replacing one by the other changes the limit by nothing *provided* $\ell''$ does not vary too wildly near $\theta^\ast$. This is one of the "few more technical conditions" (for instance, a bound on the third derivative by an integrable function).

**Step 5: Slutsky.** The numerator converges in distribution to $W \sim \mathcal{N}(0, I(\theta^\ast))$ and the denominator converges in probability to the nonzero constant $I(\theta^\ast)$ (condition 4 is used here). By Slutsky's theorem (Chapter 2, Section 2.9) the ratio converges in distribution to $W/I(\theta^\ast)$, which is Gaussian with mean 0 and variance $I(\theta^\ast)/I(\theta^\ast)^2 = 1/I(\theta^\ast)$. ∎

The two forms of the Fisher information play two different roles here. The *variance* form governs the size of the random push (the numerator); the *second-derivative* form governs the curvature that resists it (the denominator). Theorem 6.4 says that the two are the same number, which is why one of them cancels and leaves $1/I$. If they were different, the asymptotic variance would be "variance of the score divided by the square of the curvature", and that is precisely what happens when the model is wrong (misspecified), a situation outside this course.

Numerical sanity check on the Bernoulli model, where every step is explicit: $\ell_n'(p) = \sum_i (X_i - p)/(p(1-p)) = n(\bar X_n - p)/(p(1-p))$, so the numerator of Step 2 is $\sqrt n(\bar X_n - p)/(p(1-p))$, with variance $p(1-p)/(p(1-p))^2 = 1/(p(1-p)) = I(p)$, as Step 3 says. At $p = 0.2$ that is $6.25$.

### Using the theorem: error bars for an MLE

The theorem says that $\hat\theta_n$ is approximately $\mathcal{N}(\theta^\ast, 1/(n\,I(\theta^\ast)))$, but $I(\theta^\ast)$ depends on the unknown $\theta^\ast$. Chapter 4 met the same problem for the Bernoulli variance $p(1-p)$, and its third remedy applies here without change. If $I$ is continuous and positive, then $I(\hat\theta_n) \to I(\theta^\ast)$ in probability by consistency and the continuous mapping theorem, and Slutsky's theorem gives

$$
\sqrt{n\,I(\hat\theta_n)}\;\big(\hat\theta_n - \theta^\ast\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}(0, 1) .
$$

Consequently, with $q_{\alpha/2}$ the $(1 - \alpha/2)$-quantile of $\mathcal{N}(0, 1)$,

$$
\Big[\hat\theta_n - \frac{q_{\alpha/2}}{\sqrt{n\,I(\hat\theta_n)}},\; \hat\theta_n + \frac{q_{\alpha/2}}{\sqrt{n\,I(\hat\theta_n)}}\Big]
$$

is a confidence interval of asymptotic level $1 - \alpha$ for $\theta^\ast$. The quantity $1/\sqrt{n\,I(\hat\theta_n)}$ is the estimated **standard error** of the MLE.

> **Worked example 6.5: error bars for a call centre and for a bus stop**
>
> *Call centre.* Over $n = 50$ days, a help desk receives 160 calls, modelled as i.i.d. Poisson counts. The MLE is $\hat\lambda = \bar X_n = 3.2$ calls per day. With $I(\lambda) = 1/\lambda$, the standard error is $1/\sqrt{n\,I(\hat\lambda)} = \sqrt{\hat\lambda/n} = \sqrt{3.2/50} = \sqrt{0.064} = 0.2530$. The 95% interval is $3.2 \pm 1.96 \times 0.2530 = 3.2 \pm 0.4958$, that is $[2.704, 3.696]$.
>
> *Bus stop.* Forty waiting times, modelled as i.i.d. exponential, average $\bar X_n = 2.5$ minutes. The MLE of the rate is $\hat\lambda = 1/2.5 = 0.4$ per minute. With $I(\lambda) = 1/\lambda^2$, the standard error is $\hat\lambda/\sqrt n = 0.4/\sqrt{40} = 0.06325$, and the 95% interval is $0.4 \pm 0.1240$, that is $[0.276, 0.524]$. This is the plug-in interval of Chapter 2, recovered here without any delta method: the Fisher information did the work.

### An MLE with no formula

*Beyond the course:* the following model is not in the course materials, but it shows the theorem doing something that no earlier chapter could do.

> **Worked example 6.6: the centre of a Cauchy distribution**
>
> The Cauchy location model has density $f_\theta(x) = \frac{1}{\pi(1 + (x - \theta)^2)}$, $\theta \in \mathbb{R}$. Its tails are so heavy that it has no mean, so $\bar X_n$ is useless (the average of $n$ Cauchy variables is again Cauchy, no more concentrated than one observation). The MLE solves $\sum_i \frac{X_i - \theta}{1 + (X_i - \theta)^2} = 0$, an equation with no closed-form solution, found numerically.
>
> *Fisher information.* $\ell(\theta) = -\log\pi - \log(1 + (X - \theta)^2)$, so $\ell'(\theta) = 2(X - \theta)/(1 + (X - \theta)^2)$. With $U = X - \theta$, which has the standard Cauchy density under $\mathbb{P}_\theta$,
>
> $\displaystyle I(\theta) = \mathbb{E}\Big[\frac{4U^2}{(1 + U^2)^2}\Big] = \frac{4}{\pi}\int_{-\infty}^{\infty}\frac{u^2}{(1 + u^2)^3}\,du = \frac4\pi\cdot\frac\pi8 = \frac12.$
>
> (The integral $\int u^2(1 + u^2)^{-3}\,du = \pi/8$ follows from the substitution $u = \tan t$, which turns it into $\int_{-\pi/2}^{\pi/2}\sin^2 t\cos^2 t\,dt = \pi/8$.)
>
> *Conclusion.* The support is all of $\mathbb{R}$ for every $\theta$, the parameter space is open, and $I = 1/2 > 0$, so Theorem 6.9 applies: $\sqrt n(\hat\theta_n - \theta^\ast) \to \mathcal{N}(0, 2)$. The information does not depend on $\theta$, so no plug-in is needed: with $n = 100$ observations the 95% interval is $\hat\theta_n \pm 1.96\sqrt{2/100} = \hat\theta_n \pm 0.2772$.
>
> *Comparison.* The sample median is another sensible estimator of $\theta$. A standard result (not in the course) gives its asymptotic variance as $1/(4f_0(0)^2) = \pi^2/4 \approx 2.467$, larger than $2$. The ratio $2/2.467 = 8/\pi^2 \approx 0.81$ says that the median needs about 23% more observations to match the MLE's precision.

### See it happen

<!-- visual:i6-1 -->

The interactive draws many independent samples of size $n$ from a model you choose, computes the MLE for each, and plots the histogram of the rescaled errors $\sqrt n(\hat\theta_n - \theta^\ast)$ over the Gaussian density $\mathcal{N}(0, 1/I(\theta^\ast))$ that Theorem 6.9 predicts. Start with the default, Bernoulli with $p = 0.3$ and $n = 50$: the predicted variance is $1/I(0.3) = 0.21$, the histogram is lumpy (only 51 possible values of $\bar X_n$) but follows the curve. Raise $n$ and watch the lumps smooth out. Switch to the exponential model with small $n$ and notice a right skew that fades as $n$ grows: the delta-method curvature of $1/x$ at work. Finally switch to the uniform model. The histogram piles up on one side of zero and does not resemble the curve at all, and the readout of $n$ times the empirical variance heads to zero. The next section explains why.

## 6.6 The regularity conditions, one at a time

The lecture calls the list of hypotheses "your typical 1950s statistics paper that has like one page of assumptions", and then argues that, for the MLE, they really are needed. The best way to understand a hypothesis is to watch the conclusion fail when it is removed. We take the four named conditions in turn.

### Condition 1: the model is identified

Rigollet's comment: it "better be, because I'm trying to estimate theta and not P theta." If two parameters $\theta \ne \theta'$ give the same distribution, the KL function of Section 6.3 has (at least) two minima, and the data cannot choose between them, however many we collect. Worked example 3.2 of Chapter 3 is such a model: observing only whether Gaussian variables are positive reveals $\mu/\sigma$ but not $\mu$ and $\sigma$ separately. There, every point on the line $\mu/\sigma = \text{constant}$ has the same likelihood, so the MLE is not even unique, and consistency is impossible.

Non-identifiability also shows up in the Fisher information. In that model the log-likelihood depends on $(\mu, \sigma)$ only through $t = \mu/\sigma$, so by the chain rule the gradient is $\ell'(t)\,(1/\sigma, -\mu/\sigma^2)$, always a multiple of one fixed vector. The information matrix is then $\mathrm{Var}[\ell'(t)]$ times the outer product of that vector with itself, a matrix of rank 1, which is not invertible: along the direction $u = (\mu, \sigma)$, perpendicular to $(1/\sigma, -\mu/\sigma^2)$, we get $u^\top I u = 0$. Condition 4 fails as well.

### Condition 2: the support does not depend on the parameter

The lecture explains this condition through the KL divergence: it contains the logarithm of a ratio of densities, and when the supports move, one of them can be 0 where the other is not, and "the log of 0 is a slightly annoying quantity to play with". Section 6.3 showed the other side of the damage: for the uniform model the "Fisher information" is not a well-defined positive number.

What happens to the MLE? For the uniform model on $[0, \theta]$ the MLE is the sample maximum $M_n$ (Chapter 5), and Chapter 3 (Section 3.11) proved that

$$
n\Big(1 - \frac{M_n}{\theta^\ast}\Big) \xrightarrow[n \to \infty]{(d)} \mathrm{Exp}(1) .
$$

The error is of order $1/n$, not $1/\sqrt n$, and the limit is exponential and one-sided ($M_n$ never overshoots), not Gaussian. The estimator is *better* than the theorem would promise, because a sharp edge in the density is much easier to locate than a smooth bump. But the theorem does not describe it.

The shifted exponential distribution of Problem Set 4, Problem 1, item 5 is another example. Its density $\lambda e^{-\lambda(x - a)}\mathbf{1}_{x \ge a}$ has support $[a, \infty)$, which moves with $a$. The MLE of $a$ is the sample minimum $\min_i X_i$, and $n(\min_i X_i - a)$ has *exactly* the $\mathrm{Exp}(\lambda)$ distribution for every $n$ (Exercise 6). Again the rate is $n$, the limit is not Gaussian, and the question "is the Fisher information well defined?" has the answer *no* for the parameter $a$.

### Condition 3: the true parameter is not on the boundary

Rigollet's reason: "We're talking about derivatives." At a boundary point the likelihood can be maximized simply because it cannot go further, without the derivative being zero, so the expansion of Step 1 in the proof sketch is unavailable.

Here is a clean example. Observe $X_i \sim \mathcal{N}(\theta, 1)$, but suppose we know that $\theta \ge 0$, so $\Theta = [0, \infty)$, and suppose the truth is the boundary value $\theta^\ast = 0$. The log-likelihood $-\frac12\sum_i(X_i - \theta)^2 + \text{const}$ is a downward parabola in $\theta$ with vertex at $\bar X_n$. On $[0, \infty)$ its maximum is at $\bar X_n$ if $\bar X_n \ge 0$, and at $0$ otherwise. So

$$
\hat\theta_n = \max(\bar X_n, 0), \qquad \sqrt n\,\hat\theta_n = \max(\sqrt n\,\bar X_n, 0) .
$$

Under $\theta^\ast = 0$, $\sqrt n\,\bar X_n$ is *exactly* $\mathcal{N}(0, 1)$, so $\sqrt n(\hat\theta_n - \theta^\ast)$ has, for every $n$, the distribution of $\max(Z, 0)$ with $Z \sim \mathcal{N}(0, 1)$: a point mass of $1/2$ at zero, plus the right half of a Gaussian. That is not a Gaussian distribution. The information $I(\theta) = 1$ is perfectly fine; the boundary alone breaks the conclusion. (Exercise 16 computes its mean and variance.) At any interior point $\theta^\ast > 0$, by contrast, $\bar X_n > 0$ with probability tending to 1 and the theorem holds.

### Condition 4: the information is invertible

In one dimension, invertible means nonzero, as the lecture's exchange with the students establishes: the determinant of a $1 \times 1$ matrix is the number itself. Zero information means zero curvature at the bottom of the valley: the KL divergence is flat to second order. Rigollet describes what happens then. If the quadratic term of the Taylor expansion vanishes and the quartic term is the first nonzero one, the rate becomes $n^{1/4}$ instead of $\sqrt n$; with even more vanishing terms the rate gets slower still.

A concrete instance (*an author's example illustrating the lecture's remark*): observe $X_i \sim \mathcal{N}(\theta^3, 1)$ with $\theta \in \mathbb{R}$. The model is identified (cubing is one-to-one), the support is $\mathbb{R}$, and every point is interior. The score is $\ell'(\theta) = 3\theta^2(X - \theta^3)$, so $I(\theta) = 9\theta^4\,\mathrm{Var}(X) = 9\theta^4$, which vanishes at $\theta = 0$. The KL divergence between $\mathcal{N}(0, 1)$ and $\mathcal{N}(\theta^3, 1)$ is $\theta^6/2$: flat to fifth order. The MLE is $\hat\theta_n = \bar X_n^{1/3}$ (real cube root), and at $\theta^\ast = 0$,

$$
n^{1/6}\,\hat\theta_n = \big(\sqrt n\,\bar X_n\big)^{1/3} \sim Z^{1/3}, \qquad Z \sim \mathcal{N}(0, 1) ,
$$

exactly, for every $n$. The rate is $n^{1/6}$, much slower than $\sqrt n$, and the limit $Z^{1/3}$ is not Gaussian: its density vanishes at zero and has two humps. With a divergence of order $\theta^{2k}$, the rate is $n^{1/(2k)}$; the lecture's quartic case is $k = 2$ and this one is $k = 3$. Exercise 17 completes the analysis, including the healthy case $\theta^\ast \ne 0$.

### Condition 5: "a few more technical conditions"

The slides do not list them, and neither does the lecture, beyond noting that the proof of Theorem 6.4 already used one of them: moving derivatives inside integrals. Typical additional requirements are that the log-likelihood be twice (sometimes three times) continuously differentiable in $\theta$, and that its derivatives be bounded near $\theta^\ast$ by an integrable function of $X$, so that the replacement of $\tilde\theta_n$ by $\theta^\ast$ in Step 4 of the proof sketch is legitimate. In the models of this course these conditions hold, and the lecture's rule of thumb about exchanging derivatives and integrals, in the earlier lecture where Fisher information first appears, is that it "always works until it doesn't", which in practice means a contrived calculus example.

<!-- visual:f6-2 -->

The figure collects the four limits side by side, each for the correctly rescaled error. In the regular case (top left, Bernoulli with $p^\ast = 0.3$) the limit of $\sqrt n(\hat p - p^\ast)$ is the Gaussian $\mathcal{N}(0, 0.21)$. With a moving support (top right) the limit of $n(1 - M_n/\theta^\ast)$ is the exponential density $e^{-t}$ on $t \ge 0$, lopsided and at a faster scale. On the boundary (bottom left) the limit of $\sqrt n\,\hat\theta_n$ is half a point mass at zero, drawn as a spike of height $1/2$, plus half a Gaussian. With zero information (bottom right) the limit of $n^{1/6}\hat\theta_n$ is $Z^{1/3}$, whose density $3w^2\varphi(w^3)$ is zero at $w = 0$, where $\varphi$ is the standard Gaussian density. Only the first panel is what Theorem 6.9 describes. Notice also the horizontal labels: two of the four panels (moving support, rescaled by $n$, and zero information, rescaled by $n^{1/6}$) use a scale other than $\sqrt n$; the boundary panel keeps the scale $\sqrt n$ but its limit is still not Gaussian.

> **Warning: what the theorem does not say**
>
> Theorem 6.9 is asymptotic and pointwise. It does not say how large $n$ must be, and the required $n$ can depend on $\theta^\ast$: for the Bernoulli model with $p^\ast$ close to 0, the histogram of $\sqrt n(\hat p - p^\ast)$ stays visibly skewed until $np^\ast$ is reasonably large. It also says nothing when the model is wrong. And it assumes that you have found the *global* maximizer of the likelihood; a numerical optimizer that stops at a local maximum, a real danger in the Cauchy model, produces an estimator the theorem does not cover.

## 6.7 Functions of the parameter: the delta method meets the MLE

### One parameter

We rarely care only about the parameter in which the model happens to be written. A pollster estimates $p$ but reports odds; an engineer estimates a failure rate $\lambda$ but wants the mean lifetime $1/\lambda$ or the probability $e^{-\lambda t}$ of surviving past time $t$. The lecture that finishes the MLE chapter recalls the tool for this: the delta method of Chapter 2 turns a central limit theorem for $\hat\theta_n$ into one for $g(\hat\theta_n)$, at the price of the factor $g'(\theta)^2$ in the variance. Theorem 6.9 provides the central limit theorem, so the two combine at once.

> **Corollary 6.10 (delta method for the MLE)**
>
> Under the hypotheses of Theorem 6.9 with $d = 1$, let $g$ be continuously differentiable at $\theta^\ast$ with $g'(\theta^\ast) \ne 0$. Then
>
> $\displaystyle \sqrt n\,\Big(g\big(\hat\theta_n^{MLE}\big) - g(\theta^\ast)\Big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}\Big(0, \frac{g'(\theta^\ast)^2}{I(\theta^\ast)}\Big).$

**Proof.** Theorem 6.9 gives $\sqrt n(\hat\theta_n - \theta^\ast) \to \mathcal{N}(0, \sigma^2)$ with $\sigma^2 = 1/I(\theta^\ast) > 0$. The delta method (Theorem 2.10) with $Z_n = \hat\theta_n$ and $\theta = \theta^\ast$ gives the limit $\mathcal{N}(0, g'(\theta^\ast)^2\sigma^2)$. ∎

(The condition $g'(\theta^\ast) \ne 0$ is there to keep the limit a genuine Gaussian; Chapter 3 discussed what happens to $\bar X_n(1 - \bar X_n)$ at $p = 1/2$, where the derivative vanishes and the limit degenerates.)

### Why this agrees with a change of parameter

There is a second way to get the same answer, and checking that it *is* the same answer is a good test of everything so far. Relabel the model by $\eta = g(\theta)$ with $g$ one-to-one. The likelihood of the data at label $\eta$ is the likelihood at $\theta = g^{-1}(\eta)$, so maximizing over $\eta$ is the same as maximizing over $\theta$ and then applying $g$: **the MLE of $g(\theta)$ is $g(\hat\theta_n)$**. (This is the invariance property of the MLE; it holds for any one-to-one $g$, and it is why Chapter 5's MLE of $1/\lambda$ in the exponential model is $\bar X_n$ when the MLE of $\lambda$ is $1/\bar X_n$.) Now apply Theorem 6.9 directly in the new labelling. The asymptotic variance is $1/\tilde I(\eta)$, and by Proposition 6.6, $1/\tilde I(\eta) = g'(\theta)^2/I(\theta)$: exactly the variance of Corollary 6.10. The delta method and the change-of-parameter rule are two faces of the same chain rule.

This also resolves Rigollet's remark that some parametrizations are "more or less informative" than others. Information about $\sigma^2$ is not information about $\sigma$; each comes with its own unit, and the conversion factor is $g'^2$. What does not depend on the labelling is the precision of any *fixed* quantity of interest, such as the probability of a given event: however you parametrize, the MLE of that probability is the same number with the same asymptotic variance.

> **Worked example 6.7: odds and log-odds**
>
> In a sample of $n = 400$ customers, 120 click on an advertisement, so $\hat p = 0.3$. Marketing teams often work with the *log-odds* $g(p) = \log\frac{p}{1-p}$, because it takes values in all of $\mathbb{R}$ and because effects on it combine additively (Chapter 15's logistic regression is built on it).
>
> *Derivative.* $g(p) = \log p - \log(1 - p)$, so $g'(p) = \frac1p + \frac{1}{1 - p} = \frac{1}{p(1 - p)}$.
>
> *Asymptotic variance.* $g'(p)^2/I(p) = \frac{1}{p^2(1-p)^2}\cdot p(1-p) = \frac{1}{p(1-p)}$. In words, the log-odds estimate has asymptotic variance equal to the Fisher information of $p$: curvature and variance have traded places.
>
> *Interval.* Plug in $\hat p$: the standard error is $1/\sqrt{n\hat p(1 - \hat p)} = 1/\sqrt{400 \times 0.21} = 1/\sqrt{84} = 0.1091$. The estimate is $g(0.3) = \log(0.3/0.7) = -0.8473$, so the 95% interval for the log-odds is $-0.8473 \pm 1.96 \times 0.1091 = [-1.0612, -0.6334]$.
>
> *Back to $p$.* The inverse map is $p = e^a/(1 + e^a)$, which is increasing, so it maps the interval to an interval: $[0.2571, 0.3467]$. Compare with the direct interval for $p$ from Chapter 4, $0.3 \pm 1.96\sqrt{0.21/400} = [0.2551, 0.3449]$. The two have almost the same length, but the transformed one is asymmetric about $0.3$: it reaches $0.0429$ below and $0.0467$ above.

<!-- visual:f6-3 -->

The figure shows where the asymmetry comes from. The curve is $a = \log(p/(1-p))$. The symmetric interval on the vertical (log-odds) axis is carried across to the curve and down to the $p$ axis. Notice that on $(0, 1/2)$ the curve is concave: steep near $p = 0$ and flattening toward $p = 1/2$ (its slope $1/(p(1-p))$ decreases there). So equal steps in $a$ correspond to slightly larger steps in $p$ on the side nearer $1/2$. The transformed interval is therefore pulled toward $1/2$, like the interval of Chapter 4 obtained by solving the quadratic inequality, and unlike the plug-in interval it can never leave $(0, 1)$.

### Several parameters: the multivariate delta method

With $d$ parameters and a function $g : \mathbb{R}^d \to \mathbb{R}^k$, the lecture's recipe is to replace the derivative by the gradient and to write the one-dimensional factor $g'^2\sigma^2$ symmetrically, as $g' \cdot \sigma^2 \cdot g'$, so that "half of the square" sits on each side. Following the lecture's convention, $\nabla g(\theta)$ is the $d \times k$ matrix whose $j$-th column is the gradient of the $j$-th coordinate function $g_j$.

> **Corollary 6.11 (multivariate delta method for the MLE)**
>
> Under the hypotheses of Theorem 6.9, let $g : \Theta \to \mathbb{R}^k$ be continuously differentiable at $\theta^\ast$. Then
>
> $\displaystyle \sqrt n\,\Big(g\big(\hat\theta_n^{MLE}\big) - g(\theta^\ast)\Big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_k\Big(0,\; \nabla g(\theta^\ast)^\top I(\theta^\ast)^{-1}\,\nabla g(\theta^\ast)\Big).$

The course states the multivariate delta method without proof (the lecture calls it a "very straightforward extension") and uses it again for the method of moments in Chapter 7 and for tests of implicit hypotheses in Chapter 9, where $\Gamma(\theta) = \nabla g(\theta)^\top\Sigma(\theta)\nabla g(\theta)$. For a single real-valued function ($k = 1$), $\nabla g$ is a column vector and the asymptotic variance is the number $\nabla g^\top I^{-1}\nabla g = \sum_{j,m=1}^d\partial_j g\,(I^{-1})_{jm}\,\partial_m g$.

> **Worked example 6.8: the signal-to-noise ratio of a Gaussian measurement**
>
> A sensor gives i.i.d. readings $\mathcal{N}(\mu, \sigma^2)$. Its quality is summarized by the signal-to-noise ratio $\mu/\sigma$. From $n = 200$ readings we find $\bar X_n = 10$ and $S_n = 4$, so the MLE of $\mu/\sigma$ is $10/\sqrt 4 = 5$ (invariance). How precise is it?
>
> *Function and gradient.* With $v = \sigma^2$, $g(\mu, v) = \mu v^{-1/2}$, so $\partial g/\partial\mu = v^{-1/2}$ and $\partial g/\partial v = -\frac12\mu v^{-3/2}$.
>
> *Asymptotic variance.* With $I^{-1} = \mathrm{diag}(v, 2v^2)$ from Worked example 6.3, the off-diagonal terms vanish and
>
> $\displaystyle \nabla g^\top I^{-1}\nabla g = v^{-1}\cdot v + \tfrac14\mu^2 v^{-3}\cdot 2v^2 = 1 + \frac{\mu^2}{2v} = 1 + \frac12\Big(\frac{\mu}{\sigma}\Big)^2.$
>
> The first term is the uncertainty coming from $\bar X_n$, the second from $S_n$. Sanity check: if $\mu = 0$, the ratio is $0$ and only the uncertainty of $\bar X_n/\sigma$ remains, with variance $1$.
>
> *Numbers.* Plugging in the estimates, $1 + \frac12 \times 25 = 13.5$. The standard error is $\sqrt{13.5/200} = 0.2598$, and the 95% interval is $5 \pm 1.96 \times 0.2598 = 5 \pm 0.5092$, that is $[4.491, 5.509]$. Most of the uncertainty ($12.5$ out of $13.5$) comes from estimating the noise level, not the signal.

## 6.8 Censored data: how much information does a yes-or-no answer keep?

We return to the survey of Section 6.1. This is Problem Set 4, Problem 3, and we answer its questions in order. Salaries $Y_1, \ldots, Y_n$ are i.i.d. exponential with unknown rate $\lambda > 0$ (mean salary $1/\lambda$). A fixed threshold $z > 0$ is chosen in advance, and person $i$ reports only $X_i = \mathbf{1}\{Y_i > z\}$: 1 for "yes, above $z$", 0 for "no". The problem set motivates the design: a yes-or-no question increases the number of people willing to answer and decreases the number of mistakes. Data of this kind, where we only learn on which side of a threshold a value lies, are called *censored* (or thresholded). Chapter 3 met a relative: the commute-time item of Problem Set 2, where only an indicator of an exponential variable was recorded, and showed that $\lambda$ is still identified because $\lambda \mapsto e^{-20\lambda}$ is one-to-one.

**Question 1: the distribution of the $X_i$.** Each $X_i$ takes values 0 and 1, and

$$
\mathbb{P}(X_i = 1) = \mathbb{P}(Y_i > z) = \int_z^\infty \lambda e^{-\lambda y}\,dy = e^{-\lambda z} .
$$

So the $X_i$ are i.i.d. $\mathrm{Ber}(p)$ with $p = e^{-\lambda z}$, a number strictly between 0 and 1.

**Question 2: asymptotic normality of $\bar X_n$.** $\bar X_n$, the proportion of yes answers, is an average of i.i.d. Bernoulli variables with variance $p(1 - p)$. By the CLT,

$$
\sqrt n\,\big(\bar X_n - e^{-\lambda z}\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}\big(0,\; e^{-\lambda z}(1 - e^{-\lambda z})\big) .
$$

**Question 3: a consistent estimator of $\lambda$.** Solve $p = e^{-\lambda z}$ for $\lambda$: $\lambda = -\ln(p)/z$. So take $f(x) = -\ln(x)/z$. By the law of large numbers $\bar X_n \to p$ in probability, and $f$ is continuous at $p \in (0, 1)$, so by the continuous mapping theorem $f(\bar X_n) \to f(p) = \lambda$ in probability. (If $\bar X_n = 0$, which happens with probability $(1 - p)^n \to 0$, the estimator is $+\infty$, and if $\bar X_n = 1$, which happens with probability $p^n \to 0$, it is $0$; neither value lies in $(0, \infty)$, but both events have vanishing probability and do not affect consistency. In practice they mean "nobody is above the threshold, choose a lower one" and "everybody is above it, choose a higher one".)

Is $f(\bar X_n)$ the MLE? In the model for the $X_i$ the MLE of $p$ is $\bar X_n$ (Chapter 5), and $\lambda = f(p)$ with $f$ one-to-one, so by invariance $\hat\lambda = f(\bar X_n)$ *is* the MLE of $\lambda$ from the censored data.

**Question 4: asymptotic normality of $f(\bar X_n)$.** Apply the delta method with $f'(x) = -1/(zx)$, so $f'(p)^2 = 1/(z^2p^2)$:

$$
\sqrt n\,\big(f(\bar X_n) - \lambda\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}\big(0, v(z)\big), \qquad v(z) = \frac{p(1-p)}{z^2p^2} = \frac{1 - p}{z^2p} = \frac{e^{\lambda z} - 1}{z^2} .
$$

(The last step divides numerator and denominator by $p = e^{-\lambda z}$.)

**Question 5: the best threshold.** The asymptotic variance $v(z) = (e^{\lambda z} - 1)/z^2$ depends on the threshold we choose. A threshold far below typical salaries makes almost everyone answer yes; one far above makes almost everyone answer no; either way the answers carry little information, and indeed $v(z) \to \infty$ in both limits (for small $z$, $e^{\lambda z} - 1 \approx \lambda z$ so $v(z) \approx \lambda/z$; for large $z$ the exponential beats $z^2$). The best threshold is in between. Differentiate by the quotient rule:

$$
v'(z) = \frac{\lambda e^{\lambda z}\,z^2 - (e^{\lambda z} - 1)\,2z}{z^4} = \frac{\lambda z\,e^{\lambda z} - 2(e^{\lambda z} - 1)}{z^3} .
$$

Setting it to zero: $\lambda z\,e^{\lambda z} = 2(e^{\lambda z} - 1)$. Divide by $\lambda e^{\lambda z}$ to obtain the form the problem asks for:

$$
z = g_\lambda(z), \qquad g_\lambda(z) = \frac{2\big(1 - e^{-\lambda z}\big)}{\lambda} .
$$

To solve it, substitute $u = \lambda z$, which turns the equation into $u = 2(1 - e^{-u})$, free of $\lambda$. Let $h(u) = u - 2(1 - e^{-u})$. Then $h(0) = 0$, $h'(u) = 1 - 2e^{-u}$ is negative for $u < \ln 2$ and positive after, and $h(u) \to \infty$. So $h$ dips below zero and comes back up exactly once: there is a unique positive root, $u^\ast \approx 1.5936$, found numerically. (A fixed-point iteration $u_{k+1} = 2(1 - e^{-u_k})$ started at $u_0 = 1$ gives $1.2642$, $1.4351$, and so on, converging because the slope $2e^{-u}$ of the map is below 1 near $u^\ast$.) Since $v'$ has the sign of $h(\lambda z)$, $v$ decreases until $u^\ast$ and increases after it: the root is the minimum. Therefore

$$
z^\ast = \frac{u^\ast}{\lambda} \approx \frac{1.5936}{\lambda}, \qquad v(z^\ast) = \lambda^2\,\frac{e^{u^\ast} - 1}{(u^\ast)^2} \approx 1.5441\,\lambda^2 .
$$

The best threshold is about 1.59 times the mean salary, where $p = e^{-u^\ast} \approx 0.203$: ask a question to which about one person in five says yes. Note the catch, which the problem's notation $g_\lambda$ signals: the optimal threshold depends on the unknown $\lambda$. In practice one uses a prior guess or a pilot survey.

**Question 6: Fisher information with and without censoring.**

(a) If the salaries themselves were observed, the model would be $\big((0, \infty), (\mathrm{Exp}(\lambda))_{\lambda > 0}\big)$.

(b) Its Fisher information is $I_Y(\lambda) = 1/\lambda^2$ (Worked example 6.2).

(c) In the censored model the observation is $X \sim \mathrm{Ber}(p(\lambda))$ with $p(\lambda) = e^{-\lambda z}$. Write $\ell(\lambda) = X\log p(\lambda) + (1 - X)\log(1 - p(\lambda))$. By the chain rule its derivative is the Bernoulli score times $p'(\lambda)$: $\ell'(\lambda) = \frac{X - p}{p(1 - p)}\,p'(\lambda)$. Its variance is $p'(\lambda)^2/(p(1-p))$, which is Proposition 6.6 in action. With $p'(\lambda) = -z\,e^{-\lambda z}$:

$$
I_X(\lambda) = \frac{z^2e^{-2\lambda z}}{e^{-\lambda z}(1 - e^{-\lambda z})} = \frac{z^2e^{-\lambda z}}{1 - e^{-\lambda z}} = \frac{z^2}{e^{\lambda z} - 1} .
$$

Two consistency checks. First, $1/I_X(\lambda) = (e^{\lambda z} - 1)/z^2 = v(z)$: the asymptotic variance of Question 4 is exactly what Theorem 6.9 predicts for the MLE of the censored model, as it must be since $f(\bar X_n)$ is that MLE. Second, $I_X$ is positive for every $z > 0$, so the censored model is regular.

(d) Compare.

> **Proposition 6.12 (censoring loses information)**
>
> For every $\lambda > 0$ and $z > 0$, $I_X(\lambda) < I_Y(\lambda)$. The ratio is
>
> $\displaystyle \frac{I_X(\lambda)}{I_Y(\lambda)} = \frac{u^2}{e^u - 1}, \qquad u = \lambda z,$
>
> which depends only on $u$ and reaches its maximum value $\approx 0.6476$ at $u = u^\ast \approx 1.5936$.

**Proof.** $I_X/I_Y = \lambda^2z^2/(e^{\lambda z} - 1) = u^2/(e^u - 1)$. We need $u^2 < e^u - 1$ for $u > 0$. Let $k(u) = e^u - 1 - u^2$. Then $k(0) = 0$ and $k'(u) = e^u - 2u$. The function $e^u - 2u$ has its minimum where $e^u = 2$, that is at $u = \ln 2$, with value $2 - 2\ln 2 \approx 0.614 > 0$. So $k' > 0$, $k$ is increasing, and $k(u) > k(0) = 0$ for $u > 0$. Maximizing $u^2/(e^u - 1)$ is the same as minimizing its reciprocal $(e^u - 1)/u^2 = v(z)/\lambda^2$, which Question 5 did; the maximum is $1/1.5441 \approx 0.6476$. ∎

The interpretation asked for in the problem: the yes-or-no answer $X = \mathbf{1}\{Y > z\}$ is a function of the salary $Y$, so whatever $X$ tells us about $\lambda$, $Y$ tells us too, and more. Throwing data away can only lose information, never create it. *Beyond the course*, this is a general fact (the Fisher information of a statistic never exceeds that of the full data), but this example shows it with an explicit number. Since information is what precision is made of, the ratio has a concrete meaning: **at best, $n$ yes-or-no answers are worth about $0.65\,n$ exact salaries**. Conversely, the yes-or-no design pays off if it raises the number of usable answers by a factor of more than $1/0.6476 \approx 1.544$, even at the best threshold.

> **Worked example 6.9: the salary survey**
>
> Back to Section 6.1: $n = 500$, threshold $z = 50$ (thousand dollars), 150 yes answers, so $\bar X_n = 0.3$.
>
> *Estimate.* $\hat\lambda = -\ln(0.3)/50 = 1.2040/50 = 0.024079$ per thousand dollars, corresponding to an estimated mean salary $1/\hat\lambda = 41.53$ thousand.
>
> *Standard error.* Plug $\hat\lambda$ into $v(z)$: $e^{\hat\lambda z} = 1/\bar X_n = 1/0.3 = 3.333$, so $v = (3.333 - 1)/50^2 = 2.333/2500 = 0.000933$. The standard error is $\sqrt{v/n} = \sqrt{0.000933/500} = 0.001366$, and the 95% interval for $\lambda$ is $0.024079 \pm 1.96 \times 0.001366 = [0.02140, 0.02676]$.
>
> *Information lost.* Had the 500 salaries been observed, the standard error would have been $\hat\lambda/\sqrt n = 0.001077$. The ratio of the two variances is $(0.001077/0.001366)^2 \approx 0.6212$ (computed from unrounded values), which equals $u^2/(e^u - 1)$ at $u = \hat\lambda z = 1.2040$: $1.4496/2.3333 \approx 0.6212$. The survey's 500 answers are worth about 311 exact salaries.
>
> *Better threshold.* The estimated optimal threshold is $z^\ast = 1.5936/\hat\lambda = 66.18$ thousand. There the efficiency would rise from $0.621$ to the maximum $0.648$, a modest gain: the curve $u^2/(e^u - 1)$ is flat near its top, so any threshold reasonably close to $1.6$ times the mean salary works almost as well.

<!-- visual:i6-2 -->

The interactive makes the last remark visible. The curve is the efficiency $I_X/I_Y = u^2/(e^u - 1)$ as a function of the threshold $z$ for the rate $\lambda$ you set, with a marker at your current threshold and another at the optimum $z^\ast = 1.5936/\lambda$. Drag the threshold toward 0 and watch the efficiency collapse, since almost everyone answers yes; drag it far to the right and it collapses again. Change $\lambda$ and notice that the whole curve stretches horizontally but its height never changes: the best possible efficiency is $0.6476$ for every exponential population, because it depends on $z$ only through $\lambda z$.

## 6.9 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) Under the regularity conditions, the Fisher information can be negative. (b) For all $\theta$ and $\theta'$ in $\Theta$, $\mathbb{E}_{\theta'}[\ell'(\theta)] = 0$. (c) The information contained in $n$ i.i.d. observations is $n\,I(\theta)$. (d) The Fisher information of a model does not depend on how its parameter is labelled. (e) In a regular model, the larger $I(\theta^\ast)$, the smaller the asymptotic variance of the MLE.
2. **(Computation)** The geometric distribution $\mathbb{P}_p(X = k) = (1 - p)^{k-1}p$, $k = 1, 2, \ldots$, $p \in (0, 1)$, counts the trials up to and including the first success; $\mathbb{E}_p[X] = 1/p$ and $\mathrm{Var}_p(X) = (1 - p)/p^2$. (a) Find the MLE of $p$. (b) Compute $I(p)$. (c) Check Theorem 6.9 against the delta method applied to the CLT for $\bar X_n$. (d) Evaluate $I(0.25)$ and the asymptotic variance at $p = 0.25$.
3. **(Computation)** (Adapted from Problem Set 4, Problem 1, item 3.) For the exponential model $f_\lambda(x) = \lambda e^{-\lambda x}$, $x > 0$: find the MLE, and compute $I(\lambda)$ by all three formulas of Section 6.3, including the integral $\int (\partial_\lambda f_\lambda(x))^2/f_\lambda(x)\,dx$.
4. **(Computation)** Parametrize the Gaussian model by $(\mu, \sigma)$ instead of $(\mu, \sigma^2)$. (a) Compute $I(\mu, \sigma)$. (b) Check that $I(\mu, \sigma) = J^\top I(\mu, \sigma^2)\,J$, where $J = \mathrm{diag}(1, 2\sigma)$ is the matrix of derivatives of $(\mu, \sigma^2)$ with respect to $(\mu, \sigma)$. (c) Deduce the asymptotic variance of the MLE $\hat\sigma_n = \sqrt{S_n}$, and confirm it with the delta method.
5. **(Computation)** (Adapted from Problem Set 4, Problem 1, item 6.) For the log-normal model with density $\frac{1}{x\sqrt{2\pi\sigma^2}}\exp\big(-(\ln x - \mu)^2/(2\sigma^2)\big)$, $x > 0$: (a) find the MLE of $(\mu, \sigma^2)$; (b) compute the Fisher information matrix; (c) evaluate both for the four observations $1, e, e^2, e^{-1}$.
6. **(Computation and concept)** (Adapted from Problem Set 4, Problem 1, item 5.) For the shifted exponential model $f_{a,\lambda}(x) = \lambda e^{-\lambda(x - a)}\mathbf{1}_{x \ge a}$, $a \in \mathbb{R}$, $\lambda > 0$: (a) find the MLE of $(a, \lambda)$; (b) is the Fisher information well defined? (c) find the exact distribution of $n(\hat a_n - a)$ and explain why Theorem 6.9 does not apply to $\hat a_n$.
7. **(Proof)** Prove Proposition 6.5 in both forms (second derivative and variance), saying exactly where independence is used. Then find the smallest $n$ for which the asymptotic standard error of the Poisson MLE is at most $0.1$ when $\lambda^\ast = 4$.
8. **(Proof)** (a) Prove Proposition 6.6 for a model with a PMF using the sum formula of Theorem 6.4. (b) Compute the Fisher information of the Poisson model in the parameter $\eta = \sqrt\lambda$, and interpret the result for the estimator $\sqrt{\bar X_n}$.
9. **(Proof)** For the uniform model on $[0, \theta]$: (a) show that, under $\mathbb{P}_\theta$, $\mathbb{E}_\theta[\ell'(\theta)] = -1/\theta$, $\mathrm{Var}_\theta[\ell'(\theta)] = 0$ and $-\mathbb{E}_\theta[\ell''(\theta)] = -1/\theta^2$; (b) using the rule for differentiating an integral with a variable upper limit, show exactly which step of the proof of Lemma 6.2 fails.
10. **(Computation and proof)** In the three-category model of Worked example 6.4, suppose first that $q$ is known and only $p$ is estimated, then that both are unknown. (a) Find the asymptotic variance of the MLE of $p$ in each case. (b) Evaluate both at $p = 0.5$, $q = 0.3$. (c) Prove that for any positive definite $2 \times 2$ matrix $I$, $(I^{-1})_{11} \ge 1/I_{11}$, with equality if and only if $I_{12} = 0$, and interpret.
11. **(Application)** (Beyond the course.) In the Cauchy location model of Worked example 6.6, how many observations are needed for a 95% interval of half-width at most $0.1$ when using (a) the MLE, (b) the sample median, whose asymptotic variance is $\pi^2/4$?
12. **(Computation)** Calls to a help desk are Poisson with unknown mean $\lambda$ per hour. The manager wants the probability $e^{-\lambda}$ of an hour without calls. (a) Find its MLE and asymptotic variance. (b) For $n = 100$ hours with $\bar X_n = 2.5$, give the estimate and a 95% interval.
13. **(Computation)** For i.i.d. $\mathcal{N}(\mu, \sigma^2)$ data, the 90th percentile is $\mu + z_{0.9}\sigma$ with $z_{0.9} = \Phi^{-1}(0.9) \approx 1.2816$. (a) Use Corollary 6.11 to find the asymptotic variance of its MLE. (b) For $n = 100$, $\bar X_n = 50$, $S_n = 100$, give the estimate and a 95% interval.
14. **(Application)** (Adapted from Problem Set 4, Problem 3.) An inspector tests $n = 200$ light bulbs with i.i.d. exponential lifetimes of unknown rate $\lambda$, but only checks at time $z = 1000$ hours whether each still works; 120 do. (a) Estimate $\lambda$ and the mean lifetime. (b) Give a 95% interval for $\lambda$. (c) What fraction of the full-data information does this design retain at $\lambda = \hat\lambda$? (d) What inspection time would be optimal?
15. **(Proof)** In the censored model of Section 6.8, let $u^\ast > 0$ solve $u = 2(1 - e^{-u})$. Show that at the optimal threshold (a) the proportion of yes answers is $p^\ast = 1 - u^\ast/2$, (b) the minimal asymptotic variance is $v(z^\ast) = \lambda^2e^{u^\ast}/(2u^\ast)$, and (c) the maximal efficiency is $2u^\ast e^{-u^\ast}$. Evaluate all three.
16. **(Proof)** For $X_i \sim \mathcal{N}(\theta, 1)$ with $\Theta = [0, \infty)$ and $\theta^\ast = 0$: (a) prove that $\hat\theta_n = \max(\bar X_n, 0)$; (b) prove that $\sqrt n\,\hat\theta_n$ has the law of $\max(Z, 0)$ for every $n$; (c) compute the mean, the variance and the second moment of $\max(Z, 0)$; (d) compare the quadratic risk of $\hat\theta_n$ with $1/(n\,I(\theta^\ast))$.
17. **(Proof)** For $X_i \sim \mathcal{N}(\theta^3, 1)$, $\theta \in \mathbb{R}$: (a) compute $I(\theta)$; (b) find the MLE; (c) at $\theta^\ast = 0$, find the exact law of $n^{1/6}\hat\theta_n$; (d) at $\theta^\ast \ne 0$, show that the delta method gives the asymptotic variance $1/I(\theta^\ast)$, in agreement with Theorem 6.9, and evaluate it at $\theta^\ast = 1$.

### Solutions

> **Solution 6.1**
>
> (a) False. $I(\theta) = \mathrm{Var}_\theta[\ell'(\theta)]$ is a variance, so $I(\theta) \ge 0$. (A negative value of $-\mathbb{E}[\ell'']$, as in the uniform model of Section 6.3, signals that the regularity conditions fail.)
>
> (b) False. Lemma 6.2 needs the same parameter in both places. Bernoulli counterexample: $\mathbb{E}_{p'}[(X - p)/(p(1-p))] = (p' - p)/(p(1-p))$, which is $0.1/0.16 = 0.625$ for $p = 0.2$, $p' = 0.3$.
>
> (c) True, by Proposition 6.5: the log-likelihood of the sample is a sum of $n$ i.i.d. terms.
>
> (d) False. By Proposition 6.6 it changes by the factor $1/g'(\theta)^2$; for the Gaussian with known mean, $I(\sigma) = 2/\sigma^2$ but $I(\sigma^2) = 1/(2\sigma^4)$.
>
> (e) True: in one dimension the asymptotic variance is $1/I(\theta^\ast)$, a decreasing function of $I(\theta^\ast)$.

> **Solution 6.2**
>
> (a) $\ell_n(p) = \sum_i\big[(X_i - 1)\log(1 - p) + \log p\big] = n(\bar X_n - 1)\log(1 - p) + n\log p$. Then $\ell_n'(p) = -n(\bar X_n - 1)/(1 - p) + n/p$. Setting it to zero: $p(\bar X_n - 1) = 1 - p$, so $p\bar X_n = 1$ and $\hat p = 1/\bar X_n$. Since $\ell_n'' = -n(\bar X_n - 1)/(1 - p)^2 - n/p^2 < 0$, this is a maximum.
>
> (b) For one observation $\ell''(p) = -(X - 1)/(1 - p)^2 - 1/p^2$. With $\mathbb{E}[X - 1] = 1/p - 1 = (1 - p)/p$: $I(p) = \frac{(1 - p)/p}{(1 - p)^2} + \frac{1}{p^2} = \frac{1}{p(1 - p)} + \frac{1}{p^2} = \frac{p + 1 - p}{p^2(1 - p)} = \frac{1}{p^2(1 - p)}$.
>
> (c) CLT: $\sqrt n(\bar X_n - 1/p) \to \mathcal{N}(0, (1 - p)/p^2)$. With $g(x) = 1/x$, $g'(1/p) = -p^2$, so the asymptotic variance of $\hat p$ is $p^4(1 - p)/p^2 = p^2(1 - p) = 1/I(p)$. They agree.
>
> (d) $I(0.25) = 1/(0.0625 \times 0.75) = 21.33$, and the asymptotic variance is $0.0625 \times 0.75 = 0.046875$.

> **Solution 6.3**
>
> MLE: $\ell_n(\lambda) = n\log\lambda - \lambda\sum X_i$, $\ell_n'(\lambda) = n/\lambda - n\bar X_n = 0$ gives $\hat\lambda = 1/\bar X_n$; $\ell_n'' = -n/\lambda^2 < 0$, so it is a maximum.
>
> Second-derivative form: $\ell''(\lambda) = -1/\lambda^2$, so $I = 1/\lambda^2$. Variance form: $\ell'(\lambda) = 1/\lambda - X$, $\mathrm{Var}(X) = 1/\lambda^2$.
>
> Integral form: $\partial_\lambda f_\lambda(x) = e^{-\lambda x} - \lambda xe^{-\lambda x} = e^{-\lambda x}(1 - \lambda x)$. Then $(\partial_\lambda f_\lambda)^2/f_\lambda = e^{-\lambda x}(1 - \lambda x)^2/\lambda$. Using $\int_0^\infty x^ke^{-\lambda x}\,dx = k!/\lambda^{k+1}$:
>
> $\displaystyle \frac1\lambda\int_0^\infty e^{-\lambda x}\big(1 - 2\lambda x + \lambda^2x^2\big)\,dx = \frac1\lambda\Big(\frac1\lambda - \frac{2\lambda}{\lambda^2} + \frac{2\lambda^2}{\lambda^3}\Big) = \frac{1}{\lambda^2}.$
>
> All three give $I(\lambda) = 1/\lambda^2$.

> **Solution 6.4**
>
> (a) $\ell = -\frac12\log(2\pi) - \log\sigma - (X - \mu)^2/(2\sigma^2)$. Second derivatives: $\partial^2_\mu\ell = -1/\sigma^2$; $\partial_\mu\partial_\sigma\ell = -2(X - \mu)/\sigma^3$, with mean 0; $\partial^2_\sigma\ell = 1/\sigma^2 - 3(X - \mu)^2/\sigma^4$, with mean $1/\sigma^2 - 3/\sigma^2 = -2/\sigma^2$. So $I(\mu, \sigma) = \mathrm{diag}(1/\sigma^2, 2/\sigma^2)$.
>
> (b) $J^\top\mathrm{diag}(1/\sigma^2, 1/(2\sigma^4))J = \mathrm{diag}(1/\sigma^2, (2\sigma)^2/(2\sigma^4)) = \mathrm{diag}(1/\sigma^2, 2/\sigma^2)$. It matches. (This is the matrix form of Proposition 6.6: the score in the new parameter is $J^\top$ times the old score, and its covariance is $J^\top I J$.)
>
> (c) By invariance the MLE of $\sigma$ is $\sqrt{S_n}$. Theorem 6.9 gives asymptotic variance $(I(\mu, \sigma)^{-1})_{22} = \sigma^2/2$. Delta method from $\sqrt n(S_n - \sigma^2) \to \mathcal{N}(0, 2\sigma^4)$ with $g(v) = \sqrt v$, $g'(\sigma^2) = 1/(2\sigma)$: $2\sigma^4/(4\sigma^2) = \sigma^2/2$. They agree.

> **Solution 6.5**
>
> (a) $\ell_n = -\sum\ln X_i - \frac n2\log(2\pi\sigma^2) - \sum(\ln X_i - \mu)^2/(2\sigma^2)$. The first term does not involve $(\mu, \sigma^2)$, and the rest is the Gaussian log-likelihood of $Y_i = \ln X_i$. So $\hat\mu = \frac1n\sum\ln X_i$ and $\hat\sigma^2 = \frac1n\sum(\ln X_i - \hat\mu)^2$.
>
> (b) Derivatives in the parameters ignore the term $-\ln X$, so the Hessian is that of Worked example 6.3 with $X$ replaced by $\ln X \sim \mathcal{N}(\mu, \sigma^2)$, and $I = \mathrm{diag}(1/\sigma^2, 1/(2\sigma^4))$.
>
> (c) The logs are $0, 1, 2, -1$, so $\hat\mu = 2/4 = 0.5$ and $\hat\sigma^2 = (0.25 + 0.25 + 2.25 + 2.25)/4 = 1.25$. Then $I(\hat\mu, \hat\sigma^2) = \mathrm{diag}(1/1.25, 1/(2 \times 1.5625)) = \mathrm{diag}(0.8, 0.32)$.

> **Solution 6.6**
>
> (a) $L_n = \lambda^n\exp\big(-\lambda\sum(X_i - a)\big)\mathbf{1}\{a \le \min_i X_i\}$. For fixed $\lambda$, $\exp(-\lambda\sum(X_i - a)) = \exp(-\lambda\sum X_i + n\lambda a)$ increases with $a$, until the indicator drops to 0 at $a > \min X_i$. So $\hat a = \min_i X_i$. Then $\ell_n(\hat a, \lambda) = n\log\lambda - \lambda\sum(X_i - \hat a)$, maximized at $\hat\lambda = 1/(\bar X_n - \min_i X_i)$.
>
> (b) Not for $a$. The support $[a, \infty)$ moves with $a$, the log-likelihood jumps to $-\infty$ as $a$ passes an observation, and the identity $(\star)$ fails. Lemma 6.2 and Theorem 6.4 do not apply, so there is no meaningful $I$ for the pair $(a, \lambda)$. (For $\lambda$ alone, with $a$ known, $I(\lambda) = 1/\lambda^2$ as in the exponential model.)
>
> (c) For $t \ge 0$, $\mathbb{P}(n(\hat a - a) > t) = \mathbb{P}(\text{all } X_i > a + t/n) = (e^{-\lambda t/n})^n = e^{-\lambda t}$. So $n(\hat a_n - a) \sim \mathrm{Exp}(\lambda)$ exactly for every $n$. The rate is $n$, not $\sqrt n$, and the limit is not Gaussian; condition 2 of Theorem 6.9 fails.

> **Solution 6.7**
>
> Second-derivative form: $\ell_n''(\theta) = \sum_i\frac{\partial^2}{\partial\theta^2}\log f_\theta(X_i)$, and each term has expectation $-I(\theta)$ because each $X_i$ has the distribution $\mathbb{P}_\theta$. By linearity of expectation (no independence needed), $-\mathbb{E}_\theta[\ell_n''(\theta)] = n\,I(\theta)$.
>
> Variance form: $\ell_n'(\theta) = \sum_i s_i$ with $s_i = \frac{\partial}{\partial\theta}\log f_\theta(X_i)$. Each $s_i$ has variance $I(\theta)$. The $s_i$ are functions of independent $X_i$, hence independent, and the variance of a sum of independent variables is the sum of the variances: $\mathrm{Var}_\theta[\ell_n'(\theta)] = n\,I(\theta)$. Independence is used here, and only here.
>
> Poisson: the standard error is $\sqrt{\lambda/n}$, and $\sqrt{4/n} \le 0.1$ means $4/n \le 0.01$, that is $n \ge 400$.

> **Solution 6.8**
>
> (a) Under the label $\eta$, the PMF is $\tilde f_\eta(x) = f_{\theta(\eta)}(x)$ with $\theta(\eta) = g^{-1}(\eta)$, so $\partial_\eta\tilde f_\eta(x) = \partial_\theta f_\theta(x)\,\theta'(\eta) = \partial_\theta f_\theta(x)/g'(\theta)$. The sum formula gives $\tilde I(\eta) = \sum_x(\partial_\theta f_\theta(x))^2/(g'(\theta)^2f_\theta(x)) = I(\theta)/g'(\theta)^2$.
>
> (b) $g(\lambda) = \sqrt\lambda$, $g'(\lambda) = 1/(2\sqrt\lambda)$, so $\tilde I = (1/\lambda)/(1/(4\lambda)) = 4$, whatever $\lambda$. By invariance the MLE of $\eta$ is $\sqrt{\bar X_n}$, so $\sqrt n(\sqrt{\bar X_n} - \sqrt\lambda) \to \mathcal{N}(0, 1/4)$: the square root makes the asymptotic variance free of the unknown parameter (a *variance-stabilizing* transformation), and a 95% interval for $\sqrt\lambda$ is $\sqrt{\bar X_n} \pm 1.96/(2\sqrt n)$ with no plug-in.

> **Solution 6.9**
>
> (a) Under $\mathbb{P}_\theta$, $0 \le X \le \theta$ almost surely, so for parameters near $\theta$ from above the log-likelihood is $-\log\theta$, with $\ell'(\theta) = -1/\theta$ and $\ell''(\theta) = 1/\theta^2$. These are constants: mean $-1/\theta$, variance 0, and $-\mathbb{E}[\ell''] = -1/\theta^2$. (Strictly, $\ell$ is $-\infty$ for parameters below $X$, so even the derivative exists only from the right; that is already a symptom.)
>
> (b) The proof needs $\frac{d}{d\theta}\int f_\theta = \int\partial_\theta f_\theta$. Here $\int f_\theta = \int_0^\theta\frac1\theta\,dx$. Leibniz's rule for a variable upper limit gives $\frac{d}{d\theta}\int_0^\theta h(\theta, x)\,dx = h(\theta, \theta) + \int_0^\theta\partial_\theta h(\theta, x)\,dx$. With $h = 1/\theta$: $0 = \frac1\theta + \int_0^\theta\big(-\frac{1}{\theta^2}\big)dx = \frac1\theta - \frac1\theta$. The boundary term $1/\theta$ is what $(\star)$ ignores, so $\int\partial_\theta f_\theta = -1/\theta \ne 0$, and the expected score equals this nonzero integral.

> **Solution 6.10**
>
> (a) With $q$ known, $p$ is the only parameter, $r = 1 - p - q$ depends on $p$, and the information is the $(1, 1)$ entry of Worked example 6.4: $I_{11} = 1/p + 1/r = (p + r)/(pr)$. The asymptotic variance is $pr/(p + r)$. With both unknown it is $(I^{-1})_{11} = p(1 - p)$.
>
> (b) $p = 0.5$, $r = 0.2$: known $q$ gives $0.1/0.7 = 0.1429$; unknown $q$ gives $0.25$.
>
> (c) For $I = \begin{bmatrix} a & b\\ b & c\end{bmatrix}$ positive definite ($a > 0$, $ac - b^2 > 0$), $(I^{-1})_{11} = c/(ac - b^2)$. Since $ac - b^2 \le ac$, $c/(ac - b^2) \ge c/(ac) = 1/a$, with equality if and only if $b = 0$. Interpretation: an unknown nuisance parameter never helps and costs precision exactly when its score is correlated with the score of the parameter of interest. In the Gaussian model ($b = 0$) not knowing $\mu$ costs nothing asymptotically for $\sigma^2$.

> **Solution 6.11**
>
> The half-width is $1.96\sqrt{V/n}$ where $V$ is the asymptotic variance. Requiring $1.96\sqrt{V/n} \le 0.1$ gives $n \ge 1.96^2V/0.01 = 384.16\,V$.
>
> (a) MLE: $V = 2$, $n \ge 768.32$, so $n = 769$.
>
> (b) Median: $V = \pi^2/4 = 2.4674$, $n \ge 947.88$, so $n = 948$. The median needs about 23% more data, in line with the efficiency $8/\pi^2 = 0.81$.

> **Solution 6.12**
>
> (a) By invariance the MLE of $g(\lambda) = e^{-\lambda}$ is $e^{-\bar X_n}$. With $g'(\lambda) = -e^{-\lambda}$ and $1/I(\lambda) = \lambda$, Corollary 6.10 gives the asymptotic variance $\lambda e^{-2\lambda}$.
>
> (b) Estimate $e^{-2.5} = 0.0821$. Standard error $\sqrt{2.5}\,e^{-2.5}/\sqrt{100} = 1.5811 \times 0.0821/10 = 0.01298$. Interval $0.0821 \pm 1.96 \times 0.01298 = [0.0566, 0.1075]$.

> **Solution 6.13**
>
> (a) $g(\mu, v) = \mu + z_{0.9}\sqrt v$, so $\nabla g = (1, z_{0.9}/(2\sqrt v))$. With $I^{-1} = \mathrm{diag}(v, 2v^2)$: $\nabla g^\top I^{-1}\nabla g = v + \frac{z_{0.9}^2}{4v}\cdot 2v^2 = \sigma^2\big(1 + z_{0.9}^2/2\big) \approx 1.8212\,\sigma^2$.
>
> (b) Estimate $50 + 1.2816 \times 10 = 62.82$. Asymptotic variance (plug-in) $1.8212 \times 100 = 182.12$; standard error $\sqrt{182.12/100} = 1.3495$; interval $62.82 \pm 2.645 = [60.17, 65.46]$.

> **Solution 6.14**
>
> (a) $\bar X_n = 120/200 = 0.6$, so $\hat\lambda = -\ln(0.6)/1000 = 0.5108/1000 = 5.108 \times 10^{-4}$ per hour, and the estimated mean lifetime is $1/\hat\lambda = 1957.6$ hours.
>
> (b) $e^{\hat\lambda z} = 1/0.6 = 1.6667$, so $v = 0.6667/1000^2 = 6.667 \times 10^{-7}$ and the standard error is $\sqrt{v/200} = 5.774 \times 10^{-5}$. The interval is $5.108 \times 10^{-4} \pm 1.132 \times 10^{-4} = [3.977, 6.240] \times 10^{-4}$.
>
> (c) $u = \hat\lambda z = 0.5108$: $u^2/(e^u - 1) = 0.2609/0.6667 = 0.3914$. Only about 39% of the information is kept: 1000 hours is too early, most bulbs still work.
>
> (d) $z^\ast = 1.5936/\hat\lambda \approx 3120$ hours, where the efficiency would be $0.648$.

> **Solution 6.15**
>
> (a) From $u^\ast = 2(1 - e^{-u^\ast})$: $e^{-u^\ast} = 1 - u^\ast/2$, and $p^\ast = e^{-\lambda z^\ast} = e^{-u^\ast}$. Numerically $1 - 0.7968 = 0.2032$.
>
> (b) From the same equation, $e^{u^\ast} - 1 = e^{u^\ast}(1 - e^{-u^\ast}) = e^{u^\ast}u^\ast/2$. Then $v(z^\ast) = \lambda^2(e^{u^\ast} - 1)/(u^\ast)^2 = \lambda^2e^{u^\ast}/(2u^\ast) = \lambda^2 \times 4.9216/3.1872 = 1.5441\,\lambda^2$.
>
> (c) The efficiency is $(u^\ast)^2/(e^{u^\ast} - 1) = (u^\ast)^2 \cdot 2/(e^{u^\ast}u^\ast) = 2u^\ast e^{-u^\ast} = 2 \times 1.5936 \times 0.2032 = 0.6476$.

> **Solution 6.16**
>
> (a) $\ell_n(\theta) = -\frac12\sum(X_i - \theta)^2 + \text{const} = -\frac n2(\theta - \bar X_n)^2 + \text{terms free of } \theta$, using $\sum(X_i - \theta)^2 = \sum(X_i - \bar X_n)^2 + n(\bar X_n - \theta)^2$. On $[0, \infty)$ this downward parabola is maximized at $\bar X_n$ if $\bar X_n \ge 0$ and at $0$ otherwise.
>
> (b) $\sqrt n\,\hat\theta_n = \max(\sqrt n\,\bar X_n, 0)$ because multiplying by $\sqrt n > 0$ preserves the maximum, and under $\theta^\ast = 0$, $\sqrt n\,\bar X_n \sim \mathcal{N}(0, 1)$ exactly.
>
> (c) $\mathbb{E}[\max(Z, 0)] = \int_0^\infty z\varphi(z)\,dz = \big[-\varphi(z)\big]_0^\infty = \varphi(0) = 1/\sqrt{2\pi} = 0.3989$. $\mathbb{E}[\max(Z, 0)^2] = \int_0^\infty z^2\varphi(z)\,dz = \frac12\mathbb{E}[Z^2] = \frac12$ by symmetry. Variance $\frac12 - \frac{1}{2\pi} = 0.3408$.
>
> (d) The risk is $\mathbb{E}[\hat\theta_n^2] = \frac{1}{2n}$, half of $1/(n\,I(0)) = 1/n$. Projecting onto the allowed region removes the errors on the forbidden side, so the boundary estimator is biased (mean $0.3989/\sqrt n$) yet has smaller risk. The theorem simply does not describe it.

> **Solution 6.17**
>
> (a) $\ell(\theta) = -\frac12(X - \theta^3)^2 + \text{const}$, $\ell'(\theta) = 3\theta^2(X - \theta^3)$, and $\mathrm{Var}(X) = 1$, so $I(\theta) = 9\theta^4$.
>
> (b) $\ell_n(\theta) = -\frac n2(\bar X_n - \theta^3)^2 + \text{const}$ is maximal (equal to the constant) exactly when $\theta^3 = \bar X_n$, so $\hat\theta_n = \bar X_n^{1/3}$, the real cube root.
>
> (c) At $\theta^\ast = 0$, $\bar X_n \sim \mathcal{N}(0, 1/n)$, so $\sqrt n\,\bar X_n = Z \sim \mathcal{N}(0, 1)$ and $n^{1/6}\hat\theta_n = (n^{1/2}\bar X_n)^{1/3} = Z^{1/3}$ exactly. Its density is $3w^2\varphi(w^3)$, zero at $w = 0$, so the law is not Gaussian, and the rate is $n^{1/6}$.
>
> (d) For $\theta^\ast \ne 0$: $\sqrt n(\bar X_n - \theta^{\ast 3}) \to \mathcal{N}(0, 1)$, and $g(x) = x^{1/3}$ is continuously differentiable at $\theta^{\ast 3} \ne 0$ with $g'(\theta^{\ast 3}) = \frac13(\theta^{\ast 3})^{-2/3} = 1/(3\theta^{\ast 2})$. The delta method gives the asymptotic variance $1/(9\theta^{\ast 4}) = 1/I(\theta^\ast)$, as Theorem 6.9 predicts. At $\theta^\ast = 1$ it is $1/9 \approx 0.111$. As $\theta^\ast \to 0$ this blows up, the signature of the information vanishing.

## 6.10 Summary

The Fisher information answers the question every estimate raises: how precise is it? For one observation it is the variance of the score $\ell'(\theta)$, and also minus the expected second derivative of the log-likelihood. The two agree because $\ell$ is the logarithm of a density that integrates to 1 for every $\theta$, and the proof needs nothing more than differentiating that fact once and twice under the integral sign. Geometrically, $I(\theta^\ast)$ is the curvature at its minimum of the KL divergence that maximum likelihood estimates. With several parameters it becomes the covariance matrix of the gradient of $\ell$, equal to minus the expected Hessian.

The asymptotic normality theorem says that, in a regular model, the MLE behaves like an average even when it has no formula: $\sqrt n(\hat\theta_n - \theta^\ast) \to \mathcal{N}_d(0, I(\theta^\ast)^{-1})$. The conditions are not decoration: without identifiability the estimator has nothing to converge to; with a moving support or a boundary parameter the limit is not Gaussian; with zero information the rate is slower than $\sqrt n$. Combined with the delta method, the theorem gives error bars for any smooth function of the parameter, and it agrees with the change-of-parameter rule for the information. The censored-data problem shows all of this at work: a yes-or-no question about an exponential salary keeps at most about 65% of the information, at a threshold near 1.59 times the mean.

- $I(\theta) = \mathrm{Var}_\theta[\ell'(\theta)] = -\mathbb{E}_\theta[\ell''(\theta)] = \int(\partial_\theta f_\theta)^2/f_\theta$; matrix form $\mathrm{Cov}_\theta(\nabla\ell) = -\mathbb{E}_\theta[\nabla^2\ell]$, symmetric and positive semidefinite.
- Standard values: Bernoulli $1/(p(1-p))$; Poisson $1/\lambda$; exponential $1/\lambda^2$; Gaussian $(\mu, \sigma^2)$ and log-normal $\mathrm{diag}(1/\sigma^2, 1/(2\sigma^4))$; Cauchy location $1/2$.
- Information adds over i.i.d. observations ($n\,I$) and transforms as $I(\theta)/g'(\theta)^2$ under $\eta = g(\theta)$.
- Theorem: identified, fixed support, interior $\theta^\ast$, invertible $I$ (plus technical conditions) imply consistency and $\sqrt n(\hat\theta_n - \theta^\ast) \to \mathcal{N}_d(0, I(\theta^\ast)^{-1})$; the quadratic risk is about $1/(n\,I(\theta^\ast))$.
- Practical interval: $\hat\theta_n \pm q_{\alpha/2}/\sqrt{n\,I(\hat\theta_n)}$, by plug-in and Slutsky.
- Delta method: $g(\hat\theta_n)$ is the MLE of $g(\theta)$, with asymptotic variance $g'(\theta^\ast)^2/I(\theta^\ast)$, or $\nabla g^\top I^{-1}\nabla g$ in several dimensions.
- Censoring an exponential at $z$: $I_X = z^2/(e^{\lambda z} - 1) < I_Y = 1/\lambda^2$, best $z^\ast \approx 1.5936/\lambda$, maximal efficiency $\approx 0.6476$.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet. Course page: [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture slides, Chapter 3 "Maximum likelihood estimation", slides "Maximum likelihood estimator (3)" (definition of the Fisher information, scalar and matrix forms) and "Maximum likelihood estimator (4)" (the theorem with its five conditions). Primary source for Definitions 6.3 and 6.7 and Theorem 6.9.
- Lecture video transcript, "finishing MLE" (the lecture that also begins the method of moments): the Fisher information matrix as an outer product; the dependence on parametrization (the Gaussian $\sigma$, $\sigma^2$ example); the proof that the two forms agree by meeting halfway, with the two starred identities; the third, integral formula; the KL-curvature picture; the discussion of each condition (identifiability, support and the log of zero, boundary and derivatives, invertibility and the $n^{1/4}$ rate); the remarks that the MLE behaves like an average, that the asymptotic variance has no fudge factors, and that the quadratic risk scales like $1/(n\,I)$; and, in its last part, the recall of the delta method and the multivariate delta method with $\nabla g$ a $d \times k$ matrix. Primary.
- Lecture video transcript on maximum likelihood (end of the lecture that introduces the MLE): first appearance of the Fisher information as the covariance matrix of the gradient and as a curvature; the rule of thumb about exchanging derivatives and integrals. Primary.
- Lecture slides, Chapter 1, "The Delta method"; lecture slides, Chapter 5, "Testing implicit hypotheses (2)" (multivariate delta method with $\Gamma = \nabla g^\top\Sigma\nabla g$). Used for Corollaries 6.10 and 6.11.
- Problem Set 4, Problem 1 (MLE and Fisher information for the Bernoulli, Poisson, exponential, Gaussian, shifted exponential and log-normal models): Worked examples 6.1 to 6.3, the log-normal remark, and Exercises 3, 5 and 6 are adapted from it.
- Problem Set 4, Problem 3 (censored data): Section 6.8 follows its questions 1 to 6 in order; Worked example 6.9 and Exercises 14 and 15 are adapted from it.
- Cross-references within this book: Chapter 2 (CLT, Slutsky's theorem, delta method, Theorem 2.10), Chapter 3 (Definition 3.7, Worked example 3.2, Section 3.11), Chapter 4 (plug-in confidence intervals), Chapter 5 (KL divergence, the MLE, its consistency and examples).

Supplementary (beyond the course, marked as such in the text): the proof sketch of Theorem 6.9 via the score equation; the Cauchy location model and the asymptotic variance $\pi^2/4$ of the sample median (Worked example 6.6, Exercise 11); the boundary and zero-information examples $\mathcal{N}(\theta, 1)$ on $[0, \infty)$ and $\mathcal{N}(\theta^3, 1)$; the general fact that a statistic cannot carry more Fisher information than the full data; the remark on misspecified models. Standard references for these are A. W. van der Vaart, *Asymptotic Statistics* (Cambridge University Press, 1998), Chapter 5, and E. L. Lehmann and G. Casella, *Theory of Point Estimation*, 2nd ed. (Springer, 1998), Chapter 6. All numerical examples are the author's.
