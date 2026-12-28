## 11.1 Directions that a matrix only stretches

Almost every question in this book so far has been *static*. We were handed a square or rectangular matrix $A$ and a right-hand side $\mathbf{b}$, and we asked for the vector $\mathbf{x}$ with $A\mathbf{x} = \mathbf{b}$. Elimination answered that question (Chapters 2 and 3), the four subspaces told us when an answer exists (Chapters 5 and 6), least squares told us what to do when it does not (Chapter 8), and determinants packed the question "is there exactly one answer?" into a single number (Chapter 10).

Many real problems are not static: they *evolve*. A population changes from one year to the next, money moves between accounts from month to month, the chance of rain tomorrow depends on the weather today. When the rule that carries the state forward is linear, one step is a multiplication by a fixed matrix:

$$
\mathbf{u}_{k+1} = A\mathbf{u}_k, \qquad\text{so}\qquad \mathbf{u}_k = A^k\mathbf{u}_0 .
$$

Here $\mathbf{u}_0$ is the starting state, $\mathbf{u}_k$ is the state after $k$ steps, and $A^k$ means $A$ multiplied by itself $k$ times. To understand the future we must understand the powers $A^k$. Elimination is no help here: Strang points out that a hundred copies of $LU$ multiplied together tell you nothing you can use (18.06, Lecture 22).

Try an experiment. Take

$$
A = \begin{bmatrix} 2 & 1\\ 1 & 2 \end{bmatrix}, \qquad \mathbf{u}_0 = \begin{bmatrix} 1\\ 0 \end{bmatrix},
$$

and multiply again and again. The states are

$$
\begin{bmatrix} 1\\ 0 \end{bmatrix} \to \begin{bmatrix} 2\\ 1 \end{bmatrix} \to \begin{bmatrix} 5\\ 4 \end{bmatrix} \to \begin{bmatrix} 14\\ 13 \end{bmatrix} \to \begin{bmatrix} 41\\ 40 \end{bmatrix} \to \begin{bmatrix} 122\\ 121 \end{bmatrix} .
$$

Is there a pattern? Look at the sum and the difference of the two components. The sums are $1, 3, 9, 27, 81, 243$: each is 3 times the one before. The differences are $1, 1, 1, 1, 1, 1$: they never change. The reason is that $A$ treats two particular directions very simply:

$$
A\begin{bmatrix} 1\\ 1 \end{bmatrix} = \begin{bmatrix} 3\\ 3 \end{bmatrix} = 3\begin{bmatrix} 1\\ 1 \end{bmatrix}, \qquad A\begin{bmatrix} 1\\ -1 \end{bmatrix} = \begin{bmatrix} 1\\ -1 \end{bmatrix} = 1\begin{bmatrix} 1\\ -1 \end{bmatrix} .
$$

Along the line through $(1, 1)$ the matrix only stretches, by the factor 3. Along the line through $(1, -1)$ it does nothing at all. Now split the starting vector into pieces along those two lines:

$$
\mathbf{u}_0 = \begin{bmatrix} 1\\ 0 \end{bmatrix} = \tfrac{1}{2}\begin{bmatrix} 1\\ 1 \end{bmatrix} + \tfrac{1}{2}\begin{bmatrix} 1\\ -1 \end{bmatrix} .
$$

Each multiplication by $A$ triples the first piece and leaves the second alone, so after $k$ steps

$$
\mathbf{u}_k = \tfrac{1}{2}\,3^k\begin{bmatrix} 1\\ 1 \end{bmatrix} + \tfrac{1}{2}\begin{bmatrix} 1\\ -1 \end{bmatrix} = \begin{bmatrix} (3^k + 1)/2\\ (3^k - 1)/2 \end{bmatrix} .
$$

Check $k = 3$: $(27 + 1)/2 = 14$ and $(27 - 1)/2 = 13$, as in the list. And with no further multiplications we can jump to $k = 10$: $3^{10} = 59049$, so $\mathbf{u}_{10} = (29525, 29524)$.

That is the whole chapter in miniature. The special directions are called **eigenvectors** and the stretching factors are called **eigenvalues**. Once we know them, a hard problem (multiply by $A$ many times) splits into several easy ones (multiply a number by itself many times). Strang's phrase for the pieces is that each one goes "its own merry way" (18.06, Lecture 22).

Here is the plan. Section 11.2 defines eigenvalues and eigenvectors and finds some without any calculation, from geometry alone. Section 11.3 finds them by calculation, using the determinant of Chapter 10. Section 11.4 gives two free checks, the trace and the determinant, and Section 11.5 is a gallery of examples, including the two ways things can go wrong: complex eigenvalues and too few eigenvectors. Sections 11.6 and 11.7 turn the eigenvectors into a factorization $A = S\Lambda S^{-1}$ and decide when it exists. Sections 11.8 and 11.9 use it for powers, difference equations and the Fibonacci numbers. Chapter 12 then does the same for systems that change continuously in time.

<!-- visual:f11-1 -->

Figure f11-1 shows the same matrix $A$ acting on sixteen unit vectors spaced evenly around the circle. Each grey arrow is a vector $\mathbf{x}$, and the coloured arrow drawn from the origin is its image $A\mathbf{x}$. Almost every image points in a new direction. Only four of the sixteen do not turn: at $45^\circ$ and $225^\circ$ the image is 3 times as long as $\mathbf{x}$, and at $135^\circ$ and $315^\circ$ the image *is* $\mathbf{x}$.

A picture to carry along: think of $A$ as a deformation of a rubber sheet pinned at the origin. Every arrow drawn on the sheet is carried to a new arrow. Most arrows swing round to point somewhere else. The eigenvectors are the arrows that keep their line: they may be stretched, shrunk, or flipped to point the opposite way, but they stay on the line they started on. The picture is useful, and we will lean on it, but it fails in three ways that this chapter takes seriously. Some matrices, rotations for example, turn *every* real arrow; their eigenvalues are complex numbers and no line on the sheet stays put (Section 11.5). Some matrices keep fewer independent lines than the dimension, so they cannot be described as "stretch along these directions" at all (Sections 11.5 and 11.7). And in a physical stretch of a rubber sheet the special directions are perpendicular, which is true for symmetric matrices (Chapter 13) but false in general: the eigenvectors of the matrix in Worked example 11.2 meet at an angle of about $108^\circ$.

## 11.2 The eigenvalue equation

> **Definition: eigenvalues and eigenvectors**
>
> Let $A$ be an $n$ by $n$ matrix. A number $\lambda$ is an **eigenvalue** of $A$ if there is a nonzero vector $\mathbf{x}$ with $A\mathbf{x} = \lambda\mathbf{x}$. Every nonzero vector $\mathbf{x}$ with $A\mathbf{x} = \lambda\mathbf{x}$ is called an **eigenvector** of $A$ belonging to (or "for") the eigenvalue $\lambda$.

The examples of Sections 11.2 to 11.4 happen to have real eigenvalues and real eigenvectors, but the definition is not limited to them: the rotation matrix of Section 11.5 forces us to allow complex numbers, and the definition above, and everything proved from it, then holds word for word with $\lambda$ a complex number and $\mathbf{x}$ a vector with complex components (for a real matrix $A$ this is still the same equation $A\mathbf{x} = \lambda\mathbf{x}$).

The letter $\lambda$ is the Greek letter lambda, the standard name for an eigenvalue in 18.06 and almost everywhere else. The word *eigen* is German for "own" or "characteristic": an eigenvector is a direction that belongs to the matrix itself. Lecture 21 opens with exactly this picture: most vectors $\mathbf{x}$ are sent to $A\mathbf{x}$ pointing in some other direction, and the eigenvectors are the ones for which $A\mathbf{x}$ comes out parallel to $\mathbf{x}$ (18.06, Lecture 21). Eigenvalues only make sense for *square* matrices, because $A\mathbf{x}$ and $\mathbf{x}$ must live in the same space before we can ask whether they are parallel.

Five remarks about the definition, each worth a moment.

**The zero vector is excluded.** The equation $A\mathbf{0} = \lambda\mathbf{0}$ holds for every number $\lambda$. If we allowed $\mathbf{x} = \mathbf{0}$, every number would be an eigenvalue and the idea would be empty. So an eigenvector is nonzero by definition.

**The eigenvalue 0 is allowed.** If $\lambda = 0$, the equation reads $A\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \neq \mathbf{0}$. So the eigenvectors for $\lambda = 0$ are the nonzero vectors of the null space, and Lecture 21 draws the conclusion at once: $0$ is an eigenvalue of $A$ exactly when $A$ is singular. An invertible matrix never has the eigenvalue $0$.

**Multiples of an eigenvector are eigenvectors.** If $A\mathbf{x} = \lambda\mathbf{x}$ and $c \neq 0$, then $A(c\mathbf{x}) = cA\mathbf{x} = c\lambda\mathbf{x} = \lambda(c\mathbf{x})$. So an eigenvector really describes a whole line through the origin, and when we "find an eigenvector" we are free to scale it to something convenient. More generally, if $\mathbf{x}$ and $\mathbf{y}$ are eigenvectors for the *same* $\lambda$, then $A(\mathbf{x} + \mathbf{y}) = \lambda\mathbf{x} + \lambda\mathbf{y} = \lambda(\mathbf{x} + \mathbf{y})$. So the eigenvectors for one eigenvalue, together with the zero vector, form a subspace. It is called the **eigenspace** of $\lambda$, and Section 11.3 identifies it as the null space of $A - \lambda I$.

**Eigenvectors for different eigenvalues do not add up to eigenvectors.** For the matrix of Section 11.1, $(1, 1)$ belongs to $\lambda = 3$ and $(1, -1)$ belongs to $\lambda = 1$, but their sum $(2, 0)$ is sent to $(4, 2)$, which is not a multiple of $(2, 0)$. Mixtures of different eigenvalues are precisely the vectors that turn.

**The sign and size of $\lambda$ say what happens along the line.** If $\lambda > 1$ the line is stretched; if $0 < \lambda < 1$ it is shrunk; if $\lambda = 1$ every vector on it stays fixed; if $\lambda = 0$ the line is crushed to the origin; if $\lambda < 0$ every vector on it is flipped to point the other way (and stretched or shrunk by $|\lambda|$).

### Eigenvectors without calculation

Before any formula, Lecture 21 finds eigenvalues of familiar matrices by thinking about what they *do*. Two of its examples are worth repeating, because they train the eye.

**A projection.** Let $P$ project $\mathbb{R}^3$ onto a plane through the origin (Chapter 8). A vector $\mathbf{x}$ already in the plane is projected onto itself: $P\mathbf{x} = \mathbf{x}$, so every nonzero vector in the plane is an eigenvector with $\lambda = 1$. A vector perpendicular to the plane is projected to the origin: $P\mathbf{x} = \mathbf{0} = 0\mathbf{x}$, so it is an eigenvector with $\lambda = 0$. Any other vector $\mathbf{b}$ is moved to a point $P\mathbf{b}$ in the plane, which is not on the line through $\mathbf{b}$, so $\mathbf{b}$ is not an eigenvector. The eigenvalues of a projection are 1 and 0, and its eigenvectors fill its column space and its null space (18.06, Lecture 21).

**A permutation.** The matrix

$$
P = \begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix}
$$

exchanges the two components of a vector. The vector $(1, 1)$ is unchanged by an exchange, so it is an eigenvector with $\lambda = 1$. The vector $(1, -1)$ becomes $(-1, 1)$, which is $-1$ times itself, so it is an eigenvector with $\lambda = -1$. Strang adds an observation that Section 11.4 will turn into a theorem: the two eigenvalues $1$ and $-1$ add up to $0$, which is also the sum of the diagonal entries of $P$.

> **Worked example 11.1: the projection onto a line in three dimensions**
>
> Let $\mathbf{a} = (1, 2, 2)$, so $\mathbf{a}^{\mathsf T}\mathbf{a} = 1 + 4 + 4 = 9$. The matrix that projects $\mathbb{R}^3$ onto the line through $\mathbf{a}$ is (Chapter 8) $P = \mathbf{a}\mathbf{a}^{\mathsf T}/(\mathbf{a}^{\mathsf T}\mathbf{a})$, which is
>
> $P = \frac{1}{9}\begin{bmatrix} 1 & 2 & 2\\ 2 & 4 & 4\\ 2 & 4 & 4 \end{bmatrix}$.
>
> **Eigenvalue 1.** The vector $\mathbf{a}$ lies on the line, so it projects to itself. Check: the first row of $P$ times $\mathbf{a}$ is $(1 + 4 + 4)/9 = 1$, and the second and third rows give $(2 + 8 + 8)/9 = 2$. So $P\mathbf{a} = (1, 2, 2) = \mathbf{a}$, and $\lambda = 1$ with eigenvector $\mathbf{a}$.
>
> **Eigenvalue 0.** Every vector perpendicular to $\mathbf{a}$ projects to zero. The perpendicular vectors form the plane $x_1 + 2x_2 + 2x_3 = 0$, with basis $(2, -1, 0)$ and $(2, 0, -1)$. Check the first: the rows of $P$ give $(2 - 2)/9 = 0$, $(4 - 4)/9 = 0$ and $(4 - 4)/9 = 0$. So $\lambda = 0$, and its eigenspace is a whole plane: two independent eigenvectors.
>
> **Nothing else.** Write any $\mathbf{x}$ as $\mathbf{p} + \mathbf{e}$ with $\mathbf{p}$ on the line and $\mathbf{e}$ perpendicular to it; then $P\mathbf{x} = \mathbf{p}$. If $P\mathbf{x} = \lambda\mathbf{x}$, then $\mathbf{p} = \lambda\mathbf{p} + \lambda\mathbf{e}$, that is $(1 - \lambda)\mathbf{p} = \lambda\mathbf{e}$. The left side lies on the line and the right side is perpendicular to it, so both sides are zero. Either $\lambda = 1$ and $\mathbf{e} = \mathbf{0}$ (so $\mathbf{x}$ is on the line), or $\lambda = 0$ and $\mathbf{p} = \mathbf{0}$ (so $\mathbf{x}$ is perpendicular), or $\mathbf{p} = \mathbf{e} = \mathbf{0}$, which is the excluded $\mathbf{x} = \mathbf{0}$. The eigenvalues are $1, 0, 0$.
>
> **A preview.** The diagonal entries of $P$ add up to $(1 + 4 + 4)/9 = 1$, and so do the eigenvalues: $1 + 0 + 0 = 1$.

Geometry gave us the answer without solving a single equation. That will not always be possible, so we now need a method that always works.

## 11.3 Finding eigenvalues: det(A − λI) = 0

### Removing the eigenvector from the equation

The equation $A\mathbf{x} = \lambda\mathbf{x}$ has two unknowns, the number $\lambda$ and the vector $\mathbf{x}$, and they are multiplied together. That makes it *nonlinear*, and none of our methods for linear systems apply directly. The way forward is to bring everything to one side. Since $\lambda\mathbf{x} = \lambda I\mathbf{x}$, where $I$ is the $n$ by $n$ identity,

$$
A\mathbf{x} = \lambda\mathbf{x} \quad\Longleftrightarrow\quad A\mathbf{x} - \lambda I\mathbf{x} = \mathbf{0} \quad\Longleftrightarrow\quad (A - \lambda I)\mathbf{x} = \mathbf{0} .
$$

The identity matrix is needed: "$A - \lambda$" would subtract a number from a matrix, which means nothing. The matrix $A - \lambda I$ is $A$ with $\lambda$ subtracted from each *diagonal* entry and the other entries left alone.

Now fix a number $\lambda$ and ask whether it is an eigenvalue. The question becomes: does the square system $(A - \lambda I)\mathbf{x} = \mathbf{0}$ have a nonzero solution? From Chapter 5, it does exactly when the null space of $A - \lambda I$ contains more than the zero vector, which for a square matrix means exactly that $A - \lambda I$ is singular. And from Chapter 10 (Property 8), a square matrix is singular exactly when its determinant is zero. The eigenvector has disappeared from the condition:

> **Theorem 11.1 (the characteristic equation)**
>
> Let $A$ be an $n$ by $n$ matrix. A number $\lambda$ is an eigenvalue of $A$ if and only if $\det(A - \lambda I) = 0$. For such a $\lambda$, the eigenvectors are the nonzero vectors in the null space $N(A - \lambda I)$, which is the eigenspace of $\lambda$.
>
> **Proof.** $\lambda$ is an eigenvalue $\iff$ $(A - \lambda I)\mathbf{x} = \mathbf{0}$ for some $\mathbf{x} \neq \mathbf{0}$ $\iff$ $N(A - \lambda I) \neq \{\mathbf{0}\}$ $\iff$ $A - \lambda I$ is singular $\iff$ $\det(A - \lambda I) = 0$. The second sentence is the definition of eigenvector rewritten as $(A - \lambda I)\mathbf{x} = \mathbf{0}$. $\square$

This is the reason Lecture 18 gave for studying determinants in the first place.

### The characteristic polynomial

For a 2 by 2 matrix, subtract $\lambda$ on the diagonal and use $ad - bc$:

$$
\det\begin{bmatrix} a - \lambda & b\\ c & d - \lambda \end{bmatrix} = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc) .
$$

