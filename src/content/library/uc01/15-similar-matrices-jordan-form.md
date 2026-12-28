## 15.1 Two matrices that are secretly the same

Here are two 2 by 2 matrices:

$$
A = \begin{bmatrix} 3 & 2\\ 1 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -4\\ 1 & 6 \end{bmatrix} .
$$

They do not look alike. $A$ has only positive entries; $B$ has a $-4$ in the corner. Multiply each by the vector $(1, 0)$ and you get $(3, 1)$ from $A$ but $(1, 1)$ from $B$. Yet in a precise sense they are the same matrix. Both describe one and the same linear process, written down in two different coordinate systems. If $A$ described how a population of young and adult animals changes from one year to the next, then $B$ would describe exactly the same population, measured in a different pair of units. Every long-term prediction that $A$ makes, $B$ makes too: the growth rate, the decay rate, whether the process explodes or dies out.

This is a common situation. An engineer who measures a vibrating structure in one set of coordinates and a colleague who measures it in another set will write down different matrices for the same physics. A numerical algorithm that replaces a matrix by a simpler one, step after step, must be sure that the simpler matrix still has the properties it is trying to compute. In both cases we need to know: *when do two different-looking matrices describe the same thing, and what do they then have in common?*

Lecture 28 of 18.06 gives the answer a name. Two square matrices are **similar** when one can be turned into the other by a change of basis, $B = M^{-1}AM$. For our pair, $M = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$ does it, as Section 15.3 will check. Similar matrices share their eigenvalues; for $A$ and $B$ above both pairs are $5$ and $2$.

The interesting question then turns around. Suppose two matrices have the same eigenvalues. Are they similar? For most matrices, yes. But consider

$$
5I = \begin{bmatrix} 5 & 0\\ 0 & 5 \end{bmatrix} \qquad\text{and}\qquad J = \begin{bmatrix} 5 & 1\\ 0 & 5 \end{bmatrix} .
$$

Both have the eigenvalue 5 twice. But $5I$ stretches *every* vector by 5, while $J$ has only one line of eigenvectors; it also shears the plane. No change of coordinates can turn a pure stretch into a shear. So equal eigenvalues are not enough, and something else must be counted. This chapter finds out what. The answer, *Jordan's theorem*, picks out one best representative from every family of similar matrices: diagonal when there are enough eigenvectors, and as nearly diagonal as possible when there are not. With it, the story of eigenvalues that began in Chapter 11 covers every square matrix, including the ones that cannot be diagonalized.

## 15.2 Similar matrices: the definition

### The definition

> **Definition (similar matrices)**
>
> Let $A$ and $B$ be square matrices of the same size $n$ by $n$. We say $B$ is **similar** to $A$ if there is an invertible $n$ by $n$ matrix $M$ such that
> $B = M^{-1}AM$.

Read the formula from right to left, the order in which the three matrices act on a vector: first $M$, then $A$, then $M^{-1}$. The matrix $M$ must be invertible, otherwise $M^{-1}$ would not exist. It can be any invertible matrix at all; it does not have to be orthogonal, symmetric or special in any way. Strang stresses in Lecture 28 that, unlike the previous lectures, there is no symmetry assumption here: $A$ and $B$ are any square matrices of the same size.

You have already met the most important example. In Section 11.6, a matrix $A$ with $n$ independent eigenvectors was diagonalized: put the eigenvectors in the columns of $S$, and then

$$
S^{-1}AS = \Lambda ,
$$

where $\Lambda$ (capital lambda) is the diagonal matrix of eigenvalues. In the new language, **$A$ is similar to $\Lambda$**, with $M = S$. Diagonalization is the special similarity transformation that produces the simplest possible member of the family. Any other invertible $M$ produces some other member, usually not diagonal, but still similar to $A$.

### Why M on one side and its inverse on the other?

Why this particular combination $M^{-1}AM$, rather than $MA$, or $M^{\mathsf T}AM$, or $M^{-1}AM^{-1}$? The answer comes from changing coordinates. Chapter 17 treats linear transformations and change of basis in full; here is the core of the argument, which needs nothing beyond matrix multiplication.

Let the columns of an invertible matrix $M$ be $\mathbf{m}_1, \ldots, \mathbf{m}_n$. Because $M$ is invertible, these columns form a basis of $\mathbf{R}^n$ (Chapter 6): every vector $\mathbf{x}$ can be written in exactly one way as a combination

$$
\mathbf{x} = y_1\mathbf{m}_1 + y_2\mathbf{m}_2 + \cdots + y_n\mathbf{m}_n = M\mathbf{y} .
$$

The numbers $\mathbf{y} = (y_1, \ldots, y_n)$ are the **coordinates of $\mathbf{x}$ in the basis of $M$'s columns**. The usual entries $x_1, \ldots, x_n$ are the coordinates in the standard basis $\mathbf{e}_1, \ldots, \mathbf{e}_n$, the columns of $I$. The two coordinate vectors are related by

$$
\mathbf{x} = M\mathbf{y} \qquad\Longleftrightarrow\qquad \mathbf{y} = M^{-1}\mathbf{x} .
$$

So $M$ converts new coordinates into old ones and $M^{-1}$ converts old coordinates into new ones.

Now let $A$ act on $\mathbf{x}$. We want to describe this action entirely in the new coordinates: given the new coordinates $\mathbf{y}$ of the input, what are the new coordinates of the output $A\mathbf{x}$? Follow the vector through three steps:

1. Convert the input to standard coordinates: $\mathbf{x} = M\mathbf{y}$.
2. Apply $A$, which works in standard coordinates: $A\mathbf{x} = AM\mathbf{y}$.
3. Convert the output back to new coordinates: multiply by $M^{-1}$, giving $M^{-1}AM\mathbf{y}$.

The whole journey is multiplication by the single matrix $B = M^{-1}AM$. So **$B$ is the matrix of the same linear map, written in the coordinates of the basis $\mathbf{m}_1, \ldots, \mathbf{m}_n$.** That is why the combination has $M$ on the right (it acts first, translating into the language $A$ understands) and $M^{-1}$ on the left (it acts last, translating back). Strang says the same thing in the review lecture before the third quiz: similar matrices represent the same thing in different bases (18.06, Lecture 32), and Lecture 31 identifies $M$ as the change-of-basis matrix.

An analogy helps here. Think of $A$ as a recipe written in English and of $M$ as a dictionary from French to English. A French cook who wants to follow the recipe translates the French ingredients into English ($M$), follows the English instructions ($A$), and translates the result back into French ($M^{-1}$). The net effect is a French recipe $B$ for exactly the same dish. Anything about the dish itself (how many servings, how long it bakes) is the same in both languages; only the words differ. Eigenvalues will turn out to be properties of the dish. The analogy breaks down in one important place, though. It suggests that two recipes describing dishes with the same "properties" must be translations of each other. For matrices that is false: $5I$ and $J$ of Section 15.1 have the same eigenvalues and are *not* translations of each other. Finding exactly which properties determine the dish is the business of Sections 15.5 to 15.7.

> **Worked example 15.1: the same map in two bases**
>
> Take $A = \begin{bmatrix} 3 & 2\\ 1 & 4\end{bmatrix}$ and the new basis $\mathbf{m}_1 = (1, 0)$, $\mathbf{m}_2 = (2, 1)$, so $M = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$. Because $M$ is upper triangular with 1s on the diagonal, its inverse just changes the sign of the off-diagonal entry: $M^{-1} = \begin{bmatrix} 1 & -2\\ 0 & 1\end{bmatrix}$ (check: $MM^{-1} = \begin{bmatrix} 1 & -2 + 2\\ 0 & 1\end{bmatrix} = I$).
>
> First $AM$, a column at a time: $A\mathbf{m}_1 = (3, 1)$ and $A\mathbf{m}_2 = (3\cdot 2 + 2\cdot 1,\ 1\cdot 2 + 4\cdot 1) = (8, 6)$. So $AM = \begin{bmatrix} 3 & 8\\ 1 & 6\end{bmatrix}$.
>
> Then $M^{-1}(AM)$: the first row of $M^{-1}$ is $\begin{bmatrix} 1 & -2\end{bmatrix}$, so row 1 of the product is $\begin{bmatrix} 3 & 8\end{bmatrix} - 2\begin{bmatrix} 1 & 6\end{bmatrix} = \begin{bmatrix} 1 & -4\end{bmatrix}$; row 2 of $M^{-1}$ is $\begin{bmatrix} 0 & 1\end{bmatrix}$, so row 2 is unchanged. Therefore
>
> $B = M^{-1}AM = \begin{bmatrix} 1 & -4\\ 1 & 6\end{bmatrix}$, the matrix of Section 15.1.
>
> **A vector check.** Take $\mathbf{x} = (3, 1)$. Its new coordinates are $\mathbf{y} = M^{-1}\mathbf{x} = (3 - 2, 1) = (1, 1)$; indeed $1\cdot(1, 0) + 1\cdot(2, 1) = (3, 1)$. In standard coordinates $A\mathbf{x} = (9 + 2, 3 + 4) = (11, 7)$. In new coordinates $B\mathbf{y} = (1 - 4, 1 + 6) = (-3, 7)$, and translating back, $M(-3, 7) = (-3 + 14, 7) = (11, 7)$. The two matrices describe the same output vector, each in its own coordinates.

Figure f15-1 draws this example. The left panel uses the ordinary square grid; the right panel draws the same plane with the slanted grid built from $\mathbf{m}_1$ and $\mathbf{m}_2$. The input arrow and the output arrow are the same arrows in both panels. What changes is only how we read off their coordinates: $(3, 1) \mapsto (11, 7)$ on the square grid, $(1, 1) \mapsto (-3, 7)$ on the slanted grid. Notice that the output point $(11, 7)$ sits exactly 7 steps along $\mathbf{m}_2$ and 3 steps *backwards* along $\mathbf{m}_1$, which is where the surprising negative entry of $B$ comes from.

<!-- visual:f15-1 -->

### Similarity sorts matrices into families

Lecture 28 describes similarity as putting matrices into *families*: all the matrices in one family are similar to each other. For that picture to make sense, similarity must behave like "being in the same family" does. It must be reflexive (everyone is in their own family), symmetric (if $B$ is in $A$'s family then $A$ is in $B$'s) and transitive (two relatives of the same person are relatives of each other). Here is the proof that it is.

> **Theorem 15.1 (similarity is an equivalence relation)**
>
> For $n$ by $n$ matrices: (a) every $A$ is similar to itself; (b) if $B$ is similar to $A$, then $A$ is similar to $B$; (c) if $B$ is similar to $A$ and $C$ is similar to $B$, then $C$ is similar to $A$.

**Proof.** (a) Take $M = I$: $I^{-1}AI = A$.

(b) Suppose $B = M^{-1}AM$. Multiply on the left by $M$ and on the right by $M^{-1}$: $MBM^{-1} = MM^{-1}AMM^{-1} = A$. Write $MBM^{-1}$ as $(M^{-1})^{-1}B(M^{-1})$, using $(M^{-1})^{-1} = M$. So $A = N^{-1}BN$ with the invertible matrix $N = M^{-1}$.

(c) Suppose $B = M^{-1}AM$ and $C = N^{-1}BN$. Substitute: $C = N^{-1}M^{-1}AMN$. Since $(MN)^{-1} = N^{-1}M^{-1}$ (Chapter 2), this is $C = (MN)^{-1}A(MN)$, and $MN$ is invertible as a product of invertible matrices. $\square$

Because of (b), we can simply say "$A$ and $B$ are similar" without worrying about the direction. Because of all three, the $n$ by $n$ matrices split into non-overlapping families (mathematicians say *similarity classes*): every matrix belongs to exactly one family, and two matrices are similar exactly when they are in the same family.

## 15.3 What similar matrices share

### Same eigenvalues: the main fact

Lecture 28 checks the example $B = M^{-1}AM$ by its trace and determinant before stating what Strang calls the main fact about similar matrices: *similar matrices have the same eigenvalues*. Let us do the same for our pair. The eigenvalues of $A = \begin{bmatrix} 3 & 2\\ 1 & 4\end{bmatrix}$ solve $\lambda^2 - 7\lambda + 10 = 0$ (trace 7, determinant $12 - 2 = 10$), so they are $5$ and $2$. For $B = \begin{bmatrix} 1 & -4\\ 1 & 6\end{bmatrix}$ the trace is $1 + 6 = 7$ and the determinant is $6 - (-4) = 10$. Same trace, same determinant, so the same characteristic polynomial $\lambda^2 - 7\lambda + 10$ and the same eigenvalues 5 and 2. This was not designed in; $M$ was chosen almost at random.

> **Theorem 15.2 (similar matrices have the same eigenvalues)**
>
> If $B = M^{-1}AM$, then $A$ and $B$ have the same characteristic polynomial, hence the same eigenvalues with the same algebraic multiplicities. If $A\mathbf{x} = \lambda\mathbf{x}$, then $B(M^{-1}\mathbf{x}) = \lambda(M^{-1}\mathbf{x})$: the eigenvectors of $B$ are $M^{-1}$ times the eigenvectors of $A$.

