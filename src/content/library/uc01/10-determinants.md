## 10.1 One number for a square matrix

Twice already a curious number has turned up. In Chapter 1, two vectors $\mathbf{v}$ and $\mathbf{w}$ in the plane filled the whole plane exactly when $D = v_1w_2 - v_2w_1 \neq 0$. In Chapter 2 the inverse of $\begin{bmatrix} a & b\\ c & d\end{bmatrix}$ needed a division by $ad - bc$, and the matrix was invertible exactly when that number was not zero. So a 2 by 2 matrix carries one number that decides whether it can be inverted.

Does every square matrix carry such a number? Look at the rows $(1, 2, 3)$, $(4, 5, 6)$ and $(7, 8, 9)$. They lie in one plane through the origin, because the middle row is the average of the other two, so the matrix with these rows is singular. Change the last entry from 9 to 10 and the three rows no longer lie in a plane; the matrix becomes invertible. Nothing in the nine numbers shouts which case we are in. We would like a single quantity, computed from the entries, that is zero for the first matrix and nonzero for the second, and that works the same way for a 100 by 100 matrix.

That quantity is the **determinant**. Lecture 18 of 18.06 introduces it at the start of what Strang calls the second half of the course, the half that concentrates on square matrices. He says plainly why it is needed: the big reason is eigenvalues, the subject of Chapter 11. One number cannot tell you the whole matrix, but the determinant packs a remarkable amount into a single number. Here is what it will do for us:

- It tests invertibility: $A$ is invertible exactly when $\det A \neq 0$ (Section 10.3).
- It measures volume: $|\det A|$ is the volume of the box whose edges are the rows of $A$, and its sign records orientation (Section 10.10).
- It gives explicit formulas for $A^{-1}$ and for the solution of $A\mathbf{x} = \mathbf{b}$ (Sections 10.8 and 10.9).
- It finds eigenvalues: they are the numbers $\lambda$ with $\det(A - \lambda I) = 0$ (Chapter 11).

We write the determinant as $\det A$ or as $|A|$, with vertical bars instead of brackets: $\begin{vmatrix} a & b\\ c & d\end{vmatrix} = ad - bc$. The bars do not mean absolute value; a determinant can be negative.

How should we start? There is a formula for $\det A$ in terms of the entries, but for an $n$ by $n$ matrix it has $n!$ terms, and Strang refuses to begin with it: that big formula, he says, has too much packed into it. Instead he starts from three simple properties, shows that they pin the determinant down completely, and lets every formula follow. We follow the same route. Sections 10.2 to 10.4 build the determinant from its properties and compute it by elimination; Sections 10.5 to 10.7 derive the formulas; Sections 10.8 to 10.10 put them to work.

A picture to carry along: think of $\det A$ as the *signed volume* of the box whose edges are the rows of $A$. For the identity matrix the box is the unit cube, of volume 1. Stretch one edge by 3 and the volume triples. Let the edges fall into a plane and the volume is zero. The analogy is good, and Section 10.10 proves that it is exact, but it breaks in one place: volumes are never negative, while determinants are. The sign carries extra information, the *orientation* of the edges, and much of the care in this chapter goes into getting signs right.

## 10.2 Three properties that define the determinant

### Property 1: the identity has determinant 1

$$
\det I = 1 .
$$

This fixes the scale, exactly as the unit cube fixes the unit of volume. Strang remarks that he wishes the other two properties were as easy to state.

### Property 2: exchanging two rows reverses the sign

If $A'$ is $A$ with two rows exchanged, then $\det A' = -\det A$. For 2 by 2 matrices,

$$
\begin{vmatrix} c & d\\ a & b\end{vmatrix} = -\begin{vmatrix} a & b\\ c & d\end{vmatrix},
$$

which agrees with the formula: $cb - da = -(ad - bc)$.

Properties 1 and 2 already determine the determinant of every permutation matrix (Section 3.6). A permutation matrix is the identity with its rows reordered, and any reordering can be produced by a sequence of row exchanges. Each exchange flips the sign, so

$$
\det P = \begin{cases} +1 & \text{if } P \text{ comes from an even number of exchanges},\\ -1 & \text{if } P \text{ comes from an odd number of exchanges}. \end{cases}
$$

For example $\begin{vmatrix} 0 & 1\\ 1 & 0\end{vmatrix} = -1$ (one exchange), and the cyclic matrix $\begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0\end{bmatrix}$ has determinant $+1$: exchanging rows 1 and 3 gives $\begin{bmatrix} 1 & 0 & 0\\ 0 & 0 & 1\\ 0 & 1 & 0\end{bmatrix}$, and then exchanging rows 2 and 3 gives $I$, two exchanges in all.

A careful reader should object. Could the same permutation be reachable both by an even and by an odd number of exchanges? Then Property 2 would demand $\det P = +1$ and $\det P = -1$ at once, and the whole construction would collapse. Strang raises exactly this point at the end of Lecture 18 and says that it takes one more algebraic trick to see that it cannot happen. Section 10.5 supplies the trick. Until then we take on trust that every permutation is either even or odd, never both.

### Property 3: the determinant is linear in each row separately

Keep all rows but one fixed. Then the determinant behaves like a linear function of that one row:

- (3a) Multiplying one row by a number $t$ multiplies the determinant by $t$.
- (3b) If one row is a sum $\mathbf{r} + \mathbf{r}'$, the determinant is the sum of the two determinants with that row equal to $\mathbf{r}$ and to $\mathbf{r}'$, all other rows unchanged.

For 2 by 2 matrices, acting on the first row,

$$
\begin{vmatrix} ta & tb\\ c & d\end{vmatrix} = t\begin{vmatrix} a & b\\ c & d\end{vmatrix}, \qquad
\begin{vmatrix} a + a' & b + b'\\ c & d\end{vmatrix} = \begin{vmatrix} a & b\\ c & d\end{vmatrix} + \begin{vmatrix} a' & b'\\ c & d\end{vmatrix} .
$$

Check them against $ad - bc$. On the left, $(ta)d - (tb)c = t(ad - bc)$. On the right, $(a + a')d - (b + b')c = (ad - bc) + (a'd - b'c)$. Both hold.

The examples above act on the first row, but the rule is required for every row; in fact it is enough to assume it for the first row, because the other rows follow from Property 2. Strang's argument in Lecture 18: to use linearity in row $i$, exchange row $i$ with row 1 (the sign flips), use linearity in the first row, then exchange back (the sign flips back). Each of the resulting determinants has been flipped twice, so nothing has changed except that row $i$ has been split.

> **Warning: linear in each row, not linear in the matrix**
>
> Property 3 does **not** say $\det(A + B) = \det A + \det B$. That would change all rows at once. Take $A = B = I$ (2 by 2): $\det(A + B) = \det(2I) = 2\cdot 2 = 4$, while $\det A + \det B = 2$. Nor is $\det(tA) = t\det A$: multiplying the whole matrix by $t$ multiplies every one of its $n$ rows by $t$, so Property 3a applies $n$ times and $\det(tA) = t^n\det A$. Strang stresses both points in Lecture 18.

Those are all the properties we assume. The surprise of the next two sections is how much follows from them.

## 10.3 Seven consequences: Properties 4 to 10

Each new property is derived from the earlier ones. Keep the 2 by 2 formula $ad - bc$ in view as a check: every property must agree with it.

### Property 4: two equal rows give determinant 0

> **Property 4**
>
> If two rows of $A$ are equal, then $\det A = 0$.

**Proof.** Exchange the two equal rows. The matrix does not change, so its determinant does not change. But Property 2 says the determinant changes sign. A number equal to its own negative is zero: $D = -D$ gives $2D = 0$, so $D = 0$. ∎

Check: $\begin{vmatrix} a & b\\ a & b\end{vmatrix} = ab - ba = 0$. This matches what we know from Chapter 2: a square matrix with two equal rows has fewer than $n$ pivots and is singular.

### Property 5: elimination does not change the determinant

> **Property 5**
>
> Subtracting a multiple $\ell$ of row $i$ from a different row $k$ leaves the determinant unchanged.

**Proof.** The new row $k$ is (row $k$) $-\ \ell$ (row $i$), a sum of two rows. By Property 3b the new determinant is the sum of two determinants: $\det A$ itself, plus the determinant of the matrix whose row $k$ is $-\ell$ (row $i$). By Property 3a the second one equals $-\ell$ times the determinant of a matrix whose rows $i$ and $k$ are both equal to row $i$. That matrix has two equal rows, so by Property 4 its determinant is 0. The new determinant is $\det A - \ell\cdot 0 = \det A$. ∎

In the 2 by 2 case the three steps read

$$
\begin{vmatrix} a & b\\ c - \ell a & d - \ell b\end{vmatrix}
= \begin{vmatrix} a & b\\ c & d\end{vmatrix} + \begin{vmatrix} a & b\\ -\ell a & -\ell b\end{vmatrix}
= \begin{vmatrix} a & b\\ c & d\end{vmatrix} - \ell\begin{vmatrix} a & b\\ a & b\end{vmatrix}
= \begin{vmatrix} a & b\\ c & d\end{vmatrix} .
$$

Multiplying out gives the same thing: $a(d - \ell b) - b(c - \ell a) = ad - bc - \ell ab + \ell ab$. Strang points out that multiplying out is "cheating", because the aim is to derive everything from the properties, but it is a reassuring check.

This is the property that makes determinants computable. Elimination consists of exactly these steps, plus row exchanges, so it can carry any matrix to a triangular one while keeping track of the determinant.

### Property 6: a zero row gives determinant 0

> **Property 6**
>
> If $A$ has a row of zeros, then $\det A = 0$.

**Proof.** A zero row equals $0$ times itself. Apply Property 3a with $t = 0$ to that row: $\det A = 0\cdot\det A = 0$. ∎

(A second proof, in the spirit of Lecture 18: add any other row to the zero row. By Property 5 the determinant does not change, and now two rows are equal, so it is 0 by Property 4.)

### Property 7: a triangular matrix has determinant = product of the diagonal

> **Property 7**
>
> If $U$ is upper triangular with diagonal entries $d_1, d_2, \ldots, d_n$, then $\det U = d_1d_2\cdots d_n$. The same holds for lower triangular matrices.

**Proof.** Suppose first that every $d_i \neq 0$. The entries above the diagonal can be removed by elimination working upwards: subtract multiples of row $n$ from the rows above it to clear column $n$, then multiples of row $n - 1$ to clear column $n - 1$, and so on. These steps do not change the determinant (Property 5), and they leave the diagonal untouched, because each row used has zeros to the left of its diagonal entry. We reach the diagonal matrix with entries $d_1, \ldots, d_n$. Now factor $d_1$ out of row 1, $d_2$ out of row 2, and so on (Property 3a, $n$ times). What remains is the identity, whose determinant is 1 (Property 1):

$$
\det U = \begin{vmatrix} d_1 & & \\ & \ddots & \\ & & d_n\end{vmatrix} = d_1d_2\cdots d_n\,\det I = d_1d_2\cdots d_n .
$$

Now suppose some diagonal entry is zero, and let $d_k$ be the *last* zero on the diagonal, so $d_{k+1}, \ldots, d_n$ are nonzero. Row $k$ of $U$ has zeros in columns 1 to $k$. Its remaining entries, in columns $k + 1$ to $n$, can be removed by subtracting multiples of rows $k + 1, \ldots, n$, which have the nonzero entries $d_{k+1}, \ldots, d_n$ on the diagonal. Work from left to right: clear column $k + 1$ with row $k + 1$, then column $k + 2$ with row $k + 2$, and so on up to column $n$. (Left to right matters. Row $j$ has entries to the right of its diagonal, so subtracting it changes row $k$ in the columns after $j$, which are cleared later; it leaves the columns before $j$ alone because row $j$ has zeros there, so a column that has already been cleared stays clear.) Row $k$ becomes a zero row, so $\det U = 0$ by Properties 5 and 6. The product $d_1\cdots d_n$ is also 0, so the formula holds in this case too. For a lower triangular matrix run the same argument downwards. ∎

The upper entries "don't matter", as Strang puts it: only the diagonal survives. Check: $\begin{vmatrix} a & b\\ 0 & d\end{vmatrix} = ad - b\cdot 0 = ad$.

### Property 8: the determinant is zero exactly when the matrix is singular

> **Property 8 (the invertibility test)**
>
> A square matrix $A$ is invertible if and only if $\det A \neq 0$.

**Proof.** Run elimination on $A$, column by column, exchanging rows when needed. If in some column $k$ the diagonal position and every entry below it are zero, there is nothing to eliminate: skip the column, leaving a 0 in position $(k, k)$, and continue with column $k + 1$ and its diagonal position $(k + 1, k + 1)$. Every column ends up with zeros below its diagonal position, so the process always ends with an upper triangular matrix $U$. Exchanges flip the sign (Property 2) and the subtraction steps change nothing (Property 5), so

$$
\det A = \pm\det U = \pm\,u_{11}u_{22}\cdots u_{nn} \qquad \text{(Property 7)},
$$

with $+$ for an even number of exchanges and $-$ for an odd number. If $A$ is invertible, the pivot test (Theorem 2.5) says elimination produces $n$ nonzero pivots, which are the diagonal entries of $U$, so $\det A \neq 0$. If $A$ is singular, the pivot test says some column has no pivot, so some $u_{kk}$ is zero and $\det A = 0$. ∎

The proof contains the practical method for computing determinants, the subject of Section 10.4. It also adds a new line to the list of Theorem 2.7: for a square matrix, invertible, $n$ pivots, $A\mathbf{x} = \mathbf{0}$ only for $\mathbf{x} = \mathbf{0}$, and $\det A \neq 0$ all say the same thing.

### Uniqueness: the three properties leave no freedom

The proof of Property 8 has a consequence that is worth stating on its own, because two later proofs depend on it.

> **Theorem 10.1 (the determinant is unique)**
>
> Suppose a function $D$ assigns a number to every $n$ by $n$ matrix and satisfies Properties 1, 2 and 3. Then $D(A) = \det A$ for every $A$.