The middle step multiplies out $(a - \lambda)(d - \lambda) = ad - a\lambda - d\lambda + \lambda^2$. Two numbers attached to the matrix appear in the coefficients: $a + d$, the sum of the diagonal entries, which is called the **trace** of $A$; and $ad - bc$, the determinant. Writing $T$ for the trace and $D$ for the determinant, the eigenvalues of a 2 by 2 matrix are the roots of

$$
\lambda^2 - T\lambda + D = 0, \qquad\text{so}\qquad \lambda = \frac{T \pm \sqrt{T^2 - 4D}}{2} .
$$

Lecture 21 points out this pattern in its first determinant calculation: in $\lambda^2 - 6\lambda + 8$, the 6 is the trace and the 8 is the determinant. The number $T^2 - 4D$ under the square root, the *discriminant*, decides what kind of eigenvalues we get: two different real numbers if it is positive, one repeated real number if it is zero, and a pair of complex numbers if it is negative. All three cases occur in Section 11.5.

For an $n$ by $n$ matrix, $\det(A - \lambda I)$ is again a polynomial in $\lambda$. To see its degree, use the big formula of Chapter 10: the determinant is a sum of $n!$ signed products, each taking one entry from every row and every column. Each entry of $A - \lambda I$ is either a number $a_{ij}$ (off the diagonal) or $a_{ii} - \lambda$ (on the diagonal), so each product is a polynomial of degree at most $n$. Only the product of all $n$ diagonal entries, $(a_{11} - \lambda)(a_{22} - \lambda)\cdots(a_{nn} - \lambda)$, reaches degree $n$, and its leading term is $(-\lambda)^n = (-1)^n\lambda^n$. So

$$
\det(A - \lambda I) = (-1)^n\lambda^n + (\text{terms of lower degree}) .
$$

This polynomial is the **characteristic polynomial** of $A$, and $\det(A - \lambda I) = 0$ is the **characteristic equation**. A polynomial of degree $n$ has at most $n$ different roots, so an $n$ by $n$ matrix has at most $n$ different eigenvalues. If we count each root as often as it is repeated, and allow complex roots, there are exactly $n$ of them. That last fact is the fundamental theorem of algebra; we use it without proof (Beyond the course: it is proved in courses on complex analysis). So we can always speak of "the $n$ eigenvalues $\lambda_1, \dots, \lambda_n$ of $A$", with repetitions allowed and possibly complex.

### The procedure

Strang calls finding the eigenvalues and eigenvectors "job one" (18.06, Lecture 22). For a small matrix by hand it has three steps.

1. Compute the characteristic polynomial $\det(A - \lambda I)$.
2. Find its roots: these are the eigenvalues $\lambda_1, \dots, \lambda_n$.
3. For each eigenvalue $\lambda$, find the null space of the singular matrix $A - \lambda I$ by elimination (Chapter 5). Its nonzero vectors are the eigenvectors for $\lambda$.

Step 3 has a built-in check. The matrix $A - \lambda I$ *must* come out singular. If elimination produces a full set of pivots, the "eigenvalue" was wrong; Lecture 21 makes the same remark when it subtracts $4I$ in its example.

> **Worked example 11.2: a 2 by 2 matrix, every step**
>
> Find the eigenvalues and eigenvectors of $B = \begin{bmatrix} 4 & 1\\ 2 & 3 \end{bmatrix}$.
>
> **Step 1.** $\det(B - \lambda I) = (4 - \lambda)(3 - \lambda) - 1\cdot 2 = 12 - 7\lambda + \lambda^2 - 2 = \lambda^2 - 7\lambda + 10$. As predicted, the coefficient 7 is the trace $4 + 3$ and the constant 10 is the determinant $12 - 2$.
>
> **Step 2.** $\lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2)$, so $\lambda_1 = 5$ and $\lambda_2 = 2$. (The formula agrees: $T^2 - 4D = 49 - 40 = 9$ and $\lambda = (7 \pm 3)/2$.)
>
> **Step 3 for $\lambda_1 = 5$.** $B - 5I = \begin{bmatrix} -1 & 1\\ 2 & -2 \end{bmatrix}$. It is singular, as it must be: row 2 is $-2$ times row 1. The single equation $-x_1 + x_2 = 0$ gives $x_1 = x_2$, so $\mathbf{x}_1 = (1, 1)$, or any nonzero multiple of it.
>
> **Step 3 for $\lambda_2 = 2$.** $B - 2I = \begin{bmatrix} 2 & 1\\ 2 & 1 \end{bmatrix}$, again singular. The equation $2x_1 + x_2 = 0$ gives $x_2 = -2x_1$, so $\mathbf{x}_2 = (1, -2)$.
>
> **Check.** $B\mathbf{x}_1 = (4 + 1, 2 + 3) = (5, 5) = 5\mathbf{x}_1$ and $B\mathbf{x}_2 = (4 - 2, 2 - 6) = (2, -4) = 2\mathbf{x}_2$.
>
> **Notice.** The two eigenvectors are not perpendicular: $\mathbf{x}_1\cdot\mathbf{x}_2 = 1 - 2 = -1$. The cosine of the angle between them is $-1/(\sqrt{2}\sqrt{5}) = -1/\sqrt{10}$, an angle of about $108.4^\circ$. Perpendicular eigenvectors are a special gift of symmetric matrices, the subject of Chapter 13.

A shortcut for Step 3 in the 2 by 2 case comes from Lecture 22. If $\lambda$ is an eigenvalue, the matrix $A - \lambda I = \begin{bmatrix} a - \lambda & b\\ c & d - \lambda \end{bmatrix}$ is singular, so its second row is a multiple of its first (or the first row is zero). The vector $(b, \lambda - a)$ makes the first row vanish, because $(a - \lambda)b + b(\lambda - a) = 0$; so if it is not the zero vector, it is an eigenvector. For $B$ with $\lambda = 5$ it gives $(1, 5 - 4) = (1, 1)$, and with $\lambda = 2$ it gives $(1, 2 - 4) = (1, -2)$, the vectors we found. If $b = 0$ and $\lambda = a$ the shortcut gives $(0, 0)$, which is useless; then use the second row instead, with the vector $(\lambda - d, c)$, and if that is zero too, the matrix is $\lambda I$ and every nonzero vector is an eigenvector.

<!-- visual:i11-1 -->

The explorer i11-1 lets you do by hand what the determinant does by algebra. It starts with the matrix $B$ of Worked example 11.2 and a unit vector $\mathbf{x}$ that you drag around the circle; the image $B\mathbf{x}$ is drawn from the origin. As you drag, watch the angle between $\mathbf{x}$ and $B\mathbf{x}$. It passes through zero at $45^\circ$, where $B\mathbf{x} = 5\mathbf{x}$, and at $116.6^\circ$ (and the opposite directions $225^\circ$ and $296.6^\circ$), where $B\mathbf{x} = 2\mathbf{x}$. Those are the eigenvector lines $(1, 1)$ and $(1, -2)$. Then type in other matrices, or use the presets, and compare what you see with the readouts of the trace, the determinant and the eigenvalues. Section 11.5 will send you back to the presets for a rotation and for a repeated eigenvalue, where the hunt for a parallel direction fails in two different ways.

The same three steps work for larger matrices, but the determinant now takes real work, and a good choice of row or column for the cofactor expansion of Chapter 10 saves most of it.

> **Worked example 11.3: a 3 by 3 matrix by cofactors**
>
> Find the eigenvalues and eigenvectors of $C = \begin{bmatrix} 3 & 2 & 0\\ 1 & 2 & 0\\ -1 & 0 & 2 \end{bmatrix}$.
>
> **Step 1.** Column 3 of $C - \lambda I$ is $(0, 0, 2 - \lambda)$: only its last entry is nonzero. Expanding down column 3 (Theorem 10.3), only the $(3, 3)$ cofactor survives, with sign $(-1)^{3+3} = +1$:
>
> $\det(C - \lambda I) = (2 - \lambda)\det\begin{bmatrix} 3 - \lambda & 2\\ 1 & 2 - \lambda \end{bmatrix} = (2 - \lambda)\big[(3 - \lambda)(2 - \lambda) - 2\big] = (2 - \lambda)(\lambda^2 - 5\lambda + 4)$.
>
> **Step 2.** $\lambda^2 - 5\lambda + 4 = (\lambda - 1)(\lambda - 4)$, so the eigenvalues are $\lambda = 1, 2, 4$.
>
> **Step 3 for $\lambda = 1$.** $C - I = \begin{bmatrix} 2 & 2 & 0\\ 1 & 1 & 0\\ -1 & 0 & 1 \end{bmatrix}$. Row 1 is twice row 2, so the matrix is singular, as it must be. Row 2 gives $x_1 + x_2 = 0$ and row 3 gives $-x_1 + x_3 = 0$. With $x_1 = 1$: $\mathbf{x} = (1, -1, 1)$.
>
> **Step 3 for $\lambda = 2$.** $C - 2I = \begin{bmatrix} 1 & 2 & 0\\ 1 & 0 & 0\\ -1 & 0 & 0 \end{bmatrix}$. Row 2 gives $x_1 = 0$, then row 1 gives $x_2 = 0$, and $x_3$ is free: $\mathbf{x} = (0, 0, 1)$.
>
> **Step 3 for $\lambda = 4$.** $C - 4I = \begin{bmatrix} -1 & 2 & 0\\ 1 & -2 & 0\\ -1 & 0 & -2 \end{bmatrix}$. Row 1 gives $x_1 = 2x_2$ and row 3 gives $x_3 = -x_1/2$. With $x_2 = 1$: $\mathbf{x} = (2, 1, -1)$.
>
> **Check.** $C(1, -1, 1) = (3 - 2, 1 - 2, -1 + 2) = (1, -1, 1)$; $C(0, 0, 1) = (0, 0, 2)$; $C(2, 1, -1) = (6 + 2, 2 + 2, -2 - 2) = (8, 4, -4) = 4(2, 1, -1)$. Also $1 + 2 + 4 = 7 = 3 + 2 + 2$, the trace, and $1\cdot 2\cdot 4 = 8 = \det C$ (expand down column 3: $2\cdot(6 - 2) = 8$).

The last line of each example checked the eigenvalues against the trace and the determinant. That was not luck, and the next section explains why it always works.

## 11.4 Trace and determinant: two free checks

The **trace** of a square matrix is the sum of its diagonal entries, $\operatorname{tr} A = a_{11} + a_{22} + \cdots + a_{nn}$. Lecture 21 states the fact behind the checks in Section 11.3, and the ZoomNotes list it among the "useful facts" about eigenvalues.

> **Theorem 11.2 (sum and product of the eigenvalues)**
>
> Let $\lambda_1, \dots, \lambda_n$ be the $n$ eigenvalues of the $n$ by $n$ matrix $A$, each repeated as often as it is a root of the characteristic polynomial (complex values allowed). Then $\lambda_1 + \lambda_2 + \cdots + \lambda_n = \operatorname{tr} A$ and $\lambda_1\lambda_2\cdots\lambda_n = \det A$.

**Proof.** The characteristic polynomial has leading term $(-1)^n\lambda^n$ and roots $\lambda_1, \dots, \lambda_n$. The product $(\lambda_1 - \lambda)(\lambda_2 - \lambda)\cdots(\lambda_n - \lambda)$ has the same leading term and the same roots with the same repetitions, and a polynomial is determined by its leading coefficient and its roots, so

$$
\det(A - \lambda I) = (\lambda_1 - \lambda)(\lambda_2 - \lambda)\cdots(\lambda_n - \lambda) .
$$

*Product.* Put $\lambda = 0$ on both sides: $\det A = \lambda_1\lambda_2\cdots\lambda_n$.

*Sum.* Compare the coefficients of $\lambda^{n-1}$ on the two sides. On the right, a term $\lambda^{n-1}$ arises by choosing $-\lambda$ from $n - 1$ of the factors and the number $\lambda_i$ from the remaining one, so the coefficient is $(-1)^{n-1}(\lambda_1 + \cdots + \lambda_n)$. On the left, use the big formula. A term for a permutation $\sigma$ other than the identity misses at least two diagonal positions: if row $i$ uses column $j \neq i$, then column $j$ is taken, so row $j$ cannot use its own diagonal position either. Such a term contains at most $n - 2$ diagonal entries $a_{ii} - \lambda$, so its degree in $\lambda$ is at most $n - 2$. Only the identity term $(a_{11} - \lambda)(a_{22} - \lambda)\cdots(a_{nn} - \lambda)$ contributes to $\lambda^{n-1}$, and by the same counting as on the right its coefficient is $(-1)^{n-1}(a_{11} + \cdots + a_{nn})$. The two coefficients are equal, so $\lambda_1 + \cdots + \lambda_n = a_{11} + \cdots + a_{nn}$. $\square$

For $n = 2$ the theorem is visible in the characteristic polynomial $\lambda^2 - T\lambda + D$ of Section 11.3: the roots of $\lambda^2 - T\lambda + D$ add to $T$ and multiply to $D$. In fact, for a 2 by 2 matrix the trace and determinant *determine* the eigenvalues, because two numbers with a known sum and product are the roots of one quadratic. For larger matrices they are only two equations for $n$ unknowns.

The theorem is useful in three ways.

**It checks a calculation.** Every eigenvalue computation should end with these two checks, as Worked examples 11.2 and 11.3 did. If the sum does not match the trace, there is an arithmetic error somewhere.

**It finds a missing eigenvalue.** If all eigenvalues but one are known, the trace gives the last one for free. This is how the Quiz 2 solutions find the third eigenvalue of $\text{eye}(3) - \text{ones}(3)$ (18.06 Exam 2 solutions, problem 3).

**It answers questions without computing anything.** In the review for Quiz 2, Strang takes a 4 by 4 matrix with eigenvalues $\lambda_1, \lambda_2, \lambda_3, \lambda_4$ and asks three quick questions (18.06, Lecture 24b). When is it invertible? When no eigenvalue is zero, since $\det A$ is their product. What is $\det A^{-1}$? The product of the eigenvalues of $A^{-1}$, which (Section 11.5) are $1/\lambda_1, \dots, 1/\lambda_4$. What is the trace of $A + I$? Adding $I$ raises each eigenvalue by 1, so the trace goes up by 4.

> **Worked example 11.4: eigenvalues from structure, trace and determinant**
>
> Find all eigenvalues and eigenvectors of $K = \begin{bmatrix} 2 & 1 & 1\\ 1 & 2 & 1\\ 1 & 1 & 2 \end{bmatrix}$ with almost no calculation.
>
> **Structure.** $K = I + J$, where $J$ is the 3 by 3 matrix of all ones. For any vector $\mathbf{x}$, $J\mathbf{x}$ has every component equal to $s = x_1 + x_2 + x_3$, so $K\mathbf{x} = \mathbf{x} + s(1, 1, 1)$.
>
> **The eigenvalue 1.** If the components of $\mathbf{x}$ add to zero, then $s = 0$ and $K\mathbf{x} = \mathbf{x}$. Such vectors form the plane $x_1 + x_2 + x_3 = 0$, with basis $(1, -1, 0)$ and $(1, 0, -1)$. So $\lambda = 1$ has a two-dimensional eigenspace, and it appears (at least) twice among the three eigenvalues.
>
> **The trace finds the third.** $\operatorname{tr} K = 6$, so the third eigenvalue is $6 - 1 - 1 = 4$. To find its eigenvector, try $(1, 1, 1)$: $K(1, 1, 1) = (4, 4, 4)$. It works.
>
> **The determinant checks.** The product of the eigenvalues is $1\cdot 1\cdot 4 = 4$. Chapter 10 met this matrix in Exercise 7 and found $\det K = 4$ by elimination.
>
> **Compare.** The diagonal entries of $K$ are $2, 2, 2$ and its eigenvalues are $1, 1, 4$. The sums agree, as the theorem promises, but the numbers do not. Only for triangular matrices (Section 11.5) are the diagonal entries the eigenvalues themselves.

> **Warning: the checks are necessary, not sufficient**
>
> Matching the trace and the determinant does not prove that eigenvalues are right. For a 3 by 3 matrix, different triples can share both the sum and the product: $1, 6, 6$ and $2, 2, 9$ both add to 13 and both multiply to 36. Two equations cannot pin down three unknowns. Treat the checks as a smoke alarm: silence does not prove there is no fire.

## 11.5 A gallery: what eigenvalues can do

Lecture 21 spends its second half on examples, each chosen to show one new behaviour. We follow the same route, with a few additions, and keep one running matrix to test each claim: $B = \begin{bmatrix} 4 & 1\\ 2 & 3 \end{bmatrix}$ from Worked example 11.2, with $\lambda = 5$ for $(1, 1)$ and $\lambda = 2$ for $(1, -2)$.

### Shifts, powers, inverses and polynomials

> **Theorem 11.3 (eigenvalues of related matrices)**
>
> Suppose $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$. Then, with the same eigenvector $\mathbf{x}$: (a) $(A + cI)\mathbf{x} = (\lambda + c)\mathbf{x}$ for every number $c$; (b) $A^k\mathbf{x} = \lambda^k\mathbf{x}$ for $k = 1, 2, 3, \dots$; (c) if $A$ is invertible, then $\lambda \neq 0$ and $A^{-1}\mathbf{x} = \frac{1}{\lambda}\mathbf{x}$; (d) for every polynomial $p(t) = c_0 + c_1t + \cdots + c_mt^m$, the matrix $p(A) = c_0I + c_1A + \cdots + c_mA^m$ satisfies $p(A)\mathbf{x} = p(\lambda)\mathbf{x}$.

