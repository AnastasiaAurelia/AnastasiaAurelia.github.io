## 4.1 Which right-hand sides can be reached?

Chapters 2 and 3 solved square systems with exactly one solution. Real problems are rarely so polite. Here is a small one that already breaks the old methods.

A laboratory measures the temperature of a sample at four equally spaced moments, $t = 0, 1, 2, 3$ minutes, and records the four readings as a vector $\mathbf{b} = (b_1, b_2, b_3, b_4)$. The analyst wants to describe the readings by a formula. She has two clocks: the first was started at $t = 0$, and the second was started one minute earlier, so it shows $t + 1$. Not noticing that the two clocks carry the same information, she proposes the model

$$
\text{reading at time } t = x_1 + x_2\,t + x_3\,(t + 1),
$$

with three unknown coefficients $x_1, x_2, x_3$. Writing the model down at the four times gives four equations in three unknowns:

$$
\begin{aligned}
x_1 + 0x_2 + 1x_3 &= b_1\\
x_1 + 1x_2 + 2x_3 &= b_2\\
x_1 + 2x_2 + 3x_3 &= b_3\\
x_1 + 3x_2 + 4x_3 &= b_4
\end{aligned}
\qquad\text{that is}\qquad
A\mathbf{x} = \mathbf{b}, \quad A = \begin{bmatrix} 1 & 0 & 1\\ 1 & 1 & 2\\ 1 & 2 & 3\\ 1 & 3 & 4\end{bmatrix}.
$$

Two questions matter to her, and neither can be answered with the tools of Chapters 2 and 3, because $A$ is not square.

- **Which readings can the model reproduce exactly?** For most vectors $\mathbf{b}$ in $\mathbf{R}^4$ there is no solution at all: four equations in three unknowns are too many. But some $\mathbf{b}$ certainly work. Which ones?
- **When it works, how many coefficient vectors $\mathbf{x}$ do the job?** If $(x_1, x_2, x_3)$ fits the data, is it the only fit, or can other coefficients fit equally well?

In Lecture 6 of 18.06, faced with a matrix of exactly this shape, Strang concedes that anybody would say you cannot usually solve four equations with only three unknowns, and then adds that "sometimes you can". This chapter builds the language that says precisely *when*. The set of good right-hand sides $\mathbf{b}$ will turn out to be a *subspace* of $\mathbf{R}^4$ called the **column space** of $A$. The set of coefficient vectors $\mathbf{x}$ that produce zero will be a subspace of $\mathbf{R}^3$ called the **nullspace** of $A$, and it measures how far the solution is from being unique. By Section 4.5 we will know both sets for the laboratory model completely.

First we need the general idea. Linear algebra only ever does two things to vectors: it adds them and it multiplies them by numbers. A *vector space* is a collection of objects in which those two operations can always be carried out without leaving the collection. A helpful picture is a club with one strict rule: whatever you build from members by adding and scaling is again a member. The picture breaks in one important way. A real club can be small and finite. A vector space that contains even one nonzero vector $\mathbf{v}$ must contain $2\mathbf{v}$, $3\mathbf{v}$, $1000\mathbf{v}$ and $-\mathbf{v}$: it is infinite and stretches without end in both directions. The only exception is the tiny space consisting of the zero vector alone.

## 4.2 Vector spaces

### The two operations, and staying inside

Lecture 5 opens the subject with the space everybody already knows, $\mathbf{R}^2$: all vectors with two real components, such as $(3, 2)$, $(0, 0)$ or $(\pi, e)$. Add any two of them, component by component, and you get another vector with two real components. Multiply any of them by any real number, and again you stay in $\mathbf{R}^2$. In Strang's words, the space is *closed* under these operations. Since every linear combination $c\mathbf{v} + d\mathbf{w}$ is built from one scalar multiplication each and one addition, closure under the two operations is the same as closure under linear combinations.

Chapter 1 listed eight rules that addition and scalar multiplication obey in $\mathbf{R}^n$ (Section 1.2): $\mathbf{v} + \mathbf{w} = \mathbf{w} + \mathbf{v}$, the grouping rule for sums, the two distributive laws, $c(d\mathbf{v}) = (cd)\mathbf{v}$, the zero vector, the negative $-\mathbf{v}$, and $1\mathbf{v} = \mathbf{v}$. A vector space is any collection where the operations are defined, stay inside, and obey those rules.

**Definition.** A (real) **vector space** is a set $V$ of objects, called vectors, together with two operations: addition, which turns any $\mathbf{v}, \mathbf{w}$ in $V$ into a vector $\mathbf{v} + \mathbf{w}$ *in $V$*, and scalar multiplication, which turns any real number $c$ and any $\mathbf{v}$ in $V$ into a vector $c\mathbf{v}$ *in $V$*. The two operations must satisfy the eight rules of Section 1.2 for all vectors $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $V$ and all real numbers $c, d$. In particular $V$ contains a vector $\mathbf{0}$ with $\mathbf{v} + \mathbf{0} = \mathbf{v}$ for every $\mathbf{v}$, and every $\mathbf{v}$ has a negative $-\mathbf{v}$ with $\mathbf{v} + (-\mathbf{v}) = \mathbf{0}$.

The words *in $V$* carry the weight. As Strang puts it in Lecture 5, the eight rules are rarely in doubt; what has to be checked is whether the additions and multiplications keep us inside the set.

### Examples

- $\mathbf{R}^n$, all column vectors with $n$ real components, for every $n = 1, 2, 3, \ldots$. This is the main example. Strang insists on keeping the spaces apart: $(3, 2, 0)$ is a vector in $\mathbf{R}^3$, not in $\mathbf{R}^2$, even though its last component is zero.
- The **zero vector space** $\mathbf{Z}$, which contains only the vector $\mathbf{0}$. It satisfies every rule: $\mathbf{0} + \mathbf{0} = \mathbf{0}$ and $c\mathbf{0} = \mathbf{0}$ for every $c$, so neither operation can take us outside.
- The space $\mathbf{M}$ of all 2 by 2 matrices (or all $m$ by $n$ matrices). Matrices of the same size can be added and multiplied by numbers entry by entry, and the eight rules hold because they hold for each entry. For the purposes of the vector space we simply ignore the fact that matrices can also be multiplied by each other.
- The space $\mathbf{F}$ of all real functions $f(x)$ defined for every real $x$. The sum of two functions is the function $(f + g)(x) = f(x) + g(x)$, and $(cf)(x) = c\,f(x)$. The zero vector is the zero function, $f(x) = 0$ for every $x$.

Section 4.7 returns to matrices and functions. Until then our vectors are columns of numbers.

### Every vector space contains the zero vector

The definition demands a zero vector. Something stronger is true, and it is the property we will use most: multiplying *any* vector by the number zero produces the zero vector.

> **Theorem 4.1 (zero times a vector)**
>
> In every vector space, $0\,\mathbf{v} = \mathbf{0}$ for every vector $\mathbf{v}$. Consequently, any collection that contains at least one vector and is closed under scalar multiplication contains $\mathbf{0}$.

**Proof.** In $\mathbf{R}^n$ this is clear component by component, but the proof below uses only the eight rules, so it works in every vector space. Let $\mathbf{u} = 0\,\mathbf{v}$. Since $0 = 0 + 0$ as numbers, the rule $(c + d)\mathbf{v} = c\mathbf{v} + d\mathbf{v}$ gives

$$
\mathbf{u} = (0 + 0)\,\mathbf{v} = 0\,\mathbf{v} + 0\,\mathbf{v} = \mathbf{u} + \mathbf{u}.
$$

Add the negative $-\mathbf{u}$ to both sides and regroup with the grouping rule:

$$
\mathbf{0} = \mathbf{u} + (-\mathbf{u}) = (\mathbf{u} + \mathbf{u}) + (-\mathbf{u}) = \mathbf{u} + \big(\mathbf{u} + (-\mathbf{u})\big) = \mathbf{u} + \mathbf{0} = \mathbf{u}.
$$

So $0\,\mathbf{v} = \mathbf{u} = \mathbf{0}$. For the second statement, if $\mathbf{v}$ is in the collection, closure under scalar multiplication puts $0\,\mathbf{v} = \mathbf{0}$ in the collection too. ∎

A numerical sanity check in the matrix space $\mathbf{M}$: $0\begin{bmatrix} 3 & -1\\ 2 & 5\end{bmatrix} = \begin{bmatrix} 0 & 0\\ 0 & 0\end{bmatrix}$, the zero matrix, which is the zero vector of $\mathbf{M}$. Lecture 5 makes the same point with a picture: take the vector $(3, 2)$, multiply it by zero, or add it to its opposite $(-3, -2)$, and you land on the origin. A vector space has no way to avoid containing it.

### Sets that are not vector spaces

The fastest way to understand closure is to watch it fail. Each of the following sets lives inside $\mathbf{R}^2$, uses the ordinary operations, and breaks the definition.

- **The punctured plane**, $\mathbf{R}^2$ with the origin removed. Lecture 5 calls removing the origin "awful": $0\cdot(3, 2) = (0, 0)$ must be in the set and is not.
- **The first quadrant**, all $(x, y)$ with $x \ge 0$ and $y \ge 0$. This is Lecture 5's example. Adding is safe: two vectors with nonnegative components have a sum with nonnegative components. Multiplying by negative numbers is not: $(3, 2)$ is in the set but $-5\cdot(3, 2) = (-15, -10)$ is not.
- **A line that misses the origin**, such as all $(x, y)$ with $y = x + 1$. It does not contain $(0, 0)$, so by Theorem 4.1 it cannot be a vector space.
- **The integer points**, all $(x, y)$ with whole-number components. Sums of integer points are integer points, but $\tfrac12(1, 0) = (\tfrac12, 0)$ is not one.
- **Two crossing lines**, the union of the $x$-axis and the $y$-axis. Every multiple of a point on an axis stays on that axis, so scalar multiplication is safe, but $(1, 0) + (0, 1) = (1, 1)$ lies on neither axis.

> **Key idea: closure is the whole test**
>
> A nonempty set $V$ of vectors (for instance a subset of $\mathbf{R}^n$) with the usual addition and scalar multiplication is a vector space when every linear combination $c\mathbf{v} + d\mathbf{w}$ of vectors in $V$ is again in $V$. (The eight rules come for free, because they already hold in the larger space; Section 4.3 explains why. Nonempty matters: closure alone is true of the empty set for the wrong reason, and a vector space needs a zero vector.) To show that a set is *not* a vector space, one concrete counterexample is enough. To show that it *is*, you need an argument that works for every $\mathbf{v}$, $\mathbf{w}$, $c$ and $d$.

## 4.3 Subspaces

### Vector spaces inside vector spaces

The vector spaces we need most do not stand alone. They sit inside a bigger space such as $\mathbf{R}^n$.

