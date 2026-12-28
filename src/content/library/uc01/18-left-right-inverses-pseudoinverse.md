## 18.1 What do you do when there is no inverse?

Chapter 2 gave us a clean idea: if $A\mathbf{x} = \mathbf{b}$ and $A$ has an inverse, then $\mathbf{x} = A^{-1}\mathbf{b}$, and the story ends. But look at the matrices that appeared in the later chapters. The matrix in a straight-line fit (Chapter 8) is 3 by 2: three data points, two unknowns. The incidence matrix of a network (Chapter 7) is usually rectangular and always has a nullspace (the constant potentials). A square matrix with a repeated column, or with a column that is a combination of others, is singular. None of these has an inverse, and yet people solve equations with them every day. Something must stand in for $A^{-1}$.

The 18.06 lecture of the week before the final exam (Lecture 33) asks exactly this question, and answers it by returning to the picture that organises the whole course: for an $m$ by $n$ matrix of rank $r$, the row space and the nullspace fill $\mathbb{R}^n$, and the column space and the left nullspace fill $\mathbb{R}^m$. Strang describes the lecture as "a first step in the review". Its answer is that the right replacement for $A^{-1}$ depends on *which subspaces are missing*:

- If neither nullspace is present, we have a true inverse.
- If only the left nullspace is present (independent columns), we have a **left inverse**.
- If only the nullspace is present (independent rows), we have a **right inverse**.
- If both are present, the best we can do is the **pseudoinverse** $A^+$, which exists for *every* matrix.

This chapter builds all four, proves what each one does, and ends by assembling the whole course on one page. Pseudoinverses are not on the 18.06 final. Strang says so in Lecture 33, where he places the topic near the end of chapter 7 of the textbook (Section 7.4). They are here because they complete the picture, and because they are among the most used ideas in applied linear algebra: numerical libraries that solve a least-squares problem with a rank-deficient matrix and return the minimum-length answer are computing, in effect, a pseudoinverse solution.

Throughout, $A$ is a real $m$ by $n$ matrix of rank $r$. Recall from Chapters 4 to 6 the four fundamental subspaces: the column space $C(A)$ and left nullspace $N(A^{\mathsf T})$ in $\mathbb{R}^m$, with dimensions $r$ and $m - r$, and the row space $C(A^{\mathsf T})$ and nullspace $N(A)$ in $\mathbb{R}^n$, with dimensions $r$ and $n - r$. Chapter 8 showed that these pairs are orthogonal complements.

## 18.2 Four cases, one picture

### The two-sided inverse

A matrix $B$ is a **two-sided inverse** of $A$ if $AB = I$ and $BA = I$. In that case we simply write $B = A^{-1}$. When is this possible? Lecture 33 asks the class for the relation between $r$, $m$ and $n$ and gets the answer "they're all the same": $r = m = n$. Here is the proof that this is not just a convenient case but the only one.

> **Theorem 18.1 (a two-sided inverse needs a square, full rank matrix)**
>
> If $A$ is $m$ by $n$ and has a matrix $B$ with $AB = I_m$ and $BA = I_n$, then $r = m = n$. Conversely, if $r = m = n$ then $A$ has a two-sided inverse.

**Proof.** $B$ must be $n$ by $m$ for both products to be defined. The rank of a product never exceeds the rank of either factor (every column of $AB$ is a combination of columns of $A$, so $C(AB) \subseteq C(A)$, and the same argument on rows). Hence $n = \operatorname{rank}(I_n) = \operatorname{rank}(BA) \le \operatorname{rank}(A) = r \le n$, so $r = n$. Likewise $m = \operatorname{rank}(AB) \le \operatorname{rank}(A) = r \le m$, so $r = m$. Therefore $m = r = n$. The converse is Chapter 2: a square matrix with $n$ pivots is invertible. ∎

Strang puts the consequence in words: a rectangular matrix cannot have a two-sided inverse, "because there's got to be some null space". If $m \ne n$, then either $A$ has fewer rows than columns and $A\mathbf{x} = \mathbf{0}$ has free variables, or it has more rows than columns and $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ has free variables. And "if a matrix takes a vector to zero, there's no way an inverse can bring it back to life".

### The four cases

Lecture 33 sorts all matrices by how the rank compares with $m$ and $n$. Here is the complete list, with the number of solutions of $A\mathbf{x} = \mathbf{b}$ that each case allows.

| Case | Rank | Nullspace $N(A)$ | Left nullspace $N(A^{\mathsf T})$ | Solutions of $A\mathbf{x} = \mathbf{b}$ | Inverse |
|---|---|---|---|---|---|
| Square, full rank | $r = m = n$ | only $\mathbf{0}$ | only $\mathbf{0}$ | exactly 1 | two-sided $A^{-1}$ |
| Full column rank | $r = n < m$ | only $\mathbf{0}$ | dimension $m - r > 0$ | 0 or 1 | left inverse |
| Full row rank | $r = m < n$ | dimension $n - r > 0$ | only $\mathbf{0}$ | infinitely many | right inverse |
| Everything else | $r < m$, $r < n$ | dimension $n - r > 0$ | dimension $m - r > 0$ | 0 or infinitely many | pseudoinverse |

The reasoning behind the solution counts is the one from Chapter 5. Two solutions of $A\mathbf{x} = \mathbf{b}$ differ by a vector of $N(A)$, so there is at most one solution when $N(A) = \{\mathbf{0}\}$. A solution exists for every $\mathbf{b}$ exactly when elimination never produces a zero row, that is, when every row has a pivot, $r = m$. In the full row rank case the number of free variables is $n - m$, which is why there are infinitely many solutions.

<!-- visual:f18-1 -->

The figure shows the four cases as four versions of the same two-box picture. The left box is $\mathbb{R}^n$ (the row space and the nullspace), the right box is $\mathbb{R}^m$ (the column space and the left nullspace). Notice which pieces have shrunk to the single point $\mathbf{0}$ in each case: those are exactly the pieces that obstruct an inverse on that side.

## 18.3 Full column rank: the left inverse

### The real problem

Take the straight-line fit of Chapter 8. There are more equations than unknowns, the columns of $A$ are independent, and $A\mathbf{x} = \mathbf{b}$ usually has no solution at all. What we want is a matrix $L$ that "undoes" $A$ as well as possible: given anything of the form $A\mathbf{x}$, it should return $\mathbf{x}$.

### Definition

A **left inverse** of $A$ is a matrix $L$ with $LA = I$. Since $A$ is $m$ by $n$, $L$ is $n$ by $m$ and $I$ is $n$ by $n$. If $A\mathbf{x} = \mathbf{b}$ has a solution, multiplying by $L$ gives $L\mathbf{b} = LA\mathbf{x} = \mathbf{x}$, so a left inverse recovers the solution.

A left inverse can only exist if the columns of $A$ are independent: if $A\mathbf{x} = \mathbf{0}$ for some $\mathbf{x}$, then $\mathbf{x} = LA\mathbf{x} = L\mathbf{0} = \mathbf{0}$. So $N(A) = \{\mathbf{0}\}$, which means $r = n$.

### The formula, and why it works

Lecture 33 asks the key question: "tell me something about $A^{\mathsf T}A$ in this case". The answer rests on a theorem that you probably used without noticing in Chapter 8.

> **Theorem 18.2 ($A^{\mathsf T}A$ has the same nullspace as $A$)**
>
> For every real matrix $A$, $N(A^{\mathsf T}A) = N(A)$. Consequently $\operatorname{rank}(A^{\mathsf T}A) = \operatorname{rank}(A)$, and the $n$ by $n$ matrix $A^{\mathsf T}A$ is invertible exactly when $A$ has independent columns ($r = n$).

**Proof.** If $A\mathbf{x} = \mathbf{0}$ then certainly $A^{\mathsf T}A\mathbf{x} = A^{\mathsf T}\mathbf{0} = \mathbf{0}$. So $N(A) \subseteq N(A^{\mathsf T}A)$. Conversely, suppose $A^{\mathsf T}A\mathbf{x} = \mathbf{0}$. Multiply on the left by $\mathbf{x}^{\mathsf T}$:

$$
0 = \mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = (A\mathbf{x})^{\mathsf T}(A\mathbf{x}) = \|A\mathbf{x}\|^2 .
$$

A real vector whose squared length is zero is the zero vector, so $A\mathbf{x} = \mathbf{0}$. Hence $N(A^{\mathsf T}A) \subseteq N(A)$, and the two nullspaces are equal. Both matrices have $n$ columns, so by $r = n - \dim N$ they have the same rank. A square matrix is invertible exactly when its rank equals its size, so $A^{\mathsf T}A$ is invertible exactly when $r = n$. ∎

Now the left inverse is a one-line computation. When $r = n$, put

$$
L = (A^{\mathsf T}A)^{-1}A^{\mathsf T} .
$$

Then $LA = (A^{\mathsf T}A)^{-1}(A^{\mathsf T}A) = I_n$. Strang's comment: the parentheses were put in "so, of course, it's the identity". The reason this particular $L$ is the interesting one is that, for any $\mathbf{b}$, the vector $L\mathbf{b}$ is exactly the *least-squares* solution of Chapter 8. The normal equations $A^{\mathsf T}A\widehat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ give $\widehat{\mathbf{x}} = (A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b} = L\mathbf{b}$. So **the left inverse is the least-squares machine**: it returns the true solution when there is one and the best approximate solution when there is not.

### What happens in the other order

$LA = I_n$ is an $n$ by $n$ identity. What about $AL$, which is $m$ by $m$? Lecture 33 asks the class to recognise it: "What is that matrix? $P$." Indeed

$$
AL = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} = P ,
$$

which is the projection matrix onto the column space from Chapter 8. Strang's description is memorable: "A projection matrix tries to be the identity matrix, but you've given it an impossible job. So it's the identity matrix where it can be, and elsewhere it's the zero matrix." It cannot be the identity: $P\mathbf{e} = \mathbf{0}$ for every $\mathbf{e}$ in the left nullspace, and that nullspace is nonzero when $m > n$.

> **Worked example 18.1: the left inverse of a 3 by 2 matrix**
>
> Let $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 3\end{bmatrix}$. Its columns are independent, so $r = n = 2 < m = 3$.
>
> Step 1: $A^{\mathsf T}A = \begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 3\end{bmatrix}\begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 3\end{bmatrix} = \begin{bmatrix} 3 & 4\\ 4 & 10\end{bmatrix}$, with determinant $30 - 16 = 14$. Using the $2$ by $2$ inverse formula of Chapter 2, $(A^{\mathsf T}A)^{-1} = \tfrac{1}{14}\begin{bmatrix} 10 & -4\\ -4 & 3\end{bmatrix}$.
>
> Step 2: $L = (A^{\mathsf T}A)^{-1}A^{\mathsf T} = \tfrac{1}{14}\begin{bmatrix} 10 & -4\\ -4 & 3\end{bmatrix}\begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 3\end{bmatrix} = \tfrac{1}{14}\begin{bmatrix} 10 & 6 & -2\\ -4 & -1 & 5\end{bmatrix}$.
>
> Step 3, check $LA = I$: the first row times the columns of $A$ gives $(10 + 6 - 2,\ 0 + 6 - 6)/14 = (1, 0)$; the second row gives $(-4 - 1 + 5,\ 0 - 1 + 15)/14 = (0, 1)$.
>
> Step 4, the other order: $AL = \tfrac{1}{14}\begin{bmatrix} 10 & 6 & -2\\ 6 & 5 & 3\\ -2 & 3 & 13\end{bmatrix}$. This matrix is symmetric, its trace is $28/14 = 2 = r$, and it is not $I_3$. It is the projection onto the plane $C(A)$.
>
> Step 5, use it. For $\mathbf{b} = (1, 2, 6)$ there is no exact solution. $L\mathbf{b} = \tfrac{1}{14}(10 + 12 - 12,\ -4 - 2 + 30) = (5/7, 12/7)$. The projection of $\mathbf{b}$ is $\mathbf{p} = A\widehat{\mathbf{x}} = (5/7, 17/7, 41/7)$ and the error is $\mathbf{e} = \mathbf{b} - \mathbf{p} = (2/7, -3/7, 1/7)$. Check that $\mathbf{e}$ is perpendicular to both columns of $A$: $2/7 - 3/7 + 1/7 = 0$ and $0 - 3/7 + 3/7 = 0$. For the vector $\mathbf{b}' = (1, 2, 4) = A(1, 1)$, which *is* in the column space, $L\mathbf{b}' = (1, 1)$: the exact solution is recovered.

<!-- visual:f18-2 -->

In the figure, $C(A)$ is drawn as a plane through the origin in $\mathbb{R}^3$. The vector $\mathbf{b}$ sticks out of the plane; $AL$ drops it perpendicularly to $\mathbf{p}$, and $L$ then reads off the coordinates $\widehat{\mathbf{x}}$ of $\mathbf{p}$ in terms of the columns of $A$. Notice the two-step structure: $AL$ is *projection*, and $L$ is *projection followed by coordinates*.

