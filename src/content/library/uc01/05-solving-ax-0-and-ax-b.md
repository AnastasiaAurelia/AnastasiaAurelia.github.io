## 5.1 Balancing a chemical equation

When propane burns in a gas stove, molecules of propane, $\mathrm{C_3H_8}$, react with molecules of oxygen, $\mathrm{O_2}$, and produce carbon dioxide, $\mathrm{CO_2}$, and water, $\mathrm{H_2O}$. A chemist writes

$$
x_1\,\mathrm{C_3H_8} + x_2\,\mathrm{O_2} \;\longrightarrow\; x_3\,\mathrm{CO_2} + x_4\,\mathrm{H_2O}
$$

and asks for the numbers $x_1, x_2, x_3, x_4$ of molecules. Atoms are neither created nor destroyed, so each element gives one equation. Carbon: the left side has $3x_1$ carbon atoms and the right side $x_3$. Hydrogen: $8x_1$ on the left, $2x_4$ on the right. Oxygen: $2x_2$ on the left, $2x_3 + x_4$ on the right. Moving everything to the left,

$$
\begin{aligned}
3x_1 \phantom{{}+2x_2} - x_3 \phantom{{}-x_4} &= 0\\
8x_1 \phantom{{}+2x_2-2x_3} - 2x_4 &= 0\\
2x_2 - 2x_3 - x_4 &= 0
\end{aligned}
\qquad\text{that is}\qquad
A\mathbf{x} = \mathbf{0}, \quad A = \begin{bmatrix} 3 & 0 & -1 & 0\\ 8 & 0 & 0 & -2\\ 0 & 2 & -2 & -1\end{bmatrix} .
$$

Three equations, four unknowns, and a zero right-hand side. One solution is obvious and useless: $\mathbf{x} = \mathbf{0}$, no molecules at all. A second observation comes for free: if $\mathbf{x}$ balances the reaction, so does $2\mathbf{x}$, because doubling every amount keeps every element in balance. In the language of Chapter 4, the balanced recipes form the nullspace $N(A)$, a subspace of $\mathbf{R}^4$, and the chemist wants a nonzero vector in it, preferably with small whole numbers. (The chemistry is our own example; the mathematics is exactly that of Lecture 7.)

Chapter 4 described nullspaces and column spaces, but it found them only for small matrices, essentially by inspection. Lecture 7 announces the next step as "turning the idea, the definition, into an algorithm". The algorithm is elimination once more, now applied to rectangular matrices, and it must keep going even when a column offers no pivot. It produces a number $r$, the rank, which counts the genuinely independent equations, and a short list of *special solutions* whose combinations are the whole nullspace. Lecture 8 then solves $A\mathbf{x} = \mathbf{b}$ completely: it decides whether there is any solution, and when there is, it describes every solution as one particular solution plus the nullspace.

A picture to hold on to: think of the $n$ unknowns as the sliders of a mixing desk, and of the equations as rules that tie some sliders to others. After elimination, some sliders turn out to be *free*: you may set them however you like. The others are *pivot* sliders, and once the free ones are set, each pivot slider has exactly one allowed position. The picture breaks at one point. Which sliders count as free depends on the order in which the unknowns are listed; listing them differently could free a different set. What does not depend on any choice is how many are free, and that number, $n - r$, is the real information.

## 5.2 Elimination on a rectangular matrix

### An example with built-in redundancy

Our main example for the whole chapter is the 3 by 4 matrix

$$
A = \begin{bmatrix} 1 & 2 & 2 & 4\\ 3 & 6 & 8 & 14\\ 4 & 8 & 10 & 18\end{bmatrix} .
$$

Before computing anything, look at it the way Strang looks at his example in Lecture 7. Column 2 is twice column 1, so it points in the same direction and adds nothing new. Row 3 is row 1 plus row 2: $(1, 2, 2, 4) + (3, 6, 8, 14) = (4, 8, 10, 18)$, so the third equation repeats information the first two already contain. Elimination should discover both facts on its own, and it does.

### Elimination, column by column

**Column 1.** The first pivot is the 1 in position (1, 1). The multipliers are $\ell_{21} = 3/1 = 3$ and $\ell_{31} = 4/1 = 4$. Subtracting 3 times row 1 from row 2 and 4 times row 1 from row 3 gives

$$
\begin{bmatrix} 1 & 2 & 2 & 4\\ 0 & 0 & 2 & 2\\ 0 & 0 & 2 & 2\end{bmatrix} .
$$

For instance, the new row 2 is $(3, 6, 8, 14) - 3(1, 2, 2, 4) = (0, 0, 2, 2)$.

**Column 2.** The second pivot should sit in position (2, 2), but that entry is 0. Following Chapter 2, we look below it for a nonzero entry to exchange with, and find only another 0. For a square matrix, Chapter 2 called this a permanent failure. For a rectangular matrix it is simply information: column 2 has no pivot. In Lecture 7 Strang says that in that column there is nothing to do, so we go on to the next. We stay in row 2 and move one column to the right.

**Column 3.** Position (2, 3) holds 2, a perfectly good second pivot. The multiplier for the row below is $\ell_{32} = 2/2 = 1$, and subtracting row 2 from row 3 produces a row of zeros:

$$
U = \begin{bmatrix} 1 & 2 & 2 & 4\\ 0 & 0 & 2 & 2\\ 0 & 0 & 0 & 0\end{bmatrix} .
$$

**Column 4.** There are no rows left below the second pivot row except the zero row, so column 4 receives no pivot either. Elimination is finished.

### Echelon form

The matrix $U$ is no longer upper triangular in the strict sense of Chapter 2, because the pivots do not all sit on the main diagonal. Its nonzero entries form a staircase, and Lecture 7 uses the name that means exactly that: **echelon form**.

**Definition.** A matrix is in **echelon form** when (i) any rows of zeros are at the bottom, (ii) the first nonzero entry of each nonzero row, called its **pivot**, lies strictly to the right of the pivot of the row above it, and (iii) every entry below a pivot is zero.

Elimination with row exchanges always reaches an echelon form, by the procedure just carried out: for each column in turn, use a nonzero entry at or below the current row as a pivot (exchanging rows if necessary), clear the entries below it, and move down one row; if there is no nonzero entry at or below the current row, the column gets no pivot and we move right without moving down.

**Definition.** The columns of $A$ in which elimination produces a pivot are the **pivot columns**; the others are the **free columns**. The **rank** of $A$, written $r$, is the number of pivots.

For our example the pivot columns are 1 and 3, the free columns are 2 and 4, and the rank is $r = 2$. In Lecture 7 Strang calls this number the most important number about a matrix and explains the word "rank" through the algorithm: it is the number of pivots.

Two inequalities are immediate. Each row contains at most one pivot, so $r \le m$, the number of rows. Each column contains at most one pivot, so $r \le n$, the number of columns. Lecture 8 starts its big-picture discussion from exactly these two facts.

The figure shows the staircase for our example and for a larger, made-up echelon matrix. Pivots are boxed; the free columns are shaded. Notice that a step of the staircase can be wider than one column (when a free column sits between two pivot columns), but never taller than one row.

<!-- visual:f5-1 -->

> **Warning: is the rank well defined?**
>
> Elimination involves choices: which row to exchange with, for instance. Could a different sequence of steps produce a different number of pivots? It cannot. Theorem 5.3 below shows that the pivot columns are determined by $A$ itself, and Chapter 6 shows that $r$ is the dimension of the column space. Until then, take the definition as stated and trust the warning: the count never depends on the route.

### What elimination keeps, and what it changes

Elimination replaces $A\mathbf{x} = \mathbf{0}$ by $U\mathbf{x} = \mathbf{0}$. By Theorem 2.1 (subtracting a multiple of one equation from another, or exchanging two equations, does not change the solutions) the two systems have exactly the same solutions:

$$
N(A) = N(U) .
$$

Lecture 7 stresses that this is the whole point: elimination does not change the nullspace. It does change the column space. Every column of $U$ has third component 0, so every vector in $C(U)$ has third component 0; but the first column of $A$, $(1, 3, 4)$, is in $C(A)$ and has third component 4. So $C(A) \neq C(U)$. Keep this in mind: we will read the nullspace from $U$, but the column space must be read from $A$ itself (Section 5.4).

The row of zeros at the bottom of $U$ is also information. It appeared because row 3 of $A$ was a combination of rows 1 and 2, and elimination subtracted exactly that combination: row 3 minus 4 times row 1, minus 1 times (row 2 minus 3 times row 1), which is row 3 minus row 1 minus row 2. Strang's comment in Lecture 7: when we get a row of zeros, the original row there was a combination of other rows, and elimination knocked it out.

## 5.3 Special solutions: all solutions of Ax = 0

### Pivot variables and free variables

Write out $U\mathbf{x} = \mathbf{0}$ for our example. The zero row says $0 = 0$, which every $\mathbf{x}$ satisfies, so two genuine equations remain:

$$
\begin{aligned}
x_1 + 2x_2 + 2x_3 + 4x_4 &= 0\\
2x_3 + 2x_4 &= 0 .
\end{aligned}
$$

The unknowns that multiply the pivot columns, $x_1$ and $x_3$, are the **pivot variables**. The unknowns that multiply the free columns, $x_2$ and $x_4$, are the **free variables**, and the name is literal: we can give $x_2$ and $x_4$ any values at all, and then back substitution determines $x_3$ from the second equation and $x_1$ from the first. There are two equations and two pivot variables to solve for; that is why it works.

### The special solutions

A systematic choice of values for the free variables produces a short list that captures everything. Lecture 7 chooses one free variable equal to 1 and all the others equal to 0, and calls the results **special solutions**.

*First special solution:* $x_2 = 1$, $x_4 = 0$. The second equation gives $2x_3 + 0 = 0$, so $x_3 = 0$. The first gives $x_1 + 2 + 0 + 0 = 0$, so $x_1 = -2$. Hence $\mathbf{s}_1 = (-2, 1, 0, 0)$.

*Second special solution:* $x_2 = 0$, $x_4 = 1$. The second equation gives $2x_3 + 2 = 0$, so $x_3 = -1$. The first gives $x_1 + 0 - 2 + 4 = 0$, so $x_1 = -2$. Hence $\mathbf{s}_2 = (-2, 0, -1, 1)$.

Each special solution is a recipe for a combination of the columns of $A$ that gives zero, so each one records a dependency among the columns. $A\mathbf{s}_1 = \mathbf{0}$ says $-2(\text{column 1}) + (\text{column 2}) = \mathbf{0}$: column 2 is twice column 1, as we noticed at the start. $A\mathbf{s}_2 = \mathbf{0}$ says $-2(\text{column 1}) - (\text{column 3}) + (\text{column 4}) = \mathbf{0}$, that is, column 4 = 2 (column 1) + (column 3). Check: $2(1, 3, 4) + (2, 8, 10) = (4, 14, 18)$.

### Every solution is a combination of the special solutions

Any multiple $c_1\mathbf{s}_1$ is in the nullspace, and so is any combination $c_1\mathbf{s}_1 + c_2\mathbf{s}_2$, since $N(A)$ is a subspace. In Lecture 7 Strang puts in the "crucial plus sign" and claims more: the nullspace contains *exactly* these combinations. Here is the proof, for every matrix.

> **Theorem 5.1 (the special solutions span the nullspace)**
>
> Let $A$ be $m$ by $n$ with rank $r$. Then $A\mathbf{x} = \mathbf{0}$ has $n - r$ free variables and $n - r$ special solutions $\mathbf{s}_1, \ldots, \mathbf{s}_{n-r}$, one for each free variable. Every $\mathbf{x}$ in $N(A)$ is the combination of the special solutions whose coefficients are the free components of $\mathbf{x}$:
>
> $\mathbf{x} = x_{f_1}\mathbf{s}_1 + x_{f_2}\mathbf{s}_2 + \cdots + x_{f_{n-r}}\mathbf{s}_{n-r} ,$
>
> where $f_1 < f_2 < \cdots$ are the positions of the free variables. So $N(A)$ is the span of the special solutions.

**Proof.** There are $r$ pivot variables, one per pivot, so the remaining $n - r$ variables are free. Let $U$ be the echelon form, so that $N(A) = N(U)$.

