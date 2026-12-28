## 8.1 A ninety-degree chapter

Here is a problem that every experimental science meets. A satellite moves along an orbit described by a handful of numbers, say six. Tracking stations measure its position again and again, a thousand times. In the simplest models each measurement is one linear equation in the six unknown numbers. So we have a system $A\mathbf{x} = \mathbf{b}$ with a thousand equations and six unknowns, and because every measurement carries a little noise, *there is no exact solution*. No choice of six numbers satisfies a thousand slightly inconsistent equations.

Lecture 14 of 18.06 opens the subject with exactly this picture, and with a smaller one: measuring somebody's pulse rate. There is one unknown, the rate. One measurement would settle it, but a careful doctor measures several times, and the readings disagree. Suppose they are 72, 75 and 69 beats per minute. Then the "system" is

$$
x = 72, \qquad x = 75, \qquad x = 69,
$$

or $A\mathbf{x} = \mathbf{b}$ with the 3 by 1 matrix $A = (1, 1, 1)$ written as a column and $\mathbf{b} = (72, 75, 69)$. No $x$ solves it. Yet the readings obviously contain information about $x$, and anyone would answer "about 72". This chapter explains why that answer is the right one, and how to find the right answer when there are six unknowns and a thousand equations.

One tempting approach is to throw away equations until the system becomes square and solvable. Strang dismisses it at once: there is no reason to declare some measurements perfect and the rest useless. We want to use *all* of the data, and to separate the noise from the information.

