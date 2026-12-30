## 8.1 Nine yields that move as one

The US Treasury publishes a yield for each of many maturities: 3 months, 6 months, 1, 2, 3, 5, 7, 10 and 20 years, and more. A risk manager holding bonds across that curve faces nine numbers that change every day. To estimate the risk of the book she needs the variance of every yield change and the covariance of every pair: 9 variances and 36 covariances, 45 numbers in all, re-estimated as markets evolve. A trader who wants to bet that long rates will rise *relative to* short rates needs to know which combination of bonds isolates that bet from the far larger moves in which all rates rise and fall together.

Both problems have the same structure. The nine yield changes are not nine independent sources of risk. Plot a few days of yield curves (the course reading does exactly this for the first six business days of 2001) and you see whole curves shifting up and down, tilting a little, bending a little. Most of the day-to-day motion seems to be driven by very few hidden movements. The question is how to *find* those movements from the data, how to measure how much of the variance each one explains, and how to use them.

**Principal component analysis** (PCA) is the answer that the course develops in Lecture 9, given by guest lecturer Stefan Andreev, a fixed-income quantitative researcher, together with Peter Kempthorne's reading "Principal Components Analysis in Finance: Modeling the Dynamics of Interest Rates" and its sample R code. The lecture's slides state the goal in one line: find the linear combinations of the input variables that describe most of the variance of the data set. For the 2001–2005 Treasury data analysed in the R note, one combination, a nearly parallel shift of the curve, carries 84.8% of the total variance of daily yield changes; three combinations carry 97.0%.

The mathematics is the eigen-decomposition of a covariance matrix, which Chapter 2 (Section 2.13) prepared. This chapter builds the whole method on it: why the eigenvectors of the covariance matrix are the directions of maximal variance, how to compute them from data (directly or by the singular value decomposition), how to choose between covariance and correlation, how to read the factors of the yield curve as *level*, *slope* and *curvature*, and how practitioners turn factors into hedges and trades. Along the way we prove the special case from Problem Set 2: when every covariance is positive, the first principal component is a "market factor" with all weights positive.

## 8.2 Reducing dimension: the picture before the algebra

### Data that only looks two-dimensional

Lecture 9 opens with a toy model that the lecturer says he keeps in his head whenever he uses PCA. Take a one-dimensional data set, a list of numbers $t_1, \ldots, t_n$. Make it look two-dimensional by writing each number as the point $(t_i, 0)$: the points lie on the $x$-axis. Rotate the cloud by 45 degrees and the points lie on the diagonal $y = x$; rotate by 90 degrees and they lie on the $y$-axis. Each point now has two coordinates, but there is only one number's worth of information in it.

PCA, applied to any of the three clouds, reports two things: the direction along which the data are spread (the $x$-axis, the diagonal, the $y$-axis), and the fact that the spread in the perpendicular direction is zero. The first direction is the **first principal component**, PC1. Writing the new coordinate as a combination $z = ax + by$ of the old ones, the coefficients $a$ and $b$ are the **loadings** of the principal component. For the diagonal cloud the loadings are proportional to $(1, 1)$, normalised to length one: $a = b = 1/\sqrt2$.

Now add a little noise perpendicular to the line. The lecture's second picture does this. PCA returns the same first direction, and the perpendicular direction, PC2, now carries a small variance instead of zero. Projecting each point onto PC1 throws away the PC2 coordinate; the lecture describes this as using PCA to remove noise while keeping the essential feature of the data.

> **Key idea: PCA is a rotation**
>
> PCA does not invent new data. It rotates the coordinate axes, around the origin, so that the first axis points along the direction of greatest variance, the second along the greatest remaining variance at right angles to the first, and so on. Each new axis comes with a number, the variance of the data along it. Few large variances and many tiny ones mean the data are effectively low-dimensional.

The analogy of a rotation is exact for the geometry but breaks in one respect: a rotation treats all directions alike, while PCA *ranks* directions. And it ranks them by variance alone. Whether the direction of largest variance is economically interesting is a separate question that the mathematics cannot answer.

### Why the cloud must be centred first

A rotation turns points around the origin. If the cloud sits far from the origin, the "direction of greatest spread measured from the origin" is simply the direction of the cloud's centre, and says nothing about how the points are spread around their average. The lecturer stresses that this mistake is surprisingly common: someone feeds stock *prices*, always large and positive, into PCA and finds nothing useful. The cure is to subtract the mean of each variable first (to **demean**, or centre, the data). Exercise 1 shows the failure with three points.

In finance there is a second reason to work with *changes* rather than levels. The lecture puts it plainly: money is made from how prices change after a position is taken, not from the level of the price. So the inputs to PCA are returns, log returns or yield changes, which are roughly centred to begin with, and are demeaned exactly before use.

### PCA is not regression

Slide 8 of the lecture compares three lines through the same cloud: the least-squares regression of $y$ on $x$, the regression of $x$ on $y$, and the PC1 line. They differ because they minimise different errors. Regression of $y$ on $x$ minimises vertical distances: $x$ is treated as known and $y$ as the variable to be predicted. Regression of $x$ on $y$ minimises horizontal distances. The PC1 line minimises *perpendicular* distances, treating both coordinates on the same footing. Section 8.4 proves this. As the lecturer says, PCA is unsupervised: no variable is dependent and none is independent, and no causal direction is implied. If the task is to predict $y$ from $x$, regression is the right tool; if the task is to describe how $x$ and $y$ move together, PCA is.

To make the comparison concrete, take two variables with variances $\sigma_{xx} = 25$, $\sigma_{yy} = 18$ and covariance $\sigma_{xy} = 12$. (Think of them as daily changes, in basis points, of a 2-year and a 10-year yield; one **basis point**, bp, is 0.01 percentage point.) The regression line of $y$ on $x$ has slope $\sigma_{xy}/\sigma_{xx} = 12/25 = 0.48$, the least-squares slope of Chapter 6. The regression of $x$ on $y$ has slope $\sigma_{xy}/\sigma_{yy} = 12/18$ in the form $x = (2/3)y$, which drawn in the $(x, y)$ plane is the line $y = 1.5x$. Worked example 8.1 below shows that the PC1 direction is $(0.8, 0.6)$, a line of slope $0.6/0.8 = 0.75$. The PC1 slope lies between the two regression slopes, and Exercise 7 proves that it always does when the covariance is positive.

<!-- visual:f8-1 -->

The figure shows the ellipse on which the data would be concentrated if they were normally distributed with this covariance matrix, together with the three lines. Notice that the two regression lines are not even the same line: which variable you call "dependent" changes the answer. The PC1 line runs along the long axis of the ellipse, and the PC2 axis is the short axis, at right angles to it.

## 8.3 The covariance matrix and its spectral decomposition

### Random vectors and their covariance

Let $\mathbf{X} = (X_1, \ldots, X_p)^{\top}$ be a vector of $p$ random variables: the returns of $p$ assets over a day, or the changes of $p$ yields. Its **mean vector** is $\boldsymbol\mu = E[\mathbf{X}] = (\mu_1, \ldots, \mu_p)^{\top}$ and its **covariance matrix** is the $p$ by $p$ matrix $\Sigma$ with entries

$$
\Sigma_{ij} = \sigma_{ij} = \mathrm{Cov}(X_i, X_j) = E\big[(X_i - \mu_i)(X_j - \mu_j)\big], \qquad 1 \le i, j \le p .
$$

