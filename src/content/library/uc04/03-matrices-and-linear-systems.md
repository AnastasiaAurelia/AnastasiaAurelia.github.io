## 3.1 Three blends, three raw materials, one unknown recipe

A workshop makes three blends of paint pigment from three raw materials, $M_1$, $M_2$ and $M_3$. Making one unit of blend 1 uses 2 units of $M_1$, 1 unit of $M_2$ and none of $M_3$. One unit of blend 2 uses 1, 2 and 1 units, and one unit of blend 3 uses 0, 1 and 2 units. At the end of a production run the stock-keeper reports that 8 units of $M_1$, 11 units of $M_2$ and 10 units of $M_3$ were consumed. How many units $x_1, x_2, x_3$ of each blend were made?

Counting material by material gives three equations:

$$
\begin{aligned}
2x_1 + x_2 &= 8\\
x_1 + 2x_2 + x_3 &= 11\\
x_2 + 2x_3 &= 10 .
\end{aligned}
$$

You can solve this one by trial and error, and you will find $x_1 = 3$, $x_2 = 2$, $x_3 = 4$. Check: $6 + 2 = 8$, $3 + 4 + 4 = 11$, $2 + 8 = 10$. But a factory has many such runs, one for each day's stock report, with the same recipes and different totals. Engineers meet the same pattern in electrical networks, in changing from one coordinate system to another, and in the equations of motion of mechanical systems, usually with many more unknowns. We want a notation and a method that

- writes the whole system as a single equation, so that it can be manipulated like one equation;
- solves it for any right-hand side once the recipes are fixed, without starting again each day;
- tells us in advance whether the answer exists and is unique;
- and has a geometric meaning, because each equation above is the equation of a *plane* in space and the solution is a point lying on all three planes at once.

This chapter follows Lectures 3, 4 and 5 of MIT 18.02 (Fall 2007), Mattuck's notes on matrices, and the recitations and problem set that go with them. The notation is matrix algebra (Sections 3.2 and 3.3). It pays off in the inverse matrix (3.4) and the solution of square systems (3.5). The geometry of three planes (3.6) will show that the single number $\det A$ decides which of the possible pictures you are looking at; homogeneous systems (3.7) and singular systems (3.8) work out what happens when that number is zero. Sections 3.9 and 3.10 return to planes, and to distances from points to planes and lines, and finish with Cramer's rule.

Throughout, vectors written in components are columns when they multiply a matrix. The earlier chapters used angle brackets $\langle a, b, c\rangle$ for vectors; here a vector such as $\mathbf{x} = \langle x_1, x_2, x_3\rangle$ is *the same object* written as a column when we multiply it by a matrix. We use the determinant of Chapter 2 freely.

## 3.2 Matrix algebra

### What a matrix is

A **matrix** is a rectangular array of numbers. An $m \times n$ matrix (read "$m$ by $n$") has $m$ rows and $n$ columns. The number in row $i$ and column $j$ is the **$ij$-entry** $a_{ij}$, and we write $A = (a_{ij})$. Two matrices are equal when they have the same size and all corresponding entries are equal. A $1 \times n$ matrix is a **row vector** and an $m \times 1$ matrix is a **column vector**; Mattuck's notes write both in bold lower case.

The coefficients of the workshop system form the $3 \times 3$ matrix

$$
A = \begin{bmatrix} 2 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 2\end{bmatrix},
$$

whose entry $a_{23}$ (row 2, column 3) is 1. Rows of $A$ are the coefficient lists of the equations. Columns of $A$ are the recipes of the three blends.

### Four operations

Mattuck lists four basic operations that make new matrices from old ones.

1. **Scalar multiplication.** $cA = (c\,a_{ij})$: multiply every entry by the number $c$.
2. **Addition.** $A + B = (a_{ij} + b_{ij})$. It is defined only when $A$ and $B$ have the same number of rows and the same number of columns.
3. **Transposition.** The **transpose** $A^T$ of an $m \times n$ matrix is the $n \times m$ matrix $(a_{ji})$ whose rows are the columns of $A$. For a square matrix it is the flip of $A$ over its main diagonal.
4. **Multiplication**, the most important and the least obvious, described below.

> **Worked example 3.1: the first three operations**
>
> Let $A = \begin{bmatrix} 3 & -1\\ 0 & 2\\ 1 & 4\end{bmatrix}$ and $B = \begin{bmatrix} -2 & 5\\ 1 & 1\\ 0 & -3\end{bmatrix}$. Both are $3 \times 2$, so they can be added.
>
> $A + B = \begin{bmatrix} 3-2 & -1+5\\ 0+1 & 2+1\\ 1+0 & 4-3\end{bmatrix} = \begin{bmatrix} 1 & 4\\ 1 & 3\\ 1 & 1\end{bmatrix}$ and $A^T = \begin{bmatrix} 3 & 0 & 1\\ -1 & 2 & 4\end{bmatrix}$, a $2 \times 3$ matrix.
>
> $2A - 3B = \begin{bmatrix} 6 & -2\\ 0 & 4\\ 2 & 8\end{bmatrix} - \begin{bmatrix} -6 & 15\\ 3 & 3\\ 0 & -9\end{bmatrix} = \begin{bmatrix} 12 & -17\\ -3 & 1\\ 2 & 17\end{bmatrix}$.
>
> Check one entry: the $(1,2)$ entry of $2A - 3B$ is $2(-1) - 3(5) = -17$.

### Matrix multiplication

Multiplication is built from the dot product. Suppose $A$ is $m \times n$ and $B$ is $n \times p$. The product $C = AB$ is the $m \times p$ matrix with entries

$$
c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj} = (\text{row } i \text{ of } A)\cdot(\text{column } j \text{ of } B).
$$

Two points are essential, and Lecture 3 puts both in red: (1) **$A$ must have as many columns as $B$ has rows**, otherwise the dot product has no partner for some entries; (2) the $ij$-entry of the product is the dot product of row $i$ of the left matrix with column $j$ of the right matrix. The size rule is "$(m \times n)(n \times p) = (m \times p)$": the inner numbers must agree, and the outer numbers are the size of the answer. Lecture 3 suggests a layout that makes it hard to go wrong: put $A$ on the left, $B$ above and to the right, and read each entry of the product from the row to its left and the column above it.

> **Worked example 3.2: a $3\times2$ times a $2\times3$ matrix**
>
> Let $P = \begin{bmatrix} 1 & -2\\ 0 & 3\\ 4 & 1\end{bmatrix}$ ($3 \times 2$) and $Q = \begin{bmatrix} 2 & 0 & 1\\ -1 & 3 & 2\end{bmatrix}$ ($2 \times 3$). The inner sizes agree (both 2), so $PQ$ exists and is $3 \times 3$.
>
> Entry $(1,1)$: row 1 of $P$ is $(1, -2)$ and column 1 of $Q$ is $(2, -1)$, so $1\cdot 2 + (-2)(-1) = 4$. Entry $(2,3)$: $(0, 3)\cdot(1, 2) = 6$. Entry $(3,2)$: $(4, 1)\cdot(0, 3) = 3$. Computing all nine entries,
>
> $PQ = \begin{bmatrix} 4 & -6 & -3\\ -3 & 9 & 6\\ 7 & 3 & 6\end{bmatrix}$.
>
> In the other order the inner sizes are $3$ and $3$, so $QP$ also exists, but it is $2 \times 2$: $QP = \begin{bmatrix} 6 & -3\\ 7 & 13\end{bmatrix}$. Two products of the same two matrices do not even have the same size.

The two most important kinds of product for this course are the product $AB$ of two square matrices of the same size (always defined) and the product $A\mathbf{x}$ of a square $n \times n$ matrix with a column vector $\mathbf{x}$ of length $n$. With $A$ the workshop matrix and $\mathbf{x} = (x_1, x_2, x_3)$,

$$
A\mathbf{x} = \begin{bmatrix} 2 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 2\end{bmatrix}\begin{bmatrix} x_1\\ x_2\\ x_3\end{bmatrix} = \begin{bmatrix} 2x_1 + x_2\\ x_1 + 2x_2 + x_3\\ x_2 + 2x_3\end{bmatrix}.
$$

The three entries on the right are exactly the left-hand sides of the three equations of Section 3.1. So the system *is* the single equation $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (8, 11, 10)$. The same shorthand $A\mathbf{x} = \mathbf{b}$ covers $2\times2$, $3\times3$ and $n \times n$ systems. Lecture 3 makes the same point with a change of coordinates, $\mathbf{u} = A\mathbf{x}$.

### The laws of matrix multiplication

Mattuck states the following laws; the matrices must have compatible sizes in each.

- **Distributive laws:** $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$.
- **Associative laws:** $(AB)C = A(BC)$ and $(cA)B = c(AB)$.
- **Identity:** the **identity matrix** $I_n$ has 1 on the main diagonal and 0 elsewhere, and $AI = A$, $IA = A$ for every $n\times n$ matrix $A$. Lecture 3 describes $I$ as "the matrix that does nothing": $I\mathbf{x} = \mathbf{x}$ for every $\mathbf{x}$.
- **Not commutative:** for square matrices, $AB \neq BA$ in general.
- **The determinant law:** $|AB| = |A|\,|B|$ for square matrices of the same size.

The distributive laws, $(cA)B = c(AB)$ and the identity laws are one-line checks from the entry formula. The associative law $(AB)C = A(BC)$ needs a real argument, which Section 3.3 gives. The determinant law is harder again: we prove it below for $2\times2$ matrices and, like the notes, assume it for larger ones. Non-commutativity needs just one example, and we give it with the determinant law.

> **Worked example 3.3: $AB \ne BA$, and the determinant law**
>
> Let $E = \begin{bmatrix} 2 & 1\\ 3 & 2\end{bmatrix}$ and $F = \begin{bmatrix} 1 & 4\\ 2 & 5\end{bmatrix}$. Then
>
> $EF = \begin{bmatrix} 2+2 & 8+5\\ 3+4 & 12+10\end{bmatrix} = \begin{bmatrix} 4 & 13\\ 7 & 22\end{bmatrix}$ but $FE = \begin{bmatrix} 2+12 & 1+8\\ 4+15 & 2+10\end{bmatrix} = \begin{bmatrix} 14 & 9\\ 19 & 12\end{bmatrix}$.
>
> The products differ. The determinants, however, agree: $|E| = 4 - 3 = 1$, $|F| = 5 - 8 = -3$, $|EF| = 88 - 91 = -3 = |E||F|$, and $|FE| = 168 - 171 = -3$ too. The numbers $|E||F|$ and $|F||E|$ are equal because ordinary numbers do commute.

The determinant law can be proved for $2\times2$ matrices by brute force, and the notes say that is unsuitable for larger matrices (they assume the general law). For $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$ and $B = \begin{bmatrix} e & f\\ g & h\end{bmatrix}$,

$$
AB = \begin{bmatrix} ae + bg & af + bh\\ ce + dg & cf + dh\end{bmatrix},
$$

and the determinant of this product expands to

$$
(ae+bg)(cf+dh) - (af+bh)(ce+dg) = aecf + aedh + bgcf + bgdh - afce - afdg - bhce - bhdg .
$$

The terms $aecf$ and $afce$ are equal and cancel, as do $bgdh$ and $bhdg$. What remains is

$$
aedh - afdg + bgcf - bhce = ad(eh - fg) - bc(eh - fg) = (ad - bc)(eh - fg) = |A|\,|B| .
$$

Section 3.3 gives this law a geometric meaning (areas multiply when transformations are composed), and Section 3.4 uses it to show that a matrix with determinant zero has no inverse.

### Picking out a row or a column

Multiplying by a simple vector extracts part of a matrix. With $N = \begin{bmatrix} 2 & 0 & 5\\ 1 & 3 & -1\\ 4 & 2 & 6\end{bmatrix}$,

$$
N\begin{bmatrix} 0\\ 0\\ 1\end{bmatrix} = \begin{bmatrix} 5\\ -1\\ 6\end{bmatrix} \quad\text{(column 3 of } N), \qquad \begin{bmatrix} 0 & 1 & 0\end{bmatrix} N = \begin{bmatrix} 1 & 3 & -1\end{bmatrix} \quad\text{(row 2 of } N).
$$

The column vector on the right picks a column; the row vector on the left picks a row. Section 3.3 turns the first of these into a general principle: the columns of a matrix show what the matrix does to the basic vectors.

## 3.3 What a matrix does: transformations, and why products go right to left

### A matrix moves points

So far a matrix was a bookkeeping device. Lecture 3 gives it a second meaning, and the notes "Meaning of matrix multiplication" explore it in the $xy$-plane. Treat $\mathbf{x}$ as the position vector of a point. Then $\mathbf{x} \mapsto A\mathbf{x}$ moves every point of the plane to a new place. Write $\mathbf{i} = (1, 0)$ and $\mathbf{j} = (0, 1)$. For $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$,

$$
A\mathbf{i} = \begin{bmatrix} a\\ c\end{bmatrix}, \qquad A\mathbf{j} = \begin{bmatrix} b\\ d\end{bmatrix},
$$

so **the columns of $A$ are the images of $\mathbf{i}$ and $\mathbf{j}$**. An arbitrary vector is $\mathbf{x} = x\,\mathbf{i} + y\,\mathbf{j}$, and the product is built from the columns:

$$
A\mathbf{x} = \begin{bmatrix} ax + by\\ cx + dy\end{bmatrix} = x\begin{bmatrix} a\\ c\end{bmatrix} + y\begin{bmatrix} b\\ d\end{bmatrix} = x\,(A\mathbf{i}) + y\,(A\mathbf{j}).
$$