*Step 1: free values determine the pivot values.* Pivot row $i$ of $U$ has its pivot $p_i \neq 0$ in some column $c_i$, and zeros to the left of it, so it reads $p_i x_{c_i} + (\text{terms in variables to the right of } c_i) = 0$. Suppose the free variables have been given values. Work upwards from the last pivot row: every variable to the right of $c_i$ is either free (already given) or the pivot variable of a lower row (already computed), so $x_{c_i}$ is determined by dividing by $p_i$. The zero rows of $U$ say $0 = 0$. Hence for each choice of the free variables, $U\mathbf{x} = \mathbf{0}$ has exactly one solution. In particular the special solutions exist, and the only solution whose free variables are all zero is $\mathbf{x} = \mathbf{0}$.

*Step 2: subtract the special solutions.* Let $\mathbf{x}$ be in $N(A)$ and put $\mathbf{y} = \mathbf{x} - x_{f_1}\mathbf{s}_1 - \cdots - x_{f_{n-r}}\mathbf{s}_{n-r}$. As a combination of vectors in the subspace $N(A)$, $\mathbf{y}$ is in $N(A)$. Its free component in position $f_k$ is $x_{f_k} - x_{f_k}\cdot 1 = 0$, because $\mathbf{s}_k$ has a 1 there and every other special solution has a 0 there. By Step 1, $\mathbf{y} = \mathbf{0}$. ∎

A numerical sanity check. The vector $\mathbf{x} = (-6, 1, -2, 2)$ is in $N(A)$: $A\mathbf{x} = -6(1, 3, 4) + (2, 6, 8) - 2(2, 8, 10) + 2(4, 14, 18) = (0, 0, 0)$. Its free components are $x_2 = 1$ and $x_4 = 2$, and the theorem predicts $\mathbf{x} = 1\,\mathbf{s}_1 + 2\,\mathbf{s}_2 = (-2 - 4,\ 1,\ -2,\ 2)$, which is right.

For our example the nullspace is therefore

$$
N(A) = \Big\{\, c_1\begin{bmatrix} -2\\ 1\\ 0\\ 0\end{bmatrix} + c_2\begin{bmatrix} -2\\ 0\\ -1\\ 1\end{bmatrix} \,\Big\} ,
$$

a two-parameter family inside $\mathbf{R}^4$. Strang describes the count in Lecture 7: if $r$ of the variables are pivot variables, then $n - r$ are free, here $4 - 2 = 2$; it looked like three equations, but there were really only two independent equations. Chapter 6 will call $N(A)$ a two-dimensional subspace.

### More unknowns than equations

One consequence is so useful that Lecture 9 opens with it.

> **Theorem 5.2 (more unknowns than equations)**
>
> If $A$ is $m$ by $n$ and $n > m$, then $A\mathbf{x} = \mathbf{0}$ has a solution $\mathbf{x} \neq \mathbf{0}$.

**Proof.** The rank satisfies $r \le m < n$, so there are $n - r \ge n - m \ge 1$ free variables. A special solution has a 1 in its free position, so it is not the zero vector. ∎

For example, any 3 by 5 matrix has at least two special solutions, and any four vectors in $\mathbf{R}^3$, placed as the columns of a 3 by 4 matrix, have a combination with not all coefficients zero that gives the zero vector. Chapter 6 builds the idea of dimension on this theorem.

> **Worked example 5.1: balancing propane**
>
> Return to $A = \begin{bmatrix} 3 & 0 & -1 & 0\\ 8 & 0 & 0 & -2\\ 0 & 2 & -2 & -1\end{bmatrix}$ from Section 5.1. By Theorem 5.2 there must be a nonzero solution, since $n = 4 > m = 3$.
>
> Column 1: the pivot is 3 and $\ell_{21} = 8/3$. Row 2 becomes $(8, 0, 0, -2) - \tfrac83(3, 0, -1, 0) = (0, 0, \tfrac83, -2)$. Row 3 already starts with 0 ($\ell_{31} = 0$).
>
> Column 2: position (2, 2) holds 0, but row 3 has a 2 below it, so exchange rows 2 and 3. This is a temporary failure in the sense of Chapter 2, not a missing pivot. The rows are now $(3, 0, -1, 0)$, $(0, 2, -2, -1)$, $(0, 0, \tfrac83, -2)$, already in echelon form.
>
> The pivots are $3$, $2$ and $\tfrac83$ in columns 1, 2, 3, so $r = 3$ and $x_4$ is the only free variable: $n - r = 1$ special solution. Set $x_4 = 1$ and back-substitute: $\tfrac83x_3 - 2 = 0$ gives $x_3 = \tfrac34$; $2x_2 - 2\cdot\tfrac34 - 1 = 0$ gives $x_2 = \tfrac54$; $3x_1 - \tfrac34 = 0$ gives $x_1 = \tfrac14$.
>
> So $N(A)$ is the line of multiples of $\mathbf{s} = (\tfrac14, \tfrac54, \tfrac34, 1)$. Multiplying by 4 clears the fractions: $(1, 5, 3, 4)$, and the balanced equation is $\mathrm{C_3H_8} + 5\,\mathrm{O_2} \to 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}$. Check the atoms: carbon $3 = 3$, hydrogen $8 = 2\cdot 4$, oxygen $2\cdot 5 = 10 = 2\cdot 3 + 4$.
>
> The nullspace is a line, not a plane, because the three element equations are independent (three pivots). A reaction whose element equations were dependent would have a larger nullspace: several genuinely different balanced reactions mixed together.

## 5.4 The reduced row echelon form

### Cleaning up U

The echelon form $U$ already contains everything we need, but the special solutions still required back substitution. Lecture 7 goes one step further and makes the matrix "as good as it can be". Two more kinds of row operation are allowed, and neither changes the solutions of $U\mathbf{x} = \mathbf{0}$: subtracting a multiple of a pivot row from a row *above* it, and dividing a row by its pivot.

For our example, divide row 2 of $U$ by its pivot 2, giving $(0, 0, 1, 1)$. Then subtract 2 times this new row from row 1, which clears the entry above the second pivot: $(1, 2, 2, 4) - 2(0, 0, 1, 1) = (1, 2, 0, 2)$. The result is

$$
R = \begin{bmatrix} 1 & 2 & 0 & 2\\ 0 & 0 & 1 & 1\\ 0 & 0 & 0 & 0\end{bmatrix} .
$$

**Definition.** A matrix is in **reduced row echelon form** when it is in echelon form, every pivot equals 1, and every entry above a pivot is 0 (entries below a pivot are already 0). MATLAB computes it with the command rref, and we write $R = \mathrm{rref}(A)$.

Look at what $R$ displays. In the pivot rows and pivot columns (rows 1, 2 and columns 1, 3) sits the 2 by 2 identity matrix. The free columns (2 and 4) hold the remaining numbers, and the zero row records that one row of $A$ was a combination of the others. Lecture 7 calls the free part $F$; here

$$
F = \begin{bmatrix} 2 & 2\\ 0 & 1\end{bmatrix} \qquad \text{(columns 2 and 4 of } R \text{, pivot rows only).}
$$

### Reading the special solutions from R

The equations $R\mathbf{x} = \mathbf{0}$ are

$$
\begin{aligned}
x_1 + 2x_2 \phantom{{}+x_3} + 2x_4 &= 0\\
x_3 + x_4 &= 0 ,
\end{aligned}
\qquad\text{so}\qquad x_1 = -2x_2 - 2x_4, \quad x_3 = -x_4 .
$$

No back substitution is needed any more: each pivot variable is expressed directly in terms of the free variables, with the entries of $F$ and their signs reversed. Setting $(x_2, x_4) = (1, 0)$ gives $\mathbf{s}_1 = (-2, 1, 0, 0)$ and setting $(x_2, x_4) = (0, 1)$ gives $\mathbf{s}_2 = (-2, 0, -1, 1)$, the same special solutions as before. The pivot components of $\mathbf{s}_1$, namely $x_1 = -2$ and $x_3 = 0$, are minus the first column of $F$; those of $\mathbf{s}_2$, namely $-2$ and $-1$, are minus the second column.

Strang's comment on this in Lecture 7 is that it was no magic: the free numbers move to the other side of each equation, so they appear with a minus sign.

### The block form R = [I F; 0 0] and the nullspace matrix

Suppose first that the pivot columns come before the free columns. Then $R$ has the block form

$$
R = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix} ,
$$

with $I$ of size $r$ by $r$, $F$ of size $r$ by $n - r$, and $m - r$ zero rows. Put the special solutions into the columns of an $n$ by $n - r$ **nullspace matrix** $N$. Each special solution has the identity pattern in its free components and $-F$ in its pivot components, so

$$
N = \begin{bmatrix} -F\\ I\end{bmatrix}, \qquad RN = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}\begin{bmatrix} -F\\ I\end{bmatrix} = \begin{bmatrix} -F + F\\ 0\end{bmatrix} = \begin{bmatrix} 0\\ 0\end{bmatrix} .
$$

Block multiplication confirms in one line that every column of $N$ solves $R\mathbf{x} = \mathbf{0}$. This is how the teaching code null in Lecture 7 works: compute $R$, read off $F$, and assemble $N$.

When the pivot columns are mixed in with the free columns, as in our example, the same thing happens after a reordering. Let $P$ be the permutation matrix whose columns are $\mathbf{e}_1, \mathbf{e}_3, \mathbf{e}_2, \mathbf{e}_4$. Multiplying $R$ on the right by $P$ reorders its columns to 1, 3, 2, 4 (column $j$ of $RP$ is $R$ times column $j$ of $P$):

$$
RP = \begin{bmatrix} 1 & 0 & 2 & 2\\ 0 & 1 & 0 & 1\\ 0 & 0 & 0 & 0\end{bmatrix} = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix} .
$$

If $(RP)\mathbf{y} = \mathbf{0}$, then $\mathbf{x} = P\mathbf{y}$ solves $R\mathbf{x} = \mathbf{0}$, and multiplying by $P$ simply puts the components back in their original places. So $N = P\begin{bmatrix} -F\\ I\end{bmatrix}$. Here $\begin{bmatrix} -F\\ I\end{bmatrix}$ has columns $(-2, 0, 1, 0)$ and $(-2, -1, 0, 1)$ in the order $(x_1, x_3, x_2, x_4)$, and moving the components back to the order $(x_1, x_2, x_3, x_4)$ gives $(-2, 1, 0, 0) = \mathbf{s}_1$ and $(-2, 0, -1, 1) = \mathbf{s}_2$.

### Pivot columns are a property of A

We can now settle the warning of Section 5.2. The key is that row operations, which do not change the nullspace, also do not change any *dependency among the columns*. A statement such as "column 4 equals 2 times column 1 plus column 3" is the statement that $(-2, 0, -1, 1)$ is in the nullspace, and the nullspace is the same for $A$, $U$ and $R$.

> **Theorem 5.3 (which columns get pivots)**
>
> Let $U$ be any echelon form obtained from $A$ by row operations (exchanges, subtracting multiples of rows, dividing rows by nonzero numbers). Then column $j$ of $U$ contains a pivot if and only if column $j$ of $A$ is not a combination of columns $1, \ldots, j - 1$ of $A$. In particular, the pivot columns and the rank $r$ are the same for every sequence of steps. (For $j = 1$ there are no earlier columns, and the empty combination is the zero vector: column 1 has no pivot exactly when it is the zero column.)

**Proof.** *Dependencies are preserved.* Each row operation is multiplication on the left by an invertible matrix, so $U = EA$ with $E$ invertible, and $A\mathbf{x} = \mathbf{0}$ exactly when $U\mathbf{x} = \mathbf{0}$. Column $j$ of $A$ equals $c_1(\text{column } 1) + \cdots + c_{j-1}(\text{column } j - 1)$ exactly when the vector $(c_1, \ldots, c_{j-1}, -1, 0, \ldots, 0)$ is in $N(A)$; since $N(A) = N(U)$, this happens exactly when column $j$ of $U$ is the same combination of the earlier columns of $U$. So it is enough to prove the theorem for $U$ itself.

*A pivot column is not a combination of earlier columns.* Let column $j$ hold the pivot of row $i$. In row $i$, every entry to the left of the pivot is 0, so any combination of columns $1, \ldots, j - 1$ has 0 in row $i$. Column $j$ has the nonzero pivot there. So it is not such a combination.

*A free column is a combination of earlier columns.* Let $j$ be a free column and let $\mathbf{s}$ be its special solution ($x_j = 1$, other free variables 0). Back substitution, as in Step 1 of Theorem 5.1, works upward through the pivot rows. A pivot row whose pivot lies to the right of column $j$ involves only variables to the right of its pivot, all of which are free and zero or are pivot variables already found to be zero; so that pivot variable is zero too. (In words: past column $j$ every free variable is 0 by the choice of $\mathbf{s}$, and the pivot variables there are found one by one, from the bottom row up, each equal to a combination of zeros divided by its pivot.) Hence every component of $\mathbf{s}$ after position $j$ is 0, and $U\mathbf{s} = \mathbf{0}$ reads $(\text{column } j) = -\sum_{k<j} s_k(\text{column } k)$. ∎

