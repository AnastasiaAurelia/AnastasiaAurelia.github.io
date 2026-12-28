## 9.1 The best kind of basis

Chapter 8 found the closest point $\mathbf{p}$ of a subspace to a vector $\mathbf{b}$. The recipe worked for any basis of the subspace, placed in the columns of a matrix $A$: form $A^{\mathsf T}A$, form $A^{\mathsf T}\mathbf{b}$, solve the normal equations. That is honest work. The matrix $A^{\mathsf T}A$ is a table of dot products between every pair of basis vectors, and a system has to be solved before anything else can happen.

Now imagine that the basis vectors were perpendicular to each other and each had length 1. Then every dot product between two different basis vectors would be 0, every basis vector dotted with itself would give 1, and the table $A^{\mathsf T}A$ would be the identity matrix. The normal equations would solve themselves: each coefficient would be a single dot product. Lecture 17, the last lecture in the course's chapter on orthogonality, starts from exactly this hope, and the hope is justified.

Here is a small taste in the plane. The vectors $\mathbf{q}_1 = (\tfrac35, \tfrac45)$ and $\mathbf{q}_2 = (-\tfrac45, \tfrac35)$ are perpendicular ($-\tfrac{12}{25} + \tfrac{12}{25} = 0$) and both have length 1 ($\tfrac{9}{25} + \tfrac{16}{25} = 1$). To write $\mathbf{v} = (2, 4)$ as $c_1\mathbf{q}_1 + c_2\mathbf{q}_2$ we would normally solve two equations. Instead, dot both sides with $\mathbf{q}_1$: the $\mathbf{q}_2$ term disappears and $\mathbf{q}_1^{\mathsf T}\mathbf{q}_1 = 1$, so

$$
c_1 = \mathbf{q}_1^{\mathsf T}\mathbf{v} = \tfrac65 + \tfrac{16}{5} = \tfrac{22}{5}, \qquad c_2 = \mathbf{q}_2^{\mathsf T}\mathbf{v} = -\tfrac85 + \tfrac{12}{5} = \tfrac45 .
$$

Check: $\tfrac{22}{5}(\tfrac35, \tfrac45) + \tfrac45(-\tfrac45, \tfrac35) = (\tfrac{66 - 16}{25}, \tfrac{88 + 12}{25}) = (2, 4)$. No elimination, no inverse: two dot products. The figure below shows what happened geometrically. Each coefficient is the length of the shadow of $\mathbf{v}$ on one of the perpendicular axes, and the two shadows form the sides of a rectangle whose diagonal is $\mathbf{v}$.

<!-- visual:f9-1 -->

There is a second reason to love such bases, which matters even more in practice. Strang points out that a large part of numerical linear algebra is built around orthonormal vectors, because they never get out of hand: multiplying by them neither blows numbers up nor shrinks them to nothing (Section 9.3 proves that they preserve lengths). Computers work with finitely many digits, and a computation that keeps all its numbers at a sensible size keeps its rounding errors small too.

So this chapter has two halves, like Lecture 17. Sections 9.2 to 9.4 show what such a basis does for us: orthonormal columns, orthogonal matrices, and projections that need no inverse. Sections 9.5 and 9.6 show how to manufacture one from any basis, by the Gram–Schmidt process, and how that process is recorded as a factorisation $A = QR$, just as elimination was recorded as $A = LU$. Section 9.7 takes a first step into spaces of functions, where the same idea becomes Fourier series.

## 9.2 Orthonormal vectors

### Definition

**Definition.** Vectors $\mathbf{q}_1, \ldots, \mathbf{q}_n$ in $\mathbf{R}^m$ are **orthonormal** if

$$
\mathbf{q}_i^{\mathsf T}\mathbf{q}_j = \begin{cases} 0 & \text{when } i \neq j \quad\text{(orthogonal)},\\ 1 & \text{when } i = j \quad\text{(normalised: unit vectors)}.\end{cases}
$$

The word is a blend: *ortho* for perpendicular, *normal* for unit length. The course reserves the letter $\mathbf{q}$ for such vectors, so that seeing a $\mathbf{q}$ is a reminder that orthonormality is in force. A vector can never be orthogonal to itself (unless it is zero), so the best one can ask on the diagonal is length 1, and that is what "normal" demands. Any nonzero vector $\mathbf{a}$ can be normalised by dividing by its length: $\mathbf{a}/\lVert\mathbf{a}\rVert$ has length 1 (Chapter 1).

### The matrix form: Q transpose Q = I

Put orthonormal vectors into the columns of a matrix $Q$, which is $m$ by $n$. Lecture 17 computes $Q^{\mathsf T}Q$, the natural thing to do in a chapter that has been computing $A^{\mathsf T}A$. The rows of $Q^{\mathsf T}$ are $\mathbf{q}_1^{\mathsf T}, \ldots, \mathbf{q}_n^{\mathsf T}$, so the $(i, j)$ entry of $Q^{\mathsf T}Q$ is row $i$ of $Q^{\mathsf T}$ times column $j$ of $Q$, which is $\mathbf{q}_i^{\mathsf T}\mathbf{q}_j$:

$$
Q^{\mathsf T}Q = \begin{bmatrix} \mathbf{q}_1^{\mathsf T}\\ \vdots\\ \mathbf{q}_n^{\mathsf T}\end{bmatrix}\begin{bmatrix} \mathbf{q}_1 & \cdots & \mathbf{q}_n\end{bmatrix} = \begin{bmatrix} \mathbf{q}_1^{\mathsf T}\mathbf{q}_1 & \cdots & \mathbf{q}_1^{\mathsf T}\mathbf{q}_n\\ \vdots & \ddots & \vdots\\ \mathbf{q}_n^{\mathsf T}\mathbf{q}_1 & \cdots & \mathbf{q}_n^{\mathsf T}\mathbf{q}_n\end{bmatrix} = I .
$$

Ones on the diagonal, zeros everywhere else: the $n$ by $n$ identity. The statement "the columns of $Q$ are orthonormal" and the matrix equation $Q^{\mathsf T}Q = I$ say exactly the same thing. Notice that $Q$ need not be square. Strang stresses this: there might be only two columns, each with many components.

> **Theorem 9.1 (orthonormal vectors are independent)**
>
> Orthonormal vectors $\mathbf{q}_1, \ldots, \mathbf{q}_n$ are linearly independent. More generally, nonzero vectors that are orthogonal to each other are independent.

**Proof** (both proofs are from Problem Set 6). *Vector proof.* Suppose $c_1\mathbf{q}_1 + \cdots + c_n\mathbf{q}_n = \mathbf{0}$. Take the dot product of both sides with $\mathbf{q}_1$. Every term $c_j\mathbf{q}_1^{\mathsf T}\mathbf{q}_j$ with $j \neq 1$ is zero, and $\mathbf{q}_1^{\mathsf T}\mathbf{q}_1 = 1$, so $c_1 = 0$. Dotting with $\mathbf{q}_2, \ldots, \mathbf{q}_n$ in turn gives $c_2 = \cdots = c_n = 0$. For orthogonal nonzero vectors the same step gives $c_i\lVert\mathbf{q}_i\rVert^2 = 0$, and $\lVert\mathbf{q}_i\rVert^2 \neq 0$ forces $c_i = 0$.

*Matrix proof.* The combination is $Q\mathbf{c}$. If $Q\mathbf{c} = \mathbf{0}$, multiply on the left by $Q^{\mathsf T}$: $\mathbf{c} = I\mathbf{c} = Q^{\mathsf T}Q\mathbf{c} = \mathbf{0}$. We used $Q^{\mathsf T}$, not $Q^{-1}$, which may not exist because $Q$ may be rectangular. ∎

Lecture 17 puts it geometrically: vectors heading off at ninety degrees to each other can never combine to give zero.

### Projection onto the column space: Q Q transpose

What about the other product, $QQ^{\mathsf T}$? It is $m$ by $m$, and for a rectangular $Q$ it is *not* the identity. It is something we already know. The projection onto the column space of any matrix with independent columns is $A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ (Chapter 8). With $A = Q$ the middle factor is $(Q^{\mathsf T}Q)^{-1} = I^{-1} = I$, and Strang's "four $Q$s in a row" collapse to two:

$$
P = Q(Q^{\mathsf T}Q)^{-1}Q^{\mathsf T} = QQ^{\mathsf T} .
$$

It has the two properties every projection matrix must have: it is symmetric, $(QQ^{\mathsf T})^{\mathsf T} = QQ^{\mathsf T}$, and projecting twice changes nothing, $(QQ^{\mathsf T})(QQ^{\mathsf T}) = Q(Q^{\mathsf T}Q)Q^{\mathsf T} = QQ^{\mathsf T}$, because $Q^{\mathsf T}Q = I$ sits in the middle.

> **Worked example 9.1: orthonormal columns without square roots**
>
> Take $\mathbf{q}_1 = \tfrac17(2, 3, 6)$ and $\mathbf{q}_2 = \tfrac17(6, 2, -3)$, and $Q = \begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2\end{bmatrix} = \dfrac17\begin{bmatrix} 2 & 6\\ 3 & 2\\ 6 & -3\end{bmatrix}$.
>
> Lengths: $4 + 9 + 36 = 49$ and $36 + 4 + 9 = 49$, so after dividing by 7 both are unit vectors. Orthogonality: $(2, 3, 6)\cdot(6, 2, -3) = 12 + 6 - 18 = 0$. So $Q^{\mathsf T}Q = \tfrac{1}{49}\begin{bmatrix} 49 & 0\\ 0 & 49\end{bmatrix} = I$.
>
> The other product is $QQ^{\mathsf T} = \dfrac{1}{49}\begin{bmatrix} 40 & 18 & -6\\ 18 & 13 & 12\\ -6 & 12 & 45\end{bmatrix}$. For instance the $(1, 1)$ entry is $\tfrac{2\cdot 2 + 6\cdot 6}{49} = \tfrac{40}{49}$. This is not the identity; it is the projection onto the plane spanned by $\mathbf{q}_1$ and $\mathbf{q}_2$. Its diagonal adds up to $\tfrac{40 + 13 + 45}{49} = 2$, the dimension of that plane.
>
> A third unit vector perpendicular to both is $\mathbf{q}_3 = \tfrac17(3, -6, 2)$: $(2, 3, 6)\cdot(3, -6, 2) = 6 - 18 + 12 = 0$, $(6, 2, -3)\cdot(3, -6, 2) = 18 - 12 - 6 = 0$, and $9 + 36 + 4 = 49$. Then $QQ^{\mathsf T} + \mathbf{q}_3\mathbf{q}_3^{\mathsf T} = I$: the projections onto the plane and onto the perpendicular line add up to the identity, as $P + (I - P) = I$ promised in Chapter 8.

Square roots are the usual price of unit vectors, because lengths are square roots. Lecture 17 builds a similar no-square-root example with entries $\pm 1$ and $\pm 2$ divided by 3, and warns that Gram–Schmidt examples will almost never be so kind. The sevens above are another rare lucky family: $2^2 + 3^2 + 6^2 = 7^2$.

## 9.3 Orthogonal matrices

### Square Q: the inverse is the transpose

When $Q$ is **square** with orthonormal columns, it gets a special name: an **orthogonal matrix**. Strang admits the name is unfortunate; "orthonormal matrix" would be the perfect name, but the convention is fixed, and it is used only for square matrices. A rectangular $Q$ is just "a matrix with orthonormal columns".

For square $Q$ the equation $Q^{\mathsf T}Q = I$ says that $Q^{\mathsf T}$ is a left inverse of $Q$. A square matrix with a left inverse is invertible and the left inverse is the inverse (Theorem 2.6), so

$$
Q^{\mathsf T} = Q^{-1}, \qquad\text{and therefore also}\qquad QQ^{\mathsf T} = I .
$$

The second equation says that the **rows** of a square orthogonal matrix are orthonormal too. That is not obvious from the definition, which talked only about columns. Inverting an orthogonal matrix costs nothing: transpose it.

In geometric terms, $QQ^{\mathsf T} = I$ is the projection onto the column space of $Q$. For square $Q$ the $n$ independent columns fill all of $\mathbf{R}^n$, and the projection onto the whole space is the identity, since every vector is already where it should be.

### A gallery of examples

**Permutation matrices.** Every permutation matrix is orthogonal: its columns are the standard unit vectors $\mathbf{e}_1, \ldots, \mathbf{e}_n$ in some order, and those are orthonormal. Lecture 17 uses a 3 by 3 example, and we met the fact $P^{-1} = P^{\mathsf T}$ in Chapter 3 (Theorem 3.5). Strang remarks that ones in different places make orthogonality "too easy".

**Rotations.** The matrix

$$
Q_{\text{rot}} = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}
$$

has unit columns ($\cos^2\theta + \sin^2\theta = 1$) that are perpendicular ($-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$). It turns every vector of the plane through the angle $\theta$, and its inverse $Q_{\text{rot}}^{\mathsf T}$ is the rotation through $-\theta$, as it should be.

**Reflections.** The matrix

$$
Q_{\text{ref}} = \begin{bmatrix} \cos\theta & \sin\theta\\ \sin\theta & -\cos\theta\end{bmatrix}
$$

also has orthonormal columns. It reflects the plane across the line through the origin at angle $\theta/2$: it keeps the vector $(\cos\tfrac{\theta}{2}, \sin\tfrac{\theta}{2})$ fixed and reverses the perpendicular vector $(-\sin\tfrac{\theta}{2}, \cos\tfrac{\theta}{2})$ (Exercise 6 checks a case). Reflecting twice returns every vector to where it started, so $Q_{\text{ref}}^2 = I$, and $Q_{\text{ref}}$ is its own inverse and its own transpose.