In words, $A\mathbf{x}$ is the combination of the columns of $A$ with the entries of $\mathbf{x}$ as the weights. This is the same $A\mathbf{x}$ as before, read by columns rather than by rows. Both readings return in Section 3.5.

### The unit square becomes a parallelogram

Take $A = \begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}$. Then $A\mathbf{i} = (3, 1)$ and $A\mathbf{j} = (1, 2)$. A point of the unit square is $s\mathbf{i} + t\mathbf{j}$ with $0 \le s, t \le 1$, and it goes to $s(3, 1) + t(1, 2)$. These are exactly the points of the parallelogram spanned by $(3, 1)$ and $(1, 2)$. The notes put it in one sentence: the square is mapped to the parallelogram. Its area is the absolute value of the $2\times2$ determinant of Chapter 2,

$$
\left|\det\begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}\right| = |6 - 1| = 5 .
$$

The original square has area 1, so this matrix multiplies areas by 5. The notes' own example makes the same point with a different matrix.

<!-- visual:f3-1 -->

In the figure, the left panel shows the unit square with $\mathbf{i}$ and $\mathbf{j}$, and the right panel shows its image. Notice that the image of $\mathbf{i}$ is the first column of $A$, the image of $\mathbf{j}$ is the second, and that straight grid lines stay straight and parallel. That is what "linear" means: $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$ and $A(c\mathbf{u}) = c\,A\mathbf{u}$. The first is the distributive law; the second holds because every entry of $A(c\mathbf{u})$ is $\sum_k a_{ik}(c\,u_k) = c\sum_k a_{ik}u_k$.

A caution about the area claim. For the unit square the factor $|\det A|$ is the area of the image, and we proved it from Chapter 2. For a region of any shape the statement "areas are multiplied by $|\det A|$" is the natural generalisation, because the region can be cut into tiny squares, each of which is scaled by the same factor. We use it here for orientation only; a full treatment comes when we meet changes of variables in integrals. A negative determinant means the picture is also *flipped* (reversed orientation), and a zero determinant squashes the whole plane onto a line or a point.

### Composition: why $AB$ means "first $B$, then $A$"

Suppose $B$ moves points and then $A$ moves the results. Applying them to a vector gives $A(B\mathbf{x})$. Lecture 3 claims that this equals $(AB)\mathbf{x}$, so that the product matrix $AB$ "represents doing first the transformation $B$, then transformation $A$". The lecturer remarks that this feels backwards, and compares it with functions: $f(g(x))$ applies $g$ first.

**Claim.** If $A$ is $m \times n$, $B$ is $n \times p$ and $\mathbf{x}$ has $p$ entries, then $(AB)\mathbf{x} = A(B\mathbf{x})$.

**Proof.** Look at entry $i$ of each side. On the left, the $(i, j)$ entry of $AB$ is $\sum_k a_{ik} b_{kj}$, so

$$
[(AB)\mathbf{x}]_i = \sum_{j=1}^{p}\Big(\sum_{k=1}^{n} a_{ik} b_{kj}\Big) x_j .
$$

On the right, $(B\mathbf{x})_k = \sum_j b_{kj} x_j$, and then

$$
[A(B\mathbf{x})]_i = \sum_{k=1}^{n} a_{ik}\Big(\sum_{j=1}^{p} b_{kj} x_j\Big).
$$

Both are the double sum of the products $a_{ik} b_{kj} x_j$ over all $k$ and $j$; only the order of adding differs, and finite sums can be added in any order. $\blacksquare$

The same argument shows the associative law $(AB)C = A(BC)$. First a fact straight from the entry formula: the entries of column $j$ of a product $XC$ are $\sum_k x_{ik}c_{kj}$, which use only column $j$ of $C$, so **column $j$ of $XC$ is $X\mathbf{c}_j$**, where $\mathbf{c}_j$ is column $j$ of $C$. Now column $j$ of $(AB)C$ is $(AB)\mathbf{c}_j$, which by the claim equals $A(B\mathbf{c}_j)$. On the other side, column $j$ of $BC$ is $B\mathbf{c}_j$, so column $j$ of $A(BC)$ is $A(B\mathbf{c}_j)$ too. Both sides have the same columns, so they are equal.

> **Worked example 3.4: rotate, then stretch, and the other way round**
>
> Let $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, the rotation by $90^\circ$ counterclockwise in Lecture 3 (it sends $\mathbf{i}$ to $\mathbf{j}$ and $\mathbf{j}$ to $-\mathbf{i}$), and $S = \begin{bmatrix} 2 & 1\\ 0 & 3\end{bmatrix}$, a matrix with $S\mathbf{i} = (2, 0)$ and $S\mathbf{j} = (1, 3)$. Then
>
> $SR = \begin{bmatrix} 1 & -2\\ 3 & 0\end{bmatrix}$ and $RS = \begin{bmatrix} 0 & -3\\ 2 & 1\end{bmatrix}$.
>
> The first column of $SR$ is the image of $\mathbf{i}$ when $R$ acts first: $R\mathbf{i} = (0, 1)$, then $S(0, 1) = (1, 3)$. The first column of $RS$ is the image when $S$ acts first: $S\mathbf{i} = (2, 0)$, then $R(2, 0) = (0, 2)$. These are different points, so $SR \ne RS$.
>
> Determinants: $|S| = 6$, $|R| = 1$, $|SR| = 0 + 6 = 6$, $|RS| = 0 + 6 = 6$. Both orders multiply area by $6 = |S||R|$. Finally $R^2 = \begin{bmatrix} -1 & 0\\ 0 & -1\end{bmatrix} = -I$: two quarter-turns make a half-turn, $(x, y) \mapsto (-x, -y)$, and $R^4 = I$.

The determinant law now has a meaning: if $B$ multiplies areas by $|\det B|$ and then $A$ multiplies areas by $|\det A|$, the combined transformation multiplies them by $|\det A|\,|\det B| = |\det(AB)|$. (Bars around $\det$ are absolute values: a determinant can be negative, an area factor cannot.) Order matters for *where* points go but not for *how much* area changes. Lecture 3 supplies the everyday version: converting oranges to bananas and then to carrots is not the same as the reverse, and the reverse may not even make sense (when the sizes do not fit).

Try it yourself in the next experiment. Edit the two matrices and watch the three images: first $B$ then $A$, which is $AB$, and the reverse.

<!-- visual:i3-1 -->

Notice that with $A = B$ or with either matrix equal to the identity, the two orders agree, and that with $R$ and a stretch they do not. The determinants always multiply.

## 3.4 Inverse matrices

### Undoing a transformation, and solving $A\mathbf{x} = \mathbf{b}$

The workshop's stock-keeper reports a different total tomorrow. The matrix $A$ is the same, so we should not have to start from nothing. Here is a way to reuse the work. Suppose we can find a square matrix $M$ of the same size as $A$ such that

$$
MA = I .
$$

Then we can solve $A\mathbf{x} = \mathbf{b}$ by multiplying both sides on the left by $M$:

$$
\begin{aligned}
A\mathbf{x} &= \mathbf{b}\\
M(A\mathbf{x}) &= M\mathbf{b}\\
\mathbf{x} &= M\mathbf{b}.
\end{aligned}
$$

The middle step is justified by $M(A\mathbf{x}) = (MA)\mathbf{x} = I\mathbf{x} = \mathbf{x}$, which uses the associative law and the identity property. Mattuck adds the observation that the solution is then *unique*, because the formula $\mathbf{x} = M\mathbf{b}$ leaves no room for another. Read carefully, the three lines say: *if* $\mathbf{x}$ is a solution, *then* $\mathbf{x} = M\mathbf{b}$. That $M\mathbf{b}$ really is a solution needs $A(M\mathbf{b}) = (AM)\mathbf{b} = \mathbf{b}$, that is $AM = I$ as well. For square matrices this follows from $MA = I$ (Section 3.4, "Facts about inverses"), and in any case you can confirm it by substituting. In the language of Section 3.3, $M$ is the transformation that undoes $A$: "apply $A$, then $M$" does nothing.

> **Worked example 3.5: a first inverse, used both ways**
>
> Let $C = \begin{bmatrix} 2 & 1\\ 5 & 3\end{bmatrix}$ and $M = \begin{bmatrix} 3 & -1\\ -5 & 2\end{bmatrix}$. Then $MC = \begin{bmatrix} 6-5 & 3-3\\ -10+10 & -5+6\end{bmatrix} = \begin{bmatrix} 1 & 0\\ 0 & 1\end{bmatrix}$, and one checks $CM = I$ as well.
>
> *Solving a system.* For $2x_1 + x_2 = 4$ and $5x_1 + 3x_2 = 11$ we have $\mathbf{b} = (4, 11)$ and $\mathbf{x} = M\mathbf{b} = (12 - 11,\ -20 + 22) = (1, 2)$. Check: $2 + 2 = 4$ and $5 + 6 = 11$.
>
> *Inverting a change of coordinates.* The formulas $x_1 = 2y_1 + y_2$, $x_2 = 5y_1 + 3y_2$ say $\mathbf{x} = C\mathbf{y}$. Multiplying by $M$ gives $\mathbf{y} = M\mathbf{x}$, that is $y_1 = 3x_1 - x_2$ and $y_2 = -5x_1 + 2x_2$. For $\mathbf{x} = (4, 11)$ this returns $\mathbf{y} = (1, 2)$, as it should.

The example reveals the new question: how do we *find* $M$? The first thing to know is that it does not always exist.

### When an inverse exists

**Definition.** Let $A$ be an $n \times n$ matrix. An $n \times n$ matrix $A^{-1}$ is the **inverse** of $A$ if

$$
A^{-1}A = I_n \quad\text{and}\quad AA^{-1} = I_n .
$$

A matrix that has an inverse is called **invertible** (or nonsingular); a square matrix with no inverse is **singular**.

> **Key idea: the determinant decides**
>
> A square matrix $A$ has an inverse if and only if $\det A \neq 0$.

*Why a zero determinant rules out an inverse.* If some $M$ satisfies $MA = I$, the determinant law gives $|M||A| = |I| = 1$. A product of two numbers equal to 1 cannot have a zero factor, so $|A| \ne 0$. Written the other way round: **if $|A| = 0$ there is no inverse at all**, not merely no inverse we can find. Lecture 4 stresses exactly this: the inverse formula needs a division by $|A|$, "I cannot take the inverse of a matrix with determinant zero".

*Why a non-zero determinant guarantees one* is the adjoint formula of the next subsections. We prove it for $2\times2$ and $3\times3$ matrices, the sizes this course uses; the same formula, with $(n-1)\times(n-1)$ minors, works for every $n$, and for larger $n$ we assume it, as the notes do. First the $2\times2$ case, which is worth memorising.

### The $2\times2$ inverse

Take $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$. The recipe has four steps, which we describe for $3\times3$ below; for $2\times2$ the minors are single entries. The matrix of cofactors is $\begin{bmatrix} d & -c\\ -b & a\end{bmatrix}$ (each minor with its checkerboard sign), its transpose is $\begin{bmatrix} d & -b\\ -c & a\end{bmatrix}$, and so

$$
A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix}.
$$

Check by multiplying: $A\begin{bmatrix} d & -b\\ -c & a\end{bmatrix} = \begin{bmatrix} ad - bc & -ab + ba\\ cd - dc & -cb + da\end{bmatrix} = (ad - bc)\,I$, and in the other order $\begin{bmatrix} d & -b\\ -c & a\end{bmatrix}A = \begin{bmatrix} da - bc & db - bd\\ -ca + ac & -cb + ad\end{bmatrix} = (ad - bc)\,I$ too. Dividing by $ad - bc$ requires $ad - bc \ne 0$, the same condition as before. For $C$ in Worked example 3.5, $|C| = 1$ and the formula gives $\begin{bmatrix} 3 & -1\\ -5 & 2\end{bmatrix}$, which is the $M$ we were handed.

### The $3\times3$ inverse: minors, cofactors, transpose, divide

For a $3\times3$ matrix $A = (a_{ij})$ define:

- the **minor** of $a_{ij}$ is the $2\times2$ determinant left after deleting row $i$ and column $j$;
- the **cofactor** $A_{ij}$ is the minor multiplied by $+1$ or $-1$ according to the checkerboard of signs, $\begin{bmatrix} + & - & +\\ - & + & -\\ + & - & +\end{bmatrix}$, that is by $(-1)^{i+j}$;
- the **adjoint** (many books say *adjugate*) $\operatorname{adj} A$ is the transpose of the matrix of cofactors.

Then

$$
A^{-1} = \frac{1}{|A|}\operatorname{adj} A = \frac{1}{|A|}\begin{bmatrix} A_{11} & A_{21} & A_{31}\\ A_{12} & A_{22} & A_{32}\\ A_{13} & A_{23} & A_{33}\end{bmatrix}.
$$

Notice the transposition: the cofactor of the entry in row $i$ and column $j$ ends up in row $j$ and column $i$. The four steps, as Lecture 3 and Mattuck state them: (1) matrix of minors; (2) change signs by the checkerboard; (3) transpose; (4) divide by $|A|$. Step 4 is the only one that can fail. The first three can always be carried out, which is why the failure happens in a visible place.

