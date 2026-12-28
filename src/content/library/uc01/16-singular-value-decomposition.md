## 16.1 One factorization for every matrix

Every factorization in this book so far has come with conditions attached. Elimination gives $A = LU$, but only for square matrices that need no row exchanges. Diagonalization gives $A = S\Lambda S^{-1}$, but only for square matrices with a full set of $n$ independent eigenvectors, and even then the eigenvector matrix $S$ can be badly conditioned: its columns may lean towards each other at awkward angles. The symmetric case $A = Q\Lambda Q^{\mathsf T}$ (Chapter 13) is beautiful, with orthonormal eigenvectors and real eigenvalues, but it applies only to symmetric matrices.

Real data does not respect these conditions. A table of ratings with 10,000 customers and 500 products is a 10,000 by 500 matrix. It is not square, so it has no eigenvalues at all. A blurred photograph, a matrix of measurements from a sensor array, the matrix of a least-squares problem with more equations than unknowns: none of them is square, symmetric or diagonalizable in any useful sense. We still want to ask the questions that eigenvalues answer for square matrices. Which directions does the matrix stretch the most? Which directions does it kill? How close is it to a matrix of lower rank?

Lecture 29 of 18.06 answers all of these with one factorization. Strang opens it by calling the singular value decomposition, universally shortened to the **SVD**, "the final and best factorization of a matrix". It says that *every* $m$ by $n$ matrix $A$, of any shape and any rank, can be written as

$$
A = U\,\Sigma\,V^{\mathsf T} ,
$$

where $U$ is an $m$ by $m$ orthogonal matrix, $\Sigma$ (capital sigma) is an $m$ by $n$ matrix that is zero except on its main diagonal, and $V$ is an $n$ by $n$ orthogonal matrix. Orthogonal, diagonal, orthogonal: three of the best kinds of matrix this course has met. The price for having it for every matrix is that we need *two* different orthogonal matrices, $U$ on the left and $V$ on the right, where the symmetric case managed with one.

Here is the picture to carry through the chapter. An orthogonal matrix moves vectors without changing any lengths or angles: it is a rotation, possibly combined with a reflection. A diagonal matrix stretches each coordinate axis by its own factor. So the SVD says that every linear map, however complicated it looks, does three simple things in turn: it turns space rigidly ($V^{\mathsf T}$), stretches along the coordinate axes ($\Sigma$), and turns space rigidly again ($U$). In the plane, the unit circle becomes an ellipse, and the SVD tells us the lengths and directions of the ellipse's axes. The picture is accurate for invertible square matrices; Sections 16.6 to 16.8 show the three places where it needs care (reflections, stretch factors equal to zero, and a change of dimension when $A$ is rectangular).

The chapter follows Lecture 29. Section 16.2 states exactly what we are looking for. Sections 16.3 and 16.4 find $V$, $\Sigma$ and $U$ from the symmetric matrices $A^{\mathsf T}A$ and $AA^{\mathsf T}$, and resolve a sign puzzle that Strang ran into at the blackboard. Sections 16.5 to 16.8 work through an invertible example, the geometry, a singular example and a rectangular example, and show that the SVD hands us orthonormal bases for all four fundamental subspaces at once. Sections 16.9 and 16.10 rewrite the SVD as a sum of rank-one pieces and use it for the most famous application, low-rank approximation.

## 16.2 The goal: orthonormal bases that A keeps perpendicular

### What a matrix does to a basis

Recall the big picture of Chapters 6 and 8. An $m$ by $n$ matrix $A$ of rank $r$ takes vectors $\mathbf{x}$ in $\mathbf{R}^n$ to vectors $A\mathbf{x}$ in $\mathbf{R}^m$. The input space splits into two perpendicular pieces, the row space $C(A^{\mathsf T})$ of dimension $r$ and the nullspace $N(A)$ of dimension $n - r$. The output space splits into the column space $C(A)$ of dimension $r$ and the left nullspace $N(A^{\mathsf T})$ of dimension $m - r$. Every $A\mathbf{x}$ lands in the column space, the nullspace goes to zero, and $A$ maps the row space one-to-one onto the column space. Strang calls this "the most important figure in 18.06" when he draws it again at the start of Lecture 29.

Choose a basis $\mathbf{v}_1, \ldots, \mathbf{v}_r$ for the row space. The vectors $A\mathbf{v}_1, \ldots, A\mathbf{v}_r$ are then a basis for the column space (they are in the column space, and there are $r$ of them; they are independent because if $c_1A\mathbf{v}_1 + \cdots + c_rA\mathbf{v}_r = \mathbf{0}$ then $\mathbf{x} = c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r$ lies in the row space and has $A\mathbf{x} = \mathbf{0}$, so $\mathbf{x}$ is also in the nullspace; the only vector in both perpendicular spaces is $\mathbf{0}$, and independence of the $\mathbf{v}$'s then forces every $c_i = 0$). Finding *some* basis is easy, and finding an *orthonormal* basis is no harder: Gram–Schmidt (Chapter 9) turns any basis into an orthonormal one. The trouble is that $A$ does not respect perpendicularity. Two perpendicular inputs usually have outputs at some other angle.

Try it with $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$, the example we will follow through this chapter. The standard basis vectors $\mathbf{e}_1 = (1, 0)$ and $\mathbf{e}_2 = (0, 1)$ are perpendicular. Their images are the columns, $A\mathbf{e}_1 = (6, -7)$ and $A\mathbf{e}_2 = (2, 6)$, with dot product $12 - 42 = -30$. Not perpendicular. Rotate the inputs to $(1, 1)/\sqrt2$ and $(1, -1)/\sqrt2$: the outputs are $(8, -1)/\sqrt2$ and $(4, -13)/\sqrt2$, with dot product $(32 + 13)/2 = 22.5$. Still not perpendicular. The SVD claims that there is a special perpendicular pair of input directions whose outputs are *also* perpendicular. Lecture 29 puts the goal like this: we want an orthogonal basis in the row space that gets "knocked over" into an orthogonal basis in the column space.

> **Key idea: the SVD goal**
>
> Find orthonormal vectors $\mathbf{v}_1, \ldots, \mathbf{v}_r$ in the row space, orthonormal vectors $\mathbf{u}_1, \ldots, \mathbf{u}_r$ in the column space, and positive numbers $\sigma_1, \ldots, \sigma_r$ such that
>
> $A\mathbf{v}_1 = \sigma_1\mathbf{u}_1, \quad A\mathbf{v}_2 = \sigma_2\mathbf{u}_2, \quad \ldots, \quad A\mathbf{v}_r = \sigma_r\mathbf{u}_r .$

The numbers $\sigma_i$ (Greek "sigma") are the **singular values** of $A$. Each $\mathbf{v}_i$ is a unit vector, and $A$ sends it to a multiple of the unit vector $\mathbf{u}_i$; the multiple $\sigma_i$ is the length of $A\mathbf{v}_i$. Strang calls it "the stretching number". He deliberately does not call it $\lambda$: an eigenvector satisfies $A\mathbf{x} = \lambda\mathbf{x}$ with the *same* vector on both sides, while here the input $\mathbf{v}_i$ and output $\mathbf{u}_i$ are different vectors, usually in different spaces ($\mathbf{R}^n$ and $\mathbf{R}^m$). The $\mathbf{v}_i$ are the **right singular vectors** and the $\mathbf{u}_i$ the **left singular vectors**; the names come from their places on the right and left of $\Sigma$ in $A = U\Sigma V^{\mathsf T}$. By convention we number them so that

$$
\sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_r > 0 .
$$

The figure shows the goal on top of the four-subspace picture.

<!-- visual:f16-1 -->

Look first at the left half. The row space and nullspace are perpendicular, and the orthonormal vectors $\mathbf{v}_1, \ldots, \mathbf{v}_r$ sit in the row space while $\mathbf{v}_{r+1}, \ldots, \mathbf{v}_n$ sit in the nullspace. Then follow the arrows: each $\mathbf{v}_i$ in the row space goes to $\sigma_i\mathbf{u}_i$ in the column space, still at right angles to the others, while the nullspace vectors all go to the zero vector. On the right, the $\mathbf{u}_{r+1}, \ldots, \mathbf{u}_m$ fill out the left nullspace, which no input ever reaches.

### The nullspaces cost nothing

What about the nullspaces? Lecture 29 dismisses them in a sentence: they are "no problem", because they will show up as zeros on the diagonal of $\Sigma$. If $r < n$, choose any orthonormal basis $\mathbf{v}_{r+1}, \ldots, \mathbf{v}_n$ of the nullspace $N(A)$. These vectors are automatically perpendicular to $\mathbf{v}_1, \ldots, \mathbf{v}_r$, because the nullspace is perpendicular to the row space (Chapter 8). And $A\mathbf{v}_j = \mathbf{0} = 0\cdot\mathbf{u}_j$ for $j > r$, which is the goal equation with $\sigma_j = 0$. Similarly, if $r < m$, choose any orthonormal basis $\mathbf{u}_{r+1}, \ldots, \mathbf{u}_m$ of the left nullspace $N(A^{\mathsf T})$; these are perpendicular to the column space, hence to $\mathbf{u}_1, \ldots, \mathbf{u}_r$. Now $\mathbf{v}_1, \ldots, \mathbf{v}_n$ is an orthonormal basis of all of $\mathbf{R}^n$, and $\mathbf{u}_1, \ldots, \mathbf{u}_m$ is an orthonormal basis of all of $\mathbf{R}^m$. The real difficulty, as Strang says, is the first $r$ vectors on each side.

### The goal in matrix language

The step that this course always takes next is to turn a list of vector equations into one matrix equation. Put the $\mathbf{v}$'s into the columns of an $n$ by $n$ matrix $V$ and the $\mathbf{u}$'s into the columns of an $m$ by $m$ matrix $U$. Multiplying $A$ by $V$ multiplies $A$ by each column (Chapter 2, "a column at a time"), so the columns of $AV$ are $A\mathbf{v}_1, \ldots, A\mathbf{v}_n$. On the other side, multiplying $U$ by a diagonal matrix multiplies each column of $U$ by the corresponding diagonal entry. So the $n$ equations $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ (with $\sigma_i = 0$ for $i > r$) are exactly the columns of

$$
A\begin{bmatrix} \mathbf{v}_1 & \cdots & \mathbf{v}_r & \cdots & \mathbf{v}_n\end{bmatrix}
= \begin{bmatrix} \mathbf{u}_1 & \cdots & \mathbf{u}_r & \cdots & \mathbf{u}_m\end{bmatrix}
\begin{bmatrix}
\sigma_1 & & & \\
& \ddots & & \\
& & \sigma_r & \\
& & & 0
\end{bmatrix},
\qquad\text{that is,}\qquad AV = U\Sigma .
$$

Here $\Sigma$ is $m$ by $n$, the same shape as $A$. Its entries are $\Sigma_{ii} = \sigma_i$ for $i \le r$ and zero everywhere else; the "0" in the corner stands for a block of zeros that fills out the shape. When $m > n$, the extra rows of zeros mean that $\mathbf{u}_{n+1}, \ldots, \mathbf{u}_m$ get multiplied by nothing; when $m < n$, the extra columns of zeros produce the zero columns $A\mathbf{v}_j = \mathbf{0}$ for $j > m$.

Because $V$ is square with orthonormal columns, it is an orthogonal matrix, and $V^{-1} = V^{\mathsf T}$ (Chapter 9). Multiplying $AV = U\Sigma$ on the right by $V^{\mathsf T}$ gives

$$
A = U\Sigma V^{-1} = U\Sigma V^{\mathsf T} .
$$

Lecture 29 makes exactly this move: "A equals U sigma V inverse", and since $V$ is orthogonal, $V^{-1}$ is $V^{\mathsf T}$.

> **Definition: singular value decomposition**
>
> A **singular value decomposition** of an $m$ by $n$ matrix $A$ is a factorization $A = U\Sigma V^{\mathsf T}$ in which $U$ ($m$ by $m$) and $V$ ($n$ by $n$) are orthogonal matrices and $\Sigma$ ($m$ by $n$) has nonnegative entries $\sigma_1 \ge \sigma_2 \ge \cdots \ge 0$ on its main diagonal and zeros elsewhere. The columns $\mathbf{v}_i$ of $V$ and $\mathbf{u}_i$ of $U$ satisfy $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$. The positive diagonal entries are the **singular values** of $A$; their number is the rank $r$. (Why: $U$ and $V^{\mathsf T}$ are invertible, and multiplying by an invertible matrix does not change rank, so $\mathrm{rank}\,A = \mathrm{rank}\,\Sigma$, and the rank of a matrix that is zero off its diagonal is the number of nonzero diagonal entries.)

The theorem of the chapter (Theorem 16.2 in the next section) says that such a factorization *always* exists. Before proving it, here are two families where we can already see it.

### Two cases we already know

**Symmetric positive definite matrices.** If $A$ is symmetric with positive eigenvalues, Chapter 13 gives $A = Q\Lambda Q^{\mathsf T}$, with orthonormal eigenvectors in $Q$ and positive eigenvalues in $\Lambda$. That *is* an SVD, with $U = V = Q$ and $\Sigma = \Lambda$. Lecture 29 begins from this case: because the matrix is symmetric the eigenvector matrix is orthogonal, and because it is positive definite the eigenvalues are positive, so "one orthogonal matrix will do for both sides". For such matrices the singular values *are* the eigenvalues, and $A\mathbf{v} = \sigma\mathbf{u}$ is $A\mathbf{q} = \lambda\mathbf{q}$ with $\mathbf{u} = \mathbf{v} = \mathbf{q}$. (Strictly, the ordering convention may require reordering the columns of $Q$ so that the eigenvalues decrease; reordering columns of $Q$ and the matching entries of $\Lambda$ together changes nothing.)

**Diagonal matrices.** If $A = \begin{bmatrix} 3 & 0\\ 0 & -5\end{bmatrix}$, then $A\mathbf{e}_1 = 3\mathbf{e}_1$ and $A\mathbf{e}_2 = 5(-\mathbf{e}_2)$. So $\sigma_1 = 5$ with $\mathbf{v}_1 = \mathbf{e}_2$, $\mathbf{u}_1 = -\mathbf{e}_2$, and $\sigma_2 = 3$ with $\mathbf{v}_2 = \mathbf{u}_2 = \mathbf{e}_1$. The negative sign has been moved out of $\Sigma$ and into $U$, and the two directions have been reordered so that the larger singular value comes first. Singular values are never negative; signs live in the singular vectors.

For a general matrix neither trick works. The eigenvectors of $A$ (if there are enough of them) are usually not orthogonal, so $S\Lambda S^{-1}$ is not an SVD. Strang is explicit in Lecture 29 that the eigenvector factorization "would be no good in general". We need a new way to find the $\mathbf{v}$'s.

## 16.3 Finding V and Σ: the matrix AᵀA

### Making U disappear

Suppose for a moment that $A = U\Sigma V^{\mathsf T}$ has been found. It contains two unknown orthogonal matrices, and Strang's strategy in Lecture 29 is not to hunt for both at once: "I would like to make the Us disappear and leave me only with the Vs." The tool is the matrix that has appeared all through the course whenever $A$ is rectangular: $A^{\mathsf T}A$, which Strang calls "the great matrix". The transpose of a product reverses the order (Chapter 3), so

$$
A^{\mathsf T} = (U\Sigma V^{\mathsf T})^{\mathsf T} = (V^{\mathsf T})^{\mathsf T}\Sigma^{\mathsf T}U^{\mathsf T} = V\Sigma^{\mathsf T}U^{\mathsf T} .
$$

Multiply it by $A$:

$$
A^{\mathsf T}A = V\Sigma^{\mathsf T}U^{\mathsf T}\,U\Sigma V^{\mathsf T} = V\Sigma^{\mathsf T}(U^{\mathsf T}U)\Sigma V^{\mathsf T} = V(\Sigma^{\mathsf T}\Sigma)V^{\mathsf T} .
$$

Six factors collapse to three, because $U^{\mathsf T}U = I$ for an orthogonal $U$. That is the step where $U$ disappears. What is left in the middle? $\Sigma^{\mathsf T}$ is $n$ by $m$ and $\Sigma$ is $m$ by $n$, so $\Sigma^{\mathsf T}\Sigma$ is $n$ by $n$. Both are diagonal in shape, and the $(i, i)$ entry of the product is $\Sigma_{ii}\Sigma_{ii} = \sigma_i^2$; every off-diagonal entry is zero. So

$$
A^{\mathsf T}A = V\begin{bmatrix} \sigma_1^2 & & \\ & \ddots & \\ & & \sigma_n^2\end{bmatrix}V^{\mathsf T}
\qquad(\text{with } \sigma_i = 0 \text{ for } i > r).
$$

Now look at this with the eyes of Chapter 13. It has the form $Q\Lambda Q^{\mathsf T}$: an orthogonal matrix, a diagonal matrix, the transpose of the orthogonal matrix. That is the spectral factorization of the symmetric matrix $A^{\mathsf T}A$. Multiply both sides on the right by $V$ and use $V^{\mathsf T}V = I$: $A^{\mathsf T}AV = V\,\mathrm{diag}(\sigma_i^2)$, whose $i$th column says

$$
A^{\mathsf T}A\,\mathbf{v}_i = \sigma_i^2\,\mathbf{v}_i .
$$

> **Key idea: V and Σ from AᵀA**
>
> The right singular vectors $\mathbf{v}_i$ are orthonormal eigenvectors of the symmetric matrix $A^{\mathsf T}A$. The squares $\sigma_i^2$ of the singular values are its eigenvalues. So the singular values are the positive square roots, $\sigma_i = \sqrt{\lambda_i(A^{\mathsf T}A)}$.

That turns the SVD from a puzzle into a recipe, but only if we can be sure the recipe always works. Two things need checking: the eigenvalues of $A^{\mathsf T}A$ must be nonnegative (or their square roots would not be real), and $A^{\mathsf T}A$ must have a full set of orthonormal eigenvectors.

### Why AᵀA is the right matrix

> **Theorem 16.1 (properties of AᵀA)**
>
> For every $m$ by $n$ real matrix $A$:
>
> (a) $A^{\mathsf T}A$ is symmetric, so it has $n$ real eigenvalues and $n$ orthonormal eigenvectors.
>
> (b) $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = \lVert A\mathbf{x}\rVert^2 \ge 0$ for every $\mathbf{x}$, so every eigenvalue of $A^{\mathsf T}A$ is $\ge 0$: the matrix is positive semidefinite.
>
> (c) $A^{\mathsf T}A$ and $A$ have the same nullspace, and therefore the same rank $r$. Exactly $r$ eigenvalues of $A^{\mathsf T}A$ are positive.

**Proof.** (a) $(A^{\mathsf T}A)^{\mathsf T} = A^{\mathsf T}(A^{\mathsf T})^{\mathsf T} = A^{\mathsf T}A$. The spectral theorem of Chapter 13 says that a real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors.

(b) Group the product as $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = (A\mathbf{x})^{\mathsf T}(A\mathbf{x})$, the dot product of $A\mathbf{x}$ with itself, which is $\lVert A\mathbf{x}\rVert^2$. A squared length is never negative. If $A^{\mathsf T}A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x}$ a unit vector, then $\lambda = \lambda\mathbf{x}^{\mathsf T}\mathbf{x} = \mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = \lVert A\mathbf{x}\rVert^2 \ge 0$.