**First proof (the lecture's).** Start from $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$. Insert $MM^{-1} = I$ between $A$ and $\mathbf{x}$; this changes nothing:

$$
AMM^{-1}\mathbf{x} = \lambda\mathbf{x} .
$$

Multiply both sides on the left by $M^{-1}$. On the right side, $\lambda$ is a number and moves to the front:

$$
M^{-1}AM\,(M^{-1}\mathbf{x}) = \lambda\,(M^{-1}\mathbf{x}), \qquad\text{that is,}\qquad B\,(M^{-1}\mathbf{x}) = \lambda\,(M^{-1}\mathbf{x}) .
$$

The vector $M^{-1}\mathbf{x}$ is not zero, because $M^{-1}$ is invertible and $\mathbf{x} \neq \mathbf{0}$. So $\lambda$ is an eigenvalue of $B$ with eigenvector $M^{-1}\mathbf{x}$. By symmetry (Theorem 15.1(b)) every eigenvalue of $B$ is also an eigenvalue of $A$.

**Second proof (with multiplicities).** The first proof shows that $A$ and $B$ have the same *set* of eigenvalues, but not that a double eigenvalue of $A$ is a double eigenvalue of $B$. The determinant settles that, as in Section 11.6. Since $\lambda I = M^{-1}(\lambda I)M$,

$$
B - \lambda I = M^{-1}AM - M^{-1}(\lambda I)M = M^{-1}(A - \lambda I)M ,
$$

and the product rule for determinants (Chapter 10) gives

$$
\det(B - \lambda I) = \det(M^{-1})\det(A - \lambda I)\det(M) = \det(A - \lambda I) ,
$$

because $\det(M^{-1})\det(M) = \det(M^{-1}M) = \det I = 1$. The two characteristic polynomials are identical, so every root appears with the same multiplicity. $\square$

The eigenvectors do change, and Strang points out that this is exactly what we want. If the eigenvalues *and* the eigenvectors stayed the same, the matrix would probably be the same matrix. Diagonalization shows the change at its best: the eigenvectors of $A$ are the columns of $S$, and the eigenvectors of $\Lambda = S^{-1}AS$ are $S^{-1}$ times them, namely $S^{-1}S = I$: the standard basis vectors $(1, 0, \ldots, 0)$, $(0, 1, \ldots, 0)$, and so on. The similarity "made the eigenvectors nice, didn't change the eigenvalues", as the lecture puts it.

In terms of the coordinate picture of Section 15.2, the second statement of Theorem 15.2 is no surprise at all. An eigenvector is an arrow that the map only stretches. That is a property of the arrow and the map, not of the coordinates. Written in the new coordinates, the same arrow has coordinate vector $M^{-1}\mathbf{x}$, and it is still stretched by $\lambda$.

> **Worked example 15.2: eigenvectors of B from those of A**
>
> For $A = \begin{bmatrix} 3 & 2\\ 1 & 4\end{bmatrix}$: $A - 5I = \begin{bmatrix} -2 & 2\\ 1 & -1\end{bmatrix}$ has null space spanned by $\mathbf{x}_1 = (1, 1)$, and $A - 2I = \begin{bmatrix} 1 & 2\\ 1 & 2\end{bmatrix}$ has null space spanned by $\mathbf{x}_2 = (2, -1)$. Check: $A(1, 1) = (5, 5)$ and $A(2, -1) = (4, -2)$.
>
> With $M^{-1} = \begin{bmatrix} 1 & -2\\ 0 & 1\end{bmatrix}$, Theorem 15.2 predicts that $B = \begin{bmatrix} 1 & -4\\ 1 & 6\end{bmatrix}$ has eigenvectors $M^{-1}\mathbf{x}_1 = (1 - 2, 1) = (-1, 1)$ for $\lambda = 5$ and $M^{-1}\mathbf{x}_2 = (2 + 2, -1) = (4, -1)$ for $\lambda = 2$.
>
> Check directly: $B(-1, 1) = (-1 - 4,\ -1 + 6) = (-5, 5) = 5(-1, 1)$, and $B(4, -1) = (4 + 4,\ 4 - 6) = (8, -2) = 2(4, -1)$. Both confirmed.

### Everything that survives a change of basis

The proof of Theorem 15.2 used only one idea: $B - \lambda I = M^{-1}(A - \lambda I)M$. The same idea, applied to other expressions, shows that a long list of properties is shared by all members of a family. Anything that a change of coordinates cannot affect is called an **invariant** of similarity.

> **Theorem 15.3 (invariants of similarity)**
>
> Let $B = M^{-1}AM$. Then:
> (a) $B^k = M^{-1}A^kM$ for every $k = 1, 2, 3, \ldots$, and more generally $p(B) = M^{-1}p(A)M$ for every polynomial $p$;
> (b) $\det B = \det A$ and $\operatorname{trace} B = \operatorname{trace} A$;
> (c) $\operatorname{rank} B = \operatorname{rank} A$; in particular $B$ is invertible exactly when $A$ is, and then $B^{-1} = M^{-1}A^{-1}M$;
> (d) for every number $\lambda$ and every $k$, $\operatorname{rank}(B - \lambda I)^k = \operatorname{rank}(A - \lambda I)^k$; in particular each eigenvalue has the same number of independent eigenvectors (the same geometric multiplicity) for $A$ and for $B$.

**Proof.** (a) In $B^2 = (M^{-1}AM)(M^{-1}AM)$ the inner $MM^{-1}$ cancels, leaving $M^{-1}A^2M$. Each further factor cancels another inner pair, so $B^k = M^{-1}A^kM$. For a polynomial $p(x) = c_0 + c_1x + \cdots + c_dx^d$, add up: $p(B) = c_0M^{-1}IM + c_1M^{-1}AM + \cdots + c_dM^{-1}A^dM = M^{-1}p(A)M$.

(b) The determinant is the constant term of the characteristic polynomial, $\det(A - 0I)$, and the trace is the sum of the eigenvalues (Section 11.4), so both are fixed by Theorem 15.2. Directly: $\det B = \det M^{-1}\det A\det M = \det A$.

(c) Multiplying by an invertible matrix, on either side, does not change the rank. The reason: if $C$ is invertible then $C\mathbf{v} = \mathbf{0}$ only for $\mathbf{v} = \mathbf{0}$, so $N(CX) = N(X)$ and $\operatorname{rank}(CX) = \operatorname{rank}X$; and the column space of $XC$ equals the column space of $X$, because the columns of $XC$ are combinations of the columns of $X$ and, since $X = (XC)C^{-1}$, vice versa. Apply both facts to $M^{-1}AM$. The inverse formula follows from $(M^{-1}AM)(M^{-1}A^{-1}M) = M^{-1}AA^{-1}M = I$.

(d) By (a) with the polynomial $p(x) = (x - \lambda)^k$, $(B - \lambda I)^k = M^{-1}(A - \lambda I)^kM$; now apply (c). For $k = 1$, the number of independent eigenvectors for $\lambda$ is $n - \operatorname{rank}(A - \lambda I)$ (Section 11.7), which is therefore the same for $A$ and $B$. $\square$

Part (d) is what the lecture means when it adds to the picture that similar matrices "have the same lambdas and they also have the same number of independent eigenvectors". It is also the key to telling families apart in Section 15.6, through the ranks of powers.

Here is a summary of what survives and what does not.

| Property | Shared by $A$ and $M^{-1}AM$? | Reason |
|---|---|---|
| Characteristic polynomial, eigenvalues with multiplicity | yes | Theorem 15.2 |
| Trace and determinant | yes | Theorem 15.3(b) |
| Rank, invertibility | yes | Theorem 15.3(c) |
| Number of independent eigenvectors for each $\lambda$ | yes | Theorem 15.3(d) |
| Being diagonalizable | yes | $M^{-1}AM = M^{-1}S\Lambda S^{-1}M = (S^{-1}M)^{-1}\Lambda(S^{-1}M)$ |
| Eigenvectors | no | they become $M^{-1}\mathbf{x}$ |
| Symmetry | no | Example below |
| Individual entries, pivots, singular values | no | Example below |

For an example, $A = \begin{bmatrix} 3 & 2\\ 1 & 4\end{bmatrix}$ is not symmetric, but it is similar to the symmetric diagonal matrix $\operatorname{diag}(5, 2)$. The first pivot of $A$ is 3 and the first pivot of $B$ is 1. The singular values of a diagonal matrix with entries 5 and 2 are 5 and 2, but the singular values of $B$ are not (the largest singular value of $B$ is at least the length of its second column, $\sqrt{16 + 36} = \sqrt{52} \approx 7.21 > 5$). Pivots and singular values belong to a different kind of factorization (Chapter 16), in which the basis changes are orthogonal or the two sides are allowed to differ.

### Powers: if one decays, so does the other

Part (a) of Theorem 15.3 has an immediate payoff. Powers of similar matrices "only differ by an $M$ inverse and an $M$ on the outside", as Strang puts it in the review lecture (18.06, Lecture 32), so if one of them grows the other grows, and if one decays to zero so does the other. The final exam of the course asks for exactly this argument.

> **Worked example 15.3: decay is shared (adapted from the Final Exam, problem 8(a))**
>
> *Claim.* If $B = M^{-1}AM$ and $A^k \to 0$ as $k \to \infty$ (every entry of $A^k$ tends to 0), then also $B^k \to 0$.
>
> *Proof through powers.* By Theorem 15.3(a), $B^k = M^{-1}A^kM$. Each entry of $B^k$ is a fixed combination of the entries of $A^k$: entry $(i, j)$ is $\sum_{p, q}(M^{-1})_{ip}(A^k)_{pq}M_{qj}$, a sum of $n^2$ terms in which the numbers $(M^{-1})_{ip}$ and $M_{qj}$ do not depend on $k$. If every $(A^k)_{pq}$ tends to 0, every term tends to 0, and so does the finite sum.
>
> *Proof through eigenvalues (the exam's answer).* $A$ and $B$ have the same eigenvalues. If $A^k \to 0$, then every eigenvalue satisfies $|\lambda| < 1$ (if $A\mathbf{x} = \lambda\mathbf{x}$ then $A^k\mathbf{x} = \lambda^k\mathbf{x}$, which tends to $\mathbf{0}$ only if $|\lambda| < 1$). Therefore $B^k \to 0$.
>
> *Numerical check.* $C = \begin{bmatrix} 0.5 & 0.2\\ 0.1 & 0.6\end{bmatrix}$ has trace 1.1 and determinant $0.30 - 0.02 = 0.28$, so eigenvalues $0.7$ and $0.4$. With $M = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$, $D = M^{-1}CM = \begin{bmatrix} 0.3 & -0.4\\ 0.1 & 0.8\end{bmatrix}$ (same trace 1.1, determinant $0.24 + 0.04 = 0.28$). Its powers shrink: the largest entry of $D^{10}$ in absolute value is about $0.038$ and of $D^{30}$ about $3.0 \times 10^{-5}$. Each step multiplies the powers by roughly the larger eigenvalue $0.7$, and indeed $0.7^{20} \approx 8 \times 10^{-4} \approx (3.0 \times 10^{-5})/0.038$.

The second proof is shorter, but it hides a gap: the step "all $|\lambda| < 1$, therefore $B^k \to 0$" was proved in Section 11.8 only for diagonalizable matrices. Is it true for every matrix? Section 15.8 shows that it is, and Jordan's theorem is what makes the proof work. The first proof needs no such help.

## 15.4 Families of diagonalizable matrices

### The family of A, completely described

Which matrices are similar to $A = \begin{bmatrix} 3 & 2\\ 1 & 4\end{bmatrix}$? Theorem 15.2 says they all have eigenvalues 5 and 2. Lecture 28 makes the converse claim for its own example: every matrix with those two eigenvalues is connected to $A$ by some $M$. Here is why.

> **Theorem 15.4 (distinct eigenvalues: the eigenvalues decide the family)**
>
> If two $n$ by $n$ matrices $A$ and $C$ have the same $n$ *distinct* eigenvalues $\lambda_1, \ldots, \lambda_n$, then they are similar. Explicitly, if $A = S_A\Lambda S_A^{-1}$ and $C = S_C\Lambda S_C^{-1}$, then $C = M^{-1}AM$ with $M = S_AS_C^{-1}$.

**Proof.** Distinct eigenvalues give independent eigenvectors (Theorem 11.6), so both matrices are diagonalizable with the same $\Lambda = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$, provided we list the eigenvectors in $S_A$ and $S_C$ in the same order of eigenvalues. From $A = S_A\Lambda S_A^{-1}$ we get $\Lambda = S_A^{-1}AS_A$, and so

$$
C = S_C\Lambda S_C^{-1} = S_C S_A^{-1}AS_AS_C^{-1} = (S_AS_C^{-1})^{-1}A(S_AS_C^{-1}) ,
$$

using $(S_AS_C^{-1})^{-1} = S_CS_A^{-1}$. $\square$

The proof is a two-step journey through the best member of the family: from $A$ down to $\Lambda$, then from $\Lambda$ up to $C$. This is Theorem 15.1(c) in action.

For 2 by 2 matrices the theorem becomes very concrete. The characteristic polynomial of a 2 by 2 matrix is $\lambda^2 - (\operatorname{trace})\lambda + \det$, so the two eigenvalues are fixed by the trace $T$ and the determinant $D$. They are distinct exactly when the discriminant $T^2 - 4D$ is not zero. So:

> **Key idea: 2 by 2 families when the eigenvalues differ**
>
> If $T^2 \neq 4D$, the family of a 2 by 2 matrix with trace $T$ and determinant $D$ consists of *all* 2 by 2 matrices with that trace and that determinant. (When $T^2 < 4D$ the two eigenvalues are complex conjugates; Theorem 15.4 still applies, with complex $S$. *Beyond the course:* when $A$ and $C$ are real, a real $M$ can always be found as well.)

So the family of $A$ is the set of all $\begin{bmatrix} a & b\\ c & d\end{bmatrix}$ with $a + d = 7$ and $ad - bc = 10$. It contains $\operatorname{diag}(5, 2)$, $\operatorname{diag}(2, 5)$, the matrix $B$ of Section 15.1, every triangular matrix $\begin{bmatrix} 5 & b\\ 0 & 2\end{bmatrix}$ or $\begin{bmatrix} 2 & 0\\ c & 5\end{bmatrix}$ whatever the numbers $b$, $c$, and many more. Choose any $a$, then $d = 7 - a$, and then any $b \neq 0$ and $c = (a(7 - a) - 10)/b$. The family is a two-parameter surface of matrices inside the four-dimensional space of all 2 by 2 matrices.

> **Worked example 15.4: finding the M that connects two members**
>
> Show that $C = \begin{bmatrix} 5 & 7\\ 0 & 2\end{bmatrix}$ is similar to $A = \begin{bmatrix} 3 & 2\\ 1 & 4\end{bmatrix}$ and find $M$ with $M^{-1}AM = C$.
>
> *Same family.* $C$ is triangular, so its eigenvalues are its diagonal entries 5 and 2, the same as $A$'s and distinct. Theorem 15.4 applies.
>
> *Eigenvectors.* From Worked example 15.2, $S_A = \begin{bmatrix} 1 & 2\\ 1 & -1\end{bmatrix}$ (eigenvectors for 5 and 2). For $C$: $C - 5I = \begin{bmatrix} 0 & 7\\ 0 & -3\end{bmatrix}$ gives $(1, 0)$, and $C - 2I = \begin{bmatrix} 3 & 7\\ 0 & 0\end{bmatrix}$ gives $(7, -3)$. So $S_C = \begin{bmatrix} 1 & 7\\ 0 & -3\end{bmatrix}$, with $\det S_C = -3$ and $S_C^{-1} = \frac{1}{-3}\begin{bmatrix} -3 & -7\\ 0 & 1\end{bmatrix} = \begin{bmatrix} 1 & \tfrac73\\ 0 & -\tfrac13\end{bmatrix}$.
>
> *The connecting matrix.* $M = S_AS_C^{-1} = \begin{bmatrix} 1 & 2\\ 1 & -1\end{bmatrix}\begin{bmatrix} 1 & \tfrac73\\ 0 & -\tfrac13\end{bmatrix} = \begin{bmatrix} 1 & \tfrac73 - \tfrac23\\ 1 & \tfrac73 + \tfrac13\end{bmatrix} = \begin{bmatrix} 1 & \tfrac53\\ 1 & \tfrac83\end{bmatrix}$.
>
> *Check without inverting $M$.* $M^{-1}AM = C$ is the same as $AM = MC$. Left: $AM = \begin{bmatrix} 3 + 2 & 5 + \tfrac{16}{3}\\ 1 + 4 & \tfrac53 + \tfrac{32}{3}\end{bmatrix} = \begin{bmatrix} 5 & \tfrac{31}{3}\\ 5 & \tfrac{37}{3}\end{bmatrix}$. Right: $MC = \begin{bmatrix} 5 & 7 + \tfrac{10}{3}\\ 5 & 7 + \tfrac{16}{3}\end{bmatrix} = \begin{bmatrix} 5 & \tfrac{31}{3}\\ 5 & \tfrac{37}{3}\end{bmatrix}$. Equal, and $\det M = \tfrac83 - \tfrac53 = 1 \neq 0$.
>
> *Not unique.* Any eigenvector may be rescaled. Replacing $(7, -3)$ by $(-7, 3)$, for instance, gives $S_C^{-1} = \begin{bmatrix} 1 & \tfrac73\\ 0 & \tfrac13\end{bmatrix}$ and changes $M$ to $\begin{bmatrix} 1 & 3\\ 1 & 2\end{bmatrix}$ (determinant $-1$), which works just as well: $AM = \begin{bmatrix} 5 & 13\\ 5 & 11\end{bmatrix} = MC$. The connecting matrix is never unique: if $M$ works, so does $FM$ for any invertible $F$ that commutes with $A$.

The checking trick in the last step deserves to be remembered: **to verify $M^{-1}AM = C$, check $AM = MC$ and $\det M \neq 0$.** It avoids computing an inverse, and it is how Problem Set 10 tests similarity (Exercise 10).

### A map of all 2 by 2 families

Because a 2 by 2 family is (almost always) fixed by two numbers, we can draw every family at once. Figure f15-2 plots the trace $T$ horizontally and the determinant $D$ vertically. Each point of the plane stands for the set of all 2 by 2 matrices with that trace and determinant. Away from the parabola $D = T^2/4$, each point is exactly one family. The point $(7, 10)$ is the family of our matrix $A$. Points above the parabola are families with complex eigenvalues (Section 12.3 used this same plane to classify the stability of differential equations).

On the parabola itself the two eigenvalues are equal, $\lambda = T/2$, and the picture changes: each point of the parabola holds *two* families. The point $(10, 25)$, where $\lambda = 5$ twice, holds the one-member family $\{5I\}$ and the large family of $J = \begin{bmatrix} 5 & 1\\ 0 & 5\end{bmatrix}$. That split is the subject of the next section.

<!-- visual:f15-2 -->

Interactive i15-1 lets you choose the matrix $M$ yourself. Pick a starting matrix, type or drag the four entries of $M$, and watch $B = M^{-1}AM$ change. Its entries move around freely, the eigenvector arrows swing, but the trace, the determinant, the eigenvalues and the eigenvector count stay fixed. Try the preset $A = 5I$: no choice of $M$ changes anything, which is the first fact of Section 15.5. Try making $M$ singular and see the explorer refuse.

<!-- visual:i15-1 -->

### Matrices that share an eigenvector matrix

The final exam of the course looks at a family from the other side. Instead of fixing the eigenvalues and letting the eigenvectors vary, fix an invertible $S$ and consider all matrices $A$ that $S$ diagonalizes, that is, all $A$ with $S^{-1}AS$ diagonal. These are exactly the matrices $A = S\Lambda S^{-1}$ whose eigenvectors are the columns of $S$, with any eigenvalues at all.

They form a subspace of the space of all $n$ by $n$ matrices. If $S^{-1}A_1S = \Lambda_1$ and $S^{-1}A_2S = \Lambda_2$ are diagonal, then for any numbers $c$, $d$,

$$
S^{-1}(cA_1 + dA_2)S = cS^{-1}A_1S + dS^{-1}A_2S = c\Lambda_1 + d\Lambda_2 ,
$$

which is diagonal again. The zero matrix is in the set ($S^{-1}0S = 0$ is diagonal). A basis is $SD_1S^{-1}, \ldots, SD_nS^{-1}$, where $D_i$ is the diagonal matrix with a single 1 in position $(i, i)$: these are diagonalized by $S$, they are independent (if $\sum c_iSD_iS^{-1} = 0$ then multiplying by $S^{-1}$ on the left and $S$ on the right gives $\sum c_iD_i = 0$, so every $c_i = 0$), and every $A = S\Lambda S^{-1}$ equals $\sum \lambda_iSD_iS^{-1}$. So the subspace has dimension $n$. Each basis matrix $SD_iS^{-1}$ is the rank-one matrix that keeps the $i$-th eigenvector direction and kills the others; Exercise 8 computes them for a 3 by 3 example.

## 15.5 Repeated eigenvalues: the family splits in two

Everything so far was the happy case, distinct eigenvalues. Lecture 28 now turns to what Strang calls the "bad" case: two equal eigenvalues. Then there may not be a full set of eigenvectors, the matrix may not be diagonalizable, and the eigenvalues no longer decide the family. We follow the lecture's plan with the eigenvalue 5 repeated (the lecture uses 4).

### A family with one member

Every 2 by 2 matrix with eigenvalues 5 and 5 has trace 10 and determinant 25. One of them is $5I$. Who else is in its family?

> **Theorem 15.5 (a multiple of the identity is similar only to itself)**
>
> For any number $c$, the only matrix similar to $cI$ is $cI$.

**Proof.** For any invertible $M$, $M^{-1}(cI)M = c\,M^{-1}IM = c\,M^{-1}M = cI$. $\square$

That is the entire proof, and the lecture makes the point with feeling: $5I$ is "a total loner", alone in its family. In the coordinate picture, $5I$ stretches every vector by 5. A uniform stretch looks the same in every coordinate system, so its matrix is the same in every basis.

### The big family, and why none of it is diagonalizable

All the *other* 2 by 2 matrices with trace 10 and determinant 25 must therefore live in families of their own. Here are some:

$$
\begin{bmatrix} 5 & 1\\ 0 & 5 \end{bmatrix}, \qquad \begin{bmatrix} 6 & 1\\ -1 & 4 \end{bmatrix}, \qquad \begin{bmatrix} 5 & 0\\ 2 & 5 \end{bmatrix}, \qquad \begin{bmatrix} 5 & 100\\ 0 & 5 \end{bmatrix} .
$$

Each has trace 10; the determinants are $25$, $24 + 1 = 25$, $25$ and $25$. In general $\begin{bmatrix} a & b\\ c & 10 - a\end{bmatrix}$ belongs here whenever $a(10 - a) - bc = 25$ and the matrix is not $5I$. (The lecture builds its examples the same way: fix the trace, then adjust the off-diagonal entries until the determinant is right.)

None of these matrices is diagonalizable. The argument is short and worth learning, because it uses similarity in an essential way. If $A$ had eigenvalues 5, 5 and were diagonalizable, it would be similar to its eigenvalue matrix $\Lambda = \operatorname{diag}(5, 5) = 5I$. By Theorem 15.5 it would then *equal* $5I$. So every matrix with eigenvalues 5, 5 other than $5I$ itself is not diagonalizable. You can see the missing eigenvector directly too: $A - 5I$ is a nonzero 2 by 2 matrix with determinant 0, so it has rank 1, and its null space, the eigenspace, is a single line.

Lecture 28 claims more: all these matrices are similar to each other, and the best-looking member of the family is $J = \begin{bmatrix} 5 & 1\\ 0 & 5\end{bmatrix}$, the *Jordan form*. It is as close to diagonal as the family allows. The diagonal holds the eigenvalues; the single 1 above the diagonal records the missing eigenvector. Here is the proof of that claim, complete for 2 by 2 matrices.

### Every defective 2 by 2 matrix is similar to J

We need one algebraic fact about 2 by 2 matrices. For $X = \begin{bmatrix} p & q\\ r & s\end{bmatrix}$, multiply out:

$$
X^2 = \begin{bmatrix} p^2 + qr & pq + qs\\ rp + sr & rq + s^2 \end{bmatrix}, \qquad (p + s)X = \begin{bmatrix} p^2 + ps & pq + qs\\ rp + rs & ps + s^2 \end{bmatrix} .
$$

Subtracting, $X^2 - (p + s)X = \begin{bmatrix} qr - ps & 0\\ 0 & qr - ps\end{bmatrix} = -(ps - qr)I$. In words:

$$
X^2 - (\operatorname{trace}X)\,X + (\det X)\,I = 0 \qquad\text{for every 2 by 2 matrix } X .
$$

(This is the 2 by 2 case of the Cayley–Hamilton theorem: a matrix satisfies its own characteristic polynomial $\lambda^2 - (\operatorname{trace})\lambda + \det$.) Sanity check with $X = \begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}$: $X^2 = \begin{bmatrix} 7 & 10\\ 15 & 22\end{bmatrix}$, $5X = \begin{bmatrix} 5 & 10\\ 15 & 20\end{bmatrix}$, $\det X = -2$, and $X^2 - 5X - 2I = \begin{bmatrix} 7 - 5 - 2 & 0\\ 0 & 22 - 20 - 2\end{bmatrix} = 0$.

> **Theorem 15.6 (Jordan form for 2 by 2 matrices)**
>
> Let $A$ be 2 by 2 with a repeated eigenvalue $\lambda$, and suppose $A \neq \lambda I$. Then $A$ is similar to $J = \begin{bmatrix} \lambda & 1\\ 0 & \lambda\end{bmatrix}$. Explicitly: put $N = A - \lambda I$, choose any vector $\mathbf{v}$ with $N\mathbf{v} \neq \mathbf{0}$, and let $M$ have columns $\mathbf{x}_1 = N\mathbf{v}$ and $\mathbf{x}_2 = \mathbf{v}$. Then $M$ is invertible and $M^{-1}AM = J$.

**Proof.** *Step 1: $N^2 = 0$.* The eigenvalues of $N = A - \lambda I$ are $\lambda - \lambda = 0$ twice (Section 11.5: shifting a matrix by $\lambda I$ shifts its eigenvalues by $\lambda$). So $\operatorname{trace}N = 0 + 0 = 0$ and $\det N = 0\cdot 0 = 0$, and the identity above gives $N^2 = 0$.

*Step 2: a suitable $\mathbf{v}$ exists.* Since $A \neq \lambda I$, $N$ is not the zero matrix, so some column of $N$ is nonzero; if it is column $j$, then $\mathbf{v} = \mathbf{e}_j$ has $N\mathbf{v} \neq \mathbf{0}$.

*Step 3: what $A$ does to the columns of $M$.* Write $A = \lambda I + N$. Then

$$
A\mathbf{x}_1 = \lambda\mathbf{x}_1 + N\mathbf{x}_1 = \lambda\mathbf{x}_1 + N^2\mathbf{v} = \lambda\mathbf{x}_1, \qquad A\mathbf{x}_2 = \lambda\mathbf{x}_2 + N\mathbf{v} = \lambda\mathbf{x}_2 + \mathbf{x}_1 .
$$

So $\mathbf{x}_1$ is an eigenvector, and $\mathbf{x}_2$ is almost one: $A$ stretches it by $\lambda$ and adds $\mathbf{x}_1$.

*Step 4: $M$ is invertible.* Suppose $a\mathbf{x}_1 + b\mathbf{x}_2 = \mathbf{0}$. Apply $N$: $aN\mathbf{x}_1 + bN\mathbf{x}_2 = a\cdot\mathbf{0} + b\mathbf{x}_1 = \mathbf{0}$. Since $\mathbf{x}_1 \neq \mathbf{0}$, $b = 0$; then $a\mathbf{x}_1 = \mathbf{0}$ gives $a = 0$. The columns are independent.

*Step 5: assemble.* Step 3 says, column by column, that

$$
A\begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2 \end{bmatrix} = \begin{bmatrix} \lambda\mathbf{x}_1 & \mathbf{x}_1 + \lambda\mathbf{x}_2 \end{bmatrix} = \begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2 \end{bmatrix}\begin{bmatrix} \lambda & 1\\ 0 & \lambda \end{bmatrix} ,
$$

that is, $AM = MJ$ (the second column of $MJ$ is $1\cdot\mathbf{x}_1 + \lambda\mathbf{x}_2$). Multiply on the left by $M^{-1}$: $M^{-1}AM = J$. $\square$

Combined with Theorem 15.1, this settles the 2 by 2 picture completely: **all** matrices with eigenvalues $\lambda, \lambda$ other than $\lambda I$ are similar to $J$ and therefore to one another. On the parabola of Figure f15-2, each point carries exactly two families, the loner $\lambda I$ and the family of $J$.

> **Worked example 15.5: bringing a matrix to its Jordan form**
>
> Find $M$ with $M^{-1}AM = J$ for $A = \begin{bmatrix} 6 & 1\\ -1 & 4\end{bmatrix}$.
>
> *Eigenvalues.* Trace 10, determinant $24 + 1 = 25$, so $\lambda^2 - 10\lambda + 25 = (\lambda - 5)^2$: $\lambda = 5$ twice, and $A \neq 5I$. Therefore $J = \begin{bmatrix} 5 & 1\\ 0 & 5\end{bmatrix}$.
>
> *The matrix $N$.* $N = A - 5I = \begin{bmatrix} 1 & 1\\ -1 & -1\end{bmatrix}$. Check Step 1: $N^2 = \begin{bmatrix} 1 - 1 & 1 - 1\\ -1 + 1 & -1 + 1\end{bmatrix} = 0$.
>
> *The chain.* Take $\mathbf{v} = (1, 0)$; then $N\mathbf{v} = (1, -1) \neq \mathbf{0}$. So $\mathbf{x}_1 = (1, -1)$, $\mathbf{x}_2 = (1, 0)$ and $M = \begin{bmatrix} 1 & 1\\ -1 & 0\end{bmatrix}$, with $\det M = 0 - (-1) = 1$ and $M^{-1} = \begin{bmatrix} 0 & -1\\ 1 & 1\end{bmatrix}$.
>
> *Check.* $AM = \begin{bmatrix} 6 - 1 & 6\\ -1 - 4 & -1\end{bmatrix} = \begin{bmatrix} 5 & 6\\ -5 & -1\end{bmatrix}$ and $M^{-1}(AM) = \begin{bmatrix} 0\cdot 5 + (-1)(-5) & 0\cdot 6 + (-1)(-1)\\ 5 - 5 & 6 - 1\end{bmatrix} = \begin{bmatrix} 5 & 1\\ 0 & 5\end{bmatrix}$.
>
> *Eigenvectors.* The only eigenvectors of $A$ are the multiples of $\mathbf{x}_1 = (1, -1)$: indeed $A(1, -1) = (5, -5)$. The vector $\mathbf{x}_2 = (1, 0)$ is not an eigenvector, since $A(1, 0) = (6, -1) = 5(1, 0) + (1, -1)$; it is "an eigenvector plus a push along $\mathbf{x}_1$".

### Why the 1, and not some other number?

In Lecture 28 Strang remarks that if the 1 in $J$ were changed into a ten or a million, the matrix would still be in the same family. That is easy to confirm: for $c \neq 0$, take $M = \begin{bmatrix} 1 & 0\\ 0 & 1/c\end{bmatrix}$. Then

$$
M^{-1}\begin{bmatrix} \lambda & c\\ 0 & \lambda \end{bmatrix}M = \begin{bmatrix} 1 & 0\\ 0 & c \end{bmatrix}\begin{bmatrix} \lambda & c/c\\ 0 & \lambda/c \end{bmatrix} = \begin{bmatrix} \lambda & 1\\ 0 & \lambda \end{bmatrix} .
$$

Rescaling the second basis vector rescales the corner entry. So any *nonzero* number would do, and 1 is simply the tidiest choice. Zero, however, is not available: it would give $\lambda I$, the other family. The difference between "zero" and "not zero" in that corner is the difference between two families; the size of a nonzero entry carries no information at all. This is a first hint of the numerical trouble described in Section 15.8.

## 15.6 Counting eigenvectors is not enough

### Two matrices that look alike

For 2 by 2 matrices the families are now clear: the eigenvalues, plus the number of independent eigenvectors, decide everything. Lecture 28 shows that for larger matrices even this is not enough, with an example Strang offers to anyone "if you want nightmares". Take 4 by 4 matrices whose four eigenvalues are all 0:

$$
K = \begin{bmatrix} 0 & 1 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0 \end{bmatrix}, \qquad J = \begin{bmatrix} 0 & 1 & 0 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0 \end{bmatrix} .
$$

Both are upper triangular with zero diagonal, so the eigenvalues are $0, 0, 0, 0$. For the eigenvalue 0, the eigenvectors are the nonzero vectors of the null space. Each matrix has two independent nonzero rows, so the rank is 2 and the null space has dimension $4 - 2 = 2$: two independent eigenvectors each, and two "missing". Same eigenvalues, same number of eigenvectors. Yet, as the lecture puts it, a count of eigenvectors suggests they could be similar, but they are not.

### The tell-tale invariant: the rank of the square

Theorem 15.3 offers more invariants than the eigenvector count. If $J$ and $K$ were similar, their squares would be similar (part (a)), so the squares would have the same rank (part (c)). Compute them. Write $\mathbf{e}_1, \ldots, \mathbf{e}_4$ for the standard basis. The columns of $K$ show where it sends each $\mathbf{e}_j$:

$$
K\mathbf{e}_1 = \mathbf{0}, \quad K\mathbf{e}_2 = \mathbf{e}_1, \quad K\mathbf{e}_3 = \mathbf{e}_2, \quad K\mathbf{e}_4 = \mathbf{0} .
$$

Apply $K$ twice: $K^2\mathbf{e}_3 = K\mathbf{e}_2 = \mathbf{e}_1$, and every other $K^2\mathbf{e}_j$ is $\mathbf{0}$. So $K^2$ has a single 1, in position $(1, 3)$, and rank 1. For $J$:

$$
J\mathbf{e}_1 = \mathbf{0}, \quad J\mathbf{e}_2 = \mathbf{e}_1, \quad J\mathbf{e}_3 = \mathbf{0}, \quad J\mathbf{e}_4 = \mathbf{e}_3 ,
$$

and applying $J$ twice sends every basis vector to $\mathbf{0}$: $J^2 = 0$, rank 0. The ranks differ, so **$J$ and $K$ are not similar**.

The lists above suggest a picture, drawn in Figure f15-3. For $K$, the basis vectors form a *chain* of length 3, $\mathbf{e}_3 \to \mathbf{e}_2 \to \mathbf{e}_1 \to \mathbf{0}$, and a chain of length 1, $\mathbf{e}_4 \to \mathbf{0}$. For $J$ they form two chains of length 2: $\mathbf{e}_2 \to \mathbf{e}_1 \to \mathbf{0}$ and $\mathbf{e}_4 \to \mathbf{e}_3 \to \mathbf{0}$. Each chain ends in exactly one eigenvector (the last vector before $\mathbf{0}$), which is why both matrices have two eigenvectors. But the chain lengths are 3 + 1 for $K$ and 2 + 2 for $J$. Squaring shortens every chain by one step; a chain of length 3 survives squaring, while chains of length 2 do not. That is what the ranks of $K^2$ and $J^2$ detect.

<!-- visual:f15-3 -->

In the matrices themselves, each chain is a diagonal *block*. $K$ consists of a 3 by 3 block in the top-left corner and a 1 by 1 block (a single 0) in the bottom-right; $J$ consists of two 2 by 2 blocks. In each block the eigenvalue sits on the diagonal and 1s sit just above it. These blocks are called **Jordan blocks**, and Lecture 28 describes them exactly this way: "a little three by three block and a little one by one block" against "a two by two block and a two by two block". Problem Set 10 proves the non-similarity of these two matrices by a different route, which you can follow in Exercise 10.

The lecture also notes that putting a different number such as 7 in place of a 0 above the diagonal of its first example kept the rank at two and kept the matrix in the same family, "but it's not as beautiful". Jordan's choice is the version with 1s exactly where the chains link up, and 0s everywhere else.

> **Worked example 15.6: sorting two matrices into families**
>
> Both $P = \begin{bmatrix} 0 & 1 & 2 & 0\\ 0 & 0 & 3 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\end{bmatrix}$ and $Q = \begin{bmatrix} 0 & 1 & 0 & 1\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 2\\ 0 & 0 & 0 & 0\end{bmatrix}$ are strictly upper triangular, so all eigenvalues are 0. Which is similar to $K$, and which to $J$?
>
> *Ranks.* $P$ has two nonzero rows, $(0, 1, 2, 0)$ and $(0, 0, 3, 0)$, clearly independent: rank 2. $Q$ has nonzero rows $(0, 1, 0, 1)$ and $(0, 0, 0, 2)$: rank 2. Both have two eigenvectors.
>
> *Squares.* Entry $(i, j)$ of $P^2$ is $\sum_k p_{ik}p_{kj}$. The only nonzero products need $p_{ik} \neq 0$ and $p_{kj} \neq 0$; the nonzero entries are $p_{12} = 1$, $p_{13} = 2$, $p_{23} = 3$, so the only chain of two is $p_{12}p_{23} = 3$, landing in position $(1, 3)$. Thus $P^2$ has a single nonzero entry 3: rank 1. For $Q$ the nonzero entries are $q_{12} = 1$, $q_{14} = 1$, $q_{34} = 2$; a product $q_{ik}q_{kj}$ needs row $k$ of $Q$ to be nonzero, so $k = 1$ or $3$, but column 1 and column 3 of $Q$ are zero, so no product survives: $Q^2 = 0$.
>
> *Verdict.* $P$ has the ranks of $K$ (2, then 1) and $Q$ has the ranks of $J$ (2, then 0). Section 15.7 proves that these ranks decide the family, so $P$ is similar to $K$ and $Q$ to $J$.
>
> *An explicit M for P.* Build a chain of length 3. We need $\mathbf{v}$ with $P^2\mathbf{v} \neq \mathbf{0}$; $\mathbf{v} = \mathbf{e}_3$ works. Then $\mathbf{x}_3 = \mathbf{e}_3$, $\mathbf{x}_2 = P\mathbf{x}_3 = (2, 3, 0, 0)$, $\mathbf{x}_1 = P\mathbf{x}_2 = (1\cdot 3, 0, 0, 0) = (3, 0, 0, 0)$, and $P\mathbf{x}_1 = \mathbf{0}$. For the chain of length 1 take an eigenvector independent of $\mathbf{x}_1$: the null space of $P$ is spanned by $\mathbf{e}_1$ and $\mathbf{e}_4$, so $\mathbf{x}_4 = \mathbf{e}_4$. With $M = \begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2 & \mathbf{x}_3 & \mathbf{x}_4\end{bmatrix} = \begin{bmatrix} 3 & 2 & 0 & 0\\ 0 & 3 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1\end{bmatrix}$ ($\det M = 9$), the columns of $PM$ are $\mathbf{0}, \mathbf{x}_1, \mathbf{x}_2, \mathbf{0}$, and so are the columns of $MK$ ($MK$ has columns $M$ times the columns $\mathbf{0}, \mathbf{e}_1, \mathbf{e}_2, \mathbf{0}$ of $K$). So $PM = MK$ and $M^{-1}PM = K$.

Interactive i15-2 lets you build such matrices yourself. Choose a size, an eigenvalue and a list of block sizes for two Jordan matrices; the explorer shows both matrices, counts their eigenvectors, tabulates the ranks of the powers of $J - \lambda I$, and reports whether the two are similar. Start with the default comparison 3 + 1 against 2 + 2 and confirm the analysis above. Then look for the smallest size at which two Jordan matrices with the same eigenvalue and the same number of blocks can differ (Exercise 14(d) asks why it is 4).

<!-- visual:i15-2 -->

## 15.7 Jordan's theorem

### Jordan blocks

> **Definition (Jordan block and Jordan matrix)**
>
> A **Jordan block** of size $k$ with eigenvalue $\lambda$ is the $k$ by $k$ matrix $J_k(\lambda)$ with $\lambda$ in every diagonal position, 1 in every position directly above the diagonal, and 0 everywhere else. A 1 by 1 Jordan block is just $\begin{bmatrix} \lambda\end{bmatrix}$. A **Jordan matrix** is a block diagonal matrix $J = \operatorname{diag}(J_1, J_2, \ldots, J_d)$ whose diagonal blocks are Jordan blocks (different blocks may have the same or different eigenvalues) and whose entries outside the blocks are 0.

For example,

$$
J_3(\lambda) = \begin{bmatrix} \lambda & 1 & 0\\ 0 & \lambda & 1\\ 0 & 0 & \lambda \end{bmatrix}, \qquad \operatorname{diag}\big(J_2(2), J_1(3)\big) = \begin{bmatrix} 2 & 1 & 0\\ 0 & 2 & 0\\ 0 & 0 & 3 \end{bmatrix} .
$$

The matrices $K$ and $J$ of Section 15.6 are $\operatorname{diag}(J_3(0), J_1(0))$ and $\operatorname{diag}(J_2(0), J_2(0))$, and the 2 by 2 matrix $J$ of Section 15.5 is $J_2(5)$. A diagonal matrix is a Jordan matrix whose blocks all have size 1.

Everything about a single block follows from the *shift* matrix $N_k = J_k(\lambda) - \lambda I$, which has 1s directly above the diagonal and 0s elsewhere. Its columns say $N_k\mathbf{e}_1 = \mathbf{0}$ and $N_k\mathbf{e}_j = \mathbf{e}_{j-1}$ for $j = 2, \ldots, k$: it shifts each basis vector one place down the chain $\mathbf{e}_k \to \cdots \to \mathbf{e}_2 \to \mathbf{e}_1 \to \mathbf{0}$. Applying it $m$ times shifts $m$ places: $N_k^m\mathbf{e}_j = \mathbf{e}_{j-m}$ if $j > m$, and $\mathbf{0}$ if $j \leq m$. Hence:

> **Theorem 15.7 (one Jordan block)**
>
> (a) $J_k(\lambda)$ has the single eigenvalue $\lambda$, with algebraic multiplicity $k$. (b) It has only one independent eigenvector, $\mathbf{e}_1$. (c) For $m = 0, 1, \ldots, k$, $\operatorname{rank}(J_k(\lambda) - \lambda I)^m = k - m$; in particular $(J_k(\lambda) - \lambda I)^k = 0$. (d) For a number $\mu \neq \lambda$, $J_k(\lambda) - \mu I$ is invertible, so all its powers have rank $k$.

**Proof.** (a) $J_k(\lambda)$ is triangular with every diagonal entry $\lambda$, so $\det(J_k(\lambda) - xI) = (\lambda - x)^k$. (c) $N_k^m$ sends the $k - m$ vectors $\mathbf{e}_{m+1}, \ldots, \mathbf{e}_k$ to the independent vectors $\mathbf{e}_1, \ldots, \mathbf{e}_{k-m}$ and the rest to $\mathbf{0}$, so its column space is spanned by $\mathbf{e}_1, \ldots, \mathbf{e}_{k-m}$ and its rank is $k - m$. (b) By (c) with $m = 1$, the null space of $N_k$ has dimension $k - (k - 1) = 1$, and $\mathbf{e}_1$ is in it. (d) $J_k(\lambda) - \mu I$ is triangular with diagonal entries $\lambda - \mu \neq 0$, so its determinant $(\lambda - \mu)^k$ is not zero; powers of an invertible matrix are invertible. $\square$

So, in Lecture 28's words, a Jordan block has one eigenvector only. A Jordan matrix with $d$ blocks therefore has exactly $d$ independent eigenvectors, one per block: the first basis vector of each block. (Eigenvectors for $\lambda$ must lie in blocks with eigenvalue $\lambda$, by part (d), and inside each such block there is a single line of them.)

### The theorem

> **Theorem 15.8 (Jordan's theorem)**
>
> Every square matrix $A$ is similar to a Jordan matrix $J = \operatorname{diag}(J_1, \ldots, J_d)$. The Jordan matrix is unique apart from the order of its blocks. Moreover:
> (a) the number $d$ of blocks equals the number of independent eigenvectors of $A$;
> (b) for each eigenvalue $\lambda$, the number of blocks with eigenvalue $\lambda$ is its geometric multiplicity, and their sizes add up to its algebraic multiplicity;
> (c) $A$ is diagonalizable exactly when every block is 1 by 1, that is, when $J = \Lambda$; this happens in particular when the $n$ eigenvalues are distinct.
> Consequently, two matrices are similar if and only if they have the same Jordan matrix.

*Which numbers are allowed.* The eigenvalues of a real matrix can be complex (Section 15.4), and then the Jordan matrix $J$ and the matrix $M$ have complex entries. So Theorem 15.8 is a statement about matrices with complex entries, and "similar" means similar through a complex invertible $M$. (Real matrices with only real eigenvalues have a real $J$ and a real $M$, as in every example of this chapter. Two real matrices that are similar through a complex $M$ are also similar through a real one, a fact we do not need.) The same convention applies to Theorem 15.10 below.

The first sentence is the one Strang writes on the board: "Every square matrix A is similar to a Jordan matrix J" (18.06, Lecture 28). He presents it as the way Jordan "completed the diagonalization by coming as near as he could": the good case, distinct eigenvalues, gives $d = n$ blocks of size 1 and $J = \Lambda$, and Jordan's theorem extends the picture to repeated eigenvalues with missing eigenvectors.

What can we prove here? Parts (a) to (c) follow from the block structure once $J$ exists. Similar matrices have the same characteristic polynomial and the same eigenvector counts (Theorems 15.2, 15.3), and for a Jordan matrix both are read off block by block: the characteristic polynomial is the product of the $(\lambda_i - x)^{k_i}$, and the eigenvectors are one per block. Uniqueness is proved below by a rank formula that also gives a practical test for similarity. Existence we have proved for 2 by 2 matrices (Theorems 15.5 and 15.6, plus Theorem 15.4 when the eigenvalues differ). The general existence proof is a careful induction that is longer than this chapter's purposes justify; the lecture does not give it either, and Strang is candid that he has not told the class how to compute the Jordan form, "and it isn't easy". It is found in more advanced linear algebra texts.

### Reading AM = MJ: chains of generalized eigenvectors

What does $M^{-1}AM = J$ say about the columns of $M$? Rewrite it as $AM = MJ$ and look at one block at a time, exactly as in Step 5 of Theorem 15.6. Suppose the first block is $J_k(\lambda)$ and the first $k$ columns of $M$ are $\mathbf{x}_1, \ldots, \mathbf{x}_k$. Column $j$ of $MJ$ is $M$ times column $j$ of $J$, which is $\lambda\mathbf{e}_j + \mathbf{e}_{j-1}$ (just $\lambda\mathbf{e}_1$ for $j = 1$). So the equations are

$$
A\mathbf{x}_1 = \lambda\mathbf{x}_1, \qquad A\mathbf{x}_2 = \lambda\mathbf{x}_2 + \mathbf{x}_1, \qquad \ldots, \qquad A\mathbf{x}_k = \lambda\mathbf{x}_k + \mathbf{x}_{k-1},
$$

or, subtracting $\lambda\mathbf{x}_j$ from both sides,

$$
(A - \lambda I)\mathbf{x}_1 = \mathbf{0}, \qquad (A - \lambda I)\mathbf{x}_2 = \mathbf{x}_1, \qquad \ldots, \qquad (A - \lambda I)\mathbf{x}_k = \mathbf{x}_{k-1} .
$$

Only $\mathbf{x}_1$ is a true eigenvector. The others are called **generalized eigenvectors** (a standard name, not used in the lecture): $A - \lambda I$ does not kill them, but enough applications of it do, since $(A - \lambda I)^j\mathbf{x}_j = \mathbf{0}$. They form a *Jordan chain* $\mathbf{x}_k \to \mathbf{x}_{k-1} \to \cdots \to \mathbf{x}_1 \to \mathbf{0}$ under $A - \lambda I$, the same picture as Figure f15-3. Finding a Jordan form by hand means finding such chains, one for each block, with all the vectors together independent. Worked example 15.7 does this for a 3 by 3 matrix.

### Block sizes from ranks, and the similarity test

How do we know which block sizes to look for? Theorem 15.3(d) says that the ranks of the powers $(A - \lambda I)^m$ are invariants. For a Jordan matrix they can be computed block by block, and they reveal the block sizes completely.

> **Theorem 15.9 (block sizes from ranks)**
>
> Let $A$ be $n$ by $n$, let $\lambda$ be an eigenvalue, and put $r_m = \operatorname{rank}(A - \lambda I)^m$ for $m = 0, 1, 2, \ldots$ (so $r_0 = n$). Then in every Jordan matrix similar to $A$, the number of blocks with eigenvalue $\lambda$ and size at least $m$ equals $r_{m-1} - r_m$. Consequently the number of blocks of size exactly $m$ is $(r_{m-1} - r_m) - (r_m - r_{m+1})$.

**Proof.** If $A = MJM^{-1}$, then $(A - \lambda I)^m = M(J - \lambda I)^mM^{-1}$ has the same rank as $(J - \lambda I)^m$ (Theorem 15.3). The matrix $(J - \lambda I)^m$ is block diagonal with blocks $(J_i - \lambda I)^m$, and the rank of a block diagonal matrix is the sum of the ranks of its blocks (its nonzero columns from different blocks live in different coordinates, so they cannot combine). By Theorem 15.7, a block $J_k(\mu)$ with $\mu \neq \lambda$ contributes $k$ for every $m$, and a block $J_k(\lambda)$ contributes $\max(k - m, 0)$. In the difference $r_{m-1} - r_m$ the blocks with $\mu \neq \lambda$ cancel ($k - k = 0$), and a block $J_k(\lambda)$ contributes $\max(k - m + 1, 0) - \max(k - m, 0)$, which is 1 if $k \geq m$ and 0 if $k < m$. Adding up, $r_{m-1} - r_m$ counts the blocks with eigenvalue $\lambda$ and size at least $m$. The second formula subtracts the count for "at least $m + 1$" from the count for "at least $m$". $\square$

The numbers $r_m$ do not depend on which Jordan matrix we chose, so any two Jordan matrices similar to $A$ have the same blocks: that is the uniqueness in Theorem 15.8. It also gives a complete test.

> **Key idea: the similarity test**
>
> Two $n$ by $n$ matrices $A$ and $B$ are similar if and only if they have the same eigenvalues and, for every eigenvalue $\lambda$ and every $m = 1, 2, \ldots, n$, $\operatorname{rank}(A - \lambda I)^m = \operatorname{rank}(B - \lambda I)^m$.

(If the ranks agree, Theorem 15.9 gives both the same Jordan matrix $J$; both are similar to $J$, hence to each other by Theorem 15.1. Conversely, similar matrices have equal ranks by Theorem 15.3.) For $K$ in Section 15.6, $\lambda = 0$: $r_0, r_1, r_2, r_3 = 4, 2, 1, 0$, so the numbers of blocks of size at least 1, 2, 3, 4 are $2, 1, 1, 0$: one block of size 3 and one of size 1. For $J$, $r = 4, 2, 0$, giving $2, 2, 0$: two blocks of size 2.

> **Worked example 15.7: a 3 by 3 Jordan form, chain and all**
>
> Find the Jordan form of $A = \begin{bmatrix} 2 & 0 & 1\\ 0 & 2 & 1\\ 1 & -1 & 3\end{bmatrix}$ and a matrix $M$ with $M^{-1}AM = J$.
>
> *Characteristic polynomial.* Expand $\det(A - \lambda I)$ along the first row:
>
> $\det\begin{bmatrix} 2 - \lambda & 0 & 1\\ 0 & 2 - \lambda & 1\\ 1 & -1 & 3 - \lambda\end{bmatrix} = (2 - \lambda)\big[(2 - \lambda)(3 - \lambda) + 1\big] + 1\cdot\big[0\cdot(-1) - (2 - \lambda)\cdot 1\big] = (2 - \lambda)^2(3 - \lambda)$.
>
> (The $+1$ and the $-(2 - \lambda)$ combine: $(2 - \lambda)\cdot 1 - (2 - \lambda) = 0$.) Eigenvalues: 2 (twice) and 3. Check: the trace of $A$ is $2 + 2 + 3 = 7$, and so is the sum of the eigenvalues $2 + 2 + 3$.
>
> *Count eigenvectors for $\lambda = 2$.* $A - 2I = \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 1\\ 1 & -1 & 1\end{bmatrix}$. Rows 1 and 2 are equal and row 3 is independent of them, so the rank is 2 and the eigenspace has dimension $3 - 2 = 1$. One eigenvector for a double eigenvalue: by Theorem 15.8(b) there is one block for $\lambda = 2$, of size 2, and a block of size 1 for $\lambda = 3$:
>
> $J = \begin{bmatrix} 2 & 1 & 0\\ 0 & 2 & 0\\ 0 & 0 & 3\end{bmatrix}$.
>
> *The chain for $\lambda = 2$.* Eigenvector: $(A - 2I)\mathbf{x} = (x_3, x_3, x_1 - x_2 + x_3) = \mathbf{0}$ gives $x_3 = 0$, $x_1 = x_2$: $\mathbf{x}_1 = (1, 1, 0)$. Generalized eigenvector: solve $(A - 2I)\mathbf{x}_2 = \mathbf{x}_1$, that is, $(c, c, a - b + c) = (1, 1, 0)$ for $\mathbf{x}_2 = (a, b, c)$. So $c = 1$ and $b = a + 1$; choose $a = 0$: $\mathbf{x}_2 = (0, 1, 1)$. (Any other choice adds a multiple of $\mathbf{x}_1$ and works too.)
>
> *The eigenvector for $\lambda = 3$.* $A - 3I = \begin{bmatrix} -1 & 0 & 1\\ 0 & -1 & 1\\ 1 & -1 & 0\end{bmatrix}$: the first two rows give $x_1 = x_3$ and $x_2 = x_3$, so $\mathbf{x}_3 = (1, 1, 1)$.
>
> *Assemble and check.* $M = \begin{bmatrix} 1 & 0 & 1\\ 1 & 1 & 1\\ 0 & 1 & 1\end{bmatrix}$, $\det M = 1(1 - 1) - 0 + 1(1 - 0) = 1$. Columns of $AM$: $A\mathbf{x}_1 = (2, 2, 0)$, $A\mathbf{x}_2 = (1, 3, 2)$, $A\mathbf{x}_3 = (3, 3, 3)$. Columns of $MJ$: $2\mathbf{x}_1 = (2, 2, 0)$, $\mathbf{x}_1 + 2\mathbf{x}_2 = (1, 3, 2)$, $3\mathbf{x}_3 = (3, 3, 3)$. Equal, so $M^{-1}AM = J$.
>
> *Rank check with Theorem 15.9.* $(A - 2I)^2 = \begin{bmatrix} 1 & -1 & 1\\ 1 & -1 & 1\\ 1 & -1 & 1\end{bmatrix}$ has rank 1 (all three rows are equal), and $(A - 2I)^3$ also has rank 1 (only the block for 3 survives). So $r_0, r_1, r_2, r_3 = 3, 2, 1, 1$, and the numbers of blocks for $\lambda = 2$ with size at least 1, 2, 3 are $1, 1, 0$: one block of size 2, as found.

## 15.8 What the Jordan form is good for, and why computers avoid it

### Powers of a Jordan block

The Jordan form does for every matrix what diagonalization did for the good ones: it reduces questions about $A$ to questions about a matrix that is easy to work with. Since $A = MJM^{-1}$, Theorem 15.3(a) gives

$$
A^k = MJ^kM^{-1}, \qquad J^k = \operatorname{diag}(J_1^k, \ldots, J_d^k) ,
$$

because a block diagonal matrix is multiplied block by block. So everything comes down to powers of a single block $J_k(\lambda) = \lambda I + N$, where $N$ is the shift matrix of Section 15.7. The matrices $\lambda I$ and $N$ commute ($\lambda I\,N = \lambda N = N\,\lambda I$), and for commuting matrices the binomial theorem holds exactly as for numbers. (The usual proof of $(a + b)^m = \sum\binom{m}{j}a^{m-j}b^j$ only ever rearranges products $ab$ into $ba$; when $ab = ba$ that is allowed.) Hence

$$
J_k(\lambda)^m = (\lambda I + N)^m = \sum_{j=0}^{m}\binom{m}{j}\lambda^{m-j}N^j .
$$

Here $\binom{m}{j} = \frac{m!}{j!\,(m-j)!}$ is the binomial coefficient. Since $N^j$ has 1s on the $j$-th diagonal above the main one and $N^j = 0$ for $j \geq k$, the sum stops at $j = k - 1$, and **the entries of $J_k(\lambda)^m$ on the $j$-th diagonal above the main diagonal all equal $\binom{m}{j}\lambda^{m-j}$** (read as $0$ when $j > m$, since then $\binom{m}{j} = 0$: for example $J_3(\lambda)^1$ has a 0 in the corner). For a 3 by 3 block:

$$
J_3(\lambda)^m = \begin{bmatrix} \lambda^m & m\lambda^{m-1} & \binom{m}{2}\lambda^{m-2}\\ 0 & \lambda^m & m\lambda^{m-1}\\ 0 & 0 & \lambda^m \end{bmatrix} .
$$

Sanity check with $m = 2$: squaring $\begin{bmatrix} \lambda & 1 & 0\\ 0 & \lambda & 1\\ 0 & 0 & \lambda\end{bmatrix}$ directly gives $\begin{bmatrix} \lambda^2 & 2\lambda & 1\\ 0 & \lambda^2 & 2\lambda\\ 0 & 0 & \lambda^2\end{bmatrix}$, and the formula gives the same, since $\binom{2}{2}\lambda^0 = 1$. The 2 by 2 case, with its top-right entry $m\lambda^{m-1}$, appeared in Section 11.8.

### Decay for every matrix

Now we can close the gap left in Worked example 15.3 and in Section 11.8, where the decay test was proved only for diagonalizable matrices.

> **Theorem 15.10 (powers tend to zero)**
>
> For every square matrix $A$: $A^k \to 0$ as $k \to \infty$ if and only if every eigenvalue satisfies $|\lambda| < 1$.

**Proof.** *Only if.* If $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, then $A^k\mathbf{x} = \lambda^k\mathbf{x}$. If $A^k \to 0$ then $A^k\mathbf{x} \to \mathbf{0}$, so $|\lambda|^k\lVert\mathbf{x}\rVert \to 0$, which forces $|\lambda| < 1$.

*If.* Write $A = MJM^{-1}$ (Theorem 15.8). Every entry of $J^k$ is either 0 or of the form $\binom{k}{j}\lambda^{k-j}$ with $0 \leq j \leq n - 1$ and $\lambda$ an eigenvalue. For fixed $j$, $\binom{k}{j} \leq k^j$, a polynomial in $k$. If $\lambda = 0$, the entry is 0 as soon as $k > j$. If $0 < |\lambda| < 1$, the ratio of the bound $k^j|\lambda|^{k}$ at $k + 1$ to its value at $k$ is $(1 + 1/k)^j|\lambda|$, which tends to $|\lambda| < 1$; so from some point on each step multiplies the bound by at most $\rho = (1 + |\lambda|)/2 < 1$, and the bound tends to 0. A geometric decay beats any polynomial growth. So $J^k \to 0$, and then $A^k = MJ^kM^{-1} \to 0$ by the argument of Worked example 15.3. $\square$

The proof shows what the missing eigenvectors cost. With a block of size $k$, terms like $m^{k-1}\lambda^m$ appear, which can grow for a while before they decay. For $J_2(0.9)$ the corner entry $m(0.9)^{m-1}$ climbs to almost 3.9 before falling, as Section 11.8 computed. The eigenvalues decide the eventual fate; the Jordan blocks decide the transient on the way.

### Exponentials, and where te^{λt} comes from

The same device handles differential equations $d\mathbf{u}/dt = A\mathbf{u}$. Chapter 12 found that the solution is $\mathbf{u}(t) = e^{At}\mathbf{u}(0)$, and that without enough eigenvectors a factor $te^{\lambda t}$ appears. Jordan's theorem explains exactly which such factors appear. From the series $e^{At} = I + At + (At)^2/2! + \cdots$ and $A^m = MJ^mM^{-1}$, term by term,

$$
e^{At} = Me^{Jt}M^{-1} .
$$

For one block, $J_k(\lambda)t = \lambda tI + Nt$, and again the two parts commute, so $e^{J_k(\lambda)t} = e^{\lambda t}e^{Nt}$. (Chapter 12 warns that $e^{X+Y} = e^Xe^Y$ can fail; it holds when $XY = YX$, which is the case here.) The series for $e^{Nt}$ stops, because $N^k = 0$:

$$
e^{J_k(\lambda)t} = e^{\lambda t}\Big(I + Nt + \frac{N^2t^2}{2!} + \cdots + \frac{N^{k-1}t^{k-1}}{(k-1)!}\Big) .
$$

**A block of size $k$ produces the terms $e^{\lambda t}, te^{\lambda t}, \ldots, t^{k-1}e^{\lambda t}$, and nothing more.** A diagonalizable matrix (all blocks of size 1) produces pure exponentials; the critically damped oscillator of Chapter 12 has a block of size 2, hence its $te^{\lambda t}$.

> **Worked example 15.8: an exponential through the Jordan form**
>
> Solve $d\mathbf{u}/dt = A\mathbf{u}$, $\mathbf{u}(0) = (1, 0)$, for $A = \begin{bmatrix} 6 & 1\\ -1 & 4\end{bmatrix}$ of Worked example 15.5.
>
> *Through $J$.* There $M = \begin{bmatrix} 1 & 1\\ -1 & 0\end{bmatrix}$, $M^{-1} = \begin{bmatrix} 0 & -1\\ 1 & 1\end{bmatrix}$ and $J = J_2(5)$, so $e^{Jt} = e^{5t}\begin{bmatrix} 1 & t\\ 0 & 1\end{bmatrix}$. Then $Me^{Jt} = e^{5t}\begin{bmatrix} 1 & t + 1\\ -1 & -t\end{bmatrix}$ and
>
> $e^{At} = Me^{Jt}M^{-1} = e^{5t}\begin{bmatrix} 0 + (t + 1) & -1 + (t + 1)\\ 0 - t & 1 - t\end{bmatrix} = e^{5t}\begin{bmatrix} 1 + t & t\\ -t & 1 - t\end{bmatrix}$.
>
> *Cross-check without $M$.* $A = 5I + N$ with $N = \begin{bmatrix} 1 & 1\\ -1 & -1\end{bmatrix}$ and $N^2 = 0$, so $e^{At} = e^{5t}(I + Nt)$, the same matrix. At $t = 0$ it is $I$, as it must be.
>
> *The solution.* $\mathbf{u}(t) = e^{At}(1, 0) = e^{5t}(1 + t,\ -t)$. Check the equation: $\mathbf{u}' = 5e^{5t}(1 + t, -t) + e^{5t}(1, -1) = e^{5t}(6 + 5t,\ -1 - 5t)$, while $A\mathbf{u} = e^{5t}\big(6(1 + t) - t,\ -(1 + t) - 4t\big) = e^{5t}(6 + 5t,\ -1 - 5t)$. Equal. The $te^{5t}$ terms are the signature of the size-2 block; starting on the eigenvector line, $\mathbf{u}(0) = (1, -1)$, they disappear and $\mathbf{u}(t) = e^{5t}(1, -1)$.

### Why the Jordan form is fragile

Strang was taught the Jordan form as the climax of 18.06, and he explains in Lecture 28 why it no longer is. To find it, "you'd have to know exactly the eigenvalues" and "exactly the rank", and the slightest change in the numbers changes both. A small computation shows how severe this is.

Take the 2 by 2 block $J_2(5)$ and change the 0 in its corner to a tiny number $\varepsilon > 0$:

$$
J_\varepsilon = \begin{bmatrix} 5 & 1\\ \varepsilon & 5 \end{bmatrix}, \qquad \det(J_\varepsilon - \lambda I) = (5 - \lambda)^2 - \varepsilon, \qquad \lambda = 5 \pm\sqrt{\varepsilon} .
$$

For $\varepsilon = 10^{-10}$ the eigenvalues are $5 \pm 10^{-5}$: distinct, so $J_\varepsilon$ is diagonalizable, and its Jordan form jumps from $J_2(5)$ to $\operatorname{diag}(5 + 10^{-5},\ 5 - 10^{-5})$. A change of size $10^{-10}$ in the matrix produced a change of $10^{-5}$ in the eigenvalues, a hundred thousand times larger, and a complete change of Jordan structure. (Section 11.7 met the same example with eigenvalue 1.)

Larger blocks are worse. Put $\varepsilon$ in the bottom-left corner of the 4 by 4 block $J_4(0)$. Expanding $\det(\lambda I - X)$ for this matrix $X$ down its first column gives $\lambda\cdot\lambda^3$ from the diagonal entry and $-\varepsilon$ from the corner, so the eigenvalues solve

$$
\lambda^4 = \varepsilon, \qquad |\lambda| = \varepsilon^{1/4} .
$$

For $\varepsilon = 10^{-8}$ the four eigenvalues are $\pm 0.01$ and $\pm 0.01i$: a change of $10^{-8}$ in one entry moves every eigenvalue from 0 to a distance $10^{-2}$, a million times the change. In general a block of size $k$ turns a perturbation $\varepsilon$ into eigenvalue changes of size about $\varepsilon^{1/k}$. Figure f15-4 shows the four eigenvalues on their circle for two values of $\varepsilon$. Every computer stores numbers with rounding errors of about $10^{-16}$, so a computed matrix almost never has exactly repeated eigenvalues, and the Jordan form of what the computer holds is almost always diagonal, even when the exact matrix has large blocks.

<!-- visual:f15-4 -->

> **Limitation: the Jordan form is for algebra, not for computation**
>
> The Jordan form is the right tool for *understanding* matrices: it classifies them completely up to similarity and explains powers and exponentials. It is the wrong tool for *computing* with real data, because it depends discontinuously on the entries. Lecture 28 ends on this note: Strang is "not that crazy about the Jordan form", and the course instead looks ahead to the singular value decomposition (Chapter 16). *Beyond the course:* numerical software uses the Schur form $A = QTQ^{\mathsf H}$ ($Q$ unitary, $T$ upper triangular, with the eigenvalues on its diagonal), which every square matrix has and which can be computed stably; it is a similarity with a perfectly conditioned $M = Q$. Similarity is also the engine of the algorithm that finds it. Problem Set 10 (Section 6.6, problem 23) checks the key step of the shifted QR method: if $A_1 = Q_1R_1 - cI$, then the reversed product $A_2 = R_1Q_1 - cI$ equals $Q_1^{-1}A_1Q_1$, so it is similar to $A_1$. Repeating "factor, then multiply in reverse order" never changes the eigenvalues, while the matrices approach a triangular (for symmetric matrices, diagonal) form that displays them.

## 15.9 Where Lecture 28 begins: A^T A is positive definite

Lecture 28 opens with ten minutes on positive definite matrices before it turns to similarity, and Chapter 13 has already absorbed that material (Section 13.10, Theorem 13.7). For completeness, here is the lecture's central argument once more, since it is part of the same hour.

In least squares (Chapter 8) the matrix $A$ is rectangular, $m$ by $n$, and cannot be positive definite: it is not even square. The crucial combination is $A^{\mathsf T}A$, which is square ($n$ by $n$) and symmetric ($(A^{\mathsf T}A)^{\mathsf T} = A^{\mathsf T}A$). Is it positive definite? We don't know its eigenvalues or its pivots, so Strang tests the energy $\mathbf{x}^{\mathsf T}(A^{\mathsf T}A)\mathbf{x}$ and moves the parentheses:

$$
\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = (A\mathbf{x})^{\mathsf T}(A\mathbf{x}) = \lVert A\mathbf{x}\rVert^2 \geq 0 .
$$

A squared length is never negative. It is zero only when $A\mathbf{x} = \mathbf{0}$. So $A^{\mathsf T}A$ is always positive semidefinite, and it is positive definite exactly when $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$: when the columns of $A$ are independent, rank $n$. That is the same assumption that made $A^{\mathsf T}A$ invertible in least squares; now it gives more. Strang adds the numerical moral: with a positive definite matrix, elimination never needs row exchanges and never meets small or zero pivots.

> **Worked example 15.9: two rectangular matrices**
>
> For $A = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 1 & 0\end{bmatrix}$ (independent columns), $A^{\mathsf T}A = \begin{bmatrix} 1 + 0 + 1 & 2 + 0 + 0\\ 2 + 0 + 0 & 4 + 1 + 0\end{bmatrix} = \begin{bmatrix} 2 & 2\\ 2 & 5\end{bmatrix}$. Pivots 2 and $5 - 2 = 3$, both positive. Energy check at $\mathbf{x} = (1, -1)$: $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = 2 - 2 - 2 + 5 = 3$, and $A\mathbf{x} = (-1, -1, 1)$ has $\lVert A\mathbf{x}\rVert^2 = 3$. Equal, as the identity says.
>
> For the final-exam matrix $A = \begin{bmatrix} 1 & 2\\ 2 & 4\\ 3 & 6\end{bmatrix}$ (column 2 is twice column 1), $A^{\mathsf T}A = \begin{bmatrix} 14 & 28\\ 28 & 56\end{bmatrix}$ is singular ($14\cdot 56 - 28^2 = 0$). With $\mathbf{x} = (2, -1)$, $A\mathbf{x} = \mathbf{0}$ and the energy is 0: semidefinite but not definite.

How does this connect to similarity? Only through the eigenvalues: $A^{\mathsf T}A$, being symmetric, is always similar to a diagonal matrix by an orthogonal $Q$ (Chapter 13), and its eigenvalues will reappear in Chapter 16 as the squares of the singular values of $A$.

## 15.10 Exercises

1. **(Concept)** Decide whether each pair is similar, and give a reason: (a) $\begin{bmatrix} 2 & 0\\ 0 & 7\end{bmatrix}$ and $\begin{bmatrix} 7 & 0\\ 3 & 2\end{bmatrix}$; (b) $\begin{bmatrix} 2 & 1\\ 0 & 2\end{bmatrix}$ and $\begin{bmatrix} 2 & 0\\ 0 & 2\end{bmatrix}$; (c) $\begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}$ and $\begin{bmatrix} 4 & 3\\ 2 & 1\end{bmatrix}$; (d) $\begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ and $\begin{bmatrix} 0 & 0\\ 1 & 0\end{bmatrix}$; (e) $\begin{bmatrix} 3 & 1\\ -1 & 1\end{bmatrix}$ and $\begin{bmatrix} 2 & 1\\ 0 & 2\end{bmatrix}$.
2. **(Computation)** Let $A = \begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$ and $M = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$. Compute $B = M^{-1}AM$, check its trace and determinant against $A$'s, and find the eigenvectors of $B$ from those of $A$ using Theorem 15.2. Verify them directly.
3. **(Computation)** Show that $C = \begin{bmatrix} 3 & 0\\ 4 & -1\end{bmatrix}$ is similar to $A = \begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$ and find an $M$ with $M^{-1}AM = C$. Check your answer by verifying $AM = MC$.
4. **(Proof)** (Adapted from Problem Set 10.) Suppose $B = M^{-1}AM$. Prove that (a) $A^2$ is similar to $B^2$; (b) $A + cI$ is similar to $B + cI$ for every number $c$; (c) $A^{\mathsf T}$ is similar to $B^{\mathsf T}$; (d) if $A$ is invertible, then $B$ is invertible and $A^{-1}$ is similar to $B^{-1}$.
5. **(Concept)** (Adapted from Problem Set 10.) (a) Find two 2 by 2 matrices $A$ and $B$ that are not similar but whose squares are similar. (b) Show that $\begin{bmatrix} 2 & 0\\ 0 & 6\end{bmatrix}$ is similar to $\begin{bmatrix} 2 & 1\\ 0 & 6\end{bmatrix}$ by finding the connecting matrix. (c) Explain why $\begin{bmatrix} 6 & 0\\ 0 & 6\end{bmatrix}$ is not similar to $\begin{bmatrix} 6 & 1\\ 0 & 6\end{bmatrix}$. (d) If we exchange rows 1 and 2 of a 3 by 3 matrix $A$ and then exchange columns 1 and 2, show that the result is similar to $A$, and identify $M$.
6. **(Computation)** Find the Jordan form $J$ of $E = \begin{bmatrix} 1 & 4\\ -1 & 5\end{bmatrix}$ and a matrix $M$ with $M^{-1}EM = J$, following Theorem 15.6.
7. **(Proof)** (a) Show that a matrix similar to a symmetric matrix need not be symmetric, using $A = \begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$ and $M$ from Exercise 2. (b) Prove that if $A$ is symmetric and $M$ is orthogonal, then $M^{-1}AM$ is symmetric. (c) Using Chapter 13, explain why the Jordan form of every real symmetric matrix is diagonal.
8. **(Proof and computation)** (Adapted from the Final Exam, problem 8(b, c).) Fix $S = \begin{bmatrix} 1 & 1 & 0\\ 0 & 1 & 1\\ 0 & 0 & 1\end{bmatrix}$. (a) Show that the 3 by 3 matrices $A$ for which $S^{-1}AS$ is diagonal form a subspace. (b) Compute the basis matrices $SD_iS^{-1}$, $i = 1, 2, 3$. (c) Find the matrix in this subspace with eigenvalues 1, 2, 3 (in the order of the columns of $S$). (d) Show that the set of *all* diagonalizable 3 by 3 matrices is not a subspace.
9. **(Computation)** All three matrices below have the single eigenvalue 0. Use ranks of powers (Theorem 15.9) to find their Jordan forms: $X = \begin{bmatrix} 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\end{bmatrix}$, $Y = \begin{bmatrix} 0 & 1 & 1 & 1\\ 0 & 0 & 1 & 1\\ 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}$, $Z = \begin{bmatrix} 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\\ 0 & 0 & 0 & 0\end{bmatrix}$.
10. **(Proof)** (Adapted from Problem Set 10.) For the matrices $J$ and $K$ of Section 15.6, let $M = (m_{ij})$ be any 4 by 4 matrix. Compute $JM$ and $MK$, show that $JM = MK$ forces the first column of $M$ to be zero, and conclude once more that $J$ and $K$ are not similar.
11. **(Proof)** (Adapted from Problem Set 10.) Every square matrix is similar to its transpose. (a) Let $R$ be the $k$ by $k$ "reversal" permutation with 1s on the anti-diagonal. Show $R^{-1} = R$ and $RJ_k(\lambda)R = J_k(\lambda)^{\mathsf T}$; check it for $k = 3$. (b) Extend to any Jordan matrix. (c) Use $A = MJM^{-1}$ to show that $A^{\mathsf T}$ is similar to $A$.
12. **(Proof)** (Adapted from Problem Set 10.) (a) Prove that if every eigenvalue of the $n$ by $n$ matrix $A$ is 0, then $A^n = 0$. (b) Check it for $A = \begin{bmatrix} 2 & -4\\ 1 & -2\end{bmatrix}$. (c) Show that the conclusion fails if we only know $\det A = 0$.
13. **(Computation)** Find the Jordan form of $A = \begin{bmatrix} 3 & 1 & -1\\ 0 & 2 & 0\\ 1 & 1 & 1\end{bmatrix}$ and a matrix $M$ with $M^{-1}AM = J$.
14. **(Concept)** True or false? Give a reason or a counterexample. (a) Two matrices with the same eigenvalues are similar. (b) Similar matrices have the same eigenvectors. (c) A matrix similar to a diagonalizable matrix is diagonalizable. (d) Two $n$ by $n$ matrices with the same characteristic polynomial and, for each eigenvalue, the same number of independent eigenvectors, are similar (consider $n \leq 3$ and $n = 4$ separately). (e) (Adapted from Problem Set 10.) If $A$ is similar to $A^{-1}$, every eigenvalue of $A$ is $1$ or $-1$. (f) If $A$ is invertible, then $AB$ and $BA$ are similar.
15. **(Application)** A sequence obeys $x_{k+2} = 6x_{k+1} - 9x_k$ with $x_0 = 1$, $x_1 = 6$. (a) Write it as $\mathbf{u}_{k+1} = A\mathbf{u}_k$ with $\mathbf{u}_k = (x_{k+1}, x_k)$. (b) Show that $A$ has a repeated eigenvalue and is not diagonalizable. (c) Use $A = 3I + N$ and the binomial formula of Section 15.8 to find $x_k$ in closed form. (d) What is the Jordan form of $A$?
16. **(Application)** Solve $d\mathbf{u}/dt = E\mathbf{u}$ for the matrix $E$ of Exercise 6. (a) Compute $e^{Et}$. (b) Find $\mathbf{u}(t)$ for $\mathbf{u}(0) = (1, 0)$. (c) For which initial vectors does the solution contain no $te^{3t}$ term, so that $\mathbf{u}(t)$ stays on a line through the origin? (d) Does $\mathbf{u}(t)$ approach zero?
17. **(Computation and proof)** (Adapted from Lecture 28 and the Final Exam, problem 6(c).) (a) For $A = \begin{bmatrix} 1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}$, compute $A^{\mathsf T}A$ and confirm that it is positive definite in two ways. (b) Prove that if $A$ is $m$ by $n$ with $m > n$, then $AA^{\mathsf T}$ cannot be positive definite. (c) Find a nonzero $\mathbf{y}$ with $\mathbf{y}^{\mathsf T}AA^{\mathsf T}\mathbf{y} = 0$ for the matrix in (a).
18. **(Concept and computation)** Let $J_\varepsilon = \begin{bmatrix} 2 & 1\\ \varepsilon & 2\end{bmatrix}$. (a) Find its eigenvalues and eigenvectors for $\varepsilon > 0$ and state its Jordan form. (b) Do the same for $\varepsilon = 0$ and for $\varepsilon < 0$. (c) For $\varepsilon = 10^{-6}$, compute the angle between the two eigenvectors and explain why an eigenvector matrix $S$ is a poor choice for computing with $J_\varepsilon$.

