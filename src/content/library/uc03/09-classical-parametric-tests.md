## 9.1 Eight weighings and an unknown variance

A laboratory checks its precision balance every morning with a certified reference mass of exactly 50.00 grams. Today the balance gave eight readings:

$$
50.12,\quad 49.98,\quad 50.21,\quad 50.05,\quad 50.17,\quad 49.94,\quad 50.09,\quad 50.16 .
$$

Their average is $\bar X_8 = 50.09$ grams, nine hundredths above the truth. Is the balance drifting, or is a gap of $0.09$ grams the kind of thing eight noisy readings produce by chance? This is a test of $H_0: \mu = 50$ against $H_1: \mu \neq 50$, where $\mu$ is the mean of the balance's readings.

Chapter 8 gave a recipe for such a question: standardize the estimator, compare it with a Gaussian quantile, and reject when it is too far out. The recipe needs two things we do not have here. It needs the standard deviation $\sigma$ of one reading, and nobody wrote it on the balance. And it needs the central limit theorem, which promises a Gaussian only *as $n \to \infty$*. With eight readings, "asymptotically" is a promise nobody can cash. If we simply estimate $\sigma$ and use $1.96$ anyway, how wrong is the level of the test? Section 9.4 will show that with eight observations the "5%" test actually rejects a true null about 9% of the time.

This chapter, which follows the second half of the hypothesis-testing chapter of the 18.650 slides (Rigollet, Fall 2016), builds the tools that fix this and then generalizes them in two directions:

- For **Gaussian** data, three distributions (chi-square, Student's $t$ and Fisher's $F$) and one theorem (Cochran's) give tests whose level is *exactly* $\alpha$ for every sample size. This is Student's test, and its two-sample versions.
- For **any** regular parametric model, the asymptotic normality of the maximum likelihood estimator (Chapter 6) gives three general-purpose asymptotic tests: Wald's test, the likelihood ratio test, and tests of *implicit* hypotheses $g(\theta) = 0$ via the delta method. All three end with the same chi-square table.

Throughout, the notation of Chapter 8 is in force. A **test** is a statistic $\psi \in \{0, 1\}$ computed from the data, with $\psi = 1$ meaning "reject $H_0$". Its **level** is (a bound on) the probability of rejecting when $H_0$ is true; its **asymptotic level** is the limit of that probability as $n \to \infty$. For a distribution $D$ on the real line we write $q_\alpha(D)$ for its $(1 - \alpha)$-quantile, the number with probability $\alpha$ to its *right*. This is the course's convention: statisticians care about right tails, so the subscript records the tail area, not the area to the left. For the standard Gaussian, $q_{0.025}(\mathcal{N}(0,1)) = 1.96$, the familiar $q_{\alpha/2}$ of Chapter 4.

## 9.2 The chi-square distribution

### Why a new distribution is needed

Every test so far rested on a single standardized number that is approximately $\mathcal{N}(0, 1)$. Two new situations break that pattern. First, when the parameter is a vector, "how far is $\hat\theta$ from $\theta_0$" is a question about the length of a vector, and lengths are computed by summing squares. Second, the sample variance is itself a sum of squares. Both lead to the distribution of a sum of squared standard Gaussians, and it is common enough to deserve its own name.

> **Definition 9.1 (chi-square distribution)**
>
> For a positive integer $d$, the **chi-square distribution with $d$ degrees of freedom**, written $\chi^2_d$ (pronounced "kai-squared"), is the distribution of $Z_1^2 + Z_2^2 + \cdots + Z_d^2$, where $Z_1, \ldots, Z_d$ are i.i.d. $\mathcal{N}(0, 1)$.

In vector language: if $\mathbf{Z} \sim \mathcal{N}_d(0, I_d)$ is a standard Gaussian vector in $\mathbb{R}^d$ (mean zero, identity covariance), then its coordinates are independent standard Gaussians and its squared Euclidean length $\|\mathbf{Z}\|_2^2 = \mathbf{Z}^\top\mathbf{Z} = \sum_j Z_j^2$ is $\chi^2_d$. A good mental picture, used in lecture, is a dart thrown at a $d$-dimensional board with independent Gaussian errors in every direction; $\chi^2_d$ is the law of the squared distance from the bull's-eye.

### Mean, variance, density

> **Proposition 9.2 (basic facts about $\chi^2_d$)**
>
> Let $V \sim \chi^2_d$. Then (a) $\mathbb{E}[V] = d$ and $\mathrm{Var}(V) = 2d$. (b) If $V_1 \sim \chi^2_{d_1}$ and $V_2 \sim \chi^2_{d_2}$ are independent, then $V_1 + V_2 \sim \chi^2_{d_1 + d_2}$. (c) $V$ has density $f_d(x) = \dfrac{x^{d/2 - 1}e^{-x/2}}{2^{d/2}\,\Gamma(d/2)}$ for $x > 0$. (d) In particular $\chi^2_2$ is the exponential distribution with parameter $1/2$: $\mathbb{P}(V > x) = e^{-x/2}$ for $x \ge 0$.

**Proof.** (a) Write $V = \sum_{j=1}^d Z_j^2$. For one standard Gaussian, $\mathbb{E}[Z^2] = \mathrm{Var}(Z) = 1$, so $\mathbb{E}[V] = d$ by linearity. For the variance we need the fourth moment. With $\varphi(z) = e^{-z^2/2}/\sqrt{2\pi}$ we have $\varphi'(z) = -z\varphi(z)$, so integrating by parts,

$$
\mathbb{E}[Z^4] = \int_{-\infty}^{\infty} z^3 \cdot z\varphi(z)\,dz = \Big[-z^3\varphi(z)\Big]_{-\infty}^{\infty} + \int_{-\infty}^{\infty} 3z^2\varphi(z)\,dz = 0 + 3\,\mathbb{E}[Z^2] = 3 .
$$

Hence $\mathrm{Var}(Z^2) = \mathbb{E}[Z^4] - (\mathbb{E}[Z^2])^2 = 3 - 1 = 2$. The $Z_j^2$ are independent, so their variances add: $\mathrm{Var}(V) = 2d$.

(b) Realize $V_1$ as the sum of squares of $d_1$ independent standard Gaussians and $V_2$ as the sum of squares of $d_2$ further ones, independent of the first group (this is legitimate because only the joint distribution of $(V_1, V_2)$ matters, and independence fixes it). Then $V_1 + V_2$ is a sum of $d_1 + d_2$ independent squared standard Gaussians.

(c) The course states the density without proof. A short derivation: for $d = 1$, $\mathbb{P}(Z^2 \le x) = \mathbb{P}(-\sqrt x \le Z \le \sqrt x) = 2\Phi(\sqrt x) - 1$; differentiating gives $f_1(x) = 2\varphi(\sqrt x)\cdot\frac{1}{2\sqrt x} = \frac{x^{-1/2}e^{-x/2}}{\sqrt{2\pi}}$, which is the formula with $d = 1$ because $\Gamma(1/2) = \sqrt\pi$. The general case follows from (b) by induction, since the density of a sum of independent variables is the convolution of their densities and the convolution of $f_{d_1}$ and $f_{d_2}$ is $f_{d_1 + d_2}$ (a Beta-integral computation we do not reproduce).

(d) With $d = 2$: $\Gamma(1) = 1$, $2^{d/2} = 2$ and $x^{d/2 - 1} = x^0 = 1$, so $f_2(x) = \frac12 e^{-x/2}$, the density $\lambda e^{-\lambda x}$ with $\lambda = 1/2$. Integrating, $\mathbb{P}(V > x) = e^{-x/2}$. ∎

Part (d) is surprising: nothing about "sum of two squared Gaussians" suggests an exponential, yet the lecture makes exactly this remark. It is a convenient check, because the $\chi^2_2$ tail can be computed by hand.

> **Worked example 9.1: chi-square quantiles you can compute**
>
> *Two degrees of freedom.* The $(1 - \alpha)$-quantile of $\chi^2_2$ solves $e^{-q/2} = \alpha$, so $q_\alpha(\chi^2_2) = -2\log\alpha$. For $\alpha = 0.05$: $-2\log 0.05 = 2 \times 2.9957 = 5.9915$. For $\alpha = 0.01$: $-2\log 0.01 = 9.2103$.
>
> *One degree of freedom.* $\chi^2_1$ is the law of $Z^2$, and $Z^2 > q$ exactly when $|Z| > \sqrt q$. So $q_\alpha(\chi^2_1) = \big(q_{\alpha/2}(\mathcal{N}(0,1))\big)^2$. For $\alpha = 0.05$: $1.959964^2 = 3.8415$.
>
> *Sanity check against Proposition 9.2(a).* The mean of $\chi^2_2$ is $\int_0^\infty e^{-x/2}dx = 2 = d$, as it should be (for a non-negative variable, the mean is the integral of the tail).

For other $d$ there is no closed form, and this matters in practice, as the lecture points out. A Gaussian table is "one list of numbers", because any Gaussian can be standardized: subtract the mean, divide by the standard deviation. There is no standardization that turns $\chi^2_7$ into $\chi^2_1$; each number of degrees of freedom needs its own row. Here are the rows we will use.

| $d$ | 1 | 2 | 3 | 4 | 5 | 7 | 10 | 14 | 18 |
|---|---|---|---|---|---|---|---|---|---|
| $q_{0.05}(\chi^2_d)$ | 3.841 | 5.991 | 7.815 | 9.488 | 11.070 | 14.067 | 18.307 | 23.685 | 28.869 |

The figure below draws the densities for $d = 1, 2, 3, 5, 10$, each with its 95% quantile marked. As $d$ grows, the hump moves right (the mean is $d$) and spreads (the standard deviation is $\sqrt{2d}$), so the mass escapes to infinity; that is why a single cut-off cannot serve all $d$. Notice also the shape for $d = 1$: the density is infinite at 0, because a squared Gaussian is very often small.

<!-- visual:f9-1 -->

## 9.3 Cochran's theorem: the sample variance of a Gaussian sample

### The statement the course uses

Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$. We use the course's notation for the two versions of the sample variance:

$$
S_n = \frac1n\sum_{i=1}^n (X_i - \bar X_n)^2 = \frac1n\sum_{i=1}^n X_i^2 - \bar X_n^2, \qquad \tilde S_n = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar X_n)^2 = \frac{n}{n-1}S_n .
$$

Note that $S_n$ is a *variance* (it estimates $\sigma^2$, not $\sigma$); it is the maximum likelihood estimator of $\sigma^2$. The unbiased version $\tilde S_n$ divides by $n - 1$.

