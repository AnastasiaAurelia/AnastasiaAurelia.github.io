## 17.1 A production plan that breaks under a half-percent error

Every optimization model is built from numbers somebody measured, estimated or guessed. A chemist measures the fraction of active ingredient in a raw material, an analyst estimates the mean return of a stock, an engineer reads a resistance off a datasheet. None of these numbers is exact. Classical optimization ignores this: it takes the data as given and pushes the solution as far as the data allow, usually onto the boundary of several constraints at once. If the true data differ slightly from the nominal data, a solution that sits exactly on a boundary may fall off it.

The EE364b notes *Optimization with Uncertain Data* (John Duchi, 2018) open with an example that Ben-Tal, El Ghaoui and Nemirovski use in their book on robust optimization: a small drug-production linear program. Its four variables are the amounts $x_1, x_2$ of two raw materials bought and the amounts $x_3, x_4$ of two drugs produced. The problem is

$$
\begin{aligned}
\text{minimize}\quad & 100x_1 + 199.9x_2 - 5500x_3 - 6100x_4\\
\text{subject to}\quad & -0.01x_1 - 0.02x_2 + 0.5x_3 + 0.6x_4 \le 0\\
& x_1 + x_2 \le 1000\\
& 90x_3 + 100x_4 \le 2000\\
& 40x_3 + 50x_4 \le 800\\
& 100x_1 + 199.9x_2 + 700x_3 + 800x_4 \le 100000\\
& x \succeq 0 .
\end{aligned}
$$

The objective is the cost of the raw materials minus the revenue from the drugs, so minimizing it maximizes profit. The first constraint is the one that matters for us. Raw material 1 contains 1% of an active agent and raw material 2 contains 2%; one unit of drug 1 needs 0.5 units of agent and one unit of drug 2 needs 0.6 units. The constraint says that the drugs cannot use more agent than the raw materials supply. The next three constraints are capacity limits and the fifth is a budget. The symbol $x \succeq 0$ means every component of $x$ is nonnegative.

An LP solver returns the nominal optimum

$$
x^{\rm nom} = (0,\ 438.789,\ 17.552,\ 0), \qquad \text{profit} = 8819.66 .
$$

It buys only raw material 2, makes only drug 1, and both the agent balance and the budget hold with equality. Why raw material 2? Per unit of active agent, raw material 1 costs $100/0.01 = 10000$ and raw material 2 costs $199.9/0.02 = 9995$. Raw material 2 is cheaper by one twentieth of one percent, and the LP, which has no sense of proportion, bets everything on that difference.

Now suppose the agent content of raw material 2 is not exactly 2%. The notes assume the content of raw material 1 may be off by up to 0.5% of its value ($0.01 \pm 0.00005$) and that of raw material 2 by up to 2% ($0.02 \pm 0.0004$). These are tiny errors for a chemical assay.

> **Worked example 17.1: what a 2% assay error does to the nominal plan**
>
> Write the true agent content of raw material 2 as $0.02 + e$ with $|e| \le 0.0004$. The nominal plan buys $x_2 = 438.789$ and plans $x_3 = 17.552$, which uses exactly the agent the plan expects: $0.5 \cdot 17.552 = 8.776 = 0.02 \cdot 438.789$.
>
> If $e > 0$ there is more agent than needed and the plan still works. If $e < 0$ the agent balance is violated, and the simplest repair is to make less of drug 1: the largest feasible amount is $x_3' = (0.02 + e)\,x_2/0.5$. Each unit of drug 1 not produced loses its revenue 5500, while the raw material has already been bought. So the profit becomes
>
> $P(e) = 5500\,x_3' - 199.9\,x_2 = 8819.66 + 5500 \cdot \frac{e\,x_2}{0.5} = 8819.66 + 4\,826\,678\,e$.
>
> At the worst case $e = -0.0004$: $x_3' = 0.0196 \cdot 438.789/0.5 = 17.2005$ and the profit is $6888.99$, a loss of $1930.67$, which is $21.89\%$ of the nominal profit. At $e = -0.0002$ the loss is $10.95\%$.
>
> If $e$ is uniformly distributed on $[-0.0004, 0.0004]$, the relative loss is 0 with probability $1/2$ and otherwise uniform on $[0, 0.2189]$. The probability of losing at least 15% of the profit is $\tfrac12(1 - 0.15/0.2189) = 0.157$: roughly one batch in six.

The notes run a Monte Carlo experiment of this kind, with $10^4$ random perturbations of both uncertain entries and a repair rule that may cut both drugs. They report that in at least 25% of the experiments at least 15% of the profit is lost, often 20% or more. Our exact calculation uses the simplest repair rule and gives a somewhat smaller frequency, but the message is the same: a perturbation of one data entry by 2% destroys a fifth of the profit.

The cure suggested by the notes is to demand that the constraints hold for *every* admissible value of the uncertain entries. With $x \succeq 0$, the agent constraint $(-0.01 + \Delta_{11})x_1 + (-0.02 + \Delta_{12})x_2 + 0.5x_3 + 0.6x_4 \le 0$ holds for all $|\Delta_{11}| \le 0.00005$ and $|\Delta_{12}| \le 0.0004$ exactly when it holds for the worst values $\Delta_{11} = 0.00005$, $\Delta_{12} = 0.0004$. So the robust problem is the same LP with the first row replaced by

$$
-0.00995\,x_1 - 0.0196\,x_2 + 0.5x_3 + 0.6x_4 \le 0 .
$$

Its solution is $x^{\rm rob} = (877.732,\ 0,\ 17.467,\ 0)$ with profit $8294.57$, which is $5.95\%$ below the nominal profit. The notes report the same conclusion: the robust plan gives up at most about 6%. In exchange, the robust plan is feasible for every admissible assay, so its profit is guaranteed. The switch from raw material 2 to raw material 1 has a simple explanation: per unit of *guaranteed* agent, raw material 1 costs $100/0.00995 = 10050.25$ and raw material 2 costs $199.9/0.0196 = 10198.98$, so the order of the two prices flips.

The figure compares the two plans as the true agent content of raw material 2 varies.

<!-- visual:f17-1 -->

Read it from left to right. On the left the true content is below 2% and the nominal plan (falling line) loses profit linearly, down to 6888.99 at a content of 1.96%. On the right the content is higher than expected and the nominal plan earns its full 8819.66, but no more. The robust plan (flat line at 8294.57) does not care: its profit is the same for every admissible content. Robustness is a form of insurance with a premium of 5.95%.

This is the pattern of the whole chapter. Robust optimization replaces a single nominal data value by a set of possible values and asks for a solution that is feasible for all of them. This chapter answers the three questions that the notes pose: is this useful, can it be computed, and how should the set of possible values be chosen?

## 17.2 The robust counterpart of a convex problem

### The general formulation

Let $\mathcal{U}$ be a nonempty set, called the **uncertainty set**, whose elements $u$ describe the possible values of the uncertain data. Let $f_0 : \mathbb{R}^n \to \mathbb{R}$ be a convex objective and let $f_i : \mathbb{R}^n \times \mathcal{U} \to \mathbb{R}$, $i = 1, \ldots, m$, be constraint functions such that $f_i(\cdot, u)$ is convex in $x$ for each fixed $u \in \mathcal{U}$. Following the notes, the **robust convex optimization problem** is

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x, u) \le 0 \quad \text{for all } u \in \mathcal{U},\quad i = 1, \ldots, m .
\end{aligned}
$$

The original problem with one fixed data value $\bar u$, that is, with constraints $f_i(x, \bar u) \le 0$, is called the **nominal** problem. A point that satisfies all the robust constraints is **robustly feasible**. Each robust constraint is really infinitely many constraints, one for every $u$; such a constraint is called *semi-infinite* (finitely many variables, infinitely many constraints).

> **Proposition 17.1 (the robust problem is convex)**
>
> Define $F_i(x) = \sup_{u \in \mathcal{U}} f_i(x, u)$, allowing the value $+\infty$. The robust problem is equivalent to minimizing $f_0(x)$ subject to $F_i(x) \le 0$ for $i = 1, \ldots, m$, and each $F_i$ is a convex function. Hence the robust problem is a convex optimization problem.

**Proof.** For a fixed $x$, the inequality $f_i(x, u) \le 0$ holds for every $u \in \mathcal{U}$ exactly when the largest of these values, the supremum $F_i(x)$, is at most 0. So the two problems have the same feasible set and the same objective.

For convexity, take $x, y$ and $\theta \in [0, 1]$. For each fixed $u$, convexity of $f_i(\cdot, u)$ gives

$$
f_i(\theta x + (1 - \theta)y, u) \le \theta f_i(x, u) + (1 - \theta) f_i(y, u) \le \theta F_i(x) + (1 - \theta)F_i(y) .
$$

The right-hand side does not depend on $u$, so taking the supremum over $u$ on the left gives $F_i(\theta x + (1 - \theta)y) \le \theta F_i(x) + (1 - \theta)F_i(y)$. ∎

This is the familiar rule "a pointwise supremum of convex functions is convex", which the notes invoke. Notice what it does *not* say. It says the robust problem is convex; it does not say we can *evaluate* $F_i$. Computing $F_i(x)$ means solving a maximization problem over $u$, and in general maximizing a function that is convex in $u$ is hard. Section 17.3 shows how hard.

### Three conventions

The notes make three simplifying choices, each without loss of generality.

**Constraint-wise uncertainty.** A robust constraint must hold for all $u$, and so must every other robust constraint. Nothing couples the worst cases of different constraints: constraint 1 may be at its worst for one $u$ and constraint 2 for another, and both must still hold. So we can study one robust constraint at a time. In particular, if the data of constraint $i$ live in a set $\mathcal{U}_i$, it makes no difference whether we think of one uncertainty set $\mathcal{U}_1 \times \cdots \times \mathcal{U}_m$ or of separate sets.

**A certain objective.** If the objective is uncertain too, say $f_0(x, u)$, we minimize the worst-case objective $\sup_u f_0(x, u)$. In epigraph form this is: minimize $t$ over $(x, t)$ subject to $f_0(x, u) - t \le 0$ for all $u \in \mathcal{U}$. The new objective $t$ is certain, and the uncertainty has moved into one more robust constraint.

**No robust equality constraints.** An equality like $(a + u)^Tx = b$ for all $u$ in a set with nonempty interior forces $u^Tx$ to be constant on that set, and so forces $x = 0$ (Exercise 1). As the notes put it, robust equalities make sense only for very restrictive sets $\mathcal{U}$. Equalities that are certain, such as the budget $\mathbf{1}^Tx = 1$ of a portfolio, are of course allowed.

### Only the convex hull matters

For constraints that are affine in the data, as in all robust LPs, the shape of $\mathcal{U}$ matters only through its convex hull.

> **Lemma 17.2 (convex hull)**
>
> Suppose $f(x, \cdot)$ is convex in $u$ for each $x$ (for example affine, as for $f(x, u) = (a + u)^Tx - b$). Then $f(x, u) \le 0$ for all $u \in \mathcal{U}$ if and only if $f(x, u) \le 0$ for all $u \in \operatorname{conv}\mathcal{U}$.

**Proof.** One direction is immediate because $\mathcal{U} \subseteq \operatorname{conv}\mathcal{U}$. For the other, any $u \in \operatorname{conv}\mathcal{U}$ is a finite convex combination $u = \sum_k \theta_k u_k$ with $u_k \in \mathcal{U}$, $\theta_k \ge 0$, $\sum_k\theta_k = 1$. By convexity in $u$, $f(x, u) \le \sum_k\theta_k f(x, u_k) \le 0$. ∎

So a robust LP protected against the eight corners of a cube is protected against the whole cube, and a set of finitely many scenarios $\{u_1, \ldots, u_K\}$ gives the same robust constraint as its convex hull, a polytope. Exercise 4 extends the lemma to closures.

### The three questions

The notes organize the subject around three questions. Is robustness useful? Section 17.1 already suggests yes, and we will also see that robustness can encode probabilistic guarantees. What can be computed? This is where most of the mathematics lies: we need the supremum $F_i(x)$ to have a representation by a few convex inequalities, so that the robust problem stays in a class we can solve. And how should $\mathcal{U}$ be chosen? Too small a set gives no protection; too large a set gives solutions so conservative that, in the words of the notes, they "lose essentially any advantage over non-robust optimization". The notes stress that the main tool for the second question is duality, which turns a "for all $u$" into an "there exists a multiplier", and that probability is a good guide for the third.

## 17.3 Robustness can be hard

Before learning the tractable cases, it helps to see why tractability cannot be taken for granted. The notes consider a single convex quadratic constraint with box uncertainty:

$$
\|Ax + Bu\|_2 \le 1 \quad \text{for all } u \text{ with } \|u\|_\infty \le 1 .
$$

Here $\|u\|_\infty = \max_j |u_j|$, so the uncertainty set is the cube $[-1, 1]^n$. For fixed $x$ the function $u \mapsto \|Ax + Bu\|_2$ is convex, and the constraint is a perfectly respectable member of the family of Section 17.2.

