## 14.1 Why complex numbers cannot be avoided

Take the real matrix $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, which rotates the plane by 90 degrees. Every nonzero real vector is turned through a right angle, so none stays on its own line through the origin (not even reversed), and $R$ has no real eigenvector. Yet its characteristic equation $\lambda^2 + 1 = 0$ has two roots, $i$ and $-i$, and each has an eigenvector with complex entries. Chapter 11 met this fact and Chapter 13 used it to explain why symmetry matters. Lecture 26 opens by saying that complex numbers "have slipped into this course" because even a real matrix can have complex eigenvalues (18.06, Lecture 26). The lecture then asks what must change when vectors and matrices are allowed to be complex: what is the length of a vector, what is the dot product, what takes the place of "symmetric" and "orthogonal"?

There is also a practical reason, and it is the larger part of the lecture. A digital recording, a radar return or a row of pixels is a list of $n$ numbers. To find which frequencies it contains one multiplies the list by the **Fourier matrix**, an $n$ by $n$ matrix of complex numbers with no zero entries. Multiplying by a full $n$ by $n$ matrix costs $n^2$ multiplications. For one second of CD-quality sound, $n$ is 44,100 and $n^2$ is nearly two billion. The matrix has such good structure (its columns are orthogonal) that it can be factored into sparse pieces, and the product then costs about $\tfrac12 n\log_2 n$ multiplications. For $n = 1024$ that is 5,120 instead of 1,048,576, a saving by a factor of about 200. Strang says this idea "changed everything": it is the **fast Fourier transform**, the FFT (18.06, Lecture 26).

The chapter has two halves. Sections 14.2 to 14.5 translate the real theory of Chapters 9 and 13 into complex numbers. There is one rule, which is easy to state and easy to forget: *whenever you transpose, also take the complex conjugate.* Sections 14.6 to 14.8 study the Fourier matrix and derive the FFT factorization, with proofs, a count of the cost, and a numerical check.

## 14.2 Complex numbers: the facts we need

A **complex number** is $z = a + ib$ with $a$ and $b$ real and $i^2 = -1$. Here $a$ is the **real part**, $b$ the **imaginary part**, and we plot $z$ as the point $(a, b)$ in the **complex plane**. Three operations matter in this chapter.

**The conjugate.** The **complex conjugate** of $z = a + ib$ is $\bar z = a - ib$: replace $i$ by $-i$, which reflects the point in the real axis. Conjugation respects arithmetic: $\overline{z + w} = \bar z + \bar w$ and $\overline{zw} = \bar z\,\bar w$. (Check the second with $z = 1 + i$ and $w = 2 - i$: $zw = 2 - i + 2i - i^2 = 3 + i$, whose conjugate is $3 - i$; and $\bar z\bar w = (1 - i)(2 + i) = 2 + i - 2i - i^2 = 3 - i$.) A number is real exactly when $\bar z = z$.

**The modulus.** Multiply a number by its conjugate:

$$
z\bar z = (a + ib)(a - ib) = a^2 - iab + iab - i^2b^2 = a^2 + b^2 .
$$

This is real and not negative. Its square root is the **modulus** $|z| = \sqrt{a^2 + b^2}$, the distance from $z$ to the origin, so $z\bar z = |z|^2$. It is zero only for $z = 0$. This single fact is why conjugates repair the idea of length (Section 14.3).

**Polar form.** Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ puts a point at distance 1 from the origin, at angle $\theta$ measured counter-clockwise from the positive real axis. Every nonzero $z$ can be written $z = re^{i\theta}$ with $r = |z|$. Powers are easy in this form, because multiplying numbers multiplies the moduli and adds the angles: $e^{i\alpha}e^{i\beta} = e^{i(\alpha + \beta)}$. Strang's advice in the lecture is never to take powers in rectangular form, since "we can't see what we're doing" (18.06, Lecture 26). The conjugate of $re^{i\theta}$ is $re^{-i\theta}$, so for a number on the unit circle ($r = 1$) we get $\bar z = e^{-i\theta} = 1/z$: the conjugate of a unit-circle number is its inverse.

> **Worked example 14.1: rectangular and polar forms**
>
> Let $z = 3 + 4i$. Then $|z|^2 = 9 + 16 = 25$, so $|z| = 5$, and $z\bar z = (3 + 4i)(3 - 4i) = 25$. Dividing, $1/z = \bar z/|z|^2 = (3 - 4i)/25$.
>
> Now let $w = 1 + i$. Its modulus is $\sqrt2$ and its angle is $\pi/4$ (the point $(1, 1)$ lies on the diagonal), so $w = \sqrt2\,e^{i\pi/4}$. Then
>
> $w^8 = (\sqrt2)^8\,e^{8i\pi/4} = 16\,e^{2\pi i} = 16 .$
>
> Check in rectangular form: $w^2 = 1 + 2i + i^2 = 2i$, $w^4 = (2i)^2 = -4$, $w^8 = 16$. The polar route took one line; the rectangular route needed three squarings.

## 14.3 Length and inner product in complex space

### The real problem: $\mathbf{z}^{\mathsf T}\mathbf{z}$ gives the wrong length

The vectors of $\mathbb{C}^n$ are lists $\mathbf{z} = (z_1, \dots, z_n)$ of complex numbers. We add them and multiply them by complex scalars exactly as in $\mathbb{R}^n$, and all the vector-space theory of Chapters 4 to 6 (subspaces, independence, basis, dimension) carries over unchanged with complex scalars.

Length is where the real formula breaks. For real vectors, $\mathbf{x}^{\mathsf T}\mathbf{x} = x_1^2 + \cdots + x_n^2$ is the squared length. Try it on $\mathbf{z} = (1, i)$:

$$
\mathbf{z}^{\mathsf T}\mathbf{z} = 1\cdot 1 + i\cdot i = 1 + i^2 = 0 .
$$

A nonzero vector would have length zero. The same formula applied to $(1, 2i)$ gives $1 + 4i^2 = -3$, a negative "squared length". Lecture 26 makes this exact point with the vector $(1, i)$: what we want from each component is $\bar z_1 z_1$, its modulus squared, "like three squared or five squared" (18.06, Lecture 26). The fix is to conjugate before multiplying.

### Definition and notation

For a complex vector $\mathbf{z}$ or complex matrix $A$, the **conjugate transpose** (also called the **Hermitian transpose**) is

$$
\mathbf{z}^{\mathsf H} = \bar{\mathbf{z}}^{\mathsf T} = \begin{bmatrix}\bar z_1 & \cdots & \bar z_n\end{bmatrix}, \qquad (A^{\mathsf H})_{jk} = \overline{A_{kj}} .
$$

The superscript $\mathsf H$ honours Charles Hermite; Strang notes that Hermite did not pronounce the H, and reads $\mathbf{z}^{\mathsf H}\mathbf{z}$ as "z Hermitian z" (18.06, Lecture 26). In words: flip the matrix across its diagonal and conjugate every entry. For real vectors and matrices the conjugation changes nothing, so $\mathsf H$ reduces to $\mathsf T$, and every formula below contains the real theory as a special case.

The **squared length** of $\mathbf{z}$ in $\mathbb{C}^n$ is

$$
\|\mathbf{z}\|^2 = \mathbf{z}^{\mathsf H}\mathbf{z} = \bar z_1 z_1 + \cdots + \bar z_n z_n = |z_1|^2 + \cdots + |z_n|^2 .
$$

Each term is real and not negative, so the sum is real, is zero only for $\mathbf{z} = \mathbf{0}$, and is positive for every other vector. For $\mathbf{z} = (1, i)$ we now get $\bar 1\cdot 1 + \bar i\cdot i = 1 + (-i)(i) = 1 + 1 = 2$, so the length is $\sqrt2$, matching what the lecture finds.

The **inner product** of $\mathbf{y}$ and $\mathbf{x}$ must reduce to this when $\mathbf{y} = \mathbf{x}$, so it is forced on us:

$$
\langle \mathbf{y}, \mathbf{x}\rangle = \mathbf{y}^{\mathsf H}\mathbf{x} = \bar y_1 x_1 + \cdots + \bar y_n x_n .
$$

The first vector is conjugated and the second is not. (Some books conjugate the second; the lecture and this chapter conjugate the first.) Two vectors are **orthogonal** when $\mathbf{y}^{\mathsf H}\mathbf{x} = 0$.

### The rules, and what changes from the real case

Three rules differ from the real dot product, and you must watch for all of them.

1. *Order matters.* $\mathbf{x}^{\mathsf H}\mathbf{y} = \overline{\mathbf{y}^{\mathsf H}\mathbf{x}}$. The inner product is in general a complex number, as Strang says in the lecture, and swapping the vectors conjugates it (look at one term: $\bar x_k y_k$ is the conjugate of $\bar y_k x_k$). (Orthogonality is unaffected: if one is 0, so is the other.)
2. *Scalars come out conjugated from the first slot.* $(\alpha\mathbf{y})^{\mathsf H}\mathbf{x} = \bar\alpha\,\mathbf{y}^{\mathsf H}\mathbf{x}$ but $\mathbf{y}^{\mathsf H}(\alpha\mathbf{x}) = \alpha\,\mathbf{y}^{\mathsf H}\mathbf{x}$.
3. *Transposing a product reverses the order and conjugates:* $(AB)^{\mathsf H} = B^{\mathsf H}A^{\mathsf H}$ and $(A^{\mathsf H})^{\mathsf H} = A$. The first holds because $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$ (Chapter 3) and conjugation respects products of numbers, hence products of matrices.

> **Worked example 14.2: length and inner product in $\mathbb{C}^3$**
>
> Let $\mathbf{x} = (1 + i,\ 2 - i,\ 3i)$ and $\mathbf{y} = (i,\ 1,\ 1 - i)$.
>
> Lengths: $\|\mathbf{x}\|^2 = |1 + i|^2 + |2 - i|^2 + |3i|^2 = 2 + 5 + 9 = 16$, so $\|\mathbf{x}\| = 4$. And $\|\mathbf{y}\|^2 = 1 + 1 + 2 = 4$, so $\|\mathbf{y}\| = 2$.
>
> Inner product: $\bar{\mathbf{y}} = (-i,\ 1,\ 1 + i)$, so
>
> $\mathbf{y}^{\mathsf H}\mathbf{x} = (-i)(1 + i) + 1\cdot(2 - i) + (1 + i)(3i) = (1 - i) + (2 - i) + (-3 + 3i) = i .$
>
> Each product: $(-i)(1 + i) = -i - i^2 = 1 - i$, and $(1 + i)(3i) = 3i + 3i^2 = -3 + 3i$. Then $\mathbf{x}^{\mathsf H}\mathbf{y} = \bar i = -i$, which is the conjugate, as rule 1 predicts.
>
> Sanity check, the Cauchy–Schwarz inequality $|\mathbf{y}^{\mathsf H}\mathbf{x}| \le \|\mathbf{y}\|\,\|\mathbf{x}\|$: here $|i| = 1 \le 2\cdot 4 = 8$.

Both the Pythagorean theorem ($\|\mathbf{x} + \mathbf{y}\|^2 = \|\mathbf{x}\|^2 + \|\mathbf{y}\|^2$ when $\mathbf{y}^{\mathsf H}\mathbf{x} = 0$) and the Cauchy–Schwarz inequality remain true in $\mathbb{C}^n$ with these definitions (we state them without proof). We use the first only for orthogonal vectors, where the cross terms $\mathbf{x}^{\mathsf H}\mathbf{y}$ and $\mathbf{y}^{\mathsf H}\mathbf{x}$ both vanish.

### Orthonormal vectors in $\mathbb{C}^n$

Vectors $\mathbf{q}_1, \dots, \mathbf{q}_n$ are **orthonormal** if

