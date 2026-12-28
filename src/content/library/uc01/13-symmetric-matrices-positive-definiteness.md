## 13.1 The matrices that applications produce

Look at where the matrices of real problems come from. A bridge engineer writes down a *stiffness matrix*: entry $(i, j)$ says how much force appears at joint $i$ when joint $j$ moves one unit. Newton's third law makes that the same as the force at joint $j$ when joint $i$ moves, so entry $(i, j)$ equals entry $(j, i)$. A statistician writes down a *covariance matrix*: entry $(i, j)$ measures how variable $i$ moves with variable $j$, which is the same as how $j$ moves with $i$. Least squares (Chapter 8) produced the matrix $A^{\mathsf T}A$, whose transpose is $A^{\mathsf T}(A^{\mathsf T})^{\mathsf T} = A^{\mathsf T}A$ again. And whenever we look for the lowest point of a function of several variables, the matrix of second derivatives appears, with $\partial^2 f/\partial x\,\partial y = \partial^2 f/\partial y\,\partial x$.

All four matrices have the same property: they equal their own transpose. A square matrix with $A^{\mathsf T} = A$, that is with $a_{ij} = a_{ji}$ for every $i$ and $j$, is called **symmetric**. Its entries are mirrored across the main diagonal. Lecture 25 of 18.06 opens by calling symmetric matrices "the most important class" of matrices, and this chapter is about why.

The way we now study a matrix is through its eigenvalues and eigenvectors (Chapter 11). So the question is: what does $A^{\mathsf T} = A$ tell us about them? Here is a first experiment. Take

$$
A = \begin{bmatrix} 5 & 2\\ 2 & 2 \end{bmatrix}.
$$

The trace is $T = 7$ and the determinant is $D = 10 - 4 = 6$, so the characteristic equation is $\lambda^2 - 7\lambda + 6 = 0$, which factors as $(\lambda - 6)(\lambda - 1) = 0$. The eigenvalues are $\lambda_1 = 6$ and $\lambda_2 = 1$. For eigenvectors, use the shortcut of Chapter 11: when $b \neq 0$, the vector $(b, \lambda - a)$ solves the first row of $(A - \lambda I)\mathbf{x} = \mathbf{0}$. That gives $\mathbf{x}_1 = (2, 1)$ for $\lambda_1 = 6$ and $\mathbf{x}_2 = (2, -4)$, or more simply $(1, -2)$, for $\lambda_2 = 1$. Check: $A\mathbf{x}_1 = (10 + 2, 4 + 2) = (12, 6) = 6\mathbf{x}_1$ and $A(1, -2) = (5 - 4, 2 - 4) = (1, -2)$.

Now compute the dot product of the two eigenvectors: $(2, 1)\cdot(1, -2) = 2 - 2 = 0$. They are perpendicular. Compare the non-symmetric matrix $B = \begin{bmatrix} 4 & 1\\ 2 & 3\end{bmatrix}$ of Chapter 11, whose eigenvectors $(1, 1)$ and $(1, -2)$ meet at about $108.4^\circ$. That was not luck for $A$ and bad luck for $B$. Strang states the two main facts at the start of Lecture 25:

- The eigenvalues of a real symmetric matrix are real.
- The eigenvectors of a symmetric matrix can be chosen perpendicular (and of unit length).

Real eigenvalues mean that the rotation-type behaviour of Chapter 11, with eigenvalues $\pm i$ and no real direction kept, cannot happen. Perpendicular eigenvectors mean that the matrix acts along a set of mutually perpendicular axes, stretching each by its own factor and mixing none of them. Lecture 25 puts it physically: if you look along the right axes, the matrix becomes diagonal and "the directions don't couple together."

The second half of the chapter goes further. Once eigenvalues are known to be real, we can ask whether they are positive. Symmetric matrices whose eigenvalues are all positive are called *positive definite*, and Lecture 27 shows that this one property ties together almost everything in the course: pivots (Chapter 2), determinants (Chapter 10), eigenvalues (Chapter 11), and something new, the number $\mathbf{x}^{\mathsf T}A\mathbf{x}$, which decides whether a function has a minimum and whether a curve is an ellipse or a hyperbola.

Throughout the chapter every matrix is real and square unless we say otherwise, and "symmetric" means real symmetric.

## 13.2 Real eigenvalues

### Why there is something to prove

A real matrix can have complex eigenvalues. The 90-degree rotation $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$ has characteristic equation $\lambda^2 + 1 = 0$ and eigenvalues $\pm i$ (Chapter 11). So "real entries" does not give "real eigenvalues". Something about symmetry must be used, and the proof has to show exactly where.

The difficulty is that, at the start of the proof, we do not yet know that $\lambda$ is real, so we must allow $\lambda$ and its eigenvector $\mathbf{x}$ to be complex. That forces us to recall two facts about complex numbers.

### Complex conjugates

A complex number is $z = a + ib$ with $a$, $b$ real and $i^2 = -1$. Its **complex conjugate** is $\bar z = a - ib$: the same number with $i$ replaced by $-i$. Two facts make conjugates useful.

**Conjugation respects arithmetic.** The conjugate of a sum is the sum of the conjugates, and the conjugate of a product is the product of the conjugates: $\overline{zw} = \bar z\,\bar w$. (Replacing $i$ by $-i$ everywhere in a calculation gives a correct calculation, because $-i$ satisfies $(-i)^2 = -1$ just as $i$ does.) For a vector or matrix, $\bar{\mathbf{x}}$ or $\bar A$ means: conjugate every entry. Then $\overline{A\mathbf{x}} = \bar A\,\bar{\mathbf{x}}$.

**A number times its conjugate is real and not negative.** $z\bar z = (a + ib)(a - ib) = a^2 - iab + iab - i^2b^2 = a^2 + b^2$. The imaginary parts cancel, and the result is $|z|^2$, the squared distance from $z$ to $0$ in the complex plane. It is zero only when $z = 0$.

A number is real exactly when it equals its own conjugate: $a + ib = a - ib$ forces $b = 0$.

For a complex vector $\mathbf{x} = (x_1, \ldots, x_n)$ the second fact gives the right notion of length squared:

$$
\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} = \bar x_1 x_1 + \bar x_2 x_2 + \cdots + \bar x_n x_n = |x_1|^2 + |x_2|^2 + \cdots + |x_n|^2 .
$$

This is a real number, and it is positive unless every $x_k = 0$. Lecture 25 stresses that this, and not $\mathbf{x}^{\mathsf T}\mathbf{x}$, is "the quantity I like" for complex vectors. Without the bar it can fail badly: for $\mathbf{x} = (i, 1)$ we get $\mathbf{x}^{\mathsf T}\mathbf{x} = i^2 + 1 = 0$ even though $\mathbf{x} \neq \mathbf{0}$, while $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} = (-i)(i) + 1 = 2$.

### The proof

> **Theorem 13.1 (real eigenvalues)**
>
> Every eigenvalue of a real symmetric matrix is a real number.

**Proof.** Let $A$ be real with $A^{\mathsf T} = A$, and let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, where for now $\lambda$ and $\mathbf{x}$ may be complex.

*Step 1: conjugate.* Taking conjugates of both sides gives $\bar A\,\bar{\mathbf{x}} = \bar\lambda\,\bar{\mathbf{x}}$. Since $A$ is real, $\bar A = A$, so

$$
A\bar{\mathbf{x}} = \bar\lambda\,\bar{\mathbf{x}} .
$$

(This step alone says something about every real matrix: if $\lambda$ is an eigenvalue with eigenvector $\mathbf{x}$, then $\bar\lambda$ is an eigenvalue with eigenvector $\bar{\mathbf{x}}$. Complex eigenvalues of real matrices come in conjugate pairs, like $\pm i$ for the rotation.)

*Step 2: transpose.* Transposing $A\bar{\mathbf{x}} = \bar\lambda\bar{\mathbf{x}}$ gives $\bar{\mathbf{x}}^{\mathsf T}A^{\mathsf T} = \bar\lambda\,\bar{\mathbf{x}}^{\mathsf T}$. Now, and only now, symmetry enters: $A^{\mathsf T} = A$, so

$$
\bar{\mathbf{x}}^{\mathsf T}A = \bar\lambda\,\bar{\mathbf{x}}^{\mathsf T} .
$$

*Step 3: compute one number in two ways.* Consider the single number $\bar{\mathbf{x}}^{\mathsf T}A\mathbf{x}$. Grouping it as $\bar{\mathbf{x}}^{\mathsf T}(A\mathbf{x})$ and using $A\mathbf{x} = \lambda\mathbf{x}$ gives $\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$. Grouping it as $(\bar{\mathbf{x}}^{\mathsf T}A)\mathbf{x}$ and using Step 2 gives $\bar\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$. Therefore

$$
\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} = \bar\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} .
$$

*Step 4: cancel.* The number $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} = |x_1|^2 + \cdots + |x_n|^2$ is positive because $\mathbf{x} \neq \mathbf{0}$. Dividing by it gives $\lambda = \bar\lambda$, so $\lambda$ is real. ∎

Two remarks complete the picture.

**Real eigenvectors.** Once $\lambda$ is real, $A - \lambda I$ is a real singular matrix, and elimination on a real matrix finds real special solutions of $(A - \lambda I)\mathbf{x} = \mathbf{0}$ (Chapter 5). So every eigenvalue of a symmetric matrix has *real* eigenvectors, and from now on all our eigenvectors will be real.

**Where symmetry was used, and what replaces it for complex matrices.** Symmetry was used once, in Step 2, to replace $A^{\mathsf T}$ by $A$; reality of $A$ was used once, in Step 1, to replace $\bar A$ by $A$. If $A$ itself were complex, Step 1 would give $\bar A\bar{\mathbf{x}} = \bar\lambda\bar{\mathbf{x}}$ and Step 2 would give $\bar{\mathbf{x}}^{\mathsf T}\bar A^{\mathsf T} = \bar\lambda\bar{\mathbf{x}}^{\mathsf T}$, and the proof goes through provided $\bar A^{\mathsf T} = A$. Lecture 25 calls such matrices the "good" complex matrices: they have real eigenvalues and perpendicular eigenvectors. They are called *Hermitian*, and Chapter 14 treats them properly. For real matrices the bar does nothing and the condition is just $A^{\mathsf T} = A$, which, as Strang remarks, covers the overwhelming majority of applications.

> **Worked example 13.1: watching the proof work, and fail**
>
> *A symmetric case.* For $A = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$ the characteristic polynomial is $\lambda^2 - 7\lambda + 6$, with discriminant $T^2 - 4D = 49 - 24 = 25 > 0$, so both roots are real. In general a 2 by 2 symmetric matrix $\begin{bmatrix} a & b\\ b & c\end{bmatrix}$ has $T^2 - 4D = (a + c)^2 - 4(ac - b^2) = (a - c)^2 + 4b^2$, a sum of squares, which is never negative. So every 2 by 2 symmetric matrix has real eigenvalues, confirming Theorem 13.1 by direct algebra; and the discriminant is zero only when $a = c$ and $b = 0$, that is when $A = aI$.
>
> *A non-symmetric case.* For the rotation $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$ take $\lambda = i$ and $\mathbf{x} = (i, 1)$: indeed $R\mathbf{x} = (-1, i) = i(i, 1)$. Step 1 holds: $R\bar{\mathbf{x}} = R(-i, 1) = (-1, -i) = -i(-i, 1)$, so $\bar\lambda = -i$ is also an eigenvalue. Step 2 fails: $R^{\mathsf T} = -R \neq R$. Following the steps with $R^{\mathsf T} = -R$ gives $\bar{\mathbf{x}}^{\mathsf T}R = -\bar\lambda\,\bar{\mathbf{x}}^{\mathsf T}$, and the comparison in Step 3 yields $\lambda = -\bar\lambda$: the eigenvalue is purely imaginary, which $\pm i$ is.

> **Warning: a tempting false proof**
>
> Problem Set 8 offers this "proof" that every real matrix has real eigenvalues: from $A\mathbf{x} = \lambda\mathbf{x}$ get $\mathbf{x}^{\mathsf T}A\mathbf{x} = \lambda\,\mathbf{x}^{\mathsf T}\mathbf{x}$, so $\lambda = \mathbf{x}^{\mathsf T}A\mathbf{x}/\mathbf{x}^{\mathsf T}\mathbf{x}$ is real. The hidden assumption is that $\mathbf{x}$ is real. If $\mathbf{x}$ is complex, neither $\mathbf{x}^{\mathsf T}A\mathbf{x}$ nor $\mathbf{x}^{\mathsf T}\mathbf{x}$ need be real, and $\mathbf{x}^{\mathsf T}\mathbf{x}$ can even be zero: for the rotation and $\mathbf{x} = (i, 1)$ it is $i^2 + 1 = 0$. The correct proof uses $\bar{\mathbf{x}}^{\mathsf T}$, and uses symmetry.

## 13.3 Perpendicular eigenvectors

### Different eigenvalues: perpendicular automatically

> **Theorem 13.2 (perpendicular eigenvectors)**
>
> Let $A$ be symmetric. If $A\mathbf{x} = \lambda_1\mathbf{x}$ and $A\mathbf{y} = \lambda_2\mathbf{y}$ with $\lambda_1 \neq \lambda_2$, then $\mathbf{x}^{\mathsf T}\mathbf{y} = 0$.

**Proof.** The proof is the same trick as before: compute one number in two ways. The number is $\mathbf{x}^{\mathsf T}A\mathbf{y}$ (all vectors real, by the remark after Theorem 13.1).

Grouped as $\mathbf{x}^{\mathsf T}(A\mathbf{y})$ it equals $\lambda_2\,\mathbf{x}^{\mathsf T}\mathbf{y}$.

Grouped as $(\mathbf{x}^{\mathsf T}A)\mathbf{y}$, use $\mathbf{x}^{\mathsf T}A = \mathbf{x}^{\mathsf T}A^{\mathsf T} = (A\mathbf{x})^{\mathsf T} = \lambda_1\mathbf{x}^{\mathsf T}$, where symmetry was used in the first equality. So it equals $\lambda_1\,\mathbf{x}^{\mathsf T}\mathbf{y}$.

Subtracting, $(\lambda_1 - \lambda_2)\,\mathbf{x}^{\mathsf T}\mathbf{y} = 0$. Since $\lambda_1 - \lambda_2 \neq 0$, we can divide by it: $\mathbf{x}^{\mathsf T}\mathbf{y} = 0$. ∎

For $B = \begin{bmatrix} 4 & 1\\ 2 & 3\end{bmatrix}$ the proof breaks at exactly one point: $\mathbf{x}^{\mathsf T}B \neq (B\mathbf{x})^{\mathsf T}$ because $B^{\mathsf T} \neq B$. That is why its eigenvectors are not perpendicular.

### Repeated eigenvalues: perpendicular by choice

Lecture 25 is careful about the wording. For the identity matrix every nonzero vector is an eigenvector (all with $\lambda = 1$), and most pairs of vectors are *not* perpendicular. So the honest statement is that the eigenvectors **can be chosen** perpendicular. When an eigenvalue is repeated, its eigenspace is a plane (or larger), and inside that plane we are free to pick a perpendicular pair. Gram–Schmidt (Chapter 9) does it mechanically: take any basis of the eigenspace and orthonormalize it. Every combination of eigenvectors for the same $\lambda$ is again an eigenvector for $\lambda$, so the Gram–Schmidt vectors are still eigenvectors.

There is a second, deeper part of the claim, which the lecture also asserts: a symmetric matrix always has a *complete* set of eigenvectors, $n$ of them, independent. A repeated eigenvalue of a symmetric matrix never comes with "too few" eigenvectors, the trouble we met in Chapter 11 with $\begin{bmatrix} 3 & 2\\ 0 & 3\end{bmatrix}$. That is part of the spectral theorem, proved in Section 13.4.

