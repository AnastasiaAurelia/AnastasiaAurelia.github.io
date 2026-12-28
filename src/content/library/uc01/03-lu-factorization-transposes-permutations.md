## 3.1 One matrix, many right-hand sides

In practice a matrix is rarely used only once. An engineer models a bridge by a matrix $K$ that describes how its parts are joined, and a load vector $\mathbf{f}$ that describes the forces on it; the displacements $\mathbf{x}$ solve $K\mathbf{x} = \mathbf{f}$. During design the same bridge is checked under many load cases: traffic, wind from two directions, snow, a heavy truck at different positions. The matrix stays the same; only the right-hand side changes. The same pattern appears in circuit simulation (one circuit, many input signals), in computer graphics, and in statistics.

Chapter 2 solved $A\mathbf{x} = \mathbf{b}$ by elimination. If we started elimination afresh for every new $\mathbf{b}$, we would repeat the expensive part, the work on $A$, again and again. Notice, though, that the multipliers and pivots depend only on $A$, never on $\mathbf{b}$. So the right move is to record what elimination does to $A$ once, in a form that can be replayed cheaply on any $\mathbf{b}$.

That record is the factorization $A = LU$: a lower triangular matrix $L$ that stores the multipliers, times the upper triangular matrix $U$ that elimination produces. In Lecture 4 Strang calls $A = LU$ the most basic factorization of a matrix, and he makes the economics concrete: the work on $A$ grows like $n^3$, while each new right-hand side costs only about $n^2$. This chapter derives the factorization, proves that the multipliers land in $L$ untouched, counts the cost exactly, and then handles row exchanges ($PA = LU$). Along the way we need two new tools that Lectures 4 and 5 develop: the transpose of a matrix and the permutation matrices. The chapter ends with symmetric matrices, which Strang calls perhaps the best matrices of all.

A useful picture: elimination is a sequence of moves, and $L$ is the logbook in which every move is written down, so that the same moves can be replayed later on any right-hand side. The picture has a limit. A logbook records moves in the order they happened, and you might expect that turning the log into a single matrix would mean combining the moves, with new numbers appearing, as happened for the product $E$ in Chapter 2. The surprise of Section 3.2 is that no combining is needed: the multipliers go into $L$ exactly as they were used, and replaying them on a new right-hand side is a single triangular solve.

## 3.2 From EA = U to A = LU

### The 2 by 2 case

Take the matrix from the elimination figure of Chapter 2,

$$
A = \begin{bmatrix} 2 & 1\\ 6 & 8\end{bmatrix} .
$$

The multiplier is $\ell_{21} = 6/2 = 3$, so elimination is a single step $E_{21}A = U$:

$$
\begin{bmatrix} 1 & 0\\ -3 & 1\end{bmatrix}\begin{bmatrix} 2 & 1\\ 6 & 8\end{bmatrix} = \begin{bmatrix} 2 & 1\\ 0 & 5\end{bmatrix} = U .
$$

We want $A$ on its own, so multiply both sides on the left by $E_{21}^{-1}$, which adds back 3 times row 1 (Section 2.5):

$$
A = E_{21}^{-1}U = \begin{bmatrix} 1 & 0\\ 3 & 1\end{bmatrix}\begin{bmatrix} 2 & 1\\ 0 & 5\end{bmatrix} = LU .
$$

Check: row 2 of $LU$ is $3(2, 1) + 1(0, 5) = (6, 8)$. The matrix $L$ is *lower triangular* (zeros above the diagonal), with 1s on its diagonal and the multiplier 3 below. The matrix $U$ is *upper triangular*, with the pivots 2 and 5 on its diagonal. Strang notes in Lecture 4 that in the 2 by 2 case the only difference between $E$ and $L$ is the sign of the multiplier. The 3 by 3 case shows that there is more to it.

### Three by three: why the inverses are better

For a 3 by 3 matrix with no row exchanges, elimination is $E_{32}E_{31}E_{21}A = U$. To move the three matrices to the other side, multiply on the left by their inverses, in reverse order (the product rule of Section 2.8):

$$
A = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}\,U = LU .
$$

Each inverse is easy: it adds back what its step subtracted. But why should the product of the inverses be nicer than the product $E = E_{32}E_{31}E_{21}$ itself? Chapter 2 computed $E$ for the matrix

$$
A = \begin{bmatrix} 2 & 1 & 1\\ 4 & 5 & 3\\ -2 & 5 & 6\end{bmatrix}, \qquad \ell_{21} = 2,\quad \ell_{31} = -1,\quad \ell_{32} = 2, \qquad E = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 5 & -2 & 1\end{bmatrix} .
$$

The corner entry 5 is not a multiplier: it mixes $-\ell_{31} = 1$ with the product $\ell_{32}\ell_{21} = 4$, because row 1 affected row 3 both directly and through row 2. (Lecture 4 makes exactly this point with a corner entry of 10.) Now look at the product of the inverses, built one row operation at a time.

- $E_{32}^{-1}$ is the identity with $+\ell_{32} = 2$ in position (3, 2).
- $E_{31}^{-1}E_{32}^{-1}$: multiplying on the left by $E_{31}^{-1}$ adds $\ell_{31}$ times row 1 to row 3. Row 1 of $E_{32}^{-1}$ is $(1, 0, 0)$, so row 3 becomes $(0, 2, 1) + \ell_{31}(1, 0, 0) = (-1, 2, 1)$.
- $E_{21}^{-1}(\cdots)$: adds $\ell_{21}$ times row 1 to row 2. Row 1 is still $(1, 0, 0)$, so row 2 becomes $(0, 1, 0) + 2(1, 0, 0) = (2, 1, 0)$.

Each of these operations adds a multiple of row 1, and row 1 is still the untouched row $(1, 0, 0)$ of the identity. So each multiplier is simply copied into its own position, and no products of multipliers can appear. (For larger matrices the same thing happens: the row being added is always a row that has not been changed yet. The general proof comes below.)

$$
L = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1} = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ -1 & 2 & 1\end{bmatrix} = \begin{bmatrix} 1 & 0 & 0\\ \ell_{21} & 1 & 0\\ \ell_{31} & \ell_{32} & 1\end{bmatrix} .
$$

The multipliers sit in $L$ exactly where they were used. Compare $E$: there, $E_{32}$ acts last and subtracts 2 times row 2 of $E_{31}E_{21}$, which is $(-2, 1, 0)$ and already contains a multiplier; that is how the product $\ell_{32}\ell_{21}$ leaks into the corner. Check the factorization: row 3 of $LU$ is $-1(2, 1, 1) + 2(0, 3, 1) + 1(0, 0, 5) = (-2, 5, 6)$, the third row of $A$.

> **Key idea: A = LU**
>
> If elimination needs no row exchanges, then $A = LU$. The matrix $U$ is the upper triangular result of elimination, with the pivots on its diagonal. The matrix $L$ is lower triangular with 1s on its diagonal, and below the diagonal it holds the multipliers: $L_{ij} = \ell_{ij}$, the multiple of pivot row $j$ that was subtracted from row $i$. Nothing has to be computed to find $L$; it only has to be written down.

Strang draws a practical consequence in Lecture 4: done carefully, you can throw $A$ away as you create $L$ and $U$. When row $i$ has been finished, its new version is row $i$ of $U$, and the multipliers used on it are row $i$ of $L$; both must be saved, and nothing else about $A$ is needed again.

### Why L always holds the multipliers

The row-operation argument above is convincing for 3 by 3. Here is a proof for every size, still assuming that no zero appears in a pivot position, built on the fourth way of multiplying matrices from Chapter 2: a product $LU$ is the sum of (column $k$ of $L$) times (row $k$ of $U$). This argument follows ZoomNotes, Section 2.5.

Elimination works on one column at a time. At the first stage the pivot row is row 1 of $A$; call it $\mathbf{u}_1^{\mathsf T}$, since it is also the first row of $U$. (The superscript T marks a row vector; Section 3.5 explains it properly as the transpose of a column.) For each $i > 1$, elimination replaces row $i$ by (row $i$) $-\ \ell_{i1}\mathbf{u}_1^{\mathsf T}$. Put the numbers $1, \ell_{21}, \ldots, \ell_{n1}$ into a column $\boldsymbol{\ell}_1$ (the first column of $L$). Then the column-times-row matrix $\boldsymbol{\ell}_1\mathbf{u}_1^{\mathsf T}$ has row $i$ equal to $\ell_{i1}\mathbf{u}_1^{\mathsf T}$, and its first row is $\mathbf{u}_1^{\mathsf T}$ itself. So

$$
A_2 = A - \boldsymbol{\ell}_1\mathbf{u}_1^{\mathsf T}
$$

is exactly the matrix after the first stage of elimination, except that its first row has been reduced to zero as well. Its first column is also zero, because that is what the multipliers were chosen to do. The second stage does the same thing to $A_2$: its row 2 is the second pivot row $\mathbf{u}_2^{\mathsf T}$ (the second row of $U$), the column $\boldsymbol{\ell}_2 = (0, 1, \ell_{32}, \ldots, \ell_{n2})$ is the second column of $L$, and $A_3 = A_2 - \boldsymbol{\ell}_2\mathbf{u}_2^{\mathsf T}$ is zero in its first two rows and columns. After $n$ stages nothing is left:

$$
A = \boldsymbol{\ell}_1\mathbf{u}_1^{\mathsf T} + \boldsymbol{\ell}_2\mathbf{u}_2^{\mathsf T} + \cdots + \boldsymbol{\ell}_n\mathbf{u}_n^{\mathsf T} = \begin{bmatrix} \boldsymbol{\ell}_1 & \cdots & \boldsymbol{\ell}_n\end{bmatrix}\begin{bmatrix} \mathbf{u}_1^{\mathsf T}\\ \vdots\\ \mathbf{u}_n^{\mathsf T}\end{bmatrix} = LU .
$$

The last equality is the column-times-row rule. Column $k$ of $L$ begins with $k - 1$ zeros and then a 1, so $L$ is lower triangular with unit diagonal; row $k$ of $U$ begins with $k - 1$ zeros, so $U$ is upper triangular. ∎

For our 3 by 3 example the three layers are

