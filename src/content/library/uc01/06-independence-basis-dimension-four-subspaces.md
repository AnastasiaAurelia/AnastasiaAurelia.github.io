## 6.1 Four lamps, three colours

A stage has four coloured lamps. Each lamp, at full power, sends out a mixture of red, green and blue light, and we record that mixture as a vector in $\mathbf{R}^3$:

$$
\mathbf{L}_1 = \begin{bmatrix} 2\\ 1\\ 0\end{bmatrix},\quad \mathbf{L}_2 = \begin{bmatrix} 0\\ 1\\ 1\end{bmatrix},\quad \mathbf{L}_3 = \begin{bmatrix} 1\\ 0\\ 1\end{bmatrix},\quad \mathbf{L}_4 = \begin{bmatrix} 3\\ 2\\ 2\end{bmatrix} .
$$

A lighting designer chooses dimmer settings $c_1, c_2, c_3, c_4$, and the stage receives the combination $c_1\mathbf{L}_1 + c_2\mathbf{L}_2 + c_3\mathbf{L}_3 + c_4\mathbf{L}_4$. Which colours can be produced? Chapter 4 answers: the column space of the 3 by 4 matrix $L$ whose columns are the lamps. Chapter 5 computes it: elimination gives three pivots, so $C(L) = \mathbf{R}^3$ and every colour can be reached.

But the designer notices something else. The fourth lamp is $\mathbf{L}_1 + \mathbf{L}_2 + \mathbf{L}_3$: check $(2 + 0 + 1,\ 1 + 1 + 0,\ 0 + 1 + 1) = (3, 2, 2)$. Anything lamp 4 can do, the other three can do together. It is *redundant*, and the redundancy shows up as a nonzero vector in the nullspace: $(-1, -1, -1, 1)$, which says that turning lamp 4 up by one unit while turning the other three down by one unit changes nothing on stage. For the colour $(5, 4, 3)$, the settings $(2, 2, 1, 0)$ and $(1, 1, 0, 1)$ both work, and so does every $(2 - t,\ 2 - t,\ 1 - t,\ t)$.

Remove lamp 4 and the redundancy disappears. Lamps 1, 2, 3 still reach every colour, and now each colour has exactly *one* setting: $(5, 4, 3) = 2\mathbf{L}_1 + 2\mathbf{L}_2 + 1\mathbf{L}_3$ and no other combination of these three. Could the designer manage with two lamps? No: two vectors span at most a plane, and the colours off that plane would be lost. Three is the right number. No fewer will do, and any more are redundant.

This chapter turns those observations into four precise words, the ones Lecture 9 announces as getting "clear meanings" that day: **independence** (no redundancy), **span** (everything is reached), **basis** (both at once) and **dimension** (the number of vectors in a basis, here 3). Lecture 10 then applies them to the four subspaces that every matrix carries, and Lecture 11 to spaces of matrices and functions. The single most important result is a counting law: for an $m$ by $n$ matrix of rank $r$, the four subspaces have dimensions $r$, $n - r$, $r$ and $m - r$.

The lamp picture has limits, and it helps to know where. Real dimmers cannot be set to negative values, so the colours a real stage can produce fill only a cone inside $\mathbf{R}^3$, not the whole span; linear algebra allows every real coefficient. And human colour vision is three-dimensional only approximately. The mathematics of span, independence and dimension is exact; the stage is a picture of it.

## 6.2 Linear independence

### The definition

Lecture 9 stresses that independence is a property of a *collection of vectors*, never of a single matrix: "we talk about a bunch of vectors being independent".

**Definition.** Vectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$ in a vector space are **linearly independent** if the only combination that gives the zero vector is the zero combination:

$$
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_n\mathbf{v}_n = \mathbf{0} \quad\text{only when}\quad c_1 = c_2 = \cdots = c_n = 0 .
$$

If some other combination gives $\mathbf{0}$, the vectors are **linearly dependent**.

The zero combination always gives $\mathbf{0}$; independence asks whether anything else does. We usually drop the word "linearly".

### First examples

Lecture 9 starts with three small cases in the plane.

- A vector and twice that vector, $\mathbf{v}$ and $2\mathbf{v}$, are dependent: $2\mathbf{v} - 1(2\mathbf{v}) = \mathbf{0}$ uses the coefficients $2$ and $-1$.
- A vector and the zero vector are dependent, however nice the vector is: $0\,\mathbf{v} + 5\,\mathbf{0} = \mathbf{0}$ uses coefficients that are not both zero. In Strang's words, if one of the vectors is the zero vector, "independence is dead".
- Two vectors that point in different directions, such as $(2, 1)$ and $(1, 2)$, are independent: Theorem 1.1 showed that $c(2, 1) + d(1, 2) = \mathbf{0}$ forces $c = d = 0$.

Add a third vector in the plane, say $\mathbf{v}_3 = (1, -1)$, and independence is lost again. Here $\mathbf{v}_3 = \mathbf{v}_1 - \mathbf{v}_2$, so $\mathbf{v}_1 - \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$: walking along $\mathbf{v}_1$, then backwards along $\mathbf{v}_2$, then backwards along $\mathbf{v}_3$ returns to the origin. Lecture 9 asks why three vectors in the plane must always be dependent, and the answer is a theorem from Chapter 5. The figure shows the four cases.

<!-- visual:f6-1 -->

### Testing independence with a matrix

When the vectors are columns, independence is a question about a nullspace. Put $\mathbf{v}_1, \ldots, \mathbf{v}_n$ into the columns of a matrix $A$. A combination $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ is the product $A\mathbf{c}$, so the definition says: the columns are independent exactly when $A\mathbf{c} = \mathbf{0}$ has only the solution $\mathbf{c} = \mathbf{0}$.

> **Theorem 6.1 (independent columns)**
>
> For an $m$ by $n$ matrix $A$ the following are equivalent: (a) the columns of $A$ are independent; (b) $N(A) = \{\mathbf{0}\}$; (c) the rank is $r = n$, so every column is a pivot column and there are no free variables.

**Proof.** (a) ⇔ (b) is the definition, rewritten with $A\mathbf{c}$. (b) ⇔ (c): if $r = n$ there are no free variables, and Theorem 5.1 says $N(A)$ consists of combinations of no special solutions at all, that is, of $\mathbf{0}$ alone. If $r < n$ there is at least one special solution, and it is a nonzero vector in $N(A)$. ∎

In Lecture 9 Strang sums this up in two words: independent means "no free variables", dependent means "yes free variables". A free column is a combination of earlier columns (Theorem 5.3), and that combination is a dependency.

> **Theorem 6.2 (too many vectors)**
>
> Any $n$ vectors in $\mathbf{R}^m$ with $n > m$ are dependent.

**Proof.** They are the columns of an $m$ by $n$ matrix with $n > m$, and Theorem 5.2 gives a nonzero vector in its nullspace. ∎

So three vectors in the plane, four vectors in $\mathbf{R}^3$ (the lamps!) and eleven vectors in $\mathbf{R}^{10}$ are always dependent. Notice what the theorem does not say: $n \le m$ vectors may be dependent too, as $\mathbf{v}$ and $2\mathbf{v}$ show.

> **Worked example 6.1: testing three vectors in R3**
>
> Are $\mathbf{w}_1 = (1, 1, 2)$, $\mathbf{w}_2 = (1, 2, 1)$ and $\mathbf{w}_3 = (-1, 0, -3)$ independent?
>
> Put them into the columns of $W = \begin{bmatrix} 1 & 1 & -1\\ 1 & 2 & 0\\ 2 & 1 & -3\end{bmatrix}$ and eliminate. Subtract row 1 from row 2 and 2 times row 1 from row 3: the rows become $(0, 1, 1)$ and $(0, -1, -1)$. Add the new row 2 to row 3: a zero row. Then subtract row 2 from row 1. The result is $R = \begin{bmatrix} 1 & 0 & -2\\ 0 & 1 & 1\\ 0 & 0 & 0\end{bmatrix}$, with rank 2 and the free variable $c_3$.
>
> The special solution is $\mathbf{c} = (2, -1, 1)$, so the vectors are dependent: $2\mathbf{w}_1 - \mathbf{w}_2 + \mathbf{w}_3 = (2 - 1 - 1,\ 2 - 2 + 0,\ 4 - 1 - 3) = (0, 0, 0)$. Equivalently $\mathbf{w}_3 = \mathbf{w}_2 - 2\mathbf{w}_1$.
>
> The three vectors span only a plane, the plane spanned by $\mathbf{w}_1$ and $\mathbf{w}_2$. Its equation can be found from the zero row as in Chapter 5, or by checking that $(-3, 1, 1)$ is perpendicular to both: $-3 + 1 + 2 = 0$ and $-3 + 2 + 1 = 0$. So the plane is $-3x + y + z = 0$, and $\mathbf{w}_3$ passes too: $3 + 0 - 3 = 0$.

### Redundant vectors can be removed

In a dependent list, some vector is redundant, and it can always be found by looking from left to right.

> **Theorem 6.3 (where the dependency sits)**
>
> If $\mathbf{v}_1, \ldots, \mathbf{v}_n$ are dependent and $\mathbf{v}_1 \neq \mathbf{0}$, then some $\mathbf{v}_j$ with $j \ge 2$ is a combination of $\mathbf{v}_1, \ldots, \mathbf{v}_{j-1}$. Removing that $\mathbf{v}_j$ does not change the span.

**Proof.** Take a combination $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{0}$ with not all $c_i = 0$, and let $j$ be the largest index with $c_j \neq 0$. If $j = 1$, then $c_1\mathbf{v}_1 = \mathbf{0}$ with $c_1 \neq 0$, so $\mathbf{v}_1 = \mathbf{0}$, which is excluded. So $j \ge 2$, and dividing by $c_j$ gives $\mathbf{v}_j = -(c_1/c_j)\mathbf{v}_1 - \cdots - (c_{j-1}/c_j)\mathbf{v}_{j-1}$. Any combination that uses $\mathbf{v}_j$ can have $\mathbf{v}_j$ replaced by this expression, so the remaining vectors have the same span. ∎

This is the abstract version of Theorem 5.3, where the free columns were exactly the columns that are combinations of earlier ones. For the lamps, $\mathbf{L}_4$ is the redundant vector; in Worked example 6.1 it is $\mathbf{w}_3$.

## 6.3 Spanning sets and bases

### Span

**Definition.** Vectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$ **span** a space $V$ if $V$ consists of all their combinations. Then they form a **spanning set** for $V$.

We met this in Section 4.3: the span of any vectors is a subspace, the smallest subspace that contains them (Theorem 4.5), and in Lecture 9 Strang recalls that this is exactly how the column space was made. In the new language: *the columns of $A$ span $C(A)$*. Are they independent? Lecture 9's answer is "maybe yes, maybe no". It depends on the matrix.

### Basis

What we want is a spanning set without redundancy. Lecture 9 describes a basis as having "enough vectors and not too many".

**Definition.** A **basis** for a vector space $V$ is a sequence of vectors that (1) is linearly independent and (2) spans $V$.

The standard basis of $\mathbf{R}^n$ is $\mathbf{e}_1, \ldots, \mathbf{e}_n$, the columns of the identity matrix. They are independent because $I\mathbf{c} = \mathbf{c}$ is zero only when $\mathbf{c} = \mathbf{0}$, and they span because $\mathbf{b} = b_1\mathbf{e}_1 + \cdots + b_n\mathbf{e}_n$. But there is nothing special about them, and the reason a basis is useful is that it gives every vector a unique "address".

