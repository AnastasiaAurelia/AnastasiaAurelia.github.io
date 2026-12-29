## 8.1 Problems too big to solve in one piece

A logistics company runs two warehouses that must jointly meet a daily demand. A chip designer has five circuit blocks wired to each other through shared signals. A network operator has thousands of users competing for the same links. In each case the problem is built from pieces that mostly look after themselves and are tied together by a small amount of shared structure. Solving the whole thing as one enormous optimization problem is possible in principle, but it ignores the structure. It may also be impossible in practice: the warehouses belong to different managers, the users will not reveal their utility functions to a central computer, and the data may not fit on one machine.

**Decomposition** is the idea of exploiting that structure. Instead of one big problem we solve several small ones, in parallel and, ideally, using only local information, and a short *master problem* coordinates them. This chapter follows the Stanford EE364b lectures on primal and dual decomposition and on decomposition applications (EE364b, "Decomposition Methods" and "Decomposition Applications"). Two ideas carry almost everything:

- **Primal decomposition**: the master problem proposes the *shared quantity* (a variable or a resource allocation) and each subproblem reports back how much it would cost and which way to move it.
- **Dual decomposition**: the master problem proposes *prices* for the shared quantity. Each subproblem optimizes selfishly given the prices, and the master adjusts the prices until the subproblems' choices agree.

The master problems in this chapter are solved with the subgradient methods of Chapters 1 and 2. That is why decomposition lives in a course on subgradient methods: the master objective is usually nondifferentiable, and its subgradients come for free from the subproblems.

By the end of the chapter you will be able to split a problem with a complicating variable or constraint, write down both decompositions, run them by hand on small examples, recover and bound a feasible primal solution from dual iterates, and recognise the same machinery in two famous applications: Internet rate control and optimal network flow.

## 8.2 Separable problems and complicating variables

### Separable problems

The simplest structure is no coupling at all:

$$
\begin{aligned}
\text{minimize}\quad & f_1(x_1) + f_2(x_2)\\
\text{subject to}\quad & x_1 \in C_1,\ x_2 \in C_2 .
\end{aligned}
$$

Here $x_1$ and $x_2$ are separate blocks of variables, $f_1$ and $f_2$ are convex functions, and $C_1$, $C_2$ are convex sets. The problem is **separable**: the pair $(x_1, x_2)$ is optimal exactly when $x_1$ minimizes $f_1$ over $C_1$ and $x_2$ minimizes $f_2$ over $C_2$. We can solve the two problems independently, in parallel, which is why the lectures call this *trivially parallelizable*. Even on a single processor it can pay off. If the cost of solving a problem grows faster than its size (for example like the cube of the number of variables, as for a dense linear system), then two problems of size $n/2$ cost $2(n/2)^3 = n^3/4$, a quarter of the cost of one problem of size $n$.

The same works if the two objectives are combined by any function $\Psi(f_1, f_2)$ that is nondecreasing in each argument, for example $\max\{f_1(x_1), f_2(x_2)\}$: making each $f_i$ as small as possible makes $\Psi$ as small as possible.

> **Worked example 8.1: sizing the saving**
>
> A dense convex problem with $n = 3000$ variables is solved by a method whose cost is proportional to $n^3$. Splitting it into two separable halves of $1500$ variables each costs $2 \cdot 1500^3 = 6.75 \times 10^9$ units, against $3000^3 = 2.7 \times 10^{10}$ units for the whole problem. The ratio is exactly $1/4$. If the two halves run on two processors at once, the elapsed time drops by a further factor 2, to $1/8$ of the original.

### The complicating variable

Real problems are never completely separable. The first and mildest kind of coupling is a single shared variable. Consider the unconstrained problem

$$
\text{minimize}\quad f(x_1, x_2, y) = f_1(x_1, y) + f_2(x_2, y),
$$

with $f_1$ and $f_2$ jointly convex in their arguments. The vectors $x_1$ and $x_2$ are **private** (or local) variables, each seen by one subsystem. The vector $y$ is the **complicating variable**, also called the coupling, public, interface or boundary variable, because both subsystems see it. The name is exact: if you freeze $y$ at some value, the problem splits into two independent problems in $x_1$ and $x_2$. The complication is only $y$.

Think of two neighbouring countries designing their electricity grids. Each chooses its own internal power flows ($x_1$, $x_2$), but the amount of power exchanged across the border ($y$) affects both. Fix the border flow and each country can plan alone. The analogy breaks in one respect: in the mathematics $y$ is a single quantity that both subproblems evaluate identically, while in real negotiations each side may hold different beliefs about the border flow. Dual decomposition, below, makes exactly that distinction explicit.

<!-- visual:f8-1 -->

Figure 8.1 shows the two ways of attacking this structure. Look at who talks to whom. In primal decomposition (left) the master sends the same value of $y$ down to both subproblems and receives back a number $\varphi_i(y)$ and a direction $g_i$. In dual decomposition (right) each subproblem owns a private copy of the shared variable, $y_1$ and $y_2$, and the master sends them opposite prices and receives back the copies, from which it measures how far the two copies are from agreeing.

## 8.3 Primal decomposition

### Fix the shared variable, minimize the rest

Fix $y$ and define the two subproblems

$$
\varphi_1(y) = \inf_{x_1} f_1(x_1, y), \qquad \varphi_2(y) = \inf_{x_2} f_2(x_2, y).
$$

The symbols $\varphi_1(y)$ and $\varphi_2(y)$ are the *optimal values* of the subproblems, viewed as functions of the fixed $y$. Because the order of minimization does not matter, minimizing $f$ over $(x_1, x_2, y)$ is the same as first minimizing over $(x_1, x_2)$ with $y$ fixed and then over $y$:

$$
\inf_{x_1, x_2, y} f(x_1, x_2, y) = \inf_y \big(\varphi_1(y) + \varphi_2(y)\big).
$$

The right-hand side is the **master problem**: minimize $\varphi_1(y) + \varphi_2(y)$ over $y$ alone. The method is called *primal* decomposition because the master manipulates a primal variable. Every evaluation of the master objective requires solving the two subproblems, and those two can run in parallel.

### The master problem is convex

> **Theorem 8.1 (partial minimization and its subgradients)**
>
> Let $f_1(x_1, y)$ be jointly convex and $\varphi_1(y) = \inf_{x_1} f_1(x_1, y)$ with $\varphi_1(y) > -\infty$ for all $y$. Then $\varphi_1$ is convex. Moreover, if $\hat{x}_1$ attains the infimum at $y$, and $(0, g_1)$ is a subgradient of $f_1$ at $(\hat{x}_1, y)$, then $g_1 \in \partial \varphi_1(y)$.

**Proof.** Convexity. Take $y, y'$ and $\theta \in [0, 1]$ and any $x_1, x_1'$. Joint convexity gives $f_1(\theta x_1 + (1-\theta) x_1', \theta y + (1-\theta) y') \le \theta f_1(x_1, y) + (1-\theta) f_1(x_1', y')$. The left side is at least $\varphi_1(\theta y + (1-\theta) y')$, because $\varphi_1$ is an infimum. Taking the infimum of the right side over $x_1$ and $x_1'$ separately gives $\varphi_1(\theta y + (1-\theta) y') \le \theta \varphi_1(y) + (1-\theta)\varphi_1(y')$.

Subgradient. The subgradient inequality for $f_1$ at $(\hat{x}_1, y)$ with the vector $(0, g_1)$ says that for every $(x_1', y')$,

$$
f_1(x_1', y') \ge f_1(\hat{x}_1, y) + 0^T (x_1' - \hat{x}_1) + g_1^T (y' - y) = \varphi_1(y) + g_1^T (y' - y).
$$

Take the infimum over $x_1'$ on the left: $\varphi_1(y') \ge \varphi_1(y) + g_1^T (y' - y)$ for every $y'$. This is exactly the statement $g_1 \in \partial \varphi_1(y)$. $\blacksquare$

The key line is that the first block of the subgradient is zero. When $f_1$ is differentiable this is the optimality condition of the subproblem, $\nabla_{x_1} f_1(\hat{x}_1, y) = 0$, and the subgradient of $\varphi_1$ is simply the *partial* gradient $g_1 = \nabla_y f_1(\hat{x}_1, y)$. The subproblem solution therefore hands us a subgradient of the master objective as a by-product, with no extra work. When the subproblem has constraints, the same $g_1$ comes from the optimal Lagrange multipliers (Section 8.6 develops that case).

### The algorithm

Any method for nondifferentiable convex minimization can be the master: bisection if $y$ is a scalar, gradient or Newton methods if the $\varphi_i$ are differentiable, and subgradient, cutting-plane or ellipsoid methods otherwise. With the subgradient method of Chapter 1:

Repeat the following two steps.

1. Solve the subproblems (in parallel): find $x_1$ minimizing $f_1(x_1, y)$ together with a subgradient $g_1 \in \partial\varphi_1(y)$, and find $x_2$ minimizing $f_2(x_2, y)$ together with $g_2 \in \partial\varphi_2(y)$.
2. Update the complicating variable: $y := y - \alpha_k (g_1 + g_2)$.

The step length $\alpha_k$ is chosen in any of the standard ways of Chapter 1. We get savings when the master converges quickly and the subproblems are much easier than the whole.

> **Worked example 8.2: primal decomposition on a quadratic problem**
>
> Take $x_1, x_2, y \in \mathbb{R}$ and
>
> $f_1(x_1, y) = (x_1 - y)^2 + (x_1 - 2)^2$ and $f_2(x_2, y) = (x_2 - y)^2 + 2(x_2 - 6)^2$.
>
> Subproblem 1. Setting $\partial f_1 / \partial x_1 = 2(x_1 - y) + 2(x_1 - 2) = 0$ gives $x_1 = (y + 2)/2$. Substituting, $x_1 - y = (2 - y)/2$ and $x_1 - 2 = (y - 2)/2$, so $\varphi_1(y) = \tfrac{1}{2}(y - 2)^2$.
>
> Subproblem 2. Setting $2(x_2 - y) + 4(x_2 - 6) = 0$ gives $x_2 = (y + 12)/3$. Then $x_2 - y = (12 - 2y)/3$ and $x_2 - 6 = (y - 6)/3$, so $\varphi_2(y) = \tfrac{4(y-6)^2}{9} + \tfrac{2(y-6)^2}{9} = \tfrac{2}{3}(y - 6)^2$.
>
> Subgradients from the subproblems (Theorem 8.1): $g_1 = \partial f_1 / \partial y = -2(x_1 - y) = y - 2$ and $g_2 = -2(x_2 - y)$. Check against $\varphi_1'(y) = y - 2$ and $\varphi_2'(y) = \tfrac{4}{3}(y - 6)$: at $y = 0$, $x_2 = 4$ and $g_2 = -8 = \tfrac{4}{3}(-6)$. They agree.
>
> The master problem is $\min_y \tfrac12 (y-2)^2 + \tfrac23 (y-6)^2$. Its derivative $(y - 2) + \tfrac43 (y - 6)$ vanishes at $\tfrac73 y = 10$, so $y^\star = 30/7 \approx 4.2857$, and $p^\star = \tfrac12 (16/7)^2 + \tfrac23 (12/7)^2 = \tfrac{128}{49} + \tfrac{96}{49} = \tfrac{32}{7} \approx 4.5714$.
>
> Now run the algorithm from $y = 0$ with $\alpha = 0.3$. At each step $y := y - 0.3\,(g_1 + g_2)$:
>
> | $k$ | $y$ | $x_1$ | $x_2$ | $g_1 + g_2$ | $f$ |
> |---|---|---|---|---|---|
> | 1 | 0 | 1.000 | 4.000 | -10.000 | 26.0000 |
> | 2 | 3 | 2.500 | 5.000 | -3.000 | 6.5000 |
> | 3 | 3.9 | 2.950 | 5.300 | -0.9000 | 4.7450 |
> | 4 | 4.17 | 3.085 | 5.390 | -0.2700 | 4.5871 |
> | 5 | 4.251 | 3.1255 | 5.417 | -0.0810 | 4.5728 |
>
> Because the master objective is a quadratic with second derivative $7/3$, each step multiplies the error by $1 - 0.3 \cdot 7/3 = 0.3$: the distance to $y^\star$ goes $4.2857, 1.2857, 0.3857, \dots$. Every row is a *feasible* point of the original problem, and $f$ decreases monotonically to $p^\star = 4.5714$. That is the signature of primal decomposition.

<!-- visual:f8-2 -->

Figure 8.2 shows this example. In the left panel, find the two parabolas $\varphi_1$ and $\varphi_2$ and their sum, whose minimum sits at $y^\star = 30/7$. The master is minimizing the thick curve; each subproblem only knows its own thin curve. The right panel shows the dual picture of the same problem, which is the subject of the next section.

### Assumptions and limits

Primal decomposition needs the subproblems to be solved *exactly* enough to give a valid subgradient, and it needs a master with few variables: if $y$ is high dimensional, a subgradient master becomes slow (Chapter 1 showed the rate $O(1/\sqrt{k})$ in the worst case). The course's example with $x_1, x_2 \in \mathbb{R}^{20}$ and a scalar $y$ uses bisection on $y$ for the master and reaches a small error in about eight iterations (EE364b, Decomposition Methods, p. 7), because one-dimensional bisection is far faster than a subgradient step in higher dimensions.

## 8.4 Dual decomposition

### Step 1: give each subproblem its own copy

Instead of fixing $y$, give each subproblem a private copy $y_1$ and $y_2$ and require that the copies agree:

$$
\begin{aligned}
\text{minimize}\quad & f_1(x_1, y_1) + f_2(x_2, y_2)\\
\text{subject to}\quad & y_1 = y_2 .
\end{aligned}
$$

The constraint $y_1 = y_2$ is a **consensus constraint**. The objective is now fully separable, and the entire coupling lives in one linear equality constraint.

### Step 2: dualize the consensus constraint

Attach a multiplier $\nu$ (the same dimension as $y$) to the constraint $y_1 - y_2 = 0$. The Lagrangian is

$$
L(x_1, y_1, x_2, y_2, \nu) = f_1(x_1, y_1) + f_2(x_2, y_2) + \nu^T (y_1 - y_2).
$$

It splits into a part that depends only on $(x_1, y_1)$ and a part that depends only on $(x_2, y_2)$. The **dual function** $g(\nu) = \inf L$ is therefore a sum, $g(\nu) = g_1(\nu) + g_2(\nu)$ with

$$
g_1(\nu) = \inf_{x_1, y_1} \big( f_1(x_1, y_1) + \nu^T y_1 \big), \qquad g_2(\nu) = \inf_{x_2, y_2} \big( f_2(x_2, y_2) - \nu^T y_2 \big).
$$

In the notation of conjugate functions these are $g_1(\nu) = -f_1^\ast(0, -\nu)$ and $g_2(\nu) = -f_2^\ast(0, \nu)$. Evaluating $g_1$ and $g_2$ are the **dual subproblems**; they are independent and can be done in parallel. The **dual problem** is to maximize $g(\nu)$. It is always a concave maximization, no matter what $f_i$ are, and by weak duality $g(\nu) \le p^\star$ for every $\nu$ (the optimal value of the original problem): every price vector gives a *lower bound*.

### The dual subgradient

> **Theorem 8.2 (dual subgradient for consensus)**
>
> Let $(\bar{x}_1, \bar{y}_1)$ attain $g_1(\nu)$ and $(\bar{x}_2, \bar{y}_2)$ attain $g_2(\nu)$. Then $\bar{y}_2 - \bar{y}_1 \in \partial(-g)(\nu)$.

**Proof.** For any $\nu'$, by definition of the infimum $g_1(\nu') \le f_1(\bar{x}_1, \bar{y}_1) + \nu'^T \bar{y}_1 = g_1(\nu) + (\nu' - \nu)^T \bar{y}_1$, and similarly $g_2(\nu') \le g_2(\nu) - (\nu' - \nu)^T \bar{y}_2$. Adding, $g(\nu') \le g(\nu) + (\nu' - \nu)^T(\bar{y}_1 - \bar{y}_2)$. Multiply by $-1$: $-g(\nu') \ge -g(\nu) + (\nu' - \nu)^T (\bar{y}_2 - \bar{y}_1)$, which is the subgradient inequality for $-g$ with subgradient $\bar{y}_2 - \bar{y}_1$. $\blacksquare$