**Definition.** A **subspace** of a vector space $V$ is a nonempty subset $S$ of $V$ such that (i) if $\mathbf{v}$ and $\mathbf{w}$ are in $S$, then $\mathbf{v} + \mathbf{w}$ is in $S$, and (ii) if $\mathbf{v}$ is in $S$ and $c$ is any real number, then $c\mathbf{v}$ is in $S$.

Why is a subspace a vector space in its own right? The operations are the ones of $V$, and conditions (i) and (ii) say that they never leave $S$. The eight rules are equations between vectors of $V$, and they hold for all vectors of $V$, so in particular for the vectors of $S$. The zero vector is in $S$ by Theorem 4.1, and the negative of $\mathbf{v}$ is in $S$ because it equals $(-1)\mathbf{v}$ (Exercise 3 proves this from the rules). So nothing is missing.

> **Theorem 4.2 (subspace test)**
>
> A subset $S$ of a vector space $V$ is a subspace exactly when (a) $\mathbf{0}$ is in $S$, and (b) for all $\mathbf{v}, \mathbf{w}$ in $S$ and all numbers $c, d$, the combination $c\mathbf{v} + d\mathbf{w}$ is in $S$. In particular, every subspace contains the zero vector.

**Proof.** If $S$ is a subspace, it contains $\mathbf{0}$ by Theorem 4.1, and $c\mathbf{v}$ and $d\mathbf{w}$ are in $S$ by (ii), so their sum is in $S$ by (i). Conversely, suppose (a) and (b) hold. Then $S$ is nonempty because of (a). Taking $c = d = 1$ in (b) gives condition (i), and taking $d = 0$ gives $c\mathbf{v} + 0\mathbf{w} = c\mathbf{v} + \mathbf{0} = c\mathbf{v}$ in $S$, which is condition (ii). ∎

The practical recipe: first check whether $\mathbf{0}$ is in the set (if not, you are done: not a subspace); then take two general members and check a general combination.

> **Worked example 4.1: four sets in R3, tested**
>
> (a) $P = $ all $(x, y, z)$ with $x + y + z = 0$. Zero: $0 + 0 + 0 = 0$, so $\mathbf{0}$ is in $P$. Combinations: if $v_1 + v_2 + v_3 = 0$ and $w_1 + w_2 + w_3 = 0$, then the components of $c\mathbf{v} + d\mathbf{w}$ add to $c(v_1 + v_2 + v_3) + d(w_1 + w_2 + w_3) = c\cdot 0 + d\cdot 0 = 0$. So $P$ is a subspace: a plane through the origin. Check with numbers: $(1, -1, 0)$ and $(2, 1, -3)$ are in $P$, and $3(1, -1, 0) - (2, 1, -3) = (1, -4, 3)$ has $1 - 4 + 3 = 0$.
>
> (b) $Q = $ all $(x, y, z)$ with $x + y + z = 1$. Here $0 + 0 + 0 = 0 \neq 1$, so $\mathbf{0}$ is not in $Q$: not a subspace. It is the plane $P$ shifted away from the origin.
>
> (c) $C = $ all $(x, y, z)$ with $z = x^2$. The zero vector is in $C$, so the first test passes; look for a failing combination. The vector $(1, 0, 1)$ is in $C$, but $2(1, 0, 1) = (2, 0, 2)$ has $z = 2$ while $x^2 = 4$. Not a subspace: the surface is curved, and scaling pushes points off it.
>
> (d) $L = $ all $(x, y, z)$ with $x = 2y$ and $z = 0$. Every such vector is $(2y, y, 0) = y\,(2, 1, 0)$, and conversely every multiple of $(2, 1, 0)$ satisfies both equations. So $L$ is the set of all multiples of one vector, and $c(s(2, 1, 0)) + d(t(2, 1, 0)) = (cs + dt)(2, 1, 0)$ is again in $L$. A subspace: a line through the origin.

### All the subspaces of the plane

Lecture 5 lists the subspaces of $\mathbf{R}^2$: the whole plane, the lines through the origin, and the zero vector by itself. Nothing else is possible, and the reason is worth proving because it uses the first theorem of the book. A **line through the origin** means the set of all multiples $c\mathbf{v}$ of one nonzero vector $\mathbf{v}$.

> **Theorem 4.3 (subspaces of R2)**
>
> Every subspace $S$ of $\mathbf{R}^2$ is one of three kinds: the zero subspace $\{\mathbf{0}\}$, a line through the origin, or the whole plane $\mathbf{R}^2$.

**Proof.** If $S$ contains no vector other than $\mathbf{0}$, it is the zero subspace. Otherwise choose a nonzero $\mathbf{v}$ in $S$. Every multiple $c\mathbf{v}$ is in $S$, so $S$ contains the whole line $L$ of multiples of $\mathbf{v}$. If $S = L$ we are done. If not, $S$ contains some $\mathbf{w}$ that is not a multiple of $\mathbf{v}$. Then $\mathbf{v}$ is not a multiple of $\mathbf{w}$ either: if $\mathbf{v} = k\mathbf{w}$, then $k \neq 0$ because $\mathbf{v} \neq \mathbf{0}$, and $\mathbf{w} = (1/k)\mathbf{v}$ would be a multiple of $\mathbf{v}$. By Theorem 1.1 the number $D = v_1w_2 - v_2w_1$ is not zero (if it were zero, one of the two vectors would be a multiple of the other), and so every vector $\mathbf{b}$ of $\mathbf{R}^2$ is a combination $c\mathbf{v} + d\mathbf{w}$. All those combinations are in $S$. Hence $S = \mathbf{R}^2$. ∎

The same reasoning one dimension up gives the list for space, which Strang states in Lecture 5. A **plane through the origin** means the set of all combinations $c\mathbf{v} + d\mathbf{w}$ of two vectors, neither of which is a multiple of the other.

> **Theorem 4.4 (subspaces of R3)**
>
> Every subspace of $\mathbf{R}^3$ is the zero subspace, a line through the origin, a plane through the origin, or all of $\mathbf{R}^3$.

The proof follows the plan of Theorem 4.3, with Theorem 2.7 of Chapter 2 doing the work of Theorem 1.1 in the last step; Exercise 17 asks you to write it out. Chapter 6 will give the four kinds their proper names: subspaces of dimension 0, 1, 2 and 3.

> **Warning: a line in R2 is not R1**
>
> Lecture 5 stresses a distinction that is easy to blur. A line through the origin in $\mathbf{R}^2$ looks a lot like the number line $\mathbf{R}^1$, but its vectors have two components, such as $(2, 1)$ and $(-4, -2)$. It is a subspace *of* $\mathbf{R}^2$. The space $\mathbf{R}^1$ consists of vectors with one component, and it is not a subset of $\mathbf{R}^2$ at all. Likewise a plane through the origin inside $\mathbf{R}^3$ is not $\mathbf{R}^2$.

### Seeing closure fail

The figure shows four subsets of the plane. In each panel the vectors drawn in colour belong to the set, and the result of a combination is marked. Look for the single combination that escapes. The line through the origin keeps every sum and multiple on itself. The shifted line fails twice: it misses the origin, and the sum of two of its points lands above it. The first quadrant keeps sums but loses the negative multiple $(-1)\mathbf{u}$. The pair of axes keeps multiples but loses the sum $\mathbf{u} + \mathbf{w}$, which points into the open quadrant between them.

<!-- visual:f4-1 -->

Now experiment. In the tester below you choose a set, drag two vectors $\mathbf{u}$ and $\mathbf{v}$ (they snap onto the set, so they always start as members), and move the sliders for $c$ and $d$. The readout says whether $\mathbf{u}$, $\mathbf{v}$ and $c\mathbf{u} + d\mathbf{v}$ are in the set, and announces a counterexample the moment the combination escapes. Three things to try. First, with the line $y = mx$, try hard to escape: no setting of the sliders works, whatever slope you choose. Second, switch to the line $y = mx + k$ and set $k$ to 0: the line passes through the origin and the counterexamples disappear; set $k$ back to 1 and even $c = d = 0$ produces one, because $0\mathbf{u} + 0\mathbf{v} = \mathbf{0}$ is not on the line. Third, on the disc of radius 2, notice that small combinations stay inside but a large enough $c$ (for a vector $\mathbf{u}$ away from the origin, $c = 3$ already does it once $\mathbf{u}$ is farther than $2/3$ from the origin) pushes $c\mathbf{u}$ outside: a subspace other than $\{\mathbf{0}\}$ can never be bounded.

<!-- visual:i4-1 -->

### Span: the smallest subspace containing given vectors

The most common way to *make* a subspace is to start with a few vectors and add everything closure forces on us. Chapter 1 called the set of all combinations the span; now we can prove that it is the right object.

**Definition.** The **span** of vectors $\mathbf{v}_1, \ldots, \mathbf{v}_k$ in $V$ is the set of all their linear combinations $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k$.

> **Theorem 4.5 (the span is the smallest subspace)**
>
> The span of $\mathbf{v}_1, \ldots, \mathbf{v}_k$ is a subspace of $V$, and every subspace of $V$ that contains $\mathbf{v}_1, \ldots, \mathbf{v}_k$ contains their whole span.

**Proof.** The zero vector is the combination with all coefficients zero, so it is in the span. Take two members of the span, $\mathbf{x} = \sum_i a_i\mathbf{v}_i$ and $\mathbf{y} = \sum_i b_i\mathbf{v}_i$. By the distributive and grouping rules,

$$
c\,\mathbf{x} + d\,\mathbf{y} = \sum_{i=1}^{k} (c\,a_i + d\,b_i)\,\mathbf{v}_i ,
$$

which is again a combination of the $\mathbf{v}_i$. By Theorem 4.2 the span is a subspace. If a subspace $S$ contains each $\mathbf{v}_i$, then by closure it contains each $c_i\mathbf{v}_i$ and every sum of these, which is every member of the span. ∎

For instance, the span of $(1, 0, 1)$ and $(0, 1, 1)$ in $\mathbf{R}^3$ is the set of all vectors $(c, d, c + d)$: the plane $z = x + y$. The vector $(2, 3, 5)$ is in it, with $c = 2$ and $d = 3$; the vector $(1, 1, 1)$ is not, since it would need $c = 1$, $d = 1$ and $c + d = 1$.

## 4.4 The column space of a matrix

### All the outputs of A

Lecture 5 ends with the first subspace that comes from a matrix. Take the columns of $A$; they are vectors in $\mathbf{R}^m$ if $A$ has $m$ rows. A subspace containing them must contain all their combinations, and the combinations already form a subspace by Theorem 4.5.

**Definition.** The **column space** of an $m$ by $n$ matrix $A$, written $C(A)$, is the span of the columns of $A$. It is a subspace of $\mathbf{R}^m$.

By the column way of multiplying (Section 1.7), $A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n$ is exactly a combination of the columns with coefficients from $\mathbf{x}$. So the column space is also the set of all outputs:

$$
C(A) = \{\, A\mathbf{x} : \mathbf{x} \text{ in } \mathbf{R}^n \,\} .
$$

