## 10.1 Two hard pieces, each easy alone

Many convex problems have the shape

$$
\text{minimize}\quad f(x) + g(x),
$$

where each piece is easy on its own and the sum is not. Take $f(x) = \tfrac12\|Ax - b\|_2^2$ (a data-fit term) and $g(x) = \kappa\|x\|_1$ (a sparsity penalty). Minimising $f$ alone is a linear solve. Minimising $g$ alone is trivial. The sum is non-differentiable, so Newton's method does not apply, and subgradient methods (Chapters 1 to 4) are slow because they treat the sum as one opaque black box.

Or take a hospital problem: choose the beam intensities of a radiation machine so that a dosage pattern $d = Ab$ hits a target. One piece of the problem is the *linear equation* $d = Ab$. The other piece is a *piecewise-linear penalty* on $d$ plus the box constraint $0 \le b \le 1$. Linear algebra handles the first piece. A one-line formula handles the second. No standard method handles both together without extra thought.

This chapter, which follows the monotone-operator and ADMM material of EE364b (Lecture notes on monotone operators by M. Pilanci; Problem Set 8), teaches one idea in several guises: **do not solve the sum; alternate between the pieces**. Each step uses only the *proximal operator* of one piece. The pieces then talk to each other through a small amount of shared information, so the same machinery solves problems that are split across several computers, several devices on a power grid, or several groups of links in a network.

The chapter has four movements.

- Sections 10.2 and 10.3 recall proximal operators and resolvents, then derive the optimality condition $0 \in \partial f(x) + \partial g(x)$ as a fixed-point equation of Cayley operators. This yields forward-backward, Peaceman-Rachford and Douglas-Rachford splitting.
- Sections 10.4 to 10.6 introduce ADMM, show that for the consensus problem it is exactly Douglas-Rachford splitting, and show how any general-form ADMM problem reduces to consensus.
- Sections 10.7 to 10.10 work through four applications from Problem Set 8: block-distributed flow control, smart-grid device coordination, radiation treatment planning, and quantile regression.
- Sections 10.11 to 10.13 collect practical advice with an experiment on the penalty parameter, the exercises with full solutions, and a summary.

## 10.2 Proximal operators and resolvents

### The problem a proximal operator solves

Suppose you want to *move* a point $v$ so that a function $h$ gets smaller, but you do not want to move far. The compromise is

$$
\operatorname{prox}_{\lambda h}(v) = \arg\min_x \Big( h(x) + \frac{1}{2\lambda}\|x - v\|_2^2 \Big), \qquad \lambda > 0 .
$$

The symbols: $h$ is a closed proper convex function (allowed to take the value $+\infty$, which is how constraints are encoded); $v$ is the point we start from; $\lambda$ is a *step length*. A large $\lambda$ means the quadratic penalty is weak and $x$ may go close to the minimiser of $h$; a small $\lambda$ keeps $x$ near $v$. The objective is strongly convex in $x$, so the minimiser exists and is unique: $\operatorname{prox}_{\lambda h}$ is a genuine function $\mathbb{R}^n \to \mathbb{R}^n$.

### The same thing as a resolvent

The minimiser $x$ is characterised by the subgradient condition $0 \in \partial h(x) + \tfrac1\lambda(x - v)$, that is $v \in x + \lambda\,\partial h(x)$. Reading this as "$x$ is what you get by undoing $I + \lambda\partial h$ on $v$", we obtain

$$
\operatorname{prox}_{\lambda h} = (I + \lambda\,\partial h)^{-1} =: R_h .
$$

The map $R_h$ is the **resolvent** of $\partial h$ (the notation $R_f$, $R_g$ is used in the lecture slides, with the step length $\lambda$ left implicit). The course treats $\partial h$ as a *monotone operator*: a set-valued map $F$ with $(u - w)^T(x - y) \ge 0$ whenever $u \in F(x)$ and $w \in F(y)$. For the subdifferential of a closed proper convex function this operator is *maximal* monotone, and for such operators the resolvent $(I + \lambda F)^{-1}$ is single-valued and defined on all of $\mathbb{R}^n$ (the operator $\partial h$ itself is usually set-valued, as $\partial|\cdot|(0) = [-1,1]$ shows). We only need the consequence: $R_h(v)$ is the unique $x$ with $v \in x + \lambda\,\partial h(x)$.

### Three proximal operators you must know

**The indicator of a convex set.** Let $I_C(x) = 0$ for $x \in C$ and $+\infty$ otherwise. Then $\operatorname{prox}_{\lambda I_C}(v) = \arg\min_{x \in C}\|x - v\|^2/(2\lambda)$, which is the Euclidean **projection** $\Pi_C(v)$, whatever $\lambda$ is. For the box $C = [0,1]^n$, projection is clipping each entry into $[0,1]$.

**The $\ell_1$ norm.** For $h(x) = |x|$ in one variable,

$$
\operatorname{prox}_{\lambda|\cdot|}(v) = S_\lambda(v) := \begin{cases} v - \lambda & v > \lambda,\\ 0 & |v| \le \lambda,\\ v + \lambda & v < -\lambda,\end{cases}
$$

called **soft thresholding**. Derivation: minimise $|x| + (x - v)^2/(2\lambda)$. For $x > 0$ the derivative is $1 + (x - v)/\lambda$, which vanishes at $x = v - \lambda$; this is positive only if $v > \lambda$. The case $x < 0$ is symmetric. If $|v| \le \lambda$, the subdifferential at $0$ is $[-1, 1]$ and contains $(v - 0)/\lambda \in [-1, 1]$, so $x = 0$ is optimal. For $\kappa|x|$, scale: $\operatorname{prox}_{\lambda\kappa|\cdot|} = S_{\lambda\kappa}$.

**A quadratic.** For $h(x) = \tfrac12 (x - c)^2$, the minimiser of $\tfrac12(x-c)^2 + (x-v)^2/(2\lambda)$ satisfies $(x - c) + (x - v)/\lambda = 0$, so

$$
\operatorname{prox}_{\lambda h}(v) = \frac{\lambda c + v}{1 + \lambda}.
$$

Numerical check with $c = 3$, $\lambda = 1$, $v = 0$: the formula gives $3/2$. Directly, $\tfrac12(x-3)^2 + \tfrac12 x^2$ has derivative $2x - 3$, zero at $x = 3/2$. ✓.

> **Key idea: the premise of operator splitting**
>
> If the proximal operators of $f$ and $g$ are cheap, we want an algorithm that uses *only* $\operatorname{prox}_{\lambda f}$ and $\operatorname{prox}_{\lambda g}$, never the proximal operator of $f + g$ (which is usually expensive or unknown).

### Cayley operators

Once the resolvent is available, one more operator will turn out to be convenient:

$$
C_h := 2R_h - I, \qquad C_h(z) = 2\operatorname{prox}_{\lambda h}(z) - z .
$$

It is called the **Cayley operator** (or *reflection*) of $h$. Geometric picture: for $h = I_C$, $C_h(z) = 2\Pi_C(z) - z$ is the mirror image of $z$ in the set $C$ (move from $z$ to its projection, then continue the same distance). The analogy with a mirror breaks when $C$ is not a flat subspace: for a general convex set, the reflection is not an isometry, though it is still nonexpansive ($\|C_h(z) - C_h(w)\| \le \|z - w\|$), which is what the convergence arguments below use. (Problem Set 7, exercise 7.7, states that $C_{\partial f}$ and $C_{\partial g}$ are nonexpansive; we use it without proof.)

## 10.3 Splitting $0 \in A(x) + B(x)$

### Optimality as a fixed point