The key is a change of viewpoint that Chapters 4 to 6 prepared. The vectors $A\mathbf{x}$ form the column space $C(A)$. Our $\mathbf{b}$ lies outside it, so instead of solving $A\mathbf{x} = \mathbf{b}$ we look for the point $\mathbf{p}$ of the column space that is *closest* to $\mathbf{b}$, and solve $A\hat{\mathbf{x}} = \mathbf{p}$ instead. (The hat on $\hat{\mathbf{x}}$ is the course's reminder that this is not a true solution, which does not exist, but the best possible one.) Geometry says what "closest" means: the error $\mathbf{e} = \mathbf{b} - \mathbf{p}$ must be perpendicular to the column space, like the shortest path from a point down to a floor, which meets the floor at a right angle.

So everything rests on right angles. Strang calls this "a ninety-degree chapter" (18.06, Lecture 14). Sections 8.2 to 8.4 make right angles precise for vectors and then for whole subspaces, and they find that the four fundamental subspaces of Chapter 6 meet at right angles. Section 8.5 meets the matrix $A^{\mathsf T}A$, Sections 8.6 and 8.7 compute projections, and Sections 8.8 and 8.9 use them to fit lines and other models to data.

## 8.2 Orthogonal vectors

### The test

Chapter 1 defined the dot product and, from Pythagoras' theorem, the test for perpendicular vectors. Two vectors $\mathbf{x}$ and $\mathbf{y}$ in $\mathbf{R}^n$ are **orthogonal** (another word for perpendicular) when

$$
\mathbf{x}^{\mathsf T}\mathbf{y} = x_1y_1 + x_2y_2 + \cdots + x_ny_n = 0 .
$$

From now on we write the dot product as $\mathbf{x}^{\mathsf T}\mathbf{y}$: a row ($\mathbf{x}^{\mathsf T}$, which is 1 by $n$) times a column ($\mathbf{y}$, which is $n$ by 1). Matrix multiplication of these two shapes produces a 1 by 1 matrix, a single number, and it is exactly $\mathbf{x}\cdot\mathbf{y}$. The point of the notation is that it scales up: $A^{\mathsf T}\mathbf{y}$ is a whole column of dot products, one with each column of $A$, and that is how orthogonality will enter matrix equations. The same notation gives lengths, $\lVert\mathbf{x}\rVert^2 = \mathbf{x}^{\mathsf T}\mathbf{x} = x_1^2 + \cdots + x_n^2$, a number that is positive unless $\mathbf{x} = \mathbf{0}$.

Why should such a simple formula detect a right angle in a space of any dimension? Lecture 14 answers by running Pythagoras' theorem backwards.

> **Theorem 8.1 (Pythagoras in R^n)**
>
> For vectors $\mathbf{x}$ and $\mathbf{y}$ in $\mathbf{R}^n$, the following three statements are equivalent: (1) $\mathbf{x}^{\mathsf T}\mathbf{y} = 0$; (2) $\lVert\mathbf{x} + \mathbf{y}\rVert^2 = \lVert\mathbf{x}\rVert^2 + \lVert\mathbf{y}\rVert^2$; (3) $\lVert\mathbf{x} - \mathbf{y}\rVert^2 = \lVert\mathbf{x}\rVert^2 + \lVert\mathbf{y}\rVert^2$.

**Proof.** Expand the squared length of the sum with the rules of matrix multiplication (transpose of a sum is the sum of the transposes, and the product distributes over sums):

$$
\lVert\mathbf{x} + \mathbf{y}\rVert^2 = (\mathbf{x} + \mathbf{y})^{\mathsf T}(\mathbf{x} + \mathbf{y}) = \mathbf{x}^{\mathsf T}\mathbf{x} + \mathbf{x}^{\mathsf T}\mathbf{y} + \mathbf{y}^{\mathsf T}\mathbf{x} + \mathbf{y}^{\mathsf T}\mathbf{y} .
$$

For real vectors $\mathbf{y}^{\mathsf T}\mathbf{x} = y_1x_1 + \cdots + y_nx_n = \mathbf{x}^{\mathsf T}\mathbf{y}$, so the right side is $\lVert\mathbf{x}\rVert^2 + 2\,\mathbf{x}^{\mathsf T}\mathbf{y} + \lVert\mathbf{y}\rVert^2$. It equals $\lVert\mathbf{x}\rVert^2 + \lVert\mathbf{y}\rVert^2$ exactly when $2\,\mathbf{x}^{\mathsf T}\mathbf{y} = 0$. The same expansion with $-\mathbf{y}$ in place of $\mathbf{y}$ gives $\lVert\mathbf{x} - \mathbf{y}\rVert^2 = \lVert\mathbf{x}\rVert^2 - 2\,\mathbf{x}^{\mathsf T}\mathbf{y} + \lVert\mathbf{y}\rVert^2$, which settles (3). ∎

The cross term $2\,\mathbf{x}^{\mathsf T}\mathbf{y}$ is the whole story: it is what separates a right triangle from any other triangle. For other angles statement (2) is false, and the error in it is precisely $2\,\mathbf{x}^{\mathsf T}\mathbf{y}$.

A numerical check in four dimensions: $\mathbf{x} = (2, -1, 3, 1)$ and $\mathbf{y} = (1, 4, 1, -1)$ have $\mathbf{x}^{\mathsf T}\mathbf{y} = 2 - 4 + 3 - 1 = 0$. Their squared lengths are $4 + 1 + 9 + 1 = 15$ and $1 + 16 + 1 + 1 = 19$, and their sum $\mathbf{x} + \mathbf{y} = (3, 3, 4, 0)$ has squared length $9 + 9 + 16 + 0 = 34 = 15 + 19$. Lecture 14 makes the same check with a pair of vectors in $\mathbf{R}^3$; nobody can draw the right angle in $\mathbf{R}^4$, but the lengths behave exactly as Pythagoras demands.

Two remarks finish the definition. First, the zero vector is orthogonal to every vector, including itself, since $\mathbf{0}^{\mathsf T}\mathbf{y} = 0$; it is the only vector orthogonal to itself, because $\mathbf{x}^{\mathsf T}\mathbf{x} = \lVert\mathbf{x}\rVert^2$ is zero only for $\mathbf{x} = \mathbf{0}$. As Strang puts it, in mathematics you follow the rules, and the rules say the zero vector is orthogonal to everybody. Second, orthogonality is stronger than independence: Chapter 9 shows that nonzero vectors which are orthogonal to each other are automatically independent, and that they are the best possible basis vectors.

## 8.3 Orthogonal subspaces

### From vectors to subspaces

Lecture 14 starts from a figure the course has been drawing for weeks: the four fundamental subspaces of an $m$ by $n$ matrix, with their dimensions $r$ and $n - r$ inside $\mathbf{R}^n$, and $r$ and $m - r$ inside $\mathbf{R}^m$. Chapter 6 found those dimensions. The new claim is that the figure also shows **angles**: the row space and the nullspace meet at ninety degrees, and so do the column space and the left nullspace. To make sense of that we need to say when two subspaces are perpendicular.

**Definition.** Two subspaces $\mathbf{S}$ and $\mathbf{T}$ of $\mathbf{R}^n$ are **orthogonal**, written $\mathbf{S} \perp \mathbf{T}$, if every vector in $\mathbf{S}$ is orthogonal to every vector in $\mathbf{T}$: $\mathbf{s}^{\mathsf T}\mathbf{t} = 0$ for all $\mathbf{s}$ in $\mathbf{S}$ and all $\mathbf{t}$ in $\mathbf{T}$.

Look around the room you are sitting in, with the origin at a corner of the floor. The floor is a plane through the origin, a two-dimensional subspace of $\mathbf{R}^3$. So is the wall. Are they orthogonal subspaces? Everyday language calls them perpendicular, but the answer is **no**. The line where the wall meets the floor lies in both planes, and a nonzero vector along that crack is not orthogonal to itself. Other pairs fail too: with the floor $z = 0$ and the wall $x = 0$, the wall vector $(0, 1, 1)$ and the floor vector $(0, 1, 0)$ have dot product $1$. Lecture 14 asks the class this very question about the blackboard and the floor, and gets yeses and noes; ZoomNotes puts it in one line: two walls of a room are not orthogonal, because their meeting line is in both.

The corner of the room does contain an orthogonal pair: the floor and the vertical edge where two walls meet. Every vector along that edge, $(0, 0, c)$, is orthogonal to every floor vector $(a, b, 0)$, since the dot product is $0 + 0 + 0$.

The analogy shows where everyday geometry breaks: "perpendicular planes" in a room are *not* orthogonal subspaces. In fact two planes in $\mathbf{R}^3$ can never be orthogonal subspaces, as Section 8.4 will show by counting dimensions.

The argument with the crack works in general:

**Orthogonal subspaces meet only at the origin.** If $\mathbf{v}$ is in both $\mathbf{S}$ and $\mathbf{T}$ and $\mathbf{S} \perp \mathbf{T}$, then $\mathbf{v}$ is orthogonal to itself: $\mathbf{v}^{\mathsf T}\mathbf{v} = 0$, so $\mathbf{v} = \mathbf{0}$.

Meeting only at the origin is necessary but not enough: two lines in the plane at a 60-degree angle meet only at $\mathbf{0}$ and are not orthogonal. In $\mathbf{R}^2$ the possible subspaces are the zero subspace, the lines through the origin, and the whole plane. The zero subspace is orthogonal to everything; a line is never orthogonal to the whole plane (it is inside it); and two lines are orthogonal exactly when they cross at ninety degrees.

**It is enough to test basis vectors.** If $\mathbf{s}_1, \ldots, \mathbf{s}_k$ span $\mathbf{S}$ and $\mathbf{t}_1, \ldots, \mathbf{t}_l$ span $\mathbf{T}$, and every $\mathbf{s}_i^{\mathsf T}\mathbf{t}_j = 0$, then $\mathbf{S} \perp \mathbf{T}$. Indeed, a general $\mathbf{s} = c_1\mathbf{s}_1 + \cdots + c_k\mathbf{s}_k$ and $\mathbf{t} = d_1\mathbf{t}_1 + \cdots + d_l\mathbf{t}_l$ have $\mathbf{s}^{\mathsf T}\mathbf{t} = \sum_{i, j} c_id_j\,\mathbf{s}_i^{\mathsf T}\mathbf{t}_j = 0$, because the dot product distributes over combinations. (The Problem Set 5 solutions use this remark when they check orthogonality of subspaces given by bases.)

### The fundamental subspaces are orthogonal

> **Theorem 8.2 (orthogonality of the four subspaces)**
>
> For every $m$ by $n$ matrix $A$: the nullspace $N(A)$ is orthogonal to the row space $C(A^{\mathsf T})$, inside $\mathbf{R}^n$; and the left nullspace $N(A^{\mathsf T})$ is orthogonal to the column space $C(A)$, inside $\mathbf{R}^m$.

**Proof** (as in Lecture 14). Let $\mathbf{x}$ be in the nullspace. Write $A\mathbf{x} = \mathbf{0}$ out by rows:

$$
A\mathbf{x} = \begin{bmatrix} \text{row } 1 \text{ of } A\\ \vdots\\ \text{row } m \text{ of } A\end{bmatrix}\mathbf{x} = \begin{bmatrix} (\text{row } 1)\cdot\mathbf{x}\\ \vdots\\ (\text{row } m)\cdot\mathbf{x}\end{bmatrix} = \begin{bmatrix} 0\\ \vdots\\ 0\end{bmatrix} .
$$

Each component is a dot product of a row with $\mathbf{x}$, so the equation $A\mathbf{x} = \mathbf{0}$ says, line by line, that $\mathbf{x}$ is orthogonal to every row. The row space contains more than the rows, namely all their combinations, but by the basis remark above that is enough: $(c_1\,\text{row}_1 + \cdots + c_m\,\text{row}_m)\cdot\mathbf{x} = c_1\cdot 0 + \cdots + c_m\cdot 0 = 0$. So $\mathbf{x}$ is orthogonal to the whole row space.

The second statement is the first one applied to the matrix $A^{\mathsf T}$, whose nullspace is $N(A^{\mathsf T})$ and whose row space is $C(A)$. ∎

There is also a one-line proof that is worth knowing because the same move appears again and again. A vector of the row space has the form $A^{\mathsf T}\mathbf{y}$. If $A\mathbf{x} = \mathbf{0}$, then

$$
(A^{\mathsf T}\mathbf{y})^{\mathsf T}\mathbf{x} = \mathbf{y}^{\mathsf T}A\mathbf{x} = \mathbf{y}^{\mathsf T}\mathbf{0} = 0 ,
$$

using the rule $(A^{\mathsf T}\mathbf{y})^{\mathsf T} = \mathbf{y}^{\mathsf T}A$ from Chapter 3. Moving a matrix from one side of a dot product to the other, at the price of a transpose, is the basic trick of this chapter.

> **Worked example 8.1: four subspaces at right angles**
>
> Take $A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 3\\ 3 & 6 & 4\end{bmatrix}$. Row 3 is row 1 plus row 2, so we expect rank 2.
>
> Elimination: subtract 2 times row 1 from row 2, giving $(0, 0, 1)$; subtract 3 times row 1 from row 3, giving $(0, 0, 1)$; subtract the new row 2 from the new row 3, giving zeros. Then subtract the new row 2 from row 1. So $R = \begin{bmatrix} 1 & 2 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0\end{bmatrix}$ with pivots in columns 1 and 3, and $r = 2$.
>
> Row space (dimension $r = 2$): spanned by $(1, 2, 0)$ and $(0, 0, 1)$, the nonzero rows of $R$, or equally by rows 1 and 2 of $A$.
>
> Nullspace (dimension $n - r = 1$): $x_2$ is free; $R\mathbf{x} = \mathbf{0}$ says $x_1 + 2x_2 = 0$ and $x_3 = 0$, so the special solution is $(-2, 1, 0)$.
>
> Check $N(A) \perp C(A^{\mathsf T})$ on every row of $A$: $(1, 2, 1)\cdot(-2, 1, 0) = -2 + 2 + 0 = 0$, $(2, 4, 3)\cdot(-2, 1, 0) = -4 + 4 + 0 = 0$, $(3, 6, 4)\cdot(-2, 1, 0) = -6 + 6 + 0 = 0$.
>
> Column space (dimension $r = 2$): the pivot columns $(1, 2, 3)$ and $(1, 3, 4)$ of $A$.
>
> Left nullspace (dimension $m - r = 1$): the combination row 1 + row 2 − row 3 of $A$ is zero, so $\mathbf{y} = (1, 1, -1)$ satisfies $\mathbf{y}^{\mathsf T}A = \mathbf{0}^{\mathsf T}$, that is $A^{\mathsf T}\mathbf{y} = \mathbf{0}$.
>
> Check $N(A^{\mathsf T}) \perp C(A)$: $(1, 2, 3)\cdot(1, 1, -1) = 1 + 2 - 3 = 0$ and $(1, 3, 4)\cdot(1, 1, -1) = 1 + 3 - 4 = 0$; the second column $(2, 4, 6)$ is twice the first and passes too.
>
> In $\mathbf{R}^3$ on the left, a plane (the row space) and the line perpendicular to it (the nullspace); in $\mathbf{R}^3$ on the right, another plane (the column space) and its perpendicular line (the left nullspace). The dimensions in each space add up to 3.

### A connection with Chapter 7

For the incidence matrix of a connected graph, Theorem 8.2 is something we already met in physical clothing. The nullspace holds the constant potentials and the row space holds the source vectors whose components add to zero; their dot product is $c(f_1 + \cdots + f_n) = 0$. The left nullspace holds the currents obeying Kirchhoff's current law, and the column space holds the lists of potential differences; Theorem 8.2 says that

$$
y_1e_1 + y_2e_2 + \cdots + y_me_m = 0
$$

for every current pattern $\mathbf{y}$ that balances at every node and every list $\mathbf{e} = A\mathbf{x}$ of potential differences. The **Loop currents** tab of the graph explorer in Chapter 7 displayed exactly this dot product, and it never moved from zero.

> **Beyond the course: Tellegen's theorem**
>
> In circuit theory the identity $\mathbf{y}^{\mathsf T}\mathbf{e} = 0$ is called Tellegen's theorem. Each term $y_ke_k$ is a current times a voltage, a power, so the theorem says the total power delivered to the edges is zero whenever the currents balance at every node and the voltages come from potentials, even if the currents and voltages come from two *different* circuits on the same graph. It needs no Ohm's law at all: it is pure orthogonality of $C(A)$ and $N(A^{\mathsf T})$.

## 8.4 Orthogonal complements

### Orthogonal is not the whole story

In $\mathbf{R}^3$ the $x$-axis and the $y$-axis are orthogonal lines. Could they be the row space and the nullspace of some 3 by 3 matrix? Lecture 14 asks exactly this, and the answer is no, for a reason that has nothing to do with angles: the dimensions are wrong. The row space has dimension $r$ and the nullspace has dimension $n - r$, and these add up to $n = 3$. Two lines give $1 + 1 = 2$.

Strang's example has a row space that really is a line: the rows $(1, 2, 5)$ and $(2, 4, 10)$ are parallel, so $r = 1$, and the nullspace has dimension $3 - 1 = 2$. It is the plane of all vectors perpendicular to $(1, 2, 5)$, which is the plane $x_1 + 2x_2 + 5x_3 = 0$. That is the "normal vector" of a plane from calculus, seen from the other side: the row space is the line of normal vectors, and the nullspace is the plane they are normal to. The second row added nothing.

The nullspace does not just contain *some* vectors perpendicular to the row space. It contains **all** of them. That is the extra information, and it needs a name.

**Definition.** The **orthogonal complement** of a subspace $\mathbf{V}$ of $\mathbf{R}^n$ is the set of all vectors that are orthogonal to every vector in $\mathbf{V}$. It is written $\mathbf{V}^{\perp}$ ("V perp"):

$$
\mathbf{V}^{\perp} = \{\mathbf{w} \text{ in } \mathbf{R}^n : \mathbf{w}^{\mathsf T}\mathbf{v} = 0 \text{ for every } \mathbf{v} \text{ in } \mathbf{V}\} .
$$

$\mathbf{V}^{\perp}$ is a subspace. If $\mathbf{w}_1$ and $\mathbf{w}_2$ are orthogonal to every $\mathbf{v}$ in $\mathbf{V}$, so is $c_1\mathbf{w}_1 + c_2\mathbf{w}_2$, because $(c_1\mathbf{w}_1 + c_2\mathbf{w}_2)^{\mathsf T}\mathbf{v} = c_1\mathbf{w}_1^{\mathsf T}\mathbf{v} + c_2\mathbf{w}_2^{\mathsf T}\mathbf{v} = 0$. In the corner of the room, the complement of the floor is the vertical edge, and the complement of the edge is the floor.

A practical way to compute a complement: put a basis $\mathbf{v}_1, \ldots, \mathbf{v}_k$ of $\mathbf{V}$ into the rows of a $k$ by $n$ matrix $B$. A vector $\mathbf{w}$ is orthogonal to all of $\mathbf{V}$ exactly when it is orthogonal to the basis vectors (the basis remark of Section 8.3), that is when $B\mathbf{w} = \mathbf{0}$. So $\mathbf{V}^{\perp} = N(B)$. The rows of $B$ are independent, so $B$ has rank $k$, and Chapter 6 gives $\dimN(B) = n - k$:

$$
\dim\mathbf{V} + \dim\mathbf{V}^{\perp} = n .
$$

That is why two planes in $\mathbf{R}^3$ cannot be orthogonal subspaces: the complement of a plane has dimension $3 - 2 = 1$, and an orthogonal partner of a plane must lie inside its complement.

### The fundamental theorem, part 2

> **Theorem 8.3 (orthogonal complements)**
>
> For every $m$ by $n$ matrix $A$: $N(A) = C(A^{\mathsf T})^{\perp}$ and $C(A^{\mathsf T}) = N(A)^{\perp}$ in $\mathbf{R}^n$; and $N(A^{\mathsf T}) = C(A)^{\perp}$ and $C(A) = N(A^{\mathsf T})^{\perp}$ in $\mathbf{R}^m$.

**Proof.** *The nullspace is the complement of the row space.* Theorem 8.2 puts $N(A)$ inside $C(A^{\mathsf T})^{\perp}$. Conversely, if $\mathbf{x}$ is orthogonal to the whole row space, it is orthogonal to each row, so every component of $A\mathbf{x}$ is zero and $\mathbf{x}$ is in $N(A)$.

*The row space is the complement of the nullspace.* Theorem 8.2 puts $C(A^{\mathsf T})$ inside $N(A)^{\perp}$. Now count: $\dimN(A) = n - r$ (Chapter 6), so $\dimN(A)^{\perp} = n - (n - r) = r$ by the dimension formula above. The row space also has dimension $r$. A subspace that sits inside another subspace of the same dimension is all of it (a basis of the smaller one is $r$ independent vectors in an $r$-dimensional space, so it is a basis of the larger one too, by Chapter 6). So $C(A^{\mathsf T}) = N(A)^{\perp}$.

The statements in $\mathbf{R}^m$ are the same statements for $A^{\mathsf T}$. ∎

Lecture 14 calls this the second part of the fundamental theorem of linear algebra. The first part, from Chapter 6, gives the four dimensions. The second part gives the angles: $\mathbf{R}^n$ is cut into two perpendicular pieces, the row space and the nullspace, and $\mathbf{R}^m$ into the column space and the left nullspace, with nothing left over in either. A third part, orthogonal bases for the four subspaces, is promised in the same lecture; Chapter 9 starts it, and the singular value decomposition of Chapter 16 completes it.

### Splitting every vector

"Nothing left over" can be made concrete.

> **Theorem 8.4 (row space plus nullspace)**
>
> Every $\mathbf{x}$ in $\mathbf{R}^n$ can be written in exactly one way as $\mathbf{x} = \mathbf{x}_r + \mathbf{x}_n$ with $\mathbf{x}_r$ in the row space and $\mathbf{x}_n$ in the nullspace. The two pieces are orthogonal, and $A\mathbf{x} = A\mathbf{x}_r$.

**Proof.** Choose a basis $\mathbf{r}_1, \ldots, \mathbf{r}_r$ of the row space and a basis $\mathbf{n}_1, \ldots, \mathbf{n}_{n-r}$ of the nullspace. Together these are $n$ vectors. They are independent: if $c_1\mathbf{r}_1 + \cdots + c_r\mathbf{r}_r + d_1\mathbf{n}_1 + \cdots + d_{n-r}\mathbf{n}_{n-r} = \mathbf{0}$, then the vector $\mathbf{v} = c_1\mathbf{r}_1 + \cdots + c_r\mathbf{r}_r$ equals $-(d_1\mathbf{n}_1 + \cdots + d_{n-r}\mathbf{n}_{n-r})$, so it lies in both subspaces. Orthogonal subspaces meet only at $\mathbf{0}$, so $\mathbf{v} = \mathbf{0}$, and then every $c_i$ and every $d_j$ is zero because each list is a basis. Now $n$ independent vectors in $\mathbf{R}^n$ form a basis (Chapter 6), so every $\mathbf{x}$ is a combination of them; the $\mathbf{r}$ part is $\mathbf{x}_r$ and the $\mathbf{n}$ part is $\mathbf{x}_n$.

For uniqueness, suppose $\mathbf{x}_r + \mathbf{x}_n = \mathbf{x}_r' + \mathbf{x}_n'$. Then $\mathbf{x}_r - \mathbf{x}_r' = \mathbf{x}_n' - \mathbf{x}_n$ is in both subspaces, hence zero. The pieces are orthogonal by Theorem 8.2, and $A\mathbf{x} = A\mathbf{x}_r + A\mathbf{x}_n = A\mathbf{x}_r + \mathbf{0}$. ∎

The nullspace part is invisible to $A$; only the row space part reaches the column space. And no information is lost on the way: if two row space vectors $\mathbf{x}_r$ and $\mathbf{x}_r'$ had the same image, their difference would be in the row space and in the nullspace, hence zero. So $A$ carries the row space onto the column space one to one, an $r$-dimensional space onto an $r$-dimensional space. Chapter 18 builds the pseudoinverse on this fact.

> **Worked example 8.2: splitting a vector**
>
> With the matrix of Worked example 8.1, split $\mathbf{x} = (1, 0, 0)$. The row space has basis $(1, 2, 1)$, $(0, 0, 1)$ and the nullspace has basis $(-2, 1, 0)$, so we need numbers with
>
> $c_1(1, 2, 1) + c_2(0, 0, 1) + d(-2, 1, 0) = (1, 0, 0)$.
>
> Componentwise: $c_1 - 2d = 1$, $2c_1 + d = 0$, $c_1 + c_2 = 0$. The second equation gives $d = -2c_1$; the first becomes $c_1 + 4c_1 = 1$, so $c_1 = \tfrac15$ and $d = -\tfrac25$; the third gives $c_2 = -\tfrac15$.
>
> So $\mathbf{x}_r = \tfrac15(1, 2, 1) - \tfrac15(0, 0, 1) = (\tfrac15, \tfrac25, 0)$ and $\mathbf{x}_n = -\tfrac25(-2, 1, 0) = (\tfrac45, -\tfrac25, 0)$.
>
> Checks. The pieces add up: $\tfrac15 + \tfrac45 = 1$, $\tfrac25 - \tfrac25 = 0$, $0 + 0 = 0$. They are orthogonal: $\tfrac15\cdot\tfrac45 + \tfrac25\cdot(-\tfrac25) + 0 = \tfrac{4}{25} - \tfrac{4}{25} = 0$. And $A$ ignores the nullspace part: $A\mathbf{x}_r = (\tfrac15 + \tfrac45 + 0,\ \tfrac25 + \tfrac85 + 0,\ \tfrac35 + \tfrac{12}{5} + 0) = (1, 2, 3)$, which is $A\mathbf{x}$, the first column of $A$. Section 8.6 will find $\mathbf{x}_n$ in one step, as the projection of $\mathbf{x}$ onto the nullspace line.

The figure below is the course's "big picture" with the angles drawn in, for a matrix like this one with $n = m = 3$ and $r = 2$: in each space a plane and the line perpendicular to it.

<!-- visual:f8-1 -->

### Which right-hand sides are possible

Theorem 8.3 also answers, in a new way, the oldest question of the course: for which $\mathbf{b}$ can $A\mathbf{x} = \mathbf{b}$ be solved? Exactly for $\mathbf{b}$ in $C(A)$, and $C(A)$ is the orthogonal complement of $N(A^{\mathsf T})$.

> **Theorem 8.5 (solvability, and Fredholm's alternative)**
>
> $A\mathbf{x} = \mathbf{b}$ has a solution if and only if $\mathbf{y}^{\mathsf T}\mathbf{b} = 0$ for every $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$. Equivalently, exactly one of the following is true: (1) $A\mathbf{x} = \mathbf{b}$ has a solution; (2) there is a $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ and $\mathbf{y}^{\mathsf T}\mathbf{b} = 1$.

**Proof.** The first sentence is $C(A) = N(A^{\mathsf T})^{\perp}$ (Theorem 8.3). For the second: (1) and (2) cannot both hold, because then $1 = \mathbf{y}^{\mathsf T}\mathbf{b} = \mathbf{y}^{\mathsf T}A\mathbf{x} = (A^{\mathsf T}\mathbf{y})^{\mathsf T}\mathbf{x} = 0$. If (1) fails, then by the first sentence some $\mathbf{y}_0$ in $N(A^{\mathsf T})$ has $\mathbf{y}_0^{\mathsf T}\mathbf{b} = c \neq 0$, and $\mathbf{y} = \mathbf{y}_0/c$ satisfies (2). ∎

The vector $\mathbf{y}$ in (2) is a certificate of impossibility. Multiply the $m$ equations by $y_1, \ldots, y_m$ and add them: the left sides add up to $\mathbf{y}^{\mathsf T}A\mathbf{x} = 0$ for every $\mathbf{x}$, while the right sides add up to 1. The equations have been combined into $0 = 1$. Problem Set 5 calls this Fredholm's alternative.

For the matrix of Worked example 8.1, the left nullspace is the line through $\mathbf{y} = (1, 1, -1)$. The right side $\mathbf{b} = (1, 1, 1)$ has $\mathbf{y}^{\mathsf T}\mathbf{b} = 1 + 1 - 1 = 1$, so $A\mathbf{x} = (1, 1, 1)$ has no solution: equation 1 plus equation 2 minus equation 3 reads $0 = 1$. The right side $(1, 2, 3)$ has $\mathbf{y}^{\mathsf T}\mathbf{b} = 1 + 2 - 3 = 0$, and indeed it is the first column, so $\mathbf{x} = (1, 0, 0)$ solves it.

Chapter 7 used this theorem without its name. For an incidence matrix the vectors $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ are the loop currents, and "$\mathbf{y}^{\mathsf T}\mathbf{b} = 0$ for every loop" is Kirchhoff's voltage law (Theorem 7.5). When $\mathbf{b}$ violates it, a loop vector is the certificate.

## 8.5 The matrix A transpose A

### The equation to solve when you cannot solve A x = b

Lecture 14 ends by announcing the answer before deriving it, and we will do the same. When $A\mathbf{x} = \mathbf{b}$ has no solution, multiply both sides by $A^{\mathsf T}$ and solve

$$
A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}
$$

instead. Strang calls it the central equation of the chapter. Sections 8.6 and 8.7 will show that its solution $\hat{\mathbf{x}}$ is the best possible answer, the one whose $A\hat{\mathbf{x}}$ is closest to $\mathbf{b}$. Before that we need to know when this new equation can be solved, so we study its matrix.

If $A$ is $m$ by $n$, then $A^{\mathsf T}$ is $n$ by $m$ and $A^{\mathsf T}A$ is $n$ by $n$: **square**, even when $A$ is a tall thin rectangle. It is **symmetric**, since $(A^{\mathsf T}A)^{\mathsf T} = A^{\mathsf T}(A^{\mathsf T})^{\mathsf T} = A^{\mathsf T}A$ (Theorem 3.7). Its $(i, j)$ entry is the dot product of column $i$ with column $j$ of $A$, so its diagonal holds the squared lengths of the columns.

Is it invertible? Two examples show both possibilities.

$$
A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 3\end{bmatrix}: \quad A^{\mathsf T}A = \begin{bmatrix} 3 & 4\\ 4 & 10\end{bmatrix}, \qquad A' = \begin{bmatrix} 2 & -2\\ 1 & -1\\ 2 & -2\end{bmatrix}: \quad A'^{\mathsf T}A' = \begin{bmatrix} 9 & -9\\ -9 & 9\end{bmatrix} .
$$

For the first, the entries are $1 + 1 + 1 = 3$, $0 + 1 + 3 = 4$ and $0 + 1 + 9 = 10$, and the determinant $3\cdot 10 - 4\cdot 4 = 14$ is not zero: invertible. For the second, the determinant is $81 - 81 = 0$: singular. The difference is visible in $A'$ itself: its second column is minus its first, so $A'(1, 1) = \mathbf{0}$, and then $A'^{\mathsf T}A'(1, 1) = \mathbf{0}$ as well. Lecture 14 makes the same comparison with a pair of matrices of its own and observes that the rank of $A^{\mathsf T}A$ always comes out equal to the rank of $A$.

> **Theorem 8.6 (the nullspace of A transpose A)**
>
> For every $m$ by $n$ matrix $A$, $N(A^{\mathsf T}A) = N(A)$. Consequently $A^{\mathsf T}A$ has the same rank as $A$, and the square matrix $A^{\mathsf T}A$ is invertible if and only if the columns of $A$ are independent.

**Proof.** If $A\mathbf{x} = \mathbf{0}$ then $A^{\mathsf T}A\mathbf{x} = A^{\mathsf T}\mathbf{0} = \mathbf{0}$. So $N(A) \subseteq N(A^{\mathsf T}A)$; the work is in the other direction. Suppose $A^{\mathsf T}A\mathbf{x} = \mathbf{0}$. Lecture 16 gives this argument, and Strang first labels the step a trick and then corrects himself: it is an idea. Take the dot product of both sides with $\mathbf{x}$:

$$
0 = \mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} = (A\mathbf{x})^{\mathsf T}(A\mathbf{x}) = \lVert A\mathbf{x}\rVert^2 .
$$