(c) If $A\mathbf{x} = \mathbf{0}$ then certainly $A^{\mathsf T}A\mathbf{x} = A^{\mathsf T}\mathbf{0} = \mathbf{0}$. Conversely, if $A^{\mathsf T}A\mathbf{x} = \mathbf{0}$, then $\lVert A\mathbf{x}\rVert^2 = \mathbf{x}^{\mathsf T}(A^{\mathsf T}A\mathbf{x}) = \mathbf{x}^{\mathsf T}\mathbf{0} = 0$, so $A\mathbf{x} = \mathbf{0}$. The two nullspaces are equal. Both matrices have $n$ columns, so by the rank theorem (Chapter 5) both have rank $n - \dimN(A) = r$. A symmetric matrix is diagonalizable, so its rank is the number of nonzero eigenvalues counted with multiplicity; by (b) the nonzero ones are positive. ∎

The proof of (b) contains the most useful identity of the chapter, and it explains why the eigenvalues of $A^{\mathsf T}A$ measure stretching: for a unit eigenvector, $\lambda$ is literally the squared length of $A\mathbf{x}$. Part (c) is the same argument the course uses for least squares (Chapter 8): $A^{\mathsf T}A$ is invertible exactly when $A$ has independent columns, and the 18.06 final exam (problem 6) asks for that test. Lecture 29 states it more loosely, calling $A^{\mathsf T}A$ "positive definite or at least positive semi-definite"; Theorem 16.1 says exactly which: positive definite when $r = n$, only semidefinite when $r < n$.

### The existence theorem

We can now prove that the recipe always succeeds. The proof is constructive: it builds $U$, $\Sigma$ and $V$ step by step, and every computation in this chapter follows the same steps.

> **Theorem 16.2 (the SVD exists)**
>
> Every real $m$ by $n$ matrix $A$ of rank $r$ has a singular value decomposition $A = U\Sigma V^{\mathsf T}$. The singular values $\sigma_1 \ge \cdots \ge \sigma_r > 0$ are the square roots of the positive eigenvalues of $A^{\mathsf T}A$.

**Proof.** *Step 1: the $\mathbf{v}$'s.* By Theorem 16.1, $A^{\mathsf T}A$ has orthonormal eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$ with eigenvalues $\lambda_1 \ge \cdots \ge \lambda_r > 0 = \lambda_{r+1} = \cdots = \lambda_n$ (number them in decreasing order). Set $\sigma_i = \sqrt{\lambda_i}$ for $i \le r$.

*Step 2: the first $r$ $\mathbf{u}$'s.* For $i \le r$ define

$$
\mathbf{u}_i = \frac{A\mathbf{v}_i}{\sigma_i} .
$$

This is legal because $\sigma_i > 0$. Then $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ holds by construction. The $\mathbf{u}$'s are orthonormal: for $i, j \le r$,

$$
\mathbf{u}_i^{\mathsf T}\mathbf{u}_j = \frac{(A\mathbf{v}_i)^{\mathsf T}(A\mathbf{v}_j)}{\sigma_i\sigma_j} = \frac{\mathbf{v}_i^{\mathsf T}(A^{\mathsf T}A\mathbf{v}_j)}{\sigma_i\sigma_j} = \frac{\sigma_j^2\,\mathbf{v}_i^{\mathsf T}\mathbf{v}_j}{\sigma_i\sigma_j}
= \begin{cases} 1 & \text{if } i = j \\ 0 & \text{if } i \ne j \end{cases}
$$

because $\mathbf{v}_i^{\mathsf T}\mathbf{v}_j$ is 1 when $i = j$ (and then $\sigma_j^2/(\sigma_i\sigma_j) = 1$) and 0 otherwise. This line is the heart of the SVD: the special inputs are eigenvectors of $A^{\mathsf T}A$, and that is precisely what makes their outputs perpendicular.

*Step 3: the rest.* For $i > r$, $\lVert A\mathbf{v}_i\rVert^2 = \mathbf{v}_i^{\mathsf T}A^{\mathsf T}A\mathbf{v}_i = \lambda_i = 0$, so $A\mathbf{v}_i = \mathbf{0}$. The vectors $\mathbf{u}_1, \ldots, \mathbf{u}_r$ are $r$ orthonormal (hence independent) vectors in $\mathbf{R}^m$; extend them to an orthonormal basis $\mathbf{u}_1, \ldots, \mathbf{u}_m$ of $\mathbf{R}^m$ (for instance, apply Gram–Schmidt to $\mathbf{u}_1, \ldots, \mathbf{u}_r$ followed by the standard basis vectors, discarding any vector that becomes zero).

*Step 4: assemble.* With $U = [\mathbf{u}_1 \cdots \mathbf{u}_m]$, $V = [\mathbf{v}_1 \cdots \mathbf{v}_n]$ and $\Sigma$ the $m$ by $n$ matrix with $\sigma_1, \ldots, \sigma_r$ on its diagonal, column $i$ of $AV$ is $A\mathbf{v}_i$, and column $i$ of $U\Sigma$ is $\sigma_i\mathbf{u}_i$ for $i \le r$ and $\mathbf{0}$ for $i > r$. These agree for every $i$, so $AV = U\Sigma$, and $A = U\Sigma V^{\mathsf T}$. ∎

The proof never needed $A$ to be square, symmetric, invertible or diagonalizable. That is what Strang means by "any matrix whatsoever".

### Finding U from AAᵀ, and why the eigenvalues agree

Lecture 29 also describes the mirror-image calculation. Multiply in the other order:

$$
AA^{\mathsf T} = U\Sigma V^{\mathsf T}\,V\Sigma^{\mathsf T}U^{\mathsf T} = U(\Sigma\Sigma^{\mathsf T})U^{\mathsf T} .
$$

Now $V$ disappears, $\Sigma\Sigma^{\mathsf T}$ is $m$ by $m$ diagonal with entries $\sigma_1^2, \ldots, \sigma_r^2$ followed by zeros, and the $\mathbf{u}$'s are orthonormal eigenvectors of $AA^{\mathsf T}$. The two symmetric matrices $A^{\mathsf T}A$ ($n$ by $n$) and $AA^{\mathsf T}$ ($m$ by $m$) usually have different sizes, but they have the same *nonzero* eigenvalues $\sigma_1^2, \ldots, \sigma_r^2$; the larger one simply has extra zeros. Strang points out that this is an instance of a general fact: the eigenvalues of $AB$ are the same as those of $BA$.

> **Theorem 16.3 (AB and BA share their nonzero eigenvalues)**
>
> If $A$ is $m$ by $n$ and $B$ is $n$ by $m$, then every nonzero eigenvalue of $AB$ is an eigenvalue of $BA$, and vice versa.

**Proof.** Let $AB\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \ne \mathbf{0}$ and $\lambda \ne 0$. Multiply on the left by $B$: $BA(B\mathbf{x}) = \lambda(B\mathbf{x})$. The vector $B\mathbf{x}$ is not zero, because if it were then $\lambda\mathbf{x} = A(B\mathbf{x}) = \mathbf{0}$, impossible when $\lambda \ne 0$ and $\mathbf{x} \ne \mathbf{0}$. So $B\mathbf{x}$ is an eigenvector of $BA$ with the same eigenvalue $\lambda$. Exchanging the roles of $A$ and $B$ gives the converse. ∎

(When $A$ and $B$ are both square the statement holds for the eigenvalue zero as well, since $\det AB = \det BA$; for rectangular matrices the zero eigenvalues can differ in number, as $A^{\mathsf T}A$ and $AA^{\mathsf T}$ show.) Taking $B = A^{\mathsf T}$, the proof says more: if $\mathbf{v}$ is an eigenvector of $A^{\mathsf T}A$ with $\lambda = \sigma^2 > 0$, then $A\mathbf{v}$ is an eigenvector of $AA^{\mathsf T}$ with the same eigenvalue. That is exactly the vector $\sigma\mathbf{u}$ of Step 2.

## 16.4 Finding U, and the sign trap

### Strang's puzzle at the blackboard

The two calculations above suggest a symmetric recipe: get $V$ from the eigenvectors of $A^{\mathsf T}A$, get $U$ from the eigenvectors of $AA^{\mathsf T}$, take square roots for $\Sigma$, and multiply. Lecture 29 tries exactly this on the matrix $\begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}$, and it goes wrong in an instructive way.

The lecture computes $A^{\mathsf T}A = \begin{bmatrix} 25 & 7\\ 7 & 25\end{bmatrix}$, with eigenvectors $(1, 1)$ and $(1, -1)$ (normalized by $\sqrt2$) and eigenvalues 32 and 18. So $\sigma_1 = \sqrt{32}$ and $\sigma_2 = \sqrt{18}$. Then it computes $AA^{\mathsf T} = \begin{bmatrix} 32 & 0\\ 0 & 18\end{bmatrix}$, which happens to be diagonal, so its unit eigenvectors are $(1, 0)$ and $(0, 1)$ and $U = I$ looks like the natural choice. Multiplying out $U\Sigma V^{\mathsf T}$ then gives

$$
I\begin{bmatrix} \sqrt{32} & 0\\ 0 & \sqrt{18}\end{bmatrix}\frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}
= \begin{bmatrix} 4 & 4\\ 3 & -3\end{bmatrix},
$$

because $\sqrt{32}/\sqrt2 = \sqrt{16} = 4$ and $\sqrt{18}/\sqrt2 = \sqrt9 = 3$. The second row should be $(-3, 3)$, and it came out $(3, -3)$. Strang stops and asks why he is getting minus three, three on the board and three, minus three from the product. He leaves the puzzle for the next class ("a very important reason to come back on Wednesday").

### The resolution: choose U to match V

Nothing in the calculation was numerically wrong. The trouble is that an eigenvector is only determined up to a factor: if $\mathbf{u}$ is a unit eigenvector of $AA^{\mathsf T}$, so is $-\mathbf{u}$. Computing the eigenvectors of $A^{\mathsf T}A$ and of $AA^{\mathsf T}$ *separately* makes two independent choices of sign for each pair, and the SVD needs them coordinated so that $A\mathbf{v}_i = +\sigma_i\mathbf{u}_i$. In the lecture example,

$$
A\mathbf{v}_2 = \begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}\frac{1}{\sqrt2}\begin{bmatrix} 1\\ -1\end{bmatrix} = \frac{1}{\sqrt2}\begin{bmatrix} 0\\ -6\end{bmatrix} = 3\sqrt2\begin{bmatrix} 0\\ -1\end{bmatrix},
$$

so with this $\mathbf{v}_2$ the matching unit vector is $\mathbf{u}_2 = (0, -1)$, not $(0, 1)$. With $U = \begin{bmatrix} 1 & 0\\ 0 & -1\end{bmatrix}$ the product is correct; equivalently one could keep $\mathbf{u}_2 = (0, 1)$ and flip $\mathbf{v}_2$ to $(-1, 1)/\sqrt2$. Either repair works. What does not work is two unrelated choices.

The safe recipe is the one in the proof of Theorem 16.2: find the $\mathbf{v}$'s, then *compute* $\mathbf{u}_i = A\mathbf{v}_i/\sigma_i$ instead of choosing it. Then the signs match automatically. The eigenvectors of $AA^{\mathsf T}$ are still useful as a check, and for the left nullspace vectors $\mathbf{u}_{r+1}, \ldots, \mathbf{u}_m$, which $A\mathbf{v}/\sigma$ cannot produce.

> **Warning: signs and repeated singular values**
>
> Singular vectors are not unique. Each pair $(\mathbf{v}_i, \mathbf{u}_i)$ can be replaced by $(-\mathbf{v}_i, -\mathbf{u}_i)$, and when a singular value is repeated, any orthonormal basis of its eigenspace in $A^{\mathsf T}A$ can serve as the $\mathbf{v}$'s (with the $\mathbf{u}$'s computed to match). The singular values themselves are unique. Two people can compute different, equally correct, SVDs of the same matrix; compare them by multiplying out $U\Sigma V^{\mathsf T}$, not by comparing $U$'s.

### Going the other way

Sometimes the smaller matrix is $AA^{\mathsf T}$, for example when $A$ is 2 by 3. Then it is easier to start from the $\mathbf{u}$'s. Transposing $A = U\Sigma V^{\mathsf T}$ gives $A^{\mathsf T} = V\Sigma^{\mathsf T}U^{\mathsf T}$, so $A^{\mathsf T}U = V\Sigma^{\mathsf T}$, whose $i$th column reads

$$
A^{\mathsf T}\mathbf{u}_i = \sigma_i\mathbf{v}_i, \qquad\text{so}\qquad \mathbf{v}_i = \frac{A^{\mathsf T}\mathbf{u}_i}{\sigma_i} \quad (i \le r).
$$

The SVD is perfectly symmetric between $A$ and $A^{\mathsf T}$: $A$ carries $\mathbf{v}_i$ to $\sigma_i\mathbf{u}_i$ and $A^{\mathsf T}$ carries $\mathbf{u}_i$ back to $\sigma_i\mathbf{v}_i$. In particular $A$ and $A^{\mathsf T}$ have the same singular values.

> **The recipe (for hand computation)**
>
> 1. Compute the smaller of $A^{\mathsf T}A$ and $AA^{\mathsf T}$; say $A^{\mathsf T}A$.
> 2. Find its eigenvalues $\lambda_1 \ge \cdots \ge \lambda_n \ge 0$ and orthonormal eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$.
> 3. Set $\sigma_i = \sqrt{\lambda_i}$ for the $r$ positive eigenvalues.
> 4. Compute $\mathbf{u}_i = A\mathbf{v}_i/\sigma_i$ for $i \le r$.
> 5. Complete $\mathbf{u}_1, \ldots, \mathbf{u}_r$ with an orthonormal basis of $N(A^{\mathsf T})$.
> 6. Check: $A = U\Sigma V^{\mathsf T}$, and $\sigma_1\cdots\sigma_n = |\det A|$ when $A$ is square.

(Beyond the course: numerical libraries do *not* form $A^{\mathsf T}A$, because squaring the matrix squares the ratio $\sigma_1/\sigma_r$ and loses accuracy in the small singular values. They reduce $A$ by orthogonal transformations instead. For hand computation with exact numbers the $A^{\mathsf T}A$ route is the right one, and it is the one Strang says "you should know and be able to do".)

### Symmetric matrices that are not positive definite