The subgradient is the **consensus residual**, how far apart the two subproblem solutions are. Maximizing $g$ is minimizing $-g$, so the subgradient method (Chapter 2, Section 2.4 treats exactly this dual subgradient method) is

Repeat the following two steps.

1. Solve the dual subproblems (in parallel): find $x_1, y_1$ minimizing $f_1(x_1, y_1) + \nu^T y_1$, and find $x_2, y_2$ minimizing $f_2(x_2, y_2) - \nu^T y_2$.
2. Update the dual variables (the prices): $\nu := \nu - \alpha_k (y_2 - y_1)$.

Three properties to remember. At every step $g(\nu)$ is a *lower bound* on $p^\star$. The iterates $(y_1, y_2)$ are in general *infeasible*, since $y_1 \ne y_2$ until the very end. And the master has the dimension of $y$, with a concave objective $g$.

### The price interpretation

Think of $y_1$ as the amount of a resource that subsystem 1 *consumes* and $y_2$ as the amount subsystem 2 *produces*. The consistency condition $y_1 = y_2$ says supply equals demand. The multiplier $\nu$ is a **price** per unit of the resource. Subsystem 1 pays $\nu^T y_1$ for what it uses, so it minimizes $f_1 + \nu^T y_1$; subsystem 2 is paid $\nu^T y_2$ for what it supplies, so it minimizes $f_2 - \nu^T y_2$. If demand exceeds supply, $y_1 > y_2$, the update $\nu := \nu + \alpha_k(y_1 - y_2)$ raises the price, which discourages consumption and encourages production. This is a *tâtonnement*: the master never allocates directly, it only adjusts prices, in contrast with primal decomposition, which allocates directly. The analogy fails on one point worth remembering: real markets clear at one price because buyers and sellers react to it, whereas here the "reaction" is the exact solution of a convex subproblem, so the price dynamics are a well-defined optimization algorithm with a convergence theory.

> **Worked example 8.3: dual decomposition of Example 8.2**
>
> The problem is the same, $f_1(x_1, y_1) = (x_1 - y_1)^2 + (x_1 - 2)^2$ and $f_2(x_2, y_2) = (x_2 - y_2)^2 + 2(x_2 - 6)^2$. Minimizing over $x_i$ first (Example 8.2) turns the dual subproblems into one-variable problems: $\inf_{x_1}$ gives $\tfrac12 (y_1 - 2)^2$ and $\inf_{x_2}$ gives $\tfrac23 (y_2 - 6)^2$.
>
> Dual subproblem 1: minimize $\tfrac12 (y_1 - 2)^2 + \nu y_1$. The derivative $y_1 - 2 + \nu = 0$ gives $y_1 = 2 - \nu$ and $g_1(\nu) = \tfrac12 \nu^2 + \nu (2 - \nu) = 2\nu - \tfrac12 \nu^2$.
>
> Dual subproblem 2: minimize $\tfrac23 (y_2 - 6)^2 - \nu y_2$. The derivative $\tfrac43 (y_2 - 6) - \nu = 0$ gives $y_2 = 6 + \tfrac34 \nu$ and $g_2(\nu) = \tfrac23 \cdot \tfrac{9}{16}\nu^2 - \nu (6 + \tfrac34 \nu) = -6\nu - \tfrac38 \nu^2$.
>
> Then $g(\nu) = -4\nu - \tfrac78 \nu^2$. Setting $g'(\nu) = -4 - \tfrac74 \nu = 0$ gives $\nu^\star = -16/7 \approx -2.2857$ and $g(\nu^\star) = \tfrac{64}{7} - \tfrac78 \cdot \tfrac{256}{49} = \tfrac{64}{7} - \tfrac{32}{7} = \tfrac{32}{7}$. This equals $p^\star = 32/7$ from Example 8.2: strong duality holds, and the sign of $\nu^\star$ is negative because here subsystem 2 wants $y$ larger than subsystem 1 does.
>
> The update is $\nu := \nu - \alpha (y_2 - y_1)$, with $y_2 - y_1 = 4 + \tfrac74 \nu$. With $\alpha = 0.5$ this is $\nu \leftarrow 0.125\,\nu - 2$, so the error shrinks by $0.125$ each step:
>
> | $k$ | $\nu$ | $y_1$ | $y_2$ | $g(\nu)$ |
> |---|---|---|---|---|
> | 1 | 0 | 2.0000 | 6.0000 | 0.0000 |
> | 2 | -2 | 4.0000 | 4.5000 | 4.5000 |
> | 3 | -2.25 | 4.2500 | 4.3125 | 4.5703 |
> | 4 | -2.28125 | 4.2813 | 4.2891 | 4.5714 |
>
> The lower bound $g(\nu)$ increases to $32/7 \approx 4.5714$ from below, the opposite of primal decomposition, where $f$ decreased from above. The copies $y_1$ and $y_2$ do not agree at any finite step, but they close in on $y^\star = 30/7 \approx 4.2857$.

In the right panel of Figure 8.2, the curves $g_1$, $g_2$ and their sum $g$ are concave parabolas; $g$ peaks at $\nu^\star = -16/7$ with height $32/7$, the same height as the bottom of the primal master curve on the left. That equality of heights is strong duality seen with your own eyes.

## 8.5 Recovering a primal solution from the dual

Dual decomposition produces prices, but what we ultimately want is a feasible, near-optimal primal point: values of $x_1, x_2, y$ with a single common $y$. Two separate questions arise. First, how do we manufacture a good feasible point from a dual iterate? Second, do the subproblem solutions converge to the primal optimum when the prices converge?

### Feasible points with certified quality

At iteration $k$ the dual subproblems return $(x_1, y_1)$ and $(x_2, y_2)$ with $y_1 \ne y_2$. The nearest feasible choice of the shared variable is the projection onto the set $\{y_1 = y_2\}$, which is the average $\bar{y} = (y_1 + y_2)/2$. That gives two feasible points and two upper bounds on $p^\star$:

- Keep the private variables: $(x_1, \bar{y})$ and $(x_2, \bar{y})$ give $p^\star \le f_1(x_1, \bar{y}) + f_2(x_2, \bar{y})$.
- Better, *re-solve* the primal subproblems at $\bar{y}$: $p^\star \le \varphi_1(\bar{y}) + \varphi_2(\bar{y})$. This is one step of primal decomposition, and it is never worse than the first bound because $\varphi_i(\bar{y}) \le f_i(x_i, \bar{y})$.

Together with the lower bound $g(\nu)$, we have a **certified gap** $g(\nu) \le p^\star \le \varphi_1(\bar{y}) + \varphi_2(\bar{y})$ at every iteration. This is a practical stopping criterion that needs no knowledge of $p^\star$: stop when the upper bound minus the lower bound is below your tolerance.

> **Worked example 8.4: bracketing $p^\star$ in Example 8.3**
>
> At $k = 1$, $\nu = 0$: the dual subproblems give $y_1 = 2$ and $y_2 = 6$, with private minimizers $x_1 = (y_1 + 2)/2 = 2$ and $x_2 = (y_2 + 12)/3 = 6$. The average is $\bar{y} = 4$.
>
> First bound: $f_1(2, 4) = (2 - 4)^2 + 0 = 4$ and $f_2(6, 4) = (6 - 4)^2 + 0 = 4$, so $p^\star \le 8$.
>
> Re-solved bound: $\varphi_1(4) + \varphi_2(4) = \tfrac12 (2)^2 + \tfrac23 (2)^2 = 2 + \tfrac83 = \tfrac{14}{3} \approx 4.6667$.
>
> Lower bound: $g(0) = 0$. So $0 \le p^\star \le 4.6667 \le 8$. The true value is $p^\star = 32/7 \approx 4.5714$.
>
> At $k = 3$, $\nu = -2.25$: $\bar{y} = (4.25 + 4.3125)/2 = 4.28125$ and $\varphi_1 + \varphi_2 = \tfrac12 (2.28125)^2 + \tfrac23 (1.71875)^2 = 2.6021 + 1.9694 = 4.5715$, against $g = 4.5703$. The gap has shrunk from $4.67$ to about $0.001$.

### When do the subproblem solutions converge?

If the dual problem has a maximizer and the step sizes are chosen suitably (for example square summable but not summable, $\sum_k \alpha_k^2 < \infty$ and $\sum_k \alpha_k = \infty$), the prices converge, $\nu^{(k)} \to \nu^\star$. The lectures call this *price convergence*. With a constant step, only the best dual value is guaranteed to come within a tolerance of the optimum (Chapter 1). The subtlety is that, even when the prices converge, the *subproblem minimizers* need not converge to a consensus.

> **Warning 8.1: price convergence does not give primal convergence**
>
> At the optimal price $\nu^\star$ the dual subproblems can have many minimizers, and the solver may return different ones each time. Then $y_1^{(k)} - y_2^{(k)}$ need not tend to zero even though $\nu^{(k)} \to \nu^\star$. Exercise 6 builds a concrete example.

The cure is extra curvature, which the lectures call "the hammer". They state it with *strict* convexity of the $f_i$. We prove a version with *strong* convexity in the public variable. This version covers every use in this chapter, including the regularization remedy below, and every step of its proof is elementary.

> **Theorem 8.3 (strong convexity restores primal convergence)**
>
> Suppose there is an $m > 0$ such that, for $i = 1, 2$, the function $f_i(x_i, y_i) - \tfrac{m}{2}\|y_i\|_2^2$ is still convex in $(x_i, y_i)$ (we say $f_i$ is *$m$-strongly convex in $y_i$*). Suppose every dual subproblem has a minimizer for every $\nu$, let $\nu^\star$ maximize $g$, and let $\nu^{(k)} \to \nu^\star$. Then $y_1^{(k)} - y_2^{(k)} \to 0$.

**Proof.** *Step 1 (growth away from a minimizer).* Let $h(x, y)$ be a function for which $h - \tfrac{m}{2}\|y\|^2$ is convex, and let $(\bar{x}, \bar{y})$ minimize $h$. Expanding $\|y - \bar{y}\|^2 = \|y\|^2 - 2\bar{y}^T y + \|\bar{y}\|^2$ shows that $k(x, y) = h(x, y) - \tfrac{m}{2}\|y - \bar{y}\|^2$ differs from $h - \tfrac{m}{2}\|y\|^2$ by an affine function, so $k$ is convex too. Fix any $(x, y)$, write $d = \|y - \bar{y}\|$, and for $t \in (0, 1]$ let $(x_t, y_t) = (\bar{x}, \bar{y}) + t\big((x, y) - (\bar{x}, \bar{y})\big)$, so that $\|y_t - \bar{y}\| = t d$. Convexity of $k$ gives $h(x_t, y_t) - \tfrac{m}{2} t^2 d^2 \le (1 - t) h(\bar{x}, \bar{y}) + t\, k(x, y)$. Because $(\bar{x}, \bar{y})$ minimizes $h$, the left side is at least $h(\bar{x}, \bar{y}) - \tfrac{m}{2} t^2 d^2$. Subtract $(1-t)h(\bar{x}, \bar{y})$ and divide by $t$: $h(\bar{x}, \bar{y}) - \tfrac{m}{2} t d^2 \le k(x, y)$. Let $t \to 0$:
$$
h(x, y) \ge h(\bar{x}, \bar{y}) + \tfrac{m}{2}\|y - \bar{y}\|^2 \quad \text{for all } (x, y).
$$
In particular, all minimizers of $h$ share the same $\bar{y}$.