**Proof.** (a) $(A + cI)\mathbf{x} = A\mathbf{x} + c\mathbf{x} = \lambda\mathbf{x} + c\mathbf{x} = (\lambda + c)\mathbf{x}$.

(b) Multiply $A\mathbf{x} = \lambda\mathbf{x}$ by $A$: $A^2\mathbf{x} = A(\lambda\mathbf{x}) = \lambda A\mathbf{x} = \lambda^2\mathbf{x}$. The middle step uses that $\lambda$ is a number, so it can be moved in front of $A$. Each further multiplication by $A$ brings out one more factor $\lambda$, so $A^k\mathbf{x} = \lambda^k\mathbf{x}$ for every $k$ (formally, by induction on $k$). This is Lecture 22's first use of an eigenvector: "the eigenvalues of A squared are lambda squared", and the eigenvectors stay the same.

(c) An invertible matrix has no eigenvalue 0 (Section 11.2), so $\lambda \neq 0$. Multiply $A\mathbf{x} = \lambda\mathbf{x}$ by $A^{-1}$ to get $\mathbf{x} = \lambda A^{-1}\mathbf{x}$, then divide by $\lambda$.

(d) $p(A)\mathbf{x} = c_0\mathbf{x} + c_1A\mathbf{x} + \cdots + c_mA^m\mathbf{x} = c_0\mathbf{x} + c_1\lambda\mathbf{x} + \cdots + c_m\lambda^m\mathbf{x} = p(\lambda)\mathbf{x}$, using (b) for each power. $\square$

The theorem shows that the eigenvalues $\lambda + c$, $\lambda^k$, $1/\lambda$ and $p(\lambda)$ *occur*. Do they account for *all* the eigenvalues of the new matrices? For shifts and inverses the answer is yes, and the proof is short. The eigenvalues $\mu$ of $A + cI$ solve $\det(A + cI - \mu I) = \det(A - (\mu - c)I) = 0$, which says exactly that $\mu - c$ is an eigenvalue of $A$; so the eigenvalues of $A + cI$ are precisely $\lambda_1 + c, \dots, \lambda_n + c$. If $A^{-1}\mathbf{y} = \mu\mathbf{y}$ with $\mathbf{y} \neq \mathbf{0}$, then $\mathbf{y} = \mu A\mathbf{y}$, so $\mu \neq 0$ and $A\mathbf{y} = \frac{1}{\mu}\mathbf{y}$; every eigenvalue of $A^{-1}$ is the reciprocal of an eigenvalue of $A$. For powers and polynomials, Section 11.8 proves the full statement for every matrix with $n$ independent eigenvectors; it is true for all square matrices, but the general proof needs the Jordan form of Chapter 15. One caution: $A^k$ can have *more* eigenvectors than $A$. Exercise 7 shows a matrix with no real eigenvectors at all whose fourth power is a multiple of $I$, so that every vector is an eigenvector of the fourth power.

Test it on $B$. The shifted matrix $B + 3I = \begin{bmatrix} 7 & 1\\ 2 & 6 \end{bmatrix}$ should have eigenvalues $8$ and $5$ with the same eigenvectors: indeed $(7 + 1, 2 + 6) = (8, 8)$ and $(7 - 2, 2 - 12) = (5, -10) = 5(1, -2)$. The square $B^2 = \begin{bmatrix} 18 & 7\\ 14 & 11 \end{bmatrix}$ should have $25$ and $4$: indeed $B^2(1, 1) = (25, 25)$ and $B^2(1, -2) = (18 - 14, 14 - 22) = (4, -8)$. The inverse $B^{-1} = \frac{1}{10}\begin{bmatrix} 3 & -1\\ -2 & 4 \end{bmatrix}$ should have $\frac15$ and $\frac12$: indeed $B^{-1}(1, 1) = \frac{1}{10}(2, 2)$ and $B^{-1}(1, -2) = \frac{1}{10}(5, -10)$.

Lecture 21 makes the shift its example of a change that is easy to follow: adding $3I$ moves every eigenvalue by 3 and leaves every eigenvector where it was.

### Sums and products: no simple rule

It is tempting to go one step further. If $A\mathbf{x} = \lambda\mathbf{x}$ and $B\mathbf{x} = \alpha\mathbf{x}$, then $(A + B)\mathbf{x} = (\lambda + \alpha)\mathbf{x}$, so why not say that the eigenvalues of $A + B$ are the sums of the eigenvalues? Lecture 21 sets exactly this trap and then springs it: the argument assumed that $A$ and $B$ have the *same* eigenvector $\mathbf{x}$, and normally they do not. Lecture 21 and the ZoomNotes both warn that the eigenvalues of $A + B$ and $AB$ are usually not sums or products of eigenvalues of $A$ and $B$. A small example shows how badly the rule can fail. Take

$$
N_1 = \begin{bmatrix} 0 & 1\\ 0 & 0 \end{bmatrix}, \qquad N_2 = \begin{bmatrix} 0 & 0\\ 1 & 0 \end{bmatrix} .
$$

Both are triangular with zeros on the diagonal, so each has the eigenvalues $0, 0$ (see the next subsection). But $N_1 + N_2 = \begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix}$ is the permutation of Section 11.2, with eigenvalues $1$ and $-1$, not $0 + 0$; and $N_1N_2 = \begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix}$ has eigenvalues $1$ and $0$, not $0\cdot 0$ twice. When $A$ and $B$ do share a full set of eigenvectors, the simple rule is correct; Exercise 6 proves it. In general, Strang's advice is the only safe one: for $A + B$ you have to solve the eigenvalue problem again.

### Triangular matrices: read the eigenvalues off the diagonal

If $A$ is upper or lower triangular, so is $A - \lambda I$, and the determinant of a triangular matrix is the product of its diagonal entries (Chapter 10, Property 7). Therefore

$$
\det(A - \lambda I) = (a_{11} - \lambda)(a_{22} - \lambda)\cdots(a_{nn} - \lambda),
$$

and the eigenvalues of a triangular matrix are its diagonal entries. For example $\begin{bmatrix} 2 & 5 & -1\\ 0 & -3 & 4\\ 0 & 0 & 7 \end{bmatrix}$ has eigenvalues $2, -3, 7$, whatever the numbers above the diagonal. Lecture 21 uses this fact for its last example, and the Problem Set 7 solutions use it again and again.

> **Warning: elimination destroys eigenvalues**
>
> Elimination turns $A$ into a triangular $U$, and the eigenvalues of $U$ are its diagonal entries, the pivots. But they are not the eigenvalues of $A$. For $B$, elimination subtracts $\frac12$ of row 1 from row 2 and leaves the pivots $4$ and $3 - \frac12 = \frac52$, while the eigenvalues are $5$ and $2$. Only the products agree: $4\cdot\frac52 = 10 = 5\cdot 2 = \det B$. A row operation changes the matrix in a way that does not respect $A\mathbf{x} = \lambda\mathbf{x}$, and Strang's verdict on the pivots of $A^{100}$ in Lecture 22 is that they are "all over the place". Eigenvalues need their own methods.

### Rotations: complex eigenvalues

Lecture 21's next example is the matrix that turns every vector through $90^\circ$ counterclockwise:

$$
Q = \begin{bmatrix} 0 & -1\\ 1 & 0 \end{bmatrix}, \qquad Q\begin{bmatrix} x_1\\ x_2 \end{bmatrix} = \begin{bmatrix} -x_2\\ x_1 \end{bmatrix} .
$$

Which vector comes out parallel to itself after a quarter turn? None, apart from the zero vector. Yet the trace and determinant still give two equations, $\lambda_1 + \lambda_2 = 0$ and $\lambda_1\lambda_2 = 1$, and the characteristic polynomial is $\det(Q - \lambda I) = \lambda^2 + 1$. Its roots are $\lambda = i$ and $\lambda = -i$, where $i$ is the imaginary unit with $i^2 = -1$. At this point, Strang announces, complex numbers have to enter 18.06 (18.06, Lecture 21).