> **Theorem 6.4 (coordinates)**
>
> The vectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$ form a basis for $V$ if and only if every vector $\mathbf{v}$ in $V$ can be written as a combination $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ in exactly one way. The numbers $c_1, \ldots, c_n$ are the **coordinates** of $\mathbf{v}$ in this basis.

**Proof.** Suppose the vectors form a basis. Every $\mathbf{v}$ is some combination, because they span. If $\mathbf{v} = \sum c_i\mathbf{v}_i = \sum d_i\mathbf{v}_i$, subtract: $\sum (c_i - d_i)\mathbf{v}_i = \mathbf{0}$, and independence forces $c_i = d_i$ for every $i$. Conversely, if every vector has exactly one expansion, the vectors span $V$, and $\mathbf{0}$ has only the expansion with all coefficients zero, which is independence. ∎

For the lamps, the basis $\mathbf{L}_1, \mathbf{L}_2, \mathbf{L}_3$ gives the colour $(5, 4, 3)$ the coordinates $(2, 2, 1)$. With the fourth lamp added, the expansion is no longer unique; without the third lamp, it would not always exist.

### Bases of Rn

When the space is $\mathbf{R}^n$ itself, Lecture 9 notes that the test for $n$ vectors becomes a test on a square matrix, and the answer is the one Chapter 2 already knows.

> **Theorem 6.5 (bases of Rn)**
>
> The $n$ columns of an $n$ by $n$ matrix $A$ form a basis for $\mathbf{R}^n$ if and only if $A$ is invertible. In that case the coordinates of $\mathbf{b}$ are the components of $A^{-1}\mathbf{b}$.

**Proof.** The columns are independent exactly when $N(A) = \{\mathbf{0}\}$, and they span $\mathbf{R}^n$ exactly when $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$. By Theorem 2.7, each of these statements is equivalent to $A$ being invertible. The coordinates $\mathbf{c}$ solve $A\mathbf{c} = \mathbf{b}$, so $\mathbf{c} = A^{-1}\mathbf{b}$. ∎

This adds three more statements to the list of Theorem 2.7, as promised there: for a square matrix, *the columns are independent*, *the columns span* $\mathbf{R}^n$, and *the columns form a basis* are each equivalent to invertibility. A square matrix has independent columns exactly when it has a full set of $n$ pivots. There are "zillions of bases", as Strang says: the columns of every invertible matrix.

> **Worked example 6.2: completing a basis, and a famous slip**
>
> In Lecture 9 Strang starts a basis of $\mathbf{R}^3$ with $(1, 1, 2)$ and $(2, 2, 5)$. These two are independent (neither is a multiple of the other), but they cannot span $\mathbf{R}^3$, since two vectors span at most a plane. A third vector is needed. $(3, 3, 7)$ will not do, because it is their sum. Strang chose $(3, 3, 8)$, hoping it would stick out of the plane a little.
>
> At the start of Lecture 10 he reports a student's objection: the matrix with these three columns, $\begin{bmatrix} 1 & 2 & 3\\ 1 & 2 & 3\\ 2 & 5 & 8\end{bmatrix}$, has two equal rows, so it is not invertible, and by Theorem 6.5 its columns cannot be a basis. Indeed $(3, 3, 8) = 2(2, 2, 5) - (1, 1, 2)$; check $(4 - 1,\ 4 - 1,\ 10 - 2) = (3, 3, 8)$.
>
> The deeper reason is visible in the rows: every one of the three vectors has equal first and second components, so all of them lie in the plane $x = y$. The two starting vectors already span that plane, and any third vector with $x = y$ stays in it. A vector completes the basis exactly when $x \neq y$. Take $(1, 0, 0)$: the matrix $B = \begin{bmatrix} 1 & 2 & 1\\ 1 & 2 & 0\\ 2 & 5 & 0\end{bmatrix}$ has determinant 1 (Chapter 10), and elimination gives three pivots.
>
> Coordinates of $\mathbf{b} = (4, 3, 9)$ in this basis: solve $c_1(1, 1, 2) + c_2(2, 2, 5) + c_3(1, 0, 0) = (4, 3, 9)$. The second and third components give $c_1 + 2c_2 = 3$ and $2c_1 + 5c_2 = 9$, so $c_2 = 3$ and $c_1 = -3$; the first gives $c_3 = 4 - (c_1 + 2c_2) = 1$. Check: $-3(1, 1, 2) + 3(2, 2, 5) + (1, 0, 0) = (-3 + 6 + 1,\ -3 + 6,\ -6 + 15) = (4, 3, 9)$. Lecture 10 draws the moral: rows tell us something about columns, a fact made precise in Section 6.5.

The explorer below lets you build bases of the plane. Drag $\mathbf{v}_1$ and $\mathbf{v}_2$: when they are independent, the plane is covered by a skewed grid of their combinations, and every target $\mathbf{b}$ gets exactly one pair of coordinates. Make them parallel and the grid collapses to a line: targets off the line have no coordinates, and targets on it have infinitely many.

<!-- visual:i6-1 -->

## 6.4 Dimension

### Every basis has the same size

$\mathbf{R}^3$ has many bases, but each one we have met has three vectors. Lecture 9 calls this "the great fact": every basis for a given space has the same number of vectors. The proof rests on one inequality, which ZoomNotes reduces to a two-line matrix argument.

> **Theorem 6.6 (independent sets are no larger than spanning sets)**
>
> If $\mathbf{v}_1, \ldots, \mathbf{v}_m$ span $V$ and $\mathbf{w}_1, \ldots, \mathbf{w}_n$ are independent vectors in $V$, then $n \le m$.

**Proof.** Each $\mathbf{w}_j$ lies in $V$, so it is a combination of the spanning vectors: $\mathbf{w}_j = a_{1j}\mathbf{v}_1 + \cdots + a_{mj}\mathbf{v}_m$. The numbers $a_{ij}$ fill an $m$ by $n$ matrix $A$. Suppose $n > m$. Then Theorem 5.2 gives a nonzero $\mathbf{c}$ in $\mathbf{R}^n$ with $A\mathbf{c} = \mathbf{0}$, and

$$
\sum_{j=1}^{n} c_j\mathbf{w}_j = \sum_{j=1}^{n} c_j\sum_{i=1}^{m} a_{ij}\mathbf{v}_i = \sum_{i=1}^{m}\Big(\sum_{j=1}^{n} a_{ij}c_j\Big)\mathbf{v}_i = \sum_{i=1}^{m} (A\mathbf{c})_i\,\mathbf{v}_i = \mathbf{0} .
$$

That is a combination of the $\mathbf{w}$'s, with coefficients not all zero, giving $\mathbf{0}$: the $\mathbf{w}$'s would be dependent. So $n \le m$. ∎

When the vectors are columns, the argument is the matrix equation $W = VA$: if $A\mathbf{c} = \mathbf{0}$ then $W\mathbf{c} = VA\mathbf{c} = \mathbf{0}$, and $W$ would have dependent columns.

> **Theorem 6.7 (all bases have the same number of vectors)**
>
> If $\mathbf{v}_1, \ldots, \mathbf{v}_m$ and $\mathbf{w}_1, \ldots, \mathbf{w}_n$ are both bases for $V$, then $m = n$.

**Proof.** The $\mathbf{v}$'s span and the $\mathbf{w}$'s are independent, so $n \le m$ by Theorem 6.6. Exchanging the roles, $m \le n$. ∎

**Definition.** The **dimension** of a vector space $V$, written $\dim V$, is the number of vectors in any basis of $V$. The space $\{\mathbf{0}\}$ has dimension 0; its basis is empty, as Lecture 11 points out, because the only vector there is $\mathbf{0}$ and a list containing $\mathbf{0}$ is never independent.

Strang insists on the grammar in Lecture 9: a *space* has a dimension, a *matrix* has a rank, and one should never speak of the dimension of a matrix or the rank of a subspace. The two words meet in Section 6.5, where the rank of $A$ turns out to be the dimension of its column space.

Some dimensions are now immediate. $\dim \mathbf{R}^n = n$, with the standard basis. A line through the origin has dimension 1 (a basis is one nonzero vector on it), a plane through the origin has dimension 2. The list of subspaces of $\mathbf{R}^3$ in Theorem 4.4 is the list of possible dimensions 0, 1, 2, 3. And the review lecture asks: three nonzero vectors in $\mathbf{R}^7$ span a space of which dimensions? The span has a basis taken from the three vectors (Theorem 6.9 below), so its dimension is 1, 2 or 3, never 0, since the vectors are nonzero.

### Counting saves work

Once the dimension is known, half of the basis test is free. Lecture 9 makes the point with an example: if you know the dimension is two and you have two independent vectors in the space, "they can't help but span the space".

> **Theorem 6.8 (the right number of vectors)**
>
> Let $\dim V = d$. Then (a) any $d$ independent vectors in $V$ form a basis; (b) any $d$ vectors that span $V$ form a basis; (c) more than $d$ vectors in $V$ are dependent, and fewer than $d$ vectors cannot span $V$.

**Proof.** (c) A basis has $d$ vectors, is independent and spans. By Theorem 6.6, independent vectors number at most $d$ (compare with the spanning basis) and spanning vectors number at least $d$ (compare with the independent basis).