So the pivot columns can be described without mentioning elimination at all: column $j$ is a pivot column when it brings something new, something not already available from the columns before it. For our example, column 1 is new, column 2 = 2 (column 1) is not, column 3 = $(2, 8, 10)$ is not a multiple of $(1, 3, 4)$, and column 4 = 2 (column 1) + (column 3) is not new. Pivot columns 1 and 3, rank 2, whatever route elimination takes. In Lecture 7 Strang adds a "great fact" that we will prove in Chapter 6: $A$ and $A^{\mathsf T}$ always have the same number of pivot columns.

### A = CR: the pivot columns and R rebuild A

The numbers in the free columns of $R$ have a meaning. Column 4 of $R$ is $(2, 1, 0)$: it is 2 times column 1 of $R$ plus 1 times column 3 of $R$, since those pivot columns of $R$ are $(1, 0, 0)$ and $(0, 1, 0)$. By the first step of the proof above, the same relation holds in $A$: column 4 of $A$ is 2 (column 1) + 1 (column 3). Column 2 of $R$ is $(2, 0, 0)$, and column 2 of $A$ is 2 (column 1). This gives a factorization that Problem Set 3 calls a neat fact.

> **Theorem 5.4 (A = CR)**
>
> Let $A$ be $m$ by $n$ with rank $r$. Let $C$ be the $m$ by $r$ matrix formed by the pivot columns of $A$, and let $R_0$ be the $r$ by $n$ matrix formed by the nonzero rows of $R = \mathrm{rref}(A)$. Then $A = CR_0$. Moreover, $R$ is completely determined by $A$: every sequence of row operations that reaches a reduced row echelon form reaches the same $R$.

**Proof.** Let the pivots of $R$ lie in columns $c_1 < \cdots < c_r$. Because $R$ is reduced, its pivot column $c_i$ is $\mathbf{e}_i$ (a 1 in row $i$, zeros elsewhere). Column $j$ of $R$ has nonzero entries only in the pivot rows, so it equals $\sum_i R_{ij}\,\mathbf{e}_i = \sum_i R_{ij}\,(\text{column } c_i \text{ of } R)$. Dependencies are the same in $A$ and $R$, hence

$$
\text{column } j \text{ of } A = \sum_{i=1}^{r} R_{ij}\,(\text{column } c_i \text{ of } A) = \sum_{i=1}^{r} R_{ij}\,(\text{column } i \text{ of } C) ,
$$

which is column $j$ of $CR_0$. So $A = CR_0$.

For uniqueness, the pivot columns are fixed by $A$ (Theorem 5.3). The only combination of the pivot columns of $R$, which are $\mathbf{e}_1, \ldots, \mathbf{e}_r$, that gives zero is the one with all coefficients zero, and by the same dependency argument this is also true for the pivot columns of $A$. So each column of $A$ can be written as a combination of the pivot columns of $A$ in only one way, and the coefficients in that combination are the entries of the corresponding column of $R$. Hence every entry of $R$ is determined by $A$. ∎

A numerical check for our example:

$$
CR_0 = \begin{bmatrix} 1 & 2\\ 3 & 8\\ 4 & 10\end{bmatrix}\begin{bmatrix} 1 & 2 & 0 & 2\\ 0 & 0 & 1 & 1\end{bmatrix} = \begin{bmatrix} 1 & 2 & 2 & 4\\ 3 & 6 & 8 & 14\\ 4 & 8 & 10 & 18\end{bmatrix} = A .
$$

For instance, the last column is $2(1, 3, 4) + 1(2, 8, 10) = (4, 14, 18)$. ZoomNotes puts this factorization at the very start of linear algebra: $C$ holds the independent columns, $R_0$ says how to combine them to rebuild every column.

> **Warning: read the column space from A, not from R**
>
> $C(A)$ is spanned by the pivot columns *of A*. The pivot columns of $R$ are $(1, 0, 0)$ and $(0, 1, 0)$, and they span the plane of vectors with third component 0, which is $C(R)$, a different plane: $(1, 3, 4)$ is in $C(A)$ but not in $C(R)$. What $R$ tells us is *which* columns of $A$ to take.

> **Worked example 5.2: a zero column**
>
> Find $R$, the special solutions and the column space of $W = \begin{bmatrix} 0 & 1 & 3 & 1\\ 0 & 2 & 6 & 4\\ 0 & 1 & 3 & 3\end{bmatrix}$.
>
> Column 1 is entirely zero, so there is no pivot in it: column 1 is free, and we stay in row 1. Column 2 offers the pivot 1 in row 1. Subtract 2 times row 1 from row 2 and 1 times row 1 from row 3: the new rows are $(0, 0, 0, 2)$ and $(0, 0, 0, 2)$. Column 3 has zeros in rows 2 and 3, so it is free. Column 4 offers the pivot 2 in row 2, and subtracting row 2 from row 3 leaves a zero row. So $U = \begin{bmatrix} 0 & 1 & 3 & 1\\ 0 & 0 & 0 & 2\\ 0 & 0 & 0 & 0\end{bmatrix}$ with pivot columns 2 and 4, and the rank is 2.
>
> Divide row 2 by 2 to get $(0, 0, 0, 1)$ and subtract it from row 1 to get $(0, 1, 3, 0)$: $R = \begin{bmatrix} 0 & 1 & 3 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}$.
>
> The free variables are $x_1$ and $x_3$; the equations $R\mathbf{x} = \mathbf{0}$ say $x_2 = -3x_3$ and $x_4 = 0$. Setting $(x_1, x_3) = (1, 0)$ gives $\mathbf{s}_1 = (1, 0, 0, 0)$; setting $(x_1, x_3) = (0, 1)$ gives $\mathbf{s}_2 = (0, -3, 1, 0)$. The first records that column 1 is the zero vector; the second that column 3, $(3, 6, 3)$, is 3 times column 2, $(1, 2, 1)$. Note that $x_1$ is free but a special solution may still have a nonzero entry there: it is the free variable itself.
>
> The column space is spanned by the pivot columns of $W$, namely $(1, 2, 1)$ and $(1, 4, 3)$, so $C(W)$ is a plane through the origin in $\mathbf{R}^3$. To find its equation, follow the zero row back: row 3 of $U$ is (row 3 of $W$) $-$ (row 1) $-$ [(row 2) $-$ 2 (row 1)] = (row 1) $-$ (row 2) $+$ (row 3). So rows 1, 2, 3 of $W$ combine with weights $1, -1, 1$ to give the zero row, and $C(W)$ is the plane $b_1 - b_2 + b_3 = 0$ (Section 5.5 explains why). Check: $1 - 2 + 1 = 0$ and $1 - 4 + 3 = 0$. Finally $A = CR_0$: $\begin{bmatrix} 1 & 1\\ 2 & 4\\ 1 & 3\end{bmatrix}\begin{bmatrix} 0 & 1 & 3 & 0\\ 0 & 0 & 0 & 1\end{bmatrix} = W$, as the reader can confirm column by column.

The stepper below runs the whole algorithm one stage at a time on any 3 by 4 matrix: forward elimination column by column (with a row exchange when needed, and a "no pivot" step for each free column), then the upward phase that divides by the pivots and clears above them. At the end it shows $R$, the rank, the pivot and free columns, and the special solutions. Its toggle carries a right-hand side $\mathbf{b}$ along, which is the subject of the next section.

<!-- visual:i5-1 -->

## 5.5 When does Ax = b have a solution?

### Carry b along

Now let the right-hand side be any vector $\mathbf{b} = (b_1, b_2, b_3)$. As in Chapter 2, we do the same row operations to $\mathbf{b}$ that we do to the rows of $A$, by working on the **augmented matrix** $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$. Lecture 8 runs exactly this experiment on its example. For ours, the two steps of column 1 (subtract 3 times row 1 from row 2, then 4 times row 1 from row 3) and the one step of column 3 (subtract the new row 2 from the new row 3) give

$$
\begin{bmatrix} 1 & 2 & 2 & 4 & b_1\\ 3 & 6 & 8 & 14 & b_2\\ 4 & 8 & 10 & 18 & b_3\end{bmatrix} \;\longrightarrow\; \begin{bmatrix} 1 & 2 & 2 & 4 & b_1\\ 0 & 0 & 2 & 2 & b_2 - 3b_1\\ 0 & 0 & 0 & 0 & b_3 - b_1 - b_2\end{bmatrix} .
$$

The last entry is $(b_3 - 4b_1) - (b_2 - 3b_1) = b_3 - b_1 - b_2$. The third equation now reads

$$
0 = b_3 - b_1 - b_2 .
$$

If $b_3 \neq b_1 + b_2$, this equation is false and there is no solution. If $b_3 = b_1 + b_2$, it says $0 = 0$, and the two remaining equations, which have pivots, can be solved. So $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $b_3 = b_1 + b_2$. For example, $\mathbf{b} = (1, 7, 8)$ is allowed, while $\mathbf{b} = (1, 7, 9)$ is not.

We could have predicted this condition. Row 3 of $A$ is row 1 plus row 2, so the left side of equation 3 is the sum of the left sides of equations 1 and 2; the right sides must add in the same way. Lecture 8 puts it in one sentence: "If some combination on the left-hand side gives all 0s then the same combination on the right-hand side must give 0." Here the combination is $(-1)(\text{row } 1) + (-1)(\text{row } 2) + (1)(\text{row } 3)$, and it must give $-b_1 - b_2 + b_3 = 0$.

### Two descriptions of the same condition

Chapter 4 already gave one answer to the solvability question: $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{b}$ is in the column space (Theorem 4.6). We now have a second answer, in terms of combinations of rows. In Lecture 8 Strang remarks that it is not immediate that the two statements are equivalent, but that they must be, because both are equivalent to solvability. Here is the proof, together with the practical test that elimination provides.

> **Theorem 5.5 (solvability of Ax = b)**
>
> Let elimination (with exchanges, subtractions and divisions) bring $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$ to $\begin{bmatrix} R & \mathbf{d}\end{bmatrix}$, so that $EA = R$ and $E\mathbf{b} = \mathbf{d}$ for an invertible $E$, and let $r$ be the rank. The following are equivalent.
>
> (a) $A\mathbf{x} = \mathbf{b}$ has at least one solution. (b) $\mathbf{b}$ is in $C(A)$. (c) The last $m - r$ components of $\mathbf{d}$ are zero. (d) Whenever a combination $y_1(\text{row } 1) + \cdots + y_m(\text{row } m)$ of the rows of $A$ is the zero row, the same combination of the components of $\mathbf{b}$ is zero: $y_1b_1 + \cdots + y_mb_m = 0$.

**Proof.** (a) ⇔ (b) is Theorem 4.6.

(a) ⇒ (d). Write $\mathbf{y} = (y_1, \ldots, y_m)$. The combination of rows with weights $y_i$ is the row vector $\mathbf{y}^{\mathsf T}A$. If $A\mathbf{x} = \mathbf{b}$ and $\mathbf{y}^{\mathsf T}A$ is the zero row, then $\mathbf{y}^{\mathsf T}\mathbf{b} = \mathbf{y}^{\mathsf T}(A\mathbf{x}) = (\mathbf{y}^{\mathsf T}A)\mathbf{x} = 0$.

(d) ⇒ (c). Row $i$ of $R = EA$ is (row $i$ of $E$) times $A$, the combination of the rows of $A$ with the weights in row $i$ of $E$. For $i > r$, row $i$ of $R$ is zero. By (d), the same weights applied to $\mathbf{b}$ give zero, and that number is (row $i$ of $E$) times $\mathbf{b}$, which is $d_i$.

(c) ⇒ (a). If $d_{r+1} = \cdots = d_m = 0$, the zero rows of $R\mathbf{x} = \mathbf{d}$ say $0 = 0$. Set every free variable to 0 and every pivot variable equal to the corresponding $d_i$: since $R$ has the identity in its pivot rows and columns, pivot row $i$ reads $x_{c_i} + (\text{free terms}) = d_i$, which this choice satisfies. So $R\mathbf{x} = \mathbf{d}$ has a solution, and then $A\mathbf{x} = E^{-1}R\mathbf{x} = E^{-1}\mathbf{d} = \mathbf{b}$. ∎