That gives a one-line proof that $C(A)$ is a subspace, the one ZoomNotes uses: if $\mathbf{b} = A\mathbf{x}$ and $\mathbf{b}' = A\mathbf{y}$ are outputs, then $c\mathbf{b} + d\mathbf{b}' = A(c\mathbf{x} + d\mathbf{y})$ is an output too, by the linearity rule $A(c\mathbf{x} + d\mathbf{y}) = cA\mathbf{x} + dA\mathbf{y}$ of Section 1.7.

Some column spaces can be named at once. The columns of the $m$ by $m$ identity matrix are the unit vectors, and their combinations give every vector, so $C(I) = \mathbf{R}^m$. The zero matrix has $C(0) = \{\mathbf{0}\}$. If every column of $A$ is a multiple of one nonzero column, the column space is the line through that column. Lecture 5's example is a 3 by 2 matrix with columns $(1, 2, 4)$ and $(3, 3, 1)$; neither is a multiple of the other, so their combinations fill a plane through the origin inside $\mathbf{R}^3$. Strang asks the class to really see that plane, because the same thing will soon happen with vectors in ten dimensions, where no picture is possible.

### Solvable exactly when b is in the column space

The definition was made for one purpose, and Lecture 6 states it as the answer to the question "which right-hand sides $\mathbf{b}$ allow the system to be solved?"

> **Theorem 4.6 (solvability)**
>
> The system $A\mathbf{x} = \mathbf{b}$ has a solution if and only if $\mathbf{b}$ is in the column space $C(A)$.

**Proof.** If $A\mathbf{x} = \mathbf{b}$ for some $\mathbf{x}$, then $\mathbf{b}$ is the combination of the columns with coefficients $x_1, \ldots, x_n$, so it is in $C(A)$. Conversely, if $\mathbf{b}$ is in $C(A)$, then $\mathbf{b} = c_1\mathbf{a}_1 + \cdots + c_n\mathbf{a}_n$ for some numbers $c_j$, and $\mathbf{x} = (c_1, \ldots, c_n)$ solves $A\mathbf{x} = \mathbf{b}$. ∎

The theorem turns a question about equations into a question about a set. The set has structure: it contains $\mathbf{0}$, and it is closed under combinations. So if $A\mathbf{x} = \mathbf{b}$ and $A\mathbf{x}' = \mathbf{b}'$ are both solvable, so is $A\mathbf{x} = 3\mathbf{b} - 2\mathbf{b}'$, without any further work: the solution is $3\mathbf{x} - 2\mathbf{x}'$, because $A(3\mathbf{x} - 2\mathbf{x}') = 3\mathbf{b} - 2\mathbf{b}'$ by linearity.

How do we decide in practice whether a given $\mathbf{b}$ is in $C(A)$? Run elimination on the augmented matrix $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$ with the components of $\mathbf{b}$ left as letters. Whenever a row of $A$ becomes entirely zero, the same row of the right-hand side becomes some combination of $b_1, \ldots, b_m$, and that combination must equal zero. If all those conditions hold, the remaining rows can be solved by back substitution (free choices for any unpivoted unknowns), so nothing else can go wrong. Those conditions are the equations of the column space.

> **Worked example 4.2: the laboratory model, which readings fit?**
>
> Return to the model of Section 4.1, with columns $\mathbf{a}_1 = (1, 1, 1, 1)$, $\mathbf{a}_2 = (0, 1, 2, 3)$, $\mathbf{a}_3 = (1, 2, 3, 4)$. Elimination on $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$: subtract row 1 from rows 2, 3 and 4. The rows become $(1, 0, 1 \mid b_1)$, $(0, 1, 1 \mid b_2 - b_1)$, $(0, 2, 2 \mid b_3 - b_1)$, $(0, 3, 3 \mid b_4 - b_1)$.
>
> Now use the second row on the two below it: subtract 2 times it from row 3 and 3 times it from row 4. The left sides of rows 3 and 4 become zero, and the right sides become $b_3 - b_1 - 2(b_2 - b_1) = b_1 - 2b_2 + b_3$ and $b_4 - b_1 - 3(b_2 - b_1) = 2b_1 - 3b_2 + b_4$.
>
> So $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $b_1 - 2b_2 + b_3 = 0$ and $2b_1 - 3b_2 + b_4 = 0$. Subtracting twice the first condition from the second gives the more symmetric pair
>
> $b_1 - 2b_2 + b_3 = 0 \quad\text{and}\quad b_2 - 2b_3 + b_4 = 0 .$
>
> In words: the differences $b_2 - b_1$, $b_3 - b_2$, $b_4 - b_3$ are all equal. The readings must change by the same amount each minute, so the four points $(t, b_t)$ lie on one straight line. That is exactly what the model can produce: any choice of $x_1, x_2, x_3$ gives the straight line $(x_1 + x_3) + (x_2 + x_3)t$.
>
> Test two readings. $\mathbf{b} = (1, 3, 5, 7)$: $1 - 6 + 5 = 0$ and $3 - 10 + 7 = 0$, so it is in $C(A)$. With $x_3 = 0$ the first two equations give $x_1 = 1$ and $x_2 = 2$, and indeed $1\,\mathbf{a}_1 + 2\,\mathbf{a}_2 = (1, 3, 5, 7)$. On the other hand $\mathbf{b} = (1, 2, 4, 8)$ gives $1 - 4 + 4 = 1 \neq 0$: it is not in $C(A)$, and no choice of coefficients reproduces those readings.

Each vector in $\mathbf{R}^4$ is hard to draw as an arrow, but this one has a natural picture: plot its four components against the times 0, 1, 2, 3. The figure shows the two readings of Worked example 4.2. On the left the points lie on the line $b = 1 + 2t$; on the right they curve upwards, and the two second differences, 1 and 2, are not zero. The column space of $A$ is the set of all readings that look like the left panel.

<!-- visual:f4-2 -->

Notice what the example says about the size of $C(A)$. The matrix has three columns, but every combination of them is a combination of the first two alone, because $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$: the third column contributes nothing new. Lecture 6 asks the class exactly this question about its own 4 by 3 example, "can I throw away any columns and have the same column space?", and the answer is yes. So $C(A)$ is spanned by two vectors that are not multiples of each other, a plane inside $\mathbf{R}^4$. Chapter 5 shows how elimination finds the essential columns (the *pivot columns*) in every case, and Chapter 6 makes "a plane is two-dimensional" into a theorem.

## 4.5 The nullspace of a matrix

### All the inputs that A sends to zero

The column space collects right-hand sides. The second subspace of Lecture 6 collects something completely different: inputs.

**Definition.** The **nullspace** of an $m$ by $n$ matrix $A$, written $N(A)$, is the set of all vectors $\mathbf{x}$ in $\mathbf{R}^n$ with $A\mathbf{x} = \mathbf{0}$.

Mind the sizes. The column space lives among the outputs, in $\mathbf{R}^m$, because each column has $m$ components. The nullspace lives among the inputs, in $\mathbf{R}^n$, because $\mathbf{x}$ needs one component for each of the $n$ columns. For the laboratory matrix, $C(A)$ is inside $\mathbf{R}^4$ and $N(A)$ is inside $\mathbf{R}^3$. Each vector in the nullspace is a recipe, a list of weights, for a combination of the columns that gives the zero vector.

The zero vector is always in $N(A)$, since $A\mathbf{0} = \mathbf{0}$. That gives the nullspace a chance to be a subspace, and it is one.

> **Theorem 4.7 (the nullspace is a subspace)**
>
> For every $m$ by $n$ matrix $A$, the nullspace $N(A)$ is a subspace of $\mathbf{R}^n$.

**Proof.** $\mathbf{0}$ is in $N(A)$. Suppose $A\mathbf{v} = \mathbf{0}$ and $A\mathbf{w} = \mathbf{0}$, and let $c$, $d$ be numbers. By linearity,

$$
A(c\,\mathbf{v} + d\,\mathbf{w}) = c\,A\mathbf{v} + d\,A\mathbf{w} = c\,\mathbf{0} + d\,\mathbf{0} = \mathbf{0} .
$$

So $c\mathbf{v} + d\mathbf{w}$ is in $N(A)$, and Theorem 4.2 finishes the proof. ∎

In Lecture 6 Strang first calls this check ridiculously simple and then takes it back: it rests on the distributive law $A(\mathbf{v} + \mathbf{w}) = A\mathbf{v} + A\mathbf{w}$ and on moving the scalar outside, $A(12\mathbf{v}) = 12A\mathbf{v}$. Those two laws of matrix multiplication are the entire reason the nullspace is a space.

> **Worked example 4.3: the laboratory model, which coefficients are invisible?**
>
> We want all $\mathbf{x} = (x_1, x_2, x_3)$ with $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{0}$. The elimination of Worked example 4.2, with $\mathbf{b} = \mathbf{0}$, leaves two genuine equations, $x_1 + x_3 = 0$ and $x_2 + x_3 = 0$ (rows 3 and 4 became $0 = 0$). Choose $x_3$ freely, say $x_3 = c$. Then $x_1 = -c$ and $x_2 = -c$, so
>
> $N(A) = \{\, c\,(-1, -1, 1) : c \text{ any number} \,\} ,$
>
> a line through the origin in $\mathbf{R}^3$. Check: $-\mathbf{a}_1 - \mathbf{a}_2 + \mathbf{a}_3 = -(1, 1, 1, 1) - (0, 1, 2, 3) + (1, 2, 3, 4) = (0, 0, 0, 0)$. The same line can be described by its other direction vector $(1, 1, -1)$, the choice $c = -1$.
>
> Meaning: raising the coefficient $x_3$ of the second clock by any amount, while lowering $x_1$ and $x_2$ by the same amount, changes nothing in the predictions. The data can never decide how the line is split between the two clocks. Statisticians call such parameters *not identifiable*, and a nonzero nullspace is exactly the mathematical signature of that problem.

### Solutions of Ax = b with b not zero

What about the full system $A\mathbf{x} = \mathbf{b}$? Lecture 6 asks the question for its own example right after finding the nullspace: when $\mathbf{b} \neq \mathbf{0}$, do the solutions form a subspace? They do not, and the reason is immediate: $A\mathbf{0} = \mathbf{0} \neq \mathbf{b}$, so the zero vector is not a solution. There is a second failure as well: if $A\mathbf{x} = \mathbf{b}$ and $A\mathbf{y} = \mathbf{b}$, then $A(\mathbf{x} + \mathbf{y}) = 2\mathbf{b}$, which is not $\mathbf{b}$.

Yet the solutions have a very clear shape. Strang describes it as a line or plane that does not go through the origin. Here is the precise statement; Chapter 5 turns it into an algorithm.

> **Theorem 4.8 (the shape of the solution set)**
>
> Suppose $A\mathbf{x}_p = \mathbf{b}$ for one particular vector $\mathbf{x}_p$. Then the solutions of $A\mathbf{x} = \mathbf{b}$ are exactly the vectors $\mathbf{x} = \mathbf{x}_p + \mathbf{n}$ with $\mathbf{n}$ in the nullspace $N(A)$.

**Proof.** If $\mathbf{n}$ is in $N(A)$, then $A(\mathbf{x}_p + \mathbf{n}) = A\mathbf{x}_p + A\mathbf{n} = \mathbf{b} + \mathbf{0} = \mathbf{b}$, so $\mathbf{x}_p + \mathbf{n}$ is a solution. Conversely, if $A\mathbf{x} = \mathbf{b}$, then $A(\mathbf{x} - \mathbf{x}_p) = \mathbf{b} - \mathbf{b} = \mathbf{0}$, so $\mathbf{n} = \mathbf{x} - \mathbf{x}_p$ is in $N(A)$ and $\mathbf{x} = \mathbf{x}_p + \mathbf{n}$. ∎

So the solution set is a copy of the nullspace, shifted so that it passes through $\mathbf{x}_p$ instead of through the origin. When the nullspace is only $\{\mathbf{0}\}$, the copy is a single point: the solution, if it exists, is unique. When the nullspace is a line, the solutions fill a parallel line.

For the laboratory model with readings $\mathbf{b} = (1, 3, 5, 7)$ we found $\mathbf{x}_p = (1, 2, 0)$, so every exact fit has the form $(1, 2, 0) + c(-1, -1, 1) = (1 - c,\ 2 - c,\ c)$. The choice $c = 1$ gives $(0, 1, 1)$, and indeed $\mathbf{a}_2 + \mathbf{a}_3 = (0, 1, 2, 3) + (1, 2, 3, 4) = (1, 3, 5, 7)$. The two fits $(1, 2, 0)$ and $(0, 1, 1)$ add up to $(1, 3, 1)$, and $A(1, 3, 1) = (2, 6, 10, 14) = 2\mathbf{b}$: the sum of two solutions solves a different system, exactly as predicted.

### Input space and output space in one picture

Everything in this section can be drawn exactly for a 2 by 2 matrix whose columns lie on one line,

$$
A = \begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix} .
$$