$$
\mathbf{q}_j^{\mathsf H}\mathbf{q}_k = \begin{cases} 0 & j \ne k,\\ 1 & j = k.\end{cases}
$$

The lecture stresses that the angles are "angles in complex n-dimensional space" and that the only change from Chapter 9 is the conjugate. Putting these vectors in the columns of a matrix $Q$, the entry $(j, k)$ of $Q^{\mathsf H}Q$ is $\mathbf{q}_j^{\mathsf H}\mathbf{q}_k$, so

$$
Q^{\mathsf H}Q = I .
$$

This replaces $Q^{\mathsf T}Q = I$ (18.06, Lecture 26).

> **Worked example 14.3: orthogonal in the complex sense, though not obviously so**
>
> The vectors $\mathbf{u} = (1, i)$ and $\mathbf{v} = (1, -i)$ are eigenvectors of the rotation $R$ of Section 14.1: $R\mathbf{v} = (i, 1) = i\mathbf{v}$ and $R\mathbf{u} = (-i, 1) = -i\mathbf{u}$. Are they perpendicular?
>
> With the conjugate: $\mathbf{u}^{\mathsf H}\mathbf{v} = \bar 1\cdot 1 + \bar i\cdot(-i) = 1 + (-i)(-i) = 1 + i^2 = 0$. Yes.
>
> Without the conjugate, $\mathbf{u}^{\mathsf T}\mathbf{v} = 1 + i(-i) = 2$, which would wrongly say they are not perpendicular. The same mistake would also say that $\mathbf{u}$ is perpendicular to itself.

The first interactive lets you see these differences numerically. Enter two vectors with complex entries and compare the conjugated and unconjugated products.

<!-- visual:i14-1 -->

When you use it, notice three things: the value of $\mathbf{z}^{\mathsf T}\mathbf{z}$ can be zero or negative or complex for a nonzero $\mathbf{z}$, while $\mathbf{z}^{\mathsf H}\mathbf{z}$ never is; swapping the two vectors conjugates the inner product; and the pairs of vectors that are orthogonal for the correct product need not look orthogonal.

## 14.4 Hermitian matrices: symmetry for complex matrices

A real symmetric matrix satisfies $A^{\mathsf T} = A$, and Chapter 13 proved that it has real eigenvalues and perpendicular eigenvectors. For a complex matrix the right condition replaces $\mathsf T$ by $\mathsf H$.

> **Definition (Hermitian matrix)**
>
> A square complex matrix $A$ is **Hermitian** if $A^{\mathsf H} = A$, that is, $A_{kj} = \overline{A_{jk}}$ for all $j, k$.

The lecture's example makes the rule visible:

$$
A = \begin{bmatrix} 2 & 3 + i\\ 3 - i & 5\end{bmatrix}, \qquad A^{\mathsf H} = \begin{bmatrix} \overline{2} & \overline{3 - i}\\ \overline{3 + i} & \overline{5}\end{bmatrix} = \begin{bmatrix} 2 & 3 + i\\ 3 - i & 5\end{bmatrix} = A .
$$

Two consequences are immediate. The diagonal must be real, because an entry on the diagonal stays in place when we flip, and then must equal its own conjugate ($A_{jj} = \overline{A_{jj}}$). Entries off the diagonal come in conjugate pairs: $3 + i$ above, $3 - i$ below. Real symmetric matrices are exactly the real Hermitian matrices.

> **Warning: complex symmetric is not Hermitian**
>
> The matrix $B = \begin{bmatrix} 1 & i\\ i & 1\end{bmatrix}$ satisfies $B^{\mathsf T} = B$, but $B^{\mathsf H} = \begin{bmatrix} 1 & -i\\ -i & 1\end{bmatrix} \ne B$. Its characteristic polynomial is $(1 - \lambda)^2 - i^2 = (1 - \lambda)^2 + 1$, with roots $1 \pm i$, which are not real. For complex matrices "symmetric" is the wrong property; the one that yields real eigenvalues is $A^{\mathsf H} = A$.

### Real eigenvalues

> **Theorem 14.1 (Hermitian matrices have real eigenvalues)**
>
> If $A^{\mathsf H} = A$ then every eigenvalue of $A$ is a real number.

**Proof.** Let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \ne \mathbf{0}$, where $\lambda$ and $\mathbf{x}$ may be complex. Multiply on the left by $\mathbf{x}^{\mathsf H}$:

$$
\mathbf{x}^{\mathsf H}A\mathbf{x} = \lambda\,\mathbf{x}^{\mathsf H}\mathbf{x} .
$$

The number $s = \mathbf{x}^{\mathsf H}A\mathbf{x}$ is a $1$ by $1$ matrix, and a $1$ by $1$ matrix is its own transpose, so $\bar s = s^{\mathsf H}$. Using the rule $(XYZ)^{\mathsf H} = Z^{\mathsf H}Y^{\mathsf H}X^{\mathsf H}$ and $A^{\mathsf H} = A$:

$$
\bar s = (\mathbf{x}^{\mathsf H}A\mathbf{x})^{\mathsf H} = \mathbf{x}^{\mathsf H}A^{\mathsf H}(\mathbf{x}^{\mathsf H})^{\mathsf H} = \mathbf{x}^{\mathsf H}A\mathbf{x} = s .
$$

So $s$ equals its own conjugate and is real. The number $\mathbf{x}^{\mathsf H}\mathbf{x} = \|\mathbf{x}\|^2$ is real and positive. Hence $\lambda = s/\|\mathbf{x}\|^2$ is real. $\blacksquare$

Problem Set 8 (Problem 6.4.28) gives the same argument in another order: conjugate-transpose $A\mathbf{x} = \lambda\mathbf{x}$ to get $\bar{\mathbf{x}}^{\mathsf T}\bar A^{\mathsf T} = \bar\lambda\bar{\mathbf{x}}^{\mathsf T}$, use $\bar A^{\mathsf T} = A$ to get $\bar{\mathbf{x}}^{\mathsf T}A = \bar\lambda\bar{\mathbf{x}}^{\mathsf T}$, and multiply on the right by $\mathbf{x}$. Then $\bar{\mathbf{x}}^{\mathsf T}A\mathbf{x}$ equals both $\bar\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$ and (from $A\mathbf{x} = \lambda\mathbf{x}$) $\lambda\,\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$; the common factor $\bar{\mathbf{x}}^{\mathsf T}\mathbf{x}$ is a nonzero real number, so $\lambda = \bar\lambda$ (18.06, Problem Set 8). It is the proof of Theorem 13.1 with bars in the right places. Notice where $\mathbf{x}^{\mathsf H}\mathbf{x} > 0$ is used: without the conjugate, this positive number would be $\mathbf{x}^{\mathsf T}\mathbf{x}$, which can be zero, and the proof would fail. This is the flaw in the "quick proof" of Problem Set 8, Problem 6.4.10, that all real matrices have real eigenvalues: it silently assumes $\mathbf{x}$ is real.

### Perpendicular eigenvectors

> **Theorem 14.2 (eigenvectors of a Hermitian matrix)**
>
> If $A^{\mathsf H} = A$ and $A\mathbf{x} = \lambda\mathbf{x}$, $A\mathbf{y} = \mu\mathbf{y}$ with $\lambda \ne \mu$, then $\mathbf{y}^{\mathsf H}\mathbf{x} = 0$.

**Proof.** Multiply $A\mathbf{x} = \lambda\mathbf{x}$ on the left by $\mathbf{y}^{\mathsf H}$: $\mathbf{y}^{\mathsf H}A\mathbf{x} = \lambda\,\mathbf{y}^{\mathsf H}\mathbf{x}$. On the other hand, $\mathbf{y}^{\mathsf H}A = (A^{\mathsf H}\mathbf{y})^{\mathsf H} = (A\mathbf{y})^{\mathsf H} = (\mu\mathbf{y})^{\mathsf H} = \bar\mu\,\mathbf{y}^{\mathsf H} = \mu\,\mathbf{y}^{\mathsf H}$, using Theorem 14.1 for $\bar\mu = \mu$. So $\mathbf{y}^{\mathsf H}A\mathbf{x} = \mu\,\mathbf{y}^{\mathsf H}\mathbf{x}$ too. Subtract the two expressions: $(\lambda - \mu)\,\mathbf{y}^{\mathsf H}\mathbf{x} = 0$. Since $\lambda \ne \mu$, the inner product $\mathbf{y}^{\mathsf H}\mathbf{x}$ is zero. $\blacksquare$

As in Chapter 13, repeated eigenvalues require the extra statement that an orthonormal set of eigenvectors *can be chosen*. The full result mirrors Theorem 13.3, with the same induction proof (peel off one unit eigenvector, restrict to its orthogonal complement, repeat):

> **Theorem 14.3 (spectral theorem, complex version)**
>
> Every Hermitian matrix can be written $A = U\Lambda U^{\mathsf H}$, where $U$ has orthonormal eigenvectors of $A$ in its columns ($U^{\mathsf H}U = I$) and $\Lambda$ is the real diagonal matrix of eigenvalues. Equivalently $A = \lambda_1\mathbf{u}_1\mathbf{u}_1^{\mathsf H} + \cdots + \lambda_n\mathbf{u}_n\mathbf{u}_n^{\mathsf H}$.

In the real case $U$ is a real orthogonal matrix $Q$ and $U^{\mathsf H} = Q^{\mathsf T}$. In the complex case the eigenvectors are complex, but the eigenvalues in $\Lambda$ remain real. The proof of Theorem 14.3 is not written out in full, because the induction proof of Theorem 13.3 goes through line by line with $\mathsf T$ replaced by $\mathsf H$ and $\mathbb{R}^n$ by $\mathbb{C}^n$. Three steps deserve a check. (i) *A first eigenvector:* the characteristic polynomial has a root $\lambda_1$, which is real by Theorem 14.1, and a unit eigenvector $\mathbf{q}_1$ in $\mathbb{C}^n$ (it no longer needs to be real). (ii) *Completing it:* Gram–Schmidt with the inner product $\mathbf{y}^{\mathsf H}\mathbf{x}$ completes $\mathbf{q}_1$ to the columns of a unitary matrix $\begin{bmatrix}\mathbf{q}_1 & V\end{bmatrix}$ with $V^{\mathsf H}V = I$ and $V^{\mathsf H}\mathbf{q}_1 = \mathbf{0}$. (iii) *The zero blocks:* the lower-left block $V^{\mathsf H}A\mathbf{q}_1 = \lambda_1V^{\mathsf H}\mathbf{q}_1$ is zero, and the upper-right block $\mathbf{q}_1^{\mathsf H}AV$ is its conjugate transpose because $(V^{\mathsf H}A\mathbf{q}_1)^{\mathsf H} = \mathbf{q}_1^{\mathsf H}A^{\mathsf H}V = \mathbf{q}_1^{\mathsf H}AV$. This is where $A^{\mathsf H} = A$ is used, and the remaining block $V^{\mathsf H}AV$ is again Hermitian, so the induction continues. Theorem 14.2 is not needed for the proof; it explains why eigenvectors for *different* eigenvalues come out orthogonal without any choice.