Statement (c) is the test we actually run: after elimination, look at the right-hand side next to the zero rows. Statement (d) explains the test. For our example, the third row of $E$ is $(-1, -1, 1)$, the weights that produced the zero row, so the test is $-b_1 - b_2 + b_3 = 0$. The vectors $\mathbf{y}$ with $\mathbf{y}^{\mathsf T}A = \mathbf{0}$ form a subspace of their own; Chapter 6 calls it the left nullspace and makes it the fourth of the four fundamental subspaces.

> **Worked example 5.3: two conditions**
>
> For which $\mathbf{b}$ can $A\mathbf{x} = \mathbf{b}$ be solved, if $A = \begin{bmatrix} 1 & 1 & 2\\ 2 & 3 & 5\\ 1 & 2 & 3\\ 3 & 5 & 8\end{bmatrix}$?
>
> Column 1: subtract 2, 1 and 3 times row 1 from rows 2, 3 and 4. The augmented rows become $(0, 1, 1 \mid b_2 - 2b_1)$, $(0, 1, 1 \mid b_3 - b_1)$ and $(0, 2, 2 \mid b_4 - 3b_1)$. Column 2: the pivot is 1 in row 2; subtract 1 times row 2 from row 3 and 2 times row 2 from row 4. Row 3 becomes $(0, 0, 0 \mid b_3 - b_1 - b_2 + 2b_1) = (0, 0, 0 \mid b_1 - b_2 + b_3)$ and row 4 becomes $(0, 0, 0 \mid b_4 - 3b_1 - 2b_2 + 4b_1) = (0, 0, 0 \mid b_1 - 2b_2 + b_4)$. Column 3 has no pivot.
>
> The rank is 2, there are $m - r = 2$ zero rows, and there are two conditions:
>
> $b_1 - b_2 + b_3 = 0 \quad\text{and}\quad b_1 - 2b_2 + b_4 = 0 .$
>
> They come from two combinations of rows that give the zero row: (row 1) $-$ (row 2) $+$ (row 3) $= (1 - 2 + 1,\ 1 - 3 + 2,\ 2 - 5 + 3) = (0, 0, 0)$, and (row 1) $-$ 2 (row 2) $+$ (row 4) $= (1 - 4 + 3,\ 1 - 6 + 5,\ 2 - 10 + 8) = (0, 0, 0)$.
>
> For $\mathbf{b} = (1, 3, 2, 5)$: $1 - 3 + 2 = 0$ and $1 - 6 + 5 = 0$, so it is solvable. Indeed $\mathbf{b}$ is column 2 of $A$, so $\mathbf{x} = (0, 1, 0)$ works. For $\mathbf{b} = (1, 0, 0, 0)$ the first condition gives $1 \neq 0$: no solution. Each condition cuts the column space down by one equation; two conditions in $\mathbf{R}^4$ leave the plane spanned by the pivot columns $(1, 2, 1, 3)$ and $(1, 3, 2, 5)$.

## 5.6 The complete solution x = x_p + x_n

### One particular solution

When $\mathbf{b}$ passes the test, we want all the solutions, not just the knowledge that one exists. Lecture 8 gives the recipe for the first one: set all free variables to zero, and then solve $A\mathbf{x} = \mathbf{b}$ for the pivot variables. That is exactly the solution constructed in the proof of Theorem 5.5, and it is called the **particular solution** $\mathbf{x}_p$.

Take $\mathbf{b} = (1, 7, 8)$, which satisfies $b_3 = b_1 + b_2$. Elimination gives the right-hand side $(1,\ 7 - 3,\ 0) = (1, 4, 0)$ next to $U$. Continuing to $R$ (divide row 2 by 2, then subtract 2 times it from row 1) turns the right-hand side into $\mathbf{d} = (1 - 4,\ 2,\ 0) = (-3, 2, 0)$:

$$
\begin{bmatrix} R & \mathbf{d}\end{bmatrix} = \begin{bmatrix} 1 & 2 & 0 & 2 & -3\\ 0 & 0 & 1 & 1 & 2\\ 0 & 0 & 0 & 0 & 0\end{bmatrix} .
$$

With the free variables $x_2 = x_4 = 0$, the pivot variables are read off: $x_1 = -3$ and $x_3 = 2$. So

$$
\mathbf{x}_p = (-3, 0, 2, 0) .
$$

Check in the original equations: $A\mathbf{x}_p = -3(1, 3, 4) + 2(2, 8, 10) = (-3 + 4,\ -9 + 16,\ -12 + 20) = (1, 7, 8)$. Lecture 8 recommends exactly this check on a quiz: all the row operations were done on the way, but the answer has to solve the original system.

### All solutions

By Theorem 4.8, the solutions of $A\mathbf{x} = \mathbf{b}$ are $\mathbf{x}_p$ plus the vectors of the nullspace, and by Theorem 5.1 the nullspace consists of the combinations of the special solutions. Combining the two:

> **Theorem 5.6 (the complete solution)**
>
> If $A\mathbf{x} = \mathbf{b}$ is solvable, its solutions are exactly
>
> $\mathbf{x} = \mathbf{x}_p + \mathbf{x}_n = \mathbf{x}_p + c_1\mathbf{s}_1 + \cdots + c_{n-r}\mathbf{s}_{n-r} ,$
>
> where $\mathbf{x}_p$ is the particular solution (free variables zero), $\mathbf{s}_1, \ldots, \mathbf{s}_{n-r}$ are the special solutions, and $c_1, \ldots, c_{n-r}$ are arbitrary numbers. Each solution arises from exactly one choice of the numbers $c_k$: they are its free components.

**Proof.** Theorem 4.8 says the solutions are the vectors $\mathbf{x}_p + \mathbf{n}$ with $\mathbf{n}$ in $N(A)$, and Theorem 5.1 says each $\mathbf{n}$ is a combination of the special solutions. For the last statement, look at the free component in position $f_k$: $\mathbf{x}_p$ has 0 there, $\mathbf{s}_k$ has 1, and every other special solution has 0. So the free components of $\mathbf{x}$ are $c_1, \ldots, c_{n-r}$, and different choices of the $c$'s give different solutions. ∎

For our example:

$$
\mathbf{x} = \begin{bmatrix} -3\\ 0\\ 2\\ 0\end{bmatrix} + c_1\begin{bmatrix} -2\\ 1\\ 0\\ 0\end{bmatrix} + c_2\begin{bmatrix} -2\\ 0\\ -1\\ 1\end{bmatrix} .
$$

A spot check with $c_1 = c_2 = 1$: $\mathbf{x} = (-7, 1, 1, 1)$, and $A\mathbf{x} = -7(1, 3, 4) + (2, 6, 8) + (2, 8, 10) + (4, 14, 18) = (1, 7, 8)$.

The reason for the pattern is the one Strang gives in Lecture 8: $A\mathbf{x}_p = \mathbf{b}$ and $A\mathbf{x}_n = \mathbf{0}$, so $A(\mathbf{x}_p + \mathbf{x}_n) = \mathbf{b} + \mathbf{0} = \mathbf{b}$. He adds that the pattern appears throughout mathematics wherever there are linear equations; Chapter 4 met it for $y'' + y = 1$.

### The picture in R4

The solutions live in $\mathbf{R}^4$, which no blackboard can show; Strang draws four perpendicular axes anyway and remarks that Einstein could do it. The nullspace is a flat two-parameter family through the origin (Chapter 6 will call it two-dimensional). The solution set is the same flat family shifted so that it passes through $\mathbf{x}_p$: like a subspace, but moved away from the origin. When $\mathbf{b} \neq \mathbf{0}$ it does not contain $\mathbf{0}$ (since $A\mathbf{0} = \mathbf{0} \neq \mathbf{b}$), so it is not a subspace; for $\mathbf{b} = \mathbf{0}$ it is the nullspace itself. In three dimensions this is the familiar picture of a plane parallel to a plane through the origin.

> **Warning: three tempting mistakes**
>
> No constant multiplies $\mathbf{x}_p$. The complete solution is not "any combination of $\mathbf{x}_p$ and the $\mathbf{s}_k$": $3\mathbf{x}_p$ solves $A\mathbf{x} = 3\mathbf{b}$, not $A\mathbf{x} = \mathbf{b}$. Lecture 8 is blunt about it: is there a free constant multiplying the particular solution? "No way."
>
> The particular solution is not unique. Any solution can serve as $\mathbf{x}_p$; ours is the one with zero free variables. With $(-7, 1, 1, 1)$ in its place the complete solution would describe the same set.
>
> The particular solution is not the shortest solution. For $\begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}\mathbf{x} = \begin{bmatrix} 5\\ 10\end{bmatrix}$, setting the free variable $x_2 = 0$ gives $\mathbf{x}_p = (5, 0)$ of length 5, but $(1, 2)$ also solves the system and has length $\sqrt5 \approx 2.236$. Finding the shortest solution needs the row space of Chapter 6 (and the pseudoinverse of Chapter 18).

The explorer below shows the whole story for 2 by 2 matrices, where everything can be drawn exactly. The right panel is the output plane, with the column space; drag $\mathbf{b}$ and watch the test of Theorem 5.5 pass or fail. The left panel is the input plane, with the nullspace, the particular solution and the complete solution. The slider moves along the solution line, $\mathbf{x} = \mathbf{x}_p + c\,\mathbf{s}$, and the readout confirms that $A\mathbf{x}$ stays equal to $\mathbf{b}$. A toggle marks the shortest solution, so the third warning can be seen.

<!-- visual:i5-2 -->

> **Worked example 5.4: from the answer back to the question**
>
> (Adapted from Exam 1.) Elimination took $A\mathbf{x} = \mathbf{b}$, a system of three equations, to $R\mathbf{x} = \mathbf{d}$, and the complete solution is
>
> $\mathbf{x} = (2, 0, 0) + c_1(3, 1, 0) + c_2(-1, 0, 1) .$
>
> (a) Find $R$ and $\mathbf{d}$. The solution has three components, so $R$ is 3 by 3. There are two special solutions, so $n - r = 2$ and $r = 1$: one pivot row and two zero rows. The special solutions have their 1s in positions 2 and 3, so $x_2$ and $x_3$ are free and $x_1$ is the pivot variable. The pivot row is $(1, a, b)$ and must give 0 against both special solutions: $3 + a = 0$ and $-1 + b = 0$. So $R = \begin{bmatrix} 1 & -3 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$. Finally $\mathbf{d} = R\mathbf{x}_p = (2, 0, 0)$.
>
> (b) Suppose elimination subtracted 2 times row 1 from row 2 and then 4 times row 1 from row 3. Find $A$ and $\mathbf{b}$. The steps combine into $E = \begin{bmatrix} 1 & 0 & 0\\ -2 & 1 & 0\\ -4 & 0 & 1\end{bmatrix}$ with $EA = R$ and $E\mathbf{b} = \mathbf{d}$. Undoing the steps adds the multiples back: $E^{-1} = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ 4 & 0 & 1\end{bmatrix}$. So
>
> $A = E^{-1}R = \begin{bmatrix} 1 & -3 & 1\\ 2 & -6 & 2\\ 4 & -12 & 4\end{bmatrix}, \qquad \mathbf{b} = E^{-1}\mathbf{d} = \begin{bmatrix} 2\\ 4\\ 8\end{bmatrix} .$
>
> Check: $A\mathbf{x}_p = 2(1, 2, 4) = (2, 4, 8)$, and $A(3, 1, 0) = 3(1, 2, 4) - (3, 6, 12) = (0, 0, 0)$. The lesson of this exam question, which Strang repeats in his review lecture, is that a complete solution carries a lot of information about the matrix: here it determines $R$ completely.

## 5.7 The rank decides: four cases

### Full column rank, full row rank

Lecture 8 ends with the big picture. An $m$ by $n$ matrix of rank $r$ always has $r \le m$ and $r \le n$. The interesting cases are those in which $r$ is as large as it can be.

**Full column rank, $r = n$.** Every column has a pivot, so there are no free variables and no special solutions: $N(A) = \{\mathbf{0}\}$. The reduced form is $R = \begin{bmatrix} I\\ 0\end{bmatrix}$, the $n$ by $n$ identity on top of $m - n$ zero rows. If $m > n$, these zero rows impose conditions on $\mathbf{b}$, so there may be no solution; when there is one, it is unique. *Zero or one solution.*

