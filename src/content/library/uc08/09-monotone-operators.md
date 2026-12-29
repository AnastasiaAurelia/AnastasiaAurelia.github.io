## 9.1 One equation behind every optimality condition

Look back at the optimality conditions that earlier chapters have used. An unconstrained convex function $f$ is minimized at $x$ exactly when $0 \in \partial f(x)$ (Chapter 1). A convex function minimized over a convex set $C$ is optimal at $x$ when $0 \in \partial f(x) + N_C(x)$, where $N_C(x)$ is the normal cone that Chapter 2 met when it studied projection. For the equality-constrained problem "minimize $f(x)$ subject to $Ax = b$", a point $x$ together with a multiplier $y$ is optimal when $0 \in \partial f(x) + A^Ty$ and $0 = b - Ax$; Chapter 2 packed these two conditions into one "KKT operator" and noticed in passing that it was *monotone*.

All of these have the same shape. There is a rule $F$ that attaches to each point $x$ a *set* of vectors $F(x)$, and we want a point at which that set contains zero:

$$
\text{find } x \text{ such that } 0 \in F(x).
$$

The sets appear because subgradients are not unique: at the kink of $|x|$, every number in $[-1, 1]$ is a subgradient. So $F$ is not a function in the usual sense. The lecture on monotone operators in EE364b (Pilanci's slides, "Monotone Operators") takes this shape seriously. It builds a small algebra of set-valued maps, singles out a property called *monotonicity* that every one of the examples above enjoys, and then shows that a single construction, the *resolvent*, turns "find a zero of $F$" into "find a fixed point of a well-behaved map". Algorithms are then nothing more than ways of iterating that map.

The pay-off is large. The proximal point method, the proximal gradient method, projected gradient, iterative refinement for singular linear systems, and the method of multipliers (the augmented Lagrangian method) all turn out to be *one* idea, a fixed-point iteration of a resolvent, applied to different operators. Their convergence follows from two short theorems about nonexpansive maps. Chapter 10 takes the next step and splits a sum $\partial f + \partial g$ into its two pieces, which leads to Douglas–Rachford splitting and ADMM.

The chapter follows the order of the slides. Sections 9.2 to 9.4 set up relations, monotone operators and the special case of subdifferentials. Section 9.5 defines resolvents and proximal mappings. Section 9.6 treats the KKT operator and the multiplier-to-residual map. Section 9.7 is about nonexpansive operators, and Section 9.8 about fixed-point iterations. Sections 9.9 to 9.11 assemble the three algorithms, and Section 9.12 collects two variants from the exercises.

## 9.2 Relations: functions that may return sets

### The definition

A **relation** $F$ on $\mathbf{R}^n$ is simply a subset of $\mathbf{R}^n \times \mathbf{R}^n$, that is, a collection of pairs $(x, y)$ of vectors. That is the entire definition. A pair $(x, y) \in F$ should be read "$F$ relates $x$ to $y$", or "$y$ is one of the outputs of $F$ at $x$".

The slides overload the usual function notation. For a relation $F$ and a point $x$,

$$
F(x) = \{\, y \mid (x, y) \in F \,\},
$$

the set of all outputs at $x$. So we may think of $F$ as an *operator* that takes a vector $x \in \mathbf{R}^n$ and returns a set $F(x) \subseteq \mathbf{R}^n$, possibly empty, possibly a single vector, possibly infinitely many. Two derived objects come up constantly:

$$
\operatorname{dom} F = \{\, x \mid \text{there is a } y \text{ with } (x, y) \in F \,\}, \qquad
\operatorname{gr} F = \{\, (x, y) \in \mathbf{R}^n \times \mathbf{R}^n \mid x \in \operatorname{dom} F,\ y \in F(x) \,\}.
$$

The **domain** is the set of inputs at which $F$ returns at least one output. The **graph** is the set of pairs itself; since a relation *is* its set of pairs, $\operatorname{gr} F$ and $F$ are the same set, and the separate name is only a reminder of the picture. When $n = 1$ the graph lives in the plane, and drawing it is the best way to understand a relation.

If $F(x)$ is a single vector $\{y\}$ for every $x \in \operatorname{dom} F$, we write $F(x) = y$ instead of $F(x) = \{y\}$ and call $F$ a **function** (or *single-valued*). Every ordinary map $f: C \to \mathbf{R}^n$ with $C \subseteq \mathbf{R}^n$ is a relation, namely its graph $\{(x, f(x)) \mid x \in C\}$. The slides point out the one ambiguity this causes: $f(x)$ may mean the vector $f(x)$ or the set $\{f(x)\}$. The context always makes clear which is meant.

An analogy helps. Think of an ordinary function as a vending machine: you press a button and exactly one item comes out. A relation is a machine that may give you nothing, one item, or a whole tray of items. The analogy breaks in one respect that matters later: for relations, "inverting the machine" is always possible (just swap inputs and outputs), whereas inverting a function usually is not.

### A catalogue of examples

The slides list a few relations worth keeping in mind (we write them for general $n$):

- the **empty relation** $\emptyset$, which relates nothing to anything ($\operatorname{dom}\emptyset = \emptyset$);
- the **full relation** $\mathbf{R}^n \times \mathbf{R}^n$, which relates every $x$ to every $y$;
- the **identity** $I = \{(x, x) \mid x \in \mathbf{R}^n\}$, so $I(x) = x$;
- the **zero relation** $0 = \{(x, 0) \mid x \in \mathbf{R}^n\}$, so $0(x) = 0$;
- the **unit circle** $\{(x_1, x_2) \mid x_1^2 + x_2^2 = 1\}$, a relation on $\mathbf{R}$ that relates $x_1 = 0.6$ to both $x_2 = 0.8$ and $x_2 = -0.8$, and relates $x_1 = 2$ to nothing;
- the **subdifferential relation** $\partial f = \{(x, g) \mid x \in \mathbf{R}^n,\ g \in \partial f(x)\}$ of a convex function $f$.

The last example is the one this chapter is built on. For a differentiable convex $f$ it is the graph of the gradient map $\nabla f$. Where $f$ has kinks it contains whole sets of subgradients.

> **Worked example 9.1: the subdifferential of $|x|$ as a relation, and its inverse**
>
> Let $f(x) = |x|$ on $\mathbf{R}$. For $x < 0$ the function is $-x$, with derivative $-1$. For $x > 0$ it is $x$, with derivative $1$. At $x = 0$ a number $g$ is a subgradient when $|z| \ge 0 + g(z - 0) = gz$ for all $z$, which holds exactly when $|g| \le 1$. So the relation $F = \partial f$ is
>
> $F(x) = \{-1\}$ for $x < 0$, $\quad F(0) = [-1, 1]$, $\quad F(x) = \{1\}$ for $x > 0$.
>
> Its graph is a horizontal ray at height $-1$ over the negative axis, a vertical segment from $(0, -1)$ to $(0, 1)$, and a horizontal ray at height $1$ over the positive axis: a staircase with a single riser. Note $\operatorname{dom} F = \mathbf{R}$, and $F$ is single-valued everywhere except at $0$.
>
> Now swap every pair. The **inverse relation** $F^{-1}$ contains $(g, x)$ whenever $(x, g) \in F$. Reading off the three pieces:
>
> - $g = -1$ is related (by $F$) to every $x \le 0$, so $F^{-1}(-1) = (-\infty, 0]$;
> - every $g$ with $-1 < g < 1$ is related only to $x = 0$, so $F^{-1}(g) = \{0\}$;
> - $g = 1$ gives $F^{-1}(1) = [0, \infty)$;
> - for $|g| > 1$ no $x$ has $g \in F(x)$, so $F^{-1}(g) = \emptyset$.
>
> So $\operatorname{dom} F^{-1} = [-1, 1]$. Sanity check with a specific pair: $(-2.7, -1) \in F$ because $|x|$ has slope $-1$ at $x = -2.7$, and correspondingly $-2.7 \in F^{-1}(-1) = (-\infty, 0]$. The graph of $F^{-1}$ is the graph of $F$ reflected in the diagonal line $y = x$: a vertical ray down from $(-1, 0)$, a horizontal segment from $(-1, 0)$ to $(1, 0)$, and a vertical ray up from $(1, 0)$.

<!-- visual:f9-1 -->

The figure shows the two graphs side by side. On the left is $\partial|x|$, with the vertical riser at $x = 0$ drawn as a solid segment because every value in $[-1, 1]$ belongs to it. On the right is the inverse, the same set reflected in the diagonal. Notice that the inverse of a function with a kink is a relation with two vertical rays: where $F$ had a flat piece (many inputs, one output) the inverse has a vertical piece (one input, many outputs), and vice versa. Section 9.4 will identify this inverse as the subdifferential of another convex function.

### Operations on relations

Because relations are just sets of pairs, we can combine them freely. The slides define four operations. For relations $F$ and $G$ on $\mathbf{R}^n$ and a scalar $\alpha$:

- **inverse**: $F^{-1} = \{(y, x) \mid (x, y) \in F\}$;
- **composition**: $FG = \{(x, y) \mid \text{there is a } z \text{ with } (x, z) \in G,\ (z, y) \in F\}$;
- **scalar multiplication**: $\alpha F = \{(x, \alpha y) \mid (x, y) \in F\}$;
- **addition**: $F + G = \{(x, y + z) \mid (x, y) \in F,\ (x, z) \in G\}$.

Two remarks on reading these definitions. In the composition, $FG$ means "first $G$, then $F$", as for functions: $(FG)(x)$ collects $F(z)$ over all $z \in G(x)$. (The slides write the pairs as $(x, z) \in F$, $(z, y) \in G$, which is the opposite order; the order matters only for bookkeeping, and every composition used in this chapter, such as $(I + \lambda\partial g)^{-1}(I - \lambda\nabla f)$, means "apply the right-hand operator first".) In the sum, $(F + G)(x) = \{y + z \mid y \in F(x),\ z \in G(x)\}$ is the set of all sums of one output of each, so $\operatorname{dom}(F + G) = \operatorname{dom} F \cap \operatorname{dom} G$. This is exactly the set addition (Minkowski sum) that appears in the sum rule $\partial(f + g)(x) \supseteq \partial f(x) + \partial g(x)$.

Two things that look obviously true are false for relations. First, $F^{-1}F$ need not be the identity: for $F = \partial|x|$, $(F^{-1}F)(5) = F^{-1}(1) = [0, \infty)$, which contains $5$ but much else besides. Second, $F - F$ is not the zero relation: $(F - F)(0) = [-1, 1] - [-1, 1] = [-2, 2]$. The algebra is useful, but only the identities we actually prove may be used.

### Generalized equations

The goal of the whole chapter is to solve a **generalized equation**

$$
0 \in R(x), \qquad \text{equivalently, find } x \text{ with } (x, 0) \in R .
$$

Its solution set is $X = \{x \in \operatorname{dom} R \mid 0 \in R(x)\}$, also called the **zero set** of $R$. When $R$ is a function this is an ordinary system of equations $R(x) = 0$. When $R = \partial f$ for a convex function $f: \mathbf{R}^n \to \mathbf{R}$, the condition $0 \in \partial f(x)$ says that $f(z) \ge f(x) + 0^T(z - x) = f(x)$ for every $z$: the solution set is precisely the set of minimizers of $f$. For $f = |x|$, the solution set of $0 \in \partial f(x)$ is $\{0\}$, because only the riser at $x = 0$ crosses the horizontal axis.

A generalized equation can be solved, in principle, by inverting: $x$ solves $0 \in R(x)$ if and only if $x \in R^{-1}(0)$. For $\partial|x|$ we found $F^{-1}(0) = \{0\}$, consistent. But computing $R^{-1}$ is as hard as the original problem. The resolvent of Section 9.5 is a cleverer inverse that is always easy to work with.

## 9.3 Monotone operators

### The definition

Not every relation leads to a tractable generalized equation; the unit circle, for instance, has nothing to do with optimization. The property that singles out the useful ones is the following.

> **Definition 9.1 (monotone and maximal monotone operators)**
>
> A relation $F$ on $\mathbf{R}^n$ is a **monotone operator** if
>
> $(u - v)^T(x - y) \ge 0$ for all $(x, u) \in F$ and $(y, v) \in F$.
>
> A monotone operator $F$ is **maximal monotone** if there is no monotone operator that properly contains it, that is, no monotone $G$ with $F \subseteq G$ and $F \ne G$.

Read the inequality as a statement about two inputs and two outputs. Take any two points $x, y$ of the domain and any outputs $u \in F(x)$, $v \in F(y)$. The change in output, $u - v$, must make a non-obtuse angle with the change in input, $x - y$: their inner product is non-negative. In one dimension, $(u - v)(x - y) \ge 0$ says that if $x > y$ then $u \ge v$: a monotone relation on $\mathbf{R}$ is a "non-decreasing" relation, which is where the name comes from. In several dimensions the condition does not say that each output coordinate increases with each input coordinate; it says only that moving the input in some direction never moves the output *backwards* in that direction.

Here is the intuition to carry. Imagine particles that move with velocity $-F(x)$, the way gradient descent moves downhill along $-\nabla f$; the zeros of $F$ are the resting points. For two particles at $x$ and $y$, the squared distance between them changes at the rate $\frac{d}{dt}\|x - y\|_2^2 = -2(F(x) - F(y))^T(x - y)$. Monotonicity says exactly that this rate is never positive: under a monotone field, particles never drift apart. That is the seed of every convergence proof in this chapter. Gradient fields of convex functions are the model case: the gradient of a bowl points outwards, and two points on the bowl have gradients that separate as the points separate. The analogy breaks for operators that are not gradients at all, such as rotations, which are monotone (Worked example 9.2) but have no potential function behind them.

Why "maximal"? Monotonicity is a constraint on *pairs* of points, so removing points from a monotone relation keeps it monotone. A relation could be monotone simply because it is missing most of its graph, for instance a single point. Maximality rules this out: a maximal monotone operator cannot be enlarged at all without violating monotonicity. The slides note that solving generalized equations $0 \in F(x)$ with maximal monotone $F$ captures many problems in convex optimization, and the theorems of this chapter (convexity of the zero set, full domain of the resolvent) need maximality.

### Maximal monotone operators on the real line

On $\mathbf{R}$ there is a complete geometric description, stated in the slides: a relation is maximal monotone if and only if its graph is a *connected curve with no endpoints, with non-negative slope*. "Non-negative slope" includes vertical pieces (infinite slope) and horizontal pieces (zero slope); what is forbidden is a piece that goes down as it goes right, a gap, or a curve that stops.

<!-- visual:f9-2 -->

The figure shows three relations on $\mathbf{R}$. On the left, $F(x) = x^3 - x$ is not monotone: between $x = -1/\sqrt3$ and $x = 1/\sqrt3$ the graph decreases, and the two points $x = -0.5$, $y = 0.5$ give $u - v = (-0.125 + 0.5) - (0.125 - 0.5) = 0.75$ while $x - y = -1$, a negative product $-0.75$. In the middle, the "sign" relation with $F(x) = -1$ for $x < 0$, $F(0) = \{0\}$, $F(x) = 1$ for $x > 0$ is monotone (any two outputs are ordered like their inputs) but not maximal: the dashed point $(0, 0.5)$ can be added without breaking monotonicity, because $0.5 - (-1) > 0$ pairs with $0 - x > 0$ for $x < 0$, and $0.5 - 1 < 0$ pairs with $0 - x < 0$ for $x > 0$. On the right, the relation $\partial f$ of $f(x) = |x| + x^2/2$, whose graph is the line $x - 1$ for $x < 0$, the riser $[-1, 1]$ at $x = 0$, and the line $x + 1$ for $x > 0$, is maximal monotone: one unbroken curve, rising or vertical everywhere, running off to infinity at both ends. Notice how the "fix" that makes the middle relation maximal is to fill the gap with the whole vertical segment $[-1, 1]$: that turns it into $\partial|x|$.

### Basic properties

The slides list the properties that make monotone operators a flexible class. Each has a short proof, and the proofs are worth doing because they show which hypothesis is used where.

> **Theorem 9.1 (operations that preserve monotonicity)**
>
> Let $F$ and $G$ be monotone operators on $\mathbf{R}^n$.
>
> (a) **Sum.** $F + G$ is monotone.
>
> (b) **Non-negative scaling.** $\alpha F$ is monotone for every $\alpha \ge 0$.
>
> (c) **Inverse.** $F^{-1}$ is monotone.
>
> (d) **Congruence.** If $F$ is monotone on $\mathbf{R}^n$ and $A \in \mathbf{R}^{n \times m}$, then the relation $z \mapsto A^TF(Az)$ on $\mathbf{R}^m$ is monotone.

**Proof.** (a) Take $(x, u_1 + u_2)$ and $(y, v_1 + v_2)$ in $F + G$, with $u_1 \in F(x)$, $u_2 \in G(x)$, $v_1 \in F(y)$, $v_2 \in G(y)$. Then $(u_1 + u_2 - v_1 - v_2)^T(x - y) = (u_1 - v_1)^T(x - y) + (u_2 - v_2)^T(x - y)$, a sum of two non-negative numbers.

(b) A pair of $\alpha F$ has the form $(x, \alpha u)$ with $u \in F(x)$, so $(\alpha u - \alpha v)^T(x - y) = \alpha(u - v)^T(x - y) \ge 0$ because both factors are non-negative. For $\alpha < 0$ the sign would flip, which is why the hypothesis is needed.

(c) The pairs of $F^{-1}$ are $(u, x)$ with $(x, u) \in F$. For two such pairs $(u, x)$ and $(v, y)$, the monotonicity expression is $(x - y)^T(u - v)$, which is the same number as $(u - v)^T(x - y) \ge 0$. The inner product is symmetric, so swapping the roles of input and output costs nothing.

(d) A pair of the new relation is $(z, A^Tu)$ with $u \in F(Az)$. For two pairs $(z, A^Tu)$ and $(w, A^Tv)$, with $u \in F(Az)$, $v \in F(Aw)$:

$$
(A^Tu - A^Tv)^T(z - w) = (u - v)^T A(z - w) = (u - v)^T(Az - Aw) \ge 0,
$$

using $(A^Tp)^Tq = p^T(Aq)$ and the monotonicity of $F$ at the points $Az$ and $Aw$. ∎

Property (d) is how the operator $A^T\partial f(Ax)$, which appears when we differentiate $f(Ax)$, inherits monotonicity from $\partial f$.

### Affine operators

The simplest single-valued operators are affine: $F(x) = Ax + b$ with $A \in \mathbf{R}^{n \times n}$, $b \in \mathbf{R}^n$. The slides give an exact test.

> **Theorem 9.2 (monotone affine operators)**
>
> $F(x) = Ax + b$ is monotone if and only if $A + A^T \succeq 0$, that is, the symmetric matrix $A + A^T$ is positive semidefinite.

**Proof.** For two points $x, y$, write $d = x - y$. Then $F(x) - F(y) = Ad$ (the $b$ cancels), and the monotonicity expression is $(Ad)^Td = d^TA^Td = d^TAd$; since $d^TAd$ is a number it equals its own transpose $d^TA^Td$, so

$$
(F(x) - F(y))^T(x - y) = d^TAd = \tfrac12\,d^T(A + A^T)d .
$$

As $x$ and $y$ range over $\mathbf{R}^n$, $d$ ranges over all of $\mathbf{R}^n$. So the expression is non-negative for all pairs exactly when $d^T(A + A^T)d \ge 0$ for all $d$, which is the definition of $A + A^T \succeq 0$. ∎

Only the *symmetric part* $\frac12(A + A^T)$ matters. A matrix can be far from symmetric and still monotone, and then $F$ is not the gradient of any function (gradients of twice-differentiable functions have symmetric Jacobians).

> **Worked example 9.2: three affine operators**
>
> (i) $A = \begin{bmatrix} 1 & 2\\ -2 & 1\end{bmatrix}$. Here $A + A^T = \begin{bmatrix} 2 & 0\\ 0 & 2\end{bmatrix} = 2I \succeq 0$, so $F(x) = Ax$ is monotone; in fact $d^TAd = d_1^2 + 2d_1d_2 - 2d_2d_1 + d_2^2 = \|d\|_2^2$. Check with $x = (1, 0)$, $y = (0, 1)$: $Ax = (1, -2)$, $Ay = (2, 1)$, so $(Ax - Ay)^T(x - y) = (-1, -3)^T(1, -1) = -1 + 3 = 2 = \|x - y\|_2^2$. Since $A \ne A^T$, $F$ is not a gradient field.
>
> (ii) $J = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, the rotation by $90°$. Here $J + J^T = 0$, so $J$ is monotone, with $d^TJd = 0$ for every $d$: the output difference is always exactly perpendicular to the input difference. Monotone, but only just. This operator will be the counterexample in Section 9.8.
>
> (iii) $B = \begin{bmatrix} 1 & 3\\ 0 & 1\end{bmatrix}$. Here $B + B^T = \begin{bmatrix} 2 & 3\\ 3 & 2\end{bmatrix}$ has eigenvalues $2 \pm 3$, that is $5$ and $-1$, so it is not positive semidefinite and $F(x) = Bx$ is not monotone. The eigenvector for $-1$ is $d = (1, -1)$, which gives an explicit violating pair: $x = (1, -1)$, $y = (0, 0)$, $Bx - By = (1 - 3, -1) = (-2, -1)$, and $(Bx - By)^T(x - y) = -2 + 1 = -1 < 0$. Every diagonal entry of $B$ is positive, yet $B$ is not monotone: the large off-diagonal entry wins.

### The zero set of a maximal monotone operator is convex

The last property on the slides' list is the deepest: if $F$ is maximal monotone, its zero set $\{x \mid 0 \in F(x)\}$ is convex. This is what makes "the solution set" of a monotone generalized equation a well-behaved object, exactly like the set of minimizers of a convex function. The proof is a neat use of maximality.

> **Theorem 9.3 (zero sets)**
>
> If $F$ is maximal monotone on $\mathbf{R}^n$, then
>
> $\{x \mid 0 \in F(x)\} = \bigcap_{(y, v) \in F}\{\, x \mid v^T(x - y) \le 0 \,\}$.
>
> In particular the zero set is closed and convex.

**Proof.** Call the left side $X$ and the right side $Y$.

$X \subseteq Y$. If $0 \in F(x)$, then $(x, 0) \in F$, and monotonicity applied to the pairs $(x, 0)$ and $(y, v)$ gives $(0 - v)^T(x - y) \ge 0$, that is $v^T(x - y) \le 0$, for every $(y, v) \in F$. So $x \in Y$.

$Y \subseteq X$. Let $x \in Y$, and consider the enlarged relation $G = F \cup \{(x, 0)\}$. Pairs taken from $F$ satisfy the monotonicity inequality because $F$ is monotone; a pair consisting of $(x, 0)$ and some $(y, v) \in F$ satisfies it because $x \in Y$; and the pair $(x, 0)$ with itself gives $0 \ge 0$. So $G$ is monotone and contains $F$. By maximality $G = F$, so $(x, 0) \in F$, that is $x \in X$.

Each set $\{x \mid v^T(x - y) \le 0\}$ is a closed halfspace (or all of $\mathbf{R}^n$ when $v = 0$), which is closed and convex. Any intersection of closed convex sets is closed and convex. ∎

Maximality is genuinely needed. The relation $F = \{(-1, 0), (1, 0)\}$ on $\mathbf{R}$, with just two pairs, is monotone (the only cross term is $(0 - 0)(-1 - 1) = 0$), and its zero set $\{-1, 1\}$ is not convex. Exercise 4 asks you to check this and to see what the maximal monotone operators containing it look like.

The theorem also gives a cutting-plane view that Chapter 7 used: for any $(y, v) \in F$, the zero set lies in the halfspace $v^T(x - y) \le 0$. Evaluating $F$ at a query point $y$ therefore produces a cut through $y$, which is all that a localization method needs.

## 9.4 Subdifferentials as monotone operators

### The subdifferential is monotone

The model monotone operator is the subdifferential of a convex function, and the proof takes one line on the slides. Let $f$ be convex, $u \in \partial f(x)$ and $v \in \partial f(y)$. The subgradient inequality at $x$, tested at the point $y$, and at $y$, tested at $x$, read

$$
f(y) \ge f(x) + u^T(y - x), \qquad f(x) \ge f(y) + v^T(x - y).
$$

Add them. The function values cancel, leaving $0 \ge u^T(y - x) + v^T(x - y) = -(u - v)^T(x - y)$, that is

$$
(u - v)^T(x - y) \ge 0 .
$$

So $\partial f$ is monotone. For differentiable $f$ this says that $\nabla f$ is a monotone map, the multi-dimensional version of "the derivative of a convex function of one variable is non-decreasing".

Maximality needs more care. The slides state, and we will use, the following classical theorem; its proof (due to Rockafellar) needs tools beyond this course, so we do not reproduce it.

> **Theorem 9.4 (Rockafellar)**
>
> If $f: \mathbf{R}^n \to \mathbf{R} \cup \{+\infty\}$ is **closed, convex and proper** (CCP: its epigraph is a closed convex set and $f$ is not identically $+\infty$), then $\partial f$ is maximal monotone.

The three hypotheses each matter. Convexity gives monotonicity. "Proper" rules out the function that is $+\infty$ everywhere, whose subdifferential is the empty relation. Closedness rules out functions whose value jumps at the boundary of the domain: for instance $f(x) = 0$ for $x < 0$ and $f(0) = 1$ (with $f = +\infty$ for $x > 0$) is convex but not closed, and at $x = 0$ no affine minorant touches the graph, so $\partial f(0) = \emptyset$; the graph of $\partial f$ is then the half-line $\{(x, 0) \mid x < 0\}$ with its end missing, a curve with an endpoint, which is not maximal. On $\mathbf{R}$ you can see Theorem 9.4 directly in Figure 9.2: the subdifferential of a closed convex function of one variable has a graph that rises (where $f$ is smooth), jumps vertically at kinks (the riser fills the whole interval of subgradients), and continues to infinity or turns vertical at the boundary of the domain.

### The inverse of a subdifferential is the subdifferential of the conjugate

Worked example 9.1 inverted $\partial|x|$ and obtained a relation with two vertical rays. Is the inverse of a subdifferential always a subdifferential? For CCP functions the answer is yes, and the other function is the **convex conjugate**

$$
f^\ast(u) = \sup_{x}\bigl(u^Tx - f(x)\bigr) .
$$

For each slope $u$, $f^\ast(u)$ measures how far the linear function $u^Tx$ can rise above $f$. It is a supremum of affine functions of $u$, hence convex and closed, even when $f$ is not. If $f$ is CCP it is also proper: $f$ is not identically $+\infty$, so $f^\ast > -\infty$, and $f$ has an affine minorant, so $f^\ast(u) < \infty$ for some $u$. Thus $f^\ast$ is again CCP, which Theorem 9.5 uses. Two facts about it are used below. The first is **Fenchel's inequality**: taking the particular point $x$ in the supremum,

$$
f(x) + f^\ast(u) \ge u^Tx \qquad \text{for all } x, u .
$$

The second is that conjugating twice gives back $f$ when $f$ is CCP: $f^{\ast\ast} = f$ (the Fenchel–Moreau theorem, which we quote from convex analysis; Boyd and Vandenberghe, Section 3.3, discuss it).

> **Theorem 9.5 (subdifferential of the conjugate)**
>
> If $f$ is CCP, then $(\partial f)^{-1} = \partial f^\ast$. That is, $u \in \partial f(x)$ if and only if $x \in \partial f^\ast(u)$.

**Proof.** We follow the chain of equivalences on the slides and justify each link.

1. $u \in \partial f(x)$ if and only if $0 \in \partial f(x) - u$. This is a rearrangement: subtracting the fixed vector $u$ from every element of $\partial f(x)$.
2. $0 \in \partial f(x) - u$ if and only if $x$ minimizes $h(z) = f(z) - u^Tz$. The subdifferential of $h$ at $x$ is $\partial f(x) - u$ (adding a linear function shifts every subgradient by its gradient: the subgradient inequality $f(z) \ge f(x) + g^T(z - x)$ is the same statement as $h(z) \ge h(x) + (g - u)^T(z - x)$), and $0 \in \partial h(x)$ means $x$ minimizes $h$.
3. $x$ minimizes $f(z) - u^Tz$ if and only if $-f(x) + u^Tx = f^\ast(u)$. Minimizing $f(z) - u^Tz$ is maximizing $u^Tz - f(z)$, whose supremum is $f^\ast(u)$ by definition. So $x$ is a minimizer exactly when the value at $x$, $u^Tx - f(x)$, attains the supremum.
4. Rewriting, this says $f(x) + f^\ast(u) = u^Tx$: equality in Fenchel's inequality.
5. Equality in Fenchel's inequality holds if and only if $x \in \partial f^\ast(u)$. Apply steps 2 to 4 to the CCP function $f^\ast$ instead of $f$, with the roles of $x$ and $u$ exchanged: $x \in \partial f^\ast(u)$ if and only if $u$ maximizes $x^Tv - f^\ast(v)$ over $v$, if and only if $x^Tu - f^\ast(u) = (f^\ast)^\ast(x) = f^{\ast\ast}(x)$. Since $f^{\ast\ast} = f$, this is $f(x) + f^\ast(u) = u^Tx$.

Every link is an "if and only if", so the first and last statements are equivalent. ∎

Combined with Theorem 9.1(c), this explains why the inverse of a subdifferential is monotone: it is itself a subdifferential.

> **Worked example 9.3: two conjugate pairs**
>
> (i) $f(x) = |x|$. Compute $f^\ast(u) = \sup_x(ux - |x|)$. If $|u| \le 1$, then $ux \le |u||x| \le |x|$, so $ux - |x| \le 0$, with the value $0$ at $x = 0$: the supremum is $0$. If $u > 1$, take $x = t > 0$: $ut - t = (u - 1)t \to \infty$. Similarly for $u < -1$ with $x = -t$. So $f^\ast(u) = 0$ for $|u| \le 1$ and $+\infty$ otherwise: $f^\ast$ is the **indicator function** $I_{[-1, 1]}$. Its subdifferential is $\{0\}$ inside $(-1, 1)$, where the function is flat; at $u = 1$ it is $[0, \infty)$, since the subgradient inequality $I_{[-1,1]}(w) \ge 0 + x(w - 1)$ must hold only for $w \le 1$, which needs $x \ge 0$; at $u = -1$ it is $(-\infty, 0]$; and it is empty for $|u| > 1$. This is exactly the inverse relation found in Worked example 9.1.
>
> (ii) $f(x) = \frac12x^TPx$ with $P = \begin{bmatrix} 2 & 1\\ 1 & 1\end{bmatrix}$ (positive definite: determinant $1$, trace $3$). Then $\partial f(x) = \{Px\}$, and the inverse relation is $u \mapsto P^{-1}u$ with $P^{-1} = \begin{bmatrix} 1 & -1\\ -1 & 2\end{bmatrix}$. The conjugate is $f^\ast(u) = \sup_x(u^Tx - \frac12x^TPx)$; setting the gradient $u - Px$ to zero gives $x = P^{-1}u$ and $f^\ast(u) = u^TP^{-1}u - \frac12u^TP^{-1}u = \frac12u^TP^{-1}u$, whose gradient is $P^{-1}u$. Numbers: at $x = (1, 1)$, $u = Px = (3, 2)$ and $P^{-1}u = (3 - 2, -3 + 4) = (1, 1)$, back where we started. Fenchel's inequality is tight here: $f(x) = \frac12(1, 1)^T(3, 2) = 2.5$, $f^\ast(u) = \frac12(3, 2)^T(1, 1) = 2.5$, and $f(x) + f^\ast(u) = 5 = u^Tx = 3 + 2$.

## 9.5 Resolvents and proximal mappings

### Turning zeros into fixed points

Here is the central construction of the chapter. For a relation $R$ and a number $\lambda$, the **resolvent** of $R$ is the relation

$$
S = (I + \lambda R)^{-1} .
$$

Unpack it with the operations of Section 9.2. The relation $\lambda R$ has pairs $(x, \lambda y)$ with $(x, y) \in R$. Adding the identity adds the input to every output: $I + \lambda R = \{(x, x + \lambda y) \mid (x, y) \in R\}$. Inverting swaps the two entries:

$$
S = (I + \lambda R)^{-1} = \{\, (x + \lambda y,\ x) \mid (x, y) \in R \,\} .
$$

For $\lambda \ne 0$ the slides give an equivalent description that is easier to test. A pair $(u, v)$ belongs to $S$ when $u = v + \lambda y$ for some $y \in R(v)$, that is, when $y = (u - v)/\lambda$ lies in $R(v)$:

$$
S = \{\, (u, v) \mid (u - v)/\lambda \in R(v) \,\} .
$$

So to evaluate the resolvent at $u$, look for a point $v$ such that the step from $v$ back to $u$, divided by $\lambda$, is one of the outputs of $R$ at $v$.

Why bother? Because zeros of $R$ are exactly the fixed points of $S$. For $\lambda \ne 0$,

$$
0 \in R(x) \iff x \in x + \lambda R(x) \iff (x, x) \in I + \lambda R \iff x \in S(x) .
$$

The first step adds $x$ to both sides after multiplying by $\lambda$ (reversible because $\lambda \ne 0$), the second is the definition of the sum, the third is the definition of the inverse. The generalized equation $0 \in R(x)$ has become a fixed-point equation $x = S(x)$, and fixed-point equations invite the simplest algorithm there is: start somewhere and apply $S$ repeatedly. Sections 9.7 and 9.8 show that when $R$ is monotone and $\lambda > 0$, the resolvent is single-valued, defined everywhere (if $R$ is maximal), and never increases distances, which is what makes that algorithm work.

### The resolvent of a subdifferential is the proximal mapping

Take $R = \partial f$ for a convex function $f$ and $\lambda > 0$. Following the slides, suppose $z = (I + \lambda\partial f)^{-1}(x)$, that is, $(z, x)$ lies in the inverse, so $x \in z + \lambda\partial f(z)$. Rearranging,

$$
0 \in \partial f(z) + \frac{1}{\lambda}(z - x) .
$$

The vector $\frac1\lambda(z - x)$ is the gradient, with respect to $z$, of $\frac{1}{2\lambda}\|z - x\|_2^2$. So the condition says $0 \in \partial_z\bigl(f(z) + \frac{1}{2\lambda}\|z - x\|_2^2\bigr)$ (the sum rule for a convex function plus a differentiable one holds with equality), which is the optimality condition for

$$
z = \operatorname*{argmin}_u\Bigl(f(u) + \frac{1}{2\lambda}\|u - x\|_2^2\Bigr) = \operatorname{prox}_{\lambda f}(x) .
$$

This minimization is the **proximal mapping** (or proximal operator) of $\lambda f$. The objective is $f$ plus a quadratic penalty for moving away from $x$, so the proximal point is a compromise: it decreases $f$, but stays close to $x$. The parameter $\lambda$ sets the exchange rate. Small $\lambda$ makes moving expensive, and $\operatorname{prox}_{\lambda f}(x)$ stays near $x$; large $\lambda$ makes moving cheap, and the proximal point approaches a minimizer of $f$.

Because the objective $f(u) + \frac{1}{2\lambda}\|u - x\|_2^2$ is strictly convex (a convex function plus a strictly convex one), it has at most one minimizer. If $f$ is CCP it has exactly one: the quadratic term grows faster than $f$ can decrease (a CCP function is bounded below by an affine function), so the objective has bounded sublevel sets, and a closed function attains its minimum on a nonempty bounded closed sublevel set. So for CCP $f$ and $\lambda > 0$ the resolvent $(I + \lambda\partial f)^{-1}$ is a genuine function defined on all of $\mathbf{R}^n$, and evaluating it means solving one strongly convex optimization problem. For many functions that problem has a closed-form answer.

A note on notation. The slides write the proximal mapping as $\operatorname{prox}_{\lambda f}$ on page 15 and as $\operatorname{prox}_{f, 1/\lambda}$ on page 29; both mean the same minimization. We use $\operatorname{prox}_{\lambda f}$ throughout.

> **Worked example 9.4: the resolvent of $\partial|x|$ is soft thresholding**
>
> Take $f(x) = |x|$ and $\lambda > 0$. We compute $S = (I + \lambda\partial f)^{-1}$ twice: by graph manipulation, then by minimization.
>
> *Graph manipulation.* From Worked example 9.1, the relation $I + \lambda\partial f$ sends $z < 0$ to $z - \lambda$, $z = 0$ to the interval $[-\lambda, \lambda]$, and $z > 0$ to $z + \lambda$. Its graph is the line of slope 1 through $(0, -\lambda)$ for $z < 0$, a vertical riser at $z = 0$ from $-\lambda$ to $\lambda$, and the line of slope 1 through $(0, \lambda)$ for $z > 0$. Swap coordinates. For an input $x > \lambda$, the only $z$ with $x \in z + \lambda\partial f(z)$ is $z = x - \lambda$; for $x < -\lambda$ it is $z = x + \lambda$; for $|x| \le \lambda$ it is $z = 0$ (the riser becomes a flat piece). So
>
> $S(x) = x - \lambda$ if $x > \lambda$, $\quad S(x) = 0$ if $|x| \le \lambda$, $\quad S(x) = x + \lambda$ if $x < -\lambda$,
>
> compactly $S(x) = \operatorname{sign}(x)\max\{|x| - \lambda,\ 0\}$, the **soft-thresholding** function.
>
> *Minimization.* Minimize $h(u) = |u| + \frac{1}{2\lambda}(u - x)^2$. For $u > 0$, $h'(u) = 1 + (u - x)/\lambda$, which vanishes at $u = x - \lambda$; this is admissible ($u > 0$) only if $x > \lambda$. Symmetrically $u = x + \lambda$ for $x < -\lambda$. If $|x| \le \lambda$, test $u = 0$: $0 \in \partial h(0) = [-1, 1] - x/\lambda$ because $|x/\lambda| \le 1$. Same answer.
>
> *Numbers* with $\lambda = 1$: $S(2.5) = 1.5$, $S(0.4) = 0$, $S(-3) = -2$. Check the resolvent condition at the first: $(u - v)/\lambda = (2.5 - 1.5)/1 = 1 \in \partial f(1.5) = \{1\}$. At the second: $(0.4 - 0)/1 = 0.4 \in \partial f(0) = [-1, 1]$. At the third: $(-3 - (-2))/1 = -1 \in \partial f(-2) = \{-1\}$.

<!-- visual:f9-3 -->

The figure carries out the graph manipulation for $\lambda = 1$. The left panel is $\partial|x|$. The middle panel is $I + \lambda\partial|x|$: every point $(z, g)$ of the left graph is moved straight up or down to $(z, z + g)$, that is, its height is increased by its horizontal coordinate, which tilts the two flat rays into lines of slope 1 and leaves the riser at $z = 0$ where it is, running from $-\lambda = -1$ to $\lambda = 1$. The right panel reflects the middle one in the diagonal. Notice how the vertical riser in the middle becomes the flat "dead zone" $[-\lambda, \lambda]$ of the soft-thresholding function: every input in that interval is mapped to $0$, the minimizer of $|x|$. Notice too that the result is a function, defined everywhere, with slopes $0$ and $1$ only, so it never stretches distances. Both facts are instances of theorems to come.

### Indicator functions, normal cones and projection

The slides' second example connects resolvents to the projections of Chapter 2. Let $C$ be a nonempty closed convex set and $f = I_C$ its **indicator function**: $I_C(x) = 0$ for $x \in C$ and $+\infty$ for $x \notin C$. A vector $w$ is a subgradient of $I_C$ at $x \in C$ when $I_C(z) \ge I_C(x) + w^T(z - x)$ for all $z$; for $z \notin C$ the left side is $+\infty$ and there is nothing to check, while for $z \in C$ the condition reads $0 \ge w^T(z - x)$. At points outside $C$ there are no subgradients, because $I_C(x) = +\infty$. So $\partial I_C$ is the **normal cone operator**

$$
N_C(x) = \begin{cases} \{\, w \mid w^T(z - x) \le 0 \text{ for all } z \in C \,\} & x \in C,\\ \emptyset & x \notin C. \end{cases}
$$

At an interior point of $C$ the normal cone is $\{0\}$ (no nonzero $w$ can make a non-acute angle with every direction). At a boundary point it contains the outward normals. The resolvent is the proximal mapping of $I_C$:

$$
(I + \lambda\partial I_C)^{-1}(x) = \operatorname*{argmin}_u\Bigl(I_C(u) + \frac{1}{2\lambda}\|u - x\|_2^2\Bigr) = \operatorname*{argmin}_{u \in C}\|u - x\|_2 = \Pi_C(x),
$$

the **Euclidean projection** onto $C$. Two features deserve comment. First, the answer does not depend on $\lambda$: the indicator takes only the values 0 and $+\infty$, so scaling it by $\lambda$ changes nothing ($\lambda N_C(x) = N_C(x)$, since a cone is closed under positive scaling). Second, the resolvent condition "$(x - z)/\lambda \in N_C(z)$" is the familiar characterization of projection from Chapter 2: $z = \Pi_C(x)$ exactly when $z \in C$ and $(x - z)^T(w - z) \le 0$ for all $w \in C$.

> **Worked example 9.5: projections as resolvents**
>
> (i) $C$ is the closed unit ball $\{u \mid \|u\|_2 \le 1\}$ and $x = (3, 4)$. The projection scales $x$ back to the sphere: $\Pi_C(x) = x/\|x\|_2 = (0.6, 0.8)$, since $\|x\|_2 = 5$. Resolvent check: at a boundary point $z$ of the ball the normal cone is the ray $\{tz \mid t \ge 0\}$ (by Cauchy–Schwarz, $w^T(u - z) \le 0$ for all $\|u\|_2 \le 1$ forces $w$ to be a non-negative multiple of $z$). And $x - z = (2.4, 3.2) = 4z$, a non-negative multiple of $z$, so $(x - z)/\lambda \in N_C(z)$ for every $\lambda > 0$.
>
> (ii) $C$ is the box $[0, 1]^2$ and $x = (1.5, -0.3)$. Projection onto a box clips each coordinate: $\Pi_C(x) = (1, 0)$. Resolvent check: at the corner $z = (1, 0)$, the normal cone is $\{w \mid w_1 \ge 0,\ w_2 \le 0\}$, because the box lies to the left of $u_1 = 1$ and above $u_2 = 0$. And $x - z = (0.5, -0.3)$ has $0.5 \ge 0$ and $-0.3 \le 0$.

### A proximal mapping for quadratics

One more closed form is used repeatedly below. Let $f(x) = \frac12x^TPx + q^Tx$ with $P$ symmetric positive semidefinite. The proximal objective $\frac12u^TPu + q^Tu + \frac{1}{2\lambda}\|u - x\|_2^2$ is a smooth convex quadratic, minimized where its gradient vanishes: $Pu + q + \frac1\lambda(u - x) = 0$. Multiply by $\lambda$ and collect the $u$ terms:

$$
(I + \lambda P)u = x - \lambda q, \qquad \operatorname{prox}_{\lambda f}(x) = (I + \lambda P)^{-1}(x - \lambda q) .
$$

The matrix $I + \lambda P$ has eigenvalues $1 + \lambda\mu_i \ge 1$ (where $\mu_i \ge 0$ are the eigenvalues of $P$), so it is always invertible, even when $P$ is singular. That observation is the engine of iterative refinement in Section 9.9.

## 9.6 The KKT operator and the multiplier-to-residual map

### The KKT operator

Consider the equality-constrained convex problem

$$
\begin{aligned}
\text{minimize}\quad & f(x)\\
\text{subject to}\quad & Ax = b,
\end{aligned}
$$

with $f$ convex, $A \in \mathbf{R}^{m \times n}$ and $b \in \mathbf{R}^m$. Its **Lagrangian** is $L(x, y) = f(x) + y^T(Ax - b)$, with multiplier $y \in \mathbf{R}^m$. The slides define the associated **KKT operator** on $\mathbf{R}^n \times \mathbf{R}^m$ by stacking the subdifferential of $L$ in $x$ on top of *minus* its gradient in $y$:

$$
F(x, y) = \begin{bmatrix} \partial_xL(x, y)\\ -\nabla_yL(x, y)\end{bmatrix} = \begin{bmatrix} \partial f(x) + A^Ty\\ b - Ax\end{bmatrix} .
$$

The top block is the *dual residual* $r_{\text{dual}}$ (whether $x$ minimizes the Lagrangian), the bottom block is minus the *primal residual* $r_{\text{primal}} = Ax - b$ (whether $x$ is feasible). The zero set of $F$ is the set of pairs with $0 \in \partial f(x) + A^Ty$ and $Ax = b$: the KKT conditions, which for this convex problem are exactly the conditions for $(x, y)$ to be primal-dual optimal, that is, a saddle point of $L$ (minimum over $x$, maximum over $y$).

Why the minus sign on the second block? Without it the operator would not be monotone. With it, the slides observe that $F$ splits into a sum of two monotone operators:

$$
F(x, y) = \begin{bmatrix} \partial f(x)\\ b\end{bmatrix} + \begin{bmatrix} 0 & A^T\\ -A & 0\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix} .
$$

