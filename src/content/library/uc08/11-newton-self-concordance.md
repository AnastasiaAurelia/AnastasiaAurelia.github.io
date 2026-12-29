## 11.1 Twenty linear solves instead of a million subgradient steps

Most of this book has been about first-order methods. A subgradient method (Chapter 1) needs about $1/\epsilon^2$ steps to reach accuracy $\epsilon$; mirror descent (Chapter 3) and the stochastic methods (Chapter 4) improve the constants, not the shape of that curve; ADMM (Chapter 10) is wonderfully flexible but usually only reaches modest accuracy. These methods win when the problem is huge, nonsmooth or distributed, because each step costs almost nothing.

There is a second family of algorithms with the opposite trade-off. Each step solves a linear system, which is expensive, but the number of steps is astonishingly small: a well-implemented interior-point method solves a linear program, a second-order cone program or a semidefinite program to eight or ten digits in a few dozen steps, almost regardless of the problem data. The closing slide of the EE364b lecture on Newton's method and self-concordance (Pilanci) states it plainly: the main computational load of an interior-point method is solving 20 to 30 linear systems for the Newton iterations. This is why general-purpose convex solvers are built on interior-point methods.

This chapter explains where that performance comes from. The story has four steps, following the lecture.

1. Gradient descent on a smooth, strongly convex function converges linearly, but the rate depends on the *condition number* of the Hessian; momentum improves the dependence from $\kappa$ to $\sqrt{\kappa}$ but cannot remove it.
2. Newton's method uses the Hessian itself, and with a backtracking line search it converges globally and, near the solution, *quadratically*: the number of correct digits roughly doubles at every step.
3. Newton's method is *affine invariant*, so a convergence theory that depends on condition numbers is telling the wrong story. *Self-concordance* is the right hypothesis: it gives an iteration bound with no unknown constants at all.
4. Inequality constraints can be replaced by logarithmic barriers, which are self-concordant. Following the minimizers of the barrier problems (the *central path*) with Newton's method gives the barrier method, whose total number of Newton steps grows only like the square root of the number of constraints. This is the polynomial-time guarantee of interior-point methods.

Throughout, $f : \mathbb{R}^d \to \mathbb{R}$ is the function to minimize, $\nabla f(x)$ its gradient (a column vector in $\mathbb{R}^d$) and $\nabla^2 f(x)$ its Hessian (the symmetric $d$ by $d$ matrix of second partial derivatives). For symmetric matrices, $P \preceq Q$ means $Q - P$ is positive semidefinite. Norms $\|\cdot\|_2$ are Euclidean, and for a matrix $\|M\|_2$ is the largest singular value. In the constrained part of the chapter, following the slides, $n$ is the number of inequality constraints and $d$ the number of variables.

## 11.2 Gradient descent on strongly convex, smooth functions

### Curvature bounds from above and below

The lecture begins by recalling the two curvature conditions that make gradient descent predictable. A convex, twice differentiable function $f$ is called **$\beta_-$-strongly convex and $\beta_+$-smooth** if there are constants $0 < \beta_- \le \beta_+$ with

$$
\beta_- I \preceq \nabla^2 f(x) \preceq \beta_+ I \qquad \text{for every } x \text{ in the domain of } f .
$$

Read the left inequality as "the function curves upward at least as much as the parabola $\tfrac{\beta_-}{2}\|x\|_2^2$ in every direction" and the right one as "and at most as much as $\tfrac{\beta_+}{2}\|x\|_2^2$". Because a symmetric matrix $M$ satisfies $\beta I \preceq M$ exactly when every eigenvalue is at least $\beta$, the conditions are equivalent to

$$
\lambda_{\min}\big(\nabla^2 f(x)\big) \ge \beta_-, \qquad \lambda_{\max}\big(\nabla^2 f(x)\big) \le \beta_+ .
$$

The ratio $\kappa = \beta_+/\beta_-$ is the **condition number**. Chapter 5 met the upper bound under the name $L$-smoothness, and Chapter 3 (Section 3.6) showed that strong convexity and smoothness are dual to each other; here we only need their consequences for function values.

Integrate twice along the segment from $x$ to $y$. Taylor's theorem with integral remainder says

$$
f(y) = f(x) + \nabla f(x)^T (y - x) + \int_0^1 (1 - s)\,(y - x)^T \nabla^2 f\big(x + s(y - x)\big)(y - x)\,ds .
$$

The quadratic form inside the integral lies between $\beta_-\|y - x\|_2^2$ and $\beta_+\|y - x\|_2^2$, and $\int_0^1 (1 - s)\,ds = \tfrac12$. Hence, for all $x, y$ (we assume the domain is all of $\mathbb{R}^d$, so the segment stays inside it),

$$
f(x) + \nabla f(x)^T(y - x) + \frac{\beta_-}{2}\|y - x\|_2^2 \;\le\; f(y) \;\le\; f(x) + \nabla f(x)^T(y - x) + \frac{\beta_+}{2}\|y - x\|_2^2 .
$$

The function is sandwiched between two parabolas that touch it at $x$.

### The linear convergence theorem

Gradient descent is $x_{k+1} = x_k - \eta_k \nabla f(x_k)$. (The slides call the step size $\mu_t$; we write $\eta$ because $\mu$ will have another job in Section 11.11.) For a differentiable function the subdifferential is the single gradient, so subgradient descent and gradient descent coincide, a point the lecture makes on its second slide. Let $f^\star = \min_x f(x)$, attained at the unique minimizer $x^\star$.

> **Theorem 11.1 (gradient descent, constant step $1/\beta_+$)**
>
> If $f$ is $\beta_-$-strongly convex and $\beta_+$-smooth on $\mathbb{R}^d$ and $\eta_k = 1/\beta_+$, then $f(x_{k+1}) - f^\star \le (1 - \beta_-/\beta_+)\,(f(x_k) - f^\star)$, and therefore $f(x_k) - f^\star \le (1 - 1/\kappa)^k\,(f(x_0) - f^\star)$.

**Proof.** Two inequalities, one from each side of the sandwich.

*Guaranteed decrease (upper parabola).* Put $y = x_k - \nabla f(x_k)/\beta_+$ in the upper bound. The linear term is $-\|\nabla f(x_k)\|_2^2/\beta_+$ and the quadratic term is $\tfrac{\beta_+}{2}\cdot\|\nabla f(x_k)\|_2^2/\beta_+^2$, so

$$
f(x_{k+1}) \le f(x_k) - \frac{1}{2\beta_+}\|\nabla f(x_k)\|_2^2 .
$$

This is the descent lemma of Chapter 5 (Section 5.5).

*Large gradient far from the optimum (lower parabola).* The lower bound holds for every $y$, so it holds for the minimizer of its right-hand side. That right-hand side is a convex quadratic in $y$ with gradient $\nabla f(x) + \beta_-(y - x)$, zero at $y = x - \nabla f(x)/\beta_-$, where its value is $f(x) - \|\nabla f(x)\|_2^2/(2\beta_-)$. Since $f(y) \ge$ (right-hand side) for every $y$, also $f^\star = \min_y f(y) \ge f(x) - \|\nabla f(x)\|_2^2/(2\beta_-)$. Rearranged:

$$
\|\nabla f(x)\|_2^2 \;\ge\; 2\beta_-\,\big(f(x) - f^\star\big) .
$$

*Combine.* Insert the second inequality into the first with $x = x_k$, then subtract $f^\star$:

$$
f(x_{k+1}) - f^\star \le f(x_k) - f^\star - \frac{2\beta_-}{2\beta_+}\big(f(x_k) - f^\star\big) = \Big(1 - \frac{\beta_-}{\beta_+}\Big)\big(f(x_k) - f^\star\big).
$$

Applying this $k$ times gives the second statement. ∎

This is **linear convergence**: the error shrinks by a fixed factor every step, so the number of steps for accuracy $\epsilon$ grows like $\log(1/\epsilon)$. The factor is $1 - 1/\kappa$. When $\kappa$ is large, $\log(1 - 1/\kappa) \approx -1/\kappa$, so about $\kappa\log(1/\epsilon)$ steps are needed. The lecture's summary: the rate depends on the curvature.

> **Worked example 11.1: a stretched bowl**
>
> Take $f(x) = \tfrac12(x_1^2 + 10x_2^2)$. Its Hessian is $\mathrm{diag}(1, 10)$, so $\beta_- = 1$, $\beta_+ = 10$, $\kappa = 10$, and $x^\star = 0$, $f^\star = 0$. With $\eta = 1/10$ the gradient step is $x^+ = x - \tfrac{1}{10}(x_1, 10x_2) = (0.9x_1,\ 0)$.
>
> From $x_0 = (10, 1)$: $f(x_0) = \tfrac12(100 + 10) = 55$. Then $x_1 = (9, 0)$ with $f(x_1) = 40.5$, and from then on only $x_1$-coordinates remain, each step multiplying $x_1$ by 0.9 and $f$ by $0.81$: $f(x_2) = 32.805$, $f(x_5) = 17.4339$, $f(x_{10}) = 6.0788$.
>
> Theorem 11.1 promises a factor $0.9$ per step. The first step achieved $40.5/55 = 0.736$ and later steps $0.81$, both better. To guarantee $f(x_k) \le 10^{-6} f(x_0)$ the theorem needs $k \ge \ln(10^6)/(-\ln 0.9) = 131.1$, so 132 steps; the actual run gets there at step 66. The bound is honest but conservative. The real culprit is the same in both: the steep direction $x_2$ forces the small step $1/10$, and the shallow direction $x_1$ then crawls at that step size.

The lecture adds a cost estimate that we will reuse. Many objectives have the form $f(x) = h(Ax)$ with a data matrix $A \in \mathbb{R}^{n \times d}$ (least squares, logistic regression). The gradient $A^T \nabla h(Ax)$ costs two matrix-vector products, $O(nd)$ operations. So gradient descent reaches accuracy $\epsilon$ in $O(\kappa\, nd \log(1/\epsilon))$ operations.

## 11.3 Momentum: the heavy-ball method

### The update and its parameters

The slow direction in Worked example 11.1 is crawled at a constant pace because each step forgets the previous one. Polyak's *heavy-ball method* adds a fraction of the previous displacement, like a ball rolling downhill that keeps its velocity:

$$
x_{k+1} = x_k - \eta\,\nabla f(x_k) + \beta\,(x_k - x_{k-1}) .
$$

The physical picture helps in a long narrow valley: in the steep direction successive gradients point in alternating directions and the momentum terms cancel, while in the shallow direction they point the same way and the momentum accumulates. (The analogy breaks in one respect: a real heavy ball conserves energy and would roll forever; the method needs $\beta < 1$, a friction, to settle.)

The lecture gives the tuned parameters for $\beta_-$-strongly convex, $\beta_+$-smooth functions:

$$
\eta = \frac{4}{\big(\sqrt{\beta_+} + \sqrt{\beta_-}\big)^2}, \qquad \beta = \max\Big(\big|1 - \sqrt{\eta\beta_-}\big|,\ \big|1 - \sqrt{\eta\beta_+}\big|\Big)^2 .
$$

(The slides use $\mu$ for the step size; the momentum parameter $\beta$ carries no subscript and must not be confused with the curvature constants $\beta_\pm$.) Let us simplify. Write $S = \sqrt{\beta_+} + \sqrt{\beta_-}$ and $D = \sqrt{\beta_+} - \sqrt{\beta_-}$. Then $\sqrt{\eta\beta_-} = 2\sqrt{\beta_-}/S$, so $1 - \sqrt{\eta\beta_-} = (S - 2\sqrt{\beta_-})/S = D/S$; and $1 - \sqrt{\eta\beta_+} = (S - 2\sqrt{\beta_+})/S = -D/S$. Both have absolute value $D/S$, so

$$
\beta = \Big(\frac{D}{S}\Big)^2 = \Big(\frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1}\Big)^2 ,
$$

after dividing numerator and denominator of $D/S$ by $\sqrt{\beta_-}$.

### Why the rate improves to the square root of kappa

The heavy-ball method has no simple descent lemma (the objective need not decrease every step), so we analyse it where it can be analysed exactly: on a strongly convex quadratic $f(x) = \tfrac12 x^T H x$, whose eigenvalues lie in $[\beta_-, \beta_+]$ and whose minimizer is $x^\star = 0$. Write $x_k$ in the orthonormal eigenvector basis of $H$. Each coordinate $e_k$ belonging to an eigenvalue $\lambda$ evolves on its own:

$$
e_{k+1} = e_k - \eta\lambda e_k + \beta(e_k - e_{k-1}) = (1 + \beta - \eta\lambda)\,e_k - \beta\,e_{k-1} .
$$

This is a linear recurrence of order two. Trying $e_k = r^k$ gives the characteristic equation

$$
r^2 - (1 + \beta - \eta\lambda)\,r + \beta = 0 .
$$

The two roots multiply to $\beta$ (the constant term). If the discriminant $(1 + \beta - \eta\lambda)^2 - 4\beta$ is negative or zero, the roots are complex conjugates or a double real root, so both have the same modulus and $|r|^2 = \beta$, that is $|r| = \sqrt{\beta}$. The discriminant is at most zero exactly when $|1 + \beta - \eta\lambda| \le 2\sqrt{\beta}$.

Check this at the two ends of the spectrum, using $\beta = D^2/S^2$, $\eta = 4/S^2$ and $S^2 + D^2 = 2\beta_+ + 2\beta_-$, $S D = \beta_+ - \beta_-$:

$$
1 + \beta - \eta\beta_- = \frac{S^2 + D^2 - 4\beta_-}{S^2} = \frac{2(\beta_+ - \beta_-)}{S^2} = \frac{2D}{S} = 2\sqrt{\beta},
\qquad
1 + \beta - \eta\beta_+ = \frac{2\beta_- - 2\beta_+}{S^2} = -2\sqrt{\beta}.
$$

The expression $1 + \beta - \eta\lambda$ is linear in $\lambda$, so between the ends it stays between $-2\sqrt{\beta}$ and $2\sqrt{\beta}$. Every eigen-coordinate therefore decays like $(\sqrt{\beta})^k$ (with an extra factor $k$ at the two endpoints, where the root is double). The contraction factor per step is

$$
\sqrt{\beta} = \frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1} = 1 - \frac{2}{\sqrt{\kappa} + 1},
$$

so about $\tfrac12(\sqrt{\kappa} + 1)\log(1/\epsilon)$ steps reduce the error by $\epsilon$, against about $\kappa\log(1/\epsilon)$ for gradient descent. For $f(x) = h(Ax)$ the lecture records the operation count $O(\sqrt{\kappa}\,nd\log(1/\epsilon))$.

> **Worked example 11.2: momentum on a badly conditioned problem**
>
> Let $\beta_- = 1$ and $\beta_+ = 100$, so $\kappa = 100$ and $\sqrt{\kappa} = 10$. The heavy-ball parameters are $\eta = 4/(10 + 1)^2 = 4/121 = 0.033058$ and $\beta = (9/11)^2 = 81/121 = 0.669421$, with contraction factor $\sqrt{\beta} = 9/11 = 0.818182$.
>
> For gradient descent with step $1/\beta_+$ on a quadratic, the worst eigen-coordinate (the one with $\lambda = \beta_-$) contracts by $1 - 1/100 = 0.99$ per step. Shrinking the error by a factor $10^6$ takes $\ln(10^6)/(-\ln 0.99) = 1374.6$, so 1375 steps for gradient descent, against $\ln(10^6)/(-\ln(9/11)) = 68.8$, so about 69 steps for the heavy ball. Twenty times fewer, for the same cost per step.

The figure below shows both methods on the bowl of Worked example 11.1 ($\kappa = 10$), started at $(10, 1)$, together with Newton's method. Look at the shape of the paths. Gradient descent kills the steep coordinate at once and then creeps along the valley floor. The heavy ball overshoots across the valley a few times (the complex roots make it spiral), but it moves along the valley much faster: after 10 steps its objective value is $0.00614$ against $6.08$ for gradient descent, and after 30 steps $2 \times 10^{-13}$ against $0.0899$. Newton's method, the subject of the next section, lands on the minimizer in a single step.