Example: $A = \begin{bmatrix} 1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}$, the matrix that fits a line $x_1 + x_2t$ through three readings taken at $t = 1, 2, 3$. Elimination gives the rows $(1, 1)$, $(0, 1)$, $(0, 0)$ and the condition $b_1 - 2b_2 + b_3 = 0$: three readings lie on a line exactly when their second difference vanishes, as in Chapter 4. For $\mathbf{b} = (2, 3, 4)$ the condition holds ($2 - 6 + 4 = 0$) and the only solution is $\mathbf{x} = (1, 1)$. For $\mathbf{b} = (1, 0, 0)$ it fails ($1 \neq 0$): no solution. Chapter 8 will find the best approximate solution in that case.

**Full row rank, $r = m$.** Every row has a pivot, so there are no zero rows and no conditions on $\mathbf{b}$: $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$, and $C(A) = \mathbf{R}^m$. There are $n - r = n - m$ free variables. The reduced form is $R = \begin{bmatrix} I & F\end{bmatrix}$, possibly with the columns of $I$ and $F$ interleaved. If $n > m$ there are free variables, so every system has *infinitely many solutions*.

Example: the transpose $A = \begin{bmatrix} 1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}$. Subtract row 1 from row 2 and then row 2 from row 1: $R = \begin{bmatrix} 1 & 0 & -1\\ 0 & 1 & 2\end{bmatrix}$, so $x_3$ is free and $\mathbf{s} = (1, -2, 1)$. For $\mathbf{b} = (3, 6)$ the same steps give $\mathbf{d} = (3 - 3,\ 6 - 3) = (0, 3)$, hence $\mathbf{x}_p = (0, 3, 0)$ and the complete solution is $(0, 3, 0) + c(1, -2, 1)$. Check: $A(0, 3, 0) = (3, 6)$ and $A(1, -2, 1) = (1 - 2 + 1,\ 1 - 4 + 3) = (0, 0)$.

### Square and invertible; neither

**Full rank, $r = m = n$.** The matrix is square and both previous cases apply at once: always solvable, and the solution is unique. This is the invertible case of Chapter 2, and $R = I$. *Exactly one solution.* For example, $\begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$ has pivots 2 and $1/2$, so its rank is 2.

**Neither, $r < m$ and $r < n$.** There are zero rows (conditions on $\mathbf{b}$) and free variables (a nonzero nullspace). The reduced form is $R = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}$. *Zero or infinitely many solutions.* Our running example, with $r = 2 < 3$ and $r = 2 < 4$, is of this kind: $\mathbf{b} = (1, 7, 9)$ gives no solution, $\mathbf{b} = (1, 7, 8)$ gives a two-parameter family.

> **Theorem 5.7 (the rank decides)**
>
> For an $m$ by $n$ matrix of rank $r$, the number of solutions of $A\mathbf{x} = \mathbf{b}$ is governed by the following table.

| Rank | Shape of $R$ | Solutions of $A\mathbf{x} = \mathbf{b}$ |
|---|---|---|
| $r = m = n$ | $I$ | exactly 1 for every $\mathbf{b}$ |
| $r = n < m$ | $\begin{bmatrix} I\\ 0\end{bmatrix}$ | 0 or 1 |
| $r = m < n$ | $\begin{bmatrix} I & F\end{bmatrix}$ | infinitely many for every $\mathbf{b}$ |
| $r < m$, $r < n$ | $\begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}$ | 0 or infinitely many |

**Proof.** By Theorem 5.5, $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$ when there are no zero rows ($r = m$), and fails for some $\mathbf{b}$ when there is a zero row ($r < m$): choose $\mathbf{d}$ with $d_m = 1$ and take $\mathbf{b} = E^{-1}\mathbf{d}$. By Theorem 5.6 a solvable system has exactly one solution when there are no free variables ($r = n$), and infinitely many when there is at least one ($r < n$), since each value of a free component gives a different solution. Combining the two answers gives the four rows. ∎

Strang's last sentence in Lecture 8 is the summary: "The rank tells you everything about the number of solutions." The rank does not tell us the solutions themselves; for those, he adds, you go to the matrix. The figure below draws the four shapes of $R$ as blocks, with the number of solutions under each.

<!-- visual:f5-2 -->

> **Worked example 5.5: answers from the sizes alone**
>
> (a) (Adapted from Exam 1.) A 3 by 5 matrix has rank 3. Then $r = m$, so $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$, and $C(A)$ is all of $\mathbf{R}^3$. There are $n - r = 2$ free variables, so every system has infinitely many solutions, a two-parameter family.
>
> (b) (Adapted from Lecture 13.) A 5 by 3 matrix in echelon form has three pivots. Then $r = n$: the nullspace contains only $\mathbf{0}$, and a system has one solution or none. Since $r < m$, there are two zero rows and two conditions on $\mathbf{b}$.
>
> (c) A 4 by 4 matrix has rank 3. Then $r < m$ and $r < n$: one zero row gives one condition on $\mathbf{b}$, and one free variable gives a line of solutions whenever the condition holds. The matrix is singular, as Chapter 2 would say.
>
> (d) Could a 3 by 5 matrix have rank 4? No: $r \le m = 3$.

## 5.8 Two applications

### Reactions with more than one balance

Worked example 5.1 found a single line of balanced propane reactions. When the element equations have more unknowns to spare, the nullspace is larger, and its special solutions are *independent reactions*.

> **Worked example 5.6: burning carbon**
>
> Carbon can burn to carbon monoxide or to carbon dioxide. Balance $x_1\,\mathrm{C} + x_2\,\mathrm{O_2} \to x_3\,\mathrm{CO} + x_4\,\mathrm{CO_2}$.
>
> Carbon gives $x_1 = x_3 + x_4$ and oxygen gives $2x_2 = x_3 + 2x_4$, so $A\mathbf{x} = \mathbf{0}$ with $A = \begin{bmatrix} 1 & 0 & -1 & -1\\ 0 & 2 & -1 & -2\end{bmatrix}$. This is already in echelon form; dividing row 2 by 2 gives $R = \begin{bmatrix} 1 & 0 & -1 & -1\\ 0 & 1 & -\tfrac12 & -1\end{bmatrix}$. The rank is 2 and the free variables are $x_3$ and $x_4$.
>
> Special solutions: $(x_3, x_4) = (1, 0)$ gives $x_1 = 1$, $x_2 = \tfrac12$, so $\mathbf{s}_1 = (1, \tfrac12, 1, 0)$; doubling it gives $2\,\mathrm{C} + \mathrm{O_2} \to 2\,\mathrm{CO}$. And $(x_3, x_4) = (0, 1)$ gives $x_1 = 1$, $x_2 = 1$, so $\mathbf{s}_2 = (1, 1, 0, 1)$: $\mathrm{C} + \mathrm{O_2} \to \mathrm{CO_2}$.
>
> Every balanced equation is a combination $c_1\mathbf{s}_1 + c_2\mathbf{s}_2 = (c_1 + c_2,\ \tfrac12c_1 + c_2,\ c_1,\ c_2)$. With $c_1 = 2$ and $c_2 = 1$: $3\,\mathrm{C} + 2\,\mathrm{O_2} \to 2\,\mathrm{CO} + \mathrm{CO_2}$; check carbon $3 = 2 + 1$ and oxygen $4 = 2 + 2$.
>
> So this "reaction" has no unique balance, and no amount of algebra will produce one: the two special solutions are genuinely different chemical processes, and the proportions in which they occur are decided by the oxygen supply and the temperature, not by counting atoms. The number of free variables, $n - r = 4 - 2 = 2$, counts the independent reactions.

### Currents in a network

Problem Set 3 includes a problem about Kirchhoff's current law: at every node of an electrical network, the current flowing in equals the current flowing out. The network in the figure below has four nodes and six wires (edges); each edge has a direction, and the current $y_j$ in edge $j$ is positive when it flows along the arrow and negative when it flows against it. The edges are $1 \to 2$, $1 \to 3$, $2 \to 3$, $2 \to 4$, $3 \to 4$ and $1 \to 4$. The three small panels anticipate the answer of Worked example 5.7: the three special solutions are currents around three loops.

<!-- visual:f5-3 -->

For each node, write the net inflow: $+y_j$ for each edge that enters the node, $-y_j$ for each edge that leaves it. Kirchhoff's law says every net inflow is zero, $B\mathbf{y} = \mathbf{0}$, where $B$ has one row per node and one column per edge:

$$
B = \begin{bmatrix} -1 & -1 & 0 & 0 & 0 & -1\\ 1 & 0 & -1 & -1 & 0 & 0\\ 0 & 1 & 1 & 0 & -1 & 0\\ 0 & 0 & 0 & 1 & 1 & 1\end{bmatrix} .
$$

(Chapter 7 starts from the incidence matrix $A$, with one row per edge, and finds that this balance matrix is its transpose, $B = A^{\mathsf T}$.)

> **Worked example 5.7: the currents that obey Kirchhoff's law**
>
> Column 1: the pivot is $-1$; add row 1 to row 2, giving $(0, -1, -1, -1, 0, -1)$. Column 2: the pivot is $-1$ in row 2; add row 2 to row 3, giving $(0, 0, 0, -1, -1, -1)$. Column 3 has no pivot (zeros in rows 3 and 4). Column 4: the pivot is $-1$ in row 3; add row 3 to row 4, giving a row of zeros. Columns 5 and 6 have no pivots left.
>
> So the rank is 3, the pivot variables are $y_1, y_2, y_4$, and the free variables are $y_3, y_5, y_6$. Completing the reduction gives $R = \begin{bmatrix} 1 & 0 & -1 & 0 & 1 & 1\\ 0 & 1 & 1 & 0 & -1 & 0\\ 0 & 0 & 0 & 1 & 1 & 1\\ 0 & 0 & 0 & 0 & 0 & 0\end{bmatrix}$, and the three special solutions are
>
> $\mathbf{s}_1 = (1, -1, 1, 0, 0, 0), \quad \mathbf{s}_2 = (-1, 1, 0, -1, 1, 0), \quad \mathbf{s}_3 = (-1, 0, 0, -1, 0, 1) .$
>
> Each one is a current flowing around a loop. $\mathbf{s}_1$: one unit along edge 1 from node 1 to node 2, along edge 3 from 2 to 3, and back from 3 to 1 against the arrow of edge 2. $\mathbf{s}_2$: along edge 2 from 1 to 3, along edge 5 from 3 to 4, against edge 4 from 4 to 2, and against edge 1 from 2 to 1. $\mathbf{s}_3$: along edge 6 from 1 to 4, against edge 4 from 4 to 2, against edge 1 from 2 to 1. A current around a loop enters and leaves every node it visits, so it balances automatically.
>
> By Theorem 5.1 every current pattern obeying Kirchhoff's law is a combination of these three loop currents. Check one node for $\mathbf{s}_2$: at node 2 the inflow is $y_1 - y_3 - y_4 = -1 - 0 + 1 = 0$.
>
> The zero row has a physical meaning too: adding the four node equations gives $0 = 0$, because every edge leaves one node and enters another, so each $y_j$ appears once with $+$ and once with $-$. That dependency shows the rank is at most $4 - 1 = 3$; the elimination above, with three pivots, shows it is exactly 3.

> **Beyond the course: rank in floating-point arithmetic**
>
> Everything in this chapter assumes exact arithmetic, where an entry is either zero or not. A computer stores about 16 significant digits, and after a few subtractions a number that should be 0 may come out as $10^{-16}$. Then "is this a pivot?" has no clean answer: the matrix $\begin{bmatrix} 1 & 1\\ 1 & 1 + 10^{-12}\end{bmatrix}$ has rank 2 in exact arithmetic, but it is within $10^{-12}$ of a rank-1 matrix, and a measurement error of that size could have produced either. Numerical software therefore does not decide rank by plain exact-style elimination with a "is it zero?" test. MATLAB's rank command computes the singular values of Chapter 16 and counts those above a tolerance, and its rref command is a teaching tool. The concepts of this chapter (pivots, free variables, the complete solution) remain exactly right; only the decision about which tiny numbers count as zero changes.

## 5.9 Exercises