Lecture 17 also scales the matrix $\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$, whose columns are orthogonal but have length $\sqrt{2}$, into the orthogonal matrix $\tfrac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$, and compares it with the rotation matrix while hesitating over the signs. The comparison with the forms above settles the question: its $(2, 2)$ entry is minus its $(1, 1)$ entry, so it is the reflection with $\theta = \pi/4$, across the line at angle $\pi/8$, not a rotation.

**Hadamard matrices.** Repeat the pattern of that matrix in blocks:

$$
H_4 = \frac12\begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & -1 & 1 & -1\\ 1 & 1 & -1 & -1\\ 1 & -1 & -1 & 1\end{bmatrix} .
$$

Any two different columns agree in two places and disagree in two, so their dot product is $\tfrac14(2 - 2) = 0$; each column has squared length $\tfrac14\cdot 4 = 1$. Strang calls this one of the world's favourite orthogonal matrices. Matrices of $\pm 1$ entries with orthogonal columns are named after Hadamard, and doubling the pattern again and again gives them in sizes 2, 4, 8, 16, and so on. As the lecture says, for some sizes nobody knows whether they exist.

> **Beyond the course: which sizes allow Hadamard matrices?**
>
> Apart from sizes 1 and 2, a matrix of $\pm 1$ entries with orthogonal columns can exist only when the size is a multiple of 4. (Flipping the sign of a column keeps the columns orthogonal, so normalise the first row to all ones. The rows of such a square matrix are orthogonal too, as for any orthogonal matrix once divided by the square root of the size. Rows 2 and 3 are each orthogonal to row 1, so each has equally many $+1$ and $-1$ entries; sorting the columns by the signs of rows 2 and 3 and using row 2 times row 3 equal to 0 then gives four groups of equal size, so the number of columns is divisible by 4.) The Hadamard conjecture says that every multiple of 4 is possible. It has been checked for many sizes, but it is still open; as far as the author knows, the smallest unresolved size is 668.

### What orthogonal matrices preserve

> **Theorem 9.2 (lengths and angles are preserved)**
>
> If $Q$ has orthonormal columns (square or not), then for all vectors $\mathbf{x}$ and $\mathbf{y}$:
>
> $(Q\mathbf{x})^{\mathsf T}(Q\mathbf{y}) = \mathbf{x}^{\mathsf T}\mathbf{y}$ and $\lVert Q\mathbf{x}\rVert = \lVert\mathbf{x}\rVert$.

**Proof.** $(Q\mathbf{x})^{\mathsf T}(Q\mathbf{y}) = \mathbf{x}^{\mathsf T}Q^{\mathsf T}Q\mathbf{y} = \mathbf{x}^{\mathsf T}I\mathbf{y} = \mathbf{x}^{\mathsf T}\mathbf{y}$. Taking $\mathbf{y} = \mathbf{x}$ gives $\lVert Q\mathbf{x}\rVert^2 = \lVert\mathbf{x}\rVert^2$, and lengths are never negative. ∎

Dot products are preserved, hence lengths, hence angles (the cosine formula of Chapter 1 uses only dot products and lengths). Multiplying by $Q$ moves a figure rigidly: it may rotate or reflect it, but it never stretches, shrinks or shears it. This is the precise meaning of "never overflow or underflow": $\lVert Q\mathbf{x}\rVert = \lVert\mathbf{x}\rVert$, so repeated multiplication by orthogonal matrices keeps every vector the same size. (Exercise 3 proves the converse: a square matrix that preserves all lengths is orthogonal.)

Two more facts follow quickly (ZoomNotes lists the first). The product of two orthogonal matrices is orthogonal, because $(Q_1Q_2)^{\mathsf T}(Q_1Q_2) = Q_2^{\mathsf T}(Q_1^{\mathsf T}Q_1)Q_2 = Q_2^{\mathsf T}Q_2 = I$; in words, doing one rigid motion after another is a rigid motion. And the transpose (the inverse) of an orthogonal matrix is orthogonal, because $QQ^{\mathsf T} = I$ says the columns of $Q^{\mathsf T}$ are orthonormal.

In the plane the gallery above is the whole story.

> **Theorem 9.3 (2 by 2 orthogonal matrices)**
>
> Every 2 by 2 orthogonal matrix is either a rotation $\begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$ or a reflection $\begin{bmatrix} \cos\theta & \sin\theta\\ \sin\theta & -\cos\theta\end{bmatrix}$, for some angle $\theta$.

**Proof.** The first column is a unit vector in the plane, so it is $(\cos\theta, \sin\theta)$ for some angle $\theta$. The second column is a unit vector perpendicular to it. The vectors perpendicular to $(\cos\theta, \sin\theta)$ are the multiples of $(-\sin\theta, \cos\theta)$, and the multiples of length 1 are $\pm(-\sin\theta, \cos\theta)$. The plus sign gives the rotation, the minus sign the reflection. ∎

The figure below applies one of each to the same L-shaped tile, with $\cos\theta = \tfrac35$ and $\sin\theta = \tfrac45$. Both images have exactly the tile's size and shape. The rotated tile can be turned back into the original within the plane; the reflected tile is its mirror image and cannot be. Chapter 10 will tell the two kinds apart by a single number, the determinant, which is $+1$ for rotations and $-1$ for reflections.

<!-- visual:f9-2 -->

> **Worked example 9.2: coordinates in an orthonormal basis**
>
> The matrix $Q = \dfrac17\begin{bmatrix} 2 & 6 & 3\\ 3 & 2 & -6\\ 6 & -3 & 2\end{bmatrix}$ has the orthonormal columns $\mathbf{q}_1, \mathbf{q}_2, \mathbf{q}_3$ of Worked example 9.1, so it is an orthogonal matrix. Write $\mathbf{v} = (0, 7, 14)$ in this basis.
>
> We need $\mathbf{c}$ with $Q\mathbf{c} = \mathbf{v}$, and $Q^{-1} = Q^{\mathsf T}$, so $\mathbf{c} = Q^{\mathsf T}\mathbf{v}$, whose components are the dot products $\mathbf{q}_i^{\mathsf T}\mathbf{v}$:
>
> $c_1 = \tfrac17(0 + 21 + 84) = 15$, $c_2 = \tfrac17(0 + 14 - 42) = -4$, $c_3 = \tfrac17(0 - 42 + 28) = -2$.
>
> Check by rebuilding $\mathbf{v}$: $15\mathbf{q}_1 - 4\mathbf{q}_2 - 2\mathbf{q}_3 = \tfrac17(30 - 24 - 6,\ 45 - 8 + 12,\ 90 + 12 - 4) = \tfrac17(0, 49, 98) = (0, 7, 14)$.
>
> Lengths agree, as Theorem 9.2 demands: $\lVert\mathbf{v}\rVert^2 = 0 + 49 + 196 = 245$ and $\lVert\mathbf{c}\rVert^2 = 225 + 16 + 4 = 245$. Changing to an orthonormal basis changes the coordinates but not the length.

### The expansion formula

Worked example 9.2 is an instance of what Lecture 17 calls "probably the most important formula in some major parts of mathematics": with an orthonormal basis, the component along each basis vector is a single dot product. If $\mathbf{q}_1, \ldots, \mathbf{q}_n$ is an orthonormal basis of $\mathbf{R}^n$, every vector $\mathbf{v}$ is

$$
\mathbf{v} = (\mathbf{q}_1^{\mathsf T}\mathbf{v})\,\mathbf{q}_1 + (\mathbf{q}_2^{\mathsf T}\mathbf{v})\,\mathbf{q}_2 + \cdots + (\mathbf{q}_n^{\mathsf T}\mathbf{v})\,\mathbf{q}_n .
$$

The derivation is the one from Section 9.1, made general (Lecture 24 repeats it just before turning to Fourier series). Write $\mathbf{v} = c_1\mathbf{q}_1 + \cdots + c_n\mathbf{q}_n$ and take the dot product with $\mathbf{q}_i$: all terms vanish except $c_i\,\mathbf{q}_i^{\mathsf T}\mathbf{q}_i = c_i$, so $c_i = \mathbf{q}_i^{\mathsf T}\mathbf{v}$. In matrix language, $Q\mathbf{c} = \mathbf{v}$ is solved by $\mathbf{c} = Q^{-1}\mathbf{v} = Q^{\mathsf T}\mathbf{v}$, and the $i$-th row of $Q^{\mathsf T}$ is $\mathbf{q}_i^{\mathsf T}$. Each term $(\mathbf{q}_i^{\mathsf T}\mathbf{v})\mathbf{q}_i$ is the projection of $\mathbf{v}$ onto the line through $\mathbf{q}_i$ (with $\mathbf{q}_i^{\mathsf T}\mathbf{q}_i = 1$ in the denominator), so the formula says: **a vector is the sum of its projections onto the axes of an orthonormal basis.** For a basis that is not orthogonal, that statement is false (Exercise 5).

## 9.4 Projections and least squares with orthonormal columns

Now let $Q$ be $m$ by $n$ with orthonormal columns and $n < m$, so the columns span only a subspace. Every formula of Chapter 8 simplifies, because $Q^{\mathsf T}Q = I$:

| Chapter 8, any basis $A$ | Orthonormal basis $Q$ |
|---|---|
| $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ | $\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$ |
| $\mathbf{p} = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b}$ | $\mathbf{p} = QQ^{\mathsf T}\mathbf{b} = (\mathbf{q}_1^{\mathsf T}\mathbf{b})\mathbf{q}_1 + \cdots + (\mathbf{q}_n^{\mathsf T}\mathbf{b})\mathbf{q}_n$ |
| $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ | $P = QQ^{\mathsf T} = \mathbf{q}_1\mathbf{q}_1^{\mathsf T} + \cdots + \mathbf{q}_n\mathbf{q}_n^{\mathsf T}$ |

Lecture 17 calls the old normal equations a system in which you must "compute all those dopey inner products" and then solve; with $Q$ the matrix on the left is the identity and it is gone. Each component of $\hat{\mathbf{x}}$ is one dot product $\mathbf{q}_i^{\mathsf T}\mathbf{b}$, and the projection onto the whole subspace is the sum of the projections onto the separate orthonormal directions. Exam 2 asks for exactly this formula: for orthonormal $\mathbf{q}_1, \mathbf{q}_2$ in $\mathbf{R}^5$, the projection of $\mathbf{b}$ onto their plane is $(\mathbf{q}_1^{\mathsf T}\mathbf{b})\mathbf{q}_1 + (\mathbf{q}_2^{\mathsf T}\mathbf{b})\mathbf{q}_2$.

The splitting of $P$ into the rank one pieces $\mathbf{q}_i\mathbf{q}_i^{\mathsf T}$ follows from multiplying $Q$ by $Q^{\mathsf T}$ as columns times rows (Chapter 2): $QQ^{\mathsf T} = \sum_i \mathbf{q}_i\mathbf{q}_i^{\mathsf T}$. It only works because the directions are orthogonal. For a non-orthogonal basis, adding the separate projections onto $\mathbf{a}_1$ and $\mathbf{a}_2$ counts the overlap twice, and the result is not a projection at all.

> **Worked example 9.3: projecting onto a plane in R^4**
>
> Let $\mathbf{q}_1 = \tfrac12(1, 1, 1, 1)$ and $\mathbf{q}_2 = \tfrac12(1, -1, 1, -1)$, two columns of the Hadamard matrix $H_4$, and $\mathbf{b} = (4, 0, 2, 2)$.
>
> Coefficients: $\mathbf{q}_1^{\mathsf T}\mathbf{b} = \tfrac12(4 + 0 + 2 + 2) = 4$ and $\mathbf{q}_2^{\mathsf T}\mathbf{b} = \tfrac12(4 - 0 + 2 - 2) = 2$. Projection: $\mathbf{p} = 4\mathbf{q}_1 + 2\mathbf{q}_2 = (2, 2, 2, 2) + (1, -1, 1, -1) = (3, 1, 3, 1)$. Error: $\mathbf{e} = \mathbf{b} - \mathbf{p} = (1, -1, -1, 1)$.
>
> Checks: $\mathbf{q}_1^{\mathsf T}\mathbf{e} = \tfrac12(1 - 1 - 1 + 1) = 0$ and $\mathbf{q}_2^{\mathsf T}\mathbf{e} = \tfrac12(1 + 1 - 1 - 1) = 0$. Pythagoras: $\lVert\mathbf{b}\rVert^2 = 16 + 0 + 4 + 4 = 24$, $\lVert\mathbf{p}\rVert^2 = 9 + 1 + 9 + 1 = 20 = 4^2 + 2^2$ (the squared length of $\mathbf{p}$ is the sum of the squared coefficients, by Theorem 9.2), and $\lVert\mathbf{e}\rVert^2 = 4$; indeed $20 + 4 = 24$.
>
> The projection matrix is $P = \mathbf{q}_1\mathbf{q}_1^{\mathsf T} + \mathbf{q}_2\mathbf{q}_2^{\mathsf T}$. Here $\mathbf{q}_1\mathbf{q}_1^{\mathsf T}$ is $\tfrac14$ times the 4 by 4 matrix of ones, and $\mathbf{q}_2\mathbf{q}_2^{\mathsf T} = \dfrac14\begin{bmatrix} 1 & -1 & 1 & -1\\ -1 & 1 & -1 & 1\\ 1 & -1 & 1 & -1\\ -1 & 1 & -1 & 1\end{bmatrix}$. In the sum the entries with opposite signs cancel and the others double: $P = \dfrac12\begin{bmatrix} 1 & 0 & 1 & 0\\ 0 & 1 & 0 & 1\\ 1 & 0 & 1 & 0\\ 0 & 1 & 0 & 1\end{bmatrix}$.
>
> Read it: $P\mathbf{b}$ replaces the first and third components by their average and the second and fourth by theirs. Here $\tfrac{4 + 2}{2} = 3$ and $\tfrac{0 + 2}{2} = 1$, giving $(3, 1, 3, 1)$ again. The plane consists of the vectors of the form $(s, t, s, t)$, and the nearest one to $\mathbf{b}$ averages within each pair.