> **Worked example 3.6: inverting the workshop matrix**
>
> $A = \begin{bmatrix} 2 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 2\end{bmatrix}$.
>
> *Step 1, minors.* Delete row 1 and column 1: $\begin{vmatrix} 2 & 1\\ 1 & 2\end{vmatrix} = 3$. Delete row 1 and column 2: $\begin{vmatrix} 1 & 1\\ 0 & 2\end{vmatrix} = 2$. Delete row 1 and column 3: $\begin{vmatrix} 1 & 2\\ 0 & 1\end{vmatrix} = 1$. Continuing in the same way gives the matrix of minors
>
> $\begin{bmatrix} 3 & 2 & 1\\ 2 & 4 & 2\\ 1 & 2 & 3\end{bmatrix}$.
>
> *Step 2, signs.* Flip the entries at the minus positions of the checkerboard: $\begin{bmatrix} 3 & -2 & 1\\ -2 & 4 & -2\\ 1 & -2 & 3\end{bmatrix}$.
>
> *Step 3, transpose.* This matrix equals its own transpose, so $\operatorname{adj} A = \begin{bmatrix} 3 & -2 & 1\\ -2 & 4 & -2\\ 1 & -2 & 3\end{bmatrix}$.
>
> *Step 4, divide.* Expanding along the first row, $|A| = 2\cdot 3 - 1\cdot 2 + 0\cdot 1 = 4$. So
>
> $A^{-1} = \tfrac14\begin{bmatrix} 3 & -2 & 1\\ -2 & 4 & -2\\ 1 & -2 & 3\end{bmatrix}$.
>
> *Check without fractions:* $A\,\operatorname{adj}A = 4I$. For example, row 1 of $A$ times column 1 of $\operatorname{adj}A$ is $6 - 2 + 0 = 4$, and row 1 times column 2 is $-4 + 4 + 0 = 0$.
>
> *Back to the workshop.* $\mathbf{x} = A^{-1}(8, 11, 10) = \tfrac14(24 - 22 + 10,\ -16 + 44 - 20,\ 8 - 22 + 30) = \tfrac14(12, 8, 16) = (3, 2, 4)$, the numbers we guessed in Section 3.1.

The next example has no symmetry to hide mistakes in the transposition step.

> **Worked example 3.7: a matrix whose inverse has integer entries**
>
> $B = \begin{bmatrix} 1 & 2 & 3\\ 0 & 1 & 4\\ 5 & 6 & 0\end{bmatrix}$. Row 1 expansion: $|B| = 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = 1$.
>
> Minors: $\begin{bmatrix} -24 & -20 & -5\\ -18 & -15 & -4\\ 5 & 4 & 1\end{bmatrix}$. For instance the $(2,1)$ minor deletes row 2 and column 1: $\begin{vmatrix} 2 & 3\\ 6 & 0\end{vmatrix} = -18$.
>
> Cofactors: $\begin{bmatrix} -24 & 20 & -5\\ 18 & -15 & 4\\ 5 & -4 & 1\end{bmatrix}$. Transpose, and divide by $|B| = 1$:
>
> $B^{-1} = \begin{bmatrix} -24 & 18 & 5\\ 20 & -15 & -4\\ -5 & 4 & 1\end{bmatrix}$.
>
> Check the first row of $BB^{-1}$: $(1, 2, 3)\cdot(-24, 20, -5) = -24 + 40 - 15 = 1$, and $(1, 2, 3)\cdot(18, -15, 4) = 18 - 30 + 12 = 0$.

### Why the formula works

We must show $A\cdot\operatorname{adj}A = |A|\,I$ (then dividing by $|A| \ne 0$ gives $AA^{-1} = I$). Written out for $3\times3$, the entry in row $i$, column $j$ of the left side is the dot product of row $i$ of $A$ with the $j$-th column of $\operatorname{adj}A$, which is $(A_{j1}, A_{j2}, A_{j3})$:

$$
a_{i1}A_{j1} + a_{i2}A_{j2} + a_{i3}A_{j3} .
$$

Two cases. If $i = j$ this is the cofactor expansion of $|A|$ along row $i$ (the Laplace expansion of Chapter 2), so it equals $|A|$. If $i \ne j$, it is the cofactor expansion along row $j$ of the matrix $A'$ obtained from $A$ by *replacing row $j$ by a copy of row $i$*. The cofactors of row $j$ do not involve the entries of row $j$ itself (they are computed from the other two rows), so they are the same for $A$ and $A'$. But $A'$ has two equal rows, so $|A'| = 0$. Hence the off-diagonal entries are zero and the diagonal entries are $|A|$:

$$
A\,\operatorname{adj}A = \begin{bmatrix} |A| & 0 & 0\\ 0 & |A| & 0\\ 0 & 0 & |A|\end{bmatrix}. \qquad\blacksquare
$$

This is the proof Mattuck gives, with the first two entries of the top row as typical cases. Numerical sanity check: in Worked example 3.6 the off-diagonal entry of row 1 against column 3 of $\operatorname{adj}A$ is $2\cdot 1 + 1\cdot(-2) + 0\cdot 3 = 0$.

The definition of the inverse asks for *both* $AA^{-1} = I$ and $A^{-1}A = I$, so we also need $\operatorname{adj}A\cdot A = |A|\,I$. The same argument works with columns in place of rows. The entry in row $i$, column $j$ of $\operatorname{adj}A\cdot A$ is $A_{1i}a_{1j} + A_{2i}a_{2j} + A_{3i}a_{3j}$. For $i = j$ this is the cofactor expansion of $|A|$ along column $i$, which Chapter 2 showed gives the same value as any row expansion. For $i \ne j$ it is the expansion along column $i$ of the matrix obtained from $A$ by replacing column $i$ by a copy of column $j$ (the cofactors of column $i$ do not involve column $i$, so they are the same as for $A$); that matrix has two equal columns, and its determinant is $0$ (expand it along the column that is *not* one of the two equal ones: each $2\times2$ minor then has two equal columns, so it is $0$). Hence $\frac{1}{|A|}\operatorname{adj}A$ is a two-sided inverse.

### Facts about inverses

With $A$ and $B$ invertible $n\times n$ matrices:

1. **The inverse is unique, and one-sided is enough.** If $MA = I$ then $|A| \ne 0$ by the argument above, so $A^{-1}$ exists, and $M = M(AA^{-1}) = (MA)A^{-1} = A^{-1}$. So any matrix $M$ with $MA = I$ is *the* inverse; Exercise 5 asks for the version with $AM = I$.
2. **Products reverse.** $(AB)^{-1} = B^{-1}A^{-1}$. Check: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$. You undo the last step first, as with socks and shoes.
3. **$|A^{-1}| = 1/|A|$**, from $|A||A^{-1}| = |I| = 1$.

The method is not a good one for large matrices. Lecture 3 says so plainly: the formula is fine for $3\times3$ or $4\times4$ but useless for a $1000\times1000$ matrix, where software uses other algorithms; Mattuck makes the same remark about the cumbersome cofactor procedure for $n > 3$.

## 3.5 Square systems $A\mathbf{x} = \mathbf{b}$ with $|A| \neq 0$

> **Theorem 3.1 (non-singular square systems)**
>
> Let $A$ be an $n \times n$ matrix with $|A| \neq 0$. Then for every column vector $\mathbf{b}$ the system $A\mathbf{x} = \mathbf{b}$ has exactly one solution, $\mathbf{x} = A^{-1}\mathbf{b}$.

**Proof.** *Existence:* put $\mathbf{x} = A^{-1}\mathbf{b}$. Then $A\mathbf{x} = (AA^{-1})\mathbf{b} = I\mathbf{b} = \mathbf{b}$. *Uniqueness:* if $A\mathbf{x} = \mathbf{b}$, multiplying both sides on the left by $A^{-1}$ gives $\mathbf{x} = A^{-1}\mathbf{b}$, so every solution equals this one. $\blacksquare$

Two points of care that Lectures 3 and 4 raise. First, **the inverse goes on the left**: $A^{-1}A\mathbf{x} = \mathbf{x}$ cancels, but $A\mathbf{x}A^{-1}$ does not simplify; for $n \ge 2$ it is not even defined. For a column vector $\mathbf{b}$ the product $\mathbf{b}A^{-1}$ is $(n\times1)(n\times n)$, which has incompatible sizes. Second, the theorem says *for every* $\mathbf{b}$: the solution exists and is unique no matter what the right-hand side is.

Recitation 9 makes a practical point: once you have $A^{-1}$ you are done with the hard part, and each new right-hand side costs only a multiplication.

> **Worked example 3.8: three days, one inverse**
>
> The workshop's stock-keeper reports three runs: $\mathbf{b}_1 = (8, 11, 10)$, $\mathbf{b}_2 = (4, 6, 8)$ and $\mathbf{b}_3 = (6, 8, 6)$. With $A^{-1} = \tfrac14\begin{bmatrix} 3 & -2 & 1\\ -2 & 4 & -2\\ 1 & -2 & 3\end{bmatrix}$ from Worked example 3.6:
>
> $A^{-1}\mathbf{b}_2 = \tfrac14(12 - 12 + 8,\ -8 + 24 - 16,\ 4 - 12 + 24) = \tfrac14(8, 0, 16) = (2, 0, 4)$.
>
> $A^{-1}\mathbf{b}_3 = \tfrac14(18 - 16 + 6,\ -12 + 32 - 12,\ 6 - 16 + 18) = \tfrac14(8, 8, 8) = (2, 2, 2)$.
>
> Checks: for $(2, 0, 4)$, $2\cdot 2 + 0 = 4$, $2 + 0 + 4 = 6$, $0 + 8 = 8$. For $(2, 2, 2)$, $4 + 2 = 6$, $2 + 4 + 2 = 8$, $2 + 4 = 6$.
>
> Day 2 used no blend 2 at all, which you could not have guessed from the totals.

> **Worked example 3.9: a system with a non-symmetric matrix**
>
> Solve $x + 2y + 3z = 1$, $y + 4z = 0$, $5x + 6y = 2$, which is $B\mathbf{x} = (1, 0, 2)$ for the matrix $B$ of Worked example 3.7. Then
>
> $\mathbf{x} = B^{-1}\mathbf{b} = \begin{bmatrix} -24 & 18 & 5\\ 20 & -15 & -4\\ -5 & 4 & 1\end{bmatrix}\begin{bmatrix} 1\\ 0\\ 2\end{bmatrix} = \begin{bmatrix} -24 + 10\\ 20 - 8\\ -5 + 2\end{bmatrix} = \begin{bmatrix} -14\\ 12\\ -3\end{bmatrix}.$
>
> Check in the equations: $-14 + 24 - 9 = 1$; $12 - 12 = 0$; $-70 + 72 = 2$.

The theorem is an "if". The rest of the chapter is about what the geometry looks like when the determinant is non-zero (a single intersection point) and what goes wrong when it is zero.

## 3.6 Linear systems as planes meeting in space

### Two unknowns: lines

Start in the plane, where the pictures can be drawn. The system $2x + y = 4$, $x - y = -1$ asks for a pair $(x, y)$ on both lines $2x + y = 4$ and $x - y = -1$. The lines cross at one point, $(1, 2)$: $2 + 2 = 4$ and $1 - 2 = -1$. The notes "Geometry of linear systems of equations" list the only possible pictures for two lines:

1. The lines cross in a point: one solution. (Here $\det\begin{bmatrix} 2 & 1\\ 1 & -1\end{bmatrix} = -3 \ne 0$.)
2. The lines are parallel and different: no solution. For example $2x + y = 4$ together with $2x + y = 1$; the determinant $\begin{vmatrix} 2 & 1\\ 2 & 1\end{vmatrix}$ is $0$.
3. The lines are the same line: infinitely many solutions. For example $2x + y = 4$ together with $4x + 2y = 8$, again with determinant $0$.

### Three unknowns: planes

An equation $ax + by + cz = d$ is a plane with normal $\langle a, b, c\rangle$ (Chapter 2). So a $3\times3$ system asks for the points that lie on three planes at once, and **the normals of the three planes are the three rows of the coefficient matrix $A$**. This is the *row picture*. Lecture 4 builds the intersection in two steps. Two planes that are not parallel meet in a line. A third plane then cuts that line, usually in a single point, and that point is the solution.

We can make "usually" exact with what we know. Let the planes be $\mathbf{N}_1\cdot\mathbf{x} = b_1$, $\mathbf{N}_2\cdot\mathbf{x} = b_2$ and $\mathbf{N}_3\cdot\mathbf{x} = b_3$, with $\mathbf{N}_1$ and $\mathbf{N}_2$ not parallel.

- The line of intersection of the first two planes is perpendicular to both normals, so it has direction $\mathbf{d} = \mathbf{N}_1\times\mathbf{N}_2$ (not zero because the normals are not parallel).
- Choose any point $\mathbf{x}_0$ on both planes. The points of the line are $\mathbf{x}_0 + t\,\mathbf{d}$.
- Such a point lies on the third plane if $\mathbf{N}_3\cdot\mathbf{x}_0 + t\,(\mathbf{N}_3\cdot\mathbf{d}) = b_3$.

If $\mathbf{N}_3\cdot\mathbf{d} \ne 0$ this equation has exactly one solution $t$, and the three planes meet in exactly one point. If $\mathbf{N}_3\cdot\mathbf{d} = 0$ the line is parallel to the third plane, and the equation has either no solution (the line is outside the plane) or every $t$ as a solution (the line lies in the plane). Now

$$
\mathbf{N}_3\cdot\mathbf{d} = \mathbf{N}_3\cdot(\mathbf{N}_1\times\mathbf{N}_2) = \det A,
$$