> **Worked example 13.2: a repeated eigenvalue**
>
> Let $A = \begin{bmatrix} 2 & 1 & 1\\ 1 & 2 & 1\\ 1 & 1 & 2\end{bmatrix} = I + J$, where $J$ is the 3 by 3 matrix of all ones.
>
> *Eigenvalues.* $J$ has rank 1, so $\lambda = 0$ is an eigenvalue of $J$ with a two-dimensional eigenspace (the null space, the plane $x_1 + x_2 + x_3 = 0$), and the trace $3$ of $J$ supplies the third eigenvalue, $3$, with eigenvector $(1, 1, 1)$. Adding $I$ adds 1 to every eigenvalue and keeps the eigenvectors (Chapter 11). So $A$ has eigenvalues $4, 1, 1$. Check: trace $4 + 1 + 1 = 6 = 2 + 2 + 2$, and determinant $4\cdot 1\cdot 1 = 4$; by cofactors, $\det A = 2(4 - 1) - 1(2 - 1) + 1(1 - 2) = 6 - 1 - 1 = 4$.
>
> *Eigenvectors.* For $\lambda = 4$: $\mathbf{x}_1 = (1, 1, 1)$. For $\lambda = 1$: every nonzero vector in the plane $x_1 + x_2 + x_3 = 0$, for instance $\mathbf{v} = (1, -1, 0)$ and $\mathbf{w} = (1, 0, -1)$. Theorem 13.2 promises $\mathbf{x}_1 \perp \mathbf{v}$ and $\mathbf{x}_1 \perp \mathbf{w}$, and indeed both dot products are $1 - 1 = 0$. But $\mathbf{v}\cdot\mathbf{w} = 1 \neq 0$: two eigenvectors for the *same* eigenvalue need not be perpendicular.
>
> *Choosing them perpendicular.* Gram–Schmidt keeps $\mathbf{v}$ and replaces $\mathbf{w}$ by $\mathbf{w} - \frac{\mathbf{v}\cdot\mathbf{w}}{\mathbf{v}\cdot\mathbf{v}}\mathbf{v} = (1, 0, -1) - \tfrac12(1, -1, 0) = (\tfrac12, \tfrac12, -1)$, or, doubled, $(1, 1, -2)$. Check: $A(1, 1, -2) = (2 + 1 - 2, 1 + 2 - 2, 1 + 1 - 4) = (1, 1, -2)$, still an eigenvector for $\lambda = 1$. Dividing by the lengths $\sqrt3$, $\sqrt2$ and $\sqrt6$ gives three orthonormal eigenvectors
>
> $\mathbf{q}_1 = \tfrac{1}{\sqrt3}(1, 1, 1)$, $\mathbf{q}_2 = \tfrac{1}{\sqrt2}(1, -1, 0)$, $\mathbf{q}_3 = \tfrac{1}{\sqrt6}(1, 1, -2)$.

## 13.4 The spectral theorem: A = QΛQᵀ

### From S to Q

Chapter 11 wrote a diagonalizable matrix as $A = S\Lambda S^{-1}$, with the eigenvectors in the columns of $S$ and the eigenvalues on the diagonal of $\Lambda$. For a symmetric matrix we can choose the eigenvectors orthonormal, so the eigenvector matrix has orthonormal columns. Lecture 25 asks which letter to use, and the answer is the letter of Chapter 9: $Q$. A square matrix with orthonormal columns satisfies $Q^{\mathsf T}Q = I$, so $Q^{-1} = Q^{\mathsf T}$, and the factorization becomes

$$
A = Q\Lambda Q^{-1} = Q\Lambda Q^{\mathsf T} .
$$

The converse is immediate. If $A = Q\Lambda Q^{\mathsf T}$ with $\Lambda$ diagonal (so $\Lambda^{\mathsf T} = \Lambda$), then $A^{\mathsf T} = (Q^{\mathsf T})^{\mathsf T}\Lambda^{\mathsf T}Q^{\mathsf T} = Q\Lambda Q^{\mathsf T} = A$, using the rule $(BCD)^{\mathsf T} = D^{\mathsf T}C^{\mathsf T}B^{\mathsf T}$ from Chapter 3. Strang calls this one of the famous theorems of linear algebra. Mathematicians call it the **spectral theorem**, because the *spectrum* of a matrix is its set of eigenvalues, and the factorization breaks the matrix into pure pieces as a prism breaks light; in mechanics it is the **principal axis theorem**.

> **Theorem 13.3 (spectral theorem)**
>
> A real $n$ by $n$ matrix $A$ is symmetric if and only if $A = Q\Lambda Q^{\mathsf T}$ for some orthogonal matrix $Q$ (meaning $Q^{\mathsf T}Q = I$) and some real diagonal matrix $\Lambda$. The diagonal entries of $\Lambda$ are the eigenvalues of $A$, and the columns of $Q$ are orthonormal eigenvectors.

We have proved "if". The lecture leaves the proof of "only if", the existence of a complete orthonormal set of eigenvectors, to the textbook. Here is a complete proof; it uses only Theorem 13.1, orthonormal bases (Chapter 9), and induction on $n$.

**Proof of "only if".** For $n = 1$ there is nothing to prove: $A = [a] = [1][a][1]$. Suppose the statement is true for all symmetric matrices of size $n - 1$, and let $A$ be symmetric of size $n$.

*A first eigenvector.* The characteristic polynomial $\det(A - \lambda I)$ has degree $n$, so it has at least one root $\lambda_1$, possibly complex at first sight (this is the fundamental theorem of algebra). By Theorem 13.1, $\lambda_1$ is real, and by the remark after it there is a real eigenvector; scale it to a unit vector $\mathbf{q}_1$.

*Complete it to an orthonormal basis.* Extend $\mathbf{q}_1$ to a basis of $\mathbb{R}^n$ and apply Gram–Schmidt to obtain orthonormal vectors $\mathbf{q}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n$. Put them in the columns of an orthogonal matrix $Q_1 = \begin{bmatrix}\mathbf{q}_1 & U\end{bmatrix}$, where $U$ is $n$ by $n - 1$ with $U^{\mathsf T}U = I$ and $U^{\mathsf T}\mathbf{q}_1 = \mathbf{0}$.

*Look at A in this basis.* Compute $Q_1^{\mathsf T}AQ_1$ block by block:

$$
Q_1^{\mathsf T}AQ_1 = \begin{bmatrix}\mathbf{q}_1^{\mathsf T}A\mathbf{q}_1 & \mathbf{q}_1^{\mathsf T}AU\\ U^{\mathsf T}A\mathbf{q}_1 & U^{\mathsf T}AU\end{bmatrix}
= \begin{bmatrix}\lambda_1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & A'\end{bmatrix}, \qquad A' = U^{\mathsf T}AU .
$$

The corner is $\mathbf{q}_1^{\mathsf T}(\lambda_1\mathbf{q}_1) = \lambda_1$. The lower-left block is $U^{\mathsf T}(\lambda_1\mathbf{q}_1) = \lambda_1U^{\mathsf T}\mathbf{q}_1 = \mathbf{0}$. The upper-right block is the transpose of the lower-left one, because $(U^{\mathsf T}A\mathbf{q}_1)^{\mathsf T} = \mathbf{q}_1^{\mathsf T}A^{\mathsf T}U = \mathbf{q}_1^{\mathsf T}AU$; here symmetry was used, and it is the step that fails for non-symmetric matrices. Finally $A'^{\mathsf T} = U^{\mathsf T}A^{\mathsf T}U = A'$, so $A'$ is symmetric of size $n - 1$.