$$
\begin{bmatrix} 1\\ 2\\ -1\end{bmatrix}\begin{bmatrix} 2 & 1 & 1\end{bmatrix} = \begin{bmatrix} 2 & 1 & 1\\ 4 & 2 & 2\\ -2 & -1 & -1\end{bmatrix}, \quad
\begin{bmatrix} 0\\ 1\\ 2\end{bmatrix}\begin{bmatrix} 0 & 3 & 1\end{bmatrix} = \begin{bmatrix} 0 & 0 & 0\\ 0 & 3 & 1\\ 0 & 6 & 2\end{bmatrix}, \quad
\begin{bmatrix} 0\\ 0\\ 1\end{bmatrix}\begin{bmatrix} 0 & 0 & 5\end{bmatrix} = \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 5\end{bmatrix},
$$

and they add up to $A$. The figure below shows the three layers. Notice how the nonzero part shrinks from 3 by 3 to 2 by 2 to 1 by 1: each stage of elimination removes one layer and leaves a smaller problem, which is the whole reason $L$ and $U$ come out triangular.

<!-- visual:f3-1 -->

### A = LDU, and why the factors are unique

$L$ has 1s on its diagonal while $U$ has the pivots there. Lecture 4 shows how to make the two factors look alike: divide each row of $U$ by its pivot and collect the pivots in a diagonal matrix $D$. For the 2 by 2 example,

$$
A = \begin{bmatrix} 1 & 0\\ 3 & 1\end{bmatrix}\begin{bmatrix} 2 & 0\\ 0 & 5\end{bmatrix}\begin{bmatrix} 1 & \tfrac12\\ 0 & 1\end{bmatrix} = LDU .
$$

(From here on, in $A = LDU$ the letter $U$ denotes the upper triangular factor with 1s on its diagonal.) For the 3 by 3 example, $D = \operatorname{diag}(2, 3, 5)$ and the new $U$ has rows $(1, \tfrac12, \tfrac12)$, $(0, 1, \tfrac13)$, $(0, 0, 1)$.

> **Theorem 3.1 (the LDU factors are unique)**
>
> Suppose $A = L_1D_1U_1 = L_2D_2U_2$, where each $L$ is lower triangular with unit diagonal, each $U$ is upper triangular with unit diagonal, and each $D$ is diagonal with nonzero diagonal entries. Then $L_1 = L_2$, $D_1 = D_2$ and $U_1 = U_2$.

The proof (adapted from Problem Set 2) needs two small facts about triangular matrices. **Fact 1:** the product of two lower triangular matrices is lower triangular, and its diagonal entries are the products of the diagonal entries. Indeed $(LM)_{ij} = \sum_k l_{ik}m_{kj}$; when $i < j$, every term has either $k > i$ (so $l_{ik} = 0$) or $k \le i < j$ (so $m_{kj} = 0$), and when $i = j$ only the term $k = i$ survives. **Fact 2:** the inverse of a lower triangular matrix with unit diagonal is lower triangular with unit diagonal. It is lower triangular by Section 2.10, and by Fact 1 the diagonal of $LL^{-1} = I$ consists of the products $l_{ii}(L^{-1})_{ii} = (L^{-1})_{ii}$, which must be 1. The same facts hold for upper triangular matrices.

**Proof.** Multiply $L_1D_1U_1 = L_2D_2U_2$ on the left by $L_2^{-1}$ and on the right by $U_1^{-1}$:

$$
L_2^{-1}L_1D_1 = D_2U_2U_1^{-1} .
$$

By the two facts the left side is lower triangular and the right side is upper triangular. A matrix that is both is diagonal, so both sides are diagonal. Now $L_2^{-1}L_1$ is lower triangular with unit diagonal, and $L_2^{-1}L_1 = (\text{diagonal})\,D_1^{-1}$ is diagonal; a diagonal matrix with 1s on its diagonal is $I$. So $L_2^{-1}L_1 = I$, that is $L_1 = L_2$. In the same way $U_2U_1^{-1} = I$, so $U_1 = U_2$. The equation now reads $D_1 = D_2$. ∎

Uniqueness means that $L$, $D$ and $U$ are genuine properties of $A$, not accidents of how we computed them. Section 3.8 uses this to show that symmetric matrices factor as $LDL^{\mathsf T}$.

> **Warning: A = LU needs the right row order**
>
> The derivation above needs elimination to meet no zero in a pivot position, and without that condition $A = LU$ (with $L$ having unit diagonal) can fail to exist at all. For $A = \begin{bmatrix} 0 & 1\\ 2 & 3\end{bmatrix}$ it is impossible: the (1, 1) entry of $LU$ is $1\cdot u_{11}$, so $u_{11} = 0$, and then the (2, 1) entry $\ell_{21}u_{11}$ would be 0 instead of 2. Section 3.7 repairs this by reordering the rows first: $PA = LU$. (A zero in the very last pivot position does no harm to the factorization: $A = LU$ still holds, with a 0 at the end of the diagonal of $U$; the matrix is then singular.)

## 3.3 Solving A x = b with L and U

Once $A = LU$ is known, the system $A\mathbf{x} = \mathbf{b}$ reads $L(U\mathbf{x}) = \mathbf{b}$. Give the unknown vector $U\mathbf{x}$ a name, $\mathbf{c}$, and solve in two triangular steps:

$$
L\mathbf{c} = \mathbf{b} \quad\text{(forward substitution)}, \qquad U\mathbf{x} = \mathbf{c} \quad\text{(back substitution)} .
$$

Forward substitution solves the lower triangular system from the top down: $c_1 = b_1$, and $c_i = b_i - \sum_{j<i}\ell_{ij}c_j$ for $i = 2, \ldots, n$ (no division is needed, because $L$ has 1s on its diagonal). This is no new idea. It is precisely what forward elimination did to the right-hand side in Chapter 2: $\mathbf{c} = L^{-1}\mathbf{b} = E\mathbf{b}$. The factorization simply lets us apply it later, to right-hand sides that were not known when $A$ was factored.

> **Worked example 3.1: two right-hand sides, one factorization**
>
> Use $L = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ -1 & 2 & 1\end{bmatrix}$ and $U = \begin{bmatrix} 2 & 1 & 1\\ 0 & 3 & 1\\ 0 & 0 & 5\end{bmatrix}$ from Section 3.2.
>
> First right-hand side $\mathbf{b} = (3, 5, 5)$. Forward: $c_1 = 3$; $c_2 = 5 - 2\cdot 3 = -1$; $c_3 = 5 - (-1)\cdot 3 - 2\cdot(-1) = 10$. Back: $5x_3 = 10$ gives $x_3 = 2$; $3x_2 + 2 = -1$ gives $x_2 = -1$; $2x_1 - 1 + 2 = 3$ gives $x_1 = 1$. So $\mathbf{x} = (1, -1, 2)$, as in Chapter 2, and $\mathbf{c} = (3, -1, 10)$ is the same $\mathbf{c}$ that elimination produced there.
>
> A new right-hand side $\mathbf{b}' = (2, 6, -3)$ arrives. No elimination on $A$ is repeated. Forward: $c_1 = 2$; $c_2 = 6 - 2\cdot 2 = 2$; $c_3 = -3 - (-1)\cdot 2 - 2\cdot 2 = -5$. Back: $5x_3 = -5$ gives $x_3 = -1$; $3x_2 - 1 = 2$ gives $x_2 = 1$; $2x_1 + 1 - 1 = 2$ gives $x_1 = 1$. So $\mathbf{x}' = (1, 1, -1)$.
>
> Check: $A\mathbf{x}' = (2 + 1 - 1,\ 4 + 5 - 3,\ -2 + 5 - 6) = (2, 6, -3)$.

## 3.4 What elimination costs

### Counting operations

How long does elimination take on an $n$ by $n$ matrix? Lecture 4 asks whether doubling $n$ doubles the work, quadruples it, multiplies it by eight, or worse. We count, as Strang does, one **operation** as one multiplication followed by one subtraction (the step "subtract $\ell$ times this entry from that entry"), and we keep the divisions that produce the multipliers separate. We assume the matrix has no zeros that could be skipped.

Consider stage $k$, the stage that uses pivot $k$. Below the pivot there are $n - k$ rows. For each of them we divide once to get its multiplier, and then update its entries in columns $k + 1$ to $n$: that is $n - k$ multiply-subtract operations. (The entry in column $k$ itself becomes zero by design and need not be computed.) So stage $k$ costs $(n - k)^2$ operations and $n - k$ divisions. The stages run from $k = 1$ to $k = n - 1$; writing $j = n - k$, the total number of operations on $A$ is

$$
(n - 1)^2 + (n - 2)^2 + \cdots + 2^2 + 1^2 = \sum_{j=1}^{n-1} j^2 = \frac{(n - 1)\,n\,(2n - 1)}{6}
$$

and the number of divisions is $\sum_{j=1}^{n-1} j = \tfrac{n(n - 1)}{2}$, which is much smaller. Strang counts a little more generously, as if each stage changed the whole remaining square, and gets $n^2 + (n - 1)^2 + \cdots + 1^2$; both counts have the same size for large $n$, which is what matters.

### The sum of the squares

> **Theorem 3.2 (sum of squares)**
>
> For every whole number $m \ge 1$, $1^2 + 2^2 + \cdots + m^2 = \dfrac{m(m + 1)(2m + 1)}{6}$.

**Proof by induction.** For $m = 1$ both sides equal 1. Suppose the formula holds for some $m$. Adding the next square,

$$
\frac{m(m + 1)(2m + 1)}{6} + (m + 1)^2 = \frac{(m + 1)\big(m(2m + 1) + 6(m + 1)\big)}{6} = \frac{(m + 1)(2m^2 + 7m + 6)}{6} = \frac{(m + 1)(m + 2)(2m + 3)}{6},
$$

which is the formula with $m + 1$ in place of $m$. So it holds for every $m$. ∎ (Induction works like a row of dominoes: the first one falls, and each falling domino knocks over the next.)

With $m = n - 1$ the elimination count is $\frac{(n - 1)n(2n - 1)}{6} = \frac{n^3}{3} - \frac{n^2}{2} + \frac{n}{6}$. For large $n$ the first term dominates, so **elimination on an $n$ by $n$ matrix costs about $n^3/3$ operations**. Doubling $n$ multiplies the work by about 8.