The columns $(1, 2)$ and $(2, 4)$ are multiples of each other, so the column space is the line of all multiples of $(1, 2)$ in the output plane: the line $b_2 = 2b_1$. The equation $A\mathbf{x} = \mathbf{0}$ says $x_1 + 2x_2 = 0$ twice, so the nullspace is the line $x_1 + 2x_2 = 0$ in the input plane, the multiples of $(-2, 1)$. For $\mathbf{b} = (4, 8)$, which lies on the column-space line, the equations reduce to $x_1 + 2x_2 = 4$, a line parallel to the nullspace. Two of its points are $\mathbf{p} = (4, 0)$ and $\mathbf{q} = (0, 2)$; their difference $\mathbf{q} - \mathbf{p} = (-4, 2)$ is in the nullspace, and their sum $(4, 2)$ satisfies $x_1 + 2x_2 = 8$ instead. For $\mathbf{b}' = (4, 7)$, off the column-space line, the two equations demand $x_1 + 2x_2 = 4$ and $2x_1 + 4x_2 = 7$, that is $x_1 + 2x_2 = 3.5$, which is impossible.

In the figure, look first at the right panel (outputs): only right-hand sides on the column-space line can be reached. Then look at the left panel (inputs): the solutions for a reachable $\mathbf{b}$ form a line parallel to the nullspace, and that line misses the origin.

<!-- visual:f4-3 -->

### Two ways to describe a subspace

Lecture 6 closes with an observation that organises the whole subject. The column space and the nullspace are described in opposite ways.

> **Key idea: build up or cut down**
>
> A column space is described by **spanning vectors**: we are told a few vectors and take all their combinations. A nullspace is described by **equations**: we are told the conditions $A\mathbf{x} = \mathbf{0}$, and the vectors in the subspace have to be found. Both descriptions always produce subspaces. (It is also true that every subspace of $\mathbf{R}^n$ can be described both ways; Chapters 5 and 6 supply the tools to prove it, and this chapter uses it only in the examples worked out explicitly.)

Converting between the two descriptions is a skill we will use constantly. Worked example 4.3 went from equations to spanning vectors: the conditions $A\mathbf{x} = \mathbf{0}$ became "all multiples of $(-1, -1, 1)$". Worked example 4.2 went the other way: the plane spanned by the columns of the laboratory matrix became the two equations $b_1 - 2b_2 + b_3 = 0$ and $b_2 - 2b_3 + b_4 = 0$. That means the column space of $A$ is the nullspace of another matrix,

$$
C(A) = N(B), \qquad B = \begin{bmatrix} 1 & -2 & 1 & 0\\ 0 & 1 & -2 & 1\end{bmatrix} .
$$

Check one column: $B\mathbf{a}_2 = (0 - 2 + 2 + 0,\ 0 + 1 - 4 + 3) = (0, 0)$.

A shifted copy of a subspace has the same two descriptions with a nonzero right-hand side. Problem Set 3 of the course asks for all points of the plane $x - 3y - z = 12$, which is parallel to the plane $x - 3y - z = 0$; Exercise 7 does the same for another plane. The equation gives $x$ in terms of $y$ and $z$, and the answer is one particular point plus all combinations of two vectors that span the parallel plane through the origin: the pattern of Theorem 4.8.

## 4.6 New subspaces from old

### Intersections

Given two subspaces $S$ and $T$ of the same space $V$, what can we build from them? Lecture 6 asks the class about a plane $P$ and a line $L$ through the origin in $\mathbf{R}^3$, with $L$ not lying in $P$. Their **intersection** $S \cap T$ is the set of vectors that belong to both. For the plane and the line it is only the zero vector, which is still a subspace. That is no accident.

> **Theorem 4.9 (intersections)**
>
> If $S$ and $T$ are subspaces of $V$, then $S \cap T$ is a subspace of $V$. In particular, for matrices $A$ and $B$ with the same number of columns, the nullspace of the stacked matrix $\begin{bmatrix} A\\ B\end{bmatrix}$ is $N(A) \cap N(B)$.

**Proof.** The zero vector is in both, so it is in $S \cap T$. Let $\mathbf{v}$ and $\mathbf{w}$ be in $S \cap T$. They are both in $S$, so $c\mathbf{v} + d\mathbf{w}$ is in $S$ because $S$ is a subspace; they are both in $T$, so $c\mathbf{v} + d\mathbf{w}$ is in $T$ for the same reason. Hence $c\mathbf{v} + d\mathbf{w}$ is in $S \cap T$. For the second statement, the stacked matrix times $\mathbf{x}$ is the vector $A\mathbf{x}$ stacked on top of $B\mathbf{x}$, which is zero exactly when $A\mathbf{x} = \mathbf{0}$ and $B\mathbf{x} = \mathbf{0}$ together. ∎

The second statement is Problem Set 3's Section 3.2 problem 36, and it explains a familiar fact: every equation added to a system can only shrink the set of solutions of $A\mathbf{x} = \mathbf{0}$, because the new nullspace is the old one intersected with one more.

### Unions usually fail

The **union** $S \cup T$ consists of the vectors in $S$, or in $T$, or in both. For Strang's plane and line the class answers at once that it is not a subspace: add a vector from $P$ to a vector from $L$ and you are typically outside both. The two axes of $\mathbf{R}^2$ in Section 4.2 failed in the same way. A union of two subspaces is a subspace only in the dull case when one of them contains the other (Exercise 9 proves this).

### Sums

The union fails because it leaves out the sums. Put them in, and the trouble disappears.

**Definition.** The **sum** $S + T$ of two subspaces is the set of all vectors $\mathbf{s} + \mathbf{t}$ with $\mathbf{s}$ in $S$ and $\mathbf{t}$ in $T$.

> **Theorem 4.10 (sums)**
>
> $S + T$ is a subspace of $V$. It contains $S$ and $T$, and every subspace that contains both $S$ and $T$ contains $S + T$.

**Proof.** $\mathbf{0} = \mathbf{0} + \mathbf{0}$ is in $S + T$. If $\mathbf{x} = \mathbf{s} + \mathbf{t}$ and $\mathbf{x}' = \mathbf{s}' + \mathbf{t}'$, then

$$
c\,\mathbf{x} + d\,\mathbf{x}' = (c\,\mathbf{s} + d\,\mathbf{s}') + (c\,\mathbf{t} + d\,\mathbf{t}') ,
$$

where the first bracket is in $S$ and the second is in $T$. So $S + T$ is a subspace. It contains each $\mathbf{s} = \mathbf{s} + \mathbf{0}$ of $S$ and each $\mathbf{t} = \mathbf{0} + \mathbf{t}$ of $T$. A subspace containing $S$ and $T$ contains every $\mathbf{s}$ and every $\mathbf{t}$, hence every sum $\mathbf{s} + \mathbf{t}$. ∎

So $S + T$ is the smallest subspace containing the union. For column spaces the sum is easy to describe: the columns of the long matrix $\begin{bmatrix} A & B\end{bmatrix}$ are the columns of $A$ followed by those of $B$, so $C(\begin{bmatrix} A & B\end{bmatrix}) = C(A) + C(B)$ (Exercise 8).

The figure shows the three constructions for two lines through the origin in the plane, $L_1$ along $\mathbf{u} = (2, 1)$ and $L_2$ along $\mathbf{w} = (-1, 1)$. They meet only at the origin, so $L_1 \cap L_2 = \{\mathbf{0}\}$. Their union is the pair of lines, and $\mathbf{u} + \mathbf{w} = (1, 2)$ lies on neither: the union is not closed. Their sum is the whole plane: any target, for example $(3, 3) = 2\mathbf{u} + \mathbf{w}$, is reached by one step along $L_1$ followed by one step along $L_2$.

<!-- visual:f4-4 -->

> **Worked example 4.4: two planes in R3**
>
> Let $P_1$ be the plane $x + y + z = 0$ and $P_2$ the plane $x - y = 0$.
>
> Intersection. A vector in both satisfies $x = y$ and $x + y + z = 0$, so $z = -2x$: the vectors $(x, x, -2x) = x(1, 1, -2)$. So $P_1 \cap P_2$ is the line through $(1, 1, -2)$. By Theorem 4.9 it is the nullspace of $\begin{bmatrix} 1 & 1 & 1\\ 1 & -1 & 0\end{bmatrix}$; check: $1 + 1 - 2 = 0$ and $1 - 1 + 0 = 0$.
>
> Union. $(1, -1, 0)$ is in $P_1$ and $(1, 1, 1)$ is in $P_2$, but their sum $(2, 0, 1)$ has $x + y + z = 3$ and $x - y = 2$, so it is in neither plane. The union is not a subspace.
>
> Sum. Every $\mathbf{b} = (b_1, b_2, b_3)$ splits as $\mathbf{b} = (b_1,\ b_2,\ -b_1 - b_2) + (0,\ 0,\ b_1 + b_2 + b_3)$. The first piece has components adding to zero, so it lies in $P_1$; the second has $x - y = 0 - 0 = 0$, so it lies in $P_2$. Hence $P_1 + P_2 = \mathbf{R}^3$. With $\mathbf{b} = (1, 2, 3)$: $(1, 2, -3) + (0, 0, 6) = (1, 2, 3)$. The split is not unique: we could move any vector of the intersection line from one piece to the other.

## 4.7 Vector spaces whose vectors are not columns

### Spaces of matrices

Lectures 10 and 11 widen the view. Strang takes the space $\mathbf{M}$ of all 3 by 3 matrices and points out that its "vectors" are matrices: they can be added and multiplied by numbers, there is a zero matrix, and all eight rules hold. The extra fact that matrices can be multiplied together is simply not used. Inside $\mathbf{M}$ there are natural subspaces:

- the **symmetric** matrices ($A^{\mathsf T} = A$), because $(cA + dB)^{\mathsf T} = cA^{\mathsf T} + dB^{\mathsf T} = cA + dB$ when $A$ and $B$ are symmetric;
- the **upper triangular** matrices, because combining two matrices with zeros below the diagonal leaves zeros below the diagonal;
- the **diagonal** matrices, which are exactly the matrices that are both symmetric and upper triangular, so they form the intersection of the first two subspaces.

Strang adds a warning in Lecture 11: the product of two symmetric matrices is usually not symmetric, but that does not matter, because a subspace only has to be closed under addition and scalar multiplication. Other natural-looking families fail. In the review Lecture 13 he asks whether the invertible 5 by 5 matrices form a subspace, and the answer is no: they do not even contain the zero matrix. The singular matrices do contain the zero matrix, but $\begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix} + \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix} = I$ shows that a sum of singular matrices can be invertible. Lecture 11 shows the same failure for matrices of rank one, a word Chapter 5 defines.