> **Worked example 14.4: eigenvalues and eigenvectors of a Hermitian matrix**
>
> The lecture's matrix is $A = \begin{bmatrix} 2 & 3 + i\\ 3 - i & 5\end{bmatrix}$. Its trace is 7 and its determinant is $2\cdot 5 - (3 + i)(3 - i) = 10 - (9 + 1) = 0$. So the characteristic polynomial is $\lambda^2 - 7\lambda = \lambda(\lambda - 7)$ with real roots $0$ and $7$, as Theorem 14.1 requires.
>
> For $\lambda = 0$, solve $A\mathbf{x} = \mathbf{0}$: the first row gives $2x_1 + (3 + i)x_2 = 0$, solved by $\mathbf{x} = (3 + i,\ -2)$. The second row confirms: $(3 - i)(3 + i) + 5(-2) = 10 - 10 = 0$.
>
> For $\lambda = 7$, solve $(A - 7I)\mathbf{y} = \mathbf{0}$: the first row $-5y_1 + (3 + i)y_2 = 0$ is solved by $\mathbf{y} = (3 + i,\ 5)$. The second row: $(3 - i)(3 + i) - 2\cdot 5 = 0$.
>
> The eigenvectors are orthogonal in the complex sense: $\mathbf{x}^{\mathsf H}\mathbf{y} = (3 - i)(3 + i) + (-2)(5) = 10 - 10 = 0$, as Theorem 14.2 requires. Their squared lengths are $|3 + i|^2 + 4 = 14$ and $|3 + i|^2 + 25 = 35$. Dividing each by its length gives the unitary matrix $U = \begin{bmatrix} \mathbf{x}/\sqrt{14} & \mathbf{y}/\sqrt{35}\end{bmatrix}$ with $A = U\,\mathrm{diag}(0, 7)\,U^{\mathsf H}$. Equivalently $A = 7\,\hat{\mathbf{y}}\hat{\mathbf{y}}^{\mathsf H}$ where $\hat{\mathbf{y}} = \mathbf{y}/\sqrt{35}$, a rank-one matrix: indeed $7\cdot\frac{1}{35}\begin{bmatrix}(3 + i)\\ 5\end{bmatrix}\begin{bmatrix}3 - i & 5\end{bmatrix} = \frac15\begin{bmatrix} 10 & 5(3 + i)\\ 5(3 - i) & 25\end{bmatrix} = A$.

Why does this class of matrices appear so often? Because the energy-type quantities of physics and signal processing are of the form $\mathbf{x}^{\mathsf H}A\mathbf{x}$, which the proof of Theorem 14.1 shows is real for every $\mathbf{x}$ when $A$ is Hermitian. In quantum mechanics the observable quantities are represented by Hermitian matrices for this reason (beyond the course; mentioned only as motivation).

A close relative: a matrix with $K^{\mathsf H} = -K$ is called **skew-Hermitian**. A real skew-symmetric matrix, such as $\begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, is the real special case. Its eigenvalues are purely imaginary (Exercise 5), as the eigenvalues $\pm i$ of $R$ show, and $iK$ is Hermitian.

## 14.5 Unitary matrices: orthogonal matrices for complex space

A square real matrix with orthonormal columns is orthogonal, $Q^{\mathsf T}Q = I$. The complex version replaces $\mathsf T$ by $\mathsf H$.

> **Definition (unitary matrix)**
>
> A square complex matrix $U$ is **unitary** if its columns are orthonormal in $\mathbb{C}^n$, that is, $U^{\mathsf H}U = I$. Equivalently $U^{-1} = U^{\mathsf H}$.

The dictionary the lecture refers to is short (18.06, Lecture 26):

| Real $\mathbb{R}^n$ | Complex $\mathbb{C}^n$ |
|---|---|
| length$^2$ $\mathbf{x}^{\mathsf T}\mathbf{x}$ | length$^2$ $\mathbf{z}^{\mathsf H}\mathbf{z}$ |
| dot product $\mathbf{y}^{\mathsf T}\mathbf{x}$ | inner product $\mathbf{y}^{\mathsf H}\mathbf{x}$ |
| transpose $A^{\mathsf T}$ | conjugate transpose $A^{\mathsf H}$ |
| symmetric $S^{\mathsf T} = S$ | Hermitian $S^{\mathsf H} = S$ |
| orthogonal $Q^{\mathsf T}Q = I$ | unitary $U^{\mathsf H}U = I$ |
| $S = Q\Lambda Q^{\mathsf T}$, real $\Lambda$ | $S = U\Lambda U^{\mathsf H}$, real $\Lambda$ |

Since $U^{\mathsf H}U = I$ for a square matrix means $U^{\mathsf H}$ is a left inverse, it is also a right inverse (Chapter 2), so $UU^{\mathsf H} = I$ too: the rows are orthonormal as well.

> **Theorem 14.4 (unitary matrices preserve everything)**
>
> Let $U$ be unitary. Then (a) $(U\mathbf{x})^{\mathsf H}(U\mathbf{y}) = \mathbf{x}^{\mathsf H}\mathbf{y}$, so lengths and angles are preserved, in particular $\|U\mathbf{x}\| = \|\mathbf{x}\|$; (b) every eigenvalue $\lambda$ has $|\lambda| = 1$; (c) eigenvectors for different eigenvalues are orthogonal; (d) a product of unitary matrices is unitary and $U^{\mathsf H}$ is unitary.

**Proof.** (a) $(U\mathbf{x})^{\mathsf H}(U\mathbf{y}) = \mathbf{x}^{\mathsf H}U^{\mathsf H}U\mathbf{y} = \mathbf{x}^{\mathsf H}\mathbf{y}$; take $\mathbf{y} = \mathbf{x}$ for lengths. (b) If $U\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \ne \mathbf{0}$, then by (a) $\|\mathbf{x}\| = \|U\mathbf{x}\| = |\lambda|\,\|\mathbf{x}\|$, so $|\lambda| = 1$. (c) Let $U\mathbf{x} = \lambda\mathbf{x}$ and $U\mathbf{y} = \mu\mathbf{y}$. By (a), $\mathbf{y}^{\mathsf H}\mathbf{x} = (U\mathbf{y})^{\mathsf H}(U\mathbf{x}) = \bar\mu\lambda\,\mathbf{y}^{\mathsf H}\mathbf{x}$. If $\mathbf{y}^{\mathsf H}\mathbf{x} \ne 0$ we could divide to get $\bar\mu\lambda = 1$; but $|\mu| = 1$ means $\bar\mu = 1/\mu$, so $\lambda = \mu$, contradicting $\lambda \ne \mu$. (d) $(U_1U_2)^{\mathsf H}(U_1U_2) = U_2^{\mathsf H}U_1^{\mathsf H}U_1U_2 = U_2^{\mathsf H}U_2 = I$, and $(U^{\mathsf H})^{\mathsf H}U^{\mathsf H} = UU^{\mathsf H} = I$. $\blacksquare$

Part (b) is the complex counterpart of the fact that real orthogonal matrices (rotations, reflections) have eigenvalues of modulus 1, so that the eigenvalues lie on the unit circle, in the complex plane. Part (c) explains Worked example 14.3: $R$ is real orthogonal, hence unitary, and its eigenvectors $(1, i)$ and $(1, -i)$ for the distinct eigenvalues $-i$ and $i$ are orthogonal.

> **Worked example 14.5: a unitary matrix that is not real**
>
> $Q = \dfrac{1}{\sqrt2}\begin{bmatrix} 1 & i\\ i & 1\end{bmatrix}$. The first column $\frac{1}{\sqrt2}(1, i)$ has squared length $\frac12(1 + 1) = 1$, and so has the second. Their inner product is $\frac12\big(\bar 1\cdot i + \bar i\cdot 1\big) = \frac12(i - i) = 0$. So $Q^{\mathsf H}Q = I$.
>
> Eigenvalues: $Q\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} = (1, 1)$ gives $Q\mathbf{x} = \frac{1}{\sqrt2}(1 + i)(1, 1)$, so $\lambda_1 = (1 + i)/\sqrt2$; with $\mathbf{x} = (1, -1)$, $Q\mathbf{x} = \frac{1}{\sqrt2}(1 - i)(1, -1)$, so $\lambda_2 = (1 - i)/\sqrt2$. Both have modulus $\sqrt{(1 + 1)/2} = 1$, as Theorem 14.4(b) says, and the eigenvectors $(1, 1)$ and $(1, -1)$ are orthogonal. This $Q$ is symmetric but not Hermitian, so it is not covered by Theorem 14.1: its eigenvalues are indeed not real.

A matrix can be both Hermitian and unitary. Such a matrix has real eigenvalues of modulus 1, so every eigenvalue is $+1$ or $-1$. Exercise 8 builds one, the complex analogue of the reflection $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$ of Exam 3.

## 14.6 The Fourier matrix

### Roots of unity

The Fourier matrix is built from one number and its powers. For a whole number $n \ge 1$ let

$$
W = e^{2\pi i/n} = \cos\frac{2\pi}{n} + i\sin\frac{2\pi}{n} .
$$

This is the point on the unit circle at angle $2\pi/n$, one $n$-th of the way round. The lecture writes $W$, and $W_{64}$ or $W_{32}$ when the size matters; this chapter writes $W_n$ when two sizes appear together. Raising to powers multiplies the angle:

$$
W^k = e^{2\pi ik/n}, \qquad W^n = e^{2\pi i} = 1 .
$$

So $1, W, W^2, \dots, W^{n-1}$ are $n$ distinct points, equally spaced round the unit circle, and each is an $n$-th root of 1: the equation $z^n = 1$ has exactly these $n$ solutions (it has degree $n$, so no more than $n$). The lecture calls $W$ the "primitive" root, the first one counter-clockwise from 1. Strang's example is $n = 6$: $W$ is at 60 degrees, $W^2$ at 120 degrees, and so on until $W^6 = 1$ returns to the start (18.06, Lecture 26). Four facts will be used constantly.

1. *Conjugate equals inverse:* $\overline{W^k} = W^{-k} = W^{n-k}$, because $|W| = 1$.
2. *Exponents count modulo $n$:* $W^{k + n} = W^k$. Only $k \bmod n$ matters.
3. *The sum of all the roots is zero:* if $r \ne 1$ and $r^n = 1$ then $1 + r + \cdots + r^{n-1} = \dfrac{1 - r^n}{1 - r} = 0$. This is the finite geometric series; we divide by $1 - r$, which is not zero because $r \ne 1$.
4. *Squaring halves the number of roots:* if $n = 2m$ then $W_n^2 = e^{2\pi i\cdot 2/(2m)} = e^{2\pi i/m} = W_m$. Squaring doubles the angle, so the $64$-th root of 1 squares to the $32$-nd root of 1, exactly as the lecture says.

The next figure shows these facts for $n = 8$ and for the four points that squaring produces.

<!-- visual:f14-1 -->

In the figure, look first at the eight points of the unit circle for $W_8 = e^{i\pi/4}$, then at where the squares of the points land: each of the four 4th roots of 1 is hit twice, once by a point and once by the point opposite it. That two-to-one collapse is the reason for the FFT.

> **Worked example 14.6: the sixth roots of unity**
>
> For $n = 6$, $W = e^{i\pi/3} = \tfrac12 + \tfrac{\sqrt3}{2}i$. Its powers are
>
> $1,\quad \tfrac12 + \tfrac{\sqrt3}{2}i,\quad -\tfrac12 + \tfrac{\sqrt3}{2}i,\quad -1,\quad -\tfrac12 - \tfrac{\sqrt3}{2}i,\quad \tfrac12 - \tfrac{\sqrt3}{2}i .$
>
> Their sum is zero: real parts $1 + \tfrac12 - \tfrac12 - 1 - \tfrac12 + \tfrac12 = 0$ and imaginary parts cancel in pairs. Also $W^2 = -\tfrac12 + \tfrac{\sqrt3}{2}i = e^{2\pi i/3} = W_3$, the primitive cube root of 1, and $W^3 = -1$.

### The matrix

> **Definition (Fourier matrix)**
>
> The $n$ by $n$ **Fourier matrix** $F_n$ has entries $(F_n)_{jk} = W^{jk}$ for $j, k = 0, 1, \dots, n - 1$, with $W = e^{2\pi i/n}$.