*Use the induction hypothesis.* Write $A' = W\Lambda'W^{\mathsf T}$ with $W$ orthogonal of size $n - 1$. Then $Q = Q_1\begin{bmatrix} 1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & W\end{bmatrix}$ is a product of orthogonal matrices, hence orthogonal (writing $Q'$ for the block matrix $\begin{bmatrix} 1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & W\end{bmatrix}$, which is orthogonal because $W$ is, we have $(Q_1Q')^{\mathsf T}(Q_1Q') = Q'^{\mathsf T}Q_1^{\mathsf T}Q_1Q' = I$), and multiplying out,

$$
Q^{\mathsf T}AQ = \begin{bmatrix} 1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & W^{\mathsf T}\end{bmatrix}\begin{bmatrix}\lambda_1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & A'\end{bmatrix}\begin{bmatrix} 1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & W\end{bmatrix} = \begin{bmatrix}\lambda_1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & \Lambda'\end{bmatrix} = \Lambda .
$$

So $A = Q\Lambda Q^{\mathsf T}$. Multiplying by $Q$ on the right gives $AQ = Q\Lambda$, which says column by column that $A\mathbf{q}_k = \lambda_k\mathbf{q}_k$: the columns of $Q$ are orthonormal eigenvectors and the $\lambda_k$ are the eigenvalues. ∎

Notice what the proof never needed: it never assumed the eigenvalues were different. Repeated eigenvalues are handled automatically, and they always come with a full set of eigenvectors.

### Columns times rows: a sum of projections

Lecture 25 takes one more step. Multiply out $Q\Lambda Q^{\mathsf T}$ as columns times rows (Chapter 2, Way 4). The columns of $Q\Lambda$ are $\lambda_1\mathbf{q}_1, \ldots, \lambda_n\mathbf{q}_n$ and the rows of $Q^{\mathsf T}$ are $\mathbf{q}_1^{\mathsf T}, \ldots, \mathbf{q}_n^{\mathsf T}$, so

$$
A = \lambda_1\mathbf{q}_1\mathbf{q}_1^{\mathsf T} + \lambda_2\mathbf{q}_2\mathbf{q}_2^{\mathsf T} + \cdots + \lambda_n\mathbf{q}_n\mathbf{q}_n^{\mathsf T} .
$$

Each piece $P_k = \mathbf{q}_k\mathbf{q}_k^{\mathsf T}$ is a matrix we know from Chapter 8: the projection matrix $\mathbf{a}\mathbf{a}^{\mathsf T}/\mathbf{a}^{\mathsf T}\mathbf{a}$ onto the line through $\mathbf{a}$, with $\mathbf{a} = \mathbf{q}_k$ a unit vector so that the denominator is 1. It is symmetric, and $P_k^2 = \mathbf{q}_k(\mathbf{q}_k^{\mathsf T}\mathbf{q}_k)\mathbf{q}_k^{\mathsf T} = P_k$. Different pieces annihilate each other: $P_jP_k = \mathbf{q}_j(\mathbf{q}_j^{\mathsf T}\mathbf{q}_k)\mathbf{q}_k^{\mathsf T} = 0$ for $j \neq k$. And they add up to the identity, $P_1 + \cdots + P_n = QQ^{\mathsf T} = I$.

> **Key idea: what a symmetric matrix does**
>
> Every symmetric matrix is a combination of projections onto mutually perpendicular lines: $A = \sum_k \lambda_k\mathbf{q}_k\mathbf{q}_k^{\mathsf T}$. To compute $A\mathbf{x}$, split $\mathbf{x}$ into its components $(\mathbf{q}_k^{\mathsf T}\mathbf{x})\mathbf{q}_k$ along the perpendicular axes, multiply each component by its own eigenvalue, and add. No axis is mixed with any other.

This is the precise version of "the directions don't couple". In the coordinates $\mathbf{y} = Q^{\mathsf T}\mathbf{x}$ (the components of $\mathbf{x}$ along the eigenvectors), the equation $A\mathbf{x} = \mathbf{b}$ becomes $\Lambda\mathbf{y} = Q^{\mathsf T}\mathbf{b}$: $n$ separate scalar equations.

> **Worked example 13.3: the spectral theorem in numbers**
>
> For $A = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$ we found $\lambda_1 = 6$ with $(2, 1)$ and $\lambda_2 = 1$ with $(1, -2)$. Both have length $\sqrt5$, so
>
> $Q = \dfrac{1}{\sqrt5}\begin{bmatrix} 2 & 1\\ 1 & -2\end{bmatrix}$, $\quad\Lambda = \begin{bmatrix} 6 & 0\\ 0 & 1\end{bmatrix}$, $\quad Q^{\mathsf T}Q = \dfrac15\begin{bmatrix} 4 + 1 & 2 - 2\\ 2 - 2 & 1 + 4\end{bmatrix} = I$.
>
> *Check the product.* $Q\Lambda = \frac{1}{\sqrt5}\begin{bmatrix} 12 & 1\\ 6 & -2\end{bmatrix}$ and $Q\Lambda Q^{\mathsf T} = \frac15\begin{bmatrix} 12 & 1\\ 6 & -2\end{bmatrix}\begin{bmatrix} 2 & 1\\ 1 & -2\end{bmatrix} = \frac15\begin{bmatrix} 25 & 10\\ 10 & 10\end{bmatrix} = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$.
>
> *The two projections.* $P_1 = \mathbf{q}_1\mathbf{q}_1^{\mathsf T} = \frac15\begin{bmatrix} 4 & 2\\ 2 & 1\end{bmatrix}$ and $P_2 = \mathbf{q}_2\mathbf{q}_2^{\mathsf T} = \frac15\begin{bmatrix} 1 & -2\\ -2 & 4\end{bmatrix}$. They add to $I$, their product is $\frac{1}{25}\begin{bmatrix} 4 - 4 & -8 + 8\\ 2 - 2 & -4 + 4\end{bmatrix} = 0$, and $6P_1 + 1P_2 = \frac15\begin{bmatrix} 24 + 1 & 12 - 2\\ 12 - 2 & 6 + 4\end{bmatrix} = A$.
>
> *Using it.* To compute $A\mathbf{x}$ for $\mathbf{x} = (1, 3)$: its components along the axes are $\mathbf{q}_1^{\mathsf T}\mathbf{x} = 5/\sqrt5 = \sqrt5$ and $\mathbf{q}_2^{\mathsf T}\mathbf{x} = -5/\sqrt5 = -\sqrt5$. Multiply by $6$ and $1$: $A\mathbf{x} = 6\sqrt5\,\mathbf{q}_1 - \sqrt5\,\mathbf{q}_2 = 6(2, 1) - (1, -2) = (11, 8)$. Directly: $(5 + 6, 2 + 6) = (11, 8)$.

Figure f13-1 shows what $A$ does to the unit circle, side by side with the non-symmetric $B$ of Chapter 11. On the left, the circle is carried to an ellipse whose axes lie exactly along the perpendicular eigenvectors: the long semi-axis, of length 6, along $(2, 1)$, and the short one, of length 1, along $(1, -2)$. Notice that the eigen-directions *are* the axes. On the right, $B$ also carries the circle to an ellipse, but its eigenvectors $(1, 1)$ and $(1, -2)$ are not perpendicular and do not point along the axes of that ellipse.

<!-- visual:f13-1 -->

### Consequences you can use at once

Three facts follow from $A = Q\Lambda Q^{\mathsf T}$ with almost no work.

**Powers and inverses.** $A^2 = Q\Lambda Q^{\mathsf T}Q\Lambda Q^{\mathsf T} = Q\Lambda^2Q^{\mathsf T}$, and in general $A^k = Q\Lambda^kQ^{\mathsf T}$. If no eigenvalue is zero, $A^{-1} = Q\Lambda^{-1}Q^{\mathsf T}$, which is again symmetric with eigenvalues $1/\lambda_k$.

**The energy in eigen-coordinates.** For any vector $\mathbf{x}$, put $\mathbf{y} = Q^{\mathsf T}\mathbf{x}$, so $y_k = \mathbf{q}_k^{\mathsf T}\mathbf{x}$. Then

$$
\mathbf{x}^{\mathsf T}A\mathbf{x} = \mathbf{x}^{\mathsf T}Q\Lambda Q^{\mathsf T}\mathbf{x} = (Q^{\mathsf T}\mathbf{x})^{\mathsf T}\Lambda(Q^{\mathsf T}\mathbf{x}) = \mathbf{y}^{\mathsf T}\Lambda\mathbf{y} = \lambda_1y_1^2 + \lambda_2y_2^2 + \cdots + \lambda_ny_n^2 .
$$

The cross terms have disappeared. This identity will do most of the work in Sections 13.6 to 13.9. Since $Q$ is orthogonal, $\mathbf{y}$ has the same length as $\mathbf{x}$: $\mathbf{y}^{\mathsf T}\mathbf{y} = \mathbf{x}^{\mathsf T}QQ^{\mathsf T}\mathbf{x} = \mathbf{x}^{\mathsf T}\mathbf{x}$.

**Diagonal entries lie between the extreme eigenvalues.** Take $\mathbf{x} = \mathbf{e}_i$, the $i$-th column of $I$. Then $\mathbf{e}_i^{\mathsf T}A\mathbf{e}_i = a_{ii}$, and the identity above gives $a_{ii} = \sum_k\lambda_ky_k^2$ with $\sum_ky_k^2 = 1$: a weighted average of the eigenvalues with weights $y_k^2 \geq 0$ adding to 1. So $\lambda_{\min} \leq a_{ii} \leq \lambda_{\max}$ (Problem Set 8 asks for the upper half). For $A = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$: both diagonal entries, 5 and 2, lie between $1$ and $6$. In particular, a symmetric matrix with a negative diagonal entry must have a negative eigenvalue.

> **Limitation: symmetric is sufficient, not necessary**
>
> Real eigenvalues and orthonormal eigenvectors are guaranteed by symmetry, but symmetry is not the only route to *real eigenvalues*: the triangular matrix $\begin{bmatrix} 1 & 5\\ 0 & 2\end{bmatrix}$ has real eigenvalues 1 and 2. What symmetry adds is the orthonormal eigenvectors, and that part is exact: a real matrix has $n$ orthonormal real eigenvectors if and only if it is symmetric, by Theorem 13.3. The eigenvectors $(1, 0)$ and $(5, 1)$ of that triangular matrix are not perpendicular.

## 13.5 Pivots and the signs of eigenvalues

### Why we want signs without eigenvalues

Once we know the eigenvalues of a symmetric matrix are real, the next question is whether they are positive or negative. For differential equations that decides stability (Chapter 12): $e^{\lambda t}$ grows when $\lambda > 0$ and decays when $\lambda < 0$. But computing eigenvalues is expensive. Lecture 25 is blunt about it: for a 50 by 50 matrix, finding the roots of the degree-50 polynomial $\det(A - \lambda I)$ is a very bad method, numerically unstable, and the 50 answers that come out would be highly unreliable. Professional software uses quite different algorithms, and even those cost real work.

Pivots, on the other hand, are cheap and safe to compute: elimination takes about $n^3/3$ operations (Chapter 2). They are not the eigenvalues. But for symmetric matrices they carry the one piece of information we most want.

> **Theorem 13.4 (pivot signs are eigenvalue signs)**
>
> Let $A$ be symmetric, and suppose elimination on $A$ needs no row exchanges and produces $n$ nonzero pivots. Then the number of positive pivots equals the number of positive eigenvalues, and the number of negative pivots equals the number of negative eigenvalues.

Lecture 25 illustrates with a 50 by 50 symmetric matrix: if 28 pivots come out positive and 22 negative, then 28 eigenvalues are positive and 22 are negative, though no single pivot equals any eigenvalue.

### A check in the 2 by 2 case

Before the general proof, see it directly for $A = \begin{bmatrix} a & b\\ b & c\end{bmatrix}$ with $a \neq 0$ and $\Delta = ac - b^2 \neq 0$ (we write $\Delta$ for this determinant here, because $D$ is about to name the diagonal matrix of pivots). The pivots are $a$ and $\Delta/a$ (the second pivot is $c - (b/a)b$), and the eigenvalues satisfy $\lambda_1\lambda_2 = \Delta$ and $\lambda_1 + \lambda_2 = a + c$.

- If $\Delta < 0$: the eigenvalues have opposite signs (their product is negative), and so do the pivots, since $a\cdot(\Delta/a) = \Delta < 0$. One of each.
- If $\Delta > 0$: the eigenvalues have the same sign, and so do the pivots. The pivots share the sign of $a$. The eigenvalues share the sign of $a + c$. And these agree: $ac > b^2 \geq 0$ forces $a$ and $c$ to have the same sign, so $a + c$ has the sign of $a$.

### The product is not enough

One connection is easy and Lecture 25 points it out: the product of the pivots equals the product of the eigenvalues, because both equal $\det A$ (the pivots when there are no row exchanges, the eigenvalues always). But a product only tells us whether the number of negative factors is even or odd. Theorem 13.4 tells us the number itself.

### Proof of Theorem 13.4

Because there are no row exchanges, $A = LU$, and since $A$ is symmetric this is $A = LDL^{\mathsf T}$, where $L$ is lower triangular with 1s on the diagonal and $D = \operatorname{diag}(d_1, \ldots, d_n)$ holds the pivots (Section 3.8). Now deform $L$ into $I$. For $0 \leq t \leq 1$ let

$$
L_t = I + t(L - I), \qquad A_t = L_tDL_t^{\mathsf T} .
$$

Each $L_t$ is lower triangular with 1s on its diagonal (the off-diagonal entries of $L$ are simply scaled by $t$), so $\det L_t = 1$. Each $A_t$ is symmetric, because $(L_tDL_t^{\mathsf T})^{\mathsf T} = L_tD^{\mathsf T}L_t^{\mathsf T} = A_t$. At $t = 1$, $A_1 = A$. At $t = 0$, $A_0 = D$, whose eigenvalues are the pivots $d_1, \ldots, d_n$.

For every $t$, $\det A_t = \det L_t\cdot\det D\cdot\det L_t^{\mathsf T} = d_1d_2\cdots d_n \neq 0$. So $0$ is never an eigenvalue of any $A_t$. List the (real) eigenvalues of $A_t$ in increasing order, $\lambda_1(t) \leq \cdots \leq \lambda_n(t)$. The entries of $A_t$ are polynomials in $t$, and a fact from analysis, which we accept here, is that the ordered real roots of a polynomial with only real roots move continuously when its coefficients move continuously. So each $\lambda_k(t)$ is a continuous function of $t$ on $[0, 1]$ that is never zero. By the intermediate value theorem it can never change sign: to pass from negative to positive it would have to cross zero. Therefore $\lambda_k(1)$ has the same sign as $\lambda_k(0)$ for every $k$, and the eigenvalues of $A$ have the same signs, counted with multiplicity, as the pivots $d_1, \ldots, d_n$. ∎

> **Limitation: row exchanges and zero pivots**
>
> Theorem 13.4 assumes elimination runs without row exchanges and with no zero pivot. If a zero appears in a pivot position, the factorization $A = LDL^{\mathsf T}$ breaks down (exchanging rows alone would destroy the symmetry), and the theorem as stated says nothing. *Beyond the course:* the general statement, *Sylvester's law of inertia*, says that $A$ and $C^{\mathsf T}AC$ have the same numbers of positive, negative and zero eigenvalues for every invertible $C$; with $C = (L^{-1})^{\mathsf T}$ it contains Theorem 13.4.

### Shifting: counting eigenvalues in any interval

Lecture 25 adds a practical twist. The matrix $A - sI$ has eigenvalues $\lambda_k - s$ (Chapter 11). So, whenever elimination on $A - sI$ runs without a zero pivot or row exchange (that is, for every $s$ at which Theorem 13.4 applies to $A - sI$), the number of positive pivots of $A - sI$ is the number of eigenvalues of $A$ that are *greater than* $s$. Strang's example shifts by $7I$ to learn how many eigenvalues lie above 7. Doing this for several shifts traps every eigenvalue in an interval as narrow as we like, using nothing but elimination. *Beyond the course:* this is the idea behind the bisection methods used in numerical software for symmetric eigenvalue problems.

> **Worked example 13.4: counting signs with pivots, then shifting**
>
> Let $A = \begin{bmatrix} 1 & 2 & 0\\ 2 & 1 & 2\\ 0 & 2 & 1\end{bmatrix}$.
>
> *Pivots of A.* The first pivot is $1$. The multiplier $\ell_{21} = 2$ turns row 2 into $(0, 1 - 4, 2) = (0, -3, 2)$, and row 3 needs nothing ($\ell_{31} = 0$). The second pivot is $-3$. The multiplier $\ell_{32} = 2/(-3) = -\tfrac23$ turns the last entry into $1 - (-\tfrac23)(2) = \tfrac73$. Pivots $1, -3, \tfrac73$: two positive, one negative. Theorem 13.4 predicts two positive eigenvalues and one negative. Product of pivots: $1\cdot(-3)\cdot\tfrac73 = -7 = \det A$.
>
> *The eigenvalues.* Here we can find them exactly. Write $A = I + 2T$ with $T = \begin{bmatrix} 0 & 1 & 0\\ 1 & 0 & 1\\ 0 & 1 & 0\end{bmatrix}$. The characteristic polynomial of $T$ is $-\lambda^3 + 2\lambda$, with roots $0$ and $\pm\sqrt2$ and eigenvectors $(1, 0, -1)$, $(1, \sqrt2, 1)$ and $(1, -\sqrt2, 1)$. So $A$ has eigenvalues $1$, $1 + 2\sqrt2 \approx 3.828$ and $1 - 2\sqrt2 \approx -1.828$: two positive, one negative, as predicted. Their product is $1\cdot(1 - 8) = -7$, and their sum is $3 = \operatorname{tr}A$.
>
> *Shift by 2.* $A - 2I = \begin{bmatrix} -1 & 2 & 0\\ 2 & -1 & 2\\ 0 & 2 & -1\end{bmatrix}$. First pivot $-1$; $\ell_{21} = 2/(-1) = -2$ turns row 2 into $(0, -1 + 4, 2) = (0, 3, 2)$; second pivot $3$; $\ell_{32} = \tfrac23$ gives last pivot $-1 - \tfrac23\cdot 2 = -\tfrac73$. Pivots $-1, 3, -\tfrac73$: exactly one positive. So exactly one eigenvalue of $A$ exceeds 2, which is right: only $3.828$ does.

The interactive below lets you slide the shift $s$ continuously and watch the count of positive pivots of $A - sI$ step up or down by one exactly when $s$ passes an eigenvalue.

<!-- visual:i13-2 -->

## 13.6 Positive definite matrices

### The definition

Lecture 25 introduces positive definite matrices as an "excellent" subclass of the good symmetric matrices: those whose eigenvalues are all positive. Lecture 27 then puts a different property at the centre, the one Strang calls his favourite and the definition used in most presentations. It involves the number $\mathbf{x}^{\mathsf T}A\mathbf{x}$, which is $\mathbf{x}$ (as a row) times $A$ times $\mathbf{x}$ (as a column): a 1 by $n$ times $n$ by $n$ times $n$ by 1 product, so a single number for each vector $\mathbf{x}$.

> **Definition (positive definite)**
>
> A symmetric matrix $A$ is **positive definite** if $\mathbf{x}^{\mathsf T}A\mathbf{x} > 0$ for every nonzero vector $\mathbf{x}$ in $\mathbb{R}^n$.

The number $\mathbf{x}^{\mathsf T}A\mathbf{x}$ is often called the **energy** of $\mathbf{x}$, because in mechanics $\frac12\mathbf{x}^{\mathsf T}K\mathbf{x}$ is the energy stored in a structure with stiffness matrix $K$ when its joints are displaced by $\mathbf{x}$ (the 18.06 Exam 3 solutions refer to the "energy test"). The definition demands positive energy in *every* direction. Symmetry is always part of the definition; Lecture 25 says so outright.

A first analogy: positive definite matrices are to symmetric matrices what positive numbers are to real numbers. A 1 by 1 matrix $[a]$ is positive definite exactly when $ax^2 > 0$ for all $x \neq 0$, that is when $a > 0$. The analogy goes a long way, as we will see: sums of positive definite matrices are positive definite, inverses are, and $A^{\mathsf T}A$ behaves like a square. It breaks where order matters: two positive numbers always commute, but the product $AB$ of two positive definite matrices is usually not even symmetric, so it is not positive definite in our sense.

### Four tests

> **Theorem 13.5 (tests for positive definiteness)**
>
> For a symmetric $n$ by $n$ matrix $A$ the following are equivalent; each one is a complete test.
>
> 1. **Eigenvalue test:** all eigenvalues satisfy $\lambda_k > 0$.
> 2. **Determinant test:** all leading determinants are positive: $D_k = \det A_k > 0$ for $k = 1, \ldots, n$, where $A_k$ is the upper-left $k$ by $k$ submatrix.
> 3. **Pivot test:** elimination without row exchanges gives $n$ pivots, all positive.
> 4. **Energy test:** $\mathbf{x}^{\mathsf T}A\mathbf{x} > 0$ for every $\mathbf{x} \neq \mathbf{0}$.

The submatrices $A_1, A_2, \ldots, A_n = A$ in test 2 are the leading submatrices, which Lecture 27 describes as coming down from the northwest corner of $A$: $A_1$ is the single entry $a_{11}$, $A_2$ is the upper-left 2 by 2 block, and so on.

For a 2 by 2 matrix $A = \begin{bmatrix} a & b\\ b & c\end{bmatrix}$ the tests read:

$$
\lambda_1 > 0,\ \lambda_2 > 0 \qquad\Longleftrightarrow\qquad a > 0,\ ac - b^2 > 0 \qquad\Longleftrightarrow\qquad a > 0,\ \frac{ac - b^2}{a} > 0 \qquad\Longleftrightarrow\qquad ax^2 + 2bxy + cy^2 > 0 \text{ for } (x, y) \neq (0, 0).
$$

The middle two say the same thing in two ways: the pivots are $a$ and $(ac - b^2)/a$, so the pivots are positive exactly when the leading determinants are. In general the $k$-th pivot is $d_k = D_k/D_{k-1}$ (with $D_0 = 1$), as we prove below. The last test expands $\mathbf{x}^{\mathsf T}A\mathbf{x}$, which Section 13.7 does in detail.

**Proof of Theorem 13.5.** We prove $1 \Leftrightarrow 4$, then $4 \Rightarrow 2 \Rightarrow 3$, and finally $3 \Rightarrow 4$ in Section 13.7. Together these close the circle.

*$1 \Rightarrow 4$.* Write $A = Q\Lambda Q^{\mathsf T}$ and $\mathbf{y} = Q^{\mathsf T}\mathbf{x}$. By Section 13.4, $\mathbf{x}^{\mathsf T}A\mathbf{x} = \lambda_1y_1^2 + \cdots + \lambda_ny_n^2$. If $\mathbf{x} \neq \mathbf{0}$ then $\mathbf{y} \neq \mathbf{0}$ (since $\mathbf{y}$ has the same length as $\mathbf{x}$), so at least one $y_k^2 > 0$, every term is $\geq 0$, and the sum is positive.

*$4 \Rightarrow 1$.* Take $\mathbf{x} = \mathbf{q}_k$, a unit eigenvector: $\mathbf{q}_k^{\mathsf T}A\mathbf{q}_k = \mathbf{q}_k^{\mathsf T}(\lambda_k\mathbf{q}_k) = \lambda_k$. The energy test says this is positive.

*$4 \Rightarrow 2$.* Fix $k$ and take any nonzero $\hat{\mathbf{x}}$ in $\mathbb{R}^k$. Pad it with zeros: $\mathbf{x} = (\hat{\mathbf{x}}, 0, \ldots, 0)$. The zeros kill every entry of $A$ outside the upper-left corner, so $\mathbf{x}^{\mathsf T}A\mathbf{x} = \hat{\mathbf{x}}^{\mathsf T}A_k\hat{\mathbf{x}}$, and this is positive by test 4. So the symmetric matrix $A_k$ passes the energy test, hence (by $4 \Rightarrow 1$ applied to $A_k$) all its eigenvalues are positive, hence $D_k = \det A_k$, the product of those eigenvalues, is positive.

*$2 \Rightarrow 3$.* Elimination on the first $k$ columns subtracts multiples of rows $1, \ldots, k - 1$ from rows below them. Restricted to the upper-left $k$ by $k$ corner, these are exactly the steps of elimination on $A_k$ itself; so as long as elimination has run without exchanges up to column $k$, the upper-left corner of the current matrix is upper triangular with diagonal $d_1, \ldots, d_k$, and its determinant is still $D_k$ (subtracting a multiple of one row from another does not change determinants, Chapter 10). Hence $d_1d_2\cdots d_k = D_k$ for each $k$ that elimination reaches. Now argue step by step. $d_1 = a_{11} = D_1 > 0$. If $d_1, \ldots, d_{k-1}$ are positive, the $k$-th diagonal entry after $k - 1$ steps is $d_k = D_k/(d_1\cdots d_{k-1}) = D_k/D_{k-1} > 0$. In particular it is not zero, so no row exchange is needed and elimination continues. All $n$ pivots are positive. ∎ (apart from $3 \Rightarrow 4$, which follows in Section 13.7)

> **Worked example 13.5: one entry decides everything**
>
> Lecture 27 starts from $A = \begin{bmatrix} 2 & 6\\ 6 & c\end{bmatrix}$ and asks how large $c$ must be. The first pivot and first leading determinant are $2 > 0$ whatever $c$ is. The determinant is $2c - 36$, so the test requires $c > 18$. The table after this box runs all four tests for four values of $c$: the lecture uses 19, 18, 7 and 20.
>
> The energy column uses $\mathbf{x} = (3, -1)$, where $\mathbf{x}^{\mathsf T}A\mathbf{x} = 2\cdot 9 + 2\cdot 6\cdot 3\cdot(-1) + c = c - 18$: the first two terms cancel in exactly the right way to expose the margin $c - 18$. The eigenvalues for $c = 20$ come from $\lambda^2 - 22\lambda + 4 = 0$: $\lambda = 11 \pm \sqrt{121 - 4} = 11 \pm \sqrt{117} = 11 \pm 3\sqrt{13}$. Lecture 27 avoids even that: the product of the eigenvalues is $4 > 0$, so they have the same sign, and their sum is $22 > 0$, so both are positive.
>
> For $c = 7$ the lecture finds a direction of negative energy by inspection: $\mathbf{x} = (1, -1)$ gives $2 - 12 + 7 = -3 < 0$.

| $c$ | $\det A = 2c - 36$ | pivots $2,\ (2c - 36)/2$ | eigenvalues | $\mathbf{x}^{\mathsf T}A\mathbf{x}$ at $\mathbf{x} = (3, -1)$ | verdict |
|---|---|---|---|---|---|
| 20 | 4 | 2, 2 | $11 \pm 3\sqrt{13} \approx 21.817,\ 0.183$ | 2 | positive definite |
| 19 | 2 | 2, 1 | $(21 \pm \sqrt{433})/2 \approx 20.904,\ 0.096$ | 1 | positive definite |
| 18 | 0 | 2, then 0: no second pivot | $20,\ 0$ | 0 | positive semidefinite |
| 7 | $-22$ | 2, $-11$ | $11,\ -2$ | $-11$ | indefinite |

Read the table down the rows: all four tests agree on every row, as Theorem 13.5 says they must, and as $c$ decreases through 18 the smaller eigenvalue, the second pivot, the determinant and the energy at $(3, -1)$ all pass through zero together.

### The full determinant is not enough

Positive definite matrices have positive determinants: $\det A = \lambda_1\cdots\lambda_n > 0$. The converse fails. Lecture 25 makes the point with a matrix whose diagonal entries are $-1$ and $-3$; take $A = \begin{bmatrix} -1 & 0\\ 0 & -3\end{bmatrix}$. Its determinant is $3 > 0$, yet its pivots, and its eigenvalues, are $-1$ and $-3$. Two negative numbers have a positive product. That is why test 2 checks *all* the leading determinants, $n$ numbers, not just the last one: here $D_1 = -1$ already fails.

### Semidefinite, negative definite, indefinite

The borderline case $c = 18$ deserves a name. Lecture 27 calls $\begin{bmatrix} 2 & 6\\ 6 & 18\end{bmatrix}$ **positive semidefinite**: its eigenvalues are $\geq 0$ with one equal to $0$, it is singular (row 2 is 3 times row 1), it has only one pivot, and its energy $2x^2 + 12xy + 18y^2 = 2(x + 3y)^2$ is $\geq 0$ but equals $0$ along the line $x = -3y$.

> **Definition (the other cases)**
>
> A symmetric matrix $A$ is **positive semidefinite** if $\mathbf{x}^{\mathsf T}A\mathbf{x} \geq 0$ for all $\mathbf{x}$ (equivalently, all $\lambda_k \geq 0$); **negative definite** if $\mathbf{x}^{\mathsf T}A\mathbf{x} < 0$ for all $\mathbf{x} \neq \mathbf{0}$ (equivalently, $-A$ is positive definite, or all $\lambda_k < 0$); **indefinite** if $\mathbf{x}^{\mathsf T}A\mathbf{x}$ takes both positive and negative values (equivalently, $A$ has a positive and a negative eigenvalue).

The equivalences in brackets follow exactly as $1 \Leftrightarrow 4$ did, from $\mathbf{x}^{\mathsf T}A\mathbf{x} = \sum\lambda_ky_k^2$.

> **Warning: the semidefinite determinant test needs care**
>
> Replacing "$> 0$" by "$\geq 0$" in the eigenvalue and energy tests gives correct tests for semidefiniteness. Doing the same in the leading-determinant test does not. The matrix $\begin{bmatrix} 0 & 0\\ 0 & -1\end{bmatrix}$ has leading determinants $0$ and $0$, both $\geq 0$, but its energy $-y^2$ is negative at $(0, 1)$. The zero in the corner hides what happens later. (*Beyond the course:* the correct determinant test for semidefiniteness checks *all* principal minors, using every subset of rows with the same columns, not just the leading ones.)

Exam 3 of the course contains a good semidefinite example. If $A$ is $n$ by $n$ positive definite, the $2n$ by $2n$ block matrix $B = \begin{bmatrix} A & A\\ A & A\end{bmatrix}$ is positive semidefinite but not positive definite. Split a vector of length $2n$ as $\mathbf{u} = (\mathbf{x}, \mathbf{y})$ with $\mathbf{x}$, $\mathbf{y}$ in $\mathbb{R}^n$. Block multiplication gives

$$
\mathbf{u}^{\mathsf T}B\mathbf{u} = \mathbf{x}^{\mathsf T}A\mathbf{x} + \mathbf{x}^{\mathsf T}A\mathbf{y} + \mathbf{y}^{\mathsf T}A\mathbf{x} + \mathbf{y}^{\mathsf T}A\mathbf{y} = (\mathbf{x} + \mathbf{y})^{\mathsf T}A(\mathbf{x} + \mathbf{y}) \geq 0,
$$

with equality whenever $\mathbf{y} = -\mathbf{x}$; for instance $\mathbf{u} = (\mathbf{x}, -\mathbf{x})$ with $\mathbf{x} \neq \mathbf{0}$ is a nonzero vector with zero energy. (The exam solution also notes that $B$ is singular, so it has the eigenvalue 0, and that elimination gives the pivots of $A$ followed by zeros.)

### Seeing the three cases

Figure f13-2 shows the graphs of $f(x, y) = \mathbf{x}^{\mathsf T}A\mathbf{x} = 2x^2 + 12xy + cy^2$ for the three values $c = 20$, $18$ and $7$ of Worked example 13.5. Look for three different shapes. For $c = 20$ the graph is a bowl that rises in every direction from its single lowest point at the origin. For $c = 18$ it is a trough: it rises in most directions but stays at height zero along the whole line $x = -3y$. For $c = 7$ it is a saddle: it rises along the axes but falls along the line $x = -y$, where Lecture 27 found the negative value $-3$. Lecture 27 adds that the best directions to look along are the eigenvector directions; the figure marks them.

<!-- visual:f13-2 -->

## 13.7 The energy xᵀAx: quadratic forms and completing the square

### Multiplying it out

Lecture 27 calls $\mathbf{x}^{\mathsf T}A\mathbf{x}$ "the guy to watch". For a 2 by 2 symmetric matrix, multiply it out slowly. First $A\mathbf{x}$, then the dot product with $\mathbf{x}$:

$$
\begin{bmatrix} x & y\end{bmatrix}\begin{bmatrix} a & b\\ b & c\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix}
= \begin{bmatrix} x & y\end{bmatrix}\begin{bmatrix} ax + by\\ bx + cy\end{bmatrix}
= x(ax + by) + y(bx + cy) = ax^2 + 2bxy + cy^2 .
$$