The positive definite case was easy: $U = V = Q$. What if $A$ is symmetric but has a negative eigenvalue? Then $A^{\mathsf T}A = A^2 = Q\Lambda^2Q^{\mathsf T}$, so the $\mathbf{v}$'s are still the eigenvectors $\mathbf{q}_i$, and $\sigma_i = \sqrt{\lambda_i^2} = |\lambda_i|$. But $\mathbf{u}_i = A\mathbf{q}_i/|\lambda_i| = (\lambda_i/|\lambda_i|)\mathbf{q}_i$, which is $-\mathbf{q}_i$ whenever $\lambda_i < 0$. The sign of the eigenvalue moves into $U$.

> **Worked example 16.1: a symmetric matrix with a negative eigenvalue**
>
> Let $A = \begin{bmatrix} 1 & 2\\ 2 & -2\end{bmatrix}$. Its trace is $-1$ and its determinant is $-2 - 4 = -6$, so its eigenvalues solve $\lambda^2 + \lambda - 6 = 0$: $\lambda = 2$ and $\lambda = -3$. For $\lambda = 2$: $(A - 2I)\mathbf{x} = \mathbf{0}$ reads $-x_1 + 2x_2 = 0$, so $\mathbf{q} = (2, 1)/\sqrt5$. For $\lambda = -3$: $4x_1 + 2x_2 = 0$, so $\mathbf{q} = (1, -2)/\sqrt5$.
>
> Singular values: $|{-3}| = 3$ and $|2| = 2$, so $\sigma_1 = 3$ goes with $\mathbf{v}_1 = (1, -2)/\sqrt5$ and $\sigma_2 = 2$ with $\mathbf{v}_2 = (2, 1)/\sqrt5$.
>
> Left singular vectors: $A\mathbf{v}_1 = \frac{1}{\sqrt5}(1 - 4,\ 2 + 4) = \frac{1}{\sqrt5}(-3, 6)$, so $\mathbf{u}_1 = \frac{1}{\sqrt5}(-1, 2) = -\mathbf{v}_1$. And $A\mathbf{v}_2 = \frac{1}{\sqrt5}(2 + 2,\ 4 - 2) = \frac{1}{\sqrt5}(4, 2)$, so $\mathbf{u}_2 = \mathbf{v}_2$.
>
> Check: $U\Sigma V^{\mathsf T} = \frac15\begin{bmatrix} -1 & 2\\ 2 & 1\end{bmatrix}\begin{bmatrix} 3 & 0\\ 0 & 2\end{bmatrix}\begin{bmatrix} 1 & -2\\ 2 & 1\end{bmatrix}$. The first two factors give $\frac15\begin{bmatrix} -3 & 4\\ 6 & 2\end{bmatrix}$, and then $\frac15\begin{bmatrix} -3 & 4\\ 6 & 2\end{bmatrix}\begin{bmatrix} 1 & -2\\ 2 & 1\end{bmatrix} = \frac15\begin{bmatrix} 5 & 10\\ 10 & -10\end{bmatrix} = A$. Also $\sigma_1\sigma_2 = 6 = |\det A|$.
>
> Notice that $\mathbf{u}_1 = -\mathbf{v}_1$ is not a mistake: $A$ really does reverse that direction, and the singular value records only the stretch, 3.

## 16.5 A complete example: an invertible 2 by 2 matrix

Lecture 29 calls the 2 by 2 invertible case the part of the SVD that "you should know and be able to do". Here is the full computation for the matrix of Section 16.2, every step shown.

> **Worked example 16.2: the SVD of A = [6 2; −7 6]**
>
> Let $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$. It is invertible ($\det A = 36 + 14 = 50$), so $r = 2$ and both singular values are positive.
>
> *Step 1: $A^{\mathsf T}A$.* $A^{\mathsf T}A = \begin{bmatrix} 6 & -7\\ 2 & 6\end{bmatrix}\begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix} = \begin{bmatrix} 36 + 49 & 12 - 42\\ 12 - 42 & 4 + 36\end{bmatrix} = \begin{bmatrix} 85 & -30\\ -30 & 40\end{bmatrix}$. It is symmetric, as it must be. (The diagonal entries are the squared lengths of the columns of $A$, $85 = 6^2 + 7^2$ and $40 = 2^2 + 6^2$; the off-diagonal entry is the dot product of the columns, the $-30$ of Section 16.2.)
>
> *Step 2: eigenvalues.* The trace is $125$ and the determinant is $85\cdot 40 - 30^2 = 3400 - 900 = 2500$, so $\lambda^2 - 125\lambda + 2500 = 0$, which factors as $(\lambda - 100)(\lambda - 25) = 0$. So $\lambda_1 = 100$, $\lambda_2 = 25$, and $\sigma_1 = 10$, $\sigma_2 = 5$. Check: $\sigma_1\sigma_2 = 50 = |\det A|$, as it must be (Section 16.6 explains why).
>
> *Step 3: eigenvectors.* For $\lambda = 100$: $A^{\mathsf T}A - 100I = \begin{bmatrix} -15 & -30\\ -30 & -60\end{bmatrix}$, whose rows both say $x_1 + 2x_2 = 0$; take $(2, -1)$ and normalize: $\mathbf{v}_1 = \frac{1}{\sqrt5}(2, -1)$. For $\lambda = 25$: $A^{\mathsf T}A - 25I = \begin{bmatrix} 60 & -30\\ -30 & 15\end{bmatrix}$, rows saying $2x_1 - x_2 = 0$; take $\mathbf{v}_2 = \frac{1}{\sqrt5}(1, 2)$. Check orthogonality: $2\cdot 1 + (-1)\cdot 2 = 0$.
>
> *Step 4: the $\mathbf{u}$'s from $A\mathbf{v}/\sigma$.* $A\mathbf{v}_1 = \frac{1}{\sqrt5}(12 - 2,\ -14 - 6) = \frac{1}{\sqrt5}(10, -20)$, so $\mathbf{u}_1 = \frac{1}{10}A\mathbf{v}_1 = \frac{1}{\sqrt5}(1, -2)$. $A\mathbf{v}_2 = \frac{1}{\sqrt5}(6 + 4,\ -7 + 12) = \frac{1}{\sqrt5}(10, 5)$, so $\mathbf{u}_2 = \frac15A\mathbf{v}_2 = \frac{1}{\sqrt5}(2, 1)$. These are unit vectors, and $\mathbf{u}_1\cdot\mathbf{u}_2 = 2 - 2 = 0$: the perpendicular inputs $\mathbf{v}_1, \mathbf{v}_2$ really do produce perpendicular outputs.
>
> *Step 5: assemble and check.*
>
> $A = U\Sigma V^{\mathsf T} = \frac{1}{\sqrt5}\begin{bmatrix} 1 & 2\\ -2 & 1\end{bmatrix}\begin{bmatrix} 10 & 0\\ 0 & 5\end{bmatrix}\frac{1}{\sqrt5}\begin{bmatrix} 2 & -1\\ 1 & 2\end{bmatrix}.$
>
> Multiply the first two factors: $U\Sigma = \frac{1}{\sqrt5}\begin{bmatrix} 10 & 10\\ -20 & 5\end{bmatrix}$. Then $U\Sigma V^{\mathsf T} = \frac15\begin{bmatrix} 10\cdot 2 + 10\cdot 1 & 10\cdot(-1) + 10\cdot 2\\ -20\cdot 2 + 5\cdot 1 & -20\cdot(-1) + 5\cdot 2\end{bmatrix} = \frac15\begin{bmatrix} 30 & 10\\ -35 & 30\end{bmatrix} = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$.
>
> *Cross-check with $AA^{\mathsf T}$.* $AA^{\mathsf T} = \begin{bmatrix} 40 & -30\\ -30 & 85\end{bmatrix}$ (dot products of the *rows*). Then $AA^{\mathsf T}(1, -2) = (40 + 60,\ -30 - 170) = (100, -200) = 100(1, -2)$ and $AA^{\mathsf T}(2, 1) = (80 - 30,\ -60 + 85) = (50, 25) = 25(2, 1)$. Same eigenvalues 100 and 25, as Theorem 16.3 promised, and eigenvectors along $\mathbf{u}_1$ and $\mathbf{u}_2$.

Two features of this example deserve a comment. First, $A$ itself has *no real eigenvectors*. Its characteristic polynomial is $\lambda^2 - 12\lambda + 50$, whose roots are $6 \pm i\sqrt{14}$. Diagonalization over the real numbers is impossible, yet the SVD is entirely real, with whole-number singular values. Second, the singular values are not the absolute values of the eigenvalues: $|6 \pm i\sqrt{14}| = \sqrt{36 + 14} = \sqrt{50} \approx 7.07$, which lies strictly between $\sigma_2 = 5$ and $\sigma_1 = 10$. Section 16.6 proves that every eigenvalue must lie in that range. Eigenvalues describe what happens when $A$ is applied over and over (Chapter 11); singular values describe what happens in a single application.

## 16.6 Geometry: rotate, stretch, rotate

### The unit circle becomes an ellipse

Read $A\mathbf{x} = U(\Sigma(V^{\mathsf T}\mathbf{x}))$ from right to left, as three steps applied to $\mathbf{x}$.

1. $V^{\mathsf T}$ is orthogonal, so it preserves lengths: $\lVert V^{\mathsf T}\mathbf{x}\rVert = \lVert\mathbf{x}\rVert$ (Chapter 9). It turns the plane rigidly. It carries $\mathbf{v}_1$ to $\mathbf{e}_1$ and $\mathbf{v}_2$ to $\mathbf{e}_2$, because $V^{\mathsf T}\mathbf{v}_i$ is the column of dot products $\mathbf{v}_j^{\mathsf T}\mathbf{v}_i$, which is $\mathbf{e}_i$. The unit circle goes to itself.
2. $\Sigma$ multiplies the first coordinate by $\sigma_1$ and the second by $\sigma_2$. The unit circle becomes an ellipse whose axes lie along the coordinate axes, with semi-axis lengths $\sigma_1$ and $\sigma_2$.
3. $U$ turns the plane rigidly again, carrying $\mathbf{e}_1$ to $\mathbf{u}_1$ and $\mathbf{e}_2$ to $\mathbf{u}_2$. The ellipse keeps its shape and swings round so that its axes point along $\mathbf{u}_1$ and $\mathbf{u}_2$.

So the image of the unit circle under an invertible 2 by 2 matrix is an ellipse with semi-axes $\sigma_1\mathbf{u}_1$ and $\sigma_2\mathbf{u}_2$. Here is a direct proof that avoids the three-step story. Any unit vector can be written $\mathbf{x} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ with $c_1^2 + c_2^2 = 1$, because $\mathbf{v}_1, \mathbf{v}_2$ is an orthonormal basis (the coordinates are $c_i = \mathbf{v}_i^{\mathsf T}\mathbf{x}$ and the lengths add like Pythagoras). Then

$$
A\mathbf{x} = c_1A\mathbf{v}_1 + c_2A\mathbf{v}_2 = (\sigma_1c_1)\mathbf{u}_1 + (\sigma_2c_2)\mathbf{u}_2 .
$$

In the coordinate system with axes along $\mathbf{u}_1$ and $\mathbf{u}_2$, the point $A\mathbf{x}$ has coordinates $y_1 = \sigma_1c_1$ and $y_2 = \sigma_2c_2$, and

$$
\frac{y_1^2}{\sigma_1^2} + \frac{y_2^2}{\sigma_2^2} = c_1^2 + c_2^2 = 1 ,
$$

the equation of an ellipse with semi-axes $\sigma_1$ and $\sigma_2$. Conversely every point $(y_1, y_2)$ of that ellipse arises, from $c_i = y_i/\sigma_i$ (legal because $\sigma_i > 0$), so the image is the whole ellipse and not just part of it. The same argument in $n$ dimensions shows that an invertible $n$ by $n$ matrix carries the unit sphere to an *ellipsoid* whose principal semi-axes are $\sigma_1\mathbf{u}_1, \ldots, \sigma_n\mathbf{u}_n$. The figure shows the three steps for our example.

<!-- visual:f16-2 -->

The four panels show the same set of points: the unit circle with the two singular input directions $\mathbf{v}_1$, $\mathbf{v}_2$ marked, and a small asymmetric marker (a short tick at the point $\mathbf{x} = (1, 0)$) so you can follow individual points. In the second panel the circle has only turned, and $\mathbf{v}_1, \mathbf{v}_2$ now lie on the axes. In the third it has been stretched by 10 horizontally and 5 vertically. In the last it has turned again, and the axes of the ellipse lie along $\mathbf{u}_1$ and $\mathbf{u}_2$. Notice that the ellipse in the last panel is exactly the set of all $A\mathbf{x}$; nowhere did we need the eigenvalues of $A$.

> **Worked example 16.3: the rotations inside A = [6 2; −7 6]**
>
> From Worked example 16.2, $V = \frac{1}{\sqrt5}\begin{bmatrix} 2 & 1\\ -1 & 2\end{bmatrix}$ and $U = \frac{1}{\sqrt5}\begin{bmatrix} 1 & 2\\ -2 & 1\end{bmatrix}$. A rotation by angle $\theta$ has matrix $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$.
>
> $V$ has $\cos\theta = 2/\sqrt5$ and $\sin\theta = -1/\sqrt5$, so $V = R_\alpha$ with $\alpha = -\arctan\frac12 \approx -26.57^\circ$, and $V^{\mathsf T} = R_{-\alpha}$ is a rotation by about $+26.57^\circ$. It turns $\mathbf{v}_1 = (2, -1)/\sqrt5$, which points $26.57^\circ$ below the positive $x$-axis, up onto the axis.
>
> $U$ has $\cos\beta = 1/\sqrt5$ and $\sin\beta = -2/\sqrt5$, so $U = R_\beta$ with $\beta = -\arctan 2 \approx -63.43^\circ$.
>
> Therefore $A = R_\beta\,\mathrm{diag}(10, 5)\,R_{-\alpha}$: rotate by $+26.57^\circ$, stretch by 10 along the $x$-axis and 5 along the $y$-axis, rotate by $-63.43^\circ$. The image of the unit circle is the ellipse with semi-axis vectors $10\mathbf{u}_1 = (2\sqrt5, -4\sqrt5) \approx (4.47, -8.94)$ and $5\mathbf{u}_2 = (2\sqrt5, \sqrt5) \approx (4.47, 2.24)$. Its area is $\pi\sigma_1\sigma_2 = 50\pi \approx 157.08$, which is $|\det A|$ times the area $\pi$ of the unit circle.
>
> Sanity check on one point: $\mathbf{x} = \mathbf{e}_1$ goes to $A\mathbf{e}_1 = (6, -7)$. Its coordinates along $\mathbf{u}_1, \mathbf{u}_2$ are $y_1 = (6 + 14)/\sqrt5 = 20/\sqrt5$ and $y_2 = (12 - 7)/\sqrt5 = 5/\sqrt5$, and $y_1^2/100 + y_2^2/25 = 80/100 + 5/25 = 0.8 + 0.2 = 1$. The point lies on the ellipse.

Both $U$ and $V$ in this example are pure rotations (determinant $+1$). That is not always possible: an orthogonal matrix has determinant $+1$ or $-1$, and $\det A = \det U\cdot\det\Sigma\cdot\det V^{\mathsf T} = \pm\sigma_1\sigma_2$. If $\det A < 0$, the matrix $A$ reverses orientation (it turns clockwise loops into counterclockwise ones), so one of $U$, $V$ must contain a reflection. That is the first place where "rotate, stretch, rotate" needs the word "reflect" added.

### The largest and smallest stretch

The ellipse makes a quantitative fact visible: the longest vector $A\mathbf{x}$ with $\lVert\mathbf{x}\rVert = 1$ is the long semi-axis, of length $\sigma_1$, and the shortest is the short semi-axis. Here is the general statement.

> **Theorem 16.4 (singular values bound the stretching)**
>
> Let $A$ be $m$ by $n$ with singular values $\sigma_1 \ge \cdots \ge \sigma_n \ge 0$ (padding with zeros if $r < n$). For every $\mathbf{x}$ in $\mathbf{R}^n$, if $m \ge n$,
>
> $\sigma_n\lVert\mathbf{x}\rVert \le \lVert A\mathbf{x}\rVert \le \sigma_1\lVert\mathbf{x}\rVert ,$
>
> and the upper bound holds for every shape. Equality on the right holds for $\mathbf{x} = \mathbf{v}_1$, on the left for $\mathbf{x} = \mathbf{v}_n$.

**Proof.** Write $\mathbf{x} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$; since the $\mathbf{v}$'s are orthonormal, $\lVert\mathbf{x}\rVert^2 = c_1^2 + \cdots + c_n^2$. Then $A\mathbf{x} = \sum c_i\sigma_i\mathbf{u}_i$ (with the terms $\sigma_i = 0$ for $i > r$ simply vanishing), and since the $\mathbf{u}$'s are orthonormal,

$$
\lVert A\mathbf{x}\rVert^2 = \sigma_1^2c_1^2 + \sigma_2^2c_2^2 + \cdots + \sigma_n^2c_n^2 .
$$