<!-- visual:f11-1 -->

> **Warning: what momentum does not give you**
>
> The analysis above is exact for quadratics, and for functions that are close to quadratic near the minimizer it describes the local rate. It is not a global theorem for every strongly convex function: there are smooth strongly convex functions on which the heavy-ball method with these parameters fails to converge (beyond the course: Lessard, Recht and Packard, 2016). Nesterov's accelerated method achieves the $\sqrt{\kappa}$ dependence globally. Either way the dependence on $\kappa$ remains. The next idea removes it.

## 11.4 Newton's method

### Minimizing the quadratic model

Gradient descent uses a first-order model of $f$ plus a crude, isotropic curvature guess $\tfrac{1}{2\eta}\|y - x\|_2^2$. If $f$ is twice differentiable, why not use the true curvature? The second-order Taylor approximation at the current point $x_k$ is

$$
\hat f(y) = f(x_k) + \nabla f(x_k)^T (y - x_k) + \frac12 (y - x_k)^T \nabla^2 f(x_k)\,(y - x_k).
$$

Suppose $\nabla^2 f(x_k)$ is positive definite (true under strong convexity). Then $\hat f$ is a strictly convex quadratic, minimized where its gradient vanishes: $\nabla f(x_k) + \nabla^2 f(x_k)(y - x_k) = 0$. Solving for $y$ gives the **Newton step** and the pure Newton iteration

$$
\Delta_k = -\nabla^2 f(x_k)^{-1}\nabla f(x_k), \qquad x_{k+1} = x_k + \Delta_k .
$$

The *damped* Newton method takes a step of size $s_k \in (0, 1]$ along the same direction, $x_{k+1} = x_k + s_k\Delta_k$. (The slides write the step size as $t$; we reserve $t$ for the barrier parameter of Section 11.9.)

Two remarks on how to read the formula. First, nobody forms the inverse: $\Delta_k$ is computed by solving the linear system $\nabla^2 f(x_k)\,\Delta_k = -\nabla f(x_k)$, typically by a Cholesky factorization. Second, on a quadratic $f(x) = \tfrac12 x^T H x - b^T x$ the model is exact, so one Newton step from any point lands on the minimizer $H^{-1}b$. That is what you saw in Figure f11-1.

### The Newton decrement

A single number summarizes how far $x$ is from the model's minimum. The **Newton decrement** is

$$
\lambda(x) = \Big(\nabla f(x)^T \nabla^2 f(x)^{-1} \nabla f(x)\Big)^{1/2} .
$$

It has three readings, each a line of algebra. The model decrease: substituting $y - x_k = \Delta_k$ into $\hat f$ gives $\hat f(x_k + \Delta_k) = f(x_k) - \lambda^2 + \tfrac12\lambda^2$, so $f(x_k) - \min_y \hat f(y) = \tfrac12\lambda(x_k)^2$. The directional derivative: $\nabla f(x_k)^T\Delta_k = -\lambda(x_k)^2 < 0$ whenever $\nabla f(x_k) \neq 0$, so the Newton step is a *descent direction*. And the length of the step in the local geometry: $\Delta_k^T \nabla^2 f(x_k)\Delta_k = \lambda(x_k)^2$. We will use $\tfrac12\lambda^2 \le \epsilon$ as the stopping rule. It is only the model's *prediction* of the remaining decrease, so by itself it proves nothing; Section 11.8 shows that for self-concordant functions the true suboptimality is at most $\lambda^2$ once $\lambda \le 0.68$ (and about $\tfrac12\lambda^2$ for small $\lambda$), which makes the rule reliable up to a factor of two.

> **Worked example 11.3: one Newton step by hand**
>
> Let $f(x) = e^{x_1 + 2x_2} + e^{x_1 - 2x_2} + e^{-x_1}$. Write $a = e^{x_1 + 2x_2}$, $b = e^{x_1 - 2x_2}$, $c = e^{-x_1}$. Differentiating each exponential,
>
> $\nabla f = \begin{bmatrix} a + b - c\\ 2a - 2b\end{bmatrix}$, $\quad \nabla^2 f = \begin{bmatrix} a + b + c & 2a - 2b\\ 2a - 2b & 4a + 4b\end{bmatrix}$.
>
> The minimizer: $\partial f/\partial x_2 = 0$ forces $a = b$, so $x_2 = 0$; then $\partial f/\partial x_1 = 2e^{x_1} - e^{-x_1} = 0$ gives $e^{2x_1} = \tfrac12$, $x_1 = -\tfrac12\ln 2 = -0.346574$, and $f^\star = 2/\sqrt2 + \sqrt2 = 2\sqrt2 = 2.828427$.
>
> At $x_0 = (0, 0.25)$: $a = e^{0.5} = 1.648721$, $b = e^{-0.5} = 0.606531$, $c = 1$. So $f(x_0) = 3.255252$, $\nabla f(x_0) = (1.255252,\ 2.084381)$ and $\nabla^2 f(x_0) = \begin{bmatrix} 3.255252 & 2.084381\\ 2.084381 & 9.021008\end{bmatrix}$.
>
> Solving the 2 by 2 system gives $\Delta_0 = (-0.278925,\ -0.166610)$, and $\lambda(x_0)^2 = -\nabla f(x_0)^T\Delta_0 = 0.697401$. The full step gives $x_1 = (-0.278925,\ 0.083390)$.
>
> The errors $f(x_k) - f^\star$ for $k = 0, 1, 2, 3$ are $0.426825$, $0.027568$, $0.000164$, $6.2 \times 10^{-9}$, and $x_4$ is correct to machine precision. Count the digits: roughly 1, 2, 4, 8, 16. That doubling is *quadratic convergence*.

### Pure Newton can fail

The model is only a local picture. Far from the minimizer it can be badly wrong, and the full step can make things worse. A one-dimensional example shows how badly. Let

$$
\varphi(x) = \log\big(e^x + e^{-x}\big), \qquad \varphi'(x) = \tanh x, \qquad \varphi''(x) = \frac{1}{\cosh^2 x} .
$$

This function is smooth and strictly convex with minimizer $0$ and $\varphi(0) = \log 2$. Far from $0$ it is almost the linear function $|x|$, so its curvature is tiny, and the model believes the minimum is very far away. The pure Newton step is

$$
x^+ = x - \tanh x\,\cosh^2 x = x - \sinh x\cosh x = x - \tfrac12\sinh 2x .
$$

From $x_0 = 1.5$: $x_1 = 1.5 - \tfrac12\sinh 3 = -3.508937$, then $x_2 = 275.59$, then $x_3 \approx -6 \times 10^{238}$. The iteration explodes. Pure Newton converges here only if $|x_0| < 1.088659$, the positive root of $\sinh 2x = 4x$ (where $|x^+| = |x|$).

### Backtracking (Armijo) line search

The cure, used throughout the lecture, is to keep the Newton *direction* but choose the step size by a **backtracking line search**, also called the Armijo rule. Fix parameters $\alpha \in (0, \tfrac12)$ and $\rho \in (0, 1)$. Given a descent direction $\Delta$ at $x$:

```
s := 1
while  x + s*Delta is outside dom f   or   f(x + s*Delta) > f(x) + alpha * s * grad f(x)^T Delta :
    s := rho * s
return s
```

The test $f(x + s\Delta) \le f(x) + \alpha s\,\nabla f(x)^T\Delta$ is the **sufficient decrease** (Armijo) condition. Its right-hand side is the tangent line of $s \mapsto f(x + s\Delta)$ at $s = 0$ with its slope flattened by the factor $\alpha$. We accept a step only if the function lies below that flattened line.

Why does the loop stop? Because $\nabla f(x)^T\Delta < 0$. By the definition of the derivative, $f(x + s\Delta) = f(x) + s\nabla f(x)^T\Delta + o(s)$, where $o(s)/s \to 0$. Since $\alpha < 1$, the term $s(1 - \alpha)\nabla f(x)^T\Delta$ is negative and eventually dominates the $o(s)$ term, so $f(x + s\Delta) < f(x) + \alpha s\nabla f(x)^T\Delta$ for all small enough $s > 0$; and small steps stay in the (open) domain. The loop multiplies $s$ by $\rho$ until it gets there. Exercise 6 turns this into an explicit lower bound on the accepted step.

For the Newton direction, $\nabla f(x)^T\Delta = -\lambda(x)^2$, so the condition reads $f(x + s\Delta) \le f(x) - \alpha s\lambda(x)^2$. Typical parameters in practice are $\alpha$ between $0.01$ and $0.3$ and $\rho$ between $0.1$ and $0.8$.