The diagonal entries $a$ and $c$ multiply the pure squares. The two equal off-diagonal entries $b$ each contribute one $bxy$, giving $2bxy$. For the lecture's matrix $\begin{bmatrix} 2 & 6\\ 6 & 18\end{bmatrix}$ this is $2x^2 + 12xy + 18y^2$.

In $n$ dimensions the same bookkeeping gives

$$
\mathbf{x}^{\mathsf T}A\mathbf{x} = \sum_{i=1}^n\sum_{j=1}^n a_{ij}x_ix_j = \sum_{i} a_{ii}x_i^2 + 2\sum_{i < j}a_{ij}x_ix_j .
$$

Such a function is called a **quadratic form**: every term has degree exactly two. There is no constant term and no linear term, so its value at $\mathbf{x} = \mathbf{0}$ is $0$, and doubling $\mathbf{x}$ multiplies the value by 4. The question "is $A$ positive definite?" becomes "is this function positive everywhere except at the origin?"

The difficulty sits in the cross terms. Pure squares are never negative; the term $2bxy$ can have either sign. Lecture 27 describes positive definiteness as the squares being big enough to "overwhelm" the cross term. Completing the square makes this precise.

### Completing the square

Suppose $a \neq 0$. Collect the terms containing $x$ and build a square around them:

$$
\begin{aligned}
ax^2 + 2bxy + cy^2 &= a\Big(x^2 + 2\frac{b}{a}xy\Big) + cy^2\\
&= a\Big(x^2 + 2\frac{b}{a}xy + \frac{b^2}{a^2}y^2\Big) - \frac{b^2}{a}y^2 + cy^2\\
&= a\Big(x + \frac{b}{a}y\Big)^2 + \frac{ac - b^2}{a}\,y^2 .
\end{aligned}
$$

In the second line we added and subtracted $a\cdot\frac{b^2}{a^2}y^2 = \frac{b^2}{a}y^2$, which changes nothing. Look at the three numbers that appear. Outside the squares stand $a$ and $(ac - b^2)/a$: these are the two **pivots** of $A$. Inside the first square stands $b/a$: this is the **multiplier** $\ell_{21}$ that elimination uses to clear the $(2, 1)$ entry. Lecture 27 states the conclusion plainly: completing the square *is* Gaussian elimination.

So the form is a sum of two squares with the pivots as weights. If both pivots are positive, the form is positive, and it is zero only when $y = 0$ and $x + \frac{b}{a}y = 0$, that is only at the origin. If the second pivot is negative, the choice $y = 1$, $x = -b/a$ makes the first square vanish and leaves a negative value.

For Lecture 27's family $2x^2 + 12xy + cy^2$ the multiplier is $6/2 = 3$:

$$
2x^2 + 12xy + cy^2 = 2(x + 3y)^2 + (c - 18)y^2 .
$$

With $c = 20$ the form is $2(x + 3y)^2 + 2y^2$, all squares, positive away from the origin. With $c = 18$ it is $2(x + 3y)^2$ alone, zero along the line $x = -3y$. With $c = 7$ it is $2(x + 3y)^2 - 11y^2$, negative at $(-3, 1)$ where it equals $-11$. The number 18 is exactly the amount of $y^2$ that the square $2(x + 3y)^2$ uses up.

### Every size at once: A = LDLᵀ

The 2 by 2 calculation works in every dimension because elimination does. If elimination on the symmetric matrix $A$ needs no row exchanges, then $A = LDL^{\mathsf T}$ (Section 3.8), with the multipliers in $L$ and the pivots in $D$. Put $\mathbf{z} = L^{\mathsf T}\mathbf{x}$. Then

$$
\mathbf{x}^{\mathsf T}A\mathbf{x} = \mathbf{x}^{\mathsf T}LDL^{\mathsf T}\mathbf{x} = (L^{\mathsf T}\mathbf{x})^{\mathsf T}D(L^{\mathsf T}\mathbf{x}) = d_1z_1^2 + d_2z_2^2 + \cdots + d_nz_n^2 .
$$