(When $m < n$ the $\mathbf{u}$'s for $i > m$ do not exist, but those terms have $\sigma_i = 0$ anyway.) Each $\sigma_i^2$ is at most $\sigma_1^2$, so the sum is at most $\sigma_1^2(c_1^2 + \cdots + c_n^2) = \sigma_1^2\lVert\mathbf{x}\rVert^2$. When $m \ge n$ every $\sigma_i^2$ is at least $\sigma_n^2$, giving the lower bound. Taking square roots preserves the inequalities because both sides are nonnegative. For $\mathbf{x} = \mathbf{v}_1$ only $c_1 = 1$ is nonzero, and $\lVert A\mathbf{v}_1\rVert = \sigma_1$; similarly for $\mathbf{v}_n$. ∎

The number $\sigma_1 = \max_{\mathbf{x} \ne \mathbf{0}}\lVert A\mathbf{x}\rVert/\lVert\mathbf{x}\rVert$ is called the **norm** of $A$, written $\lVert A\rVert$ (more precisely the 2-norm or spectral norm). It is the largest factor by which $A$ can stretch any vector.

Three consequences are worth having on the record. For our example, $\lVert A\mathbf{e}_1\rVert = \lVert(6, -7)\rVert = \sqrt{85} \approx 9.22$ and $\lVert A\mathbf{e}_2\rVert = \lVert(2, 6)\rVert = \sqrt{40} \approx 6.32$; both lie between 5 and 10, as the theorem demands.

- **Eigenvalues are trapped.** If $A$ is square and $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \ne \mathbf{0}$ (real or complex), then $\lVert A\mathbf{x}\rVert = |\lambda|\lVert\mathbf{x}\rVert$, so $\sigma_n \le |\lambda| \le \sigma_1$. (For complex $\mathbf{x}$ the same proof works with complex lengths; Chapter 14.) In Worked example 16.2, $5 \le \sqrt{50} \le 10$.
- **The determinant is the product of the singular values, up to sign.** For square $A$, $|\det A| = |\det U|\,|\det\Sigma|\,|\det V^{\mathsf T}| = 1\cdot\sigma_1\cdots\sigma_n\cdot 1$. Geometrically, the volume of the ellipsoid is $\sigma_1\cdots\sigma_n$ times the volume of the unit ball (Chapter 10 identified $|\det A|$ as the volume factor).
- **Invertibility.** A square $A$ is invertible exactly when $\sigma_n > 0$, and then $\lVert A^{-1}\rVert = 1/\sigma_n$: the direction that $A$ shrinks most is the one $A^{-1}$ stretches most. The ratio $\sigma_1/\sigma_n$, the *condition number*, measures how much relative errors in $\mathbf{b}$ can be amplified in solving $A\mathbf{x} = \mathbf{b}$ (beyond the course; for our example it is $10/5 = 2$, very mild).

### Experiment with the ellipse

The interactive below lets you change the four entries of a 2 by 2 matrix and watch the singular vectors and singular values respond. It starts at the matrix of Worked example 16.2.

<!-- visual:i16-1 -->

Things to try. Drag the probe vector $\mathbf{x}$ round the circle and watch the readout $\lVert A\mathbf{x}\rVert$: it peaks at 10 exactly when $\mathbf{x} = \pm\mathbf{v}_1$ and bottoms out at 5 at $\pm\mathbf{v}_2$. Load the lecture's matrix $\begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}$ and confirm $\sigma_1 = \sqrt{32} \approx 5.657$ and $\sigma_2 = \sqrt{18} \approx 4.243$, with $\mathbf{u}_2$ pointing *down*, the sign Strang was missing. Set $A$ to a rotation matrix: the ellipse is the circle itself, $\sigma_1 = \sigma_2 = 1$, and the singular vectors are no longer determined (the display says so). Finally, make the second row a multiple of the first and watch the ellipse flatten into a line segment: one singular value has become zero. That last experiment is the subject of the next section.

> **Where the picture breaks**
>
> "Rotate, stretch, rotate" is exact for invertible square matrices with $\det A > 0$. It needs three amendments in general. (1) Either orthogonal factor may include a reflection, and must when $\det A < 0$. (2) A zero singular value squashes a whole direction to nothing, so the ellipse degenerates into a segment (or, in higher dimensions, a flat ellipse of lower dimension). (3) When $A$ is $m$ by $n$ with $m \ne n$, the first rotation acts in $\mathbf{R}^n$, the second in $\mathbf{R}^m$, and $\Sigma$ in between changes the dimension: it drops coordinates when $m < n$ and adds zero coordinates when $m > n$.

## 16.7 Singular matrices: a rank-one example

Lecture 29's second example is singular: the rank-one matrix $\begin{bmatrix} 4 & 3\\ 8 & 6\end{bmatrix}$, which has a nullspace and a one-dimensional row space and column space. Strang observes that for such a matrix "choosing these orthogonal bases ... is, like, no problem", because each of the four subspaces is a line, and a line has only two unit vectors. The lecture finds $\mathbf{v}_1 = (0.8, 0.6)$, $\mathbf{u}_1 = (1, 2)/\sqrt5$, $A^{\mathsf T}A = \begin{bmatrix} 80 & 60\\ 60 & 45\end{bmatrix}$ with eigenvalues 125 and 0, and so $\sigma_1 = \sqrt{125}$. Here is the same reasoning on a fresh matrix.

> **Worked example 16.4: a rank-one matrix**
>
> Let $A = \begin{bmatrix} 2 & 2\\ 1 & 1\end{bmatrix}$. Row 1 is twice row 2, so the rank is 1.
>
> *The four subspaces, all lines.* Both rows are multiples of $(1, 1)$, so the row space is the line through $(1, 1)$, and the nullspace is the perpendicular line through $(1, -1)$ (check: $A(1, -1) = (0, 0)$). Both columns equal $(2, 1)$, so the column space is the line through $(2, 1)$, and the left nullspace is the perpendicular line through $(1, -2)$ (check: $A^{\mathsf T}(1, -2) = (2 - 2,\ 2 - 2) = (0, 0)$).
>
> *Unit vectors.* $\mathbf{v}_1 = \frac{1}{\sqrt2}(1, 1)$, $\mathbf{v}_2 = \frac{1}{\sqrt2}(1, -1)$, $\mathbf{u}_1 = \frac{1}{\sqrt5}(2, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt5}(1, -2)$.
>
> *The singular value.* $A^{\mathsf T}A = \begin{bmatrix} 5 & 5\\ 5 & 5\end{bmatrix}$ has trace 10 and determinant 0, so its eigenvalues are 10 and 0, and $\sigma_1 = \sqrt{10}$. Directly: $A\mathbf{v}_1 = \frac{1}{\sqrt2}(4, 2)$, which has length $\sqrt{20}/\sqrt2 = \sqrt{10}$ and direction $(2, 1)$. So $A\mathbf{v}_1 = \sqrt{10}\,\mathbf{u}_1$, with the $+$ sign, as required. And $A\mathbf{v}_2 = \mathbf{0} = 0\cdot\mathbf{u}_2$.
>
> *Assemble.*
>
> $\begin{bmatrix} 2 & 2\\ 1 & 1\end{bmatrix} = \frac{1}{\sqrt5}\begin{bmatrix} 2 & 1\\ 1 & -2\end{bmatrix}\begin{bmatrix} \sqrt{10} & 0\\ 0 & 0\end{bmatrix}\frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}.$
>
> Multiplying: the zero in $\Sigma$ wipes out the second column of $U$ and the second row of $V^{\mathsf T}$, leaving $\frac{\sqrt{10}}{\sqrt5\sqrt2}\begin{bmatrix} 2\\ 1\end{bmatrix}\begin{bmatrix} 1 & 1\end{bmatrix} = 1\cdot\begin{bmatrix} 2 & 2\\ 1 & 1\end{bmatrix}$, since $\sqrt5\sqrt2 = \sqrt{10}$.

Two remarks. First, the vectors $\mathbf{u}_2$ and $\mathbf{v}_2$ were "multiplied by this zero", as Strang puts it, so their signs are free: flipping $\mathbf{u}_2$ alone changes nothing in the product. (Here $\det U = (-4 - 1)/5 = -1$, a reflection; flipping $\mathbf{u}_2$ to $(-1, 2)/\sqrt5$ would make it a rotation.) Only the pairs with $\sigma > 0$ have to be coordinated. Second, a rank-one matrix is a column times a row, $A = \mathbf{x}\mathbf{y}^{\mathsf T}$ (Chapter 6), and its SVD can be read off at once: $\mathbf{u}_1 = \mathbf{x}/\lVert\mathbf{x}\rVert$, $\mathbf{v}_1 = \mathbf{y}/\lVert\mathbf{y}\rVert$ and $\sigma_1 = \lVert\mathbf{x}\rVert\,\lVert\mathbf{y}\rVert$. For $A = (2, 1)(1, 1)^{\mathsf T}$ that gives $\sigma_1 = \sqrt5\sqrt2 = \sqrt{10}$ again, and for the lecture's $(1, 2)(4, 3)^{\mathsf T}$ it gives $\sqrt5\cdot 5 = \sqrt{125}$.

What does a singular matrix do to the unit circle? A unit vector $\mathbf{x} = (\cos t, \sin t)$ goes to $A\mathbf{x} = (\cos t + \sin t)(2, 1)$. The factor $\cos t + \sin t$ ranges over $[-\sqrt2, \sqrt2]$, so the whole circle is squashed onto the segment from $-\sqrt2(2, 1)$ to $\sqrt2(2, 1)$, whose half-length is $\sqrt2\cdot\sqrt5 = \sqrt{10} = \sigma_1$. The ellipse has collapsed: its long semi-axis is $\sigma_1\mathbf{u}_1$ and its short semi-axis $0\cdot\mathbf{u}_2$ has vanished.

<!-- visual:f16-3 -->

In the figure, follow the two marked inputs. The point $\mathbf{v}_1$ in the row space lands at the end of the segment, $\sqrt{10}\,\mathbf{u}_1$. The point $\mathbf{v}_2$ in the nullspace lands at the origin. Every other point on the circle has a row-space part and a nullspace part; the nullspace part is destroyed, and only the row-space part, the component $\mathbf{v}_1^{\mathsf T}\mathbf{x} = (\cos t + \sin t)/\sqrt2$ along $\mathbf{v}_1$, survives to be stretched by $\sqrt{10}$ and laid along $\mathbf{u}_1$. The left-nullspace direction $\mathbf{u}_2$ is never reached.

## 16.8 Rectangular matrices and the four subspaces

### A wide example

For a rectangular matrix the recipe is unchanged, but it pays to start from the *smaller* of the two symmetric matrices. A 2 by 3 matrix has a 2 by 2 matrix $AA^{\mathsf T}$ and a 3 by 3 matrix $A^{\mathsf T}A$; the 2 by 2 one has a quadratic characteristic polynomial, the 3 by 3 one a cubic.

> **Worked example 16.5: the SVD of a 2 by 3 matrix**
>
> Let $A = \begin{bmatrix} 1 & 1 & 0\\ 0 & 1 & 1\end{bmatrix}$ (each output adds two neighbouring inputs). Here $m = 2$, $n = 3$, and the two rows are independent, so $r = 2$.
>
> *Step 1: $AA^{\mathsf T}$.* $AA^{\mathsf T} = \begin{bmatrix} 1 + 1 & 1\\ 1 & 1 + 1\end{bmatrix} = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, with eigenvalues 3 and 1 (trace 4, determinant 3) and unit eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt2}(1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt2}(1, -1)$. So $\sigma_1 = \sqrt3$ and $\sigma_2 = 1$.
>
> *Step 2: the $\mathbf{v}$'s from $A^{\mathsf T}\mathbf{u}/\sigma$.* $A^{\mathsf T}\mathbf{u}_1 = \frac{1}{\sqrt2}(1, 2, 1)$, so $\mathbf{v}_1 = \frac{1}{\sqrt3}\cdot\frac{1}{\sqrt2}(1, 2, 1) = \frac{1}{\sqrt6}(1, 2, 1)$. $A^{\mathsf T}\mathbf{u}_2 = \frac{1}{\sqrt2}(1, 0, -1)$, so $\mathbf{v}_2 = \frac{1}{\sqrt2}(1, 0, -1)$. Both are unit vectors and $\mathbf{v}_1\cdot\mathbf{v}_2 = (1 + 0 - 1)/\sqrt{12} = 0$.
>
> *Step 3: the nullspace.* $A\mathbf{x} = \mathbf{0}$ means $x_1 + x_2 = 0$ and $x_2 + x_3 = 0$, so $\mathbf{x}$ is a multiple of $(1, -1, 1)$, and $\mathbf{v}_3 = \frac{1}{\sqrt3}(1, -1, 1)$. It is perpendicular to $\mathbf{v}_1$ ($1 - 2 + 1 = 0$) and to $\mathbf{v}_2$ ($1 + 0 - 1 = 0$), as Chapter 8 guarantees.
>
> *Step 4: assemble.* $\Sigma$ is 2 by 3:
>
> $A = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}\begin{bmatrix} \sqrt3 & 0 & 0\\ 0 & 1 & 0\end{bmatrix}\begin{bmatrix} 1/\sqrt6 & 2/\sqrt6 & 1/\sqrt6\\ 1/\sqrt2 & 0 & -1/\sqrt2\\ 1/\sqrt3 & -1/\sqrt3 & 1/\sqrt3\end{bmatrix}.$
>
> *Check.* The third column of $\Sigma$ is zero, so $\mathbf{v}_3$ never contributes. Row 1 of the product is $\frac{1}{\sqrt2}(\sqrt3\,\mathbf{v}_1^{\mathsf T} + \mathbf{v}_2^{\mathsf T})$. Since $\sqrt3\,\mathbf{v}_1 = \frac{1}{\sqrt2}(1, 2, 1)$, this is $\frac12\big((1, 2, 1) + (1, 0, -1)\big) = (1, 1, 0)$. Row 2 is $\frac{1}{\sqrt2}(\sqrt3\,\mathbf{v}_1^{\mathsf T} - \mathbf{v}_2^{\mathsf T}) = \frac12\big((1, 2, 1) - (1, 0, -1)\big) = (0, 1, 1)$. Both rows match.
>
> *Cross-check with $A^{\mathsf T}A$.* $A^{\mathsf T}A = \begin{bmatrix} 1 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 1\end{bmatrix}$, and $A^{\mathsf T}A(1, 2, 1) = (3, 6, 3)$, $A^{\mathsf T}A(1, 0, -1) = (1, 0, -1)$, $A^{\mathsf T}A(1, -1, 1) = (0, 0, 0)$: eigenvalues 3, 1, 0. The nonzero ones agree with $AA^{\mathsf T}$, and the 3 by 3 matrix has one extra zero.

Geometrically, $V^{\mathsf T}$ turns $\mathbf{R}^3$ so that $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ line up with the coordinate axes; $\Sigma$ stretches the first two axes by $\sqrt3$ and 1 and *throws away* the third coordinate, landing in $\mathbf{R}^2$; $U$ turns the plane. The unit sphere of $\mathbf{R}^3$ is carried onto the solid elliptical disc in $\mathbf{R}^2$ with semi-axes $\sqrt3\,\mathbf{u}_1$ and $\mathbf{u}_2$: points of the sphere with a nullspace component land inside the disc rather than on its edge.

### Bases for all four subspaces

Lecture 29 ends by stepping back: "now let's think what we're really doing. We're choosing the right basis for the four subspaces of linear algebra." The SVD delivers orthonormal bases for all four at once.

> **Theorem 16.5 (the SVD and the four fundamental subspaces)**
>
> Let $A = U\Sigma V^{\mathsf T}$ be an SVD of an $m$ by $n$ matrix of rank $r$. Then
>
> - $\mathbf{v}_1, \ldots, \mathbf{v}_r$ is an orthonormal basis for the row space $C(A^{\mathsf T})$, dimension $r$;
> - $\mathbf{v}_{r+1}, \ldots, \mathbf{v}_n$ is an orthonormal basis for the nullspace $N(A)$, dimension $n - r$;
> - $\mathbf{u}_1, \ldots, \mathbf{u}_r$ is an orthonormal basis for the column space $C(A)$, dimension $r$;
> - $\mathbf{u}_{r+1}, \ldots, \mathbf{u}_m$ is an orthonormal basis for the left nullspace $N(A^{\mathsf T})$, dimension $m - r$.
>
> In these bases $A$ is diagonal: $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ for $i \le r$ and $A\mathbf{v}_i = \mathbf{0}$ for $i > r$.