The first term is monotone: for two points, its monotonicity expression is $(g - g')^T(x - x') + (b - b)^T(y - y') = (g - g')^T(x - x') \ge 0$ with $g \in \partial f(x)$, $g' \in \partial f(x')$. The second is a linear map with matrix $M = \begin{bmatrix} 0 & A^T\\ -A & 0\end{bmatrix}$, and $M + M^T = 0$; by Theorem 9.2 it is monotone, with monotonicity expression exactly zero. By Theorem 9.1(a) the sum is monotone. Chapter 2 (Theorem 2.6) proved the same fact for the augmented problem and used it to analyse the primal-dual subgradient method. If $f$ is CCP and, for example, $\operatorname{dom} f = \mathbf{R}^n$, the KKT operator is also maximal monotone (a sum of a maximal monotone operator and a continuous linear monotone map is maximal; we quote this from Ryu and Yin).

> **Worked example 9.6: a KKT operator in numbers**
>
> Minimize $f(x) = \frac12\|x\|_2^2$ over $x \in \mathbf{R}^2$ subject to $x_1 + x_2 = 2$, so $A = \begin{bmatrix} 1 & 1\end{bmatrix}$ and $b = 2$. The KKT operator is single-valued:
>
> $F(x, y) = \bigl(x_1 + y,\ x_2 + y,\ 2 - x_1 - x_2\bigr)$.
>
> Zero set: the first two components give $x_1 = x_2 = -y$; the third gives $-2y = 2$, so $y^\star = -1$ and $x^\star = (1, 1)$. Indeed $(1, 1)$ is the point of the line $x_1 + x_2 = 2$ closest to the origin.
>
> Monotonicity at two specific points: $z = (1, 0, 0)$ and $z' = (0, 1, 2)$ (each written as $(x_1, x_2, y)$). Then $F(z) = (1, 0, 1)$ and $F(z') = (2, 3, 1)$, so $(F(z) - F(z'))^T(z - z') = (-1, -3, 0)^T(1, -1, -2) = -1 + 3 + 0 = 2$. The decomposition predicts this value: the skew part contributes zero and the first part contributes $(x - x')^T(x - x') = 1 + 1 = 2$.

### The multiplier-to-residual map

The KKT operator works with $x$ and $y$ together. A second operator works with the multiplier alone. Following the slides, define the **multiplier-to-residual map**

$$
F(y) = b - Ax, \qquad \text{where } x \in \operatorname*{argmin}_w L(w, y) = \operatorname*{argmin}_w\bigl(f(w) + y^T(Aw - b)\bigr) .
$$

Given prices $y$, minimize the Lagrangian, and report how far the minimizer is from feasibility (with a minus sign). If the minimizer is not unique, $F(y)$ is the set of all such residuals, and if there is no minimizer, $F(y)$ is empty. A zero of $F$ is a multiplier $y$ at which some Lagrangian minimizer is feasible, which is exactly an optimal dual variable.

This map is monotone, and here is the reason: it is the subdifferential of a convex function, namely minus the dual function. The dual function $g(y) = \inf_w L(w, y)$ is concave (an infimum of functions affine in $y$), so $-g$ is convex. Let $x$ minimize $L(\cdot, y)$, so $g(y) = f(x) + y^T(Ax - b)$. For any other $y'$,

$$
-g(y') = \sup_w\bigl(-f(w) - y'^T(Aw - b)\bigr) \ge -f(x) - y'^T(Ax - b) = -g(y) + (y' - y)^T(b - Ax),
$$

where the inequality takes the particular point $w = x$ in the supremum, and the equality substitutes $-f(x) = -g(y) + y^T(Ax - b)$ and collects the terms. This is precisely the subgradient inequality for $-g$ at $y$ with subgradient $b - Ax$. So $F(y) \subseteq \partial(-g)(y)$, and a subset of a monotone relation is monotone. Running a method on $F$ is therefore running a method on the dual problem.

### The resolvent of the multiplier-to-residual map

The slides then compute the resolvent $R = (I + \lambda F)^{-1}$ with $\lambda > 0$, and the computation produces something familiar. Let $z = R(y)$. By definition $y \in z + \lambda F(z)$, so for some $x$ that minimizes $L(\cdot, z)$,

$$
z + \lambda(b - Ax) = y, \qquad 0 \in \partial f(x) + A^Tz .
$$

The first equation says $z = y + \lambda(Ax - b)$. Substitute it into the second: $0 \in \partial f(x) + A^Ty + \lambda A^T(Ax - b)$. The term $\lambda A^T(Ax - b)$ is the gradient of $\frac\lambda2\|Ax - b\|_2^2$ and $A^Ty$ is the gradient of $y^T(Ax - b)$, so this is the optimality condition of

$$
x \in \operatorname*{argmin}_w\Bigl(f(w) + y^T(Aw - b) + \frac\lambda2\|Aw - b\|_2^2\Bigr) .
$$

The function being minimized is the **augmented Lagrangian** $L_\lambda(w, y) = L(w, y) + \frac\lambda2\|Aw - b\|_2^2$: the Lagrangian plus a quadratic penalty on infeasibility. Chapter 2 met the same object. To summarize, evaluating the resolvent $z = R(y)$ takes two steps:

$$
x = \operatorname*{argmin}_w L_\lambda(w, y), \qquad z = y + \lambda(Ax - b) .
$$

The steps can be reversed: if $x$ minimizes $L_\lambda(\cdot, y)$ and $z = y + \lambda(Ax - b)$, then $0 \in \partial f(x) + A^Tz$, so $x$ minimizes the ordinary Lagrangian at $z$, and $z + \lambda(b - Ax) = y$, so $y \in z + \lambda F(z)$. A remarkable feature: the inner problem in $x$ is often *better behaved* than minimizing the ordinary Lagrangian, because the penalty adds curvature in the directions where $f$ may have none. Section 9.11 turns this resolvent into an algorithm.

## 9.7 Nonexpansive and contractive operators

### Lipschitz operators

To say that iterating a map converges, we need to measure how much the map can stretch distances. An operator $F$ has **Lipschitz constant** $L$ if

$$
\|F(x) - F(y)\|_2 \le L\|x - y\|_2 \qquad \text{for all } x, y \in \operatorname{dom} F .
$$

For a set-valued $F$, read this for every choice of outputs. Taking $y = x$ shows that a Lipschitz operator is automatically single-valued: any two outputs $u, u' \in F(x)$ satisfy $\|u - u'\|_2 \le L\|x - x\|_2 = 0$. The slides name the two important cases:

- $L = 1$ (a constant $L \le 1$ suffices): $F$ is **nonexpansive**; it never increases the distance between two points.
- $L < 1$: $F$ is a **contraction** with factor $L$; it shrinks every distance by at least the factor $L$.

Rotations and reflections are nonexpansive (they preserve distances exactly), and so is every projection onto a closed convex set (Chapter 2, Exercise 5). The map $x \mapsto \frac12x$ is a contraction with factor $\frac12$.

### Properties

The slides list the facts we need. Each is short.

> **Theorem 9.6 (combining Lipschitz operators)**
>
> (a) If $F$ and $G$ have Lipschitz constant $L$ (on a common domain), so does $\theta F + (1 - \theta)G$ for every $\theta \in [0, 1]$.
>
> (b) A composition of nonexpansive operators is nonexpansive.
>
> (c) The composition of a nonexpansive operator and a contraction with factor $L$ (in either order) is a contraction with factor $L$.
>
> (d) A contraction has at most one fixed point.

**Proof.** (a) By the triangle inequality,

$$
\|\theta(F(x) - F(y)) + (1 - \theta)(G(x) - G(y))\|_2 \le \theta L\|x - y\|_2 + (1 - \theta)L\|x - y\|_2 = L\|x - y\|_2 .
$$

(b) and (c) Lipschitz constants multiply under composition: if $F$ has constant $L_1$ and $G$ has $L_2$, then $\|F(G(x)) - F(G(y))\|_2 \le L_1\|G(x) - G(y)\|_2 \le L_1L_2\|x - y\|_2$. With $L_1 = L_2 = 1$ this is (b); with one constant equal to 1 and the other $L < 1$ it is (c).

(d) If $F(x) = x$ and $F(y) = y$, then $\|x - y\|_2 = \|F(x) - F(y)\|_2 \le L\|x - y\|_2$, so $(1 - L)\|x - y\|_2 \le 0$. Since $1 - L > 0$, $\|x - y\|_2 = 0$. ∎

Two further facts complete the slides' list. A contraction defined on all of $\mathbf{R}^n$ has exactly one fixed point (existence is part of Banach's theorem, Section 9.8). A nonexpansive $F: \mathbf{R}^n \to \mathbf{R}^n$ has a fixed-point set $\{x \mid F(x) = x\}$ that is convex, though possibly empty (a translation $F(x) = x + a$ with $a \ne 0$ has none). Exercise 9, adapted from Exercise 7.3 of the course, proves the convexity.

