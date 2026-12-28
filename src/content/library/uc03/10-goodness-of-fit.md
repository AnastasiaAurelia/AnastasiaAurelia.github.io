## 10.1 Does the data come from this distribution?

Every test in Chapters 8 and 9 started from a model. Student's test assumed Gaussian data and asked about the mean; Wald's test assumed a regular parametric family and asked about its parameter. The model itself was never on trial. But the model is often the weakest link. Student's test has an exact level only if the observations really are Gaussian; a regression analysis (Chapter 11) computes its $t$ and $F$ tests on the assumption that the noise is Gaussian; an insurance company prices policies on the assumption that the number of claims of a customer is Poisson. If the assumption is wrong, every number computed from it inherits the error.

The lecture slides of 18.650 list three typical questions. Given i.i.d. copies $X_1, \ldots, X_n$ of a random variable $X$:

- Does $X$ have the distribution $\mathcal{N}(0, 1)$? (The slides add "cf. Student's T distribution": this is what one must check before using Student's test.)
- Does $X$ have the uniform distribution $\mathcal{U}([0, 1])$? (The slides add "cf. p-value under $H_0$".)
- Does $X$ have the probability mass function $p_1 = 0.3$, $p_2 = 0.5$, $p_3 = 0.2$ on three values?

These are **goodness-of-fit tests**: we want to know whether a hypothesized distribution is a good fit for the data. The second question deserves a word. Chapter 8 showed that the p-value of a test with a continuous statistic is uniformly distributed on $[0, 1]$ when the null hypothesis is true. In the lecture, Rigollet turns this into a way of auditing somebody else's test: simulate many data sets under the null, compute the p-value of each, and check whether the resulting sample of p-values looks uniform. That check is a goodness-of-fit test.

The slides single out the key characteristic of these tests: **no parametric modeling**. The question is not "is the mean equal to 25?" or "is the proportion of heads larger than one half?", but "is the distribution this one?". The alternative contains every other distribution on the real line, a set far too large to be indexed by a finite-dimensional parameter. A goodness-of-fit test therefore needs a statistic that captures the whole distribution, not one or two of its moments. For a real random variable the natural object is the cumulative distribution function (cdf), $F(t) = \mathbb{P}(X \le t)$, which determines the distribution completely. Most of this chapter is about estimating $F$ by its empirical counterpart and measuring how far the estimate is from a hypothesized $F^0$.

Two features make goodness of fit unusual among testing problems, and the lecture is frank about both.

**Who wants to reject?** In Chapter 8 the null hypothesis was the status quo and the analyst usually hoped to reject it: the drug works, the coin is biased. Here the null is "the data are Gaussian", and the analyst usually hopes *not* to reject, because a rejection closes the door on the convenient Gaussian methods. Rigollet calls a goodness-of-fit test for normality something like the flat fee to enter the Gaussian world. Failing to reject is not evidence that the model is true; it only says the data are not inconsistent with it at the chosen level.

**Low power is the rule.** There are so many ways of not being Gaussian that no test can be powerful against all of them. With a small sample, a goodness-of-fit test will fail to reject almost anything that has roughly the right shape. With a huge sample, it will reject almost every real data set, because no real distribution is exactly Gaussian. The visual check of Section 10.7 is the lecture's answer to the first problem; good judgment about what deviations matter is the answer to the second.

The chapter follows the course. Section 10.2 treats a finite sample space, where the distribution is a probability vector and Pearson's chi-square statistic tests a fully specified vector. Section 10.3 lets the null be a parametric family and bins continuous data. Section 10.4 introduces the empirical cdf and its limit theorems, including Glivenko–Cantelli and the Brownian bridge. Section 10.5 builds the Kolmogorov–Smirnov test on Donsker's theorem, and Section 10.6 shows why plugging in estimated parameters requires the Kolmogorov–Lilliefors correction. Section 10.7 develops quantile-quantile plots. Sections 10.8 and 10.9 follow Problem Set 7 to a two-sample Kolmogorov–Smirnov test and a rank test of independence. Section 10.10 collects the practical lessons.

## 10.2 The chi-square test for a finite sample space

### The model of all distributions on K points

Suppose each observation takes one of $K$ values $a_1, \ldots, a_K$: the face of a die, a zodiac sign, a racial group recorded on a jury list, a letter grade. The space is $E = \{a_1, \ldots, a_K\}$. A distribution on $E$ is a vector of probabilities, and the course writes the set of all of them as the **probability simplex**

$$
\Delta_K = \Big\{ \mathbf{p} = (p_1, \ldots, p_K) \in (0, 1)^K : \sum_{j=1}^K p_j = 1 \Big\},
$$

with $\mathbb{P}_{\mathbf{p}}(X = a_j) = p_j$. (The slides use the open interval $(0, 1)$, which excludes zero probabilities; we keep that convention, so every value has positive probability.) The model $(E, (\mathbb{P}_{\mathbf{p}})_{\mathbf{p} \in \Delta_K})$ contains *every* distribution on $E$. It has $K$ coordinates but only $K - 1$ free parameters, because the coordinates must add to 1.

Given i.i.d. observations $X_1, \ldots, X_n \sim \mathbb{P}_{\mathbf{p}}$ with $\mathbf{p}$ unknown, and a fixed $\mathbf{p}^0 \in \Delta_K$, we want to test

$$
H_0 : \mathbf{p} = \mathbf{p}^0 \qquad \text{versus} \qquad H_1 : \mathbf{p} \ne \mathbf{p}^0
$$

with asymptotic level $\alpha$. With $\mathbf{p}^0 = (1/K, \ldots, 1/K)$ we are testing whether the distribution is uniform on $E$, the "center of the simplex" as the lecture puts it.

### The MLE and its central limit theorem

Let $N_j = \#\{i : X_i = a_j\}$ be the number of observations equal to $a_j$. The likelihood is $L_n(\mathbf{p}) = p_1^{N_1}p_2^{N_2}\cdots p_K^{N_K}$, and the slides record that the MLE, the maximizer of $\log L_n$ under the constraint $\sum_j p_j = 1$, is the vector of sample proportions

$$
\hat p_j = \frac{N_j}{n} = \frac1n\sum_{i=1}^n \mathbb{1}\{X_i = a_j\}, \qquad j = 1, \ldots, K .
$$

(A one-line check by Lagrange multipliers: maximizing $\sum_j N_j \log p_j - \lambda(\sum_j p_j - 1)$ gives $N_j/p_j = \lambda$, so $p_j \propto N_j$, and the constraint forces $p_j = N_j/n$. This assumes every $N_j \ge 1$; if some cell is empty, the maximizer has $\hat p_j = 0$ on the boundary of the simplex, outside the open set $\Delta_K$ of the slides, and the formula $\hat p_j = N_j/n$ still holds.)

The vector $\hat{\mathbf{p}}$ is an average. Write $\mathbf{e}(X_i) \in \mathbb{R}^K$ for the indicator vector of observation $i$: its $j$-th coordinate is $\mathbb{1}\{X_i = a_j\}$, so exactly one coordinate equals 1. Then $\hat{\mathbf{p}} = \frac1n\sum_i \mathbf{e}(X_i)$ is the average of i.i.d. random vectors, and the multivariate central limit theorem applies.

> **Proposition 10.1 (CLT for the sample proportions)**
>
> If $\mathbf{p}$ is the true probability vector, then
>
> $\displaystyle \sqrt n\,(\hat{\mathbf{p}} - \mathbf{p}) \xrightarrow[n \to \infty]{(d)} \mathcal{N}_K(0, \Sigma), \qquad \Sigma = \mathrm{diag}(\mathbf{p}) - \mathbf{p}\mathbf{p}^\top$.
>
> The matrix $\Sigma$ is singular: $\Sigma\mathbf{1} = 0$, where $\mathbf{1} = (1, \ldots, 1)$.

**Proof.** The mean of $\mathbf{e}(X)$ is $\mathbf{p}$, since $\mathbb{E}[\mathbb{1}\{X = a_j\}] = p_j$. For the second moments, $\mathbb{1}\{X = a_j\}\mathbb{1}\{X = a_k\}$ equals $\mathbb{1}\{X = a_j\}$ if $j = k$ and 0 otherwise (the observation cannot take two values), so $\mathbb{E}[\mathbf{e}\mathbf{e}^\top] = \mathrm{diag}(\mathbf{p})$. The covariance matrix is $\mathbb{E}[\mathbf{e}\mathbf{e}^\top] - \mathbf{p}\mathbf{p}^\top = \Sigma$, and the multivariate CLT gives the limit. Finally $\Sigma\mathbf{1} = \mathrm{diag}(\mathbf{p})\mathbf{1} - \mathbf{p}(\mathbf{p}^\top\mathbf{1}) = \mathbf{p} - \mathbf{p}\cdot 1 = 0$. ∎

The singularity has a plain meaning: the coordinates of $\hat{\mathbf{p}} - \mathbf{p}$ always add up to $1 - 1 = 0$, so the fluctuation vector lives in the hyperplane $\mathbf{1}^\perp$ and has no variance in the direction $\mathbf{1}$. This is exactly the obstacle announced at the end of Chapter 9. Wald's test (Theorem 9.13) would form $n(\hat{\mathbf{p}} - \mathbf{p}^0)^\top\Sigma^{-1}(\hat{\mathbf{p}} - \mathbf{p}^0)$, and $\Sigma^{-1}$ does not exist. Equivalently, the Fisher information of the model written in the $K$ coordinates is not invertible, because the constraint removes one degree of freedom. The lecture mentions two ways out: reparametrize by $(p_1, \ldots, p_{K-1})$ with $p_K = 1 - p_1 - \cdots - p_{K-1}$, or remove the non-invertible part of the matrix. The second route leads to a famous statistic.

### Pearson's statistic and the chi-square theorem

> **Theorem 10.2 (the chi-square test, simple null)**
>
> Let
>
> $\displaystyle T_n = n\sum_{j=1}^K \frac{(\hat p_j - p_j^0)^2}{p_j^0}$.
>
> If $H_0: \mathbf{p} = \mathbf{p}^0$ is true, then $T_n \xrightarrow{(d)} \chi^2_{K-1}$ as $n \to \infty$. Consequently the **chi-square test** $\psi_\alpha = \mathbb{1}\{T_n > q_\alpha(\chi^2_{K-1})\}$ has asymptotic level $\alpha$, and its asymptotic p-value is $\mathbb{P}(Z > T_n \mid T_n)$ for $Z \sim \chi^2_{K-1}$ independent of the data.

Recall the convention of Chapter 9: $q_\alpha(D)$ is the $(1 - \alpha)$-quantile of $D$, with probability $\alpha$ to its right.

**Proof.** Let $D = \mathrm{diag}(\mathbf{p}^0)^{-1/2}$, the diagonal matrix with entries $1/\sqrt{p_j^0}$, and set $\mathbf{Y}_n = \sqrt n\,D(\hat{\mathbf{p}} - \mathbf{p}^0)$. Its $j$-th coordinate is $\sqrt n(\hat p_j - p_j^0)/\sqrt{p_j^0}$, so $T_n = \|\mathbf{Y}_n\|^2$.

*Step 1: the limit of $\mathbf{Y}_n$.* Under $H_0$, Proposition 10.1 and the fact that a fixed matrix times a convergent sequence converges (continuous mapping) give $\mathbf{Y}_n \xrightarrow{(d)} \mathcal{N}_K(0, D\Sigma D)$. Compute the covariance: $D\,\mathrm{diag}(\mathbf{p}^0)\,D = I_K$, and $D\mathbf{p}^0 = \mathbf{u}$ with $u_j = p_j^0/\sqrt{p_j^0} = \sqrt{p_j^0}$. Hence

$$
D\Sigma D = I_K - \mathbf{u}\mathbf{u}^\top, \qquad \|\mathbf{u}\|^2 = \sum_j p_j^0 = 1 .
$$

*Step 2: this covariance is a projection.* Since $\mathbf{u}$ is a unit vector, $P = I_K - \mathbf{u}\mathbf{u}^\top$ is the orthogonal projection onto the hyperplane $\mathbf{u}^\perp$, which has dimension $K - 1$. (Check: $P\mathbf{u} = \mathbf{u} - \mathbf{u}(\mathbf{u}^\top\mathbf{u}) = 0$, and $P\mathbf{v} = \mathbf{v}$ whenever $\mathbf{u}^\top\mathbf{v} = 0$.)

*Step 3: the squared norm.* Let $\mathbf{Z} \sim \mathcal{N}_K(0, I_K)$. The vector $P\mathbf{Z}$ is Gaussian with covariance $PP^\top = P^2 = P$, so it has the same law as the limit $\mathbf{Y}$ of $\mathbf{Y}_n$. Apply Cochran's theorem in its projection form (Theorem 9.5) to the decomposition $\mathbb{R}^K = \mathbf{u}^\perp \oplus \mathrm{span}(\mathbf{u})$: $\|P\mathbf{Z}\|^2 \sim \chi^2_{K-1}$.

*Step 4: continuous mapping.* The map $\mathbf{y} \mapsto \|\mathbf{y}\|^2$ is continuous, so $T_n = \|\mathbf{Y}_n\|^2 \xrightarrow{(d)} \|\mathbf{Y}\|^2 \sim \chi^2_{K-1}$. Because $\chi^2_{K-1}$ has a continuous cdf, $\mathbb{P}(T_n > q_\alpha) \to \alpha$. ∎

Three remarks connect the proof with the lecture.

**Why divide by $p_j^0$ and not by something else.** Rigollet stresses that the formula is usually learned as a black box, and that the derivation explains why the normalization is $p_j^0$ rather than $(p_j^0)^2$, $\sqrt{p_j^0}$ or 1. The weights $1/p_j^0$ are exactly what turns the covariance into a projection in Step 1. Any other weights would produce a limit that is a weighted sum of squared Gaussians, not a chi-square.

**The "pseudoinverse".** In the lecture, a student asks for the name of the matrix that replaced the missing inverse; the answer is that it is a pseudoinverse of the asymptotic covariance matrix. The statement can be made precise. Write $G = \mathrm{diag}(\mathbf{p}^0)^{-1} = D^2$, so that $T_n = n(\hat{\mathbf{p}} - \mathbf{p}^0)^\top G(\hat{\mathbf{p}} - \mathbf{p}^0)$. Then

$$
\Sigma G \Sigma = (I - \mathbf{p}^0\mathbf{1}^\top)(\mathrm{diag}(\mathbf{p}^0) - \mathbf{p}^0\mathbf{p}^{0\top}) = \mathrm{diag}(\mathbf{p}^0) - \mathbf{p}^0\mathbf{p}^{0\top} - \mathbf{p}^0\mathbf{p}^{0\top} + \mathbf{p}^0(\mathbf{1}^\top\mathbf{p}^0)\mathbf{p}^{0\top} = \Sigma ,
$$

which is the defining identity of a *generalized inverse*. (The first factor uses $\Sigma G = \mathrm{diag}(\mathbf{p}^0)G - \mathbf{p}^0\mathbf{p}^{0\top}G = I - \mathbf{p}^0\mathbf{1}^\top$.) Moreover, for any vector $\mathbf{v}$ whose coordinates add to zero, such as $\hat{\mathbf{p}} - \mathbf{p}^0$, the quadratic form $\mathbf{v}^\top G\mathbf{v}$ equals $\mathbf{v}^\top\Sigma^{+}\mathbf{v}$ with $\Sigma^{+}$ the Moore–Penrose pseudoinverse (Exercise 4). So the lecture's description is exact: Pearson's statistic is Wald's statistic with the inverse replaced by the pseudoinverse.

**Observed and expected counts.** Multiply out: $n(\hat p_j - p_j^0)^2/p_j^0 = (N_j - np_j^0)^2/(np_j^0)$. Writing $O_j = N_j$ for the observed count and $E_j = np_j^0$ for the count expected under $H_0$,

$$
T_n = \sum_{j=1}^K \frac{(O_j - E_j)^2}{E_j},
$$

the "observed minus expected, squared, over expected" form found in every textbook. This is **Pearson's chi-square statistic** (Karl Pearson, 1900).

> **Worked example 10.1: is the die fair?**
>
> A die is rolled $n = 300$ times. The faces 1 to 6 come up $38, 55, 47, 61, 42, 57$ times. Test at level 5% whether the die is fair, $\mathbf{p}^0 = (1/6, \ldots, 1/6)$.
>
> *Expected counts.* $E_j = 300/6 = 50$ for every face.
>
> *Statistic.* The deviations $O_j - E_j$ are $-12, 5, -3, 11, -8, 7$ (they add to 0, as they must). Their squares are $144, 25, 9, 121, 64, 49$, which add to 412. So $T_n = 412/50 = 8.24$.
>
> *Threshold.* There are $K = 6$ cells, so the limit is $\chi^2_5$, with $q_{0.05}(\chi^2_5) = 11.07$.
>
> *Decision.* $8.24 < 11.07$: do not reject. The asymptotic p-value is $\mathbb{P}(\chi^2_5 > 8.24) = 0.143$. A face that comes up 61 times out of 300 instead of 50 looks suspicious on its own, but with six faces some deviation of that size is expected by chance.
>
> *Sanity check.* $\mathbb{E}[\chi^2_5] = 5$, and the chi-square limit implies that under $H_0$ a value of $T_n$ around 5 is typical. Our 8.24 is somewhat large but well inside the bulk.

The lecture opens with two real examples of this kind: the zodiac signs of 256 heads of Fortune 500 companies, tested against the uniform distribution on 12 signs (expected count $256/12 = 21.33$ per sign; Pisces, with 29, stands out), and the racial composition of 275 jurors compared with census proportions. Rigollet leaves the jury computation as an invitation; Exercises 2 and 3 work through versions of both.

### When is the chi-square approximation good?

Theorem 10.2 is asymptotic, and the approximation is poor when some expected counts $np_j^0$ are small: a cell with expected count 0.5 contributes $(O_j - 0.5)^2/0.5$, which jumps to 0.5, 0.5, 4.5, 12.5 as $O_j$ goes from 0 to 3, a very non-Gaussian quantity. The lecture's advice for binning (next section) is not to use a single bin and not to make bins so small that they are nearly empty. A widely used rule of thumb (beyond the course) asks for every expected count to be at least 5; when it fails, merge neighbouring cells or compute the exact null distribution by simulation, which is easy because under a simple $H_0$ the data distribution is completely known.

## 10.3 Testing a parametric family, and binning

### Composite null hypotheses

The probabilities $\mathbf{p}^0$ in the examples above came, as the lecture puts it, out of a hat: the census, or the symmetry of a die. More often the question is whether the data come from *some* member of a parametric family. Is the number of girls in a three-child family binomial? Is the number of insurance claims of a customer Poisson? We know the family but not the parameter.

The slides set this up as follows. Let $X_1, \ldots, X_n$ be i.i.d. on a finite space $E = \{a_1, \ldots, a_K\}$ with unknown distribution $\mathbb{P}$, and let $(\mathbb{P}_\theta)_{\theta \in \Theta}$ be a parametric family of distributions on $E$, $\Theta \subseteq \mathbb{R}^d$. Set

$$
p_j(\theta) = \mathbb{P}_\theta(Y = a_j) \ \text{ for } Y \sim \mathbb{P}_\theta, \qquad p_j = \mathbb{P}(X_1 = a_j) .
$$

We test

$$
H_0 : \mathbb{P} \in (\mathbb{P}_\theta)_{\theta \in \Theta} \qquad \text{versus} \qquad H_1 : \mathbb{P} \notin (\mathbb{P}_\theta)_{\theta \in \Theta},
$$

that is, whether the statistical model $(E, (\mathbb{P}_\theta)_{\theta \in \Theta})$ fits the data. $H_0$ says: there is some $\theta \in \Theta$ with $p_j = p_j(\theta)$ for every $j$. For example, on $E = \{0, 1, \ldots, m\}$ the family $(\mathrm{Bin}(m, p))_{p \in (0, 1)}$ has $p_j(p) = \binom{m}{j}p^j(1 - p)^{m-j}$ and $d = 1$.

The lecture makes a point worth repeating: the binomial here is only a recipe for producing the test probabilities. The experiment is multinomial (each observation falls in one of $K$ cells); the family tells us which probability vectors are allowed under the null.

### The statistic and its degrees of freedom

Let $\hat\theta$ be the MLE of $\theta$ computed as if $H_0$ were true. If $H_0$ holds, both $\hat p_j$ and $p_j(\hat\theta)$ estimate the same $p_j$, so they should be close. The slides define

$$
T_n = n\sum_{j=1}^K \frac{\big(\hat p_j - p_j(\hat\theta)\big)^2}{p_j(\hat\theta)} .
$$

> **Theorem 10.3 (the chi-square test, composite null)**
>
> Under some technical assumptions, if $H_0$ is true, then $T_n \xrightarrow{(d)} \chi^2_{K-d-1}$ as $n \to \infty$, where $d$ is the dimension of the parameter ($\Theta \subseteq \mathbb{R}^d$, $d < K - 1$). The test $\psi_\alpha = \mathbb{1}\{T_n > q_\alpha(\chi^2_{K-d-1})\}$ has asymptotic level $\alpha$, with asymptotic p-value $\mathbb{P}(Z > T_n \mid T_n)$, $Z \sim \chi^2_{K-d-1}$.

The course states this theorem without proof, and so do we; the proof combines the argument of Theorem 10.2 with a Taylor expansion of $p_j(\hat\theta)$ around the true $\theta$, and the "technical assumptions" are the regularity conditions that make the MLE asymptotically normal (Theorem 6.9) plus smoothness and full rank of $\theta \mapsto \mathbf{p}(\theta)$. What we can do is understand why each estimated parameter costs exactly one degree of freedom.

**The geometry of degrees of freedom.** Rigollet's explanation is a picture. The simplex $\Delta_K$ has dimension $K - 1$. A simple null is one point of it, and the data can deviate from that point in $K - 1$ independent directions: $\chi^2_{K-1}$. A parametric family is a $d$-dimensional surface inside the simplex, $\{\mathbf{p}(\theta) : \theta \in \Theta\}$. Fitting $\hat\theta$ moves the reference point along the surface to the member closest to the data, which absorbs any deviation *along* the surface. Only deviations *away* from the surface remain, and there are $K - 1 - d$ such directions. The bigger the family, the harder it is to be outside it; in the extreme case where the family is the whole simplex ($d = K - 1$) there is no way to violate $H_0$ and nothing to test, which is why the theorem requires $d < K - 1$.

The figure shows the smallest interesting case: $K = 3$ cells, the binomial family $\mathrm{Bin}(2, p)$, $d = 1$. The simplex is a triangle, the family is a curve inside it, and $K - d - 1 = 1$.

<!-- visual:f10-1 -->

In the figure, each point of the triangle is a probability vector $(p_0, p_1, p_2)$ for the number of successes in two trials. The curve is the set of binomial vectors $((1-p)^2, 2p(1-p), p^2)$, $0 < p < 1$. A data point $\hat{\mathbf{p}}$ is compared with the nearest binomial vector $\mathbf{p}(\hat p)$; the remaining gap is essentially one-dimensional, perpendicular to the curve. Notice that the curve does not fill the triangle: for example $(0.5, 0, 0.5)$, "two successes or none, never one", is not binomial for any $p$. Exercise 6 is the three-child version of this test.

**Beyond the course: which MLE?** For Theorem 10.3 to hold with $K - d - 1$ degrees of freedom, $\hat\theta$ should be the MLE of the model *as seen through the cells*, that is, the maximizer of $\prod_j p_j(\theta)^{N_j}$. When the cells are exactly the points of $E$ this is the ordinary MLE. When values have been grouped into bins (next subsection) and $\hat\theta$ is instead computed from the ungrouped data, the limit lies between $\chi^2_{K-d-1}$ and $\chi^2_{K-1}$ (a result of Chernoff and Lehmann, 1954), and the test with $K - d - 1$ degrees of freedom rejects slightly too often. With a small amount of grouping, as in Worked example 10.2, the difference is negligible in practice.

### Infinite sample spaces: bins

If $E$ is infinite ($E = \mathbb{N}$ for counts, $E = \mathbb{R}$ for measurements), the slides partition it into $K$ disjoint **bins** $E = A_1 \cup \cdots \cup A_K$ and define

$$
p_j(\theta) = \mathbb{P}_\theta(Y \in A_j), \qquad p_j = \mathbb{P}(X_1 \in A_j), \qquad \hat p_j = \frac{\#\{i : X_i \in A_j\}}{n},
$$

with the same statistic $T_n$ and the same limit $\chi^2_{K-d-1}$. Binning turns any goodness-of-fit question into a multinomial one, which is how the chi-square test can even be used to test normality. The lecture lists the practical issues the slides leave open:

- **Choice of $K$.** There is no universal rule. If you see a handful of large values (one 8, one 11, one 15), lump everything from 8 upwards into one bin; there is not enough data to say more.
- **Choice of the bins.** Rules similar to those for histograms: not a single bin, and not bins so small that they hold no observations. The choice limits what the test can detect: if the only bins are "negative" and "positive", a Gaussian cannot be distinguished from a variable taking only the values $-1$ and $+1$. All a test on bins can say is whether the distribution *of the bin counts* fits.
- **Computing $p_j(\theta)$.** For a Gaussian family, $p_j(\theta)$ is a difference of two values of the cdf; for other families it can require numerical integration.

For a Poisson family on $E = \mathbb{N}$, the slides propose $A_1 = \{0\}$, $A_2 = \{1\}$, ..., $A_{K-1} = \{K - 2\}$ and a tail bin $A_K = \{K - 1, K, K + 1, \ldots\}$, with $K$ large enough that $p_K(\lambda_{\max}) \approx 0$ if one expects $\lambda$ to be at most $\lambda_{\max}$. The lecture mentions that insurers fit Poisson models to the numbers of accidents of groups of customers and can check them this way.

> **Worked example 10.2: are claim counts Poisson?**
>
> An insurer records the number of claims filed last year by each of $n = 200$ customers: 109 customers filed no claim, 65 filed one, 20 filed two, 5 filed three and 1 filed four. Test at level 5% whether the counts are Poisson.
>
> *Estimate the parameter.* Under $H_0$ the MLE of $\lambda$ is the sample mean. The total number of claims is $65 + 2\cdot 20 + 3\cdot 5 + 4\cdot 1 = 124$, so $\hat\lambda = 124/200 = 0.62$.
>
> *Bins.* Use $A_1 = \{0\}$, $A_2 = \{1\}$, $A_3 = \{2\}$ and the tail $A_4 = \{3, 4, \ldots\}$, so $K = 4$. (A separate bin for "4 or more" would have an expected count below 1.)
>
> *Model probabilities.* $p_1(\hat\lambda) = e^{-0.62} = 0.5379$, $p_2 = 0.62\,e^{-0.62} = 0.3335$, $p_3 = \frac{0.62^2}{2}e^{-0.62} = 0.1034$, and $p_4 = 1 - p_1 - p_2 - p_3 = 0.0251$.
>
> *Expected counts.* $E_j = 200\,p_j$: $107.59, 66.71, 20.68, 5.03$. Observed counts: $109, 65, 20, 6$.
>
> *Statistic.* With the unrounded expected counts the deviations $O_j - E_j$ are $1.411, -1.705, -0.679, 0.973$, and
>
> $\displaystyle T_n = \frac{1.411^2}{107.589} + \frac{1.705^2}{66.705} + \frac{0.679^2}{20.679} + \frac{0.973^2}{5.027} = 0.0185 + 0.0436 + 0.0223 + 0.1882 = 0.2725$.
>
> *Threshold.* $K - d - 1 = 4 - 1 - 1 = 2$ degrees of freedom; $q_{0.05}(\chi^2_2) = 5.991$.
>
> *Decision.* $0.27 \ll 5.99$; do not reject. The p-value is $\mathbb{P}(\chi^2_2 > 0.2725) = e^{-0.2725/2} = 0.873$ (for two degrees of freedom the chi-square tail is exactly $e^{-x/2}$, Chapter 9). The Poisson model fits these counts very well.
>
> *Caveat.* $\hat\lambda$ was computed from the ungrouped counts, while the test groups 3 and 4 together, so strictly the limit is between $\chi^2_2$ and $\chi^2_3$. Here $q_{0.05}(\chi^2_3) = 7.81$, and the conclusion is the same under either.

## 10.4 The empirical cdf

### Estimating a whole distribution

Binning throws information away, and the choice of bins is arbitrary. For real-valued data there is a better way to see the whole distribution at once. Let $X_1, \ldots, X_n$ be i.i.d. real random variables with cdf

$$
F(t) = \mathbb{P}(X_1 \le t), \qquad t \in \mathbb{R} .
$$

The cdf completely characterizes the distribution of $X_1$: two random variables with the same cdf have the same distribution. To estimate it, use what the lecture calls the old statistical trick, replacing an expectation by an average. Since $F(t) = \mathbb{E}[\mathbb{1}\{X_1 \le t\}]$:

> **Definition 10.4 (empirical cdf)**
>
> The **empirical cdf** of the sample $X_1, \ldots, X_n$ is the function
>
> $\displaystyle F_n(t) = \frac1n\sum_{i=1}^n \mathbb{1}\{X_i \le t\} = \frac{\#\{i = 1, \ldots, n : X_i \le t\}}{n}, \qquad t \in \mathbb{R}$.

In words, $F_n(t)$ is the proportion of observations that are at most $t$. For each fixed $t$ it is a number; as $t$ varies it is a random function.

**Its shape.** Sort the sample: write $X_{(1)} \le X_{(2)} \le \cdots \le X_{(n)}$ for the **order statistics**, the same numbers listed from smallest to largest (so $X_{(1)}$ is the minimum, which need not be $X_1$). If there are no ties, $F_n$ is a staircase: it equals 0 to the left of $X_{(1)}$, jumps by $1/n$ at each order statistic, and equals 1 from $X_{(n)}$ on. Because of the "$\le$" in the definition, the jump happens *at* the observation: $F_n(X_{(i)}) = i/n$, while just to the left of $X_{(i)}$ the value is $(i - 1)/n$. The function is right-continuous, nondecreasing, and takes only the values $0, 1/n, \ldots, 1$.

> **Worked example 10.3: an empirical cdf by hand**
>
> Take the five observations $2.7, 0.4, 1.9, 3.5, 1.1$. Sorted: $X_{(1)} = 0.4$, $X_{(2)} = 1.1$, $X_{(3)} = 1.9$, $X_{(4)} = 2.7$, $X_{(5)} = 3.5$. Then
>
> - $F_n(t) = 0$ for $t < 0.4$; $F_n(t) = 0.2$ for $0.4 \le t < 1.1$; $F_n(t) = 0.4$ for $1.1 \le t < 1.9$;
> - $F_n(t) = 0.6$ for $1.9 \le t < 2.7$; $F_n(t) = 0.8$ for $2.7 \le t < 3.5$; $F_n(t) = 1$ for $t \ge 3.5$.
>
> For instance $F_n(2) = 3/5$: three observations ($0.4$, $1.1$, $1.9$) are at most 2. And $F_n(1.9) = 0.6$, but $F_n(1.899) = 0.4$: the jump belongs to the point $1.9$ itself.

### Pointwise limits

For a fixed $t$, the indicators $\mathbb{1}\{X_i \le t\}$ are i.i.d. Bernoulli variables with parameter $F(t)$, the nicest random variables there are: bounded, with every moment. So the limit theorems of Chapter 2 apply directly, as the slides record.

> **Theorem 10.5 (pointwise behaviour of the empirical cdf)**
>
> For every fixed $t \in \mathbb{R}$:
>
> (a) (law of large numbers) $F_n(t) \to F(t)$ almost surely as $n \to \infty$;
>
> (b) (central limit theorem) $\sqrt n\,\big(F_n(t) - F(t)\big) \xrightarrow{(d)} \mathcal{N}\big(0, F(t)(1 - F(t))\big)$.
>
> (c) (covariance) For $s, t \in \mathbb{R}$, $\mathrm{Cov}\big(\mathbb{1}\{X \le s\}, \mathbb{1}\{X \le t\}\big) = F(\min(s, t)) - F(s)F(t)$.

**Proof.** (a) and (b) are the strong law and the CLT for the Bernoulli($F(t)$) variables $\mathbb{1}\{X_i \le t\}$, whose mean is $F(t)$ and whose variance is $F(t)(1 - F(t))$. For (c), the product $\mathbb{1}\{X \le s\}\mathbb{1}\{X \le t\}$ equals $\mathbb{1}\{X \le \min(s, t)\}$, so its mean is $F(\min(s, t))$; subtract the product of the means. ∎

Part (c) is not on the slides, but it is the key to what follows: it tells us how the errors at two different points are correlated. With $s < t$, the covariance $F(s) - F(s)F(t) = F(s)(1 - F(t))$ is positive: if the empirical cdf overshoots at $s$, it tends to overshoot at $t$ as well, because the same observations are counted at both points.

### Uniform convergence: the Glivenko–Cantelli theorem

Part (a) says that for each $t$ the estimate is eventually good. A goodness-of-fit test needs more: the estimate must be good at *all* $t$ simultaneously, since we will compare the two functions everywhere. The lecture explains carefully why this is a genuinely stronger statement. Pointwise convergence means that for each $t$ and each tolerance there is a sample size $n(t)$ beyond which the error at $t$ is small with high probability. Nothing prevents $n(t)$ from growing without bound as $t$ moves, in which case no single sample size would work for all $t$ at once. The theorem below rules this out. The slides call it the fundamental theorem of statistics.

> **Theorem 10.6 (Glivenko–Cantelli)**
>
> $\displaystyle \sup_{t \in \mathbb{R}} |F_n(t) - F(t)| \to 0$ almost surely as $n \to \infty$.

If "sup" is unfamiliar, the lecture's advice is to think of it as the maximum over an infinite set. The theorem holds for every cdf $F$. We prove it for continuous $F$, the case used in the tests below; the general proof uses the same idea with left limits at the jumps of $F$.

**Proof for continuous $F$.** Fix an integer $k \ge 2$. Because $F$ is continuous, nondecreasing, tends to 0 at $-\infty$ and to 1 at $+\infty$, the intermediate value theorem gives points $t_1 \le t_2 \le \cdots \le t_{k-1}$ with $F(t_j) = j/k$. Put $t_0 = -\infty$ and $t_k = +\infty$, with the conventions $F(t_0) = F_n(t_0) = 0$ and $F(t_k) = F_n(t_k) = 1$.

Take any $t$ and let $j$ be such that $t_{j-1} \le t \le t_j$. Both $F_n$ and $F$ are nondecreasing, so

$$
F_n(t) - F(t) \le F_n(t_j) - F(t_{j-1}) = \big(F_n(t_j) - F(t_j)\big) + \frac1k,
$$

$$
F_n(t) - F(t) \ge F_n(t_{j-1}) - F(t_j) = \big(F_n(t_{j-1}) - F(t_{j-1})\big) - \frac1k,
$$

using $F(t_j) - F(t_{j-1}) = 1/k$. Hence, with $M_{n,k} = \max_{0 \le j \le k}|F_n(t_j) - F(t_j)|$,

$$
\sup_t |F_n(t) - F(t)| \le M_{n,k} + \frac1k .
$$

$M_{n,k}$ is a maximum over finitely many points, and at each of them $F_n(t_j) \to F(t_j)$ almost surely by Theorem 10.5(a). A finite union of probability-zero events has probability zero, so $M_{n,k} \to 0$ almost surely, and $\limsup_n \sup_t|F_n - F| \le 1/k$ almost surely. Doing this for every $k = 2, 3, \ldots$ (countably many events, again of total probability zero) gives $\limsup_n \sup_t|F_n - F| = 0$ almost surely. ∎

The trick was to replace the infinitely many values of $t$ by $k$ checkpoints, using the monotonicity of both functions to control what happens between checkpoints. A numerical sanity check: with $k = 20$ checkpoints, if the empirical cdf is within 0.03 of $F$ at all 21 checkpoints, it is within $0.03 + 0.05 = 0.08$ of $F$ everywhere.

### The scaled error process and the Brownian bridge

Theorem 10.5(b) says that $\sqrt n(F_n(t) - F(t))$ is approximately Gaussian at each $t$. Can we say something about the whole random function $t \mapsto \sqrt n(F_n(t) - F(t))$, and in particular about its largest absolute value? As the lecture explains, the supremum of these variables will certainly not be Gaussian. The function is a **stochastic process**, a family of random variables indexed by $t$. Its values are approximately Gaussian at each $t$ for large $n$, with the covariance of Theorem 10.5(c), and its variance $F(t)(1 - F(t))$ is pinned to 0 at both ends ($t \to -\infty$ and $t \to +\infty$), because there $F_n$ and $F$ both equal 0 or both equal 1.

Rigollet first recalls **Brownian motion** $W$: a random continuous path starting at $W(0) = 0$, with independent Gaussian increments $W(t) - W(s) \sim \mathcal{N}(0, t - s)$ and covariance $\mathrm{Cov}(W(s), W(t)) = \min(s, t)$. Its variance $t$ grows without bound. Our error process cannot be a Brownian motion, since it is forced back to 0 at the right end. The right object is a Brownian motion conditioned to return to its starting point.

> **Definition 10.7 (Brownian bridge)**
>
> A **Brownian bridge** on $[0, 1]$ is a random continuous function $B(u)$, $0 \le u \le 1$, such that every finite collection $(B(u_1), \ldots, B(u_m))$ is jointly Gaussian with mean 0 and
>
> $\displaystyle \mathrm{Cov}\big(B(u), B(v)\big) = \min(u, v) - uv$.
>
> In particular $B(0) = B(1) = 0$ and $\mathrm{Var}(B(u)) = u(1 - u)$. One construction (beyond the course): $B(u) = W(u) - uW(1)$ for a Brownian motion $W$.

A student in the lecture asks whether the variance of the bridge starts at 0, rises to $1/4$ in the middle and comes back to 0 in a parabola; the answer is yes, $u(1 - u)$ has its maximum $1/4$ at $u = 1/2$.

**Matching the time scales.** Compare the covariance of the bridge with Theorem 10.5(c). If we evaluate the bridge at $u = F(s)$ and $v = F(t)$, we get $\min(F(s), F(t)) - F(s)F(t) = F(\min(s, t)) - F(s)F(t)$, exactly the covariance of the indicators. So $\sqrt n(F_n(t) - F(t))$ behaves, for large $n$, like $B(F(t))$: a Brownian bridge run on the clock $u = F(t)$. Rigollet points out a notational trap here: in the theorem below, the "$t$" inside the bridge lives in $[0, 1]$ while the "$t$" of the cdf lives on the whole real line, and the first is $F$ of the second. When $F$ is continuous, $F(t)$ sweeps out all of $(0, 1)$ as $t$ ranges over $\mathbb{R}$, so taking the supremum over $t \in \mathbb{R}$ is the same as taking it over $u \in [0, 1]$.

> **Theorem 10.8 (Donsker's theorem, as used in the course)**
>
> If $F$ is continuous, then
>
> $\displaystyle \sqrt n\,\sup_{t \in \mathbb{R}}|F_n(t) - F(t)| \xrightarrow[n \to \infty]{(d)} \sup_{0 \le u \le 1}|B(u)|$,
>
> where $B$ is a Brownian bridge on $[0, 1]$.

The course states this without proof; the full theorem says that the whole process $\sqrt n(F_n - F)$ converges to $B \circ F$ in a suitable sense, and the statement above follows by continuous mapping. What matters for us is the lecture's message: any probabilist can tell you everything about the random variable $\sup_u|B(u)|$, in particular its quantiles, so they can be tabulated. In fact there is a formula (beyond the course; due to Kolmogorov, 1933):

$$
\mathbb{P}\Big(\sup_{0 \le u \le 1}|B(u)| \le x\Big) = 1 - 2\sum_{k=1}^\infty (-1)^{k-1}e^{-2k^2x^2}, \qquad x > 0 .
$$

This is the **Kolmogorov distribution**. Its upper quantiles are $q_{0.10} = 1.224$, $q_{0.05} = 1.358$ and $q_{0.01} = 1.628$. The series converges very fast; for $x$ in the tail the first term alone gives $\mathbb{P}(\sup|B| > x) \approx 2e^{-2x^2}$, and at $x = 1.358$ this is $2e^{-3.688} = 0.0500$.

The interactive below lets you watch both theorems at work.

<!-- visual:i10-1 -->

Draw a sample of size $n$ from the chosen distribution and the staircase $F_n$ appears over the smooth $F$. The readout shows the largest vertical gap $\sup_t|F_n(t) - F(t)|$ and the scaled gap $\sqrt n\sup_t|F_n - F|$. As you increase $n$, the unscaled gap shrinks towards 0 (Glivenko–Cantelli), while the scaled gap keeps fluctuating around values between about 0.5 and 1.4 (Donsker): it does not shrink and does not grow. The lower panel plots the scaled error $\sqrt n(F_n(t) - F(t))$ against $u = F(t)$; it looks like a ragged bridge pinned at both ends. Switching the distribution changes the top panel but, in the lower panel and in the scaled readout, changes nothing in distribution. That last observation is the foundation of the next section.

## 10.5 The Kolmogorov–Smirnov test

### The test

Let $X_1, \ldots, X_n$ be i.i.d. real random variables with unknown cdf $F$, and let $F^0$ be a fully specified *continuous* cdf, such as that of $\mathcal{N}(0, 1)$ or of $\mathcal{U}([0, 1])$. Consider

$$
H_0 : F = F^0 \qquad \text{versus} \qquad H_1 : F \ne F^0 .
$$

As the lecture notes, goodness-of-fit hypotheses are phrased in terms of cdfs because the empirical cdf gives us a handle on them. If $H_0$ is true, then $F_n(t) \approx F^0(t)$ for all $t$, and the natural statistic is the largest discrepancy:

$$
T_n = \sqrt n\,\sup_{t \in \mathbb{R}}\big|F_n(t) - F^0(t)\big| .
$$

By Donsker's theorem, if $H_0$ is true then $T_n \xrightarrow{(d)} Z$, where $Z = \sup_u|B(u)|$ has the Kolmogorov distribution. The **Kolmogorov–Smirnov (KS) test** with asymptotic level $\alpha$ is

$$
\psi_\alpha^{KS} = \mathbb{1}\{T_n > q_\alpha\}, \qquad q_\alpha = (1 - \alpha)\text{-quantile of } Z,
$$

and its asymptotic p-value is $\mathbb{P}(Z > T_n \mid T_n)$. (In the lecture a student points out that the threshold should be $q_\alpha$ and not $q_{\alpha/2}$: the statistic is already an absolute value, and the distribution of the supremum is not symmetric. Rigollet agrees and corrects the slide.)

### Computing the supremum

The supremum over all $t \in \mathbb{R}$ looks expensive to compute. It is not.

> **Proposition 10.9 (computing the KS statistic)**
>
> Let $X_{(1)} \le \cdots \le X_{(n)}$ be the order statistics and $F^0$ continuous. Then
>
> $\displaystyle T_n = \sqrt n\,\max_{i = 1, \ldots, n}\ \max\Big\{\frac{i}{n} - F^0(X_{(i)}),\ F^0(X_{(i)}) - \frac{i - 1}{n}\Big\}$.

**Proof.** Assume first no ties. On each interval between consecutive order statistics, $[X_{(i)}, X_{(i+1)})$, the empirical cdf is constant, equal to $i/n$, while $F^0$ is nondecreasing and continuous. On that interval, $F_n - F^0 = i/n - F^0(t)$ is largest at the left end, where it equals $i/n - F^0(X_{(i)})$, and $F^0 - F_n$ approaches its supremum $F^0(X_{(i+1)}) - i/n$ at the right end (as a limit, since $F_n$ jumps there). On $(-\infty, X_{(1)})$, $F_n = 0$ and $|F_n - F^0| = F^0(t)$ approaches $F^0(X_{(1)}) - 0$; on $[X_{(n)}, \infty)$, $F_n = 1$ and $|F_n - F^0| = 1 - F^0(t)$ is largest at $X_{(n)}$, giving $n/n - F^0(X_{(n)})$. Collecting all the candidates, re-indexing the right-end ones by $i + 1 \mapsto i$, the supremum of $|F_n - F^0|$ is the largest of the $2n$ numbers $i/n - F^0(X_{(i)})$ and $F^0(X_{(i)}) - (i - 1)/n$. Ties have probability 0 when $F^0$ is continuous and the data come from it, but the formula stays exact even with ties. At a value $x$ repeated several times, the true candidates are $F_n(x) - F^0(x)$, which is the entry $i/n - F^0(X_{(i)})$ for the *last* copy, and $F^0(x) - F_n(x^-)$, which is the entry $F^0(X_{(i)}) - (i - 1)/n$ for the *first* copy. The entries of the other copies are smaller, because $i/n$ is smaller for an earlier copy and $(i - 1)/n$ is larger for a later copy, so they never change the maximum. ∎

The picture behind the proof, which Rigollet draws on the board, is that between two jumps the staircase is flat while the smooth curve keeps rising, so the two curves can only be farthest apart just before or just after a jump. The formula is exact, not an approximation, and needs only $2n$ evaluations of $F^0$.

> **Worked example 10.4: are these p-values uniform?**
>
> Eight independent studies of the same question, each analysed with a test whose p-value is uniform under its null, report the p-values $0.03, 0.11, 0.18, 0.21, 0.36, 0.52, 0.58, 0.95$. If every null hypothesis is true, these are i.i.d. $\mathcal{U}([0, 1])$, with $F^0(x) = x$ on $[0, 1]$. Test this at level 5%.
>
> The data are already sorted. With $n = 8$, the two columns of Proposition 10.9 are:
>
> | $i$ | $X_{(i)}$ | $i/8 - X_{(i)}$ | $X_{(i)} - (i - 1)/8$ |
> |---|---|---|---|
> | 1 | 0.03 | 0.095 | 0.030 |
> | 2 | 0.11 | 0.140 | $-0.015$ |
> | 3 | 0.18 | 0.195 | $-0.070$ |
> | 4 | 0.21 | 0.290 | $-0.165$ |
> | 5 | 0.36 | 0.265 | $-0.140$ |
> | 6 | 0.52 | 0.230 | $-0.105$ |
> | 7 | 0.58 | 0.295 | $-0.170$ |
> | 8 | 0.95 | 0.050 | 0.075 |
>
> The largest entry is $0.295$, at $i = 7$: just at $0.58$, seven of the eight p-values are at most $0.58$ while the uniform distribution expects only $58\%$ of them to be. So $\sup_t|F_n - F^0| = 0.295$ and $T_n = \sqrt 8 \times 0.295 = 0.834$.
>
> *Asymptotic test.* $0.834 < 1.358$: do not reject.
>
> *Exact test.* For $n = 8$ the exact 5% critical value of $\sup_t|F_n - F^0|$ (from tables, or from simulation as described below) is $0.454$, i.e. $1.285$ on the $\sqrt n$ scale. Again $0.295 < 0.454$, and the exact p-value is $0.41$. The p-values lean towards small values, which is what one would see if some nulls were false, but eight numbers are far too few to say so.

The figure shows this example: the staircase, the diagonal $F^0(x) = x$, and the largest gap.

<!-- visual:f10-2 -->

Look at where the arrow sits: at the top of the jump at $0.58$, on the "$i/n - F^0(X_{(i)})$" side. Every other vertical gap, at a corner of the staircase, is shorter.

### The statistic is pivotal

The slides make a remark that is more important than it first looks: $T_n$ is a **pivotal statistic**. If $H_0$ is true, the distribution of $T_n$ does not depend on $F^0$, not only in the limit but for every $n$. This is what makes a single table serve every continuous $F^0$, and it makes the null distribution easy to reproduce by simulation. The reason is the following classical fact.

> **Proposition 10.10 (probability integral transform)**
>
> If $X$ has a continuous cdf $F$, then $U = F(X)$ is uniformly distributed on $[0, 1]$.

**Proof.** For $u \in (0, 1)$, let $x_u = \max\{x : F(x) = u\}$, which exists because $F$ is continuous with limits 0 and 1 (the set $\{F = u\}$ is a nonempty closed bounded interval). Then $F(X) \le u$ if and only if $X \le x_u$: if $X \le x_u$ then $F(X) \le F(x_u) = u$; if $X > x_u$ then $F(X) \ge u$, and $F(X) = u$ would put $X$ in the interval $\{F = u\}$ beyond its right end, impossible, so $F(X) > u$. Therefore $\mathbb{P}(U \le u) = \mathbb{P}(X \le x_u) = F(x_u) = u$, the cdf of $\mathcal{U}([0, 1])$. ∎

Continuity matters. If $X$ is Bernoulli(1/2), then $F(X)$ takes only the values $1/2$ and $1$, which is not uniform (Exercise 8).

Now let $U_i = F^0(X_i)$ and let $G_n$ be the empirical cdf of $U_1, \ldots, U_n$. Under $H_0$, the $U_i$ are i.i.d. $\mathcal{U}([0, 1])$ by Proposition 10.10. Moreover, by Proposition 10.9 the statistic $T_n$ depends on the data only through the values $F^0(X_{(i)})$, which are the order statistics of the $U_i$ (since $F^0$ is nondecreasing). The same formula applied to the $U_i$ with the uniform cdf $x \mapsto x$ gives

$$
T_n = \sqrt n\,\sup_{0 \le x \le 1}|G_n(x) - x| .
$$

The right-hand side is a function of i.i.d. uniform variables only: its distribution is the same whatever continuous $F^0$ was tested. That is pivotality.

### Quantiles by simulation

Pivotality gives the slides' recipe for exact (non-asymptotic) quantiles, for any $n$:

1. Choose a large integer $M$.
2. For $j = 1, \ldots, M$, draw $n$ i.i.d. uniforms, sort them, and compute $T_n^j$ by Proposition 10.9 with $F^0(x) = x$.
3. Estimate the $(1 - \alpha)$-quantile $q_\alpha^{(n)}$ of $T_n$ by the sample $(1 - \alpha)$-quantile $\hat q_\alpha^{(n, M)}$ of $T_n^1, \ldots, T_n^M$.
4. The test $\psi_\alpha = \mathbb{1}\{T_n > \hat q_\alpha^{(n, M)}\}$ has approximate level $\alpha$, and its approximate p-value is $\#\{j : T_n^j > T_n\}/M$.

The approximation error comes only from the finite $M$ and can be made as small as desired; with $M = 100\,000$, an estimated p-value near 0.05 has a standard error of about $\sqrt{0.05 \times 0.95/100\,000} = 0.0007$. These are the quantiles printed in the tables at the back of statistics books. The lecture asks the class to remember one entry: for $n = 10$ observations at level 5%, the threshold for $\sup_t|F_n - F^0|$ is about $0.41$ (precisely $0.409$, or $1.294$ on the $\sqrt n$ scale, slightly below the asymptotic $1.358$).

### Other distances between the two functions

The KS statistic measures the distance between $F_n$ and $F$ by the largest gap, the sup-norm or $L^\infty$ norm. The slides list two other choices, each giving a test:

- **Kolmogorov–Smirnov:** $d(F_n, F) = \sup_{t \in \mathbb{R}}|F_n(t) - F(t)|$.
- **Cramér–von Mises:** $d^2(F_n, F) = \int_{\mathbb{R}}\big(F_n(t) - F(t)\big)^2\,dF(t)$, a squared $L^2$ distance.
- **Anderson–Darling:** $d^2(F_n, F) = \int_{\mathbb{R}}\dfrac{(F_n(t) - F(t))^2}{F(t)(1 - F(t))}\,dF(t)$, which divides by the pointwise variance of Theorem 10.5(b) and so gives more weight to the tails.

(The slides write $dt$ in both integrals; we integrate against $dF(t)$, the standard form, which makes the change of variable $u = F(t)$ of the previous subsection work, so that both statistics are again pivotal.) The lecture's practical advice: each test is more powerful against some alternatives than the others, and since one rarely knows which alternative to expect, the choice is close to a coin toss. KS is the most widely used, because the largest gap is the most natural distance between functions; running all three and finding that none rejects lets you, in Rigollet's words, sleep better at night.

**Discrete $F^0$.** A student asks what happens if $F^0$ has jumps. Then the clean picture of Proposition 10.9 fails, and the asymptotic distribution is no longer the Kolmogorov distribution; Rigollet mentions that finite-sample bounds such as the Dvoretzky–Kiefer–Wolfowitz inequality hold for every $F$ and give conservative tests. In the sharp form due to Massart (1990, beyond the course), the inequality reads $\mathbb{P}(\sup_t|F_n(t) - F(t)| > \varepsilon) \le 2e^{-2n\varepsilon^2}$ for every $\varepsilon > 0$ and every cdf $F$. Compare it with the first term $2e^{-2x^2}$ of the Kolmogorov tail at $x = \sqrt n\,\varepsilon$: the inequality is a non-asymptotic version of Donsker's theorem, playing the role that Hoeffding's inequality (Theorem 2.6) plays for the CLT.

## 10.6 Estimated parameters: the Kolmogorov–Lilliefors test

### The tempting mistake

The question everybody actually asks is not "is $X$ distributed as $\mathcal{N}(1, 5)$?" but "is $X$ Gaussian?", with unknown mean and variance. The slides call this a composite goodness-of-fit test. The simple idea is to plug in estimates: compute

$$
T_n' = \sqrt n\,\sup_{t \in \mathbb{R}}\big|F_n(t) - \Phi_{\hat\mu, \hat\sigma^2}(t)\big|, \qquad \hat\mu = \bar X_n, \quad \hat\sigma^2 = S_n = \frac1n\sum_{i=1}^n (X_i - \bar X_n)^2,
$$

where $\Phi_{\mu, \sigma^2}$ is the cdf of $\mathcal{N}(\mu, \sigma^2)$, and compare $T_n'$ with the Kolmogorov quantiles. The slides are blunt: in this case Donsker's theorem is no longer valid, and using it is "a common and serious mistake".

Why? The Gaussian $\Phi_{\hat\mu, \hat\sigma^2}$ has been fitted to the data: its mean and variance match those of the sample exactly. The data cannot disagree with it on location or spread, so the gap $\sup_t|F_n - \Phi_{\hat\mu, \hat\sigma^2}|$ is systematically *smaller* than the gap to a fixed, true $F$. As Rigollet puts it, plugging in the estimates tilts the game in favour of $H_0$ big time. The Kolmogorov quantiles are then too large, and the naive test rejects far less often than its nominal level says.

### The statistic is still pivotal

The rescue, on the slides, is to compute the quantiles of $T_n'$ itself. They do not depend on the unknown parameters. The lecture proves this on the board; here is the argument in full.

> **Proposition 10.11 (pivotality of the Lilliefors statistic)**
>
> If $X_1, \ldots, X_n$ are i.i.d. $\mathcal{N}(\mu, \sigma^2)$, the distribution of $T_n'$ does not depend on $(\mu, \sigma^2)$.

**Proof.** *Step 1: remove $\hat\mu$ and $\hat\sigma$ from the cdf.* By the location-scale property of the Gaussian, $\Phi_{\hat\mu, \hat\sigma^2}(t) = \Phi\big((t - \hat\mu)/\hat\sigma\big)$, where $\Phi$ is the standard Gaussian cdf. Also $X_i \le t$ if and only if $(X_i - \hat\mu)/\hat\sigma \le (t - \hat\mu)/\hat\sigma$ (assume $\hat\sigma > 0$, which holds with probability 1). Substitute $u = (t - \hat\mu)/\hat\sigma$; as $t$ ranges over $\mathbb{R}$, so does $u$. Therefore

$$
T_n' = \sqrt n\,\sup_{u \in \mathbb{R}}\Big|\frac1n\sum_{i=1}^n \mathbb{1}\Big\{\frac{X_i - \hat\mu}{\hat\sigma} \le u\Big\} - \Phi(u)\Big| .
$$

So $T_n'$ is a fixed function of the **standardized residuals** $(X_i - \hat\mu)/\hat\sigma$, $i = 1, \ldots, n$.

*Step 2: the residuals do not depend on $(\mu, \sigma)$.* Write $X_i = \mu + \sigma Z_i$ with $Z_1, \ldots, Z_n$ i.i.d. $\mathcal{N}(0, 1)$. Then $\hat\mu = \mu + \sigma\bar Z_n$ and $\hat\sigma = \sigma\,S_Z$, where $\bar Z_n$ and $S_Z = \big(\frac1n\sum_i (Z_i - \bar Z_n)^2\big)^{1/2}$ are the mean and standard deviation of the $Z$'s. Hence

$$
\frac{X_i - \hat\mu}{\hat\sigma} = \frac{\mu + \sigma Z_i - \mu - \sigma\bar Z_n}{\sigma S_Z} = \frac{Z_i - \bar Z_n}{S_Z} .
$$

The parameters cancel. The standardized residuals, and therefore $T_n'$, are functions of $Z_1, \ldots, Z_n$ alone, whose joint distribution is fixed. ∎

The lecture reaches the same conclusion by a slightly longer route: it notes that $\sqrt n(\hat\mu - \mu)/\sigma \sim \mathcal{N}(0, 1)$, that $n\hat\sigma^2/\sigma^2 \sim \chi^2_{n-1}$, and that the two are independent by Cochran's theorem (Theorem 9.3), so the joint law of $((\hat\mu - \mu)/\sigma, \hat\sigma/\sigma)$ is free of the parameters. Rigollet stresses the last point: the independence is needed, because a dependence on $(\mu, \sigma)$ could hide in the correlation even if both marginals were free of it. The direct substitution above avoids this subtlety, since it exhibits the residuals as functions of the $Z$'s.

The argument used only that the Gaussian family is a **location-scale family**: $X = \mu + \sigma Z$ with $Z$ of fixed law, and estimators of location and scale that transform in the same way. The same proof works, for instance, for the exponential family with estimated rate, which is a scale family (Exercise 12).

### The test, and how big the correction is

The test that compares $T_n'$ with the quantiles of its own null distribution is the **Kolmogorov–Lilliefors test** (Hubert Lilliefors, 1967). The quantiles are computed exactly as in the KS recipe: simulate $M$ samples of $n$ standard Gaussians, compute $T_n'$ for each (with the sample's own mean and standard deviation plugged in), and take the empirical $(1 - \alpha)$-quantile. The lecture shows the table from Lilliefors' original paper and remarks that he computed it by simulation; and it compares the two thresholds at $n = 10$ and level 5%: about $0.41$ for Kolmogorov–Smirnov against about $0.25$ for Kolmogorov–Lilliefors, on the scale of $\sup_t|F_n - \Phi_{\hat\mu, \hat\sigma^2}|$. Our own simulation (200 000 samples, the $1/n$ variance $S_n$ of the course) gives $0.266$; with the $1/(n-1)$ divisor it gives $0.262$.

| level $\alpha$ | KS exact, $n = 10$ | Lilliefors (simulated), $n = 10$ |
|---|---|---|
| 0.10 | 0.369 | 0.245 |
| 0.05 | 0.409 | 0.266 |
| 0.01 | 0.489 | 0.307 |

Because the Lilliefors threshold is smaller, every data set rejected by the naive KS-with-plug-in test is also rejected by the correct test, but not conversely: if you fail to reject with Kolmogorov–Lilliefors, you also fail with Kolmogorov–Smirnov. The range of values of the statistic between the two thresholds is where they disagree, and the lecture stresses that it is a big range. Rigollet's assessment of the practice is unflattering: people test normality with the KS table, without adjusting for the plugged-in estimates, because it makes rejection less likely and lets them proceed with Gaussian methods.

**Large samples.** One might hope that the correction vanishes as $n$ grows, since $\hat\mu$ and $\hat\sigma$ converge to the truth. A student raises exactly this in the lecture, and the reply on the spot (by Slutsky's theorem the estimates stop fluctuating) agrees with the hope; the numbers say otherwise. The correction does not vanish. The errors $\hat\mu - \mu$ and $\hat\sigma - \sigma$ are of order $1/\sqrt n$, the same order as $F_n - F$, so they still matter after multiplying by $\sqrt n$; the limit of $T_n'$ is the supremum of a Gaussian process different from the Brownian bridge. The bottom row of Lilliefors' table, which the lecture reads off as $0.886$ (meaning a 5% threshold of $0.886/\sqrt n$ for large $n$), is well below the Kolmogorov value $1.358/\sqrt n$. Our simulation at $n = 400$ gives $0.90/\sqrt n$. The ratio of the two thresholds stays near $2/3$ however large the sample.

> **Worked example 10.5: the same statistic, two verdicts**
>
> Ten processing times (in seconds) are recorded: $0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1.6, 4.5$. Is a Gaussian model plausible, at level 5%?
>
> *Estimates.* $\hat\mu = 8.8/10 = 0.88$. The squared deviations add up to $16.341$, so $\hat\sigma^2 = 1.6341$ and $\hat\sigma = 1.2783$.
>
> *Fitted cdf at the order statistics.* $\Phi((X_{(i)} - 0.88)/1.2783)$ for $i = 1, \ldots, 10$: $0.2709$, $0.2840$, $0.2974$, $0.3111$, $0.3250$, $0.3536$, $0.3831$, $0.4750$, $0.7134$, $0.9977$.
>
> *Gaps.* The column $i/10 - \Phi(\cdot)$ reads $-0.171, -0.084, 0.003, 0.089, 0.175, 0.246, 0.317, 0.325, 0.187, 0.002$; the column $\Phi(\cdot) - (i - 1)/10$ reads $0.271, 0.184, 0.097, 0.011, -0.075, -0.146, -0.217, -0.225, -0.087, 0.098$. The largest entry is $0.325$, at $X_{(8)} = 0.8$. So $\sup_t|F_n - \Phi_{\hat\mu, \hat\sigma^2}| = 0.325$.
>
> *Naive KS (wrong).* $0.325 < 0.409$: "do not reject". The KS p-value would be about $0.19$.
>
> *Kolmogorov–Lilliefors (right).* $0.325 > 0.266$: reject Gaussianity at level 5%. The simulated p-value is about $0.004$.
>
> *Reading the gaps.* Eight of the ten values are at most $0.8$, where the fitted Gaussian expects less than half of them; the one value $4.5$ inflates $\hat\sigma$ and drags the fitted curve to the right. The data are skewed with a long right tail, a shape that Section 10.7 will make visible at a glance.

The interactive below makes the gap between the two null distributions concrete.

<!-- visual:i10-2 -->

It simulates many samples of size $n$ from a Gaussian and draws two histograms: the KS statistic with the true $(\mu, \sigma^2)$ plugged in, and the same statistic with $(\hat\mu, \hat\sigma^2)$ plugged in. The second histogram sits clearly to the left of the first. Drag the threshold marker to the KS 5% quantile and read off the fraction of the plug-in histogram beyond it: the true level of the naive test. It is not 5% but essentially zero: in our simulations at $n = 10$, fewer than 1 sample in 10 000 exceeded the KS threshold. The naive test almost never rejects a Gaussian, and, since its rejection region is contained in that of the Lilliefors test, it also rejects non-Gaussian data less often than the correct test does. Increase $n$ and note that, on the $\sqrt n$ scale, the two histograms do not merge.

## 10.7 Quantile-quantile plots

### Why a picture

A test returns one bit: reject or not. When a normality test rejects with a p-value just under 5%, or fails to reject with a p-value just above, you want to know *why*. Is one observation far out? Is the distribution skewed? Are the tails too heavy? The lecture makes a further point about what matters. We do not value the Gaussian model for its shape near the centre; small kinks there are harmless. We value it for its tails, which decay like $e^{-x^2/2}$: the tails govern how often pure noise produces a large value, and so how quantiles, p-values and confidence intervals behave. A visual diagnostic should therefore show the tails clearly.

The slides describe **quantile-quantile (QQ) plots** as a visual way to perform goodness-of-fit tests: not a formal test, but a quick and easy check of whether a distribution is plausible. Rigollet says it is one of the first things he does with a new data set.

### From cdfs to quantiles

The first idea would be to plot $F_n$ and $F$ on the same axes. It works poorly: both curves are squeezed between 0 and 1, and in the tails, where the interesting differences live, both are nearly flat at 0 or 1. Even for a fairly large sample, a staircase and a Gaussian cdf look almost the same there.

The remedy is to flip the axes and compare the *inverse* functions, the **quantile functions** $F^{-1}$ and $F_n^{-1}$. A quantile function maps $(0, 1)$ onto the whole real line, so the tails are stretched out instead of squashed. For a continuous, strictly increasing $F$, $F^{-1}(u)$ is the unique $x$ with $F(x) = u$. The empirical cdf is a staircase and is not invertible, but at the levels $u = i/n$ where it has its flat steps, there is a natural choice, and the slides define

$$
F_n^{-1}(i/n) = X_{(i)}, \qquad i = 1, \ldots, n,
$$

the $i$-th smallest observation (the slides say "the $i$th largest", meaning the $i$-th in increasing order).

> **Definition 10.12 (QQ plot)**
>
> The **QQ plot** of a sample against a continuous cdf $F$ is the scatter plot of the points
>
> $\displaystyle \Big(F^{-1}\big(\tfrac in\big),\ X_{(i)}\Big), \qquad i = 1, \ldots, n - 1$.
>
> The horizontal coordinates are the **theoretical quantiles**, the vertical ones the **empirical quantiles**. If the data come from $F$, the points should lie near the line $y = x$. When $F = \Phi$, the standard Gaussian cdf, the plot is called a **normal QQ plot**.

The last point $i = n$ is left out because $F^{-1}(1) = +\infty$. The lecture notes that some boundary convention is needed and that software makes its own choice. A common one (beyond the course) uses the levels $(i - \tfrac12)/n$ for $i = 1, \ldots, n$, which keeps all $n$ points; R's `qqnorm` uses a variant of it. Rigollet suggests thinking of the plot as a parametrized curve, with one dot per step of size $1/n$ in the level $u$.

### Location and scale come for free

Usually we do not want to compare the data with $\mathcal{N}(0, 1)$ but with *some* Gaussian. There is no need to estimate anything first.

> **Proposition 10.13 (QQ plots and location-scale families)**
>
> Let $F$ be a continuous, strictly increasing cdf, and let $F_{\mu, \sigma}(x) = F\big((x - \mu)/\sigma\big)$ with $\sigma > 0$ (the cdf of $\mu + \sigma Z$ for $Z \sim F$). Then $F_{\mu, \sigma}^{-1}(u) = \mu + \sigma F^{-1}(u)$. Consequently, if the data come from $F_{\mu, \sigma}$, the QQ plot against $F$ lies near the line $y = \mu + \sigma x$.

**Proof.** $F_{\mu, \sigma}(\mu + \sigma F^{-1}(u)) = F(F^{-1}(u)) = u$, and the inverse is unique because $F_{\mu, \sigma}$ is strictly increasing. If the data come from $F_{\mu, \sigma}$, then $X_{(i)} \approx F_{\mu, \sigma}^{-1}(i/n) = \mu + \sigma F^{-1}(i/n)$, so the point $(F^{-1}(i/n), X_{(i)})$ is close to $(x, \mu + \sigma x)$ with $x = F^{-1}(i/n)$. (Why the approximation holds: Glivenko–Cantelli says the empirical cdf is uniformly close to $F_{\mu, \sigma}$. Because $F_{\mu, \sigma}$ is continuous and strictly increasing, a small vertical error in the cdf is a small horizontal error in the inverse, at least for levels $i/n$ bounded away from 0 and 1. The extreme points are the noisiest, as the last subsection of this section explains.) ∎

So, for a normal QQ plot, *any* straight line is good news: its intercept estimates $\mu$ and its slope estimates $\sigma$. A curved pattern is bad news. The lecture explains that software differs in presentation. Some programs plot against $\Phi$ and draw the reference line $y = \hat\mu + \hat\sigma x$; R's `qqnorm` rescales the axes so that the relevant reference is again the 45-degree line, and `qqline` adds a line through the quartiles. Either way, the question is whether the points follow a straight line.

### Reading the tails

Compare the right end of the plot with the reference line. If the points there lie *above* the line, the largest observations are larger than the Gaussian quantiles at the same levels: the right tail is **heavier** than Gaussian. If they lie *below*, the right tail is **lighter**. At the left end the logic flips, because the quantiles there are negative: points *below* the line mean the smallest observations are more extreme than Gaussian, a heavier left tail; points *above* mean a lighter left tail. (The class gets this wrong in the lecture before Rigollet draws the picture; it is worth drawing it yourself.) Four combinations result:

| left end | right end | shape of the plot | tails | typical example |
|---|---|---|---|---|
| below the line | above the line | steeper at both ends | both heavy | Student $t$, Laplace, Cauchy |
| above the line | below the line | flatter at both ends (an S) | both light | uniform |
| above the line | above the line | bending upwards (convex) | left light, right heavy | exponential, right-skewed data |
| below the line | below the line | bending downwards (concave) | left heavy, right light | left-skewed data |

The lecture works through the examples in the last column. The Cauchy distribution has tails as heavy as they get, and its QQ plot shoots off at both ends. A uniform distribution, with the matching mean and variance, has tails that stop abruptly ("as light as it gets"), and its plot has the S shape. The exponential distribution has no left tail at all but a right tail decaying like $e^{-x}$, slower than $e^{-x^2/2}$, so its plot is U-shaped, bending upwards.

The figure below shows the *population* versions of these shapes, the curves $x \mapsto G^{-1}(\Phi(x))$ that a very large sample from $G$ would trace, for the five distributions of Problem Set 7, Problem 1.

<!-- visual:f10-3 -->

Each panel shows one distribution, all scaled to have variance 1 except the Cauchy, which has no variance. The grey line is $y = x$ (or, for the exponential, $y = 1 + x$, its mean and standard deviation both being 1). Read the ends of each curve against the table: the uniform flattens at $\pm\sqrt 3 = \pm 1.732$, the Laplace curve steepens gently, the Cauchy curve explodes, and the exponential curve is pinned near 0 on the left (no left tail) and rises steeply on the right.

> **Worked example 10.6: a normal QQ plot by hand**
>
> Take the ten processing times of Worked example 10.5. To keep all ten points, use the levels $(i - \tfrac12)/10 = 0.05, 0.15, \ldots, 0.95$. The theoretical quantiles $\Phi^{-1}$ of these levels are $-1.645, -1.036, -0.674, -0.385, -0.126, 0.126, 0.385, 0.674, 1.036, 1.645$, and the empirical quantiles are the sorted data $0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1.6, 4.5$.
>
> *Reference line.* $y = \hat\mu + \hat\sigma x = 0.88 + 1.278x$.
>
> *Left end.* At $x = -1.645$ the line is at $0.88 - 1.278 \times 1.645 = -1.223$, while the smallest observation is $0.1$: the point lies far above the line. Left tail lighter than Gaussian (indeed, processing times cannot be negative).
>
> *Middle.* At $x = \pm 0.126$ the line is at $0.719$ and $1.041$, while the data are $0.3$ and $0.4$: the points lie below the line.
>
> *Right end.* At $x = 1.645$ the line is at $2.983$, while the largest observation is $4.5$: above the line. Right tail heavier than Gaussian.
>
> *Shape.* Above, below, above: the points bend upwards, the exponential pattern of the table. The QQ plot explains the rejection in Worked example 10.5: the data are right-skewed. A model for positive skewed data (exponential, gamma, log-normal) would be a better starting point than a Gaussian.

### How much wiggle is normal?

The lecture shows normal QQ plots of genuinely Gaussian samples of sizes 10, 50, 100 and 10 000. With 10 000 points the plot is as straight as it gets. With 50 points there is already visible "fudge" at the lower end, and with 10 points the ends wander considerably. The extreme points are always the noisiest, because they are the rarest values. The opposite lesson comes from samples from Student's $t$ with 15 degrees of freedom, whose tails are heavier than Gaussian: with 50 or even 100 points the plot is hard to tell apart from a Gaussian one, and only with very large samples does the bending at the ends become clear. Rigollet's conclusion is pragmatic. A $t_{15}$ is close to a Gaussian with slightly larger variance, and treating it as Gaussian is fairly benign. A clearly bent plot, on the other hand, is a warning that no test of Gaussianity can override. And if the plot shows lighter tails than Gaussian, the noise is better behaved than the Gaussian model assumes, which is good news, but it is a reason to change the model rather than to declare the data Gaussian.

## 10.8 Do two samples come from the same distribution?

### The problem

Problem Set 7, Problem 2 turns the Kolmogorov–Smirnov idea into a comparison of two samples. Suppose $X_1, \ldots, X_n$ are i.i.d. with cdf $F$, $Y_1, \ldots, Y_m$ are i.i.d. with cdf $G$, the two samples are independent, and $F$ and $G$ are continuous and (for simplicity) increasing. The sizes $n$ and $m$ may differ. We test

$$
H_0 : F = G \qquad \text{versus} \qquad H_1 : F \ne G .
$$

Chapter 9 compared two *means*. This test compares two *distributions*. Examples: the response times of a web server before and after a software update (a faster average with a much worse worst case would matter), the incomes of two regions, the yields of a crop under two fertilizers. In none of these do we want to assume a parametric family.

Let $F_n$ and $G_m$ be the two empirical cdfs and

$$
T_{n,m} = \sup_{t \in \mathbb{R}}\big|F_n(t) - G_m(t)\big| .
$$

### A finite maximum, and a pivotal law

> **Proposition 10.14 (the two-sample KS statistic)**
>
> (a) $T_{n,m}$ is the maximum of the finitely many numbers $|F_n(z) - G_m(z)|$, where $z$ runs over the $n + m$ pooled observations.
>
> (b) If $H_0$ is true, then with $U_i = F(X_i)$ and $V_j = G(Y_j)$,
>
> $\displaystyle T_{n,m} = \sup_{0 \le x \le 1}\Big|\frac1n\sum_{i=1}^n \mathbb{1}\{U_i \le x\} - \frac1m\sum_{j=1}^m \mathbb{1}\{V_j \le x\}\Big|$,
>
> and $U_1, \ldots, U_n, V_1, \ldots, V_m$ are $n + m$ i.i.d. $\mathcal{U}([0, 1])$ variables.
>
> (c) Hence $T_{n,m}$ is pivotal: under $H_0$ its distribution depends only on $n$ and $m$, not on the unknown common cdf.

**Proof.** (a) Both $F_n$ and $G_m$ are right-continuous step functions that change value only at observations. Between two consecutive pooled observations, $z_{(k)} \le t < z_{(k+1)}$, both are constant, so $|F_n - G_m|$ equals its value at $z_{(k)}$. To the left of the smallest pooled observation both functions are 0, and from the largest on both are 1. So every value of $|F_n(t) - G_m(t)|$ is either 0 or one of the values at the pooled points, and the supremum is a maximum over those $n + m$ numbers.

(b) Under $H_0$, $F = G$, and $F$ is increasing, so $X_i \le t$ if and only if $F(X_i) \le F(t)$, that is, $U_i \le F(t)$; likewise $Y_j \le t$ if and only if $V_j \le F(t)$ (because $G = F$). So $F_n(t) - G_m(t)$ equals the expression inside the absolute value at $x = F(t)$. As $t$ runs over $\mathbb{R}$, $x = F(t)$ runs over $(0, 1)$; the endpoints $x = 0$ and $x = 1$ add nothing (there, with probability 1, both averages equal 0, respectively 1). By Proposition 10.10 each $U_i$ and each $V_j$ is uniform; the $U$'s are independent among themselves, so are the $V$'s, and the two samples are independent. So all $n + m$ are i.i.d. uniform.

(c) The right-hand side of (b) is a function of $n + m$ i.i.d. uniforms only. ∎

### Quantiles and a test with exact level

Let $q_\alpha$ be the $(1 - \alpha)$-quantile of the null distribution of $T_{n,m}$. Tables exist for some $(n, m)$, but, as the problem set notes, perhaps not for yours. Pivotality gives an algorithm:

1. Choose a large $M$. For $k = 1, \ldots, M$: draw $n + m$ i.i.d. uniforms, call the first $n$ of them $U$'s and the rest $V$'s, and compute $T^{(k)}$ by the finite maximum of (a).
2. Let $\hat q_\alpha$ be the empirical $(1 - \alpha)$-quantile of $T^{(1)}, \ldots, T^{(M)}$.

Because the null distribution of $T_{n,m}$ is discrete (it takes values in multiples of $1/\mathrm{lcm}(n, m)$), define $q_\alpha$ carefully: the smallest $q$ with $\mathbb{P}_{H_0}(T_{n,m} \le q) \ge 1 - \alpha$. Then the test

$$
\psi_\alpha = \mathbb{1}\{T_{n,m} > q_\alpha\}
$$

has $\mathbb{P}_{H_0}(\psi_\alpha = 1) = 1 - \mathbb{P}_{H_0}(T_{n,m} \le q_\alpha) \le \alpha$ for every $n$ and $m$: a test of **non-asymptotic level** $\alpha$, as Problem 2(f) asks.

For small samples we can do better than simulate. Under $H_0$ the $n + m$ pooled values are i.i.d. with a continuous distribution, so (with probability 1) they are distinct, and every assignment of the labels "$X$" and "$Y$" to their sorted positions is equally likely: there are $\binom{n+m}{n}$ such assignments, each with probability $1/\binom{n+m}{n}$. The statistic depends only on the label pattern. Enumerating all patterns gives the exact null distribution.

> **Worked example 10.7: two small samples**
>
> Six measurements with an old instrument: $X = 1.2, 2.8, 3.1, 4.6, 5.0, 6.3$. Five with a new one: $Y = 4.1, 5.5, 6.8, 7.2, 8.9$. Same distribution?
>
> *Pooled and sorted, with labels:* $1.2_X, 2.8_X, 3.1_X, 4.1_Y, 4.6_X, 5.0_X, 5.5_Y, 6.3_X, 6.8_Y, 7.2_Y, 8.9_Y$.
>
> *The two empirical cdfs at these points.* $F_6$: $\tfrac16, \tfrac26, \tfrac36, \tfrac36, \tfrac46, \tfrac56, \tfrac56, 1, 1, 1, 1$. $G_5$: $0, 0, 0, \tfrac15, \tfrac15, \tfrac15, \tfrac25, \tfrac25, \tfrac35, \tfrac45, 1$.
>
> *Absolute differences:* $0.167, 0.333, 0.500, 0.300, 0.467, 0.633, 0.433, 0.600, 0.400, 0.200, 0$. The maximum is at $5.0$: $T_{6,5} = \tfrac56 - \tfrac15 = \tfrac{19}{30} = 0.633$.
>
> *Exact null distribution.* There are $\binom{11}{6} = 462$ equally likely label patterns. Enumerating them, the number of patterns with $T \ge 19/30$ is 82, so the exact p-value is $82/462 = 0.177$. The upper tail of the null distribution is: $T = 1$ for 2 patterns, $T = 5/6$ for 10, $T = 4/5$ for 10, $T = 2/3$ for 28 and $T = 19/30$ for 32.
>
> *The 5% test.* $\mathbb{P}(T \ge 4/5) = 22/462 = 0.0476 \le 0.05$ but $\mathbb{P}(T \ge 2/3) = 50/462 = 0.108 > 0.05$. So $q_{0.05} = 2/3$ and the test rejects when $T_{6,5} > 2/3$, i.e. when $T_{6,5} \ge 4/5$; its exact level is $0.0476$. Our $0.633$ does not reach it: do not reject.
>
> *Reading.* All three of the smallest values came from the old instrument, which suggests the new one reads higher, but with $6 + 5$ observations a pattern this lopsided arises by chance about once in six times.

The figure shows the two staircases and the largest gap between them.

<!-- visual:f10-4 -->

The blue staircase (old instrument) climbs first; the orange one (new instrument) lags behind. The vertical arrow at $5.0$ marks the largest vertical distance, $19/30$. Notice that the gap is measured between the two step functions, not against any theoretical curve: neither $F$ nor $G$ is ever needed.

**Beyond the course: the large-sample version.** If $n, m \to \infty$ with $n/(n + m)$ converging to a number in $(0, 1)$, then under $H_0$, $\sqrt{nm/(n + m)}\;T_{n,m}$ converges to the Kolmogorov distribution of Section 10.4. In Worked example 10.7, $\sqrt{30/11} \times 0.633 = 1.046$, well below $1.358$; the large-sample approximation is rough at these sizes, but it agrees with the exact conclusion.

## 10.9 Testing independence with ranks

### The problem

Problem Set 7, Problem 3 asks a different question about pairs. Let $(X_1, Y_1), \ldots, (X_n, Y_n)$ be i.i.d. pairs of real random variables with a continuous joint distribution: hours of sleep and exam score for $n$ students, or the daily returns of two stocks, or rainfall and crop yield in $n$ fields. We test

$$
H_0 : X_1 \text{ and } Y_1 \text{ are independent} \qquad \text{versus} \qquad H_1 : X_1 \text{ and } Y_1 \text{ are not independent} .
$$

Chapter 9 (Section 9.10) tested independence of two *binary* variables. Here the variables are continuous and we assume nothing about their distributions. The device that removes the unknown distributions is to replace each value by its rank.

**Ranks.** Let $R_i$ be the rank of $X_i$ among $X_1, \ldots, X_n$: $R_i = 1$ if $X_i$ is the smallest, $R_i = n$ if it is the largest. Similarly $Q_i$ is the rank of $Y_i$ among $Y_1, \ldots, Y_n$. Since the distribution is continuous, there are no ties with probability 1, so $(R_1, \ldots, R_n)$ is a permutation of $(1, \ldots, n)$, and so is $(Q_1, \ldots, Q_n)$.

### The ranks have a known distribution

The ranks $R_1, \ldots, R_n$ are *not* independent, even though the $X_i$ are. They must be a permutation of $1, \ldots, n$: if $R_1 = 1$, then no other $R_i$ can equal 1, and $R_1 + \cdots + R_n = n(n+1)/2$ always. Knowing some ranks changes the distribution of the others. But their joint distribution is completely known.

> **Proposition 10.15 (the distribution of ranks)**
>
> (a) If $X_1, \ldots, X_n$ are i.i.d. with a continuous distribution, then $(R_1, \ldots, R_n)$ is uniformly distributed over the $n!$ permutations of $(1, \ldots, n)$. In particular its distribution does not depend on the distribution of the $X_i$.
>
> (b) If $H_0$ is true, the rank vectors $(R_1, \ldots, R_n)$ and $(Q_1, \ldots, Q_n)$ are independent. Hence their joint distribution is uniform over the $(n!)^2$ pairs of permutations, whatever the distribution of the data.

**Proof.** (a) Write $\mathbf{R}(\mathbf{x})$ for the rank vector of a vector $\mathbf{x} = (x_1, \ldots, x_n)$ with distinct entries. For a permutation $\pi$ of $\{1, \ldots, n\}$, let $\mathbf{x}_\pi = (x_{\pi(1)}, \ldots, x_{\pi(n)})$; reordering the entries reorders the ranks the same way, $\mathbf{R}(\mathbf{x}_\pi) = \mathbf{R}(\mathbf{x})_\pi$. Because the $X_i$ are i.i.d., the vector $\mathbf{X}_\pi$ has the same joint distribution as $\mathbf{X}$ (the joint law is a product of identical factors, and reordering the factors changes nothing). Hence, for any permutation $\mathbf{r}$,

$$
\mathbb{P}(\mathbf{R}(\mathbf{X}) = \mathbf{r}) = \mathbb{P}(\mathbf{R}(\mathbf{X}_\pi) = \mathbf{r}) = \mathbb{P}(\mathbf{R}(\mathbf{X})_\pi = \mathbf{r}) = \mathbb{P}(\mathbf{R}(\mathbf{X}) = \mathbf{r}_{\pi^{-1}}) .
$$

As $\pi$ ranges over all permutations, $\mathbf{r}_{\pi^{-1}}$ ranges over all permutations of $(1, \ldots, n)$. So all $n!$ rank vectors have the same probability, and since they exhaust the possibilities (no ties), each has probability $1/n!$.

(b) Under $H_0$ each pair $(X_i, Y_i)$ has independent coordinates, and the pairs are independent of each other. So the $2n$ variables $X_1, \ldots, X_n, Y_1, \ldots, Y_n$ are mutually independent, and in particular the vector $(X_1, \ldots, X_n)$ is independent of the vector $(Y_1, \ldots, Y_n)$. The rank vector $\mathbf{R}$ is a function of the first and $\mathbf{Q}$ of the second, so they are independent. Combining with (a), each pair of permutations has probability $(1/n!)^2$. ∎

### Spearman's rank correlation

Problem Set 7 proposes as test statistic the empirical correlation of the ranks,

$$
T_n = \frac{\sum_{i=1}^n (R_i - \bar R_n)(Q_i - \bar Q_n)}{\sqrt{\sum_{i=1}^n (R_i - \bar R_n)^2}\ \sqrt{\sum_{i=1}^n (Q_i - \bar Q_n)^2}} .
$$

It is known as **Spearman's rank correlation** (the name is not used in the problem set). Like any correlation it lies in $[-1, 1]$: $T_n = 1$ when the two rankings agree exactly, $T_n = -1$ when one is the reverse of the other. Under $H_0$ the two rankings are unrelated and $T_n$ should be close to 0.

Because ranks are always a permutation of $1, \ldots, n$, the denominator is not random, and the formula simplifies.

> **Proposition 10.16 (simplified form)**
>
> $\bar R_n = \bar Q_n = \dfrac{n + 1}{2}$, $\displaystyle\sum_{i=1}^n (R_i - \bar R_n)^2 = \sum_{i=1}^n (Q_i - \bar Q_n)^2 = \frac{n(n^2 - 1)}{12}$, and
>
> $\displaystyle T_n = \frac{12}{n(n^2 - 1)}\sum_{i=1}^n R_iQ_i - \frac{3(n + 1)}{n - 1}$.

**Proof.** The ranks are $1, \ldots, n$ in some order, so sums over $i$ of functions of $R_i$ are sums over $k = 1, \ldots, n$. Using $\sum_k k = n(n+1)/2$ and $\sum_k k^2 = n(n+1)(2n+1)/6$:

$$
\bar R_n = \frac1n\cdot\frac{n(n + 1)}{2} = \frac{n + 1}{2},
$$

$$
\sum_i (R_i - \bar R_n)^2 = \sum_k k^2 - n\bar R_n^2 = \frac{n(n + 1)(2n + 1)}{6} - \frac{n(n + 1)^2}{4} = \frac{n(n + 1)\big(2(2n + 1) - 3(n + 1)\big)}{12} = \frac{n(n + 1)(n - 1)}{12} .
$$

The same holds for the $Q$'s. For the numerator, $\sum_i (R_i - \bar R_n)(Q_i - \bar Q_n) = \sum_i R_iQ_i - n\bar R_n\bar Q_n = \sum_i R_iQ_i - n(n + 1)^2/4$. Dividing by $\sqrt{(\cdot)(\cdot)} = n(n^2 - 1)/12$:

$$
T_n = \frac{12}{n(n^2 - 1)}\sum_i R_iQ_i - \frac{12}{n(n^2 - 1)}\cdot\frac{n(n + 1)^2}{4} = \frac{12}{n(n^2 - 1)}\sum_i R_iQ_i - \frac{3(n + 1)}{n - 1},
$$

since $3n(n+1)^2/(n(n-1)(n+1)) = 3(n+1)/(n-1)$. ∎

Sanity check with $n = 3$ and identical rankings $R = Q = (1, 2, 3)$: $\sum R_iQ_i = 14$, so $T_3 = \frac{12}{24}\cdot 14 - \frac{12}{2} = 7 - 6 = 1$, as it must be.

### The test

By Proposition 10.15, under $H_0$ the pair of rank vectors has the same distribution as the rank vectors $(R_1', \ldots, R_n')$ and $(Q_1', \ldots, Q_n')$ of two independent samples of i.i.d. $\mathcal{U}([0, 1])$ variables. Hence $T_n$ has, under $H_0$, the same distribution as

$$
S_n = \frac{12}{n(n^2 - 1)}\sum_{i=1}^n R_i'Q_i' - \frac{3(n + 1)}{n - 1},
$$

a distribution that depends on $n$ only. The algorithm of Problem 3, question 8, follows: draw two independent uniform samples of size $n$, rank each, compute $S_n$; repeat $M$ times; take the empirical $(1 - \alpha)$-quantile. (Simpler still, draw two random permutations directly.) With $q_\alpha$ the $(1 - \alpha)$-quantile of $S_n$, defined as in Section 10.8, the test $\mathbb{1}\{T_n > q_\alpha\}$ has non-asymptotic level $\alpha$ against positive dependence; for the two-sided alternative "not independent", use the quantile of $|S_n|$ and reject when $|T_n|$ exceeds it.

> **Worked example 10.8: a rank test by hand**
>
> Six pairs $(X_i, Y_i)$: $(3.1, 12)$, $(4.7, 15)$, $(2.2, 11)$, $(5.9, 14)$, $(4.0, 16)$, $(6.5, 19)$.
>
> *Ranks.* Sorted $X$: $2.2 < 3.1 < 4.0 < 4.7 < 5.9 < 6.5$, so $R = (2, 4, 1, 5, 3, 6)$. Sorted $Y$: $11 < 12 < 14 < 15 < 16 < 19$, so $Q = (2, 4, 1, 3, 5, 6)$.
>
> *Statistic.* $\sum R_iQ_i = 4 + 16 + 1 + 15 + 15 + 36 = 87$. With $n = 6$, $n(n^2 - 1) = 210$, so $T_6 = \frac{12 \times 87}{210} - \frac{3 \times 7}{5} = 4.9714 - 4.2 = 0.7714 = \tfrac{27}{35}$.
>
> *Exact null distribution.* Under $H_0$, $\mathbf{Q}$ is a uniformly random permutation independent of $\mathbf{R}$; equivalently, after reordering the pairs so that $R = (1, \ldots, 6)$, $\sum R_iQ_i = \sum_k k\,\pi(k)$ for a uniform random permutation $\pi$. Enumerating the $720$ permutations: $\sum k\,\pi(k) \ge 87$ for 37 of them, so the one-sided p-value is $37/720 = 0.0514$; by symmetry of the null distribution, the two-sided p-value is $74/720 = 0.103$.
>
> *The 5% tests.* One-sided: $\mathbb{P}(T_6 \ge 29/35) = 21/720 = 0.029$ while $\mathbb{P}(T_6 \ge 27/35) = 0.0514 > 0.05$, so the test rejects only when $T_6 \ge 29/35$ (exact level $0.029$). Two-sided: reject when $|T_6| \ge 31/35$, exact level $24/720 = 0.033$. Our $27/35$ misses both: do not reject, though the one-sided p-value is just above 5%.
>
> *Discreteness.* With $n = 6$ the statistic takes only 36 values, so the attainable levels jump; no test based on $T_6$ alone has level exactly 5%. This is the price of exactness with tiny samples.

## 10.10 Using goodness-of-fit tests in practice

The tests of this chapter are tools for checking assumptions. The lecture adds several warnings that apply to all of them.

**What they are for.** The main use in the course is checking whether Gaussian methods are justified: Student's test (Chapter 9), and the $t$ and $F$ tests of linear regression, which assume Gaussian noise (Chapter 11). In regression the noise is not observed; one checks the residuals instead, with a QQ plot and possibly a Lilliefors-type test. (Beyond the course: residuals are not exactly i.i.d., even when the errors are, so such checks are approximate.) The other standard use, from the start of the chapter, is auditing a testing procedure by checking that its p-values are uniform under the null.

**Which test.** For a fully specified continuous $F^0$, use Kolmogorov–Smirnov (or Cramér–von Mises, Anderson–Darling). For a family with estimated location and scale, use the Lilliefors correction, never the KS table. For discrete data, or binned data, use the chi-square test, keeping in mind that its theory is only asymptotic; the lecture contrasts this with KS and Lilliefors, which can be calibrated exactly for every $n$ by simulation.

**Statistical versus practical significance.** Failing to reject never proves the model, and with small samples goodness-of-fit tests have little power. With very large samples they detect deviations too small to matter. Combine the formal test with a QQ plot, and ask whether the deviation you see would change the conclusions you care about.

**Asymmetry of motives.** Rigollet's observation that many practitioners want to accept $H_0$, and therefore prefer the test least likely to reject, is the reason for discipline: choose the test before looking at the data, and use the correct calibration.

> **Warning: testing a model and then using it**
>
> Beyond the course: if a normality test is run first and a $t$ test is run only when normality is not rejected, the second test is performed conditionally on the outcome of the first, and its nominal level is no longer exactly guaranteed. With a moderate sample and a mild deviation the effect is usually small, but the logic is worth keeping in mind; a QQ plot used as a sanity check, rather than as a formal gate, avoids most of the problem.

## 10.11 Exercises

1. **(Concept)** For each question, say whether it is a goodness-of-fit question; if so, whether the null hypothesis is simple or composite, and which test of this chapter fits. (a) Is the mean of i.i.d. $\mathcal{N}(\mu, 1)$ data equal to 0? (b) Is the last digit of self-reported body weights uniform on $\{0, 1, \ldots, 9\}$? (c) Are adult heights in a population Gaussian? (d) Are the waiting times at a counter exponential with mean 2 minutes? (e) Do two classes taking the same exam have the same distribution of scores? Finally, explain why failing to reject in (c) does not show that heights are Gaussian.
2. **(Computation)** A city's adult population is 55%, 25%, 12% and 8% in four groups. A panel of 400 jurors contains 252, 80, 40 and 28 members of these groups. Test at level 5% whether the panel is drawn from the population proportions. Give the statistic, the degrees of freedom, the decision and the p-value, and say which group contributes most to the statistic.
3. **(Computation)** (From the lecture's zodiac example.) The signs of 256 company heads are tested for uniformity over the 12 signs. (a) What is the expected count per sign, and how much does Pisces, with 29, contribute to Pearson's statistic? (b) Suppose the other 256 − 29 heads were spread exactly evenly over the other 11 signs (ignore that the counts would not be integers). Show that the statistic would be $T = \frac{12}{11}(c - e)^2/e$ with $c = 29$ and $e$ the expected count, and evaluate it. (c) In the same scenario, how large would the Pisces count $c$ have to be for rejection at level 5%? Use $q_{0.05}(\chi^2_{11}) = 19.675$.
4. **(Proof)** (a) Show that Pearson's statistic can be written $T_n = \sum_j N_j^2/(np_j^0) - n$. (b) Let $\Sigma = \mathrm{diag}(\mathbf{p}) - \mathbf{p}\mathbf{p}^\top$ with $\mathbf{p} \in \Delta_K$, $G = \mathrm{diag}(\mathbf{p})^{-1}$, and $\Sigma^{+}$ the Moore–Penrose pseudoinverse of $\Sigma$. Show that the null space of $\Sigma$ is spanned by $\mathbf{1}$, and that $\mathbf{v}^\top G\mathbf{v} = \mathbf{v}^\top\Sigma^{+}\mathbf{v}$ for every $\mathbf{v}$ with $\sum_j v_j = 0$. (You may use that $\Sigma\Sigma^{+}\Sigma = \Sigma$ and that the range of a symmetric matrix is the orthogonal complement of its null space.) (c) Check (b) numerically for $\mathbf{p} = (0.5, 0.3, 0.2)$ and $\mathbf{v} = (0.1, -0.05, -0.05)$.
5. **(Proof and computation)** Take $K = 2$, so the data are Bernoulli with $p = p_1$ and $p_2 = 1 - p$. Show that Pearson's statistic for $H_0: p = p^0$ equals $Z_n^2$, where $Z_n = \sqrt n(\hat p - p^0)/\sqrt{p^0(1 - p^0)}$ is the statistic of the coin test of Chapter 8. Explain why this agrees with the $K - 1 = 1$ degree of freedom of Theorem 10.2. Evaluate both for $n = 100$, 60 successes, $p^0 = 0.5$.
6. **(Computation)** In 250 families with three children, the number of girls is 0 in 30 families, 1 in 85, 2 in 95 and 3 in 40. Test at level 5% whether the number of girls is binomial $\mathrm{Bin}(3, p)$ for some $p$. Give $\hat p$, the expected counts, the statistic, the degrees of freedom and the p-value.
7. **(Computation)** Five observations $0.15, 0.4, 0.7, 1.6, 2.9$ are to be tested against the exponential distribution with mean 1, $F^0(x) = 1 - e^{-x}$ for $x \ge 0$. Compute the KS statistic with Proposition 10.9, showing the table, and decide at level 5% using the exact critical value $0.563$ for $\sup_t|F_n - F^0|$ at $n = 5$.
8. **(Proof)** (a) Let $X$ be Bernoulli(1/2). Compute the distribution of $F(X)$ and show it is not uniform. (b) Let $F$ be a continuous, strictly increasing cdf and $U \sim \mathcal{U}([0, 1])$. Show that $F^{-1}(U)$ has cdf $F$. (c) Use (b) to explain why the simulated KS quantiles of Section 10.5 can be computed from uniform samples, and how one would simulate data from $F^0$ if needed.
9. **(Proof)** Show that for every sample without ties and every continuous $F^0$, $\sup_t|F_n(t) - F^0(t)| \ge 1/(2n)$, with equality if and only if $F^0(X_{(i)}) = (i - \tfrac12)/n$ for every $i$. What does this say about the smallest possible value of $T_n$, and how does it relate to the plotting positions mentioned in Section 10.7?
10. **(Proof and computation)** (a) Let $W$ be a Brownian motion and $B(u) = W(u) - uW(1)$. Show that $\mathrm{Cov}(B(u), B(v)) = \min(u, v) - uv$. (b) For $n = 400$, give the half-width of the pointwise asymptotic 95% confidence interval for $F(t)$ at a point where $F(t) = 1/2$, using Theorem 10.5(b) with the worst-case variance. (c) Give the half-width of the simultaneous 95% band $F_n(t) \pm c$, valid for all $t$ at once, from Donsker's theorem, and compare.
11. **(Computation)** How large must $n$ be so that $\sup_t|F_n(t) - F(t)| \le 0.05$ with probability at least about 0.95, (a) according to the Kolmogorov limit ($q_{0.05} = 1.3581$), and (b) according to the Dvoretzky–Kiefer–Wolfowitz inequality $\mathbb{P}(\sup_t|F_n - F| > \varepsilon) \le 2e^{-2n\varepsilon^2}$? (c) Explain why the two answers almost coincide.
12. **(Proof)** We want to test whether i.i.d. positive data are exponential with *some* rate $\lambda > 0$. With $\hat\lambda = 1/\bar X_n$, consider $L_n = \sqrt n\sup_{t \ge 0}|F_n(t) - (1 - e^{-t/\bar X_n})|$. Prove that under $H_0$ the distribution of $L_n$ does not depend on $\lambda$, and describe how to compute its quantiles.
13. **(Concept)** (Adapted from Problem Set 7, Problem 1.) For large samples from each of the following distributions, describe the shape of the normal QQ plot at the left end, at the right end, and overall: (a) $\mathcal{N}(0, 1)$; (b) $\mathcal{U}([-\sqrt 3, \sqrt 3])$; (c) the Cauchy distribution with density $1/(\pi(1 + x^2))$; (d) the exponential distribution with parameter 1; (e) the Laplace distribution with density $\frac{\lambda}{2}e^{-\lambda|x|}$, $\lambda = \sqrt 2$. Why were the uniform and Laplace parameters chosen as they are? Compute the population QQ curve $G^{-1}(\Phi(x))$ at $x = 2$ for (b), (d) and (e), and at $x = -2$ for (d).
14. **(Computation)** Five measurements: $9.1, 10.4, 11.0, 12.2, 14.3$. (a) Compute the points of the normal QQ plot with the course's positions $i/n$, $i = 1, \ldots, 4$. Estimate $\mu$ and $\sigma$ from the line through the first and last of these points, and compare with $\bar X_n$ and $\sqrt{S_n}$. (b) Repeat with the positions $(i - \tfrac12)/5$, $i = 1, \ldots, 5$, using the least-squares line. Explain the difference.
15. **(Proof)** (Adapted from Problem Set 7, Problem 3.) Let $(R_1, \ldots, R_n)$ be uniformly distributed over the permutations of $(1, \ldots, n)$. (a) Show that $\mathrm{Var}(R_1) = (n^2 - 1)/12$. (b) Use the fact that $R_1 + \cdots + R_n$ is constant to show that $\mathrm{Cov}(R_1, R_2) = -(n + 1)/12$, a precise version of "the ranks are not independent". (c) Under $H_0$ of Section 10.9, show that $\mathbb{E}[T_n] = 0$.
16. **(Proof and computation)** (Adapted from Problem Set 7, Problem 2.) (a) In the setting of Section 10.8, what is the distribution of $U_i = F(X_i)$, and why? (b) Show that $T_{n,m}$ only takes values that are multiples of $1/\mathrm{lcm}(n, m)$. (c) For $n = m = 2$, list the $\binom{4}{2} = 6$ label patterns with their values of $T_{2,2}$ and find the exact null distribution. (d) Show that for $n = m = 2$ the only test of the form $\mathbb{1}\{T_{2,2} > q\}$ with level at most 5% never rejects. What is the smallest attainable positive level?
17. **(Application)** An analyst checks the Gaussianity of $n = 10$ regression residuals. She computes $\sup_t|F_n(t) - \Phi_{\hat\mu, \hat\sigma^2}(t)| = 0.30$, looks it up in the Kolmogorov–Smirnov table, and writes "normality accepted, p = 0.27". (a) What is wrong? (b) What is the correct conclusion at level 5%, given the simulated Lilliefors quantile $0.266$ and simulated p-value about $0.014$? (c) Suppose the correct test had *not* rejected. What could she legitimately conclude, and what else should she look at?

### Solutions

> **Solution 10.1**
>
> (a) Not goodness of fit: the model $\mathcal{N}(\mu, 1)$ is assumed, and the question concerns one parameter. A parametric test (Chapter 8 or 9).
>
> (b) Goodness of fit with a simple null on a finite space of 10 values: the chi-square test with $K - 1 = 9$ degrees of freedom. (Heaping on 0 and 5 is a classic sign of rounding by respondents.)
>
> (c) Goodness of fit with a composite null, the Gaussian family with unknown $(\mu, \sigma^2)$: the Kolmogorov–Lilliefors test, backed by a normal QQ plot; a binned chi-square test with $K - 3$ degrees of freedom is also possible.
>
> (d) Goodness of fit with a simple null, the fully specified continuous $F^0(x) = 1 - e^{-x/2}$: the Kolmogorov–Smirnov test (or Cramér–von Mises, Anderson–Darling).
>
> (e) A two-sample goodness-of-fit question, $H_0: F = G$: the two-sample KS test of Section 10.8.
>
> Failing to reject in (c) means only that the data are not inconsistent with a Gaussian at the chosen level. Goodness-of-fit tests have low power against the huge set of non-Gaussian alternatives, especially with small samples, so many non-Gaussian distributions would also fail to be rejected.

> **Solution 10.2**
>
> Expected counts: $400 \times (0.55, 0.25, 0.12, 0.08) = (220, 100, 48, 32)$. Deviations: $32, -20, -8, -4$ (sum 0). Contributions: $32^2/220 = 4.6545$, $20^2/100 = 4.0000$, $8^2/48 = 1.3333$, $4^2/32 = 0.5000$. So $T = 10.488$.
>
> Degrees of freedom $K - 1 = 3$; $q_{0.05}(\chi^2_3) = 7.815$. Since $10.488 > 7.815$, reject at level 5%. The p-value is $\mathbb{P}(\chi^2_3 > 10.488) = 0.0148$.
>
> The first group contributes most (4.65), closely followed by the second (4.00): the panel has too many members of the largest group and too few of the second. Note that the smallest group, with a relative shortfall of $4/32 = 12.5\%$, contributes least, because its expected count is small.

> **Solution 10.3**
>
> (a) $e = 256/12 = 21.333$. Pisces contributes $(29 - 21.333)^2/21.333 = 7.667^2/21.333 = 58.778/21.333 = 2.755$.
>
> (b) Each other sign receives $(256 - c)/11$. Since $256 = 12e$, $(256 - c)/11 - e = (12e - c - 11e)/11 = (e - c)/11$. Each of the 11 other cells contributes $\big((e - c)/11\big)^2/e = (c - e)^2/(121e)$, together $(c - e)^2/(11e)$. Adding the Pisces term $(c - e)^2/e$ gives $T = (c - e)^2/e \times (1 + 1/11) = \frac{12}{11}(c - e)^2/e$. For $c = 29$: $T = \frac{12}{11} \times 2.755 = 3.006$.
>
> (c) Reject when $\frac{12}{11}(c - e)^2/e > 19.675$, i.e. $(c - e)^2 > 19.675 \times \frac{11}{12} \times 21.333 = 384.76$, i.e. $c - e > 19.615$, i.e. $c > 40.95$. So Pisces would need at least 41 heads, nearly twice the expected 21.3. A single cell with 29 is nowhere near significant once one accounts for the fact that there are 12 cells, any of which could have stood out.

> **Solution 10.4**
>
> (a) Expand $(N_j - np_j^0)^2/(np_j^0) = N_j^2/(np_j^0) - 2N_j + np_j^0$. Summing over $j$: $\sum_j N_j^2/(np_j^0) - 2n + n = \sum_j N_j^2/(np_j^0) - n$, since $\sum_j N_j = n$ and $\sum_j p_j^0 = 1$.
>
> (b) *Null space.* $\Sigma\mathbf{x} = 0$ means $p_jx_j = p_j(\mathbf{p}^\top\mathbf{x})$ for every $j$, i.e. $x_j = \mathbf{p}^\top\mathbf{x}$ (as $p_j > 0$): all coordinates equal. Conversely $\Sigma\mathbf{1} = 0$ (Proposition 10.1). So the null space is $\mathrm{span}(\mathbf{1})$, and since $\Sigma$ is symmetric its range is $\mathbf{1}^\perp$, the vectors whose coordinates add to 0.
>
> *Quadratic forms.* Let $\mathbf{v} \in \mathbf{1}^\perp$, so $\mathbf{v} = \Sigma\mathbf{w}$ for some $\mathbf{w}$. Then $\mathbf{v}^\top G\mathbf{v} = \mathbf{w}^\top\Sigma G\Sigma\mathbf{w} = \mathbf{w}^\top\Sigma\mathbf{w}$, by the identity $\Sigma G\Sigma = \Sigma$ proved in Section 10.2. And $\mathbf{v}^\top\Sigma^{+}\mathbf{v} = \mathbf{w}^\top\Sigma\Sigma^{+}\Sigma\mathbf{w} = \mathbf{w}^\top\Sigma\mathbf{w}$. The two are equal.
>
> (c) $\mathbf{v}^\top G\mathbf{v} = 0.1^2/0.5 + 0.05^2/0.3 + 0.05^2/0.2 = 0.02 + 0.008333 + 0.0125 = 0.040833$. A numerical computation of $\Sigma^{+}$ (e.g. with numpy's `pinv`) gives the same $0.040833$.

> **Solution 10.5**
>
> With $\hat p_1 = \hat p$, $\hat p_2 = 1 - \hat p$, the two deviations are $\hat p - p^0$ and $(1 - \hat p) - (1 - p^0) = -(\hat p - p^0)$. Hence
>
> $\displaystyle T_n = n(\hat p - p^0)^2\Big(\frac{1}{p^0} + \frac{1}{1 - p^0}\Big) = \frac{n(\hat p - p^0)^2}{p^0(1 - p^0)} = Z_n^2$.
>
> Under $H_0$, $Z_n \to \mathcal{N}(0, 1)$ by the CLT, so $Z_n^2 \to \chi^2_1$ by continuous mapping: exactly $K - 1 = 1$ degree of freedom. The tests $\mathbb{1}\{T_n > q_\alpha(\chi^2_1)\}$ and $\mathbb{1}\{|Z_n| > q_{\alpha/2}(\mathcal{N}(0, 1))\}$ are the same test, since $q_\alpha(\chi^2_1) = q_{\alpha/2}(\mathcal{N}(0,1))^2$ (Chapter 9).
>
> Numbers: $\hat p = 0.6$, $Z_n = \sqrt{100}(0.1)/0.5 = 2$, $T_n = 100 \times 0.01/0.25 = 4 = 2^2$. Directly with counts: $(60 - 50)^2/50 + (40 - 50)^2/50 = 2 + 2 = 4$. Since $4 > 3.841$, reject at 5%.

> **Solution 10.6**
>
> *MLE.* Under $H_0$ the 250 families give $3 \times 250 = 750$ births, of which $85 + 2 \times 95 + 3 \times 40 = 395$ are girls; the binomial MLE is $\hat p = 395/750 = 0.52667$.
>
> *Expected counts.* $250\binom{3}{k}\hat p^k(1 - \hat p)^{3-k}$ for $k = 0, 1, 2, 3$: $26.512$, $88.498$, $98.469$, $36.521$ (they add to 250).
>
> *Statistic.* $\dfrac{3.488^2}{26.512} + \dfrac{3.498^2}{88.498} + \dfrac{3.469^2}{98.469} + \dfrac{3.479^2}{36.521} = 0.4589 + 0.1382 + 0.1222 + 0.3313 = 1.051$.
>
> *Degrees of freedom.* $K - d - 1 = 4 - 1 - 1 = 2$; $q_{0.05}(\chi^2_2) = 5.991$. Do not reject. The p-value is $e^{-1.051/2} = 0.591$.
>
> The binomial model, which assumes the sexes of siblings are independent with a common probability, is consistent with these counts.

> **Solution 10.7**
>
> $F^0(X_{(i)}) = 1 - e^{-X_{(i)}}$ for the sorted data, and the two columns of Proposition 10.9 with $n = 5$:
>
> | $i$ | $X_{(i)}$ | $F^0(X_{(i)})$ | $i/5 - F^0$ | $F^0 - (i-1)/5$ |
> |---|---|---|---|---|
> | 1 | 0.15 | 0.1393 | 0.0607 | 0.1393 |
> | 2 | 0.4 | 0.3297 | 0.0703 | 0.1297 |
> | 3 | 0.7 | 0.5034 | 0.0966 | 0.1034 |
> | 4 | 1.6 | 0.7981 | 0.0019 | 0.1981 |
> | 5 | 2.9 | 0.9450 | 0.0550 | 0.1450 |
>
> The largest entry is $0.1981$, at $X_{(4)} = 1.6$, on the left of the jump: just below 1.6 only three of five observations ($60\%$) are counted while $F^0$ is already at $79.8\%$. So $\sup_t|F_n - F^0| = 0.198$ and $T_5 = \sqrt 5 \times 0.198 = 0.443$. Since $0.198 < 0.563$, do not reject (the exact p-value is about $0.97$). Five observations agree well with an exponential with mean 1.

> **Solution 10.8**
>
> (a) $F(0) = 1/2$ and $F(1) = 1$, so $F(X)$ equals $1/2$ or $1$, each with probability $1/2$. It is a discrete variable, not uniform: for instance $\mathbb{P}(F(X) \le 0.4) = 0 \ne 0.4$.
>
> (b) $F$ is continuous and strictly increasing, so $F^{-1}$ is well defined on $(0, 1)$ and $F^{-1}(u) \le x$ if and only if $u \le F(x)$. Hence $\mathbb{P}(F^{-1}(U) \le x) = \mathbb{P}(U \le F(x)) = F(x)$.
>
> (c) Section 10.5 showed that under $H_0$ the KS statistic is the same function of $U_i = F^0(X_i)$ as of the original data, and that the $U_i$ are i.i.d. uniform. So simulating uniforms and applying the formula with $F^0(x) = x$ reproduces the exact null distribution, for every continuous $F^0$ at once. If one wanted to simulate the data themselves (for example to study power against some $F$), (b) does it: $X = F^{-1}(U)$, the *inverse transform* method.

> **Solution 10.9**
>
> At each order statistic, the two candidates of Proposition 10.9 are $a_i = i/n - F^0(X_{(i)})$ and $b_i = F^0(X_{(i)}) - (i - 1)/n$, and $a_i + b_i = 1/n$. So $\max(a_i, b_i) \ge 1/(2n)$ for every $i$, and the supremum, which is $\max_i\max(a_i, b_i)$, is at least $1/(2n)$. Equality holds if and only if $a_i = b_i = 1/(2n)$ for every $i$, i.e. $F^0(X_{(i)}) = i/n - 1/(2n) = (i - \tfrac12)/n$.
>
> So $T_n \ge \sqrt n/(2n) = 1/(2\sqrt n)$; the smallest possible statistic is attained by the "perfect" sample whose transformed order statistics sit exactly at $(i - \tfrac12)/n$. These are precisely the plotting positions $(i - \tfrac12)/n$ that many programs use for QQ plots: they are where the order statistics "should" be, in the KS sense.

> **Solution 10.10**
>
> (a) Use $\mathrm{Cov}(W(s), W(t)) = \min(s, t)$ and bilinearity:
>
> $\displaystyle \mathrm{Cov}(B(u), B(v)) = \min(u, v) - v\min(u, 1) - u\min(1, v) + uv\min(1, 1) = \min(u, v) - uv - uv + uv = \min(u, v) - uv$,
>
> since $u, v \le 1$. In particular $\mathrm{Var}(B(u)) = u - u^2 = u(1 - u)$.
>
> (b) Theorem 10.5(b): $F_n(t) \approx \mathcal{N}(F(t), F(t)(1 - F(t))/n)$, with worst-case variance $1/(4n)$. The half-width is $1.96 \times \frac{1}{2\sqrt{400}} = 1.96/40 = 0.049$.
>
> (c) Donsker: $\mathbb{P}(\sqrt n\sup_t|F_n - F| \le 1.358) \to 0.95$, so the band $F_n(t) \pm 1.358/\sqrt n = F_n(t) \pm 0.0679$ contains the whole curve $F$ with probability about 95%. It is about 39% wider than the pointwise interval ($0.0679/0.049 = 1.39$): covering every $t$ simultaneously costs more than covering one.

> **Solution 10.11**
>
> (a) We need $\mathbb{P}(\sqrt n\sup|F_n - F| > \sqrt n \times 0.05) \approx 0.05$, i.e. $\sqrt n \times 0.05 = 1.3581$, so $n = (1.3581/0.05)^2 = 27.162^2 = 737.8$; take $n = 738$.
>
> (b) $2e^{-2n(0.05)^2} \le 0.05$ means $e^{-0.005n} \le 0.025$, i.e. $n \ge \ln 40/0.005 = 3.6889/0.005 = 737.8$; again $n = 738$.
>
> (c) The Kolmogorov tail is $\mathbb{P}(\sup|B| > x) = 2e^{-2x^2} - 2e^{-8x^2} + \cdots$, and for $x \approx 1.36$ the second term is $2e^{-14.8} \approx 7 \times 10^{-7}$, negligible. So the DKW bound $2e^{-2x^2}$ with $x = \sqrt n\,\varepsilon$ is essentially the exact asymptotic tail. The bound has the advantage of holding for every $n$ and every $F$.

> **Solution 10.12**
>
> Under $H_0$, write $X_i = E_i/\lambda$ with $E_1, \ldots, E_n$ i.i.d. $\mathrm{Exp}(1)$ (if $E \sim \mathrm{Exp}(1)$ then $\mathbb{P}(E/\lambda > x) = e^{-\lambda x}$). Then $\bar X_n = \bar E_n/\lambda$ and $X_i/\bar X_n = E_i/\bar E_n$: the unknown $\lambda$ cancels.
>
> Now substitute $u = t/\bar X_n$, which runs over $[0, \infty)$ as $t$ does. Since $X_i \le t$ iff $X_i/\bar X_n \le u$,
>
> $\displaystyle L_n = \sqrt n\sup_{u \ge 0}\Big|\frac1n\sum_{i=1}^n \mathbb{1}\Big\{\frac{E_i}{\bar E_n} \le u\Big\} - (1 - e^{-u})\Big|$,
>
> a function of $E_1, \ldots, E_n$ alone, whose joint law is fixed. So $L_n$ is pivotal. Its quantiles: simulate $M$ samples of $n$ i.i.d. $\mathrm{Exp}(1)$ variables, compute $L_n$ for each (with its own $\bar E_n$, using the order-statistic formula with $F^0(x) = 1 - e^{-x/\bar E_n}$), and take the empirical $(1 - \alpha)$-quantile. The key property is that the exponential family is a scale family and $\bar X_n$ is a scale-equivariant estimator; this is the exponential analogue of the Kolmogorov–Lilliefors test.

> **Solution 10.13**
>
> (a) Gaussian: points along a straight line, wiggling only at the extreme ends.
>
> (b) Uniform: both tails lighter than Gaussian. At the left end the points are above the line, at the right end below: an S shape, flat at the ends, because the data cannot go beyond $\pm\sqrt 3$.
>
> (c) Cauchy: both tails extremely heavy. Left end far below, right end far above; a few points shoot off and the middle looks almost flat by comparison.
>
> (d) Exponential: no left tail (light) and a right tail decaying like $e^{-x}$ (heavy). Above the line at both ends: a convex, U-shaped curve.
>
> (e) Laplace: both tails heavier than Gaussian ($e^{-\lambda|x|}$ versus $e^{-x^2/2}$), but mildly: steeper at both ends, a gentle inverted S. In small samples it can look nearly straight.
>
> The parameters give the uniform and the Laplace variance 1, like $\mathcal{N}(0, 1)$: $\mathrm{Var}(\mathcal{U}([-a, a])) = a^2/3 = 1$ for $a = \sqrt 3$, and the Laplace variance is $2/\lambda^2 = 1$ for $\lambda = \sqrt 2$. So the differences seen in the plots are differences of *shape*, not of scale. The exponential with parameter 1 also has variance 1 but mean 1.
>
> Population QQ values with $\Phi(2) = 0.97725$: uniform $\sqrt 3(2 \times 0.97725 - 1) = 1.653$, below the line $y = 2$ (light). Exponential, $G^{-1}(u) = -\ln(1 - u)$: $-\ln(0.02275) = 3.783$ at $x = 2$, above the reference line $y = 1 + x = 3$ (heavy right tail), and $-\ln(0.97725) = 0.023$ at $x = -2$, far above the line value $-1$ (no left tail). Laplace, $G^{-1}(u) = -\ln(2(1 - u))/\lambda$ for $u \ge 1/2$: $-\ln(0.0455)/\sqrt 2 = 2.185$, above $y = 2$ (heavier, but only a little).

> **Solution 10.14**
>
> (a) Sorted data $9.1, 10.4, 11.0, 12.2, 14.3$. Levels $1/5, \ldots, 4/5$ give $\Phi^{-1}$ values $-0.8416, -0.2533, 0.2533, 0.8416$, so the points are $(-0.8416, 9.1)$, $(-0.2533, 10.4)$, $(0.2533, 11.0)$, $(0.8416, 12.2)$. The line through the first and last has slope $(12.2 - 9.1)/(2 \times 0.8416) = 3.1/1.6832 = 1.842$ and passes through the midpoint $(0, 10.65)$. So $\hat\mu \approx 10.65$ and $\hat\sigma \approx 1.84$. The sample values are $\bar X_n = 11.4$ and $\sqrt{S_n} = 1.761$ (the squared deviations add to $15.5$, so $S_n = 3.1$).
>
> (b) Levels $0.1, 0.3, 0.5, 0.7, 0.9$ give $-1.2816, -0.5244, 0, 0.5244, 1.2816$. These are symmetric about 0, so the least-squares intercept is the mean of the $y$'s, $11.4$; the least-squares slope is $\sum x_iy_i/\sum x_i^2 = 1.984$.
>
> Two things differ between (a) and (b). In (a) the line uses only two of the points. The course's positions $i/n$ also drop the largest observation (its level would be 1, with $\Phi^{-1}(1) = \infty$) and are not symmetric, so with five points the intercept is shifted down: the largest value 14.3 is ignored. With symmetric positions every point is used and the intercept equals $\bar X_n$ exactly. For large $n$ the two conventions give practically the same picture; for tiny samples the convention matters.

> **Solution 10.15**
>
> (a) $R_1$ is uniform on $\{1, \ldots, n\}$ (each value is taken by $(n - 1)!$ of the $n!$ equally likely permutations). So $\mathbb{E}[R_1] = (n + 1)/2$ and $\mathbb{E}[R_1^2] = (n + 1)(2n + 1)/6$, giving $\mathrm{Var}(R_1) = \frac{(n + 1)(2n + 1)}{6} - \frac{(n + 1)^2}{4} = \frac{(n + 1)(4n + 2 - 3n - 3)}{12} = \frac{(n + 1)(n - 1)}{12} = \frac{n^2 - 1}{12}$.
>
> (b) $R_1 + \cdots + R_n = n(n + 1)/2$ is constant, so its variance is 0. By symmetry all $\mathrm{Var}(R_i)$ are equal and all $\mathrm{Cov}(R_i, R_j)$, $i \ne j$, are equal to some $c$. Then $0 = n\,\mathrm{Var}(R_1) + n(n - 1)c$, so $c = -\mathrm{Var}(R_1)/(n - 1) = -(n + 1)/12$. A nonzero covariance proves the ranks are dependent; the negative sign matches intuition (if $R_1$ is large, the remaining ranks must be smaller).
>
> (c) Under $H_0$, $R_i$ and $Q_i$ are independent (Proposition 10.15(b)), so $\mathbb{E}[R_iQ_i] = \mathbb{E}[R_i]\mathbb{E}[Q_i] = (n + 1)^2/4$. By Proposition 10.16,
>
> $\displaystyle \mathbb{E}[T_n] = \frac{12}{n(n^2 - 1)}\cdot\frac{n(n + 1)^2}{4} - \frac{3(n + 1)}{n - 1} = \frac{3(n + 1)}{n - 1} - \frac{3(n + 1)}{n - 1} = 0$.

> **Solution 10.16**
>
> (a) $U_i = F(X_i)$ is $\mathcal{U}([0, 1])$ by the probability integral transform (Proposition 10.10), because $F$ is continuous. The same holds for $V_j = G(Y_j)$.
>
> (b) Every value of $F_n$ is $k/n$ and every value of $G_m$ is $l/m$, so $F_n - G_m = (kL/n - lL/m)/L$ with $L = \mathrm{lcm}(n, m)$, and $kL/n$, $lL/m$ are integers. So $T_{n,m}$, a maximum of such absolute values, is a multiple of $1/L$.
>
> (c) Writing the sorted pooled sample as a word in $X$ and $Y$:
>
> | pattern | $F_2 - G_2$ at the four points | $T_{2,2}$ |
> |---|---|---|
> | XXYY | $\tfrac12, 1, \tfrac12, 0$ | 1 |
> | XYXY | $\tfrac12, 0, \tfrac12, 0$ | $\tfrac12$ |
> | XYYX | $\tfrac12, 0, -\tfrac12, 0$ | $\tfrac12$ |
> | YXXY | $-\tfrac12, 0, \tfrac12, 0$ | $\tfrac12$ |
> | YXYX | $-\tfrac12, 0, -\tfrac12, 0$ | $\tfrac12$ |
> | YYXX | $-\tfrac12, -1, -\tfrac12, 0$ | 1 |
>
> Each pattern has probability $1/6$, so $\mathbb{P}(T_{2,2} = 1/2) = 2/3$ and $\mathbb{P}(T_{2,2} = 1) = 1/3$.
>
> (d) A test $\mathbb{1}\{T > q\}$ rejects with probability 0 if $q \ge 1$, $1/3$ if $1/2 \le q < 1$, and 1 if $q < 1/2$. The only choice with level at most 5% is $q \ge 1$, which never rejects. The smallest attainable positive level is $1/3$. With two observations per sample, no non-trivial test of level 5% exists: the data simply cannot be that surprising.

> **Solution 10.17**
>
> (a) She estimated the mean and the variance from the same data and then used the Kolmogorov–Smirnov table, which is valid only for a fully specified $F^0$. Fitting the Gaussian to the data makes the gap systematically smaller, so the KS p-value ($0.27$) is far too large; the slides call this a common and serious mistake.
>
> (b) The correct reference is the Kolmogorov–Lilliefors distribution. Since $0.30 > 0.266$, the test rejects Gaussianity at level 5%; the p-value is about $0.014$.
>
> (c) Had it not rejected, she could only say that ten residuals give no significant evidence against Gaussianity, which, with ten points, is weak reassurance. She should also look at a normal QQ plot of the residuals (to see whether one outlier, skewness or heavy tails drive the gap), think about whether the deviation matters for the $t$ and $F$ tests she intends to run, and, if possible, collect more data.

## 10.12 Summary

A goodness-of-fit test asks whether the data come from a specified distribution, or from a specified family, with no parametric restriction on the alternative. On a finite sample space the distribution is a probability vector, and Pearson's chi-square statistic, a Wald statistic in which the singular covariance matrix of the multinomial is handled by a pseudoinverse, has a $\chi^2_{K-1}$ limit; estimating a $d$-dimensional parameter costs $d$ degrees of freedom, and binning extends the method to any data. For real-valued data the empirical cdf estimates the whole cdf, uniformly (Glivenko–Cantelli), with Gaussian fluctuations of order $1/\sqrt n$ that form a Brownian bridge in the limit (Donsker). The Kolmogorov–Smirnov statistic, the largest gap between $F_n$ and $F^0$, is computed from $2n$ numbers and is pivotal for every $n$ thanks to the probability integral transform; plugging in estimated parameters changes its distribution, and the Lilliefors quantiles must be used instead. QQ plots show the same comparison as a picture, with the tails stretched out so that their weight can be read off. Ranks and pooled orderings carry the same idea to two samples and to independence: under the null, their distribution is known exactly.

- Pearson: $T_n = \sum_j (O_j - E_j)^2/E_j \to \chi^2_{K-1}$ for a simple null, $\chi^2_{K-d-1}$ after estimating $d$ parameters (by MLE on the cells).
- Empirical cdf: $F_n(t) = \frac1n\#\{i : X_i \le t\}$; pointwise LLN and CLT with variance $F(t)(1 - F(t))$; Glivenko–Cantelli $\sup_t|F_n - F| \to 0$.
- Donsker (continuous $F$): $\sqrt n\sup_t|F_n - F| \to \sup_{[0,1]}|B|$; 5% quantile $1.358$.
- KS: $T_n = \sqrt n\max_i\max\{i/n - F^0(X_{(i)}),\ F^0(X_{(i)}) - (i - 1)/n\}$; pivotal because $F^0(X_i) \sim \mathcal{U}([0, 1])$; exact quantiles by simulation.
- Estimated mean and variance: use Kolmogorov–Lilliefors quantiles (about $0.266$ instead of $0.409$ at $n = 10$, level 5%), never the KS table.
- QQ plot: points $(F^{-1}(i/n), X_{(i)})$; straight line means a good fit up to location and scale; ends above or below the line reveal heavy or light tails.
- Two samples: $\sup_t|F_n - G_m|$ is a finite maximum and pivotal under $F = G$; independence: Spearman's rank correlation $\frac{12}{n(n^2-1)}\sum R_iQ_i - \frac{3(n+1)}{n-1}$ has a known null law.
- Not rejecting never proves the model; combine tests with plots and judgment.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet. Course page: [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture slides, Chapter 6 "Testing goodness of fit" (25 slides): "Goodness of fit tests", "Cdf and empirical cdf (1)" to "(3)", "Kolmogorov-Smirnov test (1)" to "(6)", "Other goodness of fit tests", "Composite goodness of fit tests", "Kolmogorov-Lilliefors test (1)" and "(2)", "Quantile-Quantile (QQ) plots (1)", and "$\chi^2$ goodness-of-fit test, finite case (1)" to "(4)" and "infinite case (1)" to "(3)". Primary source for Sections 10.1 and 10.3 to 10.7, Definitions 10.4 and 10.12, Theorems 10.3, 10.5(a)(b), 10.6 and 10.8, Proposition 10.9, the pivotality remark and simulation recipe, the three distances, and the Poisson binning example.
- Lecture slides, Chapter 5 "Parametric hypothesis testing", slides 28 to 31, "The multinomial case: $\chi^2$ test (1)" to "(4)": the simplex $\Delta_K$, the multinomial likelihood and MLE, and the theorem $T_n \to \chi^2_{K-1}$. Primary source for Section 10.2 and Theorem 10.2 (the proof is the author's).
- Lecture video transcript on the chi-square goodness-of-fit test and Kolmogorov–Smirnov: the recap of the chi-square test via Wald's test and the pseudoinverse, the zodiac and jury examples, the reparametrization remark, the low power of normality tests, the uniformity of p-values under the null, the empirical cdf as "replacing expectations by averages", the explanation of why Glivenko–Cantelli is stronger than pointwise convergence, Brownian motion and the Brownian bridge, the KS test and its computation at the jumps, the KS threshold $0.41$ for $n = 10$, the Lilliefors comparison ($0.25$ versus $0.41$), the Cramér–von Mises and Anderson–Darling tests, and the remarks on discrete $F^0$ and the Dvoretzky–Kiefer–Wolfowitz inequality. Primary.
- Lecture video transcript on goodness of fit, Kolmogorov–Lilliefors and QQ plots: choosing among KS, Cramér–von Mises and Anderson–Darling; the pivotality argument for the Lilliefors statistic and the table from Lilliefors' 1967 paper; the importance of the tails; the construction and reading of QQ plots, the four tail patterns, and the examples (Gaussian samples of sizes 10 to 10 000, $t_{15}$, Cauchy, uniform, exponential); the composite chi-square test for binomial and Poisson families, the geometric meaning of the degrees of freedom, binning and its practical issues, and the insurance example. Primary.
- Problem Set 7, Problem 1 (QQ plots for five distributions): Figure f10-3 and Exercise 13 adapted from it. Problem 2 (Kolmogorov–Smirnov test for two samples): Section 10.8, Proposition 10.14 and Exercise 16 adapted from it. Problem 3 (test of independence for samples with continuous cdf): Section 10.9, Propositions 10.15 and 10.16 and Exercise 15 adapted from it.
- Cross-references within this book: Chapter 2 (LLN, CLT, continuous mapping, Hoeffding's inequality), Chapter 6 (Theorem 6.9, regularity of the MLE), Chapter 8 (tests, levels, p-values and their uniformity under the null), Chapter 9 (the chi-square distribution and its quantiles, Cochran's theorem, Wald's test, the Bernoulli independence test), Chapter 11 (Gaussian noise in regression).

Supplementary (beyond the course, marked as such in the text): the proofs of Proposition 10.1, Theorem 10.2, Theorem 10.6 (continuous case), Propositions 10.9 to 10.11 and 10.13 to 10.16 are written by the author; Theorem 10.5(c), the construction $B(u) = W(u) - uW(1)$, Kolmogorov's series for the distribution of $\sup|B|$, Massart's form of the Dvoretzky–Kiefer–Wolfowitz inequality, the Chernoff–Lehmann remark on grouped data, the rule of thumb of expected counts at least 5, the plotting positions $(i - \frac12)/n$, the name "Spearman's rank correlation", the exact enumerations in Worked examples 10.7 and 10.8, the large-sample two-sample KS limit, and the remarks on residuals and on testing before using a model. The simulated Lilliefors quantiles are the author's (numpy, 200 000 replications). Standard references: A. W. van der Vaart, *Asymptotic Statistics* (Cambridge University Press, 1998), Chapters 17 and 19; E. L. Lehmann and J. P. Romano, *Testing Statistical Hypotheses*, 3rd ed. (Springer, 2005), Chapters 6 and 14; H. W. Lilliefors, "On the Kolmogorov–Smirnov test for normality with mean and variance unknown", *Journal of the American Statistical Association* 62 (1967); P. Massart, "The tight constant in the Dvoretzky–Kiefer–Wolfowitz inequality", *Annals of Probability* 18 (1990). All numerical examples and data are the author's.