because the triple product of the three rows is the $3\times3$ determinant (Chapter 2). This settles the case where some two normals are not parallel (number the planes so that these are $\mathbf{N}_1$ and $\mathbf{N}_2$; renumbering swaps rows, which changes at most the sign of $\det A$). In the remaining case all three normals are parallel: then the rows of $A$ are multiples of one row, so $\det A = 0$ (a multiple of a determinant with two equal rows), and the three planes are parallel or coincide, so they never meet in a single point. So in every case **$\det A \ne 0$ exactly when the three planes meet in one point**. That is the geometric version of Theorem 3.1. A nonzero determinant also means the three normals span a parallelepiped with non-zero volume: they do not lie in a common plane.

> **Worked example 3.10: three planes, one point**
>
> Consider $x + y + z = 6$, $x - y + 2z = 5$, $2x + y - z = 1$. The normals are $\mathbf{N}_1 = \langle 1, 1, 1\rangle$, $\mathbf{N}_2 = \langle 1, -1, 2\rangle$, $\mathbf{N}_3 = \langle 2, 1, -1\rangle$.
>
> *Line of the first two planes.* The direction is $\mathbf{d} = \mathbf{N}_1\times\mathbf{N}_2 = \langle 1\cdot 2 - 1\cdot(-1),\ 1\cdot 1 - 1\cdot 2,\ 1\cdot(-1) - 1\cdot 1\rangle = \langle 3, -1, -2\rangle$. To find a point set $z = 0$: $x + y = 6$ and $x - y = 5$ give $x = \tfrac{11}{2}$, $y = \tfrac12$. So the line is $\mathbf{x}(t) = (\tfrac{11}{2} + 3t,\ \tfrac12 - t,\ -2t)$.
>
> *Meeting the third plane.* $2x + y - z = 11 + 6t + \tfrac12 - t + 2t = \tfrac{23}{2} + 7t$. Setting it equal to 1 gives $7t = -\tfrac{21}{2}$, so $t = -\tfrac32$ and the point is $(\tfrac{11}{2} - \tfrac92,\ \tfrac12 + \tfrac32,\ 3) = (1, 2, 3)$.
>
> *Checks.* $1 + 2 + 3 = 6$, $1 - 2 + 6 = 5$, $2 + 2 - 3 = 1$. The coefficient of $t$ was $\mathbf{N}_3\cdot\mathbf{d} = 6 - 1 + 2 = 7$, and indeed $\det A = 7$ (expand along row 1: $1(1 - 2) - 1(-1 - 4) + 1(1 + 2) = -1 + 5 + 3 = 7$). With $\det A = 7 \ne 0$, Theorem 3.1 predicts $\mathbf{x} = A^{-1}\mathbf{b}$, and the matrix inverse gives the same $(1, 2, 3)$.

<!-- visual:f3-2 -->

The figure shows the three planes, the line where the first two meet (drawn in the figure's auxiliary colour), and the point where that line pierces the third plane. Look for the right angle between the line's direction and the first two normals.

### How many solutions can there be?

Lecture 4 opens with a poll: could a $3\times3$ system have no solution, one solution, two, a line of solutions, a plane of solutions, or a tetrahedron? Two solutions and a tetrahedron cannot happen. The reason for "two" is a theorem.

> **Theorem 3.2 (zero, one or infinitely many)**
>
> If $A\mathbf{x} = \mathbf{b}$ has two different solutions $\mathbf{x}_1 \ne \mathbf{x}_2$, then it has infinitely many: every point $\mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)$ of the line through them is a solution.

**Proof.** Using the distributive law, $A\big(\mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)\big) = A\mathbf{x}_1 + t\,(A\mathbf{x}_2 - A\mathbf{x}_1) = \mathbf{b} + t(\mathbf{b} - \mathbf{b}) = \mathbf{b}$. $\blacksquare$

So a linear system has no solution, exactly one, or infinitely many. For a $3\times3$ system the solution set, when it is not empty, is a point, a line or a plane (the catalogue below shows each), or all of space in the trivial case where every coefficient and every constant is $0$. In terms of planes, two solutions both lie in all three planes, hence so does the whole line through them.

### The catalogue of pictures

The notes list the possible ways in which three planes can meet. Each case is paired here with a small example system; the first row is the system of Worked example 3.10.

| Case | How the planes sit | Example system | Solutions | $\det A$ |
|---|---|---|---|---|
| 1 | Three planes meet in a point | $x+y+z=6,\ x-y+2z=5,\ 2x+y-z=1$ | one point | $7$ |
| 2a | Three different planes through a common line | $x+y+z=3,\ x-y+z=1,\ 2x+2z=4$ | a line | $0$ |
| 2b | Two planes the same, third crosses them | $x+y+z=3,\ 2x+2y+2z=6,\ x-y=0$ | a line | $0$ |
| 3a | All three planes the same | $x+y+z=3,\ 2x+2y+2z=6,\ -x-y-z=-3$ | a plane | $0$ |
| 4a | Three different parallel planes | $x+y+z=1,\ x+y+z=2,\ x+y+z=3$ | none | $0$ |
| 4b | Two parallel planes, third crosses both | $x+y+z=1,\ x+y+z=2,\ x-y=0$ | none | $0$ |
| 4c | Pairwise lines of intersection parallel and different (a triangular prism) | $x=0,\ y=0,\ x+y=1$ | none | $0$ |
| 4d | Two planes the same, third parallel to them | $x+y+z=1,\ 2x+2y+2z=2,\ x+y+z=5$ | none | $0$ |

In 2a the third equation is the sum of the first two ($2x + 2z = 4$ is $(x + y + z) + (x - y + z) = 3 + 1$), which is why it adds no new information. In 4c, the normals $\langle 1, 0, 0\rangle$, $\langle 0, 1, 0\rangle$, $\langle 1, 1, 0\rangle$ lie in the $xy$-plane, and every pair of planes meets in a line parallel to the $z$-axis.

<!-- visual:f3-3 -->

The figure shows each singular case as a view *along* the common direction of the planes: every plane appears as a line, as in the notes' cartoons. Notice case 2a, where three different lines pass through one common point (the common line seen end-on), and case 4c, where three lines form a small triangle: each pair meets, but no point lies on all three.

Now explore this yourself. In the next experiment you can change any entry of the matrix and the right-hand side and read off the determinant, the solution (if any), and which row of the catalogue you are in.

<!-- visual:i3-2 -->

Try the default system first, then change the last equation's constant to see the third plane move parallel to itself without changing the determinant. Then set the third row equal to the sum of the first two and watch the status change with $\mathbf{b}$.

**What does the right-hand side of a plane mean?** In Lecture 4 a student asks what the 1, 2 or 3 in $x + y + z = 1, 2, 3$ means geometrically. Changing the constant slides the plane to a parallel plane; $d = 0$ means the plane passes through the origin. The constant is *not* the distance to the origin unless the normal has length 1; in general the distance is $|d|/|\mathbf{N}|$, as Chapter 2 showed.

## 3.7 Homogeneous and inhomogeneous systems

### The definitions and the two theorems

The system $A\mathbf{x} = \mathbf{b}$ is called **homogeneous** if $\mathbf{b} = \mathbf{0}$ and **inhomogeneous** otherwise. A homogeneous system always has the **trivial solution** $\mathbf{x} = \mathbf{0}$, since $A\mathbf{0} = \mathbf{0}$. Geometrically all three planes pass through the origin, so the origin is on all of them (Lecture 4). The interesting question is whether there are others.

Mattuck summarises what we know for $n \times n$ matrices $A$.

> **Theorem 3.3 (Mattuck's Theorems 1 and 2)**
>
> 1. If $|A| \ne 0$, then $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^{-1}\mathbf{b}$, and in particular $A\mathbf{x} = \mathbf{0}$ has only the trivial solution $\mathbf{x} = \mathbf{0}$. Equivalently (the contrapositive): if $A\mathbf{x} = \mathbf{0}$ has a non-zero solution, then $|A| = 0$.
> 2. If $|A| = 0$, then $A\mathbf{x} = \mathbf{0}$ has non-trivial (non-zero) solutions, and $A\mathbf{x} = \mathbf{b}$ *usually* has no solution but does have solutions for some $\mathbf{b}$.

The contrapositive of "$P \Rightarrow Q$" is "not-$Q \Rightarrow$ not-$P$"; the two say the same thing. Part 1 is Theorem 3.1, and its homogeneous statement is the case $\mathbf{b} = \mathbf{0}$. Part 2 holds for every $n$, but its proof for general $n$ needs tools this course does not develop; below we prove the homogeneous half for $3\times3$ matrices and explain the inhomogeneous half, and for larger $n$ we take the theorem on trust, as the notes do. Put together, the theorems say:

- **Homogeneous:** $A\mathbf{x} = \mathbf{0}$ has a non-trivial solution **if and only if** $|A| = 0$.
- **Inhomogeneous:** if $|A| \ne 0$ there is exactly one solution; if $|A| = 0$ there is usually none, and, when there is one, infinitely many.

Recitation 12 adds a useful reading. A square system has a unique solution for one right-hand side if and only if it has a unique solution for every right-hand side, since both statements say $A$ is invertible. One direction is Theorem 3.1. For the other, suppose $A\mathbf{x} = \mathbf{b}$ has exactly one solution $\mathbf{x}_p$. If $A\mathbf{x} = \mathbf{0}$ had a non-zero solution $\mathbf{x}_h$, then $\mathbf{x}_p + \mathbf{x}_h$ would be a second solution of $A\mathbf{x} = \mathbf{b}$, because $A(\mathbf{x}_p + \mathbf{x}_h) = \mathbf{b} + \mathbf{0}$. So $A\mathbf{x} = \mathbf{0}$ has only the trivial solution, and by part 2 (read as a contrapositive) $|A| \ne 0$. So to decide whether a given system is uniquely solvable you may study the homogeneous system with the same left-hand side, which is easier.

### Proof of part 2 (homogeneous case, $3\times3$)

Write the rows of $A$ as vectors $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$ (here $\mathbf{b}$ is a row of $A$, not the right-hand side) and $\mathbf{x} = \langle x, y, z\rangle$. Then $A\mathbf{x} = \mathbf{0}$ is the same as

$$
\mathbf{a}\cdot\mathbf{x} = 0, \qquad \mathbf{b}\cdot\mathbf{x} = 0, \qquad \mathbf{c}\cdot\mathbf{x} = 0 .
$$

So we are looking for a vector $\mathbf{x}$ orthogonal to all three rows. By Chapter 2, $|A| = \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})$ is the volume of the parallelepiped spanned by $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$. If $|A| = 0$ that volume is zero, so the three vectors, drawn from the origin, lie in one plane. Any non-zero vector perpendicular to that plane is orthogonal to all three rows, so it is a non-trivial solution. $\blacksquare$

This is the picture of Lecture 4. The three normals are coplanar. The line through the origin perpendicular to their common plane is perpendicular to all three normals, so it is parallel to all three planes; because it passes through the origin, which is on every plane, it lies *in* each plane. A convenient solution is $\mathbf{a}\times\mathbf{b}$ (when $\mathbf{a}$ and $\mathbf{b}$ are not parallel): it is perpendicular to $\mathbf{a}$ and to $\mathbf{b}$, and perpendicular to $\mathbf{c}$ too because $\mathbf{c}$ lies in the plane of $\mathbf{a}$ and $\mathbf{b}$. Every multiple of it is also a solution.

### Proof of part 2 (inhomogeneous case)

Let the right-hand side be $\mathbf{d} = (d_1, d_2, d_3)$ and suppose $|A| = 0$, so the system is $\mathbf{a}\cdot\mathbf{x} = d_1$, $\mathbf{b}\cdot\mathbf{x} = d_2$, $\mathbf{c}\cdot\mathbf{x} = d_3$. The rows are coplanar, so one of them is a combination of the others; relabel so that $\mathbf{c} = r\mathbf{a} + s\mathbf{b}$ for numbers $r$ and $s$. Then for every vector $\mathbf{x}$,

$$
\mathbf{c}\cdot\mathbf{x} = r(\mathbf{a}\cdot\mathbf{x}) + s(\mathbf{b}\cdot\mathbf{x}) ,
$$

so any solution must satisfy

$$
d_3 = r\,d_1 + s\,d_2 .
$$

Unless the right-hand side satisfies this condition, there is no solution, which is why "in general there are no solutions". If the condition holds, the third equation is a consequence of the first two and can be discarded, leaving two equations in three unknowns, which in general have a line of solutions (unless the two planes are parallel and different, in which case again there is none, or are the same plane, in which case the whole plane is the solution set). Mattuck gives this only as a partial argument, and so do we: it shows what typically happens and where the obstruction comes from, and Section 3.8 shows how to decide a given case.

> **Worked example 3.11: finding where a system becomes singular**
>
> Consider $\begin{bmatrix} 1 & 2 & 1\\ 2 & 1 & 3\\ 3 & 3 & c\end{bmatrix}\mathbf{x} = \mathbf{d}$. Expanding along row 1,
>
> $\det = 1(c - 9) - 2(2c - 9) + 1(6 - 3) = c - 9 - 4c + 18 + 3 = 12 - 3c = 3(4 - c)$.
>
> *For $c \ne 4$* the determinant is non-zero: the system has a unique solution for every $\mathbf{d}$, and the homogeneous system has only $\mathbf{x} = \mathbf{0}$.
>
> *For $c = 4$* the third row is $(3, 3, 4) = (1, 2, 1) + (2, 1, 3)$, the sum of the first two ($r = s = 1$). The homogeneous system has non-trivial solutions: take $\mathbf{a}\times\mathbf{b} = \langle 1, 2, 1\rangle\times\langle 2, 1, 3\rangle = \langle 2\cdot 3 - 1\cdot 1,\ 1\cdot 2 - 1\cdot 3,\ 1\cdot 1 - 2\cdot 2\rangle = \langle 5, -1, -3\rangle$. Check against all three rows: $5 - 2 - 3 = 0$, $10 - 1 - 9 = 0$, $15 - 3 - 12 = 0$. So every $t\langle 5, -1, -3\rangle$ is a solution.
>
> *Inhomogeneous with $c = 4$.* The relation requires $d_3 = d_1 + d_2$. With $\mathbf{d} = (1, 2, 3)$ it holds ($3 = 1 + 2$), so a solution exists: from $x + 2y + z = 1$ and $2x + y + 3z = 2$ with $z = 0$ we get $x = 1$, $y = 0$, and then $3x + 3y + 4z = 3$ checks. So $(1, 0, 0)$ is a solution, and so is $(1, 0, 0) + t\langle 5, -1, -3\rangle$ for every $t$. With $\mathbf{d} = (1, 2, 4)$, however, $4 \ne 3$ and the system is inconsistent: adding the first two equations gives $3x + 3y + 4z = 3$, contradicting the third, which says $4$.

