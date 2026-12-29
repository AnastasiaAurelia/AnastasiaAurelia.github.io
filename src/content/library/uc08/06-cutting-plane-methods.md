## 6.1 Finding a point you can only ask about

Imagine a game. Somewhere inside a square of side 4 there is a hidden point. You may name any point you like, and an assistant who knows where the hidden point is will answer with a straight line through (or near) the point you named, together with the promise "the hidden point is on *this* side of the line". You are charged for every question. How should you choose your questions so that, after a fixed number of answers, you know the location of the hidden point as precisely as possible?

That game is exactly the situation of this chapter. In the subgradient methods of Chapters 1–4, every evaluation of a subgradient $g \in \partial f(x)$ was turned into a *step*: move from $x$ in the direction $-g$ and forget the past. But a subgradient carries a different kind of information as well. From the subgradient inequality $f(z) \ge f(x) + g^T(z - x)$, every point $z$ with $g^T(z - x) > 0$ has $f(z) > f(x)$, so no minimizer lies there. One subgradient evaluation rules out an entire half-space. The EE364b slides put it as "get one bit of info (on location of $x^\star$) by evaluating $g$" (EE364b, *Localization and Cutting-Plane Methods*, slide 5).

**Localization methods**, also called **cutting-plane methods**, take this view seriously. They keep a record of every half-space that has been ruled out. The points not yet ruled out form a set, the *localization set*, which is known to contain the answer and which shrinks at every step. The art lies in choosing where to ask next, and the four classical answers (the center of gravity, the center of the maximum-volume inscribed ellipsoid, the Chebyshev center and the analytic center) are the subject of Sections 6.6–6.9.

Why learn a second family of methods for the same nondifferentiable problems? Boyd and Vandenberghe's notes list the reasons, and they are worth keeping in mind throughout:

- Like subgradient methods, cutting-plane methods need only a subgradient of the objective or of one constraint per step, so they handle nondifferentiable convex problems directly, and also quasiconvex ones.
- They usually need more memory and more computation per step than a subgradient method, but they can need *far fewer* steps, both in theory and in practice: the iteration counts we will prove grow like $n\log(R/r)$ instead of like $(RG/\epsilon)^2$.
- They do not need to evaluate all the constraint functions at every step, which makes them useful when there are very many constraints.
- They can exploit problem structure, and they are a standard tool for decomposing a large problem into smaller pieces that are solved separately (Chapter 8 uses them this way).

Compared with interior-point methods, cutting-plane methods are usually slower on problems an interior-point method can handle at all. Their territory is the problem whose objective or constraints are available only through an *oracle*: a black box that, when asked about a point, returns a value and a subgradient and nothing else.

## 6.2 Cutting-plane oracles

### The target set and the oracle

The goal is to find a point in a convex set $X \subseteq \mathbf{R}^n$, called the **target set**, or to decide that $X$ is empty. For an optimization problem, $X$ is the set of optimal points, or the set of $\epsilon$-suboptimal points if we are content with accuracy $\epsilon$. We are not given a formula for $X$. Our only access to it is through a **cutting-plane oracle**. When we *query* the oracle at a point $x \in \mathbf{R}^n$, it does one of two things:

- it announces that $x \in X$, and we are done; or
- it returns a vector $a \neq 0$ and a number $b$ such that

$$
a^Tz \le b \quad\text{for all } z \in X, \qquad a^Tx \ge b .
$$

The pair $(a, b)$ describes a hyperplane $\{z \mid a^Tz = b\}$ that *separates* $x$ from $X$: the whole target set lies in the closed half-space $\{z \mid a^Tz \le b\}$, and $x$ lies in the opposite closed half-space. The inequality $a^Tz \le b$ is called a **cutting-plane**, or simply a **cut**, because it "cuts off" the open half-space $\{z \mid a^Tz > b\}$ from our search: no point there can be in $X$.

<!-- visual:f6-1 -->

Two remarks on the definition. First, multiplying $a$ and $b$ by the same positive number describes the same half-space, so we may assume $\|a\|_2 = 1$ whenever that is convenient. Second, both inequalities matter. A valid inequality $a^Tz \le b$ for $X$ that the query point already *satisfies strictly*, $a^Tx < b$, says nothing about $x$: it does not separate, and it is not a cut at $x$.

### Neutral and deep cuts

The second inequality $a^Tx \ge b$ allows two cases.

- If $a^Tx = b$, the query point lies *on* the cutting hyperplane. The cut is called a **neutral cut**.
- If $a^Tx > b$, the query point lies in the *interior* of the half-space being removed. The cut is called a **deep cut**.

For the same normal vector $a$, a deep cut is more informative than a neutral one: the removed set $\{z \mid a^Tz > b\}$ grows as $b$ decreases, so the smaller $b$ is, the more we learn. A neutral cut through $x$ with normal $a$ removes $\{z \mid a^Tz > a^Tx\}$; a deep cut with the same normal removes that set and also the slab $\{z \mid b < a^Tz \le a^Tx\}$. The figure above shows both situations for the same target set and query point: on the left the boundary of the removed half-space passes through $x$, on the right it has been pushed past $x$ towards $X$.

The analogy with the game of Section 6.1 is close but not perfect. In the game the hidden point is a single point; here $X$ may be a whole convex set, and the oracle's line need only keep all of $X$ on one side. And in the game an honest assistant might draw the most helpful line; a cutting-plane oracle promises nothing about *which* separating hyperplane it returns. All our guarantees will have to hold for the worst cut the oracle could return.

> **Worked example 6.1: an oracle for a disk**
>
> Let $X = \{z \in \mathbf{R}^2 \mid \|z\|_2 \le 1\}$, the unit disk, and query $x = (3, 4)$. Since $\|x\|_2 = 5 > 1$, $x \notin X$. A natural oracle returns the unit vector pointing from the center towards $x$, $a = x/\|x\|_2 = (0.6, 0.8)$.
>
> Every $z \in X$ satisfies $a^Tz \le \|a\|_2\|z\|_2 \le 1$ by the Cauchy–Schwarz inequality, so $a^Tz \le 1$ is valid for $X$. At the query point $a^Tx = 0.6\cdot 3 + 0.8\cdot 4 = 5 > 1$, so $0.6z_1 + 0.8z_2 \le 1$ is a **deep** cut.
>
> The weaker inequality $0.6z_1 + 0.8z_2 \le 5$ is also valid for $X$ (since $1 \le 5$), and $a^Tx = 5$ equals the right-hand side, so it is a **neutral** cut. The deep cut removes the strip $1 < 0.6z_1 + 0.8z_2 \le 5$ in addition to everything the neutral cut removes.
>
> Finally, $0.6z_1 + 0.8z_2 \le 6$ is valid for $X$ but $a^Tx = 5 < 6$: it does not separate $x$ from $X$ and is not a cut at $x$.

## 6.3 Finding cutting-planes

Cutting-plane oracles are not exotic. For every standard convex problem, one subgradient evaluation produces one. We take the target set $X$ to be the optimal set, so the oracle must either certify that the query point is optimal or return a hyperplane separating it from all optimal points. Equality constraints can be included without difficulty; we leave them out to keep the formulas short, as the notes do.

### Unconstrained minimization: the neutral objective cut

Consider

$$
\text{minimize } f_0(x)
$$

with $f_0 : \mathbf{R}^n \to \mathbf{R}$ convex. At a query point $x$, compute a subgradient $g \in \partial f_0(x)$. (If $f_0$ is differentiable at $x$, the only choice is $g = \nabla f_0(x)$.)

> **Theorem 6.1 (a subgradient gives a cut)**
>
> Let $f_0$ be convex and $g \in \partial f_0(x)$. If $g = 0$, then $x$ minimizes $f_0$. If $g \neq 0$, then
>
> $\displaystyle g^T(z - x) \le 0$
>
> holds for every minimizer $z$ of $f_0$, and it holds with equality at $z = x$. So it is a neutral cutting-plane at $x$, with $a = g$ and $b = g^Tx$.

**Proof.** The subgradient inequality says $f_0(z) \ge f_0(x) + g^T(z - x)$ for every $z$. If $g = 0$ this reads $f_0(z) \ge f_0(x)$ for every $z$, so $x$ is a minimizer. If $g \ne 0$, take any $z$ with $g^T(z - x) > 0$. Then $f_0(z) \ge f_0(x) + g^T(z - x) > f_0(x)$, so $z$ is strictly worse than $x$ and cannot be a minimizer. Contrapositively, every minimizer $z$ satisfies $g^T(z - x) \le 0$. At $z = x$ the left side is $g^T0 = 0$, so the cut is neutral. ∎

The interpretation is the one we began with: the half-space $\{z \mid g^T(z - x) > 0\}$ consists of points that are all worse than $x$, so they can be discarded. Notice that the cut says nothing about points *in* the kept half-space: many of them are worse than $x$ too. The cut is conservative, not tight.

### Unconstrained minimization: the deep objective cut

Suppose we also know a number $\bar f$ with

$$
f_0(x) > \bar f \ge f^\star ,
$$

where $f^\star = \inf_z f_0(z)$. In an algorithm, $\bar f$ is typically the smallest objective value seen so far, which is at least $f^\star$ because it is the value at some actual point. Every optimal point $x^\star$ then satisfies

$$
\bar f \ge f^\star = f_0(x^\star) \ge f_0(x) + g^T(x^\star - x),
$$

so every optimal point satisfies

$$
g^T(z - x) + f_0(x) - \bar f \le 0 .
$$

At $z = x$ the left side equals $f_0(x) - \bar f > 0$, so $x$ violates the inequality strictly: this is a **deep cut**. In the form $a^Tz \le b$ it has $a = g$ and $b = g^Tx - (f_0(x) - \bar f)$, which is smaller than the neutral cut's $b = g^Tx$ by exactly the amount $f_0(x) - \bar f$ by which $x$ is known to be worse than the best value available. The more we know, the deeper we cut.

### Quasiconvex objectives

If $f_0$ is only quasiconvex, we use a *quasigradient* instead (Chapter 1, Section 1.2): a nonzero $g$ such that $g^T(z - x) \ge 0$ implies $f_0(z) \ge f_0(x)$. Then the half-space $\{z \mid g^T(z - x) > 0\}$ contains no point better than $x$, and $g^T(z - x) \le 0$ is a cut "essentially by definition", as the notes say. This is one place where cutting-plane methods go beyond the subgradient method, whose convergence proof needs the full subgradient inequality.

> **Worked example 6.2: cuts for a piecewise-linear function (the running example)**
>
> Throughout this chapter we use the function
>
> $\displaystyle f(x) = \max\{\,x_1 + x_2,\; -2x_1 + x_2 + 1,\; x_1 - 2x_2 + 2\,\}$
>
> on $\mathbf{R}^2$. Its three gradients $a_1 = (1, 1)$, $a_2 = (-2, 1)$, $a_3 = (1, -2)$ add up to zero, so $0 = \frac13a_1 + \frac13a_2 + \frac13a_3$ is in the convex hull of the gradients of the active pieces at any point where all three are active. Setting the three pieces equal: $x_1 + x_2 = -2x_1 + x_2 + 1$ gives $x_1 = \frac13$, and $x_1 + x_2 = x_1 - 2x_2 + 2$ gives $x_2 = \frac23$. So $x^\star = (\frac13, \frac23)$ is the minimizer (the subdifferential there contains 0) and $f^\star = \frac13 + \frac23 = 1$.
>
> Query $x = (2, 1)$. The three pieces equal $3$, $-2$ and $2$, so the first piece is the only active one, $f(x) = 3$ and $g = (1, 1)$. The neutral cut is
>
> $\displaystyle (z_1 - 2) + (z_2 - 1) \le 0 \quad\Longleftrightarrow\quad z_1 + z_2 \le 3 .$
>
> Suppose an earlier query found the value $\bar f = 1.5$. The deep cut is $(z_1 + z_2 - 3) + 3 - 1.5 \le 0$, that is $z_1 + z_2 \le 1.5$. At $x$ we have $z_1 + z_2 = 3 > 1.5$, so it is indeed deep. Sanity check: $x^\star$ has $x^\star_1 + x^\star_2 = 1$, which satisfies both cuts, as it must.

### The feasibility problem

Now consider

$$
\begin{aligned}
&\text{find} && x\\
&\text{subject to} && f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with every $f_i$ convex. The target set $X$ is the feasible set. If the query point $x$ satisfies all $m$ constraints, it is in $X$ and we stop. Otherwise there is an index $j$ with $f_j(x) > 0$. Take $g_j \in \partial f_j(x)$. For every $z$,

$$
f_j(z) \ge f_j(x) + g_j^T(z - x),
$$

so if $f_j(x) + g_j^T(z - x) > 0$ then $f_j(z) > 0$ and $z$ violates constraint $j$ as well. Every feasible $z$ therefore satisfies

$$
f_j(x) + g_j^T(z - x) \le 0 .
$$

At $z = x$ the left side is $f_j(x) > 0$: this is a **deep cut**, automatically. Geometrically, the cut replaces the convex set $\{z \mid f_j(z) \le 0\}$ by the half-space bounded by the tangent plane of the linearization of $f_j$ at $x$, and that half-space contains the set. When several constraints are violated at $x$, each of them yields a cut; Section 6.11 uses all of them at once.

### The inequality constrained problem

Combining the two cases handles

$$
\begin{aligned}
&\text{minimize} && f_0(x)\\
&\text{subject to} && f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with $f_0, \ldots, f_m$ convex and $X$ the optimal set. At a query point $x$:

- If $x$ is infeasible, with $f_j(x) > 0$, use the **feasibility cut** $f_j(x) + g_j^T(z - x) \le 0$, $g_j \in \partial f_j(x)$. Every optimal point is feasible, so it satisfies constraint $j$ and hence this inequality. The cut is deep.
- If $x$ is feasible, compute $g_0 \in \partial f_0(x)$. If $g_0 = 0$, then $x$ minimizes $f_0$ over all of $\mathbf{R}^n$ and is feasible, so it is optimal. Otherwise use the **objective cut** $g_0^T(z - x) \le 0$, which is neutral. The removed points all have $f_0(z) > f_0(x)$, and since $x$ is feasible with value $f_0(x)$, none of them can be optimal.
- If, in addition, we keep track of $f_{\mathrm{best}}$, the smallest objective value among the *feasible* points found so far, we may use the **deep objective cut** $g_0^T(z - x) + f_0(x) - f_{\mathrm{best}} \le 0$. When $x$ itself is the best feasible point so far, $f_{\mathrm{best}} = f_0(x)$ and this reduces to the neutral cut.

The word "feasible" in the definition of $f_{\mathrm{best}}$ matters: an infeasible point may have a small objective value that is below $p^\star$, and using it would cut off the optimal set.

> **Worked example 6.3: feasibility and objective cuts**
>
> Minimize $f_0(x) = (x_1 - 2)^2 + (x_2 - 1)^2$ subject to $f_1(x) = x_1^2 + x_2^2 - 1 \le 0$. The solution is the point of the unit disk closest to $(2, 1)$, namely $x^\star = (2, 1)/\sqrt5 \approx (0.8944, 0.4472)$, with $p^\star = (\sqrt5 - 1)^2 = 6 - 2\sqrt5 \approx 1.5279$.
>
> *Infeasible query* $x = (1, 1)$: $f_1(x) = 1 > 0$ and $\nabla f_1(x) = (2, 2)$. The feasibility cut is $1 + 2(z_1 - 1) + 2(z_2 - 1) \le 0$, i.e. $z_1 + z_2 \le 1.5$. At $x$, $z_1 + z_2 = 2 > 1.5$ (deep), and at $x^\star$, $3/\sqrt5 \approx 1.3416 \le 1.5$ (valid).
>
> *Feasible query* $x = (0.6, 0)$: $f_1(x) = -0.64 \le 0$, $f_0(x) = 1.96 + 1 = 2.96$ and $\nabla f_0(x) = (2(0.6 - 2), 2(0 - 1)) = (-2.8, -2)$. The neutral objective cut is $-2.8(z_1 - 0.6) - 2z_2 \le 0$, i.e. $2.8z_1 + 2z_2 \ge 1.68$.
>
> Suppose the feasible point $(0.6, 0.8)$ was queried earlier, with $f_0 = 1.96 + 0.04 = 2$; then $f_{\mathrm{best}} = 2$. The deep objective cut is $-2.8z_1 + 1.68 - 2z_2 + 2.96 - 2 \le 0$, i.e. $2.8z_1 + 2z_2 \ge 2.64$. At $x$ the left side is $1.68 < 2.64$ (deep), and at $x^\star$ it is $2.8(0.8944) + 2(0.4472) \approx 3.3988 \ge 2.64$ (valid).