Because $L^{\mathsf T}$ is upper triangular with 1s on its diagonal, $z_k = x_k + (\text{multipliers}) \times (\text{later } x\text{'s})$: each $z_k$ is the inside of the $k$-th square. This finishes the proof of Theorem 13.5.

*$3 \Rightarrow 4$.* If all pivots $d_k$ are positive and $\mathbf{x} \neq \mathbf{0}$, then $\mathbf{z} = L^{\mathsf T}\mathbf{x} \neq \mathbf{0}$ (because $L^{\mathsf T}$ is invertible), so at least one $z_k^2 > 0$ and $\mathbf{x}^{\mathsf T}A\mathbf{x} = \sum d_kz_k^2 > 0$. ∎

Lecture 27 summarises the chain in one breath: positive pivots, sum of squares, everything positive, the graph goes up, a minimum at the origin.

> **Worked example 13.6: three squares for a 3 by 3 matrix**
>
> Lecture 27's three-dimensional example is $K = \begin{bmatrix} 2 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 2\end{bmatrix}$.
>
> *Tests.* Leading determinants: $D_1 = 2$, $D_2 = 4 - 1 = 3$, $D_3 = 2(4 - 1) - (-1)(-2 - 0) = 6 - 2 = 4$. Pivots $D_k/D_{k-1}$: $2$, $\tfrac32$, $\tfrac43$. Eigenvalues: $2 - \sqrt2$, $2$, $2 + \sqrt2$ with eigenvectors $(1, \sqrt2, 1)$, $(1, 0, -1)$, $(1, -\sqrt2, 1)$. Lecture 27 checks the eigenvalues against the trace ($6$) and determinant: $(2 - \sqrt2)\cdot 2\cdot(2 + \sqrt2) = 2(4 - 2) = 4$. All tests pass.
>
> *The form.* The diagonal gives $2x_1^2 + 2x_2^2 + 2x_3^2$, and the off-diagonal pairs give $2(-1)x_1x_2 + 2(-1)x_2x_3$:
>
> $\mathbf{x}^{\mathsf T}K\mathbf{x} = 2x_1^2 + 2x_2^2 + 2x_3^2 - 2x_1x_2 - 2x_2x_3$.
>
> *Elimination.* $\ell_{21} = -\tfrac12$, $\ell_{31} = 0$, then $\ell_{32} = -1/\tfrac32 = -\tfrac23$. So $L^{\mathsf T}\mathbf{x} = (x_1 - \tfrac12x_2,\ x_2 - \tfrac23x_3,\ x_3)$ and
>
> $\mathbf{x}^{\mathsf T}K\mathbf{x} = 2\big(x_1 - \tfrac12x_2\big)^2 + \tfrac32\big(x_2 - \tfrac23x_3\big)^2 + \tfrac43x_3^2$.
>
> *Check by expanding.* $2(x_1^2 - x_1x_2 + \tfrac14x_2^2) = 2x_1^2 - 2x_1x_2 + \tfrac12x_2^2$, and $\tfrac32(x_2^2 - \tfrac43x_2x_3 + \tfrac49x_3^2) = \tfrac32x_2^2 - 2x_2x_3 + \tfrac23x_3^2$. Adding $\tfrac43x_3^2$: the $x_2^2$ coefficient is $\tfrac12 + \tfrac32 = 2$ and the $x_3^2$ coefficient is $\tfrac23 + \tfrac43 = 2$. Everything matches.
>
> *Numerical sanity check.* At $\mathbf{x} = (1, 1, 1)$: directly $2 + 2 + 2 - 2 - 2 = 2$; from the squares $2(\tfrac12)^2 + \tfrac32(\tfrac13)^2 + \tfrac43 = \tfrac12 + \tfrac16 + \tfrac43 = 2$.

### Two ways to write a sum of squares

We now have two ways to remove the cross terms. With pivots, $\mathbf{x}^{\mathsf T}A\mathbf{x} = \sum d_k(L^{\mathsf T}\mathbf{x})_k^2$; with eigenvalues, $\mathbf{x}^{\mathsf T}A\mathbf{x} = \sum\lambda_k(Q^{\mathsf T}\mathbf{x})_k^2$. The weights are different numbers ($2, \tfrac32, \tfrac43$ against $2 - \sqrt2, 2, 2 + \sqrt2$ for $K$), and the new coordinates are different: $L^{\mathsf T}\mathbf{x}$ uses slanted axes, $Q^{\mathsf T}\mathbf{x}$ uses perpendicular ones. Pivots are cheap; eigenvalues give the geometry. What the two have in common is the *number of positive and negative weights*, which is Theorem 13.4 seen from the side of quadratic forms.

### The saddle

When the matrix is indefinite the graph of $f(\mathbf{x}) = \mathbf{x}^{\mathsf T}A\mathbf{x}$ is a **saddle**: the origin is a minimum along some lines and a maximum along others. Lecture 27's example $2x^2 + 12xy + 7y^2$ climbs along both axes ($2x^2$ and $7y^2$) and even along $x = y$ ($21x^2$), yet falls along $x = -y$. In eigen-coordinates it is $11y_1^2 - 2y_2^2$: up along the eigenvector for $11$, down along the eigenvector for $-2$. The eigenvector directions are the cleanest view of a saddle, as Lecture 27 remarks.

The interactive below puts all of this in one place. Choose $a$, $b$, $c$. You see the graph of $ax^2 + 2bxy + cy^2$, its level curve at height 1, the eigenvector axes, and live readouts of the pivots, leading determinants, eigenvalues and the completed square. Drag $c$ in Lecture 27's family through 18 and watch the bowl flatten into a trough and tip into a saddle, while every test changes its verdict at the same moment.

<!-- visual:i13-1 -->

## 13.8 Minimum points: the second-derivative test in n dimensions

### From one variable to several

The application Strang says he is most interested in is minimization. In single-variable calculus, a smooth function $f(x)$ has a minimum at $x_0$ when $f'(x_0) = 0$ and $f''(x_0) > 0$. The first condition makes the tangent line flat; it does not distinguish minimum from maximum. The second says the slope is increasing as we pass through $x_0$: the graph curves upward.

For a function of several variables, Lecture 27 states the translation: the first derivatives must be zero, and **the matrix of second derivatives must be positive definite**. "Positive" for a number becomes "positive definite" for a matrix.

Here is why. For a function $f(x, y)$ with continuous second derivatives, the matrix of second derivatives, called the **Hessian**, is

$$
H = \begin{bmatrix} f_{xx} & f_{xy}\\ f_{yx} & f_{yy}\end{bmatrix},
$$

where $f_{xy}$ means $\partial^2 f/\partial x\,\partial y$. It is symmetric because the mixed partial derivatives are equal, $f_{xy} = f_{yx}$; Lecture 27 calls this "the beautiful fact about second derivatives", that they can be taken in either order. In $n$ variables, $H$ is $n$ by $n$ with entries $h_{ij} = \partial^2 f/\partial x_i\,\partial x_j$, again symmetric.

Taylor's formula from calculus says that near a point $\mathbf{x}_0$, moving by a small vector $\mathbf{h}$,

$$
f(\mathbf{x}_0 + \mathbf{h}) = f(\mathbf{x}_0) + \nabla f(\mathbf{x}_0)^{\mathsf T}\mathbf{h} + \tfrac12\,\mathbf{h}^{\mathsf T}H(\mathbf{x}_0)\,\mathbf{h} + (\text{terms smaller than } |\mathbf{h}|^2),
$$

where $\nabla f$ is the vector of first derivatives. At a **critical point** (or stationary point), $\nabla f(\mathbf{x}_0) = \mathbf{0}$, the linear term vanishes and the change in $f$ is controlled by the quadratic form $\frac12\mathbf{h}^{\mathsf T}H\mathbf{h}$. Everything we learned about quadratic forms now applies.

> **Theorem 13.6 (second-derivative test)**
>
> Let $f$ have continuous second derivatives near $\mathbf{x}_0$, and suppose $\nabla f(\mathbf{x}_0) = \mathbf{0}$. If $H(\mathbf{x}_0)$ is positive definite, $f$ has a strict local minimum at $\mathbf{x}_0$. If $H(\mathbf{x}_0)$ is negative definite, $f$ has a strict local maximum. If $H(\mathbf{x}_0)$ is indefinite, $\mathbf{x}_0$ is a saddle point: $f$ takes values both above and below $f(\mathbf{x}_0)$ arbitrarily close to $\mathbf{x}_0$.

**Proof sketch.** Let $\lambda_{\min}$ be the smallest eigenvalue of $H = H(\mathbf{x}_0)$. From $\mathbf{h}^{\mathsf T}H\mathbf{h} = \sum\lambda_ky_k^2$ with $\sum y_k^2 = |\mathbf{h}|^2$ we get $\mathbf{h}^{\mathsf T}H\mathbf{h} \geq \lambda_{\min}|\mathbf{h}|^2$. If $H$ is positive definite, $\lambda_{\min} > 0$, so $f(\mathbf{x}_0 + \mathbf{h}) - f(\mathbf{x}_0) \geq \frac12\lambda_{\min}|\mathbf{h}|^2 - (\text{remainder})$. The remainder is smaller than any fixed multiple of $|\mathbf{h}|^2$ once $\mathbf{h}$ is small enough (this is the analysis behind Taylor's formula), in particular smaller than $\frac14\lambda_{\min}|\mathbf{h}|^2$. So $f(\mathbf{x}_0 + \mathbf{h}) > f(\mathbf{x}_0)$ for all small $\mathbf{h} \neq \mathbf{0}$. For a negative definite $H$ apply this to $-f$. For an indefinite $H$, move along an eigenvector with positive eigenvalue (where $f$ rises) and along one with negative eigenvalue (where it falls). ∎

For two variables the positive definite test is the condition from multivariable calculus that Lecture 27 recalls: $f_{xx} > 0$ and $f_{xx}f_{yy} > f_{xy}^2$. The second inequality is just $\det H > 0$; the lecture points out that this is our 2 by 2 determinant test. What linear algebra adds is the answer for $n$ variables: pivots, leading determinants or eigenvalues of an $n$ by $n$ Hessian.

**The pure quadratic.** For $f(\mathbf{x}) = \mathbf{x}^{\mathsf T}A\mathbf{x}$ itself, every point's Hessian is $2A$ (for $2x^2 + 12xy + 20y^2$: $f_{xx} = 4$, $f_{xy} = 12$, $f_{yy} = 40$, which is twice $A$), and the origin is always a critical point. That is why the graphs of Figure f13-2 tell the whole story: a positive definite $A$ gives a bowl with its minimum at the origin.

> **Worked example 13.7: classifying critical points**
>
> Find and classify the critical points of $f(x, y) = x^3 + y^2 - 2xy - x$.
>
> *First derivatives.* $f_x = 3x^2 - 2y - 1$ and $f_y = 2y - 2x$. Setting $f_y = 0$ gives $y = x$. Substituting into $f_x = 0$: $3x^2 - 2x - 1 = 0$, which factors as $(3x + 1)(x - 1) = 0$. So $x = 1$ or $x = -\tfrac13$, and the critical points are $(1, 1)$ and $(-\tfrac13, -\tfrac13)$.
>
> *Second derivatives.* $f_{xx} = 6x$, $f_{xy} = -2$, $f_{yy} = 2$, so $H = \begin{bmatrix} 6x & -2\\ -2 & 2\end{bmatrix}$.
>
> *At (1, 1):* $H = \begin{bmatrix} 6 & -2\\ -2 & 2\end{bmatrix}$. Pivots $6$ and $2 - \frac{(-2)(-2)}{6} = \frac43$, both positive; equivalently $D_1 = 6 > 0$, $D_2 = 12 - 4 = 8 > 0$. Positive definite: a local minimum, with value $f(1, 1) = 1 + 1 - 2 - 1 = -1$.
>
> *At (−1/3, −1/3):* $H = \begin{bmatrix} -2 & -2\\ -2 & 2\end{bmatrix}$ with $\det H = -4 - 4 = -8 < 0$. Indefinite: a saddle point, with value $f = -\tfrac1{27} + \tfrac19 - \tfrac29 + \tfrac13 = \tfrac{-1 + 3 - 6 + 9}{27} = \tfrac{5}{27}$. Its eigenvalues are $\pm2\sqrt2$, one of each sign.
>
> *Global picture.* The minimum at $(1, 1)$ is only local: along $y = 0$, $f = x^3 - x \to -\infty$ as $x \to -\infty$. The test is about the neighbourhood of a point, not the whole plane.

Figure f13-3 shows the level curves of this $f$. Around $(1, 1)$ they close into small ovals, the signature of a minimum, shaped by the eigenvectors of $H(1, 1)$. Through $(-\frac13, -\frac13)$ two level curves cross, at height $\frac{5}{27}$, the signature of a saddle.

<!-- visual:f13-3 -->

> **Limitation: when the Hessian is only semidefinite**
>
> If $H(\mathbf{x}_0)$ is positive semidefinite but singular, the second-derivative test is silent; higher-order terms decide. Both $f = x^2 + y^4$ and $g = x^2 - y^4$ have a critical point at the origin with the same Hessian $\begin{bmatrix} 2 & 0\\ 0 & 0\end{bmatrix}$. The first has a minimum there; the second has a saddle, since $g(0, y) = -y^4 < 0$.

### Minimizing a quadratic: positive definite systems are minimum problems

A short step beyond the lectures connects this section back to $A\mathbf{x} = \mathbf{b}$. Let $A$ be positive definite and $P(\mathbf{x}) = \frac12\mathbf{x}^{\mathsf T}A\mathbf{x} - \mathbf{b}^{\mathsf T}\mathbf{x}$. Its gradient is $A\mathbf{x} - \mathbf{b}$ and its Hessian is $A$ everywhere. So its only critical point solves $A\mathbf{x} = \mathbf{b}$, and it is a minimum. In fact it is the global minimum: with $\mathbf{x}^\ast = A^{-1}\mathbf{b}$, expanding shows

$$
P(\mathbf{x}) = \tfrac12(\mathbf{x} - \mathbf{x}^\ast)^{\mathsf T}A(\mathbf{x} - \mathbf{x}^\ast) - \tfrac12\mathbf{b}^{\mathsf T}A^{-1}\mathbf{b},
$$

and the first term is positive unless $\mathbf{x} = \mathbf{x}^\ast$. (Expand: $\frac12\mathbf{x}^{\mathsf T}A\mathbf{x} - \mathbf{x}^{\mathsf T}A\mathbf{x}^\ast + \frac12\mathbf{x}^{\ast\mathsf T}A\mathbf{x}^\ast - \frac12\mathbf{b}^{\mathsf T}A^{-1}\mathbf{b}$, and $A\mathbf{x}^\ast = \mathbf{b}$ turns the middle terms into $-\mathbf{b}^{\mathsf T}\mathbf{x}$ and $+\frac12\mathbf{b}^{\mathsf T}A^{-1}\mathbf{b}$.) Solving a positive definite system and minimizing an energy are the same problem; this is how physical equilibrium problems lead to positive definite matrices. Exercise 16 works an example.

## 13.9 Geometry: ellipses, ellipsoids and principal axes

### Cutting the bowl

Slice the bowl $z = \mathbf{x}^{\mathsf T}A\mathbf{x}$ by the horizontal plane $z = 1$. The points of the graph at that height lie above the curve $\mathbf{x}^{\mathsf T}A\mathbf{x} = 1$ in the base plane. Lecture 27 says that for a positive definite $A$ this curve is an ellipse, and that cutting through a saddle gives a hyperbola. The spectral theorem tells us exactly which ellipse.

Rotate to the eigenvector axes: with $\mathbf{y} = Q^{\mathsf T}\mathbf{x}$, the equation becomes

$$
\lambda_1y_1^2 + \lambda_2y_2^2 = 1 .
$$

If $\lambda_1, \lambda_2 > 0$, divide to get the standard form $\dfrac{y_1^2}{(1/\sqrt{\lambda_1})^2} + \dfrac{y_2^2}{(1/\sqrt{\lambda_2})^2} = 1$: an ellipse whose axes point along the eigenvectors $\mathbf{q}_1$ and $\mathbf{q}_2$, with half-lengths (semi-axes) $1/\sqrt{\lambda_1}$ and $1/\sqrt{\lambda_2}$. Since $\mathbf{y} = Q^{\mathsf T}\mathbf{x}$ just reads off the components along perpendicular unit vectors, passing to $\mathbf{y}$ is a rotation (possibly with a reflection), which changes neither shapes nor lengths. Lecture 27 says the eigenvalues determine the axis lengths, "or one over the eigenvalues, it turns out"; the exact half-lengths are $1/\sqrt{\lambda}$. Large eigenvalue, steep bowl, short axis.

> **Key idea: the principal axis theorem**
>
> For positive definite $A = Q\Lambda Q^{\mathsf T}$, the set $\mathbf{x}^{\mathsf T}A\mathbf{x} = 1$ is an ellipse (in 3 dimensions an ellipsoid, in $n$ dimensions its higher-dimensional version) centred at the origin. Its axes point along the eigenvectors $\mathbf{q}_k$ and its half-lengths are $1/\sqrt{\lambda_k}$.

> **Worked example 13.8: the ellipse 5x² + 4xy + 2y² = 1**
>
> The matrix is $A = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$ (the $xy$ coefficient 4 is $2b$, so $b = 2$). From Worked example 13.3, $\lambda_1 = 6$ with $\mathbf{q}_1 = (2, 1)/\sqrt5$ and $\lambda_2 = 1$ with $\mathbf{q}_2 = (1, -2)/\sqrt5$. In eigen-coordinates the curve is $6y_1^2 + y_2^2 = 1$.
>
> *Axes.* The short semi-axis has length $1/\sqrt6 \approx 0.408$ along $(2, 1)$; the long one has length $1$ along $(1, -2)$.
>
> *Check two points.* The end of the long axis is $\mathbf{q}_2 = (1, -2)/\sqrt5$: $5\cdot\frac15 + 4\cdot\frac{-2}{5} + 2\cdot\frac45 = \frac{5 - 8 + 8}{5} = 1$. The end of the short axis is $\mathbf{q}_1/\sqrt6$: $\mathbf{x}^{\mathsf T}A\mathbf{x} = \frac16\mathbf{q}_1^{\mathsf T}A\mathbf{q}_1 = \frac66 = 1$.
>
> *Area.* An ellipse with semi-axes $r_1, r_2$ has area $\pi r_1r_2$, here $\pi/\sqrt{\lambda_1\lambda_2} = \pi/\sqrt{\det A} = \pi/\sqrt6 \approx 1.283$.

Lecture 27's own example, $2x^2 + 12xy + 20y^2 = 1$, is a long thin ellipse: its eigenvalues $11 \pm 3\sqrt{13}$ give half-lengths $1/\sqrt{21.817} \approx 0.214$ and $1/\sqrt{0.1833} \approx 2.335$, a ratio of about 11 to 1. The long axis points along the eigenvector for the small eigenvalue, the direction $(-3.303, 1)$, close to the direction $(3, -1)$ (the same line) at which Worked example 13.5 found the energy to be only $c - 18 = 2$. You can see it in the interactive i13-1 at its default settings.

### Hyperbolas and degenerate cases

If $\lambda_1 > 0 > \lambda_2$, the equation $\lambda_1y_1^2 + \lambda_2y_2^2 = 1$, that is $\lambda_1y_1^2 - |\lambda_2|y_2^2 = 1$, is a **hyperbola**. For $c = 7$ it is $11y_1^2 - 2y_2^2 = 1$: it crosses the $\mathbf{q}_1$ axis at $y_1 = \pm1/\sqrt{11}$, never meets the $\mathbf{q}_2$ axis, and approaches the lines $y_2 = \pm\sqrt{11/2}\,y_1$, which are exactly the directions where the form is zero. If one eigenvalue is zero (semidefinite, $c = 18$), the "ellipse" stretches out to infinity: $20y_1^2 = 1$ is a pair of parallel lines $y_1 = \pm1/\sqrt{20}$. If both eigenvalues are negative, $\mathbf{x}^{\mathsf T}A\mathbf{x} = 1$ has no points at all; the level sets of a negative definite form live at negative heights.

### Three dimensions: the ellipsoid

For a 3 by 3 positive definite matrix the level set $\mathbf{x}^{\mathsf T}A\mathbf{x} = 1$ is an **ellipsoid**, Lecture 27's "lopsided football". It has three perpendicular principal axes along the eigenvectors, a major, a middle and a minor axis, with half-lengths $1/\sqrt{\lambda_k}$. If all three eigenvalues are equal, as for $A = I$, it is a sphere. If two are equal, two half-lengths are equal and the ellipsoid is round about the third axis: a rugby ball when the odd eigenvalue is the small one (for eigenvalues $1, 4, 4$, half-lengths $1, \tfrac12, \tfrac12$), a flattened lentil when it is the large one (for $A = I + J$ of Worked example 13.2, eigenvalues $4, 1, 1$, half-lengths $\tfrac12, 1, 1$).

For Lecture 27's matrix $K$ the three eigenvalues are different, and the ellipsoid $2x_1^2 + 2x_2^2 + 2x_3^2 - 2x_1x_2 - 2x_2x_3 = 1$ has:

| eigenvalue | unit eigenvector | half-length $1/\sqrt\lambda$ |
|---|---|---|
| $2 - \sqrt2 \approx 0.586$ | $\tfrac12(1, \sqrt2, 1)$ | $\approx 1.307$ (major axis) |
| $2$ | $\tfrac{1}{\sqrt2}(1, 0, -1)$ | $\approx 0.707$ (middle axis) |
| $2 + \sqrt2 \approx 3.414$ | $\tfrac12(1, -\sqrt2, 1)$ | $\approx 0.541$ (minor axis) |

Figure f13-4 draws this ellipsoid with its three axes. The long axis tilts toward the middle coordinate $x_2$, because along $(1, \sqrt2, 1)$ the negative cross terms $-2x_1x_2 - 2x_2x_3$ cancel as much of the positive diagonal as possible.

<!-- visual:f13-4 -->

*Beyond the course:* this is why the spectral theorem is called the principal axis theorem in mechanics. The inertia matrix of a rigid body is symmetric positive definite; its eigenvectors are the axes about which the body spins without wobbling. In statistics, the level sets of a covariance matrix's quadratic form are the familiar elliptical contours of a two-variable normal distribution, and their axes are the principal components.

## 13.10 Where positive definite matrices come from

### AᵀA

Lecture 28 begins by finishing the story of positive definite matrices, and it answers a question the earlier lectures left open: where do they come from? The main source is the matrix $A^{\mathsf T}A$ of least squares, with $A$ rectangular, $m$ by $n$. A rectangular matrix cannot be positive definite (it is not even square), but $A^{\mathsf T}A$ is square and symmetric, and Strang suggests the analogy with the square of a number.

> **Theorem 13.7 (A transpose A)**
>
> For every real $m$ by $n$ matrix $A$, the matrix $A^{\mathsf T}A$ is positive semidefinite. It is positive definite if and only if the columns of $A$ are independent (rank $n$).

**Proof.** The key, as Lecture 28 puts it, is to put the parentheses in a good place:

$$
\mathbf{x}^{\mathsf T}(A^{\mathsf T}A)\mathbf{x} = (\mathbf{x}^{\mathsf T}A^{\mathsf T})(A\mathbf{x}) = (A\mathbf{x})^{\mathsf T}(A\mathbf{x}) = \|A\mathbf{x}\|^2 \geq 0 .
$$

So $A^{\mathsf T}A$ is positive semidefinite. A length squared is zero only for the zero vector, so the energy is zero exactly when $A\mathbf{x} = \mathbf{0}$. If the columns of $A$ are independent, $A\mathbf{x} = \mathbf{0}$ only for $\mathbf{x} = \mathbf{0}$ (Chapter 6), and every nonzero $\mathbf{x}$ has positive energy. If the columns are dependent, a nonzero $\mathbf{x}$ in the null space has zero energy, and $A^{\mathsf T}A$ is not positive definite. ∎

This sharpens Theorem 8.6 of Chapter 8 ($A^{\mathsf T}A$ has the same null space as $A$): when the columns are independent, $A^{\mathsf T}A$ is not merely invertible but positive definite, so the normal equations $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ of least squares can be solved by elimination without row exchanges. Lecture 28 stresses this numerical point: with a positive definite matrix you never have to do row exchanges and never meet unsuitably small or zero pivots.

> **Worked example 13.9: fitting a line**
>
> To fit a line $C + Dt$ through data at times $t = 0, 1, 2$ (Chapter 8), the matrix is $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 2\end{bmatrix}$, with independent columns. Then $A^{\mathsf T}A = \begin{bmatrix} 3 & 3\\ 3 & 5\end{bmatrix}$: leading determinants $3$ and $15 - 9 = 6$, pivots $3$ and $2$, eigenvalues $4 \pm \sqrt{10} \approx 7.162, 0.838$. Positive definite, as Theorem 13.7 promised.
>
> The energy is literally a sum of squares of the entries of $A\mathbf{x}$: $\|A\mathbf{x}\|^2 = x_1^2 + (x_1 + x_2)^2 + (x_1 + 2x_2)^2 = 3x_1^2 + 6x_1x_2 + 5x_2^2$. Completing the square gives a different sum of squares with the pivots outside: $3(x_1 + x_2)^2 + 2x_2^2$.
>
> With dependent columns, for example $A = \begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$, we get $A^{\mathsf T}A = \begin{bmatrix} 14 & 28\\ 28 & 56\end{bmatrix}$, which is singular. The vector $\mathbf{x} = (2, -1)$ has $A\mathbf{x} = \mathbf{0}$ and zero energy: positive semidefinite only.

### Building new positive definite matrices from old

The tests of Theorem 13.5 are not equally convenient for every question, and Lecture 28 recommends being ready to use whichever applies. Each of the following uses a different test.

**Inverses.** If $A$ is positive definite, so is $A^{-1}$. It is symmetric, since $(A^{-1})^{\mathsf T} = (A^{\mathsf T})^{-1} = A^{-1}$, and its eigenvalues are $1/\lambda_k > 0$. (Lecture 28 notes that pivots would be no help here: we know little about the pivots of an inverse. Exam 3 asks the same question.)

**Sums.** If $A$ and $B$ are positive definite, so is $A + B$. We know neither the eigenvalues nor the pivots of $A + B$, but the energy test is immediate: $\mathbf{x}^{\mathsf T}(A + B)\mathbf{x} = \mathbf{x}^{\mathsf T}A\mathbf{x} + \mathbf{x}^{\mathsf T}B\mathbf{x} > 0$ for $\mathbf{x} \neq \mathbf{0}$.

**Congruence.** If $A$ is positive definite and $C$ is invertible, then $C^{\mathsf T}AC$ is positive definite: it is symmetric, and $\mathbf{x}^{\mathsf T}C^{\mathsf T}AC\mathbf{x} = (C\mathbf{x})^{\mathsf T}A(C\mathbf{x}) > 0$ because $C\mathbf{x} \neq \mathbf{0}$ when $\mathbf{x} \neq \mathbf{0}$. Exam 3 asks this for $QAQ^{\mathsf T}$ with $Q$ orthogonal (take $C = Q^{\mathsf T}$); there the eigenvalue test also works, because $QAQ^{\mathsf T} = QAQ^{-1}$ is similar to $A$ and has the same eigenvalues.

**Diagonal entries.** Every diagonal entry of a positive definite matrix is positive: $a_{ii} = \mathbf{e}_i^{\mathsf T}A\mathbf{e}_i > 0$. A single zero or negative diagonal entry rules positive definiteness out at a glance.

> **Warning: products are not on the list**
>
> If $A$ and $B$ are positive definite, $AB$ is usually not symmetric, so it is not positive definite in our sense. For $A = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0\\ 0 & 2\end{bmatrix}$, $AB = \begin{bmatrix} 2 & 2\\ 1 & 2\end{bmatrix}$. (Its eigenvalues, $2 \pm \sqrt2$, happen to be positive, but its eigenvectors are not perpendicular, and it is not a positive definite matrix.)

### Every positive definite matrix is an AᵀA

The converse of Theorem 13.7 is also true, so $A^{\mathsf T}A$ is not just one source of positive definite matrices but the only one. If $A$ is positive definite, write $A = Q\Lambda Q^{\mathsf T}$ and let $R = \sqrt\Lambda\,Q^{\mathsf T}$, where $\sqrt\Lambda$ has the positive numbers $\sqrt{\lambda_k}$ on its diagonal. Then $R^{\mathsf T}R = Q\sqrt\Lambda\sqrt\Lambda Q^{\mathsf T} = Q\Lambda Q^{\mathsf T} = A$, and $R$ is invertible. *Beyond the course:* elimination gives another such $R$. From $A = LDL^{\mathsf T}$ with positive pivots, $R = \sqrt D\,L^{\mathsf T}$ is upper triangular with $R^{\mathsf T}R = A$; this is the **Cholesky factorization**, the standard way software solves positive definite systems. For $A = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$, with pivots $5$, $\frac65$ and multiplier $\frac25$, it is $R = \begin{bmatrix}\sqrt5 & 2/\sqrt5\\ 0 & \sqrt{6/5}\end{bmatrix}$; check that $R^{\mathsf T}R$ has entries $5$, $\sqrt5\cdot 2/\sqrt5 = 2$, and $\frac45 + \frac65 = 2$.

## 13.11 Exercises

1. **(Concept and computation)** (Adapted from Problem Set 8.) Let $A = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0\end{bmatrix}$ and $B = \frac13\begin{bmatrix} 1 & 1 & 1\\ 1 & 1 & 1\\ 1 & 1 & 1\end{bmatrix}$. (a) Without computing anything, explain why each has real eigenvalues and three orthonormal eigenvectors. (b) Find the eigenvalues and an orthonormal set of eigenvectors of each, and write each matrix as $\sum\lambda_k\mathbf{q}_k\mathbf{q}_k^{\mathsf T}$. (c) Which of the factorizations $S\Lambda S^{-1}$ and $Q\Lambda Q^{\mathsf T}$ are possible for $A$ and for $B$?
2. **(Computation)** For $A = \begin{bmatrix} 3 & 4\\ 4 & -3\end{bmatrix}$ find the eigenvalues, orthonormal eigenvectors, $Q$ and $\Lambda$. Write $A$ as a combination of two projections, use it to show $A^2 = 25I$, and check that the signs of the pivots match the signs of the eigenvalues.
3. **(Computation)** (Adapted from Problem Set 8.) (a) For which $b$ does the symmetric matrix $\begin{bmatrix} 1 & b\\ b & 1\end{bmatrix}$ have a negative eigenvalue? (b) How do you know it must then have a negative pivot? (c) How do you know it cannot have two negative eigenvalues? (d) Check everything for $b = 2$.
4. **(Concept)** (Adapted from Problem Set 8.) The false proof of Section 13.2 claims $\lambda = \mathbf{x}^{\mathsf T}A\mathbf{x}/\mathbf{x}^{\mathsf T}\mathbf{x}$ is real for every real matrix. Test it on $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$ with $\lambda = i$ and $\mathbf{x} = (i, 1)$: compute $\mathbf{x}^{\mathsf T}R\mathbf{x}$ and $\mathbf{x}^{\mathsf T}\mathbf{x}$. Then compute $\bar{\mathbf{x}}^{\mathsf T}R\mathbf{x}$ and $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$, and explain what their ratio gives.
5. **(Proof)** A real matrix is **antisymmetric** if $A^{\mathsf T} = -A$. (a) Adapt the proof of Theorem 13.1 to show that every eigenvalue of a real antisymmetric matrix is purely imaginary (of the form $ib$ with $b$ real, possibly $0$). (b) Show that $\mathbf{x}^{\mathsf T}A\mathbf{x} = 0$ for every real vector $\mathbf{x}$. (c) Check (a) and (b) for $A = \begin{bmatrix} 0 & 2\\ -2 & 0\end{bmatrix}$.
6. **(Proof)** (Adapted from Problem Set 8.) Let $A$ be symmetric with smallest eigenvalue $\lambda_{\min}$ and largest $\lambda_{\max}$. (a) Using $A = Q\Lambda Q^{\mathsf T}$, show that $\lambda_{\min} \leq a_{ii} \leq \lambda_{\max}$ for every diagonal entry. (b) Check this for the matrix of Worked example 13.4. (c) Explain why a symmetric matrix with $a_{11} = 5$ and $a_{22} = -1$ must be indefinite.
7. **(Computation)** Let $A = \begin{bmatrix} 2 & 1 & 0\\ 1 & -1 & 1\\ 0 & 1 & 3\end{bmatrix}$. Use pivots only (no eigenvalues) to find how many eigenvalues of $A$ are positive, how many exceed 1, and how many exceed 3. Conclude an interval for each eigenvalue.
8. **(Computation)** Let $A = \begin{bmatrix} 2 & 1 & 0\\ 1 & b & 1\\ 0 & 1 & 2\end{bmatrix}$. (a) Find all $b$ for which $A$ is positive definite. (b) For the borderline value, show that $A$ is positive semidefinite, find a nonzero vector with $\mathbf{x}^{\mathsf T}A\mathbf{x} = 0$, and find the eigenvalues. (c) For $b = 0$ find the pivots and the number of negative eigenvalues.
9. **(Computation)** Decide, with the quickest test, whether each matrix is positive definite, positive semidefinite, negative definite or indefinite: (a) $\begin{bmatrix} 1 & 2\\ 2 & 3\end{bmatrix}$; (b) $\begin{bmatrix} 3 & -1 & 0\\ -1 & 3 & -1\\ 0 & -1 & 3\end{bmatrix}$; (c) the 3 by 3 matrix of all ones; (d) $\begin{bmatrix} -2 & 1\\ 1 & -2\end{bmatrix}$; (e) $\begin{bmatrix} 1 & 2 & 3\\ 2 & 5 & 4\\ 3 & 4 & 9\end{bmatrix}$.
10. **(Computation)** Write $f = x_1^2 + 2x_2^2 + 3x_3^2 + 2x_1x_2 + 2x_1x_3 + 4x_2x_3$ as $\mathbf{x}^{\mathsf T}A\mathbf{x}$ with $A$ symmetric, find $A = LDL^{\mathsf T}$, and express $f$ as a sum of squares. Is $A$ positive definite? Check your sum of squares at $\mathbf{x} = (1, -1, 1)$.
11. **(Computation)** Find all critical points of $g(x, y) = x^3 - 3xy + y^3$ and classify each as a local minimum, local maximum or saddle point, giving the Hessian and the test you use.
12. **(Application)** (a) Find the axes, the half-lengths and the area of the ellipse $5x^2 + 8xy + 5y^2 = 9$, and check one endpoint of each axis. (b) For which numbers $k$ is $5x^2 + 2kxy + 5y^2 = 9$ an ellipse? What is the curve when $k = 5$?
13. **(Proof)** (Adapted from Exam 3.) Let $A$ be symmetric positive definite of size $n$. (a) Show that $A^{-1}$ is positive definite. (b) Show that $QAQ^{\mathsf T}$ is positive definite for every orthogonal $Q$, and say which test you used. (c) Show that $B = \begin{bmatrix} A & A\\ A & A\end{bmatrix}$ is positive semidefinite but not positive definite. (d) For $A = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$ compute $A^{-1}$ and check (a); then show that the eigenvalues of $B$ are $0, 0, 3 + \sqrt5, 3 - \sqrt5$.
14. **(Proof)** (Adapted from Lecture 28.) Let $A = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix}$. (a) Compute $A^{\mathsf T}A$ and confirm that it is positive definite with two of the tests. (b) Compute the 3 by 3 matrix $AA^{\mathsf T}$, explain why it is positive semidefinite but not positive definite, and find a nonzero $\mathbf{x}$ with $\mathbf{x}^{\mathsf T}AA^{\mathsf T}\mathbf{x} = 0$.
15. **(Proof)** Let $A$ be positive definite. (a) Show that every diagonal entry is positive. (b) Show that $a_{ii}a_{jj} > a_{ij}^2$ for $i \neq j$, by restricting $\mathbf{x}$ to combinations of $\mathbf{e}_i$ and $\mathbf{e}_j$. (c) Deduce that the entry of largest absolute value lies on the diagonal. (d) Use (b) to show at a glance that $\begin{bmatrix} 1 & 2 & 0\\ 2 & 5 & 3\\ 0 & 3 & 1\end{bmatrix}$ is not positive definite, even though its first two leading determinants are positive.
16. **(Application)** Beyond the course: two masses joined to each other and to two fixed walls by three equal springs have stiffness matrix $A = \begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$ (in units where each spring constant is 1). Under forces $\mathbf{b} = (1, 1)$ the displacement $\mathbf{x}$ minimizes the potential energy $P(\mathbf{x}) = \frac12\mathbf{x}^{\mathsf T}A\mathbf{x} - \mathbf{b}^{\mathsf T}\mathbf{x}$. (a) Show that $A$ is positive definite. (b) Find the minimizer and the minimum value. (c) Check by evaluating $P$ at $(0, 0)$ and $(2, 1)$.
17. **(Proof)** (a) Prove that a symmetric matrix $A$ is positive definite if and only if $A = R^{\mathsf T}R$ for some invertible square matrix $R$. (b) For $A = \begin{bmatrix} 5 & 4\\ 4 & 5\end{bmatrix}$ find $R = \sqrt\Lambda\,Q^{\mathsf T}$ and, separately, the upper triangular Cholesky factor $R_c = \sqrt D\,L^{\mathsf T}$. Check $R^{\mathsf T}R = R_c^{\mathsf T}R_c = A$. What does this say about the uniqueness of $R$?

### Solutions

> **Solution 13.1**
>
> (a) Both matrices equal their transposes, so Theorems 13.1 and 13.3 apply: real eigenvalues and an orthonormal set of eigenvectors.
>
> (b) For $A$: it exchanges $x_1$ and $x_3$, so $A^2 = I$ and every eigenvalue satisfies $\lambda^2 = 1$. Directly, $A(1, 0, 1) = (1, 0, 1)$, $A(0, 1, 0) = (0, 1, 0)$ and $A(1, 0, -1) = (-1, 0, 1)$. So $\lambda = 1, 1, -1$ (trace $1$, determinant $-1$, both correct), with orthonormal eigenvectors $\mathbf{q}_1 = (1, 0, 1)/\sqrt2$, $\mathbf{q}_2 = (0, 1, 0)$, $\mathbf{q}_3 = (1, 0, -1)/\sqrt2$, and $A = \mathbf{q}_1\mathbf{q}_1^{\mathsf T} + \mathbf{q}_2\mathbf{q}_2^{\mathsf T} - \mathbf{q}_3\mathbf{q}_3^{\mathsf T}$. Check the $(1, 3)$ entry: $\frac12 + 0 - (-\frac12) = 1$; the $(1, 1)$ entry: $\frac12 + 0 - \frac12 = 0$.
>
> For $B$: $B = \mathbf{q}\mathbf{q}^{\mathsf T}$ with $\mathbf{q} = (1, 1, 1)/\sqrt3$, because $\mathbf{q}\mathbf{q}^{\mathsf T}$ has every entry $\frac13$. It is the projection onto the line through $(1, 1, 1)$: eigenvalue 1 on that line, eigenvalue 0 (twice) on the perpendicular plane. Orthonormal eigenvectors: $(1, 1, 1)/\sqrt3$, $(1, -1, 0)/\sqrt2$, $(1, 1, -2)/\sqrt6$. The sum is $1\cdot\mathbf{q}\mathbf{q}^{\mathsf T} + 0 + 0 = B$.
>
> (c) Both are symmetric, so both $Q\Lambda Q^{\mathsf T}$ and (taking $S = Q$) $S\Lambda S^{-1}$ are possible, even though $B$ is singular: diagonalizability has nothing to do with invertibility. $A$ is also orthogonal ($A^{\mathsf T}A = A^2 = I$) and a permutation; $B$ is a projection ($B^2 = B$).

> **Solution 13.2**
>
> Trace $0$ and determinant $-9 - 16 = -25$, so $\lambda^2 - 25 = 0$ and $\lambda = \pm5$. For $\lambda = 5$: $(b, \lambda - a) = (4, 2)$, or $(2, 1)$; check $A(2, 1) = (10, 5)$. For $\lambda = -5$: $(4, -8)$, or $(1, -2)$; check $A(1, -2) = (-5, 10)$. They are perpendicular, and
>
> $Q = \frac{1}{\sqrt5}\begin{bmatrix} 2 & 1\\ 1 & -2\end{bmatrix}$, $\Lambda = \begin{bmatrix} 5 & 0\\ 0 & -5\end{bmatrix}$.
>
> With $P_1 = \frac15\begin{bmatrix} 4 & 2\\ 2 & 1\end{bmatrix}$ and $P_2 = \frac15\begin{bmatrix} 1 & -2\\ -2 & 4\end{bmatrix}$ (the same projections as in Worked example 13.3), $A = 5P_1 - 5P_2 = \begin{bmatrix} 4 - 1 & 2 + 2\\ 2 + 2 & 1 - 4\end{bmatrix} = \begin{bmatrix} 3 & 4\\ 4 & -3\end{bmatrix}$.
>
> Then $A^2 = 25P_1^2 - 25P_1P_2 - 25P_2P_1 + 25P_2^2 = 25(P_1 + P_2) = 25I$, using $P_k^2 = P_k$, $P_1P_2 = P_2P_1 = 0$ and $P_1 + P_2 = I$. Directly: $\begin{bmatrix} 9 + 16 & 12 - 12\\ 12 - 12 & 16 + 9\end{bmatrix} = 25I$. (So $A/5$ is a reflection: it keeps the line through $(2, 1)$ and reverses the perpendicular line.)
>
> Pivots: $3$ and $-3 - \frac{4\cdot 4}{3} = -\frac{25}{3}$. One positive and one negative, like the eigenvalues $5$ and $-5$; their product $-25$ is the determinant.

> **Solution 13.3**
>
> (a) The vectors $(1, 1)$ and $(1, -1)$ give $\begin{bmatrix} 1 & b\\ b & 1\end{bmatrix}(1, 1) = (1 + b)(1, 1)$ and $\begin{bmatrix} 1 & b\\ b & 1\end{bmatrix}(1, -1) = (1 - b)(1, -1)$. So the eigenvalues are $1 \pm b$, and one is negative exactly when $|b| > 1$.
>
> (b) The pivots are $1$ and $1 - b^2$. By Theorem 13.4 a negative eigenvalue forces a negative pivot. Alternatively, as the course's solution notes, the product of the pivots is $\det = 1 - b^2 < 0$, so exactly one pivot is negative, and it is the second.
>
> (c) The product of the eigenvalues is $\det = 1 - b^2 < 0$; two negative numbers cannot have a negative product. (Also, their sum is the trace $2 > 0$.)
>
> (d) $b = 2$: eigenvalues $3$ and $-1$, pivots $1$ and $-3$, determinant $-3 = 3\cdot(-1) = 1\cdot(-3)$.

> **Solution 13.4**
>
> $R\mathbf{x} = (0\cdot i - 1,\ i + 0) = (-1, i) = i(i, 1)$, so $\lambda = i$ is right. Now $\mathbf{x}^{\mathsf T}R\mathbf{x} = i\cdot(-1) + 1\cdot i = 0$ and $\mathbf{x}^{\mathsf T}\mathbf{x} = i^2 + 1^2 = 0$. The "formula" gives $0/0$: the hidden assumption was that $\mathbf{x}$ is real, so that $\mathbf{x}^{\mathsf T}\mathbf{x} > 0$ and both numbers are real.
>
> With the conjugate, $\bar{\mathbf{x}} = (-i, 1)$: $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} = (-i)(i) + 1 = 2$ and $\bar{\mathbf{x}}^{\mathsf T}R\mathbf{x} = (-i)(-1) + 1\cdot i = 2i$. The ratio is $2i/2 = i$, the correct eigenvalue, and it is not real. Nothing forces it to be real because $R$ is not symmetric: Step 2 of the proof of Theorem 13.1 fails.

> **Solution 13.5**
>
> (a) Let $A\mathbf{x} = \lambda\mathbf{x}$, $\mathbf{x} \neq \mathbf{0}$. Conjugating (with $A$ real): $A\bar{\mathbf{x}} = \bar\lambda\bar{\mathbf{x}}$. Transposing: $\bar{\mathbf{x}}^{\mathsf T}A^{\mathsf T} = \bar\lambda\bar{\mathbf{x}}^{\mathsf T}$, and with $A^{\mathsf T} = -A$ this is $\bar{\mathbf{x}}^{\mathsf T}A = -\bar\lambda\bar{\mathbf{x}}^{\mathsf T}$. Now compute $\bar{\mathbf{x}}^{\mathsf T}A\mathbf{x}$ in two ways: $\bar{\mathbf{x}}^{\mathsf T}(A\mathbf{x}) = \lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$ and $(\bar{\mathbf{x}}^{\mathsf T}A)\mathbf{x} = -\bar\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$. Since $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} > 0$, $\lambda = -\bar\lambda$. Writing $\lambda = a + ib$: $a + ib = -a + ib$, so $a = 0$.
>
> (b) $\mathbf{x}^{\mathsf T}A\mathbf{x}$ is a 1 by 1 matrix, so it equals its own transpose: $\mathbf{x}^{\mathsf T}A\mathbf{x} = (\mathbf{x}^{\mathsf T}A\mathbf{x})^{\mathsf T} = \mathbf{x}^{\mathsf T}A^{\mathsf T}\mathbf{x} = -\mathbf{x}^{\mathsf T}A\mathbf{x}$. A number equal to its negative is $0$.
>
> (c) $\det(A - \lambda I) = \lambda^2 + 4$, so $\lambda = \pm2i$, purely imaginary. And $\mathbf{x}^{\mathsf T}A\mathbf{x} = x_1(2x_2) + x_2(-2x_1) = 0$.