**Proof.** Orthonormal vectors are independent, so in each case it is enough to show that the vectors lie in the stated subspace and that their number equals its dimension (Chapter 6: $k$ independent vectors in a $k$-dimensional space form a basis). For $i \le r$, $\mathbf{u}_i = A(\mathbf{v}_i/\sigma_i)$ is in $C(A)$, and $\mathbf{v}_i = A^{\mathsf T}(\mathbf{u}_i/\sigma_i)$ is in $C(A^{\mathsf T})$; there are $r$ of each, and both spaces have dimension $r$. For $i > r$, $A\mathbf{v}_i = \sigma_i\mathbf{u}_i = \mathbf{0}$ (or, when $i > m$, column $i$ of $U\Sigma$ is zero), so $\mathbf{v}_i \in N(A)$, and there are $n - r$ of them. Finally, for $i > r$, $A^{\mathsf T}\mathbf{u}_i$ is column $i$ of $A^{\mathsf T}U = V\Sigma^{\mathsf T}$, which is zero because row $i$ of $\Sigma$ is zero; so $\mathbf{u}_i \in N(A^{\mathsf T})$, and there are $m - r$ of them. ∎

| Subspace | Lives in | Dimension | SVD basis |
|---|---|---|---|
| Row space $C(A^{\mathsf T})$ | $\mathbf{R}^n$ | $r$ | $\mathbf{v}_1, \ldots, \mathbf{v}_r$ |
| Nullspace $N(A)$ | $\mathbf{R}^n$ | $n - r$ | $\mathbf{v}_{r+1}, \ldots, \mathbf{v}_n$ |
| Column space $C(A)$ | $\mathbf{R}^m$ | $r$ | $\mathbf{u}_1, \ldots, \mathbf{u}_r$ |
| Left nullspace $N(A^{\mathsf T})$ | $\mathbf{R}^m$ | $m - r$ | $\mathbf{u}_{r+1}, \ldots, \mathbf{u}_m$ |

For Worked example 16.5 ($m = 2$, $n = 3$, $r = 2$): the row space is the plane in $\mathbf{R}^3$ spanned by $\mathbf{v}_1, \mathbf{v}_2$, which is the plane $x_1 - x_2 + x_3 = 0$ perpendicular to $\mathbf{v}_3$; the nullspace is the line through $(1, -1, 1)$; the column space is all of $\mathbf{R}^2$; the left nullspace is $\{\mathbf{0}\}$, with an empty basis, and indeed $m - r = 0$. For Worked example 16.4 every space was a line.

Strang stresses what is new here. Gram–Schmidt (Chapter 9) already gave orthonormal bases for these spaces. What Gram–Schmidt cannot do is make the bases *match*: an arbitrary orthonormal basis of the row space is carried by $A$ to vectors at arbitrary angles. The SVD bases are chosen so that "there's no coupling between Vs and no coupling between Us": each $\mathbf{v}_i$ goes to a multiple of its own partner $\mathbf{u}_i$, and the matrix of $A$ with respect to these bases is the diagonal $\Sigma$. Getting there needed eigenvalues (of $A^{\mathsf T}A$), not just orthogonalization. Chapter 17 takes up the general idea of the matrix of a linear map with respect to chosen input and output bases; the SVD is the choice that makes that matrix diagonal for *every* $A$.

The lecture closes with the dimension count. With $r$, $n - r$, $r$ and $m - r$ vectors, the four bases together use $n$ vectors from $\mathbf{R}^n$ and $m$ from $\mathbf{R}^m$: exactly the columns of the square matrices $V$ and $U$. The fundamental theorem of linear algebra (Chapters 6 and 8: dimensions, then orthogonality) has become a single factorization.

## 16.9 The SVD as a sum of rank-one matrices

### Columns times rows

Chapter 2 showed that a product $BC$ can be computed as a sum of (column $k$ of $B$) times (row $k$ of $C$). Apply that to $(U\Sigma)V^{\mathsf T}$. The columns of $U\Sigma$ are $\sigma_1\mathbf{u}_1, \ldots, \sigma_r\mathbf{u}_r$ followed by zero columns, and the rows of $V^{\mathsf T}$ are $\mathbf{v}_1^{\mathsf T}, \ldots, \mathbf{v}_n^{\mathsf T}$. Hence

$$
A = \sigma_1\mathbf{u}_1\mathbf{v}_1^{\mathsf T} + \sigma_2\mathbf{u}_2\mathbf{v}_2^{\mathsf T} + \cdots + \sigma_r\mathbf{u}_r\mathbf{v}_r^{\mathsf T} .
$$

Each term $\mathbf{u}_i\mathbf{v}_i^{\mathsf T}$ is an $m$ by $n$ matrix of rank one, and the pieces are arranged in order of importance by the $\sigma$'s. The vectors with $\sigma = 0$ have dropped out completely. Keeping only what survives gives the **reduced SVD**

$$
A = U_r\Sigma_rV_r^{\mathsf T}, \qquad U_r = \begin{bmatrix}\mathbf{u}_1 & \cdots & \mathbf{u}_r\end{bmatrix}\ (m \times r),\quad \Sigma_r = \mathrm{diag}(\sigma_1, \ldots, \sigma_r)\ (r \times r),\quad V_r = \begin{bmatrix}\mathbf{v}_1 & \cdots & \mathbf{v}_r\end{bmatrix}\ (n \times r).
$$

$U_r$ and $V_r$ have orthonormal columns but are not square (unless $r = m$ or $r = n$), so $U_r^{\mathsf T}U_r = I_r$ while $U_rU_r^{\mathsf T}$ is the projection onto the column space (Chapter 9). The reduced form is what computer programs usually return when asked for an "economy" SVD, and it contains all the information in $A$.

The sum also says how $A$ acts on a vector:

$$
A\mathbf{x} = \sum_{i=1}^{r}\sigma_i(\mathbf{v}_i^{\mathsf T}\mathbf{x})\,\mathbf{u}_i .
$$

Measure the component of $\mathbf{x}$ along each $\mathbf{v}_i$, multiply it by $\sigma_i$, and lay it along $\mathbf{u}_i$. Components along the nullspace are never measured at all.

> **Worked example 16.6: two rank-one layers**
>
> For $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$ (Worked example 16.2), $\mathbf{u}_1\mathbf{v}_1^{\mathsf T} = \frac15\begin{bmatrix} 1\\ -2\end{bmatrix}\begin{bmatrix} 2 & -1\end{bmatrix} = \frac15\begin{bmatrix} 2 & -1\\ -4 & 2\end{bmatrix}$ and $\mathbf{u}_2\mathbf{v}_2^{\mathsf T} = \frac15\begin{bmatrix} 2\\ 1\end{bmatrix}\begin{bmatrix} 1 & 2\end{bmatrix} = \frac15\begin{bmatrix} 2 & 4\\ 1 & 2\end{bmatrix}$. So
>
> $10\,\mathbf{u}_1\mathbf{v}_1^{\mathsf T} + 5\,\mathbf{u}_2\mathbf{v}_2^{\mathsf T} = \begin{bmatrix} 4 & -2\\ -8 & 4\end{bmatrix} + \begin{bmatrix} 2 & 4\\ 1 & 2\end{bmatrix} = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix} = A .$
>
> Each layer is a rank-one matrix (every row of the first is a multiple of $(2, -1)$; every row of the second a multiple of $(1, 2)$). Test the action formula on $\mathbf{x} = (1, 1)$: $\mathbf{v}_1^{\mathsf T}\mathbf{x} = 1/\sqrt5$ and $\mathbf{v}_2^{\mathsf T}\mathbf{x} = 3/\sqrt5$, so $A\mathbf{x} = 10\cdot\frac{1}{\sqrt5}\mathbf{u}_1 + 5\cdot\frac{3}{\sqrt5}\mathbf{u}_2 = 2(1, -2) + 3(2, 1) = (8, -1)$. Directly, $A(1, 1) = (6 + 2,\ -7 + 6) = (8, -1)$.

### The size of a matrix: two norms

The layers also explain a second way to measure a matrix. The **Frobenius norm** $\lVert A\rVert_F$ is the square root of the sum of the squares of all the entries, as if $A$ were one long vector. It too is determined by the singular values:

$$
\lVert A\rVert_F^2 = \sum_{i,j}a_{ij}^2 = \mathrm{trace}(A^{\mathsf T}A) = \lambda_1(A^{\mathsf T}A) + \cdots + \lambda_n(A^{\mathsf T}A) = \sigma_1^2 + \cdots + \sigma_r^2 .
$$

The first equality holds because the $j$th diagonal entry of $A^{\mathsf T}A$ is (column $j$)$\cdot$(column $j$), the sum of the squares in column $j$. The second uses the fact that the trace is the sum of the eigenvalues (Chapter 11). For our example: $36 + 4 + 49 + 36 = 125 = 100 + 25$. So the spectral norm $\lVert A\rVert = \sigma_1$ measures the largest single stretch, while $\lVert A\rVert_F$ measures the total "energy" of all the stretches together; always $\lVert A\rVert \le \lVert A\rVert_F \le \sqrt r\,\lVert A\rVert$.

## 16.10 Low-rank approximation

This section goes beyond Lecture 29, which stops after the four subspaces with a promise that the SVD will return "in the very last lectures of the course". It is the reason the SVD has, in Strang's words, "jumped into importance", and it follows directly from the rank-one expansion.

### Keeping the largest pieces

Suppose $A$ is a large matrix (a photograph with 1000 by 1000 grey levels, or a table of ratings) and we want to store or transmit something much smaller that is still close to $A$. The rank-one expansion suggests keeping only the first $k$ layers:

$$
A_k = \sigma_1\mathbf{u}_1\mathbf{v}_1^{\mathsf T} + \cdots + \sigma_k\mathbf{u}_k\mathbf{v}_k^{\mathsf T}, \qquad k < r .
$$

$A_k$ has rank $k$. Storing it needs the $k$ numbers $\sigma_i$, $k$ vectors of length $m$ and $k$ of length $n$: $k(m + n + 1)$ numbers instead of $mn$. For a 1000 by 1000 image and $k = 50$ that is $50\cdot 2001 = 100{,}050$ numbers instead of $1{,}000{,}000$, about a tenth. Is it a good approximation? The error is the sum of the discarded layers, $A - A_k = \sum_{i > k}\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathsf T}$, which is itself in SVD form with singular values $\sigma_{k+1}, \ldots, \sigma_r$. So by Theorem 16.4 (largest singular value) and Section 16.9 (sum of squares of all singular values),

$$
\lVert A - A_k\rVert = \sigma_{k+1}, \qquad \lVert A - A_k\rVert_F = \sqrt{\sigma_{k+1}^2 + \cdots + \sigma_r^2} .
$$

If the singular values fall off quickly, a small $k$ captures almost everything. The remarkable fact is that no other matrix of rank $k$ does better.

> **Theorem 16.6 (Eckart–Young, spectral norm)**
>
> Let $A$ have singular values $\sigma_1 \ge \sigma_2 \ge \cdots$ and let $k < r$. For every $m$ by $n$ matrix $B$ of rank at most $k$,
>
> $\lVert A - B\rVert \ge \sigma_{k+1} = \lVert A - A_k\rVert .$
>
> So the truncated SVD $A_k$ is a closest rank-$k$ matrix to $A$.

**Proof.** The nullspace of $B$ has dimension $n - \mathrm{rank}\,B \ge n - k$. The span $W$ of $\mathbf{v}_1, \ldots, \mathbf{v}_{k+1}$ has dimension $k + 1$. Two subspaces of $\mathbf{R}^n$ whose dimensions add up to more than $n$ must share a nonzero vector: otherwise a basis of one together with a basis of the other would be more than $n$ independent vectors in $\mathbf{R}^n$. So there is a unit vector $\mathbf{x}$ with $B\mathbf{x} = \mathbf{0}$ and $\mathbf{x} = c_1\mathbf{v}_1 + \cdots + c_{k+1}\mathbf{v}_{k+1}$, $c_1^2 + \cdots + c_{k+1}^2 = 1$. For this $\mathbf{x}$,

$$
\lVert(A - B)\mathbf{x}\rVert^2 = \lVert A\mathbf{x}\rVert^2 = \sigma_1^2c_1^2 + \cdots + \sigma_{k+1}^2c_{k+1}^2 \ge \sigma_{k+1}^2(c_1^2 + \cdots + c_{k+1}^2) = \sigma_{k+1}^2 .
$$

Since $\lVert A - B\rVert$ is the largest value of $\lVert(A - B)\mathbf{x}\rVert$ over unit vectors, it is at least $\sigma_{k+1}$. ∎

The same matrix $A_k$ is also the best approximation in the Frobenius norm, with error $\sqrt{\sigma_{k+1}^2 + \cdots + \sigma_r^2}$; that proof is longer and we do not give it (it is in the supplementary reference listed in the Sources).

> **Worked example 16.7: the best rank-one approximation**
>
> For $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$, the best rank-one approximation is the first layer of Worked example 16.6, $A_1 = \begin{bmatrix} 4 & -2\\ -8 & 4\end{bmatrix}$. The error $A - A_1 = \begin{bmatrix} 2 & 4\\ 1 & 2\end{bmatrix}$ is the second layer, of rank one, with $\lVert A - A_1\rVert = \sigma_2 = 5$; and its Frobenius norm is $\sqrt{4 + 16 + 1 + 4} = 5$ as well (for a rank-one matrix the two norms agree).
>
> Compare a natural-looking competitor: keep the first column and zero the second, $B = \begin{bmatrix} 6 & 0\\ -7 & 0\end{bmatrix}$. Then $A - B = \begin{bmatrix} 0 & 2\\ 0 & 6\end{bmatrix}$, a rank-one matrix with norm $\sqrt{4 + 36} = \sqrt{40} \approx 6.32 > 5$. Eckart–Young wins, as it must.
>
> The fraction of the total energy captured by $A_1$ is $\sigma_1^2/(\sigma_1^2 + \sigma_2^2) = 100/125 = 80\%$.

### Watching an image compress

The interactive below applies the same idea to a small greyscale image, a 32 by 32 matrix of brightness values showing a disc and a bar. Its singular values fall off quickly at first, so a few layers already show the shapes.

<!-- visual:i16-2 -->

Start at $k = 1$: the first layer $\sigma_1\mathbf{u}_1\mathbf{v}_1^{\mathsf T}$ is a column times a row, so every rank-one image is a "plaid" of horizontal and vertical stripes, and the disc and bar merge into one blurry, rectangular-looking blob. At the default $k = 3$ the relative error $\lVert A - A_3\rVert_F/\lVert A\rVert_F$ is about 21%, using 195 stored numbers instead of 1024. This particular image is built from two simple shapes and has rank exactly 8, so at $k = 8$ the reconstruction is perfect and the error readout reads zero; a real photograph has full rank, but its singular values usually decay fast enough that a small $k$ looks good.

> **Beyond the course: where low rank appears**
>
> *Image and signal compression*, as above. *Recommender systems*: a ratings matrix (customers by products) is approximately low rank, because tastes are driven by a few hidden factors; the leading singular vectors describe those factors. *Principal component analysis (PCA)*: if each column of $A$ is a data point (with the mean subtracted), then $\mathbf{u}_1$ is the direction in which the data vary most, and $\sigma_1^2/(n-1)$ is the variance in that direction. *Noise reduction*: random noise spreads its energy over all singular values, while structure concentrates in the first few, so truncating removes much of the noise.

> **Limitations**
>
> Truncation helps only when the singular values actually decay. A matrix of pure random noise has singular values of similar size, and no small $k$ approximates it well. The truncated SVD is also not unique when $\sigma_k = \sigma_{k+1}$. Computing a full SVD of an $m$ by $n$ matrix costs on the order of $mn\min(m, n)$ operations, expensive for huge data; practical systems compute only the leading singular vectors. And a low-rank approximation of an image or a ratings table is an approximation: it can smooth away exactly the rare detail that someone cares about.

The SVD returns once more in Chapter 18, where it produces the *pseudoinverse* $A^+ = V\Sigma^+U^{\mathsf T}$: invert the nonzero singular values, leave the zeros alone. That gives the best possible "inverse" for a matrix that has none.

## 16.11 Exercises

