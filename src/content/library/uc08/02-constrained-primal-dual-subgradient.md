## 2.1 When the answer has to obey rules

A power company schedules its generators so that total cost is as small as possible, but no generator may run above its rated capacity and total output must match demand. A machine-learning engineer fits a sparse model, but the fitted coefficients must reproduce a set of measurements exactly. A network operator routes traffic as cheaply as possible, but no link may carry more than it can hold. In each case there is an objective to minimize *and* a list of rules the answer must obey. The rules are called **constraints**, and a point that obeys all of them is called **feasible**.

Chapter 1 built the subgradient method for minimizing a convex function $f$ that may have kinks: from the current point $x^{(k)}$, pick any subgradient $g^{(k)} \in \partial f(x^{(k)})$ and step against it, $x^{(k+1)} = x^{(k)} - \alpha_k g^{(k)}$. That method knows nothing about constraints. Run it on a constrained problem and it will happily walk out of the feasible set, report a wonderful objective value, and leave you with an answer that breaks the rules.

The EE364b lecture "Subgradient Methods for Constrained Problems" offers three repairs, and the lecture "Primal-Dual Subgradient Method" adds a fourth. Each one is a different answer to the question *what should a step do about the constraints?*

- **Project.** Take the ordinary step, then snap back to the nearest feasible point (Sections 2.2 and 2.3).
- **Price the constraints.** Move to the dual problem, where the constraints become prices that can be adjusted by a subgradient method of their own (Section 2.4).
- **Alternate.** If the current point is feasible, step to improve the objective; if not, step to reduce a violated constraint (Section 2.5).
- **Do both at once.** Update the point and the prices simultaneously, on an augmented Lagrangian that penalizes violation (Sections 2.6 and 2.7).

Throughout, the problems are convex: the objective and the constraint functions are convex, and the equality constraints are linear. All four methods inherit the strengths and the weaknesses of the basic subgradient method. Each step is cheap and needs only one subgradient. Convergence is slow. The objective value need not decrease from one step to the next, so we keep track of the best feasible value found so far. Section 2.8 explains one more limitation that the course examines in an exercise: you cannot fix the step size by the usual line search, because for a nonsmooth function the negative subgradient need not be a descent direction at all.

## 2.2 The projected subgradient method

### The problem and the idea

The first problem is

$$
\begin{aligned}
\text{minimize}\quad & f(x)\\
\text{subject to}\quad & x \in C,
\end{aligned}
$$

where $f : \mathbf{R}^n \to \mathbf{R}$ is convex and $C \subseteq \mathbf{R}^n$ is a nonempty, closed, convex set. "Closed" means that $C$ contains its boundary; "convex" means that the segment between any two points of $C$ stays in $C$. We write $f^\star$ for the optimal value and $x^\star$ for an optimal point, which we assume exists.

The idea is the one you would try first. Take the ordinary subgradient step. If it lands outside $C$, move it to the nearest point of $C$. Think of a robot vacuum in a walled room: it heads in the direction its sensors suggest, and when it would pass through a wall it slides along the wall instead. The analogy is imperfect in one important way. The robot is stopped *by* the wall; our iterate is first allowed to leave the set and is then carried back, and the carrying-back is a precise geometric operation with a guarantee attached, which we now develop.

### Euclidean projection

> **Definition 2.1 (Euclidean projection)**
>
> The Euclidean projection of a point $z \in \mathbf{R}^n$ onto a nonempty closed convex set $C$ is the point of $C$ closest to $z$: $\Pi(z) = \operatorname{argmin}_{x \in C} \|x - z\|_2$.

The notation $\operatorname{argmin}_{x \in C}$ means "the point $x$ in $C$ at which the expression is smallest". We write $\Pi_C$ when the set needs naming. Two things need checking before the definition makes sense: a closest point exists, and it is unique.

*Existence.* Pick any $y \in C$. Points of $C$ farther from $z$ than $y$ cannot be closest, so we may restrict attention to $C \cap \{x : \|x - z\|_2 \le \|y - z\|_2\}$. That set is closed and bounded, and a continuous function (the distance to $z$) attains its minimum on a closed bounded set.

*Uniqueness.* Suppose $p_1 \ne p_2$ in $C$ were both closest, at distance $d$. Their midpoint $m = \tfrac12(p_1 + p_2)$ lies in $C$ by convexity. The parallelogram law gives $\|m - z\|_2^2 = \tfrac12\|p_1 - z\|_2^2 + \tfrac12\|p_2 - z\|_2^2 - \tfrac14\|p_1 - p_2\|_2^2 = d^2 - \tfrac14\|p_1 - p_2\|_2^2 < d^2$, contradicting the minimality of $d$.

For many sets the projection has a simple formula. These are the ones used in this chapter:

| Set $C$ | Projection $\Pi(z)$ |
|---|---|
| Box $\{x : l \le x \le u\}$ (componentwise) | clip each coordinate: $\Pi(z)_i = \min(u_i, \max(l_i, z_i))$ |
| Nonnegative orthant $\mathbf{R}^n_+$ | $\Pi(z) = z_+ = (\max(z_1, 0), \ldots, \max(z_n, 0))$ |
| Ball $\{x : \|x\|_2 \le r\}$ | $z$ if $\|z\|_2 \le r$, otherwise $r z / \|z\|_2$ |
| Halfspace $\{x : a^T x \le b\}$, $a \ne 0$ | $z - \dfrac{(a^T z - b)_+}{\|a\|_2^2}\, a$ |
| Affine set $\{x : Ax = b\}$, $A$ full row rank | $z - A^T(AA^T)^{-1}(Az - b)$ (Section 2.3) |

Here $(t)_+ = \max(t, 0)$ is the **positive part**; applied to a vector it acts on each entry. You will verify several rows of the table in the exercises.

### The two facts about projection that drive everything

The convergence proof for the projected method rests on one geometric property, which the slides summarize in a single line: *projection does not increase distance to $x^\star$*. We prove it from a characterization of the projection.

> **Theorem 2.1 (characterization of the projection)**
>
> Let $C$ be nonempty, closed and convex, and let $z \in \mathbf{R}^n$. A point $p \in C$ equals $\Pi(z)$ if and only if $(z - p)^T(x - p) \le 0$ for every $x \in C$.

In words: the vector from the projection back to $z$ makes an angle of at least $90°$ with every vector from the projection into the set. The set lies entirely on the far side of the hyperplane through $p$ perpendicular to $z - p$.

**Proof.** Suppose first that $p = \Pi(z)$, and take any $x \in C$. For $t \in (0, 1]$ the point $p + t(x - p)$ lies on the segment from $p$ to $x$, so it lies in $C$, and it is therefore no closer to $z$ than $p$ is:

$$
\|z - p - t(x - p)\|_2^2 \ge \|z - p\|_2^2 .
$$

Expand the left side as $\|z - p\|_2^2 - 2t(z - p)^T(x - p) + t^2\|x - p\|_2^2$. Cancelling $\|z - p\|_2^2$ and dividing by $t > 0$ leaves $-2(z - p)^T(x - p) + t\|x - p\|_2^2 \ge 0$. Letting $t \to 0$ gives $(z - p)^T(x - p) \le 0$.

Conversely, suppose $p \in C$ satisfies the inequality for all $x \in C$. For any $x \in C$, write $z - x = (z - p) + (p - x)$ and expand:

$$
\|z - x\|_2^2 = \|z - p\|_2^2 + \|p - x\|_2^2 - 2(z - p)^T(x - p) \ge \|z - p\|_2^2 ,
$$

because the last term is subtracted and $(z - p)^T(x - p) \le 0$. So no point of $C$ is closer to $z$ than $p$, and $p = \Pi(z)$. ∎

> **Theorem 2.2 (projection does not increase distance to points of $C$)**
>
> For every $z \in \mathbf{R}^n$ and every $x \in C$, $\|\Pi(z) - x\|_2^2 \le \|z - x\|_2^2 - \|z - \Pi(z)\|_2^2 \le \|z - x\|_2^2$.

**Proof.** Put $p = \Pi(z)$ and use the expansion from the previous proof the other way round:

$$
\|z - x\|_2^2 = \|z - p\|_2^2 + \|p - x\|_2^2 + 2(z - p)^T(p - x) .
$$

By Theorem 2.1, $(z - p)^T(x - p) \le 0$, so $(z - p)^T(p - x) \ge 0$. Dropping that nonnegative term gives $\|z - x\|_2^2 \ge \|z - p\|_2^2 + \|p - x\|_2^2$, which rearranges to the claim. ∎

Notice that the theorem compares the projected point with points *inside* $C$ only. That is exactly what we need, because the optimal point $x^\star$ lies in $C$. (Exercise 5 proves the stronger statement $\|\Pi(y) - \Pi(z)\|_2 \le \|y - z\|_2$ for all $y$, $z$: projection is *nonexpansive*.)

A numerical sanity check. Let $C$ be the unit disk in the plane, $z = (2, 1.5)$, so $\|z\|_2 = 2.5$ and $\Pi(z) = z/2.5 = (0.8, 0.6)$. Take the point $x = (-0.6, -0.8)$ of $C$. Then $z - \Pi(z) = (1.2, 0.9)$ and $x - \Pi(z) = (-1.4, -1.4)$, whose inner product is $-1.68 - 1.26 = -2.94 \le 0$, as Theorem 2.1 demands. The distances are $\|z - x\|_2 = \|(2.6, 2.3)\|_2 = \sqrt{12.05} \approx 3.4713$ and $\|\Pi(z) - x\|_2 = \|(1.4, 1.4)\|_2 = 1.4\sqrt2 \approx 1.9799$; and indeed $1.9799^2 \approx 3.92 \le 12.05 - 1.5^2 = 9.80$, since $\|z - \Pi(z)\|_2 = 2.5 - 1 = 1.5$.

The figure draws this configuration. The dashed hyperplane through $\Pi(z)$ separates $z$ from the whole disk, which is Theorem 2.1; the two segments to $x$ show the distance shrinking, which is Theorem 2.2.

<!-- visual:f2-1 -->

### The method

> **Definition 2.2 (projected subgradient method)**
>
> Start from $x^{(1)} \in C$. For $k = 1, 2, \ldots$ choose $g^{(k)} \in \partial f(x^{(k)})$ and a step size $\alpha_k > 0$, and set $x^{(k+1)} = \Pi\big(x^{(k)} - \alpha_k g^{(k)}\big)$.

Every iterate is feasible, so the best value so far, $f_{\text{best}}^{(k)} = \min\{f(x^{(1)}), \ldots, f(x^{(k)})\}$, is the value of a feasible point. As in Chapter 1, the method is not a descent method: $f(x^{(k+1)})$ can be larger than $f(x^{(k)})$, and $f_{\text{best}}^{(k)}$ is what we report.

### Convergence

The slides state that the projected method has "the same convergence results" as the unconstrained one: with a constant step it reaches a neighbourhood of the optimum, and with diminishing, nonsummable steps it converges. Here is the precise statement and its proof, which follows the unconstrained proof of Chapter 1 with one extra line.

> **Theorem 2.3 (convergence of the projected subgradient method)**
>
> Assume $x^{(1)} \in C$, that an optimal point $x^\star$ exists, that $\|x^{(1)} - x^\star\|_2 \le R$, and that every subgradient used satisfies $\|g^{(k)}\|_2 \le G$. Then after $k$ steps, $f_{\text{best}}^{(k)} - f^\star \le \dfrac{R^2 + G^2\sum_{i=1}^k \alpha_i^2}{2\sum_{i=1}^k \alpha_i}$.

**Proof.** The key quantity is the squared distance to $x^\star$, not the function value. Since $x^\star \in C$, Theorem 2.2 lets us drop the projection at the cost of an inequality:

$$
\|x^{(k+1)} - x^\star\|_2^2 = \big\|\Pi\big(x^{(k)} - \alpha_k g^{(k)}\big) - x^\star\big\|_2^2 \le \|x^{(k)} - \alpha_k g^{(k)} - x^\star\|_2^2 .
$$

This is the one extra line. Now expand the square:

$$
\|x^{(k)} - \alpha_k g^{(k)} - x^\star\|_2^2 = \|x^{(k)} - x^\star\|_2^2 - 2\alpha_k\, g^{(k)T}(x^{(k)} - x^\star) + \alpha_k^2\|g^{(k)}\|_2^2 .
$$

The subgradient inequality at $x^{(k)}$, evaluated at $x^\star$, says $f^\star = f(x^\star) \ge f(x^{(k)}) + g^{(k)T}(x^\star - x^{(k)})$, that is, $g^{(k)T}(x^{(k)} - x^\star) \ge f(x^{(k)}) - f^\star$. Using it in the middle term (which is subtracted, so a lower bound on it gives an upper bound on the whole):

$$
\|x^{(k+1)} - x^\star\|_2^2 \le \|x^{(k)} - x^\star\|_2^2 - 2\alpha_k\big(f(x^{(k)}) - f^\star\big) + \alpha_k^2 G^2 .
$$

Apply this for $i = 1, \ldots, k$ and add. The distances telescope:

$$
0 \le \|x^{(k+1)} - x^\star\|_2^2 \le R^2 - 2\sum_{i=1}^k \alpha_i\big(f(x^{(i)}) - f^\star\big) + G^2\sum_{i=1}^k \alpha_i^2 .
$$

Each $x^{(i)}$ is feasible, so $f(x^{(i)}) - f^\star \ge f_{\text{best}}^{(k)} - f^\star \ge 0$, and therefore $\sum_i \alpha_i(f(x^{(i)}) - f^\star) \ge (f_{\text{best}}^{(k)} - f^\star)\sum_i \alpha_i$. Substituting and dividing by $2\sum_i\alpha_i > 0$ gives the bound. ∎

Feasibility of every iterate was used in the last step: it guarantees that $f(x^{(i)}) - f^\star$ is nonnegative. Without it a very good but infeasible value could make the sum small for the wrong reason. This point will return in Section 2.5.

The bound translates into the familiar step-size rules.

- **Constant step $\alpha_k = \alpha$.** The bound is $(R^2 + G^2 k\alpha^2)/(2k\alpha)$, which tends to $G^2\alpha/2$ as $k \to \infty$. The method gets within $G^2\alpha/2$ of optimal, but the guarantee does not shrink further.
- **Diminishing, nonsummable steps** ($\alpha_k \to 0$, $\sum_k \alpha_k = \infty$, for example $\alpha_k = 0.1/k$ or $1/\sqrt{k}$). The denominator grows without bound while $\sum_i\alpha_i^2 / \sum_i\alpha_i \to 0$ (Exercise 7 proves this little lemma), so $f_{\text{best}}^{(k)} \to f^\star$.
- **A fixed budget of $k$ steps.** Minimizing the bound over a constant $\alpha$ gives $\alpha = R/(G\sqrt{k})$ and the guarantee $RG/\sqrt{k}$ (Exercise 6). To gain one more decimal digit of accuracy you need one hundred times as many steps.

The slides add a remark about the constant-step case: when $f$ is differentiable and the step is small enough, the projected method converges outright rather than to a neighbourhood. (Making "small enough" precise needs a Lipschitz condition on the gradient, a topic outside this chapter.) The reason the constant step usually stalls is that near a kink in $f$ the subgradient does not shrink as you approach the optimum. When $f$ is smooth at the optimum, or when the constraint absorbs the leftover subgradient (as in Worked example 2.1, where $x^\star$ is a fixed point), the stall disappears. The worked example and the interactive below show both behaviours.

> **Worked example 2.1: projected subgradient on a disk**
>
> Minimize $f(x) = |x_1 - 2| + 2|x_2 - 2|$ over the unit disk $C = \{x : \|x\|_2 \le 1\}$, with constant step $\alpha = 0.25$ from $x^{(1)} = (0, 0)$.
>
> *The optimum.* Inside the disk both coordinates are below 2, so $f(x) = (2 - x_1) + 2(2 - x_2) = 6 - (x_1 + 2x_2)$. Minimizing $f$ means maximizing $x_1 + 2x_2$ over the disk, which happens at the unit vector in the direction $(1, 2)$: $x^\star = (1, 2)/\sqrt5 \approx (0.4472, 0.8944)$, with $f^\star = 6 - \sqrt5 \approx 3.7639$.
>
> *Step 1.* At $(0, 0)$ both $x_1 - 2$ and $x_2 - 2$ are negative, so $f$ is differentiable there with $g^{(1)} = (-1, -2)$. The trial point is $(0, 0) - 0.25(-1, -2) = (0.25, 0.5)$. Its norm is $\sqrt{0.0625 + 0.25} \approx 0.559 \le 1$, so the projection leaves it alone: $x^{(2)} = (0.25, 0.5)$, $f(x^{(2)}) = 1.75 + 3 = 4.75$.
>
> *Step 2.* Again $g^{(2)} = (-1, -2)$, and the trial point is $(0.5, 1)$, with norm $\sqrt{1.25} \approx 1.118 > 1$. Projection divides by the norm: $x^{(3)} = (0.5, 1)/\sqrt{1.25} = (1, 2)/\sqrt5 = x^\star$. The method has reached the optimum.
>
> *Step 3.* The subgradient is still $(-1, -2)$, the trial point $x^\star + 0.25(1, 2) \approx (0.6972, 1.3944)$ lies outside the disk on the same ray, and projection returns it to $x^\star$. The optimum is a **fixed point** of the iteration.
>
> Without projection, step 3 would have left the disk, and repeated steps would have walked all the way to the unconstrained minimizer $(2, 2)$, which is infeasible.