**Proof.** Properties 4 to 7 were derived from Properties 1 to 3 alone, so $D$ satisfies them too. Elimination carries $A$ to an upper triangular $U$ through exchanges and subtraction steps, and the derivation above shows $D(A) = \pm u_{11}\cdots u_{nn}$, with the sign given by the number of exchanges. The right-hand side does not mention $D$ at all; it is the same number for every function with the three properties. ∎

Uniqueness is not existence. The theorem says there is *at most* one such function; that there is one at all (that the three properties do not contradict each other) is the content of the big formula in Section 10.5.

### Property 9: the determinant of a product is the product of the determinants

> **Property 9 (product rule)**
>
> For $n$ by $n$ matrices $A$ and $B$, $\det(AB) = (\det A)(\det B)$.

Strang calls this rule very valuable and admits that it seems to come out of the blue: determinants are not additive, yet they are multiplicative. Lecture 18 states it without proof. Here is a proof built on Theorem 10.1.

**Proof.** *Case 1: $\det B = 0$.* Then $B$ is singular (Property 8), so $B\mathbf{x} = \mathbf{0}$ for some $\mathbf{x} \neq \mathbf{0}$ (Theorem 2.7). Then $(AB)\mathbf{x} = A(B\mathbf{x}) = \mathbf{0}$, so $AB$ is singular as well, and $\det(AB) = 0 = (\det A)\cdot 0$.

*Case 2: $\det B \neq 0$.* Keep $B$ fixed and define a function of $A$ by

$$
D(A) = \frac{\det(AB)}{\det B} .
$$

We check the three properties for $D$, using the fact (Section 2.6) that row $i$ of $AB$ is (row $i$ of $A$) times $B$.

- Property 1: $D(I) = \det(IB)/\det B = \det B/\det B = 1$.
- Property 2: exchanging rows $i$ and $j$ of $A$ exchanges rows $i$ and $j$ of $AB$, so $\det(AB)$ changes sign and so does $D(A)$.
- Property 3: row $i$ of $AB$ is $\mathbf{r}B$, where $\mathbf{r}$ is row $i$ of $A$, and $(t\mathbf{r})B = t(\mathbf{r}B)$, $(\mathbf{r} + \mathbf{r}')B = \mathbf{r}B + \mathbf{r}'B$. The other rows of $AB$ depend only on the other rows of $A$. So when only row $i$ of $A$ varies, $\det(AB)$ is linear in it, and so is $D(A)$.

By Theorem 10.1, $D(A) = \det A$, that is $\det(AB) = (\det A)(\det B)$. ∎

Three consequences follow at once.

- **Inverse.** If $A$ is invertible, $\det(A^{-1})\det A = \det(A^{-1}A) = \det I = 1$, so $\det A^{-1} = 1/\det A$. Lecture 18 checks it on a diagonal matrix: $\begin{bmatrix} 2 & 0\\ 0 & 3\end{bmatrix}$ has determinant 6 and its inverse, with diagonal $\tfrac12$ and $\tfrac13$, has determinant $\tfrac16$.
- **Powers.** $\det(A^2) = (\det A)^2$, and in general $\det(A^k) = (\det A)^k$.
- **Order does not matter.** $\det(AB) = (\det A)(\det B) = (\det B)(\det A) = \det(BA)$, even though $AB$ and $BA$ are usually different matrices.

### Property 10: the transpose has the same determinant

> **Property 10**
>
> For every square matrix, $\det A^{\mathsf T} = \det A$.

Check: $\begin{vmatrix} a & c\\ b & d\end{vmatrix} = ad - cb$, the same as $\begin{vmatrix} a & b\\ c & d\end{vmatrix}$. Lecture 18 sketches a proof through $A = LU$, covering, as Strang says, almost every case. Here is the complete version, using $PA = LU$ from Section 3.7.

**Proof.** If $A$ is singular, so is $A^{\mathsf T}$: if $A^{\mathsf T}$ had an inverse, then $\big((A^{\mathsf T})^{-1}\big)^{\mathsf T}$ would be an inverse of $A$ (Theorem 3.4). Both determinants are then 0 by Property 8.

If $A$ is invertible, Theorem 3.6 gives $PA = LU$, with $P$ a permutation matrix, $L$ lower triangular with 1s on its diagonal, and $U$ upper triangular. Transposing (Theorem 3.3) gives $A^{\mathsf T}P^{\mathsf T} = U^{\mathsf T}L^{\mathsf T}$. Take determinants of both equations with Property 9:

$$
\det P\,\det A = \det L\,\det U, \qquad \det A^{\mathsf T}\,\det P^{\mathsf T} = \det U^{\mathsf T}\,\det L^{\mathsf T} .
$$

Now compare the pieces. $L$ and $L^{\mathsf T}$ are triangular with 1s on the diagonal, so both have determinant 1 (Property 7). $U$ and $U^{\mathsf T}$ are triangular with the same diagonal, so they have the same determinant. Finally $P^{\mathsf T} = P^{-1}$ (Theorem 3.5), so $\det P^{\mathsf T} = 1/\det P$, and since $\det P = \pm 1$ this equals $\det P$. The two equations become $\det P\,\det A = \det U$ and $\det A^{\mathsf T}\,\det P = \det U$. Dividing by $\det P \neq 0$ gives $\det A^{\mathsf T} = \det A$. ∎

Property 10 doubles every rule: whatever is true for rows is true for columns. Exchanging two columns reverses the sign; the determinant is linear in each column separately; a zero column or two equal columns give 0; and subtracting a multiple of one column from another leaves the determinant unchanged. To see any of these, transpose (the determinant is unchanged), apply the row rule, and transpose back.

> **Worked example 10.1: using the properties without a formula**
>
> A 3 by 3 matrix $A$ has $\det A = 5$. Then:
>
> $\det(2A) = 2^3\cdot 5 = 40$, because each of the three rows contributes a factor 2 (Property 3a three times).
>
> $\det(-A) = (-1)^3\cdot 5 = -5$. (For a 4 by 4 matrix the sign would not change: $(-1)^4 = 1$.)
>
> $\det(A^2) = 5^2 = 25$ and $\det(A^{-1}) = \tfrac15$ (Property 9).
>
> $\det(A^{\mathsf T}) = 5$ (Property 10), and $\det(A^{\mathsf T}A) = 5\cdot 5 = 25$.
>
> Exchanging rows 1 and 3 gives determinant $-5$ (Property 2). Replacing row 1 by (row 1) $+ 3$(row 2) gives 5 (Property 5). Replacing row 1 by $3$(row 1) $+$ (row 2) gives $15$: by Property 3b it splits into $3\det A$ plus the determinant of a matrix with two equal rows, which is 0.
>
> Finally $A$ is invertible, since $5 \neq 0$ (Property 8), and for any 3 by 3 matrix $B$ with $\det B = -2$ we know $\det(AB) = -10$ without knowing a single entry of either matrix.

In Lecture 18 Strang reads $\det(2A) = 2^n\det A$ as a statement about volume: double every edge of a box in three dimensions and its volume is multiplied by $2^3 = 8$. Section 10.10 makes the connection with volume precise.
## 10.4 The pivot formula: how determinants are really computed

The proof of Property 8 is also an algorithm. Elimination carries $A$ to an upper triangular $U$ whose diagonal holds the pivots, so

$$
\det A = \pm\,(\text{product of the pivots}) = \pm\,d_1d_2\cdots d_n ,
$$

with the plus sign when an even number of row exchanges was used and the minus sign when the number was odd. In the language of Section 3.7, $PA = LU$ gives $\det P\,\det A = \det L\,\det U = d_1\cdots d_n$, and since $\det P = \pm 1$ we can multiply both sides by $\det P$ to get $\det A = \det P\cdot d_1\cdots d_n$. Strang calls this the way MATLAB, or any reasonable software, computes a determinant: eliminate, multiply the pivots, and watch the sign of the exchanges.

The 2 by 2 case shows that the properties really do reproduce the familiar formula. If $a \neq 0$, the multiplier is $c/a$ and the second pivot is $d - (c/a)b$, so

$$
\begin{vmatrix} a & b\\ c & d\end{vmatrix} = \begin{vmatrix} a & b\\ 0 & d - \frac{c}{a}b\end{vmatrix} = a\Big(d - \frac{c}{a}b\Big) = ad - bc .
$$

If $a = 0$ but $c \neq 0$, exchange the rows: $\begin{vmatrix} c & d\\ 0 & b\end{vmatrix} = cb$, and one exchange gives $\det A = -cb$, which is $ad - bc$ with $a = 0$. If $a = c = 0$ the first column has no pivot at all and the determinant is 0, again equal to $ad - bc$. All cases agree. Strang makes the point that this time the formula was *derived* from the properties, not remembered.

> **Worked example 10.2: a determinant by elimination, with an exchange**
>
> Find $\det A$ for $A = \begin{bmatrix} 0 & 2 & 1\\ 3 & 1 & 2\\ 6 & 4 & 1\end{bmatrix}$.
>
> The (1, 1) entry is 0, so exchange rows 1 and 2 (the sign flips once): $\begin{bmatrix} 3 & 1 & 2\\ 0 & 2 & 1\\ 6 & 4 & 1\end{bmatrix}$.
>
> Column 1: $\ell_{21} = 0$ and $\ell_{31} = 6/3 = 2$, so row 3 becomes $(6, 4, 1) - 2(3, 1, 2) = (0, 2, -3)$.
>
> Column 2: $\ell_{32} = 2/2 = 1$, so row 3 becomes $(0, 2, -3) - (0, 2, 1) = (0, 0, -4)$.
>
> Now $U = \begin{bmatrix} 3 & 1 & 2\\ 0 & 2 & 1\\ 0 & 0 & -4\end{bmatrix}$ with pivots 3, 2 and $-4$, whose product is $-24$. One exchange was used, so $\det A = -(-24) = 24$. Section 10.6 confirms this with a completely different method.

### What it costs

Elimination on an $n$ by $n$ matrix needs about $n^3/3$ multiplications (Section 3.4), so a 100 by 100 determinant costs roughly $333\,000$ of them, a fraction of a second. Section 10.5 writes the determinant as a sum of $n!$ products. For $n = 20$ that is $20! \approx 2.43\times 10^{18}$ products; a computer evaluating a billion of them per second would need about 77 years. The pivot formula is the only practical method for large matrices. The other formulas earn their place in a different way: they show how the determinant depends on the entries.

Chapter 3 already met a determinant through its pivots. The second-difference matrix $K$ of Section 3.4, with 2 on the diagonal and $-1$ beside it, has pivots $\tfrac21, \tfrac32, \tfrac43, \ldots, \tfrac{n+1}{n}$. Their product telescopes, so $\det K = n + 1$. Section 10.7 rederives this by a different route.

> **Limitation: the size of a determinant is not a measure of near-singularity**
>
> The test "$\det A = 0$ exactly when $A$ is singular" is exact. The *size* of $\det A$, however, says little about how close $A$ is to being singular. The 100 by 100 matrix $0.1\,I$ has $\det = 0.1^{100} = 10^{-100}$, yet its inverse $10\,I$ is as harmless as a matrix can be. Problem Set 6 shows the other side with the Hilbert matrices, whose $(i, j)$ entry is $1/(i + j - 1)$: they are notoriously hard to work with, and their determinants shrink extremely fast. The 5 by 5 Hilbert matrix has pivots $1, \tfrac1{12}, \tfrac1{180}, \tfrac1{2800}, \tfrac1{44100}$ and determinant $1/266\,716\,800\,000 \approx 3.75\times 10^{-12}$. The same problem set reports that random 100 by 100 matrices typically have enormous determinants. Software therefore judges near-singularity by other means (the relative sizes of pivots, or the singular values of Chapter 16), not by the determinant.

## 10.5 The big formula

Elimination computes $\det A$ efficiently, but the answer emerges from a long chain of multipliers. Lecture 19 asks for an explicit formula in the entries themselves, and finds it with nothing but Property 3.

### Two by two, by splitting rows

Write the first row $(a, b)$ as $(a, 0) + (0, b)$ and use linearity in row 1. Then split the second row $(c, d) = (c, 0) + (0, d)$ in each piece:

$$
\begin{vmatrix} a & b\\ c & d\end{vmatrix}
= \begin{vmatrix} a & 0\\ c & d\end{vmatrix} + \begin{vmatrix} 0 & b\\ c & d\end{vmatrix}
= \begin{vmatrix} a & 0\\ c & 0\end{vmatrix} + \begin{vmatrix} a & 0\\ 0 & d\end{vmatrix} + \begin{vmatrix} 0 & b\\ c & 0\end{vmatrix} + \begin{vmatrix} 0 & b\\ 0 & d\end{vmatrix} .
$$

The first and last pieces have a zero column, so they vanish (Property 6 in its column form). The second is diagonal: $ad$. The third becomes diagonal after one exchange: $-bc$. Total: $ad - bc$.

### Three by three: 27 pieces, 6 survivors

For a 3 by 3 matrix, split each row into three pieces, each keeping one entry of the row and zeros elsewhere. That produces $3\cdot 3\cdot 3 = 27$ determinants. A piece survives only if the three entries it keeps sit in three *different* columns: if two rows keep entries in the same column, some other column is entirely zero and the piece is 0. So each survivor takes **one entry from each row and one from each column**, and its column numbers form a permutation of $(1, 2, 3)$. There are $3! = 6$ of them. Factor the three entries out of their rows (Property 3a, once per row), and what remains is a permutation matrix with determinant $\pm 1$. For example,

$$
\begin{vmatrix} 0 & 0 & a_{13}\\ a_{21} & 0 & 0\\ 0 & a_{32} & 0\end{vmatrix} = a_{13}a_{21}a_{32}\begin{vmatrix} 0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0\end{vmatrix} = +a_{13}a_{21}a_{32},
$$

since the column order $(3, 1, 2)$ takes two exchanges to restore. Adding the six survivors gives

$$
\det A = a_{11}a_{22}a_{33} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} .
$$

The figure shows the six patterns: in each 3 by 3 grid the three chosen entries are marked, one in every row and every column, with the sign of the permutation beside it.

<!-- visual:f10-1 -->

### The big formula for n by n