### Solutions

> **Solution 15.1**
>
> (a) Similar. The second matrix is triangular, so its eigenvalues are its diagonal entries 7 and 2, the same as those of $\operatorname{diag}(2, 7)$ and distinct. Theorem 15.4 applies.
>
> (b) Not similar. By Theorem 15.5, the only matrix similar to $2I$ is $2I$ itself.
>
> (c) Similar. Both have trace $5$ and determinant $4 - 6 = -2$, so both have characteristic polynomial $\lambda^2 - 5\lambda - 2$, whose discriminant $25 + 8 = 33$ is not zero: the eigenvalues $(5 \pm \sqrt{33})/2$ are distinct. Explicitly, with the exchange matrix $R = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ (which is its own inverse), $R\begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}R$ reverses the order of the rows and of the columns and gives $\begin{bmatrix} 4 & 3\\ 2 & 1\end{bmatrix}$.
>
> (d) Similar. Both are nonzero with eigenvalue 0 twice, so by Theorem 15.6 both are similar to $J_2(0)$, hence to each other. Explicitly $R\begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}R = \begin{bmatrix} 0 & 0\\ 1 & 0\end{bmatrix}$.
>
> (e) Similar. The first matrix has trace 4 and determinant $3 + 1 = 4$, so $\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2$: eigenvalue 2 twice, and the matrix is not $2I$. By Theorem 15.6 it is similar to $J_2(2)$, which is the second matrix.