Where does the $\tfrac13$ come from? Strang allows himself a moment of calculus in Lecture 4: adding up $j^2$ is like integrating $x^2$, and $\int_0^n x^2\,dx = n^3/3$. The figure shows it. The bars have heights $1^2, 2^2, \ldots, 9^2$, the costs of the stages of a 10 by 10 elimination; their total area is $285$. The curve is $y = x^2$, whose area from 0 to 10 is $1000/3 \approx 333.3$. The bars fill most of the region under the curve, and the uncovered slivers become a smaller and smaller fraction as $n$ grows: the ratio of the exact count to $n^3/3$ is 0.855 for $n = 10$, 0.985 for $n = 100$ and 0.9985 for $n = 1000$. Exercise 7 turns the picture into a proof.

<!-- visual:f3-2 -->

### The cost of each right-hand side

The right-hand side is cheap. Forward substitution with $L$ uses $0 + 1 + \cdots + (n - 1) = \tfrac{n(n - 1)}{2}$ operations, and back substitution with $U$ uses another $\tfrac{n(n - 1)}{2}$ operations plus $n$ divisions by the pivots. In total about $n^2$ per right-hand side, as Strang states. This is the payoff of the factorization: pay about $n^3/3$ once for $L$ and $U$, then about $n^2$ for each of as many right-hand sides as you like.

| $n$ | operations on $A$ | $n^3/3$ | operations per right-hand side (plus $n$ divisions) |
|---|---|---|---|
| 10 | 285 | 333 | 90 |
| 100 | 328,350 | 333,333 | 9,900 |
| 1,000 | 332,833,500 | 333,333,333 | 999,000 |
| 10,000 | 333,283,335,000 | 333,333,333,333 | 99,990,000 |

To get a feeling for the sizes, assume (purely for illustration) a computer that performs $10^9$ operations per second. Then factoring a 10,000 by 10,000 matrix takes about 333 seconds, between five and six minutes, while each further right-hand side takes about a tenth of a second.

### Two refinements

**Computing the inverse costs more.** Suppose we want all of $A^{-1}$, as Gauss–Jordan produces it. Organised efficiently (factor $A = LU$, then solve $L\mathbf{c} = \mathbf{e}_j$ and $U\mathbf{x} = \mathbf{c}$ for each column $\mathbf{e}_j$ of $I$, skipping the leading zeros of $\mathbf{e}_j$), the count is $\tfrac{(n-1)n(2n-1)}{6}$ for the factorization, $\tfrac{(n-1)n(n+1)}{6}$ for the forward substitutions and $n\cdot\tfrac{n(n-1)}{2}$ for the back substitutions. These add up to exactly $n^3 - n^2$ operations, about $n^3$: three times the cost of $L$ and $U$. Afterwards, $A^{-1}\mathbf{b}$ costs $n^2$ per right-hand side, no better than using $L$ and $U$. This is why ZoomNotes warns that computing $A^{-1}$ is not an efficient way to solve $A\mathbf{x} = \mathbf{b}$.

**Zeros in the right places make elimination fast.** Strang's count assumes that the matrix has no zeros; as he notes, a matrix with many zeros in good places needs far fewer operations. Many matrices in applications are *banded*: their nonzero entries lie near the diagonal. The most famous example is the second-difference matrix $K$, with 2 on the diagonal and $-1$ just above and below it (it describes, for instance, a chain of springs). For the 4 by 4 case,

$$
K = \begin{bmatrix} 2 & -1 & 0 & 0\\ -1 & 2 & -1 & 0\\ 0 & -1 & 2 & -1\\ 0 & 0 & -1 & 2\end{bmatrix}
= \begin{bmatrix} 1 & 0 & 0 & 0\\ -\tfrac12 & 1 & 0 & 0\\ 0 & -\tfrac23 & 1 & 0\\ 0 & 0 & -\tfrac34 & 1\end{bmatrix}
\begin{bmatrix} 2 & -1 & 0 & 0\\ 0 & \tfrac32 & -1 & 0\\ 0 & 0 & \tfrac43 & -1\\ 0 & 0 & 0 & \tfrac54\end{bmatrix} .
$$

At each stage only one row lies below the pivot with a nonzero entry, and only one entry of that row needs updating. So each stage costs one division and one operation, and the whole factorization costs about $2n$ steps instead of $n^3/3$. The factors are banded too. The pivots follow a pattern, $\tfrac21, \tfrac32, \tfrac43, \tfrac54, \ldots$, and the multipliers are $-\tfrac12, -\tfrac23, -\tfrac34, \ldots$ (Exercise 14 explores this matrix, which appears in Problem Set 2).

## 3.5 Transposes

### Rows become columns

Before we deal with row exchanges, we need the transpose, which Lecture 4 and Lecture 5 develop alongside permutations. Why would anyone flip a matrix? A matrix is a table, and the same table is often needed the other way round: a shop that records quantities with items as rows and branches as columns will want branches as rows when it writes a report for each branch. More importantly, the transpose is exactly what lets a matrix pass from one side of a dot product to the other, as the end of this section shows, and that one fact drives much of the rest of the course.

**Definition.** The *transpose* of an $m$ by $n$ matrix $A$ is the $n$ by $m$ matrix $A^{\mathsf T}$ whose rows are the columns of $A$. Entry by entry,

$$
(A^{\mathsf T})_{ij} = A_{ji} .
$$