### Least squares with an orthonormal basis

If the columns of $A$ in a least squares problem happen to be orthonormal, the best coefficients are just $\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$. More often they are only orthogonal, not unit vectors, and then the normal equations have a diagonal matrix: each coefficient is $\hat{x}_i = \mathbf{a}_i^{\mathsf T}\mathbf{b}/\mathbf{a}_i^{\mathsf T}\mathbf{a}_i$, a projection onto a single line, and the unknowns decouple. Exercise 12 of Chapter 8 showed this for a line fit with times centred at zero, where the column of times is orthogonal to the column of ones. Sections 9.5 and 9.6 turn that lucky accident into a method: first make the columns orthonormal, then project.

## 9.5 The Gram–Schmidt process

### The problem

We are given independent vectors $\mathbf{a}_1, \ldots, \mathbf{a}_n$, the columns of some matrix $A$: perhaps the column of ones and the column of times in a line fit, perhaps three vectors spanning a subspace of $\mathbf{R}^{12}$. They are a perfectly good basis of their span, but not an orthonormal one. We want orthonormal vectors $\mathbf{q}_1, \ldots, \mathbf{q}_n$ that span **the same space**.

Lecture 17 is careful to say what kind of calculation this is. It resembles elimination, in that it combines columns step by step, but the goal is different: elimination aimed at a triangular matrix, while this process aims at orthonormal columns. The two names attached to it are Jørgen Pedersen Gram and Erhard Schmidt. (The transcript of the lecture spells the first name "Graham".) Strang jokes that there is only one idea, that Gram had it, and that Schmidt's contribution was to divide by the length. There is indeed only one idea, and we already know it.

### Two vectors: subtract the projection

Start with two independent vectors $\mathbf{a}$ and $\mathbf{b}$, in the plane or in twelve dimensions. The first direction is fine as it is, so keep it: $\mathbf{A} = \mathbf{a}$. The second direction is the trouble, because $\mathbf{b}$ is not perpendicular to $\mathbf{A}$. We want the part of $\mathbf{b}$ that is perpendicular to $\mathbf{A}$, and Chapter 8 produced exactly that: project $\mathbf{b}$ onto the line through $\mathbf{A}$, and keep the *error*, not the projection.

$$
\mathbf{B} = \mathbf{b} - \frac{\mathbf{A}^{\mathsf T}\mathbf{b}}{\mathbf{A}^{\mathsf T}\mathbf{A}}\,\mathbf{A} .
$$

This is the vector $\mathbf{e}$ of Section 8.6, with $\mathbf{A}$ in the role of $\mathbf{a}$. It is perpendicular to $\mathbf{A}$, and the check takes one line, as in the lecture:

$$
\mathbf{A}^{\mathsf T}\mathbf{B} = \mathbf{A}^{\mathsf T}\mathbf{b} - \frac{\mathbf{A}^{\mathsf T}\mathbf{b}}{\mathbf{A}^{\mathsf T}\mathbf{A}}\,\mathbf{A}^{\mathsf T}\mathbf{A} = \mathbf{A}^{\mathsf T}\mathbf{b} - \mathbf{A}^{\mathsf T}\mathbf{b} = 0 .
$$

And $\mathbf{B}$ is not zero: if it were, $\mathbf{b}$ would be a multiple of $\mathbf{a}$, and the two vectors would not be independent. Now Schmidt's step: divide by the lengths,

$$
\mathbf{q}_1 = \frac{\mathbf{A}}{\lVert\mathbf{A}\rVert}, \qquad \mathbf{q}_2 = \frac{\mathbf{B}}{\lVert\mathbf{B}\rVert} .
$$

The span has not changed. $\mathbf{B}$ is a combination of $\mathbf{b}$ and $\mathbf{a}$, and conversely $\mathbf{b} = \mathbf{B} + (\text{multiple of }\mathbf{a})$; scaling by nonzero numbers changes no span. So $\mathbf{q}_1, \mathbf{q}_2$ span the same plane as $\mathbf{a}, \mathbf{b}$, with a better basis.

Here is the interactive version of these steps in the plane. Drag $\mathbf{a}$ and $\mathbf{b}$, then press **Next step** to go through the process one move at a time: normalise $\mathbf{a}$; project $\mathbf{b}$ onto $\mathbf{q}_1$; subtract the projection to get $\mathbf{B}$; normalise $\mathbf{B}$. The default vectors are $\mathbf{a} = (4, 3)$ and $\mathbf{b} = (1, 3)$. Then $\mathbf{q}_1 = (\tfrac45, \tfrac35)$, the projection coefficient is $\mathbf{q}_1^{\mathsf T}\mathbf{b} = \tfrac45 + \tfrac95 = \tfrac{13}{5}$, $\mathbf{B} = (1, 3) - \tfrac{13}{5}(\tfrac45, \tfrac35) = (-\tfrac{27}{25}, \tfrac{36}{25})$, $\lVert\mathbf{B}\rVert = \tfrac95$ and $\mathbf{q}_2 = (-\tfrac35, \tfrac45)$. Try dragging $\mathbf{b}$ toward the line through $\mathbf{a}$: $\mathbf{B}$ shrinks, and when $\mathbf{b}$ lands on the line the process has nothing left to normalise.

<!-- visual:i9-1 -->

### Three vectors, and the general step

With a third independent vector $\mathbf{c}$ the idea is the same: from $\mathbf{c}$, subtract its components in the directions already built.

$$
\mathbf{C} = \mathbf{c} - \frac{\mathbf{A}^{\mathsf T}\mathbf{c}}{\mathbf{A}^{\mathsf T}\mathbf{A}}\,\mathbf{A} - \frac{\mathbf{B}^{\mathsf T}\mathbf{c}}{\mathbf{B}^{\mathsf T}\mathbf{B}}\,\mathbf{B}, \qquad \mathbf{q}_3 = \frac{\mathbf{C}}{\lVert\mathbf{C}\rVert} .
$$

To see that $\mathbf{C}$ is perpendicular to $\mathbf{A}$, dot with $\mathbf{A}$: the first two terms cancel exactly as before, and the third term contributes nothing because $\mathbf{A}^{\mathsf T}\mathbf{B} = 0$. The same argument with $\mathbf{B}$ shows $\mathbf{B}^{\mathsf T}\mathbf{C} = 0$. This is where the earlier orthogonality pays off: the subtractions do not interfere with each other. (The subtracted part is the projection of $\mathbf{c}$ onto the plane of $\mathbf{A}$ and $\mathbf{B}$, computed with an orthogonal basis as in Section 9.4.) Lecture 17 describes this as the typical homework or quiz problem: given two or three vectors, make them orthonormal.

Since $\mathbf{q}_1 = \mathbf{A}/\lVert\mathbf{A}\rVert$, the term $\frac{\mathbf{A}^{\mathsf T}\mathbf{c}}{\mathbf{A}^{\mathsf T}\mathbf{A}}\mathbf{A}$ equals $(\mathbf{q}_1^{\mathsf T}\mathbf{c})\mathbf{q}_1$, and similarly for $\mathbf{B}$. That gives the form in ZoomNotes, convenient when the $\mathbf{q}$'s are computed as you go: at step $j$,

$$
\mathbf{A}_j = \mathbf{a}_j - (\mathbf{q}_1^{\mathsf T}\mathbf{a}_j)\,\mathbf{q}_1 - \cdots - (\mathbf{q}_{j-1}^{\mathsf T}\mathbf{a}_j)\,\mathbf{q}_{j-1}, \qquad \mathbf{q}_j = \frac{\mathbf{A}_j}{\lVert\mathbf{A}_j\rVert} .
$$

As a procedure (the course posts a MATLAB version; the verification script of this chapter runs the same steps in Python):

```
for j = 1, ..., n:
    v = a_j
    for i = 1, ..., j-1:
        r_ij = q_i^T a_j          (the component of a_j along q_i)
        v = v - r_ij q_i          (subtract it)
    r_jj = ||v||                  (if r_jj = 0, a_j depends on a_1..a_(j-1): stop)
    q_j = v / r_jj
```

> **Theorem 9.4 (Gram–Schmidt)**
>
> If $\mathbf{a}_1, \ldots, \mathbf{a}_n$ are independent, the process never divides by zero, and it produces orthonormal vectors $\mathbf{q}_1, \ldots, \mathbf{q}_n$ such that, for every $k$, the vectors $\mathbf{q}_1, \ldots, \mathbf{q}_k$ span the same subspace as $\mathbf{a}_1, \ldots, \mathbf{a}_k$.

**Proof** (by induction on $k$). For $k = 1$: $\mathbf{a}_1 \neq \mathbf{0}$ (independent vectors are nonzero), so $\mathbf{q}_1 = \mathbf{a}_1/\lVert\mathbf{a}_1\rVert$ is a unit vector with the same span. Suppose the statement holds for $k - 1$. Then $\mathbf{A}_k = \mathbf{a}_k - \sum_{i < k}(\mathbf{q}_i^{\mathsf T}\mathbf{a}_k)\mathbf{q}_i$.

*Orthogonality.* For $l < k$, using $\mathbf{q}_l^{\mathsf T}\mathbf{q}_i = 0$ for $i \neq l$ and $\mathbf{q}_l^{\mathsf T}\mathbf{q}_l = 1$: $\mathbf{q}_l^{\mathsf T}\mathbf{A}_k = \mathbf{q}_l^{\mathsf T}\mathbf{a}_k - \mathbf{q}_l^{\mathsf T}\mathbf{a}_k = 0$.

*No division by zero.* If $\mathbf{A}_k = \mathbf{0}$, then $\mathbf{a}_k$ is a combination of $\mathbf{q}_1, \ldots, \mathbf{q}_{k-1}$, hence (induction hypothesis) of $\mathbf{a}_1, \ldots, \mathbf{a}_{k-1}$, contradicting independence. So $\mathbf{q}_k = \mathbf{A}_k/\lVert\mathbf{A}_k\rVert$ is a unit vector orthogonal to $\mathbf{q}_1, \ldots, \mathbf{q}_{k-1}$.

*Same span.* $\mathbf{q}_k$ is a combination of $\mathbf{a}_k$ and $\mathbf{q}_1, \ldots, \mathbf{q}_{k-1}$, which lie in the span of $\mathbf{a}_1, \ldots, \mathbf{a}_k$. Conversely $\mathbf{a}_k = \lVert\mathbf{A}_k\rVert\mathbf{q}_k + \sum_{i < k}(\mathbf{q}_i^{\mathsf T}\mathbf{a}_k)\mathbf{q}_i$ lies in the span of the $\mathbf{q}$'s, and so do $\mathbf{a}_1, \ldots, \mathbf{a}_{k-1}$, by the induction hypothesis. So the two spans, each containing the other, are equal. ∎

The proof also shows what happens with **dependent** input, in two directions. If $\mathbf{A}_k = \mathbf{0}$ then $\mathbf{a}_k$ is a combination of the earlier vectors (the "no division by zero" step above). Conversely, suppose $\mathbf{a}_1, \ldots, \mathbf{a}_{k-1}$ were processed without trouble and $\mathbf{a}_k$ is a combination of them. Then $\mathbf{a}_k$ lies in the span of $\mathbf{q}_1, \ldots, \mathbf{q}_{k-1}$, so $\mathbf{a}_k = d_1\mathbf{q}_1 + \cdots + d_{k-1}\mathbf{q}_{k-1}$; dotting with $\mathbf{q}_l$ gives $d_l = \mathbf{q}_l^{\mathsf T}\mathbf{a}_k$, which makes $\mathbf{A}_k = \mathbf{a}_k - \sum_{i<k} d_i\mathbf{q}_i = \mathbf{0}$. So the first vector that is a combination of the earlier ones produces exactly $\mathbf{A}_k = \mathbf{0}$, and the process stops there. Gram–Schmidt therefore doubles as a test for independence (Exercise 17). In floating-point arithmetic the test needs care, because a nearly dependent vector leaves a tiny $\mathbf{A}_k$ made mostly of rounding errors.