### Left inverses are not unique

There is nothing special about the particular $L$ above except that it is the best one in the least-squares sense. Take the same $A$ and the matrix $L' = \begin{bmatrix} 1 & 0 & 0\\ -1 & 1 & 0\end{bmatrix}$. Then $L'A = \begin{bmatrix} 1 & 0\\ -1 + 1 & 0 + 1\end{bmatrix} = I$, so $L'$ is also a left inverse: it solves the system using only the first two equations. On vectors in the column space the two agree, for instance $L'(1, 2, 4) = (1, 1)$. On the vector $(1, 2, 6)$ they disagree: $L'$ returns $(1, 1)$, ignoring the third equation completely, while $L$ returns the least-squares answer $(5/7, 12/7)$. Also $AL' = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ -2 & 3 & 0\end{bmatrix}$ is not symmetric, so it is not a projection at all. Exercise 6 asks you to prove that every left inverse is $L + K(I - AL)$ for some $K$, and that this family has no other members.

### A one-sided inverse cannot be two-sided

Could the same $L$ also work from the other side, $AL = I_m$? Theorem 18.1 says no whenever $m > n$. You can also see it directly in the example: $AL$ has rank $2$ but $I_3$ has rank $3$. And the "mirror" matrix $AA^{\mathsf T}$ is the wrong one to invert here: in the example $A A^{\mathsf T}$ is $3$ by $3$ with rank $2$, so its determinant is zero. As Strang puts it: "$A^{\mathsf T}A$ is good. $AA^{\mathsf T}$ is bad for this case."

## 18.4 Full row rank: the right inverse

### The real problem

Now flip everything. Suppose $A$ has *independent rows*: $r = m < n$. A problem with more unknowns than independent equations, such as a robot arm with more joint angles than the number of coordinates of the target it must reach, has a great many solutions. The left-inverse picture suggests the matching tool: a matrix $R$ with $AR = I_m$, so that $\mathbf{x} = R\mathbf{b}$ *is* a solution, whatever $\mathbf{b}$ is.

### Definition and formula

A **right inverse** of $A$ is a matrix $R$ with $AR = I_m$ (so $R$ is $n$ by $m$). If $AR = I$, then for every $\mathbf{b}$, $A(R\mathbf{b}) = \mathbf{b}$: the system is always solvable, which forces $r = m$.

The formula copies Section 18.3 with the roles of $A$ and $A^{\mathsf T}$ exchanged. Lecture 33: "There we had $A^{\mathsf T}A$ was good, now it will be $AA^{\mathsf T}$ that's good." Apply Theorem 18.2 to the matrix $A^{\mathsf T}$ (which has $m$ columns) in place of $A$: it gives $N(AA^{\mathsf T}) = N(A^{\mathsf T})$, so the $m$ by $m$ matrix $AA^{\mathsf T}$ is invertible exactly when $N(A^{\mathsf T}) = \{\mathbf{0}\}$, that is, when $r = m$. Then

$$
R = A^{\mathsf T}(AA^{\mathsf T})^{-1}, \qquad AR = AA^{\mathsf T}(AA^{\mathsf T})^{-1} = I_m .
$$

Notice that $R$ is the transpose of the left inverse of $A^{\mathsf T}$, as it should be. The matrix $A^{\mathsf T}$ has full column rank, so its left inverse is $\big((A^{\mathsf T})^{\mathsf T}A^{\mathsf T}\big)^{-1}(A^{\mathsf T})^{\mathsf T} = (AA^{\mathsf T})^{-1}A$, and the transpose of that matrix is $A^{\mathsf T}\big((AA^{\mathsf T})^{-1}\big)^{\mathsf T} = A^{\mathsf T}(AA^{\mathsf T})^{-1}$, because $AA^{\mathsf T}$ is symmetric and so is its inverse.

### The wrong order again

Now $RA$ is $n$ by $n$, and Lecture 33 tells us what it is: "another projection, onto the row space". Directly,

$$
RA = A^{\mathsf T}(AA^{\mathsf T})^{-1}A .
$$

This is the projection formula $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ of Chapter 8 with $A^{\mathsf T}$ written in place of $A$ (allowed, because $A^{\mathsf T}$ has independent columns), so it projects onto the column space of $A^{\mathsf T}$, which is the row space $C(A^{\mathsf T})$. It cannot be the identity, because it sends the nullspace to zero.

> **Worked example 18.2: a right inverse of a 2 by 3 matrix**
>
> Let $B = \begin{bmatrix} 1 & 1 & 1\\ 0 & 1 & 3\end{bmatrix}$, which is the transpose of the matrix of Example 18.1. Its two rows are independent, so $r = m = 2 < n = 3$.
>
> $BB^{\mathsf T} = \begin{bmatrix} 3 & 4\\ 4 & 10\end{bmatrix}$ (the same matrix as before) with inverse $\tfrac{1}{14}\begin{bmatrix} 10 & -4\\ -4 & 3\end{bmatrix}$, so
>
> $R = B^{\mathsf T}(BB^{\mathsf T})^{-1} = \tfrac{1}{14}\begin{bmatrix} 10 & -4\\ 6 & -1\\ -2 & 5\end{bmatrix}$.
>
> Check: $BR = \tfrac{1}{14}\begin{bmatrix} 10 + 6 - 2 & -4 - 1 + 5\\ 0 + 6 - 6 & 0 - 1 + 15\end{bmatrix} = I_2$. In the other order, $RB$ is a $3$ by $3$ projection of trace $2$, equal to the same matrix as $AL$ in Example 18.1, because here $B = A^{\mathsf T}$ and $R = L^{\mathsf T}$ and that matrix is symmetric.
>
> Solve $B\mathbf{x} = (3, 5)$. The right inverse gives $\mathbf{x} = R(3, 5) = \tfrac{1}{14}(30 - 20,\ 18 - 5,\ -6 + 25) = \tfrac{1}{14}(10, 13, 19)$. Check: $x_1 + x_2 + x_3 = 42/14 = 3$ and $x_2 + 3x_3 = (13 + 57)/14 = 5$.
>
> The nullspace of $B$ is spanned by $\mathbf{n} = (2, -3, 1)$ (indeed $2 - 3 + 1 = 0$ and $-3 + 3 = 0$), so every solution is $\mathbf{x} + t\mathbf{n}$. For instance $t = -19/14$ gives $\mathbf{y} = (-2, 5, 0)$, another solution that you can verify by hand.

### Why this solution is special

The solution $\mathbf{x} = R\mathbf{b}$ is not just any solution. It lies in the **row space**: $R\mathbf{b} = A^{\mathsf T}\big((AA^{\mathsf T})^{-1}\mathbf{b}\big)$ is a combination of the rows of $A$. In the example, $\mathbf{x}\cdot\mathbf{n} = (20 - 39 + 19)/14 = 0$. Every other solution is $\mathbf{x} + \mathbf{z}$ with $\mathbf{z}$ in $N(A)$, and a row-space vector is perpendicular to every nullspace vector, so by Pythagoras $\|\mathbf{x} + \mathbf{z}\|^2 = \|\mathbf{x}\|^2 + \|\mathbf{z}\|^2 \ge \|\mathbf{x}\|^2$, with equality only when $\mathbf{z} = \mathbf{0}$. It is also the *only* solution in the row space: two row-space solutions differ by a vector that lies in both the row space and the nullspace, and such a vector is orthogonal to itself, hence $\mathbf{0}$. In the example $\mathbf{z} = t\mathbf{n}$, and $\|\mathbf{x}\|^2 = 45/14 \approx 3.21$ while $\|\mathbf{y}\|^2 = 29$; the numbers match the Pythagoras formula, $45/14 + (19/14)^2\cdot 14 = 29$.

> **Key idea: the right inverse picks the shortest solution**
>
> If $A$ has full row rank, $R\mathbf{b} = A^{\mathsf T}(AA^{\mathsf T})^{-1}\mathbf{b}$ is the unique solution of $A\mathbf{x} = \mathbf{b}$ lying in the row space, and it is the solution of smallest length. Other right inverses exist (for example $\begin{bmatrix} 1 & -1\\ 0 & 1\\ 0 & 0\end{bmatrix}$ for $B$ above), but their solutions can be longer.

Left and right inverses are the mirror images of each other, and between them they cover all matrices of full rank. But most matrices in practice have *neither* full column rank nor full row rank. That is the case that needs the pseudoinverse.

## 18.5 When both nullspaces are present: the best possible inverse

### The real problem

Take the matrix $A = \begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$ from the 18.06 final exam (Problem 6). Its second column is twice its first, so $r = 1$, while $m = 3$ and $n = 2$. The nullspace $N(A)$ is the line through $(-2, 1)$, and the left nullspace $N(A^{\mathsf T})$ is a plane. $A$ has no left inverse, because $A(-2, 1) = \mathbf{0}$, and no right inverse, because $A\mathbf{x} = \mathbf{b}$ is not solvable for every $\mathbf{b}$: every $A\mathbf{x}$ is a multiple of $(1, 2, 3)$. Both obstructions are present at once.

Lecture 33 asks: "what's a kind of reasonable inverse for a matrix for the completely general matrix?" and answers by looking at what $A$ actually does. The nullspace is destroyed by $A$ and cannot be revived. Everything that is *not* destroyed happens between two $r$-dimensional spaces: the row space and the column space.

### A is a perfect map from row space to column space

Every $\mathbf{x}$ in $\mathbb{R}^n$ splits uniquely as $\mathbf{x} = \mathbf{x}_r + \mathbf{x}_n$ with $\mathbf{x}_r$ in the row space and $\mathbf{x}_n$ in the nullspace (they are orthogonal complements). Then $A\mathbf{x} = A\mathbf{x}_r$: the matrix throws $\mathbf{x}_n$ away. Strang's remark: "Almost all vectors have a row space component and a null space component. And it's killing the null space component."

> **Theorem 18.3 (row space to column space is one-to-one and onto)**
>
> Let $\mathbf{x}$ and $\mathbf{y}$ be vectors in the row space $C(A^{\mathsf T})$. If $\mathbf{x} \ne \mathbf{y}$ then $A\mathbf{x} \ne A\mathbf{y}$. Moreover every vector of the column space $C(A)$ equals $A\mathbf{x}$ for exactly one $\mathbf{x}$ in the row space.

**Proof.** The proof is the one Strang gives in the lecture ("I haven't written down proof very much, but I'm going to use that word once"). Suppose $A\mathbf{x} = A\mathbf{y}$ with $\mathbf{x}$, $\mathbf{y}$ in the row space. Then $A(\mathbf{x} - \mathbf{y}) = \mathbf{0}$, so $\mathbf{x} - \mathbf{y}$ is in the nullspace. But the row space is a subspace, so $\mathbf{x} - \mathbf{y}$ is also in the row space. A vector in both the nullspace and the row space is orthogonal to itself, so it is $\mathbf{0}$. Therefore $\mathbf{x} = \mathbf{y}$. We have shown "$A\mathbf{x} = A\mathbf{y}$ implies $\mathbf{x} = \mathbf{y}$", which is the contrapositive of the first claim and so equivalent to it.

For "onto": take a basis $\mathbf{w}_1, \dots, \mathbf{w}_r$ of the row space. Their images $A\mathbf{w}_1, \dots, A\mathbf{w}_r$ are independent: if $\sum c_i A\mathbf{w}_i = \mathbf{0}$ then $A(\sum c_i \mathbf{w}_i) = \mathbf{0}$, so the row space vector $\sum c_i\mathbf{w}_i$ is $\mathbf{0}$ by the first part, and then all $c_i = 0$ because the $\mathbf{w}_i$ are independent. So there are $r$ independent vectors inside $C(A)$, which has dimension $r$, and they must be a basis of $C(A)$. Every vector of $C(A)$ is therefore a combination $\sum c_i A\mathbf{w}_i = A(\sum c_i\mathbf{w}_i)$ of images of row space vectors. Uniqueness is the first part. ∎

In words, restricted to these two $r$-dimensional spaces, $A$ is an *invertible* map. Strang's phrase: "from the row space to the column space, A is perfect".

### Definition of the pseudoinverse

That perfect map has an inverse, and we extend it to all of $\mathbb{R}^m$ by sending the left nullspace to zero. This is the **pseudoinverse** $A^+$ (read "$A$ plus"). Precisely, $A^+$ is the $n$ by $m$ matrix with two properties:

1. For every $\mathbf{x}$ in the row space $C(A^{\mathsf T})$: $A^+(A\mathbf{x}) = \mathbf{x}$.
2. For every $\mathbf{e}$ in the left nullspace $N(A^{\mathsf T})$: $A^+\mathbf{e} = \mathbf{0}$.