The row number and the column number simply trade places. (MATLAB writes the transpose with a prime, as $A'$.) Lecture 5 transposes a 3 by 2 matrix; here is another:

$$
R = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 3 & 1\end{bmatrix}, \qquad R^{\mathsf T} = \begin{bmatrix} 1 & 0 & 3\\ 2 & 1 & 1\end{bmatrix} .
$$

The first column $(1, 0, 3)$ of $R$ became the first row of $R^{\mathsf T}$. For a square matrix, transposing is a reflection across the main diagonal: the diagonal stays put, and the entry in position $(i, j)$ swaps with the entry in position $(j, i)$.

A column vector $\mathbf{x}$ is an $n$ by 1 matrix, so its transpose $\mathbf{x}^{\mathsf T}$ is a 1 by $n$ row. This gives the dot product a matrix form: $\mathbf{x}^{\mathsf T}\mathbf{y}$ is a 1 by 1 matrix whose single entry is $x_1y_1 + \cdots + x_ny_n$, so

$$
\mathbf{x}\cdot\mathbf{y} = \mathbf{x}^{\mathsf T}\mathbf{y} .
$$

ZoomNotes lists everyday examples of this inner product: work = movements · forces, heat = voltage drops · currents, income = quantities · prices.

### The rules

Three rules are immediate: $(A^{\mathsf T})^{\mathsf T} = A$ (flipping twice restores everything), $(A + B)^{\mathsf T} = A^{\mathsf T} + B^{\mathsf T}$ and $(cA)^{\mathsf T} = cA^{\mathsf T}$ (transposing does not mix entries). The rule for products holds a surprise, the same surprise as for inverses.

> **Theorem 3.3 (transpose of a product)**
>
> If $A$ is $m$ by $n$ and $B$ is $n$ by $p$, then $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$.

**Proof.** Both sides are $p$ by $m$. Compare the $(i, j)$ entries:

$$
\big((AB)^{\mathsf T}\big)_{ij} = (AB)_{ji} = \sum_{k=1}^{n} a_{jk}b_{ki} = \sum_{k=1}^{n} (B^{\mathsf T})_{ik}(A^{\mathsf T})_{kj} = (B^{\mathsf T}A^{\mathsf T})_{ij} .
$$

The middle step only renames each factor: $b_{ki}$ is the $(i, k)$ entry of $B^{\mathsf T}$ and $a_{jk}$ is the $(k, j)$ entry of $A^{\mathsf T}$; and numbers commute, so $a_{jk}b_{ki} = b_{ki}a_{jk}$. ∎

The order must reverse; the shapes alone force it. With $A = \begin{bmatrix} 1 & 2 & 0\\ 0 & 1 & 3\end{bmatrix}$ (2 by 3) and $B = \begin{bmatrix} 1 & 1\\ 2 & 0\\ 0 & 1\end{bmatrix}$ (3 by 2) we get $AB = \begin{bmatrix} 5 & 1\\ 2 & 3\end{bmatrix}$, so $(AB)^{\mathsf T} = \begin{bmatrix} 5 & 2\\ 1 & 3\end{bmatrix}$; and indeed $B^{\mathsf T}A^{\mathsf T} = \begin{bmatrix} 1 & 2 & 0\\ 1 & 0 & 1\end{bmatrix}\begin{bmatrix} 1 & 0\\ 2 & 1\\ 0 & 3\end{bmatrix} = \begin{bmatrix} 5 & 2\\ 1 & 3\end{bmatrix}$. The product in the wrong order, $A^{\mathsf T}B^{\mathsf T}$, is a 3 by 3 matrix, not even the right shape.

### The transpose of an inverse

> **Theorem 3.4 (transpose and inverse commute)**
>
> If $A$ is invertible, then so is $A^{\mathsf T}$, and $(A^{\mathsf T})^{-1} = (A^{-1})^{\mathsf T}$.

**Proof** (as in Lecture 4). Transpose both sides of $AA^{-1} = I$. The identity matrix is unchanged by transposing, and Theorem 3.3 reverses the product: $(A^{-1})^{\mathsf T}A^{\mathsf T} = I$. Transposing $A^{-1}A = I$ in the same way gives $A^{\mathsf T}(A^{-1})^{\mathsf T} = I$. So $(A^{-1})^{\mathsf T}$ is a two-sided inverse of $A^{\mathsf T}$. ∎

In words: for a single matrix, you may transpose and invert in either order.

### What the transpose really does

The transpose has a meaning beyond "flip the table". For every matrix $A$ and all vectors $\mathbf{x}$, $\mathbf{y}$ of the right sizes,

$$
(A\mathbf{x})\cdot\mathbf{y} = (A\mathbf{x})^{\mathsf T}\mathbf{y} = \mathbf{x}^{\mathsf T}A^{\mathsf T}\mathbf{y} = \mathbf{x}\cdot(A^{\mathsf T}\mathbf{y}) .
$$

The middle step is Theorem 3.3 applied to the product $A\mathbf{x}$. So moving $A$ from one side of a dot product to the other turns it into $A^{\mathsf T}$. Later chapters lean heavily on this identity: it is the reason $A^{\mathsf T}$ appears in least squares (Chapter 8) and in the four fundamental subspaces (Chapter 6).

## 3.6 Permutation matrices

### Reordering rows

Elimination sometimes needs row exchanges (Section 2.4), and every reordering of rows is carried out by a permutation matrix.

**Definition.** A *permutation matrix* $P$ is the identity matrix with its rows in some order (the original order included). Multiplying $PA$ puts the rows of $A$ in that same order; multiplying $AP$ reorders the columns of $A$.

Lecture 4 lists all the 3 by 3 permutation matrices. There are six:

$$
I, \quad
P_{12} = \begin{bmatrix} 0 & 1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1\end{bmatrix}, \quad
P_{13} = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0\end{bmatrix}, \quad
P_{23} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 0 & 1\\ 0 & 1 & 0\end{bmatrix}, \quad
\begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0\end{bmatrix}, \quad
\begin{bmatrix} 0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0\end{bmatrix} .
$$

The first four do nothing or exchange one pair of rows. The last two move all three rows in a cycle: the fifth matrix sends row 2 of $A$ to the top, row 3 to the middle and row 1 to the bottom.

**How many are there?** An $n$ by $n$ permutation matrix is a choice of order for the $n$ rows of $I$. The first row can be any of the $n$ rows, the second any of the remaining $n - 1$, and so on down to the last, which is forced. So there are $n(n - 1)\cdots 2\cdot 1 = n!$ ("$n$ factorial") permutation matrices: 6 for $n = 3$, 24 for $n = 4$, and 120 for $n = 5$, as Lecture 5 notes.

### A small group

Lecture 4 observes that the permutation matrices of one size form a closed family. If you reorder and then reorder again, the result is a reordering, so the product of two permutation matrices is a permutation matrix (and $I$ is one of them). A reordering can always be undone by another reordering, so the inverse of a permutation matrix is a permutation matrix. Mathematicians call such a family a *group*. But the family does not commute: for instance

$$
P_{12}P_{23} = \begin{bmatrix} 0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0\end{bmatrix}, \qquad P_{23}P_{12} = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0\end{bmatrix} .
$$

Exchanging rows 2 and 3 and then rows 1 and 2 is a different cycle from doing the two exchanges in the opposite order.

### The inverse is the transpose

> **Theorem 3.5 (inverse of a permutation)**
>
> For every permutation matrix, $P^{-1} = P^{\mathsf T}$, that is $P^{\mathsf T}P = I$.

**Proof.** The $(i, j)$ entry of $P^{\mathsf T}P$ is (row $i$ of $P^{\mathsf T}$) times (column $j$ of $P$), which is the dot product of column $i$ of $P$ with column $j$ of $P$. Every row of $P$ is a different row of $I$, so each row of $P$ has a single 1, and the $n$ rows have their 1s in $n$ different columns. There are only $n$ columns, so every column contains exactly one 1. Each column of $P$ is therefore a column of zeros except for one 1, and two different columns have their 1s in different rows (a row has only one 1). Hence the dot product of a column with itself is 1, and the dot product of two different columns is 0. So $P^{\mathsf T}P = I$, and since $P$ is square, Theorem 2.6 gives $PP^{\mathsf T} = I$ as well. ∎

For a single exchange such as $P_{23}$ the transpose is the matrix itself, so $P_{23}$ is its own inverse. For a cycle the transpose is the opposite cycle: $P_{12}P_{23}$ and $P_{23}P_{12}$ above are transposes of each other, and their product is $I$.

Lecture 5 adds that there are more matrices with $P^{\mathsf T}P = I$ than just the permutations, which sit like a little group in the middle of these special matrices. The whole family, the *orthogonal matrices*, includes the rotations of the plane (Exercise 15) and is the subject of Chapter 9.

## 3.7 Row exchanges: PA = LU

### Elimination with a row exchange

When a zero appears in a pivot position and a nonzero entry sits below it, elimination exchanges rows (Section 2.4). What becomes of $A = LU$? Take

$$
A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 5\\ 3 & 7 & 4\end{bmatrix} .
$$

Stage 1 uses $\ell_{21} = 2$ and $\ell_{31} = 3$ and produces rows $(1, 2, 1)$, $(0, 0, 3)$ and $(0, 1, 1)$. The second pivot position holds 0, with a 1 below it, so rows 2 and 3 are exchanged. The result is already upper triangular:

$$
U = \begin{bmatrix} 1 & 2 & 1\\ 0 & 1 & 1\\ 0 & 0 & 3\end{bmatrix} .
$$

Now think of where each original row ended up. The original row 3, from which we subtracted 3 copies of row 1, finished in position 2. The original row 2, from which we subtracted 2 copies of row 1, finished in position 3. Had we known in advance, we would have put the rows of $A$ in the order (row 1, row 3, row 2) before starting. That reordered matrix is $P_{23}A$, and elimination on it needs no exchange: the arithmetic is identical, with multiplier 3 now belonging to row 2 and multiplier 2 to row 3. So

$$
P_{23}A = \begin{bmatrix} 1 & 2 & 1\\ 3 & 7 & 4\\ 2 & 4 & 5\end{bmatrix} = \begin{bmatrix} 1 & 0 & 0\\ 3 & 1 & 0\\ 2 & 0 & 1\end{bmatrix}\begin{bmatrix} 1 & 2 & 1\\ 0 & 1 & 1\\ 0 & 0 & 3\end{bmatrix} = LU .
$$

Check the last row: $2(1, 2, 1) + 0(0, 1, 1) + 1(0, 0, 3) = (2, 4, 5)$. The bookkeeping lesson: **when two rows are exchanged during elimination, the multipliers already recorded for those rows must be exchanged too**, because the multipliers travel with their rows.

### The general statement

> **Theorem 3.6 (PA = LU)**
>
> If $A$ is an invertible $n$ by $n$ matrix, there is a permutation matrix $P$ such that $PA = LU$, where $L$ is lower triangular with unit diagonal and $U$ is upper triangular with nonzero pivots on its diagonal.

**Proof.** Run elimination with row exchanges. Because $A$ is invertible, the pivot test (Theorem 2.5) guarantees that elimination never meets a column with no available pivot, so it finishes with $n$ nonzero pivots. Notice that the row sitting in pivot position $k$ after the exchange (if any) at stage $k$ never moves again, because every later exchange involves two positions below $k$. Call it the row that *finishes* in position $k$. Let $P$ be the permutation matrix whose row $i$ is row $j$ of $I$ when original row $j$ of $A$ finishes in position $i$, so that $PA$ has the original rows in their finishing order, and run elimination on $PA$. We prove by induction on $k$ that after stage $k - 1$, every original row of $A$ has the same contents in both runs (in the exchange run it may still be sitting in a different position). Before any stage this is true. Suppose it is true before stage $k$. In the exchange run, stage $k$ brings the row that finishes in position $k$ into pivot position $k$; in the run on $PA$ that same row is already there, with the same contents, so the pivot is the same nonzero number and no exchange is needed. The rows below the pivot are the same original rows in both runs (possibly in a different order), each with the same contents, so each receives the same multiplier and the same subtraction, and the statement holds before stage $k + 1$. After the last stage, elimination on $PA$ has used no exchanges and has produced the same $U$, with row $i$ of $U$ the final contents of the row that finishes in position $i$. By Section 3.2, $PA = LU$, where row $i$ of $L$ holds the multipliers of the row that finished in position $i$. ∎

In Lecture 5 Strang calls $PA = LU$ the description of elimination with row exchanges, and stresses that for almost every matrix no $P$ is needed: only a handful of matrices require exchanges at all.

> **Worked example 3.2: a zero in the very first pivot position**
>
> Let $A = \begin{bmatrix} 0 & 2 & 1\\ 1 & 1 & 1\\ 2 & 0 & 3\end{bmatrix}$. The first pivot position holds 0, so exchange rows 1 and 2: $P_{12}A = \begin{bmatrix} 1 & 1 & 1\\ 0 & 2 & 1\\ 2 & 0 & 3\end{bmatrix}$.
>
> Column 1: $\ell_{21} = 0$ (nothing to do) and $\ell_{31} = 2$, giving row 3 $= (2, 0, 3) - 2(1, 1, 1) = (0, -2, 1)$.
>
> Column 2: $\ell_{32} = -2/2 = -1$, giving row 3 $= (0, -2, 1) + (0, 2, 1) = (0, 0, 2)$.
>
> So $P_{12}A = LU$ with $L = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 2 & -1 & 1\end{bmatrix}$ and $U = \begin{bmatrix} 1 & 1 & 1\\ 0 & 2 & 1\\ 0 & 0 & 2\end{bmatrix}$. Check row 3: $2(1, 1, 1) - 1(0, 2, 1) + 1(0, 0, 2) = (2, 0, 3)$.
>
> To solve $A\mathbf{x} = \mathbf{b}$, note that $A\mathbf{x} = \mathbf{b}$ is the same system as $PA\mathbf{x} = P\mathbf{b}$ (the same equations in a different order), so solve $L\mathbf{c} = P\mathbf{b}$ and then $U\mathbf{x} = \mathbf{c}$.

The explorer below factors any 3 by 3 matrix one stage at a time and shows $P$, $L$ and $U$. Like Strang's remark about throwing $A$ away, it stores everything in one array: the finished rows of $U$ on and above the diagonal, and the multipliers below it. Start with the default matrix (no exchange needed, $P = I$). Then try the preset that needs an exchange at stage 2 and watch the multipliers 2 and 3 trade places along with their rows. The preset with a zero in the first pivot position reproduces Worked example 3.2. Two singular presets show the two ways elimination can end without three pivots: a zero in the last pivot position (then $A = LU$ still holds, but $U$ has a 0 on its diagonal), and a column with no pivot available at all (then elimination stops). Finally, use the toggle to switch from the course rule (exchange only when a pivot is zero) to the rule that software uses, which is explained next.

<!-- visual:i3-1 -->

### Why software exchanges rows anyway

In exact arithmetic a pivot is either zero or it is not. Computers round every result to about 16 significant digits, and then a pivot that is tiny compared with the other entries is almost as bad as a zero. Lecture 5 mentions that MATLAB checks not only whether a pivot is nonzero but whether it is big enough, and exchanges rows to avoid small pivots even when algebra does not require it. ZoomNotes gives the same advice: if a pivot is zero or small, look below it for a better pivot. (Beyond the course: the standard rule, called *partial pivoting*, chooses as pivot the entry of largest absolute value at or below the pivot position, in every column.)

> **Beyond the course: what a tiny pivot does**
>
> Solve $\varepsilon x + y = 1$, $x + y = 2$ for a tiny $\varepsilon > 0$. The exact solution is $x = 1/(1 - \varepsilon)$ and $y = (1 - 2\varepsilon)/(1 - \varepsilon)$, both extremely close to 1.
>
> Without an exchange the multiplier is $1/\varepsilon$, which is huge. The second equation becomes $(1 - 1/\varepsilon)y = 2 - 1/\varepsilon$; in floating-point arithmetic both sides are swamped by $1/\varepsilon$ and $y$ comes out as almost exactly 1. Then $x = (1 - y)/\varepsilon$ divides a tiny, badly rounded difference by a tiny number, and all accuracy is lost.
>
> With the rows exchanged, the multiplier is $\varepsilon$, the second pivot is $1 - \varepsilon$, and back substitution never divides by anything small.
>
> The table lists the computed $x$ in standard double-precision arithmetic (rounded to 6 significant digits). The true $x$ rounds to 1.00010 for the first row and to 1.00000 for the others.

| $\varepsilon$ | $x$ without exchange | $x$ with exchange |
|---|---|---|
| $10^{-4}$ | 1.00010 | 1.00010 |
| $10^{-8}$ | 1.00000 (error about $5\times 10^{-9}$) | 1.00000 |
| $10^{-12}$ | 0.999978 | 1.00000 |
| $10^{-16}$ | 2.22045 | 1.00000 |
| $10^{-20}$ | 0 | 1.00000 |

With $\varepsilon = 10^{-16}$ the unexchanged computation is wrong by more than 100%, and with $\varepsilon = 10^{-20}$ it returns $x = 0$, although every step was "correct" in exact algebra. The exchanged computation is right to all printed digits in every row. Exercise 16 shows the same effect by hand with three-digit arithmetic.

## 3.8 Symmetric matrices

### Matrices equal to their own transpose

**Definition.** A square matrix $S$ is *symmetric* if $S^{\mathsf T} = S$, that is, $s_{ij} = s_{ji}$ for every $i$ and $j$. Whatever stands above the diagonal is mirrored below it. Lecture 5 introduces them as, in a sense, the best matrices: they are easy to recognise, and they show up in a lot of applications. A small example:

$$
S = \begin{bmatrix} 1 & 2 & 3\\ 2 & 8 & 10\\ 3 & 10 & 22\end{bmatrix} .
$$

### R transpose R is always symmetric

Lecture 5 shows the most important source of symmetric matrices. Start with *any* matrix $R$, even a rectangular one, and multiply it by its own transpose. With the 3 by 2 matrix $R$ of Section 3.5,

$$
R^{\mathsf T}R = \begin{bmatrix} 1 & 0 & 3\\ 2 & 1 & 1\end{bmatrix}\begin{bmatrix} 1 & 2\\ 0 & 1\\ 3 & 1\end{bmatrix} = \begin{bmatrix} 10 & 5\\ 5 & 6\end{bmatrix}, \qquad RR^{\mathsf T} = \begin{bmatrix} 5 & 2 & 5\\ 2 & 1 & 1\\ 5 & 1 & 10\end{bmatrix} .
$$

Both products are symmetric, although they have different sizes. The numbers explain why: the $(i, j)$ entry of $R^{\mathsf T}R$ is the dot product of column $i$ of $R$ with column $j$ of $R$, and dot products do not care about order. For instance the 5 in position (1, 2) is $(1, 0, 3)\cdot(2, 1, 1) = 2 + 0 + 3$, and so is the 5 in position (2, 1). The diagonal entries are the squared lengths of the columns: $10 = 1^2 + 0^2 + 3^2$ and $6 = 2^2 + 1^2 + 1^2$.

> **Theorem 3.7 (R transpose R is symmetric)**
>
> For every $m$ by $n$ matrix $R$, the $n$ by $n$ matrix $R^{\mathsf T}R$ and the $m$ by $m$ matrix $RR^{\mathsf T}$ are symmetric.

**Proof** (as in Lecture 5). Transpose and use Theorem 3.3: $(R^{\mathsf T}R)^{\mathsf T} = R^{\mathsf T}(R^{\mathsf T})^{\mathsf T} = R^{\mathsf T}R$. The same two lines work for $RR^{\mathsf T}$. ∎

Strang remarks that this is where symmetric matrices come from in so many practical applications. Chapter 8 meets $R^{\mathsf T}R$ again at the centre of least squares, and Chapter 13 shows that its nonnegative diagonal (Exercise 12) is only the first sign of a much stronger property.

### Symmetric matrices factor as LDL transpose

Elimination respects symmetry in a beautiful way. Factor the example $S$ above. The multipliers are $\ell_{21} = 2$ and $\ell_{31} = 3$, which turn rows 2 and 3 into $(0, 4, 4)$ and $(0, 4, 13)$; then $\ell_{32} = 1$ turns row 3 into $(0, 0, 9)$. So the pivots are 1, 4, 9 and

$$
S = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ 3 & 1 & 1\end{bmatrix}\begin{bmatrix} 1 & 2 & 3\\ 0 & 4 & 4\\ 0 & 0 & 9\end{bmatrix} = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ 3 & 1 & 1\end{bmatrix}\begin{bmatrix} 1 & 0 & 0\\ 0 & 4 & 0\\ 0 & 0 & 9\end{bmatrix}\begin{bmatrix} 1 & 2 & 3\\ 0 & 1 & 1\\ 0 & 0 & 1\end{bmatrix} .
$$

Look at the last factor: it is exactly $L^{\mathsf T}$. That is no coincidence.

> **Theorem 3.8 (symmetric LDU is LDL transpose)**
>
> If $S$ is symmetric and $S = LDU$ with no row exchanges (all pivots nonzero), then $U = L^{\mathsf T}$, so $S = LDL^{\mathsf T}$.

**Proof.** Transpose $S = LDU$ using Theorem 3.3 twice: $S^{\mathsf T} = U^{\mathsf T}D^{\mathsf T}L^{\mathsf T} = U^{\mathsf T}DL^{\mathsf T}$, since a diagonal matrix equals its transpose. Here $U^{\mathsf T}$ is lower triangular with unit diagonal and $L^{\mathsf T}$ is upper triangular with unit diagonal. Because $S^{\mathsf T} = S$, we have two LDU factorizations of the same matrix, $S = LDU = U^{\mathsf T}DL^{\mathsf T}$. By uniqueness (Theorem 3.1), $L = U^{\mathsf T}$, that is, $U = L^{\mathsf T}$. ∎

ZoomNotes summarises: for symmetric $S$, $S = LU$ improves to $S = LDL^{\mathsf T}$, with the pivots in $D$. The symmetric preset of the explorer in Section 3.7 shows this factorization; switch it to the largest-pivot rule and the pattern disappears, because the exchanged matrix $PS$ is no longer symmetric. Software uses this to roughly halve the work, since only half of the symmetric matrix needs to be processed (beyond the course). The second-difference matrix $K$ of Section 3.4 is another example: its $L$ above has multipliers $-\tfrac12, -\tfrac23, -\tfrac34$, its pivots are $2, \tfrac32, \tfrac43, \tfrac54$, and dividing the rows of its $U$ by the pivots gives exactly $L^{\mathsf T}$.

> **Worked example 3.3: Pascal's matrix (supplementary)**
>
> A note by Alan Edelman and Gilbert Strang, posted with the course, studies the symmetric matrix built from Pascal's triangle, $S_4 = \begin{bmatrix} 1 & 1 & 1 & 1\\ 1 & 2 & 3 & 4\\ 1 & 3 & 6 & 10\\ 1 & 4 & 10 & 20\end{bmatrix}$.
>
> Elimination: subtract row 1 from rows 2, 3, 4 (multipliers 1, 1, 1), giving rows $(0, 1, 2, 3)$, $(0, 2, 5, 9)$, $(0, 3, 9, 19)$. Subtract 2 and 3 times the new row 2 from rows 3 and 4 (multipliers 2, 3), giving $(0, 0, 1, 3)$ and $(0, 0, 3, 10)$. Subtract 3 times row 3 from row 4 (multiplier 3), giving $(0, 0, 0, 1)$.
>
> All four pivots are 1, so $D = I$. The multipliers fill $L_4 = \begin{bmatrix} 1 & 0 & 0 & 0\\ 1 & 1 & 0 & 0\\ 1 & 2 & 1 & 0\\ 1 & 3 & 3 & 1\end{bmatrix}$, which is Pascal's triangle again, and $U = L_4^{\mathsf T}$. So $S_4 = L_4L_4^{\mathsf T}$, and the product of the pivots, the determinant, is 1. The note proves that $S_n = L_nL_n^{\mathsf T}$ for every size $n$, in four different ways.

## 3.9 Exercises

1. **(Computation)** Find the factorizations $A = LU$ and $A = LDU$ of $A = \begin{bmatrix} 3 & 2\\ 6 & 7\end{bmatrix}$. Then solve $A\mathbf{x} = (5, 13)$ using $L\mathbf{c} = \mathbf{b}$ and $U\mathbf{x} = \mathbf{c}$.
2. **(Computation)** Factor $A = \begin{bmatrix} 2 & 4 & -2\\ 4 & 9 & -3\\ -2 & -3 & 7\end{bmatrix}$ as $LU$ and as $LDL^{\mathsf T}$. Solve $A\mathbf{x} = (2, 8, 10)$ by forward and back substitution.
3. **(Concept)** Elimination on a 3 by 3 matrix uses the multipliers $\ell_{21} = 3$, $\ell_{31} = 0$, $\ell_{32} = 4$. Write down $L$ without any computation. Then compute $E = E_{32}E_{31}E_{21}$, find the entry of $E$ that is not simply a multiplier with its sign changed, and explain where it comes from.
4. **(Proof)** (Adapted from Problem Set 2.) Prove the uniqueness theorem (Theorem 3.1) directly in the 2 by 2 case: if $\begin{bmatrix} 1 & 0\\ a & 1\end{bmatrix}\begin{bmatrix} d_1 & 0\\ 0 & d_2\end{bmatrix}\begin{bmatrix} 1 & b\\ 0 & 1\end{bmatrix} = \begin{bmatrix} 1 & 0\\ a' & 1\end{bmatrix}\begin{bmatrix} d_1' & 0\\ 0 & d_2'\end{bmatrix}\begin{bmatrix} 1 & b'\\ 0 & 1\end{bmatrix}$ with $d_1, d_1' \neq 0$, show by multiplying out that $a = a'$, $b = b'$, $d_1 = d_1'$ and $d_2 = d_2'$.
5. **(Computation)** (Adapted from Problem Set 2.) Find $L$ and $U$ for the symmetric matrix $A = \begin{bmatrix} a & a & a\\ a & b & b\\ a & b & c\end{bmatrix}$. Which three conditions on $a$, $b$, $c$ give $A = LU$ with three nonzero pivots?
6. **(Computation)** For $n = 50$ compute the exact number of operations for elimination on a full $n$ by $n$ matrix and compare it with $n^3/3$. Count the operations for one right-hand side. About how much longer does elimination take for $n = 100$ than for $n = 50$?
7. **(Proof)** Show that $\int_0^m x^2\,dx \le 1^2 + 2^2 + \cdots + m^2 \le \int_1^{m+1} x^2\,dx$ for every $m \ge 1$, check it for $m = 9$, and deduce that the elimination count divided by $n^3/3$ approaches 1 as $n$ grows.
8. **(Computation)** (Adapted from Problem Set 2.) (a) Compute $P_{12}P_{23}$ and $P_{23}P_{12}$ and show that both satisfy $P^3 = I$. (b) Find a 4 by 4 permutation matrix $\hat P$ with $\hat P^4 \neq I$.
9. **(Computation)** Find $P$, $L$ and $U$ with $PA = LU$ for $A = \begin{bmatrix} 1 & 3 & 2\\ 2 & 6 & 1\\ 1 & 4 & 2\end{bmatrix}$, where an exchange is needed at the second stage.
10. **(Computation)** For $A = \begin{bmatrix} 1 & 0 & 2\\ -1 & 3 & 1\end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1\\ 0 & 1\\ 1 & -2\end{bmatrix}$ verify $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$. Compute $A^{\mathsf T}B^{\mathsf T}$ as well and identify it as the transpose of a different product.
11. **(Proof)** Prove that $(A\mathbf{x})\cdot\mathbf{y} = \mathbf{x}\cdot(A^{\mathsf T}\mathbf{y})$ for every $m$ by $n$ matrix $A$, $\mathbf{x}$ in $\mathbf{R}^n$ and $\mathbf{y}$ in $\mathbf{R}^m$, and check it for $A = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 3 & 1\end{bmatrix}$, $\mathbf{x} = (1, -1)$, $\mathbf{y} = (1, 2, 3)$.
12. **(Computation and proof)** For $R = \begin{bmatrix} 1 & 2\\ 2 & -1\\ 0 & 1\end{bmatrix}$ compute $R^{\mathsf T}R$ and $RR^{\mathsf T}$. Explain the zeros in $R^{\mathsf T}R$. Prove that every diagonal entry of $R^{\mathsf T}R$, for any matrix $R$, is at least 0.
13. **(Proof)** (Adapted from Problem Set 2.) (a) Prove that the inverse of an invertible symmetric matrix is symmetric. (b) Show that for symmetric $A$ and $B$ the product $AB$ is symmetric exactly when $AB = BA$. (c) Give two symmetric 2 by 2 matrices whose product is not symmetric.
14. **(Computation)** (Adapted from Problem Set 2.) For the 4 by 4 second-difference matrix $K$ of Section 3.4, verify $K = LU$, compute $L^{-1}$, and describe the pattern of its entries. What is the product of the pivots? Finally, write down $5K^{-1}$ from this pattern: row 1 and column 1 are $(4, 3, 2, 1)$; on and above the diagonal, row $i$ is $i$ times row 1; on and below the diagonal, column $j$ is $j$ times column 1. Check two rows of $K(5K^{-1}) = 5I$.
15. **(Proof)** (Adapted from Problem Set 2.) Suppose $Q$ is square with $Q^{\mathsf T}Q = I$. (a) Show that every column of $Q$ is a unit vector. (b) Show that any two different columns are perpendicular. (c) Check both facts for $Q = \begin{bmatrix} \cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$, and explain why every permutation matrix is such a $Q$.
16. **(Application)** Solve $0.0001x + y = 1$, $x + y = 2$ by elimination, rounding every intermediate result to three significant digits, (a) without exchanging rows and (b) after exchanging the two equations. Compare with the exact solution.
17. **(Computation)** (Adapted from Exam 1.) Elimination on a 3 by 3 system $A\mathbf{x} = \mathbf{b}$ used no row exchanges. It subtracted 2 times row 1 from row 2, then $-1$ times row 1 from row 3 (that is, it added row 1 to row 3), then 3 times row 2 from row 3, and it ended with $U = \begin{bmatrix} 1 & 2 & 0\\ 0 & 1 & 1\\ 0 & 0 & 2\end{bmatrix}$ and $\mathbf{c} = (1, 0, 4)$. Which matrix connects $U$ and $\mathbf{c}$ back to $A$ and $\mathbf{b}$? Recover $A$ and $\mathbf{b}$ without inverting anything, and solve $A\mathbf{x} = \mathbf{b}$.

### Solutions

> **Solution 3.1**
>
> The multiplier is $\ell_{21} = 6/3 = 2$, and row 2 becomes $(6, 7) - 2(3, 2) = (0, 3)$. So $L = \begin{bmatrix} 1 & 0\\ 2 & 1\end{bmatrix}$ and $U = \begin{bmatrix} 3 & 2\\ 0 & 3\end{bmatrix}$; check row 2 of $LU$: $2(3, 2) + (0, 3) = (6, 7)$.
>
> Dividing the rows of $U$ by the pivots 3 and 3: $A = \begin{bmatrix} 1 & 0\\ 2 & 1\end{bmatrix}\begin{bmatrix} 3 & 0\\ 0 & 3\end{bmatrix}\begin{bmatrix} 1 & \tfrac23\\ 0 & 1\end{bmatrix}$.
>
> Forward: $c_1 = 5$, $c_2 = 13 - 2\cdot 5 = 3$. Back: $3y = 3$ gives $y = 1$; $3x + 2 = 5$ gives $x = 1$. Check: $(3 + 2,\ 6 + 7) = (5, 13)$.

> **Solution 3.2**
>
> Column 1: $\ell_{21} = 4/2 = 2$ and $\ell_{31} = -2/2 = -1$. Row 2 becomes $(4, 9, -3) - 2(2, 4, -2) = (0, 1, 1)$ and row 3 becomes $(-2, -3, 7) + (2, 4, -2) = (0, 1, 5)$.
>
> Column 2: $\ell_{32} = 1/1 = 1$, and row 3 becomes $(0, 1, 5) - (0, 1, 1) = (0, 0, 4)$.
>
> So $L = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ -1 & 1 & 1\end{bmatrix}$ and $U = \begin{bmatrix} 2 & 4 & -2\\ 0 & 1 & 1\\ 0 & 0 & 4\end{bmatrix}$. The pivots are 2, 1, 4, so $D = \operatorname{diag}(2, 1, 4)$, and $D^{-1}U = \begin{bmatrix} 1 & 2 & -1\\ 0 & 1 & 1\\ 0 & 0 & 1\end{bmatrix} = L^{\mathsf T}$, as Theorem 3.8 predicts for this symmetric matrix: $A = LDL^{\mathsf T}$.
>
> Forward: $c_1 = 2$; $c_2 = 8 - 2\cdot 2 = 4$; $c_3 = 10 - (-1)\cdot 2 - 1\cdot 4 = 8$. Back: $4x_3 = 8$ gives $x_3 = 2$; $x_2 + 2 = 4$ gives $x_2 = 2$; $2x_1 + 8 - 4 = 2$ gives $x_1 = -1$.
>
> Check: $A(-1, 2, 2) = (-2 + 8 - 4,\ -4 + 18 - 6,\ 2 - 6 + 14) = (2, 8, 10)$.

> **Solution 3.3**
>
> The multipliers go straight into $L$: $L = \begin{bmatrix} 1 & 0 & 0\\ 3 & 1 & 0\\ 0 & 4 & 1\end{bmatrix}$.
>
> $E_{31} = I$ (multiplier 0). $E_{21}$ has $-3$ in position (2, 1), so $E_{31}E_{21}$ has rows $(1, 0, 0)$, $(-3, 1, 0)$, $(0, 0, 1)$. Then $E_{32}$ subtracts 4 times row 2 from row 3: $(0, 0, 1) - 4(-3, 1, 0) = (12, -4, 1)$. So $E = \begin{bmatrix} 1 & 0 & 0\\ -3 & 1 & 0\\ 12 & -4 & 1\end{bmatrix}$.
>
> The entry 12 in position (3, 1) is not a multiplier (that multiplier was 0). It equals $\ell_{32}\ell_{21} = 4\cdot 3$: row 2 lost 3 copies of row 1, and then row 3 lost 4 copies of that new row 2, so row 3 gained $4\cdot 3 = 12$ copies of row 1. In $L$ this interaction never appears. Check: row 3 of $EL$ is $12(1, 0, 0) - 4(3, 1, 0) + (0, 4, 1) = (0, 0, 1)$.

> **Solution 3.4**
>
> Multiply out the left side: $\begin{bmatrix} 1 & 0\\ a & 1\end{bmatrix}\begin{bmatrix} d_1 & d_1b\\ 0 & d_2\end{bmatrix} = \begin{bmatrix} d_1 & d_1b\\ ad_1 & ad_1b + d_2\end{bmatrix}$. The right side is the same with primes.
>
> Compare entries. Position (1, 1): $d_1 = d_1'$. Position (2, 1): $ad_1 = a'd_1'$, and dividing by $d_1 = d_1' \neq 0$ gives $a = a'$. Position (1, 2): $d_1b = d_1'b'$, so $b = b'$. Position (2, 2): $ad_1b + d_2 = a'd_1'b' + d_2'$, and since the first terms are now equal, $d_2 = d_2'$.
>
> This is Theorem 3.1 in miniature: the first row and column determine $d_1$, $b$ and $a$, and what is left determines $d_2$. The general proof replaces the entry-by-entry comparison by the observation that a matrix that is both lower and upper triangular must be diagonal.

> **Solution 3.5**
>
> Column 1: every multiplier is $a/a = 1$, so subtract row 1 from rows 2 and 3, giving $(0, b - a, b - a)$ and $(0, b - a, c - a)$.
>
> Column 2: the multiplier is $(b - a)/(b - a) = 1$, and row 3 becomes $(0, 0, (c - a) - (b - a)) = (0, 0, c - b)$.
>
> So $L = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 0\\ 1 & 1 & 1\end{bmatrix}$ and $U = \begin{bmatrix} a & a & a\\ 0 & b - a & b - a\\ 0 & 0 & c - b\end{bmatrix}$, with pivots $a$, $b - a$, $c - b$.
>
> Three nonzero pivots (and no exchanges) require $a \neq 0$, $b \neq a$ and $c \neq b$. Check row 3 of $LU$: $(a, a, a) + (0, b - a, b - a) + (0, 0, c - b) = (a, b, c)$.

> **Solution 3.6**
>
> Exact count: $\tfrac{(n - 1)n(2n - 1)}{6} = \tfrac{49\cdot 50\cdot 99}{6} = 40{,}425$ operations. Compare $n^3/3 = 125{,}000/3 \approx 41{,}667$: the formula $n^3/3$ is about 3% too high at this size.
>
> One right-hand side: forward $\tfrac{50\cdot 49}{2} = 1225$ and back $1225$ operations, 2450 in all, plus 50 divisions by the pivots: 2500 steps, which is exactly $n^2$.
>
> Doubling $n$ multiplies $n^3$ by 8. Exactly: for $n = 100$ the count is $328{,}350$, and $328{,}350/40{,}425 \approx 8.12$. Elimination takes about 8 times as long.

> **Solution 3.7**
>
> On the interval from $j - 1$ to $j$ we have $x \le j$, so $x^2 \le j^2$ and $\int_{j-1}^{j} x^2\,dx \le j^2$. Adding over $j = 1, \ldots, m$ gives $\int_0^m x^2\,dx \le \sum_{j=1}^{m} j^2$. On the interval from $j$ to $j + 1$ we have $x \ge j$, so $\int_j^{j+1} x^2\,dx \ge j^2$; adding gives $\sum_{j=1}^{m} j^2 \le \int_1^{m+1} x^2\,dx$. ∎
>
> In formulas: $\tfrac{m^3}{3} \le \sum j^2 \le \tfrac{(m + 1)^3 - 1}{3}$. For $m = 9$: $243 \le 285 \le 333$.
>
> With $m = n - 1$, divide by $n^3/3$: $\big(\tfrac{n - 1}{n}\big)^3 \le \dfrac{\text{count}}{n^3/3} \le \dfrac{n^3 - 1}{n^3}$. Both bounds approach 1 as $n$ grows, so the ratio does too.

> **Solution 3.8**
>
> (a) $P_{12}P_{23}$: row $i$ of the product picks out the row of $P_{23}$ named by row $i$ of $P_{12}$. Row 1 of $P_{12}$ picks row 2 of $P_{23}$, which is $(0, 0, 1)$; row 2 picks row 1, $(1, 0, 0)$; row 3 picks row 3, $(0, 1, 0)$. So $P_{12}P_{23} = \begin{bmatrix} 0 & 0 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0\end{bmatrix}$. In the same way $P_{23}P_{12} = \begin{bmatrix} 0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0\end{bmatrix}$.
>
> Each is a cycle of the three rows. Applying a 3-cycle three times returns every row to its place, so $P^3 = I$ for both (direct multiplication confirms it). They are each other's transposes and inverses.
>
> (b) Put a 3-cycle in the lower right corner: $\hat P = \begin{bmatrix} 1 & 0\\ 0 & P\end{bmatrix}$ in block form, with $P = P_{12}P_{23}$. Then $\hat P^3 = I$ (block multiplication), so $\hat P^4 = \hat P \neq I$.

> **Solution 3.9**
>
> Stage 1: $\ell_{21} = 2$ and $\ell_{31} = 1$. Row 2 becomes $(2, 6, 1) - 2(1, 3, 2) = (0, 0, -3)$; row 3 becomes $(1, 4, 2) - (1, 3, 2) = (0, 1, 0)$.
>
> The second pivot position holds 0 and the entry below it is 1, so exchange rows 2 and 3, together with their multipliers. The rows are now $(1, 3, 2)$, $(0, 1, 0)$, $(0, 0, -3)$: already upper triangular.
>
> So $P = P_{23}$, $L = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 0\\ 2 & 0 & 1\end{bmatrix}$ (multiplier 1 now belongs to row 2, multiplier 2 to row 3), and $U = \begin{bmatrix} 1 & 3 & 2\\ 0 & 1 & 0\\ 0 & 0 & -3\end{bmatrix}$.
>
> Check: $PA$ has rows $(1, 3, 2)$, $(1, 4, 2)$, $(2, 6, 1)$. Row 2 of $LU$ is $(1, 3, 2) + (0, 1, 0) = (1, 4, 2)$ and row 3 is $2(1, 3, 2) + (0, 0, -3) = (2, 6, 1)$.

> **Solution 3.10**
>
> $AB = \begin{bmatrix} 2 + 0 + 2 & 1 + 0 - 4\\ -2 + 0 + 1 & -1 + 3 - 2\end{bmatrix} = \begin{bmatrix} 4 & -3\\ -1 & 0\end{bmatrix}$, so $(AB)^{\mathsf T} = \begin{bmatrix} 4 & -1\\ -3 & 0\end{bmatrix}$.
>
> $B^{\mathsf T}A^{\mathsf T} = \begin{bmatrix} 2 & 0 & 1\\ 1 & 1 & -2\end{bmatrix}\begin{bmatrix} 1 & -1\\ 0 & 3\\ 2 & 1\end{bmatrix} = \begin{bmatrix} 2 + 0 + 2 & -2 + 0 + 1\\ 1 + 0 - 4 & -1 + 3 - 2\end{bmatrix} = \begin{bmatrix} 4 & -1\\ -3 & 0\end{bmatrix}$. They agree.
>
> $A^{\mathsf T}B^{\mathsf T} = \begin{bmatrix} 1 & -1\\ 0 & 3\\ 2 & 1\end{bmatrix}\begin{bmatrix} 2 & 0 & 1\\ 1 & 1 & -2\end{bmatrix} = \begin{bmatrix} 1 & -1 & 3\\ 3 & 3 & -6\\ 5 & 1 & 0\end{bmatrix}$, a 3 by 3 matrix. By Theorem 3.3 it is $(BA)^{\mathsf T}$: indeed $BA = \begin{bmatrix} 1 & 3 & 5\\ -1 & 3 & 1\\ 3 & -6 & 0\end{bmatrix}$.

> **Solution 3.11**
>
> Write the dot product as a matrix product and use Theorem 3.3: $(A\mathbf{x})\cdot\mathbf{y} = (A\mathbf{x})^{\mathsf T}\mathbf{y} = (\mathbf{x}^{\mathsf T}A^{\mathsf T})\mathbf{y} = \mathbf{x}^{\mathsf T}(A^{\mathsf T}\mathbf{y}) = \mathbf{x}\cdot(A^{\mathsf T}\mathbf{y})$, using associativity in the third step. ∎
>
> Check: $A\mathbf{x} = (1 - 2,\ 0 - 1,\ 3 - 1) = (-1, -1, 2)$, so $(A\mathbf{x})\cdot\mathbf{y} = -1 - 2 + 6 = 3$. And $A^{\mathsf T}\mathbf{y} = (1 + 0 + 9,\ 2 + 2 + 3) = (10, 7)$, so $\mathbf{x}\cdot(A^{\mathsf T}\mathbf{y}) = 10 - 7 = 3$.

> **Solution 3.12**
>
> $R^{\mathsf T}R = \begin{bmatrix} 1 + 4 + 0 & 2 - 2 + 0\\ 2 - 2 + 0 & 4 + 1 + 1\end{bmatrix} = \begin{bmatrix} 5 & 0\\ 0 & 6\end{bmatrix}$ and $RR^{\mathsf T} = \begin{bmatrix} 5 & 0 & 2\\ 0 & 5 & -1\\ 2 & -1 & 1\end{bmatrix}$. Both are symmetric.
>
> The off-diagonal entries of $R^{\mathsf T}R$ are dot products of different columns of $R$. They are zero because the two columns $(1, 2, 0)$ and $(2, -1, 1)$ are perpendicular: $2 - 2 + 0 = 0$.
>
> In general $(R^{\mathsf T}R)_{jj}$ is column $j$ of $R$ dotted with itself, which is its squared length $\sum_i r_{ij}^2 \ge 0$. ∎ It is 0 only if that column of $R$ is entirely zero.

> **Solution 3.13**
>
> (a) By Theorem 3.4, $(S^{-1})^{\mathsf T} = (S^{\mathsf T})^{-1} = S^{-1}$, so $S^{-1}$ equals its transpose. ∎
>
> (b) $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T} = BA$ because $A$ and $B$ are symmetric. So $AB$ is symmetric, $(AB)^{\mathsf T} = AB$, exactly when $BA = AB$. ∎
>
> (c) $A = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ and $B = \begin{bmatrix} 1 & 2\\ 2 & 3\end{bmatrix}$ are symmetric, but $AB = \begin{bmatrix} 2 & 3\\ 1 & 2\end{bmatrix}$ is not (3 is not 1). Problem Set 2 uses an example of this kind to show that the symmetric matrices do not form a group.