The last part of the example is an instance of a general fact worth proving, because it describes *all* solutions of a consistent singular system.

> **Theorem 3.4 (particular plus homogeneous)**
>
> If $\mathbf{x}_p$ is one solution of $A\mathbf{x} = \mathbf{b}$, then the solutions of $A\mathbf{x} = \mathbf{b}$ are exactly the vectors $\mathbf{x}_p + \mathbf{x}_h$ where $\mathbf{x}_h$ ranges over the solutions of $A\mathbf{x} = \mathbf{0}$.

**Proof.** If $A\mathbf{x}_h = \mathbf{0}$ then $A(\mathbf{x}_p + \mathbf{x}_h) = \mathbf{b} + \mathbf{0} = \mathbf{b}$. Conversely, if $A\mathbf{x} = \mathbf{b}$, put $\mathbf{x}_h = \mathbf{x} - \mathbf{x}_p$; then $A\mathbf{x}_h = \mathbf{b} - \mathbf{b} = \mathbf{0}$ and $\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h$. $\blacksquare$

This is the algebraic form of "if you can find one solution, there are infinitely many" (Lecture 4). The same structure reappears in the theory of linear differential equations, which Mattuck's notes point to but this course does not develop.

## 3.8 Singular systems in practice, and almost-singular ones

### Deciding between "none" and "infinitely many"

Lecture 4 notes that, with the tools developed so far, the determinant alone cannot tell the two singular outcomes apart. If $|A| = 0$, try to solve by elimination (the procedure you know from algebra: subtract multiples of one equation from another). If you end up with the harmless statement $0 = 0$, one equation was redundant and there are infinitely many solutions. If you end up with a contradiction such as $0 = 1$, there are none. In terms of Section 3.7: the right-hand side satisfies the condition $d_3 = r\,d_1 + s\,d_2$ in the first case and violates it in the second.

For two equations in two unknowns the rule can be made explicit. If $\begin{vmatrix} a_1 & b_1\\ a_2 & b_2\end{vmatrix} = 0$ and $a_1 \ne 0$, then the second row is $a_2/a_1$ times the first, so the system $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ is consistent exactly when $c_2 = (a_2/a_1)\,c_1$ (Exercise 14).

> **Worked example 3.12: the two outcomes side by side**
>
> $2x + y = 4$, $4x + 2y = 8$ has the second equation $= 2\times$ the first. Subtracting $2\times$ equation 1 from equation 2 gives $0 = 0$. The solutions are $(x, 4 - 2x)$ for every $x$, a whole line.
>
> $2x + y = 4$, $4x + 2y = 9$ has the same left sides. Subtracting gives $0 = 1$, impossible: parallel lines, no solutions.
>
> In both cases the determinant is $2\cdot 2 - 1\cdot 4 = 0$. Only the right-hand side differs.

### Almost singular: a small determinant

Even when $|A| \ne 0$, trouble arises if $|A|$ is very small. In $A^{-1} = \frac{1}{|A|}\operatorname{adj}A$ the determinant sits in the denominator, so unless the numerator compensates, the entries of $A^{-1}$ are huge and a tiny change in the data produces a large change in $\mathbf{x}$. Mattuck calls such systems **ill-conditioned**.

The geometry is clearest for two lines. A determinant $|A|$ close to zero with entries that are not small means the two rows are almost parallel vectors (they span a thin parallelogram), so the lines are almost parallel. They still meet in one point, but a tiny shift of one line moves that point a long way.

> **Worked example 3.13: a nearly parallel pair of lines**
>
> Take $x + y = 2$ and $x + 1.0001\,y = 2.0001$. The determinant is $1\cdot 1.0001 - 1\cdot 1 = 0.0001$. Subtracting the first equation from the second: $0.0001\,y = 0.0001$, so $y = 1$ and $x = 1$.
>
> Now change the constant of the second equation from $2.0001$ to $2.0002$, a change of $0.0001$ out of about $2$. Then $0.0001\,y = 0.0002$, so $y = 2$ and $x = 0$. The solution moved from $(1, 1)$ to $(0, 2)$, a change of about $1.4$, which is some $14000$ times the change in the data. In terms of the inverse, $A^{-1} = \frac{1}{0.0001}\begin{bmatrix} 1.0001 & -1\\ -1 & 1\end{bmatrix}$ has entries of size $10^4$.

<!-- visual:f3-4 -->

In the figure, both lines of the second equation are drawn; notice how little they differ and how far the crossing point travels along the first line. Numerically, a computer with limited precision faces this problem all the time, because rounding errors play the part of the small shift. Systems like this need special methods, a topic the course only names.

## 3.9 Planes revisited, and distances to planes and lines

### Two ways to describe a plane

Chapter 2 and the notes "Equations of planes" describe a plane by **point-normal form**: a point $P_0$ in the plane and a normal vector $\mathbf{N}$, giving $\mathbf{N}\cdot\overrightarrow{P_0P} = 0$ for every point $P$ of the plane. When we are given three points $P_1, P_2, P_3$ instead, the vectors $\overrightarrow{P_1P_2}$ and $\overrightarrow{P_1P_3}$ lie in the plane, so their cross product is a normal.

> **Worked example 3.14: from three points to an equation**
>
> $P_1 = (1, 0, 2)$, $P_2 = (2, 1, 0)$, $P_3 = (0, 3, 1)$. The vectors in the plane are $\mathbf{u} = \overrightarrow{P_1P_2} = \langle 1, 1, -2\rangle$ and $\mathbf{v} = \overrightarrow{P_1P_3} = \langle -1, 3, -1\rangle$, so
>
> $\mathbf{N} = \mathbf{u}\times\mathbf{v} = \langle 1\cdot(-1) - (-2)\cdot 3,\ (-2)(-1) - 1\cdot(-1),\ 1\cdot 3 - 1\cdot(-1)\rangle = \langle 5, 3, 4\rangle$.
>
> Point-normal form with $P_1$: $5(x - 1) + 3y + 4(z - 2) = 0$, that is $5x + 3y + 4z = 13$. Checks: $P_2$ gives $10 + 3 + 0 = 13$ and $P_3$ gives $0 + 9 + 4 = 13$.

Beyond the course: the same plane has a second description, a **parametric** one. Every point of it can be reached from $P_1$ by adding multiples of the two in-plane vectors,

$$
\mathbf{r}(s, t) = P_1 + s\,\mathbf{u} + t\,\mathbf{v}, \qquad s, t \text{ any real numbers}.
$$

Two parameters are needed because a plane is two-dimensional (a line needs one). The normal-vector form is a *test* ("is this point on the plane?"), the parametric form is a *recipe* ("produce points of the plane"). In the example above, $s = 1$, $t = 0$ gives $P_2$ and $s = 0$, $t = 1$ gives $P_3$. To go back from $\mathbf{N}\cdot\mathbf{x} = d$ to a parametric form you need two non-parallel vectors perpendicular to $\mathbf{N}$ and one point on the plane; for $5x + 3y + 4z = 13$ one can use $(3, -5, 0)$ and $(4, 0, -5)$, whose dot products with $\langle 5, 3, 4\rangle$ are $15 - 15 + 0$ and $20 + 0 - 20$, both zero.

### Distance from a point to a plane

**The problem.** How far is a point $P$ from a plane? "Distance" means the length of the shortest segment, which runs perpendicular to the plane.

Take a point $Q$ on the plane and a normal $\mathbf{N}$. The vector $\overrightarrow{PQ}$ goes from $P$ to $Q$ and makes an angle $\theta$ with the normal direction. Its signed component along $\mathbf{N}$ is $|PQ|\cos\theta$ (Chapter 1: the projection onto $\mathbf{N}$), and the perpendicular drop from $P$ to the plane has exactly the length of that component. If $\theta$ is obtuse the component is negative, so the distance is $|PQ|\,|\cos\theta|$. Hence

$$
d = \left|\overrightarrow{PQ}\cdot\frac{\mathbf{N}}{|\mathbf{N}|}\right| = \frac{|\overrightarrow{PQ}\cdot\mathbf{N}|}{|\mathbf{N}|}.
$$

The absolute value handles the case where $\mathbf{N}$ points away from $P$. Notice that the answer does not depend on which $Q$ we choose, because two points $Q, Q'$ of the plane differ by a vector in the plane, perpendicular to $\mathbf{N}$. If the plane is $\mathbf{N}\cdot\mathbf{x} = d_0$ and $P = (x_0, y_0, z_0)$, then $\overrightarrow{PQ}\cdot\mathbf{N} = d_0 - \mathbf{N}\cdot P$, so

$$
d = \frac{|a x_0 + b y_0 + c z_0 - d_0|}{\sqrt{a^2 + b^2 + c^2}} \qquad\text{for the plane } ax + by + cz = d_0 .
$$

With $P$ the origin this is the formula $|d_0|/|\mathbf{N}|$ of Chapter 2.

> **Worked example 3.15: point to plane**
>
> $P = (2, -1, 3)$ and the plane $2x - 2y + z = 3$, with $\mathbf{N} = \langle 2, -2, 1\rangle$, $|\mathbf{N}| = 3$. The point $Q = (0, 0, 3)$ is on the plane. Then $\overrightarrow{PQ} = \langle -2, 1, 0\rangle$, $\overrightarrow{PQ}\cdot\mathbf{N} = -4 - 2 + 0 = -6$, and $d = |{-6}|/3 = 2$.
>
> The closest point $R$ is $P$ moved against the normal: $R = P - t\mathbf{N}$ with $t = \dfrac{\mathbf{N}\cdot(P - Q)}{|\mathbf{N}|^2} = \dfrac{6}{9} = \dfrac23$, so $R = (2, -1, 3) - \tfrac23\langle 2, -2, 1\rangle = (\tfrac23, \tfrac13, \tfrac73)$.
>
> Checks: $R$ is on the plane, $\tfrac43 - \tfrac23 + \tfrac73 = 3$; and $|PR| = \tfrac23\cdot 3 = 2$.

### Distance from a point to a line

A line through $Q$ with direction $\mathbf{v}$. Now the shortest segment from $P$ meets the line at a right angle at a point $R$. In the right triangle $PQR$, with $\theta$ the angle between $\overrightarrow{QP}$ and $\mathbf{v}$, the side $PR$ is opposite to the angle at $Q$, so $|PR| = |QP|\sin\theta$. Since $|\mathbf{a}\times\mathbf{b}| = |\mathbf{a}||\mathbf{b}|\sin\theta$ (Chapter 2),

$$
d = |QP|\sin\theta = \left|\overrightarrow{QP}\times\frac{\mathbf{v}}{|\mathbf{v}|}\right| = \frac{|\overrightarrow{QP}\times\mathbf{v}|}{|\mathbf{v}|}.
$$

In words, it is the area of the parallelogram spanned by $\overrightarrow{QP}$ and $\mathbf{v}$ divided by its base $|\mathbf{v}|$.

> **Worked example 3.16: point to line**
>
> $P = (5, 2, 1)$ and the line through $Q = (1, 0, 2)$ with $\mathbf{v} = \langle 2, 1, 2\rangle$, $|\mathbf{v}| = 3$. Then $\overrightarrow{QP} = \langle 4, 2, -1\rangle$ and
>
> $\overrightarrow{QP}\times\mathbf{v} = \langle 2\cdot 2 - (-1)\cdot 1,\ (-1)\cdot 2 - 4\cdot 2,\ 4\cdot 1 - 2\cdot 2\rangle = \langle 5, -10, 0\rangle$, with length $\sqrt{125} = 5\sqrt5$.
>
> So $d = 5\sqrt5/3 \approx 3.727$. Independent check by Pythagoras: $|QP|^2 = 21$, the component along $\mathbf{v}$ is $\overrightarrow{QP}\cdot\mathbf{v}/|\mathbf{v}| = 8/3$, and $21 - \tfrac{64}{9} = \tfrac{125}{9} = d^2$.

### Parallel planes and skew lines

Both reduce to what we have. **Parallel planes** $\mathbf{N}\cdot\mathbf{x} = d_1$ and $\mathbf{N}\cdot\mathbf{x} = d_2$ with the same normal: take any point of one plane and find its distance to the other. With the formula above the answer is $|d_1 - d_2|/|\mathbf{N}|$. For $2x - y + 2z = 9$ and $2x - y + 2z = 3$: $|\mathbf{N}| = 3$ and $d = 6/3 = 2$.

