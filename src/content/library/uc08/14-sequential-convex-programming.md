## 14.1 Giving up one of "global" or "fast"

Suppose you must place eleven vehicles, towers or sensors inside a square so that the closest pair is as far apart as possible. In symbols, you maximise a distance $D$ subject to $\|x_i - x_j\|_2 \ge D$ for every pair $i \ne j$. A constraint of the form "norm greater than or equal to a number" is *not* convex: the set of points at least $D$ away from $x_j$ is the outside of a disk, and a segment joining two outside points can cross the inside. So none of the machinery of the earlier chapters promises a global answer, and in general no fast algorithm is known that does.

EE364b states the trade-off in one sentence: for convex problems the methods are (roughly) always global and always fast, but for general nonconvex problems "we have to give up one". Local methods are fast but need not find the global solution, and even when they do they cannot certify it. Global methods find and certify the optimum but are often slow (the next chapter's relaxations and the lecture on branch and bound live on that side). This chapter studies the local side, specifically local methods that solve a *sequence of convex problems*. The convex parts of the problem are handled exactly, and only the nonconvex parts are approximated. The slides call the family **sequential convex programming** (SCP).

The chapter has four threads, in the order of the lecture:

- the basic SCP method with trust regions, convex approximations of nonconvex functions, an exact-penalty merit function and a trust-region update rule (Sections 14.2–14.7);
- the convex composite (prox-linear) algorithm, which has a line search and a convergence theorem (Section 14.8);
- the convex-concave procedure for difference-of-convex problems, where no trust region is needed at all (Section 14.9);
- alternating convex optimization, where convexity holds in blocks of variables (Section 14.10).

Throughout, be clear about what SCP is. The slides call it "a heuristic": it can fail to find an optimal point, or even a feasible one, and the result often depends on the starting point. The practical advice is to run it from many initial points and keep the best result. We will prove what can be proved (monotone decrease, feasibility preservation, convergence of the prox-linear method to stationary points) and we will say plainly where nothing can be proved.

## 14.2 The SCP template

### The problem and the idea

The problem is

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x) \le 0, \quad i = 1, \ldots, m\\
& h_j(x) = 0, \quad j = 1, \ldots, p,
\end{aligned}
$$

with variable $x \in \mathbf{R}^n$. Each $f_i$ is possibly nonconvex, and each $h_j$ is possibly non-affine (a nonlinear equality constraint is a nonconvex constraint, because the set $\{h = 0\}$ is generally a curved surface).

Analogy: think of walking down a foggy mountain with a map that is accurate only near your feet. You study the map in a small circle around you, walk to the best point inside that circle, and then redraw the map. The circle is the trust region, and the map is a convex approximation. Where the analogy breaks: a hiker always ends at a point lower than where they started, while the SCP step can land at a point that is *worse* for the true problem. Much of Sections 14.5–14.6 is about detecting and repairing that.

SCP keeps an estimate $x^{(k)}$ and a convex **trust region** $T^{(k)} \subset \mathbf{R}^n$, a set around $x^{(k)}$ in which we trust the approximations. It then

1. forms a convex approximation $\hat f_i$ of each $f_i$ over $T^{(k)}$ ($i = 0, \ldots, m$);
2. forms an affine approximation $\hat h_j$ of each $h_j$ over $T^{(k)}$;
3. sets $x^{(k+1)}$ to be an optimal point of the convex problem

$$
\begin{aligned}
\text{minimize}\quad & \hat f_0(x)\\
\text{subject to}\quad & \hat f_i(x) \le 0, \quad i = 1, \ldots, m\\
& \hat h_j(x) = 0, \quad j = 1, \ldots, p\\
& x \in T^{(k)}.
\end{aligned}
$$

Convex functions are approximated by convex functions, affine equalities must stay affine (a convex problem in standard form allows only affine equality constraints, so every $\hat h_j$ must be affine), and any function that is already convex (or affine) can be used as its own approximation. This is what "convex portions are handled exactly" means.

### Trust regions

The typical trust region is a box around the current point,

$$
T^{(k)} = \{x \mid |x_i - x_i^{(k)}| \le \rho_i, \; i = 1, \ldots, n\},
$$

where $\rho_i > 0$ are the radii. If a variable $x_i$ appears only in convex inequalities and affine equalities, nothing about it needs trusting, and one can take $\rho_i = \infty$. The size of $\rho$ is a genuine trade-off (the slides put it in one line each):

- $\rho$ too large: the approximations are poor, leading to a bad choice of $x^{(k+1)}$;
- $\rho$ too small: the approximations are good, but progress is slow.

> **Key idea: SCP**
>
> Replace the nonconvex problem by a convex one that is accurate near the current point, solve it inside a trust region, move, and repeat. Each step is a convex optimization problem, so each step is reliable and fast; the *whole procedure* is only a local heuristic.

### What a fixed point means