> **Worked example 9.4: Gram–Schmidt in R^3**
>
> Orthonormalise $\mathbf{a} = (2, 3, 6)$, $\mathbf{b} = (10, 8, 9)$, $\mathbf{c} = (17, 1, 2)$.
>
> Step 1. $\lVert\mathbf{a}\rVert^2 = 4 + 9 + 36 = 49$, so $\lVert\mathbf{a}\rVert = 7$ and $\mathbf{q}_1 = \tfrac17(2, 3, 6)$.
>
> Step 2. $\mathbf{q}_1^{\mathsf T}\mathbf{b} = \tfrac17(20 + 24 + 54) = \tfrac{98}{7} = 14$. So $\mathbf{B} = \mathbf{b} - 14\mathbf{q}_1 = (10, 8, 9) - 2(2, 3, 6) = (6, 2, -3)$. Check $\mathbf{a}^{\mathsf T}\mathbf{B} = 12 + 6 - 18 = 0$. Then $\lVert\mathbf{B}\rVert^2 = 36 + 4 + 9 = 49$ and $\mathbf{q}_2 = \tfrac17(6, 2, -3)$.
>
> Step 3. $\mathbf{q}_1^{\mathsf T}\mathbf{c} = \tfrac17(34 + 3 + 12) = 7$ and $\mathbf{q}_2^{\mathsf T}\mathbf{c} = \tfrac17(102 + 2 - 6) = 14$. So $\mathbf{C} = \mathbf{c} - 7\mathbf{q}_1 - 14\mathbf{q}_2 = (17, 1, 2) - (2, 3, 6) - (12, 4, -6) = (3, -6, 2)$. Checks: $\mathbf{a}^{\mathsf T}\mathbf{C} = 6 - 18 + 12 = 0$ and $\mathbf{B}^{\mathsf T}\mathbf{C} = 18 - 12 - 6 = 0$. Then $\lVert\mathbf{C}\rVert^2 = 9 + 36 + 4 = 49$ and $\mathbf{q}_3 = \tfrac17(3, -6, 2)$.
>
> The result is the orthogonal matrix $Q$ of Worked example 9.2. The numbers were chosen so that every length is 7, which hides the square roots that usually appear. Keep the six numbers computed along the way: $\lVert\mathbf{a}\rVert = 7$; $\mathbf{q}_1^{\mathsf T}\mathbf{b} = 14$ and $\lVert\mathbf{B}\rVert = 7$; $\mathbf{q}_1^{\mathsf T}\mathbf{c} = 7$, $\mathbf{q}_2^{\mathsf T}\mathbf{c} = 14$ and $\lVert\mathbf{C}\rVert = 7$. Section 9.6 puts them into a matrix.

The 3-vector version of the step-through below does the same arithmetic for any three vectors you type in. It starts with this example; a preset with the vectors $(1, 0, 1)$, $(2, 1, 0)$, $(1, 1, 1)$ shows the usual square roots, and a preset with dependent vectors shows the process stopping.

<!-- visual:i9-2 -->

## 9.6 A = QR

### Gram–Schmidt as a factorisation

Elimination turned out to be a matrix factorisation, $A = LU$. Lecture 17 ends by doing the same for Gram–Schmidt: nobody who works in linear algebra writes out the formulas each time; they write down the connection between $A$ and $Q$. The connection comes from reading the process backwards. Each original vector is a combination of the $\mathbf{q}$'s built so far:

$$
\mathbf{a}_j = (\mathbf{q}_1^{\mathsf T}\mathbf{a}_j)\,\mathbf{q}_1 + \cdots + (\mathbf{q}_{j-1}^{\mathsf T}\mathbf{a}_j)\,\mathbf{q}_{j-1} + \lVert\mathbf{A}_j\rVert\,\mathbf{q}_j .
$$

Only $\mathbf{q}_1, \ldots, \mathbf{q}_j$ appear, never the later ones. Collecting the coefficients into a matrix $R$, column $j$ of $R$ holds the coefficients of $\mathbf{a}_j$:

$$
A = \begin{bmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \cdots & \mathbf{a}_n\end{bmatrix} = \begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2 & \cdots & \mathbf{q}_n\end{bmatrix}\begin{bmatrix} r_{11} & r_{12} & \cdots & r_{1n}\\ 0 & r_{22} & \cdots & r_{2n}\\ \vdots & & \ddots & \vdots\\ 0 & 0 & \cdots & r_{nn}\end{bmatrix} = QR,
$$

with $r_{ij} = \mathbf{q}_i^{\mathsf T}\mathbf{a}_j$ above the diagonal and $r_{jj} = \lVert\mathbf{A}_j\rVert > 0$ on it. The zeros below the diagonal are the whole point. As Strang explains, $r_{ij}$ with $i > j$ would be $\mathbf{q}_i^{\mathsf T}\mathbf{a}_j$, and Gram–Schmidt constructed each later $\mathbf{q}_i$ to be perpendicular to all the earlier vectors, so these entries vanish. Since $Q^{\mathsf T}Q = I$, the whole matrix $R$ can also be computed in one stroke: $Q^{\mathsf T}A = Q^{\mathsf T}QR = R$.

> **Theorem 9.5 (A = QR)**
>
> Every $m$ by $n$ matrix $A$ with independent columns can be factored as $A = QR$, where $Q$ is $m$ by $n$ with orthonormal columns spanning $C(A)$, and $R = Q^{\mathsf T}A$ is $n$ by $n$, upper triangular, with positive diagonal entries (so $R$ is invertible). With these sign conventions the factors are unique.

**Proof.** Existence: run Gram–Schmidt (Theorem 9.4) and read off $R$ as above; $C(Q) = C(A)$ because the spans agree at every step. $R$ is triangular with nonzero diagonal, so it is invertible (Chapter 2: its pivots are its diagonal entries). Uniqueness is Exercise 12. ∎

For Worked example 9.4 the six numbers fill the upper triangle:

$$
\begin{bmatrix} 2 & 10 & 17\\ 3 & 8 & 1\\ 6 & 9 & 2\end{bmatrix} = \frac17\begin{bmatrix} 2 & 6 & 3\\ 3 & 2 & -6\\ 6 & -3 & 2\end{bmatrix}\begin{bmatrix} 7 & 14 & 7\\ 0 & 7 & 14\\ 0 & 0 & 7\end{bmatrix} .
$$

Check the third column: $7\mathbf{q}_1 + 14\mathbf{q}_2 + 7\mathbf{q}_3 = (2, 3, 6) + (12, 4, -6) + (3, -6, 2) = (17, 1, 2) = \mathbf{c}$. Column $j$ of $R$ says how to rebuild $\mathbf{a}_j$ from $\mathbf{q}_1, \ldots, \mathbf{q}_j$.

> **Worked example 9.5: least squares by QR**
>
> Redo the line fit of Worked example 8.5, points $(0, 1)$, $(1, 1)$, $(2, 2)$, $(3, 4)$, with $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}$ and $\mathbf{b} = (1, 1, 2, 4)$.
>
> Gram–Schmidt on the columns. $\mathbf{a}_1 = (1, 1, 1, 1)$ has length 2, so $\mathbf{q}_1 = \tfrac12(1, 1, 1, 1)$ and $r_{11} = 2$. Next $r_{12} = \mathbf{q}_1^{\mathsf T}\mathbf{a}_2 = \tfrac12(0 + 1 + 2 + 3) = 3$, and $\mathbf{A}_2 = \mathbf{a}_2 - 3\mathbf{q}_1 = (0, 1, 2, 3) - (1.5, 1.5, 1.5, 1.5) = (-1.5, -0.5, 0.5, 1.5)$. Its squared length is $2.25 + 0.25 + 0.25 + 2.25 = 5$, so $r_{22} = \sqrt{5}$ and $\mathbf{q}_2 = \tfrac{1}{2\sqrt{5}}(-3, -1, 1, 3)$.
>
> So $A = QR$ with $Q = \begin{bmatrix} \tfrac12 & -\tfrac{3}{2\sqrt5}\\ \tfrac12 & -\tfrac{1}{2\sqrt5}\\ \tfrac12 & \tfrac{1}{2\sqrt5}\\ \tfrac12 & \tfrac{3}{2\sqrt5}\end{bmatrix}$ and $R = \begin{bmatrix} 2 & 3\\ 0 & \sqrt{5}\end{bmatrix}$. (Check one entry: row 4 of $QR$ is $(\tfrac12\cdot 2,\ \tfrac12\cdot 3 + \tfrac{3}{2\sqrt5}\cdot\sqrt5) = (1, 3)$, the last row of $A$.)
>
> Least squares. Substituting $A = QR$ into the normal equations gives $R^{\mathsf T}Q^{\mathsf T}QR\hat{\mathbf{x}} = R^{\mathsf T}Q^{\mathsf T}\mathbf{b}$, that is $R^{\mathsf T}R\hat{\mathbf{x}} = R^{\mathsf T}Q^{\mathsf T}\mathbf{b}$, and since $R^{\mathsf T}$ is invertible, $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$. Here $Q^{\mathsf T}\mathbf{b} = (\tfrac12(1 + 1 + 2 + 4),\ \tfrac{1}{2\sqrt5}(-3 - 1 + 2 + 12)) = (4, \sqrt5)$.
>
> Back substitution: $\sqrt5\,\hat{D} = \sqrt5$ gives $\hat{D} = 1$; then $2\hat{C} + 3 = 4$ gives $\hat{C} = \tfrac12$. The best line is $b = \tfrac12 + t$, the same answer as Chapter 8, found without forming $A^{\mathsf T}A$.
>
> Notice what Gram–Schmidt did to the column of times: it subtracted their mean $\bar{t} = 1.5$. The new column $(-1.5, -0.5, 0.5, 1.5)$ is the centred times, orthogonal to the column of ones, which is exactly the trick of Exercise 12 in Chapter 8.

Worked example 9.5 is the computation behind Exam 2's question about $A = QR$: in terms of $Q$, $R$ and $\mathbf{b}$, the least squares solution is $\hat{\mathbf{x}} = R^{-1}Q^{\mathsf T}\mathbf{b}$ and the projection is $\mathbf{p} = A\hat{\mathbf{x}} = QRR^{-1}Q^{\mathsf T}\mathbf{b} = QQ^{\mathsf T}\mathbf{b}$, with the reminder from the exam solutions that $QQ^{\mathsf T}$ is not the identity in general. In practice one never inverts $R$: one solves $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$ by back substitution, which is cheap because $R$ is triangular. Notice also that $A^{\mathsf T}A = R^{\mathsf T}R$: the symmetric matrix of the normal equations has been factored into a lower triangular matrix times its transpose. This is the symmetric factorisation $LDL^{\mathsf T}$ of Theorem 3.8 with the diagonal matrix $D$ split evenly between the two factors. Here $A^{\mathsf T}A = \begin{bmatrix} 4 & 6\\ 6 & 14\end{bmatrix}$ has pivots 4 and $14 - 9 = 5$, and the diagonal of $R$ holds their square roots, 2 and $\sqrt5$.

### Practical remarks

**Signs and scaling.** Software computes QR by other means and may return some diagonal entries of $R$ negative, with the corresponding columns of $Q$ flipped. Both answers are correct; the uniqueness in Theorem 9.5 holds only once the signs of the diagonal are fixed. Problem Set 6 factors the 4 by 4 matrix with columns $(1, -1, 0, 0)$, $(0, 1, -1, 0)$, $(0, 0, 1, -1)$, $(0, 0, 0, 1)$ with MATLAB's `qr` and then rescales the columns of $Q$ to the integer vectors $(1, -1, 0, 0)$, $(1, 1, -2, 0)$, $(1, 1, 1, -3)$, $(1, 1, 1, 1)$: orthogonal directions are what matter, lengths and signs are conventions.

**The full factorisation.** For an $m$ by $n$ matrix with $m > n$, software can also return a square $m$ by $m$ orthogonal matrix $\begin{bmatrix} Q_1 & Q_2\end{bmatrix}$ and an $m$ by $n$ matrix $\begin{bmatrix} R\\ 0\end{bmatrix}$. Problem Set 6 asks what the extra columns are. The $n$ columns of $Q_1$ are an orthonormal basis of the column space, and the $m - n$ columns of $Q_2$ are orthonormal and perpendicular to the column space, so they are an orthonormal basis of the left nullspace $N(A^{\mathsf T})$ (its dimension is $m - n$, by Chapter 6). Exercise 11 completes such a factorisation by hand.

### Least squares by rotating the problem

The full factorisation gives a second route to $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$ that never mentions the normal equations. It uses only Theorem 9.2: an orthogonal matrix does not change lengths. Write $Q_{\text{full}} = \begin{bmatrix} Q_1 & Q_2\end{bmatrix}$, so that $Q_{\text{full}}^{\mathsf T}A = \begin{bmatrix} R\\ 0\end{bmatrix}$ and $Q_{\text{full}}^{\mathsf T}\mathbf{b}$ has the two parts $Q_1^{\mathsf T}\mathbf{b}$ and $Q_2^{\mathsf T}\mathbf{b}$. For every $\mathbf{x}$,

$$
\lVert A\mathbf{x} - \mathbf{b}\rVert^2 = \lVert Q_{\text{full}}^{\mathsf T}(A\mathbf{x} - \mathbf{b})\rVert^2 = \lVert R\mathbf{x} - Q_1^{\mathsf T}\mathbf{b}\rVert^2 + \lVert Q_2^{\mathsf T}\mathbf{b}\rVert^2 .
$$

The second term does not involve $\mathbf{x}$ at all: no choice of $\mathbf{x}$ can reduce it. The first term is zero exactly when $R\mathbf{x} = Q_1^{\mathsf T}\mathbf{b}$, which has exactly one solution because $R$ is invertible. So that solution is $\hat{\mathbf{x}}$, and the smallest possible sum of squared errors is $\lVert Q_2^{\mathsf T}\mathbf{b}\rVert^2 = \lVert\mathbf{b}\rVert^2 - \lVert Q_1^{\mathsf T}\mathbf{b}\rVert^2$; the last step is Theorem 9.2 once more, applied to $Q_{\text{full}}^{\mathsf T}\mathbf{b}$. The rotation has split $\mathbf{b}$ into a part the model can match and a part it can never reach.

In Worked example 9.5, $\lVert\mathbf{b}\rVert^2 = 1 + 1 + 4 + 16 = 22$ and $\lVert Q^{\mathsf T}\mathbf{b}\rVert^2 = 4^2 + (\sqrt5)^2 = 21$, so the smallest sum of squared errors is $22 - 21 = 1$. Chapter 8 found the same value from the errors $\tfrac12, -\tfrac12, -\tfrac12, \tfrac12$ of the line $b = \tfrac12 + t$. Exercise 16 uses this shortcut.

