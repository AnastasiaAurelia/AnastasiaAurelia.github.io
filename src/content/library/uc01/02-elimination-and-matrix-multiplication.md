## 2.1 A system you cannot solve by looking

Structural engineers, circuit designers, economists and data scientists all end up with systems of linear equations, often with thousands or millions of unknowns. The computer that solves them cannot hunt for clever substitutions. It needs a procedure that always applies, that is fast, and that reports clearly when a system has no unique solution. Lecture 2 of 18.06 introduces that procedure, *elimination*. Strang stresses that elimination is the way every software package solves equations, and he calls getting from a matrix to its triangular form by elimination "the most common calculation in scientific computing".

Here is a system on which neither picture of Chapter 1 gives the answer at a glance:

$$
\begin{aligned}
2x + y + z &= 3\\
4x + 5y + 3z &= 5\\
-2x + 5y + 6z &= 5 .
\end{aligned}
$$

The row picture shows three planes meeting somewhere in space. The column picture asks for numbers with $x(2, 4, -2) + y(1, 5, 5) + z(1, 3, 6) = (3, 5, 5)$, and no column equals the right-hand side, nor any obvious sum of columns.

The idea of elimination is one you could invent yourself. Use the first equation to remove $x$ from the other two equations. Then use the new second equation to remove $y$ from the third. The last equation then contains $z$ alone, and we can work backwards. This chapter turns that idea into a precise algorithm, then rewrites the algorithm in the language of matrices. The matrix language leads to matrix multiplication, to inverse matrices, and finally to a complete test for when a square system has exactly one solution.

## 2.2 Elimination: pivots, multipliers and back substitution

### The first column

The first equation is kept as it is. Its leading coefficient, the 2 in front of $x$, is the first **pivot**. To remove $x$ from the second equation we subtract a suitable multiple of the first equation. The second equation starts with $4x$ and the first with $2x$, so the right multiple is $4/2 = 2$. This number is the **multiplier** $\ell_{21}$ (read "ell two one": it is used on row 2 to clear column 1). Subtracting 2 times equation 1 from equation 2:

$$
(4x + 5y + 3z) - 2(2x + y + z) = 5 - 2\cdot 3 \quad\Longrightarrow\quad 3y + z = -1 .
$$

The third equation starts with $-2x$, so its multiplier is $\ell_{31} = -2/2 = -1$. Subtracting $-1$ times equation 1 means adding equation 1:

$$
(-2x + 5y + 6z) - (-1)(2x + y + z) = 5 - (-1)\cdot 3 \quad\Longrightarrow\quad 6y + 7z = 8 .
$$

We follow Strang's convention of always *subtracting* $\ell$ times the pivot row; a negative multiplier simply means that the subtraction is really an addition. With that convention every multiplier is given by one rule:

$$
\ell_{ij} = \frac{\text{entry to be eliminated, in row } i \text{ and column } j}{\text{pivot in column } j} .
$$

### The second column

The last two equations, $3y + z = -1$ and $6y + 7z = 8$, form a smaller system in $y$ and $z$ alone. Repeat the same step on it. The second pivot is 3, the coefficient of $y$ in the new second equation. The multiplier is $\ell_{32} = 6/3 = 2$:

$$
(6y + 7z) - 2(3y + z) = 8 - 2(-1) \quad\Longrightarrow\quad 5z = 10 .
$$

The third pivot is 5. Elimination has turned the original system into a *triangular* system with the same solutions:

$$
\begin{aligned}
2x + y + z &= 3\\
3y + z &= -1\\
5z &= 10 .
\end{aligned}
$$

### Back substitution

A triangular system is solved from the bottom up. The last equation gives $z = 10/5 = 2$. The middle equation then reads $3y + 2 = -1$, so $y = -1$. The first equation reads $2x - 1 + 2 = 3$, so $x = 1$. Strang calls this step *back substitution*.

Check the answer $(x, y, z) = (1, -1, 2)$ in the original equations: $2 - 1 + 2 = 3$, $4 - 5 + 6 = 5$, and $-2 - 5 + 12 = 5$. In the column picture, $1\cdot(2, 4, -2) - 1\cdot(1, 5, 5) + 2\cdot(1, 3, 6) = (3, 5, 5)$.

### The procedure in general

For an $n$ by $n$ system the same two stages work.

**Forward elimination.** For each column $j = 1, 2, \ldots, n - 1$ in turn: the entry in position $(j, j)$ is the pivot. For every row $i$ below it, compute $\ell_{ij} = (\text{entry } (i, j))/(\text{pivot})$ and subtract $\ell_{ij}$ times row $j$ from row $i$. This puts zeros below the pivot. When all columns are done, the coefficients form an upper triangular array, called $U$ (for *upper*), with the pivots on its main diagonal. The right-hand side $\mathbf{b}$ has become a new vector, called $\mathbf{c}$. As Strang puts it, $U$ is what happens to $A$ and $\mathbf{c}$ is what happens to $\mathbf{b}$.

**Back substitution.** Solve the last equation $u_{nn}x_n = c_n$ for $x_n$, then the previous one for $x_{n-1}$, and so on upwards:

$$
x_n = \frac{c_n}{u_{nn}}, \qquad x_i = \frac{1}{u_{ii}}\Big(c_i - \sum_{j = i + 1}^{n} u_{ij}\,x_j\Big) \quad\text{for } i = n - 1, \ldots, 1 .
$$

Both stages divide by pivots, so **pivots must not be zero**. Strang is emphatic about it in Lecture 2: he does not accept 0 as a pivot. Section 2.4 explains what to do when a zero turns up where a pivot should be.

For our example the pivots are 2, 3 and 5. Their product, 30, is the *determinant* of the matrix, a number Chapter 10 studies in detail. Strang mentions this in Lecture 2 as a preview: to find the determinant, multiply the pivots. (When rows have to be exchanged, a sign enters; Chapter 10 explains it.)

> **Key idea: elimination**
>
> Subtract multiples $\ell_{ij}$ of pivot rows from the rows below them until the coefficient matrix is upper triangular. The pivots are the diagonal entries of the triangular matrix $U$; they must be nonzero. Then solve the triangular system $U\mathbf{x} = \mathbf{c}$ from the bottom up.

### Watching elimination in the row picture

In two dimensions you can watch an elimination step happen. Take the system $2x + y = 4$, $6x + 8y = 22$, whose solution is $(1, 2)$. The multiplier is $\ell_{21} = 6/2 = 3$, and subtracting 3 times the first equation from the second gives $5y = 10$. Now imagine subtracting only a fraction of the way, $\ell$ times the first equation for $\ell = 0, 1, 2, 3$. The second equation becomes $(6 - 2\ell)x + (8 - \ell)y = 22 - 4\ell$. Every one of these lines still passes through $(1, 2)$, because $(1, 2)$ satisfies both original equations and therefore any combination of them: for $\ell = 1$, $4 + 14 = 18$; for $\ell = 2$, $2 + 12 = 14$; for $\ell = 3$, $0 + 10 = 10$.

The figure shows this family of lines. The second line turns about the solution point until, at $\ell = 3$, it becomes horizontal: $x$ has been eliminated and the line $y = 2$ can be read off directly. The first line never moves, and neither does the solution.

<!-- visual:f2-1 -->

## 2.3 The augmented matrix, and why elimination is legal

Writing $x$, $y$, $z$, plus signs and equals signs at every step is tiring, and it hides the fact that elimination only ever touches the numbers. Following Strang, we attach the right-hand side to the coefficient matrix as an extra column and call the result the **augmented matrix** $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$ ("augment" means "to add to"). The vertical bar is only a reminder of where the equals signs were. Each elimination step is now an operation on whole rows of this array, and the three steps of Section 2.2 read

$$
\left[\begin{array}{ccc|c} 2 & 1 & 1 & 3\\ 4 & 5 & 3 & 5\\ -2 & 5 & 6 & 5\end{array}\right]
\;\longrightarrow\;
\left[\begin{array}{ccc|c} 2 & 1 & 1 & 3\\ 0 & 3 & 1 & -1\\ 0 & 6 & 7 & 8\end{array}\right]
\;\longrightarrow\;
\left[\begin{array}{ccc|c} 2 & 1 & 1 & 3\\ 0 & 3 & 1 & -1\\ 0 & 0 & 5 & 10\end{array}\right]
= \begin{bmatrix} U & \mathbf{c}\end{bmatrix}.
$$

Notice that the right-hand column never influences the choice of multipliers; it is simply carried along. Strang points out that MATLAB exploits this: it finishes the work on $A$ first and only then goes back to process $\mathbf{b}$. Chapter 3 shows why this is so valuable: the work on $A$ can be recorded once and reused for every new right-hand side.

Why are we allowed to replace the equations by new ones? Because the new system has exactly the same solutions as the old.

> **Theorem 2.1 (elimination does not change the solutions)**
>
> Subtracting a multiple of one equation from another equation, or exchanging two equations, produces a system with exactly the same set of solutions.

**Proof.** Exchanging two equations does not change the list of conditions, only their order, so the solutions are the same. Now suppose we replace equation $i$ by (equation $i$) $-\ \ell$ (equation $j$), with $j \neq i$, and leave every other equation alone. If $\mathbf{x}$ solves the old system, it satisfies equations $i$ and $j$, so it satisfies their difference too; it is a solution of the new system. Conversely, if $\mathbf{x}$ solves the new system, it satisfies equation $j$ (unchanged) and the new equation $i$; adding $\ell$ times equation $j$ to the new equation $i$ gives back the old equation $i$, so $\mathbf{x}$ solves the old system too. The two systems have the same solutions. ∎

The key word in the proof is *reversible*: every elimination step can be undone (add back what was subtracted), so no information is lost and none is invented. Section 2.5 turns that sentence into a matrix statement.

## 2.4 When elimination breaks down

Elimination needs a nonzero number in each pivot position. Lecture 2 asks how this could fail, and the answer has two very different cases. We use small changes to our example to see both.

### Temporary failure: exchange rows

If the very first coefficient were 0, there would be no $x$ in the first equation and nothing to eliminate with. That does not make the system unsolvable. We simply exchange the first equation with a lower one that does contain $x$, and continue.

The same can happen later. Change the 5 in the middle of our matrix to 2:

$$
A' = \begin{bmatrix} 2 & 1 & 1\\ 4 & 2 & 3\\ -2 & 5 & 6\end{bmatrix}
\;\longrightarrow\;
\begin{bmatrix} 2 & 1 & 1\\ 0 & 0 & 1\\ 0 & 6 & 7\end{bmatrix} .
$$

The first column is cleared as before ($\ell_{21} = 2$, $\ell_{31} = -1$), but now the second pivot position holds a 0. Below it there is a 6, so we exchange rows 2 and 3:

$$
\begin{bmatrix} 2 & 1 & 1\\ 0 & 6 & 7\\ 0 & 0 & 1\end{bmatrix} .
$$

