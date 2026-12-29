## 1.1 Minimizing functions with corners

Gradient descent is the first optimization algorithm almost everyone learns: stand at a point, compute the gradient, take a step downhill, repeat. It works beautifully when the function is smooth. But many of the most useful convex functions in engineering, statistics and machine learning are *not* smooth. They have corners, creases and ridges, and very often the minimizer sits exactly on one of them.

Here are three examples you will meet again and again.

- The worst-case error $f(x) = \max_{i=1,\dots,m} (a_i^T x + b_i)$, the largest of $m$ affine functions. Minimizing it is "minimax" design: make the worst of several quantities as small as possible.
- The lasso objective $\tfrac12\|Ax - b\|_2^2 + \lambda\|x\|_1$, where $\|x\|_1 = |x_1| + \cdots + |x_n|$. The absolute values have a corner at zero, and that corner is precisely what pushes many entries of the solution to be exactly zero.
- The distance to the farthest of several convex sets, $\max_j \operatorname{dist}(x, C_j)$, whose minimizers are the points in all the sets at once.

At a corner there is no gradient. Worse, the gradient can jump: on one side of a crease it points one way, on the other side it points another way, and an algorithm that only uses gradients can zig-zag across the crease forever, or stop at a point that is not optimal at all (Section 1.5 shows a concrete function where that happens).

EE364b, the second Stanford course on convex optimization, opens with the remedy. Replace the gradient by a **subgradient**, a vector that still gives a global linear under-estimate of the function, even at a corner. Then run the simplest algorithm imaginable, the **subgradient method**: step in the direction of a negative subgradient. The lecture slides introduce it as a "simple algorithm to minimize nondifferentiable convex function" (EE364b, Subgradient Methods slides).

This chapter builds the whole story. Sections 1.2 to 1.4 develop subgradients: what they are, how to compute them, and how they certify optimality. Section 1.5 shows why the obvious alternative (minimizing one coordinate at a time) can fail. Sections 1.6 to 1.9 present the subgradient method, its step-size rules, the complete convergence proof, stopping criteria and Polyak's step size. Section 1.10 shows that the classical *alternating projections* algorithm is a subgradient method in disguise, and Section 1.11 collects applications. Section 1.12 ends with a remarkable fact: the slow convergence of the subgradient method is not a weakness of the method but a law of nature for this class of problems. No method that only sees function values and subgradients can do better in the worst case.

Throughout, $f : \mathbf{R}^n \to \mathbf{R}$ is convex unless stated otherwise, $\|\cdot\|$ without a subscript means the Euclidean norm $\|\cdot\|_2$, and $x^T y = \sum_i x_i y_i$ is the inner product.

## 1.2 Subgradients and the subdifferential

### The subgradient inequality

Recall the most important fact about a differentiable convex function: its tangent plane lies below its graph everywhere. In symbols, for all $y$,

$$
f(y) \ge f(x) + \nabla f(x)^T (y - x).
$$

This inequality is what makes convex optimization work. It says the local information at $x$ (the value and the gradient) gives a *global* lower bound on $f$. In particular, if $\nabla f(x) = 0$ then $f(y) \ge f(x)$ for every $y$, so $x$ is a global minimizer.

A subgradient keeps this inequality and drops the requirement that the vector be a derivative.

> **Definition 1.1 (subgradient, subdifferential)**
>
> A vector $g \in \mathbf{R}^n$ is a **subgradient** of $f$ at $x$ if $f(y) \ge f(x) + g^T(y - x)$ for all $y$. The set of all subgradients of $f$ at $x$ is the **subdifferential** $\partial f(x)$. If $\partial f(x)$ is nonempty, $f$ is **subdifferentiable** at $x$.

This is exactly the definition used in the EE364b exercises, which write $\partial f(x) = \{ g \mid f(y) \ge f(x) + g^T(y - x) \ \forall y\}$ (EE364b Exercises, Problem 2.1). The symbol $\partial$ is read "partial" or "sub-d"; $\partial f(x)$ is a *set* of vectors, not a single vector.

Geometrically, $g$ is a subgradient at $x$ exactly when the affine function $y \mapsto f(x) + g^T(y - x)$ touches the graph of $f$ at $x$ and never rises above it. In two dimensions (one variable plus the function value) that affine function is a line through the point $(x, f(x))$ with slope $g$ that stays under the graph. At a smooth point there is only one such line, the tangent. At a corner there is a whole fan of them.

An analogy helps. Think of the graph of $f$ as a valley floor made of planks, and imagine sliding a long straight ruler underneath it until it touches at the point above $x$. If the floor is smooth there, the ruler can only touch at one angle. If $x$ sits at a joint between two planks, the ruler can rock between the slopes of the two planks while still touching the joint, and every angle it can take is a subgradient. The analogy breaks down in one respect: a physical ruler only needs to stay under the floor *near* the contact point, while a subgradient line must stay under the graph *everywhere*. For convex functions the local and global versions agree, which is one reason convexity is so central; for nonconvex functions they do not, and Exercise 5 shows what goes wrong.

### Reading subgradients off a graph

> **Worked example 1.1: subgradients of a piecewise-linear function**
>
> Let $f(x) = \max\{-x,\ x/2,\ 2x - 3\}$ on $\mathbf{R}$. The three lines cross at $x = 0$ (where $-x = x/2 = 0$) and at $x = 2$ (where $x/2 = 2x - 3 = 1$). So $f(x) = -x$ for $x \le 0$, $f(x) = x/2$ for $0 \le x \le 2$, and $f(x) = 2x - 3$ for $x \ge 2$.
>
> At $x = 1$ only the middle piece is active (the values of the three pieces are $-1$, $0.5$, $-1$), $f$ is differentiable, and $\partial f(1) = \{1/2\}$.
>
> At $x = 0$ the left piece has slope $-1$ and the middle piece has slope $1/2$. Every slope $g \in [-1, 1/2]$ gives a line $y \mapsto g y$ through $(0, 0)$ that stays below the graph: for $y \le 0$ we need $-y \ge g y$, i.e. $g \ge -1$; for $0 \le y \le 2$ we need $y/2 \ge g y$, i.e. $g \le 1/2$; and for $y \ge 2$ we have $2y - 3 \ge y/2 \ge g y$ whenever $g \le 1/2$. So $\partial f(0) = [-1, 1/2]$.
>
> At $x = 2$ the same reasoning gives $\partial f(2) = [1/2, 2]$.
>
> A slope just outside the interval fails. For $g = 0.6$ at $x = 0$, the test point $y = 1$ gives $f(1) = 0.5 < 0 + 0.6 \cdot 1 = 0.6$, so the line rises above the graph.

The figure below draws this function. Look at the two corners: the shaded fan at each corner contains every supporting line, and the slopes of the fan's edges are the endpoints of the subdifferential interval. At the smooth point $x = 1$ the fan collapses to the single tangent line.

<!-- visual:f1-1 -->

Notice one more thing: $0 \in \partial f(0) = [-1, 1/2]$, and indeed $x = 0$ is the minimizer of $f$, with $f^\star = 0$. Section 1.4 shows that this is no coincidence.

### Basic properties

The definition has immediate consequences. We list them with short proofs, because each will be used later.

**The subdifferential is closed and convex.** For each fixed $y$, the set of $g$ with $f(y) \ge f(x) + g^T(y - x)$ is a closed half-space in $g$ (the inequality is linear in $g$). The subdifferential is the intersection of these half-spaces over all $y$, and an intersection of closed convex sets is closed and convex.

**If $f$ is convex and differentiable at $x$, then $\partial f(x) = \{\nabla f(x)\}$.** The gradient is a subgradient by the first-order condition for convexity. Conversely, suppose $g \in \partial f(x)$. For any direction $d$ and small $t > 0$, the subgradient inequality with $y = x + t d$ gives $f(x + td) - f(x) \ge t\, g^T d$. Divide by $t$ and let $t \to 0^+$: the left side tends to $\nabla f(x)^T d$, so $\nabla f(x)^T d \ge g^T d$ for every $d$. Using $d = g - \nabla f(x)$ gives $-\|g - \nabla f(x)\|^2 \ge 0$, so $g = \nabla f(x)$.

**Existence and boundedness.** If $f$ is convex and finite on a neighbourhood of $x$ (for example, $f : \mathbf{R}^n \to \mathbf{R}$ convex and $x$ arbitrary), then $\partial f(x)$ is nonempty and bounded. This is a consequence of the supporting hyperplane theorem applied to the epigraph $\{(y, t) \mid t \ge f(y)\}$, which is a convex set with the point $(x, f(x))$ on its boundary; a supporting hyperplane that is not vertical gives a subgradient. We quote this standard fact from convex analysis without proof; the course assumes it.

**Positive homogeneity of the definition.** If $g \in \partial f(x)$ and $c \ge 0$, then $c g \in \partial(cf)(x)$: multiply the subgradient inequality by $c$.

### When subgradients fail to exist

The existence statement needs $x$ to be an *interior* point of the domain. (For a function defined only on a subset of $\mathbf{R}^n$ we use the convention $f = +\infty$ outside the domain, so the subgradient inequality only has to be tested at $y$ in the domain.) At a boundary point a convex function may have no subgradient at all. Problem 1.2 of the EE364b exercises gives two examples on the half-line $[0, \infty)$:

- $f(0) = 1$ and $f(x) = 0$ for $x > 0$. This is convex (check the chord inequality; Exercise 1 does it), but a subgradient $g$ at $0$ would need $0 = f(y) \ge 1 + g y$ for all small $y > 0$, impossible since the right side tends to $1$.
- $f(x) = -\sqrt{x}$. A subgradient at $0$ would need $-\sqrt{y} \ge g y$ for all $y > 0$, i.e. $g \le -1/\sqrt{y}$, and the right side tends to $-\infty$ as $y \to 0^+$. The graph has a vertical tangent at $0$, and no non-vertical line can support it.

Both failures happen at the boundary of the domain. They are the reason most theorems in this chapter assume $f : \mathbf{R}^n \to \mathbf{R}$, finite everywhere.

### One subgradient versus a derivative

If a convex function has exactly one subgradient at a point, must it be differentiable there? Problem 1.10 asks exactly this. The answer depends on the hypotheses.

> **Theorem 1.1 (unique subgradient means differentiable)**
>
> Let $f$ be convex and finite on a neighbourhood of $x$. Then $f$ is differentiable at $x$ if and only if $\partial f(x)$ contains exactly one vector, and in that case the vector is $\nabla f(x)$.

We proved "differentiable implies $\partial f(x) = \{\nabla f(x)\}$" above. For the converse in one variable the proof is short. A convex function of one variable has a left derivative $f'_-(x)$ and a right derivative $f'_+(x)$ at every interior point (difference quotients of a convex function are monotone), with $f'_-(x) \le f'_+(x)$, and its subdifferential is exactly the interval $[f'_-(x), f'_+(x)]$. If that interval is a single point, the left and right derivatives agree, so $f$ is differentiable. The proof in $n$ variables uses the formula $f'(x; d) = \max_{g \in \partial f(x)} g^T d$ for the directional derivative, another standard result of convex analysis that we quote: if $\partial f(x) = \{g\}$ then $f'(x; d) = g^T d$ is linear in $d$, and for convex functions linear directional derivatives imply differentiability.

Without convexity the theorem is false, and Exercise 5 gives a function with a unique subgradient at a point where it is not differentiable (its right derivative there is infinite). Without the neighbourhood condition the "only if" half fails: at a boundary point of the domain the subdifferential, if nonempty, is unbounded (for instance $f(x) = x^2$ on $[0, \infty)$, extended by $+\infty$, has $\partial f(0) = (-\infty, 0]$), so it is not a single vector even though $f$ has a perfectly good one-sided derivative $0$ there. The argument that "differentiable implies unique subgradient" breaks because the test points $y = x + td$ must stay in the domain, so only inward directions $d$ are available.

### Quasigradients

Problem 1.3 asks for "a subgradient or quasigradient". For a *quasiconvex* function (one whose sublevel sets $\{x \mid f(x) \le t\}$ are convex) the right generalization is a **quasigradient**: a nonzero vector $g$ with the property that $g^T(y - x) \ge 0$ implies $f(y) \ge f(x)$. In words, the half-space on the far side of the hyperplane through $x$ with normal $g$ contains no point better than $x$. This is weaker than a subgradient (every nonzero subgradient of a convex function is a quasigradient, because $g^T(y - x) \ge 0$ and the subgradient inequality give $f(y) \ge f(x)$), and it is exactly what cutting-plane and localization methods need. The subgradient method of this chapter uses true subgradients.

## 1.3 Calculating subgradients

### Weak and strong calculus

To run the subgradient method we need, at each iterate, *one* subgradient. Computing the whole subdifferential is often much harder and rarely necessary. It is useful to keep the two tasks apart: **strong subgradient calculus** gives formulas for the whole set $\partial f(x)$; **weak subgradient calculus** gives a recipe for producing a single element. Most of what an algorithm designer needs is weak calculus. (The names are a common convention in the convex optimization literature; the EE364b exercises simply ask you to "explain how to calculate a subgradient", which is the weak task.)

### The rules

Each rule below follows directly from the definition; we prove the ones that are not one-liners.

1. **Nonnegative scaling.** If $c \ge 0$ then $\partial(cf)(x) = c\,\partial f(x)$ (for $c > 0$; for $c = 0$ the subdifferential of the zero function is $\{0\}$).
2. **Sum.** If $g_1 \in \partial f_1(x)$ and $g_2 \in \partial f_2(x)$ then $g_1 + g_2 \in \partial(f_1 + f_2)(x)$. Add the two subgradient inequalities. (For finite convex functions the reverse inclusion also holds: $\partial(f_1 + f_2)(x) = \partial f_1(x) + \partial f_2(x)$, a standard result we quote.)
3. **Affine change of variables.** If $h(x) = f(Ax + b)$ and $g \in \partial f(Ax + b)$, then $A^T g \in \partial h(x)$. Indeed $h(y) = f(Ay + b) \ge f(Ax + b) + g^T(Ay - Ax) = h(x) + (A^T g)^T (y - x)$.
4. **Pointwise maximum.** If $f(x) = \max_{i} f_i(x)$, pick any index $j$ that is *active* at $x$, meaning $f_j(x) = f(x)$, and any $g \in \partial f_j(x)$. Then $g \in \partial f(x)$.
5. **Pointwise supremum.** If $f(x) = \sup_{\alpha \in \mathcal{A}} f_\alpha(x)$ and the supremum is attained at $\alpha^\star$, then any subgradient of $f_{\alpha^\star}$ at $x$ is a subgradient of $f$ at $x$.

**Proof of rules 4 and 5.** Let $f_j(x) = f(x)$ and $g \in \partial f_j(x)$. For any $y$, $f(y) \ge f_j(y) \ge f_j(x) + g^T(y - x) = f(x) + g^T(y - x)$. The first inequality holds because the maximum is at least each term, the second is the subgradient inequality for $f_j$, and the equality uses that $j$ is active. The supremum version is identical with $\alpha^\star$ in place of $j$. ∎

The maximum rule has a strong version as well: if the $f_i$ are finitely many convex functions, each differentiable, then $\partial f(x)$ is the convex hull of the gradients of the active functions,

$$
\partial f(x) = \operatorname{conv}\{\nabla f_i(x) \mid f_i(x) = f(x)\}.
$$