Here is the little we need about them. A **complex number** has the form $z = a + bi$ with real $a$ and $b$; it is added and multiplied by the usual rules of algebra, with $i^2 = -1$. Its **complex conjugate** is $\bar{z} = a - bi$, and $z\bar{z} = a^2 + b^2$, a real number that is never negative. The **absolute value** (or modulus) is $|z| = \sqrt{a^2 + b^2}$, the length of the arrow from $0$ to the point $(a, b)$ in the plane. Every complex number can be written as $z = r(\cos\theta + i\sin\theta)$, where $r = |z|$ and $\theta$ is the angle of the arrow; multiplying two complex numbers multiplies their absolute values and adds their angles. We will also use the abbreviation $e^{i\theta} = \cos\theta + i\sin\theta$ (Euler's formula); Chapter 12 explains why it deserves to be called an exponential.

The eigenvectors of $Q$ are complex too. For $\lambda = i$, the shortcut of Section 11.3 gives $(b, \lambda - a) = (-1, i)$, or, multiplying by $-1$, $\mathbf{x} = (1, -i)$. Check: $Q(1, -i) = (i, 1)$, and $i(1, -i) = (i, -i^2) = (i, 1)$. For $\lambda = -i$ the eigenvector is $(1, i)$.

The general rotation through an angle $\theta$ behaves the same way:

$$
R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta \end{bmatrix}, \qquad T = 2\cos\theta, \quad D = \cos^2\theta + \sin^2\theta = 1 .
$$

The eigenvalues are $\lambda = \cos\theta \pm \sqrt{\cos^2\theta - 1} = \cos\theta \pm i\sin\theta = e^{\pm i\theta}$, because $\cos^2\theta - 1 = -\sin^2\theta$. Both have absolute value 1, which fits: a rotation neither stretches nor shrinks. The *angle* of the eigenvalue is the angle of rotation. And the eigenvectors are $(1, -i)$ and $(1, i)$ for every $\theta$, a sign that all rotations of the plane commute with each other. Real arrows on the rubber sheet all turn, but the complex eigenvectors still exist, and they still make powers easy: $R_\theta^k$ has eigenvalues $e^{\pm ik\theta}$, which says that $k$ turns through $\theta$ make one turn through $k\theta$.

A real matrix can have complex eigenvalues, but never just one of a pair.

> **Theorem 11.4 (complex eigenvalues come in conjugate pairs)**
>
> If $A$ is a real matrix and $A\mathbf{x} = \lambda\mathbf{x}$, then $A\bar{\mathbf{x}} = \bar{\lambda}\bar{\mathbf{x}}$, where the bar conjugates every component. So if $\lambda$ is a non-real eigenvalue of $A$, then $\bar{\lambda}$ is another eigenvalue, with eigenvector $\bar{\mathbf{x}}$.
>
> **Proof.** Take the complex conjugate of every component of $A\mathbf{x} = \lambda\mathbf{x}$. Conjugation respects sums and products ($\overline{z + w} = \bar{z} + \bar{w}$ and $\overline{zw} = \bar{z}\,\bar{w}$), and $\bar{a}_{ij} = a_{ij}$ because the entries of $A$ are real. So the conjugated equation reads $A\bar{\mathbf{x}} = \bar{\lambda}\bar{\mathbf{x}}$, and $\bar{\mathbf{x}} \neq \mathbf{0}$ because $\mathbf{x} \neq \mathbf{0}$. $\square$

The rotation shows the pairing: $i$ with $(1, -i)$, and $-i$ with $(1, i)$. One consequence: the non-real eigenvalues of a real matrix pair off, so a real matrix of odd size, such as 3 by 3, always has at least one real eigenvalue. A rotation of space about an axis is an example: the axis is a real eigenvector with $\lambda = 1$, and the plane perpendicular to it carries the complex pair $e^{\pm i\theta}$.

Lecture 21 also notices *why* $Q$ is so far from having real eigenvalues: $Q^{\mathsf T} = -Q$, so $Q$ is **antisymmetric**. Real symmetric matrices ($A^{\mathsf T} = A$) always have real eigenvalues, real antisymmetric ones have purely imaginary eigenvalues (possibly $0$), and most matrices, being partly one and partly the other, land somewhere in between. Chapter 13 proves the symmetric half of that statement.

### A repeated eigenvalue with too few eigenvectors

Lecture 21 ends with a triangular matrix whose two diagonal entries are equal. Ours is

$$
T = \begin{bmatrix} 3 & 2\\ 0 & 3 \end{bmatrix} .
$$

Its eigenvalues are the diagonal entries, $3$ and $3$: one eigenvalue, repeated. Now look for eigenvectors. The matrix $T - 3I = \begin{bmatrix} 0 & 2\\ 0 & 0 \end{bmatrix}$ has rank 1, so its null space is a line, spanned by $(1, 0)$. Only the multiples of $(1, 0)$ are eigenvectors; $T$ has one line of eigenvectors where a 2 by 2 matrix would like two. Strang's name for such a matrix is *degenerate*, and his verdict is memorable: "A repeated lambda is the source of all trouble in 18.06" (18.06, Lecture 21).

The trouble is not the repetition itself. The matrix $3I$ also has the eigenvalues $3, 3$, but $3I - 3I$ is the zero matrix, every nonzero vector is an eigenvector, and nothing is missing. A repeated eigenvalue *may* come with a shortage of eigenvectors, and Section 11.7 shows how to tell.

<!-- visual:f11-2 -->

Figure f11-2 puts the three behaviours side by side, with the same picture as Figure f11-1: unit vectors $\mathbf{x}$ in grey and their images in colour. Under the rotation $Q$ every image is perpendicular to its $\mathbf{x}$; no direction survives. Under $T$ the images lean towards the horizontal axis, and only the two horizontal arrows keep their direction. Under $3I$ every image lies along its $\mathbf{x}$, three times as long. Now return to the explorer i11-1 and choose its presets "rotation 90°" and "repeated eigenvalue 3": the readouts report a complex pair for the first, and for the second a repeated eigenvalue with a single eigenvector line, which is the only direction where the angle readout reaches zero.

## 11.6 Diagonalization: A = SΛS⁻¹

### Putting all the eigenvectors to work at once

Elimination produced the factorization $A = LU$, and Gram-Schmidt produced $A = QR$. Each factorization records a whole computation in a few matrices. Lecture 22 opens with the factorization that records the eigenvalues and eigenvectors, and Strang calls it the replacement for $LU$ and $QR$ in this part of the course.

Suppose the $n$ by $n$ matrix $A$ has $n$ linearly independent eigenvectors $\mathbf{x}_1, \dots, \mathbf{x}_n$, with $A\mathbf{x}_i = \lambda_i\mathbf{x}_i$. Put the eigenvectors into the columns of a matrix $S$, the **eigenvector matrix**, and put the eigenvalues on the diagonal of a matrix $\Lambda$ (capital lambda), the **eigenvalue matrix**:

$$
S = \begin{bmatrix} \mathbf{x}_1 & \mathbf{x}_2 & \cdots & \mathbf{x}_n \end{bmatrix}, \qquad \Lambda = \begin{bmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{bmatrix} .
$$

The blank entries of $\Lambda$ are zeros. Now multiply $A$ times $S$ one column at a time (Chapter 2: column $j$ of $AS$ is $A$ times column $j$ of $S$):

$$
AS = \begin{bmatrix} A\mathbf{x}_1 & \cdots & A\mathbf{x}_n \end{bmatrix} = \begin{bmatrix} \lambda_1\mathbf{x}_1 & \cdots & \lambda_n\mathbf{x}_n \end{bmatrix} .
$$

The next step separates the numbers from the vectors. Column $j$ of $S\Lambda$ is $S$ times column $j$ of $\Lambda$; that column has $\lambda_j$ in position $j$ and zeros elsewhere, so it picks out $\lambda_j$ times column $j$ of $S$, which is $\lambda_j\mathbf{x}_j$. Therefore

$$
\begin{bmatrix} \lambda_1\mathbf{x}_1 & \cdots & \lambda_n\mathbf{x}_n \end{bmatrix} = S\Lambda, \qquad\text{that is,}\qquad AS = S\Lambda .
$$

So far nothing required independence. But the columns of $S$ are independent, so $S$ is invertible (Chapter 6), and we may multiply $AS = S\Lambda$ by $S^{-1}$ on the left or on the right:

$$
S^{-1}AS = \Lambda \qquad\text{and}\qquad A = S\Lambda S^{-1} .
$$

The first form says that the eigenvectors *diagonalize* $A$; the second is the factorization. Strang's way to keep the order straight: $A$ multiplies its eigenvectors, so $S$ stands to the right of $A$ in $AS = S\Lambda$ (18.06, Lecture 22). And $\Lambda$ must stand to the right of $S$, because multiplying by a diagonal matrix on the right rescales the *columns*; $\Lambda S$ would rescale the rows instead, which is a different matrix.

> **Theorem 11.5 (diagonalization)**
>
> Let $A$ be $n$ by $n$. If $A$ has $n$ linearly independent eigenvectors and $S$ is the matrix with these eigenvectors as columns, then $S^{-1}AS = \Lambda$, the diagonal matrix of the corresponding eigenvalues. Conversely, if $A = S\Lambda S^{-1}$ for some invertible $S$ and diagonal $\Lambda$, then the columns of $S$ are $n$ independent eigenvectors of $A$ and the diagonal entries of $\Lambda$ are the corresponding eigenvalues.
>
> **Proof.** The first half was derived above. For the converse, multiply $A = S\Lambda S^{-1}$ on the right by $S$ to get $AS = S\Lambda$. Column $j$ of this equation says $A\mathbf{s}_j = \lambda_j\mathbf{s}_j$, where $\mathbf{s}_j$ is column $j$ of $S$ and $\lambda_j$ is the $j$-th diagonal entry of $\Lambda$. Since $S$ is invertible, its columns are independent, and in particular none of them is the zero vector, so each $\mathbf{s}_j$ is an eigenvector. $\square$

A matrix that can be written as $S\Lambda S^{-1}$ is called **diagonalizable**. By the theorem, being diagonalizable and having $n$ independent eigenvectors are the same thing.

> **Worked example 11.5: diagonalizing B**
>
> For $B = \begin{bmatrix} 4 & 1\\ 2 & 3 \end{bmatrix}$, Worked example 11.2 found $\lambda_1 = 5$ with $\mathbf{x}_1 = (1, 1)$ and $\lambda_2 = 2$ with $\mathbf{x}_2 = (1, -2)$. So
>
> $S = \begin{bmatrix} 1 & 1\\ 1 & -2 \end{bmatrix}$ and $\Lambda = \begin{bmatrix} 5 & 0\\ 0 & 2 \end{bmatrix}$.
>
> **The inverse of S.** $\det S = (1)(-2) - (1)(1) = -3$, so by the 2 by 2 inverse formula (Chapter 2, or Theorem 10.5) $S^{-1} = \frac{1}{-3}\begin{bmatrix} -2 & -1\\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 2/3 & 1/3\\ 1/3 & -1/3 \end{bmatrix}$.
>
> **Check $S\Lambda S^{-1} = B$.** First $S\Lambda = \begin{bmatrix} 5 & 2\\ 5 & -4 \end{bmatrix}$: column 1 of $S$ times 5, column 2 times 2. Then row 1 of $S\Lambda$ times $S^{-1}$ is $(\frac{10}{3} + \frac{2}{3},\ \frac{5}{3} - \frac{2}{3}) = (4, 1)$, and row 2 is $(\frac{10}{3} - \frac{4}{3},\ \frac{5}{3} + \frac{4}{3}) = (2, 3)$. That is $B$.
>
> **Check $S^{-1}BS = \Lambda$.** $BS = \begin{bmatrix} 5 & 2\\ 5 & -4 \end{bmatrix}$ (the same as $S\Lambda$, as it must be), and $S^{-1}$ times it has rows $(\frac{10}{3} + \frac{5}{3},\ \frac{4}{3} - \frac{4}{3}) = (5, 0)$ and $(\frac{5}{3} - \frac{5}{3},\ \frac{2}{3} + \frac{4}{3}) = (0, 2)$. That is $\Lambda$.
>
> **Freedom in S.** Any nonzero multiples of $(1, 1)$ and $(1, -2)$ would do as columns, and so would the two columns in the opposite order (with $\Lambda = \operatorname{diag}(2, 5)$). The eigenvector matrix is never unique; the eigenvalue matrix is unique apart from the order of its entries.

### What A = SΛS⁻¹ means: three simple steps

The factorization can be read from right to left as a recipe for computing $A\mathbf{x}$.

1. $\mathbf{c} = S^{-1}\mathbf{x}$ finds the coordinates of $\mathbf{x}$ in the eigenvector basis, because $S\mathbf{c} = \mathbf{x}$ means $\mathbf{x} = c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n$.
2. $\Lambda\mathbf{c}$ multiplies each coordinate by its own eigenvalue: $(\lambda_1c_1, \dots, \lambda_nc_n)$.
3. $S(\Lambda\mathbf{c}) = c_1\lambda_1\mathbf{x}_1 + \cdots + c_n\lambda_n\mathbf{x}_n$ converts back to ordinary coordinates.

In the eigenvector coordinates the matrix does nothing more complicated than a diagonal matrix: each coordinate is multiplied by a number, independently of the others. A diagonalizable matrix is a diagonal matrix in disguise, and $S$ is the disguise. Chapter 17 returns to this idea as a *change of basis*.

<!-- visual:f11-3 -->

Figure f11-3 carries out the three steps for $B$ and $\mathbf{x} = (1, 0)$. Step 1: $\mathbf{c} = S^{-1}(1, 0) = (\frac23, \frac13)$, and the left panel shows $(1, 0) = \frac23(1, 1) + \frac13(1, -2)$ as the diagonal of a parallelogram whose sides lie on the two eigenvector lines. Step 2 stretches the first side by 5 and the second by 2, giving $\frac{10}{3}(1, 1)$ and $\frac{2}{3}(1, -2)$ (middle panel). Step 3 adds them, and the right panel shows the new diagonal: $\frac{10}{3}(1, 1) + \frac{2}{3}(1, -2) = (4, 2)$, which is indeed $B(1, 0)$, the first column of $B$. Notice how the whole effect of $B$ is two stretches along fixed lines; the turning of $\mathbf{x}$ happens only because the two stretches are different.

### Another way to read the factorization

Multiplying $S$ by $\Lambda S^{-1}$ "columns times rows" (Chapter 2) splits $A$ into $n$ pieces of rank one. If $\mathbf{y}_1^{\mathsf T}, \dots, \mathbf{y}_n^{\mathsf T}$ are the rows of $S^{-1}$, the rows of $\Lambda S^{-1}$ are $\lambda_1\mathbf{y}_1^{\mathsf T}, \dots, \lambda_n\mathbf{y}_n^{\mathsf T}$, and

$$
A = S\Lambda S^{-1} = \lambda_1\mathbf{x}_1\mathbf{y}_1^{\mathsf T} + \lambda_2\mathbf{x}_2\mathbf{y}_2^{\mathsf T} + \cdots + \lambda_n\mathbf{x}_n\mathbf{y}_n^{\mathsf T} .
$$

The vectors $\mathbf{y}_i$ are eigenvectors of $A^{\mathsf T}$, often called *left eigenvectors* of $A$, because transposing $A = S\Lambda S^{-1}$ gives $A^{\mathsf T} = (S^{-1})^{\mathsf T}\Lambda S^{\mathsf T}$, whose eigenvector matrix $(S^{-1})^{\mathsf T}$ has the $\mathbf{y}_i$ as its columns. Problem Set 7 asks for this formula, and Exercise 15 checks it on $B$.

### Similar matrices share eigenvalues

The equation $S^{-1}AS = \Lambda$ is one instance of a more general pattern. For any invertible $M$, the matrix $M^{-1}AM$ has the same characteristic polynomial as $A$, because $M^{-1}AM - \lambda I = M^{-1}(A - \lambda I)M$ and the product rule for determinants (Chapter 10, Property 9) gives

$$
\det(M^{-1}AM - \lambda I) = \det(M^{-1})\det(A - \lambda I)\det(M) = \det(A - \lambda I) .
$$

So $M^{-1}AM$ has the same eigenvalues as $A$, with the same repetitions, and if $A\mathbf{x} = \lambda\mathbf{x}$ then $M^{-1}AM$ has the eigenvector $M^{-1}\mathbf{x}$. Matrices related in this way are called *similar*. The ZoomNotes list this fact in Section 6.2, the review for Quiz 3 calls it the key fact about similar matrices (18.06, Lecture 32), and Chapter 15 develops it. Diagonalization says that $A$ is similar to the diagonal matrix of its own eigenvalues whenever it has enough eigenvectors.

## 11.7 Which matrices can be diagonalized?

Everything in Section 11.6 rested on one assumption: $n$ independent eigenvectors. Lecture 22 stresses that a pure eigenvector approach needs them, and the example $T$ of Section 11.5 shows that they can fail to exist. When can we be sure of them?

### Different eigenvalues give independent eigenvectors

Lecture 22 states the main sufficient condition, that $n$ different eigenvalues guarantee $n$ independent eigenvectors, and refers to the textbook for the proof. Here is a proof.

> **Theorem 11.6 (eigenvectors for different eigenvalues are independent)**
>
> If $\mathbf{x}_1, \dots, \mathbf{x}_k$ are eigenvectors of $A$ for eigenvalues $\lambda_1, \dots, \lambda_k$ that are all different, then $\mathbf{x}_1, \dots, \mathbf{x}_k$ are linearly independent. In particular, an $n$ by $n$ matrix with $n$ different eigenvalues is diagonalizable.

**Proof for two vectors.** Suppose $c_1\mathbf{x}_1 + c_2\mathbf{x}_2 = \mathbf{0}$. Multiply by $A$: $c_1\lambda_1\mathbf{x}_1 + c_2\lambda_2\mathbf{x}_2 = \mathbf{0}$. Multiply the original equation by the number $\lambda_2$: $c_1\lambda_2\mathbf{x}_1 + c_2\lambda_2\mathbf{x}_2 = \mathbf{0}$. Subtract the second result from the first. The $\mathbf{x}_2$ terms cancel:

$$
c_1(\lambda_1 - \lambda_2)\mathbf{x}_1 = \mathbf{0} .
$$

Since $\lambda_1 \neq \lambda_2$ and $\mathbf{x}_1 \neq \mathbf{0}$, this forces $c_1 = 0$. Then $c_2\mathbf{x}_2 = \mathbf{0}$ forces $c_2 = 0$. So the only combination giving zero is the trivial one.

**Proof in general, by induction on $k$.** For $k = 1$ there is nothing to prove, since an eigenvector is nonzero. Assume the statement holds for $k - 1$ eigenvectors, and suppose $c_1\mathbf{x}_1 + \cdots + c_k\mathbf{x}_k = \mathbf{0}$. Multiply by $A - \lambda_kI$. Because $(A - \lambda_kI)\mathbf{x}_i = (\lambda_i - \lambda_k)\mathbf{x}_i$, the last term disappears:

$$
c_1(\lambda_1 - \lambda_k)\mathbf{x}_1 + \cdots + c_{k-1}(\lambda_{k-1} - \lambda_k)\mathbf{x}_{k-1} = \mathbf{0} .
$$

By the induction assumption $\mathbf{x}_1, \dots, \mathbf{x}_{k-1}$ are independent, so every coefficient $c_i(\lambda_i - \lambda_k)$ is zero, and since $\lambda_i \neq \lambda_k$, every $c_i = 0$ for $i < k$. What remains is $c_k\mathbf{x}_k = \mathbf{0}$, so $c_k = 0$ as well. Finally, $n$ different eigenvalues give $n$ independent eigenvectors, and Theorem 11.5 applies. $\square$

How often are the eigenvalues all different? Almost always. Lecture 22 makes the point with MATLAB: the ten eigenvalues of a random 10 by 10 matrix, `eig(rand(10))`, come out distinct. Repeated eigenvalues are special, but they do occur in matrices with structure, and structure is common in practice (the identity matrix, projections, and Worked example 11.4 all have them).

### Repeated eigenvalues: count the eigenvectors

With a repeated eigenvalue, Lecture 22 says, "I have to look, I have to count, I have to check". Two numbers are attached to each eigenvalue $\lambda$:

- The **algebraic multiplicity** $\operatorname{AM}(\lambda)$ is the number of times $\lambda$ is a root of the characteristic polynomial.
- The **geometric multiplicity** $\operatorname{GM}(\lambda)$ is the dimension of the eigenspace $N(A - \lambda I)$, which is $n - \operatorname{rank}(A - \lambda I)$: the number of independent eigenvectors for $\lambda$.

Lecture 22 introduces both names with the triangular matrix $\begin{bmatrix} 2 & 1\\ 0 & 2 \end{bmatrix}$, for which the eigenvalue $2$ has algebraic multiplicity 2 but geometric multiplicity 1. For our $T = \begin{bmatrix} 3 & 2\\ 0 & 3 \end{bmatrix}$ the same thing happens: $\operatorname{AM}(3) = 2$ and $\operatorname{GM}(3) = 2 - \operatorname{rank}\begin{bmatrix} 0 & 2\\ 0 & 0 \end{bmatrix} = 1$. For $3I$, $\operatorname{AM}(3) = \operatorname{GM}(3) = 2$.

> **Theorem 11.7 (multiplicities and diagonalizability)**
>
> (a) For every eigenvalue $\lambda$ of $A$: $1 \le \operatorname{GM}(\lambda) \le \operatorname{AM}(\lambda)$. (b) $A$ is diagonalizable if and only if $\operatorname{GM}(\lambda) = \operatorname{AM}(\lambda)$ for every eigenvalue $\lambda$.

The first inequality in (a) holds because an eigenvalue has at least one eigenvector. The proof of the second inequality goes beyond the lectures, and we give it in full because it uses only tools we already have.

**Proof of $\operatorname{GM} \le \operatorname{AM}$.** Let $\mu$ be an eigenvalue with $\operatorname{GM}(\mu) = g$, and choose a basis $\mathbf{v}_1, \dots, \mathbf{v}_g$ of its eigenspace. Extend it to a basis $\mathbf{v}_1, \dots, \mathbf{v}_n$ of the whole space (Chapter 6) and let $V$ be the invertible matrix with these columns. For $j \le g$, $A\mathbf{v}_j = \mu\mathbf{v}_j$, so column $j$ of $V^{-1}AV$ is $V^{-1}(\mu\mathbf{v}_j) = \mu\mathbf{e}_j$, because $V^{-1}\mathbf{v}_j = \mathbf{e}_j$. Therefore $V^{-1}AV$ has the block form

$$
V^{-1}AV = \begin{bmatrix} \mu I_g & X\\ 0 & Y \end{bmatrix}
$$

for some blocks $X$ and $Y$, where $I_g$ is the $g$ by $g$ identity. Subtracting $\lambda I$ keeps the block triangular form, and the determinant of a block triangular matrix is the product of the determinants of its diagonal blocks (Chapter 10, Exercise 14), so

$$
\det(V^{-1}AV - \lambda I) = (\mu - \lambda)^g\det(Y - \lambda I) .
$$

Similar matrices have the same characteristic polynomial (Section 11.6), so the left side is $\det(A - \lambda I)$. Hence $(\mu - \lambda)^g$ divides the characteristic polynomial of $A$, and $\mu$ is a root at least $g$ times: $\operatorname{AM}(\mu) \ge g$. $\square$

**Proof of (b).** We need one more fact: if we take a basis of each eigenspace and put all these vectors together into one list, the list is independent. Indeed, suppose a combination of them is zero. Group the terms by eigenvalue: the sum becomes $\mathbf{w}_1 + \cdots + \mathbf{w}_m = \mathbf{0}$, where $\mathbf{w}_j$ is the part belonging to the $j$-th eigenvalue and lies in its eigenspace. If some $\mathbf{w}_j$ were nonzero, the nonzero ones would be eigenvectors for different eigenvalues adding up to zero, which Theorem 11.6 forbids. So every $\mathbf{w}_j = \mathbf{0}$, and since each $\mathbf{w}_j$ is a combination of independent basis vectors of one eigenspace, all its coefficients are zero.

So $A$ has exactly $\operatorname{GM}(\lambda_1) + \cdots + \operatorname{GM}(\lambda_m)$ independent eigenvectors, where $\lambda_1, \dots, \lambda_m$ are its different eigenvalues; no independent list of eigenvectors can be longer, since each eigenvector lies in one eigenspace. The algebraic multiplicities add up to $n$, the degree of the characteristic polynomial. By part (a) each $\operatorname{GM} \le \operatorname{AM}$, so the geometric multiplicities add up to $n$ exactly when $\operatorname{GM}(\lambda_j) = \operatorname{AM}(\lambda_j)$ for every $j$. And $n$ independent eigenvectors is what diagonalizability means (Theorem 11.5). $\square$

One convention matters here. If $A$ has complex eigenvalues, its eigenvectors are complex and so is $S$. We still call $A$ diagonalizable: the rotation $Q$ of Section 11.5 has two different eigenvalues $\pm i$, and $Q = S\Lambda S^{-1}$ with $S = \begin{bmatrix} 1 & 1\\ -i & i \end{bmatrix}$ and $\Lambda = \operatorname{diag}(i, -i)$. What Theorem 11.7 rules out is a *shortage* of eigenvectors, not complex numbers.

> **Worked example 11.6: same eigenvalues, different fates**
>
> Both matrices below are triangular with diagonal $2, 2, 3$, so both have $\operatorname{AM}(2) = 2$ and $\operatorname{AM}(3) = 1$:
>
> $D_1 = \begin{bmatrix} 2 & 0 & 1\\ 0 & 2 & 0\\ 0 & 0 & 3 \end{bmatrix}$ and $D_2 = \begin{bmatrix} 2 & 1 & 0\\ 0 & 2 & 0\\ 0 & 0 & 3 \end{bmatrix}$.
>
> **$D_1$.** $D_1 - 2I = \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 0\\ 0 & 0 & 1 \end{bmatrix}$ has rank 1 (rows 1 and 3 are equal, row 2 is zero), so $\operatorname{GM}(2) = 3 - 1 = 2$, with eigenvectors $(1, 0, 0)$ and $(0, 1, 0)$. For $\lambda = 3$, $D_1 - 3I = \begin{bmatrix} -1 & 0 & 1\\ 0 & -1 & 0\\ 0 & 0 & 0 \end{bmatrix}$ gives $x_1 = x_3$ and $x_2 = 0$, so $(1, 0, 1)$. The multiplicities match, so $D_1$ is diagonalizable, with $S = \begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{bmatrix}$ ($\det S = 1$) and $\Lambda = \operatorname{diag}(2, 2, 3)$. Check: $S^{-1} = \begin{bmatrix} 1 & 0 & -1\\ 0 & 1 & 0\\ 0 & 0 & 1 \end{bmatrix}$, $S\Lambda = \begin{bmatrix} 2 & 0 & 3\\ 0 & 2 & 0\\ 0 & 0 & 3 \end{bmatrix}$, and row 1 of $S\Lambda S^{-1}$ is $(2, 0, -2 + 3) = (2, 0, 1)$, the first row of $D_1$; rows 2 and 3 are $(0, 2, 0)$ and $(0, 0, 3)$.
>
> **$D_2$.** $D_2 - 2I = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 0\\ 0 & 0 & 1 \end{bmatrix}$ has rank 2, so $\operatorname{GM}(2) = 1 < 2 = \operatorname{AM}(2)$. The only eigenvectors for $\lambda = 2$ are the multiples of $(1, 0, 0)$, and for $\lambda = 3$ the multiples of $(0, 0, 1)$. Two independent eigenvectors in a three-dimensional space: $D_2$ is not diagonalizable.
>
> **The moral.** The eigenvalues alone cannot decide. The off-diagonal entry that couples the two equal diagonal entries (position $(1, 2)$ in $D_2$) destroys an eigenvector; the entry in position $(1, 3)$ of $D_1$ couples the $2$ with the $3$ and does no harm.

Two warnings complete the picture. First, diagonalizable and invertible are unrelated properties. The matrix $\begin{bmatrix} 1 & 0\\ 0 & 0 \end{bmatrix}$ is already diagonal but singular; $T = \begin{bmatrix} 3 & 2\\ 0 & 3 \end{bmatrix}$ is invertible ($\det T = 9$) but not diagonalizable. Invertibility is about the eigenvalue 0; diagonalizability is about having enough eigenvectors.

> **Limitation: defective matrices sit on a knife edge**
>
> Matrices without enough eigenvectors are rare in a precise sense: change the entries by a tiny random amount and the eigenvalues become distinct, so the new matrix is diagonalizable. That is not good news for computation. Take $\begin{bmatrix} 1 & 1\\ \varepsilon & 1 \end{bmatrix}$. For $\varepsilon = 0$ it is defective, with $\lambda = 1, 1$. For $\varepsilon > 0$ its characteristic polynomial is $(1 - \lambda)^2 - \varepsilon$, so $\lambda = 1 \pm \sqrt{\varepsilon}$, with eigenvectors $(1, \pm\sqrt{\varepsilon})$. With $\varepsilon = 10^{-10}$, a change in one entry of size $10^{-10}$ moves the eigenvalues by $10^{-5}$, a hundred thousand times more, and the two eigenvectors are nearly parallel, so $S$ is nearly singular and $S^{-1}$ is enormous. Beyond the course: this is why numerical software avoids the characteristic polynomial and computes eigenvalues with the QR algorithm, and why the Jordan form of Chapter 15 is a tool for understanding rather than for floating-point computation.

## 11.8 Powers of a matrix and difference equations

### Powers come from the eigenvalues

Now the payoff. If $A = S\Lambda S^{-1}$, then

$$
A^2 = (S\Lambda S^{-1})(S\Lambda S^{-1}) = S\Lambda(S^{-1}S)\Lambda S^{-1} = S\Lambda^2S^{-1},
$$

because $S^{-1}S = I$ in the middle. With $k$ factors, every inner pair $S^{-1}S$ cancels in the same way:

$$
A^k = S\Lambda^kS^{-1}, \qquad \Lambda^k = \begin{bmatrix} \lambda_1^k & & \\ & \ddots & \\ & & \lambda_n^k \end{bmatrix} .
$$

The eigenvectors of $A^k$ are the same as those of $A$, and its eigenvalues are exactly $\lambda_1^k, \dots, \lambda_n^k$, with no others. The same cancellation gives $p(A) = S\,p(\Lambda)\,S^{-1}$ for every polynomial $p$, so the eigenvalues of $p(A)$ are exactly $p(\lambda_1), \dots, p(\lambda_n)$. This completes Theorem 11.3 for diagonalizable matrices. Lecture 22 makes the contrast with $LU$ explicit: a hundred copies of $S\Lambda S^{-1}$ collapse to $S\Lambda^{100}S^{-1}$, and Strang stresses that eigenvalues explain powers of a matrix in a way that no earlier tool could.

### Difference equations: follow each eigenvector

The equation $\mathbf{u}_{k+1} = A\mathbf{u}_k$, with $\mathbf{u}_0$ given, is a **first-order difference equation**, or first-order system: first-order because each step looks back only one step, a system because $\mathbf{u}_k$ is a vector. Its solution is $\mathbf{u}_k = A^k\mathbf{u}_0$, but that formula is only a name for the answer. Lecture 22 and the ZoomNotes give the way to actually compute it: separate $\mathbf{u}_0$ into eigenvectors and follow each eigenvector.

1. Write $\mathbf{u}_0 = c_1\mathbf{x}_1 + \cdots + c_n\mathbf{x}_n$, that is, solve $S\mathbf{c} = \mathbf{u}_0$.
2. Multiply each piece by $\lambda_i^k$: $\mathbf{u}_k = c_1\lambda_1^k\mathbf{x}_1 + c_2\lambda_2^k\mathbf{x}_2 + \cdots + c_n\lambda_n^k\mathbf{x}_n$.

Step 2 is Theorem 11.3(b) applied to each piece, and in matrix language it is $\mathbf{u}_k = S\Lambda^k\mathbf{c} = S\Lambda^kS^{-1}\mathbf{u}_0$, the same formula as $A^k\mathbf{u}_0$. Section 11.1 did exactly this with $c_1 = c_2 = \frac12$. The review lecture for Quiz 2 lists the three jobs that make up "the work": find the eigenvalues, find the eigenvectors, find the $c$'s (18.06, Lecture 24b).

### When do the powers go to zero?

The formula answers a question about the long run immediately. Lecture 22 calls a matrix whose powers go to zero *stable*, and states the condition as a theorem.

> **Theorem 11.8 (stability of powers)**
>
> Let $A$ be diagonalizable with eigenvalues $\lambda_1, \dots, \lambda_n$. Then $A^k$ approaches the zero matrix as $k \to \infty$ if and only if $|\lambda_i| < 1$ for every $i$. Equivalently, every solution of $\mathbf{u}_{k+1} = A\mathbf{u}_k$ tends to $\mathbf{0}$ exactly when all $|\lambda_i| < 1$.
>
> **Proof.** If every $|\lambda_i| < 1$, then $|\lambda_i^k| = |\lambda_i|^k \to 0$ (this holds for complex $\lambda_i$ too, since absolute values multiply), so $\Lambda^k \to 0$; each entry of $A^k = S\Lambda^kS^{-1}$ is a fixed combination of $\lambda_1^k, \dots, \lambda_n^k$, so $A^k \to 0$. Conversely, if some $|\lambda_j| \ge 1$, then $A^k\mathbf{x}_j = \lambda_j^k\mathbf{x}_j$ has length $|\lambda_j|^k\|\mathbf{x}_j\| \ge \|\mathbf{x}_j\| > 0$ for every $k$, so $A^k\mathbf{x}_j$ does not tend to $\mathbf{0}$ and neither does $A^k$. $\square$

The absolute value is essential, as Lecture 22 points out: eigenvalues may be negative or complex, and what matters is their size. For example, $\begin{bmatrix} 0.5 & 0.25\\ 0.25 & 0.5 \end{bmatrix}$ has eigenvalues $0.75$ and $0.25$ (for $(1, 1)$ and $(1, -1)$), so its powers go to zero, while $\begin{bmatrix} 0 & 3\\ 0.5 & 0.5 \end{bmatrix}$ from the next example has $|\lambda| = 1.5$ and $1$, and its powers grow.

Lecture 22 also flags the assumption: the proof used $S$ and $S^{-1}$, so it covers only diagonalizable matrices. What happens without enough eigenvectors? For a 2 by 2 block with a repeated eigenvalue $a$, multiplying out shows

$$
\begin{bmatrix} a & 1\\ 0 & a \end{bmatrix}^k = \begin{bmatrix} a^k & ka^{k-1}\\ 0 & a^k \end{bmatrix} .
$$

(Check $k = 2$: the top right entry is $a\cdot 1 + 1\cdot a = 2a$.) If $|a| < 1$, the entry $ka^{k-1}$ still tends to zero, because the geometric factor $a^{k-1}$ beats the linear factor $k$; the theorem remains true, but the decay can be slow at first (for $a = 0.9$ the entry $k(0.9)^{k-1}$ climbs to almost $3.9$ at $k = 9$ and $k = 10$ before it falls). If $a = 1$, the powers $\begin{bmatrix} 1 & k\\ 0 & 1 \end{bmatrix}$ grow without bound, although $|\lambda| = 1$; a diagonalizable matrix with all $|\lambda_i| = 1$ would keep bounded powers. The stability theorem holds for every square matrix, but the general proof needs the Jordan form of Chapter 15.

### Which eigenvalue wins?

If one eigenvalue is larger in absolute value than all the others, say $|\lambda_1| > |\lambda_i|$ for $i \ge 2$, and $c_1 \neq 0$, then for large $k$

$$
\mathbf{u}_k = \lambda_1^k\Big(c_1\mathbf{x}_1 + c_2\big(\tfrac{\lambda_2}{\lambda_1}\big)^k\mathbf{x}_2 + \cdots\Big) \approx c_1\lambda_1^k\mathbf{x}_1,
$$

because each ratio $(\lambda_i/\lambda_1)^k$ tends to zero. The direction of $\mathbf{u}_k$ approaches the eigenvector $\mathbf{x}_1$, and each step multiplies the size by about $|\lambda_1|$. The eigenvalue of largest absolute value is called *dominant*. (Beyond the course: repeated multiplication followed by rescaling, the *power method*, is a practical way to compute a dominant eigenvector of a huge matrix; Chapter 12 meets it again in the ranking of web pages.)

> **Worked example 11.7: a population with two age classes (Beyond the course: an application)**
>
> A species has juveniles and adults, counted once a year in thousands as $\mathbf{u}_k = (j_k, a_k)$. Each adult produces 3 juveniles that are counted the next year; half of the juveniles survive to become adults; half of the adults survive another year. So $j_{k+1} = 3a_k$ and $a_{k+1} = \frac12 j_k + \frac12 a_k$, that is, $\mathbf{u}_{k+1} = A\mathbf{u}_k$ with $A = \begin{bmatrix} 0 & 3\\ 1/2 & 1/2 \end{bmatrix}$. (Ecologists call matrices of this kind Leslie matrices.) Start with 10 thousand adults and no juveniles: $\mathbf{u}_0 = (0, 10)$.
>
> **Eigenvalues.** $\det(A - \lambda I) = (-\lambda)(\frac12 - \lambda) - \frac32 = \lambda^2 - \frac12\lambda - \frac32 = (\lambda - \frac32)(\lambda + 1)$. So $\lambda_1 = \frac32$ and $\lambda_2 = -1$. Checks: $\frac32 - 1 = \frac12 = \operatorname{tr} A$ and $\frac32\cdot(-1) = -\frac32 = \det A$.
>
> **Eigenvectors.** For $\frac32$: $A - \frac32I = \begin{bmatrix} -3/2 & 3\\ 1/2 & -1 \end{bmatrix}$ gives $x_1 = 2x_2$, so $\mathbf{x}_1 = (2, 1)$; check $A(2, 1) = (3, \frac32) = \frac32(2, 1)$. For $-1$: $A + I = \begin{bmatrix} 1 & 3\\ 1/2 & 3/2 \end{bmatrix}$ gives $x_1 = -3x_2$, so $\mathbf{x}_2 = (3, -1)$; check $A(3, -1) = (-3, 1)$.
>
> **The c's.** Solve $c_1(2, 1) + c_2(3, -1) = (0, 10)$: $2c_1 + 3c_2 = 0$ and $c_1 - c_2 = 10$. Substituting $c_1 = 10 + c_2$ into the first gives $20 + 5c_2 = 0$, so $c_2 = -4$ and $c_1 = 6$.
>
> **The solution.** $\mathbf{u}_k = 6\left(\frac32\right)^k(2, 1) - 4(-1)^k(3, -1)$. Check against direct multiplication: $\mathbf{u}_1 = 9(2, 1) + 4(3, -1) = (30, 5)$, and indeed $j_1 = 3\cdot 10 = 30$, $a_1 = 0 + 5 = 5$. Next, $\mathbf{u}_2 = 13.5(2, 1) - 4(3, -1) = (15, 17.5)$, and directly $j_2 = 3\cdot 5 = 15$, $a_2 = 15 + 2.5 = 17.5$.
>
> **The long run.** The dominant eigenvalue $\frac32$ says the population eventually grows by 50% a year, and the eigenvector $(2, 1)$ says it settles into two juveniles for every adult. The term with $\lambda_2 = -1$ never shrinks, but it flips sign every year and becomes negligible compared with the growing term: its relative size is $\left(\frac{2}{3}\right)^k$ times a constant.

<!-- visual:f11-4 -->

Figure f11-4 shows how the population approaches its stable proportions. It plots the ratio $j_k/a_k$ of juveniles to adults for $k = 0, \dots, 14$: $0, 6, 0.857, 3.23, 1.42, 2.48, \dots$. The points jump above and below the dashed line at height 2, the ratio given by the eigenvector, because the $(-1)^k$ term alternates in sign; and they close in on it because that term's share shrinks like $(2/3)^k$. The eigenvalue $-1$ explains the zigzag; the ratio $|\lambda_2/\lambda_1| = 2/3$ explains how fast it dies out.

Beyond the course, the same mathematics runs through many subjects. Powers of matrices model populations, the spread of a rumour through groups, the long-run behaviour of numerical methods (a method is stable when the eigenvalues of its step matrix stay inside the unit circle, as Chapter 12 shows with Problem Set 8), and the probabilities of a Markov chain (Chapter 12). In every case the questions are the same: which eigenvalue dominates, and what is its eigenvector?

## 11.9 Fibonacci numbers and the golden ratio

Lecture 22 ends with the most famous difference equation of all. The **Fibonacci numbers** start with $F_0 = 0$ and $F_1 = 1$, and each later one is the sum of the two before it:

$$
F_{k+2} = F_{k+1} + F_k: \qquad 0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ \dots
$$

Strang asks two questions: what is $F_{100}$, and how fast are the numbers growing? The answer to both lies in an eigenvalue.

**From a second-order equation to a first-order system.** The rule looks back two steps, so it is not yet of the form $\mathbf{u}_{k+1} = A\mathbf{u}_k$. The trick from Lecture 22 is to make the unknown a vector, $\mathbf{u}_k = (F_{k+1}, F_k)$, and to add the trivial equation $F_{k+1} = F_{k+1}$:

$$
\begin{aligned} F_{k+2} &= F_{k+1} + F_k\\ F_{k+1} &= F_{k+1} \end{aligned} \qquad\text{is}\qquad \mathbf{u}_{k+1} = \begin{bmatrix} 1 & 1\\ 1 & 0 \end{bmatrix}\mathbf{u}_k, \qquad \mathbf{u}_0 = \begin{bmatrix} 1\\ 0 \end{bmatrix} .
$$

A single equation of second order has become a system of first order with two unknowns; Strang compares it with rewriting a second-order differential equation as a first-order system, which is exactly what Chapter 12 will do.

**Eigenvalues.** For $A = \begin{bmatrix} 1 & 1\\ 1 & 0 \end{bmatrix}$, the trace is 1 and the determinant is $-1$, so the eigenvalues add to 1 and multiply to $-1$, and

$$
\det(A - \lambda I) = (1 - \lambda)(-\lambda) - 1 = \lambda^2 - \lambda - 1 = 0 \qquad\Longrightarrow\qquad \lambda = \frac{1 \pm \sqrt{5}}{2} .
$$

Lecture 22 points out that the Fibonacci rule itself reappears in the polynomial: $F_{k+2} - F_{k+1} - F_k = 0$ and $\lambda^2 - \lambda - 1 = 0$ have the same coefficients. Numerically, $\lambda_1 = (1 + \sqrt5)/2 \approx 1.618$, the **golden ratio**, often written $\varphi$, and $\lambda_2 = (1 - \sqrt5)/2 \approx -0.618$. The two eigenvalues are different, so $A$ is diagonalizable (Theorem 11.6); and since $A$ is symmetric, Strang notes, its eigenvalues were bound to be real (Chapter 13).

**Eigenvectors.** Lecture 22 spots them directly: $\mathbf{x} = (\lambda, 1)$. Indeed $(A - \lambda I)(\lambda, 1) = ((1 - \lambda)\lambda + 1,\ \lambda - \lambda) = (-(\lambda^2 - \lambda - 1),\ 0) = (0, 0)$ whenever $\lambda$ is a root. So $\mathbf{x}_1 = (\lambda_1, 1)$ and $\mathbf{x}_2 = (\lambda_2, 1)$.

**The c's.** We need $\mathbf{u}_0 = (1, 0) = c_1\mathbf{x}_1 + c_2\mathbf{x}_2$. The difference $\mathbf{x}_1 - \mathbf{x}_2 = (\lambda_1 - \lambda_2, 0) = (\sqrt5, 0)$, so $(1, 0) = \frac{1}{\sqrt5}(\mathbf{x}_1 - \mathbf{x}_2)$: $c_1 = 1/\sqrt5$ and $c_2 = -1/\sqrt5$.

**The formula.** Following each eigenvector, $\mathbf{u}_k = \frac{1}{\sqrt5}\left(\lambda_1^k\mathbf{x}_1 - \lambda_2^k\mathbf{x}_2\right)$. The second component of $\mathbf{u}_k$ is $F_k$, and the second components of $\mathbf{x}_1$ and $\mathbf{x}_2$ are both 1, so

$$
F_k = \frac{1}{\sqrt5}\left[\left(\frac{1 + \sqrt5}{2}\right)^k - \left(\frac{1 - \sqrt5}{2}\right)^k\right] .
$$

The square roots must cancel for every $k$, since $F_k$ is a whole number. Test $k = 2$: $\lambda_1^2 - \lambda_2^2 = (\lambda_1 - \lambda_2)(\lambda_1 + \lambda_2) = \sqrt5\cdot 1$, so $F_2 = 1$. (Beyond the course: this formula is usually called Binet's formula.)

> **Worked example 11.8: how big is F₁₀₀?**
>
> **The size.** Since $|\lambda_2| \approx 0.618 < 1$, the second term shrinks fast. Already at $k = 0$ it is $1/\sqrt5 \approx 0.447 < \frac12$, and it only gets smaller, so $F_k$ is always the whole number nearest to $\lambda_1^k/\sqrt5$. For $k = 5$: $\lambda_1^5 \approx 11.090$, and $11.090/2.236 \approx 4.960$, whose nearest whole number is $F_5 = 5$.
>
> **The answer for $k = 100$.** $\lambda_1^{100}/\sqrt5 \approx 3.54\times 10^{20}$, and rounding gives the exact value $F_{100} = 354224848179261915075$, which you can confirm with exact integer arithmetic by running the recurrence a hundred times or by computing the $(1, 2)$ entry of $A^{100}$. The neglected term $\lambda_2^{100}/\sqrt5$ is about $5.6\times 10^{-22}$, far too small to affect the rounding.
>
> **The growth rate.** Lecture 22's second question, how fast the numbers grow, has the answer: by a factor of about $1.618$ per step. Indeed $F_{k+1}/F_k \to \lambda_1$, because $F_{k+1}/F_k = (\lambda_1^{k+1} - \lambda_2^{k+1})/(\lambda_1^k - \lambda_2^k)$ and the $\lambda_2$ terms become negligible. The ratios $1, 2, 1.5, 1.667, 1.6, 1.625, 1.615, 1.619, \dots$ (from $F_2/F_1$ on) close in on $1.618$ from alternate sides, for the same reason as the zigzag in Figure f11-4: $\lambda_2$ is negative.

<!-- visual:f11-5 -->

Figure f11-5 shows the vectors $\mathbf{u}_k = (F_{k+1}, F_k)$ for $k = 0, \dots, 6$ as points in the plane, together with the two eigenvector lines. The points $(1, 0), (1, 1), (2, 1), (3, 2), (5, 3), (8, 5), (13, 8)$ lie alternately below and above the line through $(\varphi, 1)$, whose slope is $1/\varphi \approx 0.618$, and their distance from it, measured along the other eigenvector, shrinks by the factor $|\lambda_2| \approx 0.618$ at each step while the points themselves move outwards by the factor $\varphi$. In the long run all Fibonacci vectors point along the dominant eigenvector, which is why the ratio of consecutive Fibonacci numbers approaches the golden ratio.

Strang closes Lecture 22 by repeating the idea rather than the formula: when a system evolves by a first-order rule from a starting vector, find the eigenvalues and eigenvectors, expand the start in eigenvectors, and follow each one separately. The eigenvalues alone already tell you whether the solution blows up or goes to zero. Chapter 12 applies the same idea to systems that move continuously in time, where $\lambda^k$ will become $e^{\lambda t}$.

## 11.10 Exercises

The exercises move from checking the definition to proofs and applications. Exercises 3, 4, 5, 9, 15 and 16 are adapted from 18.06 problem sets and exams, as listed in the Sources.

1. Let $A = \begin{bmatrix} 1 & 4\\ 2 & 3 \end{bmatrix}$. Which of the vectors $(1, 1)$, $(2, -1)$, $(1, -1)$ and $(0, 0)$ are eigenvectors of $A$, and for which eigenvalues? Check your eigenvalues against the trace and the determinant.
2. Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 5 & 4\\ 1 & 2 \end{bmatrix}$. Then, without computing any new determinant, give the eigenvalues of $A^2$, $A^{-1}$, $A + 2I$ and $A^2 - 7A$. What do you notice about the last one?
3. Find the eigenvalues of $U = \begin{bmatrix} 2 & 7 & 1\\ 0 & -1 & 4\\ 0 & 0 & 5 \end{bmatrix}$, of $B = \begin{bmatrix} 0 & 0 & 2\\ 0 & 1 & 0\\ 8 & 0 & 0 \end{bmatrix}$, and of the 3 by 3 matrix $C$ with every entry equal to 3. Give an eigenvector for each eigenvalue of $B$ and $C$.
4. Let $\mathbf{u}$ be a unit vector in $\mathbb{R}^n$ and $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$. (a) Show that $H^2 = I$ and that $H$ is symmetric, so $H$ is orthogonal. (b) Show that $\mathbf{u}$ is an eigenvector and find its eigenvalue. (c) Show that every nonzero $\mathbf{v}$ perpendicular to $\mathbf{u}$ is an eigenvector, find the eigenvalue and its multiplicity, and decide whether $H$ is diagonalizable. (d) Compute the trace of $H$ in two ways. (e) Write out $H$ for $\mathbf{u} = \frac13(2, 2, 1)$ and check (d).
5. A 3 by 3 matrix $B$ has eigenvalues $0$, $1$ and $3$. (a) What is the rank of $B$? (b) What is $\det(B^{\mathsf T}B)$? (c) What are the eigenvalues of $(B^2 + I)^{-1}$? (d) What is the trace of $B + 2I$? (e) Do the eigenvalues of $B$ determine the eigenvalues of $B^{\mathsf T}B$?
6. Suppose $A = S\Lambda_1S^{-1}$ and $M = S\Lambda_2S^{-1}$ with the same invertible $S$ and diagonal matrices $\Lambda_1 = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$, $\Lambda_2 = \operatorname{diag}(\mu_1, \dots, \mu_n)$. (a) Prove that $AM = MA$, and that $A + M$ and $AM$ have the eigenvalues $\lambda_i + \mu_i$ and $\lambda_i\mu_i$. (b) Take $S = \begin{bmatrix} 1 & 1\\ 1 & -2 \end{bmatrix}$, $\Lambda_1 = \operatorname{diag}(5, 2)$ (so $A$ is the matrix $B$ of this chapter) and $\Lambda_2 = \operatorname{diag}(1, -1)$. Compute $M$ and check the eigenvalues of $A + M$ with the trace and the determinant.
7. Let $A = \begin{bmatrix} 1 & -1\\ 1 & 1 \end{bmatrix}$. (a) Find its eigenvalues and eigenvectors, and the absolute value and angle of each eigenvalue. (b) Show that $A = \sqrt2\,R_{45^\circ}$, a rotation followed by a stretch, and connect this with (a). (c) Use the eigenvalues to show that $A^8 = 16I$. (d) Show that $A^4 = -4I$, so that every nonzero vector is an eigenvector of $A^4$ although $A$ has no real eigenvector.
8. For the matrix $A = \begin{bmatrix} 5 & 4\\ 1 & 2 \end{bmatrix}$ of Exercise 2, find $S$, $\Lambda$ and $S^{-1}$, and a formula for every entry of $A^k$. Check it for $k = 1$ and $k = 2$, and find the limit of $A^k/6^k$ as $k \to \infty$.
9. Describe all matrices $S$ that diagonalize $A = \begin{bmatrix} 3 & 0\\ 2 & 1 \end{bmatrix}$. Then describe all matrices that diagonalize $A^{-1}$.
10. For each matrix find the algebraic and geometric multiplicity of every eigenvalue and decide whether it is diagonalizable: $E = \begin{bmatrix} 4 & 1 & 0\\ 0 & 4 & 0\\ 0 & 0 & 4 \end{bmatrix}$, $F = \begin{bmatrix} 4 & 0 & 1\\ 0 & 4 & 0\\ 0 & 0 & 5 \end{bmatrix}$, and $G = \begin{bmatrix} 2 & c\\ 0 & 2 \end{bmatrix}$ (for which numbers $c$?).
11. (a) Prove that if $A^2 = A$, every eigenvalue of $A$ is $0$ or $1$, and that if $A^2 = I$, every eigenvalue is $1$ or $-1$. (b) Prove that $A$ and $A^{\mathsf T}$ have the same eigenvalues. (c) Show by the example $A = \begin{bmatrix} 1 & 1\\ 0 & 2 \end{bmatrix}$ that $A$ and $A^{\mathsf T}$ need not have the same eigenvectors.
12. The numbers $G_0 = 0$, $G_1 = 1$, $G_{k+2} = G_{k+1} + 2G_k$ start $0, 1, 1, 3, 5, \dots$. Write the rule as $\mathbf{u}_{k+1} = A\mathbf{u}_k$, find the eigenvalues and eigenvectors of $A$, and derive a formula for $G_k$. Use it to find $G_{10}$ and the limit of $G_{k+1}/G_k$.
13. For which real numbers $s$ do the powers of $A = \begin{bmatrix} 1/2 & s\\ s & 1/2 \end{bmatrix}$ approach the zero matrix? What happens to $A^k$ when $s = \frac12$?
14. (Beyond the course: an application.) Juveniles and adults of a species, in thousands, satisfy $j_{k+1} = fa_k$ and $a_{k+1} = \frac14 j_k + \frac12 a_k$, where $f$ is the number of young per adult. (a) For $f = 2$, find the eigenvalues and eigenvectors, the solution starting from $\mathbf{u}_0 = (0, 30)$, and its limit. (b) For which values of $f > 0$ does the population eventually grow?
15. For $B = \begin{bmatrix} 4 & 1\\ 2 & 3 \end{bmatrix}$, write $B = 5\mathbf{x}_1\mathbf{y}_1^{\mathsf T} + 2\mathbf{x}_2\mathbf{y}_2^{\mathsf T}$, where $\mathbf{x}_1, \mathbf{x}_2$ are the columns of $S$ and $\mathbf{y}_1^{\mathsf T}, \mathbf{y}_2^{\mathsf T}$ are the rows of $S^{-1}$ (Worked example 11.5). Check the sum, and check that $\mathbf{y}_1$ and $\mathbf{y}_2$ are eigenvectors of $B^{\mathsf T}$.
16. Let $J$ be the $n$ by $n$ matrix of all ones. (a) Find the eigenvalues and eigenvectors of $J$. (b) Find the eigenvalues and the determinant of $aI + bJ$. (c) Check (b) against $\det(I + J) = n + 1$ from Chapter 10 (Exercise 9) and against the matrix $I - J$. (d) For $n = 3$, find two perpendicular eigenvectors of $I - J$ with eigenvalue 1.
17. (Beyond the course: the Cayley-Hamilton theorem.) (a) Show by multiplying out that every 2 by 2 matrix satisfies $A^2 - (\operatorname{tr}A)A + (\det A)I = 0$. (b) Show that if $A$ is diagonalizable and $p(\lambda) = \det(A - \lambda I)$, then $p(A)$ is the zero matrix. (c) Use (a) to find $B^{-1}$ and $B^3$ for $B = \begin{bmatrix} 4 & 1\\ 2 & 3 \end{bmatrix}$ without inverting or multiplying three matrices, and check $B^3$ with its eigenvalues.

### Solutions

> **Solution 11.1**
>
> Multiply each vector by $A$. $A(1, 1) = (1 + 4, 2 + 3) = (5, 5) = 5(1, 1)$: an eigenvector with $\lambda = 5$. $A(2, -1) = (2 - 4, 4 - 3) = (-2, 1) = -1\cdot(2, -1)$: an eigenvector with $\lambda = -1$. $A(1, -1) = (1 - 4, 2 - 3) = (-3, -1)$; a multiple $c(1, -1)$ would need $c = -3$ from the first component and $c = 1$ from the second, which is impossible, so $(1, -1)$ is not an eigenvector. The zero vector is never an eigenvector, by definition. A 2 by 2 matrix has two eigenvalues, so they are $5$ and $-1$. Checks: $5 + (-1) = 4 = 1 + 3 = \operatorname{tr}A$, and $5\cdot(-1) = -5 = 1\cdot 3 - 4\cdot 2 = \det A$.

> **Solution 11.2**
>
> $\det(A - \lambda I) = (5 - \lambda)(2 - \lambda) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1)$. For $\lambda = 6$: $A - 6I = \begin{bmatrix} -1 & 4\\ 1 & -4 \end{bmatrix}$, so $x_1 = 4x_2$ and $\mathbf{x}_1 = (4, 1)$; check $A(4, 1) = (24, 6) = 6(4, 1)$. For $\lambda = 1$: $A - I = \begin{bmatrix} 4 & 4\\ 1 & 1 \end{bmatrix}$, so $x_1 = -x_2$ and $\mathbf{x}_2 = (1, -1)$; check $A(1, -1) = (1, -1)$.
>
> By Theorem 11.3, with the same eigenvectors: $A^2$ has $36$ and $1$; $A^{-1}$ has $\frac16$ and $1$; $A + 2I$ has $8$ and $3$; and $A^2 - 7A = p(A)$ with $p(\lambda) = \lambda^2 - 7\lambda$ has $p(6) = 36 - 42 = -6$ and $p(1) = 1 - 7 = -6$.
>
> Both eigenvalues of $A^2 - 7A$ are $-6$, and it has the two independent eigenvectors of $A$, so it is diagonalizable with $\Lambda = -6I$: $A^2 - 7A = S(-6I)S^{-1} = -6I$. Directly: $A^2 = \begin{bmatrix} 29 & 28\\ 7 & 8 \end{bmatrix}$ and $7A = \begin{bmatrix} 35 & 28\\ 7 & 14 \end{bmatrix}$, whose difference is $\begin{bmatrix} -6 & 0\\ 0 & -6 \end{bmatrix}$. In other words $A^2 - 7A + 6I = 0$: the matrix satisfies its own characteristic equation (Exercise 17).

> **Solution 11.3**
>
> $U$ is triangular, so its eigenvalues are its diagonal entries $2$, $-1$, $5$.
>
> For $B$, expand $\det(B - \lambda I)$ along row 2, whose only nonzero entry is $1 - \lambda$ in position $(2, 2)$ (sign $+$): $\det(B - \lambda I) = (1 - \lambda)\det\begin{bmatrix} -\lambda & 2\\ 8 & -\lambda \end{bmatrix} = (1 - \lambda)(\lambda^2 - 16)$. The eigenvalues are $1$, $4$ and $-4$. Checks: $1 + 4 - 4 = 1 = \operatorname{tr}B$; and $\det B = 1\cdot(0 - 16) = -16 = 1\cdot 4\cdot(-4)$. Eigenvectors: $(0, 1, 0)$ for $1$, since $B(0, 1, 0) = (0, 1, 0)$; $(1, 0, 2)$ for $4$, since $B(1, 0, 2) = (4, 0, 8)$; $(1, 0, -2)$ for $-4$, since $B(1, 0, -2) = (-4, 0, 8)$.
>
> For $C$: $C\mathbf{x} = 3(x_1 + x_2 + x_3)(1, 1, 1)$. Every vector whose components add to zero is sent to $\mathbf{0}$, so $\lambda = 0$ has the two-dimensional eigenspace spanned by $(1, -1, 0)$ and $(1, 0, -1)$. The trace is $9$, so the third eigenvalue is $9 - 0 - 0 = 9$, and $C(1, 1, 1) = (9, 9, 9)$ confirms the eigenvector $(1, 1, 1)$. The eigenvalues are $9, 0, 0$; a rank-one matrix has only one nonzero eigenvalue.

> **Solution 11.4**
>
> (a) $H^2 = (I - 2\mathbf{u}\mathbf{u}^{\mathsf T})(I - 2\mathbf{u}\mathbf{u}^{\mathsf T}) = I - 4\mathbf{u}\mathbf{u}^{\mathsf T} + 4\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{u})\mathbf{u}^{\mathsf T} = I - 4\mathbf{u}\mathbf{u}^{\mathsf T} + 4\mathbf{u}\mathbf{u}^{\mathsf T} = I$, using $\mathbf{u}^{\mathsf T}\mathbf{u} = 1$. Also $(\mathbf{u}\mathbf{u}^{\mathsf T})^{\mathsf T} = \mathbf{u}\mathbf{u}^{\mathsf T}$, so $H^{\mathsf T} = H$, and then $H^{\mathsf T}H = H^2 = I$: $H$ is orthogonal.
>
> (b) $H\mathbf{u} = \mathbf{u} - 2\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{u}) = \mathbf{u} - 2\mathbf{u} = -\mathbf{u}$, so $\lambda = -1$.
>
> (c) If $\mathbf{u}^{\mathsf T}\mathbf{v} = 0$ then $H\mathbf{v} = \mathbf{v} - 2\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{v}) = \mathbf{v}$, so $\lambda = 1$. The vectors perpendicular to $\mathbf{u}$ form a subspace of dimension $n - 1$ (the null space of the 1 by $n$ matrix $\mathbf{u}^{\mathsf T}$), so $\operatorname{GM}(1) = n - 1$. A basis of it, together with $\mathbf{u}$, gives $n$ independent eigenvectors ($\mathbf{u}$ is not perpendicular to itself), so $H$ is diagonalizable, and its eigenvalues are $-1$ once and $1$ repeated $n - 1$ times. Geometrically, $H$ is the mirror reflection across the plane perpendicular to $\mathbf{u}$.
>
> (d) The $(i, i)$ entry of $\mathbf{u}\mathbf{u}^{\mathsf T}$ is $u_i^2$, so $H_{ii} = 1 - 2u_i^2$ and $\operatorname{tr}H = n - 2(u_1^2 + \cdots + u_n^2) = n - 2$. The eigenvalues add to $-1 + (n - 1) = n - 2$ as well.
>
> (e) $\mathbf{u}\mathbf{u}^{\mathsf T} = \frac19\begin{bmatrix} 4 & 4 & 2\\ 4 & 4 & 2\\ 2 & 2 & 1 \end{bmatrix}$, so $H = \frac19\begin{bmatrix} 1 & -8 & -4\\ -8 & 1 & -4\\ -4 & -4 & 7 \end{bmatrix}$. Its trace is $(1 + 1 + 7)/9 = 1 = 3 - 2$, and its determinant is the product of the eigenvalues, $(-1)\cdot 1\cdot 1 = -1$.