### The resolvent of a monotone operator is nonexpansive

This is the theorem that makes resolvents useful. The slides state it in two parts.

> **Theorem 9.7 (nonexpansiveness of the resolvent)**
>
> Let $F$ be a relation on $\mathbf{R}^n$, $\lambda \ge 0$ and $R = (I + \lambda F)^{-1}$.
>
> (a) If $F$ is monotone, then $R$ is **firmly nonexpansive**: for all $u_1, u_2 \in \operatorname{dom} R$,
>
> $\|R(u_1) - R(u_2)\|_2^2 \le (u_1 - u_2)^T(R(u_1) - R(u_2))$.
>
> Consequently $R$ is nonexpansive, and in particular single-valued.
>
> (b) If $F$ is maximal monotone, then $\operatorname{dom} R = \mathbf{R}^n$.

**Proof of (a).** Take two pairs $(u_1, v_1)$ and $(u_2, v_2)$ in $R$. By the description of the resolvent in Section 9.5, $u_i = v_i + \lambda w_i$ for some $w_i \in F(v_i)$. Then

$$
(u_1 - u_2)^T(v_1 - v_2) = \bigl((v_1 - v_2) + \lambda(w_1 - w_2)\bigr)^T(v_1 - v_2) = \|v_1 - v_2\|_2^2 + \lambda(w_1 - w_2)^T(v_1 - v_2) .
$$

The last term is $\lambda \ge 0$ times a non-negative number, by monotonicity of $F$ at the pairs $(v_1, w_1)$ and $(v_2, w_2)$. So $(u_1 - u_2)^T(v_1 - v_2) \ge \|v_1 - v_2\|_2^2$, which is firm nonexpansiveness (written for these particular outputs $v_1 \in R(u_1)$, $v_2 \in R(u_2)$). By Cauchy–Schwarz the left side is at most $\|u_1 - u_2\|_2\|v_1 - v_2\|_2$. If $v_1 = v_2$ there is nothing to prove; otherwise divide by $\|v_1 - v_2\|_2$ to get $\|v_1 - v_2\|_2 \le \|u_1 - u_2\|_2$. Taking $u_1 = u_2$ forces $v_1 = v_2$, so $R$ is single-valued. ∎