A vector whose length is zero is the zero vector, so $A\mathbf{x} = \mathbf{0}$.

The two nullspaces are equal, so they have the same dimension $n - r$, and $A^{\mathsf T}A$ (which also has $n$ columns) has rank $n - (n - r) = r$. Finally a square matrix is invertible exactly when its nullspace is $\{\mathbf{0}\}$ (Theorem 2.7), and $N(A) = \{\mathbf{0}\}$ means the columns of $A$ are independent. ∎

Problem Set 5 offers a second proof that uses this chapter's geometry instead of lengths. If $A^{\mathsf T}(A\mathbf{x}) = \mathbf{0}$, then the vector $A\mathbf{x}$ is in the left nullspace. It is also, like every $A\mathbf{x}$, in the column space. These two subspaces are orthogonal, so they share only the zero vector, and $A\mathbf{x} = \mathbf{0}$.

The condition to remember is **independent columns**. Lecture 16 repeats it as the requirement that makes everything go. For a tall matrix (many equations, few unknowns) it is the normal situation; it fails only when one unknown can be traded against the others without changing $A\mathbf{x}$, as in $A'$.

> **Warning: A transpose A is not A times A transpose**
>
> The product $AA^{\mathsf T}$ is $m$ by $m$, also symmetric, and it is invertible exactly when the *rows* of $A$ are independent (apply Theorem 8.6 to $A^{\mathsf T}$). For a tall matrix with $m > n$ the rank is at most $n < m$, so $AA^{\mathsf T}$ is never invertible. For the first matrix above, $AA^{\mathsf T}$ is 3 by 3 of rank 2.

## 8.6 Projection onto a line

### The problem in its simplest form

Start with one dimension, as Lecture 15 does. We are given a vector $\mathbf{b}$ and a line through the origin in the direction of a nonzero vector $\mathbf{a}$. Which point $\mathbf{p}$ of the line is closest to $\mathbf{b}$? This point is the **projection** of $\mathbf{b}$ onto the line.

The everyday picture is a shadow. Hold a stick above the ground with the sun directly overhead: the shadow of its tip is the point of the ground nearest to the tip, and the light ray from the tip to its shadow is perpendicular to the ground. Projection works the same way, with the "ground" being the line through $\mathbf{a}$ (or later, a subspace). The analogy breaks in two places: real sunlight usually arrives at a slant, which gives an *oblique* projection that is not the nearest point (in this course "projection" always means the perpendicular one); and the shadow of a stick is cast on a plane, while we project onto lines, planes and subspaces of any dimension.

### Deriving the formula

The point $\mathbf{p}$ lies on the line, so it is some multiple of $\mathbf{a}$: $\mathbf{p} = \hat{x}\,\mathbf{a}$ for a number $\hat{x}$ that we must find. The error $\mathbf{e} = \mathbf{b} - \hat{x}\mathbf{a}$ is the segment from the shadow up to the tip, and the nearest point is the one where this error is perpendicular to the line. (Section 8.7 proves that perpendicular really means nearest; for now trust the shadow.) Perpendicular to the line means perpendicular to $\mathbf{a}$:

$$
\mathbf{a}^{\mathsf T}(\mathbf{b} - \hat{x}\mathbf{a}) = 0 .
$$

Multiply out: $\mathbf{a}^{\mathsf T}\mathbf{b} - \hat{x}\,\mathbf{a}^{\mathsf T}\mathbf{a} = 0$. Here $\mathbf{a}^{\mathsf T}\mathbf{a} = \lVert\mathbf{a}\rVert^2$ is a positive number, because $\mathbf{a} \neq \mathbf{0}$, so we may divide by it:

$$
\hat{x} = \frac{\mathbf{a}^{\mathsf T}\mathbf{b}}{\mathbf{a}^{\mathsf T}\mathbf{a}}, \qquad \mathbf{p} = \hat{x}\,\mathbf{a} = \mathbf{a}\,\frac{\mathbf{a}^{\mathsf T}\mathbf{b}}{\mathbf{a}^{\mathsf T}\mathbf{a}}, \qquad \mathbf{e} = \mathbf{b} - \mathbf{p} .
$$

These are the first two of the three formulas Lecture 15 asks us to remember. Notice that the equation $\hat{x}\,\mathbf{a}^{\mathsf T}\mathbf{a} = \mathbf{a}^{\mathsf T}\mathbf{b}$ is already the central equation $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ of Section 8.5, for the one-column matrix $A = \mathbf{a}$. In one dimension $A^{\mathsf T}A$ is just a number, and "solve" means "divide".

**Where did the angle go?** With trigonometry we would say that the projection has length $\lVert\mathbf{b}\rVert\cos\theta$, where $\theta$ is the angle between $\mathbf{a}$ and $\mathbf{b}$. Strang remarks that the trigonometry leads to lousy formulas compared with linear algebra. They agree, of course. By Theorem 1.2, $\cos\theta = \mathbf{a}^{\mathsf T}\mathbf{b}/(\lVert\mathbf{a}\rVert\lVert\mathbf{b}\rVert)$, so $\lVert\mathbf{p}\rVert = \lvert\hat{x}\rvert\,\lVert\mathbf{a}\rVert = \lvert\mathbf{a}^{\mathsf T}\mathbf{b}\rvert/\lVert\mathbf{a}\rVert = \lVert\mathbf{b}\rVert\,\lvert\cos\theta\rvert$. The cosine is built into $\hat{x}$, and we never need to compute an angle.

**Two sanity checks** from Lecture 15. Double $\mathbf{b}$: then $\mathbf{a}^{\mathsf T}\mathbf{b}$ doubles and $\mathbf{p}$ doubles, as it should (the stick twice as long casts a shadow twice as long). Double $\mathbf{a}$: the numerator of $\hat{x}$ gains a factor 2 and the denominator a factor 4, so $\hat{x}$ is halved, while $\mathbf{p} = \mathbf{a}(\mathbf{a}^{\mathsf T}\mathbf{b})/(\mathbf{a}^{\mathsf T}\mathbf{a})$ has two factors of $\mathbf{a}$ upstairs and two downstairs. So $\mathbf{p}$ does not change at all. The same count works for any nonzero multiple $c\mathbf{a}$, including $c = -1$: $c^2$ cancels against $c^2$. Good: the line did not change, so the nearest point cannot change.

### The projection matrix

Move the parentheses in $\mathbf{p} = \mathbf{a}(\mathbf{a}^{\mathsf T}\mathbf{b})/(\mathbf{a}^{\mathsf T}\mathbf{a})$: matrix multiplication is associative (Theorem 2.2), so $\mathbf{a}(\mathbf{a}^{\mathsf T}\mathbf{b}) = (\mathbf{a}\mathbf{a}^{\mathsf T})\mathbf{b}$. The projection is a matrix times $\mathbf{b}$:

$$
\mathbf{p} = P\mathbf{b}, \qquad P = \frac{\mathbf{a}\mathbf{a}^{\mathsf T}}{\mathbf{a}^{\mathsf T}\mathbf{a}} .
$$

This is the third formula. Look closely at its shape. The denominator $\mathbf{a}^{\mathsf T}\mathbf{a}$ is a row times a column, a number. The numerator $\mathbf{a}\mathbf{a}^{\mathsf T}$ is a column times a row, a full $n$ by $n$ matrix. They do not cancel. The **projection matrix** $P$ has these properties.

1. Its column space is the line through $\mathbf{a}$: every $P\mathbf{b}$ is a multiple of $\mathbf{a}$, and $P\mathbf{a} = \mathbf{a}$. So its rank is 1, and indeed $\mathbf{a}\mathbf{a}^{\mathsf T}$ is a column times a row, the shape of every rank one matrix.
2. It is symmetric: $(\mathbf{a}\mathbf{a}^{\mathsf T})^{\mathsf T} = (\mathbf{a}^{\mathsf T})^{\mathsf T}\mathbf{a}^{\mathsf T} = \mathbf{a}\mathbf{a}^{\mathsf T}$, and the number underneath is unaffected.
3. Projecting twice is the same as projecting once: $P^2 = P$.

Property 3 is the real one, says Lecture 15. Geometrically, $P\mathbf{b}$ is already on the line, and the nearest point of the line to a point *on* the line is the point itself. Algebraically,

$$
P^2 = \frac{\mathbf{a}\mathbf{a}^{\mathsf T}\mathbf{a}\mathbf{a}^{\mathsf T}}{(\mathbf{a}^{\mathsf T}\mathbf{a})^2} = \frac{\mathbf{a}(\mathbf{a}^{\mathsf T}\mathbf{a})\mathbf{a}^{\mathsf T}}{(\mathbf{a}^{\mathsf T}\mathbf{a})^2} = \frac{\mathbf{a}\mathbf{a}^{\mathsf T}}{\mathbf{a}^{\mathsf T}\mathbf{a}} = P ,
$$

because the number $\mathbf{a}^{\mathsf T}\mathbf{a}$ in the middle cancels one factor underneath.

> **Worked example 8.3: projecting onto a line in R^3**
>
> Project $\mathbf{b} = (3, 2, -1)$ onto the line through $\mathbf{a} = (2, 2, 1)$.
>
> The two numbers: $\mathbf{a}^{\mathsf T}\mathbf{b} = 6 + 4 - 1 = 9$ and $\mathbf{a}^{\mathsf T}\mathbf{a} = 4 + 4 + 1 = 9$. So $\hat{x} = 9/9 = 1$, $\mathbf{p} = 1\cdot\mathbf{a} = (2, 2, 1)$ and $\mathbf{e} = \mathbf{b} - \mathbf{p} = (1, 0, -2)$.
>
> Perpendicularity: $\mathbf{a}^{\mathsf T}\mathbf{e} = 2 + 0 - 2 = 0$. Pythagoras (Theorem 8.1): $\lVert\mathbf{b}\rVert^2 = 9 + 4 + 1 = 14$, $\lVert\mathbf{p}\rVert^2 = 9$, $\lVert\mathbf{e}\rVert^2 = 1 + 0 + 4 = 5$, and $9 + 5 = 14$. The angle: $\cos\theta = 9/(3\sqrt{14})$, so $\lVert\mathbf{b}\rVert\cos\theta = \sqrt{14}\cdot 3/\sqrt{14} = 3 = \lVert\mathbf{p}\rVert$.
>
> The matrix: $P = \dfrac{1}{9}\begin{bmatrix} 4 & 4 & 2\\ 4 & 4 & 2\\ 2 & 2 & 1\end{bmatrix}$. Each column is a multiple of $\mathbf{a}$ (rank 1), the matrix is symmetric, and its diagonal adds up to $\tfrac{4 + 4 + 1}{9} = 1$. Multiplying, $P\mathbf{b} = \tfrac19(12 + 8 - 2,\ 12 + 8 - 2,\ 6 + 4 - 1) = \tfrac19(18, 18, 9) = (2, 2, 1)$, the same $\mathbf{p}$. And $P\mathbf{a} = \tfrac19(8 + 8 + 2,\ 8 + 8 + 2,\ 4 + 4 + 1) = (2, 2, 1) = \mathbf{a}$: points on the line stay put.

The diagonal of a projection onto a line always adds up to 1: the diagonal entries of $\mathbf{a}\mathbf{a}^{\mathsf T}$ are $a_1^2, \ldots, a_n^2$, whose sum is $\mathbf{a}^{\mathsf T}\mathbf{a}$. Exam 2 asks for exactly this number for its own projection matrix.

### Back to the pulse

The pulse readings of Section 8.1 are a projection onto a line. The matrix $A$ is the single column $\mathbf{a} = (1, 1, 1)$, so

$$
\hat{x} = \frac{\mathbf{a}^{\mathsf T}\mathbf{b}}{\mathbf{a}^{\mathsf T}\mathbf{a}} = \frac{72 + 75 + 69}{3} = 72 .
$$

The best estimate is the **average** of the readings, which is what everyone guessed. The error $\mathbf{e} = (72, 75, 69) - (72, 72, 72) = (0, 3, -3)$ is perpendicular to $(1, 1, 1)$: the deviations from the mean add up to zero. Every average you have ever computed was a projection onto the line through $(1, 1, \ldots, 1)$.

### Experiment

The explorer below works in the plane. Drag the tip of $\mathbf{b}$ and the tip of the direction vector $\mathbf{a}$; the line through $\mathbf{a}$ is drawn across the whole plane. You see $\mathbf{p}$, the error $\mathbf{e}$ with its right angle, and the live numbers $\hat{x}$, $\mathbf{p}$, $\mathbf{e}$, $\mathbf{a}^{\mathsf T}\mathbf{e}$ and the entries of $P$. Things to try: stretch or reverse $\mathbf{a}$ without turning it (the projection and $P$ do not move, while $\hat{x}$ changes to compensate); turn $\mathbf{b}$ until it is perpendicular to $\mathbf{a}$ ($\mathbf{p}$ shrinks to $\mathbf{0}$); place $\mathbf{b}$ on the line ($\mathbf{e}$ vanishes). The readout $\mathbf{a}^{\mathsf T}\mathbf{e}$ stays at zero throughout, and $\lVert\mathbf{p}\rVert^2 + \lVert\mathbf{e}\rVert^2$ always equals $\lVert\mathbf{b}\rVert^2$. The toggle "show $I - P$" adds the projection onto the perpendicular line, which is exactly $\mathbf{e}$; Section 8.7 explains why.

<!-- visual:i8-1 -->

**Edge cases.** The formulas need $\mathbf{a} \neq \mathbf{0}$: the zero vector does not determine a line, and $\mathbf{a}^{\mathsf T}\mathbf{a} = 0$ cannot be divided by. If $\mathbf{b}$ is on the line, $\mathbf{e} = \mathbf{0}$ and $\mathbf{p} = \mathbf{b}$. If $\mathbf{b}$ is perpendicular to $\mathbf{a}$, then $\hat{x} = 0$ and $\mathbf{p} = \mathbf{0}$: the nearest point of the line is the origin.

## 8.7 Projection onto a subspace

### Setting up the problem

Now project onto a subspace of any dimension. Lecture 15 starts with a plane in $\mathbf{R}^3$ and a vector $\mathbf{b}$ that is not in the plane. To describe the plane we give a basis, two vectors $\mathbf{a}_1$ and $\mathbf{a}_2$. They must be independent; they do not have to be perpendicular. Put them into the columns of a matrix,

$$
A = \begin{bmatrix} \mathbf{a}_1 & \mathbf{a}_2\end{bmatrix},
$$

and the plane becomes the column space $C(A)$. Nothing in what follows depends on having two columns, so from here on $A$ is $m$ by $n$ with $n$ **independent columns**, and we project $\mathbf{b}$ in $\mathbf{R}^m$ onto the $n$-dimensional subspace $C(A)$.

The projection $\mathbf{p}$ is in the column space, so it is a combination of the columns: $\mathbf{p} = \hat{x}_1\mathbf{a}_1 + \cdots + \hat{x}_n\mathbf{a}_n = A\hat{\mathbf{x}}$. The numbers $\hat{\mathbf{x}} = (\hat{x}_1, \ldots, \hat{x}_n)$ are what we look for. The key fact is the same as on a line: **the error $\mathbf{e} = \mathbf{b} - A\hat{\mathbf{x}}$ is perpendicular to the subspace.** By the basis remark of Section 8.3, perpendicular to the subspace means perpendicular to each column:

$$
\mathbf{a}_1^{\mathsf T}(\mathbf{b} - A\hat{\mathbf{x}}) = 0, \quad \ldots, \quad \mathbf{a}_n^{\mathsf T}(\mathbf{b} - A\hat{\mathbf{x}}) = 0 .
$$

These $n$ equations are the $n$ components of one matrix equation, because the rows of $A^{\mathsf T}$ are $\mathbf{a}_1^{\mathsf T}, \ldots, \mathbf{a}_n^{\mathsf T}$:

$$
A^{\mathsf T}(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}, \qquad\text{that is}\qquad A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b} .
$$