(a) Let $\mathbf{w}_1, \ldots, \mathbf{w}_d$ be independent. If some $\mathbf{v}$ in $V$ were not a combination of them, then $\mathbf{w}_1, \ldots, \mathbf{w}_d, \mathbf{v}$ would be independent: in a combination $c_1\mathbf{w}_1 + \cdots + c_d\mathbf{w}_d + c\mathbf{v} = \mathbf{0}$, the coefficient $c$ must be 0 (otherwise $\mathbf{v}$ would be a combination of the $\mathbf{w}$'s), and then all $c_i = 0$ by independence. That would be $d + 1$ independent vectors, contradicting (c). So the $\mathbf{w}$'s span.

(b) Let $\mathbf{v}_1, \ldots, \mathbf{v}_d$ span. If they were dependent, Theorem 6.3 would let us remove one of them without changing the span (if $\mathbf{v}_1 = \mathbf{0}$, remove $\mathbf{v}_1$ itself), leaving $d - 1$ spanning vectors, which contradicts (c). So they are independent. ∎

### Building and trimming bases

> **Theorem 6.9 (every spanning set contains a basis; every independent set extends to one)**
>
> Let $V$ be spanned by finitely many vectors. (a) Any finite spanning set of $V$ contains a basis of $V$. (b) Any independent set in $V$ can be extended to a basis of $V$. In particular $V$ has a basis, and $\dim V$ is defined.

**Proof.** (a) Discard any zero vectors. While the list is dependent, Theorem 6.3 finds a vector that is a combination of earlier ones; remove it, and the span stays $V$. The list shrinks each time, so the process stops, and it stops at an independent spanning list: a basis.

(b) Let $\mathbf{v}_1, \ldots, \mathbf{v}_m$ span $V$. Given independent vectors $\mathbf{w}_1, \ldots, \mathbf{w}_k$, go through the $\mathbf{v}$'s one at a time and add $\mathbf{v}_i$ to the list whenever it is not a combination of the vectors already in the list; by the argument of Theorem 6.8(a), the list stays independent. At the end every $\mathbf{v}_i$ is a combination of the list, so the list spans $V$: a basis containing the $\mathbf{w}$'s. ∎

> **Theorem 6.10 (subspaces are smaller, unless equal)**
>
> If $W$ is a subspace of a space $V$ of dimension $d$, then $\dim W \le d$, and $\dim W = d$ only when $W = V$.

**Proof.** Start with no vectors and keep adding vectors of $W$ that are not combinations of those already chosen. The list stays independent, so by Theorem 6.8(c) it can never exceed $d$ vectors; when no vector of $W$ can be added, the list spans $W$ and is a basis of $W$. So $\dim W \le d$. If $\dim W = d$, this basis of $W$ consists of $d$ independent vectors of $V$, so by Theorem 6.8(a) it spans $V$, and $W = V$. ∎

The last statement is constantly useful: to show that two subspaces are equal, it is enough to show that one contains the other and that they have the same dimension.

> **Beyond the course: dimension in data**
>
> A digital photograph of 1000 by 1000 pixels is a vector in $\mathbf{R}^{1\,000\,000}$, but the photographs of faces under different lighting are far from filling that space: to a good approximation they lie near a subspace of quite small dimension. Recommendation systems make the same bet about the huge matrix of ratings that customers give to films: it is nearly a low-rank matrix, because a few hidden factors (taste in genre, actors, era) explain most ratings. Finding such subspaces from noisy data is the business of the singular value decomposition, Chapter 16. The exact statements of this chapter are the foundation; "approximately low-dimensional" is the version that data science needs.

## 6.5 The four fundamental subspaces

### Two new subspaces

Lecture 10 calls the four subspaces of a matrix "really the heart of this approach to linear algebra". We know two of them. The other two come from the rows.

**Definition.** For an $m$ by $n$ matrix $A$:

- the **column space** $C(A)$ is spanned by the columns; it lies in $\mathbf{R}^m$;
- the **nullspace** $N(A)$ is the set of solutions of $A\mathbf{x} = \mathbf{0}$; it lies in $\mathbf{R}^n$;
- the **row space** is spanned by the rows. The rows of $A$ are the columns of $A^{\mathsf T}$, so the row space is $C(A^{\mathsf T})$; it lies in $\mathbf{R}^n$;
- the **left nullspace** is the nullspace $N(A^{\mathsf T})$, the set of $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$; it lies in $\mathbf{R}^m$.

Strang explains the transpose in Lecture 10: he prefers column vectors, so he stands the rows up as the columns of $A^{\mathsf T}$, and nothing mathematical happens in doing so. The word "left" comes from transposing the equation $A^{\mathsf T}\mathbf{y} = \mathbf{0}$: it becomes $\mathbf{y}^{\mathsf T}A = \mathbf{0}^{\mathsf T}$, with the row vector $\mathbf{y}^{\mathsf T}$ multiplying $A$ from the left. So the left nullspace contains the combinations of the *rows* that give the zero row. We met such combinations in Theorem 5.5: they are exactly the tests that $\mathbf{b}$ must pass for $A\mathbf{x} = \mathbf{b}$ to be solvable.

Two of the spaces live among the inputs, $\mathbf{R}^n$: the row space and the nullspace. Two live among the outputs, $\mathbf{R}^m$: the column space and the left nullspace. For each one we want a basis and the dimension. Everything comes out of the elimination $EA = R$ that Chapter 5 already performs.

### Bases for all four

We use the running example of Chapter 5,

$$
A = \begin{bmatrix} 1 & 2 & 2 & 4\\ 3 & 6 & 8 & 14\\ 4 & 8 & 10 & 18\end{bmatrix}, \qquad R = \begin{bmatrix} 1 & 2 & 0 & 2\\ 0 & 0 & 1 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}, \qquad m = 3,\ n = 4,\ r = 2 .
$$

**The column space.** A basis is formed by the **pivot columns of A** (not of $R$). They span $C(A)$, because each free column is a combination of the pivot columns before it (Theorem 5.3), so every combination of all the columns is a combination of the pivot columns alone. They are independent, because a combination of the pivot columns of $A$ that gives zero is a nullspace vector with zero free components, and Theorem 5.1 (Step 1) says the only such vector is $\mathbf{0}$. For the example, the basis is $(1, 3, 4)$ and $(2, 8, 10)$, and $\dim C(A) = 2$.

**The row space.** A basis is formed by the **nonzero rows of R**. The reason is a theorem worth stating on its own.

> **Theorem 6.11 (row operations keep the row space)**
>
> If $B = EA$ with $E$ invertible (in particular if $B$ is obtained from $A$ by row operations), then $C(B^{\mathsf T}) = C(A^{\mathsf T})$ and $N(B) = N(A)$.

**Proof.** Row $i$ of $B = EA$ is (row $i$ of $E$) times $A$, a combination of the rows of $A$. So every row of $B$ lies in the row space of $A$, and so does every combination of rows of $B$: $C(B^{\mathsf T}) \subseteq C(A^{\mathsf T})$. Since $A = E^{-1}B$, the same argument gives $C(A^{\mathsf T}) \subseteq C(B^{\mathsf T})$. For the nullspaces, $B\mathbf{x} = \mathbf{0}$ exactly when $A\mathbf{x} = E^{-1}B\mathbf{x} = \mathbf{0}$. ∎

So the row space of $A$ is the row space of $R$. The zero rows of $R$ contribute nothing. The nonzero rows are independent: row $i$ has a 1 in pivot column $c_i$, where every other row of $R$ has a 0, so in a combination $y_1(\text{row } 1) + \cdots + y_r(\text{row } r)$ the entry in column $c_i$ is $y_i$, and the combination is zero only if every $y_i = 0$. Lecture 10 calls the rows of $R$ the best basis for the row space, "as clean as I can make it". For the example: $(1, 2, 0, 2)$ and $(0, 0, 1, 1)$, so $\dim C(A^{\mathsf T}) = 2$.

The rows of $A$ itself also span the row space, but here they are dependent (row 3 = row 1 + row 2), so all three of them do not form a basis. Rows 1 and 2 of $A$ happen to form one; in general, Lecture 10 warns, the first $r$ rows of $A$ need not.

**The nullspace.** A basis is formed by the **special solutions**. They span $N(A)$ by Theorem 5.1. They are independent: the combination $c_1\mathbf{s}_1 + \cdots + c_{n-r}\mathbf{s}_{n-r}$ has the number $c_k$ in the $k$-th free position, so it is zero only if every $c_k = 0$. For the example, $(-2, 1, 0, 0)$ and $(-2, 0, -1, 1)$, and $\dim N(A) = 2 = n - r$.

**The left nullspace.** Lecture 10 admits that this one "is not jumping out at me" from $R$, but it is hiding in $E$. Row $i$ of $R$ is (row $i$ of $E$) times $A$. The last $m - r$ rows of $R$ are zero, so the last $m - r$ rows of $E$ are vectors $\mathbf{y}$ with $\mathbf{y}^{\mathsf T}A = \mathbf{0}^{\mathsf T}$: they lie in the left nullspace. They are independent, because they are rows of the invertible matrix $E$ (a combination of rows of $E$ that gave zero would give a nonzero $\mathbf{z}$ with $\mathbf{z}^{\mathsf T}E = \mathbf{0}^{\mathsf T}$, impossible since $E^{\mathsf T}$ is invertible). The main theorem below shows that the left nullspace has dimension $m - r$, so these $m - r$ independent vectors are a basis (Theorem 6.8(a)).

To find $E$, record the elimination steps, or do what Lecture 10 does: reduce $\begin{bmatrix} A & I\end{bmatrix}$, and whatever turns $A$ into $R$ turns $I$ into $E$. For the example, the steps of Chapter 5 (subtract 3 and 4 times row 1, subtract row 2 from row 3, halve row 2, subtract 2 times row 2 from row 1) give

$$
E = \begin{bmatrix} 4 & -1 & 0\\ -\tfrac32 & \tfrac12 & 0\\ -1 & -1 & 1\end{bmatrix}, \qquad EA = R .
$$

Check the first row: $4(1, 2, 2, 4) - (3, 6, 8, 14) = (1, 2, 0, 2)$. The last row $(-1, -1, 1)$ is the basis of $N(A^{\mathsf T})$: minus row 1, minus row 2, plus row 3 of $A$ is the zero row. So $\dim N(A^{\mathsf T}) = 1 = m - r$.

> **Warning: E is not unique**
>
> When $r < m$, many invertible matrices $E$ satisfy $EA = R$. Software that reduces $\begin{bmatrix} A & I\end{bmatrix}$ all the way to its own reduced form keeps working on the identity part after the $A$ part is finished, and for our example it returns $E' = \begin{bmatrix} 0 & -5 & 4\\ 0 & 2 & -\tfrac32\\ 1 & 1 & -1\end{bmatrix}$, which also satisfies $E'A = R$. Its last row $(1, 1, -1)$ is a multiple of ours. The first $r$ rows can differ, but the last $m - r$ rows always form a basis of the same space, $N(A^{\mathsf T})$.

### The dimensions

> **Theorem 6.12 (the four subspaces: the fundamental theorem, part 1)**
>
> Let $A$ be $m$ by $n$ with rank $r$. Then
>
> $\dim C(A) = r, \qquad \dim C(A^{\mathsf T}) = r, \qquad \dim N(A) = n - r, \qquad \dim N(A^{\mathsf T}) = m - r .$
>
> Bases are given by the pivot columns of $A$, the nonzero rows of $R$, the special solutions, and the last $m - r$ rows of $E$.

**Proof.** The first three dimensions are the sizes of the bases just constructed: $r$ pivot columns, $r$ nonzero rows of $R$, $n - r$ special solutions. For the fourth, apply the third statement to the $n$ by $m$ matrix $A^{\mathsf T}$: $\dim N(A^{\mathsf T}) = m - \mathrm{rank}(A^{\mathsf T})$. And $\mathrm{rank}(A^{\mathsf T}) = \dim C(A^{\mathsf T})$ by the first statement applied to $A^{\mathsf T}$, which equals $r$ by the second statement. So $\dim N(A^{\mathsf T}) = m - r$, and the $m - r$ independent rows of $E$ described above are a basis by Theorem 6.8(a). ∎

For the example: $2 + 2 = 4 = n$ in the input space and $2 + 1 = 3 = m$ in the output space. Lecture 10 points out that these sums are just the count of variables: $r$ pivot variables plus $n - r$ free variables make $n$, and $A^{\mathsf T}$, "just as good a matrix as A", obeys the same rule with its $m$ columns.

One consequence deserves its own name, because it was far from obvious when we started.

> **Theorem 6.13 (row rank equals column rank)**
>
> For every matrix, $\mathrm{rank}(A^{\mathsf T}) = \mathrm{rank}(A)$: the number of independent rows equals the number of independent columns.

**Proof.** This was shown inside the previous proof: $\mathrm{rank}(A^{\mathsf T}) = \dim C(A^{\mathsf T}) = r$. ∎