The same argument works for any size. A surviving term chooses an entry from row 1 in some column $\alpha$, an entry from row 2 in a different column $\beta$, and so on down to row $n$ in the one remaining column $\omega$ (Strang's choice of letters). The column numbers $(\alpha, \beta, \ldots, \omega)$ form a permutation of $(1, 2, \ldots, n)$, and

$$
\det A = \sum_{\text{all } n! \text{ permutations } (\alpha,\, \beta,\, \ldots,\, \omega)} \big(\det P_{\alpha\beta\cdots\omega}\big)\; a_{1\alpha}\,a_{2\beta}\cdots a_{n\omega},
$$

where $P_{\alpha\beta\cdots\omega}$ is the permutation matrix with its 1s in positions $(1, \alpha), (2, \beta), \ldots, (n, \omega)$, and so has determinant $+1$ or $-1$. Strang calls this the **big formula**. When a single letter is more convenient we write $\sigma$ for the permutation and $\sigma(i)$ for the column chosen in row $i$, so $\sigma(1) = \alpha$, $\sigma(2) = \beta$, and so on, and $P_\sigma$ for its permutation matrix.

Why $n!$ terms? Row 1 can choose its column in $n$ ways; row 2 then has $n - 1$ columns left; row 3 has $n - 2$; and so on. That gives $n(n - 1)\cdots 1 = n!$ terms: 2 for $n = 2$, 6 for $n = 3$, 24 for $n = 4$, 120 for $n = 5$. For $n \geq 2$, half have a plus sign and half a minus sign. Exchanging the column choices of rows 1 and 2 turns every permutation into another one with one more exchange, hence of the opposite sign (Theorem 10.2 below makes this precise), and doing it twice returns the original; so the terms come in pairs of opposite sign.

Two quick checks. For $A = I$ only the term $a_{11}a_{22}\cdots a_{nn} = 1$ is nonzero, so $\det I = 1$. For an upper triangular $U$, every permutation other than the identity has some row $i$ whose chosen column $\sigma(i)$ is smaller than $i$ (if every $\sigma(i) \geq i$, then because the $\sigma(i)$ add up to $1 + 2 + \cdots + n$, every $\sigma(i)$ equals $i$). That chosen entry sits below the diagonal and is zero. Only the diagonal term survives, confirming Property 7.

> **Warning: the "diagonals" trick is only for 3 by 3**
>
> In the 3 by 3 formula the plus terms run down to the right and the minus terms down to the left, which suggests a picture of diagonals (Sarrus's rule). Strang warns in Lecture 19 that this picture is wrong for 4 by 4. For example the 4 by 4 matrix with 1s on the anti-diagonal (the diagonal from top right to bottom left) has determinant $+1$, since exchanging rows 1 and 4 and then rows 2 and 3 restores $I$. Its 3 by 3 relative has determinant $-1$, because a single exchange of rows 1 and 3 restores $I$.

> **Worked example 10.3: the six terms, and a check by pivots**
>
> Let $A = \begin{bmatrix} 2 & 1 & 3\\ 1 & 4 & 1\\ 0 & 2 & 5\end{bmatrix}$. The six terms of the big formula are
>
> $a_{11}a_{22}a_{33} = 2\cdot4\cdot5 = 40$, $\ -a_{11}a_{23}a_{32} = -2\cdot1\cdot2 = -4$, $\ -a_{12}a_{21}a_{33} = -1\cdot1\cdot5 = -5$,
>
> $a_{12}a_{23}a_{31} = 1\cdot1\cdot0 = 0$, $\ a_{13}a_{21}a_{32} = 3\cdot1\cdot2 = 6$, $\ -a_{13}a_{22}a_{31} = -3\cdot4\cdot0 = 0$.
>
> So $\det A = 40 - 4 - 5 + 0 + 6 - 0 = 37$.
>
> By elimination: $\ell_{21} = \tfrac12$ turns row 2 into $(0, \tfrac72, -\tfrac12)$; $\ell_{31} = 0$; then $\ell_{32} = 2/\tfrac72 = \tfrac47$ turns row 3 into $(0, 2, 5) - \tfrac47(0, \tfrac72, -\tfrac12) = (0, 0, 5 + \tfrac27) = (0, 0, \tfrac{37}{7})$. The pivots are $2, \tfrac72, \tfrac{37}{7}$, and their product is $2\cdot\tfrac72\cdot\tfrac{37}{7} = 37$. The pivots are fractions, yet their product is the integer that the big formula produces directly.

### Even and odd permutations, settled

We now pay the debt from Section 10.2. Describe a permutation by its list of column choices $\sigma = (\sigma(1), \ldots, \sigma(n))$. An **inversion** is a pair of positions $i < j$ that are out of order, $\sigma(i) > \sigma(j)$. Let $N(\sigma)$ be the number of inversions. The identity has $N = 0$. For $\sigma = (3, 1, 4, 2)$ the inversions are the pairs of values $(3, 1)$, $(3, 2)$ and $(4, 2)$, so $N = 3$.

> **Theorem 10.2 (parity of a permutation)**
>
> Exchanging two entries of a permutation changes its number of inversions by an odd number. Consequently every way of producing a permutation $\sigma$ from the identity by exchanges uses a number of exchanges with the same parity as $N(\sigma)$, and $\det P_\sigma = (-1)^{N(\sigma)}$.

**Proof.** Exchange the entries in positions $i < j$, and call their values $p = \sigma(i)$ and $q = \sigma(j)$. Sort the pairs of positions into four kinds.

- Pairs involving neither $i$ nor $j$: nothing about them changes.
- For a position $k$ outside the range from $i$ to $j$, the two pairs $\{k, i\}$ and $\{k, j\}$ simply trade the values $p$ and $q$ between them, so together they contain the same number of inversions as before.
- For a position $k$ strictly between $i$ and $j$, with value $c$: before the exchange the pairs $(i, k)$ and $(k, j)$ contain $[p > c] + [c > q]$ inversions, and afterwards $[q > c] + [c > p]$, where $[\,\cdot\,]$ is 1 when the statement is true and 0 when it is false. The change is $\big([q > c] - [c > q]\big) + \big([c > p] - [p > c]\big)$. Each bracketed difference is $+1$ or $-1$, so the change is $-2$, 0 or $+2$: always even.
- The pair $(i, j)$ itself: it was an inversion exactly when $p > q$, and afterwards exactly when $q > p$. It changes by $\pm 1$.

The total change is an even number plus $\pm 1$, which is odd. Starting from the identity ($N = 0$, even) each exchange switches the parity of $N$, so after $m$ exchanges $N(\sigma)$ has the parity of $m$. Every route to $\sigma$ therefore uses an even number of exchanges if $N(\sigma)$ is even and an odd number if it is odd, and $\det P_\sigma = (-1)^m = (-1)^{N(\sigma)}$. ∎

Check with $\sigma = (3, 1, 4, 2)$: exchanging positions 1 and 2 gives $(1, 3, 4, 2)$, then positions 2 and 4 give $(1, 2, 4, 3)$, then positions 3 and 4 give $(1, 2, 3, 4)$. Three exchanges, and $N = 3$: both odd, so $\det P_\sigma = -1$.

### The three properties are consistent

Theorem 10.1 showed that at most one function has Properties 1, 2 and 3. The big formula shows that one does. It has Property 1, as checked above. It has Property 3: every term contains exactly one entry from row $i$, so every term, and therefore the sum, is linear in row $i$ when the other rows are fixed. And it has Property 2: if $A'$ is $A$ with rows $i$ and $j$ exchanged, the term of $\det A'$ belonging to $\sigma$ is the term of $\det A$ belonging to the permutation $\sigma'$ obtained from $\sigma$ by exchanging the values in positions $i$ and $j$; as $\sigma$ runs through all permutations so does $\sigma'$, and by Theorem 10.2 the sign of $\sigma'$ is opposite to that of $\sigma$. So every term changes sign and $\det A' = -\det A$. In Strang's summary at the end of Lecture 18, the determinant is well defined by Properties 1, 2 and 3, and it has Properties 4 to 10.

> **Worked example 10.4: a big formula with only two surviving terms**
>
> In Lecture 19 Strang improvises a 4 by 4 matrix of zeros and ones and finds that only two of its 24 terms are nonzero. Here is a matrix of the same kind:
>
> $A = \begin{bmatrix} 1 & 1 & 0 & 0\\ 0 & 1 & 1 & 0\\ 0 & 0 & 1 & 1\\ 1 & 0 & 0 & 1\end{bmatrix}$.
>
> A nonzero term needs a 1 from every row and column. Row 1 can use column 1 or 2. If row 1 uses column 1, row 4 (which has 1s only in columns 1 and 4) must use column 4, then row 3 must use column 3, and row 2 column 2: the identity, sign $+1$. If row 1 uses column 2, row 2 must use column 3, row 3 column 4 and row 4 column 1: $\sigma = (2, 3, 4, 1)$, with inversions $(2, 1)$, $(3, 1)$, $(4, 1)$, so $N = 3$ and the sign is $-1$.
>
> So $\det A = 1 - 1 = 0$, and $A$ is singular. A dependency confirms it: row 1 $-$ row 2 $+$ row 3 $-$ row 4 $= (1, 1, 0, 0) - (0, 1, 1, 0) + (0, 0, 1, 1) - (1, 0, 0, 1) = (0, 0, 0, 0)$. The same signs work on the columns, so $\mathbf{x} = (1, -1, 1, -1)$ solves $A\mathbf{x} = \mathbf{0}$.
>
> The 3 by 3 matrix of the same pattern, with rows $(1, 1, 0)$, $(0, 1, 1)$, $(1, 0, 1)$, again has two surviving terms, the identity and $(2, 3, 1)$. But $(2, 3, 1)$ has only two inversions, so both terms are $+1$ and the determinant is 2. The parity of a cycle depends on its length.

## 10.6 Cofactors: determinants from smaller determinants

### Grouping the big formula

The big formula spreads everything out. Cofactors organize it. Lecture 19 takes the 3 by 3 formula and collects the terms by which entry of row 1 they use:

$$
\det A = a_{11}\big(a_{22}a_{33} - a_{23}a_{32}\big) + a_{12}\big(a_{23}a_{31} - a_{21}a_{33}\big) + a_{13}\big(a_{21}a_{32} - a_{22}a_{31}\big) .
$$

Each bracket is, up to sign, a 2 by 2 determinant: once an entry $a_{1j}$ has used up row 1 and column $j$, the rest of the term must pick one entry from each remaining row and each remaining column, which is exactly a term of the determinant of the smaller matrix left over. The first bracket is $\begin{vmatrix} a_{22} & a_{23}\\ a_{32} & a_{33}\end{vmatrix}$. The second is $-\begin{vmatrix} a_{21} & a_{23}\\ a_{31} & a_{33}\end{vmatrix}$, with a minus sign. The third is $+\begin{vmatrix} a_{21} & a_{22}\\ a_{31} & a_{32}\end{vmatrix}$.

**Definition.** Let $M_{ij}$ be the $(n - 1)$ by $(n - 1)$ matrix obtained from $A$ by deleting row $i$ and column $j$. The **cofactor** of $a_{ij}$ is

$$
C_{ij} = (-1)^{i+j}\det M_{ij} .
$$

The determinant $\det M_{ij}$ without the sign is called a *minor*; the cofactor builds the sign in. The sign $(-1)^{i+j}$ is $+$ when $i + j$ is even and $-$ when it is odd, which gives the checkerboard pattern Strang draws:

$$
\begin{bmatrix} + & - & + & - & \cdots\\ - & + & - & + & \cdots\\ + & - & + & - & \cdots\\ - & + & - & + & \cdots\\ \vdots & & & & \ddots \end{bmatrix}
$$

> **Theorem 10.3 (cofactor expansion)**
>
> For every row $i$, $\det A = a_{i1}C_{i1} + a_{i2}C_{i2} + \cdots + a_{in}C_{in}$. For every column $j$, $\det A = a_{1j}C_{1j} + a_{2j}C_{2j} + \cdots + a_{nj}C_{nj}$.

For a 2 by 2 matrix along row 1: the cofactor of $a$ is $d$ (delete row 1 and column 1) and the cofactor of $b$ is $-c$ (delete row 1 and column 2, and $1 + 2$ is odd). So $\det A = a\cdot d + b\cdot(-c)$, which Strang calls practically the world's smallest example.

**Proof.** We first need a small fact about block matrices: if $M$ is $(n - 1)$ by $(n - 1)$ and $\mathbf{v}$ is any column, then

$$
\det\begin{bmatrix} 1 & \mathbf{0}^{\mathsf T}\\ \mathbf{v} & M\end{bmatrix} = \det M .
$$

Subtracting $v_k$ times row 1, which is $(1, 0, \ldots, 0)$, from each lower row $k$ removes $\mathbf{v}$ without touching $M$ (Property 5). The function $M \mapsto \det\begin{bmatrix} 1 & \mathbf{0}^{\mathsf T}\\ \mathbf{0} & M\end{bmatrix}$ satisfies Properties 1, 2 and 3 for $(n - 1)$ by $(n - 1)$ matrices: $M = I$ gives the big identity; exchanging two rows of $M$ exchanges two rows of the big matrix; and each row of the big matrix below the first is $(0, \text{row of } M)$, which is linear in that row of $M$. So by Theorem 10.1 it equals $\det M$.

*Row 1.* Row 1 of $A$ is $a_{11}\mathbf{e}_1^{\mathsf T} + \cdots + a_{1n}\mathbf{e}_n^{\mathsf T}$, where $\mathbf{e}_j^{\mathsf T}$ has a 1 in position $j$. By linearity in row 1, $\det A = \sum_j a_{1j}\det A^{(j)}$, where $A^{(j)}$ is $A$ with row 1 replaced by $\mathbf{e}_j^{\mathsf T}$. In $A^{(j)}$, move column $j$ to the front by exchanging it with column $j - 1$, then with column $j - 2$, and so on: $j - 1$ exchanges of neighbouring columns, which leave the other columns in their original order. The result has first row $(1, 0, \ldots, 0)$ and lower right block $M_{1j}$, so by the block fact its determinant is $\det M_{1j}$. Each column exchange flipped the sign, so $\det A^{(j)} = (-1)^{j-1}\det M_{1j} = (-1)^{1+j}\det M_{1j} = C_{1j}$.

*Row $i$.* Move row $i$ to the top by $i - 1$ exchanges of neighbouring rows; the other rows keep their order. The new matrix $\tilde A$ has $\det\tilde A = (-1)^{i-1}\det A$, its first row is row $i$ of $A$, and deleting its row 1 and column $j$ leaves exactly $M_{ij}$. Expanding $\tilde A$ along its first row,

$$
\det A = (-1)^{i-1}\det\tilde A = (-1)^{i-1}\sum_{j} a_{ij}(-1)^{1+j}\det M_{ij} = \sum_j a_{ij}(-1)^{i+j}\det M_{ij} = \sum_j a_{ij}C_{ij} .
$$

*Columns.* Apply the row expansion to $A^{\mathsf T}$, which has the same determinant (Property 10). Deleting row $j$ and column $i$ of $A^{\mathsf T}$ gives the transpose of $M_{ij}$, with the same determinant, and the sign $(-1)^{j+i}$ is the same, so the expansion of $A^{\mathsf T}$ along row $j$ is the expansion of $A$ down column $j$. ∎

The cofactor formula could have been the starting point of the whole subject: it builds an $n$ by $n$ determinant from determinants of size $n - 1$, those from size $n - 2$, and so on down to 1 by 1. Strang compares the three formulas in Lecture 19. The pivot formula has all the complicated mess built in, efficiently. The big formula has the mess spread out over $n!$ terms. The cofactor formula sits in between, easy numbers times smaller determinants, and it is the right tool when a row or column has many zeros, and for proofs.

> **Worked example 10.5: expand where the zeros are**
>
> Let $A = \begin{bmatrix} 2 & 0 & 1 & 3\\ 1 & 0 & 0 & 2\\ 0 & 3 & 1 & 1\\ 4 & 0 & 2 & 1\end{bmatrix}$. Column 2 has a single nonzero entry, $a_{32} = 3$, so expand down column 2: $\det A = 3\,C_{32}$, and $3 + 2$ is odd, so
>
> $\det A = -3\det M_{32}$ with $M_{32} = \begin{bmatrix} 2 & 1 & 3\\ 1 & 0 & 2\\ 4 & 2 & 1\end{bmatrix}$ (rows 1, 2, 4 and columns 1, 3, 4 of $A$).
>
> Expand $M_{32}$ along its row 2, $(1, 0, 2)$, which has a zero. Its cofactors there are $C_{21} = -\begin{vmatrix} 1 & 3\\ 2 & 1\end{vmatrix} = -(1 - 6) = 5$ and $C_{23} = -\begin{vmatrix} 2 & 1\\ 4 & 2\end{vmatrix} = -(4 - 4) = 0$. So $\det M_{32} = 1\cdot 5 + 0 + 2\cdot 0 = 5$.
>
> Therefore $\det A = -3\cdot 5 = -15$. Two expansions replaced the 24 terms of the big formula by one 3 by 3 determinant and two 2 by 2 determinants.
>
> Also, Worked example 10.2 found $\det\begin{bmatrix} 0 & 2 & 1\\ 3 & 1 & 2\\ 6 & 4 & 1\end{bmatrix} = 24$ by elimination. Along row 1: $0\cdot C_{11} + 2\cdot C_{12} + 1\cdot C_{13}$ with $C_{12} = -(3\cdot 1 - 2\cdot 6) = 9$ and $C_{13} = 3\cdot 4 - 1\cdot 6 = 6$, giving $18 + 6 = 24$. The two methods agree.

## 10.7 Tridiagonal matrices and recurrences

Cofactors are at their best on matrices with a lot of zeros away from the main diagonal. The most important family is the **tridiagonal** matrices: nonzero entries only on the main diagonal and on the two diagonals next to it. Lecture 19 ends with such a family, and the method extends to any tridiagonal matrix with constant diagonals.

> **Theorem 10.4 (tridiagonal recurrence)**
>
> Let $T_n$ be the $n$ by $n$ tridiagonal matrix with every diagonal entry $a$, every entry just above the diagonal $b$ and every entry just below it $c$, and let $D_n = \det T_n$. Then $D_1 = a$, $D_2 = a^2 - bc$, and for $n \geq 3$ the determinants satisfy the recurrence $D_n = a\,D_{n-1} - bc\,D_{n-2}$.

**Proof.** Expand along row 1, which is $(a, b, 0, \ldots, 0)$: $D_n = a\,C_{11} + b\,C_{12}$. Deleting row 1 and column 1 leaves $T_{n-1}$, so $C_{11} = D_{n-1}$. Deleting row 1 and column 2 leaves a matrix whose first column is $(c, 0, \ldots, 0)$, because column 1 of $T_n$ had only $a$ and $c$ in it and the $a$ was in the deleted row. Expand that matrix down its first column: the only term is $c$ times the determinant of what remains when its first row and column are also deleted, which is $T_{n-2}$. So $\det M_{12} = c\,D_{n-2}$ and $C_{12} = -c\,D_{n-2}$, because $1 + 2$ is odd. Hence $D_n = a\,D_{n-1} - bc\,D_{n-2}$. ∎

Three choices of $a$, $b$, $c$ show three very different behaviours.

**All ones (Lecture 19).** With $a = b = c = 1$ the recurrence is $D_n = D_{n-1} - D_{n-2}$, starting from $D_1 = 1$ and $D_2 = 0$. Strang finds $D_3 = -1$ directly and $D_4 = D_3 - D_2 = -1$ by cofactors, and then the sequence runs

$$
1,\ 0,\ -1,\ -1,\ 0,\ 1,\ 1,\ 0,\ -1,\ -1,\ 0,\ 1,\ \ldots
$$

It repeats with period 6, so, as Strang concludes, the 61 by 61 determinant equals $D_1 = 1$.

**The second-difference matrix $K$.** With $a = 2$, $b = c = -1$ the recurrence is $D_n = 2D_{n-1} - D_{n-2}$, with $D_1 = 2$ and $D_2 = 4 - 1 = 3$. The values $2, 3, 4, 5, \ldots$ suggest $D_n = n + 1$, and the recurrence confirms it: if $D_{n-1} = n$ and $D_{n-2} = n - 1$, then $D_n = 2n - (n - 1) = n + 1$. This agrees with the pivots of Section 10.4.

**Fibonacci numbers (Problem Set 7).** With $a = 1$ and $b = -1$, $c = 1$ (so $bc = -1$) the recurrence becomes $D_n = D_{n-1} + D_{n-2}$, with $D_1 = 1$ and $D_2 = 1 + 1 = 2$. The determinants are $1, 2, 3, 5, 8, 13, \ldots$: Fibonacci numbers.

The figure plots the three sequences side by side.

<!-- visual:f10-2 -->

Look at what the figure shows. The same kind of rule, "the next number is a combination of the previous two", produces a sequence that cycles forever, one that grows in a straight line, and one that grows faster and faster. What decides between these behaviours? Lecture 24b answers the question for the all-ones case by writing the recurrence as a matrix step,

$$
\begin{bmatrix} D_n\\ D_{n-1}\end{bmatrix} = \begin{bmatrix} 1 & -1\\ 1 & 0\end{bmatrix}\begin{bmatrix} D_{n-1}\\ D_{n-2}\end{bmatrix},
$$

and looking at the eigenvalues of that 2 by 2 matrix. They turn out to be the complex numbers $e^{\pm i\pi/3}$, whose sixth powers equal 1, and that is exactly why the period is 6. Chapter 11 develops the idea; the Fibonacci case, with the golden ratio, is its showpiece.
## 10.8 A formula for the inverse

### Cofactors in the 2 by 2 inverse

Lecture 20 opens with the formula from Chapter 2,

$$
\begin{bmatrix} a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix},
$$

and asks us to recognize the entries of the matrix on the right. The $d$ is the cofactor $C_{11}$: delete row 1 and column 1 and $d$ is what remains. The $-b$ is the cofactor of $c$, that is $C_{21}$: delete row 2 and column 1, leaving $b$, and attach a minus sign because $2 + 1$ is odd. Likewise $-c = C_{12}$ and $a = C_{22}$. So the matrix is $\begin{bmatrix} C_{11} & C_{21}\\ C_{12} & C_{22}\end{bmatrix}$: the matrix of cofactors, *transposed*. The same holds in every size.

> **Theorem 10.5 (inverse formula)**
>
> Let $C$ be the matrix of cofactors of $A$, with entries $C_{ij}$. Then $AC^{\mathsf T} = (\det A)\,I$. Consequently, if $\det A \neq 0$, then $A^{-1} = \dfrac{C^{\mathsf T}}{\det A}$, that is, $(A^{-1})_{ij} = C_{ji}/\det A$.

**Proof.** The $(i, j)$ entry of $AC^{\mathsf T}$ is row $i$ of $A$ times column $j$ of $C^{\mathsf T}$, and column $j$ of $C^{\mathsf T}$ holds the cofactors of row $j$ of $A$:

$$
(AC^{\mathsf T})_{ij} = a_{i1}C_{j1} + a_{i2}C_{j2} + \cdots + a_{in}C_{jn} .
$$

*Diagonal entries* ($i = j$): this is the cofactor expansion along row $i$ (Theorem 10.3), so it equals $\det A$.

*Off-diagonal entries* ($i \neq j$): the entries come from row $i$ but the cofactors from row $j$. Let $A^\ast$ be the matrix $A$ with its row $j$ replaced by a copy of row $i$; Strang's name for it in Lecture 20 is "A screwed up". The cofactors $C_{j1}, \ldots, C_{jn}$ are computed after deleting row $j$, so they are the same for $A^\ast$ as for $A$. Hence the sum above is the cofactor expansion of $\det A^\ast$ along its row $j$. But $A^\ast$ has two equal rows (rows $i$ and $j$), so $\det A^\ast = 0$ by Property 4.

So $AC^{\mathsf T}$ has $\det A$ on the diagonal and zeros elsewhere: $AC^{\mathsf T} = (\det A)I$. If $\det A \neq 0$, dividing by it gives $A\big(C^{\mathsf T}/\det A\big) = I$, and Theorem 2.6 says that a one-sided inverse of a square matrix is the inverse. ∎

The off-diagonal zeros say something striking: the entries of one row times the cofactors of a different row always add to zero. In the 2 by 2 case, row 1 times the cofactors of row 2 is $a(-b) + b(a) = 0$.

The formula also explains the shape of $A^{-1}$. Every term of $\det A$ is a product of $n$ entries, and every cofactor is a product of $n - 1$ entries, so each entry of $A^{-1}$ is a determinant of size $n - 1$ divided by a determinant of size $n$. Gauss–Jordan elimination (Section 2.10) computes the same numbers far more efficiently, but, as Strang puts it, elimination gives the algorithm while this formula gives the algebra.

> **Worked example 10.6: an inverse from nine cofactors**
>
> Let $A = \begin{bmatrix} 1 & 2 & 0\\ 0 & 1 & 3\\ 2 & 0 & 1\end{bmatrix}$. The nine cofactors, each a signed 2 by 2 determinant of what remains after deleting a row and a column:
>
> Row 1: $C_{11} = +\begin{vmatrix} 1 & 3\\ 0 & 1\end{vmatrix} = 1$, $\ C_{12} = -\begin{vmatrix} 0 & 3\\ 2 & 1\end{vmatrix} = -(0 - 6) = 6$, $\ C_{13} = +\begin{vmatrix} 0 & 1\\ 2 & 0\end{vmatrix} = -2$.
>
> Row 2: $C_{21} = -\begin{vmatrix} 2 & 0\\ 0 & 1\end{vmatrix} = -2$, $\ C_{22} = +\begin{vmatrix} 1 & 0\\ 2 & 1\end{vmatrix} = 1$, $\ C_{23} = -\begin{vmatrix} 1 & 2\\ 2 & 0\end{vmatrix} = -(0 - 4) = 4$.
>
> Row 3: $C_{31} = +\begin{vmatrix} 2 & 0\\ 1 & 3\end{vmatrix} = 6$, $\ C_{32} = -\begin{vmatrix} 1 & 0\\ 0 & 3\end{vmatrix} = -3$, $\ C_{33} = +\begin{vmatrix} 1 & 2\\ 0 & 1\end{vmatrix} = 1$.
>
> Expanding along row 1: $\det A = 1\cdot 1 + 2\cdot 6 + 0\cdot(-2) = 13$. So
>
> $C = \begin{bmatrix} 1 & 6 & -2\\ -2 & 1 & 4\\ 6 & -3 & 1\end{bmatrix}, \qquad A^{-1} = \frac{1}{13}C^{\mathsf T} = \frac{1}{13}\begin{bmatrix} 1 & -2 & 6\\ 6 & 1 & -3\\ -2 & 4 & 1\end{bmatrix} .$
>
> Check two entries of $AC^{\mathsf T}$. Row 1 of $A$ times column 1 of $C^{\mathsf T}$: $1\cdot 1 + 2\cdot 6 + 0\cdot(-2) = 13$. Row 3 of $A$ times column 2 of $C^{\mathsf T}$ (the cofactors of row 2): $2\cdot(-2) + 0\cdot 1 + 1\cdot 4 = 0$. The other seven entries check the same way, giving $13I$. Forgetting the transpose would be a real error here, because $C$ is not symmetric.

### How one entry moves the determinant

Cofactor expansion along row $i$ shows that $\det A$ depends on the single entry $a_{ij}$ in the simplest possible way: $\det A = a_{ij}C_{ij} + (\text{terms not involving } a_{ij})$, because the cofactors of row $i$ are computed with row $i$ deleted. So

$$
\text{changing } a_{ij} \text{ by } t \text{ changes } \det A \text{ by } t\,C_{ij} .
$$

Return to the matrices of Section 10.1. The rows $(1, 2, 3)$, $(4, 5, 6)$, $(7, 8, 9)$ give determinant 0, and the cofactor of the corner entry is $C_{33} = \begin{vmatrix} 1 & 2\\ 4 & 5\end{vmatrix} = -3$. Raising the 9 to 10 changes the determinant by $1\cdot(-3)$, to $-3$: the rows now span a genuine box of volume 3. Lecture 20 raises the companion question of how $A^{-1}$ changes when one entry moves; the formula $A^{-1} = C^{\mathsf T}/\det A$ answers it, since it shows exactly which cofactors, and the determinant, are affected. A useful special case appeared on Exam 2: the $(1, 1)$ entry of $A^{-1}$ is $C_{11}/\det A = \det M_{11}/\det A$, a ratio of two determinants.

## 10.9 Cramer's rule

### The formula

If $A$ is invertible, the solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = A^{-1}\mathbf{b} = C^{\mathsf T}\mathbf{b}/\det A$. Look at component $j$:

$$
x_j = \frac{(C^{\mathsf T}\mathbf{b})_j}{\det A} = \frac{b_1C_{1j} + b_2C_{2j} + \cdots + b_nC_{nj}}{\det A} .
$$

Cramer's insight, as Lecture 20 presents it, is to recognize the numerator. Let $B_j$ be the matrix $A$ with its column $j$ replaced by the right-hand side $\mathbf{b}$. The cofactors of column $j$ are computed with column $j$ deleted, so they are the same for $B_j$ as for $A$. The numerator is therefore the cofactor expansion of $\det B_j$ down column $j$.

> **Theorem 10.6 (Cramer's rule)**
>
> If $\det A \neq 0$, the solution of $A\mathbf{x} = \mathbf{b}$ has components $x_j = \dfrac{\det B_j}{\det A}$ for $j = 1, \ldots, n$, where $B_j$ is $A$ with column $j$ replaced by $\mathbf{b}$.

Strang mentions that the textbook has a neater proof that does not lean on cofactors; ZoomNotes gives it in one line. Put $\mathbf{x}$ in place of column 1 of the identity and multiply by $A$:

$$
A\begin{bmatrix} \mathbf{x} & \mathbf{e}_2 & \cdots & \mathbf{e}_n\end{bmatrix} = \begin{bmatrix} A\mathbf{x} & A\mathbf{e}_2 & \cdots & A\mathbf{e}_n\end{bmatrix} = \begin{bmatrix} \mathbf{b} & \mathbf{a}_2 & \cdots & \mathbf{a}_n\end{bmatrix} = B_1 .
$$

The middle matrix on the left has first row $(x_1, 0, \ldots, 0)$, and expanding along that row gives determinant $x_1\det I = x_1$. The product rule turns the equation into $(\det A)\,x_1 = \det B_1$. Putting $\mathbf{x}$ into column $j$ instead gives $(\det A)\,x_j = \det B_j$.

### A picture: x is a ratio of areas

Take $A = \begin{bmatrix} 2 & 1\\ 1 & 3\end{bmatrix}$ and $\mathbf{b} = (5, 5)$. Then $\det A = 6 - 1 = 5$, $\det B_1 = \begin{vmatrix} 5 & 1\\ 5 & 3\end{vmatrix} = 15 - 5 = 10$ and $\det B_2 = \begin{vmatrix} 2 & 5\\ 1 & 5\end{vmatrix} = 10 - 5 = 5$, so $x_1 = 10/5 = 2$ and $x_2 = 5/5 = 1$. Check: $2(2) + 1 = 5$ and $2 + 3(1) = 5$.

Why does a ratio of determinants produce $x_1$? Because $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$, and the determinant is linear in its first column and zero for two equal columns:

$$
\det\begin{bmatrix} \mathbf{b} & \mathbf{a}_2\end{bmatrix} = x_1\det\begin{bmatrix} \mathbf{a}_1 & \mathbf{a}_2\end{bmatrix} + x_2\det\begin{bmatrix} \mathbf{a}_2 & \mathbf{a}_2\end{bmatrix} = x_1\det A .
$$

Geometrically, the parallelogram with sides $\mathbf{b}$ and $\mathbf{a}_2$ has $|x_1|$ times the area of the parallelogram with sides $\mathbf{a}_1$ and $\mathbf{a}_2$ (the sign of $x_1$ records orientation): the $x_2\mathbf{a}_2$ part of $\mathbf{b}$ only slides the parallelogram along $\mathbf{a}_2$, which changes neither its base nor its height. The figure shows the example. (This area picture is our illustration; the lecture gives the algebra.)

<!-- visual:f10-3 -->

> **Worked example 10.7: Cramer's rule for three unknowns**
>
> Solve $A\mathbf{x} = (5, 5, 3)$ with the matrix $A = \begin{bmatrix} 1 & 2 & 0\\ 0 & 1 & 3\\ 2 & 0 & 1\end{bmatrix}$ of Worked example 10.6, where $\det A = 13$.
>
> $\det B_1 = \begin{vmatrix} 5 & 2 & 0\\ 5 & 1 & 3\\ 3 & 0 & 1\end{vmatrix} = 5(1 - 0) - 2(5 - 9) + 0 = 13$, so $x_1 = 13/13 = 1$.
>
> $\det B_2 = \begin{vmatrix} 1 & 5 & 0\\ 0 & 5 & 3\\ 2 & 3 & 1\end{vmatrix} = 1(5 - 9) - 5(0 - 6) + 0 = 26$, so $x_2 = 26/13 = 2$.
>
> $\det B_3 = \begin{vmatrix} 1 & 2 & 5\\ 0 & 1 & 5\\ 2 & 0 & 3\end{vmatrix} = 1(3 - 0) - 2(0 - 10) + 5(0 - 2) = 13$, so $x_3 = 1$.
>
> So $\mathbf{x} = (1, 2, 1)$. Check: $A\mathbf{x} = (1 + 4,\ 2 + 3,\ 2 + 1) = (5, 5, 3)$. The same answer comes from $A^{-1}\mathbf{b}$ with the inverse of Worked example 10.6: its first row gives $(5 - 10 + 18)/13 = 1$.

### Is Cramer's rule any good?

As a method of computation, no. It needs $n + 1$ determinants of size $n$, each of which costs as much as a whole elimination, and elimination finds $\mathbf{x}$ directly. Strang tells of a popular mathematics book from his youth that recommended Cramer's rule over elimination, and calls Cramer's rule a disastrous way to go: MATLAB would never use it. But a formula lets you do algebra instead of algorithms. It shows at a glance that each $x_j$ is a ratio of two polynomials in the entries; that $\mathbf{x}$ depends linearly on $\mathbf{b}$; and that if $A$ and $\mathbf{b}$ have integer entries and $\det A = \pm 1$, the solution is made of integers (every $\det B_j$ is an integer). Exercise 17 develops the last point.

## 10.10 Determinants measure area and volume

### The box spanned by the rows

Lecture 20's third application is one that Strang says he is very impressed by, unlike Cramer's rule. Take an $n$ by $n$ matrix and draw its rows as arrows from the origin. In three dimensions the three rows are three edges of a box, a slanted box whose faces are parallelograms; the proper name is *parallelepiped*. In two dimensions the two rows are two sides of a parallelogram.

> **Theorem 10.7 (volume)**
>
> $|\det A|$ equals the volume of the box whose edges from the origin are the rows of $A$. In two dimensions this is the area of the parallelogram with sides $(a, b)$ and $(c, d)$: the area is $|ad - bc|$.
>
> Because $\det A^{\mathsf T} = \det A$, the box built from the columns has the same volume.

Before the proof, notice what the 2 by 2 formula offers. The usual recipe is base times height: the base is $\sqrt{a^2 + b^2}$, and the height is a messier expression with more square roots. The determinant gives the same area directly from the coordinates, with no lengths, angles or square roots. That is Strang's main point: if you know the coordinates of the corners, the determinant gives the area or volume at once.

**Proof.** Write $V(A)$ for the volume of the box spanned by the rows of $A$. We use four facts about volume.

- (V1) The unit cube, spanned by the rows of $I$, has volume 1.
- (V2) Listing the edges in a different order gives the same box, so the same volume.
- (V3) Multiplying one edge by a number $t$ multiplies the volume by $|t|$. Stretching one edge of a box stretches it in one direction; for $t < 0$ the box is also flipped, which does not change its volume.
- (V4) Adding a multiple of one edge to another edge does not change the volume. This is a *shear*: one edge slides parallel to the face formed by the others, so the base and the height stay the same. In the plane, replacing the side $\mathbf{r}_2$ by $\mathbf{r}_2 - \ell\mathbf{r}_1$ moves its tip along a line parallel to $\mathbf{r}_1$; the base $\mathbf{r}_1$ is unchanged and so is the height above it.

Now run elimination on $A$. Exchanges do not change $V$ (by V2) and subtraction steps do not change $V$ (by V4), so the box of $A$ has the same volume as the box of the triangular matrix $U$. If $A$ is singular, $U$ has a zero on its diagonal, and continuing as in the proof of Property 7 produces a zero row without changing $V$; a box with a zero edge is flat, so $V(A) = 0 = |\det A|$. If $A$ is invertible, upward elimination (V4 again) reaches the diagonal matrix with entries $d_1, \ldots, d_n$, whose box is a rectangular box with edge lengths $|d_1|, \ldots, |d_n|$. By V1 and V3 its volume is $|d_1|\cdots|d_n| = |d_1\cdots d_n| = |\det A|$. ∎

In Lecture 20 Strang checks that volume shares Property 1 (the unit cube), Property 2 up to sign, and Property 3a (doubling an edge doubles the volume), and he notes that Property 3b is the delicate one, leaving it to the textbook's figure. The proof above avoids 3b: it uses the shear property V4, which is Property 5 in geometric form, and that is enough because elimination never needs more than Properties 1, 2, 3a and 5.

The figure follows the proof for the rows $(3, 1)$ and $(1, 2)$, whose determinant is $3\cdot 2 - 1\cdot 1 = 5$. Subtracting $\tfrac13$ of row 1 from row 2 gives the row $(0, \tfrac53)$, a shear. Subtracting $\tfrac35$ of the new row 2 from row 1 gives $(3, 0)$, another shear. The final box is a 3 by $\tfrac53$ rectangle of area 5. All three shapes have area 5.

<!-- visual:f10-4 -->

### Two easy cases from Lecture 20

If $A = Q$ is an orthogonal matrix (Chapter 9), its rows are perpendicular unit vectors and its box is the unit cube, rotated (and possibly reflected). Its volume must be 1, so $\det Q$ had better be $\pm 1$. The algebra confirms it: $Q^{\mathsf T}Q = I$ gives $\det Q^{\mathsf T}\det Q = 1$, and since $\det Q^{\mathsf T} = \det Q$ (Property 10), $(\det Q)^2 = 1$. Strang calls this the moment when rules 9 and 10 pay off.

If the rows are perpendicular but not unit vectors, the box is rectangular, and doubling one edge doubles the volume, matching Property 3a. ZoomNotes adds a second proof of Theorem 10.7 along these lines: Gram–Schmidt factors the edge matrix as $QR$ (Chapter 9), the orthogonal $Q$ only rotates the box, and the triangular $R$ has the base length and the heights on its diagonal.

### The sign is the orientation

The sign of $\det A$ carries information that volume alone does not. In the plane, $\det > 0$ when the turn from the first row to the second, through less than half a turn, is counterclockwise, and $\det < 0$ when it is clockwise. In space, the sign separates right-handed from left-handed triples of edges. Exchanging two edges reverses the orientation, which is Property 2 seen geometrically, and Strang notes in Lecture 20 that it is the sign that tells a right-handed box from a left-handed one.

The interactive below lets you watch the sign. Its two draggable vectors are the *columns* of a 2 by 2 matrix (the column picture of Chapter 1); since $\det A^{\mathsf T} = \det A$, the row parallelogram has the same area, even though it is usually a different shape. For $A = \begin{bmatrix} 2 & 1\\ 0 & 3\end{bmatrix}$ the columns $(2, 0)$ and $(1, 3)$ and the rows $(2, 1)$ and $(0, 3)$ give two different parallelograms, each of area $2\cdot 3 - 1\cdot 0 = 6$. Drag the second column across the line of the first and watch the determinant pass through 0 and change sign; at the crossing the columns are parallel and the matrix is singular.

<!-- visual:i10-1 -->

### Triangles, and the area of any shape

A triangle with corners $(0, 0)$, $(a, b)$ and $(c, d)$ is half of the parallelogram, so its area is $\tfrac12|ad - bc|$. Lecture 20 goes one step further: for a triangle with arbitrary corners $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$,

$$
\text{area} = \frac12\left|\,\begin{vmatrix} x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix}\,\right| .
$$

Why? Subtract row 1 from rows 2 and 3, which does not change the determinant (Property 5); the third column becomes $(1, 0, 0)$. Expanding down that column leaves $+\begin{vmatrix} x_2 - x_1 & y_2 - y_1\\ x_3 - x_1 & y_3 - y_1\end{vmatrix}$. This is the 2 by 2 determinant for the triangle moved so that its first corner sits at the origin, and moving a triangle does not change its area. As Strang says, the subtraction is equivalent to moving the triangle to start at the origin.

> **Worked example 10.8: a triangle from its corners**
>
> The corners are $(1, 1)$, $(4, 2)$ and $(2, 5)$. Expanding along the first row,
>
> $\begin{vmatrix} 1 & 1 & 1\\ 4 & 2 & 1\\ 2 & 5 & 1\end{vmatrix} = 1(2 - 5) - 1(4 - 2) + 1(20 - 4) = -3 - 2 + 16 = 11,$
>
> so the area is $\tfrac{11}{2} = 5.5$. Check by moving the first corner to the origin: the other corners become $(3, 1)$ and $(1, 4)$, and $\tfrac12|3\cdot 4 - 1\cdot 1| = \tfrac{11}{2}$. The positive sign says the corners are listed counterclockwise.

More generally, the matrix $A$ sends the unit square to the parallelogram spanned by its columns, which has area $|\det A|$. Any region can be filled, as closely as we like, by tiny squares, and $A$ sends each little square to a little parallelogram with $|\det A|$ times its area. So the map $\mathbf{x} \mapsto A\mathbf{x}$ multiplies every area (in three dimensions, every volume) by $|\det A|$, a fact ZoomNotes states for any shape. This also gives a geometric reason for the product rule: doing $B$ and then $A$ multiplies areas first by $|\det B|$ and then by $|\det A|$.

For curved changes of variables in calculus, the same idea works on small pieces. Problem Set 7 asks for the matrix of partial derivatives of spherical coordinates and finds its determinant $\rho^2\sin\theta$ (there $\theta$ is the angle down from the vertical axis), the volume factor in $dV = \rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$; Exercise 13 carries out the computation. The two-dimensional version is polar coordinates, $x = r\cos\theta$ and $y = r\sin\theta$:

$$
\det\begin{bmatrix} \partial x/\partial r & \partial x/\partial\theta\\ \partial y/\partial r & \partial y/\partial\theta\end{bmatrix} = \begin{vmatrix} \cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{vmatrix} = r\cos^2\theta + r\sin^2\theta = r,
$$

which is why area in polar coordinates is $dA = r\,dr\,d\theta$.

> **Beyond the course: mirror images in computer graphics**
>
> Graphics software moves 3D models by applying matrices to their vertices. A transformation with $\det A < 0$ turns the model into its mirror image: a right hand becomes a left hand. Surfaces are stored as triangles whose corners are listed counterclockwise when seen from outside, and a mirror image reverses that order, just as the sign in Worked example 10.8 would flip. Renderers therefore check the sign of the determinant to know whether "outside" and "inside" have been exchanged. A determinant of 0 would mean the model has been flattened, and no inverse transformation could recover it.
## 10.11 Exercises

1. **(Computation)** Find $\det A$ for $A = \begin{bmatrix} 1 & 2 & 3\\ 2 & 4 & 7\\ 3 & 7 & 9\end{bmatrix}$ by elimination, recording the pivots and the row exchanges. Then replace the corner entry 9 by an arbitrary number $c$ and show that the determinant does not change. Explain why with the cofactor $C_{33}$.
2. **(Concept)** A 4 by 4 matrix $A$ has $\det A = -2$. Find $\det(3A)$, $\det(-A)$, $\det(A^{\mathsf T}A)$, $\det(A^{-1})$, $\det(A^3)$, and the determinant of the matrix obtained from $A$ by exchanging rows 1 and 4 and then rows 2 and 3. Is $\det(A + A) = 2\det A$?
3. **(Proof)** (Adapted from Problem Set 6.) (a) Suppose the entries in every row of a square matrix $A$ add to zero. Find a nonzero solution of $A\mathbf{x} = \mathbf{0}$ and conclude that $\det A = 0$. (b) Suppose instead that every row adds to 1. Prove that $\det(A - I) = 0$. (c) Does (b) imply $\det A = 1$?
4. **(Computation and proof)** (Adapted from Problem Set 6.) (a) Use row operations to show that $\det\begin{bmatrix} 1 & a & a^2\\ 1 & b & b^2\\ 1 & c & c^2\end{bmatrix} = (b - a)(c - a)(c - b)$. (b) Evaluate it for $a = 1$, $b = 2$, $c = 4$, and check by the big formula. (c) What does the determinant say about fitting a parabola $y = C + Dt + Et^2$ through three points $(a, y_1)$, $(b, y_2)$, $(c, y_3)$?
5. **(Computation and concept)** (a) Use the big formula to find the determinant of $A = \begin{bmatrix} 0 & 1 & 0 & 0\\ 0 & 0 & 2 & 0\\ 0 & 0 & 0 & 3\\ 4 & 0 & 0 & 0\end{bmatrix}$, and check by a cofactor expansion. (b) The $n$ by $n$ matrix with 1s on the anti-diagonal (top right to bottom left) is a permutation matrix. Count its inversions and give its determinant for $n = 2, 3, \ldots, 7$.
6. **(Computation)** (Adapted from Problem Set 7.) For $A = \begin{bmatrix} 1 & 3 & 4\\ 2 & 1 & 1\\ 2 & 1 & 3\end{bmatrix}$ find all nine cofactors, compute $AC^{\mathsf T}$, and write down $A^{-1}$. If the entry 4 is changed to 100, why is $\det A$ unchanged?
7. **(Computation)** Solve $2x + y + z = 4$, $x + 2y + z = 5$, $x + y + 2z = 7$ by Cramer's rule, and check the answer. How many 3 by 3 determinants did you compute?
8. **(Computation)** (a) Find the area of the parallelogram with sides $(4, 1)$ and $(2, 3)$. (b) Find the area of the triangle with corners $(-1, 2)$, $(3, 0)$, $(2, 4)$. (c) Find the volume of the box with edges $(1, 0, 2)$, $(2, 1, 0)$, $(0, 3, 1)$. (d) Do the edges $(1, 1, 1)$, $(1, 2, 3)$, $(1, 3, 5)$ span a genuine box?
9. **(Proof)** (Adapted from Exam 2.) Let $B_n$ be the $n$ by $n$ matrix with 2 on the diagonal and 1 everywhere else, $B_n = I + \text{ones}(n)$ in MATLAB notation. (a) Find $\det B_n$: add all rows except the last to the last row, factor out a constant, then subtract the new last row from the others. (b) Explain why the $(1, 1)$ entry of $B_n^{-1}$ is $\det B_{n-1}/\det B_n$, and evaluate it for $n = 4$. (c) Check (b) for $n = 2$ by inverting $B_2$ directly.
10. **(Proof)** (Adapted from Problem Set 7.) Let $S_n$ be the $n$ by $n$ tridiagonal matrix with 3 on the diagonal and 1 on the two neighbouring diagonals. (a) Find the recurrence for $S_n = \det S_n$ and compute $S_1, \ldots, S_5$. (b) With Fibonacci numbers $F_1 = F_2 = 1$, $F_k = F_{k-1} + F_{k-2}$, prove that $S_n = F_{2n+2}$ by first proving $F_{2n+2} = 3F_{2n} - F_{2n-2}$.
11. **(Concept)** (Adapted from Problem Set 7.) The symmetric Pascal matrix $S_4 = \begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & 2 & 3 & 4\\ 1 & 3 & 6 & 10\\ 1 & 4 & 10 & 20\end{bmatrix}$ has determinant 1 (Section 3.8). Explain, with a cofactor, why subtracting 1 from the corner entry 20 makes the determinant 0, and find a nonzero vector that the new matrix sends to zero.
12. **(Proof)** (a) Prove that every orthogonal matrix has $\det Q = +1$ or $-1$. (b) Find the determinant of the rotation $\begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$. (c) For the unit vector $\mathbf{u} = (0.6, 0.8)$, compute $H = I - 2\mathbf{u}\mathbf{u}^{\mathsf T}$, show that $H^{\mathsf T}H = I$, find $\det H$, and describe what $H$ does to the plane.
13. **(Application)** (Adapted from Problem Set 7.) (a) Spherical coordinates are $x = \rho\sin\theta\cos\varphi$, $y = \rho\sin\theta\sin\varphi$, $z = \rho\cos\theta$. Form the 3 by 3 matrix whose rows are the partial derivatives of $x$, $y$, $z$ with respect to $\rho$, $\theta$, $\varphi$, and show that its determinant is $J = \rho^2\sin\theta$. (b) The matrix $A = \begin{bmatrix} 3 & 1\\ 1 & 1\end{bmatrix}$ maps the unit disk onto an ellipse. What is the area of the ellipse?
14. **(Proof)** (a) Let $M = \begin{bmatrix} A & B\\ 0 & D\end{bmatrix}$ with square blocks $A$ ($k$ by $k$) and $D$ ($(n - k)$ by $(n - k)$). Prove that $\det M = (\det A)(\det D)$. (b) Check it for $A = \begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}$, $B = \begin{bmatrix} 5 & 6\\ 7 & 8\end{bmatrix}$, $D = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$. (c) Show by the example with rows $(1, 2, 0, 1)$, $(0, 1, 1, 0)$, $(1, 0, 1, 2)$, $(2, 1, 0, 1)$ that the tempting block formula $\det\begin{bmatrix} A & B\\ C & D\end{bmatrix} = \det A\det D - \det B\det C$ is false.
15. **(Proof)** Let $A$ be invertible and $n$ by $n$, with cofactor matrix $C$. Prove that $\det C = (\det A)^{n-1}$. Check it for $n = 2$ in letters and for the matrix of Worked example 10.6.
16. **(Proof and application)** (Adapted from Problem Set 7.) Let $A$ be 2 by 3 with rows $\mathbf{u}$ and $\mathbf{v}$. (a) Prove the Cauchy–Binet formula in this case: $\det(AA^{\mathsf T})$ equals the sum of the squares of the three 2 by 2 determinants formed from pairs of columns of $A$. (b) Test it for $\mathbf{u} = (1, 2, 0)$, $\mathbf{v} = (0, 1, 3)$. (c) Explain why $\sqrt{\det(AA^{\mathsf T})}$ is the area of the parallelogram in $\mathbf{R}^3$ with sides $\mathbf{u}$ and $\mathbf{v}$.
17. **(Proof)** Let $A$ be a square matrix with integer entries. (a) Prove that $\det A$ is an integer. (b) Prove that if $A^{-1}$ also has integer entries, then $\det A = \pm 1$. (c) Prove conversely that if $\det A = \pm 1$, then $A^{-1}$ has integer entries and $A\mathbf{x} = \mathbf{b}$ has an integer solution for every integer vector $\mathbf{b}$. (d) Illustrate with $A = \begin{bmatrix} 2 & 3\\ 3 & 5\end{bmatrix}$ and $\mathbf{b} = (1, 2)$.