> **Solution 15.2**
>
> $\det M = 2 - 1 = 1$, so $M^{-1} = \begin{bmatrix} 2 & -1\\ -1 & 1\end{bmatrix}$. Then $AM = \begin{bmatrix} 1 + 2 & 1 + 4\\ 2 + 1 & 2 + 2\end{bmatrix} = \begin{bmatrix} 3 & 5\\ 3 & 4\end{bmatrix}$ and
>
> $B = M^{-1}AM = \begin{bmatrix} 6 - 3 & 10 - 4\\ -3 + 3 & -5 + 4\end{bmatrix} = \begin{bmatrix} 3 & 6\\ 0 & -1\end{bmatrix}$.
>
> Trace: $A$ has $1 + 1 = 2$ and $B$ has $3 - 1 = 2$. Determinant: $A$ has $1 - 4 = -3$ and $B$ has $-3 - 0 = -3$. The eigenvalues are $3$ and $-1$ for both ($B$ is triangular).
>
> Eigenvectors of $A$: $(1, 1)$ for $\lambda = 3$ (since $A(1, 1) = (3, 3)$) and $(1, -1)$ for $\lambda = -1$ (since $A(1, -1) = (-1, 1)$). By Theorem 15.2 the eigenvectors of $B$ are $M^{-1}(1, 1) = (2 - 1, -1 + 1) = (1, 0)$ and $M^{-1}(1, -1) = (2 + 1, -1 - 1) = (3, -2)$. Check: $B(1, 0) = (3, 0) = 3(1, 0)$, and $B(3, -2) = (9 - 12, 2) = (-3, 2) = -1\cdot(3, -2)$.

