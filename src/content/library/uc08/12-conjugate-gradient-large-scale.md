## 12.1 When one linear system is the whole problem

Chapter 11 ended with a reassuring count: an interior-point method needs only twenty or thirty Newton steps. That count hides the price of one step. Every Newton step solves a linear system $H\,\Delta x = -g$, where $g = \nabla f(x)$ is the gradient and $H = \nabla^2 f(x)$ is the Hessian. For a problem with $n$ variables, a dense Cholesky factorization of $H$ costs about $n^3/3$ flops (we count a multiplication together with the addition that follows it as 2 flops). For $n = 10^4$ that is $3.3 \times 10^{11}$ flops per step, and storing $H$ takes $8n^2 = 800$ megabytes in double precision. For $n = 10^6$ it is out of the question.

The slides of the Stanford course (EE364b, "Truncated Newton Methods") make the point with a concrete problem: $\ell_2$-regularized logistic regression with $n = 10\,000$ features and $m = 20\,000$ samples. Each sample has about ten nonzero features. The Hessian then has about 500 000 nonzero entries, which is small. But its Cholesky factor has about 30 million nonzeros, sixty times more. The matrix is sparse; its factor is not. Newton's method, with an exact solve, took 1600 seconds to bring the gradient norm below $10^{-5}$ on the hardware used in the slides. A method that never factors $H$ took 3 to 4 seconds.

That method is the subject of this chapter. It rests on three ideas.

- **Do not solve the Newton system exactly.** A step that is only roughly Newton can be almost as good, and much cheaper. (Sections 12.2 and 12.5 to 12.7.)
- **Solve it with conjugate gradients.** The conjugate gradient (CG) method needs only the map $v \mapsto Hv$, never the entries of $H$. (Sections 12.3 and 12.4.)
- **Use randomness and good software.** Random projections ("sketches") shrink the data before the solve; BLAS, LAPACK and sparse libraries make whatever remains fast. (Sections 12.8 to 12.12.)

We need one extra piece of vocabulary. A **matrix-free** method touches the matrix only through products $v \mapsto Hv$. For the logistic regression above, a product with $H$ costs about as much as two passes over the data, which is tiny compared with a factorization. Everything in Sections 12.3 to 12.7 is built to exploit this.

> **Key idea: the cost model changes**
>
> A direct method pays for a factorization once and then solves cheaply. A matrix-free method pays for every product $v \mapsto Hv$. The "total effort" of a truncated Newton method is therefore measured by the cumulative number of CG steps over all Newton iterations (slides, "Truncated Newton methods"), not by the number of Newton iterations.

## 12.2 Approximate Newton methods and how to measure "good enough"

Newton's method moves along $\Delta x_{\mathrm{nt}} = -H^{-1}g$. The slides observe that we do not actually need that exact vector. We need a direction that is *good enough* to make progress. An **approximate** (or **inexact**) Newton method uses as search direction any vector $\Delta x$ that approximately solves $H\,\Delta x = -g$. The number of outer iterations may rise, but if the cost per iteration falls more than the iteration count rises, we win.

The slides list two cheap examples.

- Solve $\hat H\,\Delta x = -g$ where $\hat H$ is the diagonal part, or a band around the diagonal, of $H$. Such a solve is trivial, but the direction ignores most of the curvature.
- Factor $H$ only every $k$ iterations and reuse the most recent factorization in between. The expensive step is amortized over $k$ iterations, but the directions use stale curvature.

The third option, truncated Newton, uses CG on the true system but stops it early. To compare options we need a number that measures how well $\Delta x$ solves the Newton system. The slides use the relative residual

$$
\eta = \frac{\lVert \nabla^2 f(x)\,\Delta x + \nabla f(x) \rVert}{\lVert \nabla f(x) \rVert}.
$$

Here $\lVert\cdot\rVert$ is the Euclidean norm. If $\Delta x$ is the exact Newton step, the numerator is zero and $\eta = 0$. If $\Delta x = 0$, the numerator is $\lVert g\rVert$ and $\eta = 1$. A small $\eta$ means a nearly exact step.

The quantity $\eta$ has a clean meaning for a quadratic function, and the following statement is the basic reason why inexact Newton works.

> **Proposition 12.1 (a step with residual ratio $\eta$ shrinks the gradient by exactly $\eta$ on a quadratic)**
>
> Let $f(x) = \tfrac12 x^T Q x - q^T x$ with $Q$ positive definite, let $g = \nabla f(x)$, and let $\Delta x$ satisfy $\lVert Q\Delta x + g\rVert = \eta\lVert g\rVert$. Then the full step $x^+ = x + \Delta x$ has $\lVert \nabla f(x^+)\rVert = \eta\,\lVert \nabla f(x)\rVert$.

**Proof.** The gradient of $f$ is $\nabla f(y) = Qy - q$, so $\nabla f(x + \Delta x) = Qx - q + Q\Delta x = g + Q\Delta x$. Its norm is $\eta\lVert g\rVert$ by hypothesis. ∎

For a general smooth $f$ the Hessian changes along the step, so the statement becomes approximate. Near the solution it is a good guide: with residual ratio about $\eta$ at each iteration the gradient norm falls by a factor of roughly $\eta$ per iteration, i.e. linear convergence with rate $\eta$. The slides add a sharper statement: choosing $\eta = \min(0.1, \lVert\nabla f(x)\rVert^{1/2})$, with a large iteration cap, guarantees superlinear convergence. The slides state this without proof, and we use it only as a recipe.

**Sanity check.** Suppose each iteration achieves $\eta = 0.1$ on a quadratic. Starting from $\lVert g\rVert = 1$, after $k$ iterations the gradient norm is $10^{-k}$, so eight iterations reach $10^{-8}$. With $\eta = 0.5$ we need $k \ge 8/\log_{10} 2 = 26.6$, that is 27 iterations. A looser tolerance costs more iterations but fewer inner steps. Exercise 12.11 puts numbers on that tradeoff.

## 12.3 Conjugate gradients from the Krylov definition

### The problem CG solves

CG solves $Ax = b$ for a symmetric positive definite $A$ (we write $A \in \mathbf{S}^n_{++}$), using only products $v \mapsto Av$. In truncated Newton, $A$ is the Hessian $H$ and $b = -g$. Solving $Ax = b$ is the same as minimizing the strictly convex quadratic

$$
q(x) = \tfrac12 x^T A x - b^T x,
$$

because $\nabla q(x) = Ax - b$ vanishes exactly at $x^\ast = A^{-1}b$. We write

$$
r(x) = b - Ax = -\nabla q(x)
$$

for the **residual**, which is the negative gradient of $q$.

### The Krylov sequence

The idea is to search for the minimizer inside a small subspace that grows by one dimension per step. Starting from $x^{(0)} = 0$, the $k$th **Krylov subspace** is

$$
\mathcal{K}_k = \operatorname{span}\{b,\; Ab,\; A^2 b,\; \ldots,\; A^{k-1} b\}.
$$

Each new direction is obtained by one more product with $A$. The **Krylov sequence** is

$$
x^{(k)} = \arg\min_{x \in \mathcal{K}_k} \; q(x), \qquad k = 1, 2, \ldots
$$

with $x^{(0)} = 0$. The minimizer exists and is unique because $q$ is strictly convex on the subspace. The CG algorithm is a cheap way to compute this sequence (we give it below). First we derive its most important property directly from the definition, as the course's Exercise 10.1 asks.

Write $r^{(k)} = b - Ax^{(k)}$. Three facts about the nested subspaces are needed.

- $\mathcal{K}_1 \subseteq \mathcal{K}_2 \subseteq \cdots$, because each new subspace contains the old one.
- $x^{(j)} \in \mathcal{K}_j \subseteq \mathcal{K}_k$ whenever $j \le k$.
- $r^{(j)} = b - Ax^{(j)} \in \mathcal{K}_{j+1}$: the vector $b$ lies in $\mathcal{K}_1$, and $Ax^{(j)}$ lies in $A\mathcal{K}_j \subseteq \mathcal{K}_{j+1}$.

> **Theorem 12.1 (CG residuals are orthogonal)**
>
> Let $x^{(k)}$ minimize $q$ over $\mathcal{K}_k$ and $r^{(k)} = b - Ax^{(k)}$. Then $r^{(k)} \perp \mathcal{K}_k$, and consequently $r^{(j)T} r^{(k)} = 0$ for all $j \ne k$.

**Proof.** Fix $k$ and any $v \in \mathcal{K}_k$. Since $x^{(k)} + tv$ stays in $\mathcal{K}_k$ for every real $t$, the function $\phi(t) = q(x^{(k)} + tv)$ is minimized at $t = 0$. Differentiating, $\phi'(0) = \nabla q(x^{(k)})^T v = -r^{(k)T} v$, and this must be zero. So $r^{(k)}$ is orthogonal to every $v \in \mathcal{K}_k$, which is the first claim.

Now let $j < k$. By the third fact above, $r^{(j)} \in \mathcal{K}_{j+1} \subseteq \mathcal{K}_k$. Since $r^{(k)}$ is orthogonal to all of $\mathcal{K}_k$, $r^{(j)T} r^{(k)} = 0$. By symmetry the same holds for $j > k$. ∎

Two consequences follow at once.

- **Finite termination.** Nonzero mutually orthogonal vectors are linearly independent, and $\mathbb{R}^n$ holds at most $n$ of them. So $r^{(k)}$ must be zero for some $k \le n$, and then $x^{(k)} = x^\ast$. In exact arithmetic CG solves the system in at most $n$ steps.
- **Monotone progress.** The subspaces are nested, so the minimum of $q$ over $\mathcal{K}_k$ can only go down as $k$ grows. Exercise 12.3 turns this into the statement that the error $\lVert x^{(k)} - x^\ast\rVert_A$ never increases, where $\lVert v\rVert_A = \sqrt{v^T A v}$.

Finite termination is a statement about exact arithmetic and is almost irrelevant in practice: for $n = 10^6$ nobody runs $n$ steps. CG is useful because the first few steps already give most of the benefit, as Section 12.4 explains.

### The algorithm

Computing $x^{(k)}$ by solving a minimization over $\mathcal{K}_k$ afresh at each step would be wasteful. The CG algorithm updates $x$ along **search directions** $p_0, p_1, \ldots$ (for the iterates of the algorithm we use subscripts, $x_k$, $r_k$, $p_k$; Theorem 12.2 shows that $x_k = x^{(k)}$):

```
x = 0;  r = b;  p = r
repeat for k = 0, 1, 2, ...
    alpha = (r^T r) / (p^T A p)
    x     = x + alpha * p
    r_new = r - alpha * A p
    beta  = (r_new^T r_new) / (r^T r)
    p     = r_new + beta * p
    r     = r_new
until the residual is small enough
```

Only one product $Ap$ is needed per step, plus a few vector operations. We now explain where the two formulas come from, and why the output is the Krylov sequence. (This algorithm is not written out in the slides we are using, which only link to code; the derivation below is ours.)

**The step size $\alpha$.** Moving from $x$ along $p$ changes $q$ by $q(x + \alpha p) = q(x) - \alpha\, r^T p + \tfrac12\alpha^2\, p^T A p$. Setting the derivative in $\alpha$ to zero gives $\alpha = r^T p / (p^T A p)$. In the algorithm $p$ is $r$ plus a multiple of the previous direction, and the previous direction is orthogonal to $r$ (Theorem 12.1 and the induction below), so $r^T p = r^T r$ and $\alpha = r^T r/(p^T A p)$.

**The direction update $\beta$.** The new direction is $p_{k} = r_{k} + \beta\, p_{k-1}$, and we want it to be **$A$-conjugate** to the old ones, meaning $p_k^T A p_j = 0$ for $j < k$. Conjugate directions make the minimizations along different directions independent of each other, which is why one step never undoes the progress of an earlier one. The coefficient $\beta$ that achieves conjugacy with $p_{k-1}$ is derived in the proof that follows.

> **Theorem 12.2 (the CG recurrences generate the Krylov sequence)**
>
> Let $b \ne 0$, $x_0 = 0$, $r_0 = b$, $p_0 = r_0$, and, as long as $r_k \ne 0$, define
>
> - $\alpha_k = r_k^T r_k/(p_k^T A p_k)$ and $x_{k+1} = x_k + \alpha_k p_k$
> - $r_{k+1} = r_k - \alpha_k A p_k$
> - $\beta_k = r_{k+1}^T r_{k+1}/(r_k^T r_k)$ and $p_{k+1} = r_{k+1} + \beta_k p_k$
>
> Let $k \ge 1$ be such that $r_0, \ldots, r_{k-1}$ are all nonzero. Then the recurrences are well defined up to $x_k$ (every denominator is positive), $r_k = b - Ax_k$, $x_k$ is the Krylov iterate $x^{(k)}$, and $p_0, \ldots, p_{k-1}$ form an $A$-conjugate basis of $\mathcal{K}_k$.

**Proof.** First, $r_k = b - Ax_k$ for every $k$: it holds for $k = 0$, and $b - Ax_{k+1} = (b - Ax_k) - \alpha_k Ap_k = r_k - \alpha_k Ap_k = r_{k+1}$. We prove by induction on $k$ the statement $P(k)$, made of four parts:

- (a) $\operatorname{span}\{p_0,\ldots,p_{k-1}\} = \operatorname{span}\{r_0,\ldots,r_{k-1}\} = \mathcal{K}_k$, and this space has dimension $k$;
- (b) $p_0, \ldots, p_{k-1}$ are mutually $A$-conjugate;
- (c) $r_k$ is orthogonal to $p_0, \ldots, p_{k-1}$, hence to all of $\mathcal{K}_k$;
- (d) $x_k \in \mathcal{K}_k$.

Parts (c) and (d) together say that $x_k$ is the Krylov iterate. Indeed, for any $v \in \mathcal{K}_k$ the expansion used for the step size above gives $q(x_k + v) = q(x_k) - r_k^T v + \tfrac12 v^T A v = q(x_k) + \tfrac12 v^TAv \ge q(x_k)$, so no point $x_k + v$ of $\mathcal{K}_k$ does better than $x_k$. Parts (a) and (b) say that $p_0, \ldots, p_{k-1}$ is an $A$-conjugate basis of $\mathcal{K}_k$. So $P(k)$ is the theorem.

*Base case $k = 1$.* $p_0 = r_0 = b \ne 0$ spans $\mathcal{K}_1$, which has dimension 1, and conjugacy is vacuous. The denominator $p_0^TAp_0 = b^TAb$ is positive, and $p_0^T r_1 = b^Tb - \alpha_0\, b^TAb = 0$ by the choice of $\alpha_0$. Finally $x_1 = \alpha_0 b \in \mathcal{K}_1$.

*Inductive step.* Assume $P(1), \ldots, P(k)$ hold and $r_k \ne 0$. We prove $P(k+1)$ in five steps.