1. **(Computation)** For $A = \begin{bmatrix} 1 & 3 & 1 & 2\\ 2 & 6 & 4 & 8\\ 0 & 0 & 2 & 4\end{bmatrix}$, find the echelon form $U$, the reduced form $R$, the rank, the pivot and free columns, and the special solutions. Express each free column of $A$ as a combination of the pivot columns, write $A = CR_0$, and find the condition on $\mathbf{b}$ for $A\mathbf{x} = \mathbf{b}$ to be solvable.
2. **(Computation)** (Adapted from Exam 1.) Let $W$ be the matrix of Worked example 5.2. Find the reduced row echelon forms and the ranks of the 3 by 8 matrix $\begin{bmatrix} W & W\end{bmatrix}$, the 6 by 4 matrix $\begin{bmatrix} W\\ W\end{bmatrix}$ and the 6 by 8 matrix $\begin{bmatrix} W & W\\ W & W\end{bmatrix}$. How many special solutions does each have?
3. **(Computation)** Reduce $A = \begin{bmatrix} 1 & 0 & 3 & 0 & -1\\ 2 & 1 & 4 & 0 & 2\\ -1 & 1 & -5 & 1 & 10\end{bmatrix}$ to $R$. Find the pivot columns, a permutation $P$ with $RP = \begin{bmatrix} I & F\end{bmatrix}$, the nullspace matrix $N$, and decide whether $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$.
4. **(Concept)** Find the rank of each 4 by 4 matrix without a computer, and explain your answer: (a) $a_{ij} = i + j$; (b) $a_{ij} = ij$; (c) $a_{ij} = (-1)^{i+j}$. (d) Find also the rank of the 3 by 3 matrix with rows $(1, 2, 3)$, $(4, 5, 6)$, $(7, 8, 9)$.
5. **(Computation)** For $A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 3\\ 3 & 6 & 4\\ 1 & 2 & 0\end{bmatrix}$, find the conditions on $\mathbf{b}$ for $A\mathbf{x} = \mathbf{b}$ to be solvable, the combinations of rows that produce them, and the complete solution when $\mathbf{b} = (1, 3, 4, 0)$.
6. **(Computation)** (Adapted from Problem Set 3.) Apply Gauss–Jordan elimination to $\begin{bmatrix} U & \mathbf{c}\end{bmatrix} = \begin{bmatrix} 1 & 3 & 1 & 4\\ 0 & 0 & 2 & 6\end{bmatrix}$ to reach $\begin{bmatrix} R & \mathbf{d}\end{bmatrix}$. Find the special solution, the particular solution and the complete solution of $U\mathbf{x} = \mathbf{c}$.
7. **(Concept)** (Adapted from Problem Set 3.) Explain why each statement is false. (a) The complete solution is any linear combination of $\mathbf{x}_p$ and $\mathbf{x}_n$. (b) A system $A\mathbf{x} = \mathbf{b}$ has at most one particular solution. (c) The solution with all free variables zero is the shortest solution: test $\begin{bmatrix} 2 & 1\\ 4 & 2\end{bmatrix}\mathbf{x} = \begin{bmatrix} 4\\ 8\end{bmatrix}$. (d) If $A$ is invertible there is no solution $\mathbf{x}_n$ in the nullspace.
8. **(Concept)** (Adapted from Problem Set 3 and Exam 1.) What can you say about $r$, $m$ and $n$ if $A\mathbf{x} = \mathbf{b}$ has (a) no solution for some $\mathbf{b}$; (b) infinitely many solutions for every $\mathbf{b}$; (c) exactly one solution for some $\mathbf{b}$ and no solution for others; (d) exactly one solution for every $\mathbf{b}$? Give a matrix for each case. (e) A 3 by 5 matrix has rank 3: does $A\mathbf{x} = \mathbf{b}$ always, sometimes or never have many solutions?
9. **(Proof)** (Adapted from Problem Set 3.) Suppose the $m$ by $n$ matrices $A$ and $C$ have the property that $A\mathbf{x} = \mathbf{b}$ and $C\mathbf{x} = \mathbf{b}$ have the same complete solution for every $\mathbf{b}$ in $\mathbf{R}^m$. Prove that $A = C$. Then show that $N(A) = N(C)$ alone does not force $A = C$.
10. **(Proof)** (Adapted from Lecture 13.) (a) Prove that $N(CD) = N(D)$ when $C$ is invertible. (b) Let $C = \begin{bmatrix} 1 & 0 & 0\\ 2 & 1 & 0\\ 1 & 1 & 1\end{bmatrix}$ and $D = \begin{bmatrix} 1 & 2 & 0 & -1\\ 0 & 0 & 1 & 3\\ 0 & 0 & 0 & 0\end{bmatrix}$. Without multiplying, find the special solutions of $B\mathbf{x} = \mathbf{0}$ for $B = CD$. (c) Find the complete solution of $B\mathbf{x} = (1, 2, 1)$. (d) Show that $C(B) \neq C(D)$.
11. **(Computation)** (Adapted from Lecture 13.) The complete solution of $A\mathbf{x} = (2, -2, 4)$ is $\mathbf{x} = (1, 0, 0) + c(2, 1, 0) + d(0, -3, 1)$. (a) What are the shape and the rank of $A$? (b) Find $A$. (c) For which $\mathbf{b}$ can $A\mathbf{x} = \mathbf{b}$ be solved?
12. **(Application)** (Adapted from Problem Set 3.) Let $K$ be the 5 by 5 second-difference matrix, with 2 on the diagonal and $-1$ just above and just below it. (a) Find the pivots of $K$ and its rank. (b) Show that $x_i = i(6 - i)/2$ solves $K\mathbf{x} = (1, 1, 1, 1, 1)$, and write out $\mathbf{x}$. (c) How many solutions are there, and why do the points $(i, x_i)$ lie on a parabola?
13. **(Application)** (a) Balance photosynthesis, $x_1\,\mathrm{CO_2} + x_2\,\mathrm{H_2O} \to x_3\,\mathrm{C_6H_{12}O_6} + x_4\,\mathrm{O_2}$, by finding the nullspace of its element matrix. (b) Balance $x_1\,\mathrm{H_2} + x_2\,\mathrm{O_2} \to x_3\,\mathrm{H_2O} + x_4\,\mathrm{H_2O_2}$ and interpret the special solutions. (c) Explain why every reaction with more species than elements has a nonzero balance.
14. **(Application)** A network has four nodes and five edges: $1 \to 2$, $2 \to 3$, $1 \to 3$, $3 \to 4$ and $2 \to 4$. Write the 4 by 5 balance matrix $B$ (net inflow at each node), find its rank and its special solutions, and describe each special solution as a current around a loop.
15. **(Proof)** (Adapted from Problem Set 3.) (a) Suppose column $j$ of $B$ is a combination of earlier columns of $B$. Show that column $j$ of $AB$ is the same combination of the earlier columns of $AB$. (b) Use Theorem 5.3 to conclude that $\mathrm{rank}(AB) \le \mathrm{rank}(B)$. (c) For $B = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$, find $A_1$ and $A_2$ with $\mathrm{rank}(A_1B) = 1$ and $\mathrm{rank}(A_2B) = 0$. (d) Find 2 by 2 matrices $A$ and $B$ of rank 1 with $\mathrm{rank}(AB) = 0$.
16. **(Proof)** (Adapted from Problem Set 3.) Let $R = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}$ be $m$ by $n$ of rank $r$, with its pivot columns first. (a) What are the shapes of the four blocks? (b) If $r = m$, find an $n$ by $m$ matrix $B$ with $RB = I$. (c) If $r = n$, find an $n$ by $m$ matrix $C$ with $CR = I$. (d) What is the reduced row echelon form of $R^{\mathsf T}$?
17. **(Proof)** (Adapted from Problem Set 3.) Suppose column operations are allowed as well as row operations. (a) Show that every $m$ by $n$ matrix of rank $r$ can be brought to $\begin{bmatrix} I & 0\\ 0 & 0\end{bmatrix}$, with $I$ of size $r$ by $r$; that is, $EAG = \begin{bmatrix} I & 0\\ 0 & 0\end{bmatrix}$ with $E$ and $G$ invertible. (b) Carry this out for the running example $A$ of this chapter, listing the column operations.

### Solutions

> **Solution 5.1**
>
> Subtract 2 times row 1 from row 2: $(0, 0, 2, 4)$. Row 3 is already $(0, 0, 2, 4)$; subtract the new row 2 from it to get a zero row. So $U = \begin{bmatrix} 1 & 3 & 1 & 2\\ 0 & 0 & 2 & 4\\ 0 & 0 & 0 & 0\end{bmatrix}$. Divide row 2 by 2 to get $(0, 0, 1, 2)$ and subtract it from row 1 to get $(1, 3, 0, 0)$: $R = \begin{bmatrix} 1 & 3 & 0 & 0\\ 0 & 0 & 1 & 2\\ 0 & 0 & 0 & 0\end{bmatrix}$.
>
> The rank is 2, the pivot columns are 1 and 3, the free columns 2 and 4. From $x_1 = -3x_2$ and $x_3 = -2x_4$: $\mathbf{s}_1 = (-3, 1, 0, 0)$ and $\mathbf{s}_2 = (0, 0, -2, 1)$.
>
> The free columns of $R$ give the combinations: column 2 of $A$ is 3 times column 1, $(3, 6, 0) = 3(1, 2, 0)$, and column 4 is 2 times column 3, $(2, 8, 4) = 2(1, 4, 2)$. So $A = \begin{bmatrix} 1 & 1\\ 2 & 4\\ 0 & 2\end{bmatrix}\begin{bmatrix} 1 & 3 & 0 & 0\\ 0 & 0 & 1 & 2\end{bmatrix}$.
>
> The zero row of $U$ is (row 3) $-$ [(row 2) $-$ 2 (row 1)] = 2 (row 1) $-$ (row 2) $+$ (row 3) of $A$. Check: $(2 - 2 + 0,\ 6 - 6 + 0,\ 2 - 4 + 2,\ 4 - 8 + 4) = (0, 0, 0, 0)$. So the condition is $2b_1 - b_2 + b_3 = 0$; both pivot columns pass: $2 - 2 + 0 = 0$ and $2 - 4 + 2 = 0$.

> **Solution 5.2**
>
> Row operations act on all the columns at once, so the steps $E$ that take $W$ to $R$ take $\begin{bmatrix} W & W\end{bmatrix}$ to $\begin{bmatrix} EW & EW\end{bmatrix} = \begin{bmatrix} R & R\end{bmatrix}$, with $R = \begin{bmatrix} 0 & 1 & 3 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}$. This is already reduced: its pivots are in columns 2 and 4, and the copies of those columns in positions 6 and 8 are not pivot columns, since they repeat earlier columns (Theorem 5.3). So $\mathrm{rref}\begin{bmatrix} W & W\end{bmatrix} = \begin{bmatrix} R & R\end{bmatrix}$, the rank is 2, and there are $8 - 2 = 6$ special solutions.
>
> For $\begin{bmatrix} W\\ W\end{bmatrix}$, subtract each of the top three rows from the corresponding bottom row: the bottom block becomes zero, and reducing the top block gives $\begin{bmatrix} R\\ 0\end{bmatrix}$. The rank is 2 and there are $4 - 2 = 2$ special solutions, the same two as for $W$, because the new equations repeat the old ones.
>
> For $\begin{bmatrix} W & W\\ W & W\end{bmatrix}$, subtracting the top block row from the bottom one and then reducing gives $\begin{bmatrix} R & R\\ 0 & 0\end{bmatrix}$: rank 2 and $8 - 2 = 6$ special solutions. A typical one, for the free variable $x_6$, is $(0, -1, 0, 0, 0, 1, 0, 0)$: column 6 minus column 2 is zero.

> **Solution 5.3**
>
> Subtract 2 times row 1 from row 2: $(0, 1, -2, 0, 4)$. Add row 1 to row 3: $(0, 1, -2, 1, 9)$. Subtract the new row 2 from row 3: $(0, 0, 0, 1, 5)$. The pivots are all 1 and the entries above them are already 0, so
>
> $R = \begin{bmatrix} 1 & 0 & 3 & 0 & -1\\ 0 & 1 & -2 & 0 & 4\\ 0 & 0 & 0 & 1 & 5\end{bmatrix}.$
>
> Pivot columns 1, 2, 4; free columns 3, 5; rank 3. Take $P$ with columns $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_4, \mathbf{e}_3, \mathbf{e}_5$; then $RP$ has columns 1, 2, 4, 3, 5 of $R$, which is $\begin{bmatrix} I & F\end{bmatrix}$ with $F = \begin{bmatrix} 3 & -1\\ -2 & 4\\ 0 & 5\end{bmatrix}$. The special solutions put $-F$ into the pivot positions 1, 2, 4 and the identity into the free positions 3, 5:
>
> $N = \begin{bmatrix} -3 & 1\\ 2 & -4\\ 1 & 0\\ 0 & -5\\ 0 & 1\end{bmatrix}.$
>
> Check the first column against row 2 of $A$: $2(-3) + 2 + 4(1) + 0 + 0 = 0$. There are no zero rows ($r = m = 3$), so $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$, with a two-parameter family of solutions.

