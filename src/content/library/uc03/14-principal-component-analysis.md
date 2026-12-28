## 14.1 A cloud of points you cannot draw

A hospital records forty measurements for each of its patients: blood pressure, cholesterol, a dozen blood counts, body mass, the answers to a symptom questionnaire. A publisher turns every page of a book into a vector of word counts, one coordinate for each word of the dictionary. A genetics laboratory measures hundreds of thousands of markers for each person in a study. In each case the data are $n$ points in $\mathbb{R}^d$, and $d$ is far too large to look at.

Until now every chapter of this book has had a response variable. In regression (Chapters 11 and 12) we observed pairs $(Y_i, \mathbf{X}_i)$ and asked how $Y$ depends on $\mathbf{X}$. The two lectures on principal component analysis (Lectures 19 and 20 of 18.650) drop the $Y$'s. Rigollet opens by saying that we are now given essentially only the $\mathbf{X}$'s, a situation sometimes called *unsupervised learning*, and that the task is to make sense of the data: to understand, represent and visualise them. The patients example is his: if a picture of the patient cloud showed two well-separated groups, we might suspect two diseases, or two groups that respond differently to a drug.

With $d = 2$ or $d = 3$ we would simply draw the points. The lecture insists that the problem starts at $d \ge 4$, where no picture is possible. The natural question, as the course notes phrase it, is whether we can project the cloud onto a linear subspace of dimension $d' < d$ "by keeping as much information as possible".

What could "information" mean here? The lecture gives a simple answer by thinking about what can go wrong. Imagine a few points in space and a projection onto a plane. If the plane is badly oriented, several points may land on top of each other, and their differences are lost. If it is well oriented, the projected points stay far apart. So a good projection is one in which the projected points remain *spread out*. Spread can be measured in many ways (the lecture mentions sums of pairwise distances), but the most convenient measure is the variance. Principal component analysis (PCA) looks for the directions in which the cloud has the largest variance and discards the directions in which it has little.

This chapter builds PCA in the order of the course, which combines three ingredients. *Statistics* says that spread is measured by variance, so we need covariance matrices and their sample versions (Sections 14.2 to 14.4). *Optimisation* says that we must maximise a variance over all directions, a problem that looks hard because it is not convex. *Linear algebra*, through the spectral theorem, solves that problem exactly: the best directions are eigenvectors (Sections 14.5 and 14.6). Sections 14.7 and 14.8 assemble the algorithm and discuss how many directions to keep; Section 14.9 asks what PCA estimates when the data are random, and Section 14.10 connects PCA with regression and the singular value decomposition.

## 14.2 Mean vectors and covariance matrices

### Random vectors and their means

Let $\mathbf{X} = (X^1, \ldots, X^d)^\top$ be a random vector in $\mathbb{R}^d$. The course uses a convention that we keep throughout the chapter: **superscripts index coordinates** (variables), **subscripts index observations**. So $X^j$ is the $j$-th coordinate of $\mathbf{X}$, while $\mathbf{X}_1, \ldots, \mathbf{X}_n$ will be $n$ independent copies of $\mathbf{X}$, and $X_i^j$ is the $j$-th variable of observation $i$. The superscript $j$ is not a power; when we need a square we write $(X^j)^2$.

Everything in this chapter is about variances and covariances, so we need second moments. Following the notes we assume $\mathbb{E}\|\mathbf{X}\|^2 < \infty$, where $\|\mathbf{x}\| = \sqrt{\mathbf{x}^\top\mathbf{x}}$ is the Euclidean length. Since $\|\mathbf{X}\|^2 = \sum_j (X^j)^2$, this says exactly that every coordinate has a finite second moment.

The **mean** of $\mathbf{X}$ is the vector of coordinate means,

$$
\boldsymbol{\mu} = \mathbb{E}[\mathbf{X}] = \big(\mathbb{E}[X^1], \ldots, \mathbb{E}[X^d]\big)^\top \in \mathbb{R}^d .
$$

The expectation of a random matrix is also taken entry by entry. Because expectation is linear, this entrywise rule gives $\mathbb{E}[A\mathbf{X} + \mathbf{b}] = A\,\mathbb{E}[\mathbf{X}] + \mathbf{b}$ and $\mathbb{E}[A M B] = A\,\mathbb{E}[M]\,B$ for deterministic matrices $A$, $B$, vector $\mathbf{b}$ and a random matrix $M$ of compatible sizes: each entry of $AMB$ is a fixed linear combination of the entries of $M$.

### The covariance matrix

The mean says where the cloud is centred. To know how it spreads we need the covariance of every pair of coordinates.

> **Definition 14.1 (covariance matrix)**
>
> The covariance matrix of $\mathbf{X}$ is the $d \times d$ matrix $\Sigma = (\sigma_{jk})_{j,k = 1, \ldots, d}$ with entries $\sigma_{jk} = \mathrm{cov}(X^j, X^k) = \mathbb{E}[X^jX^k] - \mathbb{E}[X^j]\,\mathbb{E}[X^k]$.

The diagonal entries are variances, $\sigma_{jj} = \mathrm{Var}(X^j)$. Because $\mathrm{cov}(X^j, X^k) = \mathrm{cov}(X^k, X^j)$, the matrix is **symmetric**: $\Sigma^\top = \Sigma$. For $d = 1$ it is the $1 \times 1$ matrix $(\mathrm{Var}(X))$, and Chapter 6 already met a covariance matrix in disguise: the Fisher information is the covariance matrix of the score vector.

Rigollet stresses a practical point: rather than building $\Sigma$ entry by entry, we can build it from vectors in one stroke. The key object is the **outer product** $\mathbf{x}\mathbf{x}^\top$ of a column vector with itself. It is a $d \times d$ matrix whose $(j, k)$ entry is $x^jx^k$. For $d = 3$,

$$
\mathbf{x}\mathbf{x}^\top = \begin{bmatrix} x^1\\ x^2\\ x^3\end{bmatrix}\begin{bmatrix} x^1 & x^2 & x^3\end{bmatrix} = \begin{bmatrix} x^1x^1 & x^1x^2 & x^1x^3\\ x^2x^1 & x^2x^2 & x^2x^3\\ x^3x^1 & x^3x^2 & x^3x^3\end{bmatrix} .
$$

Every outer product $\mathbf{x}\mathbf{x}^\top$ has rank at most one (each column is a multiple of $\mathbf{x}$). Compare with the **inner product** $\mathbf{x}^\top\mathbf{x} = \|\mathbf{x}\|^2$, which is a single number. The order of the factors matters.