This is the "great fact" that Lecture 7 announced: $A$ and $A^{\mathsf T}$ have the same number of pivots. It also resolves Worked example 6.2 at a glance. The matrix with columns $(1, 1, 2)$, $(2, 2, 5)$, $(3, 3, 8)$ has two equal rows, so its row space has dimension at most 2, so its column space has dimension at most 2, and three columns cannot be independent. A 5 by 17 matrix can have at most 5 independent columns, because it has only 5 rows.

The figure below is the big picture of Lecture 10 and ZoomNotes, with the dimensions of our example written in.

<!-- visual:f6-2 -->

> **Worked example 6.3: the four subspaces of a 3 by 4 matrix**
>
> Find bases and dimensions of the four subspaces of $A = \begin{bmatrix} 1 & 2 & 0 & 1\\ 2 & 4 & 1 & 4\\ 3 & 6 & 1 & 5\end{bmatrix}$.
>
> Elimination: subtract 2 times row 1 from row 2 and 3 times row 1 from row 3, giving $(0, 0, 1, 2)$ twice; subtract row 2 from row 3. The entry above the second pivot is already 0, so $R = \begin{bmatrix} 1 & 2 & 0 & 1\\ 0 & 0 & 1 & 2\\ 0 & 0 & 0 & 0\end{bmatrix}$ with pivot columns 1, 3 and $r = 2$.
>
> Column space ($\mathbf{R}^3$, dimension 2): $(1, 2, 3)$ and $(0, 1, 1)$, columns 1 and 3 of $A$.
>
> Row space ($\mathbf{R}^4$, dimension 2): $(1, 2, 0, 1)$ and $(0, 0, 1, 2)$.
>
> Nullspace ($\mathbf{R}^4$, dimension $4 - 2 = 2$): from $x_1 = -2x_2 - x_4$ and $x_3 = -2x_4$, the special solutions $(-2, 1, 0, 0)$ and $(-1, 0, -2, 1)$.
>
> Left nullspace ($\mathbf{R}^3$, dimension $3 - 2 = 1$): the zero row of $R$ came from (row 3 $-$ 3 row 1) $-$ (row 2 $-$ 2 row 1) $=$ $-$row 1 $-$ row 2 $+$ row 3. So $(-1, -1, 1)$ is a basis. Check: $-(1, 2, 0, 1) - (2, 4, 1, 4) + (3, 6, 1, 5) = (0, 0, 0, 0)$.
>
> Two sanity checks. Each basis vector of $N(A)$ is perpendicular to each basis vector of the row space: $(-2, 1, 0, 0)\cdot(1, 2, 0, 1) = 0$, $(-1, 0, -2, 1)\cdot(0, 0, 1, 2) = 0$, and so on. And the basis vector of $N(A^{\mathsf T})$ is perpendicular to both columns in the basis of $C(A)$: $-1 - 2 + 3 = 0$ and $0 - 1 + 1 = 0$. That is no accident, as the next paragraph explains.

### A first look at perpendicular subspaces

If $\mathbf{x}$ is in $N(A)$, then every row of $A$ times $\mathbf{x}$ is zero: $\mathbf{x}$ is perpendicular to every row, hence to every combination of rows. So *every vector in the nullspace is perpendicular to every vector in the row space*. In the same way, $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ says that $\mathbf{y}$ is perpendicular to every column, so the left nullspace is perpendicular to the column space. Combined with the dimension count, for example $r + (n - r) = n$ in $\mathbf{R}^n$, this says that the two subspaces in each space are perpendicular and together just fill it. Chapter 8 makes that precise (the fundamental theorem, part 2). It also explains the third warning of Section 5.6: the shortest solution of $A\mathbf{x} = \mathbf{b}$ is the one with no nullspace part, the solution that lies in the row space. For $\begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}\mathbf{x} = (5, 10)$ it is $(1, 2)$, which is a multiple of the row $(1, 2)$; Chapter 8 proves that this always works.

For a 2 by 2 matrix of rank 1 everything can be drawn. Problem Set 4 asks for exactly this picture, for $A = \mathbf{u}\mathbf{v}^{\mathsf T}$: all four subspaces are lines through the origin. In the explorer, drag $\mathbf{v}$ to turn the row space and the nullspace (perpendicular lines in the input plane), and drag $\mathbf{u}$ to turn the column space and the left nullspace (perpendicular lines in the output plane). A draggable input $\mathbf{x}$ shows that $A$ sends it to a multiple of $\mathbf{u}$, and that its nullspace part disappears.

<!-- visual:i6-2 -->

## 6.6 Rank one, and the rank of sums and products

### Rank-one matrices are column times row

Lecture 11 begins its study of rank-one matrices with the remark that "the matrix can't get away from us" when its rank is one. Take

$$
A = \begin{bmatrix} 3 & 1\\ 6 & 2\end{bmatrix} = \begin{bmatrix} 1\\ 2\end{bmatrix}\begin{bmatrix} 3 & 1\end{bmatrix} = \mathbf{u}\mathbf{v}^{\mathsf T} .
$$

Each column is a multiple of $\mathbf{u} = (1, 2)$ (with multipliers 3 and 1) and each row is a multiple of $\mathbf{v}^{\mathsf T} = (3, 1)$ (with multipliers 1 and 2). This is the default matrix of the explorer above.

> **Theorem 6.14 (rank-one matrices)**
>
> An $m$ by $n$ matrix has rank 1 if and only if $A = \mathbf{u}\mathbf{v}^{\mathsf T}$ for some nonzero $\mathbf{u}$ in $\mathbf{R}^m$ and nonzero $\mathbf{v}$ in $\mathbf{R}^n$. Then $C(A)$ is the line through $\mathbf{u}$, $C(A^{\mathsf T})$ is the line through $\mathbf{v}$, $N(A)$ consists of the $\mathbf{x}$ with $\mathbf{v}\cdot\mathbf{x} = 0$, and $N(A^{\mathsf T})$ of the $\mathbf{y}$ with $\mathbf{u}\cdot\mathbf{y} = 0$.

**Proof.** If $A = \mathbf{u}\mathbf{v}^{\mathsf T}$, column $j$ is $v_j\mathbf{u}$, a multiple of $\mathbf{u}$, and some $v_j \neq 0$; so $C(A)$ is the line through $\mathbf{u}$ and the rank is $\dim C(A) = 1$. Conversely, if the rank is 1, then $C(A)$ has a basis consisting of one vector $\mathbf{u}$, so column $j$ is $v_j\mathbf{u}$ for some number $v_j$, which says $A = \mathbf{u}\mathbf{v}^{\mathsf T}$ with $\mathbf{v} = (v_1, \ldots, v_n)$; and $\mathbf{v} \neq \mathbf{0}$ because $A \neq 0$. For the subspaces: $A\mathbf{x} = \mathbf{u}(\mathbf{v}^{\mathsf T}\mathbf{x})$ is zero exactly when $\mathbf{v}\cdot\mathbf{x} = 0$; the rows are $u_i\mathbf{v}^{\mathsf T}$, multiples of $\mathbf{v}^{\mathsf T}$; and $A^{\mathsf T} = \mathbf{v}\mathbf{u}^{\mathsf T}$ gives the left nullspace in the same way. ∎

### Every matrix is a sum of rank-one pieces

Lecture 11 calls rank-one matrices "the building blocks for all matrices", and guesses that a 5 by 17 matrix of rank 4 is the sum of four of them. The factorization $A = CR_0$ of Theorem 5.4 proves the guess, because a product of matrices is the sum of columns times rows (the fourth way of multiplying in Chapter 2).

> **Theorem 6.15 (rank r means r rank-one pieces)**
>
> A matrix of rank $r$ is the sum of $r$ rank-one matrices, and not of fewer: if $A = C R_0$ with columns $\mathbf{c}_1, \ldots, \mathbf{c}_r$ of $C$ and rows $\mathbf{r}_1^{\mathsf T}, \ldots, \mathbf{r}_r^{\mathsf T}$ of $R_0$, then $A = \mathbf{c}_1\mathbf{r}_1^{\mathsf T} + \cdots + \mathbf{c}_r\mathbf{r}_r^{\mathsf T}$; and any expression $A = \mathbf{u}_1\mathbf{v}_1^{\mathsf T} + \cdots + \mathbf{u}_s\mathbf{v}_s^{\mathsf T}$ has $s \ge r$.

**Proof.** The first statement is column-times-row multiplication of $CR_0$; each piece has rank 1 because $\mathbf{c}_i \neq \mathbf{0}$ (it is a pivot column) and $\mathbf{r}_i \neq \mathbf{0}$ (it holds a pivot). For the second, $A\mathbf{x} = \mathbf{u}_1(\mathbf{v}_1\cdot\mathbf{x}) + \cdots + \mathbf{u}_s(\mathbf{v}_s\cdot\mathbf{x})$, so $C(A)$ lies in the span of $\mathbf{u}_1, \ldots, \mathbf{u}_s$, a space of dimension at most $s$ (it is spanned by $s$ vectors, so Theorem 6.9(a) gives a basis of at most $s$ of them). Hence $r = \dim C(A) \le s$ (Theorem 6.10). ∎

> **Worked example 6.4: two layers**
>
> For the running example, $C$ has the pivot columns $(1, 3, 4)$ and $(2, 8, 10)$, and $R_0$ has the rows $(1, 2, 0, 2)$ and $(0, 0, 1, 1)$. So
>
> $A = \begin{bmatrix} 1\\ 3\\ 4\end{bmatrix}\begin{bmatrix} 1 & 2 & 0 & 2\end{bmatrix} + \begin{bmatrix} 2\\ 8\\ 10\end{bmatrix}\begin{bmatrix} 0 & 0 & 1 & 1\end{bmatrix} ,$
>
> and the two layers are
>
> $\begin{bmatrix} 1 & 2 & 0 & 2\\ 3 & 6 & 0 & 6\\ 4 & 8 & 0 & 8\end{bmatrix} \quad\text{and}\quad \begin{bmatrix} 0 & 0 & 2 & 2\\ 0 & 0 & 8 & 8\\ 0 & 0 & 10 & 10\end{bmatrix} .$
>
> Adding gives back $\begin{bmatrix} 1 & 2 & 2 & 4\\ 3 & 6 & 8 & 14\\ 4 & 8 & 10 & 18\end{bmatrix}$; for instance, the last entry is $8 + 10 = 18$. The first layer carries columns 1 and 2 entirely and the "2 times column 1" part of column 4; the second layer carries column 3 and the "1 times column 3" part of column 4. No single rank-one matrix can produce $A$, since its rank is 2.

<!-- visual:f6-3 -->

The rank-one matrices do not form a subspace: Lecture 11 observes that adding two of them most likely gives rank 2. For instance $\begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix} + \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix} = I$, of rank 2. What survives is an inequality.

> **Theorem 6.16 (rank of sums and products)**
>
> For matrices of compatible sizes,
>
> $\mathrm{rank}(A + B) \le \mathrm{rank}(A) + \mathrm{rank}(B) \qquad\text{and}\qquad \mathrm{rank}(AB) \le \min\big(\mathrm{rank}(A),\ \mathrm{rank}(B)\big) .$

**Proof.** Each column of $A + B$ is a column of $A$ plus a column of $B$, so $C(A + B)$ lies in $C(A) + C(B)$. Putting a basis of $C(A)$ together with a basis of $C(B)$ gives $\mathrm{rank}(A) + \mathrm{rank}(B)$ vectors that span $C(A) + C(B)$, so that space has dimension at most $\mathrm{rank}(A) + \mathrm{rank}(B)$ (Theorem 6.9(a)), and Theorem 6.10 gives the first inequality.