Part (b) is **Minty's theorem**; its proof is beyond the course, and the slides state it without proof. For subdifferentials of CCP functions we have already seen it directly: the proximal problem always has exactly one solution (Section 9.5). For a monotone operator that is not maximal, the domain of the resolvent can have holes. The middle relation of Figure 9.2 (the sign relation with $F(0) = \{0\}$) is an example: with $\lambda = 1$, the relation $I + F$ maps $x < 0$ to $x - 1 < -1$, $0$ to $0$, and $x > 0$ to $x + 1 > 1$, so no point is mapped into $[-1, 0)$ or $(0, 1]$ (the range of $I + F$ is $(-\infty, -1) \cup \{0\} \cup (1, \infty)$), and the resolvent is undefined there.

The sign of $\lambda$ matters. With $F = I$ (monotone) and $\lambda = -\frac12$, the resolvent is $(I - \frac12I)^{-1} = 2I$, which doubles distances. All the algorithms below use $\lambda > 0$.

Firm nonexpansiveness is strictly stronger than nonexpansiveness. A rotation by $90°$ is nonexpansive but not firmly so: with $u_1 - u_2 = d$ and $R(u_1) - R(u_2) = Jd$, the right side of the firm inequality is $d^TJd = 0$ while the left is $\|d\|_2^2$. The next theorem explains exactly what the extra strength buys.

### The Cayley operator

Define the **Cayley operator** (also called the *reflected resolvent*) $C = 2R - I$, so that

$$
R = \tfrac12 I + \tfrac12 C .
$$

The slides introduce it as $C_f = 2R_f - I$ for operator splitting, and Exercises 7.2 and 7.7 of the course use it; we need it now.

> **Theorem 9.8 (the Cayley operator is nonexpansive)**
>
> If $R$ is firmly nonexpansive, then $C = 2R - I$ is nonexpansive. In particular, for $F$ monotone and $\lambda \ge 0$, the Cayley operator $2(I + \lambda F)^{-1} - I$ is nonexpansive, and the resolvent is the average of the identity and a nonexpansive operator.

**Proof.** Write $d = u_1 - u_2$ and $e = R(u_1) - R(u_2)$. Then $C(u_1) - C(u_2) = 2e - d$, and

$$
\|2e - d\|_2^2 = 4\|e\|_2^2 - 4e^Td + \|d\|_2^2 = \|d\|_2^2 - 4\bigl(e^Td - \|e\|_2^2\bigr) \le \|d\|_2^2,
$$

because firm nonexpansiveness says $e^Td - \|e\|_2^2 \ge 0$. ∎

The argument runs backwards too: if $C$ is nonexpansive, the same identity shows $e^Td \ge \|e\|_2^2$ for $e$ coming from $R = \frac12(I + C)$. So "firmly nonexpansive" and "average of the identity and a nonexpansive map" are the same thing. This is why resolvents behave so well under iteration, as Section 9.8 shows.

For $f = |x|$ and $\lambda = 1$, the Cayley operator is $C(u) = 2S(u) - u$ with $S$ the soft-thresholding function: $C(u) = -u$ for $|u| \le 1$, $C(u) = u - 2$ for $u > 1$, and $C(u) = u + 2$ for $u < -1$. Its slopes are $-1$ and $1$, so it is nonexpansive but not a contraction. For $f = I_C$, the resolvent is the projection $\Pi_C$, and the Cayley operator $2\Pi_C - I$ is the *reflection* through $C$: it sends $x$ to the mirror point on the other side of $\Pi_C(x)$.

## 9.8 Fixed-point iterations

### Banach's fixed-point theorem

The simplest way to look for a fixed point of a map $F$ is to iterate it: pick $x^0$ and set $x^{k+1} = F(x^k)$. If the iterates converge to some $\bar x$ and $F$ is continuous, then $\bar x = \lim x^{k+1} = \lim F(x^k) = F(\bar x)$, so the limit is a fixed point. The question is when they converge. For contractions the answer is always, and it is the first theorem on the slides' fixed-point page.

> **Theorem 9.9 (Banach fixed-point theorem)**
>
> Suppose $F$ is a contraction with Lipschitz constant $L < 1$ and $\operatorname{dom} F = \mathbf{R}^n$. Then $F$ has exactly one fixed point $x^\star$, and for every starting point $x^0$ the iteration $x^{k+1} = F(x^k)$ converges to it, with
>
> $\|x^k - x^\star\|_2 \le L^k\|x^0 - x^\star\|_2$.

**Proof.** *The iterates form a Cauchy sequence.* Consecutive steps shrink geometrically: $\|x^{k+1} - x^k\|_2 = \|F(x^k) - F(x^{k-1})\|_2 \le L\|x^k - x^{k-1}\|_2$, so by induction $\|x^{k+1} - x^k\|_2 \le L^k\|x^1 - x^0\|_2$. For $j > k$, the triangle inequality and the geometric series give

$$
\|x^j - x^k\|_2 \le \sum_{i = k}^{j - 1}\|x^{i+1} - x^i\|_2 \le \|x^1 - x^0\|_2\sum_{i = k}^{\infty}L^i = \frac{L^k}{1 - L}\|x^1 - x^0\|_2,
$$

which tends to $0$ as $k \to \infty$. So the sequence is Cauchy, and since $\mathbf{R}^n$ is complete it converges to some $x^\star$.

*The limit is a fixed point.* $F$ is Lipschitz, hence continuous, so $F(x^\star) = \lim F(x^k) = \lim x^{k+1} = x^\star$.

*Uniqueness* is Theorem 9.6(d).

*Rate.* $\|x^{k+1} - x^\star\|_2 = \|F(x^k) - F(x^\star)\|_2 \le L\|x^k - x^\star\|_2$; apply this $k$ times. ∎

The rate is called *linear* or *geometric* convergence: each step multiplies the error by at most $L$. To reduce the error by a factor $10^{-6}$ takes at most $\lceil 6\ln 10/\ln(1/L)\rceil$ steps; with $L = 0.6$ that is $\lceil 13.8155/0.5108\rceil = 28$ steps.

### Example: gradient descent with a constant step

The slides apply the theorem to gradient descent. Assume $f$ is twice continuously differentiable on $\mathbf{R}^n$ with

$$
mI \preceq \nabla^2 f(x) \preceq LI \qquad \text{for all } x,
$$

where $0 < m \le L$: $f$ is strongly convex with parameter $m$, and $\nabla f$ is Lipschitz with constant $L$. (Here $L$ is the curvature bound of $f$; the Lipschitz constant of the *iteration* map will be a different number.) Gradient descent with step $\alpha > 0$ is the fixed-point iteration of

$$
F(x) = x - \alpha\nabla f(x) .
$$

Its fixed points are the solutions of $F(x) = x$, that is $\nabla f(x) = 0$: the minimizer of $f$.

> **Theorem 9.10 (gradient step as a contraction)**
>
> Under the assumptions above, $F(x) = x - \alpha\nabla f(x)$ has Lipschitz constant at most $\ell(\alpha) = \max\{|1 - \alpha m|,\ |1 - \alpha L|\}$. This bound is below $1$ exactly when $0 < \alpha < 2/L$, so for those steps $F$ is a contraction and gradient descent converges geometrically. The bound is smallest for $\alpha = 2/(m + L)$, where it equals $(L - m)/(L + m)$. For a quadratic $f$ whose Hessian has eigenvalues exactly $m$ and $L$, the bound is the exact Lipschitz constant.

**Proof.** The Jacobian of $F$ is $DF(x) = I - \alpha\nabla^2f(x)$. Join $y$ to $x$ by the segment $y + t(x - y)$, $t \in [0, 1]$; by the fundamental theorem of calculus applied to $t \mapsto F(y + t(x - y))$,

$$
F(x) - F(y) = \int_0^1 DF\bigl(y + t(x - y)\bigr)(x - y)\,dt, \qquad \|F(x) - F(y)\|_2 \le \sup_z\|DF(z)\|_2\,\|x - y\|_2 .
$$

$DF(z)$ is symmetric, with eigenvalues $1 - \alpha\mu$ where $\mu$ runs over the eigenvalues of $\nabla^2f(z)$, all in $[m, L]$. The spectral norm of a symmetric matrix is its largest eigenvalue in absolute value. The function $\mu \mapsto |1 - \alpha\mu|$ is convex, so on the interval $[m, L]$ its maximum is at an endpoint: $\|DF(z)\|_2 \le \max\{|1 - \alpha m|, |1 - \alpha L|\}$.

*Contraction.* $|1 - \alpha L| < 1$ means $0 < \alpha L < 2$, i.e. $0 < \alpha < 2/L$. Then also $0 < \alpha m \le \alpha L < 2$, so $|1 - \alpha m| < 1$, and $\ell(\alpha) < 1$. Conversely, if $\alpha \le 0$ or $\alpha \ge 2/L$ then $|1 - \alpha L| \ge 1$ and the bound is useless; and for a quadratic $f$ with an eigenvalue equal to $L$ the bound is attained, so $F$ really is not a contraction there (this is the case of Worked example 9.7 below).

*Best step.* As $\alpha$ increases, $1 - \alpha m$ decreases and $\alpha L - 1$ increases; the maximum of the two absolute values is smallest where they are equal, $1 - \alpha m = \alpha L - 1$, i.e. $\alpha = 2/(m + L)$. The common value is $1 - 2m/(m + L) = (L - m)/(L + m)$. ∎

In terms of the condition number $\kappa = L/m$, the best constant is $(\kappa - 1)/(\kappa + 1)$: close to 1, and slow, when the function is badly conditioned.

> **Worked example 9.7: gradient descent on an elongated bowl**
>
> Let $f(x) = \frac12(x_1^2 + 4x_2^2)$, so $\nabla f(x) = (x_1, 4x_2)$, $\nabla^2f = \operatorname{diag}(1, 4)$, $m = 1$ and $L = 4$. The gradient step multiplies each coordinate separately: $F(x) = \bigl((1 - \alpha)x_1,\ (1 - 4\alpha)x_2\bigr)$.
>
> - $\alpha = 0.4 = 2/(m + L)$: the factors are $0.6$ and $-0.6$, so the Lipschitz constant is $0.6 = (4 - 1)/(4 + 1)$. From $x^0 = (1, 1)$: $x^1 = (0.6, -0.6)$, $x^2 = (0.36, 0.36)$, and $\|x^k\|_2 = 0.6^k\sqrt2$.
> - $\alpha = 0.25 = 1/L$: factors $0.75$ and $0$. The second coordinate is solved in one step, but the constant is $0.75$, worse than $0.6$.
> - $\alpha = 0.45$: factors $0.55$ and $-0.8$; constant $0.8$.
> - $\alpha = 0.5 = 2/L$: factors $0.5$ and $-1$. The second coordinate flips sign forever, $x_2^k = (-1)^k$: no convergence, exactly at the boundary the theorem predicts.

<!-- visual:f9-4 -->

The figure plots the two factors $|1 - \alpha m|$ and $|1 - \alpha L|$ against the step $\alpha$, together with their maximum, the Lipschitz constant of the gradient step. Notice the V shape of the maximum: it falls along the $m$-line, rises along the $L$-line, bottoms out at $\alpha = 0.4$ with value $0.6$, and crosses the level 1 at $\alpha = 0.5 = 2/L$, beyond which the iteration is no longer a contraction.

### When the map is only nonexpansive: damping

Banach's theorem needs $L < 1$. Resolvents of monotone operators are nonexpansive ($L = 1$), and the slides warn that for nonexpansive maps the plain iteration $x^{k+1} = F(x^k)$ may fail to converge. The standard example is a rotation. Take $F = J$, the rotation by $90°$ of Worked example 9.2. Its only fixed point is $0$. Starting from $x^0 = (1, 0)$, the iterates are $(0, 1)$, $(-1, 0)$, $(0, -1)$, $(1, 0)$: they circle the fixed point forever at distance 1, never getting closer. Nonexpansive means the distance cannot grow; it does not mean the distance must shrink.