*Step 2 (the minimizers move at most proportionally to the price).* The dual subproblem objective $h_\nu = f_1 + \nu^T y_1$ differs from $f_1$ by a linear term, so Step 1 applies to it. Let $(\bar{x}_1, \bar{y}_1)$ minimize $h_\nu$ and $(\bar{x}_1', \bar{y}_1')$ minimize $h_{\nu'}$. Step 1 gives $h_\nu(\bar{x}_1', \bar{y}_1') \ge h_\nu(\bar{x}_1, \bar{y}_1) + \tfrac{m}{2}\|\bar{y}_1' - \bar{y}_1\|^2$ and $h_{\nu'}(\bar{x}_1, \bar{y}_1) \ge h_{\nu'}(\bar{x}_1', \bar{y}_1') + \tfrac{m}{2}\|\bar{y}_1 - \bar{y}_1'\|^2$. Add the two inequalities. The $f_1$ terms cancel and what remains is $(\nu' - \nu)^T(\bar{y}_1 - \bar{y}_1') \ge m\|\bar{y}_1 - \bar{y}_1'\|^2$. By the Cauchy-Schwarz inequality, $\|\bar{y}_1 - \bar{y}_1'\| \le \|\nu - \nu'\|/m$. The same argument with the price $-\nu$ applies to subproblem 2. So the residual $r(\nu) = \bar{y}_2(\nu) - \bar{y}_1(\nu)$ is well defined and satisfies $\|r(\nu) - r(\nu')\| \le \tfrac{2}{m}\|\nu - \nu'\|$.

*Step 3 (the residual vanishes at the optimal price).* Write $G = -g$. Theorem 8.2 at $\nu'$ gives $G(\nu) \ge G(\nu') + r(\nu')^T(\nu - \nu')$, that is, $G(\nu') \le G(\nu) + r(\nu')^T(\nu' - \nu)$. Write $r(\nu') = r(\nu) + (r(\nu') - r(\nu))$ and use Step 2:
$$
G(\nu') \le G(\nu) + r(\nu)^T(\nu' - \nu) + \tfrac{2}{m}\|\nu' - \nu\|^2 .
$$
Take $\nu = \nu^\star$ and $\nu' = \nu^\star - t\, r(\nu^\star)$ with $t > 0$. Then $G(\nu') \le G(\nu^\star) - t\|r(\nu^\star)\|^2\big(1 - \tfrac{2t}{m}\big)$. If $r(\nu^\star) \ne 0$, any $0 < t < m/2$ gives $G(\nu') < G(\nu^\star)$, which contradicts the fact that $\nu^\star$ minimizes $G$. Hence $r(\nu^\star) = 0$.

*Step 4.* $\|y_2^{(k)} - y_1^{(k)}\| = \|r(\nu^{(k)}) - r(\nu^\star)\| \le \tfrac{2}{m}\|\nu^{(k)} - \nu^\star\| \to 0$. $\blacksquare$

Steps 2 and 3 also show that $-g$ is differentiable with gradient $\bar{y}_2 - \bar{y}_1$: the price-to-residual map is single-valued and Lipschitz. If $f_i - \tfrac{m}{2}\|(x_i, y_i)\|^2$ is convex (strong convexity in *all* variables), the same proof keeps $\|(x_i, y_i) - (x_i', y_i')\|$ in Step 2 and shows that the private variables $x_i^{(k)}$ converge as well. With strict convexity alone, as in the lectures, each minimizer is still unique, but proving that the minimizers depend continuously on the price needs further convex analysis (closedness and conjugate-function arguments) that we do not develop here. In Example 8.3, $f_1$ is $1$-strongly convex in $y_1$ and $f_2$ is $\tfrac43$-strongly convex in $y_2$, and indeed $y_1 = 2 - \nu$ and $y_2 = 6 + \tfrac34\nu$ move with slopes $1$ and $\tfrac34$, the bounds $1/m$ of Step 2.

In practice, if $f_i$ has no such curvature, one can **fix the allocation** (compute $\varphi_i$ at $\bar{y}$, as above) or add a small regularization term $\epsilon \|y_i\|^2$. The regularized $f_i$ is $2\epsilon$-strongly convex in $y_i$, which is exactly the hypothesis of Theorem 8.3. The regularization changes the problem slightly, so $\epsilon$ trades accuracy for well-behavedness.

## 8.6 Decomposition with complicating constraints

### The setting

The second kind of coupling is not a shared variable but a shared *constraint*:

$$
\begin{aligned}
\text{minimize}\quad & f_1(x_1) + f_2(x_2)\\
\text{subject to}\quad & x_1 \in C_1,\ x_2 \in C_2\\
& h_1(x_1) + h_2(x_2) \preceq 0 .
\end{aligned}
$$

The $f_i$, $h_i$ are convex (the $h_i$ are vector valued with $p$ components) and the $C_i$ are convex sets. The $p$ inequalities in the last line are the **complicating** or **coupling constraints**. Read them as *limits on shared resources*: $h_i(x_i)$ is the amount of each resource that subsystem $i$ uses, and the sum of usages may not exceed what is available. Without them the problem would be separable.

### Primal decomposition: allocate the resource

Fix $t \in \mathbb{R}^p$, interpreted as the amount of resource given to subsystem 1 (so $-t$ is what subsystem 2 gets). Then

$$
\begin{aligned}
\text{subproblem 1:}\quad & \text{minimize } f_1(x_1) \ \text{ subject to } x_1 \in C_1,\ h_1(x_1) \preceq t,\\
\text{subproblem 2:}\quad & \text{minimize } f_2(x_2) \ \text{ subject to } x_2 \in C_2,\ h_2(x_2) \preceq -t .
\end{aligned}
$$

Call their optimal values $\varphi_1(t)$ and $\varphi_2(t)$. Any $t$ makes $h_1(x_1) + h_2(x_2) \preceq t - t = 0$, so every pair of subproblem solutions is feasible for the original problem. The master problem is to minimize $\varphi_1(t) + \varphi_2(t)$ over $t$.

The subgradient comes from the Lagrange multipliers, as the following **sensitivity** fact shows.

> **Theorem 8.4 (multipliers are subgradients of the optimal value)**
>
> Let $\varphi_1(t)$ be the optimal value of subproblem 1, and let $\lambda_1 \succeq 0$ be an optimal Lagrange multiplier for its resource constraint $h_1(x_1) \preceq t$, with strong duality holding. Then $-\lambda_1 \in \partial \varphi_1(t)$. Symmetrically, an optimal multiplier $\lambda_2$ of subproblem 2 satisfies $\lambda_2 \in \partial \varphi_2(t)$, and therefore $\lambda_2 - \lambda_1 \in \partial (\varphi_1 + \varphi_2)(t)$.

**Proof.** Let $g_1(\lambda; t) = \inf_{x_1 \in C_1} \big( f_1(x_1) + \lambda^T (h_1(x_1) - t) \big)$ be the dual function of subproblem 1. Strong duality gives $\varphi_1(t) = g_1(\lambda_1; t) = g_1(\lambda_1; 0) - \lambda_1^T t$. For any other $t'$ and any $x_1 \in C_1$ with $h_1(x_1) \preceq t'$, and since $\lambda_1 \succeq 0$, we have $f_1(x_1) \ge f_1(x_1) + \lambda_1^T (h_1(x_1) - t') \ge g_1(\lambda_1; 0) - \lambda_1^T t'$. Taking the infimum over such $x_1$ gives $\varphi_1(t') \ge g_1(\lambda_1; 0) - \lambda_1^T t' = \varphi_1(t) - \lambda_1^T (t' - t)$, i.e., $-\lambda_1 \in \partial \varphi_1(t)$. For subproblem 2 the resource right-hand side is $-t$, which flips the sign: $\lambda_2 \in \partial \varphi_2(t)$. Subgradients of a sum add (both functions are convex and finite). $\blacksquare$

The algorithm is therefore

Repeat the following two steps.

1. Solve the subproblems (in parallel): subproblem 1 gives $x_1$ and its multiplier $\lambda_1$, subproblem 2 gives $x_2$ and $\lambda_2$.
2. Update the resource allocation: $t := t - \alpha_k (\lambda_2 - \lambda_1)$.

with all iterates feasible, provided the subproblems are feasible. The update has an economic meaning: resource flows from the subsystem with the smaller marginal price $\lambda_i$ (it values the resource less) to the subsystem with the larger one. At the optimum the two multipliers agree, $\lambda_1 = \lambda_2$: the *marginal value of one more unit of the resource is the same for both subsystems*.

### Dual decomposition: price the resource

Now dualize the coupling constraint instead. With $\lambda \succeq 0$ the partial Lagrangian is separable:

$$
L(x_1, x_2, \lambda) = f_1(x_1) + f_2(x_2) + \lambda^T (h_1(x_1) + h_2(x_2)) = \big( f_1(x_1) + \lambda^T h_1(x_1) \big) + \big( f_2(x_2) + \lambda^T h_2(x_2) \big).
$$

Fix $\lambda$ and solve two independent subproblems, minimizing $f_i(x_i) + \lambda^T h_i(x_i)$ over $x_i \in C_i$, with optimal values $g_1(\lambda)$ and $g_2(\lambda)$. Then $g = g_1 + g_2$ is the dual function.

> **Theorem 8.5 (dual subgradient for coupling constraints)**
>
> If $\bar{x}_i$ solves dual subproblem $i$ at $\lambda$, then $-h_i(\bar{x}_i) \in \partial(-g_i)(\lambda)$ and therefore $-(h_1(\bar{x}_1) + h_2(\bar{x}_2)) \in \partial(-g)(\lambda)$.

**Proof.** For any $\lambda'$, $g_i(\lambda') \le f_i(\bar{x}_i) + \lambda'^T h_i(\bar{x}_i) = g_i(\lambda) + (\lambda' - \lambda)^T h_i(\bar{x}_i)$. Negating gives the subgradient inequality for $-g_i$ with subgradient $-h_i(\bar{x}_i)$. Add the two inequalities. $\blacksquare$

Since the dual variable must stay nonnegative, the master uses the *projected* subgradient method (Chapter 2, Section 2.4):

Repeat the following two steps.

1. Solve the subproblems (in parallel): find optimal $\bar{x}_1$ and $\bar{x}_2$.
2. Update the prices: $\lambda := \big(\lambda + \alpha_k (h_1(\bar{x}_1) + h_2(\bar{x}_2))\big)_+$.

where $(\cdot)_+$ is the componentwise positive part. Prices of over-subscribed resources, where $h_1 + h_2 > 0$, go up. Prices of under-subscribed resources go down, but never below zero. The subproblems are solved separately, "taking income and expense from resource usage into account". The iterates need not be feasible; we construct feasible points by projecting the usages onto the constraint (below).

> **Worked example 8.5: two plants, one demand**
>
> Two plants must together produce at least $10$ units. Plant 1 costs $f_1(x_1) = x_1^2$ and plant 2 costs $f_2(x_2) = 2 x_2^2$. The coupling constraint $x_1 + x_2 \ge 10$ is written $h_1(x_1) + h_2(x_2) \preceq 0$ with $h_1(x_1) = 5 - x_1$ and $h_2(x_2) = 5 - x_2$. The exact optimum, from equal marginal costs $2x_1 = 4 x_2$, is $x^\star = (20/3, 10/3)$ with cost $p^\star = \tfrac{400}{9} + \tfrac{200}{9} = \tfrac{200}{3} \approx 66.667$ and price $\lambda^\star = 2 x_1^\star = 40/3$.
>
> *Dual decomposition.* With price $\lambda \ge 0$, plant 1 minimizes $x_1^2 + \lambda (5 - x_1)$, giving $x_1 = \lambda/2$, and plant 2 minimizes $2 x_2^2 + \lambda (5 - x_2)$, giving $x_2 = \lambda/4$. The dual function is $g(\lambda) = 10 \lambda - \tfrac38 \lambda^2$, maximized at $\lambda^\star = 40/3$ with $g = \tfrac{400}{3} - \tfrac{200}{3} = \tfrac{200}{3}$: no duality gap. The update with $\alpha = 1$ is $\lambda \leftarrow (\lambda + 10 - x_1 - x_2)_+ = \lambda + 10 - \tfrac34 \lambda$.
>
> *Feasible allocations.* From the dual iterate, project the usages $h_1(x_1), h_2(x_2)$ onto the set where they sum to zero: $t = (h_1(x_1) - h_2(x_2))/2$, then give subproblem 1 the allocation $t$ and subproblem 2 the allocation $-t$ and solve the primal subproblems: $x_1 = 5 - t$, $x_2 = 5 + t$. This gives a feasible cost $x_1^2 + 2x_2^2 \ge p^\star$.
>
> | $k$ | $\lambda$ | $x_1 + x_2$ | $g(\lambda)$ (lower) | feasible cost (upper) |
> |---|---|---|---|---|
> | 1 | 0 | 0 | 0.0000 | 75.0000 |
> | 2 | 10 | 7.5 | 62.5000 | 67.1875 |
> | 3 | 12.5 | 9.375 | 66.4063 | 66.6992 |
> | 4 | 13.125 | 9.84375 | 66.6504 | 66.6687 |
> | 5 | 13.28125 | 9.9609 | 66.6656 | 66.6668 |
>
> At $k = 2$, for instance, $x = (5, 2.5)$, $h = (0, 2.5)$, $t = -1.25$, so the feasible allocation is $x_1 = 6.25$, $x_2 = 3.75$ with cost $39.0625 + 28.125 = 67.1875$. The usage deficit $10 - x_1 - x_2$ shrinks by the factor $1 - 3/4 = 1/4$ at each step: $10,\ 2.5,\ 0.625,\ \dots$ It never quite reaches zero: dual iterates are infeasible until the limit.
>
> *Primal decomposition* of the same problem with $t_0 = 0$ and $\alpha = 0.1$: $\varphi_1(t) = (5 - t)^2$, $\varphi_2(t) = 2(5 + t)^2$, multipliers $\lambda_1 = 2(5 - t)$ and $\lambda_2 = 4(5 + t)$. Starting at $t = 0$ ($\lambda_1 = 10$, $\lambda_2 = 20$), the update $t := t - 0.1(\lambda_2 - \lambda_1)$ gives $t = -1, -1.4, -1.56, -1.624$ converging to $t^\star = -5/3$ (where $\lambda_1 = \lambda_2 = 40/3$), and costs $75, 68, 66.88, 66.70, 66.67$, all feasible and decreasing.

The interactive below lets you run both versions on this example and see how the step size affects the two bounds.

<!-- visual:i8-1 -->

In the interactive, watch the two bounds on the right: the dual method's lower bound climbs from below and its feasible cost falls from above, while the primal method has only an upper bound but every iterate is usable. Increase the dual step size until the price overshoots and oscillates, and notice that the lower bound can then temporarily *decrease*; the subgradient method for the dual is not a descent method, so only the best bound so far is certified.

### Assumptions and limits

For a dual decomposition with constraints to give $g = p^\star$ we need strong duality (for example a strictly feasible point, Slater's condition). For prices to produce *unique* primal solutions, the Lagrangian minimizers must be unique, which again calls for strict convexity of the $f_i$. If the $f_i$ are linear, for instance, each subproblem returns a corner that flips as $\lambda$ crosses a threshold, and the primal iterates oscillate even when the prices converge.

## 8.7 General decomposition structures

Real systems have many subsystems and many couplings. The lectures give a framework that covers all of them (EE364b, Decomposition Methods, pp. 28-33).

### Hypergraphs and nets

Consider $K$ subsystems. Subsystem $i$ has private variables $x_i$ and public variables $y_i$, and its own convex objective and constraint, $f_i(x_i, y_i)$ and $(x_i, y_i) \in C_i$. Couplings between subsystems are drawn as a **hypergraph**: subsystems are vertices, and each coupling is a **net** (hyperedge) that connects the subsystems whose public variables must agree. Any coupling, by variable or by constraint, can be rewritten (without loss of generality) as a *consistency constraint*: the public variables on one net must all equal a common value.

Let $z \in \mathbb{R}^N$ collect one common value per net. The general form is

$$
\begin{aligned}
\text{minimize}\quad & \sum_{i=1}^K f_i(x_i, y_i)\\
\text{subject to}\quad & (x_i, y_i) \in C_i, \quad y_i = E_i z, \quad i = 1, \dots, K .
\end{aligned}
$$

The **netlist matrices** $E_i$ encode the hypergraph: row $k$ of $E_i$ is the unit vector $e_p^T$ if the $k$th public variable of subsystem $i$ belongs to net $p$. Stacking, $y = (y_1, \dots, y_K) = E z$ with $E = (E_1; \dots; E_K)$. Each row of $E$ has exactly one $1$, so $E^T E$ is the diagonal matrix of net sizes (the number of public variables on each net). Every net contains at least one public variable, so these sizes are positive and $E^T E$ is invertible (Exercise 10).

<!-- visual:f8-3 -->

Figure 8.3 draws a three-subsystem example. Look at the two nets: net 1 joins the public variable $y_1$ of subsystem 1 with $y_2$ of subsystem 2, and net 2 joins $y_3$ of subsystem 2 with $y_4$ of subsystem 3. Notice that subsystem 2 has two public variables, one on each net.

### Primal decomposition on a hypergraph

Let $\varphi_i(y_i)$ be the optimal value of subsystem $i$ with its public variables fixed. The algorithm of the lectures is:

Repeat the following four steps.

1. Distribute the net variables to the subsystems: $y_i := E_i z$ for $i = 1, \dots, K$.
2. Optimize the subsystems (separately): find $x_i$ and $g_i \in \partial\varphi_i(y_i)$.
3. Collect and sum the subgradients for each net: $g := \sum_{i=1}^K E_i^T g_i$.
4. Update the net variables: $z := z - \alpha_k g$.

Step 3 is the chain rule: the master objective is $\sum_i \varphi_i(E_i z)$ and a subgradient of $z \mapsto \varphi_i(E_i z)$ is $E_i^T g_i$.

### Dual decomposition on a hypergraph

Attach a price vector $\nu_i$ to each public variable, $\nu = (\nu_1, \dots, \nu_K)$, and let subsystem $i$ solve

$$
\text{minimize } f_i(x_i, y_i) + \nu_i^T y_i \quad \text{subject to } (x_i, y_i) \in C_i .
$$

The Lagrangian of the consensus constraints is $\sum_i f_i + \nu^T (y - E z)$, which is bounded below in $z$ only when $E^T \nu = 0$ (otherwise the infimum over the free variable $z$ is $-\infty$). So we keep the prices in the subspace $\{\nu : E^T \nu = 0\}$: *the prices on each net must sum to zero*. The master step first averages the public variables over each net, $\hat{z} = (E^T E)^{-1} E^T y$, and then moves each price in proportion to its distance from the net average:

Start from initial prices $\nu$ with $E^T\nu = 0$ (for example $\nu = 0$) and repeat the following three steps.

1. Optimize the subsystems (separately): solve the subproblems to obtain $x_i$ and $y_i$.
2. Average the public variables over each net: $\hat{z} := (E^T E)^{-1} E^T y$.
3. Update the prices: $\nu := \nu + \alpha_k (y - E\hat{z})$.

> **Theorem 8.6 (the price update keeps $E^T \nu = 0$)**
>
> Let $S = \{\nu : E^T \nu = 0\}$. If $\nu \in S$ then the updated $\nu^+ = \nu + \alpha (y - E\hat{z})$ is also in $S$. Moreover, $-(y - E\hat{z})$ is a subgradient at $\nu$ of $-g$ restricted to $S$, so the update is a subgradient step for maximizing $g$ that never leaves $S$.

**Proof.** $E^T (y - E \hat{z}) = E^T y - E^T E (E^T E)^{-1} E^T y = 0$. So $E^T \nu^+ = E^T \nu + \alpha \cdot 0 = 0$.

For $\nu \in S$ the term $-\nu^T E z$ of the Lagrangian vanishes, so $g(\nu) = \sum_i \inf_{(x_i, y_i) \in C_i} \big(f_i(x_i, y_i) + \nu_i^T y_i\big)$. Each subsystem's objective is affine in its price, so the argument of Theorem 8.5 gives $g(\nu') \le g(\nu) + (\nu' - \nu)^T y$ for every $\nu'$, where $y$ collects the subsystem solutions at $\nu$. If $\nu' \in S$, then $(\nu' - \nu)^T E\hat{z} = \hat{z}^T E^T(\nu' - \nu) = 0$, so $g(\nu') \le g(\nu) + (\nu' - \nu)^T (y - E\hat{z})$. Multiplying by $-1$ gives the subgradient inequality for $-g$ on $S$ with subgradient $-(y - E\hat{z})$. Geometrically, $E\hat{z}$ is the orthogonal projection of $y$ onto the range of $E$ (the consistent vectors), so $y - E\hat{z}$ is the projection of $y$ onto $S$: the part of $y$ that violates consensus. $\blacksquare$

For a two-subsystem consensus ($E = (1; 1)$, $y_1 = y_2$), $\hat{z} = (y_1 + y_2)/2$ and the update is $\nu_1 := \nu_1 + \alpha (y_1 - y_2)/2$, $\nu_2 = -\nu_1$. Up to a factor $1/2$ absorbed into $\alpha$, this is exactly the update $\nu := \nu - \alpha (y_2 - y_1)$ of Section 8.4.

> **Worked example 8.6: three subsystems, two nets**
>
> Take $f_1(y_1) = (y_1 - 1)^2$, $f_2(y_2, y_3) = (y_2 - 3)^2 + (y_3 - 5)^2 + (y_2 - y_3)^2$, $f_3(y_4) = 2 (y_4 - 9)^2$, with consistency constraints $y_1 = y_2$ and $y_3 = y_4$. There are no private variables. In terms of nets, $z = (z_1, z_2)$ and
>
> $E = \begin{bmatrix} 1 & 0 \\ 1 & 0 \\ 0 & 1 \\ 0 & 1 \end{bmatrix}$, and so $E^T E = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$.
>
> The optimum solves $\min_{a, b} (a - 1)^2 + (a - 3)^2 + (b - 5)^2 + (a - b)^2 + 2 (b - 9)^2$. Setting the two partial derivatives to zero, $2(a - 1) + 2(a - 3) + 2(a - b) = 0$, which simplifies to $3a - b = 4$, and $2(b - 5) - 2(a - b) + 4(b - 9) = 0$, which simplifies to $-2a + 8b = 46$, i.e. $-a + 4b = 23$. Substituting $a = (4 + b)/3$ into the second equation gives $11 b = 73$. Hence $a = 39/11$, $b = 73/11$ and $p^\star = 332/11 \approx 30.1818$.
>
> Dual decomposition with $\nu = 0$ and $\alpha = 1$. Subsystem 1 minimizes $(y_1 - 1)^2 + \nu_1 y_1$, so $y_1 = 1 - \nu_1/2$. Subsystem 3 gives $y_4 = 9 - \nu_4/4$. Subsystem 2 minimizes a quadratic with Hessian $\begin{bmatrix} 4 & -2 \\ -2 & 4 \end{bmatrix}$ and gradient $(-6 + \nu_2, -10 + \nu_3)$ at the origin.
>
> Iteration 1 ($\nu = 0$): $y = (1,\ 11/3,\ 13/3,\ 9)$, net averages $\hat{z} = (7/3,\ 20/3)$, residual $y - E\hat{z} = (-4/3,\ 4/3,\ -7/3,\ 7/3)$. Lower bound $g = 0 + 4/3 + 0 = 4/3$. Upper bound by evaluating the objective at the consistent point $z = \hat{z}$: $(7/3 - 1)^2 + (7/3 - 3)^2 + (20/3 - 5)^2 + (7/3 - 20/3)^2 + 2(20/3 - 9)^2 = 104/3 \approx 34.67$.
>
> Iteration 2: $\nu = (-4/3, 4/3, -7/3, 7/3)$ (indeed $E^T\nu = 0$: the two prices on each net cancel). Then $y \approx (1.6667,\ 3.6111,\ 4.8889,\ 8.4167)$, $\hat{z} \approx (2.6389,\ 6.6528)$, $g \approx 13.9676$ and upper bound $\approx 32.678$.
>
> Iterations 3 to 5 give $g \approx 21.07,\ 25.05,\ 27.30$ and upper bounds $\approx 31.58,\ 30.96,\ 30.62$, squeezing $p^\star = 30.18$ from both sides while the consistency residual $\|y - E\hat{z}\|$ falls from $3.80$ to $1.20$.

The lectures' larger example (quadratic plus piecewise-linear subsystems with 10 private variables, nine public variables and four nets) shows the same picture: the dual lower bound $g(\nu)$ and the feasible primal objective close in on $p^\star \approx 11.1$ within about ten iterations, and the consistency residual $\|y - E\hat{z}\|$ falls by several orders of magnitude over that time (EE364b, Decomposition Methods, pp. 34-35).

### What to expect

Primal decomposition requires only that the subsystems report subgradients and keeps every iterate feasible. Dual decomposition needs only function evaluations in the form of "minimize with prices", is naturally distributed (each subsystem sees only its own prices), and gives lower bounds. Both parallelize across subsystems. Neither is a miracle: the master is a subgradient method, so accuracy to six digits can take many iterations. The value is in not forming the monolithic problem.

## 8.8 Application: network rate control

### The problem

Many data flows share a network. Flow $j$ travels along a fixed route and is sent at rate $f_j \ge 0$. Each flow derives a utility $U_j(f_j)$ from its rate, where $U_j$ is increasing and strictly concave (more is better, with diminishing returns). A link $i$ carries the sum of the flows passing over it, and has capacity $c_i$. Gather the routes into the **routing matrix** $R \in \mathbb{R}^{m \times n}$ for $n$ flows and $m$ links:

$$
R_{ij} = \begin{cases} 1 & \text{flow } j \text{ passes over link } i,\\ 0 & \text{otherwise.}\end{cases}
$$

The traffic vector is $t = Rf$, and the capacity constraint is $Rf \preceq c$. The rate control problem is

$$
\begin{aligned}
\text{maximize}\quad & U(f) = \sum_{j=1}^n U_j(f_j)\\
\text{subject to}\quad & Rf \preceq c .
\end{aligned}
$$

It is a convex problem. The objective is a sum over flows (separable) and the capacity constraints $Rf \preceq c$ are the coupling constraints that tie the flows together. Exactly the structure of Section 8.6, with $n$ subsystems instead of two. The aim is a *decentralized* method: nobody should need to know the whole network.

### The dual and its subgradient

Write the problem as minimizing $-U(f)$ and attach a multiplier $\lambda \succeq 0$ to $Rf \preceq c$. The Lagrangian is

$$
L(f, \lambda) = -U(f) + \lambda^T (Rf - c) = -\lambda^T c + \sum_{j=1}^n \big( -U_j(f_j) + (r_j^T \lambda) f_j \big),
$$

where $r_j$ is the $j$th column of $R$ (the route of flow $j$), so $r_j^T \lambda = \Lambda_j$ is the sum of the link prices along route $j$. Read $\lambda_i$ as a price per unit of flow for using link $i$, and $\Lambda_j$ as the total price flow $j$ must pay per unit of rate. The Lagrangian is separable in $f_j$, so the dual function is

$$
g(\lambda) = -\lambda^T c + \sum_{j=1}^n \inf_{f_j} \big( -U_j(f_j) + \Lambda_j f_j \big) = -\lambda^T c - \sum_{j=1}^n (-U_j)^\ast(-\Lambda_j),
$$

and the dual problem is to maximize $g(\lambda)$ subject to $\lambda \succeq 0$. Each flow needs only the price of its own route: $\bar{f}_j = \operatorname{argmax}_{f_j} \big( U_j(f_j) - \Lambda_j f_j \big)$, the rate a selfish flow would choose if it had to pay $\Lambda_j$ per unit. By Theorem 8.5, applied with the coupling function $Rf - c$, a subgradient of $-g$ is $-(R\bar{f} - c) = c - R\bar{f}$, the vector of *capacity margins*. Its negative, $R\bar{f} - c$, is the vector of *capacity violations*, and this is the direction in which the prices must move to increase $g$.

### The algorithm

Start from an initial link price vector $\lambda \succeq 0$ (for example $\lambda = \mathbf{1}$) and repeat the following four steps.

1. Sum the link prices along each route: $\Lambda_j = r_j^T \lambda$.
2. Optimize the flows (separately): $f_j := \operatorname{argmax}\big( U_j(f_j) - \Lambda_j f_j \big)$.
3. Calculate the link capacity margins: $s := c - Rf$.
4. Update the link prices: $\lambda := (\lambda - \alpha_k s)_+$.

This is *decentralized*: a link needs to know only the flows that traverse it (to compute its own margin $s_i$ and update its own price), and a flow needs to know only the prices of the links it traverses. This update is the projected subgradient step $\lambda := (\lambda - \alpha_k s)_+$ for minimizing $-g$, since $s$ is a subgradient of $-g$. With suitable step sizes the prices converge to optimal prices, and then so do the flows. Strict concavity of $U_j$ makes each flow's maximizer $\bar{f}_j = (U_j')^{-1}(\Lambda_j)$ unique, and it depends continuously on the route price (for logarithmic utility, $\bar{f}_j = 1/\Lambda_j$). So, provided the optimal route prices are positive, $\bar{f}(\lambda^{(k)}) \to \bar{f}(\lambda^\star)$, and by strong duality this limit is the optimal flow. This is the scalar, one-flow-at-a-time analogue of Theorem 8.3. Iterates are often infeasible, with some $(Rf)_i > c_i$, but feasibility holds in the limit. The dual value gives an *upper bound* $-g(\lambda) \ge U^\star$ at every step.

### Generating feasible flows

Define the load ratio of each link $\eta_i = (Rf)_i / c_i$: below $1$ the link is under capacity, above $1$ it is over capacity. For each flow, divide its rate by the worst ratio on its route:

$$
f_j^{\text{feas}} = \frac{f_j}{\max\{\eta_i : \text{flow } j \text{ passes over link } i\}} .
$$

> **Theorem 8.7 (the rescaled flows are feasible)**
>
> Let $c \succ 0$ and $f \succ 0$, and let every flow pass over at least one link, so that all the load ratios $\eta_i$ on routes are positive. Then $f^{\text{feas}}$ satisfies $R f^{\text{feas}} \preceq c$.

**Proof.** Take link $i$. For every flow $j$ passing over $i$, the maximum in the denominator is at least $\eta_i$, so $f_j^{\text{feas}} \le f_j / \eta_i$. Summing over the flows on link $i$: $(Rf^{\text{feas}})_i \le (Rf)_i / \eta_i = c_i$. $\blacksquare$

The rescaling shrinks a flow whose worst link is over capacity and enlarges one whose worst link is still under capacity (Example 8.7 has both), and it is *decentralized* (each flow needs only the ratios on its own route). The lectures note that this is in fact a step of primal decomposition. We get a sandwich: $U(f^{\text{feas}}) \le U^\star \le -g(\lambda)$.

> **Worked example 8.7: three flows, two links**
>
> Take $n = 3$ flows and $m = 2$ links, with flow 1 using both links, flow 2 using link 1 only and flow 3 using link 2 only:
>
> $R = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$, $c = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ and $U_j(f_j) = \log f_j$.
>
> With logarithmic utility, $\operatorname{argmax}(\log f - \Lambda f) = 1/\Lambda$ (set $1/f - \Lambda = 0$), so $\bar{f}_j = 1/\Lambda_j$, and $\inf_f(-\log f + \Lambda f) = 1 + \log \Lambda$. Hence $g(\lambda) = -\lambda^T c + \sum_j (1 + \log \Lambda_j)$ with $\Lambda = R^T \lambda = (\lambda_1 + \lambda_2,\ \lambda_1,\ \lambda_2)$. (The log-utility choice is called *proportionally fair*.)
>
> *The exact optimum.* Both links are saturated at the optimum: $1/(\lambda_1 + \lambda_2) + 1/\lambda_1 = 1$ and $1/(\lambda_1 + \lambda_2) + 1/\lambda_2 = 2$. Subtracting, $1/\lambda_2 - 1/\lambda_1 = 1$. The solution is $\lambda^\star = (\sqrt{3},\ \tfrac{3 - \sqrt3}{2}) \approx (1.7321,\ 0.6340)$ and the optimal flows are $f^\star = (1 - 1/\sqrt3,\ 1/\sqrt3,\ 1 + 1/\sqrt3) \approx (0.4226,\ 0.5774,\ 1.5774)$, with $U^\star = \log(f_1^\star f_2^\star f_3^\star) \approx -0.9548$. Check: $f_1 + f_2 = 1$ and $f_1 + f_3 = 2$.
>
> *One step by hand.* Start from $\lambda = (1, 1)$, so $\Lambda = (2, 1, 1)$ and $f = (0.5, 1, 1)$. The traffic is $Rf = (1.5, 1.5)$, a violation of link 1 by $0.5$, and the margins are $s = c - Rf = (-0.5, 0.5)$. The dual value is $-g(\lambda) = \lambda^T c - \sum_j (1 + \log\Lambda_j) = 3 - (3 + \log 2) = -\log 2 \approx -0.6931$. Feasible flows: $\eta = (1.5, 0.75)$. Flow 1 uses both links, so its divisor is $\max\{1.5, 0.75\} = 1.5$; flow 2 uses link 1 (divisor $1.5$); flow 3 uses link 2 (divisor $0.75$). So $f^{\text{feas}} = (1/3,\ 2/3,\ 4/3)$ with $U = \log(8/27) \approx -1.2164$. Check feasibility: $1/3 + 2/3 = 1 \le 1$ and $1/3 + 4/3 = 5/3 \le 2$.
>
> Price update with $\alpha = 0.5$: $\lambda := (\lambda - 0.5\, s)_+ = (1 + 0.25,\ 1 - 0.25) = (1.25, 0.75)$. Link 1 was overloaded, so its price rose; link 2 had slack, so its price fell.
>
> | $k$ | $\lambda$ | $f$ | $-g(\lambda)$ (upper) | $U(f^{\text{feas}})$ (lower) | $\max_i (Rf - c)_i$ |
> |---|---|---|---|---|---|
> | 0 | (1, 1) | (0.5, 1, 1) | -0.6931 | -1.2164 | 0.5000 |
> | 1 | (1.25, 0.75) | (0.5, 0.8, 1.3333) | -0.8786 | -1.0663 | 0.3000 |
> | 2 | (1.4, 0.6667) | (0.4839, 0.7143, 1.5) | -0.9236 | -1.0104 | 0.1982 |
> | 5 | (1.6098, 0.6452) | (0.4435, 0.6212, 1.55) | -0.9509 | -0.9730 | 0.0646 |
> | 10 | (1.7046, 0.6363) | (0.4272, 0.5867, 1.5716) | -0.9546 | -0.9586 | 0.0139 |
> | 20 | (1.7305, 0.6341) | (0.4229, 0.5779, 1.577) | -0.9548 | -0.9550 | 0.0008 |
>
> The two bounds enclose $U^\star = -0.9548$ at every row, and the capacity violation in the last column goes to zero.

<!-- visual:f8-4 -->

Figure 8.4 plots the table: the upper bound $-g(\lambda^{(k)})$ falls from above, the feasible utility $U(f^{\text{feas}})$ rises from below, and they pinch the dashed line $U^\star$. The sandwich is the practical reason to run dual decomposition: it tells you how far you still are from the optimum without knowing the optimum.

The course's example has $n = 10$ flows on $m = 12$ links with $3$ or $4$ links per flow, random capacities uniform on $[0.1, 1]$, $U_j = \log f_j$, initial prices $\lambda = 1$ and constant step $\alpha = 3$ (EE364b, Decomposition Applications, pp. 9-11); the same two curves, $U(f^{\text{feas}})$ and $-g(\lambda)$, close in on each other within about one hundred iterations. Our own small example lets you check every number by hand.

<!-- visual:i8-2 -->

In the interactive, move the step size $\alpha$ and watch the sandwich. A small step such as $\alpha = 0.1$ is safe but slow at first: its upper bound is $-0.8551$ after five updates, against $-0.9509$ for $\alpha = 0.5$ (though it reaches $-0.9546$ by iteration 60). The step $\alpha = 0.5$ of our table is smooth. With $\alpha = 1$ the upper bound jumps up and down ($-0.6931, -0.9055, -0.8250, -0.8247, -0.3553, -0.9173, \dots$) and has not settled after 60 iterations, though every value is still a valid bound, so the *best* one so far is what you report. With $\alpha = 2$ the first update drives the price $\lambda_2$ to exactly zero, so flow 3 faces a zero price, wants an infinite rate under logarithmic utility, and the algorithm breaks down; the interactive says so instead of showing a number. Move the sliders for the capacities to see links change from binding to slack: when a link has slack at the optimum its price is driven to zero (complementary slackness).

## 8.9 Application: single-commodity network flow

### The problem

A directed graph has $p$ nodes and $n$ arcs. The variable $x_j$ is the flow (traffic, current, goods) on arc $j$. At node $i$ an external source or sink injects flow $s_i$, with $\mathbf{1}^T s = 0$ (total supply equals total demand). The **node-arc incidence matrix** $A \in \mathbb{R}^{p \times n}$ records the graph:

$$
A_{ij} = \begin{cases} 1 & \text{arc } j \text{ enters node } i,\\ -1 & \text{arc } j \text{ leaves node } i,\\ 0 & \text{otherwise.}\end{cases}
$$

**Flow conservation** says that what comes in plus what is injected equals what goes out: $Ax + s = 0$. Each arc has a convex cost $\varphi_j(x_j)$, and the total cost $\varphi(x) = \sum_j \varphi_j(x_j)$ is separable. The optimal flow problem is

$$
\begin{aligned}
\text{minimize}\quad & \sum_{j=1}^n \varphi_j(x_j)\\
\text{subject to}\quad & Ax + s = 0 .
\end{aligned}
$$

The coupling is now the equality constraint $Ax + s = 0$ and each row of it couples the arcs touching one node.

### The dual: node potentials

Attach a multiplier $\nu \in \mathbb{R}^p$ to the conservation constraints. The Lagrangian is

$$
L(x, \nu) = \varphi(x) + \nu^T (Ax + s) = \nu^T s + \sum_{j=1}^n \big( \varphi_j(x_j) + (a_j^T \nu)\, x_j \big),
$$

where $a_j$ is the $j$th column of $A$. Interpret $\nu_i$ as the **potential** at node $i$. The quantity $\Delta\nu_j = a_j^T \nu$ is the potential *difference across arc $j$*: arc $j$ enters one node (coefficient $+1$) and leaves another ($-1$), so $\Delta \nu_j$ is the potential at the head minus the potential at the tail. The dual function is

$$
g(\nu) = \nu^T s + \sum_{j=1}^n \inf_{x_j} \big( \varphi_j(x_j) + (\Delta\nu_j) x_j \big) = \nu^T s - \sum_{j=1}^n \varphi_j^\ast(-\Delta\nu_j),
$$

where $\varphi_j^\ast(y) = \sup_x (yx - \varphi_j(x))$ is the conjugate function (Boyd and Vandenberghe, *Convex Optimization*, Section 3.3). Maximize $g(\nu)$ over all $\nu \in \mathbb{R}^p$; there is no sign constraint because the constraint is an equality.

### Recovering flows, and the algorithm

If $\varphi_j$ is strictly convex, the minimizer of $\varphi_j(x_j) - y x_j$ is unique; call it $x_j^\ast(y)$. If $\varphi_j$ is differentiable, $x_j^\ast(y) = (\varphi_j')^{-1}(y)$, the inverse of the derivative. The flow on arc $j$ follows from the potential difference: $x_j = x_j^\ast(-\Delta\nu_j)$. If $x$ denotes these flows, a subgradient of $-g$ is $-(Ax + s)$, the negative of the **flow conservation residual** (the argument of Theorem 8.5, since the Lagrangian is affine in $\nu$ with coefficient $Ax + s$). Maximizing $g$ by gradient ascent gives:

Start from initial potentials $\nu$ and repeat the following three steps.

1. Determine the arc flows from the potential differences: $x_j := x_j^\ast(-\Delta\nu_j)$ for $j = 1, \dots, n$.
2. Compute the flow surplus at each node: $S_i := \tilde{a}_i^T x + s_i$ for $i = 1, \dots, p$, where $\tilde{a}_i^T$ is row $i$ of $A$.
3. Update the node potentials: $\nu_i := \nu_i + \alpha_k S_i$.

All three steps are decentralized: an arc computes its flow from the potentials at its two ends, and a node updates its potential from the surplus of the flows touching it. Flow conservation holds only in the limit, and $g(\nu)$ is a lower bound on $p^\star$ throughout.

### The electrical analogy

The algorithm is not an arbitrary invention. Take an electrical network with node-arc incidence matrix $A$ and a (possibly nonlinear) resistor in each branch. Let $x_j$ be the current in branch $j$, $s_i$ the external current injected at node $i$ (summing to zero), and $\nu_i$ the node voltage (potential). Then:

- flow conservation $Ax + s = 0$ is *Kirchhoff's current law* (KCL);
- $\Delta\nu_j = a_j^T \nu$ is the voltage across branch $j$;
- the branch current-voltage characteristic is $x_j = x_j^\ast(-\Delta\nu_j)$.

The lectures state the punchline: the currents and node potentials that a real circuit settles into *are* the optimal flows and dual variables of the flow problem, with the resistor characteristics playing the role of the cost functions. A resistor with $x = -\Delta\nu / r$ (Ohm's law: current flows from high potential to low) has cost $\varphi(x) = r x^2 / 2$, which is *half the power* $r x^2$ dissipated in the resistor. A constant factor does not change the minimizer, so the classical fact that the currents in a resistive network minimize the total dissipated power subject to KCL (Thomson's principle) is precisely the optimal flow problem. The analogy fails when flows are constrained to a domain like $x_j \ge 0$ or capacities: an ideal resistor has no capacity limit, whereas the queueing cost below blows up at $c_j$, a nonlinear resistor with an infinite-voltage wall.

<!-- visual:f8-5 -->

> **Worked example 8.8: a resistive triangle**
>
> Three nodes and three arcs: arc 1 goes $1 \to 2$, arc 2 goes $2 \to 3$ and arc 3 goes $1 \to 3$, with costs $\varphi_j(x_j) = r_j x_j^2 / 2$ and $r = (1, 2, 1)$. Two units enter at node 1 and leave at node 3: $s = (2, 0, -2)$. The incidence matrix is
>
> $A = \begin{bmatrix} -1 & 0 & -1 \\ 1 & -1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ (columns are arcs 1, 2, 3; rows are nodes 1, 2, 3).
>
> The conjugate is $\varphi_j^\ast(y) = y^2/(2 r_j)$ and $x_j^\ast(y) = y / r_j$, so $x_j = -\Delta\nu_j / r_j$ and $g(\nu) = \nu^T s - \sum_j \Delta\nu_j^2/(2 r_j)$.
>
> *Exact solution.* The direct arc 3 has resistance $1$, the two-arc path $1 \to 2 \to 3$ has resistance $1 + 2 = 3$. Currents divide inversely to resistance: the direct arc carries $\tfrac{3}{4} \cdot 2 = 1.5$ and the path carries $0.5$. So $x^\star = (0.5, 0.5, 1.5)$ and $p^\star = \tfrac12 (1 \cdot 0.25 + 2 \cdot 0.25 + 1 \cdot 2.25) = 1.5$. Potentials (defined up to adding a constant, since $\mathbf{1}^T A = 0$): taking $\nu_3 = 0$, $\Delta\nu_3 = \nu_3 - \nu_1 = -r_3 x_3 = -1.5$ gives $\nu_1 = 1.5$; $\Delta\nu_2 = \nu_3 - \nu_2 = -2(0.5) = -1$ gives $\nu_2 = 1$. Then $\nu^{\star T} s = 1.5 \cdot 2 + 0 - 0 = 3$, and $\sum_j \Delta\nu_j^2/(2r_j) = \tfrac{0.25}{2} + \tfrac{1}{4} + \tfrac{2.25}{2} = 1.5$, so $g(\nu^\star) = 1.5 = p^\star$.
>
> *The algorithm.* The matrix $L = A\,\mathrm{diag}(1/r)\,A^T$ has eigenvalues $0, 2, 3$, so $g$ has gradient Lipschitz constant $3$ and a constant step $\alpha < 2/3$ is stable. Take $\alpha = 0.5$ and $\nu = 0$. Then $x = -A^T\nu/r$ and the surplus $S = Ax + s$:
>
> | $k$ | $\nu$ | $x$ | $S$ | $g(\nu)$ |
> |---|---|---|---|---|
> | 0 | (0, 0, 0) | (0, 0, 0) | (2, 0, -2) | 0.0000 |
> | 1 | (1, 0, -1) | (1, 0.5, 2) | (-1, 0.5, 0.5) | 1.2500 |
> | 2 | (0.5, 0.25, -0.75) | (0.25, 0.5, 1.25) | (0.5, -0.25, -0.25) | 1.4375 |
> | 3 | (0.75, 0.125, -0.875) | (0.625, 0.5, 1.625) | (-0.25, 0.125, 0.125) | 1.4844 |
> | 4 | (0.625, 0.1875, -0.8125) | (0.4375, 0.5, 1.4375) | (0.125, -0.0625, -0.0625) | 1.4961 |
>
> The surplus halves and flips sign at every step (the factor $1 - 0.5 \cdot 3 = -0.5$ belongs to the eigenvalue $3$), the flows approach $(0.5, 0.5, 1.5)$, and the lower bound $g(\nu^{(k)})$ climbs to $p^\star = 1.5$. The potentials converge to the zero-mean representative of $\nu^\star$, namely $(2/3,\ 1/6,\ -5/6)$, since the updates preserve $\mathbf{1}^T\nu$ (the surpluses sum to zero).

The five-node, seven-link example in the lectures (all capacities $c_j = 1$, queueing-delay costs) reaches $p^\star = 2.48$; with a fixed step $\alpha = 1$ the dual function gets there in about $40$ iterations; the slides also compare the steps $\alpha = 0.3$ and $\alpha = 3$ for the dual function and the primal residual $\|Ax^{(k)} + s\|_2$ (EE364b, Decomposition Applications, pp. 23-27).

### Minimum queueing delay and a conjugate in closed form

Model each link as a queue with exponential arrivals at rate $x_j$ and exponential service at rate $c_j > 0$. The lectures use the cost

$$
\varphi_j(x_j) = \frac{x_j}{c_j - x_j}, \qquad \operatorname{dom} \varphi_j = [0, c_j),
$$

and describe it as the expected waiting time in the queue. Strictly speaking, for this queue (the M/M/1 queue of queueing theory) $x_j/(c_j - x_j)$ is the mean number of packets in the system. By Little's law this equals the total waiting time that all traffic on the link accumulates per unit time, since each packet spends on average $1/(c_j - x_j)$ there. Either way it is a natural congestion cost. The cost blows up as the flow approaches the capacity. The conjugate can be computed by hand, which is what makes the algorithm explicit. For $y \in \mathbb{R}$ we maximize $y x - x/(c - x)$ over $0 \le x < c$. The derivative is $y - c/(c - x)^2$, which is zero when $(c - x)^2 = c/y$. This has a root with $0 \le x < c$ only when $y \ge 1/c$ (at $y = 1/c$ the root is $x = 0$); then $c - x = \sqrt{c/y}$, and

$$
x^\ast(y) = c - \sqrt{c/y}, \qquad \varphi^\ast(y) = y\big(c - \sqrt{c/y}\big) - \frac{c - \sqrt{c/y}}{\sqrt{c/y}} = cy - 2\sqrt{cy} + 1 = (\sqrt{cy} - 1)^2 .
$$

For $y \le 1/c$ the derivative is negative on the whole domain, the maximum is at $x = 0$, $x^\ast(y) = 0$ and $\varphi^\ast(y) = 0$. So

$$
\varphi_j^\ast(y) = \begin{cases} (\sqrt{c_j y} - 1)^2 & y > 1/c_j,\\ 0 & y \le 1/c_j .\end{cases}
$$

The two pieces and their slopes agree at $y = 1/c$ (both are $0$), so the conjugate is *differentiable*, as the lecture figure remarks, which is exactly what we need for $x^\ast(y) = (\varphi^\ast)'(y)$. Numerically with $c = 1$ and $y = 4$: $x^\ast = 1 - \sqrt{1/4} = 0.5$ and $\varphi^\ast(4) = (2 - 1)^2 = 1$; direct evaluation $4(0.5) - 0.5/0.5 = 1$ agrees.

<!-- visual:f8-6 -->

Figure 8.6 shows $\varphi$, its conjugate and the "current-voltage characteristic" $x^\ast(-\Delta\nu)$ for $c = 1$. In the third panel, read the flow as a function of the potential drop. Notice the flat zero for small drops (no traffic until the potential drop $-\Delta\nu$ exceeds $1/c$; a negative drop also gives zero flow), and then the curve saturating toward the capacity $c = 1$ from below: more and more potential difference buys less and less extra flow, the nonlinear-resistor behaviour.

## 8.10 Three problems from the problem set

The homework for this part of the course (EE364b, exercise set 6) extends the ideas to three further settings. They are worth working through because each exposes a different aspect of decomposition.

### Bi-commodity network flow

Two commodities share one network. Commodity 1 has source vector $s$ and flow $x \in \mathbb{R}^n$; commodity 2 has source vector $t$ and flow $y \in \mathbb{R}^n$, with $\mathbf{1}^T s = \mathbf{1}^T t = 0$. Both obey conservation, $Ax + s = 0$ and $Ay + t = 0$, but the cost on arc $i$ depends on both, $\varphi_i(x_i, y_i)$, convex and (by assumption in the problem) *strictly* convex. A cost of the form $f_i(x_i + y_i)$ would not be strictly convex, which the problem sets aside to avoid complications. The coupling between the two commodities is inside the arc cost, and the conservation constraints couple the arcs.

*Dual decomposition.* Use potentials $\nu$ for commodity 1 and $\mu$ for commodity 2:

$$
L = \nu^T s + \mu^T t + \sum_{i=1}^n \Big( \varphi_i(x_i, y_i) + (a_i^T \nu)\, x_i + (a_i^T \mu)\, y_i \Big),
$$

so $g(\nu, \mu) = \nu^T s + \mu^T t - \sum_i \varphi_i^\ast(-a_i^T\nu, -a_i^T\mu)$ where $\varphi_i^\ast$ is the conjugate of the two-variable function. The arc subproblem is a two-variable convex problem: $(x_i, y_i) = \operatorname{argmin}\ \varphi_i(x, y) + (a_i^T\nu)\, x + (a_i^T\mu)\, y$. The update is $\nu := \nu + \alpha (Ax + s)$, $\mu := \mu + \alpha (Ay + t)$. Strict convexity of $\varphi_i$ makes each arc minimizer unique. For the instance below, $\varphi_i$ is even strongly convex: its Hessian $2\mathbf{1}\mathbf{1}^T + 2\epsilon I$ is at least $2\epsilon I$. The proof of Theorem 8.3 then carries over, with the arc prices $(a_i^T\nu, a_i^T\mu)$ in place of $\nu$ and the conservation residuals $Ax + s$, $Ay + t$ in place of $y_2 - y_1$: $g$ is differentiable and the flows converge when the potentials do.

*The instance of the problem.* $\varphi_i(x_i, y_i) = (x_i + y_i)^2 + \epsilon (x_i^2 + y_i^2)$ on $\mathbb{R}_+^2$ with $\epsilon = 0.1$. The arc subproblem is $\min_{x, y \ge 0}\ (x + y)^2 + \epsilon (x^2 + y^2) + \alpha x + \beta y$, where $\alpha = a_i^T\nu$ and $\beta = a_i^T\mu$ (not the step size, which here is a constant $0.1$ per the problem). Its closed form is in Exercise 15. The data file of the problem set, with the network and the sources, is not part of our corpus, so we do not reproduce its numerical results here.

### Distributed lasso

The $\ell_1$-regularized least-squares problem

$$
\text{minimize}\quad f(z) = \tfrac12 \left\| \begin{bmatrix} A_1 & 0 & B_1 \\ 0 & A_2 & B_2 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ y \end{bmatrix} - \begin{bmatrix} c_1 \\ c_2 \end{bmatrix} \right\|_2^2 + \lambda \left\| \begin{bmatrix} x_1 \\ x_2 \\ y \end{bmatrix} \right\|_1
$$

has local variables $x_1, x_2$ for two systems and a common variable $y \in \mathbb{R}^p$. Because the two block rows touch different $x_i$, the quadratic term is the sum $\tfrac12\|A_1x_1 + B_1y - c_1\|^2 + \tfrac12\|A_2x_2 + B_2y - c_2\|^2$, and the $\ell_1$ norm splits too: $\lambda\|x_1\|_1 + \lambda\|x_2\|_1 + \lambda\|y\|_1$. The complicating variable is $y$.

*Primal decomposition.* With $r_i = A_i x_i + B_i y - c_i$,

$$
\varphi_i(y) = \min_{x_i}\ \tfrac12 \|A_i x_i + B_i y - c_i\|_2^2 + \lambda \|x_i\|_1 ,
$$

and the master problem is $\min_y\ \varphi_1(y) + \varphi_2(y) + \lambda\|y\|_1$. By Theorem 8.1 (the block of the subgradient belonging to $x_i$ contains $0$ at the subproblem optimum, and the quadratic is smooth in $y$) a subgradient of $\varphi_i$ at $y$ is $B_i^T r_i$, evaluated at the optimal $x_i$. The subgradient of the master objective is $g = B_1^T r_1 + B_2^T r_2 + \lambda\,\mathrm{sign}(y)$, with $\mathrm{sign}(0)$ any element of $[-1, 1]$, and the update is $y := y - \alpha_k g$.

*Dual decomposition.* Give each system a copy $y_1, y_2$ with $y_1 = y_2$ and split the $y$ penalty, $\tfrac\lambda2\|y_1\|_1 + \tfrac\lambda2\|y_2\|_1$. System $i$ solves

$$
\min_{x_i, y_i}\ \tfrac12 \|A_i x_i + B_i y_i - c_i\|_2^2 + \lambda\|x_i\|_1 + \tfrac\lambda2\|y_i\|_1 \pm \nu^T y_i
$$

(sign $+$ for $i = 1$, $-$ for $i = 2$) and the price update is $\nu := \nu - \alpha_k (y_2 - y_1)$. Each subproblem is itself a small lasso problem. *Condition for convergence of the primal variables:* by Theorem 8.3, in its version with strong convexity in all variables, it suffices that the quadratic $\tfrac12\|A_i x_i + B_i y_i - c_i\|_2^2$ is strongly convex in $(x_i, y_i)$. Its Hessian is $M_i^T M_i$ with $M_i = \begin{bmatrix} A_i & B_i \end{bmatrix}$, so this holds exactly when $M_i$ has *full column rank* (then $M_i^T M_i$ is positive definite, and its smallest eigenvalue serves as $m$). The $\ell_1$ terms and the linear price term are convex, so they do not destroy strong convexity. Then $x_i^{(k)}$ and $y_i^{(k)}$ converge whenever the prices do. For Gaussian random data with $n_1 + p = 110 \le m_1 = 250$ and $n_2 + p = 210 \le m_2 = 300$, full column rank holds with probability one; this is the check the problem asks for.

*The regularization level.* The solution is $z^\star = 0$ exactly when $0 \in \partial f(0)$. With $M$ the stacked matrix above and $c = (c_1, c_2)$, the subdifferential at $0$ is $-M^T c + \lambda[-1,1]^N$, so $z^\star = 0$ if and only if $\|M^T c\|_\infty \le \lambda$. That is $\lambda_{\max} = \|M^T c\|_\infty$, and the problem asks for $\lambda = 0.1\,\lambda_{\max}$. The problem's numerical part (CVX or an equivalent solver, instance $n_1 = 100$, $n_2 = 200$, $p = 10$, random Gaussian data) is a programming task; our verification script reproduces the *structure* of the two decompositions on a smaller instance rather than the exact figures.

### Parallel subgradient computation

The last problem is about computing, not mathematics: how fast can a subgradient of $f(x) = \max_{j = 1, \dots, m} a_j^T x$ be computed? A subgradient at $x$ is $a_{j^\star}$ where $j^\star$ attains the maximum (Chapter 1, Section 1.3). The cost is $m$ inner products of length $n$, i.e. about $2mn$ floating-point operations, plus a comparison of $m$ numbers. The problem takes $n = 100 \times 10^6$ and $m = 4$, so the data matrix has $mn = 4 \times 10^8$ entries, which at 8 bytes each occupies $3.2$ gigabytes. The $m$ inner products are independent: split them across workers, then compare the $m$ results. The library Dask expresses this with delayed tasks, and the problem asks you to compare a plain loop, Dask and a single vectorized matrix-vector product with `numpy.matmul` and `numpy.argmax`, and to display the computation graph.

Two lessons connect to this chapter. First, the same structure appears whenever the master problem needs a subgradient built from many independent pieces: the cost is the *maximum over pieces*, which parallelizes perfectly in the pieces. Second, the best possible speedup is limited by the number of independent pieces (here $m = 4$), by the number of cores, and by the memory bandwidth to stream $3.2$ GB, so a vectorized library call can rival or beat explicit task-level parallelism; whether it does is an empirical question the problem asks you to measure on your own machine, and we report no timings.

## 8.11 Exercises

1. **(Concept)** Which of the following problems are separable, in the sense of Section 8.2? (a) Minimize $x_1^2 + 3x_2$ over $x_1 \ge 0$, $x_2 \ge 1$. (b) Minimize $\max\{(x_1 - 1)^2, (x_2 - 2)^2\}$ over $x_1 \in C_1$, $x_2 \in C_2$. (c) Minimize $(x_1 - x_2)^2$ over $x_1 \in [0, 1]$, $x_2 \in [0, 1]$. For the problem that is not separable, name a complicating variable. Finally, a dense solver costs $n^3$ operations on a problem with $n$ variables; if a separable problem splits into $K$ equal blocks, what fraction of the cost remains when the blocks are solved one after the other, and when they are solved on $K$ processors?
2. **(Computation)** Let $f_1(x_1, y) = x_1^2 + (x_1 - y)^2$ and $f_2(x_2, y) = 3(x_2 - y)^2 + (x_2 - 4)^2$, all variables scalar. Find $\varphi_1(y)$ and $\varphi_2(y)$. At $y = 1$ compute the minimizers $x_1, x_2$ and the subgradients $g_1, g_2$ obtained from the subproblems (Theorem 8.1), and the new $y$ after one primal decomposition step with $\alpha = 0.2$. Find $y^\star$ and $p^\star$ from the master problem.
3. **(Computation)** For the problem of Exercise 2, form the dual decomposition. Compute $g_1(\nu)$, $g_2(\nu)$, $g(\nu)$, the maximizer $\nu^\star$ and $g(\nu^\star)$, and check that the dual minimizers agree, $y_1 = y_2$, at $\nu^\star$. Then take one dual subgradient step from $\nu = 0$ with $\alpha = 0.5$ and report $g$ at the new price.
4. **(Proof)** Using only the definitions of Section 8.4, prove that $g(\nu) = g_1(\nu) + g_2(\nu)$ is concave and that $g(\nu) \le p^\star$ for every $\nu$.
5. **(Concept)** For each statement say whether it describes primal decomposition, dual decomposition, or both. (a) Every iterate is feasible for the original problem. (b) Every iterate gives a lower bound on $p^\star$. (c) The master variable is a resource allocation. (d) The master variable is a price. (e) The subproblems can be solved in parallel. (f) The method can fail to recover a primal solution if the $f_i$ are not strictly convex.
6. **(Proof)** Take $f_1(y_1) = y_1$ and $f_2(y_2) = -y_2$ with the extra constraints $y_1, y_2 \in [-1, 1]$ and no private variables. (a) Compute $g_1$, $g_2$, $g$ and $\nu^\star$. (b) Show that at $\nu^\star$ the dual subproblems have solutions $y_1 = 1$ and $y_2 = -1$ even though the primal problem requires $y_1 = y_2$. (c) Replace $f_i$ by $f_i + \epsilon y_i^2$ with $\epsilon = 1/2$ and show that the subproblem solutions now agree at $\nu^\star$.
7. **(Computation)** Two plants must produce at least $8$ units in total. Plant 1 costs $x_1^2$ and plant 2 costs $3x_2^2$. Write the coupling constraint as $h_1(x_1) + h_2(x_2) \le 0$ with $h_i(x_i) = 4 - x_i$. Find the dual function, the optimal price $\lambda^\star$ and $p^\star$. Run the projected dual subgradient method from $\lambda = 0$ with $\alpha = 2$ for two updates, and from the dual iterate at $k = 2$ build the feasible allocation of Example 8.5 and its cost.
8. **(Concept)** Two plants each minimize $(x_i - 1)^2$ and share the limit $x_1 + x_2 \le 5$, written with $h_i(x_i) = x_i - 2.5$. What is the optimal price, and why? Run the dual method from $\lambda = 1$ with $\alpha = 0.5$ and describe what the positive part $(\cdot)_+$ does.
9. **(Computation)** A system has five public variables $y = (y_1, \dots, y_5)$ on two nets: net 1 contains $y_1, y_2, y_3$ and net 2 contains $y_4, y_5$. Write $E$ and $E^T E$. For $y = (1, 2, 6, 3, 5)$ compute $\hat{z}$ and the residual $y - E\hat{z}$, check that $E^T(y - E\hat{z}) = 0$, and apply one price update from $\nu = 0$ with $\alpha = 0.5$.
10. **(Proof)** Let $E$ be a netlist matrix (each row has a single $1$, each column has at least one $1$). Prove that $E^T E$ is diagonal and invertible, that $\hat{z} = (E^T E)^{-1} E^T y$ is the vector of net averages, and that $\hat{z}$ minimizes $\|y - E z\|_2^2$.
11. **(Application)** Use the network of Example 8.7 ($R$ and $c = (1, 2)$, logarithmic utilities). Starting from the prices $\lambda = (2, 1)$, compute the flows, the margins $s$, the dual upper bound $-g(\lambda)$, the feasible flows $f^{\text{feas}}$ and their utility, and the updated prices with $\alpha = 0.5$. Verify the sandwich $U(f^{\text{feas}}) \le U^\star \le -g(\lambda)$ with $U^\star = -0.9548$.
12. **(Application)** Three flows share one link of capacity $c = 12$ with utilities $U_j(f_j) = w_j \log f_j$ and weights $w = (1, 2, 3)$. (a) Find the optimal price and flows. (b) Run two steps of the dual method from $\lambda = 1$ with $\alpha = 0.1$. (c) Compute $f^{\text{feas}}$ at each price and explain what you observe.
13. **(Computation)** Repeat Example 8.8 with unit resistances $r = (1, 1, 1)$ and $s = (3, 0, -3)$. Find the optimal flows, potentials with $\nu_3 = 0$, and $p^\star$. Then do one dual step from $\nu = 0$ with $\alpha = 0.25$, and report the new flows, the surplus and $g$.
14. **(Computation)** (a) Derive the conjugate of the queueing cost $\varphi(x) = x/(c - x)$ on $[0, c)$ for $y > 1/c$ (the derivation of Section 8.9, in your own words). (b) For $c = 2$ evaluate $x^\ast(1)$ and $\varphi^\ast(1)$, and $\varphi^\ast(0.3)$. (c) Show that $\varphi^\ast$ is differentiable at $y = 1/c$. (d) With $c = 1$, what potential drop $-\Delta\nu$ drives a flow of $0.8$?
15. **(Computation)** (Adapted from Problem Set 6, exercise 6.1.) Show that for $\epsilon = 0.1$ the problem $\min_{x, y \ge 0}\ (x + y)^2 + \epsilon (x^2 + y^2) + \alpha x + \beta y$ has an interior solution only if $\begin{bmatrix} 2 + 2\epsilon & 2 \\ 2 & 2 + 2\epsilon \end{bmatrix}^{-1} \begin{bmatrix} -\alpha \\ -\beta \end{bmatrix} \succeq 0$, and otherwise has a solution with one coordinate equal to zero. Solve it for $(\alpha, \beta) = (-3, -1)$, $(-6, -5.5)$ and $(1, 2)$. Then write the dual decomposition algorithm for the bi-commodity problem with these arc costs.
16. **(Application)** (Adapted from Problem Set 6, exercise 6.2.) Consider the distributed lasso with $n_1 = n_2 = p = 1$, $A_1 = 1$, $B_1 = 1$, $c_1 = 1$, $A_2 = 2$, $B_2 = 1$, $c_2 = 2$. (a) Find $\lambda_{\max}$ and check that $z^\star = 0$ at $\lambda = \lambda_{\max}$. (b) For $\lambda = 0.3$ find the optimal $x_1$ for subsystem 1 at $y = 0.5$ and the resulting subgradient $g_1 = B_1^T r_1$ of $\varphi_1$ at $y = 0.5$. Confirm it by differentiating $\varphi_1$.
17. **(Application)** (Adapted from Problem Set 6, exercise 6.3.) (a) For $a_1 = (1, 2, 0)$, $a_2 = (0, 1, 3)$, $a_3 = (-1, 0, 2)$ and $x = (2, 0, 1)$, compute a subgradient of $f(x) = \max_j a_j^T x$. (b) For $m = 4$ and $n = 10^8$, how much memory does the data $a_1, \dots, a_m$ occupy in 8-byte floats, how many floating-point operations does one subgradient take, and what is the largest speedup that can be had by running the $m$ inner products on separate workers?

### Solutions

> **Solution 8.1**
>
> (a) Separable: the objective is $f_1(x_1) + f_2(x_2)$ with $f_1 = x_1^2$, $f_2 = 3x_2$, and the constraints involve one block each. (b) Separable by the rule of Section 8.2: $\Psi(f_1, f_2) = \max\{f_1, f_2\}$ is nondecreasing in each argument with $f_1 = (x_1 - 1)^2$, $f_2 = (x_2 - 2)^2$. Minimize each separately. (c) Not separable, because $(x_1 - x_2)^2$ multiplies the two blocks together. Taking $y = x_2$ as the complicating variable gives $f_1(x_1, y) = (x_1 - y)^2$ and $f_2 = 0$ (the constraint $y \in [0, 1]$ goes to the master); with $y$ fixed, the problem in $x_1$ stands alone.
>
> Cost: $K$ blocks of $n/K$ variables cost $K (n/K)^3 = n^3 / K^2$, a fraction $1/K^2$, sequentially. On $K$ processors the elapsed time is that of one block, $(n/K)^3 = n^3/K^3$, a fraction $1/K^3$. For $K = 2$: $1/4$ and $1/8$, as in Example 8.1.

> **Solution 8.2**
>
> Subproblem 1: $\partial f_1/\partial x_1 = 2x_1 + 2(x_1 - y) = 0$ gives $x_1 = y/2$ and $\varphi_1(y) = y^2/4 + y^2/4 = y^2/2$. Subproblem 2: $6(x_2 - y) + 2(x_2 - 4) = 0$ gives $x_2 = (3y + 4)/4$. Then $x_2 - y = (4 - y)/4$ and $x_2 - 4 = 3(y - 4)/4$, so $\varphi_2(y) = 3(4 - y)^2/16 + 9(4 - y)^2/16 = \tfrac34 (y - 4)^2$.
>
> At $y = 1$: $x_1 = 0.5$, $x_2 = 7/4 = 1.75$. Subgradients $g_i = \partial f_i / \partial y$: $g_1 = -2(x_1 - y) = -2(0.5 - 1) = 1$, $g_2 = -6(x_2 - y) = -6(0.75) = -4.5$. Check against $\varphi_1'(1) = 1$ and $\varphi_2'(1) = \tfrac32 (1 - 4) = -4.5$. The step: $y^{+} = 1 - 0.2(1 - 4.5) = 1 + 0.7 = 1.7$.
>
> Master: $\varphi_1' + \varphi_2' = y + \tfrac32 (y - 4) = \tfrac52 y - 6 = 0$ gives $y^\star = 12/5 = 2.4$ and $p^\star = \tfrac12 (2.4)^2 + \tfrac34 (1.6)^2 = 2.88 + 1.92 = 4.8$.

> **Solution 8.3**
>
> Dual subproblem 1 is $\min_{x_1, y_1}\ x_1^2 + (x_1 - y_1)^2 + \nu y_1$. The gradient conditions are $2x_1 + 2(x_1 - y_1) = 0$ and $-2(x_1 - y_1) + \nu = 0$, and the first gives $x_1 = y_1/2$. Then the second reads $2(y_1 - x_1) = y_1 = -\nu$, so $y_1 = -\nu$ and $x_1 = -\nu/2$. The value is $g_1(\nu) = \nu^2/4 + \nu^2/4 - \nu^2 = -\nu^2/2$.
>
> Dual subproblem 2 is $\min\ 3(x_2 - y_2)^2 + (x_2 - 4)^2 - \nu y_2$. The conditions are $6(x_2 - y_2) + 2(x_2 - 4) = 0$ and $-6(x_2 - y_2) - \nu = 0$. The second gives $x_2 - y_2 = -\nu/6$; the first then gives $-\nu + 2x_2 - 8 = 0$, so $x_2 = 4 + \nu/2$ and $y_2 = x_2 + \nu/6 = 4 + 2\nu/3$. The value is $g_2(\nu) = 3\nu^2/36 + \nu^2/4 - \nu(4 + 2\nu/3) = \nu^2/12 + \nu^2/4 - 4\nu - 2\nu^2/3 = -\nu^2/3 - 4\nu$.
>
> Sum: $g(\nu) = -\nu^2/2 - \nu^2/3 - 4\nu = -\tfrac56 \nu^2 - 4\nu$. Then $g'(\nu) = -\tfrac53 \nu - 4 = 0$ gives $\nu^\star = -12/5 = -2.4$ and $g(\nu^\star) = -\tfrac56 (5.76) + 9.6 = -4.8 + 9.6 = 4.8 = p^\star$. At $\nu^\star$: $y_1 = 2.4$ and $y_2 = 4 - 1.6 = 2.4$, in agreement with $y^\star$.
>
> Step: $y_1 = 0$ and $y_2 = 4$ at $\nu = 0$; $\nu^{+} = 0 - 0.5(4 - 0) = -2$. Then $g(-2) = -\tfrac56 (4) + 8 = 14/3 \approx 4.6667$, below $p^\star = 4.8$ as it must be.

> **Solution 8.4**
>
> For fixed $(x_1, y_1, x_2, y_2)$ the quantity $f_1(x_1, y_1) + f_2(x_2, y_2) + \nu^T(y_1 - y_2)$ is an affine function of $\nu$. The dual function $g(\nu)$ is the pointwise infimum of these affine functions, taken over all $(x_1, y_1, x_2, y_2)$ in the domain. A pointwise infimum of affine functions is concave. In detail, write $\ell(\nu)$ for the affine function belonging to one fixed point. For $\theta \in [0, 1]$, $\ell(\theta \nu + (1-\theta)\nu') = \theta \ell(\nu) + (1 - \theta)\ell(\nu') \ge \theta g(\nu) + (1 - \theta) g(\nu')$, because each $\ell$ is at least the infimum $g$. Taking the infimum of the left side over all fixed points gives $g(\theta\nu + (1-\theta)\nu') \ge \theta g(\nu) + (1-\theta) g(\nu')$, which is concavity.
>
> Weak duality: let $(x_1, y, x_2, y)$ be any feasible point (so $y_1 = y_2 = y$). Then $\nu^T(y_1 - y_2) = 0$, so the Lagrangian equals the objective there, and $g(\nu) \le L \le$ objective. Taking the infimum of the objective over feasible points gives $g(\nu) \le p^\star$.

> **Solution 8.5**
>
> (a) Primal decomposition: the master chooses $y$ (or $t$), and every subproblem is solved at the same $y$, so each iterate is a valid point. (b) Dual decomposition: $g(\nu) \le p^\star$ at every $\nu$. (c) Primal. (d) Dual. (e) Both. (f) Dual: without strict convexity the subproblem solutions need not converge to a consensus (Exercise 6); primal decomposition does not suffer from this because it fixes $y$.

> **Solution 8.6**
>
> (a) $g_1(\nu) = \inf_{y \in [-1, 1]} (1 + \nu) y = -|1 + \nu|$. $g_2(\nu) = \inf_{y \in [-1, 1]} (-1 - \nu) y = -|1 + \nu|$. So $g(\nu) = -2|1 + \nu|$, maximized at $\nu^\star = -1$ with $g = 0$; the primal objective is $y - y = 0$ for every feasible $y_1 = y_2$, so $p^\star = 0$ (strong duality).
>
> (b) At $\nu = -1$ both objectives are identically zero: $(1 + \nu) y_1 = 0$ and $(-1 - \nu) y_2 = 0$. Every $y_i \in [-1, 1]$ is a minimizer, and a solver may return $y_1 = 1$, $y_2 = -1$. The residual $y_2 - y_1 = -2$ is a valid subgradient of $-g$ at $\nu^\star$ (the subdifferential there is the interval $[-2, 2]$), yet the update would move the price away from the optimum: $\nu^{+} = -1 + 2\alpha$. Away from $\nu^\star$ the solutions are unique, $y_1 = -\operatorname{sign}(1 + \nu)$ and $y_2 = \operatorname{sign}(1 + \nu)$, so $|y_2 - y_1| = 2$ at every price $\nu \ne -1$. With a diminishing step ($\alpha_k \to 0$, $\sum_k \alpha_k = \infty$) each update moves $\nu$ by $2\alpha_k$ toward $-1$, so the prices converge to $\nu^\star = -1$, while the consensus violation stays at size $2$ forever. This is exactly Warning 8.1. The curvature hypothesis of Theorem 8.3 fails, because $f_1$ and $f_2$ are linear.
>
> (c) With $\epsilon = 1/2$: subproblem 1 minimizes $y_1 + \tfrac12 y_1^2 + \nu y_1$, so $y_1 = -(1 + \nu)$; subproblem 2 minimizes $-y_2 + \tfrac12 y_2^2 - \nu y_2$, so $y_2 = 1 + \nu$ (both inside $[-1, 1]$ near $\nu = -1$). At $\nu^\star = -1$ both equal $0$: consensus. The regularized dual is $g(\nu) = -(1 + \nu)^2$, maximized at $\nu = -1$, and $y_2 - y_1 = 2(1 + \nu) \to 0$. The regularization has changed the problem slightly (its optimal value is still $0$ here).

> **Solution 8.7**
>
> With price $\lambda$, plant 1 minimizes $x_1^2 + \lambda(4 - x_1)$, so $x_1 = \lambda/2$; plant 2 minimizes $3x_2^2 + \lambda(4 - x_2)$, so $x_2 = \lambda/6$. Then $g(\lambda) = 8\lambda - \lambda^2/4 - \lambda^2/12 = 8\lambda - \lambda^2/3$. Setting $g' = 8 - 2\lambda/3 = 0$ gives $\lambda^\star = 12$ and $g(\lambda^\star) = 96 - 48 = 48$. Check directly: $x_1 = 6$, $x_2 = 2$, cost $36 + 12 = 48$ and $2x_1 = 12 = 6x_2$.
>
> The update is $\lambda^{+} = \lambda + 2(8 - x_1 - x_2) = \lambda + 2(8 - 2\lambda/3) = 16 - \lambda/3$. From $\lambda = 0$: the first update gives $16$; the second gives $16 - 16/3 = 32/3 \approx 10.667$.
>
> At the iterate $\lambda = 16$ ($k = 2$): $x_1 = 8$, $x_2 = 8/3$, $h_1 = -4$, $h_2 = 4 - 8/3 = 4/3$, $t = (h_1 - h_2)/2 = (-4 - 4/3)/2 = -8/3$. Feasible allocation $x_1 = 4 - t = 20/3$, $x_2 = 4 + t = 4/3$, cost $(20/3)^2 + 3(4/3)^2 = 400/9 + 48/9 = 448/9 \approx 49.78$, which is above $p^\star = 48$ and has $g(16) = 128 - 256/3 = 128/3 \approx 42.67$ below it.

> **Solution 8.8**
>
> The unconstrained minimizers are $x_1 = x_2 = 1$ with total $2 \le 5$, so the constraint is inactive and the optimal price is $\lambda^\star = 0$ (complementary slackness: $\lambda^\star (5 - x_1 - x_2) = 0$ with slack $3 > 0$). A price is a *reward for scarcity*; here nothing is scarce.
>
> With $h_1 + h_2 = x_1 + x_2 - 5$, the subproblems minimize $(x_i - 1)^2 + \lambda(x_i - 2.5)$, so $x_i = 1 - \lambda/2$. At $\lambda = 1$: $x_i = 0.5$, usage $1$, margin $1 - 5 = -4$. Update: $\lambda^{+} = (1 + 0.5(-4))_+ = (-1)_+ = 0$. The positive part stops the price from becoming negative. A negative price would *reward* the subsystems for every unit of the shared resource they use, pushing them to use more than they need. At $\lambda = 0$: $x_i = 1$, $h_1 + h_2 = -3 < 0$, the update would be $(0 - 1.5)_+ = 0$, and the method has converged.

> **Solution 8.9**
>
> $E$ is $5 \times 2$ with rows $(1, 0), (1, 0), (1, 0), (0, 1), (0, 1)$, and $E^TE = \mathrm{diag}(3, 2)$. Then $E^T y = (1 + 2 + 6,\ 3 + 5) = (9, 8)$ and $\hat{z} = (9/3,\ 8/2) = (3, 4)$. Residual: $y - E\hat{z} = (1 - 3,\ 2 - 3,\ 6 - 3,\ 3 - 4,\ 5 - 4) = (-2, -1, 3, -1, 1)$. Check: $E^T$ of it is $(-2 - 1 + 3,\ -1 + 1) = (0, 0)$. Price update: $\nu^{+} = 0 + 0.5(-2, -1, 3, -1, 1) = (-1, -0.5, 1.5, -0.5, 0.5)$, with the prices on each net summing to zero.

> **Solution 8.10**
>
> Each row of $E$ has a single $1$, so the columns of $E$ have disjoint supports (each row index belongs to exactly one net). The $(p, q)$ entry of $E^T E$ is the inner product of columns $p$ and $q$, which is $0$ for $p \ne q$ (disjoint supports) and the number $n_p$ of ones in column $p$ for $p = q$. Each column has at least one $1$, so $n_p \ge 1$ and $E^T E = \mathrm{diag}(n_1, \dots, n_N)$ is invertible. Also $(E^T y)_p$ is the sum of the entries of $y$ on net $p$, so $\hat{z}_p = (E^T y)_p / n_p$ is the average on net $p$.
>
> The function $z \mapsto \|y - Ez\|^2$ is convex and differentiable with gradient $-2E^T(y - Ez)$. Setting this to zero gives the normal equations $E^TE z = E^T y$, solved by $\hat{z}$. Equivalently, $\|y - Ez\|^2 = \sum_p \sum_{k \in \text{net } p} (y_k - z_p)^2$, minimized for each $p$ by the mean.

> **Solution 8.11**
>
> $\Lambda = R^T\lambda = (\lambda_1 + \lambda_2,\ \lambda_1,\ \lambda_2) = (3, 2, 1)$, so $f = (1/3, 1/2, 1)$. Traffic $Rf = (1/3 + 1/2,\ 1/3 + 1) = (5/6, 4/3)$, margins $s = c - Rf = (1/6, 2/3)$. The dual bound is $-g(\lambda) = \lambda^T c - \sum_j (1 + \log\Lambda_j) = (2 + 2) - (3 + \log 3 + \log 2 + 0) = 1 - \log 6 \approx -0.7918$.
>
> Load ratios: $\eta = ((5/6)/1,\ (4/3)/2) = (5/6, 2/3)$. Flow 1 uses both links: divisor $\max\{5/6, 2/3\} = 5/6$. Flow 2 uses link 1: $5/6$. Flow 3 uses link 2: $2/3$. So $f^{\text{feas}} = (0.4,\ 0.6,\ 1.5)$. Check: $0.4 + 0.6 = 1 \le 1$ and $0.4 + 1.5 = 1.9 \le 2$. Utility $\log(0.4 \cdot 0.6 \cdot 1.5) = \log 0.36 \approx -1.0217$.
>
> Update: $\lambda^{+} = (2 - 0.5/6,\ 1 - 0.5 \cdot 2/3) = (23/12, 2/3) \approx (1.9167, 0.6667)$. Sandwich: $-1.0217 \le -0.9548 \le -0.7918$. ✓.

> **Solution 8.12**
>
> (a) With $U_j = w_j \log f_j$, $\operatorname{argmax}(w_j \log f - \lambda f) = w_j/\lambda$. The link is saturated: $\sum_j w_j/\lambda = 6/\lambda = 12$, so $\lambda^\star = 0.5$ and $f^\star = (2, 4, 6)$: rates proportional to the weights.
>
> (b) From $\lambda = 1$: $f = (1, 2, 3)$, traffic $6$, margin $s = 12 - 6 = 6$, $\lambda^{+} = 1 - 0.1(6) = 0.4$. Next: $f = (2.5, 5, 7.5)$, traffic $15$, margin $-3$, $\lambda^{+} = 0.4 + 0.3 = 0.7$. (The price overshoots $0.5$ and then returns.)
>
> (c) At $\lambda = 1$: traffic $6$, $\eta = 6/12 = 0.5$ and $f^{\text{feas}} = f/0.5 = (2, 4, 6)$. At $\lambda = 0.4$: traffic $15$, $\eta = 1.25$ and $f^{\text{feas}} = (2.5, 5, 7.5)/1.25 = (2, 4, 6)$. In both cases the rescaled flows are *exactly optimal*. Reason: with one link every $f_j = w_j/\lambda$ is proportional to $w_j$, and rescaling to saturate the link, $c f / \sum f$, always yields $c w_j/\sum w$, the optimum. This is special to a single link with logarithmic utilities; with several links (Example 8.7) the rescaling is only feasible, not optimal.

> **Solution 8.13**
>
> With equal resistances the direct arc 3 has resistance $1$ and the path $1 \to 2 \to 3$ has resistance $2$, so the direct arc carries $2/3$ of $3$, namely $2$, and the path carries $1$: $x^\star = (1, 1, 2)$, $p^\star = \tfrac12(1 + 1 + 4) = 3$. Potentials with $\nu_3 = 0$: $\Delta\nu_3 = \nu_3 - \nu_1 = -2$ gives $\nu_1 = 2$; $\Delta\nu_2 = \nu_3 - \nu_2 = -1$ gives $\nu_2 = 1$. Check arc 1: $\Delta\nu_1 = \nu_2 - \nu_1 = -1 = -r_1 x_1$ ✓. $g(\nu^\star) = \nu^{\star T}s - \sum_j \Delta\nu_j^2/2 = 6 - (1 + 1 + 4)/2 = 3$ ✓.
>
> Dual step: at $\nu = 0$ all flows are $0$, so the surplus is $S = s = (3, 0, -3)$ and $\nu^{+} = 0.25 (3, 0, -3) = (0.75, 0, -0.75)$. Potential differences: $\Delta\nu_1 = \nu_2 - \nu_1 = -0.75$, $\Delta\nu_2 = \nu_3 - \nu_2 = -0.75$, $\Delta\nu_3 = \nu_3 - \nu_1 = -1.5$. Flows $x = -\Delta\nu = (0.75, 0.75, 1.5)$. Surplus: node 1: $-x_1 - x_3 + 3 = 0.75$; node 2: $x_1 - x_2 + 0 = 0$; node 3: $x_2 + x_3 - 3 = -0.75$. Value: $\nu^T s = 0.75 \cdot 3 + (-0.75)(-3) = 4.5$ and $\sum\Delta\nu_j^2/2 = (0.5625 + 0.5625 + 2.25)/2 = 1.6875$, so $g = 2.8125 \le 3$ ✓.

> **Solution 8.14**
>
> (a) $\varphi^\ast(y) = \sup_{0 \le x < c} (yx - x/(c - x))$. The derivative of the bracket is $y - c/(c - x)^2$, which decreases in $x$ (the bracket is concave). For $y > 1/c$ the derivative vanishes at $(c - x)^2 = c/y$, i.e. $x^\ast = c - \sqrt{c/y} \in (0, c)$. Substituting, with $u = \sqrt{c/y}$: $y(c - u) - (c - u)/u = yc - yu - c/u + 1$, and since $yu = \sqrt{cy}$ and $c/u = \sqrt{cy}$, the value is $cy - 2\sqrt{cy} + 1 = (\sqrt{cy} - 1)^2$.
>
> (b) $c = 2$, $y = 1$: $x^\ast = 2 - \sqrt2 \approx 0.5858$ and $\varphi^\ast(1) = (\sqrt2 - 1)^2 = 3 - 2\sqrt2 \approx 0.1716$; check $1 \cdot 0.5858 - 0.5858/(2 - 0.5858) = 0.5858 - 0.4142 = 0.1716$ ✓. For $y = 0.3 \le 1/c = 0.5$: $x^\ast = 0$ and $\varphi^\ast(0.3) = 0$.
>
> (c) For $y > 1/c$, $\varphi^{\ast\prime}(y) = (\sqrt{cy} - 1)\sqrt{c/y}$, which tends to $0$ as $y \downarrow 1/c$; for $y < 1/c$ the derivative is $0$. Both one-sided derivatives are $0$, so $\varphi^\ast$ is differentiable there. (Also $\varphi^{\ast\prime} = x^\ast$: at $y > 1/c$, $(\sqrt{cy} - 1)\sqrt{c/y} = c - \sqrt{c/y}$ ✓.)
>
> (d) A flow of $0.8$ with $c = 1$ needs $y = \varphi'(0.8) = c/(c - x)^2 = 1/0.04 = 25$, so the potential drop is $-\Delta\nu = 25$. Check with $x^\ast(25) = 1 - \sqrt{1/25} = 0.8$ ✓.

> **Solution 8.15**
>
> Gradient conditions for an interior solution: $2(x + y) + 2\epsilon x + \alpha = 0$ and $2(x + y) + 2\epsilon y + \beta = 0$, i.e. $\begin{bmatrix} 2 + 2\epsilon & 2 \\ 2 & 2 + 2\epsilon \end{bmatrix} (x, y)^T = -(\alpha, \beta)^T$. The matrix is positive definite for $\epsilon > 0$ (it equals $2\epsilon I + 2 \mathbf{1}\mathbf{1}^T$), so the objective is strictly convex and the solution unique. If the interior solution of this linear system is nonnegative it is the answer. Otherwise a nonnegativity constraint is active and the optimum has $x = 0$ or $y = 0$: with $x = 0$, minimizing $(1 + \epsilon) y^2 + \beta y$ gives $y = \max\{0, -\beta/(2 + 2\epsilon)\}$, and similarly $x = \max\{0, -\alpha/(2 + 2\epsilon)\}$ when $y = 0$; the correct one satisfies the KKT conditions.
>
> With $\epsilon = 0.1$ the matrix is $\begin{bmatrix} 2.2 & 2 \\ 2 & 2.2 \end{bmatrix}$ with determinant $0.84$ and inverse $\tfrac{1}{0.84}\begin{bmatrix} 2.2 & -2 \\ -2 & 2.2 \end{bmatrix}$.
>
> $(\alpha, \beta) = (-3, -1)$: interior candidate $= \tfrac{1}{0.84}(6.6 - 2,\ -6 + 2.2) = (5.476, -4.524)$, negative second coordinate. Set $y = 0$: $x = 3/2.2 = 15/11 \approx 1.3636$. KKT check for $y$: the derivative in $y$ at $(x, 0)$ is $2x + \beta = 2.7273 - 1 = 1.7273 \ge 0$ ✓.
>
> $(\alpha, \beta) = (-6, -5.5)$: interior candidate $= \tfrac{1}{0.84}(13.2 - 11,\ -12 + 12.1) = (2.619, 0.119) = (55/21, 5/42)$, both positive: the solution.
>
> $(\alpha, \beta) = (1, 2)$: the interior candidate has a negative coordinate; with $x = 0$, $y = \max\{0, -2/2.2\} = 0$. The origin satisfies the KKT conditions because both partial derivatives there are $\alpha = 1 \ge 0$ and $\beta = 2 \ge 0$. The solution is $(0, 0)$.
>
> Algorithm: with potentials $\nu, \mu \in \mathbb{R}^p$, repeat: (1) for each arc $i$, with $\alpha_i = a_i^T\nu$ and $\beta_i = a_i^T\mu$, compute $(x_i, y_i)$ as above (this is the function `quad2_min` of the problem set); (2) update $\nu := \nu + 0.1(Ax + s)$ and $\mu := \mu + 0.1(Ay + t)$. The dual value $g = \nu^T s + \mu^T t + \sum_i \min(\ldots)$ is a lower bound, and the residuals $\|Ax + s\|$ and $\|Ay + t\|$ are the two plotted quantities.

> **Solution 8.16**
>
> (a) $M = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 2 & 1 \end{bmatrix}$ and $c = (1, 2)$, so $M^Tc = (1,\ 4,\ 1 + 2) = (1, 4, 3)$ and $\lambda_{\max} = \|M^T c\|_\infty = 4$. At $\lambda = 4$, $0 \in \partial f(0) = -M^Tc + 4[-1, 1]^3 = \{(-1, -4, -3) + 4u : |u_k| \le 1\}$ (choose $u = (1/4, 1, 3/4)$), so $z = 0$ is optimal; for $\lambda < 4$ the second component $-4 + \lambda u_2 \le \lambda - 4 < 0$ cannot vanish, so $z = 0$ is not optimal.
>
> (b) Subsystem 1: $\varphi_1(y) = \min_{x}\ \tfrac12 (x + y - 1)^2 + 0.3 |x|$. At $y = 0.5$ the unregularized minimizer would be $x = 1 - y = 0.5 > \lambda = 0.3$, so the solution is the soft-threshold $x_1 = 0.5 - 0.3 = 0.2$ (the optimality condition $r + 0.3\,\mathrm{sign}(x) = 0$ with $r = x + y - 1$ gives $r = -0.3$). Residual $r_1 = 0.2 + 0.5 - 1 = -0.3$, and $g_1 = B_1^T r_1 = -0.3$.
>
> Confirmation: for $y < 1 - \lambda = 0.7$ the minimizer is $x = 1 - y - 0.3$ and $\varphi_1(y) = \tfrac12 (0.3)^2 + 0.3(0.7 - y) = 0.255 - 0.3y$, whose derivative is $-0.3$ ✓.

> **Solution 8.17**
>
> (a) $a_1^Tx = 2$, $a_2^Tx = 0 + 0 + 3 = 3$, $a_3^Tx = -2 + 0 + 2 = 0$. The maximum is $3$, attained at $j = 2$, so a subgradient is $a_2 = (0, 1, 3)$. (Check: $f(x') \ge a_2^T x' = a_2^T x + a_2^T(x' - x) = 3 + a_2^T(x' - x)$ for every $x'$.)
>
> (b) Memory: $mn = 4 \times 10^8$ numbers $\times$ 8 bytes $= 3.2 \times 10^9$ bytes $= 3.2$ GB. Operations: each inner product of length $n$ takes $n$ multiplications and $n - 1$ additions, about $2n = 2 \times 10^8$ operations, so $m$ of them take about $8 \times 10^8$, plus a negligible comparison of $4$ numbers. The $m = 4$ products are independent, so with $4$ workers the time can drop at best to about a quarter (speedup $4$), and no number of additional workers beats that, because the work is divided into only $4$ independent pieces (splitting each inner product into chunks would allow more, at the cost of a final summation). In practice memory bandwidth for reading $3.2$ GB is likely to limit the gain; that is an empirical question that the exercise asks you to measure.

## 8.12 Summary

Decomposition turns one large problem into many small ones plus a small coordination problem. The structure that makes it work is *coupling through few quantities*.

- A problem is **separable** when the blocks do not interact; **complicating variables** or **complicating constraints** are the few couplings that remain.
- **Primal decomposition** fixes the coupling quantity ($y$, or the resource allocation $t$) and solves subproblems; the master minimizes $\varphi_1 + \varphi_2$ with subgradients from the subproblems ($\partial f_i/\partial y$ or the Lagrange multipliers, Theorems 8.1 and 8.4). All iterates are feasible.
- **Dual decomposition** gives each subproblem its own copy of the coupling variable, or dualizes the coupling constraint, and moves *prices*: $\nu := \nu - \alpha(y_2 - y_1)$ for consensus and $\lambda := (\lambda + \alpha(h_1 + h_2))_+$ for resource constraints (Theorems 8.2 and 8.5). Every iterate gives a lower bound; primal iterates are infeasible and are repaired by averaging or projection, with the certified gap $g \le p^\star \le \varphi_1(\bar{y}) + \varphi_2(\bar{y})$.
- **Strong convexity** in the public variables (the lectures' "hammer" is stated with strict convexity) makes the subproblem solutions converge to a consensus (Theorem 8.3). Without it, prices converge but consensus can fail (Exercise 6).
- **General structures** are hypergraphs with netlist matrices $E_i$: primal updates $z := z - \alpha\sum_i E_i^T g_i$; dual updates $\nu := \nu + \alpha(y - E\hat{z})$ with $\hat{z} = (E^TE)^{-1}E^Ty$ and $E^T\nu = 0$.
- **Rate control** is dual decomposition with link prices, $\Lambda_j = r_j^T\lambda$ and flows $\operatorname{argmax}(U_j - \Lambda_j f_j)$; **network flow** is dual decomposition with node potentials, matching Kirchhoff's laws in an electrical network. In both, the two bounds $U(f^{\text{feas}}) \le U^\star \le -g(\lambda)$, or $g(\nu) \le p^\star$, tell you how close you are.

## Sources

- Stanford EE364b (Convex Optimization II), course page and lecture list: https://web.stanford.edu/class/ee364b/ . Lecture slides "Decomposition Methods" (primal and dual decomposition, complicating variables and constraints, general decomposition structures, pp. 1-35) and "Decomposition Applications" (rate control, single-commodity network flow, electrical network analogy, minimum queueing delay, pp. 1-27). All numerical examples in this chapter are the author's own; the course figures are described but not reproduced.
- EE364b exercise set, section 6 ("Decomposition methods"): 6.1 distributed method for bi-commodity network flow, 6.2 distributed lasso, 6.3 parallel subgradient computation. Exercises 15, 16 and 17 of this chapter are adapted from these problems (small numerical instances replace the course's data files, which are not part of the course corpus); the lasso threshold $\lambda_{\max}$ is derived here from the optimality condition at zero.
- Supplementary: S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, Section 3.3 (conjugate functions), and Chapter 5 (Lagrange duality), for the duality background used throughout.
- Beyond the course: Worked examples 8.2 to 8.8 and Exercises 1 to 14 use author-chosen numbers and small closed-form instances chosen so that every figure can be checked by hand.