### Solutions

> **Solution 10.1**
>
> Column 1: $\ell_{21} = 2$ and $\ell_{31} = 3$. Row 2 becomes $(2, 4, 7) - 2(1, 2, 3) = (0, 0, 1)$ and row 3 becomes $(3, 7, 9) - 3(1, 2, 3) = (0, 1, 0)$.
>
> The second pivot position holds 0 with a 1 below it, so exchange rows 2 and 3: $U = \begin{bmatrix} 1 & 2 & 3\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}$, already triangular. The pivots are 1, 1, 1 and one exchange was used, so $\det A = -(1\cdot 1\cdot 1) = -1$.
>
> With $c$ in the corner, row 3 becomes $(3, 7, c) - 3(1, 2, 3) = (0, 1, c - 9)$, and after the exchange $U = \begin{bmatrix} 1 & 2 & 3\\ 0 & 1 & c - 9\\ 0 & 0 & 1\end{bmatrix}$. The pivots are still 1, 1, 1 and $\det A = -1$ for every $c$.
>
> The reason: changing $a_{33}$ by $t$ changes $\det A$ by $t\,C_{33}$ (Section 10.8), and $C_{33} = +\begin{vmatrix} 1 & 2\\ 2 & 4\end{vmatrix} = 4 - 4 = 0$. The upper left 2 by 2 block is singular, so the corner entry has no influence.