1. **(Computation)** Without forming $A^{\mathsf T}A$, find an SVD of $A = \begin{bmatrix} 0 & -4\\ 1 & 0\end{bmatrix}$ by watching what $A$ does to $\mathbf{e}_1$ and $\mathbf{e}_2$. Compare the singular values with the eigenvalues of $A$.
2. **(Concept)** True or false? Give a reason or a counterexample. (a) The singular values of a square matrix are the absolute values of its eigenvalues. (b) $A$ and $A^{\mathsf T}$ have the same singular values. (c) Every singular value of an orthogonal matrix equals 1. (d) If a square matrix has all its singular values positive, it is invertible. (e) A square matrix has as many nonzero singular values as nonzero eigenvalues.
3. **(Computation)** Find the SVD of $A = \begin{bmatrix} 2 & -4\\ 4 & 4\end{bmatrix}$, computing $\mathbf{u}_i = A\mathbf{v}_i/\sigma_i$, and check $U\Sigma V^{\mathsf T} = A$ by multiplication.
4. **(Computation and concept)** Let $A = \begin{bmatrix} 2 & -3\\ 0 & 2\end{bmatrix}$. (a) Show that $A$ has the repeated eigenvalue 2 with only one independent eigenvector. (b) Find the SVD of $A$. (c) Check that $\sigma_2 \le |\lambda| \le \sigma_1$ and $\sigma_1\sigma_2 = |\det A|$.
5. **(Computation)** (Adapted from Problem Set 10.) For the Fibonacci matrix $A = \begin{bmatrix} 1 & 1\\ 1 & 0\end{bmatrix}$, find the eigenvalues and unit eigenvectors of $A^{\mathsf T}A$ and $AA^{\mathsf T}$, then construct the SVD, keeping each $A\mathbf{v} = \sigma\mathbf{u}$. Explain why $U \ne V$ even though $A$ is symmetric.
6. **(Computation)** (Adapted from Lecture 29.) For $A = \begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}$: (a) compute $A^{\mathsf T}A$ and $AA^{\mathsf T}$ and their eigenvectors; (b) show that taking $U = I$ from $AA^{\mathsf T}$ and $V$ with columns $(1, 1)/\sqrt2$, $(1, -1)/\sqrt2$ from $A^{\mathsf T}A$ does not reproduce $A$; (c) repair it in two different ways, one of which makes both $U$ and $V$ rotations.
7. **(Computation)** Find the SVD of the 2 by 3 matrix $A = \begin{bmatrix} 1 & 1 & 1\\ 1 & -1 & 1\end{bmatrix}$ and use it to give orthonormal bases for its four fundamental subspaces. Check $\lVert A\rVert_F^2 = \sigma_1^2 + \sigma_2^2$.
8. **(Computation and proof)** (Adapted from the Final Exam, problem 6.) Let $A = \begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$. (a) Find the eigenvalues of $A^{\mathsf T}A$ and of $AA^{\mathsf T}$, with complete sets of orthonormal eigenvectors. (b) Write down a full SVD of $A$. (c) What does Gram–Schmidt produce from the columns of $A$? (d) Explain why $AA^{\mathsf T}$ can never be positive definite when $A$ is $m$ by $n$ with $m > n$, and state the test for $A^{\mathsf T}A$ to be positive definite.
9. **(Concept)** Let $A = \begin{bmatrix} 3 & 4\\ 4 & -3\end{bmatrix}$. (a) Compute $A^{\mathsf T}A$ and the singular values. (b) Give two different SVDs of $A$, one with $V = I$ and one with $V$ made of eigenvectors of $A$. (c) What does $A$ do to the unit circle?
10. **(Proof)** Suppose $A = U\Sigma V^{\mathsf T}$ is an SVD of the $m$ by $n$ matrix $A$. Find an SVD (and the singular values) of (a) $A^{\mathsf T}$; (b) $QA$, where $Q$ is $m$ by $m$ orthogonal; (c) $cA$ for a real number $c < 0$; (d) $A^{-1}$, when $A$ is square and invertible.
11. **(Proof)** (Adapted from Problem Set 10.) Suppose the $m$ by $n$ matrix $A$ has orthogonal columns $\mathbf{w}_1, \ldots, \mathbf{w}_n$, all nonzero, with lengths $\sigma_1 \ge \cdots \ge \sigma_n$. What are $U$, $\Sigma$ and $V$? What changes if some $\mathbf{w}_i$ are zero? Test your answer on $A = \begin{bmatrix} 1 & 2\\ 1 & -2\end{bmatrix}$.
12. **(Proof)** Prove that $\sigma_1$ is at least the length of every column of $A$, and hence at least the absolute value of every entry. Check both statements for $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$.
13. **(Application)** For the matrix of Exercise 3, describe the image of the unit circle (semi-axis vectors and area), find the unit vectors $\mathbf{x}$ that $A$ stretches most and least, and verify that the eigenvalues of $A$ satisfy $\sigma_2 \le |\lambda| \le \sigma_1$.
14. **(Computation)** (Adapted from Problem Set 10.) The 4 by 3 first-difference matrix is $A = \begin{bmatrix} 1 & 0 & 0\\ -1 & 1 & 0\\ 0 & -1 & 1\\ 0 & 0 & -1\end{bmatrix}$. (a) Show that $A^{\mathsf T}A$ is the second-difference matrix $\begin{bmatrix} 2 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 2\end{bmatrix}$ and that the sine vectors $\mathbf{s}_k = \frac{1}{\sqrt2}(\sin\frac{k\pi}{4}, \sin\frac{2k\pi}{4}, \sin\frac{3k\pi}{4})$, $k = 1, 2, 3$, are orthonormal eigenvectors with eigenvalues $2 - \sqrt2$, $2$, $2 + \sqrt2$. (b) Show that $A\mathbf{s}_k = 2\sin\frac{k\pi}{8}\,\mathbf{c}_k$ with the cosine vector $\mathbf{c}_k = \frac{1}{\sqrt2}(\cos\frac{k\pi}{8}, \cos\frac{3k\pi}{8}, \cos\frac{5k\pi}{8}, \cos\frac{7k\pi}{8})$. (c) Find the fourth left singular vector from $N(A^{\mathsf T})$.
15. **(Application)** Let $A = \begin{bmatrix} 6 & 0 & 6\\ 9 & -6 & 6\\ 6 & -12 & 0\end{bmatrix}$. (a) Verify that $(2, -2, 1)$, $(1, 2, 2)$ and $(2, 1, -2)$ are eigenvectors of $A^{\mathsf T}A$ and find the singular values. (b) Find $\mathbf{u}_1, \mathbf{u}_2$, the best rank-one approximation $A_1$, and the errors $\lVert A - A_1\rVert$ and $\lVert A - A_1\rVert_F$. (c) A 1200 by 800 greyscale image is replaced by its rank-40 truncated SVD. How many numbers are stored, as a fraction of the original?
16. **(Proof)** Let $A_k = \sum_{i \le k}\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathsf T}$. Prove that $\lVert A - A_k\rVert = \sigma_{k+1}$ and $\lVert A - A_k\rVert_F^2 = \sigma_{k+1}^2 + \cdots + \sigma_r^2$. (Use the fact that $\lVert QBR\rVert_F = \lVert B\rVert_F$ for orthogonal $Q$ and $R$, and prove that fact.)
17. **(Application)** Beyond the course: four data points in the plane, $(3, 1)$, $(-3, -1)$, $(1, 3)$, $(-1, -3)$, are the columns of a 2 by 4 matrix $A$. (a) Check that their mean is zero and find the SVD singular values and left singular vectors. (b) Show that $\mathbf{u}_1$ is the direction in which the points are most spread out, by computing the sum of squared projections onto $\mathbf{u}_1$ and $\mathbf{u}_2$. (c) What is the sum of squared perpendicular distances from the points to the line through the origin along $\mathbf{u}_1$?

### Solutions

> **Solution 16.1**
>
> $A\mathbf{e}_1 = (0, 1) = 1\cdot\mathbf{e}_2$ and $A\mathbf{e}_2 = (-4, 0) = 4\cdot(-\mathbf{e}_1)$. The inputs $\mathbf{e}_1, \mathbf{e}_2$ are orthonormal and so are the outputs' directions $\mathbf{e}_2, -\mathbf{e}_1$, so these are singular vectors. Ordering by size: $\sigma_1 = 4$ with $\mathbf{v}_1 = \mathbf{e}_2$, $\mathbf{u}_1 = -\mathbf{e}_1$; $\sigma_2 = 1$ with $\mathbf{v}_2 = \mathbf{e}_1$, $\mathbf{u}_2 = \mathbf{e}_2$. So
>
> $A = \begin{bmatrix} -1 & 0\\ 0 & 1\end{bmatrix}\begin{bmatrix} 4 & 0\\ 0 & 1\end{bmatrix}\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}.$
>
> Check: $U\Sigma = \begin{bmatrix} -4 & 0\\ 0 & 1\end{bmatrix}$, and $U\Sigma V^{\mathsf T} = \begin{bmatrix} -4 & 0\\ 0 & 1\end{bmatrix}\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix} = \begin{bmatrix} 0 & -4\\ 1 & 0\end{bmatrix}$. (Here $V$ is symmetric, so $V^{\mathsf T} = V$.)
>
> The eigenvalues solve $\lambda^2 + 4 = 0$, so $\lambda = \pm 2i$ with $|\lambda| = 2$. They are complex while the singular values 4 and 1 are real, and $1 \le 2 \le 4$ as Theorem 16.4 requires. Also $\sigma_1\sigma_2 = 4 = |\det A|$.

> **Solution 16.2**
>
> (a) False. $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$ has $|\lambda| = \sqrt{50}$ twice but $\sigma = 10, 5$. (It is true for symmetric matrices, where $\sigma_i = |\lambda_i|$.)
>
> (b) True. Transposing $A = U\Sigma V^{\mathsf T}$ gives $A^{\mathsf T} = V\Sigma^{\mathsf T}U^{\mathsf T}$, an SVD with the same diagonal entries.
>
> (c) True. $Q^{\mathsf T}Q = I$ has every eigenvalue equal to 1, so every $\sigma = \sqrt1 = 1$. Geometrically, $Q$ stretches nothing.
>
> (d) True. The number of positive singular values is the rank (Theorem 16.1(c)); all $n$ positive means rank $n$, so the square matrix is invertible. (Equivalently $|\det A| = \sigma_1\cdots\sigma_n \ne 0$.)
>
> (e) False. $A = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ has eigenvalues $0, 0$ but $A^{\mathsf T}A = \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix}$, so $\sigma_1 = 1$, $\sigma_2 = 0$: one nonzero singular value, no nonzero eigenvalue. The number of nonzero singular values is always the rank, which the eigenvalues do not reveal.

> **Solution 16.3**
>
> $A^{\mathsf T}A = \begin{bmatrix} 2 & 4\\ -4 & 4\end{bmatrix}\begin{bmatrix} 2 & -4\\ 4 & 4\end{bmatrix} = \begin{bmatrix} 4 + 16 & -8 + 16\\ -8 + 16 & 16 + 16\end{bmatrix} = \begin{bmatrix} 20 & 8\\ 8 & 32\end{bmatrix}$. Trace 52, determinant $640 - 64 = 576$, so $\lambda^2 - 52\lambda + 576 = (\lambda - 36)(\lambda - 16) = 0$, and $\sigma_1 = 6$, $\sigma_2 = 4$. Check: $\det A = 8 + 16 = 24 = 6\cdot 4$.
>
> For $\lambda = 36$: $\begin{bmatrix} -16 & 8\\ 8 & -4\end{bmatrix}\mathbf{x} = \mathbf{0}$ gives $x_2 = 2x_1$, so $\mathbf{v}_1 = \frac{1}{\sqrt5}(1, 2)$. For $\lambda = 16$: $\mathbf{v}_2 = \frac{1}{\sqrt5}(2, -1)$.
>
> $A\mathbf{v}_1 = \frac{1}{\sqrt5}(2 - 8,\ 4 + 8) = \frac{1}{\sqrt5}(-6, 12)$, so $\mathbf{u}_1 = \frac16A\mathbf{v}_1 = \frac{1}{\sqrt5}(-1, 2)$. $A\mathbf{v}_2 = \frac{1}{\sqrt5}(4 + 4,\ 8 - 4) = \frac{1}{\sqrt5}(8, 4)$, so $\mathbf{u}_2 = \frac14A\mathbf{v}_2 = \frac{1}{\sqrt5}(2, 1)$.
>
> Check: $U\Sigma = \frac{1}{\sqrt5}\begin{bmatrix} -6 & 8\\ 12 & 4\end{bmatrix}$ and $U\Sigma V^{\mathsf T} = \frac15\begin{bmatrix} -6 & 8\\ 12 & 4\end{bmatrix}\begin{bmatrix} 1 & 2\\ 2 & -1\end{bmatrix} = \frac15\begin{bmatrix} -6 + 16 & -12 - 8\\ 12 + 8 & 24 - 4\end{bmatrix} = \frac15\begin{bmatrix} 10 & -20\\ 20 & 20\end{bmatrix} = \begin{bmatrix} 2 & -4\\ 4 & 4\end{bmatrix}$.

> **Solution 16.4**
>
> (a) $A$ is triangular, so its eigenvalues are the diagonal entries, 2 and 2. $A - 2I = \begin{bmatrix} 0 & -3\\ 0 & 0\end{bmatrix}$ has rank 1, so its nullspace is the single line through $(1, 0)$: only one independent eigenvector. $A$ cannot be diagonalized (Chapter 11).
>
> (b) $A^{\mathsf T}A = \begin{bmatrix} 2 & 0\\ -3 & 2\end{bmatrix}\begin{bmatrix} 2 & -3\\ 0 & 2\end{bmatrix} = \begin{bmatrix} 4 & -6\\ -6 & 13\end{bmatrix}$. Trace 17, determinant $52 - 36 = 16$, so $\lambda^2 - 17\lambda + 16 = (\lambda - 16)(\lambda - 1)$, and $\sigma_1 = 4$, $\sigma_2 = 1$. For $\lambda = 16$: $\begin{bmatrix} -12 & -6\\ -6 & -3\end{bmatrix}\mathbf{x} = \mathbf{0}$ gives $x_2 = -2x_1$, $\mathbf{v}_1 = \frac{1}{\sqrt5}(1, -2)$; then $\mathbf{v}_2 = \frac{1}{\sqrt5}(2, 1)$. $A\mathbf{v}_1 = \frac{1}{\sqrt5}(2 + 6,\ -4) = \frac{1}{\sqrt5}(8, -4)$, so $\mathbf{u}_1 = \frac{1}{\sqrt5}(2, -1)$. $A\mathbf{v}_2 = \frac{1}{\sqrt5}(4 - 3,\ 2) = \frac{1}{\sqrt5}(1, 2)$, so $\mathbf{u}_2 = \frac{1}{\sqrt5}(1, 2)$ with $\sigma_2 = 1$. Check: $U\Sigma V^{\mathsf T} = \frac15\begin{bmatrix} 8 & 1\\ -4 & 2\end{bmatrix}\begin{bmatrix} 1 & -2\\ 2 & 1\end{bmatrix} = \frac15\begin{bmatrix} 10 & -15\\ 0 & 10\end{bmatrix} = A$.
>
> (c) $1 \le 2 \le 4$ and $\sigma_1\sigma_2 = 4 = 2\cdot 2 = \det A$. The SVD exists and is perfectly well behaved for this defective matrix: a missing eigenvector is no obstacle.

> **Solution 16.5**
>
> $A$ is symmetric, so $A^{\mathsf T}A = AA^{\mathsf T} = A^2 = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$, as the Problem Set 10 solution notes. Its characteristic polynomial is $\lambda^2 - 3\lambda + 1$, with roots $(3 \pm \sqrt5)/2$.
>
> It is easier to start from $A$ itself. Its eigenvalues solve $\lambda^2 - \lambda - 1 = 0$: $\varphi = (1 + \sqrt5)/2 \approx 1.618$ and $\psi = (1 - \sqrt5)/2 \approx -0.618$. Since $A(\lambda, 1) = (\lambda + 1, \lambda) = \lambda(\lambda, 1)$ whenever $\lambda^2 = \lambda + 1$, the eigenvectors are $(\varphi, 1)$ and $(\psi, 1)$. Then $\varphi^2 = \varphi + 1 = (3 + \sqrt5)/2$ and $\psi^2 = (3 - \sqrt5)/2$, matching the eigenvalues of $A^2$.
>
> Singular values: $\sigma_1 = \varphi = (1 + \sqrt5)/2$ and $\sigma_2 = |\psi| = (\sqrt5 - 1)/2$. Right singular vectors: $\mathbf{v}_1 = (\varphi, 1)/\sqrt{\varphi^2 + 1}$ and $\mathbf{v}_2 = (\psi, 1)/\sqrt{\psi^2 + 1}$, where $\varphi^2 + 1 = (5 + \sqrt5)/2$ and $\psi^2 + 1 = (5 - \sqrt5)/2$. Left singular vectors: $\mathbf{u}_1 = A\mathbf{v}_1/\varphi = \mathbf{v}_1$ and $\mathbf{u}_2 = A\mathbf{v}_2/|\psi| = (\psi/|\psi|)\mathbf{v}_2 = -\mathbf{v}_2$.
>
> So $A = U\Sigma V^{\mathsf T}$ with $U = \begin{bmatrix}\mathbf{v}_1 & -\mathbf{v}_2\end{bmatrix}$, $\Sigma = \mathrm{diag}\big(\tfrac{1 + \sqrt5}{2}, \tfrac{\sqrt5 - 1}{2}\big)$, $V = \begin{bmatrix}\mathbf{v}_1 & \mathbf{v}_2\end{bmatrix}$. Check by the rank-one expansion: $\varphi\mathbf{v}_1\mathbf{v}_1^{\mathsf T} + |\psi|(-\mathbf{v}_2)\mathbf{v}_2^{\mathsf T} = \varphi\mathbf{v}_1\mathbf{v}_1^{\mathsf T} + \psi\mathbf{v}_2\mathbf{v}_2^{\mathsf T}$, which is the spectral decomposition of $A$ (Chapter 13). Also $\sigma_1\sigma_2 = (5 - 1)/4 = 1 = |\det A|$.
>
> $U \ne V$ because one eigenvalue is negative: singular values must be nonnegative, so the sign of $\psi$ moves into $\mathbf{u}_2$. Only for positive semidefinite symmetric matrices can one take $U = V$. The posted solution's matrices show this: the second columns of its $U$ and $V$ differ by a sign.