The fixed-point behaviour in step 3 is no accident. At a constrained optimum the subgradient need not be zero, since here $g = (-1, -2)$ at $x^\star$. What happens instead is that $-g$ points straight out of the set, so the step is cancelled by the projection. In the language of Theorem 2.1, $x^\star = \Pi(x^\star - \alpha g)$ says that $(-\alpha g)^T(x - x^\star) \le 0$ for all $x \in C$, which is the subgradient inequality $f(x) \ge f(x^\star) + g^T(x - x^\star) \ge f(x^\star)$ for feasible $x$. A point that the projected iteration leaves fixed (for some subgradient) is therefore optimal.

### Experiment: when does a constant step stall?

The interactive runs the projected subgradient method on the objective of Worked example 2.1, but lets you change the radius $r$ of the disk. While $r < \sqrt5 \approx 2.236$, the optimum is $r(1, 2)/\sqrt5$, a point at which $f$ is smooth, and the constant-step method converges to it with no residual stall. At $r = \sqrt5$ the optimum $(1, 2)$ touches the kink $x_2 = 2$. For $\sqrt5 < r < 2\sqrt2$ the optimum is $(\sqrt{r^2 - 4}, 2)$, on the kink $x_2 = 2$. For $r \ge 2\sqrt2 \approx 2.828$ the unconstrained minimizer $(2, 2)$ lies inside the disk, the constraint stops mattering, and the iterates rattle around the kink forever, within a band whose width shrinks with $\alpha$. Watch the readout of $f_{\text{best}}^{(k)} - f^\star$ next to the bound of Theorem 2.3 as you switch the step rule from constant to $\alpha_0/k$ and $\alpha_0/\sqrt{k}$.

<!-- visual:i2-1 -->

## 2.3 Linear equality constraints

### Projecting onto an affine set

Equality constraints $Ax = b$ appear everywhere: conservation laws, budget equations, measurements that must be matched exactly. Here $A$ is an $m \times n$ matrix with $m < n$ and $b \in \mathbf{R}^m$. We assume $A$ has **full row rank** (its $m$ rows are linearly independent), so that $AA^T$ is invertible; redundant equations can always be removed first. The feasible set $\{x : Ax = b\}$ is an **affine set**, a flat (a line, plane or higher-dimensional analogue) that need not pass through the origin.

To project $z$ onto it we solve

$$
\begin{aligned}
\text{minimize}\quad & \tfrac12\|x - z\|_2^2\\
\text{subject to}\quad & Ax = b .
\end{aligned}
$$

This is a least-squares problem with linear constraints. Introduce a multiplier vector $\mu \in \mathbf{R}^m$ and the Lagrangian $\tfrac12\|x - z\|_2^2 + \mu^T(Ax - b)$. Setting its gradient in $x$ to zero gives $x - z + A^T\mu = 0$, so $x = z - A^T\mu$. Substituting into the constraint:

$$
A(z - A^T\mu) = b \quad\Longrightarrow\quad AA^T\mu = Az - b \quad\Longrightarrow\quad \mu = (AA^T)^{-1}(Az - b).
$$

Therefore

$$
\Pi(z) = z - A^T(AA^T)^{-1}(Az - b) = \big(I - A^T(AA^T)^{-1}A\big)z + A^T(AA^T)^{-1}b ,
$$

which is the formula on the slide. (The Lagrange condition is sufficient here because the objective is convex and the constraint linear; you can also check directly that $\Pi(z) - z$ is orthogonal to every direction $d$ with $Ad = 0$, which is Theorem 2.1 for an affine set.)

### The update stays on the affine set

Now run the projected method from a feasible point, so $Ax^{(k)} = b$. The trial point is $z = x^{(k)} - \alpha_k g^{(k)}$, and $Az - b = Ax^{(k)} - b - \alpha_k Ag^{(k)} = -\alpha_k Ag^{(k)}$. Substituting into the projection formula:

$$
x^{(k+1)} = x^{(k)} - \alpha_k g^{(k)} + \alpha_k A^T(AA^T)^{-1}Ag^{(k)} = x^{(k)} - \alpha_k\big(I - A^T(AA^T)^{-1}A\big)g^{(k)} .
$$

The matrix

$$
P_{\mathcal N} = I - A^T(AA^T)^{-1}A
$$

is the orthogonal projection onto the **nullspace** $\mathcal N(A) = \{d : Ad = 0\}$, the set of directions along which you can move without changing $Ax$. The slides write the update as $x^{(k+1)} = x^{(k)} - \alpha_k \Pi_{\mathcal N(A)}(g^{(k)})$. In words: throw away the part of the subgradient that would change $Ax$, and step along what is left. Because $AP_{\mathcal N} = A - AA^T(AA^T)^{-1}A = 0$, the step does not change $Ax$, and every iterate stays exactly feasible. Exercise 3 asks you to prove that $P_{\mathcal N}$ is symmetric and satisfies $P_{\mathcal N}^2 = P_{\mathcal N}$.

Two practical remarks. First, you never form $P_{\mathcal N}$ as an $n \times n$ matrix when $n$ is large: compute $w = Ag$, solve the small $m \times m$ system $(AA^T)u = w$ once per step (with a Cholesky factorization of $AA^T$ computed once, before the iteration starts), and set $P_{\mathcal N}g = g - A^Tu$. Second, in floating-point arithmetic tiny errors accumulate, and $Ax^{(k)}$ slowly drifts away from $b$. Applying the full projection formula, rather than the simplified update, every so often removes the drift.

### Example: the least $\ell_1$-norm solution

The slides' example is

$$
\begin{aligned}
\text{minimize}\quad & \|x\|_1\\
\text{subject to}\quad & Ax = b ,
\end{aligned}
$$

where $\|x\|_1 = |x_1| + \cdots + |x_n|$. Among the infinitely many solutions of an underdetermined system it picks one with small $\ell_1$ norm, and such solutions tend to be **sparse** (many entries exactly zero). This is the idea behind compressed sensing and the $\ell_1$ methods of Chapter 13.

A subgradient of $\|x\|_1$ is $g = \operatorname{sign}(x)$, the vector of signs of the entries, where $\operatorname{sign}(0)$ may be any number in $[-1, 1]$; we use $0$. The projected update is

$$
x^{(k+1)} = x^{(k)} - \alpha_k\big(I - A^T(AA^T)^{-1}A\big)\operatorname{sign}(x^{(k)}) .
$$

The course runs it on an instance with $n = 1000$ variables, $m = 50$ equations and step $\alpha_k = 0.1/k$, where $f^\star \approx 3.2$, and plots the convergence on a logarithmic axis over 3000 iterations (Constrained-problems slides, pages 4 to 5). A three-variable version lets us see every number.

> **Worked example 2.2: least $\ell_1$ norm on one equation**
>
> Minimize $|x_1| + |x_2| + |x_3|$ subject to $x_1 + 2x_2 + 3x_3 = 6$. Here $A = a^T$ with $a = (1, 2, 3)$, $AA^T = \|a\|_2^2 = 14$, and $P_{\mathcal N} = I - aa^T/14$, so $P_{\mathcal N}g = g - \tfrac{a^Tg}{14}a$.
>
> *The optimum.* For feasible $x$, $6 = a^Tx \le 3\|x\|_1$ (each $|a_i| \le 3$), so $\|x\|_1 \ge 2$, with equality at $x^\star = (0, 0, 2)$. Thus $f^\star = 2$: put all the weight on the variable with the largest coefficient.
>
> *Start.* A convenient feasible start is the least-squares (minimum Euclidean norm) solution $x^{(1)} = a\,(6/14) = (3/7, 6/7, 9/7)$, with $f = 18/7 \approx 2.5714$. Use $\alpha_k = 1/(2k)$.
>
> *Step 1.* All entries are positive, so $g = (1, 1, 1)$ and $a^Tg = 6$. Then $P_{\mathcal N}g = (1, 1, 1) - \tfrac{6}{14}(1, 2, 3) = (4/7, 1/7, -2/7)$. With $\alpha_1 = 1/2$: $x^{(2)} = (3/7 - 2/7,\ 6/7 - 1/14,\ 9/7 + 1/7) = (1/7, 11/14, 10/7)$. Check feasibility: $1/7 + 22/14 + 30/7 = 1/7 + 11/7 + 30/7 = 6$. The objective is $33/14 \approx 2.3571$.
>
> *Step 2.* Signs unchanged, same direction, $\alpha_2 = 1/4$: $x^{(3)} = (1/7 - 1/7,\ 11/14 - 1/28,\ 10/7 + 1/14) = (0, 3/4, 3/2)$, with $f = 9/4 = 2.25$. The first coordinate has hit zero exactly.
>
> *Step 3.* Now $g = (0, 1, 1)$, $a^Tg = 5$, and $P_{\mathcal N}g = (0, 1, 1) - \tfrac{5}{14}(1, 2, 3) = (-5/14, 2/7, -1/14)$. With $\alpha_3 = 1/6$: $x^{(4)} = (5/84, 59/84, 127/84)$ and $f = 191/84 \approx 2.2738$.
>
> The objective *went up* in step 3, from $2.25$ to about $2.2738$, because $x_1$ was pushed back off zero. That is normal for a subgradient method, and it is why we track $f_{\text{best}}^{(4)} = 2.25$. Continuing the run, $f_{\text{best}}^{(k)}$ is about $2.2135$ at $k = 10$, $2.1097$ at $k = 100$, $2.0199$ at $k = 1000$ and $2.00003$ at $k = 3000$, while $Ax^{(k)} = 6$ holds to machine precision throughout.

The last sentence shows the characteristic speed of subgradient methods. The first digit of accuracy comes quickly, the third takes thousands of steps.

## 2.4 Projected subgradient for the dual problem

### When projection onto the feasible set is hard

Projection is cheap for boxes, balls, halfspaces and affine sets. For a general feasible set

$$
C = \{x : f_1(x) \le 0, \ldots, f_m(x) \le 0\}
$$

it is itself an optimization problem as hard as the one we started with. The second repair avoids projecting onto $C$ altogether by working with the **dual problem**, whose only constraint is that the multipliers be nonnegative. Projection onto the nonnegative orthant is just "replace negative entries by zero".

The primal problem of this section is

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with $f_0, \ldots, f_m$ convex. Collect the constraint functions in the vector $F(x) = (f_1(x), \ldots, f_m(x))$.

### A short refresher on Lagrange duality

For a vector of **multipliers** $\lambda = (\lambda_1, \ldots, \lambda_m)$ with every $\lambda_i \ge 0$ (written $\lambda \succeq 0$), the **Lagrangian** is

$$
L(x, \lambda) = f_0(x) + \lambda_1 f_1(x) + \cdots + \lambda_m f_m(x) = f_0(x) + \lambda^T F(x),
$$

and the **dual function** is its infimum over $x$,

$$
g(\lambda) = \inf_x L(x, \lambda).
$$

Two facts from a first course in convex optimization (EE364a) are all we need.

- **Weak duality.** For every feasible $x$ and every $\lambda \succeq 0$, $g(\lambda) \le L(x, \lambda) = f_0(x) + \lambda^T F(x) \le f_0(x)$, because each $\lambda_i f_i(x) \le 0$. So every dual value is a *lower bound* on the optimal value $p^\star$.
- **Strong duality.** If the problem is convex and **Slater's condition** holds (some point $x$ has $f_i(x) < 0$ for every $i$), then the largest lower bound is exact: $\max_{\lambda \succeq 0} g(\lambda) = p^\star$, and the maximum is attained.

The function $g$ is concave, because it is a pointwise infimum of functions that are affine in $\lambda$. So the dual problem

$$
\begin{aligned}
\text{maximize}\quad & g(\lambda)\\
\text{subject to}\quad & \lambda \succeq 0
\end{aligned}
$$

is a convex problem (maximizing a concave function is minimizing the convex function $-g$) over a set whose projection is trivial. The projected subgradient method of Section 2.2, applied to minimizing $-g$ over $\mathbf{R}^m_+$, reads

$$
\lambda^{(k+1)} = \big(\lambda^{(k)} - \alpha_k h\big)_+, \qquad h \in \partial(-g)(\lambda^{(k)}).
$$

What remains is to find a subgradient of $-g$.

### A subgradient of the negative dual function

The slides assume that $f_0$ is strictly convex and define, for $\lambda \succeq 0$,

$$
x^\ast(\lambda) = \operatorname{argmin}_z \big(f_0(z) + \lambda_1 f_1(z) + \cdots + \lambda_m f_m(z)\big),
$$

the minimizer of the Lagrangian. (Strict convexity of $f_0$ makes $L(\cdot, \lambda)$ strictly convex, so the minimizer, when it exists, is unique; we also assume it exists. That holds, for instance, if $f_0$ is strongly convex, that is, grows at least quadratically: each convex $f_i$ is bounded below by an affine function, so $L(\cdot, \lambda)$ is then at least quadratic at infinity and attains its minimum. Mere coercivity of $f_0$ is not enough, because a term $\lambda_i f_i$ with $f_i$ decreasing linearly can cancel linear growth.) Then $g(\lambda) = L(x^\ast(\lambda), \lambda)$.

> **Theorem 2.4 (subgradient of the negative dual function)**
>
> If $x^\ast(\lambda)$ minimizes $L(\cdot, \lambda)$, then $h = -F(x^\ast(\lambda))$, that is $h_i = -f_i(x^\ast(\lambda))$, is a subgradient of $-g$ at $\lambda$.

**Proof.** Write $\bar x = x^\ast(\lambda)$. For any other $\lambda' \succeq 0$, the infimum defining $g(\lambda')$ is at most the value of the Lagrangian at the particular point $\bar x$:

$$
g(\lambda') \le f_0(\bar x) + \lambda'^T F(\bar x) = \underbrace{f_0(\bar x) + \lambda^T F(\bar x)}_{g(\lambda)} + (\lambda' - \lambda)^T F(\bar x).
$$

Multiply by $-1$: $-g(\lambda') \ge -g(\lambda) + \big(-F(\bar x)\big)^T(\lambda' - \lambda)$. This is exactly the subgradient inequality for $-g$ at $\lambda$ with subgradient $-F(\bar x)$. ∎

The proof never used uniqueness of the minimizer: *any* minimizer of the Lagrangian supplies a subgradient. Uniqueness matters for the other half of the method, recovering a primal point, as we will see.

Substituting $h = -F(x^{(k)})$ into the projected update turns "minus a subgradient of $-g$" into "plus the constraint values". The **projected subgradient method for the dual** is:

$$
x^{(k)} = x^\ast(\lambda^{(k)}), \qquad \lambda_i^{(k+1)} = \big(\lambda_i^{(k)} + \alpha_k f_i(x^{(k)})\big)_+, \quad i = 1, \ldots, m.
$$

Each iteration minimizes the Lagrangian at the current prices, then adjusts the prices.

### Prices for resources

The slides give an economic reading. Think of $f_i(x) \le 0$ as "the use of resource $i$ must not exceed its supply", and of $\lambda_i$ as the price charged per unit of resource $i$. The step $x^{(k)} = x^\ast(\lambda^{(k)})$ is a self-interested decision-maker choosing $x$ to minimize cost $f_0(x)$ plus payments $\sum_i \lambda_i f_i(x)$ at the posted prices. Then the price update does three things:

- if resource $i$ is over-used ($f_i(x^{(k)}) > 0$), its price goes up;
- if it is under-used ($f_i(x^{(k)}) < 0$), its price goes down;
- but a price never becomes negative.

This is the logic of a market adjusting prices until supply meets demand, and it is the starting point of **dual decomposition** in Chapter 8, where the minimization of the Lagrangian splits into independent pieces that can be solved in parallel.

The analogy is imperfect. A real market adjusts prices continuously and has no step size. Here a too-large $\alpha_k$ makes prices overshoot and oscillate, and a too-small one makes them crawl. And nothing guarantees that the decisions $x^{(k)}$ respect the supplies at any finite $k$.

### What converges, and what does not

The slides list two properties.

- The dual values $g(\lambda^{(k)})$ converge to $p^\star$ (under strong duality, with appropriate step sizes and bounded subgradients). Because the method is not a descent method, what Theorem 2.3 actually gives, applied to $-g$ on $\mathbf{R}^m_+$, is convergence of the *best* dual value $\max_{i \le k} g(\lambda^{(i)})$, with the bound $G$ required to hold for the vectors $F(x^{(i)})$ that occur. In the certificate below, use the best lower bound found so far.
- The primal iterates $x^{(k)}$ are generally *not* feasible, but they *become feasible in the limit*. Sometimes a feasible, slightly suboptimal point $\tilde x^{(k)}$ can be constructed from $x^{(k)}$.

Why should infeasible points become feasible? Here is a sketch under extra assumptions that go beyond the slides. Suppose the dual iterates themselves converge to a dual optimal $\lambda^\star$, and that $x^\ast(\cdot)$ is continuous (true, for example, when $f_0$ is strongly convex and the $f_i$ are smooth). Then $x^{(k)} = x^\ast(\lambda^{(k)}) \to x^\ast(\lambda^\star)$. Under strong duality with a strictly convex $f_0$, the minimizer of $L(\cdot, \lambda^\star)$ is the primal optimal point $x^\star$, which is feasible. This is where strict convexity earns its keep: for a linear program the Lagrangian $L(\cdot, \lambda^\star)$ is typically minimized by a whole face of points, most of them infeasible, and $x^\ast(\lambda)$ jumps around discontinuously (Exercise 10).

The most useful by-product is a running **certificate of suboptimality**. If $\tilde x$ is any feasible point, weak duality gives

$$
g(\lambda^{(k)}) \le p^\star \le f_0(\tilde x).
$$

The width of the interval, $f_0(\tilde x) - g(\lambda^{(k)})$, bounds how far $\tilde x$ is from optimal, even though $p^\star$ itself is unknown.

### Example: a quadratic over the unit box

The slides' example minimizes a strictly convex quadratic over the unit box,

$$
\begin{aligned}
\text{minimize}\quad & \tfrac12 x^T P x - q^T x\\
\text{subject to}\quad & x_i^2 \le 1, \quad i = 1, \ldots, n,
\end{aligned}
$$

with $P$ symmetric positive definite ($P \succ 0$). Writing the constraints as $f_i(x) = x_i^2 - 1 \le 0$ (rather than as the box itself) is a deliberate modelling choice: it makes the Lagrangian a quadratic. Indeed,

$$
L(x, \lambda) = \tfrac12 x^T P x - q^T x + \sum_{i=1}^n \lambda_i(x_i^2 - 1) = \tfrac12 x^T\big(P + \operatorname{diag}(2\lambda)\big)x - q^T x - \mathbf 1^T\lambda ,
$$

where $\operatorname{diag}(2\lambda)$ is the diagonal matrix with entries $2\lambda_i$ and $\mathbf 1$ is the all-ones vector. For $\lambda \succeq 0$ the matrix $P + \operatorname{diag}(2\lambda)$ is positive definite, so setting the gradient $\big(P + \operatorname{diag}(2\lambda)\big)x - q$ to zero gives the unique minimizer and the dual function:

$$
x^\ast(\lambda) = \big(P + \operatorname{diag}(2\lambda)\big)^{-1}q, \qquad g(\lambda) = -\tfrac12 q^T\big(P + \operatorname{diag}(2\lambda)\big)^{-1}q - \mathbf 1^T\lambda .
$$

(For the second formula, substitute $x^\ast$ into $L$: $\tfrac12 x^{\ast T}q - q^Tx^\ast = -\tfrac12 q^Tx^\ast$.) The dual method is

$$
x^{(k)} = \big(P + \operatorname{diag}(2\lambda^{(k)})\big)^{-1}q, \qquad \lambda_i^{(k+1)} = \Big(\lambda_i^{(k)} + \alpha_k\big((x_i^{(k)})^2 - 1\big)\Big)_+ .
$$

A natural nearby feasible point is the projection of $x^{(k)}$ onto the box: $\tilde x^{(k)}$ is obtained by clipping each coordinate of $x^{(k)}$ to $[-1, 1]$. The course runs an instance with $n = 50$ and fixed step $\alpha = 0.1$, where $f^\star \approx -5.3$, and plots the lower bounds $g(\lambda^{(k)})$ and the upper bounds $f_0(\tilde x^{(k)})$ against $k$ over 40 iterations (Constrained-problems slides, pages 9 to 10).

> **Worked example 2.3: dual prices for a two-variable box QP**
>
> Take $n = 2$, $P = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, $q = (4, 1)$, fixed step $\alpha = 0.5$, and $\lambda^{(1)} = (0, 0)$.
>
> *The answer, for reference.* The unconstrained minimizer is $P^{-1}q = \tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}(4, 1) = (7/3, -2/3)$, which violates $x_1^2 \le 1$. Guess that only that constraint is active, so $x_1 = 1$; minimizing over $x_2$ the function $\tfrac12(2 + 2x_2 + 2x_2^2) - 4 - x_2 = x_2^2 - 3$ gives $x_2 = 0$. Thus $x^\star = (1, 0)$ and $p^\star = -3$. The multiplier follows from $Px^\star - q + 2\lambda_1x_1^\star e_1 = 0$: $(2, 1) - (4, 1) + (2\lambda_1, 0) = 0$, so $\lambda^\star = (1, 0)$.
>
> *Iteration 1.* At $\lambda = 0$, $x^{(1)} = (7/3, -2/3) \approx (2.3333, -0.6667)$. The constraint values are $(x_1^2 - 1, x_2^2 - 1) = (40/9, -5/9) \approx (4.4444, -0.5556)$. The dual value is $g = -\tfrac12 q^Tx^{(1)} = -\tfrac12(28/3 - 2/3) = -13/3 \approx -4.3333$, a lower bound. Clipping gives $\tilde x^{(1)} = (1, -2/3)$ with $f_0(\tilde x^{(1)}) = -23/9 \approx -2.5556$, an upper bound. So $-4.3333 \le p^\star \le -2.5556$. Prices: $\lambda_1^{(2)} = (0 + 0.5\cdot 40/9)_+ = 20/9 \approx 2.2222$ and $\lambda_2^{(2)} = (0 - 0.5\cdot 5/9)_+ = 0$.
>
> *Iteration 2.* Now $P + \operatorname{diag}(2\lambda) = \begin{bmatrix} 58/9 & 1\\ 1 & 2\end{bmatrix}$, with determinant $116/9 - 1 = 107/9$. Solving gives $x^{(2)} = (63/107, 22/107) \approx (0.5888, 0.2056)$, which is feasible. The dual value is $-\tfrac12(4\cdot 63 + 22)/107 - 20/9 = -137/107 - 20/9 \approx -3.5026$, and $f_0(x^{(2)}) \approx -2.0507$.
>
> Iterations 3 onwards are the same computation; the table below lists them.

The run of Worked example 2.3, with values rounded to four places:

| $k$ | $\lambda_1^{(k)}$ | $x^{(k)}$ | $g(\lambda^{(k)})$ | $f_0(\tilde x^{(k)})$ |
|---|---|---|---|---|
| 1 | 0 | (2.3333, −0.6667) | −4.3333 | −2.5556 |
| 2 | 2.2222 | (0.5888, 0.2056) | −3.5026 | −2.0507 |
| 3 | 1.8956 | (0.6615, 0.1693) | −3.3032 | −2.2370 |
| 4 | 1.6143 | (0.7402, 0.1299) | −3.1596 | −2.4297 |
| 5 | 1.3883 | (0.8184, 0.0908) | −3.0705 | −2.6121 |
| 6 | 1.2232 | (0.8869, 0.0566) | −3.0252 | −2.7642 |
| 10 | 1.0112 | (0.9936, 0.0032) | −3.0001 | −2.9872 |
| 15 | 1.0002 | (0.9999, 0.0000) | −3.0000 | −2.9998 |

Throughout, $\lambda_2^{(k)} = 0$. By $k = 6$ the certificate says $-3.0252 \le p^\star \le -2.7642$; by $k = 15$ the interval has width about $0.0002$.

Read the table with the price story in mind. The first decision, made at zero prices, overuses resource 1 badly ($x_1^2 = 5.44$ against a supply of 1). The price jumps to $2.22$, well above its equilibrium value $\lambda_1^\star = 1$, and the next decision underuses the resource ($x_1 \approx 0.59$). From then on the price falls step by step and $x_1$ creeps up towards 1 from inside. In this instance the primal iterates happen to be feasible from $k = 2$ on because the price overshot; with a larger step (try $\alpha = 1$ in the verification script) they cross back and forth. The guarantee is only that they become feasible *in the limit*.

The figure plots both bounds against $k$. The lower curve rises monotonically here (that is a property of this instance, not a theorem) and the upper curve, after one bad jump at $k = 2$, falls; both squeeze the dashed line $p^\star = -3$.

<!-- visual:f2-2 -->

## 2.5 A subgradient method that handles inequality constraints directly

### Optimality steps and feasibility steps

The dual method needs the minimizer of the Lagrangian at every step, which may be expensive or, without strict convexity, ill-defined. The third repair stays in the primal space, needs only subgradients, and does not project at all. For the problem

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with all $f_i : \mathbf{R}^n \to \mathbf{R}$ convex, the slides keep the plain update $x^{(k+1)} = x^{(k)} - \alpha_k g^{(k)}$ but choose the subgradient according to feasibility:

$$
g^{(k)} \in \begin{cases} \partial f_0(x^{(k)}) & \text{if } f_i(x^{(k)}) \le 0 \text{ for all } i \quad\text{(optimality step)},\\ \partial f_j(x^{(k)}) & \text{if } f_j(x^{(k)}) > 0 \text{ for some } j \quad\text{(feasibility step)}. \end{cases}
$$

If several constraints are violated, any one of them may be chosen; a common choice is the most violated. The record value now runs over feasible iterates only:

$$
f_{\text{best}}^{(k)} = \min\{f_0(x^{(i)}) : x^{(i)} \text{ feasible}, \ 1 \le i \le k\}.
$$

(It is $+\infty$ until the first feasible iterate appears.)

Why should a step along $-\partial f_j$ help? If $f_j(x) > 0$ and $g \in \partial f_j(x)$, the subgradient inequality says that every point $z$ with $g^T(z - x) > 0$ has $f_j(z) \ge f_j(x) + g^T(z - x) > 0$; all those points violate constraint $j$. The whole feasible set therefore lies in the halfspace $\{z : g^T(z - x) \le 0\}$, and, more sharply, in $\{z : f_j(x) + g^T(z - x) \le 0\}$. Stepping along $-g$ moves towards that halfspace. Similarly, at a feasible point the halfspace $\{z : g_0^T(z - x) \le 0\}$ with $g_0 \in \partial f_0(x)$ contains every point with a better objective value. These halfspaces are the "feasibility cuts" and "objective cuts" that the localization methods of Chapter 6 and the ellipsoid method of Chapter 7 exploit much more aggressively.

### Polyak's step for feasibility

Chapter 1 met Polyak's step size $\alpha_k = (f(x^{(k)}) - f^\star)/\|g^{(k)}\|_2^2$, which minimizes the right-hand side of the basic inequality but needs the optimal value $f^\star$. For a constraint, the target value *is* known: we want $f_j$ to be $0$ (or less). So in a feasibility step it is natural to use

$$
\alpha_k = \frac{f_j(x^{(k)})}{\|g^{(k)}\|_2^2}.
$$

Geometrically, this step lands exactly on the boundary of the halfspace $\{z : f_j(x^{(k)}) + g^{(k)T}(z - x^{(k)}) \le 0\}$: it is the projection of $x^{(k)}$ onto the linearization of the violated constraint. For an affine constraint $a^Tx \le b$ it is the exact projection onto $\{x : a^Tx \le b\}$ (compare the halfspace row of the table in Section 2.2). The slides' LP experiment uses exactly this combination: $\alpha_k = 1/k$ for optimality steps and Polyak's step for feasibility steps.

### Convergence

> **Theorem 2.5 (convergence of the constrained subgradient method)**
>
> Assume an optimal point $x^\star$ exists, Slater's condition holds, $\|g^{(k)}\|_2 \le G$ for all $k$, and $\|x^{(1)} - x^\star\|_2 \le R$. If the step sizes satisfy $\alpha_k > 0$, $\alpha_k \to 0$ and $\sum_k \alpha_k = \infty$, then $f_{\text{best}}^{(k)} \to f^\star$.

This is the "typical result" on the slides. The slides do not prove it, so here is a complete proof. It is a little more delicate than Theorem 2.3, because the iterates wander in and out of the feasible set, and an infeasible iterate can have an objective value *below* $f^\star$. We cannot compare with $x^\star$ directly. Instead we compare with a strictly feasible point near $x^\star$.

**Proof.** We argue by contradiction. Suppose that for some $\varepsilon > 0$, no feasible iterate ever has $f_0(x^{(k)}) \le f^\star + \varepsilon$. (This includes the possibility that no iterate is ever feasible.)

*Step 1: a strictly feasible comparison point.* By Slater's condition there is $x_s$ with $f_i(x_s) < 0$ for all $i$; let $\eta = \min_i(-f_i(x_s)) > 0$. For $\theta \in (0, 1]$ set $\tilde x = (1 - \theta)x^\star + \theta x_s$. By convexity, for each constraint $f_i(\tilde x) \le (1 - \theta)f_i(x^\star) + \theta f_i(x_s) \le 0 - \theta\eta$, so $\tilde x$ is strictly feasible with margin $\theta\eta$. Also $f_0(\tilde x) \le (1 - \theta)f^\star + \theta f_0(x_s) = f^\star + \theta(f_0(x_s) - f^\star)$. Choose $\theta$ small enough that $\theta(f_0(x_s) - f^\star) \le \varepsilon/2$ (any $\theta \in (0, 1]$ works if $f_0(x_s) = f^\star$). Then $f_0(\tilde x) \le f^\star + \varepsilon/2$.

*Step 2: every step makes progress towards $\tilde x$.* Consider the quantity $g^{(k)T}(x^{(k)} - \tilde x)$.

- If $x^{(k)}$ is feasible, $g^{(k)} \in \partial f_0(x^{(k)})$, and by our assumption $f_0(x^{(k)}) > f^\star + \varepsilon$. The subgradient inequality gives $g^{(k)T}(x^{(k)} - \tilde x) \ge f_0(x^{(k)}) - f_0(\tilde x) > (f^\star + \varepsilon) - (f^\star + \varepsilon/2) = \varepsilon/2$.
- If $x^{(k)}$ is infeasible with $f_j(x^{(k)}) > 0$, then $g^{(k)} \in \partial f_j(x^{(k)})$ and $g^{(k)T}(x^{(k)} - \tilde x) \ge f_j(x^{(k)}) - f_j(\tilde x) > 0 + \theta\eta$.

So with $\delta = \min(\varepsilon/2, \theta\eta) > 0$, every step has $g^{(k)T}(x^{(k)} - \tilde x) \ge \delta$.

*Step 3: the distance argument.* Expanding as before,

$$
\|x^{(k+1)} - \tilde x\|_2^2 = \|x^{(k)} - \tilde x\|_2^2 - 2\alpha_k g^{(k)T}(x^{(k)} - \tilde x) + \alpha_k^2\|g^{(k)}\|_2^2 \le \|x^{(k)} - \tilde x\|_2^2 - 2\alpha_k\delta + \alpha_k^2G^2 .
$$

Summing from $1$ to $k$ and using $\|x^{(k+1)} - \tilde x\|_2^2 \ge 0$:

$$
2\delta\sum_{i=1}^k \alpha_i \le \tilde R^2 + G^2\sum_{i=1}^k \alpha_i^2, \qquad\text{where } \tilde R = \|x^{(1)} - \tilde x\|_2 \le R + \theta\|x_s - x^\star\|_2 .
$$

Divide by $\sum_{i \le k}\alpha_i$:

$$
2\delta \le \frac{\tilde R^2}{\sum_{i=1}^k\alpha_i} + G^2\,\frac{\sum_{i=1}^k\alpha_i^2}{\sum_{i=1}^k\alpha_i}.
$$

As $k \to \infty$ the first term tends to $0$ because $\sum\alpha_i = \infty$, and the second tends to $0$ by the lemma of Exercise 7 (which uses $\alpha_k \to 0$). The right side tends to $0$ while the left side is the fixed positive number $2\delta$, a contradiction.

*Conclusion.* So for every $\varepsilon > 0$ some feasible iterate has $f_0 \le f^\star + \varepsilon$. Since $f_{\text{best}}^{(k)}$ is nonincreasing in $k$ and never below $f^\star$ (it is the value of a feasible point), it converges to $f^\star$. ∎

Where was Slater's condition used? In Step 2, infeasible iterates make progress towards $\tilde x$ only because $\tilde x$ satisfies each constraint with a strict margin $\theta\eta$. Comparing with $x^\star$ itself, which may sit on the boundary with $f_j(x^\star) = 0$, would give only $g^{(k)T}(x^{(k)} - x^\star) > 0$, a progress guarantee that could shrink to nothing.

A caution about what the theorem covers. Its hypothesis is a step-size sequence $\alpha_k \to 0$ fixed in advance. Polyak's feasibility step above is *not* of that form (its length $f_j(x^{(k)})/\|g^{(k)}\|_2^2$ is dictated by the violation), so Worked example 2.4 and the slides' LP experiment, which use it, are illustrations of the method rather than instances of Theorem 2.5. The same expansion does show that a Polyak feasibility step never moves farther from the strictly feasible point $\tilde x$: with $\alpha = f_j/\|g\|_2^2$ and $g^T(x - \tilde x) \ge f_j(x) - f_j(\tilde x) \ge f_j(x)$, we get $\|x^+ - \tilde x\|_2^2 \le \|x - \tilde x\|_2^2 - 2\alpha f_j + \alpha f_j = \|x - \tilde x\|_2^2 - \alpha f_j(x)$. We do not prove convergence for the mixed rule.

The theorem says nothing about how often feasible iterates occur, and the rate is no better than for the unconstrained method. Also, the hypothesis $\|g^{(k)}\|_2 \le G$ covers the subgradients of the constraint functions as well as those of the objective.

### A worked example in the plane

> **Worked example 2.4: alternating optimality and feasibility steps**
>
> Minimize $f_0(x) = |x_1 - 2| + |x_2 - 2|$ subject to $f_1(x) = x_1 + 2x_2 - 2 \le 0$. Use $\alpha_k = 1/k$ for optimality steps and Polyak's step $f_1(x)/\|(1, 2)\|_2^2 = f_1(x)/5$ for feasibility steps, from $x^{(1)} = (0, 0)$.
>
> *The answer.* On the feasible side, with $x_1 \le 2$ and $x_2 \le 2$, the objective is $4 - x_1 - x_2$, so we want $x_1 + x_2$ as large as possible subject to $x_1 + 2x_2 \le 2$, with $x_1 \le 2$. That gives $x^\star = (2, 0)$ and $f^\star = 2$. (If $x_2 = -t < 0$, then $f_0 \ge 2 + t$, so it does not help to go below the axis.)
>
> *$k = 1$.* $f_1(0, 0) = -2 \le 0$: feasible, $f_0 = 4$, so $f_{\text{best}}^{(1)} = 4$. Optimality step with $g = (-1, -1)$ and $\alpha_1 = 1$: $x^{(2)} = (1, 1)$.
>
> *$k = 2$.* $f_1(1, 1) = 1 > 0$: infeasible (even though $f_0(1, 1) = 2 = f^\star$, which does *not* count). Feasibility step with $g = (1, 2)$ and Polyak step $1/5$: $x^{(3)} = (1, 1) - \tfrac15(1, 2) = (4/5, 3/5)$.
>
> *$k = 3$.* $f_1 = 4/5 + 6/5 - 2 = 0$: feasible, on the boundary. $f_0 = 6/5 + 7/5 = 13/5 = 2.6$, so $f_{\text{best}}^{(3)} = 2.6$. Optimality step with $\alpha_3 = 1/3$: $x^{(4)} = (4/5 + 1/3,\ 3/5 + 1/3) = (17/15, 14/15)$.
>
> *$k = 4$.* $f_1 = 17/15 + 28/15 - 2 = 1$: infeasible. Polyak step $1/5$: $x^{(5)} = (17/15 - 3/15,\ 14/15 - 6/15) = (14/15, 8/15)$.
>
> *$k = 5$.* Feasible (on the boundary), $f_0 = 16/15 + 22/15 = 38/15 \approx 2.5333$, the new best. Optimality step with $\alpha_5 = 1/5$ gives $(17/15, 11/15)$, where $f_1 = 3/5$; the Polyak step $3/25$ brings the iterate back to the boundary at $x^{(7)} = (76/75, 37/75)$, with $f_0 = 187/75 \approx 2.4933$.
>
> The pattern is clear. Each optimality step jumps off the boundary along $(1, 1)$, and the following feasibility step projects back onto the line $x_1 + 2x_2 = 2$. Running on, $f_{\text{best}}^{(k)} - f^\star$ is about $0.4648$ at $k = 10$, $0.2145$ at $k = 100$, $1.0 \times 10^{-4}$ at $k = 1000$ and $2.4 \times 10^{-8}$ at $k = 10000$.

The pairs of steps have a neat net effect, which Exercise 11 asks you to verify. Starting from a boundary point, an optimality step of length $\alpha$ followed by a Polyak feasibility step moves the iterate *along* the boundary by $\alpha(2/5, -1/5)$, the component of $(1, 1)$ along the line. The method is doing a projected subgradient method on the boundary line, one zigzag at a time. The figure shows the zigzag path, the constraint line and the level sets of $f_0$, with the record value on a logarithmic inset.

<!-- visual:f2-3 -->

### The course's LP experiment

The slides' illustration is an inequality-form linear program,

$$
\begin{aligned}
\text{minimize}\quad & c^T x\\
\text{subject to}\quad & a_i^T x \le b_i, \quad i = 1, \ldots, m,
\end{aligned}
$$

with $n = 20$ variables, $m = 200$ inequalities and $f^\star \approx -3.4$. For an LP every subgradient is explicit: an optimality step uses $g = c$, and a feasibility step for a violated row $j$ uses $g = a_j$ with Polyak step $(a_j^T x - b_j)/\|a_j\|_2^2$. The slides use $\alpha_k = 1/k$ for the optimality steps and plot $f_{\text{best}}^{(k)} - f^\star$ on a logarithmic axis, from $10^{1}$ down to $10^{-2}$, over 2500 iterations (Constrained-problems slides, page 13). The same LP returns in Section 2.7 as a test for the primal-dual method.

### Application: a constrained group lasso

Exercise 3.17 of the course applies the method to a regression problem with grouped variables and nonnegativity constraints on fitted values:

$$
\begin{aligned}
\text{minimize}\quad & \tfrac12\Big\|b - \sum_{j=1}^J A_jx_j\Big\|_2^2 + \lambda\sum_{j=1}^J\|x_j\|_2\\
\text{subject to}\quad & A_jx_j \succeq 0, \quad j = 1, \ldots, J,
\end{aligned}
$$

with variables $x_1, \ldots, x_J \in \mathbf{R}^n$ (here $\lambda > 0$ is a regularization weight, not a multiplier). The penalty $\sum_j\|x_j\|_2$ encourages entire blocks $x_j$ to be zero. Writing $r = b - \sum_l A_lx_l$ for the residual, a subgradient of the objective has block $j$ equal to

$$
-A_j^T r + \lambda s_j, \qquad s_j = \begin{cases} x_j/\|x_j\|_2 & x_j \ne 0,\\ 0 & x_j = 0,\end{cases}
$$

where at $x_j = 0$ any $s_j$ with $\|s_j\|_2 \le 1$ would do. Each scalar constraint $-(A_jx_j)_i \le 0$ is linear; if it is violated, a feasibility step uses the subgradient that equals $-\tilde a_{j,i}$ in block $j$ (where $\tilde a_{j,i}^T$ is row $i$ of $A_j$) and zero in the other blocks. The exercise asks you to plot both the objective and the maximal constraint violation, because a constrained subgradient method must be judged on both.

## 2.6 The primal-dual subgradient method: equality constraints

### Updating the point and the prices together

Each method so far has a weak spot. The projected method needs a cheap projection. The dual method needs to minimize the Lagrangian exactly at every step, and its primal iterates are only feasible in the limit. The constrained method of Section 2.5 handles the constraints one at a time and pays no attention to multipliers at all. The lecture "Primal-Dual Subgradient Method" combines the ingredients differently. It updates the primal variable $x$ and the dual variable together, each with a single subgradient-type step, and the slides state that both converge to primal-dual optimal values. No inner minimization and no projection onto the feasible set are needed.

The slides treat the general problem

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x) \le 0, \quad i = 1, \ldots, m,\\
& Ax = b,
\end{aligned}
$$