Why do these two properties describe exactly one matrix? Any $\mathbf{b}$ in $\mathbb{R}^m$ splits uniquely as $\mathbf{b} = \mathbf{p} + \mathbf{e}$ with $\mathbf{p}$ in $C(A)$ and $\mathbf{e}$ in $N(A^{\mathsf T})$. By Theorem 18.3, $\mathbf{p} = A\mathbf{x}_r$ for a unique row space vector $\mathbf{x}_r$. Property 1 forces $A^+\mathbf{p} = \mathbf{x}_r$ and property 2 forces $A^+\mathbf{e} = \mathbf{0}$, so $A^+\mathbf{b} = \mathbf{x}_r$ is completely determined. The map $\mathbf{b} \mapsto \mathbf{p} \mapsto \mathbf{x}_r$ is linear (a projection followed by the inverse of a linear one-to-one map), so it is multiplication by a matrix. In short:

$$
A^+\mathbf{b} = \text{the unique row space vector } \mathbf{x}_r \text{ with } A\mathbf{x}_r = \mathbf{p}, \quad \mathbf{p} = \text{projection of } \mathbf{b} \text{ onto } C(A).
$$

<!-- visual:f18-3 -->

The figure is Strang's picture. On the left is $\mathbb{R}^n$ with the row space and nullspace; on the right is $\mathbb{R}^m$ with the column space and left nullspace. $A$ carries each row space vector to a column space vector (top arrow) and kills the nullspace. $A^+$ carries the column space back (bottom arrow) and kills the left nullspace. Notice that the two nullspaces do not take part in the correspondence at all; they are only *where the information is thrown away*.

### What A⁺A and AA⁺ are

> **Theorem 18.4 (the two products are projections)**
>
> $A^+A$ is the orthogonal projection onto the row space $C(A^{\mathsf T})$, and $AA^+$ is the orthogonal projection onto the column space $C(A)$. In particular neither is the identity unless the corresponding nullspace is $\{\mathbf{0}\}$.

**Proof.** Write $\mathbf{x} = \mathbf{x}_r + \mathbf{x}_n$. Then $A^+A\mathbf{x} = A^+A\mathbf{x}_r + A^+A\mathbf{x}_n = \mathbf{x}_r + A^+\mathbf{0} = \mathbf{x}_r$ by property 1. That is the projection of $\mathbf{x}$ onto the row space. Now write $\mathbf{b} = \mathbf{p} + \mathbf{e}$. Then $AA^+\mathbf{b} = A(\mathbf{x}_r)$ with $A\mathbf{x}_r = \mathbf{p}$, which is $\mathbf{p}$, the projection onto the column space. ∎

Lecture 33 sees this on the diagonal matrix $\Sigma$ ($\Sigma\Sigma^+$ has "R ones, and all the rest, zeroes", where R is the rank $r$, and is of size $m$ by $m$; $\Sigma^+\Sigma$ is of size $n$ by $n$) and sums it up: "if you multiply on the left, you don't get the identity, if you multiply on the right, you don't get the identity, what you get is the projection." In block form,

$$
A^+A = \begin{bmatrix} I_r & 0\\ 0 & 0\end{bmatrix} \text{ in a basis adapted to row space and nullspace,} \qquad AA^+ = \begin{bmatrix} I_r & 0\\ 0 & 0\end{bmatrix} \text{ in a basis adapted to } C(A) \text{ and } N(A^{\mathsf T}) .
$$

Compare this with the earlier cases: for full column rank, $A^+A = I_n$ because the row space is everything; for full row rank, $AA^+ = I_m$ because the column space is everything. The pseudoinverse covers all of them.

## 18.6 Computing A⁺ from the SVD

### The recipe

Chapter 16 showed that the SVD finds orthonormal bases in which $A$ becomes diagonal: $A = U\Sigma V^{\mathsf T}$ with $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ for $i \le r$, $A\mathbf{v}_i = \mathbf{0}$ for $i > r$, and $\mathbf{v}_1, \dots, \mathbf{v}_r$ a basis of the row space, $\mathbf{u}_1, \dots, \mathbf{u}_r$ a basis of the column space, $\mathbf{u}_{r+1}, \dots, \mathbf{u}_m$ a basis of the left nullspace. In this language the "perfect map" is $\mathbf{v}_i \mapsto \sigma_i\mathbf{u}_i$, whose inverse is plainly $\mathbf{u}_i \mapsto \mathbf{v}_i/\sigma_i$.

Lecture 33 gets there by asking for the pseudoinverse of the diagonal matrix $\Sigma$. If $\Sigma$ were an invertible diagonal matrix, its inverse would have $1/\sigma_1, \dots$ on the diagonal; since only $r$ entries are nonzero, we invert those $r$ and leave the rest zero. Define the $n$ by $m$ matrix $\Sigma^+$ to have $1/\sigma_1, \dots, 1/\sigma_r$ on its diagonal and zeros elsewhere (the transposed shape of $\Sigma$). The recipe:

$$
A = U\Sigma V^{\mathsf T} \quad\Longrightarrow\quad A^+ = V\Sigma^+U^{\mathsf T} .
$$

> **Theorem 18.5 (pseudoinverse from the SVD)**
>
> $V\Sigma^+U^{\mathsf T}$ has properties 1 and 2 of Section 18.5, so $A^+ = V\Sigma^+U^{\mathsf T}$.

**Proof.** The matrix $V\Sigma^+U^{\mathsf T}$ sends $\mathbf{u}_i$ to $V\Sigma^+\mathbf{e}_i$ (because $U^{\mathsf T}\mathbf{u}_i = \mathbf{e}_i$, the $i$th unit vector, since $U$ is orthogonal). By the shape of $\Sigma^+$ this is $\mathbf{v}_i/\sigma_i$ for $i \le r$ and $\mathbf{0}$ for $i > r$.

Property 2: a vector $\mathbf{e}$ of $N(A^{\mathsf T})$ is a combination of $\mathbf{u}_{r+1}, \dots, \mathbf{u}_m$, all sent to $\mathbf{0}$. So $V\Sigma^+U^{\mathsf T}\mathbf{e} = \mathbf{0}$.

Property 1: a vector $\mathbf{x}$ of the row space is $\mathbf{x} = \sum_{i \le r} c_i\mathbf{v}_i$. Then $A\mathbf{x} = \sum c_i\sigma_i\mathbf{u}_i$, and $V\Sigma^+U^{\mathsf T}$ applied to it gives $\sum c_i\sigma_i(\mathbf{v}_i/\sigma_i) = \mathbf{x}$. ∎

Strang's summary: "the beauty of the singular value decomposition is, it puts all the problems into this diagonal matrix where it's clear what to do." The orthogonal factors invert trivially ($V^{\mathsf T}$ has inverse $V$, $U$ has inverse $U^{\mathsf T}$); only $\Sigma$ is troublesome, and for it we invert what can be inverted. He adds a remark about minimality: you *could* put extra entries in the zero positions of $\Sigma^+$, since they multiply zeros, "but then the good pseudo-inverse is the one with no extra stuff": it is "kind of the minimal matrix that gives the best result". In our language: a nonzero entry in a column of $\Sigma^+$ beyond the $r$th would send a left-nullspace vector to something nonzero (violating property 2), and a nonzero entry in a row beyond the $r$th would give outputs with a nullspace component, which makes the answer longer without making it better.

For the diagonal matrix itself the products are

$$
\Sigma\Sigma^+ = \begin{bmatrix} I_r & 0\\ 0 & 0\end{bmatrix} (m \text{ by } m), \qquad \Sigma^+\Sigma = \begin{bmatrix} I_r & 0\\ 0 & 0\end{bmatrix} (n \text{ by } n),
$$

the $r$ ones and all the rest zeroes described in the lecture.

> **Worked example 18.3: the pseudoinverse of the final-exam matrix**
>
> $A = \begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$. The final-exam solution gives $A^{\mathsf T}A = \begin{bmatrix} 14 & 28\\ 28 & 56\end{bmatrix}$ with eigenvalues $70$ and $0$, eigenvectors $\tfrac{1}{\sqrt 5}(1, 2)$ and $\tfrac{1}{\sqrt 5}(-2, 1)$; and $AA^{\mathsf T}$ has eigenvalues $70, 0, 0$ with eigenvectors $\tfrac{1}{\sqrt{14}}(1, 2, 3)$, $\tfrac{1}{\sqrt 5}(-2, 1, 0)$ and $\tfrac{1}{\sqrt{70}}(3, 6, -5)$.
>
> So $r = 1$, $\sigma_1 = \sqrt{70}$, $\mathbf{v}_1 = \tfrac{1}{\sqrt 5}(1, 2)$, $\mathbf{u}_1 = \tfrac{1}{\sqrt{14}}(1, 2, 3)$. Check $A\mathbf{v}_1 = \tfrac{1}{\sqrt 5}(5, 10, 15) = \sqrt 5\,(1, 2, 3)$, and $\sigma_1\mathbf{u}_1 = \sqrt{70}/\sqrt{14}\,(1, 2, 3) = \sqrt 5\,(1, 2, 3)$. They agree.
>
> $\Sigma^+$ is $2$ by $3$ with the single nonzero entry $1/\sqrt{70}$ in the top left corner. Only the first columns matter, so
>
> $A^+ = \frac{1}{\sigma_1}\mathbf{v}_1\mathbf{u}_1^{\mathsf T} = \frac{1}{\sqrt{70}}\cdot\frac{1}{\sqrt 5\sqrt{14}}\begin{bmatrix} 1\\ 2\end{bmatrix}\begin{bmatrix} 1 & 2 & 3\end{bmatrix} = \frac{1}{70}\begin{bmatrix} 1 & 2 & 3\\ 2 & 4 & 6\end{bmatrix}$,
>
> because $\sqrt 5\sqrt{14} = \sqrt{70}$. This is $A^{\mathsf T}/70$.
>
> Checks. $A^+A = \tfrac{1}{70}\begin{bmatrix} 14 & 28\\ 28 & 56\end{bmatrix} = \tfrac{1}{5}\begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}$, the projection onto the line through $(1, 2)$. $AA^+ = \tfrac{1}{14}\begin{bmatrix} 1 & 2 & 3\\ 2 & 4 & 6\\ 3 & 6 & 9\end{bmatrix}$, the projection onto the line through $(1, 2, 3)$. Property 1: for $\mathbf{x} = (1, 2)$ in the row space, $A\mathbf{x} = (5, 10, 15)$ and $A^+(5, 10, 15) = \tfrac{1}{70}(5 + 20 + 45,\ 10 + 40 + 90) = (1, 2)$. Property 2: $(2, -1, 0)$ lies in $N(A^{\mathsf T})$ and $A^+(2, -1, 0) = \tfrac{1}{70}(2 - 2,\ 4 - 4) = (0, 0)$.

### A shortcut for rank one

The calculation had a pattern. If $A$ has rank one, then $A = \sigma\mathbf{u}\mathbf{v}^{\mathsf T}$ with unit vectors $\mathbf{u}$, $\mathbf{v}$. Its pseudoinverse is $A^+ = \sigma^{-1}\mathbf{v}\mathbf{u}^{\mathsf T} = A^{\mathsf T}/\sigma^2$, and $\sigma^2$ is the sum of the squares of all entries of $A$ (the sum of the squares of the entries is $\operatorname{trace}(A^{\mathsf T}A) = \sigma^2$). For the example the entries square-sum to $1 + 4 + 9 + 4 + 16 + 36 = 70$. Exercise 9 asks you to prove this.

### Experiment: see the pseudoinverse act on a vector

<!-- visual:i18-1 -->

In the interactive you choose a $2$ by $2$ matrix $A$ and a vector $\mathbf{x}$. The tool draws $\mathbf{x}$ split into its row space part $\mathbf{x}_r$ and nullspace part $\mathbf{x}_n$, shows $A\mathbf{x}$ in the output plane, and then applies $A^+$ to $A\mathbf{x}$. Start with the default rank-one matrix $\begin{bmatrix} 1 & 2\\ 1 & 2\end{bmatrix}$ and $\mathbf{x} = (3, 1)$. Move $\mathbf{x}$ along the nullspace direction $(2, -1)$: the output $A\mathbf{x}$ does not move at all, and $A^+A\mathbf{x}$ stays at $\mathbf{x}_r = (1, 2)$. Move $\mathbf{x}$ along the row space direction $(1, 2)$ and $A\mathbf{x}$ moves along $(1, 1)$. Then make the matrix invertible, for example by changing the entry $a_{22}$ to $3$, and watch $A^+$ become $A^{-1}$, with $\mathbf{x}_n$ vanishing. The thing to notice: $A^+$ always returns the *row space part* of $\mathbf{x}$. It can never recover $\mathbf{x}_n$ because $A$ already destroyed it.

## 18.7 Other ways to the pseudoinverse, and the special cases

### The simple cases are all pseudoinverses

The pseudoinverse exists for every matrix, so it had better agree with the inverses we already built.