For the product, $AB\mathbf{x} = A(B\mathbf{x})$, so $C(AB) \subseteq C(A)$ and $\mathrm{rank}(AB) \le \mathrm{rank}(A)$. Then, using Theorem 6.13 twice and the transpose of a product, $\mathrm{rank}(AB) = \mathrm{rank}\big((AB)^{\mathsf T}\big) = \mathrm{rank}(B^{\mathsf T}A^{\mathsf T}) \le \mathrm{rank}(B^{\mathsf T}) = \mathrm{rank}(B)$. ∎

Both inequalities can be strict. $A = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$ and $B = -A$ have rank 1 each, while $A + B = 0$; $A$ and $\begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix}$ have rank 1 each, while their product is 0. In Lecture 11 Strang adds that a sum of two rank-4 matrices of size 5 by 17 has rank at most 8 by the inequality, and at most 5 because it has only five rows.

## 6.7 Dimensions of spaces of matrices and functions

### Spaces of matrices

Chapter 4 introduced the space $\mathbf{M}$ of all 3 by 3 matrices and three subspaces: the symmetric matrices $\mathbf{S}$, the upper triangular matrices $\mathbf{U}$, and their intersection, the diagonal matrices $\mathbf{D}$. Lecture 11 counts them.

A basis for $\mathbf{M}$ is formed by the nine matrices $E_{ij}$ with a single 1 in position $(i, j)$ and zeros elsewhere: every matrix is $\sum a_{ij}E_{ij}$ in exactly one way. So $\dim \mathbf{M} = 9$; as Strang says, $\mathbf{M}$ is practically $\mathbf{R}^9$ with the numbers arranged in a square.

- Upper triangular: the six $E_{ij}$ with $i \le j$ form a basis, so $\dim \mathbf{U} = 6$.
- Diagonal: $E_{11}, E_{22}, E_{33}$, so $\dim \mathbf{D} = 3$.
- Symmetric: only three of the nine $E_{ij}$ are symmetric, so the standard basis of $\mathbf{M}$ does not contain a basis of $\mathbf{S}$. A basis is $E_{11}, E_{22}, E_{33}, E_{12} + E_{21}, E_{13} + E_{31}, E_{23} + E_{32}$: a symmetric matrix is fixed by its three diagonal entries and its three entries above the diagonal. So $\dim \mathbf{S} = 6$.

Lecture 11 draws a moral from the symmetric case: a basis of a big space need not contain a basis of a subspace; usually we have to think the subspace over again.

Worked example 4.5 showed that $\mathbf{S} + \mathbf{U} = \mathbf{M}$. So the four dimensions are 6, 6, 3 and 9, and Lecture 11 notices that $6 + 6 = 3 + 9$. That is a theorem.

> **Theorem 6.17 (dimensions of sums and intersections)**
>
> If $S$ and $T$ are subspaces of a space spanned by finitely many vectors, then
>
> $\dim S + \dim T = \dim(S \cap T) + \dim(S + T) .$

**Proof.** By Theorem 6.10 (whose proof builds a finite basis) the subspaces $S$, $T$ and $S \cap T$ all have finite bases. Let $\mathbf{u}_1, \ldots, \mathbf{u}_k$ be a basis of $S \cap T$. By Theorem 6.9(b) it extends to a basis $\mathbf{u}_1, \ldots, \mathbf{u}_k, \mathbf{s}_1, \ldots, \mathbf{s}_p$ of $S$ and to a basis $\mathbf{u}_1, \ldots, \mathbf{u}_k, \mathbf{t}_1, \ldots, \mathbf{t}_q$ of $T$. We claim that all the $\mathbf{u}$'s, $\mathbf{s}$'s and $\mathbf{t}$'s together form a basis of $S + T$. They span it, since every vector of $S + T$ is a vector of $S$ plus a vector of $T$. For independence, suppose

$$
\sum a_i\mathbf{u}_i + \sum b_i\mathbf{s}_i + \sum c_i\mathbf{t}_i = \mathbf{0} .
$$

Then $\mathbf{w} = \sum c_i\mathbf{t}_i$ lies in $T$, and it equals $-\sum a_i\mathbf{u}_i - \sum b_i\mathbf{s}_i$, which lies in $S$. So $\mathbf{w}$ is in $S \cap T$, hence $\mathbf{w} = \sum d_i\mathbf{u}_i$ for some numbers $d_i$. Then $\sum c_i\mathbf{t}_i - \sum d_i\mathbf{u}_i = \mathbf{0}$ is a combination of the basis of $T$, so every $c_i$ (and $d_i$) is zero. What remains, $\sum a_i\mathbf{u}_i + \sum b_i\mathbf{s}_i = \mathbf{0}$, is a combination of the basis of $S$, so every $a_i$ and $b_i$ is zero. Therefore $\dim(S + T) = k + p + q = (k + p) + (k + q) - k = \dim S + \dim T - \dim(S \cap T)$. ∎

The formula explains the non-uniqueness we met in Chapter 4: splitting a vector of $S + T$ into an $S$-part and a $T$-part is unique exactly when $S \cap T = \{\mathbf{0}\}$, and then $\dim(S + T) = \dim S + \dim T$.

### Spaces of functions

Lecture 11 returns to the differential equation $y'' + y = 0$. Its solutions $y = c\cos x + d\sin x$ form a vector space, and $\cos x$, $\sin x$ are a basis: they span the solutions (we take from the theory of differential equations the fact that every solution has this form), and they are independent, because if $c\cos x + d\sin x = 0$ for every $x$, then $x = 0$ gives $c = 0$ and $x = \pi/2$ gives $d = 0$. So the solution space has dimension 2, the order of the equation. In Strang's words, solving such a differential equation means finding a basis for the solution space. Other bases exist, for example $\cos x + \sin x$ and $\cos x - \sin x$, or the complex exponentials $e^{ix}$ and $e^{-ix}$ of Chapter 14.

The polynomials of degree at most 2 have the basis $1, x, x^2$: if $a + bx + cx^2 = 0$ for every $x$, then $x = 0$ gives $a = 0$, and $x = \pm 1$ give $b + c = 0$ and $-b + c = 0$, so $b = c = 0$. So $\dim \mathbf{P}_2 = 3$.

### A last example from Lecture 11

The vectors in $\mathbf{R}^4$ whose components add to zero form the nullspace of the 1 by 4 matrix $A = \begin{bmatrix} 1 & 1 & 1 & 1\end{bmatrix}$. Its rank is 1, so this subspace has dimension $4 - 1 = 3$, and the special solutions $(-1, 1, 0, 0)$, $(-1, 0, 1, 0)$, $(-1, 0, 0, 1)$ are a basis. The other three subspaces complete the picture: the row space is the line of multiples of $(1, 1, 1, 1)$, dimension 1; the column space is all of $\mathbf{R}^1$, dimension 1; the left nullspace is $\{\mathbf{0}\}$ in $\mathbf{R}^1$, dimension $1 - 1 = 0$, with the empty basis. The counts are $1 + 3 = 4$ and $1 + 0 = 1$.

> **Worked example 6.5: a linear map on matrices**
>
> (Adapted from Problem Set 4.) Let $A = \begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}$ and send each 2 by 2 matrix $X$ to $AX$. This is linear: $A(cX + dY) = cAX + dAY$. Find the "nullspace" (all $X$ with $AX = 0$) and the "column space" (all matrices of the form $AX$), with their dimensions.
>
> The columns of $AX$ are $A$ times the columns of $X$. So $AX = 0$ exactly when both columns of $X$ lie in $N(A)$, the line of multiples of $(-2, 1)$:
>
> $X = \begin{bmatrix} -2a & -2b\\ a & b\end{bmatrix} = a\begin{bmatrix} -2 & 0\\ 1 & 0\end{bmatrix} + b\begin{bmatrix} 0 & -2\\ 0 & 1\end{bmatrix} .$
>
> These two matrices are independent (look at the bottom row), so the nullspace has dimension 2. The matrices $AX$ are exactly those whose two columns lie in $C(A)$, the line of multiples of $(1, 2)$ (each column $A\mathbf{x}$ is such a multiple, and every multiple is reached): $c\begin{bmatrix} 1 & 0\\ 2 & 0\end{bmatrix} + d\begin{bmatrix} 0 & 1\\ 0 & 2\end{bmatrix}$, dimension 2.
>
> The dimensions add to $2 + 2 = 4 = \dim(\text{all 2 by 2 matrices})$, the dimension of the inputs. That is the counting law $(n - r) + r = n$, now for a map on matrices instead of a matrix acting on vectors. Problem Set 4 asks the same question for a 3 by 3 matrix of rank 2, where the answer is $3 + 6 = 9$.

> **Limitation: spaces with no finite basis**
>
> Everything in this chapter concerns spaces spanned by finitely many vectors. The space $\mathbf{F}$ of all functions, or even the space of all polynomials, is not of that kind: the polynomials $1, x, x^2, \ldots, x^k$ are independent for every $k$ (a combination $a_0 + a_1x + \cdots + a_kx^k$ that is $0$ for every $x$ has more than $k$ roots, and a nonzero polynomial of degree at most $k$ has at most $k$, so all $a_i = 0$), so Theorem 6.6 shows that no finite list can span all polynomials. Such spaces are called infinite-dimensional. Their study (Fourier series in Chapter 12 give a first taste) needs limits and convergence in addition to linear algebra, and is beyond this course.

## 6.8 Exercises