> **Solution 15.3**
>
> $C$ is triangular with eigenvalues 3 and $-1$, the same distinct eigenvalues as $A$ (Solution 15.2), so they are similar by Theorem 15.4.
>
> Eigenvectors of $C$: $C - 3I = \begin{bmatrix} 0 & 0\\ 4 & -4\end{bmatrix}$ gives $(1, 1)$; $C + I = \begin{bmatrix} 4 & 0\\ 4 & 0\end{bmatrix}$ gives $(0, 1)$. So $S_C = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}$, $S_C^{-1} = \begin{bmatrix} 1 & 0\\ -1 & 1\end{bmatrix}$, and with $S_A = \begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ (same eigenvalue order 3, $-1$):
>
> $M = S_AS_C^{-1} = \begin{bmatrix} 1 - 1 & 1\\ 1 + 1 & -1\end{bmatrix} = \begin{bmatrix} 0 & 1\\ 2 & -1\end{bmatrix}$, $\det M = -2 \neq 0$.
>
> Check: $AM = \begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}\begin{bmatrix} 0 & 1\\ 2 & -1\end{bmatrix} = \begin{bmatrix} 4 & -1\\ 2 & 1\end{bmatrix}$ and $MC = \begin{bmatrix} 0 & 1\\ 2 & -1\end{bmatrix}\begin{bmatrix} 3 & 0\\ 4 & -1\end{bmatrix} = \begin{bmatrix} 4 & -1\\ 6 - 4 & 1\end{bmatrix} = \begin{bmatrix} 4 & -1\\ 2 & 1\end{bmatrix}$. Equal, so $M^{-1}AM = C$.