> **Solution 11.5**
>
> (a) The three eigenvalues are different, so $B$ is diagonalizable: $B = S\Lambda S^{-1}$ with $\Lambda = \operatorname{diag}(0, 1, 3)$. Multiplying by invertible matrices does not change the rank, so $\operatorname{rank}B = \operatorname{rank}\Lambda = 2$.
>
> (b) $\det(B^{\mathsf T}B) = \det B^{\mathsf T}\det B = (\det B)^2 = (0\cdot 1\cdot 3)^2 = 0$.
>
> (c) $B^2 + I$ has eigenvalues $0 + 1$, $1 + 1$, $9 + 1$, that is $1, 2, 10$ (Theorem 11.3(d)); none is zero, so it is invertible, and its inverse has eigenvalues $1$, $\frac12$, $\frac1{10}$.
>
> (d) $B + 2I$ has eigenvalues $2, 3, 5$, so its trace is $10$.
>
> (e) No. $B = \operatorname{diag}(0, 1, 3)$ gives $B^{\mathsf T}B = \operatorname{diag}(0, 1, 9)$ with eigenvalues $0, 1, 9$. But $B = \begin{bmatrix} 0 & 1 & 0\\ 0 & 1 & 0\\ 0 & 0 & 3 \end{bmatrix}$ is triangular with the same eigenvalues $0, 1, 3$, and $B^{\mathsf T}B = \begin{bmatrix} 0 & 0 & 0\\ 0 & 2 & 0\\ 0 & 0 & 9 \end{bmatrix}$, with eigenvalues $0, 2, 9$.