> **Beyond the course: Gram–Schmidt in floating point**
>
> Computed exactly, the formulas above are flawless. In floating-point arithmetic the version that computes every $r_{ij} = \mathbf{q}_i^{\mathsf T}\mathbf{a}_j$ from the *original* $\mathbf{a}_j$ ("classical" Gram–Schmidt) can lose orthogonality badly when the columns are nearly dependent. A small rearrangement, computing $r_{ij} = \mathbf{q}_i^{\mathsf T}\mathbf{v}$ from the *partly reduced* vector $\mathbf{v}$ inside the loop ("modified" Gram–Schmidt), is mathematically identical and numerically much better. Library routines usually avoid Gram–Schmidt altogether and build $Q$ from reflections $I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$ (Householder's method), which are orthogonal by construction (Exercise 4).
>
> Nearly dependent columns also explain why least squares software usually factors $A$ itself, for instance as $A = QR$, rather than forming $A^{\mathsf T}A$. Take $A = \begin{bmatrix} 1 & 1\\ \delta & 0\\ 0 & \delta\end{bmatrix}$ with $\delta = 10^{-8}$; its columns are independent. Exactly, $A^{\mathsf T}A = \begin{bmatrix} 1 + \delta^2 & 1\\ 1 & 1 + \delta^2\end{bmatrix}$. But standard double precision keeps about 16 significant digits, so $1 + 10^{-16}$ is rounded to exactly 1: the computed $A^{\mathsf T}A$ is the singular matrix of ones, and the normal equations cannot be solved at all. A QR factorisation computed from $A$ keeps the information. Its $r_{22}$ is about $1.414\times 10^{-8}$ in size (that is, $\sqrt2\,\delta$), and for $\mathbf{b} = (2, \delta, \delta)$ back substitution returns $\hat{\mathbf{x}} = (1, 1)$ (the chapter's check agrees with it to within $10^{-14}$). The columns are nearly dependent, so for a right-hand side that is not an exact combination of them even QR cannot be expected to give full accuracy, but it does not throw the information away before the solving starts.

## 9.7 Orthogonal functions: a first look at Fourier series

The expansion formula $\mathbf{v} = \sum(\mathbf{q}_i^{\mathsf T}\mathbf{v})\mathbf{q}_i$ needs nothing but an inner product and an orthogonal basis. Lecture 24 uses this to step out of $\mathbf{R}^n$ altogether, and Chapter 12 will return to it in depth; here is the first look.

Joseph Fourier's idea was to treat a function $f(x)$ as a vector and to expand it in the basis

$$
1, \quad \cos x, \quad \sin x, \quad \cos 2x, \quad \sin 2x, \quad \ldots
$$

There are infinitely many basis functions, because the space of functions is infinite dimensional. All of them repeat every $2\pi$, so the functions we expand are periodic with period $2\pi$, and it is enough to look at the interval from 0 to $2\pi$.

What replaces the dot product? For vectors, $\mathbf{v}^{\mathsf T}\mathbf{w} = v_1w_1 + \cdots + v_nw_n$: multiply component by component and add. A function has a component at every point $x$, a whole continuum of them, and the continuous version of adding is integrating. So the **inner product** of two functions is

$$
(f, g) = \int_0^{2\pi} f(x)\,g(x)\,dx ,
$$

and $f$ and $g$ are orthogonal when this integral is zero. Lecture 24 checks one pair: $\int_0^{2\pi}\sin x\cos x\,dx = \big[\tfrac12\sin^2 x\big]_0^{2\pi} = 0$. With trigonometric identities every pair of different basis functions turns out orthogonal; for example $\cos x\cos 2x = \tfrac12(\cos x + \cos 3x)$, and both terms integrate to zero over a full period.

The basis is orthogonal but not orthonormal. The squared lengths are $(1, 1) = \int_0^{2\pi}1\,dx = 2\pi$ and $(\cos x, \cos x) = \int_0^{2\pi}\cos^2 x\,dx = \pi$ (because $\cos^2 x = \tfrac12 + \tfrac12\cos 2x$), and likewise $\pi$ for every $\cos kx$ and $\sin kx$ with $k \ge 1$. (Strang calls the basis orthonormal in passing, then divides by exactly these numbers.)

Now expand $f(x) = a_0 + a_1\cos x + b_1\sin x + a_2\cos 2x + b_2\sin 2x + \cdots$ and find the coefficients the way we found $c_i = \mathbf{q}_i^{\mathsf T}\mathbf{v}$: take the inner product of both sides with one basis function. "Take the inner product with $\cos x$" means, in calculus words, multiply by $\cos x$ and integrate. On the right every term dies by orthogonality except $a_1\int_0^{2\pi}\cos^2 x\,dx = \pi a_1$ (this treats the infinite sum like a finite one and integrates it term by term; Chapter 12 justifies that, and here we take it on trust). The same step with $\cos kx$ in place of $\cos x$ gives $\pi a_k$. So

$$
a_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\cos kx\,dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\sin kx\,dx, \qquad a_0 = \frac{1}{2\pi}\int_0^{2\pi} f(x)\,dx .
$$

The last formula says that the constant term is the **average value** of $f$, just as Lecture 24 predicts; it is the projection of $f$ onto the constant function, exactly as the average of the pulse readings in Chapter 8 was the projection onto $(1, 1, 1)$. Each coefficient is "inner product with the basis function, divided by its squared length", the formula $\mathbf{a}^{\mathsf T}\mathbf{b}/\mathbf{a}^{\mathsf T}\mathbf{a}$ of Section 8.6.

> **Worked example 9.6: the Fourier coefficients of a square wave**
>
> Let $f(x) = 1$ for $0 < x < \pi$ and $f(x) = -1$ for $\pi < x < 2\pi$, repeated with period $2\pi$.
>
> Average: $a_0 = \tfrac{1}{2\pi}(\pi - \pi) = 0$. Cosine coefficients: $\int_0^{\pi}\cos kx\,dx = 0$ and $\int_{\pi}^{2\pi}\cos kx\,dx = 0$ for $k \ge 1$, so every $a_k = 0$.
>
> Sine coefficients: $\int_0^{\pi}\sin kx\,dx = \tfrac{1 - \cos k\pi}{k}$ and $\int_{\pi}^{2\pi}\sin kx\,dx = \tfrac{\cos k\pi - 1}{k}$, so $b_k = \tfrac1\pi\cdot\tfrac{2(1 - \cos k\pi)}{k}$. For even $k$, $\cos k\pi = 1$ and $b_k = 0$; for odd $k$, $\cos k\pi = -1$ and $b_k = \tfrac{4}{k\pi}$.
>
> So $f(x) = \tfrac{4}{\pi}\big(\sin x + \tfrac13\sin 3x + \tfrac15\sin 5x + \cdots\big)$, at every $x$ except the jumps at $0, \pi, 2\pi$, where every sine is zero and the series gives 0, halfway between $-1$ and $1$.
>
> Each new term is the projection onto one more orthogonal direction, so the error can only shrink. By Pythagoras, the squared length of the error after keeping the terms up to $\sin kx$ is $\lVert f\rVert^2$ minus the squared lengths of the kept projections, $\pi b_k^2 = \tfrac{16}{k^2\pi}$ each. With $\lVert f\rVert^2 = \int_0^{2\pi}1\,dx = 2\pi \approx 6.283$: one term leaves $2\pi - \tfrac{16}{\pi} \approx 1.190$; two terms leave $2\pi - \tfrac{16}{\pi}(1 + \tfrac19) \approx 0.624$; three terms leave $2\pi - \tfrac{16}{\pi}(1 + \tfrac19 + \tfrac{1}{25}) \approx 0.421$.

The figure below plots the square wave and these three partial sums. Away from the jumps they settle down onto $\pm 1$, while near each jump an overshoot remains.

<!-- visual:f9-3 -->

> **Beyond the course: Gram–Schmidt on polynomials**
>
> The Gram–Schmidt process works in any space with an inner product. Take the functions $1, x, x^2$ on the interval from $-1$ to 1, with $(f, g) = \int_{-1}^{1}f(x)g(x)\,dx$. The function 1 is kept. Next, $(x, 1) = 0$ already, so $x$ is kept too. Then $(x^2, 1) = \tfrac23$, $(1, 1) = 2$ and $(x^2, x) = 0$, so the third function is $x^2 - \tfrac{2/3}{2}\cdot 1 = x^2 - \tfrac13$. These are (up to scaling) the first Legendre polynomials, used in numerical integration and in physics. The projection of $x^3$ onto their span is $\tfrac35x$ (Exercise 15), so $x^3 - \tfrac35x$ is the next one.

## 9.8 Exercises

1. **(Computation)** Let $\mathbf{u}_1 = \tfrac12(1, 1, 1, 1)$, $\mathbf{u}_2 = \tfrac12(1, 1, -1, -1)$, $\mathbf{u}_3 = \tfrac{1}{\sqrt2}(1, -1, 0, 0)$. (a) Show that they are orthonormal. (b) With $Q = \begin{bmatrix} \mathbf{u}_1 & \mathbf{u}_2 & \mathbf{u}_3\end{bmatrix}$, compute $Q^{\mathsf T}Q$ and $QQ^{\mathsf T}$. (c) Find a unit vector $\mathbf{u}_4$ that completes an orthonormal basis of $\mathbf{R}^4$, and check that $QQ^{\mathsf T} + \mathbf{u}_4\mathbf{u}_4^{\mathsf T} = I$.
2. **(Computation)** For the orthogonal matrix $Q = \tfrac17\begin{bmatrix} 2 & 6 & 3\\ 3 & 2 & -6\\ 6 & -3 & 2\end{bmatrix}$, write down $Q^{-1}$ without any elimination, solve $Q\mathbf{x} = (7, 0, 7)$, and check that $\lVert\mathbf{x}\rVert = \lVert(7, 0, 7)\rVert$.
3. **(Proof)** (a) Let $Q$ be a square matrix with $\lVert Q\mathbf{x}\rVert = \lVert\mathbf{x}\rVert$ for every $\mathbf{x}$. Prove that $Q^{\mathsf T}Q = I$. (Expand $\lVert Q(\mathbf{x} + \mathbf{y})\rVert^2 = \lVert\mathbf{x} + \mathbf{y}\rVert^2$.) (b) Prove that an orthogonal matrix preserves the angle between any two nonzero vectors.
4. **(Proof)** Let $\mathbf{u}$ be a unit vector in $\mathbf{R}^n$ and $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$. (a) Show that $H$ is symmetric and orthogonal, and that $H^2 = I$. (b) Show that $H\mathbf{u} = -\mathbf{u}$ and $H\mathbf{w} = \mathbf{w}$ for every $\mathbf{w}$ perpendicular to $\mathbf{u}$, so $H$ is the reflection across the plane perpendicular to $\mathbf{u}$. (c) Compute $H$ for $\mathbf{u} = \tfrac17(2, 3, 6)$ and check $H\mathbf{u} = -\mathbf{u}$.
5. **(Concept)** True or false? Give a reason or a counterexample. (a) If $Q$ has orthonormal columns, then $QQ^{\mathsf T} = I$. (b) Every permutation matrix is an orthogonal matrix. (c) If $Q$ is orthogonal, so are $-Q$, $Q^{\mathsf T}$ and $Q^2$. (d) If $Q_1$ and $Q_2$ are orthogonal, so is $Q_1 + Q_2$. (e) For every basis $\mathbf{a}_1, \mathbf{a}_2$ of $\mathbf{R}^2$, each vector $\mathbf{v}$ is the sum of its projections onto the lines through $\mathbf{a}_1$ and $\mathbf{a}_2$. (f) The matrix $\tfrac{1}{\sqrt2}\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ is a rotation.
6. **(Computation)** Let $Q_1 = \tfrac15\begin{bmatrix} 3 & -4\\ 4 & 3\end{bmatrix}$ and $Q_2 = \tfrac15\begin{bmatrix} 3 & 4\\ 4 & -3\end{bmatrix}$. (a) Which is a rotation and which a reflection? Find the angle of the rotation (to 0.01 degree) and the mirror line of the reflection. (b) Check that $Q_2^2 = I$. (c) Show that $Q_1Q_2$ is again a reflection.
7. **(Computation)** Use the Hadamard matrix $H_4$ of Section 9.3 to write $\mathbf{v} = (1, 2, 3, 4)$ as a combination of its columns. Which column is not needed? Check that the coefficients have the same sum of squares as $\mathbf{v}$.
8. **(Computation)** (Adapted from Exam 2.) In $\mathbf{R}^5$ let $\mathbf{q}_1 = \tfrac12(1, 1, 1, 1, 0)$ and $\mathbf{q}_2 = \tfrac12(1, -1, 1, -1, 0)$. (a) Check that they are orthonormal. (b) Project $\mathbf{b} = (3, 1, 4, 1, 5)$ onto their plane, writing $\mathbf{p}$ as a combination of $\mathbf{q}_1$ and $\mathbf{q}_2$. (c) Find $\mathbf{e}$ and verify $\lVert\mathbf{b}\rVert^2 = \lVert\mathbf{p}\rVert^2 + \lVert\mathbf{e}\rVert^2$.
9. **(Computation)** (Adapted from Problem Set 6.) Apply Gram–Schmidt to $\mathbf{a} = (1, 1, 0, 0)$, $\mathbf{b} = (1, 0, 1, 0)$, $\mathbf{c} = (1, 0, 0, 1)$. Show that both $\{\mathbf{a}, \mathbf{b}, \mathbf{c}\}$ and the resulting $\{\mathbf{q}_1, \mathbf{q}_2, \mathbf{q}_3\}$ are bases for the subspace of vectors perpendicular to $\mathbf{d} = (1, -1, -1, -1)$.
10. **(Computation)** Find the QR factorisation of $A = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix}$ by Gram–Schmidt. Then solve the least squares problem $A\hat{\mathbf{x}} \approx \mathbf{b} = (1, 1, 1)$ from $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$, and check the answer with the normal equations.
11. **(Concept)** (Adapted from Problem Set 6.) For the matrix $A$ of Exercise 10, find a unit vector $\mathbf{q}_3$ that makes $\begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2 & \mathbf{q}_3\end{bmatrix}$ an orthogonal matrix. Which fundamental subspace of $A$ does $\mathbf{q}_3$ span? Write the full factorisation $A = \begin{bmatrix} Q_1 & Q_2\end{bmatrix}\begin{bmatrix} R\\ 0\end{bmatrix}$.
12. **(Proof)** Suppose $A = Q_1R_1 = Q_2R_2$, where $Q_1, Q_2$ are $m$ by $n$ with orthonormal columns and $R_1, R_2$ are upper triangular with positive diagonal entries. (a) Show that $C(Q_1) = C(Q_2)$ and deduce $Q_2Q_2^{\mathsf T}Q_1 = Q_1$. (b) Show that $S = Q_2^{\mathsf T}Q_1$ is orthogonal and equals $R_2R_1^{-1}$, an upper triangular matrix with positive diagonal. (c) Prove that an orthogonal upper triangular matrix with positive diagonal is $I$, and conclude $Q_1 = Q_2$, $R_1 = R_2$.
13. **(Computation)** (Adapted from Exam 2.) The plane $x + y + z = 0$ contains $\mathbf{a} = (1, 0, -1)$ and $\mathbf{b} = (1, -1, 0)$, which are not orthogonal. (a) Use Gram–Schmidt to find an orthonormal basis of the plane. (b) Compute the projection matrix $QQ^{\mathsf T}$ onto the plane and compare it with $I - \tfrac13 J$, where $J$ is the 3 by 3 matrix of ones. (c) Starting instead from $(1, -1, 0)$ and $(0, 1, -1)$ gives a different orthonormal basis of the same plane. Does it give a different projection matrix?
14. **(Computation)** Find the Fourier coefficients of $f(x) = x$ on $0 < x < 2\pi$ (extended with period $2\pi$): show that $a_0 = \pi$, $a_k = 0$ and $b_k = -\tfrac2k$ for $k \ge 1$. Check the series at $x = \pi$.
15. **(Application)** (Beyond the course.) On the interval $-1 \le x \le 1$ with $(f, g) = \int_{-1}^1 f(x)g(x)\,dx$: (a) verify that $1$, $x$ and $x^2 - \tfrac13$ are orthogonal; (b) find the projection of $x^3$ onto their span, that is, the best least squares approximation of $x^3$ by a polynomial of degree at most 2; (c) compute the squared length of the error in two ways.
16. **(Application)** Fit a line $b = C + Dt$ to the points $(1, 1)$, $(2, 2)$, $(4, 2)$, $(5, 5)$ by QR: find $Q$ and $R$ for $A = \begin{bmatrix} \mathbf{1} & \mathbf{t}\end{bmatrix}$, compute $Q^{\mathsf T}\mathbf{b}$, solve $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$, and find the smallest sum of squared errors as $\lVert\mathbf{b}\rVert^2 - \lVert Q^{\mathsf T}\mathbf{b}\rVert^2$. Confirm with the normal equations.
17. **(Concept)** Run Gram–Schmidt on $\mathbf{a} = (1, 1, 0)$, $\mathbf{b} = (1, 2, 1)$, $\mathbf{c} = (0, 1, 1)$. Where does the process stop, and why? What does that tell you about the rank of $A = \begin{bmatrix} \mathbf{a} & \mathbf{b} & \mathbf{c}\end{bmatrix}$? Write $A = QR$ with a 3 by 2 matrix $Q$ and a 2 by 3 upper triangular $R$.

### Solutions

> **Solution 9.1**
>
> (a) $\mathbf{u}_1^{\mathsf T}\mathbf{u}_2 = \tfrac14(1 + 1 - 1 - 1) = 0$, $\mathbf{u}_1^{\mathsf T}\mathbf{u}_3 = \tfrac{1}{2\sqrt2}(1 - 1) = 0$, $\mathbf{u}_2^{\mathsf T}\mathbf{u}_3 = \tfrac{1}{2\sqrt2}(1 - 1) = 0$, and the squared lengths are $\tfrac44 = 1$, $\tfrac44 = 1$, $\tfrac22 = 1$.
>
> (b) $Q^{\mathsf T}Q = I$ (3 by 3), by (a). As a sum of columns times rows, $QQ^{\mathsf T} = \mathbf{u}_1\mathbf{u}_1^{\mathsf T} + \mathbf{u}_2\mathbf{u}_2^{\mathsf T} + \mathbf{u}_3\mathbf{u}_3^{\mathsf T}$. The first two add to $\tfrac12\begin{bmatrix} 1 & 1 & 0 & 0\\ 1 & 1 & 0 & 0\\ 0 & 0 & 1 & 1\\ 0 & 0 & 1 & 1\end{bmatrix}$ and the third is $\tfrac12\begin{bmatrix} 1 & -1 & 0 & 0\\ -1 & 1 & 0 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\end{bmatrix}$, so $QQ^{\mathsf T} = \begin{bmatrix} 1 & 0 & 0 & 0\\ 0 & 1 & 0 & 0\\ 0 & 0 & \tfrac12 & \tfrac12\\ 0 & 0 & \tfrac12 & \tfrac12\end{bmatrix}$, a projection of rank 3, not the identity.
>
> (c) $I - QQ^{\mathsf T}$ has the single nonzero block $\tfrac12\begin{bmatrix} 1 & -1\\ -1 & 1\end{bmatrix}$ in rows and columns 3, 4, which is $\mathbf{u}_4\mathbf{u}_4^{\mathsf T}$ for $\mathbf{u}_4 = \tfrac{1}{\sqrt2}(0, 0, 1, -1)$. It is a unit vector and orthogonal to $\mathbf{u}_1$ ($\tfrac{1}{2\sqrt2}(1 - 1) = 0$), to $\mathbf{u}_2$ ($\tfrac{1}{2\sqrt2}(-1 + 1) = 0$) and to $\mathbf{u}_3$ (no overlap). So $QQ^{\mathsf T} + \mathbf{u}_4\mathbf{u}_4^{\mathsf T} = I$.

> **Solution 9.2**
>
> $Q^{-1} = Q^{\mathsf T} = \tfrac17\begin{bmatrix} 2 & 3 & 6\\ 6 & 2 & -3\\ 3 & -6 & 2\end{bmatrix}$. Then $\mathbf{x} = Q^{\mathsf T}(7, 0, 7) = \tfrac17(14 + 0 + 42,\ 42 + 0 - 21,\ 21 - 0 + 14) = (8, 3, 5)$. Check: $Q\mathbf{x} = \tfrac17(16 + 18 + 15,\ 24 + 6 - 30,\ 48 - 9 + 10) = \tfrac17(49, 0, 49) = (7, 0, 7)$. Lengths: $64 + 9 + 25 = 98 = 49 + 0 + 49$.

> **Solution 9.3**
>
> (a) Expanding both sides of $\lVert Q(\mathbf{x} + \mathbf{y})\rVert^2 = \lVert\mathbf{x} + \mathbf{y}\rVert^2$ as in Theorem 8.1 gives $\lVert Q\mathbf{x}\rVert^2 + 2(Q\mathbf{x})^{\mathsf T}(Q\mathbf{y}) + \lVert Q\mathbf{y}\rVert^2 = \lVert\mathbf{x}\rVert^2 + 2\mathbf{x}^{\mathsf T}\mathbf{y} + \lVert\mathbf{y}\rVert^2$. The squared lengths match by hypothesis, so $(Q\mathbf{x})^{\mathsf T}(Q\mathbf{y}) = \mathbf{x}^{\mathsf T}\mathbf{y}$, that is $\mathbf{x}^{\mathsf T}(Q^{\mathsf T}Q)\mathbf{y} = \mathbf{x}^{\mathsf T}\mathbf{y}$, for all $\mathbf{x}, \mathbf{y}$. Choosing $\mathbf{x} = \mathbf{e}_i$ and $\mathbf{y} = \mathbf{e}_j$ picks out the $(i, j)$ entry: $(Q^{\mathsf T}Q)_{ij} = 1$ if $i = j$ and 0 otherwise. So $Q^{\mathsf T}Q = I$.
>
> (b) The angle $\theta$ between nonzero $\mathbf{x}$ and $\mathbf{y}$ is determined by $\cos\theta = \mathbf{x}^{\mathsf T}\mathbf{y}/(\lVert\mathbf{x}\rVert\lVert\mathbf{y}\rVert)$ (Chapter 1). By Theorem 9.2 the numerator and both lengths are unchanged when $\mathbf{x}, \mathbf{y}$ are replaced by $Q\mathbf{x}, Q\mathbf{y}$, so the cosine, and the angle, are unchanged.

> **Solution 9.4**
>
> (a) $H^{\mathsf T} = I - 2(\mathbf{u}^{\mathsf T})^{\mathsf T}\mathbf{u}^{\mathsf T} = I - 2\mathbf{u}\mathbf{u}^{\mathsf T} = H$. And $H^2 = I - 4\mathbf{u}\mathbf{u}^{\mathsf T} + 4\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{u})\mathbf{u}^{\mathsf T} = I - 4\mathbf{u}\mathbf{u}^{\mathsf T} + 4\mathbf{u}\mathbf{u}^{\mathsf T} = I$, using $\mathbf{u}^{\mathsf T}\mathbf{u} = 1$. So $H^{\mathsf T}H = H^2 = I$: $H$ is orthogonal.
>
> (b) $H\mathbf{u} = \mathbf{u} - 2\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{u}) = \mathbf{u} - 2\mathbf{u} = -\mathbf{u}$, and for $\mathbf{u}^{\mathsf T}\mathbf{w} = 0$, $H\mathbf{w} = \mathbf{w} - 2\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{w}) = \mathbf{w}$. Every vector is (multiple of $\mathbf{u}$) + (vector perpendicular to $\mathbf{u}$), and $H$ flips the first part and keeps the second: a mirror reflection across the plane perpendicular to $\mathbf{u}$.
>
> (c) $\mathbf{u}\mathbf{u}^{\mathsf T} = \tfrac{1}{49}\begin{bmatrix} 4 & 6 & 12\\ 6 & 9 & 18\\ 12 & 18 & 36\end{bmatrix}$, so $H = \dfrac{1}{49}\begin{bmatrix} 41 & -12 & -24\\ -12 & 31 & -36\\ -24 & -36 & -23\end{bmatrix}$. Then $H(2, 3, 6) = \tfrac{1}{49}(82 - 36 - 144,\ -24 + 93 - 216,\ -48 - 108 - 138) = \tfrac{1}{49}(-98, -147, -294) = -(2, 3, 6)$, so $H\mathbf{u} = -\mathbf{u}$.