> **Worked example 11.4: line search rescues Newton's method**
>
> Back to $\varphi(x) = \log(e^x + e^{-x})$ from $x_0 = 1.5$, now with $\alpha = 0.25$, $\rho = 0.5$. At $x_0$: $\varphi(x_0) = 1.548587$, $\varphi'(x_0) = \tanh 1.5 = 0.905148$, $\varphi''(x_0) = 0.180707$, so $\Delta_0 = -\varphi'/\varphi'' = -5.008937$ and $\lambda^2 = \varphi'^2/\varphi'' = 4.533831$.
>
> Trial $s = 1$: the point $-3.508937$ has $\varphi = 3.509833$, but the Armijo threshold is $1.548587 - 0.25 \cdot 4.533831 = 0.415130$. Rejected.
>
> Trial $s = 0.5$: the point $-1.004469$ has $\varphi = 1.130336$, threshold $1.548587 - 0.125 \cdot 4.533831 = 0.981858$. Rejected.
>
> Trial $s = 0.25$: the point $0.247766$ has $\varphi = 0.723532$, threshold $1.265223$. Accepted, $x_1 = 0.247766$.
>
> From here the full step is always accepted: $x_2 = -0.010265$, $x_3 = 7.21 \times 10^{-7}$, $x_4 = -2.5 \times 10^{-19}$. (The error is even cubed here, $x^+ \approx -\tfrac23 x^3$, because $\varphi''' (0) = 0$; generically it is squared.)

This is the general pattern, and it has names. Far from the solution the line search cuts the step: the **damped phase**. Close to the solution the full step $s = 1$ passes the test and the convergence is quadratic: the **quadratic phase**. Try it yourself in the interactive below. Drag the starting point, switch the line search off to see pure Newton explode for $|x_0| > 1.0887$, and switch to the function $x - \log x$ to see a second failure mode: from $x_0 \ge 2$ the pure Newton step leaves the domain $x > 0$ altogether.

<!-- visual:i11-1 -->

### What a Newton step costs

Each iteration forms the Hessian and solves a $d$ by $d$ linear system. For $f(x) = h(Ax)$ with $A \in \mathbb{R}^{n \times d}$ and $h$ separable, the Hessian is $A^T D A$ with $D$ diagonal, which costs $O(nd^2)$ to form; solving costs $O(d^3)$, or one can factor in $O(nd^2)$ time by QR, Cholesky or SVD, as the slides note. A Newton step is thus about $d$ times as expensive as a gradient step. The bet is that the number of steps falls by much more than that factor. Chapter 12 shows how to cut the cost per step for very large $d$ by solving the Newton system only approximately with conjugate gradients.

## 11.5 Convergence of Newton's method for strongly convex functions

### The assumptions

The classical analysis, which the lecture states first, assumes three things: $f$ is $\beta_-$-strongly convex and $\beta_+$-smooth, and its Hessian is **Lipschitz continuous** with constant $L > 0$:

$$
\big\|\nabla^2 f(x) - \nabla^2 f(y)\big\|_2 \le L\,\|x - y\|_2 \qquad \text{for all } x, y .
$$

(The slide's display squares the norm on the right; the standard condition, and the one the analysis below uses, has the norm itself.) The constant $L$ measures how fast the curvature changes, that is, how far $f$ is from being a quadratic: for a quadratic, $L = 0$ and Newton's method is exact in one step.

### The quadratic phase

Here is the heart of the matter: near the solution, the gradient after a full Newton step is bounded by the *square* of the gradient before it.

> **Theorem 11.2 (quadratic convergence of the full Newton step)**
>
> Under the assumptions above, let $x^+ = x + \Delta$ with $\Delta = -\nabla^2 f(x)^{-1}\nabla f(x)$. Then
>
> $\|\nabla f(x^+)\|_2 \le \dfrac{L}{2\beta_-^2}\,\|\nabla f(x)\|_2^2$.

**Proof.** By the fundamental theorem of calculus applied to $s \mapsto \nabla f(x + s\Delta)$,

$$
\nabla f(x^+) = \nabla f(x) + \int_0^1 \nabla^2 f(x + s\Delta)\,\Delta\,ds .
$$

By the definition of $\Delta$, $\nabla f(x) = -\nabla^2 f(x)\Delta = -\int_0^1 \nabla^2 f(x)\Delta\,ds$. Substituting,

$$
\nabla f(x^+) = \int_0^1 \big(\nabla^2 f(x + s\Delta) - \nabla^2 f(x)\big)\Delta\,ds .
$$

Take norms. The Lipschitz condition bounds the matrix in the integrand by $L\|s\Delta\|_2 = Ls\|\Delta\|_2$, so

$$
\|\nabla f(x^+)\|_2 \le \int_0^1 L s\,\|\Delta\|_2^2\,ds = \frac{L}{2}\|\Delta\|_2^2 .
$$

Finally, $\nabla^2 f(x) \succeq \beta_- I$ means every eigenvalue of $\nabla^2 f(x)^{-1}$ is at most $1/\beta_-$, so $\|\Delta\|_2 \le \|\nabla f(x)\|_2/\beta_-$. Squaring and substituting gives the claim. ∎

Write $q_k = \tfrac{L}{2\beta_-^2}\|\nabla f(x_k)\|_2$. The theorem says $q_{k+1} \le q_k^2$ whenever full steps are taken. Once $q_k \le \tfrac12$, we get $q_{k+1} \le \tfrac14$, $q_{k+2} \le \tfrac1{16}$, and in general $q_l \le (\tfrac12)^{2^{l - k}}$. The exponent itself doubles: that is the doubling of correct digits seen in Worked example 11.3.

### The damped phase and the iteration bound

What happens before $q_k \le \tfrac12$? There, one proves that every backtracking Newton step decreases $f$ by at least a fixed amount. The standard statement (Boyd and Vandenberghe, *Convex Optimization*, Section 9.5.3, supplementary to the slides) is: there are numbers $\eta_0 \in (0, \beta_-^2/L]$ and $\gamma > 0$ such that

- if $\|\nabla f(x_k)\|_2 \ge \eta_0$, then $f(x_{k+1}) \le f(x_k) - \gamma$ (damped phase);
- if $\|\nabla f(x_k)\|_2 < \eta_0$, the line search accepts $s = 1$, and from then on every step is a full step satisfying Theorem 11.2 (quadratic phase).

One may take $\eta_0 = \min\{1, 3(1 - 2\alpha)\}\beta_-^2/L$ and $\gamma = \alpha\rho\,\eta_0^2\,\beta_-/\beta_+^2$, with $\alpha, \rho$ the line-search parameters. Since $f$ cannot drop below $f^\star$, the damped phase lasts at most $(f(x_0) - f^\star)/\gamma$ steps.

How many quadratic-phase steps reach accuracy $\epsilon$ in function value? Suppose the quadratic phase starts at step $k$, so $q_l \le (\tfrac12)^{2^{l - k}}$ for $l \ge k$ (because $\eta_0 \le \beta_-^2/L$ gives $q_k < \tfrac12$). The strong-convexity inequality of Section 11.2 converts gradients into function values:

$$
f(x_l) - f^\star \le \frac{\|\nabla f(x_l)\|_2^2}{2\beta_-} = \frac{1}{2\beta_-}\Big(\frac{2\beta_-^2}{L}\Big)^2 q_l^2 \le \frac{2\beta_-^3}{L^2}\Big(\frac12\Big)^{2^{l - k + 1}} .
$$

Call $\epsilon_0 = 2\beta_-^3/L^2$. The right side is at most $\epsilon$ once $2^{l - k + 1} \ge \log_2(\epsilon_0/\epsilon)$, that is once $l - k + 1 \ge \log_2\log_2(\epsilon_0/\epsilon)$. Adding the two phases:

> **Theorem 11.3 (Newton's method with backtracking, strongly convex case)**
>
> Under the assumptions of this section, Newton's method with backtracking line search reaches $f(x_k) - f^\star \le \epsilon$ after at most
>
> $T = \dfrac{f(x_0) - f^\star}{\gamma} + \log_2\log_2\dfrac{\epsilon_0}{\epsilon}, \qquad \epsilon_0 = \dfrac{2\beta_-^3}{L^2},$
>
> iterations. The cost is $T$ times the cost of a Newton step, $O\big((nd^2 + d^3)\,T\big)$ for $f(x) = h(Ax)$.

The slide states this bound as "constant $\times$ $(f(x_0) - f^\star)$" divided by a power of $\beta_-/\beta_+$, plus $\log_2\log_2(\epsilon_0/\epsilon)$, with the same $\epsilon_0 = 2\beta_-^3/L^2$.

The second term is astonishingly small. For $\epsilon_0/\epsilon = 10^{20}$, $\log_2\log_2(10^{20}) = \log_2(66.4) = 6.05$: six or seven steps take you from "just entered the quadratic region" to twenty digits. In practice the whole bound behaves like a constant plus a handful of steps. The first term is the problem: $\gamma$ depends on $\beta_-$, $\beta_+$ and $L$, none of which we usually know, and the dependence is through high powers. The bound says Newton's method converges, but it predicts its speed poorly. The next section explains why that criticism is fundamental.

## 11.6 Affine invariance

### Newton's method does not care about your coordinates

Gradient descent depends heavily on the coordinates you choose. In Worked example 11.1, if you measure the second coordinate in different units, $y_2 = \sqrt{10}\,x_2$, the function becomes $\tfrac12(x_1^2 + y_2^2)$, a perfectly round bowl with $\kappa = 1$, and gradient descent with step 1 solves it in one step. Same problem, different units, completely different behaviour. The lecture's key insight is that Newton's method is immune to such changes.

> **Theorem 11.4 (affine invariance of Newton's method)**
>
> Let $A$ be an invertible $d$ by $d$ matrix and $g(y) = f(A^{-1}y)$, so that $g(Ax) = f(x)$. If $x_k$ are Newton iterates for $f$ and $y_0 = Ax_0$, then the Newton iterates for $g$ are $y_k = Ax_k$ for every $k$. The same holds for damped Newton with backtracking line search, and the Newton decrements agree: $\lambda_g(y_k) = \lambda_f(x_k)$.

**Proof.** First the derivatives of $g$. The chain rule applied to $g(y) = f(A^{-1}y)$ gives

$$
\nabla g(y) = A^{-T}\,\nabla f(A^{-1}y), \qquad \nabla^2 g(y) = A^{-T}\,\nabla^2 f(A^{-1}y)\,A^{-1},
$$

where $A^{-T}$ means $(A^{-1})^T$. Now suppose $y_k = Ax_k$ (true for $k = 0$), and write $H = \nabla^2 f(x_k)$ and $\nabla f = \nabla f(x_k)$. The Newton step for $g$ is

$$
\Delta^g_k = -\big(A^{-T} H A^{-1}\big)^{-1} A^{-T}\nabla f = -A H^{-1} A^{T} A^{-T}\nabla f = -A H^{-1}\nabla f = A\Delta_k ,
$$

using $(PQR)^{-1} = R^{-1}Q^{-1}P^{-1}$ and $A^TA^{-T} = I$. So $y_k + s\Delta^g_k = A(x_k + s\Delta_k)$ for every step size $s$. The line search sees the same numbers in both problems: $g(y_k + s\Delta^g_k) = f(x_k + s\Delta_k)$ and $\nabla g(y_k)^T\Delta^g_k = \nabla f^T A^{-1}A\Delta_k = \nabla f^T\Delta_k$. It therefore accepts the same $s$, and $y_{k+1} = Ax_{k+1}$. By induction the claim holds for all $k$. Finally $\lambda_g(y_k)^2 = -\nabla g(y_k)^T\Delta^g_k = -\nabla f^T\Delta_k = \lambda_f(x_k)^2$. ∎

(Exercise 8 adds a translation, $g(y) = f(Ay + b)$, with the same conclusion.) Gradient descent is not invariant: its step for $g$ is $-\eta A^{-T}\nabla f$, which corresponds to the step $-\eta A^{-1}A^{-T}\nabla f$ in $x$, a different direction unless $A^TA$ is a multiple of $I$.

> **Worked example 11.5: same iterates, stretched**
>
> Use the function $f$ of Worked example 11.3, start at $x_0 = (1.5, 1)$, and set $A = \mathrm{diag}(1, 4)$, so $g(y) = f(y_1, y_2/4)$ and $y_0 = (1.5, 4)$. Run Newton's method with backtracking ($\alpha = 0.25$, $\rho = 0.5$) on both.
>
> For $f$: $x_1 = (0.671269, 0.917446)$, $x_2 = (0.262286, 0.636623)$, $x_3 = (-0.011629, 0.326340)$. For $g$: $y_1 = (0.671269, 3.669785)$, $y_2 = (0.262286, 2.546493)$, $y_3 = (-0.011629, 1.305360)$. The second coordinates are exactly 4 times larger, as the theorem predicts. The errors agree to the last digit: $31.116686$, $10.252766$, $2.948533$, $0.596374$, $0.050580$, $0.000543$, $6.9 \times 10^{-8}$, after which both are at machine precision (step 7). Every step had $s = 1$ in both runs.
>
> Gradient descent with the same backtracking rule tells a different story. After 10 steps the error is $2.2 \times 10^{-8}$ on $f$ but $0.0342$ on $g$: stretching the second axis made the problem worse conditioned for gradient descent, and it did not matter at all to Newton.

The figure shows both runs side by side. In the left panel ($x$ coordinates) and the right panel ($y$ coordinates, second axis stretched by 4), the Newton paths are images of each other under $A$, point for point; the gradient paths are not.

<!-- visual:f11-2 -->

### Why this matters for the theory

Theorem 11.4 has a sharp consequence. Newton's method takes exactly the same number of iterations on $f$ and on $g$, for *every* invertible $A$. But the constants in Theorem 11.3 are not invariant. In Worked example 11.1, the change $y_2 = \sqrt{10}\,x_2$ turns $\kappa = 10$ into $\kappa = 1$; another choice of $A$ can make $\kappa$ as large as you like. So the bound of Theorem 11.3 can be made arbitrarily bad for a problem on which Newton's method behaves perfectly well. As the slides put it, the previous analysis can be improved. A good theory of Newton's method should be stated in terms that are themselves affine invariant. Self-concordance is that theory.

## 11.7 Self-concordant functions

### The definition in one dimension

What made the classical analysis depend on coordinates? It measured the change of curvature, $L$, in the Euclidean norm, and compared it with curvature bounds $\beta_\pm$, also Euclidean. Nesterov and Nemirovski's idea was to measure the change of curvature *relative to the curvature itself*. In one dimension:

> **Definition (self-concordant function on the real line)**
>
> A convex function $f : \mathbb{R} \to \mathbb{R}$, three times differentiable on its open domain, is **self-concordant** if
>
> $|f'''(x)| \le 2 f''(x)^{3/2}$ for all $x$ in the domain of $f$.

The third derivative is the rate at which the curvature $f''$ changes. The definition says: the curvature cannot change faster than (a power of) itself. Where the curvature is small it can only change slowly, so a nearly flat stretch cannot suddenly turn sharply curved; where the curvature is large, it may change quickly.

Why the exponent $\tfrac32$? Because it makes the definition independent of the units of $x$. Let $g(y) = f(ay + b)$ with $a \neq 0$. The chain rule gives $g''(y) = a^2 f''(ay + b)$ and $g'''(y) = a^3 f'''(ay + b)$. If $f$ is self-concordant,

$$
|g'''(y)| = |a|^3 |f'''| \le 2|a|^3 f''^{3/2} = 2\big(a^2 f''\big)^{3/2} = 2\,g''(y)^{3/2} .
$$

Any other exponent would leave a stray power of $|a|$. Compare with strong convexity: $g'' = a^2 f''$, so the constants $\beta_\pm$ get multiplied by $a^2$ and do change.

The lecture also gives an equivalent form. Where $f''(x) > 0$, differentiate $f''(x)^{-1/2}$:

$$
\frac{d}{dx}\,f''(x)^{-1/2} = -\frac12\,f''(x)^{-3/2}\,f'''(x) .
$$

Its absolute value is at most 1 exactly when $|f'''(x)| \le 2f''(x)^{3/2}$. So self-concordance says: **$f''(x)^{-1/2}$ is 1-Lipschitz** wherever $f'' > 0$, and $f''' = 0$ wherever $f'' = 0$. The quantity $f''(x)^{-1/2}$ has the units of $x$; it is the natural length scale of $f$ at $x$, and self-concordance says this length scale changes by at most one unit per unit of distance.

### Examples, non-examples, and the number 2

- Linear and convex quadratic functions are self-concordant: $f''' = 0$.
- $f(x) = -\log x$ on $x > 0$: $f''(x) = 1/x^2$ and $f'''(x) = -2/x^3$, so $|f'''| = 2/x^3 = 2(1/x^2)^{3/2}$. Equality holds at every point.
- $f(x) = x - \log x$ on $x > 0$ has the same second and third derivatives, so it is self-concordant too.
- $f(x) = e^x$: $f'' = f''' = e^x$, and $e^x \le 2e^{3x/2}$ holds exactly when $e^{-x/2} \le 2$, that is $x \ge -2\ln 2 = -1.386294$. So $e^x$ is self-concordant on $x > -1.3863$ but not on all of $\mathbb{R}$.
- $f(x) = 1/x$ on $x > 0$: $f'' = 2/x^3$, $f''' = -6/x^4$, and the ratio $|f'''|/(2f''^{3/2})$ equals $\tfrac{3}{2\sqrt2}\sqrt{x} = 1.06066\sqrt{x}$, which exceeds 1 for $x > 8/9$. Not self-concordant on $(0, \infty)$.
- $\varphi(x) = \log(e^x + e^{-x})$ from Section 11.4: $\varphi'' = 1/\cosh^2 x$ and $\varphi''' = -2\tanh x/\cosh^2 x$, so the ratio is $|\tanh x|\cosh x = |\sinh x|$. Self-concordant only on $|x| \le \operatorname{arsinh} 1 = 0.881374$. Its long, nearly flat tails, which fooled pure Newton, are exactly where self-concordance fails.

The figure plots the **self-concordance ratio** $r_f(x) = |f'''(x)|/(2f''(x)^{3/2})$ for several of these functions. A function is self-concordant on an interval exactly when its ratio stays at or below the horizontal line at height 1 there. Notice that $-\log x$ sits on the line, that the exponential crosses it at $x = -1.386$, and that $1/x$ crosses it at $x = 8/9$.

<!-- visual:f11-3 -->

The slides remark that any constant $k > 0$ could replace the 2, and that 2 is used so that $-\log x$ is self-concordant. Indeed, if $|f'''| \le k f''^{3/2}$, then $\tilde f = \tfrac{k^2}{4}f$ satisfies $|\tilde f'''| = \tfrac{k^2}{4}|f'''| \le \tfrac{k^3}{4} f''^{3/2} = 2\big(\tfrac{k^2}{4}f''\big)^{3/2} = 2\tilde f''^{3/2}$. So any function with a bounded ratio becomes self-concordant after multiplication by a suitable constant; the 2 just fixes the normalization in which the logarithmic barrier needs no constant.

### Self-concordance in several variables

> **Definition (self-concordant function on R^d)**
>
> A function $f : \mathbb{R}^d \to \mathbb{R}$ is self-concordant if (i) it is convex, and (ii) its restriction to every line is self-concordant: for every $x$ in the domain and every direction $v$, the function $g(s) = f(x + sv)$ is self-concordant on its domain $\{s : x + sv \in \mathrm{dom}\, f\}$.

Restricting to lines is the standard way to reduce a multivariable convexity question to a one-variable one, and the lecture uses the same device. In terms of $f$: $g''(0) = v^T\nabla^2 f(x)v$ and $g'''(0) = \nabla^3 f(x)[v, v, v]$, the third directional derivative.

The lecture lists the calculus rules that let you build self-concordant functions without differentiating three times.

> **Theorem 11.5 (self-concordance calculus)**
>
> (a) If $f$ is self-concordant and $\alpha \ge 1$, then $\alpha f$ is self-concordant. (b) If $f_1$ and $f_2$ are self-concordant, so is $f_1 + f_2$ (on the intersection of their domains). (c) If $f$ is self-concordant, so is $g(x) = f(Ax + b)$ for any matrix $A$ and vector $b$ of compatible sizes. (d) Convex quadratics $x^TQx + b^Tx + c$ with $Q \succeq 0$, the function $-\log x$, and $-\log\det X$ on positive definite matrices are self-concordant.

**Proof.** By the definition it suffices to check each claim along an arbitrary line, so all functions below are of one variable.

(a) $|(\alpha f)'''| = \alpha|f'''| \le 2\alpha f''^{3/2}$, and we want $\le 2(\alpha f'')^{3/2} = 2\alpha^{3/2}f''^{3/2}$. This holds because $\alpha \le \alpha^{3/2}$ when $\alpha \ge 1$. For $\alpha < 1$ the inequality goes the wrong way and the rule can fail (Exercise 10).

(b) Write $a = f_1''$ and $b = f_2''$, both $\ge 0$. Then $|f_1''' + f_2'''| \le 2a^{3/2} + 2b^{3/2}$, and we need $\le 2(a + b)^{3/2}$. If $a + b = 0$ both third derivatives vanish (the second clause of the one-dimensional definition), so assume $a + b > 0$ and set $p = a/(a + b) \in [0, 1]$. Dividing by $(a + b)^{3/2}$, we need $p^{3/2} + (1 - p)^{3/2} \le 1$. Since $u^{3/2} \le u$ for $u \in [0, 1]$, the left side is at most $p + (1 - p) = 1$.

(c) Along the line $x + sv$, $g(x + sv) = f\big((Ax + b) + s(Av)\big)$: the restriction of $g$ to a line is the restriction of $f$ to another line (or a constant, if $Av = 0$). Both are self-concordant.

(d) For quadratics the third derivative is zero; for $-\log x$ we checked equality above. For $-\log\det X$, restrict to a line $X + sV$ with $X \succ 0$ and $V$ symmetric. Write $X + sV = X^{1/2}(I + sX^{-1/2}VX^{-1/2})X^{1/2}$ and let $\mu_1, \ldots, \mu_m$ be the eigenvalues of the symmetric matrix $X^{-1/2}VX^{-1/2}$. The determinant of a product is the product of determinants, and $\det(I + sM) = \prod_i(1 + s\mu_i)$, so

$$
-\log\det(X + sV) = -\log\det X - \sum_{i=1}^m \log(1 + s\mu_i) .
$$

Each term $-\log(1 + s\mu_i)$ is $-\log$ composed with an affine function of $s$, self-concordant by (c); the sum is self-concordant by (b); the constant does not matter. ∎

Combining the rules: for any $a_i \in \mathbb{R}^d$ and $b_i \in \mathbb{R}$, the **logarithmic barrier** of a polyhedron,

$$
\phi(x) = -\sum_{i=1}^n \log\big(b_i - a_i^Tx\big), \qquad \mathrm{dom}\,\phi = \{x : a_i^Tx < b_i \text{ for all } i\},
$$

is self-concordant: each term is $-\log$ composed with the affine map $x \mapsto b_i - a_i^Tx$. This one function powers the interior-point method for linear programming in Section 11.9.

### The key consequence: curvature changes in a controlled way

Here is why self-concordance is useful. It bounds how much the curvature along a line can change, in units set by the curvature itself.

> **Lemma 11.6 (curvature along a line)**
>
> Let $\phi$ be self-concordant on an interval containing $[0, s]$, with $\phi''(0) > 0$ and $\phi'' > 0$ on the interval. Then
>
> $\dfrac{\phi''(0)}{\big(1 + s\,\phi''(0)^{1/2}\big)^2} \;\le\; \phi''(s) \;\le\; \dfrac{\phi''(0)}{\big(1 - s\,\phi''(0)^{1/2}\big)^2}$,
>
> where the upper bound requires $s < \phi''(0)^{-1/2}$.

**Proof.** Let $\psi(u) = \phi''(u)^{-1/2}$. By the equivalent form of self-concordance, $|\psi'(u)| \le 1$, so by the mean value theorem $\psi(0) - s \le \psi(s) \le \psi(0) + s$. Now invert, using $\phi''(s) = \psi(s)^{-2}$ and that $u \mapsto u^{-2}$ is decreasing for $u > 0$. From $\psi(s) \le \psi(0) + s$: $\phi''(s) \ge (\psi(0) + s)^{-2} = \phi''(0)/(1 + s\phi''(0)^{1/2})^2$, after multiplying numerator and denominator by $\phi''(0)$. From $\psi(s) \ge \psi(0) - s$, which is positive when $s < \psi(0) = \phi''(0)^{-1/2}$: $\phi''(s) \le (\psi(0) - s)^{-2} = \phi''(0)/(1 - s\phi''(0)^{1/2})^2$. ∎

Apply it to $f$ along a direction $v$ normalized so that $v^T\nabla^2 f(x)v = 1$. Then $\phi''(0) = 1$, and for $0 \le s < 1$ the curvature along the line satisfies $1/(1 + s)^2 \le \phi''(s) \le 1/(1 - s)^2$. In words: inside the ellipsoid $\{y : (y - x)^T\nabla^2 f(x)(y - x) < 1\}$, called the **Dikin ellipsoid** at $x$, the curvature seen along the ray from $x$ is comparable to its value at $x$, by factors that depend on nothing but the distance. (The Lemma only controls the curvature in the direction of the ray; the stronger matrix statement $(1 - r)^2\nabla^2 f(x) \preceq \nabla^2 f(y) \preceq (1 - r)^{-2}\nabla^2 f(x)$, with $r$ the distance from $x$ to $y$ in this norm, is also true, but we do not prove it or need it.) The ellipsoid is shaped by $\nabla^2 f(x)$, so the statement is affine invariant. A second fact, which we use without proof, is that the Dikin ellipsoid lies inside the domain of every closed self-concordant function (beyond the course: Nesterov 2018, Chapter 5). For $-\log x$ you can see it directly: $f''(x) = 1/x^2$, so the Dikin ellipsoid at $x$ is $|y - x| < x$, the interval $(0, 2x)$, which indeed contains only positive numbers.

## 11.8 Newton's method for self-concordant functions

### The theorem

> **Theorem 11.7 (Nesterov and Nemirovski)**
>
> Let $f$ be self-concordant, with positive definite Hessian at every point, closed (all sublevel sets closed) and bounded below, with minimum $f^\star$. Newton's method with backtracking line search (parameters $\alpha \in (0, \tfrac12)$, $\rho \in (0, 1)$), started at any $x_0 \in \mathrm{dom}\,f$, reaches $f(x_k) - f^\star \le \epsilon$ in fewer than
>
> $T = \dfrac{f(x_0) - f^\star}{\gamma} + \log_2\log_2\dfrac{1}{\epsilon}$
>
> iterations, where $\gamma = \dfrac{\alpha\rho(1 - 2\alpha)^2}{20 - 8\alpha}$ depends only on the line-search parameters.

The slides state the bound as "constant $\times$ $(f(x_0) - f^\star)$ $+ \log_2\log_2(1/\epsilon)$" and note that the total cost is $T$ times the cost of a Newton step; the explicit $\gamma$ is from Boyd and Vandenberghe, Section 9.6.4 (supplementary).

Compare it with Theorem 11.3. There are no $\beta_-$, $\beta_+$ or $L$. The only problem-dependent quantity is the initial suboptimality $f(x_0) - f^\star$, and that number is affine invariant: it does not change when you change coordinates. The bound is as invariant as the algorithm.

The constant is pessimistic. With $\alpha = 0.1$ and $\rho = 0.8$, $\gamma = 0.08 \cdot 0.64/19.2 = 0.002667$, so $1/\gamma = 375$. For $f(x_0) - f^\star = 10$ and $\epsilon = 10^{-10}$ the bound is $3750 + \log_2\log_2 10^{10} = 3750 + 5.05$, about 3755 iterations. In practice such problems take 10 to 30. What the theorem gives is the *shape* of the bound, with every constant known, which is what the complexity analysis of Section 11.12 needs.

The full proof is long; we prove its two main ingredients, using Lemma 11.6. Both use a slightly different damped step that makes the algebra clean, $x^+ = x + \frac{1}{1 + \lambda(x)}\Delta$, which needs no line search at all.

### A guaranteed decrease

> **Proposition 11.8 (decrease of the damped Newton step)**
>
> Under the hypotheses of Theorem 11.7, let $\lambda = \lambda(x) > 0$ and $\Delta$ the Newton step at $x$. Then $x^+ = x + \frac{1}{1 + \lambda}\Delta$ lies in the domain and
>
> $f(x^+) \le f(x) - \big(\lambda - \log(1 + \lambda)\big)$.

**Proof.** Let $\phi(s) = f(x + s\Delta)$. From Section 11.4, $\phi'(0) = \nabla f(x)^T\Delta = -\lambda^2$ and $\phi''(0) = \Delta^T\nabla^2 f(x)\Delta = \lambda^2$. The points $x + s\Delta$ with $0 \le s < 1/\lambda$ lie in the Dikin ellipsoid at $x$, hence in the domain (this is where closedness is used), and $\phi''(0)^{1/2} = \lambda$, so the upper bound of Lemma 11.6 reads

$$
\phi''(u) \le \frac{\lambda^2}{(1 - u\lambda)^2}, \qquad 0 \le u < 1/\lambda .
$$

Integrate from 0 to $s$, using $\int_0^s \lambda^2(1 - u\lambda)^{-2}\,du = \lambda\big((1 - s\lambda)^{-1} - 1\big)$:

$$
\phi'(s) \le -\lambda^2 + \frac{\lambda}{1 - s\lambda} - \lambda .
$$

Integrate again, using $\int_0^s \lambda(1 - u\lambda)^{-1}\,du = -\log(1 - s\lambda)$:

$$
\phi(s) \le \phi(0) - \lambda^2 s - \lambda s - \log(1 - s\lambda) .
$$

The right side is minimized where its derivative $-\lambda^2 - \lambda + \lambda/(1 - s\lambda)$ vanishes, that is $1/(1 - s\lambda) = 1 + \lambda$, or $s = \tfrac{1}{1 + \lambda}$. At that $s$, $-\lambda^2 s - \lambda s = -\lambda(1 + \lambda)/(1 + \lambda) = -\lambda$ and $-\log(1 - s\lambda) = -\log\tfrac{1}{1 + \lambda} = \log(1 + \lambda)$. So $f(x^+) = \phi\big(\tfrac{1}{1 + \lambda}\big) \le f(x) - \lambda + \log(1 + \lambda)$. ∎

The function $\omega(\lambda) = \lambda - \log(1 + \lambda)$ is positive and increasing for $\lambda > 0$ (its derivative is $\lambda/(1 + \lambda)$). So while $\lambda(x_k) \ge \tfrac14$, every damped step decreases $f$ by at least $\omega(\tfrac14) = 0.25 - \log 1.25 = 0.026856$, and there can be at most $(f(x_0) - f^\star)/0.026856 = 37.24\,(f(x_0) - f^\star)$ such steps. That is the first term of Theorem 11.7, with an explicit constant and no condition number.

### Stopping with the Newton decrement

> **Proposition 11.9 (the decrement bounds the suboptimality)**
>
> Under the hypotheses of Theorem 11.7, if $\lambda(x) < 1$ then
>
> $f(x) - f^\star \le -\lambda(x) - \log\big(1 - \lambda(x)\big)$, and the right side is at most $\lambda(x)^2$ when $\lambda(x) \le 0.68$.

**Proof.** Fix any direction $v \neq 0$ and scale it so that $v^T\nabla^2 f(x)v = 1$; let $\phi(s) = f(x + sv)$, so $\phi''(0) = 1$. By the Cauchy–Schwarz inequality in the inner product defined by $\nabla^2 f(x)$, $|\phi'(0)| = |\nabla f(x)^Tv| \le \big(\nabla f(x)^T\nabla^2 f(x)^{-1}\nabla f(x)\big)^{1/2}\big(v^T\nabla^2 f(x)v\big)^{1/2} = \lambda$, so $\phi'(0) \ge -\lambda$. The lower bound of Lemma 11.6 gives $\phi''(u) \ge 1/(1 + u)^2$ for $u \ge 0$. Integrating twice, as before:

$$
\phi'(s) \ge -\lambda + 1 - \frac{1}{1 + s}, \qquad \phi(s) \ge \phi(0) + (1 - \lambda)s - \log(1 + s) .
$$

For $\lambda < 1$ the right side, as a function of $s \ge 0$, is smallest where $1 - \lambda = 1/(1 + s)$, at $s = \lambda/(1 - \lambda)$, with value $\phi(0) + \lambda + \log(1 - \lambda)$. So $f$ never drops below $f(x) + \lambda + \log(1 - \lambda)$ along the ray from $x$ in direction $v$. Every point of the domain lies on such a ray (for $s < 0$ use $-v$), hence $f^\star \ge f(x) + \lambda + \log(1 - \lambda)$, which is the claim. For the last statement, $h(\lambda) = \lambda^2 + \lambda + \log(1 - \lambda)$ has $h(0) = 0$ and $h'(\lambda) = 2\lambda + 1 - 1/(1 - \lambda) = \lambda(1 - 2\lambda)/(1 - \lambda)$, positive on $(0, \tfrac12)$ and negative after; $h$ rises and then falls, and $h(0.68) = 0.4624 - 0.459434 = 0.002966 > 0$, so $h \ge 0$ on $[0, 0.68]$. ∎

This justifies the stopping rule: once $\lambda(x)^2 \le \epsilon$ (and $\epsilon \le 0.46$), the true suboptimality is at most $\epsilon$, a certificate computed from quantities already available at $x$, with no unknown constants.

The second ingredient, the quadratic phase, is the self-concordant counterpart of Theorem 11.2: if $\lambda(x) < 1$, the full Newton step $x^+ = x + \Delta$ stays in the domain and satisfies $\lambda(x^+) \le \big(\lambda(x)/(1 - \lambda(x))\big)^2$ (Nesterov 2018, Chapter 5, supplementary; we use it without proof). Once $\lambda \le \tfrac14$ this gives $\lambda(x^+) \le \tfrac{16}{9}\lambda(x)^2$, so the quantity $\tfrac{16}{9}\lambda$ is squared at every step, and Proposition 11.9 converts small $\lambda$ into small suboptimality. Together with Proposition 11.8 this gives an iteration bound of the form of Theorem 11.7, with every constant explicit.

> **Worked example 11.6: the logarithm, the extremal self-concordant function**
>
> Let $f(x) = x - \log x$ on $x > 0$, with minimizer $x^\star = 1$, $f^\star = 1$. Here $f'(x) = 1 - 1/x$, $f''(x) = 1/x^2$, so $\lambda(x) = |f'(x)|/\sqrt{f''(x)} = |1 - 1/x|\,x = |x - 1|$, and the Newton step is $\Delta = -f'/f'' = -(x - 1)x$.
>
> *Pure Newton* gives $x^+ = x - (x - 1)x = 2x - x^2$. From $x_0 = 3$ it jumps to $-3$, outside the domain. (Exercise 7 shows pure Newton converges exactly when $0 < x_0 < 2$.)
>
> *Damped Newton* $x^+ = x - \frac{(x - 1)x}{1 + |x - 1|}$. From $x_0 = 3$: $\lambda = 2$ and $x^+ = 3 - 6/3 = 1$, the exact minimizer. (For every $x > 1$ the damped step lands exactly on 1.)
>
> From $x_0 = 0.1$: $f(x_0) - f^\star = 0.1 + \ln 10 - 1 = 1.402585$, $\lambda = 0.9$, and Proposition 11.8 promises a decrease of at least $\omega(0.9) = 0.9 - \ln 1.9 = 0.258146$. The step gives $x_1 = 0.1 + 0.09/1.9 = 0.147368$ with actual decrease $0.340397$. Then $x_2 = 0.215191$, $x_3 = 0.309814$, $x_4 = 0.436327$, $x_5 = 0.593614$.
>
> Proposition 11.9 at $x_0 = 0.1$: $-\lambda - \log(1 - \lambda) = -0.9 - \ln 0.1 = 1.402585$, exactly the true gap. This is no accident. For $x < 1$, $\lambda = 1 - x$ and $-\lambda - \log(1 - \lambda) = x - 1 - \log x = f(x) - f^\star$. The function $-\log x$ satisfies the defining inequality with equality, so the bounds derived from it are attained: Proposition 11.9 cannot be improved.

## 11.9 Interior-point programming: the logarithmic barrier

### From constraints to a penalty that Newton can use

Newton's method minimizes smooth functions with no constraints. Most problems of interest have constraints. The lecture's goal problem is

$$
p^\star = \min_x\ f_0(x) \quad\text{subject to}\quad f_i(x) \le 0, \quad i = 1, \ldots, n,
$$

with $f_0, f_1, \ldots, f_n$ convex and twice differentiable. We assume, as the barrier method always does, that the problem is **strictly feasible** (some $x$ has $f_i(x) < 0$ for every $i$) and that the minimizers below exist and are unique.

The first move is to fold the constraints into the objective. Let $I(u) = 0$ if $u \le 0$ and $I(u) = +\infty$ if $u > 0$, the $\{0, \infty\}$-valued indicator function of the slides. Then the problem is equivalent to the unconstrained one

$$
\min_x\ f_0(x) + \sum_{i=1}^n I\big(f_i(x)\big),
$$

since any infeasible $x$ gets the value $+\infty$. This is exact but useless for Newton's method: $I$ is not differentiable, not even finite. The second move is to replace $I(u)$ by a smooth approximation:

$$
I(u) \approx -\frac{1}{t}\log(-u), \qquad u < 0,
$$

with a parameter $t > 0$. This function is convex and increasing, finite for every $u < 0$, and tends to $+\infty$ as $u$ approaches $0$ from below, so it keeps us strictly inside the feasible set. As $t \to \infty$ it tends to $0$ at every $u < 0$, that is, to $I$. Larger $t$ means a better approximation.

Think of the constraints as the walls of a room and the barrier as a cushion of force that pushes you away from each wall. The parameter $t$ controls how thin the cushion is. The picture fails in one way worth remembering: a real cushion only acts near the wall, while the logarithm acts everywhere, so for small $t$ the barrier distorts the problem even far from all walls; as $t \to 0$ the minimizer is pushed to a "middle" of the feasible set, the analytic center defined below.

Multiplying the approximate objective by $t$ (which does not change the minimizer) gives the form the slides use:

$$
x^\star(t) = \arg\min_x\ f_0(x) - \frac{1}{t}\sum_{i=1}^n \log\big(-f_i(x)\big) = \arg\min_x\ t f_0(x) + \phi(x), \qquad \phi(x) = -\sum_{i=1}^n \log\big(-f_i(x)\big).
$$

The function $\phi$ is the **logarithmic barrier** of the constraints, $t > 0$ is the **barrier parameter**, and the curve $\{x^\star(t) : t > 0\}$ is the **central path**. The minimizer of $\phi$ alone, when it exists, is the **analytic center** of the feasible set; it is where the central path starts as $t \to 0$.

> **Worked example 11.7: a central path in closed form**
>
> Minimize $f_0(x) = x$ subject to $1 \le x \le 3$, written as $f_1(x) = 1 - x \le 0$ and $f_2(x) = x - 3 \le 0$. Clearly $p^\star = 1$. The barrier problem is to minimize $tx - \log(x - 1) - \log(3 - x)$ over $1 < x < 3$.
>
> Setting the derivative to zero: $t - \frac{1}{x - 1} + \frac{1}{3 - x} = 0$. Put $u = x - 1 \in (0, 2)$, so $3 - x = 2 - u$, and multiply by $u(2 - u)$: $tu(2 - u) - (2 - u) + u = 0$, that is $tu^2 - (2t + 2)u + 2 = 0$. The quadratic formula gives $u = \big((t + 1) \pm \sqrt{(t + 1)^2 - 2t}\big)/t = \big((t + 1) \pm \sqrt{t^2 + 1}\big)/t$. The plus sign gives $u > 2$ (outside the domain), so
>
> $x^\star(t) = 1 + \dfrac{t + 1 - \sqrt{t^2 + 1}}{t}$.
>
> At $t = 1$: $x^\star = 3 - \sqrt2 = 1.585786$. At $t = 10$: $x^\star = 1.095012$. At $t = 100$: $x^\star = 1.009950$. The analytic center (the limit $t \to 0$) is the midpoint 2. The gap $x^\star(t) - p^\star$ is $0.585786$, $0.095012$, $0.009950$: it shrinks like $1/t$, and Section 11.10 proves that it is always at most $n/t = 2/t$.

### Example: linear programming

For a linear program in inequality form, with $A \in \mathbb{R}^{n \times d}$ having rows $a_i^T$,

$$
\min_x\ c^Tx \quad\text{subject to}\quad Ax \le b,
$$

the central path is $x^\star(t) = \arg\min_x\ t\,c^Tx - \sum_{i=1}^n \log(b_i - a_i^Tx)$. The objective is self-concordant (a linear function plus the barrier of a polyhedron, Section 11.7). Write $r_i = b_i - a_i^Tx > 0$ for the slacks. Differentiating each term, $\nabla\big(-\log(b_i - a_i^Tx)\big) = a_i/r_i$ and $\nabla^2\big(-\log(b_i - a_i^Tx)\big) = a_ia_i^T/r_i^2$, so

$$
\nabla\big(tc^Tx + \phi(x)\big) = tc + A^T\Big(\tfrac{1}{r_1}, \ldots, \tfrac{1}{r_n}\Big), \qquad \nabla^2\phi(x) = A^T\,\mathrm{diag}\Big(\frac{1}{r_i^2}\Big)A = \sum_{i=1}^n \frac{a_ia_i^T}{r_i^2}.
$$

Forming this Hessian costs $O(nd^2)$ operations, as the slides note, and solving the Newton system $O(d^3)$ more.

Our running LP has $d = 2$ variables and $n = 5$ constraints:

$$
A = \begin{bmatrix} -1 & 0\\ 0 & -1\\ 1 & 1\\ 1 & -1\\ -1 & 1\end{bmatrix}, \quad b = \begin{bmatrix} 0\\ 0\\ 4\\ 2\\ 2\end{bmatrix}, \quad c = \begin{bmatrix} -1\\ -2\end{bmatrix}.
$$

The constraints say $x_1 \ge 0$, $x_2 \ge 0$, $x_1 + x_2 \le 4$, $x_1 - x_2 \le 2$, $x_2 - x_1 \le 2$: a pentagon with vertices $(0, 0)$, $(2, 0)$, $(3, 1)$, $(1, 3)$, $(0, 2)$. Minimizing $-x_1 - 2x_2$ means pushing up and to the right, mostly up. Checking the vertices, the values are $0, -2, -5, -7, -4$, so $p^\star = -7$ at $x = (1, 3)$.

The analytic center is $(\tfrac43, \tfrac43)$. Check: there the slacks are $r = (\tfrac43, \tfrac43, \tfrac43, 2, 2)$ and $\sum_i a_i/r_i = \tfrac34\big((-1, 0) + (0, -1) + (1, 1)\big) + \tfrac12\big((1, -1) + (-1, 1)\big) = 0$. Following the central path with Newton's method gives $x^\star(1) = (1.419852, 2.101691)$, $x^\star(10) = (1.068644, 2.867426)$ and $x^\star(100) = (1.006697, 2.986666)$, heading for the vertex $(1, 3)$ through the interior.

### Other self-concordant barriers

The slides list barriers for the other standard cones; each is self-concordant, so the Newton analysis of Section 11.8 applies to the centering problems built from them. (The gap formula $n/t$ of Section 11.10 is proved for the barrier $-\sum_i\log(-f_i)$ of $n$ scalar constraints. For the cone barriers below, $n$ is replaced by the barrier's own parameter, for example 2 for the second-order cone barrier; this is beyond the course, Boyd and Vandenberghe, Section 11.6.)

- $-\log\det X$ is a self-concordant barrier for the cone of positive semidefinite matrices (Theorem 11.5(d)); it is the basis of interior-point methods for semidefinite programs.
- For a convex quadratic $q(x) = x^TQx + b^Tx + c$ with $Q \succeq 0$, $-\log(-q(x))$ is a self-concordant barrier for the convex set $\{x : q(x) < 0\}$. (The slide writes the quadratic with the opposite sign convention; the set must be the one where the convex quadratic is negative, otherwise it is not convex.)
- $-\log(y^2 - x^Tx)$ is a self-concordant barrier for the second-order cone $\{(x, y) : \|x\|_2 < y\}$.

## 11.10 How far is the central path from optimal?

### The gap theorem

How good is $x^\star(t)$ as an approximate solution of the original problem? The answer, from the lecture, is a clean formula with a beautiful proof through duality.

> **Theorem 11.10 (optimality gap of the central path)**
>
> For every $t > 0$, the point $x^\star(t)$ is strictly feasible, and
>
> $f_0\big(x^\star(t)\big) - p^\star \le \dfrac{n}{t}$.
>
> Moreover $\lambda_i^\star(t) = -\dfrac{1}{t f_i(x^\star(t))}$, $i = 1, \ldots, n$, is a strictly positive dual feasible point whose dual value is exactly $f_0(x^\star(t)) - n/t$.

**Proof.** Strict feasibility holds because $x^\star(t)$ is in the domain of $\phi$.

*Step 1: the centrality condition.* $x^\star(t)$ minimizes the smooth convex function $tf_0 + \phi$, so its gradient vanishes there. Since $\nabla\big(-\log(-f_i(x))\big) = \nabla f_i(x)/(-f_i(x))$, this reads

$$
t\nabla f_0\big(x^\star(t)\big) + \sum_{i=1}^n \frac{1}{-f_i(x^\star(t))}\,\nabla f_i\big(x^\star(t)\big) = 0 .
$$

For a convex differentiable function a zero gradient is necessary and sufficient for a minimum, so this condition characterizes $x^\star(t)$.

*Step 2: $x^\star(t)$ minimizes a Lagrangian.* Divide by $t$ and use the definition of $\lambda^\star(t)$:

$$
\nabla f_0\big(x^\star(t)\big) + \sum_{i=1}^n \lambda_i^\star(t)\,\nabla f_i\big(x^\star(t)\big) = 0 .
$$

This is the gradient, with respect to $x$, of the Lagrangian $L(x, \lambda) = f_0(x) + \sum_i \lambda_i f_i(x)$ at $\lambda = \lambda^\star(t)$. Since $-f_i(x^\star(t)) > 0$ and $t > 0$, every $\lambda_i^\star(t) > 0$; so $L(\cdot, \lambda^\star(t))$ is a nonnegative combination of convex functions, hence convex, and a zero gradient means $x^\star(t)$ minimizes it.

*Step 3: weak duality.* The dual function is $g(\lambda) = \min_x L(x, \lambda)$. For any $\lambda \succeq 0$ and any feasible $x$, $L(x, \lambda) \le f_0(x)$ because each $\lambda_if_i(x) \le 0$; hence $g(\lambda) \le f_0(x)$, and minimizing over feasible $x$ gives $g(\lambda) \le p^\star$ (Chapter 2 and Chapter 8 used the same fact). Following the chain on the slides,

$$
\begin{aligned}
p^\star \ \ge\ \max_{\lambda \succeq 0}\ g(\lambda) \ &\ge\ g\big(\lambda^\star(t)\big) = \min_x L\big(x, \lambda^\star(t)\big) = f_0\big(x^\star(t)\big) + \sum_{i=1}^n \lambda_i^\star(t)\,f_i\big(x^\star(t)\big)\\
&= f_0\big(x^\star(t)\big) - \sum_{i=1}^n \frac{f_i(x^\star(t))}{t f_i(x^\star(t))} = f_0\big(x^\star(t)\big) - \frac{n}{t} .
\end{aligned}
$$

Rearranging gives the bound. ∎

Three things deserve emphasis. The bound depends only on the number of constraints and on $t$, not on the data. It comes with a *certificate*: the dual point $\lambda^\star(t)$ proves the bound without knowing $p^\star$. And it tells us how to choose $t$: to guarantee accuracy $\epsilon$, take $t \ge n/\epsilon$.

The centrality condition also has a famous algebraic form. With $\lambda_i = \lambda_i^\star(t)$, the definition says $-\lambda_if_i(x) = 1/t$ for every $i$. The optimality (KKT) conditions of the original problem require complementary slackness, $-\lambda_if_i(x) = 0$. The central path satisfies all the KKT conditions except that complementary slackness is relaxed to $-\lambda_if_i(x) = 1/t$; as $t \to \infty$ it is restored. This is the starting point of the primal-dual interior-point methods mentioned on the lecture's last slide.

> **Worked example 11.8: dual certificates along the central path of the pentagon LP**
>
> For the LP of Section 11.9, $f_i(x) = a_i^Tx - b_i$, so $\lambda_i^\star(t) = 1/(t\,r_i)$ with slacks $r_i = b_i - a_i^Tx^\star(t)$. The LP dual is: maximize $-b^T\lambda$ subject to $A^T\lambda + c = 0$, $\lambda \succeq 0$.
>
> At $t = 1$, $x^\star(1) = (1.419852, 2.101691)$, the slacks are $r = (1.419852, 2.101691, 0.478457, 2.681839, 1.318161)$ and so $\lambda^\star(1) = (0.704299, 0.475807, 2.090053, 0.372878, 0.758633)$. Dual feasibility, first component: $-\lambda_1 + \lambda_3 + \lambda_4 - \lambda_5 + c_1 = -0.704299 + 2.090053 + 0.372878 - 0.758633 - 1 = -0.000001$; second component: $-\lambda_2 + \lambda_3 - \lambda_4 + \lambda_5 - 2 = 0.000001$. Both residuals are zero to the accuracy of the rounded six-digit entries (with full precision they are below $10^{-10}$).
>
> The dual value is $-b^T\lambda^\star(1) = -(4 \cdot 2.090053 + 2 \cdot 0.372878 + 2 \cdot 0.758633) = -10.623234$, and the primal value is $c^Tx^\star(1) = -1.419852 - 2 \cdot 2.101691 = -5.623234$. Their difference is $5.000000 = n/t$ exactly, as the theorem says. So without knowing $p^\star$ we know $-10.623234 \le p^\star \le -5.623234$. The true gap is $-5.623234 - (-7) = 1.376766$, well inside the bound.
>
> At $t = 10$ and $t = 100$ the bounds are $0.5$ and $0.05$ and the true gaps $0.196503$ and $0.019972$. The dual points approach $\lambda^\star(100) = (0.009933, 0.003348, 1.506641, 0.002513, 0.499220)$, close to the optimal dual solution $(0, 0, 1.5, 0, 0.5)$, whose positive entries mark the two constraints active at the optimal vertex $(1, 3)$.

The interactive below lets you slide $t$ along the central path of the pentagon. Watch the point move from the analytic center toward the optimal vertex, and watch the two readouts: the guaranteed gap $5/t$ and the true gap. Notice that the dual entries for the three inactive constraints shrink like $1/t$ while those of the two active ones converge to $1.5$ and $0.5$.

<!-- visual:i11-2 -->

## 11.11 The barrier method

### The algorithm

Theorem 11.10 suggests solving one barrier problem with $t = n/\epsilon$. That works in principle but badly in practice: for large $t$ the barrier problem is extremely ill-conditioned near the boundary, and Newton's method from a poor starting point needs many damped steps. The barrier method instead follows the central path, increasing $t$ geometrically and warm-starting each Newton solve at the previous center. The slides give it in four steps.

> **Algorithm (barrier method)**
>
> Given a strictly feasible $x$, an initial $t = t^{(0)} > 0$, a factor $\mu > 1$ and a tolerance $\epsilon > 0$, repeat:
>
> 1. *Centering step.* Compute $x^\star(t)$ by minimizing $tf_0 + \phi$ with Newton's method, starting at $x$.
> 2. *Update.* $x := x^\star(t)$.
> 3. *Stopping criterion.* Quit if $n/t < \epsilon$.
> 4. *Increase t.* $t := \mu t$.

The outer loop is the "centering" loop; the inner Newton iterations are the real work. By Theorem 11.10 the method terminates with $f_0(x^\star(t)) - p^\star \le n/t < \epsilon$. In practice each centering stops when $\tfrac12\lambda^2$ is tiny, so $x$ is only approximately central; the bound then holds approximately, and the accuracy loss is negligible when the centering tolerance is small (Boyd and Vandenberghe, Section 11.3, supplementary).

### The choice of mu

The factor $\mu$ is a trade-off, as the slides stress. A large $\mu$ means few outer iterations, but each new center is far from the old one, so each centering needs more Newton steps. A small $\mu$ means each centering is easy (the old center is an excellent starting point) but there are many of them. Typical values are $\mu = 10$ to $20$.

Here is an experiment that shows the trade-off. Take the LP with $d = 2$ variables and $n = 50$ constraints $a_i^Tx \le 1$, $a_i = (\cos\theta_i, \sin\theta_i)$, $\theta_i = 2\pi(i - 1)/50$: a regular 50-gon circumscribing the unit circle. Take $c = -(\cos 0.3, \sin 0.3)$, so $p^\star = -1.001877$. Start at the analytic center $x = 0$ with $t^{(0)} = 1$, stop at $n/t < 10^{-6}$, and center with Newton's method using backtracking ($\alpha = 0.01$, $\rho = 0.5$, also halving the step while it leaves the domain) until $\tfrac12\lambda^2 \le 10^{-10}$.

| $\mu$ | centering steps | total Newton steps | Newton steps per centering |
|---|---|---|---|
| 2 | 27 | 79 | 1 to 5 |
| 10 | 9 | 49 | 2 to 7 |
| 50 | 6 | 34 | 2 to 8 |
| 150 | 5 | 28 | 2 to 8 |

The figure plots, for each $\mu$, the duality gap bound $n/t$ against the cumulative number of Newton steps, on a logarithmic vertical axis. Each centering is a horizontal run (Newton steps at fixed $t$) followed by a vertical drop by the factor $\mu$. The overall slope is what matters: every curve is roughly a straight line, so the gap falls *linearly* (geometrically) in the total Newton effort, and once $\mu$ is about 10 or more the slopes are similar. On this tiny problem larger $\mu$ still wins slightly; the slides note that the number of outer iterations is in the tens and not very sensitive to $\mu$ once $\mu \ge 10$.

<!-- visual:f11-4 -->

The lecture also reports a numerical example on second-order cone programs: minimize $f^Tx$ subject to $\|A_ix + b_i\|_2 \le c_i^Tx + d_i$, $i = 1, \ldots, n$, using the self-concordant barrier $-\sum_i \log\big((c_i^Tx + d_i)^2 - \|A_ix + b_i\|_2^2\big)$, on randomly generated instances with $n = 50$ and $x \in \mathbb{R}^{50}$. The plots of that experiment are not part of the text retained for this book, so we do not reproduce its numbers; the qualitative behaviour is the one in Figure f11-4.

> **Beyond the course: finding a strictly feasible start**
>
> The barrier method needs a strictly feasible starting point. When none is known, a *phase I* problem finds one: minimize $s$ over $(x, s)$ subject to $f_i(x) \le s$. Any $x$ with $s$ large is strictly feasible for it, so the barrier method applies; if its optimal value is negative, the $x$ found is strictly feasible for the original problem, and if it is positive, the original problem is infeasible (Boyd and Vandenberghe, Section 11.4).

## 11.12 Complexity of the barrier method

### Counting centering steps

Assume each centering is exact. After the initial centering at $t^{(0)}$ and $k$ increases, $t = \mu^kt^{(0)}$ and Theorem 11.10 gives a gap of at most $n/(\mu^kt^{(0)})$. (The slide prints this as "$\mu^knt_0$"; the gap of course decreases with $k$.) It is below $\epsilon$ once $\mu^k \ge n/(\epsilon t^{(0)})$, that is, after

$$
k = \left\lceil \frac{\log\big(n/(\epsilon t^{(0)})\big)}{\log\mu} \right\rceil
$$

centering steps, plus the initial one.

### Counting Newton steps per centering

Each centering minimizes $F(x) = \mu tf_0(x) + \phi(x)$ starting from the previous center $x = x^\star(t)$. If $F$ is self-concordant (true for LPs, and for any problem in which $tf_0 + \phi$ is self-concordant for every $t \ge t^{(0)}$), Theorem 11.7 bounds the Newton steps by

$$
\frac{F\big(x^\star(t)\big) - F\big(x^\star(\mu t)\big)}{\gamma} + \log_2\log_2\frac{1}{\epsilon_{\mathrm{N}}},
$$

where $\epsilon_{\mathrm{N}}$ is the centering tolerance. Everything hinges on the initial suboptimality of the warm start. The slides state the answer and point to Boyd and Vandenberghe, Section 11.5, for the proof; here it is.

> **Proposition 11.11 (the warm start is good)**
>
> $\big(\mu tf_0(x) + \phi(x)\big) - \big(\mu tf_0(x^+) + \phi(x^+)\big) \le n(\mu - 1 - \log\mu)$, where $x = x^\star(t)$ and $x^+ = x^\star(\mu t)$.

**Proof.** Write $\lambda_i = \lambda_i^\star(t) = -1/(tf_i(x))$, so $-f_i(x) = 1/(t\lambda_i)$. The barrier difference is

$$
\phi(x) - \phi(x^+) = \sum_{i=1}^n \log\frac{-f_i(x^+)}{-f_i(x)} = \sum_{i=1}^n \log\big(-t\lambda_if_i(x^+)\big) = \sum_{i=1}^n \log\big(-\mu t\lambda_if_i(x^+)\big) - n\log\mu .
$$

Apply $\log a \le a - 1$ (valid for all $a > 0$; here $a = -\mu t\lambda_if_i(x^+) > 0$) to each term:

$$
\phi(x) - \phi(x^+) \le -\mu t\sum_{i=1}^n \lambda_if_i(x^+) - n - n\log\mu .
$$

Add $\mu tf_0(x) - \mu tf_0(x^+)$ to both sides. The left side becomes the quantity we want to bound, and the right side is

$$
\mu tf_0(x) - \mu t\Big(f_0(x^+) + \sum_{i=1}^n \lambda_if_i(x^+)\Big) - n - n\log\mu = \mu tf_0(x) - \mu t\,L(x^+, \lambda) - n - n\log\mu .
$$

By Theorem 11.10, $L(x^+, \lambda) \ge \min_z L(z, \lambda) = g(\lambda) = f_0(x) - n/t$. Substituting,

$$
\le \mu tf_0(x) - \mu t\Big(f_0(x) - \frac{n}{t}\Big) - n - n\log\mu = \mu n - n - n\log\mu = n(\mu - 1 - \log\mu). \qquad ∎
$$

So each centering needs at most $n(\mu - 1 - \log\mu)/\gamma + \log_2\log_2(1/\epsilon_{\mathrm{N}})$ Newton steps, and the total is at most

$$
N = \left\lceil \frac{\log\big(n/(\epsilon t^{(0)})\big)}{\log\mu} \right\rceil \left(\frac{n(\mu - 1 - \log\mu)}{\gamma} + \log_2\log_2\frac{1}{\epsilon_{\mathrm{N}}}\right),
$$

plus the initial centering. This formula makes the trade-off precise. As $\mu$ grows, the first factor shrinks like $1/\log\mu$ while the second grows roughly like $n\mu/\gamma$.

### Polynomial time

The choice that makes the worst-case bound clean is $\mu = 1 + 1/\sqrt{n}$ (the slides say it optimizes the worst-case complexity; we only prove the bound it gives, not optimality). Two elementary inequalities show why.

- $\mu - 1 - \log\mu \le \tfrac12(\mu - 1)^2$ for $\mu \ge 1$ (Exercise 16). With $\mu - 1 = 1/\sqrt n$ this gives $n(\mu - 1 - \log\mu) \le \tfrac12$: each centering needs at most $1/(2\gamma) + \log_2\log_2(1/\epsilon_{\mathrm{N}})$ Newton steps, a constant independent of the problem.
- $\log\mu \ge (\mu - 1)/\mu$ for $\mu > 1$ (also Exercise 16). With $\mu = 1 + 1/\sqrt n$, $(\mu - 1)/\mu = 1/(\sqrt n + 1)$, so the number of centering steps is at most $(\sqrt n + 1)\log\big(n/(\epsilon t^{(0)})\big)$, rounded up.

Multiplying:

$$
N = O\Big(\sqrt{n}\,\log\frac{n}{t^{(0)}\epsilon}\Big) .
$$

This is the theorem behind the phrase "interior-point methods run in polynomial time": the number of Newton steps grows like the square root of the number of constraints times the logarithm of the required accuracy, and each Newton step costs a polynomial number of operations ($O(nd^2)$ for an LP). The slides close the analysis with the practical caveat: this $\mu$ optimizes the worst-case bound, but in practice one uses a fixed $\mu$ between 10 and 20.

> **Worked example 11.9: what the bounds say, and what really happens**
>
> Take $n = 100$ constraints, $t^{(0)} = 1$, $\epsilon = 10^{-6}$, so $n/(\epsilon t^{(0)}) = 10^8$, and the line-search constants $\alpha = 0.1$, $\rho = 0.8$ of Section 11.8 ($1/\gamma = 375$); take $\log_2\log_2(1/\epsilon_{\mathrm{N}}) \approx 5.05$ ($\epsilon_{\mathrm{N}} = 10^{-10}$).
>
> *With the practical choice $\mu = 10$:* $\log(10^8)/\log 10 = 8$ centering steps. The per-centering bound is $100(10 - 1 - \ln 10)/\gamma = 100 \cdot 6.697415 \cdot 375 = 251153$ Newton steps. A uselessly large number.
>
> *With $\mu = 1 + 1/\sqrt{100} = 1.1$:* $\ln(10^8)/\ln 1.1 = 193.27$, so 194 centering steps, each bounded by $100(0.1 - \ln 1.1) \cdot 375 + 5.05 = 175.87 + 5.05 = 180.92$ Newton steps. Total bound: $194 \times 180.92 = 35098$.
>
> *In reality*, the 50-gon experiment with $\mu = 10$ took 49 Newton steps in total, and the lecture's conclusion puts the typical load of an interior-point method at 20 to 30 linear systems. The worst-case analysis is what proves polynomial time and explains the role of $\mu$; it is not a prediction of the running time.

## 11.13 Reformulating non-differentiable objectives

Interior-point methods need smooth objectives and constraints with self-concordant barriers. Many important objectives are not smooth: norms, maxima, absolute values. The lecture's last technical slide shows the standard remedy: introduce new variables so that the nonsmoothness moves into linear inequality constraints.

The example is **robust regression**: given $A \in \mathbb{R}^{n \times d}$ and $b \in \mathbb{R}^n$, minimize $\|Ax - b\|_1 = \sum_i |a_i^Tx - b_i|$. The $\ell_1$ loss penalizes large residuals much less than least squares does, so a few wild data points do not drag the fit. First name the residual, $y = Ax - b$, giving $\min \|y\|_1$ subject to $Ax - b = y$. Then bound each absolute value by a new variable $s_i$:

$$
\min_{x, y, s}\ \mathbf{1}^Ts \quad\text{subject to}\quad -s_i \le y_i \le s_i \ \ (i = 1, \ldots, n), \qquad Ax - b = y .
$$

Why is this the same problem? For fixed $x$, the constraints say $s_i \ge |y_i|$, and the objective wants every $s_i$ as small as possible, so at the optimum $s_i = |y_i|$ and the objective equals $\|Ax - b\|_1$. Eliminating $y$ gives an LP in $(x, s)$ with $2n$ inequality constraints $a_i^Tx - b_i - s_i \le 0$ and $-a_i^Tx + b_i - s_i \le 0$, to which the barrier method applies directly.

> **Worked example 11.10: the median as an interior-point solution**
>
> Fit a single number $x$ to the data $b = (1, 2, 3, 4, 50)$; here $A$ is the column of ones, $n = 5$, $d = 1$, and the last data point is an outlier. Least squares gives the mean, $12$, dragged far from the bulk of the data; its $\ell_1$ cost is $11 + 10 + 9 + 8 + 38 = 76$. The $\ell_1$ fit is the median, $x = 3$, with cost $p^\star = 2 + 1 + 0 + 1 + 47 = 51$.
>
> The LP has variables $(x, s_1, \ldots, s_5)$ and $2n = 10$ constraints. Its barrier problem is to minimize $t\sum_i s_i - \sum_i\big(\log(s_i - r_i) + \log(s_i + r_i)\big)$ with $r_i = x - b_i$. For fixed $x$, each $s_i$ can be minimized out: the derivative $t - \frac{1}{s_i - r_i} - \frac{1}{s_i + r_i} = 0$ gives $t(s_i^2 - r_i^2) = 2s_i$, whose positive root is
>
> $s_i(t) = \dfrac{1 + \sqrt{1 + t^2r_i^2}}{t}$,
>
> a smooth function slightly larger than $|r_i|$ (it equals $2/t$ at $r_i = 0$ and approaches $|r_i| + 1/t$ for large $|r_i|$). Along the central path the barrier method is in effect minimizing a smoothed absolute loss that sharpens as $t$ grows.
>
> Numerically, $x^\star(1) = 3.299341$, $x^\star(10) = 3.008977$, $x^\star(100) = 3.000095$. The objective gaps $\sum_i s_i - p^\star$ are $7.123222$, $0.612972$, $0.060127$, each below the guarantee $2n/t = 10/t$ of Theorem 11.10 (10, 1 and 0.1).

The same device handles other nonsmooth objectives. A maximum of affine functions, $\max_i(a_i^Tx - b_i)$, becomes "minimize $u$ subject to $a_i^Tx - b_i \le u$" (the *epigraph* form); a Euclidean norm $\|Ax - b\|_2 \le u$ is a second-order cone constraint with the barrier of Section 11.9. The price is a larger problem; the reward is that a nonsmooth problem, which would need the slow subgradient methods of Chapter 1, can be solved to high accuracy in a few dozen Newton steps.

## 11.14 Exercises

1. **(Concept)** Let $f(x) = \tfrac12(x_1^2 + 100x_2^2)$. (a) What contraction factor does Theorem 11.1 guarantee for gradient descent with step $1/\beta_+$? (b) Substitute $y_2 = 10x_2$; what are $\beta_\pm$ for the new function, and what does gradient descent with step 1 do? (c) How many steps does Newton's method need in either coordinate system? (d) Show that, for any $f$ with $\nabla^2 f(x) \succ 0$, the Newton step at $x$ is the gradient step with step size 1 for the function $g(y) = f(H^{-1/2}y)$, $H = \nabla^2 f(x)$, mapped back to $x$ coordinates.
2. **(Computation)** A function has $\beta_- = 2$ and $\beta_+ = 50$. (a) Compute $\kappa$ and the number of gradient steps that Theorem 11.1 needs to guarantee $f(x_k) - f^\star \le 10^{-4}(f(x_0) - f^\star)$. (b) Compute the heavy-ball parameters $\eta$ and $\beta$ and the contraction factor $\sqrt\beta$. (c) On a quadratic with this spectrum, how many steps does each method need to shrink the worst eigen-coordinate of the error by a factor $10^4$?
3. **(Proof)** Let $f$ be $\beta_-$-strongly convex on $\mathbb{R}^d$ with minimizer $x^\star$. Prove (a) $f(x) - f^\star \ge \tfrac{\beta_-}{2}\|x - x^\star\|_2^2$ and (b) $\|x - x^\star\|_2 \le \|\nabla f(x)\|_2/\beta_-$. (c) Conclude from Theorem 11.1 that gradient descent with step $1/\beta_+$ satisfies $\|x_k - x^\star\|_2^2 \le \tfrac{2}{\beta_-}(1 - 1/\kappa)^k(f(x_0) - f^\star)$.
4. **(Computation)** Apply the heavy-ball method to $f(x) = \tfrac12x^T\mathrm{diag}(1, 4, 9)\,x$. (a) Compute $\eta$ and $\beta$. (b) For each eigenvalue, write the characteristic equation and find its roots and their moduli. (c) Compare with gradient descent at step $1/9$: how many steps does each method need to shrink every eigen-coordinate by $10^6$ (ignore the polynomial factor at double roots)?
5. **(Computation)** Let $f(x) = \tfrac12x_1^2 + x_2^2 - \log(1 - x_1 - x_2)$ on $\{x_1 + x_2 < 1\}$. (a) Explain why $f$ is self-concordant. (b) At $x = 0$ compute $\nabla f$, $\nabla^2 f$, the Newton step and $\lambda(0)^2$. (c) Does the full step pass the Armijo test with $\alpha = 0.25$? Compare the actual decrease with the model's prediction $\tfrac12\lambda^2$. (d) Find the exact minimizer and $f^\star$, and compare with the lower bound of Proposition 11.9.
6. **(Proof)** Let $f$ be $\beta_-$-strongly convex and $\beta_+$-smooth and let $\Delta$ be the Newton step at $x$. Prove that $f(x + s\Delta) \le f(x) - s\lambda^2\big(1 - s\beta_+/(2\beta_-)\big)$, and deduce that backtracking with parameters $\alpha, \rho$ returns a step $s \ge \min\{1,\ 2\rho(1 - \alpha)\beta_-/\beta_+\}$.
7. **(Computation)** For $f(x) = x - \log x$, (a) show that the pure Newton iteration is $x^+ = 2x - x^2$ and that $1 - x^+ = (1 - x)^2$; (b) compute four iterates from $x_0 = 0.5$; (c) find exactly the starting points from which pure Newton converges; (d) check that $\lambda(x^+) = \lambda(x)^2$ and compare with the bound $\lambda(x^+) \le (\lambda/(1 - \lambda))^2$ of Section 11.8.
8. **(Proof)** Let $A$ be invertible, $b$ a vector, and $g(y) = f(Ay + b)$. (a) Prove that if $x_0 = Ay_0 + b$ then the Newton iterates (pure, or with backtracking) satisfy $x_k = Ay_k + b$ for all $k$, and that the Newton decrements agree. (b) For $f(x) = \tfrac12\|x\|_2^2$, $A = \mathrm{diag}(1, 2)$, $b = 0$, $y_0 = (1, 1)$ and step $\eta = \tfrac14$, compute one gradient step for $g$ and one for $f$ from $x_0 = Ay_0$, and show that gradient descent is not affine invariant.
9. **(Computation)** Decide where each function is self-concordant: (a) $e^x$; (b) $x\log x - \log x$ on $x > 0$; (c) $1/x$ on $x > 0$; (d) $x^4$.
10. **(Proof)** (a) Show that $-\tfrac12\log x$ is not self-concordant at any point, so the condition $\alpha \ge 1$ in Theorem 11.5(a) cannot be dropped. (b) Show that $f(x) = -\log x - \log(1 - x)$ is self-concordant on $(0, 1)$ and check the defining inequality numerically at $x = \tfrac14$. (c) If $|f'''| \le kf''^{3/2}$ with $k > 2$, for which constants $\alpha$ is $\alpha f$ self-concordant?
11. **(Proof)** Let $X \succ 0$, $V$ symmetric, and $\mu_i$ the eigenvalues of $X^{-1/2}VX^{-1/2}$. For $h(s) = -\log\det(X + sV)$, show $h'(0) = -\sum_i\mu_i$, $h''(0) = \sum_i\mu_i^2$, $h'''(0) = -2\sum_i\mu_i^3$, and prove $|h'''(0)| \le 2h''(0)^{3/2}$ directly. Evaluate everything for $X = \mathrm{diag}(1, 2)$, $V = \begin{bmatrix} 1 & 1\\ 1 & 0\end{bmatrix}$.
12. **(Computation)** Run the damped Newton method $x^+ = x - \frac{(x - 1)x}{1 + |x - 1|}$ for $f(x) = x - \log x$ from $x_0 = 0.1$. (a) For the first two steps compare the actual decrease with the guarantee $\omega(\lambda)$ of Proposition 11.8. (b) Evaluate the bound of Proposition 11.9 at $x_2$. (c) After how many steps is $\lambda < \tfrac14$, and how does that compare with the worst-case count $37.24\,(f(x_0) - f^\star)$?
13. **(Computation)** Minimize $x_1 + x_2$ over the box $0 \le x_1, x_2 \le 1$ ($n = 4$ constraints). (a) Find the analytic center and a closed form for the central path. (b) Evaluate $x^\star(t)$ and the true gap at $t = 1$ and $t = 10$ and compare with $n/t$. (c) Compute the dual point $\lambda^\star(t)$ at $t = 1$ and verify that the duality gap is exactly $4/t$.
14. **(Proof)** For the LP $\min c^Tx$ subject to $Ax \le b$, let $x = x^\star(t)$ and $\lambda_i = 1/(t(b_i - a_i^Tx))$. Prove directly, without the general Theorem 11.10, that $\lambda \succ 0$, $A^T\lambda + c = 0$, and $c^Tx + b^T\lambda = n/t$; conclude $c^Tx - p^\star \le n/t$.
15. **(Application)** An LP has $n = 1000$ constraints; we start at $t^{(0)} = 1$ and want $\epsilon = 10^{-8}$. (a) How many centering steps does the barrier method take with $\mu = 20$ and with $\mu = 1 + 1/\sqrt{1000}$? (b) Compute $n(\mu - 1 - \log\mu)$ for both. (c) With $1/\gamma = 375$ and $\log_2\log_2(1/\epsilon_{\mathrm{N}}) = 5.05$, evaluate the total Newton-step bound of Section 11.12 for both choices. Which would you use in practice, and why?
16. **(Proof)** (a) Prove $\mu - 1 - \log\mu \le \tfrac12(\mu - 1)^2$ for $\mu \ge 1$. (b) Prove $\log\mu \ge 1 - 1/\mu$ for $\mu > 0$. (c) Use both to show that with $\mu = 1 + 1/\sqrt n$ the total number of Newton steps of the barrier method is $O\big(\sqrt n\log(n/(t^{(0)}\epsilon))\big)$.
17. **(Application)** (a) Write the Chebyshev (minimax) fit $\min_x\max_i|a_i^Tx - b_i|$ as an LP, and solve it by hand for the data of Worked example 11.10. How large must $t$ be for the central point to be guaranteed within $10^{-3}$ of optimal? (b) For the $\ell_1$ barrier of Worked example 11.10, prove that $|r| < s(r) \le |r| + 2/t$, where $s(r) = (1 + \sqrt{1 + t^2r^2})/t$.

### Solutions

> **Solution 11.1**
>
> (a) $\beta_- = 1$, $\beta_+ = 100$, so the factor is $1 - 1/100 = 0.99$ per step.
>
> (b) With $x_2 = y_2/10$, $f = \tfrac12(x_1^2 + 100 \cdot y_2^2/100) = \tfrac12(x_1^2 + y_2^2)$. Now $\beta_- = \beta_+ = 1$ and the gradient step with step 1 is $y^+ = y - y = 0$: one step.
>
> (c) One step in both, because each is a quadratic and the model is exact (and by Theorem 11.4 the counts must agree anyway).
>
> (d) Let $y = H^{1/2}x$, so $g(y) = f(H^{-1/2}y)$. By the chain rule $\nabla g(y) = H^{-1/2}\nabla f(x)$ ($H^{-1/2}$ is symmetric). A gradient step with step 1 gives $y^+ = y - H^{-1/2}\nabla f(x)$, and mapping back, $x^+ = H^{-1/2}y^+ = x - H^{-1}\nabla f(x)$: the Newton step. Newton's method is gradient descent in the coordinates in which the current Hessian is the identity.

> **Solution 11.2**
>
> (a) $\kappa = 25$ and the factor is $1 - 1/25 = 0.96$. We need $0.96^k \le 10^{-4}$, that is $k \ge \ln(10^4)/(-\ln 0.96) = 9.2103/0.040822 = 225.62$, so 226 steps.
>
> (b) $\sqrt{\beta_+} + \sqrt{\beta_-} = \sqrt{50} + \sqrt2 = 5\sqrt2 + \sqrt2 = 6\sqrt2$, whose square is 72, so $\eta = 4/72 = 1/18 = 0.055556$. With $\sqrt\kappa = 5$, $\beta = (4/6)^2 = 4/9 = 0.444444$ and $\sqrt\beta = 2/3$.
>
> (c) Gradient descent with step $1/\beta_+$ multiplies the eigen-coordinate with $\lambda = \beta_-$ by $1 - 2/50 = 0.96$: again 226 steps. The heavy ball contracts by $2/3$: $\ln(10^4)/\ln 1.5 = 9.2103/0.405465 = 22.72$, so 23 steps, ten times fewer.

> **Solution 11.3**
>
> (a) The lower bound of Section 11.2 with base point $x^\star$ reads $f(x) \ge f^\star + \nabla f(x^\star)^T(x - x^\star) + \tfrac{\beta_-}{2}\|x - x^\star\|_2^2$, and $\nabla f(x^\star) = 0$.
>
> (b) Write the lower bound twice, with base points $x$ and $y$ swapped, and add: the function values cancel and we get $(\nabla f(x) - \nabla f(y))^T(x - y) \ge \beta_-\|x - y\|_2^2$. Put $y = x^\star$ (gradient zero): $\nabla f(x)^T(x - x^\star) \ge \beta_-\|x - x^\star\|_2^2$. By Cauchy–Schwarz the left side is at most $\|\nabla f(x)\|_2\|x - x^\star\|_2$. Divide by $\|x - x^\star\|_2$ (if it is zero there is nothing to prove).
>
> (c) By (a), $\|x_k - x^\star\|_2^2 \le \tfrac{2}{\beta_-}(f(x_k) - f^\star)$, and Theorem 11.1 bounds $f(x_k) - f^\star$ by $(1 - 1/\kappa)^k(f(x_0) - f^\star)$.

> **Solution 11.4**
>
> (a) $\beta_- = 1$, $\beta_+ = 9$: $\eta = 4/(3 + 1)^2 = 1/4$ and $\beta = ((3 - 1)/(3 + 1))^2 = 1/4$, $\sqrt\beta = 1/2$.
>
> (b) The equation is $r^2 - (1 + \beta - \eta\lambda)r + \beta = 0$ with $1 + \beta - \eta\lambda = 1.25 - \lambda/4$. For $\lambda = 1$: $r^2 - r + \tfrac14 = (r - \tfrac12)^2$, double root $\tfrac12$. For $\lambda = 9$: $r^2 + r + \tfrac14 = (r + \tfrac12)^2$, double root $-\tfrac12$. For $\lambda = 4$: $r^2 - 0.25r + 0.25 = 0$, discriminant $0.0625 - 1 < 0$, roots $0.125 \pm 0.484123i$ with modulus $\sqrt{0.015625 + 0.234375} = 0.5$. All moduli equal $\sqrt\beta = 0.5$, as Section 11.3 predicts.
>
> (c) Gradient descent with step $1/9$ multiplies the coordinates by $1 - \lambda/9 = 8/9,\ 5/9,\ 0$; the worst is $8/9$, needing $\ln(10^6)/\ln(9/8) = 117.30$, so 118 steps. The heavy ball needs $\ln(10^6)/\ln 2 = 19.93$, about 20 steps.

> **Solution 11.5**
>
> (a) $\tfrac12x_1^2 + x_2^2$ is a convex quadratic; $-\log(1 - x_1 - x_2)$ is $-\log$ composed with an affine map. Both are self-concordant (Theorem 11.5(c), (d)) and so is the sum (Theorem 11.5(b)).
>
> (b) Let $w = 1 - x_1 - x_2$. Then $\nabla f = (x_1 + 1/w,\ 2x_2 + 1/w)$ and $\nabla^2 f = \mathrm{diag}(1, 2) + \tfrac{1}{w^2}\begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$. At $x = 0$, $w = 1$: $\nabla f = (1, 1)$ and $\nabla^2 f = \begin{bmatrix} 2 & 1\\ 1 & 3\end{bmatrix}$, with determinant 5 and inverse $\tfrac15\begin{bmatrix} 3 & -1\\ -1 & 2\end{bmatrix}$. So $\Delta = -\tfrac15(3 - 1,\ -1 + 2) = (-0.4, -0.2)$ and $\lambda^2 = -\nabla f^T\Delta = 0.4 + 0.2 = 0.6$.
>
> (c) $f(0) = 0$ and $f(\Delta) = \tfrac12(0.16) + 0.04 - \ln 1.6 = 0.12 - 0.470004 = -0.350004$. The Armijo threshold is $0 - 0.25 \cdot 0.6 = -0.15$, and $-0.350004 \le -0.15$: accepted. The model predicted a decrease of $0.3$; the actual decrease is $0.350004$, slightly more, because the barrier term curves up less steeply in the direction of the step than the model assumes.
>
> (d) Setting the gradient to zero: $x_1 = -1/w$ and $2x_2 = -1/w$, so $x_1 = 2x_2$ and $w = 1 - 3x_2$. Then $2x_2(1 - 3x_2) = -1$, i.e. $6x_2^2 - 2x_2 - 1 = 0$, with root $x_2 = (1 - \sqrt7)/6 = -0.274292$ (the other root makes $w < 0$). So $x^\star = (-0.548584, -0.274292)$ and $f^\star = -0.374707$. At $x = 0$, $\lambda = \sqrt{0.6} = 0.774597 < 1$, so Proposition 11.9 gives $f(0) - f^\star \le -0.774597 - \ln(0.225403) = 0.715267$, i.e. $f^\star \ge -0.715267$. True: $-0.374707 \ge -0.715267$. (Since $\lambda > 0.68$, the simpler bound $\lambda^2$ is not guaranteed here.)

> **Solution 11.6**
>
> The upper parabola of Section 11.2 with $y - x = s\Delta$ gives $f(x + s\Delta) \le f(x) + s\nabla f^T\Delta + \tfrac{\beta_+}{2}s^2\|\Delta\|_2^2 = f(x) - s\lambda^2 + \tfrac{\beta_+}{2}s^2\|\Delta\|_2^2$. Since $\lambda^2 = \Delta^T\nabla^2 f(x)\Delta \ge \beta_-\|\Delta\|_2^2$, we have $\|\Delta\|_2^2 \le \lambda^2/\beta_-$, which gives the stated inequality.
>
> The Armijo condition $f(x + s\Delta) \le f(x) - \alpha s\lambda^2$ therefore holds whenever $1 - s\beta_+/(2\beta_-) \ge \alpha$, i.e. whenever $s \le \hat s = 2(1 - \alpha)\beta_-/\beta_+$. Backtracking tries $1, \rho, \rho^2, \ldots$ and stops at the first accepted value. If $s = 1$ is accepted we are done. Otherwise the accepted $s$ has its predecessor $s/\rho$ rejected, so $s/\rho > \hat s$ (every value $\le \hat s$ is accepted), giving $s > \rho\hat s$. In both cases $s \ge \min\{1, \rho\hat s\}$.

> **Solution 11.7**
>
> (a) $f' = 1 - 1/x$, $f'' = 1/x^2$, so $x^+ = x - (1 - 1/x)x^2 = x - x^2 + x = 2x - x^2$, and $1 - x^+ = 1 - 2x + x^2 = (1 - x)^2$.
>
> (b) $x_1 = 0.75$, $x_2 = 0.9375$, $x_3 = 0.99609375$, $x_4 = 0.9999847412$; the errors are $2^{-2}, 2^{-4}, 2^{-8}, 2^{-16}$.
>
> (c) By (a), $1 - x_k = (1 - x_0)^{2^k}$, which tends to 0 exactly when $|1 - x_0| < 1$, i.e. $0 < x_0 < 2$. For $x_0 = 2$, $x_1 = 0$ is not in the domain; for $x_0 > 2$, $x_1 < 0$. (For $x_0 \in (0, 2)$ every iterate after the first lies in $(0, 1]$, inside the domain.)
>
> (d) $\lambda(x) = |x - 1|$, so $\lambda(x^+) = |1 - x^+| = (1 - x)^2 = \lambda(x)^2$, which is indeed at most $(\lambda/(1 - \lambda))^2$ for $\lambda < 1$; the general bound is not tight here but has the right quadratic shape.

> **Solution 11.8**
>
> (a) By the chain rule, $\nabla g(y) = A^T\nabla f(Ay + b)$ and $\nabla^2 g(y) = A^T\nabla^2 f(Ay + b)A$. Assume $x_k = Ay_k + b$ and write $H$, $\nabla f$ at $x_k$. Then $\Delta^g = -(A^THA)^{-1}A^T\nabla f = -A^{-1}H^{-1}A^{-T}A^T\nabla f = A^{-1}\Delta$, so $Ay_k + b + sA\Delta^g = x_k + s\Delta$ for every $s$. As in Theorem 11.4, $g(y_k + s\Delta^g) = f(x_k + s\Delta)$ and $\nabla g^T\Delta^g = \nabla f^TAA^{-1}\Delta = \nabla f^T\Delta$, so the line search accepts the same $s$ and $x_{k+1} = Ay_{k+1} + b$; induction finishes the proof. The decrements: $\lambda_g^2 = -\nabla g^T\Delta^g = -\nabla f^T\Delta = \lambda_f^2$.
>
> (b) $g(y) = \tfrac12(y_1^2 + 4y_2^2)$, $\nabla g(y) = (y_1, 4y_2)$. From $y_0 = (1, 1)$: $y_1 = (1, 1) - \tfrac14(1, 4) = (0.75, 0)$, which maps to $Ay_1 = (0.75, 0)$. From $x_0 = Ay_0 = (1, 2)$: $\nabla f = x$, so $x_1 = (1, 2) - \tfrac14(1, 2) = (0.75, 1.5)$. Since $(0.75, 1.5) \neq (0.75, 0)$, the gradient iterates do not correspond.

> **Solution 11.9**
>
> Use the ratio $r_f = |f'''|/(2f''^{3/2})$; self-concordance means $r_f \le 1$.
>
> (a) $r = e^x/(2e^{3x/2}) = \tfrac12e^{-x/2} \le 1$ iff $x \ge -2\ln2 = -1.386294$. Self-concordant on any interval inside $[-1.3863, \infty)$.
>
> (b) $f' = \log x + 1 - 1/x$, $f'' = 1/x + 1/x^2$, $f''' = -1/x^2 - 2/x^3$. With $u = 1/x > 0$ we need $u^2 + 2u^3 \le 2(u + u^2)^{3/2}$. Both sides are positive, so square: $u^4(1 + 2u)^2 \le 4u^3(1 + u)^3$, i.e. $u(1 + 4u + 4u^2) \le 4(1 + 3u + 3u^2 + u^3)$, i.e. $0 \le 4 + 11u + 8u^2$, true. Self-concordant on all of $x > 0$.
>
> (c) $r = \tfrac{3}{2\sqrt2}\sqrt x$, at most 1 iff $x \le 8/9$. Self-concordant on $(0, 8/9]$, not on $(0, \infty)$.
>
> (d) $f'' = 12x^2$, $f''' = 24x$, so $r = 24|x|/(2 \cdot 12^{3/2}|x|^3) = 0.288675/x^2$, at most 1 iff $|x| \ge 0.537285$. At $x = 0$ both derivatives vanish, which the definition allows, but every neighbourhood of 0 contains points where it fails. So $x^4$ is self-concordant on $x \ge 0.5373$ and on $x \le -0.5373$, but on no interval containing 0.

> **Solution 11.10**
>
> (a) For $f = -\tfrac12\log x$: $f'' = 1/(2x^2)$, $|f'''| = 1/x^3$, and $2f''^{3/2} = 2/(2\sqrt2x^3) = 1/(\sqrt2x^3) < 1/x^3$. The inequality fails at every $x > 0$.
>
> (b) $-\log x$ and $-\log(1 - x)$ are $-\log$ composed with affine maps, so each is self-concordant and so is their sum. At $x = \tfrac14$: $f'' = 1/x^2 + 1/(1 - x)^2 = 16 + 16/9 = 17.777778$, $f''' = -2/x^3 + 2/(1 - x)^3 = -128 + 128/27 = -123.259259$, and $2f''^{3/2} = 149.915385 \ge 123.259259$.
>
> (c) $|(\alpha f)'''| = \alpha|f'''| \le \alpha kf''^{3/2}$, and we need this $\le 2\alpha^{3/2}f''^{3/2}$, which holds when $\alpha k \le 2\alpha^{3/2}$, i.e. $\alpha \ge k^2/4$. (For a function whose ratio actually reaches $k/2$ somewhere, smaller $\alpha$ fail.)

> **Solution 11.11**
>
> From Section 11.7, $h(s) = -\log\det X - \sum_i\log(1 + s\mu_i)$. Differentiating term by term: $h'(s) = -\sum_i \mu_i/(1 + s\mu_i)$, $h''(s) = \sum_i\mu_i^2/(1 + s\mu_i)^2$, $h'''(s) = -2\sum_i\mu_i^3/(1 + s\mu_i)^3$. At $s = 0$ these are $-\sum\mu_i$, $\sum\mu_i^2$, $-2\sum\mu_i^3$.
>
> Proof of the inequality: $|\sum\mu_i^3| \le \sum|\mu_i|\mu_i^2 \le (\max_i|\mu_i|)\sum\mu_i^2 \le (\sum\mu_i^2)^{1/2}\sum\mu_i^2 = (\sum\mu_i^2)^{3/2}$, since one term of a sum of squares is at most the whole sum. Multiply by 2.
>
> Numbers: $X^{-1/2}VX^{-1/2} = \begin{bmatrix} 1 & 1/\sqrt2\\ 1/\sqrt2 & 0\end{bmatrix}$, with eigenvalues $(1 \pm \sqrt3)/2$, i.e. $1.366025$ and $-0.366025$. Then $h'(0) = -1$ (which equals $-\mathrm{tr}(X^{-1}V) = -1$), $h''(0) = 2$, $h'''(0) = -5$, and $2h''(0)^{3/2} = 2 \cdot 2^{3/2} = 5.656854 \ge 5$.

> **Solution 11.12**
>
> (a) Step 1 (from Worked example 11.6): $\lambda_0 = 0.9$, guarantee $\omega(0.9) = 0.258146$, actual decrease $0.340397$, $x_1 = 0.147368$. Step 2: $\lambda_1 = 0.852632$, guarantee $\omega(\lambda_1) = \lambda_1 - \ln(1 + \lambda_1) = 0.236024$; $x_2 = 0.147368 + 0.852632 \cdot 0.147368/1.852632 = 0.215191$, actual decrease $f(x_1) - f(x_2) = 2.062188 - 1.751419 = 0.310769$. Both exceed the guarantee.
>
> (b) $\lambda_2 = 0.784809$, so the bound is $-\lambda_2 - \ln(1 - \lambda_2) = 0.751419$, equal to the true gap $f(x_2) - 1$ (Worked example 11.6 explains why).
>
> (c) The iterates continue $0.309814$, $0.436327$, $0.593614$, $0.765143$, with $\lambda = 1 - x$; the first with $\lambda < \tfrac14$ is $x_6 = 0.765143$ ($\lambda = 0.234857$). The worst-case count allows $37.24 \cdot 1.402585 = 52.2$ steps, so the bound is about 9 times pessimistic here.

> **Solution 11.13**
>
> (a) The barrier separates: minimize $t x_j - \log x_j - \log(1 - x_j)$ for each $j$. By symmetry the analytic center ($t = 0$) is $(\tfrac12, \tfrac12)$. The derivative condition $t - 1/x + 1/(1 - x) = 0$, multiplied by $x(1 - x)$, gives $tx(1 - x) - (1 - x) + x = 0$, i.e. $tx^2 - (t + 2)x + 1 = 0$, with root in $(0, 1)$: $x_j^\star(t) = \big((t + 2) - \sqrt{t^2 + 4}\big)/(2t)$.
>
> (b) $t = 1$: $x_j = (3 - \sqrt5)/2 = 0.381966$, gap $2x_j = 0.763932 \le 4$. $t = 10$: $x_j = (12 - \sqrt{104})/20 = 0.090098$, gap $0.180196 \le 0.4$.
>
> (c) For the constraint $-x_j \le 0$, $\lambda = 1/(tx_j) = 2.618034$; for $x_j - 1 \le 0$, $\lambda = 1/(t(1 - x_j)) = 1.618034$ (at $t = 1$). Dual feasibility in coordinate $j$: $1 - 2.618034 + 1.618034 = 0$. Duality gap $= \sum_i\lambda_i(-f_i) = 2\big(2.618034 \cdot 0.381966 + 1.618034 \cdot 0.618034\big) = 2(1 + 1) = 4 = 4/t$.

> **Solution 11.14**
>
> Write $r_i = b_i - a_i^Tx > 0$ (because $x$ is in the domain of the barrier), so $\lambda_i = 1/(tr_i) > 0$. The centrality condition is $tc + \sum_i a_i/r_i = 0$; dividing by $t$, $c + \sum_i\lambda_ia_i = c + A^T\lambda = 0$. Then $c^Tx = -\lambda^TAx$, so $c^Tx + b^T\lambda = \lambda^T(b - Ax) = \sum_i\lambda_ir_i = \sum_i 1/t = n/t$. For any feasible $z$, $c^Tz = -\lambda^TAz \ge -\lambda^Tb$ (since $\lambda \succeq 0$ and $Az \le b$), so $p^\star \ge -b^T\lambda = c^Tx - n/t$.

> **Solution 11.15**
>
> (a) $n/(\epsilon t^{(0)}) = 10^{11}$, $\ln 10^{11} = 25.328436$. For $\mu = 20$: $25.328436/\ln 20 = 8.45$, so 9 centering steps after the initial one. For $\mu = 1 + 1/\sqrt{1000} = 1.031623$: $25.328436/0.031133 = 813.55$, so 814.
>
> (b) $\mu = 20$: $1000(19 - \ln 20) = 16004.27$. $\mu = 1.031623$: $1000(0.031623 - 0.031133) = 0.489703$, below $\tfrac12$ as Exercise 16 predicts.
>
> (c) $\mu = 20$: $9 \times (16004.27 \cdot 375 + 5.05) = 54\,014\,449$. $\mu = 1.031623$: $814 \times (0.489703 \cdot 375 + 5.05) = 814 \times 188.69 \approx 153\,600$. The second bound is far smaller, which is why $\mu = 1 + 1/\sqrt n$ is the choice for proving polynomial complexity. In practice one still uses $\mu \approx 20$: the real number of Newton steps per centering is a handful, not $16004 \cdot 375$, so 9 centerings cost perhaps 50 Newton steps, while 814 centerings cost at least 814.

> **Solution 11.16**
>
> (a) Let $p(\mu) = \tfrac12(\mu - 1)^2 - (\mu - 1 - \log\mu)$. Then $p(1) = 0$ and $p'(\mu) = (\mu - 1) - 1 + 1/\mu = (\mu - 1)^2/\mu \ge 0$, so $p(\mu) \ge 0$ for $\mu \ge 1$.
>
> (b) Apply $\log a \le a - 1$ with $a = 1/\mu$: $-\log\mu \le 1/\mu - 1$, i.e. $\log\mu \ge 1 - 1/\mu$.
>
> (c) With $\mu = 1 + 1/\sqrt n$, (a) gives $n(\mu - 1 - \log\mu) \le \tfrac12$, so each centering takes at most $C = 1/(2\gamma) + \log_2\log_2(1/\epsilon_{\mathrm{N}})$ Newton steps, a constant. By (b), $\log\mu \ge (1/\sqrt n)/(1 + 1/\sqrt n) = 1/(\sqrt n + 1)$, so the number of centerings is at most $\lceil(\sqrt n + 1)\log(n/(\epsilon t^{(0)}))\rceil$. The product is $O\big(\sqrt n\log(n/(t^{(0)}\epsilon))\big)$.

> **Solution 11.17**
>
> (a) Introduce $u$: minimize $u$ over $(x, u)$ subject to $a_i^Tx - b_i \le u$ and $-(a_i^Tx - b_i) \le u$ for all $i$, an LP with $2n$ constraints. For fixed $x$ the smallest feasible $u$ is $\max_i|a_i^Tx - b_i|$. For $b = (1, 2, 3, 4, 50)$ and $A = \mathbf{1}$ the objective $\max_i|x - b_i|$ is decided by the extreme data: it equals $\max(x - 1, 50 - x)$ for $x$ between them, minimized at the midrange $x = 25.5$ with value $24.5$. (Note how the single outlier dominates, the opposite of the $\ell_1$ fit.) With $2n = 10$ constraints, Theorem 11.10 guarantees accuracy $10/t$, so $t \ge 10^4$ suffices for $10^{-3}$.
>
> (b) Since $t^2r^2 < 1 + t^2r^2$, $\sqrt{1 + t^2r^2} > t|r|$, so $s(r) > (1 + t|r|)/t > |r|$. Since $1 + t^2r^2 \le (1 + t|r|)^2$, $\sqrt{1 + t^2r^2} \le 1 + t|r|$, so $s(r) \le (2 + t|r|)/t = |r| + 2/t$. The smoothed loss is within $2/t$ of the absolute value everywhere.

## 11.15 Summary

The chapter climbed from first-order to second-order methods and then used the second-order machinery to handle constraints. Gradient descent on a $\beta_-$-strongly convex, $\beta_+$-smooth function converges linearly at rate $1 - 1/\kappa$; momentum improves the rate to about $1 - 2/\sqrt\kappa$ but keeps the dependence on conditioning. Newton's method uses the Hessian, is affine invariant, and with a backtracking line search converges globally and then quadratically. Its classical analysis depends on $\beta_\pm$ and $L$, constants that are not affine invariant, which is why the analysis can be badly pessimistic.

Self-concordance, $|f'''| \le 2f''^{3/2}$ along every line, is the affine-invariant hypothesis that fixes this. It makes the curvature change in a controlled way inside the Dikin ellipsoid, and yields an iteration bound of the form $(f(x_0) - f^\star)/\gamma + \log_2\log_2(1/\epsilon)$ with $\gamma$ depending only on the line-search parameters. The logarithmic barrier is self-concordant, which brings constrained problems into reach: the minimizers $x^\star(t)$ of $tf_0 + \phi$ form the central path, each comes with a dual certificate proving a gap of at most $n/t$, and the barrier method follows the path with warm-started Newton steps. A careful count gives $O(\sqrt n\log(n/(t^{(0)}\epsilon)))$ Newton steps in the worst case; in practice a few dozen suffice.

- Gradient descent: $f(x_k) - f^\star \le (1 - 1/\kappa)^k(f(x_0) - f^\star)$; heavy ball: contraction $(\sqrt\kappa - 1)/(\sqrt\kappa + 1)$ on quadratics.
- Newton step $\Delta = -\nabla^2 f^{-1}\nabla f$; decrement $\lambda^2 = -\nabla f^T\Delta$; stop when $\tfrac12\lambda^2 \le \epsilon$ (a certificate $f - f^\star \le \lambda^2$ holds for self-concordant $f$ once $\lambda \le 0.68$).
- Armijo backtracking: shrink $s$ by $\rho$ until $f(x + s\Delta) \le f(x) - \alpha s\lambda^2$ (and $x + s\Delta$ is in the domain).
- Near the solution, $\|\nabla f(x^+)\|_2 \le \tfrac{L}{2\beta_-^2}\|\nabla f(x)\|_2^2$: quadratic convergence, $\log_2\log_2(\epsilon_0/\epsilon)$ steps.
- Newton's method is affine invariant; gradient descent is not.
- Self-concordance is preserved by sums, scaling by $\alpha \ge 1$ and affine substitution; $-\log x$, $-\log\det X$ and the polyhedral barrier are self-concordant.
- For self-concordant $f$: decrease $\ge \lambda - \log(1 + \lambda)$ per damped step, and $f(x) - f^\star \le \lambda^2$ once $\lambda \le 0.68$.
- Central path gap: $f_0(x^\star(t)) - p^\star \le n/t$, certified by $\lambda_i^\star(t) = -1/(tf_i(x^\star(t)))$.
- Barrier method: center, update, stop when $n/t < \epsilon$, multiply $t$ by $\mu$ (typically 10 to 20).
- Nonsmooth objectives such as $\|Ax - b\|_1$ become LPs by introducing bounding variables.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/). The course lecture list includes "Newton's method and self-concordance" (the lecture this chapter follows) and "Dikin's method", for which only MATLAB code and no text is available; no problem sets or exams for this lecture were among the retained materials.
- M. Pilanci, *Newton's Method and Self-Concordance*, EE364b lecture slides (32 pages): unconstrained differentiable optimization (page 2); gradient descent for strongly convex and smooth functions, its rate and operation count (3–5); heavy-ball momentum and its parameters (6); Newton's method, damped updates and their cost (7); backtracking (Armijo) line search and Newton's method with line search (8–9, figures only); the strongly convex analysis with Lipschitz Hessian and $\epsilon_0 = 2\beta_-^3/L^2$ (10); affine invariance and its proof (11); self-concordant functions in $\mathbb{R}$ and $\mathbb{R}^d$ and the calculus rules (12–14); the Nesterov–Nemirovski complexity theorem (15); interior-point programming, the indicator and logarithmic barrier, the central path (16–18); the LP example and its Hessian (19); the barrier method (20, 23); other self-concordant barriers (22); the optimality gap of the central path (24–25); complexity of centering steps and Newton iterations, the choice $\mu = 1 + 1/\sqrt n$ (26–28); the SOCP numerical example (29–30, plots not retained in our text); reformulating non-differentiable objectives (31); conclusions (32). Used throughout Sections 11.1–11.13.
- All worked examples, numerical experiments (the stretched bowl, the exponential function of Worked examples 11.3 and 11.5, the log-cosh function, $x - \log x$, the interval and pentagon central paths, the 50-gon barrier experiment, the median example) and all 17 exercises are original to this book; every number in them is recomputed by the chapter's verification script. The proofs of Theorems 11.1, 11.2, 11.4, 11.5, 11.10, Lemma 11.6 and Propositions 11.8, 11.9 and 11.11 are written out for this book following the standard arguments.
- Supplementary (beyond the course): S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004, Sections 9.5–9.6 (Newton's method, the constants $\eta_0$, $\gamma$ of Theorems 11.3 and 11.7) and Chapter 11 (barrier method, phase I, and the complexity analysis of Section 11.5 to which the slides refer). Y. Nesterov, *Lectures on Convex Optimization*, 2nd ed., Springer, 2018, Chapter 5 (self-concordant functions, the Dikin ellipsoid and the quadratic convergence bound used in Section 11.8). Y. Nesterov and A. Nemirovski, *Interior-Point Polynomial Algorithms in Convex Programming*, SIAM, 1994. B. T. Polyak, "Some methods of speeding up the convergence of iteration methods", *USSR Computational Mathematics and Mathematical Physics* 4 (1964) (the heavy-ball method). L. Lessard, B. Recht and A. Packard, "Analysis and design of optimization algorithms via integral quadratic constraints", *SIAM Journal on Optimization* 26 (2016) (heavy-ball non-convergence example).