with $f_i : \mathbf{R}^n \to \mathbf{R}$ convex, in two halves: first equality constraints alone, then inequality constraints alone. We follow the same order.

### The augmented problem

Start with

$$
\begin{aligned}
\text{minimize}\quad & f(x)\\
\text{subject to}\quad & Ax = b ,
\end{aligned}
$$

with $f$ convex and optimal value $p^\star$. The slides do not attack it directly. They work instead with the **augmented problem**

$$
\begin{aligned}
\text{minimize}\quad & f(x) + (\rho/2)\|Ax - b\|_2^2\\
\text{subject to}\quad & Ax = b ,
\end{aligned}
$$

where $\rho > 0$ is a fixed parameter. The two problems are equivalent: they have the same feasible set, and on that set the added term is zero, so they have the same objective values, the same optimal points and the same $p^\star$. Why add a term that is zero wherever it matters? Because it is *not* zero at infeasible points, and the primal-dual method spends its whole life at infeasible points. The penalty term pulls an infeasible iterate back towards $Ax = b$ even when the current multiplier estimate is wrong. We will see the precise sense in which this helps when we prove convergence, and Exercise 15 shows the method failing without it.

### The augmented Lagrangian and the optimality conditions

The Lagrangian of the augmented problem is the **augmented Lagrangian**

$$
L(x, \nu) = f(x) + \nu^T(Ax - b) + (\rho/2)\|Ax - b\|_2^2 ,
$$

with multiplier $\nu \in \mathbf{R}^m$ (no sign restriction, because the constraints are equalities). The slides state that $(x, \nu)$ is primal-dual optimal if and only if

$$
\begin{aligned}
0 &\in \partial_x L(x, \nu) = \partial f(x) + A^T\nu + \rho A^T(Ax - b),\\
0 &= -\nabla_\nu L(x, \nu) = b - Ax .
\end{aligned}
$$

Here $\partial_x L$ is the subdifferential of $L$ with respect to $x$ with $\nu$ held fixed, and $\nabla_\nu L = Ax - b$ is the gradient with respect to $\nu$ (the Lagrangian is linear in $\nu$, hence differentiable). The second condition is primal feasibility. Given feasibility, the term $\rho A^T(Ax - b)$ in the first condition vanishes and what remains, $0 \in \partial f(x) + A^T\nu$, is the ordinary optimality condition of the original problem: $x$ minimizes $f(x) + \nu^T(Ax - b)$. So the optimality conditions for the augmented and for the original problem coincide, and the optimal multipliers are the same (Exercise 14 asks for the details). We assume such a pair $(x^\star, \nu^\star)$ exists; for linear equality constraints and a convex $f$ that is finite everywhere this holds as soon as the problem has an optimal point.

### The KKT operator

Stack the two variables into $z = (x, \nu) \in \mathbf{R}^{n + m}$, and define the set-valued map

$$
T(x, \nu) = \begin{bmatrix} \partial_x L(x, \nu)\\ -\nabla_\nu L(x, \nu)\end{bmatrix} = \begin{bmatrix} \partial f(x) + A^T\nu + \rho A^T(Ax - b)\\ b - Ax\end{bmatrix}.
$$

"Set-valued" means that $T(z)$ is a set of vectors (because $\partial f(x)$ is a set); an element of $T(z)$ is any vector obtained by choosing one $g \in \partial f(x)$. The optimality conditions say exactly that $0 \in T(z)$. The slides call $T$ the **KKT operator** and note that it is a **monotone operator**, a notion that Chapters 9 and 10 develop at length. Monotone means:

$$
(u - u')^T(z - z') \ge 0 \qquad\text{for all } z, z' \text{ and all } u \in T(z),\ u' \in T(z').
$$

For a function of one variable this says that the graph of $T$ never goes downhill, like the derivative of a convex function. We can check it here directly.

> **Theorem 2.6 (the KKT operator of the augmented problem is monotone)**
>
> For any $z = (x, \nu)$, $z' = (x', \nu')$ and any $u \in T(z)$, $u' \in T(z')$, we have $(u - u')^T(z - z') \ge \rho\|A(x - x')\|_2^2 \ge 0$.

**Proof.** Write $u = (g + A^T\nu + \rho A^T(Ax - b),\ b - Ax)$ with $g \in \partial f(x)$, and similarly $u'$ with $g' \in \partial f(x')$. Put $\Delta x = x - x'$ and $\Delta\nu = \nu - \nu'$. Then

$$
(u - u')^T(z - z') = (g - g')^T\Delta x + (A^T\Delta\nu)^T\Delta x + \rho(A\Delta x)^T(A\Delta x) - (A\Delta x)^T\Delta\nu .
$$

The second and fourth terms are both equal to $\Delta\nu^TA\Delta x$ and cancel. The first term is nonnegative: adding the subgradient inequalities $f(x') \ge f(x) + g^T(x' - x)$ and $f(x) \ge f(x') + g'^T(x - x')$ gives $0 \ge -(g - g')^T(x - x')$. What remains is at least $\rho\|A\Delta x\|_2^2$. ∎

The cancelling cross terms are the signature of a saddle-point problem: the "descend in $x$, ascend in $\nu$" structure produces a skew-symmetric coupling that contributes nothing to monotonicity. The positive term $\rho\|A\Delta x\|_2^2$ is the gift of the augmentation.

### The method

The **primal-dual subgradient method** is simply the subgradient iteration applied to $T$:

$$
z^{(k+1)} = z^{(k)} - \alpha_k T^{(k)}, \qquad T^{(k)} \in T(z^{(k)}),
$$

with step length $\alpha_k > 0$. Written out in the two blocks,

$$
\begin{aligned}
x^{(k+1)} &= x^{(k)} - \alpha_k\big(g^{(k)} + A^T\nu^{(k)} + \rho A^T(Ax^{(k)} - b)\big), \qquad g^{(k)} \in \partial f(x^{(k)}),\\
\nu^{(k+1)} &= \nu^{(k)} + \alpha_k(Ax^{(k)} - b).
\end{aligned}
$$

The $x$-update is a subgradient step on the augmented Lagrangian at the current price $\nu^{(k)}$: one step towards the minimizer that the dual method of Section 2.4 would have computed exactly. The $\nu$-update is a gradient *ascent* step on the same function, the price adjustment of Section 2.4 again: a positive residual $(Ax - b)_i$ raises $\nu_i$, which penalizes that residual more in the next $x$-step.

### Convergence

The slides state the following result.

> **Theorem 2.7 (convergence of the primal-dual subgradient method)**
>
> With step size $\alpha_k = \gamma_k/\|T^{(k)}\|_2$, where $\gamma_k > 0$, $\sum_k\gamma_k = \infty$ and $\sum_k\gamma_k^2 < \infty$, the iterates satisfy $f(x^{(k)}) \to p^\star$ and $Ax^{(k)} - b \to 0$.

The normalization by $\|T^{(k)}\|_2$ means that each step moves $z$ by exactly $\gamma_k$; the conditions on $\gamma_k$ (for example $\gamma_k = 1/k$) say that the total distance travelled is unlimited but the sum of squared step lengths is finite. If $T^{(k)} = 0$ for some $k$, then $0 \in T(z^{(k)})$ and $z^{(k)}$ is already optimal; we stop.

The heart of the proof is an inequality that plays the role of the subgradient inequality in Theorem 2.3. We prove it, and use it to prove Theorem 2.7 in two stages: first along a subsequence, then for the whole sequence.

> **Theorem 2.8 (key inequality)**
>
> Let $z^\star = (x^\star, \nu^\star)$ satisfy the optimality conditions. For every $z = (x, \nu)$ and every $u \in T(z)$, with $r = Ax - b$, we have $u^T(z - z^\star) \ge \big(f(x) + \nu^{\star T}r - p^\star\big) + \rho\|r\|_2^2$, and both terms on the right are nonnegative.

**Proof.** Write $u = (g + A^T\nu + \rho A^Tr,\ -r)$ with $g \in \partial f(x)$. Because $Ax^\star = b$, we have $A(x - x^\star) = r$. Hence

$$
u^T(z - z^\star) = g^T(x - x^\star) + \nu^Tr + \rho\|r\|_2^2 - r^T(\nu - \nu^\star) = g^T(x - x^\star) + \rho\|r\|_2^2 + \nu^{\star T}r .
$$

The subgradient inequality gives $g^T(x - x^\star) \ge f(x) - f(x^\star) = f(x) - p^\star$, which yields the displayed bound. The term $\rho\|r\|_2^2$ is clearly nonnegative. For the other term, recall that $x^\star$ minimizes the convex function $f(x) + \nu^{\star T}(Ax - b)$ (the optimality condition $0 \in \partial f(x^\star) + A^T\nu^\star$), whose minimum value is $f(x^\star) = p^\star$. So $f(x) + \nu^{\star T}r \ge p^\star$ for every $x$. ∎

Now the consequences. Write $d_k = \|z^{(k)} - z^\star\|_2$ and $q_k = T^{(k)T}(z^{(k)} - z^\star) \ge 0$. Expanding the square exactly as in Theorem 2.3, with $\alpha_k\|T^{(k)}\|_2 = \gamma_k$:

$$
d_{k+1}^2 = d_k^2 - 2\frac{\gamma_k}{\|T^{(k)}\|_2}\,q_k + \gamma_k^2 .
$$

- *The iterates stay bounded.* Since $q_k \ge 0$, $d_{k+1}^2 \le d_k^2 + \gamma_k^2$, so $d_k^2 \le d_1^2 + \sum_i\gamma_i^2$ for all $k$. The iterates remain in a fixed ball around $z^\star$.
- *The progress terms cannot stay large.* On that bounded ball the subgradients of the convex function $f$ are bounded, so $\|T^{(k)}\|_2 \le M$ for some constant $M$. Summing the identity gives $\sum_{i \le k}(2\gamma_i/M)\,q_i \le d_1^2 + \sum_i\gamma_i^2 < \infty$. If $q_i \ge c > 0$ held for all large $i$, the left side would diverge because $\sum\gamma_i = \infty$. Hence $\liminf_k q_k = 0$.
- *What that means.* Along a subsequence $q_k \to 0$. Because $q_k$ dominates the sum of the two nonnegative terms of Theorem 2.8, both tend to zero along that subsequence: $\|Ax^{(k)} - b\|_2 \to 0$ and $f(x^{(k)}) + \nu^{\star T}r^{(k)} - p^\star \to 0$, hence also $f(x^{(k)}) \to p^\star$.

So far the method gets arbitrarily close to feasibility and optimality infinitely often, while never drifting off. One more argument upgrades "along a subsequence" to the whole sequence, which is the course's statement.

- *From a subsequence to the whole sequence.* Let $\varphi(x) = \big(f(x) + \nu^{\star T}(Ax - b) - p^\star\big) + \rho\|Ax - b\|_2^2$. It is nonnegative, continuous, and Lipschitz on the bounded region containing the iterates (a finite convex function is locally Lipschitz), say with constant $L$. By Theorem 2.8, $q_k \ge \varphi(x^{(k)})$, so $\liminf_k \varphi(x^{(k)}) = 0$ as well. Suppose $\varphi(x^{(k)}) \ge 2\varepsilon$ for infinitely many $k$. Then we can pick infinitely many disjoint index blocks $s \le i < t$ with $\varphi(x^{(s)}) \ge 2\varepsilon$, $\varphi(x^{(t)}) \le \varepsilon$ and $\varphi(x^{(i)}) > \varepsilon$ for $s \le i < t$ (take $s$, then the first later $t$ at which $\varphi \le \varepsilon$, then continue after $t$). Each step moves $z$ by exactly $\gamma_i$, so $\varepsilon \le \varphi(x^{(s)}) - \varphi(x^{(t)}) \le L\|x^{(s)} - x^{(t)}\|_2 \le L\sum_{i=s}^{t-1}\gamma_i$. On the block, $q_i \ge \varphi(x^{(i)}) > \varepsilon$, hence $\sum_{i=s}^{t-1}(2\gamma_i/M)\,q_i \ge 2\varepsilon^2/(LM)$. Infinitely many blocks would make $\sum_i(2\gamma_i/M)\,q_i$ infinite, contradicting the finite bound above. So $\varphi(x^{(k)}) \to 0$. Since $\rho > 0$ this gives $\|Ax^{(k)} - b\|_2 \to 0$, and then $f(x^{(k)}) - p^\star \to 0$ as well, because $\nu^{\star T}(Ax^{(k)} - b) \to 0$. This is Theorem 2.7 in full.

Look at where $\rho$ entered. Without the augmentation, Theorem 2.8 would give only $q_k \ge f(x) + \nu^{\star T}r - p^\star$. For a linear objective $f(x) = c^Tx$ this lower bound is identically zero: the optimality condition $c + A^T\nu^\star = 0$ makes $c^Tx + \nu^{\star T}(Ax - b) - c^Tx^\star = (c + A^T\nu^\star)^T(x - x^\star) = 0$. The analysis then guarantees no progress at all, and Exercise 15 shows that the iteration genuinely spirals outwards. The term $\rho\|r\|_2^2$ is what forces feasibility.

> **Worked example 2.5: primal-dual steps on a small equality-constrained problem**
>
> Minimize $f(x) = |x_1| + 2|x_2|$ subject to $x_1 + x_2 = 1$, so $A = \begin{bmatrix} 1 & 1\end{bmatrix}$, $b = 1$. Take $\rho = 1$.
>
> *The answer.* For feasible $x$, $|x_1| + 2|x_2| \ge |x_1| + |x_2| \ge x_1 + x_2 = 1$, with equality only at $x^\star = (1, 0)$, so $p^\star = 1$. The multiplier: the first component of $0 \in \partial f(x^\star) + \nu(1, 1)$ is $0 = 1 + \nu$ (since $x_1^\star > 0$), so $\nu^\star = -1$; the second, $0 \in 2[-1, 1] - 1$, holds.
>
> *Three steps with a constant step $\alpha = 1/4$, from $z^{(1)} = (0, 0, 0)$.* We use $\operatorname{sign}(0) = 0$, a valid subgradient choice for $|\cdot|$ at zero.
>
> $k = 1$: $r = 0 + 0 - 1 = -1$, $g = (0, 0)$, and the $x$-direction is $g + \nu(1, 1) + \rho r(1, 1) = (-1, -1)$. So $x^{(2)} = (0, 0) - \tfrac14(-1, -1) = (1/4, 1/4)$ and $\nu^{(2)} = 0 + \tfrac14(-1) = -1/4$.
>
> $k = 2$: $r = -1/2$, $g = (1, 2)$, direction $(1, 2) - \tfrac14(1, 1) - \tfrac12(1, 1) = (1/4, 5/4)$. So $x^{(3)} = (1/4 - 1/16,\ 1/4 - 5/16) = (3/16, -1/16)$ and $\nu^{(3)} = -1/4 + \tfrac14(-\tfrac12) = -3/8$.
>
> $k = 3$: $r = 3/16 - 1/16 - 1 = -7/8$, $g = (1, -2)$, direction $(1, -2) - \tfrac38(1, 1) - \tfrac78(1, 1) = (-1/4, -13/4)$. So $x^{(4)} = (1/4, 3/4)$ and $\nu^{(4)} = -3/8 - 7/32 = -19/32$.
>
> The price $\nu$ drifts towards $-1$ while $x$ moves around the feasible line. Notice step 2: $x_2$ overshot zero and the subgradient of $2|x_2|$ flipped sign in step 3. That kink at the optimum is what makes the method slow on this problem.
>
> *A long run.* With the convergent rule $\alpha_k = 1/(k\|T^{(k)}\|_2)$ from the same start, the worst values over windows of iterations are: for $1000 < k \le 10000$, $|Ax^{(k)} - b| \le 0.082$ and $|f(x^{(k)}) - p^\star| \le 0.083$; for $10000 < k \le 100000$, both are at most $0.019$.

We report worst cases over windows rather than single iterates because the sequence oscillates; a single snapshot can be misleadingly good or bad. The progress is slow and uneven: for $100 < k \le 1000$ the worst errors are still about $0.12$, so the next tenfold increase in $k$ buys less than a factor of two and the one after it more than a factor of four.

### Experiment: why the augmentation matters

The interactive strips the method down to the smallest problem that shows the role of $\rho$: minimize $x$ subject to $x = 1$ (so $x^\star = 1$, $p^\star = 1$, $\nu^\star = -1$). In the shifted variables $u = x - 1$ and $w = \nu + 1$, a constant-step iteration is the linear map

$$
\begin{bmatrix} u^{(k+1)}\\ w^{(k+1)}\end{bmatrix} = \begin{bmatrix} 1 - \alpha\rho & -\alpha\\ \alpha & 1\end{bmatrix}\begin{bmatrix} u^{(k)}\\ w^{(k)}\end{bmatrix}.
$$

With $\rho = 0$ the matrix is $\sqrt{1 + \alpha^2}$ times a rotation, so every step *increases* the distance to the solution by the factor $\sqrt{1 + \alpha^2}$: the iterates spiral outwards. With $\rho > 0$ the determinant becomes $1 - \alpha\rho + \alpha^2$, and for complex eigenvalues their modulus is the square root of the determinant, which is below 1 exactly when $\alpha < \rho$. For the defaults $\alpha = 0.5$, $\rho = 1$, the eigenvalues are $0.75 \pm 0.4330i$ with modulus $\sqrt{0.75} \approx 0.8660$, and the spiral turns inwards. Move the $\rho$ slider to zero and watch the spiral reverse; then increase $\alpha$ past $\rho$ and watch it reverse again.

<!-- visual:i2-2 -->

## 2.7 The primal-dual subgradient method: inequality constraints

### Turning inequalities into equalities

Now consider

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with convex $f_i$ and optimal value $p^\star$. The trick on the slides is to measure violation with positive parts. Define

$$
F(x) = \big(f_1(x)_+, \ldots, f_m(x)_+\big), \qquad f_i(x)_+ = \max(f_i(x), 0).
$$

Then $F(x) \succeq 0$ always, and $F(x) \preceq 0$ (equivalently $F(x) = 0$) holds exactly when $x$ is feasible. The slides' **augmented problem** is

$$
\begin{aligned}
\text{minimize}\quad & f_0(x) + (\rho/2)\|F(x)\|_2^2\\
\text{subject to}\quad & F(x) \preceq 0 ,
\end{aligned}
$$

again equivalent to the original, because on the feasible set the penalty is zero. Everything here is convex. Each $f_{i+}$ is the maximum of two convex functions ($f_i$ and the constant $0$), so it is convex. Its square is convex too: $t \mapsto t^2$ is convex and nondecreasing on $t \ge 0$, and composing a convex nondecreasing function with a nonnegative convex function preserves convexity.

### Augmented Lagrangian and optimality conditions

The augmented Lagrangian is

$$
L(x, \lambda) = f_0(x) + \lambda^T F(x) + (\rho/2)\|F(x)\|_2^2 .
$$

To differentiate it in $x$ we need two subdifferential rules. First, by the rule for a maximum of convex functions,

$$
\partial f_{i+}(x) = \begin{cases} \partial f_i(x) & f_i(x) > 0,\\ \operatorname{conv}\big(\{0\} \cup \partial f_i(x)\big) & f_i(x) = 0,\\ \{0\} & f_i(x) < 0,\end{cases}
$$

where $\operatorname{conv}$ is the convex hull, here the set of vectors $\theta s$ with $\theta \in [0, 1]$ and $s \in \partial f_i(x)$. Second, $\partial\big(\tfrac12 f_{i+}^2\big)(x) = f_{i+}(x)\,\partial f_{i+}(x)$: away from the feasible region this is the chain rule, and wherever $f_i(x) \le 0$ both sides reduce to $\{0\}$. Putting these together, the slides state that $(x, \lambda)$ is primal-dual optimal if and only if

$$
\begin{aligned}
0 &\in \partial_x L(x, \lambda) = \partial f_0(x) + \sum_{i=1}^m\big(\lambda_i + \rho f_i(x)_+\big)\partial f_{i+}(x),\\
0 &= -\nabla_\lambda L(x, \lambda) = -F(x).
\end{aligned}
$$

These conditions hide a pleasant surprise, visible as soon as we unpack them.

> **Theorem 2.9 (optimal multipliers of the augmented problem)**
>
> Suppose strong duality holds for the original problem with a dual optimal solution (for instance, Slater's condition holds). Then $(x, \lambda)$ with $\lambda \succeq 0$ satisfies the optimality conditions above if and only if $x$ is optimal and there is a KKT multiplier vector $\mu$ for the original problem, meaning that $(x, \mu)$ satisfies the KKT conditions, with $\mu \preceq \lambda$.

**Proof.** The second condition says $x$ is feasible, so $f_{i+}(x) = 0$ for all $i$ and the first condition reads $0 \in \partial f_0(x) + \sum_i\lambda_i\,\partial f_{i+}(x)$. For inactive constraints ($f_i(x) < 0$) the set $\partial f_{i+}(x)$ is $\{0\}$. For active ones it consists of the vectors $\theta_i s_i$ with $\theta_i \in [0, 1]$, $s_i \in \partial f_i(x)$. So the condition says: there are $\theta_i \in [0, 1]$ such that $0 \in \partial f_0(x) + \sum_{i \text{ active}}\lambda_i\theta_i\,\partial f_i(x)$. Setting $\mu_i = \lambda_i\theta_i$ for active $i$ and $\mu_i = 0$ for inactive $i$ gives exactly the KKT conditions of the original problem (stationarity, $\mu \succeq 0$, complementary slackness, feasibility), with $0 \preceq \mu \preceq \lambda$. Conversely, if $x$ and a KKT vector $\mu \preceq \lambda$ are given, choose $\theta_i = \mu_i/\lambda_i$ when $\lambda_i > 0$ (and any $\theta_i$ when $\lambda_i = 0$, which forces $\mu_i = 0$) and read the argument backwards. Two facts about the KKT conditions of a convex problem finish the proof. A pair $(x, \mu)$ satisfying them makes $x$ optimal (this needs no duality assumption), which gives the forward direction's "$x$ is optimal". And when strong duality holds with a dual optimal solution, *every* optimal $x$ is paired with every dual optimal $\mu$, which is why, in the converse direction, an optimal $x$ together with a dual optimal $\mu \preceq \lambda$ satisfies the hypotheses. ∎

So the augmented problem has a whole orthant of optimal multipliers: any $\lambda$ that dominates a classical multiplier will do. This fits the update below, in which $\lambda$ can only increase. The method does not have to hit $\mu$ exactly; it only has to climb high enough.

### The method

With $z = (x, \lambda)$ and the KKT operator

$$
T(x, \lambda) = \begin{bmatrix} \partial_x L(x, \lambda)\\ -\nabla_\lambda L(x, \lambda)\end{bmatrix} = \begin{bmatrix} \partial f_0(x) + \sum_i\big(\lambda_i + \rho f_i(x)_+\big)\partial f_{i+}(x)\\ -F(x)\end{bmatrix},
$$

the method is once more $z^{(k+1)} = z^{(k)} - \alpha_k T^{(k)}$, which in components reads

$$
\begin{aligned}
x^{(k+1)} &= x^{(k)} - \alpha_k\Big(g_0^{(k)} + \sum_{i=1}^m\big(\lambda_i^{(k)} + \rho f_i(x^{(k)})_+\big)g_i^{(k)}\Big),\\
\lambda_i^{(k+1)} &= \lambda_i^{(k)} + \alpha_k f_i(x^{(k)})_+, \qquad i = 1, \ldots, m,
\end{aligned}
$$

where $g_0^{(k)} \in \partial f_0(x^{(k)})$ and $g_i^{(k)} \in \partial f_{i+}(x^{(k)})$. Since $f_i(x^{(k)})_+ \ge 0$, each $\lambda_i^{(k)}$ can only increase with $k$. No projection onto $\lambda \succeq 0$ is needed: starting from $\lambda^{(1)} \succeq 0$, the multipliers stay nonnegative automatically. Compare the dual method of Section 2.4, where prices could also fall.

$T$ is again monotone, as the slides note. In fact a general argument covers every operator of this saddle form.

> **Theorem 2.10 (saddle operators are monotone)**
>
> Let $L(x, \lambda) = \phi(x) + \lambda^TF(x)$ with $\lambda$ restricted to $\lambda \succeq 0$, where $\phi$ and each component of $F$ are convex, so that $L$ is convex in $x$ for each fixed $\lambda \succeq 0$ and linear in $\lambda$. Then $T(x, \lambda) = \big(\partial_x L(x, \lambda),\ -F(x)\big)$ is monotone on $\mathbf{R}^n \times \mathbf{R}^m_+$.

The augmented Lagrangian fits this form with $\phi = f_0 + (\rho/2)\|F\|_2^2$ (convex, as shown above) and the vector $F$ of positive parts (each component convex).

**Proof.** Take $(x, \lambda)$, $(x', \lambda')$ with $\lambda, \lambda' \succeq 0$, and $a \in \partial_x L(x, \lambda)$, $a' \in \partial_x L(x', \lambda')$. Convexity in $x$ gives two subgradient inequalities:

$$
L(x', \lambda) \ge L(x, \lambda) + a^T(x' - x), \qquad L(x, \lambda') \ge L(x', \lambda') + a'^T(x - x').
$$

Adding them and rearranging:

$$
(a - a')^T(x - x') \ge \big[L(x, \lambda) - L(x, \lambda')\big] - \big[L(x', \lambda) - L(x', \lambda')\big] = F(x)^T(\lambda - \lambda') - F(x')^T(\lambda - \lambda'),
$$

where the last step uses linearity in $\lambda$. Hence $(a - a')^T(x - x') - (F(x) - F(x'))^T(\lambda - \lambda') \ge 0$, which is precisely $(u - u')^T(z - z') \ge 0$ for $u = (a, -F(x))$ and $u' = (a', -F(x'))$. ∎

### Convergence

The slides state the same convergence result as for equality constraints. With $\alpha_k = \gamma_k/\|T^{(k)}\|_2$ and $\gamma_k > 0$, $\sum\gamma_k = \infty$, $\sum\gamma_k^2 < \infty$:

$$
f_0(x^{(k)}) \to p^\star, \qquad f_i(x^{(k)})_+ \to 0, \quad i = 1, \ldots, m .
$$

The key inequality carries over word for word. If $z^\star = (x^\star, \lambda^\star)$ is optimal and $u \in T(z)$, then

$$
u^T(z - z^\star) \ge \big(f_0(x) + \lambda^{\star T}F(x) - p^\star\big) + \rho\|F(x)\|_2^2 \ge \rho\|F(x)\|_2^2 ,
$$

with both bracketed terms nonnegative. To see it, write $u = (g_0 + \sum_ic_ig_i,\ -F(x))$ with $c_i = \lambda_i + \rho F_i(x) \ge 0$. Use $g_0^T(x - x^\star) \ge f_0(x) - p^\star$ and $g_i^T(x - x^\star) \ge F_i(x) - F_i(x^\star) = F_i(x)$ (as $x^\star$ is feasible), then collect terms: $\sum_ic_iF_i(x) - F(x)^T(\lambda - \lambda^\star) = \rho\|F(x)\|_2^2 + \lambda^{\star T}F(x)$. Finally $f_0(x) + \lambda^{\star T}F(x) \ge p^\star$ because $x^\star$ minimizes the convex function $f_0 + \lambda^{\star T}F$ (the optimality condition with the $\rho$ term removed, since $F(x^\star) = 0$). From here the bounded-iterates, $\liminf$ and subsequence-to-sequence arguments of Section 2.6 apply unchanged, with $\varphi(x) = f_0(x) + \lambda^{\star T}F(x) - p^\star + \rho\|F(x)\|_2^2$ (continuous and locally Lipschitz, because each $F_i$ is a finite convex function).

### Example: an inequality-constrained LP

For the LP

$$
\begin{aligned}
\text{minimize}\quad & c^T x\\
\text{subject to}\quad & Ax \preceq b ,
\end{aligned}
$$

with rows $a_i^T$ of $A$, we have $f_i(x) = a_i^Tx - b_i$, and a subgradient of $f_{i+}$ is $a_i$ when $a_i^Tx > b_i$ and $0$ otherwise (choosing $0$ at the kink). The slides package these choices in a diagonal matrix $M^{(k)}$ with $M_{ii}^{(k)} = 1$ if $a_i^Tx^{(k)} > b_i$ and $M_{ii}^{(k)} = 0$ otherwise. The update becomes

$$
\begin{aligned}
x^{(k+1)} &= x^{(k)} - \alpha_k\Big(c + A^TM^{(k)}\big(\lambda^{(k)} + \rho(Ax^{(k)} - b)_+\big)\Big),\\
\lambda^{(k+1)} &= \lambda^{(k)} + \alpha_k(Ax^{(k)} - b)_+ .
\end{aligned}
$$

The course runs it on the same LP as in Section 2.5 ($n = 20$, $m = 200$, $p^\star \approx -3.4$) with $\alpha_k = 1/(k\|T^{(k)}\|_2)$, and plots $|f(x^{(k)}) - p^\star|$ together with the largest constraint value $\max_i(a_i^Tx^{(k)} - b_i)$ on a logarithmic axis from $10^{2}$ down to $10^{-6}$ over 2500 iterations (Primal-dual slides, pages 11 to 12).

> **Worked example 2.6: the primal-dual method on a two-variable LP**
>
> Minimize $-2x_1 - x_2$ subject to $x_1 + x_2 \le 2$, $x_1 \le 1.5$, $-x_2 \le 0$. So $c = (-2, -1)$, the rows of $A$ are $(1, 1)$, $(1, 0)$, $(0, -1)$, and $b = (2, 1.5, 0)$. Use $\rho = 1$, $\alpha_k = 1/(k\|T^{(k)}\|_2)$, $x^{(1)} = 0$, $\lambda^{(1)} = 0$.
>
> *The answer.* The objective prefers large $x_1$ (weight 2) over large $x_2$ (weight 1), so push $x_1$ to its bound $1.5$ and fill the remaining capacity with $x_2 = 0.5$: $x^\star = (1.5, 0.5)$, $p^\star = -3.5$. The KKT multipliers solve $c + A^T\mu = 0$ with $\mu_3 = 0$ (third constraint inactive): $(-2, -1) + \mu_1(1, 1) + \mu_2(1, 0) = 0$ gives $\mu = (1, 1, 0)$.
>
> *$k = 1$.* $Ax - b = (-2, -1.5, 0)$: no constraint is violated (the third is exactly active, $M_{33} = 0$). So $T^{(1)} = (c, 0)$, $\|T^{(1)}\|_2 = \sqrt5$, $\alpha_1 = 1/\sqrt5$, and $x^{(2)} = -c/\sqrt5 = (2, 1)/\sqrt5 \approx (0.8944, 0.4472)$. The multipliers stay at $0$.
>
> *$k = 2$.* Still feasible, so $x^{(3)} = x^{(2)} + (2, 1)/(2\sqrt5) = (3, 1.5)/\sqrt5 \approx (1.3416, 0.6708)$.
>
> *$k = 3$.* Now $x_1 + x_2 = 4.5/\sqrt5 \approx 2.0125$: the first constraint is violated by $f_{1+} \approx 0.012461$. The $x$-part of $T$ is $c + a_1(\lambda_1 + \rho f_{1+}) = (-2, -1) + 0.012461(1, 1) \approx (-1.98754, -0.98754)$, and the $\lambda$-part is $(-0.012461, 0, 0)$. So $\|T^{(3)}\|_2 \approx 2.21939$ and $\alpha_3 = 1/(3 \cdot 2.21939) \approx 0.150191$. The first price rises to $\lambda_1^{(4)} \approx 0.150191 \times 0.012461 \approx 0.001872$, and $x^{(4)} \approx (1.640152, 0.819140)$.
>
> *The long run.* For $1000 < k \le 10000$ the largest constraint violation is at most $0.0015$ and $|c^Tx^{(k)} - p^\star| \le 0.0028$; for $10000 < k \le 100000$ these drop to $0.00015$ and $0.00029$. After $10^5$ iterations, $\lambda \approx (1.1861, 1.1309, 0)$.

The final multipliers are *not* the classical $\mu = (1, 1, 0)$, and that is no defect. By Theorem 2.9, every $\lambda \succeq (1, 1, 0)$ is optimal for the augmented problem, and the method has stopped at one of them after its prices climbed during the early overshoot (around $k = 10$ the iterate reaches $x_1 \approx 2.0$, far beyond the bound $1.5$). The third price never moves, because $x_2$ never goes negative.

The figure shows the two error measures on logarithmic axes. Both fall roughly like $1/k$ in their envelopes, with spikes whenever the iterate crosses a constraint boundary.

<!-- visual:f2-4 -->

## 2.8 Why not a line search?

### The question

Every method in this chapter uses a step size fixed in advance ($1/k$, $1/(k\|T\|_2)$, a constant), or Polyak's step, which uses a known target value. For smooth problems we would never accept this: gradient descent chooses its step by a **backtracking line search**, trying a step and shrinking it until the function decreases enough. Exercise 3.15 of the course asks whether the same idea can work for subgradient descent. The answer is no, and the reason is worth understanding.

### The Armijo condition

At iteration $k$, with $g_k \in \partial f(x_k)$, the **Armijo condition** with parameter $c \in (0, 1)$ asks for a step $\alpha_k > 0$ with

$$
f(x_k - \alpha_kg_k) \le f(x_k) - c\,\alpha_k\|g_k\|_2^2 .
$$

Backtracking starts from a trial step and multiplies it by some $\beta \in (0, 1)$ until the condition holds. For a differentiable $f$ with $g_k = \nabla f(x_k) \ne 0$ this always terminates: by Taylor's theorem $f(x_k - \alpha g_k) = f(x_k) - \alpha\|g_k\|_2^2 + o(\alpha)$, which is below $f(x_k) - c\alpha\|g_k\|_2^2$ for small $\alpha$, because $c < 1$.

For a nonsmooth $f$ the argument breaks at the first step. The direction $-g_k$ need not be a **descent direction**, a direction along which $f$ decreases for small steps. If it is not, *no* positive step satisfies the Armijo condition, and backtracking shrinks $\alpha$ forever.

> **Worked example 2.7: a subgradient that points uphill**
>
> Let $f(x) = |x_1| + 2|x_2|$ and $x = (1, 0)$, where $f(x) = 1$. The subdifferential there is $\partial f(1, 0) = \{1\} \times [-2, 2]$, because $|x_1|$ is differentiable at $x_1 = 1$ and $2|x_2|$ has a kink at $0$. Choose the subgradient $g = (1, 2)$.
>
> For $0 < \alpha \le 1$: $f(x - \alpha g) = |1 - \alpha| + 2|{-2\alpha}| = 1 - \alpha + 4\alpha = 1 + 3\alpha > 1$. For $\alpha > 1$: $f(x - \alpha g) = \alpha - 1 + 4\alpha = 5\alpha - 1 > 4$. So *every* step along $-g$ increases $f$, and the Armijo condition $f(x - \alpha g) \le 1 - 5c\alpha$ fails for every $\alpha > 0$ and every $c > 0$.
>
> The minimum-norm subgradient at this point is $(1, 0)$, and the step along $-(1, 0)$ does decrease $f$: $f(1 - \alpha, 0) = 1 - \alpha$ for $\alpha \le 1$.

The example also shows why subgradient methods work anyway. Even though $f$ went up, the step along $-g$ moved *closer* to the minimizer $x^\star = (0, 0)$ for small $\alpha$: $\|x - \alpha g\|_2^2 = (1 - \alpha)^2 + 4\alpha^2 = 1 - 2\alpha + 5\alpha^2 < 1$ for $0 < \alpha < 2/5$. Every convergence proof in this chapter measures progress by distance to the solution, not by function value. A line search tests the wrong quantity.

### A repair, beyond the course

> **Beyond the course: the minimum-norm subgradient is a descent direction**
>
> If $0 \notin \partial f(x)$ and $\bar g$ is the element of $\partial f(x)$ of smallest Euclidean norm, then $-\bar g$ is a descent direction.

**Proof.** We use a standard fact about convex functions that we do not prove here: the directional derivative $f'(x; d) = \lim_{t \downarrow 0}(f(x + td) - f(x))/t$ equals $\max_{s \in \partial f(x)}s^Td$. The subdifferential is a closed convex set, and $\bar g$ is the projection of $0$ onto it. Theorem 2.1 with $z = 0$ and $p = \bar g$ says $(0 - \bar g)^T(s - \bar g) \le 0$, that is, $s^T\bar g \ge \|\bar g\|_2^2$ for every $s \in \partial f(x)$. Therefore $f'(x; -\bar g) = \max_s(-s^T\bar g) \le -\|\bar g\|_2^2 < 0$. ∎

This is the idea behind steepest-descent and bundle methods for nonsmooth problems. The catch is practical. A subgradient oracle returns *one* subgradient, not the whole subdifferential, and computing the minimum-norm element is usually as hard as the original problem. Even with it, steepest descent with exact line search can converge to a non-optimal point on some nonsmooth functions (a classical phenomenon we do not pursue here). This is why the subgradient methods of this course settle for predetermined step sizes backed by a distance-based proof. Exercise 16 works through the course's version of the line-search failure, including a function on which backtracking fails for *every* Armijo parameter $c \in (0, 1)$.

## 2.9 Exercises

1. **(Concept and computation)** Let $z = (3, -2, 1/2)$. (a) Project $z$ onto the box $[-1, 1]^3$ and onto the unit ball $\{x : \|x\|_2 \le 1\}$, and give both distances $\|z - \Pi(z)\|_2$. (b) For the box, check the inequality of Theorem 2.1 at the point $x = (0, 0, 0)$. (c) Prove the ball formula of Section 2.2 using Theorem 2.1.
2. **(Computation)** (a) Project $z = (1, 2, 3)$ onto the plane $x_1 + x_2 + x_3 = 3$. (b) Derive the halfspace projection formula $\Pi(z) = z - \frac{(a^Tz - b)_+}{\|a\|_2^2}a$ from Theorem 2.1. (c) Project $z = (3, 0)$ and $w = (0, 1)$ onto $\{x : x_1 - 2x_2 \le 1\}$, and give the distance from $z$ to the halfspace.
3. **(Proof)** Let $A$ have full row rank and $P_{\mathcal N} = I - A^T(AA^T)^{-1}A$. Prove that $P_{\mathcal N}^T = P_{\mathcal N}$, $P_{\mathcal N}^2 = P_{\mathcal N}$ and $AP_{\mathcal N} = 0$; that $P_{\mathcal N}g$ is the orthogonal projection of $g$ onto $\mathcal N(A)$; and that $Ax^{(k)} = b$ implies $Ax^{(k+1)} = b$ for the update $x^{(k+1)} = x^{(k)} - \alpha_kP_{\mathcal N}g^{(k)}$.
4. **(Computation)** Minimize $\|x\|_1$ subject to $x_1 + x_2 = 1$, $x_2 + x_3 = 1$. (a) Compute $P_{\mathcal N}$ and the minimum Euclidean norm solution $x^{(1)}$. (b) Take one projected subgradient step with $g = \operatorname{sign}(x^{(1)})$ and $\alpha_1 = 1$. (c) Use the vector $\nu = (1/2, 1/2)$ to prove that the point you reached is optimal.
5. **(Proof)** Prove that projection onto a nonempty closed convex set is nonexpansive: $\|\Pi(y) - \Pi(z)\|_2 \le \|y - z\|_2$ for all $y, z$. (Hint: apply Theorem 2.1 twice and add.)
6. **(Computation)** In Theorem 2.3 suppose you will run exactly $k$ steps with a constant step $\alpha$. (a) Find the $\alpha$ that minimizes the bound, and the resulting bound. (b) With $R = 2$ and $G = 3$, how many steps guarantee $f_{\text{best}}^{(k)} - f^\star \le 0.01$, and what is the step size?
7. **(Proof)** Prove: if $\alpha_k > 0$, $\alpha_k \to 0$ and $\sum_k\alpha_k = \infty$, then $\sum_{i=1}^k\alpha_i^2 / \sum_{i=1}^k\alpha_i \to 0$. Then, for $\alpha_i = 1/i$, use $\sum_{i \ge 1}1/i^2 = \pi^2/6$ and $\sum_{i=1}^k 1/i \ge \ln(k + 1)$ to bound the ratio at $k = 10^6$.
8. **(Computation)** Apply the projected subgradient method for the dual, with $\alpha_k = 1$ and $\lambda^{(1)} = 0$, to: minimize $x^2$ subject to $1 - x \le 0$. Find $x^\ast(\lambda)$ and $g(\lambda)$, then closed forms for $\lambda^{(k)}$, $x^{(k)}$ and $g(\lambda^{(k)})$. Are the primal iterates ever feasible? What is the gap after $k$ iterations if you use the feasible point $\tilde x = 1$?
9. **(Proof and computation)** For the box QP of Section 2.4, differentiate $g(\lambda) = -\tfrac12q^T(P + \operatorname{diag}(2\lambda))^{-1}q - \mathbf 1^T\lambda$ directly and show that $\partial g/\partial\lambda_i = (x_i^\ast(\lambda))^2 - 1$, in agreement with Theorem 2.4. Evaluate the gradient at $\lambda = (20/9, 0)$ for the data of Worked example 2.3.
10. **(Concept)** (a) For the LP "minimize $x$ subject to $-x \le 0$" (one variable), compute the dual function and explain why the dual subgradient method of Section 2.4 cannot be run. (b) Now minimize $x + \tfrac12x^2$ subject to $-x \le 0$. Run the dual method with $\alpha = 1/2$ from $\lambda^{(1)} = 0$, find closed forms for $\lambda^{(k)}$ and $x^{(k)}$, and say what this shows about the role of strict convexity.
11. **(Computation)** In Worked example 2.4, suppose $x$ lies on the line $x_1 + 2x_2 = 2$ with $x_1 < 2$ and $x_2 < 2$. (a) Show that an optimality step of length $\alpha$ followed by a Polyak feasibility step moves $x$ to $x + \alpha(2/5, -1/5)$ and lowers $f_0$ by $\alpha/5$. (b) Starting from $x^{(3)} = (4/5, 3/5)$, with optimality steps at $k = 3, 5, 7, \ldots$, estimate how many iterations are needed to reach $x^\star = (2, 0)$.
12. **(Application)** (Adapted from Exercise 3.16.) Let $E = \{z : z^T\Sigma z \le 1\}$ with $\Sigma = \operatorname{diag}(1, 0.5)$, and $B = \{z : \|z - y\|_\infty \le 1\}$ with $y = (7/4, 0)$. (a) Formulate finding a point of $E \cap B$ as minimizing $f(z) = \max(f_E(z), f_B(z))$ with $f_E(z) = z^T\Sigma z - 1$ and $f_B(z) = \|z - y\|_\infty - 1$, and propose the subgradient method with step $\alpha = f(z)/\|g\|_2^2$ whenever $f(z) > 0$. (b) Carry out three iterations from $x^{(1)} = (0, 4)$. (c) Check that $\bar x = (0.8, 0.5) \in E \cap B$ and prove that $\|x^{(k)} - \bar x\|_2$ can never increase; confirm it numerically for your iterates.
13. **(Computation)** In Worked example 2.5, take $z = z^{(2)} = (1/4, 1/4, -1/4)$ and $z^\star = (1, 0, -1)$. (a) Compute $T^{(2)}$ and $q = T^{(2)T}(z - z^\star)$, and compare $q$ with the two terms of Theorem 2.8. (b) Compute $\|z^{(2)} - z^\star\|_2^2$ and $\|z^{(3)} - z^\star\|_2^2$, and check the identity $\|z - \alpha T - z^\star\|_2^2 = \|z - z^\star\|_2^2 - 2\alpha q + \alpha^2\|T\|_2^2$.
14. **(Proof)** (a) Show that the problems "minimize $f(x)$ subject to $Ax = b$" and its augmented version have the same optimal points, and that a pair $(x, \nu)$ satisfies $0 \in T(x, \nu)$ if and only if $x$ is feasible and $0 \in \partial f(x) + A^T\nu$. (b) For "minimize $x$ subject to $x = 1$", compute the dual function of the original problem and the dual function $g_\rho(\nu)$ of the augmented problem. What does augmentation do to the dual function?
15. **(Computation and concept)** For "minimize $x$ subject to $x = 1$", write the constant-step primal-dual iteration in $u = x - 1$, $w = \nu + 1$. (a) For $\rho = 0$, show that each step multiplies $u^2 + w^2$ by exactly $1 + \alpha^2$; starting from $(x, \nu) = (0, 0)$ with $\alpha = 1/2$, compute $u^2 + w^2$ after 10 steps. (b) For $\rho = 1$, $\alpha = 1/2$, compute the eigenvalues of the iteration matrix and the first four iterates. (c) For which $\alpha$ does the iteration with $\rho > 0$ contract, assuming the eigenvalues are complex?
16. **(Proof)** (Adapted from Exercise 3.15.) Let $f(x) = -2x$ for $x \le 0$, $f(x) = -x/2$ for $0 < x < 4$, $f(x) = x - 6$ for $x \ge 4$. (a) Show that $f$ is convex and find its minimizer. (b) List every distinct subdifferential of $f$ and where it applies. (c) Show that for $c > 1/4$ there are a non-optimal $x_0$ and a $g_0 \in \partial f(x_0)$ for which no $\alpha_0 > 0$ satisfies the Armijo condition. (d) Given any $c \in (0, 1)$, construct a convex piecewise-linear function and a non-optimal starting point at which the Armijo condition fails for every step.
17. **(Application)** (Adapted from Exercise 3.18.) A signal $x \in \{-1, +1\}^n$ is observed through $y = Ax$. (a) Formulate recovery as a convex problem over $\|x\|_\infty \le 1$ and propose a projected subgradient method from Section 2.3. (b) For the tiny instance $A = \begin{bmatrix} 1 & 2\end{bmatrix}$, true signal $(1, -1)$, describe the set $\{x : Ax = y, \|x\|_\infty \le 1\}$. (c) Minimize $\|x\|_\infty$ subject to $Ax = y$ by one projected subgradient step from the minimum-norm solution with $\alpha_1 = 1/3$, show that you reach the optimum, and round to signs. Does rounding recover the signal? What does this suggest about the number of measurements needed?

### Solutions

> **Solution 2.1**
>
> (a) Box: clip each coordinate to $[-1, 1]$, giving $\Pi(z) = (1, -1, 1/2)$; the distance is $\|(2, -1, 0)\|_2 = \sqrt5 \approx 2.2361$. Ball: $\|z\|_2 = \sqrt{9 + 4 + 1/4} = \sqrt{53}/2 \approx 3.6401 > 1$, so $\Pi(z) = z/\|z\|_2 = (6, -4, 1)/\sqrt{53} \approx (0.8242, -0.5494, 0.1374)$; the distance is $\|z\|_2 - 1 \approx 2.6401$, because $z$ and its projection lie on the same ray from the origin.
>
> (b) $z - \Pi(z) = (2, -1, 0)$ and $x - \Pi(z) = (-1, 1, -1/2)$. Their inner product is $-2 - 1 + 0 = -3 \le 0$.
>
> (c) If $\|z\|_2 \le 1$ then $z \in C$ and $\Pi(z) = z$. Otherwise put $p = z/\|z\|_2$, a unit vector, so $z - p = (\|z\|_2 - 1)p$. For any $x$ with $\|x\|_2 \le 1$, $(z - p)^T(x - p) = (\|z\|_2 - 1)(p^Tx - 1)$. The first factor is positive and the second is $\le 0$ by Cauchy–Schwarz ($p^Tx \le \|p\|_2\|x\|_2 \le 1$). By Theorem 2.1, $p = \Pi(z)$. The same argument with radius $r$ gives $rz/\|z\|_2$.

> **Solution 2.2**
>
> (a) With $a = (1, 1, 1)$: $a^Tz = 6$, $\|a\|_2^2 = 3$, so $\Pi(z) = z - \frac{6 - 3}{3}a = (0, 1, 2)$. Check: $0 + 1 + 2 = 3$.
>
> (b) If $a^Tz \le b$, then $z$ is in the halfspace and is its own projection; the formula agrees because $(a^Tz - b)_+ = 0$. If $a^Tz > b$, put $t = (a^Tz - b)/\|a\|_2^2 > 0$ and $p = z - ta$. Then $a^Tp = a^Tz - (a^Tz - b) = b$, so $p$ is in the halfspace, and for any $x$ with $a^Tx \le b$: $(z - p)^T(x - p) = t\,a^T(x - p) = t(a^Tx - b) \le 0$. By Theorem 2.1, $p = \Pi(z)$.
>
> (c) $a = (1, -2)$, $b = 1$, $\|a\|_2^2 = 5$. For $z$: $a^Tz = 3 > 1$, so $\Pi(z) = (3, 0) - \tfrac25(1, -2) = (2.6, 0.8)$; check $2.6 - 1.6 = 1$. The distance is $\tfrac25\|a\|_2 = 2/\sqrt5 \approx 0.8944$. For $w$: $a^Tw = -2 \le 1$, so $\Pi(w) = w$.

> **Solution 2.3**
>
> Write $S = (AA^T)^{-1}$, which is symmetric because $AA^T$ is. Then $P_{\mathcal N}^T = I - A^TS^TA = I - A^TSA = P_{\mathcal N}$. Next,
>
> $P_{\mathcal N}^2 = I - 2A^TSA + A^TS(AA^T)SA = I - 2A^TSA + A^TSA = P_{\mathcal N}$, using $S(AA^T) = I$.
>
> Also $AP_{\mathcal N} = A - (AA^T)SA = A - A = 0$. So $P_{\mathcal N}g \in \mathcal N(A)$ for every $g$, and $g - P_{\mathcal N}g = A^T(SAg)$ lies in the range of $A^T$, which is orthogonal to $\mathcal N(A)$ (if $Ad = 0$ then $(A^Tv)^Td = v^TAd = 0$). A vector split into a part in a subspace plus a part orthogonal to it has, as its first part, the orthogonal projection onto the subspace. Finally $Ax^{(k+1)} = Ax^{(k)} - \alpha_kAP_{\mathcal N}g^{(k)} = b - 0 = b$.

> **Solution 2.4**
>
> (a) $AA^T = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ with inverse $\tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$. Multiplying out, $A^T(AA^T)^{-1}A = \tfrac13\begin{bmatrix} 2 & 1 & -1\\ 1 & 2 & 1\\ -1 & 1 & 2\end{bmatrix}$, so $P_{\mathcal N} = \tfrac13\begin{bmatrix} 1 & -1 & 1\\ -1 & 1 & -1\\ 1 & -1 & 1\end{bmatrix} = \tfrac13vv^T$ with $v = (1, -1, 1)$. This makes sense: $\mathcal N(A)$ is the line spanned by $v$ (check $Av = (0, 0)$). The minimum-norm solution is $A^T(AA^T)^{-1}b = A^T\cdot\tfrac13(1, 1) = (1/3, 2/3, 1/3)$, with $\|x^{(1)}\|_1 = 4/3$.
>
> (b) All entries are positive, so $g = (1, 1, 1)$ and $P_{\mathcal N}g = \tfrac13v(v^Tg) = \tfrac13(1, -1, 1)$. Then $x^{(2)} = (1/3, 2/3, 1/3) - (1/3, -1/3, 1/3) = (0, 1, 0)$, with $\|x^{(2)}\|_1 = 1$, and it is feasible: $0 + 1 = 1$, $1 + 0 = 1$.
>
> (c) $A^T\nu = (1/2, 1, 1/2)$, so every entry has absolute value at most 1. For any feasible $x$: $\|x\|_1 \ge (A^T\nu)^Tx = \nu^TAx = \nu^Tb = 1$, where the inequality is $|u_i| \le 1 \Rightarrow u_ix_i \le |x_i|$. So no feasible point has $\ell_1$ norm below 1, and $(0, 1, 0)$ is optimal with $f^\star = 1$. (The vector $\nu$ is a dual certificate.)

> **Solution 2.5**
>
> Put $p = \Pi(y)$, $q = \Pi(z)$. Theorem 2.1 at $y$, tested with the point $q \in C$, gives $(y - p)^T(q - p) \le 0$. At $z$, tested with $p$, it gives $(z - q)^T(p - q) \le 0$. Add them, writing the second as $-(z - q)^T(q - p)$:
>
> $\big((y - z) - (p - q)\big)^T(q - p) \le 0$, that is, $\|p - q\|_2^2 \le (y - z)^T(p - q)$.
>
> By Cauchy–Schwarz the right side is at most $\|y - z\|_2\|p - q\|_2$. If $p = q$ there is nothing to prove; otherwise divide by $\|p - q\|_2$ to get $\|p - q\|_2 \le \|y - z\|_2$. (The intermediate inequality is called *firm* nonexpansiveness, and it reappears with monotone operators in Chapter 9.)

> **Solution 2.6**
>
> (a) The bound is $B(\alpha) = \frac{R^2 + G^2k\alpha^2}{2k\alpha} = \frac{R^2}{2k\alpha} + \frac{G^2\alpha}{2}$. Its derivative $-\frac{R^2}{2k\alpha^2} + \frac{G^2}{2}$ vanishes at $\alpha = R/(G\sqrt k)$, a minimum since $B \to \infty$ at both ends. There $B = \frac{RG}{2\sqrt k} + \frac{RG}{2\sqrt k} = RG/\sqrt k$.
>
> (b) We need $RG/\sqrt k \le 0.01$, so $\sqrt k \ge 6/0.01 = 600$ and $k \ge 360000$. The step is $\alpha = 2/(3 \cdot 600) = 1/900 \approx 0.00111$.

> **Solution 2.7**
>
> Let $\eta > 0$. Since $\alpha_k \to 0$, there is $N$ with $\alpha_i \le \eta$ for all $i > N$. For $k > N$,
>
> $\sum_{i=1}^k\alpha_i^2 \le \sum_{i=1}^N\alpha_i^2 + \eta\sum_{i=N+1}^k\alpha_i \le C_N + \eta\sum_{i=1}^k\alpha_i$, with $C_N = \sum_{i \le N}\alpha_i^2$.
>
> Dividing by $S_k = \sum_{i \le k}\alpha_i$ gives ratio $\le C_N/S_k + \eta$. Because $S_k \to \infty$, the first term is below $\eta$ for large $k$, so the ratio is eventually below $2\eta$. As $\eta$ was arbitrary, the ratio tends to $0$.
>
> For $\alpha_i = 1/i$ and $k = 10^6$: the ratio is at most $(\pi^2/6)/\ln(10^6 + 1) \approx 1.6449/13.8155 \approx 0.1191$. The convergence is real but logarithmically slow.

> **Solution 2.8**
>
> $L(x, \lambda) = x^2 + \lambda(1 - x)$ is minimized where $2x - \lambda = 0$, so $x^\ast(\lambda) = \lambda/2$ and $g(\lambda) = \lambda^2/4 + \lambda - \lambda^2/2 = \lambda - \lambda^2/4$. The update is $\lambda^{(k+1)} = (\lambda^{(k)} + 1\cdot(1 - \lambda^{(k)}/2))_+ = 1 + \lambda^{(k)}/2$ (already nonnegative).
>
> Set $e_k = 2 - \lambda^{(k)}$. Then $e_{k+1} = 2 - 1 - \lambda^{(k)}/2 = e_k/2$, and $e_1 = 2$, so $e_k = 2^{2-k}$ and $\lambda^{(k)} = 2 - 2^{2-k}$: the values $0, 1, 1.5, 1.75, \ldots \to \lambda^\star = 2$. Then $x^{(k)} = 1 - 2^{1-k}$: $0, 1/2, 3/4, \ldots$. Every primal iterate has $x^{(k)} < 1$, so none is feasible, but $x^{(k)} \to 1 = x^\star$: feasible in the limit.
>
> Since $1 - \lambda/2 = 2^{1-k}$, $g(\lambda^{(k)}) = 1 - (1 - \lambda^{(k)}/2)^2 = 1 - 4^{1-k}$: $0, 3/4, 15/16, \ldots$. The point $\tilde x = 1$ is feasible with $f_0 = 1$, so after $k$ iterations $1 - 4^{1-k} \le p^\star \le 1$, a gap of $4^{1-k}$. (In fact $p^\star = 1$.)

> **Solution 2.9**
>
> Write $M(\lambda) = P + \operatorname{diag}(2\lambda)$, so $x^\ast = M^{-1}q$. Differentiating $MM^{-1} = I$ gives $\partial(M^{-1})/\partial\lambda_i = -M^{-1}(\partial M/\partial\lambda_i)M^{-1}$, and $\partial M/\partial\lambda_i = 2e_ie_i^T$. Hence
>
> $\frac{\partial}{\partial\lambda_i}\big(-\tfrac12q^TM^{-1}q\big) = \tfrac12q^TM^{-1}(2e_ie_i^T)M^{-1}q = (e_i^TM^{-1}q)^2 = (x_i^\ast)^2$.
>
> Subtracting the derivative of $\mathbf 1^T\lambda$ gives $\partial g/\partial\lambda_i = (x_i^\ast)^2 - 1 = f_i(x^\ast(\lambda))$. So $\nabla(-g) = -F(x^\ast(\lambda))$, the subgradient of Theorem 2.4, which here is the gradient (strict convexity makes $g$ differentiable in this example).
>
> At $\lambda = (20/9, 0)$, Worked example 2.3 found $x^\ast = (63/107, 22/107)$, so $\nabla g = \big((63/107)^2 - 1,\ (22/107)^2 - 1\big) = (-7480/11449,\ -10965/11449) \approx (-0.6533, -0.9577)$. The negative first component says that lowering $\lambda_1$ increases $g$, which is why the method lowers the price at the next step.

> **Solution 2.10**
>
> (a) $L(x, \lambda) = x - \lambda x = (1 - \lambda)x$. Its infimum over $x$ is $-\infty$ unless $\lambda = 1$, where it is $0$. So $g(\lambda) = 0$ for $\lambda = 1$ and $-\infty$ otherwise; the dual optimum is $\lambda^\star = 1$ with $d^\star = 0 = p^\star$. The dual method cannot run: for $\lambda \ne 1$ there is no minimizer $x^\ast(\lambda)$ and hence no subgradient, and at $\lambda = 1$ every $x$ minimizes the Lagrangian, so $x^\ast(\lambda^\star)$ says nothing about the primal solution.
>
> (b) Now $L = x + \tfrac12x^2 - \lambda x$, minimized at $x^\ast(\lambda) = \lambda - 1$. The constraint value is $f_1(x^\ast) = 1 - \lambda$, and the update is $\lambda^{(k+1)} = (\lambda^{(k)} + \tfrac12(1 - \lambda^{(k)}))_+ = (1 + \lambda^{(k)})/2$. So $1 - \lambda^{(k+1)} = (1 - \lambda^{(k)})/2$, giving $\lambda^{(k)} = 1 - 2^{1-k}$ and $x^{(k)} = -2^{1-k}$: infeasible at every step but converging to $x^\star = 0$. A strictly convex objective makes $x^\ast(\lambda)$ unique and continuous, which is what lets the primal iterates follow the prices to the solution.

> **Solution 2.11**
>
> (a) On the line, $f_1(x) = 0$, and $x$ is feasible, so the optimality step uses $g = (-1, -1)$ (both coordinates below 2): $y = x + \alpha(1, 1)$. Then $f_1(y) = 0 + \alpha(1 + 2) = 3\alpha > 0$, and the Polyak feasibility step has length $3\alpha/5$ along $(1, 2)$: $x^+ = y - \tfrac{3\alpha}{5}(1, 2) = x + \alpha(1 - 3/5,\ 1 - 6/5) = x + \alpha(2/5, -1/5)$. Since $f_0 = 4 - x_1 - x_2$ on this region, $f_0$ changes by $-\alpha(2/5 - 1/5) = -\alpha/5$. Check against the worked example: from $(4/5, 3/5)$ with $\alpha = 1/3$ we get $(4/5 + 2/15, 3/5 - 1/15) = (14/15, 8/15)$.
>
> (b) Reaching $x_1 = 2$ from $x_1 = 4/5$ requires $\tfrac25\sum\alpha = \tfrac65$, so $\sum\alpha = 3$; the same sum brings $x_2$ from $3/5$ to $0$. The optimality steps occur at $k = 2j + 1$ with $\alpha = 1/(2j + 1)$, $j = 1, 2, \ldots$. The partial sums $\sum_{j=1}^J 1/(2j + 1)$ first exceed 3 at $J = 418$, so roughly $2 \cdot 418 + 2 = 838$ iterations. This matches the run in the text, where $f_{\text{best}}^{(k)} - f^\star$ has dropped to about $10^{-4}$ by $k = 1000$.

> **Solution 2.12**
>
> (a) $E \cap B$ is exactly the set where $f(z) \le 0$, and $f$ is convex (a maximum of convex functions), so finding a point of $E \cap B$ means driving $f$ to a nonpositive value. A subgradient of $f$ is a subgradient of whichever function attains the maximum: $2\Sigma z$ for $f_E$, and $\operatorname{sign}(z_i - y_i)e_i$ for $f_B$, where $i$ is the coordinate achieving $\|z - y\|_\infty$. The step $\alpha = f(z)/\|g\|_2^2$ is Polyak's step with target value $0$: exactly the feasibility step of Section 2.5.
>
> (b) $k = 1$: $x = (0, 4)$, $f_E = 0.5 \cdot 16 - 1 = 7$, $f_B = \max(1.75, 4) - 1 = 3$. So $g = 2\Sigma x = (0, 4)$, $\alpha = 7/16$, and $x^{(2)} = (0, 4 - 7/4) = (0, 9/4)$.
>
> $k = 2$: $f_E = 0.5 \cdot 81/16 - 1 = 49/32 = 1.53125$ and $f_B = 2.25 - 1 = 1.25$. So $g = (0, 9/4)$, $\alpha = (49/32)/(81/16) = 49/162$, and $x^{(3)} = (0, \tfrac94(1 - \tfrac{49}{162})) = (0, 113/72) \approx (0, 1.5694)$.
>
> $k = 3$: $f_E = 0.5(113/72)^2 - 1 = 2401/10368 \approx 0.2316$ and $f_B = \max(1.75, 1.5694) - 1 = 0.75$. Now $B$ is the more violated set, with $g = \operatorname{sign}(0 - 1.75)e_1 = (-1, 0)$ and $\alpha = 0.75$: $x^{(4)} = (0.75, 113/72)$.
>
> (c) $\bar x^T\Sigma\bar x = 0.64 + 0.125 = 0.765 \le 1$ and $\|\bar x - y\|_\infty = \max(0.95, 0.5) = 0.95 \le 1$, so $\bar x \in E \cap B$ and $f(\bar x) \le 0$. For any step with $f(x) > 0$, the subgradient inequality $g^T(x - \bar x) \ge f(x) - f(\bar x) \ge f(x)$ gives
>
> $\|x^+ - \bar x\|_2^2 = \|x - \bar x\|_2^2 - 2\alpha g^T(x - \bar x) + \alpha^2\|g\|_2^2 \le \|x - \bar x\|_2^2 - \frac{2f(x)^2}{\|g\|_2^2} + \frac{f(x)^2}{\|g\|_2^2} = \|x - \bar x\|_2^2 - \frac{f(x)^2}{\|g\|_2^2}$.
>
> So the distance to every point of $E \cap B$ decreases strictly while $x$ is infeasible. Numerically, $\|x^{(k)} - \bar x\|_2^2$ equals $12.89$, $3.7025$, $1.7837$, $1.1462$ for $k = 1, \ldots, 4$. Summing the inequality also gives $\sum_k f(x^{(k)})^2/\|g^{(k)}\|_2^2 \le \|x^{(1)} - \bar x\|_2^2$; since the iterates stay bounded, so do the $\|g^{(k)}\|_2$, and the violation $f(x^{(k)})$ tends to zero.

> **Solution 2.13**
>
> (a) At $z^{(2)}$: $r = 1/4 + 1/4 - 1 = -1/2$, $g = (1, 2)$, and the $x$-part of $T$ is $(1, 2) - \tfrac14(1, 1) - \tfrac12(1, 1) = (1/4, 5/4)$; the $\nu$-part is $b - Ax = 1/2$. So $T^{(2)} = (1/4, 5/4, 1/2)$. With $z - z^\star = (-3/4, 1/4, 3/4)$: $q = -3/16 + 5/16 + 3/8 = 1/2$. The two terms of Theorem 2.8 are $f(x) + \nu^{\star}r - p^\star = (1/4 + 1/2) + (-1)(-1/2) - 1 = 1/4$ and $\rho r^2 = 1/4$. Their sum $1/2$ is at most $q = 1/2$ (here the bound holds with equality, because $g^T(x - x^\star) = -3/4 + 1/2 = -1/4$ equals $f(x) - p^\star = 3/4 - 1$ exactly).
>
> (b) $\|z^{(2)} - z^\star\|_2^2 = 9/16 + 1/16 + 9/16 = 19/16$. With $z^{(3)} = (3/16, -1/16, -3/8)$, $z^{(3)} - z^\star = (-13/16, -1/16, 5/8)$ and $\|z^{(3)} - z^\star\|_2^2 = (169 + 1 + 100)/256 = 135/128 \approx 1.0547$. The identity: $\|T^{(2)}\|_2^2 = 1/16 + 25/16 + 4/16 = 15/8$, so $19/16 - 2\cdot\tfrac14\cdot\tfrac12 + \tfrac1{16}\cdot\tfrac{15}{8} = 304/256 - 64/256 + 30/256 = 270/256 = 135/128$. The distance decreased.

> **Solution 2.14**
>
> (a) Both problems have the feasible set $\{x : Ax = b\}$, and on it $f(x) + (\rho/2)\|Ax - b\|_2^2 = f(x)$; equal objectives on equal feasible sets give equal optimal values and points. Next, $0 \in T(x, \nu)$ means $b - Ax = 0$ and $0 \in \partial f(x) + A^T\nu + \rho A^T(Ax - b)$. Given the first, the last term is zero, so the second is $0 \in \partial f(x) + A^T\nu$. Conversely, feasibility plus $0 \in \partial f(x) + A^T\nu$ give both conditions. These are the KKT conditions of the original problem.
>
> (b) Original: $L_0 = x + \nu(x - 1) = (1 + \nu)x - \nu$, so $g_0(\nu) = 1$ if $\nu = -1$ and $-\infty$ otherwise. Augmented: $L = x + \nu(x - 1) + (\rho/2)(x - 1)^2$, minimized where $1 + \nu + \rho(x - 1) = 0$, that is, $x - 1 = -(1 + \nu)/\rho$. Substituting into $L = 1 + (1 + \nu)(x - 1) + (\rho/2)(x - 1)^2$ gives $g_\rho(\nu) = 1 - (1 + \nu)^2/(2\rho)$. Augmentation turns a dual function that is finite at a single point into a smooth concave parabola, with the same maximizer $\nu^\star = -1$ and the same maximum $1 = p^\star$.

> **Solution 2.15**
>
> With $f(x) = x$, $A = 1$, $b = 1$: $x^+ = x - \alpha(1 + \nu + \rho(x - 1))$ and $\nu^+ = \nu + \alpha(x - 1)$. In $u = x - 1$, $w = \nu + 1$: $u^+ = (1 - \alpha\rho)u - \alpha w$, $w^+ = \alpha u + w$.
>
> (a) For $\rho = 0$: $(u^+)^2 + (w^+)^2 = (u - \alpha w)^2 + (\alpha u + w)^2 = (1 + \alpha^2)(u^2 + w^2)$, since the cross terms $\mp 2\alpha uw$ cancel. From $(u, w) = (-1, 1)$, so $u^2 + w^2 = 2$, after 10 steps with $\alpha = 1/2$ we get $2(1.25)^{10} \approx 18.6265$. The iterates spiral outwards.
>
> (b) The matrix is $\begin{bmatrix} 1/2 & -1/2\\ 1/2 & 1\end{bmatrix}$, with trace $3/2$ and determinant $1/2 + 1/4 = 3/4$. The eigenvalues solve $\mu^2 - \tfrac32\mu + \tfrac34 = 0$: $\mu = \tfrac34 \pm \tfrac{\sqrt3}{4}i \approx 0.75 \pm 0.4330i$, with modulus $\sqrt{3/4} \approx 0.8660 < 1$. Iterates from $(-1, 1)$: $(-1, 1/2)$, $(-3/4, 0)$, $(-3/8, -3/8)$, $(0, -9/16)$. After 10 steps $u^2 + w^2 \approx 0.0563$.
>
> (c) The characteristic polynomial is $\mu^2 - (2 - \alpha\rho)\mu + (1 - \alpha\rho + \alpha^2)$. For a complex pair, $|\mu|^2 = \mu\bar\mu = \det = 1 - \alpha\rho + \alpha^2$, which is below 1 exactly when $\alpha^2 < \alpha\rho$, that is, $\alpha < \rho$. With $\rho = 0$ no step size works.

> **Solution 2.16**
>
> (a) The pieces match at the breakpoints ($-2\cdot 0 = 0 = -0/2$, and $-4/2 = -2 = 4 - 6$), so $f$ is continuous, and its slopes $-2 < -1/2 < 1$ increase from left to right, so $f$ is convex. It decreases until $x = 4$ and increases after, so the unique minimizer is $x = 4$, with $f(4) = -2$.
>
> (b) $\partial f(x) = \{-2\}$ for $x < 0$; $[-2, -1/2]$ at $x = 0$; $\{-1/2\}$ for $0 < x < 4$; $[-1/2, 1]$ at $x = 4$; $\{1\}$ for $x > 4$.
>
> (c) Take $x_0 = 0$ (not the minimizer) and $g_0 = -2 \in \partial f(0)$. The trial point is $2\alpha$ and the Armijo condition is $f(2\alpha) \le 0 - c\alpha\cdot 4$. If $2\alpha < 4$: $f(2\alpha) = -\alpha$, and $-\alpha \le -4c\alpha$ would need $c \le 1/4$. If $2\alpha \ge 4$: $f(2\alpha) = 2\alpha - 6$, and $2\alpha - 6 \le -4c\alpha$ means $\alpha \le 6/(2 + 4c)$, which is below 2 when $c > 1/4$, contradicting $\alpha \ge 2$. So for $c > 1/4$ no $\alpha_0 > 0$ works.
>
> (d) Given $c \in (0, 1)$, let $f_c(x) = \max(-2x,\ -cx,\ x - 4(1 + c))$, convex as a maximum of linear functions. Its pieces are active on $x \le 0$, $0 \le x \le 4$ and $x \ge 4$ respectively, so it is minimized at $x = 4$. Take $x_0 = 0$, $g_0 = -2 \in [-2, -c] = \partial f_c(0)$. The Armijo condition reads $f_c(2\alpha) \le -4c\alpha$. For $0 < \alpha \le 2$: $f_c(2\alpha) = -2c\alpha > -4c\alpha$. For $\alpha > 2$: $f_c(2\alpha) = 2\alpha - 4 - 4c \le -4c\alpha$ requires $\alpha \le (2 + 2c)/(1 + 2c) < 2$, a contradiction. So backtracking never terminates, whatever $c \in (0, 1)$. The construction makes the slope just right of $x_0$ ($-c$) too shallow relative to the chosen subgradient ($-2$): the guaranteed decrease $2c\alpha$ falls short of the demanded $4c\alpha$.

> **Solution 2.17**
>
> (a) Find $x$ with $Ax = y$ and $\|x\|_\infty \le 1$. One convex formulation is to minimize $\|x\|_\infty$ subject to $Ax = y$: the true signal is feasible with value 1, so the optimal value is at most 1, and any optimal point satisfies both requirements. The projected subgradient method of Section 2.3 applies: a subgradient of $\|x\|_\infty$ is $\operatorname{sign}(x_i)e_i$ for an index $i$ with $|x_i| = \|x\|_\infty$, and the update is $x^+ = x - \alpha P_{\mathcal N}g$. (Alternating projections between the affine set and the box $[-1, 1]^n$ is another valid choice.)
>
> (b) $y = 1 - 2 = -1$. The constraint gives $x_1 = -1 - 2x_2$, and $|x_1| \le 1$ means $-1 \le x_2 \le 0$ (which also satisfies $|x_2| \le 1$). So the set is the segment from $(1, -1)$ (the true signal) to $(-1, 0)$.
>
> (c) With $a = (1, 2)$: $x^{(1)} = ay/\|a\|_2^2 = (-1/5, -2/5)$, with $\|x^{(1)}\|_\infty = 2/5$ attained at $i = 2$, so $g = (0, -1)$. Then $P_{\mathcal N}g = g - \frac{a^Tg}{5}a = (0, -1) + \tfrac25(1, 2) = (2/5, -1/5)$, and $x^{(2)} = (-1/5, -2/5) - \tfrac13(2/5, -1/5) = (-1/3, -1/3)$. It is optimal: on the line, $\|x\|_\infty = \max(|1 + 2x_2|, |x_2|)$, and both terms equal $1/3$ at $x_2 = -1/3$; moving $x_2$ either way increases one of them. Rounding to signs gives $(-1, -1)$, but $A(-1, -1) = -3 \ne -1$: recovery fails. With one measurement of a two-dimensional signal, the feasible set is a whole segment and the convex problem has no reason to pick its vertex $(1, -1)$. Recovery can only be expected when the number of measurements $m$ is large enough relative to $n$; Exercise 3.18 of the course asks you to explore this numerically for $n = 100$ and several values of $m$.

## 2.10 Summary

Constraints break the plain subgradient method, and this chapter met four repairs. All of them keep the basic structure: one subgradient per step, step sizes fixed in advance (or Polyak's step when a target value is known), and a convergence proof that tracks the *distance to a solution* rather than the objective value.

**Projection** works when $\Pi_C$ is cheap. Its only effect on the proof is one inequality, because projection cannot increase the distance to any point of $C$; so the bound $f_{\text{best}}^{(k)} - f^\star \le (R^2 + G^2\sum\alpha_i^2)/(2\sum\alpha_i)$ carries over unchanged. For linear equality constraints the projected step becomes a step along the subgradient's component in the nullspace of $A$.

**The dual method** moves the constraints into prices. A subgradient of $-g$ is minus the vector of constraint values at the Lagrangian minimizer, so the method alternates "decide at current prices" with "raise the price of over-used resources". It produces lower bounds and, with a nearby feasible point, a certificate; its primal iterates become feasible only in the limit, and it needs a well-defined Lagrangian minimizer (strict convexity).

**The constrained subgradient method** takes an objective step at feasible points and a constraint step at infeasible ones, with Polyak's step natural for the latter. Under Slater's condition and diminishing nonsummable steps, $f_{\text{best}}^{(k)} \to f^\star$; the proof compares with a strictly feasible point near $x^\star$.

**The primal-dual method** runs one subgradient step on the KKT operator of the augmented Lagrangian, descending in $x$ and ascending in the multipliers. The augmentation leaves the problem unchanged but adds the term $\rho\|r\|_2^2$ to the key inequality, and that term is what forces feasibility. For inequality constraints the multipliers only increase, and any multiplier above a classical KKT vector is optimal.

- Projection inequality: $\|\Pi(z) - x\|_2 \le \|z - x\|_2$ for $x \in C$; characterization $(z - \Pi(z))^T(x - \Pi(z)) \le 0$.
- Affine projection: $\Pi(z) = z - A^T(AA^T)^{-1}(Az - b)$; update $x^+ = x - \alpha(I - A^T(AA^T)^{-1}A)g$.
- Dual update: $x^{(k)} = x^\ast(\lambda^{(k)})$, $\lambda^{(k+1)} = (\lambda^{(k)} + \alpha_kF(x^{(k)}))_+$; weak duality $g(\lambda) \le p^\star \le f_0(\tilde x)$.
- Constrained method: subgradient of $f_0$ if feasible, of a violated $f_j$ otherwise; $f_{\text{best}}$ over feasible iterates only.
- Primal-dual: $z^{(k+1)} = z^{(k)} - \alpha_kT^{(k)}$ with $\alpha_k = \gamma_k/\|T^{(k)}\|_2$, $\sum\gamma_k = \infty$, $\sum\gamma_k^2 < \infty$.
- Line search fails for nonsmooth $f$: $-g$ need not be a descent direction, though it still moves towards the minimizer for small steps.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/).
- EE364b lecture slides, "Subgradient Methods for Constrained Problems": projected subgradient method and its convergence claims (pages 1 to 2), linear equality constraints and the least $\ell_1$-norm example with $n = 1000$, $m = 50$ (pages 3 to 5), projected subgradient for the dual, subgradient of the negative dual function, price interpretation and the box-constrained QP example with $n = 50$ (pages 6 to 10), subgradient method for constrained optimization, convergence assumptions and the inequality-form LP with $n = 20$, $m = 200$ (pages 11 to 13). Theorem 2.5's proof is our own; the slides state the result only.
- EE364b lecture slides, "Primal-Dual Subgradient Method": equality-constrained problem, augmented problem and augmented Lagrangian, optimality conditions and the monotone operator $T$, the method and its convergence statement (pages 1 to 5); inequality-constrained problem, augmented Lagrangian with positive parts, the KKT operator, the method, convergence statement and the LP example with $n = 20$, $m = 200$, $\alpha_k = 1/(k\|T^{(k)}\|_2)$ (pages 6 to 12). Theorems 2.6, 2.8, 2.9 and 2.10 and the convergence argument for Theorem 2.7 ($\liminf$ step and subsequence-to-sequence step) are our own derivations; the slides state the convergence result without proof.
- EE364b lecture slides, "Subgradient Methods" (supplementary within the course; the subject of Chapter 1): template of the convergence proof, Polyak's step size and alternating projections.
- EE364b lecture slides, "Mirror Descent and Variable Metric Methods" (supplementary within the course; Chapter 3): the rate $RG/\sqrt k$ for the projected subgradient method with $\alpha_i = (R/G)/\sqrt k$.
- EE364b Exercises 3.15 (line search for nonsmooth functions), 3.16 (finding a point in the intersection of convex sets), 3.17 (constrained subgradient method) and 3.18 (recovering discrete signals). Exercises 16, 12 and 17 of this chapter are adapted from 3.15, 3.16 and 3.18; the group-lasso application in Section 2.5 follows 3.17.
- Background on Lagrange duality, Slater's condition and KKT conditions (supplementary, external): S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Chapter 5, available at [https://web.stanford.edu/~boyd/cvxbook/](https://web.stanford.edu/~boyd/cvxbook/).
- All numerical examples, worked examples, figures and interactives are original to this book and are recomputed in `verification/ch02_verify.py`.