Take $A = 0$. Then the robust constraint says $u^TB^TBu \le 1$ for all $u$ in the cube. We need the maximum of the convex function $q(u) = u^TB^TBu$ over the cube. A convex function on a polytope attains its maximum at a vertex (a point of the cube is a convex combination of vertices, and Lemma 17.2's argument shows $q$ is at most the largest vertex value). The vertices are the sign vectors $u \in \{-1, 1\}^n$. So checking the robust constraint means computing

$$
\max_{u \in \{-1, 1\}^n} u^TB^TBu ,
$$

the maximum of a quadratic form over sign vectors. This is the hard problem of Chapter 15.

> **Proposition 17.3 (robust feasibility can be as hard as MAXCUT)**
>
> Checking whether $\|Bu\|_2 \le 1$ for all $\|u\|_\infty \le 1$ is at least as hard as computing the maximum cut of a weighted graph.

**Proof.** For a graph with nonnegative weights $w_{ij}$, Chapter 15 writes the cut value of the partition encoded by $u \in \{-1, 1\}^n$ as $\tfrac14 u^TLu$, where $L$ is the weighted Laplacian: $L_{ii} = \sum_j w_{ij}$ and $L_{ij} = -w_{ij}$ for $i \ne j$. The Laplacian is positive semidefinite, because $u^TLu = \sum_{i<j} w_{ij}(u_i - u_j)^2 \ge 0$. So it has a factorization $L = B^TB$ (for example $B = L^{1/2}$). For any number $c > 0$, the maximum cut is at most $c$ exactly when $\max_{u \in \{-1,1\}^n} u^T(B/\sqrt{4c})^T(B/\sqrt{4c})u \le 1$, that is, when the robust constraint holds for the matrix $B/\sqrt{4c}$. An algorithm for checking robust feasibility therefore answers every question "is the maximum cut at most $c$?". For integer weights the maximum cut is an integer between $0$ and the total weight, so bisection on $c$ computes it with polynomially many such questions. ∎

MAXCUT is NP-hard, and, as the notes mention citing Håstad, it is NP-hard even to approximate within some constant factor. So no efficient exact algorithm for this robust constraint is expected.

> **Worked example 17.2: the worst case sits at a corner**
>
> Let $B = \begin{bmatrix} 1 & 2\\ 3 & -1\end{bmatrix}$ and $\mathcal{U} = [-1, 1]^2$. The four vertices give $B(1, 1) = (3, 2)$ and $B(1, -1) = (-1, 4)$, and the other two are their negatives. So $\max_{\mathcal U}\|Bu\|_2 = \max\{\sqrt{13}, \sqrt{17}\} = \sqrt{17} = 4.1231$, attained at $u = \pm(1, -1)$.
>
> Compare a point on an edge, $u = (1, 0)$: $\|Bu\|_2 = \|(1, 3)\|_2 = \sqrt{10} = 3.1623$, smaller as predicted. The largest singular value of $B$ is $\|B\|_2 = 3.1926$, and since $\|u\|_2 \le \sqrt2$ on the square, $\|Bu\|_2 \le \sqrt2 \cdot 3.1926 = 4.5150$. This easy bound is valid but not tight; computing the exact value required enumerating $2^n$ vertices. For $n = 2$ that is four vectors, for $n = 60$ it is more than $10^{18}$.

The lesson is not that robust optimization is hopeless; it is that the pair (constraint, uncertainty set) must be chosen so that the inner maximization over $u$ is easy. For a linear function of $u$ over a set we understand, it nearly always is. The rest of the chapter develops these good cases.

## 17.4 Robust linear programs: support functions and dual norms

### One robust linear inequality

Consider a linear program $\min\{c^Tx : (A + U)x \preceq b\}$ whose constraint matrix is uncertain. By constraint-wise uncertainty it is enough to study one row. Write the row as $a + u$, with nominal value $a \in \mathbb{R}^n$ and perturbation $u \in \mathcal{U}$:

$$
(a + u)^Tx \le b \quad \text{for all } u \in \mathcal{U} .
$$

The worst case of the left-hand side is $a^Tx + \sup_{u \in \mathcal{U}} u^Tx$. The function

$$
S_{\mathcal U}(x) = \sup_{u \in \mathcal{U}} u^Tx
$$

is called the **support function** of the set $\mathcal{U}$, so the robust inequality is exactly

$$
a^Tx + S_{\mathcal U}(x) \le b .
$$

The support function is convex in $x$ (a supremum of linear functions) and positively homogeneous: $S_{\mathcal U}(tx) = tS_{\mathcal U}(x)$ for $t \ge 0$. Geometrically, $S_{\mathcal U}(x)$ measures how far the set $\mathcal{U}$ extends in the direction $x$. Robust LP is the art of choosing sets whose support functions we can write down.

### Norm balls and dual norms

The simplest choice, and the first in the notes, is **interval uncertainty**: every component of $u$ lies in $[-\delta, \delta]$, that is, $\mathcal{U} = \{u : \|u\|_\infty \le \delta\}$. To maximize $u^Tx = \sum_j u_jx_j$ over this box, choose each $u_j$ separately: the term $u_jx_j$ is largest at $u_j = \delta\operatorname{sign}(x_j)$, where it equals $\delta|x_j|$. Therefore

$$
\sup_{\|u\|_\infty \le \delta}(a + u)^Tx = a^Tx + \delta\|x\|_1 ,
$$

and the robust inequality is $a^Tx + \delta\|x\|_1 \le b$.

The pattern is general. For any norm $\|\cdot\|$ on $\mathbb{R}^n$, its **dual norm** is defined by

$$
\|y\|_\ast = \sup_{\|u\| \le 1} u^Ty .
$$

By homogeneity, $\sup_{\|u\| \le \delta} u^Tx = \delta\|x\|_\ast$.

> **Proposition 17.4 (norm-ball uncertainty)**
>
> For $\mathcal{U} = \{u : \|u\| \le \delta\}$, the robust inequality $(a + u)^Tx \le b$ for all $u \in \mathcal{U}$ is equivalent to $a^Tx + \delta\|x\|_\ast \le b$. In particular: the box $\|u\|_\infty \le \delta$ gives $a^Tx + \delta\|x\|_1 \le b$; the ball $\|u\|_2 \le \delta$ gives $a^Tx + \delta\|x\|_2 \le b$; the diamond $\|u\|_1 \le \delta$ gives $a^Tx + \delta\|x\|_\infty \le b$.

**Proof.** The first statement is the definition of the dual norm plus the identity $\sup_{\|u\| \le \delta} u^Tx = \sup_{\|v\| \le 1}(\delta v)^Tx = \delta\|x\|_\ast$, using the substitution $u = \delta v$. The box case was computed above. For the Euclidean ball, the Cauchy–Schwarz inequality gives $u^Tx \le \|u\|_2\|x\|_2 \le \delta\|x\|_2$, with equality at $u = \delta x/\|x\|_2$ (any $u$ if $x = 0$). For the diamond, $u^Tx \le \sum_j|u_j||x_j| \le \|x\|_\infty\sum_j|u_j| \le \delta\|x\|_\infty$, with equality at $u = \delta\operatorname{sign}(x_k)e_k$ where $k$ is an index with $|x_k| = \|x\|_\infty$ and $e_k$ is the $k$th unit vector. ∎

The box and diamond cases are linear-programming representable: $\|x\|_1 \le s$ is the same as the existence of $y$ with $-y \preceq x \preceq y$ and $\mathbf{1}^Ty \le s$, and $\|x\|_\infty \le s$ is the same as $-s\mathbf{1} \preceq x \preceq s\mathbf{1}$. So with box or diamond uncertainty a robust LP is again an LP, with $n$ extra variables at most. The Euclidean ball gives a second-order cone constraint; Section 17.6 returns to it.

The next figure shows the three maximizations geometrically.

<!-- visual:f17-2 -->

In each panel the shaded set is $\mathcal{U}$ (with $\delta = 1$) and the arrow is $x = (2, 1)$. The worst perturbation is the point of $\mathcal{U}$ that is farthest in the direction of $x$: the corner $(1, 1)$ of the box, giving $u^Tx = 3 = \|x\|_1$; the point $x/\|x\|_2 = (0.894, 0.447)$ of the disk, giving $\sqrt5 = 2.236 = \|x\|_2$; and the vertex $(1, 0)$ of the diamond, giving $2 = \|x\|_\infty$. The dashed line through each worst point is perpendicular to $x$ and touches the set without cutting it: that is the meaning of a support function. Bigger sets have bigger support functions, and the diamond is inside the disk, which is inside the box.

### A robust LP you can see

> **Worked example 17.3: the price of robustness in the plane**
>
> Maximize $x_1 + x_2$ subject to $x_1 + 2x_2 \le 4$, $2x_1 + x_2 \le 4$ and $x \succeq 0$. The nominal optimum is the vertex where both constraints are tight: $x_1 = x_2 = 4/3$, with value $8/3 = 2.6667$.
>
> Now let both constraint rows be uncertain, each perturbed by its own $u$ in a set of radius $\rho = 0.5$, while $x \succeq 0$ stays certain. Because $x \succeq 0$, we have $\|x\|_1 = x_1 + x_2$.
>
> Box: the first robust constraint is $x_1 + 2x_2 + 0.5(x_1 + x_2) \le 4$, that is $1.5x_1 + 2.5x_2 \le 4$, and the second is $2.5x_1 + 1.5x_2 \le 4$. The problem is symmetric under swapping $x_1$ and $x_2$, so (averaging any optimal point with its mirror image, which is feasible and has the same value by convexity) there is a symmetric optimum $x_1 = x_2 = s$ with $4s = 4$. So $x = (1, 1)$ and the value is $2$.
>
> Disk: by symmetry again, $3s + 0.5\sqrt2\,s = 4$, so $s = 4/3.7071 = 1.0790$ and the value is $2.1580$.
>
> Diamond: $\|x\|_\infty = s$ on the diagonal, so $3s + 0.5s = 4$, $s = 1.1429$, value $2.2857$.
>
> The **price of robustness**, the fraction of the nominal value given up, is $1 - 2/2.6667 = 25\%$ for the box, $19.07\%$ for the disk and $14.29\%$ for the diamond. Larger uncertainty sets cost more. In general, for radius $\rho$ the three values are $8/(3 + 2\rho)$, $8/(3 + \sqrt2\rho)$ and $8/(3 + \rho)$.
>
> Sanity check at the box solution $x = (1, 1)$: the worst perturbation of row 1 is $u = 0.5(1, 1)$, giving $(1.5, 2.5)^T(1, 1) = 4$, exactly on the bound.

Why is the optimum only symmetric "by averaging"? Because the swap of coordinates maps the feasible set onto itself and leaves the objective unchanged; if $x$ is optimal, so is its mirror image $\bar x$, and so is $\tfrac12(x + \bar x)$ by convexity of the feasible set. It is a useful trick whenever a convex problem has a symmetry.

Use the interactive figure to watch the robust feasible region shrink.

<!-- visual:i17-1 -->

Move the radius slider and switch between box, disk and diamond. The light polygon is the nominal feasible set; the darker region is the robust feasible set $\{x : a_i^Tx + \rho\|x\|_\ast \le b_i\}$. The robust boundary is polygonal for the box and the diamond (the diamond's boundary bends on the diagonal $x_1 = x_2$, where the largest coordinate of $x$ switches) and curved for the disk, because $\|x\|_2$ is not piecewise linear. Turn on "sample data" to draw many perturbed constraint lines $(a_i + u)^Tx = b_i$ with random $u$ in the set: the robust region is exactly what survives all of them. Because $a^Tx + \rho\|x\|_\ast$ is positively homogeneous in $x$, the robust boundary is easy to trace along rays from the origin: in the direction of a unit vector $d$ with $a^Td > 0$, the boundary of constraint $i$ moves in from distance $b_i/(a_i^Td)$ to distance $b_i/(a_i^Td + \rho\|d\|_\ast)$.

### The portfolio example: maximal protection

The notes use portfolio selection as a running example. There are $n$ assets. Investing one unit of wealth in asset $i$ returns the random amount $R_i$, with mean $\mathbf{E}R_i = \mu_i$. The fraction of wealth in asset $i$ is $x_i$, so $x \succeq 0$ and $\mathbf{1}^Tx = 1$, and the total return is $R^Tx$. Maximizing the expected return

$$
\text{maximize } \mu^Tx \quad \text{subject to } \mathbf{1}^Tx = 1,\ x \succeq 0
$$

is a linear program whose solution puts everything into the asset with the largest mean (a linear function on the probability simplex is maximized at a vertex).

Suppose instead we know only that $R_i \in [\mu_i - u_i, \mu_i + u_i]$, with $u_1 \ge u_2 \ge \cdots \ge u_n = 0$, the last asset being a bank account with a certain return. The most conservative robust problem maximizes the worst-case return:

$$
\text{maximize} \ \sum_{i=1}^n \inf_{|v_i| \le u_i}(\mu_i + v_i)x_i \quad \text{subject to } \mathbf{1}^Tx = 1,\ x \succeq 0 .
$$

Since $x_i \ge 0$, each infimum is attained at $v_i = -u_i$, and the problem becomes the LP of maximizing $\sum_i(\mu_i - u_i)x_i$. Its solution is the vertex with the largest worst-case return $\mu_i - u_i$.

The notes choose $\mu_i = 1.05 + 0.3(n - i)/n$ and $u_i = 0.05 + 0.5(n - i)/n$, except $u_n = 0$. With $n = 100$: asset 1 has $\mu_1 = 1.347$ and $u_1 = 0.545$, so its return lies in $[0.802, 1.892]$; the worst-case returns $\mu_i - u_i = 1 - 0.2(n - i)/n$ are all at most 1 for $i < n$, while the bank pays a certain 1.05. So the nominal solution is $x^{\rm nom} = e_1$ (everything in the riskiest asset) and the robust solution is $x^{\rm con} = e_n$ (everything in the bank). If $R_1$ is uniform on its interval, the nominal portfolio does worse than the bank with probability $(1.05 - 0.802)/1.09 = 22.75\%$; the conservative portfolio earns exactly 5%, and nothing more.

Neither is satisfying. The conservative solution protects against the event that *every* asset simultaneously takes its worst value, which, for many independent assets, is absurdly unlikely. Section 17.6 shows that a smaller, ellipsoidal uncertainty set calibrated by probability gives a much better trade-off.
## 17.5 Polyhedral and conic uncertainty: duality turns "for all" into "there exists"

### Polyhedral sets

Norm balls are special. A more flexible family is the polyhedra. Following the notes, let

$$
\mathcal{U} = \{u \in \mathbb{R}^n : Fu + g \succeq 0\},
$$

with $F \in \mathbb{R}^{k \times n}$ and $g \in \mathbb{R}^k$, so $\mathcal{U}$ is described by $k$ linear inequalities. Boxes, diamonds, simplices and "budgets of uncertainty" are all of this form. The robust inequality $(a + u)^Tx \le b$ for all $u \in \mathcal{U}$ requires the support function $S_{\mathcal U}(x) = \sup\{u^Tx : Fu + g \succeq 0\}$, which is the optimal value of a linear program in $u$. We cannot write it in closed form in general, but we do not need to: duality lets us replace the inner maximization by a minimization, and a minimization can be merged with the outer problem.

The Lagrangian of the inner problem, with multiplier $\lambda \succeq 0$ for the constraint $Fu + g \succeq 0$, is

$$
L(u, \lambda) = x^Tu + \lambda^T(Fu + g) = (x + F^T\lambda)^Tu + \lambda^Tg .
$$

As a function of $u$ this is affine, so its supremum over all $u \in \mathbb{R}^n$ is $+\infty$ unless the coefficient vector vanishes:

$$
\sup_u L(u, \lambda) = \begin{cases} \lambda^Tg & \text{if } F^T\lambda + x = 0,\\ +\infty & \text{otherwise.}\end{cases}
$$

The dual problem minimizes this over $\lambda \succeq 0$.

> **Theorem 17.5 (robust LP with polyhedral uncertainty)**
>
> Let $\mathcal{U} = \{u : Fu + g \succeq 0\}$ be nonempty. Then $\sup_{u \in \mathcal U}u^Tx = \inf\{\lambda^Tg : F^T\lambda + x = 0,\ \lambda \succeq 0\}$, and the robust inequality $(a + u)^Tx \le b$ for all $u \in \mathcal{U}$ holds if and only if there exists $\lambda \in \mathbb{R}^k$ with
>
> $a^Tx + \lambda^Tg \le b, \qquad F^T\lambda + x = 0, \qquad \lambda \succeq 0$.

**Proof.** *If such a $\lambda$ exists, $x$ is robustly feasible.* Take any $u \in \mathcal{U}$. Using $x = -F^T\lambda$,

$$
u^Tx = -u^TF^T\lambda = -\lambda^T(Fu) \le \lambda^Tg ,
$$

where the inequality holds because $Fu \succeq -g$ and $\lambda \succeq 0$ give $\lambda^TFu \ge -\lambda^Tg$. Hence $(a + u)^Tx \le a^Tx + \lambda^Tg \le b$.

*Conversely, if $x$ is robustly feasible, such a $\lambda$ exists.* Robust feasibility means the LP $\max\{u^Tx : Fu + g \succeq 0\}$ is feasible (as $\mathcal{U} \ne \emptyset$) and bounded by $b - a^Tx$. By strong duality for linear programs, its dual $\min\{\lambda^Tg : F^T\lambda + x = 0,\ \lambda \succeq 0\}$ has an optimal solution $\lambda^\star$ with the same value: $(\lambda^\star)^Tg = S_{\mathcal U}(x) \le b - a^Tx$. This $\lambda^\star$ satisfies the three conditions. The same argument proves the identity for the support function (both sides are $+\infty$ when the primal is unbounded and the dual infeasible). ∎

Read the theorem as a recipe. Inside a robust LP, replace each robust row by the three conditions, and treat $\lambda$ as an additional variable of the outer problem. The conditions are linear in $(x, \lambda)$ jointly, so the robust LP becomes an ordinary LP with $k$ extra variables per uncertain row. The notes summarize: a robust LP with polyhedral uncertainty is a standard LP "of essentially the same size". The quantifier "for all $u$" has been replaced by "there exists $\lambda$", and existence quantifiers are what optimization handles naturally: the solver searches for $\lambda$ along with $x$.

The two halves of the proof deserve separate names. The first half uses only *weak* duality and so needs no assumption on the description (not even nonemptiness): exhibiting a dual certificate $\lambda$ always proves robust feasibility. The second half uses *strong* duality and is what makes the reformulation exact rather than merely safe.

> **Worked example 17.4: a triangle of perturbations**
>
> Let $\mathcal{U} = \{u \in \mathbb{R}^2 : u_1 \ge -1,\ u_2 \ge -1,\ u_1 + u_2 \le 1\}$, the triangle with vertices $(-1, -1)$, $(2, -1)$ and $(-1, 2)$. In the form $Fu + g \succeq 0$,
>
> $F = \begin{bmatrix} 1 & 0\\ 0 & 1\\ -1 & -1\end{bmatrix}, \qquad g = \begin{bmatrix} 1\\ 1\\ 1\end{bmatrix}$.
>
> Take $x = (2, 1)$. *Primal side:* by Lemma 17.2 the supremum is attained at a vertex. The values are $u^Tx = -3$, $3$ and $0$, so $S_{\mathcal U}(x) = 3$, attained at $u = (2, -1)$.
>
> *Dual side:* the condition $F^T\lambda + x = 0$ reads $\lambda_1 - \lambda_3 = -2$ and $\lambda_2 - \lambda_3 = -1$, so $\lambda_1 = \lambda_3 - 2$ and $\lambda_2 = \lambda_3 - 1$. Nonnegativity forces $\lambda_3 \ge 2$, and the dual objective is $\lambda^Tg = 3\lambda_3 - 3$, smallest at $\lambda_3 = 2$. So $\lambda^\star = (0, 1, 2)$ with value 3, matching the primal.
>
> Complementary slackness checks out: at $u = (2, -1)$ the first constraint $u_1 \ge -1$ is slack (and $\lambda_1^\star = 0$), the other two are tight (and their multipliers are positive).
>
> If $a = (1, 1)$ and $b = 6$, the robust constraint asks $a^Tx + \lambda^Tg = 3 + 3 = 6 \le 6$: the point $x = (2, 1)$ is robustly feasible, exactly on the boundary.

### Conic uncertainty

The notes then take the most general convex description: let $K \subseteq \mathbb{R}^k$ be a closed convex cone and

$$
\mathcal{U} = \{u \in \mathbb{R}^n : Fu + g \succeq_K 0\},
$$

where $y \succeq_K 0$ means $y \in K$. (A *cone* is a set closed under multiplication by nonnegative scalars; the cone inequality is defined in Boyd and Vandenberghe, Sections 4.6 and 5.9.) The **dual cone** is $K^\ast = \{v : v^Ty \ge 0 \text{ for all } y \in K\}$. Polyhedra are the case $K = \mathbb{R}^k_+$, with $K^\ast = K$. The Euclidean ball is the case of the second-order cone, and sets described by linear matrix inequalities are the case of the positive semidefinite cone; both of these cones are also self-dual.

The argument is identical with $\lambda \succeq_{K^\ast} 0$: the Lagrangian is $L(u, \lambda) = u^Tx + \lambda^T(Fu + g)$, and for any $u \in \mathcal U$ and $\lambda \in K^\ast$ we have $\lambda^T(Fu + g) \ge 0$ by the definition of the dual cone, so $L(u, \lambda) \ge u^Tx$. The only new ingredient is a constraint qualification for strong duality: the notes assume a **Slater point**, some $\bar u$ with $F\bar u + g$ in the relative interior of $K$.

> **Theorem 17.6 (robust LP with conic uncertainty)**
>
> If $\mathcal{U} = \{u : Fu + g \succeq_K 0\}$ has a Slater point, then $(a + u)^Tx \le b$ for all $u \in \mathcal{U}$ if and only if there is $\lambda$ with
>
> $a^Tx + \lambda^Tg \le b, \qquad x + F^T\lambda = 0, \qquad \lambda \succeq_{K^\ast} 0$.

The proof repeats that of Theorem 17.5 word for word, with conic strong duality (which holds under the Slater condition and gives an attained dual optimum) in place of LP duality. The "if" direction again needs no assumption: for $u \in \mathcal U$, $u^Tx = -\lambda^T Fu \le \lambda^Tg$ because $\lambda^T(Fu + g) \ge 0$.

### Linear programs with semidefinite uncertainty

The notes' Example 3 is the most important instance. Let $A_0, A_1, \ldots, A_k$ be symmetric $p \times p$ matrices and let the uncertainty set be described by a linear matrix inequality (LMI):

$$
\mathcal{U} = \Big\{u \in \mathbb{R}^k : A_0 + \sum_{i=1}^k u_iA_i \succeq 0\Big\} .
$$

Here $\succeq 0$ means positive semidefinite. Such sets, called *spectrahedra*, include polyhedra (diagonal $A_i$), ellipsoids and many more. A row is perturbed as $a + Pu$ with $P \in \mathbb{R}^{n \times k}$. For a symmetric multiplier $\Lambda \succeq 0$ the pairing of matrices is the trace inner product $\operatorname{Tr}(\Lambda M) = \sum_{ij}\Lambda_{ij}M_{ij}$, and

$$
L(u, \Lambda) = (P^Tx)^Tu + \operatorname{Tr}\Big(\Lambda\big(A_0 + \sum_i u_iA_i\big)\Big) = \operatorname{Tr}(\Lambda A_0) + \sum_{i=1}^k\big((P^Tx)_i + \operatorname{Tr}(\Lambda A_i)\big)u_i .
$$

The supremum over $u$ is finite exactly when every coefficient of $u_i$ vanishes. With the positive semidefinite cone being self-dual, Theorem 17.6 gives:

> **Corollary 17.7 (robust LP constraint with LMI uncertainty)**
>
> If some $\bar u$ has $A_0 + \sum_i\bar u_iA_i \succ 0$, then $(a + Pu)^Tx \le b$ for all $u \in \mathcal{U}$ if and only if there is a symmetric matrix $\Lambda \succeq 0$ with
>
> $a^Tx + \operatorname{Tr}(\Lambda A_0) \le b, \qquad (P^Tx)_i + \operatorname{Tr}(\Lambda A_i) = 0 \quad (i = 1, \ldots, k)$.

A robust LP whose uncertainty is described by LMIs is therefore a semidefinite program. This is our first meeting with robust optimization producing SDPs; Section 17.9 meets more.

> **Worked example 17.5: a disk written as an LMI**
>
> Take $p = k = 2$ and
>
> $A_0 = \begin{bmatrix} 1 & 0\\ 0 & 1\end{bmatrix}, \quad A_1 = \begin{bmatrix} 1 & 0\\ 0 & -1\end{bmatrix}, \quad A_2 = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}, \qquad A_0 + u_1A_1 + u_2A_2 = \begin{bmatrix} 1 + u_1 & u_2\\ u_2 & 1 - u_1\end{bmatrix}$.
>
> A symmetric $2 \times 2$ matrix is positive semidefinite exactly when its diagonal entries and its determinant are nonnegative. The determinant is $1 - u_1^2 - u_2^2$, so $\mathcal{U}$ is the unit disk, and $u = 0$ is a Slater point. By Proposition 17.4 we already know the answer: with $w = P^Tx$, $\sup_{\mathcal U}u^Tw = \|w\|_2$.
>
> Let us recover it from Corollary 17.7 for $w = (3, 4)$. Write $\Lambda = \begin{bmatrix} p & q\\ q & r\end{bmatrix}$. Then $\operatorname{Tr}(\Lambda A_1) = p - r$, $\operatorname{Tr}(\Lambda A_2) = 2q$ and $\operatorname{Tr}(\Lambda A_0) = p + r$. The equality constraints are $p - r = -3$ and $2q = -4$. We minimize $p + r$ subject to $\Lambda \succeq 0$, that is $p, r \ge 0$ and $pr \ge q^2 = 4$. With $s = p + r$, $pr = (s^2 - (p - r)^2)/4 = (s^2 - 9)/4$, so $pr \ge 4$ means $s^2 \ge 25$, $s \ge 5$. The minimum is $s = 5$ at $p = 1$, $r = 4$, $q = -2$:
>
> $\Lambda^\star = \begin{bmatrix} 1 & -2\\ -2 & 4\end{bmatrix} \succeq 0, \qquad \operatorname{Tr}(\Lambda^\star A_0) = 5 = \|(3, 4)\|_2$.
>
> The worst perturbation is $u^\star = w/\|w\|_2 = (0.6, 0.8)$. At $u^\star$ the LMI matrix is $\begin{bmatrix} 1.6 & 0.8\\ 0.8 & 0.4\end{bmatrix}$, which is singular (determinant $0.64 - 0.64 = 0$), so $u^\star$ is on the boundary; and $\operatorname{Tr}\big(\Lambda^\star\begin{bmatrix} 1.6 & 0.8\\ 0.8 & 0.4\end{bmatrix}\big) = 1.6 - 3.2 + 1.6 = 0$, the matrix form of complementary slackness.

## 17.6 Norm-based uncertainty: robust LPs as second-order cone programs

### Ellipsoids

Section 17.4 used balls centred at the nominal row. A more useful model stretches the ball differently in different directions. Following the notes, let $P \in \mathbb{R}^{n \times k}$ and let the row be $a + Pu$ with $\|u\| \le 1$ for some norm. When the norm is Euclidean, the set of possible rows $\{a + Pu : \|u\|_2 \le 1\}$ is an **ellipsoid** centred at $a$, with semi-axes given by the singular vectors and singular values of $P$. Directly from the definition of the dual norm,

$$
\sup_{\|u\| \le 1}(a + Pu)^Tx = a^Tx + \sup_{\|u\| \le 1}u^T(P^Tx) = a^Tx + \|P^Tx\|_\ast .
$$

> **Proposition 17.8 (ellipsoidal uncertainty gives a second-order cone constraint)**
>
> $(a + Pu)^Tx \le b$ for all $\|u\|_2 \le 1$ if and only if $a^Tx + \|P^Tx\|_2 \le b$.

The constraint $\|P^Tx\|_2 \le b - a^Tx$ is a second-order cone (SOC) constraint: a Euclidean norm of an affine function bounded by an affine function. A robust LP with ellipsoidal uncertainty in each row is therefore a **second-order cone program** (SOCP), a problem class solved by interior-point methods almost as efficiently as LPs. Compare the box: the box is a polytope with $2^n$ vertices yet gives a simple LP constraint, while the ellipsoid has infinitely many extreme points yet gives a single SOC constraint. What counts is not the number of extreme points but whether the support function is easy.

Why prefer ellipsoids over boxes? Because a sum of many independent small errors behaves like a Gaussian, and Gaussians have ellipsoidal level sets. The portfolio example makes this precise.

### The portfolio example: a probabilistic guarantee

Return to the portfolio of Section 17.4, and assume now that the returns $R_1, \ldots, R_n$ are *independent*, with $R_i \in [\mu_i - u_i, \mu_i + u_i]$ and $\mathbf{E}R_i = \mu_i$. Rather than guaranteeing a return for every possible outcome, we ask for a return $t$ that is exceeded with probability at least $1 - \epsilon$:

$$
\text{maximize } t \quad \text{subject to } \operatorname{Prob}\Big(\sum_i R_ix_i \ge t\Big) \ge 1 - \epsilon,\quad \mathbf{1}^Tx = 1,\ x \succeq 0 .
$$

This is a *value at risk* problem; the notes point out that it is not convex in general, and Chapter 18 studies such chance constraints in depth. Here we only need one probability inequality, which the notes take from Hoeffding.

**Hoeffding's inequality** (stated here; proved in Chapter 18). If $Z_1, \ldots, Z_n$ are independent with $\mathbf{E}Z_i = 0$ and $Z_i \in [-c_i, c_i]$, then for every $s \ge 0$,

$$
\operatorname{Prob}\Big(\sum_i Z_i \le -s\Big) \le \exp\Big(-\frac{s^2}{2\sum_i c_i^2}\Big) .
$$

Apply it to $Z_i = (R_i - \mu_i)x_i$, which has range $[-u_ix_i, u_ix_i]$ because $x_i \ge 0$. With $s = \kappa\|\operatorname{diag}(u)x\|_2$, where $\operatorname{diag}(u)$ is the diagonal matrix with diagonal $u$, the right-hand side is $\exp(-\kappa^2/2)$. Choosing

$$
\kappa = \sqrt{2\log(1/\epsilon)}
$$

makes it equal to $\epsilon$. So for every fixed portfolio $x$,

$$
\operatorname{Prob}\Big(R^Tx \ge \mu^Tx - \kappa\|\operatorname{diag}(u)x\|_2\Big) \ge 1 - \epsilon .
$$

The guaranteed level is a concave function of $x$, and maximizing it is the SOCP

$$
\text{maximize } \mu^Tx - \kappa\|\operatorname{diag}(u)x\|_2 \quad \text{subject to } \mathbf{1}^Tx = 1,\ x \succeq 0 .
$$

In robust language, this is the robust constraint $(\mu + w)^Tx \ge t$ for all $w$ in the ellipsoid $\mathcal{U} = \{\operatorname{diag}(u)v : \|v\|_2 \le \kappa\}$, by Proposition 17.8 with $P = \kappa\operatorname{diag}(u)$. (The notes write this set with a scaling $\operatorname{diag}(u)^{-1/2}$; the form above, with semi-axes $\kappa u_i$, is the one that matches the SOCP.) The probability $\epsilon$ has become the radius $\kappa$ of an ellipsoid.

> **Key idea: the ellipsoid need not contain the randomness**
>
> The guarantee holds even though the random vector $R - \mu$ is usually *outside* $\mathcal{U}$. Write $R_i - \mu_i = u_iv_i$ with $v_i$ uniform on $[-1, 1]$; then $\mathbf{E}\|v\|_2^2 = (n-1)/3$ (the bank has no randomness). For $n = 100$ this is $33$, while $\kappa^2 = 2\log(5000) = 17.03$ for $\epsilon = 2 \times 10^{-4}$. A set that contained $R - \mu$ with probability $1 - \epsilon$ would need to be much larger and would give a much more conservative answer. The robust constraint only needs to protect the single direction $x$ that we actually choose, and in a fixed direction random errors largely cancel.

### Solving the robust portfolio exactly

The SOCP has a beautiful explicit solution, which also lets us check numbers by hand. Write $g_i = \mu_i - \mu_n > 0$ for the excess mean of risky asset $i < n$ over the bank, $d_i = u_i > 0$, and let $y = (x_1, \ldots, x_{n-1})$ be the risky weights; the bank gets $x_n = 1 - \mathbf{1}^Ty$. The objective becomes $\mu_n + g^Ty - \kappa\|Dy\|_2$ with $D = \operatorname{diag}(d)$, to be maximized over $y \succeq 0$, $\mathbf{1}^Ty \le 1$. For a number $\nu$ define

$$
\varphi(\nu) = \sum_{i < n}\frac{(g_i - \nu)_+^2}{d_i^2}, \qquad (z)_+ = \max(z, 0) .
$$

$\varphi$ is continuous and nonincreasing, and it vanishes for $\nu \ge \max_i g_i$.

> **Proposition 17.9 (structure of the robust portfolio)**
>
> If $\varphi(0) \le \kappa^2$, the robust portfolio is the bank and its guaranteed return is $\mu_n$. Otherwise let $\nu^\star > 0$ solve $\varphi(\nu^\star) = \kappa^2$. Then an optimal portfolio is
>
> $y_i^\star = \frac{(g_i - \nu^\star)_+/d_i^2}{\sum_{j<n}(g_j - \nu^\star)_+/d_j^2}, \qquad x_n^\star = 0,$
>
> and the optimal guaranteed return is exactly $\mu_n + \nu^\star$.

**Proof.** *Upper bound.* Let $y$ be feasible and $\nu \ge 0$ with $\varphi(\nu) \le \kappa^2$. Then

$$
g^Ty = \sum_i(g_i - \nu)y_i + \nu\,\mathbf{1}^Ty \le \sum_i(g_i - \nu)_+y_i + \nu ,
$$

using $y \succeq 0$ (so $(g_i - \nu)y_i \le (g_i - \nu)_+y_i$) and $\nu\mathbf{1}^Ty \le \nu$. By Cauchy–Schwarz,

$$
\sum_i(g_i - \nu)_+y_i = \sum_i\frac{(g_i - \nu)_+}{d_i}\,(d_iy_i) \le \sqrt{\varphi(\nu)}\,\|Dy\|_2 \le \kappa\|Dy\|_2 .
$$

Hence $g^Ty - \kappa\|Dy\|_2 \le \nu$ for every feasible $y$. If $\varphi(0) \le \kappa^2$, take $\nu = 0$: no portfolio beats the bank, and $y = 0$ achieves $\mu_n$. Otherwise take $\nu = \nu^\star$, which exists by continuity because $\varphi(0) > \kappa^2 > 0 = \varphi(\max_i g_i)$; it is positive.

*Attainment.* For $y^\star$, every inequality above is an equality: $\mathbf{1}^Ty^\star = 1$; $y_i^\star = 0$ whenever $g_i \le \nu^\star$; and $d_iy_i^\star$ is proportional to $(g_i - \nu^\star)_+/d_i$, the equality case of Cauchy–Schwarz, while $\sqrt{\varphi(\nu^\star)} = \kappa$. So $g^Ty^\star - \kappa\|Dy^\star\|_2 = \nu^\star$. ∎

The proposition says the robust investor sets a threshold $\nu^\star$, holds every risky asset whose excess mean beats it, in proportion to (excess over threshold)/(variance proxy $d_i^2$), and is rewarded with exactly the threshold as guaranteed excess return.

> **Worked example 17.6: the robust portfolio with 100 assets**
>
> Use the notes' formulas for $\mu_i$ and $u_i$ with $n = 100$ (the notes do not state $n$; their simulation reports a guaranteed return of "at least 1.08" at the same $\epsilon$, which with these formulas corresponds to a larger $n$, since the guarantee $1.05 + \nu^\star$ grows with $n$: about $1.110$ at $n = 200$ and $1.164$ at $n = 500$): $g_i = 0.3(100 - i)/100$, $d_i = 0.05 + 0.5(100 - i)/100$ for $i < 100$, and $\epsilon = 2 \times 10^{-4}$, so $\kappa = \sqrt{2\log 5000} = 4.1273$.
>
> First, $\varphi(0) = \sum_i g_i^2/d_i^2 = \sum_{k=1}^{99}\big(0.6k/(10 + k)\big)^2 = 21.859$ (with $k = 100 - i$; the terms grow from $0.003$ to $0.297$), which exceeds $\kappa^2 = 17.03$, so the bank is not optimal. Solving $\varphi(\nu) = 17.03$ numerically gives $\nu^\star = 0.015659$.
>
> Assets with $g_i \le 0.015659$, that is $0.3(100 - i)/100 \le 0.015659$, or $i \ge 95$, get zero weight. So the portfolio holds the 94 risky assets $i = 1, \ldots, 94$, the largest weight being $0.01476$; the bank gets nothing.
>
> The guaranteed return is $1.05 + 0.015659 = 1.06566$: with probability at least $1 - 2 \times 10^{-4}$ the portfolio grows by at least 6.57%. Its expected return is $\mu^Tx^\star = 1.19328$, and $\kappa\|Dy^\star\|_2 = 4.1273 \times 0.030920 = 0.12762 = 1.19328 - 1.06566$, as it must be.
>
> Compare: the nominal portfolio $e_1$ has expected return $1.347$ but falls below the bank with probability 22.75%; the conservative portfolio $e_{100}$ returns exactly 1.05.

The next figure shows the distribution of returns of the three portfolios.

<!-- visual:f17-3 -->

The wide flat histogram is the nominal portfolio: its return is uniform on $[0.802, 1.892]$. The spike at 1.05 is the bank. The narrow bell around 1.193 is the robust SOCP portfolio, whose standard deviation is only $0.0179$ because 94 independent errors average out. The vertical line at the guaranteed level 1.06566 lies more than seven standard deviations below its mean; Hoeffding's bound is cautious, but it is a proof, valid for every distribution with these ranges and independence. With $\epsilon = 2 \times 10^{-4}$ the robust portfolio essentially never falls below its guarantee, and it beats the bank in expectation by 14 percentage points.

## 17.7 Robust second-order cone constraints

### Splitting the constraint

The notes next robustify second-order cone constraints

$$
\|Ax + b\|_2 \le c^Tx + d ,
$$

with $A \in \mathbb{R}^{m \times n}$ having rows $a_i^T$, $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$ and $d \in \mathbb{R}$. Uncertainty may affect the left side (through $A$) and the right side (through $c$). Introduce a scalar $t$ and split:

$$
\|(A + \Delta)x + b\|_2 \le t \quad \text{for all } \Delta, \qquad t \le (c + u)^Tx + d \quad \text{for all } u \in \mathcal U .
$$

Because the two perturbations are independent and $t$ can be chosen freely, $x$ satisfies the original robust constraint exactly when some $t$ satisfies both. The right-hand side is a robust linear inequality, handled by Sections 17.4 to 17.6: for conic $\mathcal{U} = \{u : Fu + g \succeq_K 0\}$ with a Slater point, $t \le (c + u)^Tx + d$ for all $u \in \mathcal U$ if and only if there is $\lambda \succeq_{K^\ast} 0$ with $t \le c^Tx + d - \lambda^Tg$ and $x = F^T\lambda$ (apply Theorem 17.6 to the inequality $(-c - u)^Tx \le d - t$, whose perturbation $-u$ ranges over the set $\{u' : -Fu' + g \succeq_K 0\}$). So, as the notes conclude, we only need to robustify

$$
\|(A + \Delta)x + b\|_2 \le t .
$$

The answer depends on the shape of the set of $\Delta$. We treat three shapes in order of increasing difficulty: bounds on entries, bounds on rows, and a bound on the whole matrix.

### Interval uncertainty in the entries

Let $|\Delta_{ij}| \le \delta$ for all $i, j$. Write $r_i = a_i^Tx + b_i$ for the nominal residuals and $\Delta_i^T$ for the rows of $\Delta$.

> **Proposition 17.10 (robust SOC constraint, interval uncertainty)**
>
> $\sup_{|\Delta_{ij}| \le \delta}\|(A + \Delta)x + b\|_2 = \Big\|\big(|r_1| + \delta\|x\|_1,\ \ldots,\ |r_m| + \delta\|x\|_1\big)\Big\|_2$.
>
> Consequently $\|(A + \Delta)x + b\|_2 \le t$ for all such $\Delta$ if and only if there is $z \in \mathbb{R}^m$ with $\|z\|_2 \le t$ and $z_i \ge |a_i^Tx + b_i| + \delta\|x\|_1$ for $i = 1, \ldots, m$.

**Proof.** The $i$th component of $(A + \Delta)x + b$ is $r_i + \Delta_i^Tx$, and it depends only on row $i$ of $\Delta$. By Proposition 17.4, $|r_i + \Delta_i^Tx| \le |r_i| + \|\Delta_i\|_\infty\|x\|_1 \le |r_i| + \delta\|x\|_1$, with equality for $\Delta_i = \delta\sigma_i\operatorname{sign}(x)$, where $\sigma_i = \operatorname{sign}(r_i)$ (take $\sigma_i = 1$ if $r_i = 0$) and $\operatorname{sign}(x)$ is applied componentwise. Since the rows can be chosen independently, all $m$ components reach their maximal absolute values simultaneously. The Euclidean norm is increasing in the absolute value of each component, so the supremum of the norm is the norm of the componentwise maxima.

For the representation: if $z$ exists, then $\|w\|_2 \le \|z\|_2 \le t$ for the vector $w$ of componentwise maxima, since $0 \le w_i \le z_i$. Conversely take $z = w$. ∎

Each condition $z_i \ge |a_i^Tx + b_i| + \delta\|x\|_1$ is a pair of linear inequalities in $(x, z, y)$ once $\|x\|_1$ is replaced by $\mathbf{1}^Ty$ with $-y \preceq x \preceq y$. So the robust SOC constraint is one SOC constraint $\|z\|_2 \le t$ plus $O(m + n)$ linear inequalities.

### Row-wise ellipsoidal uncertainty

Next let each row vary in its own ellipsoid: row $i$ is $a_i + P_iu_i$ with $P_i \in \mathbb{R}^{n \times k}$ and $\|u_i\|_2 \le 1$, the $u_i$ independent of each other. Exactly as before, component $i$ depends only on $u_i$, its largest absolute value is $|r_i| + \|P_i^Tx\|_2$ by Proposition 17.8, and all rows can be at their worst simultaneously:

$$
\|(a_i + P_iu_i)^Tx + b_i\|_{i=1..m} \le t \ \ \forall u_i \quad \Longleftrightarrow \quad \exists z:\ \|z\|_2 \le t,\ \ z_i \ge |a_i^Tx + b_i| + \|P_i^Tx\|_2 .
$$

Each condition $z_i \ge \pm(a_i^Tx + b_i) + \|P_i^Tx\|_2$ is an SOC constraint. As the notes say, robustness here costs no increase in complexity: an SOC constraint with row-wise ellipsoidal uncertainty is $O(m)$ SOC constraints.

> **Warning: one shared perturbation is a different model**
>
> The notes describe the rows as $a_i + P_iu$ with a single vector $u$ shared by all rows. The reformulation above is exact only when each row has its own $u_i$. If one $u$ drives all rows, the rows cannot all be at their worst simultaneously, and the SOC system above is a *safe* (conservative) approximation: every $x$ it accepts is robustly feasible, but it may reject some robustly feasible points. For example, with $n = 1$, $x = 1$, $a = b = 0$, $P_1^T = (1, 0)$ and $P_2^T = (0, 1)$, the shared model gives $\sup_{\|u\|_2 \le 1}\|(u_1, u_2)\|_2 = 1$, while the row-wise model gives $\|(1, 1)\|_2 = \sqrt2$ (Exercise 8). A shared ellipsoid leads to an SDP; Boyd and Vandenberghe, Section 6.4, treat that case.

> **Worked example 17.7: one residual, three uncertainty models**
>
> Let $A = \begin{bmatrix} 2 & -1\\ 1 & 1\end{bmatrix}$, $b = (-1, 0)$ and $x = (1, 2)$. The nominal residual is $r = Ax + b = (2 - 2 - 1,\ 1 + 2) = (-1, 3)$, with $\|r\|_2 = \sqrt{10} = 3.1623$. Also $\|x\|_1 = 3$ and $\|x\|_2 = \sqrt5 = 2.2361$.
>
> *Interval*, $|\Delta_{ij}| \le 0.1$: $z = (1 + 0.3,\ 3 + 0.3) = (1.3, 3.3)$ and the worst case is $\|z\|_2 = \sqrt{1.69 + 10.89} = \sqrt{12.58} = 3.5468$. The worst rows are $\Delta_1 = -0.1(1, 1)$ and $\Delta_2 = 0.1(1, 1)$; check row 1: $(1.9, -1.1)^T(1, 2) - 1 = -1.3$.
>
> *Row-wise Euclidean balls*, $\|\Delta_i\|_2 \le 0.1$ (that is, $P_i = 0.1I$): $z_i = |r_i| + 0.1\sqrt5$, so $z = (1.2236, 3.2236)$ and the worst case is $\|z\|_2 = 3.4480$.
>
> *Operator norm*, $\|\Delta\|_2 \le 0.1$ (the largest singular value): Section 17.8 shows the worst case is $\|r\|_2 + 0.1\|x\|_2 = 3.1623 + 0.2236 = 3.3859$.
>
> The three sets are nested: $\|\Delta\|_2 \le 0.1$ implies every row has $\|\Delta_i\|_2 \le 0.1$, which implies every entry has $|\Delta_{ij}| \le 0.1$. So the worst cases must decrease, and they do: $3.5468 \ge 3.4480 \ge 3.3859 \ge 3.1623$.

## 17.8 Matrix uncertainty, the S-lemma and a linear matrix inequality

### The problem

The third model bounds the whole perturbation matrix by its operator norm. Following the notes (with the scale $\delta$ absorbed into $P$), we want

$$
\|(A + P\Delta)x + b\|_2 \le t \quad \text{for all } \Delta \in \mathbb{R}^{p \times n} \text{ with } \|\Delta\|_2 \le 1 ,
$$

where $P \in \mathbb{R}^{m \times p}$ is given and $\|\Delta\|_2 = \sup_{\|v\|_2 = \|w\|_2 = 1}v^T\Delta w$ is the largest singular value. Unlike Section 17.7, the rows are now coupled: a matrix with small operator norm cannot push every row in its worst direction at once. That coupling is what makes the set less conservative, and also what makes the analysis harder. The notes need two tools: a Schur complement and the S-lemma.

### Tool 1: second-order cones as matrix inequalities

> **Lemma 17.11 (Schur complement form of a second-order cone)**
>
> For $y \in \mathbb{R}^m$ and $t \in \mathbb{R}$: $\|y\|_2 \le t$ if and only if $\begin{bmatrix} t & y^T\\ y & tI_m\end{bmatrix} \succeq 0$.

**Proof.** Call the matrix $M$. For $(s, v) \in \mathbb{R} \times \mathbb{R}^m$, $(s, v)^TM(s, v) = ts^2 + 2sy^Tv + t\|v\|_2^2$.

If $\|y\|_2 \le t$, then $t \ge 0$ and, by Cauchy–Schwarz, $ts^2 + 2sy^Tv + t\|v\|_2^2 \ge t s^2 - 2|s|\,t\|v\|_2 + t\|v\|_2^2 = t(|s| - \|v\|_2)^2 \ge 0$.

Conversely, suppose $M \succeq 0$. Its diagonal entry $t$ is nonnegative. If $y = 0$ we are done. Otherwise take $s = \|y\|_2$ and $v = -y$: the quadratic form is $t\|y\|_2^2 - 2\|y\|_2^3 + t\|y\|_2^2 = 2\|y\|_2^2(t - \|y\|_2) \ge 0$, so $t \ge \|y\|_2$. ∎

(The notes quote the general Schur complement lemma: if $X = \begin{bmatrix} A & B\\ B^T & C\end{bmatrix}$ with $A \succ 0$, then $X \succeq 0$ if and only if $C - B^TA^{-1}B \succeq 0$. Exercise 14 explores the eigenvalues of $M$.)

### Tool 2: the S-lemma, with proof

The S-lemma decides when one quadratic inequality implies another. Chapter 15 used its inhomogeneous form for QCQPs with one constraint and proved only the easy direction. The robust optimization notes prove the homogeneous form in an appendix by a randomization argument; we give that proof in full.

> **Theorem 17.12 (homogeneous S-lemma)**
>
> Let $\mathcal{A}, \mathcal{B}$ be symmetric $N \times N$ matrices and suppose some $\bar\xi$ has $\bar\xi^T\mathcal{A}\bar\xi > 0$. Then
>
> $\big(\xi^T\mathcal{A}\xi \ge 0 \implies \xi^T\mathcal{B}\xi \ge 0 \text{ for all } \xi\big) \quad\Longleftrightarrow\quad \text{there is } \lambda \ge 0 \text{ with } \mathcal{B} \succeq \lambda\mathcal{A}$.

**Proof.** *($\Leftarrow$)* If $\mathcal{B} \succeq \lambda\mathcal{A}$ with $\lambda \ge 0$, then $\xi^T\mathcal{B}\xi \ge \lambda\,\xi^T\mathcal{A}\xi \ge 0$ whenever $\xi^T\mathcal{A}\xi \ge 0$.

*($\Rightarrow$)* Assume the implication. Consider the semidefinite program

$$
p^\star = \min\ \operatorname{Tr}(\mathcal{B}X) \quad \text{subject to}\quad \operatorname{Tr}(\mathcal{A}X) \ge 0,\ \ \operatorname{Tr}(X) = 1,\ \ X \succeq 0 .
$$

Its feasible set is nonempty ($X = \bar\xi\bar\xi^T/\|\bar\xi\|_2^2$) and compact (a positive semidefinite matrix with trace 1 has all eigenvalues in $[0, 1]$), so a minimizer $X^\star$ exists.

*Step 1: $p^\star \ge 0$, by randomization.* Let $X^{1/2}$ denote the positive semidefinite square root of $X^\star$, set $\bar{\mathcal A} = X^{1/2}\mathcal{A}X^{1/2}$, and diagonalize $\bar{\mathcal A} = U\Lambda U^T$ with $U$ orthogonal and $\Lambda$ diagonal. Let $\zeta \in \{-1, 1\}^N$ be any sign vector and put $\xi = X^{1/2}U\zeta$. Then

$$
\xi^T\mathcal{A}\xi = \zeta^TU^T\bar{\mathcal A}U\zeta = \zeta^T\Lambda\zeta = \sum_{i=1}^N\Lambda_{ii}\zeta_i^2 = \operatorname{Tr}(\Lambda) = \operatorname{Tr}(\bar{\mathcal A}) = \operatorname{Tr}(\mathcal{A}X^\star) \ge 0 .
$$

The key point is that $\zeta_i^2 = 1$ makes this value the same for every sign vector. By the assumed implication, $\xi^T\mathcal{B}\xi \ge 0$ for every sign vector $\zeta$. Now average over $\zeta$ with independent uniformly random signs, for which $\mathbf{E}\,\zeta\zeta^T = I$:

$$
0 \le \mathbf{E}\,\xi^T\mathcal{B}\xi = \mathbf{E}\operatorname{Tr}\big(U^TX^{1/2}\mathcal{B}X^{1/2}U\,\zeta\zeta^T\big) = \operatorname{Tr}\big(U^TX^{1/2}\mathcal{B}X^{1/2}U\big) = \operatorname{Tr}(\mathcal{B}X^\star) = p^\star .
$$

(The last steps use the cyclic property of the trace and $UU^T = I$.)

*Step 2: duality.* With multipliers $\lambda \ge 0$ for $\operatorname{Tr}(\mathcal{A}X) \ge 0$, $\theta \in \mathbb{R}$ for $\operatorname{Tr}(X) = 1$ and $Z \succeq 0$ for $X \succeq 0$, the Lagrangian is

$$
L = \operatorname{Tr}(\mathcal{B}X) - \lambda\operatorname{Tr}(\mathcal{A}X) - \operatorname{Tr}(ZX) + \theta(\operatorname{Tr}(X) - 1) = \operatorname{Tr}\big((\mathcal{B} - \lambda\mathcal{A} - Z + \theta I)X\big) - \theta .
$$

Its infimum over symmetric $X$ is $-\theta$ if $\mathcal{B} - \lambda\mathcal{A} - Z + \theta I = 0$ and $-\infty$ otherwise. Eliminating $Z$, the dual problem is: maximize $-\theta$ subject to $\mathcal{B} - \lambda\mathcal{A} + \theta I \succeq 0$, $\lambda \ge 0$. The primal is strictly feasible: for small $\eta > 0$ the matrix $(1 - \eta)\bar\xi\bar\xi^T/\|\bar\xi\|_2^2 + \eta I/N$ is positive definite, has trace 1, and still has $\operatorname{Tr}(\mathcal{A}X) > 0$. Under this Slater condition, SDP strong duality holds and the dual optimum is attained: there are $\lambda^\star \ge 0$ and $\theta^\star$ with $-\theta^\star = p^\star \ge 0$ and $\mathcal{B} - \lambda^\star\mathcal{A} + \theta^\star I \succeq 0$. Then $\mathcal{B} \succeq \lambda^\star\mathcal{A} - \theta^\star I \succeq \lambda^\star\mathcal{A}$, because $-\theta^\star \ge 0$. ∎

(The notes cite strict feasibility via the rank-one matrix $\bar\xi\bar\xi^T/\|\bar\xi\|_2^2$; mixing in a little of the identity, as above, produces the positive definite point that the SDP form of Slater's condition asks for.)

The hypothesis $\bar\xi^T\mathcal{A}\bar\xi > 0$ cannot be dropped; Exercise 13 gives a counterexample. The S-lemma is special to *one* quadratic constraint: with two or more, the analogous statement fails in general, which is the gap between QCQPs and their SDP relaxations seen in Chapter 15.

### The LMI for matrix uncertainty

> **Theorem 17.13 (robust SOC constraint with operator-norm uncertainty)**
>
> Let $P \ne 0$ and write $r = Ax + b$. Then $\|(A + P\Delta)x + b\|_2 \le t$ for all $\|\Delta\|_2 \le 1$ if and only if there is a scalar $\lambda$ with
>
> $M(x, t, \lambda) = \begin{bmatrix} t & r^T & x^T\\ r & tI_m - \lambda PP^T & 0\\ x & 0 & \lambda I_n\end{bmatrix} \succeq 0$.

**Proof.** The proof is a chain of equivalences, each replacing a "for all" by a simpler statement.

*Step 1 (Schur).* By Lemma 17.11, the robust constraint holds if and only if for every $\Delta$ with $\|\Delta\|_2 \le 1$ and every $(s, v) \in \mathbb{R} \times \mathbb{R}^m$,

$$
ts^2 + 2s\,v^T(r + P\Delta x) + t\|v\|_2^2 \ge 0 .
$$

*Step 2 (worst $\Delta$).* For fixed $(s, v)$ only the term $2s\,v^TP\Delta x = 2\,(P^Tv)^T\Delta(sx)$ depends on $\Delta$. For vectors $p, q$, $\sup_{\|\Delta\|_2 \le 1}p^T\Delta q = \|p\|_2\|q\|_2$: the bound follows from $p^T\Delta q \le \|p\|_2\|\Delta q\|_2 \le \|p\|_2\|q\|_2$, and equality holds for $\Delta = pq^T/(\|p\|_2\|q\|_2)$, a matrix of operator norm 1. Applying this with $p = -P^Tv$, the condition for all $\Delta$ is equivalent to

$$
ts^2 + 2s\,v^Tr + t\|v\|_2^2 - 2\|P^Tv\|_2\,|s|\,\|x\|_2 \ge 0 \quad \text{for all } (s, v) .
$$

*Step 3 (lift the product of norms).* For any $w \in \mathbb{R}^n$ with $\|w\|_2 \le \|P^Tv\|_2$, Cauchy–Schwarz gives $2s\,w^Tx \ge -2|s|\,\|P^Tv\|_2\|x\|_2$, with equality for a suitable $w$ of length $\|P^Tv\|_2$. So the condition of Step 2 is equivalent to

$$
ts^2 + 2s\,v^Tr + t\|v\|_2^2 + 2s\,w^Tx \ge 0 \quad \text{whenever} \quad \|P^Tv\|_2^2 - \|w\|_2^2 \ge 0 .
$$

*Step 4 (S-lemma).* With $\xi = (s, v, w) \in \mathbb{R}^{1 + m + n}$, this says $\xi^T\mathcal{A}\xi \ge 0 \Rightarrow \xi^T\mathcal{B}\xi \ge 0$ for

$$
\mathcal{A} = \begin{bmatrix} 0 & 0 & 0\\ 0 & PP^T & 0\\ 0 & 0 & -I_n\end{bmatrix}, \qquad \mathcal{B} = \begin{bmatrix} t & r^T & x^T\\ r & tI_m & 0\\ x & 0 & 0\end{bmatrix} .
$$

Because $P \ne 0$ there is $v$ with $P^Tv \ne 0$, and $\bar\xi = (0, v, 0)$ has $\bar\xi^T\mathcal{A}\bar\xi > 0$. By Theorem 17.12 the implication holds if and only if $\mathcal{B} - \lambda\mathcal{A} \succeq 0$ for some $\lambda \ge 0$, and $\mathcal{B} - \lambda\mathcal{A} = M(x, t, \lambda)$. Finally, $M \succeq 0$ already forces $\lambda \ge 0$ (its lower-right block is $\lambda I_n$), so the sign condition can be dropped. ∎

The matrix $M$ is affine in $(x, t, \lambda)$ jointly, because $r = Ax + b$ is affine in $x$. So $M(x, t, \lambda) \succeq 0$ is a linear matrix inequality, and an SOCP with operator-norm uncertainty in its matrix is a *semidefinite program* with one extra scalar variable per robust constraint.

> **Worked example 17.8: the LMI certificate for $P = \rho I$**
>
> Take the data of Worked example 17.7, $r = (-1, 3)$ and $x = (1, 2)$, with $P = \rho I$ and $\rho = 0.1$. Suppose $\lambda > 0$ and $\alpha = t - \lambda\rho^2 > 0$. Then the lower-right block of $M$ is positive definite, and by the Schur complement lemma $M \succeq 0$ if and only if
>
> $t - \frac{\|r\|_2^2}{\alpha} - \frac{\|x\|_2^2}{\lambda} \ge 0$.
>
> Put $\beta = \lambda\rho^2$, so $\alpha + \beta = t$ and $\|x\|_2^2/\lambda = c^2/\beta$ with $c = \rho\|x\|_2$. By Cauchy–Schwarz, $(\|r\|_2 + c)^2 \le (\|r\|_2^2/\alpha + c^2/\beta)(\alpha + \beta)$, with equality when $\alpha$ and $\beta$ are proportional to $\|r\|_2$ and $c$. So the best choice of $\lambda$ turns the condition into $t \ge (\|r\|_2 + c)^2/t$, that is
>
> $t \ge \|r\|_2 + \rho\|x\|_2 = \sqrt{10} + 0.1\sqrt5 = 3.1623 + 0.2236 = 3.3859$.
>
> At $t = 3.3859$ the optimal multiplier gives $\alpha = \|r\|_2 = 3.1623$ and $\beta = c = 0.2236$, so $\lambda = \beta/\rho^2 = \|x\|_2/\rho = 22.3607$. Check: $3.3859 - 10/3.1623 - 5/22.3607 = 3.3859 - 3.1623 - 0.2236 = 0$; the LMI holds with its smallest eigenvalue equal to $0$.
>
> The direct calculation agrees. The worst perturbation is $\Delta^\star = r\,x^T/(\|r\|_2\|x\|_2)$, of operator norm 1, so that $\rho\Delta^\star x = \rho\|x\|_2\,r/\|r\|_2$ points along $r$ and lengthens it by exactly $\rho\|x\|_2$:
>
> $\rho\Delta^\star = \frac{0.1}{\sqrt{50}}\begin{bmatrix} -1 & -2\\ 3 & 6\end{bmatrix}, \qquad \|r + \rho\Delta^\star x\|_2 = \|r\|_2 + \rho\|x\|_2 = 3.3859$.

For $P = \rho I$ the general formula is therefore

$$
\sup_{\|\Delta\|_2 \le \rho}\|(A + \Delta)x + b\|_2 = \|Ax + b\|_2 + \rho\|x\|_2 ,
$$

which Exercise 10 proves directly with the triangle inequality. The S-lemma machinery is needed when $P$ is a general matrix, where no such closed form exists. Compare the three formulas of Worked example 17.7: entrywise bounds add $\delta\|x\|_1$ to *every* component, row bounds add $\rho\|x\|_2$ to every component, and the operator-norm bound adds $\rho\|x\|_2$ to the *norm* only once. For $m$ rows and comparable radii, when the residual is small the first two inflate the norm by about $\sqrt m$ times more (the added vector has $m$ equal components). Section 17.10 shows what this means for regression.
## 17.9 Robust semidefinite programs

### What the course provides

The notes reserve a section for robust semidefinite programs but leave it unwritten (it reads "TODO"). What the course does establish about robust SDPs is already in this chapter, and it is worth collecting:

- Robust LPs with LMI uncertainty are SDPs (Corollary 17.7): the uncertainty set is a spectrahedron, and its dual multiplier is a positive semidefinite matrix.
- Robust SOCPs with operator-norm uncertainty are SDPs (Theorem 17.13): one LMI in $(x, t, \lambda)$ replaces infinitely many SOC constraints.
- Robustness with box uncertainty can be intractable even for one convex quadratic constraint (Proposition 17.3).

The second item is the template for robust LMIs in general. *Beyond the course:* the same four steps (write the constraint as a quadratic form, take the worst $\Delta$, lift the product of norms, apply the S-lemma) prove the standard result on LMIs with norm-bounded uncertainty, which appears in the control literature (Boyd, El Ghaoui, Feron and Balakrishnan, *Linear Matrix Inequalities in System and Control Theory*, 1994) and in Ben-Tal, El Ghaoui and Nemirovski's book, which the notes cite.

### Norm-bounded uncertainty in a linear matrix inequality

Let $F(x)$ be a symmetric $N \times N$ matrix depending affinely on $x$, and let the uncertain LMI be

$$
F(x) + L\Delta R(x) + R(x)^T\Delta^TL^T \succeq 0 \quad \text{for all } \Delta \in \mathbb{R}^{p \times q},\ \|\Delta\|_2 \le 1 ,
$$

with a fixed matrix $L \in \mathbb{R}^{N \times p}$ and a matrix $R(x) \in \mathbb{R}^{q \times N}$ depending affinely on $x$. The perturbation enters through the symmetric "rank-structured" term $L\Delta R + (L\Delta R)^T$, which keeps the matrix symmetric.

> **Theorem 17.14 (robust LMI with norm-bounded uncertainty; beyond the course)**
>
> If $L \ne 0$, the uncertain LMI holds at $x$ if and only if there is a scalar $\lambda$ with
>
> $\begin{bmatrix} F(x) - \lambda LL^T & R(x)^T\\ R(x) & \lambda I_q\end{bmatrix} \succeq 0$.

**Proof.** Fix $x$ and drop it from the notation. The uncertain LMI says $v^TFv + 2\,(L^Tv)^T\Delta(Rv) \ge 0$ for every $v \in \mathbb{R}^N$ and every $\|\Delta\|_2 \le 1$. As in Step 2 of Theorem 17.13, the worst $\Delta$ gives $\inf_\Delta 2(L^Tv)^T\Delta(Rv) = -2\|L^Tv\|_2\|Rv\|_2$. As in Step 3, $-2\|L^Tv\|_2\|Rv\|_2 = \min\{2w^TRv : \|w\|_2 \le \|L^Tv\|_2\}$. So the condition is

$$
v^TFv + 2w^TRv \ge 0 \quad \text{whenever} \quad \|L^Tv\|_2^2 - \|w\|_2^2 \ge 0 ,
$$

a statement $\xi^T\mathcal{A}\xi \ge 0 \Rightarrow \xi^T\mathcal{B}\xi \ge 0$ about $\xi = (v, w)$ with $\mathcal{A} = \begin{bmatrix} LL^T & 0\\ 0 & -I_q\end{bmatrix}$ and $\mathcal{B} = \begin{bmatrix} F & R^T\\ R & 0\end{bmatrix}$. Since $L \ne 0$, some $v$ has $L^Tv \ne 0$, and $(v, 0)$ is a strictly feasible point. By the S-lemma the condition is equivalent to $\mathcal{B} - \lambda\mathcal{A} \succeq 0$ for some $\lambda \ge 0$, which is the displayed matrix inequality; its lower-right block forces $\lambda \ge 0$. ∎

Theorem 17.13 is the special case $F = \begin{bmatrix} t & r^T\\ r & tI_m\end{bmatrix}$, $L = \begin{bmatrix} 0\\ P\end{bmatrix}$ and $R = \begin{bmatrix} x & 0\end{bmatrix}$: then $L\Delta R + (L\Delta R)^T = \begin{bmatrix} 0 & (P\Delta x)^T\\ P\Delta x & 0\end{bmatrix}$, exactly the perturbation of the Schur complement matrix of Lemma 17.11, and the matrix of Theorem 17.14 becomes $M(x, t, \lambda)$.

> **Worked example 17.9: a robust LMI you can check by hand**
>
> Let $F = \begin{bmatrix} 2 & 0\\ 0 & 1\end{bmatrix}$, $L = \begin{bmatrix}\rho\\ 0\end{bmatrix}$ and $R = \begin{bmatrix} 0 & 1\end{bmatrix}$, with a scalar $\Delta$, $|\Delta| \le 1$. Then $L\Delta R = \begin{bmatrix} 0 & \rho\Delta\\ 0 & 0\end{bmatrix}$ and the uncertain matrix is
>
> $\begin{bmatrix} 2 & \rho\Delta\\ \rho\Delta & 1\end{bmatrix}$.
>
> *Direct check:* it is positive semidefinite for all $|\Delta| \le 1$ exactly when its determinant $2 - \rho^2\Delta^2 \ge 0$ for all such $\Delta$, that is, when $\rho \le \sqrt2 = 1.4142$.
>
> *Theorem 17.14:* we need $\lambda$ with
>
> $\begin{bmatrix} 2 - \lambda\rho^2 & 0 & 0\\ 0 & 1 & 1\\ 0 & 1 & \lambda\end{bmatrix} \succeq 0$.
>
> This block-diagonal matrix is positive semidefinite exactly when $2 - \lambda\rho^2 \ge 0$ and the $2 \times 2$ block has $\lambda \ge 1$ (its determinant is $\lambda - 1$). Such a $\lambda$ exists if and only if $\rho^2 \le 2/\lambda$ for some $\lambda \ge 1$, that is, $\rho^2 \le 2$. For $\rho = 1.2$, $\lambda = 1$ works and the smallest eigenvalue of the big matrix is $\min\{2 - 1.44,\ 0\} = 0$; for $\rho = 1.5$ every $\lambda \ge 1$ gives $2 - 2.25\lambda < 0$. Both methods give the threshold $\sqrt2$.

### What breaks

Theorem 17.14 is exact for a *single* full block $\Delta$ with a spectral-norm bound, because only one quadratic constraint $\|w\|_2 \le \|L^Tv\|_2$ enters the S-lemma. *Beyond the course:* when the uncertainty has several independent blocks $\Delta_1, \ldots, \Delta_K$, each with its own bound, the same argument produces $K$ quadratic constraints. Using one multiplier $\lambda_k$ per block (the "S-procedure") still yields an LMI, and every $x$ it accepts is robustly feasible, but it can reject robustly feasible points, because the S-lemma has no exact counterpart for several constraints. In the extreme case of interval uncertainty on scalars, $F(x) + \sum_k u_kF_k(x) \succeq 0$ for all $|u_k| \le 1$ (the "matrix cube"), deciding robust feasibility is NP-hard, in line with Proposition 17.3; Ben-Tal and Nemirovski showed that a natural LMI approximation is tight up to a factor depending only on the ranks of the $F_k$ (at most $\pi/2$ for rank-2 terms). The pattern for constraints that are *quadratic* in the data (SOC and LMI constraints under matrix uncertainty) is therefore: exact and tractable when the inner worst case involves a single quadratic constraint, as in the S-lemma, and only an approximation when the uncertainty is a product of several blocks. (For constraints affine in the data, Sections 17.4 to 17.6, even products of many intervals are exact.)

## 17.10 Robust regression

### The problem

The notes close their treatment of robust cone programs with least-squares regression. We wish to solve

$$
\text{minimize } \|Ax - b\|_2 ,
$$

with $A \in \mathbb{R}^{m \times n}$ ($m$ observations, $n$ features). But the matrix we observe has been corrupted by a random matrix $\Delta$ with independent $N(0, \sigma^2)$ entries; the notes take $\sigma = 1$, and we keep $\sigma$ to separate the size of the noise from its shape. The robust least-squares problem is

$$
\text{minimize } \sup_{\Delta \in \mathcal{U}}\|(A + \Delta)x - b\|_2 ,
$$

and its answer depends on the set $\mathcal{U}$. The notes compare three sets, each calibrated so that $\Delta \notin \mathcal{U}$ has probability at most $\eta$ (the notes write $\delta$ for this probability; we use $\eta$ because $\delta$ was a radius earlier).

### Calibrating the sets with probability

The notes quote the following Gaussian tail bounds from Vershynin's survey of random matrices, Section 3.1, noting that they are sharp as $t$ grows.

> **Theorem 17.15 (Gaussian tail bounds; cited, not proved)**
>
> Let $G \in \mathbb{R}^{m \times n}$ have independent $N(0, 1)$ entries and rows $G_i^T$. For every $t \ge 0$: $\operatorname{Prob}(|G_{ij}| \ge t) \le 2e^{-t^2/2}$ for each fixed $(i, j)$; $\operatorname{Prob}(\|G_i\|_2 \ge \sqrt n + t) \le e^{-t^2/2}$ for each fixed $i$; and $\operatorname{Prob}(\|G\|_2 \ge \sqrt m + \sqrt n + t) \le e^{-t^2/2}$ for the operator norm.

The first and second statements concern one entry and one row. To control all $mn$ entries or all $m$ rows at once we use the **union bound** $\operatorname{Prob}(\bigcup_k E_k) \le \sum_k\operatorname{Prob}(E_k)$. For entries, $\operatorname{Prob}(\max_{ij}|G_{ij}| \ge t) \le 2mn\,e^{-t^2/2}$, which equals $\eta$ when $t^2 = 2\log(2mn/\eta)$. For rows, $m\,e^{-t^2/2} = \eta$ when $t^2 = 2\log(m/\eta)$. The operator norm needs no union bound. Scaling by $\sigma$ gives three sets, each containing $\Delta$ with probability at least $1 - \eta$:

$$
\begin{aligned}
\mathcal{U}_\infty &= \{\Delta : \max_{ij}|\Delta_{ij}| \le \rho_\infty\}, & \rho_\infty &= \sigma\sqrt{2\log(2mn/\eta)},\\
\mathcal{U}_2 &= \{\Delta : \|\Delta_i\|_2 \le \rho_2 \text{ for all } i\}, & \rho_2 &= \sigma\big(\sqrt n + \sqrt{2\log(m/\eta)}\big),\\
\mathcal{U}_{\rm op} &= \{\Delta : \|\Delta\|_2 \le \rho_{\rm op}\}, & \rho_{\rm op} &= \sigma\big(\sqrt n + \sqrt m + \sqrt{2\log(1/\eta)}\big).
\end{aligned}
$$

### Three robust problems

Sections 17.7 and 17.8 give the worst cases in closed form (replace $b$ by $-b$). Writing $r = Ax - b$:

$$
\begin{aligned}
\sup_{\mathcal{U}_\infty}\|(A + \Delta)x - b\|_2 &= \big\|\,|r| + \rho_\infty\|x\|_1\mathbf{1}\,\big\|_2,\\
\sup_{\mathcal{U}_2}\|(A + \Delta)x - b\|_2 &= \big\|\,|r| + \rho_2\|x\|_2\mathbf{1}\,\big\|_2,\\
\sup_{\mathcal{U}_{\rm op}}\|(A + \Delta)x - b\|_2 &= \|r\|_2 + \rho_{\rm op}\|x\|_2 ,
\end{aligned}
$$

where $|r|$ is the vector of absolute values and $\mathbf{1}$ the all-ones vector. All three are convex in $x$ and SOCP-representable. The third is a regularized least-squares problem: the robust problem penalizes the *size* of $x$, because a large coefficient vector amplifies errors in the data. Exercise 11 shows that its solution is a ridge regression $x = (A^TA + \mu I)^{-1}A^Tb$ with the data-dependent parameter $\mu = \rho_{\rm op}\|r\|_2/\|x\|_2$ (*beyond the notes*: this observation is due to El Ghaoui and Lebret, 1997).

### Which set is too conservative?

How much do the three sets overstate the actual effect of the noise? For fixed $x$, each component $\Delta_i^Tx$ of $\Delta x$ is $N(0, \sigma^2\|x\|_2^2)$, and the components are independent, so

$$
\mathbf{E}\|\Delta x\|_2^2 = m\sigma^2\|x\|_2^2 .
$$

The typical size of the perturbation is $\sigma\sqrt m\,\|x\|_2$. Compare it with what each robust objective adds when the nominal residual is zero:

- Operator norm: $\rho_{\rm op}\|x\|_2$, which is $(\sqrt m + \sqrt n + \sqrt{2\log(1/\eta)})/\sqrt m$ times the typical size, close to $1 + \sqrt{n/m}$ when $m$ is large.
- Rows: $\|\rho_2\|x\|_2\mathbf{1}\|_2 = \sqrt m\,\rho_2\|x\|_2$, which is $\sqrt n + \sqrt{2\log(m/\eta)}$ times the typical size.
- Entries: $\sqrt m\,\rho_\infty\|x\|_1$, which is $\sqrt{2\log(2mn/\eta)}\cdot\|x\|_1/\|x\|_2$ times the typical size, between $\sqrt{2\log(2mn/\eta)}$ (sparse $x$) and $\sqrt n$ times that (evenly spread $x$).

The row and entry sets are calibrated so that *every* row (or entry) is simultaneously within its bound. But the random rows are never all aligned against $x$ at once; their errors partly cancel in $\|\Delta x\|_2$. The operator-norm bound accounts for this cancellation, the others do not. The figure plots the three inflation factors.

<!-- visual:f17-4 -->

The horizontal axis is the failure probability $\eta$ on a logarithmic scale from $10^{-10}$ to $10^{-1}$, for $m = 30$ and $n = 5$. The operator-norm curve stays between 1.80 and 2.65: protection against one-in-ten-billion events costs less than a factor 3. The row curve runs from 5.61 to 9.51, and the entrywise band from 4.00 (sparse $x$) up to 16.95 (spread $x$). The logarithms make all curves grow slowly as $\eta \to 0$, but the row and entry curves start from a much higher base.

> **Worked example 17.10: a regression study**
>
> Take $m = 30$, $n = 5$, a matrix $A$ with independent standard Gaussian entries, $b = A\mathbf{1} + 0.5\,\varepsilon$ with standard Gaussian noise $\varepsilon$, and data uncertainty $\sigma = 0.1$ (the random instance is generated with seed 17 in the chapter's verification script). The least-squares solution $x^{\rm ls}$ has residual $\|Ax^{\rm ls} - b\|_2 = 2.555$ and $\|x^{\rm ls}\|_2 = 2.358$.
>
> For $\eta = 10^{-2}$ the radii are $\rho_\infty = 0.1\sqrt{2\log(30000)} = 0.454$, $\rho_2 = 0.1(\sqrt5 + \sqrt{2\log 3000}) = 0.624$ and $\rho_{\rm op} = 0.1(\sqrt5 + \sqrt{30} + \sqrt{2\log 100}) = 1.075$.
>
> We solve the three robust problems and evaluate each solution in two ways: its residual on the nominal data, and its root-mean-square residual under random corruption, $\sqrt{\mathbf{E}\|(A + \Delta)x - b\|_2^2} = \sqrt{\|r\|_2^2 + m\sigma^2\|x\|_2^2}$ (the cross term has mean zero).
>
> | $\eta$ | solution | nominal residual | RMS residual | $\lVert x\rVert_2$ |
> |---|---|---|---|---|
> | – | least squares | 2.555 | 2.862 | 2.358 |
> | $10^{-1}$ | $\mathcal{U}_\infty$ | 8.565 | 8.573 | 0.669 |
> | $10^{-1}$ | $\mathcal{U}_2$ | 3.751 | 3.870 | 1.741 |
> | $10^{-1}$ | $\mathcal{U}_{\rm op}$ | 2.622 | 2.891 | 2.222 |
> | $10^{-2}$ | $\mathcal{U}_\infty$ | 9.074 | 9.079 | 0.552 |
> | $10^{-2}$ | $\mathcal{U}_2$ | 3.882 | 3.992 | 1.700 |
> | $10^{-2}$ | $\mathcal{U}_{\rm op}$ | 2.635 | 2.900 | 2.210 |
> | $10^{-6}$ | $\mathcal{U}_\infty$ | 10.369 | 10.371 | 0.343 |
> | $10^{-6}$ | $\mathcal{U}_2$ | 6.295 | 6.323 | 1.082 |
> | $10^{-6}$ | $\mathcal{U}_{\rm op}$ | 2.674 | 2.928 | 2.177 |
>
> The entrywise and row-wise sets shrink $x$ so hard that the fit is ruined: the residuals are 1.5 to 4 times the least-squares residual. The operator-norm solution loses less than 5% on the nominal data even at $\eta = 10^{-6}$. For comparison, the ridge regression with $\mu = m\sigma^2 = 0.3$, which minimizes the RMS residual exactly (Exercise 11(c)), achieves 2.858.

These findings match the notes' experiment (their Figures 3 and 4): the sets built from entry and row bounds are "far too conservative", and while their solutions vary little under random perturbations, "their solutions have very low quality". Choosing the uncertainty set is as important as solving the robust problem.

## 17.11 Two applications from the exercises: geometric programs and facility location

### Robust geometric programs

The EE364b exercise set on optimization with uncertain data begins with a robust geometric program (Exercise 12.1). Recall the vocabulary (Boyd and Vandenberghe, Section 4.5, supplementary). For $x \in \mathbb{R}^n$ with positive entries and $\alpha \in \mathbb{R}^n$, the **monomial** $x^\alpha = \prod_j x_j^{\alpha_j}$ is positive. A **posynomial** is a sum of monomials with positive coefficients, $\sum_k c_kx^{\alpha_k}$ with $c_k > 0$. A **geometric program** (GP) minimizes a posynomial subject to posynomial constraints $\le 1$. In the variables $y = \log x$, a posynomial becomes a sum of exponentials of affine functions, whose logarithm is convex, so GPs are convex problems in disguise.

The exercise considers

$$
\text{minimize } \sum_{i=1}^k a_ix^{\alpha_i} \quad \text{subject to } \sum_{j=1}^k B_{ij}x^{\beta_{ij}} \le 1,\ \ i = 1, \ldots, m,
$$

with $a \in \mathbb{R}^k_+$ and $B \in \mathbb{R}^{m \times k}_+$, and asks for robustness against coefficient perturbations $a + \Delta$ with $\|\Delta\|_p \le \delta$ and $B_i + e$ with $\|e\|_p \le \epsilon$ for each row $i$.

> **Proposition 17.16 (robust GP; adapted from EE364b Exercise 12.1)**
>
> Let $q$ be the dual exponent, $1/p + 1/q = 1$, and write $\phi(x) = (x^{\alpha_1}, \ldots, x^{\alpha_k})$ and $\psi_i(x) = (x^{\beta_{i1}}, \ldots, x^{\beta_{ik}})$. The robust problem is
>
> $\text{minimize } a^T\phi(x) + \delta\|\phi(x)\|_q \quad \text{subject to } B_i^T\psi_i(x) + \epsilon\|\psi_i(x)\|_q \le 1$.
>
> For $1 < p \le \infty$ (so $1 \le q < \infty$) it is equivalent to the geometric program in the variables $(x, s, s_1, \ldots, s_m)$:
>
> minimize $\sum_i a_ix^{\alpha_i} + \delta s$ subject to $\sum_i x^{q\alpha_i}s^{-q} \le 1$ and, for $i = 1, \ldots, m$, $\sum_j B_{ij}x^{\beta_{ij}} + \epsilon s_i \le 1$ and $\sum_j x^{q\beta_{ij}}s_i^{-q} \le 1$.
>
> For $p = 1$ ($q = \infty$) replace each norm constraint by the monomial constraints $x^{\alpha_i}/s \le 1$ (and $x^{\beta_{ij}}/s_i \le 1$).

**Proof.** The worst case of a linear function of the coefficients over a $p$-norm ball is given by the dual norm (Proposition 17.4): $\sup_{\|\Delta\|_p \le \delta}(a + \Delta)^T\phi(x) = a^T\phi(x) + \delta\|\phi(x)\|_q$, and the same for each constraint. Hölder's inequality is what makes the $q$-norm the dual of the $p$-norm.

The robust objective is not a posynomial (a $q$-norm of monomials is a posynomial raised to the power $1/q$), so we introduce $s$ with $\|\phi(x)\|_q \le s$. Raising both sides to the power $q$ and dividing by $s^q$, this is $\sum_ix^{q\alpha_i}s^{-q} \le 1$: a posynomial in $(x, s)$, since $x^{q\alpha_i}s^{-q}$ is a monomial with exponent vector $(q\alpha_i, -q)$. The objective $a^T\phi(x) + \delta s$ is a posynomial in $(x, s)$ when $\delta > 0$ (if $\delta = 0$ drop the term). Because the objective increases with $s$, at an optimum $s = \|\phi(x)\|_q$ and the two problems have the same value. The constraints are handled identically: $B_i^T\psi_i(x) + \epsilon s_i \le 1$ is a posynomial inequality, and since its left side increases with $s_i$, the existence of $s_i \ge \|\psi_i(x)\|_q$ satisfying it is equivalent to the robust constraint. For $q = \infty$, $\|\phi(x)\|_\infty \le s$ is the same as $x^{\alpha_i} \le s$ for each $i$. ∎

Exercise 15 solves a one-variable instance.

### Robust facility location

Exercise 12.2 of the course places $n$ facilities $x_1, \ldots, x_n \in \mathbb{R}^2$ given fixed resource sources $y_1, \ldots, y_m \in \mathbb{R}^2$. The cost per unit distance between source $i$ and facility $j$ is $A_{ij} \ge 0$, and between facilities $i$ and $j$ it is $B_{ij} \ge 0$. The nominal problem is the SOCP

$$
\text{minimize } \sum_{i=1}^m\sum_{j=1}^n A_{ij}\|y_i - x_j\|_2 + \sum_{i=1}^n\sum_{j=1}^n B_{ij}\|x_i - x_j\|_2 .
$$

Now suppose the transport prices on the pairs with $A_{ij} > 0$ (call this set of pairs $S$) can increase: the realized price is $A_{ij} + \Delta_{ij}$ with $0 \le \Delta_{ij} \le \delta$ and a total budget $\sum_{(i,j) \in S}\Delta_{ij} \le k\delta$, for an integer $k \le |S|$. In words: at most "$k$ pairs' worth" of maximal increases can happen. Write $d_{ij} = \|y_i - x_j\|_2$.

> **Proposition 17.17 (worst-case price increase; adapted from EE364b Exercise 12.2)**
>
> For fixed distances $d_{ij} \ge 0$,
>
> $\max\Big\{\sum_{(i,j) \in S}\Delta_{ij}d_{ij} : 0 \le \Delta_{ij} \le \delta,\ \sum\Delta_{ij} \le k\delta\Big\} = \delta\cdot\big(\text{sum of the } k \text{ largest } d_{ij},\ (i,j) \in S\big) = \delta\min_{s \ge 0}\Big(ks + \sum_{(i,j) \in S}(d_{ij} - s)_+\Big)$.

**Proof.** Substitute $\Delta_{ij} = \delta\theta_{ij}$ with $\theta_{ij} \in [0, 1]$ and $\sum\theta_{ij} \le k$. For any $s \ge 0$,

$$
\sum\theta_{ij}d_{ij} = \sum\theta_{ij}(d_{ij} - s) + s\sum\theta_{ij} \le \sum(d_{ij} - s)_+ + ks ,
$$

because $\theta_{ij}(d_{ij} - s) \le (d_{ij} - s)_+$ for $\theta_{ij} \in [0, 1]$ and $s\sum\theta_{ij} \le sk$. Now let $s$ be the $k$th largest of the $d_{ij}$ and put $\theta_{ij} = 1$ on $k$ pairs with the largest distances (ties broken arbitrarily) and $0$ elsewhere. Then both inequalities are equalities, and both sides equal the sum of the $k$ largest distances. ∎

The sum of the $k$ largest of several convex functions of $x$ is convex, so the robust problem, minimizing nominal cost plus $\delta$ times the sum of the $k$ largest source distances, is convex. The minimization formula turns it into an SOCP. With epigraph variables $d_{ij}$ and $e_{ij}$ for the distances, a scalar $s$ and slack variables $w_{ij}$:

$$
\begin{aligned}
\text{minimize}\quad & \sum_{ij}A_{ij}d_{ij} + \sum_{ij}B_{ij}e_{ij} + \delta\Big(ks + \sum_{(i,j) \in S}w_{ij}\Big)\\
\text{subject to}\quad & \|y_i - x_j\|_2 \le d_{ij},\quad \|x_i - x_j\|_2 \le e_{ij},\quad w_{ij} \ge d_{ij} - s,\quad w_{ij} \ge 0,\quad s \ge 0 .
\end{aligned}
$$

At an optimum each $d_{ij}$ with $(i, j) \in S$ equals the distance, because the objective is nondecreasing in $d_{ij}$; so this SOCP solves the robust problem. The course exercise asks for intuition about how the robust locations differ from the nominal ones. The answer, which Exercise 16 makes quantitative, is that the robust objective punishes the *longest* links, so robust facilities move away from heavily weighted sources toward positions that keep the worst distances short: a hedge, just like the robust plans of Section 17.1.
## 17.12 Exercises

1. **(Concept)** Let $\delta > 0$. Show that if $(a + u)^Tx = b$ holds for every $u$ with $\|u\|_\infty \le \delta$, then $x = 0$ and $b = 0$. Explain why the same conclusion holds for any uncertainty set that contains a ball around some point, and why this justifies excluding robust equality constraints.
2. **(Computation)** Let $a = (2, -1, 3)$, $b = 10$, $x = (1, -2, 2)$ and $\delta = 0.2$. (a) Compute the worst-case value of $(a + u)^Tx$ when $u$ ranges over the box $\|u\|_\infty \le \delta$, the ball $\|u\|_2 \le \delta$ and the diamond $\|u\|_1 \le \delta$, and give a worst-case $u$ in each case. (b) Which of the three robust constraints does $x$ satisfy? (c) Find the largest $\tau$ such that $\tau x$ satisfies the box-robust constraint.
3. **(Computation)** Let $\mathcal{U} = \{u \in \mathbb{R}^n : u \succeq 0,\ \mathbf{1}^Tu \le \rho\}$, a scaled simplex. (a) Write $\mathcal U$ as $\{u : Fu + g \succeq 0\}$. (b) Use Theorem 17.5 to show $S_{\mathcal U}(x) = \rho\max\{0, x_1, \ldots, x_n\}$. (c) For $x = (1, -3, 2)$ and $\rho = 0.5$, give the optimal dual multiplier and check the value against the vertices of $\mathcal U$.
4. **(Proof)** Let $f(x, \cdot)$ be convex and continuous in $u$ for each $x$. Prove that $f(x, u) \le 0$ for all $u \in \mathcal{U}$ implies $f(x, u) \le 0$ for all $u$ in the closure of $\operatorname{conv}\mathcal U$. Give an example showing that without convexity in $u$ the conclusion can fail.
5. **(Computation)** Take the portfolio model of Section 17.4 with $n = 4$: $\mu_i = 1.05 + 0.3(4 - i)/4$ and $u_i = 0.05 + 0.5(4 - i)/4$ for $i < 4$, $u_4 = 0$. (a) List $\mu$, $u$ and the worst-case returns $\mu - u$. (b) Solve the nominal and the maximally robust problems. (c) If each $R_i$ equals $\mu_i + u_i$ or $\mu_i - u_i$ with probability $\tfrac12$, describe the distribution of the nominal portfolio's return.
6. **(Computation)** Three assets: two risky assets with $\mu_1 = \mu_2 = 1.10$ and $u_1 = u_2 = 0.02$, and a bank with $\mu_3 = 1.02$, $u_3 = 0$; returns independent. (a) For $\epsilon = 0.01$, use Proposition 17.9 to find the robust SOCP portfolio and its guaranteed return. (b) Compare with putting everything into one risky asset. (c) For which $\epsilon$ does the robust portfolio become the bank?
7. **(Computation)** Let $A = \begin{bmatrix} 1 & 0\\ 1 & -1\\ 0 & 2\end{bmatrix}$, $b = (0, 1, -1)$ and $x = (2, 1)$. (a) Does $x$ satisfy $\|Ax + b\|_2 \le 3.5$? (b) Does it satisfy $\|(A + \Delta)x + b\|_2 \le 3.5$ for all $|\Delta_{ij}| \le 0.1$? Give the worst-case $\Delta$. (c) Find the largest entrywise bound $\delta$ for which $x$ is robustly feasible.
8. **(Concept)** (a) Show that if the rows of $A$ are $a_i + P_iu$ with one shared $u$, $\|u\|_2 \le 1$, then any $x$ satisfying $\|z\|_2 \le t$, $z_i \ge |a_i^Tx + b_i| + \|P_i^Tx\|_2$ for some $z$ also satisfies the robust constraint. (b) For $n = 1$, $x = 1$, $a_i = 0$, $b = 0$, $P_1^T = (1, 0)$, $P_2^T = (0, 1)$, compute the true worst case under the shared model and the value given by the row-wise formula.
9. **(Computation)** Let $B = \begin{bmatrix} 2 & -1 & 1\\ 0 & 1 & 1\end{bmatrix}$. Compute $\max_{\|u\|_\infty \le 1}\|Bu\|_2$ by enumerating vertices, compare it with the bound $\sqrt3\,\|B\|_2$, and decide whether $\|Bu\|_2 \le 4.1$ holds robustly.
10. **(Proof)** Prove that $\sup_{\|\Delta\|_2 \le \rho}\|(A + \Delta)x - b\|_2 = \|Ax - b\|_2 + \rho\|x\|_2$, including the cases $Ax = b$ and $x = 0$.
11. **(Proof and computation)** (a) Let $x^\star$ minimize $f(x) = \|Ax - b\|_2 + \rho\|x\|_2$, and suppose $r^\star = Ax^\star - b \ne 0$ and $x^\star \ne 0$. Show that $x^\star = (A^TA + \mu I)^{-1}A^Tb$ with $\mu = \rho\|r^\star\|_2/\|x^\star\|_2$. (b) For Worked example 17.10 at $\eta = 10^{-2}$, check that $\mu = \rho_{\rm op}\|r^\star\|_2/\|x^\star\|_2 \approx 1.282$. (c) Show that if $\Delta$ has independent $N(0, \sigma^2)$ entries, then $\mathbf{E}\|(A + \Delta)x - b\|_2^2 = \|Ax - b\|_2^2 + m\sigma^2\|x\|_2^2$, and that its minimizer is ridge regression with $\mu = m\sigma^2$.
12. **(Computation)** Let $A_0 = I$, $A_1 = \operatorname{diag}(\tfrac12, -\tfrac12)$ and $A_2 = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$. (a) Show that $\mathcal{U} = \{u : A_0 + u_1A_1 + u_2A_2 \succeq 0\}$ is the ellipse $u_1^2/4 + u_2^2 \le 1$. (b) For $w = (1, 1)$, compute $\sup_{\mathcal U}u^Tw$ directly and through Corollary 17.7, giving the optimal $\Lambda$.
13. **(Concept)** Let $\mathcal{A} = \begin{bmatrix} 0 & 0\\ 0 & -1\end{bmatrix}$ and $\mathcal{B} = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$. Show that $\xi^T\mathcal{A}\xi \ge 0 \Rightarrow \xi^T\mathcal{B}\xi \ge 0$ holds, but no $\lambda \ge 0$ has $\mathcal{B} \succeq \lambda\mathcal{A}$. Which hypothesis of Theorem 17.12 fails?
14. **(Proof)** Find all eigenvalues of $M = \begin{bmatrix} t & y^T\\ y & tI_m\end{bmatrix}$ for $y \in \mathbb{R}^m$, and deduce Lemma 17.11 again. Check your answer for $y = (3, 4)$, $t = 5$.
15. **(Computation)** (Adapted from EE364b Exercise 12.1.) Minimize the worst case of $(1 + \Delta_1)x + (4 + \Delta_2)x^{-1}$ over $\|\Delta\|_2 \le 1$, for $x > 0$. (a) Write the robust problem and its GP form. (b) Find the robust minimizer numerically and compare it with the nominal minimizer, both in nominal cost and in worst-case cost.
16. **(Application)** (Adapted from EE364b Exercise 12.2.) One facility $x \in \mathbb{R}^2$ serves four sources $y_1 = (0, 0)$, $y_2 = (6, 0)$, $y_3 = (0, 4)$, $y_4 = (6, 4)$ with unit prices $A = (4, 1, 1, 1)$. Prices may rise by $0 \le \Delta_j \le \delta$ with $\sum_j\Delta_j \le \delta$ (so $k = 1$). (a) Write the robust problem and its SOCP form. (b) Show that the nominal optimum is $y_1$. (c) Find the largest $\delta$ for which $y_1$ remains robustly optimal. (d) Show that for $\delta = 3$ the robust optimum is the centre $(3, 2)$, and report the robust location for $\delta = 2$.
17. **(Application)** For the drug-production LP of Section 17.1: (a) explain why, for $x \succeq 0$, the robust agent constraint is the row $-0.00995x_1 - 0.0196x_2 + 0.5x_3 + 0.6x_4 \le 0$; (b) show that $x^{\rm rob} = (877.732, 0, 17.467, 0)$ satisfies all robust constraints with the agent and budget constraints tight, and compute its profit; (c) prove that it is optimal by exhibiting dual multipliers; (d) compute the price of robustness.

### Solutions

> **Solution 17.1**
>
> Taking $u = 0$ gives $a^Tx = b$. Taking $u = \delta e_j$ gives $a^Tx + \delta x_j = b$. Subtracting, $\delta x_j = 0$, so $x_j = 0$ for every $j$. Then $b = a^T0 = 0$.
>
> If $\mathcal{U}$ contains a ball $\{\bar u + v : \|v\|_2 \le r\}$ with $r > 0$, the same subtraction with $u = \bar u$ and $u = \bar u + re_j$ gives $rx_j = 0$. So a robust equality forces $x = 0$: no useful decision satisfies it. That is why robust models keep only inequalities, and treat equalities as certain (or eliminate them by substitution before robustifying).

> **Solution 17.2**
>
> (a) First $a^Tx = 2 + 2 + 6 = 10$, $\|x\|_1 = 5$, $\|x\|_2 = 3$ and $\|x\|_\infty = 2$. By Proposition 17.4 the worst cases are: box $10 + 0.2\cdot 5 = 11$, at $u = 0.2\operatorname{sign}(x) = (0.2, -0.2, 0.2)$; ball $10 + 0.2\cdot 3 = 10.6$, at $u = 0.2x/3 = (0.0667, -0.1333, 0.1333)$; diamond $10 + 0.2\cdot 2 = 10.4$, at $u = (0, -0.2, 0)$ or $u = (0, 0, 0.2)$ (two coordinates tie for the largest $|x_j|$, and any convex combination of these two vectors is also a maximizer).
>
> (b) None: the nominal constraint is already tight, $a^Tx = 10 = b$, and every robust version adds a positive amount.
>
> (c) Both terms scale with $\tau \ge 0$: $\tau(a^Tx + 0.2\|x\|_1) = 11\tau \le 10$, so $\tau = 10/11 = 0.9091$.

> **Solution 17.3**
>
> (a) The rows $u_j \ge 0$ give $F$-rows $e_j^T$ with $g_j = 0$, and the row $\rho - \mathbf{1}^Tu \ge 0$ gives the $F$-row $-\mathbf{1}^T$ with $g_0 = \rho$. So $F = \begin{bmatrix} I\\ -\mathbf{1}^T\end{bmatrix}$ and $g = (0, \ldots, 0, \rho)$.
>
> (b) Write the multiplier as $(\lambda_1, \ldots, \lambda_n, \lambda_0) \succeq 0$. The condition $F^T\lambda + x = 0$ reads $\lambda_j - \lambda_0 + x_j = 0$, that is $\lambda_j = \lambda_0 - x_j$. Nonnegativity requires $\lambda_0 \ge x_j$ for all $j$ and $\lambda_0 \ge 0$. The dual objective is $\lambda^Tg = \rho\lambda_0$, minimized at $\lambda_0 = \max\{0, x_1, \ldots, x_n\}$. The set is nonempty ($u = 0$), so Theorem 17.5 gives $S_{\mathcal U}(x) = \rho\max\{0, x_1, \ldots, x_n\}$.
>
> (c) $\max\{0, 1, -3, 2\} = 2$, so $\lambda_0 = 2$ and $(\lambda_1, \lambda_2, \lambda_3) = (2 - 1, 2 + 3, 2 - 2) = (1, 5, 0)$, value $0.5\cdot 2 = 1$. The vertices of $\mathcal U$ are $0$ and $0.5e_j$, with values $0$, $0.5$, $-1.5$, $1$; the maximum is $1$, at $0.5e_3$. Complementary slackness: at $u = 0.5e_3$ the constraints $u_1 \ge 0$, $u_2 \ge 0$ and $\mathbf{1}^Tu \le 0.5$ are tight and $u_3 \ge 0$ is slack, matching $\lambda_3 = 0$.

> **Solution 17.4**
>
> Lemma 17.2 gives $f(x, u) \le 0$ on $\operatorname{conv}\mathcal U$. Let $u$ be in the closure, so $u = \lim_k u_k$ with $u_k \in \operatorname{conv}\mathcal U$. By continuity, $f(x, u) = \lim_k f(x, u_k) \le 0$.
>
> Without convexity in $u$ the conclusion fails. Take $n = 1$, $f(x, u) = x - u^2$ and $\mathcal{U} = \{-1, 1\}$. Then $x = 1$ satisfies $f(1, \pm 1) = 0 \le 0$, but $u = 0 \in \operatorname{conv}\mathcal U$ gives $f(1, 0) = 1 > 0$.

> **Solution 17.5**
>
> (a) $\mu = (1.275, 1.2, 1.125, 1.05)$, $u = (0.425, 0.3, 0.175, 0)$, and $\mu - u = (0.85, 0.9, 0.95, 1.05)$.
>
> (b) Both problems maximize a linear function over the simplex, so the optimum is at the vertex with the largest coefficient. Nominal: $\max_i\mu_i = 1.275$, so $x^{\rm nom} = e_1$ with expected return 1.275. Robust: $\max_i(\mu_i - u_i) = 1.05$, so $x^{\rm con} = e_4$ (the bank) with guaranteed return 1.05.
>
> (c) The nominal portfolio returns $1.275 + 0.425 = 1.7$ or $1.275 - 0.425 = 0.85$, each with probability $\tfrac12$: half the time it gains 70%, half the time it loses 15% of the wealth. The bank gains 5% for sure.

> **Solution 17.6**
>
> (a) Here $g_1 = g_2 = 0.08$, $d_1 = d_2 = 0.02$, and $\kappa = \sqrt{2\log 100} = 3.0349$, $\kappa^2 = 9.2103$. Since $\varphi(0) = 2(0.08/0.02)^2 = 32 > 9.2103$, the bank is not optimal. Solve $\varphi(\nu) = 2(0.08 - \nu)^2/0.0004 = 9.2103$: $(0.08 - \nu)^2 = 0.0018421$, so $0.08 - \nu = 0.042919$ and $\nu^\star = 0.037081$. By symmetry the weights are equal, $x^\star = (0.5, 0.5, 0)$, and the guaranteed return is $1.02 + 0.037081 = 1.05708$.
>
> Direct check: $\mu^Tx^\star - \kappa\|\operatorname{diag}(u)x^\star\|_2 = 1.10 - 3.0349\cdot 0.02\cdot\sqrt{0.5} = 1.10 - 0.04292 = 1.05708$.
>
> (b) All in asset 1: $1.10 - 3.0349\cdot 0.02 = 1.03930$. Splitting reduces the risk term by $\sqrt2$ without changing the mean, a factor that grows like $\sqrt n$ for $n$ identical independent assets.
>
> (c) The bank is optimal exactly when $\varphi(0) = 32 \le \kappa^2 = 2\log(1/\epsilon)$, that is, $\epsilon \le e^{-16} = 1.125 \times 10^{-7}$.

> **Solution 17.7**
>
> (a) $Ax + b = (2, 2 - 1 + 1, 2 - 1) = (2, 2, 1)$, with norm $3 \le 3.5$. Yes.
>
> (b) $\|x\|_1 = 3$, so by Proposition 17.10 the worst case is $\|(2.3, 2.3, 1.3)\|_2 = \sqrt{5.29 + 5.29 + 1.69} = \sqrt{12.27} = 3.50286 > 3.5$. The robust constraint fails, narrowly. All residuals are positive and $x \succ 0$, so the worst $\Delta$ has every entry equal to $+0.1$: $\Delta = 0.1\,\mathbf{1}\mathbf{1}^T$, which adds $0.1\cdot 3 = 0.3$ to each component.
>
> (c) We need $2(2 + 3\delta)^2 + (1 + 3\delta)^2 \le 12.25$, that is $9 + 30\delta + 27\delta^2 \le 12.25$, or $27\delta^2 + 30\delta - 3.25 \le 0$. The positive root is $\delta = (-30 + \sqrt{900 + 351})/54 = (-30 + 35.3695)/54 = 0.09943$. So $x$ is robustly feasible for $\delta \le 0.09943$.

> **Solution 17.8**
>
> (a) For any $u$ with $\|u\|_2 \le 1$, Cauchy–Schwarz gives $|(a_i + P_iu)^Tx + b_i| \le |a_i^Tx + b_i| + |u^TP_i^Tx| \le |a_i^Tx + b_i| + \|P_i^Tx\|_2 \le z_i$. Since the Euclidean norm is increasing in the absolute values of the components, $\|(A + \cdots)x + b\|_2 \le \|z\|_2 \le t$. So the row-wise system is safe for the shared model.
>
> (b) Shared: the residual vector is $(u_1, u_2)$, whose norm is at most 1, attained by any unit $u$. Row-wise formula: $z_i = 0 + \|P_i^Tx\|_2 = 1$ for both rows, $\|z\|_2 = \sqrt2 = 1.4142$. The formula overstates the true worst case by the factor $\sqrt2$: it lets row 1 use $u = (1, 0)$ and row 2 use $u = (0, 1)$ at the same time, which one shared $u$ cannot do.

> **Solution 17.9**
>
> By Section 17.3 the maximum is at a vertex, and $\|Bu\|_2 = \|B(-u)\|_2$, so four vertices suffice: $B(1, 1, 1) = (2, 2)$, norm $2.8284$; $B(1, 1, -1) = (0, 0)$, norm 0; $B(1, -1, 1) = (4, 0)$, norm 4; $B(1, -1, -1) = (2, -2)$, norm $2.8284$. The maximum is 4, attained at $\pm(1, -1, 1)$.
>
> $BB^T = \begin{bmatrix} 6 & 0\\ 0 & 2\end{bmatrix}$, so $\|B\|_2 = \sqrt6 = 2.4495$ and $\sqrt3\,\|B\|_2 = \sqrt{18} = 4.2426 \ge 4$, as it must be. Since $4 \le 4.1$, the constraint holds robustly; the easy bound $4.2426$ would not have been able to certify this.

> **Solution 17.10**
>
> Let $r = Ax - b$. For $\|\Delta\|_2 \le \rho$, the triangle inequality and the definition of the operator norm give $\|r + \Delta x\|_2 \le \|r\|_2 + \|\Delta x\|_2 \le \|r\|_2 + \rho\|x\|_2$.
>
> Equality. If $x = 0$ both sides equal $\|r\|_2$. If $x \ne 0$ and $r \ne 0$, take $\Delta = \rho\,rx^T/(\|r\|_2\|x\|_2)$. It has rank one with operator norm $\rho\|r\|_2\|x\|_2/(\|r\|_2\|x\|_2) = \rho$, and $\Delta x = \rho\|x\|_2\,r/\|r\|_2$, so $r + \Delta x = (1 + \rho\|x\|_2/\|r\|_2)r$, whose norm is $\|r\|_2 + \rho\|x\|_2$. If $x \ne 0$ and $r = 0$, take $\Delta = \rho\,ex^T/\|x\|_2$ for any unit vector $e$; then $\|\Delta x\|_2 = \rho\|x\|_2$.

> **Solution 17.11**
>
> (a) Away from $r = 0$ and $x = 0$ the function $f$ is differentiable, with $\nabla f(x) = A^T(Ax - b)/\|Ax - b\|_2 + \rho x/\|x\|_2$. At the minimizer the gradient vanishes. Multiplying by $\|r^\star\|_2$: $A^T(Ax^\star - b) + \mu x^\star = 0$ with $\mu = \rho\|r^\star\|_2/\|x^\star\|_2 > 0$, that is $(A^TA + \mu I)x^\star = A^Tb$; the matrix is positive definite, so $x^\star = (A^TA + \mu I)^{-1}A^Tb$.
>
> (b) From the table, $\|r^\star\|_2 = 2.6352$ and $\|x^\star\|_2 = 2.2097$, with $\rho_{\rm op} = 1.0748$; so $\mu = 1.0748\cdot 2.6352/2.2097 = 1.282$. The verification script confirms that the ridge solution with this $\mu$ reproduces $x^\star$.
>
> (c) $\|(A + \Delta)x - b\|_2^2 = \|r\|_2^2 + 2r^T\Delta x + \|\Delta x\|_2^2$. The middle term has mean zero because $\mathbf{E}\Delta = 0$. Each component $\Delta_i^Tx$ has variance $\sigma^2\|x\|_2^2$, so $\mathbf{E}\|\Delta x\|_2^2 = m\sigma^2\|x\|_2^2$. The expected loss $\|Ax - b\|_2^2 + m\sigma^2\|x\|_2^2$ is a strictly convex quadratic with gradient $2A^T(Ax - b) + 2m\sigma^2x$; setting it to zero gives $(A^TA + m\sigma^2I)x = A^Tb$. In Worked example 17.10, $m\sigma^2 = 30\cdot 0.01 = 0.3$.

> **Solution 17.12**
>
> (a) $A_0 + u_1A_1 + u_2A_2 = \begin{bmatrix} 1 + u_1/2 & u_2\\ u_2 & 1 - u_1/2\end{bmatrix}$. A $2 \times 2$ symmetric matrix is positive semidefinite iff its diagonal and determinant are nonnegative. The determinant is $1 - u_1^2/4 - u_2^2$; when it is nonnegative, $|u_1| \le 2$, so the diagonal entries are nonnegative too. Hence $\mathcal{U}$ is the ellipse $u_1^2/4 + u_2^2 \le 1$.
>
> (b) *Directly:* with $u = (2\cos\theta, \sin\theta)$, $u^Tw = 2\cos\theta + \sin\theta \le \sqrt{4 + 1} = \sqrt5 = 2.2361$, attained at $u^\star = (4, 1)/\sqrt5 = (1.7889, 0.4472)$.
>
> *Dually:* with $\Lambda = \begin{bmatrix} p & q\\ q & r\end{bmatrix}$, $\operatorname{Tr}(\Lambda A_1) = (p - r)/2$ and $\operatorname{Tr}(\Lambda A_2) = 2q$. The equalities $w_i + \operatorname{Tr}(\Lambda A_i) = 0$ give $p - r = -2$ and $q = -\tfrac12$. Minimize $\operatorname{Tr}(\Lambda) = p + r$ subject to $p, r \ge 0$ and $pr \ge \tfrac14$. With $p = r - 2$, the condition $r^2 - 2r \ge \tfrac14$ gives $r \ge 1 + \sqrt5/2$, so the minimum is at $r = 1 + \sqrt5/2 = 2.1180$, $p = \sqrt5/2 - 1 = 0.1180$, and $p + r = \sqrt5$. The optimal $\Lambda^\star = \begin{bmatrix} 0.1180 & -0.5\\ -0.5 & 2.1180\end{bmatrix}$ is singular and positive semidefinite, and both computations give $\sqrt5$.

> **Solution 17.13**
>
> $\xi^T\mathcal{A}\xi = -\xi_2^2 \ge 0$ forces $\xi_2 = 0$, and then $\xi^T\mathcal{B}\xi = 2\xi_1\xi_2 = 0 \ge 0$. So the implication holds. But $\mathcal{B} - \lambda\mathcal{A} = \begin{bmatrix} 0 & 1\\ 1 & \lambda\end{bmatrix}$ has determinant $-1 < 0$ for every $\lambda$, so it is never positive semidefinite. The hypothesis that fails is strict feasibility: $\xi^T\mathcal{A}\xi \le 0$ for all $\xi$, so no $\bar\xi$ has $\bar\xi^T\mathcal{A}\bar\xi > 0$. (Correspondingly, the SDP in the proof has no strictly feasible point and strong duality is lost.)

> **Solution 17.14**
>
> If $y = 0$, $M = tI$ and every eigenvalue is $t$. Otherwise, for $v \perp y$, $M(0, v) = (y^Tv, tv) = (0, tv)$: the eigenvalue $t$ with an $(m - 1)$-dimensional eigenspace. On the remaining two-dimensional invariant subspace spanned by $(1, 0)$ and $(0, y/\|y\|_2)$, $M$ acts as $\begin{bmatrix} t & \|y\|_2\\ \|y\|_2 & t\end{bmatrix}$, whose eigenvalues are $t \pm \|y\|_2$. So the eigenvalues are $t - \|y\|_2$, $t + \|y\|_2$ and $t$ ($m - 1$ times). All are nonnegative iff $t \ge \|y\|_2$, which is Lemma 17.11.
>
> For $y = (3, 4)$ and $t = 5$: the eigenvalues are $0$, $10$ and $5$. The matrix is on the boundary of the semidefinite cone, matching $\|y\|_2 = 5 = t$.

> **Solution 17.15**
>
> (a) Here $k = 2$, $a = (1, 4)$, $\phi(x) = (x, x^{-1})$, $p = q = 2$ and $\delta = 1$. The robust objective is $x + 4x^{-1} + \sqrt{x^2 + x^{-2}}$. The GP form of Proposition 17.16 is: minimize $x + 4x^{-1} + s$ subject to $x^2s^{-2} + x^{-2}s^{-2} \le 1$, in the variables $x, s > 0$.
>
> (b) The derivative of the robust objective is $1 - 4x^{-2} + (x - x^{-3})/\sqrt{x^2 + x^{-2}}$; it vanishes at $x^{\rm rob} = 1.5150$, where the robust objective is $5.8078$. The nominal minimizer of $x + 4/x$ is $x^{\rm nom} = 2$ with nominal cost 4; its worst-case cost is $4 + \sqrt{4 + 0.25} = 6.0616$. The robust choice has nominal cost $1.5150 + 4/1.5150 = 4.1553$ (3.9% worse than nominal) and worst-case cost $5.8078$ (4.2% better than the nominal choice's worst case). It moves toward $x = 1$, where the perturbation term $\sqrt{x^2 + x^{-2}}$ is smallest.

> **Solution 17.16**
>
> (a) With $d_j = \|y_j - x\|_2$, all prices positive and $k = 1$, Proposition 17.17 gives the robust problem: minimize $\sum_jA_jd_j + \delta\max_jd_j$. Its SOCP form: minimize $\sum_jA_jd_j + \delta(s + \sum_jw_j)$ subject to $\|y_j - x\|_2 \le d_j$, $w_j \ge d_j - s$, $w_j \ge 0$, $s \ge 0$.
>
> (b) At $x = y_1$ the terms $d_2, d_3, d_4$ are differentiable with gradients $-e_j$, where $e_j$ is the unit vector from $y_1$ toward $y_j$: $e_2 = (1, 0)$, $e_3 = (0, 1)$, $e_4 = (6, 4)/\sqrt{52} = (0.8321, 0.5547)$. The term $4d_1$ has subdifferential the disk of radius 4. So $y_1$ is optimal iff $p = e_2 + e_3 + e_4 = (1.8321, 1.5547)$ has $\|p\|_2 \le 4$. Indeed $\|p\|_2 = 2.4028$. The nominal cost is $6 + 4 + \sqrt{52} = 17.2111$.
>
> (c) At $y_1$ the largest distance is $d_4 = 7.2111$, strictly larger than the others, so $\delta\max_jd_j = \delta d_4$ near $y_1$ and the optimality condition becomes $\|p + \delta e_4\|_2 \le 4$. Since $\|p\|_2^2 = 3 + 20/\sqrt{52} = 5.7735$ and $p^Te_4 = 1 + 10/\sqrt{52} = 2.3868$, this is $\delta^2 + 4.7735\delta + 5.7735 \le 16$, whose positive root is $\delta_0 = 1.6036$. For $\delta \le 1.6036$ the facility stays at $y_1$.
>
> (d) At $c = (3, 2)$ every distance is $\sqrt{13}$, and the gradient of $\sum_jA_jd_j$ is $\sum_jA_j(c - y_j)/\sqrt{13} = (4(3, 2) + (-3, 2) + (3, -2) + (-3, -2))/\sqrt{13} = (9, 6)/\sqrt{13}$. The subdifferential of $\delta\max_jd_j$ at $c$ is $\delta$ times the convex hull of the unit vectors $(c - y_j)/\sqrt{13}$, namely $(\pm 3, \pm 2)/\sqrt{13}$. Zero is a subgradient iff $-(9, 6)/\delta$ lies in the rectangle with corners $(\pm 3, \pm 2)$, that is, iff $9/\delta \le 3$ and $6/\delta \le 2$, i.e. $\delta \ge 3$. So for $\delta = 3$ (and every larger $\delta$) the robust facility sits at the centre, with cost $(7 + 3)\sqrt{13} = 36.0555$. For $\delta = 2$ a numerical solution gives $x = (1.0684, 0.8096)$, distances $(1.3405, 4.9976, 3.3646, 5.8736)$ and cost $31.3450$. As $\delta$ grows the facility leaves the heavy source and moves to the point that minimizes the longest link.

> **Solution 17.17**
>
> (a) The robust row must hold for all $|\Delta_{11}| \le 0.00005$, $|\Delta_{12}| \le 0.0004$. Since $x_1, x_2 \ge 0$, the left side increases with $\Delta_{11}$ and $\Delta_{12}$, so the worst case is $\Delta_{11} = 0.00005$, $\Delta_{12} = 0.0004$, giving coefficients $-0.00995$ and $-0.0196$ (Proposition 17.4 with $\|x\|_1$ replaced by its value on the nonnegative orthant).
>
> (b) Agent: $-0.00995\cdot 877.732 + 0.5\cdot 17.467 = -8.7334 + 8.7334 = 0$ (tight). Capacity: $877.732 \le 1000$; $90\cdot 17.467 = 1572.0 \le 2000$; $40\cdot 17.467 = 698.7 \le 800$. Budget: $100\cdot 877.732 + 700\cdot 17.467 = 87773.2 + 12226.9 = 100000.1 \approx 100000$ (tight up to the rounding of $x$). Exactly, the two tight constraints give $x_1 = 50.2513\,x_3$ and $5725.13\,x_3 = 100000$, so $x_3 = 17.4669$. Profit: $5500x_3 - 100x_1 = (5500 - 5025.13)x_3 = 474.874\cdot 17.4669 = 8294.57$.
>
> (c) The LP is a minimization with constraints $\le$. Choose multipliers $y_1$ (agent) and $y_5$ (budget), all others zero, so that the reduced costs of the basic variables $x_1, x_3$ vanish: $100 - 0.00995y_1 + 100y_5 = 0$ and $-5500 + 0.5y_1 + 700y_5 = 0$. Solving, $y_5 = 474.874/5725.13 = 0.082946$ and $y_1 = 100(1 + y_5)/0.00995 = 10883.88$, both nonnegative. The reduced costs of the other variables are nonnegative: for $x_2$, $199.9 - 0.0196y_1 + 199.9y_5 = 3.157$; for $x_4$, $-6100 + 0.6y_1 + 800y_5 = 496.68$. So $(y_1, y_5)$ is dual feasible, and its dual value $-100000\,y_5 = -8294.57$ equals the primal cost. By weak duality $x^{\rm rob}$ is optimal.
>
> (d) $1 - 8294.57/8819.66 = 5.95\%$.

## 17.13 Summary

Classical optimization treats data as exact and drives solutions onto constraint boundaries; a tiny data error can then cost a large fraction of the objective, as the drug-production LP shows (a 2% assay error, a 22% profit loss). Robust optimization replaces each data value by an uncertainty set and demands feasibility for every element of it. The robust problem is always convex, because a supremum of convex functions is convex, but convexity is not enough: the worst case must be computable, and with box uncertainty in a single convex quadratic constraint it is already as hard as MAXCUT.

For constraints affine in the data, the worst case is a support function. Norm balls give dual norms: boxes give $\ell_1$ penalties and LPs, diamonds give $\ell_\infty$ penalties and LPs, Euclidean balls and ellipsoids give second-order cone constraints. Polyhedral, conic and LMI-described sets are handled by duality, which replaces "for all $u$" by "there exists a multiplier" and keeps the robust problem in the same class (LP stays LP, LMI uncertainty gives an SDP). Robust SOC constraints with entrywise or row-wise uncertainty stay SOCPs; with an operator-norm bound on the matrix they become one LMI, by the Schur complement and the S-lemma, whose proof uses a randomization trick and SDP duality. The same argument handles LMIs with one norm-bounded uncertainty block.

The choice of the set matters as much as the algorithm. Probabilistic calibration can turn a chance guarantee into an ellipsoid (the robust portfolio), and the right shape of set exploits cancellation of independent errors: in robust regression, operator-norm sets cost only a few percent of fit while entrywise and row-wise sets, each calibrated to the same failure probability, are far too conservative.

- Robust problem: minimize $f_0(x)$ subject to $f_i(x, u) \le 0$ for all $u \in \mathcal U$; constraint-wise, objective certain (epigraph), no robust equalities, only $\operatorname{conv}\mathcal U$ matters.
- Norm-ball uncertainty: $(a + u)^Tx \le b$ for $\|u\| \le \delta$ iff $a^Tx + \delta\|x\|_\ast \le b$; ellipsoid $a + Pu$ gives $a^Tx + \|P^Tx\|_2 \le b$.
- Polyhedral/conic uncertainty $Fu + g \succeq_K 0$: iff $\exists\lambda \succeq_{K^\ast} 0$ with $a^Tx + \lambda^Tg \le b$, $F^T\lambda + x = 0$.
- Robust SOC: entrywise bound $\delta$ gives $z_i \ge |a_i^Tx + b_i| + \delta\|x\|_1$; row ellipsoids give $z_i \ge |a_i^Tx + b_i| + \|P_i^Tx\|_2$; operator norm gives an LMI via the S-lemma.
- S-lemma: with a strictly feasible point, $\xi^T\mathcal{A}\xi \ge 0 \Rightarrow \xi^T\mathcal{B}\xi \ge 0$ iff $\mathcal{B} \succeq \lambda\mathcal{A}$ for some $\lambda \ge 0$.
- Robust regression: $\sup_{\|\Delta\|_2 \le \rho}\|(A + \Delta)x - b\|_2 = \|Ax - b\|_2 + \rho\|x\|_2$, a ridge-like problem; probabilistic radii from Gaussian tail bounds; entry and row sets over-protect.
- Robust GPs stay GPs (dual norms of monomial vectors become posynomial constraints); robust facility location with budgeted price increases is an SOCP via the "sum of $k$ largest" formula.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/). The lecture list includes the notes on optimization with uncertain data that this chapter follows.
- John Duchi, *Optimization with Uncertain Data*, Notes for EE364b, Spring 2018 (dated May 29, 2018). Used: Section 1 (the general robust problem; 1.1 the drug-production example and its Monte Carlo experiment; 1.2 hardness of $\|Ax + Bu\|_2 \le 1$ over the cube; 1.3 the three questions), Section 2 (2.1 robust LPs as LPs with interval and polyhedral uncertainty, Example 1 portfolio; 2.2 robust LPs as SOCPs, Example 2 value at risk with Hoeffding's inequality; 2.3 conic uncertainty, Example 3 LMI uncertainty), Section 3 (3.1 interval, 3.2 ellipsoidal, 3.3 matrix uncertainty with the Schur complement and S-lemma; 3.4 robust regression with Theorem 1 on Gaussian tails), Sections 4 and 5 (placeholders in the notes), and Appendix A (proof of the homogeneous S-lemma). Section 6 onward (chance constraints) is the subject of Chapter 18.
- EE364b exercises, section 12, "Optimization with uncertain data": Exercise 12.1 (robust geometric program with norm-based uncertainty) and Exercise 12.2 (robust facility locations). Proposition 17.16, Proposition 17.17 and Exercises 15 and 16 are adapted from them; the numerical instances (the course's part (c) uses data files not reproduced here) and all solutions are our own.
- All worked examples except the drug-production data and the portfolio parameters (both from the notes), the regression instance of Worked example 17.10 (our own random instance in the notes' setting), Exercises 1 to 14 and 17, and all solutions are original to this book; every number is recomputed by the chapter's verification script. Propositions 17.9 and 17.17 and Theorem 17.14 are proved here; Theorem 17.15 and Hoeffding's inequality are cited.
- Supplementary (beyond the course): A. Ben-Tal, L. El Ghaoui and A. Nemirovski, *Robust Optimization*, Princeton University Press, 2009 (source of the drug-production example, cited by the notes). S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Sections 4.5 (geometric programming), 4.6 and 5.9 (generalized inequalities), 6.4 (robust approximation), Appendix A.5.5 (Schur complements) and Appendix B (the S-procedure). R. Vershynin, "Introduction to the non-asymptotic analysis of random matrices", in *Compressed Sensing: Theory and Applications*, Cambridge University Press, 2012 (cited by the notes for Theorem 17.15). J. Håstad, "Some optimal inapproximability results", *Journal of the ACM* 48(4):798–859, 2001 (cited by the notes). W. Hoeffding, "Probability inequalities for sums of bounded random variables", *Journal of the American Statistical Association* 58:13–30, 1963. L. El Ghaoui and H. Lebret, "Robust solutions to least-squares problems with uncertain data", *SIAM Journal on Matrix Analysis and Applications* 18(4):1035–1064, 1997 (the ridge connection of Exercise 11). S. Boyd, L. El Ghaoui, E. Feron and V. Balakrishnan, *Linear Matrix Inequalities in System and Control Theory*, SIAM, 1994 (norm-bounded uncertainty, Theorem 17.14). A. Ben-Tal and A. Nemirovski, "On tractable approximations of uncertain linear matrix inequalities affected by interval uncertainty", *SIAM Journal on Optimization* 12(3):811–833, 2002 (the matrix cube).