> **Solution 3.14**
>
> Multiplying the factors of Section 3.4: row 2 of $LU$ is $-\tfrac12(2, -1, 0, 0) + (0, \tfrac32, -1, 0) = (-1, 2, -1, 0)$, row 3 is $-\tfrac23(0, \tfrac32, -1, 0) + (0, 0, \tfrac43, -1) = (0, -1, 2, -1)$, and row 4 is $-\tfrac34(0, 0, \tfrac43, -1) + (0, 0, 0, \tfrac54) = (0, 0, -1, 2)$. Row 1 is $(2, -1, 0, 0)$. So $K = LU$.
>
> Gauss–Jordan on $\begin{bmatrix} L & I\end{bmatrix}$ (only downward steps) gives $L^{-1} = \begin{bmatrix} 1 & 0 & 0 & 0\\ \tfrac12 & 1 & 0 & 0\\ \tfrac13 & \tfrac23 & 1 & 0\\ \tfrac14 & \tfrac24 & \tfrac34 & 1\end{bmatrix}$. Pattern: on and below the diagonal, $(L^{-1})_{ij} = j/i$. (Problem Set 2 finds the same pattern for the 6 by 6 case with software.)
>
> The pivots are $\tfrac21, \tfrac32, \tfrac43, \tfrac54$, and their product telescopes: $\tfrac21\cdot\tfrac32\cdot\tfrac43\cdot\tfrac54 = 5$. This is the determinant of $K$; for the $n$ by $n$ matrix it is $n + 1$.
>
> Following the pattern, $5K^{-1} = \begin{bmatrix} 4 & 3 & 2 & 1\\ 3 & 6 & 4 & 2\\ 2 & 4 & 6 & 3\\ 1 & 2 & 3 & 4\end{bmatrix}$. Row 1 of $K$, which is $(2, -1, 0, 0)$, times the four columns gives $8 - 3 = 5$, $6 - 6 = 0$, $4 - 4 = 0$ and $2 - 2 = 0$. Row 2 of $K$, which is $(-1, 2, -1, 0)$, gives $-4 + 6 - 2 = 0$, $-3 + 12 - 4 = 5$, $-2 + 8 - 6 = 0$ and $-1 + 4 - 3 = 0$. So these rows of $K(5K^{-1})$ are $(5, 0, 0, 0)$ and $(0, 5, 0, 0)$, as they must be. The factor 5 is $n + 1$ again; for the 6 by 6 matrix, Problem Set 2 uses $7K^{-1}$.