**Skew lines** are lines in space that are neither parallel nor intersecting. The notes' method: place each line in a plane so that the two planes are parallel. If the lines have directions $\mathbf{v}_1$, $\mathbf{v}_2$, both planes must have normal $\mathbf{N} = \mathbf{v}_1\times\mathbf{v}_2$ (each plane contains one of the directions, and $\mathbf{N}$ is perpendicular to both). The distance between the lines is the distance between these planes. It cannot be smaller, because every segment from one line to the other joins the two planes. It is not larger either: drop every point of $L_1$ perpendicularly onto the plane of $L_2$; the result is a line in that plane with direction $\mathbf{v}_1$, which is not parallel to $\mathbf{v}_2$, so it crosses $L_2$ at some point $X$. The point of $L_1$ that dropped onto $X$ lies directly above $X$, at exactly the distance between the planes. (The method needs $\mathbf{v}_1\times\mathbf{v}_2 \ne \mathbf{0}$; for parallel lines use the point-to-line distance instead.) If $Q_1$ and $Q_2$ are points on the two lines,

$$
d = \frac{|\overrightarrow{Q_1Q_2}\cdot(\mathbf{v}_1\times\mathbf{v}_2)|}{|\mathbf{v}_1\times\mathbf{v}_2|}.
$$

> **Worked example 3.17: skew lines**
>
> $L_1$ through $Q_1 = (0, 0, 0)$ with $\mathbf{v}_1 = \langle 1, 0, 1\rangle$ and $L_2$ through $Q_2 = (1, 2, 0)$ with $\mathbf{v}_2 = \langle 0, 1, 1\rangle$. Then $\mathbf{N} = \mathbf{v}_1\times\mathbf{v}_2 = \langle 0\cdot 1 - 1\cdot 1,\ 1\cdot 0 - 1\cdot 1,\ 1\cdot 1 - 0\rangle = \langle -1, -1, 1\rangle$ and $|\mathbf{N}| = \sqrt3$. With $\overrightarrow{Q_1Q_2} = \langle 1, 2, 0\rangle$: $\overrightarrow{Q_1Q_2}\cdot\mathbf{N} = -1 - 2 + 0 = -3$, so $d = 3/\sqrt3 = \sqrt3 \approx 1.732$.

The numerator $\overrightarrow{Q_1Q_2}\cdot(\mathbf{v}_1\times\mathbf{v}_2)$ is a triple product, a $3\times3$ determinant. It is zero exactly when the three vectors $\overrightarrow{Q_1Q_2}$, $\mathbf{v}_1$, $\mathbf{v}_2$ are coplanar, which happens when the lines intersect or are parallel. So the *same determinant* that governs three planes in a system also detects whether two lines in space can touch.

<!-- visual:f3-5 -->

The figure shows the two main constructions: on the left the perpendicular from a point to a plane as a projection onto the normal; on the right the perpendicular from a point to a line as the height of a parallelogram. Notice in both that the shortest segment meets the object at a right angle.

## 3.10 Cramer's rule (supplementary)

The lectures of 18.02 do not use Cramer's rule: the supplementary problems that mention it add "We did not cover Cramer's rule in this course". It is included here because it falls straight out of the adjoint formula and gives each unknown separately.

> **Theorem 3.5 (Cramer's rule)**
>
> Let $A$ be $n\times n$ with $|A| \ne 0$. The solution of $A\mathbf{x} = \mathbf{b}$ has $x_i = \dfrac{|A_i|}{|A|}$, where $A_i$ is the matrix $A$ with its $i$-th **column** replaced by $\mathbf{b}$.

**Proof ($3\times3$).** By Theorem 3.1 and the adjoint formula, $\mathbf{x} = \frac{1}{|A|}\operatorname{adj}A\,\mathbf{b}$, so
$$
x_i = \frac{1}{|A|}\sum_{j} A_{ji}\,b_j ,
$$
where $A_{ji}$ are cofactors of $A$. This sum is the cofactor expansion, along column $i$, of the determinant of the matrix whose column $i$ is $\mathbf{b}$: the cofactors of column $i$ do not involve column $i$ itself, so they are the same for $A$ and $A_i$. Hence the sum equals $|A_i|$. $\blacksquare$

For $2\times2$ systems $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ this says $x = \dfrac{c_1b_2 - b_1c_2}{a_1b_2 - b_1a_2}$ and $y = \dfrac{a_1c_2 - c_1a_2}{a_1b_2 - b_1a_2}$.

> **Worked example 3.18: Cramer on the three planes**
>
> Take $x + y + z = 2$, $x - y + 2z = 5$, $2x + y - z = 2$, with $|A| = 7$ (Worked example 3.10).
>
> $x = \dfrac17\begin{vmatrix} 2 & 1 & 1\\ 5 & -1 & 2\\ 2 & 1 & -1\end{vmatrix} = \dfrac{14}{7} = 2$, since $2(1 - 2) - 1(-5 - 4) + 1(5 + 2) = -2 + 9 + 7 = 14$.
>
> The $y$ and $z$ determinants are $-7$ and $7$, giving $y = -1$ and $z = 1$. Check: $2 - 1 + 1 = 2$, $2 + 1 + 2 = 5$, $4 - 1 - 1 = 2$.

Cramer's rule is good for proving things (it shows how the solution depends on the data, and that it breaks down when $|A| = 0$) and for $2\times2$ systems. For solving large systems on a computer it is far too expensive: it needs $n + 1$ determinants.

## 3.11 Exercises

1. **(Computation)** Let $A = \begin{bmatrix} 1 & 2\\ 0 & -1\\ 3 & 1\end{bmatrix}$ and $B = \begin{bmatrix} 2 & -1 & 0\\ 1 & 1 & 4\end{bmatrix}$. Compute $AB$ and $BA$. Find $|BA|$, and find $|AB|$ by expanding along the first row. What do you notice?
2. **(Concept)** $A$ is $2\times3$, $B$ is $3\times4$, $C$ is $4\times2$ and $D$ is $2\times2$. Which of $AB$, $BA$, $CA$, $AD$, $DA$, $ABC$, $CBA$ are defined, and what are the sizes of those that are?
3. **(Computation)** (a) For $N = \begin{bmatrix} 2 & 0 & 5\\ 1 & 3 & -1\\ 4 & 2 & 6\end{bmatrix}$ find a column vector $\mathbf{u}$ with $N\mathbf{u}$ equal to column 2 of $N$ and a row vector $\mathbf{w}$ with $\mathbf{w}N$ equal to row 3 of $N$. (b) Check the determinant law for $G = \begin{bmatrix} 1 & 2\\ 3 & 4\end{bmatrix}$ and $H = \begin{bmatrix} 0 & 1\\ 1 & 1\end{bmatrix}$ by computing $|G|$, $|H|$, $|GH|$ and $|HG|$.
4. **(Computation)** Let $A = \begin{bmatrix} 1 & 2\\ -1 & 1\end{bmatrix}$ and $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$. (a) Find the images of the corners $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$ of the unit square under $A$ and the area of the image. (b) Compute $AR$ and $RA$, find where each sends $\mathbf{i}$, and show that the areas of the images of the unit square are equal.
5. **(Proof)** (a) Let $A$ and $M$ be $n\times n$ with $AM = I$. Prove that $|A| \ne 0$ and $M = A^{-1}$. (b) Prove $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$ for invertible $A$, $B$, $C$. (c) Prove $|A^{-1}| = 1/|A|$.
6. **(Computation)** Find the inverse of $D = \begin{bmatrix} 5 & 2\\ 7 & 3\end{bmatrix}$ and use it to solve $D\mathbf{x} = (1, 2)$ and $D\mathbf{x} = (4, -1)$.
7. **(Computation)** Find $K^{-1}$ for $K = \begin{bmatrix} 2 & 0 & 1\\ 1 & 1 & 0\\ 1 & 2 & 1\end{bmatrix}$ by minors, cofactors, transpose and division. Check your answer through $K\operatorname{adj}K = |K|I$, and solve $K\mathbf{x} = (7, 1, 3)$.
8. **(Application)** A bakery makes three products from flour, sugar and butter. One unit of product 1 uses $(1, 1, 2)$ units of (flour, sugar, butter), product 2 uses $(1, 2, 1)$ and product 3 uses $(2, 1, 1)$. A day's run uses $(7, 9, 8)$ units. (a) Write the system as $A\mathbf{x} = \mathbf{b}$, with the recipes as columns of $A$. (b) Find $A^{-1}$ and the production vector. (c) The recipe of product 3 is changed to $(2, 3, 3)$. Show that $A$ becomes singular, and decide whether the run totals $(7, 9, 8)$ are then possible. For which totals $(b_1, b_2, b_3)$ are they possible? (Adapted from Problem Set 2, Part II, Problem 2.)
9. **(Concept)** Without solving, classify each system by the picture of its three planes (point, line, plane, none) and say why. (a) $x + y + z = 1$, $x + y + z = 2$, $x - y = 0$. (b) $x + y = 2$, $y + z = 3$, $x + z = 3$. (c) $x + y + z = 2$, $2x + 2y + 2z = 4$, $3x + 3y + 3z = 6$. (d) $x - y = 1$, $y - z = 1$, $x - z = 3$.
10. **(Computation)** The planes $x + y + z = 2$, $2x - y + z = 2$, $x - y + 2z = -1$ meet in a point. Find the direction of the line in which the first two meet, a point on it, and the point where it meets the third plane. Confirm that the coefficient of the parameter equals $\det A$.
11. **(Proof)** Suppose $A$ is $n\times n$ and $A\mathbf{x} = \mathbf{b}$ has two different solutions. Show that $|A| = 0$, and that then $A\mathbf{x} = \mathbf{b}$ has infinitely many solutions.
12. **(Computation)** (a) For which $c$ does $x - y + 2z = 0$, $2x + y + z = 0$, $3x + cy + 3z = 0$ have a non-trivial solution? For that $c$ find one by a cross product. (b) For which numbers $c$ does $\begin{bmatrix} 3 & 1\\ 0 & -2\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix} = c\begin{bmatrix} x\\ y\end{bmatrix}$ have a non-trivial solution? Find one for each. (Adapted from the supplementary problems on square systems.)
13. **(Proof)** (Adapted from Problem Set 2, Part II, Problem 1.) Three planes $P_1, P_2, P_3$ intersect in pairs in three lines that are distinct and parallel. (a) Show by a geometric argument that the three normals lie in one plane. (b) Show algebraically that $\det A = 0$, where the rows of $A$ are the normals. (c) Check both with $x = 0$, $y = 0$, $x + y = 1$.
14. **(Proof)** For $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ with $a_1b_2 - a_2b_1 = 0$ and $a_1 \ne 0$, show that the system is consistent if and only if $c_2 = (a_2/a_1)\,c_1$. Apply it to $3x + 6y = 5$, $6x + 12y = k$.
15. **(Computation)** (a) Distance from $P = (1, 2, -1)$ to the plane $2x + y - 2z = 4$. (b) Distance from $P = (3, 1, 0)$ to the line through $(0, 1, 1)$ with direction $\langle 1, 2, 2\rangle$. (c) Distance between the planes $x - 2y + 2z = 1$ and $x - 2y + 2z = 7$. (d) Distance between the line through the origin with direction $\langle 1, 1, 0\rangle$ and the line through $(0, 0, 2)$ with direction $\langle 0, 1, 1\rangle$.
16. **(Computation)** (a) Find the equation of the plane $\mathbf{r}(s,t) = (2, 0, 1) + s\langle 1, 2, 0\rangle + t\langle 0, 1, 3\rangle$. (b) Write the plane $2x - y + 3z = 6$ in parametric form.
17. **(Computation)** Use Cramer's rule to solve $x + y + z = 6$, $x - y + 2z = 5$, $2x + y - z = 1$ for $z$ only, and the $2\times2$ system $3x + 2y = 7$, $x - 4y = -7$ for both unknowns.
18. **(Application)** (Ill-conditioning.) Solve $x + y = 3$, $x + 1.001y = 3.001$. Then change the right-hand constant $3.001$ to $3.002$ and solve again. Compare the size of the change in the data with the size of the change in the solution, and relate it to $A^{-1}$.
19. **(Concept)** True or false? Give a reason or a counterexample. (a) If $A$ and $B$ are invertible $n\times n$ matrices, so is $A + B$. (b) If $A$ is invertible and $AB = 0$, then $B = 0$. (c) If $|A| = 0$, then $A\mathbf{x} = \mathbf{b}$ has no solution for any $\mathbf{b}$. (d) $(A + B)^2 = A^2 + 2AB + B^2$ for all square $A$, $B$.

### Solutions

> **Solution 3.1**
>
> Row by column: $AB = \begin{bmatrix} 1\cdot2 + 2\cdot1 & 1(-1) + 2\cdot1 & 0 + 2\cdot4\\ 0 - 1 & 0 - 1 & 0 - 4\\ 6 + 1 & -3 + 1 & 0 + 4\end{bmatrix} = \begin{bmatrix} 4 & 1 & 8\\ -1 & -1 & -4\\ 7 & -2 & 4\end{bmatrix}$ and $BA = \begin{bmatrix} 2 + 0 + 0 & 4 + 1 + 0\\ 1 + 0 + 12 & 2 - 1 + 4\end{bmatrix} = \begin{bmatrix} 2 & 5\\ 13 & 5\end{bmatrix}$.
>
> $|BA| = 10 - 65 = -55$. Along the first row, $|AB| = 4\big((-1)(4) - (-4)(-2)\big) - 1\big((-1)(4) - (-4)(7)\big) + 8\big((-1)(-2) - (-1)(7)\big) = 4(-12) - 24 + 8\cdot 9 = 0$.
>
> So $|AB| = 0$ although $|BA| \ne 0$. The determinant law does not apply here because $A$ and $B$ are not square. The columns of $AB$ are combinations of only the two columns of $A$, so they lie in one plane and the $3\times3$ matrix has zero volume.

