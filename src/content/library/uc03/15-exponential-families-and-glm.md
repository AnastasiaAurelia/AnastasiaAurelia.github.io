## 15.1 Three responses a straight line cannot describe

Chapter 11 built the linear model: a response $Y$ equals a linear function of the explanatory variables plus Gaussian noise. It is a wonderful tool, and it quietly assumes three things about the response: that it can take any real value, that its average changes linearly with the explanatory variables, and that its scatter around the average has the same size everywhere. Many of the responses statisticians actually care about break at least one of these assumptions. The lecture notes for 18.650 (Chapter 10, Generalized Linear Models) open with three examples.

**Counts that grow exponentially.** In the early stage of an epidemic the number of new cases per day tends to grow by a roughly constant *factor* each day. If $\mu_i$ is the expected number of new cases on day $t_i$, a model of the form $\mu_i = \gamma\, e^{\delta t_i}$ looks right. It is not linear in $t_i$, and the response is a count: it is $0, 1, 2, \dots$, never negative, never fractional.

**A rate that levels off.** The rate at which a predator captures prey grows with the density $x_i$ of prey, but saturates once the predator is catching as much as it can handle. A suitable model is $\mu_i = \alpha x_i/(h + x_i)$, where $\alpha$ is the maximal capture rate and $h$ is the prey density at which the rate is half of the maximum. This is again not linear in its parameters, and the capture rate is positive with scatter that tends to grow with its size.

**A yes-or-no outcome.** The Kyphosis data record 81 children after corrective spinal surgery. The response is binary: a post-operative deformity is present (1) or absent (0). The covariates are the child's age in months, the number of vertebrae involved, and the start of the range of vertebrae involved. A binary response has a mean $\mu(x)$ strictly between 0 and 1, but a linear expression $\mathbf{x}^\top\boldsymbol\beta$ ranges over the whole real line.

The figure shows the three situations side by side, with the straight-line fit that the linear model would use.

<!-- visual:f15-1 -->

In each panel the straight line fails in a different way. In the first it cannot bend: it lies below the growth curve at both ends and above it in the middle. In the second it never levels off. In the third it leaves the interval $[0,1]$, which no probability can do. Notice also what the straight line cannot see: in panel (a) the points spread out more as the count grows, and in panel (c) a point can only be at 0 or at 1.

This chapter keeps what is good in the linear model, namely a *linear predictor* $\mathbf{x}^\top\boldsymbol\beta$ whose coefficients $\boldsymbol\beta$ we want to estimate, and relaxes exactly two things. The first is the distribution of the response, which will be allowed to belong to a large class called *exponential families*. The second is the way the mean is tied to the linear predictor, which will go through a *link function*. The result is the generalized linear model (GLM). Chapter 16 will show how to estimate $\boldsymbol\beta$; here we build the model and understand its ingredients.

## 15.2 The two components of a linear model, and what a GLM relaxes

Write $\mathbf{x} = (x^{(1)}, \dots, x^{(p)})^\top$ for the vector of explanatory variables of one individual, and $\boldsymbol\beta \in \mathbb{R}^p$ for the unknown coefficients. The Gaussian linear model of Chapter 11 says

$$
Y \mid \mathbf{x} \sim \mathcal{N}\big(\mu(\mathbf{x}), \sigma^2\big), \qquad \mu(\mathbf{x}) = \mathbb{E}(Y \mid \mathbf{x}) = \mathbf{x}^\top\boldsymbol\beta .
$$

The course (18.650 Lecture 10) points out that this sentence contains two separate assumptions, and that these are the two to be relaxed.

1. The **random component**: given $\mathbf{x}$, the response $Y$ is continuous and normally distributed, with mean $\mu(\mathbf{x})$.
2. The **link**: the mean is tied to the explanatory variables by $\mu(\mathbf{x}) = \mathbf{x}^\top\boldsymbol\beta$, so the link is the identity.

> **Definition 15.1 (generalized linear model)**
>
> A generalized linear model has
>
> 1. a random component: given $\mathbf{x}$, the response $Y$ has a distribution from an exponential family (defined in Section 15.3), with mean $\mu(\mathbf{x}) = \mathbb{E}(Y \mid \mathbf{x})$;
> 2. a link: a monotone increasing, differentiable function $g$, the *link function*, such that $g\big(\mu(\mathbf{x})\big) = \mathbf{x}^\top\boldsymbol\beta$.

The expression $\mathbf{x}^\top\boldsymbol\beta$ is called the **linear predictor**. Nothing else about the linear model needs to change: the parameter of interest is still $\boldsymbol\beta$, and we will still estimate it by maximum likelihood (Chapter 5), now using the Fisher information of Chapter 6.

An analogy may help. Think of a recipe with two dials. One dial chooses the *kind of randomness* the response has (a coin flip, a count, a waiting time, a bell curve). The other dial chooses *how the explanatory variables steer the average*, but always through a straight-line combination of the covariates, passed through a bending function $g^{-1}$ so that the average stays in its legal range. The analogy fails in one respect worth noticing: the two dials are not completely independent. The exponential family you choose has a "natural" setting for the second dial, the canonical link of Section 15.7, and there are good mathematical reasons to prefer it when you have no other.

Everything in the rest of the chapter is an answer to one of three questions. What exactly is an exponential family, and why does it give us a mean and variance for free (Sections 15.3 to 15.5)? Which functions $g$ are allowed and which one is the natural choice (Sections 15.6 and 15.7)? What do the resulting models look like for 0/1 data, counts and positive continuous data, and where do the logit and probit models come from (Sections 15.8 to 15.10)?

## 15.3 Exponential families

### The real problem

If every distribution needed its own theory of regression, we would have to start again for each new type of data. Remarkably, a huge set of the familiar distributions share one algebraic shape in their densities, and every computation we need in a regression (the mean, the variance, the log-likelihood, its derivatives) can be done once for that shape. That shape is the exponential family.

### Definition

> **Definition 15.2 (k-parameter exponential family)**
>
> A family of distributions $\{P_\theta : \theta \in \Theta\}$ with $\Theta \subset \mathbb{R}^k$ is a **$k$-parameter exponential family** on $\mathbb{R}^q$ if there are real-valued functions $\eta_1, \dots, \eta_k$ and $B$ of $\theta$, and real-valued functions $T_1, \dots, T_k$ and $h$ of $x \in \mathbb{R}^q$, such that the density (or probability mass function) of $P_\theta$ can be written as $p_\theta(x) = \exp\big[\sum_{j=1}^{k} \eta_j(\theta)\, T_j(x) - B(\theta)\big]\, h(x)$.

Read the formula as a recipe. The density is a product of a part $h(x)$ that does not involve the parameter at all, and an exponential whose exponent is a sum of terms in which the data and the parameter are *separated*: each term is a function of $\theta$ times a function of $x$, and the remaining term $-B(\theta)$ depends on $\theta$ alone and plays the role of a normalizing constant. The functions $T_j(x)$ are called the **sufficient statistics** (we use that name only as a label here). Notation: $\exp[\cdot]$ means $e^{(\cdot)}$.

### The Gaussian family

Let $X \sim \mathcal{N}(\mu, \sigma^2)$ with $\theta = (\mu, \sigma^2)$. Expand the square in the density:

$$
p_\theta(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\Big(-\frac{(x-\mu)^2}{2\sigma^2}\Big) = \exp\Big[\frac{\mu}{\sigma^2}\,x - \frac{1}{2\sigma^2}\,x^2 - \Big(\frac{\mu^2}{2\sigma^2} + \log(\sigma\sqrt{2\pi})\Big)\Big].
$$

So this is a two-parameter family with $\eta_1 = \mu/\sigma^2$, $\eta_2 = -1/(2\sigma^2)$, $T_1(x) = x$, $T_2(x) = x^2$, $B(\theta) = \mu^2/(2\sigma^2) + \log(\sigma\sqrt{2\pi})$, and $h(x) = 1$. When $\sigma^2$ is known, only the first term depends on the unknown parameter, and the family becomes a one-parameter family with $\eta = \mu/\sigma^2$, $T(x) = x$, $B = \mu^2/(2\sigma^2)$ and $h(x) = e^{-x^2/(2\sigma^2)}/(\sigma\sqrt{2\pi})$.

> **Worked example 15.1: checking the Gaussian recipe with numbers**
>
> Take $\mu = 1$ and $\sigma^2 = 2$. Then $\eta_1 = 1/2$, $\eta_2 = -1/4$, and $B = \tfrac{1}{4} + \log\sqrt{4\pi} = 0.25 + 1.2655 = 1.5155$.
>
> At $x = 0.5$ the exponent is $\eta_1 x + \eta_2 x^2 - B = 0.25 - 0.0625 - 1.5155 = -1.3280$ and $h(x) = 1$, so the recipe gives $e^{-1.3280} = 0.2650$.
>
> The Gaussian density directly: $\dfrac{1}{\sqrt{2}\sqrt{2\pi}}\exp\!\big(-\dfrac{(0.5-1)^2}{4}\big) = \dfrac{e^{-0.0625}}{\sqrt{4\pi}} = 0.2650$. The two agree.

### Discrete examples: Bernoulli and Poisson

For the **Bernoulli** distribution with $p \in (0,1)$ and $x \in \{0,1\}$, write $p^x(1-p)^{1-x} = \exp\big[x\log p + (1-x)\log(1-p)\big]$ and collect the terms in $x$:

$$
p^x(1-p)^{1-x} = \exp\Big[x\,\log\frac{p}{1-p} + \log(1-p)\Big].
$$

So $\eta(p) = \log\frac{p}{1-p}$, $T(x) = x$, $B(p) = -\log(1-p)$ and $h(x) = 1$. The function $\eta$ is the *log-odds* of $p$.

For the **Poisson** distribution with mean $\lambda > 0$ and $x = 0, 1, 2, \dots$, write $\frac{\lambda^x}{x!}e^{-\lambda} = \exp[x\log\lambda - \lambda]\cdot\frac{1}{x!}$. So $\eta = \log\lambda$, $T(x) = x$, $B = \lambda$ and $h(x) = 1/x!$. As a numerical check at $\lambda = 3$ and $x = 2$: $\exp[2\log 3 - 3]/2! = (9/2)e^{-3} = 0.2240$, which is the Poisson probability $P(X=2)$.

### Continuous examples: Exponential and Gamma

The **Exponential** distribution with rate $\lambda > 0$ has density $\lambda e^{-\lambda x}$ on $x > 0$. Write it as $\exp[-\lambda x + \log\lambda]\,\mathbb{1}\{x > 0\}$: $\eta = -\lambda$, $T(x) = x$, $B = -\log\lambda$, $h(x) = \mathbb{1}\{x>0\}$.

The **Gamma** distribution with shape $\alpha > 0$ and rate $\beta > 0$ has density $\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$ for $x>0$, where $\Gamma$ is the Gamma function. Write $x^{\alpha - 1} = e^{(\alpha-1)\log x}$:

$$
f(x) = \exp\Big[(\alpha - 1)\log x - \beta x - \big(\log\Gamma(\alpha) - \alpha\log\beta\big)\Big]\mathbb{1}\{x>0\}.
$$

So it is a two-parameter family with $\eta_1 = \alpha - 1$, $T_1(x) = \log x$, $\eta_2 = -\beta$, $T_2(x) = x$, $B = \log\Gamma(\alpha) - \alpha\log\beta$. The course also lists the inverse Gamma, inverse Gaussian, chi-square, Beta, Binomial and negative binomial distributions as exponential families. For the Binomial and negative binomial, the number of trials or of successes must be held fixed and known.

### A family that is not an exponential family

The uniform distribution on $[0, \vartheta]$, with $\vartheta > 0$ unknown, has density $p_\vartheta(x) = \frac{1}{\vartheta}\mathbb{1}\{0 \le x \le \vartheta\}$. It looks as if it could be factorized, but it cannot, and here is a rigorous reason.

> **Proposition 15.1 (uniform on $[0,\vartheta]$ is not an exponential family)**
>
> There are no functions $\eta_j, B, T_j, h$ such that $p_\vartheta(x) = \exp[\sum_j \eta_j(\vartheta)T_j(x) - B(\vartheta)]h(x)$ for all $\vartheta > 0$ and all $x$.

**Proof.** An exponential is strictly positive. So if the representation held, then $p_\vartheta(x) > 0$ would be equivalent to $h(x) > 0$, for every $\vartheta$. The set $\{x : p_\vartheta(x) > 0\} = [0,\vartheta]$ would then equal the set $\{h > 0\}$ for every $\vartheta$. But $[0,1] \neq [0,2]$, a contradiction. $\blacksquare$

The lesson generalizes: in an exponential family the *support* (the set of possible values) cannot depend on the parameter. Together with the examples above, this settles the list of families in Problem Set 11, Problem 1: Bernoulli, $\mathcal{N}(\mu,1)$, $\mathcal{N}(\mu,\sigma^2)$, Exponential, Gamma and Poisson are exponential families; the uniform family is not.

## 15.4 The one-parameter canonical exponential family

### Why a special form

Regression needs one scalar parameter that we can model as $\mathbf{x}^\top\boldsymbol\beta$, and a response that appears in the exponent as the plain value $y$ (not $\log y$ or $y^2$). The course therefore concentrates on the following form.

> **Definition 15.3 (canonical exponential family, $k = 1$)**
>
> The response $y \in \mathbb{R}$ has density (or mass function) $f_\theta(y) = \exp\big(\frac{y\theta - b(\theta)}{\phi} + c(y, \phi)\big)$, for known functions $b(\cdot)$ and $c(\cdot,\cdot)$. The number $\theta$ is the **canonical parameter** and $\phi > 0$ is the **dispersion parameter**. In this course $\phi$ is always assumed known.

Compare with Definition 15.2: this is the case $k=1$ with $T(y) = y$, $\eta = \theta/\phi$ and $B(\theta) = b(\theta)/\phi$, and with $h(y) = e^{c(y,\phi)}$. If $\phi$ is known, $\{f_\theta\}$ is a one-parameter exponential family with canonical parameter $\theta$ (in the notation of Definition 15.2 its natural parameter is $\eta = \theta/\phi$). If $\phi$ is unknown the family may or may not be a two-parameter exponential family. The function $b$ is called the **log-partition** (or *cumulant*) function. It is the term that makes the density integrate to 1, and Section 15.5 will show that its derivatives give the mean and variance of $Y$: $\mathbb{E}(Y) = b'(\theta)$ and $\mathrm{Var}(Y) = \phi\,b''(\theta)$. The derivatives are exactly these cumulants when $\phi = 1$; otherwise they have to be rescaled by powers of $\phi$.

### The standard examples

Each example below is a computation of the same type: expand, collect the part that multiplies $y$ and call it $\theta/\phi$, and call the leftover that depends on the parameter $b(\theta)/\phi$.

**Gaussian with known variance.** For $\mathcal{N}(\mu, \sigma^2)$:

$$
f(y) = \frac{1}{\sigma\sqrt{2\pi}}e^{-(y-\mu)^2/(2\sigma^2)} = \exp\Big(\frac{y\mu - \mu^2/2}{\sigma^2} - \frac12\Big(\frac{y^2}{\sigma^2} + \log(2\pi\sigma^2)\Big)\Big).
$$

So $\theta = \mu$, $\phi = \sigma^2$, $b(\theta) = \theta^2/2$, and $c(y,\phi) = -\tfrac12\big(y^2/\phi + \log(2\pi\phi)\big)$.

**Bernoulli.** From Section 15.3, $f(y) = \exp[y\log\frac{p}{1-p} + \log(1-p)]$. Put $\theta = \log\frac{p}{1-p}$. Solving for $p$ gives $p = e^\theta/(1+e^\theta)$ and $1 - p = 1/(1+e^\theta)$, so $\log(1-p) = -\log(1 + e^\theta)$. Hence $\phi = 1$, $b(\theta) = \log(1 + e^\theta)$ and $c(y,\phi) = 0$.

**Poisson.** $f(y) = \frac{\mu^y}{y!}e^{-\mu} = \exp[y\log\mu - \mu - \log y!]$. With $\theta = \log\mu$, so that $\mu = e^\theta$: $\phi = 1$, $b(\theta) = e^\theta$, $c(y,\phi) = -\log(y!)$.

**Gamma, in terms of its mean.** The course reparametrizes the Gamma distribution with shape $a$ and scale $s$ by its mean $\mu = as$, which gives the density $\frac{1}{\Gamma(a)}\big(\frac{a}{\mu}\big)^a y^{a-1}e^{-ay/\mu}$ for $y>0$. Take the logarithm:

$$
\log f(y) = -\frac{a\,y}{\mu} - a\log\mu + a\log a + (a-1)\log y - \log\Gamma(a).
$$

Now set $\theta = -1/\mu$ (negative, since $\mu > 0$), $\phi = 1/a$, and $b(\theta) = -\log(-\theta)$. Then $\frac{y\theta - b(\theta)}{\phi} = a\big(-\frac{y}{\mu} - \log\mu\big)$, which matches the first two terms of the logarithm above, because $b(\theta) = -\log(-\theta) = -\log(1/\mu) = \log\mu$. The remaining terms $a\log a + (a-1)\log y - \log\Gamma(a)$ do not involve $\mu$ and form $c(y,\phi)$ with $a = 1/\phi$.

The four examples are collected in one table. In the last column, $\mu = b'(\theta)$ is derived in Section 15.5.

| Distribution | $\theta$ | $\phi$ | $b(\theta)$ | range of $\theta$ | mean $\mu = b'(\theta)$ |
|---|---|---|---|---|---|
| Normal $\mathcal{N}(\mu,\sigma^2)$ | $\mu$ | $\sigma^2$ | $\theta^2/2$ | all of $\mathbb{R}$ | $\theta$ |
| Poisson $\mathcal{P}(\mu)$ | $\log\mu$ | 1 | $e^\theta$ | all of $\mathbb{R}$ | $e^\theta$ |
| Bernoulli $\mathcal{B}(p)$ | $\log\frac{p}{1-p}$ | 1 | $\log(1+e^\theta)$ | all of $\mathbb{R}$ | $\frac{e^\theta}{1+e^\theta}$ |
| Gamma (mean $\mu$, shape $a$) | $-1/\mu$ | $1/a$ | $-\log(-\theta)$ | $\theta < 0$ | $-1/\theta$ |

> **Worked example 15.2: the Bernoulli at $p = 0.3$**
>
> The canonical parameter is $\theta = \log(0.3/0.7) = -0.8473$. Then $b(\theta) = \log(1 + e^{-0.8473}) = \log(1/0.7)= 0.3567$, which equals $-\log(1-p)$ as it should. The density at $y = 1$ is $\exp(y\theta - b(\theta)) = \exp(-0.8473 - 0.3567) = e^{-1.2040} = 0.3000 = p$. At $y = 0$ it is $e^{-0.3567} = 0.7000 = 1-p$.

> **Worked example 15.3: the Gamma at mean 10 and shape 4**
>
> Here $\theta = -1/10 = -0.1$, $\phi = 1/4$, $b(\theta) = -\log(0.1) = 2.3026$. At $y = 8$ the density is $\exp\big(\frac{8(-0.1) - 2.3026}{0.25} + c\big)$ with $c = 4\log 4 + 3\log 8 - \log\Gamma(4) = 5.5452 + 6.2383 - 1.7918 = 9.9917$. The first part of the exponent is $(-0.8 - 2.3026)/0.25 = -12.4103$, so the full exponent is $-12.4103 + 9.9917 = -2.4186$ and the density is $e^{-2.4186} = 0.0890$. A direct evaluation of the Gamma density with shape 4 and scale 2.5 at $y = 8$ gives the same value.

Notice what the canonical form hides and what it displays. It hides the family-specific algebra inside $b$ and $c$. It displays the one thing regression cares about: the response enters the exponent linearly, multiplied by the parameter. In the log-likelihood the function $c(y,\phi)$ does not involve $\theta$, so it plays no role in maximizing over the parameters.

## 15.5 The mean and the variance come from the function $b$

### The problem

Suppose a colleague hands you a density in canonical form with some function $b$. To use it in regression you need its mean (this is what the link will be attached to) and its variance (this tells you how noisy the data are at each mean). Integrating $y f_\theta(y)$ and $y^2f_\theta(y)$ would be painful for each new $b$. Fortunately there is a shortcut: both come from derivatives of $b$.

### Two identities for any smooth family

Let $\ell(\theta) = \log f_\theta(Y)$ denote the log-likelihood of one observation, considered as a function of $\theta$. Its derivative with respect to $\theta$ is called the **score**; Chapter 6 used it to define the Fisher information.

> **Theorem 15.1 (score identities)**
>
> Let $f_\theta(y)$ be twice differentiable in $\theta$. If derivatives with respect to $\theta$ may be exchanged with integration over $y$ (for a mass function, read sums for integrals), then
>
> 1. $\mathbb{E}\big(\ell'(\theta)\big) = 0$;
> 2. $\mathbb{E}\big(\ell''(\theta)\big) + \mathbb{E}\big(\ell'(\theta)^2\big) = 0$, equivalently $\mathrm{Var}\big(\ell'(\theta)\big) = -\mathbb{E}\big(\ell''(\theta)\big)$.

**Proof.** Every density integrates to one, $\int f_\theta(y)\,dy = 1$ for all $\theta$. The right-hand side is constant, so differentiating gives zero. Exchanging derivative and integral, $\int \partial_\theta f_\theta(y)\,dy = 0$. Because $\partial_\theta \log f_\theta = \partial_\theta f_\theta / f_\theta$, we have $\partial_\theta f_\theta = \ell'(\theta)f_\theta$, so $\int \ell'(\theta) f_\theta(y)\,dy = \mathbb{E}(\ell'(\theta)) = 0$. This is identity 1.

Differentiate $\int \ell'(\theta)f_\theta(y)\,dy = 0$ once more with respect to $\theta$, using the product rule:

$$
\int \ell''(\theta) f_\theta\,dy + \int \ell'(\theta)\,\partial_\theta f_\theta\,dy = 0 .
$$

Substitute $\partial_\theta f_\theta = \ell'(\theta) f_\theta$ in the second integral and get $\mathbb{E}(\ell'') + \mathbb{E}(\ell'^2) = 0$. Since $\mathbb{E}(\ell') = 0$, we have $\mathbb{E}(\ell'^2) = \mathrm{Var}(\ell')$, which gives the equivalent form. $\blacksquare$

The quantity $\mathrm{Var}(\ell'(\theta)) = -\mathbb{E}(\ell''(\theta))$ is the **Fisher information** $I(\theta)$ of Chapter 6 (this is the answer to Problem Set 11, Problem 2, part 1c).

### Reading off the mean and variance

For the canonical family $\ell(\theta) = \frac{Y\theta - b(\theta)}{\phi} + c(Y,\phi)$, so

$$
\ell'(\theta) = \frac{Y - b'(\theta)}{\phi}, \qquad \ell''(\theta) = -\frac{b''(\theta)}{\phi}.
$$

Identity 1 says $0 = \mathbb{E}(\ell') = \frac{\mathbb{E}(Y) - b'(\theta)}{\phi}$. Hence

$$
\mathbb{E}(Y) = \mu = b'(\theta).
$$

Identity 2 in its variance form says $\mathrm{Var}\big(\frac{Y - b'(\theta)}{\phi}\big) = \frac{b''(\theta)}{\phi}$. The left side equals $\mathrm{Var}(Y)/\phi^2$, because $b'(\theta)$ is a constant. Multiplying by $\phi^2$:

$$
\mathrm{Var}(Y) = \phi\, b''(\theta).
$$

> **Key idea: everything is in $b$**
>
> For a canonical exponential family, $\mathbb{E}(Y) = b'(\theta)$, $\mathrm{Var}(Y) = \phi\,b''(\theta)$, and the Fisher information for $\theta$ is $I(\theta) = b''(\theta)/\phi$. Because $\mathrm{Var}(Y) > 0$ unless $Y$ is constant, $b''(\theta) > 0$: the function $b$ is strictly convex and $b'$ is strictly increasing.

The Fisher information is simple here because $\ell''(\theta) = -b''(\theta)/\phi$ is not random, so its expectation is itself.

Since $\mu = b'(\theta)$ is a function of $\theta$ and $b'$ is strictly increasing, we can write $\theta$ as a function of $\mu$ and express the variance as a function of the mean, $\mathrm{Var}(Y) = \phi\, V(\mu)$ where $V(\mu) = b''\big((b')^{-1}(\mu)\big)$ is called the **variance function**. This is the formula that tells us how noise depends on the mean.

| Family | $b'(\theta)$ | $b''(\theta)$ | $V(\mu)$ | $\mathrm{Var}(Y)$ |
|---|---|---|---|---|
| Normal | $\theta$ | $1$ | $1$ | $\sigma^2$ |
| Poisson | $e^\theta$ | $e^\theta$ | $\mu$ | $\mu$ |
| Bernoulli | $\frac{e^\theta}{1+e^\theta}$ | $\frac{e^\theta}{(1+e^\theta)^2}$ | $\mu(1-\mu)$ | $\mu(1-\mu)$ |
| Gamma | $-1/\theta$ | $1/\theta^2$ | $\mu^2$ | $\mu^2/a$ |

The figure displays $b$, $b'$ and $b''$ for the Bernoulli, Poisson and Gamma families. The slope of $b$ at $\theta$ is the mean, and the slope of the mean curve $b'$ is the variance (up to the factor $\phi$).

<!-- visual:f15-2 -->

In each panel, find the point $\theta$ marked on the horizontal axis: the height of the middle curve is the mean $\mu$ there, and the height of the lowest curve is $b''(\theta)$, which is the variance when $\phi = 1$. Notice that all three of the $b$ curves are convex, that the Bernoulli mean saturates at 0 and 1 (so the variance shrinks to 0 at both ends), and that for the Gamma family $\theta$ must be negative.

> **Worked example 15.4: mean and variance of the Gamma and Bernoulli families**
>
> *Bernoulli, $p = 0.3$.* From Worked example 15.2, $\theta = -0.8473$. Then $b'(\theta) = e^\theta/(1+e^\theta) = 0.4286/1.4286 = 0.3$ and $b''(\theta) = 0.3\times 0.7 = 0.21$. So the mean is 0.3 and the variance is $\phi\,b'' = 0.21 = p(1-p)$. The Fisher information for $\theta$ is $0.21$. As a check using Chapter 6, the information for $p$ is $1/(p(1-p)) = 4.762$, and the parameter $\theta$ is related to $p$ by $dp/d\theta = p(1-p) = 0.21$, so $I(\theta) = I(p)\,(dp/d\theta)^2 = 4.762\times 0.0441 = 0.21$. The two routes agree.
>
> *Gamma, mean 10, shape 4.* Here $\theta = -0.1$ and $\phi = 0.25$. $b'(\theta) = -1/\theta = 10$, $b''(\theta) = 1/\theta^2 = 100$, and $\mathrm{Var}(Y) = \phi\,b'' = 0.25\times 100 = 25$. A Gamma variable with shape 4 and scale 2.5 has variance $4\times 2.5^2 = 25$. The standard deviation is $5$, which is $0.5\mu = \sqrt{\phi}\,\mu$.

The last line of the example shows the feature that makes the Gamma family useful: the standard deviation is proportional to the mean, with the constant of proportionality $\sqrt\phi$, the same at every mean.

### The form used in the problem set

Problem Set 11, Problem 2 uses a sign convention that is slightly different. The density is $f_\theta(x) = a(x)\exp(-\theta x + b(\theta))$ on a sample space $\mathcal{X}$, with $a>0$. The log-likelihood is $\ell(\theta) = \log a(X) - \theta X + b(\theta)$, so $\ell'(\theta) = -X + b'(\theta)$ and $\ell''(\theta) = b''(\theta)$. Identity 1 gives $\mathbb{E}(X) = b'(\theta)$. Identity 2 gives $\mathrm{Var}(X) = \mathrm{Var}(\ell') = -\mathbb{E}(\ell'') = -b''(\theta)$. Note the sign: in this convention $b$ is concave.

For the Gamma distribution with fixed shape $\alpha$ and rate $\theta$, the sample space is $\mathcal{X} = (0,\infty)$, $a(x) = x^{\alpha - 1}/\Gamma(\alpha)$, and $b(\theta) = \alpha\log\theta$. Then $b'(\theta) = \alpha/\theta$ and $b''(\theta) = -\alpha/\theta^2$, so

$$
\mathbb{E}(X) = \frac{\alpha}{\theta}, \qquad \mathrm{Var}(X) = \frac{\alpha}{\theta^2},
$$

which are the mean and variance of the Gamma distribution with shape $\alpha$ and rate $\theta$, obtained without ever integrating $x f(x)$.

## 15.6 The link function

### The problem

We now have a response distribution with mean $\mu$. Which function ties $\mu$ to $\mathbf{x}^\top\boldsymbol\beta$? The parameter $\boldsymbol\beta$ has to appear in the likelihood, otherwise there is nothing for maximum likelihood to work on. The linear predictor $\mathbf{x}^\top\boldsymbol\beta$ ranges over all of $\mathbb{R}$ as $\boldsymbol\beta$ and $\mathbf{x}$ vary, whereas the mean has a restricted range: $\mu > 0$ for counts, $0 < \mu < 1$ for Bernoulli responses, $\mu > 0$ for Gamma responses. The link must bridge this gap.

### Definition

> **Definition 15.4 (link function)**
>
> A **link function** $g$ relates the mean to the linear predictor: $g(\mu) = \mathbf{x}^\top\boldsymbol\beta$, equivalently $\mu = g^{-1}(\mathbf{x}^\top\boldsymbol\beta)$. The function $g$ is required to be monotone increasing and differentiable. It should map the set of allowed means onto $\mathbb{R}$ (so that every value of the linear predictor corresponds to a legal mean).

The requirement that $g$ be monotone increasing means that a larger linear predictor always means a larger mean, so the sign of a coefficient keeps its natural meaning. Differentiability is what the likelihood calculus of Chapter 16 will use.

### The standard choices

| Response | Allowed means | Link $g(\mu)$ | Inverse link $g^{-1}(\eta)$ |
|---|---|---|---|
| Gaussian (linear model) | $\mathbb{R}$ | $\mu$ (identity) | $\eta$ |
| Poisson | $(0,\infty)$ | $\log\mu$ | $e^\eta$ |
| Bernoulli, logit | $(0,1)$ | $\log\frac{\mu}{1-\mu}$ | $\frac{e^\eta}{1+e^\eta}$ |
| Bernoulli, probit | $(0,1)$ | $\Phi^{-1}(\mu)$ | $\Phi(\eta)$ |
| Bernoulli, complementary log-log | $(0,1)$ | $\log\big(-\log(1-\mu)\big)$ | $1 - e^{-e^\eta}$ |
| Gamma (reciprocal, as used in the lecture) | $(0,\infty)$ | $1/\mu$ | $1/\eta$ |

Here $\eta = \mathbf{x}^\top\boldsymbol\beta$ and $\Phi$ is the cumulative distribution function (cdf) of the standard normal distribution $\mathcal{N}(0,1)$. For Bernoulli data the course lists three choices that all map $(0,1)$ to $\mathbb{R}$ and calls the logit "the natural choice", a statement made precise in Section 15.7. The reciprocal link for Gamma responses, however, has a restriction we should not hide: $1/\eta$ is positive only when $\eta>0$. A reciprocal link therefore only produces a legal mean for those $\mathbf{x}$ and $\boldsymbol\beta$ with $\mathbf{x}^\top\boldsymbol\beta > 0$. It is also *decreasing*, so strictly it breaks the monotone-increasing requirement of Definition 15.4. Section 15.7 explains why this is harmless.

The three Bernoulli links are compared in the following figure. The left panel plots the inverse links, which map the real line into $(0,1)$; the right panel plots the links themselves, which stretch $(0,1)$ over the whole real line.

<!-- visual:f15-3 -->

Notice that the inverse logit and the normal cdf are both S-shaped curves through $(0, \tfrac12)$, and that they are close but not identical: the normal cdf rises more steeply at the centre of the picture, while the logistic curve has heavier tails (it approaches 0 and 1 more slowly; at $\eta = 3$ the inverse logit is $0.9526$ and $\Phi(3) = 0.9987$). The course computes the slopes at $\mu = \tfrac12$: the logit link has derivative $\frac{1}{\mu} + \frac{1}{1-\mu} = 4$ there, whereas the probit link has derivative $1/\varphi(0) = \sqrt{2\pi} \approx 2.507$, where $\varphi$ is the standard normal density. The inverse functions have reciprocal slopes: the inverse logit has slope $1/4$ at $\eta=0$, and the normal cdf has slope $\varphi(0) = 0.399$. So the probit probability rises faster with $\eta$ near the centre, and to produce the same rise a logit model needs a larger coefficient. That is why probit coefficients are typically smaller than logit coefficients fitted to the same data (Exercise 14).

### Two examples from the lecture

The **epidemic** example has $\mu_i = \gamma e^{\delta t_i}$ with $\gamma>0$. Taking logarithms gives $\log\mu_i = \log\gamma + \delta t_i = \beta_0 + \beta_1 t_i$: a log link makes the model linear in the parameters $(\beta_0,\beta_1) = (\log\gamma, \delta)$. A count response suggests a Poisson distribution with mean $\mu_i$.

> **Worked example 15.5: Poisson growth of cases**
>
> Take $\gamma = 5$ and $\delta = 0.2$ per day, so $\beta_0 = \log 5 = 1.6094$ and $\beta_1 = 0.2$. The expected counts are $\mu(0) = 5$, $\mu(5) = 5e^{1} = 13.59$ and $\mu(10) = 5e^{2} = 36.95$. Each day multiplies the expected count by $e^{0.2} = 1.2214$, a 22.1% daily increase, whatever the day. The probability that day 0 has no case at all is $P(Y=0) = e^{-5} = 0.00674$. For a Poisson variable the variance equals the mean, so on day 10 the standard deviation is $\sqrt{36.95} = 6.08$: the scatter grows with the count, as in panel (a) of the first figure of this chapter.

The **prey capture** example has $\mu_i = \alpha x_i/(h + x_i)$. Take reciprocals:

$$
\frac{1}{\mu_i} = \frac{h + x_i}{\alpha x_i} = \frac{1}{\alpha} + \frac{h}{\alpha}\cdot\frac{1}{x_i} = \beta_0 + \beta_1\frac{1}{x_i}.
$$

With the reciprocal link, $g(\mu_i) = 1/\mu_i$, and with the *transformed covariate* $1/x_i$, the model is linear in $(\beta_0,\beta_1) = (1/\alpha, h/\alpha)$. This is a point worth remembering: a GLM is linear in the *parameters*, and the covariates may be transformed in any way. The course proposes a Gamma distribution for the response, because the standard deviation of the capture rate is plausibly proportional to the mean, which is exactly the variance structure computed in Worked example 15.4.

> **Worked example 15.6: saturating capture rate**
>
> Let $\alpha = 0.8$ (maximal rate) and $h = 0.5$. Then $\beta_0 = 1/\alpha = 1.25$ and $\beta_1 = h/\alpha = 0.625$. At prey density $x = 0.5 = h$: $g(\mu) = 1.25 + 0.625/0.5 = 2.5$, so $\mu = 1/2.5 = 0.4$, which is half of $\alpha$, as the definition of $h$ requires. At $x = 3$: $g(\mu) = 1.25 + 0.625/3 = 1.4583$, so $\mu = 0.6857$, close to the ceiling 0.8. If the shape is $a = 25$, then $\phi = 0.04$ and the coefficient of variation is $\sqrt\phi = 0.2$: the standard deviation is $0.2 \times 0.4 = 0.08$ at $x = 0.5$ and $0.2\times 0.6857 = 0.137$ at $x=3$.

The third example (the Kyphosis data) is treated after we have the canonical link, in Section 15.8.

## 15.7 The canonical link

### The idea

Among all the legal links for a given family there is one that needs no judgement. The canonical parameter $\theta$ of the exponential family lives on a whole interval (usually all of $\mathbb{R}$), exactly like the linear predictor. So why not just model the canonical parameter itself as linear, $\theta = \mathbf{x}^\top\boldsymbol\beta$?

> **Definition 15.5 (canonical link)**
>
> The link $g$ that maps the mean to the canonical parameter, $g(\mu) = \theta$, is called the **canonical link**. Because $\mu = b'(\theta)$, it is $g = (b')^{-1}$, the inverse function of $b'$.

### It is always monotone and differentiable

We must check that $(b')^{-1}$ is monotone increasing and differentiable. We know from Section 15.5 that $\mathrm{Var}(Y) = \phi b''(\theta) > 0$ whenever $\phi>0$ and $Y$ is not constant. So $b''>0$, and $b'$ is strictly increasing and differentiable. A strictly increasing differentiable function has a strictly increasing inverse (whose derivative is $1/b''$). Moreover, $b'$ maps the allowed set of $\theta$ onto the allowed set of means by the very definition $\mu = b'(\theta)$. So the canonical link maps allowed means onto the allowed values of $\theta$. When those values fill all of $\mathbb{R}$ (Normal, Poisson, Bernoulli), this is exactly the range requirement of Definition 15.4. For the Gamma family the allowed values of $\theta$ are only $(-\infty, 0)$, so the canonical link is monotone and differentiable but does *not* map onto $\mathbb{R}$. The model then makes sense only when the linear predictor is negative (see below).

### The canonical links of the four examples

The table in Section 15.4 gives $b$; we invert $b'$ for each family.

- Normal. $b'(\theta) = \theta = \mu$, so $g(\mu) = \mu$: the identity link, which is the linear model.
- Poisson. $b'(\theta) = e^\theta = \mu$ gives $\theta = \log\mu$: the log link.
- Bernoulli. $b'(\theta) = \frac{e^\theta}{1+e^\theta} = \mu$. Solve: $e^\theta = \mu(1 + e^\theta)$, so $e^\theta(1-\mu) = \mu$ and $\theta = \log\frac{\mu}{1-\mu}$: the logit link.
- Gamma. $b'(\theta) = -1/\theta = \mu$ gives $\theta = -1/\mu$: the (negative) reciprocal link.

> **Worked example 15.7: the canonical link of a Bernoulli variable at $\mu = 0.3$**
>
> $g(0.3) = \log(0.3/0.7) = -0.8473$. In the other direction $b'(-0.8473) = e^{-0.8473}/(1 + e^{-0.8473}) = 0.4286/1.4286 = 0.3$. The two are inverse functions, as claimed.

Two things here are worth noticing. First, the logit link, which the course called "the natural choice" for 0/1 data, is not a convention: it falls out of the algebra of the Bernoulli distribution. Second, the canonical link of the Gamma family is $-1/\mu$, which requires $\mathbf{x}^\top\boldsymbol\beta<0$ because $\theta<0$. The course's table lists the Gamma canonical link as $-1/\mu$, which is increasing. The "reciprocal" link $+1/\mu$ used for prey capture in Section 15.6 differs by a sign and is *decreasing*, so strictly it does not satisfy the monotone-increasing requirement of Definition 15.4. This is harmless for modelling, since flipping the sign of $\boldsymbol\beta$ turns one into the other, but it is a reminder to check the sign convention of any software.

### What the canonical link buys

If $g$ is canonical, $\theta_i = \mathbf{x}_i^\top\boldsymbol\beta$ for each individual $i$. For $n$ independent observations $(\mathbf{x}_i, Y_i)$, with $Y_i \mid \mathbf{x}_i$ in the canonical family with canonical parameter $\theta_i$, the log-likelihood is

$$
\ell_n(\boldsymbol\beta) = \sum_{i=1}^n \frac{Y_i\,\mathbf{x}_i^\top\boldsymbol\beta - b(\mathbf{x}_i^\top\boldsymbol\beta)}{\phi} + \sum_{i=1}^n c(Y_i,\phi).
$$

The first sum is linear in $\boldsymbol\beta$ minus a convex function of $\boldsymbol\beta$ (the function $\boldsymbol\beta \mapsto b(\mathbf{x}_i^\top\boldsymbol\beta)$ is a convex function composed with a linear map), so $\ell_n$ is concave. Its gradient is $\sum_i (Y_i - \mu_i)\mathbf{x}_i/\phi$ with $\mu_i = b'(\mathbf{x}_i^\top\boldsymbol\beta)$, a linear combination of the $\mathbf{x}_i$, and its Hessian is $-\sum_i b''(\mathbf{x}_i^\top\boldsymbol\beta)\mathbf{x}_i\mathbf{x}_i^\top/\phi$, which does not involve the responses $Y_i$ at all. These "light cancellations" (the lecturer's phrase) are why the canonical link is the default choice. With another link, $\theta_i = (b')^{-1}\big(g^{-1}(\mathbf{x}_i^\top\boldsymbol\beta)\big)$ is a more complicated function of the linear predictor: first apply $g^{-1}$ to get the mean, then $(b')^{-1}$ to get the canonical parameter. The nice structure is lost. Chapter 16 uses this for the maximum likelihood estimation of $\boldsymbol\beta$.

## 15.8 Logistic, Poisson and Gamma regression

### Logistic regression and the Kyphosis data

Back to the third example of Section 15.1. For child $i$ the response $Y_i \in \{0,1\}$ indicates whether a deformity is present, and $\mathbf{x}_i = (1, \text{Age}_i, \text{Number}_i, \text{Start}_i)^\top$ collects an intercept and the three covariates. The source notes (Lecture 10) reason in three steps. The response is binary, so there is no choice about the random component: $Y \mid \mathbf{x}$ is Bernoulli with mean $\mu(\mathbf{x}) \in (0,1)$. We cannot write $\mu(\mathbf{x}) = \mathbf{x}^\top\boldsymbol\beta$ because the right-hand side ranges over $\mathbb{R}$. We need an invertible function $f$ with $f(\mathbf{x}^\top\boldsymbol\beta) \in (0,1)$, and the inverse of the logit is the most natural one. Altogether:

$$
\log\frac{p_i}{1 - p_i} = \mathbf{x}_i^\top\boldsymbol\beta, \qquad p_i = \frac{e^{\mathbf{x}_i^\top\boldsymbol\beta}}{1 + e^{\mathbf{x}_i^\top\boldsymbol\beta}}.
$$

The retained course materials describe the Kyphosis data and the model but we use no fitted coefficients for it here; the numbers in the next example are therefore an *illustration* with made-up coefficients and a single covariate.

> **Worked example 15.8: reading a logistic model (illustration, not Kyphosis estimates)**
>
> Suppose a single score $x$ and $\beta_0 = -3$, $\beta_1 = 0.4$. At $x = 5$, $\eta = -1$, the odds are $e^{-1} = 0.3679$ and $p = 0.3679/1.3679 = 0.2689$. At $x = 6$, $\eta = -0.6$, the odds are $e^{-0.6} = 0.5488$ and $p = 0.3543$. One extra unit of $x$ multiplies the *odds* by $e^{\beta_1} = e^{0.4} = 1.4918$: $0.3679 \times 1.4918 = 0.5488$. It does not add a constant to the probability: the probability went up by $0.0854$ here, and the increase would be different at another $x$. The variance of the response is $p(1-p) = 0.1966$ at $x=5$ and $0.2288$ at $x=6$, so the noise depends on $x$ through $\mu$.

The log-likelihood for $n$ independent 0/1 responses with $\theta_i = \log\frac{p_i}{1-p_i} = \mathbf{x}_i^\top\boldsymbol\beta$ is, from Section 15.7 with $b(\theta) = \log(1+e^\theta)$ and $\phi = 1$,

$$
\ell_n(\boldsymbol\beta) = \sum_{i=1}^n\Big[Y_i\,\mathbf{x}_i^\top\boldsymbol\beta - \log\big(1 + e^{\mathbf{x}_i^\top\boldsymbol\beta}\big)\Big].
$$

Differentiating, the gradient and Hessian are

$$
\nabla\ell_n(\boldsymbol\beta) = \sum_{i=1}^n (Y_i - p_i)\,\mathbf{x}_i, \qquad H_{\ell_n}(\boldsymbol\beta) = -\sum_{i=1}^n p_i(1-p_i)\,\mathbf{x}_i\mathbf{x}_i^\top,
$$

with $p_i = e^{\mathbf{x}_i^\top\boldsymbol\beta}/(1+e^{\mathbf{x}_i^\top\boldsymbol\beta})$, since $\frac{d}{dt}\log(1+e^t) = \frac{e^t}{1+e^t}$ and $\frac{d}{dt}\frac{e^t}{1+e^t} = \frac{e^t}{(1+e^t)^2}$. For every vector $\mathbf{v}$, $-\mathbf{v}^\top H\mathbf{v} = \sum_i p_i(1-p_i)(\mathbf{x}_i^\top\mathbf{v})^2 \ge 0$, and it is strictly positive when the vectors $\mathbf{x}_i$ span $\mathbb{R}^p$, because every weight $p_i(1-p_i)$ is positive. So $H$ is negative definite and $\ell_n$ is strictly concave: a stationary point is the unique global maximizer. The Hessian does not contain the $Y_i$, so $H = \mathbb{E}(H) = -I(\boldsymbol\beta)$, the information matrix of Chapter 6. Newton's method updates $\boldsymbol\beta^{(k+1)} = \boldsymbol\beta^{(k)} - H(\boldsymbol\beta^{(k)})^{-1}\nabla\ell_n(\boldsymbol\beta^{(k)})$.

> **Worked example 15.9: one Newton step for a tiny logistic regression**
>
> Take $n=3$ observations with $\mathbf{x}_i = (1, x_i)^\top$, $x = (0,1,2)$ and $Y = (0,0,1)$. Start at $\boldsymbol\beta^{(0)} = (0,0)$, where every $p_i = \tfrac12$.
>
> Gradient: $\sum(Y_i - \tfrac12)\mathbf{x}_i = -\tfrac12(1,0) - \tfrac12(1,1) + \tfrac12(1,2) = (-\tfrac12, \tfrac12)$.
>
> Hessian: $-\tfrac14\sum\mathbf{x}_i\mathbf{x}_i^\top = -\tfrac14\begin{bmatrix}3 & 3\\ 3 & 5\end{bmatrix}$.
>
> Newton step: solve $-H\,\boldsymbol\delta = \nabla\ell$, i.e. $\tfrac14\begin{bmatrix}3&3\\3&5\end{bmatrix}\boldsymbol\delta = (-\tfrac12,\tfrac12)$. Subtracting the first equation from the second gives $\tfrac12\delta_2 = 1$, so $\delta_2 = 2$, and then $\tfrac34\delta_1 + \tfrac32 = -\tfrac12$ gives $\delta_1 = -\tfrac83$. So $\boldsymbol\beta^{(1)} = (-8/3, 2)$. One step already points in the right direction: the probability of success increases with $x$.

(Full details of the iteration, including its generalization to non-canonical links, are the subject of Chapter 16. Iterating this exact step from $(0,0)$ would not converge for these data, because $Y$ is perfectly separated by $x$: the likelihood has no finite maximizer. See Section 15.10.)

### Poisson regression

With the canonical log link, $\log\mu_i = \mathbf{x}_i^\top\boldsymbol\beta$, so $\mu_i = \exp(\mathbf{x}_i^\top\boldsymbol\beta)$. Increasing the $j$-th covariate by one unit multiplies the mean by $e^{\beta_j}$. The variance equals the mean, so the noise grows with the count, which is why the data in panel (a) of the first figure fan out. Worked example 15.5 is a Poisson regression with a single covariate.

### Gamma regression

For positive, right-skewed responses whose standard deviation is proportional to the mean, the Gamma family with $V(\mu) = \mu^2$ and $\mathrm{Var}(Y) = \phi\mu^2$ is the standard choice. The link can be the reciprocal link of the prey example (Worked example 15.6), which needs a positive linear predictor, or the log link, which gives a positive mean for every value of the linear predictor. One interactive figure compares the three models. The reader chooses the family, the link, and the two coefficients, and sees the mean curve and the spread of the response around it.

<!-- visual:i15-1 -->

Start from the default (Bernoulli, logit, $\beta_0=-3$, $\beta_1=0.4$) and check that the readout at $x=5$ matches Worked example 15.8. Then switch the family to Poisson and watch the band widen with the mean; switch to Gamma and see the band widen in proportion to the mean. Finally keep the Bernoulli family and replace the logit by the probit. With the same coefficients the probit curve is noticeably steeper: at $x = 5$ the mean drops from $0.2689$ to $\Phi(-1) = 0.1587$. Now divide both coefficients by about 1.6 (take $\beta_0 = -1.9$, $\beta_1 = 0.25$). The probit curve is then close to the original logit curve, for example $\Phi(-0.65) = 0.2578$ at $x=5$. The two links can describe almost the same curve, but they need different coefficients to do it.

## 15.9 Latent variables: where logit and probit come from

### The problem

A link function looks like a modelling convenience. Is there a story that explains *why* a particular $g$ is natural? Often there is: the 0/1 outcome is the shadow of an underlying continuous quantity that obeys an ordinary linear model, and we only observe whether that quantity crossed a threshold. (Examples: whether a patient's underlying severity exceeds a threshold for a diagnosis; whether a customer's willingness to pay exceeds the price.) Problem Set 11, Problem 3, makes this precise.

### The latent-variable model

Let $Y = \mathbf{X}^\top\boldsymbol\beta + \varepsilon$ be a linear regression with $\boldsymbol\beta \in \mathbb{R}^p$, explanatory vector $\mathbf{X}$ and error $\varepsilon$ with cdf $F$, independent of $\mathbf{X}$. We assume that $F$ is continuous and strictly increasing, so that $P(\varepsilon = t) = 0$ for every $t$ and the inverse $F^{-1}$ exists. Both noise distributions used below satisfy this. Suppose we never see $Y_i$. All we observe is the indicator

$$
Z_i = \mathbb{1}\{Y_i \ge 0\}.
$$

The unobserved $Y_i$ are called **latent variables**; the observed sample is $(\mathbf{X}_1,Z_1),\dots,(\mathbf{X}_n,Z_n)$.

**Step 1: the conditional distribution of $Z$.** Given $\mathbf{X}$, the variable $Z$ takes only the values 0 and 1, so it is Bernoulli, and its mean is

$$
\mu(\mathbf{X}) = P(Z = 1 \mid \mathbf{X}) = P(\mathbf{X}^\top\boldsymbol\beta + \varepsilon \ge 0 \mid \mathbf{X}) = P(\varepsilon \ge -\mathbf{X}^\top\boldsymbol\beta) = 1 - F(-\mathbf{X}^\top\boldsymbol\beta).
$$

The third equality uses the independence of $\varepsilon$ and $\mathbf{X}$ (given $\mathbf{X}$, the number $\mathbf{X}^\top\boldsymbol\beta$ is a constant and $\varepsilon$ keeps its distribution), and the last one uses $P(\varepsilon \ge t) = 1 - F(t)$ for a continuous cdf.

**Step 2: the link.** If the noise distribution is *symmetric* about 0, then $F(-t) = 1 - F(t)$, and

$$
\mu(\mathbf{X}) = F(\mathbf{X}^\top\boldsymbol\beta), \qquad\text{so}\qquad g(\mu) = F^{-1}(\mu) = \mathbf{X}^\top\boldsymbol\beta .
$$

The link is the quantile function $F^{-1}$ of the noise. Without symmetry the same argument gives $g(\mu) = -F^{-1}(1-\mu)$, which is still increasing. In both cases we have a GLM with a Bernoulli response, and the choice of noise distribution *is* the choice of link.

The figure shows what the model says. For a given value of the linear predictor $\eta = \mathbf{x}^\top\boldsymbol\beta$, the latent response $Y$ has the noise density shifted so that it is centred at $\eta$. The probability $P(Z = 1)$ is the area of this shifted density to the right of the threshold 0.

<!-- visual:i15-2 -->

Move $\eta$ to the right and the area to the right of zero grows from nearly nothing to nearly everything, tracing out the S-shaped inverse link. Compare the two noise families: with logistic noise the same $\eta$ gives a probability closer to $\tfrac12$ than with Gaussian noise, because the standard logistic noise is more spread out (variance $\pi^2/3 \approx 3.29$ instead of 1; see Worked example 15.10).

### Gaussian noise gives probit regression

Let $\varepsilon \sim \mathcal{N}(0,1)$. It is symmetric, with cdf $F = \Phi$, so $\mu(\mathbf{X}) = \Phi(\mathbf{X}^\top\boldsymbol\beta)$ and the link is $g = \Phi^{-1}$. This model is called **probit regression**. A noise variance $\sigma^2 \ne 1$ would give $\mu = \Phi(\mathbf{X}^\top\boldsymbol\beta/\sigma)$, so only the ratio $\boldsymbol\beta/\sigma$ can ever be learned from the 0/1 data: the scale of the latent variable is not identifiable. Setting $\sigma=1$ is a normalization, not an assumption about the world.

### Logistic noise gives logistic regression

Let $\varepsilon$ have the **logistic density** $f(t) = \dfrac{e^{-t}}{(1+e^{-t})^2}$, $t\in\mathbb{R}$. Its cdf is

$$
F(t) = \frac{1}{1 + e^{-t}} ,
$$

since $\frac{d}{dt}(1+e^{-t})^{-1} = e^{-t}(1+e^{-t})^{-2} = f(t)$, and $(1 + e^{-t})^{-1} \to 0$ as $t \to -\infty$. The density is symmetric: $f(-t) = e^{t}/(1+e^t)^2 = e^{-t}/(e^{-t} + 1)^2 = f(t)$ (multiply numerator and denominator by $e^{-2t}$). So the link is $F^{-1}$. To find it, solve $\mu = 1/(1+e^{-t})$: $e^{-t} = (1-\mu)/\mu$, hence $t = \log\frac{\mu}{1-\mu}$. This is the logit link, and the model is **logistic regression**.

So logistic regression has two different justifications that happen to agree: it is the canonical link of the Bernoulli family (Section 15.7), and it is the latent-variable model with logistic noise. Probit has only the second: its link is not canonical.

> **Worked example 15.10: the same linear predictor under the two noise models**
>
> Let $\mathbf{x}^\top\boldsymbol\beta = 0.8$. Probit: $\mu = \Phi(0.8) = 0.7881$. Logit: $\mu = 1/(1 + e^{-0.8}) = 0.6900$. The logistic noise has variance $\pi^2/3 \approx 3.29$ (standard deviation $\pi/\sqrt3 \approx 1.814$), larger than that of $\mathcal{N}(0,1)$. For the same $\eta$ it makes the sign of $Y$ more uncertain, so its probability is closer to $\tfrac12$. The fair comparison rescales the logistic predictor to equal spread: $\eta_{\text{logit}} = 1.814\times0.8 = 1.451$ gives $1/(1+e^{-1.451}) = 0.8102$, which is within $0.022$ of $0.7881$. Matching the slopes at the centre instead, with the factor $1.596$ of Exercise 14, gives $\eta_{\text{logit}} = 1.277$ and $0.7819$, within $0.007$.

The course remarks, truthfully, that in practice logit and probit are "essentially equivalent" and the choice is often a matter of taste or of the community's habit; software lets you pick either one.

## 15.10 Assumptions, edge cases and limitations

- **The dispersion is treated as known.** Everything above takes $\phi$ as known ($\phi = 1$ for Bernoulli and Poisson). For the Gaussian and Gamma families $\phi$ is a nuisance parameter, and the estimation of $\boldsymbol\beta$ does not depend on it, but standard errors do.
- **Variance is tied to the mean.** For the Poisson family $\mathrm{Var}(Y) = \mu$ and for the Bernoulli family $\mathrm{Var}(Y) = \mu(1-\mu)$, with no free parameter. If real count data have a variance much larger than the mean (overdispersion, Exercise 17), the Poisson GLM is a wrong model even if its mean function is right.
- **The mean is a function of a linear predictor, nothing more.** Interactions, curvature and transformations must be put into the covariates by hand (as with $1/x_i$ above).
- **Existence of the maximum likelihood estimator.** In logistic regression, if some linear combination of the covariates separates the 0s from the 1s perfectly (as in Worked example 15.9), the log-likelihood increases forever along a direction and no finite maximizer exists. Concavity guarantees uniqueness *if* a maximizer exists, not existence.
- **Domain restrictions.** The canonical Gamma link needs $\mathbf{x}^\top\boldsymbol\beta < 0$, the reciprocal link needs it positive; a fitted model can produce illegal means for new covariate values outside the range of the data.
- **Link versus distribution.** Changing the link changes the mean curve; changing the family changes the variance structure and the likelihood. They are separate decisions, even when the canonical link ties them together.
- **No fitted Kyphosis numbers.** The retained notes describe the Kyphosis study but we have not used any estimated coefficients from it here; the illustrations are labelled as such.

## 15.11 Exercises

1. **(Concept; adapted from Problem Set 11, Problem 1)** For each family, decide whether it is an exponential family and, if so, give $\eta$, $T$, $B$ and $h$ (one parameter): (a) $\mathrm{Exp}(\lambda)$ with density $\lambda e^{-\lambda x}$ on $x>0$; (b) $\mathrm{Bin}(10, p)$; (c) $\mathcal{U}([0,\vartheta])$.
2. **(Computation)** Write $\mathrm{Exp}(\lambda)$ with mean $\mu = 1/\lambda$ in canonical form $\exp(y\theta - b(\theta))$ with $\phi=1$. Find $\theta$, $b$, the mean and variance from $b$, and the canonical link.
3. **(Computation)** Let $S \sim \mathrm{Bin}(m,p)$ and $Y = S/m$. Show that $Y$ has a canonical exponential-family form with $\theta = \log\frac{p}{1-p}$, $b(\theta) = \log(1+e^\theta)$ and $\phi = 1/m$. Compute mean and variance of $Y$ from $b$, and evaluate the variance for $m=20$, $p=0.3$.
4. **(Proof; adapted from Problem Set 11, Problem 2)** Let $f_\theta(x) = a(x)\exp(-\theta x + b(\theta))$ and $\ell(\theta) = \log f_\theta(X)$. Assume derivatives and integrals may be exchanged. Prove that $\mathbb{E}[\ell'(\theta)] = 0$ and $\mathrm{Var}[\ell'(\theta)] = -\mathbb{E}[\ell''(\theta)]$, and deduce $\mathbb{E}[X] = b'(\theta)$ and $\mathrm{Var}[X] = -b''(\theta)$.
5. **(Computation; adapted from Problem Set 11, Problem 2)** Use Exercise 4 with $a(x) = x^{\alpha-1}/\Gamma(\alpha)$ and $b(\theta) = \alpha\log\theta$ to find the mean and variance of the Gamma distribution with shape $\alpha = 3$ and rate $\theta = 2$.
6. **(Computation)** In a Poisson regression with log link, $\log\mu(t) = 0.5 + 0.3\,t$. Find $\mu(2)$, the probability that $Y=0$ at $t=2$, the factor by which the mean grows per unit of $t$, and the time needed for the mean to double.
7. **(Computation)** A logistic model has $\mathrm{logit}\,p(x) = -4 + 0.08x$. Find $p(50)$ and $p(60)$, the odds ratio for a 10-unit increase in $x$, and the value of $x$ at which $p = 0.9$.
8. **(Concept)** A researcher fits $p(x) = 0.1 + 0.02x$ to binary data by least squares, with $x$ ranging between 0 and 60. Explain what goes wrong at $x = 60$ in terms of the mean, and in terms of the variance of a Bernoulli response.
9. **(Computation)** For a Gamma response with $\phi = 0.5$, use the canonical form to find $\theta$ at mean $\mu=4$, the variance of $Y$, and the canonical link value $g(4)$. What constraint does the canonical link put on the linear predictor?
10. **(Computation)** Take $n = 4$ logistic observations with $\mathbf{x}_i = (1, x_i)^\top$, $x = (-1,0,1,2)$ and $Y = (0,1,0,1)$. At $\boldsymbol\beta = (0,0)$ compute the gradient, the Hessian and the first Newton iterate.
11. **(Proof)** Prove that the canonical link $g = (b')^{-1}$ is strictly increasing. State exactly which property of the family you use.
12. **(Proof; adapted from Problem Set 11, Problem 3)** Let $Y = \mathbf{X}^\top\boldsymbol\beta + \varepsilon$ with $\varepsilon$ independent of $\mathbf{X}$ and with continuous cdf $F$. Let $Z = \mathbb{1}\{Y\ge0\}$. (a) Show $P(Z=1\mid\mathbf{X}) = 1 - F(-\mathbf{X}^\top\boldsymbol\beta)$ and identify the link when $F$ is symmetric. (b) For $\varepsilon\sim\mathcal{N}(0,1)$ prove that the link is $\Phi^{-1}$. (c) For $\varepsilon\sim\mathcal{N}(0,\sigma^2)$ find $P(Z=1\mid\mathbf{X})$ and say what can and cannot be estimated.
13. **(Computation; adapted from Problem Set 11, Problem 3)** Let the noise have the logistic density $f(t) = e^{-t}/(1+e^{-t})^2$. (a) Compute $F$. (b) Find the link. (c) Name the model. (d) For $\mathbf{x}^\top\boldsymbol\beta = 1.5$ compute $P(Z=1)$; and if the noise is the logistic variable multiplied by $2$, compute $P(Z=1)$ again.
14. **(Computation)** Compare probit and logit near $\mu = \tfrac12$. (a) Find the slope of the inverse link at $\eta=0$ for each. (b) Use the ratio to find the logit coefficient that approximately reproduces a probit model with slope coefficient 0.5, and compare $\Phi(0.5)$ with the logistic probability of the rescaled coefficient. (c) Compare with the ratio of the noise standard deviations, $\pi/\sqrt3$.
15. **(Application)** A predator's capture rate follows $\mu = \alpha x/(h+x)$ with $\alpha = 2.4$ and $h = 1.5$. (a) Find $\beta_0$ and $\beta_1$ of the reciprocal-link model in $1/x$. (b) Compute $\mu$ at $x = 3$ directly and through the link. (c) At what density is the rate $\alpha/2$? (d) With Gamma shape $a = 16$, find the standard deviation at $x = 3$.
16. **(Concept)** Choose a family and a link, and say why, for: (a) number of customer arrivals per hour as a function of the hour of the day; (b) time to complete a task, with standard deviation about 40% of the mean; (c) whether a loan is repaid, as a function of income; (d) the daily maximum temperature in degrees Celsius.
17. **(Application)** Eight daily counts are $2,7,1,9,3,0,6,4$. (a) Compute their mean and sample variance. (b) A Poisson model with this mean predicts what variance? Compute the ratio of the observed to the predicted variance. (c) What does this suggest about a Poisson GLM for these data?

### Solutions

> **Solution 15.1**
>
> (a) Yes. $\lambda e^{-\lambda x}\mathbb{1}\{x>0\} = \exp[-\lambda x + \log\lambda]\mathbb{1}\{x>0\}$, so $\eta = -\lambda$, $T(x)=x$, $B = -\log\lambda$, $h(x) = \mathbb{1}\{x>0\}$.
>
> (b) Yes. $\binom{10}{x}p^x(1-p)^{10-x} = \exp\big[x\log\frac{p}{1-p} + 10\log(1-p)\big]\binom{10}{x}$ for $x\in\{0,\dots,10\}$: $\eta = \log\frac{p}{1-p}$, $T(x) = x$, $B = -10\log(1-p)$, $h(x) = \binom{10}{x}$.
>
> (c) No. The support $[0,\vartheta]$ depends on the parameter, but in an exponential family $p_\vartheta(x)>0$ exactly where $h(x)>0$, which would not depend on $\vartheta$ (Proposition 15.1).

> **Solution 15.2**
>
> With $\mu = 1/\lambda$, the density is $\frac1\mu e^{-y/\mu} = \exp\big(y\cdot(-1/\mu) - \log\mu\big)$. Put $\theta = -1/\mu$, so $\log\mu = -\log(-\theta)$ and $b(\theta) = -\log(-\theta)$, $\theta<0$. Then $b'(\theta) = -1/\theta = \mu$ and $b''(\theta) = 1/\theta^2 = \mu^2$, so $\mathbb{E}(Y) = \mu = 1/\lambda$ and $\mathrm{Var}(Y) = \phi b'' = \mu^2 = 1/\lambda^2$. The canonical link is $g(\mu) = (b')^{-1}(\mu) = -1/\mu$. This is the Gamma family with shape $a=1$ ($\phi=1$).

> **Solution 15.3**
>
> $P(S = s) = \binom{m}{s}p^s(1-p)^{m-s} = \binom ms\exp\big[s\log\frac{p}{1-p} + m\log(1-p)\big]$. With $y = s/m$ so $s = my$ and $\theta = \log\frac{p}{1-p}$, we get $\log(1-p) = -\log(1+e^\theta) = -b(\theta)$, so the exponent is $m(y\theta - b(\theta)) = (y\theta - b(\theta))/\phi$ with $\phi = 1/m$, and $c(y,\phi) = \log\binom{m}{my}$. Then $\mathbb{E}(Y) = b'(\theta) = p$ and $\mathrm{Var}(Y) = \phi b''(\theta) = p(1-p)/m$. For $m=20$, $p=0.3$: $0.21/20 = 0.0105$.

> **Solution 15.4**
>
> We have $\ell(\theta) = \log a(X) - \theta X + b(\theta)$. Since $\int f_\theta(x)\,dx = 1$ for every $\theta$ (it is a probability density), differentiating in $\theta$ and exchanging derivative and integral gives $\int \partial_\theta f_\theta\,dx = 0$. As $\partial_\theta f_\theta = \ell'(\theta)f_\theta$ we get $\mathbb{E}[\ell'(\theta)] = 0$. Differentiating $\int\ell'(\theta)f_\theta\,dx = 0$ again gives $\int\ell'' f_\theta\,dx + \int\ell'^2f_\theta\,dx = 0$, that is $\mathbb{E}[\ell''] + \mathbb{E}[\ell'^2] = 0$. Because $\mathbb{E}[\ell'] = 0$, $\mathbb{E}[\ell'^2] = \mathrm{Var}[\ell']$.
>
> Now $\ell'(\theta) = -X + b'(\theta)$ and $\ell''(\theta) = b''(\theta)$. So $0 = \mathbb{E}[\ell'] = -\mathbb{E}[X] + b'(\theta)$ gives $\mathbb{E}[X] = b'(\theta)$. And $\mathrm{Var}[\ell'] = \mathrm{Var}[X]$ (adding a constant does not change the variance), which equals $-\mathbb{E}[\ell''] = -b''(\theta)$.

> **Solution 15.5**
>
> The Gamma density with shape $\alpha$ and rate $\theta$ is $\frac{x^{\alpha-1}}{\Gamma(\alpha)}\theta^\alpha e^{-\theta x} = a(x)\exp(-\theta x + \alpha\log\theta)$, so $b(\theta) = \alpha\log\theta$. Then $b'(\theta) = \alpha/\theta$ and $b''(\theta) = -\alpha/\theta^2$. By Exercise 4, $\mathbb{E}(X) = \alpha/\theta = 3/2 = 1.5$ and $\mathrm{Var}(X) = -b'' = \alpha/\theta^2 = 3/4 = 0.75$.

> **Solution 15.6**
>
> $\log\mu(2) = 0.5 + 0.6 = 1.1$, so $\mu(2) = e^{1.1} = 3.0042$. $P(Y=0) = e^{-\mu} = e^{-3.0042} = 0.0496$. Per unit of $t$ the mean is multiplied by $e^{0.3} = 1.3499$. The mean doubles when $e^{0.3\,\Delta} = 2$, i.e. $\Delta = \log 2/0.3 = 2.3105$.

> **Solution 15.7**
>
> At $x=50$: $\eta = -4 + 4 = 0$, so $p = \tfrac12$. At $x=60$: $\eta = 0.8$, $p = 1/(1+e^{-0.8}) = 0.6900$. A 10-unit increase adds $10\times0.08 = 0.8$ to the log-odds, so the odds ratio is $e^{0.8} = 2.2255$. For $p=0.9$ we need $\eta = \log(0.9/0.1) = \log 9 = 2.1972$, so $x = (2.1972 + 4)/0.08 = 77.47$.

> **Solution 15.8**
>
> At $x=60$ the fitted mean is $0.1 + 0.02\times60 = 1.3$, which is not a probability. For a Bernoulli response the variance is $\mu(1-\mu) = 1.3\times(-0.3) = -0.39<0$, which is impossible for a variance; so the model contradicts itself within the range of $x$. A link such as the logit keeps $\mu\in(0,1)$ for every $x$, and its variance $\mu(1-\mu)$ is always positive.

> **Solution 15.9**
>
> For the Gamma family, $\mu = b'(\theta) = -1/\theta$, so at $\mu=4$, $\theta = -1/4 = -0.25$. $b''(\theta) = 1/\theta^2 = 16$ and $\mathrm{Var}(Y) = \phi b'' = 0.5\times16 = 8$ (equal to $\phi\mu^2$). The canonical link $g(\mu) = -1/\mu$ gives $g(4) = -0.25 = \theta$. Since $\theta<0$, the canonical link requires $\mathbf{x}^\top\boldsymbol\beta<0$ for every $\mathbf{x}$ where the model is used.

> **Solution 15.10**
>
> At $\boldsymbol\beta=0$ all $p_i = \tfrac12$. Gradient: $\sum(Y_i - \tfrac12)\mathbf{x}_i = -\tfrac12(1,-1) + \tfrac12(1,0) - \tfrac12(1,1) + \tfrac12(1,2) = (0, \tfrac12 + 0 - \tfrac12 + 1) = (0, 1)$. Sums: $\sum\mathbf{x}_i\mathbf{x}_i^\top = \begin{bmatrix}4 & 2\\2 & 6\end{bmatrix}$, since $\sum x_i = 2$ and $\sum x_i^2 = 1+0+1+4 = 6$. Hessian $H = -\tfrac14\begin{bmatrix}4&2\\2&6\end{bmatrix} = -\begin{bmatrix}1 & 0.5\\0.5&1.5\end{bmatrix}$. Newton: $\boldsymbol\beta^{(1)} = -H^{-1}\nabla\ell$, so solve $\begin{bmatrix}1&0.5\\0.5&1.5\end{bmatrix}\boldsymbol\delta = (0,1)$. The determinant is $1.5 - 0.25 = 1.25$ and the inverse is $\frac{1}{1.25}\begin{bmatrix}1.5&-0.5\\-0.5&1\end{bmatrix}$, so $\boldsymbol\delta = \frac{1}{1.25}(-0.5, 1) = (-0.4, 0.8)$. Hence $\boldsymbol\beta^{(1)} = (-0.4, 0.8)$.

> **Solution 15.11**
>
> The property used is that $\mathrm{Var}(Y) = \phi\,b''(\theta) > 0$ for $\phi>0$ and a non-degenerate $Y$ (Section 15.5). Thus $b''>0$ on the parameter range, so $b'$ is strictly increasing there (a function with positive derivative is strictly increasing). A strictly increasing function is one-to-one, so it has an inverse; and the inverse of a strictly increasing function is strictly increasing (if $\mu_1<\mu_2$ and we had $(b')^{-1}(\mu_1) \ge (b')^{-1}(\mu_2)$, applying the increasing function $b'$ would give $\mu_1\ge\mu_2$, a contradiction). Its derivative is $1/b''(\theta) > 0$.

> **Solution 15.12**
>
> (a) $P(Z=1\mid\mathbf{X}) = P(\mathbf{X}^\top\boldsymbol\beta+\varepsilon\ge0\mid\mathbf{X}) = P(\varepsilon\ge-\mathbf{X}^\top\boldsymbol\beta) = 1 - F(-\mathbf{X}^\top\boldsymbol\beta)$, using independence of $\varepsilon$ and $\mathbf{X}$ and continuity of $F$. If $F$ is symmetric, $F(-t) = 1 - F(t)$, so this is $F(\mathbf{X}^\top\boldsymbol\beta)$, and $g = F^{-1}$.
>
> (b) $\Phi$ is symmetric because the standard normal density is even, so $P(Z=1\mid\mathbf{X}) = \Phi(\mathbf{X}^\top\boldsymbol\beta)$ and $g = \Phi^{-1}$ (probit).
>
> (c) $\varepsilon/\sigma\sim\mathcal{N}(0,1)$, so $P(Z=1\mid\mathbf{X}) = P(\varepsilon/\sigma\ge-\mathbf{X}^\top\boldsymbol\beta/\sigma) = \Phi(\mathbf{X}^\top\boldsymbol\beta/\sigma)$. The data depend on $(\boldsymbol\beta,\sigma)$ only through $\boldsymbol\beta/\sigma$: multiplying both by 2 gives the same distribution of $Z$, so $\boldsymbol\beta$ and $\sigma$ separately cannot be estimated, only the ratio.

> **Solution 15.13**
>
> (a) $F(t) = \int_{-\infty}^t\frac{e^{-s}}{(1+e^{-s})^2}ds = \frac{1}{1+e^{-t}}$, because the derivative of the right-hand side is $e^{-t}/(1+e^{-t})^2$ and it tends to 0 as $t\to-\infty$. (b) The density is even, so the link is $F^{-1}$. From $\mu = 1/(1+e^{-t})$ we get $e^{-t} = (1-\mu)/\mu$ and $t = \log\frac{\mu}{1-\mu}$: the logit link. (c) Logistic regression. (d) $P(Z=1) = F(1.5) = 1/(1+e^{-1.5}) = 0.8176$. With noise $2\varepsilon$, $P(2\varepsilon\ge-1.5) = P(\varepsilon\ge-0.75) = F(0.75) = 0.6792$: a larger noise scale pulls the probability towards $\tfrac12$.

> **Solution 15.14**
>
> (a) The inverse logit $F(\eta) = 1/(1+e^{-\eta})$ has derivative $F(1-F) = \tfrac14$ at $\eta = 0$. The normal cdf has derivative $\varphi(0) = 1/\sqrt{2\pi} = 0.3989$. (b) To match slopes at the centre, the logit coefficient must be $\tfrac{0.3989}{0.25} = 1.596$ times the probit coefficient. For a probit coefficient 0.5 this gives $0.798$. Then $\Phi(0.5) = 0.6915$ and $1/(1+e^{-0.798}) = 0.6895$: the two probabilities differ by about 0.002. (c) Equal variance gives the scaling $\pi/\sqrt3 = 1.814$. The two rules (1.596 for slopes at the centre, 1.814 for equal spread) are close but not identical, because the logistic distribution has heavier tails than the normal. Either gives a good approximation over the middle of the range, and they differ most in the tails.

> **Solution 15.15**
>
> (a) $\beta_0 = 1/\alpha = 1/2.4 = 0.4167$, $\beta_1 = h/\alpha = 1.5/2.4 = 0.625$. (b) Directly: $\mu = 2.4\times3/(1.5+3) = 7.2/4.5 = 1.6$. Through the link: $g(\mu) = 0.4167 + 0.625/3 = 0.625$ and $\mu = 1/0.625 = 1.6$. (c) $\mu = \alpha/2 = 1.2$ at $x = h = 1.5$. (d) $\phi = 1/16$, $\sqrt\phi = 0.25$, so the standard deviation is $0.25\times1.6 = 0.4$.

> **Solution 15.16**
>
> (a) Poisson, log link: counts, non-negative, and the variance grows with the mean; the hour of the day would enter through covariates (possibly transformed). (b) Gamma with $\phi = 0.4^2 = 0.16$ (so shape $a = 6.25$), since $\sqrt\phi$ is the coefficient of variation; the log link keeps the mean positive for every value of the linear predictor (the reciprocal link does so only when $\mathbf{x}^\top\boldsymbol\beta > 0$). (c) Bernoulli with the logit link (canonical) or probit; repaid or not is a 0/1 response with mean in $(0,1)$. (d) Gaussian with the identity link: temperature takes values on a continuous scale with roughly constant scatter, so the ordinary linear model is the GLM here (negative values are legitimate).

> **Solution 15.17**
>
> (a) The sum is 32, so the mean is $4$. The deviations are $-2,3,-3,5,-1,-4,2,0$, with squares $4,9,9,25,1,16,4,0$ summing to $68$; the sample variance is $68/7 = 9.714$. (b) A Poisson model with mean 4 has variance 4; the ratio is $9.714/4 = 2.43$. (c) The data are about 2.4 times more variable than a Poisson model allows (overdispersion). With only eight points one should not over-interpret a single ratio, but a ratio this far above 1 suggests that the Poisson variance assumption is doubtful and that standard errors computed under it would be too small.

## 15.12 Summary

A generalized linear model keeps the linear predictor $\mathbf{x}^\top\boldsymbol\beta$ of the linear model but relaxes two assumptions: the response distribution may be any member of an exponential family, and the mean is connected to the linear predictor through a link function $g$ instead of being equal to it.

- An exponential family has density $\exp[\sum_j\eta_j(\theta)T_j(x) - B(\theta)]h(x)$; the support cannot depend on the parameter, which rules out the uniform on $[0,\vartheta]$. Bernoulli, Poisson, Gaussian, Exponential and Gamma are members.
- The one-parameter canonical form is $\exp\big((y\theta - b(\theta))/\phi + c(y,\phi)\big)$. Then $\mathbb{E}(Y) = b'(\theta)$, $\mathrm{Var}(Y) = \phi\,b''(\theta)$, and the Fisher information for $\theta$ is $b''(\theta)/\phi$; these follow from $\mathbb{E}(\ell')=0$ and $\mathrm{Var}(\ell') = -\mathbb{E}(\ell'')$.
- A link is monotone increasing, differentiable, and ideally maps the allowed means onto $\mathbb{R}$. The Gamma links ($-1/\mu$ and $1/\mu$) are exceptions that need a sign restriction on the linear predictor. The canonical link $g = (b')^{-1}$ sets $\theta = \mathbf{x}^\top\boldsymbol\beta$: identity for Gaussian, log for Poisson, logit for Bernoulli, $-1/\mu$ for Gamma. It makes the log-likelihood concave with a Hessian that does not involve the responses.
- Logistic regression, Poisson regression and Gamma regression give mean curves $\mu = g^{-1}(\mathbf{x}^\top\boldsymbol\beta)$ and variances $\mu(1-\mu)$, $\mu$ and $\phi\mu^2$.
- If a linear model with noise cdf $F$ is observed only through the sign $Z = \mathbb{1}\{Y\ge0\}$, then $Z$ is Bernoulli. For symmetric noise its link is the quantile function $F^{-1}$ of the noise (in general it is $-F^{-1}(1-\mu)$). Gaussian noise gives probit, logistic noise gives logit. The scale of the noise is not identifiable.

Chapter 16 uses these ingredients to write down and maximize the likelihood of a GLM.

## Sources

- MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016 (Philippe Rigollet): https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
- Lecture notes, Chapter 10 "Generalized Linear Models (GLMs)": examples (disease occurrence rate, prey capture rate, Kyphosis data), exponential families, canonical exponential family, mean and variance identities, link functions, canonical link, logistic regression gradient and Hessian.
- Lecture video transcripts on generalized linear models (random and systematic components; canonical exponential family, canonical link, logit versus probit) and on the GLM capstone lecture.
- Problem Set 11, Problem 1 (exponential families), Problem 2 (one-parameter canonical exponential families, Gamma example) and Problem 3 (linear model with latent variables). Exercises 1, 4, 5, 12 and 13 are adapted from these problems; the solutions are original.
- Original illustrations ("Beyond the course"): the numerical examples with chosen coefficients, the logit/probit slope comparison in Exercise 14, the overdispersion exercise and the scenario exercise.
