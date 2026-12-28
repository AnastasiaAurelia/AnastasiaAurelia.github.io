## 7.1 An estimator you can write down without optimizing anything

Chapter 5 gave a general recipe for estimating a parameter: write the likelihood and maximize it. For the Bernoulli, Poisson and exponential models the maximization is a line of calculus and the answer is a sample average. For other models it is not. Suppose that a hydrologist records the rainfall $X_1, \ldots, X_n$ (in some fixed unit) on rainy days at one station and models it as a *gamma distribution* with shape $\alpha$ and rate $\beta$, whose density is

$$
f_{\alpha,\beta}(x) = \frac{\beta^{\alpha}}{\Gamma(\alpha)}\,x^{\alpha - 1}e^{-\beta x}, \qquad x > 0 .
$$

Here $\Gamma(\alpha) = \int_0^\infty t^{\alpha - 1}e^{-t}\,dt$ is the gamma function. Write down the log-likelihood and set its derivative with respect to $\alpha$ to zero, and you meet the digamma function $\psi(\alpha) = \Gamma'(\alpha)/\Gamma(\alpha)$ in an equation that has no closed-form solution. A computer can solve it, and Section 7.8 does, but the equation is already a warning: for many realistic models the likelihood is awkward, and for some it has many local maxima.

There is an older and much simpler idea. Look at what the gamma distribution does to its mean and its variance:

$$
\mathbb{E}[X] = \frac{\alpha}{\beta}, \qquad \mathrm{Var}(X) = \frac{\alpha}{\beta^2} .
$$

The parameters are hidden inside two numbers that the data can estimate directly: the sample mean $\bar X_n$ and the sample variance. Replace the two true numbers by the two estimates, and solve for $\alpha$ and $\beta$:

$$
\frac{\hat\alpha}{\hat\beta} = \bar X_n, \qquad \frac{\hat\alpha}{\hat\beta^2} = \hat s^2
\quad\Longrightarrow\quad
\hat\beta = \frac{\bar X_n}{\hat s^2}, \qquad \hat\alpha = \frac{\bar X_n^2}{\hat s^2} .
$$

No optimizer, no digamma function. This is the **method of moments**: write the quantities that the model predicts (here the mean and variance), replace them by the quantities the data show, and solve. The lecture by Rigollet (18.650, the lecture that begins Chapter 4 of the notes) calls it "just a good old trick": replace expectations by averages. The lecturer remarks that the method is older than maximum likelihood, and recalls an early use in Pearson's mixture-of-Gaussians fit to crab measurements (the lecturer is unsure whether the paper is from 1894 or 1904), which he says required solving six equations in six unknowns by hand. (A two-component Gaussian mixture has five parameters, so the lecturer's count is probably a slip; nothing below depends on it.) We do not use that example further; we only note that the idea has a long history.

> **Worked example 7.1: five rainy days**
>
> The five recorded values are $1.2,\ 0.8,\ 2.5,\ 1.9,\ 0.6$. Then $\bar X_5 = (1.2 + 0.8 + 2.5 + 1.9 + 0.6)/5 = 7.0/5 = 1.4$. The average of the squares is $(1.44 + 0.64 + 6.25 + 3.61 + 0.36)/5 = 12.30/5 = 2.46$, so the empirical variance is $\hat s^2 = 2.46 - 1.4^2 = 2.46 - 1.96 = 0.50$.
>
> Therefore $\hat\beta = 1.4/0.50 = 2.8$ and $\hat\alpha = 1.4^2/0.50 = 3.92$. Sanity check: a gamma with these parameters has mean $3.92/2.8 = 1.4$ and variance $3.92/2.8^2 = 0.5$, which are exactly the numbers we started from. That is what "matching moments" means.

The rest of this chapter answers four questions that the example raises. Why should matching two averages identify two parameters, and when can it fail (Sections 7.3 and 7.4)? Is the recipe always solvable (Section 7.4)? How accurate is the result, and how accurate is it compared with maximum likelihood (Sections 7.6 to 7.8)? And what are the limits of the idea (Section 7.9)? The tools are the law of large numbers, the central limit theorem and the delta method of Chapter 2, so this chapter is also a chance to see them working together.

## 7.2 Moments and the replacement trick

### Moments

The **$k$-th moment** of a random variable $X$ is the expectation of its $k$-th power. For a model $(\mathbb{P}_\theta)_{\theta \in \Theta}$ it depends on the parameter, so we write

$$
m_k(\theta) = \mathbb{E}_\theta\big[X^k\big], \qquad k = 1, 2, 3, \ldots
$$

Here $\mathbb{E}_\theta$ means "expectation when the data really follow $\mathbb{P}_\theta$", as in Chapter 3. The first moment is the mean. The variance is not a moment but is built from two of them: $\mathrm{Var}_\theta(X) = m_2(\theta) - m_1(\theta)^2$. A moment exists only if $\mathbb{E}_\theta|X|^k$ is finite; for a distribution with heavy tails some moments are infinite or undefined, and Section 7.9 returns to this. Throughout the chapter we assume that every moment we use is finite.

The **empirical moments** are the same quantities computed from the sample $X_1, \ldots, X_n$:

$$
\hat m_k = \overline{X^k_n} = \frac{1}{n}\sum_{i=1}^n X_i^k, \qquad k = 1, 2, 3, \ldots
$$

The notation $\overline{X^k_n}$ is the course's: a bar over the $k$-th power means "average over the sample". Be careful that it is the average of the powers and not the power of the average; $\hat m_2 = \frac1n\sum X_i^2$ is generally different from $\bar X_n^{\,2}$, and their difference is the empirical variance.

### Why the replacement is reasonable

For each fixed $k$, the empirical moment $\hat m_k$ is the average of the i.i.d. random variables $X_1^k, \ldots, X_n^k$, whose common mean is $m_k(\theta^\ast)$ when $\theta^\ast$ is the true parameter. If that mean is finite, the law of large numbers (Chapter 2, Theorem 2.4) says

$$
\hat m_k \xrightarrow[n \to \infty]{\mathbb{P}} m_k(\theta^\ast) \quad\text{(weak law)}, \qquad \hat m_k \xrightarrow[n \to \infty]{a.s.} m_k(\theta^\ast) \quad\text{(strong law)} .
$$

So the data automatically hand us consistent estimates of the true moments, for free. The method of moments builds on this single fact. The only remaining task is to turn estimates of moments into estimates of the parameter, and that is a question about the function $\theta \mapsto m_k(\theta)$, which is a question about the *model*, not about the data.

> **Key idea: the replacement trick**
>
> The model tells you the moments as functions of the parameter, $m_k(\theta)$. The data tell you the moments, approximately: $\hat m_k \approx m_k(\theta^\ast)$ for large $n$. If the equations $m_k(\theta) = \hat m_k$ can be solved for $\theta$, the solution is an estimator.

An analogy: a doctor cannot see your blood pressure directly but sees a gauge reading. The reading approximates the true pressure, so you solve "reading equals pressure" for the pressure. The analogy fails in one respect that matters later: here you must solve several equations at once for a vector of unknowns, and whether that is possible, and how much the solution amplifies the measurement error, depends entirely on the model.

## 7.3 Why moments can carry the whole distribution

Why should a handful of moments be enough to identify a parameter? The lecture gives two motivations. Neither is needed to *use* the method, and the lecturer says as much, but both explain why the method is not arbitrary. We follow the notes, and flag where our reading goes beyond them.

### Testing a density against functions

Suppose the model has densities $f_\theta$ and the true parameter is $\theta^\ast$. Two densities are equal (except on a set of probability zero) exactly when they give the same integral against every bounded continuous function $h$:

$$
\int h(x) f_\theta(x)\,dx = \int h(x) f_{\theta^\ast}(x)\,dx \quad\text{for all bounded continuous } h \quad\Longrightarrow\quad f_\theta = f_{\theta^\ast} \text{ almost everywhere.}
$$

The right-hand integral is $\mathbb{E}_{\theta^\ast}[h(X)]$, which is unknown, but by the law of large numbers it is close to the average $\frac1n\sum h(X_i)$. So we would like an estimator $\hat\theta$ such that $\frac1n\sum_i h(X_i) = \int h f_{\hat\theta}$ for *all* bounded continuous $h$. That is infinitely many equations: not doable.

The **Weierstrass approximation theorem** reduces the infinity. It says that a continuous function on a closed interval $[a, b]$ can be approximated *uniformly* by a polynomial: for every $\varepsilon > 0$ there are a degree $d$ and coefficients $a_0, \ldots, a_d$ with $\max_{x \in [a,b]}\big|f(x) - \sum_{k=0}^d a_k x^k\big| < \varepsilon$. So it suffices to test against polynomials. And because the equation is linear in $h$, it suffices to test against the monomials $h(x) = x^k$, $k = 0, 1, \ldots, d$, which is only $d + 1$ equations:

$$
\frac1n\sum_{i=1}^n X_i^k = \int x^k f_{\hat\theta}(x)\,dx = m_k(\hat\theta), \qquad k = 1, \ldots, d .
$$

(The case $k = 0$ says $1 = 1$ and carries no information.) These are the moment equations.

The lecture itself is candid about the limits of this argument. The theorem works on intervals, whereas random variables can live on the whole real line; it does not say how large $d$ must be; and in the course the argument is "all this thing is really just motivation". In practice $d$ is one or two. The honest summary is: moments are a *plausible* complete description of a distribution, and the path from "plausible" to "enough" is model by model.

### A case where the answer is exact: finitely many values

Suppose $X$ takes only $r$ known values $x_1 < x_2 < \cdots < x_r$, with unknown probabilities $p(x_1), \ldots, p(x_r)$. The distribution is described by $r$ numbers, but since they sum to 1, only $r - 1$ are free. How many moments recover it? The lecture calls this the Gaussian quadrature argument, and the answer is $r - 1$.

The $k$-th moment is a *linear* combination of the unknown probabilities, $m_k = \sum_{j=1}^r p(x_j)\,x_j^{\,k}$, and the probabilities sum to 1. Stack the equations for $k = 1, \ldots, r - 1$ together with the sum-to-one equation:

$$
\underbrace{\begin{bmatrix}
x_1 & x_2 & \cdots & x_r\\
x_1^2 & x_2^2 & \cdots & x_r^2\\
\vdots & \vdots & & \vdots\\
x_1^{r-1} & x_2^{r-1} & \cdots & x_r^{r-1}\\
1 & 1 & \cdots & 1
\end{bmatrix}}_{V}
\begin{bmatrix} p(x_1)\\ p(x_2)\\ \vdots\\ p(x_{r-1})\\ p(x_r)\end{bmatrix}
=
\begin{bmatrix} m_1\\ m_2\\ \vdots\\ m_{r-1}\\ 1\end{bmatrix}.
$$

This is a square $r \times r$ linear system. It has exactly one solution if the matrix $V$ is invertible. $V$ is a **Vandermonde matrix** (powers of the values, up to the order of its rows), and its determinant is, up to sign, the product of all differences between the values:

$$
\det V = \pm\prod_{1 \le j < k \le r}(x_k - x_j) \neq 0 \qquad\text{because the values } x_1, \ldots, x_r \text{ are distinct.}
$$