> **Solution 5.4**
>
> (a) Row $i$ is $(i + 1, i + 2, i + 3, i + 4) = (2, 3, 4, 5) + (i - 1)(1, 1, 1, 1)$. Subtracting row 1 from rows 2, 3, 4 leaves $(1, 1, 1, 1)$, $(2, 2, 2, 2)$, $(3, 3, 3, 3)$, and two more steps leave a single nonzero row below row 1. Rank 2.
>
> (b) Row $i$ is $i(1, 2, 3, 4)$, a multiple of row 1, so elimination leaves one nonzero row. Rank 1.
>
> (c) Row $i$ is $(-1)^{i+1}(1, -1, 1, -1)$: again every row is a multiple of row 1. Rank 1.
>
> (d) Subtract 4 times row 1 from row 2 and 7 times row 1 from row 3: $(0, -3, -6)$ and $(0, -6, -12)$. The second is twice the first, so one more step gives a zero row. Rank 2; indeed row 3 = 2 (row 2) $-$ (row 1).

> **Solution 5.5**
>
> Elimination on $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$: subtracting 2, 3 and 1 times row 1 from rows 2, 3, 4 gives $(0, 0, 1 \mid b_2 - 2b_1)$, $(0, 0, 1 \mid b_3 - 3b_1)$, $(0, 0, -1 \mid b_4 - b_1)$. Column 2 has no pivot. Column 3 has the pivot 1 in row 2; subtracting row 2 from row 3 and adding row 2 to row 4 gives
>
> $(0, 0, 0 \mid b_3 - b_1 - b_2) \quad\text{and}\quad (0, 0, 0 \mid b_4 - 3b_1 + b_2) .$
>
> The conditions are $-b_1 - b_2 + b_3 = 0$ and $-3b_1 + b_2 + b_4 = 0$. The first comes from $-(\text{row } 1) - (\text{row } 2) + (\text{row } 3) = (-1 - 2 + 3,\ -2 - 4 + 6,\ -1 - 3 + 4) = \mathbf{0}$; the second from $-3(\text{row } 1) + (\text{row } 2) + (\text{row } 4) = (-3 + 2 + 1,\ -6 + 4 + 2,\ -3 + 3 + 0) = \mathbf{0}$.
>
> For $\mathbf{b} = (1, 3, 4, 0)$: $-1 - 3 + 4 = 0$ and $-3 + 3 + 0 = 0$. The pivot equations are $x_1 + 2x_2 + x_3 = 1$ and $x_3 = 3 - 2 = 1$. With the free variable $x_2 = 0$: $x_1 = 0$, so $\mathbf{x}_p = (0, 0, 1)$. With $x_2 = 1$ and right side zero: $x_3 = 0$, $x_1 = -2$, so $\mathbf{s} = (-2, 1, 0)$. Complete solution $\mathbf{x} = (0, 0, 1) + c(-2, 1, 0)$; indeed $A\mathbf{x}_p$ is column 3, which is $(1, 3, 4, 0)$.

> **Solution 5.6**
>
> Divide row 2 by 2: $(0, 0, 1 \mid 3)$. Subtract it from row 1: $(1, 3, 0 \mid 1)$. So $R = \begin{bmatrix} 1 & 3 & 0\\ 0 & 0 & 1\end{bmatrix}$ and $\mathbf{d} = (1, 3)$. The free variable is $x_2$. Special solution ($x_2 = 1$, right side 0): $x_1 = -3$, $x_3 = 0$, so $\mathbf{x}_n = c(-3, 1, 0)$. Particular solution ($x_2 = 0$): $x_1 = 1$, $x_3 = 3$, so $\mathbf{x}_p = (1, 0, 3)$. Complete: $\mathbf{x} = (1, 0, 3) + c(-3, 1, 0)$. Check: $U\mathbf{x}_p = (1 + 0 + 3,\ 0 + 0 + 6) = (4, 6)$.

> **Solution 5.7**
>
> (a) The coefficient of $\mathbf{x}_p$ must be exactly 1: $A(2\mathbf{x}_p) = 2\mathbf{b}$, which differs from $\mathbf{b}$ whenever $\mathbf{b} \neq \mathbf{0}$. (For $\mathbf{b} = \mathbf{0}$ the statement is harmless, since $\mathbf{x}_p$ itself lies in the nullspace.)
>
> (b) If $\mathbf{x}_p$ is a particular solution and $\mathbf{x}_n \neq \mathbf{0}$ is in the nullspace, then $\mathbf{x}_p + \mathbf{x}_n$ is another particular solution.
>
> (c) The equations reduce to $2x_1 + x_2 = 4$. With the free variable $x_2 = 0$: $\mathbf{x}_p = (2, 0)$, of length 2. The point of the solution line closest to the origin is $\tfrac45(2, 1) = (1.6, 0.8)$: it solves the system ($3.2 + 0.8 = 4$) and has length $4/\sqrt5 \approx 1.789 < 2$.
>
> (d) The zero vector is always in the nullspace; for an invertible $A$ it is the only one, $N(A) = \{\mathbf{0}\}$.

> **Solution 5.8**
>
> (a) $r < m$: a zero row in $R$ makes some right-hand sides impossible. Example $\begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix}$ with $\mathbf{b} = (1, 0)$.
>
> (b) $r = m < n$: no zero rows, and at least one free variable. Example $\begin{bmatrix} 1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}$.
>
> (c) $r = n < m$: no free variables, but zero rows. Example $\begin{bmatrix} 1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}$: one solution for $(2, 3, 4)$, none for $(1, 0, 0)$.
>
> (d) $r = m = n$: square and invertible. Example $\begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$.
>
> (e) Always: $r = m = 3$ makes every $\mathbf{b}$ reachable, and $n - r = 2$ free variables give infinitely many solutions.

> **Solution 5.9**
>
> Let $\mathbf{y}$ be any vector in $\mathbf{R}^n$ and put $\mathbf{b} = A\mathbf{y}$. Then $\mathbf{y}$ belongs to the complete solution of $A\mathbf{x} = \mathbf{b}$, hence to the complete solution of $C\mathbf{x} = \mathbf{b}$, so $C\mathbf{y} = \mathbf{b} = A\mathbf{y}$. With $\mathbf{y} = \mathbf{e}_j$ this says that column $j$ of $C$ equals column $j$ of $A$, for every $j$. So $A = C$. ∎
>
> The nullspace alone is not enough: $A = I$ and $C = 2I$ both have nullspace $\{\mathbf{0}\}$. The complete solutions of $I\mathbf{x} = \mathbf{b}$ and $2I\mathbf{x} = \mathbf{b}$ are $\mathbf{b}$ and $\tfrac12\mathbf{b}$, which differ.

> **Solution 5.10**
>
> (a) If $D\mathbf{x} = \mathbf{0}$, then $CD\mathbf{x} = C\mathbf{0} = \mathbf{0}$. If $CD\mathbf{x} = \mathbf{0}$, multiply by $C^{-1}$: $D\mathbf{x} = C^{-1}\mathbf{0} = \mathbf{0}$. So the nullspaces are equal. ∎
>
> (b) $C$ is lower triangular with 1s on the diagonal, so it is invertible, and $N(B) = N(D)$. $D$ is already in reduced echelon form with pivots in columns 1 and 3. The free variables $x_2, x_4$ give $\mathbf{s}_1 = (-2, 1, 0, 0)$ and $\mathbf{s}_2 = (1, 0, -3, 1)$. (Multiplying out, $B = \begin{bmatrix} 1 & 2 & 0 & -1\\ 2 & 4 & 1 & 1\\ 1 & 2 & 1 & 2\end{bmatrix}$; check $B\mathbf{s}_2 = (1 - 1,\ 2 - 3 + 1,\ 1 - 3 + 2) = (0, 0, 0)$.)
>
> (c) The first column of $B$ is $C$ times the first column of $D$, which is $C(1, 0, 0) = (1, 2, 1)$. So $\mathbf{x}_p = (1, 0, 0, 0)$ solves $B\mathbf{x} = (1, 2, 1)$, and its free components are zero. The complete solution is $(1, 0, 0, 0) + c_1(-2, 1, 0, 0) + c_2(1, 0, -3, 1)$.
>
> (d) Every column of $D$ has third component 0, so every vector in $C(D)$ does. But $(1, 2, 1)$ is in $C(B)$. Multiplying by an invertible matrix on the left keeps the nullspace and changes the column space, just as elimination does.

> **Solution 5.11**
>
> (a) $\mathbf{x}$ has three components and $\mathbf{b}$ has three, so $A$ is 3 by 3. There are two special solutions, so $n - r = 2$ and $r = 1$.
>
> (b) $A(1, 0, 0) = (2, -2, 4)$ says column 1 is $(2, -2, 4)$. $A(2, 1, 0) = \mathbf{0}$ says 2 (column 1) + (column 2) $= \mathbf{0}$, so column 2 is $(-4, 4, -8)$. $A(0, -3, 1) = \mathbf{0}$ says column 3 = 3 (column 2) $= (-12, 12, -24)$. So $A = \begin{bmatrix} 2 & -4 & -12\\ -2 & 4 & 12\\ 4 & -8 & -24\end{bmatrix}$.
>
> (c) Every column is a multiple of $(1, -1, 2)$, so $C(A)$ is the line of multiples of $(1, -1, 2)$, and $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $b_2 = -b_1$ and $b_3 = 2b_1$. The given right side $(2, -2, 4)$ passes both tests.

> **Solution 5.12**
>
> (a) Subtract $-\tfrac12$ row 1 from row 2: the second pivot is $2 - \tfrac12 = \tfrac32$. Then the multiplier is $-\tfrac23$ and the third pivot is $2 - \tfrac23 = \tfrac43$; continuing, $2 - \tfrac34 = \tfrac54$ and $2 - \tfrac45 = \tfrac65$. Five nonzero pivots $2, \tfrac32, \tfrac43, \tfrac54, \tfrac65$, so $r = m = n = 5$ and $K$ is invertible.
>
> (b) $x_i = i(6 - i)/2$ gives $\mathbf{x} = (\tfrac52, 4, \tfrac92, 4, \tfrac52)$. Set $x_0 = x_6 = 0$, which the formula also gives. Row $i$ of $K\mathbf{x}$ is $-x_{i-1} + 2x_i - x_{i+1}$. Since $x_i = 3i - \tfrac12 i^2$, the linear part $3i$ contributes $3(-(i - 1) + 2i - (i + 1)) = 0$, and the quadratic part contributes $-\tfrac12(-(i - 1)^2 + 2i^2 - (i + 1)^2) = -\tfrac12(-2) = 1$. So every row gives 1. For instance, row 1: $5 - 4 = 1$, and row 3: $-4 + 9 - 4 = 1$.
>
> (c) Exactly one solution, since $K$ is invertible (the case $r = m = n$). The points lie on the parabola $y = 3t - \tfrac12t^2$, because second differences are the discrete version of second derivatives: $K\mathbf{x} = \mathbf{1}$ is the discrete form of $-y'' = 1$, and the solution of $-y'' = 1$ with $y(0) = y(6) = 0$ is exactly that parabola.

> **Solution 5.13**
>
> (a) Carbon: $x_1 = 6x_3$. Hydrogen: $2x_2 = 12x_3$. Oxygen: $2x_1 + x_2 = 6x_3 + 2x_4$. So $A = \begin{bmatrix} 1 & 0 & -6 & 0\\ 0 & 2 & -12 & 0\\ 2 & 1 & -6 & -2\end{bmatrix}$. Elimination: row 3 minus 2 (row 1) gives $(0, 1, 6, -2)$; minus $\tfrac12$ (row 2) gives $(0, 0, 12, -2)$. Pivots $1, 2, 12$; $x_4$ is free. With $x_4 = 1$: $x_3 = \tfrac16$, $x_2 = 6x_3 = 1$, $x_1 = 6x_3 = 1$. The nullspace is the line through $(1, 1, \tfrac16, 1)$; times 6, $6\,\mathrm{CO_2} + 6\,\mathrm{H_2O} \to \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2}$.
>
> (b) Hydrogen: $2x_1 = 2x_3 + 2x_4$. Oxygen: $2x_2 = x_3 + 2x_4$. The matrix $\begin{bmatrix} 2 & 0 & -2 & -2\\ 0 & 2 & -1 & -2\end{bmatrix}$ has rank 2 and free variables $x_3, x_4$. Special solutions: $(1, \tfrac12, 1, 0)$, that is $2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}$; and $(1, 1, 0, 1)$, that is $\mathrm{H_2} + \mathrm{O_2} \to \mathrm{H_2O_2}$. As in Worked example 5.6 these are two independent reactions, and every balance is a combination of them.
>
> (c) The element matrix has one row per element and one column per species. More columns than rows means $n > m$, and Theorem 5.2 gives a nonzero vector in the nullspace. (Whether its entries can all be chosen positive is a chemical question that linear algebra alone does not settle.)