The inclusion "$\supseteq$" follows from rule 4 and convexity of $\partial f(x)$; the reverse inclusion is a standard theorem (Danskin's theorem in its simplest form) that we quote.

6. **Minimization over some variables.** If $f(x) = \inf_y F(x, y)$ with $F$ jointly convex and the infimum attained at $y^\star$, and $(g, 0) \in \partial F(x, y^\star)$, then $g \in \partial f(x)$. Proof: for any $x'$ and any $y'$, $F(x', y') \ge F(x, y^\star) + g^T(x' - x) + 0^T(y' - y^\star) = f(x) + g^T(x' - x)$; take the infimum over $y'$ on the left.
7. **Composition with a nondecreasing convex function.** If $f(x) = h(f_1(x))$ with $h : \mathbf{R} \to \mathbf{R}$ convex and nondecreasing, $f_1$ convex, $c \in \partial h(f_1(x))$ and $g_1 \in \partial f_1(x)$, then $c\,g_1 \in \partial f(x)$. Proof: $c \ge 0$ because $h$ is nondecreasing, so $f(y) = h(f_1(y)) \ge h(f_1(x)) + c(f_1(y) - f_1(x)) \ge f(x) + c\,g_1^T(y - x)$, where the last step multiplies the subgradient inequality for $f_1$ by $c \ge 0$.

### Norms

For any norm $\|\cdot\|$ with dual norm $\|z\|_\ast = \sup\{z^T x \mid \|x\| \le 1\}$, a vector $g$ is a subgradient of $\|\cdot\|$ at $x$ if and only if $\|g\|_\ast \le 1$ and $g^T x = \|x\|$. The "if" half is rule 5: $\|x\| = \sup_{\|z\|_\ast \le 1} z^T x$, and the supremum is attained at those $z$ with $z^T x = \|x\|$. For the "only if" half, suppose $\|y\| \ge \|x\| + g^T(y - x)$ for all $y$. Taking $y = 0$ gives $g^T x \ge \|x\|$, and taking $y = 2x$ gives $g^T x \le \|x\|$, so $g^T x = \|x\|$. The inequality then reads $\|y\| \ge g^T y$ for all $y$, which says $\|g\|_\ast \le 1$.

Two cases matter constantly.

- The $\ell_1$ norm. Its dual is the $\ell_\infty$ norm, so $g \in \partial\|x\|_1$ means $|g_i| \le 1$ for all $i$ and $\sum_i g_i x_i = \sum_i |x_i|$, which forces $g_i = \operatorname{sign}(x_i)$ when $x_i \ne 0$ and leaves $g_i \in [-1, 1]$ free when $x_i = 0$. At $x = (2, 0, -1)$, $\partial\|x\|_1 = \{(1, s, -1) \mid -1 \le s \le 1\}$, a line segment.
- The Euclidean norm. Its dual is itself, so for $x \ne 0$ the only subgradient is $x/\|x\|$, while at $x = 0$ the subdifferential is the whole unit ball $\{g \mid \|g\| \le 1\}$.

### A gallery of subgradient computations

Problem 1.1 of the EE364b exercises lists seven functions and asks how to compute a subgradient of each. Every answer is an instance of the rules above. We work through them, with numbers for the less obvious ones.

> **Worked example 1.2: weak subgradient calculus in action**
>
> (a) $f(x) = \max_i(a_i^T x + b_i)$. Find an index $j$ with $a_j^T x + b_j = f(x)$; then $g = a_j$ (rule 4).
>
> (b) $f(x) = \max_i |a_i^T x + b_i|$. Find $j$ maximizing $|a_j^T x + b_j|$. If $a_j^T x + b_j > 0$ take $g = a_j$; if it is negative take $g = -a_j$; if it is zero (then $f(x) = 0$) take $g = 0$ (rules 3, 4 and the subgradient of $|u|$). For instance with $a_1 = (1, 2)$, $b_1 = -1$, $a_2 = (3, -1)$, $b_2 = -4$ at $x = (1, 1)$: the inner values are $2$ and $-2$, both of absolute value $2$, so both $g = a_1 = (1, 2)$ and $g = -a_2 = (-3, 1)$ are subgradients, and so is every convex combination.
>
> (c) $f(x) = \max_i\big(-\log(a_i^T x + b_i)\big)$ on the domain where all $a_i^T x + b_i > 0$. Since $-\log$ is decreasing, the active index is the one with the *smallest* $a_j^T x + b_j$, and the gradient of $-\log(a_j^T x + b_j)$ gives $g = -a_j/(a_j^T x + b_j)$.
>
> (d) $f(x) = \sup_{0 \le t \le 1} p(t)$ with $p(t) = x_1 + x_2 t + \cdots + x_n t^{n-1}$. For fixed $t$, $p(t) = x^T v(t)$ with $v(t) = (1, t, \dots, t^{n-1})$ is linear in $x$. Find $t^\star \in [0, 1]$ maximizing the polynomial (a one-dimensional problem: compare the endpoints with the real roots of $p'$ in $[0, 1]$), then $g = v(t^\star)$ (rule 5). With $n = 3$ and $x = (0, 2, -2)$: $p(t) = 2t - 2t^2$, maximized at $t^\star = 1/2$ with $f(x) = 1/2$, so $g = (1, 1/2, 1/4)$. Check: $g^T x = 0 + 1 - 1/2 = 1/2 = f(x)$.
>
> (e) $f(x) = x_{[1]} + \cdots + x_{[k]}$, the sum of the $k$ largest entries. This is the maximum of $\sum_{i \in S} x_i$ over all index sets $S$ of size $k$, a maximum of linear functions. So $g$ is the indicator vector of the positions of $k$ largest entries ($g_i = 1$ there, $0$ elsewhere). Sorting costs $O(n \log n)$; there is no need to look at all $\binom{n}{k}$ subsets.
>
> (f) $f(x) = \operatorname{dist}(x, P)^2$ for the polyhedron $P = \{y \mid Ay \preceq b\}$. This function is differentiable with $\nabla f(x) = 2(x - \Pi_P(x))$, where $\Pi_P(x)$ is the Euclidean projection of $x$ onto $P$; computing it means solving a small quadratic program.
>
> (g) $f(x) = \sup\{x^T y \mid Ay \preceq b\}$, the optimal value of a linear program as a function of its cost vector. It is a supremum of linear functions of $x$, so any optimal $y^\star$ of the LP is a subgradient (rule 5).

Two more examples appear in Problem 1.3: $f(x) = x_{[1]} + x_{[2]}$ (the case $k = 2$ of (e)) and $f(x) = \|x\|_\infty = \max_k |x_k|$, for which $g = \operatorname{sign}(x_j)\, e_j$ with $j$ an index of largest magnitude, $e_j$ the $j$th unit vector.

> **Worked example 1.3: a full subdifferential**
>
> Take the two-variable function $f(x) = \max\{a_1^T x + b_1,\ a_2^T x + b_2,\ a_3^T x + b_3\}$ with $a_1 = (1, 2)$, $a_2 = (-2, 1)$, $a_3 = (1, -3)$ and $b = (-1, 2.5, 1.5)$. We will use this function repeatedly in the chapter.
>
> At $x^\star = (1, 0.5)$ the three pieces have values $1 + 1 - 1 = 1$, $-2 + 0.5 + 2.5 = 1$ and $1 - 1.5 + 1.5 = 1$. All three are active, so by the strong maximum rule $\partial f(x^\star) = \operatorname{conv}\{a_1, a_2, a_3\}$, the triangle with these three corners. It contains the origin: $\tfrac13 a_1 + \tfrac13 a_2 + \tfrac13 a_3 = \tfrac13(1 - 2 + 1,\ 2 + 1 - 3) = (0, 0)$. We will see in a moment that this proves $x^\star$ is the minimizer, with $f^\star = 1$.
>
> At $x = (-1.5, 3)$ the values are $-1.5 + 6 - 1 = 3.5$, $3 + 3 + 2.5 = 8.5$ and $-1.5 - 9 + 1.5 = -9$. Only piece 2 is active, so $\partial f(x) = \{(-2, 1)\}$.

## 1.4 Optimality conditions

### Zero in the subdifferential

> **Theorem 1.2 (optimality condition)**
>
> A point $x^\star$ minimizes $f$ (over all of $\mathbf{R}^n$) if and only if $0 \in \partial f(x^\star)$.

**Proof.** By definition, $0 \in \partial f(x^\star)$ means $f(y) \ge f(x^\star) + 0^T(y - x^\star) = f(x^\star)$ for all $y$, which is exactly the statement that $x^\star$ is a global minimizer. ∎

The proof is one line, and it does not even use convexity. What convexity provides is *existence*: for a finite convex function, a subgradient exists at every point, and the global condition can be checked with local information (for instance, the active pieces at a point). For a smooth convex function the condition reduces to the familiar $\nabla f(x^\star) = 0$.

In Worked example 1.3, $0 \in \operatorname{conv}\{a_1, a_2, a_3\} = \partial f(x^\star)$, so $x^\star = (1, 0.5)$ is optimal and $f^\star = 1$. In Worked example 1.1, $0 \in [-1, 1/2] = \partial f(0)$, so $0$ minimizes that function.

### Quantiles

Problem 1.4 turns the optimality condition into a small statistical discovery.

> **Worked example 1.4: the quantile as a minimizer**
>
> Fix data $x_1 < x_2 < \cdots < x_n$ and a number $\alpha \in (0, 1)$, and define
>
> $f(\mu) = \sum_{i=1}^n \big(\alpha (x_i - \mu)_+ + (1 - \alpha)(x_i - \mu)_-\big)$, where $u_+ = \max\{u, 0\}$ and $u_- = \max\{-u, 0\}$.
>
> Each term is a piecewise-linear function of $\mu$ with slope $-\alpha$ when $\mu < x_i$ (the data point is above $\mu$), slope $1 - \alpha$ when $\mu > x_i$, and subdifferential $[-\alpha, 1 - \alpha]$ at $\mu = x_i$. By the sum rule, if $p$ data points lie strictly below $\mu$ and $q$ strictly above, then
>
> $\partial f(\mu) = (1 - \alpha)p - \alpha q + \big(\text{one copy of } [-\alpha, 1 - \alpha] \text{ for each } x_i = \mu\big)$.
>
> Take $x = (1, 3, 4, 8, 10)$ and $\alpha = 0.3$. Between $x_1$ and $x_2$ ($p = 1$, $q = 4$) the slope is $0.7 - 1.2 = -0.5$, so $f$ is decreasing. Between $x_2$ and $x_3$ ($p = 2$, $q = 3$) the slope is $1.4 - 0.9 = 0.5$, so $f$ is increasing. At $\mu = x_2 = 3$ ($p = 1$, $q = 3$) the subdifferential is $0.7 - 0.9 + [-0.3, 0.7] = [-0.5, 0.5]$, which contains $0$. So $\mu^\star = 3$.
>
> Interpretation: at an optimal $\mu$, the fraction of data below $\mu$ is at most $\alpha$ and the fraction above is at most $1 - \alpha$; $\mu^\star$ is an **$\alpha$-quantile** of the data. Here one point out of five ($20\%$) lies below $3$ and three out of five ($60\%$) lie above. For $\alpha = 1/2$ the function is $\tfrac12\|x - \mu\mathbf{1}\|_1$ and the minimizer is a median.

### Constrained problems: KKT conditions with subgradients

Problem 1.5 considers

$$
\begin{aligned}
\text{minimize} \quad & f_0(x)\\
\text{subject to} \quad & f_i(x) \le 0, \quad i = 1, \dots, m,
\end{aligned}
$$

and asks for a sufficient condition for optimality phrased with subgradients. Strikingly, it does *not* assume the $f_i$ are convex.

> **Theorem 1.3 (subgradient KKT conditions are sufficient)**
>
> Suppose $\tilde x$ and $\tilde\lambda \succeq 0$ satisfy primal feasibility $f_i(\tilde x) \le 0$, dual feasibility $0 \in \partial f_0(\tilde x) + \sum_{i=1}^m \tilde\lambda_i\, \partial f_i(\tilde x)$, and complementarity $\tilde\lambda_i f_i(\tilde x) = 0$ for all $i$. Then $\tilde x$ is optimal.

Here $\tilde\lambda \succeq 0$ means every entry is nonnegative, and the sum of sets means all vectors $g_0 + \sum_i \tilde\lambda_i g_i$ with $g_i \in \partial f_i(\tilde x)$.

**Proof.** Dual feasibility gives subgradients $g_i \in \partial f_i(\tilde x)$ with $g_0 + \sum_i \tilde\lambda_i g_i = 0$. Let $x$ be any feasible point. By the subgradient inequalities (which hold by definition, convex or not),

$$
f_0(x) \ge f_0(\tilde x) + g_0^T(x - \tilde x), \qquad f_i(x) \ge f_i(\tilde x) + g_i^T(x - \tilde x).
$$

Multiply the $i$th inequality by $\tilde\lambda_i \ge 0$ and add everything:

$$
f_0(x) + \sum_i \tilde\lambda_i f_i(x) \ge f_0(\tilde x) + \sum_i \tilde\lambda_i f_i(\tilde x) + \Big(g_0 + \sum_i \tilde\lambda_i g_i\Big)^T (x - \tilde x) = f_0(\tilde x),
$$

using complementarity and $g_0 + \sum_i \tilde\lambda_i g_i = 0$. Since $x$ is feasible and $\tilde\lambda \succeq 0$, the sum $\sum_i \tilde\lambda_i f_i(x)$ is $\le 0$, so $f_0(x) \ge f_0(x) + \sum_i \tilde\lambda_i f_i(x) \ge f_0(\tilde x)$. ∎

Where did convexity go? It is hidden in the hypothesis: for nonconvex functions, subgradients in the global sense of Definition 1.1 rarely exist, so the conditions are rarely satisfiable. When they are, they certify global optimality.

### $\ell_1$-regularized minimization

Problem 1.6 studies $\varphi(x) = f(x) + \lambda\|x\|_1$ with $f$ convex and differentiable and $\lambda \ge 0$. The penalty $\lambda\|x\|_1$ is the standard convex heuristic for making $x$ sparse (many entries exactly zero).

By the sum rule and the formula for $\partial\|x\|_1$, $0 \in \partial\varphi(x)$ means that for every $i$,

$$
\begin{aligned}
\frac{\partial f}{\partial x_i}(x) + \lambda\,\operatorname{sign}(x_i) &= 0 \quad \text{if } x_i \ne 0,\\
\Big|\frac{\partial f}{\partial x_i}(x)\Big| &\le \lambda \quad \text{if } x_i = 0.
\end{aligned}
$$

The second line explains sparsity. A coordinate can sit at zero as long as the "pull" of $f$ on it, $|\partial f/\partial x_i|$, is no larger than $\lambda$. Setting $x = 0$ gives the result of Problem 1.6: **$x = 0$ minimizes $\varphi$ if and only if $\|\nabla f(0)\|_\infty \le \lambda$.** The threshold $\lambda_{\max} = \|\nabla f(0)\|_\infty$ is therefore the smallest regularization weight for which the zero vector is optimal. The exercises remark that a common practice is to start from $\lambda = \lambda_{\max}/2$ and adjust, with useful values typically between $0.05\lambda_{\max}$ and $0.9\lambda_{\max}$.

> **Worked example 1.5: a complete regularization path**
>
> Let $A$ have columns $a_1 = (1, 0, 1)$ and $a_2 = (1, 1, 0)$, let $b = (2, 1, 0)$, and minimize $\varphi(x) = \|Ax - b\|_2^2 + \lambda\|x\|_1$ (the form used in Problem 1.7). Here $f(x) = \|Ax - b\|^2$ has $\nabla f(x) = 2A^T(Ax - b)$, with $A^T A = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ and $A^T b = (2, 3)$.
>
> Threshold: $\nabla f(0) = -2A^T b = (-4, -6)$, so $\lambda_{\max} = 6$. For $\lambda \ge 6$ the solution is $x = 0$.
>
> Just below $6$, coordinate 2 (the one with the bigger pull) leaves zero first. Guess $x_1 = 0$, $x_2 > 0$. The equation for coordinate 2 is $2(a_2^T a_2 x_2 - a_2^T b) + \lambda = 0$, i.e. $2(2x_2 - 3) + \lambda = 0$, so $x_2 = (6 - \lambda)/4$. The condition for coordinate 1 to stay at zero is $|2(a_1^T a_2 x_2 - a_1^T b)| = |2(x_2 - 2)| \le \lambda$. With $x_2 = (6 - \lambda)/4 \le 3/2$, this is $4 - 2x_2 = 1 + \lambda/2 \le \lambda$, i.e. $\lambda \ge 2$. So for $2 \le \lambda \le 6$ the solution is $x = (0, (6 - \lambda)/4)$. At $\lambda = 5$: $x = (0, 0.25)$, and the check for coordinate 1 reads $|2(0.25 - 2)| = 3.5 \le 5$.
>
> For $\lambda < 2$ both coordinates are positive, and the conditions $2A^T(Ax - b) + \lambda\mathbf{1} = 0$ give $A^T A x = A^T b - (\lambda/2)\mathbf{1}$, so
>
> $x = \tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}\begin{bmatrix} 2 - \lambda/2\\ 3 - \lambda/2\end{bmatrix} = \tfrac13\big(1 - \lambda/2,\ 4 - \lambda/2\big)$.
>
> At $\lambda = 1$ this is $x = (1/6, 7/6)$; both entries are positive, confirming the guess. At $\lambda = 2$ both formulas give $(0, 1)$, so the path is continuous. As $\lambda$ decreases from $6$ to $0$ the solution moves from the sparsest vector $0$, through one nonzero, to the least-squares solution $\tfrac13(1, 4)$.

### Subgradients and conjugate functions

Problem 1.9 links subgradients to conjugate functions. The **conjugate** of $f$ is $f^\ast(v) = \sup_x\big(v^T x - f(x)\big)$. Directly from the definition, $v^T x \le f(x) + f^\ast(v)$ for all $x$ and $v$ (the **Fenchel–Young inequality**, called Young's inequality in the exercise). Equality holds exactly when $v \in \partial f(x)$: equality says $v^T x - f(x) \ge v^T y - f(y)$ for all $y$, which rearranges to $f(y) \ge f(x) + v^T(y - x)$. For closed convex $f$ this gives the symmetric statement $g \in \partial f(x) \iff x \in \partial f^\ast(g)$, which the exercise notes without proof. Exercise 18 asks you to carry out the details for a concrete function.

## 1.5 Coordinate-wise descent, and why corners break it

### A tempting algorithm

Before building an algorithm around subgradients, it is worth seeing why a simpler idea is not enough. **Coordinate-wise descent** minimizes a function of $n$ variables one variable at a time: minimize over $x_1$ with the others fixed, then over $x_2$, and so on through $x_n$, then cycle back to $x_1$ (EE364b Exercises, Problem 1.7). Each step is a one-dimensional problem, often solvable in closed form, and the function value can never increase. For smooth, strictly convex functions with bounded sublevel sets this works. For nonsmooth functions it can fail completely.

> **Worked example 1.6: coordinate-wise descent gets stuck**
>
> Let $f(x) = |x_1 - x_2| + 0.1(x_1 + x_2)$, the function of Problem 1.7(a), and start from $x^{(0)} = (2, 5)$.
>
> Step 1: minimize over $x_1$ with $x_2 = 5$. The function $x_1 \mapsto |x_1 - 5| + 0.1x_1 + 0.5$ has slope $-1 + 0.1 = -0.9$ for $x_1 < 5$ and $1 + 0.1 = 1.1$ for $x_1 > 5$, so its minimizer is $x_1 = 5$. New point $(5, 5)$, with $f = 1$.
>
> Step 2: minimize over $x_2$ with $x_1 = 5$. By the same computation the minimizer is $x_2 = 5$. Nothing changes, and nothing will ever change again: the algorithm has stopped at $(x_2^{(0)}, x_2^{(0)}) = (5, 5)$.
>
> But $(5, 5)$ is not optimal; in fact $\inf f = -\infty$, because along the diagonal $f(t, t) = 0.2t \to -\infty$ as $t \to -\infty$.
>
> The subdifferential explains the failure. At a point with $x_1 = x_2$, $\partial|x_1 - x_2| = \{s(1, -1) \mid -1 \le s \le 1\}$, so $\partial f(5, 5) = \{(0.1 + s,\ 0.1 - s) \mid -1 \le s \le 1\}$. Zero would need $s = -0.1$ and $s = 0.1$ at once, so $0 \notin \partial f(5, 5)$. Yet each coordinate direction is uphill: the one-sided slopes along $+e_1$ and $-e_1$ are $1.1$ and $0.9$, both positive. The only downhill directions point along the crease, such as $-(1, 1)$, with slope $-0.2$.

The figure shows the level curves of this function. They are V-shaped, with the vertex of each V on the diagonal $x_1 = x_2$. From any point on the diagonal a horizontal or vertical move climbs out of the crease, while sliding down the crease decreases $f$ without bound.

<!-- visual:f1-2 -->

The lesson is that at a nonsmooth point, "no coordinate direction decreases $f$" does not imply optimality. The subdifferential can miss the origin even though its projection onto each coordinate axis contains zero.

### When coordinate descent does work: separable nonsmoothness

There is one important class where coordinate descent is safe: $\varphi(x) = f(x) + \lambda\|x\|_1$ with $f$ convex and differentiable (Problem 1.7(b)). Suppose the iterates converge to a point $\tilde x$ that the coordinate minimizations leave unchanged (the exercise notes that this happens when $f$ is strongly convex). Then for each $i$, $\tilde x_i$ minimizes the one-variable function $t \mapsto f(\tilde x_1, \dots, t, \dots, \tilde x_n) + \lambda|t| + \lambda\sum_{j \ne i}|\tilde x_j|$. Its optimality condition (Theorem 1.2 in one variable) is

$$
0 \in \frac{\partial f}{\partial x_i}(\tilde x) + \lambda\,\partial|\tilde x_i| .
$$

These $n$ conditions, one per coordinate, are *exactly* the optimality conditions of Section 1.4 for $\varphi$. The reason is that the nonsmooth part $\lambda\|x\|_1 = \sum_i \lambda|x_i|$ is a sum of functions of one variable each, so its subdifferential is a product of intervals, $\partial\|x\|_1 = \partial|x_1| \times \cdots \times \partial|x_n|$, and $0 \in \nabla f(\tilde x) + \lambda\,\partial\|\tilde x\|_1$ splits into independent conditions on the coordinates. So a fixed point $\tilde x$ minimizes $\varphi$. In Worked example 1.6 the nonsmooth term $|x_1 - x_2|$ couples the coordinates, and the argument breaks.

### The explicit update for $\ell_1$-regularized least squares

For $\varphi(x) = \|Ax - b\|_2^2 + \lambda\|x\|_1$ with $\lambda > 0$, let $a_i$ be the $i$th column of $A$ (assume $a_i \ne 0$) and let $r_i = b - \sum_{j \ne i} a_j x_j$ be the residual without coordinate $i$. As a function of $t = x_i$,

$$
\|a_i t - r_i\|^2 + \lambda|t| = \|a_i\|^2 t^2 - 2(a_i^T r_i)\, t + \lambda|t| + \|r_i\|^2 .
$$

Its optimality condition is $2\|a_i\|^2 t - 2a_i^T r_i + \lambda s = 0$ for some $s \in \partial|t|$. If $|2a_i^T r_i| \le \lambda$, then $t = 0$ works (take $s = 2a_i^T r_i/\lambda$). Otherwise $t \ne 0$, $s = \operatorname{sign}(t) = \operatorname{sign}(a_i^T r_i)$, and $t = (2a_i^T r_i - \lambda s)/(2\|a_i\|^2)$. Problem 1.7(c) suggests packaging this with the **deadzone function**

$$
\psi(u) = \begin{cases} u - 1, & u > 1,\\ 0, & |u| \le 1,\\ u + 1, & u < -1. \end{cases}
$$

With $u = 2a_i^T r_i/\lambda$ the update is

$$
x_i \leftarrow \frac{\lambda}{2\|a_i\|^2}\,\psi\!\Big(\frac{2a_i^T r_i}{\lambda}\Big).
$$

Check the case $u > 1$: $\frac{\lambda}{2\|a_i\|^2}(u - 1) = \frac{2a_i^T r_i - \lambda}{2\|a_i\|^2}$, matching the formula above. The deadzone is where sparsity comes from: whenever the correlation $|a_i^T r_i|$ of column $i$ with the current residual is at most $\lambda/2$, the coordinate is set exactly to zero.

> **Worked example 1.7: two sweeps of coordinate descent**
>
> Use the data of Worked example 1.5 ($a_1 = (1, 0, 1)$, $a_2 = (1, 1, 0)$, $b = (2, 1, 0)$, $\|a_1\|^2 = \|a_2\|^2 = 2$) with $\lambda = 1$, starting from $x = (0, 0)$.
>
> Sweep 1, coordinate 1: $r_1 = b$, $a_1^T r_1 = 2$, $u = 4 > 1$, so $x_1 = \tfrac14(4 - 1) = 0.75$. Coordinate 2: $r_2 = b - 0.75a_1 = (1.25, 1, -0.75)$, $a_2^T r_2 = 2.25$, $u = 4.5$, so $x_2 = \tfrac14(3.5) = 0.875$.
>
> Sweep 2, coordinate 1: $r_1 = b - 0.875a_2 = (1.125, 0.125, 0)$, $a_1^T r_1 = 1.125$, $u = 2.25$, $x_1 = \tfrac14(1.25) = 0.3125$. Coordinate 2: $r_2 = b - 0.3125a_1 = (1.6875, 1, -0.3125)$, $a_2^T r_2 = 2.6875$, $u = 5.375$, $x_2 = \tfrac14(4.375) = 1.09375$.
>
> The exact solution from Worked example 1.5 is $(1/6, 7/6) \approx (0.1667, 1.1667)$. The error in $x_1$ went from $0.75 - 1/6 \approx 0.583$ to $0.3125 - 1/6 \approx 0.146$, a factor of $1/4$ per sweep, which is the convergence factor of the Gauss–Seidel method on the matrix $\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ once the signs of the solution have settled.

Coordinate descent is a fine method for this special structure, and many lasso solvers use it. But it is not a general method for nonsmooth convex functions. The subgradient method is.

## 1.6 The subgradient method

### The iteration

The **subgradient method** for minimizing a convex $f : \mathbf{R}^n \to \mathbf{R}$ starts from some $x^{(1)}$ and repeats

$$
x^{(k+1)} = x^{(k)} - \alpha_k\, g^{(k)}, \qquad k = 1, 2, \dots
$$

Here $x^{(k)}$ is the $k$th iterate, $g^{(k)}$ is *any* subgradient of $f$ at $x^{(k)}$, and $\alpha_k > 0$ is the $k$th step size. If $f$ is differentiable this is exactly gradient descent. The word "any" matters: the method must work with whatever subgradient the computation happens to produce, because in practice we compute one by weak calculus and have no control over which one we get.

### It is not a descent method

For gradient descent, a small enough step along $-\nabla f(x)$ always decreases $f$. For the subgradient method that is false, and the slides state it bluntly: the method is "not a descent method".

Take $f(x) = |x_1| + 2|x_2|$, whose minimizer is $x^\star = 0$ with $f^\star = 0$, at the point $x = (1, 0)$. Since $x_1 > 0$ and $x_2 = 0$, $\partial f(x) = \{(1, 2s) \mid -1 \le s \le 1\}$. The choice $s = 1$ gives the legitimate subgradient $g = (1, 2)$. Step along $-g$:

$$
f(x - \alpha g) = f(1 - \alpha,\ -2\alpha) = |1 - \alpha| + 4\alpha = 1 + 3\alpha \quad (0 < \alpha \le 1).
$$

Every positive step *increases* $f$. The vector $-g$ points out of the sublevel set $\{f \le 1\}$, a diamond with a corner at $x$.

But something else does decrease. The distance to the minimizer is

$$
\|x - \alpha g - x^\star\|^2 = (1 - \alpha)^2 + 4\alpha^2 = 1 - 2\alpha + 5\alpha^2,
$$

which is less than $\|x - x^\star\|^2 = 1$ whenever $0 < \alpha < 0.4$. With $\alpha = 0.1$: $f$ rises from $1$ to $1.3$, while the distance falls from $1$ to $\sqrt{0.85} \approx 0.922$.

The figure shows this picture: the diamond-shaped level set through $x$, the subgradient $g$ (normal to one of the edges meeting at the corner), the step to $x - 0.1g$ landing outside the diamond, and the circle of radius $1$ around $x^\star$ that the new point lies inside.

<!-- visual:f1-3 -->

This is the central idea of the convergence analysis in Section 1.7: **the right measure of progress for the subgradient method is the distance to the optimal set, not the function value.** Geometrically, $-g$ always makes an angle of at most $90°$ with the direction $x^\star - x$, because the subgradient inequality at $y = x^\star$ gives $g^T(x^\star - x) \le f^\star - f(x) \le 0$. Moving a little along $-g$ therefore brings us closer to every minimizer, even when it climbs uphill in $f$.

Because $f(x^{(k)})$ can go up, we keep track of the best point found so far:

$$
f_{\mathrm{best}}^{(k)} = \min\{f(x^{(1)}), \dots, f(x^{(k)})\},
$$

together with the iterate that achieved it. The sequence $f_{\mathrm{best}}^{(k)}$ is nonincreasing by construction, and the convergence theorems are statements about it.

### Step-size rules

In the basic subgradient method the step sizes are chosen in advance, not by a line search. The slides list four standard rules.

- **Constant step size:** $\alpha_k = \alpha$, a positive constant.
- **Constant step length:** $\alpha_k = \gamma/\|g^{(k)}\|_2$ with $\gamma > 0$, so that every step has the same length, $\|x^{(k+1)} - x^{(k)}\|_2 = \gamma$.
- **Square summable but not summable:** $\alpha_k \ge 0$ with $\sum_{k=1}^\infty \alpha_k^2 < \infty$ and $\sum_{k=1}^\infty \alpha_k = \infty$. A typical example is $\alpha_k = a/(b + k)$ with $a > 0$, $b \ge 0$.
- **Nonsummable diminishing:** $\alpha_k \ge 0$ with $\lim_{k\to\infty}\alpha_k = 0$ and $\sum_{k=1}^\infty \alpha_k = \infty$. A typical example is $\alpha_k = a/\sqrt{k}$.

The square summable rule is a special case of the nonsummable diminishing rule (if $\sum\alpha_k^2 < \infty$ then $\alpha_k \to 0$). The two conditions pull in opposite directions. The steps must shrink, so that the method can settle into a corner instead of bouncing across it forever; but their sum must diverge, so that the method can travel any distance and is not stopped short of the optimum by running out of step.

A fifth rule, Polyak's step size, uses knowledge of $f^\star$ and gets its own section (1.9).

### Example: piecewise-linear minimization

The slides' running example is $f(x) = \max_{i=1,\dots,m}(a_i^T x + b_i)$. By rule 4 of Section 1.3, a subgradient at $x$ is $a_j$ for any index $j$ with $a_j^T x + b_j = f(x)$, so the subgradient method is

$$
x^{(k+1)} = x^{(k)} - \alpha_k\, a_j, \qquad j \text{ active at } x^{(k)} .
$$

Each iteration costs one matrix–vector product, $O(mn)$ arithmetic operations, to evaluate all $m$ pieces and find the largest.

> **Worked example 1.8: the first steps on a two-variable instance**
>
> Use the function of Worked example 1.3, with optimum $x^\star = (1, 0.5)$ and $f^\star = 1$. Start at $x^{(1)} = (-1.5, 3)$, where $f = 8.5$ and only piece 2 is active, $g^{(1)} = a_2 = (-2, 1)$. With constant step size $\alpha = 0.1$:
>
> $x^{(2)} = (-1.5, 3) - 0.1(-2, 1) = (-1.3, 2.9)$, $f(x^{(2)}) = 2.6 + 2.9 + 2.5 = 8.0$;
>
> $x^{(3)} = (-1.1, 2.8)$, $f = 7.5$; $\quad x^{(4)} = (-0.9, 2.7)$, $f = 7.0$.
>
> While the same piece stays active the method is simply walking down a plane, and each step lowers $f$ by exactly $\alpha\|a_2\|^2 = 0.1 \cdot 5 = 0.5$. The interesting behaviour starts when the iterates reach the creases where two pieces meet and the active index begins to switch. Here $R = \|x^{(1)} - x^\star\| = \|(-2.5, 2.5)\| = \sqrt{12.5} \approx 3.536$ and $G = \max_i\|a_i\| = \|a_3\| = \sqrt{10} \approx 3.162$.

The interactive below runs the subgradient method on this two-variable function. The left panel shows the contour lines of $f$, the three creases where pieces meet, the optimum and the path of the iterates; the right panel shows $f_{\mathrm{best}}^{(k)} - f^\star$ on a logarithmic scale. Try each step-size rule. With the constant step length rule, watch the path reach the neighbourhood of $x^\star$ quickly and then zig-zag across the creases with steps of fixed length; with a diminishing rule, watch the zig-zag shrink.

<!-- visual:i1-1 -->

With the default setting (constant step length $\gamma = 0.1$, 100 iterations) the readouts show $f_{\mathrm{best}}^{(100)} \approx 1.0330$, so the gap is about $0.033$, while the last iterate $x^{(100)} \approx (0.948, 0.576)$ has the noticeably worse value $f(x^{(100)}) \approx 1.180$. That difference is why we report the best point, not the last one.

## 1.7 Convergence analysis

### Assumptions

The slides state three assumptions, adding that they are "stronger than needed, just to simplify proofs".

1. The optimal value $f^\star = \inf_x f(x)$ is finite and attained: there is an $x^\star$ with $f(x^\star) = f^\star$.
2. The subgradients are bounded: $\|g\|_2 \le G$ for every $g \in \partial f(x)$ and every $x$.
3. The starting point is not too far away: $\|x^{(1)} - x^\star\|_2 \le R$.

For the piecewise-linear function, assumption 2 holds with $G = \max_i\|a_i\|_2$, since every subgradient is a convex combination of the $a_i$ and the norm of a convex combination is at most the largest norm. The slides note that assumption 2 is equivalent to a Lipschitz condition. Here is why.

> **Lemma 1.1 (bounded subgradients and Lipschitz continuity)**
>
> For convex $f : \mathbf{R}^n \to \mathbf{R}$, the subgradients satisfy $\|g\| \le G$ everywhere if and only if $|f(y) - f(x)| \le G\|y - x\|$ for all $x, y$.

**Proof.** Suppose subgradients are bounded by $G$. Pick $g_x \in \partial f(x)$. The subgradient inequality at $x$ gives $f(y) \ge f(x) + g_x^T(y - x)$, so $f(x) - f(y) \le g_x^T(x - y) \le \|g_x\|\,\|x - y\| \le G\|x - y\|$ by the Cauchy–Schwarz inequality. Exchanging the roles of $x$ and $y$ gives $f(y) - f(x) \le G\|x - y\|$, and together these are the Lipschitz bound.

Conversely, suppose $f$ is $G$-Lipschitz and $g \in \partial f(x)$ with $g \ne 0$. Test the subgradient inequality at $y = x + g/\|g\|$, a point at distance $1$ from $x$: $f(y) \ge f(x) + g^T g/\|g\| = f(x) + \|g\|$. So $\|g\| \le f(y) - f(x) \le G\|y - x\| = G$. ∎

### The basic inequality

Let $x^\star$ be any minimizer. Expand the squared distance after one step, writing $g = g^{(k)}$ and $\alpha = \alpha_k$:

$$
\begin{aligned}
\|x^{(k+1)} - x^\star\|^2 &= \|x^{(k)} - \alpha g - x^\star\|^2\\
&= \|x^{(k)} - x^\star\|^2 - 2\alpha\, g^T(x^{(k)} - x^\star) + \alpha^2\|g\|^2 .
\end{aligned}
$$

The second line is the identity $\|u - v\|^2 = \|u\|^2 - 2u^T v + \|v\|^2$ with $u = x^{(k)} - x^\star$ and $v = \alpha g$. Now use the subgradient inequality at the point $y = x^\star$:

$$
f^\star = f(x^\star) \ge f(x^{(k)}) + g^T(x^\star - x^{(k)}), \quad\text{so}\quad g^T(x^{(k)} - x^\star) \ge f(x^{(k)}) - f^\star .
$$

Since $\alpha > 0$, multiplying by $-2\alpha$ reverses the inequality, and we get the **basic inequality**

$$
\|x^{(k+1)} - x^\star\|^2 \le \|x^{(k)} - x^\star\|^2 - 2\alpha_k\big(f(x^{(k)}) - f^\star\big) + \alpha_k^2\|g^{(k)}\|^2 .
$$

Read it as a tug of war. The middle term, $-2\alpha_k(f(x^{(k)}) - f^\star)$, is negative (unless $x^{(k)}$ is already optimal) and pulls the iterate towards $x^\star$; it is first order in $\alpha_k$. The last term, $\alpha_k^2\|g^{(k)}\|^2$, is positive and pushes away; it is second order in $\alpha_k$. For small steps the pull wins, exactly as in the example of Section 1.6.

### The master bound

Apply the basic inequality for $k, k-1, \dots, 1$ and add. The intermediate distances cancel in pairs (a telescoping sum), leaving

$$
\|x^{(k+1)} - x^\star\|^2 \le \|x^{(1)} - x^\star\|^2 - 2\sum_{i=1}^k \alpha_i\big(f(x^{(i)}) - f^\star\big) + \sum_{i=1}^k \alpha_i^2\|g^{(i)}\|^2 .
$$

The left side is at least $0$, and by assumptions 2 and 3 we can bound $\|x^{(1)} - x^\star\|^2 \le R^2$ and $\|g^{(i)}\|^2 \le G^2$:

$$
2\sum_{i=1}^k \alpha_i\big(f(x^{(i)}) - f^\star\big) \le R^2 + G^2\sum_{i=1}^k \alpha_i^2 .
$$

Finally, each $f(x^{(i)}) - f^\star$ is at least $f_{\mathrm{best}}^{(k)} - f^\star$ (the best is no worse than any), and the $\alpha_i$ are positive, so the left side is at least $2\big(f_{\mathrm{best}}^{(k)} - f^\star\big)\sum_{i=1}^k\alpha_i$. Dividing gives the result.

> **Theorem 1.4 (master bound for the subgradient method)**
>
> Under assumptions 1–3, for every $k \ge 1$, $f_{\mathrm{best}}^{(k)} - f^\star \le \dfrac{R^2 + G^2\sum_{i=1}^k \alpha_i^2}{2\sum_{i=1}^k \alpha_i}$. The sharper version with $\sum_i\alpha_i^2\|g^{(i)}\|^2$ in place of $G^2\sum_i\alpha_i^2$ also holds.

Everything about the step-size rules now follows by examining the right-hand side.

### What each step-size rule guarantees

Define $\bar f = \lim_{k\to\infty} f_{\mathrm{best}}^{(k)}$ (the limit exists because the sequence is nonincreasing and bounded below by $f^\star$). The slides summarize the results; we prove each one.

| Rule | Bound after $k$ steps | Guarantee as $k \to \infty$ |
|---|---|---|
| Constant step size $\alpha$ | $\dfrac{R^2 + G^2 k\alpha^2}{2k\alpha}$ | $\bar f - f^\star \le G^2\alpha/2$ |
| Constant step length $\gamma$ | $\dfrac{R^2 + \gamma^2 k}{2\gamma k/G}$ | $\bar f - f^\star \le G\gamma/2$ |
| Square summable, not summable | $\dfrac{R^2 + G^2\sum\alpha_i^2}{2\sum\alpha_i}$ | $\bar f = f^\star$ |
| Nonsummable diminishing | $\dfrac{R^2 + G^2\sum\alpha_i^2}{2\sum\alpha_i}$ | $\bar f = f^\star$ |

**Constant step size.** With $\alpha_i = \alpha$, the sums are $k\alpha^2$ and $k\alpha$, giving $\frac{R^2 + G^2k\alpha^2}{2k\alpha} = \frac{R^2}{2k\alpha} + \frac{G^2\alpha}{2}$. The first term tends to $0$, so $\bar f - f^\star \le G^2\alpha/2$. The method is guaranteed to get within $G^2\alpha/2$ of optimal, not to converge. (The slides add that it does converge to $f^\star$ if $f$ is differentiable and $\alpha$ is small enough; that is the classical theory of gradient descent with a Lipschitz gradient, and Exercise 13 explores it for a quadratic.)

**Constant step length.** Here $\alpha_i = \gamma/\|g^{(i)}\|$ (assume $g^{(i)} \ne 0$; if a zero subgradient appears, the current point is optimal and we stop). Use the sharper version of Theorem 1.4. The numerator contains $\sum_i\alpha_i^2\|g^{(i)}\|^2 = \sum_i\gamma^2 = \gamma^2 k$. In the denominator, $\alpha_i = \gamma/\|g^{(i)}\| \ge \gamma/G$, so $\sum_i\alpha_i \ge \gamma k/G$. Hence

$$
f_{\mathrm{best}}^{(k)} - f^\star \le \frac{R^2 + \gamma^2 k}{2\gamma k/G} = \frac{GR^2}{2\gamma k} + \frac{G\gamma}{2} \;\longrightarrow\; \frac{G\gamma}{2}.
$$

**Square summable but not summable.** The numerator $R^2 + G^2\sum_{i\le k}\alpha_i^2$ increases to the finite number $R^2 + G^2\sum_{i=1}^\infty\alpha_i^2$, while the denominator $2\sum_{i\le k}\alpha_i$ increases to infinity. The ratio tends to $0$, so $f_{\mathrm{best}}^{(k)} \to f^\star$.

**Nonsummable diminishing.** Now $\sum\alpha_i^2$ may diverge too, so we need a little more care. Split the bound as $\frac{R^2}{2\sum\alpha_i} + \frac{G^2}{2}\cdot\frac{\sum_{i\le k}\alpha_i^2}{\sum_{i\le k}\alpha_i}$. The first part tends to $0$. For the second, fix $\epsilon > 0$. Because $\alpha_i \to 0$ there is an $N$ with $\alpha_i \le \epsilon$ for all $i > N$. For $k > N$,

$$
\sum_{i=1}^k \alpha_i^2 = \sum_{i=1}^N \alpha_i^2 + \sum_{i=N+1}^k \alpha_i\cdot\alpha_i \le C_N + \epsilon\sum_{i=1}^k \alpha_i, \qquad C_N = \sum_{i=1}^N\alpha_i^2 .
$$

Dividing by $\sum_{i\le k}\alpha_i$ gives $\frac{\sum\alpha_i^2}{\sum\alpha_i} \le \frac{C_N}{\sum_{i\le k}\alpha_i} + \epsilon$, and the first term tends to $0$ because $\sum\alpha_i = \infty$. So the ratio is eventually below $2\epsilon$; since $\epsilon$ was arbitrary, it tends to $0$, and $f_{\mathrm{best}}^{(k)} \to f^\star$.

> **Worked example 1.9: watching the constant-step guarantee on $f(x) = |x|$**
>
> Take $f(x) = |x|$ on $\mathbf{R}$, so $f^\star = 0$, $G = 1$. Start at $x^{(1)} = 1$ (so $R = 1$) with constant step size $\alpha = 0.3$, and use the subgradient $\operatorname{sign}(x)$.
>
> The iterates are $1,\ 0.7,\ 0.4,\ 0.1,\ -0.2,\ 0.1,\ -0.2,\ 0.1, \dots$: after reaching $0.1$, the method jumps over the corner to $-0.2$, and back to $0.1$, forever. So $f_{\mathrm{best}}^{(k)} = 0.1$ for all $k \ge 4$, and the iterates never converge.
>
> The theory promises $\bar f - f^\star \le G^2\alpha/2 = 0.15$, and indeed $0.1 \le 0.15$. The finite-$k$ bound at $k = 4$ is $\frac{1 + 4(0.09)}{2 \cdot 4 \cdot 0.3} = \frac{1.36}{2.4} \approx 0.567$, valid but loose. With the diminishing rule $\alpha_k = 0.3/k$ instead, the jumps shrink and $f_{\mathrm{best}}^{(k)} \to 0$, as the theory guarantees.

### A numerical experiment

The slides illustrate the rules on a piecewise-linear problem with $n = 20$ variables and $m = 100$ terms. We repeat the experiment on our own instance, which you can reproduce exactly. *Beyond the course:* the data come from the Park–Miller generator $s_{t+1} = 16807\, s_t \bmod (2^{31} - 1)$ with seed $s_0 = 364$; each entry of $A$ (row by row) and then of $b$ is the sum of twelve consecutive values $s_t/(2^{31} - 1)$ minus $6$, which is approximately a standard normal number. Solving the equivalent linear program (minimize $t$ subject to $a_i^T x + b_i \le t$) gives $f^\star \approx 1.4277$. The start is $x^{(1)} = 0$, where $f = 2.9030$, so the initial gap is $1.4752$; for this instance $G = \max_i\|a_i\| \approx 5.581$ and $R = \|x^\star\| \approx 1.935$. Every number below is recomputed by the chapter's verification script.

<!-- visual:f1-4 -->

The figure shows $f_{\mathrm{best}}^{(k)} - f^\star$ against $k$ for 3000 iterations, on a logarithmic vertical axis. Panel (a) uses constant step lengths $\gamma = 0.05$, $0.01$ and $0.005$ (the values on the slides). Panel (b) uses the diminishing rules $\alpha_k = 0.1/\sqrt{k}$ and $1/\sqrt{k}$ and the square summable rules $\alpha_k = 1/k$ and $10/k$. Panel (c) belongs to Section 1.9.

What to notice:

- All curves drop quickly at first and then crawl. After 3000 iterations the gaps range from about $0.013$ to about $0.097$ (relative accuracy of roughly $1\%$ to $7\%$). This is typical: the subgradient method is slow.
- In panel (a), the largest step length $\gamma = 0.05$ ends lowest ($0.0468$), ahead of $\gamma = 0.01$ ($0.0831$) and $\gamma = 0.005$ ($0.0972$). Small steps are accurate in the limit (the guarantee $G\gamma/2$ is $0.140$, $0.028$ and $0.014$ respectively) but take a long time to cover the distance $R$; the term $GR^2/(2\gamma k)$ in the bound dominates for a long time.
- In panel (b), $\alpha_k = 10/k$ ends lowest of all the basic rules in the figure, at $0.0130$; the other three rules in panel (b) end between $0.050$ and $0.066$. Which rule wins depends on the instance and on the constants; there is no universally best rule.
- Every curve is far below its worst-case guarantee. For example, the bound of Theorem 1.4 for $\gamma = 0.005$ at $k = 3000$ is about $0.71$.

## 1.8 Stopping criteria and the iteration count

Theorem 1.4 suggests a stopping rule: stop when the right-hand side falls below a tolerance $\epsilon$. Then $f_{\mathrm{best}}^{(k)} - f^\star \le \epsilon$ is guaranteed. The slides call this rule "really, really, slow", and the computation below shows why.

Suppose we decide in advance to run exactly $k$ iterations. Which step sizes $\alpha_1, \dots, \alpha_k$ make the bound smallest? Fix their sum $s = \sum_i\alpha_i$. By the Cauchy–Schwarz inequality, $s = \sum_i 1\cdot\alpha_i \le \sqrt{k}\sqrt{\sum_i\alpha_i^2}$, so $\sum_i\alpha_i^2 \ge s^2/k$, with equality when all $\alpha_i$ are equal. Equal steps are therefore best, and the bound becomes a function of $s$ alone:

$$
\frac{R^2 + G^2 s^2/k}{2s} = \frac{R^2}{2s} + \frac{G^2 s}{2k}.
$$

Setting the derivative $-R^2/(2s^2) + G^2/(2k)$ to zero gives $s = R\sqrt{k}/G$, that is, $\alpha_i = (R/G)/\sqrt{k}$ for $i = 1, \dots, k$, and the minimum value

$$
\frac{R^2}{2R\sqrt{k}/G} + \frac{G^2 R\sqrt{k}/G}{2k} = \frac{RG}{2\sqrt{k}} + \frac{RG}{2\sqrt{k}} = \frac{RG}{\sqrt{k}} .
$$

> **Theorem 1.5 (iteration count of the subgradient method)**
>
> With the constant step size $\alpha = (R/G)/\sqrt{k}$ chosen for a horizon of $k$ iterations, $f_{\mathrm{best}}^{(k)} - f^\star \le RG/\sqrt{k}$. To guarantee accuracy $\epsilon$ it suffices to take $k = (RG/\epsilon)^2$ iterations, and no choice of step sizes makes the bound of Theorem 1.4 smaller.

The dependence on $\epsilon$ is the bad news. Halving the target accuracy multiplies the iteration count by four; one more correct digit multiplies it by a hundred. For the instance of Section 1.7, $RG \approx 1.935 \times 5.581 \approx 10.80$, so a guaranteed accuracy of $\epsilon = 0.01$ requires $k = (1080)^2 \approx 1.17$ million iterations, even though the actual runs reached a gap near $0.013$ after 3000. Worst-case guarantees and typical behaviour can be very far apart.

The other piece of bad news is that we usually do not know $R$, and so we cannot even evaluate the bound. A lower bound on $f^\star$ is also hard to come by: the subgradient inequality gives $f^\star \ge f(x^{(k)}) - \|g^{(k)}\|\,\|x^{(k)} - x^\star\|$, but at a nonsmooth minimizer the subgradients returned near $x^\star$ need not become small (for $|x|$ they always have norm $1$), so this certificate does not tighten. The slides' verdict is honest: "there really isn't a good stopping criterion for the subgradient method". In practice one runs a fixed number of iterations, or stops when $f_{\mathrm{best}}$ has not improved much for a long time, or uses problem structure (for instance a dual problem) to obtain lower bounds; later chapters develop methods that maintain lower bounds automatically.

## 1.9 Polyak's step size

### Choosing the step to make the bound smallest

Suppose we know the optimal value $f^\star$ (this happens more often than you might think; for a feasibility problem $f^\star = 0$). Look again at the basic inequality,

$$
\|x^{(k+1)} - x^\star\|^2 \le \|x^{(k)} - x^\star\|^2 - 2\alpha_k\big(f(x^{(k)}) - f^\star\big) + \alpha_k^2\|g^{(k)}\|^2 ,
$$

and choose $\alpha_k$ to make the right-hand side as small as possible. It is a quadratic in $\alpha_k$ with derivative $-2(f(x^{(k)}) - f^\star) + 2\alpha_k\|g^{(k)}\|^2$, which vanishes at **Polyak's step size**

$$
\alpha_k = \frac{f(x^{(k)}) - f^\star}{\|g^{(k)}\|_2^2} .
$$

Substituting back, $-2\alpha_k(f - f^\star) + \alpha_k^2\|g\|^2 = -2\frac{(f - f^\star)^2}{\|g\|^2} + \frac{(f - f^\star)^2}{\|g\|^2} = -\frac{(f - f^\star)^2}{\|g\|^2}$, so

$$
\|x^{(k+1)} - x^\star\|^2 \le \|x^{(k)} - x^\star\|^2 - \frac{\big(f(x^{(k)}) - f^\star\big)^2}{\|g^{(k)}\|^2} .
$$

(If $g^{(k)} = 0$ then $x^{(k)}$ is optimal and the method stops; the formula is $0/0$ there.) In particular the distance to *every* minimizer does not increase at any step, and strictly decreases while $f(x^{(k)}) > f^\star$. Adding these inequalities for $i = 1, \dots, k$ and using $\|x^{(1)} - x^\star\| \le R$ and $\|g^{(i)}\| \le G$,

$$
\sum_{i=1}^k \frac{\big(f(x^{(i)}) - f^\star\big)^2}{\|g^{(i)}\|^2} \le R^2, \qquad\text{hence}\qquad \sum_{i=1}^k \big(f(x^{(i)}) - f^\star\big)^2 \le R^2G^2 .
$$

A series of nonnegative terms with bounded partial sums converges, so its terms tend to zero: $f(x^{(k)}) \to f^\star$. Notice that this is convergence of the iterates' values themselves, not only of $f_{\mathrm{best}}$. We also get a rate: each of the $k$ terms is at least $(f_{\mathrm{best}}^{(k)} - f^\star)^2$, so $k(f_{\mathrm{best}}^{(k)} - f^\star)^2 \le R^2G^2$, i.e.

$$
f_{\mathrm{best}}^{(k)} - f^\star \le \frac{RG}{\sqrt{k}} ,
$$

the same rate as the best fixed-horizon step of Theorem 1.5, but without having to know $R$, $G$ or $k$ in advance.

**A geometric reading.** The linear model of $f$ at $x^{(k)}$ is $\ell(y) = f(x^{(k)}) + g^{(k)T}(y - x^{(k)})$. The set where this model equals $f^\star$ is a hyperplane, and Polyak's step moves $x^{(k)}$ to its orthogonal projection onto that hyperplane (Exercise 12 asks you to check this). Since $f \ge \ell$, every minimizer lies on the side of the hyperplane where $\ell \le f^\star$, which is why the step brings us closer to all of them.

Problem 3.6 strengthens the distance statement: any step size with $0 < \alpha < 2\big(f(x) - f^\star\big)/\|g\|_2^2$, up to twice Polyak's value, gives $\|x^+ - x^\star\| < \|x - x^\star\|$ for every minimizer $x^\star$. Methods whose iterates move closer to the optimal set at every step are called **Fejér monotone**; the subgradient method with Polyak's step is one. Exercise 12 proves it.

> **Worked example 1.10: Polyak's step on the two-variable instance**
>
> Return to Worked example 1.8 ($f^\star = 1$, start $(-1.5, 3)$, $f = 8.5$, $g = (-2, 1)$, $\|g\|^2 = 5$).
>
> Step 1: $\alpha_1 = (8.5 - 1)/5 = 1.5$, so $x^{(2)} = (-1.5, 3) - 1.5(-2, 1) = (1.5, 1.5)$. There the pieces have values $3.5$, $1$, $-1.5$; piece 1 is active, $g^{(2)} = (1, 2)$, $\|g^{(2)}\|^2 = 5$.
>
> Step 2: $\alpha_2 = (3.5 - 1)/5 = 0.5$, so $x^{(3)} = (1.5, 1.5) - 0.5(1, 2) = (1, 0.5) = x^\star$.
>
> Distances to $x^\star$: $\sqrt{12.5} \approx 3.536$, then $\|(0.5, 1)\| = \sqrt{1.25} \approx 1.118$, then $0$. Both steps satisfy the inequality above: $12.5 - 7.5^2/5 = 1.25$ exactly, and $1.25 - 2.5^2/5 = 0$. Each step projected the current point onto the hyperplane where the active piece equals $f^\star = 1$; the second hyperplane happens to pass through the vertex $x^\star$. Finite termination like this is special to small polyhedral examples; in general Polyak's step converges, but not in finitely many steps.

### When $f^\star$ is not known

When $f^\star$ is unknown, the slides suggest replacing it by an estimate built from the best value so far:

$$
\alpha_k = \frac{f(x^{(k)}) - f_{\mathrm{best}}^{(k)} + \gamma_k}{\|g^{(k)}\|_2^2}, \qquad \sum_{k=1}^\infty\gamma_k = \infty, \quad \sum_{k=1}^\infty\gamma_k^2 < \infty .
$$

The quantity $f_{\mathrm{best}}^{(k)} - \gamma_k$ plays the role of the estimate of $f^\star$, and $\gamma_k > 0$ is measured in the units of the objective (if $f$ is in dollars, so is $\gamma_k$). With these conditions one can show $f_{\mathrm{best}}^{(k)} \to f^\star$. The slides use $\gamma_k = 10/(10 + k)$ in their example.

Panel (c) of the experiment figure compares Polyak's step (with the true $f^\star$) and the estimated version with $\gamma_k = 10/(10 + k)$ on our instance, together with the two accelerated variants discussed next. After 3000 iterations, Polyak's step reaches a gap of $0.0305$; the estimated version reaches $0.0900$. On this instance the estimated version was slightly ahead at $k = 100$ ($0.153$ versus $0.168$) and then fell behind. Its guarantee is asymptotic, and the performance depends on the scale of $\gamma_k$ relative to the objective.

### Speeding up subgradient methods

The slides are blunt: subgradient methods are very slow. A common remedy is to give the method memory of its past steps. The **heavy ball method** adds a momentum term,

$$
x^{(k+1)} = x^{(k)} - \alpha_k g^{(k)} + \beta_k\big(x^{(k)} - x^{(k-1)}\big),
$$

which keeps the iterate moving in its recent direction and damps zig-zagging across creases. Two specific variants on the slides combine a modified direction $s^{(k)}$ with a Polyak-type step $\alpha_k = (f(x^{(k)}) - f^\star)/\|s^{(k)}\|^2$:

- the **filtered subgradient** $s^{(k)} = (1 - \beta)g^{(k)} + \beta s^{(k-1)}$ with $\beta \in [0, 1)$, an exponentially weighted average of past subgradients;
- the **Camerini–Fratta–Maffioli (CFM)** direction $s^{(k)} = g^{(k)} + \beta_k s^{(k-1)}$ with $\beta_k = \max\{0,\ -\gamma_k\, s^{(k-1)T}g^{(k)}/\|s^{(k-1)}\|^2\}$ and $\gamma_k \in [0, 2)$, where the slides call $\gamma_k = 1.5$ "recommended". The previous direction is added only when the new subgradient points against it ($s^{(k-1)T}g^{(k)} < 0$), which is exactly the zig-zag situation.

On our instance (panel (c)), the filtered subgradient with $\beta = 0.25$ ends at a gap of $0.0104$ and CFM with $\gamma_k = 1.5$ at $0.0117$, both roughly 2.6 to 2.9 times better than plain Polyak ($0.0305$) after 3000 iterations. These heuristics carry no better worst-case guarantee (Section 1.12 shows none is possible), but they often help in practice. Other ideas mentioned on the slides include localization methods and conjugate directions, which later chapters develop.

## 1.10 Convex feasibility and alternating projections

### The problem

Many practical problems ask only for *some* point satisfying a list of convex requirements: a schedule meeting all constraints, a signal consistent with several measurements, a matrix with prescribed entries that is also positive semidefinite. Abstractly, $C_1, \dots, C_m \subseteq \mathbf{R}^n$ are closed convex sets with nonempty intersection $C = C_1 \cap \cdots \cap C_m$, and we want a point of $C$.

The slides turn this into a minimization problem. Let $\operatorname{dist}(x, C_j) = \min_{z \in C_j}\|x - z\|$ be the distance from $x$ to $C_j$, attained at the **projection** $P_{C_j}(x)$, the unique closest point of $C_j$. Minimize

$$
f(x) = \max\{\operatorname{dist}(x, C_1), \dots, \operatorname{dist}(x, C_m)\}.
$$

Each distance function is convex, so $f$ is convex. Its optimal value is $f^\star = 0$, attained exactly on $C$. This is a problem where we *know* $f^\star$, so Polyak's step is available.

### The subgradient of a distance function

We need one fact about projections onto a closed convex set $D$: the projection $p = P_D(x)$ is characterized by

$$
(x - p)^T(z - p) \le 0 \quad\text{for all } z \in D .
$$

In words, the vector from $p$ back to $x$ makes an obtuse (or right) angle with every direction from $p$ into the set. (If some $z \in D$ had $(x - p)^T(z - p) > 0$, points on the segment from $p$ towards $z$, which lie in $D$ by convexity, would be closer to $x$ than $p$.)

> **Lemma 1.2 (gradient of the distance)**
>
> Let $D$ be closed and convex and $x \notin D$. Then $g = \dfrac{x - P_D(x)}{\|x - P_D(x)\|}$ is a subgradient of $d(x) = \operatorname{dist}(x, D)$ at $x$; in fact $d$ is differentiable there with $\nabla d(x) = g$, a unit vector.

**Proof of the subgradient inequality.** Write $p = P_D(x)$, so $d(x) = \|x - p\|$ and $g = (x - p)/d(x)$ with $\|g\| = 1$. For any $y$, by the Cauchy–Schwarz inequality,

$$
d(y) = \|y - P_D(y)\| \ge g^T\big(y - P_D(y)\big) = g^T(y - x) + g^T(x - p) + g^T\big(p - P_D(y)\big).
$$

The middle term is $g^T(x - p) = \|x - p\|^2/d(x) = d(x)$. The last term is $\frac{1}{d(x)}(x - p)^T\big(p - P_D(y)\big) \ge 0$ by the projection inequality with $z = P_D(y) \in D$. So $d(y) \ge d(x) + g^T(y - x)$. ∎

(The differentiability claim in the lemma, which the slides use when they write $g = \nabla\operatorname{dist}(x, C_j)$, is a standard fact that we quote without proof; only the subgradient inequality is needed below.)

By the maximum rule, if $C_j$ is a set *farthest* from $x$ (so that $\operatorname{dist}(x, C_j) = f(x) > 0$), then $g = (x - P_{C_j}(x))/\|x - P_{C_j}(x)\|$ is a subgradient of $f$ at $x$.

### Polyak's step is a projection

Now take one subgradient step with Polyak's step size. Since $f^\star = 0$ and $\|g\| = 1$, $\alpha = (f(x) - 0)/1 = \operatorname{dist}(x, C_j)$, and

$$
x^+ = x - \operatorname{dist}(x, C_j)\,\frac{x - P_{C_j}(x)}{\|x - P_{C_j}(x)\|} = x - \big(x - P_{C_j}(x)\big) = P_{C_j}(x).
$$

The subgradient method with Polyak's step *is* the algorithm: **project the current point onto the farthest set.** This is a version of the famous **alternating projections** algorithm. For $m = 2$ sets the current point always lies in the set it was just projected onto, so the farthest set is the other one, and the projections alternate between $C_1$ and $C_2$.

Convergence comes for free from Section 1.9. Here $G = 1$ (every subgradient used is a unit vector) and $R = \operatorname{dist}(x^{(1)}, C)$ if we take $x^\star$ to be the closest point of $C$, so $\sum_k f(x^{(k)})^2 \le \operatorname{dist}(x^{(1)}, C)^2$ and $f(x^{(k)}) \to 0$: the distance to the farthest set, and hence to every set, tends to zero. The distance to every point of $C$ is nonincreasing (Fejér monotonicity). The slides state the stronger conclusion $\operatorname{dist}(x^{(k)}, C) \to 0$; its proof uses boundedness of the iterates and closedness of the sets, exactly as outlined in Problem 3.4 below.

> **Worked example 1.11: a disc and a line**
>
> Let $C_1$ be the disc $\{x \mid \|x\| \le 2\}$ and $C_2$ the line $\{x \mid x_1 + 2x_2 = 4\}$. The line meets the circle where $x_1 = 4 - 2x_2$ and $(4 - 2x_2)^2 + x_2^2 = 4$, i.e. $5x_2^2 - 16x_2 + 12 = 0$, so $x_2 = 2$ or $x_2 = 1.2$: the intersection $C$ is the chord from $(0, 2)$ to $(1.6, 1.2)$.
>
> The projections are $P_{C_1}(x) = 2x/\|x\|$ for $\|x\| > 2$ and $P_{C_2}(x) = x - \frac{x_1 + 2x_2 - 4}{5}(1, 2)$.
>
> Start at $x^{(1)} = (4, 2)$. Distances: $\|x\| - 2 = \sqrt{20} - 2 \approx 2.4721$ to the disc and $|4 + 4 - 4|/\sqrt5 \approx 1.7889$ to the line. The disc is farther, so $x^{(2)} = 2(4, 2)/\sqrt{20} \approx (1.7889, 0.8944)$.
>
> Now $x^{(2)}$ is in the disc, at distance $|1.7889 + 1.7889 - 4|/\sqrt5 \approx 0.1889$ from the line, so $x^{(3)} = x^{(2)} + 0.08446\,(1, 2) \approx (1.8733, 1.0633)$, which is outside the disc by $0.1541$. Then $x^{(4)} \approx (1.7393, 0.9873)$, at distance $0.1279$ from the line, and so on.
>
> The maximum distance falls $2.4721,\ 0.1889,\ 0.1541,\ 0.1279,\ 0.1075,\ 0.0912,\ \dots$, after the first projection, shrinking by a factor between about $0.82$ and $0.88$ per step over the next ten steps (the factor creeps slowly upward as the iterates close in on the corner of the chord), and the iterates approach the endpoint $(1.6, 1.2)$ of the chord. The maximum distance first drops below $10^{-6}$ at iteration $106$.

The interactive lets you drag the starting point and change the disc's radius. Watch how the iterates bounce between the two sets and how the rate depends on the angle at which the line cuts the circle: near tangency the two sets meet at a shallow angle and progress becomes very slow. Push the radius below $4/\sqrt5 \approx 1.789$ and the sets no longer intersect; alternating projections then settles into a two-point cycle between the closest points of the two sets, and the distance readout stops at a positive value.

<!-- visual:i1-2 -->

### Example: positive semidefinite matrix completion

The slides' main example is **PSD matrix completion**: some entries of a symmetric $n \times n$ matrix are fixed, and we must fill in the rest so that the completed matrix is positive semidefinite (PSD), meaning all its eigenvalues are nonnegative. Take $C_1 = \mathbf{S}^n_+$, the set of PSD matrices, and $C_2$ the affine set of symmetric matrices with the specified entries. Distances are measured in the Frobenius norm $\|X\|_F = (\sum_{ij} X_{ij}^2)^{1/2}$. Both projections are easy.

- Onto $C_1$: compute an eigenvalue decomposition $X = \sum_i \lambda_i q_i q_i^T$ and drop the negative eigenvalues, $P_{C_1}(X) = \sum_i \max\{0, \lambda_i\}\, q_i q_i^T$.
- Onto $C_2$: reset the specified entries to their fixed values and leave the others alone.

The slides run this on a $50 \times 50$ matrix missing about half of its entries, initialized with the unknown entries set to $0$, and observe that the convergence is linear: the distance falls by a roughly constant factor per iteration.

> **Worked example 1.12: completing a 3 by 3 correlation matrix**
>
> Fix $X_{11} = X_{22} = X_{33} = 1$ and $X_{12} = X_{23} = 0.9$; the entry $X_{13} = c$ is unknown. Initialize $c = 0$:
>
> $X^{(1)} = \begin{bmatrix} 1 & 0.9 & 0\\ 0.9 & 1 & 0.9\\ 0 & 0.9 & 1\end{bmatrix}$.
>
> A matrix of this tridiagonal form with off-diagonal $a$ has eigenvalues $1$ and $1 \pm a\sqrt2$, with eigenvector $q = (\tfrac12, -\tfrac{1}{\sqrt2}, \tfrac12)$ for $1 - a\sqrt2$. With $a = 0.9$ the eigenvalues are $1$ and $1 \pm 1.2728$, so $\lambda_{\min} \approx -0.2728 < 0$: the zero fill-in is not PSD.
>
> Projecting onto $\mathbf{S}^3_+$ removes the term $\lambda_{\min} q q^T$. Its $(1, 3)$ entry is $\lambda_{\min}\cdot\tfrac14 \approx -0.0682$, so the projection has $(1,3)$ entry $0 - (-0.0682) = 0.0682$; the Frobenius distance moved is $|\lambda_{\min}|\,\|qq^T\|_F = 0.2728$. Resetting the fixed entries gives $c \approx 0.0682$. Repeating, $c$ takes the values $0.1264,\ 0.1766,\ 0.2202,\ 0.2585, \dots$ and the distance moved per iteration falls $0.2728,\ 0.2391,\ 0.2112,\ 0.1876,\ \dots$
>
> When does a completion exist? The determinant of the completed matrix is $1 - c^2 - 2(0.81) + 2(0.81)c = -(c^2 - 1.62c + 0.62) = -(c - 0.62)(c - 1)$, which is nonnegative exactly for $0.62 \le c \le 1$; together with the positive leading minors ($1$ and $1 - 0.81$), this is the PSD condition. Alternating projections approaches the boundary value $c = 0.62$ from below: the distance moved first drops below $10^{-6}$ at iteration $160$, with $c \approx 0.619998$.

### Variations on alternating projections

The EE364b exercises explore several variations, each useful in practice.

**Parallel projections (Problem 3.2).** Project the current point onto every set independently, then average the results: $x^+ = \frac1m\sum_j P_{C_j}(x)$. This is alternating projections between two sets in the bigger space $\mathbf{R}^{mn}$, the product $C_1 \times \cdots \times C_m$ and the "diagonal" $\{(z_1, \dots, z_m) \mid z_1 = \cdots = z_m\}$. Exercise 16 asks you to prove it. The projections can be computed in parallel.

**Asynchronous projections (Problem 3.4).** Suppose we project onto *any* set not containing the current point, rather than the farthest. This can fail. *Example (author's construction):* in $\mathbf{R}^2$ take the half-planes $C_1 = \{x_2 \le 0\}$, $C_2 = \{x_2 \ge x_1\}$ and $C_3 = \{x_1 \le -1\}$; their intersection contains $(-2, -1)$, so it is nonempty. Start at $(4, 1)$, which lies in none of the sets; project first onto $C_1$ and from then on always onto whichever of $C_1$, $C_2$ does not contain the point: $(4, 1) \to (4, 0) \to (2, 2) \to (2, 0) \to (1, 1) \to (1, 0) \to (\tfrac12, \tfrac12) \to \cdots \to (0, 0)$. Each step is allowed (the chosen set never contains the current point), yet the iterates never visit $C_3$, and $\operatorname{dist}(x^{(k)}, C) \to \operatorname{dist}(0, C) = 1$. The exercise shows the fix: if there is an $N$ such that every block of $N$ consecutive iterates visits every set (for example, cycling through the sets in round-robin order), then $\operatorname{dist}(x^{(k)}, C) \to 0$. The proof in the exercise runs through four steps: (a) $\|x^{(k+1)} - x^\star\|^2 \le \|x^{(k)} - x^\star\|^2 - \|x^{(k+1)} - x^{(k)}\|^2$, from the projection inequality; (b) summing, $\sum_k\|x^{(k+1)} - x^{(k)}\|^2 \le \|x^{(1)} - x^\star\|^2$, so the steps tend to zero; (c) hence $\operatorname{dist}(x^{(k)}, C_i) \to 0$ for each $i$, because some iterate within $N$ steps lies in $C_i$; (d) an accumulation point lies in every closed $C_i$, and since $\operatorname{dist}(x^{(k)}, C)$ is nonincreasing, it tends to zero.

**Linear equations (Problem 3.5).** To solve $A_i x = b_i$, $i = 1, \dots, m$, project onto the affine sets $C_i = \{z \mid A_i z = b_i\}$. With one scalar equation $a_i^T x = b_i$ per set, the projection is $x^+ = x - \frac{a_i^T x - b_i}{\|a_i\|^2}a_i$ and the method is known as the Kaczmarz method. The error $e = x - x^\star$ obeys $e^+ = \big(I - a_i a_i^T/\|a_i\|^2\big)e$, a (time-varying) linear dynamical system. Exercise 15 works an example.

**LP feasibility (Problem 3.8).** To find $x$ with $Ax = b$, $x \succeq 0$ ($A$ fat with full row rank), alternate between the projection onto the affine set, $x - A^T(AA^T)^{-1}(Ax - b)$, and onto the nonnegative orthant, $\max\{x, 0\}$ entrywise. Computing the first projection from scratch costs $O(m^2 n)$ operations for dense $A$, but after factoring $AA^T$ once (for example by a Cholesky factorization), each further projection costs only $O(mn)$, which the exercise calls **factorization caching**. The exercise also suggests **over-projection**, $x^+ = x + \gamma\big(P(x) - x\big)$ with $\gamma \in [1, 2)$, which often speeds convergence ($\gamma = 1$ is ordinary projection).

## 1.11 Applications and practical matters

### Subgradients of eigenvalues and matrix norms

Several of the EE364b subgradient exercises involve matrix functions. Both key examples are suprema of linear functions, so rule 5 of Section 1.3 does all the work.

**Largest eigenvalue.** For symmetric $M$, $\lambda_{\max}(M) = \sup_{\|q\| = 1} q^T M q$, attained at a unit eigenvector $q$ for $\lambda_{\max}$. If $M(x) = x_1A_1 + \cdots + x_nA_n - B$ with symmetric $A_i$, $B$, then $q^T M(x) q$ is affine in $x$ with gradient $(q^T A_1 q, \dots, q^T A_n q)$, so

$$
g = \big(q^T A_1 q, \dots, q^T A_n q\big) \in \partial\,\lambda_{\max}(M(x)) .
$$

Problem 3.7 uses this for the **inequality-form SDP**: minimize $c^T x$ subject to $x_1A_1 + \cdots + x_nA_n \preceq B$. The constraint is $\lambda_{\max}(M(x)) \le 0$; a subgradient method steps along $c$ when the current point is feasible and along $g$ when it is not. That constrained version of the method is the subject of Chapter 2. A tiny check: with $A_1 = \operatorname{diag}(1, -1)$, $A_2 = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ and $B = 0$, $\lambda_{\max}(x_1A_1 + x_2A_2) = \sqrt{x_1^2 + x_2^2}$. At $x = (1, 0)$ the top eigenvector is $q = e_1$, and the formula gives $g = (1, 0)$, the gradient of $\|x\|$ at $(1, 0)$.

**Matrix norm approximation (Problem 3.3).** Minimize $f(x) = \|x_1A_1 + \cdots + x_nA_n - B\|_2$, where $\|M\|_2 = \sigma_{\max}(M) = \sup_{\|u\| = \|v\| = 1} u^T M v$ is the spectral norm. If $u$, $v$ are left and right singular vectors for the largest singular value of $M(x)$, then $g = (u^T A_1 v, \dots, u^T A_n v) \in \partial f(x)$. Check on a $2 \times 2$ example: with $B = \operatorname{diag}(3, 1)$ and $A_1 = I$, $f(x_1) = \max\{|x_1 - 3|, |x_1 - 1|\}$. At $x_1 = 1$, $M = \operatorname{diag}(-2, 0)$, $\sigma_{\max} = 2$ with $u = e_1$, $v = -e_1$, and $g = u^T I v = -1$, the derivative of $|x_1 - 3|$ at $x_1 = 1$.

### Total-variation in-painting

Problem 3.9 restores an image with missing pixels. The image is an $m \times n$ matrix $U$; known pixels $(i, j) \in K$ must match the given values; the unknown pixels are chosen to minimize the (isotropic, unsquared) total variation

$$
\operatorname{tv}(U) = \sum_{i=1}^{m-1}\sum_{j=1}^{n-1}\left\| \begin{bmatrix} U_{i+1,j} - U_{ij}\\ U_{i,j+1} - U_{ij}\end{bmatrix} \right\|_2 .
$$

Each term is the Euclidean norm of a linear function of $U$, so by rule 3 and the norm formula, a subgradient is obtained term by term. For term $(i, j)$ let $d_{ij}$ be the vector inside the norm. If $d_{ij} \ne 0$, let $(p, q) = d_{ij}/\|d_{ij}\|$ and add $-(p + q)$ to $G_{ij}$, $p$ to $G_{i+1,j}$ and $q$ to $G_{i,j+1}$; if $d_{ij} = 0$, add nothing (zero is in the unit ball). Example: for the $2 \times 2$ image $U = \begin{bmatrix} 0 & 3\\ 4 & 9\end{bmatrix}$ there is one term, $d_{11} = (4, 3)$ with norm $5$, so $(p, q) = (0.8, 0.6)$ and $G = \begin{bmatrix} -1.4 & 0.6\\ 0.8 & 0\end{bmatrix}$. After each step the known pixels are reset to their values (a projection onto an affine set), which makes this a *projected* subgradient method, again the subject of Chapter 2. The exercise reports good results with step sizes like $\alpha_k = 1000/k$ and $\alpha_k = 50/\sqrt{k}$ on a $512 \times 512$ image, run for 1000 or more iterations.

### The lasso

Problem 3.14 applies the subgradient method to the lasso, $f(x) = \tfrac12\|Ax - b\|_2^2 + \lambda\|x\|_1$ with $A \in \mathbf{R}^{m \times n}$. By the sum rule, $\partial f(x) = A^T(Ax - b) + \lambda\,\partial\|x\|_1$, so one subgradient is $A^T(Ax - b) + \lambda\operatorname{sign}(x)$ (taking $\operatorname{sign}(0) = 0$, an allowed choice from $[-1, 1]$). The update $x^+ = x - \alpha\big(A^T(Ax - b) + \lambda\operatorname{sign}(x)\big)$ costs two matrix–vector products, $O(mn)$ operations. The exercise asks you to compare the step-size rules of this chapter, including Polyak's step with an estimated optimal value, and then to add a heavy-ball term $\beta(x^{(k)} - x^{(k-1)})$. One practical caveat: the subgradient method essentially never produces entries that are *exactly* zero (an entry would have to land on $0$ exactly), so the sparsity that the optimality conditions predict appears only approximately in its iterates; coordinate descent (Section 1.5) and the proximal methods of later chapters produce exact zeros.

### Does automatic differentiation return subgradients?

Modern software computes derivatives by automatic differentiation (autodiff), applying the chain rule to each elementary operation. At a kink, an elementary operation like $\max(x, 0)$ has no derivative, and the library uses a fixed convention (some particular number for the "derivative" at the tie). Problem 1.13 asks you to test whether the results are valid subgradients. We do not report what any particular library returns, since conventions differ between libraries and versions; here is how to analyse the cases.

- $f(x) = \max(x, 0)^2$ at $x = 0$ is differentiable with derivative $0$, and the chain rule gives $2\max(0, 0)\cdot(\text{anything}) = 0$. Any convention gives a correct answer.
- $f(x) = \min(x, 0) + \max(x, 0)$ equals $x$ for every $x$, so $\partial f(0) = \{1\}$. Autodiff differentiates the two pieces separately at the tie. If the convention gives derivative $0$ to both $\min(x, 0)$ and $\max(x, 0)$ at $x = 0$, the result is $0$; if it gives $1$ to both, the result is $2$. Only a convention that splits correctly returns $1$. So autodiff can return a number that is not a subgradient, even of a linear function.
- The same function at $x = 10^{-50}$ and at $x = 10^{-30}$ is a lesson in floating point. In IEEE single precision (32-bit floats), the smallest positive number is about $1.4 \times 10^{-45}$, so $10^{-50}$ is stored as exactly $0$ and the computation reduces to the previous case, while $10^{-30}$ is representable, away from the tie, and every convention gives the correct derivative $1$.
- $f(x) = \min(|x|, x)$ and $f(x) = \min(x, |x|)$ both equal $x$ for all $x$ (since $x \le |x|$). At $x = 0$ the two arguments tie, and many implementations break ties by argument order. If the first argument wins and the convention for $|x|$ at $0$ is $0$, the first form returns $0$ (wrong) and the second returns $1$ (right).

The moral: autodiff returns a correct gradient wherever the function is differentiable and no ties occur, which is "almost everywhere"; at kinks it returns an artefact of conventions. For the subgradient method this is usually harmless if kinks are hit only by accident, but at points that the problem structure makes special (such as $x_i = 0$ in the lasso) it is better to compute subgradients by hand with the calculus of Section 1.3.

### Exchanging expectation and gradient

Problem 1.14 gives a clean use of Theorem 1.1. Let $f(x) = \mathbf{E}_z F(x, z)$ where $F(\cdot, z)$ is convex for every $z$, and assume $f$ and each $F(\cdot, z)$ are differentiable (with $\mathbf{E}|F(x, z)| < \infty$ and $\nabla_x F(x, z)$ integrable). First, $f$ is convex: for $\theta \in [0, 1]$, $F(\theta x + (1 - \theta)y, z) \le \theta F(x, z) + (1 - \theta)F(y, z)$ for each $z$, and taking expectations preserves the inequality. Second, for each $z$ the gradient inequality gives $F(y, z) \ge F(x, z) + \nabla_x F(x, z)^T(y - x)$. Take expectations:

$$
f(y) \ge f(x) + \big(\mathbf{E}_z\nabla_x F(x, z)\big)^T(y - x) \quad\text{for all } y .
$$

So $\mathbf{E}_z\nabla_x F(x, z)$ is a subgradient of $f$ at $x$. Since $f$ is differentiable, its only subgradient is $\nabla f(x)$, and therefore $\nabla f(x) = \mathbf{E}_z\nabla_x F(x, z)$: for convex functions, differentiation and expectation can be exchanged. This is the identity behind the stochastic subgradient methods of a later chapter, which replace the expensive expectation by a single random sample.

## 1.12 Optimality of the subgradient method

### Can any method do better?

Theorems 1.4 and 1.5 say that after $k$ iterations the subgradient method guarantees $f_{\mathrm{best}}^{(k)} - f^\star \le RG/\sqrt{k}$. The slides then make a striking claim: this rate "is optimal among first order methods based on subgradients". To make such a statement precise we need a model of what an algorithm is allowed to know.

In the **subgradient oracle** model, the algorithm learns about $f$ only by querying points. When it queries $x$, an oracle returns the value $f(x)$ and *one* subgradient $g \in \partial f(x)$, chosen by the oracle. The algorithm then picks its next query using everything returned so far. The subgradient method, its heavy-ball, filtered and CFM variants, and Polyak's step all fit this model. In particular, each of them chooses the next point in the span of the subgradients returned so far (when started at $0$):

$$
x^{(j+1)} \in \operatorname{span}\{g^{(1)}, \dots, g^{(j)}\}.
$$

We will prove the lower bound for all methods with this span property.

### The worst-case function

Fix a number of iterations $k$, a dimension $n \ge k$ and a parameter $\lambda > 0$, and consider (following the slides)

$$
f(x) = \max_{1 \le i \le k} x_i + \frac{\lambda}{2}\|x\|_2^2 .
$$

It is convex (a maximum of linear functions plus a convex quadratic), and its subdifferential, by the sum and maximum rules, is $\partial f(x) = \operatorname{conv}\{e_i \mid i \le k,\ x_i = \max_{l \le k}x_l\} + \lambda x$.

**The minimizer.** By symmetry, guess $x^\star_i = -t$ for $i \le k$ and $x^\star_i = 0$ for $i > k$. Then $f(x^\star) = -t + \frac{\lambda}{2}kt^2$, minimized at $t = 1/(\lambda k)$, giving

$$
x^\star_i = \begin{cases} -\dfrac{1}{\lambda k}, & 1 \le i \le k,\\[4pt] 0, & k < i \le n, \end{cases} \qquad f^\star = -\frac{1}{\lambda k} + \frac{\lambda}{2}\cdot\frac{k}{\lambda^2k^2} = -\frac{1}{2\lambda k} .
$$

To confirm optimality, check $0 \in \partial f(x^\star)$: all of the first $k$ coordinates are tied, so the subdifferential contains $\frac1k(e_1 + \cdots + e_k) + \lambda x^\star$, whose first $k$ entries are $\frac1k - \frac1k = 0$ and whose remaining entries are $0$. So $x^\star$ is the minimizer (unique, because of the strictly convex quadratic term).

### The resisting oracle

The oracle is free to return *any* subgradient. Let it return

$$
g = e_{i^\ast} + \lambda x, \qquad i^\ast = \text{the first index } i \le k \text{ with } x_i = \max_{l \le k} x_l .
$$

Start at $x^{(1)} = 0$. We claim: **for $j \le k$, the point $x^{(j)}$ has nonzero entries only among its first $j - 1$ coordinates.** This holds for $j = 1$. Suppose it holds for $x^{(j)}$ with $j < k$. Coordinates $j, j+1, \dots, k$ of $x^{(j)}$ are $0$, so $\max_{l \le k}x^{(j)}_l \ge 0$. If one of the first $j - 1$ coordinates attains the maximum, $i^\ast \le j - 1$; otherwise the maximum is $0$ and the first index attaining it is $i^\ast = j$. Either way $i^\ast \le j$, so the returned subgradient $g^{(j)} = e_{i^\ast} + \lambda x^{(j)}$ is supported on the first $j$ coordinates. Every point in the span of $g^{(1)}, \dots, g^{(j)}$ is therefore supported on the first $j$ coordinates, which proves the claim for $x^{(j+1)}$.

Consequently, for $j \le k$, coordinate $k$ of $x^{(j)}$ is zero, so $\max_{l \le k}x^{(j)}_l \ge 0$ and

$$
f(x^{(j)}) \ge 0 + \frac{\lambda}{2}\|x^{(j)}\|^2 \ge 0 .
$$

After $k$ queries the best value found satisfies $f_{\mathrm{best}}^{(k)} \ge 0$, so

$$
f_{\mathrm{best}}^{(k)} - f^\star \ge \frac{1}{2\lambda k},
$$

no matter what step sizes or momentum the method uses. The information the oracle reveals uncovers one new coordinate per query, and the minimizer needs all $k$ of them.

### Calibrating $R$ and $G$

To compare with the upper bound, express this gap in terms of $R$ and $G$. The distance from the start to the minimizer is $R = \|x^\star\| = \sqrt{k}/(\lambda k) = 1/(\lambda\sqrt{k})$. The function is not globally Lipschitz (the quadratic term grows), so we compare on the ball $\{x \mid \|x\| \le R\}$, which contains $x^\star$ on its boundary; on it, every subgradient satisfies $\|g\| \le \|e_{i}\| + \lambda\|x\| \le 1 + \lambda R = 1 + 1/\sqrt{k}$, so take $G = (1 + \sqrt{k})/\sqrt{k}$. (A method that keeps its iterates in this ball by projecting onto it, such as the projected subgradient method of Chapter 2, still has the span property, because projection onto a ball centred at $0$ only rescales the point.) Now $\lambda = 1/(R\sqrt{k})$ and

$$
\frac{1}{2\lambda k} = \frac{R\sqrt{k}}{2k} = \frac{R}{2\sqrt{k}} = \frac{RG}{2(1 + \sqrt{k})},
$$

where the last step uses $G\sqrt{k} = 1 + \sqrt{k}$. This is the slides' lower bound.

> **Theorem 1.6 (lower bound for subgradient-oracle methods)**
>
> For every $k$, every $R, G > 0$ and every dimension $n \ge k$, there is a convex function, $G$-Lipschitz on a ball of radius $R$ around the starting point that contains a minimizer, such that every method with the span property satisfies $f_{\mathrm{best}}^{(k)} - f^\star \ge \dfrac{RG}{2(1 + \sqrt{k})}$.

(Our construction produced a particular pair $(R, G)$ for each $\lambda$; scaling $f$ by a positive constant multiplies $G$ and the gap by the same constant, so any pair can be reached.)

The function is Lipschitz only on the ball, whereas the upper bound of Theorem 1.4 assumed bounded subgradients everywhere. The gap closes easily. Replace $\tfrac12\|x\|^2$ by $h(x) = \tfrac12\|x\|^2$ for $\|x\| \le R$ and $h(x) = R\|x\| - \tfrac12R^2$ for $\|x\| > R$ (a convex function that continues linearly outside the ball). Then $f$ is $G$-Lipschitz on all of $\mathbf{R}^n$ with the same $G$, the minimizer and $f^\star$ are unchanged, and $\nabla h(x)$ is still a nonnegative multiple of $x$, so the resisting-oracle argument goes through verbatim (and $h \ge 0$ keeps $f(x^{(j)}) \ge 0$). Hence the lower bound holds in exactly the class for which Theorem 1.4 gives the upper bound. The lower bound is about $RG/(2\sqrt{k})$ for large $k$, and the upper bound of Theorem 1.5 is $RG/\sqrt{k}$. They match up to a constant factor: **the subgradient method is optimal among first-order methods**, in the worst case, as long as the number of iterations does not exceed the dimension. No step-size rule, no momentum, no cleverness that only uses the span of past subgradients can improve the $1/\sqrt{k}$ rate on this class of problems.

The condition $n \ge k$ is the escape hatch. Localization methods, the subject of later chapters, use subgradients in a different way (to cut away regions of space) and have iteration counts that grow with the dimension $n$ but only logarithmically in $1/\epsilon$. When the dimension is modest and high accuracy is required, they are much better; the slides end on exactly this note.

## 1.13 Exercises

1. **(Concept)** (Adapted from Problem 1.2.) On the domain $[0, \infty)$ let $f_a(0) = 1$, $f_a(x) = 0$ for $x > 0$, and $f_b(x) = -\sqrt{x}$. (a) Prove that both functions are convex. (b) Prove that neither is subdifferentiable at $x = 0$. (c) Both functions are subdifferentiable at every $x > 0$. Explain why the failures can only happen at the boundary of the domain.
2. **(Computation)** (Adapted from Problem 1.11.) Find the subdifferential: (a) of $f(x) = \max\{|x_1|, |x_2|, |x_3|\}$ at $(0, 0, 0)$ and at $(2, -2, 1)$; (b) of $f(x) = e^{|x|}$ at $x = 0$; (c) of $f(x) = \max\{x_1 + x_2 - 1,\ x_1 - x_2 + 1\}$ at $(1, 1)$.
3. **(Computation)** (Adapted from Problem 1.12.) Let $f(x) = \max\{\tfrac12\|x\|^2 - x_1,\ \tfrac12\|x\|^2 + x_1\}$ for $x \in \mathbf{R}^2$. (a) Find $\partial f(x)$ for every $x$. (b) Are the subgradients bounded on $\mathbf{R}^2$? On the unit disc $\{\|x\| \le 1\}$? Give the best bound in the second case.
4. **(Computation)** (Adapted from Problem 1.3.) (a) For $f(x) = x_{[1]} + x_{[2]}$ (sum of the two largest entries) on $\mathbf{R}^4$, find $\partial f(x)$ at $x = (3, -1, 2, 2)$, and describe an efficient way to find one subgradient for general $x \in \mathbf{R}^n$. (b) For $f(x) = \|x\|_\infty$, find $\partial f(x)$ at $x = (1, -4, 4)$.
5. **(Proof)** (Adapted from Problem 1.10.) Let $f(x) = 0$ for $x \le 0$ and $f(x) = \sqrt{x}$ for $x > 0$. (a) Show that $\partial f(0) = \{0\}$, a single subgradient. (b) Show that $f$ is not differentiable at $0$. (c) Why does this not contradict Theorem 1.1?
6. **(Application)** (Adapted from Problem 1.4.) For data $x = (2, 5, 7, 11)$, find all minimizers of the quantile function $f(\mu) = \sum_i \big(\alpha(x_i - \mu)_+ + (1 - \alpha)(x_i - \mu)_-\big)$ (a) for $\alpha = 0.5$ and (b) for $\alpha = 0.25$. Compute the optimal value in each case and interpret the answer.
7. **(Proof and computation)** (Adapted from Problem 1.6.) Let $\varphi(x) = f(x) + \lambda\|x\|_1$ with $f$ convex and differentiable and $\lambda \ge 0$. (a) Prove that $x = 0$ minimizes $\varphi$ if and only if $\|\nabla f(0)\|_\infty \le \lambda$. (b) For $f(x) = \tfrac12\|x - c\|^2$ with $c = (3, -1, 0.5)$, find $\lambda_{\max}$ and the minimizer of $\varphi$ for $\lambda = 1$.
8. **(Concept)** (Adapted from Problem 1.7(a).) For $f(x) = |x_1 - x_2| + 0.1(x_1 + x_2)$, show that coordinate-wise descent from *any* starting point $x^{(0)}$ stops after one step at $(x_2^{(0)}, x_2^{(0)})$. Compute the one-sided directional derivatives there along $\pm e_1$, $\pm e_2$ and $-(1, 1)$, and conclude.
9. **(Computation)** (Adapted from Problem 1.7(c).) Run coordinate-wise descent with the deadzone update of Section 1.5 on the data of Worked example 1.5 ($a_1 = (1, 0, 1)$, $a_2 = (1, 1, 0)$, $b = (2, 1, 0)$) with $\lambda = 3$, starting from $x = (0, 0)$, until the iterates stop changing. Verify that the final point is optimal.
10. **(Computation)** Run the subgradient method on $f(x) = \max\{-x,\ x/2,\ 2x - 3\}$ from $x^{(1)} = 3$ with constant step size $\alpha = 0.8$, breaking ties by choosing the first active piece. List $x^{(k)}$, $f(x^{(k)})$ and $f_{\mathrm{best}}^{(k)}$ for $k = 1, \dots, 9$. Compare $f_{\mathrm{best}}^{(9)}$ with the limit guarantee $G^2\alpha/2$ and with the bound of Theorem 1.4 at $k = 8$.
11. **(Computation)** For the two-variable instance of Worked example 1.8 ($R = \sqrt{12.5}$, $G = \sqrt{10}$, $f^\star = 1$), evaluate the bound of Theorem 1.4 at $k = 100$ and its limit for (a) constant step length $\gamma = 0.1$ and (b) constant step size $\alpha = 0.07$. The observed gaps after 100 iterations are $0.0330$ and $0.1500$. Comment.
12. **(Proof)** (Adapted from Problem 3.6.) Let $g \in \partial f(x)$ with $f(x) > f^\star$, and $x^+ = x - \alpha g$. (a) Prove that if $0 < \alpha < 2(f(x) - f^\star)/\|g\|^2$ then $\|x^+ - x^\star\| < \|x - x^\star\|$ for every minimizer $x^\star$. (b) Deduce $\operatorname{dist}(x^+, X^\star) < \operatorname{dist}(x, X^\star)$, where $X^\star$ is the (closed, convex, nonempty) set of minimizers. (c) Show that Polyak's step moves $x$ to the projection of $x$ onto the hyperplane $\{y \mid f(x) + g^T(y - x) = f^\star\}$.
13. **(Proof and computation)** (Adapted from Problem 3.1.) Apply the subgradient method with constant step size $\alpha$ to $f(x) = \tfrac12 x^T P x + q^T x$, $P$ symmetric positive definite. (a) Show that $x^{(k)} \to x^\star$ for every $x^{(1)}$ if and only if $0 < \alpha < 2/\lambda_{\max}(P)$. (b) Show that the fastest asymptotic convergence is obtained with $\alpha = 2/(\lambda_{\min} + \lambda_{\max})$. (c) Evaluate both for $P = \begin{bmatrix} 3 & 1\\ 1 & 3\end{bmatrix}$ and give the convergence factor.
14. **(Computation)** Suppose $R = 2$ and $G = 5$. (a) How many iterations does Theorem 1.5 require for guaranteed accuracy $\epsilon = 0.1$, $0.01$ and $10^{-4}$, and what step size should be used for $\epsilon = 0.1$? (b) At one microsecond per iteration, how long does $\epsilon = 10^{-4}$ take? (c) Use Theorem 1.6 to find how many iterations any span method needs in the worst case (in high enough dimension) to reach $\epsilon = 0.01$.
15. **(Application)** (Adapted from Problem 3.5.) Solve $x_1 + x_2 = 3$, $x_1 - 2x_2 = 0$ by cyclic alternating projections (Kaczmarz), starting from $x = (0, 0)$. Carry out four projections, track the error $x - x^\star$, and explain the factor by which the error shrinks per cycle.
16. **(Proof)** (Adapted from Problem 3.2.) Show that alternating projections between the product set $C_1 \times \cdots \times C_m \subseteq \mathbf{R}^{mn}$ and the diagonal $D = \{(z_1, \dots, z_m) \mid z_1 = \cdots = z_m\}$, started from a point of $D$, is the same as the parallel projection iteration $x^+ = \frac1m\sum_j P_{C_j}(x)$ in $\mathbf{R}^n$.
17. **(Computation)** Take $k = 3$, $\lambda = 1$ and $n = 4$ in the worst-case function of Section 1.12. Run the subgradient method with the resisting oracle and constant step size $\alpha = 0.5$ from $x^{(1)} = 0$ for three points $x^{(1)}, x^{(2)}, x^{(3)}$. Compute $f$ at each, $f^\star$, the gap $f_{\mathrm{best}}^{(3)} - f^\star$, and compare with $RG/(2(1 + \sqrt{k}))$ and $RG/\sqrt{k}$.
18. **(Proof)** (Adapted from Problem 1.9.) (a) Prove the Fenchel–Young inequality $v^T x \le f(x) + f^\ast(v)$, and prove that equality holds if and only if $v \in \partial f(x)$. (b) For $f(x) = |x|$ on $\mathbf{R}$, compute $f^\ast$ and verify both statements directly, as well as the relation $v \in \partial f(x) \iff x \in \partial f^\ast(v)$.
19. **(Application)** (Adapted from Problem 3.14(a, b).) For the lasso $f(x) = \tfrac12\|Ax - b\|^2 + \lambda\|x\|_1$ with $A = \begin{bmatrix} 1 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix}$, $b = (1, 2, 0)$, $\lambda = 1$: (a) find $\partial f(x)$ at $x = (1, 0)$ and decide whether $x$ is optimal; (b) take one subgradient step with $\alpha = 0.1$ using $\operatorname{sign}(0) = 0$, and compute $f$ before and after; (c) give the cost of one step for general $A \in \mathbf{R}^{m \times n}$.

### Solutions

> **Solution 1.1**
>
> (a) For $f_a$: take $x, y \ge 0$ and $\theta \in (0, 1)$. If $x, y > 0$, both sides of $f_a(\theta x + (1 - \theta)y) \le \theta f_a(x) + (1 - \theta)f_a(y)$ are $0$. If $x = 0 < y$, the point $\theta\cdot 0 + (1 - \theta)y$ is positive, so the left side is $0$, while the right side is $\theta \cdot 1 \ge 0$. The case $y = 0 < x$ is symmetric, and $x = y = 0$ gives $1 \le 1$. So $f_a$ is convex. For $f_b$: on $(0, \infty)$, $f_b''(x) = \tfrac14 x^{-3/2} > 0$, so $f_b$ is convex there; since $f_b$ is continuous on $[0, \infty)$, the chord inequality extends to chords with an endpoint at $0$ by taking limits.
>
> (b) A subgradient $g$ of $f_a$ at $0$ would satisfy $f_a(y) \ge 1 + g y$ for all $y \ge 0$; at small $y > 0$ this reads $0 \ge 1 + gy$, which fails as $y \to 0^+$ because the right side tends to $1$. For $f_b$ we would need $-\sqrt{y} \ge gy$, i.e. $g \le -1/\sqrt{y}$ for all $y > 0$, impossible since $-1/\sqrt{y} \to -\infty$.
>
> (c) At an interior point of the domain, a convex function is finite on a neighbourhood, and Section 1.2 quoted that it then has a nonempty (and bounded) subdifferential. Concretely, for $x > 0$ the derivatives $0$ and $-\tfrac{1}{2\sqrt{x}}$ are subgradients. At a boundary point the function can jump (as $f_a$ does) or have a vertical tangent (as $f_b$ does), and no supporting line exists.

> **Solution 1.2**
>
> (a) $f = \|x\|_\infty$, whose dual norm is $\|\cdot\|_1$. At $x = 0$ the condition $g^T x = \|x\|_\infty$ is automatic, so $\partial f(0) = \{g \mid |g_1| + |g_2| + |g_3| \le 1\}$, the unit $\ell_1$ ball (an octahedron). At $x = (2, -2, 1)$ the active terms are $|x_1| = 2$ with gradient $e_1$ and $|x_2| = 2$ with gradient $-e_2$ (since $x_2 < 0$); $|x_3| = 1$ is inactive. So $\partial f(x) = \operatorname{conv}\{e_1, -e_2\} = \{(\theta, -(1 - \theta), 0) \mid 0 \le \theta \le 1\}$. Check with the norm formula: we need $\|g\|_1 \le 1$ and $2g_1 - 2g_2 + g_3 = 2$; since $2g_1 - 2g_2 + g_3 \le 2(|g_1| + |g_2| + |g_3|) - |g_3| \le 2 - |g_3|$, equality forces $g_3 = 0$, $g_1 \ge 0$, $g_2 \le 0$ and $g_1 - g_2 = 1$, the same segment.
>
> (b) We need $e^{|y|} \ge 1 + gy$ for all $y$. If $|g| \le 1$, this holds because $e^{|y|} \ge 1 + |y| \ge 1 + gy$. If $|g| > 1$, take $y$ small with the sign of $g$: $e^{|y|} = 1 + |y| + O(y^2) < 1 + |g|\,|y|$ for $|y|$ small enough. So $\partial f(0) = [-1, 1]$, consistent with rule 7: $e^u$ has derivative $1$ at $u = |0| = 0$, times $\partial|x|(0) = [-1, 1]$.
>
> (c) At $(1, 1)$ both pieces equal $1$, so both are active, with gradients $(1, 1)$ and $(1, -1)$. Hence $\partial f(1, 1) = \operatorname{conv}\{(1, 1), (1, -1)\} = \{(1, s) \mid -1 \le s \le 1\}$.

> **Solution 1.3**
>
> (a) $\max\{\tfrac12\|x\|^2 - x_1, \tfrac12\|x\|^2 + x_1\} = \tfrac12\|x\|^2 + |x_1|$. By the sum rule (strong version) and $\partial|x_1|$, $\partial f(x) = \{x + s e_1\}$ with $s = \operatorname{sign}(x_1)$ if $x_1 \ne 0$ and $s \in [-1, 1]$ if $x_1 = 0$. Equivalently, if $x_1 > 0$ only the second piece is active and $\partial f(x) = \{x + e_1\}$; if $x_1 < 0$, $\{x - e_1\}$; if $x_1 = 0$, the segment $\{(s, x_2) \mid -1 \le s \le 1\}$.
>
> (b) On $\mathbf{R}^2$ the subgradients are unbounded: $\|x + se_1\| \ge \|x\| - 1 \to \infty$. On the unit disc, $\|x + se_1\| \le \|x\| + |s| \le 2$, and the bound is attained at $x = (1, 0)$, where the only subgradient is $(2, 0)$. So $G = 2$ is the best bound.

> **Solution 1.4**
>
> (a) $f(x) = \max_{|S| = 2}\sum_{i \in S}x_i$. At $x = (3, -1, 2, 2)$ the largest entry is $3$ (index 1) and the second largest value $2$ is shared by indices 3 and 4, so the maximizing sets are $\{1, 3\}$ and $\{1, 4\}$, both with value $5$. By the strong maximum rule $\partial f(x) = \operatorname{conv}\{(1, 0, 1, 0), (1, 0, 0, 1)\} = \{(1, 0, \theta, 1 - \theta) \mid 0 \le \theta \le 1\}$. For general $x$: find the indices of the two largest entries (one pass through the vector, $O(n)$, or a sort, $O(n\log n)$) and put $1$ in those positions, $0$ elsewhere. There is no need to examine all $\binom{n}{2}$ pairs.
>
> (b) $\|x\|_\infty = \max_k |x_k| = 4$, attained by $x_2 = -4$ (gradient of $|x_2|$ is $-e_2$) and $x_3 = 4$ (gradient $e_3$). So $\partial f(x) = \operatorname{conv}\{-e_2, e_3\} = \{(0, -\theta, 1 - \theta) \mid 0 \le \theta \le 1\}$.

> **Solution 1.5**
>
> (a) $g \in \partial f(0)$ means $f(y) \ge gy$ for all $y$. For $y < 0$: $0 \ge gy$ forces $g \ge 0$. For $y > 0$: $\sqrt{y} \ge gy$ means $g \le 1/\sqrt{y}$ for every $y > 0$; letting $y \to \infty$ forces $g \le 0$. So $g = 0$, and $g = 0$ does work because $f \ge 0 = f(0)$. Hence $\partial f(0) = \{0\}$.
>
> (b) The right difference quotient is $(f(t) - f(0))/t = 1/\sqrt{t} \to \infty$ as $t \to 0^+$, so $f$ has no derivative at $0$ (not even a finite right derivative).
>
> (c) Theorem 1.1 assumes $f$ is convex near $0$, and this $f$ is not: on $(0, \infty)$ it is $\sqrt{x}$, which is strictly concave; for instance $f(2.5) \approx 1.581 > \tfrac12(f(1) + f(4)) = 1.5$. The subgradient here is unique for a "global" reason (the inequality must hold for large $y$), not because $f$ is smooth at $0$.

> **Solution 1.6**
>
> With $p$ points strictly below $\mu$ and $q$ strictly above, the slope between data points is $(1 - \alpha)p - \alpha q$.
>
> (a) $\alpha = 0.5$: the slopes on $(-\infty, 2)$, $(2, 5)$, $(5, 7)$, $(7, 11)$, $(11, \infty)$ are $-2, -1, 0, 1, 2$. The function is flat on $[5, 7]$, so every $\mu \in [5, 7]$ is a minimizer: the medians. The value is $f = \tfrac12\sum_i|x_i - \mu|$; at $\mu = 5$, $\tfrac12(3 + 0 + 2 + 6) = 5.5$, and at $\mu = 6$, $\tfrac12(4 + 1 + 1 + 5) = 5.5$.
>
> (b) $\alpha = 0.25$: slopes $0.75p - 0.25q$ are $-1$ on $(-\infty, 2)$, $0.75 - 0.75 = 0$ on $(2, 5)$, $1.5 - 0.5 = 1$ on $(5, 7)$, and larger beyond. So the minimizers form $[2, 5]$. Check at the endpoints: at $\mu = 2$, $\partial f = -0.75 + [-0.25, 0.75] = [-1, 0] \ni 0$; at $\mu = 5$, $0.75 - 0.5 + [-0.25, 0.75] = [0, 1] \ni 0$. The value is $0.25(3 + 5 + 9) = 4.25$ at $\mu = 2$ and $0.25(2 + 6) + 0.75(3) = 4.25$ at $\mu = 5$.
>
> Interpretation: the minimizers are exactly the $\alpha$-quantiles. With four points and $\alpha = 0.25$, any $\mu$ between the first and second data points has one point ($25\%$) below and three ($75\%$) above, so the quantile is not unique; with $\alpha = 0.5$ the non-uniqueness is the familiar median interval for an even number of points.

> **Solution 1.7**
>
> (a) By Theorem 1.2 and the sum rule, $0$ minimizes $\varphi$ if and only if $0 \in \nabla f(0) + \lambda\,\partial\|0\|_1$. Since $\partial\|0\|_1 = [-1, 1]^n$, this says $-\nabla f(0) \in \lambda[-1, 1]^n$, i.e. $|\partial f/\partial x_i(0)| \le \lambda$ for every $i$, i.e. $\|\nabla f(0)\|_\infty \le \lambda$. (For $\lambda = 0$ it reads $\nabla f(0) = 0$, the smooth condition.)
>
> (b) $\nabla f(x) = x - c$, so $\nabla f(0) = -c = (-3, 1, -0.5)$ and $\lambda_{\max} = 3$. For $\lambda = 1$ the coordinate conditions $x_i - c_i + \lambda s_i = 0$, $s_i \in \partial|x_i|$, are solved by soft thresholding, $x_i = \operatorname{sign}(c_i)\max\{|c_i| - \lambda, 0\}$, giving $x = (2, 0, 0)$. Check: coordinate 1, $2 - 3 + 1 = 0$; coordinate 2, $|0 - (-1)| = 1 \le 1$; coordinate 3, $|0 - 0.5| = 0.5 \le 1$.

> **Solution 1.8**
>
> Minimizing over $x_1$ with $x_2 = x_2^{(0)}$ fixed: $x_1 \mapsto |x_1 - x_2^{(0)}| + 0.1x_1 + \text{const}$ has slope $-0.9$ to the left of $x_2^{(0)}$ and $1.1$ to the right, so the unique minimizer is $x_1 = x_2^{(0)}$. Next, minimizing over $x_2$ with $x_1 = x_2^{(0)}$ has, by the same computation, the unique minimizer $x_2 = x_2^{(0)}$. From then on no coordinate step changes anything.
>
> At a point $(t, t)$ the one-sided directional derivative along $d$ is $f'(x; d) = |d_1 - d_2| + 0.1(d_1 + d_2)$ (the kink of $|x_1 - x_2|$ contributes $|d_1 - d_2|$, the linear part contributes its gradient). Along $e_1$: $1.1$; along $-e_1$: $1 - 0.1 = 0.9$; the same for $\pm e_2$. All positive. Along $-(1, 1)$: $0 - 0.2 = -0.2 < 0$. So the point is not optimal, and in fact $f(t - s, t - s) = 0.2(t - s) \to -\infty$ as $s \to \infty$. Coordinate descent stops only because every coordinate direction is uphill, which at a nonsmooth point does not imply optimality.

> **Solution 1.9**
>
> Here $\|a_1\|^2 = \|a_2\|^2 = 2$ and $\lambda/(2\|a_i\|^2) = 3/4$, so the update is $x_i = \tfrac34\psi(2a_i^T r_i/3)$.
>
> Sweep 1. Coordinate 1: $r_1 = b$, $a_1^T b = 2$, $u = 4/3$, $\psi = 1/3$, $x_1 = 1/4$. Coordinate 2: $r_2 = b - \tfrac14 a_1 = (1.75, 1, -0.25)$, $a_2^T r_2 = 2.75$, $u = 11/6$, $\psi = 5/6$, $x_2 = 5/8 = 0.625$.
>
> Sweep 2. Coordinate 1: $r_1 = b - 0.625a_2 = (1.375, 0.375, 0)$, $a_1^T r_1 = 1.375$, $u = 11/12 \le 1$, so $x_1 = 0$. Coordinate 2: $r_2 = b$, $a_2^T b = 3$, $u = 2$, $\psi = 1$, $x_2 = 3/4$.
>
> Sweep 3. Coordinate 1: $r_1 = b - 0.75a_2 = (1.25, 0.25, 0)$, $a_1^T r_1 = 1.25$, $u = 5/6 \le 1$, so $x_1 = 0$. Coordinate 2 is unchanged at $3/4$. The iterates have stopped at $x = (0, 0.75)$.
>
> Optimality (Section 1.4 with $\nabla f = 2A^T(Ax - b)$): $Ax - b = (0.75, 0.75, 0) - (2, 1, 0) = (-1.25, -0.25, 0)$, so $\nabla f = 2(-1.25, -1.5) = (-2.5, -3)$. Coordinate 2 is nonzero: $-3 + 3\cdot\operatorname{sign}(0.75) = 0$. Coordinate 1 is zero: $|-2.5| \le 3$. Both conditions hold, and the answer agrees with the path formula $x = (0, (6 - \lambda)/4)$ of Worked example 1.5.

> **Solution 1.10**
>
> | $k$ | $x^{(k)}$ | $f(x^{(k)})$ | active slope $g$ | $f_{\mathrm{best}}^{(k)}$ |
> |---|---|---|---|---|
> | 1 | 3.0 | 3.0 | 2 | 3.0 |
> | 2 | 1.4 | 0.7 | 0.5 | 0.7 |
> | 3 | 1.0 | 0.5 | 0.5 | 0.5 |
> | 4 | 0.6 | 0.3 | 0.5 | 0.3 |
> | 5 | 0.2 | 0.1 | 0.5 | 0.1 |
> | 6 | −0.2 | 0.2 | −1 | 0.1 |
> | 7 | 0.6 | 0.3 | 0.5 | 0.1 |
> | 8 | 0.2 | 0.1 | 0.5 | 0.1 |
> | 9 | −0.2 | 0.2 | −1 | 0.1 |
>
> For example, at $x = 1.4$ the pieces are $-1.4$, $0.7$, $-0.2$, so the middle piece is active and $x^{(3)} = 1.4 - 0.8(0.5) = 1.0$; at $x = -0.2$ the pieces are $0.2$, $-0.1$, $-3.4$, so the left piece (slope $-1$) is active and the next point is $-0.2 + 0.8 = 0.6$. From $k = 4$ on, the iterates cycle through $0.6, 0.2, -0.2$ and $f_{\mathrm{best}}$ stays at $0.1$.
>
> Here $G = 2$ and $R = |3 - 0| = 3$. The limit guarantee is $G^2\alpha/2 = 4(0.8)/2 = 1.6$, and the bound at $k = 8$ is $\frac{9 + 4\cdot 8\cdot 0.64}{2\cdot 8\cdot 0.8} = \frac{29.48}{12.8} \approx 2.303$. Both hold ($0.1 \le 1.6$), and both are very pessimistic for this easy one-dimensional function.

> **Solution 1.11**
>
> (a) Constant step length: $\frac{R^2 + \gamma^2k}{2\gamma k/G} = \frac{12.5 + 0.01\cdot 100}{2\cdot 0.1\cdot 100/\sqrt{10}} = \frac{13.5}{6.3246} \approx 2.135$, with limit $G\gamma/2 = \sqrt{10}(0.1)/2 \approx 0.158$.
>
> (b) Constant step size: $\frac{R^2 + G^2k\alpha^2}{2k\alpha} = \frac{12.5 + 10\cdot 100\cdot 0.0049}{2\cdot 100\cdot 0.07} = \frac{17.4}{14} \approx 1.243$, with limit $G^2\alpha/2 = 10(0.07)/2 = 0.35$.
>
> The observed gaps ($0.0330$ and $0.1500$) are far below the $k = 100$ bounds and also below the limits. The bounds are worst-case over all functions with these $R$ and $G$; a particular function is usually much kinder. Note also that the constant step size $0.07$ produced a larger gap than the constant step length $0.1$ here: with step size $0.07$ the actual step lengths are $0.07\|g\|$, between $0.157$ and $0.221$ for this function, so its zig-zag near the optimum is coarser.

> **Solution 1.12**
>
> (a) From the basic inequality (Section 1.7), $\|x^+ - x^\star\|^2 \le \|x - x^\star\|^2 - 2\alpha(f(x) - f^\star) + \alpha^2\|g\|^2 = \|x - x^\star\|^2 - \alpha\big(2(f(x) - f^\star) - \alpha\|g\|^2\big)$. If $0 < \alpha < 2(f(x) - f^\star)/\|g\|^2$, then $\alpha > 0$ and $2(f(x) - f^\star) - \alpha\|g\|^2 > 0$, so the subtracted term is positive and $\|x^+ - x^\star\| < \|x - x^\star\|$. ($g \ne 0$ because $x$ is not optimal.)
>
> (b) Let $\hat x$ be the point of $X^\star$ closest to $x$ (it exists because $X^\star$ is closed, convex and nonempty). Then $\operatorname{dist}(x^+, X^\star) \le \|x^+ - \hat x\| < \|x - \hat x\| = \operatorname{dist}(x, X^\star)$.
>
> (c) The hyperplane is $H = \{y \mid g^T y = \beta\}$ with $\beta = g^T x - (f(x) - f^\star)$. The projection onto $\{g^T y = \beta\}$ is $y = x - \frac{g^T x - \beta}{\|g\|^2}g = x - \frac{f(x) - f^\star}{\|g\|^2}g$, which is exactly the Polyak step.

> **Solution 1.13**
>
> (a) Here $g^{(k)} = \nabla f(x^{(k)}) = Px^{(k)} + q$ and $x^\star = -P^{-1}q$, so $Px^\star + q = 0$ and the error $e^{(k)} = x^{(k)} - x^\star$ satisfies $e^{(k+1)} = e^{(k)} - \alpha P e^{(k)} = (I - \alpha P)e^{(k)}$. Write $e^{(1)}$ in the orthonormal eigenvector basis of $P$ (eigenvalues $\lambda_i > 0$); each component is multiplied by $1 - \alpha\lambda_i$ per step. All components tend to zero for every starting point if and only if $|1 - \alpha\lambda_i| < 1$ for all $i$, i.e. $0 < \alpha\lambda_i < 2$, i.e. $0 < \alpha < 2/\lambda_{\max}$. (If $\alpha \ge 2/\lambda_{\max}$, an error along the top eigenvector does not shrink.)
>
> (b) The asymptotic factor is $\rho(\alpha) = \max_i|1 - \alpha\lambda_i| = \max\{|1 - \alpha\lambda_{\min}|, |1 - \alpha\lambda_{\max}|\}$. Since $\max_i(1 - \alpha\lambda_i) = 1 - \alpha\lambda_{\min}$ and $\max_i(\alpha\lambda_i - 1) = \alpha\lambda_{\max} - 1$, this equals $\max\{1 - \alpha\lambda_{\min},\ \alpha\lambda_{\max} - 1\}$. The first expression decreases and the second increases with $\alpha$, so the maximum is smallest where $1 - \alpha\lambda_{\min} = \alpha\lambda_{\max} - 1$, i.e. $\alpha = 2/(\lambda_{\min} + \lambda_{\max})$, giving $\rho = (\lambda_{\max} - \lambda_{\min})/(\lambda_{\max} + \lambda_{\min})$.
>
> (c) The eigenvalues of $\begin{bmatrix} 3 & 1\\ 1 & 3\end{bmatrix}$ are $2$ and $4$. Convergence for all starts iff $0 < \alpha < 1/2$; the best step is $\alpha = 2/6 = 1/3$, with factor $(4 - 2)/(4 + 2) = 1/3$ per iteration. This is the slides' remark that a constant step converges when $f$ is differentiable and $\alpha$ is small enough.

> **Solution 1.14**
>
> (a) $RG = 10$, so $k = (RG/\epsilon)^2$ gives $10^4$ for $\epsilon = 0.1$, $10^6$ for $\epsilon = 0.01$, and $10^{10}$ for $\epsilon = 10^{-4}$. For $\epsilon = 0.1$ use $\alpha = (R/G)/\sqrt{k} = 0.4/100 = 0.004$.
>
> (b) $10^{10}$ microseconds is $10^4$ seconds, about $2.8$ hours, for a guarantee of four digits on a problem with $RG = 10$.
>
> (c) We need $RG/(2(1 + \sqrt{k})) \le 0.01$, i.e. $1 + \sqrt{k} \ge 500$, $\sqrt{k} \ge 499$, $k \ge 249001$. So in high dimension no span method can guarantee $\epsilon = 0.01$ with fewer than about $2.5 \times 10^5$ iterations, within a factor of about $4$ of the subgradient method's $10^6$.

> **Solution 1.15**
>
> The solution is $x^\star = (2, 1)$. With $a_1 = (1, 1)$, $b_1 = 3$, $\|a_1\|^2 = 2$ and $a_2 = (1, -2)$, $b_2 = 0$, $\|a_2\|^2 = 5$:
>
> Projection 1 (equation 1): $a_1^T x - 3 = -3$, $x = (0, 0) + \tfrac32(1, 1) = (1.5, 1.5)$.
>
> Projection 2 (equation 2): $a_2^T x = 1.5 - 3 = -1.5$, $x = (1.5, 1.5) + 0.3(1, -2) = (1.8, 0.9)$.
>
> Projection 3: $a_1^T x - 3 = -0.3$, $x = (1.8, 0.9) + 0.15(1, 1) = (1.95, 1.05)$.
>
> Projection 4: $a_2^T x = 1.95 - 2.1 = -0.15$, $x = (1.95, 1.05) + 0.03(1, -2) = (1.98, 0.99)$.
>
> Errors after each full cycle: $(-2, -1) \to (-0.2, -0.1) \to (-0.02, -0.01)$, a factor of $0.1$ per cycle. The error obeys $e^+ = (I - a_ia_i^T/\|a_i\|^2)e$, the orthogonal projection onto the line through the origin orthogonal to $a_i$. After a cycle the error lies on the line orthogonal to $a_2$, spanned by $(2, 1)$; projecting a vector of that line onto the line orthogonal to $a_1$ (spanned by $(1, -1)$) and back multiplies its length by $\cos^2\theta$, where $\theta$ is the angle between the lines, equal to the angle between $a_1$ and $a_2$: $\cos^2\theta = (a_1^T a_2)^2/(\|a_1\|^2\|a_2\|^2) = (1 - 2)^2/(2\cdot 5) = 0.1$.

> **Solution 1.16**
>
> Projection onto the product set: minimizing $\sum_j\|w_j - z_j\|^2$ over $w_j \in C_j$ separates into $m$ independent problems, so $P(z_1, \dots, z_m) = (P_{C_1}(z_1), \dots, P_{C_m}(z_m))$. Projection onto the diagonal: minimize $\sum_j\|w - z_j\|^2$ over $w \in \mathbf{R}^n$; setting the gradient $2\sum_j(w - z_j)$ to zero gives $w = \bar z = \frac1m\sum_j z_j$, so $P_D(z) = (\bar z, \dots, \bar z)$. Start from $(x, \dots, x) \in D$. Projecting onto the product gives $(P_{C_1}(x), \dots, P_{C_m}(x))$; projecting that onto $D$ gives $(x^+, \dots, x^+)$ with $x^+ = \frac1m\sum_j P_{C_j}(x)$. Repeating, the $D$-iterates are exactly the parallel-projection iterates. Since the intersection of the product set and $D$ is $\{(z, \dots, z) \mid z \in C\}$, the convergence theory of alternating projections for two sets applies. Picture: for two sets in the plane, draw $x$, its two projections, and the midpoint of the segment joining them; that midpoint is $x^+$.

> **Solution 1.17**
>
> $f(x) = \max\{x_1, x_2, x_3\} + \tfrac12\|x\|^2$ on $\mathbf{R}^4$; $x^\star = (-\tfrac13, -\tfrac13, -\tfrac13, 0)$, $f^\star = -1/6$.
>
> $x^{(1)} = 0$: $f = 0$; all three of $x_1, x_2, x_3$ tie at $0$, the first index is $1$, so $g^{(1)} = e_1$ and $x^{(2)} = (-0.5, 0, 0, 0)$.
>
> $x^{(2)}$: $\max\{x_1, x_2, x_3\} = 0$ (first attained at index 2), $f = 0 + \tfrac12(0.25) = 0.125$; $g^{(2)} = e_2 + x^{(2)} = (-0.5, 1, 0, 0)$, so $x^{(3)} = (-0.5, 0, 0, 0) - 0.5(-0.5, 1, 0, 0) = (-0.25, -0.5, 0, 0)$.
>
> $x^{(3)}$: maximum $0$ (index 3), $f = \tfrac12(0.0625 + 0.25) = 0.15625$.
>
> So $f_{\mathrm{best}}^{(3)} = 0$ and the gap is $1/6 \approx 0.1667$. With $R = 1/(\lambda\sqrt{k}) = 1/\sqrt3 \approx 0.5774$ and $G = 1 + 1/\sqrt3 \approx 1.5774$: $RG/(2(1 + \sqrt3)) = \frac{(1/\sqrt3)(1 + \sqrt3)/\sqrt3}{2(1 + \sqrt3)} = \frac{1}{6}$, exactly the observed gap, and the upper bound $RG/\sqrt{k} \approx 0.5258$ is larger, as it must be.

> **Solution 1.18**
>
> (a) By definition $f^\ast(v) = \sup_y(v^T y - f(y)) \ge v^T x - f(x)$ for every $x$, which rearranges to $v^T x \le f(x) + f^\ast(v)$. Equality means $v^T x - f(x) = \sup_y(v^T y - f(y))$, i.e. $v^T x - f(x) \ge v^T y - f(y)$ for all $y$, i.e. $f(y) \ge f(x) + v^T(y - x)$ for all $y$, which is the definition of $v \in \partial f(x)$.
>
> (b) For $f(x) = |x|$: if $|v| \le 1$ then $vx - |x| \le |v||x| - |x| \le 0$, with value $0$ at $x = 0$, so $f^\ast(v) = 0$; if $|v| > 1$, taking $x = t\operatorname{sign}(v)$ gives $(|v| - 1)t \to \infty$, so $f^\ast(v) = +\infty$. Young's inequality reads $vx \le |x|$ for $|v| \le 1$ (true) and is trivial otherwise. Equality $vx = |x|$ with $|v| \le 1$ holds exactly when $x > 0, v = 1$, or $x < 0, v = -1$, or $x = 0$ and $v \in [-1, 1]$, which is precisely $v \in \partial|x|$. Finally $f^\ast$ is the indicator of $[-1, 1]$ (zero inside, $+\infty$ outside), whose subdifferential is $\{0\}$ for $|v| < 1$, $[0, \infty)$ at $v = 1$ and $(-\infty, 0]$ at $v = -1$. So $x \in \partial f^\ast(v)$ means: $x = 0$ if $|v| < 1$, $x \ge 0$ if $v = 1$, $x \le 0$ if $v = -1$, the same pairs $(x, v)$ as before.

> **Solution 1.19**
>
> (a) $Ax - b = (1, 0, 1) - (1, 2, 0) = (0, -2, 1)$ and $A^T(Ax - b) = (0 + 0 + 1,\ 0 - 4 + 1) = (1, -3)$. Since $x_1 = 1 > 0$ and $x_2 = 0$, $\lambda\,\partial\|x\|_1 = \{(1, s) \mid -1 \le s \le 1\}$, so $\partial f(x) = \{(2, -3 + s) \mid -1 \le s \le 1\} = \{2\} \times [-4, -2]$. Zero is not in it (the first entry is always $2$), so $x$ is not optimal.
>
> (b) With $\operatorname{sign}(0) = 0$, $g = (2, -3)$ and $x^+ = (1, 0) - 0.1(2, -3) = (0.8, 0.3)$. Before: $f = \tfrac12(0 + 4 + 1) + 1 = 3.5$. After: $Ax^+ - b = (0.8, 0.6, 1.1) - (1, 2, 0) = (-0.2, -1.4, 1.1)$, so $f = \tfrac12(0.04 + 1.96 + 1.21) + (0.8 + 0.3) = 1.605 + 1.1 = 2.705$. (A decrease here, though the method does not guarantee one.)
>
> (c) Computing $Ax - b$ and then $A^T(Ax - b)$ costs about $2mn$ multiplications each way, $O(mn)$ in total; adding $\lambda\operatorname{sign}(x)$ and updating $x$ cost $O(n)$. So one step costs $O(mn)$.

## 1.14 Summary

Subgradients rescue the most useful property of gradients for convex functions, the global linear lower bound, at points where the gradient does not exist. A vector $g$ is a subgradient of $f$ at $x$ if $f(y) \ge f(x) + g^T(y - x)$ for all $y$; the set of them, $\partial f(x)$, is closed and convex, nonempty and bounded at interior points of the domain, and equal to $\{\nabla f(x)\}$ exactly where a convex function is differentiable. A small calculus (scaling, sums, affine maps, maxima, suprema, partial minimization, composition, norms) produces subgradients of all the functions in this course, and $0 \in \partial f(x^\star)$ characterizes minimizers, from quantiles to the sparsity threshold $\lambda_{\max} = \|\nabla f(0)\|_\infty$ of $\ell_1$ regularization.

The subgradient method $x^{(k+1)} = x^{(k)} - \alpha_k g^{(k)}$ is not a descent method, but it decreases the distance to the optimal set when steps are small, and the basic inequality turns that into a complete convergence theory. It is simple, cheap per iteration, and slow: $O(1/\epsilon^2)$ iterations in the worst case, with no reliable stopping criterion. Polyak's step size uses $f^\star$ to choose the best step, makes the method Fejér monotone, and, for feasibility problems, becomes the classical alternating projections algorithm. Finally, the resisting-oracle construction shows that no method using only the span of past subgradients can beat the $RG/\sqrt{k}$ rate in high dimension, so the slowness is a property of the problem class, not of the method.

- Definition: $g \in \partial f(x)$ iff $f(y) \ge f(x) + g^T(y - x)$ for all $y$; optimality iff $0 \in \partial f(x^\star)$.
- Maximum rule: a gradient (subgradient) of any active function is a subgradient of the maximum; the subdifferential is the convex hull of active gradients.
- Basic inequality: $\|x^{(k+1)} - x^\star\|^2 \le \|x^{(k)} - x^\star\|^2 - 2\alpha_k(f(x^{(k)}) - f^\star) + \alpha_k^2\|g^{(k)}\|^2$.
- Master bound: $f_{\mathrm{best}}^{(k)} - f^\star \le (R^2 + G^2\sum\alpha_i^2)/(2\sum\alpha_i)$; constant step size gives $G^2\alpha/2$, constant step length $G\gamma/2$, diminishing rules give convergence.
- Best fixed horizon: $\alpha = (R/G)/\sqrt{k}$ gives $RG/\sqrt{k}$, so $k = (RG/\epsilon)^2$ iterations.
- Polyak's step $\alpha_k = (f(x^{(k)}) - f^\star)/\|g^{(k)}\|^2$; with $f^\star$ unknown, replace $f^\star$ by $f_{\mathrm{best}}^{(k)} - \gamma_k$.
- Alternating projections = subgradient method with Polyak's step on $\max_j\operatorname{dist}(x, C_j)$.
- Lower bound: $f_{\mathrm{best}}^{(k)} - f^\star \ge RG/(2(1 + \sqrt{k}))$ for span methods when $n \ge k$.
- Coordinate-wise descent can stall on nonsmooth functions, but works when the nonsmooth part is separable, as in $\ell_1$-regularized least squares.

## Sources

Course materials (Stanford EE364b, Convex Optimization II, [course website](https://web.stanford.edu/class/ee364b/)):

- *Subgradient Methods*, lecture slides (EE364b, Stanford University, updated April 7, 2022): the subgradient method and best-point tracking; the four step-size rules; assumptions; convergence results and proof; stopping criterion and the $(RG/\epsilon)^2$ iteration count; piecewise-linear example ($n = 20$, $m = 100$); Polyak's step size with known and estimated $f^\star$; convex feasibility, alternating projections and PSD matrix completion; heavy ball, filtered subgradient and CFM speedups; subgradient oracle, worst-case function, resisting oracle and lower bound. Used in Sections 1.6–1.10 and 1.12.
- *EE364b Exercises*, Section 1 (Subgradients), Problems 1.1–1.14: subgradient computations, non-subdifferentiable functions, quasigradients, quantiles, subgradient KKT conditions, $\ell_1$ optimality and $\lambda_{\max}$, coordinate-wise descent, conjugacy, unique subgradients, subdifferential computations, autodifferentiation and gradients of expectations. Problem 2.1 supplies the definition of the subdifferential. Used in Sections 1.2–1.5 and 1.11.
- *EE364b Exercises*, Section 3, Problems 3.1–3.9 and 3.14: subgradient method on a quadratic, parallel and asynchronous alternating projections, matrix norm approximation, linear equations, step sizes that move closer to the optimal set, inequality-form SDP, LP feasibility (factorization caching, over-projection), total-variation in-painting, and subgradient methods for the lasso. Used in Sections 1.9–1.11.
- Exercises 1–9, 12, 13, 15, 16, 18 and 19 are adapted from the problems named in each exercise; Exercises 10, 11, 14 and 17 are original. All worked examples use original numbers; the $20 \times 100$ test instance of Section 1.7 and the asynchronous-projection counterexample of Section 1.10 are author-built.

Supplementary references (standard results quoted without proof: existence of subgradients, the max formula for directional derivatives, the sum rule and Danskin's theorem for the full subdifferential):

- R. T. Rockafellar, *Convex Analysis*, Princeton University Press, 1970 (supplementary).
- Y. Nesterov, *Introductory Lectures on Convex Optimization: A Basic Course*, Kluwer, 2004, for the general form of the lower-bound construction (supplementary).
- B. T. Polyak, *Introduction to Optimization*, Optimization Software, 1987, for the step size that bears his name (supplementary).
- The CFM direction is cited on the slides as Camerini, Fratta and Maffioli (1975).