> **Solution 9.5**
>
> (a) False when $Q$ is not square: in Worked example 9.1, $QQ^{\mathsf T}$ is the projection onto a plane, with diagonal sum 2, not 3.
>
> (b) True: the columns are the standard basis vectors in some order (Theorem 3.5 also gives $P^{-1} = P^{\mathsf T}$).
>
> (c) True: $(-Q)^{\mathsf T}(-Q) = Q^{\mathsf T}Q = I$; $Q^{\mathsf T}$ is orthogonal because $(Q^{\mathsf T})^{\mathsf T}Q^{\mathsf T} = QQ^{\mathsf T} = I$; and $Q^2$ is a product of orthogonal matrices.
>
> (d) False: $I + I = 2I$ doubles every length.
>
> (e) False: with $\mathbf{a}_1 = (1, 0)$, $\mathbf{a}_2 = (1, 1)$ and $\mathbf{v} = (1, 0)$, the projections are $(1, 0)$ and $\tfrac{\mathbf{a}_2^{\mathsf T}\mathbf{v}}{\mathbf{a}_2^{\mathsf T}\mathbf{a}_2}\mathbf{a}_2 = \tfrac12(1, 1)$, whose sum $(\tfrac32, \tfrac12)$ is not $\mathbf{v}$. The sum-of-projections formula needs an orthogonal basis.
>
> (f) False: its $(2, 2)$ entry is minus its $(1, 1)$ entry, the pattern of a reflection (Theorem 9.3). It fixes the vector $(\cos\tfrac{\pi}{8}, \sin\tfrac{\pi}{8})$ and reverses the perpendicular one.

> **Solution 9.6**
>
> (a) $Q_1$ has the rotation pattern with $\cos\theta = \tfrac35$, $\sin\theta = \tfrac45$, so it rotates by $\theta \approx 53.13°$. $Q_2$ has the reflection pattern with the same $\theta$, so its mirror line is at angle $\theta/2 \approx 26.57°$, whose direction is $(2, 1)$ (since $\tan\tfrac{\theta}{2} = \tfrac{\sin\theta}{1 + \cos\theta} = \tfrac{4/5}{8/5} = \tfrac12$). Check: $Q_2(2, 1) = \tfrac15(6 + 4,\ 8 - 3) = (2, 1)$ and $Q_2(-1, 2) = \tfrac15(-3 + 8,\ -4 - 6) = (1, -2) = -(-1, 2)$.
>
> (b) $Q_2^2 = \tfrac{1}{25}\begin{bmatrix} 9 + 16 & 12 - 12\\ 12 - 12 & 16 + 9\end{bmatrix} = I$.
>
> (c) $Q_1Q_2 = \tfrac{1}{25}\begin{bmatrix} 9 - 16 & 12 + 12\\ 12 + 12 & 16 - 9\end{bmatrix} = \tfrac{1}{25}\begin{bmatrix} -7 & 24\\ 24 & 7\end{bmatrix}$. This has the reflection pattern $\begin{bmatrix} \cos\varphi & \sin\varphi\\ \sin\varphi & -\cos\varphi\end{bmatrix}$ with $\cos\varphi = -\tfrac{7}{25}$, $\sin\varphi = \tfrac{24}{25}$: a rotation after a reflection is a reflection.