1. *The residuals $r_0, \ldots, r_k$ are mutually orthogonal.* Take $i < j \le k$. By $P(j)$(a), $r_i \in \operatorname{span}\{r_0,\ldots,r_{j-1}\} = \mathcal{K}_j$, and by $P(j)$(c), $r_j \perp \mathcal{K}_j$. So $r_i^T r_j = 0$.
2. *Spans.* $r_k = r_{k-1} - \alpha_{k-1}Ap_{k-1}$ with $r_{k-1}, p_{k-1} \in \mathcal{K}_k$ (by $P(k)$(a)), so $r_k \in \mathcal{K}_k + A\mathcal{K}_k \subseteq \mathcal{K}_{k+1}$. The $k+1$ vectors $r_0, \ldots, r_k$ are nonzero and mutually orthogonal, hence linearly independent, and they lie in $\mathcal{K}_{k+1}$, which is spanned by the $k+1$ vectors $b, \ldots, A^k b$. So they form a basis: $\operatorname{span}\{r_0,\ldots,r_k\} = \mathcal{K}_{k+1}$, of dimension $k+1$. Since $p_k = r_k + \beta_{k-1}p_{k-1}$, also $\operatorname{span}\{p_0,\ldots,p_k\} = \operatorname{span}\{p_0,\ldots,p_{k-1}, r_k\} = \operatorname{span}\{r_0,\ldots,r_k\}$. This is part (a) of $P(k+1)$.
3. *Conjugacy of $p_k$ with the earlier directions.* For $j < k$, $p_k^T A p_j = r_k^T A p_j + \beta_{k-1}\, p_{k-1}^T A p_j$, and the update formula (with $\alpha_j > 0$) gives $Ap_j = (r_j - r_{j+1})/\alpha_j$. If $j < k-1$, the second term vanishes by $P(k)$(b), and the first vanishes because $r_j$ and $r_{j+1}$ lie in $\mathcal{K}_k$ while $r_k \perp \mathcal{K}_k$. If $j = k-1$, Step 1 gives $r_k^T A p_{k-1} = r_k^T(r_{k-1} - r_k)/\alpha_{k-1} = -r_k^T r_k/\alpha_{k-1}$, so
$p_k^T A p_{k-1} = -\dfrac{r_k^T r_k}{\alpha_{k-1}} + \beta_{k-1}\, p_{k-1}^T A p_{k-1}$. This is zero exactly when $\beta_{k-1} = \dfrac{r_k^T r_k}{\alpha_{k-1}\, p_{k-1}^T A p_{k-1}} = \dfrac{r_k^T r_k}{r_{k-1}^T r_{k-1}}$ (substitute the formula for $\alpha_{k-1}$), which is the coefficient the algorithm uses. This is part (b) of $P(k+1)$.
4. *The step $\alpha_k$ is well defined, and $r_{k+1} \perp p_0, \ldots, p_k$.* Because $r_k \perp p_{k-1}$, we get $p_k^T r_k = r_k^T r_k + \beta_{k-1}\, p_{k-1}^T r_k = r_k^T r_k > 0$. Hence $p_k \ne 0$, $p_k^TAp_k > 0$ and $\alpha_k > 0$. For $j < k$, $p_j^T r_{k+1} = p_j^T r_k - \alpha_k\, p_j^T A p_k = 0 - 0$, by $P(k)$(c) and Step 3. For $j = k$, $p_k^T r_{k+1} = p_k^T r_k - \alpha_k\, p_k^T A p_k = r_k^T r_k - r_k^T r_k = 0$. This is part (c) of $P(k+1)$.
5. *Membership.* $x_{k+1} = x_k + \alpha_k p_k \in \mathcal{K}_k + \mathcal{K}_{k+1} = \mathcal{K}_{k+1}$, which is part (d).

This proves $P(k+1)$ and completes the induction. ∎

> **Worked example 12.1: CG on a 3 by 3 system, step by step**
>
> Let $A = \begin{bmatrix} 4 & 1 & 0\\ 1 & 3 & 1\\ 0 & 1 & 2\end{bmatrix}$ and $b = (1, 2, 3)$. The exact solution is $x^\ast = (2/9,\,1/9,\,13/9)$.
>
> Step 0. $r_0 = p_0 = (1,2,3)$, $Ap_0 = (6, 10, 8)$, $p_0^T A p_0 = 6 + 20 + 24 = 50$, $r_0^T r_0 = 14$. So $\alpha_0 = 14/50 = 7/25$ and $x_1 = \tfrac{7}{25}(1,2,3) = (7/25,\,14/25,\,21/25)$. The new residual is $r_1 = r_0 - \tfrac{7}{25}(6,10,8) = (-17/25,\,-20/25,\,19/25)$, with $r_1^T r_1 = 1050/625 = 42/25$. Check of Theorem 12.1: $r_0^T r_1 = (-17 - 40 + 57)/25 = 0$.
>
> Step 1. $\beta_0 = (42/25)/14 = 3/25$, so $p_1 = r_1 + \tfrac{3}{25}p_0 = (-14, -14, 28)/25$. Then $Ap_1 = (-70, -28, 42)/25$ and $p_1^T A p_1 = 2548/625$. So $\alpha_1 = (42/25)/(2548/625) = 75/182$ and $x_2 = (16, 107, 423)/325$, with $r_2 = (154,\,-110,\,22)/325$.
>
> Step 2. After the third step, $\alpha_2 = 13/27$ and $x_3 = (2/9,\,1/9,\,13/9) = x^\ast$ exactly, with $r_3 = 0$. The squared residual norms were $14,\ 1.68,\ 0.344,\ 0$, and $r_0, r_1, r_2$ are mutually orthogonal, as the theorem says. We used $n = 3$ steps, the worst case.

The next figure shows the same mechanism in two dimensions, where it can be drawn. We minimize $q(x) = \tfrac12 x^T H x$ with $H = \operatorname{diag}(1, 10)$ from $x^{(0)} = (10, 1)$ (the same function that Chapter 11 used to show the slow zig-zag of gradient descent). Here $b = 0$ and the start is not zero; CG from a nonzero start is CG on a shifted system, as explained at the start of Section 12.5. CG reaches the minimizer in $n = 2$ steps; gradient descent with exact line search needs infinitely many.

<!-- visual:f12-1 -->

Look at the ellipses first: the long axis is the flat direction of $H$. Gradient descent bounces between the steep walls and its error shrinks only by the factor $(\kappa - 1)/(\kappa + 1) = 9/11 \approx 0.82$ per step, where $\kappa = 10$ is the condition number. CG makes the same first step and then uses the stored direction to cut straight to the center. The point of the picture is that the second CG direction is not the second gradient: it has been corrected by the term $\beta_0 p_0$.

## 12.4 How fast is CG, and why preconditioning helps

### A convergence bound

How many steps are really needed? A classical result (not in the slides; we state it without proof, see the Sources section) is

$$
\lVert x^{(k)} - x^\ast\rVert_A \;\le\; 2\left(\frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1}\right)^{k} \lVert x^{(0)} - x^\ast\rVert_A,
\qquad \kappa = \frac{\lambda_{\max}(A)}{\lambda_{\min}(A)},
$$

where $\kappa$ is the condition number of $A$ (the ratio of its extreme eigenvalues). Compare this with gradient descent, whose factor is $(\kappa-1)/(\kappa+1)$: CG replaces $\kappa$ by $\sqrt\kappa$. For $\kappa = 100$ the CG factor is $9/11 \approx 0.82$, and getting the error down by $10^{-6}$ takes about $\ln(2\cdot 10^6)/\ln(11/9) \approx 73$ steps. Gradient descent with exact line search has per-step factor $99/101 \approx 0.98$ on the same norm, and the same target would need roughly 700 steps.

The bound also explains why truncating CG is reasonable. It guarantees a fixed fractional reduction per step from the very first step, independent of the dimension $n$. A truncated Newton direction only needs a modest reduction (a residual ratio of $0.1$, say), so a number of steps on the order of $\sqrt\kappa$ is enough, however large $n$ is. In practice CG often does better than the bound, for instance when the eigenvalues of $A$ come in a few tight clusters (compare Exercise 12.1, where two distinct eigenvalues mean two steps).

The lesson for practice is that $\kappa$ is what matters. Interior-point Hessians (Section 12.7) have $\kappa$ that grows as the iteration proceeds, and then plain CG becomes slow.

### Preconditioning

A **preconditioner** is a positive definite matrix $M \approx A^{-1}$ that is cheap to multiply by. The aim is to run CG on a system whose matrix has a smaller condition number. If we substitute $x = M^{1/2}\tilde x$ and multiply the equation $Ax = b$ by $M^{1/2}$, we get

$$
\tilde A\,\tilde x = \tilde b, \qquad \tilde A = M^{1/2} A M^{1/2}, \quad \tilde b = M^{1/2} b .
$$

If $M = A^{-1}$ exactly, then $\tilde A = I$ and CG finishes in one step; of course computing $M$ would then cost as much as solving the system. The practical goal is $\kappa(\tilde A) \ll \kappa(A)$ at the price of one cheap multiplication with $M$ per step.

We never form $M^{1/2}$. Writing out CG for $\tilde A$ and translating back to $x$ gives **preconditioned CG (PCG)**. Let us check the translation. The residual of the tilde system is $\tilde r = \tilde b - \tilde A\tilde x = M^{1/2} r$; the direction is $p = M^{1/2}\tilde p$; then $\tilde r^T\tilde r = r^T M r$, $\tilde p^T \tilde A \tilde p = p^T A p$, and the update $\tilde p \leftarrow \tilde r + \beta \tilde p$, multiplied by $M^{1/2}$, reads $p \leftarrow M r + \beta p$. So with $z = Mr$ the algorithm is:

```
x = x0;  r = b - A x;  z = M r;  p = z;  rho = r^T z
repeat for k = 0, 1, 2, ...
    q     = A p
    alpha = rho / (p^T q)
    x     = x + alpha * p
    r     = r - alpha * q
    z     = M r
    rho_new = r^T z
    beta  = rho_new / rho
    p     = z + beta * p
    rho   = rho_new
until the residual is small enough
```

(Theorem 12.1 applies to the tilde system: the vectors $\tilde r_k = M^{1/2}r_k$ are orthogonal, which says $r_j^T M r_k = 0$.)

### Diagonal (Jacobi) preconditioning

The simplest useful choice is $M = \operatorname{diag}(A)^{-1}$, which divides each equation by its diagonal entry. The slides use it for truncated Newton and call the result diagonally preconditioned PCG. It costs $n$ multiplications per step and requires only the diagonal of $A$, which for a Hessian such as $A^T D A + 2\Lambda$ is easy to compute without forming the matrix.

Diagonal preconditioning removes the difference in *scale* between variables (one variable measured in meters and another in kilometers, say), but it ignores correlations between variables.

> **Worked example 12.2: how much does a diagonal preconditioner help?**
>
> Take $T = \begin{bmatrix} 2 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 2\end{bmatrix}$ and a badly scaled version $H = DTD$ with $D = \operatorname{diag}(1, 10, 100)$, that is
> $H = \begin{bmatrix} 2 & -10 & 0\\ -10 & 200 & -1000\\ 0 & -1000 & 20000\end{bmatrix}$.
>
> The eigenvalues of $H$ are approximately $1.33$, $150.3$ and $20050.4$, so $\kappa(H) \approx 15105$. The diagonal of $H$ is $(2, 200, 20000) = 2D^2$ (entrywise, because $\operatorname{diag}(T) = 2I$). So $M = \operatorname{diag}(H)^{-1} = \tfrac12 D^{-2}$ and $M^{1/2} H M^{1/2} = \tfrac{1}{\sqrt2}D^{-1}(DTD)\tfrac{1}{\sqrt2}D^{-1} = \tfrac12 T$.
>
> The eigenvalues of $T/2$ are $1 - \tfrac{\sqrt2}{2}$, $1$, $1 + \tfrac{\sqrt2}{2}$, so $\kappa = (2 + \sqrt2)/(2 - \sqrt2) = 3 + 2\sqrt2 \approx 5.83$. The condition number dropped from about $15\,105$ to $5.83$, a factor of about $2600$, using only the diagonal. This is the best case: all the ill-conditioning came from scaling, and scaling is exactly what the diagonal removes.

The interactive below lets you scale a tridiagonal matrix of size $n = 100$ and watch CG and PCG count their steps.

<!-- visual:i12-1 -->

Start with the scaling slider at 0 (no bad scaling): CG and PCG need the same number of steps, because the diagonal of the matrix is constant and the preconditioner is a multiple of the identity. Now raise the slider. The step count of plain CG grows, and with the slider at 1.5 it is about eight times that of PCG (246 against 32). The PCG count barely moves, because the preconditioned matrix is the same no matter how large the scaling is. Notice the limits of the lesson: the matrix underneath the scaling has condition number about 21, and diagonal preconditioning cannot improve *that*.

## 12.5 Starting and stopping CG inside Newton's method

Two decisions remain when CG is used to approximately solve the Newton system $Hv + g = 0$: where to start, and when to stop. The first is more interesting than it looks.

### Initialization

The Newton system is the optimality condition of the quadratic model

$$
\varphi(v) = \tfrac12 v^T H v + g^T v,
$$

since $\nabla\varphi(v) = Hv + g$. Section 12.3 started CG at zero; a nonzero start reduces to that case by a shift. Write $v = v^{(0)} + w$. Then $Hv = -g$ becomes $Hw = r^{(0)}$ with $r^{(0)} = -g - Hv^{(0)}$, the initial residual, and CG started at $v^{(0)}$ is CG on this system started at $w = 0$. By Theorem 12.2 its $k$th iterate minimizes $\varphi$ over the affine set $v^{(0)} + \mathcal{K}_k$, where now $\mathcal{K}_k = \operatorname{span}\{r^{(0)}, Hr^{(0)}, \ldots, H^{k-1}r^{(0)}\}$ is generated by the initial residual instead of the right-hand side. (Minimizing $\varphi(v^{(0)} + w)$ over $w$ is the same as minimizing $\tfrac12 w^THw - r^{(0)T}w$, because the two differ by the constant $\varphi(v^{(0)})$.) The same remark applies to the start $x^{(0)} = (10, 1)$ of the two-dimensional figure in Section 12.3 and to the start `x0` in the PCG listing. Two facts follow. First, for any start the values $\varphi(v^{(k)})$ are nonincreasing in $k$, because the affine subspaces are nested. Second, for a start $v^{(0)} = 0$ the first search direction is $r^{(0)} = -g$, the negative gradient. This is the content of the course's Exercise 10.3, which we now prove.

> **Theorem 12.3 (zero start: gradient step first, descent directions throughout)**
>
> Let $H \succ 0$ and $g \ne 0$, and start CG from $v^{(0)} = 0$. Then $v^{(1)} = -\alpha g$ with $\alpha = g^T g/(g^T H g) > 0$, $\varphi(v^{(1)}) < 0$, and every iterate satisfies $g^T v^{(k)} < 0$ for $k \ge 1$, so it is a descent direction for $f$.

**Proof.** The first Krylov subspace is $\mathcal{K}_1 = \operatorname{span}\{-g\}$, so $v^{(1)} = -tg$ for the $t$ that minimizes $\varphi(-tg) = \tfrac12 t^2\, g^T H g - t\, g^T g$. This is a convex parabola in $t$ with minimizer $t = \alpha = g^T g/(g^T H g)$, positive since $H \succ 0$ and $g \neq 0$. At the minimizer, $\varphi(v^{(1)}) = -\tfrac12 (g^T g)^2/(g^T H g) < 0$.

For $k \ge 1$ monotonicity gives $\varphi(v^{(k)}) \le \varphi(v^{(1)}) < 0$. Since $\varphi(v) = \tfrac12 v^T H v + g^T v$ and $v^T H v \ge 0$, we get $g^T v^{(k)} = \varphi(v^{(k)}) - \tfrac12 v^{(k)T} H v^{(k)} \le \varphi(v^{(k)}) < 0$. ∎

Two practical consequences are mentioned in the slides. After one CG step the direction is the negative gradient, so a truncated Newton method with $N_{\max} = 1$ is just a gradient method. And because every iterate is a descent direction, stopping CG early never produces a direction that increases $f$ to first order.

The alternative is a **warm start** from the previous search step $\Delta x_{\mathrm{prev}}$. Its early CG iterates need not be descent directions, but it can help when $N_{\max}$ is small, because consecutive Newton steps are often similar. The slides' simple scheme: if $\Delta x_{\mathrm{prev}}$ is a descent direction ($\Delta x_{\mathrm{prev}}^T g < 0$), start CG at the multiple of it that minimizes $\varphi$,

$$
v^{(0)} = \alpha^\ast z, \quad z = \Delta x_{\mathrm{prev}}, \quad \alpha^\ast = \frac{-g^T z}{z^T H z},
$$

and otherwise start at $v^{(0)} = 0$. Exercise 12.7 proves that this start also gives descent directions at every iterate: the value $\varphi(\alpha^\ast z) = -\tfrac12 (g^T z)^2/(z^T H z)$ is negative, and monotonicity again does the rest.