> **Solution 16.6**
>
> (a) $A^{\mathsf T}A = \begin{bmatrix} 4 & -3\\ 4 & 3\end{bmatrix}\begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix} = \begin{bmatrix} 25 & 7\\ 7 & 25\end{bmatrix}$, with $A^{\mathsf T}A(1, 1) = (32, 32)$ and $A^{\mathsf T}A(1, -1) = (18, -18)$: eigenvalues 32 and 18. $AA^{\mathsf T} = \begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}\begin{bmatrix} 4 & -3\\ 4 & 3\end{bmatrix} = \begin{bmatrix} 32 & 0\\ 0 & 18\end{bmatrix}$, with eigenvectors $\mathbf{e}_1, \mathbf{e}_2$. So $\sigma_1 = \sqrt{32} = 4\sqrt2$, $\sigma_2 = \sqrt{18} = 3\sqrt2$.
>
> (b) With $U = I$: $\Sigma V^{\mathsf T} = \begin{bmatrix} 4\sqrt2 & 0\\ 0 & 3\sqrt2\end{bmatrix}\frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix} = \begin{bmatrix} 4 & 4\\ 3 & -3\end{bmatrix} \ne A$. The second row has the wrong sign.
>
> (c) First repair: keep $V$ and compute $\mathbf{u}_2 = A\mathbf{v}_2/\sigma_2 = \frac{1}{3\sqrt2}\cdot\frac{1}{\sqrt2}(0, -6) = (0, -1)$; also $\mathbf{u}_1 = A\mathbf{v}_1/\sigma_1 = \frac{1}{4\sqrt2}\cdot\frac{1}{\sqrt2}(8, 0) = (1, 0)$. So $U = \begin{bmatrix} 1 & 0\\ 0 & -1\end{bmatrix}$, and $U\Sigma V^{\mathsf T}$ flips the sign of the bad row, giving $A$. Here $\det U = -1$ and $\det V = -1$: both are reflections.
>
> Second repair: keep $U = I$ and flip $\mathbf{v}_2$ to $\frac{1}{\sqrt2}(-1, 1)$. Then $V = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1\\ 1 & 1\end{bmatrix}$, a rotation by $45^\circ$ (determinant $+1$), and $\Sigma V^{\mathsf T} = \begin{bmatrix} 4\sqrt2 & 0\\ 0 & 3\sqrt2\end{bmatrix}\frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ -1 & 1\end{bmatrix} = \begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix} = A$. So $A$ is "rotate by $-45^\circ$, then stretch by $4\sqrt2$ and $3\sqrt2$", with no second rotation at all. Both repairs agree with the rule: the pair $(\mathbf{v}_2, \mathbf{u}_2)$ must satisfy $A\mathbf{v}_2 = +\sigma_2\mathbf{u}_2$.

> **Solution 16.7**
>
> $AA^{\mathsf T} = \begin{bmatrix} 3 & 1\\ 1 & 3\end{bmatrix}$ (the rows have squared length 3 and dot product $1 - 1 + 1 = 1$), with eigenvalues 4 and 2 and eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt2}(1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt2}(1, -1)$. So $\sigma_1 = 2$, $\sigma_2 = \sqrt2$.
>
> $\mathbf{v}_1 = A^{\mathsf T}\mathbf{u}_1/2 = \frac{1}{2\sqrt2}(2, 0, 2) = \frac{1}{\sqrt2}(1, 0, 1)$. $\mathbf{v}_2 = A^{\mathsf T}\mathbf{u}_2/\sqrt2 = \frac{1}{\sqrt2\sqrt2}(0, 2, 0) = (0, 1, 0)$. The nullspace: $x_1 + x_2 + x_3 = 0$ and $x_1 - x_2 + x_3 = 0$; subtracting, $x_2 = 0$, then $x_3 = -x_1$, so $\mathbf{v}_3 = \frac{1}{\sqrt2}(1, 0, -1)$.
>
> $A = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}\begin{bmatrix} 2 & 0 & 0\\ 0 & \sqrt2 & 0\end{bmatrix}\begin{bmatrix} 1/\sqrt2 & 0 & 1/\sqrt2\\ 0 & 1 & 0\\ 1/\sqrt2 & 0 & -1/\sqrt2\end{bmatrix}$. Check: row 1 is $\frac{1}{\sqrt2}(2\mathbf{v}_1 + \sqrt2\mathbf{v}_2)^{\mathsf T} = (1, 0, 1) + (0, 1, 0) = (1, 1, 1)$; row 2 is $(1, 0, 1) - (0, 1, 0) = (1, -1, 1)$.
>
> Bases: row space $\mathbf{v}_1, \mathbf{v}_2$ (the plane $x_1 = x_3$); nullspace $\mathbf{v}_3$; column space $\mathbf{u}_1, \mathbf{u}_2$ (all of $\mathbf{R}^2$); left nullspace $\{\mathbf{0}\}$ (empty basis, $m - r = 0$). Frobenius: the six entries squared sum to 6, and $\sigma_1^2 + \sigma_2^2 = 4 + 2 = 6$.

> **Solution 16.8**
>
> (a) $A^{\mathsf T}A = \begin{bmatrix} 14 & 28\\ 28 & 56\end{bmatrix}$ has trace 70 and determinant $784 - 784 = 0$: eigenvalues 70 and 0, with eigenvectors $\frac{1}{\sqrt5}(1, 2)$ and $\frac{1}{\sqrt5}(-2, 1)$. $AA^{\mathsf T} = \begin{bmatrix} 5 & 10 & 15\\ 10 & 20 & 30\\ 15 & 30 & 45\end{bmatrix}$ has rank 1 and trace 70: eigenvalues 70, 0, 0. The eigenvector for 70 is $\frac{1}{\sqrt{14}}(1, 2, 3)$ (every column is a multiple of it). The eigenvalue 0 has the plane perpendicular to $(1, 2, 3)$ as eigenspace; an orthonormal basis is $\frac{1}{\sqrt5}(-2, 1, 0)$ and $\frac{1}{\sqrt{70}}(3, 6, -5)$ (check: $-2 + 2 + 0 = 0$, $3 + 12 - 15 = 0$, $-6 + 6 + 0 = 0$).
>
> (b) $\sigma_1 = \sqrt{70}$. $A\mathbf{v}_1 = \frac{1}{\sqrt5}(5, 10, 15) = \sqrt5(1, 2, 3)$, of length $\sqrt5\sqrt{14} = \sqrt{70}$, so $\mathbf{u}_1 = \frac{1}{\sqrt{14}}(1, 2, 3)$ with a plus sign. Then $A = U\Sigma V^{\mathsf T}$ with $U = \begin{bmatrix} 1/\sqrt{14} & -2/\sqrt5 & 3/\sqrt{70}\\ 2/\sqrt{14} & 1/\sqrt5 & 6/\sqrt{70}\\ 3/\sqrt{14} & 0 & -5/\sqrt{70}\end{bmatrix}$, $\Sigma = \begin{bmatrix} \sqrt{70} & 0\\ 0 & 0\\ 0 & 0\end{bmatrix}$, $V = \frac{1}{\sqrt5}\begin{bmatrix} 1 & -2\\ 2 & 1\end{bmatrix}$. Equivalently $A = \sqrt{70}\,\mathbf{u}_1\mathbf{v}_1^{\mathsf T} = (1, 2, 3)(1, 2)^{\mathsf T}$, and $\lVert A\rVert_F^2 = 1 + 4 + 4 + 16 + 9 + 36 = 70 = \sigma_1^2$.
>
> (c) Gram–Schmidt normalizes column 1 to $\mathbf{q}_1 = \frac{1}{\sqrt{14}}(1, 2, 3)$, which is $\mathbf{u}_1$. Column 2 is $2\times$ column 1, so subtracting its projection leaves the zero vector and $\mathbf{q}_2$ cannot be formed: Gram–Schmidt breaks down on dependent columns, while the SVD simply reports $\sigma_2 = 0$.
>
> (d) $AA^{\mathsf T}$ is $m$ by $m$, but every column of $AA^{\mathsf T}$ is a combination of the columns of $A$, so its rank is at most $n < m$. A singular matrix has the eigenvalue 0 and cannot be positive definite. $A^{\mathsf T}A$ is positive definite exactly when $A$ has independent columns (rank $n$): by Theorem 16.1, $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = \lVert A\mathbf{x}\rVert^2$, which is positive for every $\mathbf{x} \ne \mathbf{0}$ exactly when $N(A) = \{\mathbf{0}\}$. It is not always so: here, and for the zero matrix, it fails.

> **Solution 16.9**
>
> (a) $A^{\mathsf T}A = \begin{bmatrix} 9 + 16 & 12 - 12\\ 12 - 12 & 16 + 9\end{bmatrix} = 25I$. Both eigenvalues are 25, so $\sigma_1 = \sigma_2 = 5$.
>
> (b) Every unit vector is an eigenvector of $25I$, so *any* orthonormal pair can serve as $\mathbf{v}_1, \mathbf{v}_2$. With $V = I$: $\mathbf{u}_i = A\mathbf{e}_i/5$, so $U = A/5 = \frac15\begin{bmatrix} 3 & 4\\ 4 & -3\end{bmatrix}$ (orthogonal, since $(A/5)^{\mathsf T}(A/5) = I$), and $A = (A/5)(5I)I$. With eigenvectors of $A$: trace 0 and determinant $-25$ give $\lambda = \pm 5$; for $\lambda = 5$, $-2x_1 + 4x_2 = 0$ gives $\mathbf{v}_1 = \frac{1}{\sqrt5}(2, 1)$, and for $\lambda = -5$, $\mathbf{v}_2 = \frac{1}{\sqrt5}(1, -2)$. Then $\mathbf{u}_1 = A\mathbf{v}_1/5 = \mathbf{v}_1$ and $\mathbf{u}_2 = A\mathbf{v}_2/5 = -\mathbf{v}_2$. Both SVDs are correct; the $U$'s and $V$'s differ completely, the singular values agree.
>
> (c) $\lVert A\mathbf{x}\rVert = 5\lVert\mathbf{x}\rVert$ for every $\mathbf{x}$, so the unit circle goes to the circle of radius 5. ($A/5$ is the reflection across the line through $(2, 1)$, since it fixes $\mathbf{v}_1$ and reverses $\mathbf{v}_2$.) A circle has no preferred axes, which is why the singular vectors are not determined.

> **Solution 16.10**
>
> (a) $A^{\mathsf T} = V\Sigma^{\mathsf T}U^{\mathsf T}$: orthogonal, diagonal ($n$ by $m$), orthogonal. Same singular values; the roles of $U$ and $V$ exchange.
>
> (b) $QA = (QU)\Sigma V^{\mathsf T}$, and $QU$ is orthogonal because $(QU)^{\mathsf T}(QU) = U^{\mathsf T}Q^{\mathsf T}QU = U^{\mathsf T}U = I$. Same singular values: a rigid motion afterwards does not change any stretching.
>
> (c) $cA = (-U)(|c|\Sigma)V^{\mathsf T}$, since $(-1)|c| = c$. $-U$ is orthogonal and $|c|\Sigma$ has nonnegative decreasing diagonal, so the singular values are $|c|\sigma_i$.
>
> (d) If $A$ is square and invertible, all $\sigma_i > 0$ and $A^{-1} = (V^{\mathsf T})^{-1}\Sigma^{-1}U^{-1} = V\Sigma^{-1}U^{\mathsf T}$, with $\Sigma^{-1} = \mathrm{diag}(1/\sigma_1, \ldots, 1/\sigma_n)$. These are in *increasing* order, so to follow the convention reverse the order of the columns of $V$ and of $U$ and of the diagonal entries. The singular values of $A^{-1}$ are $1/\sigma_n \ge \cdots \ge 1/\sigma_1$, and $\lVert A^{-1}\rVert = 1/\sigma_n$.

> **Solution 16.11**
>
> Let $\mathbf{q}_i = \mathbf{w}_i/\sigma_i$. These are orthonormal, and $A = \begin{bmatrix}\mathbf{w}_1 & \cdots & \mathbf{w}_n\end{bmatrix} = \begin{bmatrix}\mathbf{q}_1 & \cdots & \mathbf{q}_n\end{bmatrix}\mathrm{diag}(\sigma_1, \ldots, \sigma_n)\,I$. Extend $\mathbf{q}_1, \ldots, \mathbf{q}_n$ to an orthonormal basis of $\mathbf{R}^m$ to get $U$, and pad the diagonal matrix with $m - n$ zero rows to get $\Sigma$. So $U$ has the normalized columns of $A$ first, $\Sigma = \mathrm{diag}(\sigma_i)$, and $V = I$. This agrees with the $A^{\mathsf T}A$ route: $A^{\mathsf T}A = \mathrm{diag}(\sigma_1^2, \ldots, \sigma_n^2)$ already, so its eigenvectors are the standard basis vectors and $V = I$.
>
> If some $\mathbf{w}_i = \mathbf{0}$, then $\sigma_i = 0$ and $\mathbf{w}_i/\sigma_i$ is undefined. Put the zero columns last (by a permutation, which moves into $V$), use the normalized nonzero columns as the first $\mathbf{u}$'s, and complete them by any orthonormal vectors; the zeros on the diagonal of $\Sigma$ make the choice irrelevant.
>
> Test: $A = \begin{bmatrix} 1 & 2\\ 1 & -2\end{bmatrix}$ has orthogonal columns of lengths $\sqrt2$ and $2\sqrt2$. Ordering by size, $\sigma_1 = 2\sqrt2$ (column 2) and $\sigma_2 = \sqrt2$ (column 1), so $\mathbf{u}_1 = \frac{1}{\sqrt2}(1, -1)$, $\mathbf{v}_1 = \mathbf{e}_2$, $\mathbf{u}_2 = \frac{1}{\sqrt2}(1, 1)$, $\mathbf{v}_2 = \mathbf{e}_1$. Check: $U\Sigma V^{\mathsf T} = \frac{1}{\sqrt2}\begin{bmatrix} 2\sqrt2 & \sqrt2\\ -2\sqrt2 & \sqrt2\end{bmatrix}\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix} = \begin{bmatrix} 1 & 2\\ 1 & -2\end{bmatrix}$.
>
> A caution about the source: the posted Problem Set 10 solution states $U = I$ and takes the $\mathbf{w}_i/\sigma_i$ as the rows of $V$. For this test matrix that recipe gives $\Sigma V^{\mathsf T} = \begin{bmatrix} 1 & 1\\ 2 & -2\end{bmatrix} = A^{\mathsf T}$, not $A$ (with $\Sigma$ in the order $\sqrt2, 2\sqrt2$ of the columns). It describes the SVD of a matrix with orthogonal *rows*; for orthogonal columns it is $V$ that equals $I$.

> **Solution 16.12**
>
> Column $j$ of $A$ is $A\mathbf{e}_j$, and $\lVert\mathbf{e}_j\rVert = 1$. By Theorem 16.4, $\lVert A\mathbf{e}_j\rVert \le \sigma_1\lVert\mathbf{e}_j\rVert = \sigma_1$. Any entry $a_{ij}$ is one component of column $j$, and a single component is at most the length: $|a_{ij}| \le \sqrt{a_{1j}^2 + \cdots + a_{mj}^2} \le \sigma_1$. (Applying the same argument to $A^{\mathsf T}$, which has the same $\sigma_1$, shows that $\sigma_1$ is also at least the length of every row.)
>
> For $A = \begin{bmatrix} 6 & 2\\ -7 & 6\end{bmatrix}$: column lengths $\sqrt{85} \approx 9.22$ and $\sqrt{40} \approx 6.32$, both $\le 10 = \sigma_1$; the largest entry in absolute value is $7 \le 10$.