The slides print the product in this form with a reminder that it is non-zero; the sign depends on the row order and plays no role. All we use is the standard fact that a square linear system whose matrix has non-zero determinant has exactly one solution. So **given $m_1, \ldots, m_{r-1}$ there is exactly one PMF on the $r$ values with these moments**, namely $p = V^{-1}(m_1, \ldots, m_{r-1}, 1)^\top$. For this finite family, $r - 1$ moments are exactly enough, matching the $r - 1$ free parameters.

> **Worked example 7.2: three values, two moments**
>
> Let $X$ take the values $1, 2, 3$ with unknown probabilities $p(1), p(2), p(3)$. Suppose $m_1 = 2.1$ and $m_2 = 4.9$. The system is
>
> $\displaystyle \begin{bmatrix} 1 & 2 & 3\\ 1 & 4 & 9\\ 1 & 1 & 1\end{bmatrix} \begin{bmatrix} p(1)\\ p(2)\\ p(3)\end{bmatrix} = \begin{bmatrix} 2.1\\ 4.9\\ 1\end{bmatrix}$.
>
> The determinant is $\pm(2 - 1)(3 - 1)(3 - 2) = \pm 2$, non-zero. Solving (for instance by Gaussian elimination) gives $p = (0.2, 0.5, 0.3)$. Check: $1(0.2) + 2(0.5) + 3(0.3) = 2.1$; $1(0.2) + 4(0.5) + 9(0.3) = 4.9$; and $0.2 + 0.5 + 0.3 = 1$. Two moments have pinned down the entire distribution.

### Numerical stability: why a statistician cares about the condition number

The Vandermonde argument also contains a warning, which the lecturer makes explicit. The empirical moments $\hat m_k$ are only $1/\sqrt n$ close to the true ones, by the central limit theorem. The probabilities are recovered by applying $V^{-1}$ to the empirical moments, so any error in $\hat m$ is *multiplied* by $V^{-1}$. How much an inverse can amplify errors is measured by the **condition number** of the matrix, the ratio of its largest to its smallest singular value (the lecture says "ratio of the largest and smallest eigenvalues", which is the same thing for symmetric matrices). A small condition number means little amplification, a large one means a lot. In the lecture's words, "numerical stability translates into statistical stability".

Take the support $\{1, 2, 3\}$ and the probabilities $p = (0.2, 0.5, 0.3)$ of Example 7.2, and compare with the support $\{1, 1.1, 1.2\}$ with the same probabilities. In the second case the three values are nearly indistinguishable.

| support | $\det V$ (absolute value) | condition number | moments $(m_1, m_2)$ | change in $p$ when $m_1$ is raised by 0.01 |
|---|---|---|---|---|
| $\{1, 2, 3\}$ | 2 | 70.9 | $(2.1,\ 4.9)$ | $(-0.025,\ 0.040,\ -0.015)$ |
| $\{1, 1.1, 1.2\}$ | 0.002 | 1104.4 | $(1.11,\ 1.237)$ | $(-1.15,\ 2.20,\ -1.05)$ |

A shift of $0.01$ in $m_1$, a plausible sampling error for moderate $n$, moves the recovered probabilities by at most $0.04$ in the first case and by more than 1 in the second, which is not even a valid probability vector. The moments of the second support are, if anything, easier to estimate (its values are closer together, so $X$ varies less: standard deviation $0.07$ against $0.7$); it is the *inverse problem* that is badly behaved. This is the first appearance of a theme of the chapter: **the quality of a moment estimator is controlled by how steep the inverse map from moments to parameters is.** Section 7.6 makes this precise with derivatives.

## 7.4 The moment estimator: definition, existence, and the map $\psi$

### The definition

Let $X_1, \ldots, X_n$ be an i.i.d. sample from a model $(\mathbb{P}_\theta)_{\theta \in \Theta}$ with $\Theta \subseteq \mathbb{R}^d$, so the parameter has $d$ real components. The lecture's rule of thumb is that **$d$ unknown numbers need $d$ moments**. Collect the first $d$ population moments into the **moment map**

$$
\psi : \Theta \subseteq \mathbb{R}^d \to \mathbb{R}^d, \qquad \theta \mapsto \big(m_1(\theta), \ldots, m_d(\theta)\big),
$$

and write $M(\theta) = \psi(\theta)$ for the moment vector, and $\hat M = (\hat m_1, \ldots, \hat m_d)$ for the empirical moment vector. Every symbol here is a vector of length $d$.

> **Definition 7.1 (method of moments estimator)**
>
> Assume that $\psi$ is one-to-one on $\Theta$, so that $\theta = \psi^{-1}\big(m_1(\theta), \ldots, m_d(\theta)\big)$. The **moment estimator** of $\theta$ is
>
> $\displaystyle \hat\theta_n^{MM} = \psi^{-1}\big(\hat m_1, \ldots, \hat m_d\big) = \psi^{-1}\big(\hat M\big)$,
>
> *provided it exists*.

In words: $\hat\theta_n^{MM}$ is the parameter value whose population moments equal the empirical moments. The three words "provided it exists" are not decoration, and they hide two separate conditions.

### Condition 1: $\psi$ must be one-to-one

If two different parameters have the same first $d$ moments, the moment equations cannot tell them apart. A deliberately simple model shows what can go wrong. Let $X$ be uniform on $[-\theta, \theta]$ with $\theta > 0$. By symmetry, $m_1(\theta) = 0$ for every $\theta$: the first moment is useless. The rule of thumb "use the first $d$ moments" has to be read as "use $d$ moments that identify the parameter". Here the second moment works: $m_2(\theta) = \theta^2/3$, so $\hat\theta = \sqrt{3\hat m_2}$. Exercise 7 explores this model.

### Condition 2: the empirical moments must lie in the range of $\psi$

This is the subtler condition. The map $\psi$ is one-to-one, so $\psi^{-1}$ is defined on the *range* $\psi(\Theta)$ of the model. The true moment vector $M(\theta^\ast)$ lies in the range, but the empirical vector $\hat M$ is a random perturbation of it, and nothing guarantees that the perturbation stays inside the range. When it does not, the equations $\psi(\theta) = \hat M$ have no solution in $\Theta$ and the moment estimator does not exist for that sample.

Three small cases show this.

- **Bernoulli.** $m_1(p) = p$ and $\Theta = (0, 1)$. The equation $p = \bar X_n$ has no solution in $(0, 1)$ when all observations are 0 or all are 1, which has probability $p^n + (1-p)^n > 0$. (With a closed parameter space $[0,1]$ the estimator would exist.)
- **Poisson.** $m_1(\lambda) = \lambda$ with $\Theta = (0, \infty)$. If all counts are zero, the solution $\bar X_n = 0$ is not in $\Theta$.
- **Binomial with both parameters unknown.** Let $X \sim \mathrm{Bin}(N, p)$ where the number of trials $N$ and the success probability $p$ are both unknown. The mean is $Np$ and the variance is $Np(1 - p)$. Matching the mean and the variance to $\bar X_n$ and $\hat s^2$ gives $\hat p = 1 - \hat s^2/\bar X_n$ and $\hat N = \bar X_n/\hat p$. This needs $\hat s^2 < \bar X_n$, and a sample can easily violate it.

> **Worked example 7.3: a binomial sample where the estimator exists, and one where it does not**
>
> *Data A:* $4, 6, 5, 7, 3$. The mean is $5$, and the deviations from it are $-1, 1, 0, 2, -2$, whose squares sum to 10, so $\hat s^2 = 10/5 = 2$. Then $\hat p = 1 - 2/5 = 0.6$ and $\hat N = 5/0.6 = 8.33$. The estimator exists. (It is not an integer; rounding to $\hat N = 8$ is a common pragmatic fix, but then it is no longer the solution of the moment equations.)
>
> *Data B:* $2, 8, 5, 9, 1$. The mean is again $5$, but the deviations $-3, 3, 0, 4, -4$ have squared sum $50$, so $\hat s^2 = 10 > 5$. Then $\hat p = 1 - 10/5 = -1$, which is not a probability, and $\hat N = 5/(-1) = -5$, which is not a number of trials. The data are *more spread out than any binomial with mean 5 can be* (the largest possible variance of $\mathrm{Bin}(N, p)$ with mean 5 is $< 5$), so no binomial matches both moments. The moment estimator does not exist for Data B.

This is a real feature of the method and a real difference from maximum likelihood. A maximum likelihood estimator can be computed for any sample whenever the likelihood has a maximizer in $\Theta$; the moment estimator needs the data to land in the *image* of the moment map. For large $n$ this is rarely an issue in a regular model, because $\hat M \to M(\theta^\ast)$ and, when the range $\psi(\Theta)$ contains a whole neighbourhood of $M(\theta^\ast)$ (for example when $\theta^\ast$ is an interior point of $\Theta$ and $\psi$ is continuous and one-to-one, a standard fact), $\hat M$ eventually enters the range. For small $n$ near the edge of the parameter space, it is a practical hazard.

### Where do we see this in the general theory?

A sufficient condition for everything in this chapter is that the moments up to order $2d$ are finite (so that the empirical moments obey a central limit theorem), that $\psi$ is one-to-one, and that $\psi^{-1}$ is continuously differentiable at the true moment vector. The consistency result below needs only the first two parts, with continuity of $\psi^{-1}$ in place of differentiability. The lecture's remark "if the method of moments works, it works" points to the same fact: the assumption that $\psi$ is one-to-one is what carries the whole argument.

## 7.5 Worked moment estimators: the six models of Problem Set 4

Problem Set 4, Problem 2 asks for "the moment estimator for the unknown parameter" in each of the six models of its Problem 1: Bernoulli, Poisson, exponential, Gaussian, shifted exponential and log-normal. Going through them is the best way to learn the mechanics. In each case there are three steps: compute as many population moments as there are unknowns, solve for the parameters in terms of the moments, and replace each $m_k$ by $\hat m_k$. We write $\bar X_n = \hat m_1$ and $\hat s^2 = \hat m_2 - \hat m_1^2$.

| model | parameters | moments used | moment estimator |
|---|---|---|---|
| Bernoulli | $p$ | $m_1 = p$ | $\hat p = \bar X_n$ |
| Poisson | $\lambda$ | $m_1 = \lambda$ | $\hat\lambda = \bar X_n$ |
| exponential, $f(x) = \lambda e^{-\lambda x}$ | $\lambda$ | $m_1 = 1/\lambda$ | $\hat\lambda = 1/\bar X_n$ |
| Gaussian | $\mu$, $\sigma^2$ | $m_1 = \mu$, $m_2 = \sigma^2 + \mu^2$ | $\hat\mu = \bar X_n$, $\hat\sigma^2 = \hat s^2$ |
| shifted exponential | $a$, $\lambda$ | $m_1 = a + 1/\lambda$, $m_2 - m_1^2 = 1/\lambda^2$ | $\hat\lambda = 1/\hat s$, $\hat a = \bar X_n - \hat s$ |
| log-normal | $\mu$, $\sigma^2$ | $m_1 = e^{\mu + \sigma^2/2}$, $m_2 = e^{2\mu + 2\sigma^2}$ | $\hat\sigma^2 = \ln\hat m_2 - 2\ln\hat m_1$, $\hat\mu = 2\ln\hat m_1 - \tfrac12\ln\hat m_2$ |

The first three are one-parameter models where the first moment is already a bijection of the parameter. The other three deserve a derivation.