> **Solution 11.6**
>
> (a) $AM = S\Lambda_1S^{-1}S\Lambda_2S^{-1} = S\Lambda_1\Lambda_2S^{-1}$ and $MA = S\Lambda_2\Lambda_1S^{-1}$. Diagonal matrices commute, because $\Lambda_1\Lambda_2$ and $\Lambda_2\Lambda_1$ are both $\operatorname{diag}(\lambda_1\mu_1, \dots, \lambda_n\mu_n)$; so $AM = MA$. Also $A + M = S(\Lambda_1 + \Lambda_2)S^{-1}$. By Theorem 11.5, $A + M$ and $AM$ are diagonalized by the same $S$, with eigenvalues $\lambda_i + \mu_i$ and $\lambda_i\mu_i$. (The matrices $N_1, N_2$ of Section 11.5 do not share eigenvectors, which is why the rule failed there.)
>
> (b) $S\Lambda_2 = \begin{bmatrix} 1 & -1\\ 1 & 2 \end{bmatrix}$, and multiplying by $S^{-1} = \begin{bmatrix} 2/3 & 1/3\\ 1/3 & -1/3 \end{bmatrix}$ gives rows $(\frac23 - \frac13, \frac13 + \frac13) = (\frac13, \frac23)$ and $(\frac23 + \frac23, \frac13 - \frac23) = (\frac43, -\frac13)$. So $M = \frac13\begin{bmatrix} 1 & 2\\ 4 & -1 \end{bmatrix}$; check $M(1, 1) = (1, 1)$ and $M(1, -2) = (-1, 2)$. Then $A + M = \frac13\begin{bmatrix} 13 & 5\\ 10 & 8 \end{bmatrix}$, with trace $\frac{21}{3} = 7 = 6 + 1$ and determinant $\frac{104 - 50}{9} = 6 = 6\cdot 1$: the eigenvalues are $5 + 1 = 6$ and $2 - 1 = 1$, as predicted.

