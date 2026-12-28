## 12.1 When least squares has too many answers

A team of biologists wants to predict how strongly a patient responds to a drug. For each of $n = 100$ patients they measure the response and sequence a set of genes, about $p = 100{,}000$ expression levels per person. This is exactly the kind of study the lecturer describes when he introduces the problem (18.650, lecture on least squares in matrix form): the number of variables dwarfs the number of observations. Chapter 11 told us what to do with such data: put the measurements in a design matrix $\mathbb{X}$, solve the normal equations, read off $\hat\beta = (\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y}$. Here that recipe collapses. The matrix $\mathbb{X}^\top\mathbb{X}$ is $100{,}000 \times 100{,}000$ but has rank at most 100, so it has no inverse, and the normal equations have infinitely many solutions.

This chapter is about what statistics can still do when the comfortable assumptions of Chapter 11 fail. Three different failures are studied, in the order of the final part of the course's regression notes (18.650 lecture notes, Chapter 7, slides 24 to 43):

- The design has **rank smaller than $p$**. Then the coefficient vector $\beta$ is not identified, yet the fitted values and the noise variance can still be estimated, with the right count of degrees of freedom.
- The dimension $p$ is **larger than $n$**. Then even prediction is hopeless without extra structure, and the extra structure that the course proposes is *sparsity*: only a few covariates matter. This leads to subset selection, to information criteria (Mallows' $C_p$, AIC, BIC), and to the Lasso.
- The regression function is **not linear at all**. Then we estimate $f(x) = \mathbb{E}[Y \mid X = x]$ directly, by averaging the responses of nearby observations. The width of the averaging window, the *bandwidth*, controls a tradeoff between bias and variance, and the same tradeoff governs the estimation of a density (Problem Set 9).

The three topics look unrelated, but one theme joins them. In each case the data cannot pin down everything we might like to know, and we must decide what to estimate and how much to trust it. Rank deficiency forces us to give up individual coefficients and keep predictions. High dimension forces us to buy precision with an assumption (few nonzero coefficients). Nonparametric regression forces us to choose how much to smooth, trading a systematic error for a random one. All three are instances of the bias-variance decomposition of Chapter 3 (Theorem 3.2).

Throughout, we keep the Gaussian linear model of Chapter 11,

$$
\mathbf{Y} = \mathbb{X}\beta + \boldsymbol\varepsilon, \qquad \boldsymbol\varepsilon \sim \mathcal{N}_n(0, \sigma^2 I_n),
$$

where $\mathbf{Y} \in \mathbb{R}^n$ is the vector of responses, $\mathbb{X} \in \mathbb{R}^{n \times p}$ is a deterministic design matrix (row $i$ holds the $p$ covariates $\mathbf{X}_i^\top$ of individual $i$), $\beta \in \mathbb{R}^p$ is unknown, and $\sigma^2 > 0$ is the noise variance. What changes is that we no longer assume $\mathrm{rank}(\mathbb{X}) = p$. Throughout, $\|\mathbf{v}\|$ denotes the Euclidean length $\big(\sum_i v_i^2\big)^{1/2}$ of a vector, so $\|\mathbf{v}\|^2$ is a sum of squares; the course writes it $\|\mathbf{v}\|_2^2$, and the subscript will matter once other norms appear in Section 12.4.

## 12.2 Rank deficiency: what the data can and cannot tell apart

### Two parameters, one distribution

Chapter 11 assumed that the $p$ columns of $\mathbb{X}$ are linearly independent, that is, $\mathrm{rank}(\mathbb{X}) = p$. Recall that the **rank** of a matrix is the number of linearly independent columns it has, which is also the dimension of its column space $\mathrm{col}(\mathbb{X}) = \{\mathbb{X}\mathbf{b} : \mathbf{b} \in \mathbb{R}^p\}$, and that it never exceeds the number of rows or the number of columns. We now let $k = \mathrm{rank}(\mathbb{X})$ be anything from 1 to $\min(n, p)$.

When $k < p$ some nonzero vector $\mathbf{v}$ satisfies $\mathbb{X}\mathbf{v} = 0$: a nontrivial combination of the columns vanishes. The set of all such vectors is the **null space** $\mathrm{null}(\mathbb{X}) = \{\mathbf{v} \in \mathbb{R}^p : \mathbb{X}\mathbf{v} = 0\}$, a subspace of $\mathbb{R}^p$ of dimension $p - k$ (rank-nullity). Take any $\beta$ and any $\mathbf{v}$ in the null space, and set $\beta' = \beta + \mathbf{v}$. Then

$$
\mathbb{X}\beta' = \mathbb{X}\beta + \mathbb{X}\mathbf{v} = \mathbb{X}\beta .
$$

The two parameters produce the same mean vector, so $\mathbf{Y}$ has exactly the same distribution $\mathcal{N}_n(\mathbb{X}\beta, \sigma^2 I_n)$ under both. No amount of data drawn from this model can tell $\beta$ from $\beta'$. In the language of Chapter 3 (Definition 3.2), the map from the parameter to the distribution is not injective: $\beta$ is **not identified**. The course's slide puts it bluntly: estimation of $\beta$ is then "vain (unless we add more structure)" (18.650 lecture notes, Chapter 7, slide 24).

> **Theorem 12.1 (identifiability of the coefficients)**
>
> In the Gaussian linear model with known or unknown $\sigma^2$, the parameter $\beta$ is identified if and only if $\mathrm{rank}(\mathbb{X}) = p$. In particular $\beta$ is never identified when $p > n$.

**Proof.** If the rank is less than $p$, the argument above produces $\beta \neq \beta'$ with the same distribution, so $\beta$ is not identified. Conversely, suppose the rank is $p$, so that $\mathrm{null}(\mathbb{X}) = \{0\}$. If $\beta$ and $\beta'$ give the same distribution of $\mathbf{Y}$, they give the same mean, $\mathbb{X}\beta = \mathbb{X}\beta'$, so $\mathbb{X}(\beta - \beta') = 0$, which forces $\beta - \beta' = 0$. Finally, a matrix with $n$ rows has rank at most $n$, so if $p > n$ the rank is at most $n < p$. ∎

The lecturer explains the last statement as a count of equations: each observation gives one linear equation, and a linear system with more unknowns than equations cannot have a unique solution.

### A familiar example: the dummy variable trap

Rank deficiency is not exotic. It appears in the most ordinary regression with categories, whenever the analyst includes an intercept and an indicator for every category.

> **Worked example 12.1: two groups, three coefficients**
>
> Five plots of land receive one of two fertilisers, A or B, and their yields (in tonnes) are $\mathbf{Y} = (4, 6, 7, 9, 11)$: plots 1 and 2 got A, plots 3 to 5 got B. An analyst writes the model $Y_i = \mu + \alpha_A a_i + \alpha_B b_i + \varepsilon_i$, where $a_i = 1$ if plot $i$ got A (else 0) and $b_i = 1$ if it got B. So $p = 3$, $\beta = (\mu, \alpha_A, \alpha_B)$ and the columns of $\mathbb{X}$ are $\mathbf{1} = (1, 1, 1, 1, 1)$, $\mathbf{a} = (1, 1, 0, 0, 0)$ and $\mathbf{b} = (0, 0, 1, 1, 1)$.
>
> *The rank.* Every plot got exactly one fertiliser, so $\mathbf{a} + \mathbf{b} = \mathbf{1}$, that is, $\mathbb{X}\mathbf{v} = 0$ for $\mathbf{v} = (1, -1, -1)$. The columns $\mathbf{a}$ and $\mathbf{b}$ are independent, so $k = 2 < p = 3$.
>
> *The normal equations.* $\mathbb{X}^\top\mathbb{X} = \begin{bmatrix} 5 & 2 & 3\\ 2 & 2 & 0\\ 3 & 0 & 3\end{bmatrix}$ and $\mathbb{X}^\top\mathbf{Y} = (37, 10, 27)$. The second and third equations read $2\mu + 2\alpha_A = 10$ and $3\mu + 3\alpha_B = 27$, so $\mu + \alpha_A = 5$ and $\mu + \alpha_B = 9$. The first equation, $5\mu + 2\alpha_A + 3\alpha_B = 37$, is the sum of the other two and adds nothing. The solutions are $\hat\beta(t) = (t,\ 5 - t,\ 9 - t)$ for every real $t$: a whole line, in the direction $\mathbf{v}$.
>
> *What every solution agrees on.* For every $t$, the fitted value of a plot is $\mu + \alpha_A = 5$ in group A and $\mu + \alpha_B = 9$ in group B. So $\hat{\mathbf{Y}} = (5, 5, 9, 9, 9)$, the group means, whatever $t$ is. The difference $\alpha_B - \alpha_A = 4$ is also the same for every solution. What is *not* determined is $\mu$ on its own, or $\alpha_A$ on its own.
>
> *Residuals.* $\hat{\boldsymbol\varepsilon} = \mathbf{Y} - \hat{\mathbf{Y}} = (-1, 1, -2, 0, 2)$ and $\|\hat{\boldsymbol\varepsilon}\|^2 = 1 + 1 + 4 + 0 + 4 = 10$.

Software packages avoid the trap by silently dropping one column (which amounts to choosing $t = 0$ or a similar convention). The point of the example is that the convention changes the printed coefficients but not the fitted values, and it is the fitted values that carry the information in the data.

### What is still identified: the prediction

The course's next slide asks: "What about prediction?" and answers that $\mathbb{X}\beta$ is still identified (18.650 lecture notes, Chapter 7, slide 25). Indeed the distribution of $\mathbf{Y}$ is $\mathcal{N}_n(\mathbb{X}\beta, \sigma^2I_n)$, and a Gaussian distribution determines its mean, so two parameters that give the same distribution give the same vector $\mathbb{X}\beta$. The mean vector $\mu = \mathbb{X}\beta$ is an honest, identified parameter even when $\beta$ is not. Its natural estimate is the fitted vector.

Recall from Chapter 11 (Theorem 11.5 and the discussion after it) that the least squares problem is to minimise $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2$ over $\mathbf{b} \in \mathbb{R}^p$, and that its solutions are exactly the solutions of the normal equations $\mathbb{X}^\top\mathbb{X}\mathbf{b} = \mathbb{X}^\top\mathbf{Y}$. The proof of Theorem 11.5 showed the optimality of any solution of the normal equations without using the rank (only the uniqueness needed it), and Chapter 11 also showed that $\mathbb{X}^\top\mathbb{X}$ and $\mathbb{X}$ have the same null space. Those two facts give the first half of the next theorem.

> **Theorem 12.2 (the fitted values are unique)**
>
> Whatever the rank of $\mathbb{X}$, the normal equations have at least one solution, and all their solutions $\hat\beta$ give the same fitted vector $\hat{\mathbf{Y}} = \mathbb{X}\hat\beta$. This vector is the orthogonal projection $P\mathbf{Y}$ of $\mathbf{Y}$ onto $\mathrm{col}(\mathbb{X})$. Two solutions differ by a vector of $\mathrm{null}(\mathbb{X})$, and conversely adding such a vector to a solution gives another solution.

**Proof.** *Existence.* Minimising $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|$ over $\mathbf{b}$ is the same as minimising $\|\mathbf{Y} - \mathbf{u}\|$ over the points $\mathbf{u}$ of the subspace $\mathrm{col}(\mathbb{X})$. A subspace always contains a unique closest point to $\mathbf{Y}$, the orthogonal projection $P\mathbf{Y}$: choose an orthonormal basis $\mathbf{q}_1, \ldots, \mathbf{q}_k$ of $\mathrm{col}(\mathbb{X})$ and put $P\mathbf{Y} = \sum_j (\mathbf{q}_j^\top\mathbf{Y})\mathbf{q}_j$; then $\mathbf{Y} - P\mathbf{Y}$ is orthogonal to every $\mathbf{q}_j$, and for any $\mathbf{u}$ in the subspace Pythagoras gives $\|\mathbf{Y} - \mathbf{u}\|^2 = \|\mathbf{Y} - P\mathbf{Y}\|^2 + \|P\mathbf{Y} - \mathbf{u}\|^2$, which is smallest exactly when $\mathbf{u} = P\mathbf{Y}$. Since $P\mathbf{Y}$ lies in the column space, $P\mathbf{Y} = \mathbb{X}\hat\beta$ for some $\hat\beta$, and that $\hat\beta$ minimises the sum of squares.

*Uniqueness of the fit.* Any minimiser $\mathbf{b}$ has $\mathbb{X}\mathbf{b}$ equal to the unique closest point, $P\mathbf{Y}$. So all solutions have the same fitted vector.

*The solution set.* If $\hat\beta$ and $\tilde\beta$ are both solutions, $\mathbb{X}(\hat\beta - \tilde\beta) = P\mathbf{Y} - P\mathbf{Y} = 0$, so they differ by a null-space vector. If $\mathbf{v} \in \mathrm{null}(\mathbb{X})$ then $\mathbb{X}(\hat\beta + \mathbf{v}) = \mathbb{X}\hat\beta$, which is again the closest point. ∎

The geometry is that of Chapter 11, Section 11.5, with one change: the columns of $\mathbb{X}$ still span a subspace and $\mathbf{Y}$ is still projected onto it, but the columns are now a redundant set of directions for that subspace, so the *coordinates* of the projection in terms of the columns are not unique. In Worked example 12.1 the subspace is the 2-dimensional space of vectors that are constant on each group, and the projection replaces each yield by its group mean.

### The pseudo-inverse: one canonical solution

The course writes the fitted vector with a formula that works for every rank (18.650 lecture notes, Chapter 7, slide 25):

$$
\hat{\mathbf{Y}} = \mathbb{X}\hat\beta = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{Y},
$$

where $A^{\dagger}$ (read "A dagger") is the **Moore-Penrose pseudo-inverse** of $A$. For our purposes we only need it for symmetric positive semidefinite matrices such as $\mathbb{X}^\top\mathbb{X}$, and there it has a transparent description through the spectral decomposition used in Chapter 11.

> **Definition 12.1 (pseudo-inverse of a symmetric positive semidefinite matrix)**
>
> Let $A$ be a symmetric $p \times p$ matrix with nonnegative eigenvalues, written $A = \sum_{j=1}^{p}\lambda_j\mathbf{v}_j\mathbf{v}_j^\top$ with an orthonormal basis of eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_p$ and eigenvalues $\lambda_1, \ldots, \lambda_p \ge 0$. Its **pseudo-inverse** is $A^{\dagger} = \sum_{j : \lambda_j > 0}\lambda_j^{-1}\mathbf{v}_j\mathbf{v}_j^\top$: invert the nonzero eigenvalues and leave the zero ones at zero.

If $A$ is invertible, all $\lambda_j > 0$ and $A^{\dagger} = A^{-1}$, so nothing changes in the full-rank case. If not, $A^{\dagger}$ acts as the inverse on the directions where $A$ is invertible and as zero on the null space. Two products are worth computing. Since the $\mathbf{v}_j$ are orthonormal, $\mathbf{v}_j^\top\mathbf{v}_l$ is 1 if $j = l$ and 0 otherwise, so

$$
AA^{\dagger} = A^{\dagger}A = \sum_{j : \lambda_j > 0}\mathbf{v}_j\mathbf{v}_j^\top =: Q, \qquad A^{\dagger}AA^{\dagger} = A^{\dagger} .
$$

The matrix $Q$ is the orthogonal projection onto the span of the eigenvectors with positive eigenvalues, which is the range of $A$, and $I_p - Q$ projects onto the null space of $A$ (the eigenvectors with $\lambda_j = 0$). For a general rectangular matrix the Moore-Penrose pseudo-inverse is defined by four conditions ($AA^{\dagger}A = A$, $A^{\dagger}AA^{\dagger} = A^{\dagger}$, and both products symmetric), which our definition satisfies; we will not need the general case.