1. **(Concept)** Independent or dependent? Give a reason, and for each dependent list a combination that gives zero. (a) $(1, 2)$ and $(-3, -6)$. (b) $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 0)$. (c) $(1, 2, 3)$, $(4, 5, 6)$, $(7, 8, 9)$. (d) $(1, 1, 0, 0)$, $(0, 1, 1, 0)$, $(0, 0, 1, 1)$, $(1, 0, 0, 1)$. (e) Any list that contains the zero vector. (f) Any four vectors in $\mathbf{R}^3$. (g) $(1, 1, 1)$ and $(1, 2, 4)$.
2. **(Computation)** (Adapted from Problem Set 4.) In $\mathbf{R}^4$ consider the six vectors $\mathbf{e}_i - \mathbf{e}_j$ with $1 \le i < j \le 4$. (a) Find the largest number of independent vectors among them, and a basis for the space they span. (b) Show that this space is the subspace $S$ of vectors whose components add to zero. (c) Interpret: the six vectors are the six edges of the complete network on four nodes, and a dependency is a loop.
3. **(Computation)** (Adapted from Problem Set 4.) Find a basis for the plane $2x - y + 4z = 0$ in $\mathbf{R}^3$. Then find a basis for its intersection with the $xy$-plane, and a basis for all vectors perpendicular to the plane.
4. **(Proof)** (a) Show that a sublist of an independent list is independent. (b) Show that if $\mathbf{v}_1, \ldots, \mathbf{v}_n$ are independent and $\mathbf{w}$ is not in their span, then $\mathbf{v}_1, \ldots, \mathbf{v}_n, \mathbf{w}$ are independent. (c) Show that if the $m$ by $n$ matrix $A$ has independent columns and $B$ is an invertible $m$ by $m$ matrix, then $BA$ has independent columns.
5. **(Computation)** Show that $(1, 1, 0)$, $(0, 1, 1)$, $(1, 0, 1)$ form a basis of $\mathbf{R}^3$, and find the coordinates of $(2, 3, 5)$ and of $(1, 0, 0)$ in this basis.
6. **(Concept)** (Adapted from Lecture 13 and Exam 1.) True or false? Give a reason or a counterexample. (a) Three nonzero vectors in $\mathbf{R}^7$ span a subspace of dimension 1, 2 or 3. (b) If five vectors span $\mathbf{R}^4$, then some four of them form a basis. (c) Three independent vectors in $\mathbf{R}^4$ can always be completed to a basis by adding one vector. (d) Some 3 by 3 matrix has $C(A) = N(A)$. (e) A 3 by 5 matrix of rank 3 has $C(A) = \mathbf{R}^3$ and a nullspace of dimension 2. (f) If the columns of $A$ are independent, so are its rows.
7. **(Computation)** Find bases and dimensions of the four subspaces of $A = \begin{bmatrix} 1 & 3 & 0 & 2 & -1\\ 0 & 0 & 1 & 4 & -3\\ 1 & 3 & 1 & 6 & -4\end{bmatrix}$, and check both dimension counts.
8. **(Computation)** Let $A$ be the 4 by 3 matrix of Worked example 5.3, with rows $(1, 1, 2)$, $(2, 3, 5)$, $(1, 2, 3)$, $(3, 5, 8)$. Reduce $\begin{bmatrix} A & I\end{bmatrix}$ to find $E$ with $EA = R$, read off a basis of $N(A^{\mathsf T})$, and compare it with the two combinations of rows found in Worked example 5.3. Give the dimensions of all four subspaces.
9. **(Proof)** Let $U$ be any echelon form of $A$ (not necessarily reduced). Prove that the nonzero rows of $U$ form a basis of the row space of $A$. Then give a 3 by 2 matrix of rank 2 whose first two rows are not a basis of its row space.
10. **(Concept)** Use Theorem 6.17. (a) Why do two planes through the origin in $\mathbf{R}^3$ always share at least a line? (b) Give two planes through the origin in $\mathbf{R}^4$ that share only the zero vector. (c) If $\dim S = 3$ and $\dim T = 4$ inside $\mathbf{R}^6$, what can $\dim(S \cap T)$ be? (d) In the space of 3 by 3 matrices, the symmetric matrices have dimension 6 and the skew-symmetric matrices ($K^{\mathsf T} = -K$) have dimension 3. Show that every 3 by 3 matrix is a symmetric matrix plus a skew-symmetric matrix in exactly one way.
11. **(Computation)** (Adapted from Problem Set 4.) There are six 3 by 3 permutation matrices: $I$, the three exchanges $P_{12}, P_{13}, P_{23}$, and the two cyclic ones $C = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0\end{bmatrix}$ and $C^2$. (a) Write $I$ as a combination of the other five. (b) Show that those five are independent. (c) They form a basis of the space of 3 by 3 matrices whose row sums and column sums are all equal. Check that $M = \begin{bmatrix} 2 & 0 & 1\\ 0 & 2 & 1\\ 1 & 1 & 1\end{bmatrix}$ lies in this space and find its coordinates.
12. **(Computation)** (Adapted from Problem Set 4.) Let $S = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0\end{bmatrix}$ be the shift matrix. Find all 3 by 3 matrices $A$ with $AS = SA$. Show that they form a subspace, find its dimension, and show that $I, S, S^2$ is a basis.
13. **(Application)** (Adapted from Problem Set 4.) Find the rank of the 6 by 6 checkerboard matrix $B$ with $b_{ij} = 1$ when $i + j$ is even and $b_{ij} = 0$ when $i + j$ is odd, and of the matrix $C$ with $c_{ij} = (-1)^{i+j}$. Give a basis for $C(B)$ and the dimensions of the four subspaces of $B$.
14. **(Concept)** (Adapted from Problem Set 4.) Let $A$ be $m$ by $n$ of rank $r$, and suppose some right-hand sides $\mathbf{b}$ make $A\mathbf{x} = \mathbf{b}$ unsolvable. (a) Which inequalities between $m$, $n$ and $r$ must hold? (b) Why does $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ have a nonzero solution? (c) For which $\mathbf{d}$ is $A^{\mathsf T}\mathbf{y} = \mathbf{d}$ solvable, and when is its solution unique?
15. **(Proof)** (Adapted from Problem Set 3.) (a) Show that no matrix has a column space containing $(1, 1, 0)$ and $(0, 1, 1)$ and a nullspace containing $(1, 0, 1)$ and $(0, 0, 1)$. (b) Find a matrix whose column space contains $(1, 1, 0)$ and whose nullspace contains $(1, 0, 1)$.
16. **(Proof)** (Adapted from Problem Set 3 and Lecture 11.) (a) Let $A$ and $B$ be $n$ by $n$ with $AB = I$. Use Theorem 6.16 to show that $\mathrm{rank}(A) = n$. (b) Find 2 by 2 matrices with $\mathrm{rank}(A + B) = \mathrm{rank}(A) + \mathrm{rank}(B) = 2$. (c) Show that the 2 by 2 matrices of rank at most 1 are closed under multiplication by numbers but not under addition. (d) Find the rank of $\mathbf{u}\mathbf{v}^{\mathsf T} + \mathbf{w}\mathbf{z}^{\mathsf T}$ for $\mathbf{u} = (1, 1, 1, 1)$, $\mathbf{v} = (1, 2, 3, 4)$, $\mathbf{w} = (1, -1, 1, -1)$, $\mathbf{z} = (1, 0, 0, 0)$.
17. **(Application)** (Adapted from Exam 2.) (a) Let $\mathbf{a} = (1, 2, 2)$ and $P = \mathbf{a}\mathbf{a}^{\mathsf T}$. Find the rank of $P$ and bases for its four subspaces, and describe them geometrically. (b) Explain why every symmetric matrix has $C(A) = C(A^{\mathsf T})$ and $N(A) = N(A^{\mathsf T})$. (c) Let $J$ be the 4 by 4 matrix of all ones. Find its rank and a basis of its nullspace; what is $\dim N(J)$ for the $n$ by $n$ matrix of ones?

### Solutions

> **Solution 6.1**
>
> (a) Dependent: $3(1, 2) + (-3, -6) = (0, 0)$.
>
> (b) Independent. With these vectors as columns, elimination on $\begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 1\\ 1 & 1 & 0\end{bmatrix}$ subtracts row 1 from row 3, giving $(0, 1, -1)$, then row 2 from row 3, giving $(0, 0, -2)$. Three pivots $1, 1, -2$, so $N = \{\mathbf{0}\}$ (Theorem 6.1).
>
> (c) Dependent: $(1, 2, 3) - 2(4, 5, 6) + (7, 8, 9) = (1 - 8 + 7,\ 2 - 10 + 8,\ 3 - 12 + 9) = (0, 0, 0)$.
>
> (d) Dependent: $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 - \mathbf{v}_4 = (1 - 0 + 0 - 1,\ 1 - 1 + 0 - 0,\ 0 - 1 + 1 - 0,\ 0 - 0 + 1 - 1) = \mathbf{0}$. (The rank is 3.)
>
> (e) Dependent: coefficient 1 on the zero vector and 0 on the others.
>
> (f) Dependent, by Theorem 6.2 ($n = 4 > m = 3$).
>
> (g) Independent: if $c(1, 1, 1) + d(1, 2, 4) = \mathbf{0}$, the first two components give $c + d = 0$ and $c + 2d = 0$, so $d = 0$ and $c = 0$.

> **Solution 6.2**
>
> (a) Write $\mathbf{d}_{ij} = \mathbf{e}_i - \mathbf{e}_j$. Then $\mathbf{d}_{23} = \mathbf{d}_{13} - \mathbf{d}_{12}$, $\mathbf{d}_{24} = \mathbf{d}_{14} - \mathbf{d}_{12}$ and $\mathbf{d}_{34} = \mathbf{d}_{14} - \mathbf{d}_{13}$, so the three vectors $\mathbf{d}_{12}, \mathbf{d}_{13}, \mathbf{d}_{14}$ span the same space as all six. They are independent: in $a\mathbf{d}_{12} + b\mathbf{d}_{13} + c\mathbf{d}_{14} = (a + b + c,\ -a,\ -b,\ -c)$ the last three components force $a = b = c = 0$. So the largest number is 3 and $\mathbf{d}_{12}, \mathbf{d}_{13}, \mathbf{d}_{14}$ is a basis.
>
> (b) Each $\mathbf{d}_{ij}$ has components adding to $1 - 1 = 0$, so their span lies in $S$. Both spaces have dimension 3 ($S$ is the nullspace of $\begin{bmatrix} 1 & 1 & 1 & 1\end{bmatrix}$, of dimension $4 - 1$). By Theorem 6.10 they are equal.
>
> (c) Think of $\mathbf{d}_{ij}$ as a wire from node $i$ to node $j$ (the $+1$ sits at the node it leaves). A dependency such as $\mathbf{d}_{12} + \mathbf{d}_{23} - \mathbf{d}_{13} = \mathbf{0}$ is the loop $1 \to 2 \to 3 \to 1$ walked around the network: the contributions cancel at every node. Chapter 7 develops this picture.

> **Solution 6.3**
>
> The plane is the nullspace of $\begin{bmatrix} 2 & -1 & 4\end{bmatrix}$. With $y$ and $z$ free, $x = \tfrac12y - 2z$, and the special solutions are $(\tfrac12, 1, 0)$ and $(-2, 0, 1)$; multiplying the first by 2, a basis is $(1, 2, 0)$ and $(-2, 0, 1)$. Check: $2 - 2 + 0 = 0$ and $-4 - 0 + 4 = 0$.
>
> The intersection with the $xy$-plane ($z = 0$) is the line $2x - y = 0$ in that plane, with basis $(1, 2, 0)$, the first basis vector.
>
> A vector perpendicular to the plane is perpendicular to both basis vectors; $(2, -1, 4)$ is, since $(2, -1, 4)\cdot(1, 2, 0) = 0$ and $(2, -1, 4)\cdot(-2, 0, 1) = 0$. The perpendicular vectors form a line (Chapter 8 proves that the perpendicular directions to a plane in $\mathbf{R}^3$ form a one-dimensional space), with basis $(2, -1, 4)$: the coefficients of the equation.

> **Solution 6.4**
>
> (a) A combination of the sublist that gives zero is a combination of the full list (with zero coefficients on the omitted vectors) that gives zero, so all its coefficients are zero.
>
> (b) Suppose $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n + c\mathbf{w} = \mathbf{0}$. If $c \neq 0$, then $\mathbf{w} = -(c_1/c)\mathbf{v}_1 - \cdots - (c_n/c)\mathbf{v}_n$ would be in the span. So $c = 0$, and then all $c_i = 0$ by the independence of the $\mathbf{v}$'s. ∎
>
> (c) If $(BA)\mathbf{c} = \mathbf{0}$, then $A\mathbf{c} = B^{-1}\mathbf{0} = \mathbf{0}$, so $\mathbf{c} = \mathbf{0}$ because the columns of $A$ are independent. ∎