> **Solution 3.15**
>
> The $(i, j)$ entry of $Q^{\mathsf T}Q$ is $\mathbf{q}_i\cdot\mathbf{q}_j$, the dot product of columns $i$ and $j$ of $Q$. Since $Q^{\mathsf T}Q = I$: (a) $\mathbf{q}_i\cdot\mathbf{q}_i = 1$, so every column has length 1; (b) $\mathbf{q}_i\cdot\mathbf{q}_j = 0$ for $i \neq j$, so different columns are perpendicular. ∎
>
> (c) The columns $(\cos\theta, \sin\theta)$ and $(-\sin\theta, \cos\theta)$ have lengths $\sqrt{\cos^2\theta + \sin^2\theta} = 1$, and their dot product is $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$. A permutation matrix satisfies $P^{\mathsf T}P = I$ by Theorem 3.5, so it is a matrix of this kind: its columns are the standard unit vectors in some order.

> **Solution 3.16**
>
> (a) No exchange. The multiplier is $1/0.0001 = 10000$. New coefficient of $y$: $1 - 10000 = -9999$, which rounds to $-1.00\times 10^4$. New right side: $2 - 10000 = -9998$, which also rounds to $-1.00\times 10^4$. So $y = 1.00$, and then $0.0001x = 1 - 1.00 = 0$ gives $x = 0$.
>
> (b) Exchange first: $x + y = 2$, $0.0001x + y = 1$. The multiplier is $0.0001$. New coefficient: $1 - 0.0001 = 0.9999$, which rounds to $1.00$; new right side $1 - 0.0002 = 0.9998$, which rounds to $1.00$. So $y = 1.00$ and $x = 2 - 1.00 = 1.00$.
>
> Exact: $x = 1/0.9999 \approx 1.0001$ and $y = 0.9998/0.9999 \approx 0.9999$, both 1.00 to three digits. The exchanged computation is right to all three digits; the unexchanged one gets $x$ completely wrong, for the reason explained in Section 3.7: the rounding error in $y$ is divided by the tiny pivot.