> **Worked example 12.3: zero start versus warm start**
>
> Let $H = \begin{bmatrix} 2 & 0\\ 0 & 8\end{bmatrix}$ and $g = (4, 4)$, so the exact Newton step is $-H^{-1}g = (-2, -1/2)$ and $\varphi$ at the Newton step is $-\tfrac12 g^T H^{-1} g = -5$.
>
> *Zero start.* $g^T g = 32$ and $g^T H g = 2\cdot 16 + 8 \cdot 16 = 160$, so $\alpha = 1/5$ and $v^{(1)} = (-4/5, -4/5)$, with $\varphi(v^{(1)}) = -\tfrac12\cdot 1024/160 = -3.2$. The second CG step reaches $(-2, -1/2)$ (two dimensions, two steps).
>
> *Warm start* from $z = (-1, 0)$, a descent direction because $g^T z = -4 < 0$. Then $z^T H z = 2$ and $\alpha^\ast = 4/2 = 2$, so $v^{(0)} = (-2, 0)$ with $\varphi(v^{(0)}) = -\tfrac12\cdot 16/2 = -4$, better than the $-3.2$ that a zero start reaches after one step. If the previous step is close to the new Newton step, the warm start begins closer to the answer.

### Termination

The slides' "typical" rule stops after $N_{\max}$ CG steps or when the relative residual

$$
\eta = \frac{\lVert \nabla^2 f(x)\,\Delta x + \nabla f(x)\rVert}{\lVert \nabla f(x)\rVert} \le \epsilon_{\mathrm{cg}}
$$