This is already upper triangular, with pivots 2, 6 and 1. With the right-hand side $(3, 5, 5)$ carried along the same way, back substitution gives $(x, y, z) = (3/4, 5/2, -1)$ (Worked example 2.1 below). This is a **temporary failure**: a row exchange repairs it, and the system still has exactly one solution.

### Permanent failure: no pivot available

Now change the 6 in the bottom corner of the original matrix to 1:

$$
A'' = \begin{bmatrix} 2 & 1 & 1\\ 4 & 5 & 3\\ -2 & 5 & 1\end{bmatrix}
\;\longrightarrow\;
\begin{bmatrix} 2 & 1 & 1\\ 0 & 3 & 1\\ 0 & 6 & 2\end{bmatrix}
\;\longrightarrow\;
\begin{bmatrix} 2 & 1 & 1\\ 0 & 3 & 1\\ 0 & 0 & 0\end{bmatrix} .
$$

The third pivot position holds 0, and there is no row below it to exchange with. This is a **permanent failure** (Strang calls it complete failure): the matrix has only two pivots. With the right-hand side $(3, 5, 5)$ the same steps produce $\mathbf{c} = (3, -1, 10)$, so the last equation reads $0 = 10$. No $\mathbf{x}$ satisfies that, and the system has no solution.

Change the right-hand side to $(3, 5, -5)$ and the last equation becomes $0 = 0$, which every $\mathbf{x}$ satisfies. Then $z$ can be chosen freely, and back substitution in the first two equations gives a whole line of solutions (Worked example 2.1). Either way the system does not have exactly one solution: the matrix $A''$ is *singular* in the sense of Chapter 1. Its third row is a combination of the first two, $(-2, 5, 1) = -5(2, 1, 1) + 2(4, 5, 3)$, so in the row picture the third plane contains the line where the first two meet or runs parallel to it.

> **Worked example 2.1: the two kinds of failure, finished**
>
> Temporary failure, $A'\mathbf{x} = (3, 5, 5)$. The augmented matrix goes $\left[\begin{array}{ccc|c} 2 & 1 & 1 & 3\\ 4 & 2 & 3 & 5\\ -2 & 5 & 6 & 5\end{array}\right] \to \left[\begin{array}{ccc|c} 2 & 1 & 1 & 3\\ 0 & 0 & 1 & -1\\ 0 & 6 & 7 & 8\end{array}\right] \to \left[\begin{array}{ccc|c} 2 & 1 & 1 & 3\\ 0 & 6 & 7 & 8\\ 0 & 0 & 1 & -1\end{array}\right]$, the last arrow being the exchange of rows 2 and 3.
>
> Back substitution: $z = -1$; then $6y - 7 = 8$ gives $y = 15/6 = 5/2$; then $2x + 5/2 - 1 = 3$ gives $x = 3/4$. Check in the original second equation: $4(3/4) + 2(5/2) + 3(-1) = 3 + 5 - 3 = 5$.
>
> Permanent failure, $A''\mathbf{x} = (3, 5, -5)$. The right-hand side becomes $(3,\ 5 - 6,\ -5 + 3) = (3, -1, -2)$ after the first column and $(3, -1, -2 + 2) = (3, -1, 0)$ after the second, so the last equation is $0 = 0$. Let $z = t$ be any number. The middle equation $3y + t = -1$ gives $y = -(1 + t)/3$, and the first equation gives $x = (3 - y - t)/2 = (5 - t)/3$.
>
> So the solutions are $\mathbf{x} = (5/3, -1/3, 0) + t(-1/3, -1/3, 1)$ for every number $t$. With $t = 2$: $\mathbf{x} = (1, -1, 2)$, and $A''\mathbf{x} = (2 - 1 + 2,\ 4 - 5 + 6,\ -2 - 5 + 2) = (3, 5, -5)$. The direction $(-1/3, -1/3, 1)$ solves $A''\mathbf{x} = \mathbf{0}$, which is exactly the "dependent columns" situation of Section 1.8.

> **Warning: a zero pivot position is not yet a verdict**
>
> A 0 in a pivot position means "look below". If some lower row has a nonzero entry in that column, exchange and carry on; nothing is wrong with the system. Only when the pivot position and everything below it are zero has elimination failed for good, and then the square matrix is singular. Section 2.11 proves that this test is completely reliable.

## 2.5 Elimination steps are matrix multiplications

### Rows times matrices

So far elimination is a list of instructions in words. The central move of 18.06 is to express every step as a matrix operation, because then the whole of elimination can be studied with algebra. We need one new observation, the row version of the column fact from Chapter 1.

Chapter 1 showed that a matrix times a column vector is a combination of the columns of the matrix. In the same way, a *row* vector times a matrix is a combination of the *rows* of the matrix:

$$
\begin{bmatrix} y_1 & y_2 & y_3\end{bmatrix}\begin{bmatrix} \text{row 1}\\ \text{row 2}\\ \text{row 3}\end{bmatrix} = y_1(\text{row 1}) + y_2(\text{row 2}) + y_3(\text{row 3}).
$$

For our matrix $A$, for instance, $\begin{bmatrix} 1 & -1 & 2\end{bmatrix}A = (2, 1, 1) - (4, 5, 3) + 2(-2, 5, 6)$, which is the row $\begin{bmatrix} -6 & 6 & 10\end{bmatrix}$. (Each entry is a dot product of the row vector with a column of $A$, so this is consistent with the entry-by-entry rule of Section 2.6.)

Now let a whole matrix $E$ multiply $A$ from the left. Row $i$ of the product $EA$ is (row $i$ of $E$) times $A$, which by the observation above is a combination of the rows of $A$, with coefficients taken from row $i$ of $E$. So **multiplying on the left by a matrix performs row operations**. Each row of the result is built from the rows of $A$ according to the recipe in the matching row of $E$.

### Elimination matrices

The first step of our example was "subtract 2 times row 1 from row 2, leave rows 1 and 3 alone". Row 1 of the result should be $1\cdot(\text{row 1})$, so row 1 of the matrix is $\begin{bmatrix}1 & 0 & 0\end{bmatrix}$. Row 3 likewise is $\begin{bmatrix}0 & 0 & 1\end{bmatrix}$. Row 2 of the result should be $-2(\text{row 1}) + 1(\text{row 2})$, so row 2 of the matrix is $\begin{bmatrix}-2 & 1 & 0\end{bmatrix}$. This is the **elimination matrix** $E_{21}$, named for the position (2, 1) that it clears:

$$
E_{21} = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 0 & 0 & 1\end{bmatrix},
\qquad
E_{21}A = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}\begin{bmatrix} 2 & 1 & 1\\ 4 & 5 & 3\\ -2 & 5 & 6\end{bmatrix} = \begin{bmatrix} 2 & 1 & 1\\ 0 & 3 & 1\\ -2 & 5 & 6\end{bmatrix}.
$$

It is the identity matrix with one extra entry, $-\ell_{21}$, in position (2, 1). (The matrix that does nothing at all is the identity $I$; Strang describes it as the number 1 of matrices.) As in Lecture 2, check a single entry: the (2, 3) entry of the product comes from row 2 of $E_{21}$ and column 3 of $A$, namely $(-2)(1) + (1)(3) + (0)(6) = 1$. That is the 1 in the new second row.

The other two steps are done the same way. Step 2 subtracts $\ell_{31} = -1$ times row 1 from row 3, so $E_{31}$ has $-\ell_{31} = +1$ in position (3, 1). Step 3 subtracts $\ell_{32} = 2$ times row 2 from row 3, so $E_{32}$ has $-2$ in position (3, 2):

$$
E_{31} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 1 & 0 & 1\end{bmatrix},
\qquad
E_{32} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & -2 & 1\end{bmatrix},
\qquad
E_{32}\big(E_{31}(E_{21}A)\big) = \begin{bmatrix} 2 & 1 & 1\\ 0 & 3 & 1\\ 0 & 0 & 5\end{bmatrix} = U .
$$

The whole of Section 2.2 is now one line: $E_{32}(E_{31}(E_{21}A)) = U$. Strang's comment in Lecture 2 is that this is why he likes matrix notation: the entire lecture fits into a few symbols.

### One matrix for the whole job

Is there a single matrix that takes $A$ to $U$ in one step? Yes: multiply the three elimination matrices together first,

$$
E = E_{32}E_{31}E_{21} = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 5 & -2 & 1\end{bmatrix}, \qquad EA = U, \qquad E\mathbf{b} = \begin{bmatrix} 3\\ -1\\ 10\end{bmatrix} = \mathbf{c}.
$$

This relies on the *associative law*, $E_{32}(E_{31}(E_{21}A)) = (E_{32}E_{31}E_{21})A$: we may move the parentheses as long as we keep the matrices in the same order. Section 2.7 proves it. Notice the entry 5 in the corner of $E$. It is not one of the multipliers. It appears because row 1 influences row 3 twice: directly (we added row 1 to row 3) and indirectly (row 2 lost 2 copies of row 1, and then row 3 lost 2 copies of that new row 2, so row 3 gained $2\cdot 2 = 4$ more copies of row 1). In total $1 + 4 = 5$. Chapter 3 shows how to avoid this tangle: the inverse of $E$ turns out to contain the multipliers 2, $-1$, 2 cleanly.

### Permutation matrices

A row exchange is also a matrix multiplication. To exchange rows 2 and 3, exchange rows 2 and 3 of the identity matrix:

$$
P_{23} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 0 & 1\\ 0 & 1 & 0\end{bmatrix}, \qquad P_{23}\begin{bmatrix} \text{row 1}\\ \text{row 2}\\ \text{row 3}\end{bmatrix} = \begin{bmatrix} \text{row 1}\\ \text{row 3}\\ \text{row 2}\end{bmatrix}.
$$

Row 2 of $P_{23}$ is $\begin{bmatrix}0 & 0 & 1\end{bmatrix}$, which picks out row 3, and row 3 of $P_{23}$ picks out row 2. Such matrices are called **permutation matrices**: the rows of the identity in a new order. In the temporary-failure example of Section 2.4, elimination was $P_{23}E_{31}E_{21}A' = U'$.

Lecture 2 adds a question with an instructive answer: could a matrix multiplying on the left exchange the *columns* of $\begin{bmatrix} a & b\\ c & d\end{bmatrix}$? No: left multiplication only ever combines rows. To act on columns, multiply on the right, because $A$ times a matrix combines the columns of $A$ (Section 2.6):

$$
\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}\begin{bmatrix} a & b\\ c & d\end{bmatrix} = \begin{bmatrix} c & d\\ a & b\end{bmatrix}\ \text{(rows exchanged)}, \qquad \begin{bmatrix} a & b\\ c & d\end{bmatrix}\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix} = \begin{bmatrix} b & a\\ d & c\end{bmatrix}\ \text{(columns exchanged)} .
$$

### Undoing a step