Rows and columns are numbered from 0, as the lecture does when it moves "from the math department to EE" (18.06, Lecture 26). The entry is $W$ raised to (row number) times (column number). So column $k$ is the vector of powers $(1, W^k, W^{2k}, \dots, W^{(n-1)k})$: a pure "wave" whose entries step round the unit circle by the angle $2\pi k/n$ each time $j$ increases by 1, so that $n$ steps would make exactly $k$ full turns. The first row and first column are all ones.

For $n = 2$, $W = e^{i\pi} = -1$ and

$$
F_2 = \begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix} .
$$

For $n = 4$, $W = e^{2\pi i/4} = e^{i\pi/2} = i$, the powers are $1, i, -1, -i$, and the exponents $jk$ reduce modulo 4:

$$
F_4 = \begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & i & i^2 & i^3\\ 1 & i^2 & i^4 & i^6\\ 1 & i^3 & i^6 & i^9\end{bmatrix} = \begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & i & -1 & -i\\ 1 & -1 & 1 & -1\\ 1 & -i & -1 & i\end{bmatrix} .
$$

This is the matrix on the board in the lecture. Two observations. First, $F_n$ is symmetric, $F_n^{\mathsf T} = F_n$, since $W^{jk} = W^{kj}$. But it is complex, so it is *not* Hermitian: $F_n^{\mathsf H} = \bar F_n$, the matrix with every entry conjugated, which differs from $F_n$ whenever $n > 2$. Second, none of the entries is zero, so multiplying by $F_n$ in the obvious way costs $n^2$ multiplications.

### The columns are orthogonal

> **Theorem 14.5 (the Fourier matrix is orthogonal up to scale)**
>
> $F_n^{\mathsf H}F_n = nI$. Equivalently the columns of $F_n$ are orthogonal, each with squared length $n$, and $F_n/\sqrt n$ is unitary. The inverse is $F_n^{-1} = \dfrac1n F_n^{\mathsf H} = \dfrac1n\bar F_n$.

**Proof.** Let $\mathbf{f}_j$ and $\mathbf{f}_k$ be columns $j$ and $k$. Their entries in row $m$ are $W^{mj}$ and $W^{mk}$. The inner product is

$$
\mathbf{f}_j^{\mathsf H}\mathbf{f}_k = \sum_{m=0}^{n-1}\overline{W^{mj}}\,W^{mk} = \sum_{m=0}^{n-1}W^{-mj}W^{mk} = \sum_{m=0}^{n-1}\big(W^{k-j}\big)^m .
$$

(We used fact 1: the conjugate of $W^{mj}$ is $W^{-mj}$.) Put $r = W^{k-j}$. Then $r^n = (W^n)^{k-j} = 1$. If $j = k$ then $r = 1$ and the sum is $1 + 1 + \cdots + 1 = n$. If $j \ne k$, with $j$ and $k$ between 0 and $n - 1$, then $k - j$ is not a multiple of $n$, so $r = e^{2\pi i(k-j)/n} \ne 1$, and by fact 3 the sum is $0$. Hence the $(j, k)$ entry of $F_n^{\mathsf H}F_n$ is $n$ on the diagonal and 0 off it. Dividing by $n$ shows that $F_n^{-1} = \frac1nF_n^{\mathsf H}$. $\blacksquare$

The lecture phrases it as: orthogonal columns make the inverse easy, "just like an orthogonal matrix", with the conjugate transpose playing the part of the transpose (18.06, Lecture 26). Strang also remarks that Fourier knew the inverse, and that what he did not notice is that the matrix can be broken into factors with many zeros.

> **Worked example 14.7: checking orthogonality in $F_4$**
>
> Take columns 1 and 3 of $F_4$ (counting from 0): $\mathbf{f}_1 = (1, i, -1, -i)$ and $\mathbf{f}_3 = (1, -i, -1, i)$. Without conjugating, the products are $1\cdot 1 = 1$, $i(-i) = 1$, $(-1)(-1) = 1$, $(-i)(i) = 1$, and the sum is $4$: the lecture notes that "it doesn't look like zero". With the conjugate, $\bar{\mathbf{f}}_1 = (1, -i, -1, i)$ and
>
> $\mathbf{f}_1^{\mathsf H}\mathbf{f}_3 = 1\cdot 1 + (-i)(-i) + (-1)(-1) + (i)(i) = 1 - 1 + 1 - 1 = 0 .$
>
> Each column has squared length $1 + 1 + 1 + 1 = 4 = n$ (every entry has modulus 1). So the columns of $F_4/2$ are orthonormal, and $F_4^{-1} = \frac14\bar F_4$.

### The discrete Fourier transform

Multiplying a vector $\mathbf{c}$ by $F_n$ gives

$$
\mathbf{y} = F_n\mathbf{c}, \qquad y_j = \sum_{k=0}^{n-1}c_k\,W^{jk} = c_0 + c_1W^j + c_2W^{2j} + \cdots + c_{n-1}W^{(n-1)j} .
$$

Read as a column-combination, $\mathbf{y} = c_0\mathbf{f}_0 + c_1\mathbf{f}_1 + \cdots + c_{n-1}\mathbf{f}_{n-1}$: the signal $\mathbf{y}$ is a sum of the $n$ pure waves, with weights $c_k$. Read row by row, $y_j = p(W^j)$ is the value at the point $W^j$ of the polynomial $p(x) = c_0 + c_1x + \cdots + c_{n-1}x^{n-1}$. Both readings are useful.