> **Solution 10.2**
>
> $\det(3A) = 3^4(-2) = -162$ (a factor 3 from each of the four rows). $\det(-A) = (-1)^4(-2) = -2$. $\det(A^{\mathsf T}A) = \det A^{\mathsf T}\det A = (-2)(-2) = 4$. $\det(A^{-1}) = 1/(-2) = -\tfrac12$. $\det(A^3) = (-2)^3 = -8$.
>
> Two exchanges flip the sign twice, so the determinant is $-2$ again.
>
> No: $\det(A + A) = \det(2A) = 2^4(-2) = -32$, while $2\det A = -4$.

> **Solution 10.3**
>
> (a) Let $\mathbf{x} = (1, 1, \ldots, 1)$. Component $i$ of $A\mathbf{x}$ is $a_{i1} + \cdots + a_{in}$, the sum of row $i$, which is 0. So $A\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \neq \mathbf{0}$; $A$ is singular (Theorem 2.3) and $\det A = 0$ by Property 8.
>
> (b) The rows of $A - I$ are the rows of $A$ with 1 subtracted from one entry each, so each row of $A - I$ adds to $1 - 1 = 0$. By (a), $\det(A - I) = 0$.
>
> (c) No. $A = \begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$ has rows adding to 1, and $\det(A - I) = \begin{vmatrix} 1 & -1\\ -1 & 1\end{vmatrix} = 0$ as predicted, but $\det A = 4 - 1 = 3$. (In the language of Chapter 11, $\det(A - I) = 0$ says that 1 is an eigenvalue of $A$; it says nothing about $\det A$.)