Every elimination step can be undone, and so every elimination matrix has an inverse. $E_{21}$ subtracts 2 times row 1 from row 2; to undo it, *add* 2 times row 1 back to row 2. The matrix that does that is

$$
E_{21}^{-1} = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}, \qquad E_{21}^{-1}E_{21} = I .
$$

Check the product: row 2 of $E_{21}^{-1}$ times $E_{21}$ is $2\cdot(1, 0, 0) + 1\cdot(-2, 1, 0) = (0, 1, 0)$, the second row of $I$. Only the sign of the multiplier changes. Lecture 2 ends on exactly this example, and Section 2.8 develops inverse matrices in general.

### Step through elimination yourself

The interactive below performs elimination one step at a time on any 3 by 3 system. At each step it shows the current augmented matrix with the pivot marked, the elimination matrix $E_{ij}$ (or exchange matrix $P_{ij}$) being applied, the multiplier, and the running product of all the step matrices. Start with the default system of this chapter and confirm that the running product after three steps is the matrix $E$ above, with the 5 in its corner. Then load the two failure presets of Section 2.4 and watch what the algorithm does when a zero appears in a pivot position.

<!-- visual:i2-1 -->

## 2.6 Multiplying matrices: four ways, and blocks

We have been multiplying matrices since Section 2.5; now we state the rule properly. Lecture 3 begins with it, stressing that there are several ways to organise the same calculation and that each one teaches something.

### When can two matrices be multiplied?

If $A$ is $m$ by $n$ and $B$ is $n$ by $p$, then $AB$ is defined and is $m$ by $p$. The number of columns of $A$ must equal the number of rows of $B$, because every row of $A$ will be paired with every column of $B$ entry by entry. The result has as many rows as $A$ and as many columns as $B$. If the inner sizes do not match, the product is simply not defined.

### Way 1: one entry at a time

The entry in row $i$ and column $j$ of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$:

$$
(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj} = \sum_{k=1}^{n} a_{ik}\,b_{kj} .
$$

The summation index $k$ runs along row $i$ of $A$ and down column $j$ of $B$ at the same time. This is the rule most people learn first, and the one to use for hand computation.

### Way 2: a column at a time

Column $j$ of $AB$ is $A$ times column $j$ of $B$. In other words, $B$'s columns can be multiplied by $A$ separately and placed side by side:

$$
A\begin{bmatrix} \mathbf{b}_1 & \mathbf{b}_2 & \cdots & \mathbf{b}_p\end{bmatrix} = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p\end{bmatrix}.
$$

Consequence: **every column of $AB$ is a combination of the columns of $A$**, with coefficients taken from the matching column of $B$.

### Way 3: a row at a time

Row $i$ of $AB$ is (row $i$ of $A$) times $B$. Consequence: **every row of $AB$ is a combination of the rows of $B$**, with coefficients taken from the matching row of $A$. This is the way elimination matrices act (Section 2.5).

### Way 4: columns times rows

A column vector with $m$ entries times a row vector with $p$ entries is a full $m$ by $p$ matrix, because every entry of the column multiplies every entry of the row. Lecture 3's example:

$$
\begin{bmatrix} 2\\ 3\\ 4\end{bmatrix}\begin{bmatrix} 1 & 6\end{bmatrix} = \begin{bmatrix} 2 & 12\\ 3 & 18\\ 4 & 24\end{bmatrix}.
$$

This matrix is very special: every column is a multiple of $(2, 3, 4)$ and every row is a multiple of $\begin{bmatrix}1 & 6\end{bmatrix}$. Such *rank one* matrices are the simplest building blocks there are. The fourth way says that **$AB$ is the sum of (column $k$ of $A$) times (row $k$ of $B$), for $k = 1$ to $n$**:

$$
AB = \sum_{k=1}^{n} (\text{column } k \text{ of } A)(\text{row } k \text{ of } B).
$$

Dot products (way 1) are also called *inner products*; column-times-row products (way 4) are called *outer products*.

### Why the four ways agree

All four ways compute the same numbers $a_{ik}b_{kj}$ and add them in the same groups; they differ only in the order in which the work is organised.

- Way 2: component $i$ of $A\mathbf{b}_j$ is (row $i$ of $A$) $\cdot\ \mathbf{b}_j = \sum_k a_{ik}b_{kj}$, which is the way 1 entry.
- Way 3: entry $j$ of (row $i$ of $A$)$B$ is the same dot product $\sum_k a_{ik}b_{kj}$.
- Way 4: the $(i, j)$ entry of (column $k$ of $A$)(row $k$ of $B$) is $a_{ik}b_{kj}$; adding over $k$ gives $\sum_k a_{ik}b_{kj}$ again.

So the four ways produce identical matrices. They also cost the same: each of the $mp$ entries needs $n$ multiplications, a total of $mnp$ (ZoomNotes notes this). For two square $n$ by $n$ matrices that is $n^3$ multiplications.

> **Worked example 2.2: one product, four ways**
>
> Let $A = \begin{bmatrix} 1 & 2\\ 0 & 1\\ 3 & -1\end{bmatrix}$ (3 by 2) and $B = \begin{bmatrix} 2 & 0 & 1\\ 1 & 3 & -2\end{bmatrix}$ (2 by 3). The product $AB$ is 3 by 3.
>
> Way 1, the (2, 3) entry: row 2 of $A$ is $\begin{bmatrix}0 & 1\end{bmatrix}$ and column 3 of $B$ is $(1, -2)$, so $(AB)_{23} = 0\cdot 1 + 1\cdot(-2) = -2$.
>
> Way 2, column 2 of $AB$: $A(0, 3) = 0\cdot(1, 0, 3) + 3\cdot(2, 1, -1) = (6, 3, -3)$.
>
> Way 3, row 3 of $AB$: $3\begin{bmatrix}2 & 0 & 1\end{bmatrix} - 1\begin{bmatrix}1 & 3 & -2\end{bmatrix} = \begin{bmatrix}5 & -3 & 5\end{bmatrix}$.
>
> Way 4, the whole product as column 1 of $A$ times row 1 of $B$ plus column 2 of $A$ times row 2 of $B$: $\begin{bmatrix}1\\0\\3\end{bmatrix}\begin{bmatrix}2 & 0 & 1\end{bmatrix} + \begin{bmatrix}2\\1\\-1\end{bmatrix}\begin{bmatrix}1 & 3 & -2\end{bmatrix} = \begin{bmatrix}2 & 0 & 1\\0 & 0 & 0\\6 & 0 & 3\end{bmatrix} + \begin{bmatrix}2 & 6 & -4\\1 & 3 & -2\\-1 & -3 & 2\end{bmatrix}$, which adds up to $\begin{bmatrix}4 & 6 & -3\\1 & 3 & -2\\5 & -3 & 5\end{bmatrix}$.
>
> All four agree: the (2, 3) entry is $-2$, column 2 is $(6, 3, -3)$, row 3 is $\begin{bmatrix}5 & -3 & 5\end{bmatrix}$. In the other order, $BA$ is a 2 by 2 matrix, $BA = \begin{bmatrix}5 & 3\\ -5 & 7\end{bmatrix}$: not even the same shape as $AB$.

The figure below shows the four ways on this example. Each panel highlights the pieces of $A$ and $B$ that produce the highlighted part of $AB$: one entry, one column, one row, and finally two rank-one layers that add up to the whole product.

<!-- visual:f2-2 -->

### Block multiplication

A matrix can be cut into rectangular blocks, and the blocks can be multiplied as if they were numbers, provided the cuts are compatible. For matrices cut into 2 by 2 arrays of blocks, Lecture 3 gives the rule

$$
\begin{bmatrix} A_1 & A_2\\ A_3 & A_4\end{bmatrix}\begin{bmatrix} B_1 & B_2\\ B_3 & B_4\end{bmatrix} = \begin{bmatrix} A_1B_1 + A_2B_3 & A_1B_2 + A_2B_4\\ A_3B_1 + A_4B_3 & A_3B_2 + A_4B_4\end{bmatrix},
$$

exactly like 2 by 2 multiplication with numbers, except that the order of each product must be kept ($A_1B_1$, not $B_1A_1$). The condition is that every product $A_iB_j$ that appears must be defined: the column cut of the left matrix must match the row cut of the right matrix. Why does it work? The $(i, j)$ entry of the product is $\sum_k a_{ik}b_{kj}$; cutting the sum over $k$ into the part with $k$ in the first block of columns and the part with $k$ in the second block gives precisely the two terms such as $A_1B_1 + A_2B_3$. Strang remarks that nobody sees instantly that it works, but checking the sums shows that all these ways perform the same multiplications.

> **Worked example 2.3: inverting a block triangular matrix**
>
> Let $C = \begin{bmatrix} 2 & 1\\ 1 & 3\end{bmatrix}$ and let $M$ be the 4 by 4 matrix with blocks $\begin{bmatrix} I & C\\ 0 & I\end{bmatrix}$, where $I$ and $0$ are the 2 by 2 identity and zero matrices.
>
> Block rule: $\begin{bmatrix} I & C\\ 0 & I\end{bmatrix}\begin{bmatrix} I & -C\\ 0 & I\end{bmatrix} = \begin{bmatrix} I\cdot I + C\cdot 0 & I(-C) + C\,I\\ 0\cdot I + I\cdot 0 & 0(-C) + I\cdot I\end{bmatrix} = \begin{bmatrix} I & 0\\ 0 & I\end{bmatrix}$.
>
> So the block matrix with $-C$ in the corner undoes $M$, with eight block products (most of them trivial, since they involve $I$ or $0$) instead of sixteen dot products of length 4. Similarly $M^2 = \begin{bmatrix} I & 2C\\ 0 & I\end{bmatrix}$; written out in full, $M^2$ has rows $(1, 0, 4, 2)$, $(0, 1, 2, 6)$, $(0, 0, 1, 0)$, $(0, 0, 0, 1)$.

## 2.7 The laws of matrix multiplication

### The associative law

> **Theorem 2.2 (associative law)**
>
> If $A$ is $m$ by $n$, $B$ is $n$ by $p$ and $C$ is $p$ by $q$, then $(AB)C = A(BC)$.

In Lecture 2 Strang calls this law highly important, since many proofs in linear algebra consist of nothing more than moving parentheses, and admits that proving it means going into the details of matrix multiplication. Here are the details.

**Proof.** Both sides are $m$ by $q$ matrices. Compare their $(i, j)$ entries. Using the entry rule twice,

$$
\big((AB)C\big)_{ij} = \sum_{l=1}^{p} (AB)_{il}\,c_{lj} = \sum_{l=1}^{p}\Big(\sum_{k=1}^{n} a_{ik}b_{kl}\Big)c_{lj} = \sum_{l=1}^{p}\sum_{k=1}^{n} a_{ik}\,b_{kl}\,c_{lj},
$$