> **Theorem 18.6 (the earlier inverses are special cases)**
>
> If $A$ is square and invertible, $A^+ = A^{-1}$. If $A$ has full column rank ($r = n$), $A^+ = (A^{\mathsf T}A)^{-1}A^{\mathsf T}$. If $A$ has full row rank ($r = m$), $A^+ = A^{\mathsf T}(AA^{\mathsf T})^{-1}$.

**Proof.** We check properties 1 and 2 of Section 18.5.

*Invertible.* $N(A^{\mathsf T}) = \{\mathbf{0}\}$, so property 2 only asks $A^{-1}\mathbf{0} = \mathbf{0}$, which is automatic, and $A^{-1}(A\mathbf{x}) = \mathbf{x}$ for all $\mathbf{x}$.

*Full column rank.* For $L = (A^{\mathsf T}A)^{-1}A^{\mathsf T}$: if $\mathbf{e}$ is in $N(A^{\mathsf T})$ then $L\mathbf{e} = (A^{\mathsf T}A)^{-1}\mathbf{0} = \mathbf{0}$, which is property 2. The row space is all of $\mathbb{R}^n$ because $r = n$, and $LA\mathbf{x} = \mathbf{x}$ for all $\mathbf{x}$, which is property 1.

*Full row rank.* For $R = A^{\mathsf T}(AA^{\mathsf T})^{-1}$: $N(A^{\mathsf T}) = \{\mathbf{0}\}$, so property 2 is automatic ($R\mathbf{0} = \mathbf{0}$). A row space vector has the form $\mathbf{x} = A^{\mathsf T}\mathbf{z}$, and then $RA\mathbf{x} = A^{\mathsf T}(AA^{\mathsf T})^{-1}AA^{\mathsf T}\mathbf{z} = A^{\mathsf T}\mathbf{z} = \mathbf{x}$. ∎

So the left inverse of Section 18.3 and the right inverse of Section 18.4 are the *special* left and right inverses singled out by the pseudoinverse. This also explains Section 18.4's "shortest solution" property, which we prove in general in Section 18.8. The course's ZoomNotes summary (supplementary material) lists exactly these three formulas as the special cases of $A^+$.

### Computing by hand: factor A = CR

The SVD needs eigenvalues, which can mean square roots. For small exact computations there is a rational route. In Chapter 5 elimination produced $R_0 = \operatorname{rref}(A)$, and the pivot columns of $A$ give a matrix $C$ with independent columns. Then $A = CR$, where $R$ is the $r$ by $n$ matrix of the nonzero rows of $R_0$, and $C$ is $m$ by $r$. Both $C$ and $R$ have rank $r$: $C$ has full column rank and $R$ has full row rank. (The course's ZoomNotes list this as $A = CR$, with $A^+ = R^+C^+$.) Notation warning: in this subsection and in Worked example 18.4 and Exercise 10, $R$ is this row factor of $A$, *not* the right inverse $A^{\mathsf T}(AA^{\mathsf T})^{-1}$ of Section 18.4. The right inverse of the factor $R$ is written $R^+$.

> **Theorem 18.7 (pseudoinverse of a full-rank factorisation)**
>
> If $A = CR$ with $C$ ($m$ by $r$) of full column rank and $R$ ($r$ by $n$) of full row rank, then
>
> $A^+ = R^{\mathsf T}(RR^{\mathsf T})^{-1}\,(C^{\mathsf T}C)^{-1}C^{\mathsf T} = R^+C^+$.

**Proof.** Call the right-hand side $X$. First identify the four subspaces of $A$ in terms of $C$ and $R$. Since $R$ has rank $r$ and $r$ rows, $R\mathbf{x}$ takes every value in $\mathbb{R}^r$, so $C(A) = C(CR) = C(C)$. Similarly $A^{\mathsf T} = R^{\mathsf T}C^{\mathsf T}$ and $C^{\mathsf T}$ takes every value in $\mathbb{R}^r$, so $C(A^{\mathsf T}) = C(R^{\mathsf T})$. And $\mathbf{y}$ is in $N(A^{\mathsf T})$ when $R^{\mathsf T}(C^{\mathsf T}\mathbf{y}) = \mathbf{0}$; since $R^{\mathsf T}$ has independent columns, this happens exactly when $C^{\mathsf T}\mathbf{y} = \mathbf{0}$, so $N(A^{\mathsf T}) = N(C^{\mathsf T})$.

Property 2: if $\mathbf{e}$ is in $N(A^{\mathsf T}) = N(C^{\mathsf T})$, the rightmost factor of $X$ sends it to $C^{\mathsf T}\mathbf{e} = \mathbf{0}$, so $X\mathbf{e} = \mathbf{0}$.

Property 1: if $\mathbf{x}$ is in the row space $C(R^{\mathsf T})$, then
$XA\mathbf{x} = R^{\mathsf T}(RR^{\mathsf T})^{-1}(C^{\mathsf T}C)^{-1}C^{\mathsf T}CR\mathbf{x} = R^{\mathsf T}(RR^{\mathsf T})^{-1}R\mathbf{x}$, and the last expression is the projection of $\mathbf{x}$ onto $C(R^{\mathsf T})$ (Section 18.4). That equals $\mathbf{x}$ because $\mathbf{x}$ is already in that space. ∎

> **Worked example 18.4: a 3 by 3 singular matrix, in exact fractions**
>
> $A = \begin{bmatrix} 1 & 1 & 0\\ 0 & 1 & 1\\ 1 & 2 & 1\end{bmatrix}$. The third row is the sum of the first two, so $r = 2$. Column 3 equals column 2 minus column 1. Take $C$ = columns 1 and 2 of $A$, and the coefficients that rebuild each column from them:
>
> $C = \begin{bmatrix} 1 & 1\\ 0 & 1\\ 1 & 2\end{bmatrix}, \qquad R = \begin{bmatrix} 1 & 0 & -1\\ 0 & 1 & 1\end{bmatrix}, \qquad CR = \begin{bmatrix} 1 & 1 & 0\\ 0 & 1 & 1\\ 1 & 2 & 1\end{bmatrix} = A$.
>
> Left factor: $C^{\mathsf T}C = \begin{bmatrix} 2 & 3\\ 3 & 6\end{bmatrix}$ with determinant $3$, so $(C^{\mathsf T}C)^{-1} = \tfrac13\begin{bmatrix} 6 & -3\\ -3 & 2\end{bmatrix}$ and
>
> $C^+ = (C^{\mathsf T}C)^{-1}C^{\mathsf T} = \tfrac13\begin{bmatrix} 3 & -3 & 0\\ -1 & 2 & 1\end{bmatrix}$.
>
> Right factor: $RR^{\mathsf T} = \begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$ with inverse $\tfrac13\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, so
>
> $R^+ = R^{\mathsf T}(RR^{\mathsf T})^{-1} = \tfrac13\begin{bmatrix} 2 & 1\\ 1 & 2\\ -1 & 1\end{bmatrix}$.
>
> Multiply: $A^+ = R^+C^+ = \tfrac19\begin{bmatrix} 2 & 1\\ 1 & 2\\ -1 & 1\end{bmatrix}\begin{bmatrix} 3 & -3 & 0\\ -1 & 2 & 1\end{bmatrix} = \tfrac19\begin{bmatrix} 5 & -4 & 1\\ 1 & 1 & 2\\ -4 & 5 & 1\end{bmatrix}$.
>
> Checks. $A(0, 1, 1) = (1, 2, 3)$, so take $\mathbf{b} = (1, 2, 3)$: $A^+\mathbf{b} = \tfrac19(5 - 8 + 3,\ 1 + 2 + 6,\ -4 + 10 + 3) = (0, 1, 1)$, which is the row-space solution (it equals the second row of $R$). The left nullspace contains $\mathbf{y} = (1, 1, -1)$ (check $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ column by column: $1 - 1 = 0$, $1 + 1 - 2 = 0$, $1 - 1 = 0$), and $A^+\mathbf{y} = \tfrac19(5 - 4 - 1,\ 1 + 1 - 2,\ -4 + 5 - 1) = \mathbf{0}$. Finally $A^+A$ has trace $2 = r$ and $A^+A$ is symmetric, as a projection must be.

## 18.8 What the pseudoinverse means for least squares

### The real problem

Suppose a statistician fits a model with several measured features and uses the least-squares method of Chapter 8. The solution is $\widehat{\mathbf{x}} = (A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b}$, valid only when $A^{\mathsf T}A$ is invertible, that is, when the columns of $A$ are independent. Lecture 33 describes the danger vividly: "maybe we just repeated an experiment ... maybe they're not independent. Well, in that case, that $A^{\mathsf T}A$ matrix that they depend on becomes singular. So then that's when they needed the pseudo-inverse, it just arrived at the right moment." The same trouble appears whenever two measured features carry the same information.

When $A^{\mathsf T}A$ is singular, the normal equations $A^{\mathsf T}A\widehat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ still have solutions (they are always consistent; the proof of Theorem 18.8 below shows why), but infinitely many. Which one should we report?

> **Theorem 18.8 (the pseudoinverse solves least squares with minimum length)**
>
> For every $\mathbf{b}$, the vector $\mathbf{x}^+ = A^+\mathbf{b}$ minimises $\|A\mathbf{x} - \mathbf{b}\|$ over all $\mathbf{x}$. Every other minimiser has the form $\mathbf{x}^+ + \mathbf{n}$ with $\mathbf{n} \ne \mathbf{0}$ in $N(A)$, and is strictly longer: $\|\mathbf{x}^+ + \mathbf{n}\|^2 = \|\mathbf{x}^+\|^2 + \|\mathbf{n}\|^2$.

**Proof.** Split $\mathbf{b} = \mathbf{p} + \mathbf{e}$ with $\mathbf{p}$ in $C(A)$ and $\mathbf{e}$ in $N(A^{\mathsf T})$. For any $\mathbf{x}$, the vector $A\mathbf{x} - \mathbf{p}$ lies in $C(A)$ and $\mathbf{p} - \mathbf{b} = -\mathbf{e}$ lies in $N(A^{\mathsf T})$, and these two spaces are orthogonal, so by Pythagoras

$$
\|A\mathbf{x} - \mathbf{b}\|^2 = \|A\mathbf{x} - \mathbf{p}\|^2 + \|\mathbf{e}\|^2 .
$$

The second term does not depend on $\mathbf{x}$, so the minimum is $\|\mathbf{e}\|^2$ and it is attained exactly when $A\mathbf{x} = \mathbf{p}$. By Theorem 18.3 one solution of $A\mathbf{x} = \mathbf{p}$ lies in the row space, call it $\mathbf{x}_r$; all others are $\mathbf{x}_r + \mathbf{n}$ with $\mathbf{n}$ in $N(A)$. And $\mathbf{x}_r$ is orthogonal to $\mathbf{n}$, so $\|\mathbf{x}_r + \mathbf{n}\|^2 = \|\mathbf{x}_r\|^2 + \|\mathbf{n}\|^2$. It remains to see that $\mathbf{x}_r = A^+\mathbf{b}$: by properties 1 and 2, $A^+\mathbf{b} = A^+\mathbf{p} + A^+\mathbf{e} = \mathbf{x}_r + \mathbf{0}$. ∎

The minimisers in Theorem 18.8 are exactly the solutions of the normal equations. Indeed $\mathbf{b} - A\mathbf{x} = \mathbf{e} + (\mathbf{p} - A\mathbf{x})$, where $A^{\mathsf T}\mathbf{e} = \mathbf{0}$ and $\mathbf{p} - A\mathbf{x}$ lies in $C(A)$. So $A^{\mathsf T}(\mathbf{b} - A\mathbf{x}) = \mathbf{0}$ holds exactly when $\mathbf{p} - A\mathbf{x}$ is in $N(A^{\mathsf T})$ as well as in $C(A)$, that is, when $\mathbf{p} - A\mathbf{x} = \mathbf{0}$. In particular the normal equations always have the solution $A^+\mathbf{b}$, which is why they are always consistent.

So "least squares with the shortest answer" is exactly the pseudoinverse. This is the "least-squares meaning" of $A^+$: **$A^+\mathbf{b}$ is the least-squares solution of smallest length.** When $A$ has independent columns there is only one least-squares solution and $A^+\mathbf{b} = L\mathbf{b}$, the old formula. When $A$ has independent rows and $\mathbf{b}$ is any vector, $\mathbf{p} = \mathbf{b}$ and $A^+\mathbf{b}$ is the minimum-length exact solution of Section 18.4.

> **Worked example 18.5: duplicated information**
>
> Use $A = \begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$ again, but now think of it as data: two features, the second of which is exactly twice the first, and observed outcomes $\mathbf{b} = (1, 0, 2)$. Then $A^{\mathsf T}A = \begin{bmatrix} 14 & 28\\ 28 & 56\end{bmatrix}$ has determinant $14\cdot 56 - 28^2 = 0$, so $(A^{\mathsf T}A)^{-1}$ does not exist and the standard formula fails.
>
> Normal equations: $A^{\mathsf T}\mathbf{b} = (1 + 0 + 6,\ 2 + 0 + 12) = (7, 14)$. Both normal equations reduce to $14x_1 + 28x_2 = 7$, that is $x_1 + 2x_2 = \tfrac12$. So *every* point of the line $x_1 + 2x_2 = \tfrac12$ is a least-squares solution, for instance $(\tfrac12, 0)$ or $(0, \tfrac14)$, because $A\mathbf{x} = (x_1 + 2x_2)(1, 2, 3) = \tfrac12(1, 2, 3)$ for all of them. The projection is $\mathbf{p} = (\tfrac12, 1, \tfrac32)$ and the error is $\mathbf{e} = \mathbf{b} - \mathbf{p} = (\tfrac12, -1, \tfrac12)$, which is perpendicular to $(1, 2, 3)$: $\tfrac12 - 2 + \tfrac32 = 0$.
>
> The pseudoinverse picks one point: $\mathbf{x}^+ = A^+\mathbf{b} = \tfrac{1}{70}(1 + 0 + 6,\ 2 + 0 + 12) = (\tfrac{1}{10}, \tfrac15)$. It lies on the line ($\tfrac1{10} + \tfrac25 = \tfrac12$) and in the row space (it is a multiple of $(1, 2)$). Its squared length is $\tfrac1{20}$, shorter than $\|(\tfrac12, 0)\|^2 = \tfrac14$ and $\|(0, \tfrac14)\|^2 = \tfrac1{16}$.

<!-- visual:f18-4 -->

In the figure, the plane is the $(x_1, x_2)$-plane. All the points of the slanted line are equally good least-squares solutions. The row space line through $(1, 2)$ is perpendicular to the nullspace direction $(-2, 1)$, which is also the direction of the slanted line. The pseudoinverse solution is the point where the row space line crosses the slanted line, the foot of the perpendicular from the origin, and so the closest point to the origin.

### Edge cases and warnings

> **Warning: the pseudoinverse is not a drop-in replacement for the inverse**
>
> The rule $(AB)^{-1} = B^{-1}A^{-1}$ fails for pseudoinverses. For $A = \begin{bmatrix} 1 & 1\end{bmatrix}$ and $B = \begin{bmatrix} 1\\ 0\end{bmatrix}$ we get $AB = [1]$, so $(AB)^+ = [1]$, but $B^+A^+ = \begin{bmatrix} 1 & 0\end{bmatrix}\begin{bmatrix} 1/2\\ 1/2\end{bmatrix} = [\tfrac12]$. The product rule does hold in special cases, for instance when $A$ has full column rank and $B$ has full row rank (Exercise 12). The rules that *do* hold are $(A^+)^+ = A$ and $(A^{\mathsf T})^+ = (A^+)^{\mathsf T}$ (Exercise 11).

> **Warning: the rank decision is fragile**
>
> $A^+$ depends on $r$, and $r$ is not a continuous function of the entries. Take $A_\varepsilon = \begin{bmatrix} 1 & 0\\ 0 & \varepsilon\end{bmatrix}$. For every $\varepsilon \ne 0$, $A_\varepsilon^+ = A_\varepsilon^{-1} = \begin{bmatrix} 1 & 0\\ 0 & 1/\varepsilon\end{bmatrix}$, which becomes enormous as $\varepsilon \to 0$; yet at $\varepsilon = 0$, $A_0^+ = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$. Software therefore treats singular values below a tolerance as zero. That tolerance is a modelling choice, not a mathematical fact: with noisy data, a singular value of size $10^{-12}$ is usually zero in disguise, and inverting it would multiply noise by $10^{12}$. (This is a numerical-practice remark, beyond the course.)

> **Beyond the course: characterising $A^+$ by four equations**
>
> The pseudoinverse is also often defined by the four conditions $AXA = A$, $XAX = X$, $(AX)^{\mathsf T} = AX$ and $(XA)^{\mathsf T} = XA$, which have exactly one solution $X$, namely $A^+$ (the Moore–Penrose conditions). Our defining properties imply them, and you can check them on every example in this chapter. The lecture itself does not use this form.

## 18.9 The big picture of the course

Lecture 33 is billed as a first step in the final review, and the final review of 18.06 (Lecture 34) goes through old exam questions one by one. Almost every question is an instance of one move: *read the ranks, and the four subspaces follow.* This section collects that move.

### Five questions to ask of any matrix

For an $m$ by $n$ matrix $A$:

1. What is the rank $r$, and how does it compare with $m$ and $n$?
2. Is $N(A)$ zero? (Equivalently $r = n$: independent columns, at most one solution, $A^{\mathsf T}A$ invertible, left inverse.)
3. Is $N(A^{\mathsf T})$ zero? (Equivalently $r = m$: independent rows, $A\mathbf{x} = \mathbf{b}$ always solvable, $AA^{\mathsf T}$ invertible, right inverse.)
4. If $\mathbf{b}$ is given, is it in $C(A)$, that is, is it orthogonal to $N(A^{\mathsf T})$?
5. Which vectors does $A$ destroy? Those in $N(A)$, and everything else in the row space is mapped perfectly.

> **Worked example 18.6: reading ranks off a puzzle**
>
> This is a version of the first question in Lecture 34, with an original matrix. A 3 by $n$ matrix $A$ has the property that $A\mathbf{x} = (1, 0, 0)$ has no solution while $A\mathbf{x} = (0, 1, 0)$ has exactly one solution. What can we say?
>
> *Reading the ranks.* There are three rows, so $m = 3$. A right-hand side with no solution means $r < m$, since with a pivot in every row every $\mathbf{b}$ could be solved. A right-hand side with *exactly one* solution means $N(A)$ contains only $\mathbf{0}$ (otherwise we could add a nullspace vector), so $r = n$. Hence $r = n < 3$.
>
> *An example.* Take $A = \begin{bmatrix} 0 & 0\\ 1 & 1\\ 0 & 1\end{bmatrix}$. Its columns $(0, 1, 0)$ and $(0, 1, 1)$ are independent, so $r = n = 2$. The first row is zero, so $(1, 0, 0)$ is not in $C(A)$, while $(0, 1, 0)$ is the first column, equal to $A(1, 0)$.
>
> *The consequences, one at a time.*
>
> - $A^{\mathsf T}A = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$ has determinant $1$: invertible, and positive definite since $r = n$.
> - $AA^{\mathsf T} = \begin{bmatrix} 0 & 0 & 0\\ 0 & 2 & 1\\ 0 & 1 & 1\end{bmatrix}$ has a zero first row, so it is singular (determinant $0$): positive semidefinite but not positive definite. Hence "$\det A^{\mathsf T}A = \det AA^{\mathsf T}$" is false here ($1 \ne 0$). The equality $\det(BA) = \det(AB)$ holds when both factors are square, which $A$ and $A^{\mathsf T}$ are not.
> - $A^{\mathsf T}\mathbf{y} = \mathbf{c}$ has a solution for every $\mathbf{c}$ (the matrix $A^{\mathsf T}$ is $n$ by $m$ with rank $n$, a pivot in every row) and in fact infinitely many: $N(A^{\mathsf T})$ has dimension $m - r = 1$. For $\mathbf{c} = (3, 5)$, $\mathbf{y} = (0, 3, 2)$ works, and so does $\mathbf{y} + t(1, 0, 0)$ for every $t$.
> - The left inverse is $L = (A^{\mathsf T}A)^{-1}A^{\mathsf T} = \begin{bmatrix} 2 & -1\\ -1 & 1\end{bmatrix}\begin{bmatrix} 0 & 1 & 0\\ 0 & 1 & 1\end{bmatrix} = \begin{bmatrix} 0 & 1 & -1\\ 0 & 0 & 1\end{bmatrix}$. One checks $LA = I_2$, and $AL = \begin{bmatrix} 0 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}$: the projection onto the plane of the second and third coordinate axes, which is $C(A)$.