> **Solution 13.6**
>
> (a) Let $\mathbf{v} = Q^{\mathsf T}\mathbf{e}_i$. Since $Q^{\mathsf T}$ is orthogonal, $\|\mathbf{v}\| = \|\mathbf{e}_i\| = 1$, that is $v_1^2 + \cdots + v_n^2 = 1$. Then
>
> $a_{ii} = \mathbf{e}_i^{\mathsf T}A\mathbf{e}_i = \mathbf{e}_i^{\mathsf T}Q\Lambda Q^{\mathsf T}\mathbf{e}_i = \mathbf{v}^{\mathsf T}\Lambda\mathbf{v} = \sum_k\lambda_kv_k^2$.
>
> Each $\lambda_k$ lies between $\lambda_{\min}$ and $\lambda_{\max}$ and the weights $v_k^2 \geq 0$ add to 1, so $\lambda_{\min} = \sum\lambda_{\min}v_k^2 \leq a_{ii} \leq \sum\lambda_{\max}v_k^2 = \lambda_{\max}$.
>
> (b) Worked example 13.4 has diagonal entries $1, 1, 1$ and eigenvalues $1 - 2\sqrt2 \approx -1.83$, $1$, $1 + 2\sqrt2 \approx 3.83$. Indeed $-1.83 \leq 1 \leq 3.83$.
>
> (c) $\lambda_{\max} \geq a_{11} = 5 > 0$ and $\lambda_{\min} \leq a_{22} = -1 < 0$: there is a positive and a negative eigenvalue.