$$
\big(A(BC)\big)_{ij} = \sum_{k=1}^{n} a_{ik}\,(BC)_{kj} = \sum_{k=1}^{n} a_{ik}\Big(\sum_{l=1}^{p} b_{kl}c_{lj}\Big) = \sum_{k=1}^{n}\sum_{l=1}^{p} a_{ik}\,b_{kl}\,c_{lj}.
$$

Both are the sum of the same $np$ terms $a_{ik}b_{kl}c_{lj}$, one for each pair $(k, l)$, only added in a different order. A finite sum of numbers does not depend on the order of addition, so the entries are equal. ∎

There is also a one-line reason that explains *why* the law must hold. For every vector $\mathbf{x}$, $(AB)\mathbf{x} = A(B\mathbf{x})$: by way 2, the columns of $AB$ are $A\mathbf{b}_j$, so $(AB)\mathbf{x} = \sum_j x_j A\mathbf{b}_j = A\big(\sum_j x_j\mathbf{b}_j\big) = A(B\mathbf{x})$ by linearity. So $AB$ is the matrix that does "first $B$, then $A$". Applying "first $C$, then $B$, then $A$" can be grouped either way.

Associativity has a practical side. The two groupings give the same answer at very different costs. If $A$ is 3 by 5, $B$ is 5 by 2 and $C$ is 2 by 6, computing $(AB)C$ costs $3\cdot5\cdot2 + 3\cdot2\cdot6 = 30 + 36 = 66$ multiplications, while $A(BC)$ costs $5\cdot2\cdot6 + 3\cdot5\cdot6 = 60 + 90 = 150$. (Problem Set 1 asks the same question with other sizes.) Even more striking: to compute $AB\mathbf{x}$ for square $n$ by $n$ matrices, $A(B\mathbf{x})$ needs only $2n^2$ multiplications, while forming $AB$ first needs $n^3$.

### The other familiar laws

Matrix multiplication distributes over addition, $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$: the $(i, j)$ entry of $A(B + C)$ is $\sum_k a_{ik}(b_{kj} + c_{kj}) = \sum_k a_{ik}b_{kj} + \sum_k a_{ik}c_{kj}$. Scalars can move freely: $c(AB) = (cA)B = A(cB)$. The identity matrix leaves everything unchanged: $IA = A = AI$ (with identities of the appropriate sizes). Powers of a square matrix behave as expected, $A^pA^q = A^{p+q}$, because of associativity.

### The law that fails: AB is usually not BA

Order matters. Sometimes $BA$ is not even defined when $AB$ is, or it has a different shape (Worked example 2.2). Even for square matrices of the same size the two orders usually differ. Two geometric matrices make this vivid. Let $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, which rotates every vector by $90^\circ$ counterclockwise, and $F = \begin{bmatrix} 1 & 0\\ 0 & -1\end{bmatrix}$, which reflects across the horizontal axis. Then

$$
RF = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}, \qquad FR = \begin{bmatrix} 0 & -1\\ -1 & 0\end{bmatrix}.
$$

$RF$ means "reflect first, then rotate", and the result is the reflection across the line $y = x$. $FR$ means "rotate first, then reflect", and the result is the reflection across the line $y = -x$. Different actions, different matrices. Elimination matrices show the same thing: $E_{32}E_{21}$ has the entry $4 = \ell_{32}\ell_{21}$ in its corner, while $E_{21}E_{32}$ does not,

$$
E_{32}E_{21} = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 4 & -2 & 1\end{bmatrix}, \qquad E_{21}E_{32} = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 0 & -2 & 1\end{bmatrix}.
$$

As Strang says in Lecture 2, you must keep the matrices in their given order, but you may move the parentheses.

## 2.8 Inverse matrices

### Undoing a matrix

A matrix $A$ turns an input $\mathbf{x}$ into an output $A\mathbf{x}$. The inverse matrix, when it exists, turns the output back into the input. Think of a gift: first you put the present in a box, then you wrap the box. To undo this you unwrap first and open the box second: the last thing done is the first thing undone. The analogy fails in one important way. Every gift can be unwrapped, but not every matrix can be undone. A matrix that sends two different inputs to the same output, or sends a nonzero vector to zero, has destroyed information that no inverse can restore. Section 2.9 is about those matrices.

**Definition.** A square matrix $A$ is **invertible** if there is a matrix $A^{-1}$ ("A inverse") with

$$
A^{-1}A = I \qquad\text{and}\qquad AA^{-1} = I .
$$

A square matrix that is not invertible is called **singular**. (Rectangular matrices cannot have an inverse in this two-sided sense; Chapter 18 studies one-sided inverses for them.)

### Basic facts, with proofs

**An inverse is unique.** Suppose $BA = I$ and $AC = I$. Then

$$
B = BI = B(AC) = (BA)C = IC = C .
$$

The middle step is the associative law. So a matrix cannot have two different inverses, and the notation $A^{-1}$ is justified. (This short argument appears in ZoomNotes.)

**The inverse of an inverse is the original:** $(A^{-1})^{-1} = A$, because the two equations in the definition are symmetric in $A$ and $A^{-1}$.

**The inverse of a product reverses the order.** If $A$ and $B$ are invertible $n$ by $n$ matrices, then $AB$ is invertible and

$$
(AB)^{-1} = B^{-1}A^{-1} .
$$

Proof: check both products, moving parentheses with the associative law. $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$, and $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I$. ∎ This is the gift rule: $B$ acts first, so it must be undone last. The same argument gives $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$ for any number of factors. Strang proves this at the start of Lecture 4, and Chapter 3 uses it constantly.

**Simple inverses.** An elimination matrix is inverted by changing the sign of its multiplier (Section 2.5). A diagonal matrix with nonzero diagonal entries $d_1, \ldots, d_n$ is inverted by the diagonal matrix with entries $1/d_1, \ldots, 1/d_n$. A permutation matrix that exchanges two rows is its own inverse, since exchanging the same rows again restores the order.

### The inverse of a 2 by 2 matrix

For $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$, swap the diagonal entries, change the signs of the other two, and multiply:

$$
\begin{bmatrix} a & b\\ c & d\end{bmatrix}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix} = \begin{bmatrix} ad - bc & -ab + ba\\ cd - dc & -cb + da\end{bmatrix} = (ad - bc)\,I .
$$

Multiplying in the other order gives $(ad - bc)I$ as well (check it). So when $ad - bc \neq 0$,

$$
A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix} .
$$

The number $ad - bc$ is the same $D$ that decided in Chapter 1 whether two columns fill the plane; it is the determinant of $A$. Section 2.9 shows that when $ad - bc = 0$ there is no inverse at all.

> **Worked example 2.4: inverting a 2 by 2 matrix and using the inverse**
>
> Let $A = \begin{bmatrix} 2 & 5\\ 1 & 3\end{bmatrix}$. Then $ad - bc = 6 - 5 = 1$, so $A^{-1} = \begin{bmatrix} 3 & -5\\ -1 & 2\end{bmatrix}$.
>
> Check: $AA^{-1} = \begin{bmatrix} 6 - 5 & -10 + 10\\ 3 - 3 & -5 + 6\end{bmatrix} = I$.
>
> To solve $A\mathbf{x} = (1, 1)$, multiply both sides by $A^{-1}$: $\mathbf{x} = A^{-1}(1, 1) = (3 - 5,\ -1 + 2) = (-2, 1)$. Check: $2(-2) + 5(1) = 1$ and $-2 + 3(1) = 1$.

Multiplying by $A^{-1}$ is a clean way to *write* the solution, $\mathbf{x} = A^{-1}\mathbf{b}$. It is usually not the best way to *compute* it: ZoomNotes notes that computing $A^{-1}$ is not efficient for solving $A\mathbf{x} = \mathbf{b}$, and that elimination should be used instead. Chapter 3 counts the operations and shows why.

## 2.9 Singular matrices: when no inverse exists

Lecture 3 turns to the negative case with a 2 by 2 example. Take

$$
A = \begin{bmatrix} 3 & 6\\ 1 & 2\end{bmatrix} .
$$

Here $ad - bc = 6 - 6 = 0$, so the formula breaks down. Strang gives two further reasons, and the second is the one that generalises.

**The column reason.** By way 2 of Section 2.6, every column of $AB$ is a combination of the columns of $A$, whatever $B$ is. The columns of this $A$ are $(3, 1)$ and $(6, 2) = 2(3, 1)$, which lie on one line through the origin. So every column of every product $AB$ lies on that line. The columns of $I$, namely $(1, 0)$ and $(0, 1)$, are not on it. Hence $AB = I$ is impossible: no $B$ can be an inverse.

**The null-vector reason.** There is a nonzero vector that $A$ sends to zero: $\mathbf{x} = (2, -1)$ gives $A\mathbf{x} = 2(3, 1) - (6, 2) = (0, 0)$. That alone rules out an inverse.

> **Theorem 2.3 (a nonzero solution of Ax = 0 forbids an inverse)**
>
> If $A\mathbf{x} = \mathbf{0}$ for some vector $\mathbf{x} \neq \mathbf{0}$, then $A$ is not invertible.

**Proof.** Suppose $A^{-1}$ existed. Multiply both sides of $A\mathbf{x} = \mathbf{0}$ on the left by $A^{-1}$: the left side becomes $A^{-1}A\mathbf{x} = I\mathbf{x} = \mathbf{x}$ and the right side becomes $A^{-1}\mathbf{0} = \mathbf{0}$. So $\mathbf{x} = \mathbf{0}$, contradicting $\mathbf{x} \neq \mathbf{0}$. Hence no inverse exists. ∎

Strang's way of saying it in Lecture 3: once $A$ has taken a nonzero vector to zero, no matrix can bring it back, because every matrix sends zero to zero.

The figure below shows both reasons for the matrix $A$ above. The two columns lie on the dashed line $y = x/3$. Twice the first column, followed by minus the second column, returns exactly to the origin: that closed path is the statement $A(2, -1) = \mathbf{0}$. The targets $(1, 0)$ and $(0, 1)$, the columns of $I$, sit off the line, out of reach of every combination.

<!-- visual:f2-3 -->

For 2 by 2 matrices we can now settle invertibility completely.

> **Theorem 2.4 (2 by 2 matrices)**
>
> $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$ is invertible if and only if $ad - bc \neq 0$.

**Proof.** If $ad - bc \neq 0$, the formula of Section 2.8 gives the inverse. If $ad - bc = 0$, look at the vectors $(d, -c)$ and $(b, -a)$: $A(d, -c) = (ad - bc,\ cd - dc) = (0, 0)$ and $A(b, -a) = (ab - ba,\ cb - da) = (0, 0)$. If either vector is nonzero, Theorem 2.3 says $A$ is not invertible. If both are zero, then $a = b = c = d = 0$, and $A$ is the zero matrix, which sends every vector (for example $(1, 0)$) to zero and is certainly not invertible. ∎

## 2.10 Gauss–Jordan elimination: computing the inverse

### Finding the inverse is solving n systems