> **Solution 9.7**
>
> $H_4$ is symmetric and orthogonal, so the coefficients are $\mathbf{c} = H_4^{\mathsf T}\mathbf{v} = \tfrac12(1 + 2 + 3 + 4,\ 1 - 2 + 3 - 4,\ 1 + 2 - 3 - 4,\ 1 - 2 - 3 + 4) = (5, -1, -2, 0)$. The fourth column is not needed. Check: $5\mathbf{h}_1 - \mathbf{h}_2 - 2\mathbf{h}_3 = \tfrac12(5 - 1 - 2,\ 5 + 1 - 2,\ 5 - 1 + 2,\ 5 + 1 + 2) = \tfrac12(2, 4, 6, 8) = (1, 2, 3, 4)$. Sums of squares: $25 + 1 + 4 + 0 = 30$ and $1 + 4 + 9 + 16 = 30$.

> **Solution 9.8**
>
> (a) $\mathbf{q}_1^{\mathsf T}\mathbf{q}_2 = \tfrac14(1 - 1 + 1 - 1 + 0) = 0$ and both squared lengths are $\tfrac44 = 1$.
>
> (b) $\mathbf{q}_1^{\mathsf T}\mathbf{b} = \tfrac12(3 + 1 + 4 + 1) = \tfrac92$ and $\mathbf{q}_2^{\mathsf T}\mathbf{b} = \tfrac12(3 - 1 + 4 - 1) = \tfrac52$. So $\mathbf{p} = \tfrac92\mathbf{q}_1 + \tfrac52\mathbf{q}_2 = \tfrac94(1, 1, 1, 1, 0) + \tfrac54(1, -1, 1, -1, 0) = (\tfrac72, 1, \tfrac72, 1, 0)$.
>
> (c) $\mathbf{e} = \mathbf{b} - \mathbf{p} = (-\tfrac12, 0, \tfrac12, 0, 5)$, orthogonal to both: $\tfrac12(-\tfrac12 + 0 + \tfrac12 + 0) = 0$ and $\tfrac12(-\tfrac12 - 0 + \tfrac12 - 0) = 0$. Lengths: $\lVert\mathbf{b}\rVert^2 = 9 + 1 + 16 + 1 + 25 = 52$, $\lVert\mathbf{p}\rVert^2 = (\tfrac92)^2 + (\tfrac52)^2 = \tfrac{106}{4} = 26.5$, $\lVert\mathbf{e}\rVert^2 = \tfrac14 + \tfrac14 + 25 = 25.5$, and $26.5 + 25.5 = 52$.

> **Solution 9.9**
>
> $\mathbf{q}_1 = \tfrac{1}{\sqrt2}(1, 1, 0, 0)$. Next, $\frac{\mathbf{a}^{\mathsf T}\mathbf{b}}{\mathbf{a}^{\mathsf T}\mathbf{a}} = \tfrac12$, so $\mathbf{B} = \mathbf{b} - \tfrac12\mathbf{a} = (\tfrac12, -\tfrac12, 1, 0)$, with $\lVert\mathbf{B}\rVert^2 = \tfrac32$ and $\mathbf{q}_2 = \tfrac{1}{\sqrt6}(1, -1, 2, 0)$. Then $\frac{\mathbf{a}^{\mathsf T}\mathbf{c}}{\mathbf{a}^{\mathsf T}\mathbf{a}} = \tfrac12$ and $\frac{\mathbf{B}^{\mathsf T}\mathbf{c}}{\mathbf{B}^{\mathsf T}\mathbf{B}} = \frac{1/2}{3/2} = \tfrac13$, so $\mathbf{C} = \mathbf{c} - \tfrac12\mathbf{a} - \tfrac13\mathbf{B} = (1 - \tfrac12 - \tfrac16,\ -\tfrac12 + \tfrac16,\ -\tfrac13,\ 1) = (\tfrac13, -\tfrac13, -\tfrac13, 1)$, with $\lVert\mathbf{C}\rVert^2 = \tfrac{1 + 1 + 1 + 9}{9} = \tfrac43$ and $\mathbf{q}_3 = \tfrac{1}{2\sqrt3}(1, -1, -1, 3)$. Checks: $\mathbf{a}^{\mathsf T}\mathbf{C} = \tfrac13 - \tfrac13 = 0$ and $\mathbf{B}^{\mathsf T}\mathbf{C} = \tfrac16 + \tfrac16 - \tfrac13 + 0 = 0$.
>
> $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$ are all perpendicular to $\mathbf{d}$ ($1 - 1 = 0$ each time), and they are independent ($x_1\mathbf{a} + x_2\mathbf{b} + x_3\mathbf{c} = (x_1 + x_2 + x_3, x_1, x_2, x_3)$ is zero only when all $x_i = 0$). The vectors perpendicular to $\mathbf{d}$ form the nullspace of the 1 by 4 matrix $\mathbf{d}^{\mathsf T}$, of dimension $4 - 1 = 3$. Three independent vectors in a 3-dimensional space are a basis. The $\mathbf{q}$'s span the same space (Theorem 9.4) and are independent (Theorem 9.1), so they are a basis too; directly, $\mathbf{d}^{\mathsf T}(1, -1, 2, 0) = 1 + 1 - 2 = 0$ and $\mathbf{d}^{\mathsf T}(1, -1, -1, 3) = 1 + 1 + 1 - 3 = 0$.

> **Solution 9.10**
>
> $\mathbf{a}_1 = (1, 0, 1)$ has length $\sqrt2$: $\mathbf{q}_1 = \tfrac{1}{\sqrt2}(1, 0, 1)$, $r_{11} = \sqrt2$. Then $r_{12} = \mathbf{q}_1^{\mathsf T}\mathbf{a}_2 = \tfrac{2}{\sqrt2} = \sqrt2$, and $\mathbf{A}_2 = (2, 1, 0) - \sqrt2\,\mathbf{q}_1 = (2, 1, 0) - (1, 0, 1) = (1, 1, -1)$, with $r_{22} = \sqrt3$ and $\mathbf{q}_2 = \tfrac{1}{\sqrt3}(1, 1, -1)$. So $Q = \begin{bmatrix} \tfrac{1}{\sqrt2} & \tfrac{1}{\sqrt3}\\ 0 & \tfrac{1}{\sqrt3}\\ \tfrac{1}{\sqrt2} & -\tfrac{1}{\sqrt3}\end{bmatrix}$ and $R = \begin{bmatrix} \sqrt2 & \sqrt2\\ 0 & \sqrt3\end{bmatrix}$.
>
> $Q^{\mathsf T}\mathbf{b} = (\tfrac{2}{\sqrt2}, \tfrac{1}{\sqrt3}) = (\sqrt2, \tfrac{1}{\sqrt3})$. Back substitution in $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$: $\sqrt3\,\hat{x}_2 = \tfrac{1}{\sqrt3}$ gives $\hat{x}_2 = \tfrac13$; $\sqrt2\,\hat{x}_1 + \sqrt2\cdot\tfrac13 = \sqrt2$ gives $\hat{x}_1 = \tfrac23$.
>
> Normal equations: $A^{\mathsf T}A = \begin{bmatrix} 2 & 2\\ 2 & 5\end{bmatrix}$ (which equals $R^{\mathsf T}R$) and $A^{\mathsf T}\mathbf{b} = (2, 3)$; subtracting the equations gives $3\hat{x}_2 = 1$, and then $2\hat{x}_1 = 2 - \tfrac23$: the same $\hat{\mathbf{x}} = (\tfrac23, \tfrac13)$.

> **Solution 9.11**
>
> $\mathbf{q}_3$ must be perpendicular to $(1, 0, 1)$ and $(1, 1, -1)$. Solving $x + z = 0$, $x + y - z = 0$ gives multiples of $(-1, 2, 1)$; normalising, $\mathbf{q}_3 = \tfrac{1}{\sqrt6}(-1, 2, 1)$. It is perpendicular to both columns of $A$: $A^{\mathsf T}(-1, 2, 1) = (-1 + 0 + 1,\ -2 + 2 + 0) = (0, 0)$. So $\mathbf{q}_3$ spans the left nullspace $N(A^{\mathsf T})$, which has dimension $m - r = 3 - 2 = 1$. The full factorisation is $A = \begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2 & \mathbf{q}_3\end{bmatrix}\begin{bmatrix} \sqrt2 & \sqrt2\\ 0 & \sqrt3\\ 0 & 0\end{bmatrix}$: the extra column is multiplied by the zero row, so it changes nothing in the product, but it completes the orthogonal matrix.

> **Solution 9.12**
>
> (a) $C(Q_1) = C(A) = C(Q_2)$, because $Q_i = AR_i^{-1}$ and $A = Q_iR_i$ (each is the other times a matrix). Since $Q_2Q_2^{\mathsf T}$ is the projection onto $C(Q_2)$, it fixes every column of $Q_1$: $Q_2Q_2^{\mathsf T}Q_1 = Q_1$.
>
> (b) $S^{\mathsf T}S = Q_1^{\mathsf T}Q_2Q_2^{\mathsf T}Q_1 = Q_1^{\mathsf T}Q_1 = I$, so the square matrix $S$ is orthogonal. Also $Q_1R_1 = Q_2R_2$ gives $Q_2^{\mathsf T}Q_1R_1 = R_2$, so $S = R_2R_1^{-1}$. The inverse of an upper triangular matrix with positive diagonal is upper triangular with positive diagonal (back substitution, with diagonal entries $1/r_{ii}$), and so is a product of two such matrices.
>
> (c) Let $S$ be orthogonal and upper triangular with positive diagonal. Its first column is $(s_{11}, 0, \ldots, 0)$ with length 1 and $s_{11} > 0$, so it is $\mathbf{e}_1$. The rows of $S$ are also orthonormal ($SS^{\mathsf T} = I$), and row 1 is $(1, s_{12}, \ldots, s_{1n})$ of length 1, so $s_{12} = \cdots = s_{1n} = 0$. Remove the first row and column and repeat: $S = I$. Then $R_2 = R_1$ and $Q_1 = Q_2S = Q_2$ (multiply $S = Q_2^{\mathsf T}Q_1$ by $Q_2$ and use (a)).

> **Solution 9.13**
>
> (a) $\mathbf{q}_1 = \tfrac{1}{\sqrt2}(1, 0, -1)$. Then $\frac{\mathbf{a}^{\mathsf T}\mathbf{b}}{\mathbf{a}^{\mathsf T}\mathbf{a}} = \tfrac12$, so $\mathbf{B} = \mathbf{b} - \tfrac12\mathbf{a} = (\tfrac12, -1, \tfrac12)$, a multiple of $(1, -2, 1)$, and $\mathbf{q}_2 = \tfrac{1}{\sqrt6}(1, -2, 1)$. Both are in the plane ($1 + 0 - 1 = 0$ and $1 - 2 + 1 = 0$) and they are orthogonal ($1 + 0 - 1 = 0$).
>
> (b) $QQ^{\mathsf T} = \mathbf{q}_1\mathbf{q}_1^{\mathsf T} + \mathbf{q}_2\mathbf{q}_2^{\mathsf T}$, with $\mathbf{q}_1\mathbf{q}_1^{\mathsf T} = \tfrac12\begin{bmatrix} 1 & 0 & -1\\ 0 & 0 & 0\\ -1 & 0 & 1\end{bmatrix}$ and $\mathbf{q}_2\mathbf{q}_2^{\mathsf T} = \tfrac16\begin{bmatrix} 1 & -2 & 1\\ -2 & 4 & -2\\ 1 & -2 & 1\end{bmatrix}$. The sum is $\tfrac13\begin{bmatrix} 2 & -1 & -1\\ -1 & 2 & -1\\ -1 & -1 & 2\end{bmatrix}$, which is $I - \tfrac13J$: projecting onto the plane is subtracting the projection onto its normal line through $(1, 1, 1)$, and $\tfrac13J = \frac{(1,1,1)(1,1,1)^{\mathsf T}}{3}$.
>
> (c) No. From $(1, -1, 0)$ and $(0, 1, -1)$, Gram–Schmidt gives $\tfrac{1}{\sqrt2}(1, -1, 0)$ and $\tfrac{1}{\sqrt6}(1, 1, -2)$, which is the orthogonal pair given in the Exam 2 solutions. Now $\mathbf{q}_1\mathbf{q}_1^{\mathsf T} = \tfrac12\begin{bmatrix} 1 & -1 & 0\\ -1 & 1 & 0\\ 0 & 0 & 0\end{bmatrix}$ and $\mathbf{q}_2\mathbf{q}_2^{\mathsf T} = \tfrac16\begin{bmatrix} 1 & 1 & -2\\ 1 & 1 & -2\\ -2 & -2 & 4\end{bmatrix}$. The pieces differ from those in (b), but their sum is again $I - \tfrac13J$, as Section 8.7 predicted: the projection depends only on the subspace, not on the basis. (Exam 2 asks for two orthogonal eigenvectors with $A_3\mathbf{x} = \mathbf{x}$, where $A_3 = I - J$ has zeros on its diagonal and $-1$ elsewhere. Since $A_3\mathbf{x} = \mathbf{x}$ means $J\mathbf{x} = \mathbf{0}$, those eigenvectors are exactly the nonzero vectors of this plane.)