**Gaussian.** With $X \sim \mathcal{N}(\mu, \sigma^2)$, $m_1 = \mu$ and $m_2 = \mathbb{E}[X^2] = \mathrm{Var}(X) + \mathbb{E}[X]^2 = \sigma^2 + \mu^2$. Solving, $\mu = m_1$ and $\sigma^2 = m_2 - m_1^2$. So $\hat\mu = \bar X_n$ and $\hat\sigma^2 = \hat m_2 - \bar X_n^2 = \frac1n\sum(X_i - \bar X_n)^2$. The last equality is the standard identity $\frac1n\sum(X_i - \bar X_n)^2 = \frac1n\sum X_i^2 - \bar X_n^2$, which you can check by expanding the square. Note the divisor $n$, not $n - 1$: the moment estimator of $\sigma^2$ is the *biased* version of the sample variance (Exercise 13).

**Shifted exponential.** The density $f_{a,\lambda}(x) = \lambda e^{-\lambda(x - a)}\mathbf{1}_{x \ge a}$ describes $X = a + E$ where $E$ is exponential with rate $\lambda$. So $\mathbb{E}[X] = a + 1/\lambda$ and $\mathrm{Var}(X) = \mathrm{Var}(E) = 1/\lambda^2$. The standard deviation is $1/\lambda$, hence $\lambda = 1/\sqrt{m_2 - m_1^2}$ and $a = m_1 - \sqrt{m_2 - m_1^2}$. Here we used the variance rather than the raw second moment because it is simpler; they are equivalent since $m_2 = \mathrm{Var} + m_1^2$.

**Log-normal.** A positive random variable $X$ is log-normal with parameters $(\mu, \sigma^2)$ if $\ln X \sim \mathcal{N}(\mu, \sigma^2)$. Its moments are $\mathbb{E}[X^k] = \mathbb{E}[e^{k\ln X}] = e^{k\mu + k^2\sigma^2/2}$, the Gaussian moment generating function evaluated at $k$. For $k = 1, 2$ this gives $m_1 = e^{\mu + \sigma^2/2}$ and $m_2 = e^{2\mu + 2\sigma^2}$. Take logarithms:

$$
\ln m_1 = \mu + \tfrac12\sigma^2, \qquad \ln m_2 = 2\mu + 2\sigma^2 .
$$

This is a *linear* system in $(\mu, \sigma^2)$. Doubling the first equation and subtracting it from the second gives $\ln m_2 - 2\ln m_1 = \sigma^2$, and then $\mu = \ln m_1 - \sigma^2/2 = 2\ln m_1 - \tfrac12\ln m_2$. Check: with these values, $\mu + \sigma^2/2 = 2\ln m_1 - \tfrac12\ln m_2 + \tfrac12\ln m_2 - \ln m_1 = \ln m_1$, as required.

> **Worked example 7.4: shifted exponential and log-normal on small samples**
>
> *Shifted exponential*, data $2, 3, 3, 4, 8$. The mean is $4$, the squared deviations $4, 1, 1, 0, 16$ sum to $22$, so $\hat s^2 = 4.4$ and $\hat s = 2.0976$. Then $\hat\lambda = 1/2.0976 = 0.4767$ and $\hat a = 4 - 2.0976 = 1.9024$. Notice that $\hat a = 1.9024$ is *below* the smallest observation, $2$, as it must be, since the density is zero below $a$. This is not guaranteed: for the data $0, 10, 10, 10$ the same recipe gives $\hat a = 7.5 - 4.33 = 3.17$, above the observation $0$, an impossible value of $a$ for that sample.
>
> *Log-normal*, data $1, 2, 4, 8$. Here $\hat m_1 = 15/4 = 3.75$ and $\hat m_2 = (1 + 4 + 16 + 64)/4 = 21.25$. So $\hat\sigma^2 = \ln 21.25 - 2\ln 3.75 = 3.05636 - 2.64351 = 0.41285$ and $\hat\mu = 2\ln 3.75 - \tfrac12\ln 21.25 = 2.64351 - 1.52818 = 1.11533$. (The maximum likelihood estimates for the same data are different: they are the mean and the empirical variance of $\ln X_i$, namely $1.0397$ and $0.6006$. Section 7.8 explains why.)

Another instructive case is the uniform distribution $\mathcal{U}[0, \theta]$, with $m_1(\theta) = \theta/2$ and hence $\hat\theta^{MM}_n = 2\bar X_n$. It can happen that $2\bar X_n$ is *smaller than the largest observation*, which is an impossible value of $\theta$ because the data would have been impossible. Maximum likelihood, which picks $\max_i X_i$, never makes this error. We compare the two in Section 7.8.

## 7.6 Consistency and asymptotic normality

How good is $\hat\theta_n^{MM} = \psi^{-1}(\hat M)$? The lecture's answer has the same shape as the answer for maximum likelihood in Chapter 6: the estimator is consistent, and $\sqrt n$ times its error is asymptotically Gaussian, with a covariance matrix that we can write down. The lecturer predicts the shape before proving it: "the derivative of $\psi$ inverse" should play the role that the Fisher information played for the MLE. If $\psi^{-1}$ is steep, small fluctuations of the empirical moments (of order $1/\sqrt n$) become large fluctuations of the estimate.

### Notation

Let $M(\theta) = (m_1(\theta), \ldots, m_d(\theta))$ and $\hat M = (\hat m_1, \ldots, \hat m_d)$ as before. For a random variable $X \sim \mathbb{P}_\theta$ consider the random vector of its first $d$ powers, $(X, X^2, \ldots, X^d)$, and let

$$
\Sigma(\theta) = \mathbb{V}_\theta\big(X, X^2, \ldots, X^d\big) \in \mathbb{R}^{d \times d}
$$

be its covariance matrix (the course writes $\mathbb{V}$ for variance and covariance matrices). Its entry in row $j$ and column $k$ is

$$
\Sigma_{jk}(\theta) = \mathrm{Cov}_\theta\big(X^j, X^k\big) = \mathbb{E}_\theta\big[X^{j+k}\big] - \mathbb{E}_\theta\big[X^j\big]\,\mathbb{E}_\theta\big[X^k\big] = m_{j+k}(\theta) - m_j(\theta)\,m_k(\theta).
$$

This needs moments up to order $2d$ to be finite, which is why we assumed it in Section 7.4. Assume also that $\psi^{-1}$ is continuously differentiable at $M(\theta)$. Because $\psi^{-1}$ takes a vector in $\mathbb{R}^d$ to a vector in $\mathbb{R}^d$, its derivative at a point is a $d \times d$ matrix. We follow the course's convention for this matrix: $\nabla\psi^{-1}\big|_{M(\theta)}$ is the $d \times d$ matrix whose entry in row $i$ and column $j$ is $\partial(\psi^{-1})_j/\partial m_i$ evaluated at the point $M(\theta)$. Column $j$ holds the gradient of the $j$-th coordinate of the parameter with respect to the moments. (With this convention the matrix is the transpose of what many calculus texts call the Jacobian. The transposes in the formulas below are placed accordingly.)

### Two ingredients

**The law of large numbers**, applied to each coordinate of $\hat M$ (Section 7.2), gives $\hat M \to M(\theta)$ almost surely (strong law) or in probability (weak law).

**The multivariate central limit theorem.** The univariate CLT of Chapter 2 says that $\sqrt n(\hat m_j - m_j(\theta))$ is asymptotically $\mathcal{N}(0, \mathrm{Var}(X^j))$ for each $j$ separately. This gives only the diagonal of the covariance matrix $\Sigma$. It says nothing about how $\hat m_1$ and $\hat m_2$ fluctuate *together*, and it is the joint behaviour that we need. The multivariate CLT supplies it. Apply it to the i.i.d. random vectors $Y_i = (X_i, X_i^2, \ldots, X_i^d)$, whose mean is $M(\theta)$ and whose covariance matrix is $\Sigma(\theta)$, and whose average is exactly $\hat M$:

$$
\sqrt n\,\big(\hat M - M(\theta)\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_d\big(0,\ \Sigma(\theta)\big) \qquad\text{(under } \mathbb{P}_\theta\text{)}.
$$

The multivariate CLT is stated without proof in the course, which says it is "a slight extension" of the univariate one, and we do the same.

### The multivariate delta method

The CLT speaks about the *moments*. We want a statement about the *parameter*, which is a function of the moments. That is the situation of the delta method of Chapter 2 (Theorem 2.10), which in one dimension turned a CLT for $Z_n$ into a CLT for $g(Z_n)$, with the variance multiplied by $g'(\theta)^2$. The lecturer explains the multivariate version by splitting the square: the one-dimensional factor $g'(\theta)^2\sigma^2$ should be read as $g'(\theta)\,\sigma^2\,g'(\theta)$, with one derivative on each side, and in several dimensions "derivatives are replaced by gradients".

> **Theorem 7.2 (multivariate delta method)**
>
> Let $(T_n)_{n \ge 1}$ be random vectors in $\mathbb{R}^p$ with $\sqrt n(T_n - \theta) \xrightarrow{(d)} \mathcal{N}_p(0, \Sigma)$ for some $\theta \in \mathbb{R}^p$ and some symmetric positive semidefinite $\Sigma \in \mathbb{R}^{p \times p}$. Let $g : \mathbb{R}^p \to \mathbb{R}^k$ be continuously differentiable at $\theta$, and let $\nabla g(\theta)$ be the $p \times k$ matrix with entries $\partial g_j/\partial\theta_i$ (row $i$, column $j$). Then
>
> $\displaystyle \sqrt n\,\big(g(T_n) - g(\theta)\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_k\Big(0,\ \nabla g(\theta)^\top\,\Sigma\,\nabla g(\theta)\Big)$.

The course states this without proof. Here is why it is true; this sketch is supplementary and not from the course. Write $J = \nabla g(\theta)^\top$, the $k \times p$ matrix of first derivatives. Differentiability at $\theta$ gives the first-order expansion $g(T_n) - g(\theta) = J(T_n - \theta) + r_n$, where $\|r_n\|$ is small compared with $\|T_n - \theta\|$. Since $\sqrt n(T_n - \theta)$ converges in distribution, $T_n - \theta \to 0$ in probability. Write $\sqrt n\,\|r_n\| = \big(\|r_n\|/\|T_n - \theta\|\big)\cdot\sqrt n\,\|T_n - \theta\|$: the first factor tends to $0$ in probability (that is what "small compared with" means) and the second stays bounded in probability because it converges in distribution, so $\sqrt n\,r_n \to 0$ in probability. Then $\sqrt n(g(T_n) - g(\theta)) = J\sqrt n(T_n - \theta) + \sqrt n\,r_n$. By the continuous mapping theorem the first term converges in distribution to $J\,\mathcal{N}_p(0, \Sigma) = \mathcal{N}_k(0, J\Sigma J^\top)$, a linear image of a Gaussian vector being Gaussian with that covariance matrix, and by Slutsky's theorem the vanishing second term does not change the limit. Finally $J\Sigma J^\top = \nabla g^\top\Sigma\,\nabla g$.

### The theorem for moment estimators

> **Theorem 7.3 (properties of the moment estimator)**
>
> Let $X_1, \ldots, X_n$ be i.i.d. from $\mathbb{P}_\theta$, $\Theta \subseteq \mathbb{R}^d$. Assume that $\psi$ is one-to-one, that $\mathbb{E}_\theta[|X|^{2d}] < \infty$, and that the moment estimator $\hat\theta_n^{MM} = \psi^{-1}(\hat M)$ is defined (this fails with probability tending to 0 when $\psi^{-1}$ is continuous at $M(\theta)$ and defined on a neighbourhood of it).
>
> (a) If $\psi^{-1}$ is continuous at $M(\theta)$, then $\hat\theta_n^{MM}$ is consistent: weakly consistent if we use the weak law, strongly consistent if we use the strong law.
>
> (b) If $\psi^{-1}$ is continuously differentiable at $M(\theta)$, then
>
> $\displaystyle \sqrt n\,\big(\hat\theta_n^{MM} - \theta\big) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_d\big(0,\ \Gamma(\theta)\big), \qquad \Gamma(\theta) = \Big[\nabla\psi^{-1}\big(M(\theta)\big)\Big]^\top\,\Sigma(\theta)\,\Big[\nabla\psi^{-1}\big(M(\theta)\big)\Big]$.

**Proof.** (a) By the law of large numbers $\hat M \to M(\theta)$ in probability (almost surely). The map $\psi^{-1}$ is continuous at $M(\theta)$, so by the continuous mapping theorem (Chapter 2, Theorem 2.7; its almost-sure and in-probability versions are the same statement) $\psi^{-1}(\hat M) \to \psi^{-1}(M(\theta))$, in the same mode. By definition of the model, $\psi^{-1}(M(\theta)) = \theta$. The lecture notes the weight carried by this last equality: "the fact that $\psi$ inverse is one to one is really the key".

(b) The multivariate CLT gives $\sqrt n(\hat M - M(\theta)) \to \mathcal{N}_d(0, \Sigma(\theta))$. Apply Theorem 7.2 with $T_n = \hat M$, $p = k = d$, the point $M(\theta)$ in the role of $\theta$, and $g = \psi^{-1}$, which is continuously differentiable at $M(\theta)$. It gives the limit $\mathcal{N}_d(0, \nabla\psi^{-1\,\top}\Sigma\,\nabla\psi^{-1})$, and $g(T_n) = \psi^{-1}(\hat M) = \hat\theta_n^{MM}$, $g(M(\theta)) = \theta$. ∎

> **Key idea: two steps, three factors**
>
> The asymptotic covariance $\Gamma = \nabla\psi^{-1\,\top}\Sigma\,\nabla\psi^{-1}$ is a sandwich. The middle, $\Sigma(\theta)$, is the covariance of the powers $(X, \ldots, X^d)$: how noisy the moment measurements are. The two outer factors are the slopes of $\psi^{-1}$: how much that noise is amplified when the moments are converted back into parameters. A moment estimator is accurate when the powers of $X$ are not very variable and the inverse moment map is not steep.

### Reading the formula in one dimension

For $d = 1$ everything is a number (we assume $\psi'(\theta) \neq 0$, which is what makes $\psi^{-1}$ differentiable at $\psi(\theta)$). The moment map $\psi(\theta) = m_1(\theta) = \mathbb{E}_\theta[X]$ is a function with derivative $\psi'(\theta)$, and by the rule for derivatives of inverse functions, $(\psi^{-1})'(\psi(\theta)) = 1/\psi'(\theta)$. So

$$
\sqrt n\,\big(\hat\theta_n^{MM} - \theta\big) \xrightarrow{(d)} \mathcal{N}\Big(0,\ \frac{\mathrm{Var}_\theta(X)}{\psi'(\theta)^2}\Big).
$$

The numerator is the variance of one observation; the denominator is the squared slope of the moment map. A flat $\psi$ (small $\psi'$) means that the moment hardly depends on $\theta$, so the data tell you little about $\theta$ and the variance is large. The lecture's picture of a steep $\psi^{-1}$ is exactly this.

The figure shows it for the exponential model, where $\psi(\lambda) = 1/\lambda$ and $\psi^{-1}(m) = 1/m$. The curve is $\psi^{-1}$: moments on the horizontal axis, the rate on the vertical axis. Look at the two horizontal-to-vertical projections. A band of empirical moments of width $\pm 0.1$ around $m = 0.5$ becomes a tall band of rates around $\lambda = 2$, because the curve is steep there; a band of width $\pm 0.4$ around $m = 2$ becomes a short band around $\lambda = 0.5$, because the curve is flat. The moment bands have different widths too (the standard deviation of $\bar X_n$ is $\lambda^{-1}/\sqrt n$), and the two effects cancel exactly: to first order both rate bands are $\pm 20\%$ of the true rate (exactly, $[1.667, 2.5]$ around $2$ and $[0.417, 0.625]$ around $0.5$ for $n = 25$; the asymmetry is the curvature that the delta method ignores).

<!-- visual:f7-1 -->

> **Worked example 7.5: the one-parameter models**
>
> *Exponential, rate $\lambda$.* $\psi(\lambda) = 1/\lambda$, so $\psi'(\lambda) = -1/\lambda^2$ and $\psi'(\lambda)^2 = 1/\lambda^4$. $\mathrm{Var}_\lambda(X) = 1/\lambda^2$. Therefore $\Gamma(\lambda) = (1/\lambda^2)\cdot\lambda^4 = \lambda^2$. The estimator is $\hat\lambda = 1/\bar X_n$. This is the delta method result you may remember from Chapter 2, Section 2.10, and it is the same as $1/I(\lambda) = \lambda^2$ from Chapter 6.
>
> *Poisson, rate $\lambda$.* $\psi(\lambda) = \lambda$, $\psi' = 1$, $\mathrm{Var}_\lambda(X) = \lambda$. So $\Gamma(\lambda) = \lambda = 1/I(\lambda)$.
>
> *Bernoulli.* $\psi(p) = p$, $\psi' = 1$, $\mathrm{Var}_p(X) = p(1 - p)$. So $\Gamma(p) = p(1 - p) = 1/I(p)$.
>
> *Uniform on $[0, \theta]$.* $\psi(\theta) = \theta/2$, $\psi' = 1/2$, $\mathrm{Var}_\theta(X) = \theta^2/12$. So $\Gamma(\theta) = (\theta^2/12)\cdot 4 = \theta^2/3$. For $\theta = 1$ and $n = 50$, the standard deviation of $\hat\theta = 2\bar X_n$ is about $\sqrt{(1/3)/50} = 0.0816$. (Directly: $\mathrm{Var}(2\bar X_n) = 4\,\mathrm{Var}(X)/n = 4(1/12)/n = 1/(3n)$, so the formula is exact here and not only asymptotic.)

The notation $\mathrm{Var}_\theta(X)/\psi'(\theta)^2$ also gives an *approximate quadratic risk*: for large $n$, $R(\hat\theta_n^{MM}, \theta) \approx \Gamma(\theta)/n$, in the same way that Chapter 6 gave $1/(nI(\theta))$ for the MLE. This is an approximation, not a theorem about finite $n$: convergence in distribution does not control moments. In the uniform case it happens to be exact.

### Confidence intervals

Because $\Gamma$ depends on the unknown $\theta$, a confidence interval needs a plug-in step, exactly as in Chapters 4 and 6. If $\Gamma$ is continuous in $\theta$, then $\Gamma(\hat\theta_n)\to\Gamma(\theta)$ in probability, Slutsky's theorem (Chapter 2, Theorem 2.9) applies, and in one dimension

$$
\Big[\hat\theta_n^{MM} - q_{\alpha/2}\sqrt{\Gamma(\hat\theta_n^{MM})/n},\ \ \hat\theta_n^{MM} + q_{\alpha/2}\sqrt{\Gamma(\hat\theta_n^{MM})/n}\Big]
$$

has asymptotic level $1 - \alpha$. For the exponential model with $n = 40$ observations and $\bar X_n = 2.5$, we get $\hat\lambda = 0.4$, $\Gamma(\hat\lambda) = 0.16$, and the 95% interval $0.4 \pm 1.96\sqrt{0.16/40} = 0.4 \pm 0.124$, that is $[0.276, 0.524]$.

## 7.7 Two-parameter examples, step by step

For $d = 2$ the sandwich is a product of $2 \times 2$ matrices. Two examples show every step.

### The Gaussian model

> **Worked example 7.6: $\mathcal{N}(\mu, \sigma^2)$ with both parameters unknown**
>
> *Moment map and its inverse.* $\psi(\mu, \sigma^2) = (m_1, m_2) = (\mu,\ \sigma^2 + \mu^2)$, and $\psi^{-1}(m_1, m_2) = (m_1,\ m_2 - m_1^2)$.
>
> *The derivative matrix.* Row $i$ and column $j$ of $\nabla\psi^{-1}$ is $\partial(\psi^{-1})_j/\partial m_i$. The first output coordinate is $m_1$, with partial derivatives $(1, 0)$ with respect to $(m_1, m_2)$. The second is $m_2 - m_1^2$, with partial derivatives $(-2m_1, 1)$. So, with the first output as column 1,
>
> $\displaystyle \nabla\psi^{-1}(m_1, m_2) = \begin{bmatrix} 1 & -2m_1\\ 0 & 1\end{bmatrix}, \qquad \text{at the true moments } m_1 = \mu: \quad \begin{bmatrix} 1 & -2\mu\\ 0 & 1\end{bmatrix}$.
>
> *The covariance of $(X, X^2)$.* Use the Gaussian moments $m_1 = \mu$, $m_2 = \sigma^2 + \mu^2$, $m_3 = \mu^3 + 3\mu\sigma^2$, $m_4 = \mu^4 + 6\mu^2\sigma^2 + 3\sigma^4$. Then $\Sigma_{11} = m_2 - m_1^2 = \sigma^2$; $\Sigma_{12} = m_3 - m_1m_2 = \mu^3 + 3\mu\sigma^2 - \mu\sigma^2 - \mu^3 = 2\mu\sigma^2$; and $\Sigma_{22} = m_4 - m_2^2 = \mu^4 + 6\mu^2\sigma^2 + 3\sigma^4 - (\sigma^4 + 2\sigma^2\mu^2 + \mu^4) = 4\mu^2\sigma^2 + 2\sigma^4$.
>
> *The sandwich.* Write $D = \nabla\psi^{-1}$. First compute $\Sigma D$:
>
> $\displaystyle \Sigma D = \begin{bmatrix} \sigma^2 & 2\mu\sigma^2\\ 2\mu\sigma^2 & 4\mu^2\sigma^2 + 2\sigma^4\end{bmatrix}\begin{bmatrix} 1 & -2\mu\\ 0 & 1\end{bmatrix}$
>
> $\displaystyle = \begin{bmatrix} \sigma^2 & -2\mu\sigma^2 + 2\mu\sigma^2\\ 2\mu\sigma^2 & -4\mu^2\sigma^2 + 4\mu^2\sigma^2 + 2\sigma^4\end{bmatrix} = \begin{bmatrix} \sigma^2 & 0\\ 2\mu\sigma^2 & 2\sigma^4\end{bmatrix}.$
>
> Then $D^\top(\Sigma D) = \begin{bmatrix} 1 & 0\\ -2\mu & 1\end{bmatrix}\begin{bmatrix} \sigma^2 & 0\\ 2\mu\sigma^2 & 2\sigma^4\end{bmatrix} = \begin{bmatrix} \sigma^2 & 0\\ -2\mu\sigma^2 + 2\mu\sigma^2 & 2\sigma^4\end{bmatrix} = \begin{bmatrix}\sigma^2 & 0\\ 0 & 2\sigma^4\end{bmatrix}$.
>
> So $\sqrt n\big((\hat\mu, \hat\sigma^2) - (\mu, \sigma^2)\big) \to \mathcal{N}_2\big(0, \mathrm{diag}(\sigma^2, 2\sigma^4)\big)$. With $\sigma^2 = 4$ the matrix is $\mathrm{diag}(4, 32)$. This is exactly the inverse Fisher information $I(\mu, \sigma^2)^{-1} = \mathrm{diag}(\sigma^2, 2\sigma^4)$ of Chapter 6, Worked example 6.3: for the Gaussian model, the moment estimator and the MLE are the same estimator, and the two routes give the same answer. A nice check, because the two calculations have nothing in common except the answer.

### The gamma model

> **Worked example 7.7: the gamma distribution, $\alpha = 3$ and $\beta = 2$**
>
> *Moments.* For $X \sim \mathrm{Gamma}(\alpha, \beta)$, $m_k = \alpha(\alpha+1)\cdots(\alpha+k-1)/\beta^k$. At $\alpha = 3$, $\beta = 2$: $m_1 = 3/2 = 1.5$, $m_2 = 12/4 = 3$, $m_3 = 60/8 = 7.5$, $m_4 = 360/16 = 22.5$.
>
> *Covariance of $(X, X^2)$.* $\Sigma_{11} = m_2 - m_1^2 = 3 - 2.25 = 0.75$; $\Sigma_{12} = m_3 - m_1m_2 = 7.5 - 4.5 = 3$; $\Sigma_{22} = m_4 - m_2^2 = 22.5 - 9 = 13.5$.
>
> *Inverse moment map.* From Section 7.1, with $D(m) = m_2 - m_1^2$: $\alpha = m_1^2/D$ and $\beta = m_1/D$. At the true moments $D = 3 - 2.25 = 0.75$. The partial derivatives are
>
> $\displaystyle \frac{\partial\alpha}{\partial m_1} = \frac{2m_1}{D} + \frac{2m_1^3}{D^2} = 4 + 12 = 16, \qquad \frac{\partial\alpha}{\partial m_2} = -\frac{m_1^2}{D^2} = -4$,
>
> $\displaystyle \frac{\partial\beta}{\partial m_1} = \frac{1}{D} + \frac{2m_1^2}{D^2} = \frac43 + 8 = \frac{28}{3}, \qquad \frac{\partial\beta}{\partial m_2} = -\frac{m_1}{D^2} = -\frac83$.
>
> (Here we used $\partial D/\partial m_1 = -2m_1$ and $\partial D/\partial m_2 = 1$ and the quotient rule.) In the course's convention $\nabla\psi^{-1}$ has these as its columns; to avoid transposing, write the $2 \times 2$ matrix $J$ with the gradient of $\alpha$ in its first row and of $\beta$ in its second, so that $\Gamma = J\Sigma J^\top$:
>
> $\displaystyle J = \begin{bmatrix} 16 & -4\\ 28/3 & -8/3\end{bmatrix}$.
>
> *The sandwich.* $\Sigma J^\top$ has columns $\Sigma(16, -4)^\top = (0.75\cdot 16 - 12,\ 48 - 54) = (0, -6)$ and $\Sigma(28/3, -8/3)^\top = (7 - 8,\ 28 - 36) = (-1, -8)$. Multiplying by $J$ on the left:
>
> $\displaystyle \Gamma = \begin{bmatrix} 16\cdot 0 + (-4)(-6) & 16(-1) + (-4)(-8)\\ \tfrac{28}{3}\cdot 0 + (-\tfrac83)(-6) & \tfrac{28}{3}(-1) + (-\tfrac83)(-8)\end{bmatrix} = \begin{bmatrix} 24 & 16\\ 16 & 12\end{bmatrix}$.
>
> The matrix is symmetric, as it should be. In general, $\Gamma_{\alpha\alpha} = 2\alpha(\alpha+1)$, $\Gamma_{\alpha\beta} = 2\beta(\alpha+1)$ and $\Gamma_{\beta\beta} = \beta^2(2\alpha+3)/\alpha$, and the values at $(3, 2)$ are $24$, $16$ and $12$. For a sample of $n = 100$ the approximate standard error of $\hat\alpha$ is $\sqrt{24/100} = 0.49$ and of $\hat\beta$ is $\sqrt{12/100} = 0.346$, and the correlation between the two estimates is $16/\sqrt{24\cdot 12} = 0.943$. The two are nearly collinear: when the data push $\hat\alpha$ up they push $\hat\beta$ up as well, which is natural since the mean $\alpha/\beta$ is estimated well, so the two errors must nearly cancel in the ratio.

<!-- visual:f7-2 -->

The figure shows the 95% asymptotic confidence ellipse that the theorem predicts for the moment estimator at $n = 100$ (the solid ellipse). The long thin shape is the correlation just computed. The dashed ellipse is the one for the maximum likelihood estimator; it is the subject of Section 7.8, and you should come back to the figure when you reach it.

### A third look: the shifted exponential

For the shifted exponential model, $X = a + E$ with $E$ exponential of rate $\lambda$, the moment estimator is $\hat\lambda = 1/\hat s$, where $\hat s^2 = \hat m_2 - \hat m_1^2$ is the empirical variance. The asymptotic variance of $\hat\lambda$ needs the asymptotic variance of $\hat s^2$. The delta method with $g(m_1, m_2) = m_2 - m_1^2$ shows that, for any distribution with a finite fourth moment, $\sqrt n(\hat s^2 - \sigma^2)$ has asymptotic variance $\mu_4 - \sigma^4$, where $\mu_4 = \mathbb{E}[(X - \mathbb{E}X)^4]$ is the fourth central moment (this is Exercise 11). For the exponential, $\sigma^2 = 1/\lambda^2$ and $\mu_4 = 9/\lambda^4$, so the variance is $8/\lambda^4$. Then, with $\lambda = (s^2)^{-1/2}$, $\frac{d\lambda}{d(s^2)} = -\frac12(s^2)^{-3/2} = -\frac12\lambda^3$, and so

$$
\Gamma_{\lambda\lambda} = \Big(\tfrac12\lambda^3\Big)^2\cdot\frac{8}{\lambda^4} = \frac14\lambda^6\cdot\frac{8}{\lambda^4} = 2\lambda^2 .
$$

The computation of the full $2 \times 2$ matrix by the same method, which also includes $a$, gives $\Gamma = \begin{bmatrix}1/\lambda^2 & 1\\ 1 & 2\lambda^2\end{bmatrix}$ for the parameter order $(a, \lambda)$; we state it as a computer-algebra result checked in the verification script. Compare with the *plain exponential* model with known shift: there $\Gamma_{\lambda\lambda} = \lambda^2$, using the mean. Not knowing the shift costs the moment estimator a factor 2 in the variance of $\hat\lambda$. The next section compares with maximum likelihood.

## 7.8 Method of moments versus maximum likelihood

### When the two estimators are the same

In Worked example 7.5 the moment estimator reached the asymptotic variance $1/I(\theta)$ in the Bernoulli, Poisson and exponential models, and in Worked example 7.6 it reached $I(\mu, \sigma^2)^{-1}$ for the Gaussian model. In those models the two estimators are not just equally accurate, they *are the same function of the data*: the MLE of a Bernoulli or Poisson parameter is $\bar X_n$, the MLE of an exponential rate is $1/\bar X_n$, and the MLE of $(\mu, \sigma^2)$ is $(\bar X_n, \frac1n\sum(X_i - \bar X_n)^2)$.

*Beyond the course.* There is a reason, and it is worth knowing. Suppose the density can be written $f_\eta(x) = h(x)\exp\big(\eta^\top T(x) - A(\eta)\big)$, an *exponential family* with natural parameter $\eta$ and statistic $T(x)$. The average log-likelihood has gradient $\bar T_n - \nabla A(\eta)$, and $\mathbb{E}_\eta[T(X)] = \nabla A(\eta)$, so the likelihood equation says "expected value of $T$ equals the sample average of $T$". If $T(x) = (x, x^2, \ldots, x^d)$ this is *exactly* the system of moment equations. The Bernoulli, Poisson, exponential and Gaussian models are of this kind, with $T = x$ or $T = (x, x^2)$. For a model whose natural statistic is different, the MLE equates averages of other functions of the data than the powers of $x$, and in general the two estimators part ways. Standard references are listed in the sources.

### When they differ

**Gamma.** The gamma density has $T(x) = (\ln x, x)$, not $(x, x^2)$, so the MLE matches the averages of $\ln X_i$ and of $X_i$, not of $X_i^2$. Its asymptotic covariance is $I(\alpha, \beta)^{-1}$. The information matrix, from the log-density $\alpha\ln\beta - \ln\Gamma(\alpha) + (\alpha - 1)\ln x - \beta x$, is

$$
I(\alpha, \beta) = \begin{bmatrix}\psi_1(\alpha) & -1/\beta\\ -1/\beta & \alpha/\beta^2\end{bmatrix}, \qquad \psi_1(\alpha) = \frac{d^2}{d\alpha^2}\ln\Gamma(\alpha) \ (\text{the trigamma function}).
$$

At $\alpha = 3$, $\psi_1(3) = \pi^2/6 - 1 - 1/4 = 0.39493$, so $I(3, 2) = \begin{bmatrix}0.39493 & -0.5\\ -0.5 & 0.75\end{bmatrix}$, with determinant $0.39493\cdot 0.75 - 0.25 = 0.04620$ and inverse

$$
I(3, 2)^{-1} = \frac{1}{0.04620}\begin{bmatrix}0.75 & 0.5\\ 0.5 & 0.39493\end{bmatrix} = \begin{bmatrix}16.234 & 10.822\\ 10.822 & 8.548\end{bmatrix}.
$$

Compare with $\Gamma = \begin{bmatrix}24 & 16\\ 16 & 12\end{bmatrix}$ of Worked example 7.7. For the shape $\alpha$ the MLE variance is $16.23$ against $24$ for the moment estimator, an asymptotic ratio of $16.23/24 = 0.676$; for the rate $\beta$ it is $8.55/12 = 0.712$. To achieve the same precision, the moment estimator needs roughly $24/16.23 = 1.48$ times as much data for $\alpha$. The dashed ellipse in Figure 7.2 is the MLE's: smaller in every direction.

**Uniform on $[0, \theta]$.** The moment estimator $2\bar X_n$ has quadratic risk $\theta^2/(3n)$ (Worked example 7.5). The MLE is $\max_i X_i$; its bias and variance combine to the exact quadratic risk $2\theta^2/((n+1)(n+2))$ (the verification script recomputes this by integration). For $n = 50$ and $\theta = 1$ the two risks are $0.006667$ and $0.000754$, a factor $8.84$ in favour of the MLE. The MLE is not asymptotically normal here (Chapter 6): its error is of order $1/n$, not $1/\sqrt n$, a faster rate that no moment estimator based on $\bar X_n$ can match. It is an example in which the likelihood's information about the *edge* of the support is far better than a moment can capture.

**Log-normal.** The log-normal density has natural statistic $T(x) = (\ln x, (\ln x)^2)$, so the MLE matches moments of $\ln X$ (the mean and variance of the logged data), while the moment estimator matches moments of $X$. For the data of Worked example 7.4 they give $(\hat\mu, \hat\sigma^2) = (1.0397, 0.6006)$ and $(1.1153, 0.4128)$. These are different numbers from the same data, both consistent as $n\to\infty$.

The summary in the lecture is: *"in terms of the quadratic risk, the maximum likelihood estimator is typically more accurate than the method of moments."* That is a statement about typical models, not a theorem, and the exceptions are instructive. (Under the regularity conditions of Chapter 6 the MLE attains the smallest asymptotic covariance among reasonable estimators, which is the theory behind "typically"; the gamma numbers above are an instance. This is supplementary, beyond the course.)

### Why use moments at all?

The lecture gives two reasons.

**Computation.** The MLE is sometimes intractable. When the log-likelihood is concave, optimization algorithms (the lecture lists interior-point methods and gradient descent) find the maximum reliably. When it is not concave, there may be many local maxima and only heuristics (the lecture names Expectation-Maximization) are available. Moments, in contrast, are just averages, and solving the moment equations is usually a matter of algebra.

**Initialization.** Rigollet's recommendation is to combine the two: if the likelihood has many peaks, start a local likelihood optimizer at the moment estimator, which "is actually likely to be closer" to the right peak. The MLE then "improves it a little bit".

> **Worked example 7.8: a moment estimate as a starting point for the gamma MLE**
>
> For the five rainfall values of Worked example 7.1 the moment estimate is $\hat\alpha^{MM} = 3.92$. The MLE of $\alpha$ solves $\ln\alpha - \psi(\alpha) = c$, where $c = \ln\bar X_n - \frac1n\sum\ln X_i$. Here $c = 0.135173$. (Derivation: setting the $\alpha$-derivative of the log-likelihood to zero, after replacing $\beta$ by $\alpha/\bar X_n$ from the $\beta$-equation, gives this equation.) Define $f(\alpha) = \ln\alpha - \psi(\alpha) - c$, with $f'(\alpha) = 1/\alpha - \psi_1(\alpha)$, and apply Newton's method starting from the moment estimate:
>
> $\displaystyle \alpha_0 = 3.9200, \qquad \alpha_1 = \alpha_0 - \frac{f(\alpha_0)}{f'(\alpha_0)} = 3.8567, \qquad \alpha_2 = 3.8577, \qquad \alpha_3 = 3.8577$.
>
> Two Newton steps are enough to reach four decimals. The MLE is $\hat\alpha = 3.8577$ and $\hat\beta = \hat\alpha/\bar X_n = 2.7555$. For this sample the moment estimate was already within $1.6\%$ of the maximizer. The gamma likelihood has a single peak, so any reasonable start would also work, with a few more steps. The point of the recipe is for models like mixtures, whose likelihood has several peaks and where a start near the right one matters.

## 7.9 Limits of the method

**Moments must exist, and be finite to a high enough order.** The method needs $\mathbb{E}|X|^{d}<\infty$ for the moment map and $\mathbb{E}|X|^{2d}<\infty$ for the CLT and the covariance $\Sigma$. For the Cauchy distribution no moment exists, and $\bar X_n$ is itself Cauchy for every $n$ (the Cauchy law is unchanged by averaging), so it does not settle down as $n$ grows: the law of large numbers fails, and with it the whole method. (Exercise 16.) For a model with heavy but not Cauchy tails, say a Pareto distribution with a finite second moment but an infinite fourth moment, a $d = 2$ moment estimator would be consistent (it needs only $\mathbb{E}X^2 < \infty$), but the CLT for $\hat m_2$ would fail, because $\mathrm{Var}(X^2) = m_4 - m_2^2$ is infinite, and the error would not be of order $1/\sqrt n$.

**$\psi$ must be one-to-one, and the moment equations must match the number of unknowns.** The rule of thumb $d$ moments for $d$ parameters is only a rule of thumb. The symmetric uniform model on $[-\theta, \theta]$ has a useless first moment. In the other direction, an overdetermined problem, with more moments than parameters, leaves one a choice of which equations to match; that is the next point.

**There are many moment estimators, and they are not equally good.** The first moments are the conventional choice, but any $d$ distinct moment functions that identify $\theta$ would yield a legitimate estimator. The Poisson model shows this at once. Both $m_1(\lambda) = \lambda$ and $m_2(\lambda) = \lambda + \lambda^2$ identify $\lambda$. The first gives $\hat\lambda = \bar X_n$. The second gives $\tilde\lambda = \big(-1 + \sqrt{1 + 4\hat m_2}\big)/2$, obtained by solving $\tilde\lambda + \tilde\lambda^2 = \hat m_2$ for the positive root. Both are consistent. By the one-dimensional formula, with $\psi(\lambda) = \lambda + \lambda^2$, $\psi'(\lambda) = 1 + 2\lambda$ and $\mathrm{Var}_\lambda(X^2) = m_4 - m_2^2$, where the Poisson fourth moment is $m_4 = \lambda + 7\lambda^2 + 6\lambda^3 + \lambda^4$, we find $\mathrm{Var}_\lambda(X^2) = \lambda + 6\lambda^2 + 4\lambda^3$ and, with the delta method applied to the moment $X^2$ in place of $X$,

$$
\tilde\Gamma(\lambda) = \frac{\lambda + 6\lambda^2 + 4\lambda^3}{(1 + 2\lambda)^2} = \lambda\Big(1 + \frac{2\lambda}{(1 + 2\lambda)^2}\Big).
$$

At $\lambda = 2$ this is $58/25 = 2.32$, against $\lambda = 2$ for the sample mean. So the second-moment estimator is *worse*, by a factor between 1 and $1.25$ depending on $\lambda$ (the factor $1 + 2\lambda/(1+2\lambda)^2$ is largest, $1.25$, at $\lambda = 1/2$, and tends to 1 for very small and very large $\lambda$). The lower moment is better here because higher powers of $X$ have a larger variance; this is a common pattern, and a reason to use the lowest moments that identify the parameters.

The figure plots the two asymptotic variances against $\lambda$, and below them the ratio. Notice that the ratio never exceeds $1.25$ and returns to 1 at both ends, so the second-moment estimator is a modest, not a catastrophic, loss for the Poisson model. In other models the gap can be far larger.

<!-- visual:f7-3 -->

For eight Poisson counts $2, 3, 1, 4, 2, 0, 3, 5$, the sample mean gives $\hat\lambda = 2.5$, while $\hat m_2 = 68/8 = 8.5$ gives $\tilde\lambda = (-1 + \sqrt{35})/2 = 2.458$. Same data, two valid moment estimators, two different answers.

**Moment estimators can fall outside the parameter space.** We saw this for the binomial with both parameters unknown (Worked example 7.3) and for the uniform model. The method gives the solution of a system of equations, with no regard for constraints that the parameter must satisfy.

**Moment estimators do not use the full density.** The estimator uses only a few numbers computed from the data. When the likelihood contains much more information than those numbers (as for the uniform model's endpoint), the loss can be large and not merely a constant factor; when it does not (the exponential-family cases), the loss is zero.

### Compare the estimators yourself

The interactive below draws many samples from a model you choose and compares the moment estimator with the alternative: for the uniform model the maximum, for the Poisson model the second-moment estimator, for the gamma model the MLE. Start with the default, the uniform model with $\theta = 1$ and $n = 50$. The histogram of $2\bar X_n$ is wide and symmetric around 1; the histogram of $\max_i X_i$ is very narrow, one-sided and piled up just under 1. Move $n$ upward and watch the ratio of the two quadratic risks grow: the moment estimator improves like $1/n$, the MLE like $1/n^2$.

<!-- visual:i7-1 -->

## 7.10 Exercises

1. **(Computation)** A geometric random variable $\mathbb{P}_p(X = k) = (1 - p)^{k-1}p$, $k = 1, 2, \ldots$, has $\mathbb{E}_p[X] = 1/p$ and $\mathrm{Var}_p(X) = (1 - p)/p^2$. (a) Find the moment estimator of $p$. (b) For the sample $3, 1, 4, 2, 5, 1, 2, 2$, compute it. (c) Find the asymptotic variance $\Gamma(p)$ and evaluate it at $p = 0.4$, then give the approximate standard error for $n = 8$. (d) Compare $\Gamma(p)$ with $1/I(p)$, where $I(p) = 1/(p^2(1-p))$ is the Fisher information of this model.
2. **(Computation)** For the sample $2, 4, 4, 4, 5, 5, 7, 9$ from a Gaussian model compute the moment estimates $\hat\mu$ and $\hat\sigma^2$. Compare $\hat\sigma^2$ with the usual unbiased sample variance. Using $\Gamma = \mathrm{diag}(\sigma^2, 2\sigma^4)$ and plugging in the estimates, give approximate standard errors of $\hat\mu$ and $\hat\sigma^2$.
3. **(Concept)** For the shifted exponential model and the sample $3, 4, 5, 5, 8$, compute the moment estimates $\hat\lambda$ and $\hat a$. Is $\hat a$ a believable value of $a$? What does that say about the moment estimator in this model?
4. **(Computation)** For the log-normal model and the sample $1, 3, 9$, compute the moment estimates $(\hat\mu, \hat\sigma^2)$ and the maximum likelihood estimates. Explain in one sentence why they differ.
5. **(Computation)** A random variable takes the values $1, 2, 4$. Its first two moments are $m_1 = 1.9$ and $m_2 = 4.9$. Write the Vandermonde system for the probabilities, compute the absolute value of its determinant by the product formula, and solve for the PMF.
6. **(Proof and computation)** Let $X_1, \ldots, X_n$ be i.i.d. uniform on $[0, \theta]$. (a) Show that the moment estimator $\hat\theta = 2\bar X_n$ is unbiased with variance $\theta^2/(3n)$, hence consistent. (b) Show that the MLE $M_n = \max_i X_i$ has quadratic risk $2\theta^2/((n+1)(n+2))$. (c) For $n = 10$ compute both risks as multiples of $\theta^2$ and their ratio. (d) Find a sample of size 3 for which $2\bar X_n < \max_i X_i$.
7. **(Derivation)** Let $X$ be uniform on $[-\theta, \theta]$, $\theta > 0$. (a) Why does the first moment fail? (b) Find the moment estimator based on the second moment. (c) Compute its asymptotic variance $\Gamma(\theta)$ with the one-dimensional formula, and evaluate it at $\theta = 2$.
8. **(Computation)** For the Poisson model and the sample $1, 0, 2, 1, 3, 1, 0, 2$, compute both $\hat\lambda = \bar X_n$ and the second-moment estimator $\tilde\lambda$. Then compute the asymptotic variances of the two estimators at $\lambda = 1/2$ and their ratio.
9. **(Computation)** Compute the gamma moment estimates $(\hat\alpha, \hat\beta)$ for the sample $0.8, 1.1, 1.4, 2.1, 0.6$.
10. **(Concept)** True or false, with a reason or counterexample. (a) If $\psi$ is one-to-one, the moment estimator exists for every sample. (b) The moment estimator of the Gaussian variance is unbiased. (c) A moment estimator is never equal to the MLE. (d) Two consistent moment estimators of the same parameter always have the same asymptotic variance. (e) The CLT for the empirical moment vector $\hat M = (\hat m_1, \ldots, \hat m_d)$ needs $\mathbb{E}|X|^{2d} < \infty$.
11. **(Proof)** Let $X$ have mean $m_1$, variance $\sigma^2$, third central moment $\mu_3 = \mathbb{E}[(X - m_1)^3]$ and fourth central moment $\mu_4$. Use the multivariate delta method with $g(m_1, m_2) = m_2 - m_1^2$ to show that $\sqrt n(\hat s^2 - \sigma^2)$ is asymptotically normal with variance $\mu_4 - \sigma^4$. Check it against the Gaussian case.
12. **(Application)** A call centre records $n = 64$ independent waiting times, modelled as exponential with rate $\lambda$, with sample mean $\bar X_n = 0.8$ minutes. Give the moment estimate of $\lambda$ and an asymptotic 95% confidence interval.
13. **(Proof)** Show that $\mathbb{E}\big[\hat\sigma^2\big] = \frac{n-1}{n}\sigma^2$ for the moment estimator $\hat\sigma^2 = \frac1n\sum(X_i - \bar X_n)^2$ in any model with finite variance, and explain why it is nevertheless consistent. For $n = 8$, by what factor does it underestimate $\sigma^2$ on average?
14. **(Application)** Starting from the moment estimate of $\alpha$ obtained in Exercise 9, carry out Newton steps for the gamma likelihood equation $\ln\alpha - \psi(\alpha) = \ln\bar X_n - \frac1n\sum\ln X_i$ until the fourth decimal is stable. Report the MLE of $(\alpha, \beta)$.
15. **(Computation)** For the gamma model with $\alpha = 2$ and $\beta = 1$, use the general formulas of Worked example 7.7 to find $\Gamma$, the approximate standard error of $\hat\alpha^{MM}$ for $n = 50$, and the ratio of the asymptotic variance of the MLE to that of the moment estimator for $\alpha$. (You need $\psi_1(2) = \pi^2/6 - 1$.)
16. **(Concept)** Explain why the method of moments cannot be applied to the Cauchy location model with density $1/(\pi(1 + (x - \theta)^2))$, although the MLE can (Chapter 6, Worked example 6.6).
17. **(Computation and concept)** In the binomial model with $N$ and $p$ both unknown, show that the moment equations $Np = \bar X_n$, $Np(1-p) = \hat s^2$ have a solution with $p \in (0, 1)$ if and only if $0 < \hat s^2 < \bar X_n$ (when $\bar X_n>0$). Compute the estimates for the sample $10, 12, 9, 11, 8$.

### Solutions

> **Solution 7.1**
>
> (a) $m_1(p) = 1/p$, so $\hat p = 1/\bar X_n$. (b) The sum of the sample is $20$ and $n = 8$, so $\bar X_n = 2.5$ and $\hat p = 0.4$.
>
> (c) $\psi(p) = 1/p$, $\psi'(p) = -1/p^2$, so $\Gamma(p) = \mathrm{Var}_p(X)/\psi'(p)^2 = \dfrac{(1-p)/p^2}{1/p^4} = p^2(1 - p)$. At $p = 0.4$: $0.16\cdot 0.6 = 0.096$. The approximate standard error is $\sqrt{0.096/8} = \sqrt{0.012} = 0.1095$.
>
> (d) $1/I(p) = p^2(1-p)$, the same function. The moment estimator and the MLE coincide here ($\hat p = 1/\bar X_n$ in both cases) and have the same asymptotic variance.

> **Solution 7.2**
>
> $\hat\mu = \bar X_n = 40/8 = 5$. The deviations are $-3, -1, -1, -1, 0, 0, 2, 4$ with squares summing to $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$. So $\hat\sigma^2 = 32/8 = 4$, while the unbiased sample variance is $32/7 = 4.571$. The ratio is $7/8$.
>
> With $\sigma^2$ replaced by $4$: $\mathrm{se}(\hat\mu) = \sqrt{4/8} = 0.7071$ and $\mathrm{se}(\hat\sigma^2) = \sqrt{2\cdot 16/8} = \sqrt{4} = 2$.

> **Solution 7.3**
>
> $\bar X_n = 25/5 = 5$. Deviations $-2, -1, 0, 0, 3$ with squares $4, 1, 0, 0, 9$, sum $14$, so $\hat s^2 = 2.8$ and $\hat s = 1.6733$. Then $\hat\lambda = 1/\hat s = 0.5976$ and $\hat a = 5 - 1.6733 = 3.3267$.
>
> But the smallest observation is $3$, and under the model every observation is at least $a$. So $a \le 3$, and $\hat a = 3.3267$ is impossible for this sample: the likelihood at $\hat a$ is zero. The moment estimator uses only the mean and the variance and ignores the constraint that the data must lie above $a$; it can return values outside the set of parameters consistent with the data. (The maximum likelihood estimate of $a$ is the minimum $3$.)

> **Solution 7.4**
>
> $\hat m_1 = 13/3 = 4.3333$, $\hat m_2 = (1 + 9 + 81)/3 = 30.3333$. Then $\hat\sigma^2 = \ln 30.3333 - 2\ln 4.3333 = 3.41225 - 2.93267 = 0.47957$ and $\hat\mu = 2\ln 4.3333 - \tfrac12\ln 30.3333 = 2.93267 - 1.70612 = 1.22655$.
>
> The MLE uses the logs: $\ln X_i = 0, 1.09861, 2.19722$. Their mean is $1.09861$ and the empirical variance is $\frac13(1.09861^2 + 0 + 1.09861^2) = 0.80463$. So $(\hat\mu, \hat\sigma^2)^{MLE} = (1.0986, 0.8046)$.
>
> They differ because the log-normal likelihood depends on the data through the moments of $\ln X$, while the moment estimator matches moments of $X$ itself; the two sets of equations are different.

> **Solution 7.5**
>
> $\begin{bmatrix} 1 & 2 & 4\\ 1 & 4 & 16\\ 1 & 1 & 1\end{bmatrix}\begin{bmatrix}p_1\\ p_2\\ p_3\end{bmatrix} = \begin{bmatrix}1.9\\ 4.9\\ 1\end{bmatrix}$. The absolute value of the determinant is $(2-1)(4-1)(4-2) = 1\cdot 3\cdot 2 = 6$.
>
> Subtract the third equation from the first: $p_2 + 3p_3 = 0.9$. From the second: $3p_2 + 15p_3 = 3.9$, i.e. $p_2 + 5p_3 = 1.3$. Subtracting gives $2p_3 = 0.4$, so $p_3 = 0.2$, then $p_2 = 0.9 - 0.6 = 0.3$ and $p_1 = 1 - 0.3 - 0.2 = 0.5$. Check: $0.5 + 0.6 + 0.8 = 1.9$ and $0.5 + 1.2 + 3.2 = 4.9$.

> **Solution 7.6**
>
> (a) $\mathbb{E}[2\bar X_n] = 2\cdot\theta/2 = \theta$. $\mathrm{Var}(2\bar X_n) = 4\,\mathrm{Var}(X)/n = 4(\theta^2/12)/n = \theta^2/(3n)$. The bias is zero, so the quadratic risk is the variance $\theta^2/(3n) \to 0$, which implies convergence in probability by Chebyshev's inequality (Chapter 3, Theorem 3.1): consistency.
>
> (b) $M_n$ has cdf $(t/\theta)^n$ on $[0, \theta]$, so density $nt^{n-1}/\theta^n$. Then $\mathbb{E}[M_n] = n\theta/(n+1)$ and $\mathbb{E}[M_n^2] = n\theta^2/(n+2)$. The quadratic risk is $\mathbb{E}[(M_n - \theta)^2] = \mathbb{E}[M_n^2] - 2\theta\,\mathbb{E}[M_n] + \theta^2 = \theta^2\Big[\frac{n}{n+2} - \frac{2n}{n+1} + 1\Big] = \theta^2\,\frac{n(n+1) - 2n(n+2) + (n+1)(n+2)}{(n+1)(n+2)} = \frac{2\theta^2}{(n+1)(n+2)}$.
>
> (c) For $n = 10$: $\theta^2/30 = 0.03333\,\theta^2$ and $2\theta^2/(11\cdot 12) = 0.01515\,\theta^2$. The ratio is $0.03333/0.01515 = 2.2$.
>
> (d) Take $0.9, 0.01, 0.01$. Then $2\bar X_3 = 2(0.92)/3 = 0.6133 < 0.9 = \max$. The moment estimate $0.61$ is impossible since an observation of $0.9$ was seen.

> **Solution 7.7**
>
> (a) By symmetry $\mathbb{E}[X] = 0$ for all $\theta$, so $m_1$ carries no information about $\theta$ and $\psi = m_1$ is not one-to-one.
>
> (b) $m_2(\theta) = \theta^2/3$, so $\theta = \sqrt{3m_2}$ and $\hat\theta = \sqrt{3\hat m_2}$.
>
> (c) With the second moment as the moment function (the one-dimensional formula of Section 7.6 with $X^2$ in place of $X$, as for the Poisson second-moment estimator of Section 7.9), $\psi(\theta) = \theta^2/3$, $\psi'(\theta) = 2\theta/3$, and the variance of the quantity being averaged is $\mathrm{Var}(X^2) = m_4 - m_2^2$. Now $m_4 = \int_{-\theta}^{\theta} x^4/(2\theta)\,dx = \theta^4/5$, so $\mathrm{Var}(X^2) = \theta^4/5 - \theta^4/9 = 4\theta^4/45$. Hence $\Gamma(\theta) = \dfrac{4\theta^4/45}{4\theta^2/9} = \dfrac{\theta^2}{5}$. At $\theta = 2$: $0.8$.

> **Solution 7.8**
>
> $\hat\lambda = 10/8 = 1.25$. $\hat m_2 = (1 + 0 + 4 + 1 + 9 + 1 + 0 + 4)/8 = 20/8 = 2.5$, so $\tilde\lambda = (-1 + \sqrt{1 + 10})/2 = (-1 + 3.3166)/2 = 1.1583$.
>
> At $\lambda = 1/2$, $\Gamma = \lambda = 0.5$ for the mean. For the second moment, $\tilde\Gamma = (\lambda + 6\lambda^2 + 4\lambda^3)/(1 + 2\lambda)^2 = (0.5 + 1.5 + 0.5)/4 = 0.625$. The ratio is $0.625/0.5 = 1.25$, the worst case of the factor $1 + 2\lambda/(1 + 2\lambda)^2$.

> **Solution 7.9**
>
> The sum is $6.0$, so $\bar X_n = 1.2$. The squares are $0.64, 1.21, 1.96, 4.41, 0.36$ with sum $8.58$, so $\hat m_2 = 1.716$ and $\hat s^2 = 1.716 - 1.44 = 0.276$. Then $\hat\beta = 1.2/0.276 = 4.3478$ and $\hat\alpha = 1.44/0.276 = 5.2174$.

> **Solution 7.10**
>
> (a) False. Existence needs $\hat M$ to lie in the range of $\psi$. For the Bernoulli model with $\Theta = (0, 1)$ and a sample of all ones, $\bar X_n = 1$ has no preimage.
>
> (b) False. By Exercise 13 its expectation is $\frac{n-1}{n}\sigma^2$.
>
> (c) False. In the Bernoulli, Poisson, exponential and Gaussian models they are the same function of the data.
>
> (d) False. The Poisson estimators $\bar X_n$ and $\tilde\lambda$ have asymptotic variances $\lambda$ and $\lambda(1 + 2\lambda/(1+2\lambda)^2)$.
>
> (e) True. The CLT for the vector of averages of $(X, \ldots, X^d)$ needs the covariance matrix $\Sigma$ to be finite, and its largest entry involves $\mathbb{E}[X^{2d}]$.

> **Solution 7.11**
>
> Here $d = 2$, $\hat s^2 = g(\hat m_1, \hat m_2)$ with $g(m_1, m_2) = m_2 - m_1^2$ and gradient $(-2m_1, 1)$ (as a column vector). By Theorem 7.2 the limit variance is $\nabla g^\top\Sigma\nabla g = 4m_1^2\Sigma_{11} - 4m_1\Sigma_{12} + \Sigma_{22}$.
>
> Put $Y = X - m_1$, which has mean 0, variance $\sigma^2$, $\mathbb{E}[Y^3] = \mu_3$, $\mathbb{E}[Y^4] = \mu_4$. Then $X = m_1 + Y$ and $X^2 = m_1^2 + 2m_1Y + Y^2$. So $\Sigma_{11} = \sigma^2$; $\Sigma_{12} = \mathrm{Cov}(Y, 2m_1Y + Y^2) = 2m_1\sigma^2 + \mu_3$; $\Sigma_{22} = \mathrm{Var}(2m_1Y + Y^2) = 4m_1^2\sigma^2 + 4m_1\mu_3 + (\mu_4 - \sigma^4)$, using $\mathrm{Var}(Y^2) = \mu_4 - \sigma^4$ and $\mathrm{Cov}(Y, Y^2) = \mu_3$.
>
> Substituting: $4m_1^2\sigma^2 - 4m_1(2m_1\sigma^2 + \mu_3) + 4m_1^2\sigma^2 + 4m_1\mu_3 + \mu_4 - \sigma^4 = (4 - 8 + 4)m_1^2\sigma^2 + (-4 + 4)m_1\mu_3 + \mu_4 - \sigma^4 = \mu_4 - \sigma^4$.
>
> For the Gaussian, $\mu_4 = 3\sigma^4$, giving $2\sigma^4$, which is the second diagonal entry of Worked example 7.6.

> **Solution 7.12**
>
> $\hat\lambda = 1/0.8 = 1.25$. $\Gamma(\lambda) = \lambda^2$, so the standard error is $\hat\lambda/\sqrt n = 1.25/8 = 0.15625$. The interval is $1.25 \pm 1.96\cdot 0.15625 = 1.25 \pm 0.30625$, that is $[0.94375, 1.55625]$.

> **Solution 7.13**
>
> Expand: $\sum_i(X_i - \bar X_n)^2 = \sum_i X_i^2 - n\bar X_n^2$. With $\mu = \mathbb{E}X$: $\mathbb{E}[X_i^2] = \sigma^2 + \mu^2$ and $\mathbb{E}[\bar X_n^2] = \mathrm{Var}(\bar X_n) + \mu^2 = \sigma^2/n + \mu^2$. So $\mathbb{E}\big[\sum(X_i - \bar X_n)^2\big] = n(\sigma^2 + \mu^2) - n(\sigma^2/n + \mu^2) = (n-1)\sigma^2$. Dividing by $n$ gives $\frac{n-1}{n}\sigma^2$.
>
> The bias $-\sigma^2/n$ tends to $0$, and $\hat\sigma^2 = \hat m_2 - \hat m_1^2 \to m_2 - m_1^2 = \sigma^2$ in probability by the law of large numbers and the continuous mapping theorem, so the estimator is consistent. For $n = 8$ the factor is $7/8 = 0.875$: it underestimates by $12.5\%$ on average.

> **Solution 7.14**
>
> $c = \ln 1.2 - \frac15\sum\ln X_i = 0.182322 - 0.087950 = 0.094371$. With $\alpha_0 = 5.2174$ and $f(\alpha) = \ln\alpha - \psi(\alpha) - c$, $f'(\alpha) = 1/\alpha - \psi_1(\alpha)$, Newton's method gives $\alpha_1 = 5.4484$, $\alpha_2 = 5.4594$, $\alpha_3 = 5.4594$. The MLE is $\hat\alpha = 5.4594$ and $\hat\beta = \hat\alpha/\bar X_n = 5.4594/1.2 = 4.5495$. (The moment estimates were $5.2174$ and $4.3478$.)

> **Solution 7.15**
>
> $\Gamma_{\alpha\alpha} = 2\alpha(\alpha + 1) = 12$, $\Gamma_{\alpha\beta} = 2\beta(\alpha + 1) = 6$, $\Gamma_{\beta\beta} = \beta^2(2\alpha + 3)/\alpha = 7/2 = 3.5$. So $\Gamma = \begin{bmatrix}12 & 6\\ 6 & 3.5\end{bmatrix}$ and $\mathrm{se}(\hat\alpha^{MM}) = \sqrt{12/50} = 0.4899$.
>
> $I(2, 1) = \begin{bmatrix}\psi_1(2) & -1\\ -1 & 2\end{bmatrix}$ with $\psi_1(2) = 0.644934$. The determinant is $2(0.644934) - 1 = 0.289868$, and the top-left entry of the inverse is $2/0.289868 = 6.8997$. The ratio of asymptotic variances (MLE over moments) is $6.8997/12 = 0.575$: the MLE needs about $42\%$ fewer observations for the same precision on $\alpha$.

> **Solution 7.16**
>
> The Cauchy distribution has no mean: $\mathbb{E}|X| = \infty$. So $m_1(\theta)$ does not exist, there is no moment map, and the moment equations cannot even be written. Worse, the average of $n$ independent Cauchy variables is again Cauchy with the same law (its characteristic function is $e^{i\theta t - |t|}$ and that of an average is the same), so $\bar X_n$ does not concentrate as $n$ grows: the law of large numbers, the first ingredient of the method, fails. The MLE, in contrast, uses the density itself, which is well defined; the Fisher information is $1/2$ and the theorem of Chapter 6 applies.

> **Solution 7.17**
>
> From the first equation $Np = \bar X_n$. Substituting in the second, $\bar X_n(1 - p) = \hat s^2$, so $p = 1 - \hat s^2/\bar X_n$. This lies in $(0, 1)$ iff $0 < \hat s^2/\bar X_n < 1$, i.e. iff $0 < \hat s^2 < \bar X_n$. Then $N = \bar X_n/p > 0$.
>
> For the sample $10, 12, 9, 11, 8$: $\bar X_n = 10$, deviations $0, 2, -1, 1, -2$ with squares summing to $10$, so $\hat s^2 = 2 < 10$. Then $\hat p = 1 - 2/10 = 0.8$ and $\hat N = 10/0.8 = 12.5$. (Not an integer; compare Worked example 7.3.)

## 7.11 Summary

The method of moments estimates a parameter $\theta \in \mathbb{R}^d$ by equating the first $d$ moments of the model with the first $d$ empirical moments. Its justification is the law of large numbers, which makes empirical moments consistent estimates of population moments. Its motivation, in the lecture, is the Weierstrass approximation theorem (polynomials, hence moments, are enough to characterize a density) and, in the finite discrete case, an exact statement: $r - 1$ moments determine a PMF on $r$ values, because a Vandermonde matrix with distinct nodes is invertible. The danger is numerical: the inverse of a poorly conditioned moment map amplifies the $1/\sqrt n$ errors of the empirical moments.

The estimator is $\hat\theta_n^{MM} = \psi^{-1}(\hat m_1, \ldots, \hat m_d)$, provided it exists, which requires $\psi$ to be one-to-one and the empirical moment vector to land in the range of $\psi$. It is consistent when $\psi^{-1}$ is continuous. When $\psi^{-1}$ is continuously differentiable it is asymptotically normal, by the multivariate CLT for the empirical moments and the multivariate delta method, with a sandwich covariance matrix: the covariance of $(X, \ldots, X^d)$ in the middle and the gradient of the inverse moment map on the two sides. Compared with maximum likelihood, the moment estimator is cheaper and always has an explicit form when the moment equations can be solved, but it is typically less accurate; the two coincide in exponential families whose natural statistic is $(x, \ldots, x^d)$, and a moment estimate is a good starting point for a likelihood optimizer.

- Moment estimator: $\hat\theta_n^{MM} = \psi^{-1}(\hat M)$, with $\psi(\theta) = (m_1(\theta), \ldots, m_d(\theta))$ and $\hat m_k = \frac1n\sum X_i^k$.
- Existence needs $\psi$ one-to-one and $\hat M$ in the range of $\psi$ (failure example: binomial with $N$ and $p$ unknown, $\hat s^2 \ge \bar X_n$).
- Consistency: law of large numbers plus continuous mapping. Asymptotic normality: $\sqrt n(\hat\theta^{MM}_n - \theta) \to \mathcal{N}_d(0, \Gamma(\theta))$ with $\Gamma = \nabla\psi^{-1\,\top}\Sigma\,\nabla\psi^{-1}$ and $\Sigma_{jk} = m_{j+k} - m_jm_k$.
- One dimension: $\Gamma = \mathrm{Var}_\theta(X)/\psi'(\theta)^2$. Exponential $\lambda^2$, Poisson $\lambda$, Bernoulli $p(1-p)$, uniform on $[0,\theta]$ $\theta^2/3$, Gaussian $\mathrm{diag}(\sigma^2, 2\sigma^4)$, gamma at $(3, 2)$ $\begin{bmatrix}24 & 16\\ 16 & 12\end{bmatrix}$.
- Against the MLE: equal in the Bernoulli, Poisson, exponential and Gaussian models, less efficient for the gamma (variance ratio $0.676$ for $\alpha$ at $(3,2)$) and far worse for the uniform endpoint.
- Limits: moments must exist (not Cauchy); different moment choices give different estimators (Poisson: ratio up to $1.25$); the estimate may fall outside the parameter space.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet. Course page: [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture notes, Chapter 4 "The Method of Moments" (both the Chapter 4 version and the Lecture 6 version of the slides): the Weierstrass approximation theorem, its statistical application, Gaussian quadrature and the Vandermonde argument, the definition of the moment estimator, the theorem on consistency and asymptotic normality with $\Gamma(\theta)$, the multivariate delta method, and the comparison with the MLE. Primary source for Sections 7.2 to 7.4, 7.6 and 7.8, Definition 7.1, Theorems 7.2 and 7.3.
- Lecture video transcript, the method-of-moments portion of the lecture: the history remark, the discussion of the limitations of the Weierstrass theorem, the condition number and numerical stability remark, the sandwich interpretation, the remarks that homework and exams stay univariate, and the use of the moment estimator to initialize likelihood maximization. Primary.
- Problem Set 4, Problem 2 (moment estimators for the six models of Problem 1: Bernoulli, Poisson, exponential, Gaussian, shifted exponential, log-normal): Section 7.5 and Worked example 7.4 are based on it; Exercises 2, 3 and 4 are adapted from it.
- Cross-references within this book: Chapter 2 (law of large numbers, CLT, continuous mapping, Slutsky, delta method), Chapter 3 (consistency, bias, quadratic risk), Chapter 5 (the MLE), Chapter 6 (Fisher information, asymptotic normality of the MLE, Worked examples 6.3 and 6.6).

Supplementary (beyond the course, marked in the text): the proof sketch of the multivariate delta method in Section 7.6; the exponential-family explanation of when the MLE and the moment estimator coincide (Section 7.8); the asymptotic variance $\mu_4 - \sigma^4$ of the empirical variance (Exercise 11); the gamma and shifted-exponential asymptotic covariances; the Poisson second-moment estimator; the nonexistence examples for the binomial model; the uniform-on-$[-\theta,\theta]$ and Cauchy examples. Standard references are A. W. van der Vaart, *Asymptotic Statistics* (Cambridge University Press, 1998), Chapters 3 and 4 (delta method, moment estimators), and E. L. Lehmann and G. Casella, *Theory of Point Estimation*, 2nd ed. (Springer, 1998), Chapters 1 and 6. All numerical examples are the author's.