Given a signal $\mathbf{y}$ of $n$ samples, the weights are found with the inverse: $\mathbf{c} = F_n^{-1}\mathbf{y} = \frac1n\bar F_n\mathbf{y}$. This pair of operations is the **discrete Fourier transform** (DFT). Strang remarks that the two are "so close that it's easy to confuse the two" (18.06, Lecture 26). They differ by a conjugate and a factor $1/n$. (Software libraries differ in which direction gets the minus sign in the exponent and where the factor $1/n$ goes, so check the convention before comparing numbers. The convention of this chapter, with $W = e^{+2\pi i/n}$, is that of the lecture. NumPy's `fft` uses $e^{-2\pi i/n}$, so it computes $\bar F_n\mathbf{c}$.)

Because $F_n/\sqrt n$ is unitary, Theorem 14.4(a) gives *Parseval's identity*: $\|F_n\mathbf{c}\|^2 = n\|\mathbf{c}\|^2$. Energy is conserved up to the factor $n$, just as for the Fourier series of Chapter 12.

> **Worked example 14.8: a transform and its inverse**
>
> Let $\mathbf{c} = (1, 2, 3, 4)$. Then, row by row with $F_4$ from above:
>
> $F_4\mathbf{c} = \begin{bmatrix} 1 + 2 + 3 + 4\\ 1 + 2i - 3 - 4i\\ 1 - 2 + 3 - 4\\ 1 - 2i - 3 + 4i\end{bmatrix} = \begin{bmatrix} 10\\ -2 - 2i\\ -2\\ -2 + 2i\end{bmatrix} = \mathbf{y} .$
>
> Check Parseval: $\|\mathbf{c}\|^2 = 1 + 4 + 9 + 16 = 30$ and $\|\mathbf{y}\|^2 = 100 + 8 + 4 + 8 = 120 = 4\cdot 30$. Invert: $\bar F_4\mathbf{y}$ has first entry $10 + (-2 - 2i) + (-2) + (-2 + 2i) = 4$, and $\frac14\cdot 4 = 1 = c_0$. The second entry is $10 + (-i)(-2 - 2i) + (-1)(-2) + i(-2 + 2i) = 10 + (-2 + 2i) + 2 + (-2 - 2i) = 8$ (the $2i$ and $-2i$ cancel), and $8/4 = 2 = c_1$. The other two entries give $12/4 = 3$ and $16/4 = 4$.

> **Worked example 14.9: finding the frequencies of a signal**
>
> Four samples of $\cos(\pi j/2)$ at $j = 0, 1, 2, 3$ give $\mathbf{y} = (1, 0, -1, 0)$. The weights are $\mathbf{c} = \frac14\bar F_4\mathbf{y}$ with $\bar F_4 = \begin{bmatrix}1&1&1&1\\1&-i&-1&i\\1&-1&1&-1\\1&i&-1&-i\end{bmatrix}$:
>
> $\bar F_4\mathbf{y} = \begin{bmatrix} 1 - 1\\ 1 + 1\\ 1 - 1\\ 1 + 1\end{bmatrix} = \begin{bmatrix}0\\2\\0\\2\end{bmatrix}, \qquad \mathbf{c} = \left(0,\ \tfrac12,\ 0,\ \tfrac12\right) .$
>
> The signal is $\tfrac12\mathbf{f}_1 + \tfrac12\mathbf{f}_3$, a combination of waves 1 and 3. Since $\cos\theta = \frac12e^{i\theta} + \frac12e^{-i\theta}$, this is just what the formula for the cosine says, with the frequency $-1$ appearing as frequency $3$: with only four samples, $W^{-j} = W^{3j}$ (fact 2), so the waves of frequency $3$ and $-1$ cannot be told apart. This "aliasing" is a limit of any sampled representation.

Chapter 12 used orthogonal *functions* (sines and cosines) to expand a periodic function; this section is the same idea for vectors with $n$ samples, with complex exponentials in place of sines and cosines. The lecture does not develop the interpretation of $F_n$ in terms of frequencies in detail, and the interpretation above is the author's gloss of the standard meaning.

## 14.7 The fast Fourier transform

### The idea: split into even and odd

Lecture 26 states the goal: multiply by $F_n$ in about $\frac12n\log_2n$ steps instead of $n^2$. The key observation is a link between $F_{2m}$ and $F_m$, "F(64) to F(32)" in the lecture. It rests on fact 4 of Section 14.6: if $W = W_{2m}$ then $W^2 = W_m$.

Let $n = 2m$ and $\mathbf{y} = F_n\mathbf{c}$. Split the sum for $y_j$ into the terms with even index $k = 2l$ and odd index $k = 2l + 1$, for $l = 0, \dots, m - 1$:

$$
y_j = \sum_{l=0}^{m-1}c_{2l}\,W^{2lj} + \sum_{l=0}^{m-1}c_{2l+1}\,W^{(2l+1)j} = \underbrace{\sum_{l=0}^{m-1}c_{2l}\,W_m^{\,lj}}_{e_j} + W^j\underbrace{\sum_{l=0}^{m-1}c_{2l+1}\,W_m^{\,lj}}_{o_j} .
$$

The first sum is entry $j$ of $F_m\mathbf{c}_{\text{even}}$ and the second sum is entry $j$ of $F_m\mathbf{c}_{\text{odd}}$, where $\mathbf{c}_{\text{even}} = (c_0, c_2, \dots, c_{n-2})$ and $\mathbf{c}_{\text{odd}} = (c_1, c_3, \dots, c_{n-1})$. This is so for $j = 0, \dots, m - 1$. What about $j + m$, for $j = 0, \dots, m - 1$? Since $W_m^{\,m} = 1$, we have $W_m^{\,l(j+m)} = W_m^{\,lj}$, so the two sums are the *same* numbers $e_j$ and $o_j$: they repeat with period $m$ in $j$. The only change is the factor in front of the second sum, where $W^{j+m} = W^jW^m = -W^j$ because $W^m = e^{2\pi i\,m/(2m)} = e^{i\pi} = -1$. Therefore

$$
y_j = e_j + W^jo_j, \qquad y_{j+m} = e_j - W^jo_j, \qquad j = 0, 1, \dots, m - 1 .
$$

In words: transform the even-numbered and the odd-numbered components separately with the smaller matrix $F_m$, multiply the odd result by the **twiddle factors** $W^j$, then add and subtract. (The name "twiddle factor" is common in the signal-processing literature; the lecture calls them the fix-up factors.)

### The factorization

Collect the two equations into matrices. Let $D$ be the diagonal matrix of the first $m$ powers of $W = W_{2m}$:

$$
D = \operatorname{diag}\big(1, W, W^2, \dots, W^{m-1}\big) ,
$$

and let $P$ be the $n$ by $n$ permutation matrix that lists the even-numbered components first and the odd-numbered ones after them: $P\mathbf{c} = (\mathbf{c}_{\text{even}}, \mathbf{c}_{\text{odd}})$. Then

$$
\begin{bmatrix}\mathbf{e}\\ \mathbf{o}\end{bmatrix} = \begin{bmatrix} F_m & 0\\ 0 & F_m\end{bmatrix}P\mathbf{c}, \qquad \mathbf{y} = \begin{bmatrix}\mathbf{e} + D\mathbf{o}\\ \mathbf{e} - D\mathbf{o}\end{bmatrix} = \begin{bmatrix} I & D\\ I & -D\end{bmatrix}\begin{bmatrix}\mathbf{e}\\ \mathbf{o}\end{bmatrix} .
$$

> **Theorem 14.6 (FFT factorization)**
>
> For $n = 2m$,
>
> $F_{2m} = \begin{bmatrix} I_m & D_m\\ I_m & -D_m\end{bmatrix}\begin{bmatrix} F_m & 0\\ 0 & F_m\end{bmatrix}P_{2m}, \qquad D_m = \operatorname{diag}\big(1, W, \dots, W^{m-1}\big),\quad W = e^{2\pi i/(2m)} = e^{\pi i/m} .$

This is the formula Strang writes in the lecture for $F_{64}$: two copies of $F_{32}$ with two zero blocks, a fix-up matrix on the left made of $I$, $D$, $I$ and $-D$, and an odd–even permutation on the right (18.06, Lecture 26). The proof is the computation above, valid for every $\mathbf{c}$, so the matrices are equal. It is a proof by splitting a sum, not by multiplying $64$ by $64$ matrices.

> **Worked example 14.10: $F_4$ from $F_2$**
>
> Here $m = 2$, $W = i$, $D_2 = \operatorname{diag}(1, i)$, $F_2 = \begin{bmatrix}1&1\\1&-1\end{bmatrix}$ and $P_4$ takes $(c_0, c_1, c_2, c_3)$ to $(c_0, c_2, c_1, c_3)$:
>
> $F_4 = \begin{bmatrix}1&0&1&0\\0&1&0&i\\1&0&-1&0\\0&1&0&-i\end{bmatrix}\begin{bmatrix}1&1&0&0\\1&-1&0&0\\0&0&1&1\\0&0&1&-1\end{bmatrix}\begin{bmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{bmatrix} .$
>
> Multiply the last two factors first: $P\mathbf{c} = (c_0, c_2, c_1, c_3)$, then the middle matrix gives $(c_0 + c_2,\ c_0 - c_2,\ c_1 + c_3,\ c_1 - c_3)$. The left factor then gives
>
> $\mathbf{y} = \begin{bmatrix}(c_0 + c_2) + (c_1 + c_3)\\ (c_0 - c_2) + i(c_1 - c_3)\\ (c_0 + c_2) - (c_1 + c_3)\\ (c_0 - c_2) - i(c_1 - c_3)\end{bmatrix} .$
>
> For $\mathbf{c} = (1, 2, 3, 4)$: $c_0 + c_2 = 4$, $c_0 - c_2 = -2$, $c_1 + c_3 = 6$, $c_1 - c_3 = -2$, so $\mathbf{y} = (10,\ -2 - 2i,\ -2,\ -2 + 2i)$. This is exactly the vector found in Worked example 14.8 by ordinary multiplication.

### Recursion and the count

Now use the same idea again on each $F_m$: split into $F_{m/2}$'s with a permutation and a fix-up. The lecture describes the result: the combined permutations "break our vector down" into four pieces at the second level: even-evens, even-odds, odd-evens and odd-odds. Continue until the matrices are $1$ by $1$. Written as pseudo-code (for $n$ a power of 2):

```
FFT(c, n):                       # returns F_n c, with W = exp(2*pi*i/n)
    if n == 1: return c
    e = FFT(c[0], c[2], ..., c[n-2], n/2)
    o = FFT(c[1], c[3], ..., c[n-1], n/2)
    for j = 0 .. n/2 - 1:
        t = W^j * o[j]
        y[j]       = e[j] + t
        y[j + n/2] = e[j] - t
    return y
```

**Counting multiplications.** Let $C(n)$ be the number of complex multiplications. Multiplying $\mathbf{o}$ by $D$ needs $m = n/2$ of them (the lecture counts them as 32 for $F_{64}$); additions and subtractions, and the permutation, are not counted. The two half-size transforms cost $2C(n/2)$. So

$$
C(n) = 2\,C(n/2) + \frac n2, \qquad C(1) = 0 .
$$

> **Theorem 14.7 (cost of the FFT)**
>
> For $n = 2^p$, $C(n) = \dfrac n2\log_2n = \dfrac{np}{2}$.

**Proof** by induction on $p$. For $p = 0$, $C(1) = 0 = \frac12\cdot 1\cdot 0$. Suppose $C(n/2) = \frac{n}{4}\log_2\frac n2 = \frac n4(\log_2n - 1)$. Then $C(n) = 2\cdot\frac n4(\log_2n - 1) + \frac n2 = \frac n2\log_2n - \frac n2 + \frac n2 = \frac n2\log_2n$. $\blacksquare$

The lecture reaches the same count without induction. Unrolling the recursion, each of the $\log_2 n$ levels contributes $n/2$ fix-up multiplications in total (at the top, one $D$ with $32$ entries; at the next level, two diagonals with $16$ entries each; and so on), while the middle matrices shrink to $1$ by $1$ and cost nothing. For $n = 64$ there are six levels ($64 \to 32 \to 16 \to 8 \to 4 \to 2 \to 1$), so $6\cdot 32 = 192$ multiplications instead of $64^2 = 4096$.

The next figure shows this structure for $n = 8$.

<!-- visual:f14-2 -->

Look at the left of the figure: the full matrix $F_8$ has all $64$ entries nonzero. On the right, the same transformation is a product of three sparse factors (two nonzero entries in each row) and one permutation. Count the nonzero entries in each factor and compare.

| $n$ | $n^2$ (direct) | $\tfrac n2\log_2n$ (FFT) | ratio |
|---|---|---|---|
| 8 | 64 | 12 | 5.3 |
| 64 | 4,096 | 192 | 21.3 |
| 1,024 | 1,048,576 | 5,120 | 204.8 |
| 1,048,576 ($2^{20}$) | 1,099,511,627,776 | 10,485,760 | 104,857.6 |

The row for $n = 1024$ is the example in the lecture: $n^2$ is "bigger than a million", the new count is "five times a thousand twenty-four", and a reduction of the work by a factor of 200, so that, as Strang puts it, we can do 200 Fourier transforms where before we could do one (18.06, Lecture 26). The following interactive lets you vary $n$ and compare the two counts, and compare the count from the formula with one made by actually running the recursion.

<!-- visual:i14-2 -->

> **Worked example 14.11: counting for $n = 16$**
>
> $C(2) = 2C(1) + 1 = 1$, $C(4) = 2\cdot 1 + 2 = 4$, $C(8) = 2\cdot 4 + 4 = 12$, $C(16) = 2\cdot 12 + 8 = 32$. The formula gives $\frac{16}{2}\log_216 = 8\cdot 4 = 32$. Direct multiplication needs $256$. The ratio is $8$.

### Assumptions and limitations

- The derivation needs $n$ even at each stage, so it is stated for $n = 2^p$. Other factorizations of $n$ give other versions of the same idea (beyond the course: standard "mixed radix" algorithms; Lecture 26 treats only the powers of two case).
- We counted complex multiplications. Some of the multiplications by $W^j$ are trivial (for example $W^0 = 1$, or $W^{n/4} = i$) and a real implementation saves further work; also each level needs $n$ additions or subtractions, $n\log_2n$ in all. Counting additions too gives about $\tfrac32n\log_2n$ operations, which is still of order $n\log_2n$. The lecture's statement "$\tfrac12n\log n$" refers to multiplications.
- The comparison with $n^2$ describes the *number of arithmetic operations*, not the actual running time on a computer, which depends also on memory access.
- The inverse transform costs the same apart from $n$ final divisions by $n$, since $F_n^{-1} = \frac1n\bar F_n$ and $\bar F_n$ has the same factorization with $\bar W$ in place of $W$.
- Strang's remark that "I think Gauss noticed it" is a historical aside in the lecture. Outside the course, the algorithm is usually credited in its modern form to Cooley and Tukey (1965).

The FFT is the best-known case of a general principle visible throughout this book: a matrix factorization such as $A = LU$ (Chapter 3), $A = QR$ (Chapter 9) or $A = Q\Lambda Q^{\mathsf T}$ (Chapter 13) is not only a way to understand a matrix but also a way to compute with it. Here the structure that makes the matrix special, orthogonal columns made of roots of unity, is exactly what allows the sparse factors.

> **Beyond the course: multiplying polynomials with the FFT**
>
> Reading $\mathbf{y} = F_n\mathbf{c}$ as values $p(W^j)$ of a polynomial suggests a fast method for multiplying polynomials: evaluate both factors at the $n$-th roots of 1, multiply the values pointwise, and apply the inverse transform. With $p(x) = 1 + 2x$ and $q(x) = 3 + 4x$ and $n = 4$ (large enough for a product of degree 2): $p$ at $1, i, -1, -i$ gives $(3,\ 1 + 2i,\ -1,\ 1 - 2i)$ and $q$ gives $(7,\ 3 + 4i,\ -1,\ 3 - 4i)$. The pointwise products are $(21,\ -5 + 10i,\ 1,\ -5 - 10i)$, and $\frac14\bar F_4$ applied to them returns $(3, 10, 8, 0)$: the product is $3 + 10x + 8x^2$. Exercise 16 repeats the method with other polynomials.

## 14.8 Exercises

1. **(Concept)** (a) For $\mathbf{z} = (2,\ 1 + i,\ i)$ compute $\mathbf{z}^{\mathsf T}\mathbf{z}$ and $\mathbf{z}^{\mathsf H}\mathbf{z}$. (b) Find a nonzero vector in $\mathbb{C}^2$ for which $\mathbf{z}^{\mathsf T}\mathbf{z} = 0$, and give its true length.
2. **(Computation)** Let $\mathbf{y} = (1, i)$ and $\mathbf{x} = (2 + i, 3)$. Compute $\mathbf{y}^{\mathsf H}\mathbf{x}$, $\mathbf{x}^{\mathsf H}\mathbf{y}$, both lengths, and check the Cauchy–Schwarz inequality. Then find the scalar $\alpha$ for which $\mathbf{x} - \alpha\mathbf{y}$ is orthogonal to $\mathbf{y}$ and verify it.
3. **(Concept)** Classify each matrix as Hermitian, skew-Hermitian, symmetric, or none of these, and find the eigenvalues of the first three: $A_1 = \begin{bmatrix} 1 & 2 - i\\ 2 + i & 3\end{bmatrix}$, $A_2 = \begin{bmatrix} 1 & i\\ i & 1\end{bmatrix}$, $A_3 = \begin{bmatrix} 0 & 2i\\ 2i & 0\end{bmatrix}$, $A_4 = \begin{bmatrix} 1 & 1 + i\\ 1 - i & 2i\end{bmatrix}$.
4. **(Computation)** (Adapted from Problem Set 8, Problem 6.4.28.) The matrix $A = \begin{bmatrix} 4 & 2 + i\\ 2 - i & 0\end{bmatrix}$ is Hermitian. Find its eigenvalues from $\det(A - \lambda I) = 0$ and unit eigenvectors, check that the eigenvectors are orthogonal, and write $A = \lambda_1\mathbf{u}_1\mathbf{u}_1^{\mathsf H} + \lambda_2\mathbf{u}_2\mathbf{u}_2^{\mathsf H}$.
5. **(Proof)** (a) For any square complex matrix $A$, show that $A + A^{\mathsf H}$ is Hermitian and $A - A^{\mathsf H}$ is skew-Hermitian, and write $A$ as the sum of a Hermitian and a skew-Hermitian matrix. (b) Prove that every eigenvalue of a skew-Hermitian matrix $K$ is purely imaginary (of the form $ib$ with $b$ real). (c) Conclude that the real rotation matrix $\begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$ has purely imaginary eigenvalues, and that $iK$ is Hermitian.
6. **(Proof)** (a) Prove that $|\det U| = 1$ for every unitary matrix $U$. (b) With $a = (1 + i)/2$ and $b = (1 - i)/2$ let $M = \begin{bmatrix} a & b\\ -\bar b & \bar a\end{bmatrix}$. Show that $M$ is unitary, compute $\det M$ and write $M^{-1}$.
7. **(Computation)** Let $w = e^{2\pi i/3}$. (a) Write $F_3$ and give $w$ in the form $a + ib$. (b) Check that columns 1 and 2 are orthogonal and that column 1 has squared length 3. (c) Compute $F_3(1, 1, 1)$ and $F_3^{-1}(3, 0, 0)$.
8. **(Application)** (Adapted from Exam 3, Problem 1.) Let $\mathbf{u} = \frac{1}{\sqrt2}(1, i)$ and $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf H}$. (Here the italic $H$ names a matrix; the upright superscript $\mathsf H$ still means conjugate transpose.) (a) Compute $H$ and show it is Hermitian and $H^2 = I$, so $H$ is also unitary. (b) Find the eigenvalue belonging to $\mathbf{u}$, and the eigenvalue belonging to a vector $\mathbf{v}$ orthogonal to $\mathbf{u}$. (c) Check that the trace equals the sum of the eigenvalues.
9. **(Computation)** (Adapted from Exam 3, Problem 3.) Let $A = \begin{bmatrix} 0 & -2\\ 8 & 0\end{bmatrix}$. (a) Find its eigenvalues and eigenvectors. (b) Solve $d\mathbf{u}/dt = A\mathbf{u}$ with $\mathbf{u}(0) = (2, 0)$ and write the answer using only real functions. (c) Are the eigenvectors orthogonal in the complex sense? Explain.
10. **(Computation)** For $n = 8$ list $W^0, \dots, W^7$ in the form $a + ib$, check that they add up to zero, and show that squaring each of the eight numbers produces each fourth root of 1 exactly twice.
11. **(Computation)** Compute $\mathbf{y} = F_4\mathbf{c}$ for $\mathbf{c} = (1, 0, -1, 2)$. Check Parseval's identity and recover $c_3$ from $\mathbf{y}$ with the inverse formula.
12. **(Proof)** Prove that $F_n^2 = nJ$, where $J$ is the permutation matrix with $J_{jk} = 1$ if $j + k \equiv 0 \pmod n$ and $0$ otherwise. Write out $F_4^2$ and deduce that $F_n^4 = n^2I$, and that the eigenvalues of $F_n/\sqrt n$ lie among $1, -1, i, -i$.
13. **(Computation)** Four samples of the signal $2 + \sin(\pi j/2)$ at $j = 0, 1, 2, 3$ are $\mathbf{y} = (2, 3, 2, 1)$. Find $\mathbf{c} = F_4^{-1}\mathbf{y}$ and interpret it using $\sin\theta = (e^{i\theta} - e^{-i\theta})/(2i)$.
14. **(Derivation)** (a) Multiply the first two factors of the factorization in Worked example 14.10 and then the third, and confirm that you obtain $F_4$. (b) For $F_8$ write $D_4$ with $W = e^{2\pi i/8}$ and give the number of multiplications used by the whole FFT for $n = 8$.
15. **(Proof)** Suppose a variant of the recursion needs $n$ multiplications at each level, so $C(n) = 2C(n/2) + n$ with $C(1) = 0$. Prove by induction that $C(n) = n\log_2n$ for $n = 2^p$. For $n = 1024$ compare with $5{,}120$ and with $n^2$.
16. **(Application)** Multiply $p(x) = 2 + x$ and $q(x) = 1 + 3x$ using the DFT with $n = 4$: evaluate both at $1, i, -1, -i$, multiply pointwise, and apply $F_4^{-1}$. Why would $n = 2$ not be enough?
17. **(Concept)** True or false? Give a reason or a counterexample. (a) If $A$ is Hermitian, so is $iA$. (b) The product of two Hermitian matrices is Hermitian. (c) Every unitary matrix is Hermitian. (d) A matrix that is both Hermitian and unitary has all its eigenvalues equal to $1$ or $-1$. (e) $F_n$ is unitary.

### Solutions

> **Solution 14.1**
>
> (a) $\mathbf{z}^{\mathsf T}\mathbf{z} = 2^2 + (1 + i)^2 + i^2 = 4 + 2i - 1 = 3 + 2i$, which is not even real. $\mathbf{z}^{\mathsf H}\mathbf{z} = |2|^2 + |1 + i|^2 + |i|^2 = 4 + 2 + 1 = 7$, so the length is $\sqrt7$.
>
> (b) Try $\mathbf{z} = (3, 3i)$. Then $\mathbf{z}^{\mathsf T}\mathbf{z} = 9 + 9i^2 = 0$. But $\mathbf{z}^{\mathsf H}\mathbf{z} = 9 + 9 = 18$, so the length is $\sqrt{18} = 3\sqrt2$. In general $(a, ia)$ for any real $a \ne 0$ works.

> **Solution 14.2**
>
> $\bar{\mathbf{y}} = (1, -i)$, so $\mathbf{y}^{\mathsf H}\mathbf{x} = 1\cdot(2 + i) + (-i)(3) = 2 + i - 3i = 2 - 2i$, and $\mathbf{x}^{\mathsf H}\mathbf{y} = \overline{2 - 2i} = 2 + 2i$ (check directly: $\bar{\mathbf{x}} = (2 - i, 3)$, giving $(2 - i)\cdot 1 + 3i = 2 + 2i$).
>
> $\|\mathbf{y}\|^2 = 1 + 1 = 2$ and $\|\mathbf{x}\|^2 = 5 + 9 = 14$. Cauchy–Schwarz: $|\mathbf{y}^{\mathsf H}\mathbf{x}|^2 = 4 + 4 = 8 \le 2\cdot 14 = 28$.
>
> The vector $\mathbf{x} - \alpha\mathbf{y}$ is orthogonal to $\mathbf{y}$ when $\mathbf{y}^{\mathsf H}(\mathbf{x} - \alpha\mathbf{y}) = 0$, that is $\mathbf{y}^{\mathsf H}\mathbf{x} = \alpha\,\mathbf{y}^{\mathsf H}\mathbf{y}$, so $\alpha = (2 - 2i)/2 = 1 - i$. Then $\mathbf{x} - \alpha\mathbf{y} = (2 + i - (1 - i),\ 3 - (1 - i)i) = (1 + 2i,\ 3 - (i + 1)) = (1 + 2i,\ 2 - i)$, and $\mathbf{y}^{\mathsf H}$ of it is $(1 + 2i) + (-i)(2 - i) = 1 + 2i - 2i + i^2 = 0$. This is the projection formula of Chapter 8 with $\mathsf T$ replaced by $\mathsf H$.

> **Solution 14.3**
>
> $A_1$: the diagonal entries are real and $(A_1)_{21} = 2 + i = \overline{2 - i} = \overline{(A_1)_{12}}$, so $A_1$ is Hermitian. Trace 4, determinant $3 - (2 - i)(2 + i) = 3 - 5 = -2$; $\lambda^2 - 4\lambda - 2 = 0$ gives $\lambda = 2 \pm \sqrt6$, both real.
>
> $A_2$: symmetric but not Hermitian, since $\overline{(A_2)_{12}} = -i \ne i = (A_2)_{21}$. $\det(A_2 - \lambda I) = (1 - \lambda)^2 + 1$, so $\lambda = 1 \pm i$.
>
> $A_3$: symmetric, and $A_3^{\mathsf H} = \begin{bmatrix} 0 & -2i\\ -2i & 0\end{bmatrix} = -A_3$, so skew-Hermitian, not Hermitian. $\det(A_3 - \lambda I) = \lambda^2 - (2i)^2 = \lambda^2 + 4$, so $\lambda = \pm 2i$, purely imaginary as Exercise 5 predicts.
>
> $A_4$: the entry $2i$ on the diagonal is not real, so it is not Hermitian. It is also not symmetric (the off-diagonal entries differ) and not skew-Hermitian (the entry $1$ would have to be imaginary). None of these.

> **Solution 14.4**
>
> $\det(A - \lambda I) = (4 - \lambda)(-\lambda) - (2 + i)(2 - i) = \lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1)$, so $\lambda_1 = 5$, $\lambda_2 = -1$ (real, as Theorem 14.1 says).
>
> For $\lambda = 5$: $(A - 5I)\mathbf{x} = \mathbf{0}$ has first row $-x_1 + (2 + i)x_2 = 0$, solved by $\mathbf{x} = (2 + i, 1)$. Second row: $(2 - i)(2 + i) - 5 = 0$. Squared length $5 + 1 = 6$, so $\mathbf{u}_1 = \frac{1}{\sqrt6}(2 + i, 1)$.
>
> For $\lambda = -1$: $(A + I)\mathbf{y} = \mathbf{0}$ has first row $5y_1 + (2 + i)y_2 = 0$, solved by $\mathbf{y} = (2 + i, -5)$. Second row: $(2 - i)(2 + i) + (-5) = 0$. Squared length $5 + 25 = 30$, so $\mathbf{u}_2 = \frac{1}{\sqrt{30}}(2 + i, -5)$.
>
> Orthogonality: $\mathbf{x}^{\mathsf H}\mathbf{y} = (2 - i)(2 + i) + 1\cdot(-5) = 5 - 5 = 0$.
>
> The sum: $5\mathbf{u}_1\mathbf{u}_1^{\mathsf H} = \frac56\begin{bmatrix} 5 & 2 + i\\ 2 - i & 1\end{bmatrix}$ and $-\mathbf{u}_2\mathbf{u}_2^{\mathsf H} = -\frac1{30}\begin{bmatrix} 5 & -5(2 + i)\\ -5(2 - i) & 25\end{bmatrix}$. Entry $(1, 1)$: $\frac{25}{6} - \frac{5}{30} = \frac{25}{6} - \frac16 = 4$. Entry $(1, 2)$: $\frac{5(2 + i)}{6} + \frac{5(2 + i)}{30} = (2 + i)\cdot\frac{25 + 5}{30} = 2 + i$. Entry $(2, 2)$: $\frac56 - \frac{25}{30} = 0$. These are the entries of $A$.