How do we find $A^{-1}$ for a larger matrix? Look at $AA^{-1} = I$ one column at a time (way 2 of Section 2.6). Column $j$ of $AA^{-1}$ is $A$ times column $j$ of $A^{-1}$, and it must equal column $j$ of $I$, the unit vector $\mathbf{e}_j$. So the columns $\mathbf{x}_1, \ldots, \mathbf{x}_n$ of the inverse are the solutions of $n$ linear systems with the same matrix:

$$
A\mathbf{x}_1 = \mathbf{e}_1, \quad A\mathbf{x}_2 = \mathbf{e}_2, \quad \ldots, \quad A\mathbf{x}_n = \mathbf{e}_n .
$$

(Problem Set 1 makes the same point from the other side: if $\mathbf{x}_1, \mathbf{x}_2, \mathbf{x}_3$ solve these three systems and are placed as the columns of $X$, then $AX = I$.)

### Gauss–Jordan: all right-hand sides at once

Since all $n$ systems share the matrix $A$, solve them together: augment $A$ with all $n$ right-hand sides at once, that is, with the identity matrix, and do elimination on the long matrix $\begin{bmatrix} A & I\end{bmatrix}$. Gauss would stop when the left half is upper triangular and then back-substitute. Jordan, as Strang tells it in Lecture 3, says keep going:

1. Eliminate downwards (Gauss) to make the left half upper triangular.
2. Eliminate upwards (Jordan): use each pivot to clear the entries above it, working from the last pivot back to the first.
3. Divide each row by its pivot.

When the left half has become $I$, the right half is $A^{-1}$:

$$
\begin{bmatrix} A & I\end{bmatrix} \;\longrightarrow\; \begin{bmatrix} I & A^{-1}\end{bmatrix} .
$$

**Why it works.** Every step multiplies the long matrix on the left by an elementary matrix (an elimination matrix, a permutation matrix, or a diagonal matrix that divides rows by pivots). Let $E$ be the product of all of them. Multiplying a long matrix by $E$ multiplies each half by $E$, so the whole process sends $\begin{bmatrix} A & I\end{bmatrix}$ to $\begin{bmatrix} EA & EI\end{bmatrix} = \begin{bmatrix} EA & E\end{bmatrix}$. We stopped when the left half became $I$, so $EA = I$. And $E$ is a product of invertible matrices, hence invertible, with $A = E^{-1}$; therefore $AE = E^{-1}E = I$ as well. So $E$ is the two-sided inverse of $A$, and it is sitting in the right half. Strang puts it compactly: $E$ times $A$ is the identity, which tells us what $E$ has to be.

> **Worked example 2.5: Gauss–Jordan on a 2 by 2 matrix**
>
> Take $A = \begin{bmatrix} 2 & 5\\ 1 & 3\end{bmatrix}$ from Worked example 2.4.
>
> Down: subtract $\tfrac12$ row 1 from row 2. $\left[\begin{array}{cc|cc} 2 & 5 & 1 & 0\\ 1 & 3 & 0 & 1\end{array}\right] \to \left[\begin{array}{cc|cc} 2 & 5 & 1 & 0\\ 0 & \tfrac12 & -\tfrac12 & 1\end{array}\right]$. The pivots are 2 and $\tfrac12$.
>
> Up: subtract 10 times row 2 from row 1 (the multiplier is $5/\tfrac12 = 10$). $\to \left[\begin{array}{cc|cc} 2 & 0 & 6 & -10\\ 0 & \tfrac12 & -\tfrac12 & 1\end{array}\right]$.
>
> Divide by the pivots: row 1 by 2, row 2 by $\tfrac12$. $\to \left[\begin{array}{cc|cc} 1 & 0 & 3 & -5\\ 0 & 1 & -1 & 2\end{array}\right]$.
>
> The right half is $A^{-1} = \begin{bmatrix} 3 & -5\\ -1 & 2\end{bmatrix}$, matching the formula of Section 2.8.

> **Worked example 2.6: Gauss–Jordan on a 3 by 3 matrix**
>
> Take $A = \begin{bmatrix} 1 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 2\end{bmatrix}$ and start from $\left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0\\ 1 & 2 & 1 & 0 & 1 & 0\\ 0 & 1 & 2 & 0 & 0 & 1\end{array}\right]$.
>
> Down, column 1: row 2 minus row 1 ($\ell_{21} = 1$); row 3 needs nothing ($\ell_{31} = 0$). $\to \left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0\\ 0 & 1 & 1 & -1 & 1 & 0\\ 0 & 1 & 2 & 0 & 0 & 1\end{array}\right]$.
>
> Down, column 2: row 3 minus row 2 ($\ell_{32} = 1$). $\to \left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0\\ 0 & 1 & 1 & -1 & 1 & 0\\ 0 & 0 & 1 & 1 & -1 & 1\end{array}\right]$. The pivots are 1, 1, 1.
>
> Up, column 3: row 2 minus row 3. $\to \left[\begin{array}{ccc|ccc} 1 & 1 & 0 & 1 & 0 & 0\\ 0 & 1 & 0 & -2 & 2 & -1\\ 0 & 0 & 1 & 1 & -1 & 1\end{array}\right]$.
>
> Up, column 2: row 1 minus row 2. $\to \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 3 & -2 & 1\\ 0 & 1 & 0 & -2 & 2 & -1\\ 0 & 0 & 1 & 1 & -1 & 1\end{array}\right]$. All pivots are 1, so no division is needed.
>
> So $A^{-1} = \begin{bmatrix} 3 & -2 & 1\\ -2 & 2 & -1\\ 1 & -1 & 1\end{bmatrix}$. Check one row of $AA^{-1}$: row 2 of $A$ is $\begin{bmatrix}1 & 2 & 1\end{bmatrix}$, and $1(3, -2, 1) + 2(-2, 2, -1) + 1(1, -1, 1) = (0, 1, 0)$, the second row of $I$. The other rows check the same way.

What if $A$ is singular? Then Gauss–Jordan meets a permanent failure on the way down. For the matrix $S = \begin{bmatrix} 1 & 2 & 4\\ 0 & 1 & 1\\ 2 & 3 & 7\end{bmatrix}$ of Chapter 1, the downward steps give rows $(1, 2, 4)$, $(0, 1, 1)$ and $(0, 0, 0)$: a zero row, no third pivot, and no way to make the left half into $I$. The method itself reports that there is no inverse.

A useful by-product: if $A$ is upper triangular with nonzero diagonal, only the upward steps and the divisions are needed, and they never create entries below the diagonal. So **the inverse of an upper triangular matrix is upper triangular** (Exercise 13 computes one), and in the same way the inverse of a lower triangular matrix is lower triangular.

## 2.11 The pivot test: when is a square matrix invertible?

We now have three ways of looking at one square matrix: elimination (does it produce $n$ pivots?), inverses (does $A^{-1}$ exist?) and equations (can $A\mathbf{x} = \mathbf{b}$ always be solved, and uniquely?). The final section shows that for square matrices these questions always have the same answer. The tool is a precise version of the warning at the end of Section 2.4.

> **Theorem 2.5 (the pivot test)**
>
> Let $A$ be $n$ by $n$. Run elimination on $A$, exchanging rows whenever a pivot position holds 0 and a lower row has a nonzero entry in that column. Exactly one of two things happens. (a) Elimination produces $n$ nonzero pivots; then $A$ is invertible. (b) At some column $k$ the pivot position and every entry below it are 0; then there is a vector $\mathbf{x} \neq \mathbf{0}$ with $A\mathbf{x} = \mathbf{0}$, so $A$ is singular.