There is the central equation of Section 8.5, now with its meaning. These $n$ equations in $n$ unknowns are called the **normal equations** (Lecture 16 introduces the name), because they say the error is normal, that is perpendicular, to the subspace.

Lecture 15 pauses here to check the answer against the four subspaces. The equation $A^{\mathsf T}\mathbf{e} = \mathbf{0}$ says that $\mathbf{e}$ is in the left nullspace $N(A^{\mathsf T})$. And Theorem 8.3 says the left nullspace is exactly the set of vectors perpendicular to the column space. The equation we found by geometry says precisely what it should.

### The three formulas

The columns are independent, so $A^{\mathsf T}A$ is invertible (Theorem 8.6) and the normal equations have exactly one solution. In parallel with the line:

$$
\hat{\mathbf{x}} = (A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b}, \qquad \mathbf{p} = A\hat{\mathbf{x}} = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b}, \qquad P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} .
$$

When $A$ is the single column $\mathbf{a}$ these collapse to $\mathbf{a}^{\mathsf T}\mathbf{b}/\mathbf{a}^{\mathsf T}\mathbf{a}$, $\mathbf{a}\,\mathbf{a}^{\mathsf T}\mathbf{b}/\mathbf{a}^{\mathsf T}\mathbf{a}$ and $\mathbf{a}\mathbf{a}^{\mathsf T}/\mathbf{a}^{\mathsf T}\mathbf{a}$. In more dimensions we cannot divide by the matrix $A^{\mathsf T}A$, so it appears as an inverse in the middle.

> **Warning: a tempting wrong step**
>
> Lecture 15 deliberately makes this mistake on camera. The inverse of a product is the product of the inverses in reverse order, so why not write $(A^{\mathsf T}A)^{-1} = A^{-1}(A^{\mathsf T})^{-1}$? Then $P = AA^{-1}(A^{\mathsf T})^{-1}A^{\mathsf T} = I$, and every vector would be its own projection. The error is that $A$ is not square, so $A^{-1}$ does not exist; the rule for the inverse of a product applies only to square invertible factors. The matrix $A^{\mathsf T}A$ is invertible, but it cannot be pulled apart.
>
> When $A$ *is* square and invertible, the step is legal and $P = I$ is correct: the column space is all of $\mathbf{R}^n$, every $\mathbf{b}$ is already in it, and projecting changes nothing.

### Why perpendicular means closest

The derivation assumed that the closest point is where the error is perpendicular. Here is the proof, a direct use of Pythagoras.

> **Theorem 8.7 (the projection is the closest point)**
>
> Let $A$ have independent columns and let $\hat{\mathbf{x}}$ solve $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$, with $\mathbf{p} = A\hat{\mathbf{x}}$. Then for every $\mathbf{x}$ in $\mathbf{R}^n$,
>
> $\lVert\mathbf{b} - A\mathbf{x}\rVert^2 = \lVert\mathbf{b} - \mathbf{p}\rVert^2 + \lVert A(\hat{\mathbf{x}} - \mathbf{x})\rVert^2$.
>
> So $\mathbf{p}$ is closer to $\mathbf{b}$ than every other vector of the column space, and $\hat{\mathbf{x}}$ is the only $\mathbf{x}$ that achieves the smallest distance.

**Proof.** Write $\mathbf{b} - A\mathbf{x} = (\mathbf{b} - A\hat{\mathbf{x}}) + (A\hat{\mathbf{x}} - A\mathbf{x}) = \mathbf{e} + A(\hat{\mathbf{x}} - \mathbf{x})$. The first piece is in the left nullspace (that is what the normal equations say) and the second is in the column space. These are orthogonal (Theorem 8.2), so Theorem 8.1 gives the displayed identity. The second term is never negative, so no $A\mathbf{x}$ is closer to $\mathbf{b}$ than $\mathbf{p}$. It is zero only when $A(\hat{\mathbf{x}} - \mathbf{x}) = \mathbf{0}$, which for independent columns means $\mathbf{x} = \hat{\mathbf{x}}$. ∎

### What the projection matrix does

Lecture 16 opens by testing the formula for $P$ on the two extreme cases, and the tests make the algebra transparent.

> **Theorem 8.8 (properties of projection matrices)**
>
> Let $A$ have independent columns and $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$. Then (1) $P^{\mathsf T} = P$ and $P^2 = P$; (2) $P\mathbf{b} = \mathbf{b}$ for every $\mathbf{b}$ in $C(A)$; (3) $P\mathbf{b} = \mathbf{0}$ for every $\mathbf{b}$ in $N(A^{\mathsf T})$; (4) $I - P$ is also symmetric with $(I - P)^2 = I - P$, and $(I - P)\mathbf{b}$ is the projection of $\mathbf{b}$ onto $N(A^{\mathsf T})$.

**Proof.** (1) The matrix $A^{\mathsf T}A$ is symmetric, so its inverse is symmetric too: $\big((A^{\mathsf T}A)^{-1}\big)^{\mathsf T} = \big((A^{\mathsf T}A)^{\mathsf T}\big)^{-1} = (A^{\mathsf T}A)^{-1}$ (Theorem 3.4). Then $P^{\mathsf T} = (A^{\mathsf T})^{\mathsf T}\big((A^{\mathsf T}A)^{-1}\big)^{\mathsf T}A^{\mathsf T} = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} = P$. For the square, group the middle factors:

$$
P^2 = A(A^{\mathsf T}A)^{-1}\,(A^{\mathsf T}A)\,(A^{\mathsf T}A)^{-1}A^{\mathsf T} = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} = P .
$$

(2) A vector of the column space has the form $\mathbf{b} = A\mathbf{x}$; Strang promises to put that fact on the quiz. Then $P\mathbf{b} = A(A^{\mathsf T}A)^{-1}(A^{\mathsf T}A)\mathbf{x} = A\mathbf{x} = \mathbf{b}$.

(3) If $A^{\mathsf T}\mathbf{b} = \mathbf{0}$, the factor $A^{\mathsf T}\mathbf{b}$ at the right end of $P\mathbf{b}$ is already zero.

(4) $(I - P)^{\mathsf T} = I - P^{\mathsf T} = I - P$ and $(I - P)^2 = I - 2P + P^2 = I - 2P + P = I - P$. Moreover $(I - P)\mathbf{b} = \mathbf{b} - \mathbf{p} = \mathbf{e}$, which lies in $N(A^{\mathsf T})$, and $\mathbf{b} - \mathbf{e} = \mathbf{p}$ lies in $C(A)$, which is the orthogonal complement of $N(A^{\mathsf T})$. So $\mathbf{e}$ is the point of $N(A^{\mathsf T})$ whose error is perpendicular to $N(A^{\mathsf T})$: by the argument of Theorem 8.7, it is the projection onto that subspace. ∎

So every $\mathbf{b}$ in $\mathbf{R}^m$ splits as $\mathbf{b} = P\mathbf{b} + (I - P)\mathbf{b} = \mathbf{p} + \mathbf{e}$: a piece in the column space and a piece in the left nullspace, the $\mathbf{R}^m$ version of Theorem 8.4. The projection keeps the first piece and kills the second, and $I - P$ does the opposite.

> **Worked example 8.4: projecting onto a plane in R^3**
>
> Project $\mathbf{b} = (3, 0, 3)$ onto the plane spanned by $\mathbf{a}_1 = (1, 1, 0)$ and $\mathbf{a}_2 = (0, 1, 1)$.
>
> The matrices: $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 0 & 1\end{bmatrix}$, $A^{\mathsf T}A = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ (entries $\mathbf{a}_1^{\mathsf T}\mathbf{a}_1 = 2$, $\mathbf{a}_1^{\mathsf T}\mathbf{a}_2 = 1$, $\mathbf{a}_2^{\mathsf T}\mathbf{a}_2 = 2$) and $A^{\mathsf T}\mathbf{b} = (3 + 0 + 0,\ 0 + 0 + 3) = (3, 3)$.
>
> The normal equations $2\hat{x}_1 + \hat{x}_2 = 3$ and $\hat{x}_1 + 2\hat{x}_2 = 3$: subtracting gives $\hat{x}_1 = \hat{x}_2$, and then $3\hat{x}_1 = 3$. So $\hat{\mathbf{x}} = (1, 1)$, $\mathbf{p} = \mathbf{a}_1 + \mathbf{a}_2 = (1, 2, 1)$ and $\mathbf{e} = \mathbf{b} - \mathbf{p} = (2, -2, 2)$.
>
> Checks. The error is perpendicular to both columns: $\mathbf{a}_1^{\mathsf T}\mathbf{e} = 2 - 2 + 0 = 0$ and $\mathbf{a}_2^{\mathsf T}\mathbf{e} = 0 - 2 + 2 = 0$. Pythagoras: $\lVert\mathbf{b}\rVert^2 = 18$, $\lVert\mathbf{p}\rVert^2 = 1 + 4 + 1 = 6$, $\lVert\mathbf{e}\rVert^2 = 12$, and $6 + 12 = 18$.
>
> The projection matrix: $(A^{\mathsf T}A)^{-1} = \tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$ and $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} = \dfrac13\begin{bmatrix} 2 & 1 & -1\\ 1 & 2 & 1\\ -1 & 1 & 2\end{bmatrix}$. Its diagonal adds up to $\tfrac{2 + 2 + 2}{3} = 2$, the dimension of the plane. And $P\mathbf{b} = \tfrac13(6 + 0 - 3,\ 3 + 0 + 3,\ -3 + 0 + 6) = (1, 2, 1)$.
>
> The complement: $I - P = \dfrac13\begin{bmatrix} 1 & -1 & 1\\ -1 & 1 & -1\\ 1 & -1 & 1\end{bmatrix}$. This is $\mathbf{n}\mathbf{n}^{\mathsf T}/\mathbf{n}^{\mathsf T}\mathbf{n}$ for $\mathbf{n} = (1, -1, 1)$, the projection onto the line perpendicular to the plane, and $\mathbf{e} = 2\mathbf{n}$. Projecting onto a plane in $\mathbf{R}^3$ is the same as subtracting the projection onto its normal line.

The figure below draws this example. The view is chosen so that the normal direction $\mathbf{n}$ points straight up the page; the plane appears as a tilted parallelogram, $\mathbf{p}$ is reached from the origin by going along $\mathbf{a}_1$ and then along $\mathbf{a}_2$, and $\mathbf{e}$ rises vertically from $\mathbf{p}$ to $\mathbf{b}$.

<!-- visual:f8-2 -->

### The projection depends only on the subspace

A plane has many bases, and each gives a different matrix $A$. The projection should not care, and it does not. Any other basis is $A' = AS$ for an invertible $n$ by $n$ matrix $S$ (each new basis vector is a combination of the old ones, and the old ones can be recovered). Then

$$
A'(A'^{\mathsf T}A')^{-1}A'^{\mathsf T} = AS\,(S^{\mathsf T}A^{\mathsf T}AS)^{-1}S^{\mathsf T}A^{\mathsf T} = AS\,S^{-1}(A^{\mathsf T}A)^{-1}(S^{\mathsf T})^{-1}\,S^{\mathsf T}A^{\mathsf T} = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} .
$$

This time splitting the inverse of the product is legal, because $S$, $A^{\mathsf T}A$ and $S^{\mathsf T}$ are all square and invertible. For instance, replacing $\mathbf{a}_2$ by $\mathbf{a}_1 + \mathbf{a}_2 = (1, 2, 1)$ in Worked example 8.4 gives a different $A^{\mathsf T}A$, namely $\begin{bmatrix} 2 & 3\\ 3 & 6\end{bmatrix}$, but the same $P$. If the columns you are given are dependent, throw out the dependent ones first: the column space is unchanged, and the remaining basis gives the projection.

**How to test a claimed projection.** Problem Set 5 asks how you would check that a given $\mathbf{p}$ is the projection of $\mathbf{b}$ onto the span of given independent vectors. Two tests are needed: $\mathbf{p}$ must be in the span, and $\mathbf{b} - \mathbf{p}$ must be orthogonal to each spanning vector. The second test alone is not enough, since $\mathbf{p} = \mathbf{b}$ passes it trivially even when $\mathbf{b}$ is outside the span.

## 8.8 Least squares: the best straight line

### The problem

The most common use of projections, Lecture 15 says, is fitting a line to data. We are given $m$ data points $(t_1, b_1), \ldots, (t_m, b_m)$: perhaps times and measured heights, temperatures and lengths, doses and responses. They lie close to a line but not on one. We want the line

$$
b = C + Dt
$$

that comes closest to all of them. If the line went through every point we would have $m$ equations in the two unknowns $C$ (the intercept) and $D$ (the slope):

$$
C + Dt_1 = b_1, \quad C + Dt_2 = b_2, \quad \ldots, \quad C + Dt_m = b_m .
$$

In matrix form this is $A\mathbf{x} = \mathbf{b}$ with

$$
A = \begin{bmatrix} 1 & t_1\\ 1 & t_2\\ \vdots & \vdots\\ 1 & t_m\end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} C\\ D\end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} b_1\\ b_2\\ \vdots\\ b_m\end{bmatrix} .
$$

The first column of $A$ multiplies $C$ and is all ones; the second multiplies $D$ and holds the times. With three or more points not on a line there is no solution. Strang's advice is to write down the equations you would like to solve but cannot; once $A$ and $\mathbf{b}$ are on the page, the formulas take over.

### What "best" means

For a candidate line, the **error** (or *residual*) at point $i$ is $e_i = b_i - (C + Dt_i)$, the vertical distance from the data point down (or up) to the line. These are the components of the vector $\mathbf{e} = \mathbf{b} - A\mathbf{x}$. We choose the line that makes

$$
E = \lVert\mathbf{b} - A\mathbf{x}\rVert^2 = e_1^2 + e_2^2 + \cdots + e_m^2
$$

as small as possible. That is the method of **least squares**. Squaring is what makes the problem linear: a sum of squares has a derivative that is linear in $C$ and $D$, and its minimum is the closest point of the column space, which we know how to find.

An analogy helps to feel what least squares does. Imagine the line as a rigid rod, and attach each data point to it by an identical spring that can only stretch vertically (picture each spring hanging from a little slider that runs along the rod, so it always pulls straight up or down). A spring stretched by $e_i$ stores energy proportional to $e_i^2$, so the rod settles where the total $e_1^2 + \cdots + e_m^2$ is smallest. Where the analogy breaks: real springs pull along their own length, toward the nearest point of the rod, and would minimise the sum of squared *perpendicular* distances. That is a different problem, sometimes called orthogonal regression. Least squares measures errors vertically, in the $b$ direction, because the model treats the times $t_i$ as exact and only the measurements $b_i$ as noisy.

Statisticians call this **linear regression**, and Lecture 16 adds a caution from them. Squaring gives large errors enormous weight. A single wild measurement, an **outlier**, can turn the whole line topsy-turvy, as Strang puts it, so careful data analysis looks for outliers before trusting a least squares fit. Least squares is the most used method, but not the only one, because it overcompensates for outliers (Exercise 17 measures the effect).

### Two pictures of the same problem

There are two ways to look at a line fit, and Lecture 16 insists on both.

In the **picture of the data**, drawn in the $(t, b)$ plane, we see the $m$ points, the best line, and the vertical errors $e_1, \ldots, e_m$ between them. The points of the line directly above or below the data points have heights $p_1, \ldots, p_m$. If those heights were the measurements, a line would fit them exactly.

In the **picture of the vectors**, drawn in $\mathbf{R}^m$, there is one vector $\mathbf{b}$ holding all the measurements, the column space of $A$ (a plane, spanned by $(1, \ldots, 1)$ and $(t_1, \ldots, t_m)$), and the projection $\mathbf{p}$ of $\mathbf{b}$ onto that plane. The components of $\mathbf{p}$ are the heights $p_1, \ldots, p_m$, and $\mathbf{e} = \mathbf{b} - \mathbf{p}$ is the error vector, perpendicular to the plane. In this picture $C$ and $D$ never appear as a line; they are the two coefficients of the combination of columns that produces $\mathbf{p}$.

The two pictures are the same mathematics. Minimising the sum of squared vertical errors in the first picture is the same as finding the nearest point of the column space in the second, and that nearest point is the projection (Theorem 8.7).

### The normal equations for a line

The normal equations $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ take a memorable form for a line. The entries of $A^{\mathsf T}A$ are dot products of the two columns, and the entries of $A^{\mathsf T}\mathbf{b}$ are dot products of the columns with $\mathbf{b}$:

$$
\begin{bmatrix} m & \sum t_i\\ \sum t_i & \sum t_i^2\end{bmatrix}\begin{bmatrix} \hat{C}\\ \hat{D}\end{bmatrix} = \begin{bmatrix} \sum b_i\\ \sum t_ib_i\end{bmatrix} .
$$

(Each sum runs over $i = 1, \ldots, m$; the top left entry is $(1, \ldots, 1)^{\mathsf T}(1, \ldots, 1) = m$.) Lecture 16 ventures to call $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ the most important equation in statistics: wherever there is noise and a model with a few parameters, it gives the first estimate to use.

> **Worked example 8.5: the best line through four points**
>
> Fit $b = C + Dt$ to the points $(0, 1)$, $(1, 1)$, $(2, 2)$, $(3, 4)$.
>
> The unsolvable system: $C = 1$, $C + D = 1$, $C + 2D = 2$, $C + 3D = 4$. (The first two force $C = 1$, $D = 0$, and then the third fails.) So $A = \begin{bmatrix} 1 & 0\\ 1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}$ and $\mathbf{b} = (1, 1, 2, 4)$.
>
> The sums: $m = 4$, $\sum t_i = 0 + 1 + 2 + 3 = 6$, $\sum t_i^2 = 0 + 1 + 4 + 9 = 14$, $\sum b_i = 1 + 1 + 2 + 4 = 8$, $\sum t_ib_i = 0 + 1 + 4 + 12 = 17$. The normal equations are $4\hat{C} + 6\hat{D} = 8$ and $6\hat{C} + 14\hat{D} = 17$.
>
> Elimination: subtract $\tfrac32$ times the first equation from the second: $(14 - 9)\hat{D} = 17 - 12$, so $5\hat{D} = 5$ and $\hat{D} = 1$. Back substitution: $4\hat{C} = 8 - 6 = 2$, so $\hat{C} = \tfrac12$. **The best line is $b = \tfrac12 + t$.**
>
> Projection and errors: the line's heights at $t = 0, 1, 2, 3$ are $\mathbf{p} = (\tfrac12, \tfrac32, \tfrac52, \tfrac72)$, so $\mathbf{e} = \mathbf{b} - \mathbf{p} = (\tfrac12, -\tfrac12, -\tfrac12, \tfrac12)$. The smallest possible sum of squares is $E = 4\cdot\tfrac14 = 1$.
>
> Checks. The error is perpendicular to both columns: $(1, 1, 1, 1)\cdot\mathbf{e} = \tfrac12 - \tfrac12 - \tfrac12 + \tfrac12 = 0$ and $(0, 1, 2, 3)\cdot\mathbf{e} = 0 - \tfrac12 - 1 + \tfrac32 = 0$. It is perpendicular to $\mathbf{p}$ too: $\tfrac14 - \tfrac34 - \tfrac54 + \tfrac74 = 0$. Pythagoras: $\lVert\mathbf{b}\rVert^2 = 1 + 1 + 4 + 16 = 22$, $\lVert\mathbf{p}\rVert^2 = \tfrac{1 + 9 + 25 + 49}{4} = 21$, and $21 + 1 = 22$.
>
> Calculus agrees. Expanding the sum of the four squared errors, $E(C, D) = (C - 1)^2 + (C + D - 1)^2 + (C + 2D - 2)^2 + (C + 3D - 4)^2 = 4C^2 + 12CD + 14D^2 - 16C - 34D + 22$. Its partial derivatives are $\partial E/\partial C = 8C + 12D - 16$ and $\partial E/\partial D = 12C + 28D - 34$. Setting them to zero and dividing by 2 gives exactly the normal equations. At the minimum, $E(\tfrac12, 1) = 1 + 6 + 14 - 8 - 34 + 22 = 1$.

Two features of this answer hold for every least squares line, and both come from $A^{\mathsf T}\mathbf{e} = \mathbf{0}$. The first component of $A^{\mathsf T}\mathbf{e}$ is $e_1 + \cdots + e_m$, so **the errors add up to zero**: the line runs through the middle of the data, with the ups balancing the downs. Dividing the first normal equation by $m$ gives $\hat{C} + \hat{D}\,\bar{t} = \bar{b}$, where $\bar{t}$ and $\bar{b}$ are the averages of the $t_i$ and of the $b_i$: **the best line passes through the centre of mass $(\bar{t}, \bar{b})$ of the data**. Here $\bar{t} = \tfrac32$, $\bar{b} = 2$, and indeed $\tfrac12 + \tfrac32 = 2$. The second component says $t_1e_1 + \cdots + t_me_m = 0$: the errors are also balanced in their "moment" about $t = 0$, so the line cannot be improved by tilting it.

### Least squares is projection

> **Theorem 8.9 (least squares)**
>
> For any $m$ by $n$ matrix $A$ and $\mathbf{b}$ in $\mathbf{R}^m$, a vector $\hat{\mathbf{x}}$ minimises $E(\mathbf{x}) = \lVert A\mathbf{x} - \mathbf{b}\rVert^2$ if and only if it solves the normal equations $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$. If the columns of $A$ are independent, the minimiser is unique: $\hat{\mathbf{x}} = (A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b}$.

**Proof.** *Linear algebra.* Suppose $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$. The identity in the proof of Theorem 8.7 used only this equation (not the independence of the columns), so for every $\mathbf{x}$, $E(\mathbf{x}) = E(\hat{\mathbf{x}}) + \lVert A(\hat{\mathbf{x}} - \mathbf{x})\rVert^2 \ge E(\hat{\mathbf{x}})$. Hence $\hat{\mathbf{x}}$ is a minimiser. Conversely, if $\mathbf{x}$ is any minimiser, then $E(\mathbf{x}) = E(\hat{\mathbf{x}})$ forces $A(\hat{\mathbf{x}} - \mathbf{x}) = \mathbf{0}$, so $A^{\mathsf T}A\mathbf{x} = A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$: every minimiser solves the normal equations. (They always have at least one solution; Exercise 16 proves it.) With independent columns $A^{\mathsf T}A$ is invertible and the solution is unique.

*Calculus.* Expand, as ZoomNotes does: $E(\mathbf{x}) = (A\mathbf{x} - \mathbf{b})^{\mathsf T}(A\mathbf{x} - \mathbf{b}) = \mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} - 2\,\mathbf{x}^{\mathsf T}A^{\mathsf T}\mathbf{b} + \mathbf{b}^{\mathsf T}\mathbf{b}$, where the two cross terms were combined because $\mathbf{b}^{\mathsf T}A\mathbf{x}$ is a number and equals its own transpose $\mathbf{x}^{\mathsf T}A^{\mathsf T}\mathbf{b}$. The partial derivatives with respect to $x_1, \ldots, x_n$ form the vector $2A^{\mathsf T}A\mathbf{x} - 2A^{\mathsf T}\mathbf{b}$ (Exercise 16 asks you to check this entry by entry, using the symmetry of $A^{\mathsf T}A$). Setting them to zero gives the normal equations again. (Calculus alone shows that a minimiser must satisfy them; that every solution really is a minimiser is the linear algebra argument above.) ∎

When are the two columns of a line fit independent? The column $(t_1, \ldots, t_m)$ is a multiple of $(1, \ldots, 1)$ only when all the times are equal. So **a best line is unique as soon as the data contain two different times.** You can see it in the determinant of $A^{\mathsf T}A$, which turns out to be $m\sum t_i^2 - \big(\sum t_i\big)^2 = \sum_{i < j}(t_i - t_j)^2$, a sum of squares that vanishes only when all the times agree. For Worked example 8.5 both sides are 20: $4\cdot 14 - 36 = 20$, and the six squared differences are $1 + 4 + 9 + 1 + 4 + 1 = 20$. If all the $t_i$ were equal, the data would stand in a vertical column and no single line through them would be better than the others; every non-vertical line through the point $(t_1, \bar{b})$ would tie, each with errors $b_i - \bar{b}$.

The figure below shows both pictures for Worked example 8.5: the four points with the best line and the vertical errors, and the vector picture with $\mathbf{b}$, its projection $\mathbf{p}$ onto the column space, and $\mathbf{e}$.

<!-- visual:f8-3 -->

### Experiment: try to beat least squares

The line fitter below starts with the four points of Worked example 8.5. Drag any point (or use the arrow keys after selecting it), add points up to six, or remove them down to three. The best line, the vertical errors, the normal equations with their current numbers, and the smallest sum of squares are recomputed as you move. Switch on "show squares" to see each error as an actual square, so that the quantity being minimised is a visible total area. Switch on the "trial line" and set your own $C$ and $D$ with the sliders: its sum of squares is shown next to the least squares value, and however you set the sliders it never comes out smaller. At $C = 0$ and $D = 1$, for instance, the trial errors are $(1, 0, 0, 1)$ with sum of squares 2, while the best line achieves 1. A third toggle restricts the model to lines through the origin, $b = Dt$, which is the subject of Exercise 13.

<!-- visual:i8-2 -->

Things to notice: the readouts $\sum e_i$ and $\sum t_ie_i$ stay at zero whatever you do (they are the two components of $A^{\mathsf T}\mathbf{e}$); the line always passes through the centre of mass of the points; and dragging a single point far away swings the line dramatically, the outlier effect.

## 8.9 Other models, and least squares on a graph

### Anything linear in the unknowns

Nothing in Theorem 8.9 required the model to be a straight line. What it requires is that the unknowns enter **linearly**. A parabola $b = C + Dt + Et^2$ is curved in $t$, but it is linear in $C$, $D$, $E$: its equations $C + Dt_i + Et_i^2 = b_i$ have the matrix

$$
A = \begin{bmatrix} 1 & t_1 & t_1^2\\ \vdots & \vdots & \vdots\\ 1 & t_m & t_m^2\end{bmatrix},
$$

and the best parabola solves the three normal equations $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$. Problem Set 6 fits a parabola in exactly this way, a plane $b = C + Dx + Ey$ to values given at points $(x_i, y_i)$, and a line forced through the origin, $b = Dt$ (with the one-column matrix $A = (t_1, \ldots, t_m)$, so that the fit is a projection onto a line). Exercises 13 to 15 fit models of all three kinds. In each case the columns of $A$ are the model's basic functions evaluated at the data points.

A richer model always fits at least as well, because its column space contains the smaller model's column space, and the nearest point of a bigger subspace cannot be farther away. Try it on Worked example 8.5. Adding the column of $t^2$ values gives

$$
A = \begin{bmatrix} 1 & 0 & 0\\ 1 & 1 & 1\\ 1 & 2 & 4\\ 1 & 3 & 9\end{bmatrix}, \qquad A^{\mathsf T}A = \begin{bmatrix} 4 & 6 & 14\\ 6 & 14 & 36\\ 14 & 36 & 98\end{bmatrix}, \qquad A^{\mathsf T}\mathbf{b} = \begin{bmatrix} 8\\ 17\\ 45\end{bmatrix} .
$$

The solution is $\hat{\mathbf{x}} = (1, -\tfrac12, \tfrac12)$, and the error is *zero*: the parabola $b = 1 - \tfrac12t + \tfrac12t^2$ passes through all four points (at $t = 3$: $1 - 1.5 + 4.5 = 4$). Theorem 8.5 explains why. The left nullspace of this 4 by 3 matrix is the line through $\mathbf{y} = (-1, 3, -3, 1)$; check that $\mathbf{y}$ is orthogonal to the three columns: $-1 + 3 - 3 + 1 = 0$, $0 + 3 - 6 + 3 = 0$, $0 + 3 - 12 + 9 = 0$. And $\mathbf{y}^{\mathsf T}\mathbf{b} = -1 + 3 - 6 + 4 = 0$, so $\mathbf{b}$ is in the column space and the exact fit exists. With more parameters than the data can support, a model starts to fit the noise as well as the signal (statisticians call it overfitting), so a perfect fit is not automatically a good model.

### Least squares on a graph

Chapter 7 left a question open. Three teams played three games: team 2 beat team 1 by 3 points, team 3 beat team 2 by 1 point, and team 3 beat team 1 by 2 points. We wanted ratings $x_1, x_2, x_3$ with $x_{\text{winner}} - x_{\text{loser}}$ equal to the margin in every game, and Exercise 16 of Chapter 7 showed that no exact ratings exist: going around the triangle of games the margins do not add up. Now we can find the best ratings.

> **Worked example 8.6: the best ratings**
>
> Each game is an edge from the loser to the winner: edges $1 \to 2$, $2 \to 3$, $1 \to 3$ with margins $\mathbf{b} = (3, 1, 2)$. The equations $A\mathbf{x} = \mathbf{b}$ have the incidence matrix $A = \begin{bmatrix} -1 & 1 & 0\\ 0 & -1 & 1\\ -1 & 0 & 1\end{bmatrix}$.
>
> The columns of $A$ are dependent (they add to zero: $A(1, 1, 1) = \mathbf{0}$), so $A^{\mathsf T}A$ is singular, exactly as Theorem 8.6 predicts. It is the graph Laplacian of Chapter 7: $A^{\mathsf T}A = \begin{bmatrix} 2 & -1 & -1\\ -1 & 2 & -1\\ -1 & -1 & 2\end{bmatrix}$. And $A^{\mathsf T}\mathbf{b} = (-3 - 2,\ 3 - 1,\ 1 + 2) = (-5, 2, 3)$.
>
> Ratings are only defined up to an added constant, so ground team 1: $x_1 = 0$. The normal equations for teams 2 and 3 are $2x_2 - x_3 = 2$ and $-x_2 + 2x_3 = 3$. Adding twice the second to the first gives $3x_3 = 8$, so $x_3 = \tfrac83$ and then $x_2 = \tfrac{2 + 8/3}{2} = \tfrac73$. The first normal equation, which we did not use, checks: $2\cdot 0 - \tfrac73 - \tfrac83 = -5$.
>
> The ratings are $\hat{\mathbf{x}} = (0, \tfrac73, \tfrac83)$, or $(-\tfrac53, \tfrac23, 1)$ if we prefer ratings that add up to zero. Predicted margins: $A\hat{\mathbf{x}} = (\tfrac73, \tfrac13, \tfrac83)$. Errors: $\mathbf{e} = \mathbf{b} - A\hat{\mathbf{x}} = (\tfrac23, \tfrac23, -\tfrac23)$, with sum of squares $\tfrac43$.
>
> The error is a loop current. By the normal equations $\mathbf{e}$ lies in $N(A^{\mathsf T})$, and for this graph that is the line of the loop vector $\boldsymbol{\ell} = (1, 1, -1)$ (Chapter 7). Indeed $\mathbf{e} = \tfrac23\boldsymbol{\ell}$, which is the projection of $\mathbf{b}$ onto the loop: $\boldsymbol{\ell}^{\mathsf T}\mathbf{b}/\boldsymbol{\ell}^{\mathsf T}\boldsymbol{\ell} = (3 + 1 - 2)/3 = \tfrac23$. The inconsistency of the results (a "loop sum" of 2 points) is shared equally by the three games, $\tfrac23$ each.

The figure below shows the triangle of games with the given margins, the best ratings at the nodes, and the leftover error circulating around the loop.

<!-- visual:f8-4 -->

Worked example 8.6 shows what happens when the columns are dependent. The best $\hat{\mathbf{x}}$ is not unique, since any constant can be added to all ratings. But the projection $\mathbf{p} = A\hat{\mathbf{x}}$, the predicted margins, is unique, and so is the error. Exam 2 asks what goes wrong with dependent columns, and this is the answer: $A^{\mathsf T}A$ is not invertible and the normal equations have many solutions, but all of them give the same closest point $\mathbf{p}$ (by the proof of Theorem 8.9, two minimisers $\hat{\mathbf{x}}$ and $\mathbf{x}$ have $A(\hat{\mathbf{x}} - \mathbf{x}) = \mathbf{0}$, that is, they differ by a vector of $N(A)$).

> **Beyond the course: weighted least squares**
>
> Some measurements deserve more trust than others. Giving equation $i$ a weight $c_i > 0$ and minimising $c_1e_1^2 + \cdots + c_me_m^2$ leads, by the same reasoning, to the weighted normal equations $A^{\mathsf T}CA\hat{\mathbf{x}} = A^{\mathsf T}C\mathbf{b}$ with $C = \operatorname{diag}(c_1, \ldots, c_m)$. The matrix $A^{\mathsf T}CA$ is the network matrix of Chapter 7, with the weights playing the role of conductances. In the ratings problem, a weight could express how much each game should count.

### Looking ahead