The cure on the slides is the **damped iteration** (also called the Krasnosel'skii–Mann iteration)

$$
x^{k+1} = (1 - \theta_k)x^k + \theta_kF(x^k), \qquad \theta_k \in (0, 1) .
$$

Instead of jumping all the way to $F(x^k)$, we move only a fraction $\theta_k$ of the way from $x^k$ towards it. The fixed points are unchanged: $x = (1 - \theta)x + \theta F(x)$ if and only if $\theta(F(x) - x) = 0$, if and only if $F(x) = x$.

An analogy: you are trying to stand at the centre of a merry-go-round while blindfolded, and each "measurement" $F(x)$ tells you where your current position would be carried to. Jumping to that point simply rides the merry-go-round. Stepping halfway towards it cuts across the circle, inwards. The analogy breaks for maps that are already contractions, where damping only slows things down, but for "rotation-like" nonexpansive maps it captures exactly what goes wrong and how averaging fixes it.

> **Worked example 9.8: damping a rotation**
>
> With $F = J$ and constant $\theta = \frac12$, the damped iteration is $x^{k+1} = Mx^k$ with $M = \frac12(I + J) = \frac12\begin{bmatrix} 1 & -1\\ 1 & 1\end{bmatrix}$. From $x^0 = (1, 0)$:
>
> $x^1 = (0.5, 0.5)$, $\quad x^2 = (0, 0.5)$, $\quad x^3 = (-0.25, 0.25)$, $\quad x^4 = (-0.25, 0)$.
>
> The norms are $1$, $0.7071$, $0.5$, $0.3536$, $0.25$: each step multiplies the distance to the fixed point by $1/\sqrt2 \approx 0.7071$. Indeed $M^TM = \frac14\begin{bmatrix} 2 & 0\\ 0 & 2\end{bmatrix} = \frac12I$, so $\|Mx\|_2 = \|x\|_2/\sqrt2$ for every $x$. The residual is $\|F(x^k) - x^k\|_2 = \|(J - I)x^k\|_2 = \sqrt2\|x^k\|_2$, which also shrinks by $1/\sqrt2$ per step.
>
> For a rotation by a general angle $\varphi$ and a constant $\theta$, the matrix $(1 - \theta)I + \theta R_\varphi$ scales every vector by the same factor, the modulus of its complex eigenvalue $(1 - \theta) + \theta e^{i\varphi}$:
>
> $\sqrt{(1 - \theta + \theta\cos\varphi)^2 + \theta^2\sin^2\varphi} = \sqrt{1 - 2\theta(1 - \theta)(1 - \cos\varphi)}$.
>
> (Expand: $(1 - \theta)^2 + 2\theta(1 - \theta)\cos\varphi + \theta^2(\cos^2\varphi + \sin^2\varphi) = 1 - 2\theta(1 - \theta) + 2\theta(1 - \theta)\cos\varphi$.) With $\varphi = 90°$ and $\theta = \frac12$ this is $\sqrt{1 - \frac12} = 1/\sqrt2$, as found.

<!-- visual:i9-1 -->

Use the interactive to explore damping. It draws the iterates of the damped iteration for a rotation by the angle $\varphi$, starting from a point you can drag. With $\theta = 1$ (no damping) the points stay on a circle. Any $\theta$ strictly between 0 and 1 spirals inwards, fastest at $\theta = \frac12$; the readout shows the contraction factor $\sqrt{1 - 2\theta(1 - \theta)(1 - \cos\varphi)}$. Notice that the smaller the angle $\varphi$, the slower the spiral, even with the best $\theta$: a rotation by a tiny angle is nearly the identity, and nearly every point is nearly fixed.

### Convergence of the damped iteration

The rotation example converges geometrically, but for general nonexpansive maps no rate of that kind is possible. What the slides state, and what we now prove, is that the *residual* $\|F(x^k) - x^k\|_2$ becomes arbitrarily small. The whole proof rests on one identity about convex combinations: for vectors $a, b$ and $\theta \in \mathbf{R}$,

$$
\|(1 - \theta)a + \theta b\|_2^2 = (1 - \theta)\|a\|_2^2 + \theta\|b\|_2^2 - \theta(1 - \theta)\|a - b\|_2^2 .
$$

To verify it, expand both sides. The left side is $(1 - \theta)^2\|a\|_2^2 + 2\theta(1 - \theta)a^Tb + \theta^2\|b\|_2^2$. On the right, $-\theta(1 - \theta)\|a - b\|_2^2 = -\theta(1 - \theta)\|a\|_2^2 + 2\theta(1 - \theta)a^Tb - \theta(1 - \theta)\|b\|_2^2$; adding $(1 - \theta)\|a\|_2^2 + \theta\|b\|_2^2$ gives the coefficient $(1 - \theta)(1 - \theta) = (1 - \theta)^2$ on $\|a\|_2^2$ and $\theta(1 - (1 - \theta)) = \theta^2$ on $\|b\|_2^2$. The two sides agree.

> **Theorem 9.11 (convergence of the damped iteration)**
>
> Let $F$ be nonexpansive with $\operatorname{dom} F = \mathbf{R}^n$ and a nonempty fixed-point set $X$. Let $\theta_k \in [0, 1]$ satisfy $\sum_{k=0}^\infty\theta_k(1 - \theta_k) = \infty$ (for example $\theta_k = \frac12$, or $\theta_k = 1/(k + 2)$). Then the damped iteration satisfies, for every $x^\star \in X$ and every $k$,
>
> $\min_{j = 0, \ldots, k}\|F(x^j) - x^j\|_2^2 \le \dfrac{\|x^0 - x^\star\|_2^2}{\sum_{j=0}^{k}\theta_j(1 - \theta_j)}$,
>
> so $\min_{j \le k}\|F(x^j) - x^j\|_2 \to 0$. Moreover $\|x^k - x^\star\|_2$ never increases.

**Proof.** Fix $x^\star \in X$ and apply the identity with $a = x^k - x^\star$, $b = F(x^k) - x^\star$ and $\theta = \theta_k$. Then $(1 - \theta_k)a + \theta_kb = x^{k+1} - x^\star$ and $a - b = x^k - F(x^k)$, so

$$
\|x^{k+1} - x^\star\|_2^2 = (1 - \theta_k)\|x^k - x^\star\|_2^2 + \theta_k\|F(x^k) - x^\star\|_2^2 - \theta_k(1 - \theta_k)\|F(x^k) - x^k\|_2^2 .
$$

Since $x^\star = F(x^\star)$ and $F$ is nonexpansive, $\|F(x^k) - x^\star\|_2 = \|F(x^k) - F(x^\star)\|_2 \le \|x^k - x^\star\|_2$. Using this in the middle term ($\theta_k \ge 0$),

$$
\|x^{k+1} - x^\star\|_2^2 \le \|x^k - x^\star\|_2^2 - \theta_k(1 - \theta_k)\|F(x^k) - x^k\|_2^2 .
$$

The subtracted term is non-negative, so the distance to $x^\star$ never increases. Now sum this inequality for $j = 0, 1, \ldots, k$. The distances telescope:

$$
\sum_{j=0}^{k}\theta_j(1 - \theta_j)\|F(x^j) - x^j\|_2^2 \le \|x^0 - x^\star\|_2^2 - \|x^{k+1} - x^\star\|_2^2 \le \|x^0 - x^\star\|_2^2 .
$$

Each residual on the left is at least the smallest one, so the left side is at least $\bigl(\min_{j \le k}\|F(x^j) - x^j\|_2^2\bigr)\sum_{j=0}^k\theta_j(1 - \theta_j)$. Divide. As $k \to \infty$ the denominator diverges by hypothesis, so the bound tends to zero. ∎

With $\theta_k = \frac12$ the denominator is $(k + 1)/4$, giving $\min_{j \le k}\|F(x^j) - x^j\|_2 \le 2\|x^0 - x^\star\|_2/\sqrt{k + 1}$. For the rotation of Worked example 9.8 with $k = 3$ this guarantees a residual of at most $2/\sqrt4 = 1$; the actual residual $\|F(x^3) - x^3\|_2 = \sqrt2 \cdot 0.3536 = 0.5$ is better, as the worst-case bound allows. In fact the minimum in the theorem is always attained at the last iterate, because the residual never increases (Exercise 11).

The slides add a second conclusion, that $\min_{j \le k}\operatorname{dist}(x^j, X) \to 0$: some iterates get arbitrarily close to the fixed-point set. A stronger classical result (the Krasnosel'skii–Mann theorem, see Ryu and Yin) says that for constant $\theta \in (0, 1)$ the whole sequence converges to a point of $X$. We quote both without proof; Theorem 9.11 is what the algorithms below use.

Notice which choices of $\theta_k$ are allowed. If $\theta_k = 1$ for all $k$ (no damping), then $\theta_k(1 - \theta_k) = 0$ and the theorem says nothing, consistent with the rotation. The example $\theta_k = 1/(k + 1)$ from the slides gives $\theta_0 = 1$, but the sum $\sum_{k \ge 1}\frac{1}{k + 1}\cdot\frac{k}{k + 1}$ behaves like the harmonic series, which diverges, so the condition holds.

### Resolvent iterations converge

Now combine the pieces. Let $F$ be maximal monotone with a nonempty zero set, $\lambda > 0$, and $R = (I + \lambda F)^{-1}$. By Theorem 9.7, $R$ is defined everywhere and firmly nonexpansive; by Theorem 9.8, $R = \frac12I + \frac12C$ with the Cayley operator $C$ nonexpansive. So the plain iteration $x^{k+1} = R(x^k)$ *is* a damped iteration of $C$ with $\theta_k = \frac12$. The fixed points of $C$ are those of $R$ (since $C(x) = x \iff 2R(x) - x = x \iff R(x) = x$), which are the zeros of $F$ (Section 9.5). Theorem 9.11 applies, with $\|C(x) - x\|_2 = 2\|R(x) - x\|_2$:

> **Theorem 9.12 (resolvent iteration)**
>
> If $F$ is maximal monotone, $\lambda > 0$ and $F$ has a zero $x^\star$, then the iteration $x^{k+1} = (I + \lambda F)^{-1}(x^k)$ satisfies $\|x^{k+1} - x^\star\|_2 \le \|x^k - x^\star\|_2$ and
>
> $\min_{j \le k}\|x^{j+1} - x^j\|_2 \le \dfrac{\|x^0 - x^\star\|_2}{\sqrt{k + 1}}$.

(From Theorem 9.11 with $\theta = \frac12$: $\min\|C(x^j) - x^j\|_2 \le 2\|x^0 - x^\star\|_2/\sqrt{k + 1}$, and $x^{j+1} - x^j = R(x^j) - x^j = \frac12(C(x^j) - x^j)$.) The next three sections are three choices of $F$.

## 9.9 The proximal point method

Apply Theorem 9.12 to $F = \partial f$ for a CCP function $f$ that has a minimizer. The optimality condition $0 \in \partial f(x^\star)$ is equivalent, by Section 9.5, to the fixed-point condition $x^\star \in x^\star + \lambda\partial f(x^\star)$, i.e. $x^\star = (I + \lambda\partial f)^{-1}(x^\star)$. Iterating the resolvent gives the **proximal point method**:

$$
x^{k+1} = (I + \lambda\partial f)^{-1}(x^k) = \operatorname{prox}_{\lambda f}(x^k) = \operatorname*{argmin}_x\Bigl(f(x) + \frac{1}{2\lambda}\|x - x^k\|_2^2\Bigr) .
$$

Each step minimizes $f$ plus a penalty for moving away from the current point. This may look circular: to minimize $f$, we minimize $f$ plus something, over and over. The point is that the added quadratic makes each subproblem strongly convex and better conditioned than the original, and for many functions the proximal step has a closed form even when minimizing $f$ itself is hard.

What Theorem 9.12 says about it is concrete. The step $x^k - x^{k+1}$ equals $\lambda g^{k+1}$ for some $g^{k+1} \in \partial f(x^{k+1})$ (that is the resolvent condition), so a small step means a small subgradient at the new point:

$$
\min_{j \le k}\operatorname{dist}\bigl(0, \partial f(x^{j+1})\bigr) \le \min_{j \le k}\|g^{j+1}\|_2 \le \frac{\|x^0 - x^\star\|_2}{\lambda\sqrt{k + 1}} .
$$

The step size $\lambda$ may be *any* positive number. Unlike gradient descent, there is no upper limit tied to the curvature of $f$; larger $\lambda$ simply makes each step do more work (and each subproblem closer to the original problem).

> **Worked example 9.9: the proximal point method on $|x|$ and on a parabola**
>
> (i) $f(x) = |x|$, $\lambda = 1$, $x^0 = 3.5$. Each step soft-thresholds by 1 (Worked example 9.4): $x^1 = 2.5$, $x^2 = 1.5$, $x^3 = 0.5$, $x^4 = 0$, and then $x^k = 0$ for all $k \ge 4$. The method reaches the exact minimizer in $\lceil 3.5/1\rceil = 4$ steps. Compare the subgradient method of Chapter 1 with the fixed step 1: $3.5, 2.5, 1.5, 0.5, -0.5, 0.5, -0.5, \ldots$, which oscillates forever, because at $x = 0.5$ the subgradient is still $1$ and the step overshoots. The proximal step sees the kink and stops on it.
>
> (ii) $f(x) = \frac a2x^2$ with $a > 0$. By the quadratic formula of Section 9.5, $\operatorname{prox}_{\lambda f}(x) = x/(1 + \lambda a)$, so $x^k = x^0/(1 + \lambda a)^k$: geometric convergence with factor $1/(1 + \lambda a) < 1$ for every $\lambda > 0$. Gradient descent with step $\lambda$ has factor $1 - \lambda a$ and diverges once $\lambda > 2/a$. With $a = 2$, $\lambda = 1.5$ and $x^0 = 1$: the proximal factor is $1/4$, so $x^{10} = 4^{-10} \approx 9.54\times10^{-7}$; the gradient factor is $1 - 3 = -2$, so the gradient iterate is $(-2)^{10} = 1024$.

<!-- visual:i9-2 -->

The interactive puts the two methods side by side on $f(x) = \frac a2x^2$. Move the step-size slider past $2/a$ and watch the gradient iterates explode while the proximal iterates keep shrinking. The explanation is in the formulas: a gradient step uses the slope at the *current* point (an explicit or *forward* step), while a proximal step uses the slope at the *new* point (an implicit or *backward* step, $x^{k+1} = x^k - \lambda f'(x^{k+1})$). Backward steps are unconditionally stable, and that stability is what the extra work of solving a small equation at every iteration buys.

### Application: iterative refinement for linear equations

Exercise 7.6 of the course applies the proximal point method to a quadratic. Suppose $A \in \mathbf{S}^n_+$ (symmetric positive semidefinite), so that minimizing $f(x) = \frac12x^TAx - b^Tx$ is the same as solving $Ax = b$. With $\rho = 1/\lambda$, the proximal point step solves $\nabla f(x) + \rho(x - x^k) = 0$, that is $Ax - b + \rho(x - x^k) = 0$, or $(A + \rho I)x = b + \rho x^k$. Subtract $(A + \rho I)x^k$ from both sides: $(A + \rho I)(x - x^k) = b - Ax^k$. So the method is

$$
r^k = b - Ax^k, \qquad x^{k+1} = x^k + (A + \rho I)^{-1}r^k,
$$

called **iterative refinement**: compute the residual, solve a regularized system for a correction, add it. The point, as the exercise remarks, is numerical. If $A$ is singular or very badly conditioned, a Cholesky factorization of $A$ is unstable or impossible; but $A + \rho I$ has all eigenvalues at least $\rho$, so it can be factored safely once, and each refinement step then costs only two triangular solves, a factor of about $n$ cheaper than a fresh factorization for dense $A$.

How fast does it converge? Expand the error along the eigenvectors $q_i$ of $A$ (eigenvalues $\mu_i \ge 0$). If $x^\star$ is a solution, then $r^k = A(x^\star - x^k)$, and the error $e^k = x^k - x^\star$ evolves as

$$
e^{k+1} = e^k - (A + \rho I)^{-1}Ae^k = \bigl(I - (A + \rho I)^{-1}A\bigr)e^k,
$$

and $I - (A + \rho I)^{-1}A$ has eigenvalue $1 - \mu_i/(\mu_i + \rho) = \rho/(\mu_i + \rho)$ along $q_i$. Components along eigenvectors with $\mu_i > 0$ shrink by the factor $\rho/(\mu_i + \rho) < 1$ per step; components in the nullspace ($\mu_i = 0$) do not move. Starting from $x^0 = 0$, the iterates never acquire a nullspace component (each correction $(A + \rho I)^{-1}r^k$ lies in the range of $A$ when $r^k$ does), so they converge to the **minimum-norm solution**.

> **Worked example 9.10: iterative refinement on a singular system**
>
> Let $A = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$ and $b = (2, 2)$. The matrix is singular (eigenvalues $2$ and $0$), and the solutions of $Ax = b$ are the points of the line $x_1 + x_2 = 2$; the one of minimum norm is $(1, 1)$. Take $\rho = 1$. Then $A + I = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ with inverse $\frac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$.
>
> - $k = 0$: $x^0 = (0, 0)$, $r^0 = (2, 2)$, correction $\frac13(4 - 2, -2 + 4) = (\frac23, \frac23)$, so $x^1 = (\frac23, \frac23)$.
> - $k = 1$: $r^1 = (2, 2) - (\frac43, \frac43) = (\frac23, \frac23)$, correction $(A + I)^{-1}(\frac23, \frac23) = \frac13(\frac43 - \frac23, -\frac23 + \frac43) = (\frac29, \frac29)$, so $x^2 = (\frac89, \frac89)$.
>
> In general $x^k = (1 - 3^{-k})(1, 1)$: the error shrinks by $\rho/(\mu + \rho) = 1/(2 + 1) = \frac13$ per step, exactly the predicted factor for the nonzero eigenvalue $\mu = 2$, and the limit is the minimum-norm solution $(1, 1)$.

## 9.10 The proximal gradient method

### From optimality condition to fixed-point equation

Many problems have the form

$$
\text{minimize}\quad f(x) + g(x),
$$

where $f$ is convex and smooth (differentiable with a Lipschitz gradient) and $g: \mathbf{R}^n \to \mathbf{R} \cup \{+\infty\}$ is CCP but possibly nonsmooth or even an indicator function. The lasso, $\frac12\|Ax - b\|_2^2 + \gamma\|x\|_1$, is the standard example. (The slides' statement of this problem also lists a constraint $Ax = b$; such a constraint can be absorbed into $g$ as the indicator of $\{x \mid Ax = b\}$, and we assume it has been.) The optimality condition is

$$
0 \in \nabla f(x^\star) + \partial g(x^\star) .
$$

The slides convert it into a fixed-point equation in three moves. Multiply by $\lambda > 0$ and add $x^\star$ to both sides:

$$
x^\star - \lambda\nabla f(x^\star) \in x^\star + \lambda\partial g(x^\star), \qquad \text{i.e.} \qquad (I - \lambda\nabla f)(x^\star) \in (I + \lambda\partial g)(x^\star) .
$$

Now invert the relation on the right (Section 9.5): $u \in (I + \lambda\partial g)(x)$ is the same as $x = (I + \lambda\partial g)^{-1}(u)$, because the resolvent is single-valued. So

$$
x^\star = (I + \lambda\partial g)^{-1}(I - \lambda\nabla f)(x^\star) = \operatorname{prox}_{\lambda g}\bigl(x^\star - \lambda\nabla f(x^\star)\bigr) .
$$

Every step was reversible (the optimality condition itself is necessary and sufficient because $f$ is convex and differentiable, so $\partial(f + g) = \nabla f + \partial g$), so $x^\star$ is optimal *if and only if* it is a fixed point of $T = \operatorname{prox}_{\lambda g}\circ(I - \lambda\nabla f)$, for any $\lambda > 0$. The slides call this "an algorithmic way to check optimality": compute $T(x)$ and see whether it equals $x$. Iterating $T$ gives the **proximal gradient method**

$$
x^{k+1} = \operatorname{prox}_{\lambda g}\bigl(x^k - \lambda\nabla f(x^k)\bigr) .
$$

Each step is a gradient step on the smooth part (a *forward* step) followed by a proximal step on the nonsmooth part (a *backward* step), which is why the method is also called **forward–backward splitting**. When $g = 0$ it is gradient descent; when $f = 0$ it is the proximal point method; when $g = I_C$ it is the **projected gradient method** $x^{k+1} = \Pi_C(x^k - \lambda\nabla f(x^k))$ of Chapter 2.

### When it converges

The slides present the method as a fixed-point iteration. The contraction analysis of Section 9.8 gives a convergence guarantee at once in the strongly convex case. If $mI \preceq \nabla^2f \preceq LI$ with $m > 0$, then $I - \lambda\nabla f$ is a contraction with factor $\max\{|1 - \lambda m|, |1 - \lambda L|\}$ for $0 < \lambda < 2/L$ (Theorem 9.10), and $\operatorname{prox}_{\lambda g}$ is nonexpansive (Theorem 9.7). By Theorem 9.6(c) the composition is a contraction with the same factor, and by Banach's theorem the method converges geometrically to the unique minimizer. Exercise 13, adapted from Exercise 7.5, works this out for projected gradient. Without strong convexity the method still converges for $0 < \lambda < 2/L$, because $I - \lambda\nabla f$ is then an averaged map; that argument uses the Baillon–Haddad theorem and is beyond the slides, so we only quote it (supplementary; see Ryu and Yin).

> **Worked example 9.11: proximal gradient on a small lasso**
>
> Minimize $f(x) + g(x)$ with $f(x) = \frac12x^TQx - c^Tx$, $Q = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, $c = (3, 0.5)$, and $g(x) = \|x\|_1$. The eigenvalues of $Q$ are $1$ and $3$, so $m = 1$, $L = 3$; take $\lambda = 1/L = \frac13$. The proximal step for $\lambda\|x\|_1$ soft-thresholds each coordinate by $\frac13$.
>
> *Optimality.* Guess $x^\star = (1, 0)$. Then $\nabla f(x^\star) = Qx^\star - c = (2 - 3, 1 - 0.5) = (-1, 0.5)$. Coordinate 1: $x_1^\star > 0$, so $\partial|x_1|$ at $x_1^\star$ is $\{1\}$ and $-1 + 1 = 0$. Coordinate 2: $x_2^\star = 0$, so we need $0 \in 0.5 + [-1, 1]$, which holds. So $x^\star = (1, 0)$ is optimal, with value $F^\star = \frac12x^{\star T}Qx^\star - c^Tx^\star + \|x^\star\|_1 = 1 - 3 + 1 = -1$. Fixed-point check: $x^\star - \frac13\nabla f(x^\star) = (\frac43, -\frac16)$, and soft-thresholding by $\frac13$ returns $(1, 0)$.
>
> *Iterations* from $x^0 = (0, 0)$:
>
> - $\nabla f(x^0) = (-3, -0.5)$, forward step $x^0 - \frac13\nabla f(x^0) = (1, \frac16)$, threshold: $x^1 = (\frac23, 0)$.
> - $\nabla f(x^1) = (\frac43 - 3, \frac23 - 0.5) = (-\frac53, \frac16)$, forward step $(\frac23 + \frac59, -\frac1{18}) = (\frac{11}9, -\frac1{18})$, threshold: $x^2 = (\frac89, 0)$.
> - $\nabla f(x^2) = (\frac{16}9 - 3, \frac89 - \frac12) = (-\frac{11}9, \frac7{18})$, forward step $(\frac{35}{27}, -\frac7{54})$, threshold: $x^3 = (\frac{26}{27}, 0)$.
>
> The second coordinate is set to exactly zero at every step: with $x_2 = 0$ and $0 \le x_1 \le 1$, the forward step's second coordinate is $-\frac13(x_1 - \frac12)$, which lies in $[-\frac16, \frac16]$, inside the dead zone $[-\frac13, \frac13]$. With $x_2 = 0$, the first coordinate obeys $x_1^+ = x_1 - \frac13(2x_1 - 3) - \frac13 = \frac13x_1 + \frac23$, so $x_1^k = 1 - 3^{-k}$. The objective values are $F(x^0) = 0$, $F(x^1) = -\frac89$, $F(x^2) = -\frac{80}{81}$, so $F(x^k) - F^\star = 9^{-k}$. The observed factor $\frac13$ on the iterates is better than the guaranteed factor $\max\{|1 - \frac13|, |1 - 1|\} = \frac23$, because the iterates live on the axis $x_2 = 0$, where the curvature is $Q_{11} = 2$ and the factor is $1 - \frac23 = \frac13$.

<!-- visual:f9-5 -->

The figure draws the level curves of the full objective $f + g$ and the path of the method. Each iteration is drawn in two strokes: an arrow for the forward (gradient) step, which leaves the axis $x_2 = 0$, and an arrow for the backward (proximal) step, which snaps the point back onto the axis by soft thresholding. Notice the corners of the level curves along $x_2 = 0$, created by $|x_2|$: they are why the solution has an exact zero, and why the proximal step, unlike a gradient step on a smoothed objective, lands on it exactly.

### Alternating projections

A related fixed-point iteration appears in Exercise 7.8 of the course: to find a point in the intersection of an affine set $\mathcal A$ and a convex cone $\mathcal C$ (the KKT conditions of a linear program can be written that way), alternate projections, $z^{k+1/2} = \Pi_{\mathcal A}(z^k)$, $z^{k+1} = \Pi_{\mathcal C}(z^{k+1/2})$. This iterates the composition $\Pi_{\mathcal C}\Pi_{\mathcal A}$ of two resolvents, which is nonexpansive by Theorem 9.6(b), and every point of $\mathcal A \cap \mathcal C$ is a fixed point. The exercise observes that convergence can be slow and asks for Dykstra's variant, which Chapter 10 connects to Douglas–Rachford splitting.

## 9.11 The method of multipliers

### The resolvent iteration on the multiplier-to-residual map

Return to "minimize $f(x)$ subject to $Ax = b$" and its multiplier-to-residual map $F(y) = b - Ax$, $x \in \operatorname{argmin}_wL(w, y)$, of Section 9.6. A zero of $F$ is an optimal multiplier. Iterating its resolvent, $y^{k+1} = (I + \lambda F)^{-1}(y^k)$, and using the two-step evaluation of the resolvent found in Section 9.6 gives the **method of multipliers**:

$$
\begin{aligned}
x^{k+1} &= \operatorname*{argmin}_w\Bigl(f(w) + (y^k)^T(Aw - b) + \frac\lambda2\|Aw - b\|_2^2\Bigr),\\
y^{k+1} &= y^k + \lambda(Ax^{k+1} - b) .
\end{aligned}
$$

Minimize the augmented Lagrangian in $x$ at the current multiplier, then move the multiplier in the direction of the constraint violation, with step exactly $\lambda$, the same number as the penalty weight. (The slides write the iterate as $x^{k+1} = R(x^k)$ on page 32, using $x$ for the variable of the generic resolvent iteration; here the iterated variable is the multiplier, so we call it $y$.)

Since $F \subseteq \partial(-g)$ with $g$ the dual function, the method of multipliers is the **proximal point method applied to the dual problem**. When $F = \partial(-g)$ exactly (which holds under mild conditions, for instance when $f$ is strongly convex, so that the dual function is differentiable with $\nabla g(y) = Ax(y) - b$; Exercise 15 has an instance), and an optimal multiplier exists, Theorem 9.12 applies: the multipliers never move away from any optimal multiplier, and the smallest multiplier step $\min_{j \le k}\|y^{j+1} - y^j\|_2 = \lambda\min_{j \le k}\|Ax^{j+1} - b\|_2$ is at most $\|y^0 - y^\star\|_2/\sqrt{k + 1}$. In fact the whole sequence of steps tends to zero, because a resolvent is nonexpansive and so $\|y^{k+1} - y^k\|_2 = \|R(y^k) - R(y^{k-1})\|_2 \le \|y^k - y^{k-1}\|_2$: the steps are non-increasing. Hence the primal residual $\|Ax^{k+1} - b\|_2$ tends to zero.

### Why not just dual ascent?

Chapter 8 met dual ascent (the price update of dual decomposition): minimize the *ordinary* Lagrangian, then update $y^{k+1} = y^k + \alpha(Ax^{k+1} - b)$. The method of multipliers differs in two places, and both matter.

- The augmented Lagrangian has the extra term $\frac\lambda2\|Aw - b\|_2^2$. If $f$ is linear, say, the ordinary Lagrangian is unbounded below for almost every $y$ and dual ascent cannot even take a step; the augmented Lagrangian is bounded below in many such cases.
- The multiplier step is tied to the penalty: step $\lambda$ with penalty $\lambda$. That pairing is what makes the update a resolvent, so it converges for *every* $\lambda > 0$, with no upper limit. Dual ascent needs a small enough step $\alpha$.

The price is that the penalty $\|Aw - b\|_2^2$ couples the variables: if $f$ is separable, $f(x) = \sum_i f_i(x_i)$, the ordinary Lagrangian splits into independent subproblems (the basis of dual decomposition in Chapter 8), but the augmented Lagrangian does not. Recovering that separability while keeping the robustness is precisely what ADMM in Chapter 10 does.

> **Worked example 9.12: the method of multipliers in numbers**
>
> Return to Worked example 9.6: minimize $\frac12\|x\|_2^2$ subject to $x_1 + x_2 = 2$, with optimum $x^\star = (1, 1)$, $y^\star = -1$. Take $\lambda = 1$.
>
> *The $x$-step.* The augmented Lagrangian $\frac12\|w\|_2^2 + y(w_1 + w_2 - 2) + \frac12(w_1 + w_2 - 2)^2$ is symmetric in $w_1, w_2$, so its minimizer has $w_1 = w_2 = t$. Setting the derivative in $w_1$ to zero: $t + y + (2t - 2) = 0$, so $t = (2 - y)/3$.
>
> *The $y$-step.* $y^+ = y + (2t - 2) = y + \frac{2(2 - y)}{3} - 2 = \frac{y - 2}{3}$.
>
> From $y^0 = 0$: $x^1 = (\frac23, \frac23)$, $y^1 = -\frac23$; $x^2 = (\frac89, \frac89)$, $y^2 = -\frac89$; $x^3 = (\frac{26}{27}, \frac{26}{27})$, $y^3 = -\frac{26}{27}$. The multiplier error $y^k + 1 = 3^{-k}$ shrinks by $\frac13$ per step.
>
> *Check against the proximal point view.* The dual function is $g(y) = \inf_w(\frac12\|w\|_2^2 + y(w_1 + w_2 - 2))$, attained at $w = (-y, -y)$, so $g(y) = y^2 - y(2y + 2) = -y^2 - 2y$. The proximal point step on $-g(y) = y^2 + 2y$ with $\lambda = 1$ minimizes $u^2 + 2u + \frac12(u - y)^2$: derivative $2u + 2 + (u - y) = 0$, so $u = (y - 2)/3$, the same update. And the multiplier-to-residual map is $F(y) = 2 - (-y - y) = 2 + 2y = (-g)'(y)$.
>
> *For general $\lambda$,* the same computation gives $y^+ = (y - 2\lambda)/(1 + 2\lambda)$, so $y^+ + 1 = (y + 1)/(1 + 2\lambda)$: convergence for every $\lambda > 0$, faster for larger $\lambda$. Dual ascent with step $\alpha$ uses $x = (-y, -y)$ and $y^+ = y + \alpha(-2y - 2)$, so $y^+ + 1 = (1 - 2\alpha)(y + 1)$, which converges only for $0 < \alpha < 1$.

## 9.12 Two variants from the exercises

The exercises of Section 7 of the course apply the proximal idea in two further settings, both of which mix it with the subgradient methods of earlier chapters.

### Kelley's method with proximal regularization

Kelley's cutting-plane method (Chapter 6) minimizes a convex $f$ over a convex set $C$ by minimizing the piecewise-linear under-estimator $\hat f^{(k)}(x) = \max_{i \le k}\bigl(f(x^{(i)}) + g^{(i)T}(x - x^{(i)})\bigr)$ over $C$ at each step. Section 6.12 warned that it can jump around wildly, because the minimizer of a piecewise-linear model is a vertex, often far from anything sampled so far. Exercise 7.4 adds a proximal term:

$$
x^{(k+1)} = \operatorname*{argmin}_{x \in C}\Bigl(\hat f^{(k)}(x) + \frac\rho2\|x - x^{(k)}\|_2^2\Bigr), \qquad \rho > 0 .
$$

This is one proximal point step, with $\lambda = 1/\rho$, applied to the *model* $\hat f^{(k)} + I_C$ instead of to $f$. The minimizer is now unique (the objective is strongly convex), and the iterates cannot jump far from the current point. Setting $\rho = 0$ recovers Kelley's method. The lower and upper bounds $L^{(k)} = \inf_C\hat f^{(k)} \le p^\star \le U^{(k)} = \min_i f(x^{(i)})$ remain valid, but $L^{(k)}$ now costs an extra minimization, so it is often skipped. Methods of this kind are known as *proximal bundle methods*.

> **Worked example 9.13: Kelley's method with a proximal term on a parabola**
>
> Repeat Worked example 6.13: minimize $f(x) = x^2$ over $C = [-1, 2]$ from $x^{(1)} = 2$, now with $\rho = 4$. The tangent at $a$ is $2ax - a^2$.
>
> - $k = 1$: the model is $4x - 4$; minimize $4x - 4 + 2(x - 2)^2$, derivative $4 + 4(x - 2) = 0$, so $x^{(2)} = 1$.
> - $k = 2$: the model is $\max(4x - 4, 2x - 1)$. Try the newer tangent: minimize $2x - 1 + 2(x - 1)^2$, derivative $2 + 4(x - 1) = 0$, so $x = \frac12$; there $2x - 1 = 0 > 4x - 4 = -2$, so this tangent is indeed the active piece and $x^{(3)} = \frac12$.
> - $k = 3$: new tangent $x - \frac14$; minimize $x - \frac14 + 2(x - \frac12)^2$: $1 + 4(x - \frac12) = 0$, so $x^{(4)} = \frac14$, where $x - \frac14 = 0$ beats $2x - 1 = -\frac12$ and $4x - 4 = -3$.
>
> The iterates $2, 1, \frac12, \frac14$ approach the minimizer from one side, halving each time, where plain Kelley produced $2, -1, \frac12, -\frac14$, alternating sides. In one dimension the two converge equally fast. The exercise asks for a 10-variable lasso over the unit cube, where the plain method's jumps are far more damaging and the proximal version is dramatically faster; we have not reproduced that experiment here.

### The proximal subgradient method

Exercise 7.9 combines the proximal gradient idea with the subgradient method. To minimize $f(x) + \varphi(x)$ over a closed convex set $X$, with $f$ and $\varphi$ convex but $f$ possibly nondifferentiable, take a subgradient $g^k \in \partial f(x^k)$ and set

$$
x^{k+1} = \operatorname*{argmin}_{x \in X}\Bigl((g^k)^Tx + \varphi(x) + \frac{1}{2\alpha_k}\|x - x^k\|_2^2\Bigr) .
$$

Completing the square shows this is $\operatorname{prox}_{\alpha_k(\varphi + I_X)}(x^k - \alpha_kg^k)$: a subgradient step on $f$ followed by a proximal step on $\varphi$ restricted to $X$. With subgradients bounded by $G$, a fixed step $\alpha$ and the starting point chosen to minimize $\varphi$ over $X$, the averaged iterate $\bar x^k$ satisfies

$$
f(\bar x^k) + \varphi(\bar x^k) - f(x^\star) - \varphi(x^\star) \le \frac{\|x^1 - x^\star\|_2\,G}{\sqrt k}
$$

for the step $\alpha = \|x^1 - x^\star\|_2/(G\sqrt k)$. This is the same $O(1/\sqrt k)$ guarantee as the subgradient method for $f$ alone (Chapter 1), with $G$ bounding only the subgradients of $f$: handling $\varphi$ through its proximal mapping costs nothing in the rate, however nonsmooth or large $\varphi$ is. Exercise 17 walks through the proof.

## 9.13 Exercises

1. **(Concept)** Which of these relations on $\mathbf{R}$ are monotone, and which are maximal monotone? Give a reason or a violating pair for each. (a) $F(x) = x^3$. (b) $F(x) = -x$. (c) $F = \{(0, y) \mid y \in \mathbf{R}\}$. (d) $F(x) = \{1\}$ for $x \in [0, 1]$ and $F(x) = \emptyset$ otherwise. (e) The unit circle $\{(x_1, x_2) \mid x_1^2 + x_2^2 = 1\}$.
2. **(Computation)** Let $F(x) = 2x + 1$ and $G = \partial|x|$ on $\mathbf{R}$. (a) Find $F^{-1}$. (b) Describe $F + G$ piece by piece. (c) Solve the generalized equation $0 \in F(x) + G(x)$, and say which function it minimizes. (d) Compute $(F + G)^{-1}(u)$ for $u = -1$, $1$ and $3$.
3. **(Computation)** (a) Show that $F(x) = Ax$ with $A = \begin{bmatrix} 2 & -3\\ 1 & 1\end{bmatrix}$ is monotone. (b) Show that $B = \begin{bmatrix} 1 & 4\\ 0 & 1\end{bmatrix}$ is not, by exhibiting two points that violate the definition. (c) For which real $t$ is $\begin{bmatrix} 1 & t\\ 0 & 1\end{bmatrix}$ monotone?
4. **(Proof)** (a) Check that $F = \{(-1, 0), (1, 0)\}$ is monotone and that its zero set is not convex. (b) Show that $N_{[-1, 1]}$ is a maximal monotone operator containing $F$. (c) Show that every maximal monotone operator containing $F$ has $0 \in G(x)$ for all $x \in [-1, 1]$.
5. **(Computation)** (Adapted from Exercise 7.2.) The *diode relation* $D = \{(x_1, x_2) \mid x_1x_2 = 0,\ x_1 \le 0,\ x_2 \ge 0\}$ is the voltage–current characteristic of an ideal diode. Show that $D$ is monotone, find its resolvent $R$ for $\lambda > 0$ and its Cayley operator $C = 2R - I$, and describe the graphs of $D$, $R$ and $C$.
6. **(Computation)** Let $f(x) = e^x$ on $\mathbf{R}$. (a) Compute the conjugate $f^\ast$. (b) Verify Theorem 9.5 directly: $(f')^{-1} = (f^\ast)'$ where both are defined. (c) Check Fenchel's equality at $x = 2$. (d) What is $\partial f^\ast(0)$, and why is that consistent with $f'$?
7. **(Computation)** (a) Compute $\operatorname{prox}_{\lambda f}(3)$ for $f(x) = 2x^2 - x$ and $\lambda = \frac12$. (b) Project $v = (2, 1)$ onto the halfspace $C = \{x \mid x_1 + x_2 \le 1\}$ and verify the resolvent condition $v - \Pi_C(v) \in N_C(\Pi_C(v))$. (c) Show that $\operatorname{prox}_{\lambda\|\cdot\|_2}(v) = \max\{1 - \lambda/\|v\|_2,\ 0\}\,v$ (for $v \ne 0$), and evaluate it at $v = (3, 4)$ with $\lambda = 2$.
8. **(Proof)** Let $R$ be firmly nonexpansive. (a) Show that $\|R(u_1) - R(u_2)\|_2^2 + \|(I - R)(u_1) - (I - R)(u_2)\|_2^2 \le \|u_1 - u_2\|_2^2$. (b) Show that $I - R$ is also firmly nonexpansive. (c) Check (a) for the soft-thresholding function with $\lambda = 1$ at $u_1 = 2.5$, $u_2 = 0.4$.
9. **(Proof)** (Adapted from Exercise 7.3.) Let $F: \mathbf{R}^n \to \mathbf{R}^n$ be nonexpansive. Prove that its fixed-point set $X = \{x \mid F(x) = x\}$ is convex. Hint: first prove that if $\|a - p\|_2 + \|p - b\|_2 = \|a - b\|_2$, then $p$ lies on the segment between $a$ and $b$.
10. **(Proof and application)** (Adapted from Exercise 7.1.) Let $F: \mathbf{R}^n \to \mathbf{R}^n$ be nonexpansive, $x^\star$ a fixed point, and for $x \in \mathbf{R}^n$ let $z = \frac12(x + F(x))$, the next damped iterate with $\theta = \frac12$. (a) Show that $(F(x) - x)^T(x^\star - z) \ge 0$. (b) Explain why this gives a deep cut that separates $x$ from the fixed-point set when $F(x) \ne x$, so that localization methods (Chapters 6 and 7) can find fixed points. (c) Check the inequality for the rotation $J$ at $x = (2, 0)$.
11. **(Proof)** For the damped iteration $x^{k+1} = (1 - \theta_k)x^k + \theta_kF(x^k)$ of a nonexpansive $F$ with $\theta_k \in [0, 1]$, show that the residual $r^k = x^k - F(x^k)$ satisfies $\|r^{k+1}\|_2 \le \|r^k\|_2$. Conclude that the minimum in Theorem 9.11 is attained at $j = k$.
12. **(Computation)** Consider the damped iteration of the rotation $R_\varphi$ by the angle $\varphi$. (a) For $\varphi = 60°$, compute the contraction factor for $\theta = 1$, $\theta = \frac14$ and $\theta = \frac12$. (b) Show that for every $\varphi$ the best constant $\theta$ is $\frac12$, with factor $|\cos(\varphi/2)|$. (c) What happens for $\varphi = 180°$?
13. **(Computation and proof)** (Adapted from Exercise 7.5.) Let $f$ be twice differentiable with $mI \preceq \nabla^2f(x) \preceq LI$, $0 < m \le L$, let $C$ be a nonempty closed convex set, and $F(x) = \Pi_C(x - \alpha\nabla f(x))$ the projected gradient map. (a) Show that $x$ is a fixed point of $F$ if and only if $x$ minimizes $f$ over $C$. (b) Find conditions on $\alpha$, $m$, $L$ under which $F$ is a contraction. (c) Find the $\alpha$ that minimizes your Lipschitz bound, and the resulting constant. (d) For $m = 1$, $L = 9$, how many iterations guarantee that the error has shrunk by a factor $10^{-6}$?
14. **(Application)** (Adapted from Exercise 7.6.) Let $A = \begin{bmatrix} 4 & 2\\ 2 & 1\end{bmatrix}$ and $b = (2, 1)$. (a) Explain why $A$ has no Cholesky factorization with positive pivots, and describe all solutions of $Ax = b$. (b) Run two steps of iterative refinement with $\rho = 1$ from $x^0 = 0$. (c) Find the limit and the factor by which the error shrinks per step.
15. **(Computation)** Apply the method of multipliers with $\lambda = 1$ to: minimize $\frac12(x_1^2 + 2x_2^2)$ subject to $x_1 + x_2 = 3$, starting from $y^0 = 0$. (a) Find the $x$-update as a function of $y$ and the resulting multiplier recursion; compute $x^1, y^1, x^2, y^2$. (b) Find $x^\star$, $y^\star$ and the convergence factor. (c) Verify that the recursion is the proximal point method on minus the dual function. (d) How does the factor depend on $\lambda$?
16. **(Computation and proof)** (Adapted from Exercise 7.7(a)–(b).) The Peaceman–Rachford iteration for minimizing $f + g$ (Chapter 10) is $z^{k+1} = C_fC_g(z^k)$ with Cayley operators $C_f = 2\operatorname{prox}_{\lambda f} - I$, $C_g = 2\operatorname{prox}_{\lambda g} - I$. Let $f(x) = \frac12x^TPx + q^Tx$ with $P \succ 0$, eigenvalues $\mu_1 \ge \cdots \ge \mu_n > 0$ (so that $\lambda$ stays the step parameter). (a) Find the smallest Lipschitz constant of $C_fC_g$ valid for every CCP $g$. (b) Find $\lambda_{\mathrm{opt}}$ minimizing it, and express the optimal constant in terms of $\kappa = \mu_1/\mu_n$. (c) Evaluate for $P = \operatorname{diag}(4, 1)$, both at $\lambda_{\mathrm{opt}}$ and at $\lambda = 1$.
17. **(Proof)** (Adapted from Exercise 7.9.) The proximal subgradient method for minimizing $f + \varphi$ over a closed convex set $X$ (Section 9.12) takes $g^k \in \partial f(x^k)$ and $x^{k+1} = \operatorname{argmin}_{x \in X}\bigl((g^k)^Tx + \varphi(x) + \frac{1}{2\alpha_k}\|x - x^k\|_2^2\bigr)$, where $f, \varphi: \mathbf{R}^n \to \mathbf{R}$ are convex. (a) Show that for some $\varphi'(x^{k+1}) \in \partial\varphi(x^{k+1})$, $\bigl(g^k + \varphi'(x^{k+1}) + \frac{1}{\alpha_k}(x^{k+1} - x^k)\bigr)^T(y - x^{k+1}) \ge 0$ for all $y \in X$. (b) Deduce, for any $x^\star \in X$, $f(x^k) - f(x^\star) \le \varphi(x^\star) - \varphi(x^{k+1}) + \frac{1}{2\alpha_k}\|x^k - x^\star\|_2^2 - \frac{1}{2\alpha_k}\|x^{k+1} - x^\star\|_2^2 + \frac{\alpha_k}{2}\|g^k\|_2^2$. (c) With $\alpha_k = \alpha$, sum to get a bound on $\sum_{i=1}^k\bigl(f(x^i) + \varphi(x^i) - f(x^\star) - \varphi(x^\star)\bigr)$. (d) If $x^1$ minimizes $\varphi$ over $X$ and $\|g^i\|_2 \le G$, find $\alpha$ such that the average $\bar x^k = \frac1k\sum_{i=1}^kx^i$ satisfies $f(\bar x^k) + \varphi(\bar x^k) - f(x^\star) - \varphi(x^\star) \le \|x^1 - x^\star\|_2G/\sqrt k$.

### Solutions

> **Solution 9.1**
>
> (a) Monotone: if $x > y$ then $x^3 > y^3$, so $(x^3 - y^3)(x - y) > 0$. Maximal: the graph is a connected curve with no endpoints and non-negative slope ($3x^2 \ge 0$).
>
> (b) Not monotone: $x = 1$, $y = 0$ give $(F(x) - F(y))(x - y) = (-1)(1) = -1 < 0$.
>
> (c) Monotone: any two pairs have the same input $0$, so $(u - v)(0 - 0) = 0$. Maximal: the graph is the whole vertical axis, connected with no endpoints. Equivalently, it is $N_{\{0\}} = \partial I_{\{0\}}$, the subdifferential of a CCP function (Theorem 9.4).
>
> (d) Monotone: all outputs equal $1$, so $(1 - 1)(x - y) = 0$. Not maximal: the graph is a horizontal segment with two endpoints. Concretely, the pair $(2, 1)$ can be added: against $(x, 1)$ with $x \in [0, 1]$ it gives $(1 - 1)(2 - x) = 0 \ge 0$.
>
> (e) Not monotone: $(x_1, x_2) = (0, 1)$ and $(1, 0)$ give $(1 - 0)(0 - 1) = -1 < 0$.

> **Solution 9.2**
>
> (a) $u = 2x + 1$ gives $x = (u - 1)/2$, so $F^{-1}(u) = (u - 1)/2$, a function on all of $\mathbf{R}$.
>
> (b) Add $F(x) = 2x + 1$ to each piece of $\partial|x|$: for $x < 0$, $(F + G)(x) = 2x + 1 - 1 = 2x$; at $x = 0$, $(F + G)(0) = 1 + [-1, 1] = [0, 2]$; for $x > 0$, $(F + G)(x) = 2x + 2$.
>
> (c) For $x < 0$, $2x = 0$ has no solution with $x < 0$; for $x > 0$, $2x + 2 > 0$; at $x = 0$, $0 \in [0, 2]$. So the solution is $x = 0$. Since $F = \nabla(x^2 + x)$ and $G = \partial|x|$, this is the minimizer of $h(x) = x^2 + x + |x|$. Check: for $x \ge 0$, $h(x) = x^2 + 2x \ge 0$; for $x < 0$, $h(x) = x^2 > 0$; and $h(0) = 0$.
>
> (d) $u = -1$: on $x < 0$, $2x = -1$ gives $x = -0.5$ (admissible); $-1 \notin [0, 2]$; $2x + 2 = -1$ gives $x = -1.5$, not $> 0$. So $(F + G)^{-1}(-1) = -0.5$. $u = 1$: $2x = 1$ needs $x = 0.5$, not $< 0$; $1 \in [0, 2]$; $2x + 2 = 1$ needs $x = -0.5$, not $> 0$. So $(F + G)^{-1}(1) = 0$. $u = 3$: only $2x + 2 = 3$, $x = 0.5$. So $(F + G)^{-1}(3) = 0.5$. Each value is a single point, as Theorem 9.7 predicts: $(F + G)^{-1} = (I + \lambda R)^{-1}$ with $\lambda = 1$ and $R = F + G - I$, which is $x \mapsto x + 1 + \partial|x|$, monotone.

> **Solution 9.3**
>
> (a) $A + A^T = \begin{bmatrix} 4 & -2\\ -2 & 2\end{bmatrix}$ has trace $6$ and determinant $8 - 4 = 4$, so its eigenvalues are $3 \pm \sqrt5 \approx 5.236$ and $0.764$, both positive. By Theorem 9.2, $F$ is monotone.
>
> (b) $B + B^T = \begin{bmatrix} 2 & 4\\ 4 & 2\end{bmatrix}$ has eigenvalues $6$ and $-2$, with eigenvector $(1, -1)$ for $-2$. Take $x = (1, -1)$, $y = (0, 0)$: $Bx - By = (1 - 4, -1) = (-3, -1)$ and $(Bx - By)^T(x - y) = -3 + 1 = -2 < 0$.
>
> (c) The symmetric part is $\begin{bmatrix} 2 & t\\ t & 2\end{bmatrix}$ with eigenvalues $2 \pm t$, so it is positive semidefinite exactly when $|t| \le 2$. Part (b) is the case $t = 4$; Worked example 9.2(iii) is $t = 3$.

> **Solution 9.4**
>
> (a) The only pair of distinct elements gives $(0 - 0)(-1 - 1) = 0 \ge 0$, and each element with itself gives $0$. The zero set is $\{-1, 1\}$, which does not contain the midpoint $0$.
>
> (b) $N_{[-1, 1]}(x)$ is $\{0\}$ for $|x| < 1$, $[0, \infty)$ at $x = 1$, $(-\infty, 0]$ at $x = -1$, and empty otherwise. It contains $0$ at $x = \pm1$, so it contains $F$. It is the subdifferential of the CCP function $I_{[-1, 1]}$, hence maximal monotone by Theorem 9.4. (Its graph is a connected curve: a vertical ray down at $-1$, the segment $[-1, 1] \times \{0\}$, a vertical ray up at $1$.)
>
> (c) If $G$ is maximal monotone and contains $F$, then $0 \in G(-1)$ and $0 \in G(1)$. By Theorem 9.3 the zero set of $G$ is convex, so it contains the whole segment $[-1, 1]$.

> **Solution 9.5**
>
> *Monotone.* Take $(a, u), (b, v) \in D$: so $a, b \le 0$, $u, v \ge 0$, $au = 0$ and $bv = 0$. Then $(u - v)(a - b) = ua - ub - va + vb = -ub - va$. Since $u \ge 0$ and $b \le 0$, $-ub \ge 0$; similarly $-va \ge 0$. So the product is $\ge 0$.
>
> *Resolvent.* $(z, w) \in R$ means $(z - w)/\lambda \in D(w)$. Now $D(w) = \{0\}$ for $w < 0$, $D(0) = [0, \infty)$, and $D(w) = \emptyset$ for $w > 0$. If $w < 0$ we need $z = w$, possible only for $z < 0$. If $w = 0$ we need $z/\lambda \ge 0$, i.e. $z \ge 0$. So $R(z) = z$ for $z < 0$ and $R(z) = 0$ for $z \ge 0$: $R(z) = \min\{z, 0\}$, the projection onto $(-\infty, 0]$, for every $\lambda > 0$. This is no accident: $D = N_{(-\infty, 0]}$.
>
> *Cayley operator.* $C(z) = 2\min\{z, 0\} - z$, which is $z$ for $z < 0$ and $-z$ for $z \ge 0$: $C(z) = -|z|$.
>
> *Graphs.* $D$ is an "L" turned on its side: the negative horizontal axis together with the positive vertical axis, meeting at the origin. $R$ is the line $y = z$ for $z < 0$ followed by the flat ray $y = 0$ for $z \ge 0$. $C$ is the inverted V $y = -|z|$, with slopes $\pm1$: nonexpansive, as Theorem 9.8 requires.

> **Solution 9.6**
>
> (a) $f^\ast(u) = \sup_x(ux - e^x)$. For $u < 0$, letting $x \to -\infty$ makes $ux \to +\infty$ while $e^x \to 0$, so $f^\ast(u) = +\infty$. For $u = 0$, $\sup_x(-e^x) = 0$ (approached, not attained). For $u > 0$ the derivative $u - e^x$ vanishes at $x = \ln u$, giving $f^\ast(u) = u\ln u - u$. (This agrees with the value $0$ at $u = 0$ under $0\ln0 = 0$.)
>
> (b) $f'(x) = e^x$ has inverse $u \mapsto \ln u$ on $u > 0$. And $(f^\ast)'(u) = \ln u + 1 - 1 = \ln u$. They agree.
>
> (c) At $x = 2$, $u = f'(2) = e^2$: $f(2) + f^\ast(e^2) = e^2 + (2e^2 - e^2) = 2e^2 = ux$.
>
> (d) Near $0^+$ the slope of $f^\ast$ is $\ln u \to -\infty$, so no affine function touches $f^\ast$ from below at $u = 0$ and $\partial f^\ast(0) = \emptyset$. Consistently, $(\partial f)^{-1}(0)$ is empty because $e^x$ is never $0$: $f$ has slope $0$ nowhere.

> **Solution 9.7**
>
> (a) With $P = 4$ and $q = -1$, the formula of Section 9.5 gives $\operatorname{prox}_{\lambda f}(3) = (1 + \frac12\cdot4)^{-1}(3 + \frac12) = 3.5/3 = \frac76$. Directly: minimize $2u^2 - u + (u - 3)^2$; derivative $4u - 1 + 2(u - 3) = 6u - 7 = 0$.
>
> (b) With $a = (1, 1)$, $a^Tv = 3 > 1$, so $v \notin C$ and $\Pi_C(v) = v - \frac{a^Tv - 1}{\|a\|_2^2}a = (2, 1) - 1\cdot(1, 1) = (1, 0)$. At a boundary point of a halfspace $\{a^Tx \le 1\}$ the normal cone is the ray $\{ta \mid t \ge 0\}$, and $v - \Pi_C(v) = (1, 1) = 1\cdot a$. Also $1 + 0 = 1$, so $(1, 0)$ is on the boundary.
>
> (c) Minimize $h(z) = \|z\|_2 + \frac{1}{2\lambda}\|z - v\|_2^2$. At $z \ne 0$, $\nabla h(z) = z/\|z\|_2 + (z - v)/\lambda = 0$ forces $z$ to be a positive multiple of $v$: write $z = tv/\|v\|_2$ with $t > 0$; then $1 + (t - \|v\|_2)/\lambda = 0$, so $t = \|v\|_2 - \lambda$, admissible when $\|v\|_2 > \lambda$, giving $z = (1 - \lambda/\|v\|_2)v$. At $z = 0$, $\partial h(0) = \{w \mid \|w\|_2 \le 1\} - v/\lambda$ contains $0$ exactly when $\|v\|_2 \le \lambda$. Together: $\max\{1 - \lambda/\|v\|_2, 0\}v$. At $v = (3, 4)$, $\lambda = 2$: $\|v\|_2 = 5$, factor $1 - \frac25 = 0.6$, result $(1.8, 2.4)$.

> **Solution 9.8**
>
> (a) Let $d = u_1 - u_2$, $e = R(u_1) - R(u_2)$, so $(I - R)(u_1) - (I - R)(u_2) = d - e$. Then $\|e\|_2^2 + \|d - e\|_2^2 = \|d\|_2^2 - 2e^Td + 2\|e\|_2^2 = \|d\|_2^2 - 2(e^Td - \|e\|_2^2) \le \|d\|_2^2$ by firm nonexpansiveness.
>
> (b) We need $\|d - e\|_2^2 \le (d - e)^Td$. The left side is $\|d\|_2^2 - 2e^Td + \|e\|_2^2$ and the right side is $\|d\|_2^2 - e^Td$; their difference (right minus left) is $e^Td - \|e\|_2^2 \ge 0$.
>
> (c) $R(2.5) = 1.5$, $R(0.4) = 0$, so $e = 1.5$, $d - e = 2.1 - 1.5 = 0.6$, and $1.5^2 + 0.6^2 = 2.25 + 0.36 = 2.61 \le 2.1^2 = 4.41$.

> **Solution 9.9**
>
> *Lemma.* Let $s = a - p$ and $t = p - b$, so $s + t = a - b$ and the hypothesis is $\|s\|_2 + \|t\|_2 = \|s + t\|_2$. Squaring, $\|s\|_2^2 + 2\|s\|_2\|t\|_2 + \|t\|_2^2 = \|s\|_2^2 + 2s^Tt + \|t\|_2^2$, so $s^Tt = \|s\|_2\|t\|_2$: equality in Cauchy–Schwarz. If $t = 0$ then $p = b$, on the segment. Otherwise $s = ct$ with $c \ge 0$, i.e. $a - p = c(p - b)$, so $p = \frac{1}{1 + c}a + \frac{c}{1 + c}b$, a convex combination of $a$ and $b$.
>
> *Convexity of $X$.* Let $x, y \in X$ with $x \ne y$ (if $x = y$ there is nothing to prove), $\theta \in [0, 1]$ and $z = \theta x + (1 - \theta)y$. Then $z - x = (1 - \theta)(y - x)$ and $z - y = \theta(x - y)$. Using $F(x) = x$, $F(y) = y$ and nonexpansiveness:
>
> $\|F(z) - x\|_2 = \|F(z) - F(x)\|_2 \le \|z - x\|_2 = (1 - \theta)\|x - y\|_2$, and $\|F(z) - y\|_2 \le \theta\|x - y\|_2$.
>
> Adding, $\|x - F(z)\|_2 + \|F(z) - y\|_2 \le \|x - y\|_2$. The triangle inequality gives the reverse, so equality holds, and then both individual inequalities must be equalities. By the lemma, $F(z)$ lies on the segment from $x$ to $y$, at distance $(1 - \theta)\|x - y\|_2$ from $x$. The only such point is $x + (1 - \theta)(y - x) = z$. So $F(z) = z$, and $z \in X$.

> **Solution 9.10**
>
> (a) Let $a = x - x^\star$ and $b = F(x) - x^\star = F(x) - F(x^\star)$. Nonexpansiveness gives $\|b\|_2^2 - \|a\|_2^2 \le 0$, i.e. $(b - a)^T(b + a) \le 0$. Now $b - a = F(x) - x$ and $b + a = F(x) + x - 2x^\star = 2(z - x^\star)$. So $2(F(x) - x)^T(z - x^\star) \le 0$, which is the claim.
>
> (b) Every fixed point lies in the halfspace $H = \{w \mid (F(x) - x)^T(w - z) \ge 0\}$. The query point $x$ does not: $(F(x) - x)^T(x - z) = (F(x) - x)^T\frac12(x - F(x)) = -\frac12\|F(x) - x\|_2^2 < 0$. So one evaluation of $F$ produces a cutting plane whose boundary passes through $z$, strictly beyond $x$: a deep cut. Any localization method (center of gravity, analytic center, ellipsoid) can use it, with the fixed-point set in place of the set of minimizers.
>
> (c) $F(x) = J(2, 0) = (0, 2)$, $z = (1, 1)$, $x^\star = 0$: $(F(x) - x)^T(x^\star - z) = (-2, 2)^T(-1, -1) = 2 - 2 = 0 \ge 0$. Equality holds because a rotation preserves distances, so the nonexpansive inequality in (a) is tight.

> **Solution 9.11**
>
> Since $x^{k+1} = x^k - \theta_kr^k$,
>
> $r^{k+1} = x^{k+1} - F(x^{k+1}) = x^k - \theta_kr^k - F(x^k) + \bigl(F(x^k) - F(x^{k+1})\bigr) = (1 - \theta_k)r^k + \bigl(F(x^k) - F(x^{k+1})\bigr)$.
>
> By the triangle inequality and nonexpansiveness, $\|r^{k+1}\|_2 \le (1 - \theta_k)\|r^k\|_2 + \|x^k - x^{k+1}\|_2 = (1 - \theta_k)\|r^k\|_2 + \theta_k\|r^k\|_2 = \|r^k\|_2$. So the residuals form a non-increasing sequence, and the smallest of $\|r^0\|_2, \ldots, \|r^k\|_2$ is $\|r^k\|_2$. Theorem 9.11 therefore bounds the residual of the *last* iterate.

> **Solution 9.12**
>
> The factor is $\sqrt{1 - 2\theta(1 - \theta)(1 - \cos\varphi)}$ (Worked example 9.8). With $\varphi = 60°$, $1 - \cos\varphi = \frac12$, so the factor is $\sqrt{1 - \theta(1 - \theta)}$.
>
> (a) $\theta = 1$: $\sqrt1 = 1$, no convergence. $\theta = \frac14$: $\sqrt{1 - \frac3{16}} = \sqrt{13}/4 \approx 0.9014$. $\theta = \frac12$: $\sqrt{1 - \frac14} = \sqrt3/2 \approx 0.8660$.
>
> (b) $\theta(1 - \theta)$ is maximized at $\theta = \frac12$, where it equals $\frac14$, and $1 - \cos\varphi \ge 0$, so $\theta = \frac12$ minimizes the factor for every $\varphi$. The minimum is $\sqrt{1 - \frac12(1 - \cos\varphi)} = \sqrt{(1 + \cos\varphi)/2} = |\cos(\varphi/2)|$ by the half-angle formula. For $\varphi = 60°$: $\cos30° = \sqrt3/2$, matching (a).
>
> (c) $\varphi = 180°$ gives factor $|\cos90°| = 0$: $R_{180°} = -I$ and $x^1 = \frac12x^0 + \frac12(-x^0) = 0$, the fixed point, in one step. Undamped, the iterates flip between $x^0$ and $-x^0$ forever.

> **Solution 9.13**
>
> (a) By the projection characterization (Section 9.5), $x = \Pi_C(w)$ if and only if $x \in C$ and $(w - x)^T(y - x) \le 0$ for all $y \in C$. With $w = x - \alpha\nabla f(x)$, $w - x = -\alpha\nabla f(x)$, and since $\alpha > 0$ the condition becomes $\nabla f(x)^T(y - x) \ge 0$ for all $y \in C$. For convex differentiable $f$ this is exactly the optimality condition for minimizing $f$ over $C$: if it holds, $f(y) \ge f(x) + \nabla f(x)^T(y - x) \ge f(x)$; conversely, if $\nabla f(x)^T(y - x) < 0$ for some $y \in C$, small steps from $x$ towards $y$ stay in $C$ and decrease $f$.
>
> (b) $F$ is the composition of $x \mapsto x - \alpha\nabla f(x)$, which has Lipschitz constant $\max\{|1 - \alpha m|, |1 - \alpha L|\}$ (Theorem 9.10), and $\Pi_C$, which is nonexpansive. By Theorem 9.6(c), $F$ is a contraction whenever that maximum is below 1, i.e. for $0 < \alpha < 2/L$.
>
> (c) As in Theorem 9.10, $\alpha = 2/(m + L)$, with constant $(L - m)/(L + m) = (\kappa - 1)/(\kappa + 1)$.
>
> (d) $\alpha = 2/10 = 0.2$, constant $8/10 = 0.8$. We need $0.8^k \le 10^{-6}$, i.e. $k \ge 6\ln10/\ln1.25 = 13.8155/0.22314 \approx 61.9$: $k = 62$ iterations.

> **Solution 9.14**
>
> (a) $\det A = 4 - 4 = 0$: $A$ is singular (eigenvalues $5$ and $0$; $A = vv^T$ with $v = (2, 1)$), and elimination produces a zero second pivot, so there is no Cholesky factorization $A = LL^T$ with positive diagonal. Both equations say $2x_1 + x_2 = 1$, a line of solutions; the minimum-norm one is the multiple of $v$ on it, $x = v/5 = (\frac25, \frac15)$.
>
> (b) $A + I = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$, determinant $6$, inverse $\frac16\begin{bmatrix} 2 & -2\\ -2 & 5\end{bmatrix}$. Step 1: $r^0 = (2, 1)$, correction $\frac16(4 - 2, -4 + 5) = (\frac13, \frac16)$, $x^1 = (\frac13, \frac16)$. Step 2: $Ax^1 = (\frac43 + \frac13, \frac23 + \frac16) = (\frac53, \frac56)$, $r^1 = (\frac13, \frac16)$, correction $\frac16(\frac23 - \frac13, -\frac23 + \frac56) = (\frac1{18}, \frac1{36})$, $x^2 = (\frac7{18}, \frac7{36})$.
>
> (c) Along $v$ (eigenvalue $\mu = 5$) the error shrinks by $\rho/(\mu + \rho) = \frac16$ per step; the iterates stay on the line through $0$ and $v$, so $x^k = (1 - 6^{-k})(\frac25, \frac15)$. Check: $k = 1$ gives $\frac56\cdot\frac25 = \frac13$, $k = 2$ gives $\frac{35}{36}\cdot\frac25 = \frac7{18}$. The limit is the minimum-norm solution $(\frac25, \frac15)$.

> **Solution 9.15**
>
> (a) The augmented Lagrangian is $\frac12(w_1^2 + 2w_2^2) + y(w_1 + w_2 - 3) + \frac12(w_1 + w_2 - 3)^2$. Setting its gradient to zero: $w_1 + y + s = 0$ and $2w_2 + y + s = 0$, where $s = w_1 + w_2 - 3$. So $w_1 = -(y + s)$, $w_2 = -(y + s)/2$, and $s = -\frac32(y + s) - 3$, giving $\frac52s = -\frac32y - 3$, $s = -0.6y - 1.2$, and $y + s = 0.4y - 1.2$. Hence $x(y) = (1.2 - 0.4y,\ 0.6 - 0.2y) = (3 - y)(0.4, 0.2)$. The multiplier update is $y^+ = y + s = 0.4y - 1.2$. From $y^0 = 0$: $x^1 = (1.2, 0.6)$, $y^1 = -1.2$; $x^2 = 4.2\cdot(0.4, 0.2) = (1.68, 0.84)$, $y^2 = 0.4(-1.2) - 1.2 = -1.68$.
>
> (b) Fixed point: $y = 0.4y - 1.2$ gives $y^\star = -2$, and $x^\star = 5\cdot(0.4, 0.2) = (2, 1)$. Check the KKT conditions: $x_1^\star + y^\star = 0$, $2x_2^\star + y^\star = 0$, $x_1^\star + x_2^\star = 3$. The error obeys $y^+ + 2 = 0.4(y + 2)$: factor $0.4$.
>
> (c) The Lagrangian minimizer is $w = (-y, -y/2)$, so $g(y) = \frac12(y^2 + \frac{y^2}2) + y(-\frac32y - 3) = -\frac34y^2 - 3y$. The proximal step on $-g(y) = \frac34y^2 + 3y$ with $\lambda = 1$ solves $\frac32u + 3 + (u - y) = 0$, so $u = (y - 3)/2.5 = 0.4y - 1.2$: the same recursion.
>
> (d) With general $\lambda$, the proximal step solves $\frac32u + 3 + (u - y)/\lambda = 0$, so $u + 2 = (y + 2)/(1 + \frac32\lambda)$: the factor $1/(1 + 1.5\lambda)$ is below 1 for every $\lambda > 0$ and tends to 0 as $\lambda$ grows (at the cost of a harder $x$-step).

> **Solution 9.16**
>
> (a) By Section 9.5, $\operatorname{prox}_{\lambda f}(z) = (I + \lambda P)^{-1}(z - \lambda q)$, so $C_f(z) = Mz + c$ with $M = 2(I + \lambda P)^{-1} - I$ and a constant $c$. $M$ is symmetric with eigenvalues $\frac{2}{1 + \lambda\mu_i} - 1 = \frac{1 - \lambda\mu_i}{1 + \lambda\mu_i}$, so $C_f$ has Lipschitz constant $\ell(\lambda) = \max_i\frac{|1 - \lambda\mu_i|}{1 + \lambda\mu_i}$. Since $C_g$ is nonexpansive for every CCP $g$ (Theorem 9.8), $C_fC_g$ has Lipschitz constant at most $\ell(\lambda)$. The bound cannot be improved without assumptions on $g$: for $g = 0$, $\operatorname{prox}_{\lambda g} = I$, so $C_g = I$ and $C_fC_g = C_f$, whose constant is exactly $\ell(\lambda)$. The function $t \mapsto |1 - t|/(1 + t)$ decreases on $[0, 1]$ and increases on $[1, \infty)$, so the maximum is at the extreme eigenvalues: $\ell(\lambda) = \max\bigl\{\frac{|1 - \lambda\mu_n|}{1 + \lambda\mu_n}, \frac{|1 - \lambda\mu_1|}{1 + \lambda\mu_1}\bigr\}$.
>
> (b) The first term decreases and the second increases in $\lambda$ (as long as $\lambda\mu_n \le 1 \le \lambda\mu_1$), so the optimum balances them: with $a = \lambda\mu_n$, $b = \lambda\mu_1$, $\frac{1 - a}{1 + a} = \frac{b - 1}{b + 1}$ gives $(1 - a)(1 + b) = (b - 1)(1 + a)$, i.e. $1 + b - a - ab = b + ab - 1 - a$, i.e. $ab = 1$. So $\lambda^2\mu_1\mu_n = 1$ and $\lambda_{\mathrm{opt}} = 1/\sqrt{\mu_1\mu_n}$. Then $a = \sqrt{\mu_n/\mu_1} = 1/\sqrt\kappa$ and the constant is $\frac{1 - 1/\sqrt\kappa}{1 + 1/\sqrt\kappa} = \frac{\sqrt\kappa - 1}{\sqrt\kappa + 1}$.
>
> (c) $\mu_1 = 4$, $\mu_n = 1$, $\kappa = 4$: $\lambda_{\mathrm{opt}} = \frac12$ and the constant is $\frac{2 - 1}{2 + 1} = \frac13$; directly, $\frac{|1 - 2|}{3} = \frac13$ and $\frac{|1 - 0.5|}{1.5} = \frac13$. At $\lambda = 1$: $\max\{\frac{|1 - 4|}{5}, \frac{|1 - 1|}{2}\} = 0.6$. Compare gradient descent, whose best factor is $(\kappa - 1)/(\kappa + 1) = 0.6$: the square root of the condition number is the gain.

> **Solution 9.17**
>
> (a) $x^{k+1}$ minimizes $h(x) = (g^k)^Tx + \varphi(x) + \frac{1}{2\alpha_k}\|x - x^k\|_2^2$ over $X$. Since all three terms are finite convex functions, $\partial h(x) = g^k + \partial\varphi(x) + \frac{1}{\alpha_k}(x - x^k)$, and the optimality condition for minimizing a convex function over a closed convex set is that some $s \in \partial h(x^{k+1})$ satisfies $s^T(y - x^{k+1}) \ge 0$ for all $y \in X$. Writing $s = g^k + \varphi'(x^{k+1}) + \frac{1}{\alpha_k}(x^{k+1} - x^k)$ gives the claim.
>
> (b) Put $y = x^\star$ in (a) and rearrange:
>
> $(g^k)^T(x^{k+1} - x^\star) \le \varphi'(x^{k+1})^T(x^\star - x^{k+1}) + \frac{1}{\alpha_k}(x^{k+1} - x^k)^T(x^\star - x^{k+1})$.
>
> Bound the three pieces. The subgradient inequality for $\varphi$ gives $\varphi'(x^{k+1})^T(x^\star - x^{k+1}) \le \varphi(x^\star) - \varphi(x^{k+1})$. The identity $2(a - b)^T(c - a) = \|b - c\|_2^2 - \|a - b\|_2^2 - \|a - c\|_2^2$ (expand $\|b - c\|_2^2 = \|(b - a) + (a - c)\|_2^2$) with $a = x^{k+1}$, $b = x^k$, $c = x^\star$ gives $\frac{1}{\alpha_k}(x^{k+1} - x^k)^T(x^\star - x^{k+1}) = \frac{1}{2\alpha_k}\bigl(\|x^k - x^\star\|_2^2 - \|x^{k+1} - x^k\|_2^2 - \|x^{k+1} - x^\star\|_2^2\bigr)$. Next, the subgradient inequality for $f$ gives $f(x^k) - f(x^\star) \le (g^k)^T(x^k - x^\star) = (g^k)^T(x^k - x^{k+1}) + (g^k)^T(x^{k+1} - x^\star)$, and the hint (Young's inequality, $g^Ty \le \frac{1}{2\alpha}\|y\|_2^2 + \frac\alpha2\|g\|_2^2$, which is $0 \le \frac{1}{2\alpha}\|y - \alpha g\|_2^2$ expanded) gives $(g^k)^T(x^k - x^{k+1}) \le \frac{1}{2\alpha_k}\|x^k - x^{k+1}\|_2^2 + \frac{\alpha_k}{2}\|g^k\|_2^2$. Adding everything, the two terms $\pm\frac{1}{2\alpha_k}\|x^{k+1} - x^k\|_2^2$ cancel and the claimed inequality remains.
>
> (c) Sum (b) over $i = 1, \ldots, k$ with $\alpha_i = \alpha$. The distance terms telescope to $\frac{1}{2\alpha}(\|x^1 - x^\star\|_2^2 - \|x^{k+1} - x^\star\|_2^2) \le \frac{1}{2\alpha}\|x^1 - x^\star\|_2^2$. The $\varphi$ terms are $\sum_{i=1}^k(\varphi(x^\star) - \varphi(x^{i+1})) = \sum_{i=1}^k(\varphi(x^\star) - \varphi(x^i)) + \varphi(x^1) - \varphi(x^{k+1})$, shifting the index. Moving the first sum to the left:
>
> $\sum_{i=1}^k\bigl(f(x^i) + \varphi(x^i) - f(x^\star) - \varphi(x^\star)\bigr) \le \frac{1}{2\alpha}\|x^1 - x^\star\|_2^2 + \frac\alpha2\sum_{i=1}^k\|g^i\|_2^2 + \varphi(x^1) - \varphi(x^{k+1})$.
>
> (d) If $x^1$ minimizes $\varphi$ over $X$, then $\varphi(x^1) - \varphi(x^{k+1}) \le 0$. With $\|g^i\|_2 \le G$, $R = \|x^1 - x^\star\|_2$, and Jensen's inequality for the convex $f + \varphi$, $f(\bar x^k) + \varphi(\bar x^k) \le \frac1k\sum_{i=1}^k(f(x^i) + \varphi(x^i))$, so
>
> $f(\bar x^k) + \varphi(\bar x^k) - f(x^\star) - \varphi(x^\star) \le \frac{R^2}{2\alpha k} + \frac{\alpha G^2}{2}$.
>
> The two terms balance at $\alpha = R/(G\sqrt k)$, where each equals $RG/(2\sqrt k)$, for a total of $RG/\sqrt k$. Numerically, with $R = 2$, $G = 5$, $k = 100$: $\alpha = 0.04$ and the bound is $1$.

## 9.14 Summary

Almost every optimality condition in convex optimization says that a set-valued operator has a zero. Relations, subsets of $\mathbf{R}^n \times \mathbf{R}^n$, give such operators a precise meaning and an algebra: inverse, sum, scaling, composition. The property that makes their zeros tractable is monotonicity, $(u - v)^T(x - y) \ge 0$: subdifferentials of convex functions are monotone, and maximal monotone when the function is closed, convex and proper; sums, non-negative multiples, inverses and congruences of monotone operators are monotone; an affine operator is monotone exactly when its symmetric part is positive semidefinite; and the zero set of a maximal monotone operator is convex. The inverse of a subdifferential is the subdifferential of the conjugate, and the KKT operator of a constrained problem and the multiplier-to-residual map are both monotone.

The resolvent $(I + \lambda F)^{-1}$ converts "find a zero of $F$" into "find a fixed point of a firmly nonexpansive map". For subdifferentials it is the proximal mapping, for normal cones the projection, and for the multiplier-to-residual map it is one augmented Lagrangian minimization followed by a multiplier step. Contractions converge under plain iteration (Banach); merely nonexpansive maps need damping, after which the residual goes to zero at rate $O(1/\sqrt k)$. A resolvent is already a damped Cayley operator, so iterating it always works. Three choices of operator give three methods: the proximal point method ($\partial f$), the proximal gradient method (a forward step on $\nabla f$, then a resolvent of $\partial g$), and the method of multipliers (the multiplier-to-residual map, equivalently the proximal point method on the dual).

- Relation: $F \subseteq \mathbf{R}^n \times \mathbf{R}^n$, $F(x) = \{y \mid (x, y) \in F\}$; generalized equation $0 \in F(x)$.
- Monotone: $(u - v)^T(x - y) \ge 0$; maximal: cannot be enlarged; on $\mathbf{R}$, a connected non-decreasing curve with no endpoints.
- $\partial f$ is monotone; maximal if $f$ is CCP; $(\partial f)^{-1} = \partial f^\ast$.
- Resolvent $(I + \lambda F)^{-1}$; zeros of $F$ are its fixed points; $(I + \lambda\partial f)^{-1} = \operatorname{prox}_{\lambda f}$, $(I + \lambda N_C)^{-1} = \Pi_C$.
- For monotone $F$ and $\lambda \ge 0$ the resolvent is firmly nonexpansive; for maximal $F$ its domain is $\mathbf{R}^n$ (Minty); $C = 2R - I$ is nonexpansive.
- Banach: contractions converge geometrically; gradient descent is a contraction for $0 < \alpha < 2/L$, best factor $(\kappa - 1)/(\kappa + 1)$.
- Damped iteration $x^{k+1} = (1 - \theta_k)x^k + \theta_kF(x^k)$: $\min_{j \le k}\|F(x^j) - x^j\|_2^2 \le \|x^0 - x^\star\|_2^2/\sum_j\theta_j(1 - \theta_j)$.
- Proximal point $x^{k+1} = \operatorname{prox}_{\lambda f}(x^k)$, stable for every $\lambda > 0$; iterative refinement is its quadratic case.
- Proximal gradient $x^{k+1} = \operatorname{prox}_{\lambda g}(x^k - \lambda\nabla f(x^k))$; fixed points are exactly the minimizers of $f + g$.
- Method of multipliers: minimize the augmented Lagrangian, then $y^{k+1} = y^k + \lambda(Ax^{k+1} - b)$; it is the proximal point method on the dual.

## Sources

- Stanford EE364B, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/). The lecture list includes "Monotone operators", "Monotone operator splitting methods" and "Proximal algorithms (paper and code)".
- M. Pilanci, *Monotone Operators*, EE364b lecture slides (updated May 8, 2022), pages 1–33: relations, domain and graph, examples, the subdifferential of $|x|$ and its inverse (pages 1–6); generalized equations, monotone and maximal monotone operators, the characterization on $\mathbf{R}$, basic properties (pages 7–11); the subdifferential is monotone and maximal for CCP functions, $(\partial f)^{-1} = \partial f^\ast$ with its proof (pages 12–13); resolvents, the proximal mapping, indicator functions and projection (pages 14–17); the KKT operator and its monotonicity (pages 18–19); the resolvent of the multiplier-to-residual map and the augmented Lagrangian (pages 20–21); nonexpansive and contractive operators and their properties, nonexpansiveness of the resolvent (pages 22–24); Banach's theorem, gradient descent as a contraction, damped iteration and its convergence statement (pages 25–28); the proximal point method, the proximal gradient method and the method of multipliers (pages 29–32). The Cayley operator is taken from page 35, where the slides introduce it for operator splitting (treated in Chapter 10).
- *EE364b Exercises* (S. Boyd, J. Duchi, M. Pilanci), Section 7, "Monotone operators and operator splitting": Exercise 7.1 (adapted as Exercise 10), 7.2 (Exercise 5), 7.3 (Exercise 9), 7.4 (Kelley's method with proximal regularization, Section 9.12 and Worked example 9.13), 7.5 (Exercise 13), 7.6 (Section 9.9 and Exercise 14), 7.7(a)–(b) (Exercise 16; part (c), the nonnegative least-squares experiment, is not reproduced), 7.8 (alternating projections for LPs, described in Section 9.10 only), 7.9 (Exercise 17).
- The proofs of Theorems 9.3, 9.6, 9.7(a), 9.8, 9.9, 9.10 and 9.11, the monotonicity argument for the multiplier-to-residual map, the convergence factors in Worked examples 9.8–9.12, and all worked examples, numbers and figures are the author's. The rate in Theorem 9.11 makes the slides' convergence statement quantitative.
- E. K. Ryu and W. Yin, *Large-Scale Convex Optimization via Monotone Operators*, Cambridge University Press, 2022 (cited by the slides; supplementary): source for the results quoted without proof (Rockafellar's maximality theorem, Minty's theorem, maximality of sums with linear operators, the Krasnosel'skii–Mann theorem, the Baillon–Haddad theorem).
- S. Boyd and N. Parikh, EE364b lecture notes, and N. Parikh and S. Boyd, "Proximal Algorithms", *Foundations and Trends in Optimization* 1(3), 2014 (listed by the course; supplementary, not used directly).
- S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Section 3.3 (conjugate functions and the Fenchel–Moreau theorem; supplementary).