> **Solution 16.13**
>
> From Solution 16.3, $\sigma_1 = 6$, $\sigma_2 = 4$, $\mathbf{u}_1 = \frac{1}{\sqrt5}(-1, 2)$, $\mathbf{u}_2 = \frac{1}{\sqrt5}(2, 1)$. The image of the unit circle is the ellipse with semi-axis vectors $6\mathbf{u}_1 = \frac{1}{\sqrt5}(-6, 12) \approx (-2.68, 5.37)$ and $4\mathbf{u}_2 = \frac{1}{\sqrt5}(8, 4) \approx (3.58, 1.79)$, and area $\pi\cdot 6\cdot 4 = 24\pi \approx 75.40$.
>
> Largest stretch: $\mathbf{x} = \pm\mathbf{v}_1 = \pm\frac{1}{\sqrt5}(1, 2)$, with $\lVert A\mathbf{x}\rVert = 6$. Smallest: $\mathbf{x} = \pm\mathbf{v}_2 = \pm\frac{1}{\sqrt5}(2, -1)$, with $\lVert A\mathbf{x}\rVert = 4$. Spot check: $\lVert A\mathbf{e}_1\rVert = \lVert(2, 4)\rVert = \sqrt{20} \approx 4.47$, between 4 and 6.
>
> Eigenvalues: trace 6 and determinant 24 give $\lambda^2 - 6\lambda + 24 = 0$, $\lambda = 3 \pm i\sqrt{15}$, with $|\lambda| = \sqrt{9 + 15} = \sqrt{24} \approx 4.90$. Indeed $4 \le 4.90 \le 6$.

> **Solution 16.14**
>
> (a) Column $j$ of $A$ has entries $1$ and $-1$ in rows $j$ and $j + 1$, so each column has squared length 2, neighbouring columns have dot product $-1$, and columns two apart have dot product 0. That is the second-difference matrix $K$. Numerically, $\sin\frac{\pi}{4} = \sin\frac{3\pi}{4} = \frac{1}{\sqrt2}$, $\sin\frac{\pi}{2} = 1$, and so on, giving $\mathbf{s}_1 = (\frac12, \frac{1}{\sqrt2}, \frac12)$, $\mathbf{s}_2 = (\frac{1}{\sqrt2}, 0, -\frac{1}{\sqrt2})$, $\mathbf{s}_3 = (\frac12, -\frac{1}{\sqrt2}, \frac12)$, the columns of the matrix $V$ in the posted solution. Check $\mathbf{s}_1$: $K\mathbf{s}_1 = (1 - \frac{1}{\sqrt2},\ \sqrt2 - 1,\ 1 - \frac{1}{\sqrt2})$, and $(2 - \sqrt2)\mathbf{s}_1 = (1 - \frac{\sqrt2}{2},\ \sqrt2 - 1,\ 1 - \frac{\sqrt2}{2})$, the same since $\frac{1}{\sqrt2} = \frac{\sqrt2}{2}$. Similarly $K\mathbf{s}_2 = (\sqrt2, 0, -\sqrt2) = 2\mathbf{s}_2$ and $K\mathbf{s}_3 = (2 + \sqrt2)\mathbf{s}_3$. The characteristic polynomial $\lambda^3 - 6\lambda^2 + 10\lambda - 4 = (\lambda - 2)(\lambda^2 - 4\lambda + 2)$ confirms there are no other eigenvalues. Each $\mathbf{s}_k$ has length 1 and they are mutually orthogonal (eigenvectors of a symmetric matrix for different eigenvalues).
>
> (b) Write $s_j = \frac{1}{\sqrt2}\sin\frac{jk\pi}{4}$ for $j = 0, \ldots, 4$; then $s_0 = 0$ and $s_4 = \frac{1}{\sqrt2}\sin k\pi = 0$. Row $j$ of $A\mathbf{s}_k$ is $s_j - s_{j-1}$ for $j = 1, \ldots, 4$ (the first row is $s_1 - s_0$, the last is $s_4 - s_3 = -s_3$). By $\sin a - \sin b = 2\cos\frac{a + b}{2}\sin\frac{a - b}{2}$,
>
> $s_j - s_{j-1} = \frac{1}{\sqrt2}\cdot 2\cos\frac{(2j - 1)k\pi}{8}\,\sin\frac{k\pi}{8} .$
>
> So $A\mathbf{s}_k = 2\sin\frac{k\pi}{8}\,\mathbf{c}_k$. Each $\mathbf{c}_k$ is a unit vector (for $k = 1, 2, 3$ the four values $\cos^2\frac{(2j - 1)k\pi}{8}$ add to 2), so $\sigma = 2\sin\frac{k\pi}{8}$; and $\sigma^2 = 4\sin^2\frac{k\pi}{8} = 2 - 2\cos\frac{k\pi}{4}$ equals $2 - \sqrt2$, $2$, $2 + \sqrt2$, as it must. In decreasing order, $\sigma_1 = 2\sin\frac{3\pi}{8} \approx 1.848$ (with $\mathbf{v}_1 = \mathbf{s}_3$), $\sigma_2 = \sqrt2 \approx 1.414$ ($\mathbf{s}_2$), $\sigma_3 = 2\sin\frac{\pi}{8} \approx 0.765$ ($\mathbf{s}_1$). For example, $A\mathbf{s}_2 = (\frac{1}{\sqrt2}, -\frac{1}{\sqrt2}, -\frac{1}{\sqrt2}, \frac{1}{\sqrt2})$, which is $\sqrt2\cdot\frac12(1, -1, -1, 1)$, and $\mathbf{c}_2 = \frac{1}{\sqrt2}(\cos\frac{\pi}{4}, \cos\frac{3\pi}{4}, \cos\frac{5\pi}{4}, \cos\frac{7\pi}{4}) = \frac12(1, -1, -1, 1)$. This is the discrete form of $\frac{d}{dx}\sin cx = c\cos cx$: differences of sines are cosines.
>
> (c) $A^{\mathsf T}\mathbf{y} = (y_1 - y_2,\ y_2 - y_3,\ y_3 - y_4)$ is zero exactly when all $y$'s are equal, so $N(A^{\mathsf T})$ is the line through $(1, 1, 1, 1)$ and $\mathbf{u}_4 = \frac12(1, 1, 1, 1)$, the "$k = 0$" cosine vector. It is orthogonal to $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$ because they lie in the column space.

> **Solution 16.15**
>
> (a) The columns of $A$ are $(6, 9, 6)$, $(0, -6, -12)$, $(6, 6, 0)$, so $A^{\mathsf T}A = \begin{bmatrix} 153 & -126 & 90\\ -126 & 180 & -36\\ 90 & -36 & 72\end{bmatrix}$. Then $A^{\mathsf T}A(2, -2, 1) = (306 + 252 + 90,\ -252 - 360 - 36,\ 180 + 72 + 72) = (648, -648, 324) = 324(2, -2, 1)$; $A^{\mathsf T}A(1, 2, 2) = (153 - 252 + 180,\ -126 + 360 - 72,\ 90 - 72 + 144) = (81, 162, 162) = 81(1, 2, 2)$; $A^{\mathsf T}A(2, 1, -2) = (306 - 126 - 180,\ -252 + 180 + 72,\ 180 - 36 - 144) = (0, 0, 0)$. So $\sigma_1 = 18$, $\sigma_2 = 9$, $\sigma_3 = 0$ (rank 2), with $\mathbf{v}_1 = \frac13(2, -2, 1)$, $\mathbf{v}_2 = \frac13(1, 2, 2)$. Check: trace $153 + 180 + 72 = 405 = 324 + 81$.
>
> (b) $A(2, -2, 1) = (18, 36, 36)$, so $\mathbf{u}_1 = \frac{1}{18}\cdot\frac13(18, 36, 36) = \frac13(1, 2, 2)$. $A(1, 2, 2) = (18, 9, -18)$, so $\mathbf{u}_2 = \frac19\cdot\frac13(18, 9, -18) = \frac13(2, 1, -2)$. Then $A_1 = 18\,\mathbf{u}_1\mathbf{v}_1^{\mathsf T} = 2\begin{bmatrix} 1\\ 2\\ 2\end{bmatrix}\begin{bmatrix} 2 & -2 & 1\end{bmatrix} = \begin{bmatrix} 4 & -4 & 2\\ 8 & -8 & 4\\ 8 & -8 & 4\end{bmatrix}$ and $A - A_1 = \begin{bmatrix} 2 & 4 & 4\\ 1 & 2 & 2\\ -2 & -4 & -4\end{bmatrix} = 9\,\mathbf{u}_2\mathbf{v}_2^{\mathsf T}$. Its norm is $\sigma_2 = 9$; its Frobenius norm is $\sqrt{4 + 16 + 16 + 1 + 4 + 4 + 4 + 16 + 16} = \sqrt{81} = 9$ as well. $A_1$ captures $324/405 = 80\%$ of $\lVert A\rVert_F^2$.
>
> (c) $40(1200 + 800 + 1) = 80{,}040$ numbers instead of $1200\cdot 800 = 960{,}000$, a fraction $80{,}040/960{,}000 \approx 0.0834$, about $8.3\%$.

> **Solution 16.16**
>
> First the fact. $\lVert B\rVert_F^2 = \mathrm{trace}(B^{\mathsf T}B)$ (the diagonal entries of $B^{\mathsf T}B$ are the squared column lengths). For orthogonal $Q$, $R$: $\lVert QBR\rVert_F^2 = \mathrm{trace}(R^{\mathsf T}B^{\mathsf T}Q^{\mathsf T}QBR) = \mathrm{trace}(R^{\mathsf T}(B^{\mathsf T}B)R)$. Since $\mathrm{trace}(XY) = \mathrm{trace}(YX)$, this equals $\mathrm{trace}(B^{\mathsf T}BRR^{\mathsf T}) = \mathrm{trace}(B^{\mathsf T}B) = \lVert B\rVert_F^2$.
>
> Now $A - A_k = \sum_{i > k}\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathsf T} = U\Sigma'V^{\mathsf T}$, where $\Sigma'$ is $\Sigma$ with $\sigma_1, \ldots, \sigma_k$ replaced by zeros. By the fact, $\lVert A - A_k\rVert_F^2 = \lVert\Sigma'\rVert_F^2 = \sigma_{k+1}^2 + \cdots + \sigma_r^2$. For the spectral norm, $U\Sigma'V^{\mathsf T}$ is (after reordering columns to put the zeros last) an SVD whose largest singular value is $\sigma_{k+1}$, so Theorem 16.4 gives $\lVert A - A_k\rVert = \sigma_{k+1}$, attained at $\mathbf{x} = \mathbf{v}_{k+1}$.

> **Solution 16.17**
>
> (a) The coordinates sum to $3 - 3 + 1 - 1 = 0$ and $1 - 1 + 3 - 3 = 0$, so the mean is zero. With $A = \begin{bmatrix} 3 & -3 & 1 & -1\\ 1 & -1 & 3 & -3\end{bmatrix}$, $AA^{\mathsf T} = \begin{bmatrix} 20 & 12\\ 12 & 20\end{bmatrix}$, with eigenvalues 32 and 8 and eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt2}(1, 1)$, $\mathbf{u}_2 = \frac{1}{\sqrt2}(1, -1)$. So $\sigma_1 = \sqrt{32} = 4\sqrt2$ and $\sigma_2 = \sqrt8 = 2\sqrt2$.
>
> (b) The projections of the four points onto $\mathbf{u}_1$ are $\frac{1}{\sqrt2}(4, -4, 4, -4)$, with squares adding to $4\cdot 8 = 32 = \sigma_1^2$. Onto $\mathbf{u}_2$ they are $\frac{1}{\sqrt2}(2, -2, -2, 2)$, with squares adding to $4\cdot 2 = 8 = \sigma_2^2$. In general the sum of squared projections onto a unit vector $\mathbf{u}$ is $\lVert A^{\mathsf T}\mathbf{u}\rVert^2$, which Theorem 16.4 (applied to $A^{\mathsf T}$) makes largest at $\mathbf{u} = \mathbf{u}_1$. The points spread most along the diagonal $y = x$.
>
> (c) Each point's squared distance to the line is its squared length minus its squared projection onto $\mathbf{u}_1$, which is its squared projection onto $\mathbf{u}_2$. The total is $\sigma_2^2 = 8$: the smallest possible for any line through the origin, by the same argument. (This is the line of best fit when errors are measured perpendicular to the line, unlike the vertical errors of least squares in Chapter 8.)

## 16.12 Summary

The singular value decomposition writes every $m$ by $n$ matrix as $A = U\Sigma V^{\mathsf T}$: orthogonal, diagonal, orthogonal. It exists for every matrix, with no conditions on shape, rank, symmetry or eigenvectors, and that is why Strang calls it the final and best factorization. Its content is a set of matched orthonormal bases: $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$, so that $A$ carries perpendicular input directions to perpendicular output directions, stretching each by a singular value.

The $\mathbf{v}$'s and $\sigma^2$'s are the eigenvectors and eigenvalues of $A^{\mathsf T}A$; the $\mathbf{u}$'s are eigenvectors of $AA^{\mathsf T}$, but to get the signs right they should be computed as $A\mathbf{v}_i/\sigma_i$. Geometrically, $A$ turns the unit sphere into an ellipsoid with semi-axes $\sigma_i\mathbf{u}_i$: rotate, stretch, rotate, with reflections and collapsed directions allowed. The first $r$ $\mathbf{v}$'s and $\mathbf{u}$'s span the row space and column space; the remaining ones span the nullspace and left nullspace. Finally, $A$ is a sum of $r$ rank-one layers $\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathsf T}$, and keeping the largest $k$ gives the best rank-$k$ approximation.

- $A = U\Sigma V^{\mathsf T}$; $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ and $A^{\mathsf T}\mathbf{u}_i = \sigma_i\mathbf{v}_i$; $\sigma_1 \ge \cdots \ge \sigma_r > 0$, $r = \mathrm{rank}\,A$.
- $A^{\mathsf T}A = V\Sigma^{\mathsf T}\Sigma V^{\mathsf T}$ and $AA^{\mathsf T} = U\Sigma\Sigma^{\mathsf T}U^{\mathsf T}$: same nonzero eigenvalues $\sigma_i^2$.
- Recipe: eigenvectors of the smaller of $A^{\mathsf T}A$, $AA^{\mathsf T}$; square roots; $\mathbf{u}_i = A\mathbf{v}_i/\sigma_i$ (or $\mathbf{v}_i = A^{\mathsf T}\mathbf{u}_i/\sigma_i$); complete with nullspace bases.
- Symmetric positive definite: $U = V = Q$, $\Sigma = \Lambda$. Symmetric in general: $\sigma_i = |\lambda_i|$, signs move into $U$.
- Bases: $\mathbf{v}_1..\mathbf{v}_r$ row space, $\mathbf{v}_{r+1}..\mathbf{v}_n$ nullspace, $\mathbf{u}_1..\mathbf{u}_r$ column space, $\mathbf{u}_{r+1}..\mathbf{u}_m$ left nullspace.
- $\lVert A\rVert = \sigma_1$, $\lVert A\rVert_F^2 = \sum\sigma_i^2$, $|\det A| = \sigma_1\cdots\sigma_n$ (square), $\sigma_n \le |\lambda| \le \sigma_1$.
- Eckart–Young: $A_k = \sum_{i \le k}\sigma_i\mathbf{u}_i\mathbf{v}_i^{\mathsf T}$ is a closest rank-$k$ matrix, with error $\sigma_{k+1}$.
- Singular values are unique; singular vectors are not (signs, and whole subspaces when a $\sigma$ repeats).

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/).
- 18.06 Lecture 29 video transcript, "Singular value decomposition": the goal $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ on the four-subspace picture, the symmetric positive definite case, $A^{\mathsf T}A$ and $AA^{\mathsf T}$, the invertible example $\begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}$ with its sign puzzle (used in Section 16.4 and adapted as Exercise 6), the rank-one example $\begin{bmatrix} 4 & 3\\ 8 & 6\end{bmatrix}$ (Section 16.7), and the bases for the four subspaces (Section 16.8). Quotations in this chapter are from this transcript.
- 18.06 Problem Set 10 solutions, Section 6.7: problem 4 (the Fibonacci matrix), adapted as Exercise 5; problem 11 (orthogonal columns), adapted as Exercise 11, where the posted answer is discussed; problem 17 (the first-difference matrix, sine and cosine singular vectors), adapted as Exercise 14.
- 18.06 Final Exam and Final Exam solutions, problem 6 (eigenvalues of $A^{\mathsf T}A$ and $AA^{\mathsf T}$ for a 3 by 2 rank-one matrix, Gram–Schmidt on dependent columns, positive definiteness of $AA^{\mathsf T}$ and $A^{\mathsf T}A$), adapted as Exercise 8 and cited in Section 16.3.
- 18.06 Problem Set 9 solutions, problem 6.5.35 ($A^{\mathsf T}CA$ is positive definite when $A$ has full column rank and $C$ is positive definite; with $C = I$ this is the positive definite case of Theorem 16.1). The other Problem Set 9 material (Cholesky, Hessians, springs and differences) belongs to Chapter 13 and is not repeated here.
- Supplementary: C. Eckart and G. Young, "The approximation of one matrix by another of lower rank", *Psychometrika* 1 (1936), 211–218, for the low-rank approximation theorem of Section 16.10 (including the Frobenius-norm version not proved here). Supplementary: G. Strang, *Introduction to Linear Algebra*, the course textbook, chapter on the SVD, for image compression and principal component analysis. The applications marked "Beyond the course" are the author's additions.