> **Solution 3.17**
>
> Elimination turned $A$ into $U$ and $\mathbf{b}$ into $\mathbf{c}$, so the connecting matrix is $L$: $A = LU$ and $\mathbf{b} = L\mathbf{c}$. By Section 3.2 it needs no computation, because the multipliers go straight into it: $L = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ -1 & 3 & 1\end{bmatrix}$.
>
> Rows of $A = LU$: row 1 is $(1, 2, 0)$; row 2 is $2(1, 2, 0) + (0, 1, 1) = (2, 5, 1)$; row 3 is $-(1, 2, 0) + 3(0, 1, 1) + (0, 0, 2) = (-1, 1, 5)$. And $\mathbf{b} = L\mathbf{c} = (1,\ 2\cdot 1 + 0,\ -1 + 3\cdot 0 + 4) = (1, 2, 3)$.
>
> Back substitution in $U\mathbf{x} = \mathbf{c}$: $2x_3 = 4$ gives $x_3 = 2$; $x_2 + 2 = 0$ gives $x_2 = -2$; $x_1 + 2(-2) = 1$ gives $x_1 = 5$. Check: $A(5, -2, 2) = (5 - 4 + 0,\ 10 - 10 + 2,\ -5 - 2 + 10) = (1, 2, 3)$.
>
> Had we tried to use $E = E_{32}E_{31}E_{21}$ instead, we would first have to multiply it out, and its (3, 1) entry is $1 + 3\cdot 2 = 7$, a number that appears nowhere in the description of the steps. With $L$ the record of the steps is the answer.