In matrix form, $\Sigma = E[(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^{\top}]$: the expectation of a column vector times a row vector, a $p$ by $p$ matrix. The diagonal entries $\sigma_{ii}$ are the variances; the off-diagonal entries are covariances. Since $\mathrm{Cov}(X_i, X_j) = \mathrm{Cov}(X_j, X_i)$, the matrix is **symmetric**: $\Sigma^{\top} = \Sigma$.

A portfolio with fixed weights $\mathbf{w} = (w_1, \ldots, w_p)^{\top}$ has return $Y = \sum_i w_iX_i = \mathbf{w}^{\top}\mathbf{X}$. Problem Set 2 (Problem 3) asks for its mean and variance. The mean is $E[Y] = \sum_i w_iE[X_i] = \mathbf{w}^{\top}\boldsymbol\mu$ by linearity of expectation. For the variance, $Y - E[Y] = \mathbf{w}^{\top}(\mathbf{X} - \boldsymbol\mu)$, a single number, which equals its own transpose $(\mathbf{X} - \boldsymbol\mu)^{\top}\mathbf{w}$. So

$$
\mathrm{Var}(Y) = E\big[\mathbf{w}^{\top}(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^{\top}\mathbf{w}\big] = \mathbf{w}^{\top}E\big[(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^{\top}\big]\mathbf{w} = \mathbf{w}^{\top}\Sigma\mathbf{w} ,
$$

where the constant vectors $\mathbf{w}^{\top}$ and $\mathbf{w}$ come out of the expectation because expectation is linear. Written out, $\mathbf{w}^{\top}\Sigma\mathbf{w} = \sum_i\sum_j w_iw_j\sigma_{ij}$. Since a variance is never negative, $\mathbf{w}^{\top}\Sigma\mathbf{w} \ge 0$ for every $\mathbf{w}$: **every covariance matrix is positive semidefinite**. This is part (b) of the same problem, and Chapter 2 (Section 2.13) gave the same argument.

### The spectral theorem, recalled

Chapter 2 (Theorem 2.6, the course's "Key Theorem") proved what we need about real symmetric matrices: their eigenvalues are real, and there is an orthonormal basis of eigenvectors. Applied to $\Sigma$, with Theorem 2.7 adding that the eigenvalues of a positive semidefinite matrix are nonnegative:

> **Theorem 8.1 (spectral decomposition of a covariance matrix)**
>
> Let $\Sigma$ be a $p$ by $p$ covariance matrix. There is an orthogonal matrix $\Gamma = [\boldsymbol\gamma_1 \cdots \boldsymbol\gamma_p]$ (so $\Gamma^{\top}\Gamma = \Gamma\Gamma^{\top} = I$) and numbers $\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_p \ge 0$ such that $\Sigma\boldsymbol\gamma_k = \lambda_k\boldsymbol\gamma_k$ for each $k$, and $\Sigma = \Gamma\Lambda\Gamma^{\top} = \sum_{k=1}^{p}\lambda_k\boldsymbol\gamma_k\boldsymbol\gamma_k^{\top}$, where $\Lambda = \mathrm{diag}(\lambda_1, \ldots, \lambda_p)$.

The notation follows Kempthorne's Lecture 4 slides, which write $\Sigma = \Gamma\Lambda\Gamma'$; the guest lecture writes the eigenvector matrix as $W$ with columns $\mathbf{w}_k$. The two ways of writing the decomposition say the same thing. $\Gamma\Lambda\Gamma^{\top}$ says: rotate into eigenvector coordinates ($\Gamma^{\top}$), stretch each coordinate by $\lambda_k$ ($\Lambda$), rotate back ($\Gamma$). The sum says: $\Sigma$ is a weighted sum of $p$ rank-one matrices $\boldsymbol\gamma_k\boldsymbol\gamma_k^{\top}$, each a projection onto one eigenvector direction, with weights $\lambda_k$. To see that they agree, multiply out $\Gamma\Lambda\Gamma^{\top}$ by "columns times rows": column $k$ of $\Gamma\Lambda$ is $\lambda_k\boldsymbol\gamma_k$ and row $k$ of $\Gamma^{\top}$ is $\boldsymbol\gamma_k^{\top}$.

Ordering the eigenvalues from largest to smallest is a convention, and an essential one for PCA, because the order *is* the ranking of directions. The lecture's workflow slide says exactly this: order by decreasing eigenvalue.

### Total variance is the trace

The **total variance** of $\mathbf{X}$ is the sum of the variances of its components, $\sum_i\sigma_{ii} = \mathrm{tr}(\Sigma)$, the **trace** (sum of diagonal entries). The trace has the property $\mathrm{tr}(AB) = \mathrm{tr}(BA)$ whenever both products are square (both sides equal $\sum_{i,j}a_{ij}b_{ji}$). Hence

$$
\mathrm{tr}(\Sigma) = \mathrm{tr}(\Gamma\Lambda\Gamma^{\top}) = \mathrm{tr}(\Lambda\Gamma^{\top}\Gamma) = \mathrm{tr}(\Lambda) = \lambda_1 + \cdots + \lambda_p .
$$

The total variance is the sum of the eigenvalues. This is the identity behind every "percentage of variance explained" in this chapter: the $k$th eigenvalue's share is $\lambda_k/\sum_j\lambda_j$. (The lecture's slide 11 writes total variance as $\mathrm{tr}\,\Sigma = \mathrm{tr}(\Lambda)$; in the recorded lecture this is spoken of as the "product" of eigenvalues, but the slide's formula is the sum. The product of the eigenvalues is the determinant, a different quantity.)

> **Worked example 8.1: decomposing a 2 by 2 covariance matrix by hand**
>
> Daily changes of a 2-year and a 10-year yield, in basis points, have covariance matrix $\Sigma = \begin{bmatrix} 25 & 12\\ 12 & 18\end{bmatrix}$. So the 2-year yield change has standard deviation $\sqrt{25} = 5$ bp, the 10-year $\sqrt{18} \approx 4.243$ bp, and their correlation is $12/(5\sqrt{18}) \approx 0.566$.
>
> *Eigenvalues.* Solve $\det(\Sigma - \lambda I) = 0$: $(25 - \lambda)(18 - \lambda) - 12^2 = \lambda^2 - 43\lambda + (450 - 144) = \lambda^2 - 43\lambda + 306 = 0$. The discriminant is $43^2 - 4\cdot306 = 1849 - 1224 = 625 = 25^2$, so $\lambda = (43 \pm 25)/2$, giving $\lambda_1 = 34$ and $\lambda_2 = 9$. Check: the sum $34 + 9 = 43$ is the trace $25 + 18$, and the product $34\cdot9 = 306$ is the determinant.
>
> *Eigenvectors.* For $\lambda_1 = 34$, the first row of $(\Sigma - 34I)\mathbf{v} = \mathbf{0}$ reads $-9v_1 + 12v_2 = 0$, so $v_2 = 0.75v_1$. The vector $(4, 3)$ has length 5, so $\boldsymbol\gamma_1 = (0.8, 0.6)$. For $\lambda_2 = 9$: $16v_1 + 12v_2 = 0$, so $v_2 = -\tfrac43v_1$, and $\boldsymbol\gamma_2 = (-0.6, 0.8)$. They are orthogonal: $0.8(-0.6) + 0.6(0.8) = 0$.
>
> *Check.* $\Sigma\boldsymbol\gamma_1 = (25\cdot0.8 + 12\cdot0.6,\ 12\cdot0.8 + 18\cdot0.6) = (27.2, 20.4) = 34\,(0.8, 0.6)$.
>
> *Spectral decomposition.* $34\begin{bmatrix} 0.64 & 0.48\\ 0.48 & 0.36\end{bmatrix} + 9\begin{bmatrix} 0.36 & -0.48\\ -0.48 & 0.64\end{bmatrix} = \begin{bmatrix} 21.76 + 3.24 & 16.32 - 4.32\\ 16.32 - 4.32 & 12.24 + 5.76\end{bmatrix} = \begin{bmatrix} 25 & 12\\ 12 & 18\end{bmatrix}$.
>
> *Interpretation.* PC1 has loadings $(0.8, 0.6)$: both yields move in the same direction, the 2-year a bit more. Its variance is 34, standard deviation $\sqrt{34} \approx 5.831$ bp, and it explains $34/43 \approx 79.07\%$ of the total variance. PC2, with loadings $(-0.6, 0.8)$, is a tilt (short yield down, long yield up) with standard deviation 3 bp and $9/43 \approx 20.93\%$ of the variance. The PC1 axis makes the angle $\arctan(0.75) \approx 36.87$ degrees with the 2-year axis. Notice that PC1's standard deviation, 5.831 bp, exceeds that of either yield: a rotated axis can carry more variance than any original one.

## 8.4 PCA as an eigenvalue problem

### The optimisation problem

We now prove that the eigenvectors of $\Sigma$ are the answer to the question PCA asks. Let $\mathbf{X}$ have mean $\boldsymbol\mu$ and covariance $\Sigma$. A **normalised linear combination** of its components is $\mathbf{a}^{\top}\mathbf{X}$ with $\|\mathbf{a}\| = 1$, that is $\sum_i a_i^2 = 1$. The constraint matters: without it we could make the variance as large as we like by multiplying $\mathbf{a}$ by a big number. Geometrically, $\mathbf{a}^{\top}(\mathbf{X} - \boldsymbol\mu)$ is the coordinate of the centred point along the unit direction $\mathbf{a}$, and its variance is $\mathbf{a}^{\top}\Sigma\mathbf{a}$ by Section 8.3.

The guest lecture's math overview slide sets up the same objects for data: the projection of an observation $\mathbf{x}_i$ onto direction $\mathbf{w}_k$ is $\mathbf{x}_i\cdot\mathbf{w}_k = \sum_j x_{ij}w_{kj}$, and the variance of the data along $\mathbf{w}_k$ is $\mathbf{w}_k^{\top}\Sigma\mathbf{w}_k$. The slide on PCA intuition defines PCA as the orthogonal transformation that puts the greatest variance of any projection on the first coordinate, the second greatest on the second, and so on. Kempthorne's regression slides (Lecture 6) state the same thing as the maximisation property of principal component variables. The theorem makes it precise.

> **Theorem 8.2 (principal components maximise variance)**
>
> Let $\Sigma = \sum_k\lambda_k\boldsymbol\gamma_k\boldsymbol\gamma_k^{\top}$ with $\lambda_1 \ge \cdots \ge \lambda_p$ as in Theorem 8.1. (a) Over all unit vectors $\mathbf{a}$, $\mathbf{a}^{\top}\Sigma\mathbf{a} \le \lambda_1$, with equality when $\mathbf{a} = \boldsymbol\gamma_1$. (b) For $k \ge 2$, over all unit vectors $\mathbf{a}$ orthogonal to $\boldsymbol\gamma_1, \ldots, \boldsymbol\gamma_{k-1}$, $\mathbf{a}^{\top}\Sigma\mathbf{a} \le \lambda_k$, with equality when $\mathbf{a} = \boldsymbol\gamma_k$. (c) The **principal component variables** $Z_k = \boldsymbol\gamma_k^{\top}(\mathbf{X} - \boldsymbol\mu)$ have mean 0, variance $\lambda_k$, and are uncorrelated: $\mathrm{Cov}(Z_j, Z_k) = 0$ for $j \ne k$.

**Proof.** Because the $\boldsymbol\gamma_k$ form an orthonormal basis, any vector can be expanded in it: $\mathbf{a} = \sum_k c_k\boldsymbol\gamma_k$ with coordinates $c_k = \boldsymbol\gamma_k^{\top}\mathbf{a}$. (Take the dot product of the expansion with $\boldsymbol\gamma_j$; orthonormality kills every term except $c_j$.) In these coordinates the length is $\|\mathbf{a}\|^2 = \sum_k c_k^2$, by Pythagoras, and

$$
\Sigma\mathbf{a} = \sum_k c_k\Sigma\boldsymbol\gamma_k = \sum_k c_k\lambda_k\boldsymbol\gamma_k, \qquad \mathbf{a}^{\top}\Sigma\mathbf{a} = \Big(\sum_j c_j\boldsymbol\gamma_j\Big)^{\top}\Big(\sum_k c_k\lambda_k\boldsymbol\gamma_k\Big) = \sum_k\lambda_kc_k^2 .
$$

The variance along $\mathbf{a}$ is a weighted average of the eigenvalues, with weights $c_k^2 \ge 0$ that add up to 1 when $\|\mathbf{a}\| = 1$.

(a) A weighted average never exceeds the largest value averaged: $\sum_k\lambda_kc_k^2 \le \lambda_1\sum_kc_k^2 = \lambda_1$. For $\mathbf{a} = \boldsymbol\gamma_1$ the coordinates are $c_1 = 1$ and $c_k = 0$ otherwise, and the value is $\lambda_1$.

(b) If $\mathbf{a}$ is orthogonal to $\boldsymbol\gamma_1, \ldots, \boldsymbol\gamma_{k-1}$, then $c_1 = \cdots = c_{k-1} = 0$, so $\mathbf{a}^{\top}\Sigma\mathbf{a} = \sum_{j \ge k}\lambda_jc_j^2 \le \lambda_k\sum_{j\ge k}c_j^2 = \lambda_k$, with equality at $\mathbf{a} = \boldsymbol\gamma_k$.

(c) $E[Z_k] = \boldsymbol\gamma_k^{\top}E[\mathbf{X} - \boldsymbol\mu] = 0$. For the covariances, $\mathrm{Cov}(Z_j, Z_k) = E[\boldsymbol\gamma_j^{\top}(\mathbf{X} - \boldsymbol\mu)(\mathbf{X} - \boldsymbol\mu)^{\top}\boldsymbol\gamma_k] = \boldsymbol\gamma_j^{\top}\Sigma\boldsymbol\gamma_k = \lambda_k\boldsymbol\gamma_j^{\top}\boldsymbol\gamma_k$, which is $\lambda_k$ when $j = k$ and 0 otherwise. ∎

The proof also shows when the maximiser is unique. Equality in (a) needs $c_k = 0$ for every $k$ with $\lambda_k < \lambda_1$; so the maximisers are exactly the unit vectors in the eigenspace of $\lambda_1$. If $\lambda_1 > \lambda_2$ the maximiser is $\pm\boldsymbol\gamma_1$ and nothing else. If $\lambda_1 = \lambda_2$, every unit vector in a whole plane is a maximiser, and "the" first principal component is not defined. Keep this in mind: it is the mathematical root of the robustness warnings in Section 8.11.

### The same answer by Lagrange multipliers

Many textbooks derive PCA with calculus instead (this derivation is the author's supplement; the course slides state the maximisation property without it). Maximise $f(\mathbf{a}) = \mathbf{a}^{\top}\Sigma\mathbf{a}$ subject to $g(\mathbf{a}) = \mathbf{a}^{\top}\mathbf{a} - 1 = 0$. The gradient of $\mathbf{a}^{\top}\Sigma\mathbf{a}$ is $2\Sigma\mathbf{a}$ (differentiate $\sum_{i,j}a_ia_j\sigma_{ij}$ with respect to $a_m$: the terms with $i = m$ give $\sum_ja_j\sigma_{mj}$, those with $j = m$ give $\sum_ia_i\sigma_{im}$, and symmetry makes them equal), and the gradient of $\mathbf{a}^{\top}\mathbf{a}$ is $2\mathbf{a}$. At a constrained maximum the two gradients are parallel: $2\Sigma\mathbf{a} = 2\ell\mathbf{a}$ for a multiplier $\ell$. So every critical point is an eigenvector, $\Sigma\mathbf{a} = \ell\mathbf{a}$, and its variance is $\mathbf{a}^{\top}\Sigma\mathbf{a} = \ell\,\mathbf{a}^{\top}\mathbf{a} = \ell$. The best critical point is the eigenvector with the largest eigenvalue. The spectral proof above is cleaner because it shows directly that this critical point is the global maximum.

### Maximising variance is minimising perpendicular error

Why does the PC1 line minimise perpendicular distances, as Section 8.2 claimed? Centre the data so that $\boldsymbol\mu = \mathbf{0}$. Approximating $\mathbf{X}$ by its projection onto the line through the origin in direction $\mathbf{a}$ (unit length) gives $(\mathbf{a}^{\top}\mathbf{X})\mathbf{a}$. The error $\mathbf{X} - (\mathbf{a}^{\top}\mathbf{X})\mathbf{a}$ is perpendicular to $\mathbf{a}$, so by Pythagoras

$$
\|\mathbf{X}\|^2 = (\mathbf{a}^{\top}\mathbf{X})^2 + \big\|\mathbf{X} - (\mathbf{a}^{\top}\mathbf{X})\mathbf{a}\big\|^2 .
$$

Take expectations. $E\|\mathbf{X}\|^2 = \sum_iE[X_i^2] = \mathrm{tr}(\Sigma)$ and $E[(\mathbf{a}^{\top}\mathbf{X})^2] = \mathbf{a}^{\top}\Sigma\mathbf{a}$, so the mean squared perpendicular distance is $\mathrm{tr}(\Sigma) - \mathbf{a}^{\top}\Sigma\mathbf{a}$. The total is fixed; making the variance *along* the line as large as possible makes the error *across* it as small as possible. The minimum error is $\mathrm{tr}(\Sigma) - \lambda_1 = \lambda_2 + \cdots + \lambda_p$. More generally, approximating $\mathbf{X}$ by its projection onto the first $K$ principal directions leaves mean squared error $\lambda_{K+1} + \cdots + \lambda_p$, the variance in the discarded directions (Exercise 6).

This is the precise sense in which "PC1 explains 79% of the variance" in Worked example 8.1: replacing each observation by its PC1 projection keeps 79% of the total variance and leaves an error whose mean square is the other 21%, here $\lambda_2 = 9$ bp squared.

### Factor-model form

Kempthorne's Lecture 4 slides write the result as a model for $\mathbf{X}$. Since $\Gamma$ is orthogonal, $\mathbf{X} - \boldsymbol\mu = \Gamma\Gamma^{\top}(\mathbf{X} - \boldsymbol\mu) = \Gamma\mathbf{Z}$, where $\mathbf{Z} = (Z_1, \ldots, Z_p)^{\top}$ has $E[\mathbf{Z}] = \mathbf{0}$ and $\mathrm{Cov}(\mathbf{Z}) = \Lambda$. Partition $\Gamma = [\Gamma_1\ \Gamma_2]$, with $\Gamma_1$ holding the first $K$ eigenvectors, and split $\mathbf{Z}$ accordingly. Then

$$
\mathbf{X} = \boldsymbol\mu + \Gamma_1\mathbf{Z}_1 + \Gamma_2\mathbf{Z}_2 = \boldsymbol\mu + B\mathbf{f} + \boldsymbol\epsilon, \qquad B = \Gamma_1\ (p \times K),\quad \mathbf{f} = \mathbf{Z}_1,\quad \boldsymbol\epsilon = \Gamma_2\mathbf{Z}_2 .
$$

This looks like a linear factor model with $K$ factors $\mathbf{f}$ and factor loadings $B$. The slides point out the difference from a classical factor model: here $\mathrm{Cov}(\boldsymbol\epsilon) = \Gamma_2\Lambda_2\Gamma_2^{\top}$, which is not diagonal in general, so the residuals of different assets are correlated. PCA provides a factor *description*, exact and with uncorrelated factors, but not a model in which residual risks are independent across assets.

### Explore the geometry

The interactive below lets you set the three entries of a 2 by 2 covariance matrix and watch the principal axes. Start from the default $\sigma_{11} = 25$, $\sigma_{22} = 18$, $\sigma_{12} = 12$ of Worked example 8.1.

<!-- visual:i8-1 -->

Three experiments are worth doing. First, set $\sigma_{12} = 0$ and $\sigma_{11} > \sigma_{22}$: the principal axes snap onto the coordinate axes, because uncorrelated variables are already principal components. Second, set $\sigma_{11} = \sigma_{22}$ and vary $\sigma_{12}$: the PC1 axis stays at 45 degrees, whatever the size of the covariance, and only the variance split changes. Third, push $\sigma_{11}$ and $\sigma_{22}$ together with $\sigma_{12}$ near zero: the two eigenvalues approach each other, the readout warns that PC1 is ill-determined, and tiny changes of the entries swing the axes wildly. That last experiment is the toy version of the lecturer's warning that PCA "always gives you something", even when there is no dominant direction to find.

## 8.5 Computing PCA from data

### The workflow

In practice $\Sigma$ is unknown and must be estimated. The lecture's workflow slide lists the steps, and Kempthorne's Lecture 4 slide on empirical PCA gives the formulas. Suppose we observe $n$ days of $p$ variables and arrange them in an $n$ by $p$ **data matrix** $X_0$: row $i$ is the observation $\mathbf{x}_i^{\top}$ on day $i$, column $j$ is the history of variable $j$. (Statisticians put cases in rows; the course reading on yields puts them in columns, and Section 8.8 deals with the transpose.)

1. Transform the data to something as close as possible to multivariate normal, because for a normal distribution the mean and covariance describe everything. In finance: prices become returns or log returns; yields become yield changes.
2. Demean: subtract each column mean, $X = X_0 - \mathbf{1}\bar{\mathbf{x}}^{\top}$, where $\bar{\mathbf{x}}$ is the vector of column means and $\mathbf{1}$ the column of $n$ ones.
3. Optionally standardise each column to unit variance (Section 8.7). The lecture calls the choice one of the "hyperparameters" of PCA.
4. Compute the sample covariance matrix $S = \frac{1}{n-1}X^{\top}X$, a symmetric positive semidefinite $p$ by $p$ matrix.
5. Compute its eigenvalues $\hat\lambda_1 \ge \cdots \ge \hat\lambda_p$ and orthonormal eigenvectors $\hat{\boldsymbol\gamma}_k$, the **loadings**.
6. Compute the **scores** (the principal component variables on each day), $\mathbf{z}_k = X\hat{\boldsymbol\gamma}_k$, and report the proportions $\hat\lambda_k/\sum_j\hat\lambda_j$.

Two conventions for the divisor are in use. Dividing by $n - 1$ gives the unbiased sample covariance, used in the course reading and in R's `var()` and `cov()`. Kempthorne's Lecture 4 and Lecture 6 slides divide by $n$ (or $T$), and so does R's `princomp()`. The eigenvectors are identical under both conventions; the eigenvalues differ by the factor $(n-1)/n$, which is negligible for a long history and visible for a short one (Section 8.9).

Why is $S$ positive semidefinite? For any $\mathbf{w}$, $\mathbf{w}^{\top}X^{\top}X\mathbf{w} = (X\mathbf{w})^{\top}(X\mathbf{w}) = \|X\mathbf{w}\|^2 \ge 0$. The vector $X\mathbf{w}$ is the history of the portfolio $\mathbf{w}$, and $\|X\mathbf{w}\|^2/(n-1)$ is its sample variance.

### Why the scores are the right numbers

The score of day $i$ on component $k$ is $z_{ik} = \mathbf{x}_i^{\top}\hat{\boldsymbol\gamma}_k$: the coordinate of that day's centred observation along the $k$th principal axis. The sample version of Theorem 8.2(c) holds exactly: the sample variance of the scores $\mathbf{z}_k$ is $\frac{1}{n-1}\hat{\boldsymbol\gamma}_k^{\top}X^{\top}X\hat{\boldsymbol\gamma}_k = \hat\lambda_k$, and the sample covariance of $\mathbf{z}_j$ and $\mathbf{z}_k$ is $\hat{\boldsymbol\gamma}_j^{\top}S\hat{\boldsymbol\gamma}_k = 0$. The scores of different components are uncorrelated *by construction* within the sample used to estimate them. The lecture stresses that this need not remain true when the same loadings are applied to new data (Section 8.11).

Collect the scores in the $n$ by $p$ matrix $Z = X\hat\Gamma$. Because $\hat\Gamma$ is orthogonal, $X = Z\hat\Gamma^{\top}$: day $i$'s observation is rebuilt exactly as $\mathbf{x}_i = \sum_kz_{ik}\hat{\boldsymbol\gamma}_k$, and keeping only the first $K$ terms gives the best $K$-dimensional approximation. (Section 8.4 proves this optimality for $K = 1$ and computes the error for every $K$ in Exercise 6; that no other $K$-dimensional subspace does better is the Eckart–Young theorem, which we quote without proof.)

> **Worked example 8.2: a complete PCA of a small yield data set**
>
> Six days of changes (bp) in the 2-, 5- and 10-year yields are: day 1 $(5, 6, 5)$, day 2 $(-5, -4, -2)$, day 3 $(3, 4, 6)$, day 4 $(-2, -1, -1)$, day 5 $(6, 4, 2)$, day 6 $(-1, -3, -4)$.
>
> *Demean.* Each column sums to 6, so each mean is 1. Subtracting 1 everywhere gives the centred matrix $X$ with rows $(4, 5, 4)$, $(-6, -5, -3)$, $(2, 3, 5)$, $(-3, -2, -2)$, $(5, 3, 1)$, $(-2, -4, -5)$.
>
> *Covariance.* $X^{\top}X$ has entries such as $(X^{\top}X)_{11} = 16 + 36 + 4 + 9 + 25 + 4 = 94$ and $(X^{\top}X)_{12} = 20 + 30 + 6 + 6 + 15 + 8 = 85$; in full $X^{\top}X = \begin{bmatrix} 94 & 85 & 65\\ 85 & 88 & 77\\ 65 & 77 & 80\end{bmatrix}$. Dividing by $n - 1 = 5$: $S = \begin{bmatrix} 18.8 & 17 & 13\\ 17 & 17.6 & 15.4\\ 13 & 15.4 & 16\end{bmatrix}$. The total variance is $\mathrm{tr}(S) = 18.8 + 17.6 + 16 = 52.4$ bp squared.
>
> *Eigen-decomposition* (numerically, as any software does): $\hat\lambda_1 = 47.8619$, $\hat\lambda_2 = 4.3263$, $\hat\lambda_3 = 0.2119$, which add up to 52.4. Loadings: $\hat{\boldsymbol\gamma}_1 = (0.5920, 0.6041, 0.5335)$, $\hat{\boldsymbol\gamma}_2 = (-0.6774, 0.0144, 0.7354)$, $\hat{\boldsymbol\gamma}_3 = (0.4366, -0.7968, 0.4177)$.
>
> *Check one eigen-equation by hand.* First entry of $S\hat{\boldsymbol\gamma}_1$: $18.8(0.592005) + 17(0.604066) + 13(0.533512) = 11.1297 + 10.2691 + 6.9357 = 28.3345$, and $\hat\lambda_1\hat\gamma_{11} = 47.861871 \times 0.592005 = 28.3345$.
>
> *Proportions.* PC1 explains $47.8619/52.4 = 91.34\%$, PC2 $8.26\%$, PC3 $0.40\%$. PC1, with nearly equal positive loadings, is a near-parallel shift; PC2 (2-year down, 10-year up) is a tilt; PC3 ($+, -, +$) bends the curve.
>
> *Scores.* Day 1: $z_{11} = 4(0.592005) + 5(0.604066) + 4(0.533512) = 7.5224$. All six PC1 scores are $7.5224, -8.1729, 5.6638, -4.0512, 5.3057, -6.2678$; their sample variance is $47.8619 = \hat\lambda_1$, as it must be.
>
> *One-factor approximation.* Day 1 is approximated by $7.5224\,\hat{\boldsymbol\gamma}_1 = (4.4533, 4.5440, 4.0133)$, leaving the residual $(-0.4533, 0.4560, -0.0133)$. Over all six days the sum of squared residuals divided by $n - 1$ is $4.5381 = \hat\lambda_2 + \hat\lambda_3$, the variance the one-factor model throws away.

### The singular value decomposition shortcut

The lecture's slides recommend computing PCA by the singular value decomposition (SVD) of the centred data matrix, which avoids forming $X^{\top}X$. Chapter 2 (Theorem 2.8) proved that every real matrix has an SVD, and Chapter 6 (Section 6.11) used it for principal components regression. Write the $n$ by $p$ centred matrix (with $n \ge p$) as

$$
X = UDV^{\top}, \qquad U^{\top}U = I_p,\quad V^{\top}V = VV^{\top} = I_p,\quad D = \mathrm{diag}(d_1, \ldots, d_p),\ d_1 \ge \cdots \ge d_p \ge 0 .
$$

Then $X^{\top}X = VDU^{\top}UDV^{\top} = VD^2V^{\top}$, because $U^{\top}U = I$. Dividing by $n - 1$,

$$
S = V\,\frac{D^2}{n-1}\,V^{\top} .
$$

This is a spectral decomposition of $S$. Comparing with Theorem 8.1: the loadings are the right singular vectors, $\hat\Gamma = V$, and the eigenvalues are $\hat\lambda_k = d_k^2/(n-1)$. The scores are $Z = XV = UDV^{\top}V = UD$, so the $k$th score series is $d_k\mathbf{u}_k$. These are exactly the formulas of Kempthorne's slides (with divisor $n$) and of the lecture's slide 10 (written there as $\Sigma = X^{\top}X = W\Lambda W^{\top}$).

Why bother? The lecture's slide 10 compares costs: forming the covariance matrix from $n$ observations of $p$ variables costs on the order of $np^2$ operations, and the SVD route is efficient when $n \gg p$, which the slide notes is usually needed for meaningful results anyway. The more important advantage is numerical: squaring the data to form $X^{\top}X$ squares the ratio of largest to smallest singular value, and small eigenvalues lose precision. The lecturer adds a practical counterpoint: he likes to compute the covariance matrix anyway, because it is needed for other things.

### How many components can there be?

A centred data matrix with $n$ rows has rank at most $n - 1$, because its rows add up to the zero vector (the columns have mean zero). So at most $\min(n - 1, p)$ eigenvalues of $S$ can be nonzero. With six days of three yields there is no problem. The course reading, however, analyses five days of nine yields, and Section 8.8 shows that only four eigenvalues are nonzero there. A PCA can never find more independent directions of variation than the data contain.

### Signs are arbitrary

If $\Sigma\boldsymbol\gamma = \lambda\boldsymbol\gamma$ then also $\Sigma(-\boldsymbol\gamma) = \lambda(-\boldsymbol\gamma)$, and replacing $\boldsymbol\gamma_k$ by $-\boldsymbol\gamma_k$ leaves $\sum_k\lambda_k\boldsymbol\gamma_k\boldsymbol\gamma_k^{\top}$ unchanged, since the sign appears twice. Software therefore returns loadings with arbitrary signs, and the scores flip with them. The lecture's slide on European stock indices puts it in four words, "Sign does not matter!", and Problem Set 3 (Problem 4(a)) asks the reader to explain why. In this chapter we fix signs by convention: PC1 with positive loadings, later components as stated.

## 8.6 When every covariance is positive: the market factor

### The special case of Problem Set 2

In the toy example and in Worked example 8.2 the first principal component had all loadings of the same sign. That is no accident. Problem Set 2 (Problem 3) asks for a proof that whenever *every* entry of $\Sigma$ is positive, the largest eigenvalue is simple and its eigenvector can be chosen with all components positive. Covariance matrices of this kind are common in finance: Treasury yields of different maturities, stock indices of neighbouring countries, or stocks of one sector all tend to rise and fall together, so all their covariances are positive.

Chapter 2 (Theorem 2.9) proved the Perron–Frobenius theorem for positive matrices, which contains the result. For a *symmetric* matrix there is a much shorter proof that uses only Theorem 8.2, and we give it here.

> **Theorem 8.3 (the dominant component of a positive covariance matrix)**
>
> Let $\Sigma$ be a $p$ by $p$ covariance matrix with $\sigma_{ij} > 0$ for all $i, j$, and let $\lambda_{\max}$ be its largest eigenvalue. Then (i) $\lambda_{\max}$ has an eigenvector $\mathbf{v}$ with $v_i > 0$ for every $i$; (ii) $\lambda_{\max}$ has multiplicity 1, so every eigenvector for $\lambda_{\max}$ is a multiple of $\mathbf{v}$.

**Proof.** First, $\lambda_{\max} > 0$: by Theorem 8.2(a) it is at least $\mathbf{e}_1^{\top}\Sigma\mathbf{e}_1 = \sigma_{11} > 0$, where $\mathbf{e}_1 = (1, 0, \ldots, 0)$.

*Step 1: a nonnegative eigenvector is strictly positive.* Suppose $\mathbf{y} \ne \mathbf{0}$ has all $y_j \ge 0$ and $\Sigma\mathbf{y} = \lambda_{\max}\mathbf{y}$. Some $y_m > 0$. For every $i$, $(\Sigma\mathbf{y})_i = \sum_j\sigma_{ij}y_j \ge \sigma_{im}y_m > 0$, because every term is $\ge 0$ and the $m$th term is positive. So $y_i = (\Sigma\mathbf{y})_i/\lambda_{\max} > 0$ for all $i$.

*Step 2: existence.* Let $\mathbf{u}$ be any unit eigenvector for $\lambda_{\max}$, and let $|\mathbf{u}| = (|u_1|, \ldots, |u_p|)$, also a unit vector. Since $\sigma_{ij} > 0$ and $u_iu_j \le |u_i||u_j|$,

$$
\lambda_{\max} = \mathbf{u}^{\top}\Sigma\mathbf{u} = \sum_{i,j}\sigma_{ij}u_iu_j \le \sum_{i,j}\sigma_{ij}|u_i||u_j| = |\mathbf{u}|^{\top}\Sigma|\mathbf{u}| \le \lambda_{\max} .
$$

The last inequality is Theorem 8.2(a). So equality holds throughout, and $|\mathbf{u}|$ attains the maximum of $\mathbf{a}^{\top}\Sigma\mathbf{a}$ over unit vectors. By the remark after Theorem 8.2, the maximisers are exactly the unit vectors of the eigenspace of $\lambda_{\max}$, so $\Sigma|\mathbf{u}| = \lambda_{\max}|\mathbf{u}|$. By Step 1, $\mathbf{v} = |\mathbf{u}|$ has all entries positive. This proves (i).

*Step 3: multiplicity 1.* Suppose the eigenspace of $\lambda_{\max}$ had dimension at least 2. Then it would contain a unit vector $\mathbf{u}$ orthogonal to $\mathbf{v}$. Since $\sum_iu_iv_i = 0$ with every $v_i > 0$ and $\mathbf{u} \ne \mathbf{0}$, $\mathbf{u}$ has at least one negative and at least one positive entry. By Step 2, $|\mathbf{u}|$ is in the eigenspace too, and so is $\mathbf{y} = \mathbf{u} + |\mathbf{u}|$. The entries of $\mathbf{y}$ are $2u_i$ where $u_i > 0$ and 0 where $u_i \le 0$: $\mathbf{y}$ is nonnegative, nonzero (some $u_i > 0$), and has a zero entry (some $u_i < 0$). That contradicts Step 1. So the eigenspace is one-dimensional. ∎

The theorem needs *strictly* positive covariances. If some covariances are zero the conclusion can fail: for $\Sigma = \mathrm{diag}(2, 2)$ the largest eigenvalue 2 has multiplicity 2. And a covariance matrix with some *negative* entries can still have a positive first eigenvector (that is common in practice), but nothing guarantees it.

### The first principal component as a portfolio

Part (d) of the problem asks for a formula for PC1 and its mean and variance. With $\mathbf{v}$ the unit-length positive eigenvector of Theorem 8.3, the first principal component variable is the centred projection

$$
PC_1 = \mathbf{v}^{\top}(\mathbf{X} - \boldsymbol\mu) = \sum_{i=1}^{p}v_i(X_i - \mu_i), \qquad E[PC_1] = 0, \qquad \mathrm{Var}(PC_1) = \mathbf{v}^{\top}\Sigma\mathbf{v} = \lambda_{\max} ,
$$

by Theorem 8.2(c). If instead one uses the uncentred combination $\mathbf{v}^{\top}\mathbf{X}$, the mean is $\mathbf{v}^{\top}\boldsymbol\mu$ and the variance is still $\lambda_{\max}$, since adding a constant does not change a variance.

Read $\mathbf{v}$ as a portfolio: hold $v_i$ units of asset $i$. All weights are positive, so this portfolio goes up when the assets go up together. It is a **market factor**. In the lecture's European example (seven indices, January 2010 to September 2016, daily log returns) PC1 explains 89% of the variance with approximately equal loadings, and the slide interprets it as the "Euro Stocks" factor familiar from financial news. In yields, PC1 is the level of the curve. Note the normalisation: the loadings satisfy $\sum_iv_i^2 = 1$, not $\sum_iv_i = 1$, so the PC1 "portfolio" is not fully invested in the usual sense. To compare it with an index, rescale it to weights $v_i/\sum_jv_j$.

A useful idealisation shows how strongly a common correlation produces a market factor. If $p$ standardised assets all have the same correlation $\rho > 0$, the correlation matrix is $R = (1 - \rho)I + \rho\mathbf{1}\mathbf{1}^{\top}$. Then $R\mathbf{1} = (1 - \rho)\mathbf{1} + \rho p\mathbf{1}$, so $\mathbf{1}/\sqrt p$ is an eigenvector with eigenvalue $1 + (p - 1)\rho$; every vector orthogonal to $\mathbf{1}$ is an eigenvector with eigenvalue $1 - \rho$. The first component explains the fraction $(1 + (p-1)\rho)/p$ of the total variance $p$. For seven indices, a correlation of about 0.87 is enough to reproduce the lecture's 89% (Exercise 16). The idealisation is *beyond the course* and it hides all structure beyond PC1 (every other eigenvalue is equal, so PC2 is undefined); the real European data have a meaningful PC2, discussed in Section 8.10.

## 8.7 Covariance or correlation?

### The hyperparameter that changes the answer

The lecture's slide on data preparation calls the standardisation of variances "optional but important". Replacing each centred variable $X_j$ by $X_j/\sigma_j$, where $\sigma_j$ is its standard deviation, turns the covariance matrix into the **correlation matrix** $R$, with entries $\rho_{ij} = \sigma_{ij}/(\sigma_i\sigma_j)$ and ones on the diagonal. In matrix form $R = D_\sigma^{-1}\Sigma D_\sigma^{-1}$ with $D_\sigma = \mathrm{diag}(\sigma_1, \ldots, \sigma_p)$. PCA on standardised data is PCA of $R$.

The slide's guidance is:

- Without standardisation, PCA uses the covariance matrix: useful when all dimensions have the same units; PC1 maximises the actual variance explained; if variances are very unequal, PC1 is dominated by the variable with the largest variance.
- With standardisation, PCA uses the correlation matrix: used when the dimensions have different units; PC1 maximises the correlation explained.
- The choice depends on the context of the problem.

The lecturer's examples in the recording make the point memorable. Temperature in one city and air pressure in another have unrelated units; their relative variance is meaningless, so standardise. Grades on two quizzes are in the same units and their relative spread is meaningful, so perhaps do not. Yield changes of different maturities are all in basis points, and for the US Treasury example the lecturer did not normalise, because the relative volatilities of the points on the curve are themselves informative. He also admits that how to normalise is "very much the art of things", sometimes the subject of active research at his firm.

> **Worked example 8.3: one volatile variable swamps the covariance PCA**
>
> Two variables have standard deviations 10 and 1 and correlation 0.6, so $\Sigma = \begin{bmatrix} 100 & 6\\ 6 & 1\end{bmatrix}$ (the covariance is $0.6 \times 10 \times 1 = 6$).
>
> *Covariance PCA.* $\det(\Sigma - \lambda I) = \lambda^2 - 101\lambda + (100 - 36) = \lambda^2 - 101\lambda + 64$. So $\lambda = (101 \pm \sqrt{10201 - 256})/2 = (101 \pm \sqrt{9945})/2$, giving $\lambda_1 = 100.3623$ and $\lambda_2 = 0.6377$. The eigenvector for $\lambda_1$ satisfies $(100 - 100.3623)v_1 + 6v_2 = 0$, so $v_2 = 0.06039v_1$ and $\boldsymbol\gamma_1 = (0.9982, 0.0603)$ after normalising. PC1 explains $100.3623/101 = 99.37\%$ of the variance and is almost exactly the first variable alone. It says nothing about the strong correlation.
>
> *Correlation PCA.* $R = \begin{bmatrix} 1 & 0.6\\ 0.6 & 1\end{bmatrix}$ has eigenvalues $1 \pm 0.6$, that is 1.6 and 0.4, with eigenvectors $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$ (check: $R(1, 1) = (1.6, 1.6)$). PC1 explains $1.6/2 = 80\%$ of the standardised variance and weights the two variables equally.
>
> *Which is right?* Both are correct answers to different questions. If the two variables were positions in the same currency, the covariance answer tells you where your risk is: almost all in variable 1. If they were measurements in unrelated units, the correlation answer tells you that the two co-move strongly.

Two facts about the correlation case are worth stating once. First, the total variance of standardised data is $\mathrm{tr}(R) = p$, an integer, because every diagonal entry is 1. Problem Set 3 (Problem 4(e)) asks for exactly this check (Exercise 10). Second, a loading vector $\mathbf{g}$ of the correlation PCA is a portfolio of the *standardised* variables, $\sum_jg_jX_j/\sigma_j$; as a portfolio of the original variables it has weights $g_j/\sigma_j$.

For the European indices the lecture reports that the choice "matters little", mostly because the variances of the seven indices are similar. When the variances are equal, $R$ is a multiple of $\Sigma$ and the two analyses have identical eigenvectors.

## 8.8 PCA of the Treasury yield curve

### Why yields are the textbook case

The lecture calls the US bond market "a very common area of application of PCA in practice". Treasuries trade at maturities up to 30 years; they are very liquid, easily tradeable in large size, with a long history (the lecture's data come from the Federal Reserve's nominal yield curve). Yields of different maturities are highly correlated, and a bond's return is proportional to the change in its yield, to first order: by Chapter 1, a bond with modified duration $D$ has return about $-D\,\Delta y$. So a model of yield changes is a model of bond returns.

### The reading's six days

Kempthorne's reading builds the analysis on a tiny data set so that every number can be printed: nine constant-maturity Treasury yields (3 and 6 months, 1, 2, 3, 5, 7, 10 and 20 years) on the first six business days of 2001. The matrix $A_{00}$ holds the yields, with rows for tenors and columns for days. Differencing consecutive columns and multiplying by 100 gives $A_0$, the 9 by 5 matrix of daily yield changes in basis points; subtracting each row's mean gives $A$. Note the orientation: here *rows* are variables and *columns* are days, the transpose of Section 8.5. The R note comments on exactly this: its $X$ is the transpose of the reading's.

> **Worked example 8.4: reproducing the reading's PCA of six days of yields**
>
> *From yields to the matrix $A$.* The 3-month yield was 5.87, 5.69, 5.37, 5.12, 5.19, 5.24 percent on 2, 3, 4, 5, 8 and 9 January 2001. Its daily changes are $-0.18, -0.32, -0.25, +0.07, +0.05$ percent, that is $-18, -32, -25, 7, 5$ bp. Their mean is $-63/5 = -12.6$, and subtracting it gives the first row of $A$: $-5.4, -19.4, -12.4, 19.6, 17.6$. The other eight rows are built the same way; the 20-year row, for instance, is $14.6, -7.4, -7.4, 0.6, -0.4$. (The reading's Table 1 labels its yield columns with dates that differ from those of its $A_{00}$ listing; the numbers agree, and 6 and 7 January 2001 fell on a weekend.)
>
> *Singular values.* The SVD $A = UDV^{\top}$ has $d = (72.7708, 39.8586, 11.6953, 2.3899, 0)$.
>
> *Eigenvalues.* With rows as variables, the sample covariance of the nine tenors is $S = AA^{\top}/(n - 1)$ with $n = 5$ days, and its eigenvalues are $\lambda_k = d_k^2/4$: $72.7708^2/4 = 1323.90$, then 397.18, 34.20, 1.43 and 0, all in bp squared. Their sum is 1756.70.
>
> *Total variance check.* The sample variances of the nine rows are 313.30, 225.80, 199.50, 172.30, 195.80, 196.80, 193.70, 178.70, 80.80. For the 3-month row: $(5.4^2 + 19.4^2 + 12.4^2 + 19.6^2 + 17.6^2)/4 = (29.16 + 376.36 + 153.76 + 384.16 + 309.76)/4 = 1253.2/4 = 313.30$. The nine variances add up to 1756.70, the sum of the eigenvalues, as $\mathrm{tr}(S) = \mathrm{tr}(\Lambda)$ requires.
>
> *Proportions.* PC1: $1323.90/1756.70 = 75.36\%$; PC2: 22.61%; PC3: 1.95%; PC4: 0.08%. Cumulative: 75.36%, 97.97%, 99.92%, 100%. The standard deviation of PC1 is $\sqrt{1323.90} = 36.39$ bp, larger than that of any single tenor (the largest, 3 months, is $\sqrt{313.30} = 17.70$ bp).
>
> *Loadings* (columns of $U$, to two decimals): PC1 $(0.38, 0.34, 0.36, 0.35, 0.37, 0.35, 0.32, 0.30, 0.18)$, all positive; PC2 $(0.53, 0.44, 0.26, -0.03, -0.13, -0.29, -0.37, -0.38, -0.28)$, positive at the short end and negative at the long end; PC3 $(-0.48, -0.05, 0.23, 0.46, 0.43, 0.12, -0.23, -0.35, -0.36)$, negative at both ends and positive in the middle.
>
> *Scores.* The PC1 scores on the five days are $d_1\mathbf{v}_1 = 72.7708 \times (0.3740, -0.5162, -0.5634, 0.2361, 0.4695) = (27.22, -37.57, -41.00, 17.18, 34.17)$: the level rose on day 1, fell on days 2 and 3 and rose on days 4 and 5, exactly as the reading describes. The PC2 scores are $(-31.67, -4.51, 3.05, 18.51, 14.62)$: since PC2 loads positively on short tenors, the short-minus-long spread fell on days 1 and 2 and rose on days 3 to 5.

Why is the fifth eigenvalue exactly zero? Each row of $A$ has mean zero, which says $A\mathbf{1} = \mathbf{0}$ for the vector $\mathbf{1}$ of five ones. So $\mathbf{1}/\sqrt5 = (0.4472, \ldots, 0.4472)$ is a right singular vector with singular value 0, and indeed the reading's fifth column of $V$ is $0.4472136$ in every entry. Five days give only four independent day-to-day changes once the mean is removed, and nine tenors cannot reveal more than four directions. The reading remarks that real applications would use far more days (about 252 business days per year), and notes the "curious fact" that larger data sets give principal components with the same structure and interpretation as these five days.

### Level, slope and curvature

The reading names the first three components by the shape of their loadings:

- **PC1, level**: all loadings positive and similar. Its daily value is a weighted sum of all nine yield changes; it measures parallel shifts of the curve.
- **PC2, slope** (the reading says *spread*): loadings of one sign at short tenors and the opposite sign at long tenors; its daily value is the difference between a weighted sum of short-tenor and of long-tenor changes. It measures steepening and flattening.
- **PC3, curvature**: loadings negative at both ends and positive in the middle; it is a second difference, the difference between two first differences (mid minus short, and long minus mid). It measures how much the curve bends.

The R note repeats the analysis for the five years 2001–2005: $n = 1247$ daily changes of the same nine yields. Its SVD of the centred $1247$ by 9 matrix has singular values $5.6888548, 1.8798646, 1.0543847, \ldots$ (yield changes in percent), so the eigenvalues are $d_k^2/1246$. In basis points squared (multiply by $100^2$) they are $259.74, 28.36, 8.92, 3.65, 1.81, 1.25, 0.92, 0.81, 0.66$, with total 306.13 bp squared. The proportions are 84.85%, 9.26%, 2.91%, cumulative 84.85%, 94.11%, 97.02%. The loadings, to two decimals, are in the table.

| Tenor | 3M | 6M | 1Y | 2Y | 3Y | 5Y | 7Y | 10Y | 20Y |
|---|---|---|---|---|---|---|---|---|---|
| PC1 | 0.11 | 0.16 | 0.25 | 0.39 | 0.42 | 0.42 | 0.40 | 0.37 | 0.31 |
| PC2 | −0.52 | −0.48 | −0.41 | −0.21 | −0.09 | 0.11 | 0.23 | 0.28 | 0.36 |
| PC3 | −0.54 | −0.25 | 0.05 | 0.48 | 0.40 | 0.03 | −0.15 | −0.27 | −0.39 |
| Std. dev. (bp/day) | 3.84 | 3.83 | 4.83 | 6.59 | 6.94 | 6.89 | 6.64 | 6.25 | 5.58 |

The last row, the standard deviations of the nine yield changes, comes from the R note's column variances (0.001475386 for the 3-month yield, in percent squared, is 14.75 bp squared, a standard deviation of 3.84 bp). The PC2 signs are the reverse of the six-day reading's: as Section 8.5 explained, signs are arbitrary, and here PC2 is positive at the long end, so a positive PC2 score is a steepening.

<!-- visual:f8-2 -->

The figure plots the three loading vectors against tenor. Look at three features. The level factor is not flat: its loadings are small at 3 and 6 months and largest at 3 to 5 years, because over 2001–2005 the shortest yields moved least. The slope factor crosses zero between 3 and 5 years. The curvature factor has its peak at 2 to 3 years, so the "belly" of the curve in this sample is short; Section 8.10 shows why that matters when trading.

The lecturer's own analysis, on Federal Reserve data with a rolling two-year look-back window, finds the same three shapes on every date he plots, and offers a macroeconomic reading of them. The front end of the curve is governed by the central bank, so short yields are usually less volatile than long ones, and the PC1 loading rises from the front end before levelling out. The maturity at which it levels out moved with policy: very short before the 2008 crisis, much longer when the Federal Reserve promised low rates for a long time after it, falling again before Covid, jumping once more after the Covid response. Where the bottom of PC3 sits (sometimes near 10 years, sometimes near 5 or 15) is another regime indicator. In his data the first factor explains roughly 85–90% of the variance and the second between 5% and 10%, and the top three explain 99% in-sample.

<!-- visual:f8-3 -->

The **scree plot** in the figure shows the proportions of variance for both data sets of the course. It is the picture the lecturer says to look at before trusting any loadings: the eigenvalues should decay fast and be well separated. He recommends plotting eigenvalues on a logarithmic scale over time; ideally successive factors differ by an order of magnitude and their curves never cross.

### Build a yield-curve move from factors

Every daily change of the nine yields can be written exactly as $\Delta\mathbf{y} = \sum_kz_k\boldsymbol\gamma_k$, and approximately with the first three terms. The interactive lets you set the three scores and see the resulting move of the curve.

<!-- visual:i8-2 -->

With the default PC1 score of 10 and the others zero, the curve shifts up by $10 \times 0.1095 = 1.09$ bp at 3 months (the table's 0.11 is this loading rounded) and by about 4.2 bp at 3 to 5 years: a "parallel" move that is not quite parallel. Add a PC2 score and the long end moves against the short end; add PC3 and the 2- to 3-year sector moves against both ends. Because the scores are uncorrelated with variances 259.74, 28.36 and 8.92 bp squared, a typical day has a PC1 score of about $\pm16$, a PC2 score of about $\pm5.3$ and a PC3 score of about $\pm3.0$.

## 8.9 Sample R code for PCA

The course supplies "Sample R Code" for the reading and its five-year extension. Its steps are short, and every line has a mathematical meaning from Section 8.5. The listing below follows the same steps with the same function names (`diff`, `svd`, `princomp`, `screeplot`); it assumes a matrix `yields` with one row per day and one column per tenor, in percent, such as the FRED series DGS3MO to DGS20 used by the course.

```r
# 1. Daily yield changes (rows = days, columns = tenors), in percent
X0 <- diff(yields)
# 2. Demean each column
X  <- sweep(X0, 2, colMeans(X0))
# 3. Singular value decomposition: X = U D V'
X.svd <- svd(X)
d <- X.svd$d                  # singular values
V <- X.svd$v                  # loadings: column k = PC k
# 4. Eigenvalues of the sample covariance (divisor n - 1)
n      <- nrow(X)
lambda <- d^2 / (n - 1)
sum(lambda); sum(apply(X, 2, var))     # total variance, computed two ways
round(100 * lambda / sum(lambda), 2)   # percent of variance by PC
# 5. Scores (PC variables), one column per PC: X V = U D
PC <- X.svd$u %*% diag(d)
plot(cumsum(PC[, 1]), type = "l", ylab = "PC 1", main = "Cumulative level")
# 6. The built-in routine
X.pc <- princomp(X)
summary(X.pc); X.pc$loadings; screeplot(X.pc)
```

The R note runs these steps on the 2001–2005 data and prints the checks of step 4: the sum of the nine column variances and $\sum_kd_k^2/(n - 1)$ are both 0.03061289 (percent squared). It then plots the daily scores of PC1 and PC2 and their cumulative sums. The cumulative sum of a score series is a running total of the level (or slope) moves, so it traces the history of the factor itself: the note reads off that the level of rates fell over the first half of 2001–2005 and then rose, while the spread rose early and fell over the last third of the period.

Three details of the built-in `princomp()` output trip up beginners, and the R note's output shows all three.

- `princomp()` divides by $n$, not $n - 1$. Its first standard deviation is 0.1610985, which is $\sqrt{d_1^2/n} = \sqrt{5.6888548^2/1247}$; the $n - 1$ version is $\sqrt{5.6888548^2/1246} = 0.161163$. The proportions of variance are unaffected (84.85% either way).
- When printing loadings, R leaves blank any entry smaller than 0.1 in absolute value. The blank for the 1-year yield in Comp.3 is the loading 0.048, not a missing value.
- The rows "SS loadings 1.000" and "Proportion Var 0.111" under the loadings are *not* the variance explained. They are the sum of squared loadings of each column, which is 1 for every unit eigenvector, and that sum divided by $p = 9$. The variance explained is in `summary()`.

The signs of `princomp()` loadings can differ from those of `svd()` for the same data, as they do here for PC2 and PC3; by Section 8.5 this is immaterial. For readers who prefer Python, which the guest lecture uses in its accompanying notebook, the core is three lines with NumPy: `X = X0 - X0.mean(axis=0)`, then `U, d, Vt = np.linalg.svd(X, full_matrices=False)`, then `lam = np.square(d) / (len(X) - 1)`; the loadings are the rows of `Vt`.

## 8.10 Using the factors: portfolios, hedges and diversity

### Principal components are portfolios

The lecture's slide on PC portfolios makes the central practical point: an eigenvector is a set of weights on the columns of the data matrix, so it *is* a portfolio, and the transformation $Z = X\Gamma$ (equivalently $X = Z\Gamma^{\top}$) maps between the space of instruments and the space of principal components. A position held in the instruments has, through this map, an exposure to each factor.

To make this precise for bonds we adopt the lecture's bond-math convention. A position of "\$1 dv01" in a bond is the notional for which a 1 bp rise in that bond's yield changes the position's value by \$1 (dv01 is the dollar value of one basis point, the PV01 of Chapter 7). We describe a curve portfolio by its yield-space weights $\mathbf{h} = (h_1, \ldots, h_p)$: the portfolio gains $h_j$ dollars for each 1 bp rise in yield $j$. Then the daily profit is

$$
\text{P\&L} = \mathbf{h}^{\top}\Delta\mathbf{y} = \mathbf{h}^{\top}\sum_kz_k\boldsymbol\gamma_k = \sum_k(\mathbf{h}^{\top}\boldsymbol\gamma_k)\,z_k .
$$

The number $e_k = \mathbf{h}^{\top}\boldsymbol\gamma_k$ is the portfolio's **exposure to factor $k$**, and since the scores are uncorrelated with variances $\lambda_k$, the P&L variance is $\mathbf{h}^{\top}\Sigma\mathbf{h} = \sum_ke_k^2\lambda_k$. (In practice a long cash bond *loses* when its yield rises, so its $h_j$ is negative; signs flip, but none of the algebra below depends on them.)

### PC-neutral curve trades

Suppose you want to bet on the slope of the curve and nothing else. The lecture's recipe: given two instruments $x$ and $y$, find $\beta$ so that the portfolio $P = y - \beta x$ has zero weight on the first principal component. Its PC1 exposure is $\gamma_{y,1} - \beta\gamma_{x,1}$, which vanishes for

$$
\beta = \frac{\gamma_{y,1}}{\gamma_{x,1}} .
$$

The lecture's example is the 2s10s **steepener**: one leg in the 10-year bond, $\beta$ dv01 in the opposite direction in the 2-year, a portfolio that profits when the curve steepens (PC2 moves) and is neutral to PC1 moves.

For a pure curvature bet, take three instruments and the **butterfly** ("fly") $P = \beta_xx + \beta_zz - y$, with the middle maturity $y$ (the belly) against the two wings $x$ and $z$. Requiring zero exposure to PC1 and PC2 gives two linear equations,

$$
\begin{bmatrix} \gamma_{x,1} & \gamma_{z,1}\\ \gamma_{x,2} & \gamma_{z,2}\end{bmatrix}\begin{bmatrix}\beta_x\\ \beta_z\end{bmatrix} = \begin{bmatrix}\gamma_{y,1}\\ \gamma_{y,2}\end{bmatrix},
$$

which is the slide's formula. It has a unique solution when the 2 by 2 matrix is invertible, which fails only if the two wings have proportional (PC1, PC2) loadings. The lecture's example is the 2s10s30s fly, a bet on the belly outperforming, with one dollar of dv01 in the 10-year and $\beta$ dv01 in each wing. The lecturer adds that these structures trade in the market as standard products: "curves" (2s10s) and "flies" (2s10s30s).

> **Worked example 8.5: a steepener and two flies from the 2001–2005 loadings**
>
> Use the two-decimal loadings of Section 8.8 and the eigenvalues $\lambda_1, \lambda_2, \lambda_3 = 259.74, 28.36, 8.92$ bp squared.
>
> *The 2s10s steepener.* $\beta = \gamma_{10,1}/\gamma_{2,1} = 0.37/0.39 = 0.9487$. With $\mathbf{h} = (+1 \text{ on } 10\text{y}, -0.9487 \text{ on } 2\text{y})$, the exposures are: PC1 $0.37 - 0.9487(0.39) = 0$; PC2 $0.28 - 0.9487(-0.21) = 0.4792$; PC3 $-0.27 - 0.9487(0.48) = -0.7254$. The three-factor variance is $0.4792^2(28.36) + 0.7254^2(8.92) = 11.21$, a standard deviation of \$3.35 per day per \$1 dv01. Using the full nine-factor covariance matrix rebuilt from the R note (unrounded loadings, all nine eigenvalues), the variance is 12.37 and the standard deviation \$3.52, against \$6.25 for the 10-year leg alone. PC2 supplies 52.8% of the steepener's variance and PC3 37.8%: in this sample a 2s10s steepener is also a sizeable curvature bet, because the 2-year sits at the peak of PC3.
>
> *A 3m/2y/20y fly.* Wings 3-month and 20-year, belly 2-year. The system is $0.11\beta_x + 0.31\beta_z = 0.39$, $-0.52\beta_x + 0.36\beta_z = -0.21$. The determinant is $0.11(0.36) - 0.31(-0.52) = 0.0396 + 0.1612 = 0.2008$, and Cramer's rule gives $\beta_x = (0.39(0.36) - 0.31(-0.21))/0.2008 = 0.2055/0.2008 = 1.0234$ and $\beta_z = (0.11(-0.21) - (-0.52)(0.39))/0.2008 = 0.1797/0.2008 = 0.8949$. PC3 exposure: $1.0234(-0.54) + 0.8949(-0.39) - 0.48 = -1.3817$. With the full covariance, the fly's standard deviation is \$4.26 per day and 93.7% of its variance comes from PC3: a clean curvature trade.
>
> *A 2s10s20s fly.* Belly 10-year, wings 2-year and 20-year. The same algebra gives $\beta_x = 0.2258$, $\beta_z = 0.9095$, but the PC3 exposure is only $0.2258(0.48) + 0.9095(-0.39) - (-0.27) = 0.0237$. The 10-year is not the belly of PC3 in this sample, so this fly is neutral to the first three factors almost at once and trades only the small higher-order components (standard deviation \$1.39 per day).

The worked example illustrates the lecturer's remark that the location of the PC3 trough is a regime indicator. A fly is a curvature bet only if its belly sits where the curvature factor peaks, and that location changes with the market.

<!-- visual:f8-4 -->

The figure compares the factor exposures of an outright 10-year position, the steepener and the 3m/2y/20y fly. The outright position is almost all PC1; each neutral construction removes the factors it was built to remove and leaves the next ones.

### Why trade residuals, and what it costs

Why would anyone want a portfolio that hedges away 85% of the variance? The lecturer's answer, in response to a student's question about higher-order components, is that they are "the most interesting thing". PC1 is a single bet (all rates up or down), hard to predict, and every outright bond is mostly the same PC1 bet. PC2 and PC3 portfolios are new, nearly uncorrelated targets that can be modelled separately; the slide on PC diversity notes that higher-order PC residuals tend to mean-revert. The lecture's slide on PC residual portfolios lists the trade-offs:

- Pros: trades unrelated to the main market move (PC1); more effectively uncorrelated bets; much lower volatility per unit notional, so a mispricing may have a better signal-to-noise ratio.
- Cons: transaction costs are much larger relative to volatility; the weights are not constant and depend on the model; to reach a target volatility one needs far more notional, that is leverage and balance sheet; the long positions must be financed by borrowing, typically overnight, and that financing can be severely curtailed in times of stress.

The lecturer adds that if a PC2 portfolio moves about a third as much as a PC1 portfolio, one scales it up three times to reach the same daily volatility, which requires a liquid market and access to leverage; the further down the components one goes, the more leverage is needed, which is why trading PC4 and PC5 becomes too expensive. He notes that regulators watch this leverage in interest-rate markets precisely because PC1 explains so much.

The lecture also shows a simple research example: a PC-neutral fly built from PC1 and PC2 loadings, whose cumulative returns are strongly mean-reverting around a long-term trend; a signal equal to the z-score of the cumulative return against a recent exponentially weighted mean and standard deviation, delayed by a day so it is actionable; and the position equal to minus the signal. The slide shows a Sharpe ratio of 0.09 for it, and the lecturer is explicit that the point is the illustration, not the performance.

### Hedging out the market factor

The same construction works for any portfolio. The lecture's slide on PCA for hedging: if a portfolio has weights $\mathbf{x}$ across components, its exposure to the $n$th PC factor is $\mathbf{x}\cdot\boldsymbol\gamma_n$. To remove the exposure to PC1, subtract the projection onto $\boldsymbol\gamma_1$:

$$
\mathbf{x}' = \mathbf{x} - (\mathbf{x}\cdot\boldsymbol\gamma_1)\,\boldsymbol\gamma_1, \qquad \mathbf{x}'\cdot\boldsymbol\gamma_1 = \mathbf{x}\cdot\boldsymbol\gamma_1 - (\mathbf{x}\cdot\boldsymbol\gamma_1)(\boldsymbol\gamma_1\cdot\boldsymbol\gamma_1) = 0,
$$

because $\boldsymbol\gamma_1$ is a unit vector. The hedged portfolio has standard deviation $\sqrt{\mathbf{x}'^{\top}\Sigma\mathbf{x}'}$. The exposures to every other factor are unchanged, since $\mathbf{x}'\cdot\boldsymbol\gamma_k = \mathbf{x}\cdot\boldsymbol\gamma_k$ for $k \ne 1$ (orthogonality). If the strategy's expected return (its alpha) is largely orthogonal to PC1, the hedge keeps the alpha and removes volatility, so the Sharpe ratio (expected excess return divided by volatility) rises.

The lecture's example: the thesis is that German companies will outperform their European peers in 2010, and the target is 100 million euros of annualised volatility. Buying the DAX outright, with annualised volatility 20%, needs 500 million euros ($100/0.2$) and earned 75 million, a Sharpe ratio of 0.75. The PC1-neutral version had volatility 6.7%, so it could be sized at about 1,500 million ($100/0.067$), and it earned 230 million, a Sharpe ratio of 2.3.

> **Worked example 8.6: a PC1-neutral bet on German stocks**
>
> *Beyond the course: an illustrative covariance matrix.* Three indices, DAX, CAC and IBEX, have annualised volatilities 20%, 19% and 23% and correlations $\rho_{DC} = 0.92$, $\rho_{DI} = 0.80$, $\rho_{CI} = 0.85$. In percent squared, $\Sigma = \begin{bmatrix} 400 & 349.6 & 368\\ 349.6 & 361 & 371.45\\ 368 & 371.45 & 529\end{bmatrix}$; for instance $\sigma_{DI} = 0.80 \times 20 \times 23 = 368$.
>
> *PCA.* Numerically, $\lambda = (1162.16, 100.05, 27.79)$, total 1290, so PC1 explains 90.09%. All covariances are positive, so by Theorem 8.3 $\boldsymbol\gamma_1 = (0.5536, 0.5368, 0.6367)$ has positive entries: a European market factor.
>
> *Hedge.* The outright position is $\mathbf{x} = (1, 0, 0)$, with exposure $\mathbf{x}\cdot\boldsymbol\gamma_1 = 0.5536$ to PC1. Then $\mathbf{x}' = (1, 0, 0) - 0.5536(0.5536, 0.5368, 0.6367) = (0.6935, -0.2972, -0.3525)$: long DAX, short CAC and IBEX. Check: $0.6935(0.5536) - 0.2972(0.5368) - 0.3525(0.6367) = 0.3839 - 0.1595 - 0.2244 = 0.0000$.
>
> *Volatility.* $\mathbf{x}^{\top}\Sigma\mathbf{x} = 400$, so the outright volatility is 20%. For the hedge, $\mathbf{x}'^{\top}\Sigma\mathbf{x}' = \sum_{k\ge2}(\mathbf{x}\cdot\boldsymbol\gamma_k)^2\lambda_k = 43.79$, a volatility of 6.62%. (The PC2 and PC3 exposures are $-0.5825$ and $-0.5951$: $0.5825^2(100.05) + 0.5951^2(27.79) = 33.95 + 9.84 = 43.79$.)
>
> *Sizing.* For 100 million of annual volatility, the outright trade needs $100/0.20 = 500$ million of DAX. The hedged portfolio is scaled by $100/0.06617 = 1511$ million: 1,048 million long DAX, 449 million short CAC, 533 million short IBEX, 2,030 million gross. If the expected-return vector $\boldsymbol\alpha$ of the three indices is orthogonal to $\boldsymbol\gamma_1$, then $\boldsymbol\alpha\cdot\mathbf{x}' = \boldsymbol\alpha\cdot\mathbf{x}$: one unit of $\mathbf{x}'$ earns the same as one unit of $\mathbf{x}$. Scaling by $1511/500 \approx 3$ then makes the expected profit triple while the risk is unchanged. The numbers are close to the lecture's 6.7% and 1,500 million, but they come from an invented matrix, not the lecture's data.

The lecture's European example also shows what PC2 looks like when it is meaningful. In the seven-index data, PC2 explains about 5% of the variance, about half of what PC1 leaves, and separates northern from southern Europe (France belongs to neither group). The slides suggest using it for a north-versus-south strategy, with the PC1 weights giving the right hedge, and they list other uses: a basket that captures the "Euro Stocks" factor, and, since (as the slide notes) Frankfurt opens earlier than Spain, predicting the Spanish market by proxy before it opens. A rolling six-month PCA shows stable variance explained and stable PC1 and PC2 loadings, which the lecture takes as evidence that the analysis is robust.

### Effective diversity

How many genuinely different bets does a set of portfolios contain? The lecture borrows a measure from Del Giudice's tutorial on effective dimensionality. Normalise the eigenvalues of a correlation matrix to $p_i = \lambda_i/\sum_j\lambda_j$; the **quadratic effective dimension** is

$$
ED = \frac{\big(\sum_i\lambda_i\big)^2}{\sum_i\lambda_i^2} = \frac{1}{\sum_ip_i^2} .
$$

If all $q$ eigenvalues are equal (uncorrelated, equally volatile bets), $ED = q$; if one eigenvalue carries everything, $ED = 1$. In between, ED counts the "effective number of independent measurements". For the US yield curve the lecture reports ED of 1 for the PC1 portfolio alone, 1.99 for PC1 and PC2, 2.97 for the first three and 5.28 once the PC residual portfolios are added: the PC portfolios are almost perfectly uncorrelated, and residual portfolios add genuine diversity. Exercise 15 shows that an ED of 1.99 for two portfolios corresponds to a correlation of only about 0.07 between them.

## 8.11 Robustness, out-of-sample variance and limitations

### PCA always gives an answer

The lecture's closing slide begins: PCA will always give you a result, but robustness can be an issue. In the recording the lecturer demonstrates it by dragging one point of a two-dimensional cloud. When the cloud has a dominant direction, the PC1 line hardly moves. When the cloud is a round blob, moving a single point swings PC1 around completely, and the output is "worthless". Section 8.4 explained why: when $\lambda_1 = \lambda_2$ the first principal direction is not defined, and when $\lambda_1$ is only slightly larger than $\lambda_2$ it is defined but unstable. His practical rule is to look at the eigenvalues, not only the eigenvectors, and to use a component only if its eigenvalue is clearly separated from the rest.

### Time series choices

In finance, PCA is applied to time series, and the lecture lists the questions this raises. Each observation is one date, and the dimension is the number of variables observed on that date. The look-back window and the weighting of older observations are choices ("hyperparameters"), and the answers should be robust to them. PCA can be run on a rolling window, in which case the loadings become time series; variability of the loadings signals instability, and sharp changes after stable periods can indicate a regime change. The sampling frequency matters too: daily data are the most available and often the cleanest, intraday data can be much noisier, and volatility scales with the square root of the sampling interval, so the units of every eigenvalue depend on it.

The lecturer's Covid example shows the hardest case. After the emergency rate cut, the dynamics of the curve changed overnight, and a PC2 trade built on the old loadings was no longer PC1-hedged, so its leverage turned into large unwanted P&L noise. Yet there was no history from the new regime to recalibrate on. He mentions implied (option) markets and regime-specific samples (joining together past periods in which, say, the Fed was cutting) as sensible but imperfect answers.

### Out-of-sample variance explained

The lecture's slide 11 makes the instability measurable. Loadings $\Gamma$ are estimated on one sample; a later sample has covariance $\Sigma'$. The variance that the old $k$th component explains in the new sample is

$$
\frac{(\Gamma^{\top}\Sigma'\Gamma)_{kk}}{\mathrm{tr}(\Sigma')} = \frac{\boldsymbol\gamma_k^{\top}\Sigma'\boldsymbol\gamma_k}{\mathrm{tr}(\Sigma')} .
$$

The matrix $C = \Gamma^{\top}\Sigma'\Gamma$ is the covariance matrix of the old factors' scores in the new data. If the eigenvectors of $\Sigma'$ equal those of the old sample, $C$ is diagonal. If they differ, $C$ has off-diagonal entries (the "factors" are now correlated), and the top factors explain less than they could: the slide says variance is distributed to lower-ranked factors. The lecture shows that in Treasury data the out-of-sample variance explained drops especially around crises, and that the out-of-sample PC1/PC2 correlation is "substantial"; the lecturer says off-diagonal correlations of 30–50% would mean the model is quite unstable.

> **Worked example 8.7: stale loadings in a new sample**
>
> Loadings were estimated from $\Sigma = \begin{bmatrix} 25 & 12\\ 12 & 18\end{bmatrix}$ (Worked example 8.1): $\boldsymbol\gamma_1 = (0.8, 0.6)$, $\boldsymbol\gamma_2 = (-0.6, 0.8)$. In the next year the covariance is $\Sigma' = \begin{bmatrix} 16 & 12\\ 12 & 25\end{bmatrix}$: the 10-year yield has become the more volatile one. The total variance is $16 + 25 = 41$.
>
> *Old PC1 in new data.* $\boldsymbol\gamma_1^{\top}\Sigma'\boldsymbol\gamma_1 = 0.64(16) + 2(0.48)(12) + 0.36(25) = 10.24 + 11.52 + 9 = 30.76$, so it explains $30.76/41 = 75.02\%$.
>
> *Old PC2.* $\boldsymbol\gamma_2^{\top}\Sigma'\boldsymbol\gamma_2 = 0.36(16) - 2(0.48)(12) + 0.64(25) = 5.76 - 11.52 + 16 = 10.24$, that is 24.98%. The two add up to 41, as they must: an orthogonal change of coordinates preserves the trace.
>
> *Correlation of the old factors.* $\boldsymbol\gamma_1^{\top}\Sigma'\boldsymbol\gamma_2 = (0.8)(-0.6)(16) + [(0.8)(0.8) + (0.6)(-0.6)](12) + (0.6)(0.8)(25) = -7.68 + 3.36 + 12 = 7.68$. The correlation is $7.68/\sqrt{30.76 \times 10.24} = 0.433$: the "uncorrelated" factors are now 43% correlated.
>
> *Best possible.* The eigenvalues of $\Sigma'$ are $(41 \pm \sqrt{9^2 + 4\cdot144})/2 = (41 \pm \sqrt{657})/2$, that is 33.316 and 7.684. Fresh loadings would explain 81.26%; the stale ones explain 75.02%.

### What PCA does not do

The lecture's list of limitations, in summary:

- Robustness must be studied, both to rolling windows and to the set of variables included.
- Inputs close to multivariate normal help; if the data are not well described by variances along directions through their centre (for instance, clusters or curved shapes), the results can mislead.
- PCA implies no causal relationship, unlike regression. To predict a dependent variable from independent ones, regression may be more appropriate.

Two more limits follow from the mathematics of this chapter. PCA ranks directions by variance, which depends on units; rescaling a variable changes the answer (Section 8.7). And PCA uses only the covariance matrix, so two data sets with the same covariance have the same principal components however different they are otherwise, including in their tails, which matter most for risk (Chapter 9).

## 8.12 Exercises

1. **(Concept and computation)** Three observations of two variables are $(9, 11)$, $(10, 10)$, $(11, 9)$. (a) Without demeaning, compute $M = \frac13P^{\top}P$ (with $P$ the 3 by 2 data matrix) and its eigenvalues and eigenvectors. (b) Now demean, compute the sample covariance matrix (divisor $n - 1$), and its eigen-decomposition. (c) Explain why the two "first components" are perpendicular, and which one describes the data.
2. **(Computation)** Daily changes of two yields have covariance matrix $\Sigma = \begin{bmatrix} 13 & 6\\ 6 & 8\end{bmatrix}$ (bp squared). (a) Find the eigenvalues and unit eigenvectors, and the share of variance of PC1. (b) Verify the spectral decomposition. (c) Compute the variance of the equally weighted unit portfolio $(1, 1)/\sqrt2$ and compare with $\lambda_1$. (d) Which unit portfolio has the smallest variance, and what is it?
3. **(Computation)** Two variables have standard deviations 4 and 2 and correlation 0.75. (a) Write $\Sigma$ and find its PCA; show that the PC1 axis makes an angle of exactly 22.5 degrees with the first coordinate axis. (b) Find the PCA of the correlation matrix. (c) Express the correlation PC1 as a combination of the *original* variables.
4. **(Proof)** (Adapted from Problem Set 2, Problem 3(a), (b).) For a portfolio $Y = \mathbf{w}^{\top}\mathbf{X}$ with fixed weights: (a) prove $E[Y] = \mathbf{w}^{\top}\boldsymbol\mu$ and $\mathrm{Var}(Y) = \mathbf{w}^{\top}\Sigma\mathbf{w}$; (b) prove that $\Sigma$ is positive semidefinite for any random variables $X_1, \ldots, X_n$ with finite variances; (c) show that $\Sigma$ is singular if and only if some nonzero portfolio has zero variance. (d) Check (a) for $\mathbf{w} = (0.5, 0.5)$, $\boldsymbol\mu = (0.06, 0.04)$ and $\Sigma$ of Exercise 2.
5. **(Proof and computation)** (Adapted from Problem Set 2, Problem 3(c), (d).) (a) Give a direct proof that if $\sigma_{ij} > 0$ for all $i, j$, then *no* eigenvector for $\lambda_{\max}$ can have entries of both signs. (b) For $\Sigma = \begin{bmatrix} 4 & 2 & 1\\ 2 & 3 & 1\\ 1 & 1 & 2\end{bmatrix}$, the largest eigenvalue is 6.0489 with unit eigenvector $(0.7370, 0.5910, 0.3280)$; verify the first entry of $\Sigma\mathbf{v} = \lambda\mathbf{v}$, and the share of variance. (c) With $\boldsymbol\mu = (1, 2, 3)$, write $PC_1$ and give its mean and variance. (d) Give an example of a covariance matrix with all entries nonnegative for which the conclusion of Theorem 8.3 fails.
6. **(Proof)** Let $\mathbf{X}$ have mean $\mathbf{0}$ and covariance $\Sigma = \sum_k\lambda_k\boldsymbol\gamma_k\boldsymbol\gamma_k^{\top}$. Let $\hat{\mathbf{X}}_K = \sum_{k=1}^{K}(\boldsymbol\gamma_k^{\top}\mathbf{X})\boldsymbol\gamma_k$ be the projection onto the first $K$ principal directions. Prove that $E\|\mathbf{X} - \hat{\mathbf{X}}_K\|^2 = \lambda_{K+1} + \cdots + \lambda_p$. Check it against the one-factor residual of Worked example 8.2.
7. **(Proof)** For $\Sigma = \begin{bmatrix} a & b\\ b & c\end{bmatrix}$ with $b > 0$, let $m$ be the slope of the PC1 line. (a) Show that $m = (\lambda_1 - a)/b = b/(\lambda_1 - c)$. (b) Prove that $b/a \le m \le c/b$, i.e. the PC1 slope lies between the slopes of the regressions of $y$ on $x$ and of $x$ on $y$, with strict inequalities exactly when $\Sigma$ is positive definite. (c) Check with $a = 25$, $b = 12$, $c = 18$.
8. **(Computation)** (Based on the course's Sample R Code.) The centred 1247 by 9 matrix of daily yield changes (percent) for 2001–2005 has singular values starting $d_1 = 5.6888548$, $d_2 = 1.8798646$, $d_3 = 1.0543847$, and its total variance is 0.03061289. (a) Compute $\lambda_1, \lambda_2, \lambda_3$ with divisor $n - 1$ and their shares. (b) Compute the standard deviation of PC1 with divisor $n$ and with divisor $n - 1$, and say which one `princomp()` reports. (c) Convert $\lambda_1$ to bp squared and its square root to bp per day.
9. **(Computation)** (Based on the course reading.) The 20-year yields on the six days were 5.46, 5.62, 5.56, 5.50, 5.52, 5.53 percent. (a) Compute the 20-year row of $A$ and its sample variance. (b) Explain why the reading's fifth singular value is zero and why the fifth column of $V$ has every entry equal to 0.4472136. (c) Compute the effective dimension $ED = (\sum\lambda_k)^2/\sum\lambda_k^2$ of the reading's eigenvalues 1323.90, 397.18, 34.20, 1.43, 0.
10. **(Concept)** (Adapted from Problem Set 3, Problem 4(a), (b), (e).) Problem Set 3 reports the 2001–2005 yield PCA twice, on the covariance matrix and on the correlation matrix. (a) The PC1 loadings are all positive in one case and all negative in the other. Is the difference meaningful? (b) The covariance PC1 loadings range from 0.1088 (3-month) to 0.4206 (5-year); the correlation PC1 loadings range in magnitude from 0.2083 to 0.3670. Explain why the range is larger for the covariance case, and why the 3-month loading is larger in magnitude for correlations. (c) The correlation analysis reports component standard deviations 2.6338307, 1.1892266, 0.56520358, 0.39707758, 0.26938548, 0.207981232, 0.148493832, 0.13664433, 0.122488906. Compute the total variance. Is it an integer? Why?
11. **(Concept)** (Adapted from Problem Set 3, Problem 4(c), (d).) The correlation-matrix loadings of Problem Set 3 are, for PC2, $(0.63, 0.52, 0.27, 0.01, -0.07, -0.16, -0.23, -0.27, -0.33)$ and, for PC3, $(0.58, -0.07, -0.41, -0.40, -0.27, 0.00, 0.14, 0.26, 0.41)$ (3-month to 20-year). (a) Interpret PC1 to PC3 and compare with the covariance case of Section 8.8. (b) Argue why, if the aim is to model the dynamics of the term structure across *all* tenors, the correlation PCA might be preferred; give one argument for the covariance PCA.
12. **(Application)** Using the two-decimal loadings of Section 8.8 and $\lambda_1, \lambda_2, \lambda_3 = 259.74, 28.36, 8.92$: (a) find the PC1-neutral 5s20s steepener $P = (20\text{y}) - \beta(5\text{y})$ and its PC2 and PC3 exposures; (b) find the PC1- and PC2-neutral 2s5s10s fly with belly at 5 years, its PC3 exposure, and comment; (c) the full covariance gives the fly a standard deviation of \$1.47 per day per \$1 dv01 of belly, against \$6.89 for the 5-year alone. What is the fly mostly exposed to?
13. **(Proof and application)** Let $\mathbf{x}' = \mathbf{x} - (\mathbf{x}\cdot\boldsymbol\gamma_1)\boldsymbol\gamma_1$. (a) Prove $\mathbf{x}'^{\top}\Sigma\mathbf{x}' = \mathbf{x}^{\top}\Sigma\mathbf{x} - (\mathbf{x}\cdot\boldsymbol\gamma_1)^2\lambda_1$. (b) Prove that $\mathbf{x}'$ is the PC1-neutral portfolio closest to $\mathbf{x}$ in Euclidean distance. (c) With the matrix of Worked example 8.6, find the PC1-neutral version of a long IBEX position $\mathbf{x} = (0, 0, 1)$ and its volatility. (d) Check the DAX result of the worked example with (a).
14. **(Computation)** Loadings $\boldsymbol\gamma_1 = (0.8, 0.6)$, $\boldsymbol\gamma_2 = (-0.6, 0.8)$ were estimated in one period. In the next period the covariance is $\Sigma' = \begin{bmatrix} 36 & 9\\ 9 & 9\end{bmatrix}$. (a) Compute the out-of-sample variance explained by each old component. (b) Compute the out-of-sample correlation of the two old factor scores. (c) Compare with what fresh loadings would explain. Would the lecturer call this model stable?
15. **(Computation)** (a) Two portfolios have correlation matrix $\begin{bmatrix} 1 & r\\ r & 1\end{bmatrix}$. Show that $ED = 2/(1 + r^2)$, and find $r \ge 0$ for the lecture's value $ED = 1.99$. (b) Three portfolios have all pairwise correlations 0.1. Compute ED. (c) The eigenvalues of the 2001–2005 yield covariance (bp squared) are 259.74, 28.36, 8.92, 3.65, 1.81, 1.25, 0.92, 0.81, 0.66. Their ED is about 1.37. What does that say?
16. **(Proof and modelling)** *Beyond the course.* (a) Prove that the equicorrelation matrix $R = (1 - \rho)I + \rho\mathbf{1}\mathbf{1}^{\top}$ ($p$ by $p$) has eigenvalue $1 + (p - 1)\rho$ with eigenvector $\mathbf{1}/\sqrt p$, and eigenvalue $1 - \rho$ with multiplicity $p - 1$. (b) For which $\rho$ is $R$ positive semidefinite? (c) For $p = 7$, which $\rho$ makes PC1 explain the lecture's 89%? (d) What is the share for $\rho = 0.87$? (e) Why can this model not reproduce the lecture's PC2?
17. **(Concept)** True or false? Give a reason. (a) The first principal component always explains at least $1/p$ of the total variance. (b) Adding 5 to every observation of one variable changes its principal components. (c) Multiplying one variable by 100 leaves the covariance-PCA loadings unchanged. (d) Principal component scores computed with loadings from last year are uncorrelated this year. (e) If PC1 explains 99% in-sample, a PC1-neutral portfolio has 1% of the variance of any outright position.

### Solutions

> **Solution 8.1**
>
> (a) $P^{\top}P = \begin{bmatrix} 81 + 100 + 121 & 99 + 100 + 99\\ 298 & 121 + 100 + 81\end{bmatrix} = \begin{bmatrix} 302 & 298\\ 298 & 302\end{bmatrix}$, so $M = \begin{bmatrix} 100.667 & 99.333\\ 99.333 & 100.667\end{bmatrix}$. A matrix $\begin{bmatrix} s & t\\ t & s\end{bmatrix}$ has eigenvectors $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$ with eigenvalues $s + t$ and $s - t$: here 200 and 1.333. The uncentred "PC1" is $(1, 1)/\sqrt2$.
>
> (b) The means are $(10, 10)$; the centred points are $(-1, 1)$, $(0, 0)$, $(1, -1)$. The covariance is $\frac12\begin{bmatrix} 2 & -2\\ -2 & 2\end{bmatrix} = \begin{bmatrix} 1 & -1\\ -1 & 1\end{bmatrix}$, with eigenvalue 2 for $(1, -1)/\sqrt2$ and 0 for $(1, 1)/\sqrt2$.
>
> (c) Without demeaning, the dominant "direction" is just the direction from the origin to the centre $(10, 10)$ of the cloud. The data are spread *only* along $(1, -1)$: along $(1, 1)$ their variance is exactly zero. The uncentred analysis has picked the one direction in which the data do not vary. The centred analysis is the correct description: a one-dimensional cloud along $(1, -1)$.

> **Solution 8.2**
>
> (a) $\det(\Sigma - \lambda I) = \lambda^2 - 21\lambda + (104 - 36) = \lambda^2 - 21\lambda + 68$. The discriminant is $441 - 272 = 169 = 13^2$, so $\lambda_1 = 17$, $\lambda_2 = 4$. For 17: $-4v_1 + 6v_2 = 0$, $\boldsymbol\gamma_1 = (3, 2)/\sqrt{13} = (0.8321, 0.5547)$. For 4: $9v_1 + 6v_2 = 0$, $\boldsymbol\gamma_2 = (-2, 3)/\sqrt{13} = (-0.5547, 0.8321)$. PC1 share $17/21 = 80.95\%$.
>
> (b) The two projections are $\boldsymbol\gamma_1\boldsymbol\gamma_1^{\top} = \frac{1}{13}\begin{bmatrix} 9 & 6\\ 6 & 4\end{bmatrix}$ and $\boldsymbol\gamma_2\boldsymbol\gamma_2^{\top} = \frac{1}{13}\begin{bmatrix} 4 & -6\\ -6 & 9\end{bmatrix}$. Then $17\boldsymbol\gamma_1\boldsymbol\gamma_1^{\top} + 4\boldsymbol\gamma_2\boldsymbol\gamma_2^{\top} = \frac1{13}\begin{bmatrix} 153 + 16 & 102 - 24\\ 102 - 24 & 68 + 36\end{bmatrix} = \frac1{13}\begin{bmatrix} 169 & 78\\ 78 & 104\end{bmatrix}$, which is $\begin{bmatrix} 13 & 6\\ 6 & 8\end{bmatrix}$.
>
> (c) $\frac12(13 + 2\cdot6 + 8) = 16.5 < 17$, as Theorem 8.2 requires; the equal-weight direction is close to, but not, the PC1 direction.
>
> (d) By Theorem 8.2 applied to the smallest eigenvalue (the minimum of a weighted average is the smallest value), the minimum over unit vectors is $\lambda_2 = 4$, at $\pm(-2, 3)/\sqrt{13}$: short the first yield, long 1.5 times as much of the second.

> **Solution 8.3**
>
> (a) $\sigma_{12} = 0.75 \times 4 \times 2 = 6$, so $\Sigma = \begin{bmatrix} 16 & 6\\ 6 & 4\end{bmatrix}$. Then $\lambda^2 - 20\lambda + 28 = 0$, $\lambda = 10 \pm \sqrt{72} = 10 \pm 6\sqrt2$: $\lambda_1 = 18.4853$, $\lambda_2 = 1.5147$, PC1 share 92.43%. For $\lambda_1$: $(16 - 10 - 6\sqrt2)v_1 + 6v_2 = 0$, so $v_2/v_1 = (6\sqrt2 - 6)/6 = \sqrt2 - 1 = \tan 22.5°$. (Indeed $\tan 22.5° = \sqrt2 - 1$ by the half-angle formula $\tan(\theta/2) = (1 - \cos\theta)/\sin\theta$ at $\theta = 45°$.) So $\boldsymbol\gamma_1 = (\cos22.5°, \sin22.5°) = (0.9239, 0.3827)$.
>
> (b) $R = \begin{bmatrix} 1 & 0.75\\ 0.75 & 1\end{bmatrix}$: eigenvalues 1.75 and 0.25, eigenvectors $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$; PC1 share $1.75/2 = 87.5\%$, at 45 degrees.
>
> (c) The correlation PC1 is $\frac{1}{\sqrt2}(X_1/4 + X_2/2) = 0.1768X_1 + 0.3536X_2$: in original units it puts *twice* as much weight on the less volatile variable, the opposite of the covariance PC1, which leans towards the volatile one.

> **Solution 8.4**
>
> (a) $E[Y] = E[\sum_iw_iX_i] = \sum_iw_iE[X_i] = \mathbf{w}^{\top}\boldsymbol\mu$ by linearity. $Y - E[Y] = \sum_iw_i(X_i - \mu_i)$, so $(Y - E[Y])^2 = \sum_i\sum_jw_iw_j(X_i - \mu_i)(X_j - \mu_j)$; taking expectations term by term, $\mathrm{Var}(Y) = \sum_{i,j}w_iw_j\sigma_{ij} = \mathbf{w}^{\top}\Sigma\mathbf{w}$.
>
> (b) For every $\mathbf{w}$, $\mathbf{w}^{\top}\Sigma\mathbf{w}$ is the variance of the random variable $\mathbf{w}^{\top}\mathbf{X}$, the expectation of a square, so it is $\ge 0$. Symmetry holds because $\mathrm{Cov}(X_i, X_j) = \mathrm{Cov}(X_j, X_i)$.
>
> (c) If $\Sigma\mathbf{w} = \mathbf{0}$ with $\mathbf{w} \ne \mathbf{0}$, then $\mathrm{Var}(\mathbf{w}^{\top}\mathbf{X}) = \mathbf{w}^{\top}\Sigma\mathbf{w} = 0$. Conversely, if $\mathbf{w}^{\top}\Sigma\mathbf{w} = 0$ for $\mathbf{w} \ne \mathbf{0}$, expand $\mathbf{w} = \sum c_k\boldsymbol\gamma_k$: $\sum\lambda_kc_k^2 = 0$ with all terms $\ge 0$, so $c_k = 0$ whenever $\lambda_k > 0$. Then $\Sigma\mathbf{w} = \sum c_k\lambda_k\boldsymbol\gamma_k = \mathbf{0}$, and $\Sigma$ is singular. A singular covariance matrix means a riskless combination exists: one asset is redundant.
>
> (d) $E[Y] = 0.5(0.06) + 0.5(0.04) = 0.05$; $\mathrm{Var}(Y) = 0.25(13) + 2(0.25)(6) + 0.25(8) = 3.25 + 3 + 2 = 8.25$.

> **Solution 8.5**
>
> (a) Let $\mathbf{u}$ be an eigenvector for $\lambda_{\max}$; normalise it to length 1. Step 2 of the proof of Theorem 8.3 shows $|\mathbf{u}|$ is also an eigenvector for $\lambda_{\max}$, and so is $\mathbf{y} = \mathbf{u} + |\mathbf{u}|$ if nonzero. If $\mathbf{u}$ had a positive entry and also some entry $\le 0$, then $\mathbf{y}$ would be nonnegative, nonzero, with a zero entry, contradicting Step 1 (a nonnegative eigenvector for $\lambda_{\max}$ is strictly positive). So if $\mathbf{u}$ has a positive entry, all its entries are positive. If it has none, then $-\mathbf{u}$ is a nonnegative nonzero eigenvector, hence strictly positive by Step 1, and $\mathbf{u}$ is strictly negative. So every eigenvector for $\lambda_{\max}$ is either strictly positive or strictly negative.
>
> (b) $4(0.7370) + 2(0.5910) + 1(0.3280) = 2.9480 + 1.1820 + 0.3280 = 4.4580$, and $6.0489 \times 0.7370 = 4.4580$. Share: $6.0489/(4 + 3 + 2) = 6.0489/9 = 67.21\%$.
>
> (c) $PC_1 = 0.7370(X_1 - 1) + 0.5910(X_2 - 2) + 0.3280(X_3 - 3)$, with mean 0 and variance 6.0489. (The uncentred $\mathbf{v}^{\top}\mathbf{X}$ has mean $0.7370 + 1.1820 + 0.9840 = 2.9030$ and the same variance.)
>
> (d) $\Sigma = \begin{bmatrix} 2 & 0\\ 0 & 2\end{bmatrix}$: all entries nonnegative, but $\lambda_{\max} = 2$ has multiplicity 2 and the eigenvector $(1, -1)/\sqrt2$ has entries of both signs. Strict positivity of every covariance is essential.

> **Solution 8.6**
>
> Write $Z_k = \boldsymbol\gamma_k^{\top}\mathbf{X}$. Because $\Gamma$ is orthogonal, $\mathbf{X} = \sum_{k=1}^{p}Z_k\boldsymbol\gamma_k$, so $\mathbf{X} - \hat{\mathbf{X}}_K = \sum_{k>K}Z_k\boldsymbol\gamma_k$. By orthonormality, $\|\mathbf{X} - \hat{\mathbf{X}}_K\|^2 = \sum_{k>K}Z_k^2$ (Pythagoras). Taking expectations, $E[Z_k^2] = \mathrm{Var}(Z_k) = \lambda_k$ by Theorem 8.2(c), since $E[Z_k] = 0$. Hence $E\|\mathbf{X} - \hat{\mathbf{X}}_K\|^2 = \sum_{k>K}\lambda_k$.
>
> Check: in Worked example 8.2 with $K = 1$, the residual sum of squares over $n - 1$ was 4.5381, and $\hat\lambda_2 + \hat\lambda_3 = 4.3263 + 0.2119 = 4.5382$, equal up to rounding (4.538129 unrounded).

> **Solution 8.7**
>
> (a) The PC1 direction $(1, m)$ satisfies both rows of $(\Sigma - \lambda_1I)(1, m) = \mathbf{0}$: $(a - \lambda_1) + bm = 0$ gives $m = (\lambda_1 - a)/b$, and $b + (c - \lambda_1)m = 0$ gives $m = b/(\lambda_1 - c)$. (Both denominators are nonzero: $\lambda_1 = \frac{a + c}{2} + \sqrt{(\frac{a - c}{2})^2 + b^2} > \max(a, c)$ because $b \ne 0$.)
>
> (b) The regression of $y$ on $x$ has slope $b/a$; that of $x$ on $y$ is $x = (b/c)y$, drawn as $y = (c/b)x$. Now $m \ge b/a \iff b/(\lambda_1 - c) \ge b/a \iff a \ge \lambda_1 - c \iff \lambda_1 \le a + c$ (all quantities positive). And $m \le c/b \iff (\lambda_1 - a)/b \le c/b \iff \lambda_1 \le a + c$. Since $a + c = \lambda_1 + \lambda_2$, both hold because $\lambda_2 \ge 0$, and both are strict exactly when $\lambda_2 > 0$, that is when $\Sigma$ is positive definite. If $\lambda_2 = 0$ the data lie on a line and all three lines coincide.
>
> (c) $\lambda_1 = 34$: $m = 9/12 = 0.75 = 12/16$, and $0.48 < 0.75 < 1.5$.

> **Solution 8.8**
>
> (a) $\lambda_1 = 5.6888548^2/1246 = 32.36307/1246 = 0.025974$, $\lambda_2 = 1.8798646^2/1246 = 0.0028362$, $\lambda_3 = 0.00089224$. Shares: $0.025974/0.03061289 = 84.85\%$, 9.26%, 2.91%.
>
> (b) With divisor $n = 1247$: $\sqrt{32.36307/1247} = 0.1610985$, the value `princomp()` prints. With $n - 1$: $\sqrt{0.025974} = 0.161163$. The difference is the factor $\sqrt{1246/1247}$.
>
> (c) $0.025974$ percent squared is $259.74$ bp squared (multiply by $100^2$), so PC1 has standard deviation 16.12 bp per day. This is larger than any single tenor's (at most 6.94 bp): the unit-length PC1 combination adds up moves of nine highly correlated yields.

> **Solution 8.9**
>
> (a) Changes: $5.62 - 5.46 = 0.16$, then $-0.06, -0.06, +0.02, +0.01$: in bp $16, -6, -6, 2, 1$, mean $7/5 = 1.4$. The row of $A$ is $14.6, -7.4, -7.4, 0.6, -0.4$. Sample variance $(213.16 + 54.76 + 54.76 + 0.36 + 0.16)/4 = 323.2/4 = 80.80$, as in the reading.
>
> (b) Every row of $A$ sums to zero, so $A\mathbf{1} = \mathbf{0}$: the unit vector $\mathbf{1}/\sqrt5$, with entries $1/\sqrt5 = 0.4472136$, is mapped to zero. It is therefore a right singular vector with singular value 0, and because the other four singular values are positive (so the zero one is simple), it is the fifth column of $V$, up to sign.
>
> (c) $\sum\lambda = 1756.70$, $\sum\lambda^2 = 1323.90^2 + 397.18^2 + 34.20^2 + 1.43^2 = 1752711 + 157752 + 1170 + 2 = 1911635$, so $ED = 1756.70^2/1911635 = 3085995/1911635 = 1.614$: about 1.6 effective dimensions.

> **Solution 8.10**
>
> (a) Not meaningful. If $\Sigma\boldsymbol\gamma = \lambda\boldsymbol\gamma$ then $\Sigma(-\boldsymbol\gamma) = \lambda(-\boldsymbol\gamma)$, and $\lambda\boldsymbol\gamma\boldsymbol\gamma^{\top} = \lambda(-\boldsymbol\gamma)(-\boldsymbol\gamma)^{\top}$, so the decomposition is unchanged. Flipping the sign flips the scores too; the component is the same level factor.
>
> (b) PC1 is the unit-norm weight vector that maximises variance. In the covariance case the variables keep their own variances, and the most volatile yields (2- to 7-year, with variances above 40 bp squared) contribute most to any combination's variance, so the optimum loads heavily on them and lightly on the quiet 3-month yield (about 15 bp squared). After standardising, every variable has variance 1, so no yield is favoured for its volatility; the weights are governed by correlations alone and become more even. The 3-month yield, the least variable, gains weight in the correlation case, and the most variable lose some.
>
> (c) $\sum s_k^2 = 6.93706 + 1.41426 + 0.31946 + 0.15767 + 0.07257 + 0.04326 + 0.02205 + 0.01867 + 0.01500 = 9.0000$. It is an integer: the total variance is $\mathrm{tr}(R)$, and the correlation matrix of 9 variables has 9 ones on its diagonal.

> **Solution 8.11**
>
> (a) PC1 (all loadings negative, magnitudes 0.21 to 0.37): level, with the sign flipped; it explains 77.1% of the standardised variance. PC2 (positive at short tenors, negative at long ones, crossing zero near 2 years): slope, 15.7%. PC3 (positive at 3 months and at 7–20 years, negative from 6 months to 3 years): curvature, 3.5%. The covariance analysis has the same three shapes, but its PC1 is more concentrated on the 2- to 7-year sector and explains more (84.9% in Problem Set 3's covariance output), and its PC2 and PC3 are shaped by the volatile middle of the curve.
>
> (b) For a model of all tenors, the covariance PCA lets the volatile middle dominate: the first factor describes the 3-month yield poorly (loading 0.11) and a three-factor model fits the short end worse than the middle. Standardising gives every tenor equal weight in the criterion, so the factors describe co-movement across the whole curve evenly. For the covariance PCA: yield changes share units (bp), their relative volatility is real information, and for risk management it is the actual variance in basis points, not the standardised one, that loses money. This is the lecturer's reason for not standardising Treasury data.

> **Solution 8.12**
>
> (a) $\beta = 0.31/0.42 = 0.7381$. Exposures: PC1 $0.31 - 0.7381(0.42) = 0$; PC2 $0.36 - 0.7381(0.11) = 0.2788$; PC3 $-0.39 - 0.7381(0.03) = -0.4121$.
>
> (b) Solve $0.39\beta_x + 0.37\beta_z = 0.42$, $-0.21\beta_x + 0.28\beta_z = 0.11$. Determinant $0.39(0.28) - 0.37(-0.21) = 0.1092 + 0.0777 = 0.1869$. $\beta_x = (0.42(0.28) - 0.37(0.11))/0.1869 = (0.1176 - 0.0407)/0.1869 = 0.4114$; $\beta_z = (0.39(0.11) - 0.42(-0.21))/0.1869 = (0.0429 + 0.0882)/0.1869 = 0.7014$. PC3 exposure: $0.4114(0.48) + 0.7014(-0.27) - 0.03 = 0.1975 - 0.1894 - 0.03 = -0.0219$. Almost zero: the 5-year is near the zero crossing of PC3, not at its peak, so the fly does not trade curvature.
>
> (c) With PC1–PC3 exposures all close to zero, its \$1.47 daily standard deviation comes from PC4 and higher components: small, poorly determined factors. Such a fly is a bet on residual noise, which may mean-revert (the lecture's motivation) but needs heavy leverage (the 5-year alone has \$6.89).

> **Solution 8.13**
>
> (a) Let $c = \mathbf{x}\cdot\boldsymbol\gamma_1$. Then $\mathbf{x}'^{\top}\Sigma\mathbf{x}' = \mathbf{x}^{\top}\Sigma\mathbf{x} - 2c\,\boldsymbol\gamma_1^{\top}\Sigma\mathbf{x} + c^2\boldsymbol\gamma_1^{\top}\Sigma\boldsymbol\gamma_1$. Since $\Sigma\boldsymbol\gamma_1 = \lambda_1\boldsymbol\gamma_1$ and $\Sigma$ is symmetric, $\boldsymbol\gamma_1^{\top}\Sigma\mathbf{x} = \lambda_1c$ and $\boldsymbol\gamma_1^{\top}\Sigma\boldsymbol\gamma_1 = \lambda_1$. So the variance is $\mathbf{x}^{\top}\Sigma\mathbf{x} - 2\lambda_1c^2 + \lambda_1c^2 = \mathbf{x}^{\top}\Sigma\mathbf{x} - \lambda_1c^2$.
>
> (b) PC1-neutral portfolios form the plane $\{\mathbf{q} : \mathbf{q}\cdot\boldsymbol\gamma_1 = 0\}$. The closest point of a plane through the origin to $\mathbf{x}$ is the orthogonal projection, obtained by removing the component along the normal $\boldsymbol\gamma_1$: for any neutral $\mathbf{q}$, $\|\mathbf{x} - \mathbf{q}\|^2 = \|(\mathbf{x} - \mathbf{x}') + (\mathbf{x}' - \mathbf{q})\|^2 = c^2 + \|\mathbf{x}' - \mathbf{q}\|^2$, because $\mathbf{x} - \mathbf{x}' = c\boldsymbol\gamma_1$ is perpendicular to the neutral vector $\mathbf{x}' - \mathbf{q}$. This is smallest for $\mathbf{q} = \mathbf{x}'$.
>
> (c) $c = 0.6367$, so $\mathbf{x}' = (0, 0, 1) - 0.6367(0.5536, 0.5368, 0.6367) = (-0.3525, -0.3418, 0.5946)$. Variance $529 - c^2\lambda_1 = 529 - 471.10 = 57.90$, volatility 7.61%, against 23% outright. (Here $c^2\lambda_1$ uses unrounded values; the four-digit $0.6367^2(1162.16)$ gives 471.12, a rounding difference only.)
>
> (d) $400 - (\mathbf{x}\cdot\boldsymbol\gamma_1)^2\lambda_1 = 400 - 356.21 = 43.79$ (unrounded values; the four-digit $0.5536^2(1162.16)$ gives 356.17), as in the worked example.

> **Solution 8.14**
>
> (a) $\boldsymbol\gamma_1^{\top}\Sigma'\boldsymbol\gamma_1 = 0.64(36) + 0.96(9) + 0.36(9) = 23.04 + 8.64 + 3.24 = 34.92$, so $34.92/45 = 77.6\%$. $\boldsymbol\gamma_2^{\top}\Sigma'\boldsymbol\gamma_2 = 0.36(36) - 0.96(9) + 0.64(9) = 12.96 - 8.64 + 5.76 = 10.08$, that is 22.4%.
>
> (b) $\boldsymbol\gamma_1^{\top}\Sigma'\boldsymbol\gamma_2 = -0.48(36) + 0.28(9) + 0.48(9) = -17.28 + 2.52 + 4.32 = -10.44$; correlation $-10.44/\sqrt{34.92 \times 10.08} = -0.556$.
>
> (c) Eigenvalues of $\Sigma'$: $(45 \pm \sqrt{27^2 + 4(81)})/2 = (45 \pm \sqrt{1053})/2 = 38.725, 6.275$; fresh PC1 would explain 86.06%. The old loadings lose 8.5 points of variance explained and their factors are 56% correlated (in absolute value), above the 30–50% that the lecturer calls quite unstable. Not stable.

> **Solution 8.15**
>
> (a) Eigenvalues $1 \pm r$, so $\sum\lambda = 2$ and $\sum\lambda^2 = (1 + r)^2 + (1 - r)^2 = 2 + 2r^2$: $ED = 4/(2 + 2r^2) = 2/(1 + r^2)$. Setting $2/(1 + r^2) = 1.99$: $r^2 = 2/1.99 - 1 = 0.005025$, $r = 0.0709$.
>
> (b) Eigenvalues $1 + 2(0.1) = 1.2$ and $0.9$ twice (Exercise 16). $ED = 3^2/(1.44 + 0.81 + 0.81) = 9/3.06 = 2.941$.
>
> (c) The yield-change covariance is dominated by one factor: 1.37 effective dimensions out of nine. Outright bonds are mostly the same bet; to get many independent bets one must build PC-neutral portfolios, which is why the lecture's ED rises to 5.28 with residual portfolios.

> **Solution 8.16**
>
> (a) $R\mathbf{1} = (1 - \rho)\mathbf{1} + \rho\mathbf{1}(\mathbf{1}^{\top}\mathbf{1}) = (1 - \rho + p\rho)\mathbf{1}$. If $\mathbf{u}\cdot\mathbf{1} = 0$, then $R\mathbf{u} = (1 - \rho)\mathbf{u} + \rho\mathbf{1}(\mathbf{1}^{\top}\mathbf{u}) = (1 - \rho)\mathbf{u}$; the vectors orthogonal to $\mathbf{1}$ form a $(p - 1)$-dimensional space, so $1 - \rho$ has multiplicity $p - 1$.
>
> (b) Both eigenvalues must be $\ge 0$: $-1/(p - 1) \le \rho \le 1$.
>
> (c) $(1 + 6\rho)/7 = 0.89$ gives $\rho = (6.23 - 1)/6 = 0.8717$.
>
> (d) $(1 + 6(0.87))/7 = 6.22/7 = 88.86\%$.
>
> (e) All eigenvalues after the first equal $1 - \rho$, so PC2 is not determined (any direction orthogonal to $\mathbf{1}$ qualifies) and no north–south structure can appear. The real data have unequal correlations, and their pattern produces the lecture's PC2.

> **Solution 8.17**
>
> (a) True. $\lambda_1 \ge$ the average eigenvalue $\mathrm{tr}(\Sigma)/p$, so its share is at least $1/p$.
>
> (b) False. Demeaning removes the constant, and the covariance matrix is unchanged by adding constants.
>
> (c) False. The variable's variance is multiplied by $10^4$ and its covariances by 100, so PC1 swings towards it (Worked example 8.3). This is why units matter for covariance PCA.
>
> (d) False in general. They are uncorrelated by construction only in the estimation sample; Worked example 8.7 found 43% correlation out of sample.
>
> (e) False. Removing PC1 leaves an outright position's variance in the other factors, which can be much more than 1% of *its* variance: the variance identity of Exercise 13 subtracts only that position's own PC1 part, $(\mathbf{x}\cdot\boldsymbol\gamma_1)^2\lambda_1$. For the 2001–2005 data the 10-year yield has 91.0% of its variance in PC1, so a PC1 hedge leaves 9.0%, not 1%; and out of sample the PC1 hedge is imperfect.

## 8.13 Summary

A covariance matrix is symmetric and positive semidefinite, so it has an orthonormal basis of eigenvectors with nonnegative eigenvalues: $\Sigma = \Gamma\Lambda\Gamma^{\top}$. Principal component analysis reads this decomposition as a ranking of directions. The first eigenvector is the unit-weight portfolio of greatest variance, the second the greatest at right angles to it, and the eigenvalues are the variances along them, adding up to the total variance. Equivalently, the first component gives the line with the smallest mean squared perpendicular error, and the first $K$ components give the $K$-dimensional approximation with the smallest error (proved here for $K = 1$; the general case is the quoted Eckart–Young theorem). From data, one demeans (and perhaps standardises), forms the sample covariance or takes the SVD of the centred data, and reads off loadings, scores and proportions of variance.

In the Treasury market three components, level, slope and curvature, carry almost all of the variance of daily yield changes (97.0% for 2001–2005). Because the components are portfolios, they are tools: neutral steepeners and flies isolate one factor, hedging out PC1 can raise a strategy's Sharpe ratio, and PC residual portfolios add genuinely new bets, at the cost of leverage, financing and model dependence. The method always produces an answer; whether the answer is robust depends on separated eigenvalues, stable loadings through time, and how well yesterday's loadings explain today's variance.

- Every covariance matrix is positive semidefinite; $\mathrm{Var}(\mathbf{w}^{\top}\mathbf{X}) = \mathbf{w}^{\top}\Sigma\mathbf{w}$, and the total variance is $\mathrm{tr}(\Sigma) = \sum\lambda_k$.
- $\max_{\|\mathbf{a}\| = 1}\mathbf{a}^{\top}\Sigma\mathbf{a} = \lambda_1$ at $\boldsymbol\gamma_1$; the PC scores are uncorrelated with variances $\lambda_k$.
- With the SVD $X = UDV^{\top}$ of centred data: loadings $V$, eigenvalues $d_k^2/(n - 1)$, scores $UD$; `princomp()` divides by $n$.
- Signs of loadings are arbitrary; at most $\min(n - 1, p)$ eigenvalues are nonzero.
- If all covariances are positive, PC1 is simple with all loadings positive: a market factor (Problem Set 2).
- Covariance PCA follows the most volatile variables; correlation PCA treats all equally and has total variance $p$ (Problem Set 3).
- PC-neutral weights: $\beta = \gamma_{y,1}/\gamma_{x,1}$ for curves, a 2 by 2 system for flies, $\mathbf{x}' = \mathbf{x} - (\mathbf{x}\cdot\boldsymbol\gamma_1)\boldsymbol\gamma_1$ for a PC1 hedge.
- Check eigenvalue gaps, rolling stability and out-of-sample variance explained before trusting a component; PCA implies no causation.

## Sources

Course: MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).

- Lecture 9 slides, "Principal Component Analysis: Applications in Finance" (Stefan Andreev): goals and uses of PCA, toy data sets, PCA versus OLS, math overview and SVD, properties and out-of-sample variance explained, workflow, demeaning and standardisation, PCA on time series, the US bond market example, PC portfolios, PC-neutral curves and flies, PC residual portfolios, effective diversity, the PC-neutral fly strategy, the European stock index example, PCA for hedging and the DAX example, conclusions and limitations. Sections 8.2–8.5, 8.7, 8.8, 8.10, 8.11.
- Lecture 9 video transcript (Stefan Andreev): the toy models, robustness demonstration, eigenvalue separation and log plots, normalisation examples, demeaning of prices, time-series hyperparameters and sampling frequency, the yield-curve loadings and their macroeconomic reading, PC portfolios, leverage, and the Covid regime change. Sections 8.2, 8.7, 8.8, 8.10, 8.11.
- Reading, "Principal Components Analysis in Finance: Modeling the Dynamics of Interest Rates" (Peter Kempthorne, 2016): the six-day Treasury example, SVD, total variance, eigenvalues, proportions, loadings and their interpretation as level, spread and curvature. Section 8.8, Worked example 8.4, Exercise 9.
- "Sample R Code" for the reading and the five-year PCA of US Treasury yields (Peter Kempthorne, 2022): data preparation, SVD, column variances, loadings, PC scores and cumulative scores, `princomp()` and `screeplot()`. Sections 8.8, 8.9, Exercise 8.
- Lecture 4 slides, "Probability Theory" (Peter Kempthorne): $\Sigma = \Gamma\Lambda\Gamma'$, the PCA factor-model form and empirical PCA via SVD. Sections 8.3, 8.4. Lecture 6 slides, "Regression Analysis": the maximisation property of principal component variables. Section 8.4.
- Problem Set 2, Problem 3, "Principal Components (Special Case)": Section 8.6, Theorem 8.3; Exercises 4 and 5 are adapted from it.
- Problem Set 3, Problem 4, "Principal Components Analysis of Yields": Sections 8.7, 8.8; Exercises 10 and 11 are adapted from it.
- Marco Del Giudice, "Effective Dimensionality: A Tutorial" (2020), cited on the lecture's slide 22 for the effective-dimension measure (Section 8.10).

Supplementary (author's own): the direct proof of Theorem 8.3 for symmetric matrices, the Lagrange-multiplier derivation, the reconstruction-error identity and the regression-slope inequality (Exercises 6, 7), the equicorrelation model (Exercise 16), the covariance matrix of Worked example 8.6, and all other numerical examples not attributed to the course.