What is the sum of the symmetric and the upper triangular subspaces? Lecture 11 asks the class, and the answer is everything: every matrix is a symmetric matrix plus an upper triangular one.

> **Worked example 4.5: splitting a matrix**
>
> Split $M = \begin{bmatrix} 1 & 4\\ 2 & 3\end{bmatrix}$ as $S + U$ with $S$ symmetric and $U$ upper triangular.
>
> The (2, 1) entry of $U$ is zero, so the (2, 1) entry of $S$ must be 2, and symmetry forces its (1, 2) entry to be 2 as well. Then $U$ must supply $4 - 2 = 2$ in position (1, 2). The diagonal can be shared out in any way. Two choices:
>
> $\begin{bmatrix} 1 & 4\\ 2 & 3\end{bmatrix} = \begin{bmatrix} 0 & 2\\ 2 & 0\end{bmatrix} + \begin{bmatrix} 1 & 2\\ 0 & 3\end{bmatrix} = \begin{bmatrix} 1 & 2\\ 2 & 3\end{bmatrix} + \begin{bmatrix} 0 & 2\\ 0 & 0\end{bmatrix} .$
>
> The same recipe works for every square matrix: copy the part below the diagonal into $S$ and reflect it above; put the rest into $U$. So symmetric plus upper triangular gives all of $\mathbf{M}$. The two splittings differ by the diagonal matrix $\begin{bmatrix} 1 & 0\\ 0 & 3\end{bmatrix}$, a member of the intersection, just as the splittings in Worked example 4.4 differed by a vector of the intersection line. Chapter 6 counts these spaces and finds a formula connecting the four sizes.

### Spaces of functions

Lecture 11 offers one more example in which the vectors are functions. Consider the differential equation

$$
\frac{d^2y}{dx^2} + y = 0 .
$$

The functions $y = \cos x$ and $y = \sin x$ both satisfy it, since $(\cos x)'' = -\cos x$ and $(\sin x)'' = -\sin x$. So does every combination $y = c\cos x + d\sin x$: differentiation respects sums and constant factors, so $y'' + y = c(\cos x)'' + d(\sin x)'' + c\cos x + d\sin x = c\cdot 0 + d\cdot 0 = 0$. The solutions form a vector space, a subspace of the function space $\mathbf{F}$. Strang calls it the nullspace of the differential equation, and the analogy is exact: the operation "take $y'' + y$" is linear, just like multiplication by $A$, and its nullspace is closed under combinations for the same two reasons. A numerical check: for $y = 3\cos x - 2\sin x$ at $x = \pi/3$, $y = 1.5 - \sqrt3 \approx -0.2321$ and $y'' = -3\cos x + 2\sin x = -1.5 + \sqrt3 \approx 0.2321$, so $y'' + y = 0$.

Change the right-hand side and the structure of Theorem 4.8 reappears. The solutions of $y'' + y = 1$ do not form a subspace (the zero function gives $0 \neq 1$), but they are $y = 1 + c\cos x + d\sin x$: one particular solution, the constant 1, plus everything in the nullspace. (That *every* solution of $y'' + y = 0$ is of the form $c\cos x + d\sin x$ is a theorem about differential equations that we accept here without proof; Chapter 12 returns to differential equations. What we proved is that every such combination is a solution, and that the difference of two solutions of $y'' + y = 1$ solves $y'' + y = 0$, as in Theorem 4.8.)

The polynomials of degree at most 2, $\mathbf{P}_2 = \{a + bx + cx^2\}$, form another subspace of $\mathbf{F}$, and ZoomNotes lists the functions $ax + b$ in the same breath as $\mathbf{R}^n$ and the matrix spaces.

> **Beyond the course: superposition**
>
> Physicists call Theorem 4.7 and its function versions the *principle of superposition*. Whenever a law of nature is linear and homogeneous, such as small vibrations of a string, sound waves in air, or currents in a circuit without sources, the allowed states form a vector space: two solutions can be added, and the sum is again a solution. Noise-cancelling headphones rely on exactly this: they add a sound wave that, combined with the incoming one, gives (nearly) the zero wave. When a source is present, Theorem 4.8 describes the states: one particular response plus all source-free motions.

> **Limitation: real numbers, and spaces too big to list**
>
> In this course the scalars are real numbers; complex vector spaces appear in Chapter 14, with the same definitions and $\mathbf{C}$ in place of $\mathbf{R}$. Function spaces such as $\mathbf{F}$ are far bigger than $\mathbf{R}^n$: no finite list of functions spans them. The theory of this chapter (closure, subspaces, nullspaces, sums) works for them without change, but Chapter 6's counting argument will apply only to spaces spanned by finitely many vectors, such as the solutions of $y'' + y = 0$ or the polynomials $\mathbf{P}_2$.

## 4.8 Exercises

1. **(Concept)** Which of these subsets of $\mathbf{R}^2$ are subspaces? For each one that is not, give a single combination that leaves the set. (a) All $(x, y)$ with $y = -2x$. (b) All $(x, y)$ with $y = -2x + 3$. (c) All $(x, y)$ with $xy \ge 0$. (d) All $(x, y)$ with $x = 0$. (e) All $(x, y)$ with $x^2 + y^2 \le 1$. (f) The single vector $(0, 0)$. (g) All $(x, y)$ with $x \ge y$.
2. **(Concept)** Which of these subsets of $\mathbf{R}^3$ are subspaces? (a) $x - 2y + 3z = 0$. (b) $x - 2y + 3z = 6$. (c) $x = y = z$. (d) $xyz = 0$. (e) $z = 0$ and $x + y = 0$. (f) All combinations of $(1, 0, 2)$ and $(0, 1, -1)$. (g) All vectors whose components are whole numbers. For (f), find a single equation that describes the set.
3. **(Proof)** Using only the eight rules and Theorem 4.1, prove that in every vector space: (a) $c\,\mathbf{0} = \mathbf{0}$ for every number $c$; (b) the negative is unique: if $\mathbf{v} + \mathbf{w} = \mathbf{0}$, then $\mathbf{w} = -\mathbf{v}$; (c) $(-1)\mathbf{v} = -\mathbf{v}$; (d) if $c\mathbf{v} = \mathbf{0}$ and $c \neq 0$, then $\mathbf{v} = \mathbf{0}$.
4. **(Computation)** (Adapted from Exam 1.) Let $A = \begin{bmatrix} 1 & 1\\ 2 & 3\\ 3 & 1\end{bmatrix}$. (a) By elimination on $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$, find the condition on $\mathbf{b}$ for $A\mathbf{x} = \mathbf{b}$ to be solvable. (b) Is $\mathbf{b} = (2, 5, 4)$ in $C(A)$? If so, find $\mathbf{x}$. (c) Is $(1, 1, 1)$ in $C(A)$? (d) Describe $C(A)$ geometrically.
5. **(Computation)** Find the nullspaces of $A = \begin{bmatrix} 1 & -1 & 2\\ 2 & -2 & 4\end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 & 2\\ 2 & -1 & 3\end{bmatrix}$, describe each geometrically, and explain why $N(B)$ lies inside $N(A)$.
6. **(Concept)** Describe the column space and the nullspace of each matrix, saying which space each one lives in: (a) the 3 by 3 identity; (b) the 3 by 3 zero matrix; (c) $\begin{bmatrix} 2 & -6\\ -1 & 3\end{bmatrix}$; (d) the 1 by 3 matrix $\begin{bmatrix} 1 & 2 & 3\end{bmatrix}$; (e) the 3 by 1 matrix with the single column $(1, 2, 3)$.
7. **(Computation)** (Adapted from Problem Set 3.) Consider the plane $x + 2y - 4z = 8$ in $\mathbf{R}^3$. (a) Find its point with $y = z = 0$. (b) Write every point of the plane as that point plus a combination of two fixed vectors. (c) Explain why the plane is not a subspace, and name the subspace it is parallel to as a nullspace.
8. **(Proof)** For an $m$ by $n$ matrix $A$ and an $m$ by $p$ matrix $B$, prove that $C(\begin{bmatrix} A & B\end{bmatrix}) = C(A) + C(B)$. Illustrate with the single columns $A = (1, 0, 1)$ and $B = (0, 1, 1)$.
9. **(Proof)** Let $S$ and $T$ be subspaces of $V$. Prove that the union $S \cup T$ is a subspace if and only if $S$ is contained in $T$ or $T$ is contained in $S$.
10. **(Computation)** Let $P$ be the span of $(1, 1, 0)$ and $(0, 2, 1)$ in $\mathbf{R}^3$. (a) Find an equation $ax + by + cz = 0$ for $P$. (b) Decide whether $(3, 5, 1)$ and $(1, 0, 1)$ are in $P$. (c) Find the intersection of $P$ with the plane $z = 0$. (d) Give a matrix whose nullspace is $P$ and a matrix whose column space is $P$.
11. **(Concept)** Which of these sets of 2 by 2 matrices are subspaces of $\mathbf{M}$? (a) Symmetric matrices. (b) Skew-symmetric matrices, $A^{\mathsf T} = -A$. (c) Matrices with trace zero, $a_{11} + a_{22} = 0$. (d) Invertible matrices. (e) Singular matrices. (f) Matrices with $a_{11} = 1$. (g) Matrices that commute with $N = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$. (h) Matrices whose square is the zero matrix.
12. **(Concept)** Which of these sets of functions are subspaces of $\mathbf{F}$? (a) The solutions of $y'' + 4y = 0$. (b) The solutions of $y'' + 4y = 8$. (c) Polynomials of degree exactly 2. (d) Polynomials of degree at most 2. (e) Functions with $f(1) = 0$. (f) Functions with $f(1) = 2$. (g) Functions with $f(x) \ge 0$ for every $x$. For (b), find one solution and describe all solutions in terms of (a).
13. **(Concept)** (Adapted from Lecture 13.) True or false? Give a reason or a counterexample. (a) The invertible 5 by 5 matrices form a subspace of the space of all 5 by 5 matrices. (b) If $A$ is 3 by 5, then $C(A)$ is a subspace of $\mathbf{R}^3$ and $N(A)$ is a subspace of $\mathbf{R}^5$. (c) Exchanging two rows of $A$ leaves $N(A)$ unchanged. (d) Exchanging two rows of $A$ leaves $C(A)$ unchanged. (e) If $\mathbf{b}$ and $\mathbf{b}'$ are in $C(A)$, then so is $\mathbf{b} - 3\mathbf{b}'$. (f) For every $\mathbf{b}$, the solutions of $A\mathbf{x} = \mathbf{b}$ form a subspace.
14. **(Computation)** Let $P$ be the plane $x + y + z = 0$ and $L$ the line through $(1, 2, 3)$ in $\mathbf{R}^3$, a plane and a line like the ones in Lecture 6. (a) Find $P \cap L$. (b) Show that $P + L = \mathbf{R}^3$ by splitting a general $\mathbf{b}$ as a vector of $P$ plus a vector of $L$. (c) Carry out the split for $\mathbf{b} = (6, 0, 0)$, and explain why this split is unique while the split in Worked example 4.4 was not.
15. **(Application)** Five readings are taken at the times $t = 0, 1, 2, 3, 4$, and the model is a straight line, reading $= x_1 + x_2t$, so $A$ is the 5 by 2 matrix with columns $(1, 1, 1, 1, 1)$ and $(0, 1, 2, 3, 4)$. (a) Explain why $\mathbf{b}$ is in $C(A)$ exactly when the five points $(t, b)$ lie on one line. (b) Prove that this happens exactly when the three second differences $b_1 - 2b_2 + b_3$, $b_2 - 2b_3 + b_4$ and $b_3 - 2b_4 + b_5$ are all zero. (c) Test $\mathbf{b} = (2, 5, 8, 11, 14)$ and $\mathbf{b} = (1, 2, 4, 8, 16)$, and find $\mathbf{x}$ when it exists. (d) Find $N(A)$ and say what it means for the fit.
16. **(Application)** Four accounts move money among themselves. A transfer plan is the vector $\mathbf{v}$ in $\mathbf{R}^4$ of net gains of the four accounts (losses are negative), and money is conserved: $v_1 + v_2 + v_3 + v_4 = 0$. (a) Show that the balanced plans form a subspace of $\mathbf{R}^4$ by writing it as a nullspace. (b) Show that every balanced plan is a combination of the three neighbour transfers $(1, -1, 0, 0)$, $(0, 1, -1, 0)$, $(0, 0, 1, -1)$, with explicit coefficients. (c) Find the coefficients for $\mathbf{v} = (5, -2, 1, -4)$ and interpret them.
17. **(Proof)** Prove Theorem 4.4. (a) Show that a nonzero subspace $S$ of $\mathbf{R}^3$ in which every two vectors are multiples of one another is a line through the origin. (b) Show that if $S$ contains $\mathbf{v}$ and $\mathbf{w}$, neither a multiple of the other, then $S$ contains the plane $P$ of their combinations. (c) Show that if $S$ also contains a vector $\mathbf{z}$ outside $P$, then the only combination $a\mathbf{v} + b\mathbf{w} + c\mathbf{z}$ equal to $\mathbf{0}$ is the one with $a = b = c = 0$, and use Theorem 2.7 to conclude that $S = \mathbf{R}^3$.