For convex $f, g$ (closed, proper, and with the sum rule for subdifferentials valid, for example when the domains' relative interiors intersect), $x$ minimises $f + g$ if and only if

$$
0 \in \partial f(x) + \partial g(x).
$$

This is the problem "find a zero of a sum of two operators": in the language of the notes, $A = \partial f$ and $B = \partial g$ are maximal monotone. (In this section only, $A$ and $B$ denote these operators; from Section 10.4 on they are matrices.) The key fact is that the zero can be located as a fixed point of a map built from the two resolvents.

> **Theorem 10.1 (splitting fixed-point characterisation)**
>
> Let $f$ and $g$ be closed proper convex functions, let $\lambda > 0$, and let $R_f = (I + \lambda\partial f)^{-1}$, $R_g = (I + \lambda\partial g)^{-1}$ and $C_f = 2R_f - I$, $C_g = 2R_g - I$. Then $0 \in \partial f(x) + \partial g(x)$ if and only if there is a point $z$ with
>
> $C_f C_g(z) = z$ and $x = R_g(z)$.

**Proof ($\Leftarrow$).** This direction follows the lecture slide. Let $z$ satisfy $C_fC_g z = z$ and put $x = R_g(z)$. Define $\tilde z = C_g(z) = 2x - z$ and $\tilde x = R_f(\tilde z)$. The fixed-point equation says $z = C_f(\tilde z) = 2\tilde x - \tilde z$. Rearranging $\tilde z = 2x - z$ gives $z + \tilde z = 2x$, and rearranging $z = 2\tilde x - \tilde z$ gives $z + \tilde z = 2\tilde x$; so $\tilde x = x$. Now use the definitions of the resolvents: $x = R_g(z)$ means $z \in x + \lambda\partial g(x)$, and $\tilde x = R_f(\tilde z)$ with $\tilde x = x$ means $\tilde z \in x + \lambda\partial f(x)$. Adding,

$$
z + \tilde z \in 2x + \lambda\big(\partial f(x) + \partial g(x)\big).
$$

But $z + \tilde z = 2x$, so $0 \in \lambda(\partial f(x) + \partial g(x))$. ∎

**Proof ($\Rightarrow$).** Suppose $0 \in \partial f(x) + \partial g(x)$. Choose $s_g \in \partial g(x)$ and $s_f \in \partial f(x)$ with $s_f = -s_g$. Put $z = x + \lambda s_g$. Then $z \in x + \lambda\partial g(x)$, so $R_g(z) = x$ and $C_g(z) = 2x - z = x - \lambda s_g = x + \lambda s_f$. That point lies in $x + \lambda\partial f(x)$, so $R_f(C_g z) = x$ and $C_f(C_g z) = 2x - (x + \lambda s_f) = x - \lambda s_f = x + \lambda s_g = z$. Hence $C_fC_g z = z$ and $x = R_g(z)$. ∎

Check the theorem in the one-dimensional case $f(x) = \tfrac12(x-3)^2$, $g(x) = 2|x|$, $\lambda = 1$ (the minimiser is $x = 1$, because $x - 3 + 2 = 0$). Choose $s_g = 2 \in \partial g(1)$, so $z = 1 + 2 = 3$. Then $R_g(3) = S_2(3) = 1$ ✓. $C_g(3) = 2\cdot 1 - 3 = -1$. $R_f(-1) = (3 - 1)/2 = 1$ and $C_f(-1) = 2 - (-1) = 3 = z$ ✓.

### Peaceman-Rachford and Douglas-Rachford

Theorem 10.1 turns an optimisation problem into a fixed-point problem, and fixed-point problems have a standard algorithm: iterate the map. Two iterations result.

$$
\text{Peaceman-Rachford:}\quad z^{k+1} = C_fC_g(z^k) .
$$

$$
\text{Douglas-Rachford:}\quad z^{k+1} = \tfrac12 z^k + \tfrac12 C_fC_g(z^k) .
$$

In words, Douglas-Rachford is Peaceman-Rachford *damped* by averaging with the identity. Both have the same fixed points (a point is fixed for the average if and only if it is fixed for $C_fC_g$). The lecture states the behaviour as follows: Peaceman-Rachford converges when one of the operators is a contraction, and Douglas-Rachford always converges when $0 \in \partial f(x) + \partial g(x)$ has a solution. The reason is outside the course's slides. Beyond the course: $C_f$ and $C_g$ are nonexpansive, so their composition $T$ is nonexpansive; iterating a nonexpansive map need not converge (a rotation by 90 degrees is nonexpansive and never settles; it even arises as $C_fC_g$, when $f$ and $g$ are the indicators of two lines through the origin of $\mathbb{R}^2$ at $45$ degrees, because the composition of two reflections in lines is a rotation by twice the angle between them), but iterating the *averaged* map $\tfrac12(I + T)$ does converge to a fixed point when one exists. That is the Krasnosel'skii-Mann theorem.

Written out with proximal operators, one Douglas-Rachford step, as given on the lecture slide, is

$$
\begin{aligned}
x^{\circ} &= \operatorname{prox}_{\lambda f}(z^k),\\
z^{\circ} &= 2x^{\circ} - z^k,\\
x^{k+1} &= \operatorname{prox}_{\lambda g}(z^{\circ}),\\
z^{k+1} &= z^k + x^{k+1} - x^{\circ}.
\end{aligned}
$$

Check that the last line is the damped map. Note the order: this slide applies the proximal operator of $f$ *first*, so it computes $\tfrac12 z^k + \tfrac12 C_gC_f(z^k)$, whereas the formula displayed above (from the previous slide) has $C_fC_g$, with $g$ first. Indeed $C_f(z^k) = 2x^\circ - z^k = z^\circ$ and $C_g(z^\circ) = 2x^{k+1} - z^{\circ} = 2x^{k+1} - 2x^{\circ} + z^k$, so $\tfrac12 z^k + \tfrac12 C_gC_f(z^k) = z^k + x^{k+1} - x^{\circ}$ ✓. Both orders are legitimate: Theorem 10.1 with the names $f$ and $g$ swapped says that the fixed points of $C_gC_f$ also give the solution, now as $x = R_f(z) = \operatorname{prox}_{\lambda f}(z)$, which is $x^\circ$ in the slide's notation. Each iteration costs one evaluation of each proximal operator: exactly the premise of Section 10.2.

> **Worked example 10.1: Peaceman-Rachford and Douglas-Rachford in one dimension**
>
> Let $f(x) = \tfrac12(x - 5)^2$, $g(x) = 3|x|$ and $\lambda = 1$. The true minimiser satisfies $x - 5 + 3\,\mathrm{sign}(x) = 0$, so $x^\ast = 2$ (and $x^\ast > 0$, consistent).
>
> Use the slide's order. $\operatorname{prox}_f(z) = (z + 5)/2$ and $\operatorname{prox}_g = S_3$. Starting at $z^0 = 0$:
>
> Step 1. $x^\circ = (0 + 5)/2 = 2.5$. $z^\circ = 2(2.5) - 0 = 5$. $x^{1} = S_3(5) = 2$. $z^{1} = 0 + 2 - 2.5 = -0.5$.
>
> Step 2. $x^\circ = (-0.5 + 5)/2 = 2.25$; $z^\circ = 4.5 + 0.5 = 5$; $x^2 = S_3(5) = 2$; $z^2 = -0.5 + 2 - 2.25 = -0.75$.
>
> In general $z^\circ = 5$ at every step (because $z^\circ = 2x^\circ - z = (z + 5) - z$), so $x^{k+1} = 2$ immediately, and $z^{k+1} = z^k + 2 - (z^k + 5)/2 = \tfrac12 z^k - \tfrac12$. The fixed point is $z = -1$, with $x^\circ = (-1 + 5)/2 = 2 = x^\ast$ ✓. The error $z^k + 1$ halves at each step: $z^k = -1 + 2^{-k}$.
>
> Peaceman-Rachford does not damp: its update is $z^{k+1} = 2x^{k+1} - z^\circ = 4 - 5 = -1$. It lands on the fixed point in one step, because $f$ is a quadratic with curvature $1$ and $\lambda = 1$ makes $C_f$ a contraction with factor $|1-\lambda|/(1+\lambda) = 0$ (see the next subsection). Here $C_f(z) = 2\cdot\tfrac{z+5}{2} - z = 5$ is a constant map. The strong convexity of the quadratic $f$ is what makes $C_f$ a contraction (so PR converges), and the special value $\lambda=1$ is what makes it instantaneous here.

### How fast can Peaceman-Rachford be? (Problem 7.7)

Peaceman-Rachford need not converge, but it does when $C_f$ or $C_g$ is a contraction. For a convex quadratic this can be computed exactly. Let $f(x) = \tfrac12 x^TPx + q^Tx$ with $P$ symmetric positive definite, with eigenvalues $\mu_1 \ge \cdots \ge \mu_n > 0$. The proximal operator solves $(x - v)/\lambda + Px + q = 0$, so $\operatorname{prox}_{\lambda f}(v) = (I + \lambda P)^{-1}(v - \lambda q)$ and

$$
C_f(v) = \big(2(I + \lambda P)^{-1} - I\big)v - 2\lambda(I + \lambda P)^{-1}q = (I - \lambda P)(I + \lambda P)^{-1} v + \text{const}.
$$

Because $P$ is diagonalisable with an orthonormal basis, the matrix $(I - \lambda P)(I + \lambda P)^{-1}$ has eigenvalues $(1 - \lambda\mu_i)/(1 + \lambda\mu_i)$ and Euclidean norm $\max_i |1 - \lambda\mu_i|/(1 + \lambda\mu_i)$. Since $C_g$ is nonexpansive, $C_fC_g$ is a contraction with that factor, whatever $g$ is. It cannot be smaller in general (take $g = 0$, for which $C_g = I$). To minimise the factor over $\lambda$, balance the two extreme eigenvalues. Setting $(\lambda\mu_1 - 1)/(\lambda\mu_1 + 1) = (1 - \lambda\mu_n)/(1 + \lambda\mu_n)$ and cross-multiplying gives $2\lambda^2\mu_1\mu_n = 2$, so $\lambda_{\mathrm{opt}} = 1/\sqrt{\mu_1\mu_n}$, and the factor is

$$
\rho_{\mathrm{PR}} = \frac{\sqrt\kappa - 1}{\sqrt\kappa + 1}, \qquad \kappa = \frac{\mu_1}{\mu_n}.
$$

The derivation is done in Exercise 3. Take $P = \operatorname{diag}(1, 9)$: $\kappa = 9$, $\lambda_{\mathrm{opt}} = 1/3$ and the factor is $(3 - 1)/(3 + 1) = 0.5$. With $\lambda = 1$ instead, the factor is $\max(0, 8/10) = 0.8$. The step length matters.

### Forward-backward splitting

Splitting also works when one piece is smooth. For $f$ differentiable and $g$ closed convex, the optimality condition is $0 \in \nabla f(x) + \partial g(x)$. Multiply by $\lambda > 0$ and add $x$ to both sides:

$$
x - \lambda\nabla f(x) \in x + \lambda\,\partial g(x) \iff x = (I + \lambda\partial g)^{-1}\big(x - \lambda\nabla f(x)\big) = \operatorname{prox}_{\lambda g}\big(x - \lambda\nabla f(x)\big).
$$

This fixed-point equation is an algorithmic test of optimality, and iterating it is the **proximal gradient method** (called *forward-backward splitting* in the monotone-operator literature): a *forward* (explicit) gradient step on $f$ and a *backward* (implicit, i.e. resolvent) step on $g$:

$$
x^{k+1} = \operatorname{prox}_{\lambda g}\big(x^k - \lambda\nabla f(x^k)\big).
$$

Special cases, both in the slides: with $f = 0$ it is the **proximal point method** $x^{k+1} = \operatorname{prox}_{\lambda g}(x^k)$; with $g = 0$ it is plain gradient descent.

The fixed-point equation holds for every $\lambda > 0$, but the *iteration* converges only for suitable step lengths, exactly as gradient descent does. The slides do not state the condition; the standard one (beyond the course) is that $\nabla f$ is $L$-Lipschitz and $0 < \lambda \le 1/L$. In the examples below $f$ is a quadratic with $L = 1$ and $\lambda = 0.5$.

> **Worked example 10.2: a forward-backward fixed point**
>
> Minimise $\tfrac12(x - 4)^2 + |x|$. Here $\nabla f(x) = x - 4$ and the minimiser is $x = 3$ (since $x - 4 + 1 = 0$). With $\lambda = 0.5$, the fixed-point map is $x \mapsto S_{0.5}\big(x - 0.5(x - 4)\big)$. At $x = 3$: $3 - 0.5(-1) = 3.5$, and $S_{0.5}(3.5) = 3$ ✓. From $x^0 = 0$: $x^1 = S_{0.5}(2) = 1.5$, $x^2 = S_{0.5}(2.75) = 2.25$, $x^3 = S_{0.5}(3.125) = 2.625$. The pattern is the closed form $x^{k+1} = S_{0.5}(0.5x^k + 2) = \tfrac12 x^k + 1.5$ whenever the argument exceeds $0.5$. The error to $3$ halves at each step: $x^k = 3 - 3\cdot 2^{-k}$.

### Where the slides end and ADMM begins

Douglas-Rachford needs both proximal operators with the *same* $\lambda$ and works on the sum $f + g$ of two functions of the same variable. Many real problems instead have *two variables tied by a linear constraint*. The next section shows that this more general setting is handled by the same algorithm in disguise.

## 10.4 ADMM: the alternating direction method of multipliers

### The problem ADMM solves

The **general-form ADMM problem** (Problem 8.1) is

$$
\begin{aligned}
\text{minimize}\quad & f(x) + g(z)\\
\text{subject to}\quad & Ax + Bz = c,
\end{aligned}
$$

with variables $x \in \mathbb{R}^n$ and $z \in \mathbb{R}^m$, convex $f$ and $g$ (allowed to be $+\infty$ to encode constraints), matrices $A \in \mathbb{R}^{p\times n}$, $B \in \mathbb{R}^{p\times m}$ and a vector $c \in \mathbb{R}^p$ giving $p$ scalar equality constraints. Two variables, one cost for each, a linear equation that couples them. The coupling is what distinguishes this from the $f(x) + g(x)$ of Section 10.3.

Special cases are everywhere. The **consensus problem** is $A = I$, $B = -I$, $c = 0$:

$$
\text{minimize}\quad f(x) + g(z) \qquad \text{subject to}\quad x - z = 0 .
$$

It is exactly $\min f(x) + g(x)$ with a copy of the variable: $f$ lives on $x$, $g$ lives on $z$, and the constraint says "agree". Lasso is the consensus problem with $f = \tfrac12\|Ax - b\|^2$ and $g = \kappa\|\cdot\|_1$; the smart-grid and flow-control problems below are consensus problems in disguise.

### From the method of multipliers to ADMM

For the constraint $r(x, z) := Ax + Bz - c = 0$ introduce a multiplier $y \in \mathbb{R}^p$ and a penalty weight $\rho > 0$. The **augmented Lagrangian** is

$$
L_\rho(x, z, y) = f(x) + g(z) + y^T r + \frac{\rho}{2}\|r\|_2^2 .
$$

The slides' *method of multipliers* minimises $L_\rho$ over *all primal variables jointly* and then updates $y \leftarrow y + \rho\, r$ (the slide writes the step length as $\lambda$; here it is $\rho$). Joint minimisation brings back the coupling that we wanted to remove: the quadratic term $\frac\rho2\|Ax + Bz - c\|^2$ mixes $x$ and $z$. ADMM makes one change, the one that gives it its name: *alternate*. Minimise over $x$ with $z$ fixed, then over $z$ with $x$ fixed, then update $y$.

$$
\begin{aligned}
x^{k+1} &= \arg\min_x L_\rho(x, z^k, y^k),\\
z^{k+1} &= \arg\min_z L_\rho(x^{k+1}, z, y^k),\\
y^{k+1} &= y^k + \rho\big(Ax^{k+1} + Bz^{k+1} - c\big).
\end{aligned}
$$

Each primal step is now a subproblem involving only *one* of $f, g$ plus a quadratic.

### The scaled form

The linear and quadratic terms in $r$ combine by completing the square. Since $\|r + y/\rho\|^2 = \|r\|^2 + 2y^Tr/\rho + \|y\|^2/\rho^2$,

$$
y^Tr + \frac\rho2\|r\|^2 = \frac\rho2\Big\|r + \frac y\rho\Big\|^2 - \frac{1}{2\rho}\|y\|^2 .
$$

The last term does not depend on $x$ or $z$, so it can be dropped when minimising. Writing $u = y/\rho$ (the **scaled dual variable**), the iterations become

$$
\begin{aligned}
x^{k+1} &= \arg\min_x\Big( f(x) + \frac\rho2\|Ax + Bz^k - c + u^k\|_2^2 \Big),\\
z^{k+1} &= \arg\min_z\Big( g(z) + \frac\rho2\|Ax^{k+1} + Bz - c + u^k\|_2^2 \Big),\\
u^{k+1} &= u^k + Ax^{k+1} + Bz^{k+1} - c .
\end{aligned}
$$

This is the form used throughout the chapter. The vector $u^k$ is the running sum of all constraint residuals so far, $u^k = u^0 + \sum_{j=1}^{k} r^j$ with $r^j = Ax^j + Bz^j - c$, which is why it is called the *integrating* dual variable: it keeps changing as long as the residual is nonzero, so if the iterates converge the residual must tend to zero.

For consensus ($A = I$, $B = -I$, $c = 0$) the two primal updates are proximal operators with $\lambda = 1/\rho$:

$$
\begin{aligned}
x^{k+1} &= \operatorname{prox}_{f/\rho}(z^k - u^k),\\
z^{k+1} &= \operatorname{prox}_{g/\rho}(x^{k+1} + u^k),\\
u^{k+1} &= u^k + x^{k+1} - z^{k+1}.
\end{aligned}
$$

Check the first line. $\frac\rho2\|x - z^k + u^k\|^2 = \frac{1}{2(1/\rho)}\|x - (z^k - u^k)\|^2$ ✓.

> **Key idea: ADMM**
>
> Alternately minimise the augmented Lagrangian over $x$ and over $z$, then add the residual to the scaled dual variable. If the proximal operators of $f$ and $g$ (or the corresponding regularised subproblems) are cheap, every iteration is cheap, no matter how complicated $f + g$ is.

## 10.5 For the consensus problem, ADMM is Douglas-Rachford

The lecture slide labels the Douglas-Rachford iteration "a special case of ADMM". The relation is an exact identity, and it is worth deriving, because it explains why ADMM converges and what its "mysterious" variable $z + u$ is.

Take the consensus iteration above. Let $v^k := x^{k+1} + u^k$, the argument given to $\operatorname{prox}_{g/\rho}$. From the $u$-update, $u^{k+1} = v^k - z^{k+1}$, hence

$$
v^k = z^{k+1} + u^{k+1}.
$$

Now follow one full cycle with $\lambda = 1/\rho$:

$$
\begin{aligned}
z^{k+1} &= \operatorname{prox}_{\lambda g}(v^k),\\
x^{k+2} &= \operatorname{prox}_{\lambda f}\big(z^{k+1} - u^{k+1}\big) = \operatorname{prox}_{\lambda f}\big(2z^{k+1} - v^k\big),\\
v^{k+1} &= x^{k+2} + u^{k+1} = x^{k+2} + v^k - z^{k+1}.
\end{aligned}
$$

For the middle line we used $u^{k+1} = v^k - z^{k+1}$ again, so $z^{k+1} - u^{k+1} = 2z^{k+1} - v^k$. Compare with the Douglas-Rachford step of Section 10.3 with the roles of $f$ and $g$ interchanged: $x^\circ = \operatorname{prox}(z)$, $z^\circ = 2x^\circ - z$, $x^{+} = \operatorname{prox}(z^\circ)$, $z^+ = z + x^+ - x^\circ$. Matching $z \leftrightarrow v^k$, $x^\circ \leftrightarrow z^{k+1}$, $z^\circ \leftrightarrow 2z^{k+1} - v^k$, $x^+ \leftrightarrow x^{k+2}$, we find that the third line is $v^{k+1} = v^k + x^+ - x^\circ$. They are the same recursion.

> **Theorem 10.2 (consensus ADMM is Douglas-Rachford)**
>
> Let $f$ and $g$ be closed proper convex and $\rho > 0$. The ADMM iterates for $\min f(x) + g(z)$ s.t. $x = z$ satisfy: $v^k = z^{k+1} + u^{k+1}$ is the Douglas-Rachford variable for the pair $(g, f)$, with step length $\lambda = 1/\rho$, and $z^{k+1}$ is the proximal output $\operatorname{prox}_{\lambda g}(v^k)$. Consequently ADMM for consensus converges whenever Douglas-Rachford does, namely whenever $0 \in \partial f(x) + \partial g(x)$ has a solution.

The penalty parameter $\rho$ is therefore nothing but the reciprocal of the splitting step length: changing $\rho$ changes the resolvents $R = (I + \partial h/\rho)^{-1}$ at which Douglas-Rachford evaluates $f$ and $g$.

> **Worked example 10.3: consensus ADMM on a one-dimensional problem**
>
> Minimise $\tfrac12(x - 3)^2 + 2|z|$ subject to $x = z$, with $\rho = 1$. Solution: $x = z = 1$, since $x - 3 + 2 = 0$ with $x > 0$; the optimal scaled dual variable is $u^\ast = 2$, because $\partial g(1) = \{2\}$ and the subgradient of $g$ at the solution equals $\rho u^\ast$ (see "Why the dual variable is a price" below).
>
> The updates are $x^{k+1} = \operatorname{prox}_{f}(z^k - u^k) = (3 + z^k - u^k)/2$, $z^{k+1} = S_2(x^{k+1} + u^k)$, $u^{k+1} = u^k + x^{k+1} - z^{k+1}$. Starting from $z^0 = u^0 = 0$:
>
> | $k$ | $x^k$ | $z^k$ | $u^k$ | $z^k + u^k = v^{k-1}$ |
> |---|---|---|---|---|
> | 1 | 1.5 | 0 | 1.5 | 1.5 |
> | 2 | 0.75 | 0.25 | 2 | 2.25 |
> | 3 | 0.625 | 0.625 | 2 | 2.625 |
> | 4 | 0.8125 | 0.8125 | 2 | 2.8125 |
> | 5 | 0.90625 | 0.90625 | 2 | 2.90625 |
>
> Details of row 2: $x^2 = (3 + 0 - 1.5)/2 = 0.75$; $z^2 = S_2(0.75 + 1.5) = S_2(2.25) = 0.25$; $u^2 = 1.5 + 0.75 - 0.25 = 2$. Details of row 3: $x^3 = (3 + 0.25 - 2)/2 = 0.625$; $z^3 = S_2(0.625 + 2) = 0.625$; $u^3 = 2 + 0.625 - 0.625 = 2$.
>
> From $k = 3$ on, $u^k = 2$ exactly, $x^k = z^k$, and $x^{k+1} = (3 + x^k - 2)/2 = (1 + x^k)/2$, so the error $1 - x^k$ halves every step. The Douglas-Rachford variable (in the table, $z^k + u^k = v^{k-1}$, by Theorem 10.2) approaches $1 + 2 = 3$ and its error also halves: $2.25, 2.625, 2.8125, \ldots$ Check of the theorem: the fixed point $v = 3$ gives $\operatorname{prox}_g(3) = S_2(3) = 1$ ✓.

The figure shows this run. Look first at the lower panel: the primal residual $|x^k - z^k|$ drops to zero at iteration 3 while $x^k$ is still far from the optimum. Then look at the upper panel: $x^k$ and $z^k$ walk together toward $1$. Zero residual only says that the two copies agree, not that the common value is optimal; $u^k$ must also settle at $2$, and the DR variable $z^k + u^k$ at $3$.

<!-- visual:f10-1 -->

### Why the dual variable is a price

At a solution, the optimality condition for $x$ is $0 \in \partial f(x^\ast) + y^\ast$ and for $z$ is $0 \in \partial g(z^\ast) - y^\ast$, where $y^\ast = \rho u^\ast$. In Example 10.3, $\partial g(1) = \{2\}$ and $\nabla f(1) = -2$, consistent with $y^\ast = 2$. The dual variable measures how strongly the constraint "$x = z$" is pulling, in units of cost per unit of disagreement. This is the *price* that appears in the smart-grid application.

### Beyond the course: ADMM as Douglas-Rachford on the dual

The theorem above is about the *primal* problem $\min f + g$. The classical statement (Gabay 1983; Eckstein and Bertsekas 1992; see also Boyd et al., 2011) is that ADMM for the general problem is Douglas-Rachford applied to the *dual*. The course obtains a primal version by a different route: reduce the general problem to consensus (the next section), where the identity is Theorem 10.2. For completeness, here is the dual version with a short derivation.

The Lagrangian is $f(x) + g(z) + y^T(Ax + Bz - c)$. Minimising over $x$ gives $\inf_x\big(f(x) + (A^Ty)^Tx\big) = -f^\ast(-A^Ty)$, where $f^\ast(s) = \sup_x(s^Tx - f(x))$ is the conjugate function, and similarly for $z$. So the dual problem is to minimise

$$
d_1(y) + d_2(y), \qquad d_1(y) = f^\ast(-A^Ty), \qquad d_2(y) = g^\ast(-B^Ty) + c^Ty,
$$

a sum of two convex functions of the single variable $y \in \mathbb{R}^p$. We use two facts about conjugates of closed proper convex functions: $s \in \partial f(x)$ if and only if $x \in \partial f^\ast(s)$; and the chain rule inclusion $-A\,\partial f^\ast(-A^Ty) \subseteq \partial d_1(y)$ (and the same for $d_2$, with the extra gradient $c$).

Write ADMM in unscaled form ($y = \rho u$), with $R_1 = (I + \rho\,\partial d_1)^{-1}$, $R_2 = (I + \rho\,\partial d_2)^{-1}$, and set $w^k = y^k + \rho(c - Bz^k)$.

- *The $z$-step.* Its optimality condition is $0 \in \partial g(z^{k+1}) + B^Ty^{k+1}$, so $z^{k+1} \in \partial g^\ast(-B^Ty^{k+1})$ and therefore $c - Bz^{k+1} \in \partial d_2(y^{k+1})$. Hence $w^{k+1} \in y^{k+1} + \rho\,\partial d_2(y^{k+1})$, that is, $y^{k+1} = R_2(w^{k+1})$.
- *The $x$-step.* Put $\hat y = y^k + \rho(Ax^{k+1} + Bz^k - c)$. The optimality condition is $0 \in \partial f(x^{k+1}) + A^T\hat y$, so $-Ax^{k+1} \in \partial d_1(\hat y)$ and $\hat y + \rho\,\partial d_1(\hat y) \ni \hat y - \rho Ax^{k+1} = y^k + \rho(Bz^k - c) = 2y^k - w^k$. Hence $\hat y = R_1(2y^k - w^k)$.
- *The update.* $w^{k+1} = y^{k+1} + \rho(c - Bz^{k+1}) = y^k + \rho Ax^{k+1} = w^k + \hat y - y^k$.

Together, for every $k \ge 1$ (so that a $z$-step has already happened): $y^k = R_2(w^k)$, $\hat y = R_1(2y^k - w^k)$, $w^{k+1} = w^k + \hat y - y^k$. This is exactly the Douglas-Rachford step of Section 10.3 (prox, reflect, prox, update) for the pair $(d_2, d_1)$ with step length $\lambda = \rho$. Note the reversal compared with Theorem 10.2: on the dual the step length is $\rho$, on the primal it is $1/\rho$.

## 10.6 Reducing the general form to consensus (Problem 8.1)

### The problem

Suppose you have software that solves consensus problems $\min \tilde f(\tilde x) + \tilde g(\tilde z)$ s.t. $\tilde x = \tilde z$. Can it solve $\min f(x) + g(z)$ s.t. $Ax + Bz = c$? Yes, by a change of variables that hides the matrices inside new functions.

### The construction

Define the new variables $\tilde x = Ax \in \mathbb{R}^p$ and $\tilde z = c - Bz \in \mathbb{R}^p$. The constraint $Ax + Bz = c$ is equivalent to $\tilde x = \tilde z$. Define two functions of $\mathbb{R}^p$ by partial minimisation,

$$
\tilde f(\tilde x) = \inf_{x:\,Ax = \tilde x} f(x), \qquad \tilde g(\tilde z) = \inf_{z:\,c - Bz = \tilde z} g(z),
$$

with $\inf \emptyset = +\infty$ (so $\tilde f(\tilde x) = +\infty$ when $\tilde x$ is not in the range of $A$). The consensus problem

$$
\text{minimize}\quad \tilde f(\tilde x) + \tilde g(\tilde z) \qquad \text{subject to}\quad \tilde x = \tilde z
$$

has the same optimal value as the original: for a feasible pair $(x, z)$ we have $f(x) + g(z) \ge \tilde f(Ax) + \tilde g(c - Bz)$ by definition of an infimum, and conversely any feasible $\tilde x = \tilde z$ can be lifted to $x, z$ attaining (or approaching) the infima. If $\tilde x^\ast$ solves the consensus problem, recover $x^\ast$ by solving $\min f(x)$ s.t. $Ax = \tilde x^\ast$ and $z^\ast$ by $\min g(z)$ s.t. $Bz = c - \tilde x^\ast$.

**Why $\tilde f$ and $\tilde g$ are convex.** The function $(x, \tilde x) \mapsto f(x) + I_{\{Ax = \tilde x\}}$ is jointly convex in $(x, \tilde x)$, since the constraint is linear, and partial minimisation of a jointly convex function over one block of variables gives a convex function of the rest. The same argument applies to $\tilde g$. (Closedness is, as the problem statement allows, ignored.)

### The relation between the two ADMMs

Run ADMM on the consensus problem with the variables $\tilde x, \tilde z, \tilde u$:

$$
\tilde x^{k+1} = \arg\min_{\tilde x}\Big(\tilde f(\tilde x) + \tfrac\rho2\|\tilde x - \tilde z^k + \tilde u^k\|^2\Big).
$$

Expand $\tilde f$ as an infimum: this is $\min_{x}\big( f(x) + \frac\rho2\|Ax - \tilde z^k + \tilde u^k\|^2\big)$ with $\tilde x = Ax$, and with $\tilde z^k = c - Bz^k$ the quadratic is $\frac\rho2\|Ax + Bz^k - c + \tilde u^k\|^2$, which is precisely the $x$-update of general-form ADMM. In the same way the $\tilde z$-update, $\min_{\tilde z}\tilde g(\tilde z) + \frac\rho2\|\tilde x^{k+1} - \tilde z + \tilde u^k\|^2$, equals $\min_z g(z) + \frac\rho2\|Ax^{k+1} + Bz - c + \tilde u^k\|^2$. Finally the dual update $\tilde u^{k+1} = \tilde u^k + \tilde x^{k+1} - \tilde z^{k+1} = \tilde u^k + Ax^{k+1} + Bz^{k+1} - c$ is the general-form update. Hence:

> **Theorem 10.3 (general-form ADMM equals consensus ADMM on the reduced problem)**
>
> With $\tilde x^k = Ax^k$, $\tilde z^k = c - Bz^k$ and the same $u^k$, the iterates of general-form ADMM and of consensus ADMM for $(\tilde f, \tilde g)$ coincide. Therefore, by Theorem 10.2, general-form ADMM is Douglas-Rachford splitting applied to $\tilde f + \tilde g$.

One caveat is that the $z$ that attains the infimum in $\tilde g$ is determined only up to the null space of $B$; the quantities $Bz^k$ are well defined and nothing in the iteration depends on the rest.

> **Worked example 10.4: reducing a general-form problem**
>
> Minimise $\tfrac12(x - 3)^2 + |z|$ subject to $2x - z = 0$ (so $A = 2$, $B = -1$, $c = 0$). Substituting $z = 2x$ gives $\tfrac12(x - 3)^2 + 2|x|$, minimised at $x = 1$, $z = 2$ (as in Example 10.3 with $x - 3 + 2 = 0$).
>
> *Reduction.* $\tilde x = 2x$ and $\tilde z = c - Bz = z$. Then $\tilde f(\tilde x) = \tfrac12(\tilde x/2 - 3)^2$ and $\tilde g(\tilde z) = |\tilde z|$. The consensus problem $\min \tfrac12(\tilde x/2 - 3)^2 + |\tilde z|$ s.t. $\tilde x = \tilde z$ has solution $\tilde x = \tilde z = 2$, which gives back $x = 1$, $z = 2$ ✓.
>
> *Iterations of general-form ADMM with $\rho = 1$.* The $x$-update minimises $\tfrac12(x - 3)^2 + \tfrac12(2x - z^k + u^k)^2$, with derivative $(x - 3) + 2(2x - z^k + u^k)$ and root $x = (3 + 2z^k - 2u^k)/5$. The $z$-update is $S_1(2x^{k+1} + u^k)$. From $z^0 = u^0 = 0$:
>
> Iteration 1: $x^1 = 3/5 = 0.6$; $z^1 = S_1(1.2) = 0.2$; $u^1 = 0 + 1.2 - 0.2 = 1$.
>
> Iteration 2: $x^2 = (3 + 0.4 - 2)/5 = 0.28$; $z^2 = S_1(0.56 + 1) = 0.56$; $u^2 = 1 + 0.56 - 0.56 = 1$.
>
> Iteration 3: $x^3 = (3 + 1.12 - 2)/5 = 0.424$; $z^3 = S_1(0.848 + 1) = 0.848$; $u^3 = 1$.
>
> In reduced variables, $\tilde x^k = 2x^k$ takes the values $1.2, 0.56, 0.848$, which equal $z^k$ from $k=2$ on; the dual variable $u = 1$ is already at its optimum ($\partial g(2) = \{1\}$) while the primal values creep toward $x = 1$, $z = 2$.

The reduction has a practical lesson. It is the reason why, in the applications that follow, we may freely introduce a copy of a variable, or a new variable defined by a linear equation (like $d = Ab$ or $z = Ax - b$), and then run the *same* algorithm: every such formulation is a consensus problem for suitably defined $\tilde f$ and $\tilde g$.

## 10.7 Application: block-distributed flow control (Problem 8.2)

### The real problem

Chapter 8 solved network rate control by dual decomposition. There each link adjusted a price, each flow reacted, and the whole network cooperated through *prices*. Here is a different organisational problem. A network operator splits the links into two **groups** (say two regions run by two control centres). Each centre owns a solver for its own links. Some flows pass only through region 1, some only through region 2, and some cross both regions. We want the two solvers to find the globally optimal rates by exchanging only information about the crossing flows.

Notation, following the problem set: there are $n$ flows with rates $f \in \mathbb{R}^n_+$ over $m$ links; the routing matrix $R \in \mathbb{R}^{m\times n}$ has $R_{ij} = 1$ if flow $j$ uses link $i$ and $0$ otherwise; link traffic is $t = Rf$, capped by $c \in \mathbb{R}^m$; the objective is to maximise $U(f) = \sum_j U_j(f_j)$ with concave $U_j$. The links of group 1 are the first $m_a$ rows of $R$ and those of group 2 are the remaining rows. The flows divide into three kinds: $f_a$ (only group 1 links), $f_b$ (only group 2 links), and $f_c$ (links in both groups).

### Replicating the shared flows

The only coupling between the two groups is through $f_c$: the traffic of a crossing flow counts on both sides. **Replicate** it: group 1 gets its own copy $f_c^{(1)}$ and group 2 gets $f_c^{(2)}$, and we add the consistency constraint $f_c^{(1)} = f_c^{(2)}$. Put the utility of the crossing flows on group 1's side (a convention; either choice works). With $R_1 = [R_{1a}\ R_{1c}]$ the rows of group 1 restricted to the flows it sees, and $R_2 = [R_{2b}\ R_{2c}]$ likewise,

$$
\begin{aligned}
\text{maximise}\quad & U_a(f_a) + U_c(f_c^{(1)}) + U_b(f_b)\\
\text{subject to}\quad & R_{1a}f_a + R_{1c}f_c^{(1)} \preceq c_1,\qquad R_{2b}f_b + R_{2c}f_c^{(2)} \preceq c_2,\qquad f_c^{(1)} = f_c^{(2)} .
\end{aligned}
$$

This is a consensus problem on the crossing flows (formally a general-form problem whose matrices $A$, $B$ just select the $f_c$ components, which by Section 10.6 is again consensus). The first function $F$ collects everything about group 1 (negative utility plus the indicator of group 1's capacity constraints) and is a function of $x = (f_a, f_c^{(1)})$. The second, $G$, collects group 2's and is a function of $z = (f_b, f_c^{(2)})$. Only the $f_c$ parts of $x$ and $z$ are tied by the constraint, so the multiplier $u \in \mathbb{R}^{n_c}$ lives only on the crossing flows.

### The ADMM steps

With $\rho > 0$ and scaled dual variable $u$, the steps of Section 10.4 become:

1. **Group 1 solver.** Solve the flow-control problem for group 1 with an extra quadratic term that pulls the crossing flows toward group 2's copy: choose $(f_a, f_c^{(1)})$ to maximise $U_a(f_a) + U_c(f_c^{(1)}) - \frac\rho2\|f_c^{(1)} - f_c^{(2),k} + u^k\|^2$ subject to $R_{1a}f_a + R_{1c}f_c^{(1)} \preceq c_1$.
2. **Group 2 solver.** Solve the flow-control problem for group 2, this time pulling toward the *new* copy: choose $(f_b, f_c^{(2)})$ to maximise $U_b(f_b) - \frac\rho2\|f_c^{(1),k+1} - f_c^{(2)} + u^k\|^2$ subject to $R_{2b}f_b + R_{2c}f_c^{(2)} \preceq c_2$.
3. **Coordination.** $u^{k+1} = u^k + f_c^{(1),k+1} - f_c^{(2),k+1}$.

The coordinator never sees the utilities, the routing matrices or the capacities; it sees only the crossing-flow vectors. Each solver is an ordinary flow-control problem with one extra smooth term, so existing solvers (CVX in the problem set) can be reused.

### A feasible flow at every iteration

The copies $f_c^{(1),k}$ and $f_c^{(2),k}$ disagree until convergence. Each is feasible only for its own group of links. A flow vector feasible for the whole network is obtained by taking the **elementwise minimum**: $f_c^k = \min(f_c^{(1),k},\, f_c^{(2),k})$. Why this is feasible: all routing entries are nonnegative, so *decreasing* a flow can only decrease link traffic; the minimum is no larger than either copy, so every link constraint of both groups still holds. (Take utilities increasing: lowering $f_c$ costs utility, but the vector is guaranteed feasible and the loss tends to zero as the copies converge.) This is how one measures progress in Problem 8.2: $U(f^k) - U^\ast$ against $k$.

> **Worked example 10.5: a three-flow network**
>
> Two links, one per group, with capacities $c_1 = 1$ and $c_2 = 2$. Flow $a$ uses link 1 only, flow $b$ uses link 2 only, flow $c$ uses both. Utilities are $U_j(f) = \log f$. So we maximise $\log f_a + \log f_b + \log f_c$ subject to $f_a + f_c \le 1$ and $f_b + f_c \le 2$.
>
> *Exact solution.* Both constraints are tight. With multipliers $\lambda_1, \lambda_2$ the optimality conditions are $1/f_a = \lambda_1$, $1/f_b = \lambda_2$, $1/f_c = \lambda_1 + \lambda_2$. Substituting $f_a = 1 - f_c$ and $f_b = 2 - f_c$ gives $1/f_c = 1/(1 - f_c) + 1/(2 - f_c)$. Multiply through by $f_c(1 - f_c)(2 - f_c)$: $(1 - f_c)(2 - f_c) = f_c(2 - f_c) + f_c(1 - f_c)$, i.e. $2 - 3f_c + f_c^2 = 3f_c - 2f_c^2$, i.e. $3f_c^2 - 6f_c + 2 = 0$. The root in $(0, 1)$ is $f_c^\ast = 1 - 1/\sqrt3 \approx 0.42265$, so $f_a^\ast \approx 0.57735$, $f_b^\ast \approx 1.57735$.
>
> *ADMM with $\rho = 1$.* Each group solves a one-variable problem (the other flow takes up the slack). Group 1, given target $t = f_c^{(2),k} - u^k$, solves $\min_{f}\ -\log(1 - f) - \log f + \frac12(f - t)^2$, with optimality condition $1/(1-f) - 1/f + (f - t) = 0$. Group 2, given $s = f_c^{(1),k+1} + u^k$, solves $\min_{f}\ -\log(2 - f) + \frac12(s - f)^2$ with condition $1/(2 - f) - (s - f) = 0$ (the flow constraint $f \ge 0$ is never active in this run, so it can be ignored). Start at $f_c^{(2),0} = 0.5$, $u^0 = 0$:
>
> | $k$ | $f_c^{(1)}$ | $f_c^{(2)}$ | $u$ | feasible $\min$ |
> |---|---|---|---|---|
> | 1 | 0.5000 | 0.0000 | 0.5000 | 0.0000 |
> | 2 | 0.3934 | 0.3038 | 0.5896 | 0.3038 |
> | 3 | 0.4149 | 0.3852 | 0.6193 | 0.3852 |
> | 5 | 0.4219 | 0.4186 | 0.6324 | 0.4186 |
> | 8 | 0.4226 | 0.4225 | 0.6339 | 0.4225 |
>
> Row 1: with $t = 0.5$ the group-1 condition holds at $f = 0.5$ because $1/0.5 - 1/0.5 + 0 = 0$; with $s = 0.5$ the group-2 condition $1/(2 - f) = 0.5 - f$ holds at $f = 0$ because $1/2 = 0.5$. Then $u^1 = 0 + 0.5 - 0 = 0.5$.
>
> Group 2's copy climbs steadily from $0$ to the optimum $0.42265$, while group 1's copy first undershoots ($0.3934$ at $k = 2$) and then rises. The feasible flow is always the smaller of the two copies. The scaled dual variable $u$ converges to about $0.634$.

The converged scaled dual variable is a price. In group 1's optimality condition at consensus, $\rho u^\ast = 1/f_c^\ast - 1/(1 - f_c^\ast) = 2.3660 - 1.7321 = 0.6340$. This is the marginal utility of the crossing flow beyond what link 1 alone would charge it; it equals $\lambda_2 = 1/f_b^\ast = 0.6340$, the price of link 2. That agrees with $u^8 = 0.6339$.

<!-- visual:f10-2 -->

The figure shows the three flows on the two-group network, and the two copies $f_c^{(1)}$, $f_c^{(2)}$ approaching each other across iterations. Notice that the *feasible* flow (the minimum) is below the optimum for all early iterations, so the utility is approached from below.

## 10.8 Application: smart-grid device coordination (Problem 8.3)

### The real problem

An electrical grid has $N$ devices (generators, loads, batteries) and $T$ time periods. Device $i$ has an energy profile $p^i \in \mathbb{R}^T$; $p^i_t > 0$ means it consumes in period $t$, and $p^i_t < 0$ means it produces. Each device has a convex cost $f_i(p^i)$ that also encodes its constraints by taking the value $+\infty$ for infeasible profiles. In every period energy must balance:

$$
\sum_{i=1}^N p^i_t = 0, \qquad t = 1, \ldots, T .
$$

The **optimal profile coordination problem** is to minimise $\sum_i f_i(p^i)$ subject to these balance constraints. Neither the operator nor the other devices should need to know what a device's cost function or constraints are. Each device should only solve its own small problem and send its proposed profile.

### Putting the problem in consensus form

Let $x = (p^1, \ldots, p^N)$, let $F(x) = \sum_i f_i(p^i)$, and let $G$ be the indicator of the *balance subspace* $\mathcal{B} = \{z = (z^1,\ldots,z^N) : \sum_i z^i = 0\}$. The problem is $\min F(x) + G(z)$ subject to $x = z$. The steps of Section 10.4 with $\lambda = 1/\rho$:

$$
\begin{aligned}
p^{i,k+1} &= \arg\min_{p}\Big( f_i(p) + \frac\rho2\|p - z^{i,k} + u^{i,k}\|_2^2\Big) \qquad\text{(separate, parallel, one per device)},\\
z^{k+1} &= \Pi_{\mathcal B}\big(p^{k+1} + u^k\big),\\
u^{k+1} &= u^k + p^{k+1} - z^{k+1}.
\end{aligned}
$$

The projection onto $\mathcal B$ subtracts the average over devices: if $\bar w = \frac1N\sum_i w^i$, then $\Pi_{\mathcal B}(w)^i = w^i - \bar w$. (It is the closest point to $w$ with zero sum.) Substituting,

$$
z^{i,k+1} = p^{i,k+1} + u^{i,k} - \bar p^{k+1} - \bar u^k, \qquad u^{i,k+1} = \bar p^{k+1} + \bar u^k .
$$

The second formula says that $u^{i,k+1}$ is the same for every device $i$ (the right-hand side does not depend on $i$). From iteration 1 on, all devices share a single vector $u^k \in \mathbb{R}^T$ and $\bar u^k = u^k$, so $u^{k+1} = u^k + \bar p^{k+1}$. The first formula then reads $z^{i,k+1} = p^{i,k+1} - \bar p^{k+1}$. The algorithm collapses to the very simple, well-known form:

$$
p^{i,k+1} = \arg\min_p\Big( f_i(p) + \frac\rho2\big\|p - p^{i,k} + \bar p^k + u^k\big\|^2\Big), \qquad u^{k+1} = u^k + \bar p^{k+1}.
$$

The only information broadcast is $\bar p^k + u^k$, a vector of length $T$ (one number per period); no device sees any other's cost function. The quantity $\rho u^k$ is the **price** of energy in each period: when the average $\bar p^k$ is positive (more consumption than production), the price rises.

### A numerical example

Three devices, $T = 1$: two generators with costs $\alpha_1q^2 + \beta_1q$ and $\alpha_2q^2 + \beta_2q$ for production $q = -p \ge 0$, with $(\alpha_1, \beta_1) = (1, 0)$ and $(\alpha_2, \beta_2) = (0.5, 1)$, and a fixed load of $d = 6$ (so its profile is $p = 6$ with zero cost). Balance: $q_1 + q_2 = 6$.

*Exact answer.* Equal marginal cost: $2\alpha_1q_1 + \beta_1 = 2\alpha_2q_2 + \beta_2$, i.e. $2q_1 = q_2 + 1$. With $q_1 + q_2 = 6$: $3q_1 = 7$, so $q_1 = 7/3$, $q_2 = 11/3$, and the marginal price is $2q_1 = 14/3 \approx 4.667$.

*Generator update.* For $\rho = 1$, writing $v = p^{i,k} - \bar p^k - u^k$ and $p = -q$, the local problem is $\min_q\ \alpha q^2 + \beta q + \frac\rho2(q + v)^2$, with solution $q = (-\beta - \rho v)/(2\alpha + \rho)$. Start from $p^0 = (0, 0, 6)$, $u^0 = 0$. Then $\bar p^0 = 2$ and $v = (-2, -2, 4)$:

Generator 1: $q = (0 + 2)/(2 + 1) = 2/3$, so $p^{1,1} = -0.6667$.
Generator 2: $q = (-1 + 2)/(1 + 1) = 1/2$, so $p^{2,1} = -0.5$.
The load stays at $6$. The average is $\bar p^1 = (-0.6667 - 0.5 + 6)/3 = 1.6111$ and $u^1 = 1.6111$.

| $k$ | $p^1$ | $p^2$ | $\bar p^k$ (imbalance) | $u^k$ (price/$\rho$) |
|---|---|---|---|---|
| 1 | -0.6667 | -0.5000 | 1.6111 | 1.6111 |
| 2 | -1.2963 | -1.3611 | 1.1142 | 2.7253 |
| 3 | -1.7119 | -2.1003 | 0.7293 | 3.4546 |
| 4 | -1.9652 | -2.6421 | 0.4642 | 3.9188 |
| 5 | -2.1161 | -3.0125 | 0.2905 | 4.2092 |

The imbalance $\bar p^k$ decreases steadily (the first step multiplies it by 0.81, from $2$ to $1.61$; later steps by factors between 0.62 and 0.70) while the generators' production rises toward $2.333$ and $3.667$ and the price climbs toward $4.667$. Notice that the residual is positive throughout: demand exceeds supply, the price rises, and generators respond by producing more. That is exactly the dynamics of a market clearing.

<!-- visual:f10-3 -->

### With batteries and limits

For the full problem set instance (generator limits, fixed load, battery with charge level $q_t = \sum_{\tau<t}p_\tau \in [0, Q]$ for $t = 1, \ldots, T+1$ and rate limits; this $q_t$ is the problem set's notation and is unrelated to the production $q$ of the example above) each device's local problem is a small convex QP in $p^i \in \mathbb{R}^T$, solved by CVX in the problem set; the coordination step is unchanged. The problem set also asks you to examine the effect of $\rho$ on the convergence rate, which is the subject of Section 10.11.

## 10.9 Application: radiation treatment planning (Problem 8.4)

### The real problem

A radiation machine delivers $n$ beams; $b_i \in [0, 1]$ is the level of beam $i$. The patient is divided into $m$ voxels (pixels in two dimensions), and the dose in voxel $i$ is $d_i$, collected in $d = Ab$ where $A \in \mathbb{R}^{m\times n}$ has nonnegative entries and $m > n$ (more voxels than beams). Doctors prescribe a lower target $d^{\min}_i$ and an upper target $d^{\max}_i$ for each voxel: large lower targets in the tumour, small upper targets in critical organs. These cannot normally all be met, so we minimise the total violation:

$$
\begin{aligned}
\text{minimise}\quad & \mathbf 1^T(d^{\min} - d)_+ + \mathbf 1^T(d - d^{\max})_+\\
\text{subject to}\quad & 0 \preceq b \preceq 1,\quad d = Ab .
\end{aligned}
$$

Here $(\cdot)_+ = \max(\cdot, 0)$ elementwise. The objective is a convex piecewise-linear function of $d$, not differentiable; the problem is a linear program, but for instances with thousands of voxels it is attractive to avoid solving it by interior point methods.

### The splitting

There are two kinds of structure: a *linear equation* ($d = Ab$) and a *separable nonlinear* part (box constraints on $b$, piecewise-linear costs on each $d_i$). Put each in its own step. Let $x = (b, d)$ with $F(x) = I\{d = Ab\}$, and $z = (\tilde b, \tilde d)$ with $G(z) = I\{0 \preceq \tilde b \preceq 1\} + \sum_i \varphi_i(\tilde d_i)$, where $\varphi_i(t) = (d^{\min}_i - t)_+ + (t - d^{\max}_i)_+$. Consensus ADMM with penalty $\rho$ and scaled duals $(u_b, u_d)$:

$$
\begin{aligned}
(b, d)^{k+1} &= \Pi_{\{d = Ab\}}\big(\tilde b^k - u_b^k,\ \tilde d^k - u_d^k\big),\\
\tilde b^{k+1} &= \Pi_{[0,1]^n}\big(b^{k+1} + u_b^k\big),\\
\tilde d^{k+1}_i &= \operatorname{prox}_{\varphi_i/\rho}\big(d^{k+1}_i + u^k_{d,i}\big),\\
u^{k+1} &= u^k + (b, d)^{k+1} - (\tilde b, \tilde d)^{k+1} .
\end{aligned}
$$

### Step 1: projection onto $d = Ab$

Given a point $(v, w)$, find the closest point $(b, d)$ with $d = Ab$: minimise $\tfrac12\|b - v\|^2 + \tfrac12\|d - w\|^2$ with $d = Ab$. Substituting $d$, minimise $\tfrac12\|b - v\|^2 + \tfrac12\|Ab - w\|^2$. The gradient is $(b - v) + A^T(Ab - w)$; setting it to zero,

$$
(I + A^TA)\,b = v + A^Tw, \qquad d = Ab .
$$

The matrix $I + A^TA$ is $n\times n$, symmetric positive definite, and does not change from iteration to iteration. One could instead eliminate $b$ and use $I + AA^T$ ($m \times m$), by the matrix inversion identity $A^T(I + AA^T)^{-1} = (I + A^TA)^{-1}A^T$, but since $m > n$ the $n\times n$ system is much cheaper. **Cost.** First iteration: form $A^TA$ ($\sim mn^2$ operations), Cholesky-factor $I + A^TA$ ($\sim n^3/3$). Every later iteration reuses the factor: $A^Tw$ costs $mn$, the two triangular solves cost $n^2$ each, and $Ab$ costs $mn$. Since $m > n$ the total is $O(mn)$.

> **Worked example 10.6: one projection**
>
> $A = \begin{bmatrix}1 & 0\\ 1 & 1\\ 0 & 2\end{bmatrix}$, $(v, w) = \big((0.5, 0.5),\ (1, 2, 3)\big)$. Then $A^TA = \begin{bmatrix}2 & 1\\ 1 & 5\end{bmatrix}$, $I + A^TA = \begin{bmatrix}3 & 1\\ 1 & 6\end{bmatrix}$ with determinant $17$, inverse $\tfrac1{17}\begin{bmatrix}6 & -1\\ -1 & 3\end{bmatrix}$. $A^Tw = (1 + 2,\ 2 + 6) = (3, 8)$ so $v + A^Tw = (3.5, 8.5)$ and
>
> $b = \tfrac1{17}\big(6\cdot 3.5 - 8.5,\ -3.5 + 3\cdot 8.5\big) = \tfrac1{17}(12.5,\ 22) = (0.7353,\ 1.2941).$
>
> Then $d = Ab = (0.7353,\ 2.0294,\ 2.5882)$. Check optimality: the residual $(b - v) + A^T(d - w)$ should vanish. $b - v = (0.2353, 0.7941)$, $d - w = (-0.2647, 0.0294, -0.4118)$, $A^T(d - w) = (-0.2353, -0.7941)$ ✓. (The cost of this projection for the textbook instance is quantified in Exercise 10.)

### Step 2: the proximal operator of the dose penalty

Both $\tilde b$ and $\tilde d$ steps are separable. The box projection is clipping. For each voxel, $\varphi(t) = (d^{\min} - t)_+ + (t - d^{\max})_+$ with $d^{\min} \le d^{\max}$ has slope $-1$ below $d^{\min}$, slope $0$ between, slope $+1$ above $d^{\max}$. Its proximal operator with step $\lambda = 1/\rho$ is derived in Exercise 9:

$$
\operatorname{prox}_{\lambda\varphi}(v) = \begin{cases} v + \lambda & v < d^{\min} - \lambda,\\ d^{\min} & d^{\min} - \lambda \le v \le d^{\min},\\ v & d^{\min} \le v \le d^{\max},\\ d^{\max} & d^{\max} \le v \le d^{\max} + \lambda,\\ v - \lambda & v > d^{\max} + \lambda .\end{cases}
$$

In words: outside the target window the point is pushed *toward* the window by $\lambda$ (unit slope times the step); if it is within $\lambda$ of the window, it lands exactly on the window edge; inside the window it stays. For $d^{\min} = 2$, $d^{\max} = 3$ and $\lambda = 0.5$: $v = 1 \mapsto 1.5$; $v = 1.8 \mapsto 2$; $v = 2.5 \mapsto 2.5$; $v = 3.2 \mapsto 3$; $v = 4 \mapsto 3.5$.

<!-- visual:f10-4 -->

The graph shows this "shifted dead zone" map. Compare it with soft thresholding (Section 10.2): soft thresholding has a dead zone *around zero* that maps to zero; the dose penalty has a dead zone, the interval $[d^{\min}, d^{\max}]$, which maps to itself, and two flat plateaus of width $\lambda$ that map to the window's edges.

### Total cost per iteration

All the separable steps cost $O(m + n)$. The linear solve costs $O(mn)$ after the first iteration. For the problem-set instance ($50\times 50$ pixels, so $m = 2500$, and $n = 400$ beams), Exercise 10 counts the first iteration (forming $A^TA$, which dominates, plus the Cholesky factorisation) at about $4.2\times 10^8$ multiply-adds against about $2.3\times 10^6$ for each later iteration.

## 10.10 Application: quantile regression (Problem 8.5)

### The real problem

Least squares fits the *mean* of a response. A bank that wants the level of loss exceeded only 10 percent of the time, or a hospital that wants the 80th percentile of waiting times given patient characteristics, needs a different fit. **Quantile regression** replaces the squared error by an asymmetric absolute error. For $\alpha \in (0, 1)$ define the **check function**

$$
h_\alpha(x) = \alpha\,\mathbf 1^Tx_+ + (1 - \alpha)\,\mathbf 1^Tx_-, \qquad x_+ = \max(x, 0),\ \ x_- = \max(-x, 0),
$$

so that positive entries cost $\alpha$ per unit and negative entries cost $1 - \alpha$ per unit. The quantile regression problem is

$$
\text{minimise}\quad h_\alpha(Ax - b), \qquad x \in \mathbb{R}^n,\ A \in \mathbb{R}^{m\times n},\ b \in \mathbb{R}^m .
$$

**Connection to quantiles.** Take $n = 1$ and $A = \mathbf 1$, so that we fit a constant $x$ to numbers $b_1, \ldots, b_m$. For $x$ not equal to any data point, the derivative of $h_\alpha(\mathbf 1x - b)$ is $\alpha\cdot\#\{i: b_i < x\} - (1 - \alpha)\cdot\#\{i: b_i > x\}$. It vanishes when the fraction of data below $x$ is $1 - \alpha$. So with this sign convention (positive residual $Ax - b$ is penalised by $\alpha$) the minimiser is the $(1-\alpha)$-quantile of the data; $\alpha = 1/2$ gives the median. (The problem set refers to its exercise 1.4 for this connection; here we derived what we need directly.)

### Part (a): the proximal operator of $h_\alpha$

The function is separable, so work with one coordinate. $h(t) = \alpha t$ for $t > 0$, $h(t) = -(1-\alpha)t$ for $t < 0$, and $\partial h(0) = [-(1-\alpha), \alpha]$. The proximal operator solves $x = v - \lambda s$ with $s \in \partial h(x)$. If $x > 0$ then $s = \alpha$ and $x = v - \lambda\alpha$, which requires $v > \lambda\alpha$. If $x < 0$ then $s = -(1 - \alpha)$ and $x = v + \lambda(1-\alpha)$, requiring $v < -\lambda(1-\alpha)$. In the remaining range $-\lambda(1-\alpha) \le v \le \lambda\alpha$ we take $x = 0$, since $s = v/\lambda \in \partial h(0)$. Summarising,

$$
\operatorname{prox}_{\lambda h_\alpha}(v)_i = \begin{cases} v_i - \lambda\alpha & v_i > \lambda\alpha,\\ 0 & -\lambda(1-\alpha) \le v_i \le \lambda\alpha,\\ v_i + \lambda(1-\alpha) & v_i < -\lambda(1-\alpha).\end{cases}
$$

Equivalently, $\operatorname{prox}_{\lambda h_\alpha}(v) = v - \Pi_{[-\lambda(1-\alpha),\ \lambda\alpha]}(v)$, applied elementwise: subtract the part of $v$ that fits in the dead interval. For $\alpha = 1/2$ we have $h_{1/2}(x) = \tfrac12\|x\|_1$, and the formula gives the soft-thresholding map $S_{\lambda/2}$ ✓. For an asymmetric $\alpha$ the dead zone is not centred at zero: the figure below shows $\alpha = 0.7$, $\lambda = 1$, with dead zone $[-0.3, 0.7]$.

<!-- visual:f10-5 -->

### Part (b): the ADMM iteration

Introduce $z = Ax - b$ as a new variable with its own constraint, giving $\min h_\alpha(z)$ s.t. $Ax - z = b$. In general form this is $f = 0$, $g = h_\alpha$, with matrices $A$ and $-I$ and right-hand side $b$. The steps, using scaled $u \in \mathbb{R}^m$:

$$
\begin{aligned}
x^{k+1} &= \arg\min_x\ \tfrac12\|Ax - (b + z^k - u^k)\|_2^2 = (A^TA)^{-1}A^T(b + z^k - u^k),\\
z^{k+1} &= \operatorname{prox}_{h_\alpha/\rho}\big(Ax^{k+1} - b + u^k\big),\\
u^{k+1} &= u^k + Ax^{k+1} - b - z^{k+1} .
\end{aligned}
$$

The closed form assumes that $A$ has full column rank (true with probability one for the random $m \times n$ data of part (c), since $m > n$), so that $A^TA$ is invertible. The $x$-update is a least-squares problem whose matrix is the same in every iteration. **Speed-up after the first step:** factor $A^TA = LL^T$ (or compute a QR factorisation of $A$) once, at cost $O(mn^2)$, and then every later $x$-update costs only $O(mn)$ (one product with $A^T$, two triangular solves of cost $n^2$ each). The $z$-update costs $O(m)$.

> **Worked example 10.7: ADMM for a median-like fit**
>
> Fit a constant ($A = \mathbf 1$, $n = 1$) to $b = (1, 2, 3, 4, 10)$ with $\alpha = 0.7$, $\rho = 1$.
>
> *Exact answer.* The minimiser is the $0.3$-quantile. For $x \in (2, 3)$ the derivative is $0.7\cdot 2 - 0.3\cdot 3 = 0.5 > 0$; for $x \in (1, 2)$ it is $0.7\cdot 1 - 0.3\cdot 4 = -0.5 < 0$; so the minimum is at the data point $x = 2$. The optimal value is $h_{0.7}(2 - b) = 0.7\cdot 1 + 0.3(1 + 2 + 8) = 4$ (residuals $2 - b = (1, 0, -1, -2, -8)$).
>
> *ADMM.* With $z^0 = u^0 = 0$ the $x$-update is the mean of $b + z - u$.
>
> Iteration 1: $x^1 = \operatorname{mean}(b) = 4$. The argument of the prox is $x^1 - b + 0 = (3, 2, 1, 0, -6)$. With $\lambda = 1$ the dead zone is $[-0.3, 0.7]$: $z^1 = (3 - 0.7,\ 2 - 0.7,\ 1 - 0.7,\ 0,\ -6 + 0.3) = (2.3, 1.3, 0.3, 0, -5.7)$. $u^1 = (3, 2, 1, 0, -6) - z^1 = (0.7, 0.7, 0.7, 0, -0.3)$.
>
> Iteration 2: $b + z^1 - u^1 = (2.6, 2.6, 2.6, 4, 4.6)$, whose mean is $x^2 = 3.28$. Iteration 3: $x^3 = 3.04$. After 40 iterations $x^{40} = 1.9935$, close to the optimum $2$.

The iterates settle slowly and oscillate around the optimum ($x^{10} = 2.1352$, $x^{20} = 2.0703$, $x^{30} = 1.9784$, $x^{40} = 1.9935$): the solution sits at a *kink* of the objective (a data point), and ADMM has to identify which residuals sit exactly at zero before it settles. In this run, by iteration 20 the second coordinate is exactly $z_2 = 0$ while its dual variable is still creeping upward.

### Part (c): the experiment

The problem set asks you to run the method on $m = 2000$, $n = 200$ with $A$ and $b$ uniform random, for $\alpha \in \{0.2, 0.5, 0.8\}$, to report the optimal values, and to plot histograms of the residual $Ax - b$. We have not run that instance for this chapter, so no numbers are quoted. What the theory predicts qualitatively: positive residuals cost $\alpha$ per unit and negative residuals cost $1 - \alpha$, so a larger $\alpha$ makes positive residuals more expensive: the residual histogram shifts toward negative values as $\alpha$ grows, and toward positive values as $\alpha$ shrinks. (For the constant fit above, the optimal $x$ is the $(1-\alpha)$-quantile, so roughly a fraction $1 - \alpha$ of the residuals $x - b_i$ is positive; the same balance holds approximately for the regression.) Check your implementation on a small instance against a general-purpose solver, as the problem suggests, before running the large one.

## 10.11 Practice: the penalty parameter, stopping, and what can go wrong

### The penalty parameter $\rho$

The convergence theory (consensus ADMM is Douglas-Rachford, Theorem 10.2) says that ADMM converges for *every* $\rho > 0$. It does not say that all values are equally good. Recall that $\rho$ is the reciprocal of the splitting step length $\lambda$:

- A **large** $\rho$ makes the quadratic penalty dominate. The iterates are pinned to satisfy the constraint ($x \approx z$) at every step, but each step moves little toward lower cost. Primal residuals are small, progress is slow.
- A **small** $\rho$ makes the penalty weak. The $x$-step and $z$-step each nearly minimise their own function, ignoring the other; the residual $x - z$ is large and the dual variable $u$ must do all the work of bringing them together.

The experiment below measures the trade-off on a deliberately simple consensus problem: minimise $2(x - 3)^2 + |z|$ subject to $x = z$. Its solution is $x^\ast = 2.75$ (from $4(x - 3) + 1 = 0$). With scaled ADMM, $x^{k+1} = (12 + \rho(z^k - u^k))/(4 + \rho)$, $z^{k+1} = S_{1/\rho}(x^{k+1} + u^k)$, $u^{k+1} = u^k + x^{k+1} - z^{k+1}$, starting from $z^0 = u^0 = 0$. Counting the iterations until both $|z^k - x^\ast|$ and $|x^k - z^k|$ are below $10^{-6}$:

| $\rho$ | 0.01 | 0.05 | 0.25 | 1 | 4 | 16 |
|---|---|---|---|---|---|---|
| iterations | 38 | 11 | 7 | 10 | 22 | 67 |

The count is smallest near $\rho = 0.25$ and rises on both sides. Far from the best value the growth is roughly proportional: in $\rho$ for large $\rho$ (67 iterations at $\rho = 16$, 245 at $\rho = 64$) and in $1/\rho$ for small $\rho$ (38 at $\rho = 0.01$, 351 at $\rho = 0.001$). Near the best value the table is flatter (38 against 11 for a factor 5 in $\rho$). The best $\rho$ depends on the curvature of $f$ (here 4) and the scale of the data, and there is no universally good value. In Problem 8.3 you are asked to experiment with a few values of $\rho$ and compare the convergence of the energy-balance residual; the same U-shape should appear.

<!-- visual:i10-1 -->

Use the interactive to move $\rho$ and watch the error curves and the iteration count. Compare the three regimes in the table: at small $\rho$ the iterate $x^k$ is dominated by its own function $f$ (the minimiser of $f$ alone is $3$) and the dual variable has to accumulate before the copies agree; at large $\rho$ the copies agree at once, but each step moves only a little.

### Stopping criteria

For consensus ADMM, define the **primal residual** $r^{k+1} = x^{k+1} - z^{k+1}$ (violation of the constraint) and the **dual residual** $s^{k+1} = \rho(z^{k+1} - z^k)$ (change of the $z$ iterate, scaled; it measures how far $z^{k+1}$ is from satisfying the dual optimality condition). Beyond the course (Boyd et al., 2011): a sensible stopping rule is to stop when both norms fall below tolerances. In the smart-grid problem every block of the primal residual $p^{i,k} - z^{i,k}$ equals the energy-balance residual $\bar p^k$ (so $\|r^k\| = \sqrt N\,\|\bar p^k\|$), which is what Problem 8.3 asks you to plot.

### Practical checklist

1. **Cache factorisations.** When one step is a linear solve with a matrix that does not change ($I + A^TA$ in radiation planning, $A^TA$ in quantile regression, $A^TA + \rho I$ in lasso), factor it once. The first iteration is expensive and all later ones cost $O(mn)$.
2. **Split so each step is cheap.** The art of ADMM is the choice of splitting. In Problem 8.4 the linear equation and the nonlinear penalty were given separate steps; in Problem 8.5 the least-squares solve and the check function were.
3. **Use residual and objective together.** A tiny primal residual does not mean convergence (Example 10.3 had zero residual at iteration 3 with $x = 0.625$ and optimum $1$).
4. **Convexity matters.** Everything here assumes convex $f$ and $g$. For nonconvex problems ADMM is a heuristic with no guarantee.
5. **Constraint violation of the *feasible* point.** For distributed problems (flow control), build a feasible point from the copies (the elementwise minimum) so that progress is measured honestly.

## 10.12 Exercises

1. **(Computation)** Evaluate: (a) $\operatorname{prox}_{2|\cdot|}$ at $5$, $-1$ and $-4$; (b) the projection of $(1.7, -0.4, 0.3)$ onto $[0, 1]^3$; (c) $\operatorname{prox}_{\lambda h}(1)$ for $h(x) = \tfrac12(x - 4)^2$ and $\lambda = 2$; (d) the Cayley operator $C_h(5) = 2\operatorname{prox}_{\lambda h}(5) - 5$ for $h = |\cdot|$ and $\lambda = 2$.
2. **(Computation)** Let $f(x) = \tfrac12(x - 6)^2$, $g(x) = 4|x|$, $\lambda = 1$. (a) Find the minimiser of $f + g$. (b) Carry out three steps of Douglas-Rachford (in the order of Section 10.3) from $z^0 = 0$ and give a closed formula for $z^k$. (c) What does Peaceman-Rachford give from $z^0 = 0$?
3. **(Proof)** Let $f(x) = \tfrac12x^TPx + q^Tx$ with $P$ symmetric positive definite, eigenvalues $\mu_1 \ge \cdots \ge \mu_n > 0$. (a) Show $C_f(v) = (I - \lambda P)(I + \lambda P)^{-1}v - 2\lambda(I + \lambda P)^{-1}q$. (b) Show that the Lipschitz constant of $C_f$ is $\max_i |1 - \lambda\mu_i|/(1 + \lambda\mu_i)$. (c) Show that this is minimised at $\lambda = 1/\sqrt{\mu_1\mu_n}$ with value $(\sqrt\kappa - 1)/(\sqrt\kappa + 1)$.
4. **(Computation)** For $P = \operatorname{diag}(1, 16)$, compare the contraction factors of Peaceman-Rachford for $\lambda = 1$ and $\lambda = \lambda_{\mathrm{opt}}$, and estimate how many iterations are needed to reduce the error by $10^{-6}$ in each case.
5. **(Computation)** Consider $\min \tfrac12(x - 4)^2 + |z|$ subject to $x - 2z = 0$. (a) Identify $A, B, c$. (b) Write the reduced consensus problem: give $\tilde f$ and $\tilde g$. (c) Solve the problem. (d) Perform one iteration of general-form ADMM with $\rho = 1$ from $z^0 = u^0 = 0$ and check that it matches one iteration of consensus ADMM on $(\tilde f, \tilde g)$.
6. **(Proof)** Prove the scaled form of the augmented Lagrangian, $y^Tr + \frac\rho2\|r\|^2 = \frac\rho2\|r + y/\rho\|^2 - \|y\|^2/(2\rho)$. Check numerically with $y = 3$, $\rho = 2$, $r = 0.5$.
7. **(Application)** In Example 10.5, take the iterate $k = 2$: $f_c^{(1)} = 0.3934$ and $f_c^{(2)} = 0.3038$ with the group solutions $f_a = 1 - f_c^{(1)}$, $f_b = 2 - f_c^{(2)}$. (a) Form the feasible flow vector by the minimum rule and check both capacity constraints. (b) Compute the utility gap $U^\ast - U(f)$ with $U = \sum\log f_j$. (c) Prove in general that the elementwise-minimum rule produces a feasible vector when all entries of $R$ are nonnegative.
8. **(Application)** Smart grid with $N = 3$ devices, $T = 1$: generators with costs $2q^2$ and $q^2$ ($q = -p \ge 0$), and a fixed load of $9$. (a) Find the optimal production and the price. (b) Show that after the first iteration all devices' scaled dual variables are equal. (c) With $\rho = 2$, $p^0 = (0, 0, 9)$, $u^0 = 0$, compute the first iteration.
9. **(Proof)** Derive the proximal operator of $\varphi(t) = (d^{\min} - t)_+ + (t - d^{\max})_+$ with $d^{\min} \le d^{\max}$, and evaluate it for $d^{\min} = 1$, $d^{\max} = 4$, $\lambda = 0.25$ at $v = 0.5, 0.9, 2, 4.2, 5$.
10. **(Application)** For the radiation-planning instance with $m = 2500$ and $n = 400$, count (in multiply-adds, to leading order) the cost of the first ADMM iteration and of each later one, and compare with the cost of factoring the $m \times m$ matrix $I + AA^T$.
11. **(Computation)** Take $\alpha = 0.25$, $\lambda = 2$. Compute $\operatorname{prox}_{\lambda h_\alpha}(v)$ for $v = (3, 0.2, -1, -4)$. Show that $\alpha = 1/2$ recovers soft thresholding.
12. **(Computation)** Quantile regression of a constant to $b = (0, 1, 2, 5)$ with $\alpha = 0.6$. (a) Find the exact optimum and optimal value. (b) Perform two $x$-updates of ADMM with $\rho = 1$ from $z^0 = u^0 = 0$.
13. **(Concept)** True or false, with reasons. (a) ADMM for consensus needs the proximal operator of $f + g$. (b) A zero primal residual proves optimality. (c) The scaled dual variable at the optimum is the same for every $\rho$. (d) Peaceman-Rachford always converges.
14. **(Computation)** Use forward-backward splitting on $\min \tfrac12(x - 6)^2 + 2|x|$ with $\lambda = 0.5$: verify the optimum is a fixed point and compute three iterations from $0$.

### Solutions

> **Solution 10.1**
>
> (a) $S_2(5) = 3$, $S_2(-1) = 0$ (since $|-1| \le 2$), $S_2(-4) = -4 + 2 = -2$.
>
> (b) Clip each entry: $(1, 0, 0.3)$.
>
> (c) $(\lambda c + v)/(1 + \lambda) = (2\cdot 4 + 1)/3 = 3$. Direct check: minimise $\tfrac12(x - 4)^2 + (x - 1)^2/4$; derivative $x - 4 + (x - 1)/2 = 0$ gives $1.5x = 4.5$, $x = 3$ ✓.
>
> (d) $\operatorname{prox}_{2|\cdot|}(5) = 3$, so $C_h(5) = 2\cdot 3 - 5 = 1$.

> **Solution 10.2**
>
> (a) The optimality condition is $x - 6 + 4\,\mathrm{sign}(x) = 0$. For $x > 0$ it gives $x = 2$ ✓ (positive). So $x^\ast = 2$.
>
> (b) $\operatorname{prox}_f(z) = (z + 6)/2$, $\operatorname{prox}_g = S_4$. From $z^0 = 0$: $x^\circ = 3$, $z^\circ = 6$, $x^1 = S_4(6) = 2$, $z^1 = 0 + 2 - 3 = -1$. Next: $x^\circ = 2.5$, $z^\circ = 5 + 1 = 6$, $x^2 = 2$, $z^2 = -1 + 2 - 2.5 = -1.5$. Next: $x^\circ = 2.25$, $z^\circ = 6$, $x^3 = 2$, $z^3 = -1.5 + 2 - 2.25 = -1.75$. In general $z^\circ = (z + 6) - z = 6$ always, so $z^{k+1} = z^k + 2 - (z^k + 6)/2 = \tfrac12 z^k - 1$, with fixed point $z = -2$. The distance $z^k + 2$ halves each step: $2, 1, 0.5, 0.25$, so $z^k = -2 + 2^{1-k}$ for all $k \ge 0$. At the fixed point $x^\circ = (-2 + 6)/2 = 2 = x^\ast$ ✓.
>
> (c) PR: $z^{1} = 2x^1 - z^\circ = 4 - 6 = -2$, the exact fixed point after one step.

> **Solution 10.3**
>
> (a) The prox solves $(x - v)/\lambda + Px + q = 0$, i.e. $(I + \lambda P)x = v - \lambda q$, so $\operatorname{prox}_{\lambda f}(v) = (I + \lambda P)^{-1}(v - \lambda q)$. Then $C_f(v) = 2(I + \lambda P)^{-1}(v - \lambda q) - v = \big(2(I + \lambda P)^{-1} - I\big)v - 2\lambda(I + \lambda P)^{-1}q$. Since $2(I + \lambda P)^{-1} - I = (I + \lambda P)^{-1}\big(2I - I - \lambda P\big) = (I + \lambda P)^{-1}(I - \lambda P)$, and the two factors commute (both are functions of $P$), this equals $(I - \lambda P)(I + \lambda P)^{-1}$.
>
> (b) $C_f$ is affine with linear part $M = (I - \lambda P)(I + \lambda P)^{-1}$, symmetric with eigenvalues $(1 - \lambda\mu_i)/(1 + \lambda\mu_i)$. The Lipschitz constant of an affine map is the spectral norm of $M$, which for a symmetric matrix is the largest absolute eigenvalue.
>
> (c) Let $\phi(s) = |1 - s|/(1 + s)$ for $s > 0$. It decreases from $1$ to $0$ on $(0, 1]$ and increases from $0$ toward $1$ on $[1, \infty)$. The constant is $\max_i\phi(\lambda\mu_i) = \max(\phi(\lambda\mu_n), \phi(\lambda\mu_1))$ because the maximum of a function that is decreasing then increasing over an interval is at an endpoint. If $\lambda\mu_1 \le 1$ the max is $\phi(\lambda\mu_n)$ which decreases with $\lambda$; if $\lambda\mu_n \ge 1$ the max is $\phi(\lambda\mu_1)$, increasing in $\lambda$. So the minimiser lies in the remaining range $\lambda\mu_n < 1 < \lambda\mu_1$ (assume $\mu_1 > \mu_n$; if $\mu_1 = \mu_n$ the choice $\lambda = 1/\mu_1$ gives factor $0$, which agrees with the formula for $\kappa = 1$). In that range $\phi(\lambda\mu_n) = (1 - \lambda\mu_n)/(1 + \lambda\mu_n)$ is continuous and strictly decreasing in $\lambda$, and $\phi(\lambda\mu_1) = (\lambda\mu_1 - 1)/(\lambda\mu_1 + 1)$ is continuous and strictly increasing; the maximum of a decreasing and an increasing function is smallest exactly where they cross (left of the crossing the decreasing one is larger and still falling, right of it the increasing one is larger and still rising). The crossing is $(1 - \lambda\mu_n)/(1 + \lambda\mu_n) = (\lambda\mu_1 - 1)/(\lambda\mu_1 + 1)$. Cross-multiplying, $(1 - \lambda\mu_n)(\lambda\mu_1 + 1) = (\lambda\mu_1 - 1)(1 + \lambda\mu_n)$, i.e. $\lambda\mu_1 + 1 - \lambda^2\mu_n\mu_1 - \lambda\mu_n = \lambda\mu_1 + \lambda^2\mu_1\mu_n - 1 - \lambda\mu_n$, so $2 = 2\lambda^2\mu_1\mu_n$ and $\lambda = 1/\sqrt{\mu_1\mu_n}$. Then $\lambda\mu_1 = \sqrt{\mu_1/\mu_n} = \sqrt\kappa$ and the value is $(\sqrt\kappa - 1)/(\sqrt\kappa + 1)$. (Numerical check with $\mu = (1, 9)$: $\lambda = 1/3$, $\phi(1/3) = (2/3)/(4/3) = 0.5$ and $\phi(3) = 2/4 = 0.5$ ✓.)

> **Solution 10.4**
>
> $\kappa = 16$, $\sqrt\kappa = 4$, $\lambda_{\mathrm{opt}} = 1/\sqrt{1\cdot 16} = 1/4$ and the factor is $(4 - 1)/(4 + 1) = 0.6$. For $\lambda = 1$: $\phi(1) = 0$ and $\phi(16) = 15/17 \approx 0.8824$, so the factor is $0.8824$.
>
> The error after $k$ steps is at most (factor)$^k$ times the initial error. To get $10^{-6}$: $k \ge \ln(10^{-6})/\ln(0.6) = 27.05$, so $28$ iterations; $k \ge \ln(10^{-6})/\ln(0.8824) = 110.4$, so $111$ iterations. The right $\lambda$ saves a factor four.

> **Solution 10.5**
>
> (a) $A = 1$, $B = -2$, $c = 0$ ($1\cdot x + (-2)z = 0$).
>
> (b) $\tilde x = x$, $\tilde z = c - Bz = 2z$. $\tilde f(\tilde x) = \tfrac12(\tilde x - 4)^2$. $\tilde g(\tilde z) = \inf\{|z| : 2z = \tilde z\} = |\tilde z|/2$. Consensus problem: $\min \tfrac12(\tilde x - 4)^2 + |\tilde z|/2$ s.t. $\tilde x = \tilde z$.
>
> (c) Substitute $\tilde x = \tilde z = w$: $\tfrac12(w - 4)^2 + |w|/2$, with optimum $w = 4 - 1/2 = 3.5$. So $x = 3.5$, $z = 1.75$.
>
> (d) General form: $x^1 = \arg\min\tfrac12(x - 4)^2 + \tfrac12(x - 2\cdot 0 + 0)^2 = 2$ (derivative $(x - 4) + x = 0$). $z^1 = \arg\min |z| + \tfrac12(2 - 2z)^2 = \arg\min |z| + 2(z - 1)^2$: $1 + 4(z - 1) = 0$, $z = 0.75$ (positive, valid). $u^1 = 0 + 2 - 1.5 = 0.5$.
>
> Consensus form: $\tilde x^1 = \arg\min\tfrac12(\tilde x - 4)^2 + \tfrac12\tilde x^2 = 2$ ✓ $= x^1$. $\tilde z^1 = \arg\min |w|/2 + \tfrac12(2 - w)^2$: $1/2 + (w - 2) = 0$, $w = 1.5 = 2z^1$ ✓. $\tilde u^1 = 2 - 1.5 = 0.5 = u^1$ ✓.

> **Solution 10.6**
>
> Expand: $\frac\rho2\|r + y/\rho\|^2 = \frac\rho2\big(\|r\|^2 + 2r^Ty/\rho + \|y\|^2/\rho^2\big) = \frac\rho2\|r\|^2 + r^Ty + \|y\|^2/(2\rho)$. Subtracting $\|y\|^2/(2\rho)$ leaves $r^Ty + \frac\rho2\|r\|^2$ ✓.
>
> Numerically: left side $3\cdot 0.5 + 1\cdot 0.25 = 1.75$. Right side: $1\cdot(0.5 + 1.5)^2 - 9/4 = 4 - 2.25 = 1.75$ ✓.

> **Solution 10.7**
>
> (a) $f_c = \min(0.3934, 0.3038) = 0.3038$, $f_a = 0.6066$, $f_b = 1.6962$ (to four decimals; $f_b = 2 - 0.3038$ and $f_a = 1 - 0.3934$). Link 1 traffic: $f_a + f_c = 0.9104 \le 1$ ✓; link 2: $f_b + f_c = 2.0000 \le 2$ ✓.
>
> (b) $U = \log 0.6066 + \log 1.6962 + \log 0.3038 = -1.1628$. $U^\ast = \log 0.57735 + \log 1.57735 + \log 0.42265 = -0.9548$. The gap is $0.2080$.
>
> (c) Let $f^{(1)}$ and $f^{(2)}$ be the two copies of the crossing flows and $f = \min(f^{(1)}, f^{(2)})$. Group-1 links see traffic $R_{1a}f_a + R_{1c}f_c$. Since $R_{1c}$ has nonnegative entries and $f_c \preceq f_c^{(1)}$ entrywise, $R_{1c}f_c \preceq R_{1c}f_c^{(1)}$, so the traffic is at most $R_{1a}f_a + R_{1c}f_c^{(1)} \preceq c_1$. The same argument for group 2 with $f_c \preceq f_c^{(2)}$. Entries of $f$ remain nonnegative.

> **Solution 10.8**
>
> (a) Equal marginal costs: $4q_1 = 2q_2$, so $q_2 = 2q_1$; $q_1 + q_2 = 9$ gives $q_1 = 3$, $q_2 = 6$, price $4q_1 = 12$ (so the optimal scaled dual variable is $12/\rho = 6$ for $\rho = 2$).
>
> (b) The projection onto the zero-sum subspace is $z^i = w^i - \bar w$ with $w = p + u$ ($w^i = p^i + u^i$). Then $u^{i,k+1} = u^{i,k} + p^i - z^i = u^{i,k} + p^i - p^i - u^{i,k} + \bar w = \bar w$, which does not depend on $i$. So after one iteration all $u^i$ are equal.
>
> (c) $\bar p^0 = 3$, $v = p^0 - \bar p^0 - u^0 = (-3, -3, 6)$. The update $q = (-\beta - \rho v)/(2\alpha + \rho)$ with $\beta = 0$: generator 1 has $\alpha = 2$, so $q = 6/(4 + 2) = 1$; generator 2 has $\alpha = 1$, so $q = 6/(2 + 2) = 1.5$. New profile $p = (-1, -1.5, 9)$, $\bar p^1 = 6.5/3 = 2.1667$, $u^1 = 2.1667$. (Second iteration: $p = (-1.7778, -2.9167, 9)$, $u^2 = 3.6019$; the price $\rho u$ is moving toward $12$.)

> **Solution 10.9**
>
> The function has $\partial\varphi(t) = \{-1\}$ for $t < d^{\min}$, $[-1, 0]$ at $d^{\min}$, $\{0\}$ inside, $[0, 1]$ at $d^{\max}$, $\{1\}$ above. The prox $x = \operatorname{prox}_{\lambda\varphi}(v)$ satisfies $v - x \in \lambda\partial\varphi(x)$.
>
> - $x < d^{\min}$: $v - x = -\lambda$, $x = v + \lambda$, valid iff $v + \lambda < d^{\min}$.
> - $x = d^{\min}$: $v - d^{\min} \in [-\lambda, 0]$, i.e. $d^{\min} - \lambda \le v \le d^{\min}$.
> - $d^{\min} < x < d^{\max}$: $v = x$.
> - $x = d^{\max}$: $v - d^{\max} \in [0, \lambda]$.
> - $x > d^{\max}$: $x = v - \lambda$, valid iff $v > d^{\max} + \lambda$.
>
> The five ranges of $v$ partition the real line, so this gives the formula of Section 10.9. Values with $d^{\min} = 1$, $d^{\max} = 4$, $\lambda = 0.25$: $v = 0.5$ ($< 0.75$) gives $0.75$; $0.9$ ($\in [0.75, 1]$) gives $1$; $2$ gives $2$; $4.2$ ($\in [4, 4.25]$) gives $4$; $5$ ($> 4.25$) gives $4.75$.

> **Solution 10.10**
>
> First iteration: forming $A^TA$ costs about $mn^2 = 2500\cdot 400^2 = 4.0\times 10^8$ multiply-adds; Cholesky of the $400\times 400$ matrix $I + A^TA$ costs about $n^3/3 = 2.13\times 10^7$. Each later iteration: $A^Tw$ ($mn = 10^6$), two triangular solves ($2n^2 = 3.2\times 10^5$), $Ab$ ($mn = 10^6$): about $2mn + 2n^2 = 2.32\times 10^6$. (The separable steps cost $O(m + n)$ more.)
>
> Factoring $I + AA^T$ ($2500\times 2500$) costs about $m^3/3 = 5.2\times 10^9$, more than twelve times the whole first iteration of the $n\times n$ approach. If $A^TA$ is stored but its Cholesky factor is not, re-factoring $I + A^TA$ in every iteration adds $2.13\times 10^7$ per iteration, about nine times the cached cost (and recomputing $A^TA$ as well would add another $4.0\times 10^8$).

> **Solution 10.11**
>
> The dead interval is $[-\lambda(1 - \alpha), \lambda\alpha] = [-1.5, 0.5]$. For $v = 3$: $3 - 0.5 = 2.5$. For $v = 0.2$: inside, $0$. For $v = -1$: inside, $0$. For $v = -4$: $-4 + 1.5 = -2.5$. Result $(2.5, 0, 0, -2.5)$.
>
> For $\alpha = 1/2$ the interval is $[-\lambda/2, \lambda/2]$ and the formula gives $v - \lambda/2$ above it, $0$ inside, $v + \lambda/2$ below: this is $S_{\lambda/2}$, the prox of $\tfrac12\|\cdot\|_1$, which is $h_{1/2}$ ✓.

> **Solution 10.12**
>
> (a) The optimum is the $0.4$-quantile. For $x \in (1, 2)$: $\alpha\#\{b < x\} - (1 - \alpha)\#\{b > x\} = 0.6\cdot 2 - 0.4\cdot 2 = 0.4 > 0$; for $x \in (0, 1)$: $0.6\cdot 1 - 0.4\cdot 3 = -0.6 < 0$. So $x^\ast = 1$. Residuals $x - b = (1, 0, -1, -4)$, optimal value $0.6\cdot 1 + 0.4(1 + 4) = 2.6$.
>
> (b) $x^1 = \operatorname{mean}(b) = 2$. Prox argument $x^1 - b = (2, 1, 0, -3)$, dead zone $[-0.4, 0.6]$: $z^1 = (1.4, 0.4, 0, -2.6)$. $u^1 = (2, 1, 0, -3) - z^1 = (0.6, 0.6, 0, -0.4)$. Second $x$-update: $b + z^1 - u^1 = (0.8, 0.8, 2, 2.8)$, mean $x^2 = 1.6$, moving toward $1$.

> **Solution 10.13**
>
> (a) False. Consensus ADMM uses $\operatorname{prox}_{f/\rho}$ and $\operatorname{prox}_{g/\rho}$ separately; the point of splitting is to avoid the prox of the sum.
>
> (b) False. In Example 10.3 at $k = 3$, $x^3 = z^3 = 0.625$ and the residual is exactly $0$, but the optimum is $1$ (and $u$ had not yet settled).
>
> (c) False. $u^\ast = y^\ast/\rho$ and $y^\ast$ is a Lagrange multiplier of the problem, which does not involve $\rho$ (when the multiplier is unique, as here, ADMM converges to it for every $\rho$), so $u^\ast$ scales as $1/\rho$. In Example 10.3 ($\rho = 1$) $u^\ast = 2$; with $\rho = 2$ it would be $1$.
>
> (d) False. Peaceman-Rachford is the iteration of $C_fC_g$, a nonexpansive map, which can fail to converge: for $f$, $g$ the indicators of two lines through the origin of $\mathbb{R}^2$ at $45$ degrees, $C_fC_g$ is a rotation by $90$ degrees, and every $z^0 \ne 0$ orbits forever although the problem has the solution $x = 0$. It converges if $C_f$ or $C_g$ is a contraction (for example, $f$ strongly convex quadratic).

> **Solution 10.14**
>
> The fixed-point map is $x \mapsto S_{0.5\cdot 2}(x - 0.5(x - 6)) = S_1(0.5x + 3)$. At $x = 4$: $0.5\cdot 4 + 3 = 5$ and $S_1(5) = 4$ ✓, and $x - 6 + 2 = 0$ confirms optimality. From $x^0 = 0$: $x^1 = S_1(3) = 2$, $x^2 = S_1(4) = 3$, $x^3 = S_1(4.5) = 3.5$. The error to $4$ halves each step ($4, 2, 1, 0.5$).

## 10.13 Summary

Operator splitting solves $0 \in \partial f(x) + \partial g(x)$ by using only the resolvents (proximal operators) of $f$ and $g$ separately. Optimality is equivalent to the fixed-point equation $C_fC_g z = z$ with $x = R_g(z)$ (Theorem 10.1). Iterating $C_fC_g$ gives Peaceman-Rachford, which converges when one Cayley operator is a contraction (and for a quadratic $f$ the rate is $(\sqrt\kappa - 1)/(\sqrt\kappa + 1)$ at the best $\lambda$); damping to $\tfrac12(I + C_fC_g)$ gives Douglas-Rachford, which converges whenever a solution exists. When one function is smooth, forward-backward splitting (the proximal gradient method) is the same idea.

ADMM treats $\min f(x) + g(z)$ s.t. $Ax + Bz = c$ by alternately minimising the augmented Lagrangian over $x$ and $z$ and adding the residual to a scaled dual variable $u$. For the consensus constraint $x = z$ it is exactly Douglas-Rachford with step length $1/\rho$ (Theorem 10.2), and every general-form problem reduces to consensus through $\tilde f(\tilde x) = \inf_{Ax = \tilde x}f$ (Theorem 10.3). The four applications share one pattern: introduce copies or auxiliary variables until each step is a projection, a proximal operator, or a cached linear solve.

What to remember:

- $\operatorname{prox}_{\lambda h} = (I + \lambda\partial h)^{-1}$; soft thresholding, projection and the check-function prox are all closed form.
- Douglas-Rachford step: prox, reflect, prox, update. ADMM: $x$-step, $z$-step, $u \leftarrow u + r$.
- The scaled dual variable is a price: in flow control and smart grids it is the cost of disagreement or imbalance.
- Cache factorisations: $O(mn)$ per iteration after the first.
- A small primal residual is necessary but not sufficient for optimality; $\rho$ affects speed but not correctness.

## Sources

- Stanford EE364B, *Convex Optimization II* (official course page: https://web.stanford.edu/class/ee364b/). Lecture slides on monotone operators and operator splitting (M. Pilanci, slides "Operator Splitting", "Operator Splitting Methods", "Alternating direction method of multipliers", and the examples on the proximal point method, the proximal gradient method and the method of multipliers).
- EE364b exercises, section 8 (ADMM): Problems 8.1 (reducing general ADMM to consensus), 8.2 (block distributed flow control), 8.3 (ADMM for smart grid device coordination), 8.4 (radiation treatment planning), 8.5 (quantile regression). Exercise 7.7 (Peaceman-Rachford parameter choice) of section 7 is adapted in Exercises 3 and 4. Numerical examples, exercises and solutions are original; Exercises 5, 7, 8, 9, 11 and 12 are adapted from the problem statements of Problems 8.1, 8.2, 8.3, 8.4 and 8.5 respectively.
- Supplementary (beyond the course, cited from memory and not retrieved here): S. Boyd, N. Parikh, E. Chu, B. Peleato, J. Eckstein, "Distributed optimization and statistical learning via the alternating direction method of multipliers", *Foundations and Trends in Machine Learning*, 2011 (stopping criteria, convergence theory); D. Gabay, "Applications of the method of multipliers to variational inequalities" (1983) and J. Eckstein and D. Bertsekas, "On the Douglas-Rachford splitting method and the proximal point algorithm for maximal monotone operators", *Mathematical Programming* (1992) (ADMM as Douglas-Rachford on the dual); E. Ryu and W. Yin, *Large-Scale Convex Optimization via Monotone Operators* (listed on the slides' reference page).