> **Solution 14.5**
>
> (a) $(A + A^{\mathsf H})^{\mathsf H} = A^{\mathsf H} + A$, the same matrix. $(A - A^{\mathsf H})^{\mathsf H} = A^{\mathsf H} - A = -(A - A^{\mathsf H})$. And $A = \frac12(A + A^{\mathsf H}) + \frac12(A - A^{\mathsf H})$ (the first summand is Hermitian, the second skew-Hermitian).
>
> (b) Let $K\mathbf{x} = \lambda\mathbf{x}$, $\mathbf{x} \ne \mathbf{0}$, and $s = \mathbf{x}^{\mathsf H}K\mathbf{x} = \lambda\|\mathbf{x}\|^2$. Then $\bar s = s^{\mathsf H} = \mathbf{x}^{\mathsf H}K^{\mathsf H}\mathbf{x} = -\mathbf{x}^{\mathsf H}K\mathbf{x} = -s$. A number with $\bar s = -s$ has zero real part: if $s = p + iq$, then $p - iq = -p - iq$ gives $p = 0$. So $s$ is purely imaginary and $\lambda = s/\|\mathbf{x}\|^2$ is too.
>
> (c) $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$ has $R^{\mathsf H} = R^{\mathsf T} = \begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix} = -R$, so $R$ is skew-Hermitian and its eigenvalues $\pm i$ are purely imaginary. $(iK)^{\mathsf H} = \bar i K^{\mathsf H} = (-i)(-K) = iK$, so $iK$ is Hermitian; its eigenvalues are $i\lambda$, which are real when $\lambda$ is imaginary.