> **Solution 10.4**
>
> (a) Subtract row 1 from rows 2 and 3 (Property 5):
>
> $\begin{vmatrix} 1 & a & a^2\\ 1 & b & b^2\\ 1 & c & c^2\end{vmatrix} = \begin{vmatrix} 1 & a & a^2\\ 0 & b - a & b^2 - a^2\\ 0 & c - a & c^2 - a^2\end{vmatrix} .$
>
> Row 2 is $(b - a)(0, 1, b + a)$ and row 3 is $(c - a)(0, 1, c + a)$, because $b^2 - a^2 = (b - a)(b + a)$. Factor these numbers out (Property 3a):
>
> $= (b - a)(c - a)\begin{vmatrix} 1 & a & a^2\\ 0 & 1 & b + a\\ 0 & 1 & c + a\end{vmatrix} = (b - a)(c - a)\begin{vmatrix} 1 & a & a^2\\ 0 & 1 & b + a\\ 0 & 0 & c - b\end{vmatrix} = (b - a)(c - a)(c - b),$
>
> after subtracting row 2 from row 3 and using Property 7.
>
> (b) $(2 - 1)(4 - 1)(4 - 2) = 1\cdot 3\cdot 2 = 6$. Big formula for $\begin{bmatrix} 1 & 1 & 1\\ 1 & 2 & 4\\ 1 & 4 & 16\end{bmatrix}$: $1\cdot2\cdot16 - 1\cdot4\cdot4 - 1\cdot1\cdot16 + 1\cdot4\cdot1 + 1\cdot1\cdot4 - 1\cdot2\cdot1 = 32 - 16 - 16 + 4 + 4 - 2 = 6$.
>
> (c) The parabola through the three points must satisfy $C + Da + Ea^2 = y_1$, $C + Db + Eb^2 = y_2$, $C + Dc + Ec^2 = y_3$, a system whose matrix is exactly this one. If $a$, $b$, $c$ are all different, the determinant is not zero, so the system has exactly one solution: there is exactly one parabola through three points with different $t$ values. If two of the $t$ values coincide, two rows are equal and the determinant is 0.