> **Solution 11.7**
>
> (a) The trace is 2 and the determinant is 2, so $\lambda^2 - 2\lambda + 2 = 0$ and $\lambda = \frac{2 \pm \sqrt{4 - 8}}{2} = 1 \pm i$. For $\lambda = 1 + i$ the shortcut $(b, \lambda - a)$ gives $(-1, i)$, or $(1, -i)$ after multiplying by $-1$. Check: $A(1, -i) = (1 + i, 1 - i)$ and $(1 + i)(1, -i) = (1 + i, -i - i^2) = (1 + i, 1 - i)$. By Theorem 11.4, $\lambda = 1 - i$ has the eigenvector $(1, i)$. Both eigenvalues have absolute value $\sqrt{1 + 1} = \sqrt2$, and their angles are $+45^\circ$ and $-45^\circ$.
>
> (b) $R_{45^\circ} = \begin{bmatrix} \cos 45^\circ & -\sin 45^\circ \\ \sin 45^\circ & \cos 45^\circ \end{bmatrix} = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1\\ 1 & 1 \end{bmatrix}$, so $A = \sqrt2\,R_{45^\circ}$: turn by $45^\circ$, then stretch by $\sqrt2$. The eigenvalues of $R_{45^\circ}$ are $e^{\pm i\pi/4}$, and multiplying by $\sqrt2$ multiplies them by $\sqrt2$: absolute value $\sqrt2$, angle $\pm 45^\circ$, as in (a).
>
> (c) The eigenvalues are different, so $A = S\Lambda S^{-1}$ and $A^8 = S\Lambda^8S^{-1}$. Now $(1 + i)^2 = 1 + 2i + i^2 = 2i$, so $(1 + i)^8 = (2i)^4 = 16i^4 = 16$; likewise $(1 - i)^2 = -2i$ and $(1 - i)^8 = 16$. So $\Lambda^8 = 16I$ and $A^8 = S(16I)S^{-1} = 16I$. Geometrically: eight turns of $45^\circ$ make a full turn, and $(\sqrt2)^8 = 16$.
>
> (d) $(1 \pm i)^4 = (\pm 2i)^2 = -4$, so $\Lambda^4 = -4I$ and $A^4 = -4I$. Then $A^4\mathbf{x} = -4\mathbf{x}$ for every $\mathbf{x}$: every nonzero vector is an eigenvector of $A^4$, while $A$ itself turns every real vector by $45^\circ$.

> **Solution 11.8**
>
> From Solution 11.2, $S = \begin{bmatrix} 4 & 1\\ 1 & -1 \end{bmatrix}$ and $\Lambda = \operatorname{diag}(6, 1)$. Then $\det S = -4 - 1 = -5$ and $S^{-1} = \frac{1}{-5}\begin{bmatrix} -1 & -1\\ -1 & 4 \end{bmatrix} = \frac15\begin{bmatrix} 1 & 1\\ 1 & -4 \end{bmatrix}$. Next $S\Lambda^k = \begin{bmatrix} 4\cdot 6^k & 1\\ 6^k & -1 \end{bmatrix}$, and multiplying by $S^{-1}$,
>
> $A^k = \frac15\begin{bmatrix} 4\cdot 6^k + 1 & 4\cdot 6^k - 4\\ 6^k - 1 & 6^k + 4 \end{bmatrix}$.
>
> For $k = 1$: $\frac15(25, 20, 5, 10)$ gives $\begin{bmatrix} 5 & 4\\ 1 & 2 \end{bmatrix} = A$. For $k = 2$: $\frac15(145, 140, 35, 40)$ gives $\begin{bmatrix} 29 & 28\\ 7 & 8 \end{bmatrix}$, which is $A^2$ (Solution 11.2). Dividing by $6^k$ and letting $k \to \infty$ kills the terms without $6^k$: $A^k/6^k \to \frac15\begin{bmatrix} 4 & 4\\ 1 & 1 \end{bmatrix}$. This limit is $\mathbf{x}_1\mathbf{y}_1^{\mathsf T}$, the eigenvector $(4, 1)$ times the first row $\frac15(1, 1)$ of $S^{-1}$: in the long run only the dominant term survives.

> **Solution 11.9**
>
> $A$ is triangular, so its eigenvalues are $3$ and $1$. For $\lambda = 3$: $A - 3I = \begin{bmatrix} 0 & 0\\ 2 & -2 \end{bmatrix}$ gives $x_1 = x_2$, eigenvector $(1, 1)$. For $\lambda = 1$: $A - I = \begin{bmatrix} 2 & 0\\ 2 & 0 \end{bmatrix}$ gives $x_1 = 0$, eigenvector $(0, 1)$. By Theorem 11.5, $S$ diagonalizes $A$ exactly when its columns are independent eigenvectors, so the possibilities are $S = \begin{bmatrix} a & 0\\ a & b \end{bmatrix}$ (with $\Lambda = \operatorname{diag}(3, 1)$) and $S = \begin{bmatrix} 0 & a\\ b & a \end{bmatrix}$ (with $\Lambda = \operatorname{diag}(1, 3)$), for any numbers $a \neq 0$ and $b \neq 0$. $A^{-1}$ has the same eigenvectors, with eigenvalues $\frac13$ and $1$ (Theorem 11.3(c)), so exactly the same matrices $S$ diagonalize $A^{-1}$.

> **Solution 11.10**
>
> $E$: triangular with diagonal $4, 4, 4$, so $\operatorname{AM}(4) = 3$. $E - 4I = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0 \end{bmatrix}$ has rank 1, so $\operatorname{GM}(4) = 2$, with eigenvectors $(1, 0, 0)$ and $(0, 0, 1)$. Since $2 < 3$, $E$ is not diagonalizable.
>
> $F$: diagonal $4, 4, 5$, so $\operatorname{AM}(4) = 2$ and $\operatorname{AM}(5) = 1$. $F - 4I = \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 0\\ 0 & 0 & 1 \end{bmatrix}$ has rank 1, so $\operatorname{GM}(4) = 2$ (eigenvectors $(1, 0, 0)$, $(0, 1, 0)$), and $\operatorname{GM}(5) = 1$ (from $F - 5I$, eigenvector $(1, 0, 1)$). All multiplicities match, so $F$ is diagonalizable.
>
> $G$: $\operatorname{AM}(2) = 2$, and $G - 2I = \begin{bmatrix} 0 & c\\ 0 & 0 \end{bmatrix}$. If $c \neq 0$ its rank is 1, $\operatorname{GM}(2) = 1$, and $G$ is not diagonalizable. If $c = 0$, then $G = 2I$, which is already diagonal. So $G$ is diagonalizable only for $c = 0$.

> **Solution 11.11**
>
> (a) Let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$. Then $A^2\mathbf{x} = \lambda^2\mathbf{x}$. If $A^2 = A$, then $\lambda^2\mathbf{x} = \lambda\mathbf{x}$, so $(\lambda^2 - \lambda)\mathbf{x} = \mathbf{0}$; since $\mathbf{x} \neq \mathbf{0}$, $\lambda^2 - \lambda = \lambda(\lambda - 1) = 0$, so $\lambda = 0$ or $1$. (This is how the Quiz 3 review shows that projections have only these eigenvalues.) If $A^2 = I$, then $\lambda^2\mathbf{x} = \mathbf{x}$, so $\lambda^2 = 1$ and $\lambda = \pm 1$.
>
> (b) $A^{\mathsf T} - \lambda I = (A - \lambda I)^{\mathsf T}$, and a matrix and its transpose have the same determinant (Chapter 10, Property 10). So $\det(A^{\mathsf T} - \lambda I) = \det(A - \lambda I)$ for every $\lambda$: the same characteristic polynomial, hence the same eigenvalues with the same multiplicities.
>
> (c) $A = \begin{bmatrix} 1 & 1\\ 0 & 2 \end{bmatrix}$ has eigenvalues $1, 2$. Eigenvectors of $A$: $A - I = \begin{bmatrix} 0 & 1\\ 0 & 1 \end{bmatrix}$ gives $(1, 0)$; $A - 2I = \begin{bmatrix} -1 & 1\\ 0 & 0 \end{bmatrix}$ gives $(1, 1)$. Eigenvectors of $A^{\mathsf T} = \begin{bmatrix} 1 & 0\\ 1 & 2 \end{bmatrix}$: $A^{\mathsf T} - I = \begin{bmatrix} 0 & 0\\ 1 & 1 \end{bmatrix}$ gives $(1, -1)$; $A^{\mathsf T} - 2I = \begin{bmatrix} -1 & 0\\ 1 & 0 \end{bmatrix}$ gives $(0, 1)$. The eigenvalues agree but the eigenvectors do not.

> **Solution 11.12**
>
> With $\mathbf{u}_k = (G_{k+1}, G_k)$, the rule and the trivial equation $G_{k+1} = G_{k+1}$ give $\mathbf{u}_{k+1} = A\mathbf{u}_k$ with $A = \begin{bmatrix} 1 & 2\\ 1 & 0 \end{bmatrix}$ and $\mathbf{u}_0 = (1, 0)$. Then $\det(A - \lambda I) = (1 - \lambda)(-\lambda) - 2 = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1)$, so $\lambda_1 = 2$ and $\lambda_2 = -1$. As for Fibonacci, $(\lambda, 1)$ is an eigenvector, because the first component of $(A - \lambda I)(\lambda, 1)$ is $(1 - \lambda)\lambda + 2 = -(\lambda^2 - \lambda - 2) = 0$ and the second is $\lambda - \lambda = 0$: so $\mathbf{x}_1 = (2, 1)$ and $\mathbf{x}_2 = (-1, 1)$.
>
> Solve $c_1(2, 1) + c_2(-1, 1) = (1, 0)$: $c_1 + c_2 = 0$ and $2c_1 - c_2 = 1$ give $c_1 = \frac13$, $c_2 = -\frac13$. So $\mathbf{u}_k = \frac13 2^k(2, 1) - \frac13(-1)^k(-1, 1)$, and the second component is
>
> $G_k = \dfrac{2^k - (-1)^k}{3}$.
>
> Checks: $G_2 = (4 - 1)/3 = 1 = G_1 + 2G_0$ and $G_3 = (8 + 1)/3 = 3$; the sequence continues $5, 11, 21, 43, 85, 171$. Then $G_{10} = (1024 - 1)/3 = 341$. Finally $G_{k+1}/G_k = (2^{k+1} - (-1)^{k+1})/(2^k - (-1)^k) \to 2$, the dominant eigenvalue. (Beyond the course: these are known as the Jacobsthal numbers.)

> **Solution 11.13**
>
> Try $(1, 1)$ and $(1, -1)$: $A(1, 1) = (\frac12 + s)(1, 1)$ and $A(1, -1) = (\frac12 - s)(1, -1)$. So the eigenvalues are $\frac12 + s$ and $\frac12 - s$ with independent eigenvectors, and $A$ is diagonalizable for every $s$ (for $s = 0$ it is $\frac12I$). By Theorem 11.8, $A^k \to 0$ exactly when $|\frac12 + s| < 1$ and $|\frac12 - s| < 1$, that is, $-\frac32 < s < \frac12$ and $-\frac12 < s < \frac32$. Both hold exactly when $-\frac12 < s < \frac12$.
>
> For $s = \frac12$ the eigenvalues are $1$ and $0$, and $A = \begin{bmatrix} 1/2 & 1/2\\ 1/2 & 1/2 \end{bmatrix}$ is the projection onto the line through $(1, 1)$: $A^2 = A$, so $A^k = A$ for every $k \ge 1$. The powers stay fixed; they do not approach zero, because the eigenvalue 1 never shrinks. For $s = \frac34$ the eigenvalue $\frac54$ makes the powers grow.