**Proof of (a).** Elimination has produced $MA = U$, where $M$ is the product of the elimination and permutation matrices used, and $U$ is upper triangular with nonzero diagonal entries $u_{11}, \ldots, u_{nn}$. Continue exactly as in Gauss–Jordan: upward elimination steps clear the entries above the pivots, and dividing each row by its pivot (multiplying by the diagonal matrix with entries $1/u_{ii}$) turns the diagonal into 1s. All these steps are multiplications by invertible matrices, so altogether $M'A = I$ for an invertible matrix $M'$. Then $A = (M')^{-1}$, and $A$ is invertible with inverse $M'$. ∎

**Proof of (b).** Suppose elimination has cleared columns $1, \ldots, k - 1$, with nonzero pivots $w_{11}, \ldots, w_{k-1,k-1}$, and that in column $k$ the entries in rows $k, k + 1, \ldots, n$ are all zero. At that moment we have $MA = W$, with $M$ invertible (a product of elimination and permutation matrices). We build a nonzero $\mathbf{x}$ with $W\mathbf{x} = \mathbf{0}$. Set $x_k = 1$ and $x_{k+1} = \cdots = x_n = 0$.

- Rows $k$ to $n$ of $W$: their entries in columns $1, \ldots, k - 1$ are zero (those columns were cleared below their pivots), and their entries in column $k$ are zero by assumption. Since $x_j = 0$ for $j > k$, each of these rows gives 0 in $W\mathbf{x}$, whatever $x_1, \ldots, x_{k-1}$ are.
- Rows 1 to $k - 1$: they require $\sum_{j<k} w_{ij}x_j + w_{ik} = 0$. In the first $k - 1$ columns, rows $1$ to $k - 1$ form a square block whose entries below the diagonal are zero (each column was cleared below its pivot), so this is an upper triangular system for $x_1, \ldots, x_{k-1}$ with nonzero diagonal entries $w_{11}, \ldots, w_{k-1,k-1}$. Back substitution solves it.

So $W\mathbf{x} = \mathbf{0}$ with $x_k = 1$, hence $\mathbf{x} \neq \mathbf{0}$. Finally $A\mathbf{x} = M^{-1}W\mathbf{x} = M^{-1}\mathbf{0} = \mathbf{0}$, and Theorem 2.3 says $A$ is not invertible. ∎

Three examples. The matrix of Section 2.2 has pivots 2, 3, 5, so it is invertible. The 3 by 3 matrix of Section 1.6, with rows $(2, 1, 0)$, $(1, 3, 1)$, $(0, 1, 2)$, has pivots 2, $5/2$ and $8/5$ (subtract $\tfrac12$ row 1 from row 2, then $\tfrac25$ of the new row 2 from row 3), so it too is invertible; this settles the question left open in Chapter 1. The matrix $A''$ of Section 2.4 fails at column 3, and the proof of (b) produces $\mathbf{x}$ with $x_3 = 1$: the equation $3x_2 + 1 = 0$ gives $x_2 = -1/3$, and $2x_1 + x_2 + 1 = 0$ gives $x_1 = -1/3$, the direction found in Worked example 2.1.

### One-sided inverses are enough

In Lecture 3 Strang remarks that for square matrices a left inverse is automatically a right inverse, and that this is not easy to prove. The pivot test proves it.

> **Theorem 2.6 (one-sided inverses of square matrices)**
>
> Let $A$ and $B$ be $n$ by $n$. If $BA = I$, then $A$ is invertible and $B = A^{-1}$, so also $AB = I$. Likewise, if $AB = I$, then $BA = I$.

**Proof.** Suppose $BA = I$. If $A\mathbf{x} = \mathbf{0}$, then $\mathbf{x} = I\mathbf{x} = BA\mathbf{x} = B\mathbf{0} = \mathbf{0}$. So no nonzero vector solves $A\mathbf{x} = \mathbf{0}$, case (b) of the pivot test is impossible, and case (a) says $A$ is invertible. Then $B = B(AA^{-1}) = (BA)A^{-1} = A^{-1}$. For the second statement, apply the first to $AB = I$ with the roles exchanged: $A$ is a left inverse of $B$, so $B$ is invertible with $B^{-1} = A$, and therefore $BA = BB^{-1} = I$. ∎

### Everything at once

> **Theorem 2.7 (invertible matrices)**
>
> For a square $n$ by $n$ matrix $A$ the following statements are all true or all false. (1) $A$ is invertible. (2) Elimination, with row exchanges allowed, produces $n$ nonzero pivots. (3) The only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{x} = \mathbf{0}$. (4) $A\mathbf{x} = \mathbf{b}$ has at least one solution for every $\mathbf{b}$. (5) $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.

**Proof.** We show (1) ⇒ (5) ⇒ (4) ⇒ (1), and (1) ⇒ (3) ⇒ (2) ⇒ (1).

- (1) ⇒ (5): $\mathbf{x} = A^{-1}\mathbf{b}$ is a solution, since $A(A^{-1}\mathbf{b}) = \mathbf{b}$; and any solution satisfies $\mathbf{x} = A^{-1}A\mathbf{x} = A^{-1}\mathbf{b}$, so it is the only one.
- (5) ⇒ (4): exactly one solution is in particular at least one.
- (4) ⇒ (1): solve $A\mathbf{x}_j = \mathbf{e}_j$ for $j = 1, \ldots, n$ and put the solutions into the columns of $X$. Then $AX = I$, and Theorem 2.6 shows that $A$ is invertible.
- (1) ⇒ (3): if $A\mathbf{x} = \mathbf{0}$ then $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$.
- (3) ⇒ (2): if elimination failed, case (b) of the pivot test would produce a nonzero solution of $A\mathbf{x} = \mathbf{0}$.
- (2) ⇒ (1): case (a) of the pivot test. ∎

This theorem keeps the promise of Chapter 1: for a square matrix, "nonsingular" (exactly one solution for every $\mathbf{b}$) and "invertible" mean the same thing, and a matrix whose columns have a combination equal to zero, with coefficients not all zero, is singular and leaves some right-hand sides unreachable. Later chapters add more statements to the list: the columns are independent (Chapter 6) and the determinant is not zero (Chapter 10).

> **Limitation: exact arithmetic versus computers**
>
> The pivot test is exact: a pivot is either zero or it is not. Computers work with rounded numbers, so a pivot that "should" be zero may come out as $10^{-16}$, and a genuine but tiny pivot can wreck the accuracy of everything after it. Chapter 3 shows how software protects itself, by exchanging rows even when exact arithmetic does not require it.

## 2.12 Exercises

1. **(Computation)** Solve $2x + 3y = 8$, $4x + 11y = 26$ by elimination: give the multiplier, both pivots and the solution. Which value of the coefficient 11 would make the system singular? For that value, what must the right-hand side 26 be replaced by to give infinitely many solutions?
2. **(Computation)** Solve $A\mathbf{x} = \mathbf{b}$ with $A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 6 & 1\\ 1 & 1 & 4\end{bmatrix}$ and $\mathbf{b} = (1, -1, 5)$ by elimination on the augmented matrix followed by back substitution. List the multipliers and pivots.
3. **(Concept)** For $A = \begin{bmatrix} 1 & 1 & 1\\ 2 & k & 4\\ 3 & 5 & 7\end{bmatrix}$, find the value of $k$ that forces a row exchange and the value of $k$ that makes elimination fail permanently. For the second value, find which right-hand sides $\mathbf{b}$ still allow a solution.
4. **(Computation)** For the matrix of Exercise 2, write down $E_{21}$, $E_{31}$, $E_{32}$, compute $E = E_{32}E_{31}E_{21}$, and verify that $EA = U$ and $E\mathbf{b} = \mathbf{c}$.
5. **(Computation)** Continuing Exercise 4, write down $E_{21}^{-1}$, $E_{31}^{-1}$, $E_{32}^{-1}$ and compute the product $E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}$. Verify that it is the inverse of $E$, and compare its entries with the multipliers.
6. **(Computation)** Compute $AB$ for $A = \begin{bmatrix} 1 & -1\\ 2 & 0\\ 0 & 3\end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1\\ 1 & 4\end{bmatrix}$ in all four ways: entries, columns, rows, and columns times rows.
7. **(Concept)** $A$ is 3 by 4, $B$ is 4 by 2, $C$ is 2 by 3 and $D$ is 4 by 4. Which of $AB$, $BA$, $ABC$, $BCA$, $DA$, $AD$, $DB$, $CB$ are defined, and what are their sizes? How many multiplications do $(AB)C$ and $A(BC)$ need?
8. **(Proof)** Prove that if $A$ is invertible and $AB = AC$, then $B = C$. Show by an example with $A = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$ that the conclusion can fail when $A$ is singular.
9. **(Computation)** Find the permutation matrix $P$ that exchanges rows 1 and 3 of a 3 by 3 matrix. For $A = \begin{bmatrix} 1 & 2 & 3\\ 4 & 5 & 6\\ 7 & 8 & 9\end{bmatrix}$ compute $PA$ and $AP$, describe what each does, and show that $P^2 = I$.
10. **(Computation and concept)** Find all 2 by 2 matrices $B$ that commute with $J = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$, that is, $JB = BJ$.
11. **(Proof)** (a) Prove that $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$ for invertible $n$ by $n$ matrices. (b) Prove that if $A$ and $B$ are $n$ by $n$ and the product $AB$ is invertible, then $A$ and $B$ are both invertible.
12. **(Computation)** Use Gauss–Jordan elimination to find the inverse of $A = \begin{bmatrix} 2 & 1 & 0\\ 1 & 2 & 1\\ 0 & 1 & 2\end{bmatrix}$. Record the pivots.
13. **(Computation)** (Adapted from Problem Set 2.) Use Gauss–Jordan on $\begin{bmatrix} U & I\end{bmatrix}$ to find the inverse of $U = \begin{bmatrix} 1 & a & b\\ 0 & 1 & c\\ 0 & 0 & 1\end{bmatrix}$, and check that it is upper triangular.
14. **(Proof)** (Adapted from Problem Set 1.) Suppose the 3 by 3 matrix $A$ has row 3 = row 1 + row 2. (a) Explain why $A\mathbf{x} = (0, 0, 1)$ has no solution. (b) Which right-hand sides $(b_1, b_2, b_3)$ might allow a solution? (c) What happens to row 3 during elimination? (d) Conclude that $A$ is not invertible.
15. **(Application)** (Adapted from Problem Set 1.) (a) $A$ is 10 by 100, $B$ is 100 by 5 and $C$ is 5 by 50. Count the multiplications for $(AB)C$ and for $A(BC)$. (b) For $n$ by $n$ matrices $A$, $B$ and a vector $\mathbf{x}$, compare the cost of $(AB)\mathbf{x}$ with that of $A(B\mathbf{x})$ when $n = 1000$.
16. **(Concept)** True or false? Give a reason or a counterexample. (a) If $A$ and $B$ are invertible, so is $A + B$. (b) $(AB)^2 = A^2B^2$ for all square $A$, $B$. (c) If $A^2 = 0$ then $A = 0$. (d) A square matrix with a row of zeros is not invertible.
17. **(Proof)** Block elimination. Let $M = \begin{bmatrix} A & B\\ C & D\end{bmatrix}$ with $A$ square and invertible. (a) Show that $\begin{bmatrix} I & 0\\ -CA^{-1} & I\end{bmatrix}M = \begin{bmatrix} A & B\\ 0 & D - CA^{-1}B\end{bmatrix}$. (b) For $M = \begin{bmatrix} 2 & 1 & 1\\ 4 & 5 & 3\\ 2 & 1 & 4\end{bmatrix}$ with $A = \begin{bmatrix} 2\end{bmatrix}$, compute $D - CA^{-1}B$ and compare it with ordinary elimination on the first column of $M$.

### Solutions

> **Solution 2.1**
>
> The multiplier is $\ell_{21} = 4/2 = 2$. Subtracting 2 times equation 1 from equation 2: $(11 - 6)y = 26 - 16$, so $5y = 10$. The pivots are 2 and 5.
>
> Back substitution: $y = 2$, then $2x + 6 = 8$ gives $x = 1$. Check: $4(1) + 11(2) = 26$.
>
> If 11 is replaced by $a$, the second pivot is $a - 6$, which is zero for $a = 6$: the system is singular. The second equation then becomes $0y = b_2 - 16$, so there are infinitely many solutions exactly when $b_2 = 16$ (the second equation is then twice the first), and none otherwise.

> **Solution 2.2**
>
> Column 1: $\ell_{21} = 2/1 = 2$ and $\ell_{31} = 1/1 = 1$. $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 1\\ 2 & 6 & 1 & -1\\ 1 & 1 & 4 & 5\end{array}\right] \to \left[\begin{array}{ccc|c} 1 & 2 & 1 & 1\\ 0 & 2 & -1 & -3\\ 0 & -1 & 3 & 4\end{array}\right]$.
>
> Column 2: $\ell_{32} = -1/2$. Subtracting $-\tfrac12$ times row 2 means adding half of row 2 to row 3: $(0, -1, 3, 4) + \tfrac12(0, 2, -1, -3) = (0, 0, \tfrac52, \tfrac52)$.
>
> So $U = \begin{bmatrix} 1 & 2 & 1\\ 0 & 2 & -1\\ 0 & 0 & \tfrac52\end{bmatrix}$ with pivots 1, 2, $\tfrac52$, and $\mathbf{c} = (1, -3, \tfrac52)$.
>
> Back substitution: $\tfrac52 z = \tfrac52$ gives $z = 1$; $2y - 1 = -3$ gives $y = -1$; $x - 2 + 1 = 1$ gives $x = 2$. So $\mathbf{x} = (2, -1, 1)$. Check: $(2 - 2 + 1,\ 4 - 6 + 1,\ 2 - 1 + 4) = (1, -1, 5)$.