> **Solution 9.14**
>
> $a_0 = \tfrac{1}{2\pi}\int_0^{2\pi}x\,dx = \tfrac{1}{2\pi}\cdot\tfrac{(2\pi)^2}{2} = \pi$, the average value. Integrating by parts, $\int x\cos kx\,dx = \tfrac{x\sin kx}{k} + \tfrac{\cos kx}{k^2}$, which takes the value $\tfrac{1}{k^2}$ at both ends, so $a_k = 0$. And $\int x\sin kx\,dx = -\tfrac{x\cos kx}{k} + \tfrac{\sin kx}{k^2}$, which is $-\tfrac{2\pi}{k}$ at $2\pi$ and 0 at 0, so $b_k = \tfrac1\pi\cdot(-\tfrac{2\pi}{k}) = -\tfrac2k$. Hence $x = \pi - 2\big(\sin x + \tfrac12\sin 2x + \tfrac13\sin 3x + \cdots\big)$ for $0 < x < 2\pi$. At $x = \pi$ every $\sin k\pi = 0$, and the series gives $\pi$, correct.

> **Solution 9.15**
>
> (a) $(1, x) = \int_{-1}^1 x\,dx = 0$; $(1, x^2 - \tfrac13) = \tfrac23 - \tfrac23 = 0$; $(x, x^2 - \tfrac13) = \int_{-1}^1(x^3 - \tfrac{x}{3})\,dx = 0$ (odd integrand).
>
> (b) The basis is orthogonal, so the projection is the sum of the projections onto the three functions. $(x^3, 1) = 0$ and $(x^3, x^2 - \tfrac13) = 0$ (odd integrands), while $(x^3, x) = \int_{-1}^1 x^4\,dx = \tfrac25$ and $(x, x) = \tfrac23$. So the projection is $\tfrac{2/5}{2/3}x = \tfrac35x$.
>
> (c) Directly: $\int_{-1}^1(x^3 - \tfrac35x)^2\,dx = \int_{-1}^1(x^6 - \tfrac65x^4 + \tfrac{9}{25}x^2)\,dx = \tfrac27 - \tfrac{12}{25} + \tfrac{6}{25} = \tfrac27 - \tfrac{6}{25} = \tfrac{8}{175}$. By Pythagoras: $\lVert x^3\rVert^2 - \lVert\tfrac35x\rVert^2 = \tfrac27 - \tfrac{9}{25}\cdot\tfrac23 = \tfrac27 - \tfrac{6}{25} = \tfrac{8}{175}$.

> **Solution 9.16**
>
> $\mathbf{q}_1 = \tfrac12(1, 1, 1, 1)$, $r_{11} = 2$; $r_{12} = \mathbf{q}_1^{\mathsf T}\mathbf{t} = \tfrac12(1 + 2 + 4 + 5) = 6$; $\mathbf{A}_2 = \mathbf{t} - 6\mathbf{q}_1 = \mathbf{t} - 3(1, 1, 1, 1) = (-2, -1, 1, 2)$ (the centred times, mean 3), with $r_{22} = \sqrt{10}$ and $\mathbf{q}_2 = \tfrac{1}{\sqrt{10}}(-2, -1, 1, 2)$. So $R = \begin{bmatrix} 2 & 6\\ 0 & \sqrt{10}\end{bmatrix}$.
>
> $Q^{\mathsf T}\mathbf{b} = (\tfrac12(1 + 2 + 2 + 5),\ \tfrac{1}{\sqrt{10}}(-2 - 2 + 2 + 10)) = (5, \tfrac{8}{\sqrt{10}})$. Back substitution: $\sqrt{10}\,\hat{D} = \tfrac{8}{\sqrt{10}}$ gives $\hat{D} = 0.8$; $2\hat{C} + 6(0.8) = 5$ gives $\hat{C} = 0.1$. The line is $b = 0.1 + 0.8t$.
>
> Smallest sum of squares: $\lVert\mathbf{b}\rVert^2 = 1 + 4 + 4 + 25 = 34$ and $\lVert Q^{\mathsf T}\mathbf{b}\rVert^2 = 25 + 6.4 = 31.4$ (this is $\lVert\mathbf{p}\rVert^2$, because $\mathbf{p} = QQ^{\mathsf T}\mathbf{b}$ and $Q$ preserves lengths), so the error has squared length $34 - 31.4 = 2.6$. Directly: the line gives $0.9, 1.7, 3.3, 4.1$, the errors are $(0.1, 0.3, -1.3, 0.9)$, and $0.01 + 0.09 + 1.69 + 0.81 = 2.6$.
>
> Normal equations: $\begin{bmatrix} 4 & 12\\ 12 & 46\end{bmatrix}\begin{bmatrix} \hat{C}\\ \hat{D}\end{bmatrix} = \begin{bmatrix} 10\\ 38\end{bmatrix}$; subtracting 3 times the first from the second gives $10\hat{D} = 8$, and then $4\hat{C} = 10 - 9.6 = 0.4$. Same line.

> **Solution 9.17**
>
> $\mathbf{q}_1 = \tfrac{1}{\sqrt2}(1, 1, 0)$ with $r_{11} = \sqrt2$. Next $r_{12} = \mathbf{q}_1^{\mathsf T}\mathbf{b} = \tfrac{3}{\sqrt2}$ and $\mathbf{B} = \mathbf{b} - \tfrac32(1, 1, 0) = (-\tfrac12, \tfrac12, 1)$, with $r_{22} = \lVert\mathbf{B}\rVert = \sqrt{3/2}$. Then $r_{13} = \mathbf{q}_1^{\mathsf T}\mathbf{c} = \tfrac{1}{\sqrt2}$ and $r_{23} = \mathbf{q}_2^{\mathsf T}\mathbf{c} = \frac{\mathbf{B}^{\mathsf T}\mathbf{c}}{\lVert\mathbf{B}\rVert} = \frac{3/2}{\sqrt{3/2}} = \sqrt{3/2}$, and $\mathbf{C} = \mathbf{c} - \tfrac12(1, 1, 0) - \mathbf{B} = (0 - \tfrac12 + \tfrac12,\ 1 - \tfrac12 - \tfrac12,\ 1 - 0 - 1) = \mathbf{0}$.
>
> The process stops at the third vector because there is nothing perpendicular left: $\mathbf{c}$ lies in the plane of $\mathbf{a}$ and $\mathbf{b}$ (indeed $\mathbf{c} = \mathbf{b} - \mathbf{a}$). So the columns are dependent and the rank of $A$ is 2. Keeping the two $\mathbf{q}$'s, $A = QR$ with $Q = \begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2\end{bmatrix}$ and $R = \begin{bmatrix} \sqrt2 & \tfrac{3}{\sqrt2} & \tfrac{1}{\sqrt2}\\ 0 & \sqrt{3/2} & \sqrt{3/2}\end{bmatrix}$; the third column of $R$ expresses $\mathbf{c}$ in the orthonormal basis of the column space.

## 9.9 Summary

Orthonormal vectors are perpendicular unit vectors, and a matrix $Q$ has orthonormal columns exactly when $Q^{\mathsf T}Q = I$. Such vectors are automatically independent. With an orthonormal basis, coefficients are dot products: the projection onto the column space of $Q$ is $QQ^{\mathsf T}$, the least squares solution is $\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$, and every vector is the sum of its projections onto the basis directions. A square $Q$ is an orthogonal matrix: its inverse is its transpose, its rows are orthonormal too, and it preserves lengths, dot products and angles. Permutations, rotations, reflections and the Hadamard matrices are examples, and in the plane every orthogonal matrix is a rotation or a reflection.

Gram–Schmidt turns independent vectors into orthonormal ones with the same spans, by subtracting from each new vector its projections onto the directions already built and then normalising. Recording the coefficients gives $A = QR$ with $R$ upper triangular, and least squares becomes $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$. The same ideas work for functions, with an integral as inner product: Fourier coefficients are projections onto orthogonal sines and cosines.

- Orthonormal: $\mathbf{q}_i^{\mathsf T}\mathbf{q}_j = 0$ for $i \neq j$ and $1$ for $i = j$; in matrix form $Q^{\mathsf T}Q = I$.
- Square $Q$: $Q^{-1} = Q^{\mathsf T}$, $QQ^{\mathsf T} = I$, $\lVert Q\mathbf{x}\rVert = \lVert\mathbf{x}\rVert$; products and transposes of orthogonal matrices are orthogonal.
- 2 by 2: rotation $\begin{bmatrix} c & -s\\ s & c\end{bmatrix}$ or reflection $\begin{bmatrix} c & s\\ s & -c\end{bmatrix}$.
- Projection with orthonormal columns: $P = QQ^{\mathsf T} = \sum\mathbf{q}_i\mathbf{q}_i^{\mathsf T}$, $\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$; expansion $\mathbf{v} = \sum(\mathbf{q}_i^{\mathsf T}\mathbf{v})\mathbf{q}_i$.
- Gram–Schmidt: $\mathbf{A}_j = \mathbf{a}_j - \sum_{i < j}(\mathbf{q}_i^{\mathsf T}\mathbf{a}_j)\mathbf{q}_i$, $\mathbf{q}_j = \mathbf{A}_j/\lVert\mathbf{A}_j\rVert$; a zero $\mathbf{A}_j$ signals dependence.
- $A = QR$ with $r_{ij} = \mathbf{q}_i^{\mathsf T}\mathbf{a}_j$ ($i \le j$), $r_{jj} = \lVert\mathbf{A}_j\rVert > 0$; least squares: $R\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$, $\mathbf{p} = QQ^{\mathsf T}\mathbf{b}$, smallest $\lVert\mathbf{e}\rVert^2 = \lVert\mathbf{b}\rVert^2 - \lVert Q^{\mathsf T}\mathbf{b}\rVert^2$; $A^{\mathsf T}A = R^{\mathsf T}R$.
- Fourier: $(f, g) = \int_0^{2\pi}fg\,dx$; $a_0$ = average of $f$, $a_k = \tfrac1\pi\int f\cos kx\,dx$, $b_k = \tfrac1\pi\int f\sin kx\,dx$.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 17 (video transcript): orthonormal vectors and the letter $\mathbf{q}$; $Q^{\mathsf T}Q = I$ for rectangular $Q$; the name "orthogonal matrix" for square $Q$ and $Q^{\mathsf T} = Q^{-1}$; examples (a permutation, the rotation, the scaled matrix of ones and minus ones, the 4 by 4 Hadamard pattern, a rectangular example without square roots); independence of orthonormal vectors; $P = QQ^{\mathsf T}$ and its two properties; $\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$ and the component formula $\mathbf{q}_i^{\mathsf T}\mathbf{b}$; the Gram–Schmidt process for two and three vectors and a numerical example; $C(Q) = C(A)$; $A = QR$ with $R$ upper triangular.
- 18.06 Lecture 16 (video transcript), final minutes: orthonormal columns give $A^{\mathsf T}A = I$; the pair $(\cos\theta, \sin\theta)$, $(-\sin\theta, \cos\theta)$.
- 18.06 Lecture 24 (video transcript), final part: expansion in an orthonormal basis with $\mathbf{c} = Q^{\mathsf T}\mathbf{v}$; Fourier series as an expansion in orthogonal functions; the inner product $\int_0^{2\pi}fg\,dx$; the orthogonality of $\sin x$ and $\cos x$; $a_0$ as the average value and the formula for $a_1$. Chapter 12 treats Fourier series in full.
- 18.06 Problem Set 6 solutions, Section 4.4: problem 10 (orthonormal vectors are independent, vector and matrix proofs), used for Theorem 9.1; problem 18 (Gram–Schmidt on three vectors in $\mathbf{R}^4$ and the space perpendicular to a fixed vector), adapted in Exercise 9; problem 35 (QR of a 4 by 4 matrix and integer rescaling of $Q$), used in Section 9.6; problem 36 (the full QR factorisation and the left nullspace), adapted in Exercise 11.
- 18.06 Exam 2 (Quiz 2, April 7, 2010) and its solutions: Problem 2(b) ($\hat{\mathbf{x}}$ and $\mathbf{p}$ in terms of $Q$, $R$, $\mathbf{b}$), used in Section 9.6; Problem 2(c) (projection onto the plane of two orthonormal vectors in $\mathbf{R}^5$), adapted in Exercise 8; Problem 3(c) (two orthogonal eigenvectors with eigenvalue 1 of the 3 by 3 matrix with zeros on the diagonal and $-1$ elsewhere, that is, an orthogonal basis of the plane $x + y + z = 0$), adapted in Exercise 13.
- ZoomNotes for Linear Algebra (Gilbert Strang), Section 4.4 "Orthogonal Matrices and Gram-Schmidt": $Q^{\mathsf T}Q = I$, the square case, products of orthogonal matrices, $\mathbf{c} = Q^{\mathsf T}\mathbf{v}$, the Gram–Schmidt formulas with $\mathbf{q}$'s, and $A = QR$.
- "Gram-Schmidt in MATLAB" (course handout): the extracted text available for this book is font-encoded and legible only in fragments (such as $A = QR$ and $R(i, j)$), so only its subject is used; the chapter states the algorithm as pseudo-code and its verification script runs it in Python.
- Author-created material, not from the course: every numerical example and exercise other than those marked as adapted, including the sevens matrices and Worked examples 9.1 to 9.6; the proofs as written of Theorems 9.3, 9.4 and 9.5; the identification of the scaled matrix $\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ as a reflection; the comparison table of Section 9.4; and the passages marked "Beyond the course" (the Hadamard conjecture, Gram–Schmidt in floating point and Householder reflections, Legendre polynomials).