> **Theorem 12.3 (the minimum-norm least squares solution)**
>
> Let $A = \mathbb{X}^\top\mathbb{X}$, let $Q = AA^{\dagger}$ and set $\hat\beta^{\dagger} = (\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{Y}$. Then (a) $\hat\beta^{\dagger}$ solves the normal equations; (b) $P = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top$ is the orthogonal projection onto $\mathrm{col}(\mathbb{X})$, with $\mathrm{tr}(P) = k = \mathrm{rank}(\mathbb{X})$; (c) among all least squares solutions, $\hat\beta^{\dagger}$ is the unique one of smallest length, and it is the unique solution orthogonal to $\mathrm{null}(\mathbb{X})$.

**Proof.** We use three facts. First, $\mathrm{null}(A) = \mathrm{null}(\mathbb{X})$ (Chapter 11, Section 11.4). Second, the range of a symmetric matrix is the orthogonal complement of its null space (the eigenvectors with $\lambda_j > 0$ are orthogonal to those with $\lambda_j = 0$). Third, the column space of $\mathbb{X}^\top$ is the orthogonal complement of $\mathrm{null}(\mathbb{X})$: a vector $\mathbf{w}$ is orthogonal to every $\mathbb{X}^\top\mathbf{y}$ exactly when $(\mathbb{X}\mathbf{w})^\top\mathbf{y} = 0$ for all $\mathbf{y}$, that is, when $\mathbb{X}\mathbf{w} = 0$. Together: the range of $A$ equals $\mathrm{null}(\mathbb{X})^{\perp} = \mathrm{col}(\mathbb{X}^\top)$, and $Q$ is the orthogonal projection onto it.

(a) $A\hat\beta^{\dagger} = AA^{\dagger}\mathbb{X}^\top\mathbf{Y} = Q\,\mathbb{X}^\top\mathbf{Y} = \mathbb{X}^\top\mathbf{Y}$, because $\mathbb{X}^\top\mathbf{Y}$ already lies in $\mathrm{col}(\mathbb{X}^\top)$, which $Q$ leaves unchanged.

(b) By (a) and Theorem 12.2, $\mathbb{X}\hat\beta^{\dagger} = P\mathbf{Y}$ is the orthogonal projection of $\mathbf{Y}$, for every $\mathbf{Y}$; so the matrix $\mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top$ is the projection matrix. For the trace, use $\mathrm{tr}(BC) = \mathrm{tr}(CB)$: $\mathrm{tr}(P) = \mathrm{tr}\big((\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbb{X}\big) = \mathrm{tr}(Q)$, and the trace of a projection is the dimension of the space it projects onto (its eigenvalues are 1 on that space and 0 elsewhere). That dimension is $\dim\mathrm{col}(\mathbb{X}^\top) = p - \dim\mathrm{null}(\mathbb{X}) = k$.

(c) $\hat\beta^{\dagger} = A^{\dagger}(\mathbb{X}^\top\mathbf{Y})$ is a combination of the eigenvectors $\mathbf{v}_j$ with $\lambda_j > 0$, so it lies in the range of $A$, which is orthogonal to $\mathrm{null}(\mathbb{X})$. By Theorem 12.2 every solution has the form $\hat\beta^{\dagger} + \mathbf{w}$ with $\mathbf{w} \in \mathrm{null}(\mathbb{X})$, and by Pythagoras $\|\hat\beta^{\dagger} + \mathbf{w}\|^2 = \|\hat\beta^{\dagger}\|^2 + \|\mathbf{w}\|^2$, which exceeds $\|\hat\beta^{\dagger}\|^2$ unless $\mathbf{w} = 0$. A solution orthogonal to the null space must have its $\mathbf{w}$ orthogonal to the null space as well as in it, so $\mathbf{w} = 0$. ∎

A numerical sanity check on Worked example 12.1: the solutions are $(t, 5 - t, 9 - t)$, with squared length $t^2 + (5 - t)^2 + (9 - t)^2 = 3t^2 - 28t + 106$. Its derivative $6t - 28$ vanishes at $t = 14/3$, so the minimum-norm solution is $\hat\beta^{\dagger} = (14/3,\ 1/3,\ 13/3)$. It is orthogonal to the null direction: $\tfrac{14}{3} - \tfrac13 - \tfrac{13}{3} = 0$. A computer that evaluates $(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{Y}$ returns exactly this vector. And the projection matrix $P = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top$ has entries $\tfrac12$ within the first group's $2 \times 2$ block, $\tfrac13$ within the second group's $3 \times 3$ block, and 0 elsewhere; its trace is $\tfrac12 + \tfrac12 + \tfrac13 + \tfrac13 + \tfrac13 = 2 = k$.

The minimum-norm solution is a convention, not a discovery. It is the solution that puts nothing into the directions the data cannot see. That is a sensible tie-breaker, but nothing in the data says that the true $\beta$ is short.

The figure below shows the smallest possible case, $p = 2$ and rank 1, where everything can be drawn in the plane of the coefficients.

<!-- visual:f12-1 -->

You are looking at the plane of candidate coefficient vectors $\mathbf{b} = (b_1, b_2)$ for a design whose second column is twice the first. The sum of squares depends on $\mathbf{b}$ only through $b_1 + 2b_2$, so its contour lines are parallel straight lines instead of the ellipses of Chapter 11, and the minimum is attained along a whole line of solutions. Notice three things: the valley floor is the solution line; it runs in the direction $(2, -1)$ of the null space; and the minimum-norm solution is the foot of the perpendicular from the origin to that line.

### Which linear combinations of $\beta$ can be estimated?

In Worked example 12.1 the difference $\alpha_B - \alpha_A$ was the same for all solutions, while $\mu$ was not. The general rule is worth knowing (it goes slightly beyond the slides, which only mention $\mathbb{X}\beta$). A linear combination $\mathbf{a}^\top\beta$ is identified exactly when $\mathbf{a}$ is orthogonal to the null space, that is, $\mathbf{a} \in \mathrm{col}(\mathbb{X}^\top)$, which means $\mathbf{a}^\top = \mathbf{c}^\top\mathbb{X}$ for some $\mathbf{c} \in \mathbb{R}^n$. Then $\mathbf{a}^\top\beta = \mathbf{c}^\top(\mathbb{X}\beta)$ is a combination of the identified means, and $\mathbf{a}^\top\hat\beta = \mathbf{c}^\top\hat{\mathbf{Y}}$ is the same for every least squares solution. In the example, $\alpha_B - \alpha_A = (0, -1, 1)\cdot\beta$ and $(0, -1, 1)$ is orthogonal to $\mathbf{v} = (1, -1, -1)$; but $\mu = (1, 0, 0)\cdot\beta$ and $(1, 0, 0)\cdot\mathbf{v} = 1 \neq 0$. Exercise 4 asks you to prove the rule.

## 12.3 The noise variance when the rank is $k$

### The degrees of freedom are counted by the rank

Chapter 11 estimated $\sigma^2$ by the residual sum of squares divided by $n - p$, and explained the $n - p$: the residual vector lives in the $(n - p)$-dimensional orthogonal complement of the column space. When the rank is $k < p$, the column space has dimension $k$, not $p$, so its complement has dimension $n - k$. The correction must be $n - k$. The course states the result for general rank on slides 25 and 26 of the regression notes.

> **Theorem 12.4 (residuals under rank deficiency)**
>
> Suppose $k = \mathrm{rank}(\mathbb{X}) < n$ and let $\hat{\mathbf{Y}} = P\mathbf{Y}$ be the fitted vector of Theorem 12.2. Then (a) $\|\hat{\mathbf{Y}} - \mathbf{Y}\|^2/\sigma^2 \sim \chi^2_{n-k}$; (b) $\|\hat{\mathbf{Y}} - \mathbf{Y}\|^2$ is independent of $\hat{\mathbf{Y}}$; (c) $\mathbb{E}\big[\|\hat{\mathbf{Y}} - \mathbf{Y}\|^2\big] = (n - k)\sigma^2$, so
>
> $\hat\sigma^2 = \dfrac{1}{n - k}\|\hat{\mathbf{Y}} - \mathbf{Y}\|^2$ is an unbiased estimator of $\sigma^2$.

**Proof.** Write $\mathbf{Y} = \mathbb{X}\beta + \boldsymbol\varepsilon$. Since $\mathbb{X}\beta$ lies in the column space, $P\mathbb{X}\beta = \mathbb{X}\beta$, hence

$$
\mathbf{Y} - \hat{\mathbf{Y}} = (I_n - P)\mathbf{Y} = (I_n - P)\mathbb{X}\beta + (I_n - P)\boldsymbol\varepsilon = (I_n - P)\boldsymbol\varepsilon,
\qquad
\hat{\mathbf{Y}} = \mathbb{X}\beta + P\boldsymbol\varepsilon .
$$

Let $\mathbf{Z} = \boldsymbol\varepsilon/\sigma \sim \mathcal{N}_n(0, I_n)$. Split $\mathbb{R}^n$ into the orthogonal subspaces $E_1 = \mathrm{col}(\mathbb{X})$, of dimension $k$, and $E_2 = E_1^{\perp}$, of dimension $n - k$; their projections are $P$ and $I_n - P$. Cochran's theorem in projection form (Theorem 9.5) says that $P\mathbf{Z}$ and $(I_n - P)\mathbf{Z}$ are independent and $\|(I_n - P)\mathbf{Z}\|^2 \sim \chi^2_{n-k}$.

(a) $\|\hat{\mathbf{Y}} - \mathbf{Y}\|^2/\sigma^2 = \|(I_n - P)\mathbf{Z}\|^2 \sim \chi^2_{n-k}$.

(b) $\hat{\mathbf{Y}} = \mathbb{X}\beta + \sigma P\mathbf{Z}$ is a function of $P\mathbf{Z}$, and the residual sum of squares is a function of $(I_n - P)\mathbf{Z}$; functions of independent vectors are independent.

(c) A $\chi^2_{n-k}$ variable is a sum of $n - k$ squared standard Gaussians, so its mean is $n - k$. Multiply by $\sigma^2$, then divide by $n - k$. ∎

Two remarks make the theorem concrete. First, nothing in it refers to a particular solution $\hat\beta$: it is a statement about the fitted vector alone, which is why it survives the loss of identifiability. Second, when $k = p$ it is exactly Theorem 11.11 of Chapter 11, so the rank was the right quantity all along; $n - p$ was correct only because the rank was $p$.

> **Worked example 12.2: the variance in the fertiliser experiment**
>
> In Worked example 12.1, $n = 5$, $p = 3$, $k = 2$ and the residual sum of squares is 10. The unbiased estimate is $\hat\sigma^2 = 10/(5 - 2) = 10/3 \approx 3.33$ tonnes squared.
>
> Check by a different route. Within group A the yields 4 and 6 have mean 5 and squared deviations summing to 2; within group B the yields 7, 9, 11 have mean 9 and squared deviations summing to 8. The classical pooled variance of two samples (Chapter 9) divides $2 + 8 = 10$ by $(2 - 1) + (3 - 1) = 3$, which is the same $10/3$. The rank-deficient regression reproduces the two-sample analysis, as it should: it fits two group means, whatever the parametrisation.
>
> An analyst who mechanically divides by $n - p = 2$ gets $5$, an overestimate on average: the residual sum of squares has mean $(n - k)\sigma^2 = 3\sigma^2$, so dividing it by 2 gives an estimator with mean $1.5\sigma^2$.

### When the residual vanishes

Theorem 12.4 needs $k < n$. If the rank equals the number of observations, which is the typical situation when $p \ge n$ and the design is generic, then $\mathrm{col}(\mathbb{X})$ is all of $\mathbb{R}^n$, the projection is the identity, and $\hat{\mathbf{Y}} = \mathbf{Y}$. Every observation is reproduced exactly, the residual is zero, and there are $n - k = 0$ degrees of freedom left to estimate the noise. The fit looks perfect and says nothing.

> **Warning: a perfect fit is a failed fit**
>
> When $p \ge n$, least squares interpolates the data: whatever the responses, some $\mathbf{b}$ makes $\mathbb{X}\mathbf{b} = \mathbf{Y}$ exactly (if the rank is $n$). The in-sample error is zero even if the covariates are pure noise, so the in-sample fit carries no evidence at all. This is the extreme case of what the course calls an **overfitting** model (18.650 lecture notes, Chapter 7, slide 27): too many parameters to estimate, although some covariates may be irrelevant. The noise variance cannot be estimated from the residuals, and the predictions at new design points depend entirely on the arbitrary choice of solution.

The course's response to this situation is not a new formula but a new assumption, and it is the subject of the next two sections.

## 12.4 High dimension and sparsity: selecting a subset

### Too many parameters

Return to the gene-expression study: $n = 100$ patients, $p = 100{,}000$ covariates. By Theorem 12.1 the coefficients are not identified, and by the warning above least squares interpolates the responses and predicts nothing. The course names the cure on slide 27 of the regression notes: *reduction of the dimension*.

The idea (slide 28) is to assume that only a few coordinates of $\beta$ are nonzero, without knowing which ones. Most genes have nothing to do with the response to this particular drug; perhaps ten of them do. If we knew those ten, we would regress $\mathbf{Y}$ on ten columns with a hundred observations, a comfortable full-rank problem of Chapter 11. The statistical task becomes: use the sample to *select* a small subset of covariates, then estimate their coefficients.

A vector with few nonzero coordinates is called **sparse**. Write the set of covariates that truly matter as

$$
S^{\ast} = \{j \in \{1, \ldots, p\} : \beta_j \neq 0\},
$$

the **support** of $\beta$. Sparsity means that $|S^{\ast}|$, the number of elements of $S^{\ast}$, is small compared with $n$. Notice what this assumption buys: if the support $S^{\ast}$ were known and $\mathbb{X}_{S^{\ast}}$ had full column rank, $\beta$ would be identified *among the vectors supported on $S^{\ast}$*, even though it is not identified among all vectors of $\mathbb{R}^p$. When $S^{\ast}$ is unknown, more is needed: to tell apart every pair of vectors with at most $s$ nonzero coordinates, any $2s$ columns of $\mathbb{X}$ must be linearly independent (if $\mathbf{x}_2 = \mathbf{x}_1$, the 1-sparse vectors $(1, 0, \ldots)$ and $(0, 1, \ldots)$ give the same mean). This is the "more structure" that the slide on identifiability alluded to.

> **Key idea: sparsity is an assumption, not a fact**
>
> Subset selection and the Lasso do not discover that few variables matter; they *assume* it and then look for the best few. When many covariates each have a small effect, the sparse model is wrong, and methods built on it can be misleading. The assumption is plausible in some problems (a handful of genes, a few relevant sensors) and implausible in others.

### The least squares estimator on a subset

For a subset $S \subseteq \{1, \ldots, p\}$, let $\mathbb{X}_S$ be the $n \times |S|$ submatrix of $\mathbb{X}$ that keeps only the columns indexed by $S$, and let $\mathbf{t} \in \mathbb{R}^S$ denote a vector of coefficients indexed by $S$. The course defines (slide 28)

$$
\hat\beta_S \in \underset{\mathbf{t} \in \mathbb{R}^S}{\mathrm{argmin}}\ \|\mathbf{Y} - \mathbb{X}_S\mathbf{t}\|^2 .
$$

The symbol $\in$ rather than $=$ is deliberate: if the columns of $\mathbb{X}_S$ are dependent there are several minimisers (Theorem 12.2), and any one will do, because they all give the same fitted vector $P_S\mathbf{Y}$, where $P_S$ is the orthogonal projection onto $\mathrm{col}(\mathbb{X}_S)$. Write $\mathrm{RSS}(S) = \|\mathbf{Y} - \mathbb{X}_S\hat\beta_S\|^2 = \|(I_n - P_S)\mathbf{Y}\|^2$ for its residual sum of squares, with the convention $\mathrm{RSS}(\emptyset) = \|\mathbf{Y}\|^2$.

Why not simply choose the subset with the smallest residual sum of squares? Because bigger is always better in that contest. If $S \subseteq T$, then $\mathrm{col}(\mathbb{X}_S) \subseteq \mathrm{col}(\mathbb{X}_T)$; the closest point of the larger subspace is at least as close as the closest point of the smaller one, so

$$
S \subseteq T \quad\Longrightarrow\quad \mathrm{RSS}(T) \le \mathrm{RSS}(S) .
$$

Minimising the residual sum of squares alone always selects every variable, which brings us back to overfitting. The fit must be charged for its complexity.

### Penalising the size of the model

The course's proposal (slide 29) is to select the subset that minimises the prediction error penalised by the size of the model,

$$
\mathrm{crit}_\lambda(S) = \|\mathbf{Y} - \mathbb{X}_S\hat\beta_S\|^2 + \lambda|S|,
$$

where $\lambda > 0$ is a **tuning parameter**: each extra variable must reduce the residual sum of squares by more than $\lambda$ to earn its place. Two classical choices are named on the slide:

- $\lambda = 2\hat\sigma^2$ gives **Mallows' $C_p$**, which for Gaussian noise with known variance is equivalent to Akaike's **AIC** criterion.
- $\lambda = \hat\sigma^2\log n$ gives the **BIC** criterion (Bayesian information criterion, due to Schwarz).

Here $\hat\sigma^2$ is an estimate of the noise variance obtained separately, for instance from the full model when $p < n$ (Theorem 12.4). Since $\log n > 2$ as soon as $n \ge 8$ ($\log 7 \approx 1.95$ and $\log 8 \approx 2.08$), BIC charges more per variable than $C_p$ in all but tiny samples, and so tends to select smaller models.

Where does the number 2 come from? The slides state the criteria without derivation; the following computation (beyond the slides) shows that $C_p$ is an unbiased estimate of the quantity we actually care about, the error when predicting *new* responses at the same design points.

> **Theorem 12.5 (the optimism of the training error)**
>
> Fix a subset $S$ and let $\mathbf{Y}' = \mathbb{X}\beta + \boldsymbol\varepsilon'$ be a new response vector at the same design points, with $\boldsymbol\varepsilon'$ independent of $\boldsymbol\varepsilon$ and with the same distribution. Let $d_S = \mathrm{rank}(\mathbb{X}_S)$. Then
>
> $\mathbb{E}\big[\|\mathbf{Y}' - \mathbb{X}_S\hat\beta_S\|^2\big] = \mathbb{E}\big[\mathrm{RSS}(S)\big] + 2\sigma^2 d_S$.
>
> In particular, if the columns of $\mathbb{X}_S$ are independent and $\sigma^2$ is known, $\mathrm{RSS}(S) + 2\sigma^2|S|$ is an unbiased estimator of the prediction error of the model $S$.

**Proof.** Write $\boldsymbol\mu = \mathbb{X}\beta$ for the true mean and $P = P_S$. Two facts from Chapter 11 do all the work: for a deterministic matrix $A$, $\mathbb{E}[\boldsymbol\varepsilon^\top A\boldsymbol\varepsilon] = \sigma^2\mathrm{tr}(A)$, and $\mathbb{E}[\mathbf{u}^\top\boldsymbol\varepsilon] = 0$ for a deterministic vector $\mathbf{u}$. Also $\mathrm{tr}(P) = d_S$ by Theorem 12.3(b).

*Training error.* $\mathbf{Y} - P\mathbf{Y} = (I_n - P)\boldsymbol\mu + (I_n - P)\boldsymbol\varepsilon$. Expanding the square, the cross term has mean zero, and $(I_n - P)^\top(I_n - P) = I_n - P$, so

$$
\mathbb{E}\big[\mathrm{RSS}(S)\big] = \|(I_n - P)\boldsymbol\mu\|^2 + \sigma^2\,\mathrm{tr}(I_n - P) = \|(I_n - P)\boldsymbol\mu\|^2 + \sigma^2(n - d_S) .
$$

*Prediction error.* $\mathbf{Y}' - P\mathbf{Y} = (I_n - P)\boldsymbol\mu + \boldsymbol\varepsilon' - P\boldsymbol\varepsilon$. The three pieces are a constant, $\boldsymbol\varepsilon'$ and a function of $\boldsymbol\varepsilon$; the two random pieces are independent with mean zero, so all cross terms have mean zero, and

$$
\mathbb{E}\big[\|\mathbf{Y}' - P\mathbf{Y}\|^2\big] = \|(I_n - P)\boldsymbol\mu\|^2 + \mathbb{E}\|\boldsymbol\varepsilon'\|^2 + \mathbb{E}\big[\boldsymbol\varepsilon^\top P\boldsymbol\varepsilon\big] = \|(I_n - P)\boldsymbol\mu\|^2 + n\sigma^2 + \sigma^2 d_S .
$$

Subtracting, the difference is $n\sigma^2 + d_S\sigma^2 - (n - d_S)\sigma^2 = 2\sigma^2 d_S$. ∎

The theorem is about one subset $S$ fixed in advance. Once $S$ is chosen by searching over many subsets with the same data, even $\mathrm{RSS}(S) + 2\sigma^2|S|$ is optimistic for the winner, because the minimum of many noisy scores is biased downwards; this is one reason selection among a huge number of subsets is delicate.

The training error is optimistic: the fitted values have been pulled towards the very noise they are judged against, and the theorem says exactly how much this flatters the model, $2\sigma^2$ per fitted dimension. Both formulas also display a bias-variance structure. The term $\|(I_n - P)\boldsymbol\mu\|^2$ is the squared bias of a model that leaves out relevant columns; it shrinks as $S$ grows. The term $\sigma^2 d_S$ is the variance of the fitted values, $\mathbb{E}\|P\boldsymbol\varepsilon\|^2$; it grows by $\sigma^2$ for each variable added. The best subset balances the two.

### The same criteria written with a count of nonzero coefficients

For a vector $\mathbf{b} \in \mathbb{R}^p$ write

$$
\|\mathbf{b}\|_0 = \sum_{j=1}^{p}\mathbb{1}\{b_j \neq 0\},
$$

the number of nonzero coordinates. Despite the notation (used on slide 30) this is not a norm: it does not scale, since $\|2\mathbf{b}\|_0 = \|\mathbf{b}\|_0$. The course observes that every criterion of the form $\mathrm{crit}_\lambda$ is equivalent to a single optimisation over all of $\mathbb{R}^p$.

> **Theorem 12.6 (subset selection as an $\ell_0$-penalised problem)**
>
> For every $\lambda > 0$, $\displaystyle\min_{S}\ \mathrm{crit}_\lambda(S) = \min_{\mathbf{b} \in \mathbb{R}^p}\Big(\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|_0\Big)$. If $\hat S$ minimises the left side, then $\hat\beta_{\hat S}$, padded with zeros outside $\hat S$, minimises the right side; and if $\hat{\mathbf{b}}$ minimises the right side, its support minimises the left side.

**Proof.** *Left $\ge$ right.* Given $S$, let $\mathbf{b}$ equal $\hat\beta_S$ on $S$ and $0$ elsewhere. Then $\mathbb{X}\mathbf{b} = \mathbb{X}_S\hat\beta_S$ and $\|\mathbf{b}\|_0 \le |S|$, so the right-hand objective at $\mathbf{b}$ is at most $\mathrm{crit}_\lambda(S)$.

*Right $\ge$ left.* Given $\mathbf{b}$, let $S = \{j : b_j \neq 0\}$ be its support, so $\|\mathbf{b}\|_0 = |S|$ and $\mathbb{X}\mathbf{b} = \mathbb{X}_S\mathbf{b}_S$. Since $\hat\beta_S$ minimises the residual over $\mathbb{R}^S$, $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 \ge \mathrm{RSS}(S)$, so the objective at $\mathbf{b}$ is at least $\mathrm{crit}_\lambda(S)$.

The two inequalities give equal minima, and the constructions in each half carry minimisers to minimisers. ∎

### A design where subset selection is easy: orthonormal columns

In general, subset selection must compare subsets one by one. There is one special design where it can be solved by inspection, and it shows what the criteria actually do. Suppose the columns of $\mathbb{X}$ are **orthonormal**: $\mathbb{X}^\top\mathbb{X} = I_p$ (which requires $p \le n$). Put $\mathbf{z} = \mathbb{X}^\top\mathbf{Y}$; then $\mathbf{z}$ is also the ordinary least squares estimate, since $(\mathbb{X}^\top\mathbb{X})^{-1}\mathbb{X}^\top\mathbf{Y} = \mathbf{z}$.

For any $\mathbf{b}$, split $\mathbf{Y} - \mathbb{X}\mathbf{b} = (\mathbf{Y} - \mathbb{X}\mathbf{z}) + \mathbb{X}(\mathbf{z} - \mathbf{b})$. The cross term is $2(\mathbf{z} - \mathbf{b})^\top\mathbb{X}^\top(\mathbf{Y} - \mathbb{X}\mathbf{z}) = 2(\mathbf{z} - \mathbf{b})^\top(\mathbf{z} - \mathbf{z}) = 0$, and $\|\mathbb{X}(\mathbf{z} - \mathbf{b})\|^2 = (\mathbf{z} - \mathbf{b})^\top\mathbb{X}^\top\mathbb{X}(\mathbf{z} - \mathbf{b}) = \|\mathbf{z} - \mathbf{b}\|^2$. Hence

$$
\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 = \|\mathbf{Y} - \mathbb{X}\mathbf{z}\|^2 + \sum_{j=1}^{p}(z_j - b_j)^2 .
$$

The first term does not depend on $\mathbf{b}$. The $\ell_0$ problem therefore splits into $p$ separate one-dimensional problems: minimise $(z_j - b_j)^2 + \lambda\mathbb{1}\{b_j \neq 0\}$ over $b_j$. If $b_j \neq 0$, the best choice is $b_j = z_j$, at cost $\lambda$; if $b_j = 0$, the cost is $z_j^2$. So variable $j$ is kept, with its least squares value, exactly when $z_j^2 > \lambda$, that is, $|z_j| > \sqrt\lambda$. This rule is called **hard thresholding**:

$$
\hat b_j^{\,\mathrm{hard}} = z_j\,\mathbb{1}\{|z_j| > \sqrt\lambda\} .
$$

(When $z_j^2 = \lambda$ exactly, both choices tie.) With $\lambda = 2\sigma^2$, $C_p$ keeps a variable when its least squares coefficient exceeds $\sqrt2\,\sigma$ in absolute value. Since $z_j \sim \mathcal{N}(\beta_j, \sigma^2)$ here (Theorem 11.10 with $\mathbb{X}^\top\mathbb{X} = I_p$), a truly irrelevant variable passes this test with probability $\mathbb{P}(|Z| > \sqrt2) \approx 0.157$ for a standard Gaussian $Z$, so $C_p$ is fairly permissive; BIC's threshold $\sigma\sqrt{\log n}$ grows with the sample size.

> **Worked example 12.3: $C_p$ and BIC on an orthonormal design**
>
> A study has $n = 20$ observations and $p = 4$ orthonormal covariates. The least squares coefficients are $\mathbf{z} = \mathbb{X}^\top\mathbf{Y} = (3.1, -0.4, 1.6, 0.9)$ and the full-model residual sum of squares is $\|\mathbf{Y} - \mathbb{X}\mathbf{z}\|^2 = 16$, so $\hat\sigma^2 = 16/(20 - 4) = 1$.
>
> *Residual sums of squares.* By the decomposition above, a subset $S$ has $\mathrm{RSS}(S) = 16 + \sum_{j \notin S}z_j^2$. The squares are $z_j^2 = 9.61, 0.16, 2.56, 0.81$, with total $13.14$. So $\mathrm{RSS}(\emptyset) = 29.14$, $\mathrm{RSS}(\{1\}) = 16 + 0.16 + 2.56 + 0.81 = 19.53$, $\mathrm{RSS}(\{1, 3\}) = 16.97$, $\mathrm{RSS}(\{1, 3, 4\}) = 16.16$ and $\mathrm{RSS}(\{1, 2, 3, 4\}) = 16$.
>
> *Mallows' $C_p$*, $\lambda = 2\hat\sigma^2 = 2$: the criterion values are $29.14$, $19.53 + 2 = 21.53$, $16.97 + 4 = 20.97$, $16.16 + 6 = 22.16$ and $16 + 8 = 24$. The minimum is $20.97$ at $S = \{1, 3\}$, as the threshold rule predicts: keep $j$ when $z_j^2 > 2$, that is, $j = 1$ ($9.61$) and $j = 3$ ($2.56$).
>
> *BIC*, $\lambda = \hat\sigma^2\log 20 \approx 2.996$: now $\{1\}$ scores $19.53 + 2.996 = 22.526$ and $\{1, 3\}$ scores $16.97 + 5.991 = 22.961$, so BIC selects $S = \{1\}$. Variable 3, with $z_3^2 = 2.56$, clears the $C_p$ bar of 2 but not the BIC bar of about 3.
>
> *Coefficients.* $C_p$ reports $\hat{\mathbf{b}} = (3.1, 0, 1.6, 0)$; BIC reports $(3.1, 0, 0, 0)$. The kept coefficients are the unchanged least squares values: selection is all-or-nothing.

### Why subset selection is hard in general

Without orthonormality there is no such shortcut. The slide's verdict (slide 30) is that minimising $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|_0$ is a computationally hard problem: it is nonconvex and requires computing one least squares estimator $\hat\beta_S$ for every subset $S \subseteq \{1, \ldots, p\}$. There are $2^p$ subsets (each variable is in or out). With $p = 20$ that is about a million fits, already slow; with $p = 40$ it is about $1.1 \times 10^{12}$; with $p = 100$ it is about $1.27 \times 10^{30}$, which at a billion fits per second would take some $4 \times 10^{13}$ years. For the gene study, $p = 100{,}000$, the count is beyond any meaning.

Clever search cannot rescue the general problem: finding the sparsest approximate solution of a linear system is known to be NP-hard (Natarajan, 1995; supplementary reference), so no algorithm is expected to solve every instance in time polynomial in $p$. In practice people use greedy heuristics such as forward selection, which adds one variable at a time (beyond the course; Exercise 9 counts its cost), but these come with no guarantee of finding the best subset. The real obstacle is the shape of the penalty, and that is what the Lasso changes.

## 12.5 The Lasso: a convex relaxation

### Replacing a count by a sum of absolute values

The course's move (slide 30) is to replace the count $\|\mathbf{b}\|_0 = \sum_j\mathbb{1}\{b_j \neq 0\}$ by the **$\ell_1$ norm**

$$
\|\mathbf{b}\|_1 = \sum_{j=1}^{p}|b_j| ,
$$

and to define the **Lasso estimator** (Tibshirani, 1996; the name stands for "least absolute shrinkage and selection operator") as

$$
\hat\beta^{L} \in \underset{\mathbf{b} \in \mathbb{R}^p}{\mathrm{argmin}}\ \Big(\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|_1\Big),
$$

with a tuning parameter $\lambda > 0$. The slide's reason is a single word: with this replacement "the problem becomes convex".

A function $\phi : \mathbb{R}^p \to \mathbb{R}$ is **convex** if the chord between any two points of its graph lies on or above the graph: $\phi\big((1 - \theta)\mathbf{a} + \theta\mathbf{b}\big) \le (1 - \theta)\phi(\mathbf{a}) + \theta\phi(\mathbf{b})$ for all $\mathbf{a}, \mathbf{b}$ and all $\theta \in [0, 1]$. Convex functions have no misleading valleys: every local minimum is a global minimum, and efficient algorithms find it even for very large $p$. The course's discussion of sparse principal components makes the same point from the other side: a sparsity constraint written with indicators is "very non-convex", and the lecturer notes that one can relax it to a convex one "like we did for linear regression" (18.650, lecture video on principal component analysis; Chapter 14).

Why is the Lasso objective convex? The squared residual $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2$ is a convex quadratic (its Hessian $2\mathbb{X}^\top\mathbb{X}$ is positive semidefinite). Each $|b_j|$ is convex, by the triangle inequality: $|(1 - \theta)a + \theta b| \le (1 - \theta)|a| + \theta|b|$. A sum of convex functions with nonnegative weights is convex. The count $\|\mathbf{b}\|_0$ fails the test: in one dimension, the midpoint of $a = 0$ and $b = 2$ is $1$, and $\mathbb{1}\{1 \neq 0\} = 1 > \tfrac12\big(\mathbb{1}\{0 \neq 0\} + \mathbb{1}\{2 \neq 0\}\big) = \tfrac12$. Exercise 10 completes these arguments.

Among convex penalties, why $|b_j|$? Two answers. On the box $|b_j| \le 1$, the function $|b_j|$ is the largest convex function lying below the indicator $\mathbb{1}\{b_j \neq 0\}$; in that sense it is the closest convex substitute (this "convex envelope" fact is supplementary). More importantly, as the next computation shows, it keeps the one feature of the count that we want: it produces coefficients that are *exactly* zero.

### The one-dimensional Lasso: soft thresholding

Start with the simplest case, one coefficient. For a number $z$ and $\lambda > 0$, minimise

$$
h(b) = (z - b)^2 + \lambda|b| \qquad (b \in \mathbb{R}).
$$

The function is differentiable except at $b = 0$, so treat the two sides separately.

*On $b > 0$*, $h(b) = (z - b)^2 + \lambda b$ and $h'(b) = 2(b - z) + \lambda$, which is zero at $b = z - \lambda/2$. That point is in the region $b > 0$ only if $z > \lambda/2$.

*On $b < 0$*, $h(b) = (z - b)^2 - \lambda b$ and $h'(b) = 2(b - z) - \lambda$, which is zero at $b = z + \lambda/2$, in the region only if $z < -\lambda/2$.

*If $|z| \le \lambda/2$*: on $b > 0$ we have $h'(b) = 2b + (\lambda - 2z) > 0$, so $h$ increases away from 0; on $b < 0$ we have $h'(b) = 2b - (\lambda + 2z) < 0$, so $h$ decreases towards 0. The minimum is at $b = 0$.

*If $z > \lambda/2$*: on $b < 0$, $h'(b) = 2b - 2z - \lambda < 0$, so negative values are worse than 0; on $b \ge 0$, $h$ is a parabola with vertex at $z - \lambda/2 > 0$. The minimum is $b = z - \lambda/2$. The case $z < -\lambda/2$ is the mirror image. In all cases,

$$
\hat b^{\,\mathrm{soft}} = \mathrm{sign}(z)\,\big(|z| - \tfrac{\lambda}{2}\big)_+ ,
$$

where $u_+ = \max(u, 0)$. This is **soft thresholding**: values within $\lambda/2$ of zero are set to zero, and larger values are pulled towards zero by $\lambda/2$. Sanity check with $z = 3$, $\lambda = 2$: the rule gives $b = 2$, and indeed $h(2) = 1 + 4 = 5$ while $h(1.9) = 1.21 + 3.8 = 5.01$ and $h(2.1) = 0.81 + 4.2 = 5.01$.

For an orthonormal design the decomposition of the previous subsection applies to the Lasso objective as well: it equals a constant plus $\sum_j\big[(z_j - b_j)^2 + \lambda|b_j|\big]$, which splits into $p$ one-dimensional problems. We record both thresholding rules together.

> **Theorem 12.7 (thresholding for orthonormal designs)**
>
> Suppose $\mathbb{X}^\top\mathbb{X} = I_p$ and let $\mathbf{z} = \mathbb{X}^\top\mathbf{Y}$. Then the $\ell_0$-penalised problem of Theorem 12.6 is solved by hard thresholding at $\sqrt\lambda$, $\hat b_j = z_j\mathbb{1}\{|z_j| > \sqrt\lambda\}$, and the Lasso is solved, uniquely, by soft thresholding at $\lambda/2$, $\hat\beta^{L}_j = \mathrm{sign}(z_j)(|z_j| - \lambda/2)_+$, for $j = 1, \ldots, p$.

The uniqueness for the Lasso holds because each one-dimensional $h$ above has a single minimiser.

> **Worked example 12.4: the Lasso on the orthonormal design**
>
> Take the data of Worked example 12.3, $\mathbf{z} = (3.1, -0.4, 1.6, 0.9)$.
>
> *With $\lambda = 2$* (the same $\lambda$ as $C_p$), the soft threshold is $\lambda/2 = 1$: $\hat\beta^{L} = (3.1 - 1,\ 0,\ 1.6 - 1,\ 0) = (2.1, 0, 0.6, 0)$. The Lasso selects the same variables $\{1, 3\}$ as $C_p$ here, but shrinks both kept coefficients by 1.
>
> *With $\lambda = 3.2$*, the threshold is $1.6$, so $|z_3| = 1.6$ sits exactly at the threshold and $\hat\beta^{L} = (1.5, 0, 0, 0)$: the Lasso now selects $\{1\}$, like BIC, but reports $1.5$ instead of $3.1$.
>
> *The objective at the solution* (dropping the constant 16) for $\lambda = 2$: $(3.1 - 2.1)^2 + 0.4^2 + (1.6 - 0.6)^2 + 0.9^2 + 2(2.1 + 0.6) = 1 + 0.16 + 1 + 0.81 + 5.4 = 8.37$. Compare the hard-threshold vector $(3.1, 0, 1.6, 0)$ in the Lasso objective: $0 + 0.16 + 0 + 0.81 + 2(4.7) = 10.37$, larger, as it must be.

The figure contrasts the two rules as functions of the least squares coefficient.

<!-- visual:f12-2 -->

The horizontal axis is the least squares coefficient $z$, the vertical axis is the penalised estimate. The diagonal is "no penalty". Hard thresholding (from $\ell_0$) follows the diagonal outside $\pm\sqrt\lambda$ and jumps to zero inside: it either keeps a coefficient intact or kills it. Soft thresholding (the Lasso) is continuous: it is zero on $[-\lambda/2, \lambda/2]$ and runs parallel to the diagonal, $\lambda/2$ below it, outside. Notice the price of continuity: even very large coefficients are biased towards zero by $\lambda/2$.

### General designs: the optimality conditions

When the columns are not orthonormal, the coordinates interact and the solution has no closed form. It is characterised instead by a set of conditions that are easy to check. Write $\mathbf{x}_j$ for the $j$-th column of $\mathbb{X}$, and let $\mathbf{r}(\mathbf{b}) = \mathbf{Y} - \mathbb{X}\mathbf{b}$ be the residual vector of a candidate $\mathbf{b}$. The number $\mathbf{x}_j^\top\mathbf{r}$ measures how much the residual still correlates with variable $j$.

> **Theorem 12.8 (optimality conditions for the Lasso)**
>
> A vector $\hat{\mathbf{b}}$ minimises $\phi(\mathbf{b}) = \|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|_1$ if and only if, with $\mathbf{r} = \mathbf{Y} - \mathbb{X}\hat{\mathbf{b}}$, for every $j$: $2\mathbf{x}_j^\top\mathbf{r} = \lambda\,\mathrm{sign}(\hat b_j)$ if $\hat b_j \neq 0$, and $|2\mathbf{x}_j^\top\mathbf{r}| \le \lambda$ if $\hat b_j = 0$.

**Proof.** *Necessity.* Fix $j$, let $\mathbf{e}_j$ be the $j$-th standard basis vector, and look at $\phi$ along the line $\hat{\mathbf{b}} + t\mathbf{e}_j$. Since $\mathbf{Y} - \mathbb{X}(\hat{\mathbf{b}} + t\mathbf{e}_j) = \mathbf{r} - t\mathbf{x}_j$,

$$
g(t) = \phi(\hat{\mathbf{b}} + t\mathbf{e}_j) = \|\mathbf{r}\|^2 - 2t\,\mathbf{x}_j^\top\mathbf{r} + t^2\|\mathbf{x}_j\|^2 + \lambda|\hat b_j + t| + \lambda\sum_{l \neq j}|\hat b_l| .
$$

If $\hat{\mathbf{b}}$ is a minimiser, $g$ has a minimum at $t = 0$. If $\hat b_j \neq 0$, $g$ is differentiable at 0 and $g'(0) = -2\mathbf{x}_j^\top\mathbf{r} + \lambda\,\mathrm{sign}(\hat b_j) = 0$. If $\hat b_j = 0$, then $g(t) - g(0) = -2t\,\mathbf{x}_j^\top\mathbf{r} + t^2\|\mathbf{x}_j\|^2 + \lambda|t| \ge 0$ for all $t$. Divide by $t > 0$ and let $t \to 0$: $\lambda - 2\mathbf{x}_j^\top\mathbf{r} \ge 0$. Divide by $|t|$ for $t < 0$ and let $t \to 0$: $\lambda + 2\mathbf{x}_j^\top\mathbf{r} \ge 0$. Together, $|2\mathbf{x}_j^\top\mathbf{r}| \le \lambda$.

*Sufficiency.* Suppose the conditions hold. Define $s_j = \mathrm{sign}(\hat b_j)$ if $\hat b_j \neq 0$ and $s_j = 2\mathbf{x}_j^\top\mathbf{r}/\lambda$ otherwise; the conditions say exactly that $2\mathbf{x}_j^\top\mathbf{r} = \lambda s_j$ with $|s_j| \le 1$. For any $\mathbf{b}$, write $\mathbf{d} = \mathbf{b} - \hat{\mathbf{b}}$. Then $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 = \|\mathbf{r} - \mathbb{X}\mathbf{d}\|^2 \ge \|\mathbf{r}\|^2 - 2\mathbf{d}^\top\mathbb{X}^\top\mathbf{r}$ (we dropped $\|\mathbb{X}\mathbf{d}\|^2 \ge 0$). And $|b_j| \ge s_jb_j = |\hat b_j| + s_jd_j$: the inequality holds because $|s_j| \le 1$, and the equality because $s_j\hat b_j = |\hat b_j|$ in both cases. Adding,

$$
\phi(\mathbf{b}) \ge \|\mathbf{r}\|^2 + \lambda\|\hat{\mathbf{b}}\|_1 + \sum_j d_j\big(\lambda s_j - 2\mathbf{x}_j^\top\mathbf{r}\big) = \phi(\hat{\mathbf{b}}) .
$$

Every term of the last sum is zero by the definition of $s_j$, so no $\mathbf{b}$ does better than $\hat{\mathbf{b}}$. ∎

The conditions have a clear reading. A variable is *active* (nonzero) only if its correlation with the residual is as large as it can be, $\lambda/2$ in absolute value, and the sign of its coefficient matches the sign of that correlation. An inactive variable is one whose correlation with the residual is too small to justify paying $\lambda$ per unit of coefficient. In particular, $\hat{\mathbf{b}} = 0$ is the solution exactly when $|2\mathbf{x}_j^\top\mathbf{Y}| \le \lambda$ for all $j$: beyond $\lambda_{\max} = 2\max_j|\mathbf{x}_j^\top\mathbf{Y}|$ the Lasso selects nothing. If $\mathbb{X}^\top\mathbb{X}$ is invertible the objective is strictly convex and the solution is unique; when $p > n$ uniqueness can fail in degenerate cases, but it holds for designs in general position (a supplementary fact).

Because only $\mathbb{X}^\top\mathbb{X}$ and $\mathbb{X}^\top\mathbf{Y}$ enter (expand $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 = \|\mathbf{Y}\|^2 - 2\mathbf{b}^\top\mathbb{X}^\top\mathbf{Y} + \mathbf{b}^\top\mathbb{X}^\top\mathbb{X}\mathbf{b}$), small problems can be solved by hand: guess which variables are active and with which signs, solve the linear equations for the active coefficients, then check the conditions.

> **Worked example 12.5: a Lasso path with two correlated covariates**
>
> Two covariates are standardised so that $\mathbf{x}_1^\top\mathbf{x}_1 = \mathbf{x}_2^\top\mathbf{x}_2 = 1$, with $\mathbf{x}_1^\top\mathbf{x}_2 = 0.5$, and $\mathbb{X}^\top\mathbf{Y} = \mathbf{c} = (2, 1.5)$. So $G = \mathbb{X}^\top\mathbb{X} = \begin{bmatrix} 1 & 0.5\\ 0.5 & 1\end{bmatrix}$, and for any $\mathbf{b}$, $\mathbf{x}_j^\top\mathbf{r}(\mathbf{b}) = c_j - (G\mathbf{b})_j$. Write $a = \lambda/2$.
>
> *Least squares* ($\lambda = 0$): $G^{-1} = \frac{1}{0.75}\begin{bmatrix} 1 & -0.5\\ -0.5 & 1\end{bmatrix}$, so $\hat\beta = \frac{1}{0.75}(2 - 0.75,\ -1 + 1.5) = (5/3, 2/3) \approx (1.667, 0.667)$.
>
> *Both active and positive.* The conditions read $G\mathbf{b} = \mathbf{c} - a(1, 1)$, so $\mathbf{b} = G^{-1}(2 - a, 1.5 - a) = \frac{1}{0.75}\big(1.25 - 0.5a,\ 0.5 - 0.5a\big)$. For $\lambda = 1$ ($a = 0.5$): $\mathbf{b} = \frac{1}{0.75}(1, 0.25) = (4/3, 1/3)$. Both positive, so the guess was right. Check: $G\mathbf{b} = (4/3 + 1/6,\ 2/3 + 1/3) = (1.5, 1)$ and $\mathbf{c} - G\mathbf{b} = (0.5, 0.5) = a(1, 1)$. ✓ The second coefficient reaches zero when $0.5 - 0.5a = 0$, at $a = 1$, $\lambda = 2$, where $\mathbf{b} = (1, 0)$.
>
> *Only the first active.* For $\lambda > 2$ try $b_2 = 0$, $b_1 > 0$: the first condition $c_1 - b_1 = a$ gives $b_1 = 2 - a$, and the second requires $|c_2 - 0.5b_1| = |0.5 + 0.5a| \le a$, true exactly when $a \ge 1$. For $\lambda = 3$: $\mathbf{b} = (0.5, 0)$, with $|1.5 - 0.25| = 1.25 \le 1.5$. ✓
>
> *Nothing active* once $a \ge 2$, that is, $\lambda \ge \lambda_{\max} = 2\max(2, 1.5) = 4$.
>
> The whole **Lasso path** is piecewise linear in $\lambda$: $(5/3, 2/3)$ at 0, falling linearly to $(1, 0)$ at $\lambda = 2$, then along $(2 - \lambda/2, 0)$ to $(0, 0)$ at $\lambda = 4$. Notice that the second variable's least squares coefficient is not small ($2/3$), yet it is the first to be dropped: it is correlated with the first, and once the first variable has absorbed their shared signal, the second has little left to explain.

The interactive lets you move along such paths and watch the geometry behind them.

<!-- visual:i12-1 -->

The left panel shows the coefficient plane: the elliptical contours of the residual sum of squares centred at the least squares point, and the diamond $\{|b_1| + |b_2| \le t\}$ whose size $t$ equals the $\ell_1$ norm of the current Lasso solution. The Lasso solution is where the smallest contour touches the diamond. Start at the default ($\rho = 0.5$, $\lambda = 1$) and increase $\lambda$: the diamond shrinks, and at $\lambda = 2$ the contact point reaches a *corner* of the diamond on the $b_1$-axis, where $b_2 = 0$ exactly. Corners are why the $\ell_1$ penalty selects variables: a round ball (an $\ell_2$ penalty) would touch the ellipses at a generic point with both coordinates nonzero. Then set $\rho$ to $-0.5$ and to $0.9$ and see how correlation changes the order in which variables leave.

This picture uses the **constrained form** of the Lasso, "minimise $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2$ subject to $\|\mathbf{b}\|_1 \le t$". For each $\lambda$ the penalised solution also solves the constrained problem with $t = \|\hat\beta^{L}\|_1$: if some $\mathbf{b}$ with $\|\mathbf{b}\|_1 \le t$ had a smaller residual, it would also have a smaller penalised objective. The correspondence between $\lambda$ and $t$ is decreasing.

### Choosing $\lambda$

Slide 31 is candid: how to choose $\lambda$ "is a difficult question", deferred to a graduate course on high-dimensional statistics (18.657). What the slide promises is the payoff of a good choice: an estimator very close to $\beta$ that recovers the support $S^{\ast}$, the set of all $j$ with $\beta_j \neq 0$, with high probability.

The tradeoff is visible in Worked example 12.5. Too small a $\lambda$ keeps almost everything and inherits the variance (or, when $p > n$, the non-uniqueness) of least squares. Too large a $\lambda$ kills real effects and shrinks the survivors, a bias. Two practical routes exist, both beyond the course's slides.

- **Theory-guided scale** (supplementary). The noise correlations $\mathbf{x}_j^\top\boldsymbol\varepsilon$ are $\mathcal{N}(0, \sigma^2\|\mathbf{x}_j\|^2)$, and the largest of $p$ such variables is of order $\sigma\|\mathbf{x}_j\|\sqrt{2\log p}$. Choosing $\lambda$ a constant times this level, so that pure noise rarely violates $|2\mathbf{x}_j^\top\mathbf{r}| \le \lambda$ at the truth, is the choice analysed by Bickel, Ritov and Tsybakov (2009). It requires knowing $\sigma$, and the constants matter.
- **Cross-validation.** Hold out part of the data, fit the Lasso on the rest for a grid of $\lambda$, measure prediction error on the held-out part, and keep the $\lambda$ that predicts best. Section 12.7 describes the leave-one-out version for bandwidths; the logic is identical.

Two further cautions. The Lasso's estimates of the selected coefficients are biased towards zero (Worked example 12.4: $2.1$ instead of $3.1$), so practitioners often refit ordinary least squares on the selected subset. And when covariates are strongly correlated, the Lasso may pick one of a correlated group almost arbitrarily: support recovery needs conditions on the design that go beyond this course.

## 12.6 Nonparametric regression by local averages

### When the regression function is not a line

Everything so far assumed that the mean response is linear in the covariates. The course now questions that assumption itself (slides 33 and 34). Writing $Y_i = \mathbf{X}_i^\top\beta + \varepsilon_i$ with a deterministic design is shorthand for working conditionally on the design, and amounts to assuming that $\mathbb{E}[Y_i \mid \mathbf{X}_i]$ is a linear function of $\mathbf{X}_i$, "which is not true in general". The object of interest is the **regression function**

$$
f(x) = \mathbb{E}[Y_i \mid X_i = x],
$$

and the question is how to estimate a whole function. From here on the covariate is one-dimensional ($p = 1$), as on the slides.

One option is to make a parametric assumption, such as $f(x) = a + bx$, $f(x) = a + bx + cx^2$ or $f(x) = e^{a + bx}$. The problem then reduces to estimating finitely many parameters, and least squares, maximum likelihood and the rest of the theory of earlier chapters can be adapted. (The first two are linear in the parameters and are handled by Chapter 11 directly, with columns $1, x, x^2$; the third is the kind of model Chapters 15 and 16 treat.) But a parametric family is a bet on the shape of $f$, and if the bet is wrong no amount of data repairs it. What if we make no such assumption?

### Smoothness and the idea of local averages

We cannot estimate an arbitrary function from finitely many points: between two design points a completely arbitrary $f$ could do anything. Some assumption is needed, and the course chooses the weakest useful one: $f$ is *smooth enough* that it can be well approximated by a piecewise constant function (slide 35). Then for $t$ close to $x$, $f(t) \approx f(x)$, and for every observation with $X_i$ close to $x$,

$$
Y_i = f(X_i) + \varepsilon_i \approx f(x) + \varepsilon_i .
$$

Those $Y_i$ are, approximately, repeated noisy measurements of the single number $f(x)$, and the natural estimate of a number from repeated noisy measurements is their average. So: estimate $f(x)$ by the average of the $Y_i$ whose $X_i$ is close enough to $x$.

An analogy helps. To guess the typical house price in one street, you would average the recent sales in that street and perhaps its neighbours. Average too few houses and one odd sale dominates; average the whole city and you have lost the street. The analogy breaks in one respect: house prices may jump at a district boundary, whereas the method assumes $f$ changes gradually, and near a jump a local average blurs two different levels together.

> **Definition 12.2 (local average estimator)**
>
> Let $h > 0$ be the **window size**, or **bandwidth**. For $x \in \mathbb{R}$ let $I_x = \{i = 1, \ldots, n : |X_i - x| < h\}$ be the set of observations within distance $h$ of $x$, and $N_x = |I_x|$ their number. The local average estimator of $f(x)$ is
>
> $\hat f_{n,h}(x) = \dfrac{1}{N_x}\displaystyle\sum_{i \in I_x}Y_i$ if $I_x \neq \emptyset$, and $\hat f_{n,h}(x) = 0$ otherwise.

The second line is a convention for empty windows (slide 36): with no data near $x$ there is nothing to average, and the estimator reports 0. Any fixed value would do equally well, and equally badly; the honest output in an empty window is "no information". The function $x \mapsto \hat f_{n,h}(x)$ is a step function, changing value only when the window gains or loses a point. It is the simplest member of a large family of *kernel smoothers*, which replace the hard in-or-out weights by smooth weights that decay with $|X_i - x|$ (the Nadaraya-Watson estimator; supplementary).

Slide 38 of the course shows a scatter of about fifty points with responses between $-0.2$ and $0.5$, a window of half-width $h = 0.1$ drawn around $x = 0.6$, and the resulting local average $\hat f(0.6) \approx 0.27$. The next example does the same computation on a small dataset you can check by hand.

> **Worked example 12.6: local averages by hand**
>
> Eight observations: $X = (0.05, 0.15, 0.30, 0.42, 0.55, 0.61, 0.78, 0.90)$ and $Y = (0.10, 0.02, 0.25, 0.20, 0.31, 0.22, 0.12, 0.15)$.
>
> *At $x = 0.5$ with $h = 0.1$.* The distances $|X_i - 0.5|$ are $0.45, 0.35, 0.20, 0.08, 0.05, 0.11, 0.28, 0.40$. Only $0.42$ and $0.55$ are within $0.1$ (note that $0.61$, at distance $0.11$, is just outside). So $N_{0.5} = 2$ and $\hat f(0.5) = (0.20 + 0.31)/2 = 0.255$.
>
> *At $x = 0.5$ with $h = 0.25$.* Now $0.30, 0.42, 0.55, 0.61$ are inside (distances $0.20, 0.08, 0.05, 0.11$) and $0.78$ is outside ($0.28$). So $\hat f(0.5) = (0.25 + 0.20 + 0.31 + 0.22)/4 = 0.98/4 = 0.245$.
>
> *At $x = 0.5$ with $h = 0.02$.* No observation is within $0.02$, so $I_{0.5} = \emptyset$ and the convention gives $\hat f(0.5) = 0$, which is far from any plausible value of $f$.
>
> *At $x = 0.5$ with $h = 1$.* All the $X_i$ lie between $0.05$ and $0.90$, so for every $x \in [0, 1]$ every distance $|X_i - x|$ is at most $0.95 < 1$, and all eight points are averaged: $\hat f(x) = 1.37/8 = 0.17125$, the overall mean $\bar Y_8$, at every $x \in [0, 1]$. The estimate is a flat line.
>
> The four answers, $0.255$, $0.245$, $0$ and $0.17125$, show the whole story in miniature: a moderate window gives a stable local value, a tiny window gives nonsense, and a huge window forgets that $x$ was ever specified.

### Bias and variance at a point

The estimator inherits the bias-variance decomposition of Chapter 3. Work conditionally on the design, as the course does: the $X_i$ are fixed numbers, $Y_i = f(X_i) + \varepsilon_i$, and the $\varepsilon_i$ are independent with mean 0 and variance $\sigma^2$.

> **Theorem 12.9 (bias and variance of a local average)**
>
> Fix $x$ and $h$, and suppose $N_x \ge 1$. Then $\mathbb{E}\big[\hat f_{n,h}(x)\big] = \frac{1}{N_x}\sum_{i \in I_x}f(X_i)$ and $\mathrm{Var}\big(\hat f_{n,h}(x)\big) = \sigma^2/N_x$. If moreover $f$ is differentiable with $|f'(t)| \le L$ for all $t$, the bias satisfies $\big|\mathbb{E}[\hat f_{n,h}(x)] - f(x)\big| \le Lh$, and the quadratic risk satisfies
>
> $\mathbb{E}\big[(\hat f_{n,h}(x) - f(x))^2\big] \le L^2h^2 + \dfrac{\sigma^2}{N_x}$.

**Proof.** The mean: $\hat f_{n,h}(x) = \frac{1}{N_x}\sum_{i \in I_x}\big(f(X_i) + \varepsilon_i\big)$ and $\mathbb{E}[\varepsilon_i] = 0$. The variance: the $\varepsilon_i$ are independent, so the variance of their sum is the sum of the variances, $N_x\sigma^2$, and dividing the sum by $N_x$ divides the variance by $N_x^2$, leaving $\sigma^2/N_x$.

The bias is $\frac{1}{N_x}\sum_{i \in I_x}\big(f(X_i) - f(x)\big)$. By the mean value theorem, $f(X_i) - f(x) = f'(\xi_i)(X_i - x)$ for some $\xi_i$ between $x$ and $X_i$, so $|f(X_i) - f(x)| \le L|X_i - x| < Lh$ for every $i \in I_x$. An average of numbers of absolute value less than $Lh$ has absolute value less than $Lh$. Finally, the risk equals squared bias plus variance (Theorem 3.2). ∎

The two terms pull in opposite directions as $h$ changes. A wider window lets in points farther from $x$, where $f$ may differ from $f(x)$: the bias bound $Lh$ grows. A wider window also contains more points: $N_x$ grows and the variance $\sigma^2/N_x$ falls. If the design points are spread roughly uniformly over $[0, 1]$, a window of width $2h$ contains about $N_x \approx 2nh$ of them, and the bound becomes about $L^2h^2 + \sigma^2/(2nh)$. Setting the derivative $2L^2h - \sigma^2/(2nh^2)$ to zero gives $h^3 = \sigma^2/(4L^2n)$: the best window shrinks like $n^{-1/3}$, and the risk then decreases like $n^{-2/3}$. Section 12.7 makes this heuristic exact for a regular design.

Notice the contrast with parametric estimation. In Chapter 3 the risk of a sample mean decreased like $1/n$. Here it decreases only like $n^{-2/3}$, because each estimate uses only the fraction of the data near $x$, and that fraction must shrink as $n$ grows to keep the bias under control. This slower rate is the price of not assuming a shape for $f$.

### The two extremes of the bandwidth

Slide 39 names the extremes.

- If $h \to 0$, each window contains at most one observation (or none). The estimate jumps from one response to the next, reproducing the noise: this is **overfitting**, the nonparametric twin of the interpolation warning in Section 12.3.
- If $h \to \infty$, every window contains every observation and $\hat f_{n,h}(x) = \bar Y_n$ for all $x$: **underfitting**. The estimate is a flat line and ignores the covariate.

The course illustrates the three regimes on simulated data (slides 40 to 42) with $n = 100$ and $f(x) = x(1 - x)$, using $h = 0.005$, $h = 1$ and $h = 0.2$. The figure re-creates those three panels.

<!-- visual:f12-3 -->

In each panel the dots are the data, the thin curve is the true $f(x) = x(1 - x)$, and the step function is $\hat f_{n,h}$. With $h = 0.005$ (left) the estimate is ragged: it follows individual points, and wherever a window is empty it drops to the conventional value 0. For a uniform design and a point $x$ away from the edges, a window of width $0.01$ is empty with probability $(1 - 0.01)^{100} \approx 0.366$, so more than a third of the interval shows the artefact. With $h = 1$ (middle) the estimate is the flat line at $\bar Y_{100}$, close to the average value $\int_0^1 x(1 - x)\,dx = 1/6$ of $f$. With $h = 0.2$ (right) the estimate follows the arch of the parabola with modest wiggles; it is flattened near the peak and pulled up near the edges, where the window reaches only one side and averages values of $f$ that are larger than the value at the edge.

### Choosing $h$

The course's last slide (slide 43) gives the practical answer in two parts. If the smoothness of $f$ is known, meaning how well $f$ can be approximated by piecewise constant functions, there is a good choice of $h$ depending on that smoothness; the next section computes it for functions with $|f'| \le L$. If the smoothness is unknown, other techniques are needed, for example **cross-validation**.

Cross-validation (described here in more detail than on the slides) imitates the prediction of new data with the data in hand. For each observation $i$, compute the local average at $X_i$ *without* using observation $i$, call it $\hat f^{(-i)}_{n,h}(X_i)$, and compare it with $Y_i$. The **leave-one-out cross-validation score** is

$$
\mathrm{CV}(h) = \frac{1}{n}\sum_{i=1}^{n}\Big(Y_i - \hat f^{(-i)}_{n,h}(X_i)\Big)^2 ,
$$

and we choose the $h$ with the smallest score. Leaving $Y_i$ out matters. If it were included, $h \to 0$ would make every window contain only point $i$ itself, the "prediction" would be $Y_i$, and the score would be a perfect 0, the same optimism as the training error of Theorem 12.5. With point $i$ left out, a too-small window predicts $Y_i$ from a single noisy neighbour (or from nothing), and a too-large one predicts it from far-away points; both are penalised. Exercise 13 computes a small example.

## 12.7 How wide should the window be? The fixed-design analysis

Problem Set 9, Problem 1, turns the heuristic of the previous section into a theorem for the simplest design, and we follow it closely. The design is **fixed and regular** on $[0, 1]$:

$$
x_i = \frac{i}{n}, \qquad i = 0, 1, \ldots, n,
$$

so there are $n + 1$ equally spaced points, a distance $1/n$ apart. The responses are $Y_i = f(x_i) + \varepsilon_i$ with $\varepsilon_0, \ldots, \varepsilon_n$ i.i.d. $\mathcal{N}(0, \sigma^2)$. The unknown $f$ is differentiable on $[0, 1]$ with $|f'(x)| \le L$ for all $x$, for some $L > 0$. (Such a function is called **Lipschitz** with constant $L$: by the mean value theorem $|f(s) - f(t)| \le L|s - t|$.)

On a regular grid it is natural to define windows by counting neighbours rather than by distance. Fix an integer $k$ with $1 \le k \le n$ and let

$$
I_i = \{j = 0, \ldots, n : |j - i| \le k\}, \qquad \hat f_i = \frac{1}{|I_i|}\sum_{j \in I_i}Y_j .
$$

Since $|x_j - x_i| = |j - i|/n$, this is a local average with a window of half-width $k/n$ around $x_i$ (endpoints included), so $k$ plays the role of $nh$.

### Counting the window

The window runs from $\max(0, i - k)$ to $\min(n, i + k)$. It contains $\min(i, k)$ points to the left of $i$, the point $i$ itself and $\min(n - i, k)$ points to the right:

$$
|I_i| = \min(i, k) + 1 + \min(n - i, k) .
$$

In the interior ($k \le i \le n - k$) this is $2k + 1$. At an end, say $i = 0$, it is $k + 1$. In general, $\min(i, k) \le k$ and $\min(n - i, k) \le k$, so $|I_i| \le 2k + 1$. For the lower bound, if $i \ge k$ the left part alone contributes $\min(i, k) = k$. If $i < k$, the left part contributes $i$, and the right part contributes $\min(n - i, k) \ge k - i$, because $n - i \ge k - i$ (recall $k \le n$) and $k \ge k - i$; the two parts together contribute at least $i + (k - i) = k$. Either way $\min(i, k) + \min(n - i, k) \ge k$, so

$$
k + 1 \le |I_i| \le 2k + 1 .
$$

### The risk bound

> **Theorem 12.10 (risk of the fixed-design local average; Problem Set 9)**
>
> Under the assumptions above, for every $i \in \{0, \ldots, n\}$: (a) $\mathrm{Var}(\hat f_i) = \sigma^2/|I_i| \le \sigma^2/k$; (b) the bias $b_i = \mathbb{E}[\hat f_i] - f(x_i)$ satisfies $|b_i| \le \frac{1}{|I_i|}\sum_{j \in I_i}|f(x_j) - f(x_i)|$; (c) $b_i^2 \le L^2k^2/n^2$; (d) the quadratic risk satisfies
>
> $\mathbb{E}\big[(\hat f_i - f(x_i))^2\big] \le \dfrac{L^2k^2}{n^2} + \dfrac{\sigma^2}{k}$.

**Proof.** (a) The $Y_j$ are independent with variance $\sigma^2$, so the average of $|I_i|$ of them has variance $\sigma^2/|I_i|$, and $|I_i| \ge k + 1 > k$.

(b) $\mathbb{E}[\hat f_i] = \frac{1}{|I_i|}\sum_{j \in I_i}f(x_j)$, so $b_i = \frac{1}{|I_i|}\sum_{j \in I_i}\big(f(x_j) - f(x_i)\big)$, and the triangle inequality moves the absolute value inside the sum.

(c) For $j \in I_i$, $|f(x_j) - f(x_i)| \le L|x_j - x_i| = L|j - i|/n \le Lk/n$. The average of numbers at most $Lk/n$ is at most $Lk/n$; square both sides.

(d) Risk = bias squared + variance (Theorem 3.2), then use (a) and (c). ∎

The bound has the shape we expected: a bias term that grows like $k^2$ and a variance term that falls like $1/k$.

### The best window and the rate $n^{-2/3}$

Treat $k$ as a positive real number for a moment and minimise $g(k) = L^2k^2/n^2 + \sigma^2/k$. Its derivative $g'(k) = 2L^2k/n^2 - \sigma^2/k^2$ is negative for small $k$ and positive for large $k$, and vanishes where $k^3 = \sigma^2n^2/(2L^2)$:

$$
k^{\ast} = \Big(\frac{\sigma^2n^2}{2L^2}\Big)^{1/3} .
$$

To find the minimum value, use $k^{\ast 3} = \sigma^2n^2/(2L^2)$ to rewrite the bias term: $L^2k^{\ast 2}/n^2 = L^2k^{\ast 3}/(n^2k^{\ast}) = \sigma^2/(2k^{\ast})$. The bias term at the optimum is exactly half the variance term, and

$$
g(k^{\ast}) = \frac{3}{2}\,\frac{\sigma^2}{k^{\ast}} = \frac32\,\sigma^2\Big(\frac{2L^2}{\sigma^2n^2}\Big)^{1/3} = 3\cdot 2^{-2/3}\,\big(L\sigma^2\big)^{2/3}\,n^{-2/3} .
$$

So the quadratic risk tends to zero at the **speed $n^{-2/3}$**, and the best number of neighbours grows like $n^{2/3}$, which means the best window half-width $k^{\ast}/n$ shrinks like $n^{-1/3}$, in agreement with the heuristic of Section 12.6. (In practice $k$ must be an integer between 1 and $n$. If $1 \le k^{\ast} \le n$, the integer $k = \lceil k^{\ast}\rceil$ satisfies $k^{\ast} \le k < k^{\ast} + 1 \le 2k^{\ast}$, so $g(k) \le 4L^2k^{\ast 2}/n^2 + \sigma^2/k^{\ast} \le 4g(k^{\ast})$: rounding costs at most a factor 4. Exercise 14 works a numerical case.)

The formula for $k^{\ast}$ depends on $L$ and $\sigma^2$, which are rarely known. Part (g) of the problem observes that the rate survives without them: with $k = n^{2/3}$ (assume for now that it is an integer), the bound is $L^2n^{4/3}/n^2 + \sigma^2/n^{2/3} = (L^2 + \sigma^2)\,n^{-2/3}$. Knowing the constants improves the constant in front, not the rate. The optional part of the problem extends the result from the grid points to the whole interval: interpolating the $\hat f_i$ linearly between grid points gives an estimator $\hat f$ of the whole function whose integrated risk $\mathbb{E}\int_0^1(\hat f(x) - f(x))^2\,dx$ is at most $c_1k^2/n^2 + c_2/k$, with constants depending on $L$ and $\sigma^2$ only, and the same choice of $k$ gives the rate $n^{-2/3}$.

> **Worked example 12.7: the bound against the truth for $f(x) = x(1 - x)$**
>
> Take the course's example function $f(x) = x(1 - x)$ with $n = 100$ and $\sigma = 0.1$. Since $f'(x) = 1 - 2x$, we have $|f'| \le 1$ on $[0, 1]$, so $L = 1$.
>
> *The bound's recommendation.* $k^{\ast} = (0.01 \cdot 10^4/2)^{1/3} = 50^{1/3} \approx 3.684$. Among integers, $k = 3$ gives the bound $9/10^4 + 0.01/3 \approx 0.004233$ and $k = 4$ gives $16/10^4 + 0.01/4 = 0.0041$, so $k = 4$ is best, close to the real-variable minimum $g(k^{\ast}) \approx 0.004072$.
>
> *The exact risk in the interior.* For this $f$ the bias can be computed exactly. Write $x_j = x_i + d/n$ with $d = j - i$. Expanding, $f(x_i + u) = x_i + u - (x_i + u)^2 = f(x_i) + (1 - 2x_i)u - u^2$. In the interior the window is symmetric, $d = -k, \ldots, k$, so the linear term averages to zero, and
>
> $b_i = -\dfrac{1}{2k + 1}\displaystyle\sum_{d=-k}^{k}\frac{d^2}{n^2} = -\frac{1}{(2k + 1)n^2}\cdot\frac{k(k + 1)(2k + 1)}{3} = -\frac{k(k + 1)}{3n^2}$,
>
> using $\sum_{d=-k}^{k}d^2 = 2\cdot\frac{k(k + 1)(2k + 1)}{6}$. For $k = 4$: $b_i = -20/30000 \approx -0.000667$, while the variance is $0.01/9 \approx 0.001111$, so the exact risk is about $0.0011116$, almost four times smaller than the bound $0.0041$.
>
> *The exact optimum.* Minimising $\big(k(k + 1)/(3n^2)\big)^2 + \sigma^2/(2k + 1)$ over integers gives $k = 16$, with bias $-272/30000 \approx -0.00907$, variance $0.01/33 \approx 0.000303$ and risk about $0.000385$. The best window for this $f$ is four times wider than the bound suggests.

Why the discrepancy? The bound protects against the *worst* function with $|f'| \le L$, one that climbs at the maximal slope across the whole window, so that nothing cancels. Our parabola is much nicer: it is twice differentiable, and over a symmetric window its slope term cancels exactly, leaving a bias of order $k^2/n^2$ instead of $k/n$. For such functions a wider window is affordable, and (beyond the course) balancing a squared bias of order $k^4/n^4$ (bias of order $k^2/n^2$) against a variance of order $1/k$ gives $k \propto n^{4/5}$ and the faster rate $n^{-4/5}$. The general lesson is the one slide 43 states: the right bandwidth depends on the smoothness of $f$.

The interactive puts the exact bias, variance and risk next to the bound, for any window.

<!-- visual:i12-2 -->

The top panel shows one simulated dataset on the grid $x_i = i/n$, the true function and the local average curve for the current $k$. The bottom panel plots, against $k$, the exact squared bias, the variance and their sum at the chosen point $x_0$, together with the bound $L^2k^2/n^2 + \sigma^2/k$. Begin at the defaults ($n = 100$, $\sigma = 0.1$, $k = 4$, $x_0 = 0.5$) and drag $k$ from 1 to 50: the variance curve falls, the squared bias rises, and the total has a clear minimum at $k = 16$. Then move $x_0$ to 0 to see how much worse the bias is at the boundary, where the window is one-sided, and switch to the wavy function to see the optimal window shrink.

## 12.8 Nonparametric density estimation

### Estimating a density with a moving window

Problem Set 9, Problem 2, applies the same idea to a different question. Let $X_1, \ldots, X_n$ be i.i.d. random variables in $[0, 1]$ with an unknown density $f$, and suppose we want to estimate $f$ itself, with no parametric family. Assume that $f$ is differentiable and that $|f(x)| \le L$ and $|f'(x)| \le L$ for all $x \in [0, 1]$, for some fixed $L > 0$.

A density is a limit of probabilities per unit length: $f(x) \approx \mathbb{P}(|X_1 - x| \le h)/(2h)$ for small $h$. Replacing the probability by the observed fraction gives the estimator of the problem set,

$$
\hat f(x) = \frac{1}{2nh}\sum_{i=1}^{n}\mathbb{1}\{|X_i - x| \le h\} ,
$$

the fraction of observations in the window $[x - h, x + h]$, divided by the window's length $2h$. It is a histogram whose single bin slides along with $x$. (Writing $K(u) = \tfrac12\mathbb{1}\{|u| \le 1\}$, it is $\hat f(x) = \frac{1}{nh}\sum_iK\big((X_i - x)/h\big)$, the kernel density estimator with the rectangular kernel; other kernels give smoother estimates. This connection is supplementary.)

We study $\hat f(x)$ at a point $x \in (h, 1 - h)$, so that the window lies inside $[0, 1]$, where the assumptions on $f$ hold. Write $F$ for the cumulative distribution function of $X_1$, and $p_h = \mathbb{P}(|X_1 - x| \le h) = F(x + h) - F(x - h)$; the last equality holds because $X_1$ has a density, so the probability of the single point $x - h$ is 0.

> **Theorem 12.11 (bias, variance and risk of the window density estimator; Problem Set 9)**
>
> Let $x \in (h, 1 - h)$. Then: (a) the indicators $\mathbb{1}\{|X_i - x| \le h\}$ are i.i.d. Bernoulli($p_h$), so $2nh\hat f(x) \sim \mathrm{Bin}(n, p_h)$; (b) the quadratic risk is $\mathbb{E}\big[(\hat f(x) - f(x))^2\big] = b(x)^2 + \sigma^2(x)$, where $b(x)$ is the bias and $\sigma^2(x)$ the variance of $\hat f(x)$; (c) $b(x) = \dfrac{F(x + h) - F(x - h) - 2hf(x)}{2h}$; (d) $|b(x)| \le Lh/2$; (e) $\sigma^2(x) \le \dfrac{L}{2nh}$; (f) consequently
>
> $\mathbb{E}\big[(\hat f(x) - f(x))^2\big] \le \dfrac{L^2h^2}{4} + \dfrac{L}{2nh}$.

**Proof.** (a) Each indicator is a function of a single $X_i$, so the indicators are independent and identically distributed; each takes the value 1 with probability $p_h$. A sum of $n$ independent Bernoulli($p_h$) variables is binomial.

(b) This is the bias-variance decomposition, Theorem 3.2.

(c) By (a), $\mathbb{E}[\hat f(x)] = \frac{np_h}{2nh} = \frac{F(x + h) - F(x - h)}{2h}$; subtract $f(x) = \frac{2hf(x)}{2h}$.

(d) Since $F' = f$ and $f$ is differentiable, $F$ is twice differentiable on $[0, 1]$ with $F'' = f'$. Taylor's formula with the Lagrange remainder gives points $\xi_+ \in (x, x + h)$ and $\xi_- \in (x - h, x)$ with

$$
F(x + h) = F(x) + hf(x) + \frac{h^2}{2}f'(\xi_+), \qquad F(x - h) = F(x) - hf(x) + \frac{h^2}{2}f'(\xi_-) .
$$

Subtracting, $F(x + h) - F(x - h) - 2hf(x) = \frac{h^2}{2}\big(f'(\xi_+) - f'(\xi_-)\big)$, whose absolute value is at most $\frac{h^2}{2}\cdot 2L = Lh^2$. Divide by $2h$: $|b(x)| \le Lh/2$.

(e) The variance of a $\mathrm{Bin}(n, p_h)$ variable is $np_h(1 - p_h)$, so $\sigma^2(x) = \frac{np_h(1 - p_h)}{(2nh)^2} = \frac{p_h(1 - p_h)}{4nh^2} \le \frac{p_h}{4nh^2}$. And $p_h = \int_{x-h}^{x+h}f(t)\,dt \le 2hL$ because $f \le L$. Hence $\sigma^2(x) \le \frac{2hL}{4nh^2} = \frac{L}{2nh}$.

(f) Combine (b), (d) and (e). ∎

The structure is the regression story again. The bias, of order $h$, comes from the slope of $f$ across the window. The variance, of order $1/(nh)$, comes from counting only the roughly $2nhf(x)$ observations that fall in the window. Minimising $\frac{L^2h^2}{4} + \frac{L}{2nh}$ over $h > 0$: the derivative $\frac{L^2h}{2} - \frac{L}{2nh^2}$ vanishes at $h^3 = \frac{1}{nL}$, that is, $h^{\ast} = (nL)^{-1/3}$, and there the two terms are $\frac{L^2}{4}(nL)^{-2/3} = \frac{L^{4/3}}{4}n^{-2/3}$ and $\frac{L}{2n}(nL)^{1/3} = \frac{L^{4/3}}{2}n^{-2/3}$, adding up to

$$
\mathbb{E}\big[(\hat f(x) - f(x))^2\big] \le \frac34\,L^{4/3}\,n^{-2/3} \qquad \text{at } h = h^{\ast} = (nL)^{-1/3} .
$$

Again the rate is $n^{-2/3}$ and the window shrinks like $n^{-1/3}$. Exercise 17 shows, as in part 7 of the problem, that the rate survives when $L$ is unknown.

> **Worked example 12.8: the window estimator for a Beta(2, 2) density**
>
> Let $f(x) = 6x(1 - x)$ on $[0, 1]$ (the Beta(2, 2) density), and estimate $f(0.5) = 1.5$ from $n = 500$ observations with $h = 0.1$.
>
> *The constant $L$.* $|f| \le f(0.5) = 1.5$ and $f'(x) = 6 - 12x$, so $|f'| \le 6$, attained at the ends. Hence $L = 6$.
>
> *The window probability.* $F(x) = \int_0^x 6t(1 - t)\,dt = 3x^2 - 2x^3$, so $F(0.6) = 1.08 - 0.432 = 0.648$ and $F(0.4) = 0.48 - 0.128 = 0.352$, giving $p_h = 0.296$.
>
> *Bias.* $\mathbb{E}[\hat f(0.5)] = 0.296/0.2 = 1.48$, so $b = -0.02$. (In general, for this $f$, $F(x + h) - F(x - h) = 2hf(x) - 4h^3$ because $f'' = -12$ is constant, so $b(x) = -2h^2$ exactly.)
>
> *Variance.* $\sigma^2 = \frac{0.296 \times 0.704}{4 \times 500 \times 0.01} = \frac{0.208384}{20} = 0.0104192$.
>
> *Risk.* $0.02^2 + 0.0104192 = 0.0108192$, a root-mean-square error of about $0.104$, or 7% of $f(0.5)$.
>
> *The bound.* $\frac{36 \times 0.01}{4} + \frac{6}{2 \times 500 \times 0.1} = 0.09 + 0.06 = 0.15$: valid, but fourteen times the truth. The bias bound $Lh/2 = 0.3$ is fifteen times the actual bias $0.02$, for the reason seen in Worked example 12.7: a symmetric window cancels the slope of a smooth density.

The figure plots the exact decomposition of this example against $h$.

<!-- visual:f12-4 -->

The horizontal axis is the half-width $h$; the curves show, at $x = 0.5$ with $n = 500$, the exact squared bias $4h^4$, the exact variance $p_h(1 - p_h)/(4nh^2)$, their sum, and the upper bound of Theorem 12.11 on a logarithmic vertical scale. Notice that the variance dominates for small $h$ and the squared bias for large $h$; the exact risk is minimised near $h \approx 0.156$, while the bound, built for the worst density with $L = 6$, is minimised at the much smaller $h^{\ast} = 3000^{-1/3} \approx 0.069$.

## 12.9 Exercises

1. **(Concept)** Six patients are split into three treatment groups of two, and the analyst fits $Y_i = \mu + \alpha_1 g_{i1} + \alpha_2 g_{i2} + \alpha_3 g_{i3} + \varepsilon_i$, where $g_{ig} = 1$ if patient $i$ is in group $g$. (a) Find $p$, the rank of $\mathbb{X}$ and a basis of $\mathrm{null}(\mathbb{X})$. (b) Which of the following are identified: $\mu$; $\alpha_1$; $\mu + \alpha_2$; $\alpha_1 - \alpha_3$; $\alpha_1 + \alpha_2$; $3\mu + \alpha_1 + \alpha_2 + \alpha_3$? (c) How many degrees of freedom does the residual sum of squares have?
2. **(Computation)** Let $\mathbb{X}$ have columns $\mathbf{x} = (1, 1, 2)$ and $2\mathbf{x}$, and let $\mathbf{Y} = (1, 2, 4)$. (a) Describe all least squares solutions. (b) Compute $\hat{\mathbf{Y}}$, the residual vector and $\hat\sigma^2$. (c) Find the minimum-norm solution and check that it is orthogonal to the null space.
3. **(Proof)** (Beyond the course.) Let $A = \mathbb{X}^\top\mathbb{X}$ and, for $\delta > 0$, let $\hat\beta_\delta = (A + \delta I_p)^{-1}\mathbb{X}^\top\mathbf{Y}$ (the *ridge* estimator). (a) Explain why $A + \delta I_p$ is invertible. (b) Prove that $\hat\beta_\delta \to \hat\beta^{\dagger}$ as $\delta \to 0$. (c) Check numerically on Worked example 12.1 with $\delta = 0.01$.
4. **(Proof)** Let $\mathbf{a} \in \mathbb{R}^p$. (a) Prove that if $\mathbf{a}^\top = \mathbf{c}^\top\mathbb{X}$ for some $\mathbf{c} \in \mathbb{R}^n$, then $\mathbf{a}^\top\hat\beta$ is the same for every least squares solution $\hat\beta$, and $\mathbb{E}[\mathbf{a}^\top\hat\beta] = \mathbf{a}^\top\beta$. (b) Prove that if $\mathbf{a}^\top\mathbf{v} \neq 0$ for some $\mathbf{v} \in \mathrm{null}(\mathbb{X})$, then $\mathbf{a}^\top\beta$ is not identified. (c) Show that in case (a), $\mathrm{Var}(\mathbf{a}^\top\hat\beta) = \sigma^2\mathbf{a}^\top(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbf{a}$, and evaluate it for $\alpha_B - \alpha_A$ in Worked example 12.1.
5. **(Computation)** A design has $n = 50$ rows, $p = 10$ columns and rank $k = 7$. An analyst estimates $\sigma^2$ by $\|\mathbf{Y} - \hat{\mathbf{Y}}\|^2/(n - p)$. (a) Compute the expectation of this estimator. (b) By what percentage is it biased? (c) What goes wrong with the same formula when $p = 60$ and the rank is 50?
6. **(Concept)** Suppose $p \ge n$ and $\mathrm{rank}(\mathbb{X}) = n$. (a) Show that $\hat{\mathbf{Y}} = \mathbf{Y}$ for every response vector. (b) What is the coefficient of determination $R^2 = 1 - \|\mathbf{Y} - \hat{\mathbf{Y}}\|^2/\|\mathbf{Y} - \bar Y\mathbf{1}\|^2$? (c) Explain why this says nothing about the quality of the covariates, and why $\sigma^2$ cannot be estimated from the residuals.
7. **(Computation)** (Orthonormal design.) $n = 12$, $p = 3$, $\mathbb{X}^\top\mathbb{X} = I_3$, $\mathbf{z} = \mathbb{X}^\top\mathbf{Y} = (2.5, -1.5, 0.6)$ and the full-model residual sum of squares is 9. (a) Compute $\hat\sigma^2$ and $\mathrm{RSS}(S)$ for all eight subsets. (b) Find the subsets selected by $C_p$ and by BIC. (c) Confirm both answers with the hard-thresholding rule.
8. **(Proof and computation)** (a) Suppose $\mathrm{rank}(\mathbb{X}) = p < n$, $S$ has $\mathrm{rank}(\mathbb{X}_S) = |S|$, and $\hat\sigma^2$ is the full-model unbiased estimator. Prove that $\mathrm{RSS}(S) + 2\hat\sigma^2|S|$ is an unbiased estimator of the prediction error of Theorem 12.5. (b) For an orthonormal design with $\hat\sigma^2$ replaced by the true $\sigma^2$, compute the probability that $C_p$ keeps a variable with $\beta_j = 0$, and the same probability for BIC with $n = 100$.
9. **(Application)** (a) How long does an exhaustive subset search take for $p = 30$ and for $p = 50$ if one least squares fit takes a nanosecond? (b) *Forward selection* (beyond the course) starts from the empty model and, at each step, adds the single variable that most reduces the residual sum of squares. How many fits does it need to build the whole sequence of models up to all $p$ variables? Evaluate for $p = 50$. (c) For the gene study ($p = 100{,}000$), how many fits does forward selection need for its first 10 steps?
10. **(Proof)** (a) Prove that $\|\mathbf{b}\|_1$ is a norm on $\mathbb{R}^p$ and is convex. (b) Prove that $\mathbf{b} \mapsto \|\mathbf{b}\|_0$ is not convex on $\mathbb{R}^2$ and is not a norm. (c) Prove that the Lasso objective is convex. (d) Prove that if $\mathbb{X}^\top\mathbb{X}$ is invertible, the Lasso objective is strictly convex, and deduce that the Lasso solution is unique.
11. **(Computation)** For the orthonormal data of Exercise 7 and $\lambda = 2$, compute (a) the Lasso estimate; (b) the $\ell_0$ (hard-threshold) estimate; (c) (beyond the course) the ridge estimate, which minimises $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|^2$. Which of the three can set a coefficient exactly to zero?
12. **(Computation)** Two standardised covariates have $\mathbf{x}_1^\top\mathbf{x}_1 = \mathbf{x}_2^\top\mathbf{x}_2 = 1$, $\mathbf{x}_1^\top\mathbf{x}_2 = -0.4$, and $\mathbb{X}^\top\mathbf{Y} = (1.2, 0.3)$. (a) Compute the least squares estimate. (b) Compute the Lasso estimate for $\lambda = 0.5$ and check the optimality conditions. (c) Find the value of $\lambda$ at which the second coefficient becomes zero. (d) Compute the Lasso estimate for $\lambda = 2$. (e) Find $\lambda_{\max}$.
13. **(Computation)** Data: $X = (0.1, 0.2, 0.35, 0.5, 0.7, 0.85)$, $Y = (0.3, 0.5, 0.4, 0.8, 0.6, 0.9)$. (a) Compute the local average $\hat f_{n,h}(0.4)$ for $h = 0.12$ and $h = 0.25$. (b) Compute the leave-one-out cross-validation score $\mathrm{CV}(h)$ for $h = 0.16$ and $h = 0.45$ (use the convention $\hat f = 0$ for empty windows). Which bandwidth does cross-validation prefer?
14. **(Proof and computation)** (Adapted from Problem Set 9, Problem 1(g).) In the setting of Theorem 12.10, let $k = \lceil n^{2/3}\rceil$, the smallest integer at least $n^{2/3}$. (a) Prove that $1 \le k \le n$ and that the risk bound is at most $(4L^2 + \sigma^2)n^{-2/3}$, without any knowledge of $L$ or $\sigma^2$. (b) For $n = 1000$, $L = 1$, $\sigma = 0.1$, compare the bound at $k = \lceil n^{2/3}\rceil$ with the bound at the integer nearest to $k^{\ast}$.
15. **(Proof)** (Boundary bias.) In the setting of Problem Set 9, Problem 1, let $f(x) = x$. (a) Show that $\hat f_i$ is unbiased at every interior point $k \le i \le n - k$. (b) Show that at $i = 0$ the bias is $k/(2n)$. (c) For $n = 100$, $\sigma = 0.1$ and $k = 4$, compare the risks at $i = 0$ and at an interior point, and find the integer $k$ minimising the risk at $i = 0$.
16. **(Application)** (Adapted from Problem Set 9, Problem 2.) Twelve measurements on $[0, 1]$: $0.08, 0.21, 0.33, 0.38, 0.45, 0.47, 0.52, 0.56, 0.61, 0.71, 0.84, 0.93$. (a) Compute $\hat f(0.5)$ with $h = 0.1$ and with $h = 0.2$. (b) Prove that $\int_{-\infty}^{\infty}\hat f(x)\,dx = 1$ for any sample and any $h > 0$. (c) Why can $\int_0^1\hat f(x)\,dx$ be smaller than 1?
17. **(Proof and computation)** (Adapted from Problem Set 9, Problem 2, question 7.) (a) Show that with $h = n^{-1/3}$ the bound of Theorem 12.11 is at most $C n^{-2/3}$ with a constant $C$ depending only on $L$; give $C$. (b) For $f(x) = 6x(1 - x)$, $x = 0.5$ and $n = 1000$, compute $h^{\ast} = (nL)^{-1/3}$, the bound at $h^{\ast}$, and the bound at $h = n^{-1/3}$. (c) Compute the exact risk at both bandwidths. Which is better, and why does this not contradict the optimality of $h^{\ast}$?

### Solutions

> **Solution 12.1**
>
> (a) $p = 4$, with columns $\mathbf{1}$, $\mathbf{g}_1$, $\mathbf{g}_2$, $\mathbf{g}_3$. Each patient is in exactly one group, so $\mathbf{g}_1 + \mathbf{g}_2 + \mathbf{g}_3 = \mathbf{1}$, and $\mathbf{v} = (1, -1, -1, -1)$ is in the null space. The three group indicators have disjoint supports, so they are independent and the rank is 3; the null space has dimension $4 - 3 = 1$ and is spanned by $\mathbf{v}$.
>
> (b) By the rule of Section 12.2, $\mathbf{a}^\top\beta$ is identified exactly when $\mathbf{a}^\top\mathbf{v} = 0$. With $\beta = (\mu, \alpha_1, \alpha_2, \alpha_3)$: $\mu$ has $\mathbf{a} = (1, 0, 0, 0)$, $\mathbf{a}^\top\mathbf{v} = 1$: not identified. $\alpha_1$: $\mathbf{a}^\top\mathbf{v} = -1$: not identified. $\mu + \alpha_2$: $1 - 1 = 0$: identified (it is the mean of group 2). $\alpha_1 - \alpha_3$: $-1 + 1 = 0$: identified. $\alpha_1 + \alpha_2$: $-2$: not identified. $3\mu + \alpha_1 + \alpha_2 + \alpha_3$: $3 - 3 = 0$: identified (the sum of the three group means).
>
> (c) $n - k = 6 - 3 = 3$ degrees of freedom: one per group, since each group of two has one degree of freedom for its within-group variation.

> **Solution 12.2**
>
> (a) $\mathbb{X}\mathbf{b} = (b_1 + 2b_2)\mathbf{x}$, so the sum of squares depends only on $s = b_1 + 2b_2$ and is minimised by the least squares coefficient of $\mathbf{Y}$ on $\mathbf{x}$: $s = \mathbf{x}^\top\mathbf{Y}/\|\mathbf{x}\|^2 = (1 + 2 + 8)/6 = 11/6$. The solutions are the line $b_1 + 2b_2 = 11/6$; for example $(11/6, 0)$ and $(0, 11/12)$. The null space is spanned by $(2, -1)$.
>
> (b) $\hat{\mathbf{Y}} = \tfrac{11}{6}(1, 1, 2) = (11/6, 11/6, 11/3)$; residual $(1 - 11/6, 2 - 11/6, 4 - 11/3) = (-5/6, 1/6, 1/3)$, orthogonal to $\mathbf{x}$: $-5/6 + 1/6 + 2/3 = 0$. ✓ $\mathrm{RSS} = 25/36 + 1/36 + 4/36 = 5/6$. The rank is $k = 1$, so $\hat\sigma^2 = (5/6)/(3 - 1) = 5/12 \approx 0.417$.
>
> (c) The minimum-norm point of the line $b_1 + 2b_2 = 11/6$ is its foot of perpendicular from the origin, a multiple of the normal $(1, 2)$: $\mathbf{b} = t(1, 2)$ with $5t = 11/6$, so $\hat\beta^{\dagger} = (11/30, 11/15)$. Check: $(11/30, 22/30)\cdot(2, -1) = 22/30 - 22/30 = 0$. ✓ Its squared length is $121/900 + 484/900 = 605/900 \approx 0.672$, smaller than $(11/6)^2 \approx 3.36$ and $(11/12)^2 \approx 0.840$.

> **Solution 12.3**
>
> (a) For $\mathbf{u} \neq 0$, $\mathbf{u}^\top(A + \delta I_p)\mathbf{u} = \|\mathbb{X}\mathbf{u}\|^2 + \delta\|\mathbf{u}\|^2 > 0$, so $A + \delta I_p$ has no null vector and is invertible.
>
> (b) Write $A = \sum_j\lambda_j\mathbf{v}_j\mathbf{v}_j^\top$ as in Definition 12.1. Then $A + \delta I_p = \sum_j(\lambda_j + \delta)\mathbf{v}_j\mathbf{v}_j^\top$ (because $I_p = \sum_j\mathbf{v}_j\mathbf{v}_j^\top$), whose inverse is $\sum_j(\lambda_j + \delta)^{-1}\mathbf{v}_j\mathbf{v}_j^\top$. Hence $\hat\beta_\delta = \sum_j\frac{\mathbf{v}_j^\top\mathbb{X}^\top\mathbf{Y}}{\lambda_j + \delta}\mathbf{v}_j$. If $\lambda_j = 0$ then $\mathbb{X}\mathbf{v}_j = 0$ (same null space), so $\mathbf{v}_j^\top\mathbb{X}^\top\mathbf{Y} = (\mathbb{X}\mathbf{v}_j)^\top\mathbf{Y} = 0$ and the term vanishes for every $\delta$. The remaining terms have $\lambda_j > 0$ and converge to $\lambda_j^{-1}(\mathbf{v}_j^\top\mathbb{X}^\top\mathbf{Y})\mathbf{v}_j$. The limit is $A^{\dagger}\mathbb{X}^\top\mathbf{Y} = \hat\beta^{\dagger}$.
>
> (c) With $\delta = 0.01$, solving $(A + 0.01I_3)\mathbf{b} = (37, 10, 27)$ gives $\mathbf{b} \approx (4.6613, 0.3370, 4.3243)$, already close to $\hat\beta^{\dagger} = (4.6667, 0.3333, 4.3333)$; with $\delta = 10^{-4}$ the agreement is to about four decimals.

> **Solution 12.4**
>
> (a) If $\hat\beta$ and $\tilde\beta$ are two solutions, $\mathbb{X}\hat\beta = \mathbb{X}\tilde\beta = \hat{\mathbf{Y}}$ by Theorem 12.2, so $\mathbf{a}^\top\hat\beta = \mathbf{c}^\top\mathbb{X}\hat\beta = \mathbf{c}^\top\hat{\mathbf{Y}} = \mathbf{a}^\top\tilde\beta$. For the mean, $\hat{\mathbf{Y}} = P\mathbf{Y} = \mathbb{X}\beta + P\boldsymbol\varepsilon$, so $\mathbb{E}[\mathbf{c}^\top\hat{\mathbf{Y}}] = \mathbf{c}^\top\mathbb{X}\beta = \mathbf{a}^\top\beta$.
>
> (b) $\beta$ and $\beta + \mathbf{v}$ give the same distribution of $\mathbf{Y}$, but $\mathbf{a}^\top(\beta + \mathbf{v}) - \mathbf{a}^\top\beta = \mathbf{a}^\top\mathbf{v} \neq 0$. A quantity that takes different values on two parameters with the same distribution cannot be a function of the distribution, so it is not identified.
>
> (c) $\mathbf{a}^\top\hat\beta = \mathbf{c}^\top P\mathbf{Y}$ has variance $\sigma^2\|P\mathbf{c}\|^2 = \sigma^2\mathbf{c}^\top P\mathbf{c}$ (as $P$ is symmetric and idempotent), and $\mathbf{c}^\top P\mathbf{c} = \mathbf{c}^\top\mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{c} = \mathbf{a}^\top(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbf{a}$. For $\alpha_B - \alpha_A$ in Worked example 12.1 we may take $\mathbf{c} = (-\tfrac12, -\tfrac12, \tfrac13, \tfrac13, \tfrac13)$, the difference of the two group-mean weights: then $\mathbf{c}^\top\mathbb{X} = (0, -1, 1)$, $P\mathbf{c} = \mathbf{c}$ and $\|\mathbf{c}\|^2 = \tfrac14 + \tfrac14 + \tfrac19 + \tfrac19 + \tfrac19 = \tfrac56$. So the variance is $5\sigma^2/6$, the familiar $\sigma^2(\tfrac12 + \tfrac13)$ for a difference of two means of samples of sizes 2 and 3. The pseudo-inverse formula gives the same. Computing the eigen-decomposition of $\mathbb{X}^\top\mathbb{X}$ numerically (or checking the four Penrose conditions) gives $(\mathbb{X}^\top\mathbb{X})^{\dagger} = \frac{1}{54}\begin{bmatrix} 5 & 4 & 1\\ 4 & 14 & -10\\ 1 & -10 & 11\end{bmatrix}$, and for $\mathbf{a} = (0, -1, 1)$, $\mathbf{a}^\top(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbf{a} = \frac{1}{54}\big(14 - 2(-10) + 11\big) = \frac{45}{54} = \frac56$. ✓

> **Solution 12.5**
>
> (a) By Theorem 12.4, $\mathbb{E}\|\mathbf{Y} - \hat{\mathbf{Y}}\|^2 = (n - k)\sigma^2 = 43\sigma^2$, so the estimator has mean $43\sigma^2/40 = 1.075\sigma^2$.
>
> (b) It overestimates by 7.5%. Tests and intervals built on it would be slightly conservative, and the $t$ and $F$ distributions would be used with the wrong degrees of freedom.
>
> (c) Then $n - p = -10$: the formula divides by a negative number. With rank 50 $= n$ the residual is identically zero (Exercise 6), so no estimate of $\sigma^2$ is available from the residuals at all.

> **Solution 12.6**
>
> (a) $\mathrm{col}(\mathbb{X})$ is a subspace of $\mathbb{R}^n$ of dimension $n$, hence all of $\mathbb{R}^n$. The projection onto $\mathbb{R}^n$ is the identity, so $\hat{\mathbf{Y}} = P\mathbf{Y} = \mathbf{Y}$.
>
> (b) The residual is zero, so $R^2 = 1$ (provided the $Y_i$ are not all equal).
>
> (c) The conclusion of (a) holds for *every* $\mathbf{Y}$, including responses that are pure noise unrelated to the covariates, so a perfect $R^2$ is guaranteed in advance and carries no information. The residual degrees of freedom are $n - k = 0$; the residual vector is identically zero whatever $\sigma^2$ is, so its distribution does not depend on $\sigma^2$ and cannot be used to estimate it.

> **Solution 12.7**
>
> (a) $\hat\sigma^2 = 9/(12 - 3) = 1$. With $z_j^2 = 6.25, 2.25, 0.36$ (total $8.86$) and $\mathrm{RSS}(S) = 9 + \sum_{j \notin S}z_j^2$: $\emptyset$: $17.86$; $\{1\}$: $11.61$; $\{2\}$: $15.61$; $\{3\}$: $17.50$; $\{1, 2\}$: $9.36$; $\{1, 3\}$: $11.25$; $\{2, 3\}$: $15.25$; $\{1, 2, 3\}$: $9$.
>
> (b) $C_p$ ($\lambda = 2$) adds $2|S|$: $17.86$, $13.61$, $17.61$, $19.50$, $13.36$, $15.25$, $19.25$, $15$. The minimum, $13.36$, is at $\{1, 2\}$. BIC ($\lambda = \log 12 \approx 2.4849$) adds $2.4849|S|$: $\{1\}$ scores $14.0949$, $\{1, 2\}$ scores $9.36 + 4.9698 = 14.3298$, $\emptyset$ scores $17.86$, the full model $9 + 7.4547 = 16.4547$, and the others are larger than $14.0949$ (for instance $\{1, 3\}$: $16.2198$). BIC selects $\{1\}$.
>
> (c) Hard thresholding keeps $j$ when $z_j^2 > \lambda$. For $\lambda = 2$: $6.25$ and $2.25$ pass, $0.36$ fails: $\{1, 2\}$. ✓ For $\lambda = 2.4849$: only $6.25$ passes: $\{1\}$. ✓

> **Solution 12.8**
>
> (a) By Theorem 12.4 with $k = p$, $\mathbb{E}[\hat\sigma^2] = \sigma^2$, so $\mathbb{E}\big[\mathrm{RSS}(S) + 2\hat\sigma^2|S|\big] = \mathbb{E}[\mathrm{RSS}(S)] + 2\sigma^2|S|$, which by Theorem 12.5 (with $d_S = |S|$) equals the prediction error. Only linearity of expectation is used; no independence between $\hat\sigma^2$ and $\mathrm{RSS}(S)$ is needed.
>
> (b) For an orthonormal design $z_j \sim \mathcal{N}(\beta_j, \sigma^2)$, so if $\beta_j = 0$, $z_j/\sigma = Z$ is standard Gaussian. $C_p$ keeps $j$ when $z_j^2 > 2\sigma^2$, i.e. $|Z| > \sqrt2 \approx 1.414$, with probability $2(1 - \Phi(1.414)) \approx 0.157$. BIC keeps it when $|Z| > \sqrt{\log 100} \approx 2.146$, with probability $\approx 0.032$. With 1000 irrelevant variables, $C_p$ would let in about 157 of them and BIC about 32: neither is designed for $p$ much larger than $n$.

> **Solution 12.9**
>
> (a) $2^{30} = 1{,}073{,}741{,}824$ fits take about $1.07$ seconds. $2^{50} \approx 1.126 \times 10^{15}$ fits take about $1.126 \times 10^{6}$ seconds, roughly 13 days. Each additional variable doubles the time.
>
> (b) At step $m$ (starting from $m = 0$) there are $p - m$ candidate variables, each requiring one fit, so the full sequence needs $p + (p - 1) + \cdots + 1 = p(p + 1)/2$ fits: $1275$ for $p = 50$, against $2^{50}$ for the exhaustive search.
>
> (c) $100{,}000 + 99{,}999 + \cdots + 99{,}991 = 10 \times 100{,}000 - (0 + 1 + \cdots + 9) = 999{,}955$ fits, entirely feasible. The catch is that a greedy path need not pass through the best subset of each size.

> **Solution 12.10**
>
> (a) $\|\mathbf{b}\|_1 \ge 0$ with equality only for $\mathbf{b} = 0$; $\|c\mathbf{b}\|_1 = \sum|c||b_j| = |c|\,\|\mathbf{b}\|_1$; and $\|\mathbf{a} + \mathbf{b}\|_1 = \sum|a_j + b_j| \le \sum(|a_j| + |b_j|)$. So it is a norm. Any norm is convex: $\|(1 - \theta)\mathbf{a} + \theta\mathbf{b}\| \le \|(1 - \theta)\mathbf{a}\| + \|\theta\mathbf{b}\| = (1 - \theta)\|\mathbf{a}\| + \theta\|\mathbf{b}\|$ for $\theta \in [0, 1]$.
>
> (b) Take $\mathbf{a} = (1, 0)$, $\mathbf{b} = (0, 1)$, $\theta = \tfrac12$: $\|\tfrac12(1, 1)\|_0 = 2 > \tfrac12(1 + 1) = 1$, so convexity fails. Homogeneity fails too: $\|2\mathbf{a}\|_0 = 1 \neq 2\|\mathbf{a}\|_0$.
>
> (c) $\mathbf{b} \mapsto \mathbf{Y} - \mathbb{X}\mathbf{b}$ is affine and $\|\cdot\|^2$ is convex (its Hessian is $2I$), so the composition $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2$ is convex; directly, its Hessian is $2\mathbb{X}^\top\mathbb{X}$, positive semidefinite. Adding $\lambda\|\mathbf{b}\|_1$ with $\lambda > 0$ preserves convexity, since the defining inequality can be added term by term.
>
> (d) For $\mathbf{a} \neq \mathbf{b}$ and $\theta \in (0, 1)$, the quadratic $q(\mathbf{b}) = \|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2$ satisfies the identity $(1 - \theta)q(\mathbf{a}) + \theta q(\mathbf{b}) - q\big((1 - \theta)\mathbf{a} + \theta\mathbf{b}\big) = \theta(1 - \theta)\|\mathbb{X}(\mathbf{a} - \mathbf{b})\|^2$, which is strictly positive when $\mathbb{X}^\top\mathbb{X}$ is invertible (then $\mathbb{X}(\mathbf{a} - \mathbf{b}) \neq 0$). So the objective is strictly convex. If two different minimisers $\mathbf{a}$, $\mathbf{b}$ existed, with common minimum value $m$, their midpoint would have objective strictly less than $m$, a contradiction.

> **Solution 12.11**
>
> $\mathbf{z} = (2.5, -1.5, 0.6)$, $\lambda = 2$.
>
> (a) Soft thresholding at $\lambda/2 = 1$: $(1.5, -0.5, 0)$.
>
> (b) Hard thresholding at $\sqrt2 \approx 1.414$: $|2.5|$ and $|-1.5|$ exceed it, $0.6$ does not: $(2.5, -1.5, 0)$.
>
> (c) With an orthonormal design the ridge objective is a constant plus $\sum_j\big[(z_j - b_j)^2 + \lambda b_j^2\big]$. Setting the derivative $-2(z_j - b_j) + 2\lambda b_j$ to zero gives $b_j = z_j/(1 + \lambda) = z_j/3$: $(0.8333, -0.5, 0.2)$.
>
> Only the $\ell_0$ and $\ell_1$ penalties produce exact zeros. Ridge shrinks every coefficient by the same factor and never sets one to zero unless $z_j = 0$: its penalty is smooth at 0, so a tiny nonzero coefficient costs almost nothing.

> **Solution 12.12**
>
> $G = \begin{bmatrix} 1 & -0.4\\ -0.4 & 1\end{bmatrix}$, $\det G = 0.84$, $G^{-1} = \frac{1}{0.84}\begin{bmatrix} 1 & 0.4\\ 0.4 & 1\end{bmatrix}$, $\mathbf{c} = (1.2, 0.3)$, $a = \lambda/2$.
>
> (a) $\hat\beta = \frac{1}{0.84}(1.2 + 0.12,\ 0.48 + 0.3) = (1.32/0.84,\ 0.78/0.84) = (11/7, 13/14) \approx (1.5714, 0.9286)$.
>
> (b) Guess both positive: $\mathbf{b} = G^{-1}(\mathbf{c} - a(1, 1)) = \frac{1}{0.84}\big(1.32 - 1.4a,\ 0.78 - 1.4a\big)$. With $a = 0.25$: $\mathbf{b} = (0.97/0.84, 0.43/0.84) = (97/84, 43/84) \approx (1.1548, 0.5119)$, both positive. ✓ Check: $G\mathbf{b} = (1.1548 - 0.2048,\ -0.4619 + 0.5119) = (0.95, 0.05)$, so $\mathbf{c} - G\mathbf{b} = (0.25, 0.25) = a(1, 1)$. ✓
>
> (c) $b_2 = 0$ when $1.4a = 0.78$, $a = 39/70$, so $\lambda = 39/35 \approx 1.1143$. There $b_1 = 0.54/0.84 = 9/14 \approx 0.6429$.
>
> (d) For $\lambda > 39/35$ try $b_2 = 0$, $b_1 > 0$: $c_1 - b_1 = a$ gives $b_1 = 1.2 - a$, and we need $|c_2 - (-0.4)b_1| = |0.3 + 0.4(1.2 - a)| = |0.78 - 0.4a| \le a$, true for $a \ge 39/70$. With $\lambda = 2$, $a = 1$: $\mathbf{b} = (0.2, 0)$, and $|0.78 - 0.4| = 0.38 \le 1$. ✓
>
> (e) $\lambda_{\max} = 2\max(1.2, 0.3) = 2.4$, where $b_1 = 1.2 - 1.2 = 0$.

> **Solution 12.13**
>
> (a) At $x = 0.4$ the distances are $0.3, 0.2, 0.05, 0.1, 0.3, 0.45$. With $h = 0.12$ the window holds $X = 0.35$ and $0.5$: $\hat f(0.4) = (0.4 + 0.8)/2 = 0.6$. With $h = 0.25$ it also holds $0.2$: $\hat f(0.4) = (0.5 + 0.4 + 0.8)/3 \approx 0.5667$.
>
> (b) *$h = 0.16$.* Leaving out each point in turn, the points within $0.16$ of $X_i$ among the others are: for $0.1$: $\{0.2\}$, prediction $0.5$; for $0.2$: $\{0.1, 0.35\}$, prediction $0.35$; for $0.35$: $\{0.2, 0.5\}$, $0.65$; for $0.5$: $\{0.35\}$, $0.4$; for $0.7$: $\{0.85\}$, $0.9$; for $0.85$: $\{0.7\}$, $0.6$. Squared errors: $0.04, 0.0225, 0.0625, 0.16, 0.09, 0.09$, mean $0.4650/6 = 0.0775$.
>
> *$h = 0.45$.* For $0.1$: $\{0.2, 0.35, 0.5\}$, prediction $(0.5 + 0.4 + 0.8)/3 \approx 0.5667$; for $0.2$: $\{0.1, 0.35, 0.5\}$, $0.5$; for $0.35$: $\{0.1, 0.2, 0.5, 0.7\}$, $0.55$; for $0.5$: $\{0.1, 0.2, 0.35, 0.7, 0.85\}$, $0.54$; for $0.7$: $\{0.35, 0.5, 0.85\}$, $0.7$; for $0.85$: $\{0.5, 0.7\}$, $0.7$. Squared errors: $0.0711, 0, 0.0225, 0.0676, 0.01, 0.04$, mean $\approx 0.2112/6 = 0.0352$.
>
> Cross-validation prefers $h = 0.45$: with only six noisy points, the narrow window's predictions rest on one or two neighbours and are too variable.

> **Solution 12.14**
>
> (a) $n^{2/3} \ge 1$ gives $k \ge 1$, and $n^{2/3} \le n$ with $n$ an integer gives $k = \lceil n^{2/3}\rceil \le n$. Also $k < n^{2/3} + 1 \le 2n^{2/3}$. Hence $L^2k^2/n^2 \le 4L^2n^{4/3}/n^2 = 4L^2n^{-2/3}$ and $\sigma^2/k \le \sigma^2/n^{2/3}$, so the bound of Theorem 12.10 is at most $(4L^2 + \sigma^2)n^{-2/3}$. The choice of $k$ used only $n$.
>
> (b) $n^{2/3} = 100$, so $k = 100$ and the bound is $10^4/10^6 + 0.01/100 = 0.0101$. The optimal $k^{\ast} = (0.01 \times 10^6/2)^{1/3} = 5000^{1/3} \approx 17.10$; at $k = 17$ the bound is $289/10^6 + 0.01/17 \approx 0.000877$. Same rate, but ignorance of the constants costs a factor of about 11.5 here: $k = n^{2/3}$ is far too wide when $\sigma$ is small relative to $L$.

> **Solution 12.15**
>
> (a) For an interior $i$, $\mathbb{E}[\hat f_i] = \frac{1}{2k + 1}\sum_{d=-k}^{k}\frac{i + d}{n} = \frac{i}{n} + \frac{1}{(2k + 1)n}\sum_{d=-k}^{k}d = \frac in = f(x_i)$, since the symmetric sum of $d$ is 0.
>
> (b) At $i = 0$ the window is $\{0, \ldots, k\}$, of size $k + 1$, so $\mathbb{E}[\hat f_0] = \frac{1}{k + 1}\sum_{j=0}^{k}\frac jn = \frac{1}{(k + 1)n}\cdot\frac{k(k + 1)}{2} = \frac{k}{2n}$, while $f(0) = 0$. The bias is $k/(2n)$: of order $k/n$, the worst case of Theorem 12.10, because the window lies on one side.
>
> (c) At $i = 0$: $(4/200)^2 + 0.01/5 = 0.0004 + 0.002 = 0.0024$. In the interior: $0 + 0.01/9 \approx 0.00111$. The boundary risk is more than twice as large. Minimising $k^2/(4n^2) + \sigma^2/(k + 1)$ over integers gives $k = 5$, with risk $25/40000 + 0.01/6 \approx 0.002292$ (compare $k = 4$: $0.0024$; $k = 6$: $0.0009 + 0.001429 = 0.002329$).

> **Solution 12.16**
>
> (a) $h = 0.1$: the window $[0.4, 0.6]$ contains $0.45, 0.47, 0.52, 0.56$ (the values $0.38$ and $0.61$ are just outside), so $\hat f(0.5) = 4/(2 \times 12 \times 0.1) = 4/2.4 \approx 1.667$. $h = 0.2$: the window $[0.3, 0.7]$ contains $0.33, 0.38, 0.45, 0.47, 0.52, 0.56, 0.61$, seven values, so $\hat f(0.5) = 7/4.8 \approx 1.458$.
>
> (b) $\int\mathbb{1}\{|X_i - x| \le h\}\,dx$ is the length of the interval $[X_i - h, X_i + h]$, namely $2h$. So $\int\hat f = \frac{1}{2nh}\sum_{i=1}^{n}2h = 1$.
>
> (c) An observation within $h$ of 0 or 1 has part of its interval outside $[0, 1]$, and that part of its mass is lost from $\int_0^1\hat f$. For this sample with $h = 0.1$, the value $0.08$ loses a length $0.02$ of its interval below 0, and $0.93$ loses a length $0.03$ above 1, so $\int_0^1\hat f = 1 - \frac{0.02 + 0.03}{0.2 \times 12} = 1 - \frac{0.05}{2.4} \approx 0.9792$. This is the density version of the boundary bias of Exercise 15.

> **Solution 12.17**
>
> (a) With $h = n^{-1/3}$: $\frac{L^2h^2}{4} = \frac{L^2}{4}n^{-2/3}$ and $\frac{L}{2nh} = \frac{L}{2}n^{-1}n^{1/3} = \frac L2n^{-2/3}$. So the bound is $C n^{-2/3}$ with $C = \frac{L^2}{4} + \frac{L}{2}$. (We need $x \in (h, 1 - h)$, which holds for $n$ large enough at any fixed interior $x$.)
>
> (b) $L = 6$: $h^{\ast} = 6000^{-1/3} \approx 0.0550$, with bound $\frac34 6^{4/3}\,1000^{-2/3} \approx 0.75 \times 10.903 \times 0.01 \approx 0.0818$. With $h = 0.1$: $C = 9 + 3 = 12$, bound $0.12$.
>
> (c) Exactly, $b = -2h^2$ and $\sigma^2 = p_h(1 - p_h)/(4nh^2)$ with $p_h = 3h - 4h^3$ at $x = 0.5$. At $h = 0.1$: $p_h = 0.296$, $\sigma^2 = 0.208384/40 = 0.0052096$, risk $0.0004 + 0.0052096 \approx 0.00561$. At $h \approx 0.0550$: $p_h \approx 0.1644$, bias $\approx -0.00606$, $\sigma^2 \approx 0.01134$, risk $\approx 0.01138$. The "uninformed" $h = 0.1$ is twice as good. No contradiction: $h^{\ast}$ minimises the *bound*, which is tuned to the worst density with $L = 6$; for this smooth, symmetric density near its peak the bias is far smaller than the bound, and a wider window pays off.

## 12.10 Summary

When the design is rank deficient, the regression coefficients are not identified: adding any null-space vector to $\beta$ leaves the distribution of the data unchanged. What remains identified is the mean vector $\mathbb{X}\beta$, estimated by the projection $\hat{\mathbf{Y}} = P\mathbf{Y} = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{Y}$, which is the same for every least squares solution; the pseudo-inverse picks out the shortest solution, a convention rather than a discovery. The residual sum of squares has $n - k$ degrees of freedom, with $k$ the rank, and dividing by $n - k$ gives an unbiased estimator of $\sigma^2$. When $p \ge n$ and the rank is $n$, the fit interpolates and the residuals carry no information.

High-dimensional regression needs an extra assumption, sparsity. Subset selection chooses the support by penalising the size of the model, $\mathrm{RSS}(S) + \lambda|S|$, with $\lambda = 2\hat\sigma^2$ ($C_p$, AIC) or $\hat\sigma^2\log n$ (BIC); the factor 2 is exactly the optimism of the training error. This equals an $\ell_0$-penalised least squares problem, which is nonconvex and needs $2^p$ fits in general. The Lasso replaces $\|\mathbf{b}\|_0$ by $\|\mathbf{b}\|_1$, making the problem convex while still producing exact zeros: for orthonormal designs it soft-thresholds the least squares coefficients at $\lambda/2$, where $\ell_0$ hard-thresholds at $\sqrt\lambda$. Choosing $\lambda$ is hard; theory and cross-validation guide it.

Without a parametric form, the regression function can be estimated by local averages over a window of half-width $h$, and a density by the fraction of observations in a window divided by its length. In both cases the bias grows with the window (order $h$ for Lipschitz functions) and the variance shrinks with it (order $1/(nh)$). Balancing the two gives $h \propto n^{-1/3}$ and a risk of order $n^{-2/3}$, slower than the parametric $1/n$. Too small a window overfits, too large a window underfits, and when the smoothness is unknown cross-validation chooses the window from the data.

- Rank $k < p$: $\beta$ not identified; $\mathbb{X}\beta$ and $\mathbf{a}^\top\beta$ with $\mathbf{a} \in \mathrm{col}(\mathbb{X}^\top)$ are.
- $\hat{\mathbf{Y}} = \mathbb{X}(\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{Y}$; $\hat\beta^{\dagger} = (\mathbb{X}^\top\mathbb{X})^{\dagger}\mathbb{X}^\top\mathbf{Y}$ is the minimum-norm solution.
- $\|\mathbf{Y} - \hat{\mathbf{Y}}\|^2/\sigma^2 \sim \chi^2_{n-k}$, independent of $\hat{\mathbf{Y}}$; $\hat\sigma^2 = \|\mathbf{Y} - \hat{\mathbf{Y}}\|^2/(n - k)$.
- Subset selection: minimise $\mathrm{RSS}(S) + \lambda|S|$, i.e. $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|_0$; $C_p$/AIC: $\lambda = 2\hat\sigma^2$; BIC: $\lambda = \hat\sigma^2\log n$.
- Training error is optimistic by $2\sigma^2|S|$ on average (Theorem 12.5).
- Lasso: minimise $\|\mathbf{Y} - \mathbb{X}\mathbf{b}\|^2 + \lambda\|\mathbf{b}\|_1$; optimality: $2\mathbf{x}_j^\top\mathbf{r} = \lambda\,\mathrm{sign}(\hat b_j)$ or $|2\mathbf{x}_j^\top\mathbf{r}| \le \lambda$; $\lambda_{\max} = 2\max_j|\mathbf{x}_j^\top\mathbf{Y}|$.
- Orthonormal design: hard threshold $z_j\mathbb{1}\{|z_j| > \sqrt\lambda\}$; soft threshold $\mathrm{sign}(z_j)(|z_j| - \lambda/2)_+$.
- Local average: bias $\le Lh$, variance $\sigma^2/N_x$; fixed design with $k$ neighbours: risk $\le L^2k^2/n^2 + \sigma^2/k$, best $k \propto n^{2/3}$, risk $\propto n^{-2/3}$.
- Density window estimator: $|b| \le Lh/2$, variance $\le L/(2nh)$, $h^{\ast} = (nL)^{-1/3}$, risk $\le \frac34L^{4/3}n^{-2/3}$.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet, [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture notes, "Chapter 7: Regression", slides 24 to 26 (linear regression and lack of identifiability: non-full-rank design, $p > n$, prediction still identified, pseudo-inverse formula for $\hat{\mathbf{Y}}$, the $\chi^2_{n-k}$ law and independence, the unbiased variance estimator with $n - k$). Primary for Sections 12.2 and 12.3.
- Lecture notes, "Chapter 7: Regression", slides 27 to 31 (linear regression in high dimension: overfitting when $p > n$, reduction of the dimension, sparsity, the subset estimator $\hat\beta_S$, the penalised criterion with $\lambda|S|$, Mallows' $C_p$/AIC and BIC, the $\ell_0$ formulation and its computational hardness, the Lasso as convex relaxation, the choice of $\lambda$ and support recovery). Primary for Sections 12.4 and 12.5.
- Lecture notes, "Chapter 7: Regression", slides 33 to 43 (nonparametric regression: conditional mean, parametric alternatives, smoothness and local averages, window and the estimator $\hat f_{n,h}$, the illustration at $x = 0.6$ with $h = 0.1$, overfitting and underfitting, the examples with $n = 100$, $f(x) = x(1 - x)$ and $h = 0.005, 1, 0.2$, and the choice of $h$ by smoothness or cross-validation). Primary for Sections 12.6 and 12.7.
- Lecture video transcript, least squares in matrix form: non-uniqueness of the least squares solution along null-space directions, rank at most $\min(n, p)$, the count of equations and unknowns, and the genomics example with $n$ about 100 and $p$ about 100,000. Used in Sections 12.1 and 12.2.
- Lecture video transcript, principal component analysis: the remark on relaxing a non-convex sparsity constraint to a convex one as in linear regression. Used in Section 12.5.
- Problem Set 9, Problem 1 (nonparametric regression with fixed design) and Problem 2 (nonparametric estimation of a density). Theorems 12.10 and 12.11 follow their structure; Exercises 14, 16 and 17 are adapted from them; all solutions and numerical examples are the author's.
- Cross-references within this book: Chapter 3 (identifiability, Definition 3.2; bias-variance decomposition, Theorem 3.2), Chapter 9 (Cochran's theorem, Theorem 9.5; pooled variance), Chapter 11 (least squares, projection, Theorems 11.5, 11.6, 11.10 and 11.11), Chapter 14 (principal component analysis), Chapters 15 and 16 (generalised linear models).

Supplementary (beyond the course, marked in the text): all datasets and worked examples; the spectral definition of the pseudo-inverse and the minimum-norm property (Theorem 12.3); the rule for identified linear combinations; the derivation of the factor 2 in $C_p$ (Theorem 12.5); the orthonormal-design thresholding rules (Theorem 12.7); the Lasso optimality conditions and their proof (Theorem 12.8); the constrained form and the corner geometry; forward selection, ridge regression and the ridge limit (Exercises 3, 9, 11); the leave-one-out cross-validation formula; the exact bias computations and the $n^{-4/5}$ remark. External references: B. K. Natarajan, "Sparse approximate solutions to linear systems", SIAM Journal on Computing 24 (1995); R. Tibshirani, "Regression shrinkage and selection via the lasso", Journal of the Royal Statistical Society B 58 (1996); P. J. Bickel, Y. Ritov and A. B. Tsybakov, "Simultaneous analysis of Lasso and Dantzig selector", Annals of Statistics 37 (2009).