> **Solution 14.6**
>
> (a) $\det(U^{\mathsf H}) = \overline{\det U}$, because transposing does not change a determinant and conjugating every entry conjugates the determinant (the determinant is a sum of products of entries). So $1 = \det I = \det(U^{\mathsf H}U) = \overline{\det U}\,\det U = |\det U|^2$ and $|\det U| = 1$.
>
> (b) $a = \frac{1 + i}{2}$, $b = \frac{1 - i}{2}$, $\bar a = \frac{1 - i}{2}$, $-\bar b = -\frac{1 + i}{2}$, so $M = \frac12\begin{bmatrix} 1 + i & 1 - i\\ -(1 + i) & 1 - i\end{bmatrix}$. Column 1 has squared length $\frac14(2 + 2) = 1$, and so has column 2. Inner product: $\frac14\big[\overline{(1 + i)}(1 - i) + \overline{(-(1 + i))}(1 - i)\big] = \frac14\big[(1 - i)^2 - (1 - i)^2\big] = 0$. So $M^{\mathsf H}M = I$.
>
> $\det M = a\bar a - b(-\bar b) = |a|^2 + |b|^2 = \frac12 + \frac12 = 1$, and $|1| = 1$ as part (a) requires. The inverse is $M^{\mathsf H} = \frac12\begin{bmatrix} 1 - i & -(1 - i)\\ 1 + i & 1 + i\end{bmatrix}$.

> **Solution 14.7**
>
> (a) $w = \cos 120^\circ + i\sin 120^\circ = -\frac12 + \frac{\sqrt3}{2}i$, and $w^2 = \bar w = -\frac12 - \frac{\sqrt3}{2}i$, $w^3 = 1$. $F_3 = \begin{bmatrix} 1 & 1 & 1\\ 1 & w & w^2\\ 1 & w^2 & w^4\end{bmatrix} = \begin{bmatrix} 1 & 1 & 1\\ 1 & w & w^2\\ 1 & w^2 & w\end{bmatrix}$ since $w^4 = w$.
>
> (b) Column 1 is $(1, w, w^2)$ with squared length $1 + |w|^2 + |w^2|^2 = 3$. Column 2 is $(1, w^2, w)$. Using $\bar w = w^2$ and $\overline{w^2} = w$: $\mathbf{f}_1^{\mathsf H}\mathbf{f}_2 = 1 + \bar w\,w^2 + \overline{w^2}\,w = 1 + w^4 + w^2 = 1 + w + w^2 = 0$, since the three cube roots of 1 sum to zero (check: $1 - \frac12 - \frac12 = 0$ and $\frac{\sqrt3}{2} - \frac{\sqrt3}{2} = 0$).
>
> (c) $F_3(1, 1, 1) = (3,\ 1 + w + w^2,\ 1 + w^2 + w) = (3, 0, 0)$. Hence $F_3^{-1}(3, 0, 0) = (1, 1, 1)$. Directly: $\frac13\bar F_3(3, 0, 0) = \frac13(3, 3, 3) = (1, 1, 1)$.

> **Solution 14.8**
>
> (a) $\mathbf{u}\mathbf{u}^{\mathsf H} = \frac12\begin{bmatrix}1\\ i\end{bmatrix}\begin{bmatrix}1 & -i\end{bmatrix} = \frac12\begin{bmatrix} 1 & -i\\ i & 1\end{bmatrix}$, so $H = I - \begin{bmatrix} 1 & -i\\ i & 1\end{bmatrix} = \begin{bmatrix} 0 & i\\ -i & 0\end{bmatrix}$. Then $H^{\mathsf H} = \begin{bmatrix} 0 & \overline{-i}\\ \bar i & 0\end{bmatrix} = \begin{bmatrix} 0 & i\\ -i & 0\end{bmatrix} = H$, Hermitian. $H^2 = \begin{bmatrix} i(-i) & 0\\ 0 & (-i)(i)\end{bmatrix} = I$. Then $H^{\mathsf H}H = H^2 = I$, so $H$ is unitary. In general $H^2 = I - 4\mathbf{u}\mathbf{u}^{\mathsf H} + 4\mathbf{u}(\mathbf{u}^{\mathsf H}\mathbf{u})\mathbf{u}^{\mathsf H} = I$ whenever $\mathbf{u}^{\mathsf H}\mathbf{u} = 1$.
>
> (b) $H\mathbf{u} = \mathbf{u} - 2\mathbf{u}(\mathbf{u}^{\mathsf H}\mathbf{u}) = -\mathbf{u}$, eigenvalue $-1$ (check: $H(1, i) = (i\cdot i, -i) = (-1, -i)$). For $\mathbf{v}$ with $\mathbf{u}^{\mathsf H}\mathbf{v} = 0$: $H\mathbf{v} = \mathbf{v} - 2\mathbf{u}(\mathbf{u}^{\mathsf H}\mathbf{v}) = \mathbf{v}$, eigenvalue $+1$. Here $\mathbf{v} = (1, -i)$ works: $\mathbf{u}^{\mathsf H}\mathbf{v} \propto 1 + (-i)(-i) = 0$, and $H(1, -i) = (i(-i), -i) = (1, -i)$.
>
> (c) The trace of $H$ is $0 + 0 = 0$ and the eigenvalues add to $-1 + 1 = 0$. In general, $H_{jj} = 1 - 2|u_j|^2$, which sum to $n - 2$, matching eigenvalue $-1$ once and $+1$ repeated $n - 1$ times.

> **Solution 14.9**
>
> (a) $\det(A - \lambda I) = \lambda^2 + 16$, so $\lambda = \pm 4i$. For $\lambda = 4i$: $-4i\,x_1 - 2x_2 = 0$ gives $x_2 = -2i\,x_1$, so $\mathbf{x}_1 = (1, -2i)$. Check with the second row: $8\cdot 1 - 4i(-2i) = 8 + 8i^2 = 0$. For $\lambda = -4i$, the conjugate: $\mathbf{x}_2 = (1, 2i)$. (A real matrix has conjugate eigenpairs.)
>
> (b) Write $\mathbf{u}(0) = (2, 0) = a(1, -2i) + b(1, 2i)$: $a + b = 2$ and $-2ia + 2ib = 0$, so $a = b = 1$. Then $\mathbf{u}(t) = e^{4it}(1, -2i) + e^{-4it}(1, 2i)$. First component: $e^{4it} + e^{-4it} = 2\cos4t$. Second: $-2i(e^{4it} - e^{-4it}) = -2i\cdot 2i\sin4t = 4\sin4t$. So $\mathbf{u}(t) = (2\cos4t,\ 4\sin4t)$. Check: $u_1' = -8\sin4t = -2u_2$ and $u_2' = 16\cos4t = 8u_1$, and $\mathbf{u}(0) = (2, 0)$. The solution moves round an ellipse and does not grow or decay, matching purely imaginary eigenvalues (Chapter 12).
>
> (c) $\mathbf{x}_1^{\mathsf H}\mathbf{x}_2 = 1\cdot 1 + \overline{(-2i)}(2i) = 1 + (2i)(2i) = 1 - 4 = -3 \ne 0$. They are not orthogonal, which is consistent with the theory: $A$ is neither Hermitian nor unitary ($A^{\mathsf H}A = \begin{bmatrix} 64 & 0\\ 0 & 4\end{bmatrix} \ne I$), so Theorems 14.2 and 14.4 do not apply.

> **Solution 14.10**
>
> $W = e^{i\pi/4} = \frac{1 + i}{\sqrt2}$, and $W^k = e^{ik\pi/4}$:
>
> $1,\ \frac{1 + i}{\sqrt2},\ i,\ \frac{-1 + i}{\sqrt2},\ -1,\ \frac{-1 - i}{\sqrt2},\ -i,\ \frac{1 - i}{\sqrt2}$.
>
> Sum: the real parts are $1 + \frac1{\sqrt2} + 0 - \frac1{\sqrt2} - 1 - \frac1{\sqrt2} + 0 + \frac1{\sqrt2} = 0$, and the imaginary parts are $0 + \frac1{\sqrt2} + 1 + \frac1{\sqrt2} + 0 - \frac1{\sqrt2} - 1 - \frac1{\sqrt2} = 0$.
>
> Squares: $(W^k)^2 = W^{2k} = (i)^k$, so for $k = 0, \dots, 7$ they are $1, i, -1, -i, 1, i, -1, -i$. Each of the four fourth roots of 1 appears twice, at $k$ and $k + 4$ (the two points on opposite sides of the circle).

> **Solution 14.11**
>
> Row by row: $y_0 = 1 + 0 - 1 + 2 = 2$. $y_1 = 1 + i\cdot 0 + (-1)(-1) + (-i)(2) = 2 - 2i$. $y_2 = 1 - 0 + (1)(-1) - (2) = -2$. $y_3 = 1 + (-i)\cdot 0 + (-1)(-1) + i\cdot 2 = 2 + 2i$. So $\mathbf{y} = (2,\ 2 - 2i,\ -2,\ 2 + 2i)$.
>
> Parseval: $\|\mathbf{c}\|^2 = 1 + 0 + 1 + 4 = 6$ and $\|\mathbf{y}\|^2 = 4 + 8 + 4 + 8 = 24 = 4\cdot 6$.
>
> Recover $c_3$: the last row of $\bar F_4$ is $(1, i, -1, -i)$, so $c_3 = \frac14\big[2 + i(2 - 2i) - (-2) - i(2 + 2i)\big] = \frac14\big[2 + (2i + 2) + 2 + (-2i + 2)\big] = \frac84 = 2$. ✓.