### The map of the whole course

The following table shows where the pieces of this chapter came from. Each row is a chapter of this book, and the last column says what role it plays in the one picture.

| Chapter | Topic | Role in the big picture |
|---|---|---|
| 1–3 | Equations, elimination, $A = LU$ | Count pivots: this is how the rank $r$ is found; inverses and factorisations |
| 4–6 | Subspaces, $A\mathbf{x} = \mathbf{b}$, four subspaces | The four spaces and their dimensions $r$, $n - r$, $r$, $m - r$ |
| 7 | Graphs and networks | A concrete matrix with nonzero $N(A)$ (constant potentials) and $N(A^{\mathsf T})$ (loops): the current law is $A^{\mathsf T}\mathbf{y} = \mathbf{0}$, and the voltage law says potential differences lie in $C(A)$, orthogonal to the loops |
| 8–9 | Orthogonality, projections, least squares, Gram–Schmidt | The spaces pair off as orthogonal complements; $A^{\mathsf T}A$ and projection matrices $P$ |
| 10 | Determinants | Invertibility test; volume; only for square matrices |
| 11–15 | Eigenvalues, symmetric and complex matrices, Jordan form | Matrices as maps of a space to itself; the best bases for them |
| 16 | The SVD | Orthonormal bases for all four subspaces at once: $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ |
| 17 | Linear transformations | The same picture, with bases chosen freely |
| 18 | One-sided inverses, $A^+$ | What *inverting* means when some of the four spaces are not zero |

The last question of Lecture 34 shows the picture at work. Given the least-squares problem with $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 2\end{bmatrix}$ and $\mathbf{b} = (3, 4, 1)$, whose least-squares solution is $(11/3, -1)$, Strang asks for a different $\mathbf{b}$ whose least-squares solution is all zeros. In the language of this chapter: $A^+\mathbf{b} = \mathbf{0}$ exactly when $\mathbf{b}$ is in $N(A^{\mathsf T})$, so any vector orthogonal to both columns will do. The lecture proposes $\mathbf{b} = (1, -2, 1)$ ("one of those minus two of those, and one of those"), and indeed $1 - 2 + 1 = 0$ and $0 - 2 + 2 = 0$. The Final Exam asks the same thing for a curve fit (Problem 2c), where the answer is $\mathbf{b} = c(2, -3, 1)$.