> **Solution 6.5**
>
> With the vectors as columns, $\begin{bmatrix} 1 & 0 & 1\\ 1 & 1 & 0\\ 0 & 1 & 1\end{bmatrix}$ reduces by subtracting row 1 from row 2, giving $(0, 1, -1)$, and then row 2 from row 3, giving $(0, 0, 2)$: three pivots, so the matrix is invertible and the columns are a basis (Theorem 6.5).
>
> For $(2, 3, 5)$: $c_1 + c_3 = 2$, $c_1 + c_2 = 3$, $c_2 + c_3 = 5$. Adding all three, $c_1 + c_2 + c_3 = 5$; hence $c_2 = 5 - 2 = 3$, $c_3 = 5 - 3 = 2$, $c_1 = 5 - 5 = 0$. Coordinates $(0, 3, 2)$; check $3(0, 1, 1) + 2(1, 0, 1) = (2, 3, 5)$.
>
> For $(1, 0, 0)$: $c_1 + c_3 = 1$, $c_1 + c_2 = 0$, $c_2 + c_3 = 0$ give $c_1 + c_2 + c_3 = \tfrac12$, so $c_2 = -\tfrac12$, $c_3 = \tfrac12$, $c_1 = \tfrac12$. Coordinates $(\tfrac12, -\tfrac12, \tfrac12)$; check $\tfrac12(1, 1, 0) - \tfrac12(0, 1, 1) + \tfrac12(1, 0, 1) = (1, 0, 0)$.

> **Solution 6.6**
>
> (a) True. By Theorem 6.9(a) the span has a basis chosen from the three vectors, so its dimension is at most 3, and it is at least 1 because a nonzero vector lies in it.
>
> (b) True: a spanning set contains a basis (Theorem 6.9(a)), and every basis of $\mathbf{R}^4$ has four vectors.
>
> (c) True: by Theorem 6.9(b) they extend to a basis, which has four vectors, so exactly one is added.
>
> (d) False: $\dim C(A) = r$ and $\dim N(A) = 3 - r$, and $r = 3 - r$ has no whole-number solution.
>
> (e) True: $\dim C(A) = 3$ inside $\mathbf{R}^3$, so $C(A) = \mathbf{R}^3$ by Theorem 6.10, and $\dim N(A) = 5 - 3 = 2$.
>
> (f) False: the 2 by 1 matrix with column $(1, 1)$ has an independent column, but its two rows $(1)$ and $(1)$ are dependent. (The *numbers* of independent rows and columns are equal, Theorem 6.13, but that does not make all rows independent.)

> **Solution 6.7**
>
> Subtract row 1 from row 3: $(0, 0, 1, 4, -3)$, which equals row 2; subtract row 2 to get a zero row. The entry above the second pivot is already 0, so $R = \begin{bmatrix} 1 & 3 & 0 & 2 & -1\\ 0 & 0 & 1 & 4 & -3\\ 0 & 0 & 0 & 0 & 0\end{bmatrix}$, pivot columns 1 and 3, $r = 2$.
>
> Column space (in $\mathbf{R}^3$, dimension 2): $(1, 0, 1)$ and $(0, 1, 1)$.
>
> Row space (in $\mathbf{R}^5$, dimension 2): $(1, 3, 0, 2, -1)$ and $(0, 0, 1, 4, -3)$.
>
> Nullspace (in $\mathbf{R}^5$, dimension $5 - 2 = 3$): from $x_1 = -3x_2 - 2x_4 + x_5$ and $x_3 = -4x_4 + 3x_5$, the special solutions are $(-3, 1, 0, 0, 0)$, $(-2, 0, -4, 1, 0)$, $(1, 0, 3, 0, 1)$.
>
> Left nullspace (in $\mathbf{R}^3$, dimension $3 - 2 = 1$): row 3 = row 1 + row 2, so $(-1, -1, 1)$.
>
> Counts: $2 + 3 = 5 = n$ and $2 + 1 = 3 = m$. A spot check: $A(1, 0, 3, 0, 1) = (1 + 0 + 0 + 0 - 1,\ 0 + 0 + 3 + 0 - 3,\ 1 + 0 + 3 + 0 - 4) = (0, 0, 0)$.

> **Solution 6.8**
>
> Reducing $\begin{bmatrix} A & I\end{bmatrix}$ completely gives
>
> $\begin{bmatrix} 1 & 0 & 1 & 0 & 0 & -5 & 2\\ 0 & 1 & 1 & 0 & 0 & 3 & -1\\ 0 & 0 & 0 & 1 & 0 & 2 & -1\\ 0 & 0 & 0 & 0 & 1 & 1 & -1\end{bmatrix} ,$
>
> so that
>
> $R = \begin{bmatrix} 1 & 0 & 1\\ 0 & 1 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix} \quad\text{and}\quad E = \begin{bmatrix} 0 & 0 & -5 & 2\\ 0 & 0 & 3 & -1\\ 1 & 0 & 2 & -1\\ 0 & 1 & 1 & -1\end{bmatrix} .$
>
> Check row 1 of $EA$: $-5(1, 2, 3) + 2(3, 5, 8) = (1, 0, 1)$. The last two rows of $E$ are a basis of $N(A^{\mathsf T})$: $(1, 0, 2, -1)$ and $(0, 1, 1, -1)$. Check: (row 1) $+ 2$ (row 3) $-$ (row 4) $= (1 + 2 - 3,\ 1 + 4 - 5,\ 2 + 6 - 8) = \mathbf{0}$, and (row 2) $+$ (row 3) $-$ (row 4) $= (2 + 1 - 3,\ 3 + 2 - 5,\ 5 + 3 - 8) = \mathbf{0}$.
>
> Worked example 5.3 found $(1, -1, 1, 0)$ and $(1, -2, 0, 1)$. They span the same plane: $(1, -1, 1, 0) = (1, 0, 2, -1) - (0, 1, 1, -1)$ and $(1, -2, 0, 1) = (1, 0, 2, -1) - 2(0, 1, 1, -1)$. Different bases, one space, as Theorem 6.7 allows.
>
> Dimensions: $r = 2$; $C(A)$ in $\mathbf{R}^4$ has dimension 2, the row space in $\mathbf{R}^3$ has dimension 2, $N(A)$ in $\mathbf{R}^3$ has dimension $3 - 2 = 1$ (basis $(-1, -1, 1)$), and $N(A^{\mathsf T})$ in $\mathbf{R}^4$ has dimension $4 - 2 = 2$.

> **Solution 6.9**
>
> The nonzero rows of $U$ span the row space of $A$, by Theorem 6.11 (the zero rows add nothing). For independence, let the pivots of rows $1, \ldots, r$ lie in columns $c_1 < \cdots < c_r$, and suppose $y_1(\text{row } 1) + \cdots + y_r(\text{row } r) = \mathbf{0}$. In column $c_1$ only row 1 is nonzero (every other row starts further right), so $y_1 = 0$. In column $c_2$ only rows 1 and 2 can be nonzero, and $y_1 = 0$, so $y_2 = 0$. Continuing column by column, every $y_i = 0$. ∎
>
> Example: $\begin{bmatrix} 1 & 1\\ 2 & 2\\ 0 & 1\end{bmatrix}$ has rank 2 (rows 1 and 3 are independent), but its first two rows are dependent and span only a line.

> **Solution 6.10**
>
> (a) $\dim(S \cap T) = 2 + 2 - \dim(S + T) \ge 4 - 3 = 1$, because $S + T$ lies in $\mathbf{R}^3$.
>
> (b) The plane of $\mathbf{e}_1, \mathbf{e}_2$ and the plane of $\mathbf{e}_3, \mathbf{e}_4$: a common vector $(a, b, 0, 0) = (0, 0, c, d)$ must be zero. Here $\dim(S + T) = 4$ and $\dim(S \cap T) = 2 + 2 - 4 = 0$.
>
> (c) $\dim(S \cap T) = 7 - \dim(S + T)$, and $4 \le \dim(S + T) \le 6$ (the sum contains $T$ and lies in $\mathbf{R}^6$). So $\dim(S \cap T)$ is 1, 2 or 3, and all three occur.
>
> (d) A matrix both symmetric and skew-symmetric has $K = K^{\mathsf T} = -K$, so $K = 0$: the intersection is $\{0\}$. Then $\dim(\text{sum}) = 6 + 3 - 0 = 9$, so the sum is all of $\mathbf{M}$ (Theorem 6.10), and since the intersection is $\{0\}$ the split is unique (as at the end of the discussion of Theorem 6.17). Explicitly, $A = \tfrac12(A + A^{\mathsf T}) + \tfrac12(A - A^{\mathsf T})$.

> **Solution 6.11**
>
> (a) The three exchanges add up to the all-ones matrix, and $C + C^2$ has zeros on the diagonal and ones elsewhere. So $I = P_{12} + P_{13} + P_{23} - C - C^2$.
>
> (b) Suppose $a P_{12} + b P_{13} + c P_{23} + d C + e C^2 = 0$. The (1, 1) entry is nonzero only in $P_{23}$, so $c = 0$; likewise (2, 2) gives $b = 0$ and (3, 3) gives $a = 0$. Then the (1, 2) entry is $a + d = d$, so $d = 0$, and the (1, 3) entry is $b + e = e$, so $e = 0$.
>
> (c) The space has dimension 5: if all row and column sums equal $s$, the top-left 2 by 2 block and $s$ (five numbers) can be chosen freely and the rest is forced ($a_{13} = s - a_{11} - a_{12}$, $a_{23} = s - a_{21} - a_{22}$, $a_{31} = s - a_{11} - a_{21}$, $a_{32} = s - a_{12} - a_{22}$, $a_{33} = s - a_{31} - a_{32}$, and column 3 then also sums to $s$). Each permutation matrix lies in it (all sums are 1), so five independent matrices in a 5-dimensional space form a basis (Theorem 6.8(a)).
>
> Every row sum and every column sum of $M$ is 3. Matching entries: (1, 1) gives $c = 2$; (2, 2) gives $b = 2$; (3, 3) gives $a = 1$; (1, 2) gives $a + d = 0$, so $d = -1$; (1, 3) gives $b + e = 1$, so $e = -1$. So $M = P_{12} + 2P_{13} + 2P_{23} - C - C^2$; the remaining four entries check, for example (2, 1): $a + e = 1 - 1 = 0$, and (3, 2): $c + e = 2 - 1 = 1$.

> **Solution 6.12**
>
> Write $A = \begin{bmatrix} a & b & c\\ d & e & f\\ g & h & i\end{bmatrix}$. Multiplying by $S$ on the right shifts the columns right; on the left it shifts the rows up:
>
> $AS = \begin{bmatrix} 0 & a & b\\ 0 & d & e\\ 0 & g & h\end{bmatrix}, \qquad SA = \begin{bmatrix} d & e & f\\ g & h & i\\ 0 & 0 & 0\end{bmatrix} .$
>
> Equality gives $d = g = h = 0$, $e = a$, $f = b$, $i = e = a$. So $A = \begin{bmatrix} a & b & c\\ 0 & a & b\\ 0 & 0 & a\end{bmatrix} = aI + bS + cS^2$, with $S^2 = \begin{bmatrix} 0 & 0 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$. These matrices are the nullspace of the linear map $A \mapsto AS - SA$, so they form a subspace; $I, S, S^2$ span it and are independent (they have their 1s in different positions), so its dimension is 3.