> **Solution 15.4**
>
> (a) $B^2 = M^{-1}AMM^{-1}AM = M^{-1}A^2M$, so $A^2$ and $B^2$ are similar with the same $M$.
>
> (b) $M^{-1}(A + cI)M = M^{-1}AM + cM^{-1}M = B + cI$.
>
> (c) Transpose $B = M^{-1}AM$, reversing the order: $B^{\mathsf T} = M^{\mathsf T}A^{\mathsf T}(M^{-1})^{\mathsf T}$. Put $N = (M^{-1})^{\mathsf T}$. It is invertible with $N^{-1} = M^{\mathsf T}$, because $M^{\mathsf T}(M^{-1})^{\mathsf T} = (M^{-1}M)^{\mathsf T} = I$. So $B^{\mathsf T} = N^{-1}A^{\mathsf T}N$.
>
> (d) $\det B = \det A \neq 0$, so $B$ is invertible, and $B^{-1} = (M^{-1}AM)^{-1} = M^{-1}A^{-1}(M^{-1})^{-1} = M^{-1}A^{-1}M$, using the reverse-order rule for inverses. So $A^{-1}$ and $B^{-1}$ are similar with the same $M$.

> **Solution 15.5**
>
> (a) Take $A = 0$ (the 2 by 2 zero matrix) and $B = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$. Then $A^2 = 0$ and $B^2 = 0$, equal and certainly similar. But $A$ and $B$ are not similar: by Theorem 15.5 with $c = 0$, only the zero matrix is similar to the zero matrix.
>
> (b) Let $T = \begin{bmatrix} 2 & 1\\ 0 & 6\end{bmatrix}$ and $D = \operatorname{diag}(2, 6)$. The eigenvectors of $T$ are $(1, 0)$ for 2 and, from $T - 6I = \begin{bmatrix} -4 & 1\\ 0 & 0\end{bmatrix}$, $(1, 4)$ for 6. With $S = \begin{bmatrix} 1 & 1\\ 0 & 4\end{bmatrix}$, $TS = \begin{bmatrix} 2 & 6\\ 0 & 24\end{bmatrix} = SD$, so $S^{-1}TS = D$, and equivalently $T = M^{-1}DM$ with $M = S^{-1} = \begin{bmatrix} 1 & -\tfrac14\\ 0 & \tfrac14\end{bmatrix}$.
>
> (c) $6I$ is similar only to itself (Theorem 15.5). In terms of eigenvectors: $6I$ has a whole plane of eigenvectors for $\lambda = 6$, while $\begin{bmatrix} 6 & 1\\ 0 & 6\end{bmatrix} - 6I$ has rank 1, leaving only a line; Theorem 15.3(d) says this count would be equal for similar matrices.
>
> (d) Let $P$ be the permutation matrix that exchanges rows 1 and 2: $P = \begin{bmatrix} 0 & 1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1\end{bmatrix}$. Then $PA$ exchanges rows 1 and 2 of $A$, and multiplying on the right by the same $P$ exchanges columns 1 and 2. Since exchanging twice restores everything, $P^2 = I$ and $P^{-1} = P$. So the result is $PAP = P^{-1}AP$: similar to $A$ with $M = P$, and therefore with the same eigenvalues.