### Solutions

> **Solution 4.1**
>
> (a) Subspace. If $y = -2x$ and $y' = -2x'$, then $c(x, y) + d(x', y') = (cx + dx',\ -2(cx + dx'))$ again has second component $-2$ times the first. It is the line through the origin along $(1, -2)$.
>
> (b) Not a subspace: $(0, 0)$ gives $0 \neq 3$. The combination $0\cdot(0, 3) = (0, 0)$ leaves the set.
>
> (c) Not a subspace. It is closed under multiplication, since $(cx)(cy) = c^2xy \ge 0$, but not under addition: $(1, 0)$ and $(0, -1)$ both have $xy = 0$, while their sum $(1, -1)$ has $xy = -1$. The set is the first and third quadrants with their edges.
>
> (d) Subspace: the vertical axis, all multiples of $(0, 1)$.
>
> (e) Not a subspace: $(1, 0)$ is in the disc but $2(1, 0) = (2, 0)$ is not. No bounded set other than $\{\mathbf{0}\}$ can be a subspace.
>
> (f) Subspace: the zero subspace.
>
> (g) Not a subspace: $(1, 0)$ has $1 \ge 0$, but $(-1)(1, 0) = (-1, 0)$ has $-1 \ge 0$ false. Half-planes fail just as the first quadrant does.

> **Solution 4.2**
>
> (a) Subspace: if $v_1 - 2v_2 + 3v_3 = 0$ and $w_1 - 2w_2 + 3w_3 = 0$, then $c\mathbf{v} + d\mathbf{w}$ gives $c\cdot 0 + d\cdot 0 = 0$. It is the nullspace of $\begin{bmatrix} 1 & -2 & 3\end{bmatrix}$, a plane through the origin.
>
> (b) Not a subspace: $\mathbf{0}$ gives $0 \neq 6$.
>
> (c) Subspace: the vectors are $(t, t, t) = t(1, 1, 1)$, the line through $(1, 1, 1)$.
>
> (d) Not a subspace: $(1, 1, 0)$ and $(0, 0, 1)$ have $xyz = 0$, but their sum $(1, 1, 1)$ has $xyz = 1$. The set is the union of the three coordinate planes.
>
> (e) Subspace: it is the intersection of the planes $z = 0$ and $x + y = 0$ (Theorem 4.9), the line of multiples of $(1, -1, 0)$.
>
> (f) Subspace, by Theorem 4.5. The combinations are $c(1, 0, 2) + d(0, 1, -1) = (c,\ d,\ 2c - d)$, so $z = 2x - y$, that is $2x - y - z = 0$. Check: $2 - 0 - 2 = 0$ and $0 - 1 + 1 = 0$.
>
> (g) Not a subspace: $\tfrac12(1, 0, 0)$ has a non-whole component.

> **Solution 4.3**
>
> (a) By the distributive rule, $c\mathbf{0} = c(\mathbf{0} + \mathbf{0}) = c\mathbf{0} + c\mathbf{0}$. Adding $-(c\mathbf{0})$ to both sides and regrouping, exactly as in the proof of Theorem 4.1, gives $\mathbf{0} = c\mathbf{0}$.
>
> (b) Suppose $\mathbf{v} + \mathbf{w} = \mathbf{0}$. Then $\mathbf{w} = \mathbf{w} + \mathbf{0} = \mathbf{w} + (\mathbf{v} + (-\mathbf{v})) = (\mathbf{w} + \mathbf{v}) + (-\mathbf{v}) = (\mathbf{v} + \mathbf{w}) + (-\mathbf{v}) = \mathbf{0} + (-\mathbf{v}) = -\mathbf{v}$. The steps use the zero rule, the negative rule, grouping, the order rule, the assumption, and the zero rule again (with $\mathbf{0} + \mathbf{u} = \mathbf{u} + \mathbf{0} = \mathbf{u}$).
>
> (c) $\mathbf{v} + (-1)\mathbf{v} = 1\mathbf{v} + (-1)\mathbf{v} = (1 + (-1))\mathbf{v} = 0\mathbf{v} = \mathbf{0}$ by Theorem 4.1. By (b), $(-1)\mathbf{v}$ is the negative $-\mathbf{v}$.
>
> (d) $\mathbf{v} = 1\mathbf{v} = \big(\tfrac1c\, c\big)\mathbf{v} = \tfrac1c\,(c\mathbf{v}) = \tfrac1c\,\mathbf{0} = \mathbf{0}$, using $1\mathbf{v} = \mathbf{v}$, the rule $a(b\mathbf{v}) = (ab)\mathbf{v}$, and part (a). ∎

> **Solution 4.4**
>
> (a) Subtract 2 times row 1 from row 2 and 3 times row 1 from row 3: the rows become $(1, 1 \mid b_1)$, $(0, 1 \mid b_2 - 2b_1)$, $(0, -2 \mid b_3 - 3b_1)$. Add 2 times row 2 to row 3: $(0, 0 \mid b_3 - 3b_1 + 2b_2 - 4b_1) = (0, 0 \mid -7b_1 + 2b_2 + b_3)$. So the condition is $7b_1 - 2b_2 - b_3 = 0$. Both columns pass: $7 - 4 - 3 = 0$ and $7 - 6 - 1 = 0$.
>
> (b) $7\cdot 2 - 2\cdot 5 - 4 = 0$, so yes. Back substitution: $x_2 = b_2 - 2b_1 = 5 - 4 = 1$ and $x_1 = b_1 - x_2 = 1$. Check: $(1, 2, 3) + (1, 3, 1) = (2, 5, 4)$.
>
> (c) $7 - 2 - 1 = 4 \neq 0$, so $(1, 1, 1)$ is not in $C(A)$.
>
> (d) The two columns are not multiples of each other, so $C(A)$ is the plane through the origin with equation $7b_1 - 2b_2 - b_3 = 0$.

> **Solution 4.5**
>
> For $A$, row 2 is twice row 1, so $A\mathbf{x} = \mathbf{0}$ is the single equation $x_1 - x_2 + 2x_3 = 0$. Choosing $x_2$ and $x_3$ freely, $x_1 = x_2 - 2x_3$, and $\mathbf{x} = x_2(1, 1, 0) + x_3(-2, 0, 1)$. So $N(A)$ is the plane through the origin spanned by $(1, 1, 0)$ and $(-2, 0, 1)$. Check: $1 - 1 + 0 = 0$ and $-2 - 0 + 2 = 0$.
>
> For $B$, subtract 2 times row 1 from row 2: $(0, 1, -1)$. So $x_2 = x_3$, and then $x_1 = x_2 - 2x_3 = -x_3$. So $N(B)$ is the line of multiples of $(-1, 1, 1)$. Check: $B(-1, 1, 1) = (-1 - 1 + 2,\ -2 - 1 + 3) = (0, 0)$.
>
> Every $\mathbf{x}$ in $N(B)$ satisfies the first equation of $B$, which is the only real equation of $A$. Adding an independent equation cut the plane down to a line inside it: $N(B) = N(A) \cap N(\begin{bmatrix} 2 & -1 & 3\end{bmatrix})$, as in Theorem 4.9.