> **Key idea: the whole course on one page**
>
> $\mathbb{R}^n = C(A^{\mathsf T}) \oplus N(A)$ and $\mathbb{R}^m = C(A) \oplus N(A^{\mathsf T})$, each an orthogonal split. $A$ is a perfect, invertible map from the $r$-dimensional row space onto the $r$-dimensional column space and destroys the nullspace. Its inverse on those two spaces, extended by zero on $N(A^{\mathsf T})$, is $A^+$. Whenever a nullspace is zero, the pseudoinverse becomes the one-sided inverse $(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ or $A^{\mathsf T}(AA^{\mathsf T})^{-1}$, or $A^{-1}$ if both vanish.

## 18.10 Exercises

1. **(Concept)** For each matrix state $m$, $n$, $r$, the dimensions of $N(A)$ and $N(A^{\mathsf T})$, and whether $A$ has a two-sided, a left or a right inverse. Then give the formula for $A^+$ in each case. $A_1 = \begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}$, $A_2 = \begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}$, $A_3 = \begin{bmatrix} 1 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix}$, $A_4 = \begin{bmatrix} 1 & 2 & 3\\ 0 & 1 & 4\end{bmatrix}$, $A_5 = \begin{bmatrix} 1 & 2 & 3\\ 2 & 4 & 6\end{bmatrix}$.
2. **(Computation)** For $A = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix}$ compute the left inverse $L = (A^{\mathsf T}A)^{-1}A^{\mathsf T}$. Verify $LA = I$, compute $AL$ and show it is symmetric with trace $2$. Find the least-squares solution $\widehat{\mathbf{x}}$ for $\mathbf{b} = (1, 1, 1)$, the projection $\mathbf{p}$ and the error $\mathbf{e}$, and check $A^{\mathsf T}\mathbf{e} = \mathbf{0}$.
3. **(Computation)** For $B = \begin{bmatrix} 1 & 0 & 1\\ 2 & 1 & 0\end{bmatrix}$ compute the right inverse $R = B^{\mathsf T}(BB^{\mathsf T})^{-1}$. Solve $B\mathbf{x} = (2, 3)$ with it, find a nullspace vector, and show that $R(2, 3)$ is shorter than the solution $(1, 1, 1)$.
4. **(Concept)** A 4 by $n$ matrix $A$ has the properties: $A\mathbf{x} = \mathbf{b}_1$ has no solution and $A\mathbf{x} = \mathbf{b}_2$ has exactly one. (a) What do these facts say about $r$, $n$, and the nullspaces? (b) Is $A^{\mathsf T}A$ invertible? Is $AA^{\mathsf T}$ positive definite? (c) How many solutions does $A^{\mathsf T}\mathbf{y} = \mathbf{c}$ have? (d) Give an example, with $A = \begin{bmatrix} 1 & 0\\ 0 & 1\\ 1 & 1\\ 0 & 0\end{bmatrix}$ and $\mathbf{b}_1$, $\mathbf{b}_2$ of your choice, and compute $\det(A^{\mathsf T}A)$ and $\det(AA^{\mathsf T})$.
5. **(Proof)** Prove that $\operatorname{rank}(AA^{\mathsf T}) = \operatorname{rank}(A)$ for every real matrix $A$, and that $AA^{\mathsf T}$ is invertible exactly when $A$ has independent rows.
6. **(Proof)** Let $A$ have independent columns and $L = (A^{\mathsf T}A)^{-1}A^{\mathsf T}$. (a) Show that for every $n$ by $m$ matrix $K$, the matrix $L + K(I - AL)$ is a left inverse of $A$. (b) Show that every left inverse $L'$ of $A$ has this form, for some $K$. (c) For $A$ of Example 18.1 and $L' = \begin{bmatrix} 1 & 0 & 0\\ -1 & 1 & 0\end{bmatrix}$, which $K$ works?
7. **(Computation)** Find $A^+$ for $A = \begin{bmatrix} 3 & 0\\ 4 & 0\end{bmatrix}$. Compute $A^+\mathbf{b}$ for $\mathbf{b} = (1, 1)$, and check by minimising $\|A\mathbf{x} - \mathbf{b}\|^2$ over $\mathbf{x} = (x_1, x_2)$ directly. Why does the pseudoinverse choose $x_2 = 0$?
8. **(Computation)** Let $\Sigma = \begin{bmatrix} 5 & 0 & 0 & 0\\ 0 & 2 & 0 & 0\\ 0 & 0 & 0 & 0\end{bmatrix}$. Find $\Sigma^+$, then $\Sigma\Sigma^+$ and $\Sigma^+\Sigma$, and say onto which subspaces these project.
9. **(Proof)** (a) Show that if $A$ has rank one then $A^+ = A^{\mathsf T}/\sigma^2$, where $\sigma^2$ is the sum of the squares of all entries of $A$. (b) Use it to find $A^+$ for $A = \begin{bmatrix} 2 & 2\\ 1 & 1\end{bmatrix}$ and compute $A^+(3, 1)$.
10. **(Computation)** Find $A^+$ for $A = \begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 1\\ 1 & 1 & 2\end{bmatrix}$ using $A = CR$ with $C$ the first two columns. Check that $A^+$ is symmetric, and use the eigenvalues of $A$ to check the trace of $A^+$.
11. **(Proof)** Using the SVD $A = U\Sigma V^{\mathsf T}$, prove (a) $(A^{\mathsf T})^+ = (A^+)^{\mathsf T}$, (b) $(A^+)^+ = A$, (c) $AA^+$ is symmetric and satisfies $(AA^+)^2 = AA^+$.
12. **(Proof and counterexample)** (a) Show that $(AB)^+ \ne B^+A^+$ for $A = \begin{bmatrix} 1 & 1\end{bmatrix}$, $B = \begin{bmatrix} 1\\ 0\end{bmatrix}$. (b) Prove that $(AB)^+ = B^+A^+$ when $A$ ($m$ by $r$) has full column rank and $B$ ($r$ by $n$) has full row rank.
13. **(Application)** A regression uses two features per observation: the length of a plank in metres, and the same length measured in a second unit that is exactly one third of a metre, so that every number in the second column is $3$ times the number in the first. The data matrix is $A = \begin{bmatrix} 1 & 3\\ 2 & 6\\ 4 & 12\end{bmatrix}$, and the outcomes are $\mathbf{b} = (2, 1, 3)$. Show that $A^{\mathsf T}A$ is singular, describe all least-squares coefficient vectors, and compute $\mathbf{x}^+ = A^+\mathbf{b}$. Compare $\mathbf{x}^+$ with the single-feature coefficient obtained from the first column alone.
14. **(Application)** A triangle network has nodes $1, 2, 3$ and edges $1 \to 2$, $2 \to 3$, $1 \to 3$. Its incidence matrix is $A = \begin{bmatrix} -1 & 1 & 0\\ 0 & -1 & 1\\ -1 & 0 & 1\end{bmatrix}$. Voltage differences measured across the three edges are $\mathbf{b} = (1, 2, 4)$, which violate Kirchhoff's voltage law. (a) Find $N(A)$ and $N(A^{\mathsf T})$. (b) Find $A^+$ and the node potentials $\mathbf{x}^+ = A^+\mathbf{b}$, and say why they sum to zero. (c) Compute the error vector and relate it to $N(A^{\mathsf T})$.
15. **(Concept, adapted from the Final Exam, Problem 3)** Vectors $\mathbf{v}_1, \dots, \mathbf{v}_n$ and $\mathbf{b}_1, \dots, \mathbf{b}_n$ in $\mathbb{R}^n$ satisfy $A\mathbf{v}_i = \mathbf{b}_i$. Put them in the columns of $V$ and $B$. (a) Write the equations as one matrix equation. What condition determines $A$ uniquely, and what is $A$? (b) Describe $C(A)$. (c) What condition makes $A$ invertible, and what is $A^{-1}$? (d) For $V = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$ and $B = \begin{bmatrix} 2 & 0\\ 1 & 1\end{bmatrix}$ find $A$ and $A^{-1}$.
16. **(Computation)** For $A = \begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}$ find the SVD data ($\sigma_i$, $\mathbf{u}_i$, $\mathbf{v}_i$) from $AA^{\mathsf T}$, assemble $A^+ = \sum_i \mathbf{v}_i\mathbf{u}_i^{\mathsf T}/\sigma_i$, and check that it equals $A^{-1}$.

### Solutions

> **Solution 18.1**
>
> $A_1$: $m = n = 2$, $r = 2$ ($\det = 4 - 6 = -2 \ne 0$). Both nullspaces are $\{\mathbf{0}\}$; two-sided inverse; $A_1^+ = A_1^{-1}$.
>
> $A_2$: $m = n = 2$, $r = 1$ (row 2 is twice row 1). $\dim N(A) = 1$ and $\dim N(A^{\mathsf T}) = 1$. No one-sided inverse. It has rank one, so $A_2^+ = A_2^{\mathsf T}/\sigma^2$ with $\sigma^2 = 1 + 4 + 4 + 16 = 25$, that is $A_2^+ = \tfrac{1}{25}\begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}$ (Exercise 9).
>
> $A_3$: $m = 3$, $n = 2$, $r = 2 = n$. $N(A) = \{\mathbf{0}\}$, $\dim N(A^{\mathsf T}) = 1$. Left inverse exists. $A_3^{\mathsf T}A_3 = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ with inverse $\tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$, so $A_3^+ = (A_3^{\mathsf T}A_3)^{-1}A_3^{\mathsf T} = \tfrac13\begin{bmatrix} 2 & -1 & 1\\ -1 & 2 & 1\end{bmatrix}$.
>
> $A_4$: $m = 2$, $n = 3$, $r = 2 = m$ (the rows are not proportional). $\dim N(A) = 1$, $N(A^{\mathsf T}) = \{\mathbf{0}\}$. Right inverse exists; $A_4^+ = A_4^{\mathsf T}(A_4A_4^{\mathsf T})^{-1}$, where $A_4A_4^{\mathsf T} = \begin{bmatrix} 14 & 14\\ 14 & 17\end{bmatrix}$ has determinant $238 - 196 = 42$.
>
> $A_5$: $m = 2$, $n = 3$, $r = 1$. $\dim N(A) = 2$, $\dim N(A^{\mathsf T}) = 1$. Neither one-sided inverse exists. Rank one: $\sigma^2 = 1 + 4 + 9 + 4 + 16 + 36 = 70$ and $A_5^+ = A_5^{\mathsf T}/70$ (a $3$ by $2$ matrix).

> **Solution 18.2**
>
> $A^{\mathsf T}A = \begin{bmatrix} 1 & 0 & 1\\ 2 & 1 & 0\end{bmatrix}\begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix} = \begin{bmatrix} 2 & 2\\ 2 & 5\end{bmatrix}$, determinant $10 - 4 = 6$, inverse $\tfrac16\begin{bmatrix} 5 & -2\\ -2 & 2\end{bmatrix}$.
>
> $L = \tfrac16\begin{bmatrix} 5 & -2\\ -2 & 2\end{bmatrix}\begin{bmatrix} 1 & 0 & 1\\ 2 & 1 & 0\end{bmatrix} = \tfrac16\begin{bmatrix} 5 - 4 & -2 & 5\\ -2 + 4 & 2 & -2\end{bmatrix} = \tfrac16\begin{bmatrix} 1 & -2 & 5\\ 2 & 2 & -2\end{bmatrix}$.
>
> $LA$: first row of $L$ with the columns of $A$: $(1 + 0 + 5,\ 2 - 2 + 0)/6 = (1, 0)$; second row: $(2 + 0 - 2,\ 4 + 2 + 0)/6 = (0, 1)$. So $LA = I_2$.
>
> $AL = \tfrac16\begin{bmatrix} 5 & 2 & 1\\ 2 & 2 & -2\\ 1 & -2 & 5\end{bmatrix}$, symmetric, trace $12/6 = 2$.
>
> For $\mathbf{b} = (1, 1, 1)$: $\widehat{\mathbf{x}} = L\mathbf{b} = \tfrac16(1 - 2 + 5,\ 2 + 2 - 2) = (\tfrac23, \tfrac13)$. Then $\mathbf{p} = A\widehat{\mathbf{x}} = (\tfrac23 + \tfrac23,\ \tfrac13,\ \tfrac23) = (\tfrac43, \tfrac13, \tfrac23)$ and $\mathbf{e} = \mathbf{b} - \mathbf{p} = (-\tfrac13, \tfrac23, \tfrac13)$. Check: $A^{\mathsf T}\mathbf{e} = (-\tfrac13 + 0 + \tfrac13,\ -\tfrac23 + \tfrac23 + 0) = (0, 0)$.

> **Solution 18.3**
>
> $BB^{\mathsf T} = \begin{bmatrix} 2 & 2\\ 2 & 5\end{bmatrix}$ (the same matrix as in Exercise 2), inverse $\tfrac16\begin{bmatrix} 5 & -2\\ -2 & 2\end{bmatrix}$. $R = B^{\mathsf T}(BB^{\mathsf T})^{-1} = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix}\tfrac16\begin{bmatrix} 5 & -2\\ -2 & 2\end{bmatrix} = \tfrac16\begin{bmatrix} 1 & 2\\ -2 & 2\\ 5 & -2\end{bmatrix}$. Check $BR$: first row of $B$ with the columns of $R$: $(1 + 5,\ 2 - 2)/6 = (1, 0)$; second row: $(2 - 2,\ 4 + 2)/6 = (0, 1)$.
>
> $\mathbf{x} = R(2, 3) = \tfrac16(2 + 6,\ -4 + 6,\ 10 - 6) = \tfrac16(8, 2, 4) = (\tfrac43, \tfrac13, \tfrac23)$. Check: $\tfrac43 + \tfrac23 = 2$ and $\tfrac83 + \tfrac13 = 3$.
>
> A nullspace vector: $\mathbf{n} = (1, -2, -1)$ since $1 - 1 = 0$ and $2 - 2 = 0$. $\mathbf{x}\cdot\mathbf{n} = \tfrac43 - \tfrac23 - \tfrac23 = 0$, so $\mathbf{x}$ is in the row space. $(1, 1, 1)$ is also a solution ($1 + 1 = 2$, $2 + 1 = 3$) and $(1, 1, 1) - \mathbf{x} = (-\tfrac13, \tfrac23, \tfrac13) = -\tfrac13\mathbf{n}$. Lengths squared: $\|\mathbf{x}\|^2 = \tfrac{16 + 1 + 4}{9} = \tfrac73$ and $\|(1, 1, 1)\|^2 = 3 = \tfrac73 + \tfrac19\cdot 6$. So $\mathbf{x}$ is shorter.

> **Solution 18.4**
>
> (a) Four rows, so $m = 4$. No solution for $\mathbf{b}_1$ means $r < 4$. Exactly one solution for $\mathbf{b}_2$ means $N(A) = \{\mathbf{0}\}$, so $r = n$. So $r = n < 4$: the columns are independent, $N(A) = \{\mathbf{0}\}$, and $\dim N(A^{\mathsf T}) = 4 - n > 0$.
>
> (b) $A^{\mathsf T}A$ is $n$ by $n$ with rank $n$ (Theorem 18.2), so it is invertible (and positive definite). $AA^{\mathsf T}$ is $4$ by $4$ with rank $r = n < 4$, so it is singular and cannot be positive definite (it is positive semidefinite).
>
> (c) $A^{\mathsf T}$ is $n$ by $4$ with rank $n$: a pivot in every row, so a solution exists for every $\mathbf{c}$. The number of free variables is $4 - n \ge 1$, so there are infinitely many solutions.
>
> (d) $\mathbf{b}_1 = (0, 0, 0, 1)$ (its last entry cannot be produced: every column of $A$ has last entry $0$) and $\mathbf{b}_2 = (1, 0, 1, 0) = A(1, 0)$, the first column. $r = n = 2$. $A^{\mathsf T}A = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ with determinant $3$, whereas $AA^{\mathsf T}$ is $4$ by $4$ of rank $2$ and has determinant $0$. The two determinants differ, because $A$ is not square.