> **Solution 13.7**
>
> *Pivots of A.* $d_1 = 2$; $\ell_{21} = \frac12$ gives $d_2 = -1 - \frac12 = -\frac32$; $\ell_{32} = 1/(-\frac32) = -\frac23$ gives $d_3 = 3 - (-\frac23)(1) = \frac{11}{3}$. Two positive, one negative: two eigenvalues are positive and one is negative. (Product $2\cdot(-\frac32)\cdot\frac{11}{3} = -11 = \det A$.)
>
> *Pivots of A − I* $= \begin{bmatrix} 1 & 1 & 0\\ 1 & -2 & 1\\ 0 & 1 & 2\end{bmatrix}$: $d_1 = 1$; $d_2 = -2 - 1 = -3$; $\ell_{32} = -\frac13$, $d_3 = 2 + \frac13 = \frac73$. Two positive: two eigenvalues exceed 1.
>
> *Pivots of A − 3I* $= \begin{bmatrix} -1 & 1 & 0\\ 1 & -4 & 1\\ 0 & 1 & 0\end{bmatrix}$: $d_1 = -1$; $\ell_{21} = -1$, $d_2 = -4 + 1 = -3$; $\ell_{32} = -\frac13$, $d_3 = 0 + \frac13 = \frac13$. One positive: one eigenvalue exceeds 3.
>
> *Conclusion.* Two eigenvalues are positive and both exceed 1, so none lies in $(0, 1]$. One lies in $(1, 3]$, one exceeds 3, and one is negative. (Numerically they are about $-1.507$, $2.222$ and $3.285$; their sum is $4 = \operatorname{tr}A$ and their product is $-11$.) Since $3$ is not an eigenvalue ($\det(A - 3I) = (-1)(-3)(\frac13) = 1 \neq 0$), the middle one lies in $(1, 3)$.

> **Solution 13.8**
>
> (a) $D_1 = 2$, $D_2 = 2b - 1$, and by cofactors along row 1, $D_3 = 2(2b - 1) - 1\cdot(2 - 0) = 4b - 4$. All positive exactly when $b > \frac12$ and $b > 1$, that is when $b > 1$.
>
> (b) At $b = 1$: $D_3 = 0$, so $A$ is singular. $A(1, -2, 1) = (2 - 2,\ 1 - 2 + 1,\ -2 + 2) = \mathbf{0}$, so $\mathbf{x} = (1, -2, 1)$ has zero energy. The eigenvalues are $0$, $2$ (eigenvector $(1, 0, -1)$: $A(1, 0, -1) = (2, 0, -2)$) and, from the trace $5$, $3$ (eigenvector $(1, 1, 1)$: $A(1, 1, 1) = (3, 3, 3)$). All $\geq 0$, one zero: positive semidefinite. In sum-of-squares form, the pivots are $2, \frac12, 0$ and $\mathbf{x}^{\mathsf T}A\mathbf{x} = 2(x_1 + \frac12x_2)^2 + \frac12(x_2 + 2x_3)^2$, which is never negative.
>
> (c) $b = 0$: $D_1 = 2$, $D_2 = -1$, $D_3 = -4$, so the pivots are $D_k/D_{k-1}$: $2$, $-\frac12$, $4$. One negative pivot, so exactly one negative eigenvalue (Theorem 13.4).

> **Solution 13.9**
>
> (a) $\det = 3 - 4 = -1 < 0$: eigenvalues of opposite signs. Indefinite. (Energy at $(1, -1)$: $1 - 4 + 3 = 0$; at $(2, -1)$: $4 - 8 + 3 = -1 < 0$.)
>
> (b) Leading determinants $3$, $9 - 1 = 8$, $3\cdot 8 - (-1)(-3) = 21$. All positive: positive definite. (Its eigenvalues are $3$ and $3 \pm \sqrt2$.)
>
> (c) Energy $(x_1 + x_2 + x_3)^2 \geq 0$, zero on the plane $x_1 + x_2 + x_3 = 0$. Positive semidefinite (eigenvalues $3, 0, 0$).
>
> (d) $-A = \begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$ has leading determinants $2$ and $3$, so $-A$ is positive definite and $A$ is negative definite (eigenvalues $-1$, $-3$).
>
> (e) Leading determinants $1$, $5 - 4 = 1$ and $1(45 - 16) - 2(18 - 12) + 3(8 - 15) = 29 - 12 - 21 = -4$. Not positive definite. The pivots $1, 1, -4$ show exactly one negative eigenvalue, and two positive: indefinite.

> **Solution 13.10**
>
> Diagonal entries come from the squares and each cross coefficient is split in half: $A = \begin{bmatrix} 1 & 1 & 1\\ 1 & 2 & 2\\ 1 & 2 & 3\end{bmatrix}$.
>
> Elimination: $\ell_{21} = \ell_{31} = 1$ give rows $(0, 1, 1)$ and $(0, 1, 2)$; then $\ell_{32} = 1$ gives $(0, 0, 1)$. Pivots $1, 1, 1$ and $L = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 0\\ 1 & 1 & 1\end{bmatrix}$, $D = I$, so $A = LL^{\mathsf T}$.
>
> $L^{\mathsf T}\mathbf{x} = (x_1 + x_2 + x_3,\ x_2 + x_3,\ x_3)$, hence $f = (x_1 + x_2 + x_3)^2 + (x_2 + x_3)^2 + x_3^2$. All pivots are positive: positive definite.
>
> Check at $(1, -1, 1)$: directly $1 + 2 + 3 - 2 + 2 - 4 = 2$; squares $1^2 + 0^2 + 1^2 = 2$.

> **Solution 13.11**
>
> $g_x = 3x^2 - 3y$ and $g_y = -3x + 3y^2$. Setting both to zero: $y = x^2$ and $x = y^2$, so $x = x^4$, that is $x(x^3 - 1) = 0$. The real solutions are $x = 0$ and $x = 1$, giving the critical points $(0, 0)$ and $(1, 1)$.
>
> The Hessian is $H = \begin{bmatrix} 6x & -3\\ -3 & 6y\end{bmatrix}$.
>
> At $(0, 0)$: $H = \begin{bmatrix} 0 & -3\\ -3 & 0\end{bmatrix}$, $\det H = -9 < 0$: indefinite, a saddle point. (Along $y = x$, $g = 2x^3 - 3x^2 < 0$ near $0$; along $y = -x$, $g = 3x^2 > 0$.)
>
> At $(1, 1)$: $H = \begin{bmatrix} 6 & -3\\ -3 & 6\end{bmatrix}$, leading determinants $6$ and $36 - 9 = 27$: positive definite, a local minimum, with value $g(1, 1) = 1 - 3 + 1 = -1$.

> **Solution 13.12**
>
> (a) $A = \begin{bmatrix} 5 & 4\\ 4 & 5\end{bmatrix}$ has eigenvalues $9$ (eigenvector $(1, 1)$) and $1$ (eigenvector $(1, -1)$). In eigen-coordinates $9y_1^2 + y_2^2 = 9$, or $y_1^2 + y_2^2/9 = 1$: half-length $1$ along $(1, 1)/\sqrt2$ and $3$ along $(1, -1)/\sqrt2$. Area $\pi\cdot 1\cdot 3 = 3\pi$.
>
> Endpoints: $(1, 1)/\sqrt2$ gives $\frac52 + 4 + \frac52 = 9$; $3(1, -1)/\sqrt2$ gives $\frac{45}{2} - \frac{72}{2} + \frac{45}{2} = 9$.
>
> (b) The matrix $\begin{bmatrix} 5 & k\\ k & 5\end{bmatrix}$ must be positive definite: $5 > 0$ and $25 - k^2 > 0$, so $|k| < 5$. At $k = 5$: $5x^2 + 10xy + 5y^2 = 5(x + y)^2 = 9$, the pair of parallel lines $x + y = \pm3/\sqrt5$.