> **Solution 14.12**
>
> The $(j, k)$ entry of $F_n^2$ is $\sum_{m=0}^{n-1}W^{jm}W^{mk} = \sum_{m=0}^{n-1}\big(W^{j+k}\big)^m$. If $j + k \equiv 0 \pmod n$ then $W^{j+k} = 1$ and the sum is $n$. Otherwise $r = W^{j+k} \ne 1$, $r^n = 1$, and the geometric sum is $(1 - r^n)/(1 - r) = 0$. So $F_n^2 = nJ$. (Each row $j$ of $J$ has exactly one 1, in column $k = (n - j) \bmod n$, so $J$ is indeed a permutation matrix.)
>
> For $n = 4$ the pairs with $j + k \equiv 0 \pmod 4$ are $(0, 0), (1, 3), (2, 2), (3, 1)$:
>
> $F_4^2 = 4\begin{bmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{bmatrix} .$
>
> (For example, row 1 of $F_4$ times column 3 is $1 + 1 + 1 + 1 = 4$ and times column 1 is $1 + i^2 + 1 + i^2 = 0$.) $J$ sends component $k$ to position $-k \bmod n$, and doing that twice returns every component to its place, so $J^2 = I$ and $F_n^4 = n^2J^2 = n^2I$. If $F_n\mathbf{x} = \lambda\mathbf{x}$ then $F_n^4\mathbf{x} = \lambda^4\mathbf{x} = n^2\mathbf{x}$, so $\lambda^4 = n^2$, and the eigenvalues of $F_n/\sqrt n$ satisfy $\mu^4 = 1$, that is $\mu \in \{1, -1, i, -i\}$.

> **Solution 14.13**
>
> $\bar F_4\mathbf{y}$ with $\mathbf{y} = (2, 3, 2, 1)$: row 0 gives $2 + 3 + 2 + 1 = 8$. Row 1, $(1, -i, -1, i)$, gives $2 - 3i - 2 + i = -2i$. Row 2, $(1, -1, 1, -1)$, gives $2 - 3 + 2 - 1 = 0$. Row 3, $(1, i, -1, -i)$, gives $2 + 3i - 2 - i = 2i$. Dividing by 4: $\mathbf{c} = \big(2,\ -\tfrac i2,\ 0,\ \tfrac i2\big)$.
>
> Interpretation: the constant 2 is the weight on wave 0. Since $\sin\theta = \frac{1}{2i}e^{i\theta} - \frac{1}{2i}e^{-i\theta} = -\frac i2e^{i\theta} + \frac i2e^{-i\theta}$, with $\theta = \pi j/2$ we have $e^{i\theta} = i^j$ (wave 1) and $e^{-i\theta} = (-i)^j = i^{3j}$ (wave 3, which is frequency $-1$ at four samples). The weights $-\frac i2$ on wave 1 and $\frac i2$ on wave 3 are exactly $c_1$ and $c_3$.

> **Solution 14.14**
>
> (a) With $D_2 = \operatorname{diag}(1, i)$: $\begin{bmatrix} I & D_2\\ I & -D_2\end{bmatrix}\begin{bmatrix} F_2 & 0\\ 0 & F_2\end{bmatrix} = \begin{bmatrix} F_2 & D_2F_2\\ F_2 & -D_2F_2\end{bmatrix}$ and $D_2F_2 = \begin{bmatrix}1&1\\ i&-i\end{bmatrix}$. This gives
>
> $\begin{bmatrix}1&1&1&1\\1&-1&i&-i\\1&1&-1&-1\\1&-1&-i&i\end{bmatrix} .$
>
> Multiplying on the right by $P$, which has ones in positions $(0,0), (1,2), (2,1), (3,3)$, exchanges columns 1 and 2, giving
>
> $\begin{bmatrix}1&1&1&1\\1&i&-1&-i\\1&-1&1&-1\\1&-i&-1&i\end{bmatrix} = F_4 .$
>
> (b) For $n = 8$, $m = 4$ and $W = e^{i\pi/4}$: $D_4 = \operatorname{diag}\big(1,\ \frac{1 + i}{\sqrt2},\ i,\ \frac{-1 + i}{\sqrt2}\big)$. The count is $C(8) = 12$: $4$ multiplications by $D_4$ at the top level, and then $2\cdot C(4) = 2\cdot 4 = 8$ for the two half-size transforms, each with $2$ at its top level plus $2\cdot C(2) = 2$. Total $4 + 8 = 12 = \frac82\log_28$.

> **Solution 14.15**
>
> Base case: $C(1) = 0 = 1\cdot\log_21$. Inductive step: if $C(n/2) = \frac n2\log_2\frac n2 = \frac n2(\log_2n - 1)$, then
>
> $C(n) = 2\cdot\frac n2(\log_2n - 1) + n = n\log_2n - n + n = n\log_2n .$
>
> For $n = 1024$: $1024\cdot 10 = 10{,}240$, exactly twice the $5{,}120$ of the version with $n/2$ per level (the recursion with right-hand side $n$ does double the work per level), and still about $102$ times smaller than $n^2 = 1{,}048{,}576$. The version of Section 14.7 has $n/2$ per level because the twiddle factors are needed only for $j < m$ (the second half uses $-W^j$ for free).

> **Solution 14.16**
>
> $p(1) = 3$, $p(i) = 2 + i$, $p(-1) = 1$, $p(-i) = 2 - i$; $q(1) = 4$, $q(i) = 1 + 3i$, $q(-1) = -2$, $q(-i) = 1 - 3i$. Pointwise products: $12$; $(2 + i)(1 + 3i) = 2 + 6i + i + 3i^2 = -1 + 7i$; $-2$; $(2 - i)(1 - 3i) = 2 - 6i - i + 3i^2 = -1 - 7i$. So $\mathbf{y} = (12,\ -1 + 7i,\ -2,\ -1 - 7i)$.
>
> Apply $\frac14\bar F_4$. Entry 0: $\frac14(12 - 1 + 7i - 2 - 1 - 7i) = \frac84 = 2$. Entry 1 (row $(1, -i, -1, i)$): $12 + (-i)(-1 + 7i) + 2 + i(-1 - 7i) = 12 + (i + 7) + 2 + (-i + 7) = 28$, so $7$. Entry 2 (row $(1, -1, 1, -1)$): $12 + (1 - 7i) - 2 + (1 + 7i) = 12$, so $3$. Entry 3 (row $(1, i, -1, -i)$): $12 + (-i - 7) + 2 + (i - 7) = 0$. The result is $2 + 7x + 3x^2$, and indeed $(2 + x)(1 + 3x) = 2 + 6x + x + 3x^2$.
>
> The product has degree 2 and so 3 coefficients; a transform of size 2 returns only two numbers and would fold the $x^2$ term back onto the constant term (since $W^2 = 1$ for $n = 2$, wave 2 cannot be told from wave 0). Size 4 is the smallest power of 2 that holds three coefficients.

> **Solution 14.17**
>
> (a) False. $(iA)^{\mathsf H} = \bar iA^{\mathsf H} = -iA$, so $iA$ is always skew-Hermitian; it is also Hermitian only if $iA = -iA$, that is $A = 0$. Counterexample: $A = I$ is Hermitian but $iI$ is not.
>
> (b) False. $(AB)^{\mathsf H} = B^{\mathsf H}A^{\mathsf H} = BA$, so $AB$ is Hermitian only when $AB = BA$. With $A = \begin{bmatrix}0&1\\1&0\end{bmatrix}$ and $B = \begin{bmatrix}1&0\\0&-1\end{bmatrix}$ (both real symmetric), $AB = \begin{bmatrix}0&-1\\1&0\end{bmatrix}$, which is not Hermitian.
>
> (c) False. The rotation $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ is orthogonal, hence unitary, but is not symmetric.
>
> (d) True. The eigenvalues are real (Theorem 14.1) and have modulus 1 (Theorem 14.4), and the only real numbers of modulus 1 are $\pm 1$. (Equivalently $A^2 = A^{\mathsf H}A = I$.)
>
> (e) False for $n > 1$: $F_n^{\mathsf H}F_n = nI \ne I$, because the columns have length $\sqrt n$. It is $F_n/\sqrt n$ that is unitary.

## 14.9 Summary

For complex vectors the length and the dot product must be built with the conjugate transpose: $\|\mathbf{z}\|^2 = \mathbf{z}^{\mathsf H}\mathbf{z} = \sum|z_k|^2$ and $\langle\mathbf{y}, \mathbf{x}\rangle = \mathbf{y}^{\mathsf H}\mathbf{x}$. Each real concept has a complex translation: symmetric becomes Hermitian ($A^{\mathsf H} = A$), orthogonal becomes unitary ($U^{\mathsf H}U = I$), and the spectral theorem $A = Q\Lambda Q^{\mathsf T}$ becomes $A = U\Lambda U^{\mathsf H}$, still with real eigenvalues. The Fourier matrix $F_n$, with entries $W^{jk}$ and $W = e^{2\pi i/n}$, has orthogonal columns, $F_n^{\mathsf H}F_n = nI$, so its inverse is $\frac1n\bar F_n$. Its special structure, $W_{2m}^2 = W_m$, gives $F_{2m} = \begin{bmatrix}I & D\\ I & -D\end{bmatrix}\begin{bmatrix}F_m & 0\\ 0 & F_m\end{bmatrix}P$, and repeating the split reduces the cost of $F_n\mathbf{c}$ from $n^2$ to $\frac n2\log_2n$ multiplications.

- Always conjugate when you transpose: $\mathbf{z}^{\mathsf H}\mathbf{z}$ is a positive length squared, while $\mathbf{z}^{\mathsf T}\mathbf{z}$ can be zero or complex.
- Hermitian matrices have real eigenvalues, eigenvectors for different eigenvalues are orthogonal, and a full orthonormal set of eigenvectors can always be chosen; "complex symmetric" is not enough.
- Unitary matrices preserve lengths and inner products; their eigenvalues have modulus 1; $U^{-1} = U^{\mathsf H}$.
- $F_n$ is symmetric but (for $n > 2$) not Hermitian, and $F_n/\sqrt n$ is unitary; $F_n^2 = nJ$ for the reversal permutation $J$ of Exercise 12.
- The FFT uses the factorization $F_{2m} = \begin{bmatrix}I & D\\ I & -D\end{bmatrix}\begin{bmatrix}F_m & 0\\ 0 & F_m\end{bmatrix}P$ recursively; its cost is $\frac n2\log_2n$ multiplications for $n = 2^p$, against $n^2$.

## Sources

- 18.06 Linear Algebra, Spring 2010, MIT OpenCourseWare, Lecture 26 (video transcript, "Complex matrices; fast Fourier transform"): reasons for complex vectors, length $\mathbf{z}^{\mathsf H}\mathbf{z}$ and the failure of $\mathbf{z}^{\mathsf T}\mathbf{z}$ for $(1, i)$, inner product $\mathbf{y}^{\mathsf H}\mathbf{x}$, Hermitian matrices with the $2$ and $5$ and $3 \pm i$ example, unitary matrices and the real-to-complex dictionary, the Fourier matrix $F_n$ with $W = e^{2\pi i/n}$ and $n = 4$ and $n = 6$ pictures, orthogonality of columns of $F_4$ and $F_4^{-1} = F_4^{\mathsf H}$ after scaling, the $F_{64}$ to $F_{32}$ connection with the odd–even permutation and the diagonal matrix of powers of $W$, the recursion, the six fix-up factors and the count $\frac12n\log_2n$, and the $n = 1024$ comparison with a factor of about 200. https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
- 18.06 Problem Set 8 solutions: Problem 6.4.10 (the "false proof" that real matrices have real eigenvalues; cited in Section 14.4) and Problem 6.4.28 (the Hermitian matrix with $\lambda^2 - 4\lambda - 5 = 0$ and the proof that $A^{\mathsf H} = A$ gives real eigenvalues), adapted as Exercise 4. Problem Set 8 Problem 6.4.23 and the other problems of the set belong to other chapters.
- 18.06 Exam 3 and Exam 3 solutions: Problem 1 (the symmetric matrix $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$ is also orthogonal, eigenvalue $-1$ on $\mathbf{u}$ and $+1$ on vectors perpendicular to $\mathbf{u}$, trace equals the sum of eigenvalues), adapted to the complex case as Exercise 8; Problem 3 (a real matrix with eigenvalues $\pm 2i$ and the equation $d\mathbf{u}/dt = A\mathbf{u}$), adapted with new numbers as Exercise 9.
- Problem Set 9 solutions (also listed for this chapter in the course outline) cover positive definite matrices, springs and masses; no problem from it was needed here. They belong to Chapter 13 and Chapter 12.
- Cross-references within this book: Chapter 3 (transposes and permutation matrices), Chapter 9 (orthogonal matrices, Theorem 9.2), Chapter 11 (complex eigenvalues of real matrices), Chapter 12 (differential equations and Fourier series), Chapter 13 (Theorems 13.1 to 13.3).
- Supplementary and author-created: the geometric-series proof of Theorem 14.5, the proof of Theorem 14.6 by splitting the sum, the induction proof of Theorem 14.7, the discussion of aliasing and of polynomial multiplication ("Beyond the course"), the remark about Cooley and Tukey (1965), and the NumPy sign convention are not from the lecture. Worked examples 14.1 to 14.11 and Exercises 1 to 17 use original numbers except where marked as adapted.