> **Theorem 9.3 (Cochran's theorem for a Gaussian sample)**
>
> If $X_1, \ldots, X_n$ are i.i.d. $\mathcal{N}(\mu, \sigma^2)$ with $n \ge 2$, then (a) $\bar X_n$ and $S_n$ are independent, and (b) $\dfrac{nS_n}{\sigma^2} = \dfrac{(n-1)\tilde S_n}{\sigma^2} \sim \chi^2_{n-1}$.

Read (b) slowly. Without the centering, $\frac{1}{\sigma^2}\sum_i (X_i - \mu)^2$ is a sum of $n$ squared standard Gaussians, hence $\chi^2_n$. Replacing the unknown $\mu$ by $\bar X_n$ costs exactly **one** degree of freedom. The lecturer is candid that this is the "fuzzy" part, and that the reason is "orthogonality of subspaces" involving the constant vector. We now make that precise and prove it, because Chapter 3 used part (b) to compute the variance of $\tilde S_n$ and promised the proof here.

### A rotation does not change a standard Gaussian vector

> **Lemma 9.4 (rotation invariance)**
>
> Let $\mathbf{Z} \sim \mathcal{N}_n(0, I_n)$ and let $Q$ be an $n \times n$ orthogonal matrix ($Q^\top Q = I_n$). Then $\mathbf{W} = Q\mathbf{Z}$ is again $\mathcal{N}_n(0, I_n)$: its coordinates $W_1, \ldots, W_n$ are i.i.d. $\mathcal{N}(0, 1)$.

**Proof.** The density of $\mathbf{Z}$ is the product of $n$ standard Gaussian densities,

$$
f_{\mathbf{Z}}(\mathbf{z}) = \prod_{i=1}^n \frac{e^{-z_i^2/2}}{\sqrt{2\pi}} = (2\pi)^{-n/2}\exp\Big(-\tfrac12\|\mathbf{z}\|^2\Big),
$$

which depends on $\mathbf{z}$ only through its length. The map $\mathbf{z} \mapsto Q\mathbf{z}$ is invertible with inverse $\mathbf{w} \mapsto Q^\top\mathbf{w}$, and $|\det Q| = 1$ (because $\det(Q^\top Q) = (\det Q)^2 = 1$). By the change-of-variables formula, $f_{\mathbf{W}}(\mathbf{w}) = f_{\mathbf{Z}}(Q^\top\mathbf{w})\,|\det Q^\top| = (2\pi)^{-n/2}\exp(-\tfrac12\|Q^\top\mathbf{w}\|^2)$. Orthogonal matrices preserve length, $\|Q^\top\mathbf{w}\|^2 = \mathbf{w}^\top QQ^\top\mathbf{w} = \|\mathbf{w}\|^2$ (for a square matrix $Q^\top Q = I$ implies $QQ^\top = I$). So $f_{\mathbf{W}} = f_{\mathbf{Z}}$: same density, same distribution. A density that factors into a product of one-variable densities means independent coordinates. ∎

The analogy: a perfectly round cloud of points looks the same after any rotation. Where it breaks: if the cloud is elongated (covariance not a multiple of $I_n$), rotating it changes which directions are long, and the coordinates after rotation are typically correlated.

### Proof of Cochran's theorem

**Step 1: reduce to standard Gaussians.** Put $Z_i = (X_i - \mu)/\sigma$, i.i.d. $\mathcal{N}(0, 1)$. Then $\bar X_n = \mu + \sigma\bar Z_n$ and $X_i - \bar X_n = \sigma(Z_i - \bar Z_n)$, so $nS_n/\sigma^2 = \sum_i (Z_i - \bar Z_n)^2$. Statement (a) for the $X$'s follows from the same statement for the $Z$'s, since $\bar X_n$ is a function of $\bar Z_n$ and $S_n$ a function of $\sum_i (Z_i - \bar Z_n)^2$. So it is enough to treat $\mu = 0$, $\sigma = 1$. (This is the lecture's remark that the mean "can be removed" while the variance "has to be paid for" by the factor $\sigma^2$.)

**Step 2: choose a rotation whose first coordinate is the mean.** Let $\mathbf{u}_1 = \frac{1}{\sqrt n}(1, 1, \ldots, 1)$, a unit vector along the constant direction. Complete it to an orthonormal basis $\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n$ of $\mathbb{R}^n$ (always possible, for instance by Gram-Schmidt). Let $Q$ be the orthogonal matrix with rows $\mathbf{u}_1^\top, \ldots, \mathbf{u}_n^\top$, and put $\mathbf{W} = Q\mathbf{Z}$. By Lemma 9.4, $W_1, \ldots, W_n$ are i.i.d. $\mathcal{N}(0, 1)$.

**Step 3: read off the mean and the residual sum of squares.** The first coordinate is $W_1 = \mathbf{u}_1^\top\mathbf{Z} = \frac{1}{\sqrt n}\sum_i Z_i = \sqrt n\,\bar Z_n$. Length is preserved, so $\sum_{i=1}^n W_i^2 = \sum_{i=1}^n Z_i^2$. Therefore

$$
\sum_{i=1}^n (Z_i - \bar Z_n)^2 = \sum_{i=1}^n Z_i^2 - n\bar Z_n^2 = \sum_{i=1}^n W_i^2 - W_1^2 = W_2^2 + \cdots + W_n^2 .
$$

(The first equality is the expansion $\sum(Z_i - \bar Z)^2 = \sum Z_i^2 - 2\bar Z\sum Z_i + n\bar Z^2 = \sum Z_i^2 - n\bar Z^2$.)

**Step 4: conclude.** The mean $\bar Z_n = W_1/\sqrt n$ is a function of $W_1$ alone; the residual sum of squares is a function of $(W_2, \ldots, W_n)$ alone. These are independent, which proves (a). And $W_2^2 + \cdots + W_n^2$ is a sum of $n - 1$ independent squared standard Gaussians, which is $\chi^2_{n-1}$ by Definition 9.1, proving (b). ∎

The geometry is worth a picture. The data vector $\mathbf{X} = (X_1, \ldots, X_n)$ splits into two perpendicular pieces: its projection $\bar X_n\mathbf{1}$ onto the constant direction $\mathbf{1} = (1, \ldots, 1)$, and the residual $\mathbf{X} - \bar X_n\mathbf{1}$, which lies in the $(n-1)$-dimensional subspace of vectors whose coordinates sum to zero. "Degrees of freedom" counts the dimension of the subspace in which the residual is free to move: the $n$ residuals $X_i - \bar X_n$ always satisfy one linear constraint, $\sum_i (X_i - \bar X_n) = 0$.

<!-- visual:f9-2 -->

The figure shows the case $n = 3$, with the data vector $(1, 4, 7)$ that the next example uses. The grey plane is $\{x_1 + x_2 + x_3 = 0\}$; the residual vector lies in it, and the projection onto the diagonal line is perpendicular to it. Notice that the rotation of Step 2 is just a choice of axes in which the diagonal is the first axis and the plane is spanned by the other two.

> **Worked example 9.2: Cochran's decomposition for three numbers**
>
> Take $\mathbf{z} = (1, 4, 7)$. Its mean is $4$, the residuals are $(-3, 0, 3)$ (they sum to zero), and the residual sum of squares is $9 + 0 + 9 = 18$.
>
> One orthonormal basis starting with the constant direction is the **Helmert basis**: $\mathbf{u}_1 = \frac{1}{\sqrt3}(1, 1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt2}(1, -1, 0)$, $\mathbf{u}_3 = \frac{1}{\sqrt6}(1, 1, -2)$. Check orthogonality: $\mathbf{u}_1\cdot\mathbf{u}_2 \propto 1 - 1 + 0 = 0$, $\mathbf{u}_1\cdot\mathbf{u}_3 \propto 1 + 1 - 2 = 0$, $\mathbf{u}_2\cdot\mathbf{u}_3 \propto 1 - 1 + 0 = 0$; and each has length 1.
>
> The rotated coordinates are $w_1 = 12/\sqrt3$, $w_2 = (1 - 4)/\sqrt2 = -3/\sqrt2$, $w_3 = (1 + 4 - 14)/\sqrt6 = -9/\sqrt6$. Their squares are $48$, $4.5$ and $13.5$.
>
> *Check Step 3.* $w_1^2 = 48 = 3 \times 4^2 = n\bar z^2$. And $w_2^2 + w_3^2 = 4.5 + 13.5 = 18$, the residual sum of squares. Total: $48 + 18 = 66 = 1 + 16 + 49 = \sum z_i^2$.

### Two consequences

*Unbiasedness and variance of the sample variance.* From (b) and Proposition 9.2(a), $\mathbb{E}[nS_n/\sigma^2] = n - 1$, so $\mathbb{E}[S_n] = \frac{n-1}{n}\sigma^2$ and $\mathbb{E}[\tilde S_n] = \sigma^2$; and $\mathrm{Var}((n-1)\tilde S_n/\sigma^2) = 2(n-1)$, so $\mathrm{Var}(\tilde S_n) = 2\sigma^4/(n-1)$. These are the facts Chapter 3 borrowed (Exercise 3 asks you to redo them).

*A test about the variance.* The lecture observes that $nS_n/\sigma^2$ is a *pivot* (its distribution does not depend on any unknown parameter), so it can be used to test hypotheses about $\sigma^2$, and that such a test is "not asymptotic" because Gaussianity was assumed from the start. To test $H_0: \sigma^2 \le \sigma_0^2$ against $H_1: \sigma^2 > \sigma_0^2$, use $\psi = \mathbb{1}\{nS_n/\sigma_0^2 > q_\alpha(\chi^2_{n-1})\}$. Its level is at most $\alpha$: if $\sigma^2 \le \sigma_0^2$, then $nS_n/\sigma_0^2 \le nS_n/\sigma^2$, so

$$
\mathbb{P}_{\sigma^2}\Big(\frac{nS_n}{\sigma_0^2} > q_\alpha\Big) \le \mathbb{P}_{\sigma^2}\Big(\frac{nS_n}{\sigma^2} > q_\alpha\Big) = \mathbb{P}(\chi^2_{n-1} > q_\alpha) = \alpha ,
$$

with equality at the boundary $\sigma^2 = \sigma_0^2$.

> **Worked example 9.3: is the balance as precise as advertised?**
>
> The balance's manual claims a standard deviation of at most $0.08$ grams per reading. Test $H_0: \sigma \le 0.08$ against $H_1: \sigma > 0.08$ at level 5% with the eight readings of Section 9.1.
>
> *Residuals.* With $\bar X_8 = 50.09$ the residuals are $0.03, -0.11, 0.12, -0.04, 0.08, -0.15, 0.00, 0.07$; they sum to $0$, as they must. Their squares sum to $0.0009 + 0.0121 + 0.0144 + 0.0016 + 0.0064 + 0.0225 + 0 + 0.0049 = 0.0628$. So $nS_n = 0.0628$, $S_n = 0.00785$ and $\tilde S_n = 0.0628/7 = 0.008971$.
>
> *Statistic.* $nS_n/\sigma_0^2 = 0.0628/0.0064 = 9.8125$. The threshold is $q_{0.05}(\chi^2_7) = 14.067$.
>
> *Decision.* $9.81 < 14.07$: do not reject. The p-value is $\mathbb{P}(\chi^2_7 > 9.8125) = 0.199$. The data are perfectly compatible with the advertised precision. (Sanity check: the estimated standard deviation $\sqrt{\tilde S_n} = 0.0947$ is above $0.08$, but with only 7 degrees of freedom a variance estimate easily overshoots by 40%.)

> **Warning: the variance test leans hard on Gaussianity**
>
> The chi-square law of $nS_n/\sigma^2$ uses the Gaussian fourth moment $\mathbb{E}[Z^4] = 3$ in an essential way. For heavy-tailed data the variance of $S_n$ is larger, and the test above rejects a true null much more often than $\alpha$, even for large $n$. Tests about *means* (next sections) are far more forgiving, because the CLT eventually rescues them; tests about variances are not rescued.

### The general form of Cochran's theorem

The course uses only Theorem 9.3, but the proof gives a more general statement for free, and it is the version used later for regression (Chapter 11), where the lecture again calls on Cochran's theorem for independence of chi-squares.

> **Theorem 9.5 (Cochran's theorem, projection form)**
>
> Let $\mathbf{Z} \sim \mathcal{N}_n(0, I_n)$ and let $\mathbb{R}^n = E_1 \oplus E_2 \oplus \cdots \oplus E_k$ be a decomposition into mutually orthogonal subspaces of dimensions $d_1, \ldots, d_k$ (so $d_1 + \cdots + d_k = n$). Let $P_j$ be the orthogonal projection onto $E_j$. Then the vectors $P_1\mathbf{Z}, \ldots, P_k\mathbf{Z}$ are independent, and $\|P_j\mathbf{Z}\|^2 \sim \chi^2_{d_j}$ for each $j$.

**Proof.** Choose an orthonormal basis of $\mathbb{R}^n$ by listing an orthonormal basis of $E_1$, then one of $E_2$, and so on. Let $Q$ have these basis vectors as rows and set $\mathbf{W} = Q\mathbf{Z}$, i.i.d. standard Gaussian by Lemma 9.4. The coordinates of $\mathbf{W}$ split into consecutive blocks of sizes $d_1, \ldots, d_k$, and $P_j\mathbf{Z}$ is the sum of the basis vectors of $E_j$ weighted by the coordinates of block $j$. Different blocks are disjoint sets of independent variables, so the $P_j\mathbf{Z}$ are independent, and $\|P_j\mathbf{Z}\|^2$ is the sum of squares of the $d_j$ coordinates in block $j$, which is $\chi^2_{d_j}$. ∎

Theorem 9.3 is the case $k = 2$, $E_1 = $ the line through $\mathbf{1}$ ($d_1 = 1$), $E_2$ = its orthogonal complement ($d_2 = n - 1$): $P_1\mathbf{Z} = \bar Z_n\mathbf{1}$ and $P_2\mathbf{Z} = \mathbf{Z} - \bar Z_n\mathbf{1}$.

## 9.4 Student's t distribution, and Fisher's F

### Dividing a Gaussian by an estimated standard deviation

Back to the balance. If $\sigma$ were known, $\sqrt n(\bar X_n - \mu)/\sigma$ would be exactly $\mathcal{N}(0, 1)$ for Gaussian data. The lecture's move is to replace $\sigma^2$ by $S_n$ and then *multiply and divide by $\sigma$*, which changes nothing but separates the known from the unknown:

$$
\frac{\sqrt n\,(\bar X_n - \mu)}{\sqrt{S_n}} = \underbrace{\frac{\sqrt n\,(\bar X_n - \mu)}{\sigma}}_{Z \,\sim\, \mathcal{N}(0,1)} \cdot \frac{\sigma}{\sqrt{S_n}} = \frac{Z}{\sqrt{V/n}}, \qquad V = \frac{nS_n}{\sigma^2} \sim \chi^2_{n-1} .
$$

By Cochran's theorem, $Z$ (a function of $\bar X_n$) and $V$ (a function of $S_n$) are independent. So the ratio is a standard Gaussian divided by the square root of an independent chi-square over a constant. That shape is so common it has a name.

> **Definition 9.6 (Student's t distribution)**
>
> For a positive integer $d$, **Student's t distribution with $d$ degrees of freedom**, written $t_d$, is the distribution of $\dfrac{Z}{\sqrt{V/d}}$, where $Z \sim \mathcal{N}(0, 1)$, $V \sim \chi^2_d$, and $Z$ and $V$ are independent.

Our ratio is almost of this form, with one discrepancy the lecture points out: $V$ has $n - 1$ degrees of freedom, but we divided it by $n$, not by $n - 1$. There are two ways to fix it, and they give the same statistic. Either multiply by $\sqrt{(n-1)/n}$, or use the unbiased $\tilde S_n$ from the start:

$$
T_n = \sqrt{n-1}\;\frac{\bar X_n - \mu}{\sqrt{S_n}} = \sqrt n\;\frac{\bar X_n - \mu}{\sqrt{\tilde S_n}} = \frac{Z}{\sqrt{V/(n-1)}} .
$$

(The middle equality uses $\tilde S_n = \frac{n}{n-1}S_n$, so $\sqrt n/\sqrt{\tilde S_n} = \sqrt{n-1}/\sqrt{S_n}$.)

> **Theorem 9.7 (the studentized mean)**
>
> If $X_1, \ldots, X_n$ are i.i.d. $\mathcal{N}(\mu, \sigma^2)$ with $n \ge 2$, then $T_n = \sqrt{n-1}\,(\bar X_n - \mu)/\sqrt{S_n} \sim t_{n-1}$, for every value of $\mu$ and $\sigma^2$.

**Proof.** The display above writes $T_n = Z/\sqrt{V/(n-1)}$ with $Z = \sqrt n(\bar X_n - \mu)/\sigma$ and $V = nS_n/\sigma^2$. Since $\bar X_n \sim \mathcal{N}(\mu, \sigma^2/n)$, $Z \sim \mathcal{N}(0, 1)$. By Theorem 9.3(b), $V \sim \chi^2_{n-1}$, and by Theorem 9.3(a), $Z$ and $V$ are independent (functions of independent variables are independent). This is Definition 9.6 with $d = n - 1$. ∎

The distribution of $T_n$ involves neither $\mu$ nor $\sigma$: it is a pivot, and its quantiles can be tabulated once and for all, one row per $d$. That was the point, as the lecture tells the story. The distribution was published in 1908 by William Sealy Gosset, a chemist at the Guinness brewery in Dublin, who analysed small samples for the brewery and was not allowed to publish under his own name; he signed "Student".

### What $t_d$ looks like

> **Proposition 9.8 (properties of $t_d$)**
>
> Let $T \sim t_d$. (a) $T$ is symmetric: $-T$ has the same distribution as $T$. (b) As $d \to \infty$, $t_d$ converges to $\mathcal{N}(0, 1)$. (c) For $d > 2$, $\mathrm{Var}(T) = \dfrac{d}{d-2} > 1$. (d) $t_d$ has heavier tails than $\mathcal{N}(0, 1)$: $\mathbb{P}(T > x) > \mathbb{P}(Z > x)$ for every $x > 0$, so $q_\alpha(t_d) > q_\alpha(\mathcal{N}(0,1))$ for every $\alpha \in (0, \tfrac12)$.

**Proof.** (a) $(-Z, V)$ has the same joint law as $(Z, V)$, because $-Z \sim \mathcal{N}(0,1)$ and is still independent of $V$; so $-T = (-Z)/\sqrt{V/d}$ has the law of $T$.

(b) Realize $V = \sum_{j=1}^d Z_j^2$. By the law of large numbers, $V/d \to \mathbb{E}[Z_1^2] = 1$ in probability, so $\sqrt{V/d} \to 1$ by continuity, and Slutsky's theorem (Theorem 2.9) gives $Z/\sqrt{V/d} \to Z$ in distribution. This is the lecture's reading of the picture: what kicks in for the $t$ distribution is the *law of large numbers* for the denominator, not a central limit theorem.

(c) By independence, $\mathbb{E}[T^2] = \mathbb{E}[Z^2]\,\mathbb{E}[d/V] = d\,\mathbb{E}[1/V]$, and using the density of Proposition 9.2(c) together with $\Gamma(s + 1) = s\Gamma(s)$,

$$
\mathbb{E}\Big[\frac1V\Big] = \int_0^\infty \frac{x^{d/2 - 2}e^{-x/2}}{2^{d/2}\Gamma(d/2)}\,dx = \frac{2^{d/2 - 1}\,\Gamma(d/2 - 1)}{2^{d/2}\,\Gamma(d/2)} = \frac{1}{2(d/2 - 1)} = \frac{1}{d - 2},
$$

where the integral is finite only for $d > 2$. The mean of $T$ is $0$ by symmetry (for $d \ge 2$), so $\mathrm{Var}(T) = d/(d-2)$.

(d) Intuitively, the random denominator sometimes happens to be small, and then $T$ is large. A proof (supplementary) uses the density $f_d$ of $t_d$ given just below and the Gaussian density $\varphi$. Their ratio is $\rho(t) = f_d(t)/\varphi(t) = C_d\,(1 + t^2/d)^{-(d+1)/2}e^{t^2/2}$, and differentiating its logarithm gives $\frac{d}{dt}\log\rho(t) = -\frac{(d+1)t}{d + t^2} + t = \frac{t(t^2 - 1)}{d + t^2}$. So on $(0, \infty)$ the ratio $\rho$ first decreases (up to $t = 1$) and then increases without bound. At $0$ we have $\rho(0) < 1$: this is the inequality $\Gamma(\frac{d+1}{2}) < \sqrt{d/2}\,\Gamma(\frac d2)$, which follows from the log-convexity of $\Gamma$, since $\Gamma(x + \tfrac12)^2 \le \Gamma(x)\Gamma(x + 1) = x\,\Gamma(x)^2$ for $x > 0$. Hence $\rho$ crosses the level 1 exactly once, at some $c > 1$: $f_d < \varphi$ on $[0, c)$ and $f_d > \varphi$ on $(c, \infty)$. Now $G(x) = \mathbb{P}(T > x) - \mathbb{P}(Z > x)$ satisfies $G(0) = 0$, $G(\infty) = 0$ and $G'(x) = \varphi(x) - f_d(x)$, which is positive on $(0, c)$ and negative on $(c, \infty)$. So $G$ rises and then falls back to $0$, hence $G > 0$ on $(0, \infty)$: $\mathbb{P}(T > x) > \mathbb{P}(Z > x)$ for every $x > 0$. Consequently $q_\alpha(t_d) > q_\alpha(\mathcal{N}(0,1))$ for every $\alpha \in (0, \tfrac12)$. ∎

For reference (supplementary; the course does not use it), the density of $t_d$ is $\frac{\Gamma((d+1)/2)}{\sqrt{d\pi}\,\Gamma(d/2)}\big(1 + \frac{t^2}{d}\big)^{-(d+1)/2}$. For $d = 1$ this is $\frac{1}{\pi(1 + t^2)}$, the Cauchy distribution, which has no mean at all. As the lecturer says, if you find yourself using $t_1$, ask why you are doing statistics with one observation.

| $d$ | 1 | 2 | 3 | 5 | 7 | 9 | 10 | 18 | 19 | 30 | 50 | 100 | $\infty$ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $q_{0.025}(t_d)$ | 12.706 | 4.303 | 3.182 | 2.571 | 2.365 | 2.262 | 2.228 | 2.101 | 2.093 | 2.042 | 2.009 | 1.984 | 1.960 |
| $\mathbb{P}(\lvert T\rvert > 1.96)$ | 0.300 | 0.189 | 0.145 | 0.107 | 0.091 | | 0.078 | | | 0.059 | 0.056 | | 0.050 |

The last row is the answer to the question of Section 9.1. If you studentize with the estimated variance but keep the Gaussian cut-off $1.96$, then with $n = 8$ observations ($d = 7$) a true null is rejected with probability $0.091$, not $0.05$. With $d = 50$ the error is down to $0.056$; this is the lecture's rule of thumb that beyond about 50 observations the $t$ correction hardly matters.

Use the interactive below to see it. The slider sets $d$; the plot overlays the $t_d$ density on the standard Gaussian, shades the two tails beyond $\pm q_{\alpha/2}(t_d)$ (area exactly $\alpha$), and marks $\pm 1.96$. Start at $d = 7$: the readouts show $q_{0.025}(t_7) = 2.365$ and $\mathbb{P}(|T| > 1.96) = 0.091$. Drag $d$ down to 2 and watch the tails fatten and the honest cut-off jump to 4.30; drag it up to 50 and the two curves become hard to tell apart.

<!-- visual:i9-1 -->

### Fisher's F distribution

When several parameters are tested at once with an estimated variance, the Gaussian numerator of $t$ is replaced by a chi-square, and a second named distribution appears. The course introduces it in the regression lectures; we record it here because it completes the family.

> **Definition 9.9 (Fisher's F distribution)**
>
> For positive integers $p$ and $q$, the **F distribution with $(p, q)$ degrees of freedom**, written $F_{p,q}$, is the distribution of $\dfrac{V_1/p}{V_2/q}$, where $V_1 \sim \chi^2_p$ and $V_2 \sim \chi^2_q$ are independent.

Each chi-square is divided by its own degrees of freedom, so numerator and denominator both have mean 1. The link with Student's distribution is immediate, as the lecture remarks: if $T = Z/\sqrt{V/q} \sim t_q$, then $T^2 = (Z^2/1)/(V/q)$ with $Z^2 \sim \chi^2_1$ independent of $V$, so $T^2 \sim F_{1,q}$. In particular $q_\alpha(F_{1,q}) = \big(q_{\alpha/2}(t_q)\big)^2$, the same relation that links $\chi^2_1$ to $\mathcal{N}(0,1)$. Exercise 5 checks it numerically.

## 9.5 Student's test

### Known variance: an exact Gaussian test

Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$ and let $\mu_0$ be a fixed number. We test $H_0: \mu = \mu_0$ against $H_1: \mu \neq \mu_0$. If $\sigma^2$ is known, the slides' first step is the statistic $\sqrt n(\bar X_n - \mu_0)/\sigma$. Under $H_0$ it is *exactly* $\mathcal{N}(0, 1)$, because a sum of independent Gaussians is Gaussian; no central limit theorem is involved. So $\psi_\alpha = \mathbb{1}\{|\sqrt n(\bar X_n - \mu_0)/\sigma| > q_{\alpha/2}\}$ has level exactly $\alpha$ for every $n$, the non-asymptotic counterpart of the tests of Chapter 8.

### Unknown variance: Student's test

When $\sigma^2$ is unknown, replace it by the sample variance and use the studentized statistic evaluated at the null value:

$$
T_n = \sqrt{n-1}\;\frac{\bar X_n - \mu_0}{\sqrt{S_n}} = \sqrt n\;\frac{\bar X_n - \mu_0}{\sqrt{\tilde S_n}} .
$$

> **Proposition 9.10 (Student's test)**
>
> Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$ with $\mu$ and $\sigma^2 > 0$ unknown, $n \ge 2$, and $\alpha \in (0, 1)$.
>
> (a) For $H_0: \mu = \mu_0$ against $H_1: \mu \neq \mu_0$, the test $\psi_\alpha = \mathbb{1}\{|T_n| > q_{\alpha/2}(t_{n-1})\}$ has level exactly $\alpha$.
>
> (b) For $H_0: \mu \le \mu_0$ against $H_1: \mu > \mu_0$, the test $\psi'_\alpha = \mathbb{1}\{T_n > q_\alpha(t_{n-1})\}$ has level $\alpha$: its probability of rejecting is at most $\alpha$ for every $(\mu, \sigma^2)$ with $\mu \le \mu_0$, with equality when $\mu = \mu_0$.
>
> Both statements hold for every sample size: the level is **non-asymptotic**.

**Proof.** (a) Under $H_0$ the true mean is $\mu_0$, so $T_n$ is the statistic of Theorem 9.7 and $T_n \sim t_{n-1}$ whatever $\sigma^2$ is. By symmetry of $t_{n-1}$ (Proposition 9.8(a)), $\mathbb{P}(|T_n| > q) = 2\,\mathbb{P}(T_n > q)$, and with $q = q_{\alpha/2}(t_{n-1})$ this is $2 \cdot \alpha/2 = \alpha$. The $t$ distribution has a continuous distribution function, so "$>$" and "$\ge$" give the same probability.

(b) Fix $(\mu, \sigma^2)$ with $\mu \le \mu_0$, and let $T_n^{(\mu)} = \sqrt{n-1}(\bar X_n - \mu)/\sqrt{S_n}$ be the statistic centred at the *true* mean, which is $t_{n-1}$ by Theorem 9.7. Then

$$
T_n = T_n^{(\mu)} + \sqrt{n-1}\;\frac{\mu - \mu_0}{\sqrt{S_n}} \le T_n^{(\mu)},
$$

because the added term is $\le 0$. So the event $\{T_n > q_\alpha\}$ is contained in $\{T_n^{(\mu)} > q_\alpha\}$, and $\mathbb{P}_{\mu,\sigma^2}(T_n > q_\alpha) \le \mathbb{P}(t_{n-1} > q_\alpha) = \alpha$. When $\mu = \mu_0$ the added term vanishes and the inequality is an equality. ∎

The proof of (b) is the standard argument for a one-sided composite null, met in Chapter 8: the hardest point of $H_0$ to tell apart from $H_1$ is the boundary $\mu = \mu_0$, so calibrating there protects all of $H_0$. Problem Set 6 asks for the mirror image, $H_0: \mu > 0$ against $H_1: \mu \le 0$; that is Exercise 7.

The p-value of Student's two-sided test is $\mathbb{P}(|t_{n-1}| > |T_n^{\text{obs}}|) = 2\,\mathbb{P}(t_{n-1} > |T_n^{\text{obs}}|)$, the smallest level at which the observed data would lead to rejection.

> **Worked example 9.4: is the balance drifting?**
>
> Return to the eight readings of Section 9.1 and test $H_0: \mu = 50$ against $H_1: \mu \neq 50$ at level 5%.
>
> *Ingredients* (from Worked example 9.3): $n = 8$, $\bar X_8 = 50.09$, $S_n = 0.00785$, $\tilde S_n = 0.008971$, $\sqrt{\tilde S_n} = 0.09472$.
>
> *Statistic.* $T_8 = \sqrt 8 \times 0.09/0.09472 = 2.8284 \times 0.9502 = 2.688$. Equivalently $\sqrt7 \times 0.09/\sqrt{0.00785} = 2.6458 \times 0.09/0.08860 = 2.688$.
>
> *Threshold.* $q_{0.025}(t_7) = 2.365$.
>
> *Decision.* $|T_8| = 2.688 > 2.365$: reject $H_0$ at level 5%. The p-value is $2\,\mathbb{P}(t_7 > 2.688) = 0.031$. The balance appears to read high and should be recalibrated.
>
> *What the Gaussian table would have said.* Comparing $2.688$ with $\mathcal{N}(0,1)$ gives a p-value of $0.0072$, more than four times smaller. The heavier tails of $t_7$ account for the uncertainty in $\sqrt{\tilde S_n}$; ignoring them overstates the evidence.

### Confidence intervals from the same pivot

Because $\sqrt n(\bar X_n - \mu)/\sqrt{\tilde S_n} \sim t_{n-1}$ for the true $\mu$, solving $|\sqrt n(\bar X_n - \mu)/\sqrt{\tilde S_n}| \le q_{\alpha/2}(t_{n-1})$ for $\mu$ gives the exact $(1 - \alpha)$ confidence interval

$$
\Big[\,\bar X_n - q_{\alpha/2}(t_{n-1})\sqrt{\tilde S_n/n},\;\; \bar X_n + q_{\alpha/2}(t_{n-1})\sqrt{\tilde S_n/n}\,\Big].
$$

For the balance: $50.09 \pm 2.365 \times 0.09472/\sqrt 8 = 50.09 \pm 0.0792$, that is $[50.011, 50.169]$. The value $50$ lies outside, which is exactly the statement that Student's test rejects $\mu = 50$ at level 5%. This is the test-interval duality of Chapter 8 (also the theme of Problem Set 5, Problem 1, which builds a test from a confidence interval; see Exercise 11): a two-sided test of level $\alpha$ rejects $\mu_0$ precisely when $\mu_0$ falls outside the $(1 - \alpha)$ interval built from the same pivot.

### The advantage, and the price

The slides list one advantage and one drawback, and both deserve emphasis.

**Advantage: non-asymptotic.** Student's test can be run on small samples. Its level is exactly $\alpha$ for $n = 8$, which no CLT-based test can promise. The lecture also notes why statistical software reports "t tests" even with 500 observations: for large $n$, $t_{n-1}$ and $\mathcal{N}(0,1)$ are nearly identical (Proposition 9.8(b)), so nothing is lost by using the $t$ quantile, and something is gained if $n$ happens to be small.

**Drawback: it relies on the assumption that the sample is Gaussian.** In the lecturer's words, the $t$ test does not "get rid of" asymptotic normality; it *assumes it is built in*. Both halves of Cochran's theorem (independence of $\bar X_n$ and $S_n$, and the chi-square law) are special to Gaussian samples.

What happens when the assumption fails? Two regimes:

- **Large $n$.** If the $X_i$ are i.i.d. with any distribution having finite variance $\sigma^2$, the CLT gives $\sqrt n(\bar X_n - \mu_0)/\sigma \to \mathcal{N}(0,1)$ under $H_0$, the LLN gives $\tilde S_n \to \sigma^2$, and Slutsky's theorem gives $T_n \to \mathcal{N}(0,1)$. Since $q_{\alpha/2}(t_{n-1}) \to q_{\alpha/2}$, Student's test has *asymptotic* level $\alpha$. It degrades gracefully into the test of Chapter 8.
- **Small $n$.** No such rescue exists. With 15 skewed observations the level can be noticeably different from $\alpha$, and nothing in the procedure warns you.

So with a small sample you must *check* Gaussianity, and the lecture flags an unusual feature of that check. The natural null hypothesis is "the data are Gaussian", and for once you *hope not to reject* $H_0$. Tests of this kind (goodness-of-fit tests, including the Kolmogorov-Lilliefors test for Gaussianity) are the subject of Chapter 10.

## 9.6 Comparing two means

### The problem

Problem Set 5 describes an engineer with two instruments that measure the intensity of the same electromagnetic wave. If the instruments are calibrated identically, their measurements have the same expectation, though perhaps not the same variance (one instrument may be more precise). The engineer takes $n_1$ measurements with the first and $n_2$ with the second; the sample sizes may differ because one instrument is slower or more expensive. Is there a systematic difference between them? The same question arises whenever two groups are compared: two suppliers, two teaching methods, a treatment and a control.

Formally: $X_1, \ldots, X_n$ have common mean $\mu_X$, $Y_1, \ldots, Y_m$ have common mean $\mu_Y$, all $n + m$ variables are independent, and we test $H_0: \mu_X = \mu_Y$ against $H_1: \mu_X \neq \mu_Y$. The natural statistic is the difference of sample means $\bar X_n - \bar Y_m$, which estimates $\mu_X - \mu_Y$ and has variance

$$
\mathrm{Var}(\bar X_n - \bar Y_m) = \mathrm{Var}(\bar X_n) + \mathrm{Var}(\bar Y_m) = \frac{\sigma_X^2}{n} + \frac{\sigma_Y^2}{m},
$$

where independence of the two samples lets the variances add (the covariance term is zero). Everything that follows is a way to standardize this difference.

### The large-sample case

The slides start with known variances, which can be taken equal to 1 by rescaling. Then:

> **Proposition 9.11 (two-sample test, large samples)**
>
> Suppose the $X_i$ and $Y_j$ are independent, with means $\mu_X$, $\mu_Y$ and all variances equal to 1, and let $n, m \to \infty$. Then
>
> $\displaystyle \frac{(\bar X_n - \bar Y_m) - (\mu_X - \mu_Y)}{\sqrt{1/n + 1/m}} \xrightarrow{(d)} \mathcal{N}(0, 1),$
>
> so under $H_0$ the test $\psi_\alpha = \mathbb{1}\big\{|\bar X_n - \bar Y_m| > q_{\alpha/2}\sqrt{1/n + 1/m}\big\}$ has asymptotic level $\alpha$.

**Proof.** Write $A_n = \sqrt n(\bar X_n - \mu_X)$ and $B_m = \sqrt m(\bar Y_m - \mu_Y)$. By the CLT each converges to $\mathcal{N}(0,1)$, and since they are built from independent samples they converge *jointly* to a pair of independent standard Gaussians $(A, B)$. Now

$$
\frac{(\bar X_n - \bar Y_m) - (\mu_X - \mu_Y)}{\sqrt{1/n + 1/m}} = \frac{A_n/\sqrt n - B_m/\sqrt m}{\sqrt{1/n + 1/m}} = a_{n,m}A_n - b_{n,m}B_m,
$$

with $a_{n,m} = \frac{1/\sqrt n}{\sqrt{1/n + 1/m}}$ and $b_{n,m} = \frac{1/\sqrt m}{\sqrt{1/n + 1/m}}$. These weights satisfy $a^2 + b^2 = 1$. If $n/m \to \gamma \in [0, \infty]$, they converge to $a = 1/\sqrt{1 + \gamma}$ and $b = \sqrt{\gamma/(1 + \gamma)}$ (read as $0$ and $1$ when $\gamma = \infty$), and the continuous mapping theorem gives convergence to $aA - bB \sim \mathcal{N}(0, a^2 + b^2) = \mathcal{N}(0, 1)$. If $n/m$ has no limit, apply the same argument along subsequences on which it does: every subsequence has a further subsequence converging to $\mathcal{N}(0, 1)$, which is enough. ∎

The slides write the same statistic as $\sqrt n(\bar X_n - \bar Y_m)/\sqrt{1 + n/m}$, which is the same number because $\sqrt{1/n + 1/m} = \sqrt{(1 + n/m)/n}$. (The slide labels the limiting ratio $\gamma$ as the limit of $m/n$ and prints $1 + m/n$ under the square root; the direct variance computation above shows that the factor multiplying $\sqrt n$ must be $1 + n/m$. Writing the statistic with $1/n + 1/m$ avoids the question.)

With *unknown* variances and large samples nothing essential changes: replace $1/n + 1/m$ by $S_X/n + S_Y/m$, with $S_X$ and $S_Y$ the two sample variances. They converge in probability to $\sigma_X^2$ and $\sigma_Y^2$, so by the same argument and Slutsky's theorem $(\bar X_n - \bar Y_m)/\sqrt{S_X/n + S_Y/m} \to \mathcal{N}(0,1)$ under $H_0$, for any distributions with finite variances.

### Gaussian samples with a common unknown variance: the pooled t test

For small samples we need Gaussianity, and then Cochran's theorem gives an exact test. Assume, as in Problem Set 5, $X_1, \ldots, X_{n_1}$ i.i.d. $\mathcal{N}(\mu_1, \sigma_1^2)$ and $Y_1, \ldots, Y_{n_2}$ i.i.d. $\mathcal{N}(\mu_2, \sigma_2^2)$, independent samples. The maximum likelihood estimators in each sample are $\hat\mu_1 = \bar X_{n_1}$, $\hat\sigma_1^2 = \frac{1}{n_1}\sum_i (X_i - \bar X_{n_1})^2$, and likewise $\hat\mu_2$, $\hat\sigma_2^2$ (Chapter 5).

> **Theorem 9.12 (pooled two-sample t statistic)**
>
> In this model, suppose $\sigma_1^2 = \sigma_2^2 = \sigma^2$ (unknown). Let $\Delta = \hat\mu_1 - \hat\mu_2$ and define the pooled variance estimator
>
> $\displaystyle \hat\sigma_p^2 = \frac{n_1\hat\sigma_1^2 + n_2\hat\sigma_2^2}{n_1 + n_2 - 2}.$
>
> Then $\displaystyle T = \frac{\Delta - (\mu_1 - \mu_2)}{\sqrt{\hat\sigma_p^2\,(1/n_1 + 1/n_2)}} \sim t_{n_1 + n_2 - 2}.$ Consequently, $\psi_\alpha = \mathbb{1}\{|\Delta| > q_{\alpha/2}(t_{n_1+n_2-2})\sqrt{\hat\sigma_p^2(1/n_1 + 1/n_2)}\}$ is a test of $H_0: \mu_1 = \mu_2$ with non-asymptotic level $\alpha$.

**Proof.** We follow the steps of Problem Set 5, Problem 2.

*Distribution of $\Delta$.* $\hat\mu_1 \sim \mathcal{N}(\mu_1, \sigma^2/n_1)$ and $\hat\mu_2 \sim \mathcal{N}(\mu_2, \sigma^2/n_2)$ are independent, so $\Delta \sim \mathcal{N}(\mu_1 - \mu_2, \sigma^2(1/n_1 + 1/n_2))$, and $Z = (\Delta - (\mu_1 - \mu_2))/\sqrt{\sigma^2(1/n_1 + 1/n_2)} \sim \mathcal{N}(0, 1)$.

*Distribution of the variance estimators.* By Cochran's theorem in each sample, $n_1\hat\sigma_1^2/\sigma^2 \sim \chi^2_{n_1 - 1}$ and $n_2\hat\sigma_2^2/\sigma^2 \sim \chi^2_{n_2 - 1}$. They are independent (different samples), so by Proposition 9.2(b) their sum $V = (n_1\hat\sigma_1^2 + n_2\hat\sigma_2^2)/\sigma^2 \sim \chi^2_{n_1 + n_2 - 2}$.

*Independence of $Z$ and $V$.* Within the first sample, $\hat\mu_1$ is independent of $\hat\sigma_1^2$ (Cochran); within the second, $\hat\mu_2$ is independent of $\hat\sigma_2^2$; and the samples are independent. So the four quantities $\hat\mu_1, \hat\sigma_1^2, \hat\mu_2, \hat\sigma_2^2$ are mutually independent, and $Z$ (a function of the means) is independent of $V$ (a function of the variances).

*Assemble.* $\hat\sigma_p^2 = \sigma^2 V/(n_1 + n_2 - 2)$, so

$$
T = \frac{\Delta - (\mu_1 - \mu_2)}{\sqrt{\sigma^2(1/n_1 + 1/n_2)}}\cdot\sqrt{\frac{\sigma^2}{\hat\sigma_p^2}} = \frac{Z}{\sqrt{V/(n_1 + n_2 - 2)}} \sim t_{n_1 + n_2 - 2}.
$$

Under $H_0$, $\mu_1 - \mu_2 = 0$, and the level statement follows as in Proposition 9.10(a). ∎

The degrees of freedom count is Cochran's rule again: $n_1 + n_2$ observations, minus one degree of freedom for each estimated mean. Note that $\hat\sigma_p^2$ is the same as $\frac{(n_1 - 1)\tilde S_1 + (n_2 - 1)\tilde S_2}{n_1 + n_2 - 2}$ in terms of the unbiased variances: both numerators are the total residual sum of squares. Exercise 8 applies the theorem to the engineer's data from Problem Set 5.

### Unequal unknown variances: Welch's approximation

If $\sigma_X^2 \neq \sigma_Y^2$, no exact pivot of this kind is known for Gaussian samples; this is the classical *Behrens-Fisher problem* (the name is standard, though the course does not use it). The slides give the widely used approximation. With unbiased variances $\tilde S_X$, $\tilde S_Y$:

$$
\frac{\bar X_n - \bar Y_m}{\sqrt{\tilde S_X/n + \tilde S_Y/m}} \;\approx\; t_N \quad\text{under } H_0, \qquad N = \frac{\big(\tilde S_X/n + \tilde S_Y/m\big)^2}{\dfrac{\tilde S_X^2}{n^2(n-1)} + \dfrac{\tilde S_Y^2}{m^2(m-1)}} .
$$

The symbol $\approx$ is honest: this is an approximation, not a theorem, and $N$ is usually not an integer (software uses the $t$ distribution with fractional degrees of freedom; by hand, rounding $N$ down is conservative).

*Where $N$ comes from* (supplementary). The squared standard error $\hat V = \tilde S_X/n + \tilde S_Y/m$ is a sum of two independent scaled chi-squares, which is not exactly a scaled chi-square. Satterthwaite's idea is to pretend it is one, $\hat V \approx c\,\chi^2_N/N$, and choose $N$ so that the first two moments match. A scaled $c\chi^2_N/N$ has mean $c$ and variance $2c^2/N$, so $N = 2(\mathbb{E}\hat V)^2/\mathrm{Var}(\hat V)$. By Cochran, $\mathrm{Var}(\tilde S_X) = 2\sigma_X^4/(n - 1)$, so $\mathrm{Var}(\hat V) = \frac{2\sigma_X^4}{n^2(n-1)} + \frac{2\sigma_Y^4}{m^2(m-1)}$ and $\mathbb{E}\hat V = \sigma_X^2/n + \sigma_Y^2/m$. Substituting gives $N$ with the true variances; plugging in the estimates gives the slide's formula. One can also show $\min(n, m) - 1 \le N \le n + m - 2$, so using $\min(n, m) - 1$ degrees of freedom is always a safe, conservative shortcut.

> **Worked example 9.5: two battery suppliers, pooled versus Welch**
>
> A buyer tests battery lifetimes (hours) from two suppliers, assumed Gaussian: supplier A, $n = 12$ batteries, $\bar X = 41.7$, $\tilde S_X = 6.25$; supplier B, $m = 9$ batteries, $\bar Y = 38.9$, $\tilde S_Y = 12.96$. Test equality of means at level 5%.
>
> *Pooled test (assumes equal variances).* $\hat\sigma_p^2 = (11 \times 6.25 + 8 \times 12.96)/19 = (68.75 + 103.68)/19 = 9.0753$. Standard error $\sqrt{9.0753\,(1/12 + 1/9)} = \sqrt{9.0753 \times 0.19444} = 1.3284$. $T = 2.8/1.3284 = 2.108$ against $q_{0.025}(t_{19}) = 2.093$: **reject**, p-value $0.049$.
>
> *Welch test.* $\tilde S_X/n = 0.52083$ and $\tilde S_Y/m = 1.44$, so the standard error is $\sqrt{1.96083} = 1.4003$ and $T = 2.8/1.4003 = 2.000$. Degrees of freedom: $N = 1.96083^2/(0.52083^2/11 + 1.44^2/8) = 3.8449/(0.02466 + 0.2592) = 13.54$, with $q_{0.025}(t_{13.54}) = 2.152$: **do not reject**, p-value $0.066$. The conservative shortcut with $\min(n, m) - 1 = 8$ degrees of freedom ($q = 2.306$) agrees.
>
> *Why they disagree.* The smaller sample (B) has the larger variance. Pooling averages the two variances with weights 11 and 8, which gives the noisy supplier too little influence on the standard error: $1.328$ instead of $1.400$. The pooled test is then overconfident. The sample variances differ by a factor of about two, which does not by itself prove the true variances differ, but it is enough to make the equal-variance assumption the weakest link of the analysis.

The lesson generalizes (beyond the course, but standard practice): unless there is a physical reason to believe the variances are equal, Welch's version is the safer default. When the sample sizes are equal, the two statistics coincide exactly ($\hat\sigma_p^2(2/n) = (\tilde S_X + \tilde S_Y)/n$) and only the degrees of freedom differ.

> **Warning: paired data are not two samples**
>
> Beyond the course: if the engineer had measured the *same* waves with both instruments, the two measurements of a wave would be dependent and the variance formula $\sigma_X^2/n + \sigma_Y^2/m$ would be wrong. The right analysis then takes the differences $D_i = X_i - Y_i$ and applies the one-sample Student test of Section 9.5 to them.

## 9.7 Wald's test

### From one Gaussian model to any regular model

Student's test is exact but tied to Gaussian data and to a single mean. What if the data are Poisson counts, or the hypothesis concerns several parameters at once? The lecture's answer is to go back to the one general fact we have about estimation in parametric models, the asymptotic normality of the maximum likelihood estimator, and to build a test statistic from it that is *pivotal* in the limit.

Consider an i.i.d. sample from a model $(E, (\mathbb{P}_\theta)_{\theta \in \Theta})$ with $\Theta \subseteq \mathbb{R}^d$, $d \ge 1$, a fixed and given $\theta_0 \in \Theta$, and the hypotheses

$$
H_0: \theta = \theta_0 \qquad\text{against}\qquad H_1: \theta \neq \theta_0 .
$$

Let $\hat\theta_n = \hat\theta_n^{MLE}$ be the maximum likelihood estimator and assume the technical conditions of Theorem 6.9. The lecturer's advice for any exercise on tests applies here: *start by asking what the distribution of your statistic is under $H_0$*. Under $H_0$ the true parameter is $\theta_0$, so Theorem 6.9 says

$$
\sqrt n\,(\hat\theta_n - \theta_0) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_d\big(0, I(\theta_0)^{-1}\big) \qquad\text{under } \mathbb{P}_{\theta_0}.
$$

The limit still depends on $\theta_0$ through the covariance matrix. To get a pivot we must turn the covariance into the identity.

### Matrix square roots

In one dimension, if $Y \sim \mathcal{N}(0, \sigma^2)$ we divide by $\sigma$, that is multiply by $(\sigma^2)^{-1/2}$. For a $d \times d$ covariance matrix $\Sigma$ that is symmetric and positive definite, the spectral theorem writes $\Sigma = U\Lambda U^\top$ with $U$ orthogonal and $\Lambda = \mathrm{diag}(\lambda_1, \ldots, \lambda_d)$, all $\lambda_j > 0$. Define $\Sigma^{1/2} = U\Lambda^{1/2}U^\top$ and $\Sigma^{-1/2} = U\Lambda^{-1/2}U^\top$, taking square roots of the eigenvalues. These are symmetric, $\Sigma^{1/2}\Sigma^{1/2} = \Sigma$, and $\Sigma^{-1/2}\Sigma\,\Sigma^{-1/2} = U\Lambda^{-1/2}\Lambda\Lambda^{-1/2}U^\top = I_d$: in the lecture's words, the exponents $-\frac12 + 1 - \frac12$ collapse to $0$. Since $A\mathbf{Y} \sim \mathcal{N}_d(0, A\Sigma A^\top)$ whenever $\mathbf{Y} \sim \mathcal{N}_d(0, \Sigma)$,

$$
\mathbf{Y} \sim \mathcal{N}_d(0, \Sigma) \quad\Longrightarrow\quad \Sigma^{-1/2}\mathbf{Y} \sim \mathcal{N}_d(0, I_d).
$$

With $\Sigma = I(\theta_0)^{-1}$ we have $\Sigma^{-1/2} = I(\theta_0)^{1/2}$, which is why the Fisher information itself, not its inverse, appears in front of $\hat\theta_n - \theta_0$. (The lecture's mnemonic: information is "one over a variance".)

> **Theorem 9.13 (Wald's test)**
>
> Under the conditions above, assume moreover that $\theta \mapsto I(\theta)$ is continuous at $\theta_0$. If $H_0$ is true, then
>
> $\displaystyle \sqrt n\, I(\hat\theta_n)^{1/2}\big(\hat\theta_n - \theta_0\big) \xrightarrow{(d)} \mathcal{N}_d(0, I_d) \quad\text{and}\quad T_n = n\,\big(\hat\theta_n - \theta_0\big)^\top I(\hat\theta_n)\,\big(\hat\theta_n - \theta_0\big) \xrightarrow{(d)} \chi^2_d .$
>
> Hence **Wald's test** $\psi = \mathbb{1}\{T_n > q_\alpha(\chi^2_d)\}$ has asymptotic level $\alpha \in (0, 1)$.

**Proof.** By consistency, $\hat\theta_n \to \theta_0$ in probability. The map $\theta \mapsto I(\theta)^{1/2}$ is continuous at $\theta_0$ (continuity of $I$, and continuity of the matrix square root on positive definite matrices), so $I(\hat\theta_n)^{1/2} \to I(\theta_0)^{1/2}$ in probability by the continuous mapping theorem. Slutsky's theorem (in its vector form: a random matrix converging in probability to a constant matrix, times a random vector converging in distribution) gives

$$
\sqrt n\,I(\hat\theta_n)^{1/2}(\hat\theta_n - \theta_0) \xrightarrow{(d)} I(\theta_0)^{1/2}\,\mathbf{Y}, \qquad \mathbf{Y} \sim \mathcal{N}_d\big(0, I(\theta_0)^{-1}\big),
$$

and $I(\theta_0)^{1/2}\mathbf{Y} \sim \mathcal{N}_d(0, I_d)$ by the matrix square root computation. For the second claim, apply the continuous map $\mathbf{x} \mapsto \|\mathbf{x}\|^2$:

$$
\big\|\sqrt n\,I(\hat\theta_n)^{1/2}(\hat\theta_n - \theta_0)\big\|^2 = n\,(\hat\theta_n - \theta_0)^\top I(\hat\theta_n)^{1/2}I(\hat\theta_n)^{1/2}(\hat\theta_n - \theta_0) = T_n ,
$$

so $T_n$ converges in distribution to $\|\mathbf{Z}\|^2$ with $\mathbf{Z} \sim \mathcal{N}_d(0, I_d)$, which is $\chi^2_d$ (Definition 9.1). Finally, since $\chi^2_d$ has a continuous distribution function, $\mathbb{P}_{\theta_0}(T_n > q_\alpha(\chi^2_d)) \to \mathbb{P}(\chi^2_d > q_\alpha(\chi^2_d)) = \alpha$. ∎

### Three remarks from the lecture

**Plug in $\hat\theta_n$ or $\theta_0$?** The slides use $I(\hat\theta_n)$; at the board the lecturer used $I(\theta_0)$, and then pointed out the discrepancy himself. Both are legitimate: under $H_0$ both matrices converge to $I(\theta_0)$, and Slutsky's theorem does not care which. It is the same choice as Chapter 8's choice between $\sqrt{\bar X_n(1 - \bar X_n)}$ and $\sqrt{0.5 \times 0.5}$ in a test of $p = 0.5$. Using $\theta_0$ is perhaps slightly more faithful to $H_0$, but it does not extend to nulls containing more than one point, where there is no single $\theta_0$ to plug in. (The version with $I(\theta_0)$ is close to the *score test*, which is built from the derivative of the log-likelihood at $\theta_0$; in the Bernoulli and Poisson models the two coincide exactly, in general they are different statistics that are asymptotically equivalent. The name is not used in the course.)

**Other alternatives.** The slides add that Wald's test is also valid when $H_1$ has the form $\theta > \theta_0$, $\theta < \theta_0$, or $\theta = \theta_1$. For a one-dimensional parameter and $H_1: \theta > \theta_0$, the natural version uses the signed root, rejecting when $\sqrt{n I(\hat\theta_n)}\,(\hat\theta_n - \theta_0) > q_\alpha(\mathcal{N}(0,1))$; for a composite null $\theta \le \theta_0$, calibrate at the boundary value $\theta_0$ that is "least favourable", as in Proposition 9.10(b).

**The test is a weighted distance.** Suppose you knew no statistics and were asked whether $\hat\theta_n = (1.2, 0.9, 2.1)$ is far from $\theta_0 = (1, 1, 2)$; this is the lecture's illustration. You would probably compute the plain squared distance $0.2^2 + 0.1^2 + 0.1^2$. Wald's test says this is the wrong yardstick. Writing $\boldsymbol\delta = \hat\theta_n - \theta_0$, the statistic is $n\sum_{j,k}\delta_j\,I_{jk}(\hat\theta_n)\,\delta_k$: if $I$ is diagonal this is a weighted sum of squares, with large weight on directions in which the data carry a lot of information (small variance); if $I$ is not diagonal, cross-terms appear and the natural directions are the eigenvectors of $I$, which need not be aligned with the coordinate axes. In the lecturer's phrase, the Fisher information "places your problem into the right geometry", one in which balls become ellipses.

The figure makes this concrete for $d = 2$, $n = 50$, $I(\hat\theta_n) = \begin{bmatrix} 2 & 0.9\\ 0.9 & 1\end{bmatrix}$ and $\hat\theta_n = (1.2, 0.9)$. The shaded ellipse is the set of null values $\theta_0$ that Wald's test does *not* reject at level 5%, namely $\{\theta_0 : 50\,(\hat\theta_n - \theta_0)^\top I\,(\hat\theta_n - \theta_0) \le 5.991\}$. The eigenvalues of $I$ are $2.530$ and $0.470$, so the semi-axes are $\sqrt{5.991/(50 \times 2.530)} = 0.218$ along the eigenvector $(0.862, 0.507)$ and $\sqrt{5.991/(50 \times 0.470)} = 0.505$ along $(0.507, -0.862)$. Look at the two marked points. $P_1 = (1.46, 1.05)$ is only $0.300$ from $\hat\theta_n$ but lies in a high-information direction: $T_n = 11.40$, rejected. $P_2 = (1.40, 0.55)$ is farther, $0.403$, but lies along the low-information direction: $T_n = 3.82$, not rejected. A circle would have treated them the other way round.

<!-- visual:f9-3 -->

> **Worked example 9.6: support tickets, a one-parameter Wald test**
>
> A help desk models the number of tickets arriving per hour as Poisson with mean $\lambda$. The staffing plan assumed $\lambda_0 = 4$. Over $n = 50$ hours the average was $\bar X_n = 4.62$. Test $H_0: \lambda = 4$ against $H_1: \lambda \neq 4$ at level 5%.
>
> *Ingredients.* For the Poisson model the MLE is $\hat\lambda = \bar X_n$ and the Fisher information is $I(\lambda) = 1/\lambda$ (Chapter 6). With $d = 1$ the threshold is $q_{0.05}(\chi^2_1) = 3.841$.
>
> *Wald statistic with $I(\hat\lambda)$.* $T_n = n(\bar X_n - \lambda_0)^2/\bar X_n = 50 \times 0.3844/4.62 = 4.160 > 3.841$: reject. p-value $\mathbb{P}(\chi^2_1 > 4.160) = 0.041$.
>
> *With $I(\lambda_0)$ instead.* $50 \times 0.3844/4 = 4.805$, p-value $0.028$. Same decision; the two versions differ by the factor $\bar X_n/\lambda_0 = 1.155$, which tends to 1 under $H_0$.
>
> *Sanity check of the equivalence with a z-test.* $\sqrt{4.160} = 2.040 > 1.960$: for $d = 1$, Wald's test is exactly the two-sided Gaussian test $|\sqrt{n I(\hat\lambda)}(\hat\lambda - \lambda_0)| > q_{\alpha/2}$, because $\chi^2_1$ is the square of $\mathcal{N}(0,1)$.

> **Worked example 9.7: two Gaussian parameters at once**
>
> A filling machine is specified to deliver i.i.d. $\mathcal{N}(\mu, \sigma^2)$ amounts with $(\mu, \sigma^2) = (10, 4)$ (millilitres, millilitres squared). A sample of $n = 40$ gives $\bar X_n = 10.5$ and $S_n = 5.3$. Test $H_0: (\mu, \sigma^2) = (10, 4)$ against $H_1: (\mu, \sigma^2) \neq (10, 4)$ at level 5%.
>
> *Ingredients.* The MLE is $(\bar X_n, S_n)$ and, with $v = \sigma^2$, the Fisher information matrix is $I(\mu, v) = \mathrm{diag}(1/v, 1/(2v^2))$ (the inverse of $\mathrm{diag}(v, 2v^2)$ from Chapter 6, Worked example 6.3). It is diagonal, so the Wald statistic is a sum of two squares.
>
> *Statistic.* $T_n = n\frac{(\bar X_n - 10)^2}{S_n} + n\frac{(S_n - 4)^2}{2S_n^2} = \frac{40 \times 0.25}{5.3} + \frac{40 \times 1.69}{2 \times 28.09} = 1.887 + 1.203 = 3.090$.
>
> *Decision.* $q_{0.05}(\chi^2_2) = 5.991$, so do not reject. Because $\chi^2_2$ is exponential (Proposition 9.2(d)), the p-value is exactly $e^{-3.090/2} = 0.213$, computable by hand.
>
> *Why test jointly?* Two separate 5% tests, one per parameter, would together reject a true null with probability up to nearly 10%. The joint test spends the 5% once.

## 9.8 The likelihood ratio test

### The principle

Wald's test measures how far $\hat\theta_n$ is from $\theta_0$ in the parameter space. The likelihood ratio test measures something else: how much *less likely* the data become when the parameter is forced to obey $H_0$. Parse its name, as the lecturer does: we compare likelihoods by taking a ratio, and then we test.

The simplest case is a test of two single points, $H_0: \theta = \theta_0$ against $H_1: \theta = \theta_1$. The likelihood $L_n(\theta)$ tells us exactly how likely each value is given the data, so the obvious rule is to prefer $\theta_1$ when $L_n(\theta_1)/L_n(\theta_0) > 1$. But a test must control its type I error, and this rule has no knob. So replace 1 by a constant $c$ and tune $c$: as $c \to \infty$ we never reject (type I error 0, no power), as $c$ decreases we reject more often. Choosing the $c$ that makes the type I error exactly $\alpha$ gives the likelihood ratio test of two simple hypotheses, and the **Neyman-Pearson lemma** (stated in lecture, not proved in the course) says it has the smallest type II error among all tests of level $\alpha$. The lecturer is frank that this optimal test is "completely irrelevant to practice" because real problems almost never pit one point against one point. The useful version handles composite hypotheses.

### Composite null hypotheses and the constrained MLE

Following the slides, let $\Theta \subseteq \mathbb{R}^d$ and suppose the null hypothesis fixes the last $d - r$ coordinates of $\theta$ and leaves the first $r$ free:

$$
H_0: (\theta_{r+1}, \ldots, \theta_d) = \big(\theta^{(0)}_{r+1}, \ldots, \theta^{(0)}_d\big)
$$

for given numbers $\theta^{(0)}_{r+1}, \ldots, \theta^{(0)}_d$. The lecture's example has $d = 3$ and $H_0: \theta_2 = 1, \theta_3 = 2$, with $\theta_1$ unrestricted: the null is the whole line $\{(\theta_1, 1, 2) : \theta_1 \in \mathbb{R}\}$, not a single point. Write $\Theta_0$ for the set of parameters satisfying $H_0$, and define two estimators:

$$
\hat\theta_n = \operatorname*{argmax}_{\theta \in \Theta}\,\ell_n(\theta) \quad\text{(the MLE)}, \qquad \hat\theta_n^c = \operatorname*{argmax}_{\theta \in \Theta_0}\,\ell_n(\theta) \quad\text{(the constrained MLE)},
$$

where $\ell_n$ is the log-likelihood. The constrained MLE is what you would compute if someone told you $H_0$ was true: set the pinned coordinates to their null values and maximize over the free ones.

A maximum over a larger set is at least as large as a maximum over a smaller one, so $\ell_n(\hat\theta_n) \ge \ell_n(\hat\theta_n^c)$. If $H_0$ is true, both estimators are close to the true parameter, which lies in $\Theta_0$, and the two maxima should be close. If $H_0$ is false, the unconstrained maximum sits away from $\Theta_0$ and should be much higher. This suggests the statistic

$$
T_n = 2\big(\ell_n(\hat\theta_n) - \ell_n(\hat\theta_n^c)\big) = 2\log\frac{L_n(\hat\theta_n)}{L_n(\hat\theta_n^c)} \;\ge\; 0,
$$

a difference of log-likelihoods, which is the log of a likelihood ratio. The factor 2 is the "weird normalization" the lecturer mentions; it is what makes the limit a standard chi-square.

> **Theorem 9.14 (likelihood ratio test; Wilks' theorem)**
>
> Assume $H_0$ is true and the technical conditions for the MLE hold. Then $T_n \xrightarrow{(d)} \chi^2_{d-r}$ as $n \to \infty$. Hence the **likelihood ratio test** $\psi = \mathbb{1}\{T_n > q_\alpha(\chi^2_{d-r})\}$ has asymptotic level $\alpha \in (0, 1)$.

The general proof is beyond the course. Below we prove it in the case $r = 0$, $d = 1$, and verify it *exactly* in a Gaussian model for every $d$ and $r$; together these explain why the answer is what it is.

### How many degrees of freedom?

The number of degrees of freedom is $d - r$: the number of coordinates that $H_0$ **pins down**, equivalently the number of scalar constraints the null imposes. In the lecture video the lecturer hesitates on this point and says on the spot that it "should be" $r$, the number of free coordinates. The slides' $d - r$ is the correct statement, and an exactly solvable model shows why.

Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}_d(\theta, I_d)$. Expanding the square around $\bar X_n$ (the cross-term vanishes because $\sum_i (X_i - \bar X_n) = 0$),

$$
\ell_n(\theta) = \text{const} - \frac12\sum_{i=1}^n\|X_i - \theta\|^2 = \text{const} - \frac12\sum_{i=1}^n\|X_i - \bar X_n\|^2 - \frac n2\|\bar X_n - \theta\|^2 .
$$

The unconstrained maximum is at $\hat\theta_n = \bar X_n$. On $\Theta_0$, the last $d - r$ coordinates are fixed, and $\|\bar X_n - \theta\|^2 = \sum_{j \le r}(\bar X_{n,j} - \theta_j)^2 + \sum_{j > r}(\bar X_{n,j} - \theta^{(0)}_j)^2$ is minimized by setting the free coordinates $\theta_j = \bar X_{n,j}$ for $j \le r$. So

$$
T_n = 2\big(\ell_n(\hat\theta_n) - \ell_n(\hat\theta_n^c)\big) = n\sum_{j = r+1}^{d}\big(\bar X_{n,j} - \theta^{(0)}_j\big)^2 .
$$

The $r$ free coordinates have cancelled completely; only the pinned ones remain. Under $H_0$ the variables $\sqrt n(\bar X_{n,j} - \theta^{(0)}_j)$, $j = r+1, \ldots, d$, are i.i.d. $\mathcal{N}(0, 1)$, so $T_n \sim \chi^2_{d-r}$ *exactly*, for every $n$. Two sanity checks: if $H_0$ pins everything ($r = 0$), we get $\chi^2_d$, the same limit as Wald's test of $\theta = \theta_0$; if $H_0$ pins nothing ($r = d$), the two maxima coincide and $T_n = 0$.

The lecture adds a useful generalization: what matters is not *which* coordinates are pinned but the dimension. If $H_0$ says that $\theta$ lies in an affine subspace of dimension $r$ (for instance $\theta_1 = \theta_2$, after the invertible linear change of variables $\tau = (\theta_1, \theta_2 - \theta_1)$), the limit is again $\chi^2_{d-r}$. Exercise 14 uses this to compare two Poisson rates.

### Why the limit is chi-square: the one-parameter case

Take $d = 1$, $r = 0$, so $H_0: \theta = \theta_0$, $\hat\theta_n^c = \theta_0$ and $T_n = 2(\ell_n(\hat\theta_n) - \ell_n(\theta_0))$. Expand $\ell_n$ around the MLE by Taylor's theorem with the Lagrange remainder:

$$
\ell_n(\theta_0) = \ell_n(\hat\theta_n) + \ell_n'(\hat\theta_n)(\theta_0 - \hat\theta_n) + \tfrac12\,\ell_n''(\tilde\theta_n)(\theta_0 - \hat\theta_n)^2
$$

for some $\tilde\theta_n$ between $\theta_0$ and $\hat\theta_n$. At an interior maximum $\ell_n'(\hat\theta_n) = 0$, so

$$
T_n = -\ell_n''(\tilde\theta_n)\,(\hat\theta_n - \theta_0)^2 = \underbrace{\frac{-\ell_n''(\tilde\theta_n)/n}{I(\theta_0)}}_{\to\,1 \text{ in probability}}\cdot\underbrace{\Big(\sqrt{n I(\theta_0)}\,(\hat\theta_n - \theta_0)\Big)^2}_{\to\,\chi^2_1 \text{ in distribution}} .
$$

The first factor tends to 1: $-\ell_n''(\theta)/n$ is an average of $n$ i.i.d. terms $-\frac{\partial^2}{\partial\theta^2}\log f_\theta(X_i)$, whose mean at $\theta_0$ is $I(\theta_0)$ (the second formula for the Fisher information, Chapter 6), and $\tilde\theta_n \to \theta_0$ because $\hat\theta_n$ is consistent; making "the average evaluated at a random point converges" rigorous is one of the "technical conditions". The second factor converges to the square of a standard Gaussian by Theorem 6.9. Slutsky's theorem finishes the proof. ∎

The proof says more: $T_n$ equals the Wald statistic $n I(\theta_0)(\hat\theta_n - \theta_0)^2$ times a factor tending to 1. Under $H_0$ the two tests are *asymptotically equivalent*. They differ at finite $n$, and the differences can matter, as the next example shows.

### Student's test is a likelihood ratio test

> **Worked example 9.8: one Gaussian mean, three tests**
>
> Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$ with both parameters unknown, so $d = 2$, and test $H_0: \mu = \mu_0$ (one constraint, $r = 1$). Write $D = \bar X_n - \mu_0$.
>
> *Maximized log-likelihoods.* For fixed $\mu$, the Gaussian log-likelihood $-\frac n2\log(2\pi v) - \frac{1}{2v}\sum_i (X_i - \mu)^2$ is maximized at $v = \frac1n\sum_i (X_i - \mu)^2$, with maximum value $-\frac n2\log(2\pi v) - \frac n2$. Unconstrained: $\mu = \bar X_n$, $v = S_n$. Constrained: $\mu = \mu_0$, $v = \frac1n\sum_i (X_i - \mu_0)^2 = S_n + D^2$ (expand around $\bar X_n$).
>
> *LRT statistic.* $T_n^{LR} = 2\big(-\frac n2\log S_n + \frac n2\log(S_n + D^2)\big) = n\log\big(1 + D^2/S_n\big) = n\log\big(1 + T_n^2/(n-1)\big)$, where $T_n = \sqrt{n-1}\,D/\sqrt{S_n}$ is Student's statistic.
>
> *Wald statistic for the mean.* With $I(\mu, v) = \mathrm{diag}(1/v, 1/(2v^2))$, testing the coordinate $\mu$ alone (the implicit-hypothesis version of Section 9.9, with $g(\mu, v) = \mu - \mu_0$) gives $T_n^{W} = nD^2/S_n = \frac{n}{n-1}T_n^2$.
>
> *Numbers.* $n = 10$, $\mu_0 = 5$, $\bar X_n = 5.8$, $S_n = 1.44$. Then $T_n = 3 \times 0.8/1.2 = 2.000$, $T_n^{LR} = 10\log(1 + 0.64/1.44) = 10\log 1.4444 = 3.677$ and $T_n^W = 10 \times 0.64/1.44 = 4.444$.
>
> *Decisions at 5%.* Student: $2.000 < q_{0.025}(t_9) = 2.262$, p-value $0.077$, do not reject. LRT with $\chi^2_1$: $3.677 < 3.841$, p-value $0.055$, do not reject (barely). Wald with $\chi^2_1$: $4.444 > 3.841$, p-value $0.035$, **reject**.

Three lessons hide in this example.

1. **The exact LRT is Student's test.** $T_n^{LR}$ is an increasing function of $|T_n|$, so "reject when $T_n^{LR}$ is large" is the same as "reject when $|T_n|$ is large". If we calibrate with the exact null law of $T_n$ instead of the $\chi^2_1$ approximation, the LRT rejects exactly when $|T_n| > q_{\alpha/2}(t_{n-1})$, that is when $T_n^{LR} > n\log\big(1 + q_{\alpha/2}(t_{n-1})^2/(n-1)\big)$. For $n = 10$ that exact threshold is $10\log(1 + 2.262^2/9) = 4.502$, noticeably above $3.841$.
2. **Wilks' theorem in action.** As $n \to \infty$, $\log(1 + x/(n-1)) \approx x/(n-1)$ gives $T_n^{LR} \approx T_n^2 \to \chi^2_1$, with $d - r = 2 - 1 = 1$ degree of freedom, as Theorem 9.14 predicts. The pinned coordinate is $\mu$; the free one, $\sigma^2$, contributes nothing.
3. **The two asymptotic tests are not equally honest at small $n$.** Since $\log(1 + x) \le x$ for $x \ge 0$, we always have $T_n^{LR} = n\log(1 + D^2/S_n) \le nD^2/S_n = T_n^W$. So in this model Wald's test always rejects at least as often as the LRT, and both are anti-conservative when calibrated with $\chi^2_1$.

The figure quantifies lesson 3. It plots, against $n$, the true probability that each $\chi^2_1$-calibrated "5%" test rejects a true null in this Gaussian model; the curves are exact, computed from the $t_{n-1}$ distribution of $T_n$ (the LRT rejects when $|T_n| > \sqrt{(n-1)(e^{3.841/n} - 1)}$, Wald when $|T_n| > \sqrt{3.841\,(n-1)/n}$). At $n = 5$ the true levels are $0.098$ (LRT) and $0.154$ (Wald); at $n = 10$, $0.070$ and $0.096$; at $n = 30$, $0.056$ and $0.064$; at $n = 100$, $0.052$ and $0.054$. Both converge to the nominal 5%, the LRT faster. This pattern (LRT closer to nominal than Wald) is common but not a theorem.

<!-- visual:f9-4 -->

### Seeing Wald and LRT side by side

For a one-parameter model there is a clean picture of the difference. The LRT statistic is twice the drop of the log-likelihood from its peak at $\hat\theta_n$ down to $\theta_0$. The Wald statistic is twice the drop of the *parabola* that has the same peak and the curvature $n I(\hat\theta_n)$:

$$
\ell_n(\hat\theta_n) - \tfrac12\,n I(\hat\theta_n)(\theta_0 - \hat\theta_n)^2 \quad\Longrightarrow\quad 2 \times \text{drop} = n I(\hat\theta_n)(\hat\theta_n - \theta_0)^2 = T_n^W .
$$

When the log-likelihood is nearly quadratic between $\hat\theta_n$ and $\theta_0$ the two agree; when it is skewed they differ. (For the Bernoulli model, $-\ell_n''(\hat p) = n/(\hat p(1-\hat p)) = nI(\hat p)$, so the parabola is exactly the second-order Taylor approximation of $\ell_n$ at the MLE.)

> **Worked example 9.9: a coin, Wald against likelihood ratio**
>
> A coin is tossed $n = 50$ times and shows 32 heads, $\hat p = 0.64$. Test $H_0: p = 0.5$ at level 5% ($d = 1$, threshold $3.841$).
>
> *Wald.* $I(p) = 1/(p(1-p))$, so $T_n^W = n(\hat p - p_0)^2/(\hat p(1 - \hat p)) = 50 \times 0.0196/0.2304 = 4.253$, p-value $0.039$.
>
> *Wald with $I(p_0)$.* $50 \times 0.0196/0.25 = 3.920$, p-value $0.048$.
>
> *LRT.* $\ell_n(p) = n[\hat p\log p + (1 - \hat p)\log(1 - p)]$, so $T_n^{LR} = 2n\big[\hat p\log(\hat p/p_0) + (1 - \hat p)\log((1 - \hat p)/(1 - p_0))\big] = 100\,[0.64 \times 0.24686 + 0.36 \times (-0.32850)] = 100\,(0.15799 - 0.11826) = 3.973$, p-value $0.046$.
>
> All three reject, and the LRT sits between the two Wald versions. Note the bracket: it is $n$ times the Kullback-Leibler divergence $\mathrm{KL}(\mathrm{Ber}(\hat p), \mathrm{Ber}(p_0))$ of Chapter 5, so the LRT statistic is $2n\,\mathrm{KL}(\hat p, p_0)$: twice the sample size times the estimated distance between the fitted model and the null model.

In the interactive below you set $n$, the number of heads and $p_0$. The upper panel shows the per-observation log-likelihood $\ell_n(p)/n$ and its parabola at $\hat p$, with the two drops at $p_0$ marked; the lower readouts give both statistics and their $\chi^2_1$ p-values. Start from the default ($n = 50$, 32 heads, $p_0 = 0.5$). Then move the number of heads towards 45: the log-likelihood becomes strongly skewed, the parabola overshoots, and Wald's statistic pulls away from the LRT. Move it to 0 and Wald's statistic breaks down altogether ($\hat p = 0$ gives $I(\hat p) = \infty$), while the LRT stays finite.

<!-- visual:i9-2 -->

## 9.9 Implicit hypotheses and the delta method

### Testing a function of the parameter

So far every hypothesis spoke *explicitly* about $\theta$: is $\theta$ equal to $\theta_0$, are its last coordinates equal to given numbers. Often the question concerns a function of the parameter instead. The lecture's examples: $\theta_1$ and $\theta_2$ are a child's drawing accuracy with the right and the left hand, and we want to know whether $\theta_1 - \theta_2 > 0$ without caring about either score itself; or $\theta_1, \theta_2$ are two blood-pressure measurements and we care about their average. Even the coin test of Chapter 8 fits the pattern, with $g(p) = p - 0.5$.

Following the slides, let $X_1, \ldots, X_n$ be i.i.d. and let $\theta \in \mathbb{R}^d$ be a parameter associated with their distribution: a moment, the parameter of a statistical model, and so on. Let $g: \mathbb{R}^d \to \mathbb{R}^k$ be continuously differentiable, and consider

$$
H_0: g(\theta) = 0 \qquad\text{against}\qquad H_1: g(\theta) \neq 0 .
$$

For example $g(\theta) = (\theta_1, \theta_2)$ (so $k = 2$: are the first two coordinates both zero?), or $g(\theta) = \theta_1 - \theta_2$ ($k = 1$: are they equal?). The slides take $k < d$; the case $k = d$, $g(\theta) = \theta - \theta_0$, is Wald's test again.

The recipe is the one that produced every test of this chapter: find an asymptotically normal estimator, standardize it into a pivot, and measure its squared length. Suppose an estimator $\hat\theta_n$ satisfies

$$
\sqrt n\,(\hat\theta_n - \theta) \xrightarrow{(d)} \mathcal{N}_d\big(0, \Sigma(\theta)\big).
$$

It need not be the MLE. If it is, $\Sigma(\theta) = I(\theta)^{-1}$; for a method-of-moments estimator (Chapter 7) $\Sigma$ comes from the multivariate delta method; for a vector of averages it is a covariance matrix given by the CLT.

> **Theorem 9.15 (tests of implicit hypotheses)**
>
> Suppose $\sqrt n(\hat\theta_n - \theta) \to \mathcal{N}_d(0, \Sigma(\theta))$, $g$ is continuously differentiable, $\Sigma(\theta)$ is invertible, and the $d \times k$ matrix $\nabla g(\theta)$ (whose $j$-th column is the gradient of $g_j$) has rank $k$. Let $\Gamma(\theta) = \nabla g(\theta)^\top\Sigma(\theta)\nabla g(\theta) \in \mathbb{R}^{k \times k}$, and assume $\Gamma$ is continuous in $\theta$. Then
>
> $\displaystyle \sqrt n\,\Gamma(\hat\theta_n)^{-1/2}\big(g(\hat\theta_n) - g(\theta)\big) \xrightarrow{(d)} \mathcal{N}_k(0, I_k),$
>
> and if $H_0$ is true, $\displaystyle T_n = n\,g(\hat\theta_n)^\top\,\Gamma(\hat\theta_n)^{-1}\,g(\hat\theta_n) \xrightarrow{(d)} \chi^2_k$. The test $\psi = \mathbb{1}\{T_n > q_\alpha(\chi^2_k)\}$ has asymptotic level $\alpha$.

**Proof.** *Delta method.* The multivariate delta method (Chapter 6, Corollary 6.11, which holds for any asymptotically normal estimator, not only the MLE) gives $\sqrt n(g(\hat\theta_n) - g(\theta)) \to \mathcal{N}_k(0, \Gamma(\theta))$.

*$\Gamma$ is invertible.* For $\mathbf{a} \in \mathbb{R}^k$, $\mathbf{a}^\top\Gamma\mathbf{a} = (\nabla g\,\mathbf{a})^\top\Sigma(\nabla g\,\mathbf{a})$. Since $\nabla g$ has rank $k$ (its $k$ columns are linearly independent), $\nabla g\,\mathbf{a} \neq 0$ whenever $\mathbf{a} \neq 0$; and $\Sigma$ is positive definite (an invertible covariance matrix). So $\mathbf{a}^\top\Gamma\mathbf{a} > 0$ for all $\mathbf{a} \neq 0$: $\Gamma$ is positive definite, hence invertible, and $\Gamma^{-1/2}$ exists.

*Standardize, then plug in.* With the true $\Gamma(\theta)$, the matrix square root computation of Section 9.7 gives $\sqrt n\,\Gamma(\theta)^{-1/2}(g(\hat\theta_n) - g(\theta)) \to \mathcal{N}_k(0, I_k)$. Since $\hat\theta_n \to \theta$ in probability and $\Gamma$ (hence $\Gamma^{-1/2}$) is continuous, $\Gamma(\hat\theta_n)^{-1/2} \to \Gamma(\theta)^{-1/2}$ in probability, and Slutsky's theorem lets us replace one by the other.

*Under $H_0$.* Now $g(\theta) = 0$, so the vector $\sqrt n\,\Gamma(\hat\theta_n)^{-1/2}g(\hat\theta_n)$ converges to $\mathcal{N}_k(0, I_k)$, and its squared norm, which is $T_n$, converges to $\chi^2_k$ by the continuous mapping theorem. The level statement follows as in Theorem 9.13. ∎

Some details from the lecture deserve attention.

**Why plug in $\hat\theta_n$ and not "the null value"?** In Wald's test we could choose $I(\theta_0)$. Here there is no $\theta_0$: the null $\{g(\theta) = 0\}$ is usually a curve or surface of parameter values, and $\Gamma$ depends on the point. What $H_0$ *does* tell us is the value of $g(\theta)$, namely 0, and that is what gets subtracted. (If $g$ were invertible we could solve for $\theta$, but in general it is not, and inverting it would be painful anyway.)

**The invertibility conditions are not decoration.** Even Theorem 6.9 needed an invertible Fisher information. Chapter 10 meets a natural example, the multinomial model, in which the asymptotic covariance matrix of the natural estimator is *singular*, so the recipe must be modified.

**One constraint, one Gaussian.** When $k = 1$, $\Gamma$ is a number, $T_n = \big(\sqrt n\,g(\hat\theta_n)/\sqrt{\Gamma(\hat\theta_n)}\big)^2$, and "$T_n > q_\alpha(\chi^2_1)$" is the same event as "$|\sqrt n\,g(\hat\theta_n)/\sqrt{\Gamma(\hat\theta_n)}| > q_{\alpha/2}(\mathcal{N}(0,1))$". The lecture ends on this observation: in one dimension "there is no geometry", and all the machinery collapses to the absolute value of an asymptotically Gaussian statistic, exactly as in the first tests of Chapter 8. The signed statistic also gives one-sided tests: for $H_0: g(\theta) \ge 0$ against $H_1: g(\theta) < 0$, reject when $\sqrt n\,g(\hat\theta_n)/\sqrt{\Gamma(\hat\theta_n)} < -q_\alpha(\mathcal{N}(0,1))$, calibrated at the boundary $g(\theta) = 0$. Problem Set 5, Problem 3 is of this kind (Exercise 15).

**Consistency with Wilks.** Take $g(\theta) = (\theta_{r+1} - \theta^{(0)}_{r+1}, \ldots, \theta_d - \theta^{(0)}_d)$, the null of the likelihood ratio test. Then $k = d - r$, and Theorem 9.15 with the MLE gives a Wald-type test of the same composite null with the same $\chi^2_{d-r}$ limit. The two routes count degrees of freedom the same way: one per constraint.

> **Worked example 9.10: is the signal exactly twice the noise?**
>
> A sensor's readings are i.i.d. $\mathcal{N}(\mu, \sigma^2)$, and a design document claims a signal-to-noise ratio of exactly 2, i.e. $\mu = 2\sigma$. From $n = 150$ readings, $\bar X_n = 5.6$ and $S_n = 7.29$ (so $\hat\sigma = 2.7$). Test $H_0: \mu - 2\sigma = 0$ at level 5%.
>
> *Parameter, estimator, $\Sigma$.* $\theta = (\mu, v)$ with $v = \sigma^2$; $\hat\theta_n = (\bar X_n, S_n)$, the MLE, with $\Sigma(\theta) = I(\theta)^{-1} = \mathrm{diag}(v, 2v^2)$.
>
> *Function and gradient.* $g(\mu, v) = \mu - 2\sqrt v$, so $\nabla g = (1, -1/\sqrt v)^\top$ (since $\frac{d}{dv}2\sqrt v = 1/\sqrt v$). It has rank 1 because its first entry is never zero.
>
> *$\Gamma$.* $\Gamma = 1^2 \cdot v + (1/\sqrt v)^2 \cdot 2v^2 = v + 2v = 3v$. Two thirds of the uncertainty come from estimating $\sigma$.
>
> *Numbers.* $g(\hat\theta_n) = 5.6 - 2 \times 2.7 = 0.2$; $\Gamma(\hat\theta_n) = 3 \times 7.29 = 21.87$; standard error $\sqrt{21.87/150} = 0.3818$; standardized statistic $0.2/0.3818 = 0.524$, so $T_n = 0.274$.
>
> *Decision.* $|0.524| < 1.96$ (equivalently $0.274 < 3.841$): do not reject. p-value $2\,\mathbb{P}(Z > 0.524) = 0.600$. The data are entirely consistent with the claim.

## 9.10 Testing independence of two binary variables

Problem Set 6, Problem 3 is a complete application of Theorem 9.15, and a preview of the independence tests of Chapter 10. Let $X$ and $Y$ be two Bernoulli variables (two yes-or-no answers about the same person) and set

$$
p = \mathbb{P}(X = 1), \qquad q = \mathbb{P}(Y = 1), \qquad r = \mathbb{P}(X = 1, Y = 1).
$$

> **Proposition 9.16 (independence of Bernoulli variables)**
>
> $X$ and $Y$ are independent if and only if $r = pq$.

**Proof.** If they are independent, $r = \mathbb{P}(X = 1)\mathbb{P}(Y = 1) = pq$. Conversely, suppose $r = pq$. Independence of two discrete variables means that all four cell probabilities factor. The cell $(1, 1)$ does by assumption. For $(1, 0)$: $\mathbb{P}(X = 1, Y = 0) = \mathbb{P}(X = 1) - \mathbb{P}(X = 1, Y = 1) = p - pq = p(1 - q)$. Symmetrically $\mathbb{P}(X = 0, Y = 1) = q - pq = (1-p)q$. And $\mathbb{P}(X = 0, Y = 0) = 1 - p - q + r = 1 - p - q + pq = (1-p)(1-q)$. ∎

So independence is the implicit hypothesis $H_0: g(p, q, r) = r - pq = 0$, a single constraint ($k = 1$) on the three parameters ($d = 3$).

*Estimators.* From $n$ i.i.d. copies $(X_i, Y_i)$, let $\hat p = \frac1n\sum_i X_i$, $\hat q = \frac1n\sum_i Y_i$, $\hat r = \frac1n\sum_i X_iY_i$. Each is an average of i.i.d. bounded variables with mean $p$, $q$, $r$ respectively (note $X_iY_i = 1$ exactly when both are 1), so all three are consistent by the law of large numbers.

*Joint asymptotic normality.* The vector $(\hat p, \hat q, \hat r)$ is the average of the i.i.d. vectors $\mathbf{U}_i = (X_i, Y_i, X_iY_i)$, so the multivariate CLT gives $\sqrt n\big((\hat p, \hat q, \hat r) - (p, q, r)\big) \to \mathcal{N}_3(0, \Sigma)$ with $\Sigma$ the covariance matrix of $\mathbf{U}_1$. Using $X^2 = X$, $Y^2 = Y$ for $0/1$ variables:

$$
\Sigma = \begin{bmatrix} p(1-p) & r - pq & r(1-p)\\ r - pq & q(1-q) & r(1-q)\\ r(1-p) & r(1-q) & r(1-r)\end{bmatrix}.
$$

For instance $\mathrm{Cov}(X, XY) = \mathbb{E}[X^2Y] - \mathbb{E}[X]\mathbb{E}[XY] = r - pr = r(1-p)$.

*Delta method.* With $g(p, q, r) = r - pq$, $\nabla g = (-q, -p, 1)^\top$, and $V = \nabla g^\top\Sigma\nabla g$ is

$$
V = q^2p(1-p) + p^2q(1-q) + r(1-r) + 2pq(r - pq) - 2qr(1-p) - 2pr(1-q),
$$

so $\sqrt n\,(\hat r - \hat p\hat q - (r - pq)) \to \mathcal{N}(0, V)$.

*Under $H_0$.* Assume $0 < p, q < 1$ (otherwise one variable is constant and the question is empty). Then all four cells can be positive, the covariance matrix $\Sigma$ is invertible, and the conditions of Theorem 9.15 hold. Substitute $r = pq$. The fourth term vanishes, and factoring out $pq$:

$$
\begin{aligned}
V &= pq\big[q(1-p) + p(1-q) + (1 - pq) - 2q(1-p) - 2p(1-q)\big]\\
&= pq\big[1 - pq - q(1-p) - p(1-q)\big] = pq\big[1 - p - q + pq\big] = pq(1-p)(1-q).
\end{aligned}
$$

A consistent estimator is $\hat V = \hat p\hat q(1 - \hat p)(1 - \hat q)$ (continuous mapping). Note what we did: rather than plug $\hat\theta_n$ into the general formula for $V$, we used the simpler form that $V$ takes *under $H_0$*. Both choices give asymptotic level $\alpha$, by Slutsky, because under $H_0$ both estimators converge to the same number.

*The test.* Reject independence at asymptotic level $\alpha$ when

$$
\left|\frac{\sqrt n\,(\hat r - \hat p\hat q)}{\sqrt{\hat p\hat q(1 - \hat p)(1 - \hat q)}}\right| > q_{\alpha/2}(\mathcal{N}(0,1)).
$$

An online shop records, for $n = 800$ visitors, whether they clicked an advertisement ($X$) and whether they bought something ($Y$). The counts are in the table; the worked example below runs the test on them.

| | bought | did not buy | total |
|---|---|---|---|
| clicked | 48 | 152 | 200 |
| did not click | 72 | 528 | 600 |
| total | 120 | 680 | 800 |

> **Worked example 9.11: do ad clicks and purchases go together?**
>
> *Estimates.* $\hat p = 200/800 = 0.25$, $\hat q = 120/800 = 0.15$, $\hat r = 48/800 = 0.06$. Under independence we would expect $\hat p\hat q = 0.0375$; the excess is $\hat r - \hat p\hat q = 0.0225$.
>
> *Variance.* $\hat V = 0.25 \times 0.15 \times 0.75 \times 0.85 = 0.023906$, $\sqrt{\hat V} = 0.15462$.
>
> *Statistic.* $\sqrt{800} \times 0.0225/0.15462 = 28.284 \times 0.14552 = 4.116$.
>
> *Decision.* $4.116 > 1.96$: reject independence at level 5%; the p-value is $2\,\mathbb{P}(Z > 4.116) = 3.9 \times 10^{-5}$. Clickers buy at rate $48/200 = 24\%$, non-clickers at $72/600 = 12\%$. (Association, not causation: people already inclined to buy may be the ones who click.)

A connection worth knowing (beyond this chapter): with the four counts $a, b, c, d$ of a $2 \times 2$ table and $n = a + b + c + d$, one checks that $\hat r - \hat p\hat q = (ad - bc)/n^2$ and $\hat p\hat q(1 - \hat p)(1 - \hat q) = (a+b)(c+d)(a+c)(b+d)/n^4$. So the squared statistic equals $n(ad - bc)^2/\big((a+b)(c+d)(a+c)(b+d)\big)$, which is the classical chi-square statistic for independence in a $2 \times 2$ table. For the shop, $4.116^2 = 16.94$, and the chi-square formula gives $800 \times (48 \times 528 - 152 \times 72)^2/(200 \times 600 \times 120 \times 680) = 16.94$ as well. Chapter 10 derives the chi-square test in general.

## 9.11 Choosing a test

All the tests of this chapter follow one pattern: *find a statistic whose distribution under $H_0$ is known (exactly or in the limit) and free of unknown parameters, then reject when it lands in the tail*. They differ in what they assume and in how good the null distribution is.

| Test | Model | Null hypothesis | Statistic | Null distribution |
|---|---|---|---|---|
| Student | Gaussian, $\sigma$ unknown | $\mu = \mu_0$ | $\sqrt{n-1}(\bar X_n - \mu_0)/\sqrt{S_n}$ | $t_{n-1}$, exact |
| Variance (chi-square) | Gaussian | $\sigma^2 = \sigma_0^2$ | $nS_n/\sigma_0^2$ | $\chi^2_{n-1}$, exact |
| Pooled two-sample | Gaussian, equal variances | $\mu_1 = \mu_2$ | $\Delta/\sqrt{\hat\sigma_p^2(1/n_1 + 1/n_2)}$ | $t_{n_1 + n_2 - 2}$, exact |
| Welch | Gaussian, any variances | $\mu_X = \mu_Y$ | $(\bar X - \bar Y)/\sqrt{\tilde S_X/n + \tilde S_Y/m}$ | approx. $t_N$ |
| Large-sample two-sample | finite variances | $\mu_X = \mu_Y$ | same as Welch | $\mathcal{N}(0,1)$, asymptotic |
| Wald | regular model, MLE | $\theta = \theta_0$ | $n(\hat\theta - \theta_0)^\top I(\hat\theta)(\hat\theta - \theta_0)$ | $\chi^2_d$, asymptotic |
| Likelihood ratio | regular model | $d - r$ coordinates fixed | $2(\ell_n(\hat\theta) - \ell_n(\hat\theta^c))$ | $\chi^2_{d-r}$, asymptotic |
| Implicit | asymptotically normal estimator | $g(\theta) = 0$, $k$ constraints | $n\,g(\hat\theta)^\top\Gamma(\hat\theta)^{-1}g(\hat\theta)$ | $\chi^2_k$, asymptotic |

Some rules of thumb, with their limits:

- **Small sample, a mean, plausibly Gaussian data:** Student (one or two samples, Welch unless the variances are known to be equal). Its exactness is only as good as the Gaussian assumption.
- **Large sample, any regular model:** Wald, likelihood ratio and implicit-hypothesis tests are all asymptotically valid and asymptotically equivalent under $H_0$. Wald needs only the unconstrained MLE and the Fisher information; the LRT needs both the constrained and unconstrained maxima but no information matrix; the implicit test needs any asymptotically normal estimator and a gradient.
- **Moderate samples:** the asymptotic tests can be noticeably anti-conservative (the last figure of Section 9.8 shows true levels of 7% to 10% at $n = 10$ in a model where an exact test exists). When an exact test exists, use it.
- **Degrees of freedom count constraints:** $d$ for Wald's $\theta = \theta_0$, $d - r$ for the LRT, $k$ for $g(\theta) = 0$, $n - 1$ (observations minus estimated means) for Student and the variance test.

## 9.12 Exercises

1. **(Computation)** (a) Give the mean and variance of $\chi^2_7$. (b) Using Proposition 9.2(d), compute $q_{0.05}(\chi^2_2)$ and $\mathbb{P}(\chi^2_2 > 10)$. (c) Using only the Gaussian quantile $1.959964$, explain why $\mathbb{P}(\chi^2_1 > 3.8415) = 0.05$.
2. **(Computation)** The Helmert basis of $\mathbb{R}^4$ is $\mathbf{u}_1 = \frac12(1, 1, 1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt2}(1, -1, 0, 0)$, $\mathbf{u}_3 = \frac{1}{\sqrt6}(1, 1, -2, 0)$, $\mathbf{u}_4 = \frac{1}{\sqrt{12}}(1, 1, 1, -3)$. Check that it is orthonormal. For $\mathbf{z} = (2, 3, 7, 8)$ compute $w_j = \mathbf{u}_j\cdot\mathbf{z}$ and verify the identities of Step 3 of the proof of Theorem 9.3.
3. **(Proof)** For an i.i.d. $\mathcal{N}(\mu, \sigma^2)$ sample, use Theorem 9.3 to show that $\mathbb{E}[S_n] = \frac{n-1}{n}\sigma^2$, $\mathbb{E}[\tilde S_n] = \sigma^2$ and $\mathrm{Var}(\tilde S_n) = \frac{2\sigma^4}{n-1}$. Then compute the quadratic risks $\mathbb{E}[(S_n - \sigma^2)^2]$ and $\mathbb{E}[(\tilde S_n - \sigma^2)^2]$ and show that the biased $S_n$ has the smaller risk for every $n \ge 2$.
4. **(Computation)** A machine part must have a diameter variance of at most $0.25\ \text{mm}^2$. Fifteen parts, assumed i.i.d. Gaussian, give an unbiased sample variance $\tilde S_{15} = 0.41$. Test $H_0: \sigma^2 \le 0.25$ against $H_1: \sigma^2 > 0.25$ at level 5% and give the p-value.
5. **(Proof and computation)** (a) Prove that if $T \sim t_d$ then $T^2 \sim F_{1,d}$. (b) Deduce that $q_\alpha(F_{1,d}) = q_{\alpha/2}(t_d)^2$, and check it for $d = 10$, $\alpha = 0.05$, given $q_{0.025}(t_{10}) = 2.228139$. (c) Why can a *one-sided* Student test not be written in terms of $T^2$?
6. **(Computation)** Six patients' blood-pressure reductions (mmHg) under a new drug are $3.1, -0.4, 2.5, 4.0, 1.2, 2.2$. Assuming Gaussian data, test $H_0: \mu = 0$ against $H_1: \mu \neq 0$ at level 5%, give the p-value, and give the 95% confidence interval for $\mu$.
7. **(Proof)** (Adapted from Problem Set 6, Problem 2.) Let $X_1, \ldots, X_n$ be i.i.d. $\mathcal{N}(\mu, \sigma^2)$ with $(\mu, \sigma^2) \in \mathbb{R} \times (0, \infty)$ unknown. (a) Recall the MLE $(\hat\mu, \hat\sigma^2)$. (b) Prove that $S = \sqrt{n-1}\,(\hat\mu - \mu)/\sqrt{\hat\sigma^2}$ has the $t_{n-1}$ distribution. (c) Propose a test of $H_0: \mu > 0$ against $H_1: \mu \le 0$ with non-asymptotic level $\alpha$, and prove your answer.
8. **(Computation)** (Adapted from Problem Set 5, Problem 2.) Two instruments measure the same wave 10 times each. The first averages $8.43$ with sample variance $0.22$, the second averages $8.07$ with sample variance $0.17$ (take "sample variance" to be the MLE $\hat\sigma_j^2$, as in the problem's first questions). Assuming Gaussian measurements with equal variances, test $H_0: \mu_1 = \mu_2$ at level 5% and give the approximate p-value. Can you conclude that the two calibrations are identical?
9. **(Proof)** In the two-sample Gaussian model of Section 9.6, suppose the variances are unequal but their ratio $c = \sigma_1^2/\sigma_2^2$ is known. Construct a statistic with an exact $t_{n_1 + n_2 - 2}$ distribution under $H_0: \mu_1 = \mu_2$, and prove it. Check that $c = 1$ gives Theorem 9.12.
10. **(Computation)** Sample 1: $n = 8$, $\bar X = 15.2$, $\tilde S_X = 4.1$. Sample 2: $m = 14$, $\bar Y = 13.1$, $\tilde S_Y = 1.3$. Run Welch's test of equal means at level 5% (statistic, $N$, threshold, p-value), repeat with the conservative $\min(n, m) - 1$ degrees of freedom, and compute the pooled statistic for comparison.
11. **(Computation)** (Adapted from Problem Set 5, Problem 1.) Let $X_1, \ldots, X_n$ be i.i.d. Poisson($\lambda$). (a) Build a confidence interval of asymptotic level $1 - \alpha$ by the plug-in method, and evaluate it for $n = 60$, $\bar X_n = 3.4$, $\alpha = 0.05$. (b) Use it to test $H_0: \lambda = 3$ at asymptotic level 5%, and show that this test is Wald's test. (c) Build a second interval by solving $|\sqrt n(\bar X_n - \lambda)/\sqrt\lambda| \le 1.96$ for $\lambda$ and evaluate it. Which test corresponds to it?
12. **(Computation)** For i.i.d. $\mathcal{N}(\mu, \sigma^2)$ data with $n = 25$, $\bar X_n = 0.62$ and $S_n = 1.8$, run Wald's test of $H_0: (\mu, \sigma^2) = (0, 1)$ at level 5%, compute the exact p-value from Proposition 9.2(d), and compare with the two one-parameter statistics.
13. **(Proof)** (a) For i.i.d. $\mathcal{N}(\mu, \sigma^2)$ data with $\sigma^2$ *known*, show that the likelihood ratio statistic for $H_0: \mu = \mu_0$ equals the Wald statistic $n(\bar X_n - \mu_0)^2/\sigma^2$ and is exactly $\chi^2_1$ (the lecture's remark that the two tests coincide in the Gaussian model). (b) For $\sigma^2$ unknown, Worked example 9.8 showed $T_n^{LR} = n\log(1 + T_n^2/(n-1))$. Prove that the exact threshold $c_n = n\log\big(1 + q_{\alpha/2}(t_{n-1})^2/(n-1)\big)$ converges to $q_\alpha(\chi^2_1)$, and evaluate $c_n$ for $n = 30$ and $n = 100$ at $\alpha = 0.05$.
14. **(Computation)** Two call centres receive Poisson numbers of calls per day: centre A over $n_1 = 30$ days averages $12.4$, centre B over $n_2 = 40$ days averages $10.9$. Derive the likelihood ratio statistic for $H_0: \lambda_A = \lambda_B$, state its degrees of freedom, and run the test at level 5%. Compare with the implicit-hypothesis test for $g(\lambda_A, \lambda_B) = \lambda_A - \lambda_B$.
15. **(Computation)** (Adapted from Problem Set 5, Problem 3.) For i.i.d. $\mathcal{N}(\mu, \sigma^2)$ data, propose a test of asymptotic level 5% for $H_0: \mu > \sigma$ against $H_1: \mu \le \sigma$. Compute its p-value when $n = 100$, $\bar X_n = 2.41$, $S_n = 5.20$, and when $n = 100$, $\bar X_n = 3.28$, $S_n = 15.95$. In the second case, do you reject at level 5%? At 10%?
16. **(Application)** (Adapted from Problem Set 6, Problem 3.) Among 1000 adults, 205 are happy and in a relationship, 301 are in a relationship and not happy, 179 are happy and not in a relationship, 315 are neither. Using the test of Section 9.10, would you reject independence of "being happy" and "being in a relationship" at asymptotic level 5%? Compute the p-value. Then redo the computation with the general (not null-simplified) estimate of $V$.
17. **(Concept)** True or false? Justify each answer. (a) Student's test has level exactly $\alpha$ whenever the $X_i$ are i.i.d. with finite variance. (b) The likelihood ratio statistic $T_n$ is never negative. (c) The Wald tests with $I(\hat\theta_n)$ and with $I(\theta_0)$ always reach the same decision. (d) In a model with $d = 5$ parameters, a null hypothesis that fixes 3 coordinates gives a $\chi^2_3$ limit for the LRT. (e) If a two-sample test does not reject $H_0: \mu_1 = \mu_2$, the two means are equal.

### Solutions

> **Solution 9.1**
>
> (a) By Proposition 9.2(a), $\mathbb{E}[\chi^2_7] = 7$ and $\mathrm{Var}(\chi^2_7) = 14$.
>
> (b) $\mathbb{P}(\chi^2_2 > x) = e^{-x/2}$. Setting $e^{-q/2} = 0.05$ gives $q = -2\log 0.05 = 5.9915$. And $\mathbb{P}(\chi^2_2 > 10) = e^{-5} = 0.00674$.
>
> (c) $\chi^2_1$ is the law of $Z^2$ with $Z \sim \mathcal{N}(0,1)$, and $3.8415 = 1.959964^2$. So $\mathbb{P}(Z^2 > 3.8415) = \mathbb{P}(|Z| > 1.959964) = 2 \times 0.025 = 0.05$.

> **Solution 9.2**
>
> *Lengths.* $\|\mathbf{u}_1\|^2 = 4/4 = 1$, $\|\mathbf{u}_2\|^2 = 2/2 = 1$, $\|\mathbf{u}_3\|^2 = (1 + 1 + 4)/6 = 1$, $\|\mathbf{u}_4\|^2 = (1 + 1 + 1 + 9)/12 = 1$.
>
> *Orthogonality.* Up to positive factors: $\mathbf{u}_1\cdot\mathbf{u}_2 \propto 1 - 1 = 0$, $\mathbf{u}_1\cdot\mathbf{u}_3 \propto 1 + 1 - 2 = 0$, $\mathbf{u}_1\cdot\mathbf{u}_4 \propto 1 + 1 + 1 - 3 = 0$, $\mathbf{u}_2\cdot\mathbf{u}_3 \propto 1 - 1 = 0$, $\mathbf{u}_2\cdot\mathbf{u}_4 \propto 1 - 1 = 0$, $\mathbf{u}_3\cdot\mathbf{u}_4 \propto 1 + 1 - 2 = 0$.
>
> *Coordinates.* $w_1 = (2 + 3 + 7 + 8)/2 = 10$, $w_2 = (2 - 3)/\sqrt2 = -0.7071$, $w_3 = (2 + 3 - 14)/\sqrt6 = -9/\sqrt6 = -3.6742$, $w_4 = (2 + 3 + 7 - 24)/\sqrt{12} = -12/\sqrt{12} = -3.4641$. Squares: $100$, $0.5$, $13.5$, $12$.
>
> *Identities.* The mean is $5$, so $n\bar z^2 = 4 \times 25 = 100 = w_1^2$. The residuals are $(-3, -2, 2, 3)$ with sum of squares $9 + 4 + 4 + 9 = 26 = 0.5 + 13.5 + 12 = w_2^2 + w_3^2 + w_4^2$. Total $\sum z_i^2 = 4 + 9 + 49 + 64 = 126 = 100 + 26$.

> **Solution 9.3**
>
> *Expectations.* By Theorem 9.3(b), $V = nS_n/\sigma^2 \sim \chi^2_{n-1}$, so $\mathbb{E}[V] = n - 1$ and $\mathrm{Var}(V) = 2(n-1)$. Hence $\mathbb{E}[S_n] = \frac{\sigma^2}{n}(n-1)$, and $\tilde S_n = \frac{n}{n-1}S_n = \frac{\sigma^2}{n-1}V$ has $\mathbb{E}[\tilde S_n] = \sigma^2$ and $\mathrm{Var}(\tilde S_n) = \frac{\sigma^4}{(n-1)^2}\cdot 2(n-1) = \frac{2\sigma^4}{n-1}$.
>
> *Risks.* Quadratic risk is variance plus squared bias. For $\tilde S_n$ (unbiased): $R(\tilde S_n) = \frac{2\sigma^4}{n-1}$. For $S_n = \frac{n-1}{n}\tilde S_n$: variance $\frac{(n-1)^2}{n^2}\cdot\frac{2\sigma^4}{n-1} = \frac{2(n-1)\sigma^4}{n^2}$ and bias $-\sigma^2/n$, so $R(S_n) = \frac{2(n-1) + 1}{n^2}\sigma^4 = \frac{(2n-1)\sigma^4}{n^2}$.
>
> *Comparison.* $R(S_n) < R(\tilde S_n)$ iff $(2n-1)(n-1) < 2n^2$ iff $2n^2 - 3n + 1 < 2n^2$ iff $3n > 1$, true for every $n \ge 1$. (Example: $n = 10$ gives $0.19\sigma^4$ against $0.222\sigma^4$.) Unbiasedness is not the same as small error.

> **Solution 9.4**
>
> Under $\sigma^2 = 0.25$, $(n-1)\tilde S_n/\sigma^2 \sim \chi^2_{14}$; as in Section 9.3, rejecting when $(n-1)\tilde S_n/0.25 > q_{0.05}(\chi^2_{14})$ has level at most 5% on all of $H_0$. The statistic is $14 \times 0.41/0.25 = 22.96$ and the threshold is $23.685$. Since $22.96 < 23.685$, do not reject. The p-value is $\mathbb{P}(\chi^2_{14} > 22.96) = 0.061$: suggestive, not conclusive. (Recall the warning of Section 9.3: this conclusion depends heavily on Gaussianity.)

> **Solution 9.5**
>
> (a) Write $T = Z/\sqrt{V/d}$ with $Z \sim \mathcal{N}(0,1)$ independent of $V \sim \chi^2_d$. Then $T^2 = Z^2/(V/d) = (Z^2/1)/(V/d)$. Here $Z^2 \sim \chi^2_1$ and it is independent of $V$ (a function of $Z$ is independent of $V$). This is Definition 9.9 with $p = 1$, $q = d$.
>
> (b) $T^2 > x^2$ iff $|T| > x$ for $x > 0$. With $x = q_{\alpha/2}(t_d)$, $\mathbb{P}(T^2 > x^2) = \mathbb{P}(|T| > x) = \alpha$ by symmetry, so $x^2$ is the $(1 - \alpha)$-quantile of $F_{1,d}$. For $d = 10$: $2.228139^2 = 4.9646$, which is $q_{0.05}(F_{1,10})$.
>
> (c) Squaring forgets the sign. The one-sided test rejects for large *positive* $T$, while large negative values of $T$ (evidence in the other direction) give the same $T^2$.

> **Solution 9.6**
>
> *Summary statistics.* $\bar X = 12.6/6 = 2.1$. Residuals: $1.0, -2.5, 0.4, 1.9, -0.9, 0.1$ (sum $0$). Sum of squares: $1 + 6.25 + 0.16 + 3.61 + 0.81 + 0.01 = 11.84$. So $\tilde S_6 = 11.84/5 = 2.368$ and $\sqrt{\tilde S_6} = 1.5388$.
>
> *Test.* $T_6 = \sqrt6 \times 2.1/1.5388 = 2.4495 \times 1.3647 = 3.343$. Threshold $q_{0.025}(t_5) = 2.571$. Reject $H_0$; p-value $2\,\mathbb{P}(t_5 > 3.343) = 0.0205$.
>
> *Interval.* Half-width $2.5706 \times 1.5388/\sqrt6 = 1.615$, so the interval is $2.1 \pm 1.615 = [0.485, 3.715]$. It excludes 0, consistent with the rejection.

> **Solution 9.7**
>
> (a) $\hat\mu = \bar X_n$ and $\hat\sigma^2 = \frac1n\sum_i (X_i - \bar X_n)^2 = S_n$ (Chapter 5).
>
> (b) Write $S = \dfrac{\sqrt n(\hat\mu - \mu)/\sigma}{\sqrt{(n\hat\sigma^2/\sigma^2)/(n-1)}}$; check: the right side equals $\sqrt n(\hat\mu - \mu)\sqrt{n-1}/\sqrt{n\hat\sigma^2} = \sqrt{n-1}(\hat\mu - \mu)/\sqrt{\hat\sigma^2}$. The numerator is $\mathcal{N}(0,1)$ because $\hat\mu \sim \mathcal{N}(\mu, \sigma^2/n)$. By Cochran's theorem, $n\hat\sigma^2/\sigma^2 \sim \chi^2_{n-1}$ and is independent of $\hat\mu$. By Definition 9.6, $S \sim t_{n-1}$.
>
> (c) Let $S_0 = \sqrt{n-1}\,\hat\mu/\sqrt{\hat\sigma^2}$ (the statistic at the boundary value 0) and $\psi = \mathbb{1}\{S_0 < -q_\alpha(t_{n-1})\}$: reject when the sample mean is significantly *below* zero. *Level.* Fix $(\mu, \sigma^2)$ with $\mu > 0$. Then $S_0 = S + \sqrt{n-1}\,\mu/\sqrt{\hat\sigma^2} > S$. Hence $\{S_0 < -q_\alpha\} \subseteq \{S < -q_\alpha\}$ and $\mathbb{P}(\psi = 1) \le \mathbb{P}(t_{n-1} < -q_\alpha) = \mathbb{P}(t_{n-1} > q_\alpha) = \alpha$ by symmetry. This holds for every $n$ and every point of $H_0$, so $\psi$ has non-asymptotic level $\alpha$. As $\mu \downarrow 0$ the bound is approached, so no smaller threshold would do.

> **Solution 9.8**
>
> *Pooled variance.* $\hat\sigma_p^2 = (10 \times 0.22 + 10 \times 0.17)/18 = 3.9/18 = 0.21667$.
>
> *Statistic.* Standard error $\sqrt{0.21667 \times (1/10 + 1/10)} = \sqrt{0.043333} = 0.20817$; $T = (8.43 - 8.07)/0.20817 = 0.36/0.20817 = 1.729$.
>
> *Decision.* $q_{0.025}(t_{18}) = 2.101 > 1.729$: do not reject. The p-value is $2\,\mathbb{P}(t_{18} > 1.729) = 0.101$, about 10%. (If "sample variance" meant the unbiased version, $\hat\sigma_p^2 = 0.195$, $T = 1.823$ and the p-value is $0.085$: same conclusion.)
>
> *Interpretation.* We cannot conclude that the calibrations *differ*. But we cannot conclude that they are *identical* either: not rejecting $H_0$ is absence of evidence, not evidence of absence. With 10 measurements each, a true difference of $0.36$ is hard to detect; the asymmetry between $H_0$ and $H_1$ of Chapter 8 is at work.

> **Solution 9.9**
>
> Write $\sigma_1^2 = c\sigma^2$ and $\sigma_2^2 = \sigma^2$ with $\sigma^2$ unknown. Then $\Delta = \hat\mu_1 - \hat\mu_2 \sim \mathcal{N}(\mu_1 - \mu_2, \sigma^2(c/n_1 + 1/n_2))$, so $Z = (\Delta - (\mu_1 - \mu_2))/\sqrt{\sigma^2(c/n_1 + 1/n_2)} \sim \mathcal{N}(0,1)$. By Cochran, $n_1\hat\sigma_1^2/(c\sigma^2) \sim \chi^2_{n_1 - 1}$ and $n_2\hat\sigma_2^2/\sigma^2 \sim \chi^2_{n_2 - 1}$, independent, so $V = \big(n_1\hat\sigma_1^2/c + n_2\hat\sigma_2^2\big)/\sigma^2 \sim \chi^2_{n_1 + n_2 - 2}$; and $V$ is independent of $Z$ as in the proof of Theorem 9.12. Let $\hat\sigma_c^2 = \big(n_1\hat\sigma_1^2/c + n_2\hat\sigma_2^2\big)/(n_1 + n_2 - 2) = \sigma^2 V/(n_1 + n_2 - 2)$. Then
>
> $\displaystyle T_c = \frac{\Delta - (\mu_1 - \mu_2)}{\sqrt{\hat\sigma_c^2\,(c/n_1 + 1/n_2)}} = \frac{Z}{\sqrt{V/(n_1 + n_2 - 2)}} \sim t_{n_1 + n_2 - 2}.$
>
> Under $H_0$, $\mu_1 - \mu_2 = 0$ and $\mathbb{1}\{|T_c| > q_{\alpha/2}(t_{n_1 + n_2 - 2})\}$ has level exactly $\alpha$. With $c = 1$, $\hat\sigma_c^2 = \hat\sigma_p^2$ and $T_c$ is the statistic of Theorem 9.12.

> **Solution 9.10**
>
> *Welch.* $\tilde S_X/n = 4.1/8 = 0.5125$ and $\tilde S_Y/m = 1.3/14 = 0.092857$; their sum is $0.605357$, so the standard error is $0.77805$ and $T = 2.1/0.77805 = 2.699$. Degrees of freedom: $N = 0.605357^2/(0.5125^2/7 + 0.092857^2/13) = 0.366457/(0.037522 + 0.000663) = 9.60$. Threshold $q_{0.025}(t_{9.60}) = 2.241$: reject. p-value $0.023$.
>
> *Conservative.* $\min(8, 14) - 1 = 7$, $q_{0.025}(t_7) = 2.365 < 2.699$: still reject. Note $7 \le 9.60 \le 20$, as the bounds of Section 9.6 require.
>
> *Pooled.* $\hat\sigma_p^2 = (7 \times 4.1 + 13 \times 1.3)/20 = (28.7 + 16.9)/20 = 2.28$, standard error $\sqrt{2.28 \times (1/8 + 1/14)} = 0.66922$, $T = 3.138$. Here the *smaller* sample has the larger variance again, and pooling again shrinks the standard error (from $0.778$ to $0.669$), overstating the evidence.

> **Solution 9.11**
>
> (a) By the CLT, $\sqrt n(\bar X_n - \lambda) \to \mathcal{N}(0, \lambda)$ (the Poisson variance is $\lambda$); by the LLN $\bar X_n \to \lambda$, and Slutsky gives $\sqrt n(\bar X_n - \lambda)/\sqrt{\bar X_n} \to \mathcal{N}(0,1)$. So $I = [\bar X_n - q_{\alpha/2}\sqrt{\bar X_n/n},\ \bar X_n + q_{\alpha/2}\sqrt{\bar X_n/n}]$ has asymptotic level $1 - \alpha$. Numbers: $\sqrt{3.4/60} = 0.23805$, half-width $1.96 \times 0.23805 = 0.4666$, $I = [2.933, 3.867]$.
>
> (b) Test: $\psi = \mathbb{1}\{\lambda_0 \notin I\}$. Under $H_0$, $\mathbb{P}(\lambda_0 \notin I) \to \alpha$, so the level is asymptotically $\alpha$. Here $3 \in I$: do not reject. Now $\lambda_0 \notin I$ iff $|\bar X_n - \lambda_0| > q_{\alpha/2}\sqrt{\bar X_n/n}$ iff $n(\bar X_n - \lambda_0)^2/\bar X_n > q_{\alpha/2}^2 = q_\alpha(\chi^2_1)$, which is Wald's test with $I(\hat\lambda) = 1/\bar X_n$. Numerically $T_n = 60 \times 0.16/3.4 = 2.824 < 3.841$, i.e. $|1.680| < 1.96$.
>
> (c) Square: $(\bar X_n - \lambda)^2 \le (q^2/n)\lambda$ with $q^2/n = 3.8415/60 = 0.064024$, i.e. $\lambda^2 - (2\bar X_n + 0.064024)\lambda + \bar X_n^2 \le 0$, i.e. $\lambda^2 - 6.864024\lambda + 11.56 \le 0$. The roots are $(6.864024 \pm \sqrt{47.11483 - 46.24})/2 = (6.864024 \pm 0.93533)/2$, giving $[2.964, 3.900]$. A value $\lambda_0$ lies outside it iff $n(\bar X_n - \lambda_0)^2/\lambda_0 > q^2$, which is Wald's test with $I(\lambda_0)$ (for the Poisson model this coincides with the score test). It also contains 3: do not reject.

> **Solution 9.12**
>
> With $I = \mathrm{diag}(1/v, 1/(2v^2))$ at $\hat v = S_n = 1.8$: $T_n = \frac{25 \times 0.62^2}{1.8} + \frac{25 \times 0.8^2}{2 \times 1.8^2} = \frac{9.61}{1.8} + \frac{16}{6.48} = 5.339 + 2.469 = 7.808$. Threshold $5.991$: reject. Exact asymptotic p-value: $e^{-7.808/2} = 0.0202$.
>
> One-parameter statistics: $\sqrt{5.339} = 2.311$ for the mean and $\sqrt{2.469} = 1.571$ for the variance. The mean alone would be rejected at 5% ($2.311 > 1.96$), the variance alone not; the joint test pools both pieces of evidence against $\chi^2_2$.

> **Solution 9.13**
>
> (a) With $\sigma^2$ known, $\ell_n(\mu) = \text{const} - \frac{1}{2\sigma^2}\sum_i (X_i - \mu)^2 = \text{const}' - \frac{n}{2\sigma^2}(\bar X_n - \mu)^2$, expanding around $\bar X_n$. The MLE is $\bar X_n$; the constrained maximum is at $\mu_0$. So $T_n^{LR} = 2\cdot\frac{n}{2\sigma^2}(\bar X_n - \mu_0)^2 = n(\bar X_n - \mu_0)^2/\sigma^2$. The Fisher information is $I(\mu) = 1/\sigma^2$ (constant), so Wald's statistic is the same number. Under $H_0$, $\sqrt n(\bar X_n - \mu_0)/\sigma \sim \mathcal{N}(0,1)$ exactly, so $T_n \sim \chi^2_1$ exactly. Because $\ell_n$ is exactly quadratic, the parabola of Section 9.8 *is* the log-likelihood.
>
> (b) $q_{\alpha/2}(t_{n-1}) \to q_{\alpha/2}(\mathcal{N}(0,1)) = z$, because $t_{n-1} \to \mathcal{N}(0,1)$ (Proposition 9.8(b)) and the Gaussian distribution function is continuous and strictly increasing. Write $x_n = q_{\alpha/2}(t_{n-1})^2 \to z^2$. Then $c_n = n\log(1 + x_n/(n-1)) = \frac{n}{n-1}x_n\cdot\frac{\log(1 + u_n)}{u_n}$ with $u_n = x_n/(n-1) \to 0$, and $\log(1+u)/u \to 1$ as $u \to 0$. So $c_n \to z^2 = q_\alpha(\chi^2_1)$. Numbers at $\alpha = 0.05$: $n = 30$: $30\log(1 + 2.0452^2/29) = 4.042$; $n = 100$: $100\log(1 + 1.9842^2/99) = 3.900$; the limit is $3.841$.

> **Solution 9.14**
>
> *Model.* $d = 2$ parameters. Up to constants, $\ell(\lambda_A, \lambda_B) = n_1(\bar X\log\lambda_A - \lambda_A) + n_2(\bar Y\log\lambda_B - \lambda_B)$. The null $\lambda_A = \lambda_B$ is a line through the origin, an affine subspace of dimension $r = 1$, so the limit is $\chi^2_{d - r} = \chi^2_1$.
>
> *Maxima.* Unconstrained: $\hat\lambda_A = \bar X = 12.4$, $\hat\lambda_B = \bar Y = 10.9$. Constrained (common $\lambda$): maximize $(n_1\bar X + n_2\bar Y)\log\lambda - (n_1 + n_2)\lambda$, giving the pooled mean $\hat\lambda_0 = (372 + 436)/70 = 11.5429$.
>
> *Statistic.* $T_n = 2[n_1\bar X\log(\bar X/\hat\lambda_0) + n_2\bar Y\log(\bar Y/\hat\lambda_0) - n_1(\bar X - \hat\lambda_0) - n_2(\bar Y - \hat\lambda_0)]$, and the last two terms cancel because $n_1\bar X + n_2\bar Y = (n_1 + n_2)\hat\lambda_0$. So $T_n = 2[372\log(1.07426) + 436\log(0.94431)] = 2[26.646 - 24.984] = 3.323$, p-value $0.068$. Do not reject at 5%.
>
> *Implicit test.* Theorem 9.15 is stated for one sample size; with two samples the same argument as in Proposition 9.11 (independent CLTs, Slutsky) applies. A single Poisson observation has variance $\lambda$, so the estimated variance of $\bar X - \bar Y$ is $\bar X/n_1 + \bar Y/n_2 = 0.41333 + 0.2725 = 0.68583$, so $T = 1.5^2/0.68583 = 3.281$, p-value $0.070$. Same decision; the two statistics differ by about 1%.

> **Solution 9.15**
>
> *Test.* $g(\mu, v) = \mu - \sqrt v$, $\nabla g = (1, -1/(2\sqrt v))^\top$, $\Sigma = \mathrm{diag}(v, 2v^2)$, so $\Gamma = v + \frac{1}{4v}\cdot 2v^2 = \frac32 v$. By Theorem 9.15, $Z_n = \sqrt n\,(\bar X_n - \sqrt{S_n})/\sqrt{1.5\,S_n}$ is asymptotically $\mathcal{N}(0,1)$ at any $\theta$ with $\mu = \sigma$. Reject $H_0: \mu > \sigma$ when $Z_n < -1.645$. Level: at $\mu = \sigma$ the rejection probability tends to 5%; at any $\mu > \sigma$, $Z_n \to +\infty$ in probability, so it tends to 0. The p-value is $\Phi(Z_n)$, computed at the boundary.
>
> *First data set.* $\sqrt{5.20} = 2.2804$, $\bar X_n - \sqrt{S_n} = 0.1296$, standard error $\sqrt{1.5 \times 5.20/100} = 0.27928$, $Z_n = 0.464$, p-value $\Phi(0.464) = 0.679$. No evidence against $H_0$.
>
> *Second data set.* $\sqrt{15.95} = 3.9937$, difference $-0.7137$, standard error $\sqrt{1.5 \times 15.95/100} = 0.48913$, $Z_n = -1.459$, p-value $\Phi(-1.459) = 0.072$. At 5%: $-1.459 > -1.645$, do not reject. At 10%: $-1.459 < -1.282$, reject.

> **Solution 9.16**
>
> Let $X$ = "in a relationship", $Y$ = "happy". Then $\hat p = (205 + 301)/1000 = 0.506$, $\hat q = (205 + 179)/1000 = 0.384$, $\hat r = 0.205$, $\hat p\hat q = 0.194304$, so $\hat r - \hat p\hat q = 0.010696$.
>
> *Null-simplified variance.* $\hat V = 0.506 \times 0.384 \times 0.494 \times 0.616 = 0.059127$, $\sqrt{\hat V} = 0.24316$. Statistic $\sqrt{1000} \times 0.010696/0.24316 = 31.623 \times 0.043988 = 1.391$. Since $1.391 < 1.96$, do not reject independence. p-value $2\,\mathbb{P}(Z > 1.391) = 0.164$.
>
> *General variance.* Plugging $(\hat p, \hat q, \hat r)$ into the full formula for $V$ of Section 9.10 gives $0.058983$, statistic $1.393$, p-value $0.164$. The two versions agree to three decimals, as they should when the data are close to $H_0$.

> **Solution 9.17**
>
> (a) False. The exact $t_{n-1}$ law requires Gaussian data (Cochran's theorem). For other distributions with finite variance the level is only *asymptotically* $\alpha$ (Section 9.5).
>
> (b) True. $\Theta_0 \subseteq \Theta$, so $\max_{\Theta}\ell_n \ge \max_{\Theta_0}\ell_n$.
>
> (c) False. They are asymptotically equivalent under $H_0$, but can disagree for a given sample. Poisson, $\lambda_0 = 4$, $n = 50$, $\bar X_n = 4.58$: with $I(\hat\lambda)$, $50 \times 0.3364/4.58 = 3.672 < 3.841$ (do not reject); with $I(\lambda_0)$, $50 \times 0.3364/4 = 4.205 > 3.841$ (reject).
>
> (d) True. The degrees of freedom are $d - r$, the number of pinned coordinates: $r = 2$ free, $d - r = 3$.
>
> (e) False. Not rejecting means the data are compatible with equality, not that equality is established; a small sample may simply lack power (Solution 9.8).

## 9.13 Summary

The chapter turned the asymptotic recipe of Chapter 8 into a toolbox. Its first half is *exact* and Gaussian. Sums of squared standard Gaussians give the chi-square family; Cochran's theorem, proved by rotating the data so that one axis is the constant direction, shows that for a Gaussian sample the mean and the sample variance are independent and that $nS_n/\sigma^2 \sim \chi^2_{n-1}$, one degree of freedom being spent on estimating the mean. Dividing a Gaussian by the square root of an independent chi-square over its degrees of freedom gives Student's $t$, and the studentized mean is exactly $t_{n-1}$. This yields Student's test, exact for every $n$ but only as trustworthy as the Gaussian assumption, and its two-sample versions: the pooled test (exact, equal variances) and Welch's approximation (unequal variances).

The second half is *asymptotic* and general. Wald's test standardizes the MLE with the square root of the Fisher information and measures its squared length: a distance in the geometry the information defines, compared with $\chi^2_d$. The likelihood ratio test compares the maximized log-likelihood with and without the constraints of $H_0$; by Wilks' theorem twice the gap is asymptotically $\chi^2_{d-r}$, one degree of freedom per constraint. Implicit hypotheses $g(\theta) = 0$ are tested by passing any asymptotically normal estimator through the delta method, giving $\chi^2_k$. In one dimension all of them reduce to comparing an asymptotically Gaussian statistic with $q_{\alpha/2}$.

- $\chi^2_d$: law of $\|\mathbf{Z}\|^2$, mean $d$, variance $2d$; $\chi^2_2$ is exponential with parameter $1/2$.
- Cochran: $\bar X_n \perp\!\!\!\perp S_n$ and $nS_n/\sigma^2 \sim \chi^2_{n-1}$ for Gaussian samples.
- $t_d = Z/\sqrt{V/d}$; $\sqrt{n-1}(\bar X_n - \mu)/\sqrt{S_n} \sim t_{n-1}$; heavier tails than $\mathcal{N}(0,1)$, which it approaches as $d \to \infty$; $T^2 \sim F_{1,d}$.
- Student's test: exact level, small samples allowed; requires Gaussian data.
- Two samples: standardize $\bar X - \bar Y$ by $\sqrt{\sigma_X^2/n + \sigma_Y^2/m}$ or an estimate; pooled $t_{n_1 + n_2 - 2}$ if variances are equal, Welch's $t_N$ otherwise.
- Wald: $n(\hat\theta - \theta_0)^\top I(\hat\theta)(\hat\theta - \theta_0) \to \chi^2_d$.
- LRT: $2(\ell_n(\hat\theta) - \ell_n(\hat\theta^c)) \to \chi^2_{d-r}$; Student's test is the exact LRT for a Gaussian mean.
- Implicit: $n\,g(\hat\theta)^\top\Gamma(\hat\theta)^{-1}g(\hat\theta) \to \chi^2_k$ with $\Gamma = \nabla g^\top\Sigma\nabla g$.
- Asymptotic tests can be anti-conservative in small samples; prefer an exact test when one exists.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet. Course page: [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture slides, Chapter 5 "Parametric hypothesis testing", slides 19 to 27 and 32 to 37: "The $\chi^2$ distributions", "Student's T distributions", "Wald's test (1)" and "(2)", "Likelihood ratio test (1)" and "(2)", "Testing implicit hypotheses (1)" to "(3)", "The Gaussian case: Student's test (1)" to "(3)", "Two-sample test: large sample case (1)" and "(2)", "Two-sample T-test". Primary source for Definitions 9.1 and 9.6, Theorems 9.3, 9.7, 9.13, 9.14, 9.15, Propositions 9.10 and 9.11, and the Welch formula. (Slides 28 to 31, the multinomial chi-square test, belong to Chapter 10.)
- Lecture video transcript on the chi-square distribution, Student's distribution, Wald's test and the likelihood ratio test: the derivation of the studentized mean and the $n$ versus $n - 1$ normalization; the history of Gosset; the comparison of $t_d$ with the Gaussian for $d = 50$ down to 1 and the rule of thumb about 50 observations; the matrix square root and pivotal statistics; $I(\hat\theta)$ versus $I(\theta_0)$; Wald's test as a geometry; the likelihood ratio principle, the Neyman-Pearson remark and the constrained MLE; the on-the-spot discussion of the degrees of freedom of the LRT; implicit hypotheses and the reduction to a Gaussian test when $k = 1$. Primary.
- Lecture video transcript on type I and type II errors, level, power and p-values (its final part): the chi-square distribution, its mean and variance, Cochran's theorem for the sample variance, the variance test remark and $\chi^2_2 = \mathrm{Exp}(1/2)$. Primary for Sections 9.2 and 9.3.
- Lecture video transcript of the following lecture (recap of Student's test): use of $t$ tests in software, the non-asymptotic advantage and the Gaussianity drawback, and the need to test Gaussianity. Primary for Section 9.5.
- Lecture video transcript on linear regression (tests on several coefficients): the Fisher distribution as a ratio of independent chi-squares and $T^2 \sim F_{1,q}$. Used for Definition 9.9.
- Problem Set 5, Problem 1 (confidence interval and test for a Poisson parameter): Exercise 11 adapted from it. Problem 2 (comparing two means, two instruments): Section 9.6, Theorem 9.12 and Exercise 8 adapted from it. Problem 3 (implicit hypotheses $\mu > \sigma$): Exercise 15 adapted from it.
- Problem Set 6, Problem 2 (a Student one-sided test): Proposition 9.10(b) and Exercise 7 adapted from it. Problem 3 (test of independence for Bernoulli variables): Section 9.10 and Exercise 16 adapted from it.
- Cross-references within this book: Chapter 2 (Slutsky's theorem, continuous mapping, CLT), Chapter 3 (bias of the sample variance), Chapter 4 (Gaussian quantiles), Chapter 5 (Gaussian MLE, KL divergence), Chapter 6 (Theorem 6.9, Corollary 6.11, Fisher information of the Gaussian and Poisson models), Chapter 7 (method of moments), Chapter 8 (tests, level, p-values, one-sided nulls), Chapter 10 (goodness of fit, multinomial and independence chi-square tests), Chapter 11 (regression).

Supplementary (beyond the course, marked as such in the text): the density derivation in Proposition 9.2(c); the projection form of Cochran's theorem (Theorem 9.5); the variance and density of $t_d$; the Behrens-Fisher name, Satterthwaite's moment-matching derivation of Welch's degrees of freedom and the bounds on $N$; the paired-data warning; the name "score test"; the exact Gaussian verification of the LRT degrees of freedom and the exact true-level curves of the last figure of Section 9.8; the KL form of the Bernoulli LRT statistic; the identity with the $2 \times 2$ chi-square statistic. Standard references: E. L. Lehmann and J. P. Romano, *Testing Statistical Hypotheses*, 3rd ed. (Springer, 2005), Chapters 3 to 5 and 12; A. W. van der Vaart, *Asymptotic Statistics* (Cambridge University Press, 1998), Chapter 16. All numerical examples are the author's except the data of Exercises 8, 15 and 16, which come from the problem sets.