> **Solution 13.13**
>
> (a) $A^{-1}$ is symmetric because $(A^{-1})^{\mathsf T} = (A^{\mathsf T})^{-1} = A^{-1}$, and its eigenvalues are $1/\lambda_k > 0$. Eigenvalue test.
>
> (b) Energy test: for $\mathbf{x} \neq \mathbf{0}$, $\mathbf{x}^{\mathsf T}QAQ^{\mathsf T}\mathbf{x} = (Q^{\mathsf T}\mathbf{x})^{\mathsf T}A(Q^{\mathsf T}\mathbf{x}) > 0$, because $Q^{\mathsf T}\mathbf{x} \neq \mathbf{0}$ ($Q^{\mathsf T}$ is invertible). It is symmetric: $(QAQ^{\mathsf T})^{\mathsf T} = QA^{\mathsf T}Q^{\mathsf T} = QAQ^{\mathsf T}$. (Or the eigenvalue test: $QAQ^{\mathsf T} = QAQ^{-1}$ is similar to $A$.)
>
> (c) For $\mathbf{u} = (\mathbf{x}, \mathbf{y})$: $\mathbf{u}^{\mathsf T}B\mathbf{u} = (\mathbf{x} + \mathbf{y})^{\mathsf T}A(\mathbf{x} + \mathbf{y}) \geq 0$, as computed in Section 13.6. It is zero for the nonzero vector $(\mathbf{x}, -\mathbf{x})$, so $B$ is not positive definite. (Also: $B$ has two equal block rows, so it is singular.)
>
> (d) $\det A = 1$, so $A^{-1} = \begin{bmatrix} 1 & -1\\ -1 & 2\end{bmatrix}$, with leading determinants $1$ and $2 - 1 = 1$: positive definite. For $B$: if $A\mathbf{v} = \lambda\mathbf{v}$, then $B(\mathbf{v}, \mathbf{v}) = (2A\mathbf{v}, 2A\mathbf{v}) = 2\lambda(\mathbf{v}, \mathbf{v})$ and $B(\mathbf{v}, -\mathbf{v}) = \mathbf{0}$. The eigenvalues of $A$ are the roots of $\lambda^2 - 3\lambda + 1$, namely $(3 \pm \sqrt5)/2$, so $B$ has eigenvalues $3 \pm \sqrt5$ and $0, 0$. Both of $3 \pm \sqrt5$ are positive ($\sqrt5 < 3$), so $B$ is semidefinite with exactly two zero eigenvalues.

> **Solution 13.14**
>
> (a) $A^{\mathsf T}A = \begin{bmatrix} 1 & 0 & 1\\ 2 & 1 & 0\end{bmatrix}\begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix} = \begin{bmatrix} 2 & 2\\ 2 & 5\end{bmatrix}$. Determinant test: $2 > 0$, $10 - 4 = 6 > 0$. Pivot test: $2$ and $6/2 = 3$. Positive definite, as Theorem 13.7 predicts, since the columns $(1, 0, 1)$ and $(2, 1, 0)$ are independent.
>
> (b) $AA^{\mathsf T} = \begin{bmatrix} 5 & 2 & 1\\ 2 & 1 & 0\\ 1 & 0 & 1\end{bmatrix}$. It is $C^{\mathsf T}C$ with $C = A^{\mathsf T}$, so it is positive semidefinite by Theorem 13.7; it is not positive definite because $C = A^{\mathsf T}$ is 2 by 3 and its three columns cannot be independent in $\mathbb{R}^2$. A zero-energy vector solves $A^{\mathsf T}\mathbf{x} = \mathbf{0}$: $x_1 + x_3 = 0$ and $2x_1 + x_2 = 0$, so $\mathbf{x} = (1, -2, -1)$. Check: $AA^{\mathsf T}\mathbf{x} = (5 - 4 - 1,\ 2 - 2 + 0,\ 1 + 0 - 1) = \mathbf{0}$, and the determinant of $AA^{\mathsf T}$ is $5(1) - 2(2) + 1(0 - 1) = 0$.

> **Solution 13.15**
>
> (a) $a_{ii} = \mathbf{e}_i^{\mathsf T}A\mathbf{e}_i > 0$ by the energy test.
>
> (b) For $\mathbf{x} = s\mathbf{e}_i + t\mathbf{e}_j$ with $(s, t) \neq (0, 0)$, $\mathbf{x} \neq \mathbf{0}$ and $\mathbf{x}^{\mathsf T}A\mathbf{x} = a_{ii}s^2 + 2a_{ij}st + a_{jj}t^2 > 0$. So the 2 by 2 matrix $\begin{bmatrix} a_{ii} & a_{ij}\\ a_{ij} & a_{jj}\end{bmatrix}$ is positive definite, and its determinant is positive: $a_{ii}a_{jj} - a_{ij}^2 > 0$.
>
> (c) $|a_{ij}| < \sqrt{a_{ii}a_{jj}} \leq \max(a_{ii}, a_{jj})$, since the geometric mean of two positive numbers is at most the larger one.
>
> (d) With $i = 2$, $j = 3$: $a_{22}a_{33} = 5\cdot 1 = 5 < 9 = a_{23}^2$. So the matrix is not positive definite. Its leading determinants are $1$, $5 - 4 = 1$ and $1(5 - 9) - 2(2 - 0) + 0 = -8$; the last one confirms the verdict.

> **Solution 13.16**
>
> (a) Leading determinants $2$ and $4 - 1 = 3$ are positive.
>
> (b) The gradient of $P$ is $A\mathbf{x} - \mathbf{b}$ and the Hessian is the positive definite $A$, so the minimum is at the solution of $A\mathbf{x} = \mathbf{b}$: $2x_1 - x_2 = 1$, $-x_1 + 2x_2 = 1$. Adding gives $x_1 + x_2 = 2$, and subtracting gives $3x_1 - 3x_2 = 0$; so $\mathbf{x}^\ast = (1, 1)$. Minimum value $-\frac12\mathbf{b}^{\mathsf T}A^{-1}\mathbf{b} = -\frac12\mathbf{b}^{\mathsf T}\mathbf{x}^\ast = -\frac12(1 + 1) = -1$. Directly: $P(1, 1) = \frac12(2 - 2 + 2) - 2 = -1$.
>
> (c) $P(0, 0) = 0$ and $P(2, 1) = \frac12(2\cdot 4 - 2\cdot 2 + 2\cdot 1) - 3 = \frac12\cdot 6 - 3 = 0$. Both exceed $-1$. Also, from Section 13.8, $P(\mathbf{x}) + 1 = \frac12(\mathbf{x} - \mathbf{x}^\ast)^{\mathsf T}A(\mathbf{x} - \mathbf{x}^\ast)$; at $(2, 1)$ this is $\frac12\cdot 2 = 1$, matching $P(2, 1) + 1 = 1$.

> **Solution 13.17**
>
> (a) If $A = R^{\mathsf T}R$ with $R$ invertible, then $A$ is symmetric and $\mathbf{x}^{\mathsf T}A\mathbf{x} = \|R\mathbf{x}\|^2 > 0$ for $\mathbf{x} \neq \mathbf{0}$ (Theorem 13.7, since an invertible $R$ has independent columns). Conversely, if $A$ is positive definite, $A = Q\Lambda Q^{\mathsf T}$ with all $\lambda_k > 0$; $R = \sqrt\Lambda\,Q^{\mathsf T}$ is invertible (a product of invertible matrices) and $R^{\mathsf T}R = Q\sqrt\Lambda\sqrt\Lambda Q^{\mathsf T} = A$.
>
> (b) Eigenvalues $9$ and $1$ with $Q = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ (Solution 13.12). $R = \begin{bmatrix} 3 & 0\\ 0 & 1\end{bmatrix}Q^{\mathsf T} = \frac{1}{\sqrt2}\begin{bmatrix} 3 & 3\\ 1 & -1\end{bmatrix}$, and $R^{\mathsf T}R = \frac12\begin{bmatrix} 9 + 1 & 9 - 1\\ 9 - 1 & 9 + 1\end{bmatrix} = \begin{bmatrix} 5 & 4\\ 4 & 5\end{bmatrix}$.
>
> Cholesky: pivots $5$ and $5 - \frac{16}{5} = \frac95$, multiplier $\frac45$. $R_c = \sqrt D\,L^{\mathsf T} = \begin{bmatrix}\sqrt5 & 0\\ 0 & 3/\sqrt5\end{bmatrix}\begin{bmatrix} 1 & \frac45\\ 0 & 1\end{bmatrix} = \begin{bmatrix}\sqrt5 & 4/\sqrt5\\ 0 & 3/\sqrt5\end{bmatrix}$, and $R_c^{\mathsf T}R_c$ has entries $5$, $\sqrt5\cdot\frac{4}{\sqrt5} = 4$ and $\frac{16}{5} + \frac95 = 5$.
>
> Two different matrices give the same $A$, so $R$ is not unique. Indeed, if $A = R^{\mathsf T}R$ then also $A = (Q'R)^{\mathsf T}(Q'R)$ for every orthogonal $Q'$.

## 13.12 Summary

Symmetric matrices, $A^{\mathsf T} = A$, are the matrices that applications produce: stiffness and covariance matrices, $A^{\mathsf T}A$ in least squares, and second-derivative matrices. Their eigenvalues are real, by a proof that compares $\bar{\mathbf{x}}^{\mathsf T}A\mathbf{x}$ computed two ways and uses symmetry exactly once. Eigenvectors for different eigenvalues are automatically perpendicular, and for repeated eigenvalues they can be chosen perpendicular. Together with completeness this is the spectral theorem, $A = Q\Lambda Q^{\mathsf T}$: every symmetric matrix is a combination $\sum\lambda_k\mathbf{q}_k\mathbf{q}_k^{\mathsf T}$ of projections onto perpendicular lines, and acts on each line separately.

Once eigenvalues are real, their signs matter, and for symmetric matrices the cheap pivots reveal them: the numbers of positive and negative pivots equal the numbers of positive and negative eigenvalues, and shifting by $sI$ counts eigenvalues above any $s$. Positive definite matrices are the symmetric matrices with every eigenvalue positive. Four equivalent tests recognise them: eigenvalues, leading determinants, pivots, and the energy $\mathbf{x}^{\mathsf T}A\mathbf{x} > 0$. The energy is a quadratic form; completing the square is elimination, with pivots outside the squares and multipliers inside. Its graph is a bowl, a trough or a saddle; the matrix of second derivatives being positive definite is the $n$-dimensional test for a minimum; and its level set $\mathbf{x}^{\mathsf T}A\mathbf{x} = 1$ is an ellipse or ellipsoid with axes along the eigenvectors and half-lengths $1/\sqrt{\lambda}$. Positive definite matrices come from $A^{\mathsf T}A$ with independent columns, and they are closed under sums, inverses and congruence.

- Symmetric: real eigenvalues; orthonormal eigenvectors; $A = Q\Lambda Q^{\mathsf T} = \sum\lambda_k\mathbf{q}_k\mathbf{q}_k^{\mathsf T}$; $\mathbf{x}^{\mathsf T}A\mathbf{x} = \sum\lambda_k(\mathbf{q}_k^{\mathsf T}\mathbf{x})^2$.
- Real eigenvalue proof: compare $\lambda\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$ and $\bar\lambda\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$; complex analogue: $\bar A^{\mathsf T} = A$ (Chapter 14).
- Symmetric, no row exchanges: signs of pivots = signs of eigenvalues; product of pivots = product of eigenvalues = $\det A$.
- Positive definite $\iff$ all $\lambda_k > 0$ $\iff$ all leading determinants $> 0$ $\iff$ all pivots $> 0$ $\iff$ $\mathbf{x}^{\mathsf T}A\mathbf{x} > 0$ for $\mathbf{x} \neq \mathbf{0}$.
- 2 by 2: $a > 0$ and $ac - b^2 > 0$; $ax^2 + 2bxy + cy^2 = a(x + \frac{b}{a}y)^2 + \frac{ac - b^2}{a}y^2$.
- The full determinant alone is not a test; semidefinite means $\geq 0$ (and leading minors $\geq 0$ is not enough).
- Minimum: $\nabla f = \mathbf{0}$ and Hessian positive definite; indefinite Hessian: saddle; semidefinite: inconclusive.
- $\mathbf{x}^{\mathsf T}A\mathbf{x} = 1$: ellipse/ellipsoid, axes along $\mathbf{q}_k$, half-lengths $1/\sqrt{\lambda_k}$; indefinite gives a hyperbola.
- $A^{\mathsf T}A$ is positive semidefinite, and positive definite exactly when $A$ has independent columns; $A + B$, $A^{-1}$, $C^{\mathsf T}AC$ ($C$ invertible) inherit positive definiteness.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 25 (video transcript, symmetric matrices and the start of positive definiteness): symmetric matrices as the most important class; the two main facts (real eigenvalues, perpendicular eigenvectors) and the "can be chosen" wording for repeated eigenvalues, illustrated with the identity; the factorization $Q\Lambda Q^{\mathsf T}$, the names spectral theorem and principal axis theorem, and the remark that the directions do not couple; the proof of real eigenvalues by conjugation, transposition and $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x} > 0$; conjugate pairs for real matrices; the condition $\bar A^{\mathsf T} = A$ for "good" complex matrices; $A = \sum\lambda_k\mathbf{q}_k\mathbf{q}_k^{\mathsf T}$ as a combination of perpendicular projections; the instability of computing eigenvalues from $\det(A - \lambda I)$ for a 50 by 50 matrix; signs of pivots equal signs of eigenvalues (the 28 and 22 illustration) and shifting by $7I$; product of pivots equals product of eigenvalues; the example with diagonal entries 5 and 3 and off-diagonal entries 2 (determinant 11, trace 8, pivots 5 and $\frac{11}{5}$, eigenvalues $4 \pm \sqrt5$; not reproduced, the chapter uses its own matrices); the matrix with diagonal $-1$, $-3$ and positive determinant; all leading sub-determinants must be positive.
- 18.06 Lecture 27 (video transcript, positive definite matrices and minima): the four tests for 2 by 2 matrices with $\mathbf{x}^{\mathsf T}A\mathbf{x} > 0$ as the definition; the family $\begin{bmatrix} 2 & 6\\ 6 & c\end{bmatrix}$ with $c = 19, 18, 7, 20$ (semidefinite at 18 with eigenvalues 0 and 20; indefinite at 7 with determinant $-22$, pivots 2 and $-11$, negative energy at $(1, -1)$; positive definite at 20 with determinant 4 and trace 22); quadratic forms $ax^2 + 2bxy + cy^2$; bowl and saddle; first derivatives zero and the matrix of second derivatives positive definite; the 18.02 condition $f_{xx}f_{yy} > f_{xy}^2$; completing the square $2(x + 3y)^2 + 2y^2$ as elimination with pivots outside and multipliers inside; the 3 by 3 example with determinants 2, 3, 4, pivots 2, $\frac32$, $\frac43$, eigenvalues $2 - \sqrt2$, 2, $2 + \sqrt2$; ellipses, hyperbolas and the ellipsoid with major, middle and minor axes along the eigenvectors; sphere and rugby-ball cases; the principal axis theorem $A = Q\Lambda Q^{\mathsf T}$.
- 18.06 Lecture 28 (video transcript), opening section only (the rest of the lecture, on similar matrices, belongs to Chapter 15): the inverse of a positive definite matrix; $A + B$ by the energy test; $A^{\mathsf T}A$ positive definite when the columns are independent, by $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = \|A\mathbf{x}\|^2$; no row exchanges needed for positive definite matrices. Adapted as Exercise 14.
- 18.06 Problem Set 8 solutions, Section 6.4: problem 6.4.7 ($\begin{bmatrix} 1 & b\\ b & 1\end{bmatrix}$ with a negative eigenvalue, pivots and determinant), adapted as Exercise 3; problem 6.4.10 (the false proof and the rotation with $\mathbf{x} = (i, 1)$), used in Section 13.2 and adapted as Exercise 4; problem 6.4.23 (classifying a permutation matrix and $\frac13$ ones, and which factorizations are possible), adapted as Exercise 1; problem 6.4.30 (no diagonal entry exceeds $\lambda_{\max}$), used in Section 13.4 and adapted as Exercise 6. Problem 6.4.28 (a Hermitian matrix) belongs to Chapter 14; the Section 6.3 problems on $e^{At}$ belong to Chapter 12.
- 18.06 Exam 3 (Quiz 3, 2010) and solutions, problem 2: $A^{-1}$ and $QAQ^{\mathsf T}$ positive definite (energy and eigenvalue tests) and the semidefinite block matrix $\begin{bmatrix} A & A\\ A & A\end{bmatrix}$; used in Sections 13.6 and 13.10 and adapted as Exercise 13. (Problem 1, on $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$, is used in Chapter 11.)
- Author-created material, not from the course: all numerical examples other than those attributed above, including the matrices of Worked examples 13.1 to 13.4, 13.7, 13.8 and 13.9 and the matrices of Exercises 2, 5, 7 to 12 and 14 to 17; the proof of the spectral theorem by induction; the proof of Theorem 13.4 by deforming $LDL^{\mathsf T}$; the complete proof of Theorem 13.5; the 2 by 2 discriminant argument; the proof sketch of Theorem 13.6; the warnings on semidefinite determinant tests, on products of positive definite matrices and on semidefinite Hessians.
- Beyond the course (supplementary, clearly marked in the text): Sylvester's law of inertia; bisection methods for symmetric eigenvalues; the principal-minor test for semidefiniteness; the minimization of $\frac12\mathbf{x}^{\mathsf T}A\mathbf{x} - \mathbf{b}^{\mathsf T}\mathbf{x}$; inertia matrices, covariance ellipses and principal components; the Cholesky factorization; the spring system of Exercise 16.