Suppose the approximations are first-order accurate at the current point: $\hat f_i(x^{(k)}) = f_i(x^{(k)})$, $\hat h_j(x^{(k)}) = h_j(x^{(k)})$, and the gradients agree too. Suppose $x^{(k)}$ is feasible, is itself an optimal point of the approximate problem (so the iteration stalls: $x^{(k+1)} = x^{(k)}$), and lies strictly inside the trust region. Assume also that the approximate problem satisfies a constraint qualification (for example Slater's condition, or linearly independent active gradients), so that its optimal point $x^{(k)}$ satisfies its KKT conditions. The trust-region constraint is inactive, so it contributes no multiplier. The remaining KKT conditions involve only function values and gradients at $x^{(k)}$, and these equal the values and gradients of the original functions. So $x^{(k)}$ satisfies the KKT conditions of the *original* nonconvex problem, with the same multipliers. (Linear independence of the active gradients transfers between the two problems because the gradients agree.) SCP with first-order accurate models therefore stalls only at KKT points. This is a statement about where it can stop, not about where it will go: a KKT point can be a local minimum, a saddle, or even a local maximum.

## 14.3 Building convex approximations

The lecture lists several ways to build $\hat f$ and $\hat h$. We follow them in order.

### First-order Taylor expansion

The affine approximation is

$$
\hat f(x) = f(x^{(k)}) + \nabla f(x^{(k)})^T (x - x^{(k)}).
$$

It is affine, hence both convex and concave, and it is accurate to first order. It does not depend on the radii $\rho_i$, which the slides call a *local* approximation.

### The convex part of a second-order expansion

To keep curvature that helps, keep only the curvature that is convex:

$$
\hat f(x) = f(x^{(k)}) + \nabla f(x^{(k)})^T (x - x^{(k)}) + \tfrac12 (x - x^{(k)})^T P (x - x^{(k)}), \qquad P = \big(\nabla^2 f(x^{(k)})\big)_+ .
$$

Here $(\cdot)_+$ is the **PSD part** of a symmetric matrix. If $H = \sum_i \lambda_i v_i v_i^T$ is an eigendecomposition with orthonormal $v_i$, then $H_+ = \sum_i \max(\lambda_i, 0)\, v_i v_i^T$: negative eigenvalues are replaced by zero. Likewise $H_- = H_+ - H = \sum_i \max(-\lambda_i, 0)\, v_i v_i^T \succeq 0$ is the part that was thrown away. Because $P \succeq 0$, the quadratic is convex.

> **Worked example 14.1: the PSD part of a Hessian**
>
> Let $H = \begin{bmatrix} 2 & 1\\ 1 & -3\end{bmatrix}$. Its trace is $-1$ and its determinant is $-7$, so the eigenvalues solve $\lambda^2 + \lambda - 7 = 0$, giving $\lambda_{\pm} = (-1 \pm \sqrt{29})/2$, that is $\lambda_+ = 2.1926$ and $\lambda_- = -3.1926$. The matrix is indefinite, so a full second-order model of a function with this Hessian would be nonconvex.
>
> The unit eigenvector for $\lambda_+$ is $v_+ = (0.98196, 0.18911)$ (check: $Hv_+ = (2.1530, 0.4146) = 2.1926\, v_+$ to the digits shown). Then $H_+ = \lambda_+ v_+v_+^T = \begin{bmatrix} 2.1142 & 0.4072\\ 0.4072 & 0.0784\end{bmatrix}$, which is PSD of rank one, and $H_- = H_+ - H = \begin{bmatrix} 0.1142 & -0.5928\\ -0.5928 & 3.0784\end{bmatrix}$, whose eigenvalues are $0$ and $3.1926 = -\lambda_-$.

The point of this construction is a clean inequality that we prove now, because it explains why this approximation behaves so well.

> **Proposition 14.1 (the PSD-part model is a majorizer of a quadratic)**
>
> Let $f(x) = \tfrac12 x^THx + q^Tx + r$ be a quadratic with (constant, symmetric) Hessian $H$, and let $\hat f$ be the model built at $x^{(k)}$ with the Hessian replaced by $H_+$. Then for every $x$, with $d = x - x^{(k)}$, we have $\hat f(x) - f(x) = \tfrac12\, d^T H_-\, d \ge 0$, so $\hat f \ge f$ everywhere, with equality at $x = x^{(k)}$.

**Proof.** Because $f$ is a quadratic its second-order Taylor expansion at $x^{(k)}$ is exact: $f(x) = f(x^{(k)}) + \nabla f(x^{(k)})^T d + \tfrac12 d^T H d$. The model has the same first two terms and $\tfrac12 d^T H_+ d$ in place of $\tfrac12 d^T H d$. Subtracting, $\hat f(x) - f(x) = \tfrac12 d^T (H_+ - H) d = \tfrac12 d^T H_- d \ge 0$ because $H_- \succeq 0$. ∎

Numerical check with Example 14.1: for $d = (1, 0)$ the gap is $\tfrac12 d^T H_- d = \tfrac12 (0.1142) = 0.0571$, and for $d = (0, 1)$ it is $\tfrac12(3.0784) = 1.5392$. Because the model majorises the function, a step that decreases the model by some amount decreases the true function by *at least* that amount. We will meet this idea again in the convex-concave procedure (Section 14.9), of which this is a special case.

### Quadratic trust regions and the full second-order model

One may also use the full second-order model, $\hat f(x) = f(x^{(k)}) + g^T(x - x^{(k)}) + \tfrac12 (x - x^{(k)})^T H (x - x^{(k)})$ with $g = \nabla f(x^{(k)})$ and $H = \nabla^2 f(x^{(k)})$, even when $H$ is indefinite, provided the trust region is a compact ellipsoid $T^{(k)} = \{x \mid (x - x^{(k)})^TP(x - x^{(k)}) \le \rho\}$ with $P \succ 0$ (this $P$ is a new matrix that shapes the ellipsoid, unrelated to the PSD part used above; the slide reuses the letter). The model is then nonconvex, but minimising a quadratic over an ellipsoid is still tractable, as the following condition shows. Write the step as $s = x - x^{(k)}$. The slide's statement of the optimality conditions is typographically loose (it writes $x^{(k)}$ where the step is meant and $\|x^{(k+1)}\|_2 - 1$ where the ellipsoidal constraint $s^TPs - \rho$ is meant); written correctly in terms of the step, they say: $s$ is optimal if there is a multiplier $\lambda \ge 0$ with

$$
H + \lambda P \succeq 0, \qquad \lambda\,(s^TPs - \rho) = 0, \qquad (H + \lambda P)\,s = -g, \qquad s^TPs \le \rho .
$$

> **Proposition 14.2 (these conditions are sufficient for a global minimum of the trust-region problem)**
>
> If $s$ is feasible ($s^TPs \le \rho$) and $\lambda \ge 0$ satisfies the three displayed conditions, then $s$ minimises $q(s') = g^Ts' + \tfrac12 s'^T H s'$ over all $s'$ with $s'^TPs' \le \rho$, even though $q$ may be nonconvex.

**Proof.** Define $L(s') = q(s') + \tfrac{\lambda}{2}(s'^TPs' - \rho)$. Its Hessian is $H + \lambda P \succeq 0$, so $L$ is convex, and its gradient $g + (H + \lambda P)s'$ vanishes at $s' = s$. A convex function is minimised where its gradient vanishes, so $L(s') \ge L(s)$ for all $s'$. Complementary slackness gives $L(s) = q(s)$. For any feasible $s'$, the added term is at most zero, so $q(s') \ge L(s') \ge L(s) = q(s)$. ∎

> **Worked example 14.2: a nonconvex model that is still solved exactly**
>
> One dimension, $g = 1$, $H = -2$ (concave), $P = 1$, $\rho = 1$, so the trust region is $|s| \le 1$ and $q(s) = s - s^2$. Try $\lambda = 3$: $H + \lambda P = 1 \ge 0$; the stationarity condition $(−2 + 3)s = -1$ gives $s = -1$; this is on the boundary, $s^2 = 1 = \rho$, so complementary slackness holds. Thus $s = -1$ is globally optimal with $q(-1) = -1 - 1 = -2$. Check against the other end, $q(1) = 0$, and the interior stationary point $q(1/2) = 1/2 - 1/4 = 0.25$ (a maximum). Indeed $-2$ is the smallest value on $[-1, 1]$.

### The particle method

If $f$ is not differentiable, or derivatives are hard to evaluate, build a model from function values alone. Choose points $z_1, \ldots, z_K \in T^{(k)}$ (vertices, a grid, random points), evaluate $y_i = f(z_i)$, and fit a convex (or affine) function to the data $(z_i, y_i)$ by convex optimization. The result depends on the current point and on the radii: a *regional* model.

For a convex quadratic fit, solve

$$
\begin{aligned}
\text{minimize}\quad & \sum_{i=1}^K \Big( (z_i - x^{(k)})^T P (z_i - x^{(k)}) + q^T(z_i - x^{(k)}) + r - y_i \Big)^2\\
\text{subject to}\quad & P \succeq 0,
\end{aligned}
$$

with variables $P \in \mathbf{S}^n$, $q \in \mathbf{R}^n$, $r \in \mathbf{R}$ (as in the slide; one can rescale $P$ by the factor $\tfrac12$ without changing anything essential). One can use other objectives, add other convex constraints, and the fit need not be solved exactly. The fit is solved for each nonconvex constraint at each SCP step.

> **Worked example 14.3: an affine particle fit differs from the Taylor model**
>
> Take $f(x) = x^3$ at $x^{(k)} = 1$ with trust radius $\rho = 0.5$, and the three particles $z = 0.5, 1, 1.5$ with values $y = 0.125, 1, 3.375$. Write the affine fit as $a + b(z - 1)$. The offsets $z - 1 = -0.5, 0, 0.5$ sum to zero, so least squares decouples: $a$ is the mean of the $y$ values, $a = (0.125 + 1 + 3.375)/3 = 1.5$, and $b = \sum (z_i - 1) y_i / \sum (z_i - 1)^2 = (-0.0625 + 0 + 1.6875)/0.5 = 3.25$.
>
> The Taylor model is $1 + 3(x - 1)$: slope $3$ and value $1$ at $x = 1$. The particle model has slope $3.25$ and value $1.5$ at $x = 1$, so it is not exact at the current point; it averages the behaviour of $f$ over the whole box, and would change if $\rho$ changed. This is what "regional model" means: the particle model is useful when you cannot differentiate, but it is less sharp than Taylor when you can.

### Quasi-linearization

Quasi-linearization is a cheap affine approximation that needs no derivative of the function itself. Write $h(x) = A(x)\,x + b(x)$ in any way you like (there are many), freeze the coefficient functions at $x^{(k)}$, and use

$$
\hat h(x) = A(x^{(k)})\,x + b(x^{(k)}).
$$

For the quadratic $h(x) = \tfrac12 x^TPx + q^Tx + r = \big(\tfrac12 Px + q\big)^T x + r$ we get $\hat h_{\mathrm{ql}}(x) = \big(\tfrac12 Px^{(k)} + q\big)^Tx + r$, while the Taylor model is $\hat h_{\mathrm{tay}}(x) = (Px^{(k)} + q)^T(x - x^{(k)}) + h(x^{(k)})$. Both are affine and both equal $h(x^{(k)})$ at $x = x^{(k)}$ (check the quasi-linear one: $\tfrac12 x^{(k)T}Px^{(k)} + q^Tx^{(k)} + r = h(x^{(k)})$). But their gradients differ: $\tfrac12 Px^{(k)} + q$ against $Px^{(k)} + q$. So quasi-linearization is *not* first-order accurate, which is the price of simplicity.

> **Worked example 14.4: quasi-linearization versus Taylor**
>
> Let $P = \begin{bmatrix} 2 & 1\\ 1 & -3\end{bmatrix}$, $q = (1, -1)$, $r = 0.5$, and $x^{(k)} = (1, 2)$. Then $x^{(k)T}Px^{(k)} = 2 + 2\cdot 1\cdot 2 - 3\cdot 4 = -6$, so $h(x^{(k)}) = -3 + (1 - 2) + 0.5 = -3.5$. The gradient is $Px^{(k)} + q = (2 + 2 + 1,\ 1 - 6 - 1) = (5, -6)$, and the quasi-linear coefficient vector is $\tfrac12 Px^{(k)} + q = \tfrac12(4, -5) + (1, -1) = (3, -3.5)$.
>
> So $\hat h_{\mathrm{tay}}(x) = -3.5 + 5(x_1 - 1) - 6(x_2 - 2)$ and $\hat h_{\mathrm{ql}}(x) = 3x_1 - 3.5x_2 + 0.5$. Test with the shift $d = (0.1, 0)$, so $x = (1.1, 2)$: $h(x) = \tfrac12(2.42 + 4.4 - 12) + (1.1 - 2) + 0.5 = -2.99$. The Taylor model gives $-3.5 + 0.5 = -3.0$ (error $0.01$, of order $\|d\|^2$). The quasi-linear model gives $3.3 - 7 + 0.5 = -3.2$ (error $0.21$, of order $\|d\|$). Halving $\|d\|$ shrinks the Taylor error by about 4 and the quasi-linear error by about 2.

Quasi-linearization is popular when $A(x)$ has natural structure, as in the dynamics example of Section 14.7, where it makes a complicated equality constraint exactly affine in the unknowns with no differentiation at all.

## 14.4 A first complete example: a nonconvex quadratic over a box

The slides use the nonconvex quadratic program

$$
\text{minimize } f(x) = \tfrac12 x^TPx + q^Tx \quad \text{subject to } \|x\|_\infty \le 1,
$$

with $P$ symmetric but not PSD, and apply SCP with the model $f(x^{(k)}) + (Px^{(k)} + q)^T(x - x^{(k)}) + \tfrac12(x - x^{(k)})^TP_+(x - x^{(k)})$ and a box trust region. For a quadratic this is exactly the model of Proposition 14.1. In their example, $x \in \mathbf{R}^{20}$ and $\rho = 0.2$; runs from 10 different starting points typically converge to values between $-60$ and $-50$, while a lower bound on the optimal value is about $-66.5$. We reproduce the lesson with a two-variable instance we can follow by hand.

> **Worked example 14.5: SCP on a two-variable nonconvex QP**
>
> Take $P = \begin{bmatrix} 2 & 1\\ 1 & -3\end{bmatrix}$ (the matrix of Example 14.1), $q = (1, -1)$ and the box $\|x\|_\infty \le 1$. Then $P_+$ is the matrix of Example 14.1. Use $\rho = 0.5$.
>
> *Run A, start $x^{(0)} = (0.9, -0.9)$.* $f = 0.585$. Each step minimises $g^Td + \tfrac12 d^TP_+d$ over $d$ in the box $|d_i| \le 0.5$ intersected with $\|x^{(k)} + d\|_\infty \le 1$. The iterates are $(0.9, -0.9) \to (0.4, -1.0) \to (0.0216, -1.0) \to (0.0012, -1.0) \to \cdots \to (0, -1)$, with $f$ values $0.585,\ -0.340,\ -0.4995,\ -0.499999,\ \ldots \to -0.5$.
>
> *Run B, start $x^{(0)} = (0.5, 0.5)$.* $f = 0.125$. The iterates are $(0.5, 0.5) \to (0, 1) \to (-0.5, 1) \to (-0.973, 1) \to (-0.9985, 1) \to \cdots \to (-1, 1)$, with $f$ values $0.125,\ -2.5,\ -3.25,\ -3.4993,\ \ldots \to -3.5$.
>
> The two runs end at different points with different values. Which is global? A continuous function attains its minimum on the box. The minimiser lies at a vertex, in the relative interior of an edge (where the derivative along that edge vanishes), or in the interior (where $\nabla f = 0$), so checking these three kinds of candidate is enough. The vertices give $f(-1, 1) = \tfrac12(2 - 2 - 3) + (-1 - 1) = -3.5$, $f(1, 1) = 0.5$, $f(1, -1) = 0.5$, $f(-1, -1) = 0.5$. The edge stationary points are $(0, -1)$ with $f = -0.5$ (on the edge $x_2 = -1$, $f = x_1^2 - 0.5$), $(1, 0)$ with $f = 2$ (a maximum along that edge), and $(-1, -2/3)$ with $f = 2/3$ (also an edge maximum); on the edge $x_2 = 1$ the only stationary point is the vertex $(-1, 1)$. The interior stationary point $(-2/7, -3/7)$ has $f = 1/14 = 0.0714$. So the global minimum is $-3.5$ at $(-1, 1)$: Run B found it, and Run A stopped at the local minimum $(0, -1)$ with $f = -0.5$.

Both outcomes are consistent with the advice to run SCP from several initial points and keep the best. Run B's feasible point already shows that Run A is at least $3$ units worse than the optimum, since $p^\star \le -3.5$. But in a 20-dimensional problem we could not enumerate candidates. How would you then *know* that nothing beats your best run, that is, how do you get a *lower* bound on $p^\star$? That is what the next subsection answers.

### A lower bound via the Lagrange dual

Write the box constraints as $x_i^2 \le 1$ and form the Lagrangian

$$
L(x, \lambda) = \tfrac12 x^TPx + q^Tx + \sum_{i=1}^n \lambda_i (x_i^2 - 1) = \tfrac12 x^T \big(P + 2\,\mathrm{diag}(\lambda)\big) x + q^Tx - \mathbf{1}^T\lambda .
$$

For $\lambda \succeq 0$, the Lagrangian at any feasible $x$ is at most $f(x)$, because each $\lambda_i(x_i^2 - 1) \le 0$. If $P + 2\,\mathrm{diag}(\lambda) \succ 0$, the Lagrangian is a strictly convex quadratic in $x$ whose minimum is found by setting its gradient to zero: $x = -(P + 2\,\mathrm{diag}(\lambda))^{-1}q$. Substituting gives the dual function

$$
g(\lambda) = -\tfrac12\, q^T \big(P + 2\,\mathrm{diag}(\lambda)\big)^{-1} q - \mathbf{1}^T\lambda ,
$$

and every such $\lambda$ gives a lower bound $g(\lambda) \le p^\star$ (weak duality). The best bound solves the convex problem "maximise $g(\lambda)$ subject to $\lambda \succeq 0$ and $P + 2\,\mathrm{diag}(\lambda) \succ 0$". This is the convex-optimization certificate that the heuristic itself cannot give.

> **Worked example 14.6: the dual bound on our instance**
>
> Take $\lambda = (0, 2.5)$. Then $P + 2\,\mathrm{diag}(\lambda) = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix} \succ 0$ with inverse $\tfrac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$. We get $q^T(\cdot)^{-1}q = \tfrac13\big( 2 + 1 + 1 + 2 \big) = 2$, so $g(\lambda) = -\tfrac12 \cdot 2 - 2.5 = -3.5$.
>
> Thus $p^\star \ge -3.5$. Run B reached $f = -3.5$, so it is certifiably optimal and $p^\star = -3.5$. Run A ended at $f = -0.5$: the dual bound alone says its gap is *at most* $-0.5 - (-3.5) = 3.0$, and Run B's point says the gap is *at least* $3.0$, so the gap is exactly $3.0$ and Run A is certifiably *not* optimal. Here the bound is tight, but that is a property of this instance; in the slides' 20-dimensional example the bound ($\approx -66.5$) is below the best SCP values, and the gap cannot be closed from this information.

> **Warning: local, uncertified, start-dependent**
>
> Everything in this section is a heuristic. The quality of the answer depends on the start, the radius $\rho$, and the way the approximations are built. A dual bound, when you can afford it, turns "probably good" into "within a known gap".

Notice also a consequence of Proposition 14.1 for this problem: since the model majorises $f$ and the box $\|x\|_\infty \le 1$ is the real constraint, the trust region is not needed for correctness. With $\rho = \infty$ the iterates from $(0.5, 0.5)$ and $(0.9, -0.9)$ still decrease monotonically (we verified: $0.125 \to -3.451 \to -3.4999 \to \cdots$ and $0.585 \to -0.4996 \to \cdots$). The trust region only makes steps shorter and, here, slower: the first step from $(0.5, 0.5)$ with $\rho = \infty$ goes much further than with $\rho = 0.5$.

## 14.5 Infeasible subproblems, exact penalties and the trust-region update

Two problems appear as soon as we try SCP on a problem with nonlinear equality constraints or non-trivial inequalities.

First, **the approximate convex problem can be infeasible**. The linearisation of a curved equality constraint can have no solution inside a small trust region. Second, **how do we judge progress when $x^{(k)}$ is not feasible?** A new point may lower the objective but violate constraints more. We must weigh the objective $f_0(x^{(k)})$, the inequality violations $f_i(x^{(k)})_+ = \max(f_i(x^{(k)}), 0)$, and the equality violations $|h_j(x^{(k)})|$ in a single number.

### The exact penalty merit function

Replace the constrained problem by an unconstrained one:

$$
\text{minimize } \phi(x) = f_0(x) + \lambda \left( \sum_{i=1}^m f_i(x)_+ + \sum_{j=1}^p |h_j(x)| \right), \qquad \lambda > 0.
$$

Here $\lambda$ is a penalty weight (not the dual variable of the previous section). The slide's justification is "for $\lambda$ large enough, minimizer of $\phi$ is solution of original problem". The penalty is called *exact* because it works with a finite $\lambda$: unlike a quadratic penalty, the absolute value has a kink at zero that can hold the constraints at zero. Read the slide's sentence with care, because what is true depends on convexity:

- for a *convex* problem that has optimal Lagrange multipliers, any $\lambda$ larger than the largest multiplier magnitude makes the minimisers of $\phi$ exactly the solutions of the original problem;
- for a *nonconvex* problem the guarantee is only local: a local solution that satisfies the second-order sufficient conditions is a local minimiser of $\phi$ once $\lambda$ exceeds its multipliers in magnitude. Globally, $\phi$ may even have no minimiser for any $\lambda$. For example, to minimise $-x^2$ subject to $x = 0$ gives $\phi(x) = -x^2 + \lambda|x|$, which is unbounded below for every $\lambda$.

For SCP use the convexified version

$$
\hat\phi(x) = \hat f_0(x) + \lambda \left( \sum_{i=1}^m \hat f_i(x)_+ + \sum_{j=1}^p |\hat h_j(x)| \right),
$$

which is convex, and which is **always feasible** because it has no constraints other than the trust region.

> **Worked example 14.7: how large must the penalty weight be?**
>
> Minimise $x^2$ subject to $x - 1 = 0$, so $p^\star = 1$ at $x = 1$. The penalty function is $\phi(x) = x^2 + \lambda |x - 1|$. For $\lambda = 3$: on $x \ge 1$ the derivative is $2x + 3 > 0$, and on $x < 1$ it is $2x - 3 < 0$ for $x < 1.5$, so $\phi$ is decreasing up to $x = 1$ and increasing after: the minimiser is $x = 1$ with $\phi = 1$. For $\lambda = 1$: on $x < 1$, $\phi = x^2 + 1 - x$ has derivative $2x - 1$, zero at $x = 1/2$, with $\phi(1/2) = 0.75 < \phi(1) = 1$. So the minimiser is $x = 1/2$, which is infeasible, and the penalty is too small. The threshold is $\lambda = 2$, the size of the Lagrange multiplier: the Lagrangian condition $2x + \nu = 0$ at $x = 1$ gives $|\nu| = 2$. (At $\lambda = 2$ itself, $\phi$ has slope $2x - 2 < 0$ on $x < 1$, so $x = 1$ is still the minimiser.) This convex example illustrates the rule stated above: $\lambda$ must be at least the multiplier magnitude, and any larger value works. In SCP, where the problem is nonconvex, the rule is used as a local guide for choosing $\lambda$.

### Judging a step: predicted versus actual decrease

Let $\tilde x$ be the solution of the approximate problem (minimise $\hat\phi$ over the trust region $T^{(k)}$). Compare two numbers:

- the **predicted decrease** $\hat\delta = \phi(x^{(k)}) - \hat\phi(\tilde x)$, what the convex model promises;
- the **actual decrease** $\delta = \phi(x^{(k)}) - \phi(\tilde x)$, what the true merit function delivers.

The update rule from the lecture is:

- if $\delta \ge \alpha\hat\delta$: accept, set $x^{(k+1)} = \tilde x$ and $\rho^{(k+1)} = \beta^{\mathrm{succ}}\rho^{(k)}$, with $\alpha \in (0, 1)$ and $\beta^{\mathrm{succ}} \ge 1$ (typical $\alpha = 0.1$, $\beta^{\mathrm{succ}} = 1.1$);
- if $\delta < \alpha\hat\delta$: reject, set $x^{(k+1)} = x^{(k)}$ and $\rho^{(k+1)} = \beta^{\mathrm{fail}}\rho^{(k)}$, with $\beta^{\mathrm{fail}} \in (0, 1)$ (typical $0.5$).

In words: if the actual decrease is more (less) than a fraction $\alpha$ of the predicted decrease, enlarge (shrink) the trust region. Notice that $\hat\delta \ge 0$ always when $\hat\phi$ is exact at $x^{(k)}$ (that is, $\hat\phi(x^{(k)}) = \phi(x^{(k)})$), because $x^{(k)}$ is itself a candidate in the trust region, so $\hat\phi(\tilde x) \le \hat\phi(x^{(k)}) = \phi(x^{(k)})$. A rejected step is not wasted: it shrinks $\rho$. Suppose the models are first-order accurate and the functions have Lipschitz gradients. Then the model error $|\phi - \hat\phi|$ on the trust region is of order $\rho^2$ (use $|a_+ - b_+| \le |a - b|$ and $\big||a| - |b|\big| \le |a - b|$ term by term). If $x^{(k)}$ is not stationary for $\phi$, there is a direction along which $\phi$, and therefore the first-order accurate model $\hat\phi$, has a negative directional derivative. Moving a distance proportional to $\rho$ along it shows that the predicted decrease $\hat\delta$ is at least a constant times $\rho$. So for small enough $\rho$ we get $\delta \ge \hat\delta - O(\rho^2) \ge \alpha\hat\delta$, and acceptance eventually happens. (Exercise 14.6 shows the $\rho^2$ error and the threshold numerically.)

The next section runs this machinery on the smallest example that has every ingredient.

## 14.6 A complete run: SCP with penalty and trust-region update

We now put Sections 14.2–14.5 together on the smallest problem that has a nonconvex equality constraint:

$$
\text{minimize } f_0(x) = x_1 + x_2 \quad \text{subject to } h(x) = x_1^2 + x_2^2 - 1 = 0 .
$$

The feasible set is the unit circle. The minimum of $x_1 + x_2$ on the circle is $-\sqrt2 = -1.4142$ at $(-1, -1)/\sqrt2$, and the maximum $+\sqrt2$ is at $(1, 1)/\sqrt2$. The Lagrange condition $\nabla f_0 + \nu\nabla h = 0$ gives $(1, 1) + \nu(2x_1, 2x_2) = 0$, and at the optimum $x = (-1, -1)/\sqrt2$ this reads $(1, 1) - \nu\sqrt2\,(1, 1) = 0$, so $\nu = 1/\sqrt2 = 0.7071$. By Worked example 14.7's rule, the penalty weight $\lambda$ must exceed $0.7071$; we use $\lambda = 2$.

The Taylor model of $h$ at $x^{(k)}$ is the affine function $\hat h(x) = 2x^{(k)T}(x - x^{(k)}) + \|x^{(k)}\|_2^2 - 1$. Expanding $\|x\|_2^2 = \|x^{(k)}\|_2^2 + 2x^{(k)T}(x - x^{(k)}) + \|x - x^{(k)}\|_2^2$ shows $h(x) = \hat h(x) + \|x - x^{(k)}\|_2^2$: the true constraint function is the model plus a square, so the model error is exactly the squared step length. This is why the linearised constraint is accurate for small steps and wrong for large ones, which is what the trust region controls. The objective is already affine, so $\hat f_0 = f_0$, and each subproblem is

$$
\text{minimize } \hat\phi(x) = x_1 + x_2 + 2\,\big|\,2x^{(k)T}(x - x^{(k)}) + \|x^{(k)}\|_2^2 - 1\,\big| \quad \text{subject to } \|x - x^{(k)}\|_\infty \le \rho^{(k)},
$$

a linear program after introducing a variable for the absolute value.

> **Worked example 14.8: the first two steps by hand**
>
> Start at $x^{(0)} = (1, 0)$ with $\rho^{(0)} = 0.5$, $\alpha = 0.1$, $\beta^{\mathrm{succ}} = 1.1$, $\beta^{\mathrm{fail}} = 0.5$. The point lies on the circle, so $\phi(x^{(0)}) = 1$. The linearised constraint is $\hat h(x) = 2(x_1 - 1)$.
>
> The subproblem is: minimise $x_1 + x_2 + 4|x_1 - 1|$ over $x_1 \in [0.5, 1.5]$, $x_2 \in [-0.5, 0.5]$. The variable $x_2$ appears only in the objective with coefficient $1$, so $x_2 = -0.5$. For $x_1 < 1$ the function is $x_1 + 4(1 - x_1)$ with slope $-3$, for $x_1 > 1$ it is $x_1 + 4(x_1 - 1)$ with slope $+5$, so $x_1 = 1$. Hence $\tilde x = (1, -0.5)$ and $\hat\phi(\tilde x) = 0.5$, so the predicted decrease is $\hat\delta = 1 - 0.5 = 0.5$.
>
> The true merit value at $\tilde x$ is $\phi(\tilde x) = 0.5 + 2\,|1 + 0.25 - 1| = 0.5 + 0.5 = 1.0$, so the actual decrease is $\delta = 0$. Since $0 < \alpha\hat\delta = 0.05$, the step is rejected: $x^{(1)} = x^{(0)}$ and $\rho^{(1)} = 0.25$.
>
> Second trial, $\rho = 0.25$: the same argument gives $\tilde x = (1, -0.25)$, $\hat\phi = 0.75$, $\hat\delta = 0.25$; true $\phi(\tilde x) = 0.75 + 2\,|1 + 0.0625 - 1| = 0.875$, so $\delta = 0.125 \ge 0.025$. Accept: $x^{(2)} = (1, -0.25)$ and $\rho^{(2)} = 0.275$.

The model said we would lose $0.5$ but the circle curves away from the tangent line, and the true constraint violation ($0.25$) ate the whole gain. Halving $\rho$ quarters the curvature error (it is the squared step length), and the step is accepted. The full run:

| $k$ | $x^{(k)}$ | $\rho^{(k)}$ | $\phi(x^{(k)})$ | $\hat\delta$ | $\delta$ | decision |
|---|---|---|---|---|---|---|
| 0 | (1.0000, 0.0000) | 0.5000 | 1.0000 | 0.5000 | 0.0000 | reject |
| 1 | (1.0000, 0.0000) | 0.2500 | 1.0000 | 0.2500 | 0.1250 | accept |
| 2 | (1.0000, −0.2500) | 0.2750 | 0.8750 | 0.5000 | 0.3287 | accept |
| 3 | (0.9000, −0.5250) | 0.3025 | 0.5462 | 0.6978 | 0.4144 | accept |
| 4 | (0.6760, −0.8275) | 0.3327 | 0.1319 | 0.8023 | 0.5116 | accept |
| 5 | (0.3432, −1.0137) | 0.3660 | −0.3797 | 0.7090 | 0.4356 | accept |
| 6 | (−0.0228, −1.0659) | 0.4026 | −0.8153 | 0.6033 | 0.2685 | accept |
| 7 | (−0.4254, −0.9932) | 0.4429 | −1.0838 | 0.5037 | −0.0387 | reject |
| 8 | (−0.4254, −0.9932) | 0.2214 | −1.0838 | 0.3771 | 0.2149 | accept |

After 14 trial steps (nine accepted, five rejected) the iterate is $(-0.6705, -0.7470)$ with $\phi = -1.4025$, against the optimal $-1.4142$; further steps shrink the remaining gap. Row 7 is the instructive one: $\rho$ had grown by repeated success to $0.44$, the model promised $0.50$, the truth was *worse than staying put*, and the rule responded by halving the radius.

Two lessons. First, the merit function $\phi$ falls even though the iterates are infeasible for most of the run: SCP with penalties travels *through* the infeasible region and ends near the circle. Second, local means local: starting exactly at the maximiser $x = (1, 1)/\sqrt2$, the model has no descent direction (for $s = d_1 + d_2$ the model value is $\sqrt2 + s + 2\sqrt2\,|s|$, which is minimised at $s = 0$), so $\hat\delta = 0$ and the method stalls at a KKT point that is the worst feasible point. (The subproblem's minimisers are all steps with $d_1 + d_2 = 0$, i.e. moves along the tangent line. If the solver returns $d = 0$ nothing happens; if it returns a tangent move $d = (t, -t)$, then $h(\tilde x) = \|d\|_2^2 = 2t^2$, so $\delta = -4t^2 < 0 = \alpha\hat\delta$, the step is rejected and $\rho$ shrinks. Either way the iterate never leaves the maximiser.)

<!-- visual:f14-1 -->

The figure shows the unit circle, the iterates of the table with their trust boxes, and for one iteration the tangent line (the zero set of $\hat h$) together with the boxed solution. Notice how the tangent line leaves the circle: that gap is the squared-step error, and it is why the first box (row 0) and the grown box of row 7 were rejected.

<!-- visual:i14-1 -->

In the interactive, change the start, $\lambda$ and the update parameters and watch how acceptance and rejection shape the trust-region size. Try $\lambda = 0.5$, below the threshold $0.7071$: the iterates settle at a point that is not on the circle, which is the infeasible minimiser of $\phi$ from Worked example 14.7 in a new setting.

## 14.7 Nonlinear optimal control by SCP

### The problem

A two-link arm (lengths $l_1, l_2$, masses $m_1, m_2$, angles $\theta_1, \theta_2$, no gravity) is driven by torques $\tau_1, \tau_2$. The lecture gives the dynamics

$$
M(\theta)\ddot\theta + W(\theta, \dot\theta)\dot\theta = \tau, \quad
M(\theta) = \begin{bmatrix} (m_1 + m_2)l_1^2 & m_2l_1l_2\,(s_1s_2 + c_1c_2)\\ m_2l_1l_2\,(s_1s_2 + c_1c_2) & m_2l_2^2\end{bmatrix},
$$

$$
W(\theta, \dot\theta) = \begin{bmatrix} 0 & m_2l_1l_2\,(s_1c_2 - c_1s_2)\,\dot\theta_2\\ m_2l_1l_2\,(s_1c_2 - c_1s_2)\,\dot\theta_1 & 0\end{bmatrix}, \quad s_i = \sin\theta_i,\ c_i = \cos\theta_i .
$$

Here $M$ is the inertia matrix and $W\dot\theta$ collects the velocity-dependent (centrifugal) terms. A remark on the source: deriving the equations of motion from the arm's kinetic energy (with absolute angles $\theta_1, \theta_2$) gives the $(2,1)$ entry of $W$ with the *opposite* sign, $-m_2l_1l_2(s_1c_2 - c_1s_2)\dot\theta_1$. We reproduce the lecture's model as stated, because nothing in the SCP method depends on this sign. The control problem is to move from rest at $\theta^{\mathrm{init}}$ to rest at $\theta^{\mathrm{final}}$ in time $T$ using the least torque energy:

$$
\begin{aligned}
\text{minimize}\quad & J = \int_0^T \|\tau(t)\|_2^2\,dt\\
\text{subject to}\quad & \theta(0) = \theta^{\mathrm{init}},\ \dot\theta(0) = 0,\ \theta(T) = \theta^{\mathrm{final}},\ \dot\theta(T) = 0,\\
& \|\tau(t)\|_\infty \le \tau^{\max}, \quad 0 \le t \le T .
\end{aligned}
$$

The nonconvexity sits entirely in the dynamics equality constraint, because $M$ and $W$ depend on $\theta$ through sines and cosines.

First, a fact that makes the dynamics well posed. Since $s_1s_2 + c_1c_2 = \cos(\theta_1 - \theta_2)$, the determinant of $M$ is

$$
\det M = (m_1 + m_2)m_2\,l_1^2l_2^2 - m_2^2l_1^2l_2^2\cos^2(\theta_1 - \theta_2) = m_2l_1^2l_2^2\big(m_1 + m_2\sin^2(\theta_1 - \theta_2)\big) > 0,
$$

using $(m_1 + m_2) - m_2\cos^2 = m_1 + m_2\sin^2$. So $M$ is invertible for all angles. It is also positive definite: a symmetric $2\times2$ matrix with a positive diagonal entry and a positive determinant has two positive eigenvalues (their product is $\det M > 0$ and their sum is the trace $> 0$). For the slides' data $m_1 = 1$, $m_2 = 5$, $l_1 = l_2 = 1$ at $\theta = (0, -2.9)$: $\cos(2.9) = -0.97096$, so $M = \begin{bmatrix} 6 & -4.8548\\ -4.8548 & 5\end{bmatrix}$ and $\det M = 30 - 23.569 = 6.431$; the formula gives $5(1 + 5\sin^2 2.9) = 5(1.2862) = 6.431$.

### Discretisation

Choose $N$ intervals, $h = T/N$, and write $\tau_i = \tau(ih)$. Approximate the cost by $J \approx h\sum_{i=1}^N\|\tau_i\|_2^2$ and the derivatives by central differences,

$$
\dot\theta(ih) \approx \frac{\theta_{i+1} - \theta_{i-1}}{2h}, \qquad \ddot\theta(ih) \approx \frac{\theta_{i+1} - 2\theta_i + \theta_{i-1}}{h^2}.
$$

Sanity check on $\theta(t) = \sin t$ at $t = 1$ with $h = 0.1$: $(\sin 1.1 - 2\sin 1 + \sin 0.9)/0.01 = -0.8408$, against the exact $\ddot\theta(1) = -\sin 1 = -0.8415$.

The dynamics become $2N$ nonlinear equality constraints,

$$
M(\theta_i)\,\frac{\theta_{i+1} - 2\theta_i + \theta_{i-1}}{h^2} + W\!\Big(\theta_i, \frac{\theta_{i+1} - \theta_{i-1}}{2h}\Big)\frac{\theta_{i+1} - \theta_{i-1}}{2h} = \tau_i, \quad i = 1, \ldots, N,
$$

with boundary conditions $\theta_0 = \theta_1 = \theta^{\mathrm{init}}$ (zero initial velocity) and $\theta_N = \theta_{N+1} = \theta^{\mathrm{final}}$, and the bound $\|\tau_i\|_\infty \le \tau^{\max}$, which is convex and kept exactly.

A counting remark. The unknown angles are $\theta_2, \ldots, \theta_{N-1}$, that is $2(N-2)$ numbers, and the torques are $2N$ numbers. The $2N$ equations determine each $\tau_i$ from the angles, so the problem is really a search over trajectories $\theta$, with torque bounds that are nonconvex functions of $\theta$. For the slides' $N = 40$: $76$ free angles and $80$ torques.

### The SCP step: quasi-linearisation

Treat $M$ and $W$ as the "coefficient matrices" $A(x)$ of Section 14.3. Freeze them at the current angles $\theta_i^{(k)}$ and let only the finite differences vary:

$$
M(\theta_i^{(k)})\,\frac{\theta_{i+1} - 2\theta_i + \theta_{i-1}}{h^2} + W\!\Big(\theta_i^{(k)}, \frac{\theta_{i+1}^{(k)} - \theta_{i-1}^{(k)}}{2h}\Big)\frac{\theta_{i+1} - \theta_{i-1}}{2h} = \tau_i .
$$

Every unknown now appears linearly, with known matrices as coefficients, so these are *affine* equality constraints, obtained with no differentiation of $M$ or $W$. The trust region is placed on the angles $\theta_i$ only, and the initial trajectory is the straight-line interpolation from $\theta^{\mathrm{init}}$ to $\theta^{\mathrm{final}}$. The penalised subproblem is a convex QP-like problem (quadratic cost plus an $\ell_1$ penalty on the affine residuals).

### The numerical example

The lecture's data: $m_1 = 1$, $m_2 = 5$, $l_1 = l_2 = 1$; $N = 40$, $T = 10$; $\theta^{\mathrm{init}} = (0, -2.9)$, $\theta^{\mathrm{final}} = (3, 2.9)$; $\tau^{\max} = 1.1$; $\alpha = 0.1$, $\beta^{\mathrm{succ}} = 1.1$, $\beta^{\mathrm{fail}} = 0.5$, $\rho^{(1)} = 90^\circ$; penalty weight $\lambda = 2$. The slides plot, over 40 SCP iterations, the merit function $\phi(x^{(k)})$, the cost $J^{(k)}$, the sum of torque residuals (we read this as the violation of the exact discretised dynamics, on a logarithmic axis), the predicted and actual decreases $\hat\delta$ and $\delta$, the trust radius $\rho^{(k)}$ in degrees, and finally the planned torques and angles against time. We have not re-run this computation and quote no curve values; what the plots show is the behaviour described in Section 14.6: the merit function decreases while the residuals fall by orders of magnitude, so the final trajectory nearly satisfies the true nonlinear dynamics.

> **Key idea: quasi-linearisation as a modelling tool**
>
> If a constraint is "a matrix that depends on $x$, times a linear function of $x$", freezing the matrix at the current iterate gives a constraint that is exactly affine (though only an approximation of the true one). It is not first-order accurate in the matrix's dependence (Example 14.4), which is why the trust region and the residual penalty matter.

## 14.8 Convex composite (prox-linear) algorithms

### The model

Many nonconvex objectives have the form

$$
f(x) = h(c(x)), \qquad h : \mathbf{R}^m \to \mathbf{R} \text{ convex}, \quad c : \mathbf{R}^n \to \mathbf{R}^m \text{ smooth}.
$$

The convex part $h$ is kept exactly, and the smooth nonconvex map $c$ is linearised. The slide also notes that this form covers the exact penalty formulation of an equality-constrained problem. To minimise $f_0(x)$ subject to $c(x) = 0$, put the objective and the constraints into one smooth map $\tilde c(x) = (f_0(x), c(x))$ and take the convex function $h(z_0, z) = z_0 + \lambda\|z\|_1$. Then $h(\tilde c(x)) = f_0(x) + \lambda\|c(x)\|_1$ is the merit function $\phi$ of Section 14.5. (With $f_0 = 0$ this reduces to $h = \lambda\|\cdot\|_1$, a pure feasibility problem.) Near a point $x$, the model is

$$
f(y) \approx \hat f_x(y) = h\big(c(x) + \nabla c(x)^T(y - x)\big).
$$

Notation: $\nabla c(x)^T \in \mathbf{R}^{m\times n}$ is the Jacobian matrix of $c$ at $x$ (we write $J(x)$ below). The model is convex in $y$ because it is a convex function composed with an affine function of $y$.

### The algorithm

Given a convex domain $C$ and line-search parameters $\alpha \in (0, 0.5)$, $\beta \in (0, 1)$ and a tolerance $\epsilon > 0$, the lecture's algorithm repeats, for $k = 0, 1, \ldots$:

```
model:      fhat = f_{x(k)}
solve:      xhat = argmin_{x in C} fhat(x);   Delta = xhat - x(k)
predicted:  delta = fhat(x(k) + Delta) - f(x(k))          (delta <= 0)
line search: t = 1; while f(x(k) + t Delta) >= f(x(k)) + alpha t delta:  t = beta t
stop if ||Delta|| / t <= epsilon;  otherwise x(k+1) = x(k) + t Delta
```

The structure is a convex solve to get a direction, followed by a backtracking line search along it, exactly like gradient or Newton methods, but the "direction" comes from a convex optimisation problem. We have written the final update $x^{(k+1)} = x^{(k)} + t\Delta$ explicitly; the slide leaves it implicit in the loop. Why does the line search end? We have $\delta \le 0$ because $x^{(k)} \in C$ is a candidate and $\hat f(x^{(k)}) = f(x^{(k)})$. If $\delta < 0$, convexity of $\hat f$ gives $\hat f(x^{(k)} + t\Delta) \le f(x^{(k)}) + t\delta$ for $t \in [0, 1]$. The model error is $O(t^2)$ (Lemma 14.3 below), so for small $t$ we get $f(x^{(k)} + t\Delta) \le f(x^{(k)}) + t\delta + O(t^2) < f(x^{(k)}) + \alpha t\delta$, because $\alpha < 1$. If $\delta = 0$, then $x^{(k)}$ already minimises the model, and the loop as written need not end: for instance, if $\Delta = 0$ the test $f(x^{(k)}) \ge f(x^{(k)})$ holds for every $t$, and the stopping test is never reached. An implementation should stop at once when $\delta = 0$, because $x^{(k)}$ is then stationary (see below). Two useful special cases (from the slide): when $h(z) = \|z\|_2^2$, the method is the **Gauss–Newton** method, and variants with a regularisation term are called **Levenberg–Marquardt**.

### Extension and convergence

The lecture's regularised variant, with a step parameter $\alpha_k$, replaces the model minimisation by

$$
x^{(k+1)} = \operatorname*{argmin}_{x \in C}\; \Big\{ h\big(c(x^{(k)}) + \nabla c(x^{(k)})^T(x - x^{(k)})\big) + \frac{1}{2\alpha_k}\|x - x^{(k)}\|_2^2 \Big\},
$$

and states that with a line search, or with $\alpha_k$ small enough, and a lower bound on $\inf_x h(c(x))$, the method is guaranteed to converge to a stationary point. (This step parameter $\alpha_k$, and the $\alpha$ of Theorem 14.4 below, is unrelated to the line-search parameter $\alpha$ above; we keep the lecture's letters.) We prove the core of this claim, with explicit hypotheses.

> **Lemma 14.3 (the model is within a quadratic of the truth)**
>
> Suppose $h$ is $L$-Lipschitz, $|h(u) - h(v)| \le L\|u - v\|_2$, and the Jacobian satisfies $\|c(y) - c(x) - J(x)(y - x)\|_2 \le \tfrac{\gamma}{2}\|y - x\|_2^2$ for all $x, y \in C$ (this holds if $C$ is convex and $J$ is $\gamma$-Lipschitz in the operator 2-norm). Then $|f(y) - \hat f_x(y)| \le \tfrac{L\gamma}{2}\|y - x\|_2^2$. (We write $\gamma$ rather than $\beta$ to avoid a clash with the line-search parameter $\beta$.)

**Proof.** $f(y) - \hat f_x(y) = h(c(y)) - h(c(x) + J(x)(y - x))$. Apply the Lipschitz property of $h$ with $u = c(y)$ and $v = c(x) + J(x)(y - x)$, then the hypothesis on $c$. ∎

> **Theorem 14.4 (sufficient decrease for the regularised prox-linear step)**
>
> Under the hypotheses of Lemma 14.3, with $C$ closed and convex, let $x \in C$ and let $x^+$ minimise $\hat f_x(y) + \tfrac{1}{2\alpha}\|y - x\|_2^2$ over $y \in C$ (the minimiser exists and is unique because this function is strongly convex). Then $f(x^+) \le f(x) - \big(\tfrac{1}{2\alpha} - \tfrac{L\gamma}{2}\big)\|x^+ - x\|_2^2$. If $\alpha \le 1/(2L\gamma)$, the bracket is at least $1/(4\alpha)$. If moreover $f$ is bounded below by $f_{\inf}$ and the step sizes are constant, then $\sum_k\|x^{(k+1)} - x^{(k)}\|_2^2 \le 4\alpha\,(f(x^{(0)}) - f_{\inf})$, so the steps tend to zero, and $\min_{k < K}\|x^{(k+1)} - x^{(k)}\|_2 \le \sqrt{4\alpha(f(x^{(0)}) - f_{\inf})/K}$.

**Proof.** Put $s = x^+ - x$. Lemma 14.3 gives $f(x^+) \le \hat f_x(x^+) + \tfrac{L\gamma}{2}\|s\|^2$. Because $x^+$ minimises the regularised model and $x \in C$ is a candidate, $\hat f_x(x^+) + \tfrac{1}{2\alpha}\|s\|^2 \le \hat f_x(x) + 0 = f(x)$, using that the model is exact at its base point, $\hat f_x(x) = h(c(x)) = f(x)$. Combining, $f(x^+) \le f(x) - \tfrac{1}{2\alpha}\|s\|^2 + \tfrac{L\gamma}{2}\|s\|^2$. If $\alpha \le 1/(2L\gamma)$, that is $\tfrac{L\gamma}{2} \le \tfrac{1}{4\alpha}$, then $\tfrac{1}{2\alpha} - \tfrac{L\gamma}{2} \ge \tfrac{1}{2\alpha} - \tfrac{1}{4\alpha} = \tfrac{1}{4\alpha}$. Summing the decrease inequality over $k = 0, \ldots, K - 1$ telescopes to $\tfrac{1}{4\alpha}\sum\|s_k\|^2 \le f(x^{(0)}) - f(x^{(K)}) \le f(x^{(0)}) - f_{\inf}$. The last claim follows because the smallest of $K$ nonnegative numbers is at most their average. ∎

Why is a zero step a stationary point? If $x^+ = x$, then $x$ minimises the convex function $y \mapsto \hat f_x(y) + \tfrac{1}{2\alpha}\|y - x\|^2$ over $C$, and the optimality condition of this convex problem at $y = x$ (where the quadratic's gradient vanishes) reads $0 \in J(x)^T\partial h(c(x)) + N_C(x)$. This is exactly the stationarity condition for $\min_{x\in C}h(c(x))$. A small step therefore means a nearly stationary point, as stated in the lecture. Be careful about what Theorem 14.4 does and does not give: steps tending to zero do not by themselves make the sequence $x^{(k)}$ converge. What one can show (by passing to the limit in the optimality condition of each subproblem, using continuity of $J$ and the fact that the graphs of $\partial h$ and of the normal cone $N_C$ are closed) is that *every limit point* of the iterates is stationary. We do not write out that limiting argument.

> **Worked example 14.9: Theorem 14.4 on a scalar problem**
>
> Let $h(z) = |z|$ ($L = 1$), $c(x) = x^2 - 4$, so $f(x) = |x^2 - 4|$, with $C = \mathbf{R}$. Here $c(y) - c(x) - c'(x)(y - x) = (y - x)^2 = \tfrac{\gamma}{2}(y - x)^2$ with $\gamma = 2$, so $L\gamma = 2$. Take $\alpha = 1/4 = 1/(2L\gamma)$ and $x = 3$. The regularised subproblem is: minimise $|5 + 6s| + 2s^2$ over $s = y - x$. The first term has its kink at $s = -5/6$; the derivative of $2s^2$ there is $-10/3$, whose magnitude is below the slope $6$ of $|5 + 6s|$, so the kink is the minimiser: $x^+ = 3 - 5/6 = 2.1667$.
>
> Check the theorem: $f(3) = 5$ and $f(x^+) = |4.6944 - 4| = 0.6944$. The step is $s = -5/6$, so $\|s\|^2 = 25/36 = 0.6944$ (by coincidence the same number as $f(x^+)$), and the bracket is $\tfrac{1}{2\alpha} - \tfrac{L\gamma}{2} = 2 - 1$. The bound is $5 - (2 - 1)(0.6944) = 4.3056$, and $0.6944 \le 4.3056$. The decrease is far larger than guaranteed; the theorem is a worst-case guarantee.

### Phase retrieval

In phase retrieval you observe only magnitudes of linear measurements, $b_i = |a_i^*x^\star|^2$ for given vectors $a_i$, and you want $x$. The squared magnitude is nonconvex in $x$. The lecture proposes two natural objectives built from the residual map $c(x) = |Ax|^2 - b$ (entries $|a_i^*x|^2 - b_i$): the "robust" one, $f(x) = \sum_i\big||a_i^*x|^2 - b_i\big|$ (that is, $h = \|\cdot\|_1$), and the quadratic one, $f(x) = \tfrac12\sum_i\big(|a_i^*x|^2 - b_i\big)^2$ (that is, $h = \tfrac12\|\cdot\|_2^2$). Their numerical experiment is over the reals ("sign retrieval"): $m = 200$, $n = 50$, $A_{ij} \sim \mathcal N(0, 1)$, $x^\star \sim \mathcal N(0, I)$, ten random instances, started either from $x^{(0)} \sim \mathcal N(0, I)$ ("random") or from $x^{(0)} \sim \mathcal N(x^\star, I)$ ("good"). Their plots of $f(x^{(k)}) - f(x^\star)$ on a log scale run to about 100 iterations (absolute loss, random start) and to about 7 (absolute loss, good start), and to about 10 (squared loss, random start) and 5 (squared loss, good start). We use the x-axis ranges only as an indication of the iteration counts shown.

For real $x$ the Jacobian of $c(x) = (Ax)^2 - b$ (squares taken entrywise) is $J(x) = 2\,\mathrm{diag}(Ax)\,A$, because $\partial c_i/\partial x_j = 2(a_i^Tx)\,a_{ij}$. Note $c(-x) = c(x)$: if $x^\star$ solves the problem, so does $-x^\star$. Only the sign is lost, which is why the real case is called sign retrieval, and why "error" below means distance to $x^\star$ (we start closer to $+x^\star$).

> **Worked example 14.10: Gauss–Newton for sign retrieval, by hand and by run**
>
> Take $n = 2$, $m = 6$ and the rows of $A$ equal to $(1, 0), (0, 1), (1, 1), (1, -1), (2, 1), (1, 2)$, with $x^\star = (2, 1)$. Then $Ax^\star = (2, 1, 3, 1, 5, 4)$ and $b = (4, 1, 9, 1, 25, 16)$. Use $h(z) = \|z\|_2^2$ (Gauss–Newton) and start at $x^{(0)} = (1, 1)$.
>
> At $x^{(0)}$: $Ax^{(0)} = (1, 1, 2, 0, 3, 3)$, so $c(x^{(0)}) = (1 - 4, 1 - 1, 4 - 9, 0 - 1, 9 - 25, 9 - 16) = (-3, 0, -5, -1, -16, -7)$ and $J = 2\,\mathrm{diag}(Ax)A$ has rows $(2, 0), (0, 2), (4, 4), (0, 0), (12, 6), (6, 12)$. Then $J^TJ = \begin{bmatrix} 200 & 160\\ 160 & 200\end{bmatrix}$ and $J^Tc = (-260, -200)$.
>
> The model minimiser solves the normal equations $J^TJ\,d = -J^Tc$: $\begin{bmatrix} 200 & 160\\ 160 & 200\end{bmatrix}d = (260, 200)$, with determinant $200^2 - 160^2 = 14400$, so $d = \tfrac{1}{14400}\begin{bmatrix} 200 & -160\\ -160 & 200\end{bmatrix}(260, 200) = \tfrac{1}{14400}(20000, -1600) = (1.3889, -0.1111)$. Hence $x^{(1)} = (2.3889, 0.8889)$.
>
> Running the iteration (with the backtracking line search of the algorithm above, the full step $t = 1$ passes the test at every iteration shown, for any $\alpha < 0.5$; for example at $k = 0$, $f(x^{(1)}) = 59.98 < 340 + 0.5\,\delta = 170.6$, where $\delta = -338.9$): the distance $\|x^{(k)} - x^\star\|_2$ is $1.0,\ 0.4045,\ 0.0324,\ 1.8\times10^{-4},\ 4.6\times10^{-9}$ for $k = 0, \ldots, 4$, and $\|c(x^{(k)})\|_2^2$ is $340,\ 59.98,\ 0.2067,\ 5.0\times10^{-6},\ 3.2\times10^{-15}$. Each error is roughly the square of the previous one times a constant (quadratic convergence), as expected from Gauss–Newton near a zero-residual solution: $0.0324 \to 1.8\times10^{-4} \to 4.6\times10^{-9}$.

This is the lecture's message about the good-initialisation plots: near the solution the prox-linear step behaves like Newton's method. Far from the solution (random initialisation) the model can be poor and many more iterations are needed (their absolute-loss plot), and with an unlucky start the method can converge to a non-global stationary point.

## 14.9 Difference-of-convex programming and the convex-concave procedure

### Difference-of-convex problems

Many nonconvex problems can be written so that every nonconvexity is *a convex function minus a convex function*:

$$
\begin{aligned}
\text{minimize}\quad & f_0(x) - g_0(x)\\
\text{subject to}\quad & f_i(x) - g_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

where all $f_i$ and $g_i$ are convex. Each $f_i - g_i$ is a **difference-of-convex** (DC) function and the problem is a DC program. The trick is to linearise only the subtracted part $g_i$, which is the concave part $-g_i$ of the function.

### The convex-concave procedure

At $x^{(k)}$ replace $g_i$ by its tangent (a subgradient if $g_i$ is not differentiable):

$$
\hat f_i(x) = f_i(x) - g_i(x^{(k)}) - \nabla g_i(x^{(k)})^T(x - x^{(k)}), \quad i = 0, \ldots, m .
$$

Each $\hat f_i$ is convex, and the resulting problem is convex. The lecture's key observation is that $\hat f_i(x) \ge f_i(x) - g_i(x)$ for all $x$, so "no trust region is needed": the true objective at the new point is better than the convexified objective, and the true feasible set contains the convexified one. This is the **convex-concave procedure** (CCP); the slide notes that SCP in general is sometimes called by this name too.

> **Theorem 14.5 (CCP is a feasible descent method)**
>
> Let $x^{(k)}$ be feasible for the DC program and let $x^{(k+1)}$ solve the convexified problem. Then $x^{(k+1)}$ is feasible for the DC program and $f_0(x^{(k+1)}) - g_0(x^{(k+1)}) \le f_0(x^{(k)}) - g_0(x^{(k)})$.

**Proof.** Convexity of $g_i$ gives $g_i(x) \ge g_i(x^{(k)}) + \nabla g_i(x^{(k)})^T(x - x^{(k)})$ for every $x$, so $f_i(x) - g_i(x) \le \hat f_i(x)$ for every $x$. *Feasibility:* $x^{(k+1)}$ satisfies $\hat f_i(x^{(k+1)}) \le 0$, hence $f_i(x^{(k+1)}) - g_i(x^{(k+1)}) \le 0$. *Descent:* $x^{(k)}$ is feasible for the convexified problem (at $x = x^{(k)}$ the tangent is exact: $\hat f_i(x^{(k)}) = f_i(x^{(k)}) - g_i(x^{(k)}) \le 0$), so by optimality of $x^{(k+1)}$, $\hat f_0(x^{(k+1)}) \le \hat f_0(x^{(k)}) = f_0(x^{(k)}) - g_0(x^{(k)})$. Chain: $f_0(x^{(k+1)}) - g_0(x^{(k+1)}) \le \hat f_0(x^{(k+1)}) \le f_0(x^{(k)}) - g_0(x^{(k)})$. ∎

Compare the SCP of Section 14.5: there we needed a trust region, an update rule and a penalty because the approximation was neither a majorizer nor guaranteed feasible. Here the structure supplies both guarantees for free. If the starting point is infeasible, an extra phase (or the penalty form of Section 14.5) is needed to find a feasible start.

> **Worked example 14.11: the convex-concave procedure in one dimension**
>
> Minimise $\varphi(x) = x^4 - 2x^2$, a double-well function with global minima $x = \pm1$ ($\varphi = -1$) and a local maximum at $0$. Write $f(x) = x^4$ and $g(x) = 2x^2$, both convex. At $x^{(k)}$, $g(x^{(k)}) + g'(x^{(k)})(x - x^{(k)}) = 2x_k^2 + 4x_k(x - x_k) = 4x_kx - 2x_k^2$, so the convexified function is $\hat f(x) = x^4 - 4x_kx + 2x_k^2$. Setting $\hat f'(x) = 4x^3 - 4x_k = 0$ gives the update $x^{(k+1)} = x_k^{1/3}$ (real cube root).
>
> From $x^{(0)} = 0.5$: $x^{(1)} = 0.7937$, $x^{(2)} = 0.9259$, $x^{(3)} = 0.9747$, $x^{(4)} = 0.9915$, with $\varphi$ values $-0.4375,\ -0.8631,\ -0.9796,\ -0.9975,\ -0.99971$: monotone decrease, as Theorem 14.5 promises. Near the minimiser write $x_k = 1 + e_k$: $x_{k+1} = (1 + e_k)^{1/3} \approx 1 + e_k/3$, so the error shrinks by a factor about $1/3$ per step (linear convergence): $e_3 = -0.0253$ and $e_4 = -0.0085$, ratio $0.34$. From $x^{(0)} < 0$ the iterates go to $-1$ by symmetry. From $x^{(0)} = 0$ the method stays at $0$ forever: the local *maximum* is a fixed point (its gradient is zero), so a start at exactly the wrong place is stuck.

<!-- visual:f14-2 -->

The figure draws $\varphi$, the convexified function $\hat f$ at $x^{(k)} = 0.5$ (which touches $\varphi$ at $0.5$ and lies above it everywhere), and its minimiser. Notice that the bound $\hat f \ge \varphi$ makes the true value at the new point *lower* than the model's promise: $\hat f(0.7937) = -0.6906$ but $\varphi(0.7937) = -0.8631$.

### Example: covariance estimation with sign constraints

Given samples $y_1, \ldots, y_N \in \mathbf{R}^n$ from $\mathcal N(0, \Sigma^{\mathrm{true}})$, the negative log-likelihood (up to a constant and a positive scale) is $f(\Sigma) = \log\det\Sigma + \mathrm{Tr}(\Sigma^{-1}Y)$ with $Y = \tfrac1N\sum_iy_iy_i^T$. With prior knowledge that all entries are nonnegative ($\Sigma_{ij} \ge 0$), the maximum-likelihood problem is to minimise $f$ over $\Sigma \succ 0$, $\Sigma_{ij} \ge 0$. The first term is concave, the second convex, so the problem is DC with $f_0(\Sigma) = \mathrm{Tr}(\Sigma^{-1}Y)$ and $g_0(\Sigma) = -\log\det\Sigma$. The gradient of $\log\det$ at $\Sigma$ is $\Sigma^{-1}$ in the sense that $\log\det(\Sigma + \Delta) \approx \log\det\Sigma + \mathrm{Tr}(\Sigma^{-1}\Delta)$ (Exercise 14.15 proves it). Linearising gives the convexified objective from the slides:

$$
\hat f(\Sigma) = \log\det\Sigma^{(k)} + \mathrm{Tr}\big((\Sigma^{(k)})^{-1}(\Sigma - \Sigma^{(k)})\big) + \mathrm{Tr}(\Sigma^{-1}Y) .
$$

> **Worked example 14.12: a $2\times2$ covariance problem**
>
> Let $Y = \begin{bmatrix} 2 & -1\\ -1 & 1.5\end{bmatrix}$ ($\det Y = 2$) and write $\Sigma = \begin{bmatrix} a & b\\ b & c\end{bmatrix}$ with the constraint $b \ge 0$. Without the sign constraint the maximum-likelihood estimate would be $Y$ itself, with $f(Y) = \log 2 + 2 = 2.6931$, but $Y$ has a negative off-diagonal entry, so it is infeasible.
>
> Start at $\Sigma^{(0)} = \begin{bmatrix} 2 & 0.5\\ 0.5 & 2\end{bmatrix}$, $f = 3.4551$. Its inverse is $\tfrac{1}{3.75}\begin{bmatrix} 2 & -0.5\\ -0.5 & 2\end{bmatrix}$. Guess that the convexified solution has $b = 0$ and test it. With $b = 0$ the convexified objective is $\tfrac{2a}{3.75} + \tfrac{2c}{3.75} + \tfrac{2}{a} + \tfrac{1.5}{c}$ plus a constant, minimised at $a = \sqrt{3.75} = 1.9365$ and $c = \sqrt{2.8125} = 1.6771$. To confirm $b = 0$ is optimal (the problem is convex, so a KKT point is global), check that the derivative of the convexified objective in $b$ at $b = 0$ is nonnegative: it is $2(\Sigma^{(0)-1})_{12} + 2/(ac) = 2(-0.5/3.75) + 2/3.2476 = -0.2667 + 0.6158 = 0.349 > 0$. So $\Sigma^{(1)} = \mathrm{diag}(1.9365, 1.6771)$, with $f = 3.1051$.
>
> Continuing, the iterates stay diagonal: $f(\Sigma^{(2)}) = 3.1003$, $f(\Sigma^{(3)}) = 3.0990$, $f(\Sigma^{(4)}) = 3.0987$, and $\Sigma^{(k)} \to \mathrm{diag}(2, 1.5)$, whose value is $\log 3 + 2 = 3.0986$. The sequence decreases monotonically, as Theorem 14.5 requires; the limit is the "diagonal part of $Y$", the best nonnegative-correlation fit here. We checked numerically that no feasible point on a grid beats $3.0986$, though that is a numerical check, not a proof of global optimality.

### Exercise 9.1 of the problem set: minimum eigenvalue via CCP

The problem $\min x^TPx$ subject to $\|x\|_2^2 \ge 1$, with $P \succeq 0$, has optimal value $\lambda_{\min}(P)$, and (when $\lambda_{\min}(P) > 0$) its solutions are exactly the unit-norm eigenvectors for $\lambda_{\min}(P)$: indeed $x^TPx \ge \lambda_{\min}\|x\|_2^2 \ge \lambda_{\min}$ on the feasible set, with equality only if $\|x\|_2 = 1$ and $x$ is such an eigenvector. The constraint $1 - \|x\|_2^2 \le 0$ is DC: $f = 1$ (convex), $g = \|x\|_2^2$ (convex). Linearising $g$ at $x_k$: $1 - \|x_k\|^2 - 2x_k^T(x - x_k) = 1 + \|x_k\|^2 - 2x_k^Tx \le 0$. So each CCP step is the *convex* problem

$$
\text{minimize } x^TPx \quad \text{subject to } x_k^Tx \ge \beta_k, \qquad \beta_k = \tfrac12\big(1 + \|x_k\|_2^2\big) > 0 .
$$

If $P \succ 0$ this has a closed form. The Lagrangian condition gives $2Px = \mu x_k$ for a multiplier $\mu \ge 0$, so $x \propto P^{-1}x_k$; the constraint is active (the unconstrained minimum $x = 0$ is infeasible), fixing the scale:

$$
x_{k+1} = \beta_k\,\frac{P^{-1}x_k}{x_k^TP^{-1}x_k} .
$$

This is **inverse iteration**: multiply by $P^{-1}$ and renormalise, which amplifies the eigenvector with the *smallest* eigenvalue (each component along an eigenvector of eigenvalue $\lambda_i$ is multiplied by $1/\lambda_i$). Feasibility is preserved: $x_k^Tx_{k+1} \ge \beta_k$, and by Cauchy–Schwarz $\|x_{k+1}\|\,\|x_k\| \ge \beta_k \ge \|x_k\|$ (because $(1 + r^2)/2 \ge r$), so $\|x_{k+1}\| \ge 1$.

> **Worked example 14.13: CCP finds the minimum eigenvalue**
>
> Let $P = \begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}$, with eigenvalues $(5 \pm\sqrt5)/2$, that is $1.3820$ and $3.6180$. Here $P^{-1} = \tfrac15\begin{bmatrix} 2 & -1\\ -1 & 3\end{bmatrix}$. Start at $x_0 = (1, 0)$ with $x_0^TPx_0 = 3$, $\beta_0 = 1$: $P^{-1}x_0 = (0.4, -0.2)$ and $x_0^TP^{-1}x_0 = 0.4$, so $x_1 = (1, -0.5)$ with $x_1^TPx_1 = 3 - 1 + 0.5 = 2.5$. The next steps give $x_2 = (0.75, -0.75)$ with value $1.6875$, then $x_3 = (0.6071, -0.8095)$ with value $1.4335$, and $x_7 = (0.5274, -0.8496)$ with value $1.38199$, approaching the eigenvector $(0.5257, -0.8507)$ and the value $\lambda_{\min} = 1.38197$. The norms $\|x_k\|$ are $1,\ 1.118,\ 1.061,\ 1.012,\ldots$: every iterate is feasible ($\|x_k\| \ge 1$), and after the first step the norm decreases towards $1$.
>
> A start with a tiny norm is also fine: $x_0 = (0.2, 0)$ is infeasible ($\|x_0\| < 1$), but $\beta_0 = 0.52$ and the first step lands at $x_1 = (2.6, -1.3)$ (feasible, value $16.9$), and then the method descends: $x_2 = (1.2115, -1.2115)$ with $4.403$, $x_3 = (0.6961, -0.9281)$ with $1.884$.

<!-- visual:i14-2 -->

The interactive lets you drag the starting point and watch the iterates $x_k$ (which move along the half-plane boundaries $x_k^Tx = \beta_k$) converge to the minimum-eigenvalue direction. Notice that the ellipse level sets of $x^TPx$ shrink while the iterates stay outside the unit disk.

**Limitations.** Inverse iteration cannot leave an eigenvector of another eigenvalue. If $x_0$ lies exactly along the eigenvector of a larger eigenvalue (say, $P = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ with $x_0 = (1, 1)$), then $x_{k+1}$ is a multiple of $x_k$ forever, and the iterates converge to $(1, 1)/\sqrt2$ with value $3$ instead of $\lambda_{\min} = 1$. This fixed point is *unstable* in floating point and under any perturbation, because the relative weight of the $\lambda_{\min}$ component grows by the factor $\lambda_2/\lambda_1 = 3$ every step, but it is a KKT point, and it shows what "local method" means.

### Exercise 9.2 of the problem set: circle packing

Place $N$ points $x_i \in \mathbf{R}^2$ in the unit box $0 \preceq x_i \preceq \mathbf 1$ to maximise the minimum pairwise distance $D$: maximise $D$ subject to $\|x_i - x_j\|_2 \ge D$ for $i \ne j$. The constraints $D - \|x_i - x_j\|_2 \le 0$ are DC with $f = D$ and $g = \|x_i - x_j\|_2$ (convex). Linearising $g$ at the current points, with $u_{ij} = (x_i^{(k)} - x_j^{(k)})/\|x_i^{(k)} - x_j^{(k)}\|_2$ (a unit vector, the gradient of the norm, which requires $x_i^{(k)} \ne x_j^{(k)}$, explaining why the exercise demands distinct starting points):

$$
D \le \|x_i^{(k)} - x_j^{(k)}\|_2 + u_{ij}^T\big((x_i - x_j) - (x_i^{(k)} - x_j^{(k)})\big) = u_{ij}^T(x_i - x_j),
$$

since $u_{ij}^T(x_i^{(k)} - x_j^{(k)}) = \|x_i^{(k)} - x_j^{(k)}\|_2$. Each step is therefore a **linear program** in $(x_1, \ldots, x_N, D)$: maximise $D$ subject to $u_{ij}^T(x_i - x_j) \ge D$ and the box. By Theorem 14.5, $D$ never decreases and every iterate is feasible. Exercise 14.13 derives the area upper bound of the problem set and Exercise 14.14 runs one LP step by hand.

### Exercise 9.3 of the problem set: trajectory avoidance

Vehicles $i = 1, \ldots, N$ move along trajectories $p_i(t) \in \mathbf{R}^n$, $t = 1, \ldots, T$ with fixed start and end points, and the cost $J = \sum_i\sum_{t=1}^{T-1}\|p_i(t+1) - p_i(t)\|_2^2$ is convex quadratic. Without further constraints the optimum is straight-line motion at uniform speed. The avoidance constraints $\|p_i(t) - p_j(t)\|_2 \ge D$ for $i \ne j$ and $t = 2, \ldots, T-1$ are nonconvex, but each is DC in the form $D - \|p_i(t) - p_j(t)\|_2 \le 0$, and CCP linearises the norm at the previous trajectory exactly as in circle packing. Every subproblem is a convex QP with linear constraints $u_{ij}(t)^T(p_i(t) - p_j(t)) \ge D$. Because the convexified feasible set lies inside the true one, **the avoidance constraints hold after the first iteration** (this is the check the problem set asks you to verify numerically), provided the starting trajectories have $p_i(t) \ne p_j(t)$ so the unit vectors are defined; and the cost never increases afterwards. The problem set supplies data and plotting code in files that are not part of our retained text, so we give no numerical results for it; Exercise 14.12 proves the feasibility claim.

## 14.10 Alternating convex optimization

### The method

Sometimes the problem is not convex jointly in all variables, but becomes convex when some of the variables are held fixed. Let the variable be $x = (x_1, \ldots, x_n)$, and let $I_1, \ldots, I_k \subset \{1, \ldots, n\}$ be index subsets that together cover all indices. Suppose that, for each $j$, the problem is convex in the variables $x_i$, $i \in I_j$, when the others are fixed. **Alternating convex optimization** cycles through $j$, each time optimising over the block $I_j$ with everything else held fixed. The special case with two blocks, $x = (u, v)$, convex in $u$ for fixed $v$ and convex in $v$ for fixed $u$, is called **bi-convex**. A bi-convex problem need not be jointly convex: the function $uv$ is linear in $u$ and linear in $v$, yet its Hessian $\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ has eigenvalues $\pm1$.

> **Proposition 14.6 (alternating minimisation never increases the objective)**
>
> Let $F(u, v)$ be the objective, and suppose each block update is solved to optimality. Then $F(u^{(k+1)}, v^{(k)}) \le F(u^{(k)}, v^{(k)})$ and $F(u^{(k+1)}, v^{(k+1)}) \le F(u^{(k+1)}, v^{(k)})$. So the sequence $F(u^{(k)}, v^{(k)})$ is non-increasing, and if $F$ is bounded below it converges.

**Proof.** $u^{(k+1)}$ minimises $F(\cdot, v^{(k)})$ and $u^{(k)}$ is a candidate for that minimisation, so $F(u^{(k+1)}, v^{(k)}) \le F(u^{(k)}, v^{(k)})$. The same argument applies to the $v$ update. A non-increasing sequence that is bounded below converges. ∎

Convergence of the *value* says nothing about where the iterates go, or whether the limit is a minimiser of anything; Section 14.10's warning below gives a precise example.

### Nonnegative matrix factorisation

Given $A \in \mathbf{R}^{m\times n}$ and a rank $k$, the NMF problem is

$$
\text{minimize } \|A - XY\|_F \quad \text{subject to } X_{ij} \ge 0,\ Y_{ij} \ge 0,
$$

with variables $X \in \mathbf{R}^{m\times k}$ and $Y \in \mathbf{R}^{k\times n}$, where $\|\cdot\|_F$ is the Frobenius norm (the square root of the sum of squared entries). It is difficult except in special cases, for example $k = 1$ (the slide's own example). The problem is bi-convex: for fixed $Y$, the map $X \mapsto A - XY$ is linear, so the objective is convex in $X$, and the constraints are convex; similarly in $Y$. The alternating scheme solves a convex quadratic program to optimise over $X$, then over $Y$, then over $X$, and so on. Each QP also *decouples*. Write $a_r \in \mathbf{R}^n$ for the $r$-th row of $A$ and $x_r \in \mathbf{R}^k$ for the $r$-th row of $X$, both as column vectors; the $r$-th row of $XY$ is then $(Y^Tx_r)^T$. So $x_r$ solves $\min_{x_r \ge 0}\|a_r - Y^Tx_r\|_2^2$ (a nonnegative least-squares problem) independently of the other rows, and likewise each column of $Y$.

The slide plots the convergence of $\|A - XY\|_F$ from five starting points for $m = n = 50$, $k = 5$ (both axes run from 0 to 30: iterations and objective). Our copy of the plot does not let us read off individual curve values, so we quote none. The general pattern is the one proved below: each run decreases monotonically, and alternating minimisation gives a good answer cheaply, not a certified optimal one; different starts may land at different local solutions.

> **Worked example 14.14: $k = 1$ factorisation by alternating least squares**
>
> Let $A = \begin{bmatrix} 4 & 1\\ 2 & 3\\ 0 & 5\end{bmatrix}$, and write $X = x \in \mathbf{R}^{3}$ (a column) and $Y = y^T$ with $y \in \mathbf{R}^2$. For fixed $y$, minimising $\|A - xy^T\|_F^2$ over $x$: with $a_r \in \mathbf{R}^2$ the $r$-th row of $A$ (as a column vector) and $x_r$ the $r$-th entry of $x$, row $r$ contributes $\|a_r - x_ry\|_2^2$, minimised at $x_r = a_r^Ty/(y^Ty)$ (the projection coefficient), which is nonnegative here because $A$ and $y$ are nonnegative, so the constraint $x \ge 0$ is inactive. In vector form $x = Ay/(y^Ty)$, and symmetrically $y = A^Tx/(x^Tx)$.
>
> Start with $y = (1, 1)$. Then $Ay = (5, 5, 5)$ and $y^Ty = 2$, so $x = (2.5, 2.5, 2.5)$. Next $A^Tx = (4\cdot 2.5 + 2\cdot 2.5,\ 2.5 + 7.5 + 12.5) = (15, 22.5)$ and $x^Tx = 18.75$, so $y = (0.8, 1.2)$. The residual $A - xy^T = \begin{bmatrix} 2 & -2\\ 0 & 0\\ -2 & 2\end{bmatrix}$ has $\|\cdot\|_F = \sqrt{16} = 4$.
>
> Second sweep: $Ay = (4.4, 5.2, 6)$ and $y^Ty = 2.08$, so $x = (2.1154, 2.5, 2.8846)$; $A^Tx = (13.4615, 24.0385)$ and $x^Tx = 19.0459$, so $y = (0.7068, 1.2621)$, and the error is $3.8917$. The errors for the first six sweeps are $4.0,\ 3.8917,\ 3.8756,\ 3.8734,\ 3.8730,\ 3.8730$ (rounded). The singular values of $A$ are $\sqrt{40} = 6.3246$ and $\sqrt{15} = 3.8730$, and the best rank-one approximation has error $\sigma_2 = 3.8730$ (Eckart–Young), so the iteration converges to the global optimum here.

Why was it global? The step $x = Ay/(y^Ty)$, $y = A^Tx/(x^Tx)$ is the *power iteration* on $A^TA$ in disguise: substituting, $y^{\mathrm{new}} = A^TAy/\|Ay\|^2\cdot(y^Ty)$, a multiple of $A^TAy$. Power iteration converges to the top eigenvector of $A^TA$, here $(1, 2)/\sqrt5$ (eigenvalue $40$, check: $A^TA = \begin{bmatrix} 20 & 10\\ 10 & 35\end{bmatrix}$ applied to $(1, 2)$ gives $(40, 80) = 40(1, 2)$; this is consistent with $y \to (0.65, 1.29)$, a multiple of $(1, 2)$ up to the scale factor). This is a special structure ($k = 1$, nonnegative data); it is not what happens for $k \ge 2$.

> **Warning (beyond the course): alternating minimisation can stall at non-optimal points**
>
> Take the *convex* but nonsmooth function $F(u, v) = |u + v| + 3|u - v|$ and the point $(1, 1)$, where $F = 2$. For fixed $v = 1$, $F(u, 1) = |u + 1| + 3|u - 1|$ equals $4 - 2u$ for $-1 \le u \le 1$ and $4u - 2$ for $u \ge 1$, minimised at $u = 1$ with value $2$. By symmetry $v = 1$ is also optimal for fixed $u = 1$. So $(1, 1)$ is a fixed point of alternating minimisation, yet $F(0, 0) = 0 < 2$. The kink of the absolute values blocks every one-block move even though a joint move along the diagonal is a descent direction.
>
> For *smooth* jointly-convex $F$ without constraints this cannot happen (at a fixed point both partial gradients vanish, so $\nabla F = 0$ and the point is a global minimiser); but for smooth nonconvex bi-convex $F$ one can still stall at a saddle, e.g. $F(u, v) = (1 - uv)^2$ started at $u = v = 0$: for $v = 0$ the function $F(u, 0) = 1$ is constant in $u$, so every $u$, in particular $u = 0$, is a minimiser, and a solver that returns $u = 0$ (and likewise $v = 0$) never moves. The point $(0, 0)$ has $\nabla F = 0$ and Hessian $\begin{bmatrix} 0 & -2\\ -2 & 0\end{bmatrix}$, which is indefinite: a saddle with $F = 1$, while $F = 0$ on the curve $uv = 1$.

<!-- visual:f14-3 -->

The figure shows the contour lines of $F(u, v) = |u + v| + 3|u - v|$, the point $(1, 1)$ with its two coordinate slices (each minimised at the point) and the diagonal down to $F(0, 0) = 0$. Notice that the contours are parallelograms with corners on the diagonal: a coordinate move, which is axis-parallel, cannot follow the valley.

> **Key idea: what alternating convex optimization does and does not give**
>
> It gives a monotone decrease of the objective at the cost of one convex solve per block, with convergence of the objective values. It does not give global optimality, uniqueness of the limit, or (without smoothness assumptions) even stationarity. The remedy is the same as for SCP: start from several initial points and keep the best.

## 14.11 Exercises

1. **(Concept)** True or false, with a reason or a counterexample. (a) Every iterate of SCP with an exact-penalty merit function is feasible. (b) For a nonconvex quadratic with the model built from the PSD part of the Hessian, a trust region is necessary for the objective to decrease. (c) If SCP stops at a point where the trust region is inactive and the models are first-order accurate, the stopping point satisfies the KKT conditions of the original problem. (d) Reducing $\rho$ at every iteration always leads to a better final objective value.
2. **(Computation)** Let $h(x) = x_1^2 + x_1x_2$ and $x^{(k)} = (1.2, 1.1)$. Compute the Taylor and the quasi-linearised affine models (using $h(x) = (\tfrac12 Px)^Tx$ with $P = \begin{bmatrix} 2 & 1\\ 1 & 0\end{bmatrix}$), and compare their errors at $x = (1.3, 1.1)$.
3. **(Computation)** For $P = \begin{bmatrix} 1 & 2\\ 2 & 1\end{bmatrix}$ compute $P_+$ and $P_- = P_+ - P$. For the quadratic $f(x) = \tfrac12 x^TPx$ and the model at $x^{(k)}$ built with $P_+$, compute the gap $\hat f(x) - f(x)$ at $x - x^{(k)} = (1, -1)$ and at $x - x^{(k)} = (1, 0)$.
4. **(Computation)** (Quadratic trust region.) Let $g = (1, 1)$, $H = \mathrm{diag}(-1, 1)$, $P = I$ and $\rho = 1$. Find $\lambda \ge 0$ and a step $s$ satisfying the conditions of Proposition 14.2, and the optimal model value $g^Ts + \tfrac12 s^THs$.
5. **(Computation)** In an SCP iteration with $\alpha = 0.1$, $\beta^{\mathrm{succ}} = 1.1$, $\beta^{\mathrm{fail}} = 0.5$, $\rho^{(k)} = 0.2$, $\phi(x^{(k)}) = 10$ and $\hat\phi(\tilde x) = 6$, decide the outcome (new point and radius) for $\phi(\tilde x) = 8.5$, $\phi(\tilde x) = 9.8$ and $\phi(\tilde x) = 10.7$.
6. **(Computation)** For the circle problem of Section 14.6 ($\lambda = 2$), take $x^{(k)} = (0.6, 0.8)$ on the circle and find the SCP solution $\tilde x$ and the accept or reject decision for $\rho = 0.2$, $0.1$ and $0.05$ (with $\alpha = 0.1$).
7. **(Proof/computation)** For the problem "minimise $(x - 3)^2$ subject to $x \le 1$", find the optimal Lagrange multiplier and show that the penalty function $\phi(x) = (x - 3)^2 + \lambda\max(x - 1, 0)$ has the constrained solution as its minimiser exactly when $\lambda \ge 4$. Give the minimiser for $\lambda = 3$.
8. **(Computation)** For $\min x_1x_2$ subject to $\|x\|_\infty \le 1$ (that is, $P = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$, $q = 0$) find the optimal value and the best Lagrange dual bound. Is there a duality gap?
9. **(Proof)** For the two-link arm, prove $\det M(\theta) = m_2l_1^2l_2^2(m_1 + m_2\sin^2(\theta_1 - \theta_2))$, and evaluate it for $m_1 = 1$, $m_2 = 5$, $l_1 = l_2 = 1$, $\theta = (0.5, 1)$. Explain in one sentence why the quasi-linearised discretised dynamics are affine in $(\theta, \tau)$.
10. **(Computation)** Gauss–Newton for the sign retrieval problem with $n = 1$: $a_1 = 1$, $a_2 = 2$, $x^\star = 1$, $b = (1, 4)$, $h = \|\cdot\|_2^2$. Starting at $x^{(0)} = 2$, compute $x^{(1)}$ and $x^{(2)}$.
11. **(Proof)** For $f = h\circ c$ with $h$ convex and differentiable and $c$ smooth, show that $\hat f_x(x) = f(x)$ and $\nabla\hat f_x(x) = \nabla f(x)$. Verify on $h(z) = z^2$, $c(x) = x^2 - 4$ at $x = 3$.
12. **(Proof)** Show that the linearised avoidance constraint $u^T(p_i(t) - p_j(t)) \ge D$, with $u$ a unit vector, implies $\|p_i(t) - p_j(t)\|_2 \ge D$. Check with $u = (0.6, 0.8)$, $D = 4$ and $p_i - p_j = (2.5, 3.2)$.
13. **(Proof/application)** Derive the area bound of Exercise 9.2(a) and evaluate it for $N = 2$ and $N = 11$.
14. **(Application)** Carry out one CCP (LP) step of circle packing for $N = 2$ from $x_1 = (0.2, 0.1)$, $x_2 = (0.5, 0.4)$, and decide whether the result is a fixed point.
15. **(Proof)** Prove $\frac{d}{dt}\log\det(\Sigma + t\Delta)\big|_{t=0} = \mathrm{Tr}(\Sigma^{-1}\Delta)$ for $\Sigma \succ 0$ symmetric and $\Delta$ symmetric, and check it for $\Sigma = \mathrm{diag}(2, 1)$ and $\Delta = \begin{bmatrix} 1 & 0.5\\ 0.5 & 2\end{bmatrix}$.
16. **(Concept/proof)** Prove that the objective is non-increasing along alternating minimisation, and verify that $(1, 1)$ is a fixed point for $F(u, v) = |u + v| + 3|u - v|$ although $F(0, 0) < F(1, 1)$.
17. **(Application)** NMF with $k = 1$ for $A = \begin{bmatrix} 2 & 0\\ 1 & 1\end{bmatrix}$: starting from $y = (1, 1)$, perform two sweeps of alternating least squares and compare the error with $\sigma_2(A)$.

### Solutions

> **Solution 14.1**
>
> (a) False. Penalty-based SCP may travel through infeasible points (Section 14.6: the iterates are off the circle until the end). Only CCP, started feasible, keeps feasibility (Theorem 14.5).
>
> (b) False. For a quadratic, $\hat f - f = \tfrac12 d^TH_-d \ge 0$ (Proposition 14.1), so $\hat f$ majorises $f$ and the model's decrease is a lower bound on the true decrease for any step, however large.
>
> (c) True, under the usual constraint qualification: KKT conditions involve only values and gradients at the point, which first-order accurate models reproduce (Section 14.2). It says nothing about whether the point is a minimum.
>
> (d) False. A small radius slows progress. In the instance of Worked example 14.5 from $x^{(0)} = (-0.2, -0.3)$ the objective after three steps is $-0.853$ with $\rho = 0.2$ but $-3.490$ with $\rho = 0.5$. If $\rho$ is halved at every iteration, starting from $\rho^{(0)} = 0.5$, the total movement of each coordinate is at most $0.5(1 + \tfrac12 + \tfrac14 + \cdots) = 1$, so the iterates can never travel the distance $1.3$ in $x_2$ needed to reach the global minimiser $(-1, 1)$.

> **Solution 14.2**
>
> $h(x) = x_1^2 + x_1x_2 = \tfrac12x^TPx$ with $P = \begin{bmatrix} 2 & 1\\ 1 & 0\end{bmatrix}$ (check: $\tfrac12(2x_1^2 + 2x_1x_2) = x_1^2 + x_1x_2$). At $x^{(k)}$: $h = 1.44 + 1.32 = 2.76$, $Px^{(k)} = (2.4 + 1.1, 1.2) = (3.5, 1.2)$.
>
> Taylor: $\hat h_{\mathrm{tay}}(x) = 2.76 + 3.5(x_1 - 1.2) + 1.2(x_2 - 1.1)$. At $x = (1.3, 1.1)$: $2.76 + 0.35 = 3.11$.
>
> Quasi-linear: $\hat h_{\mathrm{ql}}(x) = (\tfrac12Px^{(k)})^Tx = (1.75, 0.6)^Tx$. At $x^{(k)}$: $2.1 + 0.66 = 2.76$ (exact). At $x = (1.3, 1.1)$: $2.275 + 0.66 = 2.935$.
>
> True value: $h(1.3, 1.1) = 1.69 + 1.43 = 3.12$. Errors: Taylor $0.01$, quasi-linear $0.185$. The Taylor model is first-order accurate (error of order $\|d\|^2$); the quasi-linear one has the wrong gradient $(1.75, 0.6)$ versus $(3.5, 1.2)$, exactly half of it.

> **Solution 14.3**
>
> $P$ has eigenvalues $3$ (eigenvector $(1, 1)/\sqrt2$) and $-1$ (eigenvector $(1, -1)/\sqrt2$): indeed $P(1, 1) = (3, 3)$ and $P(1, -1) = (-1, 1) = -1\cdot(1, -1)$. So $P_+ = 3\cdot\tfrac12\begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix} = \begin{bmatrix} 1.5 & 1.5\\ 1.5 & 1.5\end{bmatrix}$ and $P_- = P_+ - P = \begin{bmatrix} 0.5 & -0.5\\ -0.5 & 0.5\end{bmatrix} = 1\cdot\tfrac12\begin{bmatrix} 1 & -1\\ -1 & 1\end{bmatrix}$.
>
> The gap is $\tfrac12 d^TP_-d$. For $d = (1, -1)$: $P_-d = (1, -1)$, $d^TP_-d = 2$, gap $= 1$. For $d = (1, 0)$: $d^TP_-d = 0.5$, gap $= 0.25$. Both are nonnegative, and largest along the direction of the negative eigenvalue, the direction in which $f$ is concave.

> **Solution 14.4**
>
> The condition $(H + \lambda I)s = -g$ gives $s_1 = -1/(\lambda - 1)$ and $s_2 = -1/(\lambda + 1)$. The matrix $H + \lambda I = \mathrm{diag}(\lambda - 1, \lambda + 1)$ is PSD if $\lambda \ge 1$. The unconstrained model has no minimiser ($H$ is not PSD), so expect the constraint to be active: $s_1^2 + s_2^2 = 1$, i.e. $(\lambda - 1)^{-2} + (\lambda + 1)^{-2} = 1$. Multiplying by $(\lambda^2 - 1)^2$: $(\lambda + 1)^2 + (\lambda - 1)^2 = (\lambda^2 - 1)^2$, i.e. $2\lambda^2 + 2 = \lambda^4 - 2\lambda^2 + 1$, so $\lambda^4 - 4\lambda^2 - 1 = 0$ and $\lambda^2 = 2 + \sqrt5$, $\lambda = 2.0582 > 1$.
>
> Then $s = (-1/1.0582, -1/3.0582) = (-0.9450, -0.3270)$, with $\|s\|^2 = 0.8930 + 0.1069 = 1.0000$. All conditions of Proposition 14.2 hold, so $s$ is globally optimal. The value is $g^Ts + \tfrac12s^THs = -1.2720 + \tfrac12(-0.8930 + 0.1069) = -1.2720 - 0.3931 = -1.6651$. Check against a boundary point, e.g. $s = (-1, 0)$: $-1 - 0.5 = -1.5$, which is larger, as it must be.

> **Solution 14.5**
>
> $\hat\delta = 10 - 6 = 4$, so the threshold is $\alpha\hat\delta = 0.4$.
>
> $\phi(\tilde x) = 8.5$: $\delta = 1.5 \ge 0.4$, accept; $x^{(k+1)} = \tilde x$, $\rho^{(k+1)} = 1.1\cdot0.2 = 0.22$.
>
> $\phi(\tilde x) = 9.8$: $\delta = 0.2 < 0.4$, reject; $x^{(k+1)} = x^{(k)}$, $\rho^{(k+1)} = 0.5\cdot0.2 = 0.1$.
>
> $\phi(\tilde x) = 10.7$: $\delta = -0.7 < 0.4$, reject (the step made the true merit function worse); same outcome, $\rho^{(k+1)} = 0.1$.

> **Solution 14.6**
>
> At $x^{(k)} = (0.6, 0.8)$: $h = 0$, $\phi = 1.4$, $2x^{(k)} = (1.2, 1.6)$, so $\hat h(x) = 1.2d_1 + 1.6d_2$ for $d = x - x^{(k)}$, and $\hat\phi = 1.4 + d_1 + d_2 + 2|1.2d_1 + 1.6d_2|$.
>
> *Claim:* the minimiser over $|d_i| \le \rho$ is $d^\star = (-\rho, 0.75\rho)$ (which has $\hat h = -1.2\rho + 1.2\rho = 0$). Proof by directional derivatives: at $d^\star$ the coordinate $d_1$ sits at its lower bound while $d_2 = 0.75\rho < \rho$ is interior, so feasible directions $e$ have $e_1 \ge 0$ and $e_2$ free. For $\kappa = -1/1.6$ (so $|\kappa| \le 2$), $e_1 + e_2 + 2|1.2e_1 + 1.6e_2| \ge e_1 + e_2 + \kappa(1.2e_1 + 1.6e_2) = (1 - 0.75)e_1 + 0\cdot e_2 = 0.25e_1 \ge 0$. By convexity this local optimality is global.
>
> At $d^\star$ we have $d_1 + d_2 = -0.25\rho$, so $\hat\phi(\tilde x) = 1.4 - 0.25\rho$ and $\hat\delta = 0.25\rho$. The true constraint value is $h(\tilde x) = \|d^\star\|_2^2 = 1.5625\rho^2$ (the model error is the squared step, Section 14.6), so $\phi(\tilde x) = 1.4 - 0.25\rho + 2\cdot1.5625\rho^2$.
>
> $\rho = 0.2$: $\tilde x = (0.4, 0.95)$; $h(\tilde x) = 0.16 + 0.9025 - 1 = 0.0625$, $\phi = 1.35 + 0.125 = 1.475$; $\hat\delta = 0.05$, $\delta = 1.4 - 1.475 = -0.075 < 0.1\cdot0.05 = 0.005$: reject.
>
> $\rho = 0.1$: $\tilde x = (0.5, 0.875)$; $h = 0.25 + 0.765625 - 1 = 0.015625$, $\phi = 1.375 + 0.03125 = 1.40625$; $\delta = -0.00625 < 0.0025$: reject.
>
> $\rho = 0.05$: $\tilde x = (0.55, 0.8375)$; $h = 0.3025 + 0.70140625 - 1 = 0.00390625$, $\phi = 1.3875 + 0.0078125 = 1.3953125$; $\hat\delta = 0.0125$, $\delta = 0.0046875 \ge 0.00125$: accept. (The three constraint values $0.0625$, $0.015625$, $0.00390625$ are $1.5625\rho^2$, as predicted: halving $\rho$ divides the model error by four, so the penalty term shrinks faster than the predicted gain $0.25\rho$.)

> **Solution 14.7**
>
> The constrained solution is $x = 1$ (the unconstrained minimiser $3$ is infeasible). Stationarity of the Lagrangian $(x - 3)^2 + \mu(x - 1)$ at $x = 1$: $2(1 - 3) + \mu = 0$, so $\mu = 4$.
>
> For $\phi$: on $x < 1$, $\phi' = 2(x - 3) < 0$, so $\phi$ decreases up to $x = 1$. On $x > 1$, $\phi' = 2(x - 3) + \lambda = 2x - 6 + \lambda$, which is $\ge 0$ at $x = 1^+$ iff $-4 + \lambda \ge 0$, i.e. $\lambda \ge 4$; then $\phi$ is increasing beyond $1$ (it is convex) and $x = 1$ is the minimiser. If $\lambda < 4$, $\phi$ still decreases just right of $1$, so the minimiser is infeasible.
>
> For $\lambda = 3$: $\phi' = 2x - 3 = 0$ at $x = 1.5$, with $\phi(1.5) = 2.25 + 1.5 = 3.75 < \phi(1) = 4$. The minimiser $1.5$ violates the constraint.

> **Solution 14.8**
>
> On the box, $x_1x_2 \ge -1$ with equality at $(1, -1)$ and $(-1, 1)$, so $p^\star = -1$. Since $q = 0$, the Lagrangian is $L(x, \lambda) = \tfrac12 x^TMx - \mathbf 1^T\lambda$ with $M = P + 2\,\mathrm{diag}(\lambda) = \begin{bmatrix} 2\lambda_1 & 1\\ 1 & 2\lambda_2\end{bmatrix}$. Its infimum over $x$ is $-\mathbf 1^T\lambda$ when $M \succeq 0$ (the quadratic term is then $\ge 0$ and vanishes at $x = 0$) and $-\infty$ otherwise. So $g(\lambda) = -\mathbf{1}^T\lambda$ on the set where $M \succeq 0$, i.e. $\lambda_1, \lambda_2 \ge 0$ and $4\lambda_1\lambda_2 \ge 1$. (Here, because $q = 0$, the dual function is finite even on the boundary where $M$ is singular; the slide's formula with $M^{-1}$ needs $M \succ 0$ only because it is written with an inverse.) By the arithmetic–geometric mean inequality $\lambda_1 + \lambda_2 \ge 2\sqrt{\lambda_1\lambda_2} \ge 1$, so $g(\lambda) \le -1$ on this set, with equality at $\lambda = (\tfrac12, \tfrac12)$, where $M = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix} \succeq 0$ is singular. The best bound is $-1$, attained at $\lambda = (\tfrac12, \tfrac12)$ (if one insists on the slide's strict condition $M \succ 0$, it is approached but not attained: $g\big((\tfrac12 + \varepsilon)\mathbf 1\big) = -1 - 2\varepsilon$). It equals $p^\star$: no duality gap, although the problem is nonconvex. Example values: $\lambda = (1, 1)$ gives $-2$; $\lambda = (0.6, 0.6)$ gives $-1.2$.

> **Solution 14.9**
>
> $\det M = (m_1 + m_2)l_1^2\cdot m_2l_2^2 - \big(m_2l_1l_2\cos(\theta_1 - \theta_2)\big)^2 = m_2l_1^2l_2^2\big[(m_1 + m_2) - m_2\cos^2(\theta_1 - \theta_2)\big]$, and $(m_1 + m_2) - m_2\cos^2 = m_1 + m_2(1 - \cos^2) = m_1 + m_2\sin^2$. So $\det M = m_2l_1^2l_2^2(m_1 + m_2\sin^2(\theta_1 - \theta_2)) \ge m_1m_2l_1^2l_2^2 > 0$.
>
> At $\theta = (0.5, 1)$: $\theta_1 - \theta_2 = -0.5$, $\sin^2 0.5 = 0.22985$, so $\det M = 5(1 + 5\cdot0.22985) = 5\cdot2.14924 = 10.746$. Cross-check from the entries: $30 - 25\cos^2(0.5) = 30 - 25\cdot0.77015 = 10.746$.
>
> Affine: after freezing $M$ and $W$ at the current iterate, they are constant matrices, and the remaining dependence on the unknowns is through the finite differences $\theta_{i+1} - 2\theta_i + \theta_{i-1}$ and $\theta_{i+1} - \theta_{i-1}$ and through $\tau_i$, all linear.

> **Solution 14.10**
>
> $c(x) = (x^2 - 1,\ 4x^2 - 4)$ and $J(x) = (2x,\ 8x)^T$ (since $a_1 = 1$, $a_2 = 2$: $c_i = a_i^2x^2 - b_i$ and $J_i = 2a_i^2x$). The Gauss–Newton step minimises $\|c + Jd\|_2^2$, so $d = -J^Tc/(J^TJ)$.
>
> At $x = 2$: $c = (3, 12)$, $J = (4, 16)$, $J^Tc = 12 + 192 = 204$, $J^TJ = 16 + 256 = 272$, so $d = -0.75$ and $x^{(1)} = 1.25$.
>
> At $x = 1.25$: $c = (0.5625, 2.25)$, $J = (2.5, 10)$, $J^Tc = 1.40625 + 22.5 = 23.90625$, $J^TJ = 6.25 + 100 = 106.25$, so $d = -0.225$ and $x^{(2)} = 1.025$. The distances to $x^\star = 1$ are $1,\ 0.25,\ 0.025$: the error shrinks by a factor of four and then by a factor of ten.

> **Solution 14.11**
>
> $\hat f_x(y) = h(c(x) + J(x)(y - x))$, so $\hat f_x(x) = h(c(x)) = f(x)$. By the chain rule $\nabla_y\hat f_x(y) = J(x)^T\nabla h(c(x) + J(x)(y - x))$, which at $y = x$ is $J(x)^T\nabla h(c(x))$. And $\nabla f(x) = \nabla(h\circ c)(x) = J(x)^T\nabla h(c(x))$ by the chain rule. They agree. Consequently a fixed point of the prox-linear iteration (a minimiser of the model at its own base point, when the minimum over $C$ is attained in the interior) has $\nabla\hat f_x(x) = 0$, hence $\nabla f(x) = 0$.
>
> Check: $h(z) = z^2$, $c(x) = x^2 - 4$, $x = 3$: $f(x) = (x^2 - 4)^2$, $f'(3) = 2(5)(6) = 60$. The model is $(5 + 6s)^2$, whose derivative in $s$ at $s = 0$ is $2\cdot5\cdot6 = 60$. ✓.

> **Solution 14.12**
>
> By the Cauchy–Schwarz inequality, $u^Ta \le \|u\|_2\|a\|_2 = \|a\|_2$ for a unit vector $u$ and any $a$. Take $a = p_i(t) - p_j(t)$: $\|a\|_2 \ge u^Ta \ge D$. So the linearised constraint implies the true one: the convexified feasible set lies inside the true feasible set, which is the reason the avoidance constraints hold from the first iteration on.
>
> Check: $u^Ta = 0.6\cdot2.5 + 0.8\cdot3.2 = 1.5 + 2.56 = 4.06 \ge 4$, and $\|a\|_2 = \sqrt{6.25 + 10.24} = \sqrt{16.49} = 4.0608 \ge 4.06$. ✓ (The gap $4.0608 - 4.06$ is small because $a$ is almost parallel to $u$.)

> **Solution 14.13**
>
> For a feasible point the $N$ disks of diameter $D$ centred at the $x_i$ overlap at most on boundaries (the centres are at least $D$ apart) and lie in the box $[-D/2, 1 + D/2]^2$ of side $1 + D$. Disk area is $\pi(D/2)^2 = \pi D^2/4$, so $N\pi D^2/4 \le (1 + D)^2$. Taking square roots, $\tfrac{\sqrt{N\pi}}{2}D \le 1 + D$, so $D\big(\tfrac{\sqrt{N\pi}}{2} - 1\big) \le 1$. If $\sqrt{N\pi}/2 > 1$ (true for $N \ge 2$) this gives $D \le \bar D = 1\big/\big(\tfrac{\sqrt{N\pi}}{2} - 1\big)$.
>
> $N = 2$: $\sqrt{2\pi}/2 = 1.2533$, $\bar D = 3.948$, which is useless (two points in the unit box are at most $\sqrt2 = 1.414$ apart). $N = 11$: $\sqrt{11\pi}/2 = 2.9393$, $\bar D = 1/1.9393 \approx 0.5157$. Any packing found by SCP for $N = 11$ must have $D \le 0.5157$.

> **Solution 14.14**
>
> $x_1 - x_2 = (-0.3, -0.3)$, norm $0.4243$, so $u = (-1, -1)/\sqrt2$. The LP is: maximise $D$ subject to $u^T(x_1 - x_2) \ge D$, $0 \preceq x_i \preceq \mathbf 1$. Now $u^T(x_1 - x_2) = \big((x_2)_1 - (x_1)_1 + (x_2)_2 - (x_1)_2\big)/\sqrt2$, maximised by putting $x_2 = (1, 1)$ and $x_1 = (0, 0)$, which gives $D = 2/\sqrt2 = \sqrt2 = 1.4142$. The diagonal is the largest possible distance in the box, so this is the global optimum. At the new point $u = (-1, -1)/\sqrt2$ again, so the LP returns the same solution: a fixed point. The distance went from $0.4243$ to $1.4142$ in one step.

> **Solution 14.15**
>
> Since $\Sigma \succ 0$, it has a symmetric square root $\Sigma^{1/2}$, and $\Sigma + t\Delta = \Sigma^{1/2}(I + tB)\Sigma^{1/2}$ with $B = \Sigma^{-1/2}\Delta\Sigma^{-1/2}$ symmetric. So $\det(\Sigma + t\Delta) = \det\Sigma\cdot\det(I + tB) = \det\Sigma\prod_i(1 + t\mu_i)$, where $\mu_i$ are the eigenvalues of $B$. For $|t|$ small, $1 + t\mu_i > 0$ and $\log\det(\Sigma + t\Delta) = \log\det\Sigma + \sum_i\log(1 + t\mu_i)$. Differentiating at $t = 0$: $\sum_i\mu_i = \mathrm{Tr}(B) = \mathrm{Tr}(\Sigma^{-1/2}\Delta\Sigma^{-1/2}) = \mathrm{Tr}(\Sigma^{-1}\Delta)$ by the cyclic property of the trace.
>
> Check: $\Sigma^{-1} = \mathrm{diag}(0.5, 1)$, so $\mathrm{Tr}(\Sigma^{-1}\Delta) = 0.5\cdot1 + 1\cdot2 = 2.5$. Directly, $\det(\Sigma + t\Delta) = (2 + t)(1 + 2t) - 0.25t^2 = 2 + 5t + 1.75t^2$, and $\frac{d}{dt}\log(\cdot)$ at $0$ is $5/2 = 2.5$. ✓

> **Solution 14.16**
>
> Non-increase: Proposition 14.6: $u^{(k+1)}$ minimises $F(\cdot, v^{(k)})$, and $u^{(k)}$ is feasible for that problem, so $F(u^{(k+1)}, v^{(k)}) \le F(u^{(k)}, v^{(k)})$; then the same for $v$.
>
> For $F = |u + v| + 3|u - v|$: with $v = 1$, $F(u, 1) = |u + 1| + 3|u - 1|$. For $u \ge 1$ this is $u + 1 + 3u - 3 = 4u - 2$ (increasing, value $2$ at $u = 1$). For $-1 \le u \le 1$ it is $u + 1 + 3 - 3u = 4 - 2u$ (decreasing, value $2$ at $u = 1$). For $u \le -1$ it is $-u - 1 + 3 - 3u = 2 - 4u$ (decreasing as $u$ increases, value $6$ at $u = -1$). So the minimum over $u$ is at $u = 1$, value $2$. By the symmetry $F(u, v) = F(v, u)$ the same holds for $v$ with $u = 1$. Hence $(1, 1)$ is a fixed point, while $F(0, 0) = 0 < 2$.

> **Solution 14.17**
>
> For fixed $y$, $x = Ay/(y^Ty)$ (nonnegative here); for fixed $x$, $y = A^Tx/(x^Tx)$.
>
> Sweep 1: $y = (1, 1)$, $Ay = (2, 2)$, $y^Ty = 2$, so $x = (1, 1)$. Since $A^T = \begin{bmatrix} 2 & 1\\ 0 & 1\end{bmatrix}$, $A^Tx = (3, 1)$ and $x^Tx = 2$, giving $y = (1.5, 0.5)$. The residual is $A - xy^T = \begin{bmatrix} 0.5 & -0.5\\ -0.5 & 0.5\end{bmatrix}$ with $\|\cdot\|_F = 1$.
>
> Sweep 2: $Ay = (3, 2)$, $y^Ty = 2.5$, so $x = (1.2, 0.8)$. $A^Tx = (2.4 + 0.8, 0.8) = (3.2, 0.8)$, $x^Tx = 2.08$, so $y = (1.5385, 0.3846)$. The residual is $\begin{bmatrix} 0.1538 & -0.4615\\ -0.2308 & 0.6923\end{bmatrix}$, $\|\cdot\|_F^2 = 0.02367 + 0.21302 + 0.05325 + 0.47929 = 0.76923$, so $\|\cdot\|_F = 0.8771$.
>
> Singular values: $A^TA = \begin{bmatrix} 5 & 1\\ 1 & 1\end{bmatrix}$ has eigenvalues $3 \pm\sqrt5$, so $\sigma_2 = \sqrt{3 - \sqrt5} = 0.8740$. The error $0.8771$ is within $0.4\%$ of the best rank-one error, and it is falling towards it.

## 14.12 Summary

Convex optimization is global and fast; for nonconvex problems you usually keep only one of these properties. **Sequential convex programming** keeps speed: it solves a sequence of convex problems built from convex approximations (Taylor, convex part of the Hessian, particle fits, quasi-linearisation) over a trust region, uses an exact penalty to deal with infeasible subproblems and to judge progress, and adapts the trust-region radius by comparing actual with predicted decrease. It is a heuristic: results depend on the start, and the dual bound is the only certificate on offer. Three structured variants carry stronger guarantees:

- the **prox-linear** method for $f = h\circ c$ (Gauss–Newton and Levenberg–Marquardt as special cases) decreases $f$ by a quantified amount per step (Theorem 14.4) and drives the step to zero, so that every limit point of the iterates is stationary;
- the **convex-concave procedure** for difference-of-convex problems needs no trust region, preserves feasibility and decreases the objective monotonically (Theorem 14.5), and produces simple algorithms such as inverse iteration for the minimum eigenvalue and LP steps for circle packing;
- **alternating convex optimization** exploits block convexity, decreases the objective monotonically (Proposition 14.6), and can stall at non-optimal points.

What to remember:

- Always run from several starting points and keep the best; compute a dual or relaxation bound when you can.
- A model that majorises the true function (PSD-part model of a quadratic; CCP) needs no trust region; a model that does not, needs the penalty and the trust-region update.
- The exact penalty weight must exceed the optimal multipliers.
- A step that predicts decrease but delivers none means the radius is too large; shrink it.
- Fixed points of these methods are stationary points (KKT) and may be saddles or maxima.

## Sources

- Stanford EE364b, Convex Optimization II, course page: https://web.stanford.edu/class/ee364b/ . Lecture slides "Sequential Convex Programming" (EE364b lecture slides on SCP, alternating convex optimization and the convex-concave procedure; used throughout Sections 14.1–14.10, including the nonconvex QP example, the lower bound via the Lagrange dual, the exact penalty and trust-region update, the two-link optimal-control example, the convex composite (prox-linear) algorithm and phase-retrieval example, the difference-of-convex example of Boyd and Vandenberghe Section 7.1 (covariance estimation), alternating convex optimization and the NMF example).
- Stanford EE364b exercises, Section 9 (Sequential convex programming): Exercise 9.1 (minimum eigenvalue via the convex-concave procedure, Section 14.9), Exercise 9.2 (circle packing, Section 14.9, Exercises 14.13 and 14.14, adapted) and Exercise 9.3 (trajectory optimisation with avoidance constraints, Section 14.9 and Exercise 14.12, adapted). The data files and plotting code mentioned in the problem set are not part of the retained text, and we did not run those numerical parts.
- Author-created material beyond the course: Worked examples 14.1–14.14 (all numbers are our own and recomputed in the verification script), the proofs of Propositions 14.1, 14.2 and 14.6 and Theorems 14.4 and 14.5 and Lemma 14.3, the stall example $F(u, v) = |u + v| + 3|u - v|$, and Exercises 14.1–14.17.
- Supplementary (not course material): the singular value (Eckart–Young) remark in Section 14.10 is standard linear algebra, stated without proof.