> **Solution 18.5**
>
> Apply Theorem 18.2 to the matrix $A^{\mathsf T}$ in place of $A$: $N\big((A^{\mathsf T})^{\mathsf T}A^{\mathsf T}\big) = N(A^{\mathsf T})$, that is $N(AA^{\mathsf T}) = N(A^{\mathsf T})$. (Directly: if $AA^{\mathsf T}\mathbf{y} = \mathbf{0}$ then $0 = \mathbf{y}^{\mathsf T}AA^{\mathsf T}\mathbf{y} = \|A^{\mathsf T}\mathbf{y}\|^2$, so $A^{\mathsf T}\mathbf{y} = \mathbf{0}$; the converse is immediate.) The matrix $AA^{\mathsf T}$ is $m$ by $m$ and $\dim N(A^{\mathsf T}) = m - r$, so $\operatorname{rank}(AA^{\mathsf T}) = m - (m - r) = r$. It is invertible exactly when $r = m$, that is when the $m$ rows of $A$ are independent.

> **Solution 18.6**
>
> (a) Compute $\big(L + K(I - AL)\big)A = LA + K(A - ALA)$. Since $LA = I$, $ALA = A$, so this is $I + K(A - A) = I$.
>
> (b) Let $L'$ be a left inverse, so $L'A = I$. Then $L'(I - AL) = L' - (L'A)L = L' - L$, hence $L' = L + L'(I - AL)$: take $K = L'$. So the family in (a) contains every left inverse.
>
> (c) $K = L'$ works by (b). A second choice is $K = L' - L$, because $(L' - L)A = I - I = 0$ gives $(L' - L)(I - AL) = L' - L - 0 = L' - L$. As a check with the numbers: $L' - L = \tfrac{1}{14}\begin{bmatrix} 14 - 10 & -6 & 2\\ -14 + 4 & 14 + 1 & -5\end{bmatrix} = \tfrac{1}{14}\begin{bmatrix} 4 & -6 & 2\\ -10 & 15 & -5\end{bmatrix}$, and each row is a multiple of $(2, -3, 1)$, which spans $N(A^{\mathsf T})$ ($2 - 3 + 1 = 0$ and $0 - 3 + 3 = 0$ for the columns of $A$). That is what had to happen: two left inverses can differ only by rows lying in $N(A^{\mathsf T})$, because both must agree on $C(A)$.

> **Solution 18.7**
>
> $A$ has rank one with $\sigma^2 = 9 + 16 = 25$, so $A^+ = A^{\mathsf T}/25 = \tfrac{1}{25}\begin{bmatrix} 3 & 4\\ 0 & 0\end{bmatrix}$. Then $A^+(1, 1) = \tfrac{1}{25}(3 + 4, 0) = (\tfrac{7}{25}, 0)$.
>
> Direct check: $A\mathbf{x} = (3x_1, 4x_1)$ does not depend on $x_2$. $f(x_1) = (3x_1 - 1)^2 + (4x_1 - 1)^2$ has $f'(x_1) = 6(3x_1 - 1) + 8(4x_1 - 1) = 50x_1 - 14$, zero at $x_1 = \tfrac{7}{25}$. At the minimum, $3x_1 - 1 = -\tfrac{4}{25}$ and $4x_1 - 1 = \tfrac{3}{25}$, so $f = \tfrac{16 + 9}{625} = \tfrac{1}{25}$.
>
> Any $x_2$ gives the same minimum, so there are infinitely many least-squares solutions $(\tfrac{7}{25}, x_2)$. The pseudoinverse picks the one of smallest length, $x_2 = 0$; the row space of $A$ is the $x_1$-axis, and the solution must lie in the row space.

> **Solution 18.8**
>
> $\Sigma$ is $3$ by $4$ with $r = 2$ nonzero entries, so $\Sigma^+$ is $4$ by $3$: $\Sigma^+ = \begin{bmatrix} 1/5 & 0 & 0\\ 0 & 1/2 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$. Then $\Sigma\Sigma^+ = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 0\end{bmatrix}$ ($3$ by $3$) projects $\mathbb{R}^3$ onto the plane of the first two coordinates, which is the column space of $\Sigma$. $\Sigma^+\Sigma = \operatorname{diag}(1, 1, 0, 0)$ ($4$ by $4$) projects $\mathbb{R}^4$ onto the plane of the first two coordinates, the row space of $\Sigma$.

> **Solution 18.9**
>
> (a) A rank-one matrix can be written $A = \sigma\mathbf{u}\mathbf{v}^{\mathsf T}$ with $\mathbf{u}$, $\mathbf{v}$ unit vectors and $\sigma > 0$ (this is the SVD with $r = 1$). Its row space is the line through $\mathbf{v}$ and $N(A^{\mathsf T}) = \mathbf{u}^\perp$. Put $X = \sigma^{-1}\mathbf{v}\mathbf{u}^{\mathsf T}$. Property 1: for $\mathbf{x} = c\mathbf{v}$, $A\mathbf{x} = c\sigma\mathbf{u}$ (because $\mathbf{v}^{\mathsf T}\mathbf{v} = 1$) and $XA\mathbf{x} = \sigma^{-1}\mathbf{v}\mathbf{u}^{\mathsf T}c\sigma\mathbf{u} = c\mathbf{v}$. Property 2: if $\mathbf{u}^{\mathsf T}\mathbf{e} = 0$ then $X\mathbf{e} = \mathbf{0}$. So $X = A^+$. Since $A^{\mathsf T} = \sigma\mathbf{v}\mathbf{u}^{\mathsf T}$, $X = A^{\mathsf T}/\sigma^2$. Finally $\operatorname{trace}(A^{\mathsf T}A) = \sigma^2\operatorname{trace}(\mathbf{v}\mathbf{v}^{\mathsf T}) = \sigma^2$, and the trace of $A^{\mathsf T}A$ is the sum of the squares of all entries of $A$.
>
> (b) The entries of $\begin{bmatrix} 2 & 2\\ 1 & 1\end{bmatrix}$ have squares summing to $4 + 4 + 1 + 1 = 10$, so $A^+ = \tfrac{1}{10}\begin{bmatrix} 2 & 1\\ 2 & 1\end{bmatrix}$ and $A^+(3, 1) = \tfrac{1}{10}(6 + 1,\ 6 + 1) = (0.7, 0.7)$.

> **Solution 18.10**
>
> The third column is the sum of the first two, so $A = CR$ with $C = \begin{bmatrix} 1 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix}$ and $R = \begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 1\end{bmatrix}$ (check: $CR$ has third column $(1, 1, 2)$). $C^{\mathsf T}C = RR^{\mathsf T} = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, with inverse $M = \tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$. So $A^+ = R^{\mathsf T}M\cdot MC^{\mathsf T}$, and $M^2 = \tfrac19\begin{bmatrix} 5 & -4\\ -4 & 5\end{bmatrix}$. Then $R^{\mathsf T}M^2 = \tfrac19\begin{bmatrix} 5 & -4\\ -4 & 5\\ 1 & 1\end{bmatrix}$ and
>
> $A^+ = \tfrac19\begin{bmatrix} 5 & -4\\ -4 & 5\\ 1 & 1\end{bmatrix}\begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 1\end{bmatrix} = \tfrac19\begin{bmatrix} 5 & -4 & 1\\ -4 & 5 & 1\\ 1 & 1 & 2\end{bmatrix}$.
>
> It is symmetric, as $A$ is. The eigenvalues of $A$ are $0$, $1$, $3$ (trace $4$, rank $2$, and $\det(A - I) = 0$). Because these eigenvalues are $\ge 0$, the spectral factorisation $A = Q\Lambda Q^{\mathsf T}$ (Chapter 13) with $\Lambda = \operatorname{diag}(3, 1, 0)$ is itself an SVD, so Theorem 18.5 gives $A^+ = Q\Lambda^+Q^{\mathsf T}$: the same eigenvectors, with the nonzero eigenvalues inverted. So $A^+$ has eigenvalues $0$, $1$, $\tfrac13$ and trace $\tfrac43$. Indeed $\tfrac19(5 + 5 + 2) = \tfrac{12}{9} = \tfrac43$.

> **Solution 18.11**
>
> The proof of $A^+ = V\Sigma^+U^{\mathsf T}$ (Theorem 18.5) only uses that $U$ and $V$ are orthogonal and that $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$ (and so $A^{\mathsf T}\mathbf{u}_i = \sigma_i\mathbf{v}_i$), where the $\mathbf{v}_i$ with $\sigma_i \ne 0$ span the row space and the $\mathbf{u}_i$ not paired with a nonzero $\sigma_i$ span $N(A^{\mathsf T})$. So it holds for any factorisation $U\Sigma V^{\mathsf T}$ with orthogonal $U$, $V$ and a diagonal $\Sigma$ with nonnegative entries, in any order.
>
> (a) $A^{\mathsf T} = V\Sigma^{\mathsf T}U^{\mathsf T}$ has orthogonal factors $V$, $U$ in the roles of $U$, $V$, so $(A^{\mathsf T})^+ = U(\Sigma^{\mathsf T})^+V^{\mathsf T}$. For a diagonal-shaped matrix, $(\Sigma^{\mathsf T})^+ = (\Sigma^+)^{\mathsf T}$ (transposing swaps the shape and leaves the diagonal $1/\sigma_i$). So $(A^{\mathsf T})^+ = U(\Sigma^+)^{\mathsf T}V^{\mathsf T} = (V\Sigma^+U^{\mathsf T})^{\mathsf T} = (A^+)^{\mathsf T}$.
>
> (b) $A^+ = V\Sigma^+U^{\mathsf T}$ is itself a product of orthogonal, diagonal-shaped, orthogonal. Applying the formula once more, $(A^+)^+ = U(\Sigma^+)^+V^{\mathsf T}$ and $(\Sigma^+)^+ = \Sigma$ (invert the $r$ nonzero entries $1/\sigma_i$ back to $\sigma_i$). So $(A^+)^+ = U\Sigma V^{\mathsf T} = A$.
>
> (c) $AA^+ = U\Sigma V^{\mathsf T}V\Sigma^+U^{\mathsf T} = U(\Sigma\Sigma^+)U^{\mathsf T}$ because $V^{\mathsf T}V = I$. $\Sigma\Sigma^+ = \begin{bmatrix} I_r & 0\\ 0 & 0\end{bmatrix} =: D$, which satisfies $D^{\mathsf T} = D$ and $D^2 = D$. So $(AA^+)^{\mathsf T} = UD^{\mathsf T}U^{\mathsf T} = UDU^{\mathsf T} = AA^+$ and $(AA^+)^2 = UD(U^{\mathsf T}U)DU^{\mathsf T} = UD^2U^{\mathsf T} = AA^+$.