> **Solution 15.6**
>
> Trace $1 + 5 = 6$, determinant $5 + 4 = 9$: $\lambda^2 - 6\lambda + 9 = (\lambda - 3)^2$. The eigenvalue 3 is repeated and $E \neq 3I$, so $J = J_2(3) = \begin{bmatrix} 3 & 1\\ 0 & 3\end{bmatrix}$.
>
> $N = E - 3I = \begin{bmatrix} -2 & 4\\ -1 & 2\end{bmatrix}$, and indeed $N^2 = \begin{bmatrix} 4 - 4 & -8 + 8\\ 2 - 2 & -4 + 4\end{bmatrix} = 0$. Take $\mathbf{v} = (1, 0)$: $N\mathbf{v} = (-2, -1)$. So $M = \begin{bmatrix} -2 & 1\\ -1 & 0\end{bmatrix}$ with $\det M = 0 + 1 = 1$ and $M^{-1} = \begin{bmatrix} 0 & -1\\ 1 & -2\end{bmatrix}$.
>
> Check $EM = MJ$: $EM = \begin{bmatrix} -2 - 4 & 1\\ 2 - 5 & -1\end{bmatrix} = \begin{bmatrix} -6 & 1\\ -3 & -1\end{bmatrix}$ and $MJ = \begin{bmatrix} -6 & -2 + 3\\ -3 & -1\end{bmatrix} = \begin{bmatrix} -6 & 1\\ -3 & -1\end{bmatrix}$. Equal.

> **Solution 15.7**
>
> (a) From Solution 15.2, $M^{-1}AM = \begin{bmatrix} 3 & 6\\ 0 & -1\end{bmatrix}$, which is not symmetric, although $A$ is.
>
> (b) If $M$ is orthogonal, $M^{-1} = M^{\mathsf T}$, so $M^{-1}AM = M^{\mathsf T}AM$ and $(M^{\mathsf T}AM)^{\mathsf T} = M^{\mathsf T}A^{\mathsf T}(M^{\mathsf T})^{\mathsf T} = M^{\mathsf T}AM$, using $A^{\mathsf T} = A$.
>
> (c) By the spectral theorem (Chapter 13), a real symmetric $A$ factors as $A = Q\Lambda Q^{\mathsf T} = Q\Lambda Q^{-1}$. So $A$ is similar to the diagonal $\Lambda$, which is a Jordan matrix with all blocks of size 1. By the uniqueness in Theorem 15.8, that is its Jordan form: symmetric matrices never have blocks of size 2 or more.

> **Solution 15.8**
>
> (a) The zero matrix belongs to the set, since $S^{-1}0S = 0$ is diagonal. If $S^{-1}A_1S = \Lambda_1$ and $S^{-1}A_2S = \Lambda_2$ are diagonal, then $S^{-1}(cA_1 + dA_2)S = c\Lambda_1 + d\Lambda_2$ is diagonal. So the set is closed under linear combinations: a subspace.
>
> (b) $\det S = 1$ and $S^{-1} = \begin{bmatrix} 1 & -1 & 1\\ 0 & 1 & -1\\ 0 & 0 & 1\end{bmatrix}$ (check: $SS^{-1} = I$). $SD_iS^{-1}$ is column $i$ of $S$ times row $i$ of $S^{-1}$:
>
> $SD_1S^{-1} = \begin{bmatrix} 1\\ 0\\ 0\end{bmatrix}\begin{bmatrix} 1 & -1 & 1\end{bmatrix} = \begin{bmatrix} 1 & -1 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$, $SD_2S^{-1} = \begin{bmatrix} 1\\ 1\\ 0\end{bmatrix}\begin{bmatrix} 0 & 1 & -1\end{bmatrix} = \begin{bmatrix} 0 & 1 & -1\\ 0 & 1 & -1\\ 0 & 0 & 0\end{bmatrix}$, $SD_3S^{-1} = \begin{bmatrix} 0\\ 1\\ 1\end{bmatrix}\begin{bmatrix} 0 & 0 & 1\end{bmatrix} = \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 1\\ 0 & 0 & 1\end{bmatrix}$.
>
> They are independent and span the subspace (Section 15.4), so the subspace has dimension 3.
>
> (c) $A = 1\cdot SD_1S^{-1} + 2\cdot SD_2S^{-1} + 3\cdot SD_3S^{-1} = \begin{bmatrix} 1 & 1 & -1\\ 0 & 2 & 1\\ 0 & 0 & 3\end{bmatrix}$. Check $AS = S\operatorname{diag}(1, 2, 3)$ column by column: $A(1, 0, 0) = (1, 0, 0)$, $A(1, 1, 0) = (2, 2, 0)$, $A(0, 1, 1) = (0, 3, 3)$.
>
> (d) $Y_1 = \begin{bmatrix} 1 & 1 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$ is diagonalizable: its eigenvalue 1 has the eigenvector $(1, 0, 0)$, and its eigenvalue 0 (algebraic multiplicity 2) has the two independent eigenvectors $(1, -1, 0)$ and $(0, 0, 1)$. $Y_2 = \operatorname{diag}(-1, 0, 0)$ is diagonal. But $Y_1 + Y_2 = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$ has the single eigenvalue 0 and rank 1, so only two independent eigenvectors: not diagonalizable. The set is not closed under addition.

> **Solution 15.9**
>
> $X$: its columns give $X\mathbf{e}_3 = \mathbf{e}_1$, $X\mathbf{e}_4 = \mathbf{e}_2$ and $X\mathbf{e}_1 = X\mathbf{e}_2 = \mathbf{0}$. So $X^2\mathbf{e}_3 = X\mathbf{e}_1 = \mathbf{0}$ and $X^2\mathbf{e}_4 = \mathbf{0}$: $X^2 = 0$. Ranks $r_0, r_1, r_2 = 4, 2, 0$; blocks of size at least 1: $4 - 2 = 2$; at least 2: $2 - 0 = 2$; at least 3: 0. Two blocks of size 2: $X$ is similar to $\operatorname{diag}(J_2(0), J_2(0))$, the matrix $J$ of Section 15.6, even though its 1s sit two places above the diagonal. The chains are $\mathbf{e}_3 \to \mathbf{e}_1 \to \mathbf{0}$ and $\mathbf{e}_4 \to \mathbf{e}_2 \to \mathbf{0}$.
>
> $Y$: rows 1, 2, 3 are independent (their first nonzero entries are in columns 2, 3, 4), so $r_1 = 3$ and there is $4 - 3 = 1$ block. Its size must be 4: $Y$ is similar to $J_4(0)$. (Consistently, $Y^3$ has the single nonzero entry $y_{12}y_{23}y_{34} = 1$ in position $(1, 4)$, so $r_2 = 2$, $r_3 = 1$, $r_4 = 0$.)
>
> $Z$: rank 1, so $4 - 1 = 3$ blocks. $Z\mathbf{e}_4 = \mathbf{e}_1$ and $Z\mathbf{e}_1 = \mathbf{0}$, so $Z^2 = 0$, $r_2 = 0$, and the number of blocks of size at least 2 is $r_1 - r_2 = 1$. Sizes $2, 1, 1$: $Z$ is similar to $\operatorname{diag}(J_2(0), J_1(0), J_1(0))$.

> **Solution 15.10**
>
> Row $i$ of $JM$ is row $i$ of $J$ times $M$. Row 1 of $J$ is $\mathbf{e}_2^{\mathsf T}$, row 3 is $\mathbf{e}_4^{\mathsf T}$, rows 2 and 4 are zero. So $JM$ has rows: (row 2 of $M$), $\mathbf{0}$, (row 4 of $M$), $\mathbf{0}$. Column $j$ of $MK$ is $M$ times column $j$ of $K$, which is $\mathbf{0}, \mathbf{e}_1, \mathbf{e}_2, \mathbf{0}$. So
>
> $JM = \begin{bmatrix} m_{21} & m_{22} & m_{23} & m_{24}\\ 0 & 0 & 0 & 0\\ m_{41} & m_{42} & m_{43} & m_{44}\\ 0 & 0 & 0 & 0\end{bmatrix}$, $MK = \begin{bmatrix} 0 & m_{11} & m_{12} & 0\\ 0 & m_{21} & m_{22} & 0\\ 0 & m_{31} & m_{32} & 0\\ 0 & m_{41} & m_{42} & 0\end{bmatrix}$.
>
> Compare entries. Row 2: $m_{21} = m_{22} = 0$. Row 4: $m_{41} = m_{42} = 0$. Row 1, column 2: $m_{22} = m_{11}$, so $m_{11} = 0$. Row 3, column 2: $m_{42} = m_{31}$, so $m_{31} = 0$. Hence the first column $(m_{11}, m_{21}, m_{31}, m_{41})$ of $M$ is zero, and $M$ is singular. If $J$ and $K$ were similar, $K = M^{-1}JM$ for an invertible $M$ would give $MK = JM$, which we have just shown forces $M$ to be singular. Contradiction: $J$ and $K$ are not similar.

> **Solution 15.11**
>
> (a) $R\mathbf{e}_j = \mathbf{e}_{k+1-j}$, so applying $R$ twice returns every basis vector: $R^2 = I$, $R^{-1} = R$. For any $X$, the entry $(i, j)$ of $RXR$ is $x_{k+1-i,\,k+1-j}$ (rows and columns both reversed). For $X = J_k(\lambda)$: the diagonal ($i = j$) stays $\lambda$; a 1 sits in position $(p, p+1)$, which moves to $(i, j)$ with $k + 1 - i = p$ and $k + 1 - j = p + 1$, so $i = j + 1$: just below the diagonal. That is $J_k(\lambda)^{\mathsf T}$. For $k = 3$: $R = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0\end{bmatrix}$ and $RJ_3(\lambda)R = \begin{bmatrix} \lambda & 0 & 0\\ 1 & \lambda & 0\\ 0 & 1 & \lambda\end{bmatrix}$.
>
> (b) For $J = \operatorname{diag}(J_1, \ldots, J_d)$, let $R_0 = \operatorname{diag}(R_1, \ldots, R_d)$ with $R_i$ the reversal of the size of $J_i$. Block multiplication gives $R_0^{-1}JR_0 = \operatorname{diag}(R_1J_1R_1, \ldots, R_dJ_dR_d) = \operatorname{diag}(J_1^{\mathsf T}, \ldots, J_d^{\mathsf T}) = J^{\mathsf T}$.
>
> (c) If $A = MJM^{-1}$, then $A^{\mathsf T} = (M^{-1})^{\mathsf T}J^{\mathsf T}M^{\mathsf T} = (M^{\mathsf T})^{-1}J^{\mathsf T}(M^{\mathsf T})$, so $A^{\mathsf T}$ is similar to $J^{\mathsf T}$, which is similar to $J$ by (b), which is similar to $A$. By Theorem 15.1(c), $A^{\mathsf T}$ is similar to $A$.

> **Solution 15.12**
>
> (a) By Theorem 15.8, $A = MJM^{-1}$ where every block is $J_{k_i}(0)$ with $k_i \leq n$. By Theorem 15.7(c), $J_{k_i}(0)^{k_i} = 0$, hence $J_{k_i}(0)^n = 0$. So $J^n = \operatorname{diag}(J_1^n, \ldots, J_d^n) = 0$ and $A^n = MJ^nM^{-1} = 0$. (Problem Set 10 also notes a second route through the Cayley–Hamilton theorem: the characteristic polynomial is $\lambda^n$ up to sign.)
>
> (b) Trace $2 - 2 = 0$ and determinant $-4 + 4 = 0$, so both eigenvalues are 0, and $A^2 = \begin{bmatrix} 4 - 4 & -8 + 8\\ 2 - 2 & -4 + 4\end{bmatrix} = 0$.
>
> (c) $A = \operatorname{diag}(1, 0)$ has $\det A = 0$ but $A^k = A \neq 0$ for every $k$: one zero eigenvalue is not enough, all must be zero.

> **Solution 15.13**
>
> Expand $\det(A - \lambda I)$ along row 2, whose only nonzero entry is $2 - \lambda$ in position $(2, 2)$:
>
> $\det(A - \lambda I) = (2 - \lambda)\det\begin{bmatrix} 3 - \lambda & -1\\ 1 & 1 - \lambda\end{bmatrix} = (2 - \lambda)\big[(3 - \lambda)(1 - \lambda) + 1\big] = (2 - \lambda)(\lambda^2 - 4\lambda + 4) = (2 - \lambda)^3$.
>
> So $\lambda = 2$ three times. $A - 2I = \begin{bmatrix} 1 & 1 & -1\\ 0 & 0 & 0\\ 1 & 1 & -1\end{bmatrix}$ has rank 1: two independent eigenvectors, hence two blocks with sizes adding to 3, namely 2 and 1. Also $(A - 2I)^2 = 0$: rows 1 and 3 of $A - 2I$ are both $(1, 1, -1)$ and row 2 is zero, and $(1, 1, -1)$ times the three columns $(1, 0, 1)$, $(1, 0, 1)$, $(-1, 0, -1)$ gives $1 + 0 - 1 = 0$, $1 + 0 - 1 = 0$ and $-1 + 0 + 1 = 0$. So $r_0, r_1, r_2 = 3, 1, 0$, and by Theorem 15.9 the number of blocks of size at least 2 is $r_1 - r_2 = 1$: a largest block of size 2, as claimed.
>
> $J = \begin{bmatrix} 2 & 1 & 0\\ 0 & 2 & 0\\ 0 & 0 & 2\end{bmatrix}$.
>
> Chain: $\mathbf{v} = \mathbf{e}_1$ has $(A - 2I)\mathbf{e}_1 = (1, 0, 1) \neq \mathbf{0}$, so $\mathbf{x}_1 = (1, 0, 1)$ and $\mathbf{x}_2 = (1, 0, 0)$. For the 1 by 1 block we need an eigenvector independent of $\mathbf{x}_1$: the eigenvectors solve $x + y - z = 0$, with basis $(1, -1, 0)$ and $(1, 0, 1)$; take $\mathbf{x}_3 = (1, -1, 0)$.
>
> $M = \begin{bmatrix} 1 & 1 & 1\\ 0 & 0 & -1\\ 1 & 0 & 0\end{bmatrix}$, $\det M = -1$. Check: $A\mathbf{x}_1 = (2, 0, 2) = 2\mathbf{x}_1$; $A\mathbf{x}_2 = (3, 0, 1) = 2\mathbf{x}_2 + \mathbf{x}_1$; $A\mathbf{x}_3 = (2, -2, 0) = 2\mathbf{x}_3$. These are the columns of $MJ$, so $M^{-1}AM = J$.