> **Solution 2.3**
>
> Column 1 uses $\ell_{21} = 2$ and $\ell_{31} = 3$: row 2 becomes $(0, k - 2, 2)$ and row 3 becomes $(0, 2, 4)$.
>
> If $k = 2$ the second pivot position holds 0 while the entry below it is 2, so rows 2 and 3 must be exchanged: rows $(0, 2, 4)$ and $(0, 0, 2)$ follow, the pivots are 1, 2, 2, and the matrix is invertible. A temporary failure.
>
> If $k \neq 2$, then $\ell_{32} = 2/(k - 2)$ and the third pivot is $4 - 2\cdot 2/(k - 2) = (4k - 12)/(k - 2)$. It is zero exactly when $k = 3$. A permanent failure: no pivot in column 3.
>
> For $k = 3$, carry the right-hand side along: row 2 gets $b_2 - 2b_1$, row 3 gets $b_3 - 3b_1$ and then $b_3 - 3b_1 - 2(b_2 - 2b_1) = b_3 + b_1 - 2b_2$. The last equation reads $0 = b_3 + b_1 - 2b_2$, so a solution exists only when $b_3 = 2b_2 - b_1$. This matches the rows: with $k = 3$, row 3 $= 2(\text{row } 2) - (\text{row } 1)$, since $2(2, 3, 4) - (1, 1, 1) = (3, 5, 7)$.

> **Solution 2.4**
>
> From Solution 2.2, $\ell_{21} = 2$, $\ell_{31} = 1$, $\ell_{32} = -\tfrac12$, so $E_{21} = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}$, $E_{31} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ -1 & 0 & 1\end{bmatrix}$, $E_{32} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 0 & \tfrac12 & 1\end{bmatrix}$.
>
> First $E_{31}E_{21} = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ -1 & 0 & 1\end{bmatrix}$. Then $E_{32}$ adds half of row 2 to row 3: $(-1, 0, 1) + \tfrac12(-2, 1, 0) = (-2, \tfrac12, 1)$. So $E = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ -2 & \tfrac12 & 1\end{bmatrix}$.
>
> Check row 3 of $EA$: $-2(1, 2, 1) + \tfrac12(2, 6, 1) + 1(1, 1, 4) = (-2 + 1 + 1,\ -4 + 3 + 1,\ -2 + \tfrac12 + 4) = (0, 0, \tfrac52)$, the third row of $U$. Rows 1 and 2 check the same way.
>
> And $E\mathbf{b} = (1,\ -2 + (-1),\ -2 - \tfrac12 + 5) = (1, -3, \tfrac52) = \mathbf{c}$.

> **Solution 2.5**
>
> Each inverse changes the sign of the multiplier entry: $E_{21}^{-1}$ has $+2$ in position (2, 1), $E_{31}^{-1}$ has $+1$ in position (3, 1), $E_{32}^{-1}$ has $-\tfrac12$ in position (3, 2).
>
> $E_{31}^{-1}E_{32}^{-1} = \begin{bmatrix} 1 & 0 & 0\\ 0 & 1 & 0\\ 1 & -\tfrac12 & 1\end{bmatrix}$ (the two entries sit in different places and do not interact). Multiplying on the left by $E_{21}^{-1}$ adds 2 times row 1 to row 2, which only changes row 2 to $(2, 1, 0)$. So the product is $\begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ 1 & -\tfrac12 & 1\end{bmatrix}$.
>
> It is $E^{-1}$ by the reverse-order rule: $E^{-1} = (E_{32}E_{31}E_{21})^{-1} = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}$. Direct check of row 3 of $E$ times this product: $(-2)(1, 0, 0) + \tfrac12(2, 1, 0) + 1(1, -\tfrac12, 1) = (0, 0, 1)$.
>
> Its entries below the diagonal are exactly the multipliers $\ell_{21} = 2$, $\ell_{31} = 1$, $\ell_{32} = -\tfrac12$, each in its own position. Chapter 3 shows that this always happens.

> **Solution 2.6**
>
> Entries: $(AB)_{11} = 1\cdot 2 + (-1)\cdot 1 = 1$, $(AB)_{12} = 1 - 4 = -3$, $(AB)_{21} = 4 + 0 = 4$, $(AB)_{22} = 2 + 0 = 2$, $(AB)_{31} = 0 + 3 = 3$, $(AB)_{32} = 0 + 12 = 12$.
>
> Columns: $A(2, 1) = 2(1, 2, 0) + 1(-1, 0, 3) = (1, 4, 3)$ and $A(1, 4) = 1(1, 2, 0) + 4(-1, 0, 3) = (-3, 2, 12)$.
>
> Rows: row 1 is $1\begin{bmatrix}2 & 1\end{bmatrix} - 1\begin{bmatrix}1 & 4\end{bmatrix} = \begin{bmatrix}1 & -3\end{bmatrix}$; row 2 is $2\begin{bmatrix}2 & 1\end{bmatrix} = \begin{bmatrix}4 & 2\end{bmatrix}$; row 3 is $3\begin{bmatrix}1 & 4\end{bmatrix} = \begin{bmatrix}3 & 12\end{bmatrix}$.
>
> Columns times rows: $\begin{bmatrix}1\\2\\0\end{bmatrix}\begin{bmatrix}2 & 1\end{bmatrix} + \begin{bmatrix}-1\\0\\3\end{bmatrix}\begin{bmatrix}1 & 4\end{bmatrix} = \begin{bmatrix}2 & 1\\4 & 2\\0 & 0\end{bmatrix} + \begin{bmatrix}-1 & -4\\0 & 0\\3 & 12\end{bmatrix}$.
>
> Every way gives $AB = \begin{bmatrix} 1 & -3\\ 4 & 2\\ 3 & 12\end{bmatrix}$.

> **Solution 2.7**
>
> A product is defined when the inner sizes match. $AB$: (3 by 4)(4 by 2), defined, 3 by 2. $BA$: (4 by 2)(3 by 4), 2 ≠ 3, not defined. $ABC$: 3 by 2 times 2 by 3, defined, 3 by 3. $BCA$: (4 by 2)(2 by 3)(3 by 4), defined, 4 by 4. $DA$: (4 by 4)(3 by 4), not defined. $AD$: (3 by 4)(4 by 4), defined, 3 by 4. $DB$: (4 by 4)(4 by 2), defined, 4 by 2. $CB$: (2 by 3)(4 by 2), not defined.
>
> Costs, using $mnp$ for an $m$ by $n$ times $n$ by $p$ product: $(AB)C$ needs $3\cdot4\cdot2 + 3\cdot2\cdot3 = 24 + 18 = 42$; $A(BC)$ needs $4\cdot2\cdot3 + 3\cdot4\cdot3 = 24 + 36 = 60$.

> **Solution 2.8**
>
> Multiply $AB = AC$ on the left by $A^{-1}$: $A^{-1}(AB) = A^{-1}(AC)$. By associativity this is $(A^{-1}A)B = (A^{-1}A)C$, that is $IB = IC$, so $B = C$. ∎
>
> Counterexample for singular $A = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$: take $B = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$ and $C = \begin{bmatrix} 2 & 1\\ -1 & -1\end{bmatrix}$. Then $AB = \begin{bmatrix} 1 & 0\\ 1 & 0\end{bmatrix}$ and $AC = \begin{bmatrix} 2 - 1 & 1 - 1\\ 2 - 1 & 1 - 1\end{bmatrix} = \begin{bmatrix} 1 & 0\\ 1 & 0\end{bmatrix}$, so $AB = AC$ but $B \neq C$.
>
> How it was built: $C - B = \begin{bmatrix} 1 & 1\\ -1 & -1\end{bmatrix}$ has columns that are multiples of $(1, -1)$, and $A(1, -1) = \mathbf{0}$, so $A(C - B) = 0$. A singular matrix cannot be cancelled because it sends nonzero vectors to zero.

> **Solution 2.9**
>
> Exchange rows 1 and 3 of $I$: $P = \begin{bmatrix} 0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0\end{bmatrix}$.
>
> $PA = \begin{bmatrix} 7 & 8 & 9\\ 4 & 5 & 6\\ 1 & 2 & 3\end{bmatrix}$: multiplying on the left exchanges rows 1 and 3. $AP = \begin{bmatrix} 3 & 2 & 1\\ 6 & 5 & 4\\ 9 & 8 & 7\end{bmatrix}$: multiplying on the right exchanges columns 1 and 3.
>
> $P^2 = P\,P$ exchanges rows 1 and 3 of $P$, which gives back $I$. Exchanging twice restores the original order, so $P^{-1} = P$.

> **Solution 2.10**
>
> Write $B = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$. Then $JB = \begin{bmatrix} a + c & b + d\\ c & d\end{bmatrix}$ and $BJ = \begin{bmatrix} a & a + b\\ c & c + d\end{bmatrix}$.
>
> Equal entries: position (1, 1) gives $a + c = a$, so $c = 0$; position (1, 2) gives $b + d = a + b$, so $d = a$; position (2, 2) gives $d = c + d$, again $c = 0$.
>
> So the matrices commuting with $J$ are exactly $B = \begin{bmatrix} a & b\\ 0 & a\end{bmatrix}$ for any numbers $a$ and $b$, that is, $B = aI + bN$ with $N = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$. Most 2 by 2 matrices do not commute with $J$.

> **Solution 2.11**
>
> (a) Check one product, regrouping with the associative law: $(ABC)(C^{-1}B^{-1}A^{-1}) = AB(CC^{-1})B^{-1}A^{-1} = A(BB^{-1})A^{-1} = AA^{-1} = I$. The product in the other order is $I$ in the same way (or use Theorem 2.6). ∎
>
> (b) Let $K = (AB)^{-1}$. Then $A(BK) = (AB)K = I$, so $BK$ is a right inverse of $A$, and by Theorem 2.6 $A$ is invertible. Also $(KA)B = K(AB) = I$, so $KA$ is a left inverse of $B$, and by Theorem 2.6 $B$ is invertible. ∎ (The theorem matters here: for rectangular matrices, $AB$ can be invertible while neither factor is.)

> **Solution 2.12**
>
> Start: $\left[\begin{array}{ccc|ccc} 2 & 1 & 0 & 1 & 0 & 0\\ 1 & 2 & 1 & 0 & 1 & 0\\ 0 & 1 & 2 & 0 & 0 & 1\end{array}\right]$.
>
> Down: $\ell_{21} = \tfrac12$ gives row 2 $= (0, \tfrac32, 1 \mid -\tfrac12, 1, 0)$; $\ell_{31} = 0$; then $\ell_{32} = 1/\tfrac32 = \tfrac23$ gives row 3 $= (0, 1, 2 \mid 0, 0, 1) - \tfrac23(0, \tfrac32, 1 \mid -\tfrac12, 1, 0) = (0, 0, \tfrac43 \mid \tfrac13, -\tfrac23, 1)$. The pivots are 2, $\tfrac32$, $\tfrac43$.
>
> Up: the multiplier for row 2 is $1/\tfrac43 = \tfrac34$, so row 2 $-\ \tfrac34$ row 3 $= (0, \tfrac32, 0 \mid -\tfrac12 - \tfrac14,\ 1 + \tfrac12,\ -\tfrac34) = (0, \tfrac32, 0 \mid -\tfrac34, \tfrac32, -\tfrac34)$. Then row 1 $-\ \tfrac23$ row 2 $= (2, 0, 0 \mid 1 + \tfrac12,\ -1,\ \tfrac12) = (2, 0, 0 \mid \tfrac32, -1, \tfrac12)$.
>
> Divide by the pivots: row 1 by 2 gives $(\tfrac34, -\tfrac12, \tfrac14)$; row 2 by $\tfrac32$ gives $(-\tfrac12, 1, -\tfrac12)$; row 3 by $\tfrac43$ gives $(\tfrac14, -\tfrac12, \tfrac34)$.
>
> So $A^{-1} = \tfrac14\begin{bmatrix} 3 & -2 & 1\\ -2 & 4 & -2\\ 1 & -2 & 3\end{bmatrix}$. Check row 1 of $A(4A^{-1})$: it is $2(3, -2, 1) + 1(-2, 4, -2) + 0(1, -2, 3) = (4, 0, 0)$, which is 4 times the first row of $I$. The product of the pivots, $2\cdot\tfrac32\cdot\tfrac43 = 4$, explains the factor $\tfrac14$ (Chapter 10).