## 6.4 The localization algorithm

### Localization polyhedra

We start with an initial set of linear inequalities $Cz \preceq d$, with $C \in \mathbf{R}^{q \times n}$, that every point of $X$ is known to satisfy (the symbol $\preceq$ means componentwise $\le$). A common choice is a box, $-R \le z_i \le R$ for $i = 1, \ldots, n$, with $R$ large enough that $X$ is inside. At the start we know only

$$
X \subseteq P_0 = \{z \mid Cz \preceq d\}.
$$

Suppose we have queried the oracle at $x^{(1)}, \ldots, x^{(k)}$ and none was announced to be in $X$. Then we hold $k$ cuts $a_i^Tz \le b_i$, $i = 1, \ldots, k$, each valid for every point of $X$. Therefore

$$
X \subseteq P_k = \{z \mid Cz \preceq d,\ a_i^Tz \le b_i,\ i = 1, \ldots, k\}.
$$

The polyhedron $P_k$ is the **localization polyhedron**: it is everything we know, after $k$ answers, about where the target set can be. We have *localized* $X$ to within $P_k$, and there is no point in querying outside it.

### The basic algorithm

The notes call the following the basic conceptual cutting-plane, or localization, algorithm:

```
given an initial polyhedron P0 = {z | Cz <= d} known to contain X
k := 0
repeat
    choose a point x(k+1) in P_k
    query the cutting-plane oracle at x(k+1)
    if the oracle says x(k+1) is in X, quit
    else add the new cut:  P_{k+1} := P_k  intersected with  {z | a_{k+1}^T z <= b_{k+1}}
    if P_{k+1} is empty, quit
    k := k + 1
```

Two exits are possible. Either we find a point of $X$, or the localization polyhedron becomes empty, which *proves* that $X$ is empty: every point of $X$ would have to lie in $P_{k+1} = \emptyset$.

If every query point is chosen in the **interior** of $P_k$, the polyhedra strictly decrease,

$$
P_0 \supsetneq P_1 \supsetneq \cdots \supsetneq P_k \supseteq X ,
$$

because $x^{(j+1)}$ is an interior point of $P_j$ but lies outside $P_{j+1}$ (deep cut) or on its boundary (neutral cut), and a boundary point of $P_{j+1}$ is not an interior point of it. So every answer teaches us something new. The algorithm is called *conceptual* because the crucial step, "choose a point in $P_k$", has not been specified. The rest of this section asks what a good choice looks like, and Sections 6.5–6.9 give the specific answers.

### Measuring uncertainty

How big is $P_k$? The notes suggest two scalar measures.

The **diameter** of $P_k$, which we take to mean the diameter $\delta$ of the smallest ball containing it, $\{\hat x + u \mid \|u\|_2 \le \delta/2\}$ (for a set that is not a ball this can exceed the largest distance between two of its points, but it is the number that matters here): every target point is then within distance $\delta/2$ of $\hat x$. Progress in one step is the reduction of the diameter.

The **volume** $\operatorname{vol}(P_k)$ (area in the plane, length on a line). Progress in step $k$ is measured by the fractional decrease

$$
\frac{\operatorname{vol}(P_{k+1})}{\operatorname{vol}(P_k)} .
$$

The volume ratio has a property the diameter lacks: it is **affine invariant**. If we change coordinates by $y = Tz + c$ with $T \in \mathbf{R}^{n \times n}$ nonsingular, every volume is multiplied by the same factor $|\det T|$ (the change-of-variables formula), so

$$
\frac{\operatorname{vol}(TP_{k+1} + c)}{\operatorname{vol}(TP_k + c)} = \frac{|\det T|\operatorname{vol}(P_{k+1})}{|\det T|\operatorname{vol}(P_k)} = \frac{\operatorname{vol}(P_{k+1})}{\operatorname{vol}(P_k)} .
$$

A stretched square has a different diameter ratio after a cut than the original square, but the same volume ratio. This is why the methods with the best guarantees are measured, and often designed, through volume.

The **logarithm** of the volume has an information-theoretic meaning. To name a point of $P_k$ to accuracy $\epsilon$, cover $P_k$ by $N \approx \operatorname{vol}(P_k)/(a_n\epsilon^n)$ balls of radius $\epsilon$, where $a_n$ depends only on the dimension, and give the index of a ball. That takes $\lceil\log_2 N\rceil$ bits, which is $\log_2\operatorname{vol}(P_k)$ plus a constant depending on $n$ and $\epsilon$. So $\log_2\bigl(\operatorname{vol}(P_k)/\operatorname{vol}(P_{k+1})\bigr)$ is the number of bits of uncertainty removed by the $(k+1)$st answer. A step that halves the volume yields exactly one bit.

### How volume reduction gives an iteration bound

Volume arguments turn a per-step guarantee into a global iteration count.

> **Theorem 6.2 (iteration bound from guaranteed volume reduction)**
>
> Suppose $P_0$ is contained in a Euclidean ball $B_R$ of radius $R$, the target set $X$ contains a Euclidean ball $B_r$ of radius $r > 0$, and the query rule guarantees $\operatorname{vol}(P_{k+1}) \le \gamma\operatorname{vol}(P_k)$ for some $\gamma < 1$ whenever the query point is not in $X$. If none of $x^{(1)}, \ldots, x^{(k)}$ is in $X$, then
>
> $\displaystyle k \le \frac{n\log(R/r)}{\log(1/\gamma)} .$
>
> Consequently a point of $X$ is found within $\lfloor n\log(R/r)/\log(1/\gamma)\rfloor + 1$ queries.

**Proof.** If none of the first $k$ query points is in $X$, all $k$ answers were valid cuts, so $B_r \subseteq X \subseteq P_k$. Applying the volume guarantee $k$ times and then $P_0 \subseteq B_R$:

$$
\operatorname{vol}(B_r) \le \operatorname{vol}(P_k) \le \gamma^k\operatorname{vol}(P_0) \le \gamma^k\operatorname{vol}(B_R).
$$

The volume of a ball of radius $\rho$ in $\mathbf{R}^n$ is $\alpha_n\rho^n$, where $\alpha_n$ is the volume of the unit ball. Dividing by $\alpha_n$ gives $r^n \le \gamma^kR^n$. Taking logarithms (all quantities are positive, and $\log$ is increasing): $n\log r \le k\log\gamma + n\log R$, that is $k\log(1/\gamma) \le n\log(R/r)$. Since $\log(1/\gamma) > 0$, divide by it. The last sentence follows because $k$ must be an integer. ∎

Three things are worth noticing. The bound grows only *linearly* in the dimension $n$ and *logarithmically* in the ratio $R/r$ of initial to final uncertainty. The constant $\gamma$ is the only property of the query rule that enters. And the theorem needs $X$ to contain a ball. An optimal set is often a single point, but the set of $\epsilon$-suboptimal points contains a ball: if $f_0$ is Lipschitz with constant $G$ and the ball of radius $\epsilon/G$ around $x^\star$ lies in $P_0$, then every point of that ball has $f_0(z) \le f^\star + G\|z - x^\star\|_2 \le f^\star + \epsilon$. Taking $X$ to be the $\epsilon$-suboptimal set, the theorem bounds the number of steps until some query point is $\epsilon$-suboptimal, with $r = \epsilon/G$. The oracle does not need to know $\epsilon$: whenever a query point $x$ is *not* $\epsilon$-suboptimal, every $\epsilon$-suboptimal $z$ has $f_0(z) < f_0(x)$, so the ordinary objective cut through $x$ is a valid cut for the $\epsilon$-suboptimal set.

### Choosing the query point

The guarantee $\gamma$ depends entirely on where we query. When we choose $x^{(k+1)}$ we do not know which cut the oracle will return; we know only that $x^{(k+1)}$ will end up on the removed side or on the boundary. If the query point sits near the edge of $P_k$, an unlucky cut might remove only a sliver. If it sits deep inside, every cut through it removes a substantial part. That is the whole idea behind the four specific methods: **query at some kind of center of $P_k$**.

To make this precise we look at the worst case. A deep cut removes more than the neutral cut with the same normal, so for a worst-case analysis we may assume the cut is neutral, of the form $a^T(z - x^{(k+1)}) \le 0$. Define the volume fraction kept by such a cut,

$$
\rho(a) = \frac{\operatorname{vol}\bigl(P_k \cap \{z \mid a^T(z - x^{(k+1)}) \le 0\}\bigr)}{\operatorname{vol}(P_k)}, \qquad a \neq 0 .
$$

<!-- visual:f6-2 -->

The figure shows a triangle with two candidate query points. From a point near a corner, a cut whose kept side faces away from that corner keeps 96% of the area, while the opposite cut keeps only 4%. From the centroid, every cut keeps between 44% and 56%. Since we cannot choose the cut, the central point is far better: its worst case is far smaller.

> **Theorem 6.3 (no query point can guarantee better than halving)**
>
> For any query point $x^{(k+1)}$ and any polyhedron $P_k$ with nonempty interior, $\rho(ta) = \rho(a)$ for $t > 0$, $\rho(a) + \rho(-a) = 1$, and therefore
>
> $\displaystyle \sup_{a \neq 0}\rho(a) \ge \tfrac12 .$

**Proof.** For $t > 0$ the inequalities $ta^T(z - x^{(k+1)}) \le 0$ and $a^T(z - x^{(k+1)}) \le 0$ describe the same half-space, so $\rho(ta) = \rho(a)$ ($\rho$ is *positive homogeneous* of degree zero). The hyperplane $\{z \mid a^T(z - x^{(k+1)}) = 0\}$ splits $P_k$ into the part kept by the cut with normal $a$ and the part kept by the cut with normal $-a$; these two parts overlap only on the hyperplane, which has zero volume, and together they make up $P_k$. Hence their volumes add up to $\operatorname{vol}(P_k)$, which is $\rho(a) + \rho(-a) = 1$. For any $a$, the larger of $\rho(a)$ and $\rho(-a)$ is at least their average, $\frac12$. So the supremum over all $a$ is at least $\frac12$. ∎

So the best *guaranteed* volume reduction any localization method can have is a factor $\frac12$ per step, one bit per query. On the real line this is achieved by bisection, our next topic. In higher dimensions no rule achieves it for every convex set (Exercise 9 shows a triangle where every point fails), but the center of gravity comes within a constant.

<!-- visual:i6-2 -->

In the interactive figure you can drag the query point around a triangle and rotate the cut. The curve on the right shows $\rho$ for every direction of the normal; its highest point is the worst case $\sup_a\rho(a)$ for the current query point. Try the preset centers: the centroid gives worst case $\frac59 \approx 0.556$, the Chebyshev center $(1 - \frac{\sqrt2}{2}, 1 - \frac{\sqrt2}{2}) \approx (0.293, 0.293)$ gives about $0.657$, and the point $(0.1, 0.1)$ near the right-angle corner gives $0.96$.

> **Worked example 6.4: the worst cut from two query points in a triangle**
>
> Let $P$ be the triangle with vertices $(0, 0)$, $(1, 0)$, $(0, 1)$, of area $\frac12$.
>
> *Query at the centroid* $c = (\frac13, \frac13)$. Take $a = (0, 1)$, so the kept side is $z_2 \le \frac13$. The removed part $z_2 > \frac13$ is the triangle with vertices $(0, \frac13)$, $(\frac23, \frac13)$, $(0, 1)$: legs of length $\frac23$, area $\frac12\cdot\frac23\cdot\frac23 = \frac29$. The kept area is $\frac12 - \frac29 = \frac5{18}$, so $\rho((0, 1)) = \frac{5/18}{1/2} = \frac59$ and $\rho((0, -1)) = \frac49$. Scanning all directions numerically confirms that $\frac49 \le \rho(a) \le \frac59$ for every $a$ at the centroid.
>
> *Query at* $q = (0.1, 0.1)$. Take $a = (-1, -1)$: the kept side is $-(z_1 - 0.1) - (z_2 - 0.1) \le 0$, i.e. $z_1 + z_2 \ge 0.2$. The removed part is the small corner triangle $z_1, z_2 \ge 0$, $z_1 + z_2 < 0.2$, of area $\frac12(0.2)^2 = 0.02$. So $\rho((-1, -1)) = \frac{0.5 - 0.02}{0.5} = 0.96$: this cut removes only 4% of the area. Its opposite keeps 4%, a superb cut, but we cannot count on getting it.
>
> In bits: from the centroid every answer is worth at least $\log_2(9/5) \approx 0.848$ bits; from $q$ the worst answer is worth only $\log_2(1/0.96) \approx 0.059$ bits.

## 6.5 Bisection on the real line

The simplest and most important cutting-plane method lives in one dimension. Take $n = 1$ and a target set that is a single point, $X = \{x^\star\}$. When queried at $x \in \mathbf{R}$, the oracle says either $x^\star \le x$ or $x^\star \ge x$: the target is to the left or to the right. Every cut is neutral. The localization polyhedron is an interval $P_k = [l_k, u_k]$, and the obvious query point is its midpoint.

```
bisection algorithm for one-dimensional search
given an initial interval [l, u] known to contain x*, and a tolerance r > 0
repeat
    x := (l + u)/2
    query the oracle at x
    if the oracle says x* <= x:  u := x
    else (x* >= x):              l := x
until u - l <= 2r
```

Each step replaces the interval by one of its halves, so

$$
u_{k+1} - l_{k+1} = \frac{u_k - l_k}{2}, \qquad u_k - l_k = 2^{-k}(u_0 - l_0).
$$

The volume (length) reduction factor is exactly $\frac12$ every time, the best possible by Theorem 6.3: one bit per query. Write $u_0 - l_0 = 2R$. The stopping test $2^{-k}\cdot 2R \le 2r$ holds as soon as $2^k \ge R/r$, so the algorithm stops after exactly

$$
k = \lceil\log_2(R/r)\rceil
$$

iterations. Since $x^\star$ lies in the final interval of length at most $2r$, the midpoint of that interval is within $r$ of $x^\star$. The number $R/r$ is the ratio of initial to final uncertainty, and bisection pays exactly one query per bit of it.

**Line search by bisection.** To minimize a differentiable convex $f : \mathbf{R} \to \mathbf{R}$, the oracle only needs the sign of $f'(x)$. If $f'(x) < 0$, then $f$ is decreasing at $x$ and (by convexity) every minimizer is to the right; if $f'(x) > 0$, every minimizer is to the left; if $f'(x) = 0$, $x$ is optimal. The EE364b slides write the update as "if $f'(x) < 0$, $l := x$; else $u := x$", which treats $f'(x) = 0$ like the left case; that is harmless, since the optimal $x$ stays in the interval as its right endpoint. For a nondifferentiable $f$ one uses the sign of any subgradient, which is Theorem 6.1 in one dimension.

The algorithm extends easily to deep cuts (the new endpoint is then a point strictly beyond $x$) and to an emptiness check (if the interval becomes empty, $X = \emptyset$); then $\lceil\log_2(R/r)\rceil$ becomes an upper bound on the number of iterations rather than the exact count.