The normal equations are the right equations, but they are not always the best way to compute. When the columns of $A$ are nearly dependent, $A^{\mathsf T}A$ is nearly singular, and forming it can magnify rounding errors. The cure is to replace the columns of $A$ by perpendicular unit vectors spanning the same space. For such a matrix, called $Q$, the matrix $Q^{\mathsf T}Q$ is the identity, and all the formulas of this chapter become simple: $\hat{\mathbf{x}} = Q^{\mathsf T}\mathbf{b}$ and $P = QQ^{\mathsf T}$. Lecture 16 ends by pointing exactly there, at orthonormal vectors such as $(\cos\theta, \sin\theta)$ and $(-\sin\theta, \cos\theta)$, which Strang calls "our absolute favorite pair of orthonormal vectors". Chapter 9 shows why orthonormal vectors are so good and how the Gram–Schmidt process manufactures them.

## 8.10 Exercises

1. **(Computation)** Let $\mathbf{u} = (1, 2, 2, 0)$, $\mathbf{v} = (2, -1, 0, 3)$ and $\mathbf{w} = (-2, 0, 1, 1)$. (a) Which of the three pairs are orthogonal? (b) Check Theorem 8.1 for $\mathbf{u} + \mathbf{v}$, and find by how much it fails for $\mathbf{v} + \mathbf{w}$. (c) Find a basis for the subspace of all vectors orthogonal to both $\mathbf{u}$ and $\mathbf{v}$. Is $\mathbf{w}$ in it?
2. **(Computation)** Let $B = \begin{bmatrix} 1 & 0 & 2 & 1\\ 0 & 1 & 1 & 1\\ 1 & 1 & 3 & 2\end{bmatrix}$. (a) Find bases for its four fundamental subspaces and check both orthogonality statements of Theorem 8.2 on the basis vectors. (b) Split $\mathbf{x} = (3, 3, 3, 3)$ into $\mathbf{x}_r + \mathbf{x}_n$ and verify that $B\mathbf{x} = B\mathbf{x}_r$.
3. **(Concept)** (Adapted from Problem Set 5.) (a) Four nonzero vectors $\mathbf{r}, \mathbf{n}, \mathbf{c}, \mathbf{l}$ in $\mathbf{R}^2$ are proposed as bases for $C(A^{\mathsf T})$, $N(A)$, $C(A)$, $N(A^{\mathsf T})$ of a 2 by 2 matrix of rank 1. What conditions must they satisfy? (b) For $\mathbf{r} = (1, 2)$, $\mathbf{n} = (2, -1)$, $\mathbf{c} = (3, 1)$, $\mathbf{l} = (1, -3)$, find such a matrix and check all four subspaces.
4. **(Proof)** Let $\mathbf{V}$ be a subspace of $\mathbf{R}^n$. Prove: (a) $\mathbf{V} \cap \mathbf{V}^{\perp} = \{\mathbf{0}\}$; (b) if a subspace $\mathbf{W}$ is orthogonal to $\mathbf{V}$, then $\mathbf{W} \subseteq \mathbf{V}^{\perp}$; (c) $(\mathbf{V}^{\perp})^{\perp} = \mathbf{V}$.
5. **(Concept)** True or false? Give a reason or a counterexample. (a) If $\mathbf{S} \perp \mathbf{T}$ in $\mathbf{R}^5$ and $\dim\mathbf{S} = 2$, then $\dim\mathbf{T} \le 3$. (b) The planes $x = 0$ and $y = 0$ in $\mathbf{R}^3$ are orthogonal subspaces. (c) If $\mathbf{x} \perp \mathbf{y}$ and $\mathbf{y} \perp \mathbf{z}$, then $\mathbf{x} \perp \mathbf{z}$. (d) If $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$ and $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ has only $\mathbf{y} = \mathbf{0}$, then $A$ is square. (e) To show that $\mathbf{p}$ is the projection of $\mathbf{b}$ onto $C(A)$, it is enough to check that $\mathbf{b} - \mathbf{p}$ is orthogonal to every column of $A$.
6. **(Computation)** (Adapted from Problem Set 5, Fredholm's alternative.) The system $x_1 + 2x_2 = 3$, $2x_1 + x_2 = 0$, $x_1 + x_2 = 2$ has no solution. (a) Find $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ and $\mathbf{y}^{\mathsf T}\mathbf{b} = 1$, and show how it combines the equations into $0 = 1$. (b) Keeping the first two right sides, which value of the third right side would make the system solvable, and what is the solution then?
7. **(Computation)** (Adapted from Exam 2.) (a) Find the matrix $P$ that projects every vector of $\mathbf{R}^3$ onto the line through $\mathbf{a} = (1, -2, 2)$. (b) Describe $C(P)$ and $N(P)$ geometrically and give a basis of each. (c) Which vectors $\mathbf{v}$ satisfy $P\mathbf{v} = \mathbf{v}$, and which satisfy $P\mathbf{v} = \mathbf{0}$? What do the diagonal entries of $P$ add up to? (d) Project $\mathbf{b} = (1, 1, 1)$.
8. **(Computation)** Project $\mathbf{b} = (1, 1, 3)$ onto the plane spanned by $\mathbf{a}_1 = (1, 2, 0)$ and $\mathbf{a}_2 = (0, 1, 1)$. Find $\hat{\mathbf{x}}$, $\mathbf{p}$, $\mathbf{e}$ and $P$, and check that $I - P$ is the projection onto the line through the normal vector $(2, -1, 1)$.
9. **(Proof)** (Adapted from Problem Set 5.) (a) If $P^2 = P$, show that $(I - P)^2 = I - P$. (b) If also $P^{\mathsf T} = P$, show that $I - P$ is symmetric and that $P(I - P) = (I - P)P = 0$. (c) For $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ with independent columns, prove that $C(I - P) = N(A^{\mathsf T})$ and $N(I - P) = C(A)$.
10. **(Proof)** Let $P$ be any square matrix with $P^{\mathsf T} = P$ and $P^2 = P$. (a) Show that $\mathbf{b} - P\mathbf{b}$ is orthogonal to every vector of $C(P)$. (b) Conclude that $P\mathbf{b}$ is the point of $C(P)$ closest to $\mathbf{b}$. (c) The matrix $P = \begin{bmatrix} 1 & 1\\ 0 & 0\end{bmatrix}$ has $P^2 = P$ but is not symmetric. Show that it is not the projection onto its column space, and describe what it does.
11. **(Concept)** (Adapted from Exam 2.) Let $A = \begin{bmatrix} 1 & -1\\ 2 & -2\\ 2 & -2\end{bmatrix}$ and $\mathbf{b} = (1, 0, 4)$. (a) Write the normal equations and show that $A^{\mathsf T}A$ is singular. (b) Find all solutions $\hat{\mathbf{x}}$. (c) Show that all of them give the same $\mathbf{p} = A\hat{\mathbf{x}}$, and find $\mathbf{p}$ and $\mathbf{e}$. (d) For a general $A$, which vectors are perpendicular to the error $\mathbf{e}$ for every choice of $\mathbf{b}$?
12. **(Computation)** Fit a line $b = C + Dt$ by least squares to the five points $(-2, 0)$, $(-1, 1)$, $(0, 1)$, $(1, 2)$, $(2, 4)$. Find the errors and their sum of squares. Why is $A^{\mathsf T}A$ diagonal here, and what does the line predict at $t = 3$?
13. **(Computation)** (Adapted from Problem Set 6.) Find the best line through the origin, $b = Dt$, for the four points of Worked example 8.5. Compare its sum of squared errors with the best line $b = \tfrac12 + t$, and check which of the two properties $\sum e_i = 0$ and $\sum t_ie_i = 0$ still hold.
14. **(Computation)** (Adapted from Problem Set 6.) For the five points of Exercise 12: (a) show that no parabola $b = C + Dt + Et^2$ passes through all of them, by finding a vector $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ and $\mathbf{y}^{\mathsf T}\mathbf{b} \neq 0$; (b) find the best parabola; (c) compare its sum of squared errors with the best line of Exercise 12.
15. **(Application)** (Adapted from Problem Set 6.) A surveyor measures heights $b = (5, 1, 0, 2)$ at the four corners $(1, 1)$, $(-1, 1)$, $(-1, -1)$, $(1, -1)$ of a square plot. Find the plane $b = C + Dx + Ey$ that fits best by least squares. Show that its value at the centre $(0, 0)$ is the average of the four heights, and describe the error vector.
16. **(Proof)** For any $m$ by $n$ matrix $A$: (a) prove that $C(A^{\mathsf T}A) = C(A^{\mathsf T})$; (b) conclude that the normal equations $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$ always have at least one solution, even when the columns of $A$ are dependent; (c) show that the partial derivatives of $E(\mathbf{x}) = \mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} - 2\,\mathbf{x}^{\mathsf T}A^{\mathsf T}\mathbf{b} + \mathbf{b}^{\mathsf T}\mathbf{b}$ form the vector $2A^{\mathsf T}A\mathbf{x} - 2A^{\mathsf T}\mathbf{b}$.
17. **(Application)** Outliers (Lecture 16's caution, made quantitative). For the data of Worked example 8.5: (a) write $\hat{\mathbf{x}} = M\mathbf{b}$ with $M = (A^{\mathsf T}A)^{-1}A^{\mathsf T}$, and find how much $\hat{C}$ and $\hat{D}$ change when $b_4$ alone changes by $\delta$; (b) the last measurement is recorded wrongly as 8 instead of 4: find the new line, its errors and its sum of squares, and say which error is now the largest; (c) which data points have the most influence on the slope?

### Solutions

> **Solution 8.1**
>
> (a) $\mathbf{u}^{\mathsf T}\mathbf{v} = 2 - 2 + 0 + 0 = 0$, $\mathbf{u}^{\mathsf T}\mathbf{w} = -2 + 0 + 2 + 0 = 0$, $\mathbf{v}^{\mathsf T}\mathbf{w} = -4 + 0 + 0 + 3 = -1$. So $\mathbf{u} \perp \mathbf{v}$ and $\mathbf{u} \perp \mathbf{w}$, but $\mathbf{v}$ and $\mathbf{w}$ are not orthogonal.
>
> (b) $\lVert\mathbf{u}\rVert^2 = 1 + 4 + 4 + 0 = 9$, $\lVert\mathbf{v}\rVert^2 = 4 + 1 + 0 + 9 = 14$, and $\mathbf{u} + \mathbf{v} = (3, 1, 2, 3)$ has $\lVert\mathbf{u} + \mathbf{v}\rVert^2 = 9 + 1 + 4 + 9 = 23 = 9 + 14$. For the other pair, $\lVert\mathbf{w}\rVert^2 = 4 + 0 + 1 + 1 = 6$ and $\mathbf{v} + \mathbf{w} = (0, -1, 1, 4)$ has squared length $0 + 1 + 1 + 16 = 18$, while $\lVert\mathbf{v}\rVert^2 + \lVert\mathbf{w}\rVert^2 = 20$. The difference $18 - 20 = -2$ is exactly the cross term $2\,\mathbf{v}^{\mathsf T}\mathbf{w}$ from the proof of Theorem 8.1.
>
> (c) The vectors orthogonal to $\mathbf{u}$ and $\mathbf{v}$ form the nullspace of the matrix with rows $\mathbf{u}$ and $\mathbf{v}$. Elimination: row 2 minus 2 times row 1 is $(0, -5, -4, 3)$. With $x_3, x_4$ free: $x_3 = 1, x_4 = 0$ gives $x_2 = -\tfrac45$ and $x_1 = -2x_2 - 2x_3 = -\tfrac25$; $x_3 = 0, x_4 = 1$ gives $x_2 = \tfrac35$ and $x_1 = -\tfrac65$. Scaling by 5, a basis is $(-2, -4, 5, 0)$ and $(-6, 3, 0, 5)$. Check: $\mathbf{u}^{\mathsf T}(-2, -4, 5, 0) = -2 - 8 + 10 = 0$ and $\mathbf{v}^{\mathsf T}(-2, -4, 5, 0) = -4 + 4 + 0 + 0 = 0$; $\mathbf{u}^{\mathsf T}(-6, 3, 0, 5) = -6 + 6 = 0$ and $\mathbf{v}^{\mathsf T}(-6, 3, 0, 5) = -12 - 3 + 15 = 0$. The vector $\mathbf{w}$ is not in this subspace, since $\mathbf{v}^{\mathsf T}\mathbf{w} \neq 0$.

> **Solution 8.2**
>
> (a) Row 3 is row 1 plus row 2, and rows 1 and 2 are already in reduced form with pivots in columns 1 and 2. So $r = 2$, $R = \begin{bmatrix} 1 & 0 & 2 & 1\\ 0 & 1 & 1 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}$.
>
> Row space: $\mathbf{r}_1 = (1, 0, 2, 1)$, $\mathbf{r}_2 = (0, 1, 1, 1)$. Nullspace (free $x_3, x_4$): $(-2, -1, 1, 0)$ and $(-1, -1, 0, 1)$. Column space: the pivot columns $(1, 0, 1)$ and $(0, 1, 1)$. Left nullspace: row 1 + row 2 − row 3 = 0 gives $(1, 1, -1)$. Dimensions: $2 + 2 = 4$ and $2 + 1 = 3$.
>
> Checks in $\mathbf{R}^4$: $\mathbf{r}_1\cdot(-2, -1, 1, 0) = -2 + 0 + 2 + 0 = 0$, $\mathbf{r}_1\cdot(-1, -1, 0, 1) = -1 + 0 + 0 + 1 = 0$, $\mathbf{r}_2\cdot(-2, -1, 1, 0) = 0 - 1 + 1 + 0 = 0$, $\mathbf{r}_2\cdot(-1, -1, 0, 1) = 0 - 1 + 0 + 1 = 0$. In $\mathbf{R}^3$: $(1, 0, 1)\cdot(1, 1, -1) = 0$ and $(0, 1, 1)\cdot(1, 1, -1) = 0$.
>
> (b) Write $\mathbf{x}_r = c_1\mathbf{r}_1 + c_2\mathbf{r}_2$. Since $\mathbf{x}_n$ is orthogonal to $\mathbf{r}_1$ and $\mathbf{r}_2$, dotting $\mathbf{x} = \mathbf{x}_r + \mathbf{x}_n$ with them gives $\mathbf{r}_i^{\mathsf T}\mathbf{x} = \mathbf{r}_i^{\mathsf T}\mathbf{x}_r$. Here $\mathbf{r}_1^{\mathsf T}\mathbf{x} = 3 + 0 + 6 + 3 = 12$, $\mathbf{r}_2^{\mathsf T}\mathbf{x} = 0 + 3 + 3 + 3 = 9$, $\mathbf{r}_1^{\mathsf T}\mathbf{r}_1 = 6$, $\mathbf{r}_1^{\mathsf T}\mathbf{r}_2 = 3$, $\mathbf{r}_2^{\mathsf T}\mathbf{r}_2 = 3$, so $6c_1 + 3c_2 = 12$ and $3c_1 + 3c_2 = 9$. Subtracting, $3c_1 = 3$: $c_1 = 1$, $c_2 = 2$. (These are the normal equations of Section 8.7 for projecting $\mathbf{x}$ onto the row space.)
>
> So $\mathbf{x}_r = (1, 0, 2, 1) + 2(0, 1, 1, 1) = (1, 2, 4, 3)$ and $\mathbf{x}_n = \mathbf{x} - \mathbf{x}_r = (2, 1, -1, 0)$, which is minus the first special solution, so it is in the nullspace. Orthogonality: $2 + 2 - 4 + 0 = 0$. Finally $B\mathbf{x} = (3 + 6 + 3,\ 3 + 3 + 3,\ 3 + 3 + 9 + 6) = (12, 9, 21)$ and $B\mathbf{x}_r = (1 + 8 + 3,\ 2 + 4 + 3,\ 1 + 2 + 12 + 6) = (12, 9, 21)$.

> **Solution 8.3**
>
> (a) A rank 1 matrix of size 2 by 2 has all four subspaces of dimension 1, and the dimension counts $1 + 1 = 2$ hold automatically. What must be checked is orthogonality: $\mathbf{r}^{\mathsf T}\mathbf{n} = 0$ (row space against nullspace) and $\mathbf{c}^{\mathsf T}\mathbf{l} = 0$ (column space against left nullspace). In $\mathbf{R}^2$ those are also sufficient, because the orthogonal complement of a line in the plane is a single line.
>
> (b) $\mathbf{r}^{\mathsf T}\mathbf{n} = 2 - 2 = 0$ and $\mathbf{c}^{\mathsf T}\mathbf{l} = 3 - 3 = 0$. Take $A = \mathbf{c}\mathbf{r}^{\mathsf T} = \begin{bmatrix} 3 & 6\\ 1 & 2\end{bmatrix}$. Every column is a multiple of $\mathbf{c}$ (namely $1\mathbf{c}$ and $2\mathbf{c}$), every row is a multiple of $\mathbf{r}$ ($3\mathbf{r}$ and $1\mathbf{r}$), and $A\mathbf{n} = (6 - 6, 2 - 2) = \mathbf{0}$, $A^{\mathsf T}\mathbf{l} = (3 - 3, 6 - 6) = \mathbf{0}$. The nullspaces did not need separate checking: they are the orthogonal complements of the row and column spaces (Theorem 8.3).