> **Solution 18.12**
>
> (a) $A^+ = A^{\mathsf T}/2 = (\tfrac12, \tfrac12)^{\mathsf T}$ (rank one, entries' squares sum to $2$) and $B^+ = B^{\mathsf T}/1 = \begin{bmatrix} 1 & 0\end{bmatrix}$. $AB = [1]$, so $(AB)^+ = [1]$. But $B^+A^+ = \begin{bmatrix} 1 & 0\end{bmatrix}\begin{bmatrix} 1/2\\ 1/2\end{bmatrix} = [\tfrac12] \ne [1]$.
>
> (b) With $C = A$ (full column rank, $m$ by $r$) and $R = B$ (full row rank, $r$ by $n$), the product $AB$ is a full-rank factorisation, and Theorem 18.7 gives $(AB)^+ = B^{\mathsf T}(BB^{\mathsf T})^{-1}(A^{\mathsf T}A)^{-1}A^{\mathsf T}$. By Theorem 18.6 the first two factors together are $B^+$ and the last two are $A^+$, so $(AB)^+ = B^+A^+$. (In part (a), $A$ is $1$ by $2$, so it does not have full column rank, which is why the rule fails.)

> **Solution 18.13**
>
> The second column is $3$ times the first, so $r = 1$. $A^{\mathsf T}A = \begin{bmatrix} 21 & 63\\ 63 & 189\end{bmatrix}$ ($21 = 1 + 4 + 16$) has determinant $21\cdot 189 - 63^2 = 3969 - 3969 = 0$: singular.
>
> $A^{\mathsf T}\mathbf{b} = (2 + 2 + 12,\ 6 + 6 + 36) = (16, 48)$, and both normal equations reduce to $21x_1 + 63x_2 = 16$. So the least-squares coefficient vectors are all $(x_1, x_2)$ with $x_1 + 3x_2 = \tfrac{16}{21}$: any split between the two units gives the same predictions $\mathbf{p} = (x_1 + 3x_2)(1, 2, 4) = \tfrac{16}{21}(1, 2, 4) = (\tfrac{16}{21}, \tfrac{32}{21}, \tfrac{64}{21})$.
>
> Rank one with $\sigma^2 = 21 + 189 = 210$ (that is $21 + 9\cdot 21$): $A^+ = A^{\mathsf T}/210$, so $\mathbf{x}^+ = (16, 48)/210 = (\tfrac{8}{105}, \tfrac{8}{35})$. The second coefficient is three times the first, and $x_1 + 3x_2 = \tfrac{8}{105} + \tfrac{24}{35} = \tfrac{80}{105} = \tfrac{16}{21}$ as required. The one-feature fit using only the first column has slope $\tfrac{(1, 2, 4)\cdot(2, 1, 3)}{21} = \tfrac{16}{21}$: the pseudoinverse splits this coefficient between the two columns in the ratio $1 : 3$ (the unique split lying in the row space). Another least-squares solution, $(\tfrac{16}{21}, 0)$, has squared length $\tfrac{256}{441} \approx 0.58$, much larger than $\|\mathbf{x}^+\|^2 = \tfrac{128}{2205} \approx 0.058$.

> **Solution 18.14**
>
> (a) $A\mathbf{x} = (x_2 - x_1,\ x_3 - x_2,\ x_3 - x_1)$ vanishes exactly when $x_1 = x_2 = x_3$, so $N(A)$ is the line through $(1, 1, 1)$ (potentials are only defined up to a constant) and $r = 2$. $A^{\mathsf T}\mathbf{y} = (-y_1 - y_3,\ y_1 - y_2,\ y_2 + y_3)$ vanishes for $\mathbf{y} = (1, 1, -1)$, the loop $1 \to 2 \to 3 \to 1$ (edge 3 traversed backwards), so $N(A^{\mathsf T})$ is the line through the loop vector $(1, 1, -1)$. Kirchhoff's voltage law says that potential differences add to zero around this loop, that is, they are orthogonal to $N(A^{\mathsf T})$. The data $\mathbf{b}$ is in $C(A)$ only if $b_1 + b_2 - b_3 = 0$; here $1 + 2 - 4 = -1 \ne 0$.
>
> (b) $A^{\mathsf T}A = \begin{bmatrix} 2 & -1 & -1\\ -1 & 2 & -1\\ -1 & -1 & 2\end{bmatrix} = 3I - J$, where $J$ is the all-ones matrix. For any $\mathbf{x}$ with $x_1 + x_2 + x_3 = 0$ we have $J\mathbf{x} = \mathbf{0}$, so $A^{\mathsf T}A\mathbf{x} = 3\mathbf{x}$. The row space of $A$ is the orthogonal complement of $(1, 1, 1)$, which is exactly the set of vectors with zero sum, so on the row space $A^{\mathsf T}A$ is multiplication by $3$. Test $X = \tfrac13A^{\mathsf T}$ against the two defining properties. Property 1: for $\mathbf{x}$ in the row space, $XA\mathbf{x} = \tfrac13A^{\mathsf T}A\mathbf{x} = \mathbf{x}$. Property 2: for $\mathbf{e}$ in $N(A^{\mathsf T})$, $X\mathbf{e} = \mathbf{0}$. So $A^+ = \tfrac13A^{\mathsf T} = \tfrac13\begin{bmatrix} -1 & 0 & -1\\ 1 & -1 & 0\\ 0 & 1 & 1\end{bmatrix}$. Then $\mathbf{x}^+ = \tfrac13(-1 - 4,\ 1 - 2,\ 2 + 4) = \tfrac13(-5, -1, 6)$. The entries sum to $0$ because $\mathbf{x}^+$ lies in the row space, which is perpendicular to the constant vector $(1, 1, 1)$.
>
> (c) $A\mathbf{x}^+ = \tfrac13(-1 + 5,\ 6 + 1,\ 6 + 5) = \tfrac13(4, 7, 11)$ and $\mathbf{e} = \mathbf{b} - A\mathbf{x}^+ = \tfrac13(-1, -1, 1) = -\tfrac13(1, 1, -1)$: the error is exactly a multiple of the loop vector in $N(A^{\mathsf T})$, as it must be. Its squared length is $\tfrac13$. The best fit has potential differences that satisfy the voltage law, and the leftover $-\tfrac13(1, 1, -1)$ is the part of the data that no assignment of potentials can explain.

> **Solution 18.15**
>
> (a) $A\mathbf{v}_i = \mathbf{b}_i$ for each column is $AV = B$. $A$ is determined uniquely when $V$ is invertible, that is when $\mathbf{v}_1, \dots, \mathbf{v}_n$ are independent; then $A = BV^{-1}$.
>
> (b) $C(A) = C(AV)$ because $V$ is invertible (multiplying on the right by an invertible matrix only recombines columns). And $AV = B$, so $C(A) = C(B)$: the span of $\mathbf{b}_1, \dots, \mathbf{b}_n$.
>
> (c) $A = BV^{-1}$ is invertible exactly when $B$ is, that is when $\mathbf{b}_1, \dots, \mathbf{b}_n$ are independent. Then $A^{-1} = (BV^{-1})^{-1} = VB^{-1}$.
>
> (d) $V^{-1} = \begin{bmatrix} 1 & -1\\ 0 & 1\end{bmatrix}$, so $A = BV^{-1} = \begin{bmatrix} 2 & 0\\ 1 & 1\end{bmatrix}\begin{bmatrix} 1 & -1\\ 0 & 1\end{bmatrix} = \begin{bmatrix} 2 & -2\\ 1 & 0\end{bmatrix}$. $\det B = 2$, $B^{-1} = \tfrac12\begin{bmatrix} 1 & 0\\ -1 & 2\end{bmatrix}$, and $A^{-1} = VB^{-1} = \tfrac12\begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}\begin{bmatrix} 1 & 0\\ -1 & 2\end{bmatrix} = \tfrac12\begin{bmatrix} 0 & 2\\ -1 & 2\end{bmatrix} = \begin{bmatrix} 0 & 1\\ -\tfrac12 & 1\end{bmatrix}$. Check: $AA^{-1} = \begin{bmatrix} 2 & -2\\ 1 & 0\end{bmatrix}\begin{bmatrix} 0 & 1\\ -\tfrac12 & 1\end{bmatrix} = \begin{bmatrix} 1 & 0\\ 0 & 1\end{bmatrix}$.

> **Solution 18.16**
>
> $AA^{\mathsf T} = \begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}\begin{bmatrix} 4 & -3\\ 4 & 3\end{bmatrix} = \begin{bmatrix} 32 & 0\\ 0 & 18\end{bmatrix}$. Eigenvalues $32$, $18$, so $\sigma_1 = \sqrt{32} = 4\sqrt2$, $\sigma_2 = \sqrt{18} = 3\sqrt2$ (product $24 = |\det A|$). Eigenvectors: $\mathbf{u}_1 = (1, 0)$, $\mathbf{u}_2 = (0, 1)$. Then $\mathbf{v}_i = A^{\mathsf T}\mathbf{u}_i/\sigma_i$: $A^{\mathsf T}\mathbf{u}_1 = (4, 4)$, so $\mathbf{v}_1 = \tfrac{1}{\sqrt2}(1, 1)$; $A^{\mathsf T}\mathbf{u}_2 = (-3, 3)$, so $\mathbf{v}_2 = \tfrac{1}{\sqrt2}(-1, 1)$.
>
> The pseudoinverse is $A^+ = \mathbf{v}_1\mathbf{u}_1^{\mathsf T}/\sigma_1 + \mathbf{v}_2\mathbf{u}_2^{\mathsf T}/\sigma_2$. The first term is $\dfrac{1}{4\sqrt2\cdot\sqrt2}\begin{bmatrix} 1 & 0\\ 1 & 0\end{bmatrix} = \dfrac18\begin{bmatrix} 1 & 0\\ 1 & 0\end{bmatrix}$ and the second is $\dfrac{1}{3\sqrt2\cdot\sqrt2}\begin{bmatrix} 0 & -1\\ 0 & 1\end{bmatrix} = \dfrac16\begin{bmatrix} 0 & -1\\ 0 & 1\end{bmatrix}$. Adding them, $A^+ = \begin{bmatrix} \tfrac18 & -\tfrac16\\ \tfrac18 & \tfrac16\end{bmatrix}$.
>
> $A^{-1} = \dfrac{1}{24}\begin{bmatrix} 3 & -4\\ 3 & 4\end{bmatrix}$ (determinant $12 + 12 = 24$), whose entries are $\tfrac{3}{24} = \tfrac18$, $-\tfrac{4}{24} = -\tfrac16$, $\tfrac18$, $\tfrac16$: the same matrix. For an invertible matrix, $A^+ = A^{-1}$.

## 18.11 Summary

The inverse $A^{-1}$ needs a square matrix with $r = m = n$. Everything else is handled by asking which of the four fundamental subspaces are zero. If $N(A) = \{\mathbf{0}\}$ ($r = n$), then $A^{\mathsf T}A$ is invertible and $L = (A^{\mathsf T}A)^{-1}A^{\mathsf T}$ is a left inverse: it returns the least-squares solution, and $AL$ is the projection onto $C(A)$. If $N(A^{\mathsf T}) = \{\mathbf{0}\}$ ($r = m$), then $AA^{\mathsf T}$ is invertible and $R = A^{\mathsf T}(AA^{\mathsf T})^{-1}$ is a right inverse that returns the shortest solution of $A\mathbf{x} = \mathbf{b}$, and $RA$ is the projection onto $C(A^{\mathsf T})$. If neither space is zero, $A$ is still a perfect one-to-one map from the row space onto the column space, and inverting that map (sending $N(A^{\mathsf T})$ to zero) gives the pseudoinverse, which exists for every matrix.

Things to remember:

- $A^+ = V\Sigma^+U^{\mathsf T}$: invert the nonzero singular values and leave the zeros alone.
- $A^+A$ is the projection onto the row space; $AA^+$ is the projection onto the column space.
- $A^+\mathbf{b}$ is the least-squares solution of minimum length; it is the only least-squares solution lying in the row space.
- $A^+ = A^{-1}$ if $A$ is invertible, $(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ if $r = n$, $A^{\mathsf T}(AA^{\mathsf T})^{-1}$ if $r = m$; and for rank one $A^+ = A^{\mathsf T}/\sigma^2$.
- $(AB)^+ \ne B^+A^+$ in general, and $A^+$ is not continuous in $A$: tiny singular values need a tolerance.
- Rank comparisons with $m$ and $n$ decide almost everything: number of solutions, which Gram matrix is invertible, which inverse exists.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/).
- 18.06 Lecture 33 video transcript, review lecture on left inverses, right inverses and pseudoinverses: the four cases by rank, the formulas $(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ and $A^{\mathsf T}(AA^{\mathsf T})^{-1}$, the projections $AL$ and $RA$, the one-to-one map from row space to column space with its proof, the pseudoinverse from the SVD, and the remark that pseudoinverses will not be on the exam. Quotations in this chapter are from this transcript and from Lecture 34.
- 18.06 Lecture 34 video transcript, review of old exam problems: the 3 by $n$ puzzle (Worked example 18.6 and Exercise 4), the true/false questions on $A^{\mathsf T}A$ and $AA^{\mathsf T}$, the equation $A^{\mathsf T}\mathbf{y} = \mathbf{c}$, and the closing least-squares question.
- 18.06 Final Exam (May 18, 2010) and Final Exam solutions: Problem 6 (the matrix $\begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$ and the eigenvectors of $A^{\mathsf T}A$ and $AA^{\mathsf T}$), used in Worked examples 18.3 and 18.5 and Exercises 1 and 9; Problem 3 ($A\mathbf{v}_i = \mathbf{b}_i$), adapted as Exercise 15; Problem 2c (the data vector giving the zero curve), cited in Section 18.9.
- 18.06 Lecture 29 video transcript (singular value decomposition): the matrix $\begin{bmatrix} 4 & 4\\ -3 & 3\end{bmatrix}$ of Exercise 16 (see Chapter 16).
- 18.06 Problem Set 10 solutions were reviewed for this chapter. They cover Jordan form, the SVD and Fourier series (Chapters 15, 16 and 12 of this book) and contain no left-inverse, right-inverse or pseudoinverse material, so nothing from them is used here.
- Supplementary: the course's ZoomNotes for Linear Algebra, page on "Every A Has a Pseudoinverse", used for the three special cases of $A^+$ and the factorisation $A = CR$ with $A^+ = R^+C^+$ (Section 18.7).
- Author-created and beyond the course: Worked examples 18.1, 18.2, 18.4 and 18.5 (numbers), the full written-out proofs of Theorems 18.2 to 18.8 (the lectures give the ideas, not all of the algebra), the remarks on tolerance and on the Moore–Penrose conditions, and Exercises 2 to 8, 10 to 14 and 16. Theorem numbering follows this book, not the lectures.