> **Solution 2.13**
>
> $U$ is already upper triangular with pivots 1, 1, 1, so only upward steps are needed. Start from $\left[\begin{array}{ccc|ccc} 1 & a & b & 1 & 0 & 0\\ 0 & 1 & c & 0 & 1 & 0\\ 0 & 0 & 1 & 0 & 0 & 1\end{array}\right]$.
>
> Column 3: row 2 $-\ c$ row 3 gives $(0, 1, 0 \mid 0, 1, -c)$; row 1 $-\ b$ row 3 gives $(1, a, 0 \mid 1, 0, -b)$.
>
> Column 2: row 1 $-\ a$ row 2 gives $(1, 0, 0 \mid 1, -a, -b + ac)$.
>
> So $U^{-1} = \begin{bmatrix} 1 & -a & ac - b\\ 0 & 1 & -c\\ 0 & 0 & 1\end{bmatrix}$, upper triangular as predicted. Check the (1, 3) entry of $UU^{-1}$: $1\cdot(ac - b) + a\cdot(-c) + b\cdot 1 = 0$.

> **Solution 2.14**
>
> Write $\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3$ for the rows, with $\mathbf{r}_3 = \mathbf{r}_1 + \mathbf{r}_2$. The equations $A\mathbf{x} = \mathbf{b}$ say $\mathbf{r}_1\cdot\mathbf{x} = b_1$, $\mathbf{r}_2\cdot\mathbf{x} = b_2$, $\mathbf{r}_3\cdot\mathbf{x} = b_3$.
>
> (a) Any solution of $A\mathbf{x} = (0, 0, 1)$ would give $1 = \mathbf{r}_3\cdot\mathbf{x} = \mathbf{r}_1\cdot\mathbf{x} + \mathbf{r}_2\cdot\mathbf{x} = 0 + 0 = 0$, a contradiction.
>
> (b) The same argument shows that a solution can exist only if $b_3 = b_1 + b_2$.
>
> (c) Elimination subtracts combinations of rows 1 and 2 from row 3; since row 3 is already such a combination, row 3 becomes all zeros. There are at most two pivots.
>
> (d) By part (a), $A\mathbf{x} = \mathbf{b}$ is not solvable for every $\mathbf{b}$, so by Theorem 2.7 $A$ is not invertible. (Equivalently, the pivot test fails.)

> **Solution 2.15**
>
> (a) $AB$ is 10 by 5 and costs $10\cdot100\cdot5 = 5000$; then $(AB)C$ costs $10\cdot5\cdot50 = 2500$; total 7500. $BC$ is 100 by 50 and costs $100\cdot5\cdot50 = 25000$; then $A(BC)$ costs $10\cdot100\cdot50 = 50000$; total 75000. The first order is ten times cheaper.
>
> (b) $(AB)\mathbf{x}$: forming $AB$ costs $n^3$ and multiplying by $\mathbf{x}$ costs $n^2$, so $10^9 + 10^6 = 1\,001\,000\,000$ for $n = 1000$. $A(B\mathbf{x})$: two matrix–vector products, $2n^2 = 2\,000\,000$. About 500 times cheaper. Associativity guarantees the same answer.

> **Solution 2.16**
>
> (a) False: $A = I$ and $B = -I$ are invertible but $A + B = 0$ is not.
>
> (b) False in general: $(AB)^2 = ABAB$, which equals $AABB = A^2B^2$ only if the middle $BA$ can be replaced by $AB$. With $R$ and $F$ from Section 2.7, $(RF)^2 = I$ (a reflection done twice) while $R^2F^2 = (-I)(I) = -I$.
>
> (c) False: $N = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ is not zero but $N^2 = 0$.
>
> (d) True: if row $i$ of $A$ is zero, then row $i$ of $AB$ is zero for every $B$ (way 3), so $AB = I$ is impossible.

> **Solution 2.17**
>
> (a) Multiply by blocks. Top row: $I\cdot A + 0\cdot C = A$ and $I\cdot B + 0\cdot D = B$. Bottom row: $-CA^{-1}A + I\cdot C = -C + C = 0$ and $-CA^{-1}B + D = D - CA^{-1}B$. ∎
>
> (b) Here $A = \begin{bmatrix} 2\end{bmatrix}$, $B = \begin{bmatrix} 1 & 1\end{bmatrix}$, $C = \begin{bmatrix} 4\\ 2\end{bmatrix}$, $D = \begin{bmatrix} 5 & 3\\ 1 & 4\end{bmatrix}$. Then $CA^{-1}B = \tfrac12\begin{bmatrix} 4 & 4\\ 2 & 2\end{bmatrix} = \begin{bmatrix} 2 & 2\\ 1 & 1\end{bmatrix}$ and $D - CA^{-1}B = \begin{bmatrix} 3 & 1\\ 0 & 3\end{bmatrix}$.
>
> Ordinary elimination with $\ell_{21} = 2$, $\ell_{31} = 1$ turns rows 2 and 3 of $M$ into $(0, 3, 1)$ and $(0, 0, 3)$. The lower right 2 by 2 block is the same $\begin{bmatrix} 3 & 1\\ 0 & 3\end{bmatrix}$. Block elimination is ordinary elimination done a whole block at a time, and the block $-CA^{-1}$ holds the multipliers 2 and 1 (with minus signs).

## 2.13 Summary

Elimination solves a square system by subtracting multiples $\ell_{ij}$ of pivot rows from lower rows until the matrix is upper triangular, then solving from the bottom up. Each step can be undone, so the solutions never change. A zero in a pivot position calls for a row exchange; if no nonzero entry is available below it, elimination fails permanently and the matrix is singular.

Every elimination step is a multiplication on the left by an elimination matrix $E_{ij}$ or a permutation matrix $P_{ij}$, so the whole process reads $EA = U$. Matrix multiplication can be organised four ways (entries, columns, rows, columns times rows) and by blocks; all give the same $mnp$ products. It is associative but not commutative.

A square matrix is invertible when some $A^{-1}$ satisfies $A^{-1}A = I = AA^{-1}$. The inverse is unique, $(AB)^{-1} = B^{-1}A^{-1}$, and for 2 by 2 matrices $A^{-1}$ exists exactly when $ad - bc \neq 0$. A nonzero solution of $A\mathbf{x} = \mathbf{0}$ rules out an inverse. Gauss–Jordan elimination turns $\begin{bmatrix} A & I\end{bmatrix}$ into $\begin{bmatrix} I & A^{-1}\end{bmatrix}$. The pivot test ties everything together: $n$ nonzero pivots, invertibility, unique solvability for every $\mathbf{b}$, and "only $\mathbf{x} = \mathbf{0}$ solves $A\mathbf{x} = \mathbf{0}$" are equivalent.

- Multiplier $\ell_{ij} = (\text{entry to eliminate})/(\text{pivot})$; pivots must be nonzero.
- $E_{32}E_{31}E_{21}A = U$; left multiplication acts on rows, right multiplication on columns.
- $(AB)_{ij} = \sum_k a_{ik}b_{kj}$; columns of $AB$ combine columns of $A$; rows of $AB$ combine rows of $B$; $AB = \sum_k (\text{col } k \text{ of } A)(\text{row } k \text{ of } B)$.
- $(AB)C = A(BC)$, but usually $AB \neq BA$.
- $(AB)^{-1} = B^{-1}A^{-1}$; $\begin{bmatrix} a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix}$.
- $\begin{bmatrix} A & I\end{bmatrix} \to \begin{bmatrix} I & A^{-1}\end{bmatrix}$ by Gauss–Jordan.
- For square $A$: invertible ⇔ $n$ pivots ⇔ only $\mathbf{x} = \mathbf{0}$ solves $A\mathbf{x} = \mathbf{0}$ ⇔ $A\mathbf{x} = \mathbf{b}$ always (uniquely) solvable.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 2 (video transcript): elimination with pivots and multipliers, the "subtract" convention, temporary and complete failure, the augmented matrix, back substitution, rows of a product as combinations of rows, elimination matrices $E_{21}$ and $E_{32}$, the associative law, permutation matrices acting on rows (left) and columns (right), non-commutativity, and the inverse of an elimination matrix.
- 18.06 Lecture 3 (video transcript): the four ways to multiply matrices and block multiplication, inverses of square matrices, the singular example with dependent columns and a nonzero solution of $A\mathbf{x} = \mathbf{0}$, left inverse equals right inverse (stated in the lecture and proved here), and Gauss–Jordan elimination.
- 18.06 Lecture 4 (video transcript), opening: the inverse of a product, $(AB)^{-1} = B^{-1}A^{-1}$.
- 18.06 Problem Set 1 solutions: Section 2.4 problems 32 ($AX = I$ from three right-hand sides) and 36 (operation counts for $(AB)C$ and $A(BC)$), adapted in Section 2.10 and Exercise 15; Section 2.5 problem 7 (row 1 + row 2 = row 3), adapted in Exercise 14.
- 18.06 Problem Set 2 solutions: Section 2.5 problem 24 (Gauss–Jordan for an upper triangular matrix), adapted in Exercise 13.
- 18.06 Exam 1 (Quiz 1) and solutions, problem 1(b): the matrix $E = E_{31}E_{21}$ connecting the original and the eliminated system; the same idea appears in Section 2.5 and Exercises 4 and 5.
- ZoomNotes for Linear Algebra (Gilbert Strang), Sections 1.6 (four ways to multiply, $mnp$ multiplications, associative law, block multiplication) and 2.1 to 2.3 (inverse facts including uniqueness and the 2 by 2 formula, the inefficiency of computing $A^{-1}$ to solve $A\mathbf{x} = \mathbf{b}$, back substitution, elimination).
- Author-created material, not from the course: all numerical examples and exercises other than those marked as adapted; the proofs of the pivot test (Theorem 2.5), of Theorem 2.6 and of Theorem 2.7; the gift analogy; the rotation and reflection example; and the block-elimination exercise.