> **Solution 6.13**
>
> The rows of $B$ alternate between $(1, 0, 1, 0, 1, 0)$ and $(0, 1, 0, 1, 0, 1)$. These two are independent and every row is one of them, so $\mathrm{rank}(B) = 2$. Every row of $C$ is $\pm(1, -1, 1, -1, 1, -1)$, so $\mathrm{rank}(C) = 1$.
>
> A basis for $C(B)$ is columns 1 and 2 of $B$, $(1, 0, 1, 0, 1, 0)$ and $(0, 1, 0, 1, 0, 1)$. Dimensions for $B$ ($m = n = 6$, $r = 2$): column space 2, row space 2, nullspace $6 - 2 = 4$, left nullspace $6 - 2 = 4$. Since $B$ is symmetric, its nullspace and left nullspace are the same space, with basis $(-1, 0, 1, 0, 0, 0)$, $(0, -1, 0, 1, 0, 0)$, $(-1, 0, 0, 0, 1, 0)$, $(0, -1, 0, 0, 0, 1)$.

> **Solution 6.14**
>
> (a) Always $r \le m$ and $r \le n$. Unsolvable right sides mean $C(A) \neq \mathbf{R}^m$, so $r = \dim C(A) < m$ (Theorem 6.10).
>
> (b) $\dim N(A^{\mathsf T}) = m - r > 0$, so the left nullspace contains nonzero vectors.
>
> (c) $A^{\mathsf T}\mathbf{y} = \mathbf{d}$ is solvable exactly when $\mathbf{d}$ is in the column space of $A^{\mathsf T}$, the row space of $A$. Two solutions differ by a vector of $N(A^{\mathsf T})$, so the solution is unique exactly when the left nullspace is $\{\mathbf{0}\}$, that is, when $r = m$; under the assumption of this exercise ($r < m$) it is never unique.

> **Solution 6.15**
>
> (a) Such a matrix multiplies vectors of $\mathbf{R}^3$ (the nullspace vectors have three components) and produces vectors of $\mathbf{R}^3$ (so do the column-space vectors), so it is 3 by 3. Its nullspace contains two independent vectors, so $3 - r \ge 2$ and $r \le 1$. Its column space contains two independent vectors, so $r \ge 2$. Both cannot hold.
>
> (b) A rank-one matrix $\mathbf{u}\mathbf{v}^{\mathsf T}$ with $\mathbf{u} = (1, 1, 0)$ and $\mathbf{v}$ perpendicular to $(1, 0, 1)$, say $\mathbf{v} = (1, 0, -1)$: $A = \begin{bmatrix} 1 & 0 & -1\\ 1 & 0 & -1\\ 0 & 0 & 0\end{bmatrix}$. Then $C(A)$ is the line through $(1, 1, 0)$, and $A(1, 0, 1) = (1 - 1,\ 1 - 1,\ 0) = \mathbf{0}$ (Theorem 6.14).

> **Solution 6.16**
>
> (a) $n = \mathrm{rank}(I) = \mathrm{rank}(AB) \le \mathrm{rank}(A) \le n$, so $\mathrm{rank}(A) = n$, and $A$ is invertible.
>
> (b) $A = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix}$: ranks 1 and 1, and $A + B = I$ has rank 2.
>
> (c) If $A$ has rank at most 1, so does $cA$ (its columns are multiples of those of $A$). But the two matrices in (b) have rank 1 and their sum has rank 2, so the set is not closed under addition and is not a subspace.
>
> (d) The rank is at most 2 by Theorem 6.16. The matrix is $\begin{bmatrix} 2 & 2 & 3 & 4\\ 0 & 2 & 3 & 4\\ 2 & 2 & 3 & 4\\ 0 & 2 & 3 & 4\end{bmatrix}$: rows 1 and 2 are independent (subtracting gives $(2, 0, 0, 0)$) and rows 3, 4 repeat them. So the rank is exactly 2.

> **Solution 6.17**
>
> (a) $P = \begin{bmatrix} 1 & 2 & 2\\ 2 & 4 & 4\\ 2 & 4 & 4\end{bmatrix}$ has rank 1 (every row is a multiple of $(1, 2, 2)$). By Theorem 6.14 with $\mathbf{u} = \mathbf{v} = \mathbf{a}$: the column space and the row space are the line through $(1, 2, 2)$, and the nullspace and the left nullspace are the plane $x + 2y + 2z = 0$ perpendicular to it, with basis $(-2, 1, 0)$ and $(-2, 0, 1)$. Dimensions $1, 1, 2, 2$. (Chapter 8 shows that $P/9$ projects every vector onto the line through $\mathbf{a}$: for $\mathbf{b} = (1, 1, 1)$, $P\mathbf{b}/9 = \tfrac59(1, 2, 2)$.)
>
> (b) If $A = A^{\mathsf T}$, the column space of $A$ is the column space of $A^{\mathsf T}$, and the nullspace of $A$ is the nullspace of $A^{\mathsf T}$: they are the same matrices.
>
> (c) $J$ has rank 1, and its nullspace is the subspace of vectors whose components add to zero: basis $(-1, 1, 0, 0)$, $(-1, 0, 1, 0)$, $(-1, 0, 0, 1)$. For the $n$ by $n$ matrix of ones the nullspace has dimension $n - 1$, a fact Exam 2 uses when it studies the matrix "ones minus the identity".

## 6.9 Summary

Vectors are independent when only the zero combination gives zero; columns of a matrix are independent exactly when the nullspace is $\{\mathbf{0}\}$, that is, when every column has a pivot. More than $m$ vectors in $\mathbf{R}^m$ are always dependent. Vectors span a space when their combinations fill it. A basis does both, and gives every vector unique coordinates. All bases of a space have the same number of vectors, the dimension. In a space of dimension $d$, any $d$ independent vectors and any $d$ spanning vectors are bases, every spanning set can be trimmed to a basis, every independent set can be extended to one, and a subspace of the same dimension is the whole space.

Every $m$ by $n$ matrix of rank $r$ has four fundamental subspaces: the row space and the nullspace in $\mathbf{R}^n$, of dimensions $r$ and $n - r$; the column space and the left nullspace in $\mathbf{R}^m$, of dimensions $r$ and $m - r$. Elimination $EA = R$ produces bases for all four. In particular the row rank equals the column rank. Rank-one matrices are column times row, every rank-$r$ matrix is a sum of $r$ of them, and ranks of sums and products obey simple inequalities. The same counting works in spaces of matrices and functions.

- Independent: $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{0}$ only for all $c_i = 0$; for columns, $N(A) = \{\mathbf{0}\}$, $r = n$.
- Basis = independent + spanning; coordinates are unique; $n$ vectors in $\mathbf{R}^n$ are a basis exactly when the matrix is invertible.
- Dimension = number of vectors in every basis; $\dim\{\mathbf{0}\} = 0$.
- $\dim C(A) = \dim C(A^{\mathsf T}) = r$, $\dim N(A) = n - r$, $\dim N(A^{\mathsf T}) = m - r$.
- Bases: pivot columns of $A$; nonzero rows of $R$; special solutions; last $m - r$ rows of $E$.
- Rank one: $A = \mathbf{u}\mathbf{v}^{\mathsf T}$; rank $r$: $A = CR_0 = \sum_{i=1}^{r}\mathbf{c}_i\mathbf{r}_i^{\mathsf T}$.
- $\mathrm{rank}(A + B) \le \mathrm{rank}(A) + \mathrm{rank}(B)$; $\mathrm{rank}(AB) \le \min(\mathrm{rank}(A), \mathrm{rank}(B))$; $\dim S + \dim T = \dim(S \cap T) + \dim(S + T)$.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 9 (video transcript): the opening fact that more unknowns than equations give a nonzero solution; the definition of independence and the examples $\mathbf{v}, 2\mathbf{v}$, a list containing $\mathbf{0}$, and three vectors in the plane; independence of columns as $N(A) = \{\mathbf{0}\}$ and rank $n$; span; basis as independent and spanning; the standard basis and the vectors $(1, 1, 2)$, $(2, 2, 5)$; $n$ vectors in $\mathbf{R}^n$ and invertibility; the "great fact" that all bases have the same size; dimension; rank as the dimension of the column space; $\dim N(A) = n - r$.
- 18.06 Lecture 10 (video transcript): the correction about $(3, 3, 8)$ and the rows of the matrix; the four fundamental subspaces, where they live and their dimensions; the row space basis from $R$ and why row operations keep the row space; the left nullspace from $\begin{bmatrix} A & I\end{bmatrix} \to \begin{bmatrix} R & E\end{bmatrix}$; the dimension counts in $\mathbf{R}^n$ and $\mathbf{R}^m$.
- 18.06 Lecture 11 (video transcript): bases and dimensions of the 3 by 3 matrices and of the symmetric, upper triangular and diagonal subspaces, their sum, and $6 + 6 = 3 + 9$; the solution space of $y'' + y = 0$; rank-one matrices as column times row and as building blocks; $\mathrm{rank}(A + B) \le \mathrm{rank}(A) + \mathrm{rank}(B)$; rank-one matrices do not form a subspace; the subspace of $\mathbf{R}^4$ with components adding to zero and the four subspaces of $\begin{bmatrix} 1 & 1 & 1 & 1\end{bmatrix}$, including the zero-dimensional space with the empty basis.
- 18.06 Lecture 13 (review): the possible dimensions of the span of three nonzero vectors (Section 6.4 and Exercise 6).
- 18.06 Problem Set 4 solutions: Section 3.5 problems 2 (Exercise 2), 20 (Exercise 3), 37 (Exercise 12), 41 (Exercise 11) and 44 (inputs, outputs and nullspace; Worked example 6.5); Section 3.6 problems 11 and 24 (Exercise 14), 28 (Exercise 13), 30 (the four subspaces of a 2 by 2 rank-one matrix; Section 6.5 and the explorer) and 31 (a map on matrices; Worked example 6.5).
- 18.06 Problem Set 3 solutions: Section 3.2 problem 24 (an impossible column space and nullspace; Exercise 15) and Section 3.3 problem 19 ($AB = I$ forces full rank; Exercise 16).
- 18.06 Exam 1 (Quiz 1) solutions, problems 2(b) and 3(b) (column spaces described by pivot columns; dimensions for a 3 by 5 matrix of rank 3): Exercise 6(e).
- 18.06 Exam 2 (Quiz 2) solutions, problems 1(b) (bases for the column space and nullspace of a rank-one projection) and 3 (the nullspace of the all-ones matrix has dimension $n - 1$): adapted in Exercise 17.
- ZoomNotes for Linear Algebra (Gilbert Strang), Sections 1.8 (rank-one matrices and sums of $r$ of them), 3.2 (basis and dimension, with the argument $W = VA$ that bases have equal size), 3.3 (row space basis from $R$ and $A = CR$) and 3.5 (the four fundamental subspaces, the big picture and the counting theorem).
- Author-created material, not from the course: the four-lamp example and its limits, the running examples and all other numbers except those marked as adapted, the proofs of Theorems 6.3, 6.6 (following ZoomNotes), 6.8 to 6.12 and 6.14 to 6.17, the basis explorer, the four-subspaces explorer, and the boxes on dimension in data and on infinite-dimensional spaces.