> **Solution 8.4**
>
> (a) If $\mathbf{v}$ is in $\mathbf{V}$ and in $\mathbf{V}^{\perp}$, it is orthogonal to itself, so $\lVert\mathbf{v}\rVert^2 = \mathbf{v}^{\mathsf T}\mathbf{v} = 0$ and $\mathbf{v} = \mathbf{0}$.
>
> (b) Every $\mathbf{w}$ in $\mathbf{W}$ is orthogonal to every $\mathbf{v}$ in $\mathbf{V}$, which is the definition of $\mathbf{w}$ being in $\mathbf{V}^{\perp}$.
>
> (c) Every $\mathbf{v}$ in $\mathbf{V}$ is orthogonal to every vector of $\mathbf{V}^{\perp}$ (that is how $\mathbf{V}^{\perp}$ was defined), so $\mathbf{V} \subseteq (\mathbf{V}^{\perp})^{\perp}$. By the dimension formula of Section 8.4, if $\dim\mathbf{V} = k$ then $\dim\mathbf{V}^{\perp} = n - k$ and $\dim(\mathbf{V}^{\perp})^{\perp} = n - (n - k) = k$. A $k$-dimensional subspace inside a $k$-dimensional subspace is all of it, so $(\mathbf{V}^{\perp})^{\perp} = \mathbf{V}$.

> **Solution 8.5**
>
> (a) True. By Exercise 4(b), $\mathbf{T} \subseteq \mathbf{S}^{\perp}$, which has dimension $5 - 2 = 3$.
>
> (b) False. The vector $(0, 0, 1)$ lies in both planes and is not orthogonal to itself. (These are two walls of a room meeting along a vertical edge.)
>
> (c) False. In $\mathbf{R}^2$ take $\mathbf{x} = \mathbf{z} = (1, 0)$ and $\mathbf{y} = (0, 1)$: then $\mathbf{x} \perp \mathbf{y}$ and $\mathbf{y} \perp \mathbf{z}$, but $\mathbf{x}^{\mathsf T}\mathbf{z} = 1$.
>
> (d) True. $N(A) = \{\mathbf{0}\}$ means $n - r = 0$ and $N(A^{\mathsf T}) = \{\mathbf{0}\}$ means $m - r = 0$, so $m = r = n$.
>
> (e) False. The vector $\mathbf{p} = \mathbf{b}$ passes this test for every $\mathbf{b}$, since $\mathbf{b} - \mathbf{p} = \mathbf{0}$ is orthogonal to everything, but it is the projection only when $\mathbf{b}$ is in $C(A)$. One must also check that $\mathbf{p}$ is in $C(A)$ (Problem Set 5 makes the same point).

> **Solution 8.6**
>
> (a) $A = \begin{bmatrix} 1 & 2\\ 2 & 1\\ 1 & 1\end{bmatrix}$, $\mathbf{b} = (3, 0, 2)$. The equations $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ are $y_1 + 2y_2 + y_3 = 0$ and $2y_1 + y_2 + y_3 = 0$. Subtracting, $-y_1 + y_2 = 0$, so $y_2 = y_1$ and then $y_3 = -3y_1$: the left nullspace is the line through $\mathbf{y}_0 = (1, 1, -3)$. Then $\mathbf{y}_0^{\mathsf T}\mathbf{b} = 3 + 0 - 6 = -3$, so $\mathbf{y} = \mathbf{y}_0/(-3) = (-\tfrac13, -\tfrac13, 1)$ has $\mathbf{y}^{\mathsf T}\mathbf{b} = 1$.
>
> Combining the equations with these multipliers: the left sides give $-\tfrac13(x_1 + 2x_2) - \tfrac13(2x_1 + x_2) + (x_1 + x_2) = -x_1 - x_2 + x_1 + x_2 = 0$, and the right sides give $-1 - 0 + 2 = 1$. The system implies $0 = 1$.
>
> (b) Solvability requires $\mathbf{y}_0^{\mathsf T}\mathbf{b} = 3 + 0 - 3b_3 = 0$, so $b_3 = 1$. Then the second equation gives $x_2 = -2x_1$, the first becomes $x_1 - 4x_1 = 3$, so $x_1 = -1$ and $x_2 = 2$, and the third equation checks: $-1 + 2 = 1$.

> **Solution 8.7**
>
> (a) $\mathbf{a}^{\mathsf T}\mathbf{a} = 1 + 4 + 4 = 9$ and $P = \dfrac{\mathbf{a}\mathbf{a}^{\mathsf T}}{9} = \dfrac19\begin{bmatrix} 1 & -2 & 2\\ -2 & 4 & -4\\ 2 & -4 & 4\end{bmatrix}$.
>
> (b) $C(P)$ is the line through $\mathbf{a}$, with basis $(1, -2, 2)$. $N(P)$ is the plane perpendicular to $\mathbf{a}$, the plane $x - 2y + 2z = 0$, because $P\mathbf{v} = \mathbf{a}(\mathbf{a}^{\mathsf T}\mathbf{v})/9$ is zero exactly when $\mathbf{a}^{\mathsf T}\mathbf{v} = 0$. A basis: $(2, 1, 0)$ and $(-2, 0, 1)$ (check: $2 - 2 + 0 = 0$ and $-2 + 0 + 2 = 0$).
>
> (c) $P\mathbf{v} = \mathbf{v}$ exactly for the multiples of $\mathbf{a}$: such vectors are on the line, and conversely $P\mathbf{v}$ is always on the line, so $P\mathbf{v} = \mathbf{v}$ forces $\mathbf{v}$ onto it. $P\mathbf{v} = \mathbf{0}$ exactly for the plane $N(P)$. (In the language of Chapter 11 these are the eigenvectors of $P$, with eigenvalues 1 and 0, which is how Exam 2 phrases the question.) The diagonal adds up to $\tfrac{1 + 4 + 4}{9} = 1$.
>
> (d) $\mathbf{a}^{\mathsf T}\mathbf{b} = 1 - 2 + 2 = 1$, so $\mathbf{p} = \tfrac19(1, -2, 2)$ and $\mathbf{e} = (\tfrac89, \tfrac{11}{9}, \tfrac79)$, with $\mathbf{a}^{\mathsf T}\mathbf{e} = \tfrac{8 - 22 + 14}{9} = 0$.

> **Solution 8.8**
>
> $A = \begin{bmatrix} 1 & 0\\ 2 & 1\\ 0 & 1\end{bmatrix}$, $A^{\mathsf T}A = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$, $A^{\mathsf T}\mathbf{b} = (1 + 2 + 0,\ 0 + 1 + 3) = (3, 4)$.
>
> Normal equations: $5\hat{x}_1 + 2\hat{x}_2 = 3$ and $2\hat{x}_1 + 2\hat{x}_2 = 4$. Subtracting, $3\hat{x}_1 = -1$, so $\hat{x}_1 = -\tfrac13$ and $\hat{x}_2 = \tfrac{4 + 2/3}{2} = \tfrac73$.
>
> $\mathbf{p} = -\tfrac13(1, 2, 0) + \tfrac73(0, 1, 1) = (-\tfrac13, \tfrac53, \tfrac73)$ and $\mathbf{e} = (1, 1, 3) - \mathbf{p} = (\tfrac43, -\tfrac23, \tfrac23)$. Checks: $\mathbf{a}_1^{\mathsf T}\mathbf{e} = \tfrac43 - \tfrac43 + 0 = 0$, $\mathbf{a}_2^{\mathsf T}\mathbf{e} = 0 - \tfrac23 + \tfrac23 = 0$.
>
> $(A^{\mathsf T}A)^{-1} = \tfrac16\begin{bmatrix} 2 & -2\\ -2 & 5\end{bmatrix}$ and $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T} = \dfrac16\begin{bmatrix} 2 & 2 & -2\\ 2 & 5 & 1\\ -2 & 1 & 5\end{bmatrix}$; then $P\mathbf{b} = \tfrac16(2 + 2 - 6,\ 2 + 5 + 3,\ -2 + 1 + 15) = (-\tfrac13, \tfrac53, \tfrac73)$.
>
> The normal vector $\mathbf{n} = (2, -1, 1)$ is orthogonal to both columns ($2 - 2 + 0 = 0$, $0 - 1 + 1 = 0$) and $\mathbf{n}^{\mathsf T}\mathbf{n} = 6$, so the projection onto its line is $\dfrac{\mathbf{n}\mathbf{n}^{\mathsf T}}{6} = \dfrac16\begin{bmatrix} 4 & -2 & 2\\ -2 & 1 & -1\\ 2 & -1 & 1\end{bmatrix}$, which is exactly $I - P$ (for example $1 - \tfrac26 = \tfrac46$ and $0 - \tfrac26 = -\tfrac26$). Also $\mathbf{e} = \tfrac23\mathbf{n}$.