> **Solution 3.2**
>
> A product is defined when columns of the left factor equal rows of the right factor. $AB$: $(2\times3)(3\times4)$, defined, $2\times4$. $BA$: $(3\times4)(2\times3)$, $4\neq2$, not defined. $CA$: $(4\times2)(2\times3)$, defined, $4\times3$. $AD$: $(2\times3)(2\times2)$, $3\ne2$, not defined. $DA$: $(2\times2)(2\times3)$, defined, $2\times3$. $ABC$: $(2\times4)(4\times2)$, defined, $2\times2$. $CBA$: $(4\times2)(3\times4)$, not defined.

> **Solution 3.3**
>
> (a) Multiplying by $\mathbf{u} = (0, 1, 0)$ picks column 2: $N\mathbf{u} = (0, 3, 2)$. Multiplying on the left by $\mathbf{w} = \begin{bmatrix} 0 & 0 & 1\end{bmatrix}$ picks row 3: $\mathbf{w}N = \begin{bmatrix} 4 & 2 & 6\end{bmatrix}$.
>
> (b) $|G| = 4 - 6 = -2$, $|H| = 0 - 1 = -1$. $GH = \begin{bmatrix} 2 & 3\\ 4 & 7\end{bmatrix}$, $|GH| = 14 - 12 = 2 = (-2)(-1)$. $HG = \begin{bmatrix} 3 & 4\\ 4 & 6\end{bmatrix}$, $|HG| = 18 - 16 = 2$. The products $GH$ and $HG$ differ but their determinants agree.

> **Solution 3.4**
>
> (a) $A\mathbf{i} = (1, -1)$, $A(1,1) = (3, 0)$, $A\mathbf{j} = (2, 1)$ and the origin stays at the origin. The image is the parallelogram with corners $(0,0)$, $(1,-1)$, $(3,0)$, $(2,1)$. Its area is $|\det A| = |1 + 2| = 3$ (the shoelace sum $0 + 3 + 3 + 0 = 6$ halved gives the same).
>
> (b) $AR = \begin{bmatrix} 2 & -1\\ 1 & 1\end{bmatrix}$, $RA = \begin{bmatrix} 1 & -1\\ 1 & 2\end{bmatrix}$. $AR\,\mathbf{i} = (2, 1)$: first $R\mathbf{i} = (0, 1)$, then $A(0, 1) = (2, 1)$. $RA\,\mathbf{i} = (1, 1)$: first $A\mathbf{i} = (1, -1)$, then $R(1, -1) = (1, 1)$. The images differ. The areas are $|AR| = 2 + 1 = 3$ and $|RA| = 2 + 1 = 3$, both equal to $|A||R| = 3\cdot1$.

> **Solution 3.5**
>
> (a) $|A||M| = |AM| = |I| = 1$, so $|A| \ne 0$ and $A^{-1}$ exists. Then $M = IM = (A^{-1}A)M = A^{-1}(AM) = A^{-1}I = A^{-1}$.
>
> (b) Multiply: $(ABC)(C^{-1}B^{-1}A^{-1}) = AB(CC^{-1})B^{-1}A^{-1} = A(BB^{-1})A^{-1} = AA^{-1} = I$. By part (a) with $M = C^{-1}B^{-1}A^{-1}$, this is the inverse of $ABC$.
>
> (c) $|A||A^{-1}| = |AA^{-1}| = |I| = 1$, so $|A^{-1}| = 1/|A|$.

> **Solution 3.6**
>
> $|D| = 15 - 14 = 1$, so $D^{-1} = \begin{bmatrix} 3 & -2\\ -7 & 5\end{bmatrix}$. Check: $\begin{bmatrix} 5 & 2\\ 7 & 3\end{bmatrix}\begin{bmatrix} 3 & -2\\ -7 & 5\end{bmatrix} = \begin{bmatrix} 15 - 14 & -10 + 10\\ 21 - 21 & -14 + 15\end{bmatrix} = I$.
>
> $D^{-1}(1, 2) = (3 - 4,\ -7 + 10) = (-1, 3)$. Check: $-5 + 6 = 1$, $-7 + 9 = 2$.
>
> $D^{-1}(4, -1) = (12 + 2,\ -28 - 5) = (14, -33)$. Check: $70 - 66 = 4$, $98 - 99 = -1$.

> **Solution 3.7**
>
> Row 1 expansion: $|K| = 2(1 - 0) - 0 + 1(2 - 1) = 3$. Minors, row by row: $\begin{vmatrix} 1 & 0\\ 2 & 1\end{vmatrix} = 1$, $\begin{vmatrix} 1 & 0\\ 1 & 1\end{vmatrix} = 1$, $\begin{vmatrix} 1 & 1\\ 1 & 2\end{vmatrix} = 1$; $\begin{vmatrix} 0 & 1\\ 2 & 1\end{vmatrix} = -2$, $\begin{vmatrix} 2 & 1\\ 1 & 1\end{vmatrix} = 1$, $\begin{vmatrix} 2 & 0\\ 1 & 2\end{vmatrix} = 4$; $\begin{vmatrix} 0 & 1\\ 1 & 0\end{vmatrix} = -1$, $\begin{vmatrix} 2 & 1\\ 1 & 0\end{vmatrix} = -1$, $\begin{vmatrix} 2 & 0\\ 1 & 1\end{vmatrix} = 2$.
>
> Cofactors (checkerboard): $\begin{bmatrix} 1 & -1 & 1\\ 2 & 1 & -4\\ -1 & 1 & 2\end{bmatrix}$. Transpose: $\operatorname{adj}K = \begin{bmatrix} 1 & 2 & -1\\ -1 & 1 & 1\\ 1 & -4 & 2\end{bmatrix}$, and $K^{-1} = \tfrac13\operatorname{adj}K$.
>
> Check: row 1 of $K$ with the columns of $\operatorname{adj}K$: $(2, 0, 1)\cdot(1, -1, 1) = 3$, $(2, 0, 1)\cdot(2, 1, -4) = 0$, $(2, 0, 1)\cdot(-1, 1, 2) = 0$; the other rows work the same way, giving $K\operatorname{adj}K = 3I$.
>
> $\mathbf{x} = \tfrac13\operatorname{adj}K\,(7, 1, 3) = \tfrac13(7 + 2 - 3,\ -7 + 1 + 3,\ 7 - 4 + 6) = \tfrac13(6, -3, 9) = (2, -1, 3)$. Check: $4 + 0 + 3 = 7$, $2 - 1 = 1$, $2 - 2 + 3 = 3$.

> **Solution 3.8**
>
> (a) $A = \begin{bmatrix} 1 & 1 & 2\\ 1 & 2 & 1\\ 2 & 1 & 1\end{bmatrix}$ (column $j$ is the recipe of product $j$), $\mathbf{x} = (x_1, x_2, x_3)$ the units made, $\mathbf{b} = (7, 9, 8)$.
>
> (b) $|A| = 1(2 - 1) - 1(1 - 2) + 2(1 - 4) = 1 + 1 - 6 = -4$. The cofactor matrix is $\begin{bmatrix} 1 & 1 & -3\\ 1 & -3 & 1\\ -3 & 1 & 1\end{bmatrix}$, which equals its transpose, so $A^{-1} = -\tfrac14\begin{bmatrix} 1 & 1 & -3\\ 1 & -3 & 1\\ -3 & 1 & 1\end{bmatrix}$. Then $\mathbf{x} = A^{-1}\mathbf{b} = -\tfrac14(7 + 9 - 24,\ 7 - 27 + 8,\ -21 + 9 + 8) = -\tfrac14(-8, -12, -4) = (2, 3, 1)$. Check: $2 + 3 + 2 = 7$, $2 + 6 + 1 = 9$, $4 + 3 + 1 = 8$.
>
> (c) The new matrix has columns $(1, 1, 2)$, $(1, 2, 1)$ and $(2, 3, 3)$, that is $A' = \begin{bmatrix} 1 & 1 & 2\\ 1 & 2 & 3\\ 2 & 1 & 3\end{bmatrix}$. Column 3 is the sum of columns 1 and 2, so the new product is just a mixture of the first two, and $|A'| = 1(6 - 3) - 1(3 - 6) + 2(1 - 4) = 3 + 3 - 6 = 0$. The rows satisfy $\text{row 3} = 3\,\text{row 1} - \text{row 2}$.
>
> Totals are possible only if $b_3 = 3b_1 - b_2$. For $(7, 9, 8)$: $3\cdot7 - 9 = 12 \ne 8$, so these totals are impossible. When the condition holds there are infinitely many solutions of the system. (For an actual production run the amounts must also be non-negative, so not every one of those algebraic solutions is a real recipe mix; the condition $b_3 = 3b_1 - b_2$ is necessary, and the non-negativity is a further check.)

> **Solution 3.9**
>
> (a) The first two equations have the same normal and different constants: parallel, distinct planes, so there is no common point (case 4b).
>
> (b) The matrix of the system has rows $(1,1,0)$, $(0,1,1)$, $(1,0,1)$ and $\det = 1(1 - 0) - 1(0 - 1) + 0 = 2 \ne 0$: the planes meet in exactly one point. Adding the equations gives $2(x + y + z) = 8$, so $x + y + z = 4$ and hence $z = 2$, $x = 1$, $y = 1$. Check: $1 + 1 = 2$, $1 + 2 = 3$, $1 + 2 = 3$.
>
> (c) The three equations are multiples of $x + y + z = 2$: the same plane three times, so the solution set is the whole plane (case 3a).
>
> (d) Adding the first two equations gives $x - z = 2$, but the third says $x - z = 3$. The rows satisfy $\text{row 3} = \text{row 1} + \text{row 2}$, so $\det = 0$, and the right-hand sides violate the matching condition $3 = 1 + 1$. No solution. No two normals $\langle1,-1,0\rangle$, $\langle0,1,-1\rangle$, $\langle1,0,-1\rangle$ are parallel, so this is the triangular prism (case 4c).

> **Solution 3.10**
>
> Direction: $\mathbf{d} = \langle 1, 1, 1\rangle\times\langle 2, -1, 1\rangle = \langle 1\cdot1 - 1\cdot(-1),\ 1\cdot2 - 1\cdot1,\ 1\cdot(-1) - 1\cdot2\rangle = \langle 2, 1, -3\rangle$. A point: put $z = 0$ in the first two equations, $x + y = 2$ and $2x - y = 2$, so $x = \tfrac43$, $y = \tfrac23$. The line is $(\tfrac43 + 2t,\ \tfrac23 + t,\ -3t)$.
>
> In the third plane, $x - y + 2z = \tfrac43 + 2t - \tfrac23 - t - 6t = \tfrac23 - 5t = -1$, so $t = \tfrac13$ and the point is $(2, 1, -1)$. Check: $2 + 1 - 1 = 2$, $4 - 1 - 1 = 2$, $2 - 1 - 2 = -1$.
>
> The coefficient of $t$ is $\mathbf{N}_3\cdot\mathbf{d} = \langle 1, -1, 2\rangle\cdot\langle 2, 1, -3\rangle = 2 - 1 - 6 = -5$, and $\det A = 1(-2 + 1) - 1(4 - 1) + 1(-2 + 1) = -1 - 3 - 1 = -5$.

> **Solution 3.11**
>
> Let $\mathbf{x}_1 \ne \mathbf{x}_2$ both solve $A\mathbf{x} = \mathbf{b}$. Then $A(\mathbf{x}_1 - \mathbf{x}_2) = \mathbf{b} - \mathbf{b} = \mathbf{0}$ with $\mathbf{x}_1 - \mathbf{x}_2 \ne \mathbf{0}$. If $|A|$ were non-zero, multiplying by $A^{-1}$ would give $\mathbf{x}_1 - \mathbf{x}_2 = A^{-1}\mathbf{0} = \mathbf{0}$, a contradiction. So $|A| = 0$.
>
> For every number $t$, $A\big(\mathbf{x}_1 + t(\mathbf{x}_2 - \mathbf{x}_1)\big) = \mathbf{b} + t\,\mathbf{0} = \mathbf{b}$, and different values of $t$ give different vectors because $\mathbf{x}_2 - \mathbf{x}_1 \ne \mathbf{0}$. So there are infinitely many solutions.

> **Solution 3.12**
>
> (a) $\det\begin{bmatrix} 1 & -1 & 2\\ 2 & 1 & 1\\ 3 & c & 3\end{bmatrix} = 1(3 - c) + 1(6 - 3) + 2(2c - 3) = 3 - c + 3 + 4c - 6 = 3c$. A non-trivial solution exists exactly when $c = 0$. Then the third row is $(3, 0, 3) = (1, -1, 2) + (2, 1, 1)$. The cross product of the first two rows is $\langle(-1)(1) - 2\cdot1,\ 2\cdot2 - 1\cdot1,\ 1\cdot1 - (-1)\cdot2\rangle = \langle -3, 3, 3\rangle$, so $(-1, 1, 1)$ is a non-trivial solution. Check: $-1 - 1 + 2 = 0$, $-2 + 1 + 1 = 0$, $-3 + 0 + 3 = 0$.
>
> (b) The equation is $(A - cI)\mathbf{x} = \mathbf{0}$ with $A - cI = \begin{bmatrix} 3 - c & 1\\ 0 & -2 - c\end{bmatrix}$. A non-trivial solution exists exactly when $(3 - c)(-2 - c) = 0$, so $c = 3$ or $c = -2$. For $c = 3$ the equations are $y = 0$ and $-5y = 0$, giving $(1, 0)$: indeed $A(1, 0) = (3, 0) = 3(1, 0)$. For $c = -2$: $5x + y = 0$, giving $(1, -5)$: indeed $A(1, -5) = (3 - 5, 10) = (-2, 10) = -2(1, -5)$.