> **Solution 5.14**
>
> Rows for nodes 1 to 4, columns for the edges in the given order, $-1$ where an edge leaves and $+1$ where it enters:
>
> $B = \begin{bmatrix} -1 & 0 & -1 & 0 & 0\\ 1 & -1 & 0 & 0 & -1\\ 0 & 1 & 1 & -1 & 0\\ 0 & 0 & 0 & 1 & 1\end{bmatrix}.$
>
> Add row 1 to row 2: $(0, -1, -1, 0, -1)$. Add the new row 2 to row 3: $(0, 0, 0, -1, -1)$. Add that to row 4: zero. Pivots in columns 1, 2, 4; rank 3; free variables $y_3, y_5$. Reducing fully gives $R = \begin{bmatrix} 1 & 0 & 1 & 0 & 0\\ 0 & 1 & 1 & 0 & 1\\ 0 & 0 & 0 & 1 & 1\\ 0 & 0 & 0 & 0 & 0\end{bmatrix}$, so $\mathbf{s}_1 = (-1, -1, 1, 0, 0)$ and $\mathbf{s}_2 = (0, -1, 0, -1, 1)$.
>
> $\mathbf{s}_1$ is the loop $1 \to 3$ (along edge 3), $3 \to 2$ (against edge 2), $2 \to 1$ (against edge 1). $\mathbf{s}_2$ is the loop $2 \to 4$ (along edge 5), $4 \to 3$ (against edge 4), $3 \to 2$ (against edge 2). There are $5 - 3 = 2$ independent loops. The outer loop $1 \to 3 \to 4 \to 2 \to 1$ is not a third one: it is $\mathbf{s}_1 - \mathbf{s}_2 = (-1, 0, 1, 1, -1)$, which flows along edge 3 ($1 \to 3$), along edge 4 ($3 \to 4$), against edge 5 ($4 \to 2$) and against edge 1 ($2 \to 1$).

> **Solution 5.15**
>
> (a) Write $\mathbf{b}_k$ for column $k$ of $B$. Column $j$ of $AB$ is $A\mathbf{b}_j$. If $\mathbf{b}_j = \sum_{k<j} c_k\mathbf{b}_k$, then $A\mathbf{b}_j = \sum_{k<j} c_kA\mathbf{b}_k$, the same combination of the earlier columns of $AB$.
>
> (b) By Theorem 5.3, the pivot columns of a matrix are exactly the columns that are not combinations of earlier columns. By (a), a column that is not a pivot column of $B$ is not a pivot column of $AB$. So the pivot columns of $AB$ are among the pivot columns of $B$, and $\mathrm{rank}(AB) \le \mathrm{rank}(B)$. ∎
>
> (c) $A_1 = I$ gives $A_1B = B$, of rank 1. $A_2 = \begin{bmatrix} 1 & -1\\ 1 & -1\end{bmatrix}$ gives $A_2B = \begin{bmatrix} 0 & 0\\ 0 & 0\end{bmatrix}$, of rank 0.
>
> (d) $A = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix}$ have rank 1 and $AB = 0$.

> **Solution 5.16**
>
> (a) $I$ is $r$ by $r$; $F$ is $r$ by $n - r$; the zero blocks are $m - r$ by $r$ and $m - r$ by $n - r$.
>
> (b) If $r = m$ there are no zero rows and $R = \begin{bmatrix} I & F\end{bmatrix}$. Take $B = \begin{bmatrix} I\\ 0\end{bmatrix}$ ($n$ by $m$): $RB = I\cdot I + F\cdot 0 = I$.
>
> (c) If $r = n$ there is no $F$ and $R = \begin{bmatrix} I\\ 0\end{bmatrix}$. Take $C = \begin{bmatrix} I & 0\end{bmatrix}$ ($n$ by $m$): $CR = I\cdot I + 0\cdot 0 = I$.
>
> (d) $R^{\mathsf T} = \begin{bmatrix} I & 0\\ F^{\mathsf T} & 0\end{bmatrix}$ is $n$ by $m$. Each row of $F^{\mathsf T}$ is a combination of the rows of $\begin{bmatrix} I & 0\end{bmatrix}$ above it (the row $(f_1, \ldots, f_r, 0, \ldots, 0)$ is $\sum f_i$ times row $i$), so subtracting those combinations clears the block: $\mathrm{rref}(R^{\mathsf T}) = \begin{bmatrix} I & 0\\ 0 & 0\end{bmatrix}$, with $I$ of size $r$ by $r$. The rank of $R^{\mathsf T}$ is $r$, a first glimpse of the "great fact" proved in Chapter 6.

> **Solution 5.17**
>
> (a) Row operations give $E_1A = R$ with $E_1$ invertible. Let $P$ be the permutation matrix that moves the pivot columns to the front, so $RP = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}$; multiplying by $P$ on the right is a sequence of column exchanges. Now multiply on the right by $G_2 = \begin{bmatrix} I & -F\\ 0 & I\end{bmatrix}$, which subtracts combinations of the first $r$ columns from the others:
>
> $\begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}\begin{bmatrix} I & -F\\ 0 & I\end{bmatrix} = \begin{bmatrix} I & -F + F\\ 0 & 0\end{bmatrix} = \begin{bmatrix} I & 0\\ 0 & 0\end{bmatrix} .$
>
> $G_2$ is invertible (its inverse has $+F$ in place of $-F$), so $G = PG_2$ is invertible and $E_1AG = \begin{bmatrix} I & 0\\ 0 & 0\end{bmatrix}$. ∎
>
> (b) Start from $R = \begin{bmatrix} 1 & 2 & 0 & 2\\ 0 & 0 & 1 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}$. Subtract 2 (column 1) from column 2: column 2 becomes zero. Subtract 2 (column 1) from column 4: $(0, 1, 0)$. Subtract column 3 from column 4: zero. Exchange columns 2 and 3. The result is $\begin{bmatrix} 1 & 0 & 0 & 0\\ 0 & 1 & 0 & 0\\ 0 & 0 & 0 & 0\end{bmatrix}$. With row and column operations together, only the rank survives.

## 5.10 Summary

Elimination works for every rectangular matrix if we simply move on when a column has no pivot. It produces an echelon form $U$ and then the reduced form $R$, with the identity in the pivot rows and columns, the free part $F$ beside it, and zero rows below. The number of pivots is the rank $r$. The pivot columns are the columns of $A$ that are not combinations of earlier columns; they and the rank do not depend on how elimination is carried out, and $A = CR$ rebuilds $A$ from its pivot columns. Row operations never change the nullspace, but they do change the column space.

The $n - r$ free variables can be chosen freely. Setting one of them to 1 and the rest to 0 gives the special solutions, and every solution of $A\mathbf{x} = \mathbf{0}$ is a combination of them; if $n > m$ there is always a nonzero solution. For $A\mathbf{x} = \mathbf{b}$, elimination on $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$ reveals the solvability conditions next to the zero rows: every combination of rows that gives the zero row must give zero on $\mathbf{b}$. When they hold, the complete solution is the particular solution (free variables zero) plus the nullspace. The rank alone decides how many solutions there are.

- Echelon form: zero rows at the bottom, each pivot to the right of the one above, zeros below the pivots; rank $r$ = number of pivots, $r \le m$ and $r \le n$.
- $R = \mathrm{rref}(A)$: pivots 1, zeros above and below; with pivot columns first, $R = \begin{bmatrix} I & F\\ 0 & 0\end{bmatrix}$ and the nullspace matrix is $N = \begin{bmatrix} -F\\ I\end{bmatrix}$.
- $N(A) = N(U) = N(R)$ is spanned by the $n - r$ special solutions; $C(A)$ is spanned by the pivot columns of $A$, not of $R$.
- $A = CR_0$: pivot columns of $A$ times the nonzero rows of $R$.
- $A\mathbf{x} = \mathbf{b}$ is solvable exactly when the last $m - r$ entries of $\mathbf{d}$ vanish, exactly when $\mathbf{b}$ is in $C(A)$.
- Complete solution: $\mathbf{x} = \mathbf{x}_p + c_1\mathbf{s}_1 + \cdots + c_{n-r}\mathbf{s}_{n-r}$, with coefficient 1 on $\mathbf{x}_p$.
- Four cases: $r = m = n$ one solution; $r = n < m$ zero or one; $r = m < n$ infinitely many; $r < m, r < n$ zero or infinitely many.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 7 (video transcript): turning the definition of the nullspace into an algorithm; elimination continued past a column without a pivot; echelon (staircase) form; the rank as the number of pivots; pivot and free columns and variables; the special solutions and the nullspace as all their combinations; the count $n - r$; zero rows from dependent rows; the reduced form $R$ with its blocks $I$ and $F$; the nullspace matrix with $-F$ and $I$; the transposed example and the remark that $A$ and $A^{\mathsf T}$ have the same number of pivots.
- 18.06 Lecture 8 (video transcript): the augmented matrix and the solvability condition for the course example; the statement about combinations of rows and its equivalence with $\mathbf{b}$ in $C(A)$; the particular solution with free variables zero; $\mathbf{x} = \mathbf{x}_p + \mathbf{x}_n$ and why; no constant multiplying $\mathbf{x}_p$; the shifted plane in $\mathbf{R}^4$; $r \le m$, $r \le n$; full column rank, full row rank, the invertible case and the summary that the rank decides the number of solutions.
- 18.06 Lecture 9 (beginning): more unknowns than equations forces a nonzero solution of $A\mathbf{x} = \mathbf{0}$ (Theorem 5.2).
- 18.06 Lecture 13 (review): a 5 by 3 echelon matrix of rank 3 has nullspace $\{\mathbf{0}\}$; recovering a matrix from its complete solution; $N(CD) = N(D)$ for invertible $C$ and the matrix given as a product. Adapted in Worked example 5.5(b) and Exercises 10 and 11.
- 18.06 Exam 1 (Quiz 1, March 2010) and solutions: problem 1 (from a complete solution back to $R$, $\mathbf{d}$, $A$ and $\mathbf{b}$), problem 2 (special solutions of a matrix with a zero first column, its column space, and the reduced form of a 2 by 2 block matrix built from it), problem 3 (a 3 by 5 matrix of rank 3). Adapted in Worked examples 5.2, 5.4, 5.5(a) and Exercises 2 and 8.
- 18.06 Problem Set 3 solutions: Section 3.2 problem 37 (Kirchhoff's current law on a four-node network, adapted in Worked example 5.7 and Exercise 14); Section 3.3 problems 17 (rank of a product, Exercise 15), 25 (the "neat fact" $A$ = pivot columns times rows of $R$, Theorem 5.4), 27 (blocks of $R$ and one-sided inverses, Exercise 16) and 28 (row-and-column reduced form, Exercise 17); Section 3.4 problems 13 (false statements about the complete solution, the warning in Section 5.6 and Exercise 7), 25 (rank cases, Exercise 8), 28 (Gauss–Jordan on $\begin{bmatrix} U & \mathbf{c}\end{bmatrix}$, Exercise 6), 35 (second-difference matrix, Exercise 12) and 36 (same complete solutions force $A = C$, Exercise 9).
- Outline note: the outline also lists Problem Set 4 for this chapter, but its solutions cover Sections 3.5 and 3.6 (independence, basis, dimension, the four subspaces) and are used in Chapter 6.
- ZoomNotes for Linear Algebra (Gilbert Strang), Sections 3.3 (reduced row echelon form and $A = CR$), 3.4 (special solutions, nullspace matrix and complete solution; no solution when a zero row meets a nonzero right side) and 3.5 (the counting theorem: at least $n - m$ independent solutions of $A\mathbf{x} = \mathbf{0}$).
- Author-created material, not from the course: the running 3 by 4 example and its numbers, the chemical balancing examples (propane, carbon, photosynthesis, water and hydrogen peroxide), the mixing-desk picture, all other numerical examples and exercises except those marked as adapted, the proofs of Theorems 5.1, 5.3, 5.4, 5.5 and 5.7, the elimination stepper and the complete-solution explorer, and the box on floating-point rank.