> **Solution 11.14**
>
> (a) $A = \begin{bmatrix} 0 & 2\\ 1/4 & 1/2 \end{bmatrix}$ and $\det(A - \lambda I) = (-\lambda)(\frac12 - \lambda) - \frac12 = \lambda^2 - \frac12\lambda - \frac12 = (\lambda - 1)(\lambda + \frac12)$. For $\lambda_1 = 1$: $A - I = \begin{bmatrix} -1 & 2\\ 1/4 & -1/2 \end{bmatrix}$ gives $\mathbf{x}_1 = (2, 1)$. For $\lambda_2 = -\frac12$: $A + \frac12I = \begin{bmatrix} 1/2 & 2\\ 1/4 & 1 \end{bmatrix}$ gives $\mathbf{x}_2 = (4, -1)$; check $A(4, -1) = (-2, \frac12) = -\frac12(4, -1)$. Solve $c_1(2, 1) + c_2(4, -1) = (0, 30)$: $2c_1 + 4c_2 = 0$ gives $c_1 = -2c_2$, and $c_1 - c_2 = 30$ gives $-3c_2 = 30$, so $c_2 = -10$ and $c_1 = 20$. Therefore
>
> $\mathbf{u}_k = 20(2, 1) - 10\left(-\tfrac12\right)^k(4, -1) \to (40, 20)$.
>
> The population settles at 40 thousand juveniles and 20 thousand adults; for example $\mathbf{u}_8 = (39.84375, 20.0390625)$.
>
> (b) In general $\det(A - \lambda I) = \lambda^2 - \frac12\lambda - \frac f4$, with roots $\lambda = \frac12\left(\frac12 \pm \sqrt{\frac14 + f}\right)$. The product of the roots is $-\frac f4 < 0$, so one root is positive and one negative; their sum is $\frac12$, so the positive root $\lambda_1$ is larger in absolute value: it is dominant. The population grows exactly when $\lambda_1 > 1$: $\frac12 + \sqrt{\frac14 + f} > 2$, that is $\sqrt{\frac14 + f} > \frac32$, that is $f > 2$. (For $f = 2$ we get $\lambda_1 = 1$, the steady population of (a); for $f < 2$ both eigenvalues are smaller than 1 in absolute value, since $|\lambda_2| = \lambda_1 - \frac12$, and the population dies out.)

> **Solution 11.15**
>
> From Worked example 11.5, $\mathbf{x}_1 = (1, 1)$, $\mathbf{x}_2 = (1, -2)$, $\mathbf{y}_1^{\mathsf T} = (\frac23, \frac13)$ and $\mathbf{y}_2^{\mathsf T} = (\frac13, -\frac13)$. Then $5\mathbf{x}_1\mathbf{y}_1^{\mathsf T} = 5\begin{bmatrix} 2/3 & 1/3\\ 2/3 & 1/3 \end{bmatrix} = \begin{bmatrix} 10/3 & 5/3\\ 10/3 & 5/3 \end{bmatrix}$ and $2\mathbf{x}_2\mathbf{y}_2^{\mathsf T} = 2\begin{bmatrix} 1/3 & -1/3\\ -2/3 & 2/3 \end{bmatrix} = \begin{bmatrix} 2/3 & -2/3\\ -4/3 & 4/3 \end{bmatrix}$. Their sum is $\begin{bmatrix} 4 & 1\\ 2 & 3 \end{bmatrix} = B$. Each piece has rank one.
>
> With $B^{\mathsf T} = \begin{bmatrix} 4 & 2\\ 1 & 3 \end{bmatrix}$: $B^{\mathsf T}\mathbf{y}_1 = (\frac83 + \frac23, \frac23 + 1) = (\frac{10}{3}, \frac53) = 5\mathbf{y}_1$ and $B^{\mathsf T}\mathbf{y}_2 = (\frac43 - \frac23, \frac13 - 1) = (\frac23, -\frac23) = 2\mathbf{y}_2$. So the rows of $S^{-1}$ are eigenvectors of $B^{\mathsf T}$, the left eigenvectors of $B$, with the same eigenvalues. Note also $\mathbf{y}_1^{\mathsf T}\mathbf{x}_2 = \frac23 - \frac23 = 0$ and $\mathbf{y}_2^{\mathsf T}\mathbf{x}_1 = 0$, because $S^{-1}S = I$.

> **Solution 11.16**
>
> (a) $J\mathbf{x}$ has every component equal to $s = x_1 + \cdots + x_n$. If $s = 0$ then $J\mathbf{x} = \mathbf{0}$: the eigenvalue $0$ has as eigenspace the vectors whose components add to zero, a subspace of dimension $n - 1$. And $J(1, \dots, 1) = n(1, \dots, 1)$, so $n$ is an eigenvalue with eigenvector $(1, \dots, 1)$. The trace $n = n + 0 + \cdots + 0$ confirms that there is nothing else.
>
> (b) A basis of the zero-sum vectors together with $(1, \dots, 1)$ (whose components add to $n \neq 0$, so it is not in that subspace) gives $n$ independent eigenvectors, so $J = S\Lambda S^{-1}$ with $\Lambda = \operatorname{diag}(n, 0, \dots, 0)$, and $aI + bJ = S(aI + b\Lambda)S^{-1}$. Its eigenvalues are $a + bn$ (once) and $a$ ($n - 1$ times), and $\det(aI + bJ) = a^{n-1}(a + nb)$.
>
> (c) $a = b = 1$: $\det(I + J) = 1\cdot(1 + n) = n + 1$, as found by elimination in Chapter 10. $a = 1$, $b = -1$: $I - J$ has eigenvalues $1$ ($n - 1$ times) and $1 - n$, so $\det(I - J) = 1 - n$; this is the matrix $\text{eye}(n) - \text{ones}(n)$ of Exam 2, whose solutions find the determinant $1 - n$ in the same way.
>
> (d) For $n = 3$ the eigenvectors with $\lambda = 1$ are the nonzero vectors with $x_1 + x_2 + x_3 = 0$. The obvious pair $(1, -1, 0)$, $(0, 1, -1)$ is not perpendicular (dot product $-1$). Keep $(1, -1, 0)$ and look for $(p, q, r)$ with $p + q + r = 0$ and $p - q = 0$: $p = q$, $r = -2p$, so $(1, 1, -2)$. Check: $(1, -1, 0)\cdot(1, 1, -2) = 0$, and the components of each vector add to zero.

> **Solution 11.17**
>
> (a) For $A = \begin{bmatrix} a & b\\ c & d \end{bmatrix}$: $A^2 = \begin{bmatrix} a^2 + bc & ab + bd\\ ca + dc & cb + d^2 \end{bmatrix}$ and $(a + d)A = \begin{bmatrix} a^2 + ad & ab + bd\\ ac + cd & ad + d^2 \end{bmatrix}$. Subtracting, $A^2 - (a + d)A = \begin{bmatrix} bc - ad & 0\\ 0 & bc - ad \end{bmatrix} = -(ad - bc)I$, which is the claim.
>
> (b) $p(A) = S\,p(\Lambda)\,S^{-1}$ (apply $A^k = S\Lambda^kS^{-1}$ to each power in $p$), and $p(\Lambda) = \operatorname{diag}(p(\lambda_1), \dots, p(\lambda_n)) = 0$ because each $\lambda_i$ is a root of $p$. So $p(A) = 0$. (The statement, the Cayley-Hamilton theorem, holds for every square matrix, but this proof needs diagonalizability.)
>
> (c) For $B$, the trace is 7 and the determinant is 10, so $B^2 - 7B + 10I = 0$. Rewrite it as $B(7I - B) = 10I$, so $B^{-1} = \frac{1}{10}(7I - B) = \frac1{10}\begin{bmatrix} 3 & -1\\ -2 & 4 \end{bmatrix}$, as in Section 11.5. For the cube: $B^2 = 7B - 10I$, so $B^3 = 7B^2 - 10B = 7(7B - 10I) - 10B = 39B - 70I = \begin{bmatrix} 86 & 39\\ 78 & 47 \end{bmatrix}$. Check: the eigenvalues of $B^3$ are $125$ and $8$, and indeed $86 + 47 = 133 = 125 + 8$ and $86\cdot 47 - 39\cdot 78 = 4042 - 3042 = 1000 = 125\cdot 8$.

## 11.11 Summary

An eigenvector of a square matrix $A$ is a nonzero vector whose direction $A$ does not change: $A\mathbf{x} = \lambda\mathbf{x}$, where the number $\lambda$ is the eigenvalue. Along an eigenvector the matrix acts like multiplication by a number, which may stretch, shrink, flip or annihilate the vector. The eigenvectors for one eigenvalue, with $\mathbf{0}$, form the eigenspace $N(A - \lambda I)$, and $\lambda = 0$ is an eigenvalue exactly when $A$ is singular.

To find them, remove $\mathbf{x}$ from the equation: $\lambda$ is an eigenvalue exactly when $A - \lambda I$ is singular, that is when $\det(A - \lambda I) = 0$. This characteristic polynomial has degree $n$, so there are $n$ eigenvalues counted with repetition, possibly complex; the eigenvectors come from the null spaces of the matrices $A - \lambda I$. The eigenvalues add up to the trace and multiply to the determinant. Shifting $A$ by $cI$ shifts them by $c$, powers raise them to powers, the inverse inverts them, and all with the same eigenvectors; but sums and products of different matrices have no such rule. Triangular matrices show their eigenvalues on the diagonal; rotations have complex eigenvalues, which for real matrices come in conjugate pairs; and a repeated eigenvalue can come with too few eigenvectors.

With $n$ independent eigenvectors in the columns of $S$, the matrix factors as $A = S\Lambda S^{-1}$, with the eigenvalues on the diagonal of $\Lambda$. That is guaranteed when the eigenvalues are all different, and in general it happens exactly when every eigenvalue has as many independent eigenvectors (geometric multiplicity) as its multiplicity as a root (algebraic multiplicity). The factorization makes powers easy, $A^k = S\Lambda^kS^{-1}$, and solves the difference equation $\mathbf{u}_{k+1} = A\mathbf{u}_k$: expand $\mathbf{u}_0$ in eigenvectors and multiply each piece by $\lambda_i^k$. The powers go to zero exactly when every $|\lambda_i| < 1$, and in the long run the eigenvalue of largest absolute value dominates, as in the growth of the Fibonacci numbers by the golden ratio.

- $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$; eigenvalues solve $\det(A - \lambda I) = 0$; eigenvectors fill $N(A - \lambda I)$.
- 2 by 2: $\lambda^2 - T\lambda + D = 0$ with $T = \operatorname{tr}A$, $D = \det A$; eigenvector shortcut $(b, \lambda - a)$.
- Always: $\lambda_1 + \cdots + \lambda_n = \operatorname{tr}A$ and $\lambda_1\cdots\lambda_n = \det A$.
- $A + cI$, $A^k$, $A^{-1}$, $p(A)$ have eigenvalues $\lambda + c$, $\lambda^k$, $1/\lambda$, $p(\lambda)$ with the same eigenvectors; $A + B$ and $AB$ have no such rule.
- Triangular: eigenvalues on the diagonal. Rotation by $\theta$: $e^{\pm i\theta}$. Real matrices: complex eigenvalues in conjugate pairs.
- $A = S\Lambda S^{-1}$ exactly when $A$ has $n$ independent eigenvectors; different eigenvalues guarantee this; in general we need $\operatorname{GM}(\lambda) = \operatorname{AM}(\lambda)$ for every $\lambda$.
- $A^k = S\Lambda^kS^{-1}$; $\mathbf{u}_k = c_1\lambda_1^k\mathbf{x}_1 + \cdots + c_n\lambda_n^k\mathbf{x}_n$; $A^k \to 0$ exactly when all $|\lambda_i| < 1$.
- Fibonacci: $\lambda = (1 \pm \sqrt5)/2$, $F_k = (\lambda_1^k - \lambda_2^k)/\sqrt5$, and $F_{k+1}/F_k \to 1.618\ldots$

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 21 (video transcript): eigenvectors as the vectors with $A\mathbf{x}$ parallel to $\mathbf{x}$; the eigenvalue 0 and the null space; the eigenvalues of a projection (1 in the plane, 0 perpendicular) and of the 2 by 2 exchange permutation (1 and $-1$); the sum of the eigenvalues equals the trace; $\det(A - \lambda I) = 0$ and the requirement that $A - \lambda I$ be singular; the example with characteristic polynomial $\lambda^2 - 6\lambda + 8$ and its trace and determinant; adding $3I$; the warning about $A + B$ and $AB$; the 90-degree rotation with eigenvalues $\pm i$, conjugate pairs, the remark on symmetric and antisymmetric matrices; the triangular matrix with a repeated eigenvalue and one line of eigenvectors, and the remark that a repeated eigenvalue is the source of trouble.
- 18.06 Lecture 22 (video transcript): $AS = S\Lambda$, $S^{-1}AS = \Lambda$ and $A = S\Lambda S^{-1}$ as the factorization replacing $LU$ and $QR$; the eigenvalues of $A^2$ and $A^k$; the comparison with powers of $LU$; the theorem that $A^k \to 0$ when all $|\lambda_i| < 1$, with its assumption of $n$ independent eigenvectors; distinct eigenvalues give independent eigenvectors (proof deferred to the textbook; the proof here is the author's); random matrices have distinct eigenvalues; the identity and the triangular matrix with diagonal $2, 2$; algebraic and geometric multiplicity; first-order difference equations $\mathbf{u}_{k+1} = A\mathbf{u}_k$ solved by expanding $\mathbf{u}_0$ in eigenvectors; the Fibonacci numbers as a 2 by 2 system, their eigenvalues and eigenvectors $(\lambda, 1)$, and their growth rate.
- 18.06 Lecture 24b (video transcript, review for Quiz 2): the 4 by 4 questions about invertibility, $\det A^{-1}$ and the trace of $A + I$ (Section 11.4); the list of work for $A^k\mathbf{u}_0$: eigenvalues, eigenvectors and the coefficients $c$ (Section 11.8).
- 18.06 Lecture 32 (video transcript, review for Quiz 3): similar matrices have the same eigenvalues (Section 11.6); projections have eigenvalues 0 and 1 because $P^2 = P$ (Exercise 11).
- 18.06 Problem Set 7 solutions, Sections 6.1 and 6.2: problem 6.1.19 (a 3 by 3 matrix with eigenvalues 0, 1, 2: rank, $\det B^{\mathsf T}B$, eigenvalues of $B^{\mathsf T}B$ and of $(B^2 + I)^{-1}$), adapted as Exercise 5; problem 6.1.29 (eigenvalues of a triangular matrix, an anti-diagonal-type matrix and a matrix of equal entries), adapted as Exercise 3; problem 6.2.6 (all matrices $S$ that diagonalize a triangular matrix and its inverse), adapted as Exercise 9; problem 6.2.37 ($A = S\Lambda S^{-1}$ as a sum of rank-one matrices with left eigenvectors), used in Section 11.6 and adapted as Exercise 15. Problem 6.2.16 (a Markov matrix and its limit) is used in Chapter 12.
- 18.06 Exam 2 (Quiz 2, April 7, 2010) and solutions: problem 2(c) (eigenvalues and eigenvectors of a projection onto a line from geometry, and the trace), the model for Worked example 11.1; problem 3 (eigenvalues of $\text{eye}(n) - \text{ones}(n)$, the missing eigenvalue from the trace, and orthogonal eigenvectors for a repeated eigenvalue), the model for Worked example 11.4 and adapted as Exercise 16.
- 18.06 Exam 3 (Quiz 3, May 8, 2010) and solutions, problem 1: the reflection $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$, its eigenvalues, diagonalizability and trace; adapted as Exercise 4. (Problem 3 of the same exam is used in Chapter 12.)
- ZoomNotes for Linear Algebra (Gilbert Strang), Part 6, Sections 6.1 and 6.2: $A\mathbf{x} = \lambda\mathbf{x}$, $A^n\mathbf{x} = \lambda^n\mathbf{x}$ and $A^{-1}\mathbf{x} = \mathbf{x}/\lambda$; "separate into eigenvectors, follow each eigenvector"; the sum and product of the eigenvalues; eigenvalues of $A + B$ and $AB$; diagonalization and $A^k = X\Lambda^kX^{-1}$ (the ZoomNotes write $X$ for the eigenvector matrix that the 2010 lectures call $S$); the condition $|\lambda_i| < 1$ for $A^k \to 0$; a matrix with a double eigenvalue and a single eigenvector; similar matrices have the same eigenvalues.
- Author-created material, not from the course: all numerical examples and exercises other than those marked as adapted, including the opening example, the matrices $B$, $C$, $K$, $T$, $D_1$ and $D_2$, and the population model of Worked example 11.7; the proofs of Theorem 11.2 (via the big formula), of the completeness statements after Theorem 11.3, of Theorem 11.4, of Theorem 11.6 and of Theorem 11.7, including the proof that the geometric multiplicity never exceeds the algebraic one; the limitation callout on defective matrices; the powers of the 2 by 2 Jordan-type block; the Fibonacci figure and the remarks on Binet's formula; Exercises 12, 13, 14 and 17.
- Beyond the course (supplementary, clearly marked in the text): the fundamental theorem of algebra; Leslie matrices in population ecology; the power method; the QR algorithm in numerical software; the names Binet's formula, Jacobsthal numbers and the Cayley-Hamilton theorem.