> **Solution 4.6**
>
> (a) $C(I) = \mathbf{R}^3$ and $N(I) = \{\mathbf{0}\}$ in $\mathbf{R}^3$, since $I\mathbf{x} = \mathbf{x}$.
>
> (b) $C(0) = \{\mathbf{0}\}$ in $\mathbf{R}^3$ and $N(0) = \mathbf{R}^3$, since $0\mathbf{x} = \mathbf{0}$ for every $\mathbf{x}$.
>
> (c) Column 2 is $-3$ times column 1, so $C(A)$ is the line through $(2, -1)$ in $\mathbf{R}^2$. The equations reduce to $2x_1 - 6x_2 = 0$, so $x_1 = 3x_2$ and $N(A)$ is the line through $(3, 1)$ in $\mathbf{R}^2$. Check: $2\cdot 3 - 6\cdot 1 = 0$ and $-3 + 3 = 0$.
>
> (d) The columns are the numbers 1, 2, 3, vectors in $\mathbf{R}^1$; their combinations give every number, so $C(A) = \mathbf{R}^1$. The nullspace is the plane $x_1 + 2x_2 + 3x_3 = 0$ in $\mathbf{R}^3$, spanned by $(-2, 1, 0)$ and $(-3, 0, 1)$.
>
> (e) $C(A)$ is the line through $(1, 2, 3)$ in $\mathbf{R}^3$. The nullspace lives in $\mathbf{R}^1$: $x(1, 2, 3) = \mathbf{0}$ forces $x = 0$, so $N(A) = \{0\}$.

> **Solution 4.7**
>
> (a) With $y = z = 0$ the equation gives $x = 8$: the point $(8, 0, 0)$.
>
> (b) Solve for $x$: $x = 8 - 2y + 4z$. Then $(x, y, z) = (8 - 2y + 4z,\ y,\ z) = (8, 0, 0) + y(-2, 1, 0) + z(4, 0, 1)$, with $y$ and $z$ arbitrary. Check the two directions in the left side: $-2 + 2 - 0 = 0$ and $4 + 0 - 4 = 0$.
>
> (c) The origin gives $0 \neq 8$, so the plane is not a subspace. It is parallel to the plane $x + 2y - 4z = 0$, which is the nullspace of $A = \begin{bmatrix} 1 & 2 & -4\end{bmatrix}$ and is spanned by $(-2, 1, 0)$ and $(4, 0, 1)$. This is Theorem 4.8 with $\mathbf{x}_p = (8, 0, 0)$.

> **Solution 4.8**
>
> Split the input of $\begin{bmatrix} A & B\end{bmatrix}$ into its first $n$ and last $p$ components, $\mathbf{x}$ and $\mathbf{y}$. Block multiplication gives $\begin{bmatrix} A & B\end{bmatrix}\begin{bmatrix} \mathbf{x}\\ \mathbf{y}\end{bmatrix} = A\mathbf{x} + B\mathbf{y}$. Every output of the long matrix is therefore a vector of $C(A)$ plus a vector of $C(B)$. Conversely, a vector $\mathbf{s} + \mathbf{t}$ with $\mathbf{s} = A\mathbf{x}$ and $\mathbf{t} = B\mathbf{y}$ is the output for the input $(\mathbf{x}, \mathbf{y})$. So the two sets are equal. ∎
>
> Example: $C(A)$ is the line through $(1, 0, 1)$ and $C(B)$ the line through $(0, 1, 1)$. Their sum is the column space of $\begin{bmatrix} 1 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix}$, the plane of all $(c, d, c + d)$, which is $z = x + y$.

> **Solution 4.9**
>
> If $S$ is contained in $T$, the union is $T$, a subspace; likewise if $T$ is contained in $S$.
>
> Conversely, suppose $S \cup T$ is a subspace but neither contains the other. Then there is a vector $\mathbf{s}$ in $S$ that is not in $T$, and a vector $\mathbf{t}$ in $T$ that is not in $S$. The sum $\mathbf{s} + \mathbf{t}$ lies in the union, so it is in $S$ or in $T$. If it is in $S$, then $\mathbf{t} = (\mathbf{s} + \mathbf{t}) + (-1)\mathbf{s}$ is a combination of two vectors of $S$, so $\mathbf{t}$ is in $S$: a contradiction. If it is in $T$, then $\mathbf{s} = (\mathbf{s} + \mathbf{t}) + (-1)\mathbf{t}$ is in $T$: again a contradiction. So one subspace must contain the other. ∎
>
> The two axes of $\mathbf{R}^2$ show the argument in action: $\mathbf{s} = (1, 0)$, $\mathbf{t} = (0, 1)$, and $\mathbf{s} + \mathbf{t} = (1, 1)$ is on neither axis.

> **Solution 4.10**
>
> (a) The combinations are $c(1, 1, 0) + d(0, 2, 1) = (c,\ c + 2d,\ d)$. So $y = x + 2z$, that is $x - y + 2z = 0$. Both spanning vectors pass: $1 - 1 + 0 = 0$ and $0 - 2 + 2 = 0$.
>
> (b) $(3, 5, 1)$: $3 - 5 + 2 = 0$, so it is in $P$; indeed $c = 3$, $d = 1$ give $(3, 3 + 2, 1)$. $(1, 0, 1)$: $1 - 0 + 2 = 3 \neq 0$, so it is not.
>
> (c) $z = 0$ forces $d = 0$, leaving $(c, c, 0)$: the line through $(1, 1, 0)$.
>
> (d) $P = N(\begin{bmatrix} 1 & -1 & 2\end{bmatrix})$, and $P = C\Big(\begin{bmatrix} 1 & 0\\ 1 & 2\\ 0 & 1\end{bmatrix}\Big)$: the equation description and the spanning description of the same plane.

> **Solution 4.11**
>
> (a) Subspace: $(cA + dB)^{\mathsf T} = cA^{\mathsf T} + dB^{\mathsf T} = cA + dB$.
>
> (b) Subspace: $(cA + dB)^{\mathsf T} = c(-A) + d(-B) = -(cA + dB)$.
>
> (c) Subspace: the trace of $cA + dB$ is $c$ times the trace of $A$ plus $d$ times the trace of $B$, which is $0$.
>
> (d) Not a subspace: the zero matrix is not invertible.
>
> (e) Not a subspace: $\begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix} + \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix} = I$ is invertible.
>
> (f) Not a subspace: the zero matrix has $a_{11} = 0$.
>
> (g) Subspace: if $AN = NA$ and $BN = NB$, then $(cA + dB)N = cAN + dBN = cNA + dNB = N(cA + dB)$.
>
> (h) Not a subspace: $N^2 = 0$ and $(N^{\mathsf T})^2 = 0$, but $N + N^{\mathsf T} = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ has square $I$.