> **Solution 10.5**
>
> (a) Every row has a single nonzero entry, so the big formula has only one nonzero term: $a_{12}a_{23}a_{34}a_{41} = 1\cdot2\cdot3\cdot4 = 24$. Its column order $(2, 3, 4, 1)$ has the three inversions $(2, 1)$, $(3, 1)$, $(4, 1)$, so its sign is $-1$ and $\det A = -24$.
>
> Check by cofactors down column 1, whose only nonzero entry is $a_{41} = 4$: $C_{41} = (-1)^{4+1}\begin{vmatrix} 1 & 0 & 0\\ 0 & 2 & 0\\ 0 & 0 & 3\end{vmatrix} = -6$, so $\det A = 4\cdot(-6) = -24$.
>
> (b) The anti-diagonal matrix has column order $(n, n - 1, \ldots, 1)$. Every pair of positions is out of order, so $N = n(n - 1)/2$, the number of pairs. For $n = 2, 3, 4, 5, 6, 7$ this gives $N = 1, 3, 6, 10, 15, 21$, and the determinants $(-1)^N$ are $-1, -1, +1, +1, -1, -1$. The pattern repeats with period 4, which confirms that the 3 by 3 "diagonal" picture cannot be extended.

> **Solution 10.6**
>
> Row 1: $C_{11} = \begin{vmatrix} 1 & 1\\ 1 & 3\end{vmatrix} = 2$, $C_{12} = -\begin{vmatrix} 2 & 1\\ 2 & 3\end{vmatrix} = -4$, $C_{13} = \begin{vmatrix} 2 & 1\\ 2 & 1\end{vmatrix} = 0$.
>
> Row 2: $C_{21} = -\begin{vmatrix} 3 & 4\\ 1 & 3\end{vmatrix} = -5$, $C_{22} = \begin{vmatrix} 1 & 4\\ 2 & 3\end{vmatrix} = -5$, $C_{23} = -\begin{vmatrix} 1 & 3\\ 2 & 1\end{vmatrix} = 5$.
>
> Row 3: $C_{31} = \begin{vmatrix} 3 & 4\\ 1 & 1\end{vmatrix} = -1$, $C_{32} = -\begin{vmatrix} 1 & 4\\ 2 & 1\end{vmatrix} = 7$, $C_{33} = \begin{vmatrix} 1 & 3\\ 2 & 1\end{vmatrix} = -5$.
>
> So $C = \begin{bmatrix} 2 & -4 & 0\\ -5 & -5 & 5\\ -1 & 7 & -5\end{bmatrix}$ and $\det A = 1\cdot 2 + 3\cdot(-4) + 4\cdot 0 = -10$.
>
> $AC^{\mathsf T}$: row 1 of $A$, $(1, 3, 4)$, times the cofactor rows $(2, -4, 0)$, $(-5, -5, 5)$, $(-1, 7, -5)$ gives $-10$, $0$, $0$. Row 2, $(2, 1, 1)$, gives $4 - 4 + 0 = 0$, $-10 - 5 + 5 = -10$, $-2 + 7 - 5 = 0$. Row 3, $(2, 1, 3)$, gives $0$, $-10 - 5 + 15 = 0$, $-2 + 7 - 15 = -10$. So $AC^{\mathsf T} = -10\,I$ and
>
> $A^{-1} = \frac{C^{\mathsf T}}{-10} = -\frac{1}{10}\begin{bmatrix} 2 & -5 & -1\\ -4 & -5 & 7\\ 0 & 5 & -5\end{bmatrix} = \begin{bmatrix} -0.2 & 0.5 & 0.1\\ 0.4 & 0.5 & -0.7\\ 0 & -0.5 & 0.5\end{bmatrix} .$
>
> Changing $a_{13}$ by $t$ changes $\det A$ by $t\,C_{13}$, and $C_{13} = 0$ because rows 2 and 3 agree in their first two entries. So $\det A = -10$ whatever stands in that corner.

> **Solution 10.7**
>
> $A = \begin{bmatrix} 2 & 1 & 1\\ 1 & 2 & 1\\ 1 & 1 & 2\end{bmatrix}$ and $\mathbf{b} = (4, 5, 7)$. Along row 1, $\det A = 2(4 - 1) - 1(2 - 1) + 1(1 - 2) = 6 - 1 - 1 = 4$.
>
> $\det B_1 = \begin{vmatrix} 4 & 1 & 1\\ 5 & 2 & 1\\ 7 & 1 & 2\end{vmatrix} = 4(4 - 1) - 1(10 - 7) + 1(5 - 14) = 12 - 3 - 9 = 0$, so $x = 0$.
>
> $\det B_2 = \begin{vmatrix} 2 & 4 & 1\\ 1 & 5 & 1\\ 1 & 7 & 2\end{vmatrix} = 2(10 - 7) - 4(2 - 1) + 1(7 - 5) = 6 - 4 + 2 = 4$, so $y = 1$.
>
> $\det B_3 = \begin{vmatrix} 2 & 1 & 4\\ 1 & 2 & 5\\ 1 & 1 & 7\end{vmatrix} = 2(14 - 5) - 1(7 - 5) + 4(1 - 2) = 18 - 2 - 4 = 12$, so $z = 3$.
>
> Check: $0 + 1 + 3 = 4$, $0 + 2 + 3 = 5$, $0 + 1 + 6 = 7$. Four 3 by 3 determinants were needed, where one elimination would have done the job.

> **Solution 10.8**
>
> (a) $|4\cdot 3 - 1\cdot 2| = 10$.
>
> (b) $\begin{vmatrix} -1 & 2 & 1\\ 3 & 0 & 1\\ 2 & 4 & 1\end{vmatrix} = -1(0 - 4) - 2(3 - 2) + 1(12 - 0) = 4 - 2 + 12 = 14$, so the area is $\tfrac12\cdot 14 = 7$. Check by moving $(-1, 2)$ to the origin: the other corners become $(4, -2)$ and $(3, 2)$, and $\tfrac12|4\cdot 2 - (-2)\cdot 3| = \tfrac12\cdot 14 = 7$.
>
> (c) $\begin{vmatrix} 1 & 0 & 2\\ 2 & 1 & 0\\ 0 & 3 & 1\end{vmatrix} = 1(1 - 0) - 0 + 2(6 - 0) = 13$. The volume is 13.
>
> (d) $\begin{vmatrix} 1 & 1 & 1\\ 1 & 2 & 3\\ 1 & 3 & 5\end{vmatrix} = 1(10 - 9) - 1(5 - 3) + 1(3 - 2) = 1 - 2 + 1 = 0$. The box is flat: indeed $(1, 3, 5) = 2(1, 2, 3) - (1, 1, 1)$, so the three edges lie in one plane.

> **Solution 10.9**
>
> (a) Each column of $B_n$ contains one 2 and $n - 1$ ones, so it adds to $n + 1$. Adding rows 1 to $n - 1$ to row $n$ (Property 5, $n - 1$ times) makes the last row $(n + 1, n + 1, \ldots, n + 1)$. Factor out $n + 1$ (Property 3a), leaving a last row of 1s. Subtracting this row of 1s from each of the other rows turns row $i$, which has a 2 in position $i$ and 1s elsewhere, into $\mathbf{e}_i^{\mathsf T}$. The matrix is now lower triangular with 1s on the diagonal, so
>
> $\det B_n = (n + 1)\cdot 1 = n + 1 .$
>
> (b) By the inverse formula, $(B_n^{-1})_{11} = C_{11}/\det B_n$, and $C_{11} = \det M_{11}$, where deleting row 1 and column 1 of $B_n$ leaves $B_{n-1}$. So $(B_n^{-1})_{11} = \det B_{n-1}/\det B_n = n/(n + 1)$. For $n = 4$: $\tfrac45$.
>
> (c) $B_2 = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, $\det B_2 = 3$, $B_2^{-1} = \tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$. Its $(1, 1)$ entry is $\tfrac23 = \det B_1/\det B_2$, since $\det B_1 = 2$. (For $n = 4$ one can also check that $B_4^{-1} = I - \tfrac15\,\text{ones}(4)$, whose $(1, 1)$ entry is $1 - \tfrac15 = \tfrac45$.)

> **Solution 10.10**
>
> (a) Theorem 10.4 with $a = 3$, $b = c = 1$ gives $S_n = 3S_{n-1} - S_{n-2}$, with $S_1 = 3$ and $S_2 = 9 - 1 = 8$. Then $S_3 = 24 - 3 = 21$, $S_4 = 63 - 8 = 55$, $S_5 = 165 - 21 = 144$.
>
> (b) Apply Fibonacci's rule three times:
>
> $F_{2n+2} = F_{2n+1} + F_{2n} = (F_{2n} + F_{2n-1}) + F_{2n} = 2F_{2n} + F_{2n-1} = 2F_{2n} + (F_{2n} - F_{2n-2}) = 3F_{2n} - F_{2n-2},$
>
> where the last step used $F_{2n} = F_{2n-1} + F_{2n-2}$. So $G_n = F_{2n+2}$ satisfies the same recurrence $G_n = 3G_{n-1} - G_{n-2}$ as $S_n$. The starting values agree too: the Fibonacci numbers are $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144$, so $G_1 = F_4 = 3 = S_1$ and $G_2 = F_6 = 8 = S_2$. Two sequences with the same recurrence and the same first two terms agree forever (induction on $n$), so $S_n = F_{2n+2}$; indeed $S_3 = 21 = F_8$, $S_4 = 55 = F_{10}$, $S_5 = 144 = F_{12}$.

> **Solution 10.11**
>
> By linearity in row 4, changing $a_{44}$ by $-1$ changes the determinant by $-1\cdot C_{44}$. The cofactor is $C_{44} = +\det S_3$, the 3 by 3 Pascal matrix $\begin{bmatrix} 1 & 1 & 1\\ 1 & 2 & 3\\ 1 & 3 & 6\end{bmatrix}$, whose determinant is $1(12 - 9) - 1(6 - 3) + 1(3 - 2) = 1$. So the new determinant is $1 - 1 = 0$.
>
> A vector in the nullspace: try the alternating binomial coefficients $\mathbf{x} = (-1, 3, -3, 1)$. The new rows give $-1 + 3 - 3 + 1 = 0$, $-1 + 6 - 9 + 4 = 0$, $-1 + 9 - 18 + 10 = 0$, and $-1 + 12 - 30 + 19 = 0$. (With the original 20 the last row would give 1 instead of 0.)

> **Solution 10.12**
>
> (a) $Q^{\mathsf T}Q = I$. Take determinants and use Properties 9 and 10: $\det Q^{\mathsf T}\det Q = (\det Q)^2 = \det I = 1$, so $\det Q = \pm 1$.
>
> (b) $\cos\theta\cos\theta - (-\sin\theta)\sin\theta = \cos^2\theta + \sin^2\theta = 1$. Rotations keep area and orientation.
>
> (c) $\mathbf{u}\mathbf{u}^{\mathsf T} = \begin{bmatrix} 0.36 & 0.48\\ 0.48 & 0.64\end{bmatrix}$, so $H = \begin{bmatrix} 0.28 & -0.96\\ -0.96 & -0.28\end{bmatrix}$. $H$ is symmetric and $H^{\mathsf T}H = H^2 = I - 4\mathbf{u}\mathbf{u}^{\mathsf T} + 4\mathbf{u}(\mathbf{u}^{\mathsf T}\mathbf{u})\mathbf{u}^{\mathsf T} = I$, because $\mathbf{u}^{\mathsf T}\mathbf{u} = 0.36 + 0.64 = 1$. Its determinant is $0.28(-0.28) - (-0.96)(-0.96) = -0.0784 - 0.9216 = -1$. Since $H\mathbf{u} = \mathbf{u} - 2\mathbf{u} = -\mathbf{u}$ and $H\mathbf{w} = \mathbf{w}$ for every $\mathbf{w}$ perpendicular to $\mathbf{u}$, $H$ is the reflection across the line through the origin perpendicular to $\mathbf{u}$. It keeps areas but reverses orientation, which is what $\det H = -1$ says.

> **Solution 10.13**
>
> (a) The rows are the partial derivatives with respect to $(\rho, \theta, \varphi)$:
>
> $J = \begin{vmatrix} \sin\theta\cos\varphi & \rho\cos\theta\cos\varphi & -\rho\sin\theta\sin\varphi\\ \sin\theta\sin\varphi & \rho\cos\theta\sin\varphi & \rho\sin\theta\cos\varphi\\ \cos\theta & -\rho\sin\theta & 0\end{vmatrix} .$
>
> Expand along the bottom row, which has a zero: $J = \cos\theta\,C_{31} + (-\rho\sin\theta)\,C_{32}$.
>
> $C_{31} = +\big(\rho\cos\theta\cos\varphi\cdot\rho\sin\theta\cos\varphi - (-\rho\sin\theta\sin\varphi)\cdot\rho\cos\theta\sin\varphi\big) = \rho^2\sin\theta\cos\theta(\cos^2\varphi + \sin^2\varphi) = \rho^2\sin\theta\cos\theta$.
>
> $C_{32} = -\big(\sin\theta\cos\varphi\cdot\rho\sin\theta\cos\varphi - (-\rho\sin\theta\sin\varphi)\cdot\sin\theta\sin\varphi\big) = -\rho\sin^2\theta(\cos^2\varphi + \sin^2\varphi) = -\rho\sin^2\theta$.
>
> So $J = \rho^2\sin\theta\cos^2\theta + \rho^2\sin^3\theta = \rho^2\sin\theta(\cos^2\theta + \sin^2\theta) = \rho^2\sin\theta$. This is the volume of the small "coordinate box" per unit of $d\rho\,d\theta\,d\varphi$.
>
> (b) $A$ multiplies every area by $|\det A| = |3 - 1| = 2$. The unit disk has area $\pi$, so the ellipse has area $2\pi \approx 6.283$.