> **Solution 3.13**
>
> (a) Let $\mathbf{d}$ be the common direction of the three lines. The line $L_{12} = P_1\cap P_2$ lies in $P_1$, so $\mathbf{d}$ is parallel to $P_1$ and hence perpendicular to $\mathbf{N}_1$; it also lies in $P_2$, so $\mathbf{d}\perp\mathbf{N}_2$. In the same way $L_{13}$ gives $\mathbf{d}\perp\mathbf{N}_3$. All three normals are perpendicular to the one non-zero vector $\mathbf{d}$, so they lie in the plane through the origin perpendicular to $\mathbf{d}$.
>
> (b) The three conditions say $A\mathbf{d} = \mathbf{0}$, with the normals as rows of $A$ and $\mathbf{d} \ne \mathbf{0}$. If $|A|$ were non-zero, $\mathbf{d} = A^{-1}\mathbf{0} = \mathbf{0}$. So $|A| = 0$, that is $\mathbf{N}_1\cdot(\mathbf{N}_2\times\mathbf{N}_3) = 0$: the normals are coplanar.
>
> (c) The normals $\langle 1,0,0\rangle$, $\langle 0,1,0\rangle$, $\langle 1,1,0\rangle$ lie in the $xy$-plane. The pairwise lines are $x = y = 0$, $x = 0,\ y = 1$ and $x = 1,\ y = 0$, all parallel to $\mathbf{d} = \langle 0, 0, 1\rangle$ and distinct. $A\mathbf{d} = \mathbf{0}$ and $|A| = 1(0 - 0) - 0 + 0 = 0$.

> **Solution 3.14**
>
> If $a_1b_2 - a_2b_1 = 0$ and $a_1 \ne 0$ then $b_2 = a_2b_1/a_1$, so with $m = a_2/a_1$ the left side of equation 2 is $m$ times the left side of equation 1: $a_2x + b_2y = m(a_1x + b_1y)$. If a solution $(x, y)$ exists, then $c_2 = m\,c_1$. Conversely, if $c_2 = m\,c_1$, equation 2 is $m$ times equation 1, so any solution of equation 1 solves both, and equation 1 has solutions, for instance $y = 0$, $x = c_1/a_1$. So the system is consistent exactly when $c_2 = (a_2/a_1)c_1$.
>
> For $3x + 6y = 5$ and $6x + 12y = k$: $\det = 36 - 36 = 0$ and $a_1 = 3$, $a_2/a_1 = 2$. The system is consistent exactly when $k = 2\cdot5 = 10$, and then every point of the line $3x + 6y = 5$ is a solution. For $k \ne 10$ there is none.

> **Solution 3.15**
>
> (a) $\mathbf{N} = \langle 2, 1, -2\rangle$, $|\mathbf{N}| = 3$. $a x_0 + b y_0 + c z_0 - d_0 = 2 + 2 + 2 - 4 = 2$, so $d = 2/3$.
>
> (b) $Q = (0, 1, 1)$, $\mathbf{v} = \langle 1, 2, 2\rangle$, $|\mathbf{v}| = 3$. $\overrightarrow{QP} = \langle 3, 0, -1\rangle$. $\overrightarrow{QP}\times\mathbf{v} = \langle 0\cdot2 - (-1)\cdot2,\ (-1)\cdot1 - 3\cdot2,\ 3\cdot2 - 0\cdot1\rangle = \langle 2, -7, 6\rangle$, of length $\sqrt{4 + 49 + 36} = \sqrt{89}$. So $d = \sqrt{89}/3 \approx 3.145$. Check by Pythagoras: $|QP|^2 = 10$, $\overrightarrow{QP}\cdot\mathbf{v}/|\mathbf{v}| = 1/3$, and $10 - \tfrac19 = \tfrac{89}{9}$.
>
> (c) $\mathbf{N} = \langle 1, -2, 2\rangle$, $|\mathbf{N}| = 3$, and $d = |7 - 1|/3 = 2$.
>
> (d) $\mathbf{N} = \langle 1, 1, 0\rangle\times\langle 0, 1, 1\rangle = \langle 1\cdot1 - 0\cdot1,\ 0\cdot0 - 1\cdot1,\ 1\cdot1 - 1\cdot0\rangle = \langle 1, -1, 1\rangle$, $|\mathbf{N}| = \sqrt3$. With $Q_1 = (0, 0, 0)$, $Q_2 = (0, 0, 2)$: $\overrightarrow{Q_1Q_2}\cdot\mathbf{N} = 2$, so $d = 2/\sqrt3 \approx 1.155$. It is not zero, so the lines do not meet.

> **Solution 3.16**
>
> (a) $\mathbf{N} = \langle 1, 2, 0\rangle\times\langle 0, 1, 3\rangle = \langle 2\cdot3 - 0\cdot1,\ 0\cdot0 - 1\cdot3,\ 1\cdot1 - 2\cdot0\rangle = \langle 6, -3, 1\rangle$. With the point $(2, 0, 1)$: $6(x - 2) - 3y + (z - 1) = 0$, that is $6x - 3y + z = 13$. Checks: $(2, 0, 1)\mapsto 13$; $s = 1$ gives $(3, 2, 1)\mapsto 18 - 6 + 1 = 13$; $t = 1$ gives $(2, 1, 4)\mapsto 12 - 3 + 4 = 13$.
>
> (b) $(3, 0, 0)$ is on the plane. Vectors perpendicular to $\langle 2, -1, 3\rangle$: $\langle 1, 2, 0\rangle$ ($2 - 2 + 0 = 0$) and $\langle 0, 3, 1\rangle$ ($0 - 3 + 3 = 0$). They are not parallel. So $\mathbf{r}(s, t) = (3, 0, 0) + s\langle 1, 2, 0\rangle + t\langle 0, 3, 1\rangle$. Check with $s = t = 1$: $(4, 5, 1)$ gives $8 - 5 + 3 = 6$.

> **Solution 3.17**
>
> $|A| = 7$. Replacing column 3 by $\mathbf{b} = (6, 5, 1)$: $\begin{vmatrix} 1 & 1 & 6\\ 1 & -1 & 5\\ 2 & 1 & 1\end{vmatrix} = 1(-1 - 5) - 1(1 - 10) + 6(1 + 2) = -6 + 9 + 18 = 21$, so $z = 21/7 = 3$.
>
> For the $2\times2$ system $|A| = 3(-4) - 2\cdot1 = -14$. $x = \dfrac{7(-4) - 2(-7)}{-14} = \dfrac{-14}{-14} = 1$ and $y = \dfrac{3(-7) - 7\cdot1}{-14} = \dfrac{-28}{-14} = 2$. Check: $3 + 4 = 7$, $1 - 8 = -7$.

> **Solution 3.18**
>
> First system: subtracting the equations gives $0.001y = 0.001$, so $y = 1$, $x = 2$. Second system (constant $3.002$): $0.001y = 0.002$, so $y = 2$, $x = 1$.
>
> The data changed by $0.001$ (about $0.03\%$ of $3$), and the solution moved from $(2, 1)$ to $(1, 2)$, a displacement of length $\sqrt2 \approx 1.414$, about $1414$ times the change in the data.
>
> Here $|A| = 1.001 - 1 = 0.001$ and $A^{-1} = \dfrac{1}{0.001}\begin{bmatrix} 1.001 & -1\\ -1 & 1\end{bmatrix} = \begin{bmatrix} 1001 & -1000\\ -1000 & 1000\end{bmatrix}$. The change in the solution is $A^{-1}(0, 0.001) = (-1, 1)$. The large entries of $A^{-1}$, caused by the small determinant, are what magnify the change.

> **Solution 3.19**
>
> (a) False. $A = I$ and $B = -I$ are invertible but $A + B = 0$ is not.
>
> (b) True. Multiply $AB = 0$ on the left by $A^{-1}$: $B = A^{-1}0 = 0$.
>
> (c) False. $A\mathbf{x} = \mathbf{0}$ always has the solution $\mathbf{x} = \mathbf{0}$; and for $2x + y = 4$, $4x + 2y = 8$ (with $|A| = 0$) there are infinitely many solutions.
>
> (d) False. $(A + B)^2 = A^2 + AB + BA + B^2$, which equals $A^2 + 2AB + B^2$ only if $AB = BA$. With $E$ and $F$ of Worked example 3.3: $(E + F)^2 = \begin{bmatrix} 3 & 5\\ 5 & 7\end{bmatrix}^2 = \begin{bmatrix} 34 & 50\\ 50 & 74\end{bmatrix}$, while $E^2 + 2EF + F^2 = \begin{bmatrix} 7 & 4\\ 12 & 7\end{bmatrix} + \begin{bmatrix} 8 & 26\\ 14 & 44\end{bmatrix} + \begin{bmatrix} 9 & 24\\ 12 & 33\end{bmatrix} = \begin{bmatrix} 24 & 54\\ 38 & 84\end{bmatrix}$.

## 3.12 Summary

A matrix is a table of numbers whose product with a column vector turns the coefficient rows of a linear system into one equation, $A\mathbf{x} = \mathbf{b}$. The product $AB$ is built from dot products of rows with columns; it is associative and distributive but not commutative, and it represents "first $B$, then $A$". Geometrically, a $2\times2$ matrix sends the unit square to a parallelogram whose area is $|\det A|$, and determinants multiply under composition.

A square matrix has an inverse exactly when its determinant is not zero. For $2\times2$ and $3\times3$ matrices, $A^{-1} = \frac{1}{|A|}\operatorname{adj}A$, found by minors, checkerboard signs, transposition and division. When $|A| \ne 0$, $A\mathbf{x} = \mathbf{b}$ has exactly one solution $\mathbf{x} = A^{-1}\mathbf{b}$, with $A^{-1}$ on the left, for every $\mathbf{b}$. When $|A| = 0$ the system has no solution or infinitely many, depending on $\mathbf{b}$, and $A\mathbf{x} = \mathbf{0}$ has non-trivial solutions.

Geometrically each equation is a plane, whose normal is a row of $A$. Three planes meet in one point exactly when the normals are not coplanar, which is the statement $\det A = \mathbf{N}_3\cdot(\mathbf{N}_1\times\mathbf{N}_2) \ne 0$.

What to remember:

- $(AB)\mathbf{x} = A(B\mathbf{x})$, and $(AB)^{-1} = B^{-1}A^{-1}$, $|AB| = |A||B|$, $AB \ne BA$ in general.
- $A^{-1}$ exists $\iff |A| \ne 0$; then $A\mathbf{x} = \mathbf{b}$ has the unique solution $A^{-1}\mathbf{b}$.
- A linear system has $0$, $1$ or infinitely many solutions, never exactly two; all solutions of a consistent system are $\mathbf{x}_p + \mathbf{x}_h$.
- $A\mathbf{x} = \mathbf{0}$ has a non-trivial solution $\iff |A| = 0$; for a $3\times3$ matrix a non-trivial solution is the cross product of two non-parallel rows.
- Distances: point to plane $|\overrightarrow{PQ}\cdot\mathbf{N}|/|\mathbf{N}|$; point to line $|\overrightarrow{QP}\times\mathbf{v}|/|\mathbf{v}|$; skew lines $|\overrightarrow{Q_1Q_2}\cdot(\mathbf{v}_1\times\mathbf{v}_2)|/|\mathbf{v}_1\times\mathbf{v}_2|$.
- A small non-zero determinant makes a system ill-conditioned: solutions are very sensitive to the data.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- Lecture 3 video transcript, 18.02 Fall 2007 (Denis Auroux): matrix notation, the row-by-column product, the identity, composition of transformations, the rotation matrix, the inverse and the minors, cofactors, adjoint recipe. Lecture 4 transcript: three planes and their intersections, no solution, one solution or infinitely many, the homogeneous case and the coplanar normals. Lecture 5 transcript was consulted for context only.
- 18.02SC Mattuck Notes: Matrices 1 (Matrix Algebra), Matrices 2 (Solving Square Systems; Inverse Matrices) and Matrices 3 (Homogeneous and Inhomogeneous Systems); 18.02SC Notes: Meaning of matrix multiplication, Geometry of linear systems of equations, Equations of planes, and Distances to planes and lines.
- Recitations on matrix multiplication, matrix inverses, linear systems and planes (Recitations 8, 9, 10, 11 and 12 transcripts), in particular the recitation on a parameter $c$ in a $3\times3$ system and the one on reusing $A^{-1}$ for several right-hand sides.
- Problems and solutions: Matrix multiplication, Meaning of matrix multiplication, Matrix inverses, Solutions to linear systems, Geometry of systems of equations, Distances to planes and lines. Problem Set 2 (Part II, Problems 1 and 2). 18.02SC Supplementary Problems on square systems (Cramer's rule is there marked as not covered in the course; supplementary).
- OCW course pages: Sessions 9 to 14 and Problem Set 2.

Exercises 8 and 13 are adapted from Problem Set 2, Part II, Problems 2 and 1, and Exercise 12 follows the problem types of the supplementary problems on square systems; the numbers and all solutions are the author's. Sections 3.9 (parametric form of a plane, the derivations of the distance formulas beyond the notes' examples) and 3.10 (Cramer's rule, from the supplementary problems), the ill-conditioning computation in Worked example 3.13 and the catalogue examples in Section 3.6 are the author's work and go beyond the course's own presentation.