holds. With a simple rule $N_{\max}$ and $\epsilon_{\mathrm{cg}}$ are constants (for example $\epsilon_{\mathrm{cg}} = 10^{-4}$ and $N_{\max} \in \{10, 50, 250\}$ in the slides' experiment). A more sophisticated rule adapts them, e.g. $\eta = \min(0.1, \lVert\nabla f(x)\rVert^{1/2})$ as in Section 12.2. The residual is free to compute inside CG, because CG already maintains $r = -(H v + g)$ at every step.

> **Worked example 12.4: counting CG steps in Example 12.3**
>
> With the zero start of Example 12.3, after one CG step $v^{(1)} = (-0.8, -0.8)$ and $Hv^{(1)} + g = (-1.6 + 4,\; -6.4 + 4) = (2.4, -2.4)$, of norm $3.394$. Since $\lVert g\rVert = 5.657$, $\eta = 0.6$. After the second step the residual is zero and $\eta = 0$. With the target $\eta \le \min(0.1, \lVert g\rVert^{1/2}) = 0.1$, we must take both steps; with a loose target such as $\eta \le 0.7$ we could stop after one.

The central tuning difficulty, according to the slides, is to take *just enough* steps. The experiments in the next section show what happens when one is too stingy or too generous.

## 12.6 The truncated Newton method

### The algorithm

Put the pieces together. A **truncated Newton method** (also called a **Newton-iterative** method, and related to limited-memory Newton or BFGS) is Newton's method in which the search direction is computed by CG or PCG, terminated early.

```
given x, tolerance on the gradient norm
repeat
    g = grad f(x)
    stop if ||g|| is small enough
    run (P)CG on  H v = -g,  H = hess f(x), accessed only through z -> H z,
        starting from v = 0 (or a warm start), stopping after Nmax steps
        or when ||H v + g|| <= eps_cg * ||g||
    backtracking line search on ||grad f|| along v:  x = x + t v
```

The slides line-search on the norm of the gradient $\lVert\nabla f(x)\rVert$ (rather than on the function value $f$), because the method controls the residual of the gradient equation directly. The effort is counted in cumulative CG steps. The slides warn that the method is "less reliable than Newton's method", but that with good tuning, a good preconditioner, a fast routine for $z \mapsto \nabla^2 f(x) z$, and "some luck" it handles very large problems.

### Example: $\ell_2$-regularized logistic regression

The test problem in the slides is

$$
\text{minimize}\quad f(w) = \frac1m \sum_{i=1}^m \log\bigl(1 + \exp(-b_i x_i^T w)\bigr) + \sum_{i=1}^n \lambda_i w_i^2 .
$$

The variable is $w \in \mathbb{R}^n$ (weights on $n$ features); the data are $m$ samples $x_i \in \mathbb{R}^n$ with labels $b_i \in \{-1, +1\}$; and $\lambda \in \mathbb{R}^n_+$ is a regularization vector. Let $A$ be the $m \times n$ matrix with rows $a_i^T = b_i x_i^T$ and write $u = Aw$. The loss in sample $i$ is $\ell(u_i)$ with $\ell(u) = \log(1 + e^{-u})$. Differentiating,

$$
\ell'(u) = \frac{-1}{1 + e^{u}}, \qquad \ell''(u) = \frac{e^{u}}{(1 + e^{u})^2} .
$$

(Check: $\ell'(u) = -e^{-u}/(1 + e^{-u})$, which equals $-1/(e^{u} + 1)$ after multiplying top and bottom by $e^{u}$; differentiating again gives $e^{u}/(1+e^{u})^2$.) The chain rule with $\nabla_w u_i = a_i$ gives

$$
\nabla f(w) = A^T g + 2\Lambda w, \qquad \nabla^2 f(w) = A^T D A + 2\Lambda,
$$

where $g_i = -\tfrac1m/(1 + e^{u_i})$, $D = \operatorname{diag}(h)$ with $h_i = \tfrac1m e^{u_i}/(1 + e^{u_i})^2$, and $\Lambda = \operatorname{diag}(\lambda)$. The Hessian is positive definite as soon as $\lambda \succ 0$: the term $A^TDA$ is positive semidefinite because $h \succ 0$, and $2\Lambda$ is positive definite.

The crucial remark in the slides is that we never form $\nabla^2 f(w)$. A product is computed from the factored form,

$$
\nabla^2 f(w)\, z = A^T\bigl(D(Az)\bigr) + 2\Lambda z,
$$

which costs two multiplications with the sparse matrix $A$ (one with $A$, one with $A^T$), plus two diagonal scalings. If $A$ has $\mathrm{nnz}(A)$ nonzeros, that is about $4\,\mathrm{nnz}(A)$ flops. For the slides' instance, $\mathrm{nnz}(A) \approx 200\,000$ (20 000 samples with about 10 nonzero features each), so one product costs under a million flops, and no 30-million-nonzero factor is ever built.

The slides' instance has $n = 10\,000$, $m = 20\,000$ (half the labels $+1$, half $-1$), random sparsity, nonzeros of $x_i$ drawn from $N(b_i, 1)$, and $\lambda_i = 10^{-8}$. They compare exact Newton (Cholesky) with truncated Newton at $\epsilon_{\mathrm{cg}} = 10^{-4}$ and $N_{\max} \in \{10, 50, 250\}$, with and without diagonal preconditioning. Their timings, in seconds on a 2 GHz machine with 12 GB of memory, are:

| Method | time to $\lVert\nabla f\rVert \le 10^{-5}$ | time to $\lVert\nabla f\rVert \le 10^{-8}$ |
|---|---|---|
| Newton (Cholesky) | 1600 | 2600 |
| CG, $N_{\max} = 10$ | 4 | not reached |
| CG, $N_{\max} = 50$ | 17 | 26 |
| CG, $N_{\max} = 250$ | 35 | 54 |
| PCG (diagonal), $N_{\max} = 10$ | 3 | 5 |
| PCG (diagonal), $N_{\max} = 50$ | 13 | 24 |
| PCG (diagonal), $N_{\max} = 250$ | 23 | 34 |

Read the table from three angles, following the slides' remarks. First, exact Newton, CG with $N_{\max} = 50$ and with $N_{\max} = 250$ converge in essentially the same number of *iterations*, but in *elapsed time* (and memory) truncated Newton is far better. Second, plain CG with $N_{\max} = 10$ is the fastest at the loose tolerance but seems to "jam" near $\lVert\nabla f\rVert \approx 10^{-6}$ and never reaches $10^{-8}$: ten steps are no longer a good enough direction once the Hessian is ill-conditioned. Third, diagonal preconditioning repairs this: PCG with $N_{\max} = 10$ reaches $10^{-8}$ in 5 seconds. The speedups over Newton are $1600 : 3 \approx 533$ and $2600 : 5 = 520$, and, as the slides remark, without much tuning.

### A small experiment of our own

The slides show curves; here is a reproducible miniature that you can inspect in the next figure. We take $n = 100$ features, $m = 200$ samples (first 100 labeled $+1$, last 100 labeled $-1$), six random nonzero features per sample with values from $N(b_i, 1)$, $\lambda_i = 10^{-6}$, start at $w = 0$, and CG with $\epsilon_{\mathrm{cg}} = 10^{-4}$. Full details and the data series are in the figure specification and the verification script. Beyond the course: this experiment is ours, not from the slides.

<!-- visual:f12-2 -->

On the left, gradient norm against the Newton iteration count; on the right, the same curves against the cumulative CG steps. On the left, the curves for $N_{\max} = 10$, $50$ and exact Newton lie on top of each other (13 iterations to reach $10^{-9}$), while $N_{\max} = 3$ needs 21. On the right the picture reverses: counted in CG steps, $N_{\max} = 3$ is cheapest (63 steps), then $N_{\max} = 10$ (130), then $N_{\max} = 50$ (344). The lesson is the same as the slides': iteration counts hide the effort, and the cheapest policy is the one that stops CG as soon as the direction is good enough. In this tiny problem, however, a dense factorization of a $100 \times 100$ matrix is itself cheap, so the saving only becomes decisive at the sizes of the slide's instance.

> **Key idea: truncated Newton in one sentence**
>
> Newton's method with its linear solve replaced by a few CG steps; effort is counted in CG steps, each step costs one Hessian-vector product, and diagonal preconditioning is a cheap safeguard against ill-conditioning.

### Extensions to constraints

The slides note three extensions. The method extends to the infeasible-start Newton method with equality constraints, but since the Newton step is no longer exact the constraint residual $r_p = Ax - b$ is not driven to exactly zero in finitely many steps (only $\lVert r_p\rVert \to 0$). It also works inside barrier methods and primal-dual interior-point methods, the subject of the next section.

## 12.7 Truncated Newton interior-point methods

### The idea and its main difficulty

A truncated Newton interior-point method uses PCG to compute the search direction inside an interior-point method (Chapter 11). The difficulty, according to the slides, is that tuning the PCG parameters is tricky: the linear systems in an interior-point method become ill-conditioned as the algorithm proceeds, because the barrier parameter $t$ grows. The remedy is a good preconditioner, and some luck.

We illustrate the idea on the problem the slides use, which has a beautiful structure.

### Network rate control

A network has $n$ flows and $m$ links. The flow rates are $f \in \mathbb{R}^n_{++}$ (positive). The **route matrix** $R \in \mathbb{R}^{m \times n}$ has $R_{ij} = 1$ if flow $j$ uses link $i$ and $0$ otherwise, and $c \in \mathbb{R}^m$ holds the link capacities. Each flow has utility $\log f_j$, and the network maximizes the total utility:

$$
\text{minimize}\;\; -U(f) = -\sum_{j=1}^n \log f_j \quad \text{subject to}\;\; Rf \preceq c .
$$

This is a convex problem. The Lagrange dual (derive it: minimizing $-\sum\log f_j + \lambda^T(Rf - c)$ over $f$ sets $-1/f_j + (R^T\lambda)_j = 0$, i.e. $f_j = 1/(R^T\lambda)_j$) is

$$
\text{maximize}\;\; g(\lambda) = n - c^T\lambda + \sum_{j=1}^n \log\bigl((R^T\lambda)_j\bigr) \quad\text{subject to}\;\; \lambda \succeq 0,
$$

with $\lambda \in \mathbb{R}^m$ (one multiplier per link). (The slides write the last sum as $\sum_{i=1}^m \log(r_i^T\lambda)$ with $r_i$ meaning the columns of $R$; we use index $j$ for flows.) For a strictly feasible primal-dual pair the duality gap is

$$
\eta = -U(f) - g(\lambda) = -\sum_{j=1}^n \log f_j - n + c^T\lambda - \sum_{j=1}^n \log\bigl((R^T\lambda)_j\bigr).
$$

### The primal-dual search direction

Write the slack $s = c - Rf \succ 0$ and define

$$
D_1 = \operatorname{diag}(1/f_1^2, \ldots, 1/f_n^2),\quad D_2 = \operatorname{diag}(\lambda_1/s_1, \ldots, \lambda_m/s_m),\quad g_1 = (1/f_j)_{j},\quad g_2 = (1/s_i)_{i}.
$$

The primal-dual method (Boyd and Vandenberghe, Section 11.7) drives to zero the residual

$$
r = (r_{\mathrm{dual}}, r_{\mathrm{cent}}) = \bigl(-g_1 + R^T\lambda,\;\; \operatorname{diag}(\lambda)\,s - (1/t)\mathbf 1\bigr).
$$

(The extracted slide text prints $g_2$ in the first entry; the first entry lives in $\mathbb{R}^n$ and the gradient of $-U$ is $-g_1$, so we use $g_1$.) The first part says that the gradient of the Lagrangian vanishes; the second says that complementary slackness $\lambda_i s_i = 0$ is relaxed to $\lambda_i s_i = 1/t$. Newton's method for $r = 0$ linearizes $r$. The derivative of $-g_1$ with respect to $f$ is $D_1$, and $s$ changes by $\Delta s = -R\Delta f$. So the linearized equations are

$$
\begin{aligned}
D_1\,\Delta f + R^T \Delta\lambda &= g_1 - R^T\lambda,\\
\operatorname{diag}(s)\,\Delta\lambda - \operatorname{diag}(\lambda)R\,\Delta f &= -\lambda\odot s + (1/t)\mathbf 1 ,
\end{aligned}
$$

where $\odot$ is the entrywise product. The second equation can be solved for $\Delta\lambda$ by dividing by $s$:

$$
\Delta\lambda = D_2 R\,\Delta f - \lambda + (1/t)\,g_2 .
$$

Substituting into the first equation gives $D_1\Delta f + R^T D_2 R\,\Delta f - R^T\lambda + (1/t)R^T g_2 = g_1 - R^T\lambda$, and the $R^T\lambda$ terms cancel, leaving the system of the slides:

$$
(D_1 + R^T D_2 R)\,\Delta f = g_1 - (1/t)\,R^T g_2 .
$$

The matrix $D_1 + R^T D_2 R$ is symmetric positive definite: $D_1 \succ 0$ and $R^T D_2 R \succeq 0$. Its size is $n \times n$, the number of flows, and it is matrix-free friendly: $z \mapsto D_1 z + R^T(D_2(Rz))$ costs two sparse products with $R$. Its diagonal, used for the diagonal preconditioner, is $1/f_j^2 + \sum_i R_{ij}^2\,\lambda_i/s_i$.

> **Worked example 12.5: one primal-dual step on a three-flow network**
>
> Take $n = 3$ flows, $m = 4$ links, $R = \begin{bmatrix} 1&1&0\\ 0&1&1\\ 1&0&1\\ 1&1&1\end{bmatrix}$, capacities $c = (1,1,1,2)$, and the strictly feasible pair $f = (0.3, 0.3, 0.3)$, $\lambda = (0.2, 0.3, 0.25, 0.15)$. Then $Rf = (0.6, 0.6, 0.6, 0.9)$ and $s = (0.4, 0.4, 0.4, 1.1)$.
>
> The primal objective is $-U(f) = -3\ln 0.3 = 3.6119$. Since $R^T\lambda = (0.6,\,0.65,\,0.7)$ and $c^T\lambda = 0.2 + 0.3 + 0.25 + 0.3 = 1.05$, the dual value is $g(\lambda) = 3 - 1.05 + \ln 0.6 + \ln 0.65 + \ln 0.7 = 0.6517$. The gap is $\eta = 3.6119 - 0.6517 = 2.9602$. With $\mu = 2$ and $m = 4$ links, $t = \mu m/\eta = 8/2.9602 = 2.7025$.
>
> Now $D_1 = \operatorname{diag}(11.11, 11.11, 11.11)$, $D_2 = \operatorname{diag}(0.5,\, 0.75,\, 0.625,\, 0.1364)$, $g_1 = (3.333, 3.333, 3.333)$, $g_2 = (2.5, 2.5, 2.5, 0.9091)$. The reduced system $(D_1 + R^TD_2R)\Delta f = g_1 - (1/t)R^Tg_2$ has matrix $\begin{bmatrix} 12.372 & 0.636 & 0.761\\ 0.636 & 12.497 & 0.886\\ 0.761 & 0.886 & 12.622\end{bmatrix}$ and right-hand side $(1.1468,\, 1.1468,\, 1.1468)$,
> with solution $\Delta f = (0.08356,\, 0.08183,\, 0.08007)$ and then $\Delta\lambda = D_2R\Delta f - \lambda + g_2/t = (0.8078,\, 0.7465,\, 0.7773,\, 0.2199)$. As a check we solve the full 7 by 7 linearized system for $(\Delta f, \Delta\lambda)$ and get the same numbers to all printed digits. This matrix is almost diagonal (condition number about 1.2), which is the benign early phase of the algorithm; later $\lambda_i/s_i$ separates into huge and tiny values and the matrix becomes ill-conditioned. Exercise 12.12 builds such a case.

### The algorithm and its performance

The slides give the complete algorithm:

```
given f with R f < c, lambda > 0
while eta / g(lambda) > eps
    t := mu * m / eta
    compute Delta f by PCG as an approximate solution of
        (D1 + R^T D2 R) Delta f = g1 - (1/t) R^T g2
    Delta lambda := D2 R Delta f - lambda + (1/t) g2
    line search on ||r||_2, then update  f := f + gamma Delta f,  lambda := lambda + gamma Delta lambda
```

The stopping rule $\eta/g(\lambda) \le \epsilon$ guarantees a *relative* suboptimality of $\epsilon$ whenever $g(\lambda) > 0$ (as in the slides' instance, where both objectives are of order $10^5$): the primal value exceeds the optimal value $p^\ast$ by at most $\eta$, and $p^\ast \ge g(\lambda) > 0$, so the relative error is at most $\eta/p^\ast \le \eta/g(\lambda)$.

The slides run it on a random instance with $m = 200\,000$ links and $n = 100\,000$ flows, an average of 12 links per flow and 6 flows per link (so $R$ has $12 \cdot 100\,000 = 6 \cdot 200\,000 = 1.2\cdot 10^6$ nonzeros), capacities uniform on $[0.1, 1]$. The parameters are $\epsilon_{\mathrm{cg}} = \min(0.1, \eta/g(\lambda))$, $N_{\max} = 200$ (never reached), the diagonal preconditioner, warm start, $\mu = 2$ and $\epsilon = 0.001$, so the answer is guaranteed to be within 0.1% of optimal. Two plots follow: the primal objective $-U(f)$ and the dual objective $g(\lambda)$ closing in on each other, and the relative duality gap falling below $10^{-3}$, both against *cumulative PCG iterations*; their horizontal axes run to about 350. The slides repeat the experiment at $n = 10^6$ flows, with axes running to about 400 cumulative PCG iterations. We report only what is printed: the axes' extents, and that the plotted gap curves cross the $10^{-3}$ line within them. The point is the scaling: ten times more flows, and the horizontal axis grows only from about 350 to about 400 cumulative PCG iterations.

Note the shape of the effort. A problem with a million variables was solved with a few hundred matrix-vector products with a sparse matrix (about 12 million nonzeros if the instance keeps 12 links per flow; the slides do not restate the density for this run), and with no factorization at all.

## 12.8 Randomized sketching of convex programs

### The problem sketching solves

Truncated Newton reduces the cost of the linear solve. A different bottleneck is the *size of the data*. Take an optimization problem built from a data matrix $A \in \mathbb{R}^{n \times d}$ with $n \gg d$ (a tall matrix: many observations, few parameters). Every function evaluation, gradient, or Hessian involves all $n$ rows. **Sketching** replaces the data by a much smaller random summary and solves the smaller problem.

The "core idea" of the slides (Pilanci, "Randomized Sketching for Convex Optimization") is to replace $\min_x f(Ax)$ by $\min_{x} f(SAx)$, where the **sketching matrix** $S \in \mathbb{R}^{m \times n}$ has $m \ll n$ rows. The simplest sketch is **sub-sampling**, $S = \begin{bmatrix} I_{m\times m} & 0\end{bmatrix}$, which keeps the first $m$ rows of the data. The slides warn: sub-sampling cannot give optimality guarantees. The cure is to generate $S$ at random, for example with i.i.d. Gaussian entries.

### Why plain sub-sampling fails

> **Worked example 12.6: sub-sampling can be arbitrarily bad**
>
> Let $n = 1000$, $d = 1$, let $A$ be the column $e_n = (0, \ldots, 0, 1)$ with its only nonzero in the last row, and let $y = e_1 + 10\,e_n$. The least squares problem $\min_x \lVert Ax - y\rVert_2^2$ has $\lVert Ax - y\rVert^2 = 1 + (x - 10)^2$. So $x^\ast = 10$ and $f(x^\ast) = 1$.
>
> Keep only the first $m = 100$ rows. Then $SA = 0$ and $Sy = e_1$, so every $x$ solves the sketched problem equally well (the objective is constant). The minimum-norm solution is $\hat x = 0$, for which $f(\hat x) = 1 + 100 = 101 = 101\,f(x^\ast)$. A different tie-break could be even worse: $\hat x = 1000$ gives $f = 1 + 990^2$. Whatever the sketch size, the guarantee fails because the informative row was thrown away.

A random $S$ mixes all rows, so no row can be lost entirely.

### What "good sketch" means: a guarantee and its proof

The original program, with a convex constraint set $C \subseteq \mathbb{R}^d$:

$$
x^\ast = \arg\min_{x \in C} \underbrace{\lVert Ax - y\rVert_2^2}_{f(x)},
\qquad
\hat x = \arg\min_{x \in C} \lVert SAx - Sy\rVert_2^2 .
$$

The slides ask how small $m$ can be so that $\hat x$ is a **$\delta$-approximation** of the cost:

$$
f(x^\ast) \;\le\; f(\hat x) \;\le\; (1+\delta)^2 f(x^\ast).
$$

The left inequality is trivial, because $x^\ast$ is the global minimizer over $C$ and $\hat x \in C$. The right inequality follows from a property of $S$ on a *subspace*. Let $U = \{Ax - ty : x \in \mathbb{R}^d, t \in \mathbb{R}\} \subseteq \mathbb{R}^n$, the span of the columns of $A$ and of $y$; its dimension is at most $d + 1$. We say $S$ is an **$\varepsilon$-subspace embedding** for $U$ if

$$
(1 - \varepsilon)\lVert u\rVert_2^2 \;\le\; \lVert Su\rVert_2^2 \;\le\; (1 + \varepsilon)\lVert u\rVert_2^2 \quad\text{for all } u \in U .
$$

> **Theorem 12.4 (a subspace embedding gives a cost guarantee)**
>
> If $S$ is an $\varepsilon$-subspace embedding for $U$ with $0 \le \varepsilon < 1$, then every minimizer $\hat x$ of the sketched problem satisfies $f(\hat x) \le \dfrac{1+\varepsilon}{1-\varepsilon}\,f(x^\ast)$.

**Proof.** The vectors $A\hat x - y$ and $Ax^\ast - y$ both lie in $U$. Apply the lower embedding bound to the first and the upper bound to the second:

$$
(1-\varepsilon)\,f(\hat x) \le \lVert S(A\hat x - y)\rVert^2 \le \lVert S(Ax^\ast - y)\rVert^2 \le (1+\varepsilon)\,f(x^\ast).
$$

The middle inequality holds because $\hat x$ minimizes the sketched objective over $C$ and $x^\ast \in C$. Divide by $1 - \varepsilon > 0$. ∎

To match the slides' form $(1+\delta)^2$ we set $(1+\varepsilon)/(1-\varepsilon) = (1+\delta)^2$ and solve: $\varepsilon = \dfrac{(1+\delta)^2 - 1}{(1+\delta)^2 + 1}$. For $\delta = 0.5$, $\varepsilon = 1.25/3.25 = 0.3846$. For small $\delta$, $\varepsilon \approx \delta$.

How many rows make a Gaussian matrix an $\varepsilon$-subspace embedding of a subspace of dimension about $d$? The slides quote the result of Sarlós (2006): for Gaussian $S$, $m \gtrsim d/\delta^2$ suffices for a $\delta$-optimal $\hat x$, for example $\delta = 0.5$ and $m = 4d$. (The extracted slide text shows the exponent garbled, but the example $m = 4d$ at $\delta = 0.5$ pins the scaling to $d/\delta^2$; the constant is not shown.) We take this as given; its proof belongs to random matrix theory.

### Experiment: how good is a Gaussian sketch?

The next experiment is ours (Beyond the course). Take $n = 2048$ rows and $d = 50$ columns, $A$ with Gaussian entries and column $j$ scaled by $1 + j/10$, $y = Ax_{\mathrm{true}} + 3\,w$ with Gaussian noise $w$, and a Gaussian sketch $S$ with independent $N(0, 1/m)$ entries. For each sketch size $m$ we run 200 independent sketches and record the cost ratio $f(\hat x)/f(x^\ast)$. For Gaussian $S$, unconstrained least squares, $A$ of full column rank and $m > d + 1$ there is a classical exact expectation: $\mathbb{E}\,[f(\hat x)]/f(x^\ast) = 1 + d/(m - d - 1)$. (It follows from the rotation invariance of the Gaussian distribution and the mean of an inverse Wishart matrix; we do not prove it.) The experiment agrees with it.

| $m$ | $m/d$ | mean ratio (200 sketches) | maximum | $1 + d/(m-d-1)$ |
|---|---|---|---|---|
| 100 | 2 | 2.01 | 3.00 | 2.02 |
| 200 | 4 | 1.33 | 1.60 | 1.34 |
| 400 | 8 | 1.14 | 1.23 | 1.14 |
| 800 | 16 | 1.07 | 1.12 | 1.07 |

<!-- visual:f12-3 -->

The dots are the measured means and the whiskers the maxima; the curve is the formula. Notice two things. At $m = 4d$ (the slides' example) the guarantee is $(1.5)^2 = 2.25$ and the worst of 200 trials is 1.60, so the guarantee holds with room to spare; the guarantee is not tight. And at $m = 2d$ the ratio is already 2: when the sketch has barely more rows than there are unknowns, the sketched problem is almost interpolating its data and the solution is noisy.

The slides add an empirical plot, for $d = 500$ and $n \in \{1024, 2048, 4096\}$: the approximation ratio $f(\hat x)/f(x^\ast)$ against a control parameter $\alpha \in [0, 1]$, where the sketch size is $m = 2\alpha\operatorname{rank}(A)$, with a vertical axis running to 70. We do not read values off those curves. The formula above says what to expect: at $\alpha = 1$ ($m = 2d$) the mean ratio is about 2, and it grows without bound as $m$ approaches $d + 1$, that is as $\alpha$ approaches $1/2$.

### Support vector machines

The slides apply the same template to classification. Given pairs $(b_i, z_i) \in \mathbb{R}^d \times \{-1, +1\}$ (feature vector, label), the squared-hinge SVM is

$$
w^\ast = \arg\min_{w\in\mathbb{R}^d} \sum_{i=1}^n \max\{0,\; 1 - z_i\langle w, b_i\rangle\}^2 + \tfrac12\lVert w\rVert_2^2 .
$$

Its dual problem, with $A = [b_1, \ldots, b_n]\operatorname{diag}(z)$ (a $d \times n$ matrix), is

$$
x^\ast = \arg\min_{x \in \mathbb{R}^n_+,\ \mathbf 1^T x = 1} \lVert Ax\rVert_2^2 ,
$$

a least squares problem over the probability simplex: it has the form of the constrained template above with $y = 0$ and $C$ the simplex. The slides stop at this observation. Our reading, not stated on the slides, is that when the number of features $d$ is large, a sketch acting on that long dimension turns it into the smaller problem $\min_{x \in C}\lVert SAx\rVert_2^2$ with $S \in \mathbb{R}^{m \times d}$, and Theorem 12.4 (with $y = 0$, so that $U = \operatorname{range}(A)$) applies verbatim, because its proof used nothing about $C$ except that both $x^\ast$ and $\hat x$ lie in it.

## 12.9 Newton sketch

### From sketched least squares to sketched Newton

Sketching a *single* least squares problem is one thing. Most interesting problems have the form $\min_{x\in C} g(Ax)$ for a general convex $g$, and are solved by Newton's method, whose step with Hessian $\nabla^2 f(x_t)$ is

$$
x_{t+1} = \arg\min_{x\in C}\; \langle \nabla f(x_t),\, x - x_t\rangle + \tfrac12\bigl\lVert \nabla^2 f(x_t)^{1/2}(x - x_t)\bigr\rVert_2^2 .
$$

(Here $\nabla^2 f(x_t)^{1/2}$ denotes a square root of the Hessian: any matrix $H_t$, possibly rectangular, with $H_t^T H_t = \nabla^2 f(x_t)$. Then $\lVert H_t v\rVert_2^2 = v^T\nabla^2 f(x_t)\,v$, which is the quadratic term of Newton's model.) The quadratic term is a least-squares objective in the matrix $\nabla^2 f(x_t)^{1/2}$, so we may sketch it. The slides define the **Newton sketch**

$$
x_{t+1} = \arg\min_{x\in C}\; \langle \nabla f(x_t),\, x - x_t\rangle + \tfrac12\bigl\lVert S_t\,\nabla^2 f(x_t)^{1/2}(x - x_t)\bigr\rVert_2^2 ,
$$

with a fresh random matrix $S_t$ at every iteration. The slides state that it converges for self-concordant functions (Chapter 11); we do not prove this. In the unconstrained case, setting the gradient of the objective to zero gives the closed form

$$
\Delta x_t = -\bigl(H_t^T S_t^T S_t H_t\bigr)^{-1}\nabla f(x_t), \qquad H_t = \nabla^2 f(x_t)^{1/2},
$$

provided $S_t H_t$ has full column rank. It is Newton's method with the Hessian $H_t^T H_t$ replaced by the sketched Hessian $H_t^T S_t^T S_t H_t$.

Why is it a sensible replacement? For Gaussian $S$ with independent $N(0,1/m)$ entries, $\mathbb{E}\,[S^T S] = I$: the $(j,k)$ entry of $S^TS$ is $\sum_{i=1}^m S_{ij}S_{ik}$, whose expectation is $m\cdot\tfrac1m\,\delta_{jk}$. Therefore $\mathbb{E}\,[H^TS^TSH] = H^TH$: the sketched Hessian is an *unbiased* estimate of the true one. The estimate is noisy; the rest of the section is about whether that noise is acceptable.

### Application: linear programming

The slides take a linear program in inequality form, with $A \in \mathbb{R}^{n \times d}$ having rows $a_i^T$,

$$
\min\; \langle c, x\rangle \quad\text{subject to}\quad Ax \le b,
$$

solved by an interior-point method on the log-barrier objective $f(x) = c^T x - \sum_{i=1}^n \log(b_i - a_i^T x)$ (the slides first write a barrier weight $\mu$ in front of the sum and then drop it; we take it to be 1). Differentiating, $\nabla f(x) = c + \sum_i a_i/(b_i - a_i^Tx)$ and

$$
\nabla^2 f(x) = A^T \operatorname{diag}\!\Bigl(\frac{1}{(b_i - a_i^Tx)^2}\Bigr)A,
\qquad
\nabla^2 f(x)^{1/2} = \operatorname{diag}\!\Bigl(\frac{1}{\lvert b_i - a_i^Tx\rvert}\Bigr)A .
$$

Forming the Hessian exactly costs $O(nd^2)$ operations, the product of an $n \times d$ matrix with its own transpose. The sketched Hessian root $S\,\operatorname{diag}(1/\lvert b_i - a_i^Tx\rvert)A$ is an $m \times d$ matrix, and forming the sketched Hessian from it costs $O(md^2)$. The slides advertise the saving as $n \to m$, with $m$ a small multiple of $d$.

> **Worked example 12.7: one LP, exact Newton against Newton sketch**
>
> Beyond the course. Take $d = 10$ variables and $n = 2020$ constraints: 2000 random rows (Gaussian rows $a_i$ with $b_i = 1 + \lvert\text{Gaussian}\rvert$) plus the box constraints $-1 \le x_j \le 1$ (20 rows), so the problem is bounded and $x = 0$ is strictly feasible. Minimize the barrier objective $f(x) = c^Tx - \sum\log(b_i - a_i^Tx)$ from $x_0 = 0$, with a backtracking line search, using either the exact Newton step or the Newton sketch with a Gaussian $S_t \in \mathbb{R}^{40 \times 2020}$ ($m = 4d$), redrawn at each step. Reference value $f^\ast$ from the exact run.
>
> Exact Newton: after one step $f - f^\ast = 2.1\cdot 10^{-3}$; after two steps $2.5\cdot 10^{-9}$. Newton sketch: $f - f^\ast$ is $2.43$, $0.80$, $0.13$, $0.041$, $0.013$, $0.0043$ after steps 1 to 6, and $7.9\cdot 10^{-7}$ after step 11. So the sketch converges, but linearly (roughly a constant factor per step) and needs about five times as many iterations as exact Newton for the same accuracy.
>
> Cost, in the slides' counting: exact Hessian $nd^2 = 2020\cdot 100 = 202\,000$; sketched $md^2 = 40 \cdot 100 = 4000$, a saving of 50 per step. Over the whole run to $f - f^\ast < 10^{-6}$: $2 \cdot 202\,000 = 404\,000$ against $11 \cdot 4000 = 44\,000$, about a factor of 9.

<!-- visual:f12-4 -->

On a logarithmic vertical axis, exact Newton's curve plunges (quadratic convergence, two steps), while the sketched curve descends along a nearly straight line, which means linear convergence at a fixed rate. The sketch trades the fast local convergence of Newton's method for much cheaper steps.

> **Warning: the cost of applying $S$**
>
> The count $O(md^2)$ above tacitly assumes that $S H$ can be formed cheaply. With a dense Gaussian $S$, forming the product costs $m\,n\,d = 40 \cdot 2020 \cdot 10 = 808\,000$ multiply-adds per step in our example, four times *more* than forming the exact Hessian ($202\,000$). To realize the saving the sketch must be applied fast, with structured transforms (Hadamard-based, as in Section 12.10, or sparse sketches), which cost about $n\,d\log m$ or less. The slides report experiments for sketch sizes $m = d$ and $m = 4d$ and a plot of optimality gap against CPU time on an LP with $n = 10\,000$, $d = 100$ comparing Newton's method, the Newton sketch and gradient descent, offered as evidence that the sketch pays off in wall-clock time; we neither reproduce those curves nor read values off them.

## 12.10 Randomized preconditioners for conjugate gradients

Sketching can also be used not to replace the problem but to *precondition* CG on it. The course's Exercise 10.4 develops this for the overdetermined least squares problem

$$
\text{minimize}\;\; \tfrac12\lVert Ax - b\rVert_2^2, \qquad A \in \mathbb{R}^{m \times n},\ m \gg n,
$$

whose normal equations are $A^TA\,x = A^Tb$. CG can run on these equations using only products with $A$ and $A^T$ (never forming $A^TA$), at a cost of $4mn$ flops per step. The convergence rate of CG depends on $\kappa(A^TA) = \kappa(A)^2$, which can be huge. We want a preconditioner $M \approx (A^TA)^{-1}$.

### The construction

Let $m = 2^i$ (a power of two). The exercise uses the **Hadamard matrix** $\mathrm{H}_m$ of order $m$, defined by $\mathrm{H}_2 = \begin{bmatrix}1&1\\1&-1\end{bmatrix}$ and $\mathrm{H}_m = \begin{bmatrix}\mathrm{H}_{m/2} & \mathrm{H}_{m/2}\\ \mathrm{H}_{m/2} & -\mathrm{H}_{m/2}\end{bmatrix}$. Its normalized version $\mathrm{H}_m^{\mathrm{norm}} = \mathrm{H}_m/\sqrt m$ satisfies $\mathrm{H}^{\mathrm{norm}\,T}_m\mathrm{H}^{\mathrm{norm}}_m = I$, and the recursive structure lets us compute $\mathrm{H}_m v$ in $O(m\log m)$ operations rather than $m^2$. (The notation $\mathrm{H}_m$ here is the Hadamard matrix; it is unrelated to the Hessian $H$.) The sketch is

$$
\Phi = R\,\mathrm{H}^{\mathrm{norm}}_m\,S \in \mathbb{R}^{(n+p)\times m},
$$

where $S = \operatorname{diag}(S_{11},\ldots,S_{mm})$ has random signs $\pm1$, and $R$ is a row-selection matrix: each of its $n+p$ rows contains a single 1, in distinct random columns ($p$ is a small integer, 20 in the exercise). The preconditioner is defined through its inverse:

$$
M^{-1} = A^T\Phi^T\Phi A \in \mathbb{R}^{n \times n}, \qquad M = (A^T\Phi^T\Phi A)^{-1}.
$$

In words: mix the rows with random signs and a Hadamard transform, keep $n+p$ randomly chosen rows of the mixed matrix, and use the Gram matrix of that small matrix $B = \Phi A$ as a stand-in for the Gram matrix of the large one. Mixing matters. Without it, sampling rows can miss everything, as in Worked example 12.6. With it, each entry of $\mathrm{H}^{\mathrm{norm}}S\,e_m$ has the magnitude $1/\sqrt m$: the single heavy row of Example 12.6 is spread evenly over all $m$ rows, so any subset captures its share.

### Why it preconditions: a proof

> **Theorem 12.5 (an embedding bounds the preconditioned condition number)**
>
> Let $B = \Phi A$ have full column rank, let $M = (B^TB)^{-1}$, and suppose that for some $0 \le \varepsilon < 1$, $(1-\varepsilon)\lVert Au\rVert^2 \le \lVert Bu\rVert^2 \le (1+\varepsilon)\lVert Au\rVert^2$ for all $u \in \mathbb{R}^n$. Then every eigenvalue of $M^{1/2}A^TAM^{1/2}$ lies in $[1/(1+\varepsilon),\ 1/(1-\varepsilon)]$, so $\kappa(M^{1/2}A^TAM^{1/2}) \le (1+\varepsilon)/(1-\varepsilon)$.

**Proof.** The matrices $M^{1/2}CM^{1/2}$ (with $C = A^TA$) and $MC$ are similar (conjugate by $M^{1/2}$), so they have the same eigenvalues, and these eigenvalues $\mu$ satisfy $Cu = \mu\,B^TB\,u$ for some $u \ne 0$. Multiply by $u^T$: $\mu = u^TA^TAu/(u^TB^TBu) = \lVert Au\rVert^2/\lVert Bu\rVert^2$, which lies in $[1/(1+\varepsilon), 1/(1-\varepsilon)]$ by hypothesis. ∎

This is the same subspace-embedding property as in Theorem 12.4, now for the subspace $\operatorname{range}(A)$, and the same flavor of conclusion. One caution about scale: the exercise's $\Phi$ keeps $s = n + p$ of the $m$ rows of an orthogonal matrix without rescaling them, so $\lVert \Phi v\rVert^2$ is typically about $(s/m)\lVert v\rVert^2$, not $\lVert v\rVert^2$, and the hypothesis can only hold for the rescaled matrix $\sqrt{m/s}\,\Phi$. Rescaling $B$ by a constant multiplies $M$, and every eigenvalue of $M^{1/2}A^TAM^{1/2}$, by a constant, so it leaves the condition number unchanged. The bound $\kappa \le (1+\varepsilon)/(1-\varepsilon)$ therefore holds for the unscaled preconditioner as soon as $\sqrt{m/s}\,\Phi$ is an $\varepsilon$-embedding. For example, with $\varepsilon = 1/2$, $\kappa \le 3$, and PCG's bound $2\bigl((\sqrt3 - 1)/(\sqrt3 + 1)\bigr)^k \le 10^{-8}$ is met after $k = 15$ steps, *regardless of how ill-conditioned $A$ was*.

### Cost accounting (Exercise 10.4(a)–(d))

We count a multiply-add as 2 flops and keep leading terms. With $s = n + p$ the number of selected rows:

- Forming $B = \Phi A$: apply the signs ($mn$ operations) and a fast Hadamard transform to each of the $n$ columns ($n\,m\log_2 m$ additions); selecting rows is free.
- Forming $M^{-1} = B^TB$: $2sn^2$ flops. Obtaining $M$ by inverting costs another $n^3$; but to apply $M$ we only need a Cholesky factorization of $M^{-1}$ ($n^3/3$ flops) and two triangular solves per application ($2n^2$ flops).
- Forming $A^TA$ the naive way: $2mn^2$ flops. Computing $A^TAv$ as $A^T(Av)$ instead: $4mn$ flops.
- PCG for $k$ iterations: setup plus $k\,(4mn + 2n^2)$ flops. Direct solution of the normal equations: $2mn^2 + n^3/3$ flops, plus lower-order terms.

> **Worked example 12.8: the exercise's data**
>
> Take $m = 4096$, $n = 400$, $p = 20$ (so $s = 420$), $A = G\operatorname{diag}(\mathrm{linspace}(0.001, 100, n))$ with $G$ a Gaussian matrix, as in the exercise. Flop counts: $B$: $400\cdot 4096\cdot 12 + 400\cdot 4096 \approx 2.13\cdot 10^7$; $B^TB$: $2\cdot 420 \cdot 400^2 = 1.344\cdot 10^8$; Cholesky: $2.13\cdot 10^7$. Setup total $\approx 1.77\cdot 10^8$. Per iteration, $4mn + 2n^2 = 6\,553\,600 + 320\,000 = 6\,873\,600$. Direct: $2mn^2 + n^3/3 \approx 1.33\cdot 10^9$. PCG wins if $1.77\cdot 10^8 + 6.87\cdot 10^6\,k < 1.33\cdot 10^9$, i.e. for $k < 168$.
>
> Numerical results (our run, seed 104): $\kappa(A^TA) \approx 1.3\cdot 10^{10}$; with $s = 420$ rows, $\kappa(M^{1/2}A^TAM^{1/2}) \approx 3\cdot 10^3$, an improvement of more than six orders of magnitude, but far from the small condition number that a good embedding would give through Theorem 12.5: with $s = 420$ barely above $n = 400$, the rescaled sketch is not an $\varepsilon$-embedding for any modest $\varepsilon$ (the theorem's conclusion is only as good as its hypothesis). Plain CG needs 674 iterations to reach relative residual $10^{-8}$, and PCG 242. That is more than 168 iterations, so *PCG does not beat the direct solver here*. With $s = 1600$ rows ($4n$), $\kappa \approx 5.8$, PCG needs only 21 iterations, and the total flops drop below the direct count (Exercise 12.14 asks for the numbers). A heuristic from random matrix theory (the Marchenko–Pastur law for the extreme singular values of an $s \times n$ Gaussian matrix; not proved here) predicts $\kappa \approx \bigl((1+\sqrt{n/s})/(1-\sqrt{n/s})\bigr)^2$ for Gaussian-like sketches; for $s = 1600$ that is $9$, and for $s=420$ it is about $6700$, consistent in order of magnitude with what we measured.

The lesson matches the slides' general warning about tuning: the sketch size is a real design parameter. A sketch just above the number of unknowns is too noisy, and the savings appear only when $m \gg n$ and the sketch is a few times $n$.

## 12.11 The software stack: BLAS and LAPACK

### Why this matters, and the one rule

Everything in this chapter ends up as matrix arithmetic. The slides ("Numerical Linear Algebra Software", based on slides by Michael Grant) open with a statement of fact: most memory and computation time in optimization methods is spent on numerical linear algebra, namely constructing linear systems (Newton or KKT systems, via matrix-matrix and matrix-vector products) and solving them (factoring, forward and backward substitution). So "knowing about numerical linear algebra is a good thing".

The recommended workflow has a surprising rule: **don't write numerical linear algebra software yourself**. Rely on mature libraries; then you focus on the higher-level algorithm, and your code is more portable, less buggy and "sometimes much faster". Prototyping in Matlab or Octave is fine, but you will want a real language (C, C++, Python) when the problem is very large or structured, when speed is critical, when the algorithm is embedded in a larger system, or when you want to avoid proprietary software. Even in Matlab, the linear algebra runs on standard free libraries. The grandfather of the free repositories is Netlib (netlib.org), maintained by the University of Tennessee, Oak Ridge National Laboratory and colleagues; much of its code is public domain or freely licensed, and much of it is Fortran 77.

### BLAS: three levels

The **Basic Linear Algebra Subroutines (BLAS)** are a standard set of kernel routines, created and organized in three levels:

| Level | Years | Work | Operations |
|---|---|---|---|
| 1 | 1973 to 1977 | $O(n)$ vector operations | scaling, $\alpha x + y$, dot products, norms $\lVert x\rVert_2$, $\lVert x\rVert_1$ |
| 2 | 1984 to 1986 | $O(n^2)$ matrix-vector operations | $\alpha Ax + \beta y$, rank-1 updates $A + \alpha xy^T$, rank-2 updates, triangular solves |
| 3 | 1987 to 1990 | $O(n^3)$ matrix-matrix operations | $\alpha AB + \beta C$, rank-$k$ updates $\alpha AA^T + \beta C$, rank-$2k$ updates, triangular solves with many right-hand sides |

Routine names follow a Fortran-inspired convention. The C interface (CBLAS) writes it as `cblas_` followed by a data-type letter, then a matrix-structure code (levels 2 and 3 only), then the operation:

| Data type | meaning | Structure | meaning | Operation | meaning |
|---|---|---|---|---|---|
| `s` | single real | `ge` | general | `mv` | $y \leftarrow \alpha Ax + \beta y$ |
| `d` | double real | `sy` | symmetric | `sv` | $x \leftarrow A^{-1}x$ (triangular only) |
| `c` | single complex | `tr` | triangular | `r` | $A \leftarrow A + xx^T$ |
| `z` | double complex | `tp`, `tb` | packed or banded triangular | `r2` | $A \leftarrow A + xy^T + yx^T$ |
| | | `sp`, `sb` | packed or banded symmetric | `mm` | $C \leftarrow \alpha AB + \beta C$ |
| | | `hy`, `hp`, `hn` | Hermitian variants | `r2k` | $C \leftarrow \alpha AB^T + \alpha BA^T + \beta C$ |
| | | `gb` | banded general | | |

A caution on the Hermitian codes: the extracted slide prints `hy` and `hn`, but the standard BLAS names use `he` (Hermitian), `hp` (packed Hermitian) and `hb` (banded Hermitian), as in `cblas_zhemv` and `cblas_zhbmv`; use `he` and `hb` when decoding real routine names. Level-1 routines have no structure code: `cblas_ddot` is the double-precision dot product, and the others are `axpy` ($y \leftarrow \alpha x + y$), `nrm2` (the Euclidean norm) and `asum` (the $\ell_1$ norm). At the higher levels, `cblas_dtrmv` is a double-precision real triangular matrix-vector product, and `cblas_dsyr2k` a double-precision real symmetric rank-$2k$ update. (We have added the reading `ssbmv` = single, symmetric banded, matrix-vector.)

### Why higher levels are faster

The slides' advice: always choose a higher-level BLAS routine over multiple calls to a lower-level one. The example is the update $A \leftarrow A + \sum_{i=1}^k x_i y_i^T$ with $A \in \mathbb{R}^{m\times n}$. One can make $k$ calls to the Level-2 routine `cblas_dger` (one rank-1 update each), or one call to the Level-3 routine `cblas_dgemm` with $X = [x_1\cdots x_k]$ and $Y = [y_1\cdots y_k]$, computing $A \leftarrow A + XY^T$. The two do identical arithmetic, $2kmn$ flops; the second is much faster. Why?

A computer spends time moving numbers between memory and the processor, as well as computing. The measure that matters is the **arithmetic intensity**: flops performed per number moved. Counting the minimum traffic of one call (reading the inputs and writing the output once) and taking $n = 1000$:

- `axpy` ($y \leftarrow \alpha x + y$): $2n$ flops, $3n$ numbers moved (read $x$ and $y$, write $y$): intensity $2/3$.
- `gemv` ($y \leftarrow Ax + y$): $2n^2$ flops, about $n^2$ numbers (the matrix dominates): intensity about 2.
- `gemm` ($C \leftarrow AB + C$, all $n \times n$): $2n^3$ flops, $4n^2$ numbers moved (read $A$, $B$, $C$, write $C$): intensity $n/2 = 500$.

Level 1 and Level 2 do a bounded handful of flops per number fetched, so they are limited by memory speed. Level 3 does hundreds, so a good implementation can keep the processor busy. In the rank-1 update, each of the $k$ calls reads and rewrites all $mn$ entries of $A$, giving an intensity of about 1 flop per number. One `dgemm` touches $A$ once, moves $X$ and $Y$, and does all $2kmn$ flops: for $m = n = 1000$ and $k = 64$ the intensity is $2kmn/(2mn + mk + nk) = 1.28\cdot 10^8/2\,128\,000 \approx 60$, sixty times better. Exercise 12.16 asks you to reproduce these numbers.

This is the practical reason to *organize an algorithm around matrix-matrix products* when possible, and one reason that block algorithms (processing several vectors at once) beat vector-at-a-time ones.

### Is BLAS really necessary?

The slides show a three-line triple loop in C for $A \leftarrow A + XY^T$ and ask why not write it yourself. The answer: tuned BLAS typically run "10 times or more" faster than home-made loops, because the library is tuned to the processor and cache sizes. The technique is **blocking**: split the matrices into blocks that fit into cache, so that each block is fetched once and reused many times. For the update above, partition $A$, $X$, $Y$ into blocks, $A = \begin{bmatrix} A_{11} & A_{12}\\ A_{21} & A_{22}\end{bmatrix}$, $X = \begin{bmatrix} X_1\\ X_2\end{bmatrix}$, $Y = \begin{bmatrix} Y_1\\ Y_2\end{bmatrix}$. Then $A_{ij} \leftarrow A_{ij} + X_iY_j^T$ for each pair $(i, j)$: four smaller updates, each one fitting in cache. The best block size and ordering depend on the processor architecture, cache and memory, which is why libraries are specialized: ATLAS (Automatically Tuned Linear Algebra Software) uses automated code generation and testing to produce an optimized BLAS for a specific machine.

### LAPACK

The **Linear Algebra PACKage (LAPACK)** contains routines for solving linear systems and computing common matrix factorizations. According to the slides its first release was February 1992 and the version they describe is 3.0 (May 2000); it supersedes EISPACK and LINPACK, supports the same data types and matrix structures as BLAS, and *uses BLAS for its internal computations* (so the speed of LAPACK is the speed of BLAS). Its routines fall in three categories: auxiliary routines, computational routines, and driver routines.

- **Computational routines** perform single tasks: factorizations ($LU$, Cholesky $LL^T$/$LL^H$, $LDL^T$/$LDL^H$, $QR$, $LQ$, and generalized $QR$ and $RQ$), symmetric/Hermitian and nonsymmetric eigenvalue decompositions, singular value decompositions, and generalized eigenvalue and singular value decompositions.
- **Driver routines** call a sequence of computational routines to solve standard problems: linear equations $AX = B$, linear least squares $\min_x\lVert b - Ax\rVert_2$, least-norm problems $\min\lVert y\rVert_2$ subject to $d = By$, and generalized least squares problems.

LAPACK, BLAS and their cousins can be called from C, C++, Java, Python and others. The slides also list "native" alternatives, such as Boost uBlas and the Matrix Template Library (C++), NumPy/SciPy and CVXOPT (Python), and JAMA (Java).

### A worked LAPACK example: the KKT system

Newton's method for an equality-constrained problem (Chapter 11's setting) solves a KKT system. The slides use

$$
\begin{bmatrix} H & A^T\\ A & 0\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix} = \begin{bmatrix} a\\ b\end{bmatrix},\qquad x \in \mathbb{R}^n,\ y\in\mathbb{R}^m,\ H = H^T \succ 0,\ A \in \mathbb{R}^{m \times n},\ m < n .
$$

(The slides write the second unknown as $v$ in one place; we call it $y$ throughout.)

**Option 1.** Call the driver routine `dsysv`, which uses the computational routine `dsytrf` to compute a permuted $LDL^T$ factorization of the whole KKT matrix, $\begin{bmatrix} H & A^T\\ A & 0\end{bmatrix} = PLDL^TP^T$, and then solves with it. (The permutation $P$ comes from pivoting. For a general symmetric indefinite matrix, factoring in a fixed order can break down on a zero pivot or be numerically unstable, so `dsytrf` chooses its pivots on the fly from the numerical values. For this particular KKT matrix, with $H \succ 0$ and $A$ of full row rank, the natural order does work: eliminating $x$ first leaves the negative definite block $-AH^{-1}A^T$. That is exactly the structure Option 2 exploits.)

**Option 2: block elimination.** We assume that $A$ has full row rank, so that $AH^{-1}A^T$ is positive definite and therefore invertible. (The KKT matrix itself is nonsingular exactly when this holds.) From the first block row, $x = H^{-1}(a - A^Ty)$. Substituting into the second row $Ax = b$ gives $AH^{-1}a - AH^{-1}A^Ty = b$, so

$$
y = (AH^{-1}A^T)^{-1}(AH^{-1}a - b), \qquad x = H^{-1}a - H^{-1}A^Ty .
$$

In practice: solve $H\,[Z\ \ w] = [A^T\ \ a]$ with a symmetric driver routine (one factorization of $H$, $m + 1$ right-hand sides); form $AZ = AH^{-1}A^T$ and solve $(AZ)y = Aw - b$ with the driver again; set $x = w - Zy$. The advantage, highlighted in the slides, is that *structure in $H$ can be exploited*, for example if $H$ is banded, which the generic option-1 factorization cannot see. The price is two solves instead of one.

> **Worked example 12.9: block elimination on a tiny KKT system**
>
> Let $H = \operatorname{diag}(2, 4)$, $A = \begin{bmatrix} 1 & 1\end{bmatrix}$, $a = (2, 4)$, $b = 1$. Then $H^{-1}a = (1, 1)$, $H^{-1}A^T = (1/2,\, 1/4)$ and $AH^{-1}A^T = 3/4$. So $y = (AH^{-1}a - b)/(3/4) = (2 - 1)/(3/4) = 4/3$ and $x = (1,1) - (1/2,\, 1/4)\cdot\tfrac43 = (1/3,\, 2/3)$. Check: $Ax = 1 = b$, and $Hx + A^Ty = (2/3 + 4/3,\ 8/3 + 4/3) = (2, 4) = a$.

## 12.12 Sparse matrices and sparse factorizations

### What sparse means, and what it saves

A matrix $A \in \mathbb{R}^{m\times n}$ is **sparse** if it has "enough zeros that it pays to take advantage of them" (a remark of J. Wilkinson quoted in the slides). In practice the number of nonzeros $\mathrm{nnz}$ is much smaller than $mn$. The savings (slides):

- Storage in double precision: dense $8mn$ bytes; sparse about $16\,\mathrm{nnz}$ bytes or less, depending on the format.
- The product $y \leftarrow y + Ax$: dense $mn$ multiply-adds; sparse $\mathrm{nnz}$.
- A triangular solve $x \leftarrow T^{-1}x$ with $T \in \mathbb{R}^{n\times n}$: dense $n^2/2$; sparse $\mathrm{nnz}$.

For the logistic regression Hessian of Section 12.1 ($n = 10^4$, about $5\cdot 10^5$ nonzeros): dense storage is $8 \cdot 10^8$ bytes, 800 MB; sparse storage about $16\cdot 5\cdot 10^5 = 8$ MB.

### Storage formats

The simplest scheme, which the slides say is typically not used, is a list of triples $(i, j, A_{ij})$. The common **column compressed** format stores an array of pairs (value, row index) for all nonzeros, column by column, and an array of pointers into it marking where each column starts. For high-end work exotic data structures are used, and "sadly, no universal standard (yet)" exists. There is likewise no standard sparse BLAS: the "official" Sparse BLAS exists, but libraries such as SciPy, PySparse, CVXOPT, Boost uBlas, the Matrix Template Library and SparseLib++ each provide their own.

> **Worked example 12.10: a 4 by 4 matrix in column compressed form**
>
> $A = \begin{bmatrix} 5 & 0 & 0 & 1\\ 0 & 4 & 0 & 0\\ 2 & 0 & 3 & 0\\ 0 & 0 & 0 & 6\end{bmatrix}$ has $\mathrm{nnz} = 6$. Column by column the (value, row) pairs are column 0: (5, 0), (2, 2); column 1: (4, 1); column 2: (3, 2); column 3: (1, 0), (6, 3). Stored as values $[5, 2, 4, 3, 1, 6]$, row indices $[0, 2, 1, 2, 0, 3]$ and column pointers $[0, 2, 3, 4, 6]$ (column $j$ occupies positions $\text{ptr}[j]$ up to but excluding $\text{ptr}[j+1]$). The product with $x = (1,1,1,1)$ is computed by looping over the 6 stored entries: $y_0 = 5 + 1 = 6$, $y_1 = 4$, $y_2 = 2 + 3 = 5$, $y_3 = 6$.

### Sparse factorizations and the problem of fill-in

Libraries for factoring and solving sparse systems include SuiteSparse (Tim Davis; the "most comprehensive"), SuperLU, TAUCS and SPOOLES. They typically provide $A = PLL^TP^T$ (sparse Cholesky), $A = PLDL^TP^T$ for symmetric indefinite systems, and $A = P_1LU P_2^T$ for general matrices, where $P$, $P_1$, $P_2$ are permutations (the **orderings**).

Why permutations? Because the factor of a sparse matrix can be much *denser* than the matrix; the new nonzeros are called **fill-in**. The slides give a vivid example, an "arrow" matrix: a $50 \times 50$ symmetric positive definite matrix whose first row and first column, and diagonal, are nonzero (so $\mathrm{nnz} = 50 + 2\cdot 49 = 148$).

<!-- visual:f12-5 -->

Left: the arrow matrix, 148 nonzeros. Centre: its Cholesky factor with no permutation, which has $1275 = 50\cdot 51/2$ nonzeros: the factor is completely full. Right: the factor after moving the dense row and column to the end (the slides' permutation $1 \to n$; any ordering that eliminates variable 1 last gives the same count, and we used the reversal $1, \ldots, n \to n, \ldots, 1$), 99 nonzeros: the diagonal (50) plus one dense row (49). Same matrix, same equations, a factorization that is thirteen times sparser. The mechanism: eliminating variable 1 first couples all the other variables to each other (fill everywhere); eliminating it last couples nothing.

Finding the ordering that gives the sparsest factor is a hard problem in general, but "several simple heuristics are very effective" (for instance the minimum-degree idea: always eliminate a variable with few remaining neighbours first), and more exotic methods such as nested dissection can work very well.

For Cholesky, the ordering can be chosen from the sparsity pattern of $A$ alone, without looking at its numerical values. The reason is that a positive definite matrix can be factored stably in any order, so no pivoting for numerical safety is needed. This allows a two-stage process: **symbolic factorization** (choose the ordering and determine the pattern of $L$) and **numerical factorization** (fill in the values). When many systems with the same sparsity pattern must be solved, as in an interior-point method where only the numbers change from iteration to iteration, the symbolic stage is done once, and more effort can go into the ordering because it is amortized. For the $LDL^T$ factorization of an indefinite matrix the ordering generally has to be chosen on the fly, since it must also keep the pivots numerically safe.

Fill-in explains the logistic regression example of Section 12.1: 500 000 nonzeros in the Hessian, 30 million in the factor. A matrix-free method avoids storing either.

### Other methods

The slides close with directions we have touched or only list: iterative methods for sparse and structured linear systems (CG is the prime example); parallel and distributed methods (MPI); and **fast linear operators**, such as fast Fourier transforms (FFTs), convolutions and state-space system simulations, which apply a dense-looking matrix in $O(n\log n)$ operations or less. The Hadamard transform of Section 12.10 is another one. Each such operator can be plugged into CG, which only needs $v \mapsto Av$.

## 12.13 Which method for which problem?

The chapter's methods answer different bottlenecks. The table summarizes when each is the natural tool.

| Situation | Natural tool | Why |
|---|---|---|
| Moderate $n$, dense Hessian | Newton with dense Cholesky (LAPACK) | $n^3/3$ flops is cheap; most reliable |
| Large $n$, sparse Hessian with a sparse factor | Newton with sparse Cholesky and a good ordering | exploits sparsity; symbolic phase done once |
| Large $n$, Hessian given as a product $v \mapsto Hv$ or with a dense factor | Truncated Newton with PCG | no factorization, small memory |
| Interior-point method with a huge number of variables | Truncated Newton primal-dual with PCG | needs a good preconditioner; ill-conditioning grows |
| Tall data matrix, $n \gg d$ | Sketched least squares or Newton sketch | work per Hessian drops from $nd^2$ to about $md^2$, with a fast sketch |
| Tall least squares problem, CG too slow | Randomized preconditioner | $\kappa$ bounded by the embedding quality |
| Any of the above | Use BLAS, LAPACK and sparse libraries | tuned, tested, portable |

Honest limitations: truncated Newton is less reliable than Newton (the CG stopping rules need tuning, and the slides stress that tuning for interior-point methods is hard); sketched methods give approximate answers with randomness in the output and linear rather than quadratic local convergence; preconditioners help only to the extent that they capture the Hessian structure.

## 12.14 Exercises

1. **(Concept)** Let $A = \operatorname{diag}(1, 1, 4)$ and $b = (1, 1, 1)$. (a) Compute $x^{(1)}$ and $r^{(1)}$ of the Krylov sequence. (b) Show that $x^\ast \in \mathcal{K}_2$, and conclude how many CG steps are needed even though $n = 3$. (c) State the general principle.
2. **(Computation)** Run CG by hand on $A = \begin{bmatrix} 3 & 1\\ 1 & 2\end{bmatrix}$, $b = (1, 2)$, from $x = 0$. List $\alpha_0, \alpha_1, \beta_0$, the iterates, and check $r_0^Tr_1 = 0$ and the final answer.
3. **(Proof)** Show that for the Krylov sequence, $q(x^{(k)}) \le q(x^{(k-1)})$ and $\lVert x^{(k)} - x^\ast\rVert_A \le \lVert x^{(k-1)} - x^\ast\rVert_A$. (Hint: $q(x) = \tfrac12\lVert x - x^\ast\rVert_A^2 - \tfrac12\lVert x^\ast\rVert_A^2$.)
4. **(Computation)** Using the convergence bound of Section 12.4 with a target reduction of $10^{-6}$, how many CG steps suffice for $\kappa = 100$ and for $\kappa = 10\,000$? How many steps does the factor $(\kappa-1)/(\kappa+1)$ of gradient descent need for $\kappa = 10\,000$?
5. **(Computation)** For $H = \begin{bmatrix} 1 & 3\\ 3 & 100\end{bmatrix}$ compute $\kappa(H)$ and the condition number after diagonal preconditioning. Interpret the result.
6. **(Computation)** With $H = \begin{bmatrix} 2 & 0\\ 0 & 8\end{bmatrix}$ and $g = (4, 4)$, run CG on $Hv = -g$ from $v = 0$. For each iterate compute $\varphi(v) = \tfrac12 v^THv + g^Tv$ and $g^Tv$, and confirm Theorem 12.3.
7. **(Proof and computation)** (Adapted from Exercise 10.3(b).) Let $z$ be a descent direction ($g^Tz < 0$) and $\alpha^\ast = -g^Tz/(z^THz)$. (a) Show $\alpha^\ast > 0$ minimizes $\varphi(\alpha z)$ and that $\varphi(\alpha^\ast z) < 0$. (b) Show that CG started from $v^{(0)} = \alpha^\ast z$ yields iterates with $g^Tv^{(k)} < 0$ for all $k \ge 0$. (c) For $H$ and $g$ of Exercise 6 and $z = (0, -1)$, compute $v^{(0)}$, $\varphi(v^{(0)})$, and one CG step from $v^{(0)}$.
8. **(Computation)** Consider a quadratic with exact Newton-system residual ratio $\eta_k = \min(0.1, \lVert\nabla f(x_k)\rVert^{1/2})$ achieved at every iteration, starting from $\lVert\nabla f(x_0)\rVert = 1$. Using Proposition 12.1, tabulate the gradient norms for six iterations. What do you observe about the rate?
9. **(Computation)** (Application of Section 12.6.) Logistic data: $m = 3$ samples, $n = 2$ features, $x_1 = (1, 0)$, $x_2 = (0, 1)$, $x_3 = (1, 1)$, labels $b = (1, -1, 1)$, $\lambda = (0.5, 0.5)$. At $w = 0$ compute $\nabla f(0)$ and $\nabla^2 f(0)$, then compute $\nabla^2 f(0)z$ for $z = (1, 2)$ in two ways: from the explicit Hessian and as $A^T(D(Az)) + 2\Lambda z$.
10. **(Application)** For the slides' logistic instance ($n = 10^4$, about $5\cdot 10^5$ nonzeros in the Hessian, $3\cdot 10^7$ in its Cholesky factor, about $2\cdot 10^5$ nonzeros in $A$) estimate: (a) the memory of a dense Hessian, of the sparse Hessian ($16$ bytes per nonzero), and of the values of the Cholesky factor; (b) the flops of one Hessian-vector product $A^T(D(Az))$ and of one solve with the Cholesky factor (two triangular solves at $2\,\mathrm{nnz}$ flops each); (c) how many CG steps cost as much as one such solve.
11. **(Computation and concept)** In a model for tuning, suppose each Newton iteration reduces the gradient norm by the factor $\eta$ and needs $s(\eta) = \lceil \ln(2/\eta)/\ln(11/9)\rceil$ CG steps (the CG bound for $\kappa = 100$). Compute the total number of CG steps to reduce the gradient norm by $10^{-8}$ for $\eta \in \{0.5, 0.1, 0.01, 0.001\}$, and say which $\eta$ is cheapest.
12. **(Computation and proof)** Network rate control with $n = 2$ flows, $m = 2$ links, $R = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}$, $c = (1, 2)$, $f = (1/2, 1/2)$, $\lambda = (2/5, 3/10)$ and $t = 4$. (a) Show that $D_1 + R^TD_2R$ is positive definite for any positive $f$, $s$, $\lambda$ when $R$ has no zero columns, then compute $s$, $D_1$, $D_2$, $g_1$, $g_2$. (b) Solve for $\Delta f$ and $\Delta\lambda$. (c) For $D_2 = \operatorname{diag}(10^4, 10^{-4})$ and $D_1$ as in (a), compute $\kappa(D_1 + R^TD_2R)$ and the condition number after diagonal preconditioning.
13. **(Proof and concept)** (a) If $S$ is a $0.2$-subspace embedding for $U$, what cost ratio $f(\hat x)/f(x^\ast)$ does Theorem 12.4 guarantee, and what $\delta$ in the slides' notation does that correspond to? (b) Which $\varepsilon$ corresponds to $\delta = 0.1$? (c) In Worked example 12.6, find the smallest $\varepsilon$ for which the sub-sampling matrix is an $\varepsilon$-embedding of $U$, and explain why Theorem 12.4 gives nothing.
14. **(Application)** (Adapted from Exercise 10.4.) Redo the cost accounting of Worked example 12.8 with $s = 1600$ rows instead of 420: the setup flops, the per-iteration flops, the break-even iteration count $k^\ast$, and the total flops of PCG if it needs 21 iterations (what we measured). Compare with the direct solve.
15. **(Application)** (Adapted from Exercise 10.2.) $A = A_{\mathrm{blk}} + A_{\mathrm{sp}} \in \mathbf{S}^n_{++}$ where $A_{\mathrm{blk}}$ has $k = 20$ diagonal blocks of size $m = 50$ ($n = 1000$) and $A_{\mathrm{sp}}$ has $N = 5000$ nonzeros. Count flops (a) for a dense Cholesky solve; (b) per CG iteration; (c) for the Cholesky factorization of $A_{\mathrm{blk}}$ and per PCG iteration with $M = A_{\mathrm{blk}}^{-1}$ (apply $M$ by two block triangular solves, $m^2$ flops each block and solve); (d) the number of PCG iterations at which PCG's total cost equals the dense solve.
16. **(Concept and computation)** (a) Decode `cblas_zhemv`, `cblas_stbsv` and `cblas_dgemm`. (b) Compute the arithmetic intensities of `axpy`, `gemv` and `gemm` for $n = 1000$. (c) For $m = n = 1000$ and $k = 64$, compare the rank-1 update loop with one `gemm` call. (d) Which BLAS routine is best suited to forming $A^TDA$ with $D$ diagonal positive, and how?
17. **(Computation)** Solve the KKT system with $H = \operatorname{diag}(1, 2, 4)$, $A = \begin{bmatrix} 1 & 1 & 1\end{bmatrix}$, $a = (1, 2, 4)$, $b = 3$ by block elimination, and verify the result.

### Solutions

> **Solution 12.1**
>
> (a) $\mathcal{K}_1 = \operatorname{span}\{b\}$ with $b = (1,1,1)$. $b^Tb = 3$ and $b^TAb = 1 + 1 + 4 = 6$, so $x^{(1)} = \tfrac36 b = (1/2, 1/2, 1/2)$ and $r^{(1)} = b - Ax^{(1)} = (1/2, 1/2, -1)$.
>
> (b) $Ab = (1, 1, 4)$. The exact solution is $x^\ast = A^{-1}b = (1, 1, 1/4)$. We look for $\alpha b + \beta Ab = x^\ast$: the first coordinate gives $\alpha + \beta = 1$ and the third $\alpha + 4\beta = 1/4$, so $\beta = -1/4$, $\alpha = 5/4$. Hence $x^\ast = \tfrac54 b - \tfrac14 Ab \in \mathcal{K}_2$, so $x^{(2)} = x^\ast$ and CG stops after 2 steps.
>
> (c) $A^2b = (1, 1, 16)$ is again in $\operatorname{span}\{b, Ab\}$ because the coordinates 1 and 2 of every vector $A^jb$ coincide. In general the Krylov subspace stops growing when its dimension equals the number of distinct eigenvalues of $A$ for which $b$ has a nonzero component. Here $A$ has two distinct eigenvalues (1 and 4), so $\dim\mathcal{K}_k \le 2$ and CG needs at most 2 steps.

> **Solution 12.2**
>
> $r_0 = p_0 = (1, 2)$, $Ap_0 = (5, 5)$, $p_0^TAp_0 = 15$, $r_0^Tr_0 = 5$, so $\alpha_0 = 1/3$ and $x_1 = (1/3, 2/3)$. $r_1 = r_0 - \tfrac13(5,5) = (-2/3, 1/3)$, $r_1^Tr_1 = 5/9$, so $\beta_0 = (5/9)/5 = 1/9$.
>
> $p_1 = r_1 + \tfrac19 p_0 = (-2/3 + 1/9,\ 1/3 + 2/9) = (-5/9, 5/9)$. $Ap_1 = (-10/9, 5/9)$ and $p_1^TAp_1 = 50/81 + 25/81 = 75/81$, so $\alpha_1 = (5/9)/(75/81) = 3/5$. Then $x_2 = (1/3, 2/3) + \tfrac35(-5/9, 5/9) = (0, 1)$.
>
> Checks: $r_0^Tr_1 = -2/3 + 2/3 = 0$ and $Ax_2 = (0 + 1, 0 + 2) = (1, 2) = b$.

> **Solution 12.3**
>
> Expand $q$ around the minimizer: $q(x) = \tfrac12 x^TAx - b^Tx$ and $b = Ax^\ast$ give $q(x) = \tfrac12(x - x^\ast)^TA(x - x^\ast) - \tfrac12 x^{\ast T}Ax^\ast$, because $\tfrac12(x-x^\ast)^TA(x-x^\ast) = \tfrac12x^TAx - x^TAx^\ast + \tfrac12x^{\ast T}Ax^\ast$. So $q(x) = \tfrac12\lVert x-x^\ast\rVert_A^2 - \tfrac12\lVert x^\ast\rVert_A^2$, and minimizing $q$ over a set is the same as minimizing $\lVert x - x^\ast\rVert_A$ over it. Since $\mathcal{K}_{k-1} \subseteq \mathcal{K}_k$, the minimum over the larger set is no larger: $q(x^{(k)}) \le q(x^{(k-1)})$, and in the $A$-norm $\lVert x^{(k)} - x^\ast\rVert_A \le \lVert x^{(k-1)} - x^\ast\rVert_A$ (note $x^{(k-1)} \in \mathcal{K}_k$ is feasible for the $k$th problem).

> **Solution 12.4**
>
> The bound requires $2\rho^k \le 10^{-6}$ with $\rho = (\sqrt\kappa - 1)/(\sqrt\kappa + 1)$, i.e. $k \ge \ln(2\cdot 10^6)/\ln(1/\rho)$ with $\ln(2\cdot 10^6) = 14.509$.
>
> $\kappa = 100$: $\rho = 9/11$, $\ln(11/9) = 0.2007$, so $k \ge 72.3$: 73 steps.
>
> $\kappa = 10\,000$: $\rho = 99/101$, $\ln(101/99) = 0.02000$, so $k \ge 725.4$: 726 steps. Increasing $\kappa$ by a factor of 100 multiplied the count by about 10, the square root.
>
> Gradient descent with $(\kappa-1)/(\kappa+1) = 9999/10001$: $\ln(10001/9999) = 2.0\cdot 10^{-4}$, so about $14.509/(2.0\cdot 10^{-4}) \approx 72\,500$ steps, one hundred times more (it scales with $\kappa$, not $\sqrt\kappa$).

> **Solution 12.5**
>
> $\operatorname{tr} H = 101$, $\det H = 91$, so the eigenvalues are $(101 \pm \sqrt{101^2 - 364})/2 = (101 \pm \sqrt{9837})/2 = 100.091,\ 0.9092$ and $\kappa(H) = 110.09$. The diagonal is $(1, 100)$, so $M^{1/2}HM^{1/2} = \begin{bmatrix} 1 & 3/10\\ 3/10 & 1\end{bmatrix}$ (off-diagonal $3/\sqrt{1\cdot 100}$), with eigenvalues $1 \pm 0.3$ and $\kappa = 1.3/0.7 = 13/7 \approx 1.857$. The scale difference between the two variables (a factor 100 in the diagonal) was responsible for almost all of the ill-conditioning, and the diagonal removed it, leaving only the coupling.

> **Solution 12.6**
>
> $g^Tg = 32$, $g^THg = 2\cdot16 + 8\cdot16 = 160$. Iterate 1: $v^{(1)} = -\tfrac{32}{160}g = (-0.8, -0.8)$, $\varphi = \tfrac12(2\cdot0.64 + 8\cdot0.64) + (-3.2 - 3.2) = 3.2 - 6.4 = -3.2$, and $g^Tv^{(1)} = -6.4 < 0$. Iterate 2: the exact solution $v^{(2)} = (-2, -1/2)$, $\varphi = -5$, $g^Tv^{(2)} = -8 - 2 = -10 < 0$. The values $\varphi = 0 > -3.2 > -5$ decrease and $g^Tv < 0$ at every iterate $k \ge 1$, as Theorem 12.3 states; the formula $-\tfrac12(g^Tg)^2/(g^THg) = -\tfrac12\cdot1024/160 = -3.2$ matches.

> **Solution 12.7**
>
> (a) $\varphi(\alpha z) = \tfrac12\alpha^2 z^THz + \alpha g^Tz$ is a convex parabola in $\alpha$ (since $z^THz > 0$) with minimizer $\alpha^\ast = -g^Tz/(z^THz)$, positive because $g^Tz < 0$. Its value is $\varphi(\alpha^\ast z) = -\tfrac12(g^Tz)^2/(z^THz) < 0$.
>
> (b) CG started at $v^{(0)}$ minimizes $\varphi$ over $v^{(0)} + \mathcal{K}_k$ at step $k$, so $\varphi(v^{(k)}) \le \varphi(v^{(0)}) < 0$ for all $k \ge 0$. As in the proof of Theorem 12.3, $g^Tv^{(k)} = \varphi(v^{(k)}) - \tfrac12 v^{(k)T}Hv^{(k)} \le \varphi(v^{(k)}) < 0$.
>
> (c) $g^Tz = -4$, $z^THz = 8$, so $\alpha^\ast = 1/2$, $v^{(0)} = (0, -1/2)$ and $\varphi(v^{(0)}) = -\tfrac12\cdot16/8 = -1$. The initial residual is $r_0 = -g - Hv^{(0)} = (-4,-4) - (0,-4) = (-4, 0)$, and CG's first step has $\alpha = r_0^Tr_0/(r_0^THr_0) = 16/32 = 1/2$, giving $v^{(1)} = (0,-1/2) + \tfrac12(-4, 0) = (-2, -1/2)$: exactly the Newton step, with $\varphi = -5$. (The warm start's initial value $-1$ is worse than the $-3.2$ of a zero start after one step, but a single step from the warm start is already exact, because the residual happened to be an eigenvector of $H$.)

> **Solution 12.8**
>
> By Proposition 12.1, $\lVert g_{k+1}\rVert = \eta_k\lVert g_k\rVert$. With $\lVert g_0\rVert = 1$: $\eta_0 = \min(0.1, 1) = 0.1$, $\lVert g_1\rVert = 0.1$; $\eta_1 = \min(0.1, 0.3162) = 0.1$, $\lVert g_2\rVert = 0.01$; $\eta_2 = \min(0.1, 0.1) = 0.1$, $\lVert g_3\rVert = 10^{-3}$; $\eta_3 = \min(0.1, 0.03162) = 0.03162$, $\lVert g_4\rVert = 3.16\cdot10^{-5}$; $\eta_4 = 5.62\cdot10^{-3}$, $\lVert g_5\rVert = 1.78\cdot10^{-7}$; $\eta_5 = 4.22\cdot10^{-4}$, $\lVert g_6\rVert = 7.5\cdot10^{-11}$. The ratio $\lVert g_{k+1}\rVert/\lVert g_k\rVert = \eta_k$ shrinks as $\lVert g_k\rVert^{1/2}$, which means $\lVert g_{k+1}\rVert = \lVert g_k\rVert^{3/2}$ once the square root is the smaller term: superlinear convergence, with order $3/2$.

> **Solution 12.9**
>
> $A$ has rows $b_ix_i^T$: $(1, 0)$, $(0, -1)$, $(1, 1)$. At $w = 0$, $u = Aw = 0$, so $g_i = -\tfrac13\cdot\tfrac12 = -1/6$ and $h_i = \tfrac13\cdot\tfrac{1}{4} = 1/12$. Gradient: $A^Tg + 0 = -\tfrac16\bigl((1,0) + (0,-1) + (1,1)\bigr) = -\tfrac16(2, 0) = (-1/3, 0)$. Hessian: $A^TDA = \tfrac1{12}A^TA = \tfrac1{12}\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ and $2\Lambda = I$, so $\nabla^2f(0) = \begin{bmatrix} 7/6 & 1/12\\ 1/12 & 7/6\end{bmatrix}$.
>
> Explicit: $\nabla^2f(0)(1,2) = (7/6 + 2/12,\ 1/12 + 14/6) = (4/3,\ 29/12)$. Matrix-free: $Az = (1, -2, 3)$; $D(Az) = (1, -2, 3)/12$; $A^T(\cdot) = \tfrac1{12}\bigl(1\cdot(1,0) - 2\cdot(0,-1) + 3\cdot(1,1)\bigr) = \tfrac1{12}(4, 5)$; add $2\Lambda z = (1, 2)$: $(1/3 + 1,\ 5/12 + 2) = (4/3, 29/12)$. They agree.

> **Solution 12.10**
>
> (a) Dense: $8\cdot(10^4)^2 = 8\cdot10^8$ bytes = 800 MB. Sparse Hessian: $16\cdot5\cdot10^5 = 8\cdot10^6$ bytes = 8 MB. Cholesky factor values alone: $8\cdot3\cdot10^7 = 2.4\cdot10^8$ bytes = 240 MB (more with indices).
>
> (b) One Hessian-vector product: two sparse products with $A$ at 2 flops per nonzero each, $4\cdot2\cdot10^5 = 8\cdot10^5$ flops (plus $O(m+n)$ for the diagonal scalings). One Cholesky solve: two triangular solves at $2\cdot3\cdot10^7$ flops each, $1.2\cdot10^8$ flops.
>
> (c) $1.2\cdot10^8/(8\cdot10^5) = 150$. So 150 CG steps cost about one solve with the factor, and that is after the factor is *already* computed; the slides' 1600-second Newton time is mostly the price of building it (we cannot split the slides' total time further). Truncated Newton with $N_{\max} = 10$ spends 10 products per iteration, one-fifteenth of that.

> **Solution 12.11**
>
> Iterations needed: $\lceil 8/\log_{10}(1/\eta)\rceil$. Steps per iteration: $s(\eta) = \lceil\ln(2/\eta)/0.20067\rceil$.
>
> | $\eta$ | iterations | $s(\eta)$ | total |
> |---|---|---|---|
> | 0.5 | $\lceil 26.6\rceil = 27$ | $\lceil 6.9\rceil = 7$ | 189 |
> | 0.1 | 8 | $\lceil 14.9\rceil = 15$ | 120 |
> | 0.01 | 4 | $\lceil 26.4\rceil = 27$ | 108 |
> | 0.001 | $\lceil 2.67\rceil = 3$ | $\lceil 37.9\rceil = 38$ | 114 |
>
> The cheapest is $\eta = 0.01$ with 108 steps; the range from 0.1 to 0.001 is flat (108 to 120), while a loose $\eta = 0.5$ costs 75% more. Both extremes lose: too-loose steps need many outer iterations, too-tight ones waste CG steps on digits Newton does not need. This is what the slides mean by using "just enough steps". In practice the inner cost per outer iteration also includes gradient evaluation and line search, which pushes the optimum toward fewer, more accurate iterations.

> **Solution 12.12**
>
> (a) $D_1 = \operatorname{diag}(1/f_j^2) \succ 0$ for $f \succ 0$, and $z^TR^TD_2Rz = \sum_i(D_2)_{ii}(Rz)_i^2 \ge 0$ since $D_2 \succeq 0$. Hence $z^T(D_1 + R^TD_2R)z \ge z^TD_1z > 0$ for $z \ne 0$. (No condition on $R$ is needed beyond the positivity of $D_1$.) Here $Rf = (1/2, 1)$, so $s = (1/2, 1)$, $D_1 = \operatorname{diag}(4, 4)$, $D_2 = \operatorname{diag}(0.4/0.5,\ 0.3/1) = \operatorname{diag}(4/5, 3/10)$, $g_1 = (2, 2)$, $g_2 = (2, 1)$.
>
> (b) $R^TD_2R$: $D_2R = \begin{bmatrix} 4/5 & 0\\ 3/10 & 3/10\end{bmatrix}$, and $R^T(D_2R) = \begin{bmatrix} 11/10 & 3/10\\ 3/10 & 3/10\end{bmatrix}$. So the system matrix is $\begin{bmatrix} 51/10 & 3/10\\ 3/10 & 43/10\end{bmatrix}$. The right-hand side is $g_1 - \tfrac14R^Tg_2 = (2,2) - \tfrac14(3, 1) = (5/4, 7/4)$. The determinant is $\tfrac{51\cdot43 - 9}{100} = 21.84$, so $\Delta f_1 = \bigl(\tfrac54\cdot\tfrac{43}{10} - \tfrac3{10}\cdot\tfrac74\bigr)/21.84 = 4.85/21.84 = 485/2184 = 0.2221$ and $\Delta f_2 = \bigl(\tfrac{51}{10}\cdot\tfrac74 - \tfrac3{10}\cdot\tfrac54\bigr)/21.84 = 8.55/21.84 = 285/728 = 0.3915$. Then $R\Delta f = (0.2221, 0.6136)$, $D_2R\Delta f = (0.1777, 0.1841)$, $-\lambda + g_2/t = (-0.4 + 0.5,\ -0.3 + 0.25) = (0.1, -0.05)$, so $\Delta\lambda = (0.2777, 0.1341) = (379/1365,\ 61/455)$.
>
> (c) $R^TD_2R$ with $D_2 = \operatorname{diag}(10^4, 10^{-4})$: $D_2R = \begin{bmatrix} 10^4 & 0\\ 10^{-4} & 10^{-4}\end{bmatrix}$, $R^TD_2R = \begin{bmatrix} 10^4 + 10^{-4} & 10^{-4}\\ 10^{-4} & 10^{-4}\end{bmatrix}$. Adding $D_1 = 4I$ gives $\begin{bmatrix} 10\,004.0001 & 10^{-4}\\ 10^{-4} & 4.0001\end{bmatrix}$, with eigenvalues $\approx 10\,004.0001$ and $4.0001$ and $\kappa \approx 2501$. The diagonal preconditioner scales both diagonal entries to 1, leaving off-diagonal entries of size $10^{-4}/\sqrt{10\,004\cdot4} = 5\cdot10^{-7}$, so $\kappa \approx 1.000001$. In this example the ill-conditioning caused by $D_2$ is almost purely a *scale* problem, which is why a diagonal preconditioner repairs it. With many flows sharing heavily weighted links, $R^TD_2R$ also creates large off-diagonal couplings, which a diagonal preconditioner cannot remove; this is one reason the slides call the tuning tricky.

> **Solution 12.13**
>
> (a) $(1+0.2)/(1-0.2) = 1.5$, so $f(\hat x) \le 1.5\,f(x^\ast)$. Then $(1+\delta)^2 = 1.5$, giving $\delta = \sqrt{1.5} - 1 = 0.2247$.
>
> (b) $\varepsilon = ((1.1)^2 - 1)/((1.1)^2 + 1) = 0.21/2.21 = 0.0950$.
>
> (c) $U$ contains $u = e_n$ (take $x = 1$, $t = 0$). Sub-sampling gives $Su = 0$, so $\lVert Su\rVert^2 = 0 = (1 - \varepsilon)\lVert u\rVert^2$ forces $\varepsilon \ge 1$. The factor $(1+\varepsilon)/(1-\varepsilon)$ is infinite at $\varepsilon = 1$, and the theorem's hypothesis $\varepsilon < 1$ is not met: no guarantee, as the example $f(\hat x) = 101\,f(x^\ast)$ shows.

> **Solution 12.14**
>
> Setup: forming $B$: $nm\log_2m + nm = 400\cdot4096\cdot12 + 400\cdot4096 = 19\,660\,800 + 1\,638\,400 = 21\,299\,200$; forming $B^TB$: $2sn^2 = 2\cdot1600\cdot160\,000 = 5.12\cdot10^8$; Cholesky: $n^3/3 = 2.133\cdot10^7$. Total $\approx 5.546\cdot10^8$. Per iteration: $4mn + 2n^2 = 6\,873\,600$ (unchanged). Direct: $2mn^2 + n^3/3 = 1\,310\,720\,000 + 21\,333\,333 \approx 1.332\cdot10^9$.
>
> Break-even: $k^\ast = (1.332\cdot10^9 - 5.546\cdot10^8)/6.8736\cdot10^6 \approx 113$. With 21 iterations: $5.546\cdot10^8 + 21\cdot6.8736\cdot10^6 = 6.99\cdot10^8$, which is $1.9$ times cheaper than the direct solve. The larger sketch costs more to set up (3.1 times the setup flops of $s = 420$) but cuts the iteration count by an order of magnitude, which is the right trade here.

> **Solution 12.15**
>
> (a) $n^3/3 = 10^9/3 = 3.33\cdot10^8$ flops. (b) Multiplying by the blocks: $k$ blocks of $m^2$ entries, $2m^2$ flops each, $2km^2 = 100\,000$; the sparse part $2N = 10\,000$; total $110\,000$. (c) Cholesky of the blocks: $k\,m^3/3 = 20\cdot125\,000/3 = 833\,333$. Per PCG iteration: $110\,000$ plus applying $M = A_{\mathrm{blk}}^{-1}$ by two triangular solves per block, $2\cdot m^2$ flops per block, $2km^2 = 100\,000$; total $210\,000$. (d) $833\,333 + 210\,000\,k = 3.333\cdot10^8$ gives $k = 1583$. PCG beats the dense solve for any iteration count below 1583, a very comfortable margin when the sparse part is a mild perturbation of the blocks (so that PCG needs far fewer iterations).

> **Solution 12.16**
>
> (a) `cblas_zhemv`: double complex, Hermitian, matrix-vector product $y \leftarrow \alpha Ax + \beta y$. `cblas_stbsv`: single real, triangular banded, solve $x \leftarrow A^{-1}x$. `cblas_dgemm`: double real, general, matrix-matrix product $C \leftarrow \alpha AB + \beta C$.
>
> (b) $2/3$, $2n^2/(n^2 + 3n) = 1.994$, and $2n^3/(4n^2) = n/2 = 500$.
>
> (c) One `dger` call on $1000 \times 1000$: $2mn = 2\cdot10^6$ flops, moved: read and write $A$ ($2\cdot10^6$) plus $x$, $y$ ($2000$): intensity $2\cdot10^6/2.002\cdot10^6 = 0.999$. One `dgemm` call: flops $2kmn = 1.28\cdot10^8$, numbers moved $2mn + mk + nk = 2\,000\,000 + 128\,000 = 2\,128\,000$; intensity $60.15$, about 60 times higher, on identical arithmetic.
>
> (d) Scale the rows of $A$ by $\sqrt{d_i}$ (an $O(\mathrm{nnz})$ or $O(mn)$ step) to get $\tilde A = D^{1/2}A$, then call the Level-3 rank-$k$ routine `cblas_dsyrk` to compute $C \leftarrow \tilde A^T\tilde A$; it exploits symmetry and does about half the work of a general `dgemm`.

> **Solution 12.17**
>
> $H^{-1}a = (1, 1, 1)$, $H^{-1}A^T = (1, 1/2, 1/4)$, $AH^{-1}A^T = 7/4$, $AH^{-1}a = 3$. So $y = (3 - 3)/(7/4) = 0$ and $x = H^{-1}a - H^{-1}A^Ty = (1, 1, 1)$. Check: $Ax = 3 = b$ and $Hx + A^Ty = (1, 2, 4) + 0 = a$. (The multiplier is zero because the unconstrained minimizer $H^{-1}a$ already satisfies the constraint.)

## 12.15 Summary

A Newton step is a linear solve, and for large problems the solve is the whole cost. The conjugate gradient method computes the Krylov sequence, the minimizers of the quadratic model over the growing subspaces $\operatorname{span}\{b, Ab, \ldots\}$, using only products with the matrix. Its residuals are orthogonal, so it terminates in at most $n$ steps in exact arithmetic, and it is useful long before that: the classical bound on its $A$-norm error contracts by $(\sqrt\kappa - 1)/(\sqrt\kappa + 1)$ per step, and a preconditioner $M \approx A^{-1}$ lowers the effective $\kappa$. Truncated Newton methods run CG (or PCG) on the Newton system and stop early, with the effort measured in cumulative CG steps; starting from zero makes every iterate a descent direction. On the slides' logistic regression instance this cut the time from 1600 s to 3 s, and the same idea inside a primal-dual interior-point method solved a network rate control problem with a million flows in a few hundred PCG iterations.

Randomization attacks the data size instead of the solve. A random sketch $S$ that is a subspace embedding makes sketched least squares a $(1+\varepsilon)/(1-\varepsilon)$ approximation (Theorem 12.4), the Newton sketch replaces the Hessian by an unbiased sketched one at lower cost, and a randomized preconditioner built from a Hadamard-mixed row sample bounds the condition number of the preconditioned normal equations (Theorem 12.5). All of it sits on BLAS (Level 3 first), LAPACK, and sparse factorizations whose orderings control fill-in.

Remember:

- CG needs only $v \mapsto Av$; its residuals are mutually orthogonal (Theorem 12.1).
- Truncated Newton: effort equals cumulative CG steps; $\eta = \lVert Hv + g\rVert/\lVert g\rVert$ is the quality measure; a zero start gives a descent direction (Theorem 12.3).
- Interior-point Hessians become ill-conditioned; use a preconditioner, and expect tuning.
- Sub-sampling carries no guarantee; random embeddings do (Theorem 12.4), with $m$ on the order of $d/\delta^2$.
- A sketch must be applied fast, or it costs more than it saves.
- Prefer high-level BLAS calls and mature libraries; choose sparse orderings to avoid fill-in.

## Sources

Course materials (Stanford EE364b, Convex Optimization II; course page https://web.stanford.edu/class/ee364b/ and lecture list https://web.stanford.edu/class/ee364b/lectures.html):

- "Truncated Newton Methods" lecture slides (EE364b): approximate Newton methods, truncated Newton, CG initialization and termination, the logistic regression example and timings, truncated Newton interior-point methods, network rate control.
- "Randomized Sketching for Convex Optimization", slides by Mert Pilanci (June 2019): random projections of convex programs, sketched least squares, support vector machines, Newton sketch, linear programming application.
- "Numerical Linear Algebra Software", slides (EE364b, based on slides by Michael Grant): BLAS, ATLAS, LAPACK, sparse matrices and factorizations.
- EE364b exercises, section 10: Exercise 10.1 (CG residuals, Theorem 12.1), Exercise 10.2 (CG and PCG with block-diagonal plus sparse structure, adapted in Exercise 12.15), Exercise 10.3 (search directions in truncated Newton, Theorem 12.3 and Exercise 12.7, adapted), Exercise 10.4 (randomized preconditioners, Section 12.10 and Exercises 12.14, adapted).

Supplementary (not part of the course materials and not consulted in preparing the chapter; named for the standard results we state without proof):

- L. N. Trefethen and D. Bau, Numerical Linear Algebra, SIAM, 1997 (CG convergence bound).
- S. Boyd and L. Vandenberghe, Convex Optimization, Cambridge University Press, 2004, Section 11.7 (primal-dual interior-point method), cited by the slides.
- T. Sarlós, "Improved approximation algorithms for large matrices via random projections", 2006, cited by the slides for the Gaussian sketch size.

Beyond the course (author-built numerical illustrations, all reproduced by the verification script): the logistic regression miniature of Section 12.6, the sketched least squares table, the Newton sketch LP experiment, and the randomized preconditioner measurements. All worked examples and exercise solutions are the author's own.