> **Worked example 6.5: a line search by bisection**
>
> Minimize $f(x) = e^x - 3x$ on the initial interval $[0, 4]$. Here $f'(x) = e^x - 3$, so the minimizer is $x^\star = \ln 3 \approx 1.0986$ (unknown to the algorithm). We want accuracy $r = 0.01$. The half-length is $R = 2$, so the algorithm needs $k = \lceil\log_2(2/0.01)\rceil = \lceil\log_2 200\rceil = \lceil 7.64\rceil = 8$ steps.
>
> | $k$ | query $x$ | $f'(x) = e^x - 3$ | new $[l, u]$ |
> |---|---|---|---|
> | 1 | 2 | 4.3891 | [0, 2] |
> | 2 | 1 | −0.2817 | [1, 2] |
> | 3 | 1.5 | 1.4817 | [1, 1.5] |
> | 4 | 1.25 | 0.4903 | [1, 1.25] |
> | 5 | 1.125 | 0.0802 | [1, 1.125] |
> | 6 | 1.0625 | −0.1064 | [1.0625, 1.125] |
> | 7 | 1.09375 | −0.0146 | [1.09375, 1.125] |
> | 8 | 1.109375 | 0.0325 | [1.09375, 1.109375] |
>
> The final interval has length $4/2^8 = 0.015625 \le 2r = 0.02$, so the loop stops. Its midpoint $1.1015625$ is at distance $|1.1015625 - 1.0986123| \approx 0.0030 \le 0.01$ from $x^\star$, as guaranteed. After 7 steps the length was $0.03125 > 0.02$, so 8 steps were really needed.

## 6.6 The center-of-gravity method

### The method

The **center of gravity** (CG) algorithm, also called the *method of central sections*, was one of the first localization methods; the notes credit it to Newman and Levin. It queries at the center of gravity of the current polyhedron, $x^{(k+1)} = \operatorname{cg}(P_k)$, where for a bounded set $C \subseteq \mathbf{R}^n$ with nonempty interior

$$
\operatorname{cg}(C) = \frac{\int_C z\,dz}{\int_C dz} .
$$

The numerator is a vector of integrals, one per coordinate; the denominator is $\operatorname{vol}(C)$. So $\operatorname{cg}(C)$ is the average position of a point chosen uniformly at random from $C$, the balance point of a plate of uniform density cut in the shape of $C$. In one dimension it is the midpoint of the interval, and the CG method *is* bisection.

The center of gravity is affine invariant: for $y = Tz + c$ with $T$ nonsingular, $\operatorname{cg}(TC + c) = T\operatorname{cg}(C) + c$ (Exercise 8). Together with the affine invariance of volume ratios, this makes the whole CG method affine invariant: running it in stretched or sheared coordinates produces the images of the same query points and the same volume ratios.

### The guarantee: Grünbaum's theorem

The reason the CG method is famous is the following result, quoted in the notes and slides.

> **Theorem 6.4 (a hyperplane through the center of gravity splits a convex set fairly)**
>
> Let $C \subseteq \mathbf{R}^n$ be convex, bounded, with nonempty interior, and let $g \ne 0$. Then
>
> $\displaystyle \operatorname{vol}\bigl(C \cap \{z \mid g^T(z - \operatorname{cg}(C)) \le 0\}\bigr) \le \Bigl(1 - \frac1e\Bigr)\operatorname{vol}(C) \approx 0.632\operatorname{vol}(C).$

In words, a hyperplane through the center of gravity divides the volume of a convex set almost equally: the larger piece holds at most $1 - 1/e \approx 63.2\%$, the smaller at least $1/e \approx 36.8\%$, a split of at most about $1.72 : 1$. The bound does not depend on the dimension $n$. The result is known in the literature as Grünbaum's theorem (B. Grünbaum, 1960). The course states it without proof; the standard proof uses the Brunn–Minkowski inequality to show that the worst case is a cone, and it is beyond the scope of this chapter (beyond the course: see the supplementary references). What we can do here is check that the constant cannot be improved, and see it at work in two dimensions.

**The cone is the extreme case.** Let $C$ be a cone in $\mathbf{R}^n$ with apex at height $h$ above a flat base, for example $\{(w, t) \mid w \in \mathbf{R}^{n-1},\ 0 \le t \le h,\ \|w\|_2 \le (h - t)/h\}$. Measure the distance $s = h - t$ from the apex. The cross-section at distance $s$ is a scaled copy of the base with scale $s/h$, so its $(n-1)$-dimensional volume is proportional to $s^{n-1}$. The center of gravity lies on the axis, at the average value of $s$ weighted by the cross-section:

$$
\bar s = \frac{\int_0^h s\cdot s^{n-1}\,ds}{\int_0^h s^{n-1}\,ds} = \frac{h^{n+1}/(n+1)}{h^n/n} = \frac{n}{n+1}h .
$$

The hyperplane through the center of gravity parallel to the base cuts off the sub-cone of points with $s \le \bar s$, which is a copy of $C$ scaled by $\bar s/h = n/(n+1)$, with volume $\bigl(\frac{n}{n+1}\bigr)^n\operatorname{vol}(C)$. The other piece, on the base side, has fraction

$$
1 - \Bigl(\frac{n}{n+1}\Bigr)^n = 1 - \Bigl(1 + \frac1n\Bigr)^{-n} \;\longrightarrow\; 1 - \frac1e \quad (n \to \infty),
$$

because $(1 + 1/n)^n \to e$. The values are $\frac12$ for $n = 1$, $\frac59 \approx 0.556$ for $n = 2$ (a triangle), $\frac{37}{64} \approx 0.578$ for $n = 3$, $0.614$ for $n = 10$ and $0.630$ for $n = 100$. Since $(1 + 1/n)^n$ increases towards $e$, these fractions increase towards $1 - 1/e$, so no constant smaller than $1 - 1/e$ could work for every dimension.

<!-- visual:f6-3 -->

The left panel of the figure plots the kept fraction $\rho$ for every cut through the centroid of the triangle of Worked example 6.4: it oscillates between $\frac49$ and $\frac59$, well inside the guarantee. The right panel plots the cone fractions $1 - (n/(n+1))^n$ against $n$, climbing towards the line $1 - 1/e$.

### Convergence of the CG method

Applying Theorem 6.4 at every step (a deep cut keeps even less) gives

$$
\operatorname{vol}(P_k) \le \Bigl(1 - \frac1e\Bigr)^k\operatorname{vol}(P_0) \approx 0.632^k\operatorname{vol}(P_0).
$$

Theorem 6.2 with $\gamma = 1 - 1/e$ then says that if $P_0$ lies in a ball of radius $R$ and $X$ contains a ball of radius $r$, the number of steps before a point of $X$ is found satisfies

$$
k \le \frac{n\log(R/r)}{-\log(1 - 1/e)} \approx 2.18\,n\log(R/r).
$$

The constant is $1/(-\ln(1 - 1/e)) = 1/0.45868 \approx 2.1802$. In base-2 logarithms, $\log(R/r) = (\ln 2)\log_2(R/r)$ and

$$
k \le \frac{n(\ln 2)\log_2(R/r)}{-\ln(1 - 1/e)} \approx 1.51\,n\log_2(R/r),
$$

since $0.69315/0.45868 \approx 1.5112$. Compare with bisection's exactly $\log_2(R/r)$: the CG method needs at most about $1.51n$ queries per bit of uncertainty reduction. Equivalently, each CG query is worth at least $-\log_2(1 - 1/e) \approx 0.662$ bits.

> **Worked example 6.6: what the CG bound buys**
>
> (a) Let $n = 10$, and suppose $P_0$ lies in a ball of radius $R = 1$ while $X$ contains a ball of radius $r = 10^{-3}$. Then $n\ln(R/r) = 10\ln 1000 = 69.078$, and the CG bound gives $k \le 69.078/0.45868 \approx 150.6$. So some query among the first 151 is in $X$.
>
> (b) Use the CG method to minimize a convex $f$ that is Lipschitz with constant $G$, with $x^\star$ at the center of a box $P_0$ inside a ball of radius $R$, and take $X$ to be the $\epsilon$-suboptimal set, which contains the ball of radius $r = \epsilon/G$ around $x^\star$ (we assume that ball fits in $P_0$). With $n = 10$ and $RG/\epsilon = 10^4$, the bound is $10\ln(10^4)/0.45868 = 92.103/0.45868 \approx 200.8$ queries. The subgradient method's guarantee from Chapter 1 needs $(RG/\epsilon)^2 = 10^8$ iterations for the same accuracy (with $R$ there the distance from the start to $x^\star$, which is at most the $R$ here). Chapter 1's lower bound for first-order methods does not contradict this: it holds only while the number of iterations is at most the dimension, and the CG method uses its whole history.

### The catch

The notes are blunt about the CG method's weakness: computing the center of gravity of a polyhedron in $\mathbf{R}^n$ described by linear inequalities is extremely difficult, harder than the original problem (slide 18). In two or three dimensions it can be done by triangulation, and in the plane there is a clean formula. For a polygon with vertices $(x_i, y_i)$, $i = 1, \ldots, N$, listed counterclockwise (indices taken modulo $N$), the *shoelace* formulas give

$$
A = \frac12\sum_{i=1}^N(x_iy_{i+1} - x_{i+1}y_i), \qquad \operatorname{cg} = \frac{1}{6A}\sum_{i=1}^N(x_i + x_{i+1}, \; y_i + y_{i+1})\,(x_iy_{i+1} - x_{i+1}y_i) .
$$

In high dimensions there are approximate versions; the notes mention the randomized "hit-and-run" algorithm, which samples nearly uniform points of a convex set and averages them, as a route to a practical CG method. As a practical method, though, the CG algorithm mostly serves as the benchmark that the next three methods try to approach with computable centers.

> **Worked example 6.7: three steps of the CG method on the running example**
>
> Minimize the function $f$ of Worked example 6.2 starting from the box $P_0 = [-2, 2]^2$ (area 16), using neutral cuts and the first maximizing piece as subgradient.
>
> *Step 1.* $\operatorname{cg}(P_0) = (0, 0)$. The pieces are $0, 1, 2$, so piece 3 is active: $f = 2$, $g = (1, -2)$. Cut: $z_1 - 2z_2 \le 0$. The line $z_1 = 2z_2$ passes through the center of the square, which is centrally symmetric, so it halves the area: $P_1$ is the quadrilateral with vertices $(-2, -1)$, $(2, 1)$, $(2, 2)$, $(-2, 2)$, area 8.
>
> *Step 2.* Split $P_1$ into the rectangle $[-2, 2]\times[1, 2]$ (area 4, centroid $(0, 1.5)$) and the triangle $(-2, -1)$, $(2, 1)$, $(-2, 1)$ (area $\frac12\cdot 4\cdot 2 = 4$, centroid $(-\frac23, \frac13)$). The area-weighted average is $\operatorname{cg}(P_1) = \bigl(\frac{0 - 8/3}{8}, \frac{6 + 4/3}{8}\bigr) = (-\frac13, \frac{11}{12})$. The pieces there are $\frac7{12}$, $\frac{31}{12}$ and $-\frac16$, so piece 2 is active, $f = \frac{31}{12} \approx 2.583$, $g = (-2, 1)$. Cut: $-2z_1 + z_2 \le -2(-\frac13) + \frac{11}{12} = \frac{19}{12}$. The new polygon $P_2$ has vertices $(-\frac{19}{18}, -\frac{19}{36})$, $(2, 1)$, $(2, 2)$, $(\frac5{24}, 2)$ and area $3.7922$: the volume ratio is $3.7922/8 = 0.474$.
>
> *Step 3.* The shoelace formula gives $\operatorname{cg}(P_2) \approx (0.6249, 1.0231)$, where piece 1 is active with $f \approx 1.648$. Now all three pieces have been seen.
>
> Continuing, queries 4, 5 and 6 have $f \approx 1.506, 1.282, 1.169$, and the areas after cuts 3, 4, 5 and 6 are $1.7402$, $0.7734$, $0.3437$, $0.1528$. Every per-step ratio ($0.5$, $0.474$, $0.459$, $0.444$, $0.444$, $0.4445$) is below the guarantee $0.632$; Grünbaum's bound is a worst case, and here the method does better. After six queries the area has dropped from 16 to $0.1528$, $\log_2(16/0.1528) \approx 6.71$ bits, more than one bit per query.

## 6.7 The maximum-volume-ellipsoid method

The **maximum volume inscribed ellipsoid** (MVE) cutting-plane method, due to Tarasov, Khachiyan and Èrlikh, queries at the center of the ellipsoid of largest volume that fits inside $P_k$.

### Computing the center: a convex problem

Write an ellipsoid as the image of the unit ball,

$$
\mathcal{E} = \{Bu + d \mid \|u\|_2 \le 1\}, \qquad B \in \mathbf{S}^n_{++},\ d \in \mathbf{R}^n,
$$

where $\mathbf{S}^n_{++}$ is the set of symmetric positive definite $n \times n$ matrices. The vector $d$ is the center, and $\operatorname{vol}(\mathcal{E}) = \alpha_n\det B$ because $\mathcal{E}$ is the image of the unit ball under the linear map $B$ followed by a shift. The ellipsoid lies in the half-space $\{z \mid a_i^Tz \le b_i\}$ exactly when the largest value of $a_i^Tz$ over $\mathcal{E}$ is at most $b_i$:

$$
\sup_{\|u\|_2 \le 1}a_i^T(Bu + d) = \sup_{\|u\|_2 \le 1}(Ba_i)^Tu + a_i^Td = \|Ba_i\|_2 + a_i^Td \le b_i .
$$

(The first equality uses $B = B^T$; the supremum of $v^Tu$ over the unit ball is $\|v\|_2$, attained at $u = v/\|v\|_2$, by Cauchy–Schwarz.) So the maximum-volume ellipsoid in $P = \{z \mid a_i^Tz \le b_i,\ i = 1, \ldots, m\}$ solves

$$
\begin{aligned}
&\text{maximize} && \log\det B\\
&\text{subject to} && \|Ba_i\|_2 + a_i^Td \le b_i, \quad i = 1, \ldots, m,
\end{aligned}
$$

with variables $B \in \mathbf{S}^n_{++}$ and $d$. The objective $\log\det B$ is concave on positive definite matrices and each constraint is convex in $(B, d)$, so this is a convex problem (Boyd and Vandenberghe, *Convex Optimization*, Section 8.4.2, the EE364a reference cited by the notes). Its solution is unique. Each MVE step therefore solves a convex problem with as many constraints as $P_k$ has inequalities; that is much more expensive than the original oracle call, which is why the slides recommend the method when "cutting-plane oracle cost is not small".

### Properties and the iteration bound