> **Theorem 14.1 (two formulas for the covariance matrix)**
>
> If $\mathbb{E}\|\mathbf{X}\|^2 < \infty$ and $\boldsymbol\mu = \mathbb{E}[\mathbf{X}]$, then $\Sigma = \mathbb{E}[\mathbf{X}\mathbf{X}^\top] - \boldsymbol\mu\boldsymbol\mu^\top = \mathbb{E}\big[(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^\top\big]$.

**Proof.** *First formula.* Compare $(j, k)$ entries. The $(j, k)$ entry of $\mathbf{X}\mathbf{X}^\top$ is $X^jX^k$, so the $(j, k)$ entry of $\mathbb{E}[\mathbf{X}\mathbf{X}^\top]$ is $\mathbb{E}[X^jX^k]$ (expectation is entrywise). The $(j, k)$ entry of $\boldsymbol\mu\boldsymbol\mu^\top$ is $\mu^j\mu^k = \mathbb{E}[X^j]\,\mathbb{E}[X^k]$. Their difference is $\mathrm{cov}(X^j, X^k) = \sigma_{jk}$ by Definition 14.1.

*Second formula.* Expand the product. Matrices do not commute, so keep the order of every factor:

$$
(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^\top = \mathbf{X}\mathbf{X}^\top - \mathbf{X}\boldsymbol\mu^\top - \boldsymbol\mu\mathbf{X}^\top + \boldsymbol\mu\boldsymbol\mu^\top .
$$

Now take expectations. Since $\boldsymbol\mu$ is deterministic, $\mathbb{E}[\mathbf{X}\boldsymbol\mu^\top] = \mathbb{E}[\mathbf{X}]\boldsymbol\mu^\top = \boldsymbol\mu\boldsymbol\mu^\top$ and $\mathbb{E}[\boldsymbol\mu\mathbf{X}^\top] = \boldsymbol\mu\boldsymbol\mu^\top$. The two cross terms are *different* random matrices (one is the transpose of the other), but they have the *same* expectation. Therefore

$$
\mathbb{E}\big[(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^\top\big] = \mathbb{E}[\mathbf{X}\mathbf{X}^\top] - \boldsymbol\mu\boldsymbol\mu^\top - \boldsymbol\mu\boldsymbol\mu^\top + \boldsymbol\mu\boldsymbol\mu^\top = \mathbb{E}[\mathbf{X}\mathbf{X}^\top] - \boldsymbol\mu\boldsymbol\mu^\top . \qquad ∎
$$

This is the matrix version of the two familiar formulas $\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}X)^2 = \mathbb{E}[(X - \mathbb{E}X)^2]$, and the proof is the same; the only new danger, non-commuting products, turns out to be harmless after taking expectations.

> **Worked example 14.1: two coin sums that share a coin**
>
> Beyond the course: let $B_1, B_2, B_3$ be independent Bernoulli$(1/2)$ variables (fair coins, 1 for heads) and set $X^1 = B_1 + B_2$, $X^2 = B_2 + B_3$. The two coordinates share the coin $B_2$, so we expect a positive covariance.
>
> *Mean.* $\mathbb{E}[X^1] = \mathbb{E}[X^2] = \tfrac12 + \tfrac12 = 1$, so $\boldsymbol\mu = (1, 1)$.
>
> *Second moments.* Using $B^2 = B$ for a 0/1 variable and independence, $\mathbb{E}[(X^1)^2] = \mathbb{E}[B_1] + 2\mathbb{E}[B_1]\mathbb{E}[B_2] + \mathbb{E}[B_2] = \tfrac12 + \tfrac12 + \tfrac12 = \tfrac32$, and likewise $\mathbb{E}[(X^2)^2] = \tfrac32$. For the cross moment, $\mathbb{E}[X^1X^2] = \mathbb{E}[B_1B_2] + \mathbb{E}[B_1B_3] + \mathbb{E}[B_2^2] + \mathbb{E}[B_2B_3] = \tfrac14 + \tfrac14 + \tfrac12 + \tfrac14 = \tfrac54$.
>
> *First formula.* $\mathbb{E}[\mathbf{X}\mathbf{X}^\top] = \begin{bmatrix} 3/2 & 5/4\\ 5/4 & 3/2\end{bmatrix}$ and $\boldsymbol\mu\boldsymbol\mu^\top = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$, so $\Sigma = \begin{bmatrix} 1/2 & 1/4\\ 1/4 & 1/2\end{bmatrix}$.
>
> *Second formula, as a check.* The vector $\mathbf{X}$ takes seven values. Listing the eight equally likely outcomes of $(B_1, B_2, B_3)$, the centred vector $\mathbf{X} - \boldsymbol\mu$ equals $(-1, -1)$, $(0, -1)$, $(-1, 0)$, $(0, 0)$ (twice), $(1, 0)$, $(0, 1)$ and $(1, 1)$, each with probability $1/8$. Averaging the products of coordinates: $\mathbb{E}[(X^1 - 1)^2] = (1 + 0 + 1 + 0 + 0 + 1 + 0 + 1)/8 = \tfrac12$ and $\mathbb{E}[(X^1 - 1)(X^2 - 1)] = (1 + 0 + 0 + 0 + 0 + 0 + 0 + 1)/8 = \tfrac14$. The same matrix.
>
> The covariance $\tfrac14$ is exactly $\mathrm{Var}(B_2)$, the variance of the shared coin: $\mathrm{cov}(B_1 + B_2, B_2 + B_3) = \mathrm{cov}(B_2, B_2)$ because all other pairs are independent.

### What a covariance matrix does to linear combinations

The entries of $\Sigma$ describe the coordinates, and coordinates belong to an arbitrary coordinate system. The real power of $\Sigma$ is that it gives the variance of *every* linear combination of the coordinates. The course states it on slide 5 of its PCA notes and asks for proofs in Problem Set 10.

> **Theorem 14.2 (covariance under linear maps)**
>
> Let $\mathbf{X} \in \mathbb{R}^d$ have mean $\boldsymbol\mu$ and covariance matrix $\Sigma$. Let $A$ be a deterministic $q \times d$ matrix and $\mathbf{b} \in \mathbb{R}^q$. Then $A\mathbf{X} + \mathbf{b}$ has mean $A\boldsymbol\mu + \mathbf{b}$ and covariance matrix $A\Sigma A^\top$. In particular, for $\mathbf{u}, \mathbf{w} \in \mathbb{R}^d$, we have $\mathrm{Var}(\mathbf{u}^\top\mathbf{X}) = \mathbf{u}^\top\Sigma\mathbf{u}$ and $\mathrm{cov}(\mathbf{u}^\top\mathbf{X}, \mathbf{w}^\top\mathbf{X}) = \mathbf{u}^\top\Sigma\mathbf{w}$.

**Proof.** The mean follows from linearity. For the covariance, use the second formula of Theorem 14.1 for the vector $\mathbf{Z} = A\mathbf{X} + \mathbf{b}$. Its centred version is $\mathbf{Z} - \mathbb{E}\mathbf{Z} = A(\mathbf{X} - \boldsymbol\mu)$: the shift $\mathbf{b}$ cancels. Using $(AM)^\top = M^\top A^\top$,

$$
\mathbb{E}\big[A(\mathbf{X} - \boldsymbol\mu)\big(A(\mathbf{X} - \boldsymbol\mu)\big)^\top\big] = \mathbb{E}\big[A(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^\top A^\top\big] = A\,\mathbb{E}\big[(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^\top\big]A^\top = A\Sigma A^\top ,
$$

where the middle step pulls the deterministic matrices $A$ and $A^\top$ out of the expectation. For the special cases, take $A$ to be the $2 \times d$ matrix with rows $\mathbf{u}^\top$ and $\mathbf{w}^\top$. Then $A\Sigma A^\top$ is $2 \times 2$ with entries $\mathbf{u}^\top\Sigma\mathbf{u}$, $\mathbf{u}^\top\Sigma\mathbf{w}$, $\mathbf{w}^\top\Sigma\mathbf{u}$, $\mathbf{w}^\top\Sigma\mathbf{w}$, and these are the variances and covariance of $\mathbf{u}^\top\mathbf{X}$ and $\mathbf{w}^\top\mathbf{X}$. ∎

The lecture proves $\mathrm{Var}(\mathbf{u}^\top\mathbf{X}) = \mathbf{u}^\top\Sigma\mathbf{u}$ directly as well, and the computation is instructive: $\mathbf{u}^\top\Sigma\mathbf{u} = \mathbf{u}^\top\mathbb{E}[\mathbf{X}\mathbf{X}^\top]\mathbf{u} - \mathbf{u}^\top\boldsymbol\mu\boldsymbol\mu^\top\mathbf{u} = \mathbb{E}[(\mathbf{u}^\top\mathbf{X})(\mathbf{X}^\top\mathbf{u})] - (\mathbf{u}^\top\boldsymbol\mu)(\boldsymbol\mu^\top\mathbf{u})$. Each bracket is a product of two equal numbers, because $\mathbf{X}^\top\mathbf{u} = \mathbf{u}^\top\mathbf{X}$, so the expression is $\mathbb{E}[(\mathbf{u}^\top\mathbf{X})^2] - (\mathbb{E}[\mathbf{u}^\top\mathbf{X}])^2 = \mathrm{Var}(\mathbf{u}^\top\mathbf{X})$.

Written out, $\mathbf{u}^\top\Sigma\mathbf{u} = \sum_{j,k} u_ju_k\sigma_{jk}$ is the familiar rule for the variance of a sum, $\mathrm{Var}(\sum_j u_jX^j) = \sum_j u_j^2\mathrm{Var}(X^j) + 2\sum_{j < k}u_ju_k\,\mathrm{cov}(X^j, X^k)$, packaged as a matrix product.

**Sanity check on Worked example 14.1.** With $\mathbf{u} = (1, 1)$: $\mathbf{u}^\top\Sigma\mathbf{u} = \tfrac12 + \tfrac12 + 2\cdot\tfrac14 = \tfrac32$. Directly, $X^1 + X^2 = B_1 + 2B_2 + B_3$ has variance $\tfrac14 + 4\cdot\tfrac14 + \tfrac14 = \tfrac32$. With $\mathbf{u} = (1, -1)$: $\tfrac12 + \tfrac12 - 2\cdot\tfrac14 = \tfrac12$, and directly $X^1 - X^2 = B_1 - B_3$ has variance $\tfrac14 + \tfrac14 = \tfrac12$.

### Why unit vectors: projections and directions

If $\|\mathbf{u}\| = 1$, the number $\mathbf{u}^\top\mathbf{x}$ has a geometric meaning: it is the (signed) coordinate of the orthogonal projection of $\mathbf{x}$ onto the line spanned by $\mathbf{u}$. The projection itself is the vector $(\mathbf{u}^\top\mathbf{x})\mathbf{u}$. The lecture puts it this way: if you rotate your axes so that $\mathbf{u}$ becomes the horizontal axis, $\mathbf{u}^\top\mathbf{x}$ is the new horizontal coordinate of $\mathbf{x}$. A unit vector is therefore called a **direction**, and

$$
\mathbf{u}^\top\Sigma\mathbf{u} = \mathrm{Var}(\mathbf{u}^\top\mathbf{X}) \quad (\|\mathbf{u}\| = 1)
$$

is *the variance of $\mathbf{X}$ in the direction $\mathbf{u}$*. If $\mathbf{u}$ is not a unit vector, $\mathbf{u}^\top\mathbf{x}$ is the projected coordinate multiplied by $\|\mathbf{u}\|$, and the variance is multiplied by $\|\mathbf{u}\|^2$: a change of unit, not of direction. In Worked example 14.1 the variance in the direction $(1, 1)/\sqrt2$ is $\tfrac32/2 = \tfrac34$ and in the direction $(1, -1)/\sqrt2$ it is $\tfrac12/2 = \tfrac14$. We will see in Section 14.6 that these are the largest and smallest possible values.

## 14.3 The sample covariance matrix

### Replacing expectations by averages

In statistics we never know the distribution of $\mathbf{X}$, so we cannot compute $\Sigma$. Rigollet calls the remedy "the age-old statistical trick": replace every expectation by an average. Let $\mathbf{X}_1, \ldots, \mathbf{X}_n$ be the observations.

> **Definition 14.2 (empirical mean and sample covariance matrix)**
>
> The empirical mean is $\bar{\mathbf{X}} = \frac1n\sum_{i=1}^n \mathbf{X}_i = (\bar X^1, \ldots, \bar X^d)^\top$. The sample (or empirical) covariance matrix is the $d \times d$ matrix $S = (s_{jk})$ whose entry $s_{jk}$ is the empirical covariance of the numbers $X_1^j, \ldots, X_n^j$ and $X_1^k, \ldots, X_n^k$, namely $s_{jk} = \frac1n\sum_{i=1}^n X_i^jX_i^k - \bar X^j\bar X^k = \frac1n\sum_{i=1}^n (X_i^j - \bar X^j)(X_i^k - \bar X^k)$.

The two expressions for $s_{jk}$ agree by the same scalar algebra that gives the two formulas for a sample variance; the matrix versions agree by the same argument as Theorem 14.1, with $\frac1n\sum_i$ in place of $\mathbb{E}$:

$$
S = \frac1n\sum_{i=1}^n \mathbf{X}_i\mathbf{X}_i^\top - \bar{\mathbf{X}}\bar{\mathbf{X}}^\top = \frac1n\sum_{i=1}^n (\mathbf{X}_i - \bar{\mathbf{X}})(\mathbf{X}_i - \bar{\mathbf{X}})^\top .
$$

(In the expansion of the second form, the cross terms average to $\frac1n\sum_i\mathbf{X}_i\bar{\mathbf{X}}^\top = \bar{\mathbf{X}}\bar{\mathbf{X}}^\top$ and $\bar{\mathbf{X}}\bar{\mathbf{X}}^\top$, exactly as before.)

> **Warning: $\frac1n$ or $\frac1{n-1}$?**
>
> The course divides by $n$, and so does this chapter. Many software packages divide by $n - 1$, which makes each entry unbiased for $\sigma_{jk}$ (the same correction as for the one-dimensional sample variance). The two matrices differ by the factor $n/(n - 1)$. That factor multiplies every eigenvalue by the same number and leaves every eigenvector unchanged, so the principal directions and the proportions of explained variance of PCA do not depend on the choice.

### The data matrix

Stack the observations as the rows of an $n \times d$ matrix, which the course writes with a double-struck $\mathbb{X}$ as in regression:

$$
\mathbb{X} = \begin{bmatrix} \mathbf{X}_1^\top\\ \vdots\\ \mathbf{X}_n^\top\end{bmatrix} = \begin{bmatrix} X_1^1 & \cdots & X_1^d\\ \vdots & & \vdots\\ X_n^1 & \cdots & X_n^d\end{bmatrix} .
$$

Rows are observations, columns are variables. Rigollet calls this "just some bookkeeping", but it pays off: means, covariances and projections become matrix products. Write $\mathbf{1} = (1, \ldots, 1)^\top \in \mathbb{R}^n$ for the all-ones vector and $I_n$ for the $n \times n$ identity.

> **Theorem 14.3 (mean and covariance in matrix form)**
>
> Let $H = I_n - \frac1n\mathbf{1}\mathbf{1}^\top$. Then $\bar{\mathbf{X}} = \frac1n\mathbb{X}^\top\mathbf{1}$ and $S = \frac1n\mathbb{X}^\top\mathbb{X} - \frac1{n^2}\mathbb{X}^\top\mathbf{1}\mathbf{1}^\top\mathbb{X} = \frac1n\mathbb{X}^\top H\,\mathbb{X}$.
>
> Moreover $H$ is symmetric and $H^2 = H$: it is the orthogonal projection of $\mathbb{R}^n$ onto the hyperplane of vectors with mean zero (the vectors orthogonal to $\mathbf{1}$). Consequently $S = \frac1n(H\mathbb{X})^\top(H\mathbb{X})$.

**Proof.** *The mean.* The columns of $\mathbb{X}^\top$ are $\mathbf{X}_1, \ldots, \mathbf{X}_n$. Multiplying a matrix by $\mathbf{1}$ adds up its columns, so $\mathbb{X}^\top\mathbf{1} = \sum_i\mathbf{X}_i$ and $\frac1n\mathbb{X}^\top\mathbf{1} = \bar{\mathbf{X}}$.

*The sum of outer products.* Which product of $\mathbb{X}$ with itself can give the $d \times d$ matrix $\sum_i\mathbf{X}_i\mathbf{X}_i^\top$? Sizes decide: $\mathbb{X}\mathbb{X}^\top$ is $n \times n$, while $\mathbb{X}^\top\mathbb{X}$ is $d \times d$. The lecture then verifies $\mathbb{X}^\top\mathbb{X} = \sum_i\mathbf{X}_i\mathbf{X}_i^\top$ by splitting $\mathbb{X}^\top$ into $n$ matrices $M_1, \ldots, M_n$, where $M_i$ has $\mathbf{X}_i$ in column $i$ and zeros elsewhere. Then $\mathbb{X}^\top\mathbb{X} = (\sum_i M_i)(\sum_j M_j)^\top = \sum_{i,j} M_iM_j^\top$. For $i \neq j$ the product $M_iM_j^\top$ is zero, because the only nonzero column of $M_i$ (column $i$) meets only the zero row $i$ of $M_j^\top$. For $i = j$, $M_iM_i^\top = \mathbf{X}_i\mathbf{X}_i^\top$. This is "columns times rows" multiplication: $\mathbb{X}^\top\mathbb{X}$ is the sum over $i$ of (column $i$ of $\mathbb{X}^\top$) times (row $i$ of $\mathbb{X}$).

*The formula for $S$.* Substitute both facts into $S = \frac1n\sum_i\mathbf{X}_i\mathbf{X}_i^\top - \bar{\mathbf{X}}\bar{\mathbf{X}}^\top$, using $(\mathbb{X}^\top\mathbf{1})^\top = \mathbf{1}^\top\mathbb{X}$:

$$
S = \frac1n\mathbb{X}^\top\mathbb{X} - \frac1{n^2}\mathbb{X}^\top\mathbf{1}\mathbf{1}^\top\mathbb{X} = \frac1n\mathbb{X}^\top\Big(I_n - \frac1n\mathbf{1}\mathbf{1}^\top\Big)\mathbb{X} = \frac1n\mathbb{X}^\top H\,\mathbb{X} .
$$

*$H$ is a projection.* Symmetry is clear since $(\mathbf{1}\mathbf{1}^\top)^\top = \mathbf{1}\mathbf{1}^\top$. For idempotence, expand and use $\mathbf{1}^\top\mathbf{1} = n$:

$$
H^2 = I_n - \frac2n\mathbf{1}\mathbf{1}^\top + \frac1{n^2}\mathbf{1}(\mathbf{1}^\top\mathbf{1})\mathbf{1}^\top = I_n - \frac2n\mathbf{1}\mathbf{1}^\top + \frac1n\mathbf{1}\mathbf{1}^\top = H .
$$

To see onto what it projects, apply $H$ to $\mathbf{v} \in \mathbb{R}^n$: $H\mathbf{v} = \mathbf{v} - \frac1n(\mathbf{1}^\top\mathbf{v})\mathbf{1} = \mathbf{v} - \bar v\,\mathbf{1}$, where $\bar v$ is the average of the entries of $\mathbf{v}$. So $H$ subtracts the average from every entry, and $H\mathbf{v}$ has average $\bar v - \bar v = 0$. Vectors with average zero are exactly the vectors orthogonal to $\mathbf{1}$ (since $\mathbf{1}^\top\mathbf{v} = n\bar v$). So $H$ leaves every vector of the hyperplane $\{\mathbf{v} : \mathbf{1}^\top\mathbf{v} = 0\}$ unchanged, and it sends $\mathbf{1}$, which spans the orthogonal complement of that hyperplane, to $H\mathbf{1} = \mathbf{1} - \mathbf{1} = 0$. Writing any $\mathbf{v}$ as $\bar v\,\mathbf{1} + (\mathbf{v} - \bar v\,\mathbf{1})$, a vector along $\mathbf{1}$ plus a vector orthogonal to it, $H$ keeps the second part and deletes the first: that is the orthogonal projection onto the hyperplane, the same kind of object as the matrix $P$ of Theorem 11.6.

*The last formula.* $\mathbb{X}^\top H\mathbb{X} = \mathbb{X}^\top H^\top H\mathbb{X} = (H\mathbb{X})^\top(H\mathbb{X})$, using $H = H^2 = H^\top H$. ∎

The matrix $H$ is often called the **centring matrix**. Applied to the data matrix, $H\mathbb{X}$ subtracts from each column its mean, so the rows of $H\mathbb{X}$ are the centred observations $(\mathbf{X}_i - \bar{\mathbf{X}})^\top$. The formula $S = \frac1n(H\mathbb{X})^\top(H\mathbb{X})$ says: centre the columns, then take all inner products between columns and divide by $n$. Entrywise this is the definition $s_{jk} = \frac1n\sum_i(X_i^j - \bar X^j)(X_i^k - \bar X^k)$ again.

> **Warning: a dimension slip in the slides**
>
> The PCA notes write $\mathbf{1} \in \mathbb{R}^d$ under the formula for $\bar{\mathbf{X}}$. It must be $\mathbb{R}^n$, as it is here: only an $n \times n$ matrix can sit between $\mathbb{X}^\top$ (which is $d \times n$) and $\mathbb{X}$ (which is $n \times d$). The lecturer makes the same slip on the board and corrects it with the help of the students ("everywhere I wrote $H_d$, that was actually $H_n$").

### The sample covariance matrix answers the same questions

Everything in Theorem 14.2 has an empirical twin, with the same proof.

> **Theorem 14.4 (sample covariance under linear maps)**
>
> Let $S$ be the sample covariance matrix of $\mathbf{X}_1, \ldots, \mathbf{X}_n \in \mathbb{R}^d$, let $B$ be a $q \times d$ matrix and $\mathbf{u} \in \mathbb{R}^d$. The sample covariance matrix of $B\mathbf{X}_1, \ldots, B\mathbf{X}_n$ is $BSB^\top$, and the sample variance of the numbers $\mathbf{u}^\top\mathbf{X}_1, \ldots, \mathbf{u}^\top\mathbf{X}_n$ is $\mathbf{u}^\top S\mathbf{u}$.

**Proof.** The empirical mean of the $B\mathbf{X}_i$ is $\frac1n\sum_iB\mathbf{X}_i = B\bar{\mathbf{X}}$, so their sample covariance matrix is $\frac1n\sum_i(B\mathbf{X}_i - B\bar{\mathbf{X}})(B\mathbf{X}_i - B\bar{\mathbf{X}})^\top = B\big[\frac1n\sum_i(\mathbf{X}_i - \bar{\mathbf{X}})(\mathbf{X}_i - \bar{\mathbf{X}})^\top\big]B^\top = BSB^\top$. Taking $B = \mathbf{u}^\top$ (a $1 \times d$ matrix) gives the second claim. ∎

So, in the words of slide 6 of the notes, $\mathbf{u}^\top S\mathbf{u}$ "measures how spread (i.e., diverse) the points are in direction $\mathbf{u}$".

> **Worked example 14.2: five observations of two variables**
>
> Beyond the course: five students take two short quizzes, each marked out of 20. Their marks are $\mathbf{X}_1 = (15, 10)$, $\mathbf{X}_2 = (3, 4)$, $\mathbf{X}_3 = (12, 1)$, $\mathbf{X}_4 = (14, 7)$, $\mathbf{X}_5 = (6, 3)$. So $n = 5$ and $d = 2$. We use this dataset for the rest of the chapter.
>
> *Mean.* $\bar{\mathbf{X}} = \frac15(15 + 3 + 12 + 14 + 6,\ 10 + 4 + 1 + 7 + 3) = \frac15(50, 25) = (10, 5)$.
>
> *Centred form.* The centred observations (the rows of $H\mathbb{X}$) are $(5, 5)$, $(-7, -1)$, $(2, -4)$, $(4, 2)$, $(-4, -2)$; each column sums to 0, as it must. Then $s_{11} = \frac15(25 + 49 + 4 + 16 + 16) = \frac{110}{5} = 22$, $s_{22} = \frac15(25 + 1 + 16 + 4 + 4) = \frac{50}{5} = 10$, and $s_{12} = \frac15(25 + 7 - 8 + 8 + 8) = \frac{40}{5} = 8$.
>
> *Raw form, as a check.* $\frac15\sum_i(X_i^1)^2 = \frac15(225 + 9 + 144 + 196 + 36) = 122$, minus $(\bar X^1)^2 = 100$ gives 22. $\frac15\sum_i(X_i^2)^2 = \frac15(100 + 16 + 1 + 49 + 9) = 35$, minus 25 gives 10. $\frac15\sum_iX_i^1X_i^2 = \frac15(150 + 12 + 12 + 98 + 18) = 58$, minus $10 \cdot 5 = 50$ gives 8. So $S = \begin{bmatrix} 22 & 8\\ 8 & 10\end{bmatrix}$.
>
> *The centring matrix.* Here $H = I_5 - \frac15\mathbf{1}\mathbf{1}^\top$ has $\frac45$ on the diagonal and $-\frac15$ everywhere else. Its first row applied to the first column of $\mathbb{X}$ gives $\frac45 \cdot 15 - \frac15(3 + 12 + 14 + 6) = 12 - 7 = 5$, the first centred mark.
>
> *A linear combination.* The total mark $X^1 + X^2$ has sample variance $(1, 1)S(1, 1)^\top = 22 + 2 \cdot 8 + 10 = 48$. Directly: the totals are 25, 7, 13, 21, 9 with mean 15, deviations 10, $-8$, $-2$, 6, $-6$, and $\frac15(100 + 64 + 4 + 36 + 36) = 48$. In the *direction* $\mathbf{u} = (1, 1)/\sqrt2$ the spread is $\mathbf{u}^\top S\mathbf{u} = 48/2 = 24$, larger than the spread 22 along the first axis and 10 along the second.

## 14.4 Covariance matrices are positive semi-definite

### The definition and the theorem

A variance is never negative. Since every $\mathbf{u}^\top\Sigma\mathbf{u}$ is a variance, the quadratic form of a covariance matrix is never negative. This property has a name.

> **Definition 14.3 (positive semi-definite)**
>
> A symmetric $d \times d$ matrix $A$ is positive semi-definite (PSD) if $\mathbf{u}^\top A\mathbf{u} \ge 0$ for every $\mathbf{u} \in \mathbb{R}^d$, and positive definite if $\mathbf{u}^\top A\mathbf{u} > 0$ for every $\mathbf{u} \neq 0$.

> **Theorem 14.5 (covariance matrices are PSD)**
>
> (a) $\Sigma$ and $S$ are symmetric and positive semi-definite.
>
> (b) If $\mathbf{u}^\top S\mathbf{u} = 0$ for some $\mathbf{u} \neq 0$, then all the points $\mathbf{X}_1, \ldots, \mathbf{X}_n$ lie in the affine hyperplane $\{\mathbf{x} : \mathbf{u}^\top\mathbf{x} = \mathbf{u}^\top\bar{\mathbf{X}}\}$, which is orthogonal to $\mathbf{u}$.
>
> (c) If $\mathbf{u}^\top\Sigma\mathbf{u} = 0$ for some $\mathbf{u} \neq 0$, then $\mathbf{X}$ lies almost surely in the affine hyperplane $\{\mathbf{x} : \mathbf{u}^\top\mathbf{x} = \mathbf{u}^\top\boldsymbol\mu\}$.
>
> (d) $\mathrm{rank}(S) \le \min(d, n - 1)$. In particular $S$ is singular (not invertible) whenever $n \le d$.

**Proof.** (a) Symmetry holds for $\Sigma$ because $\mathrm{cov}(X^j, X^k) = \mathrm{cov}(X^k, X^j)$, and for $S$ because the formula for $s_{jk}$ in Definition 14.2 is symmetric in $j$ and $k$. By Theorem 14.2, $\mathbf{u}^\top\Sigma\mathbf{u} = \mathrm{Var}(\mathbf{u}^\top\mathbf{X}) \ge 0$. For $S$ there are two short arguments. Statistically, $\mathbf{u}^\top S\mathbf{u}$ is a sample variance (Theorem 14.4), an average of squares. Algebraically, by Theorem 14.3,

$$
\mathbf{u}^\top S\mathbf{u} = \frac1n\mathbf{u}^\top(H\mathbb{X})^\top(H\mathbb{X})\mathbf{u} = \frac1n\|H\mathbb{X}\mathbf{u}\|^2 \ge 0 .
$$

(b) $\mathbf{u}^\top S\mathbf{u} = \frac1n\sum_i(\mathbf{u}^\top\mathbf{X}_i - \mathbf{u}^\top\bar{\mathbf{X}})^2$ is a sum of squares; it vanishes only if every term does, that is $\mathbf{u}^\top\mathbf{X}_i = \mathbf{u}^\top\bar{\mathbf{X}}$ for every $i$.

(c) A random variable with variance zero equals its mean with probability one (Chebyshev: $\mathbb{P}(|Z - \mathbb{E}Z| > \varepsilon) \le \mathrm{Var}(Z)/\varepsilon^2 = 0$ for every $\varepsilon > 0$; taking $\varepsilon = 1/m$ for $m = 1, 2, \ldots$ and a countable union, $\mathbb{P}(Z \neq \mathbb{E}Z) = 0$). Apply this to $Z = \mathbf{u}^\top\mathbf{X}$, whose mean is $\mathbf{u}^\top\boldsymbol\mu$.

(d) $S$ is $d \times d$, so its rank is at most $d$. Also $S = \frac1n(H\mathbb{X})^\top(H\mathbb{X})$ has the same rank as $H\mathbb{X}$ (as in Section 11.4, for any matrix $M$ we have $M^\top M\mathbf{v} = 0$ if and only if $M\mathbf{v} = 0$, so $M^\top M$ and $M$ have the same null space and hence the same rank), and $\mathrm{rank}(H\mathbb{X}) \le \mathrm{rank}(H) = n - 1$, because $H$ projects onto an $(n - 1)$-dimensional hyperplane. ∎

Part (b) is the lecture's first claim about why variance is the right thing to look at. A zero sample variance in the direction $\mathbf{u}$ means that, projected onto the line of $\mathbf{u}$, all points collide into one. In two dimensions that happens only if the points are perfectly aligned along a line perpendicular to $\mathbf{u}$. Rigollet remarks that this extreme case essentially never happens with real data, but it is the limit of something that does: a *small* $\mathbf{u}^\top S\mathbf{u}$ means the points nearly collide when projected onto $\mathbf{u}$, and a *large* one means they are well separated.

Part (d) matters for modern data. With $n = 1400$ people and $d = 500{,}000$ genes, the example of the next sections, $S$ has rank at most 1399 and at least 498,601 directions of exactly zero sample variance, whatever the truth $\Sigma$ may be. We return to this in Section 14.9.

> **Worked example 14.3: a cloud that is secretly flat**
>
> Take the three points $(1, 1)$, $(2, 3)$, $(3, 5)$. The mean is $(2, 3)$ and the centred points are $(-1, -2)$, $(0, 0)$, $(1, 2)$. So $s_{11} = \frac13(1 + 0 + 1) = \frac23$, $s_{12} = \frac13(2 + 0 + 2) = \frac43$, $s_{22} = \frac13(4 + 0 + 4) = \frac83$, so $S = \frac13\begin{bmatrix} 2 & 4\\ 4 & 8\end{bmatrix}$ and $\det S = \frac19(16 - 16) = 0$.
>
> For $\mathbf{u} = (2, -1)/\sqrt5$: $\mathbf{u}^\top S\mathbf{u} = \frac1{15}(4 \cdot 2 - 2 \cdot 2 \cdot 4 + 8) = \frac1{15}(8 - 16 + 8) = 0$. By Theorem 14.5(b) all points satisfy $\mathbf{u}^\top\mathbf{x} = \mathbf{u}^\top\bar{\mathbf{X}}$, that is $(2x - y)/\sqrt5 = (2 \cdot 2 - 3)/\sqrt5$, or $2x - y = 1$: indeed $2 - 1 = 4 - 3 = 6 - 5 = 1$. The points lie on the line $y = 2x - 1$, and no information is lost by describing each of them by one number, its position along that line.

### Can a transformed vector have an invertible covariance?

Problem Set 10 asks a pointed question: if $\mathbf{X} \in \mathbb{R}^p$ and $A$ is $q \times p$ with $q > p$, can the covariance matrix of $A\mathbf{X}$ be invertible? No. By Theorem 14.2 it is $A\Sigma A^\top$, a $q \times q$ matrix whose rank is at most $\mathrm{rank}(A) \le p < q$. Intuitively, $A\mathbf{X}$ lives in the column space of $A$ (shifted by its mean), a subspace of dimension at most $p$ inside $\mathbb{R}^q$. So some nonzero $\mathbf{w} \in \mathbb{R}^q$ is orthogonal to that column space, that is $\mathbf{w}^\top A = 0$, and then $\mathbf{w}^\top(A\mathbf{X}) = 0$ always: this combination has variance zero, so $\mathbf{w}^\top(A\Sigma A^\top)\mathbf{w} = 0$ by Theorem 14.2. For a positive semi-definite matrix $M$, $\mathbf{w}^\top M\mathbf{w} = 0$ forces $M\mathbf{w} = 0$ (Exercise 7(b)), so $A\Sigma A^\top$ has a nonzero null vector and is singular. Exercise 4 asks for the details (by a rank argument).

## 14.5 The spectral theorem

### Diagonalising a symmetric matrix

The covariance matrix records the spread of the cloud along the coordinate axes and, through $\mathbf{u}^\top S\mathbf{u}$, along every other direction. But the coordinate axes were chosen by whoever collected the data, and they need not be the natural axes of the cloud. Rigollet's picture is a two- or three-dimensional Gaussian density: slice it horizontally and the slices are ellipses (ellipsoids, "olives", in three dimensions). An ellipse has *principal axes*: the longest one, then the one perpendicular to it, and so on. If the ellipse is tilted, its axes are not the coordinate axes, and the right move is to rotate the coordinate system until they are. The spectral theorem of linear algebra says this is always possible for a symmetric matrix.

> **Theorem 14.6 (spectral theorem)**
>
> Let $A$ be a real symmetric $d \times d$ matrix. There exist a $d \times d$ orthogonal matrix $P$, meaning $P^\top P = PP^\top = I_d$, and a diagonal matrix $D = \mathrm{diag}(\lambda_1, \ldots, \lambda_d)$ such that $A = PDP^\top$. The numbers $\lambda_j$ are the eigenvalues of $A$, and the columns $\mathbf{v}_1, \ldots, \mathbf{v}_d$ of $P$ are corresponding eigenvectors: $A\mathbf{v}_j = \lambda_j\mathbf{v}_j$. They form an orthonormal basis of $\mathbb{R}^d$.

The course states the theorem without proof ("I'm not going to prove that this is the so-called spectral theorem"), and so do we; a proof is in any linear algebra text (supplementary: G. Strang, *Introduction to Linear Algebra*, section on symmetric matrices). What we will prove are the consequences we use.

*Orthonormality.* The $(j, k)$ entry of $P^\top P$ is the inner product of columns $j$ and $k$ of $P$, so $P^\top P = I_d$ says exactly $\mathbf{v}_j^\top\mathbf{v}_j = 1$ and $\mathbf{v}_j^\top\mathbf{v}_k = 0$ for $j \neq k$: unit vectors, mutually orthogonal.

*Eigenvectors.* The lecture checks $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ directly. The rows of $P^\top$ are $\mathbf{v}_1^\top, \ldots, \mathbf{v}_d^\top$, so by orthonormality $P^\top\mathbf{v}_1 = (1, 0, \ldots, 0)^\top = \mathbf{e}_1$. Then $D\mathbf{e}_1 = \lambda_1\mathbf{e}_1$ and $P(\lambda_1\mathbf{e}_1) = \lambda_1\mathbf{v}_1$ (the first column of $P$). So $A\mathbf{v}_1 = PDP^\top\mathbf{v}_1 = \lambda_1\mathbf{v}_1$, and the same computation works for every $j$.

*A sum of rank-one pieces.* Multiplying $PD$ (whose columns are $\lambda_j\mathbf{v}_j$) by $P^\top$ (whose rows are $\mathbf{v}_j^\top$) "columns times rows" gives

$$
A = PDP^\top = \sum_{j=1}^d \lambda_j\,\mathbf{v}_j\mathbf{v}_j^\top .
$$

Each $\mathbf{v}_j\mathbf{v}_j^\top$ is the orthogonal projection onto the line spanned by $\mathbf{v}_j$. So a symmetric matrix is a weighted sum of projections onto $d$ perpendicular lines.

*What a symmetric matrix does.* Read $A\mathbf{u} = P\big(D(P^\top\mathbf{u})\big)$ from right to left. First $P^\top\mathbf{u} = (\mathbf{v}_1^\top\mathbf{u}, \ldots, \mathbf{v}_d^\top\mathbf{u})$ gives the coordinates of $\mathbf{u}$ in the eigenvector basis: a change of coordinates by an orthogonal matrix, which preserves lengths and angles (a rotation, possibly combined with a reflection). Then $D$ multiplies coordinate $j$ by $\lambda_j$. Finally $P$ converts back to the original coordinates. In Rigollet's words, a symmetric matrix rotates, stretches the coordinates, and rotates back, and "that's what all symmetric matrices do".

> **Warning: how unique is the decomposition?**
>
> The lecture points out that the decomposition is not unique. Permuting the columns of $P$ together with the diagonal entries of $D$ gives another valid decomposition, and so does replacing any $\mathbf{v}_j$ by $-\mathbf{v}_j$. If an eigenvalue is repeated, any orthonormal basis of its eigenspace will do. What *is* unique is the collection of eigenvalues, counted with multiplicity ("the bag of eigenvalues is unique"). For PCA we fix the order by the convention $\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_d$, so that $\lambda_1$ is the largest. Principal directions are then defined up to sign, and, when eigenvalues tie, only up to a choice of basis of the eigenspace.

### Eigenvalues of covariance matrices are non-negative

> **Theorem 14.7 (PSD means non-negative eigenvalues)**
>
> A real symmetric matrix $A = PDP^\top$ is positive semi-definite if and only if all its eigenvalues are $\ge 0$, and positive definite if and only if all are $> 0$. In particular the eigenvalues of $\Sigma$ and of $S$ are non-negative, and $\mathbf{v}_j^\top S\mathbf{v}_j = \lambda_j$ is the sample variance of the cloud in the direction $\mathbf{v}_j$.

**Proof.** For $\mathbf{u} \in \mathbb{R}^d$ put $\mathbf{b} = P^\top\mathbf{u}$. Then

$$
\mathbf{u}^\top A\mathbf{u} = \mathbf{u}^\top PDP^\top\mathbf{u} = (P^\top\mathbf{u})^\top D(P^\top\mathbf{u}) = \mathbf{b}^\top D\mathbf{b} = \sum_{j=1}^d \lambda_j b_j^2 .
$$

If every $\lambda_j \ge 0$, this is a sum of non-negative terms, so $A$ is PSD. Conversely, if $A$ is PSD, take $\mathbf{u} = \mathbf{v}_j$: then $\mathbf{v}_j^\top A\mathbf{v}_j = \lambda_j\mathbf{v}_j^\top\mathbf{v}_j = \lambda_j$ must be $\ge 0$. For the strict version: if all $\lambda_j > 0$ and $\mathbf{u} \neq 0$, then $\mathbf{b} = P^\top\mathbf{u} \neq 0$ (because $P\mathbf{b} = PP^\top\mathbf{u} = \mathbf{u}$), so some $b_j^2 > 0$ and the sum is $> 0$; conversely $\lambda_j = \mathbf{v}_j^\top A\mathbf{v}_j > 0$. The statements about $\Sigma$ and $S$ follow from Theorem 14.5 and from $\mathbf{v}_j^\top S\mathbf{v}_j = \lambda_j$, which is a sample variance by Theorem 14.4. ∎

The lecture expresses the conclusion geometrically: for a PSD matrix, the stretching step "cannot flip" a coordinate; it can only stretch or shrink it. The eigenvalues of a covariance matrix are the variances along its own principal axes, and variances are non-negative.

### Two by two, by hand

For a $2 \times 2$ symmetric matrix $S = \begin{bmatrix} a & b\\ b & c\end{bmatrix}$ everything can be done by hand. The eigenvalues are the roots of $\det(S - \lambda I) = (a - \lambda)(c - \lambda) - b^2 = \lambda^2 - (a + c)\lambda + (ac - b^2)$:

$$
\lambda_{1,2} = \frac{a + c}{2} \pm \sqrt{\Big(\frac{a - c}{2}\Big)^2 + b^2} .
$$

The square root is real, as the spectral theorem promises, and it is zero only when $a = c$ and $b = 0$, that is when $S$ is a multiple of the identity. Their sum is the trace $a + c$ and their product is the determinant $ac - b^2$. If $b \neq 0$, the first row of $(S - \lambda I)\mathbf{v} = 0$ reads $(a - \lambda)v^1 + bv^2 = 0$, which is solved by $\mathbf{v} = (b, \lambda - a)$; normalise it to length one.

> **Worked example 14.4: the principal axes of the quiz cloud**
>
> For $S = \begin{bmatrix} 22 & 8\\ 8 & 10\end{bmatrix}$ of Worked example 14.2: trace 32, determinant $220 - 64 = 156$, and $\lambda_{1,2} = 16 \pm \sqrt{6^2 + 8^2} = 16 \pm 10$. So $\lambda_1 = 26$ and $\lambda_2 = 6$. Check: $26 + 6 = 32$ and $26 \times 6 = 156$.
>
> *Eigenvectors.* For $\lambda_1 = 26$: $\mathbf{v} = (8, 26 - 22) = (8, 4)$, proportional to $(2, 1)$, so $\mathbf{v}_1 = (2, 1)/\sqrt5 \approx (0.894, 0.447)$. The second eigenvector must be orthogonal to it: $\mathbf{v}_2 = (-1, 2)/\sqrt5$. Check: $S(2, 1) = (44 + 8, 16 + 10) = (52, 26) = 26(2, 1)$ and $S(-1, 2) = (-22 + 16, -8 + 20) = (-6, 12) = 6(-1, 2)$.
>
> *The decomposition.* $P = \frac1{\sqrt5}\begin{bmatrix} 2 & -1\\ 1 & 2\end{bmatrix}$ and $D = \mathrm{diag}(26, 6)$. As a sum of projections, $26\cdot\frac15\begin{bmatrix} 4 & 2\\ 2 & 1\end{bmatrix} + 6\cdot\frac15\begin{bmatrix} 1 & -2\\ -2 & 4\end{bmatrix} = \frac15\begin{bmatrix} 110 & 40\\ 40 & 50\end{bmatrix} = S$.
>
> *The population example.* For $\Sigma = \begin{bmatrix} 1/2 & 1/4\\ 1/4 & 1/2\end{bmatrix}$ of Worked example 14.1 the formula gives $\lambda = \frac12 \pm \frac14$, so eigenvalues $\frac34$ and $\frac14$ with eigenvectors $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$: exactly the two variances we computed at the end of Section 14.2.

### Rotating the cloud onto its principal axes

The decomposition $S = PDP^\top$ has a statistical reading that the course states on slide 9 and proves in the second PCA lecture.

> **Theorem 14.8 (principal axes give uncorrelated coordinates)**
>
> Let $S = PDP^\top$ be the spectral decomposition of the sample covariance matrix of $\mathbf{X}_1, \ldots, \mathbf{X}_n$, and let $\mathbf{Y}_i = P^\top\mathbf{X}_i$. The sample covariance matrix of $\mathbf{Y}_1, \ldots, \mathbf{Y}_n$ is $D$. Equivalently, the new coordinates $Y_i^j = \mathbf{v}_j^\top\mathbf{X}_i$ have sample variance $\lambda_j$, and different coordinates have sample covariance zero.

**Proof.** By Theorem 14.4 with $B = P^\top$, the sample covariance matrix of the $P^\top\mathbf{X}_i$ is $P^\top SP = P^\top(PDP^\top)P = (P^\top P)D(P^\top P) = D$. ∎

In the lecture the proof is written with the simplifying assumption $\bar{\mathbf{X}} = 0$, so that $S = \frac1n\sum_i\mathbf{X}_i\mathbf{X}_i^\top$, with the remark that centring changes nothing; Theorem 14.4 takes care of the centring automatically. Rigollet first writes the transformation with $P$ instead of $P^\top$ and corrects it on the spot ("I made an important mistake here"): it is $P^\top$ that converts to eigenvector coordinates.

Geometrically, applying $P^\top$ does not move the ellipse onto the axes; as the lecture puts it, it realigns the axes with the ellipse. In the new coordinates the cloud has no correlation between coordinates. If the data were Gaussian, zero correlation would mean independence; for general data it does not, and the course is careful to say that it only makes statements about covariances.

> **Worked example 14.5: the quiz cloud in its own coordinates**
>
> Use the centred quiz marks $(5, 5)$, $(-7, -1)$, $(2, -4)$, $(4, 2)$, $(-4, -2)$ and $\mathbf{v}_1 = (2, 1)/\sqrt5$, $\mathbf{v}_2 = (-1, 2)/\sqrt5$.
>
> *First coordinate.* $\mathbf{v}_1^\top(5, 5) = 15/\sqrt5 = 3\sqrt5$; similarly the five values are $3\sqrt5$, $-3\sqrt5$, $0$, $2\sqrt5$, $-2\sqrt5$. Their mean is 0 and their sample variance is $\frac15 \cdot 5(9 + 9 + 0 + 4 + 4) = 26 = \lambda_1$.
>
> *Second coordinate.* $\mathbf{v}_2^\top(5, 5) = 5/\sqrt5 = \sqrt5$; the five values are $\sqrt5$, $\sqrt5$, $-2\sqrt5$, $0$, $0$, with sample variance $\frac15 \cdot 5(1 + 1 + 4) = 6 = \lambda_2$.
>
> *Covariance.* $\frac15\sum_i Y_i^1Y_i^2 = \frac15 \cdot 5\,(3 \cdot 1 + (-3) \cdot 1 + 0 + 0 + 0) = 0$.
>
> The total variance is the same in both coordinate systems: $22 + 10 = 26 + 6 = 32$. A rotation moves variance between coordinates but neither creates nor destroys it.

The figure below draws the quiz cloud in its original coordinates together with its principal axes. Look at the tilted ellipse: its long axis is the direction $\mathbf{v}_1$, its short axis is $\mathbf{v}_2$, and the semi-axis lengths of the inner ellipse are the standard deviations $\sqrt{26} \approx 5.10$ and $\sqrt6 \approx 2.45$ along those directions (the outer ellipse in the figure is the same ellipse scaled by 2). Notice that neither coordinate axis is a principal axis, and that the spread along $\mathbf{v}_1$ (26) exceeds the spread along either coordinate axis (22 and 10).

<!-- visual:f14-1 -->

## 14.6 Directions of maximal variance

### The optimisation problem

We want the direction in which the projected cloud is most spread out:

$$
\text{maximise } \mathbf{u}^\top S\mathbf{u} \quad \text{over } \mathbf{u} \in \mathbb{R}^d \text{ with } \|\mathbf{u}\| = 1 .
$$

The constraint is essential. Without it the maximum is infinite: multiplying $\mathbf{u}$ by 10 multiplies $\mathbf{u}^\top S\mathbf{u}$ by 100. And only for unit vectors is $\mathbf{u}^\top\mathbf{X}_i$ the coordinate of the projection, so the constraint is also what makes the comparison fair.

The problem looks hard. The function $\mathbf{u} \mapsto \mathbf{u}^\top S\mathbf{u}$ is convex (because $S$ is PSD), and we are *maximising* it over a sphere, which is not a convex set. Convex functions are easy to *minimise*; maximising them is in general difficult, since the maximum sits on the boundary and there can be many local maxima. One could hand the problem to a numerical optimiser and hope. Rigollet calls it instead "the fanciest non-convex problem we know how to solve", and the tool that solves it is not optimisation but linear algebra.

> **Theorem 14.9 (the extreme directions are eigenvectors)**
>
> Let $S = PDP^\top$ with $\lambda_1 \ge \cdots \ge \lambda_d \ge 0$. For every unit vector $\mathbf{u}$, $\lambda_d \le \mathbf{u}^\top S\mathbf{u} \le \lambda_1$. The upper bound is attained at $\mathbf{u} = \mathbf{v}_1$ and the lower bound at $\mathbf{u} = \mathbf{v}_d$. So $\mathbf{v}_1 \in \operatorname{argmax}_{\|\mathbf{u}\| = 1}\mathbf{u}^\top S\mathbf{u}$: the first eigenvector is the direction of maximal sample variance, and $\lambda_1$ is that variance. The same holds for $\Sigma$ and its own eigen-decomposition: the direction of maximal variance of $\mathbf{u}^\top\mathbf{X}$ is the leading eigenvector of $\Sigma$.

**Proof.** This is the proof given in the lecture. Put $\mathbf{b} = P^\top\mathbf{u}$. As in Theorem 14.7, $\mathbf{u}^\top S\mathbf{u} = \sum_j\lambda_jb_j^2$. The vector $\mathbf{b}$ has length one, because an orthogonal matrix preserves lengths:

$$
\|\mathbf{b}\|^2 = (P^\top\mathbf{u})^\top(P^\top\mathbf{u}) = \mathbf{u}^\top PP^\top\mathbf{u} = \mathbf{u}^\top\mathbf{u} = 1 .
$$

Since every $\lambda_j \le \lambda_1$ and every $b_j^2 \ge 0$,

$$
\mathbf{u}^\top S\mathbf{u} = \sum_{j=1}^d \lambda_jb_j^2 \le \lambda_1\sum_{j=1}^d b_j^2 = \lambda_1\|\mathbf{b}\|^2 = \lambda_1 ,
$$

and in the same way $\sum_j\lambda_jb_j^2 \ge \lambda_d\sum_jb_j^2 = \lambda_d$. For $\mathbf{u} = \mathbf{v}_1$ we have $\mathbf{b} = P^\top\mathbf{v}_1 = \mathbf{e}_1$, so the sum reduces to its first term, $\lambda_1$: the bound is attained. Likewise $\mathbf{u} = \mathbf{v}_d$ gives $\lambda_d$. For $\Sigma$ the argument is word for word the same, since it only used that the matrix is symmetric with ordered eigenvalues; replace sample variances by variances. ∎

Two remarks complete the picture. First, *when is the maximiser unique?* Equality $\sum_j\lambda_jb_j^2 = \lambda_1$ means $\sum_j(\lambda_1 - \lambda_j)b_j^2 = 0$, a sum of non-negative terms, so $b_j = 0$ whenever $\lambda_j < \lambda_1$. If $\lambda_1 > \lambda_2$ the only maximisers are $\pm\mathbf{v}_1$; if the top eigenvalue is repeated, every unit vector of its eigenspace is a maximiser. Second, dividing by the length gives the **Rayleigh quotient** version: for every $\mathbf{u} \neq 0$, $\lambda_d \le \mathbf{u}^\top S\mathbf{u}/\mathbf{u}^\top\mathbf{u} \le \lambda_1$.

### A sanity check in two dimensions

In the plane every direction is $\mathbf{u}(\theta) = (\cos\theta, \sin\theta)$ for an angle $\theta$. For the quiz matrix, using $\cos^2\theta = \frac12(1 + \cos2\theta)$, $\sin^2\theta = \frac12(1 - \cos2\theta)$ and $\sin\theta\cos\theta = \frac12\sin2\theta$,

$$
\mathbf{u}(\theta)^\top S\,\mathbf{u}(\theta) = 22\cos^2\theta + 16\sin\theta\cos\theta + 10\sin^2\theta = 16 + 6\cos2\theta + 8\sin2\theta .
$$

Write $6\cos2\theta + 8\sin2\theta = 10\,(0.6\cos2\theta + 0.8\sin2\theta) = 10\cos(2\theta - \varphi)$, where the angle $\varphi \approx 53.13^\circ$ has $\cos\varphi = 0.6$ and $\sin\varphi = 0.8$. Hence

$$
\mathbf{u}(\theta)^\top S\,\mathbf{u}(\theta) = 16 + 10\cos(2\theta - \varphi) ,
$$

which oscillates between $16 - 10 = 6$ and $16 + 10 = 26$. The maximum is at $\theta = \varphi/2 \approx 26.57^\circ$, where $\tan\theta = \frac12$, the direction of $(2, 1)$; the minimum is $90^\circ$ later, in the direction of $(-1, 2)$. Brute force over all directions agrees with Theorem 14.9. Notice also the shape of the curve: the variance is a smooth function of the direction with exactly one maximum and one minimum per half-turn, and every direction in between carries an intermediate amount of variance.

The next figure shows what is at stake. The same five centred points are projected onto three lines: the first coordinate axis, the direction $\mathbf{v}_1$ and the direction $\mathbf{v}_2$. On $\mathbf{v}_1$ the five projections are all distinct and spread over an interval of length $6\sqrt5 \approx 13.4$. On $\mathbf{v}_2$ they collapse: two points project to $\sqrt5$, two to $0$, and only the third point stands apart. This is the lecture's "points collide" picture in miniature.

<!-- visual:f14-2 -->

In the interactive below you choose the direction yourself. Drag the angle and watch three things together: the projected points sliding along the line, the projected variance $\mathbf{u}^\top S\mathbf{u}$, and the position on the curve $16 + 10\cos(2\theta - \varphi)$. Try to find the maximum by eye before switching on the eigenvector overlay.

<!-- visual:i14-1 -->

### The second direction, and the rest

One direction is rarely enough; for a picture in the plane we need two. The second direction should add new information, so we look for it among the directions orthogonal to the first. The main theorem of the course's PCA notes (slide 11) says that the answer is again an eigenvector.

> **Theorem 14.10 (successive directions of maximal variance)**
>
> With $S = PDP^\top$ and $\lambda_1 \ge \cdots \ge \lambda_d$, for each $k = 1, \ldots, d$ the eigenvector $\mathbf{v}_k$ maximises $\mathbf{u}^\top S\mathbf{u}$ over unit vectors $\mathbf{u}$ orthogonal to $\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$, and the maximal value is $\lambda_k$. Hence the $k$ orthogonal directions in which the cloud is most spread out, chosen one after the other, are the eigenvectors of the $k$ largest eigenvalues of $S$.

**Proof.** If $\mathbf{u} \perp \mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$, the first $k - 1$ coordinates of $\mathbf{b} = P^\top\mathbf{u}$ are $b_j = \mathbf{v}_j^\top\mathbf{u} = 0$. So $\mathbf{u}^\top S\mathbf{u} = \sum_{j \ge k}\lambda_jb_j^2 \le \lambda_k\sum_{j \ge k}b_j^2 = \lambda_k$, using $\lambda_j \le \lambda_k$ for $j \ge k$ and $\|\mathbf{b}\| = 1$. The unit vector $\mathbf{v}_k$ is orthogonal to $\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$ and gives $\mathbf{v}_k^\top S\mathbf{v}_k = \lambda_k$, so the bound is attained. ∎

The lecture offers an intuition. Suppose the direction of maximal variance were the first coordinate axis, $\mathbf{v}_1 = \mathbf{e}_1$. The directions orthogonal to it are those built from coordinates 2 to $d$ only, so we could simply delete the first coordinate and repeat the search in dimension $d - 1$. PCA does exactly this, except that it first rotates the coordinate system so that $\mathbf{v}_1$ really is the first axis. The second eigenvector maximises what the lecture calls the residual empirical variance, the variance not already explained by the first direction.

### The best subspace, not just the best greedy choice

Theorem 14.10 picks directions one at a time, each the best given the earlier choices. Could a cleverer *simultaneous* choice of $k$ orthonormal directions capture more total variance? It cannot. The result below goes slightly beyond what the course proves, but it is what justifies calling $\lambda_1 + \cdots + \lambda_k$ the variance explained by PCA in Section 14.8.

> **Theorem 14.11 (Ky Fan's maximum principle)**
>
> Beyond the course: let $U$ be any $d \times k$ matrix with orthonormal columns $\mathbf{u}_1, \ldots, \mathbf{u}_k$. The total sample variance of the projected data, $\sum_{l=1}^k\mathbf{u}_l^\top S\mathbf{u}_l = \mathrm{Tr}(U^\top SU)$, is at most $\lambda_1 + \cdots + \lambda_k$, with equality for $U = P_k = (\mathbf{v}_1, \ldots, \mathbf{v}_k)$.

**Proof.** Expand each term with the spectral sum $S = \sum_j\lambda_j\mathbf{v}_j\mathbf{v}_j^\top$: $\mathbf{u}_l^\top S\mathbf{u}_l = \sum_j\lambda_j(\mathbf{v}_j^\top\mathbf{u}_l)^2$. Summing over $l$ and exchanging the sums,

$$
\mathrm{Tr}(U^\top SU) = \sum_{j=1}^d \lambda_jc_j, \qquad c_j = \sum_{l=1}^k(\mathbf{v}_j^\top\mathbf{u}_l)^2 .
$$

Two facts about the weights $c_j$. (i) $0 \le c_j \le 1$: $c_j$ is the squared length of the projection of the unit vector $\mathbf{v}_j$ onto the span of the orthonormal $\mathbf{u}_l$'s, and a projection is never longer than the vector. (ii) $\sum_jc_j = k$: exchanging the sums, $\sum_jc_j = \sum_l\sum_j(\mathbf{v}_j^\top\mathbf{u}_l)^2 = \sum_l\|P^\top\mathbf{u}_l\|^2 = \sum_l\|\mathbf{u}_l\|^2 = k$. Now compare with the claimed maximum:

$$
\sum_{j \le k}\lambda_j - \sum_{j=1}^d\lambda_jc_j = \sum_{j \le k}\lambda_j(1 - c_j) - \sum_{j > k}\lambda_jc_j \ge \lambda_k\sum_{j \le k}(1 - c_j) - \lambda_k\sum_{j > k}c_j = \lambda_k\Big(k - \sum_{j=1}^d c_j\Big) = 0 .
$$

The inequality uses $1 - c_j \ge 0$ with $\lambda_j \ge \lambda_k$ for $j \le k$, and $c_j \ge 0$ with $\lambda_j \le \lambda_k$ for $j > k$. For $U = P_k$, $c_j = 1$ for $j \le k$ and $c_j = 0$ otherwise, giving equality. ∎

So the greedy procedure of Theorem 14.10 is also globally optimal: no $k$-dimensional subspace carries more sample variance than the span of the first $k$ eigenvectors.

## 14.7 The PCA algorithm and principal components

### The algorithm

Putting the pieces together gives the algorithm of the course notes (slide 12):

1. Input: $\mathbf{X}_1, \ldots, \mathbf{X}_n$, a cloud of $n$ points in dimension $d$.
2. Step 1: compute the empirical covariance matrix $S$.
3. Step 2: compute the decomposition $S = PDP^\top$ with $D = \mathrm{diag}(\lambda_1, \ldots, \lambda_d)$, $\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_d$, and $P = (\mathbf{v}_1, \ldots, \mathbf{v}_d)$ orthogonal.
4. Step 3: choose $k < d$ and set $P_k = (\mathbf{v}_1, \ldots, \mathbf{v}_k) \in \mathbb{R}^{d \times k}$.
5. Output: $\mathbf{Y}_i = P_k^\top\mathbf{X}_i \in \mathbb{R}^k$ for $i = 1, \ldots, n$.

The vectors $\mathbf{v}_1, \ldots, \mathbf{v}_k$ that we keep are the **principal components**; this is the course's terminology, and the reason for the name of the method. (Many books call the $\mathbf{v}_j$ principal *directions* or *loadings* and reserve "principal components" for the new coordinates $\mathbf{v}_j^\top\mathbf{X}_i$, often called *scores*. The mathematics is the same.) The output replaces each point with $d$ coordinates by a point with $k$ coordinates. The matrix $P_k$ is $d \times k$ (each column is a vector of the original space), so $P_k^\top$ is $k \times d$ and maps $\mathbb{R}^d$ to $\mathbb{R}^k$.

Rigollet observes that only one step is really doing work: the points themselves are used only to form $S$, and then everything happens in the eigen-decomposition. He also gives a cost estimate: computing the $k$ largest eigenvalues and eigenvectors of a $d \times d$ matrix takes "about $k$ times $d$ squared operations", while $d^2$ is already the time needed just to read the matrix. For $k = 3$ that is cheap. This efficiency is why, in his words, PCA gained "huge amount of traction" once computers could diagonalise very large matrices.

> **Warning: centred or not?**
>
> The course's output $\mathbf{Y}_i = P_k^\top\mathbf{X}_i$ uses the raw points. Many implementations output $P_k^\top(\mathbf{X}_i - \bar{\mathbf{X}})$ instead. The two differ by the fixed vector $P_k^\top\bar{\mathbf{X}}$, the same for every $i$, so the pictures differ only by a translation and the sample covariance matrix of the output is $P_k^\top SP_k = \mathrm{diag}(\lambda_1, \ldots, \lambda_k)$ in both cases (Theorem 14.4). The centred version is convenient because its coordinates have mean zero.

### Projection, reconstruction and the variance left behind

The output coordinates describe the orthogonal projection of each centred point onto the subspace $V_k = \mathrm{span}(\mathbf{v}_1, \ldots, \mathbf{v}_k)$. Since $P_k^\top P_k = I_k$ (orthonormal columns), the $d \times d$ matrix $\Pi_k = P_kP_k^\top$ is symmetric and satisfies $\Pi_k^2 = P_k(P_k^\top P_k)P_k^\top = \Pi_k$: it is the orthogonal projection onto $V_k$. The lecture describes it as the map that sends a point to "the closest point in the subspace", like dropping a point in a room straight down onto the floor, except that here the "floor" is chosen by the data. Back in $\mathbb{R}^d$, the **reconstruction** of $\mathbf{X}_i$ from its $k$ coordinates is

$$
\hat{\mathbf{X}}_i = \bar{\mathbf{X}} + P_kP_k^\top(\mathbf{X}_i - \bar{\mathbf{X}}) = \bar{\mathbf{X}} + \sum_{j=1}^k\big(\mathbf{v}_j^\top(\mathbf{X}_i - \bar{\mathbf{X}})\big)\mathbf{v}_j .
$$

How much is lost? The answer is a clean identity, which goes beyond the course but makes precise the lecture's comparison with image compression.

> **Theorem 14.12 (variance explained and reconstruction error)**
>
> Beyond the course: (a) the total sample variance is $\mathrm{Tr}(S) = \frac1n\sum_i\|\mathbf{X}_i - \bar{\mathbf{X}}\|^2 = \lambda_1 + \cdots + \lambda_d$. (b) The mean squared reconstruction error of PCA with $k$ components is $\frac1n\sum_i\|\mathbf{X}_i - \hat{\mathbf{X}}_i\|^2 = \lambda_{k+1} + \cdots + \lambda_d$. (c) For any other $k$-dimensional subspace, spanned by the orthonormal columns of a $d \times k$ matrix $U$, the error $\frac1n\sum_i\|(I_d - UU^\top)(\mathbf{X}_i - \bar{\mathbf{X}})\|^2$ is at least $\lambda_{k+1} + \cdots + \lambda_d$.

**Proof.** Write $\mathbf{c}_i = \mathbf{X}_i - \bar{\mathbf{X}}$. (a) The trace is the sum of diagonal entries, $\mathrm{Tr}(S) = \sum_js_{jj} = \sum_j\frac1n\sum_i(c_i^j)^2 = \frac1n\sum_i\|\mathbf{c}_i\|^2$. The trace satisfies $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$, so $\mathrm{Tr}(PDP^\top) = \mathrm{Tr}(DP^\top P) = \mathrm{Tr}(D) = \sum_j\lambda_j$.

(b), (c) For any $U$ with orthonormal columns, $UU^\top$ is the orthogonal projection onto the span of the columns, and Pythagoras' theorem splits each centred point into its projection and a perpendicular remainder: $\|\mathbf{c}_i\|^2 = \|UU^\top\mathbf{c}_i\|^2 + \|(I_d - UU^\top)\mathbf{c}_i\|^2$. The projection has length $\|UU^\top\mathbf{c}_i\| = \|U^\top\mathbf{c}_i\|$ (because $\|U\mathbf{z}\|^2 = \mathbf{z}^\top U^\top U\mathbf{z} = \|\mathbf{z}\|^2$), and $\frac1n\sum_i\|U^\top\mathbf{c}_i\|^2 = \mathrm{Tr}(U^\top SU)$ is the trace of the sample covariance matrix of the $U^\top\mathbf{X}_i$ (Theorem 14.4). Averaging Pythagoras over $i$:

$$
\frac1n\sum_{i=1}^n\|(I_d - UU^\top)\mathbf{c}_i\|^2 = \mathrm{Tr}(S) - \mathrm{Tr}(U^\top SU) .
$$

For $U = P_k$ the subtracted term is $\lambda_1 + \cdots + \lambda_k$, so the error is $\lambda_{k+1} + \cdots + \lambda_d$, which is (b). For a general $U$, Theorem 14.11 says the subtracted term is at most $\lambda_1 + \cdots + \lambda_k$, which is (c). ∎

So PCA has two equivalent descriptions: the $k$-dimensional subspace that *keeps the most variance*, and the $k$-dimensional subspace that *fits the cloud best* in the sense of smallest average squared perpendicular distance. The second description invites a comparison with regression: least squares minimises vertical distances from the points to a fitted subspace, while PCA minimises perpendicular distances and treats all coordinates symmetrically, because no coordinate plays the role of a response.

> **Worked example 14.6: four points in three dimensions**
>
> Beyond the course: four observations of three variables, $\mathbf{X}_1 = (13, 11, 9)$, $\mathbf{X}_2 = (1, 11, 15)$, $\mathbf{X}_3 = (3, 3, -5)$, $\mathbf{X}_4 = (-1, -5, 5)$.
>
> *Step 1.* The mean is $\bar{\mathbf{X}} = \frac14(16, 20, 24) = (4, 5, 6)$ and the centred points are $\mathbf{c}_1 = (9, 6, 3)$, $\mathbf{c}_2 = (-3, 6, 9)$, $\mathbf{c}_3 = (-1, -2, -11)$, $\mathbf{c}_4 = (-5, -10, -1)$. Then $s_{11} = \frac14(81 + 9 + 1 + 25) = 29$, $s_{22} = \frac14(36 + 36 + 4 + 100) = 44$, $s_{33} = \frac14(9 + 81 + 121 + 1) = 53$, $s_{12} = \frac14(54 - 18 + 2 + 50) = 22$, $s_{13} = \frac14(27 - 27 + 11 + 5) = 4$, $s_{23} = \frac14(18 + 54 + 22 + 10) = 26$. So $S = \begin{bmatrix} 29 & 22 & 4\\ 22 & 44 & 26\\ 4 & 26 & 53\end{bmatrix}$, with total variance $\mathrm{Tr}(S) = 126$.
>
> *Step 2.* A computer returns $\lambda_1 = 81$, $\lambda_2 = 36$, $\lambda_3 = 9$ with $\mathbf{v}_1 = \frac13(1, 2, 2)$, $\mathbf{v}_2 = \frac13(2, 1, -2)$, $\mathbf{v}_3 = \frac13(2, -2, 1)$. We can verify instead of trusting: $S(1, 2, 2) = (29 + 44 + 8,\ 22 + 88 + 52,\ 4 + 52 + 106) = (81, 162, 162) = 81(1, 2, 2)$; $S(2, 1, -2) = (72, 36, -72) = 36(2, 1, -2)$; $S(2, -2, 1) = (18, -18, 9) = 9(2, -2, 1)$. The three vectors have length $\frac13\sqrt{1 + 4 + 4} = 1$ and are mutually orthogonal (for instance $1 \cdot 2 + 2 \cdot 1 + 2 \cdot (-2) = 0$). Also $81 + 36 + 9 = 126 = \mathrm{Tr}(S)$.
>
> *Step 3 and output, $k = 2$.* The centred scores $P_2^\top\mathbf{c}_i$ are $(9, 6)$, $(9, -6)$, $(-9, 6)$, $(-9, -6)$; for example $\mathbf{v}_1^\top\mathbf{c}_1 = \frac13(9 + 12 + 6) = 9$ and $\mathbf{v}_2^\top\mathbf{c}_1 = \frac13(18 + 6 - 6) = 6$. In the plane of the first two principal components the four points form a rectangle, with sample variances $81$ and $36$ and sample covariance 0, as Theorem 14.8 predicts. The course's uncentred output adds $P_2^\top\bar{\mathbf{X}} = \big(\frac{26}{3}, \frac13\big)$ to every point.
>
> *What is lost.* The third scores are $\mathbf{v}_3^\top\mathbf{c}_i = 3, -3, -3, 3$. The reconstruction of $\mathbf{X}_1$ is $\hat{\mathbf{X}}_1 = (4, 5, 6) + 9\mathbf{v}_1 + 6\mathbf{v}_2 = (4, 5, 6) + (3, 6, 6) + (4, 2, -4) = (11, 13, 8)$, and $\mathbf{X}_1 - \hat{\mathbf{X}}_1 = (2, -2, 1) = 3\mathbf{v}_3$, of squared length 9. Every point has a residual of squared length 9, so the mean squared reconstruction error is $9 = \lambda_3$, as Theorem 14.12 says. The proportion of variance kept is $117/126 \approx 0.929$, and with one component only $81/126 \approx 0.643$.

The figure shows Worked example 14.6 in both spaces. On the left, the four points in three dimensions, the plane through $\bar{\mathbf{X}}$ spanned by $\mathbf{v}_1$ and $\mathbf{v}_2$, and the short perpendicular segments from each point to the plane (each of length 3). On the right, the two-dimensional output: the rectangle of scores. Notice that the right panel is a faithful, undistorted picture of the projected points: distances within the plane are preserved, and only the perpendicular parts, of total variance 9 out of 126, are discarded.

<!-- visual:f14-3 -->

## 14.8 Choosing the number of components

### The question

Every step of the algorithm is determined by the data except one: the choice of $k$. Keeping all $d$ components gains nothing, as the lecture remarks, because it merely rotates the cloud. Keeping too few loses structure. Rigollet compares the question with JPEG compression: how much information can we throw away and still see the picture? He is frank that the available rules are not "really a science"; each one replaces the choice of $k$ by the choice of another parameter. The course notes list three.

### Rule 1: what you can look at

The most popular rule is $k = 2$ or $k = 3$, because those are the dimensions we can plot. Since software draws two-dimensional plots by default, for $k \ge 3$ one usually draws all two-dimensional scatter plots of pairs of components: $(\mathbf{v}_1, \mathbf{v}_2)$, $(\mathbf{v}_1, \mathbf{v}_3)$, $(\mathbf{v}_2, \mathbf{v}_3)$ for $k = 3$, and $\binom{k}{2}$ plots in general, which for $k = 5$ is already ten. The lecture's showcase is of this kind: a dataset that the course slide describes as the expression of 500,000 genes among 1,400 Europeans (J. Novembre et al., "Genes mirror geography within Europe", *Nature* 456, 2008). The slide's wording is loose: the study genotyped roughly 500,000 genetic markers (single-nucleotide polymorphisms, not gene expression levels) in about 1,400 people, and "genes" in this chapter stands for these markers. In the example, the scatter plot of the first two principal components, coloured by country, reproduces a recognisable map of Europe. Rigollet adds two cautions: the data had been heavily preprocessed before PCA, and two numbers per person are an extremely lossy summary of a genome.

### Rule 2: the scree plot

Plot the ordered eigenvalues $\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_d$ against their index $j$. This is the **scree plot** (scree is the pile of broken rock at the foot of a cliff: a steep face followed by a flat tail). The experimental rule of the course is to take $k$ "where there is an inflection point", that is where the steep part ends and the flat tail begins, often called the *elbow*. The lecture explains the logic: before the elbow each additional component adds a lot of explained variance; after it, each additional component adds little, so the marginal return has dropped.

### Rule 3: a target proportion of explained variance

The trace of $S$ is the **total variance** $\lambda_1 + \cdots + \lambda_d = \mathrm{Tr}(S)$, and $\lambda_1 + \cdots + \lambda_k$ is the **variance explained** by the PCA with $k$ components (course notes, slide 13). By Theorems 14.11 and 14.12, the explained variance is the largest amount of sample variance that any $k$-dimensional projection can keep, and the remainder is the mean squared reconstruction error. The ratio

$$
\frac{\lambda_1 + \cdots + \lambda_k}{\lambda_1 + \cdots + \lambda_d}
$$

is the **proportion of explained variance**. It lies between 0 and 1 and increases with $k$. The criterion is: choose the smallest $k$ with

$$
\frac{\lambda_1 + \cdots + \lambda_k}{\lambda_1 + \cdots + \lambda_d} \ge 1 - \alpha ,
$$

for some $\alpha \in (0, 1)$ that "determines the approximation error that the practitioner wants to achieve". With $\alpha = 0.1$ we keep 90% of the variance.

> **Worked example 14.7: three rules on one spectrum**
>
> Beyond the course: a PCA of $d = 8$ variables gives eigenvalues $6.0, 2.5, 0.9, 0.3, 0.13, 0.08, 0.05, 0.04$, with total variance $10.0$.
>
> *Cumulative proportions.* Dividing the running sums by 10 gives $0.60, 0.85, 0.94, 0.97, 0.983, 0.991, 0.996, 1.000$.
>
> *Rule 3.* With $\alpha = 0.2$ the target is 0.80 and $k = 2$ suffices (0.85). With $\alpha = 0.1$ the target is 0.90; $k = 2$ falls short and $k = 3$ reaches 0.94, so $k = 3$. With $\alpha = 0.05$ the target is 0.95 and $k = 4$ (0.97). The answer moves with $\alpha$, as it must.
>
> *Rule 2.* The successive drops between eigenvalues are $3.5, 1.6, 0.6, 0.17, 0.05, 0.03, 0.01$. The curve falls steeply up to $j = 3$ and is nearly flat from $j = 4$ on, so the elbow suggests $k = 3$, in agreement with $\alpha = 0.1$ here. With other spectra the rules can disagree, and then judgement and the purpose of the analysis decide.
>
> *Rule 1.* For a picture, $k = 2$ keeps 85% of the variance; a third axis, shown in the three plots of pairs, would bring it to 94%.

The figure draws this spectrum in the two ways used by practitioners. The bars are the scree plot; the line above them is the cumulative proportion of explained variance, with the horizontal threshold $1 - \alpha = 0.9$. Notice how the bend of the bars and the crossing of the threshold happen at the same index here.

<!-- visual:f14-4 -->

> **Warning: units matter**
>
> PCA maximises variance, and variance depends on units. Measuring one variable in millimetres instead of metres multiplies its variance by $10^6$, and that variable will then dominate the first component whatever the correlations. When the variables are measured in unrelated units, a common remedy (beyond the course) is to standardise each variable first, dividing it by its sample standard deviation. By Theorem 14.4 with $B$ the diagonal matrix of reciprocal standard deviations, this replaces $S$ by the sample correlation matrix. The principal components then change; Exercise 16 computes an example.

## 14.9 What does PCA estimate?

### So far, no statistics

Rigollet makes a sobering observation at the end of the second lecture: everything so far is data analysis. We spoke of i.i.d. observations but never used independence; we fed points into a short deterministic procedure (the algorithm of Section 14.7) and read off the output. Indeed the notes stress that in practice PCA is used for clouds of points that are not necessarily random. To do statistics we need a model: the data are i.i.d. draws from a distribution with covariance matrix $\Sigma$, and the target is the eigenstructure of $\Sigma$, not of $S$. The question becomes: does PCA on $S$ recover the principal directions of $\Sigma$?

### Fixed dimension, many observations

> **Theorem 14.13 (consistency of the sample covariance matrix)**
>
> Let $\mathbf{X}_1, \mathbf{X}_2, \ldots$ be i.i.d. copies of $\mathbf{X} \in \mathbb{R}^d$ with $\mathbb{E}\|\mathbf{X}\|^2 < \infty$, and let $S_n$ be the sample covariance matrix of the first $n$. With $d$ fixed, every entry of $S_n$ converges almost surely to the corresponding entry of $\Sigma$ as $n \to \infty$.

**Proof.** By Theorem 14.3, $S_n = \frac1n\sum_{i=1}^n\mathbf{X}_i\mathbf{X}_i^\top - \bar{\mathbf{X}}_n\bar{\mathbf{X}}_n^\top$. Entry $(j, k)$ of the first term is the average of the i.i.d. variables $X_i^jX_i^k$, which have finite mean because $|X^jX^k| \le \frac12\big((X^j)^2 + (X^k)^2\big)$. By the strong law of large numbers (Chapter 2) it converges almost surely to $\mathbb{E}[X^jX^k]$. Likewise $\bar X_n^j \to \mu^j$ almost surely, and the product of two almost surely convergent sequences converges to the product of the limits. So $s_{jk} \to \mathbb{E}[X^jX^k] - \mu^j\mu^k = \sigma_{jk}$. ∎

Eigenvalues depend continuously on the entries of a symmetric matrix, so with $d$ fixed the sample eigenvalues converge to the population eigenvalues. Eigenvectors are more delicate: if $\lambda_1(\Sigma) > \lambda_2(\Sigma)$, the leading sample eigenvector converges to the leading population eigenvector up to sign, but if the top eigenvalue of $\Sigma$ is repeated there is no single direction to converge to. (Supplementary: quantitative versions are Weyl's inequality for eigenvalues and the Davis–Kahan theorem for eigenvectors.) The lecture summarises: when $n$ is much larger than $d$ things go well, "and that's a story that we know since the '60s".

### High dimension: when $d$ is comparable to $n$ or larger

The gene example has $n = 1400$ and $d = 500{,}000$, the opposite regime. Theorem 14.5(d) already shows that something must go wrong: $S$ has rank at most $n - 1$, so most of its eigenvalues are zero whatever $\Sigma$ is. The lecture's extreme case makes it vivid: with two points, the leading eigenvector is the line through the two points, regardless of the dimension, "and clearly, you're not learning anything" (Exercise 17).

Between these extremes lies the regime studied by **random matrix theory**: both $n$ and $d$ grow with $d/n \to \gamma > 0$. The lecture reports two conclusions. First, there is an angle between the leading eigenvector of $S$ and that of $\Sigma$ that does not vanish as $n, d \to \infty$; it depends on $\gamma$ and can be written explicitly, tends to 0 as $\gamma \to 0$, and tends to a right angle, meaning that the estimate carries no information, as $\gamma \to \infty$. Second, the sample eigenvalues are biased, so the proportion of explained variance computed from $S$ is not the proportion for $\Sigma$, and corrections exist.

Beyond the course, the simplest model where the formulas are explicit is the **spiked covariance model**: $\Sigma = I_d + (\ell - 1)\mathbf{w}\mathbf{w}^\top$ for a unit vector $\mathbf{w}$ and a spike $\ell > 1$, so that $\mathbf{w}$ is the leading population eigenvector with eigenvalue $\ell$ and every other eigenvalue equals 1. For Gaussian data with $d/n \to \gamma$, the following limits hold almost surely (J. Baik, G. Ben Arous and S. Péché, *Annals of Probability* 33, 2005, for the phase transition; J. Baik and J. W. Silverstein, *Journal of Multivariate Analysis* 97, 2006, for the eigenvalue limits; D. Paul, *Statistica Sinica* 17, 2007, for the eigenvector angle; the case $\gamma > 1$ is covered by F. Benaych-Georges and R. R. Nadakuditi, *Advances in Mathematics* 227, 2011, and the book's verification script checks it by simulation for $\gamma = 0.5$ and $\gamma = 2$):

- If $\ell \le 1 + \sqrt\gamma$: $\hat\lambda_1 \to (1 + \sqrt\gamma)^2$ and $\cos^2\angle(\hat{\mathbf{v}}_1, \mathbf{w}) \to 0$. The spike is invisible.
- If $\ell > 1 + \sqrt\gamma$: $\hat\lambda_1 \to \ell\big(1 + \frac{\gamma}{\ell - 1}\big)$ and $\cos^2\angle(\hat{\mathbf{v}}_1, \mathbf{w}) \to \dfrac{1 - \gamma/(\ell - 1)^2}{1 + \gamma/(\ell - 1)}$.

Here $\hat\lambda_1$ and $\hat{\mathbf{v}}_1$ are the top eigenvalue and eigenvector of $S$, and $(1 + \sqrt\gamma)^2$ is the upper edge of the eigenvalues that pure noise produces (the Marchenko–Pastur law). Two lessons follow. Even above the threshold, $\hat\lambda_1$ *overestimates* $\ell$, and $\hat{\mathbf{v}}_1$ is tilted away from $\mathbf{w}$. And below the threshold, PCA does not see the spike at all, however large $n$ is.

> **Worked example 14.8: how strong must a signal be?**
>
> Beyond the course. *Moderate dimension.* With $\gamma = 0.5$ (say $n = 400$, $d = 200$) the threshold is $1 + \sqrt{0.5} \approx 1.707$. A spike $\ell = 4$ is above it. Then $\hat\lambda_1 \to 4\big(1 + \frac{0.5}{3}\big) = \frac{14}{3} \approx 4.667$, an overestimate by 17%, and $\cos^2\angle \to \frac{1 - 0.5/9}{1 + 0.5/3} = \frac{17/18}{7/6} = \frac{17}{21} \approx 0.810$, so $\cos\angle = \sqrt{17/21} \approx 0.8997$ and the angle is about $25.9^\circ$. Pure noise would give a top eigenvalue near $(1 + \sqrt{0.5})^2 \approx 2.914$.
>
> *The gene example.* With $d = 500{,}000$ and $n = 1400$, $\gamma \approx 357$ and $1 + \sqrt\gamma \approx 19.9$. In this model, a direction would need about twenty times the noise variance before the leading sample eigenvector carried any information about it. That the Novembre picture works at all reflects strong population structure in the data and heavy preprocessing, not a free lunch.

The interactive lets you explore the spiked model. Choose the aspect ratio $\gamma$ and the spike $\ell$; the panel shows the predicted top sample eigenvalue against the true spike, the predicted angle, and a simulated scree plot from one random dataset so you can see the noise bulk and whether the spike escapes it. Watch what happens as you push $\ell$ down through the threshold $1 + \sqrt\gamma$: the predicted angle reaches $90^\circ$ and the spike sinks into the bulk.

<!-- visual:i14-2 -->

### Sparse PCA

How can one do better in high dimensions? "Just like everywhere in statistics, you have to just make more assumptions," says the lecture. **Sparse PCA** looks only for directions with few nonzero coordinates, say at most $s$:

$$
\text{maximise } \mathbf{u}^\top S\mathbf{u} \quad \text{over } \|\mathbf{u}\| = 1 \text{ with } \#\{j : u_j \neq 0\} \le s .
$$

Two benefits are stressed. Statistically, the effective dimension drops from $d$ to $s$, so $n$ need only be large compared with $s$ (up to factors the lecture does not detail). Practically, a sparse direction is *interpretable*: it is a combination of a handful of named variables. The lecture shows an output of the SPSS software for a survey in which about 1,000 doctors rated pharmaceutical sales representatives on many questions. Analysts rotated the first three principal components within their three-dimensional span to sharpen the contrast between large and small loadings, then grouped the large ones by hand and named the components "medical knowledge", "quality of interaction" and "fair and critical opinion". Sparse PCA aims to produce such groups automatically, with exact zeros elsewhere.

The price is computational. The sparsity constraint is very non-convex, and once it is added the linear algebra of Theorem 14.9 no longer solves the problem. One can relax the constraint to a convex one, as the Lasso does in regression (Chapter 12), but the resulting semidefinite programs scale poorly, and practical packages use heuristics such as iterative thresholding.

### Low rank and other uses of PCA

The course notes end with PCA as an estimator. If it is known that $\Sigma$ has (almost) low rank, one replaces $S$ by its truncation

$$
S' = P\,\mathrm{diag}(\lambda_1, \ldots, \lambda_k, 0, \ldots, 0)\,P^\top = \sum_{j=1}^k\lambda_j\mathbf{v}_j\mathbf{v}_j^\top ,
$$

which is a better estimator under the low-rank assumption, and $k$ becomes a tuning parameter whose optimal value a theoretical analysis can identify. The lecture adds two applications. For *mixtures*, two groups centred at different points create a lot of variance along the line through the two centres, so projecting onto the leading component is a standard first step for separating clusters (Exercise 14 shows when this fails). For *networks*, the adjacency matrix of a graph with a few communities looks like a low-rank matrix plus noise, and the same eigenvector methods apply; outside statistics they are called spectral methods or the SVD.

> **Warning: what PCA cannot do**
>
> PCA finds *linear* projections that preserve *variance*. Both choices can fail. Variance is only a proxy for "information": the lecture notes that a direction in which the points form two tight clumps far apart has large variance and is chosen, which is good for clusters, but a well-separated pair of groups can also hide in a low-variance direction (Exercise 14). Curved structures are not captured by any linear projection; the lecture mentions t-SNE as an alternative with a different definition of information. Variances depend on units (Section 14.8). And beyond the course, a few gross outliers can dominate $S$ and hence the leading components.

## 14.10 PCA, regression and the singular value decomposition

### The design matrix again

The PCA lecture begins exactly where regression ended: with a matrix $\mathbb{X}$ whose rows are observations and whose columns are variables. In Chapter 11 the matrix $\mathbb{X}^\top\mathbb{X}$ appeared in the normal equations; here its centred version $\mathbb{X}^\top H\mathbb{X} = nS$ is the object we diagonalise. The connection is more than notational.

> **Theorem 14.14 (PCA through the singular value decomposition)**
>
> Beyond the course: write the centred data matrix as $H\mathbb{X} = U\Delta V^\top$ (a singular value decomposition), where $U$ is $n \times r$ and $V$ is $d \times r$ with orthonormal columns, $r = \mathrm{rank}(H\mathbb{X})$, and $\Delta = \mathrm{diag}(\delta_1, \ldots, \delta_r)$ with $\delta_1 \ge \cdots \ge \delta_r > 0$. Then $S = V\big(\Delta^2/n\big)V^\top$. So the principal components are the right singular vectors $\mathbf{v}_j$ (columns of $V$), the nonzero eigenvalues are $\lambda_j = \delta_j^2/n$, and the centred scores of the $n$ points on component $j$ form the vector $H\mathbb{X}\mathbf{v}_j = \delta_j\mathbf{u}_j$.

**Proof.** By Theorem 14.3, $nS = (H\mathbb{X})^\top(H\mathbb{X}) = V\Delta U^\top U\Delta V^\top = V\Delta^2V^\top$, using $U^\top U = I_r$. Then $S\mathbf{v}_j = V(\Delta^2/n)V^\top\mathbf{v}_j = (\delta_j^2/n)\mathbf{v}_j$ because $V^\top\mathbf{v}_j = \mathbf{e}_j$. Finally $H\mathbb{X}\mathbf{v}_j = U\Delta V^\top\mathbf{v}_j = U\Delta\mathbf{e}_j = \delta_j\mathbf{u}_j$. ∎

This is how PCA is computed in practice: the SVD of the centred data is numerically more accurate than forming $S$ first. It also explains the lecture's remark that statisticians say "PCA" where others say "spectral methods" or "SVD".

### Why small eigenvalues hurt regression

Consider the linear model of Chapter 11 with an intercept and centred covariates, so that the slope estimator is $\hat\beta = (\mathbb{X}_c^\top\mathbb{X}_c)^{-1}\mathbb{X}_c^\top\mathbf{Y}$ with $\mathbb{X}_c = H\mathbb{X}$ and, under homoscedastic noise of variance $\sigma^2$, covariance matrix $\sigma^2(\mathbb{X}_c^\top\mathbb{X}_c)^{-1}$ (Theorem 11.10). Since $\mathbb{X}_c^\top\mathbb{X}_c = nS = \sum_j n\lambda_j\mathbf{v}_j\mathbf{v}_j^\top$,

$$
\mathrm{Cov}(\hat\beta) = \sigma^2(nS)^{-1} = \frac{\sigma^2}{n}\sum_{j=1}^d\frac1{\lambda_j}\mathbf{v}_j\mathbf{v}_j^\top , \qquad \mathrm{Var}(\mathbf{v}_j^\top\hat\beta) = \frac{\sigma^2}{n\lambda_j} ,
$$

assuming all $\lambda_j > 0$. (The inverse of $\sum_j c_j\mathbf{v}_j\mathbf{v}_j^\top$ with orthonormal $\mathbf{v}_j$ is $\sum_j c_j^{-1}\mathbf{v}_j\mathbf{v}_j^\top$, as multiplying the two shows.) So the combination of coefficients along a low-variance direction of the design is estimated badly: the design hardly varies in that direction, so the data say little about the slope along it. For the quiz design of Worked example 14.2, used as a regression design, $\mathrm{Var}(\mathbf{v}_1^\top\hat\beta) = \sigma^2/130$ while $\mathrm{Var}(\mathbf{v}_2^\top\hat\beta) = \sigma^2/30$, more than four times larger. When some $\lambda_j$ is zero, as always when $d \ge n$, the inverse does not exist and least squares is not unique (Chapter 12).

### Principal component regression

The lecture's remedy, **principal component regression** (PCR), is to regress $\mathbf{Y}$ not on all $d$ covariates but on the first $k$ principal component scores, the columns of $\mathbb{Z} = H\mathbb{X}P_k$. Because these columns are orthogonal with $\mathbb{Z}^\top\mathbb{Z} = P_k^\top(nS)P_k = n\,\mathrm{diag}(\lambda_1, \ldots, \lambda_k)$, the least squares problem splits into $k$ separate one-variable problems:

$$
\hat\gamma_j = \frac{(H\mathbb{X}\mathbf{v}_j)^\top\mathbf{Y}}{n\lambda_j}, \quad j = 1, \ldots, k, \qquad \hat\beta^{\mathrm{PCR}} = P_k\hat{\boldsymbol\gamma} = \sum_{j=1}^k\hat\gamma_j\mathbf{v}_j .
$$

PCR discards exactly the directions with the largest variances $\sigma^2/(n\lambda_j)$; it trades a bias (the true $\beta$ may have a component along the discarded directions) for a large reduction in variance, in the spirit of Chapter 3's bias-variance decomposition. It works when $d > n$, which is how it is used for gene data, and the lecture mentions values such as $k = 10$. The choice of $k$ is again a tuning problem.

## 14.11 Exercises

1. **(Concept)** A study records $d = 8$ variables for $n = 50$ individuals. Give the sizes of $\mathbb{X}$, $\bar{\mathbf{X}}$, $\mathbf{1}$, $H$, $S$, $P$, $P_3$ and $\mathbf{Y}_i = P_3^\top\mathbf{X}_i$. Which of $\mathbb{X}\mathbb{X}^\top$ and $\mathbb{X}^\top\mathbb{X}$ appears in $S$, and why can the other not? How many distinct numbers does $S$ contain? How many pairwise scatter plots does $k = 4$ require?
2. **(Computation)** A random vector $\mathbf{X} = (X^1, X^2)$ takes the four values $(0, 0)$, $(1, 0)$, $(1, 2)$, $(2, 2)$ with probability $\frac14$ each. (a) Compute $\boldsymbol\mu$ and $\Sigma$ by both formulas of Theorem 14.1. (b) Compute $\mathrm{Var}(X^1 - X^2)$ and $\mathrm{Var}(2X^1 + X^2)$ from $\Sigma$, and check them directly. (c) Find the eigenvalues of $\Sigma$, the direction of maximal variance, and the proportion of variance it explains.
3. **(Computation)** For the four points $(1, 2)$, $(3, 1)$, $(4, 5)$, $(0, 4)$: (a) compute $\bar{\mathbf{X}}$ and $S$ from the centred points and from the raw formula; (b) write down $H$ and check the first column of $H\mathbb{X}$; (c) find the principal components and the proportion of variance explained by the first; (d) repeat (c) with the divisor $n - 1$ and comment. Is PCA useful for this cloud?
4. **(Proof)** (Adapted from Problem Set 10, Problem 3.) Let $\mathbf{X} \in \mathbb{R}^p$ have covariance matrix $\Sigma$ and let $A$ be $q \times p$. (a) Using the first formula of Theorem 14.1, prove that $\mathrm{Cov}(A\mathbf{X}) = A\Sigma A^\top$. (b) Prove that if $q > p$, then $\mathrm{Cov}(A\mathbf{X})$ is not invertible; illustrate with $p = 1$, $A = (1, 1)^\top$. (c) Deduce $\mathrm{Var}(\mathbf{u}^\top\mathbf{X})$ for $\mathbf{u} \in \mathbb{R}^p$.
5. **(Proof)** (Adapted from Problem Set 10, Problem 3.) (a) Using the data-matrix formula $S = \frac1n\mathbb{X}^\top H\mathbb{X}$, prove that the sample covariance matrix of $B\mathbf{X}_1, \ldots, B\mathbf{X}_n$ is $BSB^\top$. (b) Deduce the sample variance of $\mathbf{u}^\top\mathbf{X}_1, \ldots, \mathbf{u}^\top\mathbf{X}_n$. (c) Show that the sample correlation matrix, with entries $r_{jk} = s_{jk}/\sqrt{s_{jj}s_{kk}}$, is of the form $BSB^\top$, and compute it for the quiz data of Worked example 14.2.
6. **(Proof)** (Adapted from Problem Set 10, Problem 3.) Let $\mathbf{X} \in \mathbb{R}^d$ have mean $\boldsymbol\mu$ and covariance $\Sigma$, and $A \in \mathbb{R}^{k \times d}$. Prove that $\mathbb{E}[\mathbf{X}^\top A^\top A\mathbf{X}] = \|A\boldsymbol\mu\|^2 + \mathrm{Tr}(A\Sigma A^\top)$. Check it for $\boldsymbol\mu = (1, 2)$, $\Sigma = \begin{bmatrix} 2 & 1\\ 1 & 3\end{bmatrix}$ with $A = (1, 1)$ and with $A = I_2$.
7. **(Proof)** (Adapted from Problem Set 10, Problem 3.) (a) Prove that $S$ is PSD using only $S = \frac1n(H\mathbb{X})^\top(H\mathbb{X})$. (b) Show that for a PSD matrix, $S\mathbf{u} = 0$ if and only if $\mathbf{u}^\top S\mathbf{u} = 0$, and describe the null space of $S$ in terms of the data. (c) Explain why three points in $\mathbb{R}^3$ always have a singular $S$.
8. **(Computation)** For the points $(0, 1)$, $(1, 3)$, $(2, 5)$, $(3, 7)$, compute $S$, its eigenvalues and eigenvectors, and the proportion of variance explained by one component. Identify the line on which the points lie, and compute the four first-component scores.
9. **(Proof and computation)** Let $R(\rho) = (1 - \rho)I_3 + \rho\,\mathbf{1}\mathbf{1}^\top$ be the $3 \times 3$ matrix with ones on the diagonal and $\rho$ elsewhere. (a) Find its eigenvalues and eigenvectors. (b) For which $\rho$ is it a valid covariance matrix? (c) For $\rho = 0.6$, what proportion of the variance does the first principal component explain? (d) What goes wrong for $\rho < 0$?
10. **(Proof)** (a) Prove that $\lambda_1 \ge \max_js_{jj}$ and $\lambda_d \le \min_js_{jj}$, and that $\lambda_1 \ge \frac1d\mathrm{Tr}(S)$. (b) Check the three inequalities on the matrix of Worked example 14.6. (c) Prove that the unit vectors attaining $\mathbf{u}^\top S\mathbf{u} = \lambda_1$ are exactly the unit vectors of the eigenspace of $\lambda_1$.
11. **(Proof)** (a) Prove that $\mathrm{Tr}(QSQ^\top) = \mathrm{Tr}(S)$ for every orthogonal $Q$, and interpret it. (b) Prove that $\sum_j\lambda_j^2 = \sum_{j,k}s_{jk}^2$ and check it on the quiz matrix. (c) Prove that $\mathrm{Tr}(U^\top SU)$ depends only on the subspace spanned by the orthonormal columns of $U$, not on the choice of basis.
12. **(Computation)** Let $S = \begin{bmatrix} 3 & 1 & 0\\ 1 & 3 & 0\\ 0 & 0 & 1\end{bmatrix}$. (a) Find its spectral decomposition. (b) Give the proportions of explained variance for $k = 1, 2$ and the $k$ chosen with $\alpha = 0.2$. (c) For a centred observation $\mathbf{c} = (2, 0, 1)$, compute its scores, its reconstruction with $k = 2$, and its squared reconstruction error.
13. **(Application)** A PCA of $d = 10$ variables gives eigenvalues $5.0, 2.4, 1.3, 0.9, 0.5, 0.4, 0.3, 0.1, 0.07, 0.03$. (a) Compute the cumulative proportions of explained variance. (b) Which $k$ does the criterion choose for $\alpha = 0.2$, $0.1$ and $0.05$? (c) Where would you place the elbow of the scree plot, and why is the answer debatable? (d) How many pairwise plots would $k = 4$ require? (e) If $n$ were only 20, why might these proportions be optimistic?
14. **(Application and proof)** Two groups. Let $Z = \pm1$ with probability $\frac12$ each, and $\mathbf{X} = \mathbf{m} + \frac Z2\boldsymbol\Delta + \boldsymbol\varepsilon$, where $\boldsymbol\varepsilon$ is independent of $Z$ with mean 0 and covariance $\Sigma_w$. The two groups have centres $\mathbf{m} \pm \frac12\boldsymbol\Delta$. (a) Prove $\mathrm{Cov}(\mathbf{X}) = \Sigma_w + \frac14\boldsymbol\Delta\boldsymbol\Delta^\top$. (b) If $\Sigma_w = \sigma^2I_d$, find the first principal component and its variance. (c) In $\mathbb{R}^2$ with $\Sigma_w = \mathrm{diag}(9, 1)$ and $\boldsymbol\Delta = (0, 4)$, does the first principal component separate the groups? (d) Same with $\boldsymbol\Delta = (0, 8)$.
15. **(Proof and computation)** (a) For the quiz data (Worked example 14.2), compute the mean squared perpendicular distance from the points to three lines through $\bar{\mathbf{X}}$: along $\mathbf{v}_1$, along $\mathbf{e}_1$, and along $(1, 1)/\sqrt2$. (b) Prove directly in $d = 2$, without Theorem 14.11, that the line along $\mathbf{v}_1$ is the best of all lines through $\bar{\mathbf{X}}$.
16. **(Concept and computation)** Units. (a) In the quiz data, quiz 1 is re-marked out of 2 instead of 20 (all its marks divided by 10). Compute the new sample covariance matrix, its first principal component and the proportion it explains, and compare with Worked example 14.4. (b) Compute the sample correlation matrix and its principal components, and show that they do not change under such rescalings.
17. **(Application)** High dimension in miniature. (a) Show that for $n = 2$ points in $\mathbb{R}^d$, $S = \frac14(\mathbf{X}_1 - \mathbf{X}_2)(\mathbf{X}_1 - \mathbf{X}_2)^\top$, and find its eigenvalues and leading eigenvector. (b) Compute them for $\mathbf{X}_1 = (1, 0, 2, 3)$, $\mathbf{X}_2 = (3, 2, 0, -1)$. (c) Verify Theorem 14.14 in this example by writing $H\mathbb{X}$ as $\delta\,\mathbf{u}\mathbf{v}^\top$. (d) Explain in one sentence why this leading eigenvector teaches us nothing about $\Sigma$.

### Solutions

> **Solution 14.1**
>
> $\mathbb{X}$ is $50 \times 8$; $\bar{\mathbf{X}} \in \mathbb{R}^8$; $\mathbf{1} \in \mathbb{R}^{50}$; $H$ is $50 \times 50$; $S$ and $P$ are $8 \times 8$; $P_3$ is $8 \times 3$; $\mathbf{Y}_i \in \mathbb{R}^3$.
>
> $S$ must be $d \times d = 8 \times 8$. $\mathbb{X}^\top\mathbb{X}$ is $(8 \times 50)(50 \times 8) = 8 \times 8$, while $\mathbb{X}\mathbb{X}^\top$ is $50 \times 50$, the matrix of inner products between observations, of the wrong size. For the same reason $H$, which sits between $\mathbb{X}^\top$ and $\mathbb{X}$, must be $50 \times 50$.
>
> $S$ is symmetric, so it is determined by its diagonal and the entries above it: $8 + \binom82 = 8 + 28 = 36 = \frac{8 \cdot 9}{2}$ numbers. With $k = 4$ there are $\binom42 = 6$ pairwise plots.

> **Solution 14.2**
>
> (a) $\boldsymbol\mu = \frac14(0 + 1 + 1 + 2,\ 0 + 0 + 2 + 2) = (1, 1)$. Second moments: $\mathbb{E}[(X^1)^2] = \frac14(0 + 1 + 1 + 4) = \frac32$, $\mathbb{E}[(X^2)^2] = \frac14(0 + 0 + 4 + 4) = 2$, $\mathbb{E}[X^1X^2] = \frac14(0 + 0 + 2 + 4) = \frac32$. First formula: $\Sigma = \begin{bmatrix} 3/2 & 3/2\\ 3/2 & 2\end{bmatrix} - \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix} = \begin{bmatrix} 1/2 & 1/2\\ 1/2 & 1\end{bmatrix}$. Second formula: the centred values are $(-1, -1)$, $(0, -1)$, $(0, 1)$, $(1, 1)$, so $\sigma_{11} = \frac14(1 + 0 + 0 + 1) = \frac12$, $\sigma_{22} = \frac14(1 + 1 + 1 + 1) = 1$, $\sigma_{12} = \frac14(1 + 0 + 0 + 1) = \frac12$. The same.
>
> (b) With $\mathbf{u} = (1, -1)$: $\mathbf{u}^\top\Sigma\mathbf{u} = \frac12 + 1 - 2 \cdot \frac12 = \frac12$. Directly, $X^1 - X^2$ takes the values $0, 1, -1, 0$, with mean 0 and variance $\frac14(0 + 1 + 1 + 0) = \frac12$. With $\mathbf{u} = (2, 1)$: $4 \cdot \frac12 + 1 + 2 \cdot 2 \cdot 1 \cdot \frac12 = 2 + 1 + 2 = 5$. Directly, $2X^1 + X^2$ takes the values $0, 2, 4, 6$, with mean 3 and variance $\frac14(9 + 1 + 1 + 9) = 5$.
>
> (c) Trace $\frac32$, determinant $\frac12 - \frac14 = \frac14$, so $\lambda = \frac34 \pm \sqrt{\frac9{16} - \frac14} = \frac34 \pm \frac{\sqrt5}{4}$: $\lambda_1 = \frac{3 + \sqrt5}{4} \approx 1.309$ and $\lambda_2 = \frac{3 - \sqrt5}{4} \approx 0.191$. An eigenvector for $\lambda_1$ is $(b, \lambda_1 - a) = \big(\frac12, \frac{1 + \sqrt5}{4}\big)$, proportional to $\big(1, \frac{1 + \sqrt5}2\big) \approx (1, 1.618)$; normalised, $\mathbf{v}_1 \approx (0.526, 0.851)$. (The ratio is the golden ratio, a pleasant accident.) Proportion explained: $\lambda_1/\frac32 = \frac{3 + \sqrt5}{6} \approx 0.873$.

> **Solution 14.3**
>
> (a) $\bar{\mathbf{X}} = \frac14(8, 12) = (2, 3)$; centred points $(-1, -1)$, $(1, -2)$, $(2, 2)$, $(-2, 1)$. Then $s_{11} = \frac14(1 + 1 + 4 + 4) = 2.5$, $s_{22} = \frac14(1 + 4 + 4 + 1) = 2.5$, $s_{12} = \frac14(1 - 2 + 4 - 2) = 0.25$. Raw: $\frac14(1 + 9 + 16 + 0) - 4 = 6.5 - 4 = 2.5$; $\frac14(4 + 1 + 25 + 16) - 9 = 11.5 - 9 = 2.5$; $\frac14(2 + 3 + 20 + 0) - 6 = 6.25 - 6 = 0.25$. So $S = \begin{bmatrix} 2.5 & 0.25\\ 0.25 & 2.5\end{bmatrix}$.
>
> (b) $H = I_4 - \frac14\mathbf{1}\mathbf{1}^\top$ has $\frac34$ on the diagonal and $-\frac14$ elsewhere. Its product with the first column $(1, 3, 4, 0)$ subtracts the mean 2 from each entry: $(-1, 1, 2, -2)$, the first column of the centred points. For example, the first entry is $\frac34 \cdot 1 - \frac14(3 + 4 + 0) = \frac34 - \frac74 = -1$.
>
> (c) With $a = c = 2.5$ and $b = 0.25$: $\lambda = 2.5 \pm 0.25$, so $\lambda_1 = 2.75$ with $\mathbf{v}_1 = (1, 1)/\sqrt2$ and $\lambda_2 = 2.25$ with $\mathbf{v}_2 = (1, -1)/\sqrt2$ (check: $S(1, 1) = (2.75, 2.75)$). Proportion: $2.75/5 = 0.55$.
>
> (d) With divisor 3, every entry is multiplied by $\frac43$: $\begin{bmatrix} 10/3 & 1/3\\ 1/3 & 10/3\end{bmatrix}$, eigenvalues $\frac{11}{3}$ and $3$, the same eigenvectors, and the same proportion $\frac{11/3}{20/3} = 0.55$.
>
> The cloud is nearly round: the first component explains only 55%, barely more than the 50% of an arbitrary direction in a perfectly round cloud. The two eigenvalues are close, so with a slightly different sample the leading direction could change completely (recall the remark after Theorem 14.13 about repeated eigenvalues). PCA offers little here.

> **Solution 14.4**
>
> (a) $\mathbb{E}[A\mathbf{X}] = A\boldsymbol\mu$. By the first formula applied to $A\mathbf{X}$, and since $(A\mathbf{X})(A\mathbf{X})^\top = A\mathbf{X}\mathbf{X}^\top A^\top$: $\mathrm{Cov}(A\mathbf{X}) = \mathbb{E}[A\mathbf{X}\mathbf{X}^\top A^\top] - A\boldsymbol\mu(A\boldsymbol\mu)^\top$, which equals $A\,\mathbb{E}[\mathbf{X}\mathbf{X}^\top]A^\top - A\boldsymbol\mu\boldsymbol\mu^\top A^\top$, which equals $A\big(\mathbb{E}[\mathbf{X}\mathbf{X}^\top] - \boldsymbol\mu\boldsymbol\mu^\top\big)A^\top = A\Sigma A^\top$. The deterministic matrices come out of the expectation because each entry of $AMA^\top$ is a fixed linear combination of entries of $M$.
>
> (b) $A$ has $p$ columns, so its column space has dimension at most $p$, and so has the column space of $A\Sigma A^\top = A(\Sigma A^\top)$, which is contained in it. A $q \times q$ matrix of rank at most $p < q$ is not invertible. Concretely, there is a nonzero $\mathbf{w} \in \mathbb{R}^q$ orthogonal to all columns of $A$, that is $A^\top\mathbf{w} = 0$, and then $A\Sigma A^\top\mathbf{w} = 0$. Example: for a scalar $X$ with variance $\sigma^2$, $A\mathbf{X} = (X, X)$ has covariance $\sigma^2\begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$, of determinant 0, and $\mathbf{w} = (1, -1)$: indeed $X - X = 0$ has variance 0.
>
> (c) Take $A = \mathbf{u}^\top$ ($q = 1$): $\mathrm{Var}(\mathbf{u}^\top\mathbf{X}) = \mathbf{u}^\top\Sigma\mathbf{u}$.

> **Solution 14.5**
>
> (a) The data matrix of the transformed points has rows $(B\mathbf{X}_i)^\top = \mathbf{X}_i^\top B^\top$, so it is $\mathbb{X}B^\top$. By Theorem 14.3 their sample covariance matrix is $\frac1n(\mathbb{X}B^\top)^\top H(\mathbb{X}B^\top) = B\big(\frac1n\mathbb{X}^\top H\mathbb{X}\big)B^\top = BSB^\top$.
>
> (b) With $B = \mathbf{u}^\top$, the sample variance of the $\mathbf{u}^\top\mathbf{X}_i$ is the $1 \times 1$ matrix $\mathbf{u}^\top S\mathbf{u}$.
>
> (c) Let $B = \mathrm{diag}(s_{11}^{-1/2}, \ldots, s_{dd}^{-1/2})$, assuming every $s_{jj} > 0$. Then $(BSB^\top)_{jk} = s_{jj}^{-1/2}s_{jk}s_{kk}^{-1/2} = r_{jk}$: the correlation matrix is the sample covariance matrix of the standardised variables. For the quiz data, $r_{12} = 8/\sqrt{22 \cdot 10} = 8/\sqrt{220} \approx 0.539$, so $R = \begin{bmatrix} 1 & 0.539\\ 0.539 & 1\end{bmatrix}$.

> **Solution 14.6**
>
> $\mathbf{X}^\top A^\top A\mathbf{X} = \|A\mathbf{X}\|^2$ is a number, so it equals its own trace, and $\mathrm{Tr}(\mathbf{a}^\top\mathbf{a}) = \mathrm{Tr}(\mathbf{a}\mathbf{a}^\top)$ for a column vector $\mathbf{a} = A\mathbf{X}$ (both equal $\sum_ja_j^2$). Hence $\|A\mathbf{X}\|^2 = \mathrm{Tr}(A\mathbf{X}\mathbf{X}^\top A^\top)$. The trace is linear, so it commutes with expectation:
>
> $\mathbb{E}\|A\mathbf{X}\|^2 = \mathrm{Tr}\big(A\,\mathbb{E}[\mathbf{X}\mathbf{X}^\top]A^\top\big) = \mathrm{Tr}\big(A(\Sigma + \boldsymbol\mu\boldsymbol\mu^\top)A^\top\big)$, and splitting the trace,
>
> $\mathrm{Tr}\big(A(\Sigma + \boldsymbol\mu\boldsymbol\mu^\top)A^\top\big) = \mathrm{Tr}(A\Sigma A^\top) + \mathrm{Tr}\big((A\boldsymbol\mu)(A\boldsymbol\mu)^\top\big) = \mathrm{Tr}(A\Sigma A^\top) + \|A\boldsymbol\mu\|^2$,
>
> using Theorem 14.1 in the form $\mathbb{E}[\mathbf{X}\mathbf{X}^\top] = \Sigma + \boldsymbol\mu\boldsymbol\mu^\top$.
>
> Check with $A = (1, 1)$: $\|A\boldsymbol\mu\|^2 = 3^2 = 9$ and $A\Sigma A^\top = 2 + 3 + 2 \cdot 1 = 7$, total 16. Directly, $\mathbb{E}[(X^1 + X^2)^2] = \mathrm{Var}(X^1 + X^2) + (\mathbb{E}[X^1 + X^2])^2 = 7 + 9 = 16$. With $A = I_2$: $\mathbb{E}\|\mathbf{X}\|^2 = \|\boldsymbol\mu\|^2 + \mathrm{Tr}(\Sigma) = 5 + 5 = 10$, which is also $\mathbb{E}[(X^1)^2] + \mathbb{E}[(X^2)^2] = (2 + 1) + (3 + 4) = 10$.

> **Solution 14.7**
>
> (a) $\mathbf{u}^\top S\mathbf{u} = \frac1n(H\mathbb{X}\mathbf{u})^\top(H\mathbb{X}\mathbf{u}) = \frac1n\|H\mathbb{X}\mathbf{u}\|^2 \ge 0$, and $S$ is symmetric because $(M^\top M)^\top = M^\top M$.
>
> (b) If $S\mathbf{u} = 0$ then $\mathbf{u}^\top S\mathbf{u} = 0$. Conversely, write $S = PDP^\top$ with $\lambda_j \ge 0$ and $\mathbf{b} = P^\top\mathbf{u}$. Then $0 = \mathbf{u}^\top S\mathbf{u} = \sum_j\lambda_jb_j^2$ forces $\lambda_jb_j = 0$ for every $j$, so $S\mathbf{u} = PD\mathbf{b} = 0$. (Alternatively: $\|H\mathbb{X}\mathbf{u}\| = 0$ gives $H\mathbb{X}\mathbf{u} = 0$ and $S\mathbf{u} = \frac1n\mathbb{X}^\top H(H\mathbb{X}\mathbf{u}) = 0$.) So the null space of $S$ is the set of $\mathbf{u}$ with $H\mathbb{X}\mathbf{u} = 0$, that is the directions $\mathbf{u}$ for which all the numbers $\mathbf{u}^\top\mathbf{X}_i$ are equal: the directions in which the cloud is completely flat.
>
> (c) By Theorem 14.5(d), $\mathrm{rank}(S) \le n - 1 = 2 < 3$. Geometrically, three points always lie in a plane, and the direction perpendicular to that plane has zero sample variance.

> **Solution 14.8**
>
> Mean $(1.5, 4)$; centred points $(-1.5, -3)$, $(-0.5, -1)$, $(0.5, 1)$, $(1.5, 3)$. $s_{11} = \frac14(2.25 + 0.25 + 0.25 + 2.25) = 1.25$, $s_{22} = \frac14(9 + 1 + 1 + 9) = 5$, $s_{12} = \frac14(4.5 + 0.5 + 0.5 + 4.5) = 2.5$. So $S = \begin{bmatrix} 1.25 & 2.5\\ 2.5 & 5\end{bmatrix}$, with trace 6.25 and determinant $6.25 - 6.25 = 0$. The eigenvalues are $6.25$ and $0$, with $\mathbf{v}_1 = (1, 2)/\sqrt5$ (check: $S(1, 2) = (6.25, 12.5) = 6.25(1, 2)$) and $\mathbf{v}_2 = (2, -1)/\sqrt5$ (check: $S(2, -1) = (0, 0)$). One component explains 100%.
>
> By Theorem 14.5(b) all points satisfy $2x - y = 2(1.5) - 4 = -1$, that is $y = 2x + 1$: indeed $1 = 0 + 1$, $3 = 2 + 1$, $5 = 4 + 1$, $7 = 6 + 1$. The scores $\mathbf{v}_1^\top\mathbf{c}_i$ are $(-1.5 - 6)/\sqrt5 = -1.5\sqrt5$, then $-0.5\sqrt5$, $0.5\sqrt5$, $1.5\sqrt5$ (about $-3.354, -1.118, 1.118, 3.354$). Their sample variance is $\frac14 \cdot 5(2.25 + 0.25 + 0.25 + 2.25) = 6.25 = \lambda_1$.

> **Solution 14.9**
>
> (a) $R(\rho)\mathbf{1} = (1 - \rho)\mathbf{1} + \rho\,\mathbf{1}(\mathbf{1}^\top\mathbf{1}) = (1 - \rho + 3\rho)\mathbf{1} = (1 + 2\rho)\mathbf{1}$, so $1 + 2\rho$ is an eigenvalue with unit eigenvector $\mathbf{1}/\sqrt3$. For any $\mathbf{w} \perp \mathbf{1}$, $R(\rho)\mathbf{w} = (1 - \rho)\mathbf{w} + \rho\,\mathbf{1}(\mathbf{1}^\top\mathbf{w}) = (1 - \rho)\mathbf{w}$, so $1 - \rho$ is an eigenvalue of multiplicity 2, with eigenspace the plane orthogonal to $\mathbf{1}$ (for instance $(1, -1, 0)/\sqrt2$ and $(1, 1, -2)/\sqrt6$). Check: the trace is $3 = (1 + 2\rho) + 2(1 - \rho)$.
>
> (b) A covariance matrix must be PSD (Theorem 14.5), and by Theorem 14.7 that means $1 + 2\rho \ge 0$ and $1 - \rho \ge 0$, so $-\frac12 \le \rho \le 1$. Conversely every such matrix is the covariance matrix of some random vector (for instance a Gaussian vector), so the condition is exactly right.
>
> (c) For $\rho = 0.6$: eigenvalues $2.2, 0.4, 0.4$; the first component, the equal-weight average direction $\mathbf{1}/\sqrt3$, explains $2.2/3 \approx 0.733$.
>
> (d) For $-\frac12 \le \rho < 0$ the largest eigenvalue is $1 - \rho$, repeated twice. The first principal direction is then not unique: any unit vector in the plane orthogonal to $\mathbf{1}$ maximises the variance (Theorem 14.9 and the remark after it), and only the plane, not a line, is determined by the data.

> **Solution 14.10**
>
> (a) Take $\mathbf{u} = \mathbf{e}_j$: $\mathbf{e}_j^\top S\mathbf{e}_j = s_{jj}$ lies between $\lambda_d$ and $\lambda_1$ by Theorem 14.9, for every $j$; hence $\lambda_d \le \min_js_{jj} \le \max_js_{jj} \le \lambda_1$. Also $\mathrm{Tr}(S) = \sum_j\lambda_j \le d\lambda_1$ (Theorem 14.12(a)), so $\lambda_1 \ge \frac1d\mathrm{Tr}(S)$: the leading eigenvalue is at least the average variance.
>
> (b) For $S = \begin{bmatrix} 29 & 22 & 4\\ 22 & 44 & 26\\ 4 & 26 & 53\end{bmatrix}$: $\lambda_1 = 81 \ge 53$, $\lambda_3 = 9 \le 29$, and $81 \ge 126/3 = 42$.
>
> (c) If $\|\mathbf{u}\| = 1$ and $\mathbf{u}^\top S\mathbf{u} = \lambda_1$, then with $\mathbf{b} = P^\top\mathbf{u}$, $0 = \lambda_1 - \sum_j\lambda_jb_j^2 = \sum_j(\lambda_1 - \lambda_j)b_j^2$. Each term is $\ge 0$, so $b_j = 0$ whenever $\lambda_j < \lambda_1$, and $\mathbf{u} = P\mathbf{b} = \sum_{j : \lambda_j = \lambda_1}b_j\mathbf{v}_j$ lies in the eigenspace of $\lambda_1$. Conversely every unit vector $\mathbf{u}$ of that eigenspace has $S\mathbf{u} = \lambda_1\mathbf{u}$, so $\mathbf{u}^\top S\mathbf{u} = \lambda_1$.

> **Solution 14.11**
>
> (a) $\mathrm{Tr}(QSQ^\top) = \mathrm{Tr}(SQ^\top Q) = \mathrm{Tr}(S)$, using $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$ with $A = Q$, $B = SQ^\top$. By Theorem 14.4, $QSQ^\top$ is the sample covariance matrix of the rotated points $Q\mathbf{X}_i$; so the total variance, the sum of the variances of all coordinates, does not depend on the orthonormal coordinate system. With $Q = P^\top$ this gives $\sum_js_{jj} = \sum_j\lambda_j$.
>
> (b) $\mathrm{Tr}(S^2) = \sum_j(S^2)_{jj} = \sum_{j,k}s_{jk}s_{kj} = \sum_{j,k}s_{jk}^2$ by symmetry. Also $S^2 = PDP^\top PDP^\top = PD^2P^\top$, so by (a) $\mathrm{Tr}(S^2) = \mathrm{Tr}(D^2) = \sum_j\lambda_j^2$. Quiz matrix: $26^2 + 6^2 = 676 + 36 = 712$ and $22^2 + 2 \cdot 8^2 + 10^2 = 484 + 128 + 100 = 712$.
>
> (c) If $U'$ has orthonormal columns spanning the same subspace, then each column of $U'$ is a combination of the columns of $U$, so $U' = UQ$ for a $k \times k$ matrix $Q$, and $I_k = U'^\top U' = Q^\top U^\top UQ = Q^\top Q$: $Q$ is orthogonal. Then $\mathrm{Tr}(U'^\top SU') = \mathrm{Tr}(Q^\top(U^\top SU)Q) = \mathrm{Tr}(U^\top SU\,QQ^\top) = \mathrm{Tr}(U^\top SU)$. This is why the analysts in the SPSS example could rotate their three components inside the same subspace without changing the variance explained.

> **Solution 14.12**
>
> (a) The matrix is block diagonal: a $2 \times 2$ block $\begin{bmatrix} 3 & 1\\ 1 & 3\end{bmatrix}$ and the entry 1. The block has eigenvalues $3 \pm 1$ with eigenvectors $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$. So $\lambda_1 = 4$, $\mathbf{v}_1 = (1, 1, 0)/\sqrt2$; $\lambda_2 = 2$, $\mathbf{v}_2 = (1, -1, 0)/\sqrt2$; $\lambda_3 = 1$, $\mathbf{v}_3 = (0, 0, 1)$. Check: $S(1, 1, 0) = (4, 4, 0)$, $S(1, -1, 0) = (2, -2, 0)$, $S(0, 0, 1) = (0, 0, 1)$; trace $7 = 4 + 2 + 1$.
>
> (b) Total variance 7. For $k = 1$: $4/7 \approx 0.571$; for $k = 2$: $6/7 \approx 0.857$. With $\alpha = 0.2$ the target is 0.8, so $k = 2$.
>
> (c) Scores: $\mathbf{v}_1^\top\mathbf{c} = 2/\sqrt2 = \sqrt2$, $\mathbf{v}_2^\top\mathbf{c} = \sqrt2$, $\mathbf{v}_3^\top\mathbf{c} = 1$. Reconstruction (centred) with $k = 2$: $\sqrt2\,\mathbf{v}_1 + \sqrt2\,\mathbf{v}_2 = (1, 1, 0) + (1, -1, 0) = (2, 0, 0)$. Error: $\mathbf{c} - (2, 0, 0) = (0, 0, 1)$, squared length 1, which is the square of the discarded score. (Averaged over a whole dataset with this $S$, the mean squared error would be $\lambda_3 = 1$.)

> **Solution 14.13**
>
> (a) The total is 11.0. Running sums: $5.0, 7.4, 8.7, 9.6, 10.1, 10.5, 10.8, 10.9, 10.97, 11.0$; proportions $0.455, 0.673, 0.791, 0.873, 0.918, 0.955, 0.982, 0.991, 0.997, 1.000$.
>
> (b) $\alpha = 0.2$ (target 0.8): $k = 3$ gives $0.791 < 0.8$, so $k = 4$. $\alpha = 0.1$ (target 0.9): $k = 4$ gives $0.873$, so $k = 5$ ($0.918$). $\alpha = 0.05$ (target 0.95): $k = 6$ ($0.955$).
>
> (c) The drops are $2.6, 1.1, 0.4, 0.4, 0.1, 0.1, 0.2, 0.03, 0.04$. The steep part ends around $j = 3$, but the decline continues gently from 0.9 to 0.3 before a second flattening after $j = 8$ (the last drop worth noticing is $0.3 \to 0.1$). One analyst would say $k = 3$, another $k = 4$ or $5$. The scree rule is an "experimental rule", in the course's words, not a theorem.
>
> (d) $\binom42 = 6$ plots.
>
> (e) With $n = 20$ and $d = 10$, $\gamma = d/n = 0.5$ is far from 0. Section 14.9 shows that sample eigenvalues are then biased (the top ones overestimate their population values, the bottom ones underestimate them), so the leading proportions computed from $S$ tend to overstate the proportions for $\Sigma$.

> **Solution 14.14**
>
> (a) $\frac Z2\boldsymbol\Delta$ and $\boldsymbol\varepsilon$ are independent, so the covariance of their sum is the sum of their covariances (the cross-covariance $\mathbb{E}[\frac Z2\boldsymbol\Delta\boldsymbol\varepsilon^\top] = \frac12\boldsymbol\Delta\,\mathbb{E}[Z]\,\mathbb{E}[\boldsymbol\varepsilon]^\top = 0$), and adding the constant $\mathbf{m}$ changes nothing. Since $\mathbb{E}[Z] = 0$ and $\mathrm{Var}(Z) = \mathbb{E}[Z^2] = 1$, Theorem 14.2 with the $d \times 1$ matrix $\frac12\boldsymbol\Delta$ gives $\mathrm{Cov}(\frac Z2\boldsymbol\Delta) = \frac14\boldsymbol\Delta\boldsymbol\Delta^\top$. Hence $\mathrm{Cov}(\mathbf{X}) = \Sigma_w + \frac14\boldsymbol\Delta\boldsymbol\Delta^\top$.
>
> (b) $\Sigma = \sigma^2I_d + \frac14\boldsymbol\Delta\boldsymbol\Delta^\top$. Then $\Sigma\boldsymbol\Delta = \big(\sigma^2 + \frac14\|\boldsymbol\Delta\|^2\big)\boldsymbol\Delta$, and $\Sigma\mathbf{w} = \sigma^2\mathbf{w}$ for $\mathbf{w} \perp \boldsymbol\Delta$. So the first principal component is $\boldsymbol\Delta/\|\boldsymbol\Delta\|$, the line through the two centres, with variance $\sigma^2 + \frac14\|\boldsymbol\Delta\|^2$; every other eigenvalue is $\sigma^2$.
>
> (c) $\Sigma = \mathrm{diag}(9, 1) + \frac14\begin{bmatrix} 0 & 0\\ 0 & 16\end{bmatrix} = \mathrm{diag}(9, 5)$. The first principal component is $\mathbf{e}_1$ (variance 9), but the two centres differ only in the second coordinate; projected on $\mathbf{e}_1$ the groups have the same mean and are completely mixed. PCA picks the noisy direction, not the informative one.
>
> (d) Now $\Sigma = \mathrm{diag}(9, 1 + 16) = \mathrm{diag}(9, 17)$, and the first component is $\mathbf{e}_2$. Projected on it, the groups are centred at $\pm4$ (relative to $\mathbf{m}$) with within-group standard deviation 1: well separated.

> **Solution 14.15**
>
> (a) By the identity in the proof of Theorem 14.12, the mean squared perpendicular distance to the line through $\bar{\mathbf{X}}$ along a unit vector $\mathbf{u}$ is $\mathrm{Tr}(S) - \mathbf{u}^\top S\mathbf{u} = 32 - \mathbf{u}^\top S\mathbf{u}$. Along $\mathbf{v}_1$: $32 - 26 = 6 = \lambda_2$. Along $\mathbf{e}_1$: $32 - 22 = 10$ (the perpendicular distances are the centred second coordinates, whose mean square is $s_{22} = 10$). Along $(1, 1)/\sqrt2$: $32 - 24 = 8$. Direct check for $\mathbf{v}_1$: the distance of a point to that line is the absolute value of its $\mathbf{v}_2$-score, and the mean square of $\sqrt5, \sqrt5, -2\sqrt5, 0, 0$ is $\frac15 \cdot 5 \cdot 6 = 6$.
>
> (b) For $\mathbf{u}(\theta) = (\cos\theta, \sin\theta)$ the mean squared distance is $32 - \mathbf{u}(\theta)^\top S\mathbf{u}(\theta) = 32 - 16 - 10\cos(2\theta - \varphi) = 16 - 10\cos(2\theta - \varphi)$ by Section 14.6. It is smallest, $16 - 10 = 6$, exactly when $\cos(2\theta - \varphi) = 1$, that is $\theta = \varphi/2$ (mod $180^\circ$), the direction of $\mathbf{v}_1$. For a general $2 \times 2$ matrix the same argument works with $\frac{a + c}2 + \sqrt{(\frac{a - c}2)^2 + b^2}\,\cos(2\theta - \varphi)$ in place of $16 + 10\cos(2\theta - \varphi)$, where $\varphi$ is the angle with $\cos\varphi \propto \frac{a - c}2$ and $\sin\varphi \propto b$.

> **Solution 14.16**
>
> (a) With $B = \mathrm{diag}(0.1, 1)$, Theorem 14.4 gives $S' = BSB^\top = \begin{bmatrix} 0.22 & 0.8\\ 0.8 & 10\end{bmatrix}$. Trace 10.22, determinant $2.2 - 0.64 = 1.56$, so $\lambda = 5.11 \pm\sqrt{5.11^2 - 1.56} = 5.11 \pm \sqrt{24.5521} \approx 5.11 \pm 4.955$: $\lambda_1 \approx 10.065$, $\lambda_2 \approx 0.155$. The eigenvector $(0.8, \lambda_1 - 0.22) \approx (0.8, 9.845)$ normalises to $\mathbf{v}_1 \approx (0.081, 0.997)$, only about $4.6^\circ$ from the second axis, and it explains $10.065/10.22 \approx 98.5\%$. Before rescaling, $\mathbf{v}_1 = (0.894, 0.447)$ leaned towards quiz 1 and explained $81.25\%$. Nothing about the students changed, only a unit, yet the "main direction of variation" swung from mostly quiz 1 to almost only quiz 2.
>
> (b) $R = \begin{bmatrix} 1 & r\\ r & 1\end{bmatrix}$ with $r = 8/\sqrt{220} \approx 0.539$. Its eigenvalues are $1 \pm r \approx 1.539$ and $0.461$, with eigenvectors $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$, and the first component explains $(1 + r)/2 \approx 0.770$. If variable $j$ is multiplied by $c_j > 0$, then $s_{jk}$ becomes $c_jc_ks_{jk}$ and $s_{jj}$ becomes $c_j^2s_{jj}$, so $r_{jk} = c_jc_ks_{jk}/(c_jc_k\sqrt{s_{jj}s_{kk}})$ is unchanged; hence so are its principal components.

> **Solution 14.17**
>
> (a) With $n = 2$, $\bar{\mathbf{X}} = \frac12(\mathbf{X}_1 + \mathbf{X}_2)$, so $\mathbf{X}_1 - \bar{\mathbf{X}} = \frac12\mathbf{a}$ and $\mathbf{X}_2 - \bar{\mathbf{X}} = -\frac12\mathbf{a}$ with $\mathbf{a} = \mathbf{X}_1 - \mathbf{X}_2$. Then $S = \frac12\big(\frac14\mathbf{a}\mathbf{a}^\top + \frac14\mathbf{a}\mathbf{a}^\top\big) = \frac14\mathbf{a}\mathbf{a}^\top$. It has rank one: $S\mathbf{a} = \frac14\|\mathbf{a}\|^2\mathbf{a}$ and $S\mathbf{w} = 0$ for $\mathbf{w} \perp \mathbf{a}$. So $\lambda_1 = \frac14\|\mathbf{a}\|^2$ with $\mathbf{v}_1 = \mathbf{a}/\|\mathbf{a}\|$, and all other eigenvalues are 0.
>
> (b) $\mathbf{a} = (-2, -2, 2, 4)$, $\|\mathbf{a}\|^2 = 4 + 4 + 4 + 16 = 28$, so $\lambda_1 = 7$ and $\mathbf{v}_1 = (-1, -1, 1, 2)/\sqrt7$ (or its negative); $\lambda_2 = \lambda_3 = \lambda_4 = 0$.
>
> (c) The rows of $H\mathbb{X}$ are $\frac12\mathbf{a}^\top$ and $-\frac12\mathbf{a}^\top$, so $H\mathbb{X} = \frac12(1, -1)^\top\mathbf{a}^\top = \delta\,\mathbf{u}\mathbf{v}^\top$ with $\mathbf{u} = (1, -1)/\sqrt2$, $\mathbf{v} = \mathbf{a}/\|\mathbf{a}\|$ and $\delta = \frac12\sqrt2\,\|\mathbf{a}\| = \sqrt{14}$. Theorem 14.14 predicts $\lambda_1 = \delta^2/n = 14/2 = 7$. It agrees.
>
> (d) Whatever $\Sigma$ is, the leading sample direction is simply the line through the two observed points, so it reflects the noise in two draws rather than any structure of the distribution.

## 14.12 Summary

PCA answers a question that every high-dimensional dataset raises: how can we look at $n$ points in $\mathbb{R}^d$ when $d$ is too large to draw? It projects the cloud onto a few orthogonal directions chosen so that the projected points stay as spread out as possible, with spread measured by variance. Three ingredients make this work. Statistics supplies the covariance matrix $\Sigma$ and its estimate $S$, and the key identity that $\mathbf{u}^\top S\mathbf{u}$ is the sample variance of the cloud in the direction $\mathbf{u}$. Because these are variances, $S$ and $\Sigma$ are symmetric positive semi-definite. Linear algebra supplies the spectral theorem $S = PDP^\top$, which rotates the coordinate system onto the principal axes of the cloud, where the coordinates are uncorrelated and their variances are the eigenvalues. Optimisation asks for the unit vector maximising $\mathbf{u}^\top S\mathbf{u}$; the spectral theorem answers it exactly: the maximum is $\lambda_1$, attained at $\mathbf{v}_1$, and the successive maximisers are the successive eigenvectors.

The algorithm is short: compute $S$, diagonalise it, keep the first $k$ eigenvectors and output $P_k^\top\mathbf{X}_i$. Choosing $k$ is a judgement: $k = 2$ or 3 for pictures, the elbow of the scree plot, or the smallest $k$ whose proportion of explained variance reaches $1 - \alpha$. As a statistical procedure, PCA is reliable when $n$ is much larger than $d$; when $d$ is comparable to $n$ or larger, sample eigenvalues and eigenvectors are biased or even meaningless, which motivates sparse PCA and low-rank estimation.

- $\Sigma = \mathbb{E}[\mathbf{X}\mathbf{X}^\top] - \boldsymbol\mu\boldsymbol\mu^\top$; $S = \frac1n\sum_i(\mathbf{X}_i - \bar{\mathbf{X}})(\mathbf{X}_i - \bar{\mathbf{X}})^\top = \frac1n\mathbb{X}^\top H\mathbb{X}$ with $H = I_n - \frac1n\mathbf{1}\mathbf{1}^\top$, a projection.
- $\mathrm{Cov}(A\mathbf{X} + \mathbf{b}) = A\Sigma A^\top$; $\mathrm{Var}(\mathbf{u}^\top\mathbf{X}) = \mathbf{u}^\top\Sigma\mathbf{u}$; the sample covariance of the $B\mathbf{X}_i$ is $BSB^\top$.
- $\Sigma$ and $S$ are PSD; $\mathbf{u}^\top S\mathbf{u} = 0$ means the points lie in a hyperplane orthogonal to $\mathbf{u}$; $\mathrm{rank}(S) \le \min(d, n - 1)$.
- Spectral theorem: $S = PDP^\top = \sum_j\lambda_j\mathbf{v}_j\mathbf{v}_j^\top$, $P$ orthogonal, $\lambda_1 \ge \cdots \ge \lambda_d \ge 0$; the coordinates $\mathbf{v}_j^\top\mathbf{X}_i$ are uncorrelated with variances $\lambda_j$.
- $\max_{\|\mathbf{u}\| = 1}\mathbf{u}^\top S\mathbf{u} = \lambda_1$ at $\mathbf{v}_1$; under $\mathbf{u} \perp \mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$ the maximum is $\lambda_k$ at $\mathbf{v}_k$; the best $k$-dimensional subspace keeps $\lambda_1 + \cdots + \lambda_k$ and loses $\lambda_{k+1} + \cdots + \lambda_d$.
- Choice of $k$: visualisation ($k = 2, 3$), scree plot elbow, or $(\lambda_1 + \cdots + \lambda_k)/\mathrm{Tr}(S) \ge 1 - \alpha$.
- PCA depends on units; it is consistent for fixed $d$ as $n \to \infty$, but in high dimension a spike is detectable only above $1 + \sqrt{d/n}$ (spiked model); principal component regression uses the scores as covariates.

## Sources

Course: MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Philippe Rigollet, [https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture notes, "Chapter 9: Principal Component Analysis (PCA)", slides 2 to 7 (data matrix, mean, covariance matrix and its two formulas, empirical mean and covariance, $\bar{\mathbf{X}} = \frac1n\mathbb{X}^\top\mathbf{1}$, $S = \frac1n\mathbb{X}^\top H\mathbb{X}$, $H$ as an orthogonal projector, $\mathbf{u}^\top\Sigma\mathbf{u}$ and $\mathbf{u}^\top S\mathbf{u}$ as variances, zero-variance directions, positive semi-definiteness, the spectral decomposition). Primary for Sections 14.2 to 14.5.
- Lecture notes, Chapter 9, slides 8 to 13 (heuristics of PCA, $D$ as the covariance of the $P^\top\mathbf{X}_i$, maximal spread along $\mathbf{v}_1$ and its proof, the main theorem on successive directions, the algorithm, the choice of $k$ by scree plot, by the explained-variance criterion and for visualisation). Primary for Sections 14.5 to 14.8.
- Lecture notes, Chapter 9, slides 14 to 16 (the gene-expression example of Novembre et al.; PCA beyond practice: consistency when $n \gg d$, sparse PCA when $n \ll d$, the low-rank estimator $S'$ and the tuning of $k$). Used in Sections 14.8 and 14.9.
- Lecture video transcript, first PCA lecture (Lecture 19 in the course outline): unsupervised setting, sub- and superscript conventions, outer products, the two covariance formulas, the proof of $\mathbb{X}^\top\mathbb{X} = \sum_i\mathbf{X}_i\mathbf{X}_i^\top$, the centring matrix and the correction of its dimension, variance of projections, the collision argument for using variance, the non-convex optimisation problem, the spectral theorem and its geometric meaning, non-negativity of eigenvalues. Used in Sections 14.1 to 14.6.
- Lecture video transcript, second PCA lecture (Lecture 20 in the course outline): recap and the patients example, non-uniqueness of the decomposition, the proof that $P^\top\mathbf{X}_i$ has covariance $D$, the proof that $\mathbf{v}_1$ maximises the variance, the second direction, the three ingredients (statistics, optimisation, linear algebra), the word-count example, the cost $k d^2$, pairwise plots, scree plot and explained variance, principal component regression, the gene example, consistency and random matrix theory, sparse PCA and the SPSS survey of doctors, mixtures, networks and spectral methods. Used in Sections 14.1 and 14.5 to 14.10.
- Problem Set 10, Problem 3 (covariance matrices: definition, sample covariance, positive semi-definiteness of both, covariance of $A\mathbf{X}$ and invertibility when $q > p$, variance of $\mathbf{u}^\top\mathbf{X}$, sample covariance of $B\mathbf{X}_i$, and $\mathbb{E}[\mathbf{X}^\top A^\top A\mathbf{X}] = \|A\boldsymbol\mu\|^2 + \mathrm{Tr}(A\Sigma A^\top)$). Theorems 14.2, 14.4 and 14.5 follow its structure; Exercises 4, 5, 6 and 7 are adapted from it; all solutions are the author's.
- Cross-references within this book: Chapter 2 (law of large numbers), Chapter 3 (bias-variance decomposition, Theorem 3.2), Chapter 6 (Fisher information as a covariance matrix), Chapter 11 (design matrix, least squares, projection matrices, Theorems 11.6 and 11.10), Chapter 12 (rank deficiency and the Lasso).

Supplementary (beyond the course, marked in the text): all datasets, worked examples and exercises; Ky Fan's maximum principle (Theorem 14.11), K. Fan, "On a theorem of Weyl concerning eigenvalues of linear transformations I", *Proceedings of the National Academy of Sciences* 35 (1949); the reconstruction-error identity (Theorem 14.12); the SVD route (Theorem 14.14); the variance formula along eigen-directions and the form of the PCR estimator; the units warning and correlation-matrix PCA; the spiked-model limits of J. Baik, G. Ben Arous and S. Péché, "Phase transition of the largest eigenvalue for nonnull complex sample covariance matrices", *Annals of Probability* 33 (2005); J. Baik and J. W. Silverstein, "Eigenvalues of large sample covariance matrices of spiked population models", *Journal of Multivariate Analysis* 97 (2006); D. Paul, "Asymptotics of sample eigenstructure for a large dimensional spiked covariance model", *Statistica Sinica* 17 (2007); F. Benaych-Georges and R. R. Nadakuditi, "The eigenvalues and eigenvectors of finite, low rank perturbations of large random matrices", *Advances in Mathematics* 227 (2011); the Marchenko–Pastur law, V. A. Marchenko and L. A. Pastur, *Mathematics of the USSR-Sbornik* 1 (1967); Weyl's inequality and the Davis–Kahan theorem, C. Davis and W. M. Kahan, *SIAM Journal on Numerical Analysis* 7 (1970); G. Strang, *Introduction to Linear Algebra* (Wellesley-Cambridge Press), for a proof of the spectral theorem. The gene example: J. Novembre et al., "Genes mirror geography within Europe", *Nature* 456 (2008), 98 to 101, as cited on the course slide.