> **Solution 8.9**
>
> (a) $(I - P)^2 = I - IP - PI + P^2 = I - 2P + P = I - P$.
>
> (b) $(I - P)^{\mathsf T} = I^{\mathsf T} - P^{\mathsf T} = I - P$, and $P(I - P) = P - P^2 = 0$, $(I - P)P = P - P^2 = 0$.
>
> (c) For every $\mathbf{b}$, $A^{\mathsf T}(I - P)\mathbf{b} = A^{\mathsf T}\mathbf{b} - A^{\mathsf T}A(A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf{b} = A^{\mathsf T}\mathbf{b} - A^{\mathsf T}\mathbf{b} = \mathbf{0}$, so $C(I - P) \subseteq N(A^{\mathsf T})$. Conversely, if $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ then $P\mathbf{y} = \mathbf{0}$ and $\mathbf{y} = (I - P)\mathbf{y}$ is in $C(I - P)$. For the nullspace: $(I - P)\mathbf{b} = \mathbf{0}$ means $P\mathbf{b} = \mathbf{b}$, which puts $\mathbf{b}$ in $C(P) \subseteq C(A)$ (every $P\mathbf{b} = A\hat{\mathbf{x}}$); and every $\mathbf{b}$ in $C(A)$ has $P\mathbf{b} = \mathbf{b}$ by Theorem 8.8. So $N(I - P) = C(A)$: projecting onto the left nullspace kills exactly the column space.

> **Solution 8.10**
>
> (a) A vector of $C(P)$ has the form $P\mathbf{c}$. Then $(P\mathbf{c})^{\mathsf T}(\mathbf{b} - P\mathbf{b}) = \mathbf{c}^{\mathsf T}P^{\mathsf T}(I - P)\mathbf{b} = \mathbf{c}^{\mathsf T}(P - P^2)\mathbf{b} = 0$, using $P^{\mathsf T} = P$ and then $P^2 = P$.
>
> (b) For any vector $P\mathbf{c}$ of $C(P)$, $\mathbf{b} - P\mathbf{c} = (\mathbf{b} - P\mathbf{b}) + (P\mathbf{b} - P\mathbf{c})$, where the second piece is in $C(P)$ and so is orthogonal to the first by (a). By Pythagoras, $\lVert\mathbf{b} - P\mathbf{c}\rVert^2 = \lVert\mathbf{b} - P\mathbf{b}\rVert^2 + \lVert P\mathbf{b} - P\mathbf{c}\rVert^2 \ge \lVert\mathbf{b} - P\mathbf{b}\rVert^2$. So $P\mathbf{b}$ is the closest point. (Together with Theorem 8.8 this says: the projection matrices are exactly the symmetric matrices with $P^2 = P$.)
>
> (c) $P^2 = \begin{bmatrix} 1 & 1\\ 0 & 0\end{bmatrix}\begin{bmatrix} 1 & 1\\ 0 & 0\end{bmatrix} = \begin{bmatrix} 1 & 1\\ 0 & 0\end{bmatrix} = P$, and $C(P)$ is the $x$-axis. For $\mathbf{b} = (0, 1)$, $P\mathbf{b} = (1, 0)$, but the closest point of the $x$-axis to $(0, 1)$ is $(0, 0)$, and $\mathbf{b} - P\mathbf{b} = (-1, 1)$ is not perpendicular to the axis. This $P$ moves each point $(x, y)$ to $(x + y, 0)$, along lines parallel to $(1, -1)$: it is an *oblique* projection, like a shadow cast by slanting sunlight (Section 8.6).

> **Solution 8.11**
>
> (a) $A^{\mathsf T}A = \begin{bmatrix} 9 & -9\\ -9 & 9\end{bmatrix}$ (entries $1 + 4 + 4$ and $-1 - 4 - 4$) and $A^{\mathsf T}\mathbf{b} = (1 + 0 + 8,\ -1 - 0 - 8) = (9, -9)$. The normal equations are $9\hat{x}_1 - 9\hat{x}_2 = 9$ and $-9\hat{x}_1 + 9\hat{x}_2 = -9$, the same equation twice. The determinant $81 - 81 = 0$: $A^{\mathsf T}A$ is singular, because the columns of $A$ are dependent (column 2 = −column 1), exactly as Theorem 8.6 says.
>
> (b) $\hat{x}_1 - \hat{x}_2 = 1$: all solutions are $\hat{\mathbf{x}} = (1, 0) + c(1, 1)$, a particular solution plus the nullspace of $A$.
>
> (c) $A\hat{\mathbf{x}} = (\hat{x}_1 - \hat{x}_2)(1, 2, 2) = (1, 2, 2)$ for every solution, so $\mathbf{p} = (1, 2, 2)$, the projection of $\mathbf{b}$ onto the line through $(1, 2, 2)$, which is the column space (check: $(1, 2, 2)^{\mathsf T}\mathbf{b}/9 = 9/9 = 1$). The error is $\mathbf{e} = (0, -2, 2)$, and $(1, 2, 2)^{\mathsf T}\mathbf{e} = 0 - 4 + 4 = 0$.
>
> (d) Every error lies in $N(A^{\mathsf T})$, and every vector of $N(A^{\mathsf T})$ is the error for some $\mathbf{b}$ (choose $\mathbf{b}$ in $N(A^{\mathsf T})$; then $\mathbf{p} = \mathbf{0}$ and $\mathbf{e} = \mathbf{b}$). So the vectors perpendicular to every possible error are those perpendicular to all of $N(A^{\mathsf T})$, which is the column space $C(A)$ (Theorem 8.3).

> **Solution 8.12**
>
> Here $m = 5$, $\sum t_i = 0$, $\sum t_i^2 = 4 + 1 + 0 + 1 + 4 = 10$, $\sum b_i = 8$ and $\sum t_ib_i = 0 - 1 + 0 + 2 + 8 = 9$. The normal equations are $5\hat{C} = 8$ and $10\hat{D} = 9$, so $\hat{C} = \tfrac85$, $\hat{D} = \tfrac{9}{10}$, and the line is $b = 1.6 + 0.9t$.
>
> Heights on the line at $t = -2, -1, 0, 1, 2$: $-0.2, 0.7, 1.6, 2.5, 3.4$. Errors: $\mathbf{e} = (0.2, 0.3, -0.6, -0.5, 0.6)$. Checks: $\sum e_i = 0.2 + 0.3 - 0.6 - 0.5 + 0.6 = 0$ and $\sum t_ie_i = -0.4 - 0.3 + 0 - 0.5 + 1.2 = 0$. Sum of squares: $0.04 + 0.09 + 0.36 + 0.25 + 0.36 = 1.1$.
>
> $A^{\mathsf T}A$ is diagonal because its off-diagonal entry is $\sum t_i = 0$: the times are centred at zero, so the column of times is *orthogonal* to the column of ones. Then the two unknowns decouple: $\hat{C}$ is the average of the $b_i$ and $\hat{D} = \sum t_ib_i/\sum t_i^2$. Chapter 9 makes this the general strategy. At $t = 3$ the line predicts $1.6 + 2.7 = 4.3$.

> **Solution 8.13**
>
> Now $A$ is the single column $\mathbf{t} = (0, 1, 2, 3)$, so this is a projection onto a line: $\hat{D} = \dfrac{\mathbf{t}^{\mathsf T}\mathbf{b}}{\mathbf{t}^{\mathsf T}\mathbf{t}} = \dfrac{0 + 1 + 4 + 12}{0 + 1 + 4 + 9} = \dfrac{17}{14} \approx 1.214$.
>
> Errors: $\mathbf{e} = \mathbf{b} - \tfrac{17}{14}\mathbf{t} = (1,\ 1 - \tfrac{17}{14},\ 2 - \tfrac{34}{14},\ 4 - \tfrac{51}{14}) = (1, -\tfrac{3}{14}, -\tfrac{6}{14}, \tfrac{5}{14})$. Sum of squares: $1 + \tfrac{9 + 36 + 25}{196} = 1 + \tfrac{70}{196} = \tfrac{19}{14} \approx 1.357$, larger than the value 1 for $b = \tfrac12 + t$. It must be at least as large: the lines through the origin are some of the lines, so the best of them cannot beat the best of all (in vector terms, the line through $\mathbf{t}$ lies inside the plane $C(A)$ of Worked example 8.5).
>
> $\sum t_ie_i = 0 - \tfrac{3}{14} - \tfrac{12}{14} + \tfrac{15}{14} = 0$ still holds, because $\mathbf{e}$ is perpendicular to the one column $\mathbf{t}$. But $\sum e_i = 1 - \tfrac{3}{14} - \tfrac{6}{14} + \tfrac{5}{14} = \tfrac57 \neq 0$: without the column of ones in $A$ there is no reason for the errors to balance.

> **Solution 8.14**
>
> (a) $A = \begin{bmatrix} 1 & -2 & 4\\ 1 & -1 & 1\\ 1 & 0 & 0\\ 1 & 1 & 1\\ 1 & 2 & 4\end{bmatrix}$. Try $\mathbf{y} = (-1, 3, -3, 1, 0)$, the pattern of third differences. Against the columns: $-1 + 3 - 3 + 1 + 0 = 0$, $2 - 3 + 0 + 1 + 0 = 0$, $-4 + 3 + 0 + 1 + 0 = 0$. So $A^{\mathsf T}\mathbf{y} = \mathbf{0}$. But $\mathbf{y}^{\mathsf T}\mathbf{b} = 0 + 3 - 3 + 2 + 0 = 2 \neq 0$, so by Theorem 8.5 no parabola fits exactly: the combination $-$(equation 1) $+ 3$(equation 2) $- 3$(equation 3) $+$ (equation 4) reads $0 = 2$.
>
> (b) Because the times are symmetric about zero, $\sum t_i = \sum t_i^3 = 0$, and $A^{\mathsf T}A = \begin{bmatrix} 5 & 0 & 10\\ 0 & 10 & 0\\ 10 & 0 & 34\end{bmatrix}$ (using $\sum t_i^2 = 10$, $\sum t_i^4 = 16 + 1 + 0 + 1 + 16 = 34$), while $A^{\mathsf T}\mathbf{b} = (8, 9, 19)$ (with $\sum t_i^2b_i = 0 + 1 + 0 + 2 + 16 = 19$). The middle equation gives $\hat{D} = \tfrac{9}{10}$. The other two are $5\hat{C} + 10\hat{E} = 8$ and $10\hat{C} + 34\hat{E} = 19$; subtracting twice the first from the second gives $14\hat{E} = 3$, so $\hat{E} = \tfrac{3}{14}$, and then $5\hat{C} = 8 - \tfrac{30}{14} = \tfrac{82}{14}$, so $\hat{C} = \tfrac{41}{35}$. The best parabola is $b = \tfrac{41}{35} + \tfrac{9}{10}t + \tfrac{3}{14}t^2$.
>
> (c) The errors are $\mathbf{e} = \tfrac{1}{35}(-8, 18, -6, -10, 6)$ (for example at $t = 0$: $1 - \tfrac{41}{35} = -\tfrac{6}{35}$), with $\sum e_i = 0$ and sum of squares $\tfrac{64 + 324 + 36 + 100 + 36}{1225} = \tfrac{560}{1225} = \tfrac{16}{35} \approx 0.457$, less than the line's 1.1, as it must be.

> **Solution 8.15**
>
> The equations $C + Dx_i + Ey_i = b_i$ at the four corners give $A = \begin{bmatrix} 1 & 1 & 1\\ 1 & -1 & 1\\ 1 & -1 & -1\\ 1 & 1 & -1\end{bmatrix}$. Its three columns are orthogonal, each with squared length 4, so $A^{\mathsf T}A = 4I$. And $A^{\mathsf T}\mathbf{b} = (5 + 1 + 0 + 2,\ 5 - 1 - 0 + 2,\ 5 + 1 - 0 - 2) = (8, 6, 4)$. So $\hat{C} = 2$, $\hat{D} = \tfrac32$, $\hat{E} = 1$: the plane $b = 2 + \tfrac32x + y$.
>
> At the centre the plane's value is $\hat{C} = 2$, and the average height is $\tfrac{5 + 1 + 0 + 2}{4} = 2$. (In general the first normal equation is $4C + D\sum x_i + E\sum y_i = \sum b_i$, and for corners placed symmetrically about the centre $\sum x_i = \sum y_i = 0$.)
>
> Plane values at the corners: $4.5, 1.5, -0.5, 2.5$, so $\mathbf{e} = (0.5, -0.5, 0.5, -0.5)$, with sum of squares 1. This is $\tfrac12$ times the values of $xy$ at the corners, $(1, -1, 1, -1)$: a twist of the surface that no plane can follow, and which is orthogonal to all three columns.

> **Solution 8.16**
>
> (a) Every vector $A^{\mathsf T}A\mathbf{x} = A^{\mathsf T}(A\mathbf{x})$ is $A^{\mathsf T}$ times something, so $C(A^{\mathsf T}A) \subseteq C(A^{\mathsf T})$. Both have dimension $r$: the rank of $A^{\mathsf T}A$ is $r$ by Theorem 8.6, and the rank of $A^{\mathsf T}$ is $r$ (Chapter 6). A subspace inside another of the same dimension equals it.
>
> (b) $A^{\mathsf T}\mathbf{b}$ is in $C(A^{\mathsf T}) = C(A^{\mathsf T}A)$, so it equals $A^{\mathsf T}A\hat{\mathbf{x}}$ for some $\hat{\mathbf{x}}$. (Solution 8.11 is an example with dependent columns.)
>
> (c) Write $S = A^{\mathsf T}A$ (symmetric) and $\mathbf{c} = A^{\mathsf T}\mathbf{b}$. Then $\mathbf{x}^{\mathsf T}S\mathbf{x} = \sum_{i, j} s_{ij}x_ix_j$. Differentiating with respect to $x_k$, the terms with $i = k$ give $\sum_j s_{kj}x_j$ and the terms with $j = k$ give $\sum_i s_{ik}x_i$; by symmetry both equal $(S\mathbf{x})_k$, so the derivative is $2(S\mathbf{x})_k$. Also $2\,\mathbf{x}^{\mathsf T}\mathbf{c} = 2\sum_i c_ix_i$ has derivative $2c_k$, and $\mathbf{b}^{\mathsf T}\mathbf{b}$ is a constant. Together the partial derivatives form $2S\mathbf{x} - 2\mathbf{c} = 2A^{\mathsf T}A\mathbf{x} - 2A^{\mathsf T}\mathbf{b}$. For Worked example 8.5 this is $2(4C + 6D - 8,\ 6C + 14D - 17)$, matching $\partial E/\partial C = 8C + 12D - 16$ and $\partial E/\partial D = 12C + 28D - 34$.

> **Solution 8.17**
>
> (a) $(A^{\mathsf T}A)^{-1} = \tfrac{1}{20}\begin{bmatrix} 14 & -6\\ -6 & 4\end{bmatrix}$ (the determinant is $56 - 36 = 20$), and $M = (A^{\mathsf T}A)^{-1}A^{\mathsf T} = \tfrac{1}{20}\begin{bmatrix} 14 & 8 & 2 & -4\\ -6 & -2 & 2 & 6\end{bmatrix}$. Check: $M\mathbf{b} = \tfrac{1}{20}(14 + 8 + 4 - 16,\ -6 - 2 + 4 + 24) = \tfrac{1}{20}(10, 20) = (\tfrac12, 1)$. Since $\hat{\mathbf{x}} = M\mathbf{b}$ is linear in $\mathbf{b}$, changing $b_4$ by $\delta$ changes $(\hat{C}, \hat{D})$ by $\delta$ times the fourth column of $M$: $\Delta\hat{C} = -\tfrac15\delta$ and $\Delta\hat{D} = \tfrac{3}{10}\delta$.
>
> (b) With $\delta = 4$: $\hat{C} = \tfrac12 - \tfrac45 = -\tfrac{3}{10}$ and $\hat{D} = 1 + \tfrac65 = \tfrac{11}{5}$, the line $b = -0.3 + 2.2t$. Its heights are $-0.3, 1.9, 4.1, 6.3$, so for the data $(1, 1, 2, 8)$ the errors are $(1.3, -0.9, -2.1, 1.7)$, adding to zero, with sum of squares $1.69 + 0.81 + 4.41 + 2.89 = 9.8$. One bad number more than doubled the slope. Notice that the largest error is now at $t = 2$, not at the bad point: the line has been dragged toward the outlier, which partly hides it. That is why statisticians look for outliers before fitting rather than only afterwards.
>
> (c) The second row of $M$ gives the influence of each $b_i$ on the slope: $\tfrac{1}{20}(-6, -2, 2, 6) = (-0.3, -0.1, 0.1, 0.3)$. The two end points, $t = 0$ and $t = 3$, have the most influence, three times as much as the middle points. (These numbers are $(t_i - \bar{t})/\sum_j(t_j - \bar{t})^2$ with $\bar{t} = 1.5$ and $\sum_j(t_j - \bar{t})^2 = 5$; points far from the centre act on the slope with a long lever.)

## 8.11 Summary

Two vectors are orthogonal when $\mathbf{x}^{\mathsf T}\mathbf{y} = 0$, which is exactly when Pythagoras' theorem holds for them. Two subspaces are orthogonal when every vector of one is orthogonal to every vector of the other. The four fundamental subspaces come in two orthogonal pairs, and more: the nullspace is the orthogonal complement of the row space in $\mathbf{R}^n$, and the left nullspace is the orthogonal complement of the column space in $\mathbf{R}^m$. That is the second part of the fundamental theorem of linear algebra. It gives a new test for solvability: $A\mathbf{x} = \mathbf{b}$ can be solved exactly when $\mathbf{b}$ is orthogonal to every $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$.

When there is no solution, the best we can do is to replace $\mathbf{b}$ by its projection $\mathbf{p}$ onto the column space, the closest point, characterised by an error $\mathbf{e} = \mathbf{b} - \mathbf{p}$ perpendicular to the column space. That condition is the normal equations $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$, which have a unique solution when the columns of $A$ are independent. Fitting a line, a parabola or a plane to data by least squares is this projection, with the columns of $A$ holding the model's functions at the data points.

- $\mathbf{x} \perp \mathbf{y}$ ⇔ $\mathbf{x}^{\mathsf T}\mathbf{y} = 0$ ⇔ $\lVert\mathbf{x} + \mathbf{y}\rVert^2 = \lVert\mathbf{x}\rVert^2 + \lVert\mathbf{y}\rVert^2$.
- $N(A) = C(A^{\mathsf T})^{\perp}$ and $N(A^{\mathsf T}) = C(A)^{\perp}$; $\dim\mathbf{V} + \dim\mathbf{V}^{\perp} = n$; every $\mathbf{x} = \mathbf{x}_r + \mathbf{x}_n$ uniquely, and $A\mathbf{x} = A\mathbf{x}_r$.
- $A\mathbf{x} = \mathbf{b}$ is solvable ⇔ $\mathbf{y}^{\mathsf T}\mathbf{b} = 0$ for all $\mathbf{y}$ in $N(A^{\mathsf T})$ (Fredholm's alternative).
- $N(A^{\mathsf T}A) = N(A)$: $A^{\mathsf T}A$ is invertible ⇔ the columns of $A$ are independent.
- Line: $\hat{x} = \mathbf{a}^{\mathsf T}\mathbf{b}/\mathbf{a}^{\mathsf T}\mathbf{a}$, $\mathbf{p} = \hat{x}\mathbf{a}$, $P = \mathbf{a}\mathbf{a}^{\mathsf T}/\mathbf{a}^{\mathsf T}\mathbf{a}$.
- Subspace: $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$, $\mathbf{p} = A\hat{\mathbf{x}}$, $P = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$; $P^{\mathsf T} = P$, $P^2 = P$, and $I - P$ projects onto $N(A^{\mathsf T})$.
- Least squares: $\hat{\mathbf{x}}$ minimises $\lVert A\mathbf{x} - \mathbf{b}\rVert^2$ ⇔ $A^{\mathsf T}A\hat{\mathbf{x}} = A^{\mathsf T}\mathbf{b}$; for a line the errors add to zero and the line passes through $(\bar{t}, \bar{b})$; squares make outliers powerful.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 14 (video transcript): orthogonal vectors and the test $\mathbf{x}^{\mathsf T}\mathbf{y} = 0$ from Pythagoras; the zero vector; orthogonal subspaces and the blackboard-and-floor example; the row space orthogonal to the nullspace and the column space to the left nullspace; orthogonal complements and the dimension count; the fundamental theorem, part 2; the problem of solving $A\mathbf{x} = \mathbf{b}$ without a solution (satellite, pulse rate); $A^{\mathsf T}A$, its symmetry, its rank, and invertibility exactly for independent columns.
- 18.06 Lecture 15 (video transcript): projection onto a line, the three formulas for $\hat{x}$, $\mathbf{p}$ and $P$, the effect of rescaling $\mathbf{a}$ and $\mathbf{b}$, rank, symmetry and $P^2 = P$; projection onto a subspace through the error condition $A^{\mathsf T}(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}$; the forbidden splitting of $(A^{\mathsf T}A)^{-1}$ and the square invertible case; the setting up of a least squares line fit.
- 18.06 Lecture 16 (video transcript): the two extreme cases of $P\mathbf{b}$; $I - P$; least squares as minimising a sum of squared vertical errors; the two pictures; regression and outliers; the normal equations and the calculus derivation; the proof that $A^{\mathsf T}A$ is invertible for independent columns; orthonormal columns as a preview.
- 18.06 Problem Set 5 solutions: Section 4.1 problem 7 (Fredholm's alternative), adapted in Exercise 6; problem 9 (the orthogonality proof that $N(A^{\mathsf T}A) = N(A)$), used in Section 8.5; problem 32 (bases for the four subspaces of a 2 by 2 matrix), adapted in Exercise 3; problem 33 (checking orthogonality on bases), used in Section 8.3; Section 4.2 problem 17 ($I - P$), adapted in Exercise 9; problem 31 (testing a claimed projection), used in Section 8.7 and Exercise 5.
- 18.06 Problem Set 6 solutions: Section 4.3 problem 4 (the calculus check of the normal equations, mirrored in Worked example 8.5), problem 7 (the best line through the origin), adapted in Exercise 13, problem 9 (the best parabola), adapted in Exercise 14, and problem 26 (the best plane over a square), adapted in Exercise 15.
- 18.06 Exam 2 (Quiz 2, April 7, 2010) and its solutions: Problem 1 (projection onto a line, its column space, nullspace and diagonal), adapted in Exercise 7; Problem 2(a) (the equation for $\hat{\mathbf{x}}$, the vectors perpendicular to the error, dependent columns), adapted in Exercise 11. Problems 2(b) and 2(c) are used in Chapter 9.
- ZoomNotes for Linear Algebra (Gilbert Strang), Sections 4.1 "Orthogonality of the Four Subspaces", 4.2 "Projections onto Subspaces" and 4.3 "Least Squares Approximations": the two walls of a room, $\mathbf{x} = \mathbf{x}_{\text{row}} + \mathbf{x}_{\text{null}}$, and the expansion $E = \mathbf{x}^{\mathsf T}A^{\mathsf T}A\mathbf{x} - 2\mathbf{x}^{\mathsf T}A^{\mathsf T}\mathbf{b} + \mathbf{b}^{\mathsf T}\mathbf{b}$.
- Author-created material, not from the course: every numerical example and exercise other than those marked as adapted, including the pulse readings, the four data points of Worked example 8.5 and the ratings example (continuing Chapter 7); the proofs as written of Theorems 8.3, 8.4, 8.7 and 8.9; the dimension formula $\dim\mathbf{V} + \dim\mathbf{V}^{\perp} = n$ via a basis matrix; the shadow and spring analogies; the identity $m\sum t_i^2 - (\sum t_i)^2 = \sum_{i < j}(t_i - t_j)^2$; the influence analysis of Exercise 17; and the passages marked "Beyond the course" (Tellegen's theorem, weighted least squares).