Affine maps send ellipsoids to ellipsoids and multiply all volumes by the same factor, so the maximum-volume ellipsoid of $TP + c$ is the image of that of $P$. The MVE method is affine invariant. A second useful fact, quoted in Section 6.11: the MVE of a polyhedron, enlarged by the factor $n$ about its center, *covers* the polyhedron (John's theorem; the course uses it without proof).

For the volume reduction, the notes and slides state

$$
\frac{\operatorname{vol}(P_{k+1})}{\operatorname{vol}(P_k)} \le 1 - \frac1n ,
$$

which, inserted in Theorem 6.2 with $\gamma = 1 - 1/n$, gives

$$
k \le \frac{n\log(R/r)}{-\log(1 - 1/n)} \approx n^2\log(R/r).
$$

The approximation comes from $-\log(1 - 1/n) = \frac1n + \frac1{2n^2} + \cdots \ge \frac1n$, which also shows that $n^2\log(R/r)$ is a valid (slightly larger) upper bound. Unlike the CG bound, the per-step factor degrades as $n$ grows, so the iteration bound is quadratic rather than linear in $n$.

> **Warning: read the MVE volume bound as a large-$n$ statement**
>
> The notes give no proof of $\operatorname{vol}(P_{k+1}) \le (1 - 1/n)\operatorname{vol}(P_k)$, and as written it cannot hold for $n \le 2$. For $n = 1$ it would require each cut to remove everything, which Theorem 6.3 rules out. For $n = 2$ it would require every cut through the MVE center to halve the area exactly, and Worked example 6.8 below gives a case where that fails: in a triangle the MVE center is the centroid, and a cut there can keep $\frac59 > \frac12$ of the area. For $n \ge 3$ the stated factor $1 - 1/n$ is at least $\frac23$, weaker than the CG factor $0.632$, and we could not check it against the course materials. The safe takeaway is the qualitative one: the MVE method has a dimension-dependent guarantee, polynomial iteration counts, and is affine invariant.

> **Worked example 6.8: the MVE of a triangle**
>
> For an equilateral triangle the largest inscribed ellipse is the inscribed circle (by symmetry the optimal ellipse can be averaged over the rotations of the triangle, and $\log\det$ is concave, so a rotation-invariant optimum, a circle, exists). Every triangle is the affine image of an equilateral one, and affine maps preserve "maximum-volume inscribed", so the MVE of any triangle is the image of the incircle: the *Steiner inellipse*, centered at the centroid, with area $\frac{\pi}{3\sqrt3}$ times the triangle's area.
>
> For the triangle $(0, 0)$, $(1, 0)$, $(0, 1)$ this gives center $(\frac13, \frac13)$ and area $\frac{\pi}{3\sqrt3}\cdot\frac12 \approx 0.3023$. Solving the convex problem above numerically gives $d = (0.3333, 0.3333)$ and $B \approx \begin{bmatrix}0.3220 & -0.0863\\ -0.0863 & 0.3220\end{bmatrix}$, with $\pi\det B \approx 0.3023$, in agreement. The MVE query point is therefore the centroid, and from Worked example 6.4 the cut $z_2 \le \frac13$ through it keeps $\frac59$ of the area.

## 6.8 The Chebyshev-center method

The **Chebyshev center** of a polyhedron is the center of the largest Euclidean ball it contains. The Chebyshev-center cutting-plane method, due to Elzinga and Moore, queries there.

### Computing the center: a linear program

A ball $\{x_c + u \mid \|u\|_2 \le r\}$ lies in the half-space $\{z \mid a_i^Tz \le b_i\}$ exactly when

$$
\sup_{\|u\|_2 \le r}a_i^T(x_c + u) = a_i^Tx_c + r\|a_i\|_2 \le b_i ,
$$

by the same Cauchy–Schwarz argument as before. The norms $\|a_i\|_2$ are fixed numbers, so the constraint is *linear* in $(x_c, r)$, and the largest ball in $P = \{z \mid a_i^Tz \le b_i,\ i = 1, \ldots, m\}$ solves the linear program

$$
\begin{aligned}
&\text{maximize} && r\\
&\text{subject to} && a_i^Tx_c + r\|a_i\|_2 \le b_i, \quad i = 1, \ldots, m,
\end{aligned}
$$

with variables $x_c \in \mathbf{R}^n$ and $r \in \mathbf{R}$ (Convex Optimization, Section 8.5.1). This is the cheapest of the four centers to compute. Its solution need not be unique (a long thin rectangle contains many largest balls, Exercise 11); any maximizer can serve as the query point.

### Sensitivity to scaling

The ball is a Euclidean object, and Euclidean balls do not survive a change of scale: stretching one axis turns a ball into an ellipse. So the Chebyshev center of the image $TP$ is usually *not* the image of the Chebyshev center of $P$. The Chebyshev-center method is the only one of the four that is not affine invariant, and the notes warn that it "can be strongly affected by problem scaling or affine transformations of coordinates". In practice one rescales the variables so that the problem is reasonably well conditioned before using it.

> **Worked example 6.9: the Chebyshev center moves when an axis is stretched**
>
> *The triangle* $T$ with vertices $(0, 0)$, $(1, 0)$, $(0, 1)$, i.e. $-z_1 \le 0$, $-z_2 \le 0$, $z_1 + z_2 \le 1$. By symmetry the largest disk has center $(r, r)$ and touches the two legs. It also touches the hypotenuse: the LP constraint for $z_1 + z_2 \le 1$ is $2r + r\sqrt2 \le 1$. So $r = \frac{1}{2 + \sqrt2} = 1 - \frac{\sqrt2}{2} \approx 0.2929$, and the Chebyshev center is $(0.2929, 0.2929)$. (Compare the centroid $(\frac13, \frac13)$.)
>
> *The stretched triangle* $T' = \{(z_1, 4z_2) \mid z \in T\}$, with vertices $(0, 0)$, $(1, 0)$, $(0, 4)$. If the Chebyshev center commuted with the stretch, it would be $(0.2929, 4\cdot 0.2929) = (0.2929, 1.1716)$. Instead, the incircle of a triangle has radius $2\cdot\text{area}/\text{perimeter}$; here the area is 2 and the perimeter is $1 + 4 + \sqrt{17}$, so $r' = \frac{4}{5 + \sqrt{17}} = \frac{5 - \sqrt{17}}{2} \approx 0.4384$, and the center is $(r', r') \approx (0.4384, 0.4384)$. Mapped back to the original coordinates this is $(0.4384, 0.1096)$, a different point of $T$ from $(0.2929, 0.2929)$. A cutting-plane method using Chebyshev centers would generate different query points, and different cuts, in the two coordinate systems.

## 6.9 The analytic-center cutting-plane method

### The analytic center

Let the current polyhedron be described by $m$ inequalities, $P = \{z \mid a_i^Tz \le b_i,\ i = 1, \ldots, m\}$, with nonempty interior. The **analytic center** of these inequalities is the minimizer of the *logarithmic barrier*

$$
\phi(x) = -\sum_{i=1}^m\log(b_i - a_i^Tx),
$$

defined for $x$ in the interior of $P$, where every slack $s_i = b_i - a_i^Tx$ is positive. The barrier tends to $+\infty$ as $x$ approaches any face of $P$, so its minimizer is pushed away from all faces at once. Equivalently, the analytic center maximizes the product of the slacks $\prod_i s_i$: it is the point that is, in a multiplicative sense, as far as possible from every constraint simultaneously. The **analytic center cutting-plane method** (ACCPM) uses it as the query point. In the notes the initial inequalities $c_i^Tz \le d_i$ and the cuts $a_i^Tz \le b_i$ appear as two sums in the barrier; here we simply list them all together.

**Derivatives.** Since $\frac{\partial}{\partial x}\bigl(-\log(b_i - a_i^Tx)\bigr) = \frac{a_i}{b_i - a_i^Tx}$,

$$
\nabla\phi(x) = \sum_{i=1}^m\frac{a_i}{s_i}, \qquad \nabla^2\phi(x) = \sum_{i=1}^m\frac{a_ia_i^T}{s_i^2} = A^T\operatorname{diag}(s)^{-2}A ,
$$

where $A$ has rows $a_i^T$. The Hessian is positive semidefinite, so $\phi$ is convex; it is positive definite (so $\phi$ is strictly convex) when the $a_i$ span $\mathbf{R}^n$, which holds whenever $P$ is bounded. For a bounded $P$ with nonempty interior, $\phi$ is strictly convex and tends to infinity at the boundary, so it has exactly one minimizer, characterized by

$$
\sum_{i=1}^m\frac{a_i}{b_i - a_i^Tx} = 0 .
$$

**Computing it.** Newton's method applies directly: from a strictly feasible $x$, take $\Delta x = -\nabla^2\phi(x)^{-1}\nabla\phi(x)$, backtrack until the new point is strictly feasible and $\phi$ has decreased enough, and repeat. A few dozen Newton steps, each solving an $n \times n$ linear system, typically give the center to high accuracy. There is a practical wrinkle that explains a remark on the slides, that the new center "can be computed using infeasible start Newton method". After a neutral cut, the previous query point lies *on* the new boundary, where one slack is zero and $\phi$ is undefined; after a deep cut it lies outside. So the natural warm start is not strictly feasible, and an infeasible-start variant of Newton's method (EE364a material) is used. A simple alternative, used in this chapter's computations, is to start from a strictly interior point such as the Chebyshev center.

### Properties

The analytic center is affine invariant: under $y = Tx + c$ the inequality $a_i^Tx \le b_i$ becomes $a_i^TT^{-1}(y - c) \le b_i$, which has the *same slack* at corresponding points, so the barrier values correspond and the minimizers correspond. Unlike the other three centers, however, the analytic center depends on the *description* of $P$, not just on the set: adding a redundant inequality, or listing an inequality twice, moves it. The slides signal this by speaking of the "analytic center of (inequalities defining) $P_k$". The notes judge that ACCPM "seems to give a good trade-off in terms of simplicity and practical performance"; the slides say it "works quite well in practice". ACCPM was developed by Goffin and Vial and analyzed by Nesterov and by Atkinson and Vaidya. The course's separate, more detailed ACCPM notes are not part of the materials used for this chapter, so we do not reproduce their complexity analysis.

> **Worked example 6.10: analytic centers of one triangle, three descriptions**
>
> *Standard description* $-z_1 \le 0$, $-z_2 \le 0$, $z_1 + z_2 \le 1$. The slacks are $z_1$, $z_2$, $1 - z_1 - z_2$, and $\phi(z) = -\log z_1 - \log z_2 - \log(1 - z_1 - z_2)$. Setting the gradient to zero:
>
> $\displaystyle -\frac1{z_1} + \frac1{1 - z_1 - z_2} = 0, \qquad -\frac1{z_2} + \frac1{1 - z_1 - z_2} = 0 .$
>
> So $z_1 = z_2 = 1 - z_1 - z_2$, giving $z_1 = z_2 = \frac13$: the analytic center is the centroid.
>
> *Hypotenuse listed twice.* The barrier gains a second term $-\log(1 - z_1 - z_2)$, so the conditions become $\frac1{z_1} = \frac{2}{1 - z_1 - z_2} = \frac1{z_2}$. Then $z_1 = z_2$ and $1 - 2z_1 = 2z_1$, so the center is $(\frac14, \frac14)$, pushed away from the doubled side.
>
> *A redundant constraint* $z_1 \le 2$ *added.* The conditions are $\frac1{z_1} = \frac1{1 - z_1 - z_2} + \frac{1}{2 - z_1}$ and $\frac1{z_2} = \frac1{1 - z_1 - z_2}$. Newton's method converges to $(0.2929, 0.3536)$; you can check that these are $1 - \frac{\sqrt2}{2}$ and $\frac{\sqrt2}{4}$ by substitution (Exercise 12 asks for this). The set is the same triangle in all three cases; the query point is not.

## 6.10 Four centers on one problem

The four methods differ only in the rule "choose a point in $P_k$". To see what the choice does, look first at one polyhedron, then at whole runs.

### Four centers of one polyhedron

After the first step of every method on the running example (all four centers of the square $[-2, 2]^2$ are its middle $(0, 0)$, so all four methods make the same first query and the same cut $z_1 - 2z_2 \le 0$), the localization polyhedron is the quadrilateral $P_1$ with vertices $(-2, -1)$, $(2, 1)$, $(2, 2)$, $(-2, 2)$. Its four centers are:

| center | point | how it was found |
|---|---|---|
| center of gravity | $(-\frac13, \frac{11}{12}) \approx (-0.3333, 0.9167)$ | decomposition, Worked example 6.7 |
| MVE center | $(0, 1)$ | convex problem of Section 6.7 (numerical) |
| Chebyshev center | $(\frac{5 - 3\sqrt5}{2}, \frac{3\sqrt5 - 5}{2}) \approx (-0.8541, 0.8541)$, radius $\frac{9 - 3\sqrt5}{2} \approx 1.1459$ | LP of Section 6.8 (Exercise 11) |
| analytic center | $\approx (-0.6498, 1.0515)$ | Newton's method on the barrier |

<!-- visual:f6-4 -->

The figure draws the quadrilateral with the four centers, the largest inscribed disk and the maximum-volume inscribed ellipse. Notice how the Chebyshev center is pulled into the wide left end where the biggest disk fits, while the MVE center sits on the line through the midpoints of the two parallel sides (the quadrilateral is a trapezoid, an affine image of a symmetric one) and the center of gravity lies exactly on it (the centroid of a trapezoid always lies on the line through the midpoints of its parallel sides; here that line is $z_2 = 1 + z_1/4$, and $-\frac13$ gives $\frac{11}{12}$). The MVE has area $\pi\det B \approx 5.441$, about 68% of the area 8 of $P_1$; the largest disk has area $\pi(1.1459)^2 \approx 4.125$.

### Whole runs

Running each method for 25 queries on the running example, with neutral cuts, gives the following (all numbers recomputed in the verification script; $f_{\mathrm{best}}^{(k)}$ is the best value among the first $k$ queries and $f^\star = 1$):

| method | $f_{\mathrm{best}}^{(6)} - f^\star$ | area of $P_6$ | $f_{\mathrm{best}}^{(12)} - f^\star$ | $f_{\mathrm{best}}^{(25)} - f^\star$ | area of $P_{25}$ |
|---|---|---|---|---|---|
| center of gravity | 0.1693 | 0.1528 | 0.0117 | $9.4\times10^{-5}$ | $3.1\times10^{-8}$ |
| MVE center | 0.0540 | 0.1389 | 0.0139 | $5.9\times10^{-5}$ | $2.8\times10^{-8}$ |
| Chebyshev center | 0.1621 | 0.5118 | 0.0144 | $3.7\times10^{-5}$ | $5.1\times10^{-8}$ |
| analytic center | 0.2985 | 0.2503 | 0.0368 | $1.8\times10^{-4}$ | $2.0\times10^{-7}$ |

After 25 queries every method has located $x^\star$ to within an area of a few times $10^{-8}$ (or $2\times10^{-7}$ for ACCPM), between about 26 and 29 bits of uncertainty removed by 25 answers. The CG guarantee would only promise $16\cdot 0.632^{25} \approx 1.7\times10^{-4}$. The methods run neck and neck; on this small problem no center dominates. The differences that matter in practice are elsewhere: the cost of computing the center (impossible in high dimension for CG, an LP for Chebyshev, a Newton method for the analytic center, a determinant-maximization problem for MVE), whether the method is affine invariant, and how it behaves when constraints are pruned.

<!-- visual:f6-5 -->

The figure plots $f_{\mathrm{best}}^{(k)} - f^\star$ (left) and $\operatorname{area}(P_k)$ (right) on logarithmic scales for the four methods, together with the CG volume guarantee $16(1 - 1/e)^k$. All four area curves fall well below the guarantee, and roughly linearly on the log scale: the volume shrinks by a fairly steady factor per query.

To see the scaling sensitivity of Section 6.8 in action, stretch the second coordinate by a factor 4 (work with $y = (z_1, 4z_2)$, run the method there, and map back). The center of gravity, MVE and analytic center methods produce exactly the same query points as before, mapped back, because they are affine invariant. The Chebyshev method does not: its second query moves from $(-0.8541, 0.8541)$ to $(0, 1.3090)$, and after 25 queries its gap is $9.5\times10^{-5}$ instead of $3.7\times10^{-5}$. (When the largest ball is not unique, as in the stretched square, we break the tie by taking the midpoint of the segment of Chebyshev centers.)

<!-- visual:i6-1 -->

The interactive lab runs all four methods on the running example. Step through one query at a time and watch $P_k$ shrink; switch between neutral and deep objective cuts; and drag the stretch factor to see which methods notice a change of coordinates. The readouts at the start, $k = 0$, are: area 16, four inequalities, first query $(0, 0)$ with $f = 2$.

## 6.11 Extensions

### Multiple cuts

The oracle may return several inequalities at once: a matrix $A_k \in \mathbf{R}^{p_k \times n}$ and vector $b_k \in \mathbf{R}^{p_k}$ such that $A_kz \preceq b_k$ for every $z \in X$, while $A_kx^{(k)} \prec b_k$ is *false*, i.e. the query point does not satisfy all of them strictly. Then at least one of the $p_k$ inequalities is a valid cut on its own. The others, which $x^{(k)}$ satisfies strictly, are called **shallow cuts**: they are valid for $X$ and may still trim $P_k$, but they do not separate $x^{(k)}$ from $X$ by themselves. The algorithm simply appends all of them to the description of the localization polyhedron.

For the feasibility problem $f_i(z) \le 0$, $i = 1, \ldots, m$, every constraint yields an inequality valid for $X$, whether or not it is violated: from $f_j(z) \ge f_j(x) + g_j^T(z - x)$ with $g_j \in \partial f_j(x)$, every feasible $z$ satisfies $f_j(x) + g_j^T(z - x) \le 0$. If $f_j(x) > 0$ this is a deep cut; if $f_j(x) < 0$ it is shallow. Common choices of which constraints to use are: the most violated one, $\operatorname{argmax}_jf_j(x)$; any violated one (for example the first found); all violated ones; or all constraints, as long as at least one neutral or deep cut is included.

> **Worked example 6.11: multiple cuts for a feasibility problem**
>
> Find $z$ with $f_1(z) = z_1^2 + z_2^2 - 4 \le 0$, $f_2(z) = 1 - z_1 \le 0$, $f_3(z) = |z_2| - 1 \le 0$. Query $x = (0, 1.5)$:
>
> - $f_1(x) = 2.25 - 4 = -1.75$ (satisfied), $\nabla f_1(x) = (0, 3)$: the inequality $-1.75 + 3(z_2 - 1.5) \le 0$, i.e. $z_2 \le \frac{25}{12} \approx 2.083$, is a shallow cut.
> - $f_2(x) = 1$ (violated), $\nabla f_2 = (-1, 0)$: $1 - z_1 \le 0$, i.e. $z_1 \ge 1$, a deep cut (for a linear constraint the cut is the constraint itself).
> - $f_3(x) = 0.5$ (violated), subgradient $(0, 1)$ since $z_2 > 0$: $0.5 + (z_2 - 1.5) \le 0$, i.e. $z_2 \le 1$, a deep cut.
>
> The most violated constraint is $f_2$, so the single-cut rule returns $z_1 \ge 1$. "All violated" returns $\{z_1 \ge 1,\ z_2 \le 1\}$, which removes much more of a box like $[-3, 3]^2$. "All" adds $z_2 \le 2.083$, which here is implied by $z_2 \le 1$ and teaches nothing new.

### Dropping or pruning constraints

The cost of computing the next center grows with the number of inequalities defining $P_k$, and that number grows by one (or more) at every step. Practical implementations therefore **drop** or **prune** inequalities.

*Conservative pruning* drops only **redundant** inequalities, those implied by the others. Then $P_k$ does not change and all the convergence analysis survives. An inequality $a_i^Tz \le b_i$ is redundant in $\{z \mid a_j^Tz \le b_j,\ j = 1, \ldots, m\}$ exactly when the LP

$$
\begin{aligned}
&\text{maximize} && a_i^Tz\\
&\text{subject to} && a_j^Tz \le b_j, \quad j \ne i,
\end{aligned}
$$

has optimal value at most $b_i$: then the other inequalities already force $a_i^Tz \le b_i$. (The notes phrase the test with "strictly smaller than $b_i$"; when the optimal value equals $b_i$ exactly, the inequality touches $P$ without cutting it and can still be dropped without changing the set.) Solving one LP per inequality is usually too costly.

A cheaper, sufficient test uses a **covering ellipsoid** $\mathcal{E} = \{Fu + g \mid \|u\|_2 \le 1\} \supseteq P_k$. If $\sup_{z \in \mathcal{E}}a_i^Tz \le b_i$, then the inequality holds on $\mathcal{E}$, hence on $P_k$, so it is redundant. By the same Cauchy–Schwarz computation as in Section 6.7, the supremum is $a_i^Tg + \|F^Ta_i\|_2$, so

$$
a_i^Tg + \|F^Ta_i\|_2 \le b_i \quad\Longrightarrow\quad a_i^Tz \le b_i \text{ is redundant}.
$$

In the MVE method such an ellipsoid comes for free: enlarge the maximum-volume inscribed ellipsoid by the factor $n$ about its center.

*Aggressive pruning* drops inequalities that are *not* known to be redundant. Then $P_k$ can grow: the localization set is no longer guaranteed to shrink, and the convergence analysis becomes much harder (the notes leave it out). The inequalities are ranked by the **relevance ratio**

$$
\frac{b_i - a_i^Tg}{\|F^Ta_i\|_2},
$$

the distance from the ellipsoid's center to the hyperplane, measured in the ellipsoid's own units. Small ratios mean the hyperplane is close to the center (relevant); ratios above 1 mean the hyperplane misses the ellipsoid altogether, and by the test above the inequality is redundant. A common strategy keeps a fixed number $N$ of the most relevant inequalities, typically between $3n$ and $5n$, dropping the rest each iteration. The notes report that in practice pruning often *reduces* the number of iterations as well as the work per iteration, despite the occasional growth of $P_k$, and that the saving in total effort "can be dramatic".

> **Worked example 6.12: ranking inequalities with a covering ellipse**
>
> For the triangle $T$ with vertices $A = (0, 0)$, $B = (1, 0)$, $C = (0, 1)$ the MVE is the Steiner inellipse (Worked example 6.8), centered at the centroid $g = (\frac13, \frac13)$. Doubling it ($n = 2$) gives the Steiner circumellipse, which passes through the three vertices; one factorization is $F = \begin{bmatrix} A - g & (B - C)/\sqrt3 \end{bmatrix} = \begin{bmatrix} -\frac13 & \frac1{\sqrt3}\\ -\frac13 & -\frac1{\sqrt3}\end{bmatrix}$ (at $u = (1, 0)$ it gives $A$, and at $u = (-\frac12, \pm\frac{\sqrt3}{2})$ it gives $B$ and $C$). Then $FF^T = \begin{bmatrix}\frac49 & -\frac29\\ -\frac29 & \frac49\end{bmatrix}$ and $\|F^Ta\|_2 = \sqrt{a^TFF^Ta}$.
>
> - Side $-z_1 \le 0$: $a = (-1, 0)$, $a^Tg = -\frac13$, $\|F^Ta\|_2 = \sqrt{4/9} = \frac23$, ratio $\frac{0 + 1/3}{2/3} = 0.5$. The other two sides also give $0.5$, by affine symmetry.
> - Extra inequality $z_1 \le 0.8$: $a^Tg = \frac13$, $\|F^Ta\|_2 = \frac23$, ratio $\frac{0.8 - 1/3}{2/3} = 0.7$. Not redundant (it cuts off the corner near $B$), and correctly ranked less relevant than the sides.
> - Extra inequality $z_1 + z_2 \le 1.5$: $a = (1, 1)$, $a^Tg = \frac23$, $a^TFF^Ta = \frac49 + \frac49 - \frac49 = \frac49$, so $\|F^Ta\|_2 = \frac23$; ratio $\frac{1.5 - 2/3}{2/3} = 1.25 > 1$, so the ellipsoid test proves it redundant.
> - Extra inequality $z_1 + z_2 \le 1.2$: ratio $\frac{1.2 - 2/3}{2/3} = 0.8$. The test is inconclusive, although the inequality *is* redundant ($z_1 + z_2 \le 1$ on $T$). The ellipsoid test is sufficient, not necessary.

### Nonlinear cuts

Nothing forces cuts to be linear. A **cutting-set** is any convex inequality known to hold on $X$, for example a convex quadratic inequality. The localization set is then no longer a polyhedron, and centers like the center of gravity or the Chebyshev center become harder to compute. The analytic center, however, extends naturally: for a convex constraint $q(z) \le 0$ add the term $-\log(-q(z))$ to the barrier. So ACCPM, in particular, handles nonlinear cuts.

## 6.12 The epigraph cutting-plane method and Kelley's algorithm

### Cutting in the epigraph

For a convex (as opposed to merely quasiconvex) problem the notes recommend applying the cutting-plane method not to

$$
\begin{aligned}
&\text{minimize} && f_0(x)\\
&\text{subject to} && f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

but to its **epigraph form**

$$
\begin{aligned}
&\text{minimize} && t\\
&\text{subject to} && f_0(x) \le t\\
& && f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with variables $x \in \mathbf{R}^n$ and $t \in \mathbf{R}$. The target set is now $X = \{(x^\star, p^\star) \mid x^\star \text{ optimal}\} \subseteq \mathbf{R}^{n+1}$, and the cuts live in $(z, s)$-space. At a query point $(x, t)$:

- If $x$ violates constraint $j$, use the feasibility cut $f_j(x) + g_j^T(z - x) \le 0$, $g_j \in \partial f_j(x)$, exactly as before; it does not involve $s$.
- If $x$ is feasible, take $g \in \partial f_0(x)$. If $g = 0$, $x$ is optimal. Otherwise every target point $(z, s)$ satisfies $s = f_0(z) \ge f_0(x) + g^T(z - x)$, and $s = p^\star \le f_0(x)$ because $x$ is feasible. So add **two** cuts:

$$
f_0(x) + g^T(z - x) \le s, \qquad s \le f_0(x).
$$

Why are these cuts at $(x, t)$? If $t < f_0(x)$, the query point violates the first inequality (at $z = x$ it reads $f_0(x) \le t$), so the first one is a deep cut. If $t \ge f_0(x)$, the second one is a cut (neutral when $t = f_0(x)$, deep when $t > f_0(x)$). Either way the pair is a valid multiple cut in the sense of Section 6.11.

Why bother? The plain objective cut $g^T(z - x) \le 0$ uses only the direction of $g$ and throws away the value $f_0(x)$. The epigraph cut $f_0(x) + g^T(z - x) \le s$ keeps both: it is the whole tangent plane of $f_0$ at $x$, a global lower bound on $f_0$. As cuts accumulate, the localization set in $(z, s)$-space contains the region above the maximum of all these tangent planes, a piecewise-linear model of $f_0$, and below the best value seen. That model is exactly what the next two topics use.

### Kelley's cutting-plane algorithm

Exercise 5.1 of the course describes the oldest cutting-plane method for minimizing a convex $f$ over a convex set $C$. After evaluating $f$ and a subgradient $g^{(i)} \in \partial f(x^{(i)})$ at $x^{(1)}, \ldots, x^{(k)}$, form the piecewise-linear under-estimator

$$
\hat f^{(k)}(x) = \max_{i = 1, \ldots, k}\bigl(f(x^{(i)}) + g^{(i)T}(x - x^{(i)})\bigr) \le f(x).
$$

**Kelley's cutting-plane algorithm** takes $x^{(k+1)}$ to be any minimizer of $\hat f^{(k)}$ over $C$. When $C$ is a polyhedron, that is an LP. The method comes with bounds for free:

$$
L^{(k)} = \inf_{x \in C}\hat f^{(k)}(x) \le p^\star, \qquad U^{(k)} = \min_{i = 1, \ldots, k}f(x^{(i)}) \ge p^\star ,
$$

where $p^\star = \inf_{x \in C}f(x)$. The lower bound holds because $\hat f^{(k)} \le f$ everywhere; the upper bound because each $x^{(i)}$ is a point of $C$. Since $\hat f^{(k+1)}$ is the maximum of more affine functions than $\hat f^{(k)}$, $\hat f^{(k+1)} \ge \hat f^{(k)}$ pointwise and so $L^{(k+1)} \ge L^{(k)}$: the lower bounds never get worse. One stops when $U^{(k)} - L^{(k)} \le \epsilon$, which *certifies* $\epsilon$-suboptimality of the best point.

In the language of this chapter, Kelley's method is the epigraph cutting-plane method with a particular query rule: it queries the *lowest* point $(x, t)$ of the localization set $\{(z, s) \mid z \in C,\ s \ge f(x^{(i)}) + g^{(i)T}(z - x^{(i)}),\ i \le k\}$. That point is a vertex, as far from central as possible. Section 6.4 warned against exactly this kind of choice, and indeed Kelley's method can be slow and can jump around wildly. The course's later Exercise 7.4 modifies it with a proximal term, $x^{(k+1)} = \operatorname{argmin}_{x \in C}\bigl(\hat f^{(k)}(x) + (\rho/2)\|x - x^{(k)}\|_2^2\bigr)$ with $\rho > 0$, which makes the minimizer unique and keeps the iterates from jumping too far.

> **Worked example 6.13: Kelley's method on a parabola**
>
> Minimize $f(x) = x^2$ over $C = [-1, 2]$ (so $p^\star = 0$), starting from $x^{(1)} = 2$. The tangent at $a$ is $f(a) + f'(a)(x - a) = 2ax - a^2$.
>
> | $k$ | $x^{(k)}$ | $f(x^{(k)})$ | new tangent | $L^{(k)}$ | $U^{(k)}$ | $U^{(k)} - L^{(k)}$ |
> |---|---|---|---|---|---|---|
> | 1 | 2 | 4 | $4x - 4$ | $-8$ (at $x = -1$) | 4 | 12 |
> | 2 | $-1$ | 1 | $-2x - 1$ | $-2$ (at $x = \frac12$) | 1 | 3 |
> | 3 | $\frac12$ | $\frac14$ | $x - \frac14$ | $-\frac12$ (at $x = -\frac14$) | $\frac14$ | $\frac34$ |
> | 4 | $-\frac14$ | $\frac1{16}$ | $-\frac12x - \frac1{16}$ | $-\frac18$ (at $x = \frac18$) | $\frac1{16}$ | $\frac3{16}$ |
>
> At $k = 1$ the model is a single line of slope 4, minimized at the left end of $C$. From $k = 2$ on, the minimizer is where the two most recent tangents cross. Two tangents of $x^2$, at $a$ and $b$, cross where $2ax - a^2 = 2bx - b^2$, i.e. $2(a - b)x = a^2 - b^2$, so at $x = \frac{a + b}{2}$, with height $2a\cdot\frac{a + b}{2} - a^2 = ab$. With $a = x^{(k-1)} = -2x^{(k)}$ and $b = x^{(k)}$ this gives $x^{(k+1)} = -\frac12x^{(k)}$ and $L^{(k)} = -2(x^{(k)})^2$. Older tangents do not interfere: the tangent at $a$, evaluated at $m$, equals $m^2 - (m - a)^2$, so at the crossing point the tangents from points farther away are lower.
>
> So $x^{(k)} = 2(-\frac12)^{k-1}$, $U^{(k)} = 4^{2-k}$ and $L^{(k)} = -2\cdot4^{2-k}$, and the certified gap $U^{(k)} - L^{(k)} = 3\cdot4^{2-k}$ shrinks by a factor 4 per step. To certify accuracy $\epsilon = 10^{-3}$ we need $3\cdot4^{2-k} \le 10^{-3}$, i.e. $4^{k-2} \ge 3000$, $k - 2 \ge \log_43000 \approx 5.78$: $k = 8$ steps.

<!-- visual:f6-6 -->

The figure shows the parabola, the tangent lines collected by Kelley's method, the piecewise-linear model $\hat f^{(4)}$ and its minimizer, with the bounds $L^{(k)}$ and $U^{(k)}$ closing in on $p^\star = 0$ from both sides. Notice the iterates alternating from one side of $x^\star$ to the other.

## 6.13 Lower bounds and stopping criteria

### A piecewise-linear lower bound for any cutting-plane method

The idea behind Kelley's bound works for every cutting-plane method, and for constrained problems. Suppose we have evaluated a convex function $f$ and a subgradient at $x^{(1)}, \ldots, x^{(q)}$. For every $z$ and every $i$, $f(z) \ge f(x^{(i)}) + g^{(i)T}(z - x^{(i)})$, so

$$
f(z) \ge \hat f(z) = \max_{i = 1, \ldots, q}\bigl(f(x^{(i)}) + g^{(i)T}(z - x^{(i)})\bigr) ,
$$

and $\hat f$ is a convex piecewise-linear global under-estimator of $f$.

Now run a cutting-plane method on

$$
\begin{aligned}
&\text{minimize} && f_0(x)\\
&\text{subject to} && f_i(x) \le 0, \quad i = 1, \ldots, m\\
& && Cx \preceq d .
\end{aligned}
$$

After $k$ steps we have evaluated each $f_i$ and a subgradient at some of the query points (an objective evaluation at a feasible query point, a constraint evaluation at an infeasible one; more if multiple cuts are used). Build the under-estimators $\hat f_0, \ldots, \hat f_m$ from whatever was evaluated (a function never evaluated can be dropped from the constraints, which only relaxes the problem further, and $\hat f_0$ needs at least one evaluation of $f_0$). Then solve

$$
\begin{aligned}
&\text{minimize} && \hat f_0(x)\\
&\text{subject to} && \hat f_i(x) \le 0, \quad i = 1, \ldots, m\\
& && Cx \preceq d .
\end{aligned}
$$

> **Theorem 6.5 (the piecewise-linear relaxation gives a lower bound)**
>
> The optimal value $L$ of the piecewise-linear problem is at most $p^\star$, and the problem can be solved as a linear program.

**Proof.** If $x$ is feasible for the original problem, then $\hat f_i(x) \le f_i(x) \le 0$ for $i \ge 1$ and $Cx \preceq d$, so $x$ is feasible for the piecewise-linear problem, and its objective there is $\hat f_0(x) \le f_0(x)$. Hence $L \le \hat f_0(x) \le f_0(x)$ for every feasible $x$; taking the infimum over feasible $x$ gives $L \le p^\star$. For the LP form, introduce a variable $t$ and write $\hat f_0(x) \le t$ as the linear inequalities $f_0(x^{(i)}) + g_0^{(i)T}(x - x^{(i)}) \le t$, one per evaluation; similarly $\hat f_j(x) \le 0$ is one linear inequality per evaluation of $f_j$. Minimize $t$. ∎

Combined with the upper bound $U = f_{\mathrm{best}}$, the best objective value at a *feasible* query point, this gives the **non-heuristic stopping criterion** $U - L \le \epsilon$, which guarantees that the best point found is $\epsilon$-suboptimal. Compare Chapter 1, where the subgradient method had no reliable stopping criterion. The price is an LP per check, so one may check only every few iterations. The notes add that in ACCPM a lower bound of this kind can be obtained very cheaply, as a by-product of computing the analytic center; the barrier argument below shows the mechanism.

> **Worked example 6.14: certified bounds for the CG run**
>
> In the CG run of Worked example 6.7 on the box $C = [-2, 2]^2$, the first three queries saw pieces 3, 2 and 1 of $f$, with values $2$, $\frac{31}{12}$ and $1.648$.
>
> *After one query,* $\hat f(z) = z_1 - 2z_2 + 2$ (the tangent plane of piece 3 is piece 3 itself). Its minimum over the box is at $(-2, 2)$: $L^{(1)} = -2 - 4 + 2 = -4$, with $U^{(1)} = 2$.
>
> *After two,* $\hat f(z) = \max\{z_1 - 2z_2 + 2,\ -2z_1 + z_2 + 1\}$. The minimum over the box is at $(\frac53, 2)$, where both pieces equal $-\frac13$. To certify it, average the pieces with weights $\frac23$ and $\frac13$: $\hat f(z) \ge \frac23(z_1 - 2z_2 + 2) + \frac13(-2z_1 + z_2 + 1) = \frac53 - z_2 \ge \frac53 - 2 = -\frac13$ on the box. So $L^{(2)} = -\frac13$ and $U^{(2)} = 2$.
>
> *After three,* $\hat f = f$, because $f$ has only three pieces and each tangent plane of a piece is that piece. So $L^{(3)} = f^\star = 1$ exactly, while $U^{(3)} = 1.648$: the gap $0.648$ is now entirely due to the query points, not to the model. From here on $L = 1$, and the stopping test waits for $f_{\mathrm{best}}$; after six queries $U^{(6)} - L^{(6)} = 1.1693 - 1 = 0.1693$.

### The barrier cutting-plane method

Exercise 5.3 of the course combines these ideas with the analytic center. Consider the inequality constrained problem with $f_0$ convex and twice differentiable and $f_1, \ldots, f_m$ convex but accessible only through values and subgradients. After $k$ steps, the deep feasibility cuts collected so far form a polyhedral outer approximation $g_i^Tx \le h_i$, $i = 1, \ldots, m_k$, of the feasible set. For a parameter $\alpha^{(k)} > 0$ define $x^{\ast(k)}$ as the minimizer (assumed to exist and be unique) of

$$
\frac{m_k}{\alpha^{(k)}}f_0(x) - \sum_{i=1}^{m_k}\log(h_i - g_i^Tx),
$$

an analytic-centering problem with the objective added, as in the barrier method of EE364a.

> **Theorem 6.6 (the barrier cutting-plane bound; Exercise 5.3(a))**
>
> $p^\star \ge f_0(x^{\ast(k)}) - \alpha^{(k)}$. In particular, if $x^{\ast(k)}$ is feasible for the original problem, it is $\alpha^{(k)}$-suboptimal.

**Proof.** Write $x^\ast = x^{\ast(k)}$, $\alpha = \alpha^{(k)}$, $m = m_k$, and $s_i = h_i - g_i^Tx^\ast > 0$. The objective is differentiable and convex, so its gradient vanishes at the minimizer:

$$
\frac{m}{\alpha}\nabla f_0(x^\ast) + \sum_{i=1}^m\frac{g_i}{s_i} = 0 .
$$

Multiply by $\alpha/m$ and set $\lambda_i = \frac{\alpha}{m s_i} > 0$. Then $\nabla f_0(x^\ast) + \sum_i\lambda_ig_i = 0$. This says that $x^\ast$ minimizes the convex function $L(x, \lambda) = f_0(x) + \sum_i\lambda_i(g_i^Tx - h_i)$, the Lagrangian of the relaxed problem "minimize $f_0(x)$ subject to $g_i^Tx \le h_i$". Its dual function at $\lambda$ is therefore

$$
L(x^\ast, \lambda) = f_0(x^\ast) - \sum_{i=1}^m\lambda_is_i = f_0(x^\ast) - \sum_{i=1}^m\frac{\alpha}{m} = f_0(x^\ast) - \alpha .
$$

By weak duality this is at most the optimal value of the relaxed problem. Every feasible point of the original problem satisfies all the cuts (they are valid for the feasible set), so the relaxed problem's feasible set contains the original one and its optimal value is at most $p^\star$. Hence $f_0(x^\ast) - \alpha \le p^\star$. If $x^\ast$ is feasible, then also $f_0(x^\ast) \ge p^\star$, so $0 \le f_0(x^\ast) - p^\star \le \alpha$. ∎

The **barrier cutting-plane method** of Exercise 5.3(b) follows directly. At each step compute $x^{\ast(k)}$ (by Newton's method, warm-started at the previous point). If it is infeasible, add a cut from a violated constraint and increment $k$. If it is feasible, reduce $\alpha^{(k)}$ by a factor $\mu$, typically between 2 and 10, and recompute. Stop when $x^{\ast(k)}$ is feasible and $\alpha^{(k)} \le \epsilon$: by Theorem 6.6 the point is then $\epsilon$-suboptimal. The course suggests $\alpha^{(1)} = 1$, $\mu = 5$ and $\epsilon = 10^{-3}$ for its LP test problem.

> **Worked example 6.15: the barrier bound in one dimension**
>
> Minimize $f_0(x) = x$ when the cuts so far are $-x \le 0$ and $x \le 1$ ($m = 2$). With $\alpha = 1$, $x^\ast$ minimizes $2x - \log x - \log(1 - x)$. Setting the derivative to zero: $2 - \frac1x + \frac1{1 - x} = 0$; multiplying by $x(1 - x)$ gives $2x(1 - x) - (1 - x) + x = 0$, i.e. $2x^2 - 4x + 1 = 0$, whose root in $(0, 1)$ is $x^\ast = 1 - \frac{\sqrt2}{2} \approx 0.2929$. Theorem 6.6 gives the lower bound $0.2929 - 1 = -0.7071$ on the relaxed optimal value, which is $0$; the multipliers are $\lambda_1 = \frac{1}{2x^\ast} \approx 1.7071$ and $\lambda_2 = \frac{1}{2(1 - x^\ast)} \approx 0.7071$, and indeed $1 - \lambda_1 + \lambda_2 = 0$. Exercise 14 repeats this with $\alpha = 0.2$.

## 6.14 Exercises

1. **(Concept)** Let $X = \{z \in \mathbf{R}^2 \mid \|z\|_\infty \le 1\}$ and $x = (3, 0.5)$. For each inequality decide whether it is valid for $X$, and if so whether it is a neutral cut, a deep cut, or not a cut at $x$: (a) $z_1 \le 1$; (b) $z_1 \le 3$; (c) $z_1 \le 4$; (d) $z_1 + z_2 \le 2$; (e) $z_2 \le 1$; (f) $z_1 - z_2 \le 1$.
2. **(Computation)** For the running example $f(x) = \max\{x_1 + x_2,\ -2x_1 + x_2 + 1,\ x_1 - 2x_2 + 2\}$ and the query point $x = (-1, 0)$: (a) find $f(x)$, a subgradient, and the neutral cut; (b) find the deep cut for $\bar f = 2$, and compute the fraction of the box $[-2, 2]^2$ kept by each of the two cuts; (c) write the deep cut for $\bar f = f^\star = 1$ and explain why $x^\star$ lies on its boundary.
3. **(Computation)** Minimize $z_1 + z_2$ subject to $f_1(z) = (z_1 - 1)^2 + z_2^2 - 1 \le 0$. (a) Find $x^\star$ and $p^\star$. (b) Find the cut at the query $(3, 1)$ and classify it. (c) Find the neutral objective cut at $(1, 0.5)$, and the deep objective cut there if the feasible point $(1, 0.2)$ was found earlier. (d) Show by an example why $f_{\mathrm{best}}$ must be taken over feasible points only.
4. **(Proof)** Let $f_0$ be convex, $g \in \partial f_0(x)$, $g \ne 0$, and $f_0(x) > \bar f \ge f^\star$. (a) Prove that the deep cut $g^T(z - x) + f_0(x) - \bar f \le 0$ is satisfied by every minimizer. (b) Prove that the set it removes strictly contains the set removed by the neutral cut $g^T(z - x) \le 0$. (c) Show by an example that if $\bar f < f^\star$ the "deep cut" can remove the minimizer.
5. **(Proof)** Let $P$ be a convex polyhedron with nonempty interior that is centrally symmetric about $c$, meaning $z \in P \Leftrightarrow 2c - z \in P$. (a) Prove that every neutral cut through $c$ keeps exactly half the volume. (b) Explain why the first cut of every method on a box halves its volume. (c) Explain why this does not contradict the claim that the guaranteed factor $\frac12$ is generally unattainable.
6. **(Computation)** Use bisection with the sign of $f'$ to minimize $f(x) = x - 2\ln x$ on $[0.5, 6.5]$ with tolerance $r = 0.05$. Predict the number of steps, carry them out (using the slides' rule "if $f'(x) < 0$, $l := x$; else $u := x$"), and check the final accuracy.
7. **(Computation)** Let $n = 50$ and $R/r = 10^4$. Evaluate the iteration bounds of Theorem 6.2 for (a) the CG method, in both the natural-log and the base-2 form; (b) the MVE method with the stated factor $1 - 1/n$, and its approximation $n^2\log(R/r)$; (c) a hypothetical method that always achieves the ideal factor $\frac12$.
8. **(Proof)** (a) Prove that $\operatorname{cg}(TC + c) = T\operatorname{cg}(C) + c$ for nonsingular $T$. (b) Deduce that the CG method is affine invariant: if it is run on $\tilde f(y) = f(T^{-1}(y - c))$ from $\tilde P_0 = TP_0 + c$, its query points are $y^{(k)} = Tx^{(k)} + c$.
9. **(Computation and proof)** Let $T$ be the triangle with vertices $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$. (a) Find its area and centroid $G$. (b) Find the fraction of area below the horizontal line through $G$. (c) Find the fraction cut off by the median through $C$. (d) Prove that no query point $q$ in a triangle has $\sup_a\rho(a) = \frac12$.
10. **(Computation)** (a) For a cone in $\mathbf{R}^3$ of height $h$, compute the center of gravity's distance from the apex and the volume fraction on the base side of the parallel plane through it. (b) Tabulate $1 - (n/(n+1))^n$ for $n = 1, 2, 3, 10$ and compare with $1 - 1/e$ and with the stated MVE factor $1 - 1/n$.
11. **(Computation)** (a) Find all Chebyshev centers of the rectangle $[0, 10] \times [0, 1]$. (b) Rescale $y_1 = z_1/10$ and find the Chebyshev center in the new coordinates; map it back. (c) Derive the Chebyshev center and radius of the quadrilateral $P_1$ of Section 6.10, with an LP dual certificate of optimality.
12. **(Computation)** Find the analytic center of the unit square $[0, 1]^2$ described (a) by its four sides; (b) with $z_1 \le 1$ listed twice; (c) with the redundant inequality $z_1 + z_2 \le 3$ added. (d) Verify that $(1 - \frac{\sqrt2}{2}, \frac{\sqrt2}{4})$ is the analytic center of the triangle of Worked example 6.10 with the extra inequality $z_1 \le 2$.
13. **(Computation)** Run Kelley's method on $f(x) = \max\{1 - x,\ x/2\}$ over $C = [0, 4]$ from $x^{(1)} = 0$, recording $L^{(k)}$ and $U^{(k)}$, until the gap is zero. Explain why the method stops after finitely many steps here but not on $f(x) = x^2$ (Worked example 6.13).
14. **(Computation)** (Adapted from Exercise 5.3.) Repeat Worked example 6.15 with $\alpha = 0.2$. (a) Find $x^\ast$, the lower bound and the multipliers. (b) Suppose the true feasible set is $[0.05, 1]$, so that $x \ge 0.05$ has not yet been discovered as a cut. Is $x^\ast$ feasible, and how suboptimal is it? (c) Starting from $\alpha^{(1)} = 1$ with $\mu = 5$, how many reductions of $\alpha$ are needed before $\alpha \le \epsilon = 10^{-3}$?
15. **(Computation)** Let $P = [-1, 1]^2$. Its MVE is the unit disk, so the disk of radius 2 about the origin covers $P$. (a) Use the ellipsoid test to decide whether $z_1 + z_2 \le 3$ is redundant. (b) Same for $z_1 + z_2 \le 2.5$; then decide with the LP test. (c) Rank $z_1 \le 0.5$, $z_1 \le 1$, $z_1 + z_2 \le 2.5$, $z_1 + z_2 \le 3$ by relevance ratio.
16. **(Application)** In the problem of Worked example 6.3 (minimize $(x_1 - 2)^2 + (x_2 - 1)^2$ subject to $x_1^2 + x_2^2 \le 1$), add the box $-2 \le x_i \le 2$, and suppose $f_0$, $f_1$ and their gradients have been evaluated at the two feasible points $(0.6, 0.8)$ and $(1, 0)$. Build the piecewise-linear relaxation, solve it (with a certificate), and state the certified interval for $p^\star$.
17. **(Concept)** True or false? Give a reason. (a) All four center methods of this chapter are affine invariant. (b) If $x^{(k+1)}$ is in the interior of $P_k$, then $P_{k+1} \ne P_k$, even for a neutral cut. (c) The analytic center depends only on the set $P_k$. (d) Dropping a redundant inequality can increase $\operatorname{vol}(P_k)$. (e) Kelley's lower bounds $L^{(k)}$ never decrease. (f) The CG method needs fewer queries than bisection on the real line.
18. **(Application)** A minimax estimate of a location from data $y = (3, 7, 4, 10)$ minimizes $f(c) = \max_i|y_i - c|$. Use bisection on $[0, 16]$ with tolerance $r = 0.1$, where the oracle returns the sign of a subgradient $\operatorname{sign}(c - y_j)$ for a maximizing index $j$. (a) Run it with an oracle that recognizes optimality when $0 \in \partial f(c)$. (b) Run it with the rule "use the first maximizing index" and no optimality check. Compare.

### Solutions

> **Solution 6.1**
>
> The maximum of $a^Tz$ over the box is $|a_1| + |a_2|$, attained at a vertex, so $a^Tz \le b$ is valid exactly when $|a_1| + |a_2| \le b$.
>
> (a) Valid ($1 \le 1$); $a^Tx = 3 > 1$: deep cut. (b) Valid; $a^Tx = 3 = b$: neutral cut. (c) Valid, but $a^Tx = 3 < 4$: not a cut, $x$ is not separated. (d) Valid ($1 + 1 = 2 \le 2$); $a^Tx = 3.5 > 2$: deep cut. (e) Valid; $a^Tx = 0.5 < 1$: not a cut (it would be a shallow cut in a multiple-cut answer). (f) Not valid: the box point $(1, -1)$ gives $z_1 - z_2 = 2 > 1$, so this inequality would cut off part of $X$.

> **Solution 6.2**
>
> (a) The pieces at $(-1, 0)$ are $-1$, $3$ and $1$, so $f(x) = 3$ with piece 2 active and $g = (-2, 1)$. Neutral cut: $-2(z_1 + 1) + z_2 \le 0$, i.e. $-2z_1 + z_2 \le 2$. Check at $x^\star = (\frac13, \frac23)$: $-\frac23 + \frac23 = 0 \le 2$.
>
> (b) Deep cut with $\bar f = 2$: $-2(z_1 + 1) + z_2 + 3 - 2 \le 0$, i.e. $-2z_1 + z_2 \le 1$. The neutral cut removes the part of the box with $z_2 > 2 + 2z_1$; for $z_1 \in [-2, 0]$ that is a vertical segment of length $2 - (2 + 2z_1) = -2z_1$, so the removed area is $\int_{-2}^0(-2z_1)\,dz_1 = 4$ and the kept fraction is $\frac{12}{16} = 0.75$. The deep cut removes $z_2 > 1 + 2z_1$: for $z_1 \in [-2, -1.5]$ the whole height 4 (area 2), for $z_1 \in [-1.5, 0.5]$ a length $1 - 2z_1$, with area $\int_{-1.5}^{0.5}(1 - 2z_1)\,dz_1 = [z_1 - z_1^2]_{-1.5}^{0.5} = 0.25 - (-3.75) = 4$. Total removed 6, kept fraction $\frac{10}{16} = 0.625$.
>
> (c) With $\bar f = 1$: $-2z_1 + z_2 - 2 + 3 - 1 \le 0$, i.e. $-2z_1 + z_2 \le 0$. Because piece 2 is affine, $g^T(z - x) + f(x) = -2z_1 + z_2 + 1$ is piece 2 itself, so the cut says "piece 2 at $z$ is at most $f^\star$". At $x^\star$ all three pieces equal $f^\star$, so the inequality holds with equality: $-\frac23 + \frac23 = 0$.

> **Solution 6.3**
>
> (a) Minimize $z_1 + z_2$ over the disk of radius 1 centered at $(1, 0)$: move from the center a distance 1 in the direction $-(1, 1)/\sqrt2$, so $x^\star = (1 - \frac1{\sqrt2}, -\frac1{\sqrt2}) \approx (0.2929, -0.7071)$ and $p^\star = 1 - \sqrt2 \approx -0.4142$.
>
> (b) $f_1(3, 1) = 4 + 1 - 1 = 4 > 0$, $\nabla f_1 = (2(3 - 1), 2\cdot 1) = (4, 2)$. Cut: $4 + 4(z_1 - 3) + 2(z_2 - 1) \le 0$, i.e. $4z_1 + 2z_2 \le 10$, or $2z_1 + z_2 \le 5$. At the query, $2\cdot 3 + 1 = 7 > 5$: a deep feasibility cut. At $x^\star$: $2(0.2929) - 0.7071 \approx -0.1213 \le 5$.
>
> (c) $f_1(1, 0.5) = 0.25 - 1 = -0.75 \le 0$: feasible, $f_0 = 1.5$, $g_0 = (1, 1)$. Neutral cut: $(z_1 - 1) + (z_2 - 0.5) \le 0$, i.e. $z_1 + z_2 \le 1.5$. The point $(1, 0.2)$ is feasible ($0.04 - 1 < 0$) with $f_0 = 1.2$, so $f_{\mathrm{best}} = 1.2$ and the deep cut is $z_1 + z_2 - 1.5 + 1.5 - 1.2 \le 0$, i.e. $z_1 + z_2 \le 1.2$. Both hold at $x^\star$ ($-0.4142$).
>
> (d) The infeasible point $(-1, -1)$ has $f_0 = -2 < p^\star$. Using $\bar f = -2$ in the deep cut at $(1, 0.5)$ would give $z_1 + z_2 \le -2$, which excludes $x^\star$ (where $z_1 + z_2 = -0.4142$). The deep cut is valid only when $\bar f \ge p^\star$, and the value at an infeasible point carries no such guarantee.

> **Solution 6.4**
>
> (a) For a minimizer $x^\star$: $\bar f \ge f^\star = f_0(x^\star) \ge f_0(x) + g^T(x^\star - x)$, by the subgradient inequality. Rearranging, $g^T(x^\star - x) + f_0(x) - \bar f \le 0$.
>
> (b) The neutral cut removes $N = \{z \mid g^T(z - x) > 0\}$ and the deep cut removes $D = \{z \mid g^T(z - x) > \bar f - f_0(x)\}$. Since $\bar f - f_0(x) < 0$, any $z$ with $g^T(z - x) > 0$ also has $g^T(z - x) > \bar f - f_0(x)$, so $N \subseteq D$. The point $z = x$ is in $D$ (its value $0$ exceeds the negative threshold) but not in $N$, so the inclusion is strict.
>
> (c) Take $f_0(z) = z^2$ on $\mathbf{R}$, $x = 1$, $g = 2$, and the invalid $\bar f = -3 < f^\star = 0$. The "cut" is $2(z - 1) + 1 + 3 \le 0$, i.e. $z \le -1$, which removes the minimizer $0$.

> **Solution 6.5**
>
> (a) The reflection $\sigma(z) = 2c - z$ maps $P$ onto itself and preserves volume ($|\det(-I)| = 1$). It maps $\{z \mid a^T(z - c) \le 0\}$ onto $\{z \mid a^T(c - z) \le 0\} = \{z \mid (-a)^T(z - c) \le 0\}$. So it maps the part of $P$ kept by the cut with normal $a$ onto the part kept by the cut with normal $-a$, and $\rho(a) = \rho(-a)$. Since $\rho(a) + \rho(-a) = 1$ (Theorem 6.3), $\rho(a) = \frac12$.
>
> (b) A box is centrally symmetric about its center, and all four centers of a box coincide with that center (it is the centroid, the center of the largest ball, the center of the largest ellipsoid, and, by symmetry and uniqueness, the analytic center of the $2n$ side inequalities). So the first query of every method is the center and its neutral cut keeps half the volume, as in Worked example 6.7.
>
> (c) The guarantee concerns *all* convex sets the method may meet. After the first cut, $P_1$ is no longer centrally symmetric in general, and for sets like triangles no point achieves $\frac12$ (Exercise 9). Central symmetry is the special case where the best possible factor is attained.

> **Solution 6.6**
>
> $f'(x) = 1 - 2/x$, so $x^\star = 2$. The half-length is $R = 3$, so $k = \lceil\log_2(3/0.05)\rceil = \lceil\log_260\rceil = \lceil 5.907\rceil = 6$.
>
> | $k$ | $x$ | $f'(x)$ | new $[l, u]$ |
> |---|---|---|---|
> | 1 | 3.5 | 0.4286 | [0.5, 3.5] |
> | 2 | 2 | 0 | [0.5, 2] |
> | 3 | 1.25 | −0.6 | [1.25, 2] |
> | 4 | 1.625 | −0.2308 | [1.625, 2] |
> | 5 | 1.8125 | −0.1034 | [1.8125, 2] |
> | 6 | 1.90625 | −0.0492 | [1.90625, 2] |
>
> The final length is $6/2^6 = 0.09375 \le 2r = 0.1$; after five steps it was $0.1875 > 0.1$. The midpoint $1.953125$ is $0.046875 \le 0.05$ from $x^\star$. At step 2 the query was exactly optimal ($f'(2) = 0$); the slides' rule treats it as "go left", which keeps $x^\star = 2$ as the right endpoint. An oracle that checked $f'(x) = 0$ would have stopped there.

> **Solution 6.7**
>
> $\ln(10^4) = 9.2103$, $\log_2(10^4) = 13.2877$.
>
> (a) CG: $50\cdot 9.2103/0.45868 \approx 1004.0$, and $1.5112\cdot 50\cdot 13.2877 \approx 1004.0$; the two forms agree because $1.5112 = \ln 2/0.45868$.
>
> (b) MVE with $\gamma = 1 - 1/50 = 0.98$: $-\ln 0.98 = 0.020203$, so $k \le 460.52/0.020203 \approx 22795$. The approximation $n^2\ln(R/r) = 2500\cdot 9.2103 \approx 23026$ is slightly larger, as it must be since $-\ln(1 - 1/n) \ge 1/n$.
>
> (c) $\gamma = \frac12$: $k \le n\log_2(R/r) = 50\cdot 13.2877 \approx 664.4$. The CG bound is $1.51$ times this ideal; the MVE bound is about 34 times it.

> **Solution 6.8**
>
> (a) Substitute $y = Tz + c$, so $dy = |\det T|\,dz$ and $y$ ranges over $TC + c$ as $z$ ranges over $C$:
>
> $\displaystyle \int_{TC + c}y\,dy = \int_C(Tz + c)\,|\det T|\,dz = |\det T|\Bigl(T\int_Cz\,dz + c\operatorname{vol}(C)\Bigr)$ and $\displaystyle \int_{TC + c}dy = |\det T|\operatorname{vol}(C).$
>
> Dividing, $\operatorname{cg}(TC + c) = T\operatorname{cg}(C) + c$.
>
> (b) By the chain rule for subgradients, $\tilde g = T^{-T}g$ is a subgradient of $\tilde f$ at $y = Tx + c$ whenever $g \in \partial f(x)$, and for $w = Tz + c$ we have $\tilde g^T(w - y) = g^TT^{-1}T(z - x) = g^T(z - x)$. So the cut at $y$ in the new coordinates is the image of the cut at $x$. Induction: if $\tilde P_k = TP_k + c$, then by (a) $y^{(k+1)} = \operatorname{cg}(\tilde P_k) = Tx^{(k+1)} + c$, the cuts correspond, and $\tilde P_{k+1} = TP_{k+1} + c$. (This assumes the oracle picks corresponding subgradients, e.g. in the piecewise-linear case the same active piece.)

> **Solution 6.9**
>
> (a) Base $AB$ of length 4, height 3: area $6$. $G = \frac13(A + B + C) = (\frac53, 1)$.
>
> (b) The line $z_2 = 1$ cuts off the top triangle with apex $C$, similar to $T$ with ratio $\frac{3 - 1}{3} = \frac23$, so its area is $\frac49\cdot 6 = \frac83$. Below: $6 - \frac83 = \frac{10}3$, fraction $\frac59$.
>
> (c) The median from $C$ ends at the midpoint $(2, 0)$ of $AB$. The two pieces are triangles with the same height 3 and bases of length 2, so each has area 3: fraction $\frac12$.
>
> (d) Suppose $\sup_a\rho(a) = \frac12$ at $q$. Since $\rho(a) + \rho(-a) = 1$, every $\rho(a) = \frac12$: every line through $q$ bisects the area. If $q$ is on the boundary, the cut whose kept side is all of $T$ (normal pointing outward across the side containing $q$) has $\rho = 1$, so $q$ is interior. The line through $q$ and vertex $A$ splits $T$ into two triangles with apex $A$, whose areas are proportional to the lengths into which it divides the opposite side; equal areas force it to pass through the midpoint, so it is the median from $A$. Likewise for $B$ and $C$, so $q$ lies on all three medians: $q = G$. But by (b) the line through $G$ parallel to a side gives $\frac59 \ne \frac12$. Contradiction.

> **Solution 6.10**
>
> (a) With $n = 3$, the cross-section at distance $s$ from the apex has area proportional to $s^2$, so $\bar s = \int_0^hs^3\,ds\big/\int_0^hs^2\,ds = \frac{h^4/4}{h^3/3} = \frac34h$. The sub-cone with apex side has volume fraction $(\frac34)^3 = \frac{27}{64}$, and the base side keeps $\frac{37}{64} \approx 0.578$.
>
> (b)
>
> | $n$ | $1 - (n/(n+1))^n$ | $1 - 1/n$ |
> |---|---|---|
> | 1 | 0.5 | 0 |
> | 2 | 0.5556 | 0.5 |
> | 3 | 0.5781 | 0.6667 |
> | 10 | 0.6145 | 0.9 |
>
> The cone fractions increase towards $1 - 1/e \approx 0.6321$ and never exceed it, consistent with Theorem 6.4. For $n = 1, 2$ the cone (an interval, a triangle) keeps more than the stated MVE factor $1 - 1/n$ when cut through its MVE center (the midpoint, the centroid), which is the inconsistency noted in Section 6.7; for $n \ge 3$ there is no conflict with this example.

> **Solution 6.11**
>
> (a) The LP is: maximize $r$ subject to $r \le z_1$, $z_1 + r \le 10$, $r \le z_2$, $z_2 + r \le 1$. The last two give $2r \le 1$, so $r \le \frac12$, attained with $z_2 = \frac12$ and any $z_1 \in [\frac12, 9.5]$: a whole segment of Chebyshev centers. The midpoint rule picks $(5, \frac12)$.
>
> (b) In $y$ coordinates the set is the unit square, with unique Chebyshev center $(\frac12, \frac12)$ and radius $\frac12$. Mapped back: $(5, \frac12)$. The largest *Euclidean* ball depends on the coordinates; in the original coordinates the "ball" of (b) is an ellipse with semi-axes 5 and $\frac12$.
>
> (c) $P_1$: $z_1 \le 2$, $-z_1 \le 2$, $z_2 \le 2$, $-z_2 \le 2$, $z_1 - 2z_2 \le 0$ (norm $\sqrt5$). Guess that the disk touches the left side, the top and the slanted side: center $(-2 + r, 2 - r)$, and the slanted constraint reads $(-2 + r) - 2(2 - r) + \sqrt5r \le 0$, i.e. $(3 + \sqrt5)r \le 6$, so $r = \frac{6}{3 + \sqrt5} = \frac{6(3 - \sqrt5)}{4} = \frac{9 - 3\sqrt5}{2} \approx 1.1459$ and the center is $(\frac{5 - 3\sqrt5}{2}, \frac{3\sqrt5 - 5}{2}) \approx (-0.8541, 0.8541)$. The other two constraints are slack: $z_1 + r = -2 + 2r \approx 0.29 \le 2$ and $-z_2 + r = -2 + 2r \le 2$. Certificate: multipliers $\mu$ on $-z_1 \le 2$, $z_2 \le 2$, $z_1 - 2z_2 \le 0$ with $\mu(-1, 0) + 2\mu(0, 1) + \mu(1, -2) = 0$ and $\mu(1 + 2 + \sqrt5) = 1$, i.e. $\mu = \frac{1}{3 + \sqrt5}$. Adding the three LP constraints with weights $\mu$, $2\mu$, $\mu$ cancels $x_c$ and gives $r(3 + \sqrt5)\mu \le 2\mu + 4\mu + 0$, i.e. $r \le \frac{6}{3 + \sqrt5}$ for every feasible $(x_c, r)$.

> **Solution 6.12**
>
> (a) $\phi = -\log z_1 - \log(1 - z_1) - \log z_2 - \log(1 - z_2)$ separates; $-\frac1{z_1} + \frac1{1 - z_1} = 0$ gives $z_1 = \frac12$, likewise $z_2 = \frac12$.
>
> (b) Now $-\frac1{z_1} + \frac2{1 - z_1} = 0$, so $1 - z_1 = 2z_1$, $z_1 = \frac13$; the center is $(\frac13, \frac12)$.
>
> (c) By symmetry $z_1 = z_2 = t$ with $-\frac1t + \frac1{1 - t} + \frac1{3 - 2t} = 0$. Multiplying by $t(1 - t)(3 - 2t)$: $-(1 - t)(3 - 2t) + t(3 - 2t) + t(1 - t) = 0$, i.e. $-(3 - 5t + 2t^2) + 3t - 2t^2 + t - t^2 = -5t^2 + 9t - 3 = 0$. The root in $(0, 1)$ is $t = \frac{9 - \sqrt{21}}{10} \approx 0.4417$: a redundant inequality still moves the center: it is pushed from $(\frac12, \frac12)$ away from the corner $(1, 1)$ nearest the extra inequality.
>
> (d) At $z = (1 - \frac{\sqrt2}{2}, \frac{\sqrt2}{4})$ the slacks are $z_1 = 1 - \frac{\sqrt2}{2}$, $z_2 = \frac{\sqrt2}{4}$, $1 - z_1 - z_2 = \frac{\sqrt2}{2} - \frac{\sqrt2}{4} = \frac{\sqrt2}{4}$, and $2 - z_1 = 1 + \frac{\sqrt2}{2}$. The $z_2$-equation $\frac1{z_2} = \frac1{1 - z_1 - z_2}$ holds since both slacks are $\frac{\sqrt2}{4}$. For $z_1$: $\frac1{1 - z_1 - z_2} + \frac1{2 - z_1} = 2\sqrt2 + \frac{2}{2 + \sqrt2} = 2\sqrt2 + (2 - \sqrt2) = 2 + \sqrt2$, and $\frac1{z_1} = \frac{2}{2 - \sqrt2} = 2 + \sqrt2$. Both stationarity conditions hold, and the barrier is strictly convex, so this is the analytic center.

> **Solution 6.13**
>
> $k = 1$: $f(0) = 1$, piece $1 - x$ active, $g = -1$; $\hat f^{(1)}(x) = 1 - x$, minimized over $[0, 4]$ at $x = 4$: $L^{(1)} = -3$, $U^{(1)} = 1$.
>
> $k = 2$: $f(4) = \max\{-3, 2\} = 2$, $g = \frac12$, tangent $2 + \frac12(x - 4) = \frac x2$. Now $\hat f^{(2)} = \max\{1 - x, \frac x2\} = f$. Its minimum is where $1 - x = \frac x2$, $x = \frac23$: $L^{(2)} = \frac13$, $U^{(2)} = 1$.
>
> $k = 3$: $f(\frac23) = \frac13$, so $U^{(3)} = \frac13 = L^{(3)}$: the gap is zero, and $x = \frac23$ is certified optimal with $p^\star = \frac13$.
>
> A piecewise-linear $f$ with finitely many pieces has finitely many distinct tangent planes (each is one of the pieces), so after finitely many steps the model equals $f$ wherever it matters and $L = p^\star$ is attained at a query point. For $x^2$ every tangent plane is a strict under-estimator away from its tangent point, so $\hat f^{(k)}(x^{(k+1)}) < f(x^{(k+1)})$ and the gap $3\cdot 4^{2-k}$ is positive for every $k$.

> **Solution 6.14**
>
> (a) Minimize $\frac{2}{0.2}x - \log x - \log(1 - x) = 10x - \log x - \log(1 - x)$. Derivative: $10 - \frac1x + \frac1{1 - x} = 0$; times $x(1 - x)$: $10x - 10x^2 - 1 + x + x = 0$, i.e. $10x^2 - 12x + 1 = 0$, root in $(0, 1)$: $x^\ast = \frac{12 - \sqrt{104}}{20} = \frac{6 - \sqrt{26}}{10} \approx 0.0901$. Bound: $p^\star \ge 0.0901 - 0.2 = -0.1099$. Multipliers $\lambda_1 = \frac{0.2}{2x^\ast} \approx 1.1099$ (for $-x \le 0$) and $\lambda_2 = \frac{0.2}{2(1 - x^\ast)} \approx 0.1099$ (for $x \le 1$); check $1 - \lambda_1 + \lambda_2 = 0$.
>
> (b) $0.0901 \ge 0.05$, so $x^\ast$ is feasible. The true optimum is $p^\star = 0.05$, and $f_0(x^\ast) - p^\star \approx 0.0401 \le \alpha = 0.2$, as Theorem 6.6 guarantees.
>
> (c) $\alpha$ takes the values $1, 0.2, 0.04, 0.008, 0.0016, 0.00032$. The first value $\le 10^{-3}$ is $5^{-5} = 0.00032$, after 5 reductions ($5^{-4} = 0.0016$ is still too large).

> **Solution 6.15**
>
> Here $g = 0$ and $F = 2I$, so $a^Tg + \|F^Ta\|_2 = 2\|a\|_2$ and the relevance ratio is $\frac{b}{2\|a\|_2}$.
>
> (a) $a = (1, 1)$: $2\sqrt2 \approx 2.828 \le 3$, so $z_1 + z_2 \le 3$ is proved redundant.
>
> (b) $2.828 > 2.5$: the test is inconclusive. The LP $\max\{z_1 + z_2 \mid z \in P\} = 2 \le 2.5$ shows it is redundant after all.
>
> (c) Ratios: $z_1 \le 0.5$: $\frac{0.5}{2} = 0.25$; $z_1 \le 1$: $0.5$; $z_1 + z_2 \le 2.5$: $\frac{2.5}{2.828} \approx 0.884$; $z_1 + z_2 \le 3$: $\approx 1.061$. Most relevant first: $z_1 \le 0.5$, $z_1 \le 1$, $z_1 + z_2 \le 2.5$, $z_1 + z_2 \le 3$; only the last has ratio above 1. Note that the ranking looks at each inequality against the ellipsoid separately: once $z_1 \le 0.5$ is added, $z_1 \le 1$ becomes redundant even though its ratio is only $0.5$.

> **Solution 6.16**
>
> At $(0.6, 0.8)$: $f_0 = 1.96 + 0.04 = 2$, $\nabla f_0 = (-2.8, -0.4)$, $f_1 = 0$, $\nabla f_1 = (1.2, 1.6)$. At $(1, 0)$: $f_0 = 1 + 1 = 2$, $\nabla f_0 = (-2, -2)$, $f_1 = 0$, $\nabla f_1 = (2, 0)$. The relaxation is
>
> minimize $\max\{4 - 2.8z_1 - 0.4z_2,\ 4 - 2z_1 - 2z_2\}$ subject to $1.2z_1 + 1.6z_2 \le 2$, $z_1 \le 1$ and $-2 \le z_i \le 2$ (the tangent planes of $f_0$ at the two points, and the linearizations of $f_1$, which are $1.2(z_1 - 0.6) + 1.6(z_2 - 0.8) \le 0$ and $2(z_1 - 1) \le 0$).
>
> At $z = (1, 0.5)$ both cut constraints are tight ($1.2 + 0.8 = 2$, $z_1 = 1$) and both pieces equal $4 - 2.8 - 0.2 = 1$ and $4 - 2 - 1 = 1$. Certificate: average the pieces with weights $\frac12, \frac12$: the objective is at least $4 - 2.4z_1 - 1.2z_2 = 4 - 0.75(1.2z_1 + 1.6z_2) - 1.5z_1 \ge 4 - 0.75\cdot 2 - 1.5\cdot 1 = 1$ on the feasible set. So $L = 1$. Both evaluated points are feasible with $f_0 = 2$, so $U = 2$, and $p^\star \in [1, 2]$; indeed $p^\star = 6 - 2\sqrt5 \approx 1.528$.

> **Solution 6.17**
>
> (a) False: the Chebyshev-center method is not (Worked example 6.9). (b) True: $x^{(k+1)}$ is an interior point of $P_k$ but lies on the boundary of, or outside, $P_{k+1}$, so the sets differ. (c) False: it depends on the list of inequalities (Worked example 6.10). (d) False: a redundant inequality is implied by the others, so dropping it leaves $P_k$ unchanged. (e) True: $\hat f^{(k+1)} \ge \hat f^{(k)}$ pointwise, so their infima over $C$ are ordered the same way. (f) False: on the real line the CG method *is* bisection, with exactly the same queries.

> **Solution 6.18**
>
> $f(c) = \max\{|c - 3|, |c - 7|, |c - 4|, |c - 10|\} = \max\{|c - 3|, |c - 10|\}$, minimized at the midrange $c^\star = 6.5$ with $f^\star = 3.5$. With $R = 8$ the bound is $\lceil\log_2 80\rceil = \lceil 6.32\rceil = 7$ steps.
>
> (a) $c = 8$: max at $y = 3$ (value 5), sign $+$: $u = 8$. $c = 4$: max at $y = 10$ (6), sign $-$: $l = 4$. $c = 6$: max at $y = 10$ (4): $l = 6$. $c = 7$: max at $y = 3$ (4): $u = 7$. $c = 6.5$: $|6.5 - 3| = |6.5 - 10| = 3.5$, a tie, so $\partial f(6.5) = [-1, 1] \ni 0$: the oracle declares $6.5$ optimal after 5 queries.
>
> (b) Without the check, at $c = 6.5$ the first maximizing index is $y_1 = 3$, sign $+$: $u = 6.5$. Then $c = 6.25$: $|6.25 - 10| = 3.75 > 3.25$, sign $-$, $l = 6.25$. $c = 6.375$: $3.625 > 3.375$, $l = 6.375$. The interval $[6.375, 6.5]$ has length $0.125 \le 0.2$, so the loop stops after 7 queries with midpoint $6.4375$, within $0.0625 \le 0.1$ of $c^\star$. Both runs succeed; the optimality check saved two queries.

## 6.15 Summary

Localization methods turn each subgradient evaluation into a half-space that cannot contain a solution. A cutting-plane oracle either certifies that the query point is in the target set or returns a separating hyperplane $a^Tz \le b$; the cut is neutral if it passes through the query point and deep if the query point is strictly on the removed side. Subgradients produce cuts for every standard convex problem: objective cuts $g^T(z - x) \le 0$ (deep when a valid $\bar f$ is known), feasibility cuts $f_j(x) + g_j^T(z - x) \le 0$ (always deep), and, in the epigraph form, the tangent-plane cut $f_0(x) + g^T(z - x) \le s$ together with $s \le f_0(x)$.

The intersection of the initial box with all cuts is the localization polyhedron $P_k \supseteq X$. Volume measures how much we still do not know, and its logarithm counts bits. A guaranteed per-step reduction factor $\gamma$ gives at most $n\log(R/r)/\log(1/\gamma)$ queries before a point of $X$ is found. No query rule can guarantee better than $\gamma = \frac12$, which bisection achieves on the line. So the query point should be a center. The center of gravity guarantees $1 - 1/e$ in every dimension but cannot be computed in high dimensions. The MVE center is affine invariant and computable by a convex program, with a dimension-dependent guarantee. The Chebyshev center is an LP but is not affine invariant. The analytic center is computed by Newton's method, works well in practice, extends to nonlinear cuts, and depends on the inequality description. Practical methods add multiple cuts and prune inequalities. Piecewise-linear under-estimators built from the same subgradients give LP lower bounds and hence a certified stopping rule $U - L \le \epsilon$; Kelley's method is the extreme case that queries the minimizer of that model.

- Cut at $x$: $a^Tz \le b$ on $X$ and $a^Tx \ge b$; neutral if $a^Tx = b$, deep if $a^Tx > b$.
- Objective cut $g^T(z - x) \le 0$; deep objective cut $g^T(z - x) + f_0(x) - f_{\mathrm{best}} \le 0$; feasibility cut $f_j(x) + g_j^T(z - x) \le 0$.
- Iteration bound: $k \le n\log(R/r)/\log(1/\gamma)$; for CG, $\gamma = 1 - 1/e$ and $k \lesssim 2.18\,n\log(R/r) = 1.51\,n\log_2(R/r)$.
- $\rho(a) + \rho(-a) = 1$, so the worst-case factor is at least $\frac12$; bisection attains it with $\lceil\log_2(R/r)\rceil$ steps.
- Centers: CG (affine invariant, hard), MVE ($\max\log\det B$ s.t. $\|Ba_i\|_2 + a_i^Td \le b_i$), Chebyshev ($\max r$ s.t. $a_i^Tx_c + r\|a_i\|_2 \le b_i$, not affine invariant), analytic ($\min -\sum\log(b_i - a_i^Tx)$, depends on the description).
- Pruning: ellipsoid test $a_i^Tg + \|F^Ta_i\|_2 \le b_i$ proves redundancy; keep about $3n$ to $5n$ most relevant inequalities.
- Lower bound: minimize the piecewise-linear relaxation (an LP); Kelley: $x^{(k+1)} = \operatorname{argmin}_C\hat f^{(k)}$ with $L^{(k)} \le p^\star \le U^{(k)}$; barrier cutting-plane: $p^\star \ge f_0(x^{\ast(k)}) - \alpha^{(k)}$.

## Sources

Course materials (Stanford EE364b, Convex Optimization II, [course website](https://web.stanford.edu/class/ee364b/)):

- S. Boyd and L. Vandenberghe, *Localization and Cutting-Plane Methods*, notes for EE364b, Stanford University (dated April 9, 2018): motivation and advantages (introduction); cutting-planes, neutral and deep cuts (Section 1); cuts for unconstrained, quasiconvex, feasibility and inequality constrained problems (Section 2); the basic localization algorithm, measuring uncertainty by diameter, volume and log-volume, the volume-based iteration bound, choosing the query point and $\rho(a) + \rho(-a) = 1$ (Section 3); bisection, the center-of-gravity method with the $1 - 1/e$ bound and iteration counts, the MVE, Chebyshev-center and analytic-center methods (Section 4); multiple cuts, dropping and pruning constraints with the ellipsoid test and relevance ranking, nonlinear cuts (Section 5); the epigraph cutting-plane method (Section 6); piecewise-linear lower bounds and stopping criteria (Section 7). Used throughout Sections 6.1–6.13.
- *Localization and Cutting-Plane Methods*, lecture slides (EE364b, Stanford University), slides 1–28: the same topics, including the bisection algorithm with the sign of $f'$, the CG theorem and convergence slides, the remarks on MVE ("if cutting-plane oracle cost is not small, MVE is a good practical method"), Chebyshev ("not affine invariant; sensitive to scaling") and ACCPM ("can be computed using infeasible start Newton method"), and the epigraph and lower-bound slides.
- *EE364b Exercises* (Boyd, Duchi, Pilanci), Section 5, Exercises 5.1–5.3: Kelley's cutting-plane algorithm with the bounds $L^{(k)}$ and $U^{(k)}$; the Chebyshev center cutting-plane algorithm on a piecewise-linear function over the unit cube; the barrier cutting-plane algorithm. Exercise 7.4 (Kelley's method with proximal regularization) is mentioned in Section 6.12. Theorem 6.6 is the result asked for in Exercise 5.3(a), proved here in full; Exercise 14 and Worked example 6.15 are adapted from Exercise 5.3; Worked example 6.13 and Exercise 13 illustrate Exercise 5.1 on author-chosen functions.
- All worked examples, exercises and numerical experiments (the running example, the comparison of Section 6.10, Figures 6.1–6.6 and both interactives) are author-built; none reproduces the course's own data. The tie-breaking rule for non-unique Chebyshev centers, the triangle and cone computations, the observation that the stated MVE volume factor fails for $n \le 2$, and the Kelley analysis on $x^2$ are the author's.

Supplementary references (not part of the course materials; named in the notes or standard background):

- S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Sections 8.4.2 (maximum-volume inscribed ellipsoid) and 8.5.1 (Chebyshev center), cited by the notes; Chapter 9–11 background on Newton's method and barrier methods (supplementary).
- B. Grünbaum, "Partitions of mass-distributions and of convex bodies by hyperplanes", *Pacific Journal of Mathematics* 10 (1960), the source of Theorem 6.4 (supplementary; the course states the result without naming or proving it).
- The originators named in the notes: D. J. Newman and A. Yu. Levin (center of gravity method); S. P. Tarasov, L. G. Khachiyan and I. I. Èrlikh (MVE method); J. Elzinga and T. G. Moore (Chebyshev-center method); J.-L. Goffin and J.-P. Vial (ACCPM), with analyses by Yu. Nesterov and by D. S. Atkinson and P. M. Vaidya (supplementary; not consulted directly).