> **Solution 15.14**
>
> (a) False: $5I$ and $J_2(5)$ (Section 15.5).
>
> (b) False: Worked example 15.2, where $A$ has eigenvector $(1, 1)$ and $B$ has $(-1, 1)$ for the same eigenvalue 5. The eigenvectors are multiplied by $M^{-1}$.
>
> (c) True: if $A = S\Lambda S^{-1}$ and $B = M^{-1}AM$, then $B = (M^{-1}S)\Lambda(M^{-1}S)^{-1}$.
>
> (d) True for $n \leq 3$, false for $n = 4$. By Theorem 15.8(b), the blocks for an eigenvalue $\lambda$ are a list of $\operatorname{GM}(\lambda)$ positive sizes adding up to $\operatorname{AM}(\lambda)$. When $\operatorname{AM}(\lambda) \leq 3$ the list is forced: for $\operatorname{AM} = 3$, one part gives (3), two parts give (2, 1), three parts give (1, 1, 1); for $\operatorname{AM} = 2$ or 1 it is even simpler. So for $n \leq 3$ the eigenvalues and eigenvector counts fix $J$, and the matrices are similar. For $n = 4$, $\operatorname{AM} = 4$ split into two parts can be (3, 1) or (2, 2): the matrices $K$ and $J$ of Section 15.6. So 4 is the smallest size where counting fails.
>
> (e) False: $A = \operatorname{diag}(2, \tfrac12)$ has $A^{-1} = \operatorname{diag}(\tfrac12, 2)$, which is similar to $A$ (same distinct eigenvalues; explicitly $RAR = A^{-1}$ with the exchange $R$). Its eigenvalues are 2 and $\tfrac12$.
>
> (f) True: $A^{-1}(AB)A = BA$.

> **Solution 15.15**
>
> (a) $\mathbf{u}_{k+1} = (x_{k+2}, x_{k+1}) = (6x_{k+1} - 9x_k,\ x_{k+1})$, so $A = \begin{bmatrix} 6 & -9\\ 1 & 0\end{bmatrix}$ and $\mathbf{u}_0 = (x_1, x_0) = (6, 1)$.
>
> (b) Trace 6, determinant $0 + 9 = 9$, so $\lambda^2 - 6\lambda + 9 = (\lambda - 3)^2$. Since $A \neq 3I$, Section 15.5 shows $A$ is not diagonalizable.
>
> (c) $N = A - 3I = \begin{bmatrix} 3 & -9\\ 1 & -3\end{bmatrix}$ has $N^2 = \begin{bmatrix} 9 - 9 & -27 + 27\\ 3 - 3 & -9 + 9\end{bmatrix} = 0$. Since $3I$ and $N$ commute, the binomial formula stops after two terms: $A^k = 3^kI + k3^{k-1}N$. With $N\mathbf{u}_0 = (18 - 9, 6 - 3) = (9, 3)$,
>
> $\mathbf{u}_k = A^k\mathbf{u}_0 = 3^k(6, 1) + k3^{k-1}(9, 3)$, and the second component is $x_k = 3^k + k\cdot 3^{k-1}\cdot 3 = (1 + k)3^k$.
>
> Check: $x_0 = 1$, $x_1 = 6$, $x_2 = 6\cdot 6 - 9\cdot 1 = 27 = 3\cdot 9$, $x_3 = 6\cdot 27 - 9\cdot 6 = 108 = 4\cdot 27$. The factor $k$ in front of $3^k$ is the discrete signature of a size-2 block, just as $te^{\lambda t}$ is the continuous one.
>
> (d) $J = J_2(3)$; by Theorem 15.6 with $\mathbf{v} = \mathbf{e}_1$, $M = \begin{bmatrix} 3 & 1\\ 1 & 0\end{bmatrix}$.

> **Solution 15.16**
>
> (a) $E = 3I + N$ with $N = \begin{bmatrix} -2 & 4\\ -1 & 2\end{bmatrix}$ and $N^2 = 0$ (Solution 15.6), so $e^{Et} = e^{3t}(I + Nt) = e^{3t}\begin{bmatrix} 1 - 2t & 4t\\ -t & 1 + 2t\end{bmatrix}$.
>
> (b) $\mathbf{u}(t) = e^{Et}(1, 0) = e^{3t}(1 - 2t,\ -t)$. Check: $\mathbf{u}' = 3e^{3t}(1 - 2t, -t) + e^{3t}(-2, -1) = e^{3t}(1 - 6t,\ -1 - 3t)$, and $E\mathbf{u} = e^{3t}\big((1 - 2t) - 4t,\ -(1 - 2t) - 5t\big) = e^{3t}(1 - 6t,\ -1 - 3t)$.
>
> (c) $\mathbf{u}(t) = e^{3t}\mathbf{u}(0) + te^{3t}N\mathbf{u}(0)$. The $t$ term vanishes exactly when $N\mathbf{u}(0) = \mathbf{0}$, that is, when $\mathbf{u}(0)$ is a multiple of the eigenvector $(2, 1)$ (since $N(2, 1) = (-4 + 4, -2 + 2) = \mathbf{0}$). Then $\mathbf{u}(t) = e^{3t}\mathbf{u}(0)$ stays on the line through $(2, 1)$. (Compare the Final Exam, problem 4(c), where the straight-line solutions start on eigenvectors.)
>
> (d) No. By (c), $\mathbf{u}(t) = e^{3t}\big(\mathbf{u}(0) + tN\mathbf{u}(0)\big)$. If $N\mathbf{u}(0) = \mathbf{0}$ this is $e^{3t}\mathbf{u}(0)$, which grows. Otherwise the bracket is a vector whose length is at least $|t|\,\lVert N\mathbf{u}(0)\rVert - \lVert\mathbf{u}(0)\rVert$, which also grows. Either way $\lVert\mathbf{u}(t)\rVert \to \infty$ for every $\mathbf{u}(0) \neq \mathbf{0}$: the eigenvalue $3 > 0$ makes the system unstable.

> **Solution 15.17**
>
> (a) $A^{\mathsf T}A = \begin{bmatrix} 1 + 1 + 1 & 1 + 2 + 3\\ 1 + 2 + 3 & 1 + 4 + 9\end{bmatrix} = \begin{bmatrix} 3 & 6\\ 6 & 14\end{bmatrix}$. Determinant test: $3 > 0$ and $42 - 36 = 6 > 0$. Pivot test: pivots 3 and $14 - 12 = 2$. Energy view: $\mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = \lVert A\mathbf{x}\rVert^2 > 0$ for $\mathbf{x} \neq \mathbf{0}$ because the columns $(1, 1, 1)$ and $(1, 2, 3)$ are independent. (Eigenvalues $(17 \pm \sqrt{265})/2 \approx 16.64$ and $0.36$, both positive.)
>
> (b) Every column of $AA^{\mathsf T}$ is $A$ times a column of $A^{\mathsf T}$, so it lies in the column space of $A$, whose dimension is at most $n$. Hence $\operatorname{rank}(AA^{\mathsf T}) \leq n < m$, and the $m$ by $m$ matrix $AA^{\mathsf T}$ is singular. A singular matrix has a nonzero $\mathbf{y}$ with $AA^{\mathsf T}\mathbf{y} = \mathbf{0}$, so $\mathbf{y}^{\mathsf T}AA^{\mathsf T}\mathbf{y} = 0$: not positive definite.
>
> (c) We need $\lVert A^{\mathsf T}\mathbf{y}\rVert^2 = 0$, that is, $A^{\mathsf T}\mathbf{y} = \mathbf{0}$: $y_1 + y_2 + y_3 = 0$ and $y_1 + 2y_2 + 3y_3 = 0$. Subtracting, $y_2 + 2y_3 = 0$; take $y_3 = 1$, $y_2 = -2$, $y_1 = 1$: $\mathbf{y} = (1, -2, 1)$.

> **Solution 15.18**
>
> (a) $\det(J_\varepsilon - \lambda I) = (2 - \lambda)^2 - \varepsilon$. For $\varepsilon > 0$, $\lambda = 2 \pm\sqrt{\varepsilon}$. For $\lambda = 2 + \sqrt\varepsilon$: $J_\varepsilon - \lambda I = \begin{bmatrix} -\sqrt\varepsilon & 1\\ \varepsilon & -\sqrt\varepsilon\end{bmatrix}$, eigenvector $(1, \sqrt\varepsilon)$; for $\lambda = 2 - \sqrt\varepsilon$, eigenvector $(1, -\sqrt\varepsilon)$. Distinct eigenvalues: Jordan form $\operatorname{diag}(2 + \sqrt\varepsilon,\ 2 - \sqrt\varepsilon)$.
>
> (b) $\varepsilon = 0$: $J_0 = J_2(2)$, one eigenvector $(1, 0)$, Jordan form $J_2(2)$ itself. $\varepsilon < 0$: $\lambda = 2 \pm i\sqrt{|\varepsilon|}$, eigenvectors $(1, \pm i\sqrt{|\varepsilon|})$, Jordan form $\operatorname{diag}(2 + i\sqrt{|\varepsilon|},\ 2 - i\sqrt{|\varepsilon|})$. Three different Jordan forms on the two sides of, and at, $\varepsilon = 0$.
>
> (c) For $\varepsilon = 10^{-6}$, $\sqrt\varepsilon = 10^{-3}$ and the eigenvectors are $(1, 0.001)$ and $(1, -0.001)$. Each makes the angle $\arctan(0.001) \approx 0.001$ radian with the $x$-axis, so the angle between them is about $0.002$ radian, roughly $0.115^\circ$: nearly parallel. Then $S = \begin{bmatrix} 1 & 1\\ 0.001 & -0.001\end{bmatrix}$ has $\det S = -0.002$ and $S^{-1} = \begin{bmatrix} 0.5 & 500\\ 0.5 & -500\end{bmatrix}$. Entries of size 500 multiply any rounding error in the data by hundreds; the condition number of $S$ is about 1000. Diagonalizing a nearly defective matrix is legal but numerically unwise.

## 15.11 Summary

Two square matrices $A$ and $B$ are similar when $B = M^{-1}AM$ for some invertible $M$. The formula has a meaning: $B$ is the matrix of the same linear map as $A$, written in the coordinates of the basis formed by the columns of $M$. Similarity is an equivalence relation, so it sorts all $n$ by $n$ matrices into families. Everything that does not depend on coordinates is shared within a family: the characteristic polynomial and eigenvalues, trace and determinant, rank, the number of eigenvectors for each eigenvalue, and more generally every rank of $(A - \lambda I)^k$. Eigenvectors are not shared; they are multiplied by $M^{-1}$. Because $B^k = M^{-1}A^kM$, powers of similar matrices grow or decay together.

When the eigenvalues are distinct, the eigenvalues alone decide the family, and its best member is the diagonal $\Lambda$. When eigenvalues repeat, families split: $\lambda I$ is alone in its family, and a matrix with too few eigenvectors cannot be diagonalized. Jordan's theorem picks the best member of every family: a block diagonal matrix of Jordan blocks, each with one eigenvalue on its diagonal, 1s just above, and exactly one eigenvector. The number of blocks is the number of independent eigenvectors, but counting eigenvectors is not enough to tell families apart; the ranks of the powers of $A - \lambda I$ determine the block sizes, and they decide similarity completely. The Jordan form explains the factors $k\lambda^{k-1}$ in powers and $te^{\lambda t}$ in exponentials, and it proves that $A^k \to 0$ exactly when every $|\lambda| < 1$. But it jumps under the slightest perturbation, so it is a tool for algebra and understanding, not for computation with real data.

- $B = M^{-1}AM$: same map, new basis (columns of $M$); check it as $AM = MB$ with $\det M \neq 0$.
- Similar matrices share eigenvalues (with multiplicity), trace, determinant, rank, eigenvector counts and all ranks of $(A - \lambda I)^k$; eigenvectors move to $M^{-1}\mathbf{x}$.
- Distinct eigenvalues: same eigenvalues means similar, and the best member is $\Lambda$.
- $cI$ is similar only to itself; every other 2 by 2 matrix with a double eigenvalue $\lambda$ is similar to $J_2(\lambda)$.
- Jordan block $J_k(\lambda)$: one eigenvalue, one eigenvector, $(J_k(\lambda) - \lambda I)^k = 0$.
- Jordan's theorem: every square $A$ is similar to a Jordan matrix, unique up to block order; number of blocks of size at least $m$ is $\operatorname{rank}(A - \lambda I)^{m-1} - \operatorname{rank}(A - \lambda I)^m$.
- Columns of $M$ form chains $(A - \lambda I)\mathbf{x}_j = \mathbf{x}_{j-1}$ of generalized eigenvectors.
- Blocks of size $k$ produce $\binom{m}{j}\lambda^{m-j}$ in $A^m$ and $t^je^{\lambda t}$ ($j < k$) in $e^{At}$.
- The Jordan form is numerically unstable: a perturbation $\varepsilon$ can move eigenvalues by $\varepsilon^{1/k}$.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/).
- 18.06 Lecture 28 (video transcript): the opening recap of positive definite matrices ($A^{-1}$, $A + B$, and $A^{\mathsf T}A$ through $\lVert A\mathbf{x}\rVert^2$, with the remark on row exchanges; Section 15.9); the definition of similar matrices with no symmetry assumption; diagonalization as "$A$ is similar to $\Lambda$"; families of similar matrices with $\Lambda$ as the best member; the example checked by trace and determinant; the main fact, similar matrices have the same eigenvalues, with the proof through $M^{-1}\mathbf{x}$ (Theorem 15.2, first proof); the "bad" case of a repeated eigenvalue, $4I$ alone in its family, the other family with only one eigenvector and the Jordan form as its best member; changing the 1 into a ten or a million; the remark that the Jordan form depends on exact eigenvalues and exact rank and is no longer the climax of the course; same eigenvalues and same number of eigenvectors for similar matrices; the 4 by 4 matrices with four zero eigenvalues and rank 2 that are not similar, block sizes 3 + 1 against 2 + 2; Jordan blocks with one eigenvector each; Jordan's theorem, number of blocks = number of eigenvectors, and $J = \Lambda$ in the good case.
- 18.06 Lecture 31 (video transcript): the matrices of one linear transformation in two bases are similar, with $M$ the change-of-basis matrix (Section 15.2).
- 18.06 Lecture 32 (video transcript, review for Quiz 3): similar matrices represent the same thing in different bases, share eigenvalues, and their powers $B^k = M^{-1}A^kM$ grow or decay together (Sections 15.2 and 15.3).
- 18.06 Problem Set 10 solutions, Section 6.6: problem 12 (Jordan matrices with block sizes 2 + 2 and 3 + 1 are not similar, via $JM = MK$; adapted as Exercise 10), problem 14 ($A^{\mathsf T}$ is similar to $A$; Exercise 11), problem 20 (squares of similar matrices, $A^2$ similar to $B^2$ without $A$ similar to $B$, the 2 by 2 pairs, and exchanging rows and columns; Exercises 4 and 5), problem 22 ($A^n = 0$ when all eigenvalues are 0; Exercise 12), problem 23 (the shifted QR step is a similarity; Section 15.8), problem 24 (a matrix similar to its inverse; Exercise 14(e)).
- 18.06 Final Exam and Final Exam Solutions: problem 8(a) (if $A^k \to 0$ then $B^k \to 0$; Worked example 15.3), problem 8(b, c) (matrices diagonalized by a fixed $S$ form a subspace with basis $SD_iS^{-1}$; Section 15.4 and Exercise 8), problem 6 ($A^{\mathsf T}A$ for the matrix with columns $(1, 2, 3)$ and $(2, 4, 6)$, and why $AA^{\mathsf T}$ cannot be positive definite when $m > n$; Worked example 15.9 and Exercise 17), problem 4(c) (straight-line solutions; Exercise 16(c)).
- Author-created material, not from the course: all numerical examples and exercises other than those marked as adapted (including the matrices $A$, $B$, $C$ of Sections 15.1 to 15.4, the eigenvalue-5 examples of Section 15.5, $P$ and $Q$ of Worked example 15.6, and the 3 by 3 matrices of Worked example 15.7 and Exercise 13); the coordinate derivation of $M^{-1}AM$ and the recipe analogy; the proofs of Theorems 15.1, 15.3, 15.4, 15.6 (through the 2 by 2 Cayley–Hamilton identity), 15.7, 15.9 and 15.10; the chain interpretation and Figure f15-3; the binomial formula for powers of a Jordan block and the exponential of a block; the perturbation analysis of Section 15.8; and the remark on the Schur form, which is beyond the course.