> **Solution 4.12**
>
> (a) Subspace, for the same reason as $y'' + y = 0$ in Section 4.7: $(cy + dz)'' + 4(cy + dz) = c(y'' + 4y) + d(z'' + 4z) = 0$. It contains $\cos 2x$ and $\sin 2x$, since $(\cos 2x)'' = -4\cos 2x$ and $(\sin 2x)'' = -4\sin 2x$.
>
> (b) Not a subspace: the zero function gives $0 \neq 8$. The constant $y = 2$ is a solution, since $0 + 4\cdot 2 = 8$. If $y$ is any solution, then $(y - 2)'' + 4(y - 2) = 8 - 8 = 0$, so $y - 2$ is in the space (a). Hence the solutions are exactly $y = 2 + z$ with $z$ a solution of (a), for example $2 + 3\cos 2x - \sin 2x$: the pattern of Theorem 4.8.
>
> (c) Not a subspace: $x^2$ and $-x^2 + x$ have degree 2, but their sum $x$ has degree 1 (and the zero polynomial is missing).
>
> (d) Subspace: $c(a + bx + ex^2) + d(a' + b'x + e'x^2)$ has degree at most 2.
>
> (e) Subspace: $(cf + dg)(1) = c\cdot 0 + d\cdot 0 = 0$.
>
> (f) Not a subspace: the zero function has value 0 at 1.
>
> (g) Not a subspace: $f(x) = 1$ is in the set, $(-1)f$ is not.

> **Solution 4.13**
>
> (a) False: the zero matrix is not invertible (Lecture 13).
>
> (b) True: the columns have 3 components, and $\mathbf{x}$ has 5.
>
> (c) True: the same equations in a different order have the same solutions (Theorem 2.1).
>
> (d) False: for $A = \begin{bmatrix} 1 & 1\\ 0 & 0\end{bmatrix}$ the column space is the multiples of $(1, 0)$; after the exchange it is the multiples of $(0, 1)$. The nullspace, the multiples of $(1, -1)$, is the same for both.
>
> (e) True: $C(A)$ is a subspace, so it contains the combination $1\mathbf{b} + (-3)\mathbf{b}'$.
>
> (f) False: it is a subspace only for $\mathbf{b} = \mathbf{0}$. For $\mathbf{b} \neq \mathbf{0}$ the zero vector is not a solution.

> **Solution 4.14**
>
> (a) A vector $t(1, 2, 3)$ of $L$ lies in $P$ when $t + 2t + 3t = 6t = 0$, so $t = 0$. Hence $P \cap L = \{\mathbf{0}\}$, as for Strang's plane and line.
>
> (b) Try $\mathbf{b} = \mathbf{p} + c(1, 2, 3)$. Then $\mathbf{p} = \mathbf{b} - c(1, 2, 3)$ must have components adding to zero: $b_1 + b_2 + b_3 - 6c = 0$. So take $c = (b_1 + b_2 + b_3)/6$ and $\mathbf{p} = \mathbf{b} - c(1, 2, 3)$. Every $\mathbf{b}$ splits, and $P + L = \mathbf{R}^3$.
>
> (c) For $\mathbf{b} = (6, 0, 0)$: $c = 1$, the $L$-part is $(1, 2, 3)$, and $\mathbf{p} = (5, -2, -3)$, whose components add to zero. Check: $(5, -2, -3) + (1, 2, 3) = (6, 0, 0)$. The split is unique because $c$ was forced. In general, two splits $\mathbf{p} + \mathbf{t} = \mathbf{p}' + \mathbf{t}'$ give $\mathbf{p} - \mathbf{p}' = \mathbf{t}' - \mathbf{t}$, a vector in both subspaces. Here the intersection is $\{\mathbf{0}\}$, so the splits agree; in Worked example 4.4 the intersection was a line, and that line was exactly the freedom in the split.

> **Solution 4.15**
>
> (a) $A\mathbf{x} = x_1(1, 1, 1, 1, 1) + x_2(0, 1, 2, 3, 4)$ has components $x_1 + x_2t$ for $t = 0, \ldots, 4$: the readings of the straight line with intercept $x_1$ and slope $x_2$. So $\mathbf{b} = A\mathbf{x}$ for some $\mathbf{x}$ exactly when the readings lie on a line.
>
> (b) If $b_k = x_1 + x_2(k - 1)$ for $k = 1, \ldots, 5$, each second difference is $(x_1 + x_2s) - 2(x_1 + x_2(s + 1)) + (x_1 + x_2(s + 2)) = x_2(s - 2s - 2 + s + 2) = 0$. Conversely, if the three second differences vanish, then $b_2 - b_1 = b_3 - b_2 = b_4 - b_3 = b_5 - b_4$; call this common step $s$. Then $b_k = b_1 + (k - 1)s$, which is the line with $x_1 = b_1$ and $x_2 = s$. So $\mathbf{b}$ is in $C(A)$.
>
> (c) $(2, 5, 8, 11, 14)$: every step is 3, the second differences are $2 - 10 + 8 = 0$, $5 - 16 + 11 = 0$, $8 - 22 + 14 = 0$, and $\mathbf{x} = (2, 3)$. Check: $2 + 3t$ at $t = 4$ is 14. $(1, 2, 4, 8, 16)$: second differences $1 - 4 + 4 = 1$, $2 - 8 + 8 = 2$, $4 - 16 + 16 = 4$, not zero, so no exact fit exists.
>
> (d) $x_1(1, 1, 1, 1, 1) + x_2(0, 1, 2, 3, 4) = \mathbf{0}$: the first component gives $x_1 = 0$, then the second gives $x_2 = 0$. So $N(A) = \{\mathbf{0}\}$, and by Theorem 4.8 an exact fit, when it exists, is unique. Compare the laboratory model, whose redundant third clock made the nullspace a line. When the data are not exactly on a line, Chapter 8 finds the best-fitting line instead.

> **Solution 4.16**
>
> (a) The balanced plans are the nullspace of the 1 by 4 matrix $\begin{bmatrix} 1 & 1 & 1 & 1\end{bmatrix}$, so they form a subspace of $\mathbf{R}^4$ by Theorem 4.7. Adding two balanced plans, or scaling one, keeps the total at zero.
>
> (b) For a balanced $\mathbf{v}$, take the coefficients $v_1$, $v_1 + v_2$ and $v_1 + v_2 + v_3$. Then $v_1(1, -1, 0, 0) + (v_1 + v_2)(0, 1, -1, 0) + (v_1 + v_2 + v_3)(0, 0, 1, -1)$ has components $v_1$; $-v_1 + v_1 + v_2 = v_2$; $-(v_1 + v_2) + (v_1 + v_2 + v_3) = v_3$; and $-(v_1 + v_2 + v_3) = v_4$, where the last step uses $v_1 + v_2 + v_3 + v_4 = 0$.
>
> (c) For $(5, -2, 1, -4)$, which is balanced since $5 - 2 + 1 - 4 = 0$, the coefficients are $5$, $3$, $4$. Check: $5(1, -1, 0, 0) + 3(0, 1, -1, 0) + 4(0, 0, 1, -1) = (5, -5 + 3, -3 + 4, -4) = (5, -2, 1, -4)$. Interpretation: the coefficient of the $k$-th neighbour transfer is the combined net gain of accounts 1 to $k$. If money could only pass between neighbouring accounts, it is exactly the amount that must pass from account $k + 1$ to account $k$: here 5 from account 2 to account 1, 3 from account 3 to account 2, and 4 from account 4 to account 3. Check account 2: it receives 3 and passes on 5, a net change of $-2$.

> **Solution 4.17**
>
> (a) Choose a nonzero $\mathbf{v}$ in $S$. Every multiple of $\mathbf{v}$ is in $S$. If $\mathbf{u}$ is any vector of $S$, then by assumption $\mathbf{u}$ and $\mathbf{v}$ are multiples of one another; either $\mathbf{u} = k\mathbf{v}$, or $\mathbf{v} = k\mathbf{u}$ with $k \neq 0$ (because $\mathbf{v} \neq \mathbf{0}$), and then $\mathbf{u} = (1/k)\mathbf{v}$. So $S$ is exactly the line of multiples of $\mathbf{v}$.
>
> (b) $S$ is closed under combinations, so it contains every $c\mathbf{v} + d\mathbf{w}$, which is the plane $P$.
>
> (c) Suppose $a\mathbf{v} + b\mathbf{w} + c\mathbf{z} = \mathbf{0}$. If $c \neq 0$, then $\mathbf{z} = -(a/c)\mathbf{v} - (b/c)\mathbf{w}$ would lie in $P$; so $c = 0$. Then $a\mathbf{v} + b\mathbf{w} = \mathbf{0}$. If $a \neq 0$, then $\mathbf{v} = -(b/a)\mathbf{w}$ is a multiple of $\mathbf{w}$; if $a = 0$ and $b \neq 0$, then $\mathbf{w} = \mathbf{0} = 0\mathbf{v}$ is a multiple of $\mathbf{v}$. Both are excluded, so $a = b = 0$. Hence the 3 by 3 matrix $M$ with columns $\mathbf{v}, \mathbf{w}, \mathbf{z}$ has $N(M) = \{\mathbf{0}\}$. By Theorem 2.7, statement (3) implies statement (4): $M\mathbf{x} = \mathbf{b}$ has a solution for every $\mathbf{b}$ in $\mathbf{R}^3$. Every $\mathbf{b}$ is therefore a combination of $\mathbf{v}, \mathbf{w}, \mathbf{z}$, all of which are in $S$, so $S = \mathbf{R}^3$.
>
> Putting the parts together: $S$ is $\{\mathbf{0}\}$; or every two of its vectors are multiples of each other and it is a line, by (a); or it contains two vectors that are not, and it is the plane $P$ of (b) if it has nothing outside $P$, and $\mathbf{R}^3$ by (c) otherwise. ∎

## 4.9 Summary

A vector space is a collection of vectors in which every linear combination stays inside. The eight rules of arithmetic must hold, but in practice the question is closure. Every vector space contains the zero vector, because $0\mathbf{v} = \mathbf{0}$. A subspace is a subset of a vector space that is closed under combinations; it automatically contains $\mathbf{0}$. The subspaces of $\mathbf{R}^2$ are $\{\mathbf{0}\}$, the lines through the origin, and the whole plane; in $\mathbf{R}^3$ the planes through the origin join the list. Lines and planes that miss the origin, quadrants, discs and unions of different lines are not subspaces. The span of a few vectors is the smallest subspace containing them.

Every $m$ by $n$ matrix creates two subspaces. The column space $C(A)$, in $\mathbf{R}^m$, contains all combinations of the columns, which are all the outputs $A\mathbf{x}$; the system $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{b}$ is in $C(A)$, and elimination on $\begin{bmatrix} A & \mathbf{b}\end{bmatrix}$ turns that condition into equations. The nullspace $N(A)$, in $\mathbf{R}^n$, contains all solutions of $A\mathbf{x} = \mathbf{0}$. When $\mathbf{b} \neq \mathbf{0}$ the solutions of $A\mathbf{x} = \mathbf{b}$ do not form a subspace, but they are one particular solution plus the whole nullspace. Intersections and sums of subspaces are subspaces; unions usually are not. Matrices and functions form vector spaces too, with the same definitions.

- Vector space: closed under $c\mathbf{v} + d\mathbf{w}$; always contains $\mathbf{0}$.
- Subspace test: $\mathbf{0}$ is in $S$, and $c\mathbf{v} + d\mathbf{w}$ is in $S$ whenever $\mathbf{v}, \mathbf{w}$ are.
- $C(A) = $ all $A\mathbf{x}$ (in $\mathbf{R}^m$); $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{b}$ is in $C(A)$.
- $N(A) = $ all $\mathbf{x}$ with $A\mathbf{x} = \mathbf{0}$ (in $\mathbf{R}^n$); it is a subspace because $A(c\mathbf{v} + d\mathbf{w}) = cA\mathbf{v} + dA\mathbf{w}$.
- All solutions of $A\mathbf{x} = \mathbf{b}$: $\mathbf{x}_p + N(A)$, a shifted copy of the nullspace.
- Column spaces are built up from spanning vectors; nullspaces are cut down by equations.
- $S \cap T$ and $S + T$ are subspaces; $S \cup T$ is one only if one subspace contains the other.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 5 (video transcript), second half: vector spaces as sets closed under addition and scalar multiplication, $\mathbf{R}^2$, $\mathbf{R}^3$ and $\mathbf{R}^n$, why the origin must be included, the eight rules, the first quadrant as a set that is not closed, lines through the origin as subspaces and lines that miss it as non-examples, the list of subspaces of $\mathbf{R}^2$ and $\mathbf{R}^3$, a line in $\mathbf{R}^2$ versus $\mathbf{R}^1$, and the column space of a 3 by 2 matrix filling a plane.
- 18.06 Lecture 6 (video transcript): vector spaces and subspaces recapped as closure under combinations, the plane $P$ and line $L$ with their union (not a subspace) and intersection (a subspace, with proof), the column space of a 4 by 3 matrix, $A\mathbf{x} = \mathbf{b}$ solvable exactly when $\mathbf{b}$ is in $C(A)$, a dependent third column, the nullspace and the proof that it is a subspace, solutions of $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \neq \mathbf{0}$ not forming a subspace, and the two ways of describing a subspace.
- 18.06 Lectures 10 (end) and 11 (beginning): the space of 3 by 3 matrices, its symmetric, upper triangular and diagonal subspaces, their intersection and sum, the solution space of $y'' + y = 0$ as a nullspace, and rank-one matrices not forming a subspace.
- 18.06 Lecture 13 (review): invertible and singular matrices are not subspaces; row exchanges keep the nullspace but can change the column space. Adapted in Exercise 13.
- 18.06 Problem Set 3 solutions, Section 3.2 problems 18 (all points of the plane $x - 3y - z = 12$) and 36 (the nullspace of a stacked matrix is an intersection): used in Section 4.5, Theorem 4.9 and Exercise 7. The rest of Problem Set 3 (Sections 3.2 to 3.4: special solutions, rank, the complete solution) belongs to Chapter 5.
- 18.06 Exam 1 (Quiz 1) and solutions, problem 4 (deciding whether $\mathbf{b}$ is in the column space of a 3 by 2 matrix) and problem 2(b) (describing a column space more precisely than "all combinations of the columns"): adapted in Worked example 4.2 and Exercise 4.
- ZoomNotes for Linear Algebra (Gilbert Strang), Sections 1.4 (column space as all $A\mathbf{x}$, with the closure argument) and 3.1 (vector spaces and subspaces; the half-line, the invertible matrices and the singular matrices as non-examples; functions $ax + b$; spans).
- Author-created material, not from the course: the laboratory model with two clocks and its interpretation (column space as data a straight line fits; nullspace as non-identifiable parameters), all other numerical examples and exercises except those marked as adapted, the proofs of Theorems 4.1, 4.3, 4.5, 4.8 and 4.10, the subspace tester, the balanced-transfer application, and the superposition box.