> **Solution 10.14**
>
> (a) Row operations inside the first $k$ rows (exchanges among them, and subtracting multiples of one of them from another) can bring the block $A$ to an upper triangular $U_A$, skipping columns without a pivot as in Property 8. They change $\det M$ exactly as they change $\det A$ (the same exchanges flip both signs), and they do not touch the last $n - k$ rows. Likewise row operations inside the last $n - k$ rows bring $D$ to an upper triangular $U_D$; those rows have zeros in their first $k$ columns, so their combinations do too, and the zero block survives. The result is upper triangular with diagonal entries those of $U_A$ followed by those of $U_D$. If $s_A$ and $s_D$ are the signs from the exchanges, then $\det A = s_A\,(\text{product of the diagonal of } U_A)$, $\det D = s_D\,(\text{product of the diagonal of } U_D)$, and $\det M = s_As_D$ times the product of all those diagonal entries $= (\det A)(\det D)$.
>
> (b) $\det A = 4 - 6 = -2$ and $\det D = 2 - 1 = 1$, so the formula predicts $-2$. Directly: expand $M$ down column 1, whose entries are $1, 3, 0, 0$. $C_{11} = \begin{vmatrix} 4 & 7 & 8\\ 0 & 2 & 1\\ 0 & 1 & 1\end{vmatrix} = 4(2 - 1) = 4$ and $C_{21} = -\begin{vmatrix} 2 & 5 & 6\\ 0 & 2 & 1\\ 0 & 1 & 1\end{vmatrix} = -2(2 - 1) = -2$. So $\det M = 1\cdot 4 + 3\cdot(-2) = -2$.
>
> (c) Here $A = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$, $B = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$, $C = \begin{bmatrix} 1 & 0\\ 2 & 1\end{bmatrix}$, $D = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$, so $\det A\det D - \det B\det C = 1\cdot 1 - (-1)(1) = 2$. The true determinant: subtract row 1 from row 3 and 2 times row 1 from row 4, giving rows $(1, 2, 0, 1)$, $(0, 1, 1, 0)$, $(0, -2, 1, 1)$, $(0, -3, 0, -1)$; then add 2 times row 2 to row 3 and 3 times row 2 to row 4, giving $(0, 0, 3, 1)$ and $(0, 0, 3, -1)$; finally subtract row 3 from row 4, giving $(0, 0, 0, -2)$. The pivots are $1, 1, 3, -2$, so $\det = -6 \neq 2$. Blocks cannot be treated like numbers here.

> **Solution 10.15**
>
> Take determinants in $AC^{\mathsf T} = (\det A)I$. The right side is a diagonal matrix with $n$ entries $\det A$, so its determinant is $(\det A)^n$. The left side gives $\det A\cdot\det C^{\mathsf T} = \det A\cdot\det C$. Since $\det A \neq 0$ we can divide: $\det C = (\det A)^{n-1}$.
>
> For $n = 2$: $C = \begin{bmatrix} d & -c\\ -b & a\end{bmatrix}$, and $\det C = da - bc = (\det A)^1$. For Worked example 10.6, $n = 3$ and $\det A = 13$, so $\det C$ should be $169$. Directly, along row 1 of $C = \begin{bmatrix} 1 & 6 & -2\\ -2 & 1 & 4\\ 6 & -3 & 1\end{bmatrix}$: $1(1 + 12) - 6(-2 - 24) + (-2)(6 - 6) = 13 + 156 + 0 = 169$.

> **Solution 10.16**
>
> (a) $AA^{\mathsf T} = \begin{bmatrix} \mathbf{u}\cdot\mathbf{u} & \mathbf{u}\cdot\mathbf{v}\\ \mathbf{u}\cdot\mathbf{v} & \mathbf{v}\cdot\mathbf{v}\end{bmatrix}$, so $\det(AA^{\mathsf T}) = \lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2 - (\mathbf{u}\cdot\mathbf{v})^2$. Write both terms as double sums over $i, j = 1, 2, 3$:
>
> $\lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2 = \sum_{i,j} u_i^2v_j^2, \qquad (\mathbf{u}\cdot\mathbf{v})^2 = \sum_{i,j} u_iv_iu_jv_j .$
>
> The terms with $i = j$ are $u_i^2v_i^2$ in both sums and cancel. For each pair $i < j$ the remaining terms $(i, j)$ and $(j, i)$ contribute $u_i^2v_j^2 + u_j^2v_i^2 - 2u_iv_iu_jv_j = (u_iv_j - u_jv_i)^2$. And $u_iv_j - u_jv_i$ is the 2 by 2 determinant formed from columns $i$ and $j$ of $A$. So $\det(AA^{\mathsf T}) = \sum_{i<j}(u_iv_j - u_jv_i)^2$.
>
> (b) $AA^{\mathsf T} = \begin{bmatrix} 5 & 2\\ 2 & 10\end{bmatrix}$, with determinant $50 - 4 = 46$. The three column-pair determinants are $1\cdot1 - 2\cdot0 = 1$, $1\cdot3 - 0\cdot0 = 3$ and $2\cdot3 - 0\cdot1 = 6$, and $1 + 9 + 36 = 46$.
>
> (c) With $\theta$ the angle between $\mathbf{u}$ and $\mathbf{v}$, $\mathbf{u}\cdot\mathbf{v} = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\cos\theta$ (Chapter 1), so $\det(AA^{\mathsf T}) = \lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2(1 - \cos^2\theta) = (\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\sin\theta)^2$, the square of base times height. For the example the area is $\sqrt{46} \approx 6.782$. (Beyond the course: the three 2 by 2 determinants are, up to sign and order, the components of the cross product $\mathbf{u}\times\mathbf{v} = (6, -3, 1)$, whose length is also $\sqrt{46}$.)

> **Solution 10.17**
>
> (a) Every term of the big formula is $\pm 1$ times a product of integers, so the sum is an integer.
>
> (b) By (a), $\det A$ and $\det A^{-1}$ are integers, and their product is $\det(AA^{-1}) = \det I = 1$. Two integers with product 1 are both 1 or both $-1$.
>
> (c) Every cofactor is $\pm$ the determinant of an integer matrix, so it is an integer by (a). Then $A^{-1} = C^{\mathsf T}/\det A = \pm C^{\mathsf T}$ has integer entries, and $\mathbf{x} = A^{-1}\mathbf{b}$ is an integer vector whenever $\mathbf{b}$ is. (Cramer's rule says the same: each $x_j = \det B_j/(\pm 1)$ is an integer.)
>
> (d) $\det A = 10 - 9 = 1$, so $A^{-1} = \begin{bmatrix} 5 & -3\\ -3 & 2\end{bmatrix}$, and $\mathbf{x} = A^{-1}(1, 2) = (5 - 6, -3 + 4) = (-1, 1)$. Check: $2(-1) + 3(1) = 1$ and $3(-1) + 5(1) = 2$.
## 10.12 Summary

The determinant is one number attached to a square matrix, and it is completely determined by three properties: $\det I = 1$, a row exchange reverses the sign, and the determinant is linear in each row separately. Everything else follows. Two equal rows or a zero row give 0; subtracting a multiple of one row from another changes nothing; a triangular matrix has the product of its diagonal as its determinant. Elimination therefore computes $\det A$ as $\pm$ the product of the pivots, and $\det A = 0$ exactly when $A$ is singular. The product rule $\det(AB) = \det A\det B$ and the transpose rule $\det A^{\mathsf T} = \det A$ complete the list, and every row rule becomes a column rule.

Two formulas show how the determinant depends on the entries. The big formula adds $n!$ signed products, one entry from each row and each column, with the sign of the permutation, which is well defined because one exchange changes the number of inversions by an odd number. The cofactor formula expands along any row or column, $\det A = \sum_j a_{ij}C_{ij}$ with $C_{ij} = (-1)^{i+j}\det M_{ij}$; it turns tridiagonal determinants into recurrences such as $D_n = aD_{n-1} - bc\,D_{n-2}$.

Cofactors give $AC^{\mathsf T} = (\det A)I$, hence $A^{-1} = C^{\mathsf T}/\det A$ and Cramer's rule $x_j = \det B_j/\det A$: beautiful formulas, but elimination is the way to compute. Finally $|\det A|$ is the volume of the box whose edges are the rows (or the columns) of $A$, its sign is the orientation, and the map $\mathbf{x} \mapsto A\mathbf{x}$ multiplies every area or volume by $|\det A|$.

- Defining properties: $\det I = 1$; row exchange flips the sign; linear in each row separately (not $\det(A + B) = \det A + \det B$; and $\det(tA) = t^n\det A$).
- $\det A = \pm d_1d_2\cdots d_n$ (pivots, sign from the number of exchanges); $\det A \neq 0 \iff A$ invertible.
- $\det(AB) = \det A\,\det B$, $\det A^{-1} = 1/\det A$, $\det A^{\mathsf T} = \det A$, $\det Q = \pm 1$ for orthogonal $Q$.
- Big formula: $\det A = \sum_\sigma (\det P_\sigma)\,a_{1\sigma(1)}\cdots a_{n\sigma(n)}$, with $n!$ terms and $\det P_\sigma = (-1)^{\text{number of inversions}}$.
- Cofactors: $C_{ij} = (-1)^{i+j}\det M_{ij}$; $\det A = \sum_j a_{ij}C_{ij}$ along any row, or down any column.
- $A^{-1} = C^{\mathsf T}/\det A$; Cramer: $x_j = \det B_j/\det A$, with $B_j$ = $A$ with column $j$ replaced by $\mathbf{b}$.
- Area of the parallelogram with sides $(a, b)$, $(c, d)$ is $|ad - bc|$; a triangle is half of it; $|\det A|$ is the volume of the box of rows.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 18 (video transcript): the determinant as one number attached to a square matrix and the eigenvalue motivation; the three defining properties (3a and 3b, linearity in each row separately, not $\det(A + B)$); determinants of permutation matrices; Properties 4 to 10 with the lecture's arguments for 4, 5, 6 and 7; the product of the pivots as the way software computes; $\det A^{-1}$ with the diagonal example, $\det A^2$, $\det 2A = 2^n\det A$ and the box-volume remark; the sketch of $\det A^{\mathsf T} = \det A$ through $A = LU$; and the closing remark that permutations are either even or odd.
- 18.06 Lecture 19 (video transcript): the 2 by 2 determinant from splitting rows; the 27 pieces and 6 survivors of the 3 by 3 case; the big formula with $n!$ terms, half plus and half minus; the warning about diagonal pictures, with the 4 by 4 anti-diagonal sign; the improvised 4 by 4 example with two surviving terms (mirrored by Worked example 10.4 with an original matrix); cofactors, minors, the $(-1)^{i+j}$ rule and its checkerboard; the cofactor formula along a row; the comparison of the three formulas; and the tridiagonal matrix of ones with $D_n = D_{n-1} - D_{n-2}$ and period 6.
- 18.06 Lecture 20 (video transcript): the inverse formula $A^{-1} = C^{\mathsf T}/\det A$ via $AC^{\mathsf T} = (\det A)I$ and the "A screwed up" argument for the off-diagonal zeros; the question of how $A^{-1}$ changes with one entry; Cramer's rule proved through cofactors, the remark that the textbook has another proof, the cost and the story of the book that favoured Cramer's rule; the determinant as the volume of the box spanned by the rows, its sign and orientation, the unit cube, orthogonal matrices with $(\det Q)^2 = 1$, doubling an edge, the parallelogram area $ad - bc$ compared with base times height, the triangle as half the parallelogram, and the determinant with a column of 1s for a triangle with arbitrary corners.
- 18.06 Lecture 24b (video transcript, review for Quiz 2): the tridiagonal recurrence written as a 2 by 2 system with eigenvalues $e^{\pm i\pi/3}$ and period six (Section 10.7).
- 18.06 Problem Set 6 solutions, Section 5.1: problem 10 (rows adding to zero or to one), adapted as Exercise 3; problem 18 (the 3 by 3 Vandermonde determinant), adapted as Exercise 4; problems 31 and 32 (determinants and pivots of Hilbert matrices, typical determinants of random matrices), used in the limitation callout of Section 10.4.
- 18.06 Problem Set 7 solutions, Sections 5.2 and 5.3: problem 5.2.16 (the 1, 1, $-1$ tridiagonal matrices and Fibonacci numbers), used in Section 10.7; problem 5.2.32 (the 1, 3, 1 matrices and every second Fibonacci number), adapted as Exercise 10; problem 5.2.33 (the Pascal matrix with its corner reduced by 1), adapted as Exercise 11; problem 5.3.8 (cofactors, $AC^{\mathsf T}$, and an entry whose change does not matter), adapted as Exercise 6; problem 5.3.28 (the spherical-coordinates Jacobian $\rho^2\sin\theta$), used in Section 10.10 and adapted as Exercise 13; problem 5.3.41 (the Cauchy–Binet formula), adapted as Exercise 16.
- 18.06 Exam 2 (Quiz 2, April 7, 2010) and solutions, problem 3: the determinant of $\text{eye}(n) - \text{ones}(n)$ by adding rows, and the $(1, 1)$ entry of $A^{-1}$ as a ratio of determinants; adapted as Exercise 9 and mentioned in Section 10.8.
- ZoomNotes for Linear Algebra (Gilbert Strang), Part 5, Sections 5.1 to 5.4: permutation determinants and the six terms of a 3 by 3 determinant; the big formula; cofactors and $A^{-1} = C^{\mathsf T}/\det A$ with every entry of $A^{-1}$ a ratio of determinants of sizes $n - 1$ and $n$; $\det AB$, $\det A^{\mathsf T}$, $\det Q = \pm 1$ and the product of the pivots; the proof of Cramer's rule from $A\begin{bmatrix}\mathbf{x} & \mathbf{e}_2 & \mathbf{e}_3\end{bmatrix} = B_1$ and its inefficiency; volume through the edge matrix $E = QR$; and the statement that multiplying all points by $A$ multiplies volume by $\det A$.
- Author-created material, not from the course: all numerical examples and exercises other than those marked as adapted; Theorem 10.1 (uniqueness) and the proof of the product rule built on it; the complete proof of $\det A^{\mathsf T} = \det A$ through $PA = LU$; Theorem 10.2 on inversions and the check that the big formula satisfies the three properties; the proof of the cofactor expansion; the general tridiagonal recurrence (Theorem 10.4) and the comparison of its three cases; the volume proof through the shear property; the area picture of Cramer's rule; Exercises 14, 15 and 17; the polar-coordinates example; and the "Beyond the course" notes on computer graphics and the cross product.