## 3.10 Summary

Elimination without row exchanges is the factorization $A = LU$. The upper triangular $U$ is the end result of elimination, with the pivots on its diagonal, and the lower triangular $L$ holds the multipliers exactly where they were used, with 1s on its diagonal. The reason is that each stage of elimination removes one column-times-row layer $\boldsymbol{\ell}_k\mathbf{u}_k^{\mathsf T}$ from $A$. Splitting off the pivots gives $A = LDU$, and these factors are unique.

With $L$ and $U$ in hand, each system $A\mathbf{x} = \mathbf{b}$ is two triangular solves, $L\mathbf{c} = \mathbf{b}$ and $U\mathbf{x} = \mathbf{c}$. Factoring costs $\tfrac{(n-1)n(2n-1)}{6} \approx n^3/3$ operations; each right-hand side costs about $n^2$. Banded matrices are far cheaper, and computing $A^{-1}$ is about three times more expensive than factoring.

Row exchanges are recorded by a permutation matrix: for every invertible $A$ some $P$ gives $PA = LU$. There are $n!$ permutation matrices of size $n$; they form a group and satisfy $P^{-1} = P^{\mathsf T}$. Software exchanges rows even when algebra does not require it, because tiny pivots destroy accuracy in rounded arithmetic.

The transpose turns rows into columns, reverses products, $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$, commutes with inversion, and moves a matrix across a dot product. Symmetric matrices satisfy $S^{\mathsf T} = S$; every $R^{\mathsf T}R$ is symmetric, and a symmetric matrix factors as $LDL^{\mathsf T}$.

- $A = LU$: $L$ = multipliers (unit lower triangular), $U$ = result of elimination (pivots on the diagonal); $A = LDU$ is unique.
- Solve $A\mathbf{x} = \mathbf{b}$ by $L\mathbf{c} = \mathbf{b}$, then $U\mathbf{x} = \mathbf{c}$.
- Cost: about $n^3/3$ for $L$ and $U$, about $n^2$ per right-hand side, about $n^3$ for $A^{-1}$.
- $PA = LU$ for every invertible $A$; $n!$ permutation matrices; $P^{\mathsf T}P = I$.
- $(A^{\mathsf T})_{ij} = A_{ji}$; $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$; $(A^{-1})^{\mathsf T} = (A^{\mathsf T})^{-1}$; $(A\mathbf{x})\cdot\mathbf{y} = \mathbf{x}\cdot(A^{\mathsf T}\mathbf{y})$.
- $S^{\mathsf T} = S$; $R^{\mathsf T}R$ is always symmetric; $S = LDL^{\mathsf T}$.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 4 (video transcript): the inverse of a product, the inverse of a transpose, $A = LU$ for 2 by 2 and 3 by 3 matrices, $A = LDU$, why the inverses of the elimination matrices put the multipliers directly into $L$ (the corner entry 10 in the lecture's example), the operation count $n^2 + (n - 1)^2 + \cdots$ about $n^3/3$ with the integral of $x^2$, about $n^2$ per right-hand side, the six 3 by 3 permutation matrices, their group property, $P^{-1} = P^{\mathsf T}$, and the 24 permutations of size 4.
- 18.06 Lecture 5 (video transcript), first half: $PA = LU$, MATLAB's preference for large pivots, $n!$ permutations and $P^{\mathsf T}P = I$, the transpose and its entry formula, symmetric matrices, and the proof that $R^{\mathsf T}R$ is symmetric. (The second half of Lecture 5, on vector spaces, belongs to Chapter 4.)
- 18.06 Problem Set 2 solutions: Section 2.6 problems 13 (LU of a symmetric 4 by 4 matrix with entries $a, b, c, d$), 18 (uniqueness of $LDU$), 25 (the factors of the second-difference matrix $K$ and the pattern of $L^{-1}$) and 26 (the pattern of $7K^{-1}$ for the 6 by 6 $K$); Section 2.7 problems 13 (permutations with $P^3 = I$), 36 (which families of matrices are groups; symmetric matrices are not) and 40 ($Q^{\mathsf T}Q = I$ and the rotation matrix). Adapted in Theorem 3.1 and Exercises 4, 5, 8, 13, 14 and 15.
- 18.06 Problem Set 3 solutions: consulted as listed in the course outline; this problem set covers Sections 3.2 to 3.4 and contains no problems on transposes or permutations, so it is not used in this chapter.
- 18.06 Exam 1 (Quiz 1) and solutions, problem 1(b): recovering $A$ and $\mathbf{b}$ from the eliminated system with $E^{-1}$, the idea behind $A = LU$; adapted in Exercise 17.
- ZoomNotes for Linear Algebra (Gilbert Strang), Sections 2.4 (row exchanges, looking below a zero or small pivot for a better one, $n!$ permutations, $P^{-1} = P^{\mathsf T}$, $PA = LU$), 2.5 (why $A = LU$: each step removes a column of $L$ times a row of $U$), 2.6 (transposes, symmetric matrices, $S = LDL^{\mathsf T}$, inner-product examples) and 2.1 (computing $A^{-1}$ is not efficient for solving $A\mathbf{x} = \mathbf{b}$).
- Supplementary: Alan Edelman and Gilbert Strang, "Pascal Matrices" (note posted with the course): the factorization $S_n = L_nL_n^{\mathsf T}$ and $\det S_n = 1$, used in Worked example 3.3.
- Author-created material, not from the course: the bridge motivation, all numerical examples other than those marked as adapted, the exact operation counts for the factorization and for the inverse, the induction and integral-comparison proofs, the proof of $PA = LU$ by pre-sorting the rows, the floating-point demonstration with tiny pivots, and the three-digit exercise.
